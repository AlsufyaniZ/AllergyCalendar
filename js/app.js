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

  const state = { kind: "country", id: "sa", scope: "city", tab: "seasons", month: new Date().getMonth() };
  state.mapMode = "zones"; // zones | heat
  const REPO = "https://github.com/AlsufyaniZ/AllergyCalendar";
  const CROSS = window.CROSS || [];
  const COUNTRY = {
    sa:  { name: "Saudi Arabia", ar: "المملكة العربية السعودية", test: p => p.country === "Saudi Arabia", note: "All Saudi studies. Choose a zone or a city on the map to narrow down." },
    all: { name: "Saudi Arabia and the Gulf", ar: "السعودية ودول الخليج", test: () => true, note: "All studies on this site. Choose a zone or a city on the map to narrow down." }
  };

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
  const LVL = ["none", "low", "moderate", "high", "peak"];
  const CLASS_RANGE = { "+": "1–10", "++": "11–25", "+++": "26–50", "++++": ">50" };
  /* hover text for one month cell: the value with the measure the study used */
  function measureTip(r, i) {
    const x = r.v[i], mon = MFULL[i], m = String(r.m || "");
    if (x == null) return mon + ": not reported";
    if (r.m === "Class" && CLASS_RANGE[x]) return `${mon}: class ${x} (${CLASS_RANGE[x]} grains/m³)`;
    if (typeof x === "number") {
      const v = cellText(r, i);
      if (/^%/.test(m)) return `${mon}: ${v}${m}`;
      if (/^share/i.test(m)) return `${mon}: ${v}% — ${m.toLowerCase()}`;
      return `${mon}: ${v} — ${m.charAt(0).toLowerCase() + m.slice(1)}`;
    }
    return `${mon}: ${x}${m ? " (" + m.toLowerCase() + ")" : ""}`;
  }

  /* ---------- Arabic names ---------- */
  const NAMES = window.NAMES || [], NSRC = window.NAME_SOURCES || {};
  const namesCache = new Map();
  function namesFor(text) {
    const k = String(text);
    if (!namesCache.has(k)) namesCache.set(k, namesForRaw(k));
    return namesCache.get(k);
  }
  function namesForRaw(text) {
    let found = NAMES.map(n => { const m = String(text).match(n.re); return m ? { n, i: m.index } : null; })
      .filter(Boolean).sort((a, b) => a.i - b.i).map(x => x.n);
    const ids = new Set(found.map(n => n.id));
    if (ids.has("cynodon")) found = found.filter(n => n.id !== "grass");
    if (ids.has("chenopodium")) found = found.filter(n => n.id !== "chenofam");
    if (ids.has("juniperus")) found = found.filter(n => n.id !== "cupressaceae");
    return found;
  }
  function arWords(n) {
    // Short list for the line under a row: general name first, then each published name once.
    // Names of other species (other: true) are kept for the detail view only.
    const w = [];
    const add = t => String(t).split(/[،,؛]\s*/).map(x => x.replace(/^.*?:\s*/, "").trim()).filter(Boolean)
      .forEach(x => { const k = x.replace(/^ال/, ""); if (!w.some(y => y.replace(/^ال/, "") === k)) w.push(x); });
    if (n.ar) add(n.ar);
    n.local.filter(l => !l.other).forEach(l => add(l.ar || l.lat || ""));
    return w;
  }
  function arLine(text, max) {
    const words = [];
    namesFor(text).forEach(n => arWords(n).forEach(w => { if (!words.includes(w)) words.push(w); }));
    if (!words.length) return "";
    const shown = words.slice(0, max || 6);
    return `<div class="arn" lang="ar" dir="rtl">${shown.map(esc).join(" · ")}${words.length > shown.length ? " …" : ""}</div>`;
  }
  function srcLink(key, url) {
    const s = NSRC[key]; if (!s) return "";
    return `<a href="${url || s.url}" target="_blank" rel="noopener">${esc(s.cite)}</a>`;
  }
  function arDetail(text) {
    const ns = namesFor(text);
    if (!ns.length) return "";
    return ns.map(n => {
      let h = `<div class="nm"><b>${esc(n.sci)}</b>`;
      if (n.ar) h += ` — <span lang="ar" dir="rtl">${esc(n.ar)}</span> <span class="gen">(general Arabic name)</span>`;
      if (n.local.length) h += "<ul>" + n.local.map(l => `<li><span lang="ar" dir="rtl" class="arw">${esc(l.ar || "")}</span>${l.lat ? ` <i>${esc(l.lat)}</i>` : ""} · ${esc(l.where)} · ${srcLink(l.src, l.url)}${l.note ? ` <span class="gen">${esc(l.note)}</span>` : ""}</li>`).join("") + "</ul>";
      return h + "</div>";
    }).join("");
  }

  /* ---------- report ---------- */
  function reportUrl(record, kind) {
    const tpl = kind === "addition" ? "addition.yml" : "correction.yml";
    const q = new URLSearchParams({ template: tpl });
    if (kind !== "addition") { q.set("title", "[Correction] " + record.slice(0, 80)); q.set("record", record); q.set("page", location.href); }
    return `${REPO}/issues/new?${q.toString()}`;
  }
  function reportLink() { return ""; }
  function reportLinkOld(record, kind, label) {
    return `<a class="report" href="${reportUrl(record, kind)}" target="_blank" rel="noopener">⚑ ${esc(label || (kind === "addition" ? "Suggest an addition" : "Report a problem"))}</a>`;
  }

  /* ---------- selection ---------- */
  function currentPlaces() {
    if (state.kind === "country") return PLACES.filter(COUNTRY[state.id].test).map(p => p.id);
    if (state.kind === "plant") return PLACES.map(p => p.id);
    if (state.kind === "zone") return placesInZone(state.id).map(p => p.id);
    if (state.scope === "zone") return placesInZone(placeById[state.id].zone).map(p => p.id);
    return [state.id];
  }
  function currentZone() { return state.kind === "zone" ? state.id : state.kind === "place" ? placeById[state.id].zone : null; }
  const multi = () => state.kind !== "place" || state.scope === "zone";

  /* ---------- map (real outlines, schematic zones) ---------- */
  const G = window.GEO || null; /* only needed to rebuild the map; the page ships it pre-drawn */
  const P = (lon, lat) => [((lon - G.lon0) * G.c * G.k), ((G.lat0 - lat) * G.k)];
  const poly = pts => "M" + pts.map(([lo, la]) => P(lo, la).map(n => n.toFixed(1)).join(",")).join("L") + "Z";
  // Zones are built from real provinces. Two zones split a province, so they are drawn
  // as a lon/lat shape clipped to that province: Red Sea coast (Makkah region) and UAE inland (Abu Dhabi).
  const ZREG = {
    central: ["SA-01", "SA-05"], north: ["SA-06"], swhigh: ["SA-14", "SA-11"], jizan: ["SA-09"],
    westhigh: ["SA-02"],
    gulf: ["SA-04", "KW-JA", "KW-AH", "KW-MU", "KW-HA", "KW-KU", "KW-FA", "BH-13", "BH-14", "BH-15", "BH-16", "BH-17",
           "QA-RA", "QA-WA", "QA-DA", "QA-ZA", "QA-KH", "QA-MS", "QA-US", "AE-AZ", "AE-DU", "AE-SH", "AE-AJ", "AE-UQ", "AE-RK"],
    oman: G ? Object.keys(G.regions).filter(k => k.startsWith("OM-")) : []
  };
  const ZCUT = {
    redsea:    { within: "SA-02", pts: [[37.8,24.6],[39.6,23.7],[39.9,22.4],[40.05,21.75],[39.95,21.0],[40.5,20.3],[41.4,19.1],[40.6,18.6],[37.5,22.5]] },
    uaeinland: { within: "AE-AZ", pts: [[54.95,24.55],[55.95,24.6],[56.1,23.9],[55.5,22.7],[54.7,23.3]] }
  };
  // Label placement per city: [dx, dy, anchor]
  const LBL = {
    jeddah: [-9, 4, "end"], makkah: [4, -10, "start"], taif: [8, 16, "start"], abha: [-9, 2, "end"], khamis: [6, 17, "start"],
    jizan: [-9, 6, "end"], riyadh: [10, 5, "start"], qassim: [-10, 4, "end"], hail: [-10, 4, "end"],
    kuwait: [10, 2, "start"], dammam: [-9, -3, "end"], alkhobar: [-9, 12, "end"], bahrain: [9, -6, "start"], hofuf: [0, 22, "middle"],
    alkhor: [9, -2, "start"], doha: [9, 12, "start"], abudhabi: [-8, -8, "end"], alain: [8, 5, "start"], muscat: [0, 22, "middle"]
  };
  const FOCUS = ["SAU", "KWT", "BHR", "QAT", "ARE", "OMN"];
  function initMap() {
    const el = $("#map");
    el.className = "geomap";
    const slot = el.querySelector(".mapslot");
    if (slot) {   /* map drawn at build time (kit/prerender_cal.py): the outlines arrive after the panel, so the page answers at once */
      bindMap(el);
      const put = () => requestAnimationFrame(() => { slot.outerHTML = window.MAP_SVG; paintMap(); updateMarkers(); });
      if (window.MAP_SVG) put();
      else { const sc = document.createElement("script"); sc.src = el.dataset.src; sc.async = true; sc.onload = put; document.head.appendChild(sc); }
      return;
    }
    const R = G.regions;
    const regionZone = {};
    Object.entries(ZREG).forEach(([z, list]) => list.forEach(code => { regionZone[code] = z; }));
    let svg = `<svg viewBox="0 0 ${G.W} ${G.H}" role="img" aria-label="Map of Saudi Arabia and the Gulf states with allergy zones. Choose a zone or a city.">
      <defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#efebe2"/><line x1="0" y1="0" x2="0" y2="8" stroke="#d6cfbf" stroke-width="3"/></pattern>${Object.values(ZCUT).map(c => `<clipPath id="clip-${c.within}"><path d="${R[c.within].d}"/></clipPath>`).join("")}</defs>
      <rect class="sea-bg" x="0" y="0" width="${G.W}" height="${G.H}"/>`;
    Object.entries(G.countries).forEach(([c, d]) => { if (!["SAU","KWT","BHR","QAT","ARE","OMN"].includes(c)) svg += `<path class="nb" d="${d}"/>`; });
    // provinces
    Object.entries(R).forEach(([code, r]) => {
      const z = regionZone[code], zc = z ? zoneById[z] : null;
      const title = `${r.n} — ${r.ar}${zc ? " · " + zc.name : " · no published data"}`;
      svg += zc
        ? `<path class="zone prov" data-z="${z}" data-r="${code}" d="${r.d}" style="--zc:${zc.color}" tabindex="-1"><title>${esc(title)}</title></path>`
        : `<path class="prov nodata" d="${r.d}"><title>${esc(title)}</title></path>`;
    });
    // split zones
    Object.entries(ZCUT).forEach(([z, c]) => {
      const zc = zoneById[z];
      svg += `<path class="zone cut" data-z="${z}" d="${poly(c.pts)}" clip-path="url(#clip-${c.within})" style="--zc:${zc.color}"><title>${esc(zc.name)} — ${esc(zc.ar)}</title></path>`;
    });
    Object.entries(G.countries).forEach(([c, d]) => { if (["SAU","KWT","BHR","QAT","ARE","OMN"].includes(c)) svg += `<path class="border" d="${d}"/>`; });
    const sl = (lon, lat, t, rot) => { const [x, y] = P(lon, lat); return `<text class="sealbl" x="${x}" y="${y}" transform="rotate(${rot || 0} ${x} ${y})">${t}</text>`; };
    svg += sl(36.6, 23.0, "Red Sea · البحر الأحمر", -58) + sl(50.9, 29.2, "Arabian Gulf · الخليج العربي", 38) + sl(57.2, 17.2, "Arabian Sea · بحر العرب", 0);
    PLACES.forEach(p => {
      if (!p.ll || !hasData(p.id)) return;
      const [x, y] = P(p.ll[1], p.ll[0]);
      const [dx, dy, a] = LBL[p.id] || [9, 4, "start"];
      const z = zoneById[p.zone];
      svg += `<g class="pt" data-p="${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)}" style="--zc:${z.color}">
        <title>${esc(p.name)} — ${esc(p.ar)}</title>
        <circle class="hit" cx="${x}" cy="${y}" r="16"/><circle class="dot" cx="${x}" cy="${y}" r="6"/>
        <text class="lbl" x="${x + dx}" y="${y + dy}" text-anchor="${a}">${esc(p.name.replace(" / Dhahran", ""))}</text></g>`;
    });
    svg += `</svg>`;
    svg += `<div class="mbar">
      <button class="play" id="playBtn" aria-label="Play months">▶</button>
      <input type="range" id="monthRange" min="0" max="11" step="1" value="${state.month}" aria-label="Month">
      <output id="monthOut">${MFULL[state.month]}</output>
    </div>
    <div class="mticks" aria-hidden="true">${M.map(m => `<span>${m[0]}</span>`).join("")}</div>
    <div class="heatkey" id="heatKey"></div>`;
    svg += `<div class="zlegend">${ZONES.map(z => `<button class="zchip" data-z="${z.id}" style="--zc:${z.color}"><i></i><span>${esc(z.name)}</span><span class="ar" lang="ar">${esc(z.ar)}</span></button>`).join("")}<span class="zchip nodatakey"><i></i>No published data</span></div>`;
    el.innerHTML = svg;
    bindMap(el);
  }
  function bindMap(el) {
    const act = e => {
      const pt = e.target.closest(".pt"), zn = e.target.closest("[data-z]");
      if (pt) { go("#/place/" + pt.dataset.p); scrollPanelOnMobile(); }
      else if (zn) { go("#/zone/" + zn.dataset.z); scrollPanelOnMobile(); }
    };
    el.addEventListener("click", act);
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); act(e); } });
  }
  /* ---------- month heat ---------- */
  const HEAT = ["#fbf3dc", "#f6d58e", "#eea64c", "#d9692b", "#a93a1f"];
  /* (i) beside each plant: a card with its names, family, cross-reactivity and what the site holds on it */
  function infoBtn(text) {
    if (!namesFor(text).length) return "";
    return `<button type="button" class="pinfo" data-info="${esc(text)}" aria-label="About ${esc(text)}" title="About this plant">i</button>`;
  }
  function plantInfoHTML(text) {
    const ns = namesFor(text);
    let h = `<div class="pdh"><h2>${esc(text)}</h2><button type="button" class="pdx" data-pdclose aria-label="Close">×</button></div><div class="pdb">`;
    ns.forEach(n => {
      const famId = FAMILY[n.id], fam = famId && famId !== n.id ? NAMES.find(x => x.id === famId) : null;
      const seasons = rowsForPlant(n.id).length;
      const sens = SENS.filter(r => namesFor(r.a).some(x => x.id === n.id)).length;
      h += `<section class="pds"><h3>${esc(n.sci)}</h3>`;
      if (n.ar) h += `<p class="pdar"><span lang="ar" dir="rtl">${esc(n.ar)}</span> <span class="gen">general Arabic name</span></p>`;
      if (n.local.length) h += `<p class="pdl">Local names</p><ul class="pdlist">${n.local.map(l => `<li><span lang="ar" dir="rtl" class="arw">${esc(l.ar || "")}</span>${l.lat ? ` <i>${esc(l.lat)}</i>` : ""} · ${esc(l.where)} · ${srcLink(l.src, l.url)}</li>`).join("")}</ul>`;
      if (fam) h += `<p><span class="pdk">Family</span> ${esc(fam.sci)}</p>`;
      h += `<p class="pdn"><span><b>${seasons}</b> season record${seasons === 1 ? "" : "s"}</span><span><b>${sens}</b> sensitization result${sens === 1 ? "" : "s"}</span></p>`;
      const cr = crossFor([n.id]);
      if (cr.length) h += `<p class="pdl">Cross-reactivity</p>` + cr.map(c => `<div class="pdc"><b>${esc(c.title)}</b><p>${esc(c.text)}</p></div>`).join("");
      if (NAMES.some(x => x.id === n.id)) h += `<a class="pagelink pdgo" href="#/plant/${n.id}" data-pdclose>Open the full allergen page →</a>`;
      h += `</section>`;
    });
    return h + `</div>`;
  }
  function rowsForPlant(id) { return SEASONS.filter(r => namesFor(r.t).some(n => n.id === id)); }
  function zoneHeat(zid, m) {
    const pids = new Set(placesInZone(zid).map(p => p.id));
    let rows = SEASONS.filter(r => r.p.some(x => pids.has(x)));
    if (state.kind === "plant") {
      rows = rows.filter(r => namesFor(r.t).some(n => n.id === state.id));
      const ls = rows.map(r => level(r, m)).filter(l => l != null);
      if (!ls.length) return { bucket: null, text: "not reported this month" };
      const l = Math.max(...ls);
      return { bucket: l, text: ["none", "low", "moderate", "high", "peak"][l] + " (highest level reported)" };
    }
    rows = rows.filter(r => r.g !== "fungus");
    const withM = rows.filter(r => r.v[m] != null);
    if (!withM.length) return { bucket: null, text: "no monthly pollen data" };
    const high = new Set(withM.filter(r => level(r, m) >= 3).map(r => plantLabel([r])));
    const n = high.size;
    return { bucket: n === 0 ? 0 : n === 1 ? 1 : n === 2 ? 2 : n <= 4 ? 3 : 4, text: n ? `${n} pollen type${n > 1 ? "s" : ""} high: ${[...high].slice(0, 6).join(", ")}${n > 6 ? "…" : ""}` : "no pollen type high" };
  }
  function paintMap() {
    const heat = state.mapMode === "heat" || state.kind === "plant";
    const geo = $("#map");
    geo.classList.toggle("heatmode", heat);
    document.querySelectorAll(".mmode button").forEach(b => b.classList.toggle("on", b.dataset.mode === (heat ? "heat" : "zones")));
    $("#monthRange").value = state.month; $("#monthOut").textContent = MFULL[state.month];
    const cache = {};
    document.querySelectorAll(".zone").forEach(t => {
      const z = t.dataset.z;
      const title = t.querySelector("title");
      if (!t.dataset.t0) t.dataset.t0 = title ? title.textContent : "";
      if (!heat) { t.style.fill = ""; if (title) title.textContent = t.dataset.t0; return; }
      const h = cache[z] || (cache[z] = zoneHeat(z, state.month));
      t.style.fill = h.bucket == null ? "url(#hatch)" : HEAT[h.bucket];
      if (title) title.textContent = `${zoneById[z].name} — ${MFULL[state.month]}: ${h.text}`;
    });
    const key = $("#heatKey");
    if (!heat) { key.innerHTML = ""; return; }
    key.innerHTML = state.kind === "plant"
      ? `<b>${esc(plantName(state.id))}</b> in ${MFULL[state.month]}: ${["none", "low", "moderate", "high", "peak"].slice(1).map((t, i) => `<span><i style="background:${HEAT[i + 1]}"></i>${t}</span>`).join("")}<span><i class="hk-na"></i>not reported</span>`
      : `Pollen types at a high or peak level in ${MFULL[state.month]}: ${["0", "1", "2", "3–4", "5+"].map((t, i) => `<span><i style="background:${HEAT[i]}"></i>${t}</span>`).join("")}<span><i class="hk-na"></i>no monthly data</span>`;
  }
  let playTimer = null;
  function stopPlay() { if (playTimer) { clearInterval(playTimer); playTimer = null; $("#playBtn").textContent = "▶"; $("#playBtn").setAttribute("aria-label", "Play months"); } }
  function setMonth(m) { state.month = m; paintMap(); renderPanel(); }
  function initMonthBar() {
    $("#monthRange").addEventListener("input", e => { stopPlay(); setMonth(+e.target.value); });
    $("#playBtn").addEventListener("click", () => {
      if (playTimer) return stopPlay();
      $("#playBtn").textContent = "❚❚"; $("#playBtn").setAttribute("aria-label", "Pause");
      playTimer = setInterval(() => setMonth((state.month + 1) % 12), 1300);
      setMonth((state.month + 1) % 12);
    });
    document.querySelectorAll(".mmode button").forEach(b => b.addEventListener("click", () => {
      stopPlay(); state.mapMode = b.dataset.mode;
      if (state.kind === "plant" && b.dataset.mode === "zones") { go("#/country/sa"); return; }
      paintMap();
    }));
  }

  function updateMarkers() {
    const zone = currentZone();
    const pids = new Set(currentPlaces());
    const ksa = state.kind === "country";
    document.querySelectorAll(".zone").forEach(t => t.classList.toggle("on", ksa
      ? (state.id === "all" || (t.dataset.r ? t.dataset.r.startsWith("SA-") : t.dataset.z === "redsea"))
      : t.dataset.z === zone));
    document.querySelectorAll(".zchip").forEach(t => t.classList.toggle("on", t.dataset.z === zone));
    document.querySelectorAll(".pt").forEach(g => {
      const sel = state.kind === "place" && g.dataset.p === state.id;
      g.classList.toggle("sel", sel);
      g.classList.toggle("inscope", !sel && pids.has(g.dataset.p));
      if (sel) g.parentNode.appendChild(g);
    });
    paintMap();
  }
  function scrollPanelOnMobile() {
    if (window.matchMedia("(max-width: 979px)").matches) setTimeout(() => $("#panel").scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  /* ---------- search ---------- */
  const norm = t => String(t).toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
    .replace(/(^|\s)ال/g, "$1").replace(/[()،,؛:;.]/g, " ").replace(/\s+/g, " ").trim();
  let SINDEX = null;
  function buildIndex() {
    SINDEX = NAMES.map(n => {
      const names = [n.sci, n.ar || "", ...n.local.flatMap(l => String(l.ar || "").split(/[،,؛]\s*/).concat(l.lat ? String(l.lat).split(/,\s*/) : [])
        .map(x => x.replace(/^.*?:\s*/, "").trim()).filter(Boolean).map(x => l.other ? `${x} — ${l.where}` : x))]
        .map(x => x.replace(/^.*?:\s*/, "").trim()).filter(Boolean);
      // also taxon strings from the data that map to this entry
      SEASONS.forEach(r => { if (namesFor(r.t).some(x => x.id === n.id) && !names.includes(r.t)) names.push(r.t); });
      SENS.forEach(r => { if (namesFor(r.a).some(x => x.id === n.id) && !names.includes(r.a)) names.push(r.a); });
      return { n, names, keys: names.map(norm) };
    }).filter(e => plantHasData(e.n.id));
  }
  function plantHasData(id) {
    const re = NAMES.find(n => n.id === id).re;
    return SEASONS.some(r => namesFor(r.t).some(n => n.id === id)) || SENS.some(r => namesFor(r.a).some(n => n.id === id) || (r.note && re.test(r.note)));
  }
  function searchNames(q) {
    const nq = norm(q);
    if (nq.length < 2) return [];
    const out = [];
    SINDEX.forEach(e => {
      let best = -1, hit = "";
      e.keys.forEach((k, i) => {
        const words = k.split(" ");
        const sc = k === nq ? 3 : k.startsWith(nq) || words.some(w => w.startsWith(nq)) ? 2 : k.includes(nq) ? 1 : -1;
        if (sc > best) { best = sc; hit = e.names[i]; }
      });
      if (best >= 0) out.push({ e, best, hit });
    });
    return out.sort((a, b) => b.best - a.best || a.e.n.sci.localeCompare(b.e.n.sci)).slice(0, 8);
  }
  function plantName(id) { const n = NAMES.find(x => x.id === id); return n ? n.sci : id; }
  function initSearch() {
    buildIndex();
    const inp = $("#q"), box = $("#qres");
    let items = [], cur = -1;
    const close = () => { box.hidden = true; inp.setAttribute("aria-expanded", "false"); cur = -1; };
    const pick = i => { const it = items[i]; if (!it) return; close(); inp.value = ""; inp.blur(); state.tab = "seasons"; go("#/plant/" + it.e.n.id); scrollPanelOnMobile(); };
    const draw = () => {
      if (!items.length) { box.innerHTML = `<div class="qnone">No match. Try a scientific name (Salsola) or an Arabic name (ركب الجمل).</div>`; box.hidden = !inp.value.trim(); return; }
      box.innerHTML = items.map((it, i) => `<div class="qitem${i === cur ? " cur" : ""}" role="option" id="qo${i}" data-i="${i}" aria-selected="${i === cur}">
        <b>${esc(it.e.n.sci)}</b>${it.e.n.ar ? ` <span lang="ar" dir="rtl">${esc(it.e.n.ar)}</span>` : ""}
        ${norm(it.hit) !== norm(it.e.n.sci) && it.hit !== it.e.n.ar ? `<div class="qhit">matches: <span lang="ar" dir="auto">${esc(it.hit)}</span></div>` : ""}</div>`).join("");
      box.hidden = false; inp.setAttribute("aria-expanded", "true");
    };
    inp.addEventListener("input", () => { items = searchNames(inp.value); cur = items.length ? 0 : -1; draw(); });
    inp.addEventListener("keydown", e => {
      if (e.key === "ArrowDown") { e.preventDefault(); cur = Math.min(items.length - 1, cur + 1); draw(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); cur = Math.max(0, cur - 1); draw(); }
      else if (e.key === "Enter") { e.preventDefault(); pick(cur < 0 ? 0 : cur); }
      else if (e.key === "Escape") close();
    });
    box.addEventListener("mousedown", e => { const it = e.target.closest(".qitem"); if (it) { e.preventDefault(); pick(+it.dataset.i); } });
    inp.addEventListener("blur", () => setTimeout(close, 150));
  }

  /* ---------- pickers ---------- */
  function initPickers() {
    const ps = $("#placeSelect");
    ps.innerHTML = `<option value="" disabled hidden>Allergen view — choose an area</option><optgroup label="Country"><option value="country:sa">All Saudi Arabia</option><option value="country:all">Saudi Arabia + Gulf states</option></optgroup>` + ZONES.map(z => {
      const opts = placesInZone(z.id).filter(p => hasData(p.id) && p.ll)
        .map(p => `<option value="place:${p.id}">${esc(p.name)}</option>`).join("");
      return `<optgroup label="${esc(z.name)}"><option value="zone:${z.id}">All of ${esc(z.name)}</option>${opts}</optgroup>`;
    }).join("");
    ps.addEventListener("change", () => { const [k, id] = ps.value.split(":"); go(`#/${k}/${id}`); });
  }
  function syncPickers() {
    $("#placeSelect").value = state.kind === "plant" ? "" : `${state.kind}:${state.id}`;
  }

  /* ---------- panel ---------- */
  function noteClauses(note, re) {
    return String(note || "").split(/[;]\s*|,\s+(?=[A-Z])|\.\s+/).filter(c => re.test(c) && /\d/.test(c)).map(c => c.trim().replace(/\.$/, ""));
  }
  function crossFor(ids) { return CROSS.filter(c => c.ids.some(i => ids.includes(i))); }
  function renderCross(list) {
    if (!list.length) return `<p class="sub">No cross-reactivity note for this allergen yet.</p>`;
    return list.map(c => `<article class="study cross"><header><h3>${esc(c.title)}</h3></header>
      <div class="arn" lang="ar" dir="rtl">${esc(c.ar)}</div>
      <p>${esc(c.text)}</p><p class="use"><b>In practice:</b> ${esc(c.use)}</p>
      <ul class="refs">${c.refs.map(r => `<li><a href="${r.doi ? "https://doi.org/" + r.doi : "https://pubmed.ncbi.nlm.nih.gov/" + r.pmid + "/"}" target="_blank" rel="noopener">${esc(r.cite)}</a> — ${esc(r.title)}. <i>${esc(r.journal)}</i>${r.read === "abstract" ? ' <span class="gen">(summary based on the abstract)</span>' : ""}</li>`).join("")}</ul>
      ${reportLink("Cross-reactivity: " + c.title, "correction")}</article>`).join("");
  }
  const FAMILY = { salsola: "chenofam", chenopodium: "chenofam", amaranthus: "chenofam", atriplex: "chenofam", suaeda: "chenofam", bassia: "chenofam",
    cynodon: "grass", prosopis: "legum", acacia: "legum", juniperus: "cupressaceae", olea: "oleaceae", fraxinus: "oleaceae", artemisia: "compositae", ambrosia: "compositae" };
  function zoneGrid(rows, g) {
    const zrows = ZONES.map(z => {
      const pids = new Set(placesInZone(z.id).map(p => p.id));
      const zr = rows.filter(r => r.p.some(x => pids.has(x)) && hasMonths(r));
      return zr.length ? { z, zr } : null;
    }).filter(Boolean);
    if (!zrows.length) return "";
    let h = `<div class="zgrid"><div class="zg-h"></div>${M.map((m, i) => `<div class="zg-m${i === state.month ? " cur" : ""}" data-m="${i}" data-tip="Show ${MFULL[i]}">${m[0]}<span class="m2">${m.slice(1)}</span></div>`).join("")}`;
    zrows.forEach(({ z, zr }) => {
      h += `<a class="zg-z" href="#/zone/${z.id}"><i style="background:${z.color}"></i>${esc(z.name)}</a>` + M.map((m, i) => {
        const ls = zr.map(r => level(r, i)).filter(l => l != null);
        const cur = i === state.month ? " cur" : "";
        if (!ls.length) return `<span class="c na${cur}" data-m="${i}" data-tip="${MFULL[i]}: not reported"></span>`;
        const l = Math.max(...ls);
        return `<span class="c l${l}${cur}" style="background:rgba(${g.rgb},${ALPHA[l]})" data-m="${i}" data-tip="${esc(z.name)}, ${MFULL[i]}: ${LVL[l]} (level ${l} of 4)"></span>`;
      }).join("");
    });
    return h + "</div>";
  }
  function renderPlantPage() {
    const n = NAMES.find(x => x.id === state.id);
    const rows = rowsForPlant(n.id);
    const famId = FAMILY[n.id], fam = famId ? NAMES.find(x => x.id === famId) : null;
    const famRows = fam ? rowsForPlant(famId).filter(r => !rows.includes(r)) : [];
    const sensMain = SENS.filter(r => namesFor(r.a).some(x => x.id === n.id));
    const sensNote = SENS.filter(r => !sensMain.includes(r) && r.note && n.re.test(r.note))
      .map(r => ({ r, clauses: noteClauses(r.note, n.re) })).filter(x => x.clauses.length);
    const cross = crossFor([n.id]);
    const words = arWords(n);
    let h = `<div class="placehead"><h1>${esc(n.sci)} ${n.ar ? `<span class="arh" lang="ar" dir="rtl">${esc(n.ar)}</span>` : ""}</h1></div>`;
    if (words.length > 1) h += `<div class="arn big" lang="ar" dir="rtl">${words.slice(0, 14).map(esc).join(" · ")}${words.length > 14 ? " …" : ""}</div>`;
    const g = GROUPS.find(x => x.id === ((rows[0] || famRows[0] || {}).g)) || GROUPS[0];
    h += `<section class="now"><h2>When and where it is in the air</h2>`;
    const g1 = zoneGrid(rows, g), g2 = fam ? zoneGrid(famRows, g) : "";
    if (g1) h += g1 + `<p class="combonote">Highest level any study reports for this plant in each zone.</p>`;
    else h += `<p class="empty">No monthly air-sampling data name this plant itself.</p>`;
    if (g2) h += `<h3 class="famh">Family level: ${esc(fam.sci)}</h3>` + g2 + `<p class="combonote">Counts of the whole family, which may include this plant and its relatives.</p>`;
    h += `</section>`;
    const nSens = sensMain.length + sensNote.length;
    const tabs = [["seasons", "Seasons", rows.length + famRows.length], ["sens", "Sensitization", nSens], ["cross", "Cross-reactivity", cross.length], ["names", "Names", n.local.length]];
    if (!tabs.some(t => t[0] === state.tab)) state.tab = "seasons";
    h += `<div class="tabs" role="tablist">` + tabs.map(([id, name, c]) =>
      `<button role="tab" aria-selected="${state.tab === id}" data-tab="${id}" class="${state.tab === id ? "on" : ""}">${name}<span class="count">${c}</span></button>`).join("") + "</div>";
    if (state.tab === "seasons") {
      h += rows.length ? renderSeasons(rows) : `<p class="sub">No air-sampling records name this allergen itself.</p>`;
      if (famRows.length) h += `<h3 class="famh">Family-level records: ${esc(fam.sci)}</h3>` + renderSeasons(famRows);
    } else if (state.tab === "sens") {
      h += sensMain.length ? renderSensByAllergen(sensMain) : "";
      if (sensNote.length) {
        h += `<article class="study"><header><h3>Also reported inside other results</h3><span class="badge">${sensNote.length}</span></header>
          <p class="pop">These studies list this allergen among their other results. Each line keeps the study's own wording and denominator.</p>`;
        sensNote.forEach(({ r, clauses }) => {
          h += `<div class="bar"><span class="lab"><b>${esc(placeById[r.p].name)}</b> · ${citeLink(r.s)}${badges(r.s)}</span><span class="pct"></span>
            <span class="den">${clauses.map(esc).join(" · ")}</span><span class="den">${esc(r.pop)}, n = ${r.n} · ${esc(r.test)} · Denominator: ${esc(r.den)}</span></div>`;
        });
        h += `</article>`;
      }
      if (!nSens) h += `<p class="sub">No sensitization data for this allergen.</p>`;
    } else if (state.tab === "cross") {
      h += renderCross(cross);
    } else {
      h += `<div class="study">${arDetail(n.sci) || `<p class="sub">No published local name yet.</p>`}</div>`;
    }
    h += `<p class="reportline">${reportLink("Allergen page: " + n.sci, "correction", "Report an error on this page")} · ${reportLink("", "addition", "Suggest a study or a name")}</p>`;
    return h;
  }

  /* rows keep their opened part out of the page until someone opens them: far less to lay out on first view */
  let LAZY = new Map(), lazyN = 0;
  const lazy = fn => { const k = "z" + (++lazyN); LAZY.set(k, fn); return k; };
  document.addEventListener("toggle", e => {
    const d = e.target;
    if (!(d instanceof HTMLDetailsElement) || !d.open) return;
    const slot = d.querySelector(":scope > [data-lazy]");
    if (!slot) return;
    const fn = LAZY.get(slot.dataset.lazy); slot.removeAttribute("data-lazy");
    if (fn) slot.innerHTML = fn();
  }, true);
  let lastPanelSig = "";
  const panelSig = () => [state.kind, state.id, state.tab, state.scope, state.month, state.mapMode].join("|");
  const DISCLAIMER = `<p class="disclaimer">Reference tool built from studies published 1989–2025. It does not replace local testing or clinical judgement.</p>`;
  function renderPanel() {
    renderPanelInner();
    $("#panel").insertAdjacentHTML("beforeend", DISCLAIMER);
  }
  function renderPanelInner() {
    LAZY = new Map();
    lastPanelSig = panelSig();
    const panel = $("#panel");
    if (state.kind === "plant") { panel.innerHTML = renderPlantPage(); return; }
    const zone = zoneById[currentZone()] || null;
    const pids = currentPlaces();
    const rows = SEASONS.filter(r => r.p.some(x => pids.includes(x)));
    const sens = SENS.filter(r => pids.includes(r.p));
    const studyKeys = [...new Set([...rows.map(r => r.s), ...sens.map(r => r.s)])];

    let h = "";
    if (state.kind === "place") {
      const p = placeById[state.id];
      h += `<div class="placehead"><h1>${esc(p.name)} <span class="arh" lang="ar" dir="rtl">${esc(p.ar)}</span></h1><span class="zonetag"><i style="background:${zone.color}"></i>${esc(zone.name)} · ${esc(p.country)}</span></div>`;
      h += `<div class="scope" role="group" aria-label="Scope"><button data-scope="city" class="${state.scope === "city" ? "on" : ""}">This city</button><button data-scope="zone" class="${state.scope === "zone" ? "on" : ""}">Whole zone</button></div>`;
      if (p.note) h += `<div class="note"><b>Note:</b> ${esc(p.note)}</div>`;
    } else if (state.kind === "country") {
      const c = COUNTRY[state.id];
      h += `<div class="placehead"><h1>${esc(c.name)} <span class="arh" lang="ar" dir="rtl">${esc(c.ar)}</span></h1></div>`;
      h += `<p class="sub">${esc(c.note)}</p>`;
    } else {
      const names = placesInZone(zone.id).filter(p => p.ll && hasData(p.id)).map(p => p.name).join(", ");
      h += `<div class="placehead"><h1>${esc(zone.name)} <span class="arh" lang="ar" dir="rtl">${esc(zone.ar)}</span></h1><span class="zonetag"><i style="background:${zone.color}"></i>Zone</span></div>`;
      h += `<p class="sub">${esc(zone.note)} Includes: ${esc(names)}.</p>`;
      placesInZone(zone.id).filter(p => p.note).forEach(p => { h += `<div class="note"><b>${esc(p.name)}:</b> ${esc(p.note)}</div>`; });
    }

    // In season now
    const hot = [];
    rows.forEach(r => { const l = level(r, state.month); if (l != null && l >= 3) hot.push(r); });
    const seen = new Set();
    const hotItems = hot.filter(r => { const k = plantKey(r.t); if (seen.has(k)) return false; seen.add(k); return true; });
    h += `<section class="now"><h2>High in ${MFULL[state.month]}</h2>`;
    if (hotItems.length) {
      h += "<ul>" + hotItems.map(r => {
        const g = GROUPS.find(x => x.id === r.g);
        const ar = namesFor(r.t).map(n => n.ar || (n.local[0] && n.local[0].ar)).filter(Boolean)[0];
        const label = multi() ? plantLabel(rows.filter(x => plantKey(x.t) === plantKey(r.t))) : r.t;
        return `<li><a href="#" data-open="${r.id}"><i style="background:rgb(${g.rgb})"></i>${esc(label)}${ar ? ` <span class="archip" lang="ar" dir="rtl">${esc(ar)}</span>` : ""}</a></li>`;
      }).join("") + "</ul>";
    } else {
      h += `<p class="empty">No study in this selection reports a high or peak level for ${MFULL[state.month]}.${!multi() ? " Try “Whole zone”." : ""}</p>`;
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
      h += `<div class="mhead">${M.map((m, i) => `<span class="${i === state.month ? "cur" : ""}" data-m="${i}" data-tip="Show ${MFULL[i]}">${m[0]}<span class="m2">${m.slice(1)}</span></span>`).join("")}</div>`;
      if (!multi()) gr.forEach(r => { h += renderRow(r, g); });
      else {
        const byKey = new Map();
        gr.forEach(r => { const k = plantKey(r.t); if (!byKey.has(k)) byKey.set(k, []); byKey.get(k).push(r); });
        [...byKey.values()].sort((a, b) => b.length - a.length || plantLabel(a).localeCompare(plantLabel(b)))
          .forEach(list => { h += list.length === 1 ? renderRow(list[0], g) : renderPlantCard(list, g); });
      }
      h += "</div>";
    });
    return h;
  }

  function plantKey(t) {
    const ns = namesFor(t);
    return ns.length === 1 ? ns[0].id : String(t).toLowerCase();
  }
  function plantLabel(list) {
    const count = {};
    list.forEach(r => { count[r.t] = (count[r.t] || 0) + 1; });
    return Object.entries(count).sort((a, b) => b[1] - a[1] || a[0].length - b[0].length)[0][0];
  }
  function renderPlantCard(list, g) {
    const label = plantLabel(list);
    const places = [...new Set(list.flatMap(r => r.p))].map(x => placeById[x].name);
    const withMonths = list.filter(hasMonths);
    let strip = "";
    if (withMonths.length) {
      strip = `<div class="strip combo" role="img" aria-label="Highest level reported by any study, by month">` + M.map((m, i) => {
        const ls = withMonths.map(r => level(r, i)).filter(l => l != null);
        const cur = i === state.month ? " cur" : "";
        if (!ls.length) return `<span class="c na${cur}" data-m="${i}" data-tip="${MFULL[i]}: not reported"></span>`;
        const l = Math.max(...ls);
        return `<span class="c l${l}${cur}" style="background:rgba(${g.rgb},${ALPHA[l] || 0.06})" data-m="${i}" data-tip="${MFULL[i]}: ${LVL[l]} — highest level (${l} of 4) across ${ls.length} record${ls.length > 1 ? "s" : ""}"></span>`;
      }).join("") + "</div>";
    }
    return `<details class="row pcard"><summary>
      <div class="rl"><span class="tx">${esc(label)}${infoBtn(label)}</span><span class="meta">${list.length} records · ${places.length} place${places.length > 1 ? "s" : ""} ▾</span></div>
      ${arLine(label)}${strip}
      <div class="combonote">${withMonths.length ? "Combined: highest level any study reports for each month. " : ""}${esc(places.join(", "))}</div></summary>
      <div class="subrows" data-lazy="${lazy(() => list.map(r => renderRow(r, g, true)).join("") +
        (NAMES.some(n => n.id === plantKey(list[0].t)) ? `<a class="pagelink" href="#/plant/${plantKey(list[0].t)}">Open the full allergen page (sensitization, cross-reactivity, names) →</a>` : ""))}"></div></details>`;
  }

  function renderRow(r, g, sub) {
    const s = STUDIES[r.s];
    const placeNames = r.p.map(x => placeById[x].name).join(", ");
    const where = multi() && !sub ? placeNames + " · " : "";
    let body;
    if (hasMonths(r)) {
      body = `<div class="strip" role="img" aria-label="${esc(r.t)} by month: ${M.map((m, i) => m + " " + (r.v[i] == null ? "not reported" : r.v[i])).join(", ")}">` +
        r.v.map((x, i) => {
          const l = level(r, i);
          const cur = i === state.month ? " cur" : "";
          if (l == null) return `<span class="c na${cur}" data-m="${i}" data-tip="${MFULL[i]}: not reported"></span>`;
          const txt = cellText(r, i) || (typeof x === "string" && !/^\++$/.test(x) ? "" : "");
          return `<span class="c l${l}${cur}" style="background:rgba(${g.rgb},${ALPHA[l] || 0.06})" data-m="${i}" data-tip="${esc(measureTip(r, i))}">${esc(txt)}</span>`;
        }).join("") + "</div>";
    } else {
      body = `<div class="textonly">${esc(r.pk)}</div>`;
    }
    return `<details class="row" id="${r.id}"><summary>
      <div class="rl"><span class="tx">${esc(sub ? placeNames : r.t)}${sub ? "" : infoBtn(r.t)}</span><span class="meta">${sub ? `<span class="subtx">${esc(r.t)}</span> · ` : ""}${esc(where)}${esc(s.cite)}${badges(r.s)}</span></div>
      ${sub ? "" : arLine(r.t)}${body}</summary>
      <div class="detail" data-lazy="${lazy(() => `
        <dl>
          ${namesFor(r.t).length ? `<dt>Arabic names</dt><dd>${arDetail(r.t)}</dd>` : ""}
          <dt>Measure</dt><dd>${esc(r.m)}${r.m === "Class" ? " (+ 1–10, ++ 11–25, +++ 26–50, ++++ &gt;50 grains/m³)" : ""}</dd>
          ${hasMonths(r) ? `<dt>Season</dt><dd>${esc(r.pk)}</dd>` : ""}
          <dt>Sampled</dt><dd>${esc(r.yr)}</dd>
          <dt>Method</dt><dd>${esc(r.meth)}</dd>
          <dt>Source</dt><dd>${citeLink(r.s)} — ${esc(s.title)}. <i>${esc(s.journal)}</i></dd>
          ${r.n ? `<dt>Note</dt><dd>${esc(r.n)}</dd>` : ""}
          ${s.flag ? `<dt>Caution</dt><dd>${esc(s.flag)}</dd>` : ""}
          ${crossFor(namesFor(r.t).map(x => x.id)).length ? `<dt>Cross-reactivity</dt><dd>${crossFor(namesFor(r.t).map(x => x.id)).map(c => `<a href="#/plant/${c.ids.find(i => namesFor(r.t).some(x => x.id === i))}/cross">${esc(c.title)}</a>`).join("<br>")}</dd>` : ""}
        </dl>
        <div class="reportline">${reportLink(`${r.t} — ${r.p.map(x => placeById[x].name).join(", ")} — ${s.cite}`, "correction", "Report a problem with this record")}</div>
`)}"></div></details>`;
  }

  function renderSensByAllergen(sens) {
    let h = `<div class="caveat"><b>Read each line on its own.</b> Studies used different patients, tests and denominators (all patients tested, or only those who reacted), so a higher bar is not a higher rate in that place. Each line states its denominator.</div>`;
    const byKey = new Map();
    sens.forEach(r => { const k = plantKey(r.a); if (!byKey.has(k)) byKey.set(k, []); byKey.get(k).push(r); });
    [...byKey.values()].sort((a, b) => b.length - a.length).forEach(list => {
      const label = plantLabel(list.map(r => ({ t: r.a })));
      list.sort((a, b) => b.pct - a.pct);
      h += `<article class="study"><header><h3>${esc(label)}</h3><span class="badge">${list.length} result${list.length > 1 ? "s" : ""}</span></header>${arLine(label, 4)}`;
      list.forEach(r => {
        const s = STUDIES[r.s];
        h += `<div class="bar"><span class="lab"><b>${esc(placeById[r.p].name)}</b> · ${citeLink(r.s)}${badges(r.s)}${r.a !== label ? ` <span class="gen">(${esc(r.a)})</span>` : ""}</span><span class="pct">${r.pct}%</span>
          <span class="track"><span class="fill" style="width:${Math.min(100, r.pct)}%;display:block"></span></span>
          <span class="den">${esc(r.pop)}, n = ${r.n} · ${esc(r.test)} · Denominator: ${esc(r.den)}</span>
          ${r.note || s.flag ? `<details class="more"><summary>More from this study</summary>${r.note ? esc(r.note) : ""}${s.flag ? ` <span class="gen">Caution: ${esc(s.flag)}</span>` : ""}</details>` : ""}</div>`;
      });
      h += "</article>";
    });
    return h;
  }
  function renderSens(sens) {
    if (!sens.length) return `<p class="sub">No published sensitization data for this selection.</p>`;
    if (multi()) return renderSensByAllergen(sens);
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
        h += `<div class="bar"><span class="lab">${esc(r.a)}${arLine(r.a, 3)}</span><span class="pct">${r.pct}%</span>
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
  function renderNames() {
    const rows = NAMES.filter(n => n.ar || n.local.length);
    $("#view-names").innerHTML = `<h1>Arabic names <span class="arh" lang="ar" dir="rtl">الأسماء العربية والمحلية</span></h1>
      <p>Arabic and local names for the plants and allergens on this site. <b>Local names</b> are given only where a published source prints them, with the place and the source. A <b>general Arabic name</b> is the usual Arabic botanical name and has no single source.</p>
      <p class="sub">Local names vary from place to place, and one name can cover several plants (for example حمض covers many salt-bushes). Check the species before you rely on a local name.</p>
      <input class="search" id="nmSearch" type="search" placeholder="Filter by scientific or Arabic name" aria-label="Filter names">
      <ul class="slist" id="nmList">${rows.map(n => `<li><div class="t">${esc(n.sci)}${n.ar ? ` — <span lang="ar" dir="rtl" class="arw">${esc(n.ar)}</span>` : ""}</div>
        ${n.local.length ? `<ul class="loc">${n.local.map(l => `<li><span lang="ar" dir="rtl" class="arw">${esc(l.ar || "")}</span>${l.lat ? ` <i>${esc(l.lat)}</i>` : ""} · ${esc(l.where)} · ${srcLink(l.src, l.url)}${l.note ? ` <span class="gen">${esc(l.note)}</span>` : ""}</li>`).join("")}</ul>` : `<div class="j">No published local name found yet.</div>`}</li>`).join("")}</ul>
      <h2>Sources of names</h2>
      <ul>${Object.values(NSRC).map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.cite)}</a> — ${esc(s.by)}</li>`).join("")}</ul>`;
    $("#nmSearch").addEventListener("input", e => {
      const q = e.target.value.toLowerCase();
      document.querySelectorAll("#nmList > li").forEach(li => { li.hidden = q && !li.textContent.toLowerCase().includes(q); });
    });
  }
  function renderAbout() {
    $("#view-about").innerHTML = `<h1>About this tool</h1>
      <p>A quick reference for allergy practitioners in Saudi Arabia and the Gulf. It brings together what published studies report about <b>when</b> pollen and mould spores are in the air, and <b>how often</b> patients in each area are sensitized to them.</p>
      <h2>How to use it</h2>
      <ul>
        <li><b>Search</b> any allergen by its scientific, Arabic or local name (for example Salsola, الحرض or ركب الجمل). Its page shows when and where it is in the air, sensitization results, cross-reactivity notes and all its names.</li>
        <li>Move the <b>month slider</b> under the map, or press ▶, to colour the zones by how many pollen types are high that month. On an allergen page the map shows that allergen alone.</li>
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
      <h2>Corrections and suggestions</h2>
      <p>Every record has a <b>⚑ Report a problem</b> link, and the footer has links to report an error or suggest a study or a name. They open a short form on GitHub (a free GitHub account is needed). Please include the DOI, PMID or page of the source.</p>
      <h2>Disclaimer</h2>
      <p>This is a summary of published research for clinicians. It is not a substitute for local testing, clinical history or judgement.</p>
      <p class="sub">Data version: evidence sheet revision 17 (December 2026).</p>`;
  }

  /* ---------- router ---------- */
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
  function route() {
    const parts = location.hash.replace(/^#\/?/, "").split("/");
    const page = parts[0] || "";
    const views = { map: $("#view-map"), sources: $("#view-sources"), names: $("#view-names"), about: $("#view-about") };
    let nav = "map";
    if (page === "sources") nav = "sources";
    else if (page === "about") nav = "about";
    else if (page === "names") nav = "names";
    else if (page === "place" && placeById[parts[1]]) {
      if (!(state.kind === "place" && state.id === parts[1])) state.scope = "city";
      state.kind = "place"; state.id = parts[1];
    } else if (page === "zone" && zoneById[parts[1]]) { state.kind = "zone"; state.id = parts[1]; }
    else if (page === "country" && COUNTRY[parts[1]]) { state.kind = "country"; state.id = parts[1]; }
    else if (page === "plant" && NAMES.some(n => n.id === parts[1])) {
      if (parts[2]) state.tab = parts[2];
      else if (!(state.kind === "plant" && state.id === parts[1])) state.tab = "seasons";
      state.kind = "plant"; state.id = parts[1];
    }
    Object.entries(views).forEach(([k, el]) => { el.hidden = k !== nav; });
    document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("on", a.dataset.nav === nav));
    if (nav === "map") {
      if (state.kind !== "plant" && page !== "") { /* keep chosen map mode */ }
      syncPickers(); updateMarkers();
      if (panelSig() !== lastPanelSig || !$("#panel").childElementCount) renderPanel();
      document.title = (state.kind === "place" ? placeById[state.id].name : state.kind === "zone" ? zoneById[state.id].name : state.kind === "plant" ? plantName(state.id) : COUNTRY[state.id].name) + " · Gulf Allergen Calendar";
    } else {
      document.title = ({ sources: "Sources", names: "Arabic names", about: "About" }[nav]) + " · Gulf Allergen Calendar";
      window.scrollTo(0, 0); const mn = $("main"); if (mn) mn.scrollTop = 0;
    }
  }

  /* ---------- events ---------- */
  /* month cells and month headings: click picks that month; hover shows the measure */
  function keepPanel(fn) {
    const panel = $("#panel"), open = [...panel.querySelectorAll("details[open]")].map(d => d.id || d.querySelector(".tx")?.textContent);
    const top = panel.scrollTop, mc = $(".mapcol") ? $(".mapcol").scrollTop : 0, wy = window.scrollY;
    fn();
    panel.querySelectorAll("details").forEach(d => { if (open.includes(d.id || d.querySelector(".tx")?.textContent)) d.open = true; });
    panel.scrollTop = top; if ($(".mapcol")) $(".mapcol").scrollTop = mc; window.scrollTo(0, wy);
  }
  document.addEventListener("click", e => {
    const c = e.target.closest && e.target.closest("#panel [data-m]");
    if (!c) return;
    e.preventDefault(); e.stopPropagation(); hideTip();
    const m = +c.dataset.m;
    if (m === state.month) return;
    stopPlay(); keepPanel(() => setMonth(m));
  }, true);
  const pdlg = document.createElement("dialog"); pdlg.className = "pdlg"; pdlg.setAttribute("aria-label", "Plant details"); document.body.appendChild(pdlg);
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".pinfo");
    if (b) { e.preventDefault(); e.stopPropagation(); hideTip(); pdlg.innerHTML = plantInfoHTML(b.dataset.info); pdlg.showModal(); return; }
    if (e.target === pdlg) { pdlg.close(); return; }
    const x = e.target.closest && e.target.closest("[data-pdclose]");
    if (x && pdlg.open) { if (x.tagName !== "A") e.preventDefault(); pdlg.close(); }
  }, true);
  const tip = document.createElement("div"); tip.className = "ctip"; tip.setAttribute("role", "tooltip"); tip.hidden = true; document.body.appendChild(tip);
  function hideTip() { if (!tip.hidden) tip.hidden = true; }
  document.addEventListener("pointerover", e => {
    const c = e.target.closest && e.target.closest("[data-tip]");
    if (!c || e.pointerType === "touch") { if (!c) hideTip(); return; }
    tip.textContent = c.dataset.tip; tip.hidden = false;
    const b = c.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    let x = b.left + b.width / 2 - tw / 2; x = Math.max(8, Math.min(x, innerWidth - tw - 8));
    let y = b.top - th - 8; if (y < 8) y = b.bottom + 8;
    tip.style.left = x + "px"; tip.style.top = y + "px";
  });
  document.addEventListener("scroll", hideTip, true);

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-tab],[data-scope],[data-open]");
    if (!t) return;
    if (t.dataset.tab) { state.tab = t.dataset.tab; renderPanel(); }
    else if (t.dataset.scope) { state.scope = t.dataset.scope; renderPanel(); updateMarkers(); }
    else if (t.dataset.open) {
      e.preventDefault();
      if (state.tab !== "seasons") { state.tab = "seasons"; renderPanel(); }
      const d = document.getElementById(t.dataset.open);
      if (d) { const pc = d.parentElement && d.parentElement.closest("details.pcard"); if (pc) pc.open = true; d.open = true; d.scrollIntoView({ behavior: "smooth", block: "center" }); }
    }
  });

  initPickers();
  initMap();
  initMonthBar();
  window.addEventListener("hashchange", route);
  route();
})();
