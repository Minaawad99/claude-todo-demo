window.CHUNKS = [[0.0, 0.561], [0.0, 0.6383], [0.0, 0.4194], [0.0, 0.2264, 0.7358], [0.0, 0.25, 0.4375, 0.6406], [0.0, 0.3571, 0.5952], [0.0], [0.0, 0.2, 0.4133, 0.6267, 0.8], [0.0, 0.4103, 0.6923], [0.0, 0.3421, 0.6842], [0.0, 0.2889, 0.5778, 0.7778], [0.0, 0.3333, 0.5897], [0.0, 0.1579, 0.4211, 0.7018], [0.0, 0.5405, 0.7568], [0.0, 0.1972, 0.5775, 0.7887], [0.0, 0.2364, 0.4909, 0.7091], [0.0, 0.2545, 0.5091, 0.8], [0.0, 0.2609, 0.6522], [0.0, 0.3171, 0.6585], [0.0, 0.2857, 0.5, 0.7679], [0.0, 0.5429], [0.0, 0.2353, 0.5294, 0.7353, 0.9559], [0.0, 0.4595], [0.0, 0.1628, 0.3023, 0.5465, 0.686, 0.8721], [0.0, 0.2653, 0.4898, 0.8367], [0.0, 0.2542, 0.3729, 0.5593, 0.7797], [0.0, 0.2609, 0.4638, 0.6957, 0.8116], [0.0, 0.2951, 0.541, 0.7213], [0.0, 0.4412], [0.0, 0.6304]];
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

// ── «عياط البيبي بالليل» — shots. Drawings in draw.js (BN.*), people from the shared person kit (PERSON.*).
// Camera: the «طب إزاي؟» move: the frame holds dead still on one drawing, then flies (eased ~1.8 s) onto the part being
// talked about. The life is inside the drawing: the baby breathes and kicks, the mother blinks, the stars twinkle,
// the stopwatch runs, the sound traces play.
var Z = BN;
var W = [320, 393, 1], MOM = [442, 456, 1.75], BAS = [150, 470, 2.05], CRK = [300, 470, 1.35];
var CRY = { arms: "wave", kick: 1, face: { eyes: .1, mouth: "cry", brows: "worried" } },
    STIR = { kick: .55, face: { eyes: 0, mouth: "o" } }, SLEEP = { face: { eyes: 0 } };
var SHOCK = { eyes: 1.25, brows: "raised", mouth: "o", look: [-.8, .2] }, WORRY = { eyes: 1.1, brows: "worried", mouth: "frown", look: [-.9, .3] },
    LISTEN = { eyes: 1, brows: "neutral", mouth: "neutral", look: [-.9, .1] }, THINK = { eyes: 1, brows: "neutral", look: [.2, -.9] },
    CALM = { eyes: .75, brows: "neutral", mouth: "smile", look: [-.6, .2] }, UP = { eyes: 1.15, brows: "raised", mouth: "open", look: [-.9, .3] };
