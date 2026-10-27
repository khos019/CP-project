"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- see the note in ./Chrome */

import { useEffect, useMemo, useRef, useState } from "react";
import { translator, type Lang } from "./i18n";
import { linkTo } from "./Chrome";
import { MathText } from "./math-text";
import { CodeEditor, type EditorLang } from "./CodeEditor";
import { judgeFetch, judgeRefusal } from "./judge-client";
import { verdictLabel } from "./social-ui";
import { ownerRpc } from "./contest-data";
import { pairFiles, readZip, normalise } from "./ContestEditor";
import { TeacherExams } from "./TeacherExams";
import { TIcon, I, rpcError, SubtaskTable, ErrorReport } from "./teacher-ui";
import {
  topicColor, readJudgeStream, TOPIC_COLORS,
  type Bank, type Topic, type ProblemFull, type ProblemKind, type Sample, type Test, type ScoredReply,
} from "./teacher-data";

/* The teacher's workspace, /teacher (085).
 *
 * Two halves. The bank: topics are folders down the left, a folder's
 * problems on the right, and a problem opens in a full editor — statement,
 * samples, and its tests either as one ICPC group or as IOI subtasks with
 * their own points. The exams: TeacherExams.tsx, which draws on the bank.
 *
 * Paths: /teacher (bank), /teacher/topic/<id>, /teacher/problem/<id>,
 * /teacher/problem/new/<topic id>, /teacher/exams, /teacher/exam/new,
 * /teacher/exam/<id>, /teacher/exam/<id>/edit. */

export function Teacher({ lang, sub, onNavigate }: { lang: Lang; sub: string | null; onNavigate: (sub: string | null) => void }) {
  const t = translator(lang);
  const parts = (sub || "").split("/").filter(Boolean);
  const area = parts[0] === "exams" || parts[0] === "exam" ? "exams" : "bank";

  const [bank, setBank] = useState<Bank | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error" | "not-migrated" | "forbidden">("loading");
  const [error, setError] = useState("");
  const apply = (got: Awaited<ReturnType<typeof ownerRpc<Bank>>>) => {
    if (!got.ok) {
      setState(got.error === "not_migrated" ? "not-migrated" : got.error.includes("not_teacher") ? "forbidden" : "error");
      setError(got.error);
      return;
    }
    setBank(got.data);
    setState("ready");
  };
  const reload = async () => apply(await ownerRpc<Bank>("teacher_bank", {}));
  useEffect(() => {
    let live = true;
    void ownerRpc<Bank>("teacher_bank", {}).then((got) => { if (live) apply(got); });
    return () => { live = false; };
  }, []);

  const nav = (s: string | null) => (e?: React.MouseEvent) => {
    if (e) { linkTo(() => onNavigate(s))(e); return; }
    onNavigate(s);
  };

  // The big header greets the bank and the exam list; an editor or a dashboard keeps it to one line.
  const inner = parts[0] === "problem" || (parts[0] === "exam" && Boolean(parts[1]));
  const head = <header className={`tc-hero${inner ? " compact" : ""}`}>
    <div>
      <p className="eyebrow">{t("teacher.eyebrow")}</p>
      <h1 className="page-title">{t("teacher.title")}</h1>
      <p className="muted">{t("teacher.lede")}</p>
    </div>
    <nav className="tc-tabs" aria-label={t("teacher.title")}>
      <a href="/teacher" className={area === "bank" ? "on" : undefined} onClick={nav(null)}>
        <TIcon d={I.book} />{t("teacher.tab_bank")}
      </a>
      <a href="/teacher/exams" className={area === "exams" ? "on" : undefined} onClick={nav("exams")}>
        <TIcon d={I.exam} />{t("teacher.tab_exams")}
      </a>
    </nav>
  </header>;

  if (state !== "ready" || !bank) {
    return <div className="tc">{head}
      {state === "loading" ? <div className="screen-state" role="status"><span className="spinner" aria-hidden /></div>
        : <div className="panel tc-pad"><div className={`notice ${state === "error" ? "notice-error" : ""}`}>
          {state === "not-migrated" ? t("teacher.not_migrated") : state === "forbidden" ? t("teacher.forbidden") : rpcError(t, error)}
        </div></div>}
    </div>;
  }

  let body: React.ReactNode;
  if (area === "exams") {
    body = <TeacherExams lang={lang} parts={parts} bank={bank} onNavigate={onNavigate} />;
  } else if (parts[0] === "problem" && parts[1]) {
    const isNew = parts[1] === "new";
    body = <ProblemEditor key={sub} lang={lang} id={isNew ? null : parts[1]} topicId={isNew ? parts[2] || bank.topics[0]?.id || "" : null}
      bank={bank} onSaved={(id) => { void reload(); onNavigate(`problem/${id}`); }}
      onClose={(topic) => { void reload(); onNavigate(topic ? `topic/${topic}` : null); }} />;
  } else {
    body = <BankView lang={lang} bank={bank} topicId={parts[0] === "topic" ? parts[1] || null : null}
      onNavigate={onNavigate} reload={reload} />;
  }
  return <div className="tc">{head}{body}</div>;
}

/* ------------------------------------------------------------------ bank */

