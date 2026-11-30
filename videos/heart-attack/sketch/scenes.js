window.CHUNKS = [[0.0, 0.303, 0.5303, 0.7273], [0.0, 0.5208], [0.0, 0.2766, 0.6596], [0.0, 0.3095, 0.5714], [0.0], [0.0, 0.25, 0.7083], [0.0, 0.1579, 0.4561, 0.7368], [0.0, 0.2632, 0.4737, 0.8246], [0.0, 0.4082, 0.6122], [0.0], [0.0, 0.2273, 0.4205, 0.625, 0.75], [0.0, 0.1714, 0.4286, 0.5857, 0.7], [0.0, 0.1923, 0.4423, 0.7308], [0.0, 0.2712, 0.4407, 0.8136], [0.0, 0.3333, 0.4912, 0.6667], [0.0, 0.1972, 0.5775, 0.7887], [0.0, 0.1622, 0.3108, 0.5541, 0.7297], [0.0, 0.3725, 0.6863], [0.0, 0.2143, 0.5, 0.6714], [0.0, 0.2075, 0.4717, 0.7736], [0.0, 0.2576, 0.5606, 0.7879], [0.0, 0.4118, 0.6667], [0.0, 0.2807, 0.7368, 0.9474], [0.0, 0.2045, 0.5455], [0.0, 0.2542, 0.4915, 0.7458], [0.0, 0.2429, 0.5429, 0.7857], [0.0, 0.5349], [0.0, 0.3649, 0.7703]];
/* «إيه الحكاية؟» — «الرسم الهندسي» drawing helpers. build.py puts this file in front of the episode's shots.js, so every
   name here is in scope for the shots. The panel world is 640×786 (portrait, the panel's own aspect); a shot's camera
   [cx, cy, zoom] picks what is in view. Everything is redrawn every frame from t, so the render is deterministic.
   Rules from the reference (videos/_reference/tabizzay/STYLE.md):
   - no hard cuts: a shot crossfades into the next (tr: "fade"), or the camera flies into a detail ("in") or back out ("out");
   - the frame never shakes (user's rule after viewers complained): the camera holds still and moves only in eased ~1.8 s flies in or out (fly / still); motion comes from the drawing (pulses, flows, things appearing);
   - a thing appears grey and faint first, then takes its colour (appear); the part being talked about takes the accent
     colour, often swept along its length (sweep), while the rest dims (dim). */
