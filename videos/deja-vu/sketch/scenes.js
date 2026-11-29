window.CHUNKS = [[0.0, 0.4103, 0.7692], [0.0, 0.1667, 0.6, 0.8], [0.0, 0.5429], [0.0, 0.4194], [0.0, 0.1864, 0.4576, 0.7288], [0.0, 0.2353, 0.5098, 0.7647], [0.0, 0.3158, 0.4474, 0.6974], [0.0, 0.2581, 0.4355, 0.7097], [0.0], [0.0, 0.2917, 0.5833], [0.0, 0.2812, 0.5938, 0.8594], [0.0], [0.0, 0.3175, 0.619, 0.7937], [0.0, 0.1159, 0.3333, 0.6522, 0.8696], [0.0, 0.3, 0.5667, 0.8333], [0.0, 0.4074], [0.0, 0.1972, 0.5775, 0.7887], [0.0], [0.0, 0.2364, 0.4545, 0.7455], [0.0, 0.2632, 0.6184, 0.8026], [0.0, 0.5], [0.0, 0.2642, 0.5472, 0.6226], [0.0, 0.2449, 0.6939], [0.0, 0.2063, 0.4603, 0.7302], [0.0, 0.2807, 0.6316, 0.9474], [0.0], [0.0, 0.2174, 0.4783, 0.7536], [0.0, 0.3152, 0.4891, 0.6413, 0.8478], [0.0], [0.0, 0.6304]];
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

// ── «الديجا فو» — shots. Drawings in draw.js (DV.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds dead still on one drawing for several lines, then flies (eased, ~1.8 s) in
// onto the part being talked about and later back out. The life is in the drawing: glow breathing, sparks, blinks, breath.
// a fly never runs past its own shot: when the line is shorter than 1.8 s the move finishes in the time it has,
// so the next shot (which starts at the fly's end) never jumps
fly = function (a, b, dur) { return function (u, d) { var D = Math.min(dur || 1.8, Math.max(.6, d - .05)), k = ease(u / D); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), a[2] * Math.pow(b[2] / a[2], k)]; }; };
var HX = 262, HY = 372, HS = 8.5;                          // the big head with the opened skull
function H(o) { return DV.head(HX, HY, HS, o); }
function bp(x, y) { return DV.bpt(HX, HY, HS, x, y); }
var FULL = [320, 393, 1], TMP = [bp(28, 30)[0], bp(28, 30)[1] + 15, 2.1], FRT = [bp(58, -36)[0], bp(58, -36)[1] + 40, 1.9];
function cs(i, j) { return startOf([i, j]); }
function since(t, i, j) { return t - cs(i, j || 0); }
var SURPRISE = { eyes: 1.25, brows: "raised", mouth: "o" }, PUZZLED = { eyes: 1, brows: "worried", mouth: "frown" };
function q(x, y, sz, k) { return G("", T("؟", x, y, sz || 120, ORANGE, 800), k); }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .9) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .4, sz, "#fbf8f1", 800)); }
// arms hang naturally by default (wrists at the top of the thighs, as in videos/person-demo: never a short reach that bends the elbow out)
function armsDown(x, hipY, s) { return [{ to: [x - 50 * s, hipY + 60 * s], hand: "relaxed", bend: 1 }, { to: [x + 50 * s, hipY + 60 * s], hand: "relaxed", bend: -1 }]; }
function standing(x, floorY, s, o) { var y = floorY - 208 * s; return PERSON.front(Object.assign({ x: x, y: y, s: s, legs: "stand", breath: .5 + .5 * Math.sin(window.__t * 1.7), arms: armsDown(x, y, s) }, o)); }
function blink(fc) { var b = Math.sin(window.__t * 2.3 + 1) > .985 ? .05 : 1; return Object.assign({}, fc, { eyes: (fc.eyes || 1) * b }); }

