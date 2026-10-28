"use client";

/* AlgoYo'l session + scoped learner storage.
 *
 * Two problems this module exists to solve:
 *
 *  1. Guest vs. authenticated identity. A visitor who never registered must
 *     never look, to the app or to themselves, like an account holder. There
 *     is exactly one place that decides which of the three states we are in:
 *     "loading" (a stored token is being verified), "guest", "authenticated".
 *
 *  2. Learner state used to live under fixed localStorage keys, so the device
 *     was the identity: sign out and the next person inherited the previous
 *     learner's mastery, progress and Elo. Every learner key is now namespaced
 *     by account id (or "guest"), and sign-out drops the account namespace.
 */

export type Role = "user" | "teacher" | "admin" | "owner";
export type Profile = {
  id: string;
  email: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  bio?: string;
  country?: string;
  preferred_language: "uz" | "en";
  role: Role;
  duel_rating: number;
  solved_count: number;
  created_at: string;
};

export const GUEST_SCOPE = "guest";
const TOKEN_SESSION = "algoyol-access-token";
const TOKEN_REMEMBER = "algoyol-remember-token";
const REFRESH_SESSION = "algoyol-refresh-token";
const REFRESH_REMEMBER = "algoyol-remember-refresh";
const USER_ID = "algoyol-user-id";

/* Learner keys that predate namespacing; adopted once into the active scope. */
export const LEARNER_KEYS = [
  "algoyol-roadmap-progress",
  "algoyol-mastery",
  "algoyol-mastery-log",
  "algoyol-mastery-config",
  "algoyol-duel-history",
  "algoyol-duel-rating",
  "algoyol-onboarded",
  "algoyol-active-lesson",
];

let scope: string = GUEST_SCOPE;

export const currentScope = () => scope;
export const scopedKey = (base: string) => `algoyol:${scope}:${base}`;
const keyFor = (owner: string, base: string) => `algoyol:${owner}:${base}`;

/* Returns true when the scope actually changed, so callers know to re-read. */
export function setScope(next: string) {
  if (scope === next) return false;
  scope = next;
  return true;
}

export const supabaseConfig = () => ({
  url: process.env.NEXT_PUBLIC_SUPABASE_URL,
  key: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
});
export const supabaseReady = () => {
  const { url, key } = supabaseConfig();
  return Boolean(url && key);
};

export const readToken = () =>
  typeof window === "undefined"
    ? null
    : sessionStorage.getItem(TOKEN_SESSION) || localStorage.getItem(TOKEN_REMEMBER);
export const readRefreshToken = () =>
  typeof window === "undefined"
    ? null
    : sessionStorage.getItem(REFRESH_SESSION) || localStorage.getItem(REFRESH_REMEMBER);
export const readStoredUserId = () =>
  typeof window === "undefined" ? null : sessionStorage.getItem(USER_ID) || localStorage.getItem(USER_ID);

export function storeSession(token: string, remember: boolean, userId?: string, refreshToken?: string) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(TOKEN_SESSION, token);
  if (remember) localStorage.setItem(TOKEN_REMEMBER, token);
  else localStorage.removeItem(TOKEN_REMEMBER);
  if (refreshToken) {
    sessionStorage.setItem(REFRESH_SESSION, refreshToken);
    if (remember) localStorage.setItem(REFRESH_REMEMBER, refreshToken);
    else localStorage.removeItem(REFRESH_REMEMBER);
  }
  if (userId) {
    sessionStorage.setItem(USER_ID, userId);
    if (remember) localStorage.setItem(USER_ID, userId);
  }
}

export function clearSession() {
  if (typeof window === "undefined") return;
  clearCachedProfile();
  sessionStorage.removeItem(TOKEN_SESSION);
  sessionStorage.removeItem(REFRESH_SESSION);
  sessionStorage.removeItem(USER_ID);
  localStorage.removeItem(TOKEN_REMEMBER);
  localStorage.removeItem(REFRESH_REMEMBER);
  localStorage.removeItem(USER_ID);
}

/* A Supabase access token lives for an hour, and nothing here used to renew
   it: the refresh token that comes back with every sign-in was thrown away.
   An hour into a session every authenticated read therefore started failing —
   and the shop, whose balance is an RPC call, reported that as "migration 013
   has not run". The token is now swapped for a fresh one before it expires. */
const EXPIRY_MARGIN_SECONDS = 120;

/** Seconds-since-epoch this JWT expires at, or null if it cannot be read. */
function tokenExpiry(token: string): number | null {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const json = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/"))) as { exp?: number };
    return typeof json.exp === "number" ? json.exp : null;
  } catch {
    return null;
  }
}

/* Why a failure has to say *which* failure.
 *
 * "The server refused this token" and "the request never arrived" used to come
 * back the same way — as null — and boot treated both as "not signed in", so it
 * wiped the stored session. A reload cancels in-flight requests, so two quick
 * refreshes were enough to abort the profile check and sign the learner out of
 * a session that was perfectly valid. Nothing below ever discards a token for a
 * network fault; only a real rejection does. */
