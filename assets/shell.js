/* Pakartot.lt — shared page chrome.

   One copy of the parts every page repeats: header, prototype role switch,
   footer, player (live region, mini bar, its tab, full-screen sheet), mobile
   tab bar and paywall. A page marks where each part goes with
   <div data-shell="name"></div>; this script swaps each marker for the real
   markup, in place, so document and Tab order stay exactly where they were.

   Why a script and not server includes: the prototype opens straight from
   disk (file://), where browsers block fetching partial HTML files. Load it
   with a plain <script> right before app.js; it runs synchronously, so every
   part exists before app.js wires up roles, nav, modals and the player.

   Parts: topbar (top bar + "Mano biblioteka" sidebar) · topbar-minimal
          (logo only, auth pages) · role-switch · footer · player · tabbar · paywall (the sign-in/subscribe/PRO gate) */

const pkCover = (id) => ((typeof PK_DATA !== "undefined" && PK_DATA.albums.find((a) => a.id === id)) || {}).cover || "";

/* The signed-in user's library: own + saved playlists and listening history.
   Lives here (not in a page) because the sidebar on every page and
   library.html both list it. Global on purpose: library.html reads it. */
/* The member's own playlists, kept in localStorage so a playlist created or
   filled during the demo survives page changes. First visit gets two
   playlists filled with real catalogue tracks (PK_DATA, pakartot-data.js). */