function BankView({ lang, bank, topicId, onNavigate, reload }: {
  lang: Lang; bank: Bank; topicId: string | null; onNavigate: (sub: string | null) => void; reload: () => Promise<void>;
}) {
  const t = translator(lang);
  const topic = bank.topics.find((x) => x.id === topicId) || bank.topics[0] || null;
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const totals = useMemo(() => ({
    problems: bank.topics.reduce((s, x) => s + x.problems.length, 0),
    ready: bank.topics.reduce((s, x) => s + x.problems.filter((p) => p.tests > 0).length, 0),
  }), [bank]);

  const saveTopic = async (id: string | null, title: string, description: string, color: number) => {
    setBusy(true); setNote(null);
    const got = await ownerRpc<{ id: string }>("teacher_topic_save", { p_id: id, p_title: title, p_description: description, p_color: color });
    setBusy(false);
    if (!got.ok) { setNote(rpcError(t, got.error)); return; }
    setCreating(false); setEditing(false);
    await reload();
    onNavigate(`topic/${got.data.id}`);
  };
  const deleteTopic = async (x: Topic) => {
    if (!confirm(t("teacher.topic_delete_confirm", { title: x.title, n: x.problems.length }))) return;
    const got = await ownerRpc("teacher_topic_delete", { p_id: x.id });
    if (!got.ok) { setNote(rpcError(t, got.error)); return; }
    await reload();
    onNavigate(null);
  };
  const move = async (x: Topic, dir: -1 | 1) => {
    const ids = bank.topics.map((y) => y.id);
    const i = ids.indexOf(x.id), j = i + dir;
    if (j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    await ownerRpc("teacher_topic_order", { p_ids: ids });
    await reload();
  };
  const copyProblem = async (id: string) => {
    const got = await ownerRpc("teacher_problem_copy", { p_id: id });
    if (!got.ok) { setNote(rpcError(t, got.error)); return; }
    await reload();
  };
  const deleteProblem = async (id: string, title: string) => {
    if (!confirm(t("teacher.problem_delete_confirm", { title }))) return;
    const got = await ownerRpc("teacher_problem_delete", { p_id: id });
    if (!got.ok) { setNote(rpcError(t, got.error)); return; }
    await reload();
  };

  const q = query.trim().toLowerCase();
  const found = q ? bank.topics.flatMap((x) => x.problems.filter((p) => p.title.toLowerCase().includes(q)).map((p) => ({ p, x }))) : null;

  const sidebar = <aside className="tc-side panel">
    <div className="tc-side-head">
      <b>{t("teacher.topics")}</b>
      <button type="button" className="tc-icon-btn" onClick={() => { setCreating(true); setEditing(false); }} title={t("teacher.topic_new")}>
        <TIcon d={I.plus} />
      </button>
    </div>
    <label className="tc-search">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("teacher.search")} />
    </label>
    <ul className="tc-folders">
      {bank.topics.map((x) => <li key={x.id}>
        <a href={`/teacher/topic/${x.id}`} className={!q && topic?.id === x.id ? "on" : undefined}
          style={{ ["--tc" as string]: topicColor(x.color) }}
          onClick={linkTo(() => { setQuery(""); setCreating(false); setEditing(false); onNavigate(`topic/${x.id}`); })}>
          <span className="tc-folder-ic"><TIcon d={I.folder} /></span>
          <span className="tc-folder-name">{x.title}</span>
          <span className="tc-count">{x.problems.length}</span>
        </a>
      </li>)}
    </ul>
    {!bank.topics.length && !creating && <p className="muted tc-side-empty">{t("teacher.no_topics_side")}</p>}
    <button type="button" className="secondary tc-side-add" onClick={() => { setCreating(true); setEditing(false); }}>
      <TIcon d={I.plus} />{t("teacher.topic_new")}
    </button>
    <div className="tc-side-foot">
      <span><b>{bank.topics.length}</b> {t("teacher.stat_topics")}</span>
      <span><b>{totals.problems}</b> {t("teacher.stat_problems")}</span>
      <span><b>{totals.ready}</b> {t("teacher.stat_ready")}</span>
    </div>
  </aside>;

  let main: React.ReactNode;
  if (creating || (editing && topic)) {
    main = <TopicForm lang={lang} initial={editing ? topic : null} busy={busy}
      onSave={(title, d, c) => void saveTopic(editing && topic ? topic.id : null, title, d, c)}
      onCancel={() => { setCreating(false); setEditing(false); }} />;
  } else if (found) {
    main = <section className="tc-main">
      <h2 className="tc-h2">{t("teacher.search_results", { n: found.length })}</h2>
      <div className="tc-problems">
        {found.map(({ p, x }) => <ProblemCard key={p.id} lang={lang} p={p} topic={x} onNavigate={onNavigate}
          onCopy={() => void copyProblem(p.id)} onDelete={() => void deleteProblem(p.id, p.title)} />)}
      </div>
      {!found.length && <p className="muted">{t("teacher.search_none")}</p>}
    </section>;
  } else if (!topic) {
    main = <section className="tc-main tc-welcome panel">
      <span className="tc-welcome-ic"><TIcon d={I.folder} size={30} /></span>
      <h2>{t("teacher.welcome_title")}</h2>
      <p className="muted">{t("teacher.welcome_body")}</p>
      <ol className="tc-steps">
        <li><b>1</b><div><strong>{t("teacher.step1")}</strong><small>{t("teacher.step1_d")}</small></div></li>
        <li><b>2</b><div><strong>{t("teacher.step2")}</strong><small>{t("teacher.step2_d")}</small></div></li>
        <li><b>3</b><div><strong>{t("teacher.step3")}</strong><small>{t("teacher.step3_d")}</small></div></li>
      </ol>
      <button type="button" className="primary" onClick={() => setCreating(true)}><TIcon d={I.plus} />{t("teacher.topic_first")}</button>
    </section>;
  } else {
    const idx = bank.topics.indexOf(topic);
    main = <section className="tc-main">
      <header className="tc-topic-head" style={{ ["--tc" as string]: topicColor(topic.color) }}>
        <span className="tc-topic-ic"><TIcon d={I.folder} size={22} /></span>
        <div className="tc-topic-copy">
          <h2>{topic.title}</h2>
          {topic.description && <p className="muted">{topic.description}</p>}
          <small className="muted">{t("teacher.topic_meta", { n: topic.problems.length, ready: topic.problems.filter((p) => p.tests > 0).length })}</small>
        </div>
        <div className="tc-topic-actions">
          <button type="button" className="tc-icon-btn" disabled={idx <= 0} onClick={() => void move(topic, -1)} title={t("teacher.move_up")}><TIcon d={I.up} /></button>
          <button type="button" className="tc-icon-btn flip" disabled={idx >= bank.topics.length - 1} onClick={() => void move(topic, 1)} title={t("teacher.move_down")}><TIcon d={I.up} /></button>
          <button type="button" className="tc-icon-btn" onClick={() => setEditing(true)} title={t("teacher.topic_edit")}><TIcon d={I.edit} /></button>
          <button type="button" className="tc-icon-btn danger" onClick={() => void deleteTopic(topic)} title={t("teacher.topic_delete")}><TIcon d={I.trash} /></button>
          <a className="primary" href={`/teacher/problem/new/${topic.id}`} onClick={linkTo(() => onNavigate(`problem/new/${topic.id}`))}>
            <TIcon d={I.plus} />{t("teacher.problem_add")}
          </a>
        </div>
      </header>
      {topic.problems.length ? <div className="tc-problems">
        {topic.problems.map((p) => <ProblemCard key={p.id} lang={lang} p={p} onNavigate={onNavigate}
          onCopy={() => void copyProblem(p.id)} onDelete={() => void deleteProblem(p.id, p.title)} />)}
      </div> : <div className="tc-empty panel">
        <p>{t("teacher.topic_empty")}</p>
        <a className="secondary" href={`/teacher/problem/new/${topic.id}`} onClick={linkTo(() => onNavigate(`problem/new/${topic.id}`))}>
          <TIcon d={I.plus} />{t("teacher.problem_add")}
        </a>
      </div>}
    </section>;
  }

  return <>
    {note && <div className="notice notice-error tc-note">{note}</div>}
    <div className="tc-bank">{sidebar}{main}</div>
  </>;
}

