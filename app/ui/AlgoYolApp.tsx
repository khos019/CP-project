"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- see the note in ./Chrome */

import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { tr, catalogue } from "./i18n";
import { RoadmapHub, roadmapStatus, unitDone } from "./RoadmapHub";
import { roadmapCards } from "./roadmap-data";
import { roadmapCatalog } from "./roadmap-data";
import { bankProblems, type BankProblem } from "./problem-bank";
import { useProblemDetail } from "./problem-detail";
import { MathText } from "./math-text";
import { LockIcon } from "./icons";
import { applySolve, rankName, ratingColor } from "./rating";
import { ProblemStatement } from "./ProblemStatement";
import { CodeEditor } from "./CodeEditor";
import { ChallengeOverlay, DuelMatchmaking, DUEL_EVENT, FriendInviteOverlay } from "./DuelArena";
import { OnlineDot, onlineAmong } from "./presence";
import { markSettledLocally, placementSettled, pushPlacementState, syncPlacementState } from "./placement-state";
import { openDuelChannel, userTopic, matchTopic, type DuelChannel } from "./duel-realtime";
import { acceptChallenge, declineChallenge, duelHeartbeat, duelState, invitesState, respondInvite, type DuelState, type InvitesState } from "./duel-client";
import { recordHeartbeat, recordTopicDone } from "./coins";
import { AuthPage } from "./AuthPage";
import { ContinueHero } from "./ContinueHero";
import { BrandMark } from "./BrandMark";
import { MobileTabBar, SiteFooter, SiteHeader, linkTo } from "./Chrome";
import { AdsterraGlobal } from "./ads/AdsterraGlobal";
import { AdsterraNative } from "./ads/AdsterraNative";
import { AdsterraBanner } from "./ads/AdsterraBanner";
import { RoadmapGraph, useSpine } from "./RoadmapGraph";
import { EmptyState, ProgressBar, Skeleton } from "./kit";
import { NotFound } from "./NotFound";
import { recoverFromStaleAssets } from "./asset-recovery";
import { MASTERY_CONFIG, backfillMastery, loadMastery, masteryOf, recordEvidence, useMastery } from "./mastery";
import { emptyProgress, loadProgress, pushUnit, readLocal as readLocalProgress, syncUp } from "./progress";
import { can } from "./permissions";
import { fetchFriends, type FriendRow } from "./social";
import { loadProblemStatuses, markAttempt, syncProblemStatuses, type StatusMap } from "./problem-status";
import { FriendsScreen, ProblemSubmissions, SiteSubmissions, SubmissionsScreen } from "./social-ui";
import type { ContestTab } from "./Contests";
import { useContestInvites, InviteBell, InviteToast } from "./ContestInvites";
import { readDraft, writeDraft } from "./drafts";
import { judgeFetch, judgeRefusal } from "./judge-client";
import {
 GUEST_SCOPE, adoptGuestInto, adoptLegacyInto, clearSession, dropScopeData, ensureFreshToken, fetchLeaderboard, fetchLadderRank, LEADER_PAGE,
 fetchLearnerCount,
 fetchProfile, fetchUnreadCount, readScoped, readStoredUserId, readToken, removeScoped, searchPeople, setScope,
 verifyStoredSession,
 storeSession, supabaseReady, writeScoped, type LeaderRow, type Profile, type Role,
  logPageView,
} from "./session";
/* Every screen below is its own chunk, fetched the first time it opens. They
   used to ship in one 4 MB bundle — every lesson, the placement bank, the
   contest editor — so a phone on school Wi-Fi sat on "Yuklanmoqda…" for half a
   minute before even the home page could run. */
// A chunk that will not load is a deploy this page predates: reload once.
const screen=<T,>(load:Promise<T>)=>load.catch((e:unknown)=>{recoverFromStaleAssets();throw e});
const RoadmapExperience=lazy(()=>screen(import("./RoadmapExperience")).then(m=>({default:m.RoadmapExperience})));
const Shop=lazy(()=>screen(import("./Shop")).then(m=>({default:m.Shop})));
const ShopOrders=lazy(()=>screen(import("./ShopOrders")).then(m=>({default:m.ShopOrders})));
const Playground=lazy(()=>screen(import("./Playground")).then(m=>({default:m.Playground})));
const Placement=lazy(()=>screen(import("./Placement")).then(m=>({default:m.Placement})));
const OwnerStats=lazy(()=>screen(import("./OwnerStats")).then(m=>({default:m.OwnerStats})));
const ProfilePage=lazy(()=>screen(import("./ProfilePage")).then(m=>({default:m.ProfilePage})));
const UsersAdmin=lazy(()=>screen(import("./UsersAdmin")).then(m=>({default:m.UsersAdmin})));
const Messages=lazy(()=>screen(import("./Messages")).then(m=>({default:m.Messages})));
const PublicProfile=lazy(()=>screen(import("./PublicProfile")).then(m=>({default:m.PublicProfile})));
const Teacher=lazy(()=>screen(import("./Teacher")).then(m=>({default:m.Teacher})));
const Exam=lazy(()=>screen(import("./Exam")).then(m=>({default:m.Exam})));
const DuelHistoryScreen=lazy(()=>screen(import("./DuelHistory")).then(m=>({default:m.DuelHistoryScreen})));
const Contests=lazy(()=>screen(import("./Contests")).then(m=>({default:m.Contests})));

type Lang="uz"|"en"; type View="home"|"roadmaps"|"roadmap"|"problems"|"problem"|"problem-submissions"|"duel"|"leaderboard"|"profile"|"auth"|"admin"|"placement"|"stats"|"users"|"messages"|"person"|"shop"|"friends"|"submissions"|"person-submissions"|"person-duels"|"person-friends"|"site-submissions"|"shop-orders"|"duel-history"|"playground"|"contests"|"teacher"|"exam"|"notfound";
const copy = catalogue("algoYolApp");
const allRoads=roadmapCards;
const roadmapCatalogSize=()=>({tracks:roadmapCards.length,units:roadmapCards.reduce((n,r)=>n+r.units,0)});
// Every problem now comes from the generated bank: each one has a rating, a
// full statement and real hidden tests. The old inline entries were mostly
// decorative — they had no judge key, so they could never be solved.
const problems:BankProblem[]=[...bankProblems];
/* What the editor starts with: the empty skeleton — the same one the editor
   loads when you switch language, so the prefill and the switch now agree
   instead of handing out an a+b program for a problem that is not a+b. */
const EMPTY_STARTER={cpp:"#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    ios::sync_with_stdio(false);\n    cin.tie(nullptr);\n    // yechimingizni shu yerga yozing\n    return 0;\n}\n",py:"import sys\ninput = sys.stdin.readline\n\n# yechimingizni shu yerga yozing\n"};
/* Every problem in the bank carries its own statement, so the editor always
   opens on the empty skeleton; the opening lines the three duel problems ship
   belong to the duel, which is a different screen. The statement itself no
   longer lives in the bundle -- see ./problem-detail -- so this could not read
   it here anyway. */
const starterFor=(which:"cpp"|"py")=>EMPTY_STARTER[which];

/* Session, profile and role handling live in ./session — one module owns the
   difference between a guest and an account. Re-exported so existing imports
   ({ Role } from "./AlgoYolApp") keep resolving. */
export type { Role, Profile } from "./session";
export { supabaseConfig, supabaseReady, fetchProfile } from "./session";

/* Three states, never guessed: a stored token is being verified, there is no
   account, or there is one. "authenticated" always carries a real profile. */
type Auth={status:"loading"}|{status:"guest"}|{status:"authenticated";profile:Profile};

/* What an OAuth / email-link redirect left in the URL.
   This has to be read during the first render, not from an effect: the history
   effect calls replaceState to put the canonical path in the address bar, which
   drops the fragment. Reading it from an effect made the result depend on the
   order the effects happen to be declared in — and a reorder silently threw
   every Google sign-in away. */