const USER_PL_KEY = "pakartot_playlists";
const ltCount = (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? "kūrinys" : n % 10 >= 2 && (n % 100 < 10 || n % 100 >= 20) ? "kūriniai" : "kūrinių"}`;
const UserPlaylists = {
  all() {
    try { const v = JSON.parse(localStorage.getItem(USER_PL_KEY)); if (Array.isArray(v)) return v; } catch (e) { /* corrupt: reseed */ }
    return this.seed();
  },
  seed() {
    const firstTracks = (artistId, n) => (typeof PK_DATA === "undefined" ? [] : PK_DATA.albums)
      .filter((a) => a.artistId === artistId && a.tracks.length)
      .map((a) => ({ title: a.tracks[0].title, artist: a.artist, cover: a.cover, dur: a.tracks[0].dur || "", album: a.id }))
      .slice(0, n);
    return [
      { id: "u-mano", title: "Mano grojaraštis", tracks: [...firstTracks("baltasis-kiras", 4), ...firstTracks("gjan", 3)] },
      { id: "u-vakaro", title: "Vakaro nuotaika", tracks: [...firstTracks("menulio-faze", 3), ...firstTracks("pale-trust", 3)] },
    ];
  },
  save(list) {
    localStorage.setItem(USER_PL_KEY, JSON.stringify(list));
    document.dispatchEvent(new CustomEvent("playlists:change"));
  },
  get(id) { return this.all().find((p) => p.id === id); },
  create(title) {
    const list = this.all();
    const pl = { id: `u-${Date.now().toString(36)}`, title, tracks: [] };
    list.unshift(pl);
    this.save(list);
    return pl;
  },
  /* returns how many tracks were new (duplicates are skipped, as on Spotify) */
  add(id, tracks) {
    const list = this.all();
    const pl = list.find((p) => p.id === id);
    if (!pl) return 0;
    const before = pl.tracks.length;
    tracks.forEach((t) => { if (!pl.tracks.some((x) => x.title === t.title && x.artist === t.artist)) pl.tracks.push(t); });
    this.save(list);
    return pl.tracks.length - before;
  },
  removeTrack(id, index) {
    const list = this.all();
    const pl = list.find((p) => p.id === id);
    if (pl) { pl.tracks.splice(index, 1); this.save(list); }
  },
  removeTracks(id, indexes) {
    const list = this.all();
    const pl = list.find((p) => p.id === id);
    if (pl) { pl.tracks = pl.tracks.filter((_, i) => !indexes.includes(i)); this.save(list); }
  },
  remove(id) { this.save(this.all().filter((p) => p.id !== id)); },
};

/* Playlists the member follows (AGATA and other people's), stored with title
   and cover because the sidebar renders before app.js loads CATALOG. */
const FOLLOW_KEY = "pakartot_followed";
const Followed = {
  all() {
    try { const v = JSON.parse(localStorage.getItem(FOLLOW_KEY)); if (Array.isArray(v)) return v; } catch (e) { /* corrupt: reseed */ }
    return [
      { id: "cukrus-ausims", title: "Cukrus ausims", cover: "assets/covers/pl-cukrus-ausims.jpg" },
      { id: "vytautas-kernagis-75", title: "Vytautas Kernagis. 75 metų šviesa", cover: "assets/covers/pl-kernagis.jpg" },
    ];
  },
  has(id) { return this.all().some((p) => p.id === id); },
  /* returns true when now followed */
  toggle(pl) {
    const list = this.all();
    const on = !list.some((p) => p.id === pl.id);
    localStorage.setItem(FOLLOW_KEY, JSON.stringify(on ? [{ id: pl.id, title: pl.title, cover: pl.cover }, ...list] : list.filter((p) => p.id !== pl.id)));
    document.dispatchEvent(new CustomEvent("playlists:change"));
    return on;
  },
};

/* The signed-in user's library: own + saved playlists and listening history.
   Global on purpose: the sidebar on every page and library.html list it. */
const LIBRARY = {
  get own() {
    return UserPlaylists.all().map((p) => ({
      id: p.id, title: p.title, sub: `Grojaraštis · ${ltCount(p.tracks.length)}`,
      initial: p.title.slice(0, 1).toUpperCase(), cover: p.tracks[0] && p.tracks[0].cover, href: `playlist.html?id=${p.id}`,
    }));
  },
  get followed() {
    return Followed.all().map((p) => ({
      id: p.id, title: p.title, sub: "Grojaraštis · AGATA", initial: p.title.slice(0, 1).toUpperCase(), cover: p.cover, href: `playlist.html?id=${p.id}`,
    }));
  },
  get playlists() { return [...this.own, ...this.followed]; },
  recent: [
    { title: "Ji - Angelo", sub: "GJan · prieš 12 min.", cover: "assets/covers/al-gjan.jpg", href: "album.html?id=ji-angelo" },
    { title: "Vilniau", sub: "Baltasis Kiras · šiandien, 08:14", cover: pkCover("vilniau-singlas"), href: "album.html?id=vilniau-singlas" },
    { title: "Vėjas Lange", sub: "AIRIJA · vakar, 22:40", cover: "assets/covers/pl-saule-visu-garsu.jpg", href: "playlist.html?id=saule-visu-garsu" },
    { title: "Gilyn", sub: "Emilija Raišutytė · vakar, 21:58", cover: pkCover("gilyn4"), href: "album.html?id=gilyn4" },
  ],
};

function libraryArt(item) {
  return item.cover
    ? `<span class="cover cover-xs"><img src="${item.cover}" alt="" loading="lazy"></span>`
    : `<span class="cover cover-xs"><span class="spotlight-cover"><span class="spotlight-initial">${item.initial}</span></span></span>`;
}

/* rows for the sidebar list; history only exists for roles that can listen */
function libraryItems() {
  const row = (item, kind, roles) => `
        <li data-kind="${kind}"${roles ? ` data-roles="${roles}"` : ""}>
          <a class="library-item" href="${item.href}">${libraryArt(item)}
            <span class="library-item-text"><span class="library-item-title">${item.title}</span><span class="library-item-sub">${item.sub}</span></span>
          </a>
        </li>`;
  /* collapsible groups; which ones are closed survives re-renders and page changes */
  let closed = [];
  try { closed = JSON.parse(localStorage.getItem("pakartot_lib_closed")) || []; } catch (e) { /* default: all open */ }
  const group = (key, title, kind, rows, empty, roles) => `
        <li class="lib-group" data-kind="${kind}"${roles ? ` data-roles="${roles}"` : ""}>
          <details data-group="${key}"${closed.includes(key) ? "" : " open"}>
            <summary class="lib-group-head"><span>${title}</span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></summary>
            <ul class="lib-group-list">${rows.join("") || `<li class="library-empty">${empty}</li>`}</ul>
          </details>
        </li>`;
  return group("own", "Mano grojaraščiai", "playlist", LIBRARY.own.map((p) => row(p, "playlist")), "Sukurkite pirmą grojaraštį mygtuku +.")
    + group("followed", "Stebimi grojaraščiai", "playlist", LIBRARY.followed.map((p) => row(p, "playlist")), "Atidarykite grojaraštį ir spauskite „Stebėti“.")
    + LIBRARY.recent.map((t) => row(t, "recent", "klausytojas pro")).join("")
    + `<li data-kind="recent" data-roles="registruotas" class="library-empty">Klausymo istorija atsiras, kai įsigysite prenumeratą.</li>`;
}

(function () {
  const LOGO = `<span class="brand-mark"><svg viewBox="11 -1 56 50" aria-hidden="true" fill="#696EFF"><path d="M63.1,0.3c-1.3,0-2.4,1.1-2.4,2.4v15.8c0,1.6-1.1,2.9-2.4,2.9c-1.2,0-2.3-1.1-2.4-2.6v-8.3c0-1.3-1.1-2.4-2.4-2.4c-1.3,0-2.4,1.1-2.4,2.4v17.1c0,1.6-1.1,2.9-2.4,2.9c-1.3,0-2.3-1.2-2.4-2.6v-8.9c0-1.3-1.1-2.4-2.4-2.4h0c-1.3,0-2.4,1.1-2.4,2.4v26c0,1.3,1.1,2.4,2.4,2.4h0c1.3,0,2.4-1.1,2.4-2.4v-7.5c0.1-1.5,1.2-2.6,2.4-2.6c1.3,0,2.4,1.3,2.4,3v2c0,1.3,1.1,2.4,2.4,2.4c1.3,0,2.4-1.1,2.4-2.4V28.3c0.2-1.5,1.2-2.6,2.4-2.6c1.3,0,2.4,1.3,2.4,3v16.3c0,1.3,1.1,2.4,2.4,2.4c1.3,0,2.4-1.1,2.4-2.4V2.7C65.5,1.4,64.4,0.3,63.1,0.3z"/><path d="M34,34.9c-1.3,0-2.4,1.1-2.4,2.4v7.6c0,1.3,1.1,2.4,2.4,2.4c1.3,0,2.4-1.1,2.4-2.4v-7.6C36.4,36,35.3,34.9,34,34.9z"/><path d="M34,24.7c-1.3,0-2.4,1.1-2.4,2.4v2.6c0,1.3,1.1,2.4,2.4,2.4c1.3,0,2.4-1.1,2.4-2.4v-2.6C36.4,25.8,35.3,24.7,34,24.7z"/><path d="M24.3,34.9L24.3,34.9c-1.3,0-2.4,1.1-2.4,2.4v7.6c0,1.3,1.1,2.4,2.4,2.4h0c1.3,0,2.4-1.1,2.4-2.4v-7.6C26.7,36,25.6,34.9,24.3,34.9z"/><circle cx="14.6" cy="44.9" r="2.4"/></svg></span>`;

  const svg = (body, fill) => `<svg aria-hidden="true" viewBox="0 0 24 24" ${fill ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'}>${body}</svg>`;
  const ICONS = {
    home: svg('<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9a1 1 0 0 0 1 1h3v-6h6v6h3a1 1 0 0 0 1-1v-9"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    library: svg('<path d="M4 4v16"/><path d="M9 4v16"/><path d="m14 4.5 5.5 15"/>'),
    user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-3.8 5-6 8-6s6.4 2.2 8 6"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    close: svg('<path d="m6 6 12 12M18 6 6 18"/>'),
  };

  const brandLink = `<a href="home.html" class="brand" aria-label="Pakartot.lt – pradžia">
      ${LOGO}
      <span class="brand-word">PAKARTOT</span>
    </a>`;

  const PARTS = {
    /* Spotify-style chrome: one top bar (search centred over the content panel,
       account on the right) and a "Mano biblioteka" sidebar. Both are shown to every role:
       visitors browse the whole catalogue, only listening/saving/downloading asks
       them to sign in (see openGate in app.js). */
    topbar: `
    <header class="topbar">
      <div class="topbar-left">
        ${brandLink}
      </div>
      <div class="topbar-center">
        <form class="topbar-search" action="search.html" role="search">
          <a class="topbar-search-icon" href="search.html" aria-label="Naršyti kategorijas" title="Naršyti kategorijas">${ICONS.search}</a>
          <input id="search-input" name="q" type="search" autocomplete="off" placeholder="Ką norite išgirsti?" aria-label="Ieškoti atlikėjų, albumų, grojaraščių ir dainų">
        </form>
      </div>
      <div class="topbar-actions">
        <a class="topbar-link" data-roles="lankytojas" href="register.html">Registruotis</a>
        <a class="btn btn-white btn-sm" data-roles="lankytojas" href="login.html">Prisijungti</a>
        <a class="btn btn-white btn-sm topbar-upgrade" data-roles="registruotas" href="subscription.html">Įsigyti prenumeratą</a>
        <span class="badge badge-pro" data-roles="pro" title="Galite atsisiųsti originalius failus">PRO</span>
        <details class="account-menu" data-roles-hide="lankytojas">
          <summary class="avatar avatar-grad-1" aria-label="Paskyros meniu" title="Kristina V.">K</summary>
          <div class="account-menu-list">
            <a href="profile.html">Profilis</a>
            <a href="library.html">Mano biblioteka</a>
            <a href="subscription.html" data-roles-hide="pro">Prenumerata</a>
            <hr>
            <a href="login.html">Atsijungti</a>
          </div>
        </details>
      </div>
    </header>
    <aside class="sidebar" aria-label="Mano biblioteka" data-lib-scope data-show="playlist">
      <div class="library-head">
        <a class="library-title" href="library.html" data-nav-page="library">${ICONS.library}<span>Mano biblioteka</span></a>
        <button class="btn-round js-new-playlist" data-gate="save" aria-label="Sukurti grojaraštį" title="Sukurti grojaraštį">${ICONS.plus}</button>
      </div>
      <div class="chip-row" data-lib-filters data-tabs data-roles-hide="lankytojas" role="group" aria-label="Rodyti">
        <button class="chip" data-filter="playlist" aria-pressed="true">Grojaraščiai</button>
        <button class="chip" data-filter="recent" aria-pressed="false">Neseniai klausyta</button>
      </div>
      <div class="library-cta" data-roles="lankytojas">
        <p class="library-cta-title">Susikurkite pirmą grojaraštį</p>
        <p>Prisijunkite ir kaupkite mėgstamus kūrinius vienoje vietoje.</p>
        <a class="btn btn-white btn-sm" href="login.html">Prisijungti</a>
      </div>
      <ul class="library-list" data-roles-hide="lankytojas">
        ${libraryItems(true)}
      </ul>
    </aside>`,

    "topbar-minimal": `
    <header class="topbar topbar-minimal">
      ${brandLink}
    </header>`,

    /* prototype aid, not product UI: previews what each user group sees.
       The note travels with it, so no page shows the switch unexplained. */
    "role-switch": `
    <div class="role-switch-wrap" role="group" aria-label="Prototipas: rodyti kaip">
      <div class="proto-note">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="0.6" fill="currentColor" stroke="none"/></svg>
        <div>Darbinis prototipas: perjunkite rolę, kad peržiūrėtumėte, ką mato kiekviena vartotojų grupė. Jungiklis nėra galutinės sąsajos dalis.</div>
      </div>
      <div class="role-switch" data-role-switch>
        <button data-role="lankytojas">Lankytojas</button>
        <button data-role="registruotas">Registruotas</button>
        <button data-role="klausytojas">Klausytojas</button>
        <button data-role="pro">Klausytojas PRO</button>
      </div>
    </div>`,

    footer: `
    <footer class="site-footer">
      <div class="footer-links">
        <a href="#">Privatumo politika</a>
        <a href="#">Naudojimo taisyklės</a>
        <a href="mailto:pagalba@pakartot.lt">pagalba@pakartot.lt</a>
      </div>
      <div class="footer-meta">© 2026 Pakartot.lt · Administruoja AGATA, Lietuvos gretutinių teisių asociacija</div>
    </footer>
    <!-- 2026-12-17: an always-visible "report an error" bubble; sends the page
         link and a comment to AGATA (simplest version, to be improved later) -->
    <button type="button" class="report-fab js-report-error" aria-haspopup="dialog">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V4h12l-1.5 4L16 12H4"/></svg>
      <span>Praneškite apie klaidą</span>
    </button>
    <div class="modal-overlay" id="modal-report" inert aria-hidden="true">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="report-title">
        <div class="modal-head">
          <h2 class="modal-title" id="report-title">Praneškite apie klaidą</h2>
          <button class="btn-icon btn-sm" type="button" data-close-modal aria-label="Uždaryti">${ICONS.close}</button>
        </div>
        <form class="modal-body" id="report-form" novalidate>
          <p class="field-hint">Neteisinga kūrinių tvarka, pavadinimas, trūkstamas kūrinys ar kita klaida – parašykite, ir AGATA patikrins.</p>
          <div class="field">
            <label for="report-page">Puslapis</label>
            <input class="input" id="report-page" readonly>
          </div>
          <div class="field">
            <label for="report-text">Kas negerai?</label>
            <textarea class="input" id="report-text" rows="4" maxlength="2000" aria-describedby="report-err" style="height:auto;padding-top:10px"></textarea>
            <p class="field-error" id="report-err" hidden>Parašykite, ką pastebėjote.</p>
          </div>
          <div class="modal-actions">
            <button type="submit" class="btn btn-primary btn-block">Siųsti</button>
            <button type="button" class="btn btn-secondary btn-block" data-close-modal>Atšaukti</button>
          </div>
        </form>
      </div>
    </div>`,

    player: `
    <a class="guest-banner" data-roles="lankytojas" href="register.html">
      <span class="guest-banner-text">
        <strong>Pakartot.lt tik 4,99 € metams</strong>
        <span>Net mažiausia investicija atsiperka.<br>Prisidėk prie lietuviškos muzikos augimo</span>
      </span>
      <span class="btn btn-white btn-sm">Registruotis</span>
    </a>
    <div id="player-live-region" class="sr-only" aria-live="polite"></div>
    <!-- Apple Music-style floating bar. Appears only once something plays
         (so never for roles that can't listen); can be tucked away to a small
         cover button in the corner. Player.render drives both. -->
    <div class="player-bar" role="region" aria-label="Grotuvas">
      <div class="player-inner">
        <div class="player-controls">
          <button class="player-btn js-shuffle" aria-pressed="false" aria-label="Maišyti" title="Maišyti">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h3.5c2 0 3.2 1 4.3 2.7l2.4 4.6C14.3 16 15.5 17 17.5 17H21"/><path d="M3 17h3.5c1.4 0 2.4-.5 3.2-1.4"/><path d="M14.3 8.4c.8-.9 1.8-1.4 3.2-1.4H21"/><path d="m18 4 3 3-3 3M18 14l3 3-3 3"/></svg>
          </button>
          <button class="player-btn js-player-prev" aria-label="Ankstesnis kūrinys" title="Ankstesnis">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.5 6.2v11.6a.8.8 0 0 1-1.25.66L2.6 12.66a.8.8 0 0 1 0-1.32l7.65-5.8a.8.8 0 0 1 1.25.66Z"/><path d="M21.5 6.2v11.6a.8.8 0 0 1-1.25.66l-7.65-5.8a.8.8 0 0 1 0-1.32l7.65-5.8a.8.8 0 0 1 1.25.66Z"/></svg>
          </button>
          <button class="player-btn player-btn-play js-play-pause" aria-label="Groti">
            <svg class="js-play-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5.5v13a1 1 0 0 0 1.52.85l10.5-6.5a1 1 0 0 0 0-1.7l-10.5-6.5A1 1 0 0 0 7 5.5Z"/></svg>
            <svg class="js-pause-icon" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
          </button>
          <button class="player-btn js-player-next" aria-label="Kitas kūrinys" title="Kitas">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.5 6.2v11.6a.8.8 0 0 0 1.25.66l7.65-5.8a.8.8 0 0 0 0-1.32l-7.65-5.8a.8.8 0 0 0-1.25.66Z"/><path d="M2.5 6.2v11.6a.8.8 0 0 0 1.25.66l7.65-5.8a.8.8 0 0 0 0-1.32l-7.65-5.8a.8.8 0 0 0-1.25.66Z"/></svg>
          </button>
          <button class="player-btn js-repeat" aria-pressed="false" aria-label="Kartoti" title="Kartoti">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="m7 22-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>
          </button>
        </div>
        <div class="player-lcd">
          <div class="player-track">
            <a href="album.html?id=ji-angelo" class="cover" aria-label="Eiti į albumą"><img src="assets/covers/al-gjan.jpg" alt="" width="44" height="44"></a>
            <div class="player-meta">
              <div class="player-title">Ji - Angelo</div>
              <div class="player-artist">GJan</div>
            </div>
          </div>
          <input type="range" class="player-seek" min="0" max="100" step="0.1" value="24" aria-label="Kūrinio eiga">
        </div>
        <div class="player-extra">
          <button class="player-btn js-queue" aria-label="Kas groja toliau" title="Kas groja toliau">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1" fill="currentColor"/><circle cx="3.5" cy="12" r="1" fill="currentColor"/><circle cx="3.5" cy="18" r="1" fill="currentColor"/></svg>
          </button>
          <svg class="player-volume-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6"/><path d="M19 6.5a7.5 7.5 0 0 1 0 11"/></svg>
          <input type="range" class="volume-seek" min="0" max="100" value="70" aria-label="Garsumas">
        </div>
        <button class="player-hide js-player-hide" aria-label="Slėpti grotuvą" title="Slėpti grotuvą">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
        </button>
      </div>
    </div>
    <button class="player-restore js-player-restore" hidden aria-label="Rodyti grotuvą">
      <img src="assets/covers/al-gjan.jpg" alt="" width="28" height="28">
      <span class="player-restore-eq" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="player-restore-title js-restore-title">Ji - Angelo</span>
      <svg class="player-restore-chevron" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>
    </button>
    <div class="player-expanded" id="player-expanded" inert aria-hidden="true" role="dialog" aria-modal="true" aria-label="Dabar grojama">
      <div class="player-expanded-bg"><img class="js-expanded-bg-img" src="assets/covers/al-gjan.jpg" alt=""></div>
      <div class="player-expanded-sheet">
        <div class="player-expanded-handle" aria-hidden="true"><span class="handle-bar"></span></div>
        <div class="player-expanded-topbar">
          <button class="btn-icon js-player-collapse" aria-label="Sumažinti grotuvą">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </button>
          <div class="player-expanded-kicker">Dabar grojama</div>
          <button class="btn-icon" aria-label="Dalintis">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/></svg>
          </button>
        </div>
        <div class="player-expanded-art">
          <img class="js-expanded-cover" src="assets/covers/al-gjan.jpg" alt="" width="360" height="360">
        </div>
        <div class="player-expanded-meta">
          <div class="player-expanded-info">
            <div class="player-expanded-title js-expanded-title">Ji - Angelo</div>
            <a href="artist.html" class="player-expanded-artist js-expanded-artist">GJan</a>
          </div>
        </div>
        <div class="player-expanded-scrub">
          <span class="player-expanded-time js-time-elapsed">1:02</span>
          <input type="range" class="player-seek-lg" min="0" max="100" step="0.1" value="24" aria-label="Kūrinio eiga">
          <span class="player-expanded-time js-time-remaining">3:33</span>
        </div>
        <div class="player-expanded-transport">
          <button class="btn-icon js-player-prev" aria-label="Ankstesnis kūrinys">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 5.5v13a1 1 0 0 1-1.5.86L7 13.9a1 1 0 0 1 0-1.8l9.5-6.46A1 1 0 0 1 18 5.5Z"/><rect x="4.8" y="5" width="2.2" height="14" rx="1"/></svg>
          </button>
          <button class="player-expanded-play js-play-pause" aria-label="Groti">
            <svg class="js-play-icon" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5.5v13a1 1 0 0 0 1.52.85l10.5-6.5a1 1 0 0 0 0-1.7l-10.5-6.5A1 1 0 0 0 7 5.5Z"/></svg>
            <svg class="js-pause-icon" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
          </button>
          <button class="btn-icon js-player-next" aria-label="Kitas kūrinys">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5.5v13a1 1 0 0 0 1.5.86L17 13.9a1 1 0 0 0 0-1.8L7.5 4.64A1 1 0 0 0 6 5.5Z"/><rect x="17" y="5" width="2.2" height="14" rx="1"/></svg>
          </button>
        </div>
        <div class="player-expanded-footer">
          <div class="player-expanded-footnote">
            Groja fone ir užrakinimo ekrane
          </div>
        </div>
      </div>
    </div>`,

    tabbar: `
    <nav class="tabbar" aria-label="Mobilioji navigacija">
      <a class="tabbar-item" data-nav-page="home" href="home.html">${ICONS.home}Pradžia</a>
      <a class="tabbar-item" data-nav-page="search" href="search.html">${ICONS.search}Paieška</a>
      <a class="tabbar-item" data-nav-page="library" href="library.html">${ICONS.library}Biblioteka</a>
      <a class="tabbar-item" data-nav-page="profile" href="profile.html" data-roles-hide="lankytojas">${ICONS.user}Profilis</a>
      <a class="tabbar-item" href="login.html" data-roles="lankytojas">${ICONS.user}Prisijungti</a>
    </nav>`,

    /* one dialog for every locked action (listen / save / download), filled in
       by openGate() in app.js; it shows the action group that fits the role */
    paywall: `
    <div class="modal-overlay" id="modal-paywall" inert aria-hidden="true">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="paywall-title" aria-describedby="paywall-body">
        <div class="modal-head">
          <h2 class="modal-title" id="paywall-title">Reikia prenumeratos</h2>
          <button class="btn-icon btn-sm" data-close-modal aria-label="Uždaryti">${ICONS.close}</button>
        </div>
        <div class="modal-body" id="paywall-body"></div>
        <div class="modal-actions" data-gate-actions="signin">
          <a href="login.html" class="btn btn-primary btn-block">Prisijungti</a>
          <a href="register.html" class="btn btn-secondary btn-block">Registruotis</a>
        </div>
        <div class="modal-actions" data-gate-actions="subscribe">
          <a href="subscription.html" class="btn btn-primary btn-block" data-subscribe-link="">Įsigyti prenumeratą — 4,99 € / metams</a>
          <a href="subscription.html#kuponas" class="btn btn-secondary btn-block" data-subscribe-link="#kuponas">Įvesti kuponą</a>
        </div>
        <div class="modal-actions" data-gate-actions="info">
          <button class="btn btn-secondary btn-block" data-close-modal>Supratau</button>
        </div>
      </div>
    </div>
    <div class="modal-overlay" id="modal-add-playlist" inert aria-hidden="true">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="add-pl-title">
        <div class="modal-head">
          <h2 class="modal-title" id="add-pl-title">Pridėti į grojaraštį</h2>
          <button class="btn-icon btn-sm" data-close-modal aria-label="Uždaryti">${ICONS.close}</button>
        </div>
        <p class="modal-body" id="add-pl-what"></p>
        <div class="pl-picker" id="add-pl-list"></div>
        <div class="modal-actions">
          <button class="btn btn-primary btn-block js-confirm-pick" disabled>Pridėti</button>
          <button class="btn btn-secondary btn-block js-new-playlist">+ Naujas grojaraštis</button>
        </div>
      </div>
    </div>

    <div class="modal-overlay" id="modal-add-tracks" inert aria-hidden="true">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="add-tr-title">
        <div class="modal-head">
          <h2 class="modal-title" id="add-tr-title">Pridėti įrašų</h2>
          <button class="btn-icon btn-sm" data-close-modal aria-label="Uždaryti">${ICONS.close}</button>
        </div>
        <p class="modal-body">Suraskite įrašą ir pridėkite jį į grojaraštį.</p>
        <input class="input" id="add-tr-q" type="search" autocomplete="off" placeholder="Ieškokite pagal pavadinimą ar atlikėją" aria-label="Ieškoti įrašų">
        <div class="pl-picker" id="add-tr-list" aria-live="polite"></div>
        <div class="modal-actions">
          <button class="btn btn-primary btn-block" data-close-modal>Baigta</button>
        </div>
      </div>
    </div>

    <div class="modal-overlay" id="modal-new-playlist" inert aria-hidden="true">
      <form class="modal" id="new-pl-form" role="dialog" aria-modal="true" aria-labelledby="new-pl-title">
        <div class="modal-head">
          <h2 class="modal-title" id="new-pl-title">Naujas grojaraštis</h2>
          <button type="button" class="btn-icon btn-sm" data-close-modal aria-label="Uždaryti">${ICONS.close}</button>
        </div>
        <div class="field">
          <label for="new-pl-name">Pavadinimas</label>
          <input class="input" id="new-pl-name" required maxlength="60" autocomplete="off">
        </div>
        <p class="modal-body" id="new-pl-note" hidden></p>
        <div class="modal-actions">
          <button type="submit" class="btn btn-primary btn-block">Sukurti</button>
          <button type="button" class="btn btn-secondary btn-block" data-close-modal>Atšaukti</button>
        </div>
      </form>
    </div>

    <div class="modal-overlay" id="modal-share" inert aria-hidden="true">
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="share-title">
        <div class="modal-head">
          <h2 class="modal-title" id="share-title">Dalintis</h2>
          <button class="btn-icon btn-sm" data-close-modal aria-label="Uždaryti">${ICONS.close}</button>
        </div>
        <p class="modal-body" id="share-what"></p>
        <div class="share-link">
          <input class="input" id="share-url" readonly aria-label="Nuoroda">
          <button class="btn btn-primary js-copy-share">Kopijuoti</button>
        </div>
        <div class="share-targets">
          <a class="btn btn-secondary" id="share-fb" target="_blank" rel="noopener">Facebook</a>
          <a class="btn btn-secondary" id="share-mail">El. paštu</a>
        </div>
      </div>
    </div>

    <div class="modal-overlay" id="modal-delete-playlist" inert aria-hidden="true">
      <div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="del-pl-title" aria-describedby="del-pl-body">
        <div class="modal-head">
          <h2 class="modal-title" id="del-pl-title">Ištrinti grojaraštį?</h2>
          <button class="btn-icon btn-sm" data-close-modal aria-label="Uždaryti">${ICONS.close}</button>
        </div>
        <p class="modal-body" id="del-pl-body"></p>
        <div class="modal-actions">
          <button class="btn btn-primary btn-block js-confirm-delete">Ištrinti</button>
          <button class="btn btn-secondary btn-block" data-close-modal>Atšaukti</button>
        </div>
      </div>
    </div>`,
  };

  document.querySelectorAll("[data-shell]").forEach((marker) => {
    const html = PARTS[marker.dataset.shell];
    if (html === undefined) {
      console.error("[pakartot] unknown shell part:", marker.dataset.shell);
      return;
    }
    marker.replaceWith(document.createRange().createContextualFragment(html.trim()));
  });
})();
