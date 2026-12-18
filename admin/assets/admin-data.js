/* Pakartot.lt administravimas — prototipo duomenys.

   One mock dataset for every admin screen, so the same person, payment,
   coupon or playlist reads the same wherever it appears (user card,
   subscriptions list, audit log). People are fictional. Catalogue names,
   covers and AGATA playlists are the same real ones the public prototype
   uses, so the two prototypes can be reviewed side by side.

   "Today" in the prototype is 2026-12-08. */

const TODAY = "2026-12-08";

/* the signed-in administrator (AD-01: one admin role, full access, TOTP) */
const ADMIN = { id: "a1", name: "Rūta Jonaitienė", email: "ruta.jonaitiene@agata.lt", initials: "RJ", tone: 3 };

const ADMINS = [
  ADMIN,
  { id: "a2", name: "Tomas Petrauskas", email: "tomas.petrauskas@agata.lt", initials: "TP", tone: 2 },
];

/* ----------------------------------------------------------------------------
   Roles. "registruotas" = account without listening rights; "klausytojas" =
   subscription or coupon; "pro" = granted by an admin only; "admin" = AD-01.
   ------------------------------------------------------------------------- */
const ROLE_LABELS = {
  registruotas: "Registruotas",
  klausytojas: "Klausytojas",
  pro: "Klausytojas PRO",
  admin: "Administratorius",
};

/* subscription states as the admin sees them (AD-08) */
const SUB_LABELS = {
  aktyvi: "Aktyvi",
  atsaukta: "Pratęsimas išjungtas",
  nepavyko: "Nepavyko nurašyti",
  pasibaigusi: "Pasibaigusi",
  kuponas: "Aktyvi (kuponas)",
  rankine: "Suteikta rankiniu būdu",
  nera: "Nėra",
};

/* one line per state: the legend on the user card and the badge tooltip */
const SUB_HELP = {
  aktyvi: "Apmokėta per mokėjimų sistemą. Klauso; pratęsiama automatiškai, jei pratęsimas įjungtas.",
  kuponas: "Suteikta kuponu. Klauso iki pabaigos datos; automatiškai nepratęsiama.",
  rankine: "Suteikė administratorius be mokėjimo. Klauso iki pabaigos datos.",
  atsaukta: "Automatinis pratęsimas išjungtas. Klauso iki pabaigos datos, po to – Registruotas.",
  nepavyko: "Automatinis nurašymas nepavyko. Dar klauso; sistema bandys dar kartą po 3 d.",
  pasibaigusi: "Laikotarpis baigėsi. Nebeklauso – naudotojas Registruotas.",
  nera: "Prenumeratos niekada neturėjo. Kuria grojaraščius, bet klausytis negali.",
};

/* the status filter is grouped by what the admin has to do about it */
const SUB_GROUPS = [
  { key: "aktyvios", label: "Aktyvios", statuses: ["aktyvi", "kuponas", "rankine"] },
  { key: "rizika", label: "Rizika", statuses: ["nepavyko", "atsaukta"] },
  { key: "baigesi", label: "Baigėsi", statuses: ["pasibaigusi"] },
];

/* platform-wide figures (illustrative, ~50 k users). One source, so the
   dashboard and the subscriptions page can never disagree. */
const TOTALS = {
  users: 49712,
  newUsers7d: 186,
  activeSubs: 3412,
  activeAutoRenew: 3106,
  pro: 287,
  /* new subscriptions, month to date vs the same days of last month */
  newSubsMtd: { from: "2026-12-01", to: TODAY, count: 64, prevFrom: "2026-11-01", prevTo: "2026-11-08", prevCount: 58, prevMonthTotal: 212 },
  auditEntries: 1024,
};

/* where the current period came from */
const SUB_SOURCE = {
  kortele: "Mokėjimas kortele",
  kuponas: "Kuponas",
  rankinis: "Suteikė administratorius",
  migracija: "Perkelta iš seno Pakartot.lt",
};

/* ----------------------------------------------------------------------------
   Users (AD-06, AD-07)
   ------------------------------------------------------------------------- */