type AuthReturn={kind:"token";token:string;refresh:string|null}|{kind:"code";code:string}|{kind:"error";message:string}|null;
function readAuthReturn():AuthReturn{
 if(typeof window==="undefined")return null;
 const hash=new URLSearchParams(window.location.hash.replace(/^#/,""));
 const query=new URLSearchParams(window.location.search);
 const token=hash.get("access_token");
 // The refresh token rides along in the same fragment; without it the session
 // would die an hour later with no way to renew it.
 if(token)return {kind:"token",token,refresh:hash.get("refresh_token")};
 const error=hash.get("error_description")||query.get("error_description")||hash.get("error")||query.get("error");
 if(error)return {kind:"error",message:decodeURIComponent(error.replace(/\+/g," "))};
 const code=query.get("code");
 if(code)return {kind:"code",code};
 return null;
}

const roleLabel=(role:Role,lang:Lang)=>role==="owner"?(tr(lang,"algoYolApp.ega_owner")):role==="admin"?"ADMIN":role==="teacher"?tr(lang,"teacher.role"):(tr(lang,"algoYolApp.foydalanuvchi"));
/* The teacher's workspace (085) is open to teachers and the owner — not to admins (086). */
const isTeacher=(role:Role)=>role==="teacher"||role==="owner";

/* A screen is a view plus whatever that view is *about*. Module level (not
   inside the component) so the first render can be computed from the path the
   server was asked for — see AlgoYolApp's `path`. */
type Screen={view:View;roadmap:string;unit:string|null;person:string|null;problem:string|null;contest?:string|null;contestTab?:ContestTab;contestProblem?:string|null;sub?:string|null};
const pathToScreen=(path:string):Screen=>{
 const parts=path.split("/").filter(Boolean);
 const base={roadmap:"foundations",unit:null,person:null,problem:null};
 if(parts[0]==="roadmaps"&&parts[1])return {...base,view:"roadmap",roadmap:parts[1],unit:parts[2]||null};
 if(parts[0]==="contests"){
  if(parts[2]==="p"&&parts[3]&&!parts[4]&&/^[A-Za-z][1-9]?$/.test(parts[3]))return {...base,view:"contests",contest:decodeURIComponent(parts[1]),contestTab:"problem",contestProblem:parts[3].toUpperCase()};
  const tab=parts[2]===undefined?"problems":parts[2]==="standings"||parts[2]==="status"||parts[2]==="registrants"||parts[2]==="edit"?parts[2]:null;
  return !tab||parts[3]||(parts[1]==="new"&&parts[2])?{...base,view:"notfound"}:{...base,view:"contests",contest:parts[1]?decodeURIComponent(parts[1]):null,contestTab:tab,contestProblem:null};
 }
 if(parts[0]==="teacher")return {...base,view:"teacher",sub:parts.slice(1).map(decodeURIComponent).join("/")||null};
 if(parts[0]==="exam"&&parts[1]&&!parts[2])return {...base,view:"exam",sub:decodeURIComponent(parts[1]).toUpperCase()};
 if(parts[0]==="u"&&parts[1])return {...base,view:parts[2]==="submissions"?"person-submissions":parts[2]==="duels"?"person-duels":parts[2]==="friends"?"person-friends":"person",person:decodeURIComponent(parts[1])};
 if(parts[0]==="problem"&&parts[1]){
  /* A link to a problem that is not in the bank is a 404, not problem number
     one. Without this the screen showed whichever problem happened to be
     first while the address still named the missing one — the same confusion
     that openProblem exists to prevent. Matched case-insensitively so
     /problem/a01 works, then normalised to the bank's own id. */
  const asked=decodeURIComponent(parts[1]).toUpperCase();
  const found=bankProblems.find(p=>p.id.toUpperCase()===asked);
  if(found&&parts[2]&&parts[2]!=="submissions")return {...base,view:"notfound"};
  return found?{...base,view:parts[2]==="submissions"?"problem-submissions":"problem",problem:found.id}:{...base,view:"notfound"};
 }
 const known:View[]=["home","roadmaps","problems","problem","duel","leaderboard","profile","auth","placement","admin","stats","users","messages","friends","submissions","site-submissions","duel-history","shop","playground"];
 if(parts.length===0)return {...base,view:"home"};
 const v=known.find(x=>x===parts[0]);
 return {...base,view:v||"notfound"};
};

/* path: the address the server was asked for. It used to render "/" for every
   URL and let the browser find the real screen on mount, so a refresh on
   /contests or /roadmaps/graphs painted "Yuklanmoqda…" until the whole bundle
   had arrived and run. Both sides now start from the same screen, and the
   page is there before any JavaScript is. */
export function AlgoYolApp({path="/"}:{path?:string}={}){
 // The screen the address names, on the server and in the browser alike, so
 // a deep link renders its page rather than a spinner until the bundle runs.
 const [first]=useState(()=>pathToScreen(path));
 const [lang,setLang]=useState<Lang>("uz"),[view,setView]=useState<View>(first.view),[filter,setFilter]=useState("all"),[code,setCode]=useState(()=>starterFor("cpp")),[codeLang,setCodeLang]=useState<"cpp20"|"python3">("cpp20"),[verdict,setVerdict]=useState(""),[selectedRoadmap,setSelectedRoadmap]=useState(first.roadmap),[selectedUnit,setSelectedUnit]=useState<string|null>(first.unit),[activeProblem,setActiveProblem]=useState<BankProblem>(()=>problems.find(p=>p.id===first.problem)??problems[0]); const t=copy[lang];
 // A stored token is not proof of an account: it can be expired or revoked.
 // The app stays in "loading" until Supabase confirms it, then commits to
 // exactly one of guest / authenticated. It never renders account-shaped UI
 // on the strength of a token alone.
 // The first render must be identical on the server and in the browser. The
 // server has no session (the token lives in sessionStorage, not a cookie), so
 // both start as "guest"; the effect below promotes to "loading" on the very
 // next tick when a stored token exists. Deriving the initial value from
 // readToken() made the two disagree and threw a hydration error.
 const [auth,setAuth]=useState<Auth>({status:"guest"});
 const [authNotice,setAuthNotice]=useState("");
 // Unread count for the inbox badge, and the person a message screen should
 // open on when another screen sends the learner there.
 const [unread,setUnread]=useState(0);
 // Bumped whenever the socket says a conversation changed (a new message, an
 // edit, a deletion, a read), so an open inbox re-reads instead of going stale.
 const [messagePulse,setMessagePulse]=useState(0);
 // Duel: the server's view of what this learner is doing, when it was read
 // (so a countdown can be drawn against the server clock rather than the
 // device's), the socket state, and a one-line explanation for the cases that
 // need one — "another player took this opponent" being the common one.
 const [duel,setDuel]=useState<DuelState|null>(null);
 const [duelAt,setDuelAt]=useState(()=>Date.now());
 // Friend-duel invitations (054): the one waiting for me, drawn above every screen.
 const [invites,setInvites]=useState<InvitesState|null>(null);
 const [invitesAt,setInvitesAt]=useState(()=>Date.now());
 const [duelOnline,setDuelOnline]=useState(false);
 const [duelNotice,setDuelNotice]=useState("");
 const channelRef=useRef<DuelChannel|null>(null);
 /* Offer the level check to anybody signed in who has not taken it. Read in an
    effect rather than during render: it comes from storage, and a render must
    not depend on what storage happens to say. */
 const [offerPlacement,setOfferPlacement]=useState(false);
 const [messageWith,setMessageWith]=useState<string|null>(null);
 // A UTC day carried from the statistics chart to the users page.
 const [usersDay,setUsersDay]=useState<string|null>(null);
 // The handle whose public profile is on screen.
 const [person,setPerson]=useState<string|null>(first.person);
 const [contest,setContest]=useState<string|null>(first.contest??null);
 const [contestTab,setContestTab]=useState<ContestTab>(first.contestTab??"problems");
 const [contestProblem,setContestProblem]=useState<string|null>(first.contestProblem??null);
 // The rest of the path on /teacher/... and /exam/<code> (085).
 const [sub,setSub]=useState<string|null>(first.sub??null);
 const authReturn=useRef<AuthReturn>(readAuthReturn());
 const profile=auth.status==="authenticated"?auth.profile:null;
 const signed=auth.status==="authenticated";
 const role:Role=profile?.role||"user";

 /* Signing out clears the account's local namespace, so a later sign-in on the
    same browser starts empty. Quiz scores and solves live on the account
    (unit_progress), so mastery is re-derived from that recorded evidence
    instead of being lost — nothing is invented, and a topic the learner never
    touched stays at zero. */
 const hydrateAccountState=async()=>{
  const progress=await loadProgress();
  backfillMastery(progress);
  // The account's own verdicts decide which rows are green and which are red,
  // so they are pulled in beside the roadmap progress rather than being
  // rebuilt from whatever this browser happens to remember.
  void syncProblemStatuses();
  /* Whether the level check has been answered is an account fact, not a
     browser one: somebody who took it on a laptop must not be asked again on
     their phone. The sync writes the local flag when the account says
     "settled", and the progress event below is what re-reads it. */
  void syncPlacementState().then(()=>window.dispatchEvent(new Event("algoyol-progress")));
  window.dispatchEvent(new Event("algoyol-progress"));
 };

 // Seeded after mount on purpose: the server has no localStorage, so reading
 // it during the first render would make the two disagree and break hydration.
 // eslint-disable-next-line react-hooks/set-state-in-effect
 useEffect(()=>{const saved=localStorage.getItem("algoyol-lang") as Lang|null;if(saved)setLang(saved)},[]);
 // layout.tsx renders <html lang="uz">; an English page has to say so too, or a
 // screen reader reads English text with Uzbek pronunciation and the browser
 // offers to translate it from Uzbek.
 useEffect(()=>{document.documentElement.lang=lang},[lang]);
 // Boot: adopt the stored scope synchronously so the first paint reads the
 // right namespace, then verify the token. The "loading" flip has to happen
 // here for the same hydration reason as the language above.
 useEffect(()=>{
  const token=readToken(),storedId=readStoredUserId();
  if(storedId)setScope(storedId);
  if(!token||!supabaseReady()){setScope(GUEST_SCOPE);adoptLegacyInto(GUEST_SCOPE);return}
  // eslint-disable-next-line react-hooks/set-state-in-effect
  setAuth({status:"loading"});
  let live=true;
  /* Only a rejection signs you out. A reload cancels the requests the previous
     load had in flight, and treating that as "not signed in" is what threw a
     learner out of the site for pressing refresh twice quickly — the token was
     valid, the answer simply never came back. When we cannot ask, the last
     verified profile carries the session until the next check succeeds. */
  void verifyStoredSession().then(check=>{
   if(!live)return;
   if(check.status==="invalid"){clearSession();setScope(GUEST_SCOPE);setAuth({status:"guest"});return}
   const next=check.profile;
   if(!next){setAuth({status:"guest"});return}
   setScope(next.id);adoptLegacyInto(next.id);
   setAuth({status:"authenticated",profile:next});
   void hydrateAccountState();
  });
  return()=>{live=false};
 },[]);
 /* Access tokens expire after an hour. Every authenticated read in the app
    takes the stored token as-is, so it is kept fresh here rather than in each
    caller: without this the session quietly stopped working mid-visit and the
    shop blamed it on an unapplied migration. */
 useEffect(()=>{
  if(auth.status!=="authenticated")return;
  const id=window.setInterval(()=>{void ensureFreshToken()},5*60*1000);
  return()=>window.clearInterval(id);
 },[auth.status]);
 /* The signed-in profile is read once, at sign-in. A duel moves duel_rating on
    the server, and the stale copy kept here made your own profile disagree with
    its own duel history: a +6 win drew as a "-6 rating corrected" step back to
    the old number, and the place was asked for the old rating. Re-read after a
    duel ends and whenever your profile opens. */
 const refreshMe=useCallback(async()=>{
  const token=await ensureFreshToken();if(!token)return;
  const next=await fetchProfile(token);if(!next)return;
  setAuth(a=>a.status==="authenticated"&&a.profile.id===next.id?{status:"authenticated",profile:{...a.profile,...next}}:a);
 },[]);
 const myId=profile?.id;
 useEffect(()=>{if(view==="profile"&&myId)void refreshMe()},[view,myId,refreshMe]);
 /* Inbox badge. Polled rather than pushed: a realtime subscription is a
    second connection to keep alive for a number that changes a few times a
    day, and a stale badge is corrected the moment the inbox is opened. */
 // Reads storage on mount and whenever progress changes; the state it sets is
 // a consequence of what it read, not of rendering.
 // eslint-disable-next-line react-hooks/set-state-in-effect
 useEffect(()=>{
  if(auth.status!=="authenticated")return;
  const seen=()=>{setOfferPlacement(!placementSettled())};
  seen();
  window.addEventListener("algoyol-progress",seen);
  return()=>window.removeEventListener("algoyol-progress",seen);
 },[auth.status]);
 const refreshUnread=async()=>{
  if(auth.status!=="authenticated"){setUnread(0);return}
  const result=await fetchUnreadCount();
  setUnread(result.ok?Number(result.data)||0:0);
 };
 useEffect(()=>{
  // No badge to keep for a guest, and nothing to clear either: the button it
  // sits on is only rendered while signed in.
  if(auth.status!=="authenticated")return;
  let live=true;
  const tick=async()=>{const r=await fetchUnreadCount();if(live)setUnread(r.ok?Number(r.data)||0:0)};
  void tick();
  const id=setInterval(tick,60000);
  return()=>{live=false;clearInterval(id)};
 },[auth.status]);

 // Reacts to a verdict that arrived from the judge, so the state it sets is a
 // consequence of a response rather than of rendering.
 useEffect(()=>{if(!verdict.startsWith("Qabul qilindi")&&!verdict.startsWith("Accepted"))return;if(activeProblem.judge){applySolve(activeProblem.id,activeProblem.rating||1200);const base=MASTERY_CONFIG.weights.problem[activeProblem.difficulty as keyof typeof MASTERY_CONFIG.weights.problem];recordEvidence(activeProblem.topic,"problem",`problem:${activeProblem.id}`,base)}const lesson=readScoped("algoyol-active-lesson");if(!lesson)return;let data={quizScores:{},solved:{}} as {quizScores:Record<string,number>;solved:Record<string,boolean>};try{data=JSON.parse(readScoped("algoyol-roadmap-progress")||JSON.stringify(data))}catch{}if(!data.solved[lesson])recordEvidence(lesson.slice(0,lesson.lastIndexOf("-")),"lesson",`lesson:${lesson}`,MASTERY_CONFIG.weights.lesson);// Accepted can be the half that finishes the topic, and the daily task
// counts finished topics — so report the crossing here too.
const wasDone=!!data.solved[lesson]&&(data.quizScores[lesson]||0)>=70;data.solved={...data.solved,[lesson]:true};if(!wasDone&&(data.quizScores[lesson]||0)>=70)recordTopicDone();writeScoped("algoyol-roadmap-progress",JSON.stringify(data));// The account copy too: written only locally, the solve never reached
// unit_progress and the unit stayed unfinished on every other device.
void pushUnit(lesson,{solved:true});removeScoped("algoyol-active-lesson");window.dispatchEvent(new Event("algoyol-progress"))},[verdict]);// eslint-disable-line react-hooks/exhaustive-deps
 // The address bar reflects the current screen — /roadmaps/{slug}/{unit} —
 // so two roadmaps (or two units) are never one indistinguishable URL.
 /* A screen is a view plus whatever that view is *about*. `person` is a handle
    rather than an id so the address is /u/ozodbek — something worth sending to
    somebody, which is the whole reason the page exists. */
 /* `problem` is the bank id rather than an index: /problem/A01 is a link
    worth sending, and — the reason it exists — a refresh on the problem screen
    used to drop the learner onto whichever problem happened to be first, with
    their code replaced by that problem's starter. */
 const screenToPath=(s:Screen):string=>{
  if(s.view==="home")return "/";
  if(s.view==="notfound")return window.location.pathname;
  if(s.view==="roadmaps")return "/roadmaps";
  if(s.view==="roadmap")return s.unit?`/roadmaps/${s.roadmap}/${s.unit}`:`/roadmaps/${s.roadmap}`;
  if(s.view==="person")return s.person?`/u/${s.person}`:"/";
  if(s.view==="person-submissions")return s.person?`/u/${s.person}/submissions`:"/";
  if(s.view==="person-duels")return s.person?`/u/${s.person}/duels`:"/";
  if(s.view==="person-friends")return s.person?`/u/${s.person}/friends`:"/";
  if(s.view==="problem")return s.problem?`/problem/${s.problem}`:"/problems";
  if(s.view==="problem-submissions")return s.problem?`/problem/${s.problem}/submissions`:"/problems";
  // A round has three pages, as on Codeforces: problems at its root, then /standings and /status.
  // /contests/new and /contests/<slug>/edit are the owner's editor; /p/<idx> is one problem written for the round.
  if(s.view==="contests"){
   if(!s.contest)return "/contests";
   const root=`/contests/${encodeURIComponent(s.contest)}`;
   if(s.contest==="new")return root;
   if(s.contestTab==="problem")return s.contestProblem?`${root}/p/${s.contestProblem}`:root;
   return s.contestTab&&s.contestTab!=="problems"?`${root}/${s.contestTab}`:root;
  }
  if(s.view==="teacher")return s.sub?`/teacher/${s.sub}`:"/teacher";
  if(s.view==="exam")return s.sub?`/exam/${s.sub}`:"/contests";
  return `/${s.view}`;
 };
 const activeProblemRef=useRef<BankProblem>(problems[0]);const codeLangRef=useRef<"cpp20"|"python3">("cpp20");
 useEffect(()=>{activeProblemRef.current=activeProblem},[activeProblem]);
 useEffect(()=>{codeLangRef.current=codeLang},[codeLang]);
 const screenRef=useRef<Screen>(first),navDepth=useRef(0);
 /* One page view per screen opened (058). The same address twice in a row — a
    re-apply of the screen already showing — is not a second view. */
 const lastViewed=useRef<string|null>(null);
 const countView=(path:string)=>{if(path===lastViewed.current)return;lastViewed.current=path;logPageView()};
 const applyScreen=(s:Screen)=>{
  countView(screenToPath(s));
  screenRef.current=s;setView(s.view);setSelectedRoadmap(s.roadmap);setSelectedUnit(s.unit);setPerson(s.person);setContest(s.contest??null);setContestTab(s.contestTab??"problems");setContestProblem(s.contestProblem??null);setSub(s.sub??null);
  /* The address names the problem, so a reload lands on it with its draft.
     Without this the problem screen restored to problems[0] and quietly threw
     away whatever the learner had open. */
  if((s.view==="problem"||s.view==="problem-submissions")&&s.problem){
   const p=bankProblems.find(x=>x.id===s.problem);
   if(p&&p.id!==activeProblemRef.current.id){
    setActiveProblem(p);
    const starter=starterFor(codeLangRef.current==="cpp20"?"cpp":"py");
    setCode(p.judge?(readDraft(p.judge,codeLangRef.current)??starter):starter);
    setVerdict("");
   }
  }
 };
 const pushScreen=(patch:Partial<Screen>)=>{const next={...screenRef.current,...patch};applyScreen(next);window.history.pushState(next,"",screenToPath(next));navDepth.current++;window.scrollTo({top:0,behavior:"smooth"})};
 /* The header has two doors into /auth. They share one view, so the intent
    travels separately and its counter remounts the form — otherwise a click on
    "Kirish" while the sign-up form is open changed nothing at all. */
 const [authIntent,setAuthIntent]=useState<{mode:"login"|"signup";n:number}>({mode:"login",n:0});
 const openAuth=(mode:"login"|"signup")=>{setAuthIntent(a=>({mode,n:a.n+1}));pushScreen({view:"auth",unit:null,contest:null,contestTab:"problems"})};
 const go=(v:View)=>v==="auth"?openAuth("login"):pushScreen({view:v,unit:null,contest:null,contestTab:"problems",sub:null});
 /* Duel presence and realtime.
    Three things were missing and a challenge needs all three: the server has
    to be told this learner is here (heartbeat), the browser has to be
    listening (channel), and the card has to be able to appear on whatever
    screen they happen to be on — a notification that only shows up on the
    duel page is not a notification. This lives in the shell for that last
    reason. */
 useEffect(()=>{
  if(auth.status!=="authenticated"||!profile)return;
  let live=true;
  const beat=()=>{void duelHeartbeat(true)};
  beat();
  const beatId=window.setInterval(beat,25000);
  /* A hidden tab has its timers throttled to about one call a minute, so the
     interval alone lets a learner who is sitting on another tab drift out of
     the presence window. Beating the moment the tab comes back puts them
     online again immediately rather than up to 25 seconds later. */
  const wake=()=>{if(document.visibilityState==="visible")beat()};
  document.addEventListener("visibilitychange",wake);
  window.addEventListener("focus",wake);
  const pull=async()=>{const next=await duelState();if(live&&next&&"status" in next){setDuel(next);setDuelAt(Date.now())}};
  const pullInv=async()=>{const next=await invitesState();if(live&&next&&"incoming" in next){setInvites(next);setInvitesAt(Date.now())}};
  void pull();
  void pullInv();
  const channel=openDuelChannel(event=>{
   if(!live)return;
   // The payload is never the source of truth — it says something happened,
   // and the server is asked what. Public channels make that the only safe
   // reading, and it also means a dropped event costs a second, not a duel.
   if(event.event==="duel_challenge_cancelled")setDuelNotice(tr(lang,"algoYolApp.raqibni_boshqa_oyinchi_oldi"));
   // A message arrives on the same channel the duel already keeps open, so the
   // badge updates now rather than on the next minute's poll. The event carries
   // no text — only that there is something to re-read.
   if(event.event==="message_received"||event.event==="message_changed"){void refreshUnread();setMessagePulse(n=>n+1);return}
   if(event.event==="friend_invite"||event.event==="friend_invite_answered"||event.event==="friend_invite_cancelled"||event.event==="match_found")void pullInv();
   if(event.event==="match_found"){const id=String((event.payload as {duel_id?:string}).duel_id||"");if(id)channelRef.current?.join(matchTopic(id));go("duel")}
   void pull();
   window.dispatchEvent(new Event(DUEL_EVENT));
  },status=>setDuelOnline(status==="open"));
  channelRef.current=channel;
  channel.join(userTopic(profile.id));
  return()=>{live=false;window.clearInterval(beatId);
   document.removeEventListener("visibilitychange",wake);window.removeEventListener("focus",wake);
   channel.close();channelRef.current=null};
 },[auth.status,profile?.id]);// eslint-disable-line react-hooks/exhaustive-deps
 /* A duel in progress gets its own topic, so submissions and the finish reach
    both players without either of them polling for it. */
 useEffect(()=>{
  const id=duel?.duel?.id;
  if(!id||!channelRef.current)return;
  channelRef.current.join(matchTopic(id));
  return()=>{channelRef.current?.leave(matchTopic(id))};
 },[duel?.duel?.id]);
 const back=()=>{if(navDepth.current>0)window.history.back();else pushScreen({view:"roadmaps",unit:null})};
 /* Once the page has settled, fetch the screens people open next, so the click
    does not wait on the network. The lessons chunk is large, so only on a fast
    connection that has not asked to save data. */
 useEffect(()=>{
  const conn=(navigator as Navigator&{connection?:{saveData?:boolean;effectiveType?:string}}).connection;
  const warm=()=>{
   void import("./Contests");void import("./ProfilePage");void import("./PublicProfile");
   if(!conn?.saveData&&(!conn?.effectiveType||conn.effectiveType==="4g"))void import("./RoadmapExperience");
  };
  const id=window.setTimeout(()=>{if("requestIdleCallback" in window)window.requestIdleCallback(warm,{timeout:5000});else warm()},4000);
  return()=>window.clearTimeout(id);
 },[]);
 // Coin streaks need real engaged time, so the clock stops on a hidden tab
 // and time is banked in 60s chunks rather than trusted as one large number.
 useEffect(()=>{const tick=()=>{if(document.visibilityState!=="visible")return;recordHeartbeat(60)};const id=window.setInterval(tick,60000);return()=>window.clearInterval(id)},[]);
 // Browser back/forward: each screen change pushes an entry, popstate restores it.
 useEffect(()=>{applyScreen(screenRef.current);
  // The first render already shows the addressed problem, so applyScreen sees
  // nothing to switch and would skip the learner's saved draft.
  {const p=problems.find(x=>x.id===first.problem);if(p?.judge&&(first.view==="problem"||first.view==="problem-submissions")){const d=readDraft(p.judge,codeLangRef.current);if(d!==null)setCode(d)}}
  /* Keep a query string that belongs to the screen we are already on. The
     problems list writes its filters into the address bar so a filtered view
     can be shared, and this replaceState — which runs first, on mount — used
     to drop them: /problems?difficulty=insane&q=fib arrived as a plain,
     unfiltered /problems before the list could read either one. */
  const landing=screenToPath(screenRef.current);countView(landing);
  window.history.replaceState(screenRef.current,"",
   landing===window.location.pathname?landing+window.location.search:landing);const onPop=(e:PopStateEvent)=>{const st=e.state as Screen|null;applyScreen(st&&typeof st==="object"&&"view" in st?st:pathToScreen(window.location.pathname));navDepth.current=Math.max(0,navDepth.current-1)};window.addEventListener("popstate",onPop);return()=>window.removeEventListener("popstate",onPop)},[]); const applyLang=(n:Lang)=>{setLang(n);localStorage.setItem("algoyol-lang",n)};

 const enterSession=async(token:string,remember:boolean,isNew:boolean,refreshToken?:string)=>{
  setAuth({status:"loading"});
  const next=await fetchProfile(token);
  if(!next){
   // Token rejected, or the profile row is missing (a signup whose bootstrap
   // trigger failed). Either way this is not a signed-in user — say so.
   clearSession();setScope(GUEST_SCOPE);setAuth({status:"guest"});
   setAuthNotice(tr(lang,"algoYolApp.sessiya_tasdiqlanmadi_iltimos_qaytadan_kir"));
   setView("auth");
   return;
  }
  storeSession(token,remember,next.id,refreshToken);
  setScope(next.id);
  adoptLegacyInto(next.id);
  // Lessons finished before registering belong to the same person — carry them
  // into the new account once, then clear the guest namespace.
  if(adoptGuestInto(next.id))void syncUp(readLocalProgress());
  setAuth({status:"authenticated",profile:next});
  setAuthNotice("");
  void hydrateAccountState();
  if(next.preferred_language&&next.preferred_language!==lang)applyLang(next.preferred_language);
  window.dispatchEvent(new Event("algoyol-progress"));
  /* First visit of a brand-new account goes to the level check once. The flag
     is written here, not on the placement screen, so leaving that screen any
     way at all — finish, skip, back button — still counts as having been
     offered it. */
  if(isNew&&!readScoped("algoyol-onboarded")){writeScoped("algoyol-onboarded","1");go("placement")}else go("home");
 };

 const signOut=()=>{
  // Everything the previous learner did stays with the previous learner: the
  // account namespace is removed so the next person on this browser starts clean.
  const owner=profile?.id;
  clearSession();
  if(owner)dropScopeData(owner);
  setScope(GUEST_SCOPE);
  setAuth({status:"guest"});
  setAuthNotice("");
  window.dispatchEvent(new Event("algoyol-progress"));
  pushScreen({view:"home",unit:null});
 };

 const openRoadmap=(slug:string)=>{pushScreen({view:"roadmap",roadmap:slug,unit:null})};
 const openPerson=(handle:string)=>{pushScreen({view:"person",person:handle,unit:null})};
 /* A profile links to the problems it lists by bank id; an id the bank does not
    hold (a problem since removed) is simply not a link there. */
 const openProblemById=(id:string)=>{const p=bankProblems.find(x=>x.id===id);if(p)openProblem(p,true)};
 /* Answering a challenge. Every outcome here is the server's word: "ok" means
    a duel exists, and a refusal names its reason so the card can say what
    happened rather than just vanishing. */
 const pullDuel=async()=>{const next=await duelState();if(next&&"status" in next){setDuel(next);setDuelAt(Date.now())}};
 const onAcceptChallenge=async(id:string)=>{
  setDuelNotice("");
  const outcome=await acceptChallenge(id);
  if(outcome&&"ok" in outcome&&outcome.ok){await pullDuel();window.dispatchEvent(new Event(DUEL_EVENT));go("duel");return}
  const reason=outcome&&"error" in outcome?String(outcome.error):"";
  setDuelNotice(reason==="expired"?(tr(lang,"algoYolApp.chaqiriq_muddati_tugadi"))
   :reason==="already_taken"?(tr(lang,"algoYolApp.kech_qoldingiz_raqibni_boshqa_oyinchi_oldi"))
   :(tr(lang,"algoYolApp.chaqiriqni_qabul_qilib_bolmadi")));
  await pullDuel();
 };
 const onDeclineChallenge=async(id:string)=>{await declineChallenge(id);await pullDuel()};
 const pullInvites=async()=>{const next=await invitesState();if(next&&"incoming" in next){setInvites(next);setInvitesAt(Date.now())}};
 const onAcceptInvite=async(id:string)=>{
  setDuelNotice("");
  const outcome=await respondInvite(id,true);
  await pullInvites();
  if(outcome&&"ok" in outcome&&outcome.ok&&outcome.accepted){await pullDuel();window.dispatchEvent(new Event(DUEL_EVENT));go("duel");return}
  const reason=outcome&&"error" in outcome?String(outcome.error):"";
  setDuelNotice(reason==="expired"?tr(lang,"algoYolApp.chaqiriq_muddati_tugadi"):tr(lang,"algoYolApp.chaqiriqni_qabul_qilib_bolmadi"));
 };
 const onDeclineInvite=async(id:string)=>{await respondInvite(id,false);await pullInvites()};
 // OAuth / email-link return, consumed from the value captured at first render.
 useEffect(()=>{
  const ret=authReturn.current;
  authReturn.current=null;
  if(!ret)return;
  window.history.replaceState({},"",window.location.pathname);
  if(ret.kind==="token"){void enterSession(ret.token,true,false,ret.refresh||undefined);return}
  if(ret.kind==="error"){setAuthNotice(ret.message);setView("auth");return}
  // A PKCE authorisation code needs the verifier that produced its challenge.
  // We never issued one, so say so plainly rather than failing in silence.
  setAuthNotice(tr(lang,"algoYolApp.google_javobi_pkce_rejimida_qaytdi_adminis"));
  setView("auth");
 },[]);// eslint-disable-line react-hooks/exhaustive-deps
 const filtered=useMemo(()=>filter==="all"?problems:problems.filter(p=>p.difficulty===filter),[filter]);
 /* Opening a problem is one operation, and it was three: the list set the
    problem, the dashboard set it without the starter code, and the lesson set
    nothing at all — "Masalani yechish" pushed the problem screen and left
    whatever problem happened to be selected in place, so a learner solved the
    unit's problem and submitted it against a different one. */
 const openProblem=useCallback((p:BankProblem,push=false)=>{
  setActiveProblem(p);
  // Unsent work outranks the template. Anyone who left mid-solution and came
  // back — or refreshed — should find what they wrote, not a blank editor.
  const starter=starterFor(codeLang==="cpp20"?"cpp":"py");
  setCode(p.judge?(readDraft(p.judge,codeLang)??starter):starter);
  setVerdict("");
  if(push)pushScreen({view:"problem",problem:p.id});else pushScreen({view:"problem",problem:p.id});
 },[codeLang]);// eslint-disable-line react-hooks/exhaustive-deps

 /* Every keystroke goes to local storage against this problem and language, so
    a refresh, a crash or a closed tab all cost nothing. */
 const editCode=useCallback((next:string)=>{
  setCode(next);
  if(activeProblem.judge)writeDraft(activeProblem.judge,codeLang,next,starterFor(codeLang==="cpp20"?"cpp":"py"));
 },[activeProblem,codeLang]);

 /* Switching language is switching editors: each keeps its own draft. */
 const switchCodeLang=useCallback((next:"cpp20"|"python3")=>{
  setCodeLang(next);
  const starter=starterFor(next==="cpp20"?"cpp":"py");
  setCode(activeProblem.judge?(readDraft(activeProblem.judge,next)??starter):starter);
 },[activeProblem]);
 /* The lesson hands over a unit id; the problem it practises is that unit's
    own, wherever the unit lives. */
 const openUnitProblem=useCallback((unitId:string)=>{
  const unit=roadmapCatalog.flatMap(r=>r.units).find(u=>u.id===unitId);
  const p=unit?bankProblems.find(x=>x.id===unit.problemId||x.judge===unit.problemId):undefined;
  if(p)openProblem(p,true);else pushScreen({view:"problems"});
 },[openProblem]);// eslint-disable-line react-hooks/exhaustive-deps
 /* What a verdict says. Short while it is running — the judge streams tests as
    they settle, so "Tekshirilmoqda… 3/5" is a real count rather than a spinner
    — and specific when it lands: which test fell, the way a contest site says
    it, instead of a sentence that reads the same for every outcome. */
 const VERDICT_NAMES:Record<string,[string,string]>={ACCEPTED:["Qabul qilindi","Accepted"],WRONG_ANSWER:["Noto‘g‘ri javob","Wrong answer"],COMPILATION_ERROR:["Kompilyatsiya xatosi","Compilation error"],RUNTIME_ERROR:["Bajarilish xatosi","Runtime error"],TIME_LIMIT_EXCEEDED:["Vaqt chegarasi oshdi","Time limit exceeded"],MEMORY_LIMIT_EXCEEDED:["Xotira chegarasi oshdi","Memory limit exceeded"],JUDGE_ERROR:["Tekshiruvchi xatosi","Judge error"]};
 type JudgeReply={verdict?:string;test?:number;passed?:number;total?:number;runtimeMs?:number;memoryKb?:number;details?:string};
 const verdictLine=(r:JudgeReply)=>{
  const title=(VERDICT_NAMES[String(r.verdict)]||VERDICT_NAMES.JUDGE_ERROR)[lang==="uz"?0:1];
  const at=r.test?(lang==="uz"?` · ${r.test}-test`:` on test ${r.test}`):"";
  const stats=r.verdict==="ACCEPTED"
   ?` · ${r.passed}/${r.total} · ${r.runtimeMs} ms · ${r.memoryKb} KB`
   :r.total?` · ${r.passed??0}/${r.total}`:"";
  return `${title}${at}${stats}${r.details?`\n${String(r.details).slice(0,900)}`:""}`;
 };
 const judge=async()=>{
  if(!signed){setView("auth");return}
  if(!activeProblem.judge){setVerdict(tr(lang,"algoYolApp.bu_masala_uchun_tekshiruvchi_tez_orada_ula"));return}
  const judging=tr(lang,"algoYolApp.navbatda_testlar_tekshirilmoqda");
  setVerdict(judging);
  try{
   const response=await judgeFetch({problemId:activeProblem.judge,language:codeLang,sourceCode:code,stream:true});
   const refusal=judgeRefusal(response.status,lang);
   if(refusal){setVerdict(refusal);return}
   // Newline-delimited JSON: progress lines, then one result. A body we cannot
   // stream (an error response, a proxy that buffers) still parses as JSON.
   let r:JudgeReply|null=null;
   const reader=response.body?.getReader();
   if(reader){
    const decoder=new TextDecoder();let buffer="";
    for(;;){
     const {done,value}=await reader.read();
     if(value)buffer+=decoder.decode(value,{stream:true});
     for(let cut=buffer.indexOf("\n");cut>=0;cut=buffer.indexOf("\n")){
      const line=buffer.slice(0,cut).trim();buffer=buffer.slice(cut+1);
      if(!line)continue;
      let msg:{type?:string;settled?:number;total?:number}&JudgeReply;
      try{msg=JSON.parse(line)}catch{continue}
      if(msg.type==="progress")setVerdict(`${judging} ${msg.settled}/${msg.total}`);
      else if(msg.type==="result"||msg.verdict)r=msg;
     }
     if(done)break;
    }
   }else r=await response.json().catch(()=>null);
   if(!r){setVerdict(verdictLine({verdict:"JUDGE_ERROR"}));return}
   setVerdict(verdictLine(r));
  // The account's copy of the verdict (profile, solved count, access to other
  // people's code) is written by /api/judge itself; this is the local mark.
  markAttempt(activeProblem.judge,String(r.verdict||"")==="ACCEPTED");
 }catch{setVerdict(tr(lang,"algoYolApp.tekshiruvchi_bilan_aloqa_uzildi"))}};
 /* Contest team invitations follow the learner everywhere (see ./ContestInvites):
    accepting one opens the round they now help run. */
 const contestInvites=useContestInvites(signed);
 const openInvitedContest=(slug:string)=>pushScreen({view:"contests",contest:slug,contestTab:"problems",contestProblem:null,unit:null});
 const answerContestInvite=async(inv:{slug:string},accept:boolean)=>{const ok=await contestInvites.respond(inv as Parameters<typeof contestInvites.respond>[0],accept);if(ok&&accept)openInvitedContest(inv.slug);return ok};
 const zone=(["duel","leaderboard","contests"] as View[]).includes(view)?"compete":"learn";
 return <div className="shell" data-zone={zone}><SiteHeader lang={lang} view={view} go={v=>go(v as View)} signed={signed} authLoading={auth.status==="loading"} name={profile?.display_name||profile?.username||null} unread={unread} setLang={applyLang} onSignOut={signOut} onAuth={openAuth} bell={<InviteBell lang={lang} invites={contestInvites.invites} onAnswer={answerContestInvite} onOpen={openInvitedContest}/>} />
 {signed&&offerPlacement&&view!=="placement"&&<div className="placement-offer">
  <span className="po-ic" aria-hidden>◎</span>
  <span className="po-copy"><b>{tr(lang,"algoYolApp.darajangizni_aniqlaymizmi")}</b>
   <small>{tr(lang,"algoYolApp.14_ta_savol_6_daqiqa_bilgan_bosqichlaringi")}</small></span>
  <button className="primary" onClick={()=>go("placement")}>{tr(lang,"algoYolApp.boshlash")}</button>
  <button className="po-close" aria-label={tr(lang,"algoYolApp.yopish")}
   onClick={()=>{markSettledLocally();setOfferPlacement(false);void pushPlacementState({dismissed:true})}}>✕</button>
 </div>}
 <main className="main"><Suspense fallback={<BootLoading lang={lang}/>}>{(view==="problems"||view==="roadmaps"||view==="roadmap"||view==="leaderboard")&&<AdsterraBanner key={view} lang={lang}/>}{view==="home"&&(auth.status==="loading"?<ScreenLoading lang={lang}/>:signed&&profile?<><Dashboard lang={lang} profile={profile} go={go} openRoadmap={openRoadmap} onSelectProblem={p=>openProblem(p)}/></>:<Home lang={lang} go={go} openRoadmap={openRoadmap}/>)} {view==="roadmaps"&&<RoadmapHub lang={lang} role={role} openRoadmap={openRoadmap}/>} {view==="roadmap"&&<RoadmapExperience slug={selectedRoadmap} lang={lang} role={role} unitId={selectedUnit} onOpenUnit={id=>pushScreen({unit:id})} onBack={back} onPractice={openUnitProblem} onOpenProblem={(id:string)=>{const p=bankProblems.find(x=>x.id===id);if(p)openProblem(p,true)}}/>} {view==="problems"&&<Problems lang={lang} filter={filter} setFilter={setFilter} items={filtered} go={go} onSelect={p=>openProblem(p)}/>} {view==="problem"&&<Problem lang={lang} item={activeProblem} code={code} setCode={editCode} codeLang={codeLang} setCodeLang={switchCodeLang} verdict={verdict} submit={judge} onBack={back} go={go} signed={signed} onSection={sec=>pushScreen({view:sec})}/>} {view==="problem-submissions"&&<ProblemSubmissionsPage lang={lang} item={activeProblem} signed={signed} authLoading={auth.status==="loading"} verdict={verdict} onSection={sec=>pushScreen({view:sec})} onSignIn={()=>go("auth")} onReuse={(source,language)=>{switchCodeLang(language);editCode(source);pushScreen({view:"problem"})}}/>} {view==="duel"&&<DuelMatchmaking lang={lang} signed={signed} authLoading={auth.status==="loading"} needAuth={()=>go("auth")} onFinished={()=>{void refreshMe()}}/>} {view==="leaderboard"&&<Leaderboard lang={lang} me={profile} signed={signed} onOpenPerson={openPerson}/>} {view==="profile"&&(auth.status==="loading"?<ScreenLoading lang={lang}/>:profile?<ProfilePage lang={lang} profile={profile} onProfileChange={next=>setAuth({status:"authenticated",profile:next})} signOut={signOut} goAdmin={()=>go("admin")} goStats={()=>go("stats")} goUsers={()=>go("users")} goMessages={()=>go("messages")} isOwner={can(role,"user.manage_roles")} goRoadmaps={()=>go("roadmaps")} openRoadmap={openRoadmap} isStaff={can(role,"content.view_management")} goSiteFeed={()=>go("site-submissions")} goShopOrders={()=>go("shop-orders")} goTeacher={isTeacher(role)?()=>pushScreen({view:"teacher",sub:null,unit:null,contest:null}):undefined} onSection={sec=>pushScreen({view:sec==="submissions"?"person-submissions":sec==="duels"?"person-duels":"person-friends",person:profile.username})} onOpenPerson={openPerson} onOpenProblem={openProblemById}/>:<SignInRequired lang={lang} go={go} what="profile"/>)} {view==="auth"&&<AuthPage key={authIntent.n} intent={authIntent.mode} lang={lang} notice={authNotice} onAuthenticated={(token,remember,isNew,refreshToken)=>{void enterSession(token,remember,isNew,refreshToken)}}/>} {view==="placement"&&(auth.status==="loading"?<ScreenLoading lang={lang}/>:signed?<Placement lang={lang} signed={signed} onFinish={()=>go("roadmaps")} onRoadmap={openRoadmap}/>:<SignInRequired lang={lang} go={go} what="placement"/>)} {view==="admin"&&(auth.status==="loading"?<ScreenLoading lang={lang}/>:profile?<Admin lang={lang} profile={profile}/>:<SignInRequired lang={lang} go={go} what="admin"/>)} {(view==="person"||view==="person-submissions"||view==="person-duels"||view==="person-friends")&&(person?<PublicProfile key={person} lang={lang} username={person} section={view==="person-submissions"?"submissions":view==="person-duels"?"duels":view==="person-friends"?"friends":"overview"} meId={profile?.id||null} signedIn={signed} onBack={back} onSection={sec=>pushScreen({view:sec==="submissions"?"person-submissions":sec==="duels"?"person-duels":sec==="friends"?"person-friends":"person",person})} onOpenPerson={openPerson} onOpenProblem={openProblemById} onMessage={id=>{setMessageWith(id);go("messages")}} onMyProfile={()=>go("profile")} onSignIn={()=>go("auth")}/>:<ScreenLoading lang={lang}/>)} {view==="shop"&&<Shop lang={lang} signed={signed} authLoading={auth.status==="loading"} role={role} onOrders={()=>go("shop-orders")}/>} {view==="shop-orders"&&(auth.status==="loading"?<ScreenLoading lang={lang}/>:!profile?<SignInRequired lang={lang} go={go} what="profile"/>:can(role,"content.view_management")?<ShopOrders lang={lang} isOwner={role==="owner"} onBack={()=>go("profile")}/>:<div className="panel"><div className="notice notice-error">{tr(lang,"algoYolApp.bu_sahifa_faqat_ega_owner_roli_uchun")}</div></div>)} {view==="playground"&&<Playground lang={lang} signed={signed} onSignIn={()=>go("auth")}/>} {view==="contests"&&<Contests lang={lang} slug={contest} tab={contestTab} problemIdx={contestProblem} isOwner={role==="owner"} canCreate={role==="owner"||role==="admin"} signed={signed} onTab={tab=>pushScreen({view:"contests",contestTab:tab,contestProblem:null,unit:null})} onOpenContest={slug=>pushScreen({view:"contests",contest:slug,contestTab:"problems",contestProblem:null,unit:null})} onOpenList={()=>pushScreen({view:"contests",contest:null,contestTab:"problems",contestProblem:null,unit:null})} onOpenSubmissions={handle=>pushScreen({view:"person-submissions",person:handle,unit:null,contest:null})} onOpenProblem={openProblemById} onOpenContestProblem={(slug,idx)=>pushScreen({view:"contests",contest:slug,contestTab:"problem",contestProblem:idx,unit:null})} onEdit={slug=>pushScreen({view:"contests",contest:slug,contestTab:slug==="new"?"problems":"edit",contestProblem:null,unit:null})} onSignIn={()=>go("auth")} onPractice={()=>go("problems")} isTeacher={isTeacher(role)} onTeacher={()=>pushScreen({view:"teacher",sub:"exams",unit:null,contest:null})}/>} {view==="teacher"&&(auth.status==="loading"?<ScreenLoading lang={lang}/>:!profile?<SignInRequired lang={lang} go={go} what="profile"/>:isTeacher(role)?<Teacher lang={lang} sub={sub} onNavigate={s=>pushScreen({view:"teacher",sub:s,unit:null,contest:null})}/>:<div className="panel"><div className="notice notice-error">{tr(lang,"teacher.forbidden")}</div></div>)} {view==="exam"&&sub&&<Exam key={sub} lang={lang} code={sub} signed={signed} authLoading={auth.status==="loading"} onSignIn={()=>go("auth")} onTeacher={()=>pushScreen({view:"teacher",sub:"exams",unit:null,contest:null})}/>} {view==="notfound"&&<NotFound lang={lang} go={v=>go(v as View)}/>} {view==="friends"&&(auth.status==="loading"?<ScreenLoading lang={lang}/>:signed?<FriendsScreen lang={lang} onBack={()=>go("profile")} onOpenPerson={openPerson}/>:<SignInRequired lang={lang} go={go} what="profile"/>)} {view==="submissions"&&(auth.status==="loading"?<ScreenLoading lang={lang}/>:profile?<SubmissionsScreen lang={lang} userId={profile.id} who={profile.display_name||profile.username} isMe signedIn onBack={()=>go("profile")}/>:<SignInRequired lang={lang} go={go} what="profile"/>)} {view==="site-submissions"&&(auth.status==="loading"?<ScreenLoading lang={lang}/>:!profile?<SignInRequired lang={lang} go={go} what="profile"/>:can(role,"user.manage_roles")?<SiteSubmissions lang={lang} signedIn={signed} onBack={()=>go("profile")} onOpenPerson={openPerson}/>:<div className="panel"><div className="notice notice-error">{tr(lang,"algoYolApp.bu_sahifa_faqat_ega_owner_roli_uchun")}</div></div>)} {view==="duel-history"&&(auth.status==="loading"?<ScreenLoading lang={lang}/>:signed?<DuelHistoryScreen lang={lang} onBack={()=>go("profile")} onOpenPerson={openPerson}/>:<SignInRequired lang={lang} go={go} what="profile"/>)}  {view==="messages"&&(auth.status==="loading"?<ScreenLoading lang={lang}/>:profile?<Messages lang={lang} me={profile} openWith={messageWith} onOpened={()=>setMessageWith(null)} onUnreadChange={()=>{void refreshUnread()}} pulse={messagePulse} onOpenProfile={openPerson}/>:<SignInRequired lang={lang} go={go} what="messages"/>)} {view==="users"&&(auth.status==="loading"?<ScreenLoading lang={lang}/>:!profile?<SignInRequired lang={lang} go={go} what="users"/>:can(role,"user.manage_roles")?<UsersAdmin lang={lang} meId={profile.id} goProfile={()=>go("profile")} onMessage={id=>{setMessageWith(id);go("messages")}} onOpenProfile={openPerson} initialDay={usersDay} onDayConsumed={()=>setUsersDay(null)}/>:<div className="panel"><div className="notice notice-error">{tr(lang,"algoYolApp.bu_sahifa_faqat_ega_owner_roli_uchun")}</div></div>)} {view==="stats"&&(auth.status==="loading"?<ScreenLoading lang={lang}/>:!profile?<SignInRequired lang={lang} go={go} what="stats"/>:can(role,"stats.view")?<OwnerStats lang={lang} goProfile={()=>go("profile")} onPickDay={day=>{setUsersDay(day);go("users")}} onOpenPerson={openPerson}/>:<div className="panel"><div className="notice notice-error">{tr(lang,"algoYolApp.bu_sahifa_faqat_ega_owner_roli_uchun")}</div></div>)}{(view==="problems"||(view==="roadmap"&&selectedUnit))&&<AdsterraNative key={view+(selectedUnit||"")} lang={lang}/>}</Suspense></main>
 <MobileTabBar lang={lang} view={view} go={v=>go(v as View)} /><SiteFooter lang={lang} go={v=>go(v as View)} /><AdsterraGlobal view={view}/>
 {/* Above every screen: a challenge can arrive while the learner is halfway
     through a lesson, and five seconds is not long enough to go looking. */}
 <ChallengeOverlay lang={lang} challenge={duel?.challenge||null} serverNow={duel?.now||new Date().toISOString()}
  drawnAt={duelAt} notice={duelNotice} onAccept={id=>{void onAcceptChallenge(id)}}
  onDecline={id=>{void onDeclineChallenge(id)}} onExpire={()=>{void pullDuel()}}/>
 <InviteToast lang={lang} invites={contestInvites.invites} onAnswer={answerContestInvite} onOpen={openInvitedContest}/>
 <FriendInviteOverlay lang={lang} invite={signed&&!duel?.duel?invites?.incoming||null:null} serverNow={invites?.now||new Date().toISOString()}
  drawnAt={invitesAt} onAccept={id=>{void onAcceptInvite(id)}} onDecline={id=>{void onDeclineInvite(id)}} onExpire={()=>{void pullInvites()}}/>
 {signed&&duel?.status==="searching"&&!duelOnline&&<div className="duel-toast" role="status">{tr(lang,"algoYolApp.aloqa_uzildi_qayta_ulanmoqda")}</div>}
 </div>
}
/* Landing copy. The old page opened straight into a roadmap grid and a problem
   list, so a first-time visitor learned what AlgoYo'l *contains* but never what
   it is for or how it works. Every claim below is something the product
   actually does — the counts come from the catalogue, and the unlock rule and
   duel format are the real mechanics. */
const LAND={uz:{
 what:"AlgoYo‘l — o‘zbek tilidagi to‘liq algoritmlar maktabi. Tartibli yo‘l xaritasi, har bosqichda tekshiruv, haqiqiy kod tekshiruvchi va jonli duellar. Noldan olimpiada darajasigacha.",
 whyEyebrow:"Nega AlgoYo‘l",
 whyTitle:"Algoritmlarni ona tilingizda o‘rganing.",
 whyLede:"Algoritmlar bo‘yicha material ko‘p, lekin deyarli barchasi chet tilida va tarqoq. AlgoYo‘l shu ikkala muammoni yechadi: bilim o‘zbek tilida va bitta tartibli yo‘lga tizilgan.",
 why:[
  ["Ona tilida","Har bir dars — maqsad, intuitsiya, kod namunasi, keng tarqalgan xatolar va naqshlar — o‘zbek tilida yozilgan. Ingliz tili kerak bo‘lsa, bir tugma bilan almashtiring."],
  ["Tarqoq emas, tartibli","Nimani birinchi o‘rganishni o‘zingiz o‘ylab topmaysiz. Yo‘nalishlar bir-biriga bog‘langan: oldingisini tugatmasdan keyingisi ochilmaydi."],
  ["Bilim emas, ko‘nikma","O‘qib chiqish yetarli emas. Har bosqichda testdan o‘tasiz va masalani haqiqiy tekshiruvchida yechasiz — shundan keyingina keyingi bosqich ochiladi."],
 ],
 howEyebrow:"Qanday ishlaydi",
 howTitle:"To‘rt qadamli halqa",
 howLede:"Har bir bosqich shu to‘rt qadamdan iborat. Bittasini tashlab ketib bo‘lmaydi — tizim ataylab shunday qurilgan.",
 how:[
  ["O‘rganing","Darsni o‘qiysiz: maqsad, asosiy tushuncha, C++ va Python kodi, bosqichma-bosqich tahlil, keng tarqalgan xatolar."],
  ["Tekshiring","Qisqa test. Kamida 70% to‘plashingiz kerak — aks holda nazariyaga qaytasiz."],
  ["Yeching","Masalani yozib, tekshiruvchiga yuborasiz. Yashirin testlar, vaqt va xotira chegarasi — haqiqiy musobaqadagidek."],
  ["Bellashing","Tayyor bo‘lsangiz duelga chiqasiz: 30 daqiqa, 3 masala, Elo reyting."],
 ],
 ruleEyebrow:"Ochilish qoidasi",
 ruleTitle:"Keyingi bosqich qachon ochiladi?",
 ruleBody:"Bosqich faqat ikkala shart bajarilganda yopiladi: testda kamida 70% va masalada Accepted. Har bir isbot mavzu mahoratingizni 0 dan 1000 gacha shkalada oshiradi, bir xil ish uchun esa ikki marta ball berilmaydi.",
 ruleQuiz:"Test ≥ 70%",
 ruleSolve:"Masalada Accepted",
 ruleMastery:"Mahorat 0 → 1000",
 factsEyebrow:"Ichida nima bor",
 factsTitle:"Raqamlarda",
 facts:[["yo‘nalish","Asoslardan ilg‘or algoritmlargacha"],["bosqich","Har biri dars, test va masala"],["til","C++17 va Python 3"],["daqiqa","Duel uzunligi · 3 masala"]],
 ctaTitle:"Birinchi bosqichdan boshlang.",
 ctaBody:"Ro‘yxatdan o‘tmasdan ham darslarni o‘qishingiz mumkin. Progress, mahorat va reyting esa hisobingizga saqlanadi.",
 ctaPrimary:"O‘rganishni boshlash",
 ctaSecondary:"Hisob yaratish",
 ctaInTitle:"Keyingi bosqichga o‘ting.",
 ctaInBody:"Yo‘l xaritangiz sizni kutmoqda. Tayyor bo‘lsangiz, duelda bilimingizni sinab ko‘ring.",
 ctaInPrimary:"O‘rganishni davom ettirish",
 ctaInSecondary:"Duel maydoni",
 foundersTitle:"Asoschilar",
 foundersLede:"AlgoYo‘lni ikki nafar olimpiada dasturchisi quradi. Bu yerdagi har bir dars, masala va duel qoidasi o‘sha tayyorgarlik tajribasidan chiqqan.",
},en:{
 what:"AlgoYo‘l is a complete algorithms school in Uzbek. A structured roadmap, a check at every step, a real code judge, and live duels — from zero to olympiad level.",
 whyEyebrow:"Why AlgoYo‘l",
 whyTitle:"Learn algorithms in your own language.",
 whyLede:"There is no shortage of algorithms material — but almost all of it is in another language and scattered across dozens of sources. AlgoYo‘l fixes both: the knowledge is in Uzbek, and it is arranged into one ordered path.",
 why:[
  ["In Uzbek","Every lesson — goal, intuition, code in C++ and Python, common mistakes, patterns — is written in Uzbek. Switch to English with one button whenever you want."],
  ["Ordered, not scattered","You never have to guess what to learn next. The tracks are wired together: the next one stays locked until you finish what it builds on."],
  ["Skill, not just reading","Reading is not enough. Each unit makes you pass a check and solve a problem on a real judge before the next one opens."],
 ],
 howEyebrow:"How it works",
 howTitle:"A four-step loop",
 howLede:"Every unit is these four steps. None of them can be skipped — the system is built that way on purpose.",
 how:[
  ["Learn","Read the lesson: the goal, the core concept, C++ and Python examples, a step-by-step walkthrough, and the mistakes people actually make."],
  ["Check","A short quiz. You need at least 70% — below that, you go back to the theory."],
  ["Solve","Write the solution and submit it to the judge. Hidden tests, time and memory limits — the same as a real contest."],
  ["Duel","When you are ready, enter the arena: 30 minutes, 3 problems, an Elo rating."],
 ],
 ruleEyebrow:"The unlock rule",
 ruleTitle:"When does the next unit open?",
 ruleBody:"A unit closes only when both conditions are met: at least 70% on the quiz and an Accepted verdict on the problem. Every piece of evidence raises your mastery in that topic on a 0–1000 scale, and the same work is never counted twice.",
 ruleQuiz:"Quiz ≥ 70%",
 ruleSolve:"Problem Accepted",
 ruleMastery:"Mastery 0 → 1000",
 factsEyebrow:"What is inside",
 factsTitle:"In numbers",
 facts:[["tracks","From the basics to advanced algorithms"],["units","Each with a lesson, a quiz and a problem"],["languages","C++17 and Python 3"],["minutes","Duel length · 3 problems"]],
 ctaTitle:"Start with the first unit.",
 ctaBody:"You can read the lessons without registering. Progress, mastery and rating are saved to your account.",
 ctaPrimary:"Start learning",
 ctaSecondary:"Create an account",
 ctaInTitle:"On to the next unit.",
 ctaInBody:"Your roadmap is waiting. When you feel ready, put it to the test in the arena.",
 ctaInPrimary:"Continue learning",
 ctaInSecondary:"Duel arena",
 foundersTitle:"Founders",
 foundersLede:"AlgoYo‘l is built by two competitive programmers. Every lesson, problem and duel rule here comes out of that training.",
}};

/* The two people behind the platform, with what they have actually won.
 *
 * Kept here beside LAND rather than in the message catalogue because an award
 * is a pair -- a rank and an event -- and splitting that pair across two JSON
 * files would let a rank drift away from the event it belongs to. The `tone`
 * only picks the colour of the rank chip; it carries no other meaning. */
type Award={tone:"gold"|"silver"|"bronze";rank:{uz:string;en:string};event:{uz:string;en:string}};
const FOUNDERS:{name:string;role:{uz:string;en:string};awards:Award[]}[]=[
 {name:"Muxammadali",
  role:{uz:"Hammuassis",en:"Co-founder"},
  awards:[
   {tone:"bronze",rank:{uz:"Bronza",en:"Bronze"},event:{uz:"Info Cup 2025",en:"Info Cup 2025"}},
   {tone:"bronze",rank:{uz:"Bronza",en:"Bronze"},
    event:{uz:"Al-Xorazmiy xalqaro matematika va informatika olimpiadasi",
           en:"Al-Khwarizmi International Mathematics and Informatics Olympiad"}},
   {tone:"gold",rank:{uz:"1-o‘rin",en:"1st place"},
    event:{uz:"Respublika informatika olimpiadasi",en:"National Informatics Olympiad"}},
   {tone:"silver",rank:{uz:"2-o‘rin",en:"2nd place"},
    event:{uz:"Digital Generation tanlovi, respublika bosqichi",
           en:"Digital Generation Contest, republican stage"}},
  ]},
 {name:"Ozodbek",
  role:{uz:"Hammuassis",en:"Co-founder"},
  awards:[
   {tone:"silver",rank:{uz:"Kumush",en:"Silver"},
    event:{uz:"Al-Xorazmiy xalqaro matematika va informatika olimpiadasi",
           en:"Al-Khwarizmi International Mathematics and Informatics Olympiad"}},
   {tone:"bronze",rank:{uz:"Bronza",en:"Bronze"},event:{uz:"Info Cup 2025",en:"Info Cup 2025"}},
   {tone:"silver",rank:{uz:"2-o‘rin",en:"2nd place"},event:{uz:"MSITF",en:"MSITF"}},
   {tone:"gold",rank:{uz:"1-o‘rin",en:"1st place"},event:{uz:"STEM Republic",en:"STEM Republic"}},
   {tone:"bronze",rank:{uz:"3-o‘rin × 2",en:"3rd place × 2"},
    event:{uz:"STEM Republic",en:"STEM Republic"}},
  ]},
];

/* The explanation of what AlgoYo'l is and how it works is not marketing that
   stops being true once you register — the unlock rule and the mastery scale
   are the mechanics a learner lives inside. So the introduction is split from
   the guest hero and shown in both states: a guest gets hero + introduction, a
   signed-in learner gets their dashboard first and the same introduction below
   it. Only the pieces that would contradict the state change: the marketing
   hero and the "create an account" call to action. */
/* The four-step loop. Numbered because the order is the mechanic — this is the
   one place on the site where a number is allowed to be decoration-adjacent,
   because it is not decoration. Laid out as a ring that closes back on itself,
   since that is what the loop actually does. */
/* The signed-in home. A learner who has an account does not need the pitch —
   they need the answer to "where was I", which is why the marketing sections
   are replaced rather than merely re-headed. Left column: what to do next.
   Right column: how it is going, and the same path drawing from the landing
   page, now filled in with their real progress. */
function Dashboard({lang,profile,go,openRoadmap,onSelectProblem}:{
 lang:Lang;profile:Profile;go:(v:View)=>void;openRoadmap:(slug:string)=>void;
 onSelectProblem:(p:BankProblem)=>void;
}){
 const uz=lang==="uz";
 const nodes=useSpine(lang);

 /* Practice is suggested from the weakest topics rather than from the top of
    the bank: a recommendation that ignores what you are bad at is just a list. */
 const suggestions=useMemo(()=>{
  const mastery=loadMastery();
  const weakest=[...new Set(problems.map(p=>p.topic))]
   .sort((a,b)=>masteryOf(a)-masteryOf(b))
   .slice(0,3);
  const unsolved=problems.filter(p=>mastery.evidence[`problem:${p.id}`]===undefined);
  const picked=weakest.flatMap(topic=>unsolved.filter(p=>p.topic===topic).slice(0,2));
  return (picked.length?picked:unsolved).slice(0,4);
 },[]);

 const done=nodes.reduce((n,x)=>n+x.done,0);
 const total=nodes.reduce((n,x)=>n+x.units,0);

 return <>
  <ContinueHero lang={lang} profile={profile} go={v=>go(v as View)} openRoadmap={openRoadmap}/>
  <section className="dash">
   <div className="dash-main">
    <div className="section-head">
     <h2>{tr(lang,"algoYolApp.sizga_tavsiya_etilgan_masalalar")}</h2>
     <a className="see-all" href="/problems" onClick={linkTo(()=>go("problems"))}>{tr(lang,"algoYolApp.barchasini_korish")}</a>
    </div>
    {suggestions.length
     ? <ProblemList lang={lang} items={suggestions} onSelect={onSelectProblem}/>
     : <EmptyState lang={lang} icon="sparkle"
        title={tr(lang,"algoYolApp.tavsiya_qoldi_emas")}
        body={tr(lang,"algoYolApp.bankdagi_masalalarni_yechib_boldingiz_duel")}
        action={{label:tr(lang,"algoYolApp.duel_topish"),onClick:()=>go("duel")}}/>}
   </div>

   <aside className="dash-side">
    <div className="panel dash-path">
     <div className="dash-path-top">
      <h3>{tr(lang,"algoYolApp.sizning_yolingiz")}</h3>
      <span className="muted">{done}/{total}</span>
     </div>
     <RoadmapGraph lang={lang} nodes={nodes} onOpen={openRoadmap} animate={false}/>
     <a className="see-all" href="/roadmaps" onClick={linkTo(()=>go("roadmaps"))}>
      {tr(lang,"algoYolApp.barcha_yonalishlar")}
     </a>
    </div>
   </aside>
  </section>
 </>;
}

/* Learn · check · solve · duel — one drawn icon per step of the loop. */
const LOOP_ICONS=[
 "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15ZM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8M8 11h6",
 "M9 11.5l2.2 2.2L15.5 9.5M12 3l7 3v5.5c0 4.4-3 8.2-7 9.5-4-1.3-7-5.1-7-9.5V6l7-3Z",
 "m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14",
 "M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2M14.5 6.5 18 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3M3 19l2 2",
];
function LandingLoop({lang}:{lang:Lang}){
 const L=LAND[lang];
 return <section className="lp-block">
  <div className="section-head"><h2>{L.howTitle}</h2></div>
  <p className="lp-lede muted">{L.howLede}</p>
  <ol className="loop">{L.how.map(([title,body],i)=>
   <li className="loop-step" key={title}>
    <span className="loop-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={LOOP_ICONS[i]}/></svg><i>{i+1}</i></span>
    <b>{title}</b>
    <span className="muted">{body}</span>
   </li>)}
   <li className="loop-back" aria-hidden>{tr(lang,"algoYolApp.va_yana_boshidan")}</li>
  </ol>
 </section>;
}

function LandingBrowse({lang,go,openRoadmap}:{lang:Lang;go:(v:View)=>void;openRoadmap:(slug:string)=>void}){
 const t=copy[lang];
 return <section className="lp-block">
  <div className="section-head">
   <h2>{t.featured}</h2>
   <a className="see-all" href="/roadmaps" onClick={linkTo(()=>go("roadmaps"))}>{t.all}</a>
  </div>
  {/* Six, not three: three cards read as a sample, six read as a catalogue —
      and the catalogue is the product. */}
  <RoadGrid lang={lang} roads={allRoads.slice(0,6)} openRoadmap={openRoadmap}/>
 </section>;
}

/* Who is behind this. It sits after the catalogue and before the call to
   action: a visitor who has just seen what is on offer is the one asking who
   made it, and the answer is the last thing they read before the sign-up. */
function LandingFounders({lang}:{lang:Lang}){
 const L=LAND[lang];
 return <section className="lp-block">
  <div className="section-head"><h2>{L.foundersTitle}</h2></div>
  <p className="lp-lede muted">{L.foundersLede}</p>
  <div className="founders">{FOUNDERS.map(f=>
   <article className="founder" key={f.name}>
    <div className="founder-head">
     <span className="founder-mark" aria-hidden>{f.name.slice(0,1)}</span>
     <span className="founder-who">
      <b>{f.name}</b>
      <span className="muted">{f.role[lang]}</span>
     </span>
    </div>
    <ul className="founder-awards">{f.awards.map((a,i)=>
     <li key={`${a.event[lang]}-${i}`}>
      <span className={`award-rank award-${a.tone}`}>{a.rank[lang]}</span>
      <span className="award-event">{a.event[lang]}</span>
     </li>)}
    </ul>
   </article>)}
  </div>
 </section>;
}

function LandingCta({lang,go,signed}:{lang:Lang;go:(v:View)=>void;signed:boolean}){
 const L=LAND[lang];
 return <section className="lp-cta">
  <div>
   <h2>{signed?L.ctaInTitle:L.ctaTitle}</h2>
   <p className="muted">{signed?L.ctaInBody:L.ctaBody}</p>
  </div>
  <button className="primary" onClick={()=>go("roadmaps")}>{signed?L.ctaInPrimary:L.ctaPrimary}</button>
 </section>;
}

function Home({lang,go,openRoadmap}:{lang:Lang,go:(v:View)=>void,openRoadmap:(slug:string)=>void}){
 const t=copy[lang],L=LAND[lang];
 const nodes=useSpine(lang);
 return <>
  <section className="hero">
   <div className="hero-copy">
    {/* No eyebrow label above the heading, and no single word painted a
        different colour: the emphasis is carried by size and weight. */}
    <h1>{tr(lang,"algoYolApp.algoritmlarni_ona_tilingizda_organing_va_b")}</h1>
    <p>{L.what}</p>
    <div className="hero-cta">
     <button className="primary" onClick={()=>go(t.start==="Start learning"?"roadmaps":"roadmaps")}>{t.start}</button>
     <a className="text-link" href="/duel" onClick={linkTo(()=>go("duel"))}>{t.arena}</a>
    </div>
    <PlatformStats lang={lang}/>
   </div>
   <div className="hero-graph">
    <div className="hero-stage"><RoadmapGraph lang={lang} nodes={nodes} onOpen={openRoadmap}/></div>
    {/* Two glimpses of the product at work, decorative: a verdict from the
        judge and a duel clock — what the roadmap leads to. */}
    <div className="hero-float hero-float-verdict" aria-hidden="true">
     <span className="hf-ic hf-ok"><svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg></span>
     <span><b>{lang==="uz"?"Qabul qilindi":"Accepted"}</b><small className="mono">15 ms · 3.2 MB</small></span>
     <span className="hf-delta mono">+12</span>
    </div>
    <div className="hero-float hero-float-duel" aria-hidden="true">
     <span className="hf-ic hf-duel"><svg viewBox="0 0 24 24"><path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M14.5 6.5 18 3h3v3l-3.5 3.5M5 14l4 4M7 17l-3 3"/></svg></span>
     <span><b>{lang==="uz"?"Duel":"Duel"}</b><small className="mono">2 : 1 · 24:13</small></span>
    </div>
   </div>
  </section>
  <LandingLoop lang={lang}/>
  <LandingBrowse lang={lang} go={go} openRoadmap={openRoadmap}/>
  <LandingFounders lang={lang}/>
  <LandingCta lang={lang} go={go} signed={false}/>
 </>;
}

/* Real platform numbers only, on one line under the hero rather than in a
   section of their own — four large digits do not need a heading to introduce
   them. The learner count is shown only once it is worth showing: a public
   "5 registered" argues against the product it is meant to sell. */
function PlatformStats({lang}:{lang:Lang}){
 const [learners,setLearners]=useState<number|null>(null);
 useEffect(()=>{let live=true;fetchLearnerCount().then(n=>{if(live)setLearners(n)});return()=>{live=false}},[]);
 const size=useMemo(()=>roadmapCatalogSize(),[]);
 const uz=lang==="uz";
 return <div className="hero-facts">
  <span><b>{size.tracks}</b> {tr(lang,"algoYolApp.yonalish")}</span>
  <span><b>{size.units}</b> {tr(lang,"algoYolApp.bosqich")}</span>
  <span><b>C++</b> {tr(lang,"algoYolApp.va_python")}</span>
  {learners!==null&&learners>=500&&
   <span><b>{String(learners).replace(/\B(?=(\d{3})+(?!\d))/g," ")}</b> {tr(lang,"algoYolApp.oquvchi")}</span>}
 </div>;
}

/* Roadmap cards. The whole card is the link — an "Open" button inside a card
   that is already clickable gives the reader two targets for one destination
   and makes them decide which is real. Progress is mandatory here: this is a
   learning platform, so "6/15" is the most useful thing the card can say, and
   the old card said everything except that. */
function RoadGrid({lang,roads,openRoadmap}:{lang:Lang,roads:typeof allRoads,openRoadmap:(slug:string)=>void}){
 const [progress,setProgress]=useState(emptyProgress);
 const mastery=useMastery();
 useEffect(()=>{
  const read=()=>setProgress(readLocalProgress());
  read();window.addEventListener("algoyol-progress",read);
  return()=>window.removeEventListener("algoyol-progress",read);
 },[]);
 return <div className="grid">{roads.map(r=>{
  const road=roadmapCatalog.find(x=>x.slug===r.slug);
  const total=road?road.units.length:r.units;
  const done=road?road.units.filter(u=>unitDone(progress,u)).length:0;
  const status=road?roadmapStatus(road,progress,mastery):"available";
  return <a className={`road-card road-${status}`} key={r.slug} href={`/roadmaps/${r.slug}`}
   onClick={linkTo(()=>openRoadmap(r.slug))}>
   <span className="road-top">
    <span className="road-icon" style={{background:r.color}}>{r.icon}</span>
    {status==="locked"&&<span className="road-lock" aria-hidden><LockIcon/></span>}
    {status==="completed"&&<span className="road-done" aria-hidden>✓</span>}
   </span>
   <h3>{lang==="uz"?r.uz:r.en}</h3>
   <p className="muted">{lang==="uz"?r.descUz:r.descEn}</p>
   <ProgressBar done={done} total={total}/>
   <span className="road-meta">
    <span>{done}/{total} {tr(lang,"algoYolApp.bosqich")}</span>
    <span className="road-level">{r.level}</span>
   </span>
  </a>;
 })}</div>;
}

function ProblemList({lang,items,onSelect}:{lang:Lang;items:BankProblem[];onSelect:(p:BankProblem)=>void}){
 const mastery=loadMastery(),statuses=loadProblemStatuses();
 return <div className="problem-list">{items.map(p=>{
  const state=mastery.evidence[`problem:${p.id}`]!==undefined?"solved":(statuses[p.judge||""]||"unsolved");
  const solved=state==="solved";
  return <a className="problem-row" key={p.id} href={`/problem/${p.id}`}
   onClick={linkTo(()=>onSelect(p))}>
   <span className={`pb-status ${state}`} aria-hidden>{solved?"✓":state==="attempted"?"✕":"○"}</span>
   <span className="num mono">{p.id}</span>
   <span className="problem-name">{lang==="uz"?p.uz:p.en}</span>
   <span className="rating-chip mono" style={{color:ratingColor(p.rating||1200)}}>{p.rating||1200}</span>
   <span className={`difficulty ${p.difficulty}`}>{p.difficulty.toUpperCase()}</span>
   <span className="tag">{p.tag}</span>
  </a>;
 })}</div>;
}

/* The problem bank. Two hundred rows are scanned, not read, so this is a table
   with a filter rail beside it rather than a grid of cards — cards spend most
   of their area on padding, which is the one thing a scanner does not need.
   The filters live in the address bar, so a filtered view is a link somebody
   can send to a friend. */
/* 1 … 4 5 [6] 7 8 … 14: the first, the last, and two either side of here. */
function Pager({lang,page,pages,from,to,total,onPage}:{lang:Lang;page:number;pages:number;from:number;to:number;total:number;onPage:(n:number)=>void}){
 const uz=lang==="uz";
 const nums:(number|"…")[]=[];
 for(let n=1;n<=pages;n++){
  if(n===1||n===pages||Math.abs(n-page)<=2)nums.push(n);
  else if(nums[nums.length-1]!=="…")nums.push("…");
 }
 return <nav className="pb-pager" aria-label={uz?"Sahifalar":"Pages"}>
  <span className="pb-pager-range mono">{from}–{to} / {total}</span>
  <div className="pb-pager-btns">
   <button type="button" disabled={page<=1} onClick={()=>onPage(page-1)} aria-label={uz?"Oldingi sahifa":"Previous page"}>‹</button>
   {nums.map((n,i)=>n==="…"?<span key={`gap${i}`} className="pb-pager-gap">…</span>
    :<button type="button" key={n} className={n===page?"active":""} aria-current={n===page?"page":undefined} onClick={()=>onPage(n)}>{n}</button>)}
   <button type="button" disabled={page>=pages} onClick={()=>onPage(page+1)} aria-label={uz?"Keyingi sahifa":"Next page"}>›</button>
  </div>
 </nav>;
}

function Problems({lang,filter,setFilter,items,go,onSelect}:{lang:Lang,filter:string,setFilter:(x:string)=>void,items:BankProblem[],go:(v:View)=>void,onSelect:(p:BankProblem)=>void}){
 const uz=lang==="uz";
 const [topic,setTopic]=useState("all"),[query,setQuery]=useState(""),[solvedOnly,setSolvedOnly]=useState<"all"|"solved"|"unsolved">("all");
 /* Fifty to a page. All 684 rows at once made /problems a 370 KB page that a
    phone laid out row by row; a new filter starts again from page one. */
 const [page,setPage]=useState(1);
 const [mastery,setMastery]=useState(()=>({evidence:{} as Record<string,number>}));
 const [statuses,setStatuses]=useState<StatusMap>({});
 useEffect(()=>{
  const read=()=>{setMastery(loadMastery());setStatuses(loadProblemStatuses())};
  read();window.addEventListener("algoyol-progress",read);
  return()=>window.removeEventListener("algoyol-progress",read);
 },[]);

 /* Read the filters out of the URL once, then write every change back. The
    query string is the state: reloading a filtered list must not silently
    reset it, and neither should sharing it. */
 useEffect(()=>{
  /* Deferred to a microtask rather than run in the effect body: this is the
     one place the URL is allowed to overwrite state, and doing it inline makes
     the very first render a discarded one. */
  /* Read the address NOW, apply it a microtask later. The effect below writes
     the filter state back into the URL and runs before this microtask does —
     so reading location.search inside the microtask read a URL that had
     already been rewritten to a bare /problems from the default state, and
     every shared or bookmarked filter link arrived unfiltered. */
  const q=new URLSearchParams(window.location.search);
  const t=q.get("topic"),d=q.get("difficulty"),st=q.get("status"),k=q.get("q"),pg=Number(q.get("page"));
  void Promise.resolve().then(()=>{
   if(t)setTopic(t); if(d)setFilter(d); if(k)setQuery(k); if(pg>1)setPage(Math.floor(pg));
   if(st==="solved"||st==="unsolved")setSolvedOnly(st);
  });
 },[]);// eslint-disable-line react-hooks/exhaustive-deps
 useEffect(()=>{
  const q=new URLSearchParams();
  if(topic!=="all")q.set("topic",topic);
  if(filter!=="all")q.set("difficulty",filter);
  if(solvedOnly!=="all")q.set("status",solvedOnly);
  if(query.trim())q.set("q",query.trim());
  if(page>1)q.set("page",String(page));
  const search=q.toString();
  window.history.replaceState(window.history.state,"",`/problems${search?`?${search}`:""}`);
 },[topic,filter,solvedOnly,query,page]);

 const topics=useMemo(()=>[...new Set(problems.map(p=>p.topic))],[]);
 const topicCount=useMemo(()=>{const m=new Map<string,number>();problems.forEach(p=>m.set(p.topic,(m.get(p.topic)||0)+1));return m},[]);
 /* The topic list scrolls inside the sidebar; the fades say which way there is more. */
 const topicsRef=useRef<HTMLDivElement>(null),topicsClicked=useRef(false);
 const [topicsEdge,setTopicsEdge]=useState({up:false,down:false});
 const syncTopicsEdge=()=>{const el=topicsRef.current;if(!el)return;
  const up=el.scrollTop>2,down=el.scrollTop+el.clientHeight<el.scrollHeight-2;
  setTopicsEdge(e=>e.up===up&&e.down===down?e:{up,down})};
 /* Keep the chosen topic visible (e.g. arriving from ?topic=…) by moving only
    the list — scrollIntoView would drag the page along too. It jumps for a
    topic that came from the URL and glides only after a click. Skipped while
    the list is not a scroller (phone layout, or the stylesheet not in yet);
    the resize observer retries once it is. */
 const revealTopic=()=>{
  const el=topicsRef.current,b=el?.querySelector<HTMLElement>("button.active");if(!el||!b)return;
  if(getComputedStyle(el).overflowY==="visible")return;
  const top=b.offsetTop-el.offsetTop,bottom=top+b.offsetHeight,fade=40;
  if(top<el.scrollTop+fade||bottom>el.scrollTop+el.clientHeight-fade)
   el.scrollTo({top:top-(el.clientHeight-b.offsetHeight)/2,behavior:topicsClicked.current?"smooth":"instant"});
 };
 const pickTopic=(tp:string)=>{topicsClicked.current=true;setTopic(tp);setPage(1)};
 useEffect(()=>{
  const el=topicsRef.current;if(!el)return;
  const check=()=>{revealTopic();syncTopicsEdge()};
  check();
  const ro=new ResizeObserver(check);ro.observe(el);return()=>ro.disconnect();
 },[]);// eslint-disable-line react-hooks/exhaustive-deps
 useEffect(()=>{revealTopic();syncTopicsEdge()},[topic]);// eslint-disable-line react-hooks/exhaustive-deps
 const topicName=(slug:string)=>{const r=roadmapCards.find(x=>x.slug===slug);return r?(uz?r.uz:r.en):slug};
 /* Green means accepted, red means sent and not accepted yet, and nothing
    means never attempted. Mastery evidence still counts as solved so a solve
    from before submissions were synced does not lose its tick. */
 const statusOf=(p:BankProblem):"solved"|"attempted"|"unsolved"=>
  mastery.evidence[`problem:${p.id}`]!==undefined?"solved":(statuses[p.judge||""]||"unsolved");
 const isSolved=(p:BankProblem)=>statusOf(p)==="solved";
 const shown=useMemo(()=>{
  const k=query.trim().toLowerCase();
  return items.filter(p=>
   (topic==="all"||p.topic===topic)&&
   (solvedOnly==="all"||(solvedOnly==="solved")===isSolved(p))&&
   (!k||`${p.id} ${p.uz} ${p.en} ${p.tag}`.toLowerCase().includes(k)));
 },[items,topic,solvedOnly,query,mastery]);// eslint-disable-line react-hooks/exhaustive-deps

 const clear=()=>{setTopic("all");setFilter("all");setSolvedOnly("all");setQuery("");setPage(1)};
 const PAGE=50,pages=Math.max(1,Math.ceil(shown.length/PAGE)),current=Math.min(page,pages);
 const visible=shown.slice((current-1)*PAGE,current*PAGE);
 const resultsRef=useRef<HTMLDivElement>(null);
 const goPage=(n:number)=>{setPage(n);resultsRef.current?.scrollIntoView({behavior:"smooth",block:"start"})};
 const dirty=topic!=="all"||filter!=="all"||solvedOnly!=="all"||!!query.trim();

 return <>
  <div className="page-head">
   <div>
    <h1 className="page-title">{tr(lang,"algoYolApp.masalalar")}</h1>
    <p className="muted">{tr(lang,"algoYolApp.har_bir_yechim_mavzu_mahoratiga_otadi")}</p>
   </div>
   <span className="tag">{shown.length} / {problems.length}</span>
  </div>

  <div className="pb-layout">
   <aside className="pb-filters">
    <input className="rm-search" value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}}
     placeholder={tr(lang,"algoYolApp.masala_qidirish")} aria-label={tr(lang,"algoYolApp.masala_qidirish_2")}/>

    <div className="pb-group">
     <h3>{tr(lang,"algoYolApp.holat")}</h3>
     {/* Toggles: clicking the active chip clears it, so no "all" chip is needed. */}
     <div className="pb-chips">{(["solved","unsolved"] as const).map(f=>
      <button key={f} className={solvedOnly===f?"active":""} aria-pressed={solvedOnly===f} onClick={()=>{setSolvedOnly(solvedOnly===f?"all":f);setPage(1)}}>
       {f==="solved"?(tr(lang,"algoYolApp.yechilgan")):(tr(lang,"algoYolApp.yechilmagan"))}
      </button>)}</div>
    </div>

    <div className="pb-group">
     <h3>{tr(lang,"algoYolApp.qiyinlik")}</h3>
     <div className="pb-chips">{["easy","medium","hard","insane"].map(f=>
      <button key={f} className={filter===f?"active":""} aria-pressed={filter===f} onClick={()=>{setFilter(filter===f?"all":f);setPage(1)}}>{f}</button>)}</div>
    </div>

    <div className="pb-group pb-topics-group">
     <h3>{tr(lang,"algoYolApp.mavzu")}</h3>
     <div ref={topicsRef} onScroll={syncTopicsEdge}
      className={`pb-topics${topicsEdge.up?" fade-up":""}${topicsEdge.down?" fade-down":""}`}>
      <button className={topic==="all"?"active":""} onClick={()=>pickTopic("all")}>
       <span>{tr(lang,"algoYolApp.barcha_mavzu")}</span><small>{problems.length}</small>
      </button>
      {topics.map(tp=><button key={tp} className={topic===tp?"active":""} onClick={()=>pickTopic(tp)}>
       <span>{topicName(tp)}</span><small>{topicCount.get(tp)}</small>
      </button>)}
     </div>
    </div>

    {dirty&&<button className="ghost pb-clear" onClick={clear}>{tr(lang,"algoYolApp.filtrlarni_tozalash")}</button>}
   </aside>

   <div className="pb-results" ref={resultsRef}>
    {/* Your standing in the bank, by difficulty, and a way to just start. */}
    {(()=>{
     const DIFFS=["easy","medium","hard","insane"] as const;
     const by=DIFFS.map(d=>{const all=problems.filter(p=>p.difficulty===d);return {d,total:all.length,solved:all.filter(isSolved).length}});
     const solvedAll=by.reduce((n,x)=>n+x.solved,0),C=2*Math.PI*22;
     const pickRandom=()=>{const pool=shown.filter(p=>!isSolved(p));const from=pool.length?pool:shown;if(from.length)onSelect(from[Math.floor(Math.random()*from.length)])};
     return <section className="pb-progress">
      <div className="pb-ring">
       <svg viewBox="0 0 52 52" aria-hidden><circle cx="26" cy="26" r="22"/><circle cx="26" cy="26" r="22" className="on" strokeDasharray={C} strokeDashoffset={C*(1-solvedAll/Math.max(1,problems.length))}/></svg>
       <span><b className="mono">{solvedAll}</b><small>/{problems.length}</small></span>
      </div>
      <div className="pb-diffs">{by.map(x=>
       <div key={x.d} className={`pb-diff ${x.d}`}>
        <span className="pb-diff-top"><span>{x.d}</span><b className="mono">{x.solved}<small>/{x.total}</small></b></span>
        <span className="pb-diff-bar"><i style={{width:`${x.total?Math.max(x.solved?3:0,(x.solved/x.total)*100):0}%`}}/></span>
       </div>)}
      </div>
      <button className="secondary pb-random" onClick={pickRandom} disabled={!shown.length}
       title={uz?"Joriy filtrlardan tasodifiy yechilmagan masala":"A random unsolved problem from the current filters"}>
       <svg viewBox="0 0 24 24" aria-hidden><path d="M4 4h16v16H4zM8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/></svg>
       {uz?"Tasodifiy masala":"Random problem"}
      </button>
     </section>;
    })()}
    {shown.length
     ? <table className="pb-table">
        <thead><tr>
         <th className="pb-th-status"><span className="sr-only">{tr(lang,"algoYolApp.holat")}</span></th>
         <th>{tr(lang,"algoYolApp.masala")}</th>
         <th className="pb-th-rating">{tr(lang,"algoYolApp.reyting_2")}</th>
         <th className="pb-th-topic">{tr(lang,"algoYolApp.mavzu")}</th>
        </tr></thead>
        <tbody>{visible.map(p=>{
         const status=statusOf(p),solved=status==="solved";
         const statusLabel=solved?tr(lang,"algoYolApp.yechilgan")
          :status==="attempted"?(uz?"Urinilgan — hali yechilmagan":"Attempted — not solved yet")
          :tr(lang,"algoYolApp.yechilmagan");
         return <tr key={p.id} className={status==="unsolved"?"":status} onClick={()=>onSelect(p)} tabIndex={0}
          onKeyDown={e=>{if(e.key==="Enter"){e.preventDefault();onSelect(p)}}}>
          <td><span className={`pb-status ${status}`} aria-label={statusLabel} title={statusLabel}>{solved?"✓":status==="attempted"?"✕":"○"}</span></td>
          <td><span className="pb-id mono">{p.id}</span><span className="pb-name" style={{color:ratingColor(p.rating||1200)}}>{uz?p.uz:p.en}</span>
           <span className={`difficulty ${p.difficulty}`}>{p.difficulty.toUpperCase()}</span></td>
          <td className="mono pb-rating" style={{color:ratingColor(p.rating||1200)}}>{p.rating||1200}</td>
          <td className="pb-topic"><span className="tag">{p.tag}</span></td>
         </tr>;
        })}</tbody>
       </table>
     : <EmptyState lang={lang} icon="search"
        title={tr(lang,"algoYolApp.bu_filtrlarga_mos_masala_yoq")}
        body={tr(lang,"algoYolApp.qidiruvni_qisqartiring_yoki_mavzu_filtrini")}
        action={{label:tr(lang,"algoYolApp.filtrlarni_tozalash"),onClick:clear}}/>}
    {pages>1&&<Pager lang={lang} page={current} pages={pages} from={(current-1)*PAGE+1} to={Math.min(current*PAGE,shown.length)} total={shown.length} onPage={goPage}/>}
   </div>
  </div>
 </>;
}

