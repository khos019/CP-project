"use client";

// Coins, activity tracking and the streak ladder.
//
// Coins buy real-money items, so the account copy is authoritative: the server
// awards milestones and settles purchases. The localStorage path below is a
// display fallback for signed-out/unmigrated use only — it is clearly marked
// as unofficial in the UI, because anything the browser can compute the user
// can also edit.

import { readScoped, writeScoped, readStoredUserId, supabaseConfig, ensureFreshToken } from "./session";

export type ShopItem = {
  slug: string; nameUz: string; nameEn: string; descriptionUz: string; descriptionEn: string;
  costCoins: number; telegramStars: number | null; art: string;
};
export type Order = { id: string; slug: string; status: string; costCoins: number; createdAt: string };
/** An order as staff see it: the buyer and the handle the gift is sent to. */
export type StaffOrder = Order & { userId: string; username: string; displayName: string; telegram: string };
export type DayActivity = { day: string; activeSeconds: number; duels: number; topics: number };

// Mirrors coin_rules in migration 013. 1+2+3+4+5 = 15 = one 15-star gift.
export const COIN_RULES = [
  { days: 3, coins: 1 },
  { days: 5, coins: 2 },
  { days: 7, coins: 3 },
  { days: 8, coins: 4 },
  { days: 10, coins: 5 },
] as const;
export const DAY_SECONDS_REQUIRED = 40 * 60;
export const DAY_DUELS_REQUIRED = 1;
// A finished topic is a roadmap unit crossing into done: quiz >= 70% and the
// problem accepted. Reported once, at the transition — see saveUnit().
export const DAY_TOPICS_REQUIRED = 1;
export const TOTAL_LADDER_COINS = COIN_RULES.reduce((n, r) => n + r.coins, 0); // 15
// The ladder starts over after its last rung (migration 089): day 13 pays like
// day 3, day 20 like day 10, and so on, each once per run.
export const LADDER_CYCLE = COIN_RULES[COIN_RULES.length - 1].days; // 10

const ACT_KEY = "algoyol-activity";
const CLAIM_KEY = "algoyol-coin-claims";
const DUEL_KEY = "algoyol-counted-duels";
const today = () => new Date().toISOString().slice(0, 10);
/* Every account call goes out with a token that is still valid. These used to
   read the stored token as-is, so a heartbeat or a finished topic sent after a
   laptop slept through the token's hour was refused with a 401 — and, being
   fire-and-forget, simply lost: the browser showed the minutes, the server
   never had them, and the streak broke on a day the learner had done it all. */
const rest = async (path: string) => {
  const { url, key } = supabaseConfig();
  if (!url || !key) return null;
  const auth = await ensureFreshToken();
  if (!auth) return null;
  return { url: `${url}/rest/v1/${path}`, headers: { apikey: key, Authorization: `Bearer ${auth}`, "content-type": "application/json" } };
};

// ---------------------------------------------------------------- local copy
export function readActivity(): Record<string, DayActivity> {
  try { return JSON.parse(readScoped(ACT_KEY) || "{}"); } catch { return {}; }
}
function writeActivity(all: Record<string, DayActivity>) {
  try { writeScoped(ACT_KEY, JSON.stringify(all)); } catch {}
}

/* The heartbeat may bank five minutes at a time — a call claiming more than
   that is a bug or a forged one, and the server clamps it identically. A duel
   is the one credit that legitimately arrives in a single lump, so it says so
   with `cap`; nothing else may. */
const HEARTBEAT_CAP = 300;
export const DUEL_CAP = 4 * 3600;

/** Add watched time (and optionally finished duels/topics) to today. */
export function addLocalActivity(seconds: number, duels = 0, topics = 0, cap = HEARTBEAT_CAP) {
  const all = readActivity();
  const day = today();
  // `topics` postdates the first activity log, so days written before it
  // exists come back without the field.
  const cur = all[day] || { day, activeSeconds: 0, duels: 0, topics: 0 };
  cur.activeSeconds = Math.min(cur.activeSeconds + Math.max(0, Math.min(seconds, cap)), 86400);
  cur.duels += Math.max(0, duels);
  cur.topics = (cur.topics || 0) + Math.max(0, topics);
  all[day] = cur;
  writeActivity(all);
}

/* Seconds the visible-tab heartbeat has banked since this page loaded. A duel
   runs inside that same clock, so crediting its full length on top would pay
   an attentive player twice for the same minutes; the arena reads this before
   and after, and asks only for the difference. */
let heartbeatSeconds = 0;
export function heartbeatMark(): number { return heartbeatSeconds; }

