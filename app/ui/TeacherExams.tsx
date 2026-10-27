"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- see the note in ./Chrome */

import { useEffect, useMemo, useState } from "react";
import { translator, type Lang } from "./i18n";
import { linkTo } from "./Chrome";
import { ownerRpc, toTashkentInput, fromTashkentInput, when, lasting, phaseOf, windowOf, useNow, countdown, LANGS, type Phase } from "./contest-data";
import { verdictLabel } from "./social-ui";
import { xlsx } from "./xlsx";
import { DateTime24 } from "./DateTime24";
import { TIcon, I, rpcError, SubtaskTable, ErrorReport, SourceView } from "./teacher-ui";
import {
  topicColor, posLabel,
  type Bank, type ExamSummary, type ExamFull, type Results, type ExamSubmission,
} from "./teacher-data";

/* The exams half of /teacher (085): the list, the editor, and one exam's
 * dashboard — its link and code, live results, every submission with its
 * code, and how evenly the problems were drawn. */

export function TeacherExams({ lang, parts, bank, onNavigate }: {
  lang: Lang; parts: string[]; bank: Bank; onNavigate: (sub: string | null) => void;
}) {
  if (parts[0] === "exam" && parts[1] === "new") return <ExamEditor lang={lang} id={null} bank={bank} onNavigate={onNavigate} />;
  if (parts[0] === "exam" && parts[1] && parts[2] === "edit") return <ExamEditor lang={lang} id={parts[1]} bank={bank} onNavigate={onNavigate} />;
  if (parts[0] === "exam" && parts[1]) return <ExamDashboard key={parts[1]} lang={lang} id={parts[1]} onNavigate={onNavigate} />;
  return <ExamList lang={lang} bank={bank} onNavigate={onNavigate} />;
}

export const examLink = (code: string) => `${typeof window === "undefined" ? "https://algoyol.uz" : window.location.origin}/exam/${code}`;

function PhaseChip({ lang, phase }: { lang: Lang; phase: Phase }) {
  const t = translator(lang);
  return <span className={`tc-phase ${phase}`}>{phase === "live" && <i aria-hidden />}{t(`teacher.phase_${phase}`)}</span>;
}

function CopyButton({ lang, text, label }: { lang: Lang; text: string; label: string }) {
  const t = translator(lang);
  const [done, setDone] = useState(false);
  return <button type="button" className="secondary tc-sm" onClick={() => {
    void navigator.clipboard?.writeText(text).then(() => { setDone(true); window.setTimeout(() => setDone(false), 1600); });
  }}><TIcon d={done ? I.check : I.copy} />{done ? t("teacher.copied") : label}</button>;
}

/* ------------------------------------------------------------------ list */

