"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  deleteMessage,
  editMessage,
  fetchConversation,
  fetchThreads,
  markThreadRead,
  searchPeople,
  sendMessage,
  setBlocked,
  type ApiError,
  type Message,
  type MessageThread,
  type Person,
  type Profile,
  type Role,
} from "./session";
import { EmptyState } from "./kit";
import { tr } from "./i18n";
import { ownerBroadcast, ownerBroadcastMissing, ownerBroadcastMissingCount, ownerBroadcastRecipients, ownerWelcomeGet, ownerWelcomeSet, type WelcomeMessage } from "./session";

type Lang = "uz" | "en";

/* Messages between any two accounts, plus site messages from the owner.
 *
 * "Sent as AlgoYo'l" is a claim about who is speaking, so the client does not
 * get to make it: the flag is submitted, and the database (migration 011)
 * overwrites it with false for anyone who is not an owner. What the checkbox
 * below controls is the request, never the outcome.
 *
 * Likewise blocking, suspension and the rate limit are enforced in the same
 * trigger. This screen reports what came back rather than deciding it, which
 * is why a refusal here shows the reason instead of failing quietly.
 */
const T = {
  uz: {
    title: "Xabarlar",
    eyebrow: "Suhbatlar",
    lede: "Har qanday o‘quvchiga yozing. Ega yozganda xabar sayt nomidan boradi.",
    emptyTitle: "Hali xabar yo‘q", emptyBody: "Qidiruv orqali birinchi suhbatni boshlang.",
    pickTitle: "Suhbatni tanlang", pickBody: "Ro‘yxatdan birini oching yoki yangisini boshlang.",
    newChat: "Yangi suhbat",
    broadcast: "Hammaga xabar", broadcastTitle: "Barcha foydalanuvchilarga xabar",
    broadcastLede: (n: number | null) => n === null ? "Oluvchilar sanalmoqda…" : `Xabar ${n} ta foydalanuvchiga boradi (avtomatik yaratilgan kontest hisoblari va siz bundan mustasno).`,
    broadcastAsSite: "AlgoYo‘l nomidan (rasmiy belgi bilan) yuborish",
    broadcastNext: "Davom etish", broadcastCancel: "Bekor qilish", broadcastBack: "Ortga",
    broadcastConfirm: (n: number) => `Xabar ${n} ta foydalanuvchiga yuborilsinmi? Yuborilgan xabarni qaytarib olib bo‘lmaydi.`,
    broadcastSend: "Ha, hammaga yuborish", broadcastSending: "Yuborilmoqda…",
    broadcastSent: (n: number) => `Xabar ${n} ta foydalanuvchiga yuborildi.`,
    broadcastFailed: "Yuborib bo‘lmadi.", broadcastNotMigrated: "Bu imkoniyat hali yoqilmagan (055 migratsiyasi).",
    missingCount: (n: number | null) => n === null ? "Hali olmaganlar sanalmoqda…" : `Hali olmaganlar: ${n} ta`,
    missingNote: "Xabardagi havola bo‘yicha aniqlanadi: shu havolali xabarni avval olgan foydalanuvchiga qayta bormaydi.",
    sendMissing: (n: number) => `Olmaganlarga yuborish (${n})`, sendAll: (n: number) => `Hammaga yuborish (${n})`,
    confirmMissing: (n: number) => `Xabar hali olmagan ${n} ta foydalanuvchiga yuborilsinmi? Yuborilgan xabarni qaytarib olib bo‘lmaydi.`,
    sendMissingYes: "Ha, olmaganlarga yuborish",
    missingNotMigrated: "«Olmaganlarga» va avtomatik yuborish uchun 075 migratsiyasini ishga tushiring.",
    welcomeTitle: "Yangi foydalanuvchilarga avtomatik",
    welcomeOn: (who: string | null) => `Yoqilgan: saytga yangi ro‘yxatdan o‘tgan har bir foydalanuvchiga ${who ? "@" + who + " nomidan " : ""}xabar avtomatik boradi.`,
    welcomeOff: "O‘chiq: yangi foydalanuvchilarga hech narsa yuborilmaydi.",
    welcomeEnable: "Shu matnni yangilarga avtomatik yuborish", welcomeUpdate: "Matnni shu matnga almashtirish",
    welcomeDisable: "O‘chirish", welcomeSaved: "Saqlandi.", welcomeDiffers: "Yuqoridagi matn avtomatik xabardan farq qiladi.",
    findPerson: "Kimga yozmoqchisiz?",
    searchHint: "Nickname yoki ism bo‘yicha qidiring (kamida 2 belgi).",
    nobody: "Hech kim topilmadi.",
    placeholder: "Xabar yozing…",
    send: "Yuborish",
    sending: "Yuborilmoqda…",
    asSite: "Sayt nomidan yuborish (AlgoYo‘l)",
    asSiteHint: "Bu xabar yonida sizning ismingiz emas, AlgoYo‘l nishoni turadi.",
    site: "AlgoYo‘l",
    official: "RASMIY",
    openProfile: "Akkountni ochish",
    block: "Bloklash",
    unblock: "Blokdan chiqarish",
    blocked: "Siz bu odamni blokladingiz — uning xabarlari sizga yetib kelmaydi.",
    confirmBlock: "Bloklansinmi? Bundan keyin bu odam sizga yoza olmaydi.",
    loading: "Yuklanmoqda…",
    notMigrated:
      "Xabar almashish hali qo‘shilmagan. 011_messaging.sql migratsiyasini SQL Editor’da ishga tushiring.",
    errSuspended: "Hisobingiz bloklangan — xabar yubora olmaysiz.",
    errBlocked: "Bu odam sizni bloklagan, xabar yetib bormadi.",
    errRate: "Juda tez yozyapsiz. Bir daqiqa kutib turing.",
    errNet: "Xabar yuborilmadi. Qaytadan urining.",
    signIn: "Xabar almashish uchun hisobingizga kiring.",
    unread: "o‘qilmagan",
    today: "bugun",
    yesterday: "kecha",
    roles: { user: "", admin: "ADMIN", owner: "EGA" } as Record<Role, string>,
  },
  en: {
    broadcast: "Message everyone", broadcastTitle: "A message to every learner",
    broadcastLede: (n: number | null) => n === null ? "Counting recipients…" : `The message goes to ${n} learners (not the seeded contest accounts, not you).`,
    broadcastAsSite: "Send as AlgoYo‘l (with the official mark)",
    broadcastNext: "Continue", broadcastCancel: "Cancel", broadcastBack: "Back",
    broadcastConfirm: (n: number) => `Send this message to ${n} learners? A sent message cannot be taken back.`,
    broadcastSend: "Yes, send to everyone", broadcastSending: "Sending…",
    broadcastSent: (n: number) => `Sent to ${n} learners.`,
    broadcastFailed: "Could not send.", broadcastNotMigrated: "Not switched on yet (migration 055).",
    missingCount: (n: number | null) => n === null ? "Counting who has not had it…" : `Not received yet: ${n}`,
    missingNote: "Judged by the link in the message: anyone who already got a message with that link is skipped.",
    sendMissing: (n: number) => `Send to those who missed it (${n})`, sendAll: (n: number) => `Send to everyone (${n})`,
    confirmMissing: (n: number) => `Send this message to the ${n} learners who have not had it? A sent message cannot be taken back.`,
    sendMissingYes: "Yes, send to those who missed it",
    missingNotMigrated: "Run migration 075 for \"those who missed it\" and automatic sending.",
    welcomeTitle: "Automatic for new learners",
    welcomeOn: (who: string | null) => `On: every newly registered learner gets the message${who ? " from @" + who : ""} automatically.`,
    welcomeOff: "Off: nothing is sent to new learners.",
    welcomeEnable: "Send this text to new learners automatically", welcomeUpdate: "Replace the text with this one",
    welcomeDisable: "Switch off", welcomeSaved: "Saved.", welcomeDiffers: "The text above differs from the automatic message.",
    title: "Messages",
    eyebrow: "Conversations",
    lede: "Write to any learner. When the owner writes, the message comes from the site.",
    emptyTitle: "No messages yet", emptyBody: "Start the first conversation with the search.",
    pickTitle: "Pick a conversation", pickBody: "Open one from the list or start a new one.",
    newChat: "New conversation",
    findPerson: "Who do you want to write to?",
    searchHint: "Search by username or name (at least 2 characters).",
    nobody: "Nobody matched.",
    placeholder: "Write a message…",
    send: "Send",
    sending: "Sending…",
    asSite: "Send as the site (AlgoYo‘l)",
    asSiteHint: "This message carries the AlgoYo‘l mark instead of your name.",
    site: "AlgoYo‘l",
    official: "Rasmiy",
    openProfile: "Open account",
    block: "Block",
    unblock: "Unblock",
    blocked: "You blocked this person — their messages do not reach you.",
    confirmBlock: "Block them? They will not be able to write to you.",
    loading: "Loading…",
    notMigrated: "Messaging is not installed yet. Run 011_messaging.sql in the SQL Editor.",
    errSuspended: "Your account is suspended — you cannot send messages.",
    errBlocked: "This person has blocked you; the message was not delivered.",
    errRate: "You are writing too fast. Wait a minute.",
    errNet: "The message did not send. Try again.",
    signIn: "Sign in to use messages.",
    unread: "unread",
    today: "today",
    yesterday: "yesterday",
    roles: { user: "", admin: "ADMIN", owner: "OWNER" } as Record<Role, string>,
  },
};

