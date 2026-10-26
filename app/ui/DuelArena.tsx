"use client";

/* The duel, driven by the server.
 *
 * What this replaces: a matchmaking screen that was a 1.8-second setTimeout
 * over six hard-coded names, and an arena whose opponent was a countdown. The
 * components kept their looks — the CSS here is the CSS that was already in
 * globals.css — and lost every decision they used to make. Which problems,
 * who the opponent is, what the clock says, who claimed a round, who won and
 * what it did to a rating are all read from duel_state() now.
 *
 * The one rule the whole file follows: an event never carries truth. A realtime
 * message means "ask again", and this asks again. That is what lets two tabs,
 * a refresh, a reconnect and a phone on the same account all agree.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { tr } from "./i18n";
import { knownProblem, useBankProblem, useProblemDetail } from "./problem-detail";
import { CodeEditor } from "./CodeEditor";
import { readDraft, writeDraft } from "./drafts";
import { useTabGuard } from "./duel-guard";
import { heartbeatMark, recordDuelDone } from "./coins";
import { MathText } from "./math-text";
import { verdictLabel } from "./social-ui";
import { judgeFetch, judgeRefusal } from "./judge-client";
import {
  // Accept and decline are the shell's job, not this screen's: the card can
  // appear anywhere in the app, so the handlers live where it is rendered.
  botStep, cancelSearch, duelRecentResult, duelState, duelTick,
  endOffer, forfeitDuel, reportPresence, secondsLeft, startSearch, submitToDuel,
  cancelInvite, inviteFriend, invitesState,
  type ActiveDuel, type DuelResult, type DuelState, type FriendInvite, type IncomingChallenge,
} from "./duel-client";
import { fetchFriends, type FriendRow } from "./social";
import { searchPeople } from "./session";
import { noCopy, COPYABLE } from "./no-copy";
import { ratingColor } from "./rating";

/* A player's Elo in their tier colour, as on the leaderboard; nothing to
   colour while the rating has not arrived. */
const tierColor = (rating?: number | null) =>
  rating == null ? undefined : { color: ratingColor(rating) };

const DUEL_NO_COPY = noCopy(".sample");

type Lang = "uz" | "en";
type CodeLang = "cpp20" | "python3";

/* The event the app shell raises when a realtime message arrives. Same idiom
   the rest of the app already uses for progress changes. */
export const DUEL_EVENT = "algoyol-duel";

const STARTER: Record<CodeLang, string> = {
  // Four spaces, like the editor's own Tab and every other starter on the
  // site. This one was the last at two, so the first line a player indented
  // by pressing Tab sat at a different depth from the lines above it.
  cpp20: "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // yechimingizni shu yerga yozing\n    return 0;\n}\n",
  python3: "import sys\ninput = sys.stdin.readline\n\n# yechimingizni shu yerga yozing\n",
};

/* How much absence a whole duel forgives, summed over every trip away. See
   app/ui/duel-guard.ts for why this is not zero: browsers raise blur and visibility events for notifications, the
   address bar and OS popups, and none of those are somebody reading an
   editorial. Five seconds is far shorter than looking anything up. */
const AWAY_GRACE_MS = 5_000;

const clock = (total: number) =>
  `${String(Math.floor(Math.max(0, total) / 60)).padStart(2, "0")}:${String(Math.floor(Math.max(0, total)) % 60).padStart(2, "0")}`;

const problemFor = (key: string) => knownProblem(key);
const seatOf = (duel: ActiveDuel, seat: number) => duel.players.find((p) => p.seat === seat);
/* The bot has a name now. It used to appear as "🤖 AI raqib" — a label with
   an emoji where an opponent's name goes, which reads like a placeholder that
   was never filled in. It is an opponent, so it gets what every other opponent
   on the scoreboard has: a name. The "AI" chip beside it is the disclosure —
   nobody is being told they beat a person. */
export const BOT_NAME = "Algo";
const nameOf = (player: { is_bot: boolean; display_name: string; username: string | null } | undefined) =>
  !player ? "—" : player.is_bot ? BOT_NAME : player.display_name || player.username || "—";
const BotName = () => <><span className="bot-name">{BOT_NAME}</span><i className="bot-chip">AI</i></>;

/* Matchmaking icons — drawn, not emoji, so they take the theme colour and
   look the same on every OS. */
const SwordsIcon = () => (
  <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 17.5 3 6V3h3l11.5 11.5" />
    <path d="m13 19 6-6M16 16l4 4M19 21l2-2" />
    <path d="M14.5 6.5 18 3h3v3l-3.5 3.5" />
    <path d="m5 14 4 4M7 17l-3 3M3 19l2 2" />
  </svg>
);
const FriendsIcon = ({ size = 34 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 19.5a6 6 0 0 1 12 0" />
    <circle cx="17" cy="9" r="2.6" />
    <path d="M15.5 14.2a5 5 0 0 1 5.5 5" />
  </svg>
);
const RadarIcon = () => (
  <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <circle cx="12" cy="12" r="9" opacity=".35" />
    <circle cx="12" cy="12" r="5" opacity=".55" />
    <g className="radar-sweep"><path d="M12 12 L12 3" /><path d="M12 3a9 9 0 0 1 6.4 2.6L12 12z" fill="currentColor" stroke="none" opacity=".25" /></g>
    <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="16.5" cy="8.2" r="1.1" fill="currentColor" stroke="none" className="radar-blip" />
  </svg>
);
const TabIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M8 4v5" />
    <path d="m10 13 4 4M14 13l-4 4" />
  </svg>
);