function ProblemCard({ lang, p, topic, onNavigate, onCopy, onDelete }: {
  lang: Lang; p: Topic["problems"][number]; topic?: Topic; onNavigate: (sub: string) => void; onCopy: () => void; onDelete: () => void;
}) {
  const t = translator(lang);
  return <article className={`tc-card panel${p.tests ? "" : " warn"}`}>
    <a className="tc-card-main" href={`/teacher/problem/${p.id}`} onClick={linkTo(() => onNavigate(`problem/${p.id}`))}>
      <div className="tc-card-top">
        <span className={`tc-kind ${p.kind}`}>{p.kind.toUpperCase()}</span>
        {topic && <span className="tc-chip" style={{ ["--tc" as string]: topicColor(topic.color) }}>{topic.title}</span>}
        <span className="tc-points">{t("teacher.points_n", { n: p.points })}</span>
      </div>
      <h3>{p.title}</h3>
      <div className="tc-card-meta">
        <span><TIcon d={I.clock} size={13} />{p.time_limit_ms / 1000} s · {p.memory_mb} MB</span>
        {p.kind === "ioi" && <span><TIcon d={I.layers} size={13} />{t("teacher.subtasks_n", { n: p.subtasks })}</span>}
        <span className={p.tests ? undefined : "bad"}><TIcon d={I.check} size={13} />{t("teacher.tests_n", { n: p.tests })}</span>
        {p.used > 0 && <span><TIcon d={I.users} size={13} />{t("teacher.used_n", { n: p.used })}</span>}
      </div>
      {!p.tests && <p className="tc-card-warn">{t("teacher.no_tests_warn")}</p>}
    </a>
    <div className="tc-card-actions">
      <button type="button" className="tc-icon-btn" onClick={onCopy} title={t("teacher.copy")}><TIcon d={I.copy} /></button>
      <button type="button" className="tc-icon-btn danger" onClick={onDelete} title={t("teacher.delete")}><TIcon d={I.trash} /></button>
    </div>
  </article>;
}