/** One minute of visible time, on both copies. Every ten minutes the recent
    days are also reconciled, so anything a failed request dropped is put back. */
export function recordHeartbeat(seconds: number) {
  heartbeatSeconds += seconds;
  addLocalActivity(seconds);
  void pushActivity(seconds);
  if (heartbeatSeconds % 600 < seconds) void syncActivity();
}

/** Report one roadmap topic finished today, on both copies. */
export function recordTopicDone() {
  addLocalActivity(0, 0, 1);
  void pushActivity(0, 0, 1).then(announceActivity);
}

/** Tell the header (and anything else showing the streak) to read it again. */
function announceActivity() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("algoyol-activity"));
}

/* One duel counts once, and it counts for its LENGTH: half an hour spent in
   the arena is half an hour spent on the site, whatever the tab was doing.
   The duel's own id is what makes the report idempotent — the result screen
   can be reached again by a reload — and only today's ids are kept.
   `seconds` is what the arena has left over after the heartbeat's share. */
export function recordDuelDone(duelId: string, seconds = 0) {
  let seen: { day: string; ids: string[] } = { day: today(), ids: [] };
  try {
    const raw = JSON.parse(readScoped(DUEL_KEY) || "null");
    if (raw && raw.day === today() && Array.isArray(raw.ids)) seen = raw;
  } catch {}
  if (seen.ids.includes(duelId)) return;
  seen.ids.push(duelId);
  try { writeScoped(DUEL_KEY, JSON.stringify(seen)); } catch {}
  const credit = Math.max(0, Math.round(seconds));
  addLocalActivity(credit, 1, 0, DUEL_CAP);
  void pushDuelActivity(duelId, credit);
}

/* The account copy of the same credit. record_duel_activity() is idempotent on
   (user, duel) server-side, which the localStorage guard above cannot be — it
   is per-device — and it caps the credit at the duel's real length, which a
   browser cannot be trusted to do either.
   The fallback runs on one condition only: PostgREST saying that function does
   not exist, which is migration 029 not having been applied yet. A network
   failure is NOT a reason to fall back — the call may well have landed, and
   record_activity() has no idempotency to save us from paying twice. */
async function pushDuelActivity(duelId: string, seconds: number): Promise<void> {
  const r = await rest("rpc/record_duel_activity");
  if (!r) return;                                   // signed out: local copy only
  try {
    const res = await fetch(r.url, {
      method: "POST", headers: r.headers,
      body: JSON.stringify({ p_match: duelId, p_seconds: seconds }),
    });
    if (res.ok || res.status !== 404) { announceActivity(); return; }
  } catch { return; }

  await pushActivity(0, 1, 0);
  for (let left = seconds; left > 0; left -= HEARTBEAT_CAP)
    await pushActivity(Math.min(left, HEARTBEAT_CAP));
}

/** Consecutive qualifying days ending today or yesterday — mirrors the SQL. */
export function localStreak(all = readActivity()): number {
  const qualifies = (d: string) => {
    const a = all[d];
    return !!a && a.activeSeconds >= DAY_SECONDS_REQUIRED && a.duels >= DAY_DUELS_REQUIRED
      && (a.topics || 0) >= DAY_TOPICS_REQUIRED;
  };
  const shift = (d: string, n: number) => {
    const t = new Date(d + "T00:00:00Z");
    t.setUTCDate(t.getUTCDate() + n);
    return t.toISOString().slice(0, 10);
  };
  let cursor = qualifies(today()) ? today() : qualifies(shift(today(), -1)) ? shift(today(), -1) : null;
  if (!cursor) return 0;
  let streak = 0;
  while (qualifies(cursor)) { streak++; cursor = shift(cursor, -1); }
  return streak;
}

/** Where this streak stands on the current round of the ladder: 1..LADDER_CYCLE, 0 for none. */
export function ladderDay(streak: number): number {
  return streak <= 0 ? 0 : ((streak - 1) % LADDER_CYCLE) + 1;
}

/** Coins the current round of the ladder has unlocked at this streak length. */
export function coinsForStreak(streak: number): number {
  const day = ladderDay(streak);
  return COIN_RULES.filter(r => r.days <= day).reduce((n, r) => n + r.coins, 0);
}

/** The next rung, with `days` counted from the start of the run. */
export function nextMilestone(streak: number): { days: number; coins: number } {
  const day = ladderDay(streak);
  const base = streak - day;
  const rule = COIN_RULES.find(r => r.days > day);
  return rule
    ? { days: base + rule.days, coins: rule.coins }
    : { days: base + LADDER_CYCLE + COIN_RULES[0].days, coins: COIN_RULES[0].coins };
}

