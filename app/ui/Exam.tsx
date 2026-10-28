"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { translator, type Lang } from "./i18n";
import { MathText } from "./math-text";
import { CodeEditor, type EditorLang } from "./CodeEditor";
import { judgeFetch, judgeRefusal } from "./judge-client";
import { readDraft, writeDraft } from "./drafts";
import { verdictLabel } from "./social-ui";
import { noCopy, COPYABLE } from "./no-copy";
import { Clock } from "./Contests";
import { publicRpc, ownerRpc, when, lasting, countdown, LANGS } from "./contest-data";
import { TIcon, I, SubtaskTable, ErrorReport, SourceView } from "./teacher-ui";
import { topicColor, posLabel, readJudgeStream, type ExamInfo, type ExamMine, type ExamProblem, type ScoredReply } from "./teacher-data";

/* A student's exam, /exam/<code> (085).
 *
 * Joining asks for the student's real name — the teacher grades a class
 * register, not a list of nicknames. Before the start the page is a clock;
 * from the start it is the student's own draw of problems (each student gets
 * different ones from the same topics), an editor, and the subtask-by-subtask
 * result of every submission. The statements cannot be copied out. */

const STARTER: Record<EditorLang, string> = {
  cpp20: "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    \n    return 0;\n}\n",
  python3: "import sys\ninput = sys.stdin.readline\n\n",
};
const NO_COPY = noCopy(".cxp-sample");

function Prose({ text }: { text: string }) {
  const parts = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return <>{parts.map((p, i) => <p key={i} className="cxp-para"><MathText text={p} /></p>)}</>;
}