// ── the two lamps (HUD): «مألوف» lights from the feeling, «فين؟» from the memory ──
function lampState(t) {
  var a = 0, b = 0;
  if (t < LN[7].start) { a = clamp((t - cs(6, 2)) / .3); b = clamp((t - cs(6, 3)) / .3); }
  else if (t < LN[8].start) { a = 1; b = 0; }
  else if (t < LN[9].start) { a = 0; b = 0; }
  else if (t < LN[15].start) { a = clamp((t - LN[9].start) / .3); b = t > cs(14, 2) && t < cs(14, 3) + .6 ? (Math.sin(t * 18) > .3 ? .5 : 0) : 0; }
  else { a = .5; b = 0; }
  return [a, b];
}
function lampsHud(t) { var s = lampState(t); return G("translate(522 108) scale(.88) translate(-320 -96)", DV.lamps(320, 96, s[0], s[1])); }
hud(6, 16, function (u, t) { return lampsHud(t); });
hud(17, 23, function (u, t) { return G("translate(522 108) scale(.88) translate(-320 -96)", DV.lamps(320, 96, 1, 0)); });

// 4 · «ديجا فو» — the man in the room again, the French words, «شُفته قبل كده» and the loop
var ROOM_A = { man: "" };
function manInRoom(x, y, s, fc, ghost) {
  var p = DV.roomPt(x, y, s, 150, 70), m = standing(p[0], p[1], .3 * s / 1.25, { outfit: "casual", face: blink(fc || {}) }).svg;
  return (ghost ? G("translate(" + f(ghost) + " " + f(-ghost * .4) + ")", m, .28) : "") + m;
}
shot(4, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + DV.room(320, 440, 1.5, { man: manInRoom(320, 440, 1.5, SURPRISE) }) + G("", N("déjà vu", 320, 150, 76, INK), at(u, .2, .5));
});
shot([4, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + DV.room(320, 440, 1.5, { man: manInRoom(320, 440, 1.5, SURPRISE, 46 * at(u, 0, .8)) }) + N("déjà vu", 320, 150, 76, INK) +
    tag("شُفته قبل كده", 320, 222, at(u, .1, .3), 26, BLUE) + DV.loop(528, 360, 46, at(u, .3, 1.0), ORANGE, 7);
});
// 5 · a small rule first — the head, whole, then the skull opens
shot(5, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ cut: 0, face: { mouth: "smile" } }) + tag("قاعدة صغيرة", 500, 130, at(u, cs(5, 2) - LN[5].start, .3), 24, ORANGE); });
shot([5, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ cut: at(u, .1, .8), face: {} }) + tag("قاعدة صغيرة", 500, 130, 1, 24, ORANGE); });
// 6 · the brain knows a thing two ways: a feeling it is familiar, and a memory of where
shot(6, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({}); });
shot([6, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var p = bp(52, 40); return paper() + H({ glow: at(u, 0, .5) }) + label(p[0], p[1], 470, 560, "مألوف", OLIVE, at(u, .3, .5), 22); });
shot([6, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var p = bp(52, 40), h = bp(-10, 34); return paper() + H({ glow: 1, hippo: at(u, 0, .5) }) + label(p[0], p[1], 470, 560, "مألوف", OLIVE, 1, 22) + label(h[0], h[1], 120, 620, "الذكرى", BLUE, at(u, .3, .5), 22);
});
// 7 · like meeting someone in the street: the face is familiar, but who is he?
function street(u, t, k) {
  var fl = 730, me = standing(190, fl, .9, { outfit: "casual", face: blink(k > 1 ? PUZZLED : { brows: "raised", mouth: "smile" }), head: { turn: .45 } }),
    him = standing(460, fl, .9, { outfit: { base: "office", colors: { shirt: "#e9dcc4", tie: "#4a6f8a" } }, face: blink({ mouth: "smile", look: [-.6, 0] }), head: { turn: -.5 } });
  var s = '<path d="M-400 ' + fl + ' H1040" stroke="' + INK + '" stroke-width="2.4"/>' + R(-400, fl, 1440, 300, "#d8ccb1", 0) + '<rect x="-400" y="' + fl + '" width="1440" height="300" fill="url(#hatch)" opacity=".3"/>';
  for (var i = 0; i < 8; i++) s += '<path d="M' + (i * 110 - 60) + ' ' + (fl + 30) + ' h70" stroke="' + INK + '" stroke-width="2" opacity=".35"/>';
  // a street lamp and a shop front behind them
  s += R(20, 200, 10, fl - 200, "#6d6a64", 2) + '<path d="M25 200 q30 -30 70 -10" stroke="' + INK + '" stroke-width="5" fill="none"/>' + R(80, 186, 40, 20, "#e9c47a", 2, 4);
  s += R(300, 330, 300, 310, "#d9c9a8", 2.2) + R(320, 360, 120, 120, "#cfe0e6", 2) + R(470, 380, 90, 260, "#a9784d", 2) + R(290, 316, 320, 30, ORANGE, 2.2);
  return s + me.svg + him.svg;
}
shot(7, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + street(u, t, 0); });
shot([7, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var face = '<g transform="translate(0 -12) scale(1.6)">' + PERSON.head([0, 0], 1, 0, { face: { mouth: "smile" } }, PERSON.colors) + '</g>';
  return paper() + street(u, t, 1) + DV.bubble(180, 120, 170, 170, face + check(58, 44, .7, at(u, .5, .4), OLIVE), at(u, 0, .3), [200, 210], true);
});
shot([7, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var face = '<g transform="translate(0 -12) scale(1.6)">' + PERSON.head([0, 0], 1, 0, { face: { mouth: "smile" } }, PERSON.colors) + '</g>';
  return paper() + street(u, t, 2) + DV.bubble(180, 120, 170, 170, face + check(58, 44, .7, 1, OLIVE) + T("مين؟", 0, 68, 26, BLUE, 800), 1, [200, 210], true) + q(300, 110, 70, at(u, .2, .3));
});
// 8 · so how does déjà vu happen? — back to the head
shot(8, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ face: PUZZLED }) + q(520, 300, 130, at(u, .2, .3)); });
// 9 · the «familiar» feeling fires on its own, with no memory behind it
shot(9, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var p = bp(52, 40); return paper() + H({ glow: at(u, 0, .4), face: SURPRISE }) + label(p[0], p[1], 470, 560, "مألوف", OLIVE, at(u, .2, .4), 22); });
shot([9, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var p = bp(52, 40), h = bp(-10, 34); return paper() + H({ glow: 1, hippo: .5, face: SURPRISE }) + label(p[0], p[1], 470, 560, "مألوف", OLIVE, 1, 22) + label(h[0], h[1], 120, 620, "الذكرى", "#6d6a64", at(u, 0, .4), 22) + cross(120, 610, .9, at(u, .5, .5));
});
// 10 · it comes from a spot beside the hippocampus, inside the temporal lobe, above your ear
shot(10, fly(FULL, TMP, 1.8), function (u, d, t) { return paper() + H({ glow: 1, face: SURPRISE }); });
shot([10, 1], still(TMP[0], TMP[1], TMP[2]), function (u, d, t) {
  var h = bp(-8, 36), p = bp(52, 40); return paper() + H({ glow: 1, hippo: at(u, 0, .5) }) + label(h[0], h[1], h[0] + 20, h[1] + 85, "الحُصين", OLIVE, at(u, .2, .5), 14) + label(p[0], p[1], p[0] + 40, p[1] + 60, "المألوف", ORANGE, at(u, .5, .5), 12);
});
shot([10, 2], still(TMP[0], TMP[1], TMP[2]), function (u, d, t) {
  var h = bp(-8, 36), m = bp(0, 20); return paper() + H({ glow: 1, hippo: 1, temporal: at(u, 0, .6) }) + label(h[0], h[1], h[0] + 20, h[1] + 85, "الحُصين", OLIVE, 1, 14) + label(m[0], m[1], m[0] - 20, m[1] - 70, "الفص الصدغي", OLIVE, at(u, .3, .5), 13);
});
shot([10, 3], still(TMP[0], TMP[1], TMP[2]), function (u, d, t) {
  var e = [HX, HY + 20], m = bp(0, 20); return paper() + H({ glow: 1, hippo: 1, temporal: 1 }) + label(m[0], m[1], m[0] - 20, m[1] - 70, "الفص الصدغي", OLIVE, 1, 13) + arrow(e[0] + 40, e[1] + 46, e[0] + 8, e[1] + 14, ORANGE, 3, at(u, 0, .4)) + G("", T("ودنك", e[0] + 58, e[1] + 70, 15, ORANGE, 800), at(u, .2, .3));
});
// 11 · why does it fire wrongly?
shot(11, fly(TMP, FULL, 1.8), function (u, d, t) { return paper() + H({ glow: 1, temporal: .4, face: PUZZLED }) + q(520, 300, 130, at(u, 1.2, .3)); });
// 12 · the new place looks like an old place you forgot — in its layout only
var NEWR = { wall: "#d8cdb7", wall2: "#b9c4c2", floor: "#d9c49b", sofa: "#8e9468", sofaD: "#6f7550", rug: "#bd7a5c", shade: "#e9c47a" },
    OLDR = { wall: "#e7d3ae", wall2: "#d6b98f", floor: "#c9a77c", sofa: "#a5674f", sofaD: "#7f4c38", rug: "#6f8a7a", frame: "#8a6a52", shade: "#f0dca0", door: "#7c5434" };
