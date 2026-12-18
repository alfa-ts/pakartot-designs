/* Pakartot.lt — workshop prototype shared logic.
   Catalog content below is pulled from the live pakartot.lt (real artists/albums/
   playlists currently on the site) so the workshop deck reviews real content, not lorem ipsum. */

const CATALOG = {
  artists: [
    { id: "gjan", name: "GJan", meta: "Projektas · Greta Jančytė", cover: "assets/covers/al-gjan.jpg" },
    { id: "jessica-shy", name: "Jessica Shy", meta: "Atlikėja" },
    { id: "biplan", name: "Biplan", meta: "Grupė" },
    { id: "vaidas-baumila", name: "Vaidas Baumila", meta: "Atlikėjas" },
    { id: "fc-baseball", name: "FC Baseball", meta: "Grupė" },
    { id: "andrius-mamontovas", name: "Andrius Mamontovas", meta: "Atlikėjas" },
    { id: "airija", name: "AIRIJA", meta: "Atlikėja", cover: "assets/covers/top-airija.jpg" },
    { id: "okata", name: "OKATA", meta: "Atlikėja", cover: "assets/covers/top-okata.jpg" },
  ],

  albums: [
    { id: "ji-angelo", title: "Ji - Angelo", artist: "GJan", artistId: "gjan", year: "2024", cover: "assets/covers/al-gjan.jpg", tracks: 21 },
    { id: "noras-surasti", title: "Noras surasti, menas suprasti", artist: "IMBIERAS", year: "2025", cover: "assets/covers/al-imbieras.jpg" },
    { id: "laikas-40", title: "40", artist: "Laikas (Babtai)", year: "2025", cover: "assets/covers/al-laikas-babtai.jpg" },
    { id: "dangaus-akis", title: "Dangaus Akis", artist: "Lijundra", year: "2025", cover: "assets/covers/al-lijundra.jpg" },
    { id: "blue-lights", title: "Blue Lights", artist: "SANDRA MAC", year: "2025", cover: "assets/covers/al-sandra-mac.jpg" },
    { id: "nyru", title: "NYRU", artist: "PALE TRUST", year: "2025", cover: "assets/covers/al-pale-trust.jpg" },
    { id: "deganti-sirdis", title: "Deganti Širdis", artist: "RUGÌ", year: "2025", cover: "assets/covers/al-rugi.jpg" },
    { id: "kelias-i-pilnati", title: "Kelias į pilnatį", artist: "MĖNULIO FAZĖ", year: "2025", cover: "assets/covers/al-menulio-faze.jpg" },
    { id: "seoul-strazas", title: "Seoul Strazas", artist: "Leonardas Pilkauskas", year: "2025", cover: "assets/covers/al-pilkauskas.jpg" },
    { id: "shadowgenie", title: "shadowgenie", artist: "Ginnei", year: "2025", cover: "assets/covers/al-ginnei.jpg" },
  ],

  playlists: [
    {
      id: "cukrus-ausims", title: "Cukrus ausims", curated: true, genre: "Lietuviška pop muzika",
      desc: "Saldžiausi lietuviški posmai vienoje vietoje — nuo Biplan iki Jessica Shy.",
      cover: "assets/covers/pl-cukrus-ausims.jpg",
      tracks: [
        { artist: "Biplan", title: "Labas rytas" },
        { artist: "Jessica Shy", title: "Rudenį snaigės" },
        { artist: "Vaidas Baumila", title: "Šalta" },
        { artist: "GJan", title: "Paskui tave" },
        { artist: "FC Baseball", title: "Dvylika" },
        { artist: "Andrius Mamontovas", title: "Kitoks pasaulis" },
        { artist: "The Roop", title: "Simple Joy" },
        { artist: "Donny Montell", title: "Kol vakaras ilgas" },
        { artist: "Jautì", title: "Apelsinas" },
        { artist: "GJan", title: "Naktinėj autostradoj" },
      ],
    },
    {
      id: "saule-visu-garsu", title: "Saulė visu garsu", curated: true, genre: "Vasaros nuotaika",
      desc: "Grojaraštis saulėtoms dienoms — šviesiausi lietuviški takeliai.",
      cover: "assets/covers/pl-saule-visu-garsu.jpg",
      tracks: [
        { artist: "AIRIJA", title: "Vėjas Lange" },
        { artist: "Saulius Spindi feat. Nika Ganga", title: "Vai tu rūta rūta" },
        { artist: "OKATA", title: "Ne bet kokia aš mergelė buvau" },
      ],
    },
    {
      id: "vytautas-kernagis-75", title: "Vytautas Kernagis. 75 metų šviesa", curated: true, genre: "Archyvas · Paminėjimas",
      desc: "Jubiliejinis grojaraštis, skirtas Vytaučio Kernagio 75-mečiui paminėti.",
      cover: "assets/covers/pl-kernagis.jpg",
      tracks: [
        { artist: "Vytautas Kernagis", title: "Nostalgiškas tango" },
        { artist: "Vytautas Kernagis", title: "Čiuto čiuto" },
        { artist: "Vytautas Kernagis", title: "Senamiesčio tango" },
      ],
    },
  ],

  /* home "Populiarios dainos" rail; covers from assets/covers/top-* */
  topSongs: [
    { title: "Ji - Angelo", artist: "GJan", cover: "assets/covers/al-gjan.jpg", href: "album.html?id=ji-angelo" },
    { title: "Vėjas Lange", artist: "AIRIJA", cover: "assets/covers/top-airija.jpg", href: "playlist.html?id=saule-visu-garsu" },
    { title: "Gibalė", artist: "Saulius Spindi", cover: "assets/covers/top-spindi.jpg", href: "playlist.html?id=saule-visu-garsu" },
    { title: "Ne bet kokia aš mergelė buvau", artist: "OKATA", cover: "assets/covers/top-okata.jpg", href: "playlist.html?id=saule-visu-garsu" },
    { title: "Pasaulis turi girdėt", artist: "GJan", cover: "assets/covers/al-gjan.jpg", href: "album.html?id=ji-angelo" },
    { title: "Labas rytas", artist: "Biplan", cover: "assets/covers/pl-cukrus-ausims.jpg", href: "playlist.html?id=cukrus-ausims" },
    { title: "Nostalgiškas tango", artist: "Vytautas Kernagis", cover: "assets/covers/pl-kernagis.jpg", href: "playlist.html?id=vytautas-kernagis-75" },
  ],

  /* singles from assets/covers/sg-*: titles not in the prototype data, so the
     card shows the artist and "Singlas" rather than an invented title */
  singles: [
    { artist: "Goda Kukučionė", cover: "assets/covers/sg-goda-kukucione.jpg" },
    { artist: "Berzea", cover: "assets/covers/sg-berzea.jpg" },
    { artist: "Karolina", cover: "assets/covers/sg-karolina.jpg" },
    { artist: "Pauleen", cover: "assets/covers/sg-pauleen.jpg" },
  ],

  /* full real 21-track listing — must match the "21 įrašas" on the album head */
  gjanTracks: [
    "2126", "Užkūriau variklį", "Man žalia", "Gaila", "Sudie", "Ji - Angelo", "Buvo nebuvo",
    "Mylėjau kažkada", "Mesiu", "Atsiprašau", "Blogų dienų nebuvo", "Be tavęs man bus sunkiau",
    "Lietus", "Kaip man atmylėt tave", "Liūdniausia vasara", "Naktinėj autostradoj", "Niolika",
    "Pasaulis turi girdėt", "Čia ta teta (bonus)", "Ant veido parašyta (bonus)", "Nustebink (bonus)",
  ],
};

const GJAN_DURATIONS = ["0:48","3:18","2:54","3:42","2:21","3:05","3:37","2:48","3:12","2:59","3:24","3:01","3:15","3:29","3:08","2:52","3:36","3:02","2:11","1:48","2:33"];
CATALOG.albums.find((a) => a.id === "ji-angelo").tracks = CATALOG.gjanTracks.map((title, i) => ({ title, dur: GJAN_DURATIONS[i] }));

/* the real catalogue (assets/pakartot-data.js, generated from pakartot.lt):
   its acts replace the hand-typed entries of the same name, so each album,
   artist and member page links on to real releases */
const slugify = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
if (typeof PK_DATA !== "undefined") {
  const real = new Set(PK_DATA.artists.map((a) => a.id));
  CATALOG.albums = CATALOG.albums.filter((a) => !real.has(slugify(a.artist)));
  CATALOG.artists = CATALOG.artists.filter((a) => !real.has(a.id));
  CATALOG.artists.push(...PK_DATA.artists);
  CATALOG.albums.push(...PK_DATA.albums);
}

/* every album links to its artist page; artists that only exist as an album
   credit get a minimal entry, so no link leads nowhere */
CATALOG.albums.forEach((a) => {
  a.type = a.type || "Albumas";
  a.artistId = a.artistId || slugify(a.artist);
  if (!CATALOG.artists.some((x) => x.id === a.artistId)) CATALOG.artists.push({ id: a.artistId, name: a.artist, meta: "Atlikėjas", generated: true });
});

function findArtist(id) {
  return CATALOG.artists.find((a) => a.id === id);
}

/* song page of a track: album id + track title (titles are unique within a release) */
function songUrl(albumId, title) {
  return `song.html?album=${encodeURIComponent(albumId)}&t=${encodeURIComponent(title)}`;
}

/* "Saulius Spindi feat. Nika Ganga" → Saulius Spindi; matches by name, not id */
function findArtistByName(name) {
  const key = slugify(String(name).split(/\s+(?:feat\.?|ft\.?|x|&)\s+/i)[0]);
  return CATALOG.artists.find((a) => slugify(a.name) === key && !a.generated);
}

/* an artist's own releases plus those of every group they are credited in */
function discographyOf(artist) {
  const ids = [artist.id, ...(artist.memberOf || [])];
  return CATALOG.albums.filter((a) => ids.includes(a.artistId)).sort((x, y) => (y.year || "").localeCompare(x.year || ""));
}

/* public pakartot.lt address of a catalogue item, for the share dialog */
function publicUrl(kind, id) {
  if (kind === "album" && CATALOG.albums.some((a) => a.id === id && a.cover && a.cover.includes("/pk/"))) return `https://www.pakartot.lt/album/${id}`;
  const ar = kind === "artist" && findArtist(id);
  if (ar && ar.src) return ar.src;
  return location.href;
}