const USERS = [
  {
    id: "u1001", name: "Kristina Vaitkutė", email: "kristina.v@example.lt", role: "klausytojas", tone: 1,
    verified: true, registered: "2025-03-14", lastLogin: "2026-12-07 21:14", methods: ["El. paštas", "Google"], birth: "1991-06-02",
    sub: { status: "aktyvi", source: "kortele", until: "2027-03-14", nextCharge: "2027-03-14", autoRenew: true, card: "Mastercard •••• 4471" },
    playlists: 14, marketing: true,
  },
  {
    id: "u1002", name: "Mindaugas Rimkus", email: "m.rimkus@radijas-zip.lt", role: "pro", tone: 2,
    verified: true, registered: "2019-09-02", lastLogin: "2026-12-08 08:02", methods: ["El. paštas"], birth: "1984-11-19",
    sub: { status: "aktyvi", source: "kortele", until: "2027-09-02", nextCharge: "2027-09-02", autoRenew: true, card: "Visa •••• 0932" },
    playlists: 3, marketing: false, proSince: "2026-11-30", proReason: "Radijo stotis „ZIP FM“, AGATA sutartis Nr. 2026/118",
  },
  {
    id: "u1003", name: "Eglė Stankevičienė", email: "egle.stank@gmail.com", role: "registruotas", tone: 3,
    verified: true, registered: "2026-12-01", lastLogin: "2026-12-06 19:40", methods: ["Google"], birth: "1977-02-27",
    sub: { status: "nera" },
    playlists: 2, marketing: true,
  },
  {
    id: "u1004", name: "Paulius Grigas", email: "paulius.grigas@inbox.lt", role: "klausytojas", tone: 4,
    verified: true, registered: "2024-12-10", lastLogin: "2026-12-02 11:05", methods: ["El. paštas"], birth: "1999-08-08",
    sub: { status: "nepavyko", source: "kortele", until: "2026-12-10", nextCharge: "2026-12-11", autoRenew: true, card: "Visa •••• 2210", retry: "2026-12-11" },
    playlists: 6, marketing: false,
  },
  {
    id: "u1005", name: "Ieva Morkūnaitė", email: "ieva.morkunaite@example.lt", role: "registruotas", tone: 5,
    verified: false, registered: "2026-12-07", lastLogin: "—", methods: ["El. paštas"], birth: "2003-04-30",
    sub: { status: "nera" },
    playlists: 0, marketing: false,
  },
  {
    id: "u1006", name: "Darius Kairys", email: "dkairys@lrt.lt", role: "pro", tone: 6,
    verified: true, registered: "2017-05-22", lastLogin: "2026-12-05 14:22", methods: ["El. paštas"], birth: "1972-01-15",
    sub: { status: "rankine", source: "rankinis", until: "2027-12-31", nextCharge: null, autoRenew: false },
    playlists: 21, marketing: false, proSince: "2026-11-30", proReason: "LRT Radijas, migracija pagal AGATA PRO sąrašą",
  },
  {
    id: "u1007", name: "Gabija Petrauskaitė", email: "gabija.p@example.lt", role: "klausytojas", tone: 1,
    verified: true, registered: "2026-11-21", lastLogin: "2026-12-08 07:31", methods: ["Google"], birth: "2008-10-03",
    sub: { status: "kuponas", source: "kuponas", until: "2027-06-03", nextCharge: null, autoRenew: false, coupon: "8QH2-TR4M-J6WC" },
    playlists: 4, marketing: true,
  },
  {
    id: "u1008", name: "Andrius Valančius", email: "andrius.valancius@example.lt", role: "klausytojas", tone: 2,
    verified: true, registered: "2023-01-30", lastLogin: "2026-11-29 22:47", methods: ["El. paštas", "Google"], birth: "1988-05-12",
    sub: { status: "atsaukta", source: "kortele", until: "2027-01-30", nextCharge: null, autoRenew: false, card: "Visa •••• 7788" },
    playlists: 9, marketing: false,
  },
  {
    id: "u1009", name: "Laura Žukauskė", email: "laura.zuk@example.lt", role: "registruotas", tone: 3,
    verified: true, registered: "2022-07-04", lastLogin: "2026-11-02 18:10", methods: ["El. paštas"], birth: "1995-12-24",
    sub: { status: "pasibaigusi", source: "kortele", until: "2026-11-02", nextCharge: null, autoRenew: false },
    playlists: 12, marketing: true,
  },
  {
    id: "u1010", name: "Tomas Petrauskas", email: "tomas.petrauskas@agata.lt", role: "admin", tone: 2,
    verified: true, registered: "2026-10-01", lastLogin: "2026-12-08 08:45", methods: ["El. paštas"], birth: "1986-03-09",
    sub: { status: "nera" }, adminNote: "Administratorius klauso ir parsisiunčia be prenumeratos",
    playlists: 1, marketing: false, twoFa: true,
  },
  {
    id: "u1011", name: "Rūta Jonaitienė", email: "ruta.jonaitiene@agata.lt", role: "admin", tone: 3,
    verified: true, registered: "2026-10-01", lastLogin: "2026-12-08 09:12", methods: ["El. paštas"], birth: "1980-07-21",
    sub: { status: "nera" }, adminNote: "Administratorius klauso ir parsisiunčia be prenumeratos",
    playlists: 5, marketing: false, twoFa: true,
  },
  {
    id: "u1012", name: "Simonas Bartkus", email: "simonas@bartkus.lt", role: "klausytojas", tone: 4,
    verified: true, registered: "2021-02-18", lastLogin: "2026-12-07 23:59", methods: ["El. paštas"], birth: "1993-09-14",
    sub: { status: "migracija", source: "migracija", until: "2027-02-18", nextCharge: "2027-02-18", autoRenew: false, note: "Kortelė dar neįvesta – kvietimas bus išsiųstas likus 14 d." },
    playlists: 31, marketing: true,
  },
  {
    id: "u1013", name: "Monika Jankauskaitė", email: "monika.jank@example.lt", role: "klausytojas", tone: 5,
    verified: true, registered: "2026-06-19", lastLogin: "2026-12-04 17:16", methods: ["Google"], birth: "2001-01-01",
    sub: { status: "aktyvi", source: "kortele", until: "2027-06-19", nextCharge: "2027-06-19", autoRenew: true, card: "Mastercard •••• 1904" },
    playlists: 2, marketing: false,
  },
  {
    id: "u1014", name: "Vytautas Navickas", email: "vnavickas@pukas.lt", role: "pro", tone: 6,
    verified: true, registered: "2018-03-03", lastLogin: "2026-12-08 06:58", methods: ["El. paštas"], birth: "1969-04-04",
    sub: { status: "aktyvi", source: "kortele", until: "2027-03-03", nextCharge: "2027-03-03", autoRenew: true, card: "Visa •••• 5560" },
    playlists: 7, marketing: false, proSince: "2026-11-30", proReason: "Radijo stotis „Pūkas“, migracija pagal AGATA PRO sąrašą",
  },
  {
    id: "u1015", name: "Agnė Butkutė", email: "agne.butkute@example.lt", role: "klausytojas", tone: 1,
    verified: true, registered: "2025-12-12", lastLogin: "2026-12-08 08:30", methods: ["El. paštas"], birth: "1997-07-17",
    sub: { status: "aktyvi", source: "kortele", until: "2026-12-12", nextCharge: "2026-12-12", autoRenew: true, card: "Visa •••• 3011", reminderSent: "2026-11-28" },
    playlists: 5, marketing: true,
  },
  {
    id: "u1016", name: "Jonas Kazlauskas", email: "jonas.k@example.lt", role: "registruotas", tone: 2,
    verified: true, registered: "2020-10-10", lastLogin: "2026-10-15 12:00", methods: ["El. paštas"], birth: "1964-10-10",
    sub: { status: "pasibaigusi", source: "migracija", until: "2026-10-10", nextCharge: null, autoRenew: false },
    playlists: 18, marketing: false,
  },
  {
    id: "u1017", name: "Rasa Lukošienė", email: "rasa.lukosiene@example.lt", role: "klausytojas", tone: 3,
    verified: true, registered: "2026-12-03", lastLogin: "2026-12-07 20:20", methods: ["El. paštas"], birth: "1990-02-14",
    sub: { status: "aktyvi", source: "kortele", until: "2027-12-03", nextCharge: "2027-12-03", autoRenew: true, card: "Mastercard •••• 8820" },
    playlists: 1, marketing: true,
  },
  {
    id: "u1018", name: "Buvęs naudotojas", email: "anonimizuota-7f3a@pakartot.lt", role: "registruotas", tone: 6,
    verified: true, registered: "2016-04-01", lastLogin: "—", methods: [], birth: "—", anonymized: "2026-11-20",
    sub: { status: "nera" },
    playlists: 0, marketing: false,
  },
];

/* SUB_LABELS has no "migracija" status: a migrated subscriber is simply
   active, the source says where it came from */
USERS.forEach(u => { if (u.sub.status === "migracija") u.sub.status = "aktyvi"; });

/* ----------------------------------------------------------------------------
   Payments (AD-08). The payment provider's reference only — never card data.
   The provider changes from Paysera to SEB (2026-12-17), so the designs say
   "mokėjimų sistema" and the field is the neutral `payRef`.
   ------------------------------------------------------------------------- */
const PAYMENT_LABELS = { apmoketa: "Apmokėta", nepavyko: "Nepavyko", grazinta: "Grąžinta", laukiama: "Laukiama" };
const PAYMENT_TYPES = { pirkimas: "Pirkimas", pratesimas: "Automatinis pratęsimas", bandymas: "Pakartotinis bandymas" };

