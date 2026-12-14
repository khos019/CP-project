"use client";
/* eslint-disable @next/next/no-html-link-for-pages -- see the note in ./Chrome */

import { BrandMark } from "./BrandMark";
import { linkTo } from "./Chrome";
import { FOUNDERS, ORGANIZERS, VOLUNTEERS, type Contributor, type Founder } from "./team-data";
import { AwardList, MedalTally } from "./team-ui";

type Lang = "uz" | "en";

const T = {
  uz: {
    eyebrow: "Jamoa",
    title: "AlgoYo‘l ortidagi odamlar",
    lede: "AlgoYo‘l ikki olimpiada dasturchisining g‘oyasidan boshlangan: algoritmlarni o‘zbek tilida, tartibli yo‘l bilan, haqiqiy tekshiruvchi va jonli duellar orqali o‘rgatish. Bugun bu ishni kontest tashkilotchilari va ko‘ngillilar bilan birga davom ettiryapmiz.",
    storyTitle: "Qanday boshlandi",
    story: [
      "Olimpiadaga tayyorlanganimizda eng katta qiyinchilik bilim yetishmasligi emas, uning tarqoqligi edi: materiallar boshqa tilda, o‘nlab manbalarda, aniq tartibsiz.",
      "Shuning uchun o‘zimiz bosib o‘tgan yo‘lni bitta joyga yig‘dik: har bir dars, test, masala va duel qoidasi o‘sha tayyorgarlik tajribasidan chiqqan.",
    ],
    founders: "Asoschilar",
    foundersLede: "Platformani g‘oyadan ishlab turgan saytgacha olib kelgan ikki kishi.",
    awards: "Yutuqlar",
    viewProfile: "Profilni ko‘rish",
    organizers: "Kontest tashkilotchilari",
    organizersLede: "Raundlar uchun masala tuzgan, test yozgan va ularni o‘tkazgan odamlar.",
    volunteers: "Ko‘ngillilar",
    volunteersLede: "Vaqtini ayamay saytni sinab ko‘rgan, xatolarni topgan va yordam bergan odamlar.",
    outroTitle: "Bu yo‘l birgalikda quriladi",
    outroBody: "AlgoYo‘l hamjamiyat bilan o‘sadi. Har bir yechilgan masala, yuborilgan fikr va o‘tkazilgan raund shu yo‘lning bir qismi. Hammangizga rahmat.",
    outroPrimary: "O‘rganishni boshlash",
    outroSecondary: "Kontestlar",
  },
  en: {
    eyebrow: "Team",
    title: "The people behind AlgoYo‘l",
    lede: "AlgoYo‘l started as an idea of two competitive programmers: teach algorithms in Uzbek, along one ordered path, with a real judge and live duels. Today we keep building it together with contest organizers and volunteers.",
    storyTitle: "How it started",
    story: [
      "When we trained for olympiads, the hardest part was not a lack of material but how scattered it was: in another language, across dozens of sources, in no clear order.",
      "So we put the path we walked into one place: every lesson, quiz, problem and duel rule here comes out of that training.",
    ],
    founders: "Founders",
    foundersLede: "The two people who took the platform from an idea to a live site.",
    awards: "Achievements",
    viewProfile: "View profile",
    organizers: "Contest organizers",
    organizersLede: "The people who set problems, wrote tests and ran the rounds.",
    volunteers: "Volunteers",
    volunteersLede: "The people who gave their time to try the site, find bugs and help out.",
    outroTitle: "This path is built together",
    outroBody: "AlgoYo‘l grows with its community. Every solved problem, every piece of feedback and every round held is part of the path. Thank you, all of you.",
    outroPrimary: "Start learning",
    outroSecondary: "Contests",
  },
};

const initial = (name: string) => name.trim().slice(0, 1).toUpperCase();

/* One founder as a wide feature: a large portrait beside the name, the medal
   tally and the awards. Every second one is mirrored so the page zig-zags
   instead of stacking two identical blocks. */