export type AuthFailure = "invalid" | "offline";
type Refreshed = { ok: true; token: string } | { ok: false; reason: AuthFailure };

/* One refresh at a time. Refresh tokens rotate on use, so two calls racing each
   other means the loser holds a token the server has already retired. */
let refreshFlight: Promise<Refreshed> | null = null;

async function runRefresh(): Promise<Refreshed> {
  const { url, key } = supabaseConfig();
  const refresh = readRefreshToken();
  if (!url || !key) return { ok: false, reason: "offline" };
  if (!refresh) return { ok: false, reason: "invalid" };
  let response: Response;
  try {
    response = await fetch(`${url}/auth/v1/token?grant_type=refresh_token`, {
      method: "POST",
      headers: { apikey: key, "content-type": "application/json" },
      body: JSON.stringify({ refresh_token: refresh }),
    });
  } catch {
    return { ok: false, reason: "offline" };
  }
  // 400/401 is the server saying this token is spent or forged. A 5xx is the
  // server having a bad day, which is not the learner's problem to pay for.
  if (!response.ok) return { ok: false, reason: response.status >= 500 ? "offline" : "invalid" };
  const result = (await response.json().catch(() => ({}))) as { access_token?: string; refresh_token?: string };
  if (!result.access_token) return { ok: false, reason: "offline" };
  const remember = localStorage.getItem(REFRESH_REMEMBER) !== null || localStorage.getItem(TOKEN_REMEMBER) !== null;
  storeSession(result.access_token, remember, readStoredUserId() || undefined, result.refresh_token);
  return { ok: true, token: result.access_token };
}

export function refreshSessionResult(): Promise<Refreshed> {
  if (!refreshFlight) refreshFlight = runRefresh().finally(() => { refreshFlight = null; });
  return refreshFlight;
}

/** Trades the stored refresh token for a new access token. Null on failure. */
export async function refreshSession(): Promise<string | null> {
  const result = await refreshSessionResult();
  return result.ok ? result.token : null;
}

type FreshToken = { ok: true; token: string } | { ok: false; reason: AuthFailure };
export async function freshToken(): Promise<FreshToken> {
  const token = readToken();
  if (!token) return { ok: false, reason: "invalid" };
  const exp = tokenExpiry(token);
  if (exp === null || exp - EXPIRY_MARGIN_SECONDS > Date.now() / 1000) return { ok: true, token };
  return refreshSessionResult();
}

/** A token that is still valid, renewing it first when it is close to expiry.
    Null means there is no usable session left. */
export async function ensureFreshToken(): Promise<string | null> {
  const result = await freshToken();
  return result.ok ? result.token : null;
}

/* The last profile this browser saw, so a boot that cannot reach the server
   still knows who is signed in instead of falling back to a guest screen. It is
   a cache, never an authority: the verified copy replaces it as soon as one
   arrives, and sign-out removes it. */
const PROFILE_CACHE = "algoyol-profile-cache";
export function cacheProfile(profile: Profile) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PROFILE_CACHE, JSON.stringify(profile));
  } catch {}
}
export function clearCachedProfile() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(PROFILE_CACHE);
  } catch {}
}
export function readCachedProfile(): Profile | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(PROFILE_CACHE);
    if (!raw) return null;
    const profile = JSON.parse(raw) as Profile;
    // A cache that outlived its account belongs to nobody.
    const stored = readStoredUserId();
    if (!profile?.id || (stored && stored !== profile.id)) return null;
    return profile;
  } catch {
    return null;
  }
}

/* Sign-out must not leave the previous learner's work readable by whoever uses
   the browser next. The account namespace goes; nothing else is touched. */
export function dropScopeData(owner: string) {
  if (typeof window === "undefined") return;
  const prefix = `algoyol:${owner}:`;
  for (const k of Object.keys(localStorage)) if (k.startsWith(prefix)) localStorage.removeItem(k);
}

/* One-time migration for browsers that still hold pre-namespace keys. */
export function adoptLegacyInto(owner: string) {
  if (typeof window === "undefined") return;
  for (const base of LEARNER_KEYS) {
    const value = localStorage.getItem(base);
    if (value === null) continue;
    const target = keyFor(owner, base);
    if (localStorage.getItem(target) === null) localStorage.setItem(target, value);
    localStorage.removeItem(base);
  }
}

/* Work done before registering belongs to the same person — carry it into the
   new account exactly once, then clear the guest namespace so a second account
   on this browser cannot inherit it. */
