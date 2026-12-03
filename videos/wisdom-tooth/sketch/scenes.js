window.CHUNKS = [[0.0, 0.3833, 0.7833], [0.0, 0.2615, 0.4615, 0.7538], [0.0], [0.0, 0.4194], [0.0, 0.3333, 0.5965, 0.7895], [0.0, 0.2222, 0.4167, 0.6111, 0.7917], [0.0, 0.2542, 0.4746, 0.7119], [0.0, 0.2963, 0.5, 0.7407], [0.0, 0.3462, 0.6538, 0.8462], [0.0, 0.2391, 0.6087], [0.0, 0.4884, 0.7674], [0.0, 0.169, 0.4085, 0.5915, 0.8169], [0.0, 0.4], [0.0, 0.4138], [0.0, 0.5625], [0.0, 0.1379, 0.2989, 0.4138, 0.6207, 0.8046], [0.0, 0.1972, 0.5775, 0.7887], [0.0], [0.0, 0.1264, 0.3563, 0.5287, 0.6437, 0.8276], [0.0, 0.137, 0.3425, 0.5068, 0.6575, 0.8493], [0.0, 0.3636, 0.6591, 0.9318], [0.0, 0.2857, 0.7347], [0.0, 0.3396, 0.5283, 0.8113], [0.0, 0.2113, 0.4225, 0.6197, 0.9014], [0.0, 0.2262, 0.4286, 0.6548, 0.7738], [0.0], [0.0, 0.6304]];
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