/* Apple Music-style page tint: the average colour of a cover washes the top
   of the content panel. Reading pixels needs a same-origin image; if the
   browser refuses (e.g. opened from file://), the brand violet stays. */
function applyTint(src) {
  const panel = document.querySelector(".main");
  if (!panel) return;
  panel.classList.add("is-tinted");
  if (!src) return;
  const img = new Image();
  img.onload = () => {
    try {
      const c = document.createElement("canvas");
      c.width = c.height = 8;
      const ctx = c.getContext("2d");
      ctx.drawImage(img, 0, 0, 8, 8);
      const d = ctx.getImageData(0, 0, 8, 8).data;
      let r = 0, g = 0, b = 0;
      for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
      const n = d.length / 4;
      panel.style.setProperty("--tint", `${Math.round(r / n)} ${Math.round(g / n)} ${Math.round(b / n)}`);
    } catch (e) { /* tainted canvas: keep the default tint */ }
  };
  img.src = src;
}

/* "1 kūrinys / 2 kūriniai / 10 kūrinių" */
function lt(n, one, few, many) {
  return n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && (n % 100 < 10 || n % 100 >= 20) ? few : many;
}

function coverHtml(item, alt = "") {
  return item.cover
    ? `<img src="${item.cover}" alt="${alt}" loading="lazy">`
    : `<span class="spotlight-cover"><span class="spotlight-initial">${(item.title || item.name).slice(0, 1)}</span></span>`;
}

/* "Dainos" search section (see search.html): SV-07 explicitly descopes a
   track-level section from search ("kūrinių sekcija" is listed under
   Neįtraukta) — this is a deliberate addition beyond that written scope,
   built from the same track data already in the catalog above, not a new
   data source. */
CATALOG.songs = [
  ...CATALOG.gjanTracks.map((title) => ({
    title,
    artist: "GJan",
    cover: CATALOG.albums.find((a) => a.id === "ji-angelo").cover,
    href: "album.html?id=ji-angelo",
  })),
  ...CATALOG.playlists.flatMap((p) =>
    p.tracks.map((t) => ({ title: t.title, artist: t.artist, cover: p.cover, href: `playlist.html?id=${p.id}` }))
  ),
];

/* ----------------------------- storage (sandboxed-preview safe) ----------------------------- */

/* localStorage can throw in a sandboxed iframe or a file:// origin — this project's
   preview may run as either, so every read/write falls back to an in-memory object
   rather than letting one throw abort the whole init script. */
const memoryStore = {};

function storeGet(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v;
  } catch (e) {
    return key in memoryStore ? memoryStore[key] : fallback;
  }
}

function storeSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    memoryStore[key] = value;
  }
}

/* ----------------------------- role gating (prototype aid) ----------------------------- */

const ROLE_LABELS = {
  lankytojas: "Lankytojas",
  registruotas: "Registruotas",
  klausytojas: "Klausytojas",
  pro: "Klausytojas PRO",
};

function getRole() {
  return storeGet("pakartot_role", "klausytojas");
}

function setRole(role) {
  storeSet("pakartot_role", role);
  applyRole();
}

function applyRole() {
  const role = getRole();
  document.body.setAttribute("data-role", role);

  document.querySelectorAll("[data-role-switch] button").forEach((btn) => {
    const active = btn.dataset.role === role;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll("[data-roles]").forEach((el) => {
    const allowed = el.dataset.roles.split(" ");
    el.classList.toggle("vh-helper", !allowed.includes(role));
  });

  document.querySelectorAll("[data-roles-hide]").forEach((el) => {
    const hidden = el.dataset.rolesHide.split(" ");
    el.classList.toggle("vh-helper", hidden.includes(role));
  });

  /* switching to a role without a subscription mid-playback must stop the
     music, otherwise the paywall is only a door you can walk around */
  if (typeof Player !== "undefined") {
    if (!canPlay() && Player.state.isPlaying) {
      Player.state.isPlaying = false;
      Player.save();
    }
    Player.render({ silent: true }); // shows/hides the bar for the new role
  }
}

function initRoleSwitch() {
  document.querySelectorAll("[data-role-switch]").forEach((group) => {
    group.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-role]");
      if (!btn) return;
      setRole(btn.dataset.role);
    });
  });
  applyRole();
}

/* ----------------------------- nav active state ----------------------------- */

function markActiveNav() {
  const page = document.body.dataset.page;
  if (!page) return;
  document.querySelectorAll("[data-nav-page]").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.navPage === page);
  });
}

/* ----------------------------- focus trap helper ----------------------------- */

/* shared by the modals and the expanded-player sheet: both are overlays that
   must (a) not be reachable by Tab while closed and (b) keep Tab cycling
   inside themselves while open, restoring focus to whatever opened them on
   close. aria-hidden + opacity alone leave the hidden controls in the tab
   order; the native `inert` attribute removes them. */

function getFocusable(container) {
  return Array.from(
    container.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
  ).filter((el) => !el.disabled && el.getAttribute("aria-disabled") !== "true");
}

function trapFocus(e, container) {
  if (e.key !== "Tab") return;
  const focusables = getFocusable(container);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

/* ----------------------------- modal helper ----------------------------- */

let lastModalTrigger = null;

function openModal(id, trigger) {
  const overlay = document.getElementById(id);
  if (!overlay) return;
  lastModalTrigger = trigger || document.activeElement;
  overlay.removeAttribute("inert");
  overlay.classList.add("is-open");
  overlay.setAttribute("aria-hidden", "false");
  const focusable = overlay.querySelector("button, [href], input, select, textarea");
  if (focusable) focusable.focus();
  overlay._trapHandler = (e) => trapFocus(e, overlay);
  overlay.addEventListener("keydown", overlay._trapHandler);
}

function closeModal(el) {
  const overlay = el.closest ? el.closest(".modal-overlay") : el;
  if (!overlay) return;
  overlay.classList.remove("is-open");
  overlay.setAttribute("aria-hidden", "true");
  overlay.setAttribute("inert", "");
  if (overlay._trapHandler) overlay.removeEventListener("keydown", overlay._trapHandler);
  if (lastModalTrigger && typeof lastModalTrigger.focus === "function") lastModalTrigger.focus();
}

function canPlay() {
  const role = getRole();
  return role === "klausytojas" || role === "pro";
}

/* where to come back to after subscribing: this page plus the track that was
   asked for (`play` + `artist`). The paywall's links pass it on as
   subscription.html?return=…, and the subscription page's success step links
   back to it; Player.resumeRequestedTrack() then starts that track. */
function returnUrlFor(trigger) {
  const page = location.pathname.split("/").pop() || "home.html";
  const params = new URLSearchParams(location.search);
  const data = (trigger && trigger.dataset) || {};
  params.set("play", data.track || Player.state.trackTitle);
  params.set("artist", data.artist || Player.state.trackArtist);
  return `${page}?${params}`;
}

/* only a page of this prototype is accepted as a return target, so the
   parameter can't be used to send someone to another site */
function safeReturnUrl() {
  const raw = new URLSearchParams(location.search).get("return");
  return raw && /^[a-z-]+\.html(\?[^#]*)?$/.test(raw) ? raw : null;
}

/* what each locked action says, per kind; visitors are always sent to sign in */
const GATE_COPY = {
  listen: {
    signin: (t) => [`Prisijunkite, kad klausytumėte „${t}“`, "Naršyti katalogą galite ir be paskyros. Klausytis gali prisijungę naudotojai su prenumerata."],
    subscribe: (t) => [`Norite klausytis „${t}“?`, "Klausytis gali tik aktyvią prenumeratą turintys naudotojai. Įsigykite prenumeratą arba įveskite kuponą — po to grįšite prie šio kūrinio."],
  },
  save: {
    signin: () => ["Prisijunkite, kad išsaugotumėte", "Grojaraščius kurti ir kūrinius į juos dėti gali prisijungę naudotojai."],
  },
  download: {
    signin: (t) => [`Prisijunkite, kad atsisiųstumėte „${t}“`, "Originalius failus atsisiųsti gali PRO naudotojai. PRO rolę suteikia AGATA administratorius."],
    info: (t) => [`„${t}“ gali atsisiųsti tik PRO naudotojai`, "PRO rolę suteikia AGATA administratorius. Klausytis galite toliau kaip įprasta."],
  },
};

function openGate(trigger, kind) {
  const role = getRole();
  const group = role === "lankytojas" ? "signin" : kind === "listen" ? "subscribe" : "info";
  const data = (trigger && trigger.dataset) || {};
  const [title, body] = GATE_COPY[kind][group](data.track || Player.state.trackTitle);
  document.getElementById("paywall-title").textContent = title;
  document.getElementById("paywall-body").textContent = body;
  document.querySelectorAll("#modal-paywall [data-gate-actions]").forEach((el) => {
    el.hidden = el.dataset.gateActions !== group;
  });
  if (group === "subscribe") {
    const ret = encodeURIComponent(returnUrlFor(trigger));
    document.querySelectorAll("#modal-paywall [data-subscribe-link]").forEach((a) => {
      a.href = `subscription.html?return=${ret}${a.dataset.subscribeLink}`;
    });
  }
  openModal("modal-paywall", trigger);
}

function guardPlayback(e) {
  if (canPlay()) return true;
  e.preventDefault();
  e.stopPropagation();
  openGate(e.target.closest(".js-play-context") || e.currentTarget, "listen");
  return false;
}

function initModals() {
  /* save-type actions (new playlist, copy playlist, add to playlist):
     visitors are asked to sign in before anything else runs */
  document.querySelectorAll("[data-gate]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (getRole() !== "lankytojas") return;
      e.stopImmediatePropagation();
      openGate(btn, btn.dataset.gate);
    });
  });
  initPlaylistDialogs();
  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal(overlay);
    });
    overlay.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(overlay));
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay.is-open").forEach(closeModal);
    }
  });

  /* PRO-only download, per track and per album (SV-28) — desktop only: under
     767px CSS removes every .btn-download and shows .download-note instead
     (MO-4), so a click here only ever fires where downloading is meant to work */
  /* locked rows (album.html demo): aria-disabled keeps the button focusable,
     so pressing it can say why the track won't play instead of doing nothing */
  document.querySelectorAll(".js-locked-track").forEach((btn) => {
    btn.addEventListener("click", () => showToast(btn.dataset.lockReason));
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".js-download-track");
    if (!btn) return;
    if (getRole() !== "pro") return openGate(btn, "download");
    showToast(`Atsisiunčiama „${btn.dataset.track}“ originaliu formatu…`);
  });

}