function TopicForm({ lang, initial, busy, onSave, onCancel }: {
  lang: Lang; initial: Topic | null; busy: boolean;
  onSave: (title: string, description: string, color: number) => void; onCancel: () => void;
}) {
  const t = translator(lang);
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [color, setColor] = useState(() => initial?.color ?? Math.floor(Math.random() * 8));
  return <section className="tc-main">
    <form className="panel tc-form" onSubmit={(e) => { e.preventDefault(); if (title.trim()) onSave(title.trim(), description.trim(), color); }}>
      <h2 className="tc-h2">{initial ? t("teacher.topic_edit") : t("teacher.topic_new")}</h2>
      <label className="tc-field">
        <span>{t("teacher.topic_title")}</span>
        <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} placeholder={t("teacher.topic_title_ph")} />
      </label>
      <label className="tc-field">
        <span>{t("teacher.topic_desc")}</span>
        <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} placeholder={t("teacher.topic_desc_ph")} />
      </label>
      <div className="tc-field">
        <span>{t("teacher.topic_color")}</span>
        <div className="tc-swatches">
          {TOPIC_COLORS.map((c, i) => <button key={i} type="button" className={i === color ? "on" : undefined}
            style={{ ["--tc" as string]: c }} onClick={() => setColor(i)} aria-label={`${i + 1}`} />)}
        </div>
      </div>
      <div className="tc-form-actions">
        <button type="submit" className="primary" disabled={busy || !title.trim()}>{busy ? t("teacher.saving") : t("teacher.save")}</button>
        <button type="button" className="secondary" onClick={onCancel}>{t("teacher.cancel")}</button>
      </div>
    </form>
  </section>;
}

/* --------------------------------------------------------- problem editor */