/* The limits were written into the page as the literal text "1 s · 256 MB".
   Every problem in the bank happened to allow 1000 ms, so the constant and the
   data agreed and nothing looked wrong. They no longer do: the heavier
   problems are given 2 or 3 seconds, and a statement whose constraints argue
   about what fits in the time limit has to show the real one. */
const fmtLimits=(p:BankProblem)=>{
 const ms=p.timeLimitMs??1000;
 const secs=ms%1000===0?String(ms/1000):(ms/1000).toFixed(1);
 return `${secs} s · ${p.memoryMb??256} MB`;
};

/* The problem and your submissions to it are two addresses —
   /problem/A02 and /problem/A02/submissions — the way Codeforces splits a
   problem from "My submissions". The history used to sit under the editor,
   where it grew a screen longer with every attempt and pushed itself out of
   sight; a tab under the title is where a solver looks for it, and a real href
   means a modified click opens it in a new browser tab. */
type ProblemSection="problem"|"problem-submissions";
function ProblemHead({lang,item,solved,section,onSection}:{lang:Lang;item:BankProblem;solved:boolean;section:ProblemSection;onSection:(v:ProblemSection)=>void}){
 const tabs:[ProblemSection,string,string][]=[["problem",`/problem/${item.id}`,lang==="uz"?"Masala":"Problem"]];
 if(item.judge)tabs.push(["problem-submissions",`/problem/${item.id}/submissions`,lang==="uz"?"Mening yuborishlarim":"My submissions"]);
 return <><div className="page-head"><div><span className="tag">{item.id}</span> <span className="tag rating-tag" style={{color:ratingColor(item.rating||1200)}}>★ {item.rating||1200}</span> <span className="tag">{item.tag}</span> {solved&&<span className="tag tag-solved">✓ {tr(lang,"algoYolApp.yechilgan")}</span>}<h1 className="page-title" style={{marginTop:12}}>{lang==="uz"?item.uz:item.en}</h1></div><span className="muted mono">{fmtLimits(item)}</span></div>
 <nav className="pv-nav" aria-label={lang==="uz"?item.uz:item.en}>{tabs.map(([s,href,label])=><a key={s} href={href} className={section===s?"on":""} aria-current={section===s?"page":undefined} onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0)return;e.preventDefault();if(section!==s)onSection(s)}}>{label}</a>)}</nav></>;
}