/* ------------------------- playlists, share, delete ------------------------- */

/* One delegated listener, so buttons rendered later (rows, rails, the library
   list after a change) work without re-binding. Visitors never get here for
   save actions: [data-gate] and the guest check below stop them first. */
function initPlaylistDialogs() {
  let pending = [];      // tracks waiting to be added
  let deleting = null;   // playlist id waiting for confirmation
  const $ = (id) => document.getElementById(id);

  const tracksFrom = (el) => {
    if (el.dataset.selection) return TrackSelect.tracks();
    const d = el.dataset;
    const al = d.album && CATALOG.albums.find((a) => a.id === d.album);
    if (al && !d.track) return (al.tracks || []).map((t) => ({ title: t.title, artist: al.artist, cover: al.cover || "", dur: t.dur || "", album: al.id }));
    if (d.track) return [{ title: d.track, artist: d.artist || "", cover: d.cover || "", dur: d.dur || "", album: d.album || "" }];
    return [];
  };
  const art = (p) => p.tracks[0] && p.tracks[0].cover
    ? `<span class="cover cover-sm"><img src="${p.tracks[0].cover}" alt=""></span>`
    : `<span class="cover cover-sm"><span class="spotlight-cover"><span class="spotlight-initial">${p.title.slice(0, 1).toUpperCase()}</span></span></span>`;
  const renderPicker = () => {
    $("add-pl-what").textContent = pending.length === 1 ? `„${pending[0].title}“ – ${pending[0].artist}`
      : `${ltCount(pending.length)} iš „${(CATALOG.albums.find((a) => a.id === pending[0]?.album) || {}).title || ""}“`;
    $("add-pl-list").innerHTML = UserPlaylists.all().map((p) => `
      <label class="pl-pick">${art(p)}
        <span class="pl-pick-text"><span class="pl-pick-title">${p.title}</span><span class="pl-pick-sub">${ltCount(p.tracks.length)} · privatus</span></span>
        <input type="checkbox" class="pl-check" value="${p.id}" aria-label="${p.title}">
      </label>`).join("") || `<p class="modal-body">Grojaraščių dar nėra – sukurkite pirmą.</p>`;
    $("add-pl-list").closest(".modal").querySelector(".js-confirm-pick").disabled = true;
  };

  /* "Pridėti įrašų" search: every track of the catalogue, by title or artist */
  let target = null;     // playlist id the search adds into
  const renderTrackSearch = () => {
    const nq = normalizeSearchText($("add-tr-q").value.trim());
    const pl = UserPlaylists.get(target);
    const has = (t, al) => pl && pl.tracks.some((x) => x.title === t.title && x.album === al.id);
    if (!nq) { $("add-tr-list").innerHTML = `<p class="modal-body">Pradėkite rašyti – įrašai pasirodys čia.</p>`; return; }
    const hits = CATALOG.albums.flatMap((al) => (al.tracks || [])
      .filter((t) => normalizeSearchText(t.title).includes(nq) || normalizeSearchText(al.artist).includes(nq))
      .map((t) => ({ t, al })))
      .sort((a, b) => Math.min(searchRank(a.t.title, nq), searchRank(a.al.artist, nq)) - Math.min(searchRank(b.t.title, nq), searchRank(b.al.artist, nq)))
      .slice(0, 12);
    $("add-tr-list").innerHTML = hits.map(({ t, al }) => `
      <div class="pl-pick">
        <span class="cover cover-sm">${coverHtml(al)}</span>
        <span class="pl-pick-text"><span class="pl-pick-title">${t.title}</span><span class="pl-pick-sub">${al.artist}</span></span>
        ${has(t, al) ? `<span class="pl-added">✓ Pridėta</span>`
          : `<button class="btn btn-primary btn-sm js-add-track" data-track="${t.title}" data-artist="${al.artist}" data-cover="${al.cover || ""}" data-dur="${t.dur || ""}" data-album="${al.id}">+ Pridėti</button>`}
      </div>`).join("") || `<p class="modal-body">Nieko nerasta.</p>`;
  };
  $("add-tr-q")?.addEventListener("input", renderTrackSearch);
  $("add-pl-list")?.addEventListener("change", () => {
    $("add-pl-list").closest(".modal").querySelector(".js-confirm-pick").disabled = !$("add-pl-list").querySelector(".pl-check:checked");
  });

  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open-modal]");
    if (opener) {
      const id = opener.dataset.openModal;
      const open = id !== "modal-artist-info";
      if (open && getRole() === "lankytojas") return openGate(opener, "save");
      if (id === "modal-add-playlist") { pending = tracksFrom(opener); renderPicker(); }
      if (id === "modal-add-tracks") { target = opener.dataset.playlist; $("add-tr-q").value = ""; renderTrackSearch(); openModal(id, opener); return $("add-tr-q").focus(); }
      if (id === "modal-delete-playlist") {
        deleting = opener.dataset.playlist;
        const pl = UserPlaylists.get(deleting);
        $("del-pl-body").textContent = `„${pl ? pl.title : ""}“ bus pašalintas iš jūsų bibliotekos. Šio veiksmo atšaukti negalėsite.`;
      }
      return openModal(id, opener);
    }

    const confirm = e.target.closest(".js-confirm-pick");
    if (confirm) {
      const ids = [...$("add-pl-list").querySelectorAll(".pl-check:checked")].map((c) => c.value);
      const added = ids.filter((id) => UserPlaylists.add(id, pending));
      const names = ids.map((id) => `„${UserPlaylists.get(id).title}“`).join(", ");
      showToast(added.length ? `Pridėta į ${names}` : `Jau yra: ${names}`);
      return closeModal(confirm);
    }

    const addOne = e.target.closest(".js-add-track");
    if (addOne) {
      UserPlaylists.add(target, tracksFrom(addOne));
      renderTrackSearch();
      $("add-tr-q").focus();
      return showToast(`Pridėta: „${addOne.dataset.track}“`);
    }

    const create = e.target.closest(".js-new-playlist");
    if (create) {
      if (getRole() === "lankytojas") return; // [data-gate] already showed the sign-in gate
      if (create.closest("#modal-add-playlist")) closeModal(create); else pending = [];
      const name = $("new-pl-name");
      name.value = `Mano grojaraštis #${UserPlaylists.all().length + 1}`;
      $("new-pl-note").hidden = !pending.length;
      $("new-pl-note").textContent = pending.length ? `Į jį bus pridėta: ${pending.length === 1 ? `„${pending[0].title}“` : ltCount(pending.length)}.` : "";
      openModal("modal-new-playlist", create);
      name.select();
      return;
    }

    const share = e.target.closest("[data-share]");
    if (share) {
      const url = publicUrl(share.dataset.share, share.dataset.id);
      $("share-what").textContent = share.dataset.title || document.title;
      $("share-url").value = url;
      $("share-fb").href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
      $("share-mail").href = `mailto:?subject=${encodeURIComponent(share.dataset.title || "Pakartot.lt")}&body=${encodeURIComponent(url)}`;
      openModal("modal-share", share);
      $("share-url").select();
      return;
    }

    if (e.target.closest(".js-copy-share")) {
      const input = $("share-url");
      const done = () => { showToast("Nuoroda nukopijuota"); closeModal(input); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(input.value).then(done, () => { input.select(); document.execCommand("copy"); done(); });
      else { input.select(); document.execCommand("copy"); done(); }
      return;
    }

    if (e.target.closest(".js-confirm-delete")) {
      const pl = UserPlaylists.get(deleting);
      UserPlaylists.remove(deleting);
      showToast(`Grojaraštis „${pl ? pl.title : ""}“ ištrintas`);
      setTimeout(() => { location.href = "library.html"; }, 700);
      return;
    }

    const follow = e.target.closest(".js-follow");
    if (follow) {
      if (getRole() === "lankytojas") { if (!e.defaultPrevented) openGate(follow, "save"); return; }
      const src = CATALOG.playlists.find((p) => p.id === follow.dataset.playlist);
      if (!src) return;
      const on = Followed.toggle(src);
      return showToast(on ? `„${src.title}“ pridėtas prie stebimų` : `Nebestebite „${src.title}“`);
    }

    const rm = e.target.closest(".js-remove-track");
    if (rm) {
      UserPlaylists.removeTrack(rm.dataset.playlist, Number(rm.dataset.index));
      showToast("Pašalinta iš grojaraščio");
    }
  });

  $("new-pl-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = $("new-pl-name").value.trim();
    if (!title) { $("new-pl-name").focus(); return; }
    const pl = UserPlaylists.create(title);
    if (pending.length) {
      UserPlaylists.add(pl.id, pending);
      showToast(`Sukurtas „${title}“ ir pridėta ${ltCount(pending.length)}`);
      closeModal($("new-pl-form"));
    } else {
      location.href = `playlist.html?id=${pl.id}`;
    }
  });

  /* remember collapsed sidebar groups (toggle does not bubble, so capture) */
  document.addEventListener("toggle", (e) => {
    const d = e.target;
    if (!d.dataset || !d.dataset.group) return;
    let closed = [];
    try { closed = JSON.parse(localStorage.getItem("pakartot_lib_closed")) || []; } catch (err) { /* reset */ }
    closed = closed.filter((k) => k !== d.dataset.group).concat(d.open ? [] : [d.dataset.group]);
    localStorage.setItem("pakartot_lib_closed", JSON.stringify(closed));
  }, true);

  /* sidebar list follows every change */
  document.addEventListener("playlists:change", () => {
    document.querySelectorAll(".library-list").forEach((ul) => { ul.innerHTML = libraryItems(); });
    applyRole();
  });
}

let toastTimer = null;

function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

/* ----------------------------- report an error ----------------------------- */
/* the bubble in the footer part (shell.js): prefill the current page, send */
document.addEventListener("click", (e) => {
  const b = e.target.closest(".js-report-error");
  if (!b) return;
  const page = document.getElementById("report-page");
  const h1 = document.querySelector("main h1");
  page.value = `${h1 ? h1.textContent.trim() + " – " : ""}${location.pathname.split("/").pop()}${location.search}`;
  document.getElementById("report-text").value = "";
  document.getElementById("report-err").hidden = true;
  openModal("modal-report", b);
  document.getElementById("report-text").focus();
});
document.addEventListener("submit", (e) => {
  if (e.target.id !== "report-form") return;
  e.preventDefault();
  const text = document.getElementById("report-text");
  const empty = !text.value.trim();
  document.getElementById("report-err").hidden = !empty;
  text.setAttribute("aria-invalid", String(empty));
  if (empty) return text.focus();
  closeModal(e.target);
  showToast("Ačiū! Pranešimą gavo AGATA.");
});