function ExamList({ lang, bank, onNavigate }: { lang: Lang; bank: Bank; onNavigate: (sub: string | null) => void }) {
  const t = translator(lang);
  const [list, setList] = useState<ExamSummary[] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    void ownerRpc<ExamSummary[]>("teacher_exams", {}).then((got) => { if (got.ok) setList(got.data); else setError(got.error); });
  }, []);
  const now = useNow((n) => (list || []).some((e) => phaseOf(e, n) !== "finished"));
  const ready = bank.topics.some((x) => x.problems.some((p) => p.tests > 0));

  const head = <div className="tc-list-head">
    <div>
      <h2 className="tc-h2">{t("teacher.exams_title")}</h2>
      <p className="muted">{t("teacher.exams_lede")}</p>
    </div>
    <a className="primary" href="/teacher/exam/new" onClick={linkTo(() => onNavigate("exam/new"))}
      aria-disabled={!ready}><TIcon d={I.plus} />{t("teacher.exam_new")}</a>
  </div>;

  if (error) return <>{head}<div className="notice notice-error">{rpcError(t, error)}</div></>;
  if (!list) return <>{head}<div className="screen-state" role="status"><span className="spinner" aria-hidden /></div></>;
  if (!list.length) return <>{head}
    <section className="tc-welcome panel">
      <span className="tc-welcome-ic"><TIcon d={I.exam} size={30} /></span>
      <h2>{t("teacher.exams_empty")}</h2>
      <p className="muted">{ready ? t("teacher.exams_empty_body") : t("teacher.exams_need_bank")}</p>
      {ready ? <button type="button" className="primary" onClick={() => onNavigate("exam/new")}><TIcon d={I.plus} />{t("teacher.exam_new")}</button>
        : <button type="button" className="secondary" onClick={() => onNavigate(null)}><TIcon d={I.book} />{t("teacher.tab_bank")}</button>}
    </section>
  </>;

  return <>{head}
    <div className="tc-exams">
      {list.map((e) => {
        const phase = phaseOf(e, now);
        const { start, end } = windowOf(e);
        return <article key={e.id} className={`tc-exam panel ${phase}`}>
          <a className="tc-exam-main" href={`/teacher/exam/${e.id}`} onClick={linkTo(() => onNavigate(`exam/${e.id}`))}>
            <div className="tc-exam-top">
              <PhaseChip lang={lang} phase={phase} />
              <span className="tc-code mono">{e.code}</span>
            </div>
            <h3>{e.title}</h3>
            <div className="tc-card-meta">
              <span><TIcon d={I.clock} size={13} />{when(e.starts_at, lang)} · {lasting(e.duration_minutes, lang)}</span>
              <span><TIcon d={I.users} size={13} />{t("teacher.participants_n", { n: e.participants })}</span>
              <span><TIcon d={I.layers} size={13} />{t("teacher.per_student_n", { n: e.problems })}</span>
            </div>
            {e.topics.length > 0 && <div className="tc-exam-topics">{e.topics.map((x, i) => <span key={i} className="tc-chip">{x}</span>)}</div>}
            {phase !== "finished" && <p className="tc-exam-clock">
              {phase === "upcoming" ? t("teacher.starts_in", { t: countdown(start - now, lang) }) : t("teacher.ends_in", { t: countdown(end - now, lang) })}
            </p>}
          </a>
          <div className="tc-card-actions">
            <CopyButton lang={lang} text={examLink(e.code)} label={t("teacher.copy_link")} />
          </div>
        </article>;
      })}
    </div>
  </>;
}

/* ---------------------------------------------------------------- editor */

type ExamDraft = {
  title: string; description: string; starts: string; duration: number; late_join: boolean; show_scores: boolean;
  lock_screen: boolean;   // 087: watch for students leaving the exam window
  counts: Record<string, number>;   // topic id → problems per student
  order: string[];                  // the topics in the order they were picked
};
const inAnHour = () => {
  const d = new Date(Date.now() + 3600_000);
  d.setUTCMinutes(Math.ceil(d.getUTCMinutes() / 5) * 5, 0, 0);
  return toTashkentInput(d.toISOString());
};

