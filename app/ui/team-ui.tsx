/* Pieces shared by the landing page's founders block and /team: a medal, the
   medal tally, and the list of awards. Kept apart from Team.tsx so the landing
   page does not pull the whole team screen into its bundle. */

import type { Award } from "./team-data";

type Lang = "uz" | "en";
type Tone = Award["tone"];

const TONES: Tone[] = ["gold", "silver", "bronze"];
const TONE_LABEL: Record<Tone, { uz: string; en: string }> = {
  gold: { uz: "Oltin", en: "Gold" },
  silver: { uz: "Kumush", en: "Silver" },
  bronze: { uz: "Bronza", en: "Bronze" },
};

/* A medal on a ribbon. The colours come from .medal-<tone> in globals.css so
   both themes can tune them. */
export function Medal({ tone, size = 28 }: { tone: Tone; size?: number }) {
  return (
    <svg className={`medal medal-${tone}`} width={size} height={size} viewBox="0 0 32 32" aria-hidden>
      <path className="medal-ribbon" d="M9 2h6l3 10-5 2zM23 2h-6l-3 10 5 2z" />
      <circle className="medal-disc" cx="16" cy="20.5" r="9" />
      <circle className="medal-rim" cx="16" cy="20.5" r="6.2" />
      <path className="medal-star" d="m16 16.6 1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.2-2.4 1.2.5-2.6-1.9-1.8 2.6-.4z" />
    </svg>
  );
}

const weight = (a: Award) => a.count ?? 1;

export function MedalTally({ awards, lang }: { awards: Award[]; lang: Lang }) {
  const counts = TONES.map((t) => [t, awards.filter((a) => a.tone === t).reduce((n, a) => n + weight(a), 0)] as const)
    .filter(([, n]) => n > 0);
  return (
    <ul className="medal-tally" aria-label={lang === "uz" ? "Medallar" : "Medals"}>
      {counts.map(([t, n]) => (
        <li key={t} title={TONE_LABEL[t][lang]}>
          <Medal tone={t} size={22} />
          <b className="mono">{n}</b>
          <span className="sr-only">{TONE_LABEL[t][lang]}</span>
        </li>
      ))}
    </ul>
  );
}

export function AwardList({ awards, lang, compact = false }: { awards: Award[]; lang: Lang; compact?: boolean }) {
  return (
    <ul className={`award-list${compact ? " award-list-compact" : ""}`}>
      {awards.map((a, i) => (
        <li key={`${a.event[lang]}-${i}`} className={`award-item award-item-${a.tone}`}>
          <Medal tone={a.tone} size={compact ? 24 : 30} />
          <span className="award-text">
            <span className="award-event">{a.event[lang]}</span>
            <span className={`award-rank award-${a.tone}`}>
              {a.rank[lang]}{a.count && a.count > 1 ? <> × {a.count}</> : null}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