/* ----------------------------- form field errors ----------------------------- */

/* One message per field, tied to that field: aria-invalid on the control,
   the message linked through aria-describedby and placed right under it
   (checkboxes: under their whole consent row), focus moved to the first
   broken field, so screen-reader users hear which field is wrong. The message element is
   `#<field id>-error`; it is created on first use if the page doesn't have one. */

function fieldErrorEl(input) {
  const id = `${input.id}-error`;
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement("p");
    el.id = id;
    el.className = "field-error";
    el.hidden = true;
    const field = input.closest(".field");
    const consentRow = input.closest(".consent-row");
    if (field) field.appendChild(el);
    else if (consentRow) consentRow.insertAdjacentElement("afterend", el);
    else input.insertAdjacentElement("afterend", el);
  }
  return el;
}

function setDescribedBy(input, id, on) {
  const ids = (input.getAttribute("aria-describedby") || "")
    .split(/\s+/)
    .filter((x) => x && x !== id);
  if (on) ids.push(id);
  if (ids.length) input.setAttribute("aria-describedby", ids.join(" "));
  else input.removeAttribute("aria-describedby");
}

function showFieldError(input, message) {
  const el = fieldErrorEl(input);
  el.textContent = message;
  el.hidden = false;
  input.setAttribute("aria-invalid", "true");
  setDescribedBy(input, el.id, true);
  /* the error clears as soon as the user starts fixing that field; the form
     re-checks everything on the next submit */
  if (!input._clearsOwnError) {
    input._clearsOwnError = true;
    const clear = () => { if (input.getAttribute("aria-invalid") === "true") clearFieldError(input); };
    input.addEventListener("input", clear);
    input.addEventListener("change", clear);
  }
}

function clearFieldError(input) {
  const el = document.getElementById(`${input.id}-error`);
  input.removeAttribute("aria-invalid");
  if (!el) return;
  el.hidden = true;
  el.textContent = "";
  setDescribedBy(input, el.id, false);
}

/* checks: [[input, message or null], ...] in visual order. Shows every
   problem at once, focuses the first one, returns true when all pass. */
function validateFields(checks) {
  let first = null;
  checks.forEach(([input, message]) => {
    if (message) {
      showFieldError(input, message);
      if (!first) first = input;
    } else {
      clearFieldError(input);
    }
  });
  if (first) first.focus();
  return !first;
}

function emailProblem(input) {
  if (!input.value.trim()) return "Įveskite el. pašto adresą.";
  if (input.validity.typeMismatch) return "Patikrinkite el. pašto adresą: jame turi būti @ ir domenas, pvz. vardas@pastas.lt.";
  return null;
}

function birthdateProblem(input) {
  if (input.validity.badInput) return "Įveskite visą gimimo datą: metus, mėnesį ir dieną.";
  if (!input.value) return "Įveskite gimimo datą.";
  if (new Date(input.value) > new Date()) return "Gimimo data negali būti ateityje.";
  return null;
}

const TERMS_MESSAGE = "Norint tęsti, reikia sutikti su naudojimo taisyklėmis ir privatumo politika.";

/* ----------------------------- persistent player ----------------------------- */

/* the user's choice to tuck the bar away; any new playback brings it back */
const PLAYER_HIDDEN_KEY = "pakartot_player_hidden";

function setPlayerHidden(hidden) {
  storeSet(PLAYER_HIDDEN_KEY, hidden ? "1" : "0");
  Player.render({ silent: true });
}

const Player = {
  state: {
    trackTitle: "Ji - Angelo",
    trackArtist: "GJan",
    cover: "assets/covers/al-gjan.jpg",
    isPlaying: false,
    loaded: false, // false until the user plays something; the default track is only a placeholder
    progress: 24,
    duration: 213, // seconds, display only
  },

  load() {
    try {
      const saved = JSON.parse(storeGet("pakartot_player", "null"));
      if (saved) Object.assign(this.state, saved);
    } catch (e) { /* ignore malformed/absent state, keep defaults */ }
  },

  save() {
    storeSet("pakartot_player", JSON.stringify(this.state));
  },

  /* play queue: the list a track was started from (an album's or playlist's
     rows), so Next/Previous move through it. GJan's album is the only one in
     the prototype catalog with a full track list, so it is also the default
     queue for the track the player starts on and for album-level Play buttons. */
  albumQueue() {
    return CATALOG.gjanTracks.map((title) => ({ title, artist: "GJan", cover: "assets/covers/al-gjan.jpg" }));
  },

  queueFrom(btn) {
    const own = { title: btn.dataset.track, artist: btn.dataset.artist, cover: btn.dataset.cover };
    const list = btn.closest(".track-list") || document.querySelector(".track-list");
    const queue = list
      ? [...list.querySelectorAll(".js-play-context")].map((b) => ({ title: b.dataset.track, artist: b.dataset.artist, cover: b.dataset.cover }))
      : [];
    if (queue.some((t) => t.title === own.title && t.artist === own.artist)) return queue;
    return own.artist === "GJan" ? this.albumQueue() : [own];
  },

  /* Previous restarts the track once it's past 3 s, like every other player;
     at the start it goes back a track. Both wrap around the queue. */
  step(direction) {
    const elapsed = (this.state.progress / 100) * this.state.duration;
    if (direction < 0 && elapsed > 3) {
      this.state.progress = 0;
      this.save();
      this.render();
      return;
    }
    const queue = Array.isArray(this.state.queue) && this.state.queue.length ? this.state.queue : this.albumQueue();
    const i = queue.findIndex((t) => t.title === this.state.trackTitle && t.artist === this.state.trackArtist);
    const next = queue[((i < 0 ? 0 : i + direction) + queue.length) % queue.length];
    this.crossfadeTo(next.title, next.artist, next.cover);
  },

  setTrack(title, artist, cover) {
    this.state.trackTitle = title;
    this.state.trackArtist = artist;
    this.state.cover = cover;
    this.state.progress = 0;
    this.state.isPlaying = true;
    this.state.loaded = true;
    storeSet(PLAYER_HIDDEN_KEY, "0");
    this.save();
    this.render();
  },

  toggle() {
    this.state.isPlaying = !this.state.isPlaying;
    if (this.state.isPlaying) {
      this.state.loaded = true;
      storeSet(PLAYER_HIDDEN_KEY, "0");
    }
    this.save();
    this.render();
  },

  timeLabel(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  },

  valueText() {
    const elapsed = (this.state.progress / 100) * this.state.duration;
    return `${this.timeLabel(elapsed)} iš ${this.timeLabel(this.state.duration)}`;
  },

  /* a seek/volume drag, next/prev, or pause shouldn't glide through the 1s
     linear tick transition meant for the per-second auto-advance — this
     turns it off for exactly one frame so the snap is instant, then restores
     it */
  snapSeek(el) {
    if (!el) return;
    el.classList.add("is-snapping");
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove("is-snapping")));
  },

  render(opts) {
    const silent = opts && opts.silent;
    const valueText = this.valueText();

    /* the bar exists only once something has been played, and only for roles
       that may listen; tucked away it leaves a small cover button behind */
    const active = !!this.state.loaded && canPlay();
    const hidden = storeGet(PLAYER_HIDDEN_KEY, "0") === "1";
    document.querySelectorAll(".js-player-restore").forEach((btn) => {
      btn.hidden = !(active && hidden);
      btn.classList.toggle("is-playing", this.state.isPlaying);
      btn.querySelector("img").src = this.state.cover;
      btn.querySelector(".js-restore-title").textContent = this.state.trackTitle;
    });

    document.querySelectorAll(".player-bar").forEach((bar) => {
      const titleEl = bar.querySelector(".player-title");
      const artistEl = bar.querySelector(".player-artist");
      const coverEl = bar.querySelector(".player-track .cover img");
      const playBtn = bar.querySelector(".js-play-pause");
      const seek = bar.querySelector(".player-seek");
      const elapsedEl = bar.querySelector(".js-time-elapsed");
      const remainingEl = bar.querySelector(".js-time-remaining");

      bar.classList.toggle("has-track", active && !hidden);
      bar.toggleAttribute("inert", !active || hidden); // off-screen controls leave Tab order
      if (titleEl) titleEl.textContent = this.state.trackTitle;
      if (artistEl) artistEl.textContent = this.state.trackArtist;
      if (coverEl) coverEl.src = this.state.cover;
      if (playBtn) {
        playBtn.classList.toggle("is-playing", this.state.isPlaying);
        /* label swap alone already says "Pristabdyti"/"Groti" — aria-pressed
           on top of that had a screen reader read "Pristabdyti, pressed",
           which doesn't make sense for a button whose own name already states
           the next action — so no aria-pressed, only the label swap */
        playBtn.setAttribute("aria-label", this.state.isPlaying ? "Pristabdyti" : "Groti");
      }
      if (seek) {
        if (!silent) this.snapSeek(seek);
        seek.value = this.state.progress;
        seek.style.setProperty("--fill", this.state.progress + "%");
        seek.setAttribute("aria-valuetext", valueText);
      }
      const elapsed = (this.state.progress / 100) * this.state.duration;
      if (elapsedEl) elapsedEl.textContent = this.timeLabel(elapsed);
      if (remainingEl) remainingEl.textContent = this.timeLabel(this.state.duration);
    });

    /* the mobile full-screen sheet mirrors the same state through its own
       markup (bigger art, different class names) rather than reusing the
       mini-bar's DOM, so it gets its own small sync block */
    document.querySelectorAll(".player-expanded").forEach((sheet) => {
      const titleEl = sheet.querySelector(".js-expanded-title");
      const artistEl = sheet.querySelector(".js-expanded-artist");
      const coverEl = sheet.querySelector(".js-expanded-cover");
      const bgEl = sheet.querySelector(".js-expanded-bg-img");
      const playBtn = sheet.querySelector(".js-play-pause");
      const seek = sheet.querySelector(".player-seek-lg");
      const elapsedEl = sheet.querySelector(".js-time-elapsed");
      const remainingEl = sheet.querySelector(".js-time-remaining");

      if (titleEl) titleEl.textContent = this.state.trackTitle;
      if (artistEl) {
        artistEl.textContent = this.state.trackArtist;
        const ar = CATALOG.artists.find((a) => a.name === this.state.trackArtist);
        if (ar) artistEl.href = `artist.html?id=${ar.id}`;
      }
      if (coverEl) coverEl.src = this.state.cover;
      if (bgEl) bgEl.src = this.state.cover;
      if (playBtn) {
        playBtn.classList.toggle("is-playing", this.state.isPlaying);
        /* label swap alone already says "Pristabdyti"/"Groti" — aria-pressed
           on top of that had a screen reader read "Pristabdyti, pressed",
           which doesn't make sense for a button whose own name already states
           the next action — so no aria-pressed, only the label swap */
        playBtn.setAttribute("aria-label", this.state.isPlaying ? "Pristabdyti" : "Groti");
      }
      if (seek) {
        if (!silent) this.snapSeek(seek);
        seek.value = this.state.progress;
        seek.style.setProperty("--fill", this.state.progress + "%");
        seek.setAttribute("aria-valuetext", valueText);
      }
      const elapsed = (this.state.progress / 100) * this.state.duration;
      if (elapsedEl) elapsedEl.textContent = this.timeLabel(elapsed);
      if (remainingEl) remainingEl.textContent = this.timeLabel(this.state.duration);
    });

    document.querySelectorAll(".track-row[data-track]").forEach((row) => {
      const isCurrent = row.dataset.track === this.state.trackTitle && row.dataset.artist === this.state.trackArtist;
      row.classList.toggle("is-playing", isCurrent);
    });

    const liveRegion = document.getElementById("player-live-region");
    if (liveRegion && !silent) {
      liveRegion.textContent = this.state.isPlaying
        ? `Grojama: ${this.state.trackTitle} – ${this.state.trackArtist}`
        : "Pristabdyta";
    }
  },

  /* cover + title/artist crossfade on track change: swapping img.src and
     textContent directly lets the art blink to empty before the new cover decodes */
  crossfadeTo(title, artist, cover) {
    const targets = document.querySelectorAll(
      ".player-meta, .player-track .cover, .player-expanded-meta, .player-expanded-art"
    );
    targets.forEach((el) => { el.style.transition = "opacity 0.2s ease-out"; el.style.opacity = "0"; });
    window.setTimeout(() => {
      this.state.trackTitle = title;
      this.state.trackArtist = artist;
      this.state.cover = cover;
      this.state.progress = 0;
      this.state.isPlaying = true;
      this.state.loaded = true;
      storeSet(PLAYER_HIDDEN_KEY, "0");
      this.save();
      this.render();
      targets.forEach((el) => { el.style.opacity = "1"; });
    }, 120);
  },

  /* silent: the 1x/second auto-advance shouldn't re-snap the seek transition
     or re-announce the live region every tick — only real state changes
     (track change, play/pause) should speak, otherwise a screen reader
     hears "Grojama: ..." once a second */
  tick() {
    if (!this.state.isPlaying || !canPlay()) return;
    this.state.progress = (this.state.progress + 0.6) % 100;
    this.render({ silent: true }); // saved on pagehide, not every second
  },

  init() {
    this.load();
    /* a "playing" state saved under a paying role must not resume after the
       role (or a fresh session) has no subscription */
    if (!canPlay()) this.state.isPlaying = false;
    this.render({ silent: true });

    /* every play entry point goes through the paywall guard; pausing never
       does, so nobody gets stuck with music they can't stop */
    document.querySelectorAll(".js-play-pause").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (!this.state.isPlaying && !guardPlayback(e)) return;
        this.toggle();
      });
    });

    document.querySelectorAll(".js-player-next, .js-player-prev").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (!guardPlayback(e)) return;
        this.step(btn.classList.contains("js-player-next") ? 1 : -1);
      });
    });

    /* the row itself isn't a click target — .track-main-btn (a real <button>
       inside it) is, so keyboard/screen-reader users get a named control
       instead of a whole-row click trap; .track-row still carries
       data-track/data-artist, but only to drive the now-playing highlight
       above, not a second click handler (a row-level listener would
       double-fire alongside .js-play-context) */
    /* delegated: rows re-rendered later (playlist edits) keep working */
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".js-play-context");
      if (!btn) return;
      if (!guardPlayback(e)) return;
      this.state.queue = this.queueFrom(btn);
      this.crossfadeTo(btn.dataset.track, btn.dataset.artist, btn.dataset.cover);
    });

    document.querySelectorAll(".player-seek, .player-seek-lg, .volume-seek").forEach((input) => {
      input.addEventListener("input", () => {
        if (input.classList.contains("volume-seek")) {
          input.style.setProperty("--fill", input.value + "%");
          return;
        }
        this.snapSeek(input);
        this.state.progress = Number(input.value);
        this.save();
        this.render();
      });
    });

    setInterval(() => this.tick(), 1000);
    window.addEventListener("pagehide", () => this.save());
    this.resumeRequestedTrack();
  },

  /* back from subscribing (?play=…&artist=…, see returnUrlFor): start the track
     the user asked for before the paywall. The params are removed first so a
     reload doesn't restart it. A real player would need the user's tap here
     (browsers block audio autoplay); the prototype only simulates playback. */
  resumeRequestedTrack() {
    const params = new URLSearchParams(location.search);
    const title = params.get("play");
    if (!title) return;
    const artist = params.get("artist") || "";
    params.delete("play");
    params.delete("artist");
    try {
      history.replaceState(null, "", location.pathname + (params.toString() ? `?${params}` : "") + location.hash);
    } catch (e) { /* some file:// setups refuse replaceState; harmless */ }
    if (!canPlay()) return;

    /* prefer the track's own row (it carries the cover and builds the queue) */
    const buttons = [...document.querySelectorAll(".js-play-context")]
      .filter((b) => b.dataset.track === title && b.dataset.artist === artist)
      .sort((a, b) => Number(!a.closest(".track-list")) - Number(!b.closest(".track-list")));
    if (buttons.length) {
      buttons[0].click();
    } else if (this.state.trackTitle === title && this.state.trackArtist === artist) {
      this.state.isPlaying = true;
      this.state.loaded = true;
      this.save();
      this.render();
    } else {
      this.state.queue = [{ title, artist, cover: this.state.cover }];
      this.crossfadeTo(title, artist, this.state.cover);
    }
  },
};