function Lt(i) { return LN[i].start; }
function room(o) { return paper() + Z.bedroom(o); }
function bubble(x, y, txt, k, col) {   // a speech bubble from the baby
  k = pop(k); if (k <= 0) return ""; var w = txt.length * 13 + 44, wb = 1 + .06 * Math.sin(window.__t * 9);
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * wb) + ')', '<path d="M' + f(-w / 2) + ' -44 H' + f(w / 2) + ' Q' + f(w / 2 + 8) + ' -44 ' + f(w / 2 + 8) + ' -36 V-8 Q' + f(w / 2 + 8) + ' 0 ' + f(w / 2) + ' 0 H10 L0 12 L-10 0 H' + f(-w / 2) + ' Q' + f(-w / 2 - 8) + ' 0 ' + f(-w / 2 - 8) + ' -8 V-36 Q' + f(-w / 2 - 8) + ' -44 ' + f(-w / 2) + ' -44 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + T(txt, 0, -14, 22, col || ORANGE, 800));
}
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '"/>' + T(txt, 0, sz * .36, sz, "#fbf8f1", 800)); }
function zzz(x, y, t) { var r = ''; for (var i = 0; i < 3; i++) { var p = (t * .45 + i / 3) % 1; r += G('', T('z', x - p * 26, y - p * 80, 14 + p * 18, BLUE, 800), 1 - p); } return r; }
function cyc(t, a, b) { return clamp((t - a) / (b - a)); }                 // 0..1 over a time range of the voice
function babySide(o) { return Z.bassinet(30, 420, 230, 96, PERSON.baby(Object.assign({ x: 142, y: 498, s: .78, view: "side", t: window.__t }, o)).svg); }
function babyBig(o, sheet) {   // the baby from above, big, on its sheet
  return (sheet === false ? "" : '<ellipse cx="320" cy="430" rx="200" ry="260" fill="#f4f0e6" stroke="#b7c3c8" stroke-width="4"/>') + PERSON.baby(Object.assign({ x: 320, y: 470, s: 1.6, view: "top", t: window.__t }, o)).svg;
}
var cryMarks = function (x, y, t, k) {   // little cry lines around a baby's head
  if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var a = -2.4 + i * .5, r = 26 + 4 * Math.sin(t * 9 + i); s += '<path d="M' + f(x + Math.cos(a) * r) + ' ' + f(y + Math.sin(a) * r) + ' L' + f(x + Math.cos(a) * (r + 14)) + ' ' + f(y + Math.sin(a) * (r + 14)) + '" stroke="' + ORANGE + '" stroke-width="3.4" stroke-linecap="round" opacity="' + f(k) + '"/>'; } return s;
};

