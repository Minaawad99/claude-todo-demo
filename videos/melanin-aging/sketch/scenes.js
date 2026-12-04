window.CHUNKS = [[0.0, 0.339, 0.7119], [0.0, 0.3636, 0.5758], [0.0, 0.4194], [0.0, 0.1081, 0.3514, 0.4865, 0.5766, 0.7928, 0.9099], [0.0, 0.3462], [0.0, 0.1538, 0.5077, 0.7538], [0.0, 0.3607, 0.5738, 0.8033], [0.0, 0.6176], [0.0, 0.1562, 0.375, 0.6562], [0.0, 0.3488, 0.6279], [0.0, 0.3111, 0.6, 0.7778], [0.0], [0.0, 0.24, 0.4133, 0.5867, 0.7333], [0.0, 0.5714], [0.0, 0.25, 0.575], [0.0, 0.1972, 0.5775, 0.7887], [0.0], [0.0, 0.1556, 0.2889, 0.5111, 0.8889], [0.0, 0.3396, 0.6226, 0.7925], [0.0, 0.2174, 0.4565, 0.6522], [0.0, 0.172, 0.2796, 0.4946, 0.5376, 0.7312, 0.8172], [0.0, 0.2167, 0.4833, 0.6167, 0.8167], [0.0, 0.1684, 0.4105, 0.5474, 0.7158, 0.8316], [0.0, 0.1562, 0.3021, 0.4792, 0.6354, 0.8125, 0.9062], [0.0, 0.1286, 0.4286, 0.5857, 0.7143, 0.9], [0.0, 0.5641], [0.0, 0.6304]];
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

