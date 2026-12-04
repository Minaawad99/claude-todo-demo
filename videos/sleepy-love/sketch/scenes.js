window.CHUNKS = [[0.0, 0.3, 0.55], [0.0, 0.4444, 0.7593], [0.0, 0.5667], [0.0, 0.4194], [0.0, 0.3922, 0.7647], [0.0, 0.4348, 0.8261], [0.0, 0.2615, 0.6615, 0.8769], [0.0, 0.4643], [0.0, 0.1587, 0.2857, 0.4286, 0.6508], [0.0, 0.7105], [0.0, 0.4286], [0.0, 0.1, 0.2, 0.5286, 0.7429], [0.0, 0.32, 0.62], [0.0, 0.4821, 0.7679], [0.0, 0.1978, 0.3626, 0.6044, 0.8242], [0.0, 0.3542, 0.625], [0.0, 0.2676, 0.5775, 0.7887], [0.0], [0.0, 0.2667, 0.56, 0.8], [0.0, 0.3167, 0.65, 0.95], [0.0, 0.3103, 0.6552], [0.0, 0.1702, 0.2872, 0.4681, 0.6064, 0.8617], [0.0, 0.1948, 0.4675, 0.7273], [0.0, 0.1739, 0.3804, 0.5761, 0.7283], [0.0], [0.0, 0.5946], [0.0, 0.6304]];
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

// ── «ليه بتنعس جنب اللي بتحبه؟» — shots. People from the shared person kit; the brain after the reference's cut brain
// (v04 / v11 in videos/_reference/tabizzay), the sleep graph after v04, the closed airway inset after v04's «الزور القفل».
// Camera: holds still on one drawing, flies (~1.8 s) in onto the part being talked about and back out. Life is in the
// drawing: breathing, blinks, the siren turning, hormone dots flowing, the needle moving.
var FULL = [320, 393, 1], CP = still(320, 470, 1.3);
function tt() { return window.__t; }
function blink(t, ph) { return ((t + (ph || 0)) % 3.7) < .13 ? .05 : 1; }
function br(t) { return (Math.sin(t * 1.6) + 1) / 2; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '"/>' + T(txt, 0, sz * .38, sz, "#fbf8f1", 800)); }
function bubble(x, y, w, h, inner, k, tail) {   // a speech bubble with its tail toward (tail[0], tail[1])
  k = pop(k == null ? 1 : k); if (k <= 0) return ""; tail = tail || [x, y + h / 2 + 30];
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<path d="M' + f(tail[0] - x - 10) + ' ' + f(h / 2 - 2) + ' L' + f(tail[0] - x) + ' ' + f(tail[1] - y) + ' L' + f(tail[0] - x + 12) + ' ' + f(h / 2 - 2) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.2"/>' +
    '<rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '" rx="' + f(h / 2) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.2"/><path d="M' + f(tail[0] - x - 8) + ' ' + f(h / 2 - 1.2) + ' H' + f(tail[0] - x + 10) + '" stroke="#fbf8f1" stroke-width="3"/>' + inner);
}
function zzz(x, y, t, sz, k) { if (k != null && k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * .45 + i / 3) % 1; s += G("", N("z", x + p * 40 + i * 4, y - p * 90, sz * (.6 + .5 * p), BLUE), Math.sin(p * Math.PI) * (k == null ? 1 : k)); } return s; }

