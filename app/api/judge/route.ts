import { NextResponse } from "next/server";

/* The judging itself now lives in ../_lib/judge so duel and bot submissions
   reach the same verdicts through the same tests — see the note there about
   the subrequest budget this used to blow through. The response shapes below
   are unchanged: the problem screen, the duel and the playground all read
   them, and this route is not the place to renegotiate that. */
import { judgeSource, judgeCases, judgeGrouped, judgePrepared, runSource, languageIds, isJudgeableProblem, type Language } from "../_lib/judge";
import { prepareTests, type PreparedTests } from "../_lib/judge-batch";
import { bearerFrom, insertAsService, rpcAsService, selectAsService } from "../_lib/supabase";
import { bankProblems } from "../../ui/problem-bank";
import { allow, verifiedUserId } from "../_lib/guard";

/* The verdict is written here, by the server that produced it, not by the
   browser that received it. While the browser wrote its own row, anyone could
   POST {"verdict":"ACCEPTED"} to bank_submissions and collect solved counts,
   leaderboard places and — through has_solved() — other people's code. 052
   takes the insert away from clients; this is what replaces it. JUDGE_ERROR is
   kept too: it is how an outage shows up in the history. */
type Outcome = Awaited<ReturnType<typeof judgeSource>>;
async function record(userId: string, problemId: string, language: Language, sourceCode: string, outcome: Outcome) {
  const problem = bankProblems.find((p) => p.judge === problemId);
  await insertAsService("bank_submissions", {
    user_id: userId, problem_key: problemId, problem_title: problem?.uz || problemId,
    language, verdict: outcome.verdict, runtime_ms: outcome.runtimeMs ?? null, memory_kb: outcome.memoryKb ?? null,
    passed: outcome.passed ?? null, total: outcome.total ?? null, source_code: sourceCode,
  });
}

/* A problem the owner wrote for a contest (065). Its key is
   "cx:<contest id>:<idx>"; its tests and limits are read from the database
   with the service role, and only after the database has agreed this account
   may submit (the round has begun, or the account is the owner). */
type ContestSpec = {
  ok: boolean; reason?: string; title?: string; time_limit_ms: number; memory_mb: number;
  tests: { stdin: string; expected_output: string }[];
};
const isContestKey = (key: string) => key.startsWith("cx:");

/* contest_judge_spec hands back every test with every call, and a round's
   problem can carry megabytes of them (Raund #1's E is 11.7 MB). Asking for
   that on each submission is what stalled the whole database mid-round on
   2026-10-24. So the common case — a public round that has started, submitted
   to by somebody allowed to — is decided here from three small reads, and the
   tests come from a per-isolate cache. Anything unusual (hidden, not started,
   not registered: the owner and the team live there) still goes through the
   RPC, which stays the authority on those. */
/* The per-isolate cache alone was not enough. The load test of 2026-11-29
   (50 accounts on a copy of Raund #2) showed why: under load Cloudflare runs
   many isolates, each one read the problem's megabytes from Postgres on its
   own, and once the round moved on to B (7 MB of tests) the database stalled.
   The board took 30 s and an ordinary visitor's contest_list failed. So the
   tests now sit in the colo's Cache API, which every isolate there shares, and
   Postgres is read about once per problem per colo. The key carries
   contests.updated_at, which the editor bumps on every save, so a corrected
   test is picked up at once. Writes that skip the editor must bump it too. */
/* What is kept is not the tests themselves but their prepared bytes (see
   prepareTests in judge-batch.ts): parsing and re-serialising megabytes on
   every submission is what pushed isolates over their memory limit in the
   third load test run. The Cache API holds the same bytes, with the limits
   and the count in headers. */
type Prepared = { time_limit_ms: number; memory_mb: number; prepared: PreparedTests };
type CachedTests = { at: number; bytes: number; spec: Promise<Prepared | null> };
const TESTS_TTL_MS = 10 * 60_000;
const SHARED_TTL_S = 3 * 60 * 60;
// A round's prepared tests add up to ~33 MB (Raund #2) and an isolate has
// 128 MB in all. Holding all of them left too little headroom in the fourth
// run (an E1 burst still took one isolate down); the Cache API copy is a
// cheap read with no parsing, so the isolate keeps only the hot ones.
const ISOLATE_BUDGET = 16_000_000;
const testsCache = new Map<string, CachedTests>();