// ── «البشرة اللي بتعجّز أبطأ» — shots. Drawings in draw.js (MA.*), the two women from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing for several chunks, then flies (eased, 1.8 s) onto the
// part being talked about and later back out. The life is inside the drawing: rays fall, blood runs, springs breathe, blinks.
var MID = [320, 393, 1];
var DARK = { x: 330, w: 232 }, FAIR = { x: 24, w: 232 }, BY = 330;          // two blocks side by side (RTL: "you" on the right)
var ONE = { x: 100, w: 420 };                                                  // one block in the middle
function blk(x, w, o) { return MA.skinBlock(x, BY, w, o || {}).svg; }
function two(od, of) { return blk(FAIR.x, FAIR.w, Object.assign({ type: "fair" }, of || {})) + blk(DARK.x, DARK.w, Object.assign({ type: "dark" }, od || {})); }
function cap2(k) { return G("", T("بشرة بيضا", FAIR.x + FAIR.w / 2, 740, 24, INK, 800) + T("بشرة سمرا", DARK.x + DARK.w / 2, 740, 24, INK, 800), k); }
function clip(inner) { var id = "cp" + (++CLIPN); return '<clipPath id="' + id + '"><rect x="0" y="0" width="640" height="786"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// the two women side by side (bust), the fair friend on the left, "you" on the right
function pair(od, of, s) { s = s || 3.3; return MA.woman("fair", 175, 360, s, of || {}).svg + MA.woman("dark", 470, 360, s, od || {}).svg; }
function face(type, o, s, cy) { return MA.woman(type, 320, cy || 340, s || 6.2, o || {}).svg; }
function ageTag(x, y, k) { return numBox("45", x, y, k, 26); }
function blurred(inner, k) { return inner + (k > 0 ? G("", '<filter id="maBlur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9"/></filter><rect x="-100" y="-100" width="840" height="1000" fill="' + PAPER + '"/><g filter="url(#maBlur)">' + inner + '</g><rect x="-100" y="-100" width="840" height="1000" fill="' + PAPER + '" opacity=".35"/>', k) : ""); }
function bioHand(u, tap) {   // a sleeve from the bottom edge and a pointing hand; tap presses the finger onto the link
  var wy = 560 + 240 * (1 - ease(clamp(u / .5))) + 26 * tap, wx = 352;
  return '<path d="M' + (wx - 46) + ' 900 L' + (wx - 26) + ' ' + f(wy + 16) + ' L' + (wx + 26) + ' ' + f(wy + 22) + ' L' + (wx + 46) + ' 900 Z" fill="#e9d6c3" stroke="' + INK + '" stroke-width="2.4"/>' +
    PERSON.hand([wx, wy], -1.62, "point", 1, 3.0, Object.assign({}, PERSON.colors, MA.FACE.dark));
}
function pill(k) { return G("", '<rect x="200" y="40" width="240" height="44" rx="22" fill="#e9b949" stroke="' + INK + '" stroke-width="2"/>' + T("اللينك في البايو ↑", 320, 70, 22, INK, 900), k); }
function donut(cx, cy, r, k, t) {   // 80 % of the signs of age: the sun's slice fills orange, the years stay grey
  var a = 2 * Math.PI * .8 * ease(k), x = cx + r * Math.sin(a), y = cy - r * Math.cos(a), big = a > Math.PI ? 1 : 0;
  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#d8d0c2" stroke="' + INK + '" stroke-width="3"/>' + (k > 0 ? '<path d="M' + cx + ' ' + cy + ' L' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 ' + big + ' 1 ' + f(x) + ' ' + f(y) + ' Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' : "") +
    '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * .52) + '" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/>' + N(Math.round(80 * ease(k)) + "%", cx, cy + 16, 46, ORANGE);
}

// ── hook card art (lines 0–1): the two friends, both 45; the fair friend's fine lines come in, "you" stay smooth
SCENE.intro = function (svg, t, li) {
  var l0 = LN[0], a = li >= 1 ? 1 : clamp((t - l0.start - 1.2) / 1.6);
  var s = '<rect x="0" y="0" width="608" height="660" fill="' + PAPER + '"/>' + '<g transform="translate(-16 40) scale(.98)">' + clip(pair({ face: { mouth: li >= 1 ? "smile" : "neutral" } }, { age: a * .7, face: { mouth: "neutral" } }, 3.2)) + '</g>';
  s += ageTag(160, 600, clamp((t - .4) / .3)) + ageTag(456, 600, clamp((t - .6) / .3));
  if (li >= 1) s += G("", T("؟", 304, 200, 120, ORANGE, 800), clamp((t - LN[1].start) / .3));
  return s;
};
// bumper: the sun over a strip of skin
SCENE.bumper = function (u, t) { return MA.sun(90, 70, 26, 1) + '<rect x="0" y="130" width="180" height="70" fill="#a8674e"/>' + '<rect x="0" y="130" width="180" height="14" fill="#8a5240"/>' + MA.rays(50, 130, 100, 132, 1, 3, 1); };

// 3 · the rule: about 80 % of the signs of age on your face come from the sun, not the years
var FC = [320, 330, 1.7];
shot(3, still(320, 393, 1), function (u, d, t) { return paper() + clip(face("fair", { age: .55 }, 5.2, 360)) + tag("قاعدة", 320, 90, at(u, .2, .3), 28, OLIVE); });
shot([3, 2], still(320, 393, 1), function (u, d, t) { return paper() + clip(face("fair", { age: .55 }, 5.2, 360)) + MA.sun(110, 120, 40, at(u, 0, .5)) + G("", MA.rays(160, 260, 140, 300, at(u, .2, 1), 3, 0), 1); });
shot([3, 3], still(320, 393, 1), function (u, d, t) { return paper() + donut(320, 330, 170, at(u, .1, 1.6), t) + G("", T("علامات السن", 320, 600, 30, INK, 800), at(u, 0, .3)); });
shot([3, 5], still(320, 393, 1), function (u, d, t) { return paper() + donut(320, 330, 170, 1, t) + MA.sun(560, 160, 34, at(u, 0, .4)) + label(460, 250, 540, 220, "الشمس", ORANGE, at(u, .1, .4), 26) + T("علامات السن", 320, 600, 30, INK, 800); });
shot([3, 6], still(320, 393, 1), function (u, d, t) { return paper() + donut(320, 330, 170, 1, t) + MA.sun(560, 160, 34, 1) + label(460, 250, 540, 220, "الشمس", ORANGE, 1, 26) + label(210, 230, 110, 140, "السنين", MUTE, at(u, 0, .4), 26) + T("علامات السن", 320, 600, 30, INK, 800); });
// 4 · what does the sun do to your face? — her face in the sun, a circle on the cheek, the camera flies into it
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + clip(face("fair", { age: .3 }, 5.2, 360)) + MA.sun(110, 110, 40, 1) + MA.rays(170, 250, 120, 330, 1, 3, 0) + T("؟", 540, 200, 110, ORANGE, 800); });
shot([4, 1], fly(MID, [370, 400, 2.6], 1.4), function (u, d, t) { return paper() + clip(face("fair", { age: .3 }, 5.2, 360)) + '<circle cx="372" cy="402" r="34" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 6"/>'; });
// 5 · under the skin, a layer called the dermis, full of collagen, like mattress springs
shot(5, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .6), blk(ONE.x, ONE.w, { type: "fair", nofront: true })) + label(160, 344, 60, 250, "الجلد", INK, at(u, .2, .5), 24); }, { tr: "in" });
shot([5, 1], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "fair", nofront: true }) + sweep(ONE.x, 360, ONE.w, 210, at(u, 0, .7), "down", '<rect x="' + ONE.x + '" y="360" width="' + ONE.w + '" height="210" fill="' + OLIVE + '" opacity=".25"/>') + label(170, 450, 130, 640, "الأدمة", OLIVE, at(u, .3, .5), 26); });
shot([5, 2], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "fair" }) + label(170, 450, 130, 640, "الأدمة", OLIVE, 1, 26) + label(200, 395, 90, 200, "كولاجين", OLIVE, at(u, .2, .5), 24); });
shot([5, 3], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "fair" }) + label(200, 395, 90, 200, "كولاجين", OLIVE, 1, 24) + iconBox(510, 140, 150, MA.mattress(.7), at(u, 0, .3)); });
// 6 · the UV rays reach down there… and cut the springs one by one
function cuts6(u) { var c = []; for (var i = 0; i < 9; i++) c.push(at(u, .3 + i * .35, .35) * (i % 3 === 1 ? 0 : 1)); return c; }
shot(6, still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "fair", uv: at(u, 0, 1.2), uvN: 5, pass: 1 }) + MA.sun(90, 80, 34, 1) + tag("UV", 540, 110, at(u, .2, .3), 26, ORANGE); });
shot([6, 2], fly(MID, [300, 440, 1.5], 1.8), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "fair", uv: 1, uvN: 5, cut: cuts6(u) }) + MA.sun(90, 80, 34, 1); });
// 7 · then why does dark skin take it better? — the two blocks side by side
shot(7, still(320, 393, 1), function (u, d, t) { return paper() + two({}, {}) + cap2(at(u, .1, .3)) + MA.sun(320, 90, 34, 1) + G("", T("؟", 470, 200, 90, ORANGE, 800), at(u, .4, .3)); });
// 8 · because it has more melanin… a pigment that drinks the rays before they reach the collagen
var DE = [470, 330, 2.1];
shot(8, still(320, 393, 1), function (u, d, t) { return paper() + two({}, {}) + cap2(1) + MA.sun(320, 90, 34, 1); });
shot([8, 1], fly(MID, DE, 1.8), function (u, d, t) { return paper() + two({ melGlow: at(u, .6, .8) }, {}) + cap2(1) + MA.sun(320, 90, 34, 1) + label(440, 352, 500, 262, "الميلانين", ORANGE, at(u, 1.2, .5), 15); });
shot([8, 2], still(DE[0], DE[1], DE[2]), function (u, d, t) { return paper() + two({ melGlow: 1, uv: at(u, 0, .9), uvN: 4 }, {}) + cap2(1) + MA.sun(320, 90, 34, 1) + label(440, 352, 500, 262, "الميلانين", ORANGE, 1, 15); });
shot([8, 3], fly(DE, MID, 1.8), function (u, d, t) { return paper() + two({ melGlow: 1, uv: 1, uvN: 4 }, {}) + cap2(1) + MA.sun(320, 90, 34, 1) + G("", check(465, 470, 1.1, at(u, 1, .5), OLIVE), 1); });
// 9 · like a heavy curtain on the window… instead of a sheer one
shot(9, still(320, 393, 1), function (u, d, t) { return paper() + MA.windowPair(t, at(u, .1, .8), 0) + G("", T("ستارة تقيلة", 470, 640, 28, INK, 800), at(u, .4, .3)); });
shot([9, 2], still(320, 393, 1), function (u, d, t) { return paper() + MA.windowPair(t, 1, at(u, 0, .8)) + T("ستارة تقيلة", 470, 640, 28, INK, 800) + G("", T("ستارة شفافة", 170, 640, 28, INK, 800), at(u, .3, .3)); });
// 10 · fair skin lets through about three times these rays
shot(10, still(320, 393, 1), function (u, d, t) { return paper() + two({ melGlow: 1, uv: 1, uvN: 2 }, { uv: at(u, 0, 1.2), uvN: 6, pass: 1 }) + cap2(1) + MA.sun(320, 90, 34, 1); });
function bars(u) { var k1 = at(u, 0, .8), k2 = at(u, .3, .8), h1 = 300 * .24 / .24, h2 = 300 * .074 / .24;
  return '<path d="M120 620 H520" stroke="' + INK + '" stroke-width="3"/>' + R(170, 620 - h1 * k1, 110, h1 * k1, ORANGE, 2.4) + R(360, 620 - h2 * k2, 110, h2 * k2, "#a8674e", 2.4) +
    T("بيضا", 225, 660, 24, INK, 800) + T("سمرا", 415, 660, 24, INK, 800) + numBox("×3", 320, 230, at(u, .9, .3), 44, true); }
