window.CHUNKS = [[0.0, 0.5111], [0.0, 0.5862], [0.0, 0.1447, 0.3289, 0.4737, 0.6842, 0.8289], [0.0, 0.4194], [0.0, 0.1494, 0.2989, 0.4483, 0.7241, 0.8161], [0.0, 0.5429], [0.0, 0.2034, 0.3898, 0.6441, 0.7627], [0.0, 0.22, 0.56, 0.72], [0.0, 0.3654, 0.7115], [0.0, 0.3235], [0.0, 0.2623, 0.5574, 0.8689], [0.0, 0.5135], [0.0, 0.5], [0.0], [0.0, 0.1972, 0.5775, 0.7887], [0.0], [0.0, 0.1974, 0.3553, 0.4868, 0.6447, 0.8158], [0.0, 0.4286], [0.0, 0.2113, 0.3944, 0.662, 0.8451], [0.0, 0.3036, 0.5357, 0.7679], [0.0, 0.2222, 0.4762, 0.746], [0.0, 0.2532, 0.4304, 0.5823, 0.8228], [0.0, 0.2708], [0.0, 0.2692, 0.359, 0.6154, 0.8205], [0.0, 0.3333, 0.6863], [0.0, 0.3148, 0.6667, 0.9444], [0.0, 0.1408, 0.3239, 0.5211, 0.662, 0.7887], [0.0, 0.1899, 0.3671, 0.6203, 0.7975], [0.0, 0.2597, 0.5195, 0.6753, 0.8312], [0.0], [0.0, 0.6304]];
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

