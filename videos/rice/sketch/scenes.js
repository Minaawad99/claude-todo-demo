window.CHUNKS = [[0.0, 0.3158, 0.5965, 0.807], [0.0, 0.2297, 0.4459, 0.6757], [0.0, 0.3913], [0.0, 0.4194], [0.0, 0.1333, 0.2889, 0.4333, 0.5778, 0.7, 0.8333], [0.0], [0.0, 0.2111, 0.3667, 0.6222, 0.8556], [0.0, 0.2308, 0.5231, 0.7538], [0.0, 0.3, 0.64], [0.0, 0.1224, 0.3061, 0.6122], [0.0, 0.2821, 0.5128], [0.0, 0.1967, 0.4098, 0.6721], [0.0, 0.1733, 0.3867, 0.44, 0.6133, 0.8], [0.0, 0.1972, 0.5775, 0.7887], [0.0], [0.0, 0.3934, 0.6393, 0.8033], [0.0, 0.3016, 0.5397, 0.746], [0.0, 0.3934, 0.6066, 0.8361], [0.0, 0.1707, 0.3659, 0.622, 0.8537], [0.0, 0.1839, 0.4598, 0.7011, 0.7471], [0.0, 0.1562, 0.2917, 0.4583, 0.6042, 0.7812], [0.0, 0.1385, 0.3385, 0.6615], [0.0, 0.1282, 0.4231, 0.7179], [0.0, 0.3095, 0.6429], [0.0], [0.0, 0.6304]];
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

// ── «الرز البايت» — shots. Drawings in draw.js (RZ.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds dead still while parts appear and live (flames, bubbles, steam, bacteria),
// then flies (eased ~1.8 s) onto the part being talked about and back. No drift, no sway.
var Z = RZ, D = function () { return Z.defs(); }, MID = [320, 393, 1];
function kitchen(o) { o = o || {}; return Z.wall(o.wy || 560) + (o.win != null ? Z.nightWin(400, 60, 180, 140, o.win) : "") + Z.counter(o.wy || 560, o.hob ? 160 : null, o.hob ? 480 : null); }
function potT(Tc, Te) { return function (x, y) { var d = Math.min(1, Math.hypot((x - 320) / 150, (y - 470) / 90)); return Tc + (Te - Tc) * d * d; }; }
function stage(inner) { return paper() + D() + inner; }
// the boiling pot on the flame (line 7) and cooling off it (line 8)
function boilPot(t, o) { o = o || {}; var fl = o.flame == null ? 1.3 : o.flame;
  return kitchen({ hob: true }) + Z.flame(320, 556, 240, fl) + Z.pot(320, 528, { w: 320, h: 230, lid: 0, lvl: .55, T: o.T || function () { return 100; }, steam: o.steam == null ? 1 : o.steam, boil: o.boil == null ? 1 : o.boil }); }
// the inset over the pot: what happens to the microbes
function micro(k, inner) { return G("translate(500 170) scale(.8)", '<clipPath id="mic"><circle r="120"/></clipPath><circle r="120" fill="#e9f0f4"/><g clip-path="url(#mic)">' + inner + '</g><circle r="120" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>', k); }
// the closed pot at night (lines 12–17)
function nightPot(t, o) { o = o || {};
  return kitchen({ hob: true, win: o.win == null ? 1 : o.win }) + Z.pot(320, 552, { w: 340, h: 250, lid: 1, T: potT(o.Tc || 55, o.Te || 30), trap: o.trap || 0, grain: o.grain, steam: o.steam == null ? .9 : Math.max(.6, o.steam) }); }
// a bacterium cloud in the rice (line 17): count n olive rods scattered in the pot
function bugsIn(n, t) { var s = ""; for (var i = 0; i < n; i++) s += Z.bac(190 + (hash(i) * 260), 380 + hash(i + 40) * 140, .28, hash(i + 9) * 180); return s; }
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 13 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-20" width="' + w + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 8, 21, "#fbf8f1", 800)); }

