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
/* `count` is how many times the same rank was won at the same event; the
   medal tally above the list counts it that many times. */
export type Award = { tone: "gold" | "silver" | "bronze"; rank: Bi; event: Bi; count?: number };
/* `photo` is a path under public/ (4:5 portrait, see public/team). `school`
   and `bio` are optional lines under the name, shown when filled in. */
export type Founder = { name: string; handle?: string; photo?: string; role: Bi; school?: Bi; bio?: Bi; awards: Award[] };
export type Contributor = { name: string; handle?: string; photo?: string; role: Bi; note?: Bi };

const FOUNDER_ROLE: Bi = { uz: "Asoschi", en: "Co-founder" };

const KHWARIZMI: Bi = {
  uz: "Al-Xorazmiy xalqaro matematika va informatika olimpiadasi",
  en: "Al-Khwarizmi International Mathematics and Informatics Olympiad",
};

export const FOUNDERS: Founder[] = [
  {
    name: "Ozodbek",
    handle: "khos",
    photo: "/team/ozodbek.jpg",
    role: FOUNDER_ROLE,
    awards: [
      { tone: "silver", rank: { uz: "Kumush", en: "Silver" }, event: KHWARIZMI },
      { tone: "bronze", rank: { uz: "Bronza", en: "Bronze" }, event: { uz: "Info Cup 2025", en: "Info Cup 2025" } },
      { tone: "gold", rank: { uz: "1-o‘rin", en: "1st place" }, event: { uz: "STEM Republic", en: "STEM Republic" } },
      { tone: "silver", rank: { uz: "2-o‘rin", en: "2nd place" }, event: { uz: "MSITF", en: "MSITF" } },
      { tone: "bronze", rank: { uz: "3-o‘rin", en: "3rd place" }, event: { uz: "STEM Republic", en: "STEM Republic" }, count: 2 },
    ],
  },
  {
    name: "Muxammadali",
    handle: "Muxammadali",
    photo: "/team/muxammadali.jpg",
    role: FOUNDER_ROLE,
    awards: [
      {
        tone: "gold", rank: { uz: "1-o‘rin", en: "1st place" },
        event: { uz: "Asosiy fan olimpiadasi", en: "Main Subject Olympiad" },
      },
      { tone: "bronze", rank: { uz: "Bronza", en: "Bronze" }, event: KHWARIZMI },
      { tone: "bronze", rank: { uz: "Bronza", en: "Bronze" }, event: { uz: "Info Cup 2025", en: "Info Cup 2025" } },
      {
        tone: "silver", rank: { uz: "2-o‘rin", en: "2nd place" },
        event: { uz: "Digital Generation tanlovi, respublika bosqichi", en: "Digital Generation Contest, republican stage" },
      },
    ],
  },
];

/* Contributors who helped build the site. Same card as a founder: photo,
   role and awards. */
export const CONTRIBUTORS: Founder[] = [
  {
    name: "Abduraupov Xumoyun",
    handle: "abduraupovkhumayun",
    photo: "/team/xumoyun.jpg",
    role: { uz: "Hissa qo‘shuvchi", en: "Contributor" },
    awards: [
      { tone: "gold", rank: { uz: "1-o‘rin", en: "1st place" }, event: { uz: "Asosiy fan olimpiadasi", en: "Main Subject Olympiad" } },
      { tone: "gold", rank: { uz: "Oltin", en: "Gold" }, event: KHWARIZMI },
      { tone: "bronze", rank: { uz: "Bronza", en: "Bronze" }, event: { uz: "IZhO", en: "IZhO" } },
    ],
  },
  {
    name: "Shahruz Erkinov",
    handle: "shahruzerkinov3210",
    photo: "/team/shahruz.jpg",
    role: { uz: "Hissa qo‘shuvchi", en: "Contributor" },
    awards: [
      { tone: "silver", rank: { uz: "2-o‘rin", en: "2nd place" }, event: { uz: "Asosiy fan olimpiadasi", en: "Main Subject Olympiad" } },
      { tone: "gold", rank: { uz: "Oltin", en: "Gold" }, event: KHWARIZMI },
      { tone: "gold", rank: { uz: "Oltin", en: "Gold" }, event: { uz: "Umar Xayyom olimpiadasi", en: "Omar Khayyam Olympiad" } },
    ],
  },
  {
    name: "Jahonali Xaydaraliyev",
    photo: "/team/jahon.jpg",
    role: { uz: "Hissa qo‘shuvchi", en: "Contributor" },
    awards: [
      { tone: "silver", rank: { uz: "Kumush", en: "Silver" }, event: { uz: "IOI", en: "IOI" } },
      { tone: "gold", rank: { uz: "Oltin", en: "Gold" }, event: { uz: "IZhO", en: "IZhO" } },
      { tone: "bronze", rank: { uz: "Bronza", en: "Bronze" }, event: { uz: "APIO", en: "APIO" } },
    ],
  },
];

/* Contest organizers: problem authors, testers, round coordinators.
 * e.g. { name: "Ali Valiyev", handle: "ali", role: { uz: "Masala muallifi", en: "Problem author" },
 *        note: { uz: "Raund #2", en: "Round #2" } } */
export const ORGANIZERS: Contributor[] = [];

/* Volunteers: testing, translation, checking problems, spreading the word. */
export const VOLUNTEERS: Contributor[] = [];
