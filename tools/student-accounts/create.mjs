// Creates ready-to-hand-out accounts for students on the live site: each one
// gets an Uzbek name, a nick and a password, and starts empty (no rating, no
// solved problems, joined today), exactly like a learner who just signed up.
//
//   node tools/student-accounts/create.mjs --count 2121 --dry-run   # CSV only, nothing sent
//   node tools/student-accounts/create.mjs --count 2121             # create on Supabase
//   node tools/student-accounts/create.mjs --clean --batch <tag>    # delete one batch
//
// Reads SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY. Writes the logins to
// exports/student-accounts-<batch>.csv: it holds passwords, never commit it.
// Every account carries user_metadata.student_batch, which is how --clean finds it.

import { randomInt } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const count = Number(opt("--count")) || 2121;
const dryRun = args.includes("--dry-run");
const clean = args.includes("--clean");
const batch = opt("--batch") ?? new Date().toISOString().slice(0, 10);
const domain = opt("--domain") ?? "talaba.algoyol.uz";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!dryRun && (!url || !key)) {
  console.error("set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (Supabase → Project Settings → API)");
  process.exit(1);
}
const headers = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };

const pick = (a) => a[randomInt(a.length)];

const male = ["Aziz", "Bekzod", "Jasur", "Sardor", "Sherzod", "Doston", "Javohir", "Otabek", "Ulug‘bek", "Islom", "Abdulloh", "Muhammad", "Asadbek", "Behruz", "Diyorbek", "Elyor", "Farrux", "Jahongir", "Kamron", "Mirjalol", "Nodir", "Ozodbek", "Rustam", "Sanjar", "Shahzod", "Temur", "Umid", "Xurshid", "Yusuf", "Zafar", "Akmal", "Bobur", "Dilshod", "Eldor", "G‘ayrat", "Husan", "Ilhom", "Jamshid", "Komil", "Lochin", "Mansur", "Nurbek", "Oybek", "Po‘lat", "Ravshan", "Sarvar", "Shohruh", "Tohir", "Valijon", "Xasan", "Abbos", "Alisher", "Anvar", "Firdavs", "Hamid", "Ibrohim", "Mironshoh", "Ozod", "Samandar", "Shoxjahon", "Abdurahmon", "Azamat", "Bahodir", "Bunyod", "Davron", "Fazliddin", "Hasan", "Humoyun", "Ixtiyor", "Jaloliddin", "Muhammadali", "Muhammadyusuf", "Nurmuhammad", "Odil", "Qobil", "Rahmatillo", "Sadriddin", "Shamsiddin", "Sirojiddin", "Ulug‘bek", "Yahyo", "Zohid", "Asilbek", "Bexruz", "Dilmurod", "Hojiakbar", "Javlon", "Ma’ruf", "Nuriddin", "Oyatillo"];
const female = ["Madina", "Malika", "Nilufar", "Dilnoza", "Gulnora", "Sevara", "Shahzoda", "Zarina", "Kamola", "Mohinur", "Mubina", "Nigora", "Oydin", "Robiya", "Sabina", "Shahnoza", "Umida", "Feruza", "Yulduz", "Zilola", "Barno", "Charos", "Dildora", "Durdona", "Gulasal", "Hilola", "Iroda", "Jasmina", "Laylo", "Maftuna", "Marjona", "Munisa", "Nargiza", "Ozoda", "Parizoda", "Rayhona", "Sarvinoz", "Shohista", "Diyora", "Ziyoda", "Asal", "Bahora", "E’zoza", "Fotima", "Gulchehra", "Hadicha", "Kumush", "Lobar", "Mahliyo", "Mohira", "Nodira", "Oysha", "Sitora", "Soliha", "Zuhra"];
const surnames = ["Karimov", "Rahimov", "Yusupov", "Abdullayev", "Tursunov", "Ismoilov", "Qodirov", "Saidov", "Ergashev", "Mahmudov", "Xolmatov", "Nazarov", "Hasanov", "Aliyev", "Rasulov", "Sobirov", "Umarov", "Normatov", "Jo‘rayev", "Toshmatov", "Mirzayev", "Azimov", "Haydarov", "Ortiqov", "Sultonov", "Bakirov", "Davronov", "Fayzullayev", "G‘aniyev", "Ibragimov", "Komilov", "Latipov", "Muminov", "Nurmatov", "Olimov", "Po‘latov", "Qosimov", "Ruziyev", "Salimov", "Shukurov", "To‘xtayev", "Usmonov", "Valiyev", "Xudoyberdiyev", "Yo‘ldoshev", "Zokirov", "Boboyev", "Eshonqulov", "Islomov", "Jalilov", "Abduraximov", "Ahmedov", "Berdiyev", "Choriyev", "Egamberdiyev", "Hamroyev", "Jumayev", "Kenjayev", "Mamatov", "Mamadaliyev", "Norqulov", "Ochilov", "Qurbonov", "Rajabov", "Safarov", "Sharipov", "Tojiboyev", "Xoliqov", "Yoqubov", "Zaripov"];
const words = ["coder", "algo", "dev", "cp", "byte", "logic", "pro", "uz", "dp", "graph", "bit", "x", "ace", "max", "code"];

