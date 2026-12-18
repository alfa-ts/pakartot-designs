/* Pakartot.lt administravimas — shared chrome and helpers.

   Like the public prototype's shell.js: a page marks where the rail goes
   with <div data-shell="sidebar"></div> and this script swaps it for the
   real markup, so every page opens straight from disk (file://).

   Load order on every page: admin-data.js → admin-shell.js → page script.

   Exposes window.Admin with:
     icon(name)                       inline SVG
     esc(str)                         HTML-escape
     date(iso) / dateTime(iso)        2026-12-08 / 2026-12-08 09:12
     money(n)                         4,99 €
     plural(n, [one, few, many])      Lithuanian plural
     roleBadge(role) subBadge(user) paymentBadge(status) couponBadge(status)
     avatar(user, size)               initials disc in a brand swatch
     playlistCover(p, size)           cover image or typographic cover
     openModal(id) / closeModal(id)   for static <div class="modal-overlay" id=…>;
                                      the page behind is inert and Tab stays inside
     confirmAction(opts)              built-in dialog: optional reason, type-to-confirm
     refundDialog(payment, user, cb)  "mark refunded" with an explicit keep/end access choice
     toast(message, {audit, href})    bottom toast; audit:true adds a link to the audit log
     param(name) / setParams(obj)     read / write URL query parameters (filters survive reload)
     sortable(table, state, onChange) clickable <th data-sort> headers with aria-sort
     sortList(list, state, getters)   sort rows by the active header
    dragHandle() / dragRows(tbody, onMove)
                                     mouse drag-to-reorder for <tr draggable="true" data-row="i">;
                                     onMove(from, to) updates the page's array and re-renders
     pager(el, {pages, label})        page buttons + jump-to-page field above 10 pages

   Dialog wording: the dismiss button is always "Grįžti". "Atšaukti" is not
   used anywhere as a button, so it can never be mistaken for a domain verb
   (coupons are "panaikinti", auto-renewal is "išjungti"). */

