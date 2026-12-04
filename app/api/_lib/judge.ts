/* The judge, extracted so humans and bots reach it the same way.
 *
 * This is lifted from app/api/judge/route.ts rather than rewritten: same
 * Judge0 call, same verdict mapping, same hidden tests. Two things changed.
 *
 * 1. One batch, not two. The old code submitted test 1, waited for a verdict,
 *    then submitted the other four — nice for reporting a compile error early,
 *    but it doubled the polling. Judge0 returns per-test statuses anyway, so a
 *    single batch gives the same early answer with half the traffic.
 *
 * 2. A bounded poll loop. The old one polled up to 60 times per batch, and a
 *    Cloudflare Worker gets a limited number of subrequests per invocation —
 *    production really did return
 *      {"verdict":"JUDGE_ERROR","details":"Too many subrequests…"}
 *    on a C++ submission. The budget below keeps one judged submission at 25
 *    subrequests worst case, and bot duels are about to double how often this
 *    runs.
 */

import { tests, problemCpuSeconds } from "../judge/tests";
import { serverEnv } from "./env";
import { buildBatchSubmission, newBatchKey, parseBatchOutput, preparedBatchBody, SKIPPED, STACK_KB, unprepareTests, type PreparedTests } from "./judge-batch";
import { bigTests } from "../judge/big-tests";
import type { GeneratedTest } from "../judge/gen-lib";

export type Language = "cpp20" | "python3";
export const languageIds = { cpp20: 54, python3: 71 } as const;

/* Time limits, per language rather than one number for everybody.
 *
 * The judged limit used to be a flat 1 CPU-second, which is the right budget
 * for C++ and a punishing one for Python: language id 71 is CPython 3.8, and
 * an interpreted solution runs an order of magnitude slower than the compiled
 * one it is being measured against. On the easy end nothing came close to the
 * ceiling, so it never showed; on the 2000-rated problems a correct Python
 * solution could time out for being written in Python. Most judges give the
 * interpreted languages a multiplier for exactly this reason, and this is ours.
 *
 * C++ deliberately stays at 1s. Raising it across the board would have bought
 * Python its headroom at the cost of the lesson C++ is there to teach — that a
 * solution can be correct and still too slow — and would have doubled what an
 * infinite loop costs the judge, which beginners produce constantly.
 *
 * wall is not a second opinion on cpu: it is the ceiling on real elapsed time,
 * so it has to clear the CPU budget with room for process start-up and I/O, or
 * a program gets cut off by the wall before the CPU limit it was measured
 * against can ever apply. */
const limits = {
  cpp20:   { cpu: 1, wall: 3 },
  python3: { cpu: 3, wall: 8 },
} as const satisfies Record<Language, { cpu: number; wall: number }>;

export type JudgeVerdict =
  | "ACCEPTED" | "WRONG_ANSWER" | "TIME_LIMIT_EXCEEDED" | "COMPILATION_ERROR"
  | "RUNTIME_ERROR" | "MEMORY_LIMIT_EXCEEDED" | "JUDGE_ERROR";

export type JudgeOutcome = {
  verdict: JudgeVerdict;
  passed: number;
  total: number;
  test?: number;
  runtimeMs: number;
  memoryKb: number;
  details?: string;
};

export type RunOutcome = { stdout: string; stderr: string; status: string; runtimeMs: number; memoryKb: number };

type Result = {
  token: string; status?: { id: number; description: string };
  time?: string; memory?: number; stdout?: string | null; stderr?: string | null;
  compile_output?: string | null; message?: string | null;
};
type Submission = {
  language_id: number; source_code?: string; additional_files?: string; stdin: string; expected_output?: string;
  cpu_time_limit: number; wall_time_limit: number; memory_limit: number; max_file_size: number;
  stack_limit?: number;
  enable_per_process_and_thread_time_limit?: boolean;
  enable_per_process_and_thread_memory_limit?: boolean;
};