const PAYMENTS = [
  { id: "p9021", userId: "u1017", date: "2026-12-03 10:41", amount: 4.99, status: "apmoketa", type: "pirkimas", payRef: "MOK-58301942" },
  { id: "p9020", userId: "u1004", date: "2026-12-08 03:00", amount: 4.99, status: "nepavyko", type: "pratesimas", payRef: "MOK-58301877", error: "Nepakanka lėšų (51)" },
  { id: "p9019", userId: "u1013", date: "2026-11-30 18:22", amount: 4.99, status: "grazinta", type: "pirkimas", payRef: "MOK-58299310", refund: { amount: 4.99, date: "2026-12-01", by: "Rūta Jonaitienė", reason: "Dvigubas mokėjimas – grąžinta mokėjimų sistemos savitarnoje", ref: "MOK-R-11204" } },
  { id: "p9018", userId: "u1013", date: "2026-06-19 09:05", amount: 4.99, status: "apmoketa", type: "pirkimas", payRef: "MOK-55110092" },
  { id: "p9017", userId: "u1001", date: "2026-03-14 03:00", amount: 4.99, status: "apmoketa", type: "pratesimas", payRef: "MOK-52018840" },
  { id: "p9016", userId: "u1001", date: "2025-03-14 12:17", amount: 4.99, status: "apmoketa", type: "pirkimas", payRef: "MOK-47110223" },
  /* older history of a long-time user (old system), to show the collapsed list */
  { id: "p9015", userId: "u1001", date: "2024-03-14 03:00", amount: 4.99, status: "apmoketa", type: "pratesimas", payRef: "MOK-39820117" },
  { id: "p9014", userId: "u1001", date: "2023-03-17 03:00", amount: 4.99, status: "apmoketa", type: "pratesimas", payRef: "MOK-31175402" },
  { id: "p9013", userId: "u1001", date: "2023-03-14 03:00", amount: 4.99, status: "nepavyko", type: "pratesimas", payRef: "MOK-31160958", error: "Nepakanka lėšų" },
  { id: "p9012", userId: "u1001", date: "2022-03-14 18:41", amount: 4.99, status: "apmoketa", type: "pirkimas", payRef: "MOK-24409311" },
  { id: "p9015", userId: "u1002", date: "2026-09-02 03:00", amount: 4.99, status: "apmoketa", type: "pratesimas", payRef: "MOK-56620017" },
  { id: "p9014", userId: "u1008", date: "2026-01-30 03:00", amount: 4.99, status: "apmoketa", type: "pratesimas", payRef: "MOK-51200981" },
  { id: "p9013", userId: "u1014", date: "2026-03-03 03:00", amount: 4.99, status: "apmoketa", type: "pratesimas", payRef: "MOK-51880420" },
  { id: "p9012", userId: "u1015", date: "2025-12-12 20:44", amount: 4.99, status: "apmoketa", type: "pirkimas", payRef: "MOK-50013377" },
  { id: "p9011", userId: "u1009", date: "2026-11-02 03:00", amount: 4.99, status: "nepavyko", type: "pratesimas", payRef: "MOK-57920011", error: "Kortelės galiojimas pasibaigęs (54)" },
  { id: "p9010", userId: "u1009", date: "2026-11-05 03:00", amount: 4.99, status: "nepavyko", type: "bandymas", payRef: "MOK-57950146", error: "Kortelės galiojimas pasibaigęs (54)" },
  { id: "p9009", userId: "u1004", date: "2025-12-10 15:30", amount: 4.99, status: "apmoketa", type: "pirkimas", payRef: "MOK-49990012" },
];

/* ----------------------------------------------------------------------------
   Coupons (AD-09, reworked at the meeting on 2026-12-17). The admin creates a
   SERIES: `count` codes, each usable `uses` times (by different users).
   - one code used by many (count 1, uses 100) – the admin may type the code;
   - many random codes (count > 1) – always generated, never typed.
   `days` = Klausytojas days granted (typed by hand, any number);
   `from`–`to` = when the codes can be redeemed. Code format: 3 blocks of 4.
   A code link (pakartot.lt/kuponas/<code>) leads to log-in / registration.
   redemptions = [{ user, at }]; a user redeems the same code only once.
   ------------------------------------------------------------------------- */
const COUPON_STATUS = { galioja: "Galioja", negalioja: "Dar negalioja", pasibaigusi: "Pasibaigusi", atsaukta: "Panaikinta" };
const COUPON_LINK = code => `https://pakartot.lt/kuponas/${code}`;

const COUPON_SERIES = [
  { id: "s9", note: "LRT Opus laidos klausytojų žaidimas", days: 30, from: "2026-12-08", to: "2027-01-31", count: 3, uses: 1,
    created: "2026-12-07 16:05", by: "Tomas Petrauskas",
    codes: [
      { code: "R8N4-VD3H-K2QX", redemptions: [] },
      { code: "K2T7-BQ5W-M9PA", redemptions: [{ user: "u1009", at: "2026-12-08 10:14" }] },
      { code: "5MX9-JC2R-T7WE", redemptions: [] },
    ] },
  { id: "s8", note: "LRT Klasika laidos „Ryto garsai“ prizas", days: 365, from: "2026-12-08", to: "2027-03-31", count: 1, uses: 1,
    created: "2026-12-08 08:58", by: "Rūta Jonaitienė",
    codes: [{ code: "3ZP9-AM7K-WQ4D", redemptions: [] }] },
  { id: "s7", note: "Muzikinis žaidimas „Atspėk dainą“ – Kalėdų mugė", days: 14, from: "2026-12-10", to: "2026-12-31", count: 10, uses: 10,
    created: "2026-12-06 12:30", by: "Tomas Petrauskas",
    codes: [
      { code: "GJ7K-2WQM-ZP4X", redemptions: [] }, { code: "HN3R-8TAE-QD5V", redemptions: [] },
      { code: "WC6M-K4PZ-R9TB", redemptions: [] }, { code: "Y2DX-7HJN-MA3Q", redemptions: [] },
      { code: "P8VK-E5RW-3GZM", redemptions: [] }, { code: "T4QA-N9XC-6JHD", redemptions: [] },
      { code: "B5WZ-3MPK-8RVE", redemptions: [] }, { code: "Q9EH-6TDX-2NWA", redemptions: [] },
      { code: "M3RJ-V7GQ-5KPZ", redemptions: [] }, { code: "D6NP-4ZAW-9XTC", redemptions: [] },
    ] },
  { id: "s6", note: "Klausytojų klubas – kalėdinė dovana", days: 30, from: "2026-12-01", to: "2026-12-31", count: 1, uses: 100,
    created: "2026-12-01 09:10", by: "Rūta Jonaitienė",
    codes: [{ code: "KALEDOS2026", redemptions: [
      { user: "u1001", at: "2026-12-01 20:44" }, { user: "u1012", at: "2026-12-02 08:15" }, { user: "u1002", at: "2026-12-04 19:02" },
    ], extraUses: 38 }] },
  { id: "s5b", note: "Kalėdinis konkursas su LRT Klasika – laimėtoja", days: 183, from: "2026-12-02", to: "2027-01-31", count: 1, uses: 1,
    created: "2026-12-02 10:20", by: "Rūta Jonaitienė",
    codes: [{ code: "8QH2-TR4M-J6WC", redemptions: [{ user: "u1007", at: "2026-12-02 11:05" }] }] },
  { id: "s5", note: "Kompensacija už grojimo sutrikimą (naudotojo laiškas)", days: 183, from: "2026-12-04", to: "2027-01-31", count: 1, uses: 1,
    created: "2026-12-04 11:20", by: "Rūta Jonaitienė",
    codes: [{ code: "H7R5-QE9X-4TMB", redemptions: [{ user: "u1012", at: "2026-12-05 09:30" }] }] },
  { id: "s4", note: "Muzikos mokytojai – Vilniaus B. Dvariono m. mokykla", days: 365, from: "2026-11-24", to: "2027-06-30", count: 1, uses: 20,
    created: "2026-11-24 09:40", by: "Tomas Petrauskas", cancelledBy: "Tomas Petrauskas", cancelledAt: "2026-12-05 13:40", cancelReason: "Kodas paskelbtas viešai socialiniame tinkle",
    codes: [{ code: "4LP8-ZR6C-DVRN", redemptions: [{ user: "u1013", at: "2026-11-26 13:04" }] }] },
  { id: "s3", note: "Konkurso „Dainų dainelė“ laimėtojams", days: 30, from: "2026-11-10", to: "2026-11-30", count: 2, uses: 1,
    created: "2026-11-10 14:00", by: "Rūta Jonaitienė",
    codes: [
      { code: "2KC7-RW9J-PX4M", redemptions: [{ user: "u1001", at: "2026-11-14 20:01" }] },
      { code: "6QA4-PM8E-ZT3K", redemptions: [] },
    ] },
];
/* uses (incl. extraUses: mock users not listed one by one) */
function couponCodeUsed(c) { return c.redemptions.length + (c.extraUses || 0); }
function couponSeriesUsed(s) { return s.codes.reduce((n, c) => n + couponCodeUsed(c), 0); }
function couponSeriesStatus(s) {
  if (s.cancelledAt) return "atsaukta";
  if (s.to < TODAY) return "pasibaigusi";
  if (s.from > TODAY) return "negalioja";
  return "galioja";
}