function ExamEditor({ lang, id, bank, onNavigate }: { lang: Lang; id: string | null; bank: Bank; onNavigate: (sub: string | null) => void }) {
  const t = translator(lang);
  const [draft, setDraft] = useState<ExamDraft | null>(id ? null : {
    title: "", description: "", starts: inAnHour(), duration: 45, late_join: true, show_scores: true, lock_screen: true, counts: {}, order: [],
  });
  const [participants, setParticipants] = useState(0);
  const [openedAt] = useState(() => Date.now());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    void Promise.all([
      ownerRpc<ExamFull | null>("teacher_exam_get", { p_id: id }),
      ownerRpc<{ lock_screen: boolean } | null>("teacher_exam_focus", { p_id: id }),
    ]).then(([got, focus]) => {
      if (!got.ok || !got.data) { setError(got.ok ? t("teacher.err_not_found") : rpcError(t, got.error)); return; }
      const e = got.data;
      setParticipants(e.participants);
      setDraft({
        title: e.title, description: e.description, starts: toTashkentInput(e.starts_at), duration: e.duration_minutes,
        late_join: e.late_join, show_scores: e.show_scores, lock_screen: focus.ok ? Boolean(focus.data?.lock_screen) : false,
        counts: Object.fromEntries(e.slots.map((s) => [s.topic_id, s.count])), order: e.slots.map((s) => s.topic_id),
      });
    });
  }, [id]);   // eslint-disable-line react-hooks/exhaustive-deps

  if (!draft) return error ? <div className="notice notice-error">{error}</div> : <div className="screen-state" role="status"><span className="spinner" aria-hidden /></div>;
  const set = (patch: Partial<ExamDraft>) => setDraft({ ...draft, ...patch });
  const setCount = (topic: string, n: number) => {
    const counts = { ...draft.counts };
    let order = draft.order.filter((x) => x !== topic);
    if (n > 0) { counts[topic] = n; order = draft.order.includes(topic) ? draft.order : [...draft.order, topic]; }
    else delete counts[topic];
    set({ counts, order });
  };

  const picked = draft.order.filter((x) => draft.counts[x] > 0).map((x) => bank.topics.find((y) => y.id === x)).filter(Boolean) as Bank["topics"];
  const perStudent = picked.reduce((s, x) => s + draft.counts[x.id], 0);
  const range = picked.reduce((acc, x) => {
    const pts = x.problems.filter((p) => p.tests > 0).map((p) => p.points).sort((a, b) => a - b);
    const n = draft.counts[x.id];
    return { lo: acc.lo + pts.slice(0, n).reduce((s, v) => s + v, 0), hi: acc.hi + pts.slice(-n).reduce((s, v) => s + v, 0) };
  }, { lo: 0, hi: 0 });
  const warnings: string[] = [];
  for (const x of picked) {
    const ready = x.problems.filter((p) => p.tests > 0);
    if (ready.length < draft.counts[x.id]) warnings.push(t("teacher.warn_short", { topic: x.title, n: ready.length }));
    else if (ready.length === draft.counts[x.id]) warnings.push(t("teacher.warn_same", { topic: x.title }));
    if (new Set(ready.map((p) => p.points)).size > 1) warnings.push(t("teacher.warn_points", { topic: x.title }));
  }
  const startsAt = fromTashkentInput(draft.starts);
  const started = id && startsAt ? openedAt >= new Date(startsAt).getTime() : false;

  const save = async () => {
    if (!draft.title.trim() || !perStudent || !startsAt || busy) return;
    setBusy(true); setError(null);
    const got = await ownerRpc<{ id: string; code: string }>("teacher_exam_save", {
      p_id: id, p: {
        title: draft.title.trim(), description: draft.description.trim(), starts_at: startsAt,
        duration_minutes: draft.duration, late_join: draft.late_join, show_scores: draft.show_scores,
        slots: picked.map((x) => ({ topic_id: x.id, count: draft.counts[x.id] })),
      },
    });
    if (!got.ok) { setBusy(false); setError(rpcError(t, got.error)); return; }
    // Saved apart (087), so an exam still saves before that migration runs.
    const lock = await ownerRpc("teacher_exam_set_lock", { p_id: got.data.id, p_lock: draft.lock_screen });
    setBusy(false);
    if (!lock.ok && draft.lock_screen) { setError(t("teacher.lock_not_migrated")); return; }
    onNavigate(`exam/${got.data.id}`);
  };
  const remove = async () => {
    if (!id || !confirm(t("teacher.exam_delete_confirm", { n: participants }))) return;
    const got = await ownerRpc("teacher_exam_delete", { p_id: id });
    if (!got.ok) { setError(rpcError(t, got.error)); return; }
    onNavigate("exams");
  };

  const presets = [
    t("teacher.preset_bsb"), t("teacher.preset_chsb"), t("teacher.preset_test"),
  ];

  return <div className="tc-editor">
    <div className="tc-crumbs">
      <button type="button" className="tc-back" onClick={() => onNavigate(id ? `exam/${id}` : "exams")}><TIcon d={I.back} />{t("teacher.tab_exams")}</button>
      <span className="muted">/</span>
      <b>{id ? t("teacher.exam_edit") : t("teacher.exam_new")}</b>
    </div>
    <div className="tc-editor-grid">
      <div className="tc-editor-main">
        <section className="panel tc-section">
          <h2 className="tc-h2"><span className="tc-num">1</span>{t("teacher.exam_sec_info")}</h2>
          <div className="tc-presets">
            {presets.map((p) => <button key={p} type="button" className="tc-chip-btn" onClick={() => set({ title: p })}>{p}</button>)}
          </div>
          <label className="tc-field">
            <span>{t("teacher.exam_title")}</span>
            <input value={draft.title} onChange={(e) => set({ title: e.target.value })} maxLength={120} placeholder={t("teacher.exam_title_ph")} />
          </label>
          <label className="tc-field">
            <span>{t("teacher.exam_desc")}</span>
            <textarea rows={3} value={draft.description} onChange={(e) => set({ description: e.target.value })} placeholder={t("teacher.exam_desc_ph")} />
          </label>
          <div className="tc-row">
            <label className="tc-field">
              <span>{t("teacher.exam_start")}</span>
              <DateTime24 value={draft.starts} onChange={(v) => set({ starts: v })} label={t("teacher.exam_start")} />
              {startsAt ? <small className="muted">{t("teacher.tashkent_time")}</small>
                : <small className="field-error">{t("teacher.err_bad_start")}</small>}
            </label>
            <label className="tc-field">
              <span>{t("teacher.exam_duration")}</span>
              <input type="number" min={5} max={600} value={draft.duration} onChange={(e) => set({ duration: Math.max(5, Math.min(600, Number(e.target.value) || 5)) })} />
              <div className="tc-presets small">
                {[40, 45, 80, 90, 120].map((m) => <button key={m} type="button" className={`tc-chip-btn${draft.duration === m ? " on" : ""}`} onClick={() => set({ duration: m })}>{lasting(m, lang)}</button>)}
              </div>
            </label>
          </div>
          <label className="tc-toggle">
            <input type="checkbox" checked={draft.late_join} onChange={(e) => set({ late_join: e.target.checked })} />
            <span><b>{t("teacher.late_join")}</b><small>{t("teacher.late_join_d")}</small></span>
          </label>
          <label className="tc-toggle">
            <input type="checkbox" checked={draft.show_scores} onChange={(e) => set({ show_scores: e.target.checked })} />
            <span><b>{t("teacher.show_scores")}</b><small>{t("teacher.show_scores_d")}</small></span>
          </label>
          <label className="tc-toggle">
            <input type="checkbox" checked={draft.lock_screen} onChange={(e) => set({ lock_screen: e.target.checked })} />
            <span><b>{t("teacher.lock_screen")}</b><small>{t("teacher.lock_screen_d")}</small></span>
          </label>
        </section>

        <section className="panel tc-section">
          <h2 className="tc-h2"><span className="tc-num">2</span>{t("teacher.exam_sec_topics")}</h2>
          <p className="muted tc-explain">{t("teacher.exam_topics_explain")}</p>
          {started && participants > 0 && <p className="notice tc-small">{t("teacher.exam_started_edit")}</p>}
          <ul className="tc-pick">
            {bank.topics.map((x) => {
              const ready = x.problems.filter((p) => p.tests > 0).length;
              const n = draft.counts[x.id] || 0;
              const order = draft.order.filter((y) => draft.counts[y] > 0).indexOf(x.id);
              return <li key={x.id} className={n ? "on" : undefined} style={{ ["--tc" as string]: topicColor(x.color) }}>
                <span className="tc-folder-ic"><TIcon d={I.folder} /></span>
                <div className="tc-pick-copy">
                  <b>{order >= 0 && <span className="tc-pick-pos">{posLabel(draft.order.filter((y) => draft.counts[y] > 0).slice(0, order).reduce((s, y) => s + draft.counts[y], 0) + 1)}</span>}{x.title}</b>
                  <small className={ready ? "muted" : "bad"}>{t("teacher.pick_ready", { n: ready, all: x.problems.length })}</small>
                </div>
                <div className="tc-stepper" role="group" aria-label={x.title}>
                  <button type="button" disabled={!n} onClick={() => setCount(x.id, n - 1)} aria-label="−">−</button>
                  <output>{n}</output>
                  <button type="button" disabled={!ready || n >= Math.min(10, ready)} onClick={() => setCount(x.id, n + 1)} aria-label="+">+</button>
                </div>
              </li>;
            })}
          </ul>
          {!bank.topics.length && <p className="muted">{t("teacher.exams_need_bank")}</p>}
        </section>
      </div>

      <aside className="tc-editor-side">
        <div className="panel tc-summary">
          <div className="tc-summary-points"><b>{perStudent}</b><small>{t("teacher.per_student")}</small></div>
          <ul className="tc-summary-list">
            <li><span>{t("teacher.max_points")}</span><b>{range.lo === range.hi ? range.hi : `${range.lo}–${range.hi}`}</b></li>
            <li><span>{t("teacher.exam_duration")}</span><b>{lasting(draft.duration, lang)}</b></li>
            <li><span>{t("teacher.topics")}</span><b>{picked.length}</b></li>
          </ul>
          {picked.length > 0 && <ol className="tc-summary-order">
            {picked.flatMap((x) => Array.from({ length: draft.counts[x.id] }, (_, k) => ({ x, k }))).map(({ x, k }, i) =>
              <li key={`${x.id}-${k}`} style={{ ["--tc" as string]: topicColor(x.color) }}><b>{posLabel(i + 1)}</b>{x.title}</li>)}
          </ol>}
          {warnings.length > 0 && <ul className="tc-issues">{warnings.map((w, i) => <li key={i}>{w}</li>)}</ul>}
          <p className="muted tc-small"><TIcon d={I.shuffle} size={13} /> {t("teacher.random_explain")}</p>
          {error && <div className="notice notice-error">{error}</div>}
          <button type="button" className="primary tc-save" disabled={busy || !draft.title.trim() || !perStudent || !startsAt} onClick={() => void save()}>
            {busy ? t("teacher.saving") : id ? t("teacher.save") : t("teacher.exam_create")}
          </button>
          {id && <button type="button" className="pill danger tc-save" onClick={() => void remove()}><TIcon d={I.trash} />{t("teacher.exam_delete")}</button>}
        </div>
      </aside>
    </div>
  </div>;
}