/* Measure C++ per process, not per cgroup.
 *
 * Judge0 1.13.1 compiles and runs in the same isolate box, and by default it
 * reads time and memory off that box's cgroup (--cg-timing, cg-mem). When
 * the judge is busy, the compiler's share leaks into the run: on the
 * self-hosted VPS, a dozen simultaneous submissions that included
 * <bits/stdc++.h> came back TIME_LIMIT_EXCEEDED at 3-4 s and ~137 MB. A
 * trivial program cannot use that much, but cc1plus parsing bits/stdc++.h
 * does. The same code on an idle judge ran in 130 ms at under 1 MB, and the
 * same burst with <iostream> (a light compile) was accepted every time.
 *
 * With both flags on, isolate runs without cgroups and measures the process
 * itself, so compile work cannot count against the program. Python has no
 * compile step to leak and keeps the cgroup accounting. */
const perProcess = { enable_per_process_and_thread_time_limit: true, enable_per_process_and_thread_memory_limit: true };

/* The C++ standard. Language 54 runs `g++ main.cpp` with no flags, and GCC 9.2
   without a flag compiles C++14 — so the editor said C++ while anything from
   C++17 (multiset::extract, structured bindings, if constexpr, std::gcd) was a
   compilation error. Kept in step with the compile line in judge-batch.ts. */
export const CPP_STD = "-std=gnu++17";
const cppOptions = { ...perProcess, compiler_options: CPP_STD };

/* Worst case per judged submission: 1 create + MAX_POLLS checks. Kept well
   under the Worker's subrequest ceiling with room for the caller's own reads.
 *
 * The delays back off instead of standing still, and that is the whole point.
 * The old loop polled 22 times at a flat 450ms, which spent its entire budget
 * in 9.7 seconds — fine when the shared judge is idle (a submission settles in
 * about a second) and useless the moment it is not. ce.judge0.com is a queue
 * other people are also standing in: six concurrent submissions from this site
 * alone already push a verdict from 2.3s to 3.6s, and a classroom submitting
 * together pushes it past ten. The learner then got "Judging timed out" for a
 * program that was about to be accepted.
 *
 * Backing off spends its subrequests over minutes rather than 10 seconds, and keeps the early polls dense so the common fast case is still
 * answered in about a second.
 */
const MAX_POLLS = 36;
const BUDGET_MS = 150_000;
const pollDelay = (attempt: number) => Math.min(5000, Math.round(250 * 1.35 ** attempt));

/* 150 s, not 45, since the judge became our own VPS.
 *
 * 45 s was sized for the shared ce.judge0.com, where a job that had not
 * settled by then was usually never going to. A self-hosted queue is
 * different: it is only ever behind, never stuck, and a job the Worker gave up
 * on is still compiled and run afterwards -- the work is spent either way, and
 * the learner was told JUDGE_ERROR for a program that was about to be
 * accepted. A stress test on 2026-09-17 did exactly that: 113 submissions of
 * one C++ solution in 77 s against a judge that clears ~1.2 a second, and the
 * last 42 came back "did not return a verdict within 45s" while the queue was
 * still draining.
 *
 * The budget is shared by everything one judged submission sends (see
 * PollBudget), so the batched job and its per-test fallback together still
 * stay under the Worker's 50-subrequest ceiling with room for the duel
 * route's own calls: at most 2 creates + 36 polls. */
type PollBudget = { polls: number; deadline: number; attempt: number };
const newBudget = (): PollBudget => ({ polls: MAX_POLLS, deadline: Date.now() + BUDGET_MS, attempt: 0 });

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const judgeConfigured = () => Boolean(serverEnv("JUDGE0_URL"));

function endpoint() {
  const url = (serverEnv("JUDGE0_URL") || "https://ce.judge0.com").replace(/\/$/, "");
  const headers: Record<string, string> = { "content-type": "application/json" };
  const apiKey = serverEnv("JUDGE0_API_KEY"), apiHost = serverEnv("JUDGE0_API_HOST");
  if (apiKey) {
    if (apiHost) {
      headers["X-RapidAPI-Key"] = apiKey;
      headers["X-RapidAPI-Host"] = apiHost;
    } else headers["X-Auth-Token"] = apiKey;
  }
  return { url, headers };
}

/* Thrown when the budget runs out. It carries how much of the batch had
   settled, because "the judge is busy, try again" and "the judge is broken"
   are different problems and the learner is the one who has to tell them
   apart. */