const latin = (s) => s.replace(/[‘’'`]/g, "");
// readable passwords: no 0/O, 1/l/I to mix up when copied off paper
const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
const password = () => Array.from({ length: 10 }, () => alphabet[randomInt(alphabet.length)]).join("");

const usedNames = new Set();
function person() {
  const isF = randomInt(100) < 40;
  const first = pick(isF ? female : male);
  let last = pick(surnames);
  if (isF) last = last.replace(/ov$/, "ova").replace(/yev$/, "yeva").replace(/ev$/, "eva");
  const f = latin(first).toLowerCase(), l = latin(last).toLowerCase();
  const year = String(2006 + randomInt(10)).slice(2);
  const styles = [
    () => `${f}_${l}`, () => `${f}${year}`, () => `${f}.${l[0]}`, () => `${l}_${f[0]}`,
    () => `${f}_${pick(words)}`, () => `${pick(words)}_${f}`, () => `${f}${randomInt(1000)}`,
    () => `${f[0]}${l}`, () => `${f}_${l}${year}`,
  ];
  let username;
  do username = pick(styles)().replace(/[^a-z0-9_]/g, "_").slice(0, 20);
  while (username.length < 3 || usedNames.has(username));
  usedNames.add(username);
  return { username, display_name: `${first} ${last}`, email: `${username}@${domain}`, password: password() };
}

async function api(path, init) {
  const r = await fetch(url + path, { ...init, headers: { ...headers, ...init?.headers } });
  if (!r.ok) throw new Error(`${init?.method ?? "GET"} ${path}: ${r.status} ${await r.text()}`);
  return r.status === 204 ? null : r.json();
}

async function createOne(p) {
  const user = await api("/auth/v1/admin/users", {
    method: "POST",
    body: JSON.stringify({
      email: p.email, password: p.password, email_confirm: true,
      user_metadata: { username: p.username, display_name: p.display_name, student_batch: batch },
    }),
  });
  // the profile trigger walks to a free username if this one was taken
  const [profile] = await api(`/rest/v1/profiles?id=eq.${user.id}&select=username`);
  p.username = profile?.username ?? p.username;
}

async function cleanBatch() {
  let removed = 0;
  for (let page = 1; ; page++) {
    const { users } = await api(`/auth/v1/admin/users?page=${page}&per_page=1000`);
    const mine = users.filter((u) => u.user_metadata?.student_batch === batch);
    for (const u of mine) await api(`/auth/v1/admin/users/${u.id}`, { method: "DELETE" });
    removed += mine.length;
    if (users.length < 1000) break;
    if (mine.length) page--; // the page shifted under us
  }
  console.log(`removed ${removed} accounts of batch ${batch}`);
}

function writeCsv(people) {
  const cell = (s) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
  const rows = [["#", "Ism familiya", "Nik", "Login (email)", "Parol"],
    ...people.map((p, i) => [String(i + 1), p.display_name, p.username, p.email, p.password])];
  mkdirSync("exports", { recursive: true });
  const file = `exports/student-accounts-${batch}${dryRun ? "-dry-run" : ""}.csv`;
  // BOM so Excel opens the ‘ in names as UTF-8
  writeFileSync(file, "﻿" + rows.map((r) => r.map(cell).join(",")).join("\r\n") + "\r\n");
  console.log(`wrote ${file}`);
}

if (clean) await cleanBatch();
else {
  const people = Array.from({ length: count }, person);
  const created = [];
  if (!dryRun) {
    try {
      for (let i = 0; i < people.length; i += 10) {
        const chunk = people.slice(i, i + 10);
        const results = await Promise.allSettled(chunk.map(createOne));
        created.push(...chunk.filter((_, j) => results[j].status === "fulfilled"));
        const failed = results.find((r) => r.status === "rejected");
        if (failed) throw failed.reason;
        process.stdout.write(`\r${created.length}/${count}`);
      }
    } finally {
      // whatever got created is written out, so a failed run never strands logins
      console.log(`\ncreated ${created.length} accounts (batch ${batch})`);
      writeCsv(created);
    }
  } else writeCsv(people);
}
