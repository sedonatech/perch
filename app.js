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

  // ---------- Street: where every front stands ----------
  // Everything is worked out on the map itself, never on the screen: the result depends on the
  // zoom alone, so moving the map carries every front along and changes neither place nor group.
  const GAP = 6;
  const CELL = 150;          // side of a grouping cell, in px, at the zoom its step stands for
  const STREET_ZOOM = 16.5;  // from here on every front is shown
  const HYST = 0.1;          // how far past a step the zoom must go before the groups change
  const STREET = 99;         // no grouping at all
  const GLIDE = 0.16;        // rough time for a front to reach its place, in seconds

  // The grouping step for a zoom, given the step in use: a hesitant pinch does not make groups flicker
  function levelFor(zoom, current) {
    const nearest = Math.min(16, Math.round(zoom));
    if (current == null) return zoom >= STREET_ZOOM ? STREET : nearest;
    if (current === STREET) return zoom < STREET_ZOOM - HYST ? nearest : STREET;
    if (zoom >= STREET_ZOOM + HYST) return STREET;
    if (Math.abs(zoom - current) > 0.5 + HYST) return nearest;
    return current;
  }

  // items: [{ wx, wy (place on the map, 0 to 1), w, h (size on screen), score }]
  // Returns, per item: { hidden, members, ax, ay (point of the map it is tied to), ox, oy (shift in px) }
  function streetLayout(items, zoom, level, W) {
    const scale = 512 * 2 ** zoom; // px per unit of map at this zoom
    const all = items.map((it, i) => ({
      i, x: it.wx * scale, y: it.wy * scale, w: it.w, h: it.h,
      ax: it.wx * scale, ay: it.wy * scale, cx: 0, cy: 0, members: null,
    }));
    const leadOf = new Array(items.length).fill(-1);

    // 1. Above street level, fronts in the same cell of the map fold into one front with a count.
    //    Cells are tied to the map and double from one step to the next: zooming in only ever
    //    splits a group, zooming out only ever merges two.
    let shown = all;
    if (level !== STREET) {
      const side = CELL / (512 * 2 ** level);
      const cells = new Map();
      for (const n of all) {
        const k = `${Math.floor(items[n.i].wx / side)}:${Math.floor(items[n.i].wy / side)}`;
        if (!cells.has(k)) cells.set(k, []);
        cells.get(k).push(n);
      }
      shown = [];
      for (const g of cells.values()) {
        if (g.length === 1) { shown.push(g[0]); continue; }
        let lead = g[0];
        for (const n of g) if (items[n.i].score > items[lead.i].score) lead = n;
        for (const n of g) if (n !== lead) leadOf[n.i] = lead.i;
        lead.members = g.map((n) => n.i);
        lead.ax = g.reduce((sum, n) => sum + n.x, 0) / g.length;
        lead.ay = g.reduce((sum, n) => sum + n.y, 0) / g.length;
        shown.push(lead);
      }
    }

    // 2. Whatever still touches is set side by side, like houses on a street
    for (const n of shown) { n.cx = n.ax; n.cy = n.ay; }
    shown.sort((a, b) => a.ax - b.ax || a.i - b.i);
    const sameRow = (a, b) => Math.abs(a.ay - b.ay) < (a.h + b.h) / 2;
    const hits = (a, b) => sameRow(a, b) && a.cx - a.w / 2 < b.cx + b.w / 2 + GAP && a.cx + a.w / 2 > b.cx - b.w / 2 - GAP;
    const placed = [];
    for (const n of shown) {
      let moved = true;
      let guard = 0;
      while (moved && guard++ < 100) {
        moved = false;
        for (const o of placed) {
          const next = o.cx + o.w / 2 + GAP + n.w / 2 + 0.5; // the half pixel keeps rounding from looping forever
          if (hits(n, o) && next > n.cx) { n.cx = next; moved = true; }
        }
      }
      placed.push(n);
    }
    const runs = [];
    for (const n of placed) {
      const run = runs.find((r) => r.some((o) => sameRow(o, n) && Math.abs(o.cx - n.cx) <= (o.w + n.w) / 2 + GAP + 1));
      if (run) run.push(n); else runs.push([n]);
    }
    for (const r of runs) {
      if (r.length < 2) continue;
      const mid = r.reduce((sum, n) => sum + n.ax, 0) / r.length;
      const total = r.reduce((sum, n) => sum + n.w, 0) + GAP * (r.length - 1);
      if (total > W - 16) {
        // Too many for one line: stack them in rows, like a little block of shops
        const perRow = Math.max(1, Math.floor((W - 16 + GAP) / (Math.max(...r.map((n) => n.w)) + GAP)));
        const baseY = Math.max(...r.map((n) => n.ay));
        for (let row = 0; row * perRow < r.length; row++) {
          const chunk = r.slice(row * perRow, (row + 1) * perRow);
          const rowWidth = chunk.reduce((sum, n) => sum + n.w, 0) + GAP * (chunk.length - 1);
          let left = mid - rowWidth / 2;
          for (const n of chunk) {
            n.cx = left + n.w / 2;
            n.cy = baseY - row * (n.h + GAP);
            left += n.w + GAP;
          }
        }
      } else {
        // The row stays centred on its cafés. It is never pushed back from the edge of the
        // screen: that made fronts slide when the map was moved.
        const shift = r.reduce((sum, n) => sum + n.ax - n.cx, 0) / r.length;
        r.forEach((n) => { n.cx += shift; });
      }
    }

    // 3. Recentring a row can push it into its neighbour: a last sweep on the final spots
    //    moves any front that still touches another to the right of it
    const touches = (a, b) =>
      a.cy - a.h < b.cy + GAP && b.cy - b.h < a.cy + GAP &&
      a.cx - a.w / 2 < b.cx + b.w / 2 + GAP && a.cx + a.w / 2 > b.cx - b.w / 2 - GAP;
    shown.sort((a, b) => a.cx - b.cx || a.i - b.i);
    const final = [];
    for (const n of shown) {
      let moved = true;
      let guard = 0;
      while (moved && guard++ < 100) {
        moved = false;
        for (const o of final) {
          const next = o.cx + o.w / 2 + GAP + n.w / 2 + 0.5;
          if (touches(n, o) && next > n.cx) { n.cx = next; moved = true; }
        }
      }
      final.push(n);
    }

    const places = items.map(() => null);
    for (const n of shown) {
      places[n.i] = { hidden: false, members: n.members, ax: n.ax / scale, ay: n.ay / scale, ox: n.cx - n.ax, oy: n.cy - n.ay };
    }
    // A folded front waits exactly where its group stands, ready to come out of it
    leadOf.forEach((lead, i) => { if (lead >= 0) places[i] = { ...places[lead], hidden: true, members: null }; });
    return places;
  }

  // Brings a value to its target the way a hand would: gentle start, gentle stop, never past it
  // (no bounce). The target can change on the way. s.v is the speed, kept per value.
  function glide(current, target, s, dt) {
    const omega = 2 / GLIDE;
    const x = omega * dt;
    const decay = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
    const change = current - target;
    const push = (s.v + omega * change) * dt;
    s.v = (s.v - omega * push) * decay;
    let out = target + (change + push) * decay;
    if ((target - current > 0) === (out > target)) { out = target; s.v = 0; }
    return out;
  }

  const slots = [];           // one per café, in list order
  const scores = new Map();   // café id -> how long laptops stay OK (the longest leads its group)
  let level = null;           // grouping step in use
  let laidZoom = -1;
  let laidLevel = null;
  let stale = true;           // labels, sizes or the list changed: work the places out again
  let settled = false;        // false while the fronts are still loading: no gliding yet
  let gliding = false;
  let lastStep = 0;
  let raf = 0;
  let queued = false;
  let fine = false;           // fronts drawn between pixels while they move, on whole pixels at rest

  // Asks streetLayout where every front stands at this zoom
  function place(zoom, lvl) {
    const W = map.getContainer().clientWidth;
    const items = slots.map((s) => {
      s.w = s.el.offsetWidth;
      s.h = s.el.offsetHeight;
      return { wx: s.wx, wy: s.wy, w: s.w, h: s.h, score: scores.get(s.c.id) ?? -1 };
    });
    const places = streetLayout(items, zoom, lvl, W);
    slots.forEach((s, i) => {
      const p = places[i];
      s.hidden = p.hidden;
      s.ax = p.ax; s.ay = p.ay; s.ox = p.ox; s.oy = p.oy;
      const ids = p.members ? p.members.map((j) => slots[j].c.id) : null;
      s.el._cluster = ids;
      s.el._hidden = p.hidden;
      if (!!ids !== s.grouped) { s.grouped = !!ids; s.el.classList.toggle("is-cluster", s.grouped); }
      // A count that fades out keeps its number until it is gone
      if (ids && s.count !== ids.length) { s.count = ids.length; s.countEl.textContent = String(ids.length); }
    });
    laidZoom = zoom;
    laidLevel = lvl;
    stale = false;
  }

  function setFine(on) {
    if (fine === on || !slots.length || typeof slots[0].mk.setSubpixelPositioning !== "function") return;
    fine = on;
    for (const s of slots) s.mk.setSubpixelPositioning(on);
    if (!on) for (const s of slots) if (s.seen) s.mk.setOffset([s.sox, s.soy]); // back on whole pixels
  }

  // One frame of the street. A front is drawn at a point of the map plus a shift on screen: moving
  // the map carries it along. When the zoom changes its place or its group, it glides there and
  // fades, it never jumps.
  function step() {
    if (!map || !slots.length) return;
    const zoom = map.getZoom();
    level = levelFor(zoom, level);
    if (stale || level !== laidLevel || Math.abs(zoom - laidZoom) > 0.0002) place(zoom, level);

    const now = performance.now() / 1000;
    const dt = gliding ? Math.min(0.05, Math.max(0, now - lastStep)) : 1 / 60;
    lastStep = now;
    const direct = reduced || !settled;
    const scale = 512 * 2 ** zoom;
    let still = false;
    if (gliding || map.isZooming()) setFine(true);

    for (const s of slots) {
      const wanted = s.hidden ? 0 : 1;
      if (!s.placed || direct) {
        s.placed = true;
        s.sax = s.ax; s.say = s.ay; s.sox = s.ox; s.soy = s.oy; s.sa = wanted;
        s.vax.v = s.vay.v = s.vox.v = s.voy.v = s.va.v = 0;
      } else {
        const far = Math.abs(s.ax - s.sax) * scale > 0.3 || Math.abs(s.ay - s.say) * scale > 0.3 ||
          Math.abs(s.ox - s.sox) > 0.3 || Math.abs(s.oy - s.soy) > 0.3;
        if (far) {
          s.sax = glide(s.sax, s.ax, s.vax, dt);
          s.say = glide(s.say, s.ay, s.vay, dt);
          s.sox = glide(s.sox, s.ox, s.vox, dt);
          s.soy = glide(s.soy, s.oy, s.voy, dt);
          still = true;
        } else {
          s.sax = s.ax; s.say = s.ay; s.sox = s.ox; s.soy = s.oy;
          s.vax.v = s.vay.v = s.vox.v = s.voy.v = 0;
        }
        if (Math.abs(wanted - s.sa) > 0.02) {
          s.sa = glide(s.sa, wanted, s.va, dt);
          still = true;
        } else {
          s.sa = wanted;
          s.va.v = 0;
        }
      }

      const seen = s.sa > 0;
      if (seen !== s.seen) { s.seen = seen; s.el.style.visibility = seen ? "" : "hidden"; }
      if (!seen) continue;
      if (s.dax !== s.sax || s.day !== s.say) {
        s.dax = s.sax; s.day = s.say;
        s.mk.setLngLat(new maplibregl.MercatorCoordinate(s.sax, s.say, 0).toLngLat());
      }
      if (s.dox !== s.sox || s.doy !== s.soy) {
        s.dox = s.sox; s.doy = s.soy;
        s.mk.setOffset([s.sox, s.soy]);
      }
      if (s.da !== s.sa) {
        s.da = s.sa;
        s.mk.setOpacity(String(Math.round(s.sa * 1000) / 1000));
      }
    }

    gliding = still;
    if (still) {
      setFine(true);
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; step(); });
    } else if (!map.isMoving()) {
      setFine(false);
    }
  }

  // Something other than the camera changed (labels, sizes, the list): work the places out again
  const layoutStreet = () => {
    stale = true;
    if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; step(); }); }
  };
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
    // Places depend on the zoom alone: nothing to work out again when the map is only moved
    map.on("zoom", () => { sizeFronts(); step(); });
    map.on("moveend", step);
    map.on("resize", layoutStreet);
    sizeFronts();
    map.on("load", () => {
      fit();
      layoutStreet();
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
        if (b._hidden) return; // folding into its group: not a target any more
        if (b._cluster) { zoomTo(b._cluster); return; }
        openSheet(c.id);
      });
      const img = b.querySelector("img");
      const arrived = () => { if (!img._counted) { img._counted = true; if (--loading <= 0) settle(); } };
      img.addEventListener("load", () => { arrived(); layoutStreet(); });
      img.addEventListener("error", arrived);
      const mk = new maplibregl.Marker({ element: b, anchor: "bottom" }).setLngLat([c.lng, c.lat]).addTo(map);
      pins.set(c.id, b);
      const at = maplibregl.MercatorCoordinate.fromLngLat([c.lng, c.lat]);
      slots.push({
        c, el: b, mk, countEl: b.querySelector(".shop__count"), wx: at.x, wy: at.y, w: 0, h: 0,
        hidden: false, grouped: false, count: 0, placed: false, seen: true,
        ax: at.x, ay: at.y, ox: 0, oy: 0,          // where it should stand
        sax: at.x, say: at.y, sox: 0, soy: 0, sa: 1, // where it is drawn right now
        vax: { v: 0 }, vay: { v: 0 }, vox: { v: 0 }, voy: { v: 0 }, va: { v: 0 },
        dax: at.x, day: at.y, dox: 0, doy: 0, da: 1,
      });
    }
    // Fronts are set down directly while they load, and only glide once the street is in place
    setTimeout(settle, 5000);
  }
  let loading = cafes.length;
  function settle() {
    if (settled) return;
    stale = true;
    step();
    settled = true;
  }

  function renderPins() {
    const { key, m } = ctx();
    for (const c of cafes) {
      const b = pins.get(c.id);
      if (!b) continue;
      const on = works(c, key, m);
      scores.set(c.id, on ? until(c, key, m) : -1);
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
    const lvl = c.laptop && c.laptop.level;
    if (lvl === "mine") return `<p class="sheet__source">${c.tried === false ? "Not tried yet · laptop" : "Laptop"} rule from you</p>`;
    if (c.tried !== false) return "";
    const laptop = lvl === "stated" ? "laptop rule from the café" : lvl === "reported" ? "laptop info from reviews" : "laptop rule to check";
    return `<p class="sheet__source">Not tried yet · ${laptop}</p>`;
  }

  function zoomTo(ids) {
    const b = new maplibregl.LngLatBounds();
    ids.forEach((id) => { const c = cafes.find((x) => x.id === id); if (c) b.extend([c.lng, c.lat]); });
    // Every tap goes at least two steps closer: the group opens on the way, its fronts glide out of it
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
    layoutStreet();
  }

  // ---------- Her own edits ----------
  // Made from her iPhone and saved in edits.json, on top of cafes.js: a field she set replaces the café's own.
  const original = new Map(cafes.map((c) => [c.id, { laptop: c.laptop, note: c.note, tried: c.tried }]));
  function applyEdits(edits) {
    const all = (edits && typeof edits.cafes === "object" && edits.cafes) || {};
    for (const c of cafes) {
      const base = original.get(c.id);
      const e = all[c.id] && typeof all[c.id] === "object" ? all[c.id] : {};
      c.laptop = e.laptop && typeof e.laptop === "object" ? e.laptop : base.laptop;
      c.note = typeof e.note === "string" ? e.note || undefined : base.note;
      c.tried = typeof e.tried === "boolean" ? e.tried : base.tried;
    }
  }
  async function loadEdits() {
    try {
      const r = await fetch(`edits.json?t=${Date.now()}`, { cache: "no-store" });
      if (!r.ok) return;
      applyEdits(await r.json());
      render();
    } catch (_) { /* no edits yet, or offline: the list stays as it is */ }
  }
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") loadEdits(); });

  initMap();
  render();
  loadEdits();
})();