var LN = window.TIMING.lines;
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function lerp(a, b, k) { return a + (b - a) * k; }
function pop(u) { if (u <= 0) return 0; if (u < 0.22) return 1.1 * ease(u / 0.22); if (u < 0.36) return lerp(1.1, 1, (u - 0.22) / 0.14); return 1; }
function hash(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function f(n) { return (+n).toFixed(1); }
// k ramps 0→1 over dur seconds starting at u0 (u = seconds into the shot)
function at(u, u0, dur) { return ease((u - u0) / (dur || 0.4)); }

// palette measured from the reference videos
var INK = "#2a2016", PAPER = "#eee5d0", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a",
    SKIN = "#d9a186", SKIN2 = "#b77a5c", BROWN = "#8f4f34", BEIGE = "#d8ccae", GREY = "#c6c6c0", KHAKI = "#c0b49c", TAN = "#ddd2b8", MUTE = "#8f8576";

// ── primitives ──
function R(x, y, w, h, fill, sw, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : "") + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function C(x, y, r, fill, sw) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
function P(d, fill, sw, ex) { return '<path d="' + d + '" fill="' + (fill || "none") + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function T(text, x, y, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 700) + ' ' + sz + 'px Noto Sans Arabic;fill:' + (col || INK) + '">' + text + '</text>'; }
function N(text, x, y, sz, col, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:800 ' + sz + 'px Noto Serif;fill:' + (col || INK) + ';direction:ltr">' + text + '</text>'; }
function paper() { return '<rect x="-2000" y="-2000" width="4640" height="4800" fill="' + PAPER + '"/><rect x="-2000" y="-2000" width="4640" height="4800" fill="url(#grid)"/>'; }
function hatch(d) { return '<path d="' + d + '" fill="url(#hatch)" stroke="none"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }

// ── the motion vocabulary ──
// appear: grey and faint first, then full colour (reference: every new thing). k 0..1
function appear(k, inner) { k = clamp(k); if (k <= 0) return ""; return '<g opacity="' + (0.3 + 0.7 * k).toFixed(3) + '" style="filter:saturate(' + k.toFixed(3) + ')">' + inner + '</g>'; }
// dim: the parts not being talked about fade back to a ghost. k 0..1 (1 = dimmed)
function dim(k, inner) { k = clamp(k); return '<g opacity="' + (1 - 0.65 * k).toFixed(3) + '" style="filter:saturate(' + (1 - 0.8 * k).toFixed(3) + ')">' + inner + '</g>'; }
// sweep: show `inner` only inside a box that grows from one side (a colour running along a shaft, a fill rising). dir: "r" "l" "u" "d"
var CLIPN = 0;
function sweep(x, y, w, h, k, dir, inner) {
  k = clamp(k); if (k <= 0) return ""; var id = "sw" + (++CLIPN), cx = x, cy = y, cw = w, ch = h;
  if (dir === "l") { cx = x + w * (1 - k); cw = w * k; } else if (dir === "u") { cy = y + h * (1 - k); ch = h * k; } else if (dir === "d") ch = h * k; else cw = w * k;
  return '<clipPath id="' + id + '"><rect x="' + f(cx) + '" y="' + f(cy) + '" width="' + f(cw) + '" height="' + f(ch) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>';
}
// draw: a line drawing itself along its path. k 0..1
function draw(d, k, col, w, ex) { k = clamp(k); if (k <= 0) return ""; return '<path d="' + d + '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + (1 - k).toFixed(4) + '" fill="none" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
// leader-line label: dot on the part, the line draws out, then the name fades in. Name coloured like the caption key word.
function label(px, py, lx, ly, text, col, k, sz) {
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; col = col || INK; sz = sz || 20;
  var ex = lerp(px, lx, clamp(k * 1.6)), ey = lerp(py, ly, clamp(k * 1.6)), left = lx < px, tx = lx + (left ? -7 : 7), ty = ly + sz * 0.35;
  var s = '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="3.5" fill="' + INK + '"/><path d="M' + f(px) + ' ' + f(py) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="1.3"/>';
  if (k > 0.55) s += '<g opacity="' + f(clamp((k - 0.55) / 0.3)) + '">' + T(text, tx, ty, sz, col, 700, left ? "start" : "end") + '</g>';   // RTL: "start" is the right-hand end
  return s;
}
function callout(n, x, y, k, r) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; r = r || 15; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<circle r="' + r + '" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="1.6"/>' + N(n, 0, r * 0.38, r * 1.05, INK)); }
// ✗ for the wrong idea, ✓ for the right one: both write themselves in
function cross(x, y, s, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; s = s || 1; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', draw("M-26 -26 L26 26", k * 2, ORANGE, 9) + draw("M26 -26 L-26 26", k * 2 - 1, ORANGE, 9)); }
function check(x, y, s, k, col) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; s = s || 1; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', draw("M-24 2 L-8 18 L26 -20", k, col || INK, 7)); }
// a number counting up, formatted with thousands commas: count(24000000000, k)
function count(to, k, dec) { var v = to * ease(k); return v.toFixed(dec || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
// a big serif number with its unit under it (reference: «100 / كيلو في الساعة», «0 / موجة زيادة في الثانية»)
function bigNum(text, unit, x, y, k, col, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 56; return appear(k, N(text, x, y, sz, col || INK) + (unit ? T(unit, x, y + sz * 0.5, sz * 0.32, INK, 600) : "")); }
// a number in a framed box (reference: «0 / موجة في الثانية» in a thin box, «100,000 V» dark tag when dark=true)
function numBox(text, x, y, k, sz, dark) {
  k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 26; var w = text.length * sz * 0.6 + 28;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz) + '" width="' + f(w) + '" height="' + f(sz * 1.6) + '" fill="' + (dark ? INK : PAPER) + '" stroke="' + INK + '" stroke-width="1.6"/>' + N(text, 0, sz * 0.36, sz, dark ? "#fff" : INK));
}
// a small framed thumbnail in a top corner for the analogy (reference: the iron, the water heater, the bottle)
function iconBox(x, y, s, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-s / 2) + '" y="' + f(-s / 2) + '" width="' + s + '" height="' + s + '" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="1.6"/>' + inner); }
// a magnified inset circle showing `inner` (drawn around 0,0)
function inset(cx, cy, r, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "in" + (++CLIPN); return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ')', '<clipPath id="' + id + '"><circle r="' + r + '"/></clipPath><circle r="' + r + '" fill="' + PAPER + '"/><g clip-path="url(#' + id + ')">' + inner + '</g><circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>'); }
function arrow(x1, y1, x2, y2, col, w, p) {
  p = clamp(p == null ? 1 : p); if (p <= 0) return ""; var xe = lerp(x1, x2, p), ye = lerp(y1, y2, p), a = Math.atan2(ye - y1, xe - x1), h = (w || 3) * 3.2;
  return '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(xe - Math.cos(a) * h * 0.6) + ' ' + f(ye - Math.sin(a) * h * 0.6) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round"/><path d="M' + f(xe) + ' ' + f(ye) + ' L' + f(xe - Math.cos(a - 0.45) * h) + ' ' + f(ye - Math.sin(a - 0.45) * h) + ' L' + f(xe - Math.cos(a + 0.45) * h) + ' ' + f(ye - Math.sin(a + 0.45) * h) + ' Z" fill="' + (col || INK) + '" stroke="' + INK + '" stroke-width="1"/>';
}
// a wave travelling from (x1,y1) to (x2,y2); phase moves with t; p = how far it has got
function wave(x1, y1, x2, y2, t, col, a, wl, p, sw) {
  p = clamp(p == null ? 1 : p); if (p <= 0) return ""; var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, d = "";
  for (var s = 0; s <= len * p; s += 4) { var o = Math.sin(s / (wl || 22) * Math.PI * 2 - t * 9) * (a || 7); d += (s ? " L" : "M") + f(x1 + ux * s - uy * o) + " " + f(y1 + uy * s + ux * o); }
  return '<path d="' + d + '" stroke="' + (col || BLUE) + '" stroke-width="' + (sw || 3) + '" fill="none" stroke-linecap="round"/>';
}

// ── shots ──
// shot(start, cam, draw, opt): start = a script line index, or [line, chunk] to start on a caption chunk inside a line.
// cam(u, d) → [cx, cy, zoom]; draw(u, d, t) → SVG. u = seconds into the shot, d = its length.
// opt.tr = "fade" (default) | "in" (fly into the old shot's centre while crossfading) | "out" (the new shot starts tight and pulls back).
var SH = [], HUD = [];
function startOf(s) { if (typeof s === "number") return s >= LN.length ? window.TIMING.duration + 2 : LN[s].start; var l = LN[s[0]], c = window.CHUNKS[s[0]]; return l.start + (l.end - l.start) * (c[s[1]] || 0); }
function shot(start, cam, draw, opt) { SH.push({ a: startOf(start), cam: cam, draw: draw, tr: (opt && opt.tr) || "fade" }); SH.sort(function (p, q) { return p.a - q.a; }); }
// hud(from, to, draw): something that stays put on top of the panel across shots (rule chips, status pills, a checklist).
// draw(u, t) in panel units, not moved by the camera. from / to like shot starts; to is exclusive.
function hud(from, to, draw) { HUD.push({ a: startOf(from), b: startOf(to), draw: draw }); }
// camera helpers: push from zoom z1 to z2 around (x,y); pan from (x1,y1) to (x2,y2) at zoom z
function push(x, y, z1, z2) { return function (u, d) { var k = ease(u / d); return [x, y, lerp(z1, z2, k)]; }; }
function pan(x1, y1, x2, y2, z) { return function (u, d) { var k = ease(u / d); return [lerp(x1, x2, k), lerp(y1, y2, k), z || 1]; }; }
// fly(from, to, dur): the «طب إزاي؟» camera move, measured frame by frame in the bypass video: the frame holds dead still,
// then flies in one eased (slow-fast-slow) move of about 1.8 s to a new [cx, cy, zoom] (×1.2–2.4 in onto the part being
// talked about, or back out ×0.4–0.8), then holds still again. No drift, no wobble. from / to are [cx, cy, zoom].
function fly(a, b, dur) { dur = dur || 1.8; return function (u) { var k = ease(u / dur); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), a[2] * Math.pow(b[2] / a[2], k)]; }; }
function still(x, y, z) { return function () { return [x, y, z || 1]; }; }
var XF = 0.45;   // crossfade length (s)
window.SCENE = window.SCENE || {};
window.__t = 0;
window.SCENE.panel = function (A, B, t) {
  window.__t = t; CLIPN = 0; var i = 0; while (i < SH.length - 1 && SH[i + 1].a <= t) i++;
  function render(k, extraZ, op) {
    var sh = SH[k], next = k + 1 < SH.length ? SH[k + 1].a : window.TIMING.duration + 2, u = t - sh.a, d = Math.max(0.6, next - sh.a);
    var c = sh.cam(u, d), cx = c[0], cy = c[1], z = c[2] * extraZ;   // dead-still frame between moves, as measured in «طب إزاي؟» (the user's rule: no shake, it tired viewers' eyes). The life qa.py needs comes from the drawing itself
    return '<g opacity="' + op.toFixed(3) + '"><g transform="translate(320 393) scale(' + z.toFixed(4) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')">' + sh.draw(u, d, t) + '</g></g>';
  }
  var cur = SH[i], u = t - cur.a, x = i > 0 && u < XF ? ease(u / XF) : 1;
  if (x < 1) {   // crossfade: the old shot under, the new one fading in on top
    var zo = cur.tr === "in" ? 1 + 0.9 * x : cur.tr === "out" ? 1 - 0.3 * x : 1, zi = cur.tr === "in" ? lerp(0.7, 1, x) : cur.tr === "out" ? lerp(1.6, 1, x) : 1;
    A.innerHTML = render(i - 1, zo, 1); B.innerHTML = render(i, zi, x);
  } else { A.innerHTML = render(i, 1, 1); B.innerHTML = ""; }
  var h = ""; HUD.forEach(function (q) { if (t >= q.a && t < q.b) { var k = Math.min(ease((t - q.a) / 0.35), ease((q.b - t) / 0.35)); h += '<g opacity="' + k.toFixed(3) + '">' + q.draw(t - q.a, t) + '</g>'; } });
  B.innerHTML += h + '<rect x="0" y="0" width="640" height="786" filter="url(#paperN)" pointer-events="none"/>';
};

