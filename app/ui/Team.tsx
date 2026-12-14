"use client";

import { linkTo } from "./Chrome";
import { FOUNDERS, ORGANIZERS, VOLUNTEERS, type Contributor, type Founder } from "./team-data";

type Lang = "uz" | "en";

const T = {
  uz: {
    eyebrow: "Jamoa",
    title: "AlgoYo‘l ortidagi odamlar",
    lede: "AlgoYo‘l ikki nafar olimpiada dasturchisining g‘oyasidan boshlangan: algoritmlarni o‘zbek tilida, tartibli yo‘l bilan, haqiqiy tekshiruvchi va jonli duellar orqali o‘rgatish. Bugun bu ishni kontest tashkilotchilari va ko‘ngillilar bilan birga davom ettiryapmiz.",
    storyTitle: "Qanday boshlandi",
    story: [
      "Olimpiadaga tayyorlanganimizda eng katta qiyinchilik bilim yetishmasligi emas, uning tarqoqligi edi: materiallar boshqa tilda, o‘nlab manbalarda, aniq tartibsiz.",
      "Shuning uchun o‘zimiz bosib o‘tgan yo‘lni bitta joyga yig‘dik: har bir dars, test, masala va duel qoidasi o‘sha tayyorgarlik tajribasidan chiqqan.",
    ],
    founders: "Asoschilar",
    foundersLede: "Platformani g‘oyadan ishga tushgan saytgacha olib kelgan ikki kishi.",
    organizers: "Kontest tashkilotchilari",
    organizersLede: "Raundlar uchun masala tuzgan, test yozgan va ularni o‘tkazgan odamlar.",
    volunteers: "Ko‘ngillilar",
    volunteersLede: "Vaqtini ayamay saytni sinab ko‘rgan, xatolarni topgan va yordam bergan odamlar.",
    profile: "Profil",
    thanks: "Rahmat",
    thanksBody: "AlgoYo‘l hamjamiyat bilan o‘sadi. Har bir yechilgan masala, yuborilgan fikr va o‘tkazilgan raund — shu yo‘lning bir qismi.",
    cta: "O‘rganishni boshlash",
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
    organizers: "Contest organizers",
    organizersLede: "The people who set problems, wrote tests and ran the rounds.",
    volunteers: "Volunteers",
    volunteersLede: "The people who gave their time to try the site, find bugs and help out.",
    profile: "Profile",
    thanks: "Thank you",
    thanksBody: "AlgoYo‘l grows with its community. Every solved problem, every piece of feedback and every round held is part of the path.",
    cta: "Start learning",
  },
};

const initial = (name: string) => name.trim().slice(0, 1).toUpperCase();

function FounderCard({ f, lang, openPerson }: { f: Founder; lang: Lang; openPerson: (h: string) => void }) {
  return (
    <article className="founder team-founder">
      <div className="founder-head">
        <span className="founder-mark team-mark-lg" aria-hidden>{initial(f.name)}</span>
        <span className="founder-who">
          <b>{f.name}</b>
          <span className="muted">{f.role[lang]}</span>
        </span>
        {f.handle && (
          <a className="text-link team-profile" href={`/u/${f.handle}`} onClick={linkTo(() => openPerson(f.handle!))}>
            @{f.handle}
          </a>
        )}
      </div>
      <ul className="founder-awards">
        {f.awards.map((a, i) => (
          <li key={`${a.event[lang]}-${i}`}>
            <span className={`award-rank award-${a.tone}`}>{a.rank[lang]}</span>
            <span className="award-event">{a.event[lang]}</span>
          </li>
        ))}
      </ul>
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

export function Team({ lang, openPerson, onStart }: { lang: Lang; openPerson: (h: string) => void; onStart: () => void }) {
  const t = T[lang];
  return (
    <div className="team-page">
      <header className="team-hero">
        <span className="eyebrow">{t.eyebrow}</span>
        <h1 className="page-title">{t.title}</h1>
        <p className="lp-lede muted">{t.lede}</p>
      </header>

      <section className="lp-block team-story">
        <div className="section-head"><h2>{t.storyTitle}</h2></div>
        <div className="team-story-body">
          {t.story.map((s, i) => <p key={i}>{s}</p>)}
        </div>
      </section>

      <section className="lp-block">
        <div className="section-head"><h2>{t.founders}</h2></div>
        <p className="lp-lede muted">{t.foundersLede}</p>
        <div className="founders">
          {FOUNDERS.map((f) => <FounderCard key={f.name} f={f} lang={lang} openPerson={openPerson} />)}
        </div>
      </section>

      <Group title={t.organizers} lede={t.organizersLede} people={ORGANIZERS} lang={lang} openPerson={openPerson} />
      <Group title={t.volunteers} lede={t.volunteersLede} people={VOLUNTEERS} lang={lang} openPerson={openPerson} />

      <section className="lp-cta">
        <div>
          <h2>{t.thanks}</h2>
          <p className="muted">{t.thanksBody}</p>
        </div>
        <button className="primary" onClick={onStart}>{t.cta}</button>
      </section>
    </div>
  );
}
