window.CHUNKS = [[0.0, 0.4615], [0.0, 0.3846, 0.75], [0.0, 0.4231], [0.0, 0.4194], [0.0, 0.19, 0.35, 0.47, 0.69, 0.88], [0.0, 0.3922, 0.7647], [0.0, 0.2533, 0.5067, 0.72], [0.0, 0.3548, 0.5968, 0.8548], [0.0, 0.4], [0.0, 0.1556, 0.3667, 0.5889, 0.7111, 0.9111], [0.0, 0.1818, 0.5455, 0.7576], [0.0, 0.1818, 0.3939, 0.6212, 0.8485], [0.0, 0.15, 0.325, 0.5625, 0.675, 0.8625], [0.0, 0.2593, 0.6481], [0.0], [0.0, 0.3696], [0.0, 0.5111], [0.0, 0.425], [0.0, 0.1889, 0.3444, 0.5111, 0.7778, 0.8667], [0.0, 0.1304, 0.3188, 0.4928, 0.8406], [0.0, 0.3393, 0.75], [0.0, 0.3125, 0.6042], [0.0, 0.1287, 0.3267, 0.5347, 0.7327, 0.8317], [0.0, 0.1546, 0.3814, 0.5979, 0.8351], [0.0, 0.2475, 0.4851, 0.6535, 0.8317], [0.0, 0.55], [0.0, 0.6304]];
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

// ── «العضلة المستخبية في رجلك» — shots. Drawings in draw.js (SL.*), the man from the shared person kit (office outfit).
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing for several lines, then flies (~1.8 s) in onto the part
// being talked about and later back out. Life between moves is in the drawing: he types and breathes, blood and sugar run,
// the soleus glows, the heel goes up and down.
var OW = [320, 420, 1.0], OC = [300, 585, 2.5];                 // the office: wide, and close on his near calf
var CW = [320, 410, 1.0], CS = [235, 420, 1.55], CB = [380, 650, 1.9];   // the calf close-up: wide, the soleus, the ball of the foot
var KW = [320, 360, 1.0], KZ = [300, 300, 1.6];                  // the capillary over the muscle fibres
function cyc(t, per) { return .5 - .5 * Math.cos(t * 2 * Math.PI / (per || 1.6)); }   // one soleus push-up every 1.6 s
function off(o, t) { return SL.office(Object.assign({ x: 210, floor: 640, t: t }, o)).svg; }
function legC(o, t) { return SL.calf(400, 720, 1.05, Object.assign({ t: t, cut: 1 }, o)).svg; }
function cap(o, t) { return SL.capillary(60, 160, 520, Object.assign({ t: t, rows: 6 }, o)); }
function chunkT(i, c) { var l = LN[i]; return l.start + (l.end - l.start) * window.CHUNKS[i][c]; }
function blink(t, ph) { return Math.sin(t * 2.3 + (ph || 0)) > .97 ? .08 : 1; }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .9) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .4, sz, "#fbf8f1", 800)); }
function zzz(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var u = (t * .45 + i / 3) % 1; s += G("", T("z", x + i * 16 + u * 12, y - u * 46 - i * 10, 18 + i * 6, BLUE, 800), k * Math.sin(u * Math.PI)); } return s; }