export function Exam({ lang, code, signed, authLoading, onSignIn, onTeacher }: {
  lang: Lang; code: string; signed: boolean; authLoading: boolean; onSignIn: () => void; onTeacher: () => void;
}) {
  const t = translator(lang);
  const [info, setInfo] = useState<ExamInfo | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "missing" | "error" | "not-migrated">("loading");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [skew, setSkew] = useState(0);   // server clock − this clock

  const lookup = useCallback(() => publicRpc<ExamInfo>("exam_lookup", { p_code: code }).then((got) => {
    if (got.state !== "ready") { setState(got.state === "missing" ? "missing" : got.state === "not-migrated" ? "not-migrated" : "error"); return; }
    setInfo(got.data);
    setSkew(new Date(got.data.now).getTime() - Date.now());
    setName((n) => n || got.data.full_name || "");
    setState("ready");
  }), [code]);
  useEffect(() => { if (!authLoading) void lookup(); }, [lookup, authLoading, signed]);

  const join = async () => {
    if (busy || name.trim().length < 3) return;
    setBusy(true); setNote(null);
    const got = await ownerRpc("exam_join", { p_code: code, p_full_name: name.trim() });
    setBusy(false);
    if (!got.ok) {
      const key = ["already_sat", "finished", "closed", "bad_name", "not_found"].find((k) => got.error.includes(k));
      setNote(key ? t(`exam.join_${key}`) : t("teacher.err_generic", { error: got.error }));
      return;
    }
    await lookup();
  };

  if (state !== "ready" || !info) {
    return <div className="ex">{state === "loading" ? <div className="screen-state" role="status"><span className="spinner" aria-hidden /></div>
      : <section className="ex-card panel"><span className="tc-welcome-ic"><TIcon d={I.exam} size={30} /></span>
        <h1>{t(state === "missing" ? "exam.missing" : state === "not-migrated" ? "teacher.not_migrated" : "teacher.err_network")}</h1>
        {state === "missing" && <p className="muted">{t("exam.missing_d", { code })}</p>}
      </section>}</div>;
  }

  const start = new Date(info.starts_at).getTime(), end = start + info.duration_minutes * 60_000;
  const teacherName = info.teacher ? info.teacher.display_name || info.teacher.username : "";

  const intro = <section className="ex-card panel">
    <span className="tc-welcome-ic"><TIcon d={I.exam} size={30} /></span>
    <p className="eyebrow">{t("exam.eyebrow")}</p>
    <h1>{info.title}</h1>
    {teacherName && <p className="muted">{t("exam.by", { name: teacherName })}</p>}
    {info.description && <p className="ex-desc">{info.description}</p>}
    <ul className="ex-facts">
      <li><TIcon d={I.clock} /><span><small>{t("exam.starts")}</small><b>{when(info.starts_at, lang)}</b></span></li>
      <li><TIcon d={I.clock} /><span><small>{t("exam.duration")}</small><b>{lasting(info.duration_minutes, lang)}</b></span></li>
      <li><TIcon d={I.layers} /><span><small>{t("exam.problems")}</small><b>{info.problems}</b></span></li>
      <li><TIcon d={I.users} /><span><small>{t("exam.joined")}</small><b>{info.participants}</b></span></li>
    </ul>
    {info.topics.length > 0 && <div className="tc-exam-topics">{info.topics.map((x, i) => <span key={i} className="tc-chip">{x}</span>)}</div>}
  </section>;

  if (info.is_teacher) {
    return <div className="ex">{intro}
      <div className="notice notice-info ex-note">{t("exam.you_are_teacher")}
        <button type="button" className="secondary tc-sm" onClick={onTeacher}>{t("exam.to_dashboard")}</button></div>
    </div>;
  }
  if (!signed) {
    return <div className="ex">{intro}
      <section className="ex-join panel">
        <h2>{t("exam.sign_in_title")}</h2>
        <p className="muted">{t("exam.sign_in_d")}</p>
        <button type="button" className="primary" onClick={onSignIn}>{t("exam.sign_in")}</button>
      </section>
    </div>;
  }
  if (!info.joined) {
    // The server's clock when the page was read: close enough to decide whether joining is still open.
    const now = new Date(info.now).getTime();
    const closed = now >= end || (now >= start && !info.late_join);
    return <div className="ex">{intro}
      <form className="ex-join panel" onSubmit={(e) => { e.preventDefault(); void join(); }}>
        <h2>{t("exam.join_title")}</h2>
        {closed ? <p className="notice notice-error">{t(now >= end ? "exam.join_finished" : "exam.join_closed")}</p> : <>
          <p className="muted">{t("exam.join_d")}</p>
          <label className="tc-field">
            <span>{t("exam.full_name")}</span>
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} maxLength={80} placeholder={t("exam.full_name_ph")} />
          </label>
          {note && <p className="notice notice-error">{note}</p>}
          <button type="submit" className="primary" disabled={busy || name.trim().length < 3}>{busy ? t("teacher.saving") : t("exam.join")}</button>
        </>}
      </form>
    </div>;
  }
  return <ExamRoom lang={lang} code={code} info={info} skew={skew} />;
}

/* ------------------------------------------------------------- the watch */

/* An exam the teacher marked "lock screen" (087) asks for full screen and
   notices the student leaving it: another tab, another window, Esc out of
   full screen. A web page cannot stop that; it can cover the exam until the
   student comes back, and tell the teacher every time. Pasting is blocked too,
   since the only code worth pasting comes from somewhere else. */