class JudgeTimeout extends Error {
  constructor(readonly done: number, readonly total: number, readonly lastError = "") {
    super(
      `The judge did not return a verdict within ${Math.round(BUDGET_MS / 1000)}s ` +
      `(${done}/${total} tests finished). ` +
      // A batch that never settled because every read was refused is a
      // different problem from a queue that was merely slow, and saying so is
      // what turns "try again" into something anyone can act on.
      (lastError
        ? `The judge kept refusing the read (${lastError}).`
        : "The judge queue is busy — try again in a moment."),
    );
    this.name = "JudgeTimeout";
  }
}

/* Thrown when Judge0 refuses to take the job at all and kept refusing through
   the retries below. Kept apart from a plain Error so judgeTests does not
   answer a refusing judge by sending it five more jobs. */
class JudgeUnavailable extends Error {
  constructor(readonly status: number, body: string) {
    super(`Judge0 returned ${status}${body ? `: ${body}` : ""}`);
    this.name = "JudgeUnavailable";
  }
}

/* Statuses that mean "not now" rather than "never". Judge0 answers 503 when
   its queue is full (MAX_QUEUE_SIZE) and Caddy answers 502/504 while the
   server container restarts — both seen on 2026-10-14, when every submission
   for twelve minutes came back JUDGE_ERROR "Judge0 returned 503" although the
   same programs were accepted the moment the judge was back. */
const RETRYABLE = new Set([429, 502, 503, 504]);
const CREATE_RETRY_MS = 30_000;

/* `prebuilt` is the request already built (a Blob over prepared tests, see
   judge-batch.ts); a Blob can be sent again on a retry. */
async function createJobs(url: string, headers: Record<string, string>, submissions: Submission[], budget: PollBudget, prebuilt?: Blob) {
  const giveUpAt = Math.min(budget.deadline, Date.now() + CREATE_RETRY_MS);
  for (let attempt = 0; ; attempt++) {
    const created = await fetch(`${url}/submissions/batch?base64_encoded=false`, {
      method: "POST", headers, body: prebuilt ?? JSON.stringify({ submissions }),
    });
    if (created.ok) return created;
    const body = (await created.text().catch(() => "")).replace(/\s+/g, " ").trim().slice(0, 200);
    const wait = Math.min(8000, 1000 * 2 ** attempt);
    // Each retry is a subrequest, so it is paid for out of the same poll budget.
    if (!RETRYABLE.has(created.status) || budget.polls <= 1 || Date.now() + wait > giveUpAt) {
      throw new JudgeUnavailable(created.status, body);
    }
    console.warn(`judge: Judge0 refused the job (${created.status} ${body}); retrying in ${wait}ms`);
    budget.polls--;
    await sleep(wait);
  }
}

/* Judge0 returns the text fields base64-encoded (see the note in execute).
   TextDecoder replaces an undecodable byte with U+FFFD rather than throwing,
   which is what we want: a mangled character in a compiler message is still a
   usable compiler message. */
const decodeField = <T extends string | null | undefined>(value: T): T | string => {
  if (!value) return value;
  try {
    const binary = atob(value);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return value;   // already plain text: nothing lost by leaving it alone
  }
};

const isFinal = (r: Result) => (r.status?.id || 0) > 2;

/** Called as tests settle, so a caller can stream "test 3/5" to the learner
 *  while the batch is still running. */
export type JudgeProgress = (settled: number, total: number) => void;