/* ----------------------------------------------------------------------------
   Catalogue: pakartot's own copy, written by mano.agata.lt. Read-only in
   the admin – no catalogue editing here. Used by the playlist track search.
   One row = one recording on one release (single, album or compilation):
   the same recording can sit on several releases with the release's cover.
   agataId = mano.agata.lt ID, pkId = Pakartot ID (both exist today).
   restricted = the rights holder unticked "show on pakartot.lt" in
   mano.agata.lt after release: the track stays visible and searchable, but
   only Klausytojas PRO can play and download it. The public site never
   says why – other users just see a disabled play button.
   2026-12-17 (music section, music.html):
   - `lock` = the admin's own settings, on top of mano.agata.lt's:
     { show, play, download } (missing = allowed). Set for a whole album or
     for one track; a track in a playlist keeps its album's settings.
   - source "pakartot" = uploaded in the admin for a short-lived use (e.g. a
     music game at an event): no mano.agata.lt ID, MP3 only (no WAV), never
     synced back, can be deleted. `uploadAlbum` groups the tracks of one
     upload album (a single is an album of one), so later uploads can be
     added to it and the whole album deleted at once. `uploadedBy`,
     `uploadedAt`, `purpose`, `no` (track number in that album).
   ------------------------------------------------------------------------- */
const CATALOG_TRACKS = [
  { id: "t1",   agataId: "1318537", pkId: "90263", release: "Albumas",title: "Labas rytas", artist: "Biplan", album: "Bilietas į Rojų", year: 2005, dur: "3:41", cover: null, lock: { play: false }, lockBy: "Rūta Jonaitienė", lockAt: "2026-11-28", lockReason: "Leidėjo prašymas – klausyti negalima, PRO gali parsisiųsti", lockScope: "albumas" },
  { id: "t2",   agataId: "1318674", pkId: "90316", release: "Singlas",title: "Rudenį snaigės", artist: "Jessica Shy", album: "Rudenį snaigės", year: 2021, dur: "3:12", cover: null },
  { id: "t3",   agataId: "1318811", pkId: "90369", release: "Singlas",title: "Šalta", artist: "Vaidas Baumila", album: "Šalta", year: 2019, dur: "3:26", cover: null },
  { id: "t4",   agataId: "1318948", pkId: "90422", release: "Albumas",title: "Paskui tave", artist: "GJan", album: "Ji - Angelo", year: 2024, dur: "3:04", cover: "assets/covers/al-gjan.jpg" },
  { id: "t5",   agataId: "1319085", pkId: "90475", release: "Singlas",title: "Dvylika", artist: "FC Baseball", album: "Dvylika", year: 2023, dur: "2:58", cover: null },
  { id: "t6",   agataId: "1319222", pkId: "90528", release: "Albumas",title: "Kitoks pasaulis", artist: "Andrius Mamontovas", album: "Tylos namai", year: 2012, dur: "4:18", cover: null },
  { id: "t7",   agataId: "1319359", pkId: "90581", release: "Albumas",title: "Simple Joy", artist: "The Roop", album: "Concrete Flowers", year: 2023, dur: "2:51", cover: null },
  { id: "t8",   agataId: "1319496", pkId: "90634", release: "Singlas",title: "Kol vakaras ilgas", artist: "Donny Montell", album: "Kol vakaras ilgas", year: 2022, dur: "3:33", cover: null },
  { id: "t9",   agataId: "1319633", pkId: "90687", release: "Singlas",title: "Apelsinas", artist: "Jautì", album: "Apelsinas", year: 2024, dur: "2:47", cover: null },
  { id: "t10",  agataId: "1319770", pkId: "90740", release: "Albumas",title: "Naktinėj autostradoj", artist: "GJan", album: "Ji - Angelo", year: 2024, dur: "3:29", cover: "assets/covers/al-gjan.jpg" },
  { id: "t11",  agataId: "1319907", pkId: "90793", release: "Albumas",title: "Man žalia", artist: "GJan", album: "Ji - Angelo", year: 2024, dur: "2:55", cover: "assets/covers/al-gjan.jpg" },
  { id: "t12",  agataId: "1320044", pkId: "90846", release: "Albumas",title: "Gaila", artist: "GJan", album: "Ji - Angelo", year: 2024, dur: "3:18", cover: "assets/covers/al-gjan.jpg", explicit: true, lock: { show: false, play: false, download: false }, lockBy: "Tomas Petrauskas", lockAt: "2026-12-03", lockReason: "Teisių ginčas tarp atlikėjų – nerodyti, kol išsiaiškinsime", lockScope: "kūrinys" },
  { id: "t13",  agataId: "1320181", pkId: "90899", release: "Singlas",title: "Vėjas lange", artist: "AIRIJA", album: "Vėjas lange", year: 2025, dur: "3:44", cover: "assets/covers/top-airija.jpg" },
  { id: "t14",  agataId: "1320318", pkId: "90952", release: "Singlas",title: "Ne bet kokia aš mergelė buvau", artist: "OKATA", album: "Ne bet kokia", year: 2025, dur: "3:02", cover: "assets/covers/top-okata.jpg" },
  { id: "t15",  agataId: "1320455", pkId: "91005", release: "Singlas",title: "Vai tu rūta rūta", artist: "Saulius Spindi feat. Nika Ganga", album: "Vai tu rūta", year: 2025, dur: "3:37", cover: "assets/covers/top-spindi.jpg" },
  { id: "t16",  agataId: "1320592", pkId: "91058", release: "Albumas",title: "Nostalgiškas tango", artist: "Vytautas Kernagis", album: "Kaip gyveni, Vytautai?", year: 1996, dur: "3:55", cover: null },
  { id: "t17",  agataId: "1320729", pkId: "91111", release: "Albumas",title: "Čiuto čiuto", artist: "Vytautas Kernagis", album: "Kaip gyveni, Vytautai?", year: 1996, dur: "2:40", cover: null },
  { id: "t17r", agataId: "1320729", pkId: "91111", release: "Rinkinys", title: "Čiuto čiuto", artist: "Vytautas Kernagis", album: "Vytautas Kernagis. Rinktinė", year: 2008, dur: "2:40", cover: null },
  { id: "t18",  agataId: "1320866", pkId: "91164", release: "Rinkinys",title: "Senamiesčio tango", artist: "Vytautas Kernagis", album: "Vytautas Kernagis. Rinktinė", year: 2008, dur: "3:21", cover: null },
  { id: "t19",  agataId: "1321003", pkId: "91217", release: "Albumas",title: "Noras surasti", artist: "IMBIERAS", album: "Noras surasti, menas suprasti", year: 2025, dur: "4:02", cover: "assets/covers/al-imbieras.jpg" },
  { id: "t20",  agataId: "1321140", pkId: "91270", release: "Albumas",title: "Dangaus akis", artist: "Lijundra", album: "Dangaus Akis", year: 2025, dur: "5:11", cover: "assets/covers/al-lijundra.jpg" },
  { id: "t21",  agataId: "1321277", pkId: "91323", release: "Singlas",title: "Blue Lights", artist: "SANDRA MAC", album: "Blue Lights", year: 2025, dur: "3:48", cover: "assets/covers/al-sandra-mac.jpg" },
  { id: "t22",  agataId: "1321414", pkId: "91376", release: "Singlas",title: "NYRU", artist: "PALE TRUST", album: "NYRU", year: 2025, dur: "4:26", cover: "assets/covers/al-pale-trust.jpg" },
  { id: "t23",  agataId: "1321551", pkId: "91429", release: "Albumas",title: "Deganti širdis", artist: "RUGÌ", album: "Deganti Širdis", year: 2025, dur: "3:09", cover: "assets/covers/al-rugi.jpg" },
  { id: "t24",  agataId: "1321688", pkId: "91482", release: "Albumas",title: "Kelias į pilnatį", artist: "MĖNULIO FAZĖ", album: "Kelias į pilnatį", year: 2025, dur: "4:40", cover: "assets/covers/al-menulio-faze.jpg" },
  { id: "t25",  agataId: "1321825", pkId: "91535", release: "Singlas",title: "Seoul Strazas", artist: "Leonardas Pilkauskas", album: "Seoul Strazas", year: 2025, dur: "3:58", cover: "assets/covers/al-pilkauskas.jpg" },
  { id: "t26",  agataId: "1321962", pkId: "91588", release: "Singlas",title: "shadowgenie", artist: "Ginnei", album: "shadowgenie", year: 2025, dur: "2:36", cover: "assets/covers/al-ginnei.jpg" },
  { id: "t27",  agataId: "1322099", pkId: "91641", release: "Singlas",title: "Berželis", artist: "Berzea", album: "Berželis", year: 2025, dur: "3:15", cover: "assets/covers/sg-berzea.jpg" },
  { id: "t28",  agataId: "1322236", pkId: "91694", release: "Singlas",title: "Lopšinė", artist: "Goda Kukučionė", album: "Lopšinė", year: 2025, dur: "3:50", cover: "assets/covers/sg-goda-kukucione.jpg" },
  { id: "t29",  agataId: "1322373", pkId: "91747", release: "Singlas",title: "Tu ir aš", artist: "Karolina", album: "Tu ir aš", year: 2025, dur: "3:01", cover: "assets/covers/sg-karolina.jpg" },
  { id: "t30",  agataId: "1322510", pkId: "91800", release: "Singlas",title: "Midnight", artist: "Pauleen", album: "Midnight", year: 2025, dur: "3:27", cover: "assets/covers/sg-pauleen.jpg" },
  { id: "t31",  agataId: "1322647", pkId: "91853", release: "Singlas",title: "Šviesa", artist: "Smilgevičiūtė", album: "Šviesa", year: 2025, dur: "3:39", cover: "assets/covers/top-smilgeviciute-1.jpg", restricted: true },
  /* uploaded in the admin (2026-12-17): not from mano.agata.lt */
  { id: "u-t1", source: "pakartot", uploadAlbum: "ua1", no: 1, agataId: null, pkId: "92011", release: "Singlas", title: "Atspėk dainą – 1 raundas", artist: "AGATA renginiai", album: "Kalėdų mugės žaidimas", year: 2026, dur: "1:30", cover: null,
    uploadedBy: "Tomas Petrauskas", uploadedAt: "2026-12-06 15:20", purpose: "Muzikinis žaidimas Kalėdų mugėje, 12-10–12-31" },
  { id: "u-t2", source: "pakartot", uploadAlbum: "ua1", no: 2, agataId: null, pkId: "92012", release: "Singlas", title: "Atspėk dainą – 2 raundas", artist: "AGATA renginiai", album: "Kalėdų mugės žaidimas", year: 2026, dur: "1:45", cover: null,
    uploadedBy: "Tomas Petrauskas", uploadedAt: "2026-12-06 15:22", purpose: "Muzikinis žaidimas Kalėdų mugėje, 12-10–12-31" },
];

