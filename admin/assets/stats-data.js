/* Pakartot.lt administravimas — klausymų statistika pagal atlikėją, albumą ir kūrinį (AD-19b).

   Load order: admin-data.js → admin-shell.js → stats-data.js → stats-view.js → page.

   One daily series of counted listens per catalogue track, from the launch
   (2026-09-01, the first monthly report) to TODAY. Albums and artists are sums
   of their tracks, so a track, its album, its artist and the export can never
   disagree: the same rule as AD-19 acceptance criterion 1 ("sums match the
   listen records").

   Figures are illustrative and generated from a seed per track, so they are the
   same on every reload. A few things are deliberately tied to the rest of the
   prototype:
     - AGATA playlist publish dates lift their tracks (and show on the charts),
     - December PRO downloads are exactly the entries in DOWNLOADS (AD-10),
     - the track marked unavailable stops on the day it left mano.agata.lt.

   Unique listeners do NOT add up across tracks or days: one person who plays
   three songs of an album is one listener of the album. The prototype
   approximates that with an overlap factor; the real system counts distinct
   accounts per period. */

(function () {
  const START = "2026-09-01";
  const pad = n => String(n).padStart(2, "0");
  const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
  const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
  const lastDayOf = ym => { const [y, m] = ym.split("-").map(Number); return `${ym}-${pad(new Date(y, m, 0).getDate())}`; };

  const DAYS = [];
  for (let s = START; s <= TODAY; s = addDays(s, 1)) DAYS.push(s);
  const idx = d => Math.max(0, Math.min(DAYS.length - 1, daysBetween(START, d)));

  /* seeded random: the same numbers on every reload */
  function hash(str) { let h = 2166136261; for (const c of String(str)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    let a = seed;
    return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const slug = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const durSec = d => { const [m, s] = d.split(":").map(Number); return m * 60 + s; };

  /* ---------------- catalogue entities (as mano.agata.lt returns them) ---------------- */

  /* phonogram producer per artist; everyone else self-releases */
  const PRODUCERS = {
    "GJan": "GJan / Greta Jančytė",
    "Vytautas Kernagis": "Vytauto Kernagio paveldėtojai",
  };
  /* tracks whose rights holder switched listening off in mano.agata.lt
     (CATALOG_TRACKS.restricted): visible, only PRO can play – history stays */
  const REMOVED = { t31: "2026-11-24" };

  const ARTISTS = [], ALBUMS = [], TRACKS = [];
  CATALOG_TRACKS.forEach(t => {
    const artistId = slug(t.artist);
    let ar = ARTISTS.find(a => a.id === artistId);
    if (!ar) { ar = { kind: "artist", id: artistId, name: t.artist, agataId: 10000 + hash("ar" + t.artist) % 89999, albumIds: [], trackIds: [] }; ARTISTS.push(ar); }
    const albumId = slug(t.album);
    let al = ALBUMS.find(a => a.id === albumId);
    if (!al) {
      al = { kind: "album", id: albumId, name: t.album, artistId, year: t.year, cover: t.cover, producer: PRODUCERS[t.artist] || t.artist, agataId: 200000 + hash("al" + t.album) % 799999, trackIds: [] };
      ALBUMS.push(al); ar.albumIds.push(albumId);
    }
    const tr = Object.assign({}, t, { kind: "track", name: t.title, artistId, albumId, no: al.trackIds.length + 1, sec: durSec(t.dur), agataId: t.source === "pakartot" ? "—" : (t.agataId || 1000000 + hash("tr" + t.id) % 8999999), producer: al.producer, removed: REMOVED[t.id] || null });
    al.trackIds.push(t.id); ar.trackIds.push(t.id);
    TRACKS.push(tr);
  });

  /* ---------------- daily series ---------------- */

  /* typical daily counted listens before any playlist lift; the rest are random */
  const BASE = { t4: 150, t10: 88, t11: 64, t12: 48, t13: 126, t16: 58, t17: 36, t18: 27, t1: 112, t2: 140, t3: 118, t8: 96, t7: 80, t6: 70, t5: 60, t9: 74 };
  const WEEKDAY = [1.06, 0.92, 0.94, 0.96, 0.99, 1.08, 1.12]; /* Sun..Sat */

  /* AGATA playlists published since launch: a lift that fades over ~3 weeks */
  const PLAYLIST_EVENTS = AGATA_PLAYLISTS
    .filter(p => p.status === "paskelbtas" && p.published && p.published >= START)
    .map(p => ({ date: p.published, id: p.id, title: p.title, tracks: p.tracks, amp: p.id === "vytautas-kernagis-75" ? 1.7 : p.published === "2026-10-20" ? 0.45 : 0.9 }));

  const dlByDay = {};
  DOWNLOADS.forEach(d => { const k = d.track + "|" + d.artist + "|" + d.time.slice(0, 10); dlByDay[k] = (dlByDay[k] || 0) + 1; });

  TRACKS.forEach(t => {
    const r = rng(hash(t.id + "pakartot"));
    const base = BASE[t.id] || Math.round(16 + r() * 80);
    const slope = -0.15 + r() * 0.4;
    t.skip = 0.14 + r() * 0.1;         /* share of plays stopped before the count threshold */
    t.frac = 0.74 + r() * 0.16;        /* share of the track a counted listen plays */
    t.ratio = 0.42 + r() * 0.16;       /* unique listeners per counted listen, over a month */
    t.unconf = 0.003 + r() * 0.005;    /* stopped at "Ar vis dar klausotės?" */
    t.internal = 0.002 + r() * 0.003;  /* admin and test accounts */
    const events = PLAYLIST_EVENTS.filter(e => e.tracks.includes(t.id));
    t.listens = []; t.dl = [];
    DAYS.forEach((day, i) => {
      let lift = 1;
      events.forEach(e => { if (day >= e.date) { const k = daysBetween(e.date, day); lift += e.amp * (0.3 + 0.7 * Math.exp(-k / 16)); } });
      const trend = 1 + slope * (i / DAYS.length - 0.5);
      const noise = 0.82 + r() * 0.36;
      let n = Math.round(base * WEEKDAY[parse(day).getDay()] * trend * noise * lift);
      if (t.removed && day >= t.removed) n = 0;
      if (day === TODAY) n = Math.round(n * 0.42); /* today is not over yet */
      t.listens.push(n);
      /* PRO downloads: the December log exactly, a few earlier ones by chance */
      const logged = dlByDay[t.title + "|" + t.artist + "|" + day] || 0;
      t.dl.push(day >= "2026-12-01" ? logged : (r() < base / 1500 ? 1 : 0));
    });
  });

  /* platform totals per day, from the monthly reports (STAT_REPORTS) */
  const MONTH_TOTALS = { "2026-09": 371084, "2026-10": 398115, "2026-11": 412390 };
  const platformDay = DAYS.map(d => {
    const ym = d.slice(0, 7);
    const dim = +lastDayOf(ym).slice(8);
    return MONTH_TOTALS[ym] ? MONTH_TOTALS[ym] / dim : 13650 * (d === TODAY ? 0.42 : 1);
  });

  /* ---------------- lookups ---------------- */

  const artist = id => ARTISTS.find(a => a.id === id);
  const album = id => ALBUMS.find(a => a.id === id);
  const track = id => TRACKS.find(t => t.id === id);
  const findTrack = (title, artistName) => TRACKS.find(t => t.title === title && t.artist === artistName);
  const get = (kind, id) => ({ artist, album, track }[kind] || (() => null))(id);
  const tracksOf = e => (e.kind === "track" ? [e] : e.trackIds.map(track));

  /* ---------------- aggregation ---------------- */

  function trackTotals(t, a, b) {
    let L = 0, D = 0;
    for (let i = a; i <= b; i++) { L += t.listens[i]; D += t.dl[i]; }
    const days = b - a + 1;
    return {
      listens: L,
      listeners: Math.min(L, Math.round(L * t.ratio * Math.pow(30 / days, 0.3))),
      hours: L * t.frac * t.sec / 3600,
      downloads: D,
      skipped: Math.round(L * t.skip / (1 - t.skip)),
      unconfirmed: Math.round(L * t.unconf),
      internal: Math.round(L * t.internal),
    };
  }

  /* totals(entity, from, to) → counted listens, unique listeners, hours,
     PRO downloads, the three kinds of plays that were not counted, and the
     share of all platform listens in the same period */
  function totals(e, from, to) {
    const a = idx(from), b = idx(to);
    const parts = tracksOf(e).map(t => trackTotals(t, a, b));
    const sum = k => parts.reduce((s, p) => s + p[k], 0);
    const out = { listens: sum("listens"), hours: sum("hours"), downloads: sum("downloads"), skipped: sum("skipped"), unconfirmed: sum("unconfirmed"), internal: sum("internal") };
    const lsum = sum("listeners");
    const overlap = parts.length > 1 ? (e.kind === "artist" && e.albumIds.length > 1 ? 0.58 : 0.64) : 1;
    out.listeners = Math.max(Math.round(lsum * overlap), ...parts.map(p => p.listeners));
    let plat = 0; for (let i = a; i <= b; i++) plat += platformDay[i];
    out.share = plat ? out.listens / plat : 0;
    out.avgMin = out.listens ? out.hours * 60 / out.listens : 0;
    return out;
  }

  /* daily counted listens for the period */
  function series(e, from, to) {
    const a = idx(from), b = idx(to);
    const ts = tracksOf(e);
    const out = [];
    for (let i = a; i <= b; i++) out.push({ date: DAYS[i], value: ts.reduce((s, t) => s + t.listens[i], 0), partial: DAYS[i] === TODAY });
    return out;
  }

  /* how far into the track counted and uncounted plays got (track page) */
  function completion(t, from, to) {
    const x = totals(t, from, to);
    const p90 = Math.min(0.72, 0.35 + (t.frac - 0.74) * 2.2);
    const p30 = 0.12 + (0.9 - t.frac) * 0.5;
    const full = Math.round(x.listens * p90), part = Math.round(x.listens * p30);
    return [
      { key: "skip", label: `Trumpiau nei ${SETTINGS.countThreshold.value} s`, note: "neįskaityta", value: x.skipped, counted: false },
      { key: "p30", label: `${SETTINGS.countThreshold.value} s – pusė kūrinio`, value: part, counted: true },
      { key: "p50", label: "Pusė – 90 %", value: x.listens - full - part, counted: true },
      { key: "p90", label: "Daugiau nei 90 %", value: full, counted: true },
    ];
  }

  /* AGATA playlists that hold any of the entity's tracks */
  function playlistsWith(e) {
    const ids = tracksOf(e).map(t => t.id);
    return AGATA_PLAYLISTS
      .map(p => ({ p, n: p.tracks.filter(t => ids.includes(t)).length }))
      .filter(x => x.n > 0);
  }

  /* playlist publish dates that fall in the period (chart annotations) */
  function events(e, from, to) {
    const ids = tracksOf(e).map(t => t.id);
    return PLAYLIST_EVENTS.filter(ev => ev.date >= from && ev.date <= to && ev.tracks.some(t => ids.includes(t)));
  }

  /* the months that have data, newest first */
  const MONTHS = [...new Set(DAYS.map(d => d.slice(0, 7)))].reverse();

  /* rank entities of one kind for a period (stats.html search and top lists) */
  function ranked(kind, from, to) {
    const list = { artist: ARTISTS, album: ALBUMS, track: TRACKS }[kind];
    return list.map(e => ({ e, t: totals(e, from, to) })).sort((x, y) => y.t.listens - x.t.listens);
  }

  window.StatsData = {
    START, DAYS, MONTHS, addDays, daysBetween, lastDayOf, parse,
    artists: ARTISTS, albums: ALBUMS, tracks: TRACKS,
    artist, album, track, get, findTrack, tracksOf,
    totals, series, completion, playlistsWith, events, ranked,
  };
})();