async function execute(submissions: Submission[], onProgress?: JudgeProgress, budget: PollBudget = newBudget(), body?: Blob): Promise<Result[]> {
  const { url, headers } = endpoint();
  const created = await createJobs(url, headers, submissions, budget, body);
  const tokens = ((await created.json()) as Array<{ token?: string }>).map((x) => x.token).filter(Boolean) as string[];
  if (tokens.length !== submissions.length) throw new Error("Judge did not accept every test.");

  /* base64 on the way back, plain on the way in.
   *
   * A compiler's diagnostics are not guaranteed to be valid UTF-8 — gcc quotes
   * fragments of the source, and a stray byte is enough. Asked for plain text,
   * Judge0 refuses the WHOLE batch with
   *   "some attributes for this submission cannot be converted to UTF-8"
   * and the poll loop below read that as "not ready yet", retried for the full
   * 45 seconds and reported that the judge queue was busy. Every compilation
   * error — the single most common thing a beginner submits — came back as
   * "try again in a moment" instead of the compiler's message.
   *
   * The flag is per request, so submissions are still created as plain text
   * (our own inputs are known-good UTF-8) and only the read asks for base64. */
  const query = `${url}/submissions/batch?tokens=${tokens.join(",")}&base64_encoded=true` +
    `&fields=token,status,time,memory,stdout,stderr,compile_output,message`;
  let settled = 0;
  let lastPollError = "";
  for (; budget.polls > 0 && Date.now() < budget.deadline; budget.polls--) {
    await sleep(Math.max(0, Math.min(pollDelay(budget.attempt++), budget.deadline - Date.now())));
    const checked = await fetch(query, { headers });
    if (!checked.ok) {
      // Remembered rather than swallowed: a batch that never settles because
      // the judge kept refusing the read should not be reported as a queue
      // that was merely slow.
      lastPollError = `HTTP ${checked.status}`;
      continue;
    }
    const results = ((await checked.json()) as { submissions: Result[] }).submissions || [];
    if (results.length !== tokens.length) continue;
    for (const r of results) {
      r.stdout = decodeField(r.stdout);
      r.stderr = decodeField(r.stderr);
      r.compile_output = decodeField(r.compile_output);
      r.message = decodeField(r.message);
    }
    settled = results.filter(isFinal).length;
    onProgress?.(settled, tokens.length);
    // Status ids 1 and 2 are "in queue" and "processing"; anything above is final.
    if (results.every(isFinal)) return results;
    /* A verdict can be decided before the batch is: once a test has failed and
       every test ahead of it has settled, the tests still queued behind it
       cannot change the answer, and the learner should not wait on them. */
    const failed = results.findIndex((r) => isFinal(r) && r.status!.id !== 3);
    if (failed !== -1 && results.slice(0, failed).every(isFinal)) return results;
  }
  throw new JudgeTimeout(settled, tokens.length, lastPollError);
}

export function verdictFor(result: Result): JudgeVerdict {
  const id = result.status?.id || 0;
  if (id === 3) return "ACCEPTED";
  if (id === 4) return "WRONG_ANSWER";
  if (id === 5) return "TIME_LIMIT_EXCEEDED";
  if (id === 6) return "COMPILATION_ERROR";
  if (id >= 7 && id <= 12) return "RUNTIME_ERROR";
  if (String(result.status?.description || "").toLowerCase().includes("memory")) return "MEMORY_LIMIT_EXCEEDED";
  return "JUDGE_ERROR";
}

export const isJudgeableProblem = (key: string): key is keyof typeof tests => key in tests;

/** Runs a submission against a problem's hidden tests. The one path to a
 *  verdict — a duel submission, a practice submission and a bot submission all
 *  arrive here, which is what makes a bot's WRONG_ANSWER a real one. */