function ProblemSubmissionsPage({lang,item,signed,authLoading,verdict,onSection,onSignIn,onReuse}:{lang:Lang;item:BankProblem;signed:boolean;authLoading:boolean;verdict:string;onSection:(v:ProblemSection)=>void;onSignIn:()=>void;onReuse:(source:string,language:"cpp20"|"python3")=>void}){
 const solved=loadMastery().evidence[`problem:${item.id}`]!==undefined||loadProblemStatuses()[item.judge||""]==="solved";
 /* The history reloads on a verdict, not on the progress lines that lead up to
    one: "3/12 tests" is the same submission still being judged. A submission
    sent just before switching tabs keeps being judged in the app, and lands
    here when it settles. */
 const settledVerdict=/tekshirilmoqda|navbat|judging|queue/i.test(verdict)?"":verdict;
 return <><a className="crumb crumb-btn" href={`/problem/${item.id}`} onClick={e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0)return;e.preventDefault();onSection("problem")}}>← {item.id}</a>
 <ProblemHead lang={lang} item={item} solved={solved} section="problem-submissions" onSection={onSection}/>
 {authLoading?<ScreenLoading lang={lang}/>
  :!signed?<div className="panel" style={{maxWidth:680}}><div className="notice">{lang==="uz"?"Yuborishlar tarixi hisobingizga bog'langan.":"Your submission history belongs to your account."} <button className="link-btn" onClick={onSignIn}>{lang==="uz"?"Kirish":"Sign in"}</button></div></div>
  :item.judge?<ProblemSubmissions lang={lang} problemKey={item.judge} signedIn={signed} reloadKey={settledVerdict} onReuse={onReuse}/>
  :null}</>;
}