export function adoptGuestInto(owner: string) {
  if (typeof window === "undefined" || owner === GUEST_SCOPE) return false;
  let adopted = false;
  for (const base of LEARNER_KEYS) {
    const value = localStorage.getItem(keyFor(GUEST_SCOPE, base));
    if (value === null) continue;
    if (localStorage.getItem(keyFor(owner, base)) === null) {
      localStorage.setItem(keyFor(owner, base), value);
      adopted = true;
    }
  }
  dropScopeData(GUEST_SCOPE);
  return adopted;
}

export function readScoped(base: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(scopedKey(base));
  } catch {
    return null;
  }
}
export function writeScoped(base: string, value: string) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(scopedKey(base), value);
  } catch {}
}
export function removeScoped(base: string) {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(scopedKey(base));
  } catch {}
}

/* bio / country arrive with migration 007. Until it is applied the columns do
   not exist, and asking for them would fail the whole request — so the app
   detects them once and adapts, instead of showing fields that cannot save. */
let extendedColumns: boolean | null = null;
export async function hasExtendedProfile(): Promise<boolean> {
  if (extendedColumns !== null) return extendedColumns;
  const { url, key } = supabaseConfig();
  if (!url || !key) return (extendedColumns = false);
  try {
    const probe = await fetch(`${url}/rest/v1/profiles?select=bio,country&limit=1`, {
      headers: { apikey: key },
    });
    extendedColumns = probe.ok;
  } catch {
    extendedColumns = false;
  }
  return extendedColumns;
}
const PROFILE_BASE_COLUMNS =
  "id,username,display_name,avatar_url,preferred_language,role,duel_rating,solved_count,created_at";
async function profileColumns() {
  return (await hasExtendedProfile()) ? `${PROFILE_BASE_COLUMNS},bio,country` : PROFILE_BASE_COLUMNS;
}

/* Verifies a stored token against Supabase and returns the account it belongs
   to. A null result means "not signed in" — never "signed in with no data",
   which is how the old code ended up rendering invented numbers. */
export type ProfileFetch = { ok: true; profile: Profile } | { ok: false; reason: AuthFailure };

export async function fetchProfileResult(token: string): Promise<ProfileFetch> {
  const { url, key } = supabaseConfig();
  if (!url || !key) return { ok: false, reason: "offline" };
  if (!token) return { ok: false, reason: "invalid" };
  const headers = { apikey: key, Authorization: `Bearer ${token}` };
  // The column probe does not depend on the account, so it runs alongside it.
  const columnsAsked = profileColumns();
  try {
    const account = await fetch(`${url}/auth/v1/user`, { headers });
    // 401/403 means this token is not a session. Anything else — a 5xx, a
    // gateway, a request the browser cancelled — is a fault, not a verdict.
    if (!account.ok) return { ok: false, reason: account.status === 401 || account.status === 403 ? "invalid" : "offline" };
    const user = (await account.json()) as { id?: string; email?: string };
    if (!user.id) return { ok: false, reason: "invalid" };
    const columns = await columnsAsked;
    const rows = await fetch(`${url}/rest/v1/profiles?id=eq.${user.id}&select=${columns}`, { headers });
    if (!rows.ok) return { ok: false, reason: "offline" };
    const list = (await rows.json()) as Array<Omit<Profile, "email">>;
    // A verified token with no profile row is a signup whose bootstrap failed:
    // there is no account to sign in to.
    if (!list.length) return { ok: false, reason: "invalid" };
    const profile = { ...list[0], email: user.email || "" };
    cacheProfile(profile);
    return { ok: true, profile };
  } catch {
    return { ok: false, reason: "offline" };
  }
}

export async function fetchProfile(token: string): Promise<Profile | null> {
  const result = await fetchProfileResult(token);
  return result.ok ? result.profile : null;
}

/* Boot's single question: who is signed in on this browser?
 *
 *   "ok"      — verified against the server just now.
 *   "invalid" — the stored session is genuinely dead; drop it.
 *   "offline" — we could not ask. The session stays, and the cached profile
 *               (when there is one) keeps the learner signed in.
 */
export type SessionCheck =
  | { status: "ok"; profile: Profile }
  | { status: "invalid" }
  | { status: "offline"; profile: Profile | null };

export async function verifyStoredSession(): Promise<SessionCheck> {
  if (!readToken()) return { status: "invalid" };
  const fresh = await freshToken();
  if (!fresh.ok) return fresh.reason === "invalid" ? { status: "invalid" } : { status: "offline", profile: readCachedProfile() };
  const result = await fetchProfileResult(fresh.token);
  if (result.ok) return { status: "ok", profile: result.profile };
  return result.reason === "invalid" ? { status: "invalid" } : { status: "offline", profile: readCachedProfile() };
}

/* Which sign-in methods the backend will actually accept. The Google button
   used to be rendered unconditionally: with the provider disabled in Supabase,
   clicking it navigated the user off the site to a raw JSON error
   ({"error_code":"validation_failed","msg":"Unsupported provider: provider is
   not enabled"}) with no way back. The UI now asks first, so it offers only
   what works — and lights up on its own once a provider is enabled, with no
   redeploy needed. */