function useExamWatch(code: string, active: boolean) {
  const [lock, setLock] = useState(false);
  const [leaves, setLeaves] = useState(0);
  const [entered, setEntered] = useState(false);
  const [away, setAway] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    let live = true;
    void publicRpc<{ lock_screen: boolean; leaves: number | null }>("exam_rules", { p_code: code }).then((got) => {
      if (!live || got.state !== "ready") return;   // before 087: no watch
      setLock(Boolean(got.data.lock_screen));
      setLeaves(got.data.leaves ?? 0);
    });
    return () => { live = false; };
  }, [code]);

  useEffect(() => {
    if (!lock || !active || !entered) return;
    // One leave is one leave: a blur and the tab hiding a moment later are the same exit.
    const leave = () => {
      if (Date.now() - last.current < 3000) return;
      last.current = Date.now();
      setAway(true);
      void ownerRpc<{ ok: boolean; leaves?: number }>("exam_leave", { p_code: code }).then((got) => {
        if (got.ok && got.data?.leaves) setLeaves(got.data.leaves);
      });
    };
    const onVisibility = () => { if (document.visibilityState === "hidden") leave(); };
    const onFullscreen = () => { if (document.fullscreenEnabled && !document.fullscreenElement) leave(); };
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("fullscreenchange", onFullscreen);
    window.addEventListener("blur", leave);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("fullscreenchange", onFullscreen);
      window.removeEventListener("blur", leave);
    };
  }, [lock, active, entered, code]);

  // Over: let the student out of full screen.
  useEffect(() => {
    if (lock && !active && document.fullscreenElement) void document.exitFullscreen().catch(() => {});
  }, [lock, active]);

  const enter = () => {
    if (document.fullscreenEnabled && !document.fullscreenElement) {
      void document.documentElement.requestFullscreen().catch(() => {});
    }
    last.current = Date.now();
    setEntered(true);
    setAway(false);
  };
  return { watched: lock, lock: lock && active, leaves, covered: lock && active && (!entered || away), away, enter };
}

/* --------------------------------------------------------------- the room */