// ── shared drawings from the reference episode «المد والجزر» (videos/tides/sketch) ──
// materials: sand bed, timber, sea (side + top), globe ocean / land, moon
var SAND_TOP = "#e6d3a3", SAND_SIDE = "#d2b77e", STRATA = "#bfa168", WET = "#cbb58a", WOOD = "#a9784d", WOOD_D = "#7c5434",
    SEA_TOP = "#9fb7c3", SEA_SIDE = "#6f8ea2", OCEAN = "#b9c9cc", LAND = "#a7ad6c", MOONC = "#d3cdbf";
// a globe with REAL coastlines (Natural Earth via ../../lib/geo.min.js, loaded by default): globe(cx, cy, r, lon, lat, {dot: [lon, lat], land}).
// Ocean + graticule + olive land + hatched night side + a thin atmosphere ring, like the reference. lat 72 ≈ seen from above the North Pole.
function globe(cx, cy, r, lon, lat, op) {
  op = op || {}; var g = GEO.globe(cx, cy, r, lon, lat), id = "gc" + (++CLIPN);
  var s = '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '"/></clipPath>';
  s += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r + 6) + '" fill="#cdd8d6" stroke="' + INK + '" stroke-width="1.2"/>';
  s += '<path d="' + g.sphere + '" fill="' + OCEAN + '"/><path d="' + g.grat + '" fill="none" stroke="#eef2ec" stroke-width="1.3" opacity=".85"/>';
  s += '<path d="' + g.land + '" fill="' + (op.land || LAND) + '" stroke="' + INK + '" stroke-width="1.7" stroke-linejoin="round"/>';
  // shade: hatching on the night side (lower right), like the reference
  s += '<g clip-path="url(#' + id + ')"><path fill-rule="evenodd" d="M' + f(cx - r - 10) + ' ' + f(cy - r - 10) + ' h' + f(2 * r + 20) + ' v' + f(2 * r + 20) + ' h' + f(-2 * r - 20) + ' Z M' + f(cx - r * .28 + r * 1.06) + ' ' + f(cy - r * .2) + ' a' + f(r * 1.06) + ' ' + f(r * 1.06) + ' 0 1 0 ' + f(-2 * r * 1.06) + ' 0 a' + f(r * 1.06) + ' ' + f(r * 1.06) + ' 0 1 0 ' + f(2 * r * 1.06) + ' 0 Z" fill="url(#hatch)"/>' +
       '<path fill-rule="evenodd" d="M' + f(cx - r - 10) + ' ' + f(cy - r - 10) + ' h' + f(2 * r + 20) + ' v' + f(2 * r + 20) + ' h' + f(-2 * r - 20) + ' Z M' + f(cx - r * .28 + r * 1.06) + ' ' + f(cy - r * .2) + ' a' + f(r * 1.06) + ' ' + f(r * 1.06) + ' 0 1 0 ' + f(-2 * r * 1.06) + ' 0 a' + f(r * 1.06) + ' ' + f(r * 1.06) + ' 0 1 0 ' + f(2 * r * 1.06) + ' 0 Z" fill="' + INK + '" opacity=".07"/></g>';
  s += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  if (op.dot) { var p = g.project(op.dot); var vis = GEO_visible(op.dot, lon, lat); if (p && vis) s += C(p[0], p[1], 8, INK, 2) + C(p[0], p[1], 3, "#fff", 0); }
  return s;
}
function GEO_visible(ll, lon, lat) {   // is (lon,lat) on the near side of a globe centred on (lon0,lat0)?
  var r = Math.PI / 180, a = ll[0] * r, b = ll[1] * r, a0 = lon * r, b0 = lat * r;
  return Math.sin(b0) * Math.sin(b) + Math.cos(b0) * Math.cos(b) * Math.cos(a - a0) > 0.05;
}
// the Moon: grey disc, craters, hatched shadow side
function moon(x, y, r) {
  var s = '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + MOONC + '" stroke="' + INK + '" stroke-width="' + f(Math.max(1.4, r * .06)) + '"/>';
  [[-.35, -.3, .2], [.25, -.1, .14], [-.05, .35, .17], [.4, .38, .1], [-.45, .2, .09]].forEach(function (c) { s += '<circle cx="' + f(x + c[0] * r) + '" cy="' + f(y + c[1] * r) + '" r="' + f(c[2] * r) + '" fill="#bfb8a8" stroke="' + INK + '" stroke-width="' + f(Math.max(.8, r * .03)) + '"/>'; });
  return s + '<path d="M' + f(x + r * .2) + ' ' + f(y - r * .98) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + r * .2) + ' ' + f(y + r * .98) + ' A' + f(r * .8) + ' ' + f(r) + ' 0 0 0 ' + f(x + r * .2) + ' ' + f(y - r * .98) + ' Z" fill="url(#hatch)"/>';
}
// the Sun (the reference shows it partly off-panel): rays turn slowly with t
function sun(x, y, r, t) {
  var s = "", k; for (k = 0; k < 16; k++) { var a = k / 16 * Math.PI * 2 + t * .15, r1 = r * 1.12, r2 = r * (k % 2 ? 1.3 : 1.45); s += '<path d="M' + f(x + Math.cos(a) * r1) + ' ' + f(y + Math.sin(a) * r1) + ' L' + f(x + Math.cos(a) * r2) + ' ' + f(y + Math.sin(a) * r2) + '" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/>'; }
  return s + C(x, y, r, "#d98a4a", 2.4) + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * .78) + '" fill="#e2a062"/>';
}
// a water bulge round a globe: an ellipse stretched along angle ang (deg); k 0..1 how much; it breathes a little with the panel time
function bulge(cx, cy, r, k, ang, col) { k = k * (1 + .04 * Math.sin(window.__t * 2.2)); return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(r * (1.04 + .42 * k)) + '" ry="' + f(r * (1.04 + .03 * k)) + '" transform="rotate(' + f(ang || 0) + ' ' + f(cx) + ' ' + f(cy) + ')" fill="' + (col || "#5f7f97") + '" stroke="' + INK + '" stroke-width="2.4"/>'; }
// a dimension line with end ticks that draws itself, and its value in serif under it
function measure(x1, y1, x2, y2, k, text, sz) {
  k = clamp(k); if (k <= 0) return ""; var a = Math.atan2(y2 - y1, x2 - x1), nx = -Math.sin(a) * 9, ny = Math.cos(a) * 9;
  var s = draw("M" + f(x1) + " " + f(y1) + " L" + f(x2) + " " + f(y2), k, INK, 2.2) + '<path d="M' + f(x1 - nx) + ' ' + f(y1 - ny) + ' l' + f(2 * nx) + ' ' + f(2 * ny) + '" stroke="' + INK + '" stroke-width="2.2"/>';
  if (k > .95) s += '<path d="M' + f(x2 - nx) + ' ' + f(y2 - ny) + ' l' + f(2 * nx) + ' ' + f(2 * ny) + '" stroke="' + INK + '" stroke-width="2.2"/>';
  return s + (text ? '<g opacity="' + f(clamp(k * 2 - 1)) + '">' + N(text, (x1 + x2) / 2, (y1 + y2) / 2 + (sz || 40) * 1.2, sz || 40) + '</g>' : "");
}
// an Arabic word in a framed box (numBox is for digits in serif; tag is for words like «أعلى مد»)
function tag(text, x, y, k, sz, col) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * .55 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * 1.05) + '" width="' + f(w) + '" height="' + f(sz * 1.65) + '" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>' + T(text, 0, sz * .3, sz, col || INK, 800)); }

