window.CHUNKS = [[0.0, 0.5143], [0.0, 0.5349], [0.0, 0.449], [0.0, 0.4194], [0.0, 0.3922, 0.7647], [0.0, 0.4865], [0.0, 0.2424, 0.4848, 0.6667, 0.8333], [0.0, 0.4468, 0.8085], [0.0], [0.0, 0.3333, 0.7333], [0.0, 0.2414, 0.4253, 0.5517, 0.7126, 0.9195], [0.0], [0.0, 0.3175, 0.5556, 0.746], [0.0, 0.1884, 0.3623, 0.5507, 0.7101], [0.0, 0.2778, 0.5, 0.6852], [0.0, 0.5333], [0.0, 0.2676, 0.5775, 0.7887], [0.0], [0.0, 0.1618, 0.3235, 0.5441, 0.7794], [0.0, 0.1235, 0.3951, 0.5802, 0.7407, 0.9136], [0.0, 0.2255, 0.3235, 0.4608, 0.6275, 0.7941, 0.9118], [0.0, 0.3478, 0.587], [0.0], [0.0, 0.1852, 0.3086, 0.4321, 0.6173, 0.7901], [0.0, 0.3077, 0.4872, 0.6923, 0.9359], [0.0], [0.0, 0.6304]];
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

// ── «ليه الدُّش الدافي بينيّمك أسرع؟» — shots. Drawings in draw.js (WS.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds dead still on one drawing for several lines, then flies (eased ~1.8 s) in
// onto the part being talked about and later back out. The life is inside the drawing: water, steam, blood cells, heat.
var SKC = Object.assign({}, PERSON.colors);
var BARE = { base: "casual", colors: { socks: "#e0a98a" } };                       // after the shower: T-shirt, bare forearms and feet
var SHOWERED = { base: "casual", colors: { shirt: "#e0a98a", shirtD: "#c07f62", pants: "#e0a98a", pantsD: "#c07f62", socks: "#e0a98a" } };   // in the shower, behind the frosted glass
function br(t) { return (Math.sin(t * 1.7) + 1) / 2; }
function blink(t, ph) { return ((t + (ph || 0)) % 3.3) < .13 ? .05 : 1; }
var LASTJ = null;
// a man standing, front view. fl = floor line; o.face, o.arms, o.outfit, o.towel
function man(x, fl, s, t, o) {
  o = o || {}; var y = fl - 212 * s;
  var P = PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: o.outfit || BARE, breath: br(t), head: { tilt: (o.tilt || 0) + 1.5 * Math.sin(t * .9), turn: o.turn || 0 },
    face: Object.assign({ eyes: blink(t), brows: "neutral", mouth: "neutral" }, o.face || {}), arms: o.arms });
  LASTJ = P.joints; var s2 = P.svg;
  if (o.towel) { var a = P.joints.sh[0], b = P.joints.sh[1], hx = P.joints.head[0];   // a towel round the neck, both ends down the chest
    s2 += '<path d="M' + f(a[0] + 4 * s) + ' ' + f(a[1] - 6 * s) + ' Q' + f(hx) + ' ' + f(a[1] - 26 * s) + ' ' + f(b[0] - 4 * s) + ' ' + f(b[1] - 6 * s) + ' L' + f(b[0] - 14 * s) + ' ' + f(b[1] + 70 * s) + ' L' + f(b[0] - 34 * s) + ' ' + f(b[1] + 70 * s) + ' L' + f(hx + 10 * s) + ' ' + f(a[1] + 4 * s) + ' L' + f(hx - 10 * s) + ' ' + f(a[1] + 4 * s) + ' L' + f(a[0] + 34 * s) + ' ' + f(a[1] + 70 * s) + ' L' + f(a[0] + 14 * s) + ' ' + f(a[1] + 70 * s) + ' Z" fill="#f6f4ee" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M' + f(a[0] + 14 * s) + ' ' + f(a[1] + 60 * s) + ' h' + f(20 * s) + ' M' + f(b[0] - 34 * s) + ' ' + f(b[1] + 60 * s) + ' h' + f(20 * s) + '" stroke="' + BLUE + '" stroke-width="' + f(4 * s) + '"/>'; }
  return s2;
}
// the man in bed, flat on his back, head to the right (as «القيلولة»). o.eyes, o.brows, o.mouth
function sleeper(x, fl, t, o) {
  o = o || {}; var st = fl - 104;
  var P = PERSON.side({ x: x, y: st - 29, s: 1, dir: -1, rot: 90, outfit: BARE, breath: br(t * .8), head: { tilt: 0 },
    legs: [{ hip: 0, knee: 5, ankle: -12 }, { hip: 3, knee: 8, ankle: -8 }], arms: [{ sh: -4, el: 135, wrist: 55 }, { sh: 4, el: 18 }],
    face: { eyes: o.eyes == null ? 0 : o.eyes, brows: o.brows || "neutral", mouth: o.mouth || "neutral" } });
  LASTJ = P.joints;
  return '<ellipse cx="' + f(P.joints.head[0] + 4) + '" cy="' + f(st - 8) + '" rx="46" ry="15" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + P.svg;
}
function bedScene(t, o) {   // the bed across the panel, the man in it; o.awake, o.blanket, o.hot (glow on the body)
  o = o || {}; var fl = 560, s = WS.bedSide(60, fl, 520) + sleeper(300, fl, t, { eyes: o.awake ? blink(t) : 0, brows: o.awake ? "worried" : "neutral", mouth: o.awake ? "frown" : "neutral" });
  if (o.blanket !== false) s += cover(fl, t);
  return s + '<path d="M-400 ' + fl + ' H1040" stroke="' + INK + '" stroke-width="2.4"/>';
}
// the blanket over the whole body up to the shoulders (arms under it), tented over the toes, a folded cuff at the chest; it rises with the breath
function cover(fl, t) {
  var b = 3 * br(t * .8), y0 = fl - 104;
  var top = [[64, y0 + 10], [78, y0 - 78], [100, y0 - 86], [122, y0 - 70], [170, y0 - 62], [240, y0 - 76], [300, y0 - 90 - b], [370, y0 - 96 - b], [430, y0 - 92 - b]];
  var d = "M" + top.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L");
  var sm = WS.line(top, "none", 0).match(/d="([^"]+)"/)[1];
  var body = '<path d="' + sm + ' L436 ' + f(y0 - 60) + ' L440 ' + f(y0 + 36) + ' Q250 ' + f(y0 + 44) + ' 60 ' + f(y0 + 36) + ' Z" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  var cuff = '<path d="M408 ' + f(y0 - 94 - b) + ' L432 ' + f(y0 - 92 - b) + ' L440 ' + f(y0 + 36) + ' L418 ' + f(y0 + 38) + ' Z" fill="#dbe4ea" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  var folds = WS.line([[150, y0 - 56], [160, y0 + 34]], "#3b5a70", 2) + WS.line([[260, y0 - 58], [268, y0 + 36]], "#3b5a70", 2) + WS.line([[350, y0 - 70 - b], [356, y0 + 36]], "#3b5a70", 2) + WS.line([[96, y0 - 80], [104, y0 + 30]], "#3b5a70", 2);
  return body + folds + cuff;
}
function zzz(x, y, t, sz) { sz = sz || 30; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * .45 + i / 3) % 1; s += G("", N("z", x + p * 40 + i * 4, y - p * 90, sz * (.6 + .5 * p), BLUE), Math.sin(p * Math.PI)); } return s; }
// the body's inside heat: an orange core over the trunk; o.core 0..1, o.limbs 0..1 (blood running to the hands and feet), o.out 0..1 (heat leaving)
function bodyHeat(J, s, t, o) {
  o = o || {}; var g = "", cx = (J.sh[0][0] + J.sh[1][0]) / 2, cy = lerp(J.sh[0][1], J.hip[0][1], .55);
  if (o.limbs) g += '<path d="M' + f(cx + 8 * s) + ' ' + f(cy - 38 * s) + ' c-10 -10 -22 -2 -14 10 l14 14 l14 -14 c8 -12 -4 -20 -14 -10 z" fill="' + WS.RED + '" stroke="' + INK + '" stroke-width="2" transform="translate(' + f(-cx * (s - 1) * 0) + ' 0)"/>';
  if (o.core) g += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(58 * s) + '" ry="' + f(120 * s) + '" fill="' + ORANGE + '" opacity="' + f(.32 * o.core * (.85 + .15 * Math.sin(t * 2.4))) + '" stroke="' + ORANGE + '" stroke-width="2.4" stroke-dasharray="8 6"/>';
  if (o.limbs) {
    var k = clamp(o.limbs), hc = [cx + 8 * s, cy - 50 * s], pv = [cx, J.hip[0][1] - 10 * s], wd = function (a, b, d) { return [lerp(a[0], b[0], .5) + d * s, lerp(a[1], b[1], .5)]; };
    var paths = [[hc, [J.sh[0][0] + 10 * s, J.sh[0][1] + 6 * s], wd(J.sh[0], J.el[0], 2), J.el[0], J.wr[0]], [hc, [J.sh[1][0] - 10 * s, J.sh[1][1] + 6 * s], wd(J.sh[1], J.el[1], -2), J.el[1], J.wr[1]],
      [hc, pv, [J.hip[0][0] + 4 * s, J.hip[0][1] + 10 * s], J.knee[0], J.ankle[0]], [hc, pv, [J.hip[1][0] - 4 * s, J.hip[1][1] + 10 * s], J.knee[1], J.ankle[1]]];
    paths.forEach(function (p, i) { var d = "M" + p.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L");
      g += '<path d="' + d + '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - k) + '" stroke="' + WS.RED + '" stroke-width="' + f(4.5 * s) + '" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>';
      if (k > .9) g += WS.cells(p, 5, .6, 3.6 * s, "#ef8b7a", i * .2);
      var e = p[p.length - 1]; g += '<circle cx="' + f(e[0]) + '" cy="' + f(e[1] + (i > 1 ? 14 * s : 26 * s)) + '" r="' + f(30 * s) + '" fill="' + ORANGE + '" opacity="' + f(.38 * clamp(k * 2 - 1) * (.85 + .15 * Math.sin(t * 3 + i))) + '"/>'; });
  }
  if (o.out) [J.wr[0], J.wr[1], J.ankle[0], J.ankle[1]].forEach(function (e, i) { g += WS.heatRise(e[0] + (i % 2 ? 24 : -24) * s, e[1] + (i > 1 ? 10 : 30) * s, 36 * s, o.out, 2, i % 2 ? 50 : -50); });
  return g;
}
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .38, sz, "#fbf8f1", 800)); }
function ring(x, y, r, col, t, sp) { var p = (t * (sp || .8)) % 1; return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * (1 + .9 * p)) + '" fill="none" stroke="' + col + '" stroke-width="4" opacity="' + f(.8 * (1 - p)) + '"/>'; }
function qmark(x, y, k, sz) { return G("", T("؟", x, y, sz || 130, ORANGE, 800), clamp(k)); }