// 3 · «قبل ما نشرح… قاعدة صغيرة»: the baby asleep, big, a rule card
shot(3, still(320, 420, 1), function (u, d, t) { return paper() + babyBig(SLEEP) + chip("قاعدة صغيرة", 320, 120, ORANGE, at(u, .6, .3), 30); });
// 4 · cycles: the night drawn as a hypnogram, cycle by cycle
var HY = function (t, o) { return Z.hypnogram(150, 250, 440, 250, cyc(t, Lt(4) + .2, Lt(5) - .3), o); };
var HBOX = function (k) { return iconBox(110, 110, 150, PERSON.baby({ x: 0, y: 14, s: .5, view: "top", t: window.__t, face: { eyes: 0 } }).svg, k); };
shot(4, still(345, 390, 1), function (u, d, t) { return paper() + HY(t) + HBOX(at(u, .1, .3)); });
shot([4, 3], fly([345, 390, 1], [375, 520, 1.2], 1.8), function (u, d, t) { return paper() + HY(t, { bracket: 1, bracketK: at(u, .3, .8) }) + HBOX(1); });
// 5 · about half of it is light «active» sleep (the orange stretches light up)
shot(5, fly([375, 520, 1.2], [350, 350, 1.15], 1.8), function (u, d, t) {
  return paper() + Z.hypnogram(150, 250, 440, 250, 1, { bracket: 1 }) + HBOX(1) + G('', '<rect x="150" y="320" width="440" height="36" fill="' + ORANGE + '" opacity="' + f(.12 + .08 * Math.sin(t * 3)) + '"/>', at(u, 1.2, .5));
});
shot([5, 2], still(350, 350, 1.15), function (u, d, t) {
  return paper() + Z.hypnogram(150, 250, 440, 250, 1, { bracket: 1 }) + HBOX(1) + '<rect x="150" y="320" width="440" height="36" fill="' + ORANGE + '" opacity="' + f(.14 + .08 * Math.sin(t * 3)) + '"/>' + chip("النوم النشط", 380, 220, ORANGE, at(u, .1, .3), 24);
});
// 6 · «طب يعني إيه نوم نشط؟» — the baby asleep in the bassinet, a question mark
shot(6, still(BAS[0], BAS[1] - 30, 1.7), function (u, d, t) { return paper() + babySide(SLEEP) + G('', T("؟", 300, 330 + 8 * Math.sin(t * 3), 110, ORANGE, 800), at(u, .2, .3)); });
// 7 · body asleep, brain busy; he moves, grunts, even cries in his sleep
shot(7, still(BAS[0], BAS[1], BAS[2]), function (u, d, t) { return paper() + babySide(SLEEP) + label(170, 488, 200, 560, "جسمه نايم", OLIVE, at(u, .4, .6), 15); });
shot([7, 1], still(BAS[0], BAS[1], BAS[2]), function (u, d, t) {
  return paper() + babySide(SLEEP) + label(170, 488, 200, 560, "جسمه نايم", OLIVE, 1, 15) + inset(210, 375, 58, Z.brain(0, -4, .62, at(u, .2, .8)), at(u, 0, .3)) + '<path d="M168 410 L90 466" stroke="' + ORANGE + '" stroke-width="1.6" stroke-dasharray="4 4"/>';
});
shot([7, 2], still(BAS[0], BAS[1], BAS[2]), function (u, d, t) {
  return paper() + babySide(STIR) + inset(210, 375, 58, Z.brain(0, -4, .62, 1), 1) + bubble(110, 418, "همم", at(u, .3, .3), INK);
});
shot([7, 3], still(BAS[0], BAS[1], BAS[2]), function (u, d, t) {
  return paper() + babySide({ kick: .8, arms: "wave", face: { eyes: 0, mouth: "cry", brows: "worried" } }) + inset(210, 375, 58, Z.brain(0, -4, .62, 1), 1) + bubble(110, 418, "واا", at(u, .1, .3)) + chip("عينه مقفولة", 150, 560, OLIVE, at(u, .8, .3), 15);
});
// 8 · like someone talking in his dream
shot(8, still(320, 400, 1), function (u, d, t) { return paper() + G('', Z.sleepTalker(320, 430, 2), at(u, 0, .4)); });
shot([8, 2], still(320, 400, 1), function (u, d, t) { return paper() + Z.sleepTalker(320, 430, 2) + chip("مش صاحي", 320, 640, OLIVE, at(u, .1, .3), 24); });
// 9 · «طب أعمل إيه؟» — back in the room; the 30-second test
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: THINK, baby: STIR }) + G('', T("؟", 560, 290 + 8 * Math.sin(t * 3), 90, ORANGE, 800), at(u, .2, .3)); });
// the stopwatch stays up in the corner from «اختبار الـ30 ثانية» to the monitor
function secs(t) { return 30 * cyc(t, Lt(10) + .1, Lt(12) - .2); }
hud([9, 1], 12, function (u, t) { return G('', Z.stopwatch(104, 120, 66, Math.max(0, secs(t)), {}), pop(u / .5)); });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: THINK, baby: STIR }); });
// 10 · lie still and count in your head
shot(10, fly(W, MOM, 1.8), function (u, d, t) { return room({ mom: LISTEN, baby: STIR, hands: true }); });
shot([10, 1], still(MOM[0], MOM[1], MOM[2]), function (u, d, t) {
  var n = Math.max(1, Math.ceil(secs(t)));
  return room({ mom: THINK, baby: STIR, hands: true }) + Z.thought(500, 330, 46, N(String(n), 0, 16, 44, ORANGE), at(u, 0, .3), 465, 405);
});
shot([10, 3], still(MOM[0], MOM[1], MOM[2]), function (u, d, t) {
  var n = Math.max(1, Math.ceil(secs(t)));
  return room({ mom: LISTEN, baby: STIR, hands: true }) + Z.thought(500, 330, 46, N(String(n), 0, 16, 44, ORANGE), 1, 465, 405);
});
// 11 · half a minute can save the rest of your night
shot(11, fly(MOM, W, 1.8), function (u, d, t) { var n = Math.max(1, Math.ceil(secs(t))); return room({ mom: LISTEN, baby: SLEEP }) + Z.thought(500, 330, 46, N(String(n), 0, 16, 44, ORANGE), 1, 465, 405); });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: CALM, baby: SLEEP }) + chip("ليلتك كلها", 130, 360, BLUE, at(u, .1, .3), 22); });
// 12 · in his own room: the monitor instead of running in
shot(12, still(320, 420, 1), function (u, d, t) { return paper() + Z.monitor(320, 380, 1.4, .25 + .2 * Math.abs(Math.sin(t * 2)), SLEEP); });
shot([12, 2], fly([320, 420, 1], [320, 330, 1.5], 1.8), function (u, d, t) { return paper() + Z.monitor(320, 380, 1.4, .25 + .2 * Math.abs(Math.sin(t * 2)), STIR) + label(380, 330, 520, 200, "المونيتور", BLUE, at(u, 1.6, .5), 16); });
// 13 · «طب أسمع إيه بالظبط؟ هنا بقى السر كله»
shot(13, still(320, 400, 1), function (u, d, t) { return paper() + Z.ear(380, 400, 2.4, at(u, .2, 1.5) * (.85 + .15 * Math.sin(t * 3))) + G('', T("؟", 520, 260 + 8 * Math.sin(t * 3), 110, ORANGE, 800), at(u, .2, .3)); });
shot([13, 1], still(320, 400, 1), function (u, d, t) { return paper() + Z.ear(380, 400, 2.4, .85 + .15 * Math.sin(t * 3)) + chip("السر كله", 320, 660, ORANGE, at(u, .1, .3), 28); });
// 14 · the bio line, an aside: the drawing waits, dimmed, a pill points to the bio
shot(14, still(320, 400, 1), function (u, d, t) {
  return paper() + dim(at(u, 0, .4), Z.ear(380, 400, 2.4, .85 + .15 * Math.sin(t * 3))) + G('translate(320 230) scale(' + f(pop(at(u, .3, .4))) + ')', '<rect x="-150" y="-34" width="300" height="64" rx="32" fill="#e9b949" stroke="' + INK + '" stroke-width="2.4"/>' + T("اللينك في البايو ↑", 0, 10, 28, INK, 800));
});
// 15 · asleep: a sound, a pause, a longer pause — the blue trace plays over 30 s
var TA = [110, 250, 470], TB = [110, 470, 470];
function playA(t) { return cyc(t, startOf([15, 1]), startOf([16, 2])); }
function playB(t) { return cyc(t, Lt(18) + .2, startOf([19, 3])); }
function traces(t, pa, pb) {
  return Z.trace(TA[0], TA[1], TA[2], Z.ASLEEP.ts, Z.ASLEEP.as, pa, BLUE) + Z.trace(TB[0], TB[1], TB[2], Z.AWAKE.ts, Z.AWAKE.as, pb, ORANGE) + Z.timeAxis(110, 590, 470, 1) +
    iconBox(60, 250, 84, PERSON.baby({ x: 0, y: 6, s: .3, view: "top", t: t, face: { eyes: 0 } }).svg, 1) + T("نايم", 140, 180, 26, BLUE, 800) +
    (pb > 0 ? iconBox(60, 470, 84, PERSON.baby({ x: 0, y: 6, s: .3, view: "top", arms: "wave", kick: 1, t: t, face: { eyes: .1, mouth: "cry", brows: "worried" } }).svg, 1) + T("صاحي", 140, 400, 26, ORANGE, 800) : "") + T("ثانية", 580, 660, 16, GREY, 800, "end");
}
shot(15, still(345, 330, 1.25), function (u, d, t) { return paper() + traces(t, playA(t), 0); });
// 16 · the sounds get quieter and further apart… like a car slowing down to a stop
shot([16, 2], still(320, 420, 1), function (u, d, t) { return paper() + Z.slowingCar(70, 450, 470, at(u, .1, 2.4)) + G('', T("بتهدّي…", 320, 260, 34, BLUE, 800), at(u, .3, .4)); });
// 17 · so leave him: he's passing from one cycle to the next on his own
shot(17, still(BAS[0], BAS[1], BAS[2]), function (u, d, t) { return paper() + babySide(SLEEP) + check(220, 380, 1, at(u, .3, .6), OLIVE) + zzz(70, 410, t); });
shot([17, 1], still(345, 390, 1), function (u, d, t) { return paper() + Z.hypnogram(150, 250, 440, 250, 1, { bracket: 1 }) + G('', '<circle cx="' + f(150 + 440 / 3 * 1.98) + '" cy="276" r="22" fill="none" stroke="' + OLIVE + '" stroke-width="4"/>', at(u, 1.6, .4)); });
// 18 · awake: louder and closer together — the orange trace plays
shot(18, fly([345, 390, 1], [345, 400, 1.1], 1.8), function (u, d, t) { return paper() + traces(t, 1, playB(t)); });
// 19 · at 30 he's crying harder than at the start: go to him
shot([19, 1], still(335, 460, 1.2), function (u, d, t) { return paper() + traces(t, 1, playB(t)) + '<circle cx="580" cy="470" r="' + f(30 + 4 * Math.sin(t * 8)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>'; });
shot([19, 3], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: UP, baby: CRY }) + bubble(150, 400, "وااا", at(u, 0, .3)) + chip("قومي له", 440, 250, ORANGE, at(u, .3, .3), 26); });
// 20 · still not sure? listen a little longer
shot(20, fly(W, MOM, 1.8), function (u, d, t) { return room({ mom: LISTEN, baby: STIR, hands: true }); });
shot([20, 1], still(MOM[0], MOM[1], MOM[2]), function (u, d, t) { return room({ mom: LISTEN, baby: STIR, hands: true }) + Z.thought(500, 330, 46, T("+ شوية", 0, 10, 20, BLUE, 800), at(u, 0, .3), 465, 405); });
// 21 · the myth: any sound means he's up and needs you right now… no
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: UP, baby: STIR }) + bubble(150, 410, "آه", at(u, .3, .3), INK); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: UP, baby: STIR }) + Z.thought(500, 300, 60, T("صحي!", 0, 10, 26, ORANGE, 800), at(u, 0, .3), 465, 405); });
shot([21, 4], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: UP, baby: STIR }) + Z.thought(500, 300, 60, T("صحي!", 0, 10, 26, ORANGE, 800), 1, 465, 405) + cross(500, 300, 1.4, at(u, 0, .4)); });
// 22 · going in is sometimes what really wakes him: the door, the hall light, his eyes open
function door(u, k, open) {
  return paper() + Z.doorway(420, 150, k) + '<g transform="translate(-10 20)">' + Z.bassinet(30, 420, 230, 96, PERSON.baby({ x: 142, y: 498, s: .78, view: "side", t: window.__t, face: open ? { eyes: 1, mouth: "cry", brows: "worried" } : { eyes: 0 }, arms: open ? "wave" : "up", kick: open ? 1 : 0 }).svg) + '</g>' +
    G('', PERSON.front({ x: 492, y: 382, s: .95, outfit: "womanCasual", breath: .5 + .5 * Math.sin(window.__t * 2), face: { eyes: 1, mouth: "frown", brows: "worried", look: [-.8, .3] }, head: { turn: -.4 }, arms: [{ to: [430, 330], straight: true, hand: "open" }, { rel: [8, 92], hand: "relaxed" }] }).svg, k);
}
shot(22, still(320, 420, 1), function (u, d, t) { return door(u, at(u, 0, 1.2), u > 1.3); });
shot([22, 1], still(320, 420, 1), function (u, d, t) { return door(u, 1, true) + bubble(140, 400, "وااا", at(u, 0, .3)) + cross(560, 130, 1, at(u, .4, .4)); });
// 23 · it's hard to lie still while he cries… but your stillness helps him finish his sleep
shot(23, still(MOM[0], MOM[1], MOM[2]), function (u, d, t) { return room({ mom: WORRY, baby: STIR, hands: true }); });
shot([23, 3], fly(MOM, W, 1.8), function (u, d, t) { return room({ mom: CALM, baby: SLEEP, hands: true }) + chip("ثباتك", 440, 250, OLIVE, at(u, 1.4, .3), 26); });
shot([23, 5], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: CALM, baby: SLEEP, hands: true }) + chip("ثباتك", 440, 250, OLIVE, 1, 26) + zzz(120, 410, t); });
// 24 · but if the cry is suddenly loud, or he's hot or unwell: don't wait
shot(24, still(320, 420, 1), function (u, d, t) { return paper() + babyBig(CRY) + cryMarks(320, 360, t, 1); });
shot([24, 2], still(320, 420, 1), function (u, d, t) { return paper() + babyBig(Object.assign({}, CRY, { colors: { skin: "#f2b39a" } })) + cryMarks(320, 360, t, 1) + Z.thermometer(540, 300, 1.2, .3 + .55 * at(u, 0, 1.2)); });
shot([24, 3], still(320, 420, 1), function (u, d, t) { return paper() + babyBig(Object.assign({}, CRY, { colors: { skin: "#f2b39a" } })) + cryMarks(320, 360, t, 1) + Z.thermometer(540, 300, 1.2, .85) + chip("متستنيش!", 320, 718, ORANGE, at(u, 0, .3), 30); });
// 25 · in short: lie still · count to 30 · listen whether the sound is going or coming
function recap(u, n) {
  var s = paper() + '<circle cx="320" cy="' + [150, 390, 630][Math.min(n, 3) - 1] + '" r="' + f(118 + 6 * Math.sin(window.__t * 3)) + '" fill="#e9b949" opacity=".18"/>';
  s += iconBox(320, 150, 200, '<g transform="translate(0 30) scale(.5)">' + Z.momInBed(0, -20, 1, LISTEN) + '</g>', at(u, 0, .3)) + callout("1", 220, 60, at(u, .1, .3), 20);
  if (n >= 2) s += iconBox(320, 390, 200, Z.stopwatch(0, 10, 70, (window.__t * 6) % 30, {}), at(u, 0, .3)) + callout("2", 220, 300, 1, 20);
  if (n >= 3) s += iconBox(320, 630, 200, '<g transform="scale(.9)">' + Z.ear(30, 0, 1.2, .9) + '</g>', at(u, 0, .3)) + callout("3", 220, 540, 1, 20);
  return s;
}
shot([25, 1], still(320, 400, 1), function (u, d, t) { return recap(u, 1); });
shot([25, 2], still(320, 400, 1), function (u, d, t) { return recap(9, 1) + iconBox(320, 390, 200, Z.stopwatch(0, 10, 70, Math.min(30, 30 * at(u, 0, 1.4)), {}), at(u, 0, .3)) + callout("2", 220, 300, at(u, .1, .3), 20); });
shot([25, 3], still(320, 400, 1), function (u, d, t) { return recap(9, 2) + iconBox(320, 630, 200, '<g transform="scale(.9)">' + Z.ear(30, 0, 1.2, at(u, 0, 1.2)) + '</g>', at(u, 0, .3)) + callout("3", 220, 540, at(u, .1, .3), 20); });
// 26 · the oddest: half of a baby's sleep is active sleep; grown-ups about a quarter
shot(26, still(320, 420, 1), function (u, d, t) {
  return paper() + Z.pie(170, 470, 120, .5, at(u, .8, 1.2)) + iconBox(170, 220, 130, PERSON.baby({ x: 0, y: 10, s: .45, view: "top", t: t, face: { eyes: 0 } }).svg, at(u, 0, .3)) + G('', N("50%", 170, 650, 52, ORANGE), at(u, 1.6, .3));
});
shot([26, 3], still(320, 420, 1), function (u, d, t) {
  return paper() + Z.pie(170, 470, 120 + 4 * Math.sin(t * 3), .5, 1) + iconBox(170, 220, 130, PERSON.baby({ x: 0, y: 10, s: .45, view: "top", t: t, face: { eyes: 0 } }).svg, 1) + N("50%", 170, 650, 52, ORANGE) +
    Z.pie(470, 470, 120, .25, at(u, .3, 1)) + iconBox(470, 220, 130, PERSON.head([0, 6], 1.7, 0, { face: { eyes: 0 } }, PERSON.colors), at(u, 0, .3)) + G('', N("25%", 470, 650, 52, ORANGE), at(u, 1.2, .3));
});
// 27 · and if he really is awake… what do you do? a story of its own (next time)
shot(27, still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: UP, baby: { arms: "wave", kick: .6, face: { eyes: 1, mouth: "neutral" } } }); });
shot([27, 1], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: THINK, baby: { arms: "wave", kick: .6, face: { eyes: 1, mouth: "neutral" } } }) + G('', T("؟", 560, 290 + 8 * Math.sin(t * 3), 100, ORANGE, 800), at(u, .1, .3)) + chip("حكاية جاية", 440, 250, BLUE, at(u, 2.2, .3), 24); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t;
  // line 0: 3 a.m., he cries, she freezes. line 1: even the bed's creak could wake him
  var crk = li >= 1 ? clamp((t - LN[1].start) / .4) : 0;
  return '<g transform="translate(-8 -70) scale(.97)">' + Z.bedroom({ mom: li >= 1 ? WORRY : SHOCK, baby: li >= 1 ? STIR : CRY, hands: true, creak: crk, clockGlow: .5 + .5 * Math.sin(t * 4) }) +
    (li < 1 ? bubble(150, 404, "وااا", clamp((t - .3) / .3)) : "") + '</g>';
};
SCENE.bumper = function (u, t) {
  window.__t = t;
  return '<rect x="0" y="0" width="180" height="200" fill="' + Z.C.NIGHT + '"/><circle cx="130" cy="50" r="18" fill="#f1e3b0"/><circle cx="138" cy="44" r="16" fill="' + Z.C.NIGHT + '"/>' +
    '<g transform="translate(-6 -60) scale(.82)">' + Z.bassinet(30, 140, 200, 70, PERSON.baby({ x: 128, y: 200, s: .62, view: "side", t: t, face: { eyes: 0 } }).svg) + '</g>';
};
SCENE.outro = function (svg, u, t) {
  window.__t = t;
  return '<g transform="translate(10 -20) scale(.62)">' + Z.bassinet(30, 120, 300, 110, PERSON.baby({ x: 180, y: 212, s: 1, view: "side", t: t, face: { eyes: 0 } }).svg) + '</g>' +
    '<g transform="translate(370 40) scale(.46)">' + Z.stopwatch(120, 160, 110, 30, {}) + '</g>' + '<g transform="translate(470 120) scale(.9)">' + Z.ear(30, 30, .9, 1) + '</g>' +
    callout("1", 100, 60, ease(u / .3)) + callout("2", 400, 40, ease(u / .3 - .5)) + callout("3", 530, 60, ease(u / .3 - 1)) + callout("4", 230, 250, ease(u / .3 - 1.5));
};

// ── calm life everywhere: a warm glow that breathes slowly over the subject (the frame itself never moves) ──
function breathe(cx, cy, r, t) {
  var id = "bg" + (++CLIPN), k = .5 + .5 * Math.sin(t * 2.1);
  return '<radialGradient id="' + id + '"><stop offset="0" stop-color="#ffd27a" stop-opacity="' + f(.10 + .22 * k) + '"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>' +
    '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * (.9 + .12 * k)) + '" fill="url(#' + id + ')" style="mix-blend-mode:multiply"/>';
}
SH.forEach(function (sh) { var d0 = sh.draw, c0 = sh.cam; sh.draw = function (u, d, t) { var c = c0(u, d); return d0(u, d, t) + breathe(c[0], c[1], 300 / c[2], t); }; });
(function () { var i0 = SCENE.intro; SCENE.intro = function (svg, t, li) { return i0(svg, t, li) + breathe(304, 360, 300, t); }; })();