export async function judgeSource(
  problemId: string, language: Language, sourceCode: string, onProgress?: JudgeProgress,
): Promise<JudgeOutcome> {
  if (!isJudgeableProblem(problemId)) {
    return { verdict: "JUDGE_ERROR", passed: 0, total: 0, runtimeMs: 0, memoryKb: 0, details: "Unknown problem." };
  }
  // Widen the cases before mapping: a union of hundreds of literal tuples
  // makes TypeScript compare every overload pair as the bank grows.
  const cases: ReadonlyArray<{ stdin: string; expected_output: string }> = tests[problemId];
  /* A problem that says "2 s" on its page has to be judged at 2 s. The budget
     is stated for C++ and scaled from there, so Python keeps the head start it
     was given rather than losing it on exactly the problems that need it most. */
  const scale = (problemCpuSeconds[problemId] ?? limits.cpp20.cpu) / limits.cpp20.cpu;
  const submissions: Submission[] = cases.map((test) => ({
    language_id: languageIds[language], source_code: sourceCode,
    stdin: test.stdin, expected_output: test.expected_output,
    cpu_time_limit: limits[language].cpu * scale, wall_time_limit: limits[language].wall * scale,
    memory_limit: 262144, max_file_size: 1024, stack_limit: STACK_KB,
    ...(language === "cpp20" ? cppOptions : {}),
  }));

  try {
    const generated = bigTests[problemId] || [];
    const results = await judgeTests(language, sourceCode, cases, generated, submissions, scale, onProgress);
    // Normally stored + generated. Generated tests exist only on the batched
    // path, so a submission the per-test fallback finished is judged on the
    // stored ones alone and reports that many.
    const total = results.length < submissions.length + generated.length && results.every((r) => r.status?.id === 3)
      ? results.length : submissions.length + generated.length;
    const runtimeMs = Math.ceil(Math.max(0, ...results.map((r) => Number(r.time || 0))) * 1000);
    const memoryKb = Math.max(0, ...results.map((r) => r.memory || 0));
    const failedIndex = results.findIndex((r) => r.status?.id !== 3);
    if (failedIndex === -1) {
      return { verdict: "ACCEPTED", passed: total, total, runtimeMs, memoryKb };
    }
    const failed = results[failedIndex];
    return {
      verdict: verdictFor(failed), test: failedIndex + 1, passed: failedIndex, total,
      runtimeMs, memoryKb,
      details: failed.compile_output || failed.stderr || failed.message || failed.status?.description || undefined,
    };
  } catch (error) {
    return {
      verdict: "JUDGE_ERROR", passed: 0, total: submissions.length, runtimeMs: 0, memoryKb: 0,
      details: error instanceof Error ? error.message : "Judge service unavailable",
    };
  }
}

/** A contest problem the owner wrote on the site: its tests and limits come
 *  from the database (contest_judge_spec, 065) rather than from tests.ts.
 *  Same path to a verdict otherwise, so its WRONG_ANSWER means what a bank
 *  problem's does. The time limit is stated for C++ and scaled for Python,
 *  exactly as problemCpuSeconds is. */
export async function judgeCases(
  cases: ReadonlyArray<{ stdin: string; expected_output: string }>, timeLimitMs: number, memoryMb: number,
  language: Language, sourceCode: string, onProgress?: JudgeProgress,
): Promise<JudgeOutcome> {
  if (!cases.length) {
    return { verdict: "JUDGE_ERROR", passed: 0, total: 0, runtimeMs: 0, memoryKb: 0, details: "This problem has no tests yet." };
  }
  const scale = Math.max(0.25, timeLimitMs / 1000) / limits.cpp20.cpu;
  const memoryKb = Math.round(Math.max(16, memoryMb) * 1024);
  const submissions: Submission[] = cases.map((test) => ({
    language_id: languageIds[language], source_code: sourceCode,
    stdin: test.stdin, expected_output: test.expected_output,
    cpu_time_limit: limits[language].cpu * scale, wall_time_limit: limits[language].wall * scale,
    memory_limit: memoryKb, max_file_size: 1024, stack_limit: STACK_KB,
    ...(language === "cpp20" ? cppOptions : {}),
  }));
  try {
    const results = await judgeTests(language, sourceCode, cases, [], submissions, scale, onProgress, memoryKb);
    const total = submissions.length;
    const runtimeMs = Math.ceil(Math.max(0, ...results.map((r) => Number(r.time || 0))) * 1000);
    const used = Math.max(0, ...results.map((r) => r.memory || 0));
    const failedIndex = results.findIndex((r) => r.status?.id !== 3);
    if (failedIndex === -1) return { verdict: "ACCEPTED", passed: total, total, runtimeMs, memoryKb: used };
    const failed = results[failedIndex];
    return {
      verdict: verdictFor(failed), test: failedIndex + 1, passed: failedIndex, total, runtimeMs, memoryKb: used,
      details: failed.compile_output || failed.stderr || failed.message || failed.status?.description || undefined,
    };
  } catch (error) {
    return {
      verdict: "JUDGE_ERROR", passed: 0, total: submissions.length, runtimeMs: 0, memoryKb: 0,
      details: error instanceof Error ? error.message : "Judge service unavailable",
    };
  }
}

/** judgeCases for tests already turned into request bytes (prepareTests):
 *  the contest route's path, where tests run to megabytes. The verdict rules
 *  are judgeCases' own; only the batched job's body is built differently,
 *  and the tests become objects only if the per-test fallback needs them. */