const T = {
  uz: {
    title: "Duel uchun raqib toping",
    sub: "Tizim sizga reytingi yaqin bo‘lgan raqibni qidiradi.",
    ready: "Duelga tayyormisiz?", searching: "Raqib qidirilmoqda…",
    find: "Raqib qidirish", cancel: "Bekor qilish", needAuth: "Kirib, boshlash",
    ruleShort: "Tabdan chiqsangiz — mag‘lubiyat",
    range: "Reyting oralig‘i", online: "Mavjud raqiblar", elapsed: "Vaqt",
    expanding: "Raqib topilmasa, oraliq kengayadi.", botSoon: `Odam topilmadi — ${BOT_NAME} tayyorlanmoqda…`,
    challenge: "Duel chaqirig‘i", accept: "Qabul qilish", decline: "Rad etish",
    tooLate: "Kech qoldingiz — raqibni boshqa o‘yinchi oldi.", expired: "Chaqiriq muddati tugadi.",
    vs: "qarshi", you: "Siz", bot: BOT_NAME, points: "ball", locked: "Qulflangan", open: "Ochiq",
    submit: "Yuborish", judging: "Tekshirilmoqda…", forfeit: "Taslim bo‘lish",
    endOffer: "Duelni tugatishni taklif qilish", endHint: "Ikkalangiz rozi bo‘lsangiz, duel hozirgi hisob bilan tugaydi.",
    endOffered: "Taklif yuborildi — raqib javobini kutyapmiz.", endCancel: "Taklifni qaytarib olish",
    endIncoming: "Raqib duelni shu holatda tugatishni taklif qilyapti.", endAccept: "Qabul qilish", endDecline: "Rad etish",
    endIf: (me: number, them: number) => `Hozirgi hisob ${me} : ${them} — qabul qilsangiz, ${me > them ? "siz yutasiz" : me < them ? "siz yutqazasiz" : "durang bo‘ladi"}.`,
    endCooldown: (sec: number) => `Taklif rad etildi. Qayta taklif qilish ${sec} soniyadan keyin.`,
    won: "G‘alaba!", lost: "Mag‘lubiyat", draw: "Durang", rematch: "Yangi duel", leave: "Chiqish",
    ratingChange: "Reyting o‘zgarishi", unrated: "Bu duel reytingga ta’sir qilmadi",
    opponentSolved: "raqib yechdi", youSolved: "siz yechdingiz", opponentTried: "raqib urinib ko‘rdi",
    noProblem: "Masala topilmadi.", connecting: "Ulanmoqda…", offline: "Aloqa uzildi — qayta ulanmoqda…",
    run: "Ishga tushirish", running: "Ishlamoqda…", stdin: "Kirish (stdin)", stdout: "Chiqish (stdout)",
    expected: "Kutilgan chiqish", stderr: "Xatolar", noRun: "Hali ishga tushirilmadi.", compileError: "Kompilyator xabari",
    useSample: "Namunani qo‘yish", matches: "Namuna bilan mos", differs: "Namunadan farq qiladi",
    runNote: "Ishga tushirish tekshiruvchi emas — bu yerda verdikt qo‘yilmaydi, faqat dasturingiz nima chiqarganini ko‘rasiz.",
    shortcuts: "Ctrl+Enter — ishga tushirish · Ctrl+Shift+Enter — yuborish · Ctrl+/ — izoh · Ctrl+Z — ortga · Ctrl+X — qatorni kesish",
    ruleTitle: "Duel shu tabda o‘tadi",
    ruleBody: "Kodni faqat shu yerda yozing. Boshqa tabga yoki boshqa dasturga o‘tsangiz, duel avtomatik yutqaziladi.",
    ruleGrace: (s: number) => `Chiqib ketishlaringiz jami ${s} soniyaga yetsa — mag‘lubiyat.`,
    strayTitle: "Duel tabidan chiqdingiz",
    strayBody: (s: number, n: number, g: number, used: number) =>
      `${s} soniya g‘oyib bo‘ldingiz — bu ${n}-marta. Jami ${used} / ${g} soniya ishlatildi; ${g} soniyaga yetsa duel avtomatik yutqaziladi.`,
    strayOk: "Tushunarli, davom etaman",
    strayCount: (n: number, used: number, g: number) => `${n} marta chiqdingiz · ${used}/${g} s`,
    elsewhereTitle: "Duel boshqa tabda ochiq",
    elsewhereBody: (used: number, g: number) =>
      `Duel faqat bitta tabda o‘ynaladi. Bu yerda o‘tgan vaqt ham chiqib ketish hisoblanadi (${used} / ${g} soniya ishlatildi).`,
    elsewhereGo: "Shu tabda davom ettirish",
    awayNow: "Duelga qayting",
    lostByLeaving: "Duel tabini tashlab ketganingiz uchun mag‘lub bo‘ldingiz.",
    modeBot: "AI bilan duel", modeHuman: "Reytingli duel", test: "test",
    modeFriend: "Do‘stona duel", tabSearch: "Tasodifiy raqib",
    friendTitle: "Do‘st bilan duel", friendSub: "Raqibni o‘zingiz tanlang: masalalar qiyinligi va vaqtni ham.",
    friendUser: "Do‘stingizning nickname’i yoki ismi", friendUserPh: "masalan, khos", friendTag: "do‘st", friendNone: "Hech kim topilmadi",
    friendRound: (n: number) => `${n}-masala reytingi`, friendMinutes: "Duel vaqti",
    friendMin: (m: number) => `${m} daqiqa`, friendSend: "Taklif yuborish",
    friendWaiting: (name: string) => `${name} javobini kutyapmiz…`, friendWithdraw: "Taklifni qaytarib olish",
    friendDeclined: (name: string) => `${name} taklifni rad etdi.`, friendExpired: (name: string) => `${name} javob bermadi.`,
    friendInvite: "Do‘stona duel taklifi", friendProblems: "Masalalar", friendLength: "Vaqt",
    friendUnrated: "Do‘stona duel reytingga ta’sir qilmaydi.",
    friendErrors: {
      no_such_user: "Bunday nickname topilmadi.", self: "O‘zingizga taklif yubora olmaysiz.",
      already_in_duel: "Siz hozir boshqa dueldasiz.", opponent_in_duel: "Do‘stingiz hozir boshqa duelda.",
      bad_ratings: "Reytinglar 800 dan 2800 gacha bo‘lishi kerak.", bad_minutes: "Vaqt 5 dan 120 daqiqagacha.",
      expired: "Taklif muddati tugagan.", in_another_duel: "Kimdir hozir boshqa duelda.",
      not_migrated: "Bu imkoniyat hali yoqilmagan (054 migratsiyasi).",
    } as Record<string, string>,
    diff: { easy: "OSON", medium: "O‘RTA", hard: "QIYIN", insane: "JUDA QIYIN" } as Record<string, string>,
  },
  en: {
    title: "Find a duel opponent",
    sub: "We will match you with a player near your rating.",
    ready: "Ready to duel?", searching: "Searching for an opponent…",
    find: "Find an opponent", cancel: "Cancel", needAuth: "Sign in to start",
    ruleShort: "Leave this tab and you lose",
    range: "Rating range", online: "Available opponents", elapsed: "Elapsed",
    expanding: "The range widens if nobody suitable is found.", botSoon: `No human found — ${BOT_NAME} is warming up…`,
    challenge: "Duel challenge", accept: "Accept", decline: "Decline",
    tooLate: "Too slow — another player took this opponent.", expired: "The challenge expired.",
    vs: "vs", you: "You", bot: BOT_NAME, points: "points", locked: "Locked", open: "Open",
    submit: "Submit", judging: "Judging…", forfeit: "Forfeit",
    endOffer: "Offer to end the duel", endHint: "If you both agree, the duel ends on the current score.",
    endOffered: "Offer sent — waiting for your opponent.", endCancel: "Withdraw the offer",
    endIncoming: "Your opponent offers to end the duel as it stands.", endAccept: "Accept", endDecline: "Decline",
    endIf: (me: number, them: number) => `The score is ${me} : ${them} — accept and ${me > them ? "you win" : me < them ? "you lose" : "it is a draw"}.`,
    endCooldown: (sec: number) => `Offer declined. You can offer again in ${sec} s.`,
    won: "You won!", lost: "You lost", draw: "Draw", rematch: "New duel", leave: "Leave",
    ratingChange: "Rating change", unrated: "This duel did not affect your rating",
    opponentSolved: "opponent solved", youSolved: "you solved", opponentTried: "opponent attempted",
    noProblem: "Problem not found.", connecting: "Connecting…", offline: "Connection lost — reconnecting…",
    run: "Run", running: "Running…", stdin: "Input (stdin)", stdout: "Output (stdout)",
    expected: "Expected output", stderr: "Errors", noRun: "Nothing run yet.", compileError: "Compiler message",
    useSample: "Load the sample", matches: "Matches the sample", differs: "Differs from the sample",
    runNote: "Running is not the judge — no verdict is given here, only what your program printed.",
    shortcuts: "Ctrl+Enter to run · Ctrl+Shift+Enter to submit · Ctrl+/ comment · Ctrl+Z undo · Ctrl+X cut line",
    ruleTitle: "The duel happens in this tab",
    ruleBody: "Write your code here and nowhere else. Switching to another tab or another application forfeits the duel.",
    ruleGrace: (s: number) => `${s} seconds away in total and you lose.`,
    strayTitle: "You left the duel tab",
    strayBody: (s: number, n: number, g: number, used: number) =>
      `You were away ${s}s — that is time ${n}. ${used} of ${g} seconds used in total; reach ${g} and the duel is forfeited automatically.`,
    strayOk: "Understood, carry on",
    strayCount: (n: number, used: number, g: number) => `left ${n} times · ${used}/${g} s`,
    elsewhereTitle: "The duel is open in another tab",
    elsewhereBody: (used: number, g: number) =>
      `A duel is played in one tab only. Time spent here counts as time away (${used} of ${g} seconds used).`,
    elsewhereGo: "Continue in this tab",
    awayNow: "Come back to the duel",
    lostByLeaving: "You lost because you left the duel tab.",
    modeBot: "AI duel", modeHuman: "Rated duel", test: "test",
    modeFriend: "Friend duel", tabSearch: "Random opponent",
    friendTitle: "Duel a friend", friendSub: "Pick your opponent, the problems' difficulty and the time.",
    friendUser: "Your friend's username or name", friendUserPh: "e.g. khos", friendTag: "friend", friendNone: "Nobody found",
    friendRound: (n: number) => `Problem ${n} rating`, friendMinutes: "Duel length",
    friendMin: (m: number) => `${m} min`, friendSend: "Send invitation",
    friendWaiting: (name: string) => `Waiting for ${name}…`, friendWithdraw: "Withdraw invitation",
    friendDeclined: (name: string) => `${name} declined.`, friendExpired: (name: string) => `${name} did not answer.`,
    friendInvite: "Friend duel invitation", friendProblems: "Problems", friendLength: "Length",
    friendUnrated: "Friend duels do not change ratings.",
    friendErrors: {
      no_such_user: "No such username.", self: "You cannot invite yourself.",
      already_in_duel: "You are already in a duel.", opponent_in_duel: "Your friend is in another duel.",
      bad_ratings: "Ratings must be between 800 and 2800.", bad_minutes: "Length must be 5 to 120 minutes.",
      expired: "The invitation has expired.", in_another_duel: "Someone is already in another duel.",
      not_migrated: "Not switched on yet (migration 054).",
    } as Record<string, string>,
    diff: { easy: "EASY", medium: "MEDIUM", hard: "HARD", insane: "INSANE" } as Record<string, string>,
  },
};

/* ------------------------------------------------------------------ challenge
 * Rendered by the app shell, not by the duel screen: a challenge can arrive
 * while the learner is reading a lesson, and a notification that only appears
 * on the page you are already on is not a notification.
 *
 * The ring is decoration. The deadline is the server's, drawn against the
 * server's own clock, and an accept past it is refused there — this only stops
 * showing a card that cannot be accepted any more.
 */