function newRoom(x, y, s, man) { return DV.room(x, y, s, Object.assign({}, NEWR, { man: man ? manInRoom(x, y, s, man) : "" })); }
function oldRoom(x, y, s, faded) { return DV.room(x, y, s, Object.assign({}, OLDR, { faded: faded })); }
shot(12, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + newRoom(320, 430, 1.45, { brows: "raised" }); });
shot([12, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, .1, .5); return paper() + newRoom(320, 430, 1.45, SURPRISE) + DV.bubble(160, 150, 250, 210, G("translate(0 -20)", oldRoom(0, 0, .62, .9)), k, [240, 300], true);
});
shot([12, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + newRoom(320, 430, 1.45, SURPRISE) + DV.bubble(160, 150, 250, 210, G("translate(0 -20)", oldRoom(0, 0, .62, .9)), 1, [240, 300], true) + tag("نفس الترتيب", 470, 150, at(u, .1, .3), 22, ORANGE);
});
// 13 · like a living room at strangers': the sofa, the window and the door where they are at grandma's
var OX = 250, OY = 200, NX = 250, NY = 505, RS = .86;
function pair(kk, fadeOld) {
  var s = oldRoom(OX, OY, RS, fadeOld || 0) + newRoom(NX, NY, RS, null) + T("عند جدتك", 115, 60, 22, BLUE, 800) + T("ناس غريبة", 520, 760, 22, INK, 800);
  var spots = [[75, 40, 30], [0, 145, 85], [168, 0, 50]];   // sofa, window, door (room units)
  spots.forEach(function (p, i) {
    var k = kk[i] || 0; if (k <= 0) return; var a = DV.roomPt(OX, OY, RS, p[0], p[1], p[2]), b = DV.roomPt(NX, NY, RS, p[0], p[1], p[2]);
    var e = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], off = -(window.__t * 30) % 16;   // the dashes run from grandma's room down to the new one
    s += '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' L' + f(e[0]) + ' ' + f(e[1]) + '" stroke="' + ORANGE + '" stroke-width="3.5" stroke-dasharray="9 7" stroke-dashoffset="' + f(off) + '"/>' + '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="' + f(7 * k) + '" fill="' + ORANGE + '"/><circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(7 * k) + '" fill="' + ORANGE + '"/>';
  });
  return s;
}
shot(13, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + G("", oldRoom(OX, OY, RS, 0), at(u, 0, .5)) + newRoom(NX, NY, RS, null) + G("", T("ناس غريبة", 520, 760, 22, INK, 800), at(u, .3, .3)); });
var PAIRZ = [250, 360, 1.3];
shot([13, 2], fly(FULL, PAIRZ, 1.8), function (u, d, t) { var w = d / 3; return paper() + pair([at(u, 0, .5), at(u, w, .5), at(u, 2 * w, .5)]); });
shot([13, 4], still(PAIRZ[0], PAIRZ[1], PAIRZ[2]), function (u, d, t) { return paper() + pair([1, 1, 1]) + G("", '<rect x="40" y="30" width="150" height="44" rx="8" fill="none" stroke="' + BLUE + '" stroke-width="3"/>', at(u, 0, .3)); });
// 14 · the brain catches the layout and says «familiar», but cannot find the memory itself
shot(14, fly(PAIRZ, FULL, 1.8), function (u, d, t) { var g = .6 + .4 * Math.sin(t * 5); return paper() + pair([g, g, g]); });
shot([14, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, 0, 1.2); return paper() + pair([1 - k, 1 - k, 1 - k], 1) + G("", oldRoom(OX, OY, RS, 0), 1 - k) + G("", T("؟", OX, OY + 10, 150, BLUE, 800), at(u, 1, .4));
});
// 15 · but there is another cause, much stranger… — back in the head, dark, one faint spark waiting
shot(15, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ dim: at(u, 0, .8), face: { brows: "raised" } }) + DV.spark(bp(48, 36)[0], bp(48, 36)[1], .35 * at(u, .8, .5), 1); });
// 16 · the bio line: the scene keeps living behind the yellow pill
shot(16, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ dim: 1, face: { brows: "raised" } }) + DV.spark(bp(48, 36)[0], bp(48, 36)[1], .35, 1); });
hud(16, 17, function (u, t) {
  var k = pop(at(u, .2, .4)); if (k <= 0) return "";
  return G("translate(320 96) scale(" + f(k * 1.6) + ")", '<rect x="-92" y="-20" width="184" height="40" rx="20" fill="#e9c22a" stroke="' + INK + '" stroke-width="1.6"/>' + T("اللينك في البايو ↑", 0, 6, 17, "#1a1a1a", 900));
});
// 17 · back to your brain — fly into the temporal lobe
shot(17, fly(FULL, TMP, 1.8), function (u, d, t) { return paper() + H({ dim: 1 - at(u, 0, 1), face: { brows: "raised" } }) + DV.spark(bp(48, 36)[0], bp(48, 36)[1], .35, 1); });
// 18 · sometimes it is a small spark in that same spot, for no reason at all
shot(18, still(TMP[0], TMP[1], TMP[2]), function (u, d, t) { return paper() + H({ hippo: .6, temporal: .3 }) + DV.spark(bp(48, 36)[0], bp(48, 36)[1], at(u, .3, .3), 1.6); });
shot([18, 2], still(TMP[0], TMP[1], TMP[2]), function (u, d, t) { var p = bp(48, 36); return paper() + H({ hippo: .6, temporal: .3, glow: at(u, 0, .5) }) + DV.spark(p[0], p[1], 1, 1.6) + label(p[0], p[1], p[0] + 40, p[1] + 70, "شرارة", ORANGE, at(u, .2, .4), 13); });
shot([18, 3], still(TMP[0], TMP[1], TMP[2]), function (u, d, t) { var p = bp(48, 36); return paper() + H({ hippo: .6, temporal: .3, glow: 1 }) + DV.spark(p[0], p[1], 1, 1.6) + chip("من غير سبب", p[0] - 40, p[1] - 80, INK, at(u, .1, .3), 13); });
// 19 · the proof: doctors put a gentle current there, and patients said: I lived this before
function probe(k, on) {
  var p = bp(46, 34), top = [p[0] + 120, 250], box = [565, 300];
  var s = draw("M" + f(top[0]) + " " + f(top[1]) + " L" + f(p[0]) + " " + f(p[1]), k, "#6d6a64", 4) + draw("M" + f(top[0]) + " " + f(top[1]) + " Q" + f(top[0] + 40) + " 230 " + box[0] + " " + box[1], k, INK, 2.4);
  s += G("", R(box[0] - 50, box[1] - 36, 100, 72, "#e9e1cf", 2.4, 8) + '<circle cx="' + (box[0] - 18) + '" cy="' + box[1] + '" r="16" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><path d="M' + (box[0] - 18) + ' ' + box[1] + ' l9 -9" stroke="' + ORANGE + '" stroke-width="3"/>' + R(box[0] + 8, box[1] - 14, 28, 28, on ? "#e9b949" : "#c9c1ae", 2, 4) + N("mA", box[0] + 22, box[1] + 30, 12, INK), k);
  return s + (on ? DV.spark(p[0], p[1], 1, 1.3) : "");
}
shot(19, fly(TMP, FULL, 1.8), function (u, d, t) { return paper() + H({ temporal: .3 }) + probe(at(u, .8, 1), false); });
shot([19, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ temporal: .3, glow: at(u, .2, .4) }) + probe(1, true) + chip("كهربا خفيفة", 540, 380, ORANGE, at(u, .1, .3), 16); });
shot([19, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + H({ temporal: .3, glow: 1, face: SURPRISE }) + probe(1, true) + DV.bubble(440, 590, 310, 96, T("عشت ده قبل كده!", 0, 10, 28, INK, 800), at(u, 0, .3), [HX + 220, HY + 80]);
});
// 20 · so why does it feel so strange?
shot(20, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ glow: 1, face: PUZZLED }) + q(530, 300, 130, at(u, .2, .3)); });
// 21 · because the front of your brain checks it and says: no, you were never here
shot(21, fly(FULL, FRT, 1.8), function (u, d, t) { var p = bp(64, -30); return paper() + H({ glow: 1, frontal: at(u, .6, .8) }) + label(p[0], p[1], p[0] + 70, p[1] - 30, "مقدمة المخ", BLUE, at(u, 1.2, .5), 14); });
shot([21, 2], still(FRT[0], FRT[1], FRT[2]), function (u, d, t) {
  var p = bp(64, -30); return paper() + H({ glow: 1, frontal: 1 }) + label(p[0], p[1], p[0] + 70, p[1] - 30, "مقدمة المخ", BLUE, 1, 14) + chip("لأ", p[0] - 10, p[1] - 10, ORANGE, at(u, 0, .3), 22) + chip("أول مرة هنا", p[0] - 20, p[1] + 36, BLUE, at(u, .5, .3), 12);
});
// 22 · the clash between the feeling and the check is what startles you
function clash(k, t) {
  var a = bp(48, 30), b = bp(60, -30), m = [(a[0] + b[0]) / 2 + 60, (a[1] + b[1]) / 2], j = 3 * Math.sin(t * 30);
  return arrow(a[0] + 20, a[1], m[0] - 6, m[1] + 14, OLIVE, 5, k) + arrow(b[0] + 20, b[1], m[0] - 6, m[1] - 14, BLUE, 5, k) +
    G("translate(" + f(m[0] + 10 + j) + " " + f(m[1]) + ")", '<path d="M-6 -22 L8 -4 L-2 0 L10 22 L-10 2 L0 -2 Z" fill="#e9b949" stroke="' + INK + '" stroke-width="2"/>', at(k, .8, .2));
}
shot(22, fly(FRT, FULL, 1.8), function (u, d, t) { return paper() + H({ glow: 1, frontal: 1, temporal: .5 }) + clash(at(u, 1.2, .6), t); });
shot([22, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var a = bp(48, 30), b = bp(60, -30); return paper() + H({ glow: 1, frontal: 1, temporal: .5 }) + clash(1, t) + chip("مألوف ✓", 500, 520, OLIVE, at(u, 0, .3), 18) + chip("جديد ✗", 500, 280, BLUE, at(u, .3, .3), 18);
});
shot([22, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ glow: 1, frontal: 1, temporal: .5, face: SURPRISE }) + clash(1, t) + chip("مألوف ✓", 500, 520, OLIVE, 1, 18) + chip("جديد ✗", 500, 280, BLUE, 1, 18); });
// 23 · so déjà vu comes more with tiredness and stress, and less as you get older
function tired(x, fl, s) {   // the hand on the forehead, elbow out to the side: the pose from videos/person-demo (key 6.4)
  var y = fl - 208 * s, o = { outfit: "casual", face: blink({ eyes: .45, tired: true, mouth: "frown", brows: "worried" }), head: { tilt: 8, turn: .2 } };
  var hc = standing(x, fl, s, o).joints.head;
  return standing(x, fl, s, Object.assign(o, { arms: [armsDown(x, y, s)[0], { to: [hc[0] + 23 * s, hc[1] - 13 * s], bend: 1, hand: "flat", front: true, rot: -168, palm: true }] })).svg;
}
function ageChart(x, y, w, h, k) {
  var s = '<path d="M' + x + ' ' + y + ' V' + (y - h) + ' M' + x + ' ' + y + ' H' + (x + w) + '" stroke="' + INK + '" stroke-width="2.4"/>', ages = [10, 20, 30, 40, 50, 60, 70];
  ages.forEach(function (a, i) { var xx = x + w * i / (ages.length - 1); s += '<path d="M' + f(xx) + ' ' + y + ' v6" stroke="' + INK + '" stroke-width="2"/>' + N(String(a), xx, y + 26, 15, INK); });
  s += T("السن", x + w / 2, y + 54, 16, "#6d6a64", 700) + T("كام مرة؟", x - 6, y - h - 12, 15, "#6d6a64", 700, "start");
  var pts = []; for (var i = 0; i <= 40; i++) { var a = 10 + 60 * i / 40, v = a < 20 ? .55 + .45 * (a - 10) / 10 : Math.exp(-(a - 20) / 22); pts.push([x + w * (a - 10) / 60, y - h * .9 * v]); }
  return s + draw("M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L"), k, ORANGE, 4.5);
}
shot(23, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + R(-400, 720, 1440, 2, INK, 0) + tired(210, 720, 1.05) + tag("ديجا فو", 470, 150, at(u, .3, .3), 24, ORANGE);
});
shot([23, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + R(-400, 720, 1440, 2, INK, 0) + tired(210, 720, 1.05) + tag("ديجا فو", 470, 150, 1, 24, ORANGE) + chip("تعب", 450, 250, ORANGE, at(u, .1, .3), 22) + arrow(530, 270, 530, 220, ORANGE, 5, at(u, .2, .3)) + chip("ضغط", 450, 330, ORANGE, at(u, .5, .3), 22) + arrow(530, 350, 530, 300, ORANGE, 5, at(u, .6, .3));
});
shot([23, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + tag("ديجا فو", 320, 170, 1, 24, ORANGE) + ageChart(90, 560, 470, 300, at(u, 0, d)) + chip("بيقل", 440, 330, BLUE, at(u, d * .6, .3), 20) + arrow(515, 305, 515, 355, BLUE, 5, at(u, d * .6 + .1, .3)); });
// 24 · many think one eye delivers the picture later than the other. No.
function eyesToBrain(k, delay, t) {
  var s = DV.eye(140, 260, 46) + DV.eye(140, 520, 46) + DV.brainIcon(470, 390, 1.05, { glow: .3 });
  s += arrow(200, 270, 380, 360, BLUE, 5, k);
  var k2 = delay ? clamp(k - .5) * 2 : k; s += arrow(200, 510, 380, 420, ORANGE, 5, k2);
  if (delay) s += G("translate(290 520)", '<circle r="26" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><path d="M0 0 V-16 M0 0 L' + f(12 * Math.cos(t * 3)) + ' ' + f(12 * Math.sin(t * 3)) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' + T("متأخر", 0, 52, 18, ORANGE, 800), clamp(k * 2));
  return s;
}
shot(24, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + eyesToBrain(at(u, .2, 1.2), false, t); });
shot([24, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + eyesToBrain(at(u, 0, 1.6), true, t); });
shot([24, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + eyesToBrain(1, true, t) + cross(290, 400, 2.4, at(u, 0, .5)); });
// 25 · blind people get déjà vu too
shot(25, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var fl = 720, s = .95, m = standing(250, fl, s, { outfit: { base: "office", colors: { shirt: "#cfd6dc", tie: "#5e653a" } }, face: { eyes: .05, mouth: "smile" }, head: { turn: .2 }, arms: [armsDown(250, fl - 208 * s, s)[0], { to: [250 + 72 * s, fl - 208 * s + 40 * s], bend: -1, hand: "fist" }] });
  return paper() + R(-400, fl, 1440, 2, INK, 0) + m.svg + DV.cane([250 + 76 * s, fl - 208 * s + 46 * s], fl) + DV.glasses(m.joints.head, s * 1.0) +
    DV.bubble(470, 220, 190, 150, DV.loop(0, -6, 38, at(u, .3, 1), ORANGE, 7) + T("ديجا فو", 0, 60, 18, INK, 800), at(u, .1, .3), [380, 330], true);
});
// 26 · bottom line: the brain said «familiar», didn't say «from where», then checked itself
shot(26, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({}); });
shot([26, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var p = bp(52, 40); return paper() + H({ glow: at(u, 0, .4) }) + callout("1", p[0] + 30, p[1] + 40, at(u, .2, .3), 20); });
shot([26, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var p = bp(52, 40), h = bp(-10, 34); return paper() + H({ glow: 1, hippo: at(u, 0, .4) }) + callout("1", p[0] + 30, p[1] + 40, 1, 20) + callout("2", h[0] - 30, h[1] + 50, at(u, .2, .3), 20) + cross(h[0] - 30, h[1] + 50, .6, at(u, .5, .4));
});
shot([26, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var p = bp(52, 40), h = bp(-10, 34), fr = bp(66, -30); return paper() + H({ glow: 1, hippo: 1, frontal: at(u, 0, .5) }) + callout("1", p[0] + 30, p[1] + 40, 1, 20) + callout("2", h[0] - 30, h[1] + 50, 1, 20) + cross(h[0] - 30, h[1] + 50, .6, 1) + callout("3", fr[0] + 20, fr[1] - 40, at(u, .2, .3), 20);
});
// 27 · the oddest: the reverse also happens — write «باب» about 30 times and it turns into a strange word
function notebook(n, wob, t) {
  var s = R(70, 110, 500, 560, "#fbf8f1", 2.4, 6); for (var i = 0; i < 12; i++) s += '<path d="M90 ' + (160 + i * 42) + ' H550" stroke="#9fb5c4" stroke-width="1.2"/>';
  s += '<path d="M130 110 V670" stroke="#d98a7a" stroke-width="1.6"/>';
  for (var j = 0; j < n; j++) { var r = Math.floor(j / 5), c = j % 5, w = wob * Math.sin(t * 3 + j); s += G("translate(" + f(500 - c * 84 + w * 4) + " " + f(152 + r * 42) + ") rotate(" + f(w * 8) + ")", T("باب", 0, 0, 26, j < 25 ? "#3a3a52" : "#3a3a52", 700), 1 - .35 * wob * (j % 3 === 0 ? 1 : 0)); }
  return s;
}
shot(27, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + notebook(0, 0, t) + G("", T("العكس", 320, 80, 30, ORANGE, 800), at(u, .2, .3)); });
shot([27, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + notebook(Math.min(30, Math.floor(at(u, 0, d + LN[27].end - LN[27].start) * 34)), 0, t); });
shot([27, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var n = Math.min(30, 10 + Math.floor(at(u, 0, d) * 21)); return paper() + notebook(n, 0, t) + numBox(String(n), 540, 80, at(u, 0, .3), 26); });
shot([27, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + notebook(30, at(u, 0, 1), t) + numBox("30", 540, 80, 1, 26) + G("", R(200, 300, 240, 160, PAPER, 2.4, 10) + T("باب", 320 + 4 * Math.sin(t * 2), 410, 90, INK, 800) + q(450, 330, 60, 1), at(u, .4, .4)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: you walk into a place for the first time. line 1: suddenly you lived this exact moment (the replay, the loop).
  // line 2: and you know you were never here (his puzzled face, the «first time» tag)
  var g = li >= 1 ? 40 * clamp((t - LN[1].start) / .8) : 0, fc = li === 0 ? { mouth: "smile" } : li === 1 ? SURPRISE : PUZZLED;
  var s = DV.room(304, 300, 1.25, { man: manInRoom(304, 300, 1.25, fc, li === 1 ? g : 0) });
  if (li === 0) s += arrow(560, 250, 470, 280, ORANGE, 4, clamp((t - LN[0].start - .6) / .5));
  if (li >= 1) s += DV.loop(520, 120, 44, clamp((t - LN[1].start) / 1), ORANGE, 7);
  if (li >= 2) s += tag("أول مرة", 110, 110, ease((t - LN[2].start) / .3), 26, BLUE);
  return s;
};
SCENE.bumper = function (u, t) { return DV.brainIcon(92, 118, .58, { glow: .6 + .4 * Math.sin(t * 3) }) + G("", DV.loop(92, 112, 60, 1, ORANGE, 5), .9); };
SCENE.outro = function (svg, u, t) {
  var x = 200, y = 160, s = 4.6, b = function (bx, by) { return DV.bpt(x, y, s, bx, by); }, p = b(52, 40), h = b(-10, 34), fr = b(66, -30);
  return DV.head(x, y, s, { glow: 1, hippo: 1, frontal: .8, clip: 62 }) + DV.lamps(480, 110, 1, 0) +
    callout("1", p[0] + 18, p[1] + 26, ease(u / .3)) + callout("2", h[0] - 20, h[1] + 30, ease(u / .3 - .5)) + callout("3", fr[0] + 14, fr[1] - 26, ease(u / .3 - 1)) + callout("4", x + 30, y + 40, ease(u / .3 - 1.5));
};
