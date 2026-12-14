"use client";

import { useEffect } from "react";
import { linkTo } from "./Chrome";
import { CONTRIBUTORS, FOUNDERS, ORGANIZERS, VOLUNTEERS, type Contributor, type Founder } from "./team-data";
import { AwardList, MedalTally } from "./team-ui";

type Lang = "uz" | "en";

/* /team is a directory, not a feature page: it has to stay readable as more
   people are added. So everybody gets a card of the same small size — the
   founders a portrait card, everyone else a one-line card — and the founders'
   awards fold away behind their medal tally. */

const T = {
  uz: {
    title: "Bizning jamoa",
    lede: "AlgoYo‘lni quruvchi va rivojlantirayotgan odamlar.",
    statFounders: "Asoschilar",
    statContributors: "Hissa qo‘shganlar",
    statOrganizers: "Tashkilotchilar",
    statVolunteers: "Ko‘ngillilar",
    founders: "Asoschilar",
    awards: "Yutuqlar",
    contributors: "Hissa qo‘shganlar",
    organizers: "Kontest tashkilotchilari",
    volunteers: "Ko‘ngillilar",
    joinTitle: "Hissa qo‘shmoqchimisiz?",
    joinBody: "Masala tuzish, test qilish, tarjima yoki kontest o‘tkazishda yordam bermoqchi bo‘lsangiz, bizga yozing.",
    joinCta: "Bizga yozing",
  },
  en: {
    title: "Our team",
    lede: "The people who build AlgoYo‘l and keep it growing.",
    statFounders: "Founders",
    statContributors: "Contributors",
    statOrganizers: "Organizers",
    statVolunteers: "Volunteers",
    founders: "Founders",
    awards: "Achievements",
    contributors: "Contributors",
    organizers: "Contest organizers",
    volunteers: "Volunteers",
    joinTitle: "Want to contribute?",
    joinBody: "If you would like to help set problems, test, translate or run a contest, write to us.",
    joinCta: "Write to us",
  },
};

/* Where "write to us" goes: the first founder's profile, which has the
   message button. */
const CONTACT_HANDLE = FOUNDERS[0]?.handle;

const initial = (name: string) => name.trim().slice(0, 1).toUpperCase();

function Avatar({ name, photo, className }: { name: string; photo?: string; className: string }) {
  return photo
    ? <img className={className} src={photo} alt="" width={560} height={700} loading="lazy" decoding="async" />
    : <span className={`${className} tm-initial`} aria-hidden>{initial(name)}</span>;
}

function FounderCard({ f, lang, openPerson }: { f: Founder; lang: Lang; openPerson: (h: string) => void }) {
  const t = T[lang];
  return (
    <article className="tm-card">
      <Avatar name={f.name} photo={f.photo} className="tm-photo" />
      <div className="tm-body">
        <span className="tm-role">{f.role[lang]}</span>
        <h3 className="tm-name">
          {f.handle
            ? <a href={`/u/${f.handle}`} onClick={linkTo(() => openPerson(f.handle!))}>{f.name}</a>
            : f.name}
        </h3>
        {f.school && <p className="tm-sub">{f.school[lang]}</p>}
        {f.bio && <p className="tm-sub">{f.bio[lang]}</p>}
        {f.awards.length > 0 && (
          <details className="tm-awards">
            <summary>
              <span>{t.awards}</span>
              <MedalTally awards={f.awards} lang={lang} />
            </summary>
            {/* Opens over the portrait, not below it: the card keeps its size,
                so nothing else in the grid moves. */}
            <div className="tm-awards-panel">
              <span className="tm-awards-title">{t.awards} · {f.name}</span>
              <AwardList awards={f.awards} lang={lang} compact />
            </div>
          </details>
        )}
        {f.handle && <span className="tm-handle mono">@{f.handle}</span>}
      </div>
    </article>
  );
}

function PersonCard({ p, lang, openPerson }: { p: Contributor; lang: Lang; openPerson: (h: string) => void }) {
  const body = (
    <>
      <Avatar name={p.name} photo={p.photo} className="tm-p-photo" />
      <span className="tm-p-who">
        <b>{p.name}</b>
        <span className="tm-p-role">{p.role[lang]}</span>
        {p.note && <span className="tm-p-note">{p.note[lang]}</span>}
      </span>
    </>
  );
  return p.handle
    ? <a className="tm-p tm-p-link" href={`/u/${p.handle}`} onClick={linkTo(() => openPerson(p.handle!))}>{body}</a>
    : <div className="tm-p">{body}</div>;
}

function Group({ title, people, lang, openPerson }: { title: string; people: Contributor[]; lang: Lang; openPerson: (h: string) => void }) {
  if (people.length === 0) return null;
  return (
    <section className="team-section">
      <h2 className="team-h2">{title}<span className="team-count mono">{people.length}</span></h2>
      <div className="tm-p-grid">
        {people.map((p) => <PersonCard key={p.handle || p.name} p={p} lang={lang} openPerson={openPerson} />)}
      </div>
    </section>
  );
}

export function Team({ lang, openPerson }: { lang: Lang; openPerson: (h: string) => void }) {
  const t = T[lang];
  /* An open awards panel covers its card's photo; a click anywhere else, or
     Escape, folds it away again, and so does opening another one. */
  useEffect(() => {
    const close = (keep?: Element | null) =>
      document.querySelectorAll<HTMLDetailsElement>("details.tm-awards[open]").forEach((d) => {
        if (d !== keep) d.open = false;
      });
    const onDown = (e: PointerEvent) => close((e.target as Element | null)?.closest?.("details.tm-awards"));
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  const all: [string, number][] = [
    [t.statFounders, FOUNDERS.length],
    [t.statContributors, CONTRIBUTORS.length],
    [t.statOrganizers, ORGANIZERS.length],
    [t.statVolunteers, VOLUNTEERS.length],
  ];
  const stats = all.filter(([, n]) => n > 0);
  return (
    <div className="team-page">
      <header className="team-head">
        <h1 className="page-title">{t.title}</h1>
        <p className="muted">{t.lede}</p>
      </header>

      {stats.length > 1 && <ul className="team-stats">
        {stats.map(([label, n]) => (
          <li key={label}><span>{label}</span><b className="mono">{n}</b></li>
        ))}
      </ul>}

      <section className="team-section">
        <h2 className="team-h2">{t.founders}<span className="team-count mono">{FOUNDERS.length}</span></h2>
        <div className="tm-grid">
          {FOUNDERS.map((f) => <FounderCard key={f.name} f={f} lang={lang} openPerson={openPerson} />)}
        </div>
      </section>

      {CONTRIBUTORS.length > 0 && (
        <section className="team-section">
          <h2 className="team-h2">{t.contributors}<span className="team-count mono">{CONTRIBUTORS.length}</span></h2>
          <div className="tm-grid">
            {CONTRIBUTORS.map((f) => <FounderCard key={f.name} f={f} lang={lang} openPerson={openPerson} />)}
          </div>
        </section>
      )}

      <Group title={t.organizers} people={ORGANIZERS} lang={lang} openPerson={openPerson} />
      <Group title={t.volunteers} people={VOLUNTEERS} lang={lang} openPerson={openPerson} />

      <section className="team-join">
        <div>
          <h2>{t.joinTitle}</h2>
          <p className="muted">{t.joinBody}</p>
        </div>
        {CONTACT_HANDLE && (
          <a className="primary" href={`/u/${CONTACT_HANDLE}`} onClick={linkTo(() => openPerson(CONTACT_HANDLE))}>{t.joinCta}</a>
        )}
      </section>
    </div>
  );
}