shot([10, 2], still(320, 393, 1), function (u, d, t) { return paper() + bars(u) + T("الأشعة اللي بتعدّي", 320, 140, 28, INK, 800); });
// 11 · and what else? — the dark block alone
shot(11, still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "dark" }) + T("؟", 320, 160, 110, ORANGE, 800); });
// 12 · the dermis of dark skin is often thicker… the cheeks have more fat, like a well-plumped pillow
shot(12, still(320, 393, 1), function (u, d, t) { var k = at(u, 0, 1); return paper() + two({ thick: 1 + .25 * k }, {}) + cap2(1) + measure(316, 362, 316, 362 + 210 * (1 + .25 * k), at(u, .5, .6)) + measure(12, 362, 12, 572, at(u, .5, .6)); });
shot([12, 2], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, 1); return paper() + two({ thick: 1.25, fat: 1 + .35 * k }, {}) + cap2(1) + label(420, 650, 300, 712, "دهون أكتر", OLIVE, at(u, .3, .5), 24); });
shot([12, 4], still(320, 393, 1), function (u, d, t) { return paper() + two({ thick: 1.25, fat: 1.35 }, {}) + cap2(1) + iconBox(510, 140, 150, MA.pillow(.75, u > .4), at(u, 0, .3)); });
// 13 · so the fine lines come years later — the two friends again
shot(13, still(320, 393, 1), function (u, d, t) { return paper() + clip(pair({ face: { mouth: "smile" } }, { age: .4 + .4 * at(u, .2, 1.2) })) + ageTag(175, 700, 1) + ageTag(470, 700, 1); }, { tr: "fade" });
shot([13, 1], still(320, 393, 1), function (u, d, t) { return paper() + clip(pair({ face: { mouth: "smile" } }, { age: .8 })) + ageTag(175, 700, 1) + ageTag(470, 700, 1) + tag("+ سنين", 470, 120, at(u, 0, .3), 28, OLIVE); });
// 14 · but wait… this melanin has a whole other face — "you", half in shadow
shot(14, still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", { face: { mouth: "neutral", brows: "raised" } }, 5.2, 360)); });
shot([14, 1], still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", { face: { mouth: "o", brows: "raised", eyes: 1.2 } }, 5.2, 360))  + G("", T("؟", 520, 200, 120, ORANGE, 800), at(u, .3, .3)); });
// 15 · the bio line: the drawing blurs, a phone comes up and a hand taps the link; 16 · back, the blur goes
function bioBG() { return paper() + clip(face("dark", { face: { mouth: "o", brows: "raised", eyes: 1.2 } }, 5.2, 360)); }
shot(15, still(320, 393, 1), function (u, d, t) { var b = at(u, 0, .5), ph = ease(clamp((u - .15) / .6)); return blurred(bioBG(), b) + G("translate(0 " + f(500 * (1 - ph)) + ")", MA.phone(320, 380, 1.4, { tap: 0 })) + pill(at(u, .6, .3)); });
shot([15, 2], still(320, 393, 1), function (u, d, t) { var tap = at(u, .35, .3); return blurred(bioBG(), 1) + MA.phone(320, 380, 1.4, { tap: tap }) + bioHand(u, tap) + pill(1); });
shot(16, still(320, 393, 1), function (u, d, t) { var b = 1 - at(u, 0, .6), go = at(u, 0, .5); return blurred(bioBG(), b) + G("translate(0 " + f(700 * go) + ")", MA.phone(320, 380, 1.4, { tap: 1 }) + bioHand(9, 1)); });
// 17 · any sun, heat or pimple… leaves a dark spot, and melasma
function trig(u) { return G("", MA.sun(90, 120, 30, 1), at(u, 0, .3)); }
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", {}, 5.2, 360)) + iconBox(100, 110, 120, MA.sun(0, 0, 24, 1), at(u, 0, .3)); });
shot([17, 1], still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", {}, 5.2, 360)) + iconBox(100, 110, 120, MA.sun(0, 0, 24, 1), 1) + iconBox(100, 250, 120, MA.flame(0, 4, .9), at(u, 0, .3)); });
shot([17, 2], still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", { pimple: at(u, 0, .4) }, 5.2, 360)) + iconBox(100, 110, 120, MA.sun(0, 0, 24, 1), 1) + iconBox(100, 250, 120, MA.flame(0, 4, .9), 1); });
var CHK = [250, 400, 2.0];
shot([17, 3], fly(MID, CHK, 1.8), function (u, d, t) { var k = at(u, .2, 1.2); return paper() + clip(face("dark", { pimple: 1 - k, spot: k }, 5.2, 360)); });
shot([17, 4], fly(CHK, MID, 1.8), function (u, d, t) { return paper() + clip(face("dark", { spot: 1, mel: at(u, .2, 1.4) }, 5.2, 360)) + label(410, 400, 560, 560, "كلف", "#7a4a2e", at(u, 1.2, .5), 30); });
// 18 · fair skin wrinkles faster… but its marks fade faster
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + clip(face("fair", { age: .3 + .6 * at(u, .2, 1.4) }, 5.2, 360)); }, { tr: "fade" });
shot([18, 2], still(320, 393, 1), function (u, d, t) { return paper() + clip(face("fair", { age: .9, red: 1 - at(u, .3, 1.6) }, 5.2, 360)) + tag("بتروح أسرع", 320, 90, at(u, 0, .3), 26, OLIVE); });
// 19 · no skin is better… each ages in her own way — the two friends, both smiling
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + clip(pair({ face: { mouth: "smile" }, mel: .6 }, { face: { mouth: "smile" }, age: .8 })); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return paper() + clip(pair({ face: { mouth: "smile" }, mel: .6 }, { face: { mouth: "smile" }, age: .8 })) + G("", '<path d="M120 690 H520" stroke="' + INK + '" stroke-width="3"/>' + T("=", 320, 160, 90, OLIVE, 800), at(u, 0, .4)); });
// 20 · many think dark skin needs no sunscreen… no — even on a cloudy day up to 80 % of the rays pass
shot(20, still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", { face: { mouth: "smile" } }, 4.6, 380)) + MA.tube(530, 520, .9) + G("", T("مش محتاجة؟", 160, 130, 30, INK, 800), at(u, .2, .3)); });
shot([20, 3], still(320, 393, 1), function (u, d, t) { return paper() + clip(face("dark", { face: { mouth: "smile" } }, 4.6, 380)) + MA.tube(530, 520, .9) + T("مش محتاجة؟", 160, 130, 30, INK, 800) + cross(160, 120, 2.6, at(u, 0, .2)) + G("", T("لأ", 160, 260, 70, ORANGE, 800), at(u, .05, .2)); });
shot([20, 4], still(320, 393, 1), function (u, d, t) { return paper() + MA.sun(400, 120, 44, 1) + MA.cloud(320, 230, 1.6 * at(u, 0, .5) + .01) + MA.rays(200, 440, 290, 560, at(u, .5, 1), 5, 0) + '<rect x="80" y="570" width="480" height="40" fill="#a8674e" stroke="' + INK + '" stroke-width="2.4"/>'; });
shot([20, 5], still(320, 393, 1), function (u, d, t) { return paper() + MA.sun(400, 120, 44, 1) + MA.cloud(320, 230, 1.6) + MA.rays(200, 440, 290, 560, 1, 5, 0) + '<rect x="80" y="570" width="480" height="40" fill="#a8674e" stroke="' + INK + '" stroke-width="2.4"/>' + numBox(Math.round(80 * at(u, 0, .9)) + "%", 320, 690, at(u, 0, .2), 40, true); });
// 21 · what to do? sunscreen SPF 30 every morning… a vitamin C serum under it
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + MA.sun(500, 120, 40, at(u, 0, .4)) + T("الصبح", 500, 220, 28, INK, 800) + G("", T("؟", 200, 250, 110, ORANGE, 800), at(u, 0, .3)); });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return paper() + MA.sun(500, 120, 40, 1) + T("الصبح", 500, 220, 28, INK, 800) + G("", MA.tube(190, 470, 1.4), at(u, 0, .4)); });
shot([21, 3], still(320, 393, 1), function (u, d, t) { return paper() + MA.sun(500, 120, 40, 1) + T("الصبح", 500, 220, 28, INK, 800) + MA.tube(190, 470, 1.4) + G("", MA.dropper(430, 470, 1.4, "C", "#d9973a"), at(u, 0, .4)) + G("", T("1", 430, 640, 34, OLIVE, 800) + T("2", 190, 640, 34, OLIVE, 800), at(u, .6, .3)); });
// 22 · retinol at night two or three times a week, after you ask the dermatologist (a woman doctor)… keep your face away from steam and heat
shot(22, still(320, 393, 1), function (u, d, t) { return paper() + MA.moon(500, 120, 40) + T("بالليل", 500, 220, 28, INK, 800) + G("", MA.dropper(240, 450, 1.4, "A", "#8a6a9a"), at(u, 0, .4)) + G("", T("ريتينول", 240, 640, 28, INK, 800), at(u, .2, .3)); });
shot([22, 1], still(320, 393, 1), function (u, d, t) { return paper() + MA.moon(500, 120, 40) + MA.dropper(240, 450, 1.1, "A", "#8a6a9a") + MA.calendarWeek(320, 680, 1.8 * at(u, 0, .4) + .01, u > .6 ? [1, 3, 5] : []); });
var DOC = { base: "doctor", tie: false, hair: "long", fem: true, colors: { shirt: "#cfe0ee", shirtD: "#a6bfd3", hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" } };
shot([22, 2], still(320, 393, 1), function (u, d, t) { return paper() + clip(MA.woman("dark", 320, 330, 4.2, { outfit: DOC, face: { mouth: "smile" } }).svg) + G("", tag("دكتورة جلدية", 320, 90, 1, 26, OLIVE), at(u, .2, .3)); });
shot([22, 4], still(320, 393, 1), function (u, d, t) { return paper() + MA.steamPot(320, 470, 1.8) + G("translate(500 200)", MA.flame(0, 0, 1.2), 1) + cross(320, 380, 3, at(u, .5, .5)); });
// 23 · the recap: the sun ages, melanin blocks, the thicker dermis delays the lines… but the price: spots come easier
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "dark", thick: 1.15, uv: 1, uvN: 4, melGlow: 1 }) + MA.sun(90, 80, 34, 1); });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "dark", thick: 1.15, uv: 1, uvN: 4, melGlow: 1 }) + MA.sun(90, 80, 34, 1) + callout("1", 150, 80, at(u, 0, .3), 20); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "dark", thick: 1.15, uv: 1, uvN: 4, melGlow: 1 }) + MA.sun(90, 80, 34, 1) + callout("1", 150, 80, 1, 20) + callout("2", 560, 345, at(u, 0, .3), 20); });
shot([23, 3], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "dark", thick: 1.15, uv: 1, uvN: 4, melGlow: 1 }) + MA.sun(90, 80, 34, 1) + callout("1", 150, 80, 1, 20) + callout("2", 560, 345, 1, 20) + callout("3", 560, 480, at(u, .3, .3), 20); });
shot([23, 5], still(320, 393, 1), function (u, d, t) { return paper() + blk(ONE.x, ONE.w, { type: "dark", thick: 1.15, uv: 1, uvN: 4, melGlow: 1, spot: at(u, .2, .8), spotX: .55 }) + MA.sun(90, 80, 34, 1) + callout("1", 150, 80, 1, 20) + callout("2", 560, 345, 1, 20) + callout("3", 560, 480, 1, 20) + callout("4", 380, 290, at(u, .6, .3), 20); });
// 24 · the odd fact: from your twenties on, your skin loses about 1 % of its collagen every year
function colGraph(k) {
  var x0 = 110, y0 = 600, W = 440, H = 330, d = "", n = 40; for (var i = 0; i <= n * clamp(k); i++) { var a = 20 + 40 * i / n, v = a < 20 ? 1 : 1 - (a - 20) * .01; d += (i ? " L" : "M") + f(x0 + W * i / n) + " " + f(y0 - H * v); }
  var s = '<path d="M' + x0 + ' ' + (y0 - H - 20) + ' V' + y0 + ' H' + (x0 + W + 10) + '" stroke="' + INK + '" stroke-width="3" fill="none"/>' + (d ? '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/>' : "");
  [20, 30, 40, 50, 60].forEach(function (a, i) { s += N(String(a), x0 + W * i / 4, y0 + 36, 22, INK); });
  s += N("100%", x0 - 12, y0 - H + 8, 18, MUTE, "end");
  return s + T("السن", x0 + W / 2, y0 + 80, 24, INK, 800) + T("الكولاجين", x0 - 10, y0 - H - 34, 24, OLIVE, 800, "end");
}
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + colGraph(0) + T("؟", 320, 330, 120, ORANGE, 800); });
shot([24, 1], still(320, 393, 1), function (u, d, t) { return paper() + colGraph(.5 * at(u, 0, 1.6)); });
shot([24, 3], still(320, 393, 1), function (u, d, t) { return paper() + colGraph(.5 + .5 * at(u, 0, 2.4)) + numBox("−1%", 440, 200, at(u, 0, .3), 40, true) + G("", T("كل سنة", 440, 270, 26, INK, 800), at(u, .2, .3)); });
// summary card art
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(150 -45) scale(.62)">' + MA.skinBlock(60, 200, 360, { type: "dark", thick: 1.1, uv: 1, uvN: 3, melGlow: 1 }).svg + '</g>' + MA.sun(110, 60, 26, 1) +
    callout("1", 200, 60, ease(u / .3)) + callout("2", 450, 92, ease(u / .3 - .5)) + callout("3", 450, 175, ease(u / .3 - 1)) + callout("4", 450, 240, ease(u / .3 - 1.5));
};
