"use client";

import { useState } from "react";
import { translator, type Lang } from "./i18n";
import { verdictLabel } from "./social-ui";

/* Pieces the teacher's workspace (Teacher.tsx, TeacherExams.tsx) and the
   student's exam page (Exam.tsx) all draw with. */

export const TIcon = ({ d, size = 16 }: { d: string; size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);
export const I = {
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z",
  plus: "M12 5v14M5 12h14",
  edit: "M4 20h4L19 9l-4-4L4 16v4ZM14 6l4 4",
  trash: "M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3",
  copy: "M9 9h10v10H9zM5 15V5h10",
  book: "M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5ZM4 19a2 2 0 0 1 2-2h13",
  exam: "M9 4h6M9 4a1 1 0 0 0-1 1v1h8V5a1 1 0 0 0-1-1M8 6H6a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-2M9 12l2 2 4-4M9 17h6",
  check: "M5 12.5l4.5 4.5L19 7.5",
  x: "M6 6l12 12M18 6L6 18",
  up: "M12 19V5M5 12l7-7 7 7",
  upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
  play: "M7 5l12 7-12 7V5Z",
  layers: "M12 3l9 5-9 5-9-5 9-5ZM3 13l9 5 9-5",
  clock: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z",
  users: "M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.5A6.5 6.5 0 0 1 21.5 20",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  down: "M12 4v12M7 11l5 5 5-5M4 20h16",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  shuffle: "M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5",
  back: "M15 18l-6-6 6-6",
  refresh: "M20 11a8 8 0 0 0-14.9-4M4 4v4h4M4 13a8 8 0 0 0 14.9 4M20 20v-4h-4",
};

/* Errors the RPCs raise, in words. */
export function rpcError(t: ReturnType<typeof translator>, error: string) {
  const known = ["not_teacher", "not_migrated", "bad_title", "bad_topic", "no_subtasks", "no_points", "too_large",
    "not_found", "bad_start", "bad_duration", "no_slots", "network"];
  const hit = known.find((k) => error.includes(k));
  return hit ? t(`teacher.err_${hit}`) : t("teacher.err_generic", { error });
}

export function SubtaskTable({ lang, rows }: { lang: Lang; rows: { n: number; points: number; ok: boolean; verdict: string; passed: number; total: number }[] }) {
  const t = translator(lang);
  return <table className="tc-subtable">
    <thead><tr><th>{t("teacher.subtask")}</th><th>{t("teacher.tests")}</th><th>{t("teacher.verdict")}</th><th>{t("teacher.points")}</th></tr></thead>
    <tbody>{rows.map((r) => <tr key={r.n} className={r.ok ? "ok" : "bad"}>
      <td>#{r.n}</td>
      <td className="mono">{r.passed}/{r.total}</td>
      <td>{r.verdict === "SKIPPED" ? t("teacher.skipped") : verdictLabel(r.verdict, lang)}</td>
      <td className="mono"><b>{r.ok ? r.points : 0}</b>/{r.points}</td>
    </tr>)}</tbody>
  </table>;
}

/* The "join by code" box on /contests: a student types what the teacher wrote
   on the board. */
export function ExamCodeBox({ lang, onOpen }: { lang: Lang; onOpen: (code: string) => void }) {
  const t = translator(lang);
  const [value, setValue] = useState("");
  const clean = value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);
  return <form className="ex-codebox" onSubmit={(e) => { e.preventDefault(); if (clean.length >= 6) onOpen(clean); }}>
    <span className="ex-codebox-ic"><TIcon d={I.exam} size={18} /></span>
    <div className="ex-codebox-copy"><b>{t("exam.codebox_title")}</b><small className="muted">{t("exam.codebox_d")}</small></div>
    <input value={clean} onChange={(e) => setValue(e.target.value)} placeholder="ABC123" aria-label={t("exam.codebox_title")} className="mono" />
    <button type="submit" className="primary" disabled={clean.length < 6}>{t("exam.codebox_go")}</button>
  </form>;
}