/* ----------------------------------------------------------------------------
   AGATA playlists (AD-04, AD-05). onHome + homeOrder drive the home page.
   No genre: dropped from AGATA playlist creation (design review, 2026-12-08).
   openToAll = anyone can listen, also visitors who are not logged in and
   users without a subscription (events, games). Switched on and off any
   time. Otherwise a normal playlist: PRO users can download it.
   copiedFrom = made from a user's playlist ("promote" = copy, workshop
   2026-12-10); the copy does not follow later changes by the owner.
   ------------------------------------------------------------------------- */
const AGATA_PLAYLISTS = [
  { id: "cukrus-ausims", title: "Cukrus ausims", cover: "assets/covers/pl-cukrus-ausims.jpg",
    desc: "Saldžiausi lietuviški posmai vienoje vietoje – nuo Biplan iki Jessica Shy.",
    tracks: ["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10"], status: "paskelbtas", curated: true, onHome: true, homeOrder: 1,
    updated: "2026-12-04 15:02", updatedBy: "Rūta Jonaitienė", published: "2026-10-20" },
  { id: "saule-visu-garsu", title: "Saulė visu garsu", cover: "assets/covers/pl-saule-visu-garsu.jpg",
    desc: "Grojaraštis saulėtoms dienoms – šviesiausi lietuviški takeliai.",
    tracks: ["t13","t15","t14"], status: "paskelbtas", curated: true, onHome: true, homeOrder: 2,
    updated: "2026-11-28 10:44", updatedBy: "Tomas Petrauskas", published: "2026-10-20" },
  { id: "vytautas-kernagis-75", title: "Vytautas Kernagis. 75 metų šviesa", cover: "assets/covers/pl-kernagis.jpg",
    desc: "Jubiliejinis grojaraštis, skirtas Vytauto Kernagio 75-mečiui paminėti.",
    tracks: ["t16","t17","t18"], status: "paskelbtas", curated: true, onHome: true, homeOrder: 3, openToAll: true,
    updated: "2026-11-19 09:12", updatedBy: "Rūta Jonaitienė", published: "2026-11-19" },
  { id: "lietuviskas-rokas", title: "Lietuviškas rokas", cover: null, tone: 1,
    desc: "Nuo Antino iki šių dienų – gitaros, kurios skamba lietuviškai.",
    tracks: [], trackCount: 84, status: "paskelbtas", curated: true, onHome: true, homeOrder: 4,
    updated: "2026-11-12 13:30", updatedBy: "Tomas Petrauskas", published: "2026-10-20" },
  { id: "90-aukso-fondas", title: "90-ųjų aukso fondas", cover: null, tone: 2,
    desc: "Dešimtmetis, kai lietuviška estrada atrado save iš naujo.",
    tracks: [], trackCount: 120, status: "paskelbtas", curated: true, onHome: true, homeOrder: 5,
    updated: "2026-11-02 08:01", updatedBy: "Rūta Jonaitienė", published: "2026-10-20" },
  { id: "rytine-kava", title: "Rytinė kava", cover: null, tone: 3,
    desc: "Ramus rytas, garuojantis puodelis ir švelnūs balsai.",
    tracks: [], trackCount: 46, status: "paskelbtas", curated: false, onHome: true, homeOrder: 6,
    updated: "2026-10-28 16:44", updatedBy: "Rūta Jonaitienė", published: "2026-10-20",
    copiedFrom: { userPlaylist: "up-ryto-kava", title: "ryto kava ☕", owner: "u1001", at: "2026-10-27" } },
  { id: "naujoji-karta", title: "Naujoji karta", cover: null, tone: 4,
    desc: "2025 m. debiutai, kuriuos verta išgirsti pirmiems.",
    tracks: ["t19","t20","t21","t22","t23","t24","t25","t26"], status: "paskelbtas", curated: true, onHome: false, homeOrder: null,
    updated: "2026-12-06 11:15", updatedBy: "Tomas Petrauskas", published: "2026-11-30" },
  { id: "zaidimai-vasara", title: "Vasaros žaidynės – renginio muzika", cover: null, tone: 2,
    desc: "Muzika renginio dalyviams – klausyti galima be prenumeratos.",
    tracks: ["t13","t3","t31","t2","t12","t8"], status: "paskelbtas", curated: false, onHome: false, homeOrder: null, openToAll: true,
    updated: "2026-12-07 09:30", updatedBy: "Rūta Jonaitienė", published: "2026-12-07" },
  { id: "kaledos-lietuviskai", title: "Kalėdos lietuviškai", cover: null, tone: 5,
    desc: "Šventinės dainos ir giesmės lietuvių kalba.",
    tracks: ["t28","t29"], trackCount: 36, status: "juodrastis", curated: true, onHome: false, homeOrder: null,
    updated: "2026-12-08 08:52", updatedBy: "Rūta Jonaitienė", published: null },
  { id: "dainuojanti-revoliucija", title: "Dainuojanti revoliucija", cover: null, tone: 6,
    desc: "",
    tracks: [], trackCount: 0, status: "juodrastis", curated: false, onHome: false, homeOrder: null,
    updated: "2026-12-01 17:20", updatedBy: "Tomas Petrauskas", published: null },
];