export type AuthProviders = { google: boolean; github: boolean; email: boolean };
let providerCache: AuthProviders | null = null;
export async function fetchAuthProviders(): Promise<AuthProviders> {
  if (providerCache) return providerCache;
  const fallback: AuthProviders = { google: false, github: false, email: true };
  const { url, key } = supabaseConfig();
  if (!url || !key) return fallback;
  try {
    const response = await fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } });
    if (!response.ok) return fallback;
    const settings = (await response.json()) as { external?: Record<string, boolean> };
    const external = settings.external || {};
    providerCache = {
      google: external.google === true,
      github: external.github === true,
      email: external.email !== false,
    };
    return providerCache;
  } catch {
    return fallback;
  }
}

export type ProfilePatch = Partial<
  Pick<Profile, "display_name" | "username" | "avatar_url" | "preferred_language" | "bio" | "country">
>;

export async function updateProfile(
  id: string,
  patch: ProfilePatch,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const { url, key } = supabaseConfig();
  const token = readToken();
  if (!url || !key || !token) return { ok: false, error: "no-session" };
  const extended = await hasExtendedProfile();
  const body: Record<string, unknown> = { ...patch };
  if (!extended) {
    delete body.bio;
    delete body.country;
  }
  if (!Object.keys(body).length) return { ok: true };
  try {
    const response = await fetch(`${url}/rest/v1/profiles?id=eq.${id}`, {
      method: "PATCH",
      headers: {
        apikey: key,
        Authorization: `Bearer ${token}`,
        "content-type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(body),
    });
    if (response.ok) return { ok: true };
    const detail = (await response.json().catch(() => ({}))) as { message?: string; code?: string };
    if (detail.code === "23505") return { ok: false, error: "username-taken" };
    if (detail.code === "23514") return { ok: false, error: "invalid" };
    return { ok: false, error: detail.message || `http-${response.status}` };
  } catch {
    return { ok: false, error: "network" };
  }
}


/* Platform statistics for the owner. The aggregates live behind a
   security-definer function (migration 009) because the underlying data is
   deliberately unreadable from a browser: unit_progress is RLS-scoped to the
   caller's own rows, and auth.users is not exposed to client roles at all.
   A missing function means the migration has not been applied yet — the page
   says so rather than showing nothing. */
export type OwnerStats = {
  generated_at: string;
  learners_total: number; new_today: number; new_7d: number; new_30d: number;
  active_today: number; active_7d: number; active_30d: number;
  never_signed_in: number; confirmed: number; unconfirmed: number;
  /* Added by migration 079: people without the seeded accounts, and who
     opened the site (presence heartbeat) rather than signed in afresh.
     Optional so the page keeps its sign-in figures until 079 is applied. */
  learners_real?: number; learners_seeded?: number;
  visited_today?: number; visited_7d?: number; visited_30d?: number;
  signups_daily: { day: string; count: number }[];
  /* Time on the platform, added by migration 014. Optional because an owner
     whose database still has only 009 installed gets a reply without these
     keys, and zeros there would read as "nobody came" rather than "not
     measured yet". */
  online_daily?: { day: string; seconds: number; learners: number }[];
  online_today_seconds?: number;
  online_today_learners?: number;
  online_7d_seconds?: number;
  online_30d_seconds?: number;
  online_max_day_seconds?: number;
  by_language: Record<string, number>;
  by_role: Record<string, number>;
  rating_avg: number; rating_max: number;
  learners_with_progress: number; units_completed: number;
  quizzes_passed: number; problems_solved: number;
  top_topics: { topic: string; units: number; learners: number }[];
};

export async function fetchOwnerStats(): Promise<
  { ok: true; stats: OwnerStats } | { ok: false; error: "not-migrated" | "forbidden" | "network" }
> {
  const { url, key } = supabaseConfig();
  const token = readToken();
  if (!url || !key || !token) return { ok: false, error: "network" };
  try {
    const response = await fetch(`${url}/rest/v1/rpc/owner_platform_stats`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: "{}",
    });
    if (response.ok) return { ok: true, stats: (await response.json()) as OwnerStats };
    const detail = (await response.json().catch(() => ({}))) as { code?: string; message?: string };
    if (response.status === 404 || detail.code === "PGRST202") return { ok: false, error: "not-migrated" };
    if (response.status === 403 || detail.code === "42501") return { ok: false, error: "forbidden" };
    return { ok: false, error: "network" };
  } catch {
    return { ok: false, error: "network" };
  }
}

/* Duel counts for the owner page (migration 053). Kept out of OwnerStats so
   the page still loads where 053 has not been applied — null then, and the
   tiles show a dash. */