// ── the living room: wall, window at night, floor lamp, rug ──
var FL = 640;
function room(t, night) {
  var s = '<path d="M-400 ' + FL + ' H1040" stroke="' + INK + '" stroke-width="2.4"/>' + '<rect x="-400" y="' + FL + '" width="1440" height="400" fill="#e2d6bb"/>';
  for (var i = 0; i < 12; i++) s += '<path d="M' + (-380 + i * 130) + ' ' + (FL + 6) + ' l-60 200" stroke="#cdbf9f" stroke-width="2"/>';
  // window with the night sky and the moon
  s += R(70, 120, 150, 170, night === false ? "#cfe0e8" : "#3b4a63", 3) + '<path d="M145 120 V290 M70 205 H220" stroke="' + INK + '" stroke-width="3"/>';
  if (night !== false) s += '<circle cx="186" cy="156" r="15" fill="#efe6c8"/><circle cx="193" cy="150" r="13" fill="#3b4a63"/>' + [[98, 150], [120, 240], [190, 250], [104, 270]].map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(1.8 + .8 * Math.sin(t * 2 + i)) + '" fill="#efe6c8"/>'; }).join("");
  s += R(62, 290, 166, 10, "#c9b48c", 2);
  // curtains either side of the window, swaying a little in the draught from the window
  [[52, -1, 0], [238, 1, 1.7]].forEach(function (c) { var x = c[0], d = c[1], sw = 14 * Math.sin(t * 1.25 + c[2]), sw2 = 8 * Math.sin(t * 1.25 + c[2] + .9);
    s += P("M" + (x - 24) + " 108 L" + (x + 24) + " 108 C" + f(x + 26 + sw2) + " 190 " + f(x + 30 + sw) + " 260 " + f(x + 28 + sw) + " 330 L" + f(x - 28 + sw) + " 330 C" + f(x - 26 + sw2) + " 250 " + (x - 22) + " 180 " + (x - 24) + " 108 Z", "#b9654e", 2.2) +
      '<path d="M' + x + ' 112 C' + f(x + 2 + sw2) + ' 200 ' + f(x + 4 + sw) + ' 270 ' + f(x + sw) + ' 328" stroke="#8f4a38" stroke-width="2" fill="none"/>'; });
  s += '<path d="M24 106 H266" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  // floor lamp on the right, its warm glow breathing
  s += '<ellipse cx="580" cy="300" rx="' + f(70 + 4 * Math.sin(t * 1.3)) + '" ry="60" fill="#f2d48a" opacity=".35"/>' + P("M548 260 L612 260 L596 210 L564 210 Z", "#e9c98a", 2.2) + '<path d="M580 260 V' + FL + '" stroke="' + INK + '" stroke-width="4"/>' + '<ellipse cx="580" cy="' + FL + '" rx="26" ry="6" fill="' + INK + '"/>';
  return s;
}
// ── the couple on the sofa (front view). o.doze 0..1 (his eyes close, head falls toward her), o.wife: "talk" | "frown" | "smile" | "calm",
//    o.hold: hands meet on the sofa, o.tense: he sits upright, wide-eyed, o.lean: her head on his shoulder 0..1
var MAN = { outfit: { base: "home", colors: { shirt: "#8fa7bd", shirtD: "#6e889f" } } };
var WIFE = { outfit: "woman" };
function couple(t, o) {
  o = o || {}; var S = 1, SIT = FL - 114 * S, MX = 228, WX = 408, dz = clamp(o.doze || 0) * (1 - .28 * (.5 + .5 * Math.sin(t * 1.7))),   /* a dozing head nods: drops, half lifts, drops */ s = PERSON.sofaFront(318, FL + 4, 430, S);
  var mk = function (x) { return [{ to: [x - 40, SIT + 2], hand: "relaxed", bend: 1, rot: 70 }, { to: [x + 40, SIT + 2], hand: "relaxed", bend: -1, rot: 110 }]; };
  var ma = mk(MX), wa = mk(WX);
  if (o.hold) { ma[1] = { to: [318, SIT + 24], hand: "relaxed", bend: -1, rot: 80 }; wa[0] = { to: [322, SIT + 20], hand: "relaxed", bend: 1, rot: 100 }; }
  var tense = o.tense || 0;
  var man = PERSON.front(Object.assign({ x: MX, y: SIT, s: S, legs: "sit", breath: br(t), slump: .15 + .45 * dz - .15 * tense,
    head: { tilt: 28 * dz + 1.5 * Math.sin(t * .9) * (1 - dz), turn: .15 + .2 * dz, nod: .25 * dz },
    face: { eyes: tense ? (blink(t) > .5 ? 1.25 : .05) : lerp(blink(t, .9), .02, dz), brows: tense ? "worried" : dz > .5 ? "neutral" : "neutral", mouth: tense ? "frown" : dz > .6 ? "neutral" : "smile", tired: dz > .3, look: [.4, 0] },
    arms: ma }, MAN));
  var wf = o.wife || "talk", talking = wf === "talk" && (Math.sin(t * 11) > 0);
  var lean = o.lean || 0;
  var wom = PERSON.front(Object.assign({ x: WX, y: SIT, s: S, legs: "sit", breath: br(t + 1),
    head: { tilt: -6 - 10 * lean + 1.4 * Math.sin(t * 1.1), turn: -.35 },
    face: { eyes: blink(t, 2.1) * (wf === "calm" ? .45 : 1), look: [-.7, .1], brows: wf === "frown" ? "worried" : wf === "smile" ? "raised" : "neutral", mouth: wf === "frown" ? "frown" : wf === "smile" ? "smile" : wf === "calm" ? "smile" : talking ? "open" : "neutral" },
    arms: wa }, WIFE));
  s += man.svg + wom.svg;
  return { svg: s, man: man.joints.head, wife: wom.joints.head };
}
// ── the cut brain (midsagittal, facing right) as in the reference v11, in a magnifier circle. o.amyg 0..1 (fear centre lit),
//    o.alarm (siren on top), o.oxy 0..1 (oxytocin dots running from the hypothalamus), o.labels
function brain(cx, cy, sc, t, o) {
  o = o || {}; var id = "br" + (++CLIPN), s = "";
  var cer = "M-170 40 C-186 -40 -140 -122 -60 -142 C20 -162 122 -142 166 -72 C192 -30 186 30 160 60 C140 86 100 90 70 82 C40 74 22 88 -10 96 C-60 110 -112 100 -142 80 C-160 70 -168 56 -170 40 Z";
  s += '<clipPath id="' + id + '"><path d="' + cer + '"/></clipPath>';
  s += P("M-22 40 C-26 92 -30 140 -34 196 L8 196 C12 140 18 92 26 46 Z", "#cf8f78", 2.4);                                   // brainstem
  s += '<ellipse cx="-104" cy="112" rx="60" ry="40" fill="#c98d78" stroke="' + INK + '" stroke-width="2.4"/>';            // cerebellum, striped
  for (var j = -3; j <= 3; j++) s += '<path d="M' + (-150) + ' ' + (112 + j * 10) + ' Q-104 ' + (100 + j * 11) + ' -58 ' + (112 + j * 10) + '" stroke="' + INK + '" stroke-width="1.2" fill="none" opacity=".7"/>';
  s += P(cer, "#e0a58e", 2.8);
  var gy = ""; for (var i = 0; i < 46; i++) { var x = -165 + hash(i) * 330, y = -140 + hash(i + 50) * 230, a = hash(i + 99) * 6.28, L = 26 + hash(i + 7) * 22;
    gy += '<path d="M' + f(x) + ' ' + f(y) + ' q' + f(Math.cos(a) * L * .5 + 8) + ' ' + f(Math.sin(a) * L * .5 - 8) + ' ' + f(Math.cos(a) * L) + ' ' + f(Math.sin(a) * L) + ' t' + f(Math.cos(a + .8) * L * .7) + ' ' + f(Math.sin(a + .8) * L * .7) + '" stroke="#a8654f" stroke-width="2" fill="none" stroke-linecap="round"/>'; }
  s += '<g clip-path="url(#' + id + ')">' + gy + '</g>';
  s += P("M-96 4 C-86 -56 70 -62 98 -12 C104 6 86 12 76 2 C46 -36 -62 -36 -78 8 Z", "#f3e1d2", 2.2);                          // corpus callosum
  s += '<ellipse cx="4" cy="22" rx="34" ry="22" fill="#8d9256" stroke="' + INK + '" stroke-width="2.2"/>';                 // thalamus
  var ox = clamp(o.oxy || 0), hc = ox > 0 ? "#7fa3bf" : "#d9b3a0";
  s += '<ellipse cx="44" cy="50" rx="17" ry="11" fill="' + hc + '" stroke="' + INK + '" stroke-width="2"/>';              // hypothalamus
  s += '<path d="M48 60 L54 72" stroke="' + INK + '" stroke-width="2.4"/>' + C(56, 78, 8, "#d9b3a0", 2);                   // pituitary
  var am = clamp(o.amyg || 0), pul = am * (.75 + .25 * Math.sin(t * 9));
  s += '<ellipse cx="86" cy="74" rx="17" ry="11" fill="' + (am > 0 ? "rgba(189,85,47," + f(.25 + .75 * pul) + ")" : "#ead2c3") + '" stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 3"/>';   // amygdala (deep, dashed)
  if (am > .05) for (var r = 0; r < 3; r++) { var p = (t * 1.3 + r / 3) % 1; s += '<ellipse cx="86" cy="74" rx="' + f(17 + 30 * p) + '" ry="' + f(11 + 20 * p) + '" fill="none" stroke="' + ORANGE + '" stroke-width="2.4" opacity="' + f(am * (1 - p)) + '"/>'; }
  if (ox > 0) for (var d = 0; d < 14; d++) { var q = (t * .35 + d / 14) % 1, a2 = -2.6 + hash(d) * 1.4, rr = 20 + q * 150; s += C(44 + Math.cos(a2) * rr * .9, 50 + Math.sin(a2) * rr * .55 - q * 20, 4.5, BLUE, 1.2).replace("<circle", '<circle opacity="' + f(ox * Math.sin(q * Math.PI)) + '"'); }
  if (o.labels) {
    var lk = o.lk == null ? 1 : o.lk;
    if (o.labels.indexOf("amyg") >= 0) s += label(86, 74, 60, 172, "مركز الخوف", ORANGE, lk, 18);
    if (o.labels.indexOf("hypo") >= 0) s += label(44, 50, 120, 150, "تحت المهاد", BLUE, lk, 16);
  }
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(sc) + ')', s) + (o.alarm ? siren(cx + 0 * sc, cy - 175 * sc, t, o.alarm) : "");
}
function brainCircle(cx, cy, R0, t, o) {   // the brain in a ringed magnifier, as the reference shows it
  // a soft glare slides across the lens every 4 s (the magnifier catching the light), so the held brain shots keep a little life
  var id = "lens" + Math.round(cx) + "_" + Math.round(cy) + "_" + Math.round(R0), ph = (t / 4) % 1, gx = cx - R0 * 1.6 + ph * R0 * 3.2;
  var glare = '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (R0 - 2) + '"/></clipPath><g clip-path="url(#' + id + ')" opacity=".55">' +
    '<path d="M' + f(gx) + ' ' + f(cy - R0) + ' l60 0 l-' + f(R0 * .7) + ' ' + f(R0 * 2) + ' l-60 0 Z" fill="#fffdf6"/>' +
    '<path d="M' + f(gx + 80) + ' ' + f(cy - R0) + ' l18 0 l-' + f(R0 * .7) + ' ' + f(R0 * 2) + ' l-18 0 Z" fill="#fffdf6"/></g>';
  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + R0 + '" fill="#f4ecdb" stroke="' + INK + '" stroke-width="3"/>' + brain(cx + 6, cy - 6, R0 / 215, t, o) + glare;
}
// a rotating siren lamp; k = how loud
function siren(x, y, t, k) {
  k = clamp(k); var s = "", a = t * 6;
  for (var i = 0; i < 2; i++) { var b = a + i * Math.PI, dx = Math.cos(b); s += '<path d="M' + f(x) + ' ' + f(y - 10) + ' L' + f(x + dx * 170 - 30) + ' ' + f(y - 50) + ' L' + f(x + dx * 170 + 30) + ' ' + f(y + 10) + ' Z" fill="' + ORANGE + '" opacity="' + f(k * .28 * Math.abs(dx)) + '"/>'; }
  s += R(x - 30, y + 6, 60, 12, "#5a5048", 2) + P("M" + (x - 22) + " " + (y + 6) + " L" + (x - 22) + " " + (y - 18) + " Q" + x + " " + (y - 44) + " " + (x + 22) + " " + (y - 18) + " L" + (x + 22) + " " + (y + 6) + " Z", k > 0 ? (Math.sin(t * 12) > 0 ? "#d9603a" : "#b84a2a") : "#b9aea0", 2.2);
  return s + '<path d="M' + (x - 10) + ' ' + (y - 20) + ' q4 -10 12 -12" stroke="#fbf8f1" stroke-width="3" fill="none" stroke-linecap="round"/>';
}
// the kidney with the adrenal gland cap on top (where adrenaline and cortisol come from)
function adrenal(x, y, s, t, k) {
  var g = P("M-34 -30 C-10 -60 40 -52 44 -8 C48 30 30 62 0 64 C-24 66 -40 44 -30 22 C-24 10 -10 10 -12 -4 C-14 -16 -40 -12 -34 -30 Z", "#b36a55", 2.4) +
    P("M-30 -34 C-24 -62 16 -74 34 -50 C24 -46 4 -44 -30 -34 Z", k > 0 ? "#e0a040" : "#d9c08a", 2.2);
  if (k > 0) for (var i = 0; i < 6; i++) { var p = (t * .8 + i / 6) % 1; g += C(30 + p * 70, -50 + Math.sin(p * 6 + i) * 10, 4, ORANGE, 1).replace("<circle", '<circle opacity="' + f(k * (1 - p)) + '"'); }
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g);
}
// the alarm gauge (HUD): v 0..1
function gauge(x, y, v, t) {
  var s = '<rect x="' + (x - 78) + '" y="' + (y - 62) + '" width="156" height="104" rx="10" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i <= 10; i++) { var a = Math.PI * (1 + i / 10), c = i > 6 ? ORANGE : i > 3 ? "#c9962a" : OLIVE; s += '<path d="M' + f(x + Math.cos(a) * 44) + ' ' + f(y + Math.sin(a) * 44) + ' L' + f(x + Math.cos(a) * 56) + ' ' + f(y + Math.sin(a) * 56) + '" stroke="' + c + '" stroke-width="5"/>'; }
  var w = clamp(v + .02 * Math.sin(t * 7) * v), a1 = Math.PI * (1 + w);
  s += '<path d="M' + x + ' ' + y + ' L' + f(x + Math.cos(a1) * 48) + ' ' + f(y + Math.sin(a1) * 48) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' + C(x, y, 6, INK, 0);
  return s + T("الإنذار", x, y + 30, 18, INK, 800);
}
// ── the workday: him at the office desk, wide awake
function desk(t, k) {
  var S = 1, SIT = 560, MX = 320;
  var p = PERSON.front({ x: MX, y: SIT, s: S, legs: "sit", breath: br(t), outfit: "office", head: { tilt: 1.5 * Math.sin(t * 1.4), turn: .1 * Math.sin(t * .7) },
    face: { eyes: blink(t) > .5 ? 1.2 : .05, brows: "worried", mouth: "neutral", look: [.5 * Math.sin(t * .8), .3] },
    arms: [{ to: [MX - 70, 548], hand: "flat", bend: 1, rot: 10 }, { to: [MX + 76, 546], hand: "flat", bend: -1, rot: 170 }] });
  var s = '<path d="M-400 680 H1040" stroke="' + INK + '" stroke-width="2.4"/>' + R(110, 290, 160, 110, "#f4ecdb", 2) + T("خطة", 190, 330, 20, INK, 800) + '<path d="M130 350 H250 M130 372 H220" stroke="' + MUTE + '" stroke-width="3"/>' +
    p.svg + R(90, 548, 460, 22, "#b08a5e", 2.4) + R(110, 570, 420, 110, "#c9a274", 2.4) + '<path d="M320 570 V680" stroke="' + INK + '" stroke-width="2"/>';
  s += P("M380 548 L392 490 L470 490 L478 548 Z", "#5a6470", 2.2) + R(372, 544, 116, 8, "#8f98a2", 1.6) + '<rect x="398" y="496" width="64" height="44" fill="' + f(0) + '" opacity="0"/>' + '<rect x="398" y="497" width="66" height="44" fill="#a9c3dc" opacity="' + f(.6 + .2 * Math.sin(t * 3)) + '"/>';
  s += R(150, 520, 70, 28, "#fbf8f1", 1.6) + R(156, 512, 70, 28, "#fbf8f1", 1.6);
  // the office wall clock, its hands racing: the whole long day going by
  var cx = 520, cy = 330, mA = t * 150, hA = t * 12.5;
  s += C(cx, cy, 50, "#fbf8f1", 3) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var a = i * Math.PI / 6, r0 = i % 3 ? 42 : 36; return '<path d="M' + f(cx + Math.sin(a) * r0) + ' ' + f(cy - Math.cos(a) * r0) + ' L' + f(cx + Math.sin(a) * 46) + ' ' + f(cy - Math.cos(a) * 46) + '" stroke="' + INK + '" stroke-width="' + (i % 3 ? 1.6 : 3) + '"/>'; }).join("") +
    '<path d="M' + cx + ' ' + cy + ' L' + f(cx + Math.sin(hA * Math.PI / 180) * 24) + ' ' + f(cy - Math.cos(hA * Math.PI / 180) * 24) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M' + cx + ' ' + cy + ' L' + f(cx + Math.sin(mA * Math.PI / 180) * 38) + ' ' + f(cy - Math.cos(mA * Math.PI / 180) * 38) + '" stroke="' + ORANGE + '" stroke-width="3.4" stroke-linecap="round"/>' + C(cx, cy, 4, INK, 0);
  return s;
}
function car(x, y, s, col) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', P("M-56 10 L-50 -10 L-30 -14 L-16 -34 L28 -34 L44 -14 L58 -10 L60 10 Z", col || "#c0573a", 2.2) + P("M-12 -30 L-4 -14 L22 -14 L16 -30 Z", "#cfe0e8", 1.6) + C(-32, 12, 11, "#3b3f4a", 2) + C(36, 12, 11, "#3b3f4a", 2)); }
function bill(x, y, s) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', R(-48, -26, 96, 52, "#a7c29a", 2.2, 4) + C(0, 0, 14, "#8fae80", 1.6) + N("£", 0, 7, 20, INK) + R(-40, -18, 80, 36, "none", 1.2, 2)); }
function papers(x, y, s) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', R(-30, -38, 60, 76, "#fbf8f1", 2) + R(-36, -32, 60, 76, "#fbf8f1", 2) + '<path d="M-26 -18 H14 M-26 -4 H14 M-26 10 H4" stroke="' + MUTE + '" stroke-width="3"/>'); }
// ── the guard at the gate
var GUARD = { outfit: { top: "shirt", hat: "cap", feet: "boots", colors: { shirt: "#9a9566", shirtD: "#7b7650", pants: "#6f6b48", pantsD: "#575437", hat: "#6f6b48", hatD: "#575437" } } };
function rifle(x, y, ang, s) { return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ') scale(' + f(s || 1) + ')', P("M-4 -150 L4 -150 L5 -20 L16 10 L18 60 L-6 64 L-8 20 L-5 -20 Z", "#5a4632", 2) + R(-3, -40, 10, 30, "#3b3f4a", 1.6)); }
function booth(x) { return R(x - 70, 300, 140, 340, "#e8dcc0", 2.6) + P("M" + (x - 86) + " 300 L" + x + " 250 L" + (x + 86) + " 300 Z", "#b5523a", 2.6) + R(x - 44, 340, 88, 90, "#cfe0e8", 2.2) + '<path d="M' + (x - 70) + ' 470 H' + (x + 70) + '" stroke="' + INK + '" stroke-width="2"/>'; }
function barrier(x, y, t) { var s = R(x - 14, y - 70, 28, 70, "#d8ccae", 2.2), L = 300; s += G('translate(' + (x) + ' ' + (y - 60) + ')', R(0, -8, L, 16, "#fbf8f1", 2.2) + [0, 1, 2, 3, 4].map(function (i) { return '<rect x="' + (14 + i * 60) + '" y="-8" width="30" height="16" fill="' + ORANGE + '"/>'; }).join("") + R(0, -8, L, 16, "none", 2.2)); return s; }
function stool(x, k) { return G("", R(x - 34, 562, 68, 12, "#a9784d", 2.2) + '<path d="M' + (x - 28) + ' 574 L' + (x - 38) + ' 640 M' + (x + 28) + ' 574 L' + (x + 38) + ' 640" stroke="' + INK + '" stroke-width="5"/>', k); }
function guardScene(t, sit, k) {   // sit 0..1: standing at attention → sitting on the stool, the rifle leaned on the booth
  var s = '<path d="M-400 ' + FL + ' H1040" stroke="' + INK + '" stroke-width="2.4"/>' + '<rect x="-400" y="' + FL + '" width="1440" height="400" fill="#d8ccae"/>' + booth(160) + barrier(470, FL, t);
  var X = 330, gp;
  if (sit < .5) {
    gp = PERSON.front(Object.assign({ x: X, y: FL - 210, s: 1, legs: "stand", breath: br(t), head: { tilt: 1.2 * Math.sin(t) }, face: { eyes: blink(t) > .5 ? 1.15 : .05, brows: "angry", mouth: "neutral", look: [.6 * Math.sin(t * .6), 0] },
      arms: [{ to: [X - 48, FL - 150], hand: "fist", bend: 1 }, { to: [X + 52, FL - 160], hand: "fist", bend: -1, rot: 90 }] }, GUARD));
    s += stool(X + 150, 1) + gp.svg + rifle(X + 58, FL - 130, 0, 1);
  } else {
    gp = PERSON.front(Object.assign({ x: X + 150, y: 560 - 24, s: 1, legs: "sit", breath: br(t * .6), slump: .25, head: { tilt: -8, turn: -.1 }, face: { eyes: .55, brows: "neutral", mouth: "smile", tired: true },
      arms: [{ to: [X + 110, 540], hand: "relaxed", bend: 1, rot: 70 }, { to: [X + 190, 540], hand: "relaxed", bend: -1, rot: 110 }] }, GUARD));
    s += rifle(238, FL - 10, -14, 1) + stool(X + 150, 1) + gp.svg;
  }
  return s;
}
// ── the sleep graph (after v04): stages awake / dreams / light / deep, REM in blue
var LEV = { W: 0, R: 1, L: 2, D: 3 };
function hypno(x, y, w, h, seq, k, hl) {
  var tot = seq.reduce(function (a, q) { return a + q[1]; }, 0), cx = x, d = "", s = "", prev = null;
  var lab = ""; ["صاحي", "أحلام", "خفيف", "عميق"].forEach(function (n, i) { lab += T(n, x - 8, y + i * h / 3 + 6, 15, i === 1 ? BLUE : INK, 700, "start"); s += '<path d="M' + x + ' ' + f(y + i * h / 3) + ' H' + (x + w) + '" stroke="#d6c9ab" stroke-width="1" stroke-dasharray="4 4"/>'; });
  seq.forEach(function (q) { var ww = q[1] / tot * w, yy = y + LEV[q[0]] * h / 3; d += (prev == null ? "M" : " L") + f(cx) + " " + f(yy) + " L" + f(cx + ww) + " " + f(yy);
    if (q[0] === "R") s += '<rect x="' + f(cx) + '" y="' + f(yy - 7) + '" width="' + f(ww) + '" height="14" fill="' + BLUE + '" opacity="' + f(hl ? .9 : .55) + '"/>'; cx += ww; prev = yy; });
  return G("", lab, clamp(k * 3)) + sweep(x - 4, y - 20, w + 8, h + 40, k, "r", s + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>');
}
var ALONE = [["W", 2], ["L", 3], ["D", 6], ["L", 3], ["R", 1.5], ["W", .6], ["R", 1], ["L", 4], ["D", 4], ["L", 3], ["R", 1.2], ["W", .5], ["R", 1.2], ["L", 4], ["D", 2], ["L", 3], ["R", 1.4], ["W", .6], ["R", 1.6], ["L", 3]];
var TOGETHER = [["W", 2], ["L", 3], ["D", 6], ["L", 3], ["R", 3.4], ["L", 4], ["D", 4], ["L", 3], ["R", 3.9], ["L", 4], ["D", 2], ["L", 3], ["R", 4.6], ["L", 3]];
// ── the bio moment: the drawing behind blurs, a hand taps the link on a phone (memory: the user's look after «الرز البايت»)
function blurred(inner, k) { var id = "bl" + (++CLIPN); return '<filter id="' + id + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="' + f(7 * clamp(k)) + '"/></filter><g filter="url(#' + id + ')" opacity="' + f(1 - .35 * clamp(k)) + '">' + inner + '</g>'; }
function phone(x, y, t, k, tap) {
  k = pop(k); if (k <= 0) return ""; var s = R(-110, -190, 220, 380, "#2b2a2e", 3, 26) + R(-98, -170, 196, 340, "#fbf8f1", 1.6, 12);
  s += C(-50, -120, 28, "#e2c48a", 2) + T("إيه الحكاية؟", 36, -122, 18, INK, 800) + '<path d="M-80 -70 H80 M-80 -50 H50" stroke="' + MUTE + '" stroke-width="5" stroke-linecap="round"/>';
  s += '<rect x="-84" y="-28" width="168" height="34" rx="17" fill="' + (tap > 0 ? "#d9b13a" : "#f0d36a") + '" stroke="' + INK + '" stroke-width="2"/>' + T("🔗 اللينك", 0, -5, 18, INK, 800);
  if (tap > 0) for (var r = 0; r < 2; r++) { var p = (tap * 1.4 + r * .5) % 1; s += '<circle cx="10" cy="-11" r="' + f(10 + 40 * p) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(1 - p) + '"/>'; }
  for (var i = 0; i < 3; i++) s += R(-84 + i * 58, 30, 52, 52, ["#d8ccae", "#cfe0e8", "#e0a58e"][i], 1.4, 4);
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', s);
}
function tapHand(x, y, t) { var press = Math.max(0, Math.sin(t * 5)) * 10; return PERSON.hand([x + 40, y + 150 - press], -Math.PI * .62, "point", 1, 2.4, PERSON.colors, false); }
function bioPill(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="-150" y="-28" width="300" height="56" rx="28" fill="#f0c93a" stroke="' + INK + '" stroke-width="2.4"/>' + T("اللينك في البايو ↑", 0, 10, 26, INK, 800)); }
// ── being watched: a big eye over him, a clipboard of marks
function bigEye(x, y, t, k) { k = pop(k); if (k <= 0) return ""; var lk = 8 * Math.sin(t * 1.3); return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<path d="M-90 0 Q0 -60 90 0 Q0 60 -90 0 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + C(lk, 4, 26, "#4a6f8a", 2.4) + C(lk, 4, 12, INK, 0) + C(lk + 6, -4, 4, "#fff", 0)); }
function clipboard(x, y, k, t) { k = pop(k); if (k <= 0) return ""; var s = R(-56, -74, 112, 148, "#c9a274", 2.4, 6) + R(-46, -58, 92, 124, "#fbf8f1", 1.6) + R(-20, -82, 40, 16, "#8f98a2", 2, 3);
  for (var i = 0; i < 4; i++) { s += '<path d="M-36 ' + (-36 + i * 28) + ' H10" stroke="' + MUTE + '" stroke-width="4"/>'; s += cross(28, -38 + i * 28, .28, clamp((t * 1.2) - i * .5)); }
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', s); }
// ── a safe house outline round the couple
function shield(x, y, s, k, col) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * k) + ')', P("M0 -50 L42 -34 C42 10 26 36 0 52 C-26 36 -42 10 -42 -34 Z", col || "#7fa3bf", 3) + draw("M-18 2 L-4 16 L22 -14", 1, "#fbf8f1", 7)); }
// ── lying in bed (side view) for the snoring line, and the closed airway (after v04 «الزور القفل»)
function bedSleeper(t, snore) {
  var BX = 70, BW = 500, TOP = 520, s = R(BX, TOP, BW, 40, "#e9e0cc", 2.4, 6) + R(BX - 10, TOP + 40, BW + 20, 60, "#a9784d", 2.4, 4) + R(BX - 22, 400, 24, 240, "#8a6040", 2.4, 4) + R(BX + BW, 470, 22, 170, "#8a6040", 2.4, 4);
  s += '<ellipse cx="' + (BX + 100) + '" cy="' + (TOP - 4) + '" rx="62" ry="20" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.2"/>';
  var o = { x: BX + 158, y: TOP - 34, s: 1, dir: 1, rot: -90, breath: (Math.sin(t * (snore ? 2.6 : 1.5)) + 1) / 2, outfit: { base: "home", colors: { shirt: "#8fa7bd", shirtD: "#6e889f" } },
    head: { tilt: -6 }, legs: [{ hip: 0, knee: 5, ankle: -12 }, { hip: 3, knee: 8, ankle: -8 }], arms: [{ sh: -4, el: 18 }, { sh: 4, el: 18 }], face: { eyes: 0, mouth: snore ? "open" : "neutral" } };
  s += PERSON.side(o).svg;
  s += P("M" + (BX + 170) + " " + (TOP - 30) + " C" + (BX + 260) + " " + (TOP - 70) + " " + (BX + 420) + " " + (TOP - 70) + " " + (BX + BW - 10) + " " + (TOP - 24) + " L" + (BX + BW - 10) + " " + TOP + " L" + (BX + 170) + " " + TOP + " Z", "#a9b9c8", 2.4);   // the blanket
  if (snore) for (var i = 0; i < 3; i++) { var p = (t * .9 + i / 3) % 1; s += G("", T("خ", BX + 70 + p * 30, TOP - 80 - p * 90, 22 + 16 * p, ORANGE, 800), Math.sin(p * Math.PI)); }
  if (!snore) s += zzz(BX + 110, TOP - 70, t, 30);
  return s;
}
function airway(cl, t) {   // sagittal head and throat in an inset: cl 0..1 = the tongue falls back and shuts the airway
  var s = P("M-120 -150 C-40 -170 50 -150 70 -90 C78 -66 96 -50 104 -30 C110 -16 96 -10 92 0 C98 14 94 26 84 30 C92 40 86 56 70 60 C66 80 60 100 40 110 L40 200 L-120 200 Z", "#e0a98a", 2.6);
  s += P("M-40 -40 C-10 -70 70 -60 80 -30 C70 -24 40 -26 10 -20 C-10 -16 -30 -20 -40 -40 Z", "#f0c8b8", 2);               // nasal passage
  var bk = 16 * clamp(cl);
  s += P("M-36 200 L-36 40 C-38 10 -46 -10 -40 -40 L-10 -24 C-4 6 -6 30 -6 60 L-6 200 Z", "#7d4a3a", 2.2);                  // the airway (dark)
  s += P("M" + f(-6 - bk) + " 70 C" + f(-14 - bk) + " 30 " + f(10 - bk) + " 0 40 6 C70 12 82 36 72 56 C60 76 30 86 " + f(-6 - bk) + " 70 Z", "#c96a6a", 2.4);   // tongue
  s += P("M-10 -24 C-20 -14 " + f(-22 - bk * .6) + " 0 " + f(-18 - bk * .6) + " 14 C-8 10 -4 -6 -10 -24 Z", "#d98a8a", 2);  // soft palate
  if (cl < .5) for (var i = 0; i < 4; i++) { var p = (t * .8 + i / 4) % 1; s += C(-22, -30 + p * 220, 4, "#cfe0e8", 1).replace("<circle", '<circle opacity="' + f(Math.sin(p * Math.PI)) + '"'); }
  return s;
}
// ── ducks in a row on the water (after mallard photos): dir +1 faces right; eye open or shut; awake half brain mark
function duck(x, y, dir, open, t, s) {
  s = s || 1; var g = "", bob = 2 * Math.sin(t * 1.4 + x);
  g += P("M-58 6 C-60 -22 -30 -34 4 -32 C30 -30 52 -20 58 0 C60 20 40 30 0 30 C-30 30 -56 24 -58 6 Z", "#a88a6a", 2.4);      // body
  g += P("M-58 0 L-78 -16 L-62 12 Z", "#7a6450", 2);                                                                         // tail
  g += P("M-30 -14 C-10 -24 20 -22 34 -8 C20 2 -10 6 -30 -14 Z", "#8a9aa8", 1.8);                                            // wing
  g += '<path d="M-24 -10 L20 -10" stroke="#3f5f8a" stroke-width="5"/>';                                                     // the blue speculum
  g += P("M24 -26 C26 -46 40 -58 56 -56 C72 -54 76 -40 70 -30 C66 -22 50 -22 40 -18 Z", "#3d6b45", 2.2);                    // green head, resting low
  g += '<path d="M30 -20 C40 -16 56 -18 66 -26" stroke="#fbf8f1" stroke-width="4" fill="none"/>';                            // white neck ring
  g += P("M70 -44 L94 -40 C96 -36 92 -33 72 -35 Z", "#e2b43a", 2);                                                           // bill
  g += open ? C(58, -44, 5, "#fbf8f1", 1.6) + C(59, -44, 2.6, INK, 0) : '<path d="M53 -44 q5 4 10 0" stroke="' + INK + '" stroke-width="2.2" fill="none"/>';
  return G('translate(' + f(x) + ' ' + f(y + bob) + ') scale(' + f(dir * s) + ' ' + f(s) + ')', g);
}
function water(t, y) { var s = '<rect x="-400" y="' + y + '" width="1440" height="600" fill="#9fb7c3"/>'; for (var i = 0; i < 6; i++) s += wave(-60, y + 20 + i * 30, 700, y + 20 + i * 30, t * .3 + i, "#6f8ea2", 4, 40, 1, 2); return s; }
function ducks(t, mid) {   // the row: edge ducks face outward with one eye open; middle ones fully asleep (mid highlights them)
  var s = water(t, 520), X = [95, 245, 395, 545];
  X.forEach(function (x, i) { var edge = i === 0 || i === 3; s += duck(x, 510, i === 0 ? -1 : 1, edge, t, .78); });
  return s;
}
function halfBrain(x, y, k, side) {   // a small brain from above: one half lit (awake), one asleep
  k = pop(k); if (k <= 0) return "";
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', P("M0 -40 C-30 -40 -44 -20 -44 0 C-44 24 -26 40 0 40 Z", side < 0 ? "#e2a062" : "#cdd5dc", 2.2) + P("M0 -40 C30 -40 44 -20 44 0 C44 24 26 40 0 40 Z", side > 0 ? "#e2a062" : "#cdd5dc", 2.2) +
    T("صاحي", side < 0 ? -26 : 26, 64, 14, ORANGE, 800) + T("نايم", side < 0 ? 26 : -26, 64, 14, BLUE, 800));
}


// ── the couple asleep in bed, seen from straight above (the user's plan view, Dec 2026): a little of the bedroom round the
//    bed — wood floor, rug, two bedside tables with lamps, slippers. The people are the person kit's front view lying on the
//    back (from above, lying flat = the front view), heads on the pillows, the blanket up to the chest, her hand on his chest.
//    o.hand: her hand rests on him · o.tilt 0..1: heads turned toward each other · o.awake: his eyes (0 shut)
function bedTop(t, o) {
  o = o || {}; var s = "", i, tl = o.tilt == null ? 1 : o.tilt;
  s += '<rect x="-400" y="-400" width="1440" height="1600" fill="#d9c39b"/>';                                     // wood floor, planks from above
  for (i = -6; i < 20; i++) s += '<path d="M' + (i * 48) + ' -400 V1200" stroke="#c4aa7c" stroke-width="2"/>' + '<path d="M' + (i * 48) + ' ' + (60 + (i * 137) % 300) + ' h48 M' + (i * 48) + ' ' + (420 + (i * 211) % 300) + ' h48" stroke="#c4aa7c" stroke-width="2"/>';
  s += '<rect x="-400" y="-400" width="1440" height="452" fill="#c2a878"/>';                                       // the wall, cut (plan): hatched band
  for (i = -20; i < 40; i++) s += '<path d="M' + (i * 22) + ' 52 L' + (i * 22 + 52) + ' 0" stroke="#a88f62" stroke-width="2"/>';
  s += '<path d="M-400 52 H1040" stroke="' + INK + '" stroke-width="3.2"/>' + '<rect x="-400" y="52" width="1440" height="44" fill="#e6d6b4"/>';   // the wall's face, seen a little from in front
  s += '<rect x="-400" y="88" width="1440" height="8" fill="#b89c6e"/><path d="M-400 96 H1040" stroke="' + INK + '" stroke-width="2.4"/>';         // skirting board
  s += '<path d="M-400 0 H1040" stroke="' + INK + '" stroke-width="2.4"/>';
  s += R(80, 250, 480, 520, "#b5735a", 2.2, 6) + R(94, 264, 452, 492, "none", 1.4, 4).replace('stroke="#2a2016"', 'stroke="#e9d3b8"');   // rug
  s += '<rect x="148" y="122" width="364" height="612" rx="12" fill="#2a2016" opacity=".16"/>';                   // soft shadow under the bed
  s += R(132, 96, 376, 34, "#7c5434", 2.4, 6) + R(140, 128, 360, 596, "#a9784d", 2.4, 8);                         // headboard, frame
  s += R(150, 134, 340, 580, "#f4efe4", 2, 6);                                                                    // mattress sheet
  function phoneTop(x, y, lit) { return R(x - 11, y - 19, 22, 38, "#2b2a2e", 1.8, 4) + '<rect x="' + (x - 8) + '" y="' + (y - 15) + '" width="16" height="29" rx="2" fill="' + (lit ? "#9fc0d6" : "#4a4e58") + '"/>' + '<circle cx="' + x + '" cy="' + (y - 17) + '" r="1.2" fill="#8f98a2"/>'; }
  function stand(x, side) {   // a bedside table against the wall: lamp at the back, phone at the front
    var g = '<rect x="' + (x - 38) + '" y="104" width="84" height="84" rx="4" fill="#2a2016" opacity=".14"/>' + R(x - 42, 100, 84, 84, "#a9784d", 2.2, 4) + '<path d="M' + (x - 34) + ' 108 H' + (x + 34) + '" stroke="#7c5434" stroke-width="2"/>';
    var lx = x - side * 14;
    g += '<circle cx="' + lx + '" cy="130" r="' + f(40 + 3 * Math.sin(t * 1.3)) + '" fill="#f2d48a" opacity=".3"/>' + C(lx, 130, 19, "#efe0b8", 2.2) + C(lx, 130, 6, "#c9962a", 1.6);
    return g + phoneTop(x + side * 16, 158, false);
  }
  s += stand(88, -1) + stand(552, 1);   // a phone on each side
  s += '<ellipse cx="104" cy="560" rx="14" ry="26" fill="#6e889f" stroke="' + INK + '" stroke-width="2"/><ellipse cx="128" cy="566" rx="14" ry="26" fill="#6e889f" stroke="' + INK + '" stroke-width="2"/>';   // slippers
  s += R(198, 140, 118, 72, "#fbf8f1", 2.2, 22) + R(324, 140, 118, 72, "#fbf8f1", 2.2, 22) + '<ellipse cx="262" cy="184" rx="34" ry="24" fill="#e6dccb"/><ellipse cx="378" cy="184" rx="34" ry="24" fill="#e6dccb"/>';                      // pillows
  s += '<path d="M210 158 q16 -10 30 0 M402 158 q16 -10 30 0" stroke="#d9cfbd" stroke-width="2" fill="none"/>';
  function lying(x, who, tilt, face, arm0) {   // lying flat on the back = the kit's front view; head centre put on the pillow
    var base = Object.assign({ x: x, y: 0, s: .9, legs: "stand", lying: true, breath: br(t + x), head: { tilt: tilt, turn: tilt > 0 ? .25 : -.25 }, face: face,
      arms: [arm0 || { rel: [-26, 150], hand: "relaxed", bend: 1 }, { rel: [26, 150], hand: "relaxed", bend: -1 }] }, who);
    var hy = PERSON.front(base).joints.head[1]; base.y = 180 - hy; return PERSON.front(base);
  }
  s += lying(262, MAN, 10 * tl, { eyes: o.awake || 0, mouth: "neutral", brows: "neutral", tired: true }).svg;   // he is asleep
  var herHand = null;   // her arms lie by her sides under the blanket, like his          // her own arm, from her shoulder, the hand on his chest
  var her = lying(378, WIFE, -12 * tl, { eyes: blink(t, 1.3), look: [-.8, .1], mouth: "smile", brows: "neutral" }, herHand); s += her.svg;   // she is awake, looking at him
  var b = 3.5 * Math.sin(t * 1.6);                                                                                // the blanket rises with the breath
  s += P("M144 300 C210 " + f(290 - b) + " 280 " + f(292 + b) + " 320 298 C360 " + f(292 - b) + " 430 " + f(290 + b) + " 496 300 L500 690 C470 704 420 700 380 706 C320 712 250 702 200 708 C170 710 150 700 140 690 Z", "#8fa7bd", 2.6);
  s += P("M144 300 C210 " + f(290 - b) + " 280 " + f(292 + b) + " 320 298 C360 " + f(292 - b) + " 430 " + f(290 + b) + " 496 300 L497 326 C430 " + f(316 + b) + " 360 " + f(318 - b) + " 320 324 C280 " + f(318 + b) + " 210 " + f(316 - b) + " 143 326 Z", "#f4efe4", 2.2);   // the sheet folded over the top
  for (i = 0; i < 6; i++) s += '<path d="M' + (166 + i * 52) + ' 340 L' + (150 + i * 52 + 40) + ' 690" stroke="#7f97ad" stroke-width="1.4" stroke-dasharray="6 6" fill="none"/>';   // quilt stitching
  s += '<path d="M262 340 C' + f(258 + b) + ' 460 266 560 258 680 M378 340 C' + f(382 - b) + ' 460 374 560 380 680" stroke="#a9bccd" stroke-width="10" stroke-linecap="round" fill="none" opacity=".7"/>';   // the two bodies under it
  s += '<path d="M320 334 C318 460 324 580 320 690" stroke="#6e889f" stroke-width="3" fill="none" opacity=".6"/>';                                 // the dip between them
  if (herHand) {   // her arm lies on top of the blanket: draw her again, masked to the arm from the shoulder to the fingertips
    var J = her.joints, a = J.sh[0], e = J.el[0], w = J.wr[0], L = Math.hypot(w[0] - e[0], w[1] - e[1]) || 1, tip = [w[0] + (w[0] - e[0]) / L * 44, w[1] + (w[1] - e[1]) / L * 44], id = "arm" + (++CLIPN);
    s += '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="-400" y="-400" width="1440" height="1600"><path d="M' + f(a[0] - 4) + ' ' + f(a[1] + 6) + ' L' + f(e[0]) + ' ' + f(e[1]) + ' L' + f(w[0]) + ' ' + f(w[1]) + ' L' + f(tip[0]) + ' ' + f(tip[1]) + '" stroke="#fff" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"/></mask>';
    s += '<g mask="url(#' + id + ')">' + her.svg + '</g>';
  }
  return s;
}

// ════ shots ════
// 4 · a small rule first — the brain in its circle appears
var BC = [320, 400, 1], AM = [395, 420, 2.1], HY = [345, 400, 1.7];
function brainShot(o) { return function (u, d, t) { return paper() + brainCircle(320, 400, 250, t, typeof o === "function" ? o(u, d, t) : o); }; }
shot(4, still(BC[0], BC[1], BC[2]), function (u, d, t) { return paper() + appear(at(u, 0, .8), brainCircle(320, 400, 250, t, {})) + tag("قاعدة صغيرة", 320, 110, at(u, .5, .3), 26, ORANGE); });
// 5 · the brain won't let you sleep until it is sure you're safe
shot(5, still(BC[0], BC[1], BC[2]), brainShot({}));
shot([5, 1], still(BC[0], BC[1], BC[2]), function (u, d, t) { return paper() + brainCircle(320, 400, 250, t, {}) + iconBox(530, 120, 140, shield(0, 0, 1.1, 1), at(u, 0, .3)) + G("", T("أمان؟", 530, 230, 24, BLUE, 800), at(u, .3, .3)); });
// 6 · inside you an alarm: adrenaline and cortisol, alert to any danger
shot(6, still(BC[0], BC[1], BC[2]), function (u, d, t) { return paper() + brainCircle(320, 400, 250, t, { alarm: at(u, 0, .4), amyg: at(u, .5, .6) }); });
shot([6, 1], fly(BC, [320, 470, 1.3], 1.8), function (u, d, t) {
  return paper() + brainCircle(320, 400, 250, t, { alarm: 1, amyg: 1 }) + iconBox(520, 640, 170, adrenal(0, 10, 1, t, 1), at(u, .2, .3)) +
    chip("أدرينالين", 200, 690, ORANGE, at(u, .6, .3), 20) + chip("كورتيزول", 200, 740, ORANGE, at(u, 1, .3), 20);
});
shot([6, 2], fly([320, 470, 1.3], AM, 1.8), function (u, d, t) { return paper() + brainCircle(320, 400, 250, t, { alarm: 1, amyg: 1, labels: ["amyg"], lk: at(u, 1, .6) }); });
hud([6, 1], 10, function (u, t) { var L = window.TIMING.lines; return gauge(560, 90, .2 + .65 * ease(u / 1.5), t); });
// 7 · so why do you stay awake all day? — the office
shot(7, still(320, 430, 1), function (u, d, t) { return paper() + desk(t) + G("", '<g transform="rotate(' + f(9 * Math.sin(t * 2.4)) + ' 130 230)">' + T("؟", 130, 270, 120, ORANGE, 800) + '</g>', at(u, .3, .3)); });
// 8 · work, traffic, money — all things the brain has to guard you from
shot(8, fly([320, 430, 1], [320, 424, 1.05], 2.0), function (u, d, t) { return paper() + desk(t) + iconBox(100, 150, 130, papers(0, 0, 1), at(u, 0, .3)); });
shot([8, 1], still(320, 424, 1.05), function (u, d, t) { return paper() + desk(t) + iconBox(100, 150, 130, papers(0, 0, 1), 1) + iconBox(240, 150, 130, car(0, 6, .9), at(u, 0, .3)); });
shot([8, 2], still(320, 424, 1.05), function (u, d, t) { return paper() + desk(t) + iconBox(100, 150, 130, papers(0, 0, 1), 1) + iconBox(240, 150, 130, car(0, 6, .9), 1) + iconBox(380, 150, 130, bill(0, 0, 1), at(u, 0, .3)); });
shot([8, 3], still(320, 424, 1.05), function (u, d, t) { return paper() + desk(t) + iconBox(100, 150, 130, papers(0, 0, 1), 1) + iconBox(240, 150, 130, car(0, 6, .9), 1) + iconBox(380, 150, 130, bill(0, 0, 1), 1) + siren(320, 300, t, at(u, 0, .4)); });
// 9 · like a soldier at the gate, not allowed to sit
shot(9, still(320, 430, 1), function (u, d, t) { return paper() + guardScene(t, 0); });
shot([9, 1], still(400, 470, 1.25), function (u, d, t) { return paper() + guardScene(t, 0) + cross(480, 560, .9, at(u, .2, .5)); });
// 10 · so what happens next to your wife?
shot(10, CP, function (u, d, t) { var c = couple(t, { wife: "talk" }); return paper() + room(t) + c.svg + G("", T("؟", 320, 260, 100, ORANGE, 800), at(u, .3, .3)); });
// 11 · touch, a hug, the voice you know → oxytocin
shot(11, still(320, 470, 1.2), function (u, d, t) { return paper() + room(t) + couple(t, { hold: true, wife: "calm" }).svg + label(320, 552, 420, 690, "اللمسة", INK, at(u, .2, .5), 22); });
shot([11, 1], CP, function (u, d, t) { return paper() + room(t) + couple(t, { hold: true, wife: "calm", lean: at(u, 0, 1) }).svg + label(360, 380, 470, 200, "الحضن", INK, at(u, .2, .5), 22); });
shot([11, 2], CP, function (u, d, t) { var c = couple(t, { hold: true, wife: "talk", lean: 1 }); return paper() + room(t) + c.svg + wave(c.wife[0] - 30, c.wife[1] + 10, c.wife[0] - 110, c.wife[1] - 30, t, BLUE, 6, 18, at(u, 0, .6), 3); });
shot([11, 3], fly(FULL, HY, 1.8), function (u, d, t) { return paper() + brainCircle(320, 400, 250, t, { oxy: at(u, .3, 1), amyg: .7 }); });
shot([11, 4], still(HY[0], HY[1], HY[2]), function (u, d, t) { return paper() + brainCircle(320, 400, 250, t, { oxy: 1, amyg: .7, labels: ["hypo"] }) + chip("أوكسيتوسين", 330, 250, BLUE, at(u, .1, .3), 22); });
// 12 · it calms the fear centre and lowers cortisol
shot(12, fly(HY, AM, 1.8), function (u, d, t) { return paper() + brainCircle(320, 400, 250, t, { oxy: 1, amyg: .7 * (1 - at(u, 1, 1.4)), labels: ["amyg"] }); });
shot([12, 2], fly(AM, BC, 1.8), function (u, d, t) { return paper() + brainCircle(320, 400, 250, t, { oxy: 1, amyg: 0 }); });
hud([12, 2], 13, function (u, t) { return gauge(560, 90, .85 - .7 * ease(u / 1.4), t); });
// 13 · the soldier finally says: this place is safe… and puts the rifle down
shot(13, still(400, 470, 1.25), function (u, d, t) { return paper() + guardScene(t, 0) + G("", bubble(250, 230, 220, 70, T("المكان ده أمان", 0, 9, 24, BLUE, 800), 1, [300, 290]), at(u, .4, .3)); });
shot([13, 2], still(320, 430, 1), function (u, d, t) { return paper() + guardScene(t, 1) + zzz(560, 330, t, 30); });
hud([13, 2], 14, function (u, t) { return gauge(560, 90, .12, t); });
// 14 · a study in Germany: couples who sleep side by side — the bed from above (the user's plan view), then the sleep graph
var BEDZ = function (t) { return zzz(196, 226, t, 34); };
shot(14, fly([320, 400, 1], [320, 392, 1.07], 2.2), function (u, d, t) { return paper() + bedTop(t) + BEDZ(t) + tag("ألمانيا · 2020", 320, 40, at(u, .2, .3), 24, INK); });
shot([14, 2], fly([320, 392, 1.07], [320, 300, 1.45], 1.8), function (u, d, t) { return paper() + bedTop(t) + BEDZ(t) + tag("ألمانيا · 2020", 320, 40, 1, 24, INK); });
shot([14, 3], still(320, 400, 1), function (u, d, t) { return paper() + tag("ألمانيا · 2020", 320, 110, 1, 24, INK) + T("نوم لوحده", 300, 220, 24, INK, 800) + hypno(110, 260, 480, 150, ALONE, at(u, 0, .9)) +
  T("جنب مراته", 300, 490, 24, BLUE, 800) + hypno(110, 530, 480, 150, TOGETHER, at(u, .5, 1.4)); });
shot([14, 4], still(320, 400, 1), function (u, d, t) { return paper() + tag("ألمانيا · 2020", 320, 110, 1, 24, INK) + dim(.7, T("نوم لوحده", 300, 220, 24, INK, 800) + hypno(110, 260, 480, 150, ALONE, 1)) +
  T("جنب مراته", 300, 490, 24, BLUE, 800) + hypno(110, 530, 480, 150, TOGETHER, 1, true) + label(370, 553, 250, 740, "أحلام أطول", BLUE, at(u, .1, .5), 22) + label(510, 553, 470, 740, "أقل تقطيع", BLUE, at(u, .7, .5), 22); });
// 15 · but one condition… without it, it all stops (the cliffhanger)
shot(15, CP, function (u, d, t) { var c = couple(t, { doze: .8, wife: "calm" }); return paper() + room(t) + c.svg + zzz(c.man[0] + 20, c.man[1] - 50, t, 26); });
shot([15, 1], CP, function (u, d, t) { return paper() + dim(.75, room(t) + couple(t, { doze: .8, wife: "calm" }).svg) + tag("شرط واحد", 320, 250, at(u, 0, .3), 44, ORANGE) + G("", '<g transform="rotate(' + f(9 * Math.sin(t * 2.4)) + ' 470 270)">' + T("؟", 470, 300, 90, ORANGE, 800) + '</g>', at(u, .5, .3)); });
// 16 · the bio line: the drawing blurs, a hand taps the link
function bioBg(t) { return room(t) + couple(t, { doze: .8, wife: "calm" }).svg; }
shot(16, CP, function (u, d, t) { var k = at(u, 0, .5); return paper() + blurred(bioBg(t), k) + phone(320, 430, t, at(u, .2, .4), u > 1.6 ? u - 1.6 : 0) + (u > .6 ? tapHand(320, 410, u > 1.6 ? u : 0) : "") + bioPill(320, 200, at(u, .4, .3)); });
// 17 · back to the condition: the blur clears
shot(17, CP, function (u, d, t) { return paper() + blurred(bioBg(t), 1 - at(u, 0, .5)) + tag("الشرط", 320, 240, at(u, .4, .3), 40, ORANGE); });
// 18 · feeling watched, judged for every word: the alarm stays on, even next to her
shot(18, CP, function (u, d, t) { return paper() + room(t) + couple(t, { tense: 1, wife: "calm" }).svg + bigEye(320, 225, t, at(u, .2, .4)) + G("", T("متراقب", 320, 300, 24, ORANGE, 800), at(u, .6, .3)); });
shot([18, 1], CP, function (u, d, t) { return paper() + room(t) + couple(t, { tense: 1, wife: "calm" }).svg + bigEye(320, 225, t, 1) + iconBox(500, 250, 130, clipboard(0, 6, .85, u), at(u, 0, .3)); });
hud([18, 2], 19, function (u, t) { return gauge(100, 90, .85, t); });
shot([18, 3], CP, function (u, d, t) { return paper() + room(t) + couple(t, { tense: 1, wife: "talk" }).svg + bigEye(320, 225, t, 1) + siren(320, 312, t, 1); });
// 19 · many think the dozing means he's bored or not interested. No.
shot(19, CP, function (u, d, t) { var c = couple(t, { doze: 1, wife: "frown" }); return paper() + room(t) + c.svg + zzz(c.man[0] + 20, c.man[1] - 50, t, 26) + bubble(460, 240, 200, 70, T("زهقان مني؟", 0, 9, 24, INK, 800), at(u, .2, .3), [430, 300]); });
shot([19, 3], CP, function (u, d, t) { var c = couple(t, { doze: 1, wife: "frown" }); return paper() + room(t) + c.svg + bubble(460, 240, 200, 70, T("زهقان مني؟", 0, 9, 24, INK, 800), 1, [430, 300]) + cross(460, 240, 1.4, at(u, .1, .5)); });
// 20 · it means his body decided this is the one place it doesn't need to guard — the bed from above, she watches him sleep
shot(20, fly([320, 400, 1], [320, 392, 1.07], 2.2), function (u, d, t) { return paper() + bedTop(t) + BEDZ(t); });
shot([20, 2], fly([320, 392, 1.07], [320, 250, 1.6], 1.8), function (u, d, t) { return paper() + bedTop(t) + BEDZ(t) + tag("المكان الوحيد", 320, 74, at(u, .6, .3), 26, BLUE) + shield(470, 74, .45, at(u, .9, .3)); });
// 21 · but if he dozes everywhere, with loud snoring: maybe sleep apnoea — see a doctor
shot(21, fly([320, 430, 1], [320, 440, 1.07], 2.2), function (u, d, t) { return paper() + bedSleeper(t, false) + iconBox(120, 150, 130, papers(0, 0, .8), at(u, 0, .3)) + iconBox(320, 150, 130, car(0, 6, .8, "#8fa7bd"), at(u, .3, .3)) + T("في كل حتة", 520, 160, 24, ORANGE, 800); });
shot([21, 2], fly([320, 440, 1.07], [320, 430, 1], 1.4), function (u, d, t) { return paper() + bedSleeper(t, true) + label(170, 470, 300, 260, "شخير عالي", ORANGE, at(u, .2, .5), 22); });
shot([21, 3], still(320, 430, 1), function (u, d, t) { return paper() + dim(.4, bedSleeper(t, true)) + inset(440, 270, 170, G("scale(.85)", airway(at(u, .5, 1.2) * (.8 + .2 * Math.sin(t * 2)), t)), at(u, 0, .3)) + tag("الزور بيقفل", 440, 90, at(u, 1, .3), 22, ORANGE) + label(474, 304, 520, 340, "اللسان", INK, at(u, .6, .5), 16); });
shot([21, 5], still(320, 430, 1), function (u, d, t) {
  var doc = PERSON.front({ x: 0, y: 0, s: .38, legs: "stand", outfit: "doctor", breath: br(t), face: { eyes: blink(t), mouth: "smile" }, arms: [{ to: [-30, 30], hand: "relaxed", bend: 1 }, { to: [30, -40], hand: "point", bend: -1 }] }).svg;
  return paper() + dim(.4, bedSleeper(t, true)) + inset(440, 270, 170, G("scale(.85)", airway(1, t)), 1) + iconBox(140, 170, 180, G("translate(0 10)", doc), at(u, 0, .3)) + G("", T("دكتور", 140, 300, 24, INK, 800), at(u, .3, .3));
});
// 22 · recap: the alarm keeps you up outside, safety turns it off inside, the body takes the chance
function miniStep(x, y, inner, cap, col, k) { return iconBox(x, y, 170, inner, k) + G("", T(cap, x, y + 120, 24, col, 800), clamp(k)); }
shot(22, still(320, 400, 1), function (u, d, t) {
  return paper() + miniStep(320, 170, siren(0, 20, t, 1), "الإنذار برا", ORANGE, at(u, .2, .3)) +
    arrow(320, 320, 320, 370, INK, 4, at(u, 1.2, .4)) + miniStep(320, 460, shield(0, 0, 1, 1), "الأمان جوا", BLUE, at(u, 1.4, .3)) +
    arrow(320, 610, 320, 650, INK, 4, at(u, 2.4, .4)) + G("", zzz(300, 740, t, 34) + T("نوم", 380, 730, 30, OLIVE, 800), at(u, 2.6, .3));
});
// 23 · ducks: the one at the edge sleeps with half a brain, its eye open toward danger
shot(23, still(320, 470, 1), function (u, d, t) { return paper() + ducks(t) + T("صف بط نايم", 320, 200, 28, INK, 800); });
shot([23, 2], fly([320, 470, 1], [150, 470, 2], 1.8), function (u, d, t) { return paper() + ducks(t) + halfBrain(110, 380, at(u, 1, .3), -1); });
shot([23, 4], still(150, 470, 2), function (u, d, t) { return paper() + ducks(t) + halfBrain(110, 380, 1, -1) + arrow(70, 450, 10, 450, ORANGE, 3, at(u, 0, .5)) + G("", T("خطر", 30, 420, 16, ORANGE, 800), at(u, .4, .3)); });
// 24 · the ones in the middle shut both eyes
shot(24, fly([150, 470, 2], [320, 470, 1.4], 1.8), function (u, d, t) { return paper() + ducks(t) + label(285, 476, 320, 380, "مغمّضة الاتنين", BLUE, at(u, 1, .5), 20) + label(435, 476, 330, 380, "", BLUE, at(u, 1, .5), 20); });

// ── opening card (608×660), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: at work, wide awake. line 1: next to his wife on the sofa, his eyes close mid-talk. line 2: she asks «زهقت مني؟»
  var IT = "translate(-104 -200) scale(1.32)";
  if (li === 0) return G("translate(-6 -40) scale(.98)", desk(t)) + siren(304, 110, t, 1);
  var dz = clamp((t - LN[1].start - .3) / 1.4), c = couple(t, { doze: dz, wife: li >= 2 ? "frown" : "talk" });
  var s = G(IT, room(t) + c.svg);
  if (li === 1) s += G(IT, bubble(470, 250, 120, 56, T("…", 0, 8, 30, INK, 800), 1, [440, 300]));
  if (li >= 2) s += G(IT, bubble(450, 250, 210, 70, T("زهقت مني؟", 0, 9, 26, INK, 800), ease((t - LN[2].start) / .3), [430, 310]) + zzz(c.man[0] + 20, c.man[1] - 50, t, 26));
  return s;
};
SCENE.bumper = function (u, t) { return '<g transform="translate(90 112) scale(.32)">' + brain(0, 0, 1, t, { amyg: .5 + .5 * Math.sin(t * 2) }) + '</g>' + zzz(130, 60, t, 22); };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(150 140) scale(.55)">' + brain(0, 0, 1, t, { oxy: 1, amyg: .3 }) + '</g>' + siren(150, 40, t, 1) +
    callout("1", 190, 22, ease(u / .3)) + callout("2", 135, 205, ease(u / .3 - .5)) + callout("3", 230, 215, ease(u / .3 - 1)) +
    '<svg x="372" y="16" width="190" height="252" viewBox="60 50 520 690" preserveAspectRatio="xMidYMid slice">' + bedTop(t) + '</svg>' + R(372, 16, 190, 252, "none", 2) + callout("4", 548, 30, ease(u / .3 - 1.5)) + zzz(430, 70, t, 16);
};