/* ----------------------------------------------------------------------------
   Playlists made by users. Private until the owner shares them. The admin
   can copy a shared one into a new AGATA playlist draft ("promote" = copy,
   decided 2026-12-12); the copy keeps a note of where it came from.
   ------------------------------------------------------------------------- */
const USER_PLAYLISTS = [
  { id: "up-ryto-kava", title: "ryto kava ☕", owner: "u1001", shared: true, tracks: ["t2","t9","t28","t29","t30"], trackCount: 46, updated: "2026-12-03 07:40", copiedTo: "rytine-kava" },
  { id: "up-lt-rokas", title: "Lietuviškas rokas – tikras", owner: "u1012", shared: true, tracks: ["t1","t6","t16","t22","t24"], trackCount: 38, updated: "2026-12-06 22:15" },
  { id: "up-bėgimui", title: "Bėgimui", owner: "u1007", shared: true, tracks: ["t3","t5","t7","t8","t21","t23"], trackCount: 24, updated: "2026-12-05 18:02" },
  { id: "up-kernagis", title: "Kernagis visada", owner: "u1004", shared: true, tracks: ["t16","t17","t18"], trackCount: 17, updated: "2026-11-30 20:11" },
  { id: "up-naktis", title: "naktinė", owner: "u1015", shared: false, tracks: ["t10","t26","t30"], trackCount: 12, updated: "2026-12-07 01:34" },
  { id: "up-2025", title: "Mano 2025", owner: "u1001", shared: false, tracks: ["t13","t19","t20","t21"], trackCount: 29, updated: "2026-12-01 12:00" },
  { id: "up-darbui", title: "Darbui (be žodžių)", owner: "u1017", shared: true, tracks: ["t20","t22","t25"], trackCount: 9, updated: "2026-11-21 09:50" },
];

/* the two banners on the public site (AD-05, SV-23).
   visitor: fixed to the bottom of every page for visitors who are not logged in.
   registered: shown to logged-in users without a subscription.
   {kaina} is filled from the price setting, so changing the price never needs a
   copy edit. Button texts are fixed: "Registruotis" (never "nemokamai"),
   "Įsigyti prenumeratą", "Įvesti kuponą". */
/* 2026-12-17: an extra banner the admin can add (e.g. AGATA's own event) and
   the subscription text that subscription.html shows. Both are edited on
   homepage.html; the price itself stays in SETTINGS.price. */
const HOME_PROMO = {
  enabled: false, audience: "visi", title: "", text: "", cta: "", url: "", from: "", to: "",
  updated: "2026-12-01 10:00", updatedBy: "Rūta Jonaitienė",
};
const SUB_PAGE = {
  eyebrow: "Klausytojo prenumerata",
  benefits: ["Klausymas be apribojimų, visas katalogas", "AGATA kuruoti ir asmeniniai grojaraščiai", "Veikia telefone ir kompiuteryje"],
  note: "Atsinaujina automatiškai kasmet, kol neatšaukiama paskyroje. Kainą galima keisti tik su išankstiniu pranešimu naudotojams.",
  updated: "2026-10-20 11:30", updatedBy: "Rūta Jonaitienė",
};

const HOME_BANNERS = {
  visitor: {
    line: "Net mažiausia investicija atsiperka.",
    title: "Pakartot.lt tik {kaina} metams",
    updated: "2026-11-20 14:05", updatedBy: "Rūta Jonaitienė",
  },
  registered: {
    eyebrow: "Prenumeratos dar neturite",
    title: "Įsigykite prenumeratą ir klausykitės be apribojimų",
    updated: "2026-09-01 09:00", updatedBy: "Rūta Jonaitienė",
  },
};

/* ----------------------------------------------------------------------------
   Settings (AD-13, D-3)
   ------------------------------------------------------------------------- */
const SETTINGS = {
  price: { value: 4.99, unit: "€ / metams", updated: "2026-10-20", by: "Rūta Jonaitienė" },
  /* 2026-12-17: a new user gets 24 h of listening on registration, no code; the
     admin can switch it off if it is abused */
  trialEnabled: { value: true, unit: "", updated: "2026-12-17", by: "Rūta Jonaitienė" },
  confirmTimer: { value: 120, unit: "min", updated: "2026-12-17", by: "Rūta Jonaitienė" },
  countThreshold: { value: 10, unit: "s", updated: "2026-12-17", by: "Rūta Jonaitienė" },
  topThreshold: { value: 10, unit: "s", updated: "2026-12-17", by: "Rūta Jonaitienė" },
  downloadLimit: { value: 100, unit: "kūrinių per valandą", updated: "2026-11-30", by: "Tomas Petrauskas" },
  playRetention: { value: 24, unit: "mėn.", updated: "2026-10-20", by: "Rūta Jonaitienė" },
  downloadRetention: { value: 24, unit: "mėn.", updated: "2026-10-20", by: "Rūta Jonaitienė" },
};

/* ----------------------------------------------------------------------------
   PRO download log (AD-10). A PRO user downloads one track, a whole album or
   a playlist as one ZIP: a folder per track holding the original file in
   whatever format it was uploaded, plus a metadata file (XLSX). DOWNLOAD_ZIPS
   is one row per download; DOWNLOADS keeps one row per track (zip = which
   download it came in) so the stats pages can count per track.
   ------------------------------------------------------------------------- */