export async function judgePrepared(
  prepared: PreparedTests, timeLimitMs: number, memoryMb: number,
  language: Language, sourceCode: string, onProgress?: JudgeProgress,
): Promise<JudgeOutcome> {
  const total = prepared.count;
  if (!total) {
    return { verdict: "JUDGE_ERROR", passed: 0, total: 0, runtimeMs: 0, memoryKb: 0, details: "This problem has no tests yet." };
  }
  const scale = Math.max(0.25, timeLimitMs / 1000) / limits.cpp20.cpu;
  const memoryKb = Math.round(Math.max(16, memoryMb) * 1024);
  const outcome = (results: Result[]): JudgeOutcome => {
    const runtimeMs = Math.ceil(Math.max(0, ...results.map((r) => Number(r.time || 0))) * 1000);
    const used = Math.max(0, ...results.map((r) => r.memory || 0));
    const failedIndex = results.findIndex((r) => r.status?.id !== 3);
    if (failedIndex === -1) return { verdict: "ACCEPTED", passed: total, total, runtimeMs, memoryKb: used };
    const failed = results[failedIndex];
    return {
      verdict: verdictFor(failed), test: failedIndex + 1, passed: failedIndex, total, runtimeMs, memoryKb: used,
      details: failed.compile_output || failed.stderr || failed.message || failed.status?.description || undefined,
    };
  };
  let settled: Result[] = [];
  const budget = newBudget();
  try {
    const key = newBatchKey();
    onProgress?.(0, total);
    const body = preparedBatchBody(language, sourceCode, prepared, {
      cpu: limits[language].cpu * scale, wall: limits[language].wall * scale, memoryKb, outputKb: 1024,
    }, key);
    const placeholder = [{} as Submission];   // one job; its body is the Blob
    const [result] = await execute(placeholder, onProgress && ((done) => { if (!done) onProgress(0, total); }), budget, body);
    if (result.status?.id === 6) return outcome([{ ...result, status: { id: 6, description: "Compilation Error" } }]);
    settled = (await parseBatchOutput(result.stdout, total, key)).map((r) => ({ token: result.token, ...r }));
    const last = settled[settled.length - 1];
    if (settled.length === total || (last && last.status?.id !== 3)) {
      onProgress?.(total, total);
      return outcome(settled);
    }
    console.warn(`judge: prepared job settled ${settled.length}/${total} (status ${result.status?.id} ${result.status?.description}); judging the rest per test`);
  } catch (error) {
    if (error instanceof JudgeTimeout || error instanceof JudgeUnavailable) {
      return { verdict: "JUDGE_ERROR", passed: 0, total, runtimeMs: 0, memoryKb: 0, details: error.message };
    }
    console.warn(`judge: prepared job failed (${error instanceof Error ? error.message : error}); judging per test`);
  }
  try {
    const offset = settled.length;
    const rest = unprepareTests(prepared).slice(offset).map((test): Submission => ({
      language_id: languageIds[language], source_code: sourceCode,
      stdin: test.stdin, expected_output: test.expected_output,
      cpu_time_limit: limits[language].cpu * scale, wall_time_limit: limits[language].wall * scale,
      memory_limit: memoryKb, max_file_size: 1024, stack_limit: STACK_KB,
      ...(language === "cpp20" ? cppOptions : {}),
    }));
    const more = await execute(rest, onProgress && ((done, n) => onProgress(offset + done, offset + n)), budget);
    return outcome(settled.concat(more));
  } catch (error) {
    return {
      verdict: "JUDGE_ERROR", passed: 0, total, runtimeMs: 0, memoryKb: 0,
      details: error instanceof Error ? error.message : "Judge service unavailable",
    };
  }
}

/** One subtask of a scored (IOI) submission. */
export type SubtaskOutcome = {
  n: number; points: number; ok: boolean; verdict: JudgeVerdict | "SKIPPED"; passed: number; total: number;
};
export type ScoredOutcome = JudgeOutcome & { score: number; maxScore: number; subtasks: SubtaskOutcome[] };