function Problem({lang,item,code,setCode,codeLang,setCodeLang,verdict,submit,onBack,go,signed,onSection}:{lang:Lang;item:BankProblem;code:string;setCode:(x:string)=>void;codeLang:"cpp20"|"python3";setCodeLang:(x:"cpp20"|"python3")=>void;verdict:string;submit:()=>void;onBack:()=>void;go:(v:View)=>void;signed:boolean;onSection:(v:ProblemSection)=>void}){
 /* The prose is not in the bundle -- it is fetched for this one problem when
    the screen opens. Everything above the statement panel (id, rating, tag,
    title, limits) comes from the index, so the page head is there on the first
    frame and only the panel waits. */
 const statement=useProblemDetail(item.id);
 const prose=statement.detail;
 // Bank problems carry their own statement; the three duel problems keep theirs.
 const duel=duelProblems.find(d=>d.key===item.judge);
 const judgeable=prose?.statementUz?{stUz:prose.statementUz,stEn:prose.statementEn||"",inUz:prose.inputUz||"",inEn:prose.inputEn||"",outUz:prose.outputUz||"",outEn:prose.outputEn||""}:duel;
 const solved=loadMastery().evidence[`problem:${item.id}`]!==undefined||loadProblemStatuses()[item.judge||""]==="solved";
 /* The editor does not depend on the statement, so it is mounted while the
    statement is still in flight: a solver who already knows the problem can
    start typing, and a restored draft does not wait on a fetch. */
 const editor=<CodeEditor code={code} setCode={setCode} lang={codeLang} setLang={setCodeLang} onSubmit={submit} submitLabel={copy[lang].submit} verdict={verdict} busy={/tekshirilmoqda|navbat|judging|queue/i.test(verdict)} extraAction={<a className="text-link editor-escape" href="/playground" onClick={linkTo(()=>go("playground"))}>{tr(lang,"algoYolApp.bosh_muhitda_ochish")}</a>}/>;
 return <><button className="crumb crumb-btn" onClick={onBack}>← {tr(lang,"algoYolApp.ortga")}</button><ProblemHead lang={lang} item={item} solved={solved} section="problem" onSection={onSection}/>
 {statement.status==="loading"
  ?<div className="workspace"><article className="panel statement" aria-busy="true"><ScreenLoading lang={lang}/></article>{editor}</div>
  :statement.status==="failed"
  ?<div className="panel" style={{maxWidth:680}}><div className="notice notice-error">{tr(lang,"problem.statementFailed")}</div></div>
  :judgeable?<><div className="workspace"><ProblemStatement detail={prose||{}} lang={lang} stUz={judgeable.stUz} stEn={judgeable.stEn} inUz={judgeable.inUz} inEn={judgeable.inEn} outUz={judgeable.outUz} outEn={judgeable.outEn} />{editor}</div></>
 :<div className="panel" style={{maxWidth:680}}><div className="notice">{tr(lang,"algoYolApp.ushbu_masala_hozircha_korib_chiqish_rejimi")}<b>{item.tag}</b></div></div>}</>}