type Draft = {
  topic_id: string; title: string; kind: ProblemKind;
  statement: string; input_spec: string; output_spec: string; notes: string;
  time_limit_ms: number; memory_mb: number; samples: Sample[];
  groups: { key: number; title: string; points: number; tests: Test[] }[];
};
let groupKey = 1;
const blankDraft = (topic: string): Draft => ({
  topic_id: topic, title: "", kind: "icpc", statement: "", input_spec: "", output_spec: "", notes: "",
  time_limit_ms: 1000, memory_mb: 256, samples: [{ input: "", output: "" }],
  groups: [{ key: groupKey++, title: "", points: 100, tests: [] }],
});
const fromLoaded = (p: ProblemFull): Draft => ({
  topic_id: p.topic_id, title: p.title, kind: p.kind, statement: p.statement, input_spec: p.input_spec,
  output_spec: p.output_spec, notes: p.notes, time_limit_ms: p.time_limit_ms, memory_mb: p.memory_mb,
  samples: p.samples?.length ? p.samples : [],
  groups: p.subtasks.length ? p.subtasks.map((s) => ({ key: groupKey++, title: s.title, points: s.points, tests: s.tests }))
    : [{ key: groupKey++, title: "", points: 100, tests: [] }],
});
const sizeText = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(2)} MB`);
const preview = (s: string) => {
  const one = s.replace(/\s+/g, " ").trim();
  return one.length > 40 ? `${one.slice(0, 40)}…` : one || "∅";
};

function Prose({ text }: { text: string }) {
  const parts = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  return <>{parts.map((p, i) => <p key={i} className="cxp-para"><MathText text={p} /></p>)}</>;
}

const STARTER: Record<EditorLang, string> = {
  cpp20: "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    \n    return 0;\n}\n",
  python3: "import sys\ninput = sys.stdin.readline\n\n",
};

function ProblemEditor({ lang, id, topicId, bank, onSaved, onClose }: {
  lang: Lang; id: string | null; topicId: string | null; bank: Bank;
  onSaved: (id: string) => void; onClose: (topic: string | null) => void;
}) {
  const t = translator(lang);
  const [draft, setDraft] = useState<Draft | null>(id ? null : blankDraft(topicId || ""));
  const [loadState, setLoadState] = useState<"loading" | "ready" | "missing" | "error">(id ? "loading" : "ready");
  const [used, setUsed] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ tone: "ok" | "bad"; text: string } | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    if (!id) return;
    let live = true;
    void ownerRpc<ProblemFull | null>("teacher_problem_get", { p_id: id }).then((got) => {
      if (!live) return;
      if (!got.ok) { setLoadState("error"); return; }
      if (!got.data) { setLoadState("missing"); return; }
      setDraft(fromLoaded(got.data));
      setUsed(got.data.used);
      setLoadState("ready");
    });
    return () => { live = false; };
  }, [id]);

  // Leaving with unsaved work asks first.
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  if (loadState !== "ready" || !draft) {
    return loadState === "loading" ? <div className="screen-state" role="status"><span className="spinner" aria-hidden /></div>
      : <div className="panel tc-pad"><div className="notice notice-error">{t(loadState === "missing" ? "teacher.problem_missing" : "teacher.err_network")}</div></div>;
  }

  const set = (patch: Partial<Draft>) => { setDraft({ ...draft, ...patch }); setDirty(true); setMessage(null); };
  const setGroup = (key: number, patch: Partial<Draft["groups"][number]>) =>
    set({ groups: draft.groups.map((g) => (g.key === key ? { ...g, ...patch } : g)) });

  const switchKind = (kind: ProblemKind) => {
    if (kind === draft.kind) return;
    if (kind === "icpc") {
      const all = draft.groups.flatMap((g) => g.tests);
      const points = draft.groups.reduce((s, g) => s + g.points, 0) || 100;
      set({ kind, groups: [{ key: groupKey++, title: "", points, tests: all }] });
    } else {
      const only = draft.groups[0];
      set({ kind, groups: [{ ...only, title: only.title || t("teacher.subtask_default", { n: 1 }) }] });
    }
  };

  const total = draft.groups.reduce((s, g) => s + (Number(g.points) || 0), 0);
  const testCount = draft.groups.reduce((s, g) => s + g.tests.length, 0);
  const bytes = draft.groups.reduce((s, g) => s + g.tests.reduce((a, x) => a + x.stdin.length + x.expected.length, 0), 0);
  const issues: string[] = [];
  if (!draft.title.trim()) issues.push(t("teacher.issue_title"));
  if (!draft.statement.trim()) issues.push(t("teacher.issue_statement"));
  if (!testCount) issues.push(t("teacher.issue_tests"));
  if (total <= 0) issues.push(t("teacher.issue_points"));
  if (draft.kind === "ioi") draft.groups.forEach((g, i) => { if (!g.tests.length) issues.push(t("teacher.issue_subtask_tests", { n: i + 1 })); });
  const blocking = !draft.title.trim() || total <= 0 || !draft.topic_id;

  const save = async () => {
    if (blocking || busy) return;
    setBusy(true); setMessage(null);
    const payload = {
      topic_id: draft.topic_id, title: draft.title.trim(), kind: draft.kind,
      statement: draft.statement, input_spec: draft.input_spec, output_spec: draft.output_spec, notes: draft.notes,
      time_limit_ms: draft.time_limit_ms, memory_mb: draft.memory_mb,
      samples: draft.samples.filter((s) => s.input.trim() || s.output.trim()),
      subtasks: draft.groups.map((g) => ({ title: g.title.trim(), points: Number(g.points) || 0, tests: g.tests })),
    };
    const got = await ownerRpc<{ id: string }>("teacher_problem_save", { p_id: id, p: payload });
    setBusy(false);
    if (!got.ok) { setMessage({ tone: "bad", text: rpcError(t, got.error) }); return; }
    setDirty(false);
    setMessage({ tone: "ok", text: t("teacher.saved") });
    if (!id) onSaved(got.data.id);
  };

  const close = () => {
    if (dirty && !confirm(t("teacher.leave_confirm"))) return;
    onClose(draft.topic_id);
  };

  const topicTitle = bank.topics.find((x) => x.id === draft.topic_id)?.title;

  return <div className="tc-editor">
    <div className="tc-crumbs">
      <button type="button" className="tc-back" onClick={close}><TIcon d={I.back} />{topicTitle || t("teacher.tab_bank")}</button>
      <span className="muted">/</span>
      <b>{draft.title || t("teacher.problem_new")}</b>
      {dirty && <span className="tc-dirty">{t("teacher.unsaved")}</span>}
    </div>

    <div className="tc-editor-grid">
      <div className="tc-editor-main">
        <section className="panel tc-section">
          <h2 className="tc-h2"><span className="tc-num">1</span>{t("teacher.sec_basics")}</h2>
          <label className="tc-field">
            <span>{t("teacher.problem_title")}</span>
            <input value={draft.title} onChange={(e) => set({ title: e.target.value })} maxLength={120} placeholder={t("teacher.problem_title_ph")} />
          </label>
          <div className="tc-row">
            <label className="tc-field">
              <span>{t("teacher.problem_topic")}</span>
              <select value={draft.topic_id} onChange={(e) => set({ topic_id: e.target.value })}>
                {bank.topics.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
              </select>
            </label>
            <label className="tc-field narrow">
              <span>{t("teacher.time_limit")}</span>
              <select value={draft.time_limit_ms} onChange={(e) => set({ time_limit_ms: Number(e.target.value) })}>
                {[500, 1000, 2000, 3000, 5000].map((v) => <option key={v} value={v}>{v / 1000} s</option>)}
              </select>
            </label>
            <label className="tc-field narrow">
              <span>{t("teacher.memory_limit")}</span>
              <select value={draft.memory_mb} onChange={(e) => set({ memory_mb: Number(e.target.value) })}>
                {[64, 128, 256, 512].map((v) => <option key={v} value={v}>{v} MB</option>)}
              </select>
            </label>
          </div>
          <div className="tc-field">
            <span>{t("teacher.kind")}</span>
            <div className="tc-kinds">
              <button type="button" className={draft.kind === "icpc" ? "on" : undefined} onClick={() => switchKind("icpc")}>
                <b>ICPC</b><small>{t("teacher.kind_icpc")}</small>
              </button>
              <button type="button" className={draft.kind === "ioi" ? "on" : undefined} onClick={() => switchKind("ioi")}>
                <b>IOI</b><small>{t("teacher.kind_ioi")}</small>
              </button>
            </div>
          </div>
        </section>

        <section className="panel tc-section">
          <div className="tc-section-head">
            <h2 className="tc-h2"><span className="tc-num">2</span>{t("teacher.sec_statement")}</h2>
            <button type="button" className="secondary tc-sm" onClick={() => setShowPreview((v) => !v)}>
              <TIcon d={I.eye} />{showPreview ? t("teacher.edit_mode") : t("teacher.preview")}
            </button>
          </div>
          {showPreview ? <article className="statement tc-preview">
            <h3>{draft.title || "—"}</h3>
            <Prose text={draft.statement} />
            {draft.input_spec && <><h4>{t("teacher.input")}</h4><Prose text={draft.input_spec} /></>}
            {draft.output_spec && <><h4>{t("teacher.output")}</h4><Prose text={draft.output_spec} /></>}
            {draft.samples.filter((s) => s.input || s.output).map((s, i) => <div className="cxp-sample" key={i}>
              <div><b>{t("teacher.sample_in", { n: i + 1 })}</b><pre>{s.input}</pre></div>
              <div><b>{t("teacher.sample_out", { n: i + 1 })}</b><pre>{s.output}</pre></div>
            </div>)}
            {draft.notes && <><h4>{t("teacher.notes")}</h4><Prose text={draft.notes} /></>}
          </article> : <>
            <label className="tc-field">
              <span>{t("teacher.statement")}</span>
              <textarea rows={7} value={draft.statement} onChange={(e) => set({ statement: e.target.value })} placeholder={t("teacher.statement_ph")} />
              <small className="muted">{t("teacher.statement_hint")}</small>
            </label>
            <div className="tc-row">
              <label className="tc-field">
                <span>{t("teacher.input")}</span>
                <textarea rows={3} value={draft.input_spec} onChange={(e) => set({ input_spec: e.target.value })} />
              </label>
              <label className="tc-field">
                <span>{t("teacher.output")}</span>
                <textarea rows={3} value={draft.output_spec} onChange={(e) => set({ output_spec: e.target.value })} />
              </label>
            </div>
            <label className="tc-field">
              <span>{t("teacher.notes")}</span>
              <textarea rows={2} value={draft.notes} onChange={(e) => set({ notes: e.target.value })} />
            </label>
          </>}
        </section>

        <section className="panel tc-section">
          <div className="tc-section-head">
            <h2 className="tc-h2"><span className="tc-num">3</span>{t("teacher.sec_samples")}</h2>
            <button type="button" className="secondary tc-sm" onClick={() => set({ samples: [...draft.samples, { input: "", output: "" }] })}>
              <TIcon d={I.plus} />{t("teacher.sample_add")}
            </button>
          </div>
          {!draft.samples.length && <p className="muted">{t("teacher.samples_none")}</p>}
          {draft.samples.map((s, i) => <div className="tc-sample" key={i}>
            <label className="tc-field"><span>{t("teacher.sample_in", { n: i + 1 })}</span>
              <textarea rows={3} className="mono" value={s.input} onChange={(e) => set({ samples: draft.samples.map((x, j) => (j === i ? { ...x, input: normalise(e.target.value) } : x)) })} />
            </label>
            <label className="tc-field"><span>{t("teacher.sample_out", { n: i + 1 })}</span>
              <textarea rows={3} className="mono" value={s.output} onChange={(e) => set({ samples: draft.samples.map((x, j) => (j === i ? { ...x, output: normalise(e.target.value) } : x)) })} />
            </label>
            <button type="button" className="tc-icon-btn danger" onClick={() => set({ samples: draft.samples.filter((_, j) => j !== i) })} title={t("teacher.delete")}>
              <TIcon d={I.trash} />
            </button>
          </div>)}
        </section>

        <section className="panel tc-section">
          <div className="tc-section-head">
            <h2 className="tc-h2"><span className="tc-num">4</span>{draft.kind === "ioi" ? t("teacher.sec_subtasks") : t("teacher.sec_tests")}</h2>
            {draft.kind === "ioi" && <button type="button" className="secondary tc-sm"
              onClick={() => set({ groups: [...draft.groups, { key: groupKey++, title: t("teacher.subtask_default", { n: draft.groups.length + 1 }), points: 0, tests: [] }] })}>
              <TIcon d={I.plus} />{t("teacher.subtask_add")}
            </button>}
          </div>
          <p className="muted tc-explain">{draft.kind === "ioi" ? t("teacher.ioi_explain") : t("teacher.icpc_explain")}</p>
          {draft.kind === "ioi" && <div className="tc-points-bar" aria-hidden>
            {draft.groups.map((g, i) => <span key={g.key} style={{ flexGrow: Math.max(1, Number(g.points) || 0), ["--tc" as string]: topicColor(i) }}>
              {i + 1}: {Number(g.points) || 0}
            </span>)}
          </div>}
          {draft.groups.map((g, i) => <GroupEditor key={g.key} lang={lang} kind={draft.kind} index={i} group={g}
            samples={draft.samples} canRemove={draft.groups.length > 1}
            onChange={(patch) => setGroup(g.key, patch)}
            onRemove={() => set({ groups: draft.groups.filter((x) => x.key !== g.key) })} />)}
        </section>

        <ReferenceCheck lang={lang} problemId={id} dirty={dirty} />
      </div>

      <aside className="tc-editor-side">
        <div className="panel tc-summary">
          <span className={`tc-kind big ${draft.kind}`}>{draft.kind.toUpperCase()}</span>
          <div className="tc-summary-points"><b>{total}</b><small>{t("teacher.points")}</small></div>
          <ul className="tc-summary-list">
            <li><span>{t("teacher.tests")}</span><b>{testCount}</b></li>
            {draft.kind === "ioi" && <li><span>{t("teacher.subtasks")}</span><b>{draft.groups.length}</b></li>}
            <li><span>{t("teacher.size")}</span><b>{sizeText(bytes)}</b></li>
            {used > 0 && <li><span>{t("teacher.used")}</span><b>{used}</b></li>}
          </ul>
          {issues.length > 0 && <ul className="tc-issues">{issues.map((x, i) => <li key={i}>{x}</li>)}</ul>}
          {message && <div className={`notice ${message.tone === "bad" ? "notice-error" : "tc-ok"}`}>{message.text}</div>}
          <button type="button" className="primary tc-save" disabled={blocking || busy} onClick={() => void save()}>
            {busy ? t("teacher.saving") : t("teacher.save")}
          </button>
          {used > 0 && <p className="muted tc-small">{t("teacher.used_warn")}</p>}
        </div>
      </aside>
    </div>
  </div>;
}

function GroupEditor({ lang, kind, index, group, samples, canRemove, onChange, onRemove }: {
  lang: Lang; kind: ProblemKind; index: number; group: Draft["groups"][number]; samples: Sample[]; canRemove: boolean;
  onChange: (patch: Partial<Draft["groups"][number]>) => void; onRemove: () => void;
}) {
  const t = translator(lang);
  const [open, setOpen] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [fileNote, setFileNote] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const addTest = () => {
    onChange({ tests: [...group.tests, { stdin: normalise(input), expected: normalise(output) }] });
    setInput(""); setOutput(""); setAdding(false);
  };
  const fromSamples = () => {
    const fresh = samples.filter((s) => s.input.trim() && s.output.trim()).map((s) => ({ stdin: s.input, expected: s.output }));
    if (fresh.length) onChange({ tests: [...group.tests, ...fresh] });
  };
  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    setFileNote(null);
    try {
      const all: { path: string; text: string }[] = [];
      for (const f of Array.from(files)) {
        if (/\.zip$/i.test(f.name)) all.push(...await readZip(f));
        else all.push({ path: f.webkitRelativePath || f.name, text: await f.text() });
      }
      const { tests, unpaired } = pairFiles(all);
      onChange({ tests: [...group.tests, ...tests.map((x) => ({ stdin: normalise(x.stdin), expected: normalise(x.expected) }))] });
      setFileNote(t("teacher.files_added", { n: tests.length }) + (unpaired.length ? " " + t("teacher.files_unpaired", { names: unpaired.slice(0, 4).join(", ") }) : ""));
    } catch {
      setFileNote(t("teacher.files_error"));
    }
    if (fileRef.current) fileRef.current.value = "";
  };
  const moveTest = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= group.tests.length) return;
    const next = [...group.tests];
    [next[i], next[j]] = [next[j], next[i]];
    onChange({ tests: next });
  };

  return <div className={`tc-group${kind === "ioi" ? " ioi" : ""}`} style={{ ["--tc" as string]: topicColor(index) }}>
    <div className="tc-group-head">
      {kind === "ioi" ? <>
        <span className="tc-group-badge">{t("teacher.subtask_n", { n: index + 1 })}</span>
        <input className="tc-group-title" value={group.title} onChange={(e) => onChange({ title: e.target.value })}
          placeholder={t("teacher.subtask_title_ph")} maxLength={80} />
      </> : <span className="tc-group-badge">{t("teacher.all_tests")}</span>}
      <label className="tc-points-in">
        <input type="number" min={0} max={1000} value={group.points}
          onChange={(e) => onChange({ points: Math.max(0, Math.min(1000, Number(e.target.value) || 0)) })} />
        <span>{t("teacher.points_short")}</span>
      </label>
      {kind === "ioi" && canRemove && <button type="button" className="tc-icon-btn danger" onClick={() => {
        if (!group.tests.length || confirm(t("teacher.subtask_remove_confirm", { n: index + 1 }))) onRemove();
      }} title={t("teacher.delete")}><TIcon d={I.trash} /></button>}
    </div>

    {group.tests.length > 0 && <ol className="tc-tests">
      {group.tests.map((x, i) => <li key={i} className={open === i ? "open" : undefined}>
        <div className="tc-test-row">
          <b className="tc-test-n">#{i + 1}</b>
          <button type="button" className="tc-test-peek" onClick={() => setOpen(open === i ? null : i)}>
            <code>{preview(x.stdin)}</code><span aria-hidden>→</span><code>{preview(x.expected)}</code>
          </button>
          <small className="muted">{sizeText(x.stdin.length + x.expected.length)}</small>
          <button type="button" className="tc-icon-btn" disabled={i === 0} onClick={() => moveTest(i, -1)} title={t("teacher.move_up")}><TIcon d={I.up} size={14} /></button>
          <button type="button" className="tc-icon-btn danger" onClick={() => onChange({ tests: group.tests.filter((_, j) => j !== i) })} title={t("teacher.delete")}><TIcon d={I.x} size={14} /></button>
        </div>
        {open === i && <div className="tc-test-edit">
          <label className="tc-field"><span>{t("teacher.input")}</span>
            <textarea rows={4} className="mono" value={x.stdin} onChange={(e) => onChange({ tests: group.tests.map((y, j) => (j === i ? { ...y, stdin: normalise(e.target.value) } : y)) })} />
          </label>
          <label className="tc-field"><span>{t("teacher.expected")}</span>
            <textarea rows={4} className="mono" value={x.expected} onChange={(e) => onChange({ tests: group.tests.map((y, j) => (j === i ? { ...y, expected: normalise(e.target.value) } : y)) })} />
          </label>
        </div>}
      </li>)}
    </ol>}
    {!group.tests.length && !adding && <p className="muted tc-small">{t("teacher.group_no_tests")}</p>}

    {adding && <div className="tc-test-edit tc-test-new">
      <label className="tc-field"><span>{t("teacher.input")}</span>
        <textarea autoFocus rows={4} className="mono" value={input} onChange={(e) => setInput(e.target.value)} />
      </label>
      <label className="tc-field"><span>{t("teacher.expected")}</span>
        <textarea rows={4} className="mono" value={output} onChange={(e) => setOutput(e.target.value)} />
      </label>
      <div className="tc-form-actions">
        <button type="button" className="primary tc-sm" disabled={!output.trim()} onClick={addTest}>{t("teacher.test_save")}</button>
        <button type="button" className="secondary tc-sm" onClick={() => setAdding(false)}>{t("teacher.cancel")}</button>
      </div>
    </div>}

    <div className="tc-group-actions">
      <button type="button" className="secondary tc-sm" onClick={() => setAdding(true)}><TIcon d={I.plus} />{t("teacher.test_add")}</button>
      <button type="button" className="secondary tc-sm" onClick={() => fileRef.current?.click()}><TIcon d={I.upload} />{t("teacher.test_files")}</button>
      {samples.some((s) => s.input.trim() && s.output.trim()) && <button type="button" className="secondary tc-sm" onClick={fromSamples}>
        <TIcon d={I.copy} />{t("teacher.test_from_samples")}
      </button>}
      <input ref={fileRef} type="file" multiple hidden onChange={(e) => void onFiles(e.target.files)} />
    </div>
    {fileNote && <p className="muted tc-small">{fileNote}</p>}
  </div>;
}

/* The teacher's own solution, judged against the saved tests with the same
   subtask scoring a student gets. Nothing is recorded. */
function ReferenceCheck({ lang, problemId, dirty }: { lang: Lang; problemId: string | null; dirty: boolean }) {
  const t = translator(lang);
  const [language, setLanguage] = useState<EditorLang>("cpp20");
  const [code, setCode] = useState(STARTER.cpp20);
  const [busy, setBusy] = useState(false);
  const [verdict, setVerdict] = useState("");
  const [result, setResult] = useState<ScoredReply | null>(null);

  const run = async () => {
    if (!problemId || busy) return;
    setBusy(true); setResult(null);
    const judging = t("teacher.judging");
    setVerdict(judging);
    try {
      const response = await judgeFetch({ problemId: `tp:${problemId}`, language, sourceCode: code, stream: true });
      const refusal = judgeRefusal(response.status, lang);
      if (refusal) { setVerdict(refusal); return; }
      if (!response.ok && response.status !== 502) {
        const body = (await response.json().catch(() => ({}))) as { error?: string };
        setVerdict(body.error === "not_migrated" ? t("teacher.not_migrated") : t("teacher.judge_forbidden"));
        return;
      }
      const r = await readJudgeStream(response, (s, n) => setVerdict(`${judging} ${s}/${n}`));
      setResult(r);
      setVerdict(r ? `${verdictLabel(String(r.verdict || "JUDGE_ERROR"), lang)} · ${r.score ?? 0}/${r.maxScore ?? 0}` : t("teacher.judge_lost"));
    } catch {
      setVerdict(t("teacher.judge_lost"));
    } finally {
      setBusy(false);
    }
  };

  return <section className="panel tc-section">
    <h2 className="tc-h2"><span className="tc-num">5</span>{t("teacher.sec_check")}</h2>
    <p className="muted tc-explain">{t("teacher.check_explain")}</p>
    {!problemId ? <p className="notice">{t("teacher.check_save_first")}</p> : <>
      {dirty && <p className="notice tc-small">{t("teacher.check_dirty")}</p>}
      <CodeEditor code={code} setCode={setCode} lang={language}
        setLang={(l) => { setLanguage(l); setCode(STARTER[l]); }} onSubmit={run}
        submitLabel={t("teacher.check_run")} verdict={verdict} busy={busy} minHeight={220} />
      {result && <ErrorReport lang={lang} verdict={String(result.verdict || "")} details={result.details} />}
      {result?.subtasks && result.subtasks.length > 0 && <SubtaskTable lang={lang} rows={result.subtasks} />}
    </>}
  </section>;
}