// 4 · the rule: a thermometer, 8 to 63 degrees is the danger zone
shot(4, still(320, 393, 1), function (u, d, t) { return stage(Z.thermo(250, 110, 520, 100 - 60 * at(u, .3, 2.5), { band: 0 }) + G("", T("قاعدة", 470, 200, 40, INK, 800), at(u, .2, .4)) + numBox("1", 470, 270, at(u, .5, .3), 30)); });
shot([4, 4], fly(MID, [300, 400, 1.35], 1.8), function (u, d, t) {
  var k = at(u, 0, 1.4); return stage(Z.thermo(250, 110, 520, 36 + 14 * Math.sin(t * 1.6), { band: k, bw: 60 }) + G("", T("8°", 450, 600, 34, ORANGE, 800), at(u, .1, .3)) + G("", T("63°", 450, 240, 34, ORANGE, 800), at(u, 1.1, .3)) + arrow(420 + 8 * Math.sin(t * 3), 600 - 10, 330, 590, ORANGE, 3, at(u, .2, .3)));
});
shot([4, 6], fly([300, 400, 1.35], MID, 1.8), function (u, d, t) {
  var p = .5 + .5 * Math.sin(t * 4);
  return stage(Z.thermo(250, 110, 520, 36 + 14 * Math.sin(t * 1.6), { band: 1, bw: 60 }) + G("", T("منطقة", 460, 380, 40, ORANGE) + T("الخطر", 460, 430, 40, ORANGE), at(u, 0, .3)) + Z.warn(460, 270 + 8 * Math.sin(t * 3), .7 + .08 * p) +
    T("سخن", 470, 150, 26, INK, 700) + T("تلاجة", 470, 680, 26, BLUE, 700) + arrow(400 + 10 * Math.sin(t * 3), 300, 330 + 10 * Math.sin(t * 3), 300, ORANGE, 4, 1) + arrow(400 + 10 * Math.sin(t * 3), 560, 330 + 10 * Math.sin(t * 3), 560, ORANGE, 4, 1));
});
// 5 · why rice? — grains, close, and a big «؟»
var GR = [[170, 300, 260, -18], [430, 250, 250, 12], [300, 470, 280, 4], [140, 620, 240, 22], [470, 600, 260, -10]];
function grains(t, k) { var s = ""; GR.forEach(function (q, i) { s += G("", Z.grain(q[0], q[1] + 3 * Math.sin(t * 1.2 + i), q[2], q[3]), clamp(k * 5 - i)); }); return s; }
shot(5, still(320, 393, 1), function (u, d, t) { return stage(grains(t, at(u, 0, .6)) + G("", T("؟", 520, 150, 140, ORANGE, 800), at(u, .3, .3))); });
// 6 · from the soil… bacteria on it, «Bacillus cereus», asleep in a hard shell: the spore
function field(k) { var s = '<rect x="-55" y="10" width="110" height="45" fill="#8f6a46"/>'; for (var i = 0; i < 6; i++) { var x = -45 + i * 18; s += '<path d="M' + x + ' 12 q-4 -30 6 -52 M' + x + ' 12 q6 -26 -4 -46" stroke="#7f9a4a" stroke-width="3" fill="none"/><ellipse cx="' + (x + 4) + '" cy="-42" rx="4" ry="9" fill="#d8c27a" stroke="' + INK + '" stroke-width="1"/>'; } return iconBox(530, 110, 140, s, k); }
var SPORES = [[230, 296, 1, -18], [470, 244, .9, 12], [340, 470, 1, 4], [150, 616, .9, 22]];
function spores(k) { var s = ""; SPORES.forEach(function (q, i) { s += G("", Z.spore(q[0], q[1], q[2], q[3]), clamp(k * 4 - i)); }); return s; }
function smallBugs(k, t) { var s = ""; SPORES.forEach(function (q, i) { s += G("", Z.bac(q[0] + 50, q[1] - 30, .45, q[3] + 30 + 8 * Math.sin(t * 2 + i)), clamp(k * 4 - i)); }); return s; }
shot(6, still(320, 393, 1), function (u, d, t) { return stage(grains(t, 1) + field(at(u, .1, .3))); });
shot([6, 1], still(320, 393, 1), function (u, d, t) { return stage(grains(t, 1) + smallBugs(at(u, 0, 1), t)); });
shot([6, 2], still(320, 393, 1), function (u, d, t) { return stage(grains(t, 1) + smallBugs(1, t) + tag("Bacillus cereus", 320, 110, at(u, 0, .3), 26, OLIVE)); });
shot([6, 3], fly(MID, [330, 470, 2.2], 1.8), function (u, d, t) { return stage(grains(t, 1) + G("", smallBugs(1, t), 1 - at(u, 0, .5)) + spores(at(u, .3, 1)) + tag("Bacillus cereus", 320, 110, 1, 26, OLIVE)); });
shot([6, 4], still(330, 470, 2.2), function (u, d, t) { return stage(grains(t, 1) + spores(1) + label(340, 470, 420, 420, "جرثومة", BLUE, at(u, 0, .5), 15) + label(350, 462, 410, 520, "قشرة جامدة", INK, at(u, .4, .5), 12)); });
// 7 · boiling kills the ordinary bacteria… but the spore comes out whole
shot(7, still(320, 393, 1), function (u, d, t) { return stage(boilPot(t, { flame: 1.3 * at(u, 0, .5) }) + Z.thermo(70, 230, 280, 20 + 80 * at(u, .2, 1.6), {}) + N(Math.round(20 + 80 * at(u, .2, 1.6)) + "°", 70, 205, 26, INK)); });
shot([7, 1], still(320, 393, 1), function (u, d, t) {
  var k = at(u, .3, 1); return stage(boilPot(t) + Z.thermo(70, 230, 280, 100, {}) + N("100°", 70, 205, 26, INK) +
    micro(at(u, 0, .3), Z.bac(-40, -40, .9, 20, { dead: k }) + Z.bac(50, 50, .8, -30, { dead: k }) + Z.spore(30, -30, 1.5, 0)) + cross(430, 60, .5, at(u, .8, .4)));
});
shot([7, 2], still(320, 393, 1), function (u, d, t) {
  return stage(boilPot(t) + Z.thermo(70, 230, 280, 100, {}) + N("100°", 70, 205, 26, INK) + micro(1, Z.bac(-40, -40, .9, 20, { dead: 1 }) + Z.bac(50, 50, .8, -30, { dead: 1 }) + Z.spore(30, -30, 1.5 * (1 + .06 * Math.sin(t * 5)), 0)) + cross(430, 60, .5, 1) + check(570, 60, .7, at(u, .3, .4), OLIVE));
});
// 8 · when does it wake? as soon as the rice cools into the danger zone (the pot off the flame, the thermometer falls)
shot(8, still(320, 393, 1), function (u, d, t) {
  var c = at(u, .4, d + 1.4), Tn = 100 - 45 * c;
  return stage(boilPot(t, { flame: 1.3 * (1 - at(u, .2, .4)), boil: 1 - at(u, .2, 1), steam: 1 - .6 * c, T: function () { return Tn; } }) + Z.thermo(70, 230, 280, Tn, { band: at(u, .9, .6) }) + N(Math.round(Tn) + "°", 70, 205, 26, Tn < 63 ? ORANGE : INK) +
    micro(1, Z.spore(0, 0, 2 + .18 * Math.sin(t * 5), 6 * Math.sin(t * 2), { crack: 0 })) + G("", T("؟", 160, 120, 90, ORANGE, 800), 1 - at(u, .8, .4)));
});
// 9 · it wakes… multiplies… doubling about every half hour
function colony(n, t, k) { var s = "", P = [[0, 0], [0, 40], [70, -20], [70, 20], [-70, -20], [-70, 20], [0, -40], [130, 0]]; for (var i = 0; i < n; i++) s += G("", Z.bac(-40 + P[i][0] * 1.2, 380 + P[i][1] * 3, .8, (i * 47) % 70 - 35), i === n - 1 ? k : 1); return s; }
shot(9, still(320, 393, 1), function (u, d, t) {
  var c = at(u, 0, .8); return stage(Z.spore(240, 300, 2.2, 0, { crack: c, op: 1 - .5 * at(u, .6, .4) }) + G("", Z.bac(330 + 60 * at(u, .5, .6), 300, 1.1, 0), at(u, .4, .3)) + chip("تصحى", 320, 120, OLIVE, at(u, .2, .3)));
});
shot([9, 1], still(320, 393, 1), function (u, d, t) {
  var n = Math.min(8, Math.pow(2, Math.floor(u / .55))), k = ((u / .55) % 1); return stage('<g transform="translate(360 0)">' + colony(n, t, pop(k * 1.6)) + '</g>' + N(String(n), 320, 690, 60, OLIVE) + Z.clock(530, 130, 60, 6 + u, { arc: Math.min(1, u / 2) * .5 }));
});
shot([9, 2], fly(MID, [360, 420, 1.4], 1.8), function (u, d, t) {
  return stage('<g transform="translate(360 0)">' + colony(8, t, 1) + '</g>' + G("", N("1 → 2 → 4 → 8", 320, 690, 44, INK), at(u, 0, .4)) + Z.clock(530, 130, 60, 6.5, { arc: .5 }) + G("", T("30 دقيقة", 530, 228, 24, ORANGE, 800), at(u, .5, .3)));
});
// 10 · and makes a poison… which fire doesn't touch
function toxins(n, t) { var s = ""; for (var i = 0; i < n; i++) s += Z.toxin(110 + hash(i) * 420, 420 + hash(i + 20) * 200 + 6 * Math.sin(t * 2 + i), 1.4, 1); return s; }
shot(10, still(320, 393, 1), function (u, d, t) {
  return stage(Z.bac(220, 280, 1.4, -10, { toxin: at(u, .2, .6) }) + Z.bac(430, 330, 1.2, 25, { toxin: at(u, .4, .6) }) + toxins(Math.floor(12 * at(u, .5, d)), t) + chip("سم", 320, 110, ORANGE, at(u, .3, .3)));
});
shot([10, 1], still(320, 393, 1), function (u, d, t) {
  return stage(Z.bac(220, 280, 1.4, -10, { toxin: 1 }) + Z.bac(430, 330, 1.2, 25, { toxin: 1 }) + toxins(12, t) + Z.flame(320, 760, 520, 1.8 * at(u, .2, .6)) + label(170, 560, 90, 470, "السم", ORANGE, at(u, .1, .5), 18));
});
// 11 · heat it till it boils: the bacteria die, the poison stays as it is
shot(11, still(320, 393, 1), function (u, d, t) {
  return stage(Z.bac(220, 280, 1.4, -10, { toxin: 1 }) + Z.bac(430, 330, 1.2, 25, { toxin: 1 }) + toxins(12, t) + Z.flame(320, 760, 520, 1.8 + .6 * at(u, .2, 1)) + Z.thermo(560, 120, 230, 60 + 40 * at(u, .2, 1.4), {}));
});
shot([11, 2], still(320, 393, 1), function (u, d, t) {
  var k = at(u, 0, .8); return stage(Z.bac(220, 280, 1.4, -10, { dead: k }) + Z.bac(430, 330, 1.2, 25, { dead: k }) + cross(220, 200, .7, at(u, .5, .4)) + cross(430, 250, .7, at(u, .7, .4)) + toxins(12, t) + Z.flame(320, 760, 520, 2.4) + Z.thermo(560, 120, 230, 100, {}));
});
shot([11, 3], still(320, 393, 1), function (u, d, t) {
  return stage(Z.bac(220, 280, 1.4, -10, { dead: 1 }) + Z.bac(430, 330, 1.2, 25, { dead: 1 }) + cross(220, 200, .7, 1) + cross(430, 250, .7, 1) + toxins(12, t) + Z.flame(320, 760, 520, 2.4) +
    G("", '<ellipse cx="320" cy="520" rx="240" ry="120" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="12 8"/>', at(u, .2, .4)) + check(540, 430, .9, at(u, .6, .4), ORANGE));
});
// 12 · so do we throw the leftover rice away? no… it all comes down to one thing you do at night
function bin(k) { return G("", '<path d="M-40 -50 H40 L32 50 H-32 Z" fill="#a8a399" stroke="' + INK + '" stroke-width="2.4"/><rect x="-46" y="-62" width="92" height="12" rx="3" fill="#8f8a80" stroke="' + INK + '" stroke-width="2.4"/><path d="M-16 -36 V36 M0 -36 V36 M16 -36 V36" stroke="' + INK + '" stroke-width="2"/>', k); }
shot(12, still(320, 393, 1), function (u, d, t) { return stage(kitchen() + Z.pot(240, 552, { w: 260, h: 190, cut: false, lid: 1 }) + G("translate(500 470)", bin(1), at(u, .2, .4)) + arrow(330, 400, 450, 420, INK, 4, at(u, .5, .5))); });
shot([12, 2], still(320, 393, 1), function (u, d, t) { return stage(kitchen() + Z.pot(240, 552, { w: 260, h: 190, cut: false, lid: 1 }) + G("translate(500 470)", bin(1)) + cross(500, 470, 1.4, at(u, 0, .4))); });
shot([12, 3], still(320, 393, 1), function (u, d, t) { return stage(nightPot(t, { win: at(u, .3, 1.5), steam: .5 }) + G("", T("؟", 120, 130, 110, ORANGE, 800), at(u, 1, .3))); });
// 13 · the bio line: the kitchen blurs behind, a phone comes up and a hand taps the link; 14 · back to the pot, the blur goes
function blurred(inner, k) { return inner + (k > 0 ? G("", '<rect x="-100" y="-100" width="840" height="1000" fill="' + PAPER + '"/><g filter="url(#rzBlur)">' + inner + '</g><rect x="-100" y="-100" width="840" height="1000" fill="' + PAPER + '" opacity=".35"/>', k) : ""); }
function bioHand(u, tap) {   // the sleeve from the bottom edge and a pointing hand; tap 0..1 presses the finger down onto the link
  var wy = 560 - 40 * (1 - ease(clamp(u / .5))) * 0 + 240 * (1 - ease(clamp(u / .5))) + 26 * tap, wx = 352;
  return '<path d="M' + (wx - 46) + ' 900 L' + (wx - 26) + ' ' + f(wy + 16) + ' L' + (wx + 26) + ' ' + f(wy + 22) + ' L' + (wx + 46) + ' 900 Z" fill="' + PERSON.colors.shirt + '" stroke="' + INK + '" stroke-width="2.4"/>' +
    PERSON.hand([wx, wy], -1.62, "point", 1, 3.0, PERSON.colors);
}
shot(13, still(320, 393, 1), function (u, d, t) {
  var b = at(u, 0, .5), ph = ease(clamp((u - .15) / .6));
  return stage(blurred(nightPot(t, { win: 1, steam: .5 }), b) + G("translate(0 " + f(500 * (1 - ph)) + ")", Z.phone(320, 380, 1.4, { tap: 0 })) + G("", '<rect x="200" y="40" width="240" height="44" rx="22" fill="#e9b949" stroke="' + INK + '" stroke-width="2"/>' + T("اللينك في البايو ↑", 320, 70, 22, INK, 900), at(u, .6, .3)));
});
shot([13, 2], still(320, 393, 1), function (u, d, t) {
  var tap = u < .7 ? at(u, .35, .3) : 1 - at(u, .9, .3) * .0;
  return stage(blurred(nightPot(t, { win: 1, steam: .5 }), 1) + Z.phone(320, 380, 1.4, { tap: tap }) + bioHand(u, tap) + '<rect x="200" y="40" width="240" height="44" rx="22" fill="#e9b949" stroke="' + INK + '" stroke-width="2"/>' + T("اللينك في البايو ↑", 320, 70, 22, INK, 900));
});
shot(14, still(320, 393, 1), function (u, d, t) {
  var b = 1 - at(u, 0, .6), go = at(u, 0, .5);
  return stage(blurred(nightPot(t, { win: 1, steam: .5 }), b) + G("translate(0 " + f(700 * go) + ")", Z.phone(320, 380, 1.4, { tap: 1 }) + bioHand(9, 1)));
});
// 15 · the big closed pot traps the heat in the rice… like a blanket
shot(15, still(320, 393, 1), function (u, d, t) { return stage(nightPot(t, { trap: at(u, .4, .8), steam: .5 }) + label(320, 310, 470, 250, "مقفولة", OLIVE, at(u, .1, .5), 20)); });
shot([15, 3], fly(MID, [300, 330, 1.35], 1.8), function (u, d, t) { return stage(nightPot(t, { trap: 1, steam: .5 }) + iconBox(130, 120, 130, Z.blanket(.9), at(u, 0, .3))); });
// 16 · the rice in the middle cools slowly… and sits for hours in the danger zone
var GC = [320, 470, 2.1];
shot(16, fly(MID, GC, 1.8), function (u, d, t) { return stage(nightPot(t, { trap: 1, grain: true, steam: .5 })); });
shot([16, 1], still(GC[0], GC[1], GC[2]), function (u, d, t) {
  var Tn = 70 - 15 * at(u, 0, d + 2); return stage(nightPot(t, { trap: 1, grain: true, Tc: Tn, steam: .5 }) + G("translate(240 430) scale(.4)", Z.thermo(0, 0, 260, Tn, { band: 1, read: true })) + label(320, 485, 240, 540, "اللي في النص", INK, at(u, .2, .4), 9));
});
shot([16, 2], fly(GC, MID, 1.8), function (u, d, t) { return stage(nightPot(t, { trap: 1, grain: true, Tc: 52, steam: .5 }) + Z.thermo(80, 230, 270, 52 - 2 * at(u, 0, d), { band: 1 }) + Z.clock(130, 110, 50, 9 + u * 1.5, { arc: Math.min(.99, u / 4) })); });
// 17 · leave it on the hob till you sleep… the bacteria get the whole night
shot(17, still(320, 393, 1), function (u, d, t) { return stage(nightPot(t, { trap: .6, Tc: 45, steam: .3 }) + Z.thermo(80, 230, 270, 45, { band: 1 }) + Z.clock(130, 110, 50, 11 + u * 2.4, { arc: .9 })); });
shot([17, 2], fly(MID, [320, 470, 1.6], 1.8), function (u, d, t) { return stage(nightPot(t, { trap: .4, Tc: 40, steam: .2 }) + G("", bugsIn(Math.floor(4 + 40 * at(u, .3, d)), t), 1)); });
// 18 · spread it on a wide tray: the heat leaves fast and it passes the danger zone in no time
function trayT(T) { return function () { return T; }; }
shot(18, fly([320, 470, 1.6], MID, 1.8), function (u, d, t) { return stage(kitchen() + Z.tray(320, 548, 440 * at(u, .3, .6) + 1, { T: trayT(90), steam: at(u, .5, .4) }) + G("", Z.pot(320, 400, { w: 220, h: 160, cut: false, lid: 0 }), 1 - at(u, .2, .5))); });
shot([18, 2], still(320, 393, 1), function (u, d, t) {
  var Tn = 90 - 68 * at(u, .2, d + 2.5); return stage(kitchen() + Z.tray(320, 548, 440, { T: trayT(Tn), steam: 1 - at(u, 1, 2), out: 1 }) + Z.thermo(80, 230, 270, Tn, { band: 1, read: true }) + tag("صينية واسعة", 320, 640, at(u, 0, .3), 24, OLIVE));
});
var potC = function (h) { return 8 + 87 * Math.exp(-h / 4.2); }, trayC = function (h) { return h < 1 ? 95 - 60 * h : Math.max(4, 31 * Math.exp(-(h - 1) * 2.2) + 4); };
shot([18, 3], still(320, 393, 1), function (u, d, t) {
  return stage(Z.graph(110, 170, 470, 420, 10, [{ fn: potC, col: ORANGE, k: at(u, 0, 1.6) }, { fn: trayC, col: BLUE, k: at(u, .6, 1.2) }], { step: 2, xlab: "ساعات" }) +
    G("", T("الحلّة", 470, 330, 26, ORANGE), at(u, 1.2, .3)) + G("", T("الصينية", 230, 560, 26, BLUE), at(u, 1.6, .3)));
});
// 19 · many think food must cool fully before the fridge… no, don't wait more than an hour
shot(19, still(320, 393, 1), function (u, d, t) {   // waiting on the counter for it to cool right down: the clock runs, the thermometer creeps
  var Tn = 60 - 30 * at(u, 0, d + 3); return stage(kitchen() + Z.tray(340, 548, 380, { T: trayT(Tn), steam: .4 }) + Z.thermo(80, 230, 270, Tn, { band: 1, read: true }) + Z.clock(520, 150, 70, 1 + u * 1.2, { arc: Math.min(.99, u / 6) }) + G("", T("…", 520, 270, 50, INK, 800), at(u, .5, .3)));
});
shot([19, 3], still(320, 393, 1), function (u, d, t) { return stage(kitchen() + Z.tray(340, 548, 380, { T: trayT(30), steam: .4 }) + Z.thermo(80, 230, 270, 30, { band: 1, read: true }) + Z.clock(520, 150, 70, 4, { arc: .99 }) + cross(520, 150, 1.4, at(u, 0, .4))); });
shot([19, 4], still(320, 393, 1), function (u, d, t) { return stage(kitchen({ wy: 700 }) + Z.fridge(230, 740, 1.2, { item: at(u, .1, .8), ring: u > .9, cold: 1 }) + Z.clock(560, 90, 52, 1, { arc: .999, arcCol: BLUE }) + G("", T("ساعة", 470, 100, 28, BLUE), at(u, .3, .3))); });
// 20 · the recap: cool it fast… the fridge… eat it within a day… reheat once till it steams
function rbox(i, k, inner) { var x = i % 2 ? 470 : 170, y = i < 2 ? 220 : 540; return G("", '<g transform="translate(' + x + ' ' + y + ')"><rect x="-120" y="-120" width="240" height="240" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="1.8"/>' + inner + '</g>' + callout(String(i + 1), x - 104, y - 104, 1, 16), k); }
function recap(u, t, n) {
  var b = [Z.tray(0, 50, 190, { steam: 1, out: 1 }), Z.fridge(-34, 100, .42, { item: 1 }), '<rect x="-60" y="-56" width="120" height="110" rx="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-60" y="-56" width="120" height="28" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>' + T("يوم", 0, 34, 34, INK) + T("1", 0, -34, 18, "#fbf8f1"), G("translate(0 70) scale(.62)", Z.microwave(0, 0, 1, { on: true, steam: 1, time: "2:00" }))];
  var s = ""; for (var i = 0; i < 4; i++) if (i < n) s += rbox(i, i === n - 1 ? at(u, 0, .35) : 1, b[i]); return stage(s);
}
shot([20, 1], still(320, 393, 1), function (u, d, t) { return recap(u, t, 1); });
shot([20, 2], still(320, 393, 1), function (u, d, t) { return recap(u, t, 2); });
shot([20, 3], still(320, 393, 1), function (u, d, t) { return recap(u, t, 3); });
shot([20, 4], still(320, 393, 1), function (u, d, t) { return recap(u, t, 4); });
shot([20, 5], fly(MID, [470, 540, 1.8], 1.8), function (u, d, t) { return recap(9, t, 4); });
// 21 · the oddest: this poisoning has a name in medical books: «fried rice syndrome»
function book(k) { return G("", '<path d="M-150 -90 Q-75 -110 0 -86 Q75 -110 150 -90 V100 Q75 80 0 104 Q-75 80 -150 100 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/><path d="M0 -86 V104" stroke="' + INK + '" stroke-width="2"/>' +
  [0, 1, 2, 3, 4].map(function (i) { return '<path d="M-130 ' + (-56 + i * 26) + ' H-24 M24 ' + (-56 + i * 26) + ' H130" stroke="#c6c6c0" stroke-width="5"/>'; }).join(""), k); }