function ExamRoom({ lang, code, info, skew }: { lang: Lang; code: string; info: ExamInfo; skew: number }) {
  const t = translator(lang);
  const [mine, setMine] = useState<ExamMine | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pos, setPos] = useState(1);
  const [now, setNow] = useState(() => Date.now() + skew);

  const load = useCallback(() => ownerRpc<ExamMine | null>("exam_my", { p_code: code }).then((got) => {
    if (!got.ok) { setError(got.error); return; }
    setMine(got.data);
  }), [code]);
  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now() + skew), 1000);
    return () => window.clearInterval(id);
  }, [skew]);

  const start = new Date(info.starts_at).getTime();
  const end = mine?.ok ? new Date(mine.ends_at).getTime() : start + info.duration_minutes * 60_000;
  // The clock crossing the start or the end reloads the room once.
  const phase = now < start ? "upcoming" : now < end ? "live" : "finished";
  const watch = useExamWatch(code, phase === "live" && !(mine?.ok && mine.finished));
  const [pasteNote, setPasteNote] = useState(false);
  const seen = useRef(phase);
  useEffect(() => {
    if (seen.current !== phase) { seen.current = phase; void load(); }
  }, [phase, load]);
  // The teacher can end the exam early or extend it: re-read now and then.
  useEffect(() => {
    if (phase !== "live") return;
    const id = window.setInterval(() => void load(), 60_000);
    return () => window.clearInterval(id);
  }, [phase, load]);

  if (error) return <div className="ex"><div className="notice notice-error">{t("teacher.err_generic", { error })}</div></div>;
  if (!mine) return <div className="ex"><div className="screen-state" role="status"><span className="spinner" aria-hidden /></div></div>;

  if (!mine.ok) {
    return <div className="ex">
      <section className="ex-card panel ex-wait">
        <p className="eyebrow">{t("exam.eyebrow")}</p>
        <h1>{info.title}</h1>
        <p className="muted">{t("exam.joined_as", { name: info.full_name || "" })}</p>
        <h2>{t("exam.starts_in")}</h2>
        <Clock ms={Math.max(0, start - now)} lang={lang} big />
        <ul className="ex-rules">
          <li>{t("exam.rule_random")}</li>
          <li>{t("exam.rule_best")}</li>
          <li>{t("exam.rule_time", { d: lasting(info.duration_minutes, lang) })}</li>
          {watch.watched && <li><b>{t("exam.rule_lock")}</b></li>}
        </ul>
      </section>
    </div>;
  }

  const problems = mine.problems;
  const current = problems.find((p) => p.pos === pos) || problems[0];
  const finished = mine.finished || phase === "finished";
  const scored = mine.show_scores || finished;
  const total = problems.reduce((s, p) => s + (p.score ?? 0), 0);
  const max = problems.reduce((s, p) => s + p.max, 0);
  const left = end - now;

  const blockPaste = (e: React.ClipboardEvent | React.DragEvent) => {
    e.preventDefault();
    setPasteNote(true);
    window.setTimeout(() => setPasteNote(false), 2500);
  };

  return <div className="ex ex-room" onPasteCapture={watch.lock ? blockPaste : undefined} onDropCapture={watch.lock ? blockPaste : undefined}>
    {watch.covered && <div className="ex-lock" role="dialog" aria-modal="true">
      <div className={`ex-lock-card panel${watch.away ? " away" : ""}`}>
        <span className="tc-welcome-ic"><TIcon d={I.eye} size={30} /></span>
        <h2>{t(watch.away ? "exam.lock_away_title" : "exam.lock_title")}</h2>
        <p className="muted">{t(watch.away ? "exam.lock_away_d" : "exam.lock_d")}</p>
        {watch.leaves > 0 && <p className="ex-lock-count">{t("exam.lock_count", { n: watch.leaves })}</p>}
        <button type="button" className="primary" onClick={watch.enter}>{t(watch.away ? "exam.lock_back" : "exam.lock_start")}</button>
      </div>
    </div>}
    {pasteNote && <div className="ex-toast" role="status">{t("exam.paste_blocked")}</div>}
    <header className="ex-bar panel">
      <div className="ex-bar-title">
        <small className="muted">{t("exam.eyebrow")} · {info.full_name}</small>
        <b>{info.title}</b>
      </div>
      {watch.lock && <span className="ex-watch" title={t("exam.lock_on_d")}><TIcon d={I.eye} size={14} />{watch.leaves}</span>}
      {scored && <div className="ex-score"><b>{total}</b><small>/{max} {t("teacher.points_short")}</small></div>}
      <div className={`ex-timer${!finished && left < 5 * 60_000 ? " hot" : ""}`} role="timer">
        <small>{finished ? t("exam.finished") : t("exam.left")}</small>
        <b className="mono">{finished ? "00:00:00" : countdown(left, lang)}</b>
      </div>
    </header>
    {finished && <div className="notice notice-info ex-note">{t(scored ? "exam.finished_note" : "exam.finished_hidden")}</div>}
    {!problems.length && <div className="notice">{t("exam.no_problems")}</div>}

    {problems.length > 0 && <nav className="ex-tabs" aria-label={t("exam.problems")}>
      {problems.map((p) => {
        const ratio = p.max && p.score !== null ? p.score / p.max : 0;
        return <button key={p.pos} type="button" className={p.pos === current.pos ? "on" : undefined}
          style={{ ["--tc" as string]: topicColor(p.color) }} onClick={() => setPos(p.pos)}>
          <b>{posLabel(p.pos)}</b>
          <span><small>{p.topic}</small>{p.title}</span>
          {scored && p.attempts > 0 && <em className={ratio >= 1 ? "full" : ratio > 0 ? "part" : "zero"}>{p.score}/{p.max}</em>}
        </button>;
      })}
    </nav>}

    {current && <ProblemView key={current.pos} lang={lang} p={current} finished={finished} scored={scored}
      submissions={mine.submissions.filter((s) => s.pos === current.pos)} onJudged={() => void load()} />}
  </div>;
}

