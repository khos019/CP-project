/* Who made AlgoYo'l: the founders, the people who run its contests, and the
 * volunteers who help. Read by the landing page (founders only) and by /team.
 *
 * Kept as plain data rather than in the message catalogue because an award is
 * a pair -- a rank and an event -- and splitting that pair across two JSON
 * files would let a rank drift away from the event it belongs to. The same
 * goes for a person and what they did.
 *
 * To add somebody, append to ORGANIZERS or VOLUNTEERS. `handle` is their
 * AlgoYo'l username: when set, the card links to /u/<handle>. A section with
 * nobody in it is not shown. */

export type Bi = { uz: string; en: string };
export type Award = { tone: "gold" | "silver" | "bronze"; rank: Bi; event: Bi };
export type Founder = { name: string; handle?: string; role: Bi; awards: Award[] };
export type Contributor = { name: string; handle?: string; role: Bi; note?: Bi };

export const FOUNDERS: Founder[] = [
  {
    name: "Muxammadali",
    role: { uz: "Hammuassis", en: "Co-founder" },
    awards: [
      { tone: "bronze", rank: { uz: "Bronza", en: "Bronze" }, event: { uz: "Info Cup 2025", en: "Info Cup 2025" } },
      {
        tone: "bronze", rank: { uz: "Bronza", en: "Bronze" },
        event: {
          uz: "Al-Xorazmiy xalqaro matematika va informatika olimpiadasi",
          en: "Al-Khwarizmi International Mathematics and Informatics Olympiad",
        },
      },
      {
        tone: "gold", rank: { uz: "1-o‘rin", en: "1st place" },
        event: { uz: "Respublika informatika olimpiadasi", en: "National Informatics Olympiad" },
      },
      {
        tone: "silver", rank: { uz: "2-o‘rin", en: "2nd place" },
        event: { uz: "Digital Generation tanlovi, respublika bosqichi", en: "Digital Generation Contest, republican stage" },
      },
    ],
  },
  {
    name: "Ozodbek",
    role: { uz: "Hammuassis", en: "Co-founder" },
    awards: [
      {
        tone: "silver", rank: { uz: "Kumush", en: "Silver" },
        event: {
          uz: "Al-Xorazmiy xalqaro matematika va informatika olimpiadasi",
          en: "Al-Khwarizmi International Mathematics and Informatics Olympiad",
        },
      },
      { tone: "bronze", rank: { uz: "Bronza", en: "Bronze" }, event: { uz: "Info Cup 2025", en: "Info Cup 2025" } },
      { tone: "silver", rank: { uz: "2-o‘rin", en: "2nd place" }, event: { uz: "MSITF", en: "MSITF" } },
      { tone: "gold", rank: { uz: "1-o‘rin", en: "1st place" }, event: { uz: "STEM Republic", en: "STEM Republic" } },
      { tone: "bronze", rank: { uz: "3-o‘rin × 2", en: "3rd place × 2" }, event: { uz: "STEM Republic", en: "STEM Republic" } },
    ],
  },
];

/* Contest organizers: problem authors, testers, round coordinators.
 * e.g. { name: "Ali Valiyev", handle: "ali", role: { uz: "Masala muallifi", en: "Problem author" },
 *        note: { uz: "Raund #2", en: "Round #2" } } */
export const ORGANIZERS: Contributor[] = [];

/* Volunteers: testing, translation, checking problems, spreading the word. */
export const VOLUNTEERS: Contributor[] = [];