export function ChallengeOverlay({
  lang, challenge, serverNow, drawnAt, onAccept, onDecline, onExpire, notice,
}: {
  lang: Lang; challenge: IncomingChallenge | null; serverNow: string; drawnAt: number;
  onAccept: (id: string) => void; onDecline: (id: string) => void; onExpire: () => void;
  notice: string;
}) {
  const t = T[lang];
  // Tagged with the challenge it belongs to. The effect below cannot run until
  // after the first paint, so an untagged number would show the *previous*
  // challenge's countdown for a frame — and on the very first one, whatever
  // number was hardcoded here.
  const [left, setLeft] = useState<{ id: string; seconds: number } | null>(null);
  const expired = useRef(false);

  useEffect(() => {
    if (!challenge) return;
    expired.current = false;
    const tick = () => {
      const remaining = secondsLeft(challenge.expires_at, serverNow, drawnAt);
      setLeft({ id: challenge.id, seconds: remaining });
      if (remaining <= 0 && !expired.current) {
        expired.current = true;
        onExpire();
      }
    };
    tick();
    const id = window.setInterval(tick, 100);
    return () => window.clearInterval(id);
  }, [challenge, serverNow, drawnAt, onExpire]);

  if (notice && !challenge) {
    return (
      <div className="duel-toast" role="status" aria-live="polite">{notice}</div>
    );
  }
  if (!challenge) return null;

  /* How long the card lives is the server's decision — duel_config's
     challenge_ttl_seconds, which has already been five and is now seven. The
     ring was drawn against a 5 hardcoded here, so it sat full for two seconds
     and then drained over the remaining five while the number counted down
     from seven. Both timestamps come from the server in the same message, so
     their difference IS the deadline, whatever it is set to next. */
  const total = Math.max(1, (Date.parse(challenge.expires_at) - Date.parse(challenge.created_at)) / 1000) || 5;
  const seconds = left && left.id === challenge.id ? left.seconds : total;
  const fraction = Math.max(0, Math.min(1, seconds / total));
  const circumference = 2 * Math.PI * 26;

  return (
    <div className="challenge-backdrop" role="dialog" aria-modal="true" aria-label={t.challenge}>
      <div className="challenge-card">
        <p className="eyebrow" style={{ color: "var(--green)" }}>⚔️ {t.challenge}</p>
        <div className="challenge-who">
          <span className="avatar" aria-hidden>
            {(challenge.from.display_name || challenge.from.username || "?").slice(0, 1).toUpperCase()}
          </span>
          <span>
            <b>{challenge.from.display_name || challenge.from.username}</b>
            <br />
            <span className="muted">@{challenge.from.username} · <span style={tierColor(challenge.from.duel_rating)}>{challenge.from.duel_rating}</span> Elo</span>
          </span>
          <svg className="challenge-ring" viewBox="0 0 60 60" aria-hidden>
            <circle cx="30" cy="30" r="26" fill="none" stroke="var(--line)" strokeWidth="5" />
            <circle
              cx="30" cy="30" r="26" fill="none" stroke="var(--green)" strokeWidth="5" strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - fraction)}
              transform="rotate(-90 30 30)"
            />
            <text x="30" y="36" textAnchor="middle" fontSize="20" fontWeight="800" fill="var(--ink)">
              {Math.ceil(seconds)}
            </text>
          </svg>
        </div>
        <div className="match-actions">
          <button className="primary" onClick={() => onAccept(challenge.id)}>{t.accept}</button>
          <button className="secondary" onClick={() => onDecline(challenge.id)}>{t.decline}</button>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- matchmaking */