type Limits = { time_limit_ms: number; memory_mb: number };
type Row = { stdin: string; expected: string };

function sharedCache(): Cache | null {
  try {
    return (globalThis as unknown as { caches?: { default?: Cache } }).caches?.default ?? null;
  } catch {
    return null;
  }
}

async function readTestsFromDb(where: string): Promise<{ limits: Limits; tests: Row[] } | null> {
  // A busy database is worth a second try; the heavy RPC is not.
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await new Promise((r) => setTimeout(r, 1000 * attempt + Math.random() * 1000));
    const [limits, tests] = await Promise.all([
      selectAsService<Limits[]>(`contest_problem_specs?${where}&select=time_limit_ms,memory_mb`),
      selectAsService<Row[]>(`contest_problem_tests?${where}&select=stdin,expected&order=n.asc`),
    ]);
    if (limits?.[0] && tests) return { limits: limits[0], tests };
  }
  return null;
}

function remember(key: string, entry: CachedTests) {
  testsCache.delete(key);
  testsCache.set(key, entry);
  let total = 0;
  for (const e of testsCache.values()) total += e.bytes;
  // Oldest first; the one just added stays even if it alone is over budget.
  for (const [k, e] of testsCache) {
    if (total <= ISOLATE_BUDGET || k === key) break;
    testsCache.delete(k);
    total -= e.bytes;
  }
}

/** Null when the tests could not be read: the caller answers "busy" then. */
function cachedTests(contestId: string, idx: string, version: string, origin: string): Promise<Prepared | null> {
  const key = `${contestId}:${idx}:${version}`;
  const hit = testsCache.get(key);
  if (hit && Date.now() - hit.at < TESTS_TTL_MS) {
    remember(key, hit);
    return hit.spec;
  }
  const where = `contest_id=eq.${encodeURIComponent(contestId)}&idx=eq.${encodeURIComponent(idx)}`;
  const cacheKey = new Request(`${origin}/__contest-tests/v2/${contestId}/${encodeURIComponent(idx)}/${encodeURIComponent(version)}`);
  const entry: CachedTests = { at: Date.now(), bytes: 0, spec: Promise.resolve(null) };
  entry.spec = (async () => {
    const cache = sharedCache();
    try {
      const got = cache ? await cache.match(cacheKey) : undefined;
      if (got) {
        const escaped = new Uint8Array(await got.arrayBuffer());
        const count = Number(got.headers.get("x-count"));
        const lim = JSON.parse(got.headers.get("x-limits") || "null") as Limits | null;
        if (lim && count > 0) {
          entry.bytes = escaped.length;
          return { ...lim, prepared: { count, escaped } };
        }
      }
    } catch { /* a cache miss is fine */ }
    const read = await readTestsFromDb(where);
    if (!read) return null;
    const prepared = prepareTests(read.tests.map((t) => ({ stdin: t.stdin, expected_output: t.expected })));
    entry.bytes = prepared.escaped.length;
    if (cache) {
      try {
        await cache.put(cacheKey, new Response(prepared.escaped, {
          headers: {
            "content-type": "application/octet-stream", "cache-control": `public, max-age=${SHARED_TTL_S}`,
            "x-count": String(prepared.count), "x-limits": JSON.stringify(read.limits),
          },
        }));
      } catch { /* the next isolate reads Postgres; nothing worse */ }
    }
    return { ...read.limits, prepared };
  })();
  remember(key, entry);
  // A failed read is not worth keeping.
  void entry.spec.then((s) => { if (!s) testsCache.delete(key); else remember(key, entry); }, () => testsCache.delete(key));
  return entry.spec;
}

/* The same gates contest_judge_spec applies, for the case where they all pass
   without needing contest_can_preview. "ask-rpc" means the case is unusual;
   "busy" means the gates passed but the tests could not be read, and asking
   the RPC (which reads the same megabytes, slower) would only add load. */