/** Every rung this run has reached, as absolute days — 3, 5, ..., 10, 13, 15, ... */
function reachedMilestones(streak: number): { days: number; coins: number }[] {
  const out: { days: number; coins: number }[] = [];
  for (let base = 0; base < streak; base += LADDER_CYCLE)
    for (const r of COIN_RULES) if (base + r.days <= streak) out.push({ days: base + r.days, coins: r.coins });
  return out;
}

function localClaims(): string[] {
  try { return JSON.parse(readScoped(CLAIM_KEY) || "[]"); } catch { return []; }
}

/** First day of the current run — milestones pay once per run, not per account. */
export function localStreakStart(): string | null {
  const streak = localStreak();
  if (!streak) return null;
  const all = readActivity();
  const days = Object.keys(all).filter(d =>
    all[d].activeSeconds >= DAY_SECONDS_REQUIRED
    && all[d].duels >= DAY_DUELS_REQUIRED
    && (all[d].topics || 0) >= DAY_TOPICS_REQUIRED).sort();
  const last = days[days.length - 1];
  const t = new Date(last + "T00:00:00Z");
  t.setUTCDate(t.getUTCDate() - (streak - 1));
  return t.toISOString().slice(0, 10);
}
export function localBalance(): number {
  const claimed = localClaims();
  const earned = claimed.reduce((n, key) => {
    const days = Number(key.split(":").pop());
    return n + (COIN_RULES.find(r => r.days === ladderDay(days))?.coins || 0);
  }, 0);
  let spent = 0;
  try { spent = JSON.parse(readScoped("algoyol-coin-spent") || "0") || 0; } catch {}
  return earned - spent;
}
/** Records milestones reached locally; returns coins newly granted. */
export function claimLocal(): number {
  const streak = localStreak();
  const start = localStreakStart();
  if (!start) return 0;
  const claimed = localClaims();
  const fresh = reachedMilestones(streak).filter(r => !claimed.includes(`${start}:${r.days}`));
  if (!fresh.length) return 0;
  writeScoped(CLAIM_KEY, JSON.stringify([...claimed, ...fresh.map(r => `${start}:${r.days}`)]));
  return fresh.reduce((n, r) => n + r.coins, 0);
}

// ---------------------------------------------------------------- server copy
/* Why the account copy is unavailable. This used to collapse into a single
   null, and the shop reported every one of these causes as "migration 013 has
   not run" — including an expired session, which is what learners actually
   hit. Each cause now names itself so the banner can tell the truth. */
export type CoinServer =
  | { state: "online"; balance: number }
  | { state: "signed-out" }   // no token, or one the server rejected
  | { state: "not-migrated" } // the RPC is missing: 013 really has not run
  | { state: "offline" };     // network, or a server-side failure

export async function fetchBalance(): Promise<CoinServer> {
  const r = await rest("rpc/coin_balance");
  if (!r) return { state: "signed-out" };
  try {
    const res = await fetch(r.url, { method: "POST", headers: r.headers, body: "{}" });
    if (res.status === 401 || res.status === 403) return { state: "signed-out" };
    // PostgREST answers 404/PGRST202 when the function is not in the schema.
    if (res.status === 404) return { state: "not-migrated" };
    if (!res.ok) return { state: "offline" };
    const value = await res.json();
    return typeof value === "number" ? { state: "online", balance: value } : { state: "offline" };
  } catch { return { state: "offline" }; }
}

export async function fetchStreak(): Promise<number | null> {
  const r = await rest("rpc/qualifying_streak");
  if (!r) return null;
  try {
    const res = await fetch(r.url, { method: "POST", headers: r.headers, body: "{}" });
    if (!res.ok) return null;
    const value = await res.json();
    return typeof value === "number" ? value : null;
  } catch { return null; }
}

/* The browser's record of the last week, handed to the server to lift any day
   that fell short of it (migration 094). The server only ever raises a day,
   only for days the account was seen on, and within the heartbeat's own
   ceilings — so this repairs lost requests without granting anything new.
   Before 094 is applied the RPC is missing and this quietly does nothing. */