shot(21, still(320, 393, 1), function (u, d, t) { return stage(G("translate(320 430) rotate(" + f(1.5 * Math.sin(t * 1.4)) + ")", book(at(u, .3, .4))) + G("", T("؟!", 320, 200, 90, ORANGE, 800), at(u, 0, .3))); });
shot([21, 3], fly(MID, [320, 380, 1.3], 1.8), function (u, d, t) { return stage(G("translate(320 430)", book(1)) + tag("متلازمة الرز المقلي", 320, 230, at(u, 0, .3), 30, ORANGE) + G("translate(320 430) scale(.55)", Z.wok(0, 0, 1)) + Z.steamUp(320, 410, 160, 8, 1, 180, 14)); });
// 22 · restaurants boiled the rice in the morning, left it out all day, and fried it for customers at night
function sky(k) { return Z.sunIcon(130, 110, 32) + G("", '<path d="M190 110 H450" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="10 8"/>', k) + G("", Z.moonIcon(510, 110, 32), k); }
shot([22, 1], still(320, 393, 1), function (u, d, t) { return stage(kitchen({ hob: true }) + Z.sunIcon(130, 110, 32) + Z.flame(320, 556, 240, 1.3) + Z.pot(320, 528, { w: 300, h: 210, lid: 0, lvl: .55, T: function () { return 100; }, steam: 1, boil: 1 })); });
shot([22, 2], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, d); return stage(kitchen() + sky(k) + Z.pot(320, 552, { w: 300, h: 210, lid: 0, lvl: .55, T: potT(70 - 40 * k, 50 - 25 * k), steam: 1 - k }) + G("", bugsIn(Math.floor(30 * k), t), 1)); });
shot([22, 3], still(320, 393, 1), function (u, d, t) { return stage(kitchen({ hob: true }) + sky(1) + Z.flame(320, 556, 260, 1.4) + Z.wok(300, 500, 1.1) + Z.steamUp(300, 470, 220, 7, 1, 150, 14)); });
// 23 · it's not the microwave… it's the pot
shot(23, still(320, 393, 1), function (u, d, t) { return stage(kitchen() + Z.microwave(170, 540, .75, { on: true, steam: 1 }) + Z.steamUp(150, 420, 100, 5, 1, 120, 12) + Z.pot(470, 552, { w: 220, h: 160, cut: false, lid: 1 })); });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return stage(kitchen() + Z.microwave(170, 540, .75, { on: true, steam: 1 }) + Z.steamUp(150, 420, 100, 5, 1, 120, 12) + Z.pot(470, 552, { w: 220, h: 160, cut: false, lid: 1 }) + check(170, 330, 1.3, at(u, .1, .4), OLIVE)); });
shot([23, 2], fly(MID, [430, 440, 1.3], 1.8), function (u, d, t) { return stage(kitchen() + Z.microwave(170, 540, .75, { on: true, steam: 1 }) + Z.steamUp(150, 420, 100, 5, 1, 120, 12) + Z.pot(470, 552, { w: 220, h: 160, cut: false, lid: 1 }) + check(170, 330, 1.3, 1, OLIVE) + cross(470, 300, 1.5, at(u, .1, .4)) + G("", '<circle cx="470" cy="470" r="' + f(150 + 4 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>', at(u, .3, .3))); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
function hookMan(t, face, o) {
  var hx = 304, hy = 640, hs = 2.1, br = (Math.sin(t * 1.7) + 1) / 2;
  var man = PERSON.front({ x: hx, y: hy, s: hs, legs: "stand", outfit: "home", breath: br, lean: 2.2 * Math.sin(t * 1.3), head: { tilt: 4 * Math.sin(t * .9), turn: .15 * Math.sin(t * .7) }, face: Object.assign({ eyes: Math.sin(t * 2.3) > .97 ? .05 : 1 }, face),
    arms: [{ to: [hx - 30 * hs, hy - 50 * hs], hand: "relaxed", bend: 1, front: true }, { to: [hx + 30 * hs, hy - 50 * hs], hand: "relaxed", bend: -1, front: true }] });
  return Z.wall(600) + man.svg + '<path d="M' + (hx + 20) + ' ' + (hy - 140) + ' L' + (hx + 66) + ' ' + (hy - 200) + '" stroke="#a8a399" stroke-width="7" stroke-linecap="round"/>' + Z.plate(hx, hy - 110, 1.0, {}) + Z.steamUp(hx - 70, hy - 150, 90, 7, 1, 110, 18) + Z.counter(600, null);
}
SCENE.intro = function (svg, t, li) {
  window.__t = t;   // the drawings' own life (steam, flames) runs on the page time
  // line 0: he is about to eat yesterday's rice — ✗. line 1: the warning (poisoning). line 2: the microwave is crossed out
  var s = D(), l0 = LN[0], u0 = t - l0.start;
  if (li === 0) s += hookMan(t, { mouth: u0 < 1.2 ? "smile" : "o", eyes: u0 < 1.2 ? 1 : 1.2, brows: u0 < 1.2 ? "neutral" : "raised" }) + chip("بايت من امبارح", 150, 120, ORANGE, ease((u0 - .9) / .3)) + cross(500, 130, 1.4 * (1 + .1 * Math.sin(t * 5)), ease((u0 - 1.6) / .4));
  if (li === 1) { var u1 = t - LN[1].start; s += hookMan(t, { mouth: "frown", brows: "worried" }) + Z.warn(500, 130 + 6 * Math.sin(t * 4), .9 * pop(u1 / .4) * (1 + .1 * Math.sin(t * 5))) + chip("تسمم", 150, 120, ORANGE, ease(u1 / .3)); }
  if (li === 2) { var u2 = t - LN[2].start; s += Z.wall(600) + Z.counter(600, null) + Z.microwave(304, 590, 1.1, { on: true, steam: 1, time: "1:00" }) + Z.steamUp(304, 360, 240, 9, 1, 230, 26) + cross(304, 380, 1.8 * (1 + .1 * Math.sin(t * 5)), ease((u2 - 1.2) / .4)); }
  return s;
};
SCENE.bumper = function (u, t) { window.__t = t; return D() + '<rect x="0" y="150" width="180" height="60" fill="#d9d2c2"/>' + Z.flame(90, 152, 90, 1) + Z.pot(90, 140, { w: 110, h: 76, lid: 0, lvl: .6, T: function () { return 100; }, boil: 1, steam: .9 }); };
SCENE.outro = function (svg, u, t) {
  window.__t = t; return D() + G("translate(20 0) scale(.5)", Z.pot(240, 520, { w: 300, h: 210, lid: 1, T: potT(50, 30), trap: 1 })) + G("translate(250 140) scale(.42)", Z.thermo(0, 0, 260, 40, { band: 1 })) +
    G("translate(300 0) scale(.5)", Z.tray(200, 520, 300, { steam: 1, out: 1 })) + G("translate(470 4) scale(.4)", Z.fridge(140, 620, 1, { item: 1 })) +
    callout("1", 140, 130, ease(u / .3)) + callout("2", 300, 100, ease(u / .3 - .5)) + callout("3", 70, 70, ease(u / .3 - 1)) + callout("4", 520, 60, ease(u / .3 - 1.5));
};