/* ----------------------------- mobile full-screen player ----------------------------- */

const MOBILE_PLAYER_QUERY = "(max-width: 767px)";
let lastExpandedPlayerTrigger = null;
let expandedPlayerTrapHandler = null;

function openExpandedPlayer(trigger) {
  const sheet = document.getElementById("player-expanded");
  if (!sheet) return;
  lastExpandedPlayerTrigger = trigger || document.activeElement;
  sheet.removeAttribute("inert");
  sheet.classList.add("is-open");
  sheet.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  const collapseBtn = sheet.querySelector(".js-player-collapse");
  if (collapseBtn) collapseBtn.focus();
  expandedPlayerTrapHandler = (e) => trapFocus(e, sheet);
  sheet.addEventListener("keydown", expandedPlayerTrapHandler);
}

/* instant: when the close comes from the keyboard (Escape) the slide is
   skipped for one frame — keyboard actions shouldn't animate */
function closeExpandedPlayer(opts) {
  const sheet = document.getElementById("player-expanded");
  if (!sheet) return;
  if (opts && opts.instant) {
    sheet.style.transition = "none";
    requestAnimationFrame(() => requestAnimationFrame(() => { sheet.style.transition = ""; }));
  }
  sheet.classList.remove("is-open");
  sheet.setAttribute("aria-hidden", "true");
  sheet.setAttribute("inert", "");
  document.body.style.overflow = "";
  if (expandedPlayerTrapHandler) sheet.removeEventListener("keydown", expandedPlayerTrapHandler);
  if (lastExpandedPlayerTrigger && typeof lastExpandedPlayerTrigger.focus === "function") {
    lastExpandedPlayerTrigger.focus();
  }
}

function initExpandedPlayer() {
  const sheet = document.getElementById("player-expanded");
  if (!sheet) return;

  /* tapping the mini-bar's track info opens the full-screen sheet on mobile;
     on desktop the existing link to the album page is left untouched */
  document.querySelectorAll(".player-track").forEach((track) => {
    track.addEventListener("click", (e) => {
      if (!window.matchMedia(MOBILE_PLAYER_QUERY).matches) return;
      e.preventDefault();
      if (!guardPlayback(e)) return;
      openExpandedPlayer(track);
    });
  });

  sheet.querySelectorAll(".js-player-collapse").forEach((btn) => {
    btn.addEventListener("click", () => closeExpandedPlayer());
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sheet.classList.contains("is-open")) closeExpandedPlayer({ instant: true });
  });

  /* drag-to-dismiss on the handle — pointer events cover touch and mouse alike.
     Distance OR velocity dismisses (a quick 50px flick is the natural phone
     gesture); dragging past the top edge rubber-bands instead of
     hard-clamping, which reads as "hitting a wall". */
  const handle = sheet.querySelector(".player-expanded-handle");
  if (!handle) return;
  let dragging = false;
  let startY = 0;
  let startTime = 0;
  let lastY = 0;
  let lastTime = 0;
  /* the sample before "last" — pointerup fires a few ms after the final
     pointermove, so measuring last-move-to-pointerup gave a ~0px, ~0ms
     "flick" every time; the real flick speed is between the
     last two actual move samples */
  let prevY = 0;
  let prevTime = 0;

  handle.addEventListener("pointerdown", (e) => {
    dragging = true;
    startY = lastY = prevY = e.clientY;
    startTime = lastTime = prevTime = performance.now();
    sheet.style.transition = "none";
    try { handle.setPointerCapture(e.pointerId); } catch (err) { /* unsupported, drag still closes on threshold */ }
  });

  handle.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const rawDy = e.clientY - startY;
    const dy = rawDy >= 0 ? rawDy : rawDy * 0.2; // rubber-band past the top edge
    sheet.style.transform = `translateY(${dy}px)`;
    prevY = lastY;
    prevTime = lastTime;
    lastY = e.clientY;
    lastTime = performance.now();
  });

  function endDrag(e) {
    if (!dragging) return;
    dragging = false;
    const endY = e.clientY || lastY;
    const dy = Math.max(0, endY - startY);
    const dt = Math.max(1, lastTime - prevTime);
    const velocity = Math.max(0, lastY - prevY) / dt; // px/ms over the last real move, i.e. the flick
    sheet.style.transition = "";
    sheet.style.transform = "";
    if (dy > 110 || velocity > 0.11) closeExpandedPlayer();
  }

  handle.addEventListener("pointerup", endDrag);
  handle.addEventListener("pointercancel", endDrag);
}