export type DuelWindow = { total: number; ai: number; rated: number };
export type OwnerDuelStats = {
  today: DuelWindow; d7: DuelWindow; d30: DuelWindow; all: DuelWindow;
  live: number; players_today: number;
};
export async function fetchOwnerDuelStats(): Promise<OwnerDuelStats | null> {
  const { url, key } = supabaseConfig();
  const token = readToken();
  if (!url || !key || !token) return null;
  try {
    const response = await fetch(`${url}/rest/v1/rpc/owner_duel_stats`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: "{}",
    });
    return response.ok ? ((await response.json()) as OwnerDuelStats) : null;
  } catch {
    return null;
  }
}

/* Leaderboard reads the real profiles table. Anonymous visitors can read it —
   profiles are public by design — so a guest sees a genuine ranking rather
   than a fabricated row claiming to be them. */
export type LeaderRow = { id: string; username: string; display_name: string; avatar_url?: string | null; duel_rating: number; solved_count: number };
/* One page of the ladder, and how long the ladder is. The order ends on the
   username so it is total: most of a young ladder sits on exactly 1200, and
   without a last tie-break two pages could show the same person or skip one. */
export const LEADER_PAGE = 50;
export async function fetchLeaderboard(page = 0): Promise<{ rows: LeaderRow[]; total: number } | null> {
  const { url, key } = supabaseConfig();
  if (!url || !key) return null;
  try {
    const response = await fetch(
      `${url}/rest/v1/profiles?select=${PUBLIC_COLUMNS}&order=duel_rating.desc,solved_count.desc,username.asc&limit=${LEADER_PAGE}&offset=${page * LEADER_PAGE}`,
      { headers: { apikey: key, Prefer: "count=exact" } },
    );
    if (!response.ok) return null;
    const rows = (await response.json()) as PublicPerson[];
    if (!Array.isArray(rows)) return null;
    rememberPeople(rows);
    // "0-49/125" — the part after the slash is the whole table.
    const total = Number((response.headers.get("content-range") || "").split("/")[1]);
    return { rows, total: Number.isFinite(total) ? total : page * LEADER_PAGE + rows.length };
  } catch {
    return null;
  }
}

/* Where one person stands on that same ladder: everybody the order above puts
   ahead of them, counted by the database, plus one. Asked separately because
   the person may not be on the page being looked at. */
export async function fetchLadderRank(who: { username: string; duel_rating: number; solved_count: number }): Promise<number | null> {
  const { url, key } = supabaseConfig();
  if (!url || !key) return null;
  const r = Math.round(who.duel_rating), s = Math.round(who.solved_count);
  if (!Number.isFinite(r) || !Number.isFinite(s) || !/^[a-zA-Z0-9_]+$/.test(who.username)) return null;
  try {
    const ahead = `(duel_rating.gt.${r},and(duel_rating.eq.${r},solved_count.gt.${s}),and(duel_rating.eq.${r},solved_count.eq.${s},username.lt.${who.username}))`;
    const response = await fetch(`${url}/rest/v1/profiles?select=id&or=${encodeURIComponent(ahead)}&limit=1`, {
      headers: { apikey: key, Prefer: "count=exact" },
    });
    if (!response.ok) return null;
    const count = Number((response.headers.get("content-range") || "").split("/")[1]);
    return Number.isFinite(count) ? count + 1 : null;
  } catch {
    return null;
  }
}

/* Count of registered learners — a real number for the landing page, in place
   of the invented "1,284 active today". */
export async function fetchLearnerCount(): Promise<number | null> {
  const { url, key } = supabaseConfig();
  if (!url || !key) return null;
  try {
    const response = await fetch(`${url}/rest/v1/profiles?select=id&limit=1`, {
      headers: { apikey: key, Prefer: "count=exact", Range: "0-0" },
    });
    const range = response.headers.get("content-range");
    const total = range?.split("/")[1];
    return total && total !== "*" ? Number(total) : null;
  } catch {
    return null;
  }
}

/* ---------------------------------------------------------------------------
   User administration and messaging (migrations 010 and 011)

   Every owner action is a security-definer RPC that re-checks the caller's
   role in the database. Nothing here is a permission decision — the UI hides
   what a learner may not do, and the database refuses it regardless.
   --------------------------------------------------------------------------- */

export type ApiError =
  | "not-migrated"
  | "forbidden"
  | "network"
  | "no-session"
  | "username-taken"
  | "invalid"
  | "suspended"
  | "blocked"
  | "rate-limited";

type RpcResult<T> = { ok: true; data: T } | { ok: false; error: ApiError; message?: string };

/* Postgres speaks in SQLSTATE codes; the UI speaks in reasons a person can
   act on. This is the only place the two are mapped. */