async function fastContestSpec(problemKey: string, userId: string, origin: string): Promise<Prepared | "ask-rpc" | "busy"> {
  const problem = (await selectAsService<{ contest_id: string; idx: string }[]>(
    `contest_problems?problem_key=eq.${encodeURIComponent(problemKey)}&select=contest_id,idx`))?.[0];
  if (!problem) return "ask-rpc";
  const contest = (await selectAsService<{ hidden: boolean; starts_at: string; duration_minutes: number; kind: string; updated_at: string }[]>(
    `contests?id=eq.${encodeURIComponent(problem.contest_id)}&select=hidden,starts_at,duration_minutes,kind,updated_at`))?.[0];
  if (!contest || contest.hidden) return "ask-rpc";
  const start = Date.parse(contest.starts_at);
  if (!(Date.now() >= start)) return "ask-rpc";
  if (contest.kind === "custom" && Date.now() < start + contest.duration_minutes * 60_000) {
    const registered = await selectAsService<unknown[]>(
      `contest_registrations?contest_id=eq.${encodeURIComponent(problem.contest_id)}&user_id=eq.${encodeURIComponent(userId)}&select=user_id`);
    if (!registered?.length) return "ask-rpc";
  }
  return (await cachedTests(problem.contest_id, problem.idx, contest.updated_at, origin)) ?? "busy";
}

async function recordContest(userId: string, problemId: string, language: Language, sourceCode: string, outcome: Outcome) {
  await rpcAsService("contest_record_submission", {
    p_user: userId, p_key: problemId, p_language: language, p_verdict: outcome.verdict,
    p_runtime_ms: outcome.runtimeMs ?? null, p_memory_kb: outcome.memoryKb ?? null,
    p_passed: outcome.passed ?? null, p_total: outcome.total ?? null, p_source: sourceCode,
  });
}

/* A teacher's problem (085). "tp:<problem id>" is the teacher checking a
   reference solution — judged, never recorded; "tx:<exam id>:<position>" is a
   student's own draw in a running exam, recorded with its subtask scores.
   teacher_judge_spec decides both, so who may submit lives in one place. */
type TeacherSpec = {
  ok: boolean; reason?: string; kind: "icpc" | "ioi"; time_limit_ms: number; memory_mb: number;
  subtasks: { n: number; points: number }[];
  tests: { stdin: string; expected_output: string; group: number }[];
};
const isTeacherKey = (key: string) => key.startsWith("tp:") || key.startsWith("tx:");