/* ----------------------------- search page ----------------------------- */

/* NFD-decompose then strip combining marks: "Čiurlionis" and "Ciurlionis" both
   normalize to "ciurlionis", so a non-LT keyboard or layout still finds it
   ("sirdis" finds "Širdis") */
/* 0 = title starts with the query, 1 = a word does, 2 = only inside a word */
function searchRank(text, nq) {
  const t = normalizeSearchText(text);
  return t.startsWith(nq) ? 0 : (" " + t).includes(" " + nq) ? 1 : 2;
}

function normalizeSearchText(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/* rails show a whole number of cards (min ~160px each), recounted whenever a rail's width changes */
function fitRails() {
  if (typeof ResizeObserver === "undefined") return;
  const ro = new ResizeObserver((entries) => entries.forEach((e) => {
    e.target.style.setProperty("--n", Math.max(2, Math.floor((e.contentRect.width + 16) / 176)));
  }));
  document.querySelectorAll(".rail").forEach((r) => ro.observe(r));
}
document.addEventListener("DOMContentLoaded", fitRails);

/* square card with vinyl hover, used by home rails and browse.html grids */
function coverTile(src, title, sub, href) {
  return `<a class="card playlist-card" href="${href}">
    <div class="vinyl-cover">
      <span class="vinyl-disc"><span class="vinyl-label" style="background-image:url('${src}')"></span></span>
      <div class="cover"><img src="${src}" alt="" loading="lazy"><span class="cover-play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5.5v13a1 1 0 0 0 1.52.85l10.5-6.5a1 1 0 0 0 0-1.7l-10.5-6.5A1 1 0 0 0 7 5.5Z"/></svg></span></div>
    </div>
    <div class="card-title">${title}</div>
    <div class="card-sub">${sub}</div>
  </a>`;
}

/* music styles come from artist metadata (pakartot.lt genres); a release
   belongs to every style of its artist. "Kita" is a catch-all, not a style. */
function genres() {
  const map = new Map();
  CATALOG.artists.forEach((a) => (a.genres || []).forEach((g) => {
    if (g === "Kita") return;
    if (!map.has(g)) map.set(g, []);
    map.get(g).push(a);
  }));
  return [...map].map(([name, artists]) => ({ name, artists, releases: CATALOG.albums.filter((al) => artists.some((a) => a.id === al.artistId)) }))
    .filter((g) => g.releases.length)
    .sort((a, b) => b.releases.length - a.releases.length);
}

function genreView(name) {
  const g = genres().find((x) => x.name === name) || { name, artists: [], releases: [] };
  return { title: g.name, items: () => [
    ...g.artists.map((a) => `<a class="card artist-card" href="artist.html?id=${a.id}">
      <div class="cover">${a.cover || a.thumb ? `<img src="${a.cover || a.thumb}" alt="" loading="lazy">` : `<span class="spotlight-cover"><span class="spotlight-initial">${a.name.slice(0, 1)}</span></span>`}</div>
      <div class="card-title">${a.name}</div><div class="card-sub">Atlikėjas</div></a>`),
    ...g.releases.filter((a) => a.cover).map((a) => coverTile(a.cover, a.title, [a.type, a.year, a.artist].filter(Boolean).join(" · "), `album.html?id=${a.id}`)),
  ] };
}

/* every list behind a home "›" heading; browse.html?type=… renders one */
const BROWSE = {
  songs: { title: "Populiarios dainos", items: () => [
    ...CATALOG.topSongs.map((t) => coverTile(t.cover, t.title, t.artist, t.href)),
    ...CATALOG.albums.filter((a) => a.cover && (a.tracks || []).length && !a.generated)
      .map((a) => coverTile(a.cover, a.tracks[0].title, a.artist, songUrl(a.id, a.tracks[0].title))),
  ] },
  artists: { title: "Populiarūs atlikėjai", items: () => CATALOG.artists
    .filter((a) => !a.memberOf && !a.generated && discographyOf(a).length)
    .map((a) => `<a class="card artist-card" href="artist.html?id=${a.id}">
      <div class="cover">${a.cover || a.thumb ? `<img src="${a.cover || a.thumb}" alt="" loading="lazy">` : `<span class="spotlight-cover"><span class="spotlight-initial">${a.name.slice(0, 1)}</span></span>`}</div>
      <div class="card-title">${a.name}</div>
      <div class="card-sub">${a.meta.split(" ·")[0]}</div>
    </a>`) },
  releases: { title: "Populiarūs albumai ir singlai", items: () => CATALOG.albums.filter((a) => a.cover)
    .map((a) => coverTile(a.cover, a.title, [a.type, a.year, a.artist].filter(Boolean).join(" · "), `album.html?id=${a.id}`)) },
  albums: { title: "Albumai", items: () => CATALOG.albums.filter((a) => a.cover && a.type !== "Singlas")
    .map((a) => coverTile(a.cover, a.title, `${a.year} · ${a.artist}`, `album.html?id=${a.id}`)) },
  singles: { title: "Singlai", items: () => CATALOG.albums.filter((a) => a.cover && a.type === "Singlas")
    .map((a) => coverTile(a.cover, a.title, `${a.year} · ${a.artist}`, `album.html?id=${a.id}`)) },
  new: { title: "Neseniai įkelta", items: () => CATALOG.albums.filter((a) => a.cover && a.year)
    .sort((a, b) => b.year - a.year)
    .map((a) => coverTile(a.cover, a.title, `${a.year} · ${a.artist}`, `album.html?id=${a.id}`)) },
  old: { title: "Seniausi įrašai", items: () => CATALOG.albums.filter((a) => a.cover && a.year)
    .sort((a, b) => a.year - b.year)
    .map((a) => coverTile(a.cover, a.title, `${a.year} · ${a.artist}`, `album.html?id=${a.id}`)) },
  playlists: { title: "AGATA grojaraščiai", items: () => CATALOG.playlists
    .map((p) => coverTile(p.cover, p.title, "AGATA kuruotas", `playlist.html?id=${p.id}`)) },
};

function renderSearchResults(query) {
  const resultsEl = document.getElementById("search-results");
  const emptyEl = document.getElementById("search-empty");
  const startEl = document.getElementById("search-start");
  if (!resultsEl) return;

  const q = query.trim().toLowerCase();

  if (q.length < 2) {
    resultsEl.innerHTML = "";
    resultsEl.classList.add("vh-helper");
    emptyEl.classList.add("vh-helper");
    startEl.classList.remove("vh-helper");
    return;
  }
  startEl.classList.add("vh-helper");

  /* diacritic-insensitive: "sirdis" finds "Širdis" on a non-LT keyboard or layout */
  const nq = normalizeSearchText(q);

  const artists = CATALOG.artists.filter((a) => normalizeSearchText(a.name).includes(nq)).slice(0, 4);
  const releases = CATALOG.albums
    .filter((a) => normalizeSearchText(a.title).includes(nq) || normalizeSearchText(a.artist).includes(nq))
    .sort((a, b) => searchRank(a.title, nq) - searchRank(b.title, nq));
  const albums = releases.filter((a) => a.type !== "Singlas").slice(0, 6);
  const singles = releases.filter((a) => a.type === "Singlas").slice(0, 6);
  /* own playlists first, then AGATA ones */
  const playlists = [...UserPlaylists.all().map((p) => ({ ...p, cover: (p.tracks[0] || {}).cover, own: true })), ...CATALOG.playlists]
    .filter((p) =>
      normalizeSearchText(p.title).includes(nq) ||
      (p.tracks || []).some((t) => normalizeSearchText(t.title).includes(nq) || normalizeSearchText(t.artist).includes(nq))
    )
    .slice(0, 4);
  /* songs from every release in the catalogue, each opening its song page */
  const songs = CATALOG.albums
    .flatMap((a) => (a.tracks || []).filter((t) => normalizeSearchText(t.title).includes(nq) || normalizeSearchText(a.artist).includes(nq))
      .map((t) => ({ title: t.title, artist: a.artist, cover: a.cover, album: a, href: songUrl(a.id, t.title) })))
    .filter((t, i, all) => all.findIndex((x) => x.title === t.title && x.artist === t.artist) === i) // same song on a single and an album
    .sort((a, b) => searchRank(a.title, nq) - searchRank(b.title, nq))
    .slice(0, 6);

  const total = artists.length + albums.length + singles.length + playlists.length + songs.length;

  if (total === 0) {
    resultsEl.innerHTML = "";
    resultsEl.classList.add("vh-helper");
    emptyEl.classList.remove("vh-helper");
    return;
  }

  emptyEl.classList.add("vh-helper");
  resultsEl.classList.remove("vh-helper");

  const section = (label, items, renderItem) => items.length ? `
    <div class="section">
      <div class="section-head"><h2>${label}</h2></div>
      <div class="list-plain">${items.map(renderItem).join("")}</div>
    </div>` : "";

  resultsEl.innerHTML =
    section("Albumai", albums, (a) => `
      <a class="track-row" href="album.html?id=${a.id}">
        <span class="track-index"></span>
        <span class="track-play-inline" aria-hidden="true"></span>
        <span class="track-main">
          <span class="cover cover-sm">${coverHtml(a)}</span>
          <span class="track-info">
            <span class="track-title">${a.title}</span>
            <span class="track-artist">${[a.type, a.year, a.artist].filter(Boolean).join(" · ")}</span>
          </span>
        </span>
        <span class="track-actions"></span>
      </a>`) +
    section("Dainos", songs, (s) => `
      <a class="track-row" href="${s.href}">
        <span class="track-index"></span>
        <span class="track-play-inline" aria-hidden="true"></span>
        <span class="track-main">
          <span class="cover cover-sm">${coverHtml(s.album)}</span>
          <span class="track-info">
            <span class="track-title">${s.title}</span>
            <span class="track-artist">${s.artist} · ${s.album.title}</span>
          </span>
        </span>
        <span class="track-actions"></span>
      </a>`) +
    section("Grojaraščiai", playlists, (p) => `
      <a class="track-row" href="playlist.html?id=${p.id}">
        <span class="track-index"></span>
        <span class="track-play-inline" aria-hidden="true"></span>
        <span class="track-main">
          <span class="cover cover-sm">${p.cover ? `<img src="${p.cover}" alt="" width="52" height="52">` : `<span class="spotlight-cover"><span class="spotlight-initial">${p.title.slice(0, 1)}</span></span>`}</span>
          <span class="track-info">
            <span class="track-title">${p.title}</span>
            <span class="track-artist">${p.own ? `Jūsų grojaraštis · ${ltCount(p.tracks.length)}` : "AGATA kuruotas"}</span>
          </span>
        </span>
        <span class="track-actions"></span>
      </a>`) +
    section("Singlai", singles, (a) => `
      <a class="track-row" href="album.html?id=${a.id}">
        <span class="track-index"></span>
        <span class="track-play-inline" aria-hidden="true"></span>
        <span class="track-main">
          <span class="cover cover-sm">${coverHtml(a)}</span>
          <span class="track-info">
            <span class="track-title">${a.title}</span>
            <span class="track-artist">${[a.type, a.year, a.artist].filter(Boolean).join(" · ")}</span>
          </span>
        </span>
        <span class="track-actions"></span>
      </a>`) +
    section("Atlikėjai", artists, (a) => `
      <a class="track-row" href="artist.html?id=${a.id}">
        <span class="track-index"></span>
        <span class="track-play-inline" aria-hidden="true"></span>
        <span class="track-main">
          <span class="cover cover-sm cover-round">${a.cover || a.thumb ? `<img src="${a.cover || a.thumb}" alt="" width="52" height="52">` : `<span class="spotlight-cover"><span class="spotlight-initial">${a.name.slice(0,1)}</span></span>`}</span>
          <span class="track-info">
            <span class="track-title">${a.name}</span>
            <span class="track-artist">${a.meta}</span>
          </span>
        </span>
        <span class="track-actions"></span>
      </a>`);
}

const TILE_COLORS = ["#b8324a", "#d9a92e", "#e0608a", "#5b7fe0", "#d7843a", "#3fae78", "#d9603c", "#8a63d6", "#2f9fb0", "#c23f8f", "#6d8f2f", "#7a4fd0"];

function renderCategories() {
  const cats = document.getElementById("cat-types");
  if (!cats) return;
  const tile = (href, label, img, i) => `<a class="cat-tile" style="--tile:${TILE_COLORS[i % TILE_COLORS.length]}" href="${href}">${img ? `<img src="${img}" alt="" loading="lazy">` : ""}<span>${label}</span></a>`;
  const firstCover = (list) => (list.find((a) => a.cover) || {}).cover;
  cats.innerHTML = [
    ["browse.html?type=new", "Neseniai įkelta", firstCover(CATALOG.albums.filter((a) => a.year === "2026"))],
    ["browse.html?type=songs", "Populiarios dainos", "assets/covers/top-airija.jpg"],
    ["browse.html?type=albums", "Albumai", firstCover(CATALOG.albums.filter((a) => a.type === "Albumas"))],
    ["browse.html?type=singles", "Singlai", firstCover(CATALOG.albums.filter((a) => a.type === "Singlas"))],
    ["browse.html?type=artists", "Atlikėjai", "assets/covers/al-gjan.jpg"],
    ["browse.html?type=old", "Seniausi įrašai", "assets/covers/pl-kernagis.jpg"],
  ].map(([h, l, img], i) => tile(h, l, img, i)).join("");
  document.getElementById("cat-playlists").innerHTML = [
    ["browse.html?type=playlists", "Visi AGATA grojaraščiai", "assets/covers/pl-kernagis.jpg"],
    ...CATALOG.playlists.map((p) => [`playlist.html?id=${p.id}`, p.genre.split(" ·")[0], p.cover]),
  ].map(([h, l, img], i) => tile(h, l, img, i + 6)).join("");
  /* a different picture per style: first artist photo or release cover not used by an earlier tile */
  const used = new Set();
  const pick = (g) => {
    const src = [...g.artists.map((a) => a.cover || a.thumb), ...g.releases.map((a) => a.cover)].find((x) => x && !used.has(x))
      || (g.artists.find((a) => a.cover) || {}).cover;
    used.add(src);
    return src;
  };
  document.getElementById("cat-genres").innerHTML = genres()
    .map((g, i) => tile(`browse.html?genre=${encodeURIComponent(g.name)}`, g.name, pick(g), i)).join("");
}

function initSearchPage() {
  const input = document.getElementById("search-input");
  if (!input) return;
  if (document.body.dataset.page !== "search") {
    /* shortcut: page jump after a typing pause; keys pressed during the reload are lost, render results in place if that matters */
    let t;
    input.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { location.href = `search.html?q=${encodeURIComponent(input.value)}`; }, 350); });
    return;
  }
  /* the top-bar search filters live here; on other pages it submits to here */
  input.closest("form").addEventListener("submit", (e) => e.preventDefault());
  renderCategories();
  input.value = new URLSearchParams(location.search).get("q") || "";
  input.focus();
  input.addEventListener("input", () => {
    renderSearchResults(input.value);
    history.replaceState(null, "", `search.html${input.value ? `?q=${encodeURIComponent(input.value)}` : ""}`);
  });
  renderSearchResults(input.value || "");
}