const clock = (iso: string, lang: Lang, t: (typeof T)["uz"]) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const time = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  const today = new Date();
  const sameDay = d.toDateString() === today.toDateString();
  if (sameDay) return time;
  const yest = new Date(today);
  yest.setDate(today.getDate() - 1);
  if (d.toDateString() === yest.toDateString()) return `${t.yesterday} ${time}`;
  const months = lang === "uz"
    ? ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"]
    : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d.getDate()} ${months[d.getMonth()]} ${time}`;
};

const sendError = (e: ApiError, t: (typeof T)["uz"]) =>
  e === "suspended" ? t.errSuspended
  : e === "blocked" ? t.errBlocked
  : e === "rate-limited" ? t.errRate
  : e === "not-migrated" ? t.notMigrated
  : t.errNet;

/* People who wrote come before threads that are only the owner's own
   announcement (the welcome message every new account gets), newest first
   within each — as my_message_threads sorts them since 090. */
const byInbox = (a: MessageThread, b: MessageThread) =>
  Number(a.site_only ?? false) - Number(b.site_only ?? false) || Date.parse(b.last_at) - Date.parse(a.last_at);

/* Links in a message open in a new tab. Only http(s) is turned into a link,
   and the text is never parsed as HTML, so a body cannot inject markup. */
const URL_RE = /(https?:\/\/[^\s<>"']+)/g;
function MessageBody({ text }: { text: string }) {
  const parts = text.split(URL_RE);
  return (
    <p>
      {parts.map((part, i) => (i % 2 === 1
        ? <a key={i} href={part} target="_blank" rel="noopener noreferrer nofollow">{part}</a>
        : part))}
    </p>
  );
}

/* The announcement an owner starts from; it stays editable. */
const BROADCAST_DRAFT = `Assalomu alaykum!

