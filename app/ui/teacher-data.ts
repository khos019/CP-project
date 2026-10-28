/* The teacher's workspace and the student's exam page (085) share these: the
 * shapes the RPCs return, the colour of a topic folder, and the judge reply
 * with its subtask scores. Calls go through contest-data's ownerRpc (signed
 * in) and publicRpc (exam_lookup works for a visitor too). */

export type ProblemKind = "icpc" | "ioi";

export type BankProblem = {
  id: string; title: string; kind: ProblemKind; updated_at: string;
  time_limit_ms: number; memory_mb: number; points: number; subtasks: number; tests: number; used: number;
};
export type Topic = {
  id: string; title: string; description: string; color: number; position: number; updated_at: string;
  problems: BankProblem[];
};
export type Bank = { topics: Topic[] };

export type Sample = { input: string; output: string };
export type Test = { stdin: string; expected: string };
export type Subtask = { title: string; points: number; tests: Test[] };
export type ProblemFull = {
  id: string; topic_id: string; title: string; kind: ProblemKind;
  statement: string; input_spec: string; output_spec: string; notes: string;
  time_limit_ms: number; memory_mb: number; samples: Sample[]; used: number; updated_at: string;
  subtasks: (Subtask & { n: number })[];
};

export type ExamSummary = {
  id: string; code: string; title: string; starts_at: string; duration_minutes: number;
  participants: number; problems: number; topics: string[];
  /** 088: set on a make-up sitting, with the exam it belongs to. */
  parent_id?: string | null; parent_title?: string | null;
};
export type ExamFull = {
  id: string; code: string; title: string; description: string; starts_at: string; duration_minutes: number;
  late_join: boolean; show_scores: boolean; participants: number;
  /** 087 / 088, absent before those run. */
  lock_screen?: boolean; parent_id?: string | null;
  /** problem_id (088): a problem picked by hand rather than drawn from the topic. */
  slots: { topic_id: string; count: number; problem_id?: string | null }[];
};
export type ResultCell = { pos: number; problem_id: string; title: string; kind: ProblemKind; score: number; max: number; attempts: number };
export type ResultRow = {
  user_id: string; username: string; display_name: string; avatar_url: string | null; name: string;
  joined_at: string; total: number; max: number; last_at: string | null; cells: ResultCell[];
};
export type Results = {
  exam: Omit<ExamFull, "participants" | "slots">;
  columns: { pos: number; topic: string; color: number }[];
  rows: ResultRow[];
  spread: { problem_id: string; title: string; topic: string; drawn: number; avg: number; max: number }[];
};
export type SubtaskResult = { n: number; points: number; ok: boolean; verdict: string; passed: number; total: number };
export type ExamSubmission = {
  id: string; user_id?: string; username?: string; name?: string; pos: number; title?: string;
  language: string; verdict: string; score: number | null; max_score: number; subtasks: SubtaskResult[];
  runtime_ms: number | null; memory_kb: number | null; created_at: string;
  /** The compiler's or interpreter's message (087). */
  details?: string | null;
};

export type ExamInfo = {
  code: string; title: string; description: string; starts_at: string; duration_minutes: number;
  late_join: boolean; show_scores: boolean; now: string;
  teacher: { username: string; display_name: string | null; avatar_url: string | null } | null;
  problems: number; topics: string[]; participants: number; is_teacher: boolean; joined: boolean; full_name: string | null;
};
export type ExamProblem = {
  pos: number; key: string; topic: string; color: number; title: string; kind: ProblemKind;
  statement: string; input_spec: string; output_spec: string; notes: string;
  time_limit_ms: number; memory_mb: number; samples: Sample[]; max: number;
  subtasks: { n: number; title: string; points: number; tests: number }[];
  score: number | null; attempts: number;
};
export type ExamMine =
  | { ok: false; reason: "not_joined" | "not_started"; starts_at?: string; now?: string }
  | { ok: true; exam_id: string; starts_at: string; ends_at: string; now: string; finished: boolean;
      show_scores: boolean; problems: ExamProblem[]; submissions: ExamSubmission[] };

/** What /api/judge answers for a teacher's problem: the usual outcome plus scores. */
export type ScoredReply = {
  verdict?: string; passed?: number; total?: number; test?: number; runtimeMs?: number; memoryKb?: number;
  details?: string; error?: string; score?: number; maxScore?: number; subtasks?: SubtaskResult[];
};

/* Eight folder colours, picked from the site's own accents so a topic reads
   the same in both themes. */
export const TOPIC_COLORS = ["var(--green)", "var(--blue)", "var(--orange)", "var(--pink)", "var(--cyan)", "var(--warn)", "var(--insane)", "var(--bad)"];
export const topicColor = (i: number) => TOPIC_COLORS[((i % 8) + 8) % 8];

/** Letters for exam positions: A, B, … Z, then 27, 28 … */
export const posLabel = (pos: number) => (pos >= 1 && pos <= 26 ? String.fromCharCode(64 + pos) : String(pos));

/* Reads a streamed /api/judge reply: progress lines, then one result. */
export async function readJudgeStream(response: Response, onProgress: (settled: number, total: number) => void): Promise<ScoredReply | null> {
  let result: ScoredReply | null = null;
  const reader = response.body?.getReader();
  if (!reader) return (await response.json().catch(() => null)) as ScoredReply | null;
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (value) buffer += decoder.decode(value, { stream: true });
    for (let cut = buffer.indexOf("\n"); cut >= 0; cut = buffer.indexOf("\n")) {
      const text = buffer.slice(0, cut).trim();
      buffer = buffer.slice(cut + 1);
      if (!text) continue;
      let msg: ScoredReply & { type?: string; settled?: number };
      try { msg = JSON.parse(text); } catch { continue; }
      if (msg.type === "progress") onProgress(msg.settled ?? 0, msg.total ?? 0);
      else if (msg.type === "result" || msg.verdict) result = msg;
    }
    if (done) break;
  }
  if (!result && buffer.trim()) { try { result = JSON.parse(buffer); } catch { /* not JSON */ } }
  return result;
}