type DuelProblem={key:string;code:string;difficulty:"easy"|"medium"|"hard"|"insane";points:number;uz:string;en:string;stUz:string;stEn:string;inUz:string;inEn:string;outUz:string;outEn:string;sample:string;cpp:string;py:string;bot:[number,number];fail:number};
const duelProblems:DuelProblem[]=[
 {key:"sum-two",code:"A01",difficulty:"easy",points:100,uz:"Ikki son yig‘indisi",en:"Sum of two numbers",
  stUz:"Sizga ikkita butun a va b sonlari beriladi. Ularning yig‘indisini toping.",stEn:"You are given two integers a and b. Print their sum.",
  inUz:"Bitta qatorda ikkita butun son: a va b (−10⁹ ≤ a, b ≤ 10⁹).",inEn:"One line contains two integers a and b (−10⁹ ≤ a, b ≤ 10⁹).",
  outUz:"Yagona son — a + b ni chiqaring.",outEn:"Print a single integer — a + b.",
  sample:"Input\n12 30\n\nOutput\n42",
  cpp:`#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    long long a, b;\n    cin >> a >> b;\n    cout << a + b << "\\n";\n    return 0;\n}`,
  py:`a, b = map(int, input().split())\nprint(a + b)`,bot:[170,430],fail:.03},
 {key:"max-subarray",code:"B04",difficulty:"medium",points:200,uz:"Eng katta qism-yig‘indi",en:"Maximum subarray sum",
  stUz:"n ta butun sondan iborat massiv berilgan. Bo‘sh bo‘lmagan ketma-ket qism-massivning eng katta yig‘indisini toping.",stEn:"Given an array of n integers, find the largest sum of a non-empty contiguous subarray.",
  inUz:"Birinchi qatorda n (1 ≤ n ≤ 2·10⁵). Ikkinchi qatorda n ta butun son (−10⁹ ≤ aᵢ ≤ 10⁹).",inEn:"The first line contains n (1 ≤ n ≤ 2·10⁵). The second line contains n integers (−10⁹ ≤ aᵢ ≤ 10⁹).",
  outUz:"Yagona son — eng katta qism-yig‘indi.",outEn:"Print a single integer — the maximum subarray sum.",
  sample:"Input\n9\n-2 1 -3 4 -1 2 1 -5 4\n\nOutput\n6",
  cpp:`#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    int n;\n    cin >> n;\n    // TODO: eng katta qism-yig'indini toping / find the maximum subarray sum\n    return 0;\n}`,
  py:`n = int(input())\na = list(map(int, input().split()))\n# TODO: eng katta qism-yig'indini toping / find the maximum subarray sum`,bot:[400,820],fail:.12},
 {key:"coin-change",code:"C04",difficulty:"hard",points:300,uz:"Minimal tangalar",en:"Minimum coins",
  stUz:"n xil nominaldagi tangalar va s summa berilgan. Har bir nominaldan cheksiz olish mumkin. s ni to‘plash uchun kerak bo‘lgan eng kam tangalar sonini toping, aks holda −1 chiqaring.",stEn:"You are given n coin values and a target sum s. Each value may be used any number of times. Print the minimum number of coins that add up to exactly s, or −1 if it is impossible.",
  inUz:"Birinchi qatorda n va s (1 ≤ n ≤ 100, 0 ≤ s ≤ 10⁴). Ikkinchi qatorda n ta nominal (1 ≤ cᵢ ≤ 10⁴).",inEn:"The first line contains n and s (1 ≤ n ≤ 100, 0 ≤ s ≤ 10⁴). The second line contains n coin values (1 ≤ cᵢ ≤ 10⁴).",
  outUz:"Eng kam tangalar soni yoki −1.",outEn:"The minimum number of coins, or −1.",
  sample:"Input\n3 11\n1 2 5\n\nOutput\n3",
  cpp:`#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    int n, s;\n    cin >> n >> s;\n    // TODO: dinamik dasturlash bilan yeching / solve with dynamic programming\n    return 0;\n}`,
  py:`n, s = map(int, input().split())\ncoins = list(map(int, input().split()))\n# TODO: dinamik dasturlash bilan yeching / solve with dynamic programming`,bot:[650,1250],fail:.3},
];