// ── «ضرس العقل» — shots. Drawings in draw.js (WT.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move (user's rule): the frame holds dead still on one drawing, then flies (eased, ~1.8 s) in onto
// the part being talked about and later back out. The life between moves is in the drawing: teeth rising, roots growing,
// the gum swelling, the brush going, blinks.
// The jaw sits at WT.jaw(330, 330): local x → world x − 50, local y → world y + 330. Slots: M3 150, M2 248, M1 350.
var FULL = [320, 350, 1.2], M3Z = [180, 470, 1.75], M3C = [190, 420, 1.35];
var ROOM = 190;                                    // today's jaw: the ramus leaves too little room behind the second molar
function J(o) { return WT.jaw(330, 330, 1, o); }
function chipC(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 14 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-20" width="' + w + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 9, 22, "#fbf8f1", 800)); }
function bob(t, a) { return (a || 3) * Math.sin(t * 2.2); }                       // a small calm bob for a tooth that is moving
function blink(t, ph) { return Math.sin(t * 1.9 + (ph || 0)) > .965 ? .08 : 1; }
function face(x, y, sz, fc, k, t) {   // a face in a framed box
  return iconBox(x, y, sz, '<clipPath id="fc' + (++CLIPN) + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#fc' + CLIPN + ')">' +
    PERSON.head([0, sz * .12 + 1.5 * Math.sin(t * 1.6)], sz / 78, 2 * Math.sin(t * 1.1), { face: Object.assign({ eyes: blink(t) }, fc) }, PERSON.colors) + '</g>', k);
}
function zzz(x, y, t) { var s = ""; for (var i = 0; i < 3; i++) { var u = (t * .45 + i / 3) % 1; s += G("", T("z", x + u * 30 + i * 4, y - u * 60, 18 + i * 6, BLUE, 800), Math.sin(u * Math.PI)); } return s; }

// 4 · «why so late?» — the row of teeth, an empty dashed place at the back and a big «؟»
shot(4, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, ghost: true }) + G("", T("؟", 150, 240, 110, ORANGE, 800), at(u, .3, .3)); });
shot([4, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, ghost: true }) + T("؟", 150, 240, 110, ORANGE, 800) + label(150, 345, 250, 220, "ضرس العقل", ORANGE, at(u, .1, .6), 20); });
shot([4, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {   // the last one: numbered from the front, 3 lands on the empty place
  return paper() + J({ room: ROOM, ghost: true }) + label(150, 345, 250, 220, "ضرس العقل", ORANGE, 1, 20) + callout("1", 350, 290, at(u, .05, .3), 17) + callout("2", 248, 290, at(u, .3, .3), 17) + G("", callout("3", 150, 290, at(u, .55, .3), 19), 1) +
    (u > .7 ? '<circle cx="150" cy="290" r="' + f(24 + 3 * Math.sin(t * 5)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' : "");
});
// 5 · the back teeth come in turn: the first at 6, the second at 12
shot(5, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m1: { rise: .35 }, m2: { rise: 0, crown: 1, root: .3 } }); });
shot([5, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, 0, 1.4); return paper() + J({ room: ROOM, m1: { rise: .35 + .65 * k }, m2: { rise: 0, crown: 1, root: .3 } }) + chipC("6 سنين", 350, 230, OLIVE, at(u, .6, .3)) + arrow(350, 300, 350, 250, OLIVE, 4, at(u, .1, .5) * (1 - at(u, 1.4, .3)));
});
shot([5, 4], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, 0, 1.3); return paper() + J({ room: ROOM, m2: { rise: k, root: .3 + .7 * k } }) + chipC("6 سنين", 350, 230, OLIVE, 1) + chipC("12 سنة", 248, 180, OLIVE, at(u, .5, .3));
});
// 6 · the wisdom tooth starts deep in the jaw bone at 9 — fly in to the bud
shot(6, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: .12 * at(u, .3, 1), root: 0, rise: 0 } }) + chipC("6 سنين", 350, 230, OLIVE, 1) + chipC("12 سنة", 248, 180, OLIVE, 1); });
shot([6, 2], fly(FULL, M3C, 1.8), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: .12 + .2 * at(u, 0, d), root: 0, rise: 0 } }) + label(150, 490, 70, 600, "عضمة الفك", OLIVE, at(u, .6, .5), 18); });
shot([6, 3], still(M3C[0], M3C[1], M3C[2]), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: .32 + .08 * at(u, 0, d), root: 0, rise: 0 } }) + label(150, 490, 70, 600, "عضمة الفك", OLIVE, 1, 18) + chipC("9 سنين", 150, 300, ORANGE, at(u, .1, .3)); });
// 7 · it grows for years inside the bone: the crown first, then the roots
shot(7, fly(M3C, M3Z, 1.8), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: .4 + .3 * at(u, 0, d), root: 0, rise: 0 } }); });
shot([7, 2], still(M3Z[0], M3Z[1], M3Z[2]), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: .7 + .3 * at(u, 0, .9), root: 0, rise: 0 } }) + label(160, 480, 240, 400, "الراس", OLIVE, at(u, .3, .5), 16); });
shot([7, 3], still(M3Z[0], M3Z[1], M3Z[2]), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: 1, root: .55 * at(u, 0, d + .3), rise: 0 } }) + label(160, 480, 240, 400, "الراس", OLIVE, 1, 16) + label(150, 575, 240, 610, "الجدور", BLUE, at(u, .4, .5), 16); });
// 8 · when the roots are long enough it pushes up — between 17 and 25
shot(8, still(M3Z[0], M3Z[1], M3Z[2]), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: 1, root: .55 + .25 * at(u, 0, d), rise: 0 } }) + label(150, 590, 240, 620, "الجدور", BLUE, 1, 16); });
shot([8, 1], fly(M3Z, FULL, 1.8), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .8, rise: .3 * at(u, .3, d) } }) + arrow(150, 400, 150, 300, ORANGE, 5, at(u, .5, .5)); });
shot([8, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .8 + .1 * at(u, 0, d), rise: .3 + .12 * at(u, 0, d) + .01 * bob(t) } }) + arrow(150, 400, 150, 300, ORANGE, 5, 1) + chipC("17–25 سنة", 150, 210, ORANGE, at(u, .2, .3)); });
// 9 · why not just come up like its brothers? — the problem is the room
shot(9, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 + .02 * Math.sin(t * 3) }, ghost: true }) + G("", T("؟", 150, 230, 100, ORANGE, 800), at(u, .2, .3)); });
shot([9, 2], fly(FULL, [190, 400, 1.6], 1.8), function (u, d, t) {
  return paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 + .02 * Math.sin(t * 3) }, ghost: true }) + measure(142, 300, 198, 300, at(u, .8, .6), "") + tag("المكان", 170, 250, at(u, 1.2, .3), 18, ORANGE);
});
// 10 · it arrives last and finds the row full
shot(10, still(190, 400, 1.6), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 + .02 * Math.sin(t * 3) }, ghost: true }) + measure(142, 300, 198, 300, 1, "") + tag("المكان", 170, 250, 1, 18, ORANGE); });
shot([10, 1], fly([190, 400, 1.6], FULL, 1.8), function (u, d, t) {
  var s = paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 + .02 * Math.sin(t * 3) } }); [506, 438, 350, 248].forEach(function (x, i) { s += callout(String(i + 1), x, 290, at(u, .4 + i * .22, .3), 16); }); return s;
});
shot([10, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var s = paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 + .02 * Math.sin(t * 3) } }); [506, 438, 350, 248].forEach(function (x, i) { s += callout(String(i + 1), x, 290, 1, 16); });
  return s + tag("مليان", 380, 210, at(u, .1, .3), 22, ORANGE) + cross(150, 290, .7, at(u, .4, .5));
});
// 11 · like the last man to get on the microbus: full, so he squeezes in or stays standing
shot(11, still(320, 400, 1), function (u, d, t) { return paper() + WT.microbus(40, 300, 1.08, 0, t); });
shot([11, 2], still(320, 400, 1), function (u, d, t) { return paper() + WT.microbus(40, 300, 1.08, 0, t) + tag("كامل", 320, 220, at(u, .1, .3), 24, ORANGE); });
shot([11, 3], still(320, 400, 1), function (u, d, t) { return paper() + WT.microbus(40, 300, 1.08, at(u, 0, 1.2), t) + tag("كامل", 320, 220, 1, 24, ORANGE) + chipC("مزنوق", 120, 620, INK, at(u, .6, .3)); });
shot([11, 4], still(320, 400, 1), function (u, d, t) { return paper() + WT.microbus(40, 300, 1.08, 1, t) + tag("كامل", 320, 220, 1, 24, ORANGE) + chipC("مزنوق", 120, 620, INK, 1) + chipC("واقف", 260, 620, ORANGE, at(u, .1, .3)); });
// 12 · it comes up tilted onto the tooth in front
shot(12, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var k = at(u, .1, 1.4); return paper() + J({ room: ROOM, m3: { crown: 1, root: .95, rise: .42 - .02 * k, tilt: 40 * k, dx: 22 * k } }); });
shot([12, 1], fly(FULL, [200, 420, 1.5], 1.8), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .95, rise: .4, tilt: 40 + 1.5 * Math.sin(t * 3), dx: 22 } }) + arrow(150, 370, 205, 345, ORANGE, 4, at(u, .4, .4)) + tag("مايل", 120, 270, at(u, .7, .3), 20, ORANGE); });
// 13 · or half of it stays hidden under the gum
shot(13, still(200, 420, 1.5), function (u, d, t) { var k = at(u, 0, 1.2); return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: .4 + .42 * k, tilt: 40 * (1 - k) + 10 * k, dx: 22 * (1 - k), half: k > .5 } }); });
shot([13, 1], still(200, 420, 1.5), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: .82, tilt: 10, half: true } }) + label(150, 372, 90, 280, "اللثة", OLIVE, at(u, .1, .5), 18) + tag("نصه مستخبي", 250, 250, at(u, .6, .3), 16, ORANGE); });
// 14 · or it lies asleep in the bone and never comes up
shot(14, fly([200, 420, 1.5], FULL, 1.8), function (u, d, t) { var k = at(u, 0, 1.4); return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: .82 * (1 - k), tilt: 10 + 78 * k, dx: 6 * k } }); });
shot([14, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: 0, tilt: 88, dx: 6 } }) + zzz(190, 430, t) + tag("نايم", 150, 300, at(u, .2, .3), 22, ORANGE); });
// 15 · why didn't the jaw plan for it? — the jaw with a question; then: it has to do with the food you ate as a child
shot(15, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: .4, tilt: 40, dx: 22 } }) + G("", T("؟", 520, 230, 120, ORANGE, 800), at(u, .3, .3)); });
shot([15, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: .4, tilt: 40, dx: 22 } }) + iconBox(390, 150, 130, '<g transform="scale(.9)">' + WT.hardFood() + '</g>', at(u, .1, .3)) + iconBox(520, 150, 120, '<g transform="scale(.8)">' + WT.softFood() + '</g>', at(u, .5, .3));
});
// 16 · the bio line: the drawing blurs behind, a hand taps the link. 17 · back to the jaw: the blur clears
function phone(x, y, t, k) {
  var tap = Math.max(0, Math.sin(t * 5)), s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(pop(k)) + ')">' +
    '<rect x="-110" y="-200" width="220" height="400" rx="28" fill="#2a2a2e" stroke="' + INK + '" stroke-width="3"/><rect x="-98" y="-180" width="196" height="356" rx="14" fill="#fbf8f1"/>' +
    '<circle cx="-56" cy="-120" r="30" fill="' + OLIVE + '" stroke="' + INK + '" stroke-width="2"/>' + T("إيه الحكاية؟", 28, -112, 18, INK, 800) +
    '<rect x="-80" y="-60" width="160" height="12" rx="6" fill="#d8ccae"/><rect x="-80" y="-38" width="120" height="12" rx="6" fill="#d8ccae"/>' +
    '<rect x="-86" y="-2" width="172" height="44" rx="22" fill="#f2c230" stroke="' + INK + '" stroke-width="2.4"/>' + T("اللينك في البايو ↑", 0, 28, 18, INK, 800) +
    (tap > .7 ? '<circle cx="20" cy="20" r="' + f(18 + 20 * (1 - tap)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(tap) + '"/>' : "") + '</g>';
  return s + PERSON.hand([x + 120, y + 150 - 14 * tap], -2.2, "point", 1, 3.2, PERSON.colors);
}
function blurred(inner, b) { var id = "bl" + (++CLIPN); return b > .05 ? '<filter id="' + id + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="' + f(b) + '"/></filter><g filter="url(#' + id + ')" opacity="' + f(1 - .35 * b / 8) + '">' + inner + '</g>' : inner; }
var BIOJAW = function () { return J({ room: ROOM, m3: { crown: 1, root: 1, rise: .4, tilt: 40, dx: 22 } }); };
shot(16, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + blurred(BIOJAW(), 8 * at(u, 0, .5)) + phone(320, 420, t, at(u, .3, .4)); }, { tr: "in" });
shot(17, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + blurred(BIOJAW(), 8 * (1 - at(u, 0, .5))); });
// 18 · long ago people ate hard food that needed a lot of chewing… and the chewing made the jaw grow while it was forming
function chew(t, k) { var s = ""; [[330, 700], [180, 690]].forEach(function (p, i) { var a = .5 + .5 * Math.sin(t * 5 + i); s += arrow(p[0], p[1] + 46, p[0], p[1] + 6 - 10 * a, ORANGE, 5, k); }); return s; }
shot(18, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: null }) + chipC("زمان", 90, 150, OLIVE, at(u, .1, .3)); });
shot([18, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: null }) + chipC("زمان", 90, 150, OLIVE, 1) + iconBox(490, 150, 150, WT.hardFood(), at(u, .1, .3)); });
shot([18, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: null }) + chipC("زمان", 90, 150, OLIVE, 1) + iconBox(490, 150, 150, WT.hardFood(), 1) + chew(t, at(u, 0, .4)); });
shot([18, 4], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, 0, 1.6), room = lerp(ROOM, 80, k); return paper() + J({ room: room, m3: { crown: 1, root: 1, rise: k } }) + chipC("زمان", 90, 150, OLIVE, 1) + iconBox(490, 150, 150, WT.hardFood(), 1) + chew(t, 1) + arrow(room - 40, 420, room - 80, 420, OLIVE, 5, at(u, .2, .5) * (1 - at(u, 1.8, .3)));
});
// 19 · we eat soft food… so the jaw comes out a little smaller, and the room behind the teeth shrinks
shot(19, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 80, m3: {} }) + chipC("دلوقتي", 100, 150, INK, at(u, .1, .3)) + iconBox(490, 150, 150, WT.softFood(), at(u, .3, .3)); });
shot([19, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, .2, 1.8), room = lerp(80, ROOM, k); return paper() + J({ room: room, m3: { crown: 1, root: 1, rise: 1 - .6 * k, tilt: 40 * k, dx: 22 * k } }) + chipC("دلوقتي", 100, 150, INK, 1) + iconBox(490, 150, 150, WT.softFood(), 1) + arrow(room - 90, 420, room - 40, 420, ORANGE, 5, at(u, .2, .5) * (1 - at(u, 2.2, .3)));
});
shot([19, 4], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: .4, tilt: 40 + 1.5 * Math.sin(t * 3), dx: 22 } }) + chipC("دلوقتي", 100, 150, INK, 1) + iconBox(490, 150, 150, WT.softFood(), 1) + measure(142, 300, 198, 300, at(u, .1, .5), "") + tag("بيضيق", 230, 240, at(u, .5, .3), 18, ORANGE); });
// 20 · many think it must always come out… no
shot(20, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 90, m3: {} }) + face(490, 160, 150, { mouth: "neutral", brows: "raised", look: [-.5, .3] }, at(u, 0, .3), t); });
shot([20, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 90, m3: {} }) + face(490, 160, 150, { mouth: "neutral", brows: "raised", look: [-.5, .3] }, 1, t) + tag("لازم يتخلع؟", 160, 230, at(u, 0, .3), 22, INK); });
shot([20, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 90, m3: {} }) + face(490, 160, 150, { mouth: "smile", look: [-.5, .3] }, 1, t) + tag("لازم يتخلع؟", 160, 230, 1, 22, INK) + cross(160, 230, 1.1, at(u, 0, .4)); });
// 21 · if it came up straight and you can clean it with the brush, leave it alone
shot(21, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 90, m3: {} }) + label(150, 335, 90, 220, "مظبوط", OLIVE, at(u, .2, .5), 20); });
shot([21, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 90, m3: {} }) + WT.brush(170 + 24 * Math.sin(t * 6), 262, -6, 1); });
shot([21, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 90, m3: {} }) + WT.brush(170 + 24 * Math.sin(t * 6), 262, -6, 1) + check(490, 170, 1.4, at(u, .1, .5), "#4f8a7a"); });
// 22 · it comes out when it hurts, gets inflamed, or ruins the tooth next to it
var BAD = function (o) { return J(Object.assign({ room: ROOM, m3: { crown: 1, root: 1, rise: .5, tilt: 40, dx: 22 } }, o)); };
shot(22, fly(FULL, [220, 400, 1.4], 1.8), function (u, d, t) { return paper() + BAD({ inflame: .5 * at(u, .2, d) }); });
shot([22, 1], still(220, 400, 1.4), function (u, d, t) { return paper() + BAD({ inflame: .5 + .5 * at(u, 0, .6) }) + tag("التهاب", 140, 250, at(u, .1, .3), 18, RED_TAG); });
shot([22, 2], still(220, 400, 1.4), function (u, d, t) { return paper() + BAD({ inflame: 1, m2: { decay: at(u, .1, .8) } }) + tag("التهاب", 140, 250, 1, 18, RED_TAG) + label(208, 360, 300, 260, "تسوس", "#6b4a2e", at(u, .7, .5), 18); });
var RED_TAG = "#c8453c";
// 23 · bottom line: the last tooth made → comes late → finds it full → stuck (numbered on the one jaw)
shot(23, fly([220, 400, 1.4], FULL, 1.8), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: 1, root: .3, rise: 0 } }) + callout("1", 150, 470, at(u, .6, .3), 18); });
shot([23, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 * at(u, 0, 1) } }) + callout("1", 150, 470, 1, 18) + callout("2", 100, 400, at(u, .3, .3), 18) + arrow(150, 420, 150, 330, ORANGE, 4, at(u, .1, .5)); });
shot([23, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 }, ghost: true }) + callout("1", 150, 470, 1, 18) + callout("2", 100, 400, 1, 18) + measure(142, 300, 198, 300, at(u, 0, .5), "") + callout("3", 170, 250, at(u, .4, .3), 18); });
shot([23, 4], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var k = at(u, 0, .9); return paper() + J({ room: ROOM, m3: { crown: 1, root: .95, rise: .42 - .02 * k, tilt: 40 * k, dx: 22 * k } }) + callout("1", 150, 470, 1, 18) + callout("2", 100, 400, 1, 18) + callout("3", 170, 250, 1, 18) + callout("4", 250, 380, at(u, .5, .3), 18); });
// 24 · the oddest: about one in five has a wisdom tooth missing — not pulled, never made
function heads(t, hi, k) {
  var s = "", hues = ["#3b2519", "#1f1a16", "#4a3426", "#2a211b", "#3b2519"];
  for (var i = 0; i < 5; i++) s += G("", PERSON.head([80 + i * 120, 190 + 1.5 * Math.sin(t * 1.6 + i)], 1.5, 2 * Math.sin(t * 1.1 + i * 2), { face: { eyes: blink(t, i * 1.7), mouth: i === 3 && hi > .5 ? "o" : "smile", brows: i === 3 && hi > .5 ? "raised" : "neutral" } }, Object.assign({}, PERSON.colors, { hair: hues[i] })), at(k, i * .12, .3));
  return s + (hi > 0 ? '<circle cx="440" cy="190" r="' + f(62 + 2 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="9 7" opacity="' + f(hi) + '"/>' : "");
}
function xray(k, lab) {
  if (k <= 0) return ""; return G("", '<rect x="40" y="300" width="560" height="420" rx="6" fill="#26282c" stroke="' + INK + '" stroke-width="3"/><clipPath id="xr' + (++CLIPN) + '"><rect x="40" y="300" width="560" height="420"/></clipPath><g clip-path="url(#xr' + CLIPN + ')"><g transform="translate(60 -30) scale(1.35)">' + WT.jaw(300, 300, 1, { room: 120, xray: true, ghost: true, pm: false }) + '</g></g>', k) +
    label(150, 420, 300, 340, "ما اتعملش", ORANGE, lab, 22);
}
shot(24, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + heads(t, 0, u); });
shot([24, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + heads(t, at(u, .1, .4), 9); });
shot([24, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + heads(t, 1, 9) + xray(at(u, 0, .5), 0); });
shot([24, 4], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + heads(t, 1, 9) + xray(1, at(u, .1, .6)) + cross(470, 160, .5, 0); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: a young man, mouth open, his arch of teeth beside him. line 1: the four at the back glow. line 2: «؟» they may never come
  var s = PERSON.head([190 + 4 * Math.sin(t * .9), 330 + 6 * Math.sin(t * 1.6)], 4.6, -3 + 5 * Math.sin(t * 1.2), { face: { mouth: li >= 2 ? "o" : "open", eyes: blink(t), brows: li >= 1 ? "raised" : "neutral", look: [.5, -.1] } }, PERSON.colors);
  s += '<g transform="translate(460 300)">' + '<rect x="-130" y="-170" width="260" height="300" fill="#f6f0e2" stroke="' + INK + '" stroke-width="2.4"/>' + WT.arch(0, 10, .62, { hi: li >= 1 ? clamp((t - LN[1].start) / .4) : .5 + .5 * Math.sin(t * 3), m3: li >= 2 ? .25 + .2 * Math.sin(t * 3) : 1 }) + '</g>';
  if (li >= 1) s += T("4", 460, 520, 60, ORANGE, 800);
  return s;
};
SCENE.bumper = function (u, t) { return '<g transform="translate(90 56) scale(.95)">' + WT.molar(96, { crown: 1, root: 1 }).replace(/^/, '<g transform="translate(0 ' + f(2 * Math.sin(t * 3)) + ')">') + '</g></g>'; };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(20 -150) scale(.62)">' + WT.jaw(330, 330, 1, { room: ROOM, m3: { crown: 1, root: 1, rise: .4, tilt: 40, dx: 22 } }) + '</g>' +
    callout("1", 112, 120, ease(u / .3)) + callout("2", 82, 80, ease(u / .3 - .5)) + callout("3", 125, 30, ease(u / .3 - 1)) + callout("4", 170, 110, ease(u / .3 - 1.5));
};