function ProblemView({ lang, p, finished, scored, submissions, onJudged }: {
  lang: Lang; p: ExamProblem; finished: boolean; scored: boolean;
  submissions: Extract<ExamMine, { ok: true }>["submissions"]; onJudged: () => void;
}) {
  const t = translator(lang);
  const [language, setLanguage] = useState<EditorLang>("cpp20");
  const [code, setCode] = useState(() => readDraft(p.key, "cpp20") ?? STARTER.cpp20);
  const [busy, setBusy] = useState(false);
  const [verdict, setVerdict] = useState("");
  const [last, setLast] = useState<ScoredReply | null>(null);

  const edit = (next: string) => { setCode(next); writeDraft(p.key, language, next, STARTER[language]); };
  const switchLang = (next: EditorLang) => { setLanguage(next); setCode(readDraft(p.key, next) ?? STARTER[next]); };

  const submit = async () => {
    if (busy || finished) return;
    setBusy(true); setLast(null);
    const judging = t("teacher.judging");
    setVerdict(judging);
    try {
      const response = await judgeFetch({ problemId: p.key, language, sourceCode: code, stream: true });
      const refusal = judgeRefusal(response.status, lang);
      if (refusal) { setVerdict(refusal); return; }
      if (response.status === 403) {
        const body = (await response.json().catch(() => ({}))) as { error?: string };
        setVerdict(t(body.error === "finished" ? "exam.err_finished" : body.error === "not_started" ? "exam.err_not_started" : "exam.err_forbidden"));
        return;
      }
      const r = await readJudgeStream(response, (s, n) => setVerdict(`${judging} ${s}/${n}`));
      setLast(r);
      const head = verdictLabel(String(r?.verdict || "JUDGE_ERROR"), lang);
      setVerdict(scored && r?.maxScore ? `${head} · ${r.score ?? 0}/${r.maxScore}` : head);
      onJudged();
    } catch {
      setVerdict(t("teacher.judge_lost"));
    } finally {
      setBusy(false);
    }
  };

  return <div className="workspace cxp-workspace ex-work">
    <article className="panel statement cxp-statement" {...NO_COPY}>
      <header className="cxp-head">
        <span className="cxp-idx" style={{ ["--pc" as string]: topicColor(p.color) }}>{posLabel(p.pos)}</span>
        <div>
          <h2>{p.title}</h2>
          <div className="cxp-limits">
            <span>⏱ {p.time_limit_ms / 1000} s</span>
            <span>▦ {p.memory_mb} MB</span>
            <span>{p.kind.toUpperCase()}</span>
            <span>{t("teacher.points_n", { n: p.max })}</span>
          </div>
        </div>
      </header>
      <Prose text={p.statement} />
      {p.input_spec && <><h3>{t("teacher.input")}</h3><Prose text={p.input_spec} /></>}
      {p.output_spec && <><h3>{t("teacher.output")}</h3><Prose text={p.output_spec} /></>}
      {p.samples.length > 0 && <h3>{t("exam.samples")}</h3>}
      {p.samples.map((s, i) => <div className="cxp-sample" key={i} style={COPYABLE}>
        <div><b>{t("teacher.sample_in", { n: i + 1 })}</b><pre>{s.input}</pre></div>
        <div><b>{t("teacher.sample_out", { n: i + 1 })}</b><pre>{s.output}</pre></div>
      </div>)}
      {p.notes && <><h3>{t("teacher.notes")}</h3><Prose text={p.notes} /></>}
      {p.kind === "ioi" && <>
        <h3>{t("teacher.subtasks")}</h3>
        <table className="tc-subtable">
          <thead><tr><th>#</th><th className="left">{t("exam.constraints")}</th><th>{t("teacher.points")}</th></tr></thead>
          <tbody>{p.subtasks.map((s) => <tr key={s.n}><td>{s.n}</td><td className="left">{s.title ? <MathText text={s.title} /> : "—"}</td><td className="mono">{s.points}</td></tr>)}</tbody>
        </table>
      </>}
    </article>
    <div className="cxp-side">
      {finished ? <p className="notice cxp-note">{t("exam.finished_editor")}</p>
        : <CodeEditor code={code} setCode={edit} lang={language} setLang={switchLang} onSubmit={submit}
          submitLabel={t("exam.submit")} verdict={verdict} busy={busy} />}
      {last && <ErrorReport lang={lang} verdict={String(last.verdict || "")} details={last.details} />}
      {scored && last?.subtasks && last.subtasks.length > 0 && <SubtaskTable lang={lang} rows={last.subtasks} />}
      {submissions.length > 0 && <MySubmissions lang={lang} submissions={submissions} finished={finished} scored={scored}
        onLoad={(source, language) => {
          if (code.trim() !== source.trim() && !confirm(t("exam.load_confirm"))) return;
          // The draft goes under the submission's language, not the one on screen.
          setLanguage(language); setCode(source); writeDraft(p.key, language, source, STARTER[language]);
        }} />}
    </div>
  </div>;
}

