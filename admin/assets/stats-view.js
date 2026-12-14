/* Pakartot.lt administravimas — shared parts of the artist, album and track
   statistics pages (AD-19b). Needs admin-shell.js (window.Admin) and
   stats-data.js (window.StatsData).

   Exposes window.StatsView with:
     period()                    the period in the URL (?p=2026-11 | p=all | p=range&from&to)
     periodQuery(p)              the same as a query string, for links between the pages
     prevPeriod(p)               the comparable period before it, or null
     periodBar(el, p, onChange)  the one filter row above everything it scopes
     tiles(el, e, p)             four figures with the change vs the previous period
     chart(el, e, p)             daily counted listens, hover + keyboard + table view
     counted(el, e, p)           what was and was not counted (AD-19 rule)
     playlists(el, e)            AGATA playlists that hold the entity's tracks
     exportButtons(el, e, p)     XLSX / CSV of this view, audited
     shareBar(v, max), num(n, d), pct(x), hours(n) */

(function () {
  const A = Admin, S = StatsData;
  const MONTHS_LT = ["sausis", "vasaris", "kovas", "balandis", "gegužė", "birželis", "liepa", "rugpjūtis", "rugsėjis", "spalis", "lapkritis", "gruodis"];
  const WEEKDAYS = ["sekmadienis", "pirmadienis", "antradienis", "trečiadienis", "ketvirtadienis", "penktadienis", "šeštadienis"];
  const KIND_LT = { artist: "atlikėjo", album: "albumo", track: "kūrinio" };

  const num = (n, d) => {
    const s = (d ? n.toFixed(d) : String(Math.round(n))).split(".");
    return s[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (s[1] ? "," + s[1] : "");
  };
  const pct = x => (x >= 0.1 ? num(x * 100, 0) : x >= 0.01 ? num(x * 100, 1) : num(x * 100, 2)) + " %";
  const hours = n => num(n, n < 100 ? 1 : 0);
  const monthLabel = ym => `${ym.slice(0, 4)} m. ${MONTHS_LT[+ym.slice(5, 7) - 1]}`;
  const short = d => d.slice(5);

  /* ---------------- period ----------------
     Default: the last closed month, because that is what payouts use. */

  const LAST_CLOSED = S.MONTHS.find(m => S.lastDayOf(m) < TODAY) || S.MONTHS[0];

  function make(kind, a, b) {
    if (kind === "month") {
      const to = S.lastDayOf(a);
      return { kind, ym: a, from: `${a}-01`, to: to > TODAY ? TODAY : to, closed: to < TODAY, label: monthLabel(a), name: MONTHS_LT[+a.slice(5, 7) - 1] };
    }
    if (kind === "all") return { kind, from: S.START, to: TODAY, closed: false, label: "Nuo paleidimo", name: "nuo paleidimo" };
    return { kind: "range", from: a, to: b, closed: b < TODAY, label: `${a} – ${b}`, name: `${short(a)} – ${short(b)}` };
  }

  function period() {
    const p = A.param("p");
    if (p === "all") return make("all");
    if (p === "range") {
      let f = A.param("from") || "", t = A.param("to") || "";
      if (/^\d{4}-\d{2}-\d{2}$/.test(f) && /^\d{4}-\d{2}-\d{2}$/.test(t)) {
        if (f < S.START) f = S.START;
        if (t > TODAY) t = TODAY;
        if (t >= f) return make("range", f, t);
      }
    }
    if (p && S.MONTHS.includes(p)) return make("month", p);
    return make("month", LAST_CLOSED);
  }

  const periodQuery = p => (p.kind === "month" ? (p.ym === LAST_CLOSED ? "" : `p=${p.ym}`) : p.kind === "all" ? "p=all" : `p=range&from=${p.from}&to=${p.to}`);
  const withPeriod = (href, p) => { const q = periodQuery(p); return q ? href + (href.includes("?") ? "&" : "?") + q : href; };

  function prevPeriod(p) {
    if (p.kind === "month") {
      const i = S.MONTHS.indexOf(p.ym);
      const ym = S.MONTHS[i + 1];
      if (!ym) return null;
      const cur = make("month", ym);
      /* the open month is compared with the same days of the month before */
      if (!p.closed) { const days = S.daysBetween(p.from, p.to); cur.to = S.addDays(cur.from, days); cur.name = `${cur.name} 1–${days + 1} d.`; }
      return cur;
    }
    if (p.kind === "range") {
      const len = S.daysBetween(p.from, p.to) + 1;
      const from = S.addDays(p.from, -len);
      if (from < S.START) return null;
      return make("range", from, S.addDays(p.from, -1));
    }
    return null;
  }

  function periodBar(el, p, onChange) {
    el.innerHTML = `
      <div class="period-bar">
        <div class="segmented" role="radiogroup" aria-label="Laikotarpis">
          <label><input type="radio" name="pk" value="month"${p.kind === "month" ? " checked" : ""}><span>Mėnuo</span></label>
          <label><input type="radio" name="pk" value="all"${p.kind === "all" ? " checked" : ""}><span>Nuo paleidimo</span></label>
          <label><input type="radio" name="pk" value="range"${p.kind === "range" ? " checked" : ""}><span>Pasirinktas</span></label>
        </div>
        <label class="sr-only" for="pb-month">Mėnuo</label>
        <select class="select period-month" id="pb-month"${p.kind === "month" ? "" : " hidden"}>
          ${S.MONTHS.map(m => `<option value="${m}"${p.ym === m ? " selected" : ""}>${monthLabel(m)}${S.lastDayOf(m) < TODAY ? "" : " (einamasis)"}</option>`).join("")}
        </select>
        <div class="range-row" role="group" aria-label="Nuo – iki"${p.kind === "range" ? "" : " hidden"}>
          <input class="input" type="date" id="pb-from" aria-label="Nuo" min="${S.START}" max="${TODAY}" value="${p.kind === "range" ? p.from : S.addDays(TODAY, -27)}">
          <span aria-hidden="true">–</span>
          <input class="input" type="date" id="pb-to" aria-label="Iki" min="${S.START}" max="${TODAY}" value="${p.kind === "range" ? p.to : TODAY}">
        </div>
        <span class="period-state">${p.closed
          ? `${A.icon("lock")} Uždarytas laikotarpis · ${p.from} – ${p.to}`
          : `${A.icon("clock")} Dar nesibaigė · ${p.from} – ${p.to}, skaičiai keisis`}</span>
      </div>
      <p class="period-err field-error" id="pb-err" hidden>„Iki“ negali būti ankstesnė už „nuo“. Duomenys renkami nuo ${S.START}.</p>`;

    const kind = () => el.querySelector('input[name="pk"]:checked').value;
    const month = el.querySelector("#pb-month"), from = el.querySelector("#pb-from"), to = el.querySelector("#pb-to");
    function apply() {
      let np;
      if (kind() === "month") np = make("month", month.value);
      else if (kind() === "all") np = make("all");
      else {
        const ok = from.value && to.value && to.value >= from.value && from.value >= S.START && to.value <= TODAY;
        el.querySelector("#pb-err").hidden = ok;
        [from, to].forEach(i => i.setAttribute("aria-invalid", String(!ok)));
        if (!ok) return;
        np = make("range", from.value, to.value);
      }
      A.setParams({ p: np.kind === "month" ? (np.ym === LAST_CLOSED ? "" : np.ym) : np.kind, from: np.kind === "range" ? np.from : "", to: np.kind === "range" ? np.to : "" });
      const focusId = document.activeElement && document.activeElement.id;
      const focusPk = document.activeElement && document.activeElement.name === "pk" ? kind() : null;
      onChange(np);
      /* the bar re-renders: keep the keyboard where it was */
      const back = focusPk ? el.querySelector(`input[name="pk"][value="${focusPk}"]`) : focusId ? document.getElementById(focusId) : null;
      if (back) back.focus();
    }
    el.querySelectorAll('input[name="pk"]').forEach(r => r.addEventListener("change", apply));
    month.addEventListener("change", apply);
    [from, to].forEach(i => i.addEventListener("change", apply));
  }

  /* ---------------- figures ---------------- */

  function delta(cur, prev, prevName) {
    if (prev == null) return "";
    if (!prev) return `<span class="delta">Ankstesniu laikotarpiu (${A.esc(prevName)}) – 0</span>`;
    const d = (cur - prev) / prev;
    const flat = Math.abs(d) < 0.005;
    return `<span class="delta">${flat ? "≈" : A.icon(d > 0 ? "up" : "down")}${flat ? " tiek pat" : ` ${num(Math.abs(d) * 100, 1)} %`} <span class="muted-2">(${A.esc(prevName)}: ${num(prev)})</span></span>`;
  }

  function tiles(el, e, p) {
    const t = S.totals(e, p.from, p.to);
    const pp = prevPeriod(p);
    const pt = pp ? S.totals(e, pp.from, pp.to) : null;
    const names = S.tracksOf(e);
    const dlHref = `downloads.html?q=${encodeURIComponent(e.kind === "artist" ? e.name : names.length === 1 ? names[0].title : e.name)}&from=${p.from}&to=${p.to}`;
    el.innerHTML = [
      { label: "Įskaitytos perklausos", value: num(t.listens), meta: `${delta(t.listens, pt && pt.listens, pp && pp.name)}<span>${pct(t.share)} visų platformos perklausų</span>` },
      { label: "Unikalūs klausytojai", value: num(t.listeners), meta: `${delta(t.listeners, pt && pt.listeners, pp && pp.name)}<span>${e.kind === "track" ? "Skirtingos paskyros per laikotarpį" : "Kelių kūrinių klausytojas skaičiuojamas kartą"}</span>` },
      { label: "Klausymo trukmė, val.", value: hours(t.hours), meta: `${delta(t.hours, pt && pt.hours, pp && pp.name)}<span>Vid. ${num(t.avgMin, 1)} min. vienai perklausai</span>` },
      { label: "PRO parsisiuntimai", value: num(t.downloads), meta: `${delta(t.downloads, pt && pt.downloads, pp && pp.name)}<a class="link" href="${dlHref}">Parsisiuntimų žurnale</a>` },
    ].map(x => `
      <div class="tile">
        <span class="tile-label">${x.label}</span>
        <span class="tile-value">${x.value}</span>
        <span class="tile-meta">${x.meta}</span>
      </div>`).join("");
  }

  /* ---------------- chart ----------------
     One series (counted listens per day), so no legend: the panel title names
     it. Thin neutral columns, 2px gap, 4px rounded tops; the peak is labelled,
     playlist publish dates are marked. Hover or arrow keys show one day; the
     "Lentelė" view lists every day. */

  function niceStep(max) {
    const raw = max / 4 || 1;
    const p = Math.pow(10, Math.floor(Math.log10(raw)));
    return [1, 2, 2.5, 5, 10].map(m => m * p).find(s => s >= raw);
  }
  const yTick = v => (v >= 10000 ? num(v / 1000) + " t." : num(v));

  function chart(el, e, p) {
    const data = S.series(e, p.from, p.to);
    const evs = S.events(e, p.from, p.to);
    const peak = data.reduce((m, d, i) => (d.value > data[m].value ? i : m), 0);
    const total = data.reduce((s, d) => s + d.value, 0);
    const id = "ch" + Math.random().toString(36).slice(2, 7);
    const view = el.dataset.view || "chart";

    el.innerHTML = `
      <div class="chart-head">
        <div>
          <h2 id="${id}-t">Įskaitytos perklausos per dieną</h2>
          <p class="panel-sub">${data.length} d. · iš viso ${num(total)} · daugiausia ${num(data[peak].value)} (${data[peak].date})</p>
        </div>
        <div class="segmented" role="radiogroup" aria-label="Rodymas">
          <label><input type="radio" name="${id}-v" value="chart"${view === "chart" ? " checked" : ""}><span>Grafikas</span></label>
          <label><input type="radio" name="${id}-v" value="table"${view === "table" ? " checked" : ""}><span>Lentelė</span></label>
        </div>
      </div>
      <div class="chart" tabindex="0" role="group" aria-labelledby="${id}-t" aria-describedby="${id}-help"${view === "chart" ? "" : " hidden"}>
        <svg aria-hidden="true"></svg>
        <div class="chart-tip" hidden></div>
        <span class="sr-only" id="${id}-help">Rodyklėmis kairėn ir dešinėn pereikite per dienas.</span>
        <span class="sr-only" aria-live="polite" data-live></span>
      </div>
      <div class="chart-table"${view === "table" ? "" : " hidden"}>
        <table class="data-table">
          <thead><tr><th scope="col">Data</th><th scope="col">Savaitės diena</th><th scope="col" class="num">Įskaitytos perklausos</th><th scope="col">Pastaba</th></tr></thead>
          <tbody>${data.slice().reverse().map(d => {
            const ev = evs.filter(x => x.date === d.date).map(x => `Paskelbtas „${A.esc(x.title)}“`);
            if (d.partial) ev.unshift("Diena dar nesibaigė");
            return `<tr><td class="tabular">${d.date}</td><td>${WEEKDAYS[S.parse(d.date).getDay()]}</td><td class="num">${num(d.value)}</td><td class="muted">${ev.join("; ")}</td></tr>`;
          }).join("")}</tbody>
        </table>
      </div>`;

    el.querySelectorAll(`input[name="${id}-v"]`).forEach(r => r.addEventListener("change", () => {
      el.dataset.view = r.value;
      el.querySelector(".chart").hidden = r.value !== "chart";
      el.querySelector(".chart-table").hidden = r.value !== "table";
      if (r.value === "chart") draw();
    }));

    const box = el.querySelector(".chart");
    const svg = box.querySelector("svg");
    const tip = box.querySelector(".chart-tip");
    const live = box.querySelector("[data-live]");
    const H = 248, AX = 26, TOP = 38, LEFT = 46, RIGHT = 8;
    let geo = null, active = -1;

    function draw() {
      const W = box.clientWidth;
      if (!W) return;
      const max = Math.max(1, ...data.map(d => d.value));
      const step = niceStep(max);
      const top = Math.ceil(max / step) * step;
      const plotH = H - AX - TOP, plotW = W - LEFT - RIGHT;
      const slot = plotW / data.length;
      const bw = Math.max(1, Math.min(24, slot - 2));
      const y = v => TOP + plotH - (v / top) * plotH;
      const x = i => LEFT + i * slot + (slot - bw) / 2;
      geo = { slot, x, y, bw, W };

      let g = "";
      for (let v = 0; v <= top + 1e-9; v += step) {
        g += `<line class="grid" x1="${LEFT}" x2="${W - RIGHT}" y1="${y(v)}" y2="${y(v)}"/>`;
        g += `<text class="tick" x="${LEFT - 8}" y="${y(v) + 4}" text-anchor="end">${yTick(v)}</text>`;
      }
      /* x labels: a regular step that leaves ≥ 56px between them */
      const every = [1, 2, 7, 14, 28].find(k => k * slot >= 56) || 28;
      data.forEach((d, i) => {
        if (i % every === 0) g += `<text class="tick" x="${x(i) + bw / 2}" y="${H - 6}" text-anchor="middle">${short(d.date)}</text>`;
      });
      /* playlist publish dates; one label per date */
      const byDate = {};
      evs.forEach(ev => { (byDate[ev.date] = byDate[ev.date] || []).push(ev); });
      Object.entries(byDate).forEach(([date, list]) => {
        const i = data.findIndex(d => d.date === date);
        if (i < 0) return;
        const cx = x(i) + bw / 2;
        const text = list.length === 1 ? `„${list[0].title}“` : `${list.length} grojaraščiai`;
        const anchor = cx > W - 170 ? "end" : "start";
        g += `<line class="event" x1="${cx}" x2="${cx}" y1="4" y2="${TOP + plotH}"/>`;
        g += `<text class="event-label" x="${anchor === "end" ? cx - 6 : cx + 6}" y="12" text-anchor="${anchor}">${A.esc(text)} paskelbtas</text>`;
      });
      /* columns: square at the baseline, 4px rounded data end */
      data.forEach((d, i) => {
        const h = Math.max(0, y(0) - y(d.value));
        if (!h) return;
        const r = Math.min(4, bw / 2, h);
        const x0 = x(i), y0 = y(d.value), x1 = x0 + bw, yb = y(0);
        g += `<path class="col${d.partial ? " is-partial" : ""}" data-i="${i}" d="M${x0},${yb}V${y0 + r}Q${x0},${y0} ${x0 + r},${y0}H${x1 - r}Q${x1},${y0} ${x1},${y0 + r}V${yb}Z"/>`;
      });
      /* the one direct label: the peak */
      if (data[peak].value > 0) {
        const px = Math.min(Math.max(x(peak) + bw / 2, LEFT + 16), W - RIGHT - 16);
        g += `<text class="peak" x="${px}" y="${y(data[peak].value) - 6}" text-anchor="middle">${num(data[peak].value)}</text>`;
      }
      g += `<line class="axis" x1="${LEFT}" x2="${W - RIGHT}" y1="${y(0)}" y2="${y(0)}"/>`;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      svg.setAttribute("width", W);
      svg.setAttribute("height", H);
      svg.innerHTML = g;
      if (active >= 0) show(active, false);
    }

    function show(i, announce) {
      active = i;
      svg.querySelectorAll(".col.is-active").forEach(c => c.classList.remove("is-active"));
      const c = svg.querySelector(`.col[data-i="${i}"]`);
      if (c) c.classList.add("is-active");
      const d = data[i];
      const notes = evs.filter(x => x.date === d.date).map(x => `Paskelbtas „${x.title}“`);
      if (d.partial) notes.unshift("Diena dar nesibaigė");
      tip.replaceChildren();
      const v = document.createElement("strong"); v.textContent = num(d.value) + " perklausų";
      const s = document.createElement("span"); s.textContent = `${d.date}, ${WEEKDAYS[S.parse(d.date).getDay()]}`;
      tip.append(v, s);
      notes.forEach(n => { const z = document.createElement("span"); z.className = "chart-tip-note"; z.textContent = n; tip.append(z); });
      tip.hidden = false;
      const cx = geo.x(i) + geo.bw / 2;
      const tw = tip.offsetWidth;
      tip.style.left = Math.min(Math.max(cx - tw / 2, 0), geo.W - tw) + "px";
      tip.style.top = Math.max(0, geo.y(d.value) - tip.offsetHeight - 12) + "px";
      if (announce) live.textContent = `${d.date}, ${WEEKDAYS[S.parse(d.date).getDay()]}: ${num(d.value)} perklausų${notes.length ? ". " + notes.join(". ") : ""}`;
    }
    function hide() { active = -1; tip.hidden = true; svg.querySelectorAll(".col.is-active").forEach(c => c.classList.remove("is-active")); }

    /* the whole day column is the hit target, not the painted bar */
    box.addEventListener("pointermove", ev => {
      if (!geo) return;
      const rx = ev.clientX - box.getBoundingClientRect().left - LEFT;
      const i = Math.floor(rx / geo.slot);
      if (i >= 0 && i < data.length) { if (i !== active) show(i, false); } else hide();
    });
    box.addEventListener("pointerleave", () => { if (document.activeElement !== box) hide(); });
    box.addEventListener("focus", () => show(active >= 0 ? active : data.length - 1, true));
    box.addEventListener("blur", hide);
    box.addEventListener("keydown", ev => {
      const k = { ArrowLeft: -1, ArrowRight: 1, Home: -1e9, End: 1e9 }[ev.key];
      if (k == null) return;
      ev.preventDefault();
      show(Math.max(0, Math.min(data.length - 1, (active < 0 ? data.length - 1 : active) + k)), true);
    });

    if (el._ro) el._ro.disconnect();
    el._ro = new ResizeObserver(() => draw());
    el._ro.observe(box);
    draw();
  }

  /* ---------------- what was counted (AD-19, SV-42) ---------------- */

  function counted(el, e, p) {
    const t = S.totals(e, p.from, p.to);
    const all = t.listens + t.skipped + t.unconfirmed + t.internal;
    const row = (label, v, sub, strong) => `
      <li${strong ? ' class="is-counted"' : ""}><span>${label}${sub ? `<span class="cell-sub">${sub}</span>` : ""}</span><span class="num">${num(v)}</span><span class="num muted-2">${all ? pct(v / all) : "–"}</span></li>`;
    el.innerHTML = `
      <div class="panel-head"><div><h2 id="cnt-title">Kas įskaityta</h2><p class="panel-sub">Visi paleidimai per laikotarpį: ${num(all)}</p></div></div>
      <ul class="count-list">
        ${row("Įskaitytos perklausos", t.listens, `Klausyta ne trumpiau nei ${SETTINGS.countThreshold.value} s`, true)}
        ${row("Trumpiau nei " + SETTINGS.countThreshold.value + " s", t.skipped, "Praleista ar sustabdyta")}
        ${row("Nepatvirtinta „Ar vis dar klausotės?“", t.unconfirmed, `Po ${SETTINGS.confirmTimer.value} min. be veiksmų`)}
        ${row("Administratorių ir testinės paskyros", t.internal, "")}
      </ul>
      <p class="small muted-2" style="margin-top:12px">Taisyklė ta pati kaip <a class="link" href="stats.html">eksporte atlyginimams</a>.</p>`;
  }

  /* ---------------- AGATA playlists ---------------- */

  function playlists(el, e) {
    const list = S.playlistsWith(e);
    const what = { artist: "atlikėjo kūrinių", album: "albumo kūrinių", track: "šį kūrinį" }[e.kind];
    el.innerHTML = `
      <div class="panel-head"><div><h2>AGATA grojaraščiuose</h2><p class="panel-sub">${list.length ? `Grojaraščiai, kuriuose yra ${what}` : `Nė viename AGATA grojaraštyje nėra ${what}.`}</p></div></div>
      ${list.length ? `<ul class="pl-list">${list.map(({ p, n }) => `
        <li>
          <span class="cell-thumb">${A.playlistCover(p)}</span>
          <span class="pl-text"><a class="cell-main" href="playlist-edit.html?id=${p.id}">${A.esc(p.title)}</a>
            <span class="cell-sub">${p.status === "paskelbtas" ? `Paskelbtas ${p.published}` : "Juodraštis – nematomas"}${e.kind === "track" ? "" : ` · ${A.plural(n, ["kūrinys", "kūriniai", "kūrinių"])}`}</span></span>
        </li>`).join("")}</ul>` : ""}`;
  }

  /* ---------------- export (AD-19 format, filtered to this view) ---------------- */

  function exportButtons(el, e, p) {
    el.innerHTML = `
      <span class="dl-group">
        <button class="btn btn-secondary" type="button" data-fmt="XLSX">${A.icon("download")} XLSX</button>
        <button class="btn btn-ghost" type="button" data-fmt="CSV">CSV</button>
      </span>`;
    el.querySelectorAll("[data-fmt]").forEach(b => b.addEventListener("click", () => {
      const rows = S.tracksOf(e).length;
      const target = `${e.name} · ${p.label}`;
      AUDIT.unshift({ time: A.nowStamp(), admin: ADMIN.name, action: `Eksportavo ${KIND_LT[e.kind]} statistiką`, object: "ataskaita", target, targetHref: location.pathname.split("/").pop() + location.search, from: null, to: `${b.dataset.fmt}, ${A.plural(rows, ["eilutė", "eilutės", "eilučių"])}`, reason: null });
      A.toast(`Atsisiunčiama: ${A.esc(target)} (${b.dataset.fmt})${p.closed ? "" : " – laikotarpis dar nesibaigė"}`, { audit: true, href: "audit.html?object=ataskaita" });
    }));
  }

  const shareBar = (v, max) => `<span class="share-bar" aria-hidden="true"><span style="width:${max ? Math.max(v ? 2 : 0, (v / max) * 100) : 0}%"></span></span>`;

  window.StatsView = { period, periodQuery, withPeriod, prevPeriod, periodBar, tiles, chart, counted, playlists, exportButtons, shareBar, num, pct, hours, monthLabel, LAST_CLOSED };
})();