let syncFlight: Promise<boolean> | null = null;
export function syncActivity(): Promise<boolean> {
  if (!syncFlight) syncFlight = runSync().finally(() => { syncFlight = null; });
  return syncFlight;
}
async function runSync(): Promise<boolean> {
  const all = readActivity();
  const cutoff = new Date(Date.now() - 7 * 86400_000).toISOString().slice(0, 10);
  const days = Object.values(all)
    .filter(a => a && a.day >= cutoff && (a.activeSeconds > 0 || a.duels > 0 || (a.topics || 0) > 0))
    .map(a => ({ day: a.day, seconds: a.activeSeconds, duels: a.duels, topics: a.topics || 0 }));
  if (!days.length) return false;
  const r = await rest("rpc/sync_activity");
  if (!r) return false;
  try {
    const res = await fetch(r.url, { method: "POST", headers: r.headers, body: JSON.stringify({ p_days: days }) });
    if (res.ok) announceActivity();
    return res.ok;
  } catch { return false; }
}

/** Today as the server will judge it, plus the streak — null before migration 094. */
export type ServerToday = { day: string; activeSeconds: number; duels: number; topics: number; streak: number };
export async function fetchToday(): Promise<ServerToday | null> {
  const r = await rest("rpc/my_activity_today");
  if (!r) return null;
  try {
    const res = await fetch(r.url, { method: "POST", headers: r.headers, body: "{}" });
    if (!res.ok) return null;
    const v = await res.json() as Record<string, unknown>;
    if (!v || typeof v.day !== "string") return null;
    return {
      day: v.day, activeSeconds: Number(v.active_seconds) || 0, duels: Number(v.duels) || 0,
      topics: Number(v.topics) || 0, streak: Number(v.streak) || 0,
    };
  } catch { return null; }
}

export async function pushActivity(seconds: number, duels = 0, topics = 0): Promise<boolean> {
  const r = await rest("rpc/record_activity");
  if (!r) return false;
  try {
    const res = await fetch(r.url, { method: "POST", headers: r.headers, body: JSON.stringify({ p_seconds: seconds, p_duels: duels, p_topics: topics }) });
    return res.ok;
  } catch { return false; }
}

export async function claimServer(): Promise<number | null> {
  const r = await rest("rpc/claim_streak_coins");
  if (!r) return null;
  try {
    const res = await fetch(r.url, { method: "POST", headers: r.headers, body: "{}" });
    if (!res.ok) return null;
    const value = await res.json();
    return typeof value === "number" ? value : null;
  } catch { return null; }
}

export async function fetchShopItems(): Promise<ShopItem[] | null> {
  const { url, key } = supabaseConfig();
  if (!url || !key) return null;
  try {
    const res = await fetch(`${url}/rest/v1/shop_items?select=slug,name_uz,name_en,description_uz,description_en,cost_coins,telegram_stars,art&active=eq.true&order=sort_order`, { headers: { apikey: key } });
    if (!res.ok) return null;
    const rows = await res.json();
    if (!Array.isArray(rows)) return null;
    return rows.map((r: Record<string, unknown>) => ({
      slug: String(r.slug), nameUz: String(r.name_uz), nameEn: String(r.name_en),
      descriptionUz: String(r.description_uz || ""), descriptionEn: String(r.description_en || ""),
      costCoins: Number(r.cost_coins), telegramStars: r.telegram_stars == null ? null : Number(r.telegram_stars),
      art: String(r.art || "gift"),
    }));
  } catch { return null; }
}

export async function purchase(slug: string, telegram: string): Promise<{ ok: boolean; error?: string }> {
  const r = await rest("rpc/purchase_item");
  if (!r) return { ok: false, error: "offline" };
  try {
    const res = await fetch(r.url, { method: "POST", headers: r.headers, body: JSON.stringify({ p_slug: slug, p_telegram: telegram }) });
    if (res.ok) return { ok: true };
    const body = await res.json().catch(() => ({}));
    const message = String((body as { message?: string }).message || "");
    if (message.includes("insufficient_coins")) return { ok: false, error: "insufficient" };
    if (message.includes("telegram_required")) return { ok: false, error: "telegram" };
    if (message.includes("not_authenticated")) return { ok: false, error: "auth" };
    return { ok: false, error: "failed" };
  } catch { return { ok: false, error: "offline" }; }
}

/* Staff may read every order (the "staff orders" policy in migration 013), so
   "your orders" has to say whose it wants — without the filter an owner's own
   list quietly fills up with everyone else's purchases. */
export async function fetchOrders(): Promise<Order[] | null> {
  const me = readStoredUserId();
  if (!me) return null;
  const r = await rest(`shop_orders?select=id,cost_coins,status,created_at,shop_items(slug)&user_id=eq.${me}&order=created_at.desc`);
  if (!r) return null;
  try {
    const res = await fetch(r.url, { headers: r.headers });
    if (!res.ok) return null;
    const rows = await res.json();
    if (!Array.isArray(rows)) return null;
    return rows.map((o: Record<string, unknown>) => ({
      id: String(o.id), costCoins: Number(o.cost_coins), status: String(o.status),
      createdAt: String(o.created_at), slug: String((o.shop_items as { slug?: string } | null)?.slug || ""),
    }));
  } catch { return null; }
}