export async function POST(request: Request) {
  /* An account, then a budget, before anything reaches Judge0 — see guard.ts
     for the flood that made this necessary. Both answers are cheap: the token
     check is cached per isolate and the limiter is a local counter. */
  const userId = await verifiedUserId(bearerFrom(request));
  if (!userId) return NextResponse.json({ error: "not_authenticated" }, { status: 401 });
  if (!(await allow("JUDGE_LIMITER", userId))) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429, headers: { "retry-after": "60" } });
  }

  const body = (await request.json().catch(() => null)) as {
    problemId?: string; language: Language; sourceCode: string;
    mode?: "judge" | "run"; stdin?: string; stream?: boolean;
  };

  if (!body) return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  const validLanguage = Boolean(body.language && languageIds[body.language]);

  // Playground mode: run the given source against the user's own stdin and
  // hand back whatever it printed. No expected output, so no verdict.
  if (body.mode === "run") {
    if (!validLanguage || !body.sourceCode?.trim()) {
      return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
    }
    try {
      return NextResponse.json(await runSource(body.language, body.sourceCode, body.stdin || ""));
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : "Judge service unavailable" },
        { status: 502 },
      );
    }
  }

  const problemId = body.problemId || "sum-two";
  if (!validLanguage || !body.sourceCode?.trim()) {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  // The two kinds of problem differ only in where the tests come from and
  // where the verdict is written; everything after this is shared.
  let judgeIt: (onProgress?: (settled: number, total: number) => void) => Promise<Outcome>;
  let save: (outcome: Outcome) => Promise<void>;
  if (isTeacherKey(problemId)) {
    const spec = await rpcAsService<TeacherSpec | null>("teacher_judge_spec", { p_key: problemId, p_user: userId });
    if (!spec.ok) return NextResponse.json({ error: spec.error }, { status: spec.error === "not_migrated" ? 501 : 502 });
    if (!spec.data) return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
    if (!spec.data.ok) return NextResponse.json({ error: spec.data.reason || "forbidden" }, { status: 403 });
    const t = spec.data;
    let scored: Awaited<ReturnType<typeof judgeGrouped>> | null = null;
    judgeIt = async (onProgress) => (scored = await judgeGrouped(t.tests, t.subtasks, t.time_limit_ms, t.memory_mb, body.language, body.sourceCode, onProgress));
    save = async (outcome) => {
      if (!problemId.startsWith("tx:") || !scored) return;
      const row = {
        p_user: userId, p_key: problemId, p_language: body.language, p_verdict: outcome.verdict,
        p_score: scored.score, p_max_score: scored.maxScore, p_subtasks: scored.subtasks,
        p_passed: outcome.passed ?? null, p_total: outcome.total ?? null,
        p_runtime_ms: outcome.runtimeMs ?? null, p_memory_kb: outcome.memoryKb ?? null, p_source: body.sourceCode,
      };
      // The compiler's message travels from 087 on; before it, the same row without it.
      const saved = await rpcAsService("teacher_record_submission", { ...row, p_details: outcome.details ?? null });
      if (!saved.ok && saved.error === "not_migrated") await rpcAsService("teacher_record_submission", row);
    };
  } else if (isContestKey(problemId)) {
    const fast = await fastContestSpec(problemId, userId, new URL(request.url).origin);
    if (fast === "busy") {
      return NextResponse.json({ error: "Server band, bir necha soniyadan keyin qayta yuboring. / Server busy, please resubmit in a few seconds." },
        { status: 503, headers: { "retry-after": "10" } });
    }
    if (fast !== "ask-rpc") {
      judgeIt = (onProgress) => judgePrepared(fast.prepared, fast.time_limit_ms, fast.memory_mb, body.language, body.sourceCode, onProgress);
    } else {
      // The unusual cases (hidden, not started, the team): rare and few.
      const spec = await rpcAsService<ContestSpec | null>("contest_judge_spec", { p_key: problemId, p_user: userId });
      if (!spec.ok) return NextResponse.json({ error: spec.error }, { status: spec.error === "not_migrated" ? 501 : 502 });
      if (!spec.data) return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
      if (!spec.data.ok) return NextResponse.json({ error: spec.data.reason || "forbidden" }, { status: 403 });
      const tests = spec.data;
      judgeIt = (onProgress) => judgeCases(tests.tests, tests.time_limit_ms, tests.memory_mb, body.language, body.sourceCode, onProgress);
    }
    save = (outcome) => recordContest(userId, problemId, body.language, body.sourceCode, outcome);
  } else {
    if (!isJudgeableProblem(problemId)) return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
    judgeIt = (onProgress) => judgeSource(problemId, body.language, body.sourceCode, onProgress);
    save = (outcome) => record(userId, problemId, body.language, body.sourceCode, outcome);
  }

  /* Streaming mode. The judge already learns how many tests have settled on
     every poll — it just used to throw that away and answer once, which is why
     a submission looked identical for its first second and its fortieth. The
     stream is newline-delimited JSON: any number of {type:"progress"} lines,
     then exactly one {type:"result"}. A client that cannot read a stream, or
     an environment that buffers it, still gets the result line — so nothing
     depends on the progress arriving. */
  if (body.stream) {
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const send = (value: unknown) => controller.enqueue(encoder.encode(JSON.stringify(value) + "\n"));
        try {
          const outcome = await judgeIt((settled, total) => send({ type: "progress", settled, total }));
          // Recorded before the result line, so a history the page reloads on
          // seeing the verdict already contains it.
          await save(outcome);
          send({ type: "result", ...outcome });
        } catch (error) {
          send({ type: "result", verdict: "JUDGE_ERROR", passed: 0, total: 0, runtimeMs: 0, memoryKb: 0,
                 details: error instanceof Error ? error.message : "Judge service unavailable" });
        }
        controller.close();
      },
    });
    return new Response(stream, {
      headers: {
        "content-type": "application/x-ndjson; charset=utf-8",
        "cache-control": "no-store, no-transform",
        "x-accel-buffering": "no",
      },
    });
  }

  const outcome = await judgeIt();
  await save(outcome);
  if (outcome.verdict === "JUDGE_ERROR") {
    return NextResponse.json({ verdict: outcome.verdict, details: outcome.details }, { status: 502 });
  }
  return NextResponse.json(outcome);
}