/* shuffle/repeat are on/off switches (prototype: visual state only); the
   queue button says what plays next, there is no separate queue view yet */
function initPlayerToggles() {
  document.querySelectorAll(".js-player-hide").forEach((btn) => btn.addEventListener("click", () => {
    setPlayerHidden(true);
    document.querySelector(".js-player-restore")?.focus();
  }));
  document.querySelectorAll(".js-player-restore").forEach((btn) => btn.addEventListener("click", () => {
    setPlayerHidden(false);
    document.querySelector(".player-bar .js-play-pause")?.focus();
  }));
  document.querySelectorAll(".js-shuffle, .js-repeat").forEach((btn) => {
    btn.addEventListener("click", () => btn.setAttribute("aria-pressed", String(btn.getAttribute("aria-pressed") !== "true")));
  });
  document.querySelectorAll(".js-queue").forEach((btn) => {
    btn.addEventListener("click", () => {
      const queue = Array.isArray(Player.state.queue) && Player.state.queue.length ? Player.state.queue : Player.albumQueue();
      const i = queue.findIndex((t) => t.title === Player.state.trackTitle && t.artist === Player.state.trackArtist);
      const next = queue[(i + 1) % queue.length];
      showToast(`Toliau: „${next.title}“ – ${next.artist}`);
    });
  });
}

/* ----------------------------- library filters + account menu ----------------------------- */

/* chips in the sidebar and on library.html: one pressed chip shows only that
   kind of row; pressing it again shows everything */
function initLibraryFilters() {
  document.querySelectorAll("[data-lib-filters]").forEach((group) => {
    const scope = group.closest("[data-lib-scope]");
    group.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-filter]");
      if (!chip) return;
      /* data-tabs (sidebar): one chip is always on; elsewhere pressing again shows all */
      const on = group.hasAttribute("data-tabs") || chip.getAttribute("aria-pressed") !== "true";
      group.querySelectorAll("[data-filter]").forEach((c) => c.setAttribute("aria-pressed", String(on && c === chip)));
      /* on the scope, not the rows, so rows re-rendered after a playlist change stay filtered */
      scope.dataset.show = on ? chip.dataset.filter : "";
    });
  });
}

/* <details> opens by itself; this only closes it on an outside click or Escape */
function initAccountMenu() {
  const menu = document.querySelector(".account-menu");
  if (!menu) return;
  document.addEventListener("click", (e) => { if (!menu.contains(e.target)) menu.open = false; });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary").focus(); }
  });
}

/* ----------------------------- vinyl sleeve cover art ----------------------------- */

/* click reads as "pulling the vinyl out of its sleeve": the disc slides the
   rest of the way out and fades, then navigation follows just late enough
   to see that motion start. Only applies to covers inside a real card link
   — the album/playlist page's own hero cover isn't a link to anything, so
   it just sits there poking out on hover; clicking it does nothing. */
function initVinylCovers() {
  document.querySelectorAll(".vinyl-cover").forEach((wrap) => {
    const disc = wrap.querySelector(".vinyl-disc");
    if (!disc) return;
    const link = wrap.closest("a[href]");
    if (!link) return;

    wrap.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      disc.classList.add("is-ejected");
      e.preventDefault();
      window.setTimeout(() => { window.location.href = link.href; }, reduceMotion ? 0 : 280);
    });
  });
}

/* ----------------------------- boot ----------------------------- */

/* each init stands alone — one throwing (e.g. a locked-down storage API) must not
   cancel the rest of the boot sequence */
function safeInit(fn) {
  try { fn(); } catch (e) { console.error("[pakartot]", fn.name || "init", e); }
}

document.addEventListener("DOMContentLoaded", () => {
  safeInit(markActiveNav);
  safeInit(initRoleSwitch);
  safeInit(initModals);
  safeInit(initPlayerToggles);
  safeInit(() => Player.init());
  safeInit(initExpandedPlayer);
  safeInit(initSearchPage);
  safeInit(() => TrackSelect.init());
  safeInit(initVinylCovers);
  safeInit(initLibraryFilters);
  safeInit(initAccountMenu);
});


/* ------------------------- "⋯" menu + multi-select ------------------------- */

/* Album, playlist and song pages. Desktop shows the header actions as buttons
   (plus "select several" on lists); a song's add-to-playlist and share live in
   its "⋯" menu. On mobile every header action (.desk-only) moves into "⋯"; the
   menu proxies those buttons, so their own handlers and gates run. Each track
   row has its own "⋯"; right-clicking a row or the song header opens the same
   song menu at the pointer. On phones the menu is a bottom sheet (Spotify-like)
   headed by the cover and title. Select mode puts a checkbox on every row and a
   bar at the bottom: add the picked tracks to playlists, download them (PRO), or
   remove them from your own playlist. Rows carry their own track data
   (data-track/-artist/-cover/-dur/-album/-index), so this works on any list. */
const MENU_ICON = {
  add: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10M4 12h10M4 18h6"/><path d="M18 14v6M15 17h6"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/></svg>',
  remove: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12h8"/></svg>',
};
const isPhone = () => matchMedia("(max-width: 767px)").matches;