// ── «الدورة الشهرية» — shots. Drawings in draw.js (MC.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing while parts change, then flies (~1.8 s) in onto the
// part being talked about and later back out. Life comes from the drawing: the lining sheds, hormone dots run, the sac breathes.
var UX = 320, UY = 452, US = 1.05;                              // the uterus scene
var U = [320, 430, 1], UC = [320, 480, 1.75], UO = [520, 455, 2.1], UT = [470, 360, 1.7];
var OV = [320, 420, 1], OW = [410, 390, 1.55];                   // the ovary close-up
var WOMAN = { base: "womanCasual" }, DOC = { base: "doctor", hair: "long", fem: true, colors: { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" } };
function ut(o) { return MC.uterus(UX, UY, US, o); }
function ov(o) { return MC.ovary(320, 420, o); }
function blink(t, k) { return Math.sin(t * 2.3 + (k || 0)) > .97 ? .08 : 1; }
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 14 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-20" width="' + w + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 9, 21, "#fbf8f1", 800)); }
function chunkAt(li, t) { var c = window.CHUNKS[li], l = LN[li], i = 0; for (var j = 0; j < c.length; j++) if (t >= l.start + (l.end - l.start) * c[j]) i = j; return i; }
function face(x, y, sz, fc, k, outfit) {   // a woman's face in a framed box
  return iconBox(x, y, sz, '<clipPath id="fc' + (++CLIPN) + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#fc' + CLIPN + ')">' +
    PERSON.head([0, sz * .1 + 2 * Math.sin(window.__t * 1.6)], sz / 80, 3 * Math.sin(window.__t * 1.1), { face: Object.assign({ eyes: blink(window.__t) }, fc), _of: { hair: "long", fem: true } },
      Object.assign({}, PERSON.colors, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" })) + '</g>', k);
}
function woman(x, y, s, o) { return PERSON.front(Object.assign({ x: x, y: y, s: s, outfit: WOMAN, breath: .5 + .5 * Math.sin(window.__t * 1.7) }, o)).svg; }
function bigStrip(o) { return MC.strip(60, 360, 520, 70, o); }
function phaseLabels(st, k, only) { var s = "", names = ["الدورة", "الكيس بيكبر", "التبويض", "الغدة"], cols = MC.C.PH, n = 28 + (st || 0);
  for (var p = 0; p < 4; p++) { if (only != null && only !== p) continue; var r = MC.phaseX(60, 520, n, p, st), cx = (r[0] + r[1]) / 2; s += callout(String(p + 1), cx, 330, at(k, p * .25, .3), 16) + (p !== 2 ? G("", T(names[p], cx, 470, 18, cols[p], 800), at(k, p * .25 + .1, .3)) : G("", T(names[p], cx, 300, 18, cols[p], 800), at(k, p * .25 + .1, .3))); }
  return s; }

// ── HUD: the 28-day strip at the top, the phase being talked about lit ──
function phaseOf(t) { var l = 0; while (l < LN.length - 1 && LN[l + 1].start <= t) l++; return l <= 6 ? 0 : l <= 15 ? 1 : l <= 18 ? 2 : 3; }
function stripHud(u, t) { var p = phaseOf(t); return '<rect x="34" y="16" width="572" height="54" rx="8" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="1.6" opacity=".95"/>' + MC.strip(48, 26, 544, 34, { on: p }) +
  G("", T(["الدورة", "الكيس بيكبر", "التبويض", "الغدة"][p], 320, 96, 17, MC.C.PH[p], 800), 1); }
hud(5, 14, stripHud);
hud(15, 22, stripHud);

// 4 · it isn't just the bleeding days: a journey in four phases — the 28-day strip builds, then the four parts are numbered
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + bigStrip({ k: at(u, .2, 2.5), on: 0 }) + T("28 يوم", 320, 560, 30, INK, 800); });
shot([4, 4], fly([320, 400, 1.35], [320, 393, 1], 1.8), function (u, d, t) { return paper() + bigStrip({ on: -1 }) + phaseLabels(0, u) + measure(60, 520, 580, 520, at(u, 0, .6), "28 يوم"); });
// 5 · the first phase? the period itself — the uterus, lining thick from last month
shot(5, fly([320, 430, 1.2], U, 1.8), function (u, d, t) { return paper() + appear(at(u, 0, .6), ut({ lin: 1 })) + G("", T("؟", 540, 250, 110, ORANGE, 800), at(u, .2, .3) * (1 - at(u, 1.2, .3))) + label(UX + 30, UY - 20, 520, 220, "بطانة الرحم", OLIVE, at(u, 1.1, .5), 16); });
// 6 · the lining that was built last month comes away and flows out, 3 to 7 days
shot(6, fly(U, UC, 1.8), function (u, d, t) { return paper() + ut({ lin: 1 - .75 * at(u, .4, d + 2), shed: at(u, .3, .5) }); });
shot([6, 3], still(UC[0], UC[1], UC[2]), function (u, d, t) { return paper() + ut({ lin: .25, shed: 1 }) + chip("3–7 أيام", 470, 330, MC.C.PH[0], at(u, .5, .3)); });
// 7 · then the brain sends the ovary a message: wake the eggs
shot(7, fly(UC, U, 1.8), function (u, d, t) { return paper() + ut({ lin: .2, shed: 1 - at(u, 0, 1) }); });
shot([7, 1], still(320, 393, 1), function (u, d, t) {
  var k = at(u, 0, .5), sig = at(u, .8, 1.4);
  var s = paper() + G("", woman(170, 760, 1.32, { face: { eyes: blink(t), look: [.6, -.2], mouth: "neutral" }, head: { turn: .2 } }), k);
  s += inset(470, 200, 120, '<rect x="-200" y="-200" width="400" height="400" fill="#f4ead6"/>' + MC.brain(0, -10, 100, sig > 0), at(u, .3, .3)) + label(454, 258, 560, 360, "الغدة النخامية", ORANGE, at(u, .9, .5), 14);
  s += inset(470, 600, 110, '<rect x="-200" y="-200" width="400" height="400" fill="#f4ead6"/>' + MC.uterus(-40, -10, .5, { lin: .2, hl: "ovary" }), at(u, .5, .3));
  if (sig > 0) for (var i = 0; i < 5; i++) { var w = (t * .7 + i / 5) % 1; s += circ(454 + Math.sin(w * 6) * 18, 270 + w * 260, 6, ORANGE, 1.2, ' opacity="' + f(sig * Math.min(1, (1 - w) * 4, w * 6)) + '"'); }
  return s;
});
function circ(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + sw + '"' + (ex || "") + '/>'; }
shot([7, 3], still(320, 393, 1), function (u, d, t) {
  var s = paper() + woman(170, 760, 1.32, { face: { eyes: blink(t), look: [.6, .3], mouth: "smile" }, head: { turn: .2 } });
  s += inset(470, 200, 120, '<rect x="-200" y="-200" width="400" height="400" fill="#f4ead6"/>' + MC.brain(0, -10, 100, true), 1) + inset(470, 600, 110, '<rect x="-200" y="-200" width="400" height="400" fill="#f4ead6"/>' + MC.uterus(-40, -10, .5, { lin: .2, hl: "ovary", rov: { dom: .3 } }), 1);
  for (var i = 0; i < 5; i++) { var w = (t * .7 + i / 5) % 1; s += circ(454 + Math.sin(w * 6) * 18, 270 + w * 260, 6, ORANGE, 1.2, ' opacity="' + f(Math.min(1, (1 - w) * 4, w * 6)) + '"'); }
  return s + tag("صحّي البويضات!", 470, 410, at(u, .2, .3), 18, ORANGE);
});
// 8 · small sacs wake, each with an egg, and grow together — the ovary cut open
shot(8, still(OV[0], OV[1], OV[2]), function (u, d, t) { return paper() + ov({ grow: at(u, .2, d + 1.5) }) + label(170, 380, 120, 180, "أكياس صغيرة", OLIVE, at(u, .3, .5), 16); }, { tr: "in" });
shot([8, 1], still(OV[0], OV[1], OV[2]), function (u, d, t) { return paper() + ov({ grow: .5 + .3 * at(u, 0, d) }) + label(160, 380, 120, 180, "أكياس صغيرة", OLIVE, 1, 16) + label(430, 395, 520, 640, "بويضة", ORANGE, at(u, .2, .5), 16); });
shot([8, 2], fly(OV, [260, 420, 1.3], 1.3), function (u, d, t) { return paper() + ov({ grow: .8 + .2 * at(u, 0, d) }) + label(160, 380, 120, 180, "أكياس صغيرة", OLIVE, 1, 16); });
// 9 · in the end only one sac wins
shot(9, fly([260, 420, 1.3], OW, 1.8), function (u, d, t) { return paper() + ov({ grow: 1, win: at(u, .2, d) }); });
shot([9, 1], still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1 }) + tag("واحد بس", 410, 260, at(u, .1, .3), 20, ORANGE); });
// 10 · that sac makes estrogen, which builds the lining again
shot(10, fly(OW, OV, 1.8), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, dots: { k: at(u, .4, .6) } }) + label(470, 300, 540, 170, "الإستروجين", ORANGE, at(u, 1.2, .5), 16); });
shot([10, 2], still(U[0], U[1], U[2]), function (u, d, t) { return paper() + ut({ lin: .2 + .8 * at(u, .3, d + .5), rov: { dom: 1 }, dots: { k: 1 } }) + label(UX + 130, UY - 10, 520, 240, "الإستروجين", ORANGE, 1, 16); });
shot([10, 3], fly(U, UC, 1.8), function (u, d, t) { return paper() + ut({ lin: 1, rov: { dom: 1 }, dots: { k: 1 - at(u, 0, 1) } }); });
// 11 · like making the bed before the guest arrives
shot(11, still(320, 393, 1), function (u, d, t) {
  var k = at(u, .2, d - .3);
  return paper() + MC.bed(320, 380, k, t) + G("", T("البطانة = السرير", 320, 220, 30, OLIVE, 800), at(u, .1, .3)) + iconBox(510, 610, 140, MC.egg(0, -6, 26) + T("الضيف", 0, 56, 16, INK, 800), at(u, .9, .3)) +
    arrow(430, 610, 300, 500, ORANGE, 4, at(u, 1.2, .5));
});
// 12 · this is phase two… and it's the one that can stretch — the strip, phase 2 breathing longer
shot(12, still(320, 393, 1), function (u, d, t) { var st = 2.5 + 2.5 * Math.sin(t * 2.2); return paper() + MC.strip(60, 360, 520, 70, { on: 1, st: at(u, .8, .4) * st }) + phaseLabels(at(u, .8, .4) * st, 9, 1) + G("", T("↔", MC.phaseX(60, 520, 28, 1)[0] + 90, 300, 54, ORANGE, 800), at(u, 1.2, .3)); });
// 13 · so when does the egg come out? — the winner sac, big, bulging
shot(13, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1.05 + .05 * Math.sin(t * 3) }) + G("", T("؟", 520, 300, 110, ORANGE, 800), at(u, .2, .3)); });
// 14 · THE BIO LINE (the user's rule): the explanation blurs, a phone slides up, a hand taps the link in the bio for real,
//      then the phone and hand leave and the blur lifts; 15 «نرجع للبويضة…» carries on from the same frame, sharp
shot(14, still(OW[0], OW[1], OW[2]), function (u, d, t) {
  var b = Math.min(at(u, 0, .45), 1 - at(u, d - .75, .55)), id = "bb" + (++CLIPN);
  var s = '<filter id="' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="' + f(9 * b) + '"/></filter>';
  s += '<g filter="url(#' + id + ')" opacity="' + f(1 - .35 * b) + '">' + paper() + ov({ grow: 1, win: 1.05 + .05 * Math.sin(t * 3) }) + T("؟", 520, 300, 110, ORANGE, 800) + '</g>';
  // drawn in the camera's frame: undo the zoom so the phone sits in panel units
  var inv = 'translate(' + f(OW[0]) + ' ' + f(OW[1]) + ') scale(' + f(1 / OW[2]) + ') translate(-320 -393)';
  var py = 400 + 720 * (1 - at(u, .15, .5)) + 760 * at(u, d - 1.25, .5);
  var tap = u - 1.25, press = tap > 0 && tap < .5 ? Math.sin(tap / .5 * Math.PI) : 0, rip = tap > .1 && tap < .9 ? (tap - .1) / .8 : 0;
  var hin = at(u, .55, .55) * (1 - at(u, d - 1.35, .45)), hx = 60 * (1 - hin), hy = 260 * (1 - hin);
  var inner = MC.phone(320, py, 1.4, { press: tap > .15 ? 1 : 0, ripple: rip, rx: 40 }) + (hin > 0 ? G('translate(' + f(hx) + ' ' + f(hy) + ')', MC.tapHand(380, py + 88 + 4 * press, 2.3, press)) : "");
  inner += chip("اللينك في البايو ↑", 320, 70, "#e9b949", at(u, .4, .3) * (1 - at(u, d - .6, .3))).replace(/fill="#fbf8f1">/, 'fill="' + INK + '">');
  return s + G(inv, inner);
});
// 15 · back to the egg…
shot(15, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1.05 + .05 * Math.sin(t * 3) }) + T("؟", 520, 300, 110, ORANGE, 800); }, { tr: "fade" });
// 16 · when estrogen peaks, the brain sends a surge… the sac bursts and the egg comes out
shot(16, fly([320, 393, 1], [250, 330, 1.5], 1.8), function (u, d, t) { return paper() + MC.graph(70, 220, 500, 320, { e: at(u, .1, 1.4) * .5 }) + T("الإستروجين", 200, 190, 20, ORANGE, 800) + tag("القمة", 254, 230, at(u, 1.3, .3), 18, ORANGE); });
shot([16, 2], fly([250, 330, 1.5], [320, 393, 1], 1.4), function (u, d, t) { return paper() + MC.graph(70, 220, 500, 320, { e: .5, lh: .45 * at(u, .1, .6) + .02 }) + T("الإستروجين", 200, 190, 20, ORANGE, 800) + tag("القمة", 254, 230, 1, 18, ORANGE) + G("", T("دفعة هرمون", 420, 230, 20, OLIVE, 800), at(u, .4, .3)); });
shot([16, 4], still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: at(u, .1, 1.2) }) + G("", T("!", 600, 230, 120, ORANGE, 800), at(u, .2, .2)); });
shot([16, 5], fly(OW, OV, 1.8), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1 }) + label(520, 300, 560, 470, "البويضة", ORANGE, at(u, .3, .5), 16); });
// 17 · that's ovulation, phase three — the egg is caught by the tube
shot(17, fly(U, UT, 1.8), function (u, d, t) { return paper() + ut({ lin: 1, rov: { burst: true, cl: .4 }, egg: .15 + .5 * at(u, .2, d + 2) }); }, { tr: "fade" });
shot([17, 1], still(UT[0], UT[1], UT[2]), function (u, d, t) { return paper() + ut({ lin: 1, rov: { burst: true, cl: .5 }, egg: .4 + .25 * at(u, 0, d + 1) }) + tag("التبويض", 470, 250, at(u, .1, .3), 22, ORANGE); });
// 18 · the egg lives one day, but sperm can wait for it up to 5 days
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + MC.egg(180, 330, 60) + iconBox(180, 560, 150, T("24", 0, 6, 54, ORANGE, 800) + T("ساعة", 0, 46, 18, INK, 800), at(u, .6, .3)); });
shot([18, 2], still(320, 393, 1), function (u, d, t) {
  var s = paper() + MC.egg(180, 330, 60) + iconBox(180, 560, 150, T("24", 0, 6, 54, ORANGE, 800) + T("ساعة", 0, 46, 18, INK, 800), 1);
  for (var i = 0; i < 3; i++) s += MC.sperm(470 + 30 * Math.sin(t * .8 + i * 2), 260 + i * 70, 1.3, 180 + 10 * Math.sin(t + i), t + i);
  var k = at(u, .4, d * .8); s += iconBox(470, 560, 150, '', at(u, .3, .3));
  if (u > .3) for (var c = 0; c < 5; c++) s += '<rect x="' + f(470 - 62 + c * 25) + '" y="530" width="20" height="26" rx="3" fill="' + (k * 5 > c ? BLUE : "#e3d9c4") + '" stroke="' + INK + '" stroke-width="1.4"/>';
  return s + G("", T("5 أيام", 470, 606, 22, BLUE, 800), at(u, .4, .3));
});
// 19 · the empty sac? it turns into a gland that makes progesterone
shot(19, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1, cl: at(u, .2, d + 1) }); }, { tr: "fade" });
shot([19, 1], still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1, cl: .6 + .4 * at(u, 0, d) }) + label(400, 400, 520, 560, "غدة صفرا", "#a9821f", at(u, .2, .5), 16); });
shot([19, 3], fly(OW, OV, 1.8), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1, cl: 1, dots: { k: at(u, 0, .5), col: BLUE } }) + label(470, 300, 540, 170, "البروجستيرون", BLUE, at(u, .5, .5), 16); });
// 20 · progesterone holds the lining, and raises your temperature 0.2–0.5 °C
shot(20, still(U[0], U[1], U[2]), function (u, d, t) { return paper() + ut({ lin: 1, blue: at(u, .3, 1), rov: { burst: true, cl: 1 }, dots: { k: 1, col: BLUE } }); });
shot([20, 2], still(U[0], U[1], U[2]), function (u, d, t) { return paper() + ut({ lin: 1, blue: 1, rov: { burst: true, cl: 1 }, dots: { k: 1, col: BLUE } }) + iconBox(520, 210, 170, MC.thermo(-40, 34, .5 + .2 * at(u, .3, 1), .75) + T("+¼–½", 28, -6, 24, ORANGE, 800) + T("درجة", 28, 22, 16, INK, 800), at(u, .1, .3)); });
// 21 · phase four… no pregnancy: the gland dies after about two weeks, and the lining comes down
shot(21, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1, cl: 1 }) + chip("الغدة", 410, 250, BLUE, at(u, .2, .3)); });
shot([21, 1], still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1, cl: 1, dead: at(u, .3, d + 1.6) }) + chip("مفيش حمل", 410, 250, INK, at(u, .1, .3)); });
shot([21, 3], still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1, cl: 1, dead: 1 }) + chip("≈ أسبوعين", 410, 250, BLUE, at(u, .1, .3)); });
shot([21, 4], still(UC[0], UC[1], UC[2]), function (u, d, t) { return paper() + ut({ lin: 1 - .6 * at(u, .3, d), shed: at(u, .2, .4), rov: { burst: true, cl: 1, dead: true } }); });
// 22 · so the last phase is about the same length every time — locked
shot(22, fly([320, 393, 1], [470, 480, 1.45], 2.2), function (u, d, t) {
  var r = MC.phaseX(60, 520, 28, 3); return paper() + bigStrip({ on: 3 }) + phaseLabels(0, 9, 3) + measure(r[0], 520, r[1], 520, at(u, .3, .7), "") + G("", T("12–14 يوم تقريبًا", (r[0] + r[1]) / 2, 680, 24, BLUE, 800), at(u, .8, .3)) +
    G('translate(' + f((r[0] + r[1]) / 2) + ' 600)', '<rect x="-22" y="-6" width="44" height="36" rx="5" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/><path d="M-13 -6 V-18 A13 13 0 0 1 13 -18 V-6" fill="none" stroke="' + INK + '" stroke-width="4"/>', at(u, 1, .3));
});
// 23 · but phase two stretches: stress, travel, little sleep… the egg is late, and the period with it
shot(23, still(320, 393, 1), function (u, d, t) { var st = 7 * at(u, .3, d); return paper() + MC.strip(60, 360, 520, 70, { on: 1, st: st }) + phaseLabels(st, 9, 1) + G("", T("بتمطّ", 230, 560, 30, ORANGE, 800), at(u, .5, .3)) + arrow(140, 600, 330, 600, ORANGE, 4, at(u, .6, .5)); });
shot([23, 2], still(320, 393, 1), function (u, d, t) {
  var s = paper() + MC.strip(60, 360, 520, 70, { on: 1, st: 7 }) + phaseLabels(7, 9, 1);
  s += face(140, 610, 130, { brows: "worried", mouth: "frown", look: [0, .2] }, at(u, 0, .3)) + iconBox(320, 610, 130, MC.suitcase(0, 4, 1.1), at(u, .35, .3)) + iconBox(500, 610, 130, MC.moonZ(-10, 10, 1, t), at(u, .7, .3));
  return s;
});
shot([23, 3], still(320, 393, 1), function (u, d, t) {
  var s = paper() + MC.strip(60, 360, 520, 70, { on: -1, st: 7 }), r = MC.phaseX(60, 520, 35, 2, 7);
  s += G("", MC.egg(r[0], 250, 22), at(u, 0, .3)) + chip("اتأخرت", r[0], 180, ORANGE, at(u, .4, .3)) + arrow(r[0] - 160, 520, r[0] + 120, 520, ORANGE, 4, at(u, .8, .6));
  return s + G("", T("والدورة معاها", 320, 600, 26, MC.C.PH[0], 800), at(u, 1.4, .3));
});
// 24 · if the delay grows: a pregnancy test, or a doctor
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + MC.testStick(190, 400, 1.3, 0) + G("", T("؟", 330, 360, 90, BLUE, 800), at(u, .9, .3)) + G("", T("اختبار حمل", 190, 640, 24, BLUE, 800), at(u, .4, .3)); });
shot([24, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + MC.testStick(150, 400, 1.1, 0) + PERSON.front({ x: 440, y: 790, s: 1.25, outfit: DOC, breath: .5 + .5 * Math.sin(t * 1.7), face: { eyes: blink(t), mouth: "smile", look: [-.4, 0] }, arms: [{ rel: [-20, 120], hand: "relaxed" }, { rel: [24, 120], hand: "relaxed" }] }).svg;
});
// 25 · many women think a normal cycle is exactly 28 days. No.
shot(25, fly([320, 393, 1], [200, 520, 1.5], 2.0), function (u, d, t) { return paper() + MC.calendar(70, 150, 500, { mark: { 1: "fill", 2: "fill", 3: "fill", 29: at(u, .5, .1) > 0 ? "ring" : null } }) + bigNum("28", "يوم", 320, 660, at(u, .8, .4), ORANGE, 70); });
shot([25, 3], fly([200, 520, 1.5], [320, 393, 1], 1.4), function (u, d, t) { return paper() + MC.calendar(70, 150, 500, { mark: { 1: "fill", 2: "fill", 3: "fill", 29: "ring" } }) + bigNum("28", "يوم", 320, 660, 1, ORANGE, 70) + cross(320, 620, 1.3, at(u, 0, .4)); });
// 26 · a study of 600,000 cycles: only 13% were 28 days; normal is 24 to 38
function hist(k, hl, range) {
  var s = line2(60, 600, 600, 600), xs = function (dd) { return 70 + (dd - 20) / 26 * 520; };
  if (range) s += '<rect x="' + f(xs(23.5)) + '" y="200" width="' + f(xs(38.5) - xs(23.5)) + '" height="400" fill="' + OLIVE + '" opacity="' + f((.15 + .06 * Math.sin(window.__t * 2.6)) * range) + '"/>';
  for (var dd = 21; dd <= 45; dd++) { var v = Math.exp(-Math.pow((dd - 29) / 3.4, 2)) * (dd < 29 ? 1 : 1) + .04, h = 340 * v * ease(clamp(k * 1.4 - (dd - 21) / 40));
    s += '<rect x="' + f(xs(dd) - 8) + '" y="' + f(600 - h) + '" width="16" height="' + f(h) + '" fill="' + (dd === 28 && hl ? ORANGE : "#cbbfa6") + '"' + (dd === 28 && hl ? ' opacity="' + f(.75 + .25 * Math.sin(window.__t * 3.4)) + '"' : '') + ' stroke="' + INK + '" stroke-width="1.2"/>'; }
  for (var q = 21; q <= 45; q += 4) s += T(String(q), xs(q), 628, 15, INK, 700);
  return s;
}
function tracer(t, x, y, w, h) { var dd = 1 + ((t * 4) % 27), E = .12 + .78 * Math.exp(-Math.pow((dd - 13) / 3.2, 2)) + .3 * Math.exp(-Math.pow((dd - 21) / 3.5, 2)); return '<circle cx="' + f(x + (dd - 1) / 27 * w) + '" cy="' + f(y + h - E * h) + '" r="7" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
function line2(x1, y1, x2, y2) { return '<path d="M' + x1 + ' ' + y1 + ' H' + x2 + '" stroke="' + INK + '" stroke-width="2.4"/>'; }
shot(26, still(320, 393, 1), function (u, d, t) { return paper() + hist(at(u, .2, 1.6), false) + numBox(count(600000, at(u, .3, 1.5)), 320, 150, at(u, 0, .3), 34) + T("دورة", 320, 210, 20, INK, 800); });
shot([26, 2], fly([320, 393, 1], [230, 420, 1.6], 1.8), function (u, d, t) { return paper() + hist(1, true) + label(70 + 8 / 26 * 520, 340, 170, 190, "13% بس", ORANGE, at(u, .1, .5), 20); });
shot([26, 4], fly([230, 420, 1.6], [320, 430, 1], 1.8), function (u, d, t) { return paper() + hist(1, true, at(u, .1, .6)) + label(70 + 8 / 26 * 520, 340, 170, 190, "13% بس", ORANGE, 1, 20) + measure(70 + 3.5 / 26 * 520, 680, 70 + 18.5 / 26 * 520, 680, at(u, .3, .8), "") + G("", T("الطبيعي: 24–38 يوم", 330, 730, 24, OLIVE, 800), at(u, .8, .3)); });
// 27 · bottom line: the lining comes down, the egg grows and leaves, the body waits… no pregnancy? again
shot(27, still(U[0], U[1], U[2]), function (u, d, t) { return paper() + ut({ lin: .3, shed: 1 }) + callout("1", UX, UY + 20, at(u, .1, .3), 18); });
shot([27, 2], fly(U, [470, 420, 1.5], 1.3), function (u, d, t) { return paper() + ut({ lin: .7, rov: { dom: 1 }, egg: at(u, .5, 1) * .5 }) + callout("1", UX, UY + 20, 1, 18) + callout("2", UX + 214 * US, UY - 30, at(u, 0, .3), 18) + callout("3", UX + 230 * US, UY - 120 * US, at(u, .6, .3), 18); });
shot([27, 3], fly([470, 420, 1.5], U, 1.8), function (u, d, t) { return paper() + ut({ lin: 1, blue: 1, rov: { burst: true, cl: 1 }, dots: { k: 1, col: BLUE } }) + callout("1", UX, UY + 20, 1, 18) + callout("2", UX + 214 * US, UY - 30, 1, 18) + callout("3", UX + 230 * US, UY - 120 * US, 1, 18) + callout("4", UX + 150 * US, UY + 70, at(u, 0, .3), 18); });
shot([27, 4], still(U[0], U[1], U[2]), function (u, d, t) {
  var a = t * 1.5, r = 90, cx = 520, cy = 640, s = paper() + ut({ lin: 1 - .5 * at(u, 0, d), shed: at(u, 0, .4) });
  return s + G("", '<path d="M' + f(cx + r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 1 1 ' + f(cx + r * Math.cos(1.2)) + ' ' + f(cy - r * Math.sin(1.2)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>', at(u, .2, .3)) +
    G("", T("نعيد", cx, cy + 10, 26, ORANGE, 800), at(u, .3, .3));
});
// 28 · the oddest: born with about a million eggs… only about 400 ever come out
function dots(k, hl) { var s = ""; for (var i = 0; i < 400; i++) { var x = 60 + (i % 20) * 27, y = 220 + Math.floor(i / 20) * 22; if (i / 400 > k) break; var wv = Math.max(0, Math.sin(window.__t * 2.5 - (i % 20) * .35 - Math.floor(i / 20) * .2)); s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(6.5 + 1.2 * wv) + '" fill="#e6c6b6" stroke="' + INK + '" stroke-width=".8"/>'; } return s; }
shot(28, fly([320, 393, 1], [320, 420, 1.3], 2.4), function (u, d, t) { return paper() + dots(at(u, .1, 1.6)) + numBox(count(1000000, at(u, .2, 1.4)), 320, 150, at(u, 0, .3), 34) + T("بويضة وإنتي بتتولدي", 320, 200, 22, INK, 800) + G("", T("كل نقطة = 2500 بويضة", 320, 700, 20, "#7d7466", 800), at(u, 1.4, .3)); });
shot([28, 2], fly([320, 420, 1.3], [320, 393, 1], 1.8), function (u, d, t) {
  var s = paper(), k = at(u, .2, 1.2); for (var i = 0; i < 400; i++) { var x = 60 + (i % 20) * 27, y = 220 + Math.floor(i / 20) * 22; s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="7" fill="#e6c6b6" stroke="' + INK + '" stroke-width=".8" opacity="' + f(1 - .75 * k) + '"/>'; }
  s += '<circle cx="' + f(60 + 7 * 27) + '" cy="' + f(220 + 9 * 22) + '" r="' + f(7 + 5 * k) + '" fill="#e6c6b6" stroke="' + ORANGE + '" stroke-width="3"/><path d="M' + f(60 + 7 * 27) + ' ' + f(220 + 9 * 22) + ' v' + f(-(7 + 5 * k)) + ' A' + f(7 + 5 * k) + ' ' + f(7 + 5 * k) + ' 0 0 1 ' + f(60 + 7 * 27 + (7 + 5 * k) * Math.sin(1)) + ' ' + f(220 + 9 * 22 - (7 + 5 * k) * Math.cos(1)) + ' Z" fill="' + ORANGE + '"/>' + label(60 + 7 * 27 + 10, 220 + 9 * 22, 420, 560, "400 = أقل من نقطة!", ORANGE, at(u, 1.2, .5), 17);
  return s + bigNum("400", "بس، طول العمر", 320, 160, at(u, .6, .4), ORANGE, 64) + T("كل نقطة = 2500 بويضة", 320, 700, 20, "#7d7466", 800);
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var marks = { 3: "fill", 4: "fill", 5: "fill", 6: "fill", 23: "ring" }, l0 = LN[0];
  for (var dd = 24; dd <= 30; dd++) if (t > l0.start + .5 + (dd - 24) * .25) marks[dd] = "x";
  if (li >= 1) for (var e = 18; e <= 22; e++) marks[e] = "hl";
  if (li >= 2) { for (var e2 = 18; e2 <= 22; e2++) delete marks[e2]; marks[9] = "hl"; }
  var s = MC.calendar(290, 90, 300, { mark: marks });
  var fc = li === 0 ? { brows: "worried", mouth: "frown", look: [.8, -.3] } : li === 1 ? { brows: "neutral", mouth: "neutral", look: [.8, 0] } : { brows: "raised", mouth: "o", eyes: 1.2, look: [.8, -.4] };
  s += PERSON.front({ x: 150, y: 610, s: 1.3, outfit: WOMAN, breath: .5 + .5 * Math.sin(t * 1.7), face: Object.assign({ eyes: blink(t) * (fc.eyes || 1) }, fc), head: { turn: .25, tilt: li === 1 ? -6 : 0 },
    arms: [{ rel: [-22, 120], hand: "relaxed" }, li === 2 ? { to: [292, 250], straight: true, hand: "point" } : { rel: [30, 118], hand: "relaxed" }] }).svg;
  if (li >= 2) { var p9 = MC.dayXY(290, 90, 300, 9), p23 = MC.dayXY(290, 90, 300, 23), k = ease((t - LN[2].start - .3) / 1.2);
    s += '<path d="M' + f(p23[0]) + ' ' + f(p23[1] - 22) + ' Q' + f((p9[0] + p23[0]) / 2 + 60) + ' ' + f(p9[1] - 70) + ' ' + f(p9[0] + 12) + ' ' + f(p9[1] - 18) + '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - k) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>';
    if (k > .9) s += tag("هنا!", p9[0], p9[1] + 70, ease((t - LN[2].start - 1.5) / .3), 20, OLIVE); }
  return s;
};
SCENE.bumper = function (u, t) { return MC.uterus(90, 92, .34, { lin: .8, shed: .6 }); };
SCENE.outro = function (svg, u, t) {
  var cx = 300, cy = 118, s = .5;
  return MC.uterus(cx, cy, s, { lin: .8, rov: { cl: 1 }, egg: .5 }) + callout("1", cx, cy + 10, ease(u / .3)) + callout("2", cx - 107, cy + 50, ease(u / .3 - .5)) + callout("3", cx + 112, cy - 80, ease(u / .3 - 1)) + callout("4", cx + 107, cy + 50, ease(u / .3 - 1.5));
};