Sizni AlgoYo‘l’ning rasmiy Telegram kanaliga taklif qilamiz. Kanalda yangi masalalar, kontestlar, duel turnirlari va saytdagi muhim yangiliklar haqida birinchilardan bo‘lib xabar topasiz.

👉 https://t.me/Algoyol

Shuningdek, masalalar tahlili va foydali maslahatlarni ham ulashib boramiz. Kanalimizga qo‘shiling — sizni kutib qolamiz!

Hurmat bilan,
AlgoYo‘l jamoasi`;

/* Owner only: one message to every learner (055), or only to those it missed
   (075, judged by the message's link). Two steps — read and edit, then
   confirm with the recipient count in front of you — because a broadcast
   cannot be recalled. Below it, the announcement new accounts receive. */
function BroadcastPanel({ t, onClose }: { t: (typeof T)["uz"]; onClose: () => void }) {
  const [body, setBody] = useState(BROADCAST_DRAFT);
  const [asSite, setAsSite] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  /* null while counting; undefined when 075 is not applied. */
  const [missing, setMissing] = useState<number | null | undefined>(null);
  const [target, setTarget] = useState<"missing" | "all">("missing");
  const [step, setStep] = useState<"edit" | "confirm" | "sending" | "sent">("edit");
  const [sent, setSent] = useState(0);
  const [error, setError] = useState("");
  const [welcome, setWelcome] = useState<WelcomeMessage | null>(null);
  const [welcomeNote, setWelcomeNote] = useState("");
  const [savingWelcome, setSavingWelcome] = useState(false);
  useEffect(() => {
    void ownerBroadcastRecipients().then((r) => {
      if (r.ok) setCount(Number(r.data) || 0);
      else setError(r.error === "not-migrated" ? t.broadcastNotMigrated : t.broadcastFailed);
    });
    void ownerWelcomeGet().then((r) => { if (r.ok) setWelcome(r.data); });
  }, [t]);
  // Who still lacks it depends on the link in the text, so it is recounted
  // shortly after the owner stops typing.
  useEffect(() => {
    let live = true;
    const id = window.setTimeout(() => {
      void ownerBroadcastMissingCount(body).then((r) => {
        if (!live) return;
        setMissing(r.ok ? Number(r.data) || 0 : r.error === "not-migrated" ? undefined : null);
      });
    }, 400);
    return () => { live = false; window.clearTimeout(id); };
  }, [body, sent]);
  const send = async () => {
    setStep("sending"); setError("");
    const r = target === "missing" ? await ownerBroadcastMissing(body, asSite) : await ownerBroadcast(body, asSite);
    if (r.ok && r.data?.ok) { setSent(Number(r.data.sent) || 0); setStep("sent"); return; }
    setError(!r.ok && r.error === "not-migrated" ? (target === "missing" ? t.missingNotMigrated : t.broadcastNotMigrated) : t.broadcastFailed);
    setStep("confirm");
  };
  const ask = (next: "missing" | "all") => { setTarget(next); setStep("confirm"); };
  const saveWelcome = async (enabled: boolean) => {
    setSavingWelcome(true); setWelcomeNote("");
    const r = await ownerWelcomeSet(enabled, enabled ? body : welcome?.body || "", asSite);
    setSavingWelcome(false);
    if (r.ok && r.data?.ok) {
      setWelcome((w) => ({ enabled, body: enabled ? body.trim() : w?.body || "", as_site: asSite, updated_at: new Date().toISOString(), sender: w?.sender ?? null }));
      setWelcomeNote(t.welcomeSaved);
      if (enabled) void ownerWelcomeGet().then((g) => { if (g.ok) setWelcome(g.data); });
    } else setWelcomeNote(!r.ok && r.error === "not-migrated" ? t.missingNotMigrated : t.broadcastFailed);
  };
  const welcomeDiffers = !!welcome?.enabled && welcome.body.trim() !== body.trim();
  const welcomeBox = welcome && (
    <div className="broadcast-welcome">
      <b>{t.welcomeTitle}</b>
      <p className="muted">{welcome.enabled ? t.welcomeOn(welcome.sender) : t.welcomeOff}</p>
      {welcomeDiffers && <p className="muted">{t.welcomeDiffers}</p>}
      <div className="broadcast-actions">
        {!welcome.enabled && <button className="secondary" disabled={savingWelcome || !body.trim()} onClick={() => { void saveWelcome(true); }}>{t.welcomeEnable}</button>}
        {welcomeDiffers && <button className="secondary" disabled={savingWelcome || !body.trim()} onClick={() => { void saveWelcome(true); }}>{t.welcomeUpdate}</button>}
        {welcome.enabled && <button className="secondary" disabled={savingWelcome} onClick={() => { void saveWelcome(false); }}>{t.welcomeDisable}</button>}
        {welcomeNote && <span className="muted broadcast-note">{welcomeNote}</span>}
      </div>
    </div>
  );
  return (
    <div className="panel broadcast-panel">
      <h2>{t.broadcastTitle}</h2>
      {step === "sent" ? (
        <>
          <div className="notice">{t.broadcastSent(sent)}</div>
          <div className="broadcast-actions"><button className="secondary" onClick={onClose}>{t.broadcastBack}</button></div>
          {welcomeBox}
        </>
      ) : (
        <>
          <p className="muted">{t.broadcastLede(count)}</p>
          {missing === undefined ? <div className="notice notice-info">{t.missingNotMigrated}</div>
            : <p className="broadcast-missing"><b>{t.missingCount(missing)}</b> <span className="muted">{t.missingNote}</span></p>}
          <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={13} maxLength={4000}
            disabled={step !== "edit"} aria-label={t.broadcastTitle} />
          <label className="broadcast-check">
            <input type="checkbox" checked={asSite} onChange={(e) => setAsSite(e.target.checked)} disabled={step !== "edit"} />
            {t.broadcastAsSite}
          </label>
          {error && <div className="notice notice-error">{error}</div>}
          {step === "edit" ? (
            <div className="broadcast-actions">
              {missing !== undefined && <button className="primary" disabled={!body.trim() || !missing} onClick={() => ask("missing")}>{t.sendMissing(missing || 0)}</button>}
              <button className={missing === undefined ? "primary" : "secondary"} disabled={!body.trim() || !count} onClick={() => ask("all")}>
                {missing === undefined ? t.broadcastNext : t.sendAll(count || 0)}
              </button>
              <button className="secondary" onClick={onClose}>{t.broadcastCancel}</button>
            </div>
          ) : (
            <>
              <div className="notice notice-info">{target === "missing" ? t.confirmMissing(missing || 0) : t.broadcastConfirm(count || 0)}</div>
              <div className="broadcast-actions">
                <button className="primary" disabled={step === "sending"} onClick={() => { void send(); }}>
                  {step === "sending" ? t.broadcastSending : target === "missing" ? t.sendMissingYes : t.broadcastSend}
                </button>
                <button className="secondary" disabled={step === "sending"} onClick={() => setStep("edit")}>{t.broadcastBack}</button>
              </div>
            </>
          )}
          {step === "edit" && welcomeBox}
        </>
      )}
    </div>
  );
}

export function Messages({
  lang,
  me,
  openWith,
  onOpened,
  onUnreadChange,
  pulse = 0,
  onOpenProfile,
}: {
  lang: Lang;
  me: Profile;
  /* A user id handed over from another screen ("write to this person"),
     consumed once so returning to the inbox later does not reopen it. */
  openWith?: string | null;
  onOpened?: () => void;
  onUnreadChange?: () => void;
  /* Changes whenever the socket reports that a conversation changed, so an
     open inbox re-reads rather than waiting to be reopened. */
  pulse?: number;
  /* "Who am I talking to?" is the question a conversation raises, and until
     now it had no answer: the name at the top of the thread opens the
     account. */
  onOpenProfile: (username: string) => void;
}) {
  const t = T[lang];
  const [threads, setThreads] = useState<MessageThread[] | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const [conversation, setConversation] = useState<Message[] | null>(null);
  const [draft, setDraft] = useState("");
  const [asSite, setAsSite] = useState(me.role === "owner");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [fatal, setFatal] = useState<ApiError | null>(null);
  const [finder, setFinder] = useState("");
  const [people, setPeople] = useState<Person[] | null>(null);
  const [composing, setComposing] = useState(false);
  const [broadcasting, setBroadcasting] = useState(false);
  const [editing, setEditing] = useState<Message | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  /* The conversation the screen is showing now, for answers that arrive
     after the learner has already moved to another one. */
  const activeRef = useRef<string | null>(null);
  /* Messages that were unread when they reached this screen. Opening a
     conversation marks them read at once, so without this they would look
     exactly like the old ones by the time anybody looked at them. */
  const [freshIds, setFreshIds] = useState<Set<string>>(() => new Set());
  const shownCount = useRef(0);
  const tt = (key: string, vars?: Record<string, string | number>) => tr(lang, `messages.${key}`, vars);

  const loadThreads = useCallback(async () => {
    const result = await fetchThreads();
    if (result.ok) {
      // The server already sorts this way; sorting again here keeps that
      // true for the rows this screen adds or updates on its own.
      setThreads([...(result.data || [])].sort(byInbox));
      setFatal(null);
    } else if (result.error === "not-migrated") {
      setFatal("not-migrated");
      setThreads([]);
    } else {
      setThreads([]);
    }
  }, []);

  useEffect(() => {
    // loadThreads awaits the request before it sets anything, so no state is
    // written during this render; the rule cannot see past the async boundary.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadThreads();
  }, [loadThreads]);

  const openThread = useCallback(
    async (otherId: string) => {
      setActive(otherId);
      activeRef.current = otherId;
      setComposing(false);
      setEditing(null);
      setDraft("");
      setConversation(null);
      shownCount.current = 0;
      const rows = await fetchConversation(otherId, me.id);
      if (activeRef.current !== otherId) return;
      setFreshIds(new Set((rows || []).filter((m) => m.recipient_id === me.id && !m.read_at).map((m) => m.id)));
      setConversation(rows || []);
      if (rows && rows.some((m) => m.recipient_id === me.id && !m.read_at)) {
        await markThreadRead(otherId);
        setThreads((list) => (list || []).map((x) => (x.user_id === otherId ? { ...x, unread: 0 } : x)));
        onUnreadChange?.();
      }
    },
    [me.id, onUnreadChange],
  );

  // Arriving from "write to this person" on another screen.
  useEffect(() => {
    if (!openWith) return;
    // Opening a thread does select it synchronously, on purpose: arriving from
    // "write to this person" should show that conversation on the next paint
    // rather than a blank pane that fills in later.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void openThread(openWith);
    onOpened?.();
  }, [openWith, openThread, onOpened]);

  /* Re-reading after the socket says something changed, and every 20 seconds
     while the tab is visible in case the socket is down. The open
     conversation is read again too, and a message that lands in it while it
     is on screen counts as read, as it would in any messenger. */
  const refresh = useCallback(async () => {
    const otherId = activeRef.current;
    if (otherId) {
      const rows = await fetchConversation(otherId, me.id);
      if (rows && activeRef.current === otherId) {
        const arrived = rows.filter((m) => m.recipient_id === me.id && !m.read_at).map((m) => m.id);
        if (arrived.length) setFreshIds((seen) => new Set([...seen, ...arrived]));
        setConversation(rows);
        if (rows.some((m) => m.recipient_id === me.id && !m.read_at) && document.visibilityState === "visible") {
          await markThreadRead(otherId);
          onUnreadChange?.();
        }
      }
    }
    await loadThreads();
  }, [me.id, loadThreads, onUnreadChange]);
  const refreshRef = useRef(refresh);
  useEffect(() => {
    refreshRef.current = refresh;
  }, [refresh]);
  useEffect(() => {
    if (pulse) void refreshRef.current();
  }, [pulse]);
  useEffect(() => {
    const id = setInterval(() => {
      if (document.visibilityState === "visible") void refreshRef.current();
    }, 20000);
    return () => clearInterval(id);
  }, []);

  // Only a conversation that grew scrolls to the bottom: a background re-read
  // must not yank the learner away from an older message they are reading.
  useEffect(() => {
    const count = conversation?.length || 0;
    if (count > shownCount.current) endRef.current?.scrollIntoView({ block: "end" });
    shownCount.current = count;
  }, [conversation]);

  useEffect(() => {
    const id = setTimeout(async () => {
      if (finder.trim().length < 2) {
        setPeople(null);
        return;
      }
      const found = await searchPeople(finder);
      setPeople((found || []).filter((p) => p.id !== me.id));
    }, 320);
    return () => clearTimeout(id);
  }, [finder, me.id]);

  const activeThread = threads?.find((x) => x.user_id === active) || null;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const body = draft.trim();
    if (!body || !active || busy) return;
    setBusy(true);
    setNote(null);
    if (editing) {
      const target = editing;
      const edited = await editMessage(target.id, body);
      setBusy(false);
      if (!edited.ok) {
        setNote(edited.error === "not-migrated" ? tt("edit_not_migrated")
          : edited.error === "network" || edited.error === "forbidden" ? tt("edit_failed")
          : sendError(edited.error, t));
        return;
      }
      const stamp = edited.data || (body === target.body ? target.edited_at ?? null : new Date().toISOString());
      setEditing(null);
      setDraft("");
      setConversation((list) => (list || []).map((m) => (m.id === target.id ? { ...m, body, edited_at: stamp } : m)));
      void loadThreads();
      return;
    }
    const result = await sendMessage(active, body, asSite && me.role === "owner");
    setBusy(false);
    if (!result.ok) {
      setNote(sendError(result.error, t));
      return;
    }
    setDraft("");
    setConversation((list) => [...(list || []), result.data]);
    void loadThreads();
  };

  const startEdit = (m: Message) => {
    setEditing(m);
    setDraft(m.body);
    setNote(null);
  };
  const cancelEdit = () => {
    setEditing(null);
    setDraft("");
  };
  const remove = async (m: Message) => {
    if (!confirm(tt("confirm_delete"))) return;
    const ok = await deleteMessage(m.id);
    if (!ok) {
      setNote(tt("delete_failed"));
      return;
    }
    if (editing?.id === m.id) cancelEdit();
    setConversation((list) => (list || []).filter((x) => x.id !== m.id));
    void loadThreads();
  };

  const toggleBlock = async () => {
    if (!activeThread) return;
    const next = !activeThread.blocked;
    if (next && !confirm(t.confirmBlock)) return;
    const ok = await setBlocked(activeThread.user_id, next);
    if (ok) {
      setThreads((list) => (list || []).map((x) => (x.user_id === activeThread.user_id ? { ...x, blocked: next } : x)));
    }
  };

  const startWith = (person: Person) => {
    // The thread may not exist yet; the list picks it up after the first send.
    setThreads((list) => {
      const current = list || [];
      if (current.some((x) => x.user_id === person.id)) return current;
      return [
        {
          user_id: person.id,
          username: person.username,
          display_name: person.display_name,
          avatar_url: person.avatar_url,
          role: person.role,
          last_body: "",
          last_at: new Date().toISOString(),
          last_as_site: false,
          last_mine: true,
          unread: 0,
          blocked: false,
        },
        ...current,
      ];
    });
    void openThread(person.id);
    setFinder("");
    setPeople(null);
  };

  if (fatal === "not-migrated") {
    return (
      <>
        <div className="page-head">
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h1 className="page-title">{t.title}</h1>
          </div>
        </div>
        <div className="panel">
          <div className="notice notice-info">{t.notMigrated}</div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="page-head">
        <div>
          <p className="eyebrow">{t.eyebrow}</p>
          <h1 className="page-title">{t.title}</h1>
          <p className="muted ua-lede">{t.lede}</p>
        </div>
        <div className="actions">
          {me.role === "owner" && (
            <button className="secondary" onClick={() => setBroadcasting(true)}>📣 {t.broadcast}</button>
          )}
          <button className="secondary" onClick={() => { setComposing(true); setActive(null); }}>
            {t.newChat}
          </button>
        </div>
      </div>

      {broadcasting && <BroadcastPanel t={t} onClose={() => setBroadcasting(false)} />}

      <div className="msg-layout">
        <aside className="panel msg-list">
          {threads === null ? (
            <p className="muted">{t.loading}</p>
          ) : threads.length === 0 ? (
            <EmptyState lang={lang} compact icon="chat" title={t.emptyTitle} body={t.emptyBody} />
          ) : (
            threads.map((th) => (
              <button
                key={th.user_id}
                className={`msg-thread${th.user_id === active ? " active" : ""}${th.unread > 0 ? " unread" : ""}`}
                onClick={() => void openThread(th.user_id)}
              >
                <span className="ua-avatar" aria-hidden>
                  {th.avatar_url ? <img src={th.avatar_url} alt="" /> : (th.display_name || th.username)[0]?.toUpperCase()}
                </span>
                <span className="msg-thread-copy">
                  <b>
                    {th.display_name || th.username}
                    {t.roles[th.role] && <i className="msg-rolemark">{t.roles[th.role]}</i>}
                  </b>
                  <small className="muted">
                    {th.last_mine ? "→ " : ""}
                    {th.last_body.slice(0, 48) || "…"}
                  </small>
                </span>
                <span className="msg-thread-meta">
                  <small className="muted">
                    {th.last_mine && th.last_body && th.last_read !== undefined && (
                      <span className={th.last_read ? "msg-ticks read" : "msg-ticks"} title={th.last_read ? tt("read") : tt("sent")}>
                        {th.last_read ? "✓✓" : "✓"}
                      </span>
                    )}
                    {th.last_body ? clock(th.last_at, lang, t) : ""}
                  </small>
                  {th.unread > 0 && (
                    <span className="msg-count" aria-label={tt("unread_aria", { n: th.unread })}>
                      {th.unread > 99 ? "99+" : th.unread}
                    </span>
                  )}
                </span>
              </button>
            ))
          )}
        </aside>

        <section className="panel msg-pane">
          {composing || (!active && threads && threads.length === 0) ? (
            <div className="msg-finder">
              <label className="field">
                <span>{t.findPerson}</span>
                <input
                  value={finder}
                  onChange={(e) => setFinder(e.target.value)}
                  placeholder={t.searchHint}
                  autoComplete="off"
                  spellCheck={false}
                />
              </label>
              {people && people.length === 0 && <p className="muted">{t.nobody}</p>}
              {people && people.length > 0 && (
                <div className="msg-people">
                  {people.map((p) => (
                    <button key={p.id} className="msg-person" onClick={() => startWith(p)}>
                      <span className="ua-avatar" aria-hidden>
                        {p.avatar_url ? <img src={p.avatar_url} alt="" /> : (p.display_name || p.username)[0]?.toUpperCase()}
                      </span>
                      <span>
                        <b>{p.display_name || p.username}</b>
                        <small className="mono muted">@{p.username}</small>
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : !active ? (
            <EmptyState lang={lang} compact icon="chat" title={t.pickTitle} body={t.pickBody} />
          ) : (
            <>
              <header className="msg-head">
                {activeThread ? (
                  <button className="msg-who" onClick={() => onOpenProfile(activeThread.username)} title={t.openProfile}>
                    <span className="ua-avatar" aria-hidden>
                      {activeThread.avatar_url ? (
                        <img src={activeThread.avatar_url} alt="" />
                      ) : (
                        (activeThread.display_name || activeThread.username)[0]?.toUpperCase()
                      )}
                    </span>
                    <span className="msg-who-copy">
                      <b>
                        {activeThread.display_name || activeThread.username}
                        {t.roles[activeThread.role] && <i className="msg-rolemark">{t.roles[activeThread.role]}</i>}
                      </b>
                      <small className="mono muted">@{activeThread.username}</small>
                    </span>
                  </button>
                ) : (
                  <div>
                    <b>…</b>
                  </div>
                )}
                {activeThread && (
                  <button className={activeThread.blocked ? "secondary" : "pill danger"} onClick={() => void toggleBlock()}>
                    {activeThread.blocked ? t.unblock : t.block}
                  </button>
                )}
              </header>

              {activeThread?.blocked && <div className="notice notice-error">{t.blocked}</div>}

              <div className="msg-scroll">
                {conversation === null ? (
                  <p className="muted">{t.loading}</p>
                ) : (
                  conversation.map((m, i) => {
                    const mine = m.sender_id === me.id;
                    const fresh = !mine && freshIds.has(m.id);
                    const firstFresh = fresh && !(i > 0 && freshIds.has(conversation[i - 1].id));
                    const read = !!m.read_at;
                    return (
                      <div key={m.id} className={mine ? "msg-row mine" : "msg-row"}>
                        {firstFresh && <div className="msg-new-divider"><span>{tt("new_messages")}</span></div>}
                        <div className={`msg-bubble${mine ? " mine" : ""}${fresh ? " fresh" : ""}${editing?.id === m.id ? " editing" : ""}`}>
                          {m.as_site && (
                            <span className="msg-site">
                              <i>◆</i> {t.site} · {t.official}
                            </span>
                          )}
                          <MessageBody text={m.body} />
                          <small className="muted msg-meta">
                            {m.edited_at && <span className="msg-edited">{tt("edited")}</span>}
                            {clock(m.created_at, lang, t)}
                            {mine && (
                              <span className={read ? "msg-ticks read" : "msg-ticks"} title={read ? tt("read") : tt("sent")}>
                                {read ? "✓✓" : "✓"}
                              </span>
                            )}
                          </small>
                          {mine && (
                            <span className="msg-tools">
                              {"edited_at" in m && (
                                <button type="button" onClick={() => startEdit(m)} title={tt("edit")} aria-label={tt("edit")}>✎</button>
                              )}
                              <button type="button" onClick={() => void remove(m)} title={tt("delete")} aria-label={tt("delete")}>🗑</button>
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={endRef} />
              </div>

              {note && <div className="notice notice-error">{note}</div>}

              <form className="msg-compose" onSubmit={submit}>
                {editing && (
                  <div className="msg-editing">
                    <span>
                      <b>✎ {tt("editing")}</b>
                      <small className="muted">{editing.body.slice(0, 80)}</small>
                    </span>
                    <button type="button" className="secondary" onClick={cancelEdit}>{tt("cancel_edit")}</button>
                  </div>
                )}
                {me.role === "owner" && !editing && (
                  <label className="msg-assite">
                    <input type="checkbox" checked={asSite} onChange={(e) => setAsSite(e.target.checked)} />
                    <span>
                      {t.asSite}
                      <small className="muted">{t.asSiteHint}</small>
                    </span>
                  </label>
                )}
                <div className="msg-input">
                  <textarea
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={t.placeholder}
                    maxLength={4000}
                    rows={2}
                    onKeyDown={(e) => {
                      if (e.key === "Escape" && editing) {
                        e.preventDefault();
                        cancelEdit();
                        return;
                      }
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        void submit(e as unknown as React.FormEvent);
                      }
                    }}
                  />
                  <button className="primary" type="submit" disabled={busy || !draft.trim()}>
                    {busy ? t.sending : editing ? tt("save") : t.send}
                  </button>
                </div>
              </form>
            </>
          )}
        </section>
      </div>
    </>
  );
}