const rpcError = (status: number, detail: { code?: string; message?: string }): ApiError => {
  const text = detail.message || "";
  if (status === 404 || detail.code === "PGRST202") return "not-migrated";
  if (/username_taken/.test(text) || detail.code === "23505") return "username-taken";
  if (/invalid_username|invalid_display_name/.test(text) || detail.code === "23514") return "invalid";
  if (/account_suspended/.test(text)) return "suspended";
  if (/blocked_by_recipient/.test(text)) return "blocked";
  if (/rate_limited/.test(text) || detail.code === "53400") return "rate-limited";
  if (status === 403 || status === 401 || detail.code === "42501") return "forbidden";
  return "network";
};

async function rpc<T>(name: string, args: Record<string, unknown> = {}): Promise<RpcResult<T>> {
  const { url, key } = supabaseConfig();
  const token = readToken();
  if (!url || !key || !token) return { ok: false, error: "no-session" };
  try {
    const response = await fetch(`${url}/rest/v1/rpc/${name}`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify(args),
    });
    if (response.ok) {
      const text = await response.text();
      return { ok: true, data: (text ? JSON.parse(text) : null) as T };
    }
    const detail = (await response.json().catch(() => ({}))) as { code?: string; message?: string };
    return { ok: false, error: rpcError(response.status, detail), message: detail.message };
  } catch {
    return { ok: false, error: "network" };
  }
}

export type AdminUser = {
  id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  email: string;
  role: Role;
  duel_rating: number;
  solved_count: number;
  created_at: string;
  last_sign_in_at: string | null;
  email_confirmed: boolean;
  suspended_at: string | null;
  suspended_reason: string | null;
};

/* One call answers three questions: who is this person (a query), who joined
   on this day (a date, from the statistics chart), and — with neither — who is
   on the platform at all, newest first. Migration 012. */
export const ownerSearchUsers = (query: string, day: string | null = null, limit = 25) =>
  rpc<AdminUser[]>("owner_search_users", { p_query: query || null, p_day: day, p_limit: limit });

export const ownerSetRole = (userId: string, role: Role) =>
  rpc<null>("set_user_role", { p_user: userId, p_role: role });

export const ownerSetSuspended = (userId: string, suspended: boolean, reason?: string) =>
  rpc<null>("owner_set_suspended", { p_user: userId, p_suspended: suspended, p_reason: reason ?? null });

export const ownerUpdateIdentity = (userId: string, username: string, displayName: string) =>
  rpc<null>("owner_update_identity", { p_user: userId, p_username: username, p_display_name: displayName });

export type MessageThread = {
  user_id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  role: Role;
  last_body: string;
  last_at: string;
  last_as_site: boolean;
  last_mine: boolean;
  unread: number;
  blocked: boolean;
  /* Migration 080; absent before it, which the inbox reads as "no ticks". */
  last_read?: boolean;
  last_edited?: boolean;
  /* Migration 090: every message is the owner's announcement, nobody replied.
     Absent before it, which sorts the thread like any other. */
  site_only?: boolean;
};

export type Message = {
  id: string;
  sender_id: string;
  recipient_id: string;
  body: string;
  as_site: boolean;
  created_at: string;
  read_at: string | null;
  /* Present (null or a time) only once migration 080 is applied, so whether
     the key exists is also whether this message can be edited yet. */
  edited_at?: string | null;
};

export const fetchThreads = (limit = 50) => rpc<MessageThread[]>("my_message_threads", { p_limit: limit });
export const fetchUnreadCount = () => rpc<number>("my_unread_count");
/* Owner broadcast (migration 055): one message from the owner to every learner. */
export const ownerBroadcastRecipients = () => rpc<number>("owner_broadcast_recipients");
/* 075: the people an announcement missed (judged by its link), and the one
   every new account receives. */
export const ownerBroadcastMissingCount = (body: string) => rpc<number>("owner_broadcast_missing_count", { p_body: body });
export const ownerBroadcastMissing = (body: string, asSite: boolean) =>
  rpc<{ ok: boolean; sent?: number; error?: string }>("owner_broadcast_missing", { p_body: body, p_as_site: asSite });
export type WelcomeMessage = { enabled: boolean; body: string; as_site: boolean; updated_at: string | null; sender: string | null };
export const ownerWelcomeGet = () => rpc<WelcomeMessage>("owner_welcome_get");
export const ownerWelcomeSet = (enabled: boolean, body: string, asSite: boolean) =>
  rpc<{ ok: boolean; error?: string }>("owner_welcome_set", { p_enabled: enabled, p_body: body, p_as_site: asSite });
export const ownerBroadcast = (body: string, asSite: boolean) =>
  rpc<{ ok: boolean; sent?: number; error?: string }>("owner_broadcast", { p_body: body, p_as_site: asSite });
/* Who is on the site now (migration 056), for the owner's statistics. */
export type OnlineUser = {
  id: string; username: string; display_name: string; duel_rating: number; role: string;
  seconds_ago: number; online: boolean; in_duel: boolean;
};
/* One screen opened (058). Fire-and-forget with the public key, so visitors
   who never sign in count too; a failure (058 not applied, offline) is
   dropped rather than retried — a missed view is not worth a second request.
   keepalive lets the request finish when the screen change is a page unload. */