const DOWNLOADS = [
  { time: "2026-12-08 08:41", userId: "u1002", zip: "z1", track: "Paskui tave", artist: "GJan", album: "Ji - Angelo", format: "WAV · 44,1 kHz / 24 bit", size: "52,4 MB" },
  { time: "2026-12-08 08:40", userId: "u1002", zip: "z1", track: "Naktinėj autostradoj", artist: "GJan", album: "Ji - Angelo", format: "WAV · 44,1 kHz / 24 bit", size: "59,8 MB" },
  { time: "2026-12-08 08:38", userId: "u1002", zip: "z1", track: "Man žalia", artist: "GJan", album: "Ji - Angelo", format: "WAV · 44,1 kHz / 24 bit", size: "50,1 MB" },
  { time: "2026-12-08 07:12", userId: "u1014", zip: "z2", track: "Vėjas lange", artist: "AIRIJA", album: "Vėjas lange", format: "WAV · 48 kHz / 24 bit", size: "64,3 MB" },
  { time: "2026-12-08 07:05", userId: "u1014", zip: "z3", track: "Vai tu rūta rūta", artist: "Saulius Spindi feat. Nika Ganga", album: "Vai tu rūta", format: "FLAC · 44,1 kHz / 16 bit", size: "26,0 MB" },
  { time: "2026-12-07 16:20", userId: "u1006", zip: "z4", track: "Kelias į pilnatį", artist: "MĖNULIO FAZĖ", album: "Kelias į pilnatį", format: "WAV · 44,1 kHz / 16 bit", size: "47,5 MB" },
  { time: "2026-12-07 16:18", userId: "u1006", zip: "z4", track: "Deganti širdis", artist: "RUGÌ", album: "Deganti Širdis", format: "WAV · 44,1 kHz / 16 bit", size: "32,1 MB" },
  { time: "2026-12-07 11:02", userId: "u1010", zip: "z5", track: "Blue Lights", artist: "SANDRA MAC", album: "Blue Lights", format: "WAV · 44,1 kHz / 24 bit", size: "58,9 MB" },
  { time: "2026-12-06 09:47", userId: "u1002", zip: "z6", track: "NYRU", artist: "PALE TRUST", album: "NYRU", format: "FLAC · 48 kHz / 24 bit", size: "41,7 MB" },
  { time: "2026-12-05 14:30", userId: "u1006", zip: "z7", track: "Nostalgiškas tango", artist: "Vytautas Kernagis", album: "Kaip gyveni, Vytautai?", format: "WAV · 44,1 kHz / 16 bit", size: "39,7 MB" },
  { time: "2026-12-05 14:29", userId: "u1006", zip: "z7", track: "Čiuto čiuto", artist: "Vytautas Kernagis", album: "Kaip gyveni, Vytautai?", format: "WAV · 44,1 kHz / 16 bit", size: "27,0 MB" },
  { time: "2026-12-04 10:10", userId: "u1014", zip: "z8", track: "Dangaus akis", artist: "Lijundra", album: "Dangaus Akis", format: "WAV · 48 kHz / 24 bit", size: "89,4 MB" },
];

const DOWNLOAD_ZIPS = [
  { id: "z1", time: "2026-12-08 08:41", userId: "u1002", kind: "album", title: "Ji - Angelo", artist: "GJan", note: "3 iš 6 albumo kūrinių – kiti 3 parsisiųsti anksčiau" },
  { id: "z2", time: "2026-12-08 07:12", userId: "u1014", kind: "track", title: "Vėjas lange", artist: "AIRIJA" },
  { id: "z3", time: "2026-12-08 07:05", userId: "u1014", kind: "track", title: "Vai tu rūta rūta", artist: "Saulius Spindi feat. Nika Ganga" },
  { id: "z4", time: "2026-12-07 16:20", userId: "u1006", kind: "playlist", title: "Naujoji karta", artist: "AGATA grojaraštis", note: "2 iš 8 – kiti kūriniai jau buvo parsisiųsti" },
  { id: "z5", time: "2026-12-07 11:02", userId: "u1010", kind: "track", title: "Blue Lights", artist: "SANDRA MAC" },
  { id: "z6", time: "2026-12-06 09:47", userId: "u1002", kind: "track", title: "NYRU", artist: "PALE TRUST" },
  { id: "z7", time: "2026-12-05 14:30", userId: "u1006", kind: "album", title: "Kaip gyveni, Vytautai?", artist: "Vytautas Kernagis" },
  { id: "z8", time: "2026-12-04 10:10", userId: "u1014", kind: "track", title: "Dangaus akis", artist: "Lijundra" },
];
const DOWNLOAD_KINDS = { track: "Kūrinys", album: "Albumas", playlist: "Grojaraštis" };

/* hourly-limit hits, shown alongside the log */
const DOWNLOAD_LIMIT_HITS = [
  { time: "2026-12-06 10:15", userId: "u1002", count: 100 },
];

/* ----------------------------------------------------------------------------
   Audit log (AD-11). Append-only; old → new value and the stated reason.
   ------------------------------------------------------------------------- */
const AUDIT_OBJECTS = {
  naudotojas: "Naudotojas", prenumerata: "Prenumerata", mokejimas: "Mokėjimas", kuponas: "Kuponas",
  grojarastis: "AGATA grojaraštis", muzika: "Muzika", pradinis: "Pradinis puslapis", nustatymai: "Nustatymai", ataskaita: "Ataskaita", pranesimas: "Pranešimas", prisijungimas: "Prisijungimas",
};