function BootLoading({lang}:{lang:Lang}){
 return <div className="screen-state" role="status" aria-live="polite"><span className="spinner" aria-hidden/><p className="muted">{tr(lang,"algoYolApp.yuklanmoqda")}</p></div>;
}
function ScreenLoading({lang}:{lang:Lang}){
 return <div className="screen-state" role="status" aria-live="polite"><span className="spinner" aria-hidden/><p className="muted">{tr(lang,"algoYolApp.sessiya_tekshirilmoqda")}</p></div>;
}

/* A guest who lands on a protected URL gets a real explanation and a way in,
   not a profile made of placeholder numbers. */
function SignInRequired({lang,go,what}:{lang:Lang;go:(v:View)=>void;what:"profile"|"admin"|"placement"|"stats"|"messages"|"users"}){
 const copyUz={profile:["Profilingizni ko‘rish uchun kiring","Profil, progress va reyting faqat hisobingizga bog‘langan. Hisob yarating yoki kiring."],admin:["Bu sahifa uchun kirish talab qilinadi","Boshqaruv studiyasi faqat admin va owner rollari uchun."],placement:["Darajani aniqlash uchun kiring","Natijalar hisobingizga saqlanadi, shuning uchun avval kiring."],stats:["Statistika uchun kirish talab qilinadi","Platforma statistikasi faqat ega (owner) roli uchun."],messages:["Xabarlar uchun kiring","Suhbatlar hisobingizga bog‘langan. Kirsangiz yozishni boshlaysiz."],users:["Bu sahifa uchun kirish talab qilinadi","Foydalanuvchilarni boshqarish faqat ega (owner) roli uchun."]}[what];
 const copyEn={profile:["Sign in to see your profile","Your profile, progress and rating belong to an account. Create one or sign in."],admin:["Sign in to continue","The admin studio is available to the admin and owner roles only."],placement:["Sign in to take the placement","Your results are saved to your account, so sign in first."],stats:["Sign in to continue","Platform statistics are available to the owner role only."],messages:["Sign in to use messages","Conversations belong to an account. Sign in and start writing."],users:["Sign in to continue","User administration is available to the owner role only."]}[what];
 const [title,body]=lang==="uz"?copyUz:copyEn;
 return <div className="screen-state panel">
  <span className="screen-state-ic" aria-hidden><LockIcon/></span>
  <h1 className="page-title">{title}</h1>
  <p className="muted">{body}</p>
  <div className="match-actions"><button className="primary" onClick={()=>go("auth")}>{tr(lang,"algoYolApp.kirish_yoki_royxatdan_otish")}</button><button className="secondary" onClick={()=>go("roadmaps")}>{tr(lang,"algoYolApp.yol_xaritalarini_korish")}</button></div>
 </div>;
}