export function logPageView(): void {
  const { url, key } = supabaseConfig();
  if (!url || !key || typeof window === "undefined") return;
  void fetch(`${url}/rest/v1/rpc/log_page_view`, {
    method: "POST", keepalive: true,
    headers: { apikey: key, Authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: "{}",
  }).catch(() => {});
}

export type OwnerPageViews = {
  today: number; d7: number; d30: number; all: number; since: string | null;
  daily: { day: string; views: number }[];
};
export const fetchOwnerPageViews = () => rpc<OwnerPageViews>("owner_page_views");
export const fetchOwnerOnline = () => rpc<{ window_seconds: number; now: string; users: OnlineUser[] }>("owner_online_users");
/* Who was active on one UTC day (074), longest time first. */
export type ActivePerson = {
  id: string; username: string; display_name: string | null; duel_rating: number;
  seconds: number; duels: number; joined: boolean;
};
export const fetchOwnerActivePeople = (day: string) =>
  rpc<{ day: string; users: ActivePerson[] }>("owner_active_people", { p_day: day });
export const markThreadRead = (otherId: string) => rpc<number>("mark_thread_read", { p_other: otherId });

/* A conversation is every message between the two of us, in either direction.
   RLS already restricts the table to conversations the caller is part of, so
   this filter picks which conversation, it does not decide what may be read. */
export async function fetchConversation(otherId: string, me: string): Promise<Message[] | null> {
  const { url, key } = supabaseConfig();
  const token = readToken();
  if (!url || !key || !token) return null;
  const pair = `or=(and(sender_id.eq.${me},recipient_id.eq.${otherId}),and(sender_id.eq.${otherId},recipient_id.eq.${me}))`;
  try {
    const read = (columns: string) => fetch(
      `${url}/rest/v1/messages?${pair}&select=${columns}&order=created_at.asc&limit=500`,
      { headers: { apikey: key, Authorization: `Bearer ${token}` } },
    );
    const base = "id,sender_id,recipient_id,body,as_site,created_at,read_at";
    // edited_at arrives with migration 080. Until then asking for it is a 400,
    // and the conversation is read the old way rather than not at all.
    let response = await read(`${base},edited_at`);
    if (response.status === 400) response = await read(base);
    if (!response.ok) return null;
    return (await response.json()) as Message[];
  } catch {
    return null;
  }
}

export async function sendMessage(recipientId: string, body: string, asSite = false): Promise<RpcResult<Message>> {
  const { url, key } = supabaseConfig();
  const token = readToken();
  const me = readStoredUserId();
  if (!url || !key || !token || !me) return { ok: false, error: "no-session" };
  try {
    const response = await fetch(`${url}/rest/v1/messages`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${token}`,
        "content-type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({ sender_id: me, recipient_id: recipientId, body, as_site: asSite }),
    });
    if (response.ok) {
      const rows = (await response.json()) as Message[];
      return { ok: true, data: rows[0] };
    }
    const detail = (await response.json().catch(() => ({}))) as { code?: string; message?: string };
    if (response.status === 404 || detail.code === "42P01") return { ok: false, error: "not-migrated" };
    return { ok: false, error: rpcError(response.status, detail), message: detail.message };
  } catch {
    return { ok: false, error: "network" };
  }
}

/* Only the author can change a message: editing goes through edit_message
   (080), which checks the sender, and deleting is the delete policy 011
   already has. RLS turns somebody else's id into "no rows" rather than an
   error, so the delete asks for the row back and counts it. */
export const editMessage = (id: string, body: string) => rpc<string | null>("edit_message", { p_id: id, p_body: body });

export async function deleteMessage(id: string): Promise<boolean> {
  const { url, key } = supabaseConfig();
  const token = readToken();
  if (!url || !key || !token) return false;
  try {
    const response = await fetch(`${url}/rest/v1/messages?id=eq.${encodeURIComponent(id)}&select=id`, {
      method: "DELETE",
      headers: { apikey: key, Authorization: `Bearer ${token}`, Prefer: "return=representation" },
    });
    if (!response.ok) return false;
    const rows = (await response.json().catch(() => [])) as unknown[];
    return rows.length > 0;
  } catch {
    return false;
  }
}

export async function setBlocked(otherId: string, blocked: boolean): Promise<boolean> {
  const { url, key } = supabaseConfig();
  const token = readToken();
  const me = readStoredUserId();
  if (!url || !key || !token || !me) return false;
  const headers = { apikey: key, Authorization: `Bearer ${token}`, "content-type": "application/json" };
  try {
    const response = blocked
      ? await fetch(`${url}/rest/v1/message_blocks`, {
          method: "POST",
          headers: { ...headers, Prefer: "resolution=merge-duplicates,return=minimal" },
          body: JSON.stringify({ blocker_id: me, blocked_id: otherId }),
        })
      : await fetch(`${url}/rest/v1/message_blocks?blocker_id=eq.${me}&blocked_id=eq.${otherId}`, {
          method: "DELETE",
          headers,
        });
    return response.ok;
  } catch {
    return false;
  }
}

/* Finding a person by name. Profiles are public by design, so this needs no
   privileged function, and it returns only what a profile page already shows.
   Email is not searchable here: that is the owner's tool, not everyone's.

   Two screens ask this question — "who do I write to?" and "who is this on the
   leaderboard?" — so the row carries rating and solves too, rather than there
   being a second search differing only in its select list. No token is
   required: a signed-out visitor can already read any profile, and making them
   sign in to find one would only hide what is already public. */
export type Person = {
  id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  role: Role;
  duel_rating: number;
  solved_count: number;
};

export async function searchPeople(query: string, limit = 12): Promise<Person[] | null> {
  const { url, key } = supabaseConfig();
  const token = readToken();
  const term = query.trim();
  if (!url || !key || !term) return [];
  // PostgREST splits `or=(...)` on commas, so a comma in the term would read
  // as another condition. Wildcards are stripped for the same reason.
  const headers: Record<string, string> = { apikey: key };
  if (token) headers.Authorization = `Bearer ${token}`;
  const safe = encodeURIComponent(term.replace(/[,()*\\%_]/g, ""));
  if (!safe) return [];
  try {
    const response = await fetch(
      `${url}/rest/v1/profiles?or=(username.ilike.*${safe}*,display_name.ilike.*${safe}*)` +
        `&select=${PUBLIC_COLUMNS}` +
        `&order=duel_rating.desc,username.asc&limit=${limit}`,
      { headers },
    );
    if (!response.ok) return null;
    const rows = (await response.json()) as PublicPerson[];
    if (Array.isArray(rows)) rememberPeople(rows);
    return rows;
  } catch {
    return null;
  }
}

/* Somebody else's account, by handle.
 *
 * Only the columns a profile page already shows in public: no email, and no
 * suspension state — whether an account is in trouble is between it and the
 * owner, and the owner has the users page for that. Profiles are publicly
 * readable by design, so this works for a signed-out visitor too, which is
 * what makes /u/<handle> a link worth sending.
 */
export type PublicPerson = {
  id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  bio?: string;
  country?: string;
  role: Role;
  duel_rating: number;
  solved_count: number;
  created_at: string;
};

const PUBLIC_COLUMNS = "id,username,display_name,avatar_url,role,duel_rating,solved_count,created_at";

/* Everybody the leaderboard, a search or a friends list has read, by handle. A click
   on a row then draws the profile at once from that row and refreshes it in
   the background, instead of a spinner over two round trips for a person the
   page was just showing. */
const knownPeople = new Map<string, PublicPerson>();
export function rememberPeople(rows: PublicPerson[]) {
  for (const row of rows) if (row?.username && row.created_at) {
    const key = row.username.toLowerCase();
    knownPeople.set(key, { ...knownPeople.get(key), ...row });
  }
}
export function knownPerson(username: string): PublicPerson | null {
  return knownPeople.get(username.trim().toLowerCase()) || null;
}

export async function fetchPersonByUsername(
  username: string,
): Promise<{ ok: true; person: PublicPerson } | { ok: false; error: "not-found" | "network" }> {
  const { url, key } = supabaseConfig();
  const handle = username.trim();
  if (!url || !key || !handle) return { ok: false, error: "network" };
  // Handles are [A-Za-z0-9_], so anything else cannot match an account and has
  // no business being interpolated into the query.
  if (!/^[a-zA-Z0-9_]{1,24}$/.test(handle)) return { ok: false, error: "not-found" };
  const token = readToken();
  const headers: Record<string, string> = { apikey: key };
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    // Matched case-insensitively: 012 made handles unique without regard to
    // case, so /u/Ozodbek and /u/ozodbek are the same person.
    const ask = (columns: string) => fetch(`${url}/rest/v1/profiles?username=ilike.${handle}&select=${columns}`, { headers });
    /* Asked with bio and country straight away rather than after a separate
       probe for them: a database without 007 answers 400, and only then is
       the plain row asked for. One round trip instead of two. */
    let response = await ask(extendedColumns === false ? PUBLIC_COLUMNS : `${PUBLIC_COLUMNS},bio,country`);
    if (response.status === 400 && extendedColumns !== true) {
      extendedColumns = false;
      response = await ask(PUBLIC_COLUMNS);
    } else if (response.ok && extendedColumns === null) extendedColumns = true;
    if (!response.ok) return { ok: false, error: "network" };
    const list = (await response.json()) as PublicPerson[];
    if (!list.length) return { ok: false, error: "not-found" };
    rememberPeople(list);
    return { ok: true, person: list[0] };
  } catch {
    return { ok: false, error: "network" };
  }
}