// 4 · the secret is a small muscle, the soleus, under the big calf muscle; about 1% of your weight
shot(4, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + off({ face: { eyes: blink(t) } }, t) + G("", T("؟", 520, 230, 120, ORANGE, 800), at(u, .3, .3)); });
shot([4, 1], fly(OW, OC, 1.8), function (u, d, t) { return paper() + off({ roll: true, xray: at(u, .6, 1), sol: at(u, 1.2, .6), face: { eyes: blink(t) } }, t); });
shot([4, 2], still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + legC({ cut: at(u, 0, .6), sol: at(u, .6, .5), dimGas: at(u, .6, .5) }, t) + label(200, 400, 140, 600, "السوليوس", ORANGE, at(u, .7, .5), 22); }, { tr: "in" });
shot([4, 3], still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + legC({ sol: 1, dimGas: 1 - at(u, 0, .5) }, t) + label(200, 400, 140, 600, "السوليوس", ORANGE, 1, 22) + label(240, 240, 470, 140, "عضلة السمانة", INK, at(u, .2, .5), 20); });
shot([4, 4], still(CW[0], CW[1], CW[2]), function (u, d, t) {
  return paper() + legC({ sol: 1, dimGas: 1 }, t) + label(200, 400, 140, 600, "السوليوس", ORANGE, 1, 22) + iconBox(510, 160, 170, G("scale(1.5)", SL.scale(1, t)), at(u, 0, .3)) + bigNum("1%", "من وزن جسمك", 510, 330, at(u, .3, .4), ORANGE, 60);
});
// 5 · before we explain, one small rule — the capillary over the fibres
shot(5, still(KW[0], KW[1], KW[2]), function (u, d, t) { return paper() + appear(at(u, 0, .6), cap({ work: 0 }, t)) + label(470, 205, 540, 110, "الدم", RED_OR(), at(u, .5, .4), 20) + label(470, 330, 540, 520, "العضلة", OLIVE, at(u, .9, .4), 20); });
function RED_OR() { return "#a5473b"; }
shot([5, 1], still(KW[0], KW[1], KW[2]), function (u, d, t) { return paper() + cap({ work: 0 }, t) + label(470, 205, 540, 110, "الدم", RED_OR(), 1, 20) + label(470, 330, 540, 520, "العضلة", OLIVE, 1, 20) + tag("قاعدة", 320, 640, at(u, .1, .3), 30, ORANGE); });
// 6 · a working muscle pulls sugar out of the blood; a sleeping one takes almost nothing
shot(6, still(KW[0], KW[1], KW[2]), function (u, d, t) { return paper() + cap({ work: at(u, 0, 1.2) }, t) + chip("شغالة", 320, 620, ORANGE, at(u, .2, .3)) + label(150, 215, 110, 110, "سكر", "#b8902a", at(u, .3, .4), 20); });
shot([6, 1], fly(KW, KZ, 1.8), function (u, d, t) { return paper() + cap({ work: 1 }, t) + label(150, 215, 110, 110, "سكر", "#b8902a", 1, 20) + arrow(300, 230, 300, 300, ORANGE, 4, at(u, .8, .5)); });
shot([6, 2], fly(KZ, KW, 1.8), function (u, d, t) { return paper() + cap({ sleep: at(u, 0, 1), sugar: 1 + .3 * at(u, 0, 1) }, t) + chip("نايمة", 320, 620, BLUE, at(u, .3, .3)); });
shot([6, 3], still(KW[0], KW[1], KW[2]), function (u, d, t) { return paper() + cap({ sleep: 1, sugar: 1.3 }, t) + chip("نايمة", 320, 620, BLUE, 1) + cross(320, 410, 1, at(u, .2, .5)); });
// 7 · how long do we sit? 9 to 11 hours a day
shot(7, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + off({ face: { eyes: blink(t), brows: "raised" } }, t) + iconBox(520, 150, 150, SL.clock(0, 0, 56, t, 0), at(u, .1, .3)); });
shot([7, 2], still(OW[0], OW[1], OW[2]), function (u, d, t) {
  var k = at(u, 0, d + .3); return paper() + off({ face: { eyes: blink(t), mouth: "frown" } }, t) + iconBox(520, 150, 150, SL.clock(0, 0, 56, t, k * 5), 1) + bigNum("9–11", "ساعة في اليوم", 180, 140, at(u, .1, .4), ORANGE, 56);
});
// 8 · when you sit, all your muscles go quiet
shot(8, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + off({ face: { eyes: .55 + .45 * blink(t), mouth: "neutral" }, lean: 2 }, t) + zzz(300, 470, t, at(u, .2, .5)) + zzz(120, 380, t + .7, at(u, .5, .5)); });
shot([8, 1], fly(OW, OC, 1.8), function (u, d, t) { return paper() + off({ roll: true, xray: at(u, 0, 1), sol: 0, face: { eyes: .6 } }, t) + zzz(320, 540, t, 1); });
// 9 · together they burn only about 15% of what the body burns at rest, though they are its biggest tissue
shot(9, still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + pie(320, 380, 170, .15, at(u, .2, 1.4), ORANGE) + T("كل عضلاتك", 320, 610, 26, INK, 800) + bigNum("15%", "", 320, 170, at(u, 1.2, .4), ORANGE, 52); }, { tr: "fade" });
shot([9, 3], still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + pie(320, 380, 170, .15, 1, ORANGE) + T("كل عضلاتك", 320, 610, 26, INK, 800) + bigNum("15%", "", 320, 170, 1, ORANGE, 52) + chip("وهو مرتاح", 320, 680, BLUE, at(u, .1, .3)); });
shot([9, 4], still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + pie(320, 380, 170, .15, 1, ORANGE) + bigNum("15%", "", 320, 170, 1, ORANGE, 52) + chip("أكبر نسيج في جسمك", 320, 650, OLIVE, at(u, .1, .3)); });
function pie(x, y, r, p, k, col) { return SL.pie(x, y, r, p, k, col); }
// 10 · after eating, the sugar stays in your blood — like a queue at a closed window
shot(10, still(KW[0], KW[1], KW[2]), function (u, d, t) { return paper() + cap({ sleep: 1, sugar: 1 + .8 * at(u, 0, d + 2) }, t); }, { tr: "fade" });
shot([10, 2], still(KW[0], KW[1], KW[2]), function (u, d, t) { return paper() + cap({ sleep: 1, sugar: 1.8 }, t) + iconBox(320, 600, 190, G("scale(1.5)", SL.queue(t)), at(u, 0, .3)); });
// 11 · what's different about the soleus? an endurance muscle: it holds you up when you stand
shot(11, still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + legC({ sol: .3 + .7 * at(u, .4, .8), dimGas: 1 }, t) + T("؟", 520, 230, 120, ORANGE, 800); });
shot([11, 2], fly(CW, CS, 1.8), function (u, d, t) { return paper() + legC({ sol: 1, dimGas: 1 }, t) + tag("عضلة تحمّل", 240, 640, at(u, 1, .3), 22, OLIVE); });
shot([11, 3], still(CS[0], CS[1], CS[2]), function (u, d, t) {
  var man = PERSON.side({ x: 0, y: 6, s: .38, dir: 1, breath: .5 + .5 * Math.sin(t * 1.6), outfit: "office", face: { eyes: blink(t), mouth: "smile" } }).svg;
  return paper() + legC({ sol: 1, dimGas: 1 }, t) + tag("عضلة تحمّل", 240, 640, 1, 22, OLIVE) + iconBox(345, 270, 120, man, at(u, 0, .3));
});
// 12 · it runs on sugar and fat straight from the blood, not on what it stores inside
shot(12, fly(CS, CW, 1.8), function (u, d, t) { return paper() + legC({ sol: 1, dimGas: 1 }, t); });
shot([12, 1], still(KW[0], KW[1], KW[2]), function (u, d, t) { return paper() + cap({ work: 1, fat: true }, t) + label(150, 215, 110, 110, "سكر", "#b8902a", at(u, .1, .4), 20) + label(420, 236, 520, 110, "دهون", "#9a7c2a", at(u, .5, .4), 20); }, { tr: "fade" });
shot([12, 4], still(KW[0], KW[1], KW[2]), function (u, d, t) { return paper() + cap({ work: 1, fat: true, store: 1 }, t) + label(150, 215, 110, 110, "سكر", "#b8902a", 1, 20) + label(420, 236, 520, 110, "دهون", "#9a7c2a", 1, 20) + label(250, 377, 200, 560, "المخزون", "#6d6a64", at(u, 0, .4), 20) + cross(250, 377, .6, at(u, .6, .4)); });
// 13 · like a lamp on the mains, not on a battery that runs out
shot(13, still(CW[0], CW[1], CW[2]), function (u, d, t) {
  var k = at(u, .3, 1.6);
  return paper() + G("translate(190 360) scale(3)", SL.lamp(0, t, false)) + G("translate(470 360) scale(3)", SL.lamp(k, t, true)) + T("كهربا", 230, 600, 28, BLUE, 800) + T("بطارية", 470, 600, 28, "#6d6a64", 800) +
    check(190, 660, .8, at(u, .5, .4), OLIVE) + cross(470, 660, .7, at(u, LN[13].end - LN[13].start - .8, .4));
}, { tr: "fade" });
// 14 · so it doesn't tire, and keeps working for hours
shot(14, still(KW[0], KW[1], KW[2]), function (u, d, t) { return paper() + cap({ work: 1, fat: true }, t) + iconBox(520, 600, 150, SL.clock(0, 0, 56, t, at(u, 0, d + 1.2) * 4), at(u, .1, .3)) + chip("مبتتعبش", 200, 600, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
// 15 · how do you switch it on? the move is called the soleus push-up
shot(15, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + off({ face: { eyes: blink(t), brows: "raised" } }, t) + T("؟", 520, 230, 120, ORANGE, 800); }, { tr: "fade" });
shot([15, 1], still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + off({ lift: cyc(t - chunkT(15, 1)), face: { eyes: blink(t), mouth: "smile" } }, t) + tag("سوليوس بوش أب", 320, 150, at(u, 0, .3), 30, OLIVE); });
// 16 · sit with your feet on the floor, keep the front of your foot still
shot(16, still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + legC({ cut: 0 }, t) + label(400, 720, 520, 560, "مقدمة رجلك", ORANGE, at(u, .3, .5), 20); }, { tr: "fade" });
shot([16, 1], fly(CW, CB, 1.8), function (u, d, t) { return paper() + legC({ cut: 0 }, t) + label(400, 720, 520, 560, "مقدمة رجلك", ORANGE, 1, 20) + G("", '<circle cx="400" cy="716" r="' + f(20 + 3 * Math.sin(t * 5)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>', at(u, .4, .4)); });
// 17 · lift your heel all the way, let it drop by itself, repeat
shot(17, fly(CB, CW, 1.8), function (u, d, t) { var k = at(u, 0, 1.2); return paper() + legC({ cut: 0, lift: k }, t) + arrow(180, 640, 180, 540, ORANGE, 5, at(u, .3, .5)); });
shot([17, 1], still(CW[0], CW[1], CW[2]), function (u, d, t) { var k = 1 - at(u, 0, .7); return paper() + legC({ cut: 0, lift: k }, t) + arrow(180, 540, 180, 640, BLUE, 5, at(u, 0, .4)) + chip("لوحده", 160, 470, BLUE, at(u, .2, .3)); });
shot([17, 2], still(CW[0], CW[1], CW[2]), function (u, d, t) { var k = cyc(u); return paper() + legC({ cut: at(u, 0, 1), sol: k, dimGas: 1, lift: k }, t) + chip("وكرر", 520, 200, ORANGE, at(u, 0, .3)); });
// 18 · at the University of Houston, volunteers drank a sugary drink and kept doing it for 3 hours, seated
function cup(t) { return '<path d="M-26 -40 L26 -40 L20 40 L-20 40 Z" fill="#f4f2ec" stroke="' + INK + '" stroke-width="2.4"/><path d="M-23 -16 L23 -16 L20 38 L-20 38 Z" fill="#d8833a" opacity=".85"/>' + SL.line([[8, -40], [18, -70]], ORANGE, 4) + SL.hex(-6, 6 + 2 * Math.sin(t * 3), 7, SL.C.SUGAR) + SL.hex(8, 20, 7, SL.C.SUGAR); }
shot(18, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + off({ face: { eyes: blink(t) } }, t) + tag("جامعة هيوستن", 320, 140, at(u, .1, .3), 26, INK); }, { tr: "fade" });
shot([18, 2], still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + off({ face: { eyes: blink(t), mouth: "o" } }, t) + iconBox(510, 150, 150, cup(t), at(u, 0, .3)); });
shot([18, 3], still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + off({ lift: cyc(u), face: { eyes: blink(t), mouth: "smile" } }, t) + iconBox(510, 150, 150, SL.clock(0, 0, 56, t, at(u, 0, d + 2) * 3), 1) + bigNum("3", "ساعات", 160, 150, at(u, 1.2, .4), ORANGE, 64); });
// 19 · the result: the sugar rise fell by up to 52%, and the insulin needed by up to 60%
shot(19, still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + SL.graph(80, 200, 480, 330, at(u, 0, 1.4), 0, t) + chip("قاعد بس", 430, 230, "#6d6a64", at(u, .8, .3), 18); }, { tr: "fade" });
shot([19, 2], still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + SL.graph(80, 200, 480, 330, 1, at(u, 0, 1.2), t) + chip("قاعد بس", 430, 230, "#6d6a64", 1, 18) + chip("بالحركة", 430, 400, ORANGE, at(u, .6, .3), 18) + bigNum("52%", "أقل", 180, 640, at(u, .9, .4), ORANGE, 64); });
function bars(k, t) { var a = 300, b = a * (1 - .6 * k); return R(160, 560 - a, 110, a, "#9aa3ad", 2.4) + R(370, 560 - b, 110, b, ORANGE, 2.4) + SL.line([[120, 560], [520, 560]], INK, 2.4) + T("قاعد بس", 215, 600, 22, INK, 800) + T("بالحركة", 425, 600, 22, ORANGE, 800) + T("الإنسولين", 320, 160, 28, INK, 800); }
shot([19, 3], still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + bars(at(u, .3, 1.4), t) + bigNum("60%", "أقل", 425, 700, at(u, 1.4, .4), ORANGE, 56); });
// 20 · many think a muscle must be big to matter. No.
shot(20, still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + legC({ sol: 0 }, t) + label(240, 240, 470, 140, "كبيرة؟", INK, at(u, .2, .5), 24); }, { tr: "fade" });
shot([20, 2], still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + legC({ sol: at(u, 0, .5), dimGas: at(u, 0, .5) }, t) + label(240, 240, 470, 140, "كبيرة؟", INK, 1, 24) + cross(470, 140, 1.1, at(u, .1, .5)); });
// 21 · a 1% muscle, used right, makes a difference to the whole body
shot(21, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + off({ roll: true, xray: 1, sol: 1, lift: cyc(t), face: { eyes: blink(t), mouth: "smile" } }, t) + bigNum("1%", "", 160, 160, at(u, .1, .4), ORANGE, 64); }, { tr: "fade" });
shot([21, 2], still(OW[0], OW[1], OW[2]), function (u, d, t) {
  var g = ""; for (var i = 0; i < 4; i++) { var r = 40 + ((t * 70 + i * 60) % 240); g += '<circle cx="300" cy="580" r="' + f(r) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(.6 * (1 - r / 280) * at(u, 0, .4)) + '"/>'; }
  return paper() + g + off({ roll: true, xray: 1, sol: 1, lift: cyc(t), face: { eyes: blink(t), mouth: "grin" } }, t) + bigNum("1%", "", 160, 160, 1, ORANGE, 64) + check(500, 160, .9, at(u, .4, .4), OLIVE);
});
// 22 · but careful: a small study, 25 people without diabetes, hours not minutes; not a replacement for treatment
shot(22, still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + tag("خلي بالك", 320, 130, at(u, 0, .3), 30, ORANGE); }, { tr: "fade" });
shot([22, 2], still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + tag("خلي بالك", 320, 130, 1, 30, ORANGE) + SL.crowd(110, 330, 25, at(u, 0, 1.2), t) + bigNum("25", "واحد", 520, 680, at(u, .5, .4), ORANGE, 56); });
shot([22, 3], still(CW[0], CW[1], CW[2]), function (u, d, t) {
  return paper() + tag("خلي بالك", 320, 130, 1, 30, ORANGE) + iconBox(190, 380, 190, SL.clock(0, 0, 70, t, 2 + at(u, 0, d) * 3), at(u, 0, .3)) + T("ساعات", 190, 530, 28, ORANGE, 800) +
    iconBox(450, 380, 190, SL.clock(0, 0, 70, t, 0), at(u, .3, .3)) + T("دقايق", 450, 530, 28, "#6d6a64", 800) + cross(450, 380, 1, at(u, 1, .4));
});
shot([22, 5], still(CW[0], CW[1], CW[2]), function (u, d, t) {
  var doc = PERSON.front({ x: 0, y: 40, s: .42, legs: "stand", outfit: "doctor", breath: .5 + .5 * Math.sin(t * 1.6), arms: [{ rel: [-10, 60], bend: 1, hand: "relaxed" }, { rel: [30, -10], bend: -1, hand: "point" }], face: { eyes: blink(t), mouth: "neutral", brows: "raised" } }).svg;
  return paper() + tag("خلي بالك", 320, 130, 1, 30, ORANGE) + iconBox(320, 400, 260, doc, at(u, 0, .3)) + chip("مش بديل عن علاج", 320, 640, ORANGE, at(u, .3, .3), 24);
});
// 23 · bottom line: sitting puts your muscles to sleep → sugar stays in the blood → the soleus wakes and pulls it → seated
shot(23, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + off({ roll: true, xray: 1, sol: 0, face: { eyes: .6 } }, t) + zzz(320, 540, t, 1) + callout("1", 380, 560, at(u, .2, .3), 18); }, { tr: "fade" });
shot([23, 2], fly(OW, OC, 1.8), function (u, d, t) { return paper() + off({ roll: true, xray: 1, sol: 0, face: { eyes: .6 } }, t) + callout("1", 380, 560, 1, 18) + callout("2", 250, 560, at(u, 1.4, .3), 10); });
shot([23, 3], still(OC[0], OC[1], OC[2]), function (u, d, t) { return paper() + off({ roll: true, xray: 1, sol: at(u, 0, .5), lift: cyc(u), face: { eyes: 1 } }, t) + callout("1", 380, 560, 1, 18) + callout("2", 250, 560, 1, 10) + callout("3", 340, 610, at(u, .2, .3), 10); });
shot([23, 4], fly(OC, OW, 1.8), function (u, d, t) { return paper() + off({ roll: true, xray: 1, sol: 1, lift: cyc(t), face: { eyes: blink(t), mouth: "smile" } }, t) + callout("4", 140, 500, at(u, 1.2, .3), 18); });
// 24 · the oddest: the calf muscles are called «the second heart» — they squeeze the blood up from your leg toward the heart
shot(24, still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + legC({ sol: .6, lift: cyc(t, 1.4) * .5 }, t) + iconBox(510, 170, 160, SL.heart(0, 0, 1.6, t), at(u, .3, .3)); }, { tr: "fade" });
shot([24, 1], still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + legC({ sol: .6, lift: cyc(t, 1.4) * .5 }, t) + iconBox(510, 170, 160, SL.heart(0, 0, 1.6, t), 1) + tag("القلب التاني", 500, 300, at(u, 0, .3), 26, ORANGE); });
shot([24, 2], still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + legC({ sol: .8, pump: at(u, 0, .6), lift: cyc(t, 1.4) * .5 }, t) + iconBox(510, 170, 160, SL.heart(0, 0, 1.6, t), 1) + arrow(470, 560, 470, 300, BLUE, 6, at(u, .3, .8)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: close on his leg at the desk, from the outside: the ball of the foot stays on the floor and the heel goes up and down
  // line 1 («…ممكن يقل للنص»): the camera moves in closer and the calf opens: the soleus squeezing, the blood running, the sugar
  //   leaving the blood into the muscle. line 2: the whole man, still seated, no gym, no standing up
  var lift = cyc(t, 1.3);
  if (li <= 1) {
    var l1 = LN[1], zm = li === 1 ? ease((t - l1.start) / .9) : 0, kz = li === 1 ? ease((t - l1.start - .45) / .45) : 0, cut = li === 1 ? ease((t - l1.start - .9) / .8) : 0;
    var A = '<g transform="translate(-390 -997) scale(2.3)">' + SL.office({ x: 210, floor: 640, t: t, lift: lift }).svg + '</g>';
    var B = R(-20, 630, 660, 60, "#d9cdb2", 0) + SL.line([[-20, 630], [640, 630]], INK, 2.4) + '<g transform="translate(490 630) scale(1.12)">' + SL.calf(0, 0, 1, { t: t, cut: cut, sol: .45 + .55 * lift, dimGas: 1, hideGas: .5, lift: lift, blood: cut }).svg + '</g>';
    var s0 = kz < 1 ? G("translate(320 420) scale(" + f(1 + .45 * zm) + ") translate(-320 -420)", A, 1 - kz) : "";   // fly in on the calf, then the close-up takes over
    s0 += kz > 0 ? G("", B, kz) : "";
    if (li === 0) s0 += arrow(282, 470 - 40 * lift, 282, 390 - 40 * lift, ORANGE, 7, 1) + label(300, 330, 460, 150, "الحركة دي", ORANGE, ease(t / .5), 26) + label(345, 472, 420, 590, "المشط على الأرض", OLIVE, ease((t - .6) / .5), 20);
    else s0 += label(240, 330, 110, 110, "السوليوس", ORANGE, ease((t - l1.start - 1.2) / .5), 24) + label(330, 280, 500, 200, "الدم", "#a5473b", ease((t - l1.start - 1.6) / .5), 22) +
      G("", T("السكر", 120, 470, 30, ORANGE, 800) + T("بيقل للنص", 120, 510, 30, ORANGE, 800) + arrow(120, 530, 120, 590, ORANGE, 6, 1), ease((t - l1.start - 2.4) / .4));
    return s0;
  }
  var l2 = LN[2], m = '<g transform="translate(-20 30)">' + SL.office({ x: 210, floor: 600, t: t, lift: cyc(t, 1.3), face: { eyes: blink(t), mouth: "smile" } }).svg + '</g>';
  var dumb = '<path d="M-40 0 H40 M-30 -18 V18 M-40 -12 V12 M30 -18 V18 M40 -12 V12" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>';
  var up = PERSON.front({ x: 0, y: 4, s: .27, legs: "stand", outfit: "office", arms: [{ rel: [-8, 60], bend: 1, hand: "relaxed" }, { rel: [8, 60], bend: -1, hand: "relaxed" }], face: { mouth: "neutral" } }).svg;
  return m + iconBox(300, 115, 160, G("scale(1.3)", dumb), ease((t - l2.start) / .3)) + cross(300, 115, 1.1, ease((t - l2.start - .3) / .4)) +
    iconBox(480, 115, 160, up, ease((t - l2.start - .2) / .3)) + cross(480, 115, 1.1, ease((t - l2.start - .6) / .4));
};
SCENE.bumper = function (u, t) { return '<g transform="translate(10 12) scale(.22)">' + SL.calf(400, 720, 1.05, { t: t, cut: 1, sol: 1, dimGas: 1, lift: cyc(t) }).svg + '</g>'; };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(120 -40) scale(.42)">' + SL.calf(400, 720, 1.05, { t: t, cut: 1, sol: 1, dimGas: 1, lift: cyc(t) }).svg + '</g>' +
    callout("1", 250, 140, ease(u / .3)) + callout("2", 210, 250, ease(u / .3 - .5)) + '<g transform="translate(380 40) scale(.4)">' + SL.capillary(0, 0, 400, { t: t, work: 1 }) + '</g>' + callout("3", 470, 40, ease(u / .3 - 1)) + callout("4", 300, 275, ease(u / .3 - 1.5));
};