/** A teacher's problem (085): tests in subtasks, each worth its own points.
 *  The whole submission is still one Judge0 job; the runner just keeps going
 *  past a failure, skipping only the rest of the subtask it sank. An ICPC
 *  problem is one subtask, so it is all or nothing through the same path. */
export async function judgeGrouped(
  cases: ReadonlyArray<{ stdin: string; expected_output: string; group: number }>,
  groups: ReadonlyArray<{ n: number; points: number }>,
  timeLimitMs: number, memoryMb: number, language: Language, sourceCode: string, onProgress?: JudgeProgress,
): Promise<ScoredOutcome> {
  const maxScore = groups.reduce((s, g) => s + g.points, 0);
  const blank = (verdict: JudgeVerdict, details?: string): ScoredOutcome => ({
    verdict, passed: 0, total: cases.length, runtimeMs: 0, memoryKb: 0, details, score: 0, maxScore,
    subtasks: groups.map((g) => ({
      n: g.n, points: g.points, ok: false, verdict: "SKIPPED", passed: 0,
      total: cases.filter((c) => c.group === g.n).length,
    })),
  });
  if (!cases.length) return blank("JUDGE_ERROR", "This problem has no tests yet.");

  const scale = Math.max(0.25, timeLimitMs / 1000) / limits.cpp20.cpu;
  const memoryKb = Math.round(Math.max(16, memoryMb) * 1024);
  const total = cases.length;
  let results: Result[] = [];
  try {
    const key = newBatchKey();
    const budget = newBudget();
    onProgress?.(0, total);
    const job = buildBatchSubmission(language, sourceCode, cases, {
      cpu: limits[language].cpu * scale, wall: limits[language].wall * scale, memoryKb, outputKb: 1024,
    }, key, cases.map((c) => c.group));
    const [result] = await execute([job], onProgress && ((done) => { if (!done) onProgress(0, total); }), budget);
    if (result.status?.id === 6) {
      return blank("COMPILATION_ERROR", result.compile_output || result.stderr || result.message || undefined);
    }
    results = (await parseBatchOutput(result.stdout, total, key, true)).map((r) => ({ token: result.token, ...r }));
    if (results.length < total) {
      /* The job stopped short (its own limits, or a refused zip). The rest is
         judged test by test; a test that never settles counts as failed. */
      console.warn(`judge: grouped job settled ${results.length}/${total}; judging the rest per test`);
      const offset = results.length;
      const rest = await execute(cases.slice(offset).map((test) => ({
        language_id: languageIds[language], source_code: sourceCode,
        stdin: test.stdin, expected_output: test.expected_output,
        cpu_time_limit: limits[language].cpu * scale, wall_time_limit: limits[language].wall * scale,
        memory_limit: memoryKb, max_file_size: 1024, stack_limit: STACK_KB,
        ...(language === "cpp20" ? cppOptions : {}),
      })), onProgress && ((done, n) => onProgress(offset + done, offset + n)), budget);
      results = results.concat(rest.map((r) => (isFinal(r) ? r : { ...r, status: { id: 13, description: "Not judged" } })));
    }
    onProgress?.(total, total);
  } catch (error) {
    return blank("JUDGE_ERROR", error instanceof Error ? error.message : "Judge service unavailable");
  }

  const subtasks: SubtaskOutcome[] = groups.map((g) => {
    const mine = cases.map((c, i) => ({ c, r: results[i] })).filter((x) => x.c.group === g.n);
    const failed = mine.find((x) => x.r?.status?.id !== 3 && x.r?.status?.id !== SKIPPED);
    const ok = mine.length > 0 && mine.every((x) => x.r?.status?.id === 3);
    return {
      n: g.n, points: g.points, ok, total: mine.length,
      passed: mine.filter((x) => x.r?.status?.id === 3).length,
      verdict: ok ? "ACCEPTED" : failed?.r ? verdictFor(failed.r) : "SKIPPED",
    };
  });
  const firstFail = results.findIndex((r) => r.status?.id !== 3 && r.status?.id !== SKIPPED);
  const failed = firstFail >= 0 ? results[firstFail] : null;
  return {
    verdict: failed ? verdictFor(failed) : "ACCEPTED",
    ...(failed ? { test: firstFail + 1, details: failed.stderr || failed.message || failed.status?.description || undefined } : {}),
    passed: results.filter((r) => r.status?.id === 3).length, total,
    runtimeMs: Math.ceil(Math.max(0, ...results.map((r) => Number(r.time || 0))) * 1000),
    memoryKb: Math.max(0, ...results.map((r) => r.memory || 0)),
    score: subtasks.reduce((s, t) => s + (t.ok ? t.points : 0), 0), maxScore, subtasks,
  };
}

