(() => {
  "use strict";

  // ---------- Constants ----------
  const START = 6 * 60;   // slider starts at 06:00
  const END = 23 * 60;    // and ends at 23:00
  const SNAP = 15;
  const KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  const DAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const WEEK = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const data = window.PERCH || { cafes: [] };
  const all = Array.isArray(data.cafes) ? data.cafes : [];
  const hasReal = all.some((c) => !c.example);
  const cafes = (hasReal ? all.filter((c) => !c.example) : all)
    .filter((c) => Number.isFinite(c.lat) && Number.isFinite(c.lng));

  // ---------- London time, always ----------
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London", year: "numeric", month: "numeric", day: "numeric",
    hour: "numeric", minute: "numeric", hourCycle: "h23",
  });
  function londonNow() {
    const p = {};
    for (const x of parts.formatToParts(new Date())) p[x.type] = x.value;
    return { y: +p.year, mo: +p.month, d: +p.day, min: (+p.hour % 24) * 60 + +p.minute };
  }
  function dateAt(offset) {
    const n = londonNow();
    const dt = new Date(Date.UTC(n.y, n.mo - 1, n.d + offset));
    return { wd: dt.getUTCDay(), d: dt.getUTCDate(), mo: dt.getUTCMonth() };
  }

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const snap = (m) => clamp(Math.round(m / SNAP) * SNAP, START, END);
  const floorSnap = (m) => clamp(Math.floor(m / SNAP) * SNAP, START, END);
  const pad = (n) => String(n).padStart(2, "0");
  const fmt = (m) => (m >= 1440 ? "midnight" : `${pad(Math.floor(m / 60))}:${pad(m % 60)}`);
  const toMin = (s) => { const [h, m] = String(s).split(":").map(Number); return h * 60 + (m || 0); };
  const pct = (m) => ((clamp(m, START, END) - START) / (END - START)) * 100;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));

  // ---------- Café logic ----------
  function intervals(c, key) {
    return ((c.hours && c.hours[key]) || []).map(([a, b]) => {
      const s = toMin(a);
      let e = toMin(b);
      if (e <= s) e += 1440;
      return [s, e];
    });
  }
  const isOpen = (c, key, m) => intervals(c, key).some(([s, e]) => m >= s && m < e);
  function laptopOK(c, key, m) {
    const l = c.laptop || {};
    if (l.unknown) return false; // laptop rule not known yet: never claim it is OK
    let ok = l.default !== false;
    for (const r of l.rules || []) {
      if (r.days && !r.days.includes(key)) continue;
      if (r.from && m < toMin(r.from)) continue;
      if (r.to && m >= toMin(r.to)) continue;
      ok = r.allowed !== false;
    }
    return ok;
  }
  const works = (c, key, m) => isOpen(c, key, m) && laptopOK(c, key, m);
  function until(c, key, m) {
    let t = m;
    while (t < 1440 && works(c, key, t)) t += 5;
    return t;
  }
  function reason(c, key, m, wd) {
    const iv = intervals(c, key);
    if (!iv.length) return `Closed on ${DAY[wd]}s`;
    if (!isOpen(c, key, m)) {
      const next = iv.filter(([s]) => s > m).sort((a, b) => a[0] - b[0])[0];
      if (next) return `Opens at ${fmt(next[0])}`;
      return `Closed at ${fmt(Math.max(...iv.map((x) => x[1])))}`;
    }
    if (c.laptop && c.laptop.unknown) return "Open, laptop rule to check";
    for (let t = m; t < 1440; t += 5) if (works(c, key, t)) return `Laptops from ${fmt(t)}`;
    let lastEnd = null;
    for (let t = 0; t < m; t += 5) if (works(c, key, t)) lastEnd = t + 5;
    if (lastEnd !== null) return `No laptops after ${fmt(lastEnd)}`;
    return `No laptops on ${DAY[wd]}s`;
  }
  // Times in a day when the café is open but laptops are not allowed, as text
  function noLaptopText(c, key) {
    if (c.laptop && c.laptop.unknown) return "";
    const iv = intervals(c, key);
    if (!iv.length) return "";
    const spans = [];
    let from = null;
    const lo = Math.min(...iv.map((x) => x[0]));
    const hi = Math.max(...iv.map((x) => x[1]));
    for (let t = lo; t <= hi; t += 5) {
      const bad = t < hi && isOpen(c, key, t) && !laptopOK(c, key, t);
      if (bad && from === null) from = t;
      if (!bad && from !== null) { spans.push([from, t]); from = null; }
    }
    if (!spans.length) return "";
    if (spans.length === 1 && spans[0][0] === lo && spans[0][1] === hi) return "No laptops";
    return "No laptops " + spans.map(([a, b]) => (b >= hi ? `after ${fmt(a)}` : `${fmt(a)}–${fmt(b)}`)).join(", ");
  }
  function hoursText(c, key) {
    const raw = (c.hours && c.hours[key]) || [];
    return raw.length ? raw.map(([a, b]) => `${a}–${b}`).join(", ") : "Closed";
  }

  // ---------- State ----------
  const state = { offset: 0, min: floorSnap(londonNow().min), followNow: true, open: null };
  const ctx = () => {
    const date = dateAt(state.offset);
    return { date, key: KEYS[date.wd], m: state.min };
  };

  // ---------- Elements ----------
  const $ = (id) => document.getElementById(id);
  const el = {
    dayLabel: $("dayLabel"), daySelect: $("daySelect"), time: $("time"), now: $("now"), count: $("count"),
    slider: $("slider"), fill: $("fill"), knob: $("knob"), empty: $("empty"), sheet: $("sheet"), scrim: $("scrim"),
  };

  // ---------- Header ----------
  function renderHead() {
    const { date, m } = ctx();
    let opts = "";
    for (let i = 0; i < 7; i++) {
      const d = dateAt(i);
      const label = i === 0 ? "Today" : i === 1 ? "Tomorrow" : `${DAY[d.wd]} ${d.d} ${MONTH[d.mo]}`;
      opts += `<option value="${i}"${i === state.offset ? " selected" : ""}>${label}</option>`;
    }
    el.daySelect.innerHTML = opts;
    el.dayLabel.textContent = state.offset === 0 ? "Today" : state.offset === 1 ? "Tomorrow" : `${DAY_SHORT[date.wd]} ${date.d}`;
    el.time.textContent = fmt(m);
    el.now.hidden = state.offset === 0 && state.followNow;
    el.fill.style.width = `${pct(m)}%`;
    el.knob.style.left = `${pct(m)}%`;
    el.slider.setAttribute("aria-valuenow", String(m));
    el.slider.setAttribute("aria-valuetext", fmt(m));
  }

  el.daySelect.addEventListener("change", () => {
    state.offset = +el.daySelect.value;
    state.followNow = false;
    render();
  });
  el.now.addEventListener("click", () => {
    state.offset = 0;
    state.min = floorSnap(londonNow().min);
    state.followNow = true;
    render();
  });

  // Slider
  function minFromX(x) {
    const r = el.slider.getBoundingClientRect();
    return snap(START + clamp((x - r.left) / r.width, 0, 1) * (END - START));
  }
  function setMin(m) {
    if (m === state.min) return;
    state.min = m;
    state.followNow = false;
    render();
  }
  let dragging = false;
  el.slider.addEventListener("pointerdown", (e) => {
    dragging = true;
    el.slider.classList.add("is-dragging");
    el.slider.setPointerCapture(e.pointerId);
    setMin(minFromX(e.clientX));
  });
  el.slider.addEventListener("pointermove", (e) => { if (dragging) setMin(minFromX(e.clientX)); });
  const stop = () => { dragging = false; el.slider.classList.remove("is-dragging"); };
  el.slider.addEventListener("pointerup", stop);
  el.slider.addEventListener("pointercancel", stop);
  el.slider.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: -SNAP, ArrowDown: -SNAP, ArrowRight: SNAP, ArrowUp: SNAP, PageDown: -60, PageUp: 60 }[e.key];
    if (step) { e.preventDefault(); setMin(clamp(state.min + step, START, END)); }
  });

  setInterval(() => {
    if (!state.followNow) return;
    const m = floorSnap(londonNow().min);
    if (m !== state.min) { state.min = m; render(); }
  }, 30000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && state.followNow) { state.min = floorSnap(londonNow().min); render(); }
  });

  // ---------- Map ----------
  let map = null;
  const pins = new Map();
  const markers = new Map();

  // Fronts that would overlap on screen are set side by side, like houses on a street
  let declutterQueued = false;
  function declutter() {
    declutterQueued = false;
    if (!map) return;
    const GAP = 6;
    const CELL = 150;          // screen cell used to group fronts above street level
    const STREET_ZOOM = 16.5;  // from here on every front is shown
    const W = map.getContainer().clientWidth;
    const { key, m } = ctx();
    const all = cafes.map((c) => {
      const el = pins.get(c.id);
      const p = map.project([c.lng, c.lat]);
      el.style.visibility = "";
      el._cluster = null;
      el.classList.remove("is-cluster");
      el.querySelector(".shop__count").textContent = "";
      return { c, el, id: c.id, x: p.x, y: p.y, w: el.offsetWidth, h: el.offsetHeight };
    });

    // 1. Above street level, fronts in the same screen cell fold into one front with a count
    let shown = all;
    if (map.getZoom() < STREET_ZOOM) {
      const score = (it) => (works(it.c, key, m) ? until(it.c, key, m) : -1);
      const cells = new Map();
      for (const it of all) {
        const k = `${Math.floor(it.x / CELL)}:${Math.floor(it.y / CELL)}`;
        if (!cells.has(k)) cells.set(k, []);
        cells.get(k).push(it);
      }
      shown = [];
      for (const g of cells.values()) {
        if (g.length === 1) { shown.push(g[0]); continue; }
        const lead = g.slice().sort((a, b) => score(b) - score(a))[0];
        g.forEach((it) => { if (it !== lead) it.el.style.visibility = "hidden"; });
        lead.el._cluster = g.map((it) => it.id);
        lead.el.classList.add("is-cluster");
        lead.el.querySelector(".shop__count").textContent = String(g.length);
        lead.ax = g.reduce((sum, it) => sum + it.x, 0) / g.length;
        lead.ay = g.reduce((sum, it) => sum + it.y, 0) / g.length;
        shown.push(lead);
      }
    }

    // 2. Whatever still touches is set side by side, like houses on a street
    shown.forEach((it) => { it.ax = it.ax ?? it.x; it.ay = it.ay ?? it.y; it.cx = it.ax; it.cy = it.ay; });
    shown.sort((a, b) => a.ax - b.ax);
    const sameRow = (a, b) => Math.abs(a.ay - b.ay) < (a.h + b.h) / 2;
    const hits = (a, b) => sameRow(a, b) && a.cx - a.w / 2 < b.cx + b.w / 2 + GAP && a.cx + a.w / 2 > b.cx - b.w / 2 - GAP;
    const placed = [];
    for (const it of shown) {
      let moved = true;
      let guard = 0;
      while (moved && guard++ < 100) {
        moved = false;
        for (const o of placed) {
          const next = o.cx + o.w / 2 + GAP + it.w / 2 + 0.5; // the half pixel keeps rounding from looping forever
          if (hits(it, o) && next > it.cx) { it.cx = next; moved = true; }
        }
      }
      placed.push(it);
    }
    const runs = [];
    for (const it of placed) {
      const run = runs.find((r) => r.some((o) => sameRow(o, it) && Math.abs(o.cx - it.cx) <= (o.w + it.w) / 2 + GAP + 1));
      if (run) run.push(it); else runs.push([it]);
    }
    for (const r of runs) {
      if (r.length > 1) {
        const mid0 = r.reduce((sum, it) => sum + it.ax, 0) / r.length;
        const width = r.reduce((sum, it) => sum + it.w, 0) + GAP * (r.length - 1);
        if (width > W - 16) {
          // Too many for one line: stack them in rows, like a little block of shops
          const perRow = Math.max(1, Math.floor((W - 16 + GAP) / (Math.max(...r.map((it) => it.w)) + GAP)));
          const baseY = Math.max(...r.map((it) => it.ay));
          for (let row = 0; row * perRow < r.length; row++) {
            const chunk = r.slice(row * perRow, (row + 1) * perRow);
            const total = chunk.reduce((sum, it) => sum + it.w, 0) + GAP * (chunk.length - 1);
            let left = Math.min(Math.max(mid0 - total / 2, 8), Math.max(8, W - 8 - total));
            for (const it of chunk) {
              it.cx = left + it.w / 2;
              it.cy = baseY - row * (it.h + GAP);
              left += it.w + GAP;
            }
          }
        } else {
          const shift = r.reduce((sum, it) => sum + it.ax - it.cx, 0) / r.length;
          r.forEach((it) => { it.cx += shift; });
          const left = Math.min(...r.map((it) => it.cx - it.w / 2));
          const right = Math.max(...r.map((it) => it.cx + it.w / 2));
          if ((left + right) / 2 >= 0 && (left + right) / 2 <= W) {
            const nudge = left < 8 ? 8 - left : right > W - 8 ? W - 8 - right : 0;
            r.forEach((it) => { it.cx += nudge; });
          }
        }
      }
    }

    // 3. Recentring a run can push it into its neighbour: a last sweep on the final spots
    //    moves any front that still touches another to the right of it
    const touches = (a, b) =>
      a.cy - a.h < b.cy + GAP && b.cy - b.h < a.cy + GAP &&
      a.cx - a.w / 2 < b.cx + b.w / 2 + GAP && a.cx + a.w / 2 > b.cx - b.w / 2 - GAP;
    const final = [];
    for (const it of shown.slice().sort((a, b) => a.cx - b.cx)) {
      let moved = true;
      let guard = 0;
      while (moved && guard++ < 100) {
        moved = false;
        for (const o of final) {
          const next = o.cx + o.w / 2 + GAP + it.w / 2 + 0.5;
          if (touches(it, o) && next > it.cx) { it.cx = next; moved = true; }
        }
      }
      final.push(it);
    }
    final.forEach((it) => markers.get(it.id).setOffset([Math.round(it.cx - it.x), Math.round(it.cy - it.y)]));
  }
  const queueDeclutter = () => { if (!declutterQueued) { declutterQueued = true; setTimeout(declutter, 16); } };
  const wide = () => window.matchMedia("(min-width: 900px)").matches;
  const front = (c, on) => `${c.facade}-${on ? "day" : "night"}.webp`;

  function quietMap() {
    for (const l of map.getStyle().layers || []) {
      const id = l.id.toLowerCase();
      try {
        if (l.type === "background") map.setPaintProperty(l.id, "background-color", "#F4F4F5");
        else if (l.type === "fill") map.setPaintProperty(l.id, "fill-color", id.includes("water") ? "#E6E7EA" : "#EFEFF1");
        else if (l.type === "line") map.setPaintProperty(l.id, "line-color", id.includes("water") ? "#E6E7EA" : "#FFFFFF");
        else if (l.type === "symbol") map.setLayoutProperty(l.id, "visibility", "none");
      } catch (_) { /* layer without that property */ }
    }
  }

  function padding() {
    return wide()
      ? { top: 90, bottom: 90, left: 480, right: 90 }
      : { top: 240, bottom: 80, left: 84, right: 84 };
  }

  function fit() {
    if (!map || !cafes.length) return;
    const b = new maplibregl.LngLatBounds();
    cafes.forEach((c) => b.extend([c.lng, c.lat]));
    map.fitBounds(b, { padding: padding(), maxZoom: 15, duration: 0 });
  }

  function initMap() {
    if (!window.maplibregl) return;
    const start = cafes.length
      ? {
          bounds: [
            [Math.min(...cafes.map((c) => c.lng)), Math.min(...cafes.map((c) => c.lat))],
            [Math.max(...cafes.map((c) => c.lng)), Math.max(...cafes.map((c) => c.lat))],
          ],
          fitBoundsOptions: { padding: padding(), maxZoom: 15 },
        }
      : { center: [-0.115, 51.515], zoom: 12.6 };
    map = new maplibregl.Map({
      container: "map",
      style: "https://tiles.openfreemap.org/styles/positron",
      ...start,
      attributionControl: { compact: true },
      dragRotate: false,
      pitchWithRotate: false,
      touchPitch: false,
    });
    map.touchZoomRotate.disableRotation();
    map.on("style.load", quietMap);
    // Fronts grow as you zoom in, like real buildings
    const sizeFronts = () => {
      const h = Math.round(Math.min(64, Math.max(34, 34 + (map.getZoom() - 11) * 15)));
      document.documentElement.style.setProperty("--fh", `${h}px`);
    };
    map.on("zoom", sizeFronts);
    sizeFronts();
    map.on("move", queueDeclutter);
    map.on("load", () => {
      fit();
      declutter();
      const a = document.querySelector(".maplibregl-ctrl-attrib");
      if (a) a.classList.remove("maplibregl-compact-show");
    });

    for (const c of cafes) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "shop";
      b.innerHTML = `<span class="shop__body"><img src="${front(c, true)}" alt="" decoding="async"></span><span class="shop__tag"></span><span class="shop__count"></span>`;
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        if (b._cluster) { zoomTo(b._cluster); return; }
        openSheet(c.id);
      });
      b.querySelector("img").addEventListener("load", queueDeclutter);
      const mk = new maplibregl.Marker({ element: b, anchor: "bottom" }).setLngLat([c.lng, c.lat]).addTo(map);
      pins.set(c.id, b);
      markers.set(c.id, mk);
    }
  }

  function renderPins() {
    const { key, m } = ctx();
    for (const c of cafes) {
      const b = pins.get(c.id);
      if (!b) continue;
      const on = works(c, key, m);
      const img = b.querySelector("img");
      const src = front(c, on);
      if (img.getAttribute("src") !== src) img.setAttribute("src", src);
      b.classList.toggle("is-off", !on);
      b.classList.toggle("is-untried", c.tried === false);
      b.classList.toggle("is-selected", state.open === c.id);
      b.style.zIndex = state.open === c.id ? "3" : on ? "2" : "1";
      const toCheck = !on && c.laptop && c.laptop.unknown && isOpen(c, key, m);
      b.querySelector(".shop__tag").textContent = on ? `until ${fmt(until(c, key, m))}` : toCheck ? "To check" : c.name;
      b.setAttribute("aria-label", on ? `${c.name}, laptops OK until ${fmt(until(c, key, m))}` : `${c.name}, not available`);
    }
  }

  // ---------- Sheet ----------
  function sheetHTML(c) {
    const { date, key, m } = ctx();
    const on = works(c, key, m);
    const state1 = on ? `Laptop until ${fmt(until(c, key, m))}` : reason(c, key, m, date.wd);
    const rows = WEEK.map((k) => {
      const wd = KEYS.indexOf(k);
      const rule = noLaptopText(c, k);
      return `<li class="${k === key ? "is-today" : ""}"><span class="d">${DAY_SHORT[wd]}</span><span>${esc(hoursText(c, k))}</span>${rule ? `<span class="rule">${esc(rule)}</span>` : ""}</li>`;
    }).join("");
    const notes = [["wifi", "Wifi"], ["sockets", "Sockets"], ["noise", "Noise"], ["coffee", "Coffee"]]
      .filter(([k]) => c[k])
      .map(([k, label]) => `<li><span class="k">${label}</span><span>${esc(c[k])}</span></li>`).join("");
    const dir = `https://maps.apple.com/?daddr=${c.lat},${c.lng}&q=${encodeURIComponent(c.name)}`;
    const where = [c.area, c.address].filter(Boolean).join(" · ");
    return `
      <button type="button" class="sheet__close" id="sheetClose" aria-label="Close">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
      <img class="sheet__front${on ? "" : " is-off"}" src="${front(c, on)}" alt="">
      <h2 class="sheet__name" id="sheetName">${esc(c.name)}</h2>
      <p class="sheet__state${on ? " is-on" : ""}">${esc(state1)}${c.example ? ' <span class="sheet__example">· Example</span>' : ""}</p>
      ${provenance(c)}
      <ul class="week">${rows}</ul>
      ${notes ? `<ul class="notes">${notes}</ul>` : ""}
      ${c.note ? `<p class="said">${esc(c.note)}</p>` : ""}
      <div class="where">
        <span class="where__addr">${esc(where)}</span>
        <a class="go" href="${dir}" target="_blank" rel="noopener">Directions</a>
      </div>`;
  }

  // Where the facts come from: never present found-online facts as tried ones
  function provenance(c) {
    if (c.tried !== false) return "";
    const lvl = c.laptop && c.laptop.level;
    const laptop = lvl === "stated" ? "laptop rule from the café" : lvl === "reported" ? "laptop info from reviews" : "laptop rule to check";
    return `<p class="sheet__source">Not tried yet · ${laptop}</p>`;
  }

  function zoomTo(ids) {
    const b = new maplibregl.LngLatBounds();
    ids.forEach((id) => { const c = cafes.find((x) => x.id === id); if (c) b.extend([c.lng, c.lat]); });
    // Groups are screen cells, so a small zoom can regroup them bigger: every tap goes at least two steps closer
    const cam = map.cameraForBounds(b, { padding: padding(), maxZoom: 17 });
    const zoom = Math.min(17, Math.max(cam ? cam.zoom : 0, map.getZoom() + 2));
    map.easeTo({ center: b.getCenter(), zoom, padding: padding(), duration: reduced ? 0 : 600 });
  }

  function openSheet(id) {
    state.open = id;
    render();
    const c = cafes.find((x) => x.id === id);
    if (map && c) {
      const p = padding();
      map.easeTo({ center: [c.lng, c.lat], padding: wide() ? p : { ...p, bottom: Math.round(window.innerHeight * 0.55) }, duration: reduced ? 0 : 500 });
    }
  }
  function closeSheet() {
    state.open = null;
    render();
  }
  el.scrim.addEventListener("click", closeSheet);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && state.open) closeSheet(); });

  function renderSheet() {
    const c = cafes.find((x) => x.id === state.open);
    if (!c) {
      el.sheet.classList.remove("is-open");
      el.sheet.hidden = true;
      el.scrim.hidden = true;
      return;
    }
    el.sheet.innerHTML = sheetHTML(c);
    el.sheet.hidden = false;
    el.scrim.hidden = false;
    void el.sheet.offsetWidth; // start the fade from the hidden state
    el.sheet.classList.add("is-open");
    $("sheetClose").addEventListener("click", closeSheet);
  }

  // ---------- Render ----------
  function render() {
    const { key, m } = ctx();
    renderHead();
    const n = cafes.filter((c) => works(c, key, m)).length;
    el.count.textContent = !cafes.length ? "" : n ? `${n} ${n === 1 ? "café" : "cafés"} for you` : "No café right now";
    el.empty.hidden = cafes.length > 0;
    renderPins();
    renderSheet();
    queueDeclutter();
  }

  initMap();
  render();
})();