(function () {
  const ICONS = {
    overview: '<path d="M4 13h6V4H4zM14 20h6v-9h-6zM14 4v4h6V4zM4 20h6v-3H4z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M21.5 20a6.5 6.5 0 0 0-4-6"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
    ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M13 6v2M13 11v2M13 16v2"/>',
    playlist: '<path d="M3 6h12M3 11h12M3 16h7"/><circle cx="17.5" cy="17" r="2.5"/><path d="M20 17V7l-2.5 1"/>',
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9a1 1 0 0 0 1 1h3v-6h6v6h3a1 1 0 0 0 1-1v-9"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    download: '<path d="M12 4v11M7 10.5l5 5 5-5M4 20h16"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    logout: '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l4-4-4-4M14 12H4"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    upload: '<path d="M12 20V9M7 13.5l5-5 5 5M4 4h16"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    up: '<path d="m6 15 6-6 6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    grip: '<circle cx="9" cy="6" r=".9"/><circle cx="15" cy="6" r=".9"/><circle cx="9" cy="12" r=".9"/><circle cx="15" cy="12" r=".9"/><circle cx="9" cy="18" r=".9"/><circle cx="15" cy="18" r=".9"/>',
    left: '<path d="m15 6-6 6 6 6"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12M9 7V4h6v3"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M15 8l2 2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="0.6" fill="currentColor" stroke="none"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4"/><circle cx="12" cy="17" r="0.6" fill="currentColor" stroke="none"/>',
    file: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 4.4-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a1 1 0 0 1 1-1h10"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    sort: '<path d="m8 9 4-4 4 4M8 15l4 4 4-4"/>',
  };

  function icon(name, cls) {
    return `<svg ${cls ? `class="${cls}"` : ""} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;
  }

  const LOGO = `<span class="brand-mark"><svg viewBox="11 -1 56 50" aria-hidden="true" fill="currentColor"><path d="M63.1,0.3c-1.3,0-2.4,1.1-2.4,2.4v15.8c0,1.6-1.1,2.9-2.4,2.9c-1.2,0-2.3-1.1-2.4-2.6v-8.3c0-1.3-1.1-2.4-2.4-2.4c-1.3,0-2.4,1.1-2.4,2.4v17.1c0,1.6-1.1,2.9-2.4,2.9c-1.3,0-2.3-1.2-2.4-2.6v-8.9c0-1.3-1.1-2.4-2.4-2.4h0c-1.3,0-2.4,1.1-2.4,2.4v26c0,1.3,1.1,2.4,2.4,2.4h0c1.3,0,2.4-1.1,2.4-2.4v-7.5c0.1-1.5,1.2-2.6,2.4-2.6c1.3,0,2.4,1.3,2.4,3v2c0,1.3,1.1,2.4,2.4,2.4c1.3,0,2.4-1.1,2.4-2.4V28.3c0.2-1.5,1.2-2.6,2.4-2.6c1.3,0,2.4,1.3,2.4,3v16.3c0,1.3,1.1,2.4,2.4,2.4c1.3,0,2.4-1.1,2.4-2.4V2.7C65.5,1.4,64.4,0.3,63.1,0.3z"/><path d="M34,34.9c-1.3,0-2.4,1.1-2.4,2.4v7.6c0,1.3,1.1,2.4,2.4,2.4c1.3,0,2.4-1.1,2.4-2.4v-7.6C36.4,36,35.3,34.9,34,34.9z"/><path d="M34,24.7c-1.3,0-2.4,1.1-2.4,2.4v2.6c0,1.3,1.1,2.4,2.4,2.4c1.3,0,2.4-1.1,2.4-2.4v-2.6C36.4,25.8,35.3,24.7,34,24.7z"/><path d="M24.3,34.9L24.3,34.9c-1.3,0-2.4,1.1-2.4,2.4v7.6c0,1.3,1.1,2.4,2.4,2.4h0c1.3,0,2.4-1.1,2.4-2.4v-7.6C26.7,36,25.6,34.9,24.3,34.9z"/><circle cx="14.6" cy="44.9" r="2.4"/></svg></span>`;

  /* navigation, grouped by the jobs in use case 5:
     support (people + money), content, month-end reporting, system */
  const failedCount = (typeof USERS !== "undefined") ? USERS.filter(u => u.sub && u.sub.status === "nepavyko").length : 0;
  const NAV = [
    { items: [{ page: "dashboard", href: "dashboard.html", icon: "overview", label: "Apžvalga" }] },
    { title: "Aptarnavimas", items: [
      { page: "users", href: "users.html", icon: "users", label: "Naudotojai" },
      { page: "subscriptions", href: "subscriptions.html", icon: "card", label: "Prenumeratos", count: failedCount || null, countLabel: "nepavykę nurašymai" },
      { page: "coupons", href: "coupons.html", icon: "ticket", label: "Kuponai" },
    ] },
    { title: "Turinys", items: [
      { page: "music", href: "music.html", icon: "music", label: "Muzika" },
      { page: "playlists", href: "playlists.html", icon: "playlist", label: "AGATA grojaraščiai" },
      { page: "homepage", href: "homepage.html", icon: "home", label: "Pradinis puslapis" },
    ] },
    { title: "Ataskaitos ir žurnalai", items: [
      { page: "stats", href: "stats.html", icon: "chart", label: "Klausymų statistika" },
      { page: "downloads", href: "downloads.html", icon: "download", label: "Parsisiuntimai" },
      { page: "audit", href: "audit.html", icon: "shield", label: "Audito žurnalas" },
    ] },
    { title: "Sistema", items: [
      { page: "settings", href: "settings.html", icon: "settings", label: "Nustatymai" },
    ] },
  ];

  function sidebar(active) {
    const me = (typeof ADMIN !== "undefined") ? ADMIN : { name: "Administratorius", initials: "A", tone: 3 };
    const groups = NAV.map(g => `
      ${g.title ? `<div class="side-group-title">${g.title}</div>` : ""}
      ${g.items.map(i => `
        <a class="side-link${i.page === active ? " is-active" : ""}" href="${i.href}"${i.page === active ? ' aria-current="page"' : ""}>
          ${icon(i.icon)}<span>${i.label}</span>
          ${i.count ? `<span class="side-count" aria-label="${i.count} ${i.countLabel}">${i.count}</span>` : ""}
        </a>`).join("")}`).join("");

    return `
    <aside class="side" aria-label="Administravimo meniu">
      <div class="side-top">
        <a class="brand" href="dashboard.html" aria-label="Pakartot.lt administravimas – apžvalga">
          ${LOGO}
          <span class="brand-text"><span class="brand-word">PAKARTOT.LT</span><span class="brand-sub">Administravimas</span></span>
        </a>
        <button class="btn-icon side-toggle" type="button" aria-expanded="false" aria-controls="side-nav" aria-label="Meniu">${icon("menu")}</button>
      </div>
      <nav class="side-nav" id="side-nav" aria-label="Skyriai">${groups}</nav>
      <div class="side-foot">
        <div class="last-action" id="last-action" hidden></div>
        <div class="side-me">
          <span class="avatar avatar-tone-${me.tone}" aria-hidden="true">${me.initials}</span>
          <div>
            <div class="side-me-name">${me.name}</div>
            <div class="side-me-meta">${icon("lock")} 2FA įjungta</div>
          </div>
        </div>
        <a class="side-link" href="../home.html" target="_blank" rel="noopener">${icon("external")}<span>Atidaryti svetainę</span></a>
        <a class="side-link" href="login.html">${icon("logout")}<span>Atsijungti</span></a>
      </div>
    </aside>`;
  }

  /* ---------------- formatting ---------------- */

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  const date = iso => (iso ? String(iso).slice(0, 10) : "—");
  const dateTime = iso => (iso ? String(iso).slice(0, 16) : "—");
  const money = n => (n == null ? "—" : n.toFixed(2).replace(".", ",") + " €");
  const fmtInt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  /* Lithuanian plural: 1, 21, 31 … → one; 2–9 (not 12–19) → few; else many */
  function plural(n, forms) {
    const m10 = n % 10, m100 = n % 100;
    const f = (m10 === 1 && m100 !== 11) ? forms[0] : (m10 >= 2 && m10 <= 9 && (m100 < 10 || m100 > 20)) ? forms[1] : forms[2];
    return `${fmtInt(n)} ${f}`;
  }

  function roleBadge(role) {
    const label = (typeof ROLE_LABELS !== "undefined" && ROLE_LABELS[role]) || role;
    const cls = { registruotas: "badge-registruotas", klausytojas: "badge-klausytojas", pro: "badge-pro", admin: "badge-admin" }[role] || "badge-muted";
    return `<span class="badge ${cls}">${label}</span>`;
  }

  function subBadge(u) {
    const s = u.sub ? u.sub.status : "nera";
    const label = SUB_LABELS[s] || s;
    const cls = { aktyvi: "badge-ok", kuponas: "badge-ok", rankine: "badge-info", atsaukta: "badge-warn", nepavyko: "badge-danger", pasibaigusi: "badge-muted", nera: "badge-outline" }[s] || "badge-muted";
    const help = (typeof SUB_HELP !== "undefined" && SUB_HELP[s]) || "";
    return `<span class="badge badge-dot ${cls}"${help ? ` title="${esc(help)}"` : ""}>${label}</span>`;
  }

  function paymentBadge(status) {
    const cls = { apmoketa: "badge-ok", nepavyko: "badge-danger", grazinta: "badge-warn", laukiama: "badge-muted" }[status] || "badge-muted";
    return `<span class="badge badge-dot ${cls}">${PAYMENT_LABELS[status] || status}</span>`;
  }

  function couponBadge(status) {
    const cls = { galioja: "badge-ok", negalioja: "badge-info", pasibaigusi: "badge-muted", atsaukta: "badge-danger" }[status] || "badge-muted";
    return `<span class="badge badge-dot ${cls}">${COUPON_STATUS[status] || status}</span>`;
  }

  function initials(name) {
    return String(name || "?").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("").toUpperCase();
  }

  function avatar(u, size) {
    return `<span class="avatar${size ? " avatar-" + size : ""} avatar-tone-${u.tone || 1}" aria-hidden="true">${esc(initials(u.name))}</span>`;
  }

  function playlistCover(p) {
    if (p.cover) return `<img src="${p.cover}" alt="" width="40" height="40">`;
    return `<span class="type-cover tone-${p.tone || 1}"><span>${esc(p.title)}</span></span>`;
  }

  function param(name) { return new URLSearchParams(location.search).get(name); }

  /* filters live in the query string so a filtered view survives a reload and
     can be bookmarked or sent to a colleague; empty values are dropped */
  function setParams(obj) {
    const url = new URL(location.href);
    Object.entries(obj).forEach(([k, v]) => {
      if (v === "" || v == null || v === false) url.searchParams.delete(k);
      else url.searchParams.set(k, v === true ? "1" : String(v));
    });
    history.replaceState(null, "", url);
  }

  const nowStamp = () => (typeof TODAY !== "undefined" ? TODAY : "2026-12-08") + " " + new Date().toTimeString().slice(0, 5);

  /* ---------------- audit entries survive page changes (prototype only) ----------------
     The mock data reloads on every page, so entries added in this browser
     session are kept in sessionStorage and put back on top. That way the
     toast link "Rodyti audito žurnale" lands on a log that has the entry. */

  const AUDIT_KEY = "pakartot-admin-audit";
  if (typeof AUDIT !== "undefined") {
    let added = [];
    try { added = JSON.parse(sessionStorage.getItem(AUDIT_KEY) || "[]"); } catch (e) { added = []; }
    Array.prototype.unshift.apply(AUDIT, added);
    AUDIT.unshift = function (...items) {
      added = items.concat(added).slice(0, 200);
      try { sessionStorage.setItem(AUDIT_KEY, JSON.stringify(added)); } catch (e) { /* storage off: in-page only */ }
      return Array.prototype.unshift.apply(this, items);
    };
  }

  /* ---------------- modals ----------------
     While a dialog is open everything else on the page is inert (no focus, no
     clicks, hidden from screen readers) and Tab cycles inside the dialog.
     Closing restores the page and returns focus to the control that opened it,
     found again by id if the action re-rendered it. */

  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  const openStack = [];

  function syncInert() {
    const top = openStack[openStack.length - 1];
    [...document.body.children].forEach(el => {
      if (el.classList.contains("toast-host") || el.tagName === "SCRIPT") return; /* toasts must still be announced */
      if (top && el !== top) {
        if (!el.inert) { el.inert = true; el.dataset.modalInert = "1"; }
      } else if (el.dataset.modalInert) {
        el.inert = false; delete el.dataset.modalInert;
      }
    });
  }

  const visible = el => !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length);
  const focusables = ov => [...ov.querySelectorAll(FOCUSABLE)].filter(visible);

  function openModal(id) {
    const ov = typeof id === "string" ? document.getElementById(id) : id;
    if (!ov || ov.classList.contains("is-open")) return;
    ov._returnTo = document.activeElement;
    ov._returnId = ov._returnTo && ov._returnTo.id;
    ov.classList.add("is-open");
    ov.setAttribute("aria-hidden", "false");
    openStack.push(ov);
    syncInert();
    /* the first field; in a confirm-only dialog the safe choice, "Grįžti" */
    const field = [...ov.querySelectorAll(".modal-body input:not([type=hidden]):not([disabled]), .modal-body select:not([disabled]), .modal-body textarea:not([disabled])")]
      .filter(visible)
      .map(el => (el.type === "radio" ? (ov.querySelector(`input[name="${el.name}"]:checked`) || el) : el))[0];
    const f = ov.querySelector("[autofocus]") || field || ov.querySelector(".modal-actions [data-close-modal]") || focusables(ov)[0];
    setTimeout(() => f && f.focus(), 30);
  }

  function closeModal(id) {
    const ov = typeof id === "string" ? document.getElementById(id) : id;
    if (!ov || !ov.classList.contains("is-open")) return;
    ov.classList.remove("is-open");
    ov.setAttribute("aria-hidden", "true");
    const i = openStack.indexOf(ov);
    if (i >= 0) openStack.splice(i, 1);
    syncInert();
    let back = ov._returnTo;
    if (!back || !document.contains(back)) back = ov._returnId ? document.getElementById(ov._returnId) : null;
    if (!back || back.disabled || !visible(back)) back = document.getElementById("main");
    if (back) back.focus();
  }

  document.addEventListener("click", e => {
    const opener = e.target.closest("[data-open-modal]");
    if (opener) { e.preventDefault(); openModal(opener.dataset.openModal); return; }
    const closer = e.target.closest("[data-close-modal]");
    if (closer) { e.preventDefault(); closeModal(closer.closest(".modal-overlay")); return; }
    if (e.target.classList && e.target.classList.contains("modal-overlay")) closeModal(e.target);
  });

  document.addEventListener("keydown", e => {
    const top = openStack[openStack.length - 1];
    if (!top) return;
    if (e.key === "Escape") { e.preventDefault(); closeModal(top); return; }
    if (e.key !== "Tab") return;
    const list = focusables(top);
    if (!list.length) { e.preventDefault(); return; }
    const first = list[0], last = list[list.length - 1];
    const at = document.activeElement;
    if (!top.contains(at)) { e.preventDefault(); first.focus(); return; }
    /* a radio group is one tab stop: treat any radio of the first/last group as that end */
    const same = (a, b) => a === b || (a.type === "radio" && b.type === "radio" && a.name === b.name);
    if (e.shiftKey && same(at, first)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && same(at, last)) { e.preventDefault(); first.focus(); }
  });

  function overlay(id) {
    let ov = document.getElementById(id);
    if (!ov) {
      ov = document.createElement("div");
      ov.className = "modal-overlay";
      ov.id = id;
      ov.setAttribute("aria-hidden", "true");
      document.body.appendChild(ov);
    }
    return ov;
  }

  /* confirmAction — one dialog for every consequential admin action.
     opts: { title, body (html), confirmLabel, danger, reason: true|"optional",
             reasonLabel, typeToConfirm: "text", onConfirm(reason) }
     Reason text goes to the audit log (AD-07, AD-08: "su priežastimi"). */
  function confirmAction(opts) {
    const ov = overlay("modal-confirm");
    const needReason = opts.reason === true;
    const showReason = !!opts.reason;
    ov.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
        <div class="modal-head">
          <p class="modal-title" id="confirm-title">${opts.title}</p>
          <button class="btn-icon btn-sm" type="button" data-close-modal aria-label="Uždaryti">${icon("x")}</button>
        </div>
        <form class="modal-body" novalidate>
          ${opts.body ? `<div>${opts.body}</div>` : ""}
          ${showReason ? `
            <div class="field">
              <label for="confirm-reason">${opts.reasonLabel || "Priežastis"}${needReason ? '<span class="req" aria-hidden="true">*</span>' : ' <span class="muted-2">(neprivaloma)</span>'}</label>
              <textarea class="textarea" id="confirm-reason" rows="3" ${needReason ? "required" : ""} placeholder="${opts.reasonPlaceholder || "Pvz., naudotojo prašymas el. paštu 2026-12-08"}" aria-describedby="confirm-reason-hint"></textarea>
              <span class="field-hint" id="confirm-reason-hint">Įrašoma į audito žurnalą kartu su jūsų vardu ir laiku.</span>
              <span class="field-error" id="confirm-reason-err" hidden>Nurodykite priežastį – be jos veiksmas neatliekamas.</span>
            </div>` : ""}
          ${opts.typeToConfirm ? `
            <div class="field">
              <label for="confirm-type">Patvirtinkite įvesdami <strong class="mono" style="color:var(--fg)">${esc(opts.typeToConfirm)}</strong></label>
              <input class="input" id="confirm-type" autocomplete="off" spellcheck="false">
            </div>` : ""}
          <div class="modal-actions">
            <button class="btn btn-ghost" type="button" data-close-modal>Grįžti</button>
            <button class="btn ${opts.danger ? "btn-danger" : "btn-primary"}" type="submit" id="confirm-go" ${opts.typeToConfirm ? "disabled" : ""}>${opts.confirmLabel || "Patvirtinti"}</button>
          </div>
        </form>
      </div>`;
    const form = ov.querySelector("form");
    const go = ov.querySelector("#confirm-go");
    const typed = ov.querySelector("#confirm-type");
    if (typed) typed.addEventListener("input", () => { go.disabled = typed.value.trim() !== opts.typeToConfirm; });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const r = ov.querySelector("#confirm-reason");
      const err = ov.querySelector("#confirm-reason-err");
      if (needReason && r && !r.value.trim()) {
        r.setAttribute("aria-invalid", "true");
        r.setAttribute("aria-describedby", "confirm-reason-err");
        err.hidden = false;
        r.focus();
        return;
      }
      /* act first, then close, so focus can go back to the re-rendered opener */
      if (opts.onConfirm) opts.onConfirm(r ? r.value.trim() : "");
      closeModal(ov);
    });
    openModal(ov);
  }

  /* ---------------- refund (AD-08) ----------------
     The money goes back in the payment provider's self-service; this only records it. Access
     after the refund is an explicit choice with no default: the most common
     refund (a double charge) keeps access, and ending it is the red button. */

  const ACCESS_TEXT = { keep: "prieiga palikta", end: "prenumerata nutraukta", none: "prieiga nesikeitė" };

  function refundNote(p) {
    if (!p.refund) return "";
    const r = p.refund;
    return `Grąžino ${esc(r.by)} ${esc(r.date)}${r.access ? ` · ${ACCESS_TEXT[r.access]}` : ""} · ${esc(r.reason)}`;
  }

  function refundDialog(p, u, onDone, o) {
    o = o || {};
    const ov = overlay("modal-refund");
    const canEnd = !!(u && u.sub && !["pasibaigusi", "nera"].includes(u.sub.status) && u.role !== "admin");
    ov.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="refund-title">
        <div class="modal-head">
          <p class="modal-title" id="refund-title">Pažymėti mokėjimą grąžintu</p>
          <button class="btn-icon btn-sm" type="button" data-close-modal aria-label="Uždaryti">${icon("x")}</button>
        </div>
        <form class="modal-body" novalidate>
          <div class="callout callout-warn">${icon("alert")}<div><strong>Pirmiausia grąžinkite pinigus mokėjimų sistemos savitarnoje.</strong> Čia tik pažymima, kad grąžinimas atliktas – sistema pinigų nesiunčia.</div></div>
          <div class="kv">
            ${o.showUser ? `<div class="kv-row"><span class="kv-label">Naudotojas</span><span class="kv-value">${esc(u.name)}<span class="cell-sub">${esc(u.email)}</span></span></div>` : ""}
            <div class="kv-row"><span class="kv-label">Mokėjimas</span><span class="kv-value mono">${esc(p.payRef)}</span></div>
            <div class="kv-row"><span class="kv-label">Data ir suma</span><span class="kv-value tabular">${dateTime(p.date)} · ${money(p.amount)}</span></div>
          </div>
          <div class="field-row">
            <div class="field">
              <label for="refund-amount">Grąžinta suma, €</label>
              <input class="input tabular" id="refund-amount" inputmode="decimal" value="${p.amount.toFixed(2).replace(".", ",")}" aria-describedby="refund-amount-hint">
              <span class="field-hint" id="refund-amount-hint">Dalinę sumą apskaičiuokite rankiniu būdu.</span>
            </div>
            <div class="field">
              <label for="refund-ref">Grąžinimo nr. mokėjimų sistemoje</label>
              <input class="input mono" id="refund-ref" placeholder="MOK-R-…">
            </div>
          </div>
          ${canEnd ? `
          <fieldset class="choice-group">
            <legend class="field-label">Prieiga po grąžinimo<span class="req" aria-hidden="true">*</span></legend>
            <label class="choice"><input type="radio" name="refund-access" value="keep" required>
              <span><strong>Palikti prieigą</strong><span class="choice-sub">Prenumerata galioja toliau – pvz., grąžintas dvigubas mokėjimas.</span></span></label>
            <label class="choice is-danger"><input type="radio" name="refund-access" value="end">
              <span><strong>Nutraukti prenumeratą</strong><span class="choice-sub">Naudotojas nebegalės klausytis.</span></span></label>
          </fieldset>
          <div class="callout callout-danger" id="refund-end-note" hidden>${icon("alert")}<div>Klausymo prieiga panaikinama per 1 val., naudotojas tampa Registruotu.</div></div>`
          : `<p class="small muted">${u && u.role === "admin" ? "Administratoriaus prieiga nuo prenumeratos nepriklauso – ji nesikeis." : "Prenumerata jau nebegalioja – prieiga nesikeis."}</p>`}
          <div class="field">
            <label for="refund-reason">Priežastis<span class="req" aria-hidden="true">*</span></label>
            <textarea class="textarea" id="refund-reason" rows="2" required placeholder="Pvz., dvigubas mokėjimas" aria-describedby="refund-reason-hint"></textarea>
            <span class="field-hint" id="refund-reason-hint">Įrašoma į audito žurnalą kartu su jūsų vardu ir laiku.</span>
            <span class="field-error" id="refund-reason-err" hidden>Nurodykite priežastį.</span>
          </div>
          <div class="modal-actions">
            ${canEnd ? `<span class="modal-actions-note" id="refund-go-note">Pasirinkite prieigą po grąžinimo</span>` : ""}
            <button class="btn btn-ghost" type="button" data-close-modal>Grįžti</button>
            <button class="btn btn-primary" type="submit" id="refund-go"${canEnd ? ' disabled aria-describedby="refund-go-note"' : ""}>Pažymėti grąžintu</button>
          </div>
        </form>
      </div>`;

    const go = ov.querySelector("#refund-go");
    const choice = () => {
      if (!canEnd) return "none";
      const c = ov.querySelector('input[name="refund-access"]:checked');
      return c ? c.value : null;
    };
    ov.querySelectorAll('input[name="refund-access"]').forEach(r => r.addEventListener("change", () => {
      const end = choice() === "end";
      go.disabled = false;
      go.removeAttribute("aria-describedby");
      go.className = `btn ${end ? "btn-danger" : "btn-primary"}`;
      go.textContent = end ? "Pažymėti ir nutraukti" : "Pažymėti grąžintu";
      ov.querySelector("#refund-end-note").hidden = !end;
      ov.querySelector("#refund-go-note").hidden = true;
    }));

    ov.querySelector("form").addEventListener("submit", e => {
      e.preventDefault();
      const c = choice();
      if (!c) return;
      const r = ov.querySelector("#refund-reason");
      if (!r.value.trim()) {
        r.setAttribute("aria-invalid", "true");
        r.setAttribute("aria-describedby", "refund-reason-err");
        ov.querySelector("#refund-reason-err").hidden = false;
        r.focus();
        return;
      }
      const reason = r.value.trim();
      const amt = parseFloat(ov.querySelector("#refund-amount").value.replace(",", ".")) || p.amount;
      const time = nowStamp();
      p.status = "grazinta";
      p.refund = { amount: amt, date: time.slice(0, 10), by: ADMIN.name, reason, ref: ov.querySelector("#refund-ref").value.trim() || "—", access: c };
      AUDIT.unshift({ time, admin: ADMIN.name, action: "Pažymėjo mokėjimą grąžintu", object: "mokejimas", target: `${p.payRef} · ${u.email}`, targetHref: `user.html?id=${u.id}`, from: "Apmokėta", to: `Grąžinta ${money(amt)} · ${ACCESS_TEXT[c]}`, reason });
      if (c === "end") {
        const from = SUB_LABELS[u.sub.status];
        u.sub.status = "pasibaigusi"; u.sub.autoRenew = false; u.sub.nextCharge = null; u.sub.until = time.slice(0, 10);
        if (u.role === "klausytojas") u.role = "registruotas";
        AUDIT.unshift({ time, admin: ADMIN.name, action: "Nutraukė prenumeratą (grąžinimas)", object: "prenumerata", target: u.email, targetHref: `user.html?id=${u.id}`, from, to: SUB_LABELS.pasibaigusi, reason });
      }
      if (onDone) onDone(c);
      closeModal(ov);
      toast(`Mokėjimas pažymėtas grąžintu · ${ACCESS_TEXT[c]}`, { audit: true, href: `audit.html?q=${encodeURIComponent(p.payRef)}` });
    });
    openModal(ov);
  }

  /* ---------------- toast + last action ----------------
     Audited actions get a link to the log and stay longer (paused while
     hovered or focused). The last one is also kept in the rail for the rest
     of the session, so a missed toast is never the only record. */

  const LAST_KEY = "pakartot-admin-last";

  function paintLast() {
    const el = document.getElementById("last-action");
    if (!el) return;
    let d = null;
    try { d = JSON.parse(sessionStorage.getItem(LAST_KEY)); } catch (e) { d = null; }
    el.hidden = !d;
    if (d) el.innerHTML = `<span class="last-action-label">Paskutinis veiksmas · ${esc(d.time)}</span><span class="last-action-text">${esc(d.text)}</span><a class="link" href="${esc(d.href)}">Audito žurnale →</a>`;
  }

  function toast(message, o) {
    o = o || {};
    let host = document.querySelector(".toast-host");
    if (!host) {
      host = document.createElement("div");
      host.className = "toast-host";
      host.setAttribute("role", "status");
      host.setAttribute("aria-live", "polite");
      document.body.appendChild(host);
    }
    const href = o.href || "audit.html";
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `${icon("check")}<span>${message}</span>${o.audit ? `<a class="toast-link" href="${esc(href)}">Rodyti audito žurnale</a>` : ""}`;
    host.appendChild(t);
    requestAnimationFrame(() => t.classList.add("is-visible"));

    let left = o.audit ? 7000 : 3600, started = Date.now(), timer = null;
    const hide = () => { t.classList.remove("is-visible"); setTimeout(() => t.remove(), 300); };
    const run = () => { started = Date.now(); timer = setTimeout(hide, left); };
    const pause = () => { clearTimeout(timer); left = Math.max(1500, left - (Date.now() - started)); };
    t.addEventListener("mouseenter", pause); t.addEventListener("focusin", pause);
    t.addEventListener("mouseleave", run); t.addEventListener("focusout", run);
    run();

    if (o.audit) {
      const tmp = document.createElement("div"); tmp.innerHTML = message;
      try { sessionStorage.setItem(LAST_KEY, JSON.stringify({ text: tmp.textContent, href, time: new Date().toTimeString().slice(0, 5) })); } catch (e) { /* ignore */ }
      paintLast();
    }
  }

  /* ---------------- drag-to-reorder rows ----------------
     Mouse only: pages keep their up/down buttons for keyboard and screen
     readers. Rows are <tr draggable="true" data-row="i"> with a dragHandle()
     in the first cell. While dragging, the table gets .is-sorting, the row
     .is-dragging and the target row .drop-before / .drop-after; after the
     drop the moved row flashes (.just-moved). */

  const dragHandle = () => `<span class="drag-handle" title="Vilkite, kad pakeistumėte tvarką" aria-hidden="true">${icon("grip")}</span>`;

  function dragRows(tbody, onMove) {
    const table = tbody.closest("table");
    let from = null;
    const clearDrop = () => tbody.querySelectorAll(".drop-before,.drop-after").forEach(r => r.classList.remove("drop-before", "drop-after"));
    function end() {
      from = null; clearDrop();
      tbody.querySelectorAll(".is-dragging").forEach(r => r.classList.remove("is-dragging"));
      table.classList.remove("is-sorting");
    }
    tbody.addEventListener("dragstart", e => {
      const tr = e.target.closest && e.target.closest("tr[data-row]"); if (!tr) return;
      from = +tr.dataset.row;
      e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(from));
      /* next frame, so the drag ghost is the full-strength row */
      requestAnimationFrame(() => { if (from === null) return; tr.classList.add("is-dragging"); table.classList.add("is-sorting"); });
    });
    tbody.addEventListener("dragover", e => {
      const tr = e.target.closest("tr[data-row]"); if (!tr || from === null) return;
      e.preventDefault(); e.dataTransfer.dropEffect = "move";
      const cls = e.clientY > tr.getBoundingClientRect().top + tr.offsetHeight / 2 ? "drop-after" : "drop-before";
      if (tr.classList.contains(cls)) return;
      clearDrop(); tr.classList.add(cls);
    });
    tbody.addEventListener("dragleave", e => { if (!tbody.contains(e.relatedTarget)) clearDrop(); });
    tbody.addEventListener("drop", e => {
      const tr = e.target.closest("tr[data-row]"); if (!tr || from === null) return;
      e.preventDefault();
      let to = +tr.dataset.row + (tr.classList.contains("drop-after") ? 1 : 0);
      if (to > from) to -= 1;
      const f = from; end();
      if (to === f) return;
      onMove(f, to);
      const moved = tbody.querySelector(`tr[data-row="${to}"]`);
      if (moved) { moved.classList.add("just-moved"); moved.addEventListener("animationend", () => moved.classList.remove("just-moved"), { once: true }); }
    });
    tbody.addEventListener("dragend", end);
  }

  /* ---------------- sortable tables ----------------
     <th data-sort="key" [data-sort-first="desc"]> becomes a button; the page
     keeps { key, dir } and sorts with sortList before rendering. */

  function sortState(defKey, defDir, name) {
    const [key, dir] = String(param(name || "sort") || "").split("-");
    return key ? { key, dir: dir === "desc" ? "desc" : "asc" } : { key: defKey, dir: defDir || "asc" };
  }
  const sortParam = s => (s.key ? `${s.key}-${s.dir}` : "");

  function sortable(table, state, onChange) {
    const ths = [...table.querySelectorAll("th[data-sort]")];
    ths.forEach(th => {
      th.innerHTML = `<button type="button" class="th-sort">${th.innerHTML}<span class="sort-ind" aria-hidden="true"></span></button>`;
      th.firstElementChild.addEventListener("click", () => {
        const k = th.dataset.sort;
        if (state.key === k) state.dir = state.dir === "asc" ? "desc" : "asc";
        else { state.key = k; state.dir = th.dataset.sortFirst || "asc"; }
        paint();
        onChange();
      });
    });
    function paint() {
      ths.forEach(th => {
        const on = th.dataset.sort === state.key;
        if (on) th.setAttribute("aria-sort", state.dir === "asc" ? "ascending" : "descending");
        else th.removeAttribute("aria-sort");
        th.classList.toggle("is-sorted", on);
        th.querySelector(".sort-ind").innerHTML = icon(on ? (state.dir === "asc" ? "up" : "down") : "sort");
      });
    }
    paint();
    return paint;
  }

  /* empty values ("—", null) always sink to the bottom; ties keep data order */
  function sortList(list, state, getters) {
    const g = getters[state.key];
    if (!g) return list;
    const m = state.dir === "desc" ? -1 : 1;
    const blank = v => v == null || v === "" || v === "—";
    return list.map((x, i) => [x, g(x), i]).sort((a, b) => {
      const ea = blank(a[1]), eb = blank(b[1]);
      if (ea !== eb) return ea ? 1 : -1;
      if (ea) return a[2] - b[2];
      const c = (typeof a[1] === "number" && typeof b[1] === "number") ? a[1] - b[1] : String(a[1]).localeCompare(String(b[1]), "lt");
      return (c * m) || (a[2] - b[2]);
    }).map(e => e[0]);
  }

  /* ---------------- pager ----------------
     Illustrative: the prototype holds one page of sample rows. Above 10 pages
     a jump-to-page field appears. */

  let pagerSeq = 0;
  function pager(el, o) {
    const pages = o.pages;
    if (!pages || pages <= 1) { el.innerHTML = ""; el.hidden = true; return; }
    el.hidden = false;
    const id = `pager-jump-${++pagerSeq}`;
    const nums = pages <= 5 ? Array.from({ length: pages }, (_, i) => i + 1) : [1, 2, 3, "…", pages];
    el.innerHTML = `
      <button type="button" disabled aria-label="Ankstesnis puslapis">${icon("left")}</button>
      ${nums.map(n => n === "…" ? '<span class="muted-2" aria-hidden="true">…</span>' : `<button type="button" data-page="${n}"${n === 1 ? ' aria-current="page"' : ""} aria-label="${n} puslapis">${fmtInt(n)}</button>`).join("")}
      <button type="button" data-page="2" aria-label="Kitas puslapis">${icon("right")}</button>
      ${pages > 10 ? `<form class="pager-jump" novalidate><label for="${id}">Į puslapį</label><input class="input" id="${id}" inputmode="numeric" autocomplete="off" aria-describedby="${id}-of"><span class="muted-2" id="${id}-of">iš ${fmtInt(pages)}</span></form>` : ""}`;
    const go = n => toast(`Prototipe rodomas tik 1-as puslapis (prašėte ${fmtInt(n)}-o)`);
    el.querySelectorAll("[data-page]").forEach(b => b.addEventListener("click", () => { if (+b.dataset.page !== 1) go(+b.dataset.page); }));
    const f = el.querySelector(".pager-jump");
    if (f) f.addEventListener("submit", e => {
      e.preventDefault();
      const inp = f.querySelector("input");
      const n = parseInt(inp.value.replace(/\s/g, ""), 10);
      const ok = n >= 1 && n <= pages;
      inp.setAttribute("aria-invalid", String(!ok));
      if (!ok) { toast(`Įveskite skaičių nuo 1 iki ${fmtInt(pages)}`); inp.select(); return; }
      if (n !== 1) go(n);
    });
  }

  /* ---------------- "/" focuses the list's search ---------------- */

  document.addEventListener("keydown", e => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || openStack.length) return;
    if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) return;
    const box = [...document.querySelectorAll("[data-search-shortcut]")].find(visible);
    if (!box) return;
    e.preventDefault();
    box.focus();
    box.select();
  });

  /* ---------------- mount ---------------- */

  function mount() {
    const active = document.body.dataset.page;
    document.querySelectorAll('[data-shell="sidebar"]').forEach(el => { el.outerHTML = sidebar(active); });
    const side = document.querySelector(".side");
    const tog = side && side.querySelector(".side-toggle");
    if (tog) tog.addEventListener("click", () => {
      const open = side.classList.toggle("is-open");
      tog.setAttribute("aria-expanded", String(open));
    });
    document.querySelectorAll("[data-search-shortcut]").forEach(inp => {
      inp.setAttribute("aria-keyshortcuts", "/");
      if (!inp.placeholder) inp.placeholder = " ";
      inp.insertAdjacentHTML("afterend", '<kbd class="kbd-hint" aria-hidden="true" title="Paieška: spauskite /">/</kbd>');
    });
    paintLast();

    /* sticky row actions get an edge shadow only when the table overflows */
    let queued = false;
    const markScroll = () => {
      queued = false;
      document.querySelectorAll(".table-wrap").forEach(w => w.classList.toggle("is-scrollable", w.scrollWidth > w.clientWidth + 1));
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(markScroll); } };
    window.addEventListener("resize", queue);
    new MutationObserver(queue).observe(document.body, { childList: true, subtree: true });
    queue();
  }

  window.Admin = {
    icon, esc, date, dateTime, money, fmtInt, plural, roleBadge, subBadge, paymentBadge, couponBadge,
    avatar, initials, playlistCover, param, setParams, nowStamp, openModal, closeModal, confirmAction,
    refundDialog, refundNote, toast, sortState, sortParam, sortable, sortList, pager, dragHandle, dragRows,
  };

  mount();
})();