const TrackSelect = {
  list: null,      // the .am-tracks being selected in
  playlist: null,  // own playlist id, when removing is allowed
  rows() { return this.list ? [...this.list.querySelectorAll(".track-row")] : []; },
  picked() { return this.rows().filter((r) => r.querySelector(".track-check")?.checked); },
  tracks() {
    return this.picked().map((r) => ({ title: r.dataset.track, artist: r.dataset.artist, cover: r.dataset.cover || "", dur: r.dataset.dur || "", album: r.dataset.album || "" }));
  },

  init() {
    document.addEventListener("click", (e) => {
      const more = e.target.closest(".js-more");
      if (more) { e.stopPropagation(); return this.toggleMenu(more); }
      const songMore = e.target.closest(".js-song-more");
      if (songMore && !this.list) {
        e.stopPropagation();
        if (document.querySelector(".more-menu")?._opener === songMore) return this.closeMenu();
        const d = songMore.closest("[data-track]").dataset;
        return this.openMenu(this.songItems(d), songMore, null, this.songHead(d));
      }
      const sel = e.target.closest(".js-select");
      if (sel) return this.start(document.querySelector(".am-tracks"), sel.dataset.playlist || null);
      if (!e.target.closest(".more-menu")) this.closeMenu();

      /* select mode: a click anywhere on a row toggles it, links and play buttons don't fire */
      const row = this.list && e.target.closest(".track-row");
      if (row && this.list.contains(row) && !e.target.closest(".track-check")) {
        e.preventDefault(); e.stopImmediatePropagation();
        const box = row.querySelector(".track-check");
        box.checked = !box.checked;
        return this.update();
      }
    }, true);
    document.addEventListener("contextmenu", (e) => {
      const song = e.target.closest(".track-row[data-track], .am-album-head[data-track]");
      if (!song || this.list) return;
      e.preventDefault();
      this.openMenu(this.songItems(song.dataset), song, { x: e.pageX, y: e.pageY }, this.songHead(song.dataset));
    });
    document.addEventListener("change", (e) => { if (e.target.classList.contains("track-check")) this.update(); });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (document.querySelector(".more-menu")) this.closeMenu(true);
      else if (this.list) this.stop();
    });
    /* a playlist re-render replaces the rows: leave select mode */
    document.addEventListener("playlists:change", () => { if (this.list && !document.body.contains(this.list.querySelector(".track-check"))) this.stop(); });
  },

  /* icon = SVG markup or an <svg> node */
  item(label, attrs = {}, onClick, icon) {
    const b = document.createElement("button");
    b.setAttribute("role", "menuitem");
    if (icon) b.append(typeof icon === "string" ? document.createRange().createContextualFragment(icon) : icon);
    const text = document.createElement("span");
    text.textContent = label;
    b.append(text);
    Object.assign(b.dataset, attrs);
    b.addEventListener("click", () => { this.closeMenu(); if (onClick) onClick(); });
    return b;
  },
  /* one song's menu (row "⋯", song header "⋯" or right-click): add, share and,
     in your own playlist, remove; download stays a visible button on desktop */
  songItems(d) {
    const items = [
      this.item("Pridėti į grojaraštį", { openModal: "modal-add-playlist", track: d.track, artist: d.artist || "", cover: d.cover || "", dur: d.dur || "", album: d.album || "" }, null, MENU_ICON.add),
      this.item("Dalintis", { share: "album", id: d.album || "", title: `${d.artist} – ${d.track}` }, null, MENU_ICON.share),
    ];
    if (d.playlist) {
      const rm = this.item("Pašalinti iš grojaraščio", { playlist: d.playlist, index: d.index }, null, MENU_ICON.remove);
      rm.classList.add("js-remove-track");
      items.push(rm);
    }
    return items;
  },
  songHead(d) { return { title: d.track, sub: d.artist, cover: d.cover }; },
  /* header "⋯": the song's own menu on the song page, plus on phones every desktop-only header action */
  toggleMenu(btn) {
    if (document.querySelector(".more-menu")) return this.closeMenu();
    const head = btn.closest(".am-album-head");
    const items = isPhone() ? [...head.querySelectorAll(".am-album-actions .desk-only")].map((src) => {
      const b = this.item(src.getAttribute("aria-label") || src.textContent.trim(), {}, () => src.click(), src.querySelector("svg")?.cloneNode(true));
      if (src.classList.contains("btn-download")) b.classList.add("btn-download"); // same PRO/desktop-only CSS
      return b;
    }) : [];
    if (head.dataset.track) items.unshift(...this.songItems(head.dataset));
    this.openMenu(items, btn, null, {
      title: head.querySelector(".am-album-title")?.textContent,
      sub: head.querySelector(".am-album-artist")?.textContent,
      cover: head.querySelector(".am-album-cover img")?.getAttribute("src"),
    });
  },
  /* at = page coordinates of a right-click; otherwise the menu drops below the
     opener. On phones it is a bottom sheet over a backdrop, headed by `head`. */
  openMenu(items, opener, at, head) {
    this.closeMenu();
    const sheet = isPhone();
    const menu = document.createElement("div");
    menu.className = "more-menu";
    menu.setAttribute("role", "menu");
    if (head && head.title) menu.setAttribute("aria-label", head.title);
    if (sheet && head && head.title) {
      const h = document.createElement("div");
      h.className = "more-menu-head";
      h.innerHTML = head.cover ? `<img alt="" src="">` : `<span class="more-menu-initial" aria-hidden="true"></span>`;
      if (head.cover) h.firstChild.src = head.cover; else h.firstChild.textContent = head.title.slice(0, 1).toUpperCase();
      const t = document.createElement("div");
      t.innerHTML = "<strong></strong><span></span>";
      t.firstChild.textContent = head.title;
      t.lastChild.textContent = head.sub || "";
      h.append(t);
      menu.append(h);
    }
    menu.append(...items);
    menu._opener = opener;
    if (sheet) {
      const backdrop = document.createElement("div");
      backdrop.className = "more-menu-backdrop";
      document.body.appendChild(backdrop);
      menu._backdrop = backdrop;
    }
    document.body.appendChild(menu);
    if (!sheet) {
      const r = opener.getBoundingClientRect();
      const x = at ? at.x : r.left + window.scrollX;
      const y = at ? at.y : r.bottom + window.scrollY + 6;
      menu.style.left = `${Math.max(12, Math.min(x, window.scrollX + window.innerWidth - menu.offsetWidth - 12))}px`;
      menu.style.top = `${Math.min(y, window.scrollY + window.innerHeight - menu.offsetHeight - 12)}px`;
    }
    if (opener.hasAttribute("aria-expanded")) opener.setAttribute("aria-expanded", "true");
    menu.querySelector("button")?.focus();
  },
  closeMenu(refocus) {
    const menu = document.querySelector(".more-menu");
    if (!menu) return;
    if (menu._opener.hasAttribute("aria-expanded")) menu._opener.setAttribute("aria-expanded", "false");
    if (refocus) menu._opener.focus();
    menu._backdrop?.remove();
    menu.remove();
  },

  start(list, playlist) {
    if (!list) return;
    this.list = list;
    this.playlist = playlist;
    list.classList.add("is-selecting");
    this.rows().forEach((r) => {
      const title = r.dataset.track;
      r.insertAdjacentHTML("afterbegin", `<input type="checkbox" class="track-check" aria-label="Pažymėti „${title}“">`);
    });
    let bar = document.getElementById("select-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "select-bar";
      bar.className = "select-bar";
      bar.setAttribute("role", "region");
      bar.setAttribute("aria-label", "Pažymėti kūriniai");
      document.body.appendChild(bar);
      bar.addEventListener("click", (e) => this.onBar(e));
    }
    const pro = getRole() === "pro";
    bar.innerHTML = `
      <span class="select-count" aria-live="polite"></span>
      <button class="btn btn-secondary btn-sm" data-bar="all">Pažymėti visus</button>
      <span class="select-actions">
        <button class="btn btn-white btn-sm" data-bar="add" data-open-modal="modal-add-playlist" data-selection="1" data-gate="save">Į grojaraštį</button>
        ${pro ? `<button class="btn btn-white btn-sm btn-download" data-bar="download">Atsisiųsti</button>` : ""}
        ${playlist ? `<button class="btn btn-white btn-sm select-remove" data-bar="remove">Pašalinti</button>` : ""}
      </span>
      <button class="btn-icon btn-sm" data-bar="done" aria-label="Baigti žymėjimą" title="Baigti"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`;
    bar.hidden = false;
    document.body.classList.add("has-select-bar");
    this.update();
  },
  stop() {
    if (!this.list) return;
    this.list.classList.remove("is-selecting");
    this.list.querySelectorAll(".track-check").forEach((c) => c.remove());
    this.list = null;
    const bar = document.getElementById("select-bar");
    if (bar) bar.hidden = true;
    document.body.classList.remove("has-select-bar");
  },
  update() {
    const n = this.picked().length;
    const bar = document.getElementById("select-bar");
    bar.querySelector(".select-count").textContent = n ? `Pažymėta: ${ltCount(n)}` : "Pažymėkite kūrinius";
    bar.querySelectorAll(".select-actions button").forEach((b) => { b.disabled = !n; });
    const all = bar.querySelector('[data-bar="all"]');
    all.textContent = n === this.rows().length ? "Nuimti visus" : "Pažymėti visus";
    this.rows().forEach((r) => r.classList.toggle("is-picked", r.querySelector(".track-check").checked));
  },
  onBar(e) {
    const b = e.target.closest("[data-bar]");
    if (!b || b.disabled) return;
    const act = b.dataset.bar;
    if (act === "done") return this.stop();
    if (act === "all") {
      const on = this.picked().length !== this.rows().length;
      this.rows().forEach((r) => { r.querySelector(".track-check").checked = on; });
      return this.update();
    }
    if (act === "download") {
      showToast(`Atsisiunčiama ${ltCount(this.picked().length)} originaliu formatu (ZIP)…`);
      return this.stop();
    }
    if (act === "remove") {
      const idx = this.picked().map((r) => Number(r.dataset.index));
      const pl = this.playlist;
      this.stop();
      UserPlaylists.removeTracks(pl, idx);
      return showToast(`Pašalinta ${ltCount(idx.length)} iš grojaraščio`);
    }
    /* "add" opens the shared add-to-playlist dialog through its data-open-modal */
  },
};