/* The whole submission as one Judge0 job first (see judge-batch.ts: one
 * compile instead of one per test), and test by test for whatever that job
 * could not settle.
 *
 * The fallback is for a job Judge0 refused -- an install without multi-file
 * programs, limits it will not accept -- or one that ended before every test
 * had a trustworthy result. It is NOT for a job that is merely still queued
 * when the poll budget runs out: that judge is busy, and handing it five more
 * jobs would make it busier, so the timeout is reported as it always was. */
async function judgeTests(
  language: Language, sourceCode: string, cases: ReadonlyArray<{ stdin: string; expected_output: string }>,
  generated: ReadonlyArray<GeneratedTest>, submissions: Submission[], scale: number, onProgress?: JudgeProgress,
  memoryKb = 262144,
): Promise<Result[]> {
  // Stored tests first, then the large generated ones: a wrong answer shows
  // on a small test before any time is spent building a big input.
  const total = submissions.length + generated.length;
  let settled: Result[] = [];
  const key = newBatchKey();
  const budget = newBudget();
  try {
    onProgress?.(0, total);
    const job = buildBatchSubmission(language, sourceCode, [...cases, ...generated], {
      cpu: limits[language].cpu * scale, wall: limits[language].wall * scale, memoryKb, outputKb: 1024,
    }, key);
    // The job is one token, so its own progress is 0/1 until the end. Every
    // poll is still reported as 0/total: the stream stays visibly alive for
    // the minutes a busy queue can take.
    const [result] = await execute([job], onProgress && ((done) => { if (!done) onProgress(0, total); }), budget);
    if (result.status?.id === 6) {
      // A compile error is the verdict for every test; there is nothing to fall back to.
      return [{ ...result, status: { id: 6, description: "Compilation Error" } }];
    }
    settled = (await parseBatchOutput(result.stdout, total, key)).map((r) => ({ token: result.token, ...r }));
    const last = settled[settled.length - 1];
    if (settled.length === total || (last && last.status?.id !== 3)) {
      onProgress?.(total, total);
      return settled;
    }
    console.warn(`judge: batched job settled ${settled.length}/${total} (status ${result.status?.id} ${result.status?.description}); judging the rest per test`);
  } catch (error) {
    if (error instanceof JudgeTimeout || error instanceof JudgeUnavailable) throw error;
    console.warn(`judge: batched job failed (${error instanceof Error ? error.message : error}); judging per test`);
  }
  const offset = settled.length;
  // The per-test path cannot build generated inputs; it finishes the stored
  // tests only, and a batch that got past them has nothing left to give it.
  if (offset >= submissions.length) return settled;
  const rest = await execute(submissions.slice(offset), onProgress && ((done, n) => onProgress(offset + done, offset + n)), budget);
  return settled.concat(rest);
}

/** Playground mode: the learner's own stdin, no expected output, no verdict.
 *  A compiler, not a judge — it must never touch the hidden tests. */
export async function runSource(language: Language, sourceCode: string, stdin: string): Promise<RunOutcome> {
  const result = (await execute([{
    language_id: languageIds[language], source_code: sourceCode, stdin: stdin || "",
    cpu_time_limit: 5, wall_time_limit: 10, memory_limit: 262144, max_file_size: 1024, stack_limit: STACK_KB,
    ...(language === "cpp20" ? cppOptions : {}),
  }]))[0];
  return {
    stdout: result.stdout || "",
    stderr: result.stderr || result.compile_output || result.message || "",
    status: result.status?.id === 3 ? "OK" : result.status?.description || "",
    runtimeMs: Math.ceil(Number(result.time || 0) * 1000),
    memoryKb: result.memory || 0,
  };
}