// ── «أزمة القلب» — shots. Drawings in draw.js (HA.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing, then flies (~1.8 s) onto the part being talked about.
// Life inside the drawing: the heart beats, blood runs in the arteries, pain marks flicker, he breathes and blinks.
var FL = 740, S = 1.45, MX = 300, HY = FL - 208 * S;            // the man standing in his living room
var W = [320, 393, 1], CHEST = [MX + 20, HY - 70 * S, 2.1], FACE = [MX, HY - 160 * S, 2.3];
var HX = 320, HYY = 470, HS = 1.2, HEART = [320, 393, 1];       // the big heart
var CLOT = HA.heartAt(HX, HYY, HS, HA.CLOTP), CZ = [CLOT[0], CLOT[1] + 20, 1.9];
var WOMAN = { base: "woman", colors: { shirt: "#9fb7c3", shirtD: "#7f97a6" } };

function life(t, o) {   // breathing, a small head sway, blinks
  o.breath = (Math.sin(t * 1.9) + 1) / 2; o.head = Object.assign({ tilt: 0 }, o.head || {}); o.head.tilt += 1.5 * Math.sin(t * .9);
  o.face = Object.assign({ eyes: 1 }, o.face || {}); if ((t * 1000) % 3400 < 120 && o.face.eyes > .3) o.face.eyes = .05; return o;
}
// the man standing with his hand pressed on his chest, in pain (front view)
function manPain(x, y, s, t, o) {
  o = o || {};
  var p = life(t, { x: x, y: y, s: s, legs: "stand", lean: o.lean || -2, slump: o.slump == null ? .25 : o.slump, outfit: o.outfit || "home",
    head: { tilt: o.tilt == null ? 6 : o.tilt, turn: o.turn || 0, nod: o.nod || 0 },
    face: o.face || { eyes: .75, brows: "worried", mouth: "frown" },
    arms: o.arms || [{ to: [x + 18 * s, y - 92 * s], hand: "flat", bend: 1, front: true, rot: -20 },
                      { to: [x + 52 * s, y + 4 * s], hand: "relaxed", bend: -1 }] });
  return PERSON.front(p);
}
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .38, sz, "#fbf8f1", 800)); }
function stepChip(n, x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="-92" y="-30" width="184" height="60" rx="10" fill="' + INK + '"/>' + T("خطوة", 24, 12, 28, "#fbf8f1", 800) + '<circle cx="-54" cy="0" r="22" fill="' + ORANGE + '" stroke="#fbf8f1" stroke-width="2"/>' + N(n, -54, 11, 30, "#fbf8f1")); }
function chunkT(line, c) { var l = LN[line]; return l.start + (l.end - l.start) * (window.CHUNKS[line][c] || 0); }
function roomMan(t, o, door) { return paper() + HA.room(FL, door == null ? 0 : door) + manPain(MX, HY, S, t, o).svg; }
function bigHeart(o) { return paper() + HA.heart(HX, HYY, HS, o); }
function head2(x, y, s, fc) { var t = window.__t; return PERSON.head([x, y + 2 * Math.sin(t * 1.6)], s, 3 * Math.sin(t * 1.1), { face: fc, _of: {} }, PERSON.colors); }

// 4 · «طب إيه اللي بيحصل جوه؟» — the man, and his heart glowing through his chest
shot(4, still(W[0], W[1], W[2]), function (u, d, t) {
  var m = manPain(MX, HY, S, t), c = [MX + 12 * S, HY - 84 * S];
  return paper() + HA.room(FL, 0) + m.svg + G("", HA.heart(c[0], c[1], .2, {}), at(u, .1, .4)) + T("؟", 520, 230, 140, ORANGE, 800);
});
// 5 · the heart is a muscle, fed by small arteries wrapped round it
shot(5, fly(W, HEART, 1.2), function (u, d, t) { return paper() + appear(at(u, 0, .6), HA.heart(HX, HYY, HS, {})) + label(HX - 100 * HS, HYY + 30 * HS, 70, 640, "عضلة", OLIVE, at(u, .6, .5), 22); });
shot([5, 1], still(HEART[0], HEART[1], HEART[2]), function (u, d, t) {
  var a = HA.heartAt(HX, HYY, HS, [50, 40]); return bigHeart({ hi: "all" }) + label(a[0], a[1], 560, 650, "شرايين", ORANGE, at(u, .2, .5), 22);
});
// 6 · a clot blocks one of them; the part after it is left without blood
shot(6, still(HEART[0], HEART[1], HEART[2]), function (u, d, t) { return bigHeart({ hi: "lad", block: .3 + .7 * at(u, .2, d) }); });
shot([6, 1], fly(HEART, CZ, 1.8), function (u, d, t) { return bigHeart({ block: 1 }) + label(CLOT[0] - 8, CLOT[1] - 4, CLOT[0] - 80, CLOT[1] - 60, "جلطة", ORANGE, at(u, .8, .5), 13); });
shot([6, 2], still(CZ[0], CZ[1], CZ[2]), function (u, d, t) {
  var a = HA.heartAt(HX, HYY, HS, [70, 60]); return bigHeart({ block: 1, dead: .35 * at(u, .2, d) }) + label(CLOT[0] - 8, CLOT[1] - 4, CLOT[0] - 80, CLOT[1] - 60, "جلطة", ORANGE, 1, 13) +
    label(a[0], a[1], a[0] - 30, a[1] + 110, "من غير دم", ORANGE, at(u, .6, .5), 13);
});
// 7 · like a garden hose someone steps on: the plant at its end wilts
shot(7, still(320, 430, 1), function (u, d, t) { return paper() + HA.hose({ press: at(u, .3, .8) }) + iconBox(540, 120, 140, HA.heart(0, 10, .32, { block: 1 }), at(u, .2, .3)); });
shot([7, 2], still(320, 430, 1), function (u, d, t) { return paper() + HA.hose({ press: 1, wilt: at(u, .1, 1.3) }) + iconBox(540, 120, 140, HA.heart(0, 10, .32, { block: 1, dead: .6 }), 1); });
// 8 · after about half an hour that muscle starts dying, bit by bit
shot(8, still(320, 393, 1), function (u, d, t) {
  return bigHeart({ block: 1, dead: .35 + .65 * at(u, .8, d + 1.2) }) + G("", HA.stopwatch(100, 130, 56, .5 * at(u, .1, 1.6)) + T("نص ساعة", 100, 222, 24, ORANGE, 800), at(u, 0, .3));
});
// 9 · how do I know it's a heart attack?
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return roomMan(t) + T("؟", 520, 230, 140, ORANGE, 800); });
// 10 · the signs, one by one on him: pressure on the chest, pain to the arm, jaw or back, cold sweat, nausea
function signs(t, n, o) {
  var m = manPain(MX, HY, S, t, o), J = m.joints, s = m.svg, h = J.head, c = [MX + 12 * S, HY - 84 * S];
  if (n >= 0) s += HA.zap(c[0] + 10, c[1], 1, 0, 1.3);
  if (n >= 1) s += HA.zap(J.el[1][0] + 8, J.el[1][1] + 10, 1, 60, 1.1) + HA.zap(J.wr[1][0], J.wr[1][1] - 10, .8, 80, .9);
  if (n >= 2) s += HA.zap(h[0] + 22, h[1] + 32, 1, 40, .9) + HA.zap(h[0] - 40, h[1] + 80, .9, -60, .9);
  if (n >= 3) s += HA.sweat(h[0] + 34, h[1] - 20, 1) + HA.sweat(h[0] - 30, h[1] - 10, 1);
  return s;
}
var SIGN = ["ضغط على الصدر", "الدراع", "الفك والضهر", "عرق ساقع", "ترجيع"];
function signList(t, n) { var s = ""; for (var i = 0; i <= n; i++) s += chip(SIGN[i], 110, 120 + i * 58, i === n ? ORANGE : "#6d6a64", at(t - chunkT(10, i), 0, .3), 18); return s; }
shot(10, fly(W, [MX + 40, HY - 80, 1.4], 1.8), function (u, d, t) { return paper() + HA.room(FL, 0) + signs(t, 0); });
shot([10, 1], still(MX + 40, HY - 80, 1.4), function (u, d, t) { return paper() + HA.room(FL, 0) + signs(t, 1); });
shot([10, 2], still(MX + 40, HY - 80, 1.4), function (u, d, t) { return paper() + HA.room(FL, 0) + signs(t, 2); });
shot([10, 3], still(MX + 40, HY - 80, 1.4), function (u, d, t) { return paper() + HA.room(FL, 0) + signs(t, 3, { face: { eyes: .6, brows: "worried", mouth: "open" } }); });
shot([10, 4], fly([MX + 40, HY - 80, 1.4], W, 1.8), function (u, d, t) {
  var x = MX, y = HY, s = S; return paper() + HA.room(FL, 0) + signs(t, 3, { face: { eyes: .5, brows: "worried", mouth: "frown", tired: true }, nod: .2,
    arms: [{ to: [x + 18 * s, y - 92 * s], hand: "flat", bend: 1, front: true, rot: -20 }, { to: [x - 4 * s, y - 40 * s], hand: "flat", bend: -1, front: true, rot: 200 }] });
});
hud([10, 0], 11, function (u, t) { var l = LN[10], n = 0; for (var i = 0; i < 5; i++) if (t >= chunkT(10, i)) n = i; return signList(t, n); });
// 11 · in women the signs are often quieter: sudden tiredness, breathlessness, pain between the shoulder blades
function woman(t, fc, arms) {
  var x = 330, y = HY, s = S; return PERSON.front(life(t, { x: x, y: y, s: s, legs: "stand", outfit: WOMAN, slump: .45, lean: 0, head: { tilt: 8 }, face: fc || { eyes: .5, brows: "worried", mouth: "neutral", tired: true },
    arms: arms || [{ to: [x - 50 * s, y + 4 * s], hand: "relaxed", bend: 1 }, { to: [x + 50 * s, y + 4 * s], hand: "relaxed", bend: -1 }] }));
}
var W2 = ["تعب مفاجئ", "نهجان", "بين لوحين الكتف"];
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.room(FL, 0) + appear(at(u, 0, .5), woman(t).svg); });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.room(FL, 0) + woman(t).svg + chip(W2[0], 140, 140, ORANGE, at(u, 0, .3), 18); });
shot([11, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var m = woman(t, { eyes: .5, brows: "worried", mouth: "open", tired: true }), h = m.joints.head, s = "";
  for (var i = 0; i < 3; i++) { var k = (t * 1.6 + i / 3) % 1; s += G("", '<path d="M' + f(h[0] + 40 + k * 40) + ' ' + f(h[1] + 40 + i * 8) + ' q12 -6 24 0" stroke="' + BLUE + '" stroke-width="3" fill="none" stroke-linecap="round"/>', 1 - k); }
  return paper() + HA.room(FL, 0) + m.svg + s + chip(W2[0], 140, 140, "#6d6a64", 1, 18) + chip(W2[1], 140, 198, BLUE, at(u, 0, .3), 18);
});
shot([11, 4], still(W[0], W[1], W[2]), function (u, d, t) {
  var m = woman(t), sh = m.joints.sh;
  var back = PERSON.side(life(t, { x: 0, y: 0, s: 1.0, dir: -1, outfit: WOMAN, legs: [{ hip: 0, knee: 0 }, { hip: 0, knee: 0 }], face: { eyes: .5, brows: "worried" } }));
  return paper() + HA.room(FL, 0) + m.svg + chip(W2[0], 140, 140, "#6d6a64", 1, 18) + chip(W2[1], 140, 198, "#6d6a64", 1, 18) + chip(W2[2], 140, 256, ORANGE, at(u, 0, .3), 18) +
    inset(520, 200, 92, '<g transform="translate(10 115)">' + back.svg + '</g>' + HA.zap(30, 0, 1, 90, .9), at(u, .2, .3));
});
// 12 · step 1: call the ambulance on 123 at once, and don't drive yourself
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + stepChip("1", 320, 120, at(u, 0, .3)) + HA.phone(320, 440, 1.3, { k: 0 }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + stepChip("1", 320, 120, 1) + HA.phone(320, 440, 1.3, { k: at(u, .1, 1.6), call: u > 1.7 }); });
shot([12, 3], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + stepChip("1", 320, 120, 1) + HA.phone(180, 440, .8, { k: 1, call: true }) + HA.car(450, 470, 1) + cross(450, 440, 1.4, at(u, .2, .5)); });
// 13 · if you were wrong, no harm: a mistake here is much cheaper than a delay
shot(13, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, .4, 1.4), clock = HA.stopwatch(0, -20, 34, (t * .2) % 1), oops = T("؟", 0, 0, 60, INK, 800);
  return paper() + HA.balance(320, 300, 1.2, k, oops, clock) + G("", T("غلطان", 140, 620, 28, INK, 800) + T("التأخير", 500, 620, 28, ORANGE, 800), at(u, 1.2, .3));
});
shot([13, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var clock = HA.stopwatch(0, -20, 34, (t * .2) % 1), oops = T("؟", 0, 0, 60, INK, 800);
  return paper() + HA.balance(320, 300, 1.2, 1, oops, clock) + T("غلطان", 140, 620, 28, INK, 800) + T("التأخير", 500, 620, 28, ORANGE, 800) + check(140, 680, .9, at(u, .2, .4), OLIVE) + cross(500, 680, .8, at(u, .8, .4));
});
// 14 · the cliffhanger: «there's a small pill in your house that can make a big difference» — the medicine cabinet,
//      its door opening on a glowing bottle we can't read yet
function cabinet(t, open, reveal) {
  var g = '<rect x="-600" y="-600" width="1840" height="1600" fill="#e9e0cb"/><rect x="-600" y="-600" width="1840" height="1600" fill="url(#grid)" opacity=".6"/>';
  var b = HA.beat(t), glow = .35 + .35 * b;
  g += '<rect x="150" y="220" width="340" height="400" fill="#b48a5e" stroke="' + INK + '" stroke-width="3"/><rect x="170" y="240" width="300" height="360" fill="#6b5640" stroke="' + INK + '" stroke-width="2"/>';
  g += '<circle cx="320" cy="440" r="' + f(110 + 20 * b) + '" fill="#ffe08a" opacity="' + f(glow * open) + '" filter="url(#soft)"/>';
  g += '<rect x="170" y="400" width="300" height="12" fill="#8f6b48" stroke="' + INK + '" stroke-width="1.6"/>';
  g += G("", '<rect x="196" y="350" width="40" height="50" rx="4" fill="#8aa4bd" stroke="' + INK + '" stroke-width="1.6"/><rect x="404" y="330" width="44" height="70" rx="4" fill="#d8ccae" stroke="' + INK + '" stroke-width="1.6"/>', open);
  g += G("", reveal > 0 ? appear(reveal, HA.bottle(320, 520, .55)) : '<path d="M290 470 h60 v110 h-60 Z" fill="#2a2016" opacity=".85"/>' + T("؟", 320, 550, 54, "#ffe08a", 800), open);
  var w = 300 * (1 - .82 * open);
  g += '<path d="M470 240 L' + f(470 - w) + ' ' + f(240 - 26 * open) + ' L' + f(470 - w) + ' ' + f(600 + 26 * open) + ' L470 600 Z" fill="#c79c6c" stroke="' + INK + '" stroke-width="2.6"/>' +
       '<circle cx="' + f(470 - w + 18 * (1 - open)) + '" cy="420" r="7" fill="#e2c26a" stroke="' + INK + '" stroke-width="1.6"/>';
  return g;
}
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return cabinet(t, at(u, .3, 1.4), 0); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return cabinet(t, 1, 0) + HA.stopwatch(110, 150, 50, (t * .3) % 1); });
// 15 · the bio line: the cabinet keeps glowing behind, a yellow pill «اللينك في البايو ↑» near the top
shot(15, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = pop(at(u, .3, .4)), bob = 4 * Math.sin(t * 3);
  return cabinet(t, 1, 0) + HA.stopwatch(110, 150, 50, (t * .3) % 1) + G('translate(320 ' + f(110 + bob) + ') scale(' + f(k) + ')', '<rect x="-150" y="-34" width="300" height="68" rx="34" fill="#f2c230" stroke="' + INK + '" stroke-width="2.6"/>' + T("اللينك في البايو ↑", 0, 12, 32, "#1a1a1a", 900));
});
// 16 · back to the heart: step 2 is that pill — if you're not allergic to aspirin and don't take a blood thinner…
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + stepChip("2", 320, 120, at(u, 0, .3)) + HA.bottle(320, 440, 1.5); });
function cond(txt, y, k) { return G("", '<rect x="90" y="' + (y - 28) + '" width="460" height="56" rx="10" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>' + T(txt, 530, y + 9, 24, INK, 800, "start") + '<rect x="110" y="' + (y - 18) + '" width="36" height="36" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + check(128, y, .6, at(k, .3, .4), OLIVE), at(k, 0, .3)); }
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + stepChip("2", 320, 120, 1) + HA.bottle(320, 330, 1) + cond("مش عندك حساسية منه", 560, u); });
shot([16, 4], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + stepChip("2", 320, 120, 1) + HA.bottle(320, 330, 1) + cond("مش عندك حساسية منه", 560, 2) + cond("مش بتاخد دوا سيولة", 650, u); });
// 15 · chew one aspirin, about 300 mg; don't swallow it whole
shot(17, still(W[0], W[1], W[2]), function (u, d, t) {
  var ch = Math.sin(t * 9) > 0; return paper() + head2(320, 300, 5, { eyes: .8, brows: "worried", mouth: ch ? "open" : "neutral" }) + HA.pill(320, 640, .9, { crush: at(u, .8, 1) }) + numBox("300 mg", 320, 740, at(u, .3, .3), 26);
});
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.pill(320, 380, 1.6) + T("صحيحة", 320, 520, 34, INK, 800) + cross(320, 380, 1.8, at(u, .2, .5)); });
// 16 · why chew? it reaches the blood much faster and stops the clot from growing
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.vessel(-40, 680, 400, 120, { clot: .3 + .25 * at(u, 0, d), stuck: .3 + .4 * at(u, 0, d) }) + T("؟", 540, 170, 110, ORANGE, 800); });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.vessel(-40, 680, 400, 120, { clot: .55, stuck: .7, asp: at(u, .1, .6) }) + chip("أسرع", 150, 170, ORANGE, at(u, .3, .3), 24) + arrow(240, 170, 420, 170, ORANGE, 5, at(u, .5, .4)); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.vessel(-40, 680, 400, 120, { clot: .55, stuck: .7, asp: 1 }) + label(330, 400, 250, 200, "الجلطة وقفت", OLIVE, at(u, .2, .5), 22); });
// 17 · step 3: sit half up, back against the wall, knees bent (side view)
var SX = 190, SFL = 700, SIT_TILT = 14;
function sitting(t, o) {
  o = o || {}; var p = life(t, { x: SX, y: SFL - 24, s: 1.25, dir: 1, lean: -12, outfit: "home", legs: [{ hip: 112, knee: 118, ankle: 10 }, { hip: 104, knee: 112, ankle: 10 }],
    arms: [{ sh: 30, el: 40, hand: "relaxed" }, { sh: 34, el: 48, hand: "relaxed" }], face: o.face || { eyes: .7, brows: "worried", mouth: "neutral" }, head: { tilt: SIT_TILT } });
  return PERSON.side(p);
}
function wall() { return paper() + '<rect x="-600" y="-600" width="1840" height="' + (SFL + 600) + '" fill="#e9e0cb"/><rect x="-600" y="' + SFL + '" width="1840" height="600" fill="#e3d7bd"/>' + HA.line([[-600, SFL], [1240, SFL]], INK, 2.4) + '<rect x="40" y="-600" width="90" height="' + (SFL + 600) + '" fill="#d8ccae" stroke="' + INK + '" stroke-width="2.4"/>'; }
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return wall() + appear(at(u, 0, .5), sitting(t).svg) + stepChip("3", 320, 120, at(u, 0, .3)); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return wall() + sitting(t).svg + stepChip("3", 320, 120, 1) + label(150, 420, 120, 250, "ضهرك على الحيطة", OLIVE, at(u, 0, .5), 20); });
shot([19, 3], fly(W, [360, 560, 1.4], 1.8), function (u, d, t) { return wall() + sitting(t).svg + stepChip("3", 320, 120, 1) + label(150, 420, 120, 250, "ضهرك على الحيطة", OLIVE, 1, 20) + label(400, 560, 520, 430, "ركبك مثنية", OLIVE, at(u, .4, .5), 18); });
// 18 · don't lie flat; loosen the belt and collar; leave the door open for the ambulance
shot(20, fly([360, 560, 1.4], W, 1.8), function (u, d, t) {
  var lie = PERSON.side(life(t, { x: 0, y: 0, s: .42, rot: -90, outfit: "home", face: { eyes: .6 } }));
  return wall() + sitting(t).svg + iconBox(520, 160, 170, '<g transform="translate(-10 40)">' + lie.svg + '</g>' + cross(0, 0, 1.1, at(u, .5, .5)), at(u, .2, .3));
});
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { var m = sitting(t), h = m.joints.head; return wall() + m.svg + label(SX + 14, SFL - 60, 420, 640, "فك الحزام", OLIVE, at(u, 0, .5), 20) + label(h[0] + 6, h[1] + 52, 440, 300, "والياقة", OLIVE, at(u, .4, .5), 20); });
shot([20, 2], fly(W, [380, 393, .82], 1.8), function (u, d, t) {
  return paper() + HA.room(SFL, at(u, .6, 1.4), 470) + '<rect x="40" y="-600" width="90" height="' + (SFL + 600) + '" fill="#d8ccae" stroke="' + INK + '" stroke-width="2.4"/>' + sitting(t).svg + label(560, 450, 640, 300, "مفتوح", BLUE, at(u, 1.6, .5), 22);
});
// 19 · then don't move at all; every step makes the heart work harder
shot(21, still(W[0], W[1], W[2]), function (u, d, t) {
  var walk = PERSON.side(life(t, Object.assign({ x: 0, y: 0, s: .32, dir: 1, outfit: "home" }, PERSON.walkPose(t * 4, 1))));
  return wall() + sitting(t, { face: { eyes: .2, brows: "neutral", mouth: "neutral" } }).svg + iconBox(520, 160, 170, '<g transform="translate(0 0)">' + walk.svg + '</g>' + cross(0, 0, 1.1, at(u, .4, .5)), at(u, .1, .3));
});
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return wall() + sitting(t, { face: { eyes: .2, brows: "neutral", mouth: "neutral" } }).svg + iconBox(520, 160, 170, HA.heart(0, 14, .36, {}), at(u, 0, .3)) + chip("بيتعب", 520, 290, ORANGE, at(u, .4, .3), 20);
});
// 20 · many think coughing hard over and over will save your heart — no
shot(22, still(W[0], W[1], W[2]), function (u, d, t) {
  var cough = Math.sin(t * 7) > .2, s = "";
  for (var i = 0; i < 3; i++) { var k = (t * 2 + i / 3) % 1; s += G("", '<path d="M' + f(MX + 40 + k * 70) + ' ' + f(HY - 150 * S + i * 14) + ' q14 -8 28 0" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>', 1 - k); }
  return roomMan(t, { face: { eyes: cough ? .2 : .7, brows: "worried", mouth: cough ? "open" : "frown" }, nod: cough ? .15 : 0 }) + s + chip("كحّ جامد", 470, 160, "#6d6a64", at(u, .3, .3), 22);
});
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return roomMan(t) + chip("كحّ جامد", 470, 160, "#6d6a64", 1, 22) + cross(470, 160, 1.3, at(u, 0, .5)); });
// 21 · coughing has no evidence behind it, and wastes the ambulance's time
shot(23, still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + '<rect x="90" y="220" width="460" height="230" rx="18" fill="#e3efd9" stroke="' + INK + '" stroke-width="2.4"/>' + T("انشر الرسالة دي…", 525, 280, 24, INK, 800, "start") + T("كحّ جامد كل ثانيتين", 525, 330, 24, INK, 700, "start") + T("هيشغّل قلبك!", 525, 380, 24, INK, 700, "start") +
    cross(320, 335, 2.4, at(u, .3, .6)) + G("", T("ملهاش أي دليل", 320, 560, 38, ORANGE, 800), at(u, .9, .3));
});
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + HA.phone(320, 400, 1.2, { k: 1, call: true }) + HA.stopwatch(500, 640, 60, (t * .25) % 1) + T("كل ثانية بتفرق", 320, 720, 28, ORANGE, 800); });
// 22 · bottom line: call, chew, sit, stay still — four numbered boxes
var REC = [[180, 230], [460, 230], [180, 560], [460, 560]];
function recap(t, n) {
  var b = [HA.phone(0, 0, .55, { k: 1 }), HA.pill(0, 0, .8, {}) + HA.bottle(0, -40, .4).replace("", ""), sitting(t).svg.replace(/^/, ""), ""];
  var s = paper();
  for (var i = 0; i < 4; i++) {
    var k = at(t - chunkT(24, Math.min(3, i + 1)) - (i === 3 ? .7 : 0), 0, .3), x = REC[i][0], y = REC[i][1];
    var art = i === 0 ? HA.phone(0, 0, .55, { k: 1 }) : i === 1 ? HA.pill(0, 10, .9, {}) : i === 2 ? '<g transform="translate(-' + f((SX + 70) * .38) + ' -' + f((SFL - 150) * .38) + ') scale(.38)">' + sitting(t).svg + '</g>' : '<g transform="translate(-' + f((SX + 70) * .38) + ' -' + f((SFL - 150) * .38) + ') scale(.38)">' + sitting(t, { face: { eyes: .2 } }).svg + '</g>' + T("ثابت", 0, 128, 24, ORANGE, 800);
    s += G("", '<rect x="' + (x - 125) + '" y="' + (y - 145) + '" width="250" height="290" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>' + G('translate(' + x + ' ' + y + ')', art) + callout(String(i + 1), x - 105, y - 125, 1, 18), k);
  }
  return s;
}
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return recap(t); });
// 23 · the oddest: about one heart attack in five passes without its owner feeling it at all
function oneIn5(k) { return appear(k, N("1", 410, 170, 70, ORANGE) + T("من", 320, 160, 44, ORANGE, 800) + N("5", 230, 170, 70, ORANGE)); }
var H5 = [[120, 300], [320, 300], [520, 300], [220, 520], [420, 520]];
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { var s = paper(); H5.forEach(function (p, i) { s += appear(at(u, .1 + i * .15, .3), HA.heart(p[0], p[1], .45, {})); }); return s; });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var s = paper(); H5.forEach(function (p, i) { s += i === 4 ? HA.heart(p[0], p[1], .45, { block: 1, dead: .6 }) : dim(at(u, .2, .4), HA.heart(p[0], p[1], .45, {})); });
  return s + G("", '<circle cx="420" cy="520" r="120" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="12 8"/>', at(u, .2, .4)) + oneIn5(at(u, .4, .4));
});
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var s = paper(); H5.forEach(function (p, i) { s += i === 4 ? HA.heart(p[0], p[1], .45, { block: 1, dead: .6 }) : dim(1, HA.heart(p[0], p[1], .45, {})); });
  return s + '<circle cx="420" cy="520" r="120" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="12 8"/>' + oneIn5(1) + chip("من غير أعراض", 220, 690, INK, at(u, .2, .3), 24);
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: him, the pain marks building with the words (chest, left arm, jaw). line 1: «برد؟ إرهاق؟» crossed out. line 2: his heart and a stopwatch
  var x = 300, y = 640 - 208 * 1.3, s = 1.3, l0 = LN[0], k0 = clamp((t - l0.start) / Math.max(1, l0.end - l0.start));
  var m = manPain(x, y, s, t, { face: li >= 2 ? { eyes: 1.2, brows: "raised", mouth: "o" } : { eyes: .75, brows: "worried", mouth: "frown" } }), J = m.joints, h = J.head, c = [x + 12 * s, y - 84 * s];
  var g = '<rect x="-20" y="636" width="660" height="40" fill="#e3d7bd"/>' + HA.line([[-20, 640], [640, 640]], INK, 2.2) + m.svg;
  var ox = (t * 160) % 200, e = ""; for (var q = -1; q < 5; q++) { var b0 = q * 200 - ox; e += (q === -1 ? "M" : "L") + f(b0) + " 600 L" + f(b0 + 70) + " 600 L" + f(b0 + 82) + " 586 L" + f(b0 + 94) + " 616 L" + f(b0 + 108) + " 540 L" + f(b0 + 122) + " 624 L" + f(b0 + 134) + " 600"; }
  g = '<path d="' + e + '" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-linejoin="round" opacity=".55"/>' + g;
  var bt = HA.beat(t); g += '<circle cx="' + f(c[0] + 6) + '" cy="' + f(c[1]) + '" r="' + f(34 + 22 * bt) + '" fill="' + ORANGE + '" opacity="' + f(.12 + .3 * bt) + '"/>' + HA.heart(c[0] + 6, c[1], .16 * (1 + .25 * bt), { hi: "all" });
  g += HA.zap(c[0] + 10, c[1], clamp(k0 * 4), 0, 1.2) + HA.zap(J.el[1][0] + 8, J.el[1][1] + 10, clamp(k0 * 3 - 1.2), 60, 1) + HA.zap(h[0] + 20, h[1] + 30, clamp(k0 * 3 - 2), 40, .9);
  if (li === 1) { var k1 = ease((t - LN[1].start) / .3); g += G("", '<rect x="400" y="60" width="190" height="120" rx="30" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><circle cx="420" cy="200" r="9" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + T("برد؟", 495, 110, 30, MUTE, 800) + T("إرهاق؟", 495, 160, 30, MUTE, 800), k1) + cross(495, 120, 1.4, clamp((t - LN[1].start - 1.2) / .6)); }
  if (li >= 2) { var k2 = ease((t - LN[2].start) / .3); g += G("", iconBox(500, 130, 170, HA.heart(0, 18, .38, {})), k2) + G("", HA.stopwatch(110, 110, 52, ((t - LN[2].start) * .25) % 1), k2); }
  return g;
};
SCENE.bumper = function (u, t) {
  var b = HA.beat(t), g = HA.heart(90, 112, .3, { hi: "all" });
  var e = "M0 170 H50 L60 150 L70 190 L80 120 L92 196 L100 170 H180";
  return g + draw(e, (t * .8) % 1.2, ORANGE, 3);
};
SCENE.outro = function (svg, u, t) {
  return HA.heart(120, 150, .42, { block: 1, dead: .5 }) + HA.phone(300, 140, .42, { k: 1 }) + HA.pill(420, 160, .5, {}) +
    '<g transform="translate(470 30) scale(.32)">' + sitting(t).svg + '</g>' +
    callout("1", 300, 50, ease(u / .3)) + callout("2", 420, 110, ease(u / .3 - .5)) + callout("3", 500, 60, ease(u / .3 - 1)) + callout("4", 575, 120, ease(u / .3 - 1.5));
};
