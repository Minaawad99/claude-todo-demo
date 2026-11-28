window.CHUNKS = [[0.0, 0.3667], [0.0], [0.0, 0.7], [0.0, 0.4194], [0.0, 0.4615], [0.0, 0.2857, 0.551], [0.0, 0.2154, 0.3692, 0.6308], [0.0, 0.2821, 0.5897], [0.0, 0.5455, 0.7727], [0.0, 0.1023, 0.2614, 0.4545, 0.5909, 0.75], [0.0, 0.3214, 0.5893, 0.8929], [0.0, 0.2667, 0.5333, 0.7333], [0.0, 0.2807, 0.6316, 0.7544], [0.0, 0.2292, 0.7292], [0.0, 0.2222, 0.537, 0.6852], [0.0, 0.1972, 0.5775, 0.7887], [0.0], [0.0, 0.2969, 0.5625, 0.7188], [0.0, 0.1406, 0.4375, 0.7344], [0.0, 0.2247, 0.4494, 0.6966, 0.8989], [0.0, 0.35, 0.65], [0.0, 0.2209, 0.4186, 0.7209], [0.0, 0.2706, 0.6235, 0.7647], [0.0, 0.3404, 0.9362], [0.0, 0.6279], [0.0, 0.2344, 0.4688, 0.6406, 0.8281], [0.0, 0.4098, 0.8361], [0.0], [0.0, 0.6304]];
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

// ── «ليه صوابعنا بتكرمش في المية؟» — shots. Drawings in draw.js (WR.*), people and hands from the shared person kit.
// Camera: the «طب إزاي؟» move (the user's rule): the frame holds dead still on one drawing for several lines, then flies
// (eased, ~1.8 s) in onto the part being talked about and later back out. The life between moves is in the drawing:
// blood runs, the nerve fires, water climbs the ducts, wrinkles grow, the balloon string sways, the tyre turns.
var HX = 320, HY = 640, HS = 7;                                       // the big hand
var W = [320, 470, 1.0];                                              // the whole hand in view
var CX = 30, CY = 330, CS = 1.9, CUT = [315, 360, 1.0];               // the fingertip cut
var PORE = [345, 440, 2.0], NERV = [250, 380, 1.7], PAD = [330, 420, 1.8];
var YEL = "#f2c94c";
function sway(t) { return 4.5 * Math.sin(t * 1.7); }                 // the hand breathes a little
function H(o, t, x, y, s) { if (o.drops == null && o.arm !== 0) o = Object.assign({ drops: 1 }, o); return WR.hand((x || HX) + sway(t), (y || HY), s || HS, o); }
function cut(o) { return WR.tip(CX, CY, CS, o); }
function cp(x, y) { return WR.tipPt(CX, CY, CS, x, y); }               // a point of the cut, in panel units
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .38, sz, "#fbf8f1", 800)); }
function drop(x, y, r, col) { return '<path d="M' + f(x) + ' ' + f(y - r * 1.6) + ' Q' + f(x + r) + ' ' + f(y - r * .2) + ' ' + f(x + r) + ' ' + f(y + r * .3) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x - r) + ' ' + f(y + r * .3) + ' Q' + f(x - r) + ' ' + f(y - r * .2) + ' ' + f(x) + ' ' + f(y - r * 1.6) + ' Z" fill="' + (col || "#7fa4bd") + '" stroke="' + INK + '" stroke-width="2"/>'; }
function clock(k, t) { var a = t * 1.2; return '<circle r="44" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/><path d="M0 0 L0 -32" stroke="' + INK + '" stroke-width="3" stroke-linecap="round" transform="rotate(' + f(a * 57.3) + ')"/><path d="M0 0 L20 0" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/><circle r="4" fill="' + INK + '"/>'; }
function raisin(t) { var s = '<ellipse rx="40" ry="30" fill="#5b3a3f" stroke="' + INK + '" stroke-width="2.4"/>'; for (var i = 0; i < 6; i++) s += '<path d="M' + (-30 + i * 11) + ' -22 q' + (6 - i) + ' 20 ' + (i - 3) + ' 44" stroke="#2f1d21" stroke-width="2" fill="none"/>'; return s + T("زبيب", 0, 58, 18, INK, 800); }
function doctor(x, y, s, face, armR) {
  return PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: "doctor", breath: .5 + .5 * Math.sin(window.__t * 1.6),
    arms: [{ rel: [-14, 70], hand: "relaxed" }, armR || { rel: [18, 70], hand: "relaxed" }],
    face: Object.assign({ eyes: Math.sin(window.__t * 2.3) > .96 ? .05 : 1 }, face || {}), head: { tilt: 3 * Math.sin(window.__t * .9), turn: .3 } }).svg;
}
function water(x, y, w, h, t) {   // a basin of water from the side, its surface lapping
  var d = "M" + f(x) + " " + f(y); for (var s = 0; s <= w; s += 10) d += " L" + f(x + s) + " " + f(y + Math.sin(s / 30 + t * 2.4) * 5); d += " L" + f(x + w) + " " + f(y + h) + " L" + f(x) + " " + f(y + h) + " Z";
  return '<path d="' + d + '" fill="#b9cfdc" opacity=".85" stroke="' + BLUE + '" stroke-width="2"/>';
}