export function DuelMatchmaking({
  lang, signed, authLoading, needAuth, onFinished,
}: {
  lang: Lang; signed: boolean; authLoading: boolean; needAuth: () => void;
  /** A duel just ended: the rating on the server has moved. */
  onFinished?: () => void;
}) {
  const t = T[lang];
  const onFinishedRef = useRef(onFinished);
  useEffect(() => { onFinishedRef.current = onFinished; }, [onFinished]);
  const [state, setState] = useState<DuelState | null>(null);
  const [drawnAt, setDrawnAt] = useState(() => Date.now());
  const [tick, setTick] = useState<{ elapsed: number; radius: number; available: number; botDue: boolean }>(
    { elapsed: 0, radius: 100, available: 0, botDue: false });
  const [result, setResult] = useState<DuelResult | null>(null);
  const [tab, setTab] = useState<"search" | "friend">("search");
  /* Why the duel ended, when the reason is one the server does not record. The
     forfeit reaches the database as an ordinary forfeit — it is one — so the
     result screen would otherwise say "you lost" and leave the player to guess
     which of the things they were warned about happened. */
  const [lostByLeaving, setLostByLeaving] = useState(false);
  const [busy, setBusy] = useState(false);
  const hadDuel = useRef(false);
  /* What the visible-tab heartbeat had already banked when this duel began.
     The duel's own length is credited at the end, and this is what stops an
     attentive player being paid twice for the same half hour. */
  const heartbeatAtStart = useRef<number | null>(null);

  /* `known` is a state the caller already holds — the answer to a submit or a
     bot step carries one — so the page applies it instead of asking again. */
  const refresh = useCallback(async (known?: DuelState) => {
    const next = known ?? await duelState();
    if (next && "status" in next) {
      setState(next);
      setDrawnAt(Date.now());
      if (next.duel) {
        if (!hadDuel.current) heartbeatAtStart.current = heartbeatMark();
        hadDuel.current = true;
        setResult(null);
      }
      // The duel we were in has gone: it finished. duel_state() stops
      // reporting it at that moment, so the scoreboard is a second question.
      else if (hadDuel.current) {
        hadDuel.current = false;
        const finished = await duelRecentResult();
        if (finished && "id" in finished) {
          setResult(finished);
          /* Finishing a duel is one of the three daily-task conditions, and
             the time it took is time on the site. The duel reports its own
             start and finish, so a player who spent the round reading the
             statement in another tab is credited the same as one who watched
             the clock — minus whatever the heartbeat already counted. */
          const played = (Date.parse(finished.finished_at) - Date.parse(finished.started_at)) / 1000;
          const counted = heartbeatAtStart.current === null ? 0 : heartbeatMark() - heartbeatAtStart.current;
          heartbeatAtStart.current = null;
          recordDuelDone(finished.id, Number.isFinite(played) ? played - counted : 0);
          onFinishedRef.current?.();
        }
      }
    }
  }, []);

  // Reads the server on mount. The state it sets is a response, not a render.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (signed) void refresh(); }, [signed, refresh]);

  // Realtime says something changed; the server says what.
  useEffect(() => {
    const onDuelEvent = () => { void refresh(); };
    window.addEventListener(DUEL_EVENT, onDuelEvent);
    return () => window.removeEventListener(DUEL_EVENT, onDuelEvent);
  }, [refresh]);

  const status = state?.status || "idle";

  /* Each duel has its own address: /duel/<match id> while it is played and
     while its result is on screen, /duel again once the player leaves it. The
     address follows the server's answer rather than leading it, so it is only
     rewritten once state has been read -- a refresh on /duel/<id> must not be
     flattened to /duel before we know whether that duel is still running.
     replaceState, not pushState: moving into a duel is the same screen
     changing, and Back should leave the duel page, not step through its ids. */
  const shownId = state?.duel?.id || result?.id || null;
  useEffect(() => {
    if (!state || typeof window === "undefined") return;
    const path = window.location.pathname;
    if (path !== "/duel" && !path.startsWith("/duel/")) return;
    const want = shownId ? `/duel/${shownId}` : "/duel";
    if (path !== want) window.history.replaceState(window.history.state, "", want + window.location.search);
  }, [state, shownId]);

  // The search tick. Every value it acts on is recomputed server-side, so a
  // faster interval here buys nothing but its own traffic.
  useEffect(() => {
    if (status !== "searching" && status !== "challenge_sent") return;
    let live = true;
    const run = async () => {
      const outcome = await duelTick();
      // `ok` is on both shapes, so it cannot tell them apart — `searching` is
      // the field only a real tick answer carries.
      if (!live || !outcome || !("searching" in outcome)) return;
      setTick({
        elapsed: outcome.elapsed ?? 0,
        radius: outcome.radius ?? 100,
        available: outcome.available ?? 0,
        botDue: outcome.bot_fallback_due === true,
      });
      if (outcome.state) { setState(outcome.state); setDrawnAt(Date.now()); }
    };
    void run();
    // Two seconds, not one: the bot fallback is due after twelve, and a second
    // either way is invisible, while halving the tick halves a search's load
    // on the per-IP limit that a classroom shares.
    const id = window.setInterval(run, 2000);
    return () => { live = false; window.clearInterval(id); };
  }, [status]);

  const begin = async () => {
    if (!signed) { needAuth(); return; }
    setBusy(true); setResult(null);
    await startSearch();
    await refresh();
    setBusy(false);
  };
  const stop = async () => { setBusy(true); await cancelSearch(); await refresh(); setBusy(false); };

  if (authLoading) return <div className="screen-state" role="status"><span className="spinner" aria-hidden /></div>;

  if (state?.duel) {
    return (
      <Arena
        lang={lang} duel={state.duel} serverNow={state.now} drawnAt={drawnAt} refresh={refresh}
        onLeftTab={() => setLostByLeaving(true)}
      />
    );
  }
  if (result) {
    return (
      <ResultScreen
        lang={lang} result={result} onRematch={begin}
        onExit={() => { setResult(null); setLostByLeaving(false); }}
        note={lostByLeaving ? t.lostByLeaving : ""}
      />
    );
  }

  const searching = status === "searching" || status === "challenge_sent";
  const rating = state?.session?.rating;
  // Which card the idle screen shows. A search in progress is always the
  // search card; an invitation still waiting for an answer opens the friend one.
  const showFriend = tab === "friend" && !searching;

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">{t.title}</h1>
          <p className="muted">{t.sub}</p>
        </div>
        {signed && rating !== undefined && <span className="tag">ELO {rating}</span>}
      </div>

      {!searching && (
        <div className="duel-tabs" role="tablist" aria-label={t.title}>
          <button role="tab" aria-selected={!showFriend} className={!showFriend ? "active" : ""} onClick={() => setTab("search")}>
            <span aria-hidden>⚔</span> {t.tabSearch}
          </button>
          <button role="tab" aria-selected={showFriend} className={showFriend ? "active" : ""} onClick={() => setTab("friend")}>
            <FriendsIcon size={16} /> {t.friendTitle}
          </button>
        </div>
      )}

      <div className="matchmaking panel" hidden={showFriend}>
        <div className={`search-orb ${searching ? "pulse" : ""}`} aria-hidden="true">
          {searching ? <RadarIcon /> : <SwordsIcon />}
        </div>
        <h2>{searching ? t.searching : t.ready}</h2>

        {/* The full rule lives in the tooltip and on the arena screen; here
            one line is enough to be seen before the duel starts. */}
        <p className="duel-rule-chip" title={t.ruleBody}>
          <TabIcon /> {t.ruleShort}
        </p>

        {searching ? (
          <>
            <div className="search-stats">
              <div><b>{clock(tick.elapsed)}</b><small>{t.elapsed}</small></div>
              <div>
                <b>{rating !== undefined ? `${rating - tick.radius}–${rating + tick.radius}` : "—"}</b>
                <small>{t.range}</small>
              </div>
              <div><b>{tick.available}</b><small>{t.online}</small></div>
            </div>
            <p className="muted">{tick.botDue ? t.botSoon : t.expanding}</p>
            <button className="secondary" onClick={stop} disabled={busy}>{t.cancel}</button>
          </>
        ) : (
          <>
            <button className="primary mm-go" onClick={begin} disabled={busy}>
              {signed ? t.find : t.needAuth}
            </button>
          </>
        )}
      </div>
      {/* Kept mounted while hidden, so an invitation sent earlier is still
          followed — and can switch the tab when it is found pending. */}
      {!searching && (
        <div hidden={!showFriend}>
          <FriendDuelPanel lang={lang} signed={signed} needAuth={needAuth} onPending={() => setTab("friend")} />
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------- friend duels */
const RATING_CHOICES = Array.from({ length: 21 }, (_, i) => 800 + i * 100);
const MINUTE_CHOICES = [10, 15, 20, 30, 45, 60, 90, 120];

/* The sender's side: name an opponent, choose three ratings and a length, and
   see the invitation through to an answer. The opponent's card and the duel
   that follows are the shell's (FriendInviteOverlay, then the ordinary arena). */
function FriendDuelPanel({ lang, signed, needAuth, onPending }: { lang: Lang; signed: boolean; needAuth: () => void; onPending: () => void }) {
  const t = T[lang];
  const [username, setUsername] = useState("");
  const [ratings, setRatings] = useState([1200, 1400, 1600]);
  const [minutes, setMinutes] = useState(30);
  const [friends, setFriends] = useState<FriendRow[]>([]);
  const [outgoing, setOutgoing] = useState<FriendInvite | null>(null);
  const [serverNow, setServerNow] = useState(() => new Date().toISOString());
  const [drawnAt, setDrawnAt] = useState(() => Date.now());
  const [, setTick] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Held in a ref: the parent passes a fresh arrow every render, and pull must
  // stay the same function or the effect below would re-run (and re-fetch) forever.
  const pendingRef = useRef(onPending);
  pendingRef.current = onPending;
  const pull = useCallback(async () => {
    const next = await invitesState();
    if (next && "outgoing" in next) {
      setOutgoing(next.outgoing); setServerNow(next.now); setDrawnAt(Date.now());
      if (next.outgoing?.status === "pending") pendingRef.current();
    }
  }, []);
  useEffect(() => {
    if (!signed) return;
    void pull();
    void fetchFriends().then((list) => setFriends(list || []));
    const onEvent = () => { void pull(); };
    window.addEventListener(DUEL_EVENT, onEvent);
    return () => window.removeEventListener(DUEL_EVENT, onEvent);
  }, [signed, pull]);

  const pending = outgoing?.status === "pending";
  const left = pending && outgoing ? secondsLeft(outgoing.expires_at, serverNow, drawnAt) : 0;
  // A countdown to draw, and a re-read once it runs out in case the answer's
  // broadcast was missed.
  useEffect(() => {
    if (!pending) return;
    const id = window.setInterval(() => setTick((n) => n + 1), 1000);
    return () => window.clearInterval(id);
  }, [pending]);
  useEffect(() => { if (pending && left <= 0) void pull(); }, [pending, left, pull]);

  const send = async () => {
    if (!signed) { needAuth(); return; }
    setBusy(true); setError("");
    /* People know each other by the name on the profile at least as often as
       by the username ("tbdreamer" is a display name). If nobody has this
       exact username but exactly one person has this exact name, invite them. */
    let handle = username.trim().replace(/^@/, "");
    const lower = handle.toLowerCase();
    const found = (await searchPeople(handle, 12)) || [];
    if (!found.some((x) => x.username.toLowerCase() === lower)) {
      const byName = found.filter((x) => (x.display_name || "").trim().toLowerCase() === lower);
      if (byName.length === 1) handle = byName[0].username;
    }
    const r = await inviteFriend(handle, ratings, minutes);
    setBusy(false);
    if (r && "ok" in r && r.ok) { await pull(); return; }
    const code = r && "error" in r ? String(r.error) : "";
    setError(t.friendErrors[code] || code || "…");
  };
  const withdraw = async () => {
    if (!outgoing) return;
    setBusy(true); await cancelInvite(outgoing.id); await pull(); setBusy(false);
  };

  /* Suggestions while typing: everyone on the site whose username or name
     matches, not only friends. Exact match first, then names that start with
     the text, then the rest; friends lead within each group. */
  type Suggestion = { id: string; username: string; display_name: string; duel_rating: number; friend: boolean };
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const asked = useRef(0);
  useEffect(() => {
    const term = username.trim().replace(/^@/, "").toLowerCase();
    if (!term || !open) { setSuggestions([]); return; }
    const ticket = ++asked.current;
    const id = window.setTimeout(async () => {
      const people = (await searchPeople(term, 12)) || [];
      if (ticket !== asked.current) return;
      const friendIds = new Set(friends.map((f) => f.id));
      const seen = new Set<string>();
      const all: Suggestion[] = [];
      for (const x of [...friends.filter((f) => (f.username + " " + f.display_name).toLowerCase().includes(term)), ...people]) {
        if (!x.username || seen.has(x.id)) continue;
        seen.add(x.id);
        all.push({ id: x.id, username: x.username, display_name: x.display_name, duel_rating: x.duel_rating, friend: friendIds.has(x.id) });
      }
      const rank = (x: Suggestion) => (x.username.toLowerCase() === term ? 0 : x.username.toLowerCase().startsWith(term) ? 1 : 2);
      all.sort((a, b) => rank(a) - rank(b) || Number(b.friend) - Number(a.friend) || a.username.localeCompare(b.username));
      setSuggestions(all.slice(0, 8));
      setActive(all.length ? 0 : -1);
    }, 200);
    return () => window.clearTimeout(id);
  }, [username, open, friends]);
  const pick = (x: Suggestion) => { setUsername(x.username); setOpen(false); setSuggestions([]); };
  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open || !suggestions.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => (i + 1) % suggestions.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => (i - 1 + suggestions.length) % suggestions.length); }
    else if (e.key === "Enter" && active >= 0) { e.preventDefault(); pick(suggestions[active]); }
    else if (e.key === "Escape") setOpen(false);
  };
  const showList = open && username.trim().replace(/^@/, "").length > 0;

  const name = outgoing?.to ? outgoing.to.display_name || outgoing.to.username : "";
  return (
    <div className="panel friend-duel">
      <div className="friend-head">
        <div className="search-orb friend-orb" aria-hidden="true"><FriendsIcon /></div>
        <h2>{t.friendTitle}</h2>
        <p className="muted">{t.friendSub}</p>
      </div>
      {pending && outgoing ? (
        <div className="friend-wait" role="status">
          <span className="spinner" aria-hidden />
          <div>
            <b>{t.friendWaiting(name)}</b>
            <p className="muted mono">{outgoing.ratings.join(" · ")} · {t.friendMin(outgoing.minutes)} · {Math.max(0, Math.ceil(left))} s</p>
          </div>
          <button className="secondary" onClick={withdraw} disabled={busy}>{t.friendWithdraw}</button>
        </div>
      ) : (
        <>
          {outgoing && (outgoing.status === "declined" || outgoing.status === "expired") && (
            <div className="notice notice-info">{outgoing.status === "declined" ? t.friendDeclined(name) : t.friendExpired(name)}</div>
          )}
          <div className="friend-field friend-combo">
            <label htmlFor="friend-duel-user">{t.friendUser}</label>
            <input id="friend-duel-user" value={username} placeholder={t.friendUserPh} autoComplete="off" spellCheck={false}
              role="combobox" aria-expanded={showList} aria-controls="friend-duel-list" aria-autocomplete="list"
              aria-activedescendant={showList && active >= 0 ? `friend-opt-${active}` : undefined}
              onChange={(e) => { setUsername(e.target.value); setOpen(true); }}
              onFocus={() => setOpen(true)}
              // Closing waits a moment so a click on a suggestion lands first.
              onBlur={() => window.setTimeout(() => setOpen(false), 150)}
              onKeyDown={onKey} />
            {showList && (
              <ul className="friend-suggest" id="friend-duel-list" role="listbox">
                {suggestions.length ? suggestions.map((x, i) => (
                  <li key={x.id} id={`friend-opt-${i}`} role="option" aria-selected={i === active}
                    className={i === active ? "active" : ""}
                    onMouseDown={(e) => { e.preventDefault(); pick(x); }} onMouseEnter={() => setActive(i)}>
                    <span className="avatar" aria-hidden>{(x.display_name || x.username).slice(0, 1).toUpperCase()}</span>
                    <span className="friend-suggest-name">
                      <b>{x.display_name || x.username}</b>
                      <small>@{x.username}</small>
                    </span>
                    {x.friend && <i className="friend-suggest-tag">{t.friendTag}</i>}
                    <span className="mono" style={tierColor(x.duel_rating)}>{x.duel_rating}</span>
                  </li>
                )) : <li className="friend-suggest-empty">{t.friendNone}</li>}
              </ul>
            )}
          </div>
          <div className="friend-grid">
            {ratings.map((value, i) => (
              <label key={i} className="friend-field">
                <span>{t.friendRound(i + 1)}</span>
                <select value={value} onChange={(e) => setRatings((rs) => rs.map((x, j) => (j === i ? Number(e.target.value) : x)))}>
                  {RATING_CHOICES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </label>
            ))}
            <label className="friend-field">
              <span>{t.friendMinutes}</span>
              <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
                {MINUTE_CHOICES.map((m) => <option key={m} value={m}>{t.friendMin(m)}</option>)}
              </select>
            </label>
          </div>
          {error && <div className="notice notice-error">{error}</div>}
          <div className="friend-actions">
            <button className="primary" onClick={send} disabled={busy || !username.trim()}>{t.friendSend}</button>
            <span className="muted">{t.friendUnrated}</span>
          </div>
        </>
      )}
    </div>
  );
}

/* The opponent's side, above every screen like a matchmaking challenge: who,
   which ratings, how long, and two buttons. */
export function FriendInviteOverlay({
  lang, invite, serverNow, drawnAt, onAccept, onDecline, onExpire,
}: {
  lang: Lang; invite: FriendInvite | null; serverNow: string; drawnAt: number;
  onAccept: (id: string) => void; onDecline: (id: string) => void; onExpire: () => void;
}) {
  const t = T[lang];
  const [, setTick] = useState(0);
  const expired = useRef(false);
  useEffect(() => {
    if (!invite) return;
    expired.current = false;
    const id = window.setInterval(() => {
      setTick((n) => n + 1);
      if (secondsLeft(invite.expires_at, serverNow, drawnAt) <= 0 && !expired.current) { expired.current = true; onExpire(); }
    }, 500);
    return () => window.clearInterval(id);
  }, [invite, serverNow, drawnAt, onExpire]);
  if (!invite || !invite.from) return null;

  const total = Math.max(1, (Date.parse(invite.expires_at) - Date.parse(invite.created_at)) / 1000);
  const seconds = Math.max(0, secondsLeft(invite.expires_at, serverNow, drawnAt));
  const circumference = 2 * Math.PI * 26;
  const who = invite.from.display_name || invite.from.username;
  return (
    <div className="challenge-backdrop" role="dialog" aria-modal="true" aria-label={t.friendInvite}>
      <div className="challenge-card">
        <p className="eyebrow" style={{ color: "var(--green)" }}>🤝 {t.friendInvite}</p>
        <div className="challenge-who">
          <span className="avatar" aria-hidden>{who.slice(0, 1).toUpperCase()}</span>
          <span>
            <b>{who}</b>
            <br />
            <span className="muted">@{invite.from.username} · <span style={tierColor(invite.from.duel_rating)}>{invite.from.duel_rating}</span> Elo</span>
          </span>
          <svg className="challenge-ring" viewBox="0 0 60 60" aria-hidden>
            <circle cx="30" cy="30" r="26" fill="none" stroke="var(--line)" strokeWidth="5" />
            <circle cx="30" cy="30" r="26" fill="none" stroke="var(--green)" strokeWidth="5" strokeLinecap="round"
              strokeDasharray={circumference} strokeDashoffset={circumference * (1 - Math.min(1, seconds / total))}
              transform="rotate(-90 30 30)" />
            <text x="30" y="36" textAnchor="middle" fontSize="18" fontWeight="800" fill="var(--ink)">{Math.ceil(seconds)}</text>
          </svg>
        </div>
        <p className="friend-terms">
          <span>{t.friendProblems}: <b className="mono">{invite.ratings.join(" · ")}</b></span>
          <span>{t.friendLength}: <b>{t.friendMin(invite.minutes)}</b></span>
        </p>
        <p className="muted friend-note">{t.friendUnrated}</p>
        <div className="match-actions">
          <button className="primary" onClick={() => onAccept(invite.id)}>{t.accept}</button>
          <button className="secondary" onClick={() => onDecline(invite.id)}>{t.decline}</button>
        </div>
      </div>
    </div>
  );
}


/* -------------------------------------------------------------------- arena */
function Arena({
  lang, duel, serverNow, drawnAt, refresh, onLeftTab,
}: {
  lang: Lang; duel: ActiveDuel; serverNow: string; drawnAt: number; refresh: (known?: DuelState) => Promise<void>;
  onLeftTab: () => void;
}) {
  const t = T[lang];
  const me = seatOf(duel, duel.my_seat);
  const them = seatOf(duel, duel.my_seat === 1 ? 2 : 1);

  const openRound = duel.rounds_detail.find((r) => r.claimed_by_seat === null)
    || duel.rounds_detail[duel.rounds_detail.length - 1];

  /* One problem is open at a time, and the next one exists only after this one
     has been claimed — by either player. That was always what the locked/open
     labels claimed, but nothing enforced it: clicking a "locked" step still
     showed its statement, so B and C could be read and worked on while A was
     untouched. The gate is a rule about the duel, not a hint about it.

     Which round is on screen is derived, not stored: a learner can click back
     to a round already settled, and the fallback happens in the expression
     rather than in an effect that would have to notice and correct itself. */
  const unlocked = (r: { round: number }) => r.round <= (openRound?.round ?? 0);
  const [picked, setPicked] = useState<number | null>(null);
  const pickedRound = picked === null ? undefined : duel.rounds_detail.find((r) => r.round === picked);
  const round = pickedRound && unlocked(pickedRound) ? pickedRound : openRound;
  const roundId = round?.round ?? 0;

  const [codeLang, setCodeLang] = useState<CodeLang>("cpp20");
  const [remaining, setRemaining] = useState(0);

  useEffect(() => {
    const compute = () => setRemaining(secondsLeft(duel.ends_at, serverNow, drawnAt));
    compute();
    const id = window.setInterval(compute, 1000);
    return () => window.clearInterval(id);
  }, [duel.ends_at, serverNow, drawnAt]);

  // The clock running out is the server's business; this only asks it to look.
  useEffect(() => { if (remaining <= 0) void refresh(); }, [remaining, refresh]);

  /* The duel's own pulse. Realtime tells us when the opponent does something,
     but a bot's move is not triggered by anyone — it is due at a time decided
     before the duel started, and something has to ask. So this asks, and picks
     up any missed event on the same beat. */
  useEffect(() => {
    let live = true;
    /* A bot duel needs the beat to move the bot, and the step's answer carries
       the new state, so it is one request. A human duel hears the opponent
       over realtime; its poll only catches a missed event, so it can be slow. */
    const beat = async () => {
      if (duel.mode === "bot") {
        const step = await botStep(duel.id);
        if (live) await refresh(step && "state" in step && step.state ? step.state : undefined);
      } else if (live) await refresh();
    };
    const id = window.setInterval(() => { void beat(); }, duel.mode === "bot" ? 4000 : 8000);
    return () => { live = false; window.clearInterval(id); };
  }, [duel.id, duel.mode, refresh]);

  const { problem, missing: problemMissing } = useBankProblem(round ? round.problem_key : null);
  /* The bank index knows the title, rating and difficulty of every problem;
     the statement itself is fetched one at a time from /api/problem, so a duel
     no longer costs the reader every other statement in the bank. The round is
     known before this panel renders, so the request is already in flight by
     the time the clock starts. */
  const statement = useProblemDetail(problem?.id ?? null);
  const prose = statement.detail;
  const over = remaining <= 0;

  /* The rule, enforced. A duel is the one screen where looking something up is
     cheating, and whether this page is still the page you are looking at is the
     only thing the browser will tell us about that — so that is what is
     measured, and it is measured in the open: the banner says the rule before
     the first round, and a stray is shown the moment you come back. */
  const guard = useTabGuard({
    active: !over,
    graceMs: AWAY_GRACE_MS,
    storageKey: `algoyol-duel-away:${duel.id}`,
    // The server keeps the real account (059); when it ends the duel the next
    // state read shows the result.
    report: useCallback(async (state: "here" | "away" | "back") => {
      const r = await reportPresence(duel.id, state);
      if (r?.lost) void refresh();
      return r;
    }, [duel.id, refresh]),
    onLose: useCallback(() => {
      onLeftTab();
      void (async () => { await forfeitDuel(duel.id); await refresh(); })();
    }, [duel.id, refresh, onLeftTab]),
  });

  return (
    <>
      {/* The scoreboard. During a duel there are exactly three things worth
          knowing at a glance — how long is left, what the score is, and who is
          ahead — so they share one strip at the top instead of being spread
          between a page heading and a panel further down. The clock sits in
          the middle because it belongs to both players. */}
      <div className="duel-bar">
        <div className={`duel-side me${(me?.score ?? 0) > (them?.score ?? 0) ? " ahead" : ""}`}>
          <span className="duel-face" aria-hidden>{(me?.display_name || me?.username || "?").slice(0, 1).toUpperCase()}</span>
          <span className="duel-side-copy">
            <span className="duel-who">{t.you}</span>
            <span className="duel-elo"><span style={tierColor(me?.rating)}>{me?.rating ?? "—"}</span> Elo</span>
          </span>
          <span className="duel-score">{me?.score ?? 0}</span>
        </div>

        <div className="duel-clock">
          <span className={`timer ${remaining <= 60 ? "end" : remaining <= 300 ? "warned" : ""}`}>
            {clock(remaining)}
          </span>
          {/* How much of the duel is left, as a bar under the clock. */}
          <span className="duel-time-bar" aria-hidden>
            <i style={{ width: `${Math.max(0, Math.min(100, (remaining / Math.max(1, (new Date(duel.ends_at).getTime() - new Date(duel.started_at).getTime()) / 1000)) * 100))}%` }} />
          </span>
          <span className="duel-mode">
            {duel.mode === "bot" ? t.modeBot : duel.mode === "friend" ? t.modeFriend : t.modeHuman} · #{duel.id.slice(0, 8)}
          </span>
        </div>

        <div className={`duel-side them${(them?.score ?? 0) > (me?.score ?? 0) ? " ahead" : ""}`}>
          <span className="duel-score">{them?.score ?? 0}</span>
          <span className="duel-side-copy">
            <span className="duel-who">{them?.is_bot ? <BotName /> : nameOf(them)}</span>
            <span className="duel-elo"><span style={tierColor(them?.rating)}>{them?.rating ?? "—"}</span> Elo</span>
          </span>
          <span className="duel-face" aria-hidden>{them?.is_bot ? "A" : nameOf(them).slice(0, 1).toUpperCase()}</span>
        </div>
      </div>

      {/* Said before it can be broken, and said again for as long as the duel
          lasts. A rule a player only discovers by losing to it is a trap. */}
      <div className={`duel-rule ${guard.strays ? "warned" : ""}`} role="note">
        <b>⚠ {t.ruleShort}</b> <span className="duel-rule-more" title={`${t.ruleBody} ${t.ruleGrace(Math.round(AWAY_GRACE_MS / 1000))}`}>{t.ruleGrace(Math.round(AWAY_GRACE_MS / 1000))}</span>
        {guard.strays > 0 && <em className="duel-stray-count">{t.strayCount(guard.strays, guard.usedSeconds, Math.round(AWAY_GRACE_MS / 1000))}</em>}
      </div>

      {/* Another tab is playing this duel. This one hides it and says where it
          is: reading the problem here would be the same as reading it on any
          other site, and the time is charged the same way. */}
      {guard.elsewhere && (
        <div className="challenge-backdrop" role="alertdialog" aria-modal="true">
          <div className="challenge-card">
            <p className="eyebrow stray-title">⚠ {t.elsewhereTitle}</p>
            <p className="stray-body">{t.elsewhereBody(guard.usedSeconds, Math.round(AWAY_GRACE_MS / 1000))}</p>
            <div className="match-actions">
              <button className="primary" onClick={guard.takeOver}>{t.elsewhereGo}</button>
            </div>
          </div>
        </div>
      )}

      {/* Back inside the grace period. Nothing has happened yet — this is the
          warning that says what nearly did. */}
      {guard.lastStray !== null && !guard.away && !guard.elsewhere && (
        <div className="challenge-backdrop" role="alertdialog" aria-modal="true">
          <div className="challenge-card">
            <p className="eyebrow stray-title">⚠ {t.strayTitle}</p>
            <p className="stray-body">
              {t.strayBody(guard.lastStray, guard.strays, Math.round(AWAY_GRACE_MS / 1000), guard.usedSeconds)}
            </p>
            <div className="match-actions">
              <button className="primary" onClick={guard.clearStray}>{t.strayOk}</button>
            </div>
          </div>
        </div>
      )}

      <div className="duel-layout">
        <section className="arena">
          <div className="duel-steps">
            {duel.rounds_detail.map((r) => {
              const mine = r.claimed_by_seat === duel.my_seat;
              const theirs = r.claimed_by_seat !== null && !mine;
              const open = unlocked(r);
              const state = mine ? "mine" : theirs ? "theirs" : open ? "open" : "locked";
              const p = problemFor(r.problem_key);
              return (
                <button
                  key={r.round}
                  className={`step ${state}`}
                  disabled={!open}
                  aria-disabled={!open}
                  title={open ? undefined : t.locked}
                  onClick={() => { if (open) setPicked(r.round); }}
                >
                  {/* A locked step says its number and what it is worth and
                      nothing else — the difficulty is a fact about a problem
                      that has not been handed out yet. */}
                  <span className="step-top">
                    <b className="step-n">{String(r.round + 1).padStart(2, "0")}</b>
                    {open
                      ? <span className={`step-diff ${p?.difficulty || ""}`}>{t.diff[p?.difficulty || ""] || (p?.difficulty || "").toUpperCase()}</span>
                      : <span className="step-lock" aria-hidden><svg viewBox="0 0 24 24"><path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3" /></svg></span>}
                    <span className="step-pts mono">{r.points} {t.points}</span>
                  </span>
                  {/* Both players on every round, not just whoever got there
                      first. Knowing the opponent has already taken round two
                      is what decides whether you keep pushing on it or move. */}
                  <span className="step-who">
                    <i className={mine ? "won" : "pending"} title={t.you}>
                      {mine ? "✓" : "●"} {t.you}
                    </i>
                    <i className={theirs ? "won" : "pending"} title={them?.is_bot ? t.bot : nameOf(them)}>
                      {theirs ? "✓" : "●"} {them?.is_bot ? t.bot : nameOf(them)}
                    </i>
                  </span>
                  <span className="claim">
                    {mine ? t.youSolved : theirs ? t.opponentSolved : open ? t.open : t.locked}
                  </span>
                </button>
              );
            })}
          </div>

          {problem ? (
            /* Statement on one side, the editor and its console on the other.
               Stacked, the two halves of the same task were a scroll apart —
               and reading a bound while checking your loop against it is most
               of what solving one of these actually is. */
            <div className="duel-work">
              {/* The opponent is a person against the clock, so the statement
                  cannot be copied out (no-copy.ts); the sample can. */}
              <div className="duel-problem" {...DUEL_NO_COPY}>
              <span className="tag">{problem.id} · {t.diff[problem.difficulty] || problem.difficulty.toUpperCase()} · <span style={{ color: ratingColor(problem.rating) }}>{problem.rating}</span></span>
              <h2>{lang === "uz" ? problem.uz : problem.en}</h2>
              {statement.status === "loading" ? (
                <p className="muted">{tr(lang,"algoYolApp.yuklanmoqda")}</p>
              ) : statement.status === "failed" ? (
                <p className="muted">
                  {lang === "uz" ? "Masala shartini yuklab bo‘lmadi." : "The statement did not load."}{" "}
                  <button className="secondary" onClick={statement.retry}>{lang === "uz" ? "Qayta yuklash" : "Try again"}</button>
                </p>
              ) : (
                <>
                  <p><MathText text={(lang === "uz" ? prose?.statementUz : prose?.statementEn) || ""} /></p>
                  <p><b>{tr(lang,"algoYolApp.kirish")}:</b> <MathText text={(lang === "uz" ? prose?.inputUz : prose?.inputEn) || ""} /></p>
                  <p><b>{tr(lang,"algoYolApp.chiqish")}:</b> <MathText text={(lang === "uz" ? prose?.outputUz : prose?.outputEn) || ""} /></p>
                  {/* The Uzbek list first, as the problem page does. This used
                      to print the single `constraints` string, which is the
                      English one, into an otherwise Uzbek statement. */}
                  {(() => {
                    const bounds = (lang === "uz" ? prose?.constraintListUz : undefined) || prose?.constraintList
                      || (prose?.constraints ? [prose.constraints] : []);
                    return bounds.length > 0 && (
                      <p className="muted">{bounds.map((b, i) => (
                        <span key={i}>{i > 0 && "; "}<MathText text={b} /></span>
                      ))}</p>
                    );
                  })()}
                  {prose?.samples?.[0] && (
                    <pre className="sample" style={COPYABLE}>{prose.samples[0].input}{"\n"}{prose.samples[0].output}</pre>
                  )}
                </>
              )}
              </div>

              {/* Keyed by round only: a new problem gets a clean editor because
                  React remounts it. The language is NOT in the key — it used
                  to be, and switching main.py → main.cpp → main.py remounted
                  the editor and threw the Python code away. */}
              <RoundEditor
                key={roundId}
                lang={lang} duelId={duel.id} round={roundId} codeLang={codeLang}
                onCodeLang={setCodeLang} refresh={refresh}
                sampleIn={prose?.samples?.[0]?.input || ""}
                sampleOut={prose?.samples?.[0]?.output || ""}
                locked={(round?.claimed_by_seat ?? null) !== null || remaining <= 0}
              />
            </div>
          ) : (
            <p className="muted">{problemMissing || !round ? t.noProblem : tr(lang,"algoYolApp.yuklanmoqda")}</p>
          )}
        </section>

        <aside className="side-stack">
          <div className="duel-card">
            <h3>{tr(lang,"duelArena.jonli_tasma")}</h3>
            {[...duel.opponent_activity.map((a) => ({ ...a, mine: false })),
              ...duel.my_submissions.map((a) => ({ ...a, mine: true }))]
              .sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
              .slice(0, 12)
              .map((a, i) => (
                <div className="status-line" key={`${a.created_at}-${i}`}>
                  <span className="feed-time">#{a.round + 1}</span>{" "}
                  {a.mine ? t.you : nameOf(them)} ·{" "}
                  <b style={{ color: a.verdict === "ACCEPTED" ? "var(--green)" : "var(--orange)" }}>{verdictLabel(a.verdict, lang)}</b>
                </div>
              ))}
            {!duel.opponent_activity.length && !duel.my_submissions.length && (
              <p className="muted" style={{ fontSize: 13 }}>—</p>
            )}
          </div>
          {duel.mode !== "bot" && !over && (
            <EndOfferCard lang={lang} duel={duel} myScore={me?.score ?? 0} theirScore={them?.score ?? 0} refresh={refresh} />
          )}
          <div className="duel-card">
            <button className="secondary" onClick={async () => { await forfeitDuel(duel.id); await refresh(); }}>
              {t.forfeit}
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}

/* Ending a duel by agreement (060), like a draw offer in chess: one player
 * offers, the other accepts or declines. Accepted, the duel finishes on the
 * score as it stands — so the card says what accepting would mean before
 * anyone presses it. A declined offer locks its author out for two minutes,
 * shown as a countdown. Only between two people: the bot has no say. */
function EndOfferCard({ lang, duel, myScore, theirScore, refresh }: {
  lang: Lang; duel: ActiveDuel; myScore: number; theirScore: number; refresh: (known?: DuelState) => Promise<void>;
}) {
  const t = T[lang];
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const blockedUntil = duel.end_blocked_until ? Date.parse(duel.end_blocked_until) : 0;
  const wait = Math.max(0, Math.ceil((blockedUntil - now) / 1000));
  useEffect(() => {
    if (wait <= 0) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [wait]);
  // 060 not applied: the state has no such fields and the card stays away.
  if (duel.end_offer === undefined) return null;
  const offer = duel.end_offer;
  const send = async (act: "offer" | "accept" | "decline" | "cancel") => {
    if (busy) return;
    setBusy(true);
    try {
      const r = await endOffer(duel.id, act);
      await refresh(r && "state" in r && r.state ? r.state : undefined);
    } finally {
      setBusy(false);
      setNow(Date.now());
    }
  };
  if (offer && offer.seat !== duel.my_seat) {
    return (
      <div className="duel-card end-offer incoming" role="alert">
        <b>{t.endIncoming}</b>
        <p className="muted">{t.endIf(myScore, theirScore)}</p>
        <div className="end-offer-actions">
          <button className="primary" disabled={busy} onClick={() => void send("accept")}>{t.endAccept}</button>
          <button className="secondary" disabled={busy} onClick={() => void send("decline")}>{t.endDecline}</button>
        </div>
      </div>
    );
  }
  if (offer) {
    return (
      <div className="duel-card end-offer">
        <p className="muted">{t.endOffered}</p>
        <button className="secondary" disabled={busy} onClick={() => void send("cancel")}>{t.endCancel}</button>
      </div>
    );
  }
  return (
    <div className="duel-card end-offer">
      <button className="secondary" disabled={busy || wait > 0} onClick={() => void send("offer")}>{t.endOffer}</button>
      <p className="muted">{wait > 0 ? t.endCooldown(wait) : t.endHint}</p>
    </div>
  );
}

/* One round's workspace: the editor, and a console that runs what is in it.
 *
 * Why a compiler lives inside a duel at all. The rule the site now enforces is
 * that a duel is written here and nowhere else — no VS Code on the other
 * monitor, no online compiler in the next tab. That rule is only fair if this
 * page can do the thing people open those for: run the code against an input
 * you typed and see what came out. Take that away and "stay in the tab" stops
 * being an anti-cheat measure and becomes an obstacle to solving the problem.
 *
 * Running is deliberately NOT judging. It reaches /api/judge in `run` mode,
 * which has no expected output and no access to the hidden tests, so no amount
 * of running tells anyone what the tests contain. The verdict still only comes
 * from submitting.
 *
 * Its own component so that moving to the next problem is a remount — the
 * alternative is an effect that watches the round and resets the code, the
 * verdict, the console and the pending flag, which is four chances to leave one
 * of them stale.
 */
function RoundEditor({
  lang, duelId, round, codeLang, onCodeLang, refresh, locked, sampleIn, sampleOut,
}: {
  lang: Lang; duelId: string; round: number; codeLang: CodeLang;
  onCodeLang: (next: CodeLang) => void; refresh: (known?: DuelState) => Promise<void>; locked: boolean;
  sampleIn: string; sampleOut: string;
}) {
  const t = T[lang];
  /* One buffer per language, like two files in an editor: switching tabs
     shows the other file, it does not clear this one. Each buffer is also a
     draft keyed by duel and round, so a refresh mid-duel keeps the code. */
  const draftKey = `duel:${duelId}:${round}`;
  const [codes, setCodes] = useState<Record<CodeLang, string>>(() => ({
    cpp20: readDraft(draftKey, "cpp20") ?? STARTER.cpp20,
    python3: readDraft(draftKey, "python3") ?? STARTER.python3,
  }));
  const code = codes[codeLang];
  const setCode = (next: string) => {
    setCodes((prev) => ({ ...prev, [codeLang]: next }));
    writeDraft(draftKey, codeLang, next, STARTER[codeLang]);
  };
  const [verdict, setVerdict] = useState("");
  /* The compiler's own message for a submission that did not compile. The
     verdict line alone said "Compilation error" and nothing else, so a missing
     '>' three lines down read as "using ll = long long is not supported". */
  const [compileMsg, setCompileMsg] = useState("");
  const [sending, setSending] = useState(false);

  // The sample is already on screen above; starting the input box with it
  // means the first run is one keystroke away instead of a copy job.
  const [stdin, setStdin] = useState(withNewline(sampleIn));
  const [out, setOut] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);

  const run = async () => {
    if (running || sending) return;
    setRunning(true);
    setOut(null);
    try {
      const response = await judgeFetch({ mode: "run", language: codeLang, sourceCode: code, stdin });
      const data = await response.json().catch(() => ({}));
      const refusal = judgeRefusal(response.status, lang);
      setOut(refusal ? { stdout: "", stderr: refusal, status: "", runtimeMs: 0, memoryKb: 0 } : response.ok
        ? {
            stdout: String(data.stdout || ""), stderr: String(data.stderr || ""),
            status: String(data.status || ""), runtimeMs: Number(data.runtimeMs) || 0,
            memoryKb: Number(data.memoryKb) || 0,
          }
        : { stdout: "", stderr: String(data.error || "…"), status: "", runtimeMs: 0, memoryKb: 0 });
    } catch {
      setOut({ stdout: "", stderr: "network", status: "", runtimeMs: 0, memoryKb: 0 });
    } finally {
      setRunning(false);
    }
  };

  const send = async () => {
    if (sending) return;
    setSending(true);
    setVerdict(t.judging);
    setCompileMsg("");
    const outcome = await submitToDuel(duelId, round, codeLang, code);
    setSending(false);
    if (!outcome || !("verdict" in outcome) || !outcome.verdict) {
      setVerdict(outcome && "error" in outcome && outcome.error === "left_tab" ? `⚠ ${t.ruleShort}`
        : outcome && "error" in outcome && outcome.error ? String(outcome.error) : "network");
      await refresh();
      return;
    }
    setCompileMsg(outcome.verdict === "COMPILATION_ERROR" ? String(outcome.details || "").slice(0, 4000) : "");
    setVerdict(
      outcome.verdict === "ACCEPTED"
        ? `✅ ${verdictLabel(outcome.verdict, lang)} · ${outcome.passed}/${outcome.total}`
        : `❌ ${verdictLabel(outcome.verdict, lang)}${outcome.test ? ` · ${t.test} ${outcome.test}` : ""}`,
    );
    // The submit's answer already holds the state after it, next round
    // included; asking again was a second round trip before the next problem.
    await refresh(outcome.state);
  };

  // Only meaningful when the input actually IS the sample — comparing your
  // output against the sample's while feeding the program something else would
  // report a mismatch that is not one.
  const onSample = normalise(stdin) === normalise(sampleIn);
  const agrees = out && !out.stderr && sampleOut && onSample
    ? normalise(out.stdout) === normalise(sampleOut)
    : null;

  return (
    <div className="duel-code">
      <CodeEditor
        code={code} setCode={setCode}
        lang={codeLang} setLang={(next) => onCodeLang(next as CodeLang)}
        onSubmit={send} submitLabel={t.submit} busy={sending || locked}
        onRun={run} runLabel={`${t.run} ▶`} runBusy={running}
        verdict={verdict || (out ? `${out.status} · ${out.runtimeMs} ms · ${out.memoryKb} KB` : "")}
        // The same height the compiler page gives it. A duel is where you most
        // need to see the whole solution at once, so it should not be the one
        // screen that shows the least of it.
        minHeight={420}
      />

      <div className="duel-console">
        <div className="dc-pane">
          <div className="dc-head">
            <h4>{t.stdin}</h4>
            {sampleIn && !onSample && (
              <button className="dc-mini" onClick={() => setStdin(withNewline(sampleIn))}>{t.useSample}</button>
            )}
          </div>
          <textarea
            aria-label={t.stdin} value={stdin} spellCheck={false}
            onChange={(e) => setStdin(e.target.value)}
          />
        </div>

        <div className="dc-pane">
          <div className="dc-head">
            <h4>{t.stdout}</h4>
            {agrees !== null && (
              <span className={`dc-verdict ${agrees ? "ok" : "bad"}`}>
                {agrees ? `✓ ${t.matches}` : `≠ ${t.differs}`}
              </span>
            )}
          </div>
          <pre className={out?.stdout ? "" : "muted"}>{running ? t.running : out?.stdout || t.noRun}</pre>
        </div>

        {sampleOut && (
          <div className="dc-pane">
            <div className="dc-head"><h4>{t.expected}</h4></div>
            <pre>{sampleOut}</pre>
          </div>
        )}

        {compileMsg && (
          <div className="dc-pane dc-err">
            <div className="dc-head"><h4>{t.compileError}</h4></div>
            <pre>{compileMsg}</pre>
          </div>
        )}

        {out?.stderr && (
          <div className="dc-pane dc-err">
            <div className="dc-head"><h4>{t.stderr}</h4></div>
            <pre>{out.stderr}</pre>
          </div>
        )}
      </div>

      <p className="dc-note muted">{t.runNote} <span className="dc-keys">{t.shortcuts}</span></p>
    </div>
  );
}

type RunResult = { stdout: string; stderr: string; status: string; runtimeMs: number; memoryKb: number };

/* Trailing spaces and a missing final newline are not wrong answers, and the
   judge does not treat them as such either — so the "matches the sample" hint
   must not call them one, or it teaches a rule the judge does not have. */
const normalise = (text: string) =>
  text
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/, ""))
    .join("\n")
    .replace(/\n+$/, "");

/** stdin a program can read: the sample as it is shown, plus the newline a
 *  terminal would have added when you pressed enter. */
const withNewline = (text: string) => (text ? `${text.replace(/\n+$/, "")}\n` : "");

/* ------------------------------------------------------------------- result */
function ResultScreen({
  lang, result, onRematch, onExit, note,
}: { lang: Lang; result: DuelResult; onRematch: () => void; onExit: () => void; note?: string }) {
  const t = T[lang];
  const me = result.players.find((p) => p.seat === result.my_seat);
  const them = result.players.find((p) => p.seat !== result.my_seat);
  const rated = (me?.rating_after ?? null) !== null && (me?.delta ?? 0) !== 0;
  /* The server reports the outcome by comparing winner_id with the viewer, and
     the bot has no account — so a loss to the bot arrives with winner_id null,
     which is exactly how a genuine draw arrives. It rendered as "Draw" above a
     100:500 scoreline and a -20 rating change. The scores say it without any
     ambiguity, in every mode, so they decide the heading. */
  const myScore = me?.score ?? 0, theirScore = them?.score ?? 0;
  const outcome = myScore > theirScore ? "win" : myScore < theirScore ? "loss" : "draw";

  return (
    <div className="duel-result panel">
      <p className="eyebrow" style={{ color: "var(--dim)" }}>{result.mode === "bot" ? t.modeBot : result.mode === "friend" ? t.modeFriend : t.modeHuman}</p>
      <h2>{outcome === "win" ? t.won : outcome === "loss" ? t.lost : t.draw}</h2>
      <div className="result-score">{myScore} : {theirScore}</div>
      {note && <p className="notice notice-error result-why">{note}</p>}
      <p className="muted">
        {t.you} {t.vs} {them?.is_bot ? <BotName /> : nameOf(them)} · <span style={tierColor(them?.rating)}>{them?.rating ?? "—"}</span> Elo
      </p>

      <div className="duel-stats">
        <div><b>{me?.score ?? 0}</b><small>{t.you}</small></div>
        <div><b>{them?.score ?? 0}</b><small>{them?.is_bot ? t.bot : nameOf(them)}</small></div>
        <div>
          <b style={{ color: (me?.delta ?? 0) >= 0 ? "var(--green)" : "var(--orange)" }}>
            {rated ? `${(me?.delta ?? 0) > 0 ? "+" : ""}${me?.delta ?? 0}` : "—"}
          </b>
          <small>{t.ratingChange}</small>
        </div>
      </div>
      {!rated && <p className="muted">{t.unrated}</p>}

      <div className="match-actions">
        <button className="primary" onClick={onRematch}>{t.rematch}</button>
        <button className="secondary" onClick={onExit}>{t.leave}</button>
      </div>
    </div>
  );
}