/* ------------------------------------------------------------- dashboard */

type DashTab = "results" | "submissions" | "spread";

function ExamDashboard({ lang, id, onNavigate }: { lang: Lang; id: string; onNavigate: (sub: string | null) => void }) {
  const t = translator(lang);
  const [data, setData] = useState<Results | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<DashTab>("results");
  const [subs, setSubs] = useState<ExamSubmission[] | null>(null);
  const [who, setWho] = useState<string | null>(null);
  const [stamp, setStamp] = useState(0);
  // 087: whether the exam watches the window, and who left it how often.
  const [focus, setFocus] = useState<{ lock_screen: boolean; leaves: Record<string, { n: number; last: string }> } | null>(null);

  const fetchResults = () => Promise.all([
    ownerRpc<Results | null>("teacher_exam_results", { p_id: id }),
    ownerRpc<typeof focus>("teacher_exam_focus", { p_id: id }),
  ]).then(([got, f]) => {
    if (!got.ok) { setError(rpcError(t, got.error)); return; }
    if (!got.data) { setError(t("teacher.err_not_found")); return; }
    setData(got.data);
    if (f.ok) setFocus(f.data);
    setStamp(Date.now());
  });
  const load = async () => { await fetchResults(); };
  const loadSubs = (user: string | null) => ownerRpc<ExamSubmission[] | null>("teacher_exam_submissions", { p_id: id, p_user: user })
    .then((got) => { if (got.ok) setSubs(got.data || []); });
  useEffect(() => { void fetchResults(); }, [id]);   // eslint-disable-line react-hooks/exhaustive-deps

  const now = useNow((n) => Boolean(data) && phaseOf(data!.exam, n) !== "finished");
  const phase = data ? phaseOf(data.exam, now) : "upcoming";
  // A running exam refreshes itself every 20 seconds.
  useEffect(() => {
    if (phase !== "live") return;
    const timer = window.setInterval(() => { void load(); if (tab === "submissions") void loadSubs(who); }, 20_000);
    return () => window.clearInterval(timer);
  }, [phase, tab, who]);   // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (tab === "submissions") void loadSubs(who); }, [tab, who]);   // eslint-disable-line react-hooks/exhaustive-deps

  const stats = useMemo(() => {
    if (!data?.rows.length) return null;
    const pct = data.rows.map((r) => (r.max ? (100 * r.total) / r.max : 0));
    return {
      avg: Math.round(pct.reduce((s, v) => s + v, 0) / pct.length),
      full: data.rows.filter((r) => r.max && r.total === r.max).length,
      started: data.rows.filter((r) => r.last_at).length,
    };
  }, [data]);

  if (error) return <div className="notice notice-error">{error}</div>;
  if (!data) return <div className="screen-state" role="status"><span className="spinner" aria-hidden /></div>;
  const e = data.exam;
  const { start, end } = windowOf(e);
  const watched = Boolean(focus?.lock_screen);
  const leavesOf = (user: string) => focus?.leaves?.[user]?.n ?? 0;
  const livePhase = phaseOf(e, now);

  const setEnd = async (ms: number) => {
    const target = new Date(ms).toISOString();
    if (ms <= Date.now() && !confirm(t("teacher.finish_confirm"))) return;
    const got = await ownerRpc("teacher_exam_set_end", { p_id: id, p_end: target });
    if (!got.ok) { setError(rpcError(t, got.error)); return; }
    await load();
  };
  const kick = async (user: string, name: string) => {
    if (!confirm(t("teacher.remove_confirm", { name }))) return;
    const got = await ownerRpc("teacher_exam_remove", { p_id: id, p_user: user });
    if (got.ok) await load();
  };

  /* A real .xlsx: one row per student, one numeric column per drawn problem,
     so the teacher can sort, average or turn points into grades in Excel. */
  const exportXlsx = () => {
    const head = ["#", t("teacher.col_student"), "Username",
      ...data.columns.map((c) => `${posLabel(c.pos)} — ${c.topic}`), t("teacher.col_total"), t("teacher.col_max"), "%",
      ...(watched ? [t("teacher.col_leaves")] : [])];
    const rows = data.rows.map((r, i) => [
      i + 1, r.name, r.username,
      ...data.columns.map((c) => r.cells.find((x) => x.pos === c.pos)?.score ?? null),
      r.total, r.max, r.max ? Math.round((100 * r.total) / r.max) : 0,
      ...(watched ? [leavesOf(r.user_id)] : []),
    ]);
    const widths = [5, 28, 16, ...data.columns.map((c) => Math.max(12, c.topic.length + 5)), 8, 11, 6, ...(watched ? [12] : [])];
    const bytes = xlsx(e.title, [head, ...rows], widths);
    const url = URL.createObjectURL(new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${e.title.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "exam"}-${e.code}.xlsx`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return <div className="tc-dash">
    <div className="tc-crumbs">
      <button type="button" className="tc-back" onClick={() => onNavigate("exams")}><TIcon d={I.back} />{t("teacher.tab_exams")}</button>
    </div>
    <header className="tc-dash-head panel">
      <div className="tc-dash-copy">
        <span className="tc-chips-row">
          <PhaseChip lang={lang} phase={livePhase} />
          {watched && <span className="tc-chip tc-lock-chip">{t("teacher.lock_on")}</span>}
        </span>
        <h2>{e.title}</h2>
        {e.description && <p className="muted">{e.description}</p>}
        <div className="tc-card-meta">
          <span><TIcon d={I.clock} size={13} />{when(e.starts_at, lang)} · {lasting(e.duration_minutes, lang)}</span>
          <span><TIcon d={I.users} size={13} />{t("teacher.participants_n", { n: data.rows.length })}</span>
        </div>
        <div className="tc-dash-actions">
          <a className="secondary tc-sm" href={`/teacher/exam/${id}/edit`} onClick={linkTo(() => onNavigate(`exam/${id}/edit`))}><TIcon d={I.edit} />{t("teacher.exam_edit")}</a>
          {livePhase === "live" && <button type="button" className="secondary tc-sm" onClick={() => void setEnd(end + 10 * 60_000)}><TIcon d={I.plus} />{t("teacher.extend_10")}</button>}
          {livePhase === "live" && <button type="button" className="pill danger tc-sm" onClick={() => void setEnd(Date.now())}>{t("teacher.finish_now")}</button>}
          <a className="secondary tc-sm" href={`/exam/${e.code}`} target="_blank" rel="noreferrer"><TIcon d={I.eye} />{t("teacher.open_as_student")}</a>
        </div>
      </div>
      <div className="tc-share">
        <small className="muted">{t("teacher.share_code")}</small>
        <b className="tc-big-code mono">{e.code}</b>
        <div className="tc-share-link mono">{examLink(e.code).replace(/^https?:\/\//, "")}</div>
        <CopyButton lang={lang} text={examLink(e.code)} label={t("teacher.copy_link")} />
        {livePhase !== "finished" && <p className="tc-exam-clock">
          {livePhase === "upcoming" ? t("teacher.starts_in", { t: countdown(start - now, lang) }) : t("teacher.ends_in", { t: countdown(end - now, lang) })}
        </p>}
      </div>
    </header>

    {stats && <div className="tc-stats">
      <div className="panel"><b>{data.rows.length}</b><small>{t("teacher.stat_joined")}</small></div>
      <div className="panel"><b>{stats.started}</b><small>{t("teacher.stat_submitted")}</small></div>
      <div className="panel"><b>{stats.avg}%</b><small>{t("teacher.stat_avg")}</small></div>
      <div className="panel"><b>{stats.full}</b><small>{t("teacher.stat_full")}</small></div>
    </div>}

    <div className="tc-subtabs">
      {(["results", "submissions", "spread"] as DashTab[]).map((x) => <button key={x} type="button" className={tab === x ? "on" : undefined} onClick={() => setTab(x)}>
        {t(`teacher.dash_${x}`)}
      </button>)}
      <span className="tc-subtabs-right">
        {stamp > 0 && <small className="muted">{t("teacher.updated_at", { t: new Date(stamp).toLocaleTimeString(lang === "uz" ? "uz-UZ" : "en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) })}</small>}
        <button type="button" className="tc-icon-btn" onClick={() => void load()} title={t("teacher.refresh")}><TIcon d={I.refresh} /></button>
        {tab === "results" && data.rows.length > 0 && <button type="button" className="secondary tc-sm" onClick={exportXlsx}><TIcon d={I.down} />{t("teacher.export_csv")}</button>}
      </span>
    </div>

    {tab === "results" && (data.rows.length ? <div className="panel tc-table-wrap">
      <table className="tc-results">
        <thead><tr>
          <th>#</th><th className="left">{t("teacher.col_student")}</th>
          {data.columns.map((c) => <th key={c.pos} title={c.topic} style={{ ["--tc" as string]: topicColor(c.color) }}>
            <span className="tc-col-pos">{posLabel(c.pos)}</span><small>{c.topic}</small>
          </th>)}
          <th>{t("teacher.col_total")}</th><th>%</th>
          {watched && <th title={t("teacher.col_leaves_d")}>{t("teacher.col_leaves")}</th>}
          <th aria-label={t("teacher.actions")} />
        </tr></thead>
        <tbody>{data.rows.map((r, i) => {
          const pct = r.max ? Math.round((100 * r.total) / r.max) : 0;
          return <tr key={r.user_id}>
            <td className="mono">{i + 1}</td>
            <td className="left">
              <button type="button" className="tc-who" onClick={() => { setWho(r.user_id); setTab("submissions"); }}>
                <b>{r.name}</b><small className="muted">@{r.username}</small>
              </button>
            </td>
            {data.columns.map((c) => {
              const cell = r.cells.find((x) => x.pos === c.pos);
              if (!cell) return <td key={c.pos} className="tc-cell none">·</td>;
              const ratio = cell.max ? cell.score / cell.max : 0;
              return <td key={c.pos} className={`tc-cell ${cell.attempts ? (ratio >= 1 ? "full" : ratio > 0 ? "part" : "zero") : "none"}`}
                title={`${cell.title} · ${t("teacher.attempts_n", { n: cell.attempts })}`}>
                <b>{cell.attempts ? cell.score : "–"}</b><small>/{cell.max}</small>
              </td>;
            })}
            <td className="mono tc-total"><b>{r.total}</b><small>/{r.max}</small></td>
            <td><span className="tc-pct" style={{ ["--p" as string]: `${pct}%` }}>{pct}%</span></td>
            {watched && <td><span className={`tc-leaves${leavesOf(r.user_id) ? " on" : ""}`}
              title={focus?.leaves?.[r.user_id]?.last ? new Date(focus.leaves[r.user_id].last).toLocaleTimeString("en-GB") : undefined}>
              {leavesOf(r.user_id)}</span></td>}
            <td className="tc-row-act"><button type="button" className="tc-icon-btn danger" onClick={() => void kick(r.user_id, r.name)} title={t("teacher.remove")}><TIcon d={I.x} size={14} /></button></td>
          </tr>;
        })}</tbody>
      </table>
    </div> : <div className="tc-empty panel"><p>{t("teacher.no_participants")}</p><p className="muted">{t("teacher.no_participants_d")}</p></div>)}

    {tab === "submissions" && <Submissions lang={lang} subs={subs} rows={data.rows} who={who} setWho={setWho} />}

    {tab === "spread" && <div className="panel tc-table-wrap">
      <p className="muted tc-explain tc-pad">{t("teacher.spread_explain")}</p>
      {data.spread.length ? <table className="tc-results">
        <thead><tr><th className="left">{t("teacher.col_problem")}</th><th className="left">{t("teacher.topic")}</th><th>{t("teacher.col_drawn")}</th><th>{t("teacher.col_avg")}</th></tr></thead>
        <tbody>{data.spread.map((s) => <tr key={s.problem_id}>
          <td className="left"><b>{s.title}</b></td><td className="left">{s.topic}</td>
          <td className="mono">{s.drawn}</td>
          <td className="mono">{s.avg}/{s.max}</td>
        </tr>)}</tbody>
      </table> : <p className="muted tc-pad">{t("teacher.spread_none")}</p>}
    </div>}
  </div>;
}

function Submissions({ lang, subs, rows, who, setWho }: {
  lang: Lang; subs: ExamSubmission[] | null; rows: Results["rows"]; who: string | null; setWho: (x: string | null) => void;
}) {
  const t = translator(lang);
  const [open, setOpen] = useState<string | null>(null);
  type Code = { source: string; language: string; details?: string | null } | null;
  const [code, setCode] = useState<Record<string, Code>>({});
  const show = async (id: string) => {
    if (open === id) { setOpen(null); return; }
    setOpen(id);
    if (code[id] !== undefined) return;
    const got = await ownerRpc<Code>("exam_submission_code", { p_id: id });
    setCode((c) => ({ ...c, [id]: got.ok ? got.data : null }));
  };
  return <div className="panel tc-table-wrap">
    <div className="tc-filter tc-pad">
      <label className="tc-field inline">
        <span>{t("teacher.col_student")}</span>
        <select value={who || ""} onChange={(e) => setWho(e.target.value || null)}>
          <option value="">{t("teacher.all_students")}</option>
          {rows.map((r) => <option key={r.user_id} value={r.user_id}>{r.name}</option>)}
        </select>
      </label>
    </div>
    {!subs ? <div className="screen-state" role="status"><span className="spinner" aria-hidden /></div>
      : !subs.length ? <p className="muted tc-pad">{t("teacher.no_submissions")}</p>
      : <ul className="tc-subs">
        {subs.map((s) => <li key={s.id} className={open === s.id ? "open" : undefined}>
          <button type="button" className="tc-sub-row" onClick={() => void show(s.id)}>
            <span className="mono muted">{new Date(s.created_at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span>
            <b>{s.name}</b>
            <span className="tc-chip">{posLabel(s.pos)} · {s.title}</span>
            <span className={`tc-verdict ${s.verdict === "ACCEPTED" ? "ok" : "bad"}`}>{verdictLabel(s.verdict, lang)}</span>
            <span className="mono"><b>{s.score}</b>/{s.max_score}</span>
            <span className="muted mono">{LANGS[s.language] || s.language}</span>
          </button>
          {open === s.id && <div className="tc-sub-detail">
            {s.subtasks?.length > 0 && <SubtaskTable lang={lang} rows={s.subtasks} />}
            {/* The message comes with the list from 087 on, and with the code too. */}
            <ErrorReport lang={lang} verdict={s.verdict} details={s.details ?? code[s.id]?.details} />
            {code[s.id] === undefined ? <p className="muted tc-small">{t("teacher.loading")}</p>
              : code[s.id] ? <SourceView source={code[s.id]!.source} language={code[s.id]!.language} verdict={s.verdict}
                  details={s.details ?? code[s.id]!.details} />
              : <p className="muted tc-small">{t("teacher.code_unavailable")}</p>}
          </div>}
        </li>)}
      </ul>}
  </div>;
}