function FounderFeature({ f, lang, flip, openPerson }: { f: Founder; lang: Lang; flip: boolean; openPerson: (h: string) => void }) {
  const t = T[lang];
  return (
    <article className={`tf${flip ? " tf-flip" : ""}`}>
      <figure className="tf-photo">
        {f.photo
          ? <img src={f.photo} alt={f.name} width={560} height={700} loading="lazy" decoding="async" />
          : <span className="tf-photo-initial" aria-hidden>{initial(f.name)}</span>}
      </figure>
      <div className="tf-body">
        <span className="tf-role">{f.role[lang]}</span>
        <h3 className="tf-name">{f.name}</h3>
        {f.school && <p className="tf-school">{f.school[lang]}</p>}
        {f.bio && <p className="tf-bio">{f.bio[lang]}</p>}
        <div className="tf-awards-head">
          <span className="tf-label">{t.awards}</span>
          <MedalTally awards={f.awards} lang={lang} />
        </div>
        <AwardList awards={f.awards} lang={lang} />
        {f.handle && (
          <a className="tf-profile" href={`/u/${f.handle}`} onClick={linkTo(() => openPerson(f.handle!))}>
            <span className="mono">@{f.handle}</span>
            <span>{t.viewProfile} →</span>
          </a>
        )}
      </div>
    </article>
  );
}

function PersonCard({ p, lang, openPerson }: { p: Contributor; lang: Lang; openPerson: (h: string) => void }) {
  const body = (
    <>
      <span className="founder-mark" aria-hidden>{initial(p.name)}</span>
      <span className="team-person-who">
        <b>{p.name}</b>
        <span className="muted">{p.role[lang]}</span>
        {p.note && <span className="team-person-note">{p.note[lang]}</span>}
      </span>
    </>
  );
  return p.handle ? (
    <a className="team-person team-person-link" href={`/u/${p.handle}`} onClick={linkTo(() => openPerson(p.handle!))}>
      {body}
    </a>
  ) : (
    <div className="team-person">{body}</div>
  );
}

function Group({ title, lede, people, lang, openPerson }: {
  title: string; lede: string; people: Contributor[]; lang: Lang; openPerson: (h: string) => void;
}) {
  if (people.length === 0) return null;
  return (
    <section className="lp-block">
      <div className="section-head"><h2>{title}</h2><span className="team-count mono">{people.length}</span></div>
      <p className="lp-lede muted">{lede}</p>
      <div className="team-grid">
        {people.map((p) => <PersonCard key={p.handle || p.name} p={p} lang={lang} openPerson={openPerson} />)}
      </div>
    </section>
  );
}

export function Team({ lang, openPerson, onStart, onContests }: {
  lang: Lang; openPerson: (h: string) => void; onStart: () => void; onContests: () => void;
}) {
  const t = T[lang];
  return (
    <div className="team-page">
      <header className="team-hero">
        <span className="eyebrow">{t.eyebrow}</span>
        <h1 className="page-title">{t.title}</h1>
        <p className="lp-lede muted">{t.lede}</p>
      </header>

      <section className="lp-block">
        <div className="section-head"><h2>{t.storyTitle}</h2></div>
        <div className="team-story-body">
          {t.story.map((s, i) => <p key={i}>{s}</p>)}
        </div>
      </section>

      <section className="lp-block">
        <div className="section-head"><h2>{t.founders}</h2></div>
        <p className="lp-lede muted">{t.foundersLede}</p>
        <div className="tf-list">
          {FOUNDERS.map((f, i) => <FounderFeature key={f.name} f={f} lang={lang} flip={i % 2 === 1} openPerson={openPerson} />)}
        </div>
      </section>

      <Group title={t.organizers} lede={t.organizersLede} people={ORGANIZERS} lang={lang} openPerson={openPerson} />
      <Group title={t.volunteers} lede={t.volunteersLede} people={VOLUNTEERS} lang={lang} openPerson={openPerson} />

      <section className="team-outro">
        <BrandMark size={48} className="team-outro-mark" />
        <h2>{t.outroTitle}</h2>
        <p>{t.outroBody}</p>
        <div className="team-outro-cta">
          <button className="primary" onClick={onStart}>{t.outroPrimary}</button>
          <a className="secondary" href="/contests" onClick={linkTo(onContests)}>{t.outroSecondary}</a>
        </div>
      </section>
    </div>
  );
}