/* The student's own submissions to one problem, newest first. Five show; the
   rest wait behind "show more", so a student who submits thirty times keeps
   the editor in view. A row opens to its code, coloured, with the compiler's
   message and the subtasks, and a button that puts that code back in the
   editor. */
const SHOWN = 5;
type Submission = Extract<ExamMine, { ok: true }>["submissions"][number];
type Code = { source: string; language: EditorLang; verdict?: string; details?: string | null } | null;

function MySubmissions({ lang, submissions, finished, scored, onLoad }: {
  lang: Lang; submissions: Submission[]; finished: boolean; scored: boolean;
  onLoad: (source: string, language: EditorLang) => void;
}) {
  const t = translator(lang);
  const [limit, setLimit] = useState(SHOWN);
  const [open, setOpen] = useState<string | null>(null);
  const [codes, setCodes] = useState<Record<string, Code>>({});
  const toggle = (id: string) => {
    if (open === id) { setOpen(null); return; }
    setOpen(id);
    if (codes[id] !== undefined) return;
    void ownerRpc<Code>("exam_submission_code", { p_id: id }).then((got) => {
      setCodes((c) => ({ ...c, [id]: got.ok ? got.data : null }));
    });
  };
  const shown = submissions.slice(0, limit);
  return <section className="panel ex-history">
    <h3>{t("exam.my_submissions")} <small className="muted">{submissions.length}</small></h3>
    <ul>{shown.map((s) => {
      const c = codes[s.id];
      return <li key={s.id} className={open === s.id ? "open" : undefined}>
        <button type="button" className="ex-sub-row" onClick={() => toggle(s.id)} aria-expanded={open === s.id}>
          <span className="mono muted">{new Date(s.created_at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span>
          <span className={`tc-verdict ${s.verdict === "ACCEPTED" ? "ok" : "bad"}`}>{verdictLabel(s.verdict, lang)}</span>
          {s.score !== null && <span className="mono"><b>{s.score}</b>/{s.max_score}</span>}
          <span className="muted mono">{LANGS[s.language] || s.language}</span>
          <span className="ex-sub-caret" aria-hidden>{open === s.id ? "▴" : "▾"}</span>
        </button>
        {open === s.id && <div className="ex-sub-detail">
          {scored && s.subtasks?.length > 0 && <SubtaskTable lang={lang} rows={s.subtasks} />}
          <ErrorReport lang={lang} verdict={s.verdict} details={c?.details} />
          {c === undefined ? <p className="muted tc-small">{t("teacher.loading")}</p>
            : c ? <>
              <SourceView source={c.source} language={c.language} verdict={s.verdict} details={c.details} />
              {!finished && <button type="button" className="secondary tc-sm" onClick={() => onLoad(c.source, c.language)}>
                <TIcon d={I.upload} />{t("exam.load_code")}
              </button>}
            </>
            : <p className="muted tc-small">{t("teacher.code_unavailable")}</p>}
        </div>}
      </li>;
    })}</ul>
    {submissions.length > limit && <button type="button" className="ex-more" onClick={() => setLimit((n) => n + 10)}>
      {t("exam.show_more", { n: submissions.length - limit })}
    </button>}
  </section>;
}