// ── 4 · «طب مش الجلد شرب مية وكرمش؟» — the smooth hand, a sponge drinking water in the corner ──
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: .15 * at(u, 0, d) }, t) + G("", T("؟", 520, 260, 130, ORANGE, 800), at(u, .2, .3)); });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, 0, d + .8), dy = ((t * 1.4) % 1);
  return paper() + H({ wr: .2 }, t) + T("؟", 520, 260, 130, ORANGE, 800) +
    iconBox(140, 170, 190, WR.sponge(0, 10, 120, 70, k) + drop(0, -60 + dy * 40, 9) + T("إسفنجة", 0, 80, 18, INK, 800), at(u, 0, .3));
});
// ── 5 · that is what people thought — until the 1930s ──
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: .2 }, t) + iconBox(140, 170, 190, WR.sponge(0, 10, 120, 70, 1) + T("إسفنجة", 0, 80, 18, INK, 800), 1) + cross(140, 170, 1.2, at(u, d - .9, .5)); });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + dim(.6, H({ wr: .2 }, t)) + tag("1935", 320, 330, at(u, 0, .3), 60, ORANGE) + T("التلاتينات", 320, 420, 34, INK, 800);
});
// ── 6 · doctors noticed: the finger whose nerve is cut doesn't wrinkle at all ──
shot(6, still(320, 393, 1), function (u, d, t) {
  return paper() + doctor(150, 620, 1.2, { brows: "raised", look: [.8, -.2] }, { to: [300, 360], hand: "point", straight: true }) + appear(at(u, .2, .5), H({ wr: 1, cut: 2 }, t, 440, 660, 5.2));
});
shot([6, 1], fly([320, 393, 1], [455, 470, 1.6], 1.8), function (u, d, t) {
  return paper() + doctor(150, 620, 1.2, { brows: "raised", look: [.8, -.2] }, { to: [300, 360], hand: "point", straight: true }) + H({ wr: 1, cut: 2, nerves: at(u, .6, .8) }, t, 440, 660, 5.2);
});
shot([6, 2], still(455, 470, 1.6), function (u, d, t) {
  var p = WR.tipAt(440 + sway(t), 660, 5.2, 2, .55);
  return paper() + H({ wr: 1, cut: 2, nerves: 1 }, t, 440, 660, 5.2) + label(p[0], p[1] + 60, 560, 560, "العصب مقطوع", OLIVE, at(u, .1, .5), 22);
});
shot([6, 3], still(455, 470, 1.6), function (u, d, t) {
  var p = WR.tipAt(440 + sway(t), 660, 5.2, 2, .85);
  return paper() + H({ wr: 1, cut: 2, nerves: 1 }, t, 440, 660, 5.2) + label(p[0], p[1], 560, 300, "ناعم", BLUE, at(u, .1, .5), 26) +
    '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(26 + 2 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 6"/>';
});
// ── 7 · same water, same skin, not one wrinkle: the hand in a basin ──
shot(7, fly([455, 470, 1.6], [320, 393, 1], 1.8), function (u, d, t) {
  return paper() + H({ wr: 1, cut: 2, nerves: .6 }, t, 320, 700, 5.6) + water(60, 470, 520, 330, t) + chip("نفس المية", 160, 150, BLUE, at(u, .4, .3));
});
shot([7, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + H({ wr: 1, cut: 2, nerves: .6 }, t, 320, 700, 5.6) + water(60, 470, 520, 330, t) + chip("نفس المية", 160, 150, BLUE, 1) + chip("نفس الجلد", 470, 150, "#b77a5c", at(u, 0, .3));
});
shot([7, 2], still(320, 393, 1), function (u, d, t) {
  var p = WR.tipAt(320 + sway(t), 700, 5.6, 2, .85);
  return paper() + H({ wr: 1, cut: 2, nerves: .6 }, t, 320, 700, 5.6) + water(60, 470, 520, 330, t) + chip("نفس المية", 160, 150, BLUE, 1) + chip("نفس الجلد", 470, 150, "#b77a5c", 1) +
    '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(28 + 2 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 6"/>' + G("", T("ولا كرمشة", p[0] + 120, p[1] - 70, 26, ORANGE, 800), at(u, .2, .3));
});
// ── 8 · so what wrinkles your fingers isn't the water… it's your nerves ──
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: 1 }, t) + G("", drop(140, 220, 30), at(u, .2, .3)); });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: 1 }, t) + drop(140, 220, 30) + cross(140, 210, 1.3, at(u, .1, .5)); });
shot([8, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + H({ wr: 1, nerves: at(u, 0, .8) }, t) + drop(140, 220, 30) + cross(140, 210, 1.3, 1) + chip("الأعصاب", 500, 230, OLIVE, at(u, .3, .3)) + check(500, 160, 1, at(u, .6, .4), OLIVE);
});
// ── 9 · how? after a few minutes in warm water, water gets into the sweat pores of the fingertips (the cut) ──
shot(9, still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { return paper() + appear(at(u, 0, .7), cut({})) + G("", T("؟", 560, 140, 110, ORANGE, 800), at(u, .2, .3)); });
shot([9, 1], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { return paper() + cut({}) + iconBox(520, 130, 140, clock(1, t), at(u, 0, .3)); });
shot([9, 2], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) {
  return paper() + cut({ wet: at(u, 0, .6) }) + iconBox(520, 130, 140, clock(1, t), 1) + G("", wave(60, 620, 580, 620, t, ORANGE, 5, 30, 1, 2.5) + T("مية سخنة", 320, 680, 26, BLUE, 800), at(u, .2, .4));
});
shot([9, 3], fly(CUT, PORE, 1.8), function (u, d, t) { return paper() + cut({ wet: 1, water: .3 * at(u, .4, d) }); });
shot([9, 4], still(PORE[0], PORE[1], PORE[2]), function (u, d, t) {
  var p = cp(170, WR.padY(170, 0)); return paper() + cut({ wet: 1, water: .3 + .4 * at(u, 0, d) }) + label(p[0], p[1] - 2, p[0] - 40, p[1] + 60, "مسام العرق", BLUE, at(u, .1, .5), 16);
});
shot([9, 5], still(PORE[0], PORE[1], PORE[2]), function (u, d, t) {
  var p = cp(170, WR.padY(170, 0)); return paper() + cut({ wet: 1, water: .7 + .3 * at(u, 0, d) }) + label(p[0], p[1] - 2, p[0] - 40, p[1] + 60, "مسام العرق", BLUE, 1, 16);
});
// ── 10 · the nerves feel it and send one order to the vessels: shut ──
shot(10, fly(PORE, NERV, 1.8), function (u, d, t) { var p = cp(70, 36); return paper() + cut({ wet: 1, water: 1, sig: at(u, .5, .6) }) + label(p[0], p[1], p[0] - 20, p[1] - 110, "العصب", OLIVE, at(u, 1.2, .5), 20); });
shot([10, 1], still(NERV[0], NERV[1], NERV[2]), function (u, d, t) { var p = cp(70, 36); return paper() + cut({ wet: 1, water: 1, sig: 1 }) + label(p[0], p[1], p[0] - 20, p[1] - 110, "العصب", OLIVE, 1, 20); });
shot([10, 2], fly(NERV, CUT, 1.8), function (u, d, t) { var p = cp(120, 10); return paper() + cut({ wet: 1, water: 1, sig: 1 }) + label(p[0], p[1], 230, 130, "الأوعية الدموية", ORANGE, at(u, .8, .5), 30); });
shot([10, 3], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) {
  var p = cp(120, 10); return paper() + cut({ wet: 1, water: 1, sig: 1, sq: .1 * at(u, .3, d) }) + label(p[0], p[1], 230, 130, "الأوعية الدموية", ORANGE, 1, 30) + tag("اقفلي!", 500, 130, at(u, 0, .3), 34, ORANGE);
});
// ── 11 · the small vessels narrow and the fingertip shrinks a little inside ──
shot(11, still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { return paper() + cut({ wet: 1, water: 1, sig: .6, sq: .1 + .35 * at(u, 0, d) }) + tag("اقفلي!", 500, 130, 1, 34, ORANGE); });
shot([11, 1], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) {
  var p = cp(160, 8); return paper() + cut({ wet: 1, water: 1, sig: .6, sq: .45 + .15 * at(u, 0, d) }) + label(p[0], p[1], 470, 130, "بتضيق", ORANGE, at(u, .1, .5), 34);
});
shot([11, 2], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { return paper() + cut({ wet: 1, water: 1, sig: .4, sq: .6 + .25 * at(u, 0, d) }) + label(cp(160, 8)[0], cp(160, 8)[1], 470, 130, "بتضيق", ORANGE, 1, 34); });
shot([11, 3], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) {
  var s = paper() + cut({ wet: 1, water: 1, sig: .4, sq: .85 + .15 * at(u, 0, d) }), k = at(u, .1, .5);
  [110, 165, 215].forEach(function (x) { var p = cp(x, 60); s += arrow(p[0], p[1] + 40, p[0], p[1] - 5, ORANGE, 4, k); });
  return s + G("", T("بيخس", 320, 640, 34, ORANGE, 800), k);
});
// ── 12 · the skin on top is tied to what's under it, so it folds: the wrinkles ──
shot(12, still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { return paper() + cut({ wet: 1, water: 1, sq: 1, septa: at(u, 0, .9) }); });
shot([12, 1], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) {
  var p = cp(WR.ANCH[1], 30); return paper() + cut({ wet: 1, water: 1, sq: 1, septa: 1 }) + label(p[0], p[1], 470, 130, "مربوط", OLIVE, at(u, .1, .5), 34);
});
shot([12, 2], fly(CUT, PAD, 1.8), function (u, d, t) { return paper() + cut({ wet: 1, water: 1, sq: 1, septa: 1 }) + label(cp(WR.ANCH[1], 30)[0], cp(WR.ANCH[1], 30)[1], 470, 130, "مربوط", OLIVE, 1, 34); });
shot([12, 3], still(PAD[0], PAD[1], PAD[2]), function (u, d, t) {
  var p = cp(WR.ANCH[1], WR.padY(WR.ANCH[1], 1)); return paper() + cut({ wet: 1, water: 1, sq: 1, septa: 1 }) + label(p[0], p[1] + 2, p[0] - 60, p[1] + 70, "الكرمشة", ORANGE, at(u, .1, .5), 20);
});
// ── 13 · like a balloon letting out a little air: its skin creases ──
shot(13, still(320, 393, 1), function (u, d, t) { return paper() + WR.balloon(320, 330, 150, 0, t) + G("", wave(320, 560, 440, 640, t, GREY, 6, 20, 1, 3), at(u, .3, .3)); });
shot([13, 1], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, d); return paper() + WR.balloon(320, 330, 150, k, t) + wave(320, 560, 440, 640, t, GREY, 6, 20, 1 - k * .5, 3); });
shot([13, 2], still(320, 393, 1), function (u, d, t) { return paper() + WR.balloon(320, 330, 150, 1, t) + label(380, 300, 520, 180, "بيكرمش", ORANGE, at(u, .1, .5), 38); });
// ── 14 · why would your body do that on purpose? the answer is in a car tyre ──
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: 1 }, t) + G("", T("؟", 520, 260, 130, ORANGE, 800), at(u, .2, .3)); });
shot([14, 2], still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .6), WR.tyre(320, 420, 170, t, { spin: .9 })); });
// ── 15 · the bio line (the tyre keeps turning; the yellow pill on top) ──
shot(15, still(320, 393, 1), function (u, d, t) { return paper() + WR.tyre(320, 420, 170, t, { spin: .9 }); });
hud(15, 16, function (u, t) { var k = ease(clamp((u - .2) / .4)); return G('translate(320 ' + f(110 - (1 - k) * 10) + ')', '<rect x="-150" y="-30" width="300" height="60" rx="30" fill="' + YEL + '" stroke="' + INK + '" stroke-width="2"/>' + T("اللينك في البايو ↑", 0, 10, 28, "#1a1a1a", 900), k); });
// ── 16 · back to the tyre: on a wet road ──
shot(16, still(320, 393, 1), function (u, d, t) { return paper() + WR.tyre(320, 420, 170, t, { spin: 1.2, spray: 1 }); });
// ── 17 · the tyre has channels that push the water out, so it grips the wet road ──
shot(17, fly([320, 393, 1], [320, 560, 1.6], 1.8), function (u, d, t) { return paper() + WR.tyre(320, 420, 170, t, { spin: 1.2, spray: 1 }); });
shot([17, 1], still(320, 393, 1), function (u, d, t) { return paper() + WR.tread(180, 120, 280, 520, t, at(u, .2, .6)) + chip("قنوات", 320, 700, BLUE, at(u, 0, .3)); });
shot([17, 2], still(320, 393, 1), function (u, d, t) { return paper() + WR.tread(180, 120, 280, 520, t, 1) + chip("قنوات", 320, 700, BLUE, 1) + check(560, 110, 1, at(u, .2, .4)); });
shot([17, 3], still(320, 393, 1), function (u, d, t) { return paper() + WR.tread(180, 120, 280, 520, t, 1) + chip("بيمسك في الأرض", 320, 700, ORANGE, at(u, 0, .3)) + check(560, 110, 1, 1); });
// ── 18 · the wrinkles do the same: channels drain the water, the finger grips better ──
shot(18, still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { return paper() + cut({ wet: 1, sq: 1 }) + iconBox(320, 640, 170, '<g transform="scale(.3) translate(-140 -260)">' + WR.tread(0, 0, 280, 520, t, 1) + '</g>', at(u, 0, .3)) + G('', T('زي الكاوتش', 320, 760, 24, INK, 800), at(u, .2, .3)); });
shot([18, 2], fly(CUT, PAD, 1.8), function (u, d, t) {
  var s = paper() + cut({ wet: 1, sq: 1 }); WR.ANCH.forEach(function (x, i) { var p = cp(x, WR.padY(x, 1) + 6), du = ((t * .8 + i * .3) % 1); s += '<circle cx="' + f(p[0] + (du - .5) * 18) + '" cy="' + f(p[1] + du * 8) + '" r="4" fill="' + BLUE + '" opacity="' + f(at(u, .6, .5)) + '"/>'; }); return s;
});
shot([18, 3], still(PAD[0], PAD[1], PAD[2]), function (u, d, t) {
  var s = paper() + cut({ wet: 1, sq: 1 }); WR.ANCH.forEach(function (x, i) { var p = cp(x, WR.padY(x, 1) + 6), du = ((t * .8 + i * .3) % 1); s += '<circle cx="' + f(p[0] + (du - .5) * 18) + '" cy="' + f(p[1] + du * 8) + '" r="4" fill="' + BLUE + '"/>'; });
  return s + chip("بيمسك أحسن", 330, 330, ORANGE, at(u, .2, .3), 16);
});
// ── 19 · a 2013 test: wrinkled fingers moved wet marbles faster; with dry marbles, no difference ──
function marbles(u, t, wet, k) {
  var s = WR.bowl(170, 470, 200, wet) + WR.bowl(470, 470, 200, false), n = 5, done = Math.floor(k * n);
  for (var i = 0; i < n; i++) { var p = i < done ? 1 : i === done ? (k * n - done) : 0, x = lerp(150 + (i % 3) * 20, 450 + (i % 3) * 20, p), y = 500 + (i > 2 ? -16 : 0) - Math.sin(p * Math.PI) * 160; s += WR.marble(x, y, 13, i); }
  return s;
}
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + marbles(u, t, true, 0) + tag("2013", 320, 170, at(u, 0, .3), 44, ORANGE); });
shot([19, 1], still(320, 393, 1), function (u, d, t) { return paper() + marbles(u, t, true, 0) + tag("2013", 320, 170, 1, 44, ORANGE) + G("", '<g transform="translate(470 330) scale(.45) translate(-320 -640)">' + H({ wr: 1, arm: 0 }, t) + '</g>' + chip("مكرمشة", 560, 260, ORANGE, 1, 16), at(u, .1, .3)); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, d + .3); return paper() + marbles(u, t, true, k) + numBox(count(10, k, 0) + "s", 320, 690, 1, 30) + chip("أسرع", 320, 170, ORANGE, at(u, d - .7, .3)); });
shot([19, 3], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, d + .3); return paper() + marbles(u, t, false, k) + chip("ناشف", 170, 330, "#8f8576", at(u, 0, .3), 26); });
shot([19, 4], still(320, 393, 1), function (u, d, t) { return paper() + marbles(u, t, false, 1) + chip("ناشف", 170, 330, "#8f8576", 1, 26) + T("=", 320, 300, 120, INK, 800) + G("", T("مفيش فرق", 320, 690, 32, INK, 800), at(u, .2, .3)); });
// ── 20 · but a later test didn't find that difference; scientists still disagree ──
shot(20, still(320, 393, 1), function (u, d, t) { return paper() + marbles(u, t, true, 1) + tag("2014", 320, 170, at(u, 0, .3), 44, INK); });
shot([20, 1], still(320, 393, 1), function (u, d, t) { return paper() + marbles(u, t, true, 1) + tag("2014", 320, 170, 1, 44, INK) + chip("أسرع", 320, 300, ORANGE, 1) + cross(320, 300, 1.1, at(u, .2, .5)); });
shot([20, 2], still(320, 393, 1), function (u, d, t) {
  var a = 8 * Math.sin(t * 1.4), s = paper() + '<g transform="translate(320 470)"><path d="M-14 160 L14 160 L4 0 L-4 0 Z" fill="' + INK + '"/><g transform="rotate(' + f(a) + ')">' + R(-200, -6, 400, 12, INK, 0) +
    '<path d="M-190 0 L-230 90 L-150 90 Z M190 0 L150 90 L230 90 Z" fill="none" stroke="' + INK + '" stroke-width="2"/><g transform="translate(-190 ' + f(100 - a * 0) + ') rotate(' + f(-a) + ')">' + chip("بيساعد", 0, 0, OLIVE, 1, 18) + '</g><g transform="translate(190 100) rotate(' + f(-a) + ')">' + chip("مش بيساعد", 0, 0, "#8f8576", 1, 18) + '</g></g></g>';
  return s + G("", T("العلماء لسه مختلفين", 320, 230, 32, INK, 800), at(u, .1, .3));
});
// ── 21 · what backs the idea: wrinkles come only on the fingers and toes — the parts you grip with ──
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + H({ wr: 1 }, t, 200, 650, 5) + G("", WR.foot(480, 520, 1.25, 1), at(u, .5, .4)); });
shot([21, 2], still(320, 393, 1), function (u, d, t) { return paper() + H({ wr: 1 }, t, 200, 650, 5) + WR.foot(480, 520, 1.25, 1) + chip("إيديك", 200, 150, OLIVE, at(u, 0, .3)) + chip("رجليك", 480, 150, OLIVE, at(u, .4, .3)); });
shot([21, 3], still(320, 393, 1), function (u, d, t) {
  return paper() + H({ wr: 1 }, t, 200, 650, 5) + WR.foot(480, 520, 1.25, 1) + chip("إيديك", 200, 150, OLIVE, 1) + chip("رجليك", 480, 150, OLIVE, 1) + G("", T("الأماكن اللي بتمسك بيها", 320, 750, 28, ORANGE, 800), at(u, .2, .3));
});
// ── 22 · doctors still dip the patient's hand in water to see if the nerves work ──
shot(22, still(320, 393, 1), function (u, d, t) {
  return paper() + doctor(520, 640, 1.1, { brows: "neutral", mouth: "neutral", look: [-.8, .3] }) + H({ wr: .3 + .6 * at(u, .5, d), arm: 60, sleeve: "#a9c3dc" }, t, 185, 640, 4.2) + water(40, 520, 290, 260, t) + R(30, 500, 310, 290, "none", 3);
});
shot([22, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + doctor(520, 640, 1.1, { brows: "raised", mouth: "smile", look: [-.8, .3] }) + H({ wr: .9, nerves: at(u, 0, .6), arm: 60, sleeve: "#a9c3dc" }, t, 185, 640, 4.2) + water(40, 520, 290, 260, t) + R(30, 500, 310, 290, "none", 3) + chip("الأعصاب شغالة", 330, 130, OLIVE, at(u, .3, .3)) + check(560, 210, 1, at(u, .8, .4), OLIVE);
});
// ── 23 · many think the wrinkles are skin damage. No. ──
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: 1 }, t) + chip("ضرر في الجلد", 320, 160, "#8f8576", at(u, .4, .3)); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: 1 }, t) + chip("ضرر في الجلد", 320, 160, "#8f8576", 1) + cross(320, 160, 1.4, at(u, 0, .4)); });
// ── 24 · the body does it on purpose, and it goes away once you dry off ──
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + H({ wr: 1 - .9 * at(u, 1.2, d) }, t) + chip("بقصد", 520, 200, OLIVE, at(u, .1, .3)) + iconBox(130, 180, 150, clock(1, t), at(u, 1, .3)); });
// ── 25 · bottom line: water in the pores, nerves feel it, vessels narrow, skin wrinkles ──
shot(25, fly(W, CUT, 1.8), function (u, d, t) { return paper() + cut({ wet: 1 }); });
shot([25, 1], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { var p = cp(170, WR.padY(170, 0)); return paper() + cut({ wet: 1, water: at(u, 0, 1) }) + callout("1", p[0] + 20, p[1] + 50, at(u, 0, .3), 18); });
shot([25, 2], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { var p = cp(170, WR.padY(170, 0)), q = cp(70, 36); return paper() + cut({ wet: 1, water: 1, sig: 1 }) + callout("1", p[0] + 20, p[1] + 50, 1, 18) + callout("2", q[0], q[1] - 70, at(u, 0, .3), 18); });
shot([25, 3], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { var p = cp(170, WR.padY(170, 0)), q = cp(70, 36), r = cp(120, 10); return paper() + cut({ wet: 1, water: 1, sig: 1, sq: .5 * at(u, 0, d) }) + callout("1", p[0] + 20, p[1] + 50, 1, 18) + callout("2", q[0], q[1] - 70, 1, 18) + callout("3", r[0], 150, at(u, 0, .3), 18); });
shot([25, 4], still(CUT[0], CUT[1], CUT[2]), function (u, d, t) { var p = cp(170, WR.padY(170, 0)), q = cp(70, 36), r = cp(120, 10), w = cp(WR.ANCH[2], 80); return paper() + cut({ wet: 1, water: 1, sig: 1, sq: .5 + .5 * at(u, 0, 1) }) + callout("1", p[0] + 20, p[1] + 50, 1, 18) + callout("2", q[0], q[1] - 70, 1, 18) + callout("3", r[0], 150, 1, 18) + callout("4", w[0] + 30, w[1] + 40, at(u, .4, .3), 18); });
// ── 26 · the oddest: they wrinkle in exactly the same pattern every time, like a fingerprint ──
function padIcon(x, y, k, lbl, t) { return inset(x, y, 115, WR.hand(3 * Math.sin(t * 1.6 + x), 300 + 3 * Math.cos(t * 1.3), 7.5, { wr: 1, same: 3, arm: 0 }), k) + G('', T(lbl, x, y + 150, 24, INK, 800), k); }
shot(26, still(320, 393, 1), function (u, d, t) { return paper() + padIcon(180, 330, at(u, .1, .3), "مرة 1", t) + padIcon(460, 330, at(u, .9, .3), "مرة 2", t); });
shot([26, 1], still(320, 393, 1), function (u, d, t) { return paper() + padIcon(180, 330, 1, "مرة 1", t) + padIcon(460, 330, 1, "مرة 2", t) + T("=", 320, 350, 90, ORANGE, 800) + G("", T("نفس الشكل بالظبط", 320, 560, 32, ORANGE, 800), at(u, .2, .3)); });
shot([26, 2], still(320, 393, 1), function (u, d, t) { return paper() + padIcon(180, 330, 1, "مرة 1", t) + padIcon(460, 330, 1, "مرة 2", t) + T("=", 320, 350, 90, ORANGE, 800) + iconBox(320, 640, 160, WR.print(0, -6, 52 + 2 * Math.sin(t * 2)) + T("بصمة", 0, 72, 18, INK, 800), at(u, .1, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: a man in the bath looks at his hand. line 1: the inset: his fingertips wrinkled like a raisin. line 2: his arm is smooth
  // he lies back along the tub (side view, reclined), head on the left end; only head, shoulder and the raised arm show above the water
  var id = "tb" + (++CLIPN), br = .5 + .5 * Math.sin(t * 1.5);
  var p = PERSON.side({ x: 250, y: 578, s: 1.25, rot: -40, dir: 1, breath: br, outfit: { top: "tshirt", feet: "socks", colors: { shirt: "#e0a98a", shirtD: "#c07f62" } }, legs: [{ hip: 45, knee: 4 }, { hip: 42, knee: 8 }],
    arms: [{ sh: 108 + 3 * Math.sin(t * 1.2), el: -24, hand: "open" }, { sh: 25, el: 10, hand: "relaxed" }],
    face: { mouth: li >= 1 ? "o" : "neutral", eyes: Math.sin(t * 2.3) > .96 ? .05 : li >= 1 ? 1.25 : 1, brows: li >= 1 ? "raised" : "neutral" }, head: { tilt: 0 } });
  var steam = ''; for (var q = 0; q < 4; q++) { var su = (t * .35 + q / 4) % 1, sx = 200 + q * 90 + 10 * Math.sin(t + q); steam += G('', '<path d="M' + f(sx) + ' ' + f(450 - su * 140) + ' q12 -18 0 -36 t0 -36" stroke="#9aa3a6" stroke-width="4" fill="none" stroke-linecap="round"/>', .7 * Math.sin(su * Math.PI)); }
  var s = steam + WR.tubBack(300, 470, 560) + '<clipPath id="' + id + '"><rect x="-100" y="-100" width="800" height="568"/></clipPath><g clip-path="url(#' + id + ')">' + p.svg + '</g>' + WR.foam(300, 470, 560, t) + WR.tubFront(300, 470, 560, 150, t);
  if (li >= 1) s += inset(480, 130, 110, WR.hand(10, 250, 6.5, { wr: 1, pale: .6, arm: 0 }), ease((t - LN[1].start) / .3)) + G('', '<circle cx="480" cy="130" r="110" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>', ease((t - LN[1].start) / .3)) +
    iconBox(140, 110, 140, raisin(t), ease((t - LN[1].start - .9) / .3));
  if (li >= 2) s += label(194, 388, 90, 300, "ناعم", BLUE, ease((t - LN[2].start) / .5), 30);
  return s;
};
SCENE.bumper = function (u, t) { return '<g transform="translate(90 330)">' + WR.hand(0, 0, 6, { wr: .5 + .5 * Math.sin(t * 2), arm: 0 }) + '</g>'; };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(-10 -40) scale(.95)">' + WR.tip(30, 160, 1.85, { wet: 1, water: 1, sig: 1, sq: 1, septa: 1 }) + '</g>' +
    callout("1", 300, 270, ease(u / .3)) + callout("2", 120, 120, ease(u / .3 - .5)) + callout("3", 230, 70, ease(u / .3 - 1)) + callout("4", 420, 270, ease(u / .3 - 1.5));
};