/* The queue staff work from. Pending first, because that is the whole job:
   everything below the first fulfilled row is history. */
export async function fetchAllOrders(limit = 100): Promise<StaffOrder[] | null> {
  const r = await rest(`shop_orders?select=id,user_id,cost_coins,status,created_at,telegram_username,shop_items(slug),profiles!shop_orders_user_id_fkey(username,display_name)&order=created_at.desc&limit=${limit}`);
  if (!r) return null;
  try {
    const res = await fetch(r.url, { headers: r.headers });
    if (!res.ok) return null;
    const rows = await res.json();
    if (!Array.isArray(rows)) return null;
    const orders = rows.map((o: Record<string, unknown>) => {
      const who = o.profiles as { username?: string; display_name?: string } | null;
      return {
        id: String(o.id), userId: String(o.user_id), costCoins: Number(o.cost_coins), status: String(o.status),
        createdAt: String(o.created_at), slug: String((o.shop_items as { slug?: string } | null)?.slug || ""),
        username: String(who?.username || ""), displayName: String(who?.display_name || ""),
        telegram: String(o.telegram_username || ""),
      };
    });
    return orders.sort((a, b) => Number(b.status === "pending") - Number(a.status === "pending"));
  } catch { return null; }
}

/** Mark an order delivered. The role check lives in the function, not here. */
export async function fulfilOrder(id: string, note?: string): Promise<boolean> {
  const r = await rest("rpc/fulfil_order");
  if (!r) return false;
  try {
    const res = await fetch(r.url, { method: "POST", headers: r.headers, body: JSON.stringify({ p_order: id, p_note: note || null }) });
    return res.ok;
  } catch { return false; }
}

/** Fallback catalogue so the shop still renders before migration 013 runs. */
/** Fallback catalogue so the shop still renders before migration 013 runs.
 *  Coin cost mirrors the gift's real Telegram Stars price. */
/** Fallback catalogue so the shop still renders before migration 013 runs.
 *  These are Telegram's nine standard gifts; coins mirror their star price. */
export const FALLBACK_ITEMS: ShopItem[] = [
  { slug: "tg-heart", nameUz: "Yurak", nameEn: "Heart", descriptionUz: "Telegram sovg‘asi.", descriptionEn: "Telegram gift.", costCoins: 15, telegramStars: 15, art: "heart" },
  { slug: "tg-bear", nameUz: "Ayiqcha", nameEn: "Teddy Bear", descriptionUz: "Telegram sovg‘asi.", descriptionEn: "Telegram gift.", costCoins: 15, telegramStars: 15, art: "bear" },
  { slug: "tg-gift", nameUz: "Sovg‘a qutisi", nameEn: "Gift Box", descriptionUz: "Telegram sovg‘asi.", descriptionEn: "Telegram gift.", costCoins: 25, telegramStars: 25, art: "giftbox" },
  { slug: "tg-rose", nameUz: "Atirgul", nameEn: "Rose", descriptionUz: "Telegram sovg‘asi.", descriptionEn: "Telegram gift.", costCoins: 25, telegramStars: 25, art: "rose" },
  { slug: "tg-cake", nameUz: "Tort", nameEn: "Cake", descriptionUz: "Telegram sovg‘asi.", descriptionEn: "Telegram gift.", costCoins: 50, telegramStars: 50, art: "cake" },
  { slug: "tg-bouquet", nameUz: "Guldasta", nameEn: "Bouquet", descriptionUz: "Telegram sovg‘asi.", descriptionEn: "Telegram gift.", costCoins: 50, telegramStars: 50, art: "bouquet" },
  { slug: "tg-rocket", nameUz: "Raketa", nameEn: "Rocket", descriptionUz: "Telegram sovg‘asi.", descriptionEn: "Telegram gift.", costCoins: 50, telegramStars: 50, art: "rocket" },
  { slug: "tg-trophy", nameUz: "Kubok", nameEn: "Trophy", descriptionUz: "Telegram sovg‘asi.", descriptionEn: "Telegram gift.", costCoins: 100, telegramStars: 100, art: "trophy" },
  { slug: "tg-ring", nameUz: "Uzuk", nameEn: "Ring", descriptionUz: "Telegram sovg‘asi.", descriptionEn: "Telegram gift.", costCoins: 100, telegramStars: 100, art: "ring" },
];