const AUDIT = [
  { time: "2026-12-08 09:12", admin: "Rūta Jonaitienė", action: "Prisijungė prie administravimo (2FA)", object: "prisijungimas", target: "—", from: null, to: null, reason: null, ip: "88.119.x.x" },
  { time: "2026-12-08 08:58", admin: "Rūta Jonaitienė", action: "Sukūrė kuponą", object: "kuponas", target: "3ZP9-AM7K-WQ4D", targetHref: "coupons.html?q=3ZP9-AM7K-WQ4D", from: null, to: "1 kodas × 1 panaudojimas, 365 d., panaudoti 2026-12-08–2027-03-31", reason: "LRT Klasika laidos „Ryto garsai“ prizas" },
  { time: "2026-12-08 08:52", admin: "Rūta Jonaitienė", action: "Redagavo grojaraštį", object: "grojarastis", target: "Kalėdos lietuviškai", targetHref: "playlist-edit.html?id=kaledos-lietuviskai", from: "1 kūrinys", to: "2 kūriniai", reason: null },
  { time: "2026-12-08 08:45", admin: "Tomas Petrauskas", action: "Prisijungė prie administravimo (2FA)", object: "prisijungimas", target: "—", from: null, to: null, reason: null, ip: "78.56.x.x" },
  { time: "2026-12-07 17:03", admin: "Rūta Jonaitienė", action: "Išsiuntė slaptažodžio atkūrimo laišką", object: "naudotojas", target: "paulius.grigas@inbox.lt", targetHref: "user.html?id=u1004", from: null, to: null, reason: "Naudotojas skambino, negauna laiško" },
  { time: "2026-12-07 09:30", admin: "Rūta Jonaitienė", action: "Įjungė klausymą visiems", object: "grojarastis", target: "Vasaros žaidynės – renginio muzika", targetHref: "playlist-edit.html?id=zaidimai-vasara", from: "Tik su prenumerata", to: "Visiems", reason: null },
  { time: "2026-12-06 11:15", admin: "Tomas Petrauskas", action: "Paskelbė grojaraštį", object: "grojarastis", target: "Naujoji karta", targetHref: "playlist-edit.html?id=naujoji-karta", from: "Juodraštis", to: "Paskelbtas", reason: null },
  { time: "2026-12-05 13:40", admin: "Tomas Petrauskas", action: "Panaikino kuponą", object: "kuponas", target: "4LP8-ZR6C-DVRN", targetHref: "coupons.html?q=4LP8-ZR6C-DVRN", from: "Galioja", to: "Panaikintas", reason: "Kodas paskelbtas viešai socialiniame tinkle" },
  { time: "2026-12-04 15:02", admin: "Rūta Jonaitienė", action: "Pakeitė pradinio puslapio tvarką", object: "pradinis", target: "AGATA grojaraščiai", targetHref: "homepage.html", from: "Saulė visu garsu, Cukrus ausims, …", to: "Cukrus ausims, Saulė visu garsu, …", reason: null },
  { time: "2026-12-02 10:20", admin: "Rūta Jonaitienė", action: "Sukūrė kuponą", object: "kuponas", target: "8QH2-TR4M-J6WC", targetHref: "coupons.html?q=8QH2-TR4M-J6WC", from: null, to: "1 kodas × 1 panaudojimas, 183 d., panaudoti 2026-12-02–2027-01-31", reason: "Kalėdinis konkursas su LRT Klasika – laimėtoja" },
  { time: "2026-12-01 09:31", admin: "Rūta Jonaitienė", action: "Pažymėjo mokėjimą grąžintu", object: "mokejimas", target: "MOK-58299310 · monika.jank@example.lt", targetHref: "user.html?id=u1013", from: "Apmokėta", to: "Grąžinta 4,99 €", reason: "Dvigubas mokėjimas – grąžinta mokėjimų sistemos savitarnoje" },
  { time: "2026-11-30 12:00", admin: "Tomas Petrauskas", action: "Suteikė Klausytojo PRO rolę", object: "naudotojas", target: "m.rimkus@radijas-zip.lt", targetHref: "user.html?id=u1002", from: "Klausytojas", to: "Klausytojas PRO", reason: "Radijo stotis „ZIP FM“, AGATA sutartis Nr. 2026/118" },
  { time: "2026-11-30 11:58", admin: "Tomas Petrauskas", action: "Pakeitė nustatymą", object: "nustatymai", target: "Parsisiuntimų riba per valandą", targetHref: "settings.html", from: "50", to: "100", reason: "AGATA sprendimas po susitikimo su radijo stotimis" },
  { time: "2026-11-20 16:44", admin: "Rūta Jonaitienė", action: "Anonimizavo paskyrą", object: "naudotojas", target: "Buvęs naudotojas (u1018)", targetHref: "user.html?id=u1018", from: "v***@example.lt", to: "anonimizuota-7f3a@pakartot.lt", reason: "Naudotojo prašymas el. paštu 2026-11-18 (BDAR 17 str.)" },
  { time: "2026-11-20 14:05", admin: "Rūta Jonaitienė", action: "Redagavo juostos tekstą", object: "pradinis", target: "Juosta lankytojams", targetHref: "homepage.html", from: "Pakartot.lt tik {kaina} per metus", to: "Pakartot.lt tik {kaina} metams", reason: null },
  { time: "2026-11-03 09:10", admin: "Rūta Jonaitienė", action: "Eksportavo klausymų statistiką", object: "ataskaita", target: "2026 m. spalis", targetHref: "stats.html", from: null, to: "XLSX, 18 402 eilutės", reason: null },
  { time: "2026-11-02 10:22", admin: "Tomas Petrauskas", action: "Išsiuntė slaptažodžio atkūrimo laišką", object: "naudotojas", target: "laura.zuk@example.lt", targetHref: "user.html?id=u1009", from: null, to: null, reason: "Naudotoja skambino – pamiršo slaptažodį" },
  { time: "2026-10-30 15:47", admin: "Rūta Jonaitienė", action: "Suteikė prenumeratą (1 mėn.)", object: "prenumerata", target: "simonas@bartkus.lt", targetHref: "user.html?id=u1012", from: "iki 2027-01-18", to: "iki 2027-02-18", reason: "Kompensacija už grojimo sutrikimą 2026-10-28" },
  { time: "2026-10-29 11:03", admin: "Rūta Jonaitienė", action: "Patvirtino el. paštą rankiniu būdu", object: "naudotojas", target: "jonas.k@example.lt", targetHref: "user.html?id=u1016", from: "Nepatvirtintas", to: "Patvirtintas", reason: "Rašė iš šio adreso, laiškas pateko į šlamštą" },
  { time: "2026-10-28 09:15", admin: "Tomas Petrauskas", action: "Paskelbė grojaraštį", object: "grojarastis", target: "Rytinė kava", targetHref: "playlist-edit.html?id=rytine-kava", from: "Juodraštis", to: "Paskelbtas", reason: null },
  { time: "2026-10-27 14:30", admin: "Rūta Jonaitienė", action: "Pakeitė: Gimimo data", object: "naudotojas", target: "gabija.p@example.lt", targetHref: "user.html?id=u1007", from: "2008-01-03", to: "2008-10-03", reason: null },
  { time: "2026-10-24 13:12", admin: "Tomas Petrauskas", action: "Suteikė Klausytojo PRO rolę", object: "naudotojas", target: "vnavickas@pukas.lt", targetHref: "user.html?id=u1014", from: "Klausytojas", to: "Klausytojas PRO", reason: "Radijo stotis „Pūkas“, migracija pagal AGATA PRO sąrašą" },
  { time: "2026-10-22 08:40", admin: "Rūta Jonaitienė", action: "Išjungė automatinį pratęsimą", object: "prenumerata", target: "andrius.valancius@example.lt", targetHref: "user.html?id=u1008", from: "Aktyvi", to: "Pratęsimas išjungtas", reason: "Naudotojo prašymas telefonu" },
  { time: "2026-10-21 17:55", admin: "Tomas Petrauskas", action: "Eksportavo parsisiuntimų žurnalą (CSV)", object: "ataskaita", target: "Parsisiuntimų žurnalas", targetHref: "downloads.html", from: null, to: "212 eilučių", reason: null },
  { time: "2026-10-20 12:00", admin: "Rūta Jonaitienė", action: "Pakeitė nustatymą", object: "nustatymai", target: "Metinės prenumeratos kaina", targetHref: "settings.html", from: "3,99", to: "4,99", reason: "AGATA valdybos sprendimas 2026-10-15" },
  { time: "2026-10-20 11:30", admin: "Rūta Jonaitienė", action: "Paskelbė grojaraštį", object: "grojarastis", target: "Cukrus ausims", targetHref: "playlist-edit.html?id=cukrus-ausims", from: "Juodraštis", to: "Paskelbtas", reason: null },
];

/* ----------------------------------------------------------------------------
   Listening statistics exports (AD-19). Export only — no on-screen charts
   (AD-19b is phase 2).
   ------------------------------------------------------------------------- */
const STAT_REPORTS = [
  { period: "2026 m. lapkritis", from: "2026-11-01", to: "2026-11-30", generated: "2026-12-01 06:00", by: "Automatiškai", rows: 19_877, listens: 412_390, closed: true },
  { period: "2026 m. spalis", from: "2026-10-01", to: "2026-10-31", generated: "2026-11-03 09:10", by: "Rūta Jonaitienė", rows: 18_402, listens: 398_115, closed: true },
  { period: "2026 m. rugsėjis", from: "2026-09-01", to: "2026-09-30", generated: "2026-10-01 06:00", by: "Automatiškai", rows: 17_960, listens: 371_084, closed: true },
];

/* helpers the pages share for lookups */
function userById(id) { return USERS.find(u => u.id === id); }
function trackById(id) { return CATALOG_TRACKS.find(t => t.id === id); }
/* listening is off for ordinary listeners: mano.agata.lt switched it off, or an
   admin locked play or hid the track (music.html). Playlists keep such tracks,
   marked (2026-12-17). */
function trackPlayOff(t) { return !!t.restricted || (!!t.lock && (t.lock.play === false || t.lock.show === false)); }
/* the ID line used in lists: uploaded tracks have no mano.agata.lt ID */
function trackIdLine(t) { return t.source === "pakartot" ? `Įkelta per pakartot.lt · PKT ${t.pkId}` : `AGATA ${t.agataId} · PKT ${t.pkId}`; }
function playlistById(id) { return AGATA_PLAYLISTS.find(p => p.id === id); }
function userPlaylistById(id) { return USER_PLAYLISTS.find(p => p.id === id); }