/* Gold, silver, bronze — drawn, so the three places read the same on every OS. */
const MEDAL=["#f5c84c","#c9d1d6","#e09a5c"];
function Medal({place,small=false}:{place:number;small?:boolean}){
 const c=MEDAL[place-1];
 return <svg className={`lb-medal${small?" sm":""}`} viewBox="0 0 24 24" aria-label={`#${place}`}>
  <path d="M7 2h4l2 6H9L7 2Zm6 0h4l-2 6h-4l2-6Z" fill={c} opacity=".55"/>
  <circle cx="12" cy="15" r="7" fill={c}/><circle cx="12" cy="15" r="5.2" fill="none" stroke="#000" strokeOpacity=".15"/>
  <text x="12" y="18.4" textAnchor="middle" fontSize="9" fontWeight="800" fill="#000" fillOpacity=".6">{place}</text>
 </svg>;
}
/* A photo when there is one, otherwise the initial on the rank colour. */
/* Google photos refuse requests that carry a referrer, hence no-referrer; any
   photo that still fails falls back to the initial instead of a blank disc. */
function LeaderAvatar({row,size="md"}:{row:LeaderRow;size?:"md"|"lg"}){
 const name=row.display_name?.trim()||row.username;
 const [broken,setBroken]=useState(false);
 return <span className={`lb-avatar lb-avatar-${size}`} aria-hidden="true">
  {row.avatar_url&&!broken?<img src={row.avatar_url} alt="" loading="lazy" referrerPolicy="no-referrer" onError={()=>setBroken(true)}/>:<span>{name.charAt(0).toUpperCase()}</span>}
 </span>;
}

/* The ranking is read from the profiles table. It used to be a hard-coded list
   containing a row called "Siz" (You) with an invented rating — every visitor,
   signed in or not, appeared to hold 4th place. */
/* Reyting is also where you look somebody up: it is the one screen that
   already lists people, so a search box here beats a second screen that lists
   them again. Three views share the row: the top of the ladder, a search, and
   your own friends. */
function Leaderboard({lang,me,signed,onOpenPerson}:{lang:Lang;me:Profile|null;signed:boolean;onOpenPerson:(handle:string)=>void}){
 const [rows,setRows]=useState<LeaderRow[]|null>(null),[state,setState]=useState<"loading"|"ready"|"error">("loading");
 // The result carries the term it answers, so "are we still searching?" is a
 // comparison rather than a second piece of state to keep in step with it.
 const [query,setQuery]=useState(""),[found,setFound]=useState<{q:string;rows:LeaderRow[]}|null>(null);
 const [mode,setMode]=useState<"top"|"friends">("top");
 const [friends,setFriends]=useState<FriendRow[]|null>(null);
 // The ladder is read a page at a time. It used to be the first fifty rows and
 // nothing else, which was the whole table until the table grew past fifty —
 // and then everybody below that line simply was not on the leaderboard.
 const [page,setPage]=useState(0),[total,setTotal]=useState(0);
 useEffect(()=>{let live=true;fetchLeaderboard(page).then(got=>{if(!live)return;if(!got){setState("error");return}setRows(got.rows);setTotal(got.total);setState("ready")});return()=>{live=false}},[page]);
 const pages=Math.max(1,Math.ceil(total/LEADER_PAGE));
 // Every row here opens a profile, so its chunk is fetched while the list is read.
 useEffect(()=>{void import("./PublicProfile").catch(()=>{})},[]);
 const turn=(to:number)=>{setPage(Math.min(pages-1,Math.max(0,to)));window.scrollTo({top:0})};
 // My own place is asked of the database, not read off the page on screen.
 const [myPlace,setMyPlace]=useState<number|null>(null);
 const meKey=me?`${me.username}|${me.duel_rating}|${me.solved_count}`:"";
 useEffect(()=>{if(!meKey)return;const [username,r,s]=meKey.split("|");let live=true;
  void fetchLadderRank({username,duel_rating:Number(r),solved_count:Number(s)}).then(n=>{if(live)setMyPlace(n)});
  return()=>{live=false}},[meKey]);
 // Typing is not a query. The search waits for a pause, so a five-letter
 // handle costs one request rather than five.
 useEffect(()=>{const q=query.trim();if(!q)return;
  const id=window.setTimeout(()=>{void searchPeople(q).then(list=>setFound({q,rows:list||[]}))},250);
  return()=>window.clearTimeout(id)},[query]);
 useEffect(()=>{if(mode!=="friends"||!signed)return;let live=true;void fetchFriends().then(list=>{if(live)setFriends(list||[])});return()=>{live=false}},[mode,signed]);
 const searchOn=query.trim().length>0;
 const searching=searchOn&&found?.q!==query.trim();
 // A rank is a position in the whole ladder, so it is shown only where it is
 // actually known: inventing "#1" for the best of three search hits would be a
 // different number with the same shape.
 const rankOf=(id:string)=>{const i=rows?rows.findIndex(r=>r.id===id):-1;return i>=0?page*LEADER_PAGE+i+1:null};
 const plain=!searchOn&&mode==="top";
 const list:LeaderRow[]|null=searchOn?(found&&found.q===query.trim()?found.rows:null)
  :mode==="friends"?(friends?friends.map(f=>({id:f.id,username:f.username,display_name:f.display_name,avatar_url:f.avatar_url,duel_rating:f.duel_rating,solved_count:f.solved_count})):null)
  :rows;
 /* Who on this page is here right now. Asked for the rows actually being
    rendered, and re-asked on the same cadence as the heartbeat that feeds it —
    a dot that lags a minute behind is worse than no dot. */
 const [online,setOnline]=useState<Set<string>>(new Set());
 const ids=(list||[]).map(x=>x.id).join(",");
 useEffect(()=>{
  if(!signed||!ids)return;
  let live=true;
  const pull=()=>{void onlineAmong(ids.split(",")).then(set=>{if(live)setOnline(set)})};
  pull();
  const id=window.setInterval(pull,30000);
  return()=>{live=false;window.clearInterval(id)};
 },[ids,signed]);
 const [empty,emptyBody]=lang==="uz"
  ?(searchOn?["Bunday foydalanuvchi topilmadi","Boshqa nickname yoki ism bilan urinib ko‘ring."]:mode==="friends"?["Do‘stlar ro‘yxati bo‘sh","Kimningdir profiliga kirib, ism yonidagi ☆ ni bosing."]:["Hali reytingda hech kim yo‘q","Birinchi duelni o‘ynab, ro‘yxatni boshlang."])
  :(searchOn?["No such user","Try a different username or name."]:mode==="friends"?["No friends yet","Open somebody's profile and press the ☆ beside their name."]:["Nobody is ranked yet","Play the first duel and start the ladder."]);
 return <><div className="page-head"><div><h1 className="page-title">{tr(lang,"algoYolApp.duel_reytingi")}</h1><p className="muted">{tr(lang,"algoYolApp.reyting_duel_natijalaridan_hisoblanadi_oda")}</p></div>{me&&myPlace!==null&&<button type="button" className="tag leader-mine" onClick={()=>{setQuery("");setMode("top");turn(Math.floor((myPlace-1)/LEADER_PAGE))}}>{tr(lang,"algoYolApp.sizning_orningiz")} #{myPlace}</button>}</div>
 <div className="leader-tools">
  <input className="leader-search" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={tr(lang,"algoYolApp.nickname_yoki_ism_boyicha_qidirish")} aria-label={tr(lang,"algoYolApp.foydalanuvchi_qidirish")}/>
  {signed&&!searchOn&&<div className="leader-modes">
   <button className={mode==="top"?"active":""} onClick={()=>setMode("top")}>{tr(lang,"algoYolApp.reyting")}</button>
   <button className={mode==="friends"?"active":""} onClick={()=>setMode("friends")}>{tr(lang,"algoYolApp.dostlarim")} ★</button>
  </div>}
 </div>
 {(state==="loading"||(searchOn&&searching)||(!searchOn&&mode==="friends"&&friends===null))&&<div className="screen-state" role="status"><span className="spinner" aria-hidden/><p className="muted">{tr(lang,"algoYolApp.yuklanmoqda")}</p></div>}
 {state==="error"&&!searchOn&&<div className="panel"><div className="notice notice-error">{tr(lang,"algoYolApp.reytingni_yuklab_bolmadi_keyinroq_urinib_k")}</div></div>}
 {list&&!(searchOn&&searching)&&(list.length?(()=>{
  /* The first three of the whole ladder stand on a podium; everyone else is
     a compact row. Only on the real first page — a search or the friends list
     has no "first place" to celebrate. */
  const podium=plain&&page===0&&list.length>=3?list.slice(0,3):[];
  const rest=list.slice(podium.length);
  const nameOf=(x:LeaderRow)=>x.display_name?.trim()||x.username;
  const openTitle=(name:string)=>lang==="uz"?`${name} profilini ochish`:`Open ${name}'s profile`;
  return <>
   {podium.length>0&&<div className="lb-podium">{[1,0,2].map(i=>{const x=podium[i],name=nameOf(x),mine=me?.id===x.id;
    return <button type="button" key={x.id} className={`lb-step lb-step-${i+1}${mine?" me":""}`} onClick={()=>onOpenPerson(x.username)} title={openTitle(name)} style={{"--tier":ratingColor(x.duel_rating)} as CSSProperties}>
     <Medal place={i+1}/>
     <LeaderAvatar row={x} size="lg"/>
     <b className="lb-step-name">{name}<OnlineDot online={signed&&online.has(x.id)} lang={lang} label={name}/></b>
     <span className="lb-handle">@{x.username}</span>
     <span className="lb-tier">{rankName(x.duel_rating,lang)}</span>
     <span className="lb-step-rating mono">{x.duel_rating}</span>
     <span className="lb-step-ac">{x.solved_count} {lang==="uz"?"ta yechim":"solved"}</span>
    </button>})}</div>}
   {rest.length>0&&<div className="lb-table" role="table">
    <div className="lb-head" role="row">
     <span role="columnheader">#</span>
     <span role="columnheader">{lang==="uz"?"O‘yinchi":"Player"}</span>
     <span role="columnheader" className="lb-col-tier">{lang==="uz"?"Daraja":"Rank"}</span>
     <span role="columnheader" className="lb-col-ac">{lang==="uz"?"Yechgan":"Solved"}</span>
     <span role="columnheader" className="lb-col-rating">{lang==="uz"?"Reyting":"Rating"}</span>
    </div>
    {rest.map(x=>{const mine=me?.id===x.id,name=nameOf(x),rank=rankOf(x.id);
     return <button type="button" role="row" className={`lb-row${mine?" me":""}`} key={x.id} onClick={()=>onOpenPerson(x.username)} title={openTitle(name)} style={{"--tier":ratingColor(x.duel_rating)} as CSSProperties}>
      <span className="lb-rank mono">{rank&&rank<=3?<Medal place={rank} small/>:rank??"—"}</span>
      <span className="lb-who">
       <LeaderAvatar row={x}/>
       <span className="lb-names"><b>{name}<OnlineDot online={signed&&online.has(x.id)} lang={lang} label={name}/>{mine&&<span className="tag tag-you">{tr(lang,"algoYolApp.siz")}</span>}</b><span className="lb-handle">@{x.username}</span></span>
      </span>
      <span className="lb-col-tier"><span className="lb-tier">{rankName(x.duel_rating,lang)}</span></span>
      <span className="lb-col-ac mono">{x.solved_count}</span>
      <span className="lb-col-rating lb-rating mono">{x.duel_rating}</span>
     </button>})}
   </div>}
  </>;
 })()
 :<EmptyState lang={lang} icon={searchOn?"search":mode==="friends"?"users":"trophy"} title={empty} body={emptyBody}/>)}
 {plain&&state==="ready"&&pages>1&&<nav className="leader-pager" aria-label={lang==="uz"?"Reyting sahifalari":"Leaderboard pages"}>
  <button type="button" className="secondary" disabled={page===0} onClick={()=>turn(page-1)}>← {lang==="uz"?"Oldingi":"Previous"}</button>
  <span className="muted">{page*LEADER_PAGE+1}–{Math.min(total,(page+1)*LEADER_PAGE)} / {total}</span>
  <button type="button" className="secondary" disabled={page>=pages-1} onClick={()=>turn(page+1)}>{lang==="uz"?"Keyingi":"Next"} →</button>
 </nav>}</>;
}

function Admin({lang,profile}:{lang:Lang,profile:Profile}){
  const role:Role=profile.role;
  if(!can(role,"content.view_management"))return <><div className="page-head"><div><span className="tag">ADMIN STUDIO</span><h1 className="page-title" style={{marginTop:12}}>{tr(lang,"algoYolApp.ruxsat_yoq")}</h1></div></div><div className="panel"><div className="notice">{tr(lang,"algoYolApp.bu_sahifa_faqat_admin_va_owner_rollari_uch")}<b>{roleLabel(role,lang)}</b>.</div></div></>;
 return <><div className="page-head"><div><span className="tag">ADMIN STUDIO · {roleLabel(role,lang)}</span><h1 className="page-title" style={{marginTop:12}}>{tr(lang,"algoYolApp.yangi_masala")}</h1></div><button className="primary" disabled title={tr(lang,"algoYolApp.masala_muharriri_hali_ulanmagan")}>{tr(lang,"algoYolApp.qoralamani_saqlash")}</button></div><div className="panel"><div className="admin-grid"><div className="field"><label>O‘zbekcha nomi</label><input placeholder="Masala nomi"/></div><div className="field"><label>English title</label><input placeholder="Problem title"/></div><div className="field"><label>{tr(lang,"algoYolApp.qiyinlik")}</label><select><option>Easy · 100</option><option>Medium · 200</option><option>Hard · 300</option></select></div><div className="field"><label>Taglar</label><input placeholder="binary-search, arrays"/></div></div><div className="admin-grid"><div className="field"><label>O‘zbekcha shart</label><textarea rows={9} placeholder="Masala shartini yozing…"/></div><div className="field"><label>English statement</label><textarea rows={9} placeholder="Write the problem statement…"/></div></div><div className="admin-grid"><div className="field"><label>{tr(lang,"algoYolApp.vaqt_chegarasi")}</label><input value="1000 ms" readOnly/></div><div className="field"><label>{tr(lang,"algoYolApp.xotira_chegarasi")}</label><input value="256 MB" readOnly/></div></div><div className="field"><label>{tr(lang,"algoYolApp.yashirin_testlar")}</label><textarea rows={5} placeholder="Input → Expected output"/></div><div className="notice notice-info">{tr(lang,"algoYolApp.bu_forma_korib_chiqish_rejimida_masala_muh")}</div></div></>}