// ── 4 · the rule: «قبل ما نشرح… قاعدة صغيرة» — a thermometer on a card, the rule tag
var CARD = [320, 393, 1];
shot(4, still(320, 393, 1), function (u, d, t) {
  return paper() + tag("قاعدة", 320, 170, at(u, .1, .4), 40, ORANGE) + WS.thermo(320, 250, 300, .62 + .03 * Math.sin(t * 2), ORANGE, 1.1) + ring(320, 591, 30, ORANGE, t) + G("", T("خليك فاكرها", 320, 720, 30, INK, 800), at(u, 1.4, .4));
});
// ── 5 · the inside of your body isn't the same temperature all day: the man, his core glowing
var MAN = { x: 320, fl: 712, s: 1.3 };
shot(5, still(320, 420, 1), function (u, d, t) {
  var s = paper() + man(MAN.x, MAN.fl, MAN.s, t, { face: { brows: "neutral", mouth: "neutral" } }) + bodyHeat(LASTJ, MAN.s, t, { core: at(u, .2, .6) });
  return s + label(340, 330, 520, 250, "من جوه", OLIVE, at(u, .6, .5), 24) + G("", WS.thermo(80, 180, 160, .55 + .2 * Math.sin(t * 1.4), ORANGE, .8), at(u, .9, .4));
});
// ── 6 · from an hour or two before bedtime it falls, about a degree — the night curve
var GR = [70, 230, 520, 380];
function graph(o) { return WS.coreTemp(GR[0], GR[1], GR[2], GR[3], o); }
shot(6, still(330, 420, 1), function (u, d, t) { return paper() + T("حرارة جسمك من جوه", 330, 150, 26, INK, 800) + graph({ k: at(u, .1, 1.6), bed: at(u, .6, .4) }); });
shot([6, 2], still(330, 420, 1), function (u, d, t) { var k = .38 + .62 * at(u, 0, d + .3); return paper() + T("حرارة جسمك من جوه", 330, 150, 26, INK, 800) + graph({ k: k, bed: 1, dot: k, fill: 1 }); });
shot([6, 3], fly([330, 420, 1], [490, 470, 1.45], 1.8), function (u, d, t) { return paper() + T("حرارة جسمك من جوه", 330, 150, 26, INK, 800) + graph({ k: 1, bed: 1, fill: 1, drop: at(u, .4, 1) }); });
// ── 7 · the fall is the signal to your brain: let's sleep — brain, moon, the man in bed
shot(7, fly([490, 470, 1.45], [330, 420, 1], 1.8), function (u, d, t) { return paper() + T("حرارة جسمك من جوه", 330, 150, 26, INK, 800) + graph({ k: 1, bed: 1, fill: 1, drop: 1 }); });
shot([7, 1], still(320, 393, 1), function (u, d, t) {
  var k = at(u, .1, .5), p = (t * .9) % 1;
  return paper() + bedScene(t, { awake: false }) + zzz(430, 330, t, 34) + WS.brain(170, 210, 1.5, WS.mixc("#e3b6a8", "#a9bfd0", k)) + WS.moonIcon(500, 140, 40) +
    G("", '<circle cx="170" cy="210" r="' + f(70 + 60 * p) + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>', (1 - p) * k) + chip("يلا ننام", 170, 320, BLUE, at(u, .4, .3));
});
// ── 8 · so what does the warm shower do? — the bathroom, the shower running, steam
var BATH = { x: 40, fl: 720 };
function showerScene(u, t, o) {
  o = o || {}; var fl = BATH.fl, s = paper() + WS.bathroom(BATH.x, fl, 560);
  var body = man(330, fl, 1.25, t, { outfit: SHOWERED, face: { eyes: o.eyes == null ? .1 : o.eyes, mouth: "smile", brows: "raised" }, tilt: -4,
    arms: [{ to: [270, 420], hand: "relaxed", bend: 1 }, { to: [390, 420], hand: "relaxed", bend: -1 }] });
  var J = LASTJ, gy = J.sh[0][1] - 6;
  s += body + WS.showerHead(360, 120, t, o.on == null ? 1 : o.on, gy - 120);
  // the frosted glass door from the shoulders down: the body is only a soft shape behind it
  s += '<rect x="150" y="' + f(gy) + '" width="360" height="' + f(fl - gy) + '" fill="#e6eef0" opacity=".9" stroke="' + INK + '" stroke-width="2.6"/>' +
    '<path d="M180 ' + f(gy + 40) + ' l60 -30 M190 ' + f(gy + 90) + ' l110 -60 M420 ' + f(gy + 260) + ' l70 -40" stroke="#fbfdfd" stroke-width="5" stroke-linecap="round" opacity=".9"/>' + R(500, gy + 120, 10, 90, "#c9cdd0", 2, 4);
  for (var i = 0; i < 12; i++) { var q = (t * .25 + i / 12) % 1, xx = 170 + (i * 53) % 320, yy = gy + 30 + q * (fl - gy - 60); s += '<ellipse cx="' + f(xx) + '" cy="' + f(yy) + '" rx="3" ry="5" fill="' + WS.WATER + '" opacity=".75"/>'; }   // drops running down the glass
  return s + WS.steam(330, gy - 40, 300, o.steam == null ? 1 : o.steam, t);
}
shot(8, still(320, 393, 1), function (u, d, t) { return showerScene(u, t, { steam: at(u, .2, 1) }) + qmark(560, 250, at(u, .2, .3), 110); }, { tr: "fade" });
// ── 9 · the water, 40 to 42 degrees, warms your skin — the thermometer, then into the skin
shot(9, still(320, 393, 1), function (u, d, t) { return showerScene(u, t) + iconBox(130, 150, 170, WS.thermo(0, -62, 90, .4 + .45 * at(u, .3, 1.2), ORANGE, 1) + '', at(u, 0, .3)) + numBox("40–42°", 130, 285, at(u, .6, .3), 24); });
var SK = { x: 70, y: 320, w: 470 }, SKV = [330, 430, 1];
shot([9, 2], still(SKV[0], SKV[1], SKV[2]), function (u, d, t) { return paper() + WS.skinCut(SK.x, SK.y, SK.w, { water: 1, warm: at(u, .2, d), labels: at(u, .3, .6) }); });
// ── 10 · the body widens the vessels under the skin… especially in the hands and feet, and sends them a lot of blood
shot(10, fly(SKV, [330, 560, 1.7], 1.8), function (u, d, t) { return paper() + WS.skinCut(SK.x, SK.y, SK.w, { water: 1, warm: 1, flow: 1, dil: at(u, .6, 2) }); });
shot([10, 2], still(320, 420, 1), function (u, d, t) {   // the whole man: blood running out to the hands and feet
  return paper() + man(MAN.x, MAN.fl, MAN.s, t, {  }) + bodyHeat(LASTJ, MAN.s, t, { core: 1, limbs: at(u, .1, 1.6) });
});
var HAND = [320, 520, 1.15];
shot([10, 4], still(320, 393, 1), function (u, d, t) { return paper() + WS.handArt(HAND[0], HAND[1], HAND[2], { k: at(u, .1, 1.4), flow: 1 }) + label(254, 465, 120, 640, "شرايين الإيد", OLIVE, at(u, .5, .5), 26); });
shot([10, 5], still(320, 393, 1), function (u, d, t) { return paper() + WS.handArt(HAND[0], HAND[1], HAND[2], { k: 1, flow: 1, glow: .3 * at(u, 0, 1) }) + label(254, 465, 120, 640, "شرايين الإيد", OLIVE, 1, 26) + arrow(320, 760, 320, 690, WS.RED, 6, at(u, .1, .5)); });
// ── 11 · so what difference does that make? — the hand held, a question mark
shot(11, fly([320, 393, 1], [320, 360, .82], 1.8), function (u, d, t) { return paper() + WS.handArt(HAND[0], HAND[1], HAND[2], { k: 1, flow: 1, glow: .3 }) + qmark(560, 220, at(u, .1, .3), 140); });
// ── 12 · out of the shower, that blood gives its heat away, out of the hands and feet
shot(12, still(320, 420, 1), function (u, d, t) {
  return paper() + man(MAN.x, MAN.fl, MAN.s, t, { face: { mouth: "smile", eyes: blink(t) } }) + bodyHeat(LASTJ, MAN.s, t, { core: 1, limbs: 1 }) + G("", WS.showerIcon(560, 150, 1.1), 1 - at(u, .3, .6));
});
shot([12, 2], still(320, 420, 1), function (u, d, t) { return paper() + man(MAN.x, MAN.fl, MAN.s, t, { face: { mouth: "smile", eyes: blink(t) } }) + bodyHeat(LASTJ, MAN.s, t, { core: 1 - .4 * at(u, .5, d), limbs: 1, out: at(u, 0, .8) }); });
shot([12, 3], fly([320, 420, 1], [380, 520, 1.6], 1.8), function (u, d, t) { return paper() + man(MAN.x, MAN.fl, MAN.s, t, { face: { mouth: "smile", eyes: blink(t) } }) + bodyHeat(LASTJ, MAN.s, t, { core: .6, limbs: 1, out: 1 }); });
// ── 13 · like a car's radiator: hot water runs through it, the air takes its heat
var RAD = [330, 420];
shot(13, still(320, 400, 1), function (u, d, t) { return paper() + WS.radiator(RAD[0], RAD[1], 1, t, { flow: 0 }) + label(180, 300, 120, 150, "الردياتير", OLIVE, at(u, .3, .5), 24) + iconBox(520, 130, 150, G("scale(.36)", carFront()), at(u, .1, .3)); });
shot([13, 2], still(320, 400, 1), function (u, d, t) { return paper() + WS.radiator(RAD[0], RAD[1], 1, t, { flow: 1 }) + label(180, 300, 120, 150, "الردياتير", OLIVE, 1, 24) + chip("مية سخنة", 110, 150, ORANGE, at(u, .1, .3)); });
shot([13, 4], still(320, 400, 1), function (u, d, t) { return paper() + WS.radiator(RAD[0], RAD[1], 1, t, { flow: 1, air: at(u, 0, .6), heat: at(u, .6, .8) }) + chip("مية سخنة", 110, 150, ORANGE, 1) + chip("هوا", 70, 460, BLUE, at(u, .1, .3)) + chip("أبرد", 540, 690, BLUE, at(u, .9, .3)); });
function carFront() {   // a small car from the front, the radiator grille lit
  return R(-150, -60, 300, 110, "#c9cdd0", 3, 26) + '<path d="M-110 -60 L-80 -130 H80 L110 -60 Z" fill="#dfe3e5" stroke="' + INK + '" stroke-width="3"/>' + R(-60, -20, 120, 50, ORANGE, 3, 6) +
    '<path d="M-50 -10 h100 M-50 0 h100 M-50 10 h100 M-50 20 h100" stroke="' + INK + '" stroke-width="2"/>' + C(-110, -10, 20, "#f6efe0", 3) + C(110, -10, 20, "#f6efe0", 3) + R(-140, 50, 50, 40, INK, 0, 6) + R(90, 50, 50, 40, INK, 0, 6);
}
// ── 14 · so the inside cools faster, and the brain gets the sleep signal early — the two curves
shot(14, still(330, 420, 1), function (u, d, t) { return paper() + T("حرارة جسمك من جوه", 330, 150, 26, INK, 800) + graph({ k: 1, bed: 1, fast: at(u, .2, 1.8), shower: at(u, 0, .4) }) + ring(WS.TX(21.5, GR[0], GR[2]), GR[1] - 34, 22, BLUE, t); });
shot([14, 2], fly([330, 420, 1], [270, 470, 1.45], 1.8), function (u, d, t) {
  var X = function (h) { return WS.TX(h, GR[0], GR[2]); };
  return paper() + T("حرارة جسمك من جوه", 330, 150, 26, INK, 800) + graph({ k: 1, bed: 1, fast: 1, shower: 1, dot: .27 + .2 * ((t * .25) % 1) }) + G("", WS.brain(X(22.6), 520, .7, "#a9bfd0") + chip("بدري", X(22.6), 600, BLUE, at(u, .6, .3), 18), at(u, .1, .4)) + arrow(X(23.6), 300, X(22.9), 300, BLUE, 5, at(u, .3, .4));
});
// ── 15 · why an hour and a half exactly, not right before bed? — the clock
shot(15, still(320, 393, 1), function (u, d, t) { return paper() + WS.clockFace(320, 380, 170, 90, at(u, .1, 1.6)) + numBox("90", 320, 640, at(u, 1.2, .3), 40) + T("دقيقة", 320, 700, 24, INK, 700) + qmark(560, 200, at(u, .3, .3), 120); });
// ── 16 · the bio line: the drawing blurs, a hand taps the link (the user's rule)
shot(16, still(320, 393, 1), function (u, d, t) {
  var tap = (u % 1.1) < .18 ? 1 : 0, k = at(u, .1, .4);
  var bg = '<filter id="wsBlur"><feGaussianBlur stdDeviation="' + f(7 * k) + '"/></filter><g filter="url(#wsBlur)" opacity="' + f(1 - .35 * k) + '">' + WS.clockFace(320, 380, 170, 90, 1) + numBox("90", 320, 640, 1, 40) + '</g>';
  var phone = R(190, 220, 260, 470, "#2f2a28", 3, 30) + R(204, 250, 232, 410, "#f4ecdb", 0, 10) + T("@إيه_الحكاية", 320, 320, 20, INK, 800) + R(240, 380, 160, 44, "#e9c440", 2, 22) + T("اللينك ↑", 320, 409, 20, INK, 800) +
    G("", '<circle cx="320" cy="402" r="' + f(30 + 30 * ((u % 1.1) / 1.1)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>', 1 - (u % 1.1) / 1.1);
  var hand = PERSON.hand([360, 500 + 10 * tap], -Math.PI / 2 - .3, "point", 1, 3.4, SKC);
  return paper() + bg + G("translate(0 " + f(60 * (1 - k)) + ")", phone + hand, k) + chip("اللينك في البايو ↑", 320, 150, "#e9c440", at(u, .3, .3), 26).replace(/fill="#fbf8f1"/, 'fill="' + INK + '"');
});
// ── 17 · back to the hour and a half
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + WS.clockFace(320, 380, 170, 90, 1) + numBox("90", 320, 640, 1, 40) + T("دقيقة", 320, 700, 24, INK, 700); });
// ── 18 · the cooling takes time: sleep straight out of the shower and you're still warm
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + WS.clockFace(320, 380, 170, 90, 1) + numBox("90", 320, 640, 1, 40) + T("دقيقة", 320, 700, 24, INK, 700) + WS.heatRise(320, 180, 200, .3 + .2 * Math.sin(t), 3) + chip("التبريد بياخد وقت", 320, 150, BLUE, at(u, .1, .3)); });
shot([18, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + bedScene(t, { awake: true }) + WS.thermo(530, 120, 190, .85 + .03 * Math.sin(t * 3), ORANGE, .9) + ring(530, 300, 22, ORANGE, t) + WS.heatRise(300, 400, 240, 1, 5) + G("", WS.showerIcon(110, 150, 1.2), at(u, 0, .3)) + arrow(170, 160, 240, 230, INK, 4, at(u, .2, .4));
});
shot([18, 4], fly([320, 393, 1], [410, 360, 1.35], 1.8), function (u, d, t) { return paper() + bedScene(t, { awake: true }) + WS.thermo(530, 120, 190, .85 + .03 * Math.sin(t * 3), ORANGE, .9) + ring(530, 300, 22, ORANGE, t) + WS.heatRise(300, 400, 240, 1, 5) + chip("لسه دافي", 300, 230, ORANGE, at(u, 0, .3)) + cross(120, 200, 1.1, at(u, .4, .5)); });
// ── 19 · 2019, the University of Texas: more than 5,000 studies in, only 17 through
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + numBox("2019", 320, 200, at(u, 0, .3), 50) + G("", T("جامعة تكساس", 320, 300, 34, INK, 800) + T("أوستن", 320, 345, 22, MUTE, 700), at(u, 1, .4)); });
var FUN = [320, 400];
shot([19, 2], still(320, 430, .95), function (u, d, t) { return paper() + WS.funnel(FUN[0], FUN[1], at(u, 0, 1.8), 0, t) + numBox(count(5322, at(u, .2, 1.4)), 320, 110, at(u, 0, .3), 36); });
shot([19, 4], fly([320, 430, .95], [320, 600, 1.3], 1.8), function (u, d, t) { return paper() + WS.funnel(FUN[0], FUN[1], 1, at(u, .4, d), t) + numBox("5,322", 320, 110, 1, 36) + ring(320, 380, 60, ORANGE, t, .6) + (at(u, .4, d) > .05 ? numBox(String(Math.max(1, Math.round(17 * at(u, .4, d)))), 320, 760, 1, 40) : ""); });
// ── 20 · a warm shower 1–2 hours before bed: asleep about 10 minutes sooner, best at an hour and a half
var TL = { x: 60, y: 330, w: 520 };
function timeline(u, o) {   // hours before bedtime, right to left: the bed at the right end (RTL reading: now ← bed)
  o = o || {}; var X = function (h) { return TL.x + TL.w - h / 3 * TL.w; }, s = "";
  s += line2([[TL.x, TL.y], [TL.x + TL.w, TL.y]], INK, 4) + WS.bedIcon(X(0), TL.y - 40, 1);
  [0, 1, 2, 3].forEach(function (h) { s += line2([[X(h), TL.y - 10], [X(h), TL.y + 10]], INK, 3) + T(h ? h + " س" : "النوم", X(h), TL.y + 40, 20, INK, 800); });
  if (o.win) s += '<rect x="' + f(X(2)) + '" y="' + f(TL.y - 26) + '" width="' + f((X(1) - X(2)) * clamp(o.win)) + '" height="52" fill="' + ORANGE + '" opacity=".3" stroke="' + ORANGE + '" stroke-width="2"/>';
  if (o.best) s += G("", WS.showerIcon(X(1.5), TL.y - 70, 1) + line2([[X(1.5), TL.y - 40], [X(1.5), TL.y + 24]], BLUE, 4) + chip("ساعة ونص", X(1.5), TL.y + 85, BLUE, o.best) + ring(X(1.5), TL.y, 24, BLUE, window.__t), clamp(o.best));
  return s;
}
function line2(p, c, w) { return WS.line(p, c, w); }
shot(20, still(320, 393, 1), function (u, d, t) { return paper() + timeline(u, { win: at(u, .8, 1.2) }) + G("", WS.showerIcon(170, 220, 1.1), at(u, .1, .3)); });
shot([20, 3], still(320, 393, 1), function (u, d, t) {   // two clocks: falling asleep, without and with the shower
  var k = at(u, .2, 1.4);
  return paper() + timeline(u, { win: 1 }) + WS.clockFace(180, 600, 80, 30, .2 + .8 * k, MUTE) + WS.clockFace(460, 600, 80, 20, .2 + .8 * k, BLUE) + T("من غير", 180, 725, 20, MUTE, 800) + T("بالدُّش", 460, 725, 20, BLUE, 800) + T("وقت ما تنام", 320, 500, 24, INK, 800) + chip("10 دقايق أسرع", 460, 770, BLUE, at(u, 1.4, .3));
});
shot([20, 5], fly([320, 393, 1], [320, 400, 1.5], 1.8), function (u, d, t) { return paper() + timeline(u, { win: 1, best: at(u, .2, .4) }) + WS.clockFace(180, 600, 80, 30, 1, MUTE) + WS.clockFace(460, 600, 80, 20, 1, BLUE) + T("من غير", 180, 725, 20, MUTE, 800) + T("بالدُّش", 460, 725, 20, BLUE, 800) + T("وقت ما تنام", 320, 500, 24, INK, 800) + chip("10 دقايق أسرع", 460, 770, BLUE, 1); });
// ── 21 · many think the secret is that the shower warms you. No.
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + showerScene(u, t, { eyes: .1 }) + G("", R(130, 30, 300, 96, PAPER, 2.4, 10) + T("السر إنه بيدفّيك؟", 280, 92, 30, INK, 800), at(u, .2, .3)) + cross(510, 80, 1.2, at(u, Math.max(.6, LN[21].end - LN[21].start - 1), .5)); });
// ── 22 · the secret is that it lets you cool afterwards
shot(22, still(320, 393, 1), function (u, d, t) {
  return paper() + WS.thermo(220, 200, 300, .85 - .45 * at(u, .1, d), WS.mixc(ORANGE, BLUE, at(u, .1, d)), 1.1) + arrow(380, 260, 380, 520, BLUE, 8, at(u, .2, .6)) + chip("بيبرّدك بعده", 430, 640, BLUE, at(u, .6, .3)) + check(500, 200, 1.4, at(u, .9, .4));
});
// ── 23 · bottom line: warm shower → blood to the hands and feet → the heat goes out → the body cools and sleeps
shot(23, still(320, 393, 1), function (u, d, t) { return showerScene(u, t) + callout("1", 560, 150, at(u, 1.0, .3), 26); });
shot([23, 2], still(320, 420, 1), function (u, d, t) { return paper() + man(MAN.x, MAN.fl, MAN.s, t, { face: { mouth: "smile", eyes: blink(t) } }) + bodyHeat(LASTJ, MAN.s, t, { core: 1, limbs: at(u, 0, 1) }) + callout("1", 560, 150, 1, 26) + callout("2", 560, 220, at(u, .3, .3), 26); });
shot([23, 4], still(320, 420, 1), function (u, d, t) { return paper() + man(MAN.x, MAN.fl, MAN.s, t, { face: { mouth: "smile", eyes: blink(t) } }) + bodyHeat(LASTJ, MAN.s, t, { core: .6, limbs: 1, out: 1 }) + callout("1", 560, 150, 1, 26) + callout("2", 560, 220, 1, 26) + callout("3", 560, 290, at(u, .1, .3), 26); });
shot([23, 5], still(320, 393, 1), function (u, d, t) { return paper() + bedScene(t) + zzz(430, 330, t, 34) + WS.thermo(530, 120, 190, .35, BLUE, .9) + callout("4", 120, 150, at(u, .3, .3), 26); });
// ── 24 · the oddest: the strongest sign that you'll fall asleep soon is warm hands and feet
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + bedScene(t) + T("والأغرب…", 320, 150, 34, ORANGE, 800); });
shot([24, 2], still(320, 393, 1), function (u, d, t) {
  var s = paper() + bedScene(t), J = LASTJ, k = at(u, .2, 1);
  [J.wrist, [J.wrist[0] - 34, J.wrist[1] + 4], [(J.ankle[0] + J.toe[0]) / 2, (J.ankle[1] + J.toe[1]) / 2], [(J.ankle[0] + J.toe[0]) / 2 + 10, (J.ankle[1] + J.toe[1]) / 2 + 16]].forEach(function (e, i) { s += '<circle cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" r="' + f(28 + 9 * Math.sin(t * 3 + i)) + '" fill="' + ORANGE + '" opacity="' + f(.45 * k) + '"/>'; });
  return s + chip("إيد ورجل دافية", 320, 200, ORANGE, at(u, .6, .3));
});
shot([24, 4], fly([320, 393, 1], [320, 470, 1.3], 1.8), function (u, d, t) {
  var s = paper() + bedScene(t), J = LASTJ;
  [J.wrist, [J.wrist[0] - 34, J.wrist[1] + 4], [(J.ankle[0] + J.toe[0]) / 2, (J.ankle[1] + J.toe[1]) / 2], [(J.ankle[0] + J.toe[0]) / 2 + 10, (J.ankle[1] + J.toe[1]) / 2 + 16]].forEach(function (e, i) { s += '<circle cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" r="' + f(28 + 9 * Math.sin(t * 3 + i)) + '" fill="' + ORANGE + '" opacity=".45"/>'; });
  return s + zzz(430, 340, t, 30) + chip("نوم قريب", 320, 280, BLUE, at(u, .4, .3));
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the man in the shower → asleep. line 1: the clock, 90 minutes. line 2: the shower warms (thermometer up) but the body must cool (arrow down)
  var s = "";
  if (li === 0) s += iconBox(304, 170, 250, G("translate(-150 -120)", WS.showerHead(170, 60, t, 1, 180) + WS.steam(150, 200, 200, 1, t)), 1) + arrow(304, 310, 304, 380, ORANGE, 6, clamp((t - .4) / .6)) + G("translate(-6 150) scale(.92)", bedScene(t)) + zzz(430, 500, t, 40);
  if (li === 1) s += WS.showerIcon(150, 200, 2) + WS.clockFace(380, 360, 170, 90, clamp((t - LN[1].start) / 1.8)) + N("90", 380, 610, 50, ORANGE) + T("دقيقة", 380, 650, 22, INK, 700) + WS.bedIcon(140, 520, 2);
  if (li >= 2) { var k = clamp((t - LN[2].start) / 2.2);
    s += WS.thermo(170, 130, 320, .55 + .35 * clamp(k * 2), ORANGE, 1.1) + arrow(170, 120, 170, 60, ORANGE, 6, clamp(k * 2)) + T("الدُّش", 170, 560, 28, ORANGE, 800) + WS.heatRise(170, 110, 90, 1, 3) + ring(170, 503, 26, ORANGE, t);
    s += G("", WS.thermo(440, 130, 320, .7 - .3 * clamp(k * 2 - 1), BLUE, 1.1) + arrow(440, 60, 440, 120, BLUE, 6, clamp(k * 2 - 1)) + T("النوم", 440, 560, 28, BLUE, 800) + ring(440, 503, 26, BLUE, t, .6), clamp(k * 2 - .6)); }
  return s;
};
SCENE.bumper = function (u, t) { return WS.showerHead(100, 60, t, 1, 120); };
SCENE.outro = function (svg, u, t) {
  var X = function (h) { return WS.TX(h, 30, 540); };
  return WS.coreTemp(30, 30, 540, 210, { k: 1, bed: 1, fast: 1, shower: 1 }) + callout("1", X(21.5) - 30, 70, ease(u / .3)) + callout("2", X(22.2), 110, ease(u / .3 - .5)) + callout("3", X(23.2) + 6, 170, ease(u / .3 - 1)) + callout("4", X(26), 215, ease(u / .3 - 1.5));
};
