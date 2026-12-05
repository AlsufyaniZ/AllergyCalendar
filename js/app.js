/* Gulf Allergen Calendar — app */
(function () {
  "use strict";

  const ZONES = window.ZONES, PLACES = window.PLACES, STUDIES = window.STUDIES;
  const SEASONS = window.SEASONS, SENS = window.SENS;
  const M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const MFULL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const GROUPS = [
    { id: "weed",   name: "Weeds",                  rgb: "196,120,34" },
    { id: "grass",  name: "Grasses",                rgb: "84,140,60" },
    { id: "tree",   name: "Trees",                  rgb: "122,86,52" },
    { id: "fungus", name: "Moulds (fungal spores)", rgb: "58,102,150" },
    { id: "mixed",  name: "Total & mixed pollen",   rgb: "120,84,150" }
  ];
  const ALPHA = [0, 0.18, 0.4, 0.68, 0.92];
  const WORD = { peak: 4, "pollen peak": 4, "spore peak": 4, high: 3, present: 2, spring: 2, winter: 2, end: 1, minor: 1, low: 1 };

  const zoneById = Object.fromEntries(ZONES.map(z => [z.id, z]));
  const placeById = Object.fromEntries(PLACES.map(p => [p.id, p]));
  SEASONS.forEach((r, i) => { r.id = "r" + i; });

  const state = { kind: "place", id: "riyadh", scope: "city", tab: "seasons", month: new Date().getMonth() };

  /* ---------- helpers ---------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = sel => document.querySelector(sel);
  function link(s) {
    if (s.doi) return "https://doi.org/" + s.doi.replace(/\(/g, "%28").replace(/\)/g, "%29");
    if (s.pmid) return "https://pubmed.ncbi.nlm.nih.gov/" + s.pmid + "/";
    return null;
  }
  function citeLink(key) {
    const s = STUDIES[key]; const u = link(s);
    return u ? `<a href="${u}" target="_blank" rel="noopener">${esc(s.cite)}</a>` : esc(s.cite);
  }
  function badges(key) {
    const s = STUDIES[key]; let b = "";
    if (s.read === "conf") b += ' <span class="badge conf">Conference abstract</span>';
    else if (s.read === "abstract") b += ' <span class="badge warn">Abstract only</span>';
    if (s.flag && s.read !== "conf") b += ' <span class="badge warn" title="' + esc(s.flag) + '">Caution</span>';
    return b;
  }
  function placesInZone(z) { return PLACES.filter(p => p.zone === z); }
  function hasData(pid) { return SEASONS.some(r => r.p.includes(pid)) || SENS.some(r => r.p === pid); }

  function rowMax(r) { return Math.max(0, ...r.v.filter(x => typeof x === "number")); }
  function level(r, i) {
    const x = r.v[i];
    if (x == null) return null;
    if (typeof x === "number") {
      const mx = r._mx != null ? r._mx : (r._mx = rowMax(r));
      if (x <= 0 || mx <= 0) return 0;
      const f = x / mx;
      return f > 0.75 ? 4 : f > 0.5 ? 3 : f > 0.25 ? 2 : 1;
    }
    if (/^\++$/.test(x)) return Math.min(4, x.length);
    return WORD[x] != null ? WORD[x] : 2;
  }
  function cellText(r, i) {
    const x = r.v[i];
    if (x == null) return "";
    if (typeof x === "number") return x === 0 ? "0" : x < 10 ? (Math.round(x * 10) / 10).toString() : Math.round(x).toString();
    if (/^\++$/.test(x)) return x;
    return "";
  }
  const hasMonths = r => r.v.some(x => x != null);

  /* ---------- selection ---------- */
  function currentPlaces() {
    if (state.kind === "zone") return placesInZone(state.id).map(p => p.id);
    if (state.scope === "zone") return placesInZone(placeById[state.id].zone).map(p => p.id);
    return [state.id];
  }
  function currentZone() { return state.kind === "zone" ? state.id : placeById[state.id].zone; }
  const multi = () => state.kind === "zone" || state.scope === "zone";

  /* ---------- map ---------- */
  let map, markers = {};
  function initMap() {
    map = L.map("map", { zoomControl: true, attributionControl: true, scrollWheelZoom: false, tap: true });
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 10, minZoom: 4,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);
    const pts = [];
    PLACES.forEach(p => {
      if (!p.ll || !hasData(p.id)) return;
      const z = zoneById[p.zone];
      const icon = L.divIcon({ className: "", html: `<div class="pin" style="background:${z.color}"></div>`, iconSize: [16, 16], iconAnchor: [8, 8] });
      const m = L.marker(p.ll, { icon, title: p.name, keyboard: true, alt: p.name }).addTo(map);
      m.bindTooltip(p.name, { direction: "right", offset: [8, 0], className: "lbl" });
      m.on("click", () => { go("#/place/" + p.id); scrollPanelOnMobile(); });
      markers[p.id] = m; pts.push(p.ll);
    });
    map.fitBounds(pts, { padding: [20, 20] });
    map.on("zoomend", () => { labelAll = map.getZoom() >= 7; updateMarkers(); });
    map.on("focus", () => map.scrollWheelZoom.enable());
    map.on("blur", () => map.scrollWheelZoom.disable());
  }
  let labelAll = false;
  function updateMarkers() {
    const sel = new Set(state.kind === "place" ? [state.id] : []);
    const zone = currentZone();
    Object.entries(markers).forEach(([id, m]) => {
      const p = placeById[id], z = zoneById[p.zone];
      const on = sel.has(id), inZone = p.zone === zone;
      const size = on ? 24 : 16;
      m.setIcon(L.divIcon({ className: "", html: `<div class="pin${on ? " sel" : ""}" style="background:${z.color};opacity:${inZone ? 1 : 0.55}"></div>`, iconSize: [size, size], iconAnchor: [size / 2, size / 2] }));
      m.setZIndexOffset(on ? 1000 : inZone ? 500 : 0);
      const tt = m.getTooltip();
      if (tt) { m.unbindTooltip(); m.bindTooltip(p.name, { permanent: on || (labelAll && inZone), direction: "right", offset: [on ? 12 : 8, 0], className: "lbl" }); }
    });
  }
  function scrollPanelOnMobile() {
    if (window.matchMedia("(max-width: 979px)").matches) setTimeout(() => $("#panel").scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  /* ---------- pickers ---------- */
  function initPickers() {
    const ps = $("#placeSelect");
    ps.innerHTML = ZONES.map(z => {
      const opts = placesInZone(z.id).filter(p => hasData(p.id) && p.ll)
        .map(p => `<option value="place:${p.id}">${esc(p.name)}</option>`).join("");
      return `<optgroup label="${esc(z.name)}"><option value="zone:${z.id}">All of ${esc(z.name)}</option>${opts}</optgroup>`;
    }).join("");
    ps.addEventListener("change", () => { const [k, id] = ps.value.split(":"); go(`#/${k}/${id}`); });
    const ms = $("#monthSelect");
    ms.innerHTML = MFULL.map((m, i) => `<option value="${i}">${m}${i === new Date().getMonth() ? " (now)" : ""}</option>`).join("");
    ms.value = state.month;
    ms.addEventListener("change", () => { state.month = +ms.value; renderPanel(); });
    $("#zoneLegend").innerHTML = ZONES.map(z => `<button class="zchip" data-z="${z.id}"><i style="background:${z.color}"></i>${esc(z.name)}</button>`).join("");
    $("#zoneLegend").addEventListener("click", e => { const b = e.target.closest(".zchip"); if (b) { go("#/zone/" + b.dataset.z); scrollPanelOnMobile(); } });
  }
  function syncPickers() {
    $("#placeSelect").value = `${state.kind}:${state.id}`;
    document.querySelectorAll(".zchip").forEach(b => b.classList.toggle("on", b.dataset.z === currentZone()));
  }

  /* ---------- panel ---------- */
  function renderPanel() {
    const panel = $("#panel");
    const zone = zoneById[currentZone()];
    const pids = currentPlaces();
    const rows = SEASONS.filter(r => r.p.some(x => pids.includes(x)));
    const sens = SENS.filter(r => pids.includes(r.p));
    const studyKeys = [...new Set([...rows.map(r => r.s), ...sens.map(r => r.s)])];

    let h = "";
    if (state.kind === "place") {
      const p = placeById[state.id];
      h += `<div class="placehead"><h1>${esc(p.name)}</h1><span class="zonetag"><i style="background:${zone.color}"></i>${esc(zone.name)} · ${esc(p.country)}</span></div>`;
      h += `<div class="scope" role="group" aria-label="Scope"><button data-scope="city" class="${state.scope === "city" ? "on" : ""}">This city</button><button data-scope="zone" class="${state.scope === "zone" ? "on" : ""}">Whole zone</button></div>`;
      if (p.note) h += `<div class="note"><b>Note:</b> ${esc(p.note)}</div>`;
    } else {
      const names = placesInZone(zone.id).filter(p => p.ll && hasData(p.id)).map(p => p.name).join(", ");
      h += `<div class="placehead"><h1>${esc(zone.name)}</h1><span class="zonetag"><i style="background:${zone.color}"></i>Zone</span></div>`;
      h += `<p class="sub">${esc(zone.note)} Includes: ${esc(names)}.</p>`;
      placesInZone(zone.id).filter(p => p.note).forEach(p => { h += `<div class="note"><b>${esc(p.name)}:</b> ${esc(p.note)}</div>`; });
    }

    // In season now
    const hot = [];
    rows.forEach(r => { const l = level(r, state.month); if (l != null && l >= 3) hot.push(r); });
    const seen = new Set();
    const hotItems = hot.filter(r => { const k = r.t.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
    h += `<section class="now"><h2>High in ${MFULL[state.month]}</h2>`;
    if (hotItems.length) {
      h += "<ul>" + hotItems.map(r => {
        const g = GROUPS.find(x => x.id === r.g);
        return `<li><a href="#" data-open="${r.id}"><i style="background:rgb(${g.rgb})"></i>${esc(r.t)}</a></li>`;
      }).join("") + "</ul>";
    } else {
      h += `<p class="empty">No study in this selection reports a high or peak level for ${MFULL[state.month]}.${!multi() && state.kind === "place" ? " Try “Whole zone”." : ""}</p>`;
    }
    h += "</section>";

    // Tabs
    const tabs = [["seasons", "Seasons", rows.length], ["sens", "Sensitization", sens.length], ["studies", "Studies", studyKeys.length]];
    h += `<div class="tabs" role="tablist">` + tabs.map(([id, name, n]) =>
      `<button role="tab" aria-selected="${state.tab === id}" data-tab="${id}" class="${state.tab === id ? "on" : ""}">${name}<span class="count">${n}</span></button>`).join("") + "</div>";

    if (state.tab === "seasons") h += renderSeasons(rows);
    else if (state.tab === "sens") h += renderSens(sens);
    else h += renderStudies(studyKeys);

    if (state.kind === "place" && state.scope === "city" && rows.length + sens.length < 4) {
      h += `<p class="sub">Little data for this city alone. Switch to “Whole zone” to see nearby studies.</p>`;
    }
    panel.innerHTML = h;
  }

  function renderSeasons(rows) {
    if (!rows.length) return `<p class="sub">No published pollen or spore season data for this selection.</p>`;
    let h = `<div class="calkey"><span><span class="sw">${ALPHA.slice(1).map(a => `<b style="background:rgba(196,120,34,${a})"></b>`).join("")}</span> low → peak (relative within each row)</span><span><span class="sw"><b style="background:repeating-linear-gradient(135deg,#f3f4f1 0 4px,#e6e8e3 4px 8px)"></b></span> not reported</span><span>Tap a row for units, method and source</span></div>`;
    GROUPS.forEach(g => {
      const gr = rows.filter(r => r.g === g.id);
      if (!gr.length) return;
      gr.sort((a, b) => (hasMonths(b) - hasMonths(a)));
      h += `<div class="cal"><h3><i style="background:rgb(${g.rgb})"></i>${g.name}</h3>`;
      h += `<div class="mhead" aria-hidden="true">${M.map((m, i) => `<span class="${i === state.month ? "cur" : ""}">${m[0]}<span class="m2">${m.slice(1)}</span></span>`).join("")}</div>`;
      gr.forEach(r => { h += renderRow(r, g); });
      h += "</div>";
    });
    return h;
  }

  function renderRow(r, g) {
    const s = STUDIES[r.s];
    const where = multi() ? r.p.map(x => placeById[x].name).join(", ") + " · " : "";
    let body;
    if (hasMonths(r)) {
      body = `<div class="strip" role="img" aria-label="${esc(r.t)} by month: ${M.map((m, i) => m + " " + (r.v[i] == null ? "not reported" : r.v[i])).join(", ")}">` +
        r.v.map((x, i) => {
          const l = level(r, i);
          const cur = i === state.month ? " cur" : "";
          if (l == null) return `<span class="c na${cur}" title="${M[i]}: not reported"></span>`;
          const txt = cellText(r, i) || (typeof x === "string" && !/^\++$/.test(x) ? "" : "");
          return `<span class="c l${l}${cur}" style="background:rgba(${g.rgb},${ALPHA[l] || 0.06})" title="${M[i]}: ${esc(x)}">${esc(txt)}</span>`;
        }).join("") + "</div>";
    } else {
      body = `<div class="textonly">${esc(r.pk)}</div>`;
    }
    return `<details class="row" id="${r.id}"><summary>
      <div class="rl"><span class="tx">${esc(r.t)}</span><span class="meta">${esc(where)}${esc(s.cite)}${badges(r.s)}</span></div>
      ${body}</summary>
      <div class="detail">
        <dl>
          <dt>Measure</dt><dd>${esc(r.m)}${r.m === "Class" ? " (+ 1–10, ++ 11–25, +++ 26–50, ++++ &gt;50 grains/m³)" : ""}</dd>
          ${hasMonths(r) ? `<dt>Season</dt><dd>${esc(r.pk)}</dd>` : ""}
          <dt>Sampled</dt><dd>${esc(r.yr)}</dd>
          <dt>Method</dt><dd>${esc(r.meth)}</dd>
          <dt>Source</dt><dd>${citeLink(r.s)} — ${esc(s.title)}. <i>${esc(s.journal)}</i></dd>
          ${r.n ? `<dt>Note</dt><dd>${esc(r.n)}</dd>` : ""}
          ${s.flag ? `<dt>Caution</dt><dd>${esc(s.flag)}</dd>` : ""}
        </dl>
      </div></details>`;
  }

  function renderSens(sens) {
    if (!sens.length) return `<p class="sub">No published sensitization data for this selection.</p>`;
    let h = `<div class="caveat"><b>Do not compare bars between cards.</b> Each study used its own patients, test and denominator (all patients tested, or only those who reacted). The denominator is printed under each bar.</div>`;
    const groups = {};
    sens.forEach(r => { const k = r.s + "|" + r.p + "|" + r.pop; (groups[k] = groups[k] || []).push(r); });
    const yr = k => +((STUDIES[k].cite.match(/\d{4}/) || [0])[0]);
    Object.values(groups).sort((a, b) => yr(b[0].s) - yr(a[0].s) || b[0].n - a[0].n).forEach(list => {
      const r0 = list[0], s = STUDIES[r0.s], p = placeById[r0.p];
      list.sort((a, b) => b.pct - a.pct);
      h += `<article class="study"><header><h3>${multi() ? esc(p.name) + " · " : ""}${citeLink(r0.s)}${badges(r0.s)}</h3><span class="badge">n = ${r0.n}</span></header>`;
      h += `<div class="pop">${esc(r0.pop)} · ${esc(r0.test)} · ${esc(r0.yr)}</div>`;
      list.forEach(r => {
        h += `<div class="bar"><span class="lab">${esc(r.a)}</span><span class="pct">${r.pct}%</span>
          <span class="track"><span class="fill" style="width:${Math.min(100, r.pct)}%;display:block"></span></span>
          <span class="den">Denominator: ${esc(r.den)}</span>${r.note ? `<span class="more">${esc(r.note)}</span>` : ""}</div>`;
      });
      if (s.flag) h += `<div class="note"><b>Caution:</b> ${esc(s.flag)}</div>`;
      h += "</article>";
    });
    return h;
  }

  function renderStudies(keys) {
    if (!keys.length) return `<p class="sub">No studies for this selection.</p>`;
    return `<ul class="slist">` + keys.map(k => studyItem(k)).join("") + "</ul>";
  }
  function studyItem(k) {
    const s = STUDIES[k], u = link(s);
    const read = { full: "Full text read", abstract: "Abstract only", conf: "Conference abstract", sr: "Via systematic review" }[s.read];
    return `<li><div class="t">${u ? `<a href="${u}" target="_blank" rel="noopener">${esc(s.cite)}</a>` : esc(s.cite)} ${badges(k)}</div>
      <div class="j">${esc(s.title)}. <i>${esc(s.journal)}</i>${s.doi ? ` · doi:${esc(s.doi)}` : s.pmid ? ` · PMID ${esc(s.pmid)}` : ""} · ${read}</div>
      ${s.flag ? `<div class="f">${esc(s.flag)}</div>` : ""}</li>`;
  }

  /* ---------- pages ---------- */
  function renderSources() {
    const keys = Object.keys(STUDIES).sort((a, b) => STUDIES[a].cite.localeCompare(STUDIES[b].cite));
    const where = k => {
      const ids = new Set([...SEASONS.filter(r => r.s === k).flatMap(r => r.p), ...SENS.filter(r => r.s === k).map(r => r.p)]);
      return [...ids].map(i => placeById[i].name).join(", ");
    };
    $("#view-sources").innerHTML = `<h1>Sources</h1>
      <p>${keys.length} published studies. Every number on this site comes from one of them. Links open the paper's DOI or PubMed record.</p>
      <input class="search" id="srcSearch" type="search" placeholder="Filter by author, city, allergen or word" aria-label="Filter sources">
      <ul class="slist" id="srcList">${keys.map(k => studyItem(k).replace("</li>", `<div class="j">Places: ${esc(where(k)) || "—"}</div></li>`)).join("")}</ul>`;
    $("#srcSearch").addEventListener("input", e => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll("#srcList li").forEach(li => { li.hidden = q && !li.textContent.toLowerCase().includes(q); });
    });
  }
  function renderAbout() {
    $("#view-about").innerHTML = `<h1>About this tool</h1>
      <p>A quick reference for allergy practitioners in Saudi Arabia and the Gulf. It brings together what published studies report about <b>when</b> pollen and mould spores are in the air, and <b>how often</b> patients in each area are sensitized to them.</p>
      <h2>How to use it</h2>
      <ul>
        <li>Pick a city or a zone on the map or from the <b>Area</b> list. Zones group places with a similar environment and similar data.</li>
        <li><b>High in [month]</b> lists the allergens that at least one study reports at a high or peak level in the chosen month.</li>
        <li><b>Seasons</b> shows each study's monthly data as a strip of 12 months. Colour is relative <i>within that row</i>: rows use different units (counts per m³, share of all pollen, or abundance classes), so compare shapes, not shades between rows. Tap a row for the unit, years, method and source.</li>
        <li><b>Sensitization</b> shows skin-prick or IgE positivity by study. Denominators differ between studies, so each card states its own.</li>
      </ul>
      <h2>What is included</h2>
      <ul>
        <li>Peer-reviewed studies with original data from Saudi Arabia, Kuwait, Bahrain, Qatar, the UAE and Oman.</li>
        <li>Conference abstracts only where they fill a gap, always labelled.</li>
        <li>Values are entered as the papers print them. Where a paper contradicts itself, both versions are noted and a caution is shown.</li>
      </ul>
      <h2>Limits</h2>
      <ul>
        <li>Much of the Saudi trap data is from 1986–2001; land use and planting have changed since.</li>
        <li>Most traps were on rooftops; ground-level exposure is usually higher.</li>
        <li>Dust storms damage and hide pollen grains, so counts are underestimates.</li>
        <li>Many cities have no published data at all. A blank month means “not reported”, not “no pollen”.</li>
      </ul>
      <h2>Disclaimer</h2>
      <p>This is a summary of published research for clinicians. It is not a substitute for local testing, clinical history or judgement.</p>
      <p class="sub">Data version: evidence sheet revision 17 (December 2026).</p>`;
  }

  /* ---------- router ---------- */
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const page = parts[0] || "";
    const views = { map: $("#view-map"), sources: $("#view-sources"), about: $("#view-about") };
    let nav = "map";
    if (page === "sources") nav = "sources";
    else if (page === "about") nav = "about";
    else if (page === "place" && placeById[parts[1]]) {
      if (!(state.kind === "place" && state.id === parts[1])) state.scope = "city";
      state.kind = "place"; state.id = parts[1];
    } else if (page === "zone" && zoneById[parts[1]]) { state.kind = "zone"; state.id = parts[1]; }
    Object.entries(views).forEach(([k, el]) => { el.hidden = k !== nav; });
    document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("on", a.dataset.nav === nav));
    if (nav === "map") {
      syncPickers(); updateMarkers(); renderPanel();
      setTimeout(() => map.invalidateSize(), 0);
      document.title = (state.kind === "place" ? placeById[state.id].name : zoneById[state.id].name) + " · Gulf Allergen Calendar";
    } else {
      document.title = (nav === "sources" ? "Sources" : "About") + " · Gulf Allergen Calendar";
      window.scrollTo(0, 0);
    }
  }

  /* ---------- events ---------- */
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-tab],[data-scope],[data-open]");
    if (!t) return;
    if (t.dataset.tab) { state.tab = t.dataset.tab; renderPanel(); }
    else if (t.dataset.scope) { state.scope = t.dataset.scope; renderPanel(); updateMarkers(); }
    else if (t.dataset.open) {
      e.preventDefault();
      if (state.tab !== "seasons") { state.tab = "seasons"; renderPanel(); }
      const d = document.getElementById(t.dataset.open);
      if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "center" }); }
    }
  });

  initPickers();
  initMap();
  renderSources();
  renderAbout();
  window.addEventListener("hashchange", route);
  route();
})();
