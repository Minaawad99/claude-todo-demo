window.CHUNKS = [[0.0, 0.2982, 0.614], [0.0, 0.5882], [0.0, 0.4348], [0.0, 0.4194], [0.0, 0.3922, 0.7647], [0.0, 0.2048, 0.4337, 0.6867, 0.8554], [0.0, 0.2917, 0.8125], [0.0], [0.0, 0.3469, 0.7347], [0.0, 0.3333, 0.6833], [0.0, 0.3393, 0.6786], [0.0, 0.2745, 0.7059], [0.0, 0.6429], [0.0, 0.4595], [0.0, 0.3333, 0.6491], [0.0, 0.3265, 0.6531], [0.0, 0.4762, 0.8333], [0.0, 0.3049, 0.5, 0.7683], [0.0, 0.5], [0.0, 0.1477, 0.3636, 0.6705, 0.8068], [0.0, 0.2586, 0.5345], [0.0, 0.1304, 0.4348, 0.6522], [0.0, 0.5319], [0.0, 0.2222, 0.3889, 0.5222, 0.8], [0.0, 0.2727, 0.6364], [0.0, 0.6304]];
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

// ── «العلاقة الحميمية بتحرق كام سعرة؟» — shots. People from the shared person kit (a husband in home clothes, a wife in the
// kit's «woman» outfit), always standing and fully clothed: the topic is told through the study's tools (the armband, the
// stopwatch, the treadmill, the bars), never shown. Camera: the «طب إزاي؟» move: still frames, a few eased flies (fly()).
// Life in each drawing: flames flicker, the heart beats, the belt runs, people breathe and blink.
var RED = "#c8553f", REDD = "#8c3a2b", YEL = "#e9b949", BANANA = "#e8c547", BAND = "#4b4f57";
var FULL = [320, 393, 1];
var WCOL = Object.assign({}, PERSON.colors, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" }), WOF = { hair: "long", fem: true };
function blink(t, o) { return ((t + (o || 0)) * 1000) % 3400 < 130 ? .05 : 1; }
function brth(t, o) { return (Math.sin(t * 1.8 + (o || 0)) + 1) / 2; }
function beat(t, bpm) { return Math.pow(Math.max(0, Math.sin(t * (bpm || 70) / 60 * Math.PI * 2)), 6); }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.85) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .4, sz, "#fbf8f1", 800)); }
function Q(x, y, sz, k, col) { k = k == null ? 1 : k; if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(pop(k)) + ')', T("؟", 0, 0, sz || 140, col || ORANGE, 800)); }

// ── a person standing, front view: hip point from the floor line, breathing, a small sway, blinking
function standP(x, fl, s, t, o) {
  o = o || {}; var y = fl - 210 * s, ph = o.ph || 0;
  var q = { x: x, y: y, s: s, legs: "stand", outfit: o.outfit || (o.woman ? "woman" : "home"), breath: brth(t, ph),
    head: { tilt: (o.tilt || 0) + 2 * Math.sin(t * 1.1 + ph), turn: o.turn || 0 },
    face: Object.assign({ eyes: blink(t, ph), brows: "neutral", mouth: "smile", look: [0, 0] }, o.face || {}) };
  if (o.arms) q.arms = o.arms;
  return PERSON.front(q);
}
// husband (viewer left) and wife (viewer right) holding hands between them
function couple(cx, fl, s, t, o) {
  o = o || {}; var mx = cx - 64 * s, wx = cx + 64 * s, y = fl - 210 * s, hp = [cx, y + 6 * s];
  var m = standP(mx, fl, s, t, { turn: .25, face: o.mface, arms: [{ to: [mx - 52 * s, y + 14 * s], hand: "relaxed", bend: -1 }, { to: hp, hand: "relaxed", bend: 1 }] });
  var w = standP(wx, fl, s, t, { woman: true, ph: 1.7, turn: -.25, face: o.wface, arms: [{ to: hp, hand: "relaxed", bend: -1 }, { to: [wx + 52 * s, y + 14 * s], hand: "relaxed", bend: 1 }] });
  return { svg: m.svg + w.svg, m: m.joints, w: w.joints };
}
// walking in profile (naps' walker): ph = phase, the lower foot on the line y
function walker(x, y, s, ph, right, opt) {
  opt = opt || {};
  var o = Object.assign({ x: x, s: s, dir: right ? 1 : -1, lean: opt.lean || 3, outfit: opt.outfit || "casual", breath: (Math.sin(ph * .5) + 1) / 2,
    face: { eyes: opt.eyes == null ? 1 : opt.eyes, brows: opt.brows || "neutral", mouth: opt.mouth || "neutral" } }, PERSON.walkPose(ph, opt.amp == null ? 1 : opt.amp));
  o.y = PERSON.sideHipY(o, y); return PERSON.side(o).svg;
}
// a small head for the crowd of couples
function headIcon(x, y, s, woman, t, ph) {
  var c = woman ? WCOL : PERSON.colors;
  return PERSON.head([x, y + 1.5 * Math.sin(t * 1.6 + ph)], s, 3 * Math.sin(t * 1.1 + ph), { face: { eyes: blink(t, ph), mouth: "smile" }, _of: woman ? WOF : {} }, c);
}

// ── the calorie flame: an ink-outlined flame that flickers (k: 0..1 grows it in)
function flame(x, y, s, t, k) {
  k = k == null ? 1 : pop(k); if (k <= 0) return ""; var w = 1 + .07 * Math.sin(t * 9.1), h = 1 + .06 * Math.sin(t * 7.3 + 1), sk = 4 * Math.sin(t * 5.3);
  var out = "M0 0 C-36 0 -44 -32 -28 -60 C-20 -74 -16 -88 -18 -106 C4 -94 24 -74 28 -52 C33 -62 31 -72 27 -82 C46 -62 44 -18 0 0 Z";
  var inn = "M0 -6 C-18 -6 -22 -24 -12 -40 C-6 -50 -4 -58 -6 -68 C8 -58 16 -46 16 -32 C24 -26 20 -6 0 -6 Z";
  return G('translate(' + f(x) + ' ' + f(y) + ') skewX(' + f(sk) + ') scale(' + f(s * k * w) + ' ' + f(s * k * h) + ')', P(out, ORANGE, 2.6) + P(inn, YEL, 1.8));
}
// the heart, cut open the way «طب إزاي؟» v17 draws it: red body, four dark chambers, the aorta (red) and the vena cava (blue)
function heart(x, y, s, t, bpm) {
  var b = beat(t, bpm), sc = s * (1 + .06 * b);
  var tube = function (d, col, w) { return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + (w + 5) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"/>'; };
  var g = tube("M66 -40 C70 -80 72 -110 74 -138", BLUE, 26) + tube("M-12 -60 C-14 -120 50 -150 52 -96", RED, 30);
  g += P("M0 96 C-64 64 -116 22 -110 -36 C-104 -84 -52 -100 -14 -72 C12 -100 74 -100 100 -58 C122 -16 84 52 0 96 Z", RED, 2.6);
  g += '<path d="M0 96 C-64 64 -116 22 -110 -36" stroke="' + REDD + '" stroke-width="7" fill="none" opacity=".35"/>';
  g += '<ellipse cx="-50" cy="-34" rx="26" ry="20" fill="' + REDD + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="44" cy="-36" rx="24" ry="19" fill="' + REDD + '" stroke="' + INK + '" stroke-width="1.6"/>';
  g += '<ellipse cx="-36" cy="22" rx="24" ry="32" fill="' + REDD + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="32" cy="22" rx="22" ry="34" fill="' + REDD + '" stroke="' + INK + '" stroke-width="1.6"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc) + ')', g);
}
// the study's armband (a SenseWear-type monitor, worn on the back of the upper arm): grey body, strap, a blinking light
function band(cx, cy, ang, s, t) {
  var led = (t * 1000) % 1400 < 220;
  return G('translate(' + f(cx) + ' ' + f(cy) + ') rotate(' + f(ang) + ') scale(' + f(s) + ')',
    R(-17, -26, 34, 52, "#2f3238", 1.6, 4) + R(-13, -20, 26, 40, BAND, 1.8, 7) + '<circle cx="0" cy="-10" r="3.2" fill="' + (led ? "#7fd36b" : "#3d5a37") + '" stroke="' + INK + '" stroke-width="1"/>' +
    '<path d="M-6 6 H6 M-6 11 H6" stroke="#8b8f97" stroke-width="1.6"/>');
}
// the armband, big and cut open: three sensors under it
function bandBig(x, y, s, t, k1, k2, k3) {
  var g = R(-160, -70, 320, 140, "#2f3238", 2.4, 26) + R(-140, -56, 280, 112, BAND, 2, 22);
  var led = (t * 1000) % 1400 < 220; g += '<circle cx="112" cy="-30" r="7" fill="' + (led ? "#7fd36b" : "#3d5a37") + '" stroke="' + INK + '" stroke-width="1.4"/>';
  var win = function (wx, inner, k) { return k > 0 ? G("", R(wx - 38, -36, 76, 72, "#eef0f2", 1.8, 10) + inner, clamp(k * 3)) : ""; };
  var mv = Math.sin(t * 6) * 6;
  g += win(-90, arrow(-110 + mv, 0, -70 + mv, 0, ORANGE, 4) + arrow(-70 + mv, 0, -110 + mv, 0, ORANGE, 4), k1);
  var lv = .5 + .25 * Math.sin(t * 2);
  g += win(0, '<rect x="-7" y="-28" width="14" height="44" rx="7" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.6"/><circle cx="0" cy="20" r="10" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/><rect x="-3" y="' + f(14 - 38 * lv) + '" width="6" height="' + f(38 * lv) + '" fill="' + ORANGE + '"/>', k2);
  var dr = function (dx, dy, ph) { var yy = dy + ((t * 18 + ph) % 16); return '<path d="M' + f(dx) + ' ' + f(yy - 14) + ' C' + f(dx - 9) + ' ' + f(yy - 2) + ' ' + f(dx - 8) + ' ' + f(yy + 6) + ' ' + f(dx) + ' ' + f(yy + 6) + ' C' + f(dx + 8) + ' ' + f(yy + 6) + ' ' + f(dx + 9) + ' ' + f(yy - 2) + ' ' + f(dx) + ' ' + f(yy - 14) + ' Z" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="1.2"/>'; };
  g += win(90, dr(78, -10, 0) + dr(100, -2, 8), k3);
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g);
}
// a stopwatch with a sweeping hand
function stopwatch(x, y, r, t, k, sweep) {
  k = k == null ? 1 : pop(k); if (k <= 0) return ""; var a = (sweep == null ? t * 1.2 : sweep) - Math.PI / 2, g = "";
  g += R(-12, -r - 22, 24, 14, "#8b8f97", 1.8, 3) + '<circle r="' + r + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/><circle r="' + (r - 10) + '" fill="none" stroke="' + INK + '" stroke-width="1"/>';
  for (var i = 0; i < 12; i++) { var b = i * Math.PI / 6; g += '<path d="M' + f(Math.cos(b) * (r - 10)) + ' ' + f(Math.sin(b) * (r - 10)) + ' L' + f(Math.cos(b) * (r - 22)) + ' ' + f(Math.sin(b) * (r - 22)) + '" stroke="' + INK + '" stroke-width="2.4"/>'; }
  g += '<path d="M0 0 L' + f(Math.cos(a) * (r - 18)) + ' ' + f(Math.sin(a) * (r - 18)) + '" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/><circle r="6" fill="' + INK + '"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', g);
}
// a banana, a medium one (about 18 cm, ~105 kcal)
function banana(x, y, s, rot) {
  var g = P("M-120 -10 C-80 60 60 70 118 -6 C124 -14 130 -16 134 -10 C110 40 60 74 0 74 C-60 74 -110 40 -128 -6 Z", BANANA, 2.6) +
    '<path d="M-110 4 C-60 56 60 60 112 6" stroke="#c9a43a" stroke-width="3" fill="none"/>' + P("M128 -12 L146 -30 L152 -24 L136 -6 Z", "#7a6a3a", 2) + P("M-128 -6 L-138 2 L-132 10 L-122 2 Z", "#4a3b25", 1.6);
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')', g);
}
// the treadmill, side view: deck and belt (its marks run backwards), rollers, upright, console and handrail
function treadmill(x, fl, s, t, run) {
  var g = "", bx = -200, bw = 400, off = run ? (t * 120) % 40 : 0;
  g += P("M" + (bx + bw - 30) + " -40 L" + (bx + bw + 30) + " -300 L" + (bx + bw + 52) + " -296 L" + (bx + bw + 6) + " -36 Z", "#8b8f97", 2.2);
  g += R(bx + bw - 20, -330, 90, 46, "#3a3e46", 2.2, 6) + R(bx + bw - 6, -322, 60, 24, "#7fa6b5", 1.4, 3);
  g += '<path d="M' + (bx + bw + 10) + ' -260 L' + (bx + bw - 110) + ' -240" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="M' + (bx + bw + 10) + ' -260 L' + (bx + bw - 110) + ' -240" stroke="#8b8f97" stroke-width="5" stroke-linecap="round"/>';
  g += R(bx - 10, -44, bw + 30, 30, "#5b5f66", 2.4, 14) + R(bx, -48, bw + 10, 10, "#2f3238", 1.8, 5);
  for (var m = -off; m < bw + 10; m += 40) g += '<path d="M' + f(bx + m + 6) + ' -47 v7" stroke="#8b8f97" stroke-width="2"/>';
  g += '<circle cx="' + (bx + 8) + '" cy="-30" r="12" fill="#8b8f97" stroke="' + INK + '" stroke-width="2"/><circle cx="' + (bx + bw + 4) + '" cy="-30" r="12" fill="#8b8f97" stroke="' + INK + '" stroke-width="2"/>';
  g += R(bx - 10, -16, 30, 16, "#3a3e46", 1.8, 3) + R(bx + bw - 10, -16, 30, 16, "#3a3e46", 1.8, 3);
  return G('translate(' + f(x) + ' ' + f(fl) + ') scale(' + f(s) + ')', g);
}
function floor(fl) { return '<path d="M-200 ' + fl + ' H840" stroke="' + INK + '" stroke-width="2.4"/><rect x="-200" y="' + fl + '" width="1040" height="400" fill="#e3d7bd"/><rect x="-200" y="' + fl + '" width="1040" height="400" fill="url(#hatch)" opacity=".35"/>'; }
// a bar of a bar chart that grows (k), its value on top
function bar(x, base, w, h, col, k, txt) {
  k = clamp(k); if (k <= 0) return ""; var hh = h * ease(k);
  return R(x - w / 2, base - hh, w, hh, col, 2.4) + '<rect x="' + f(x - w / 2) + '" y="' + f(base - hh) + '" width="' + w + '" height="' + f(hh) + '" fill="url(#hatch)" opacity=".25"/>' + (txt ? G("", N(txt, x, base - hh - 16, 44), clamp(k * 2 - 1)) : "");
}
// small icons for the analogy boxes
function icScale(t, k) { var a = -.6 + .1 * Math.sin(t * 3) + 1.1 * (k == null ? .5 : k); return R(-44, -40, 88, 80, "#e9e6df", 2.2, 14) + '<path d="M-26 -14 A26 26 0 0 1 26 -14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><path d="M0 -14 L' + f(Math.sin(a) * 22) + ' ' + f(-14 - Math.cos(a) * 22) + '" stroke="' + ORANGE + '" stroke-width="3" stroke-linecap="round"/>' + R(-30, 8, 22, 20, "#d8d4cb", 1.4, 4) + R(8, 8, 22, 20, "#d8d4cb", 1.4, 4); }
function icCake(t) { var s = R(-44, -6, 88, 44, "#e9c9a8", 2.2, 4) + R(-44, -6, 88, 12, "#f4ecdb", 1.6, 4); for (var i = -1; i <= 1; i++) s += R(i * 24 - 4, -30, 8, 24, "#7fa6b5", 1.4, 2) + flame(i * 24, -32, .14, t + i, 1); return s; }
function icDumbbell(t) { var b = 2 * Math.sin(t * 2.2); return G('translate(0 ' + f(b) + ')', '<path d="M-30 0 H30" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/><path d="M-30 0 H30" stroke="#8b8f97" stroke-width="5"/>' + R(-48, -24, 16, 48, "#3a3e46", 2, 3) + R(32, -24, 16, 48, "#3a3e46", 2, 3) + R(-58, -16, 10, 32, "#5b5f66", 2, 2) + R(48, -16, 10, 32, "#5b5f66", 2, 2)); }
function icCamera() { return R(-44, -22, 88, 56, "#3a3e46", 2.2, 8) + R(-18, -32, 36, 12, "#3a3e46", 2, 3) + '<circle cy="6" r="20" fill="#7fa6b5" stroke="' + INK + '" stroke-width="2.4"/><circle cy="6" r="9" fill="#2f3238"/>'; }
function cal(days, k) {   // a month calendar: 30 days, crossed off as the days go (days 0..30)
  var s = R(-60, -54, 120, 112, "#fbf8f1", 2.2, 6) + R(-60, -54, 120, 24, ORANGE, 2.2, 6) + '<path d="M-36 -62 V-46 M36 -62 V-46" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' + T("شهر", 0, -36, 15, "#fbf8f1", 800);
  for (var i = 0; i < 30; i++) { var cx = -48 + (i % 6) * 19, cy = -14 + Math.floor(i / 6) * 15; s += i < days ? '<path d="M' + (cx - 4) + ' ' + (cy - 4) + ' l8 8 M' + (cx + 4) + ' ' + (cy - 4) + ' l-8 8" stroke="' + ORANGE + '" stroke-width="2"/>' : '<circle cx="' + cx + '" cy="' + cy + '" r="2" fill="' + MUTE + '"/>'; }
  return s;
}
// the university: a stone front with columns and a pediment
function university(x, y, s) {
  var g = P("M-200 -170 L0 -250 L200 -170 Z", "#e6dcc4", 2.6) + R(-200, -170, 400, 24, "#d8ccae", 2.2);
  for (var i = 0; i < 6; i++) g += R(-176 + i * 66, -146, 30, 150, "#efe6d2", 2) + '<path d="M' + (-168 + i * 66) + ' -140 V0 M' + (-154 + i * 66) + ' -140 V0" stroke="#cbbd9e" stroke-width="1.5"/>';
  g += R(-220, 4, 440, 18, "#d8ccae", 2.2) + R(-240, 22, 480, 18, "#cbbd9e", 2.2) + R(-40, -100, 80, 104, "#5e5040", 2.2, 0) + '<path d="M0 -100 V4" stroke="' + INK + '" stroke-width="1.6"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g);
}
// the medical journal: a page with title bars, columns of text and a small chart
function journal(x, y, s, k) {
  k = k == null ? 1 : pop(k); if (k <= 0) return ""; var g = R(-110, -150, 220, 300, "#fbf8f1", 2.4, 2) + R(-110, -150, 220, 46, "#7a2e2e", 2.4, 2) + T("مجلة طبية", 0, -118, 22, "#fbf8f1", 800);
  for (var i = 0; i < 9; i++) g += '<path d="M-92 ' + (-80 + i * 16) + ' H' + (i % 3 === 2 ? -10 : -4) + ' M10 ' + (-80 + i * 16) + ' H92" stroke="#b8ad96" stroke-width="5" stroke-linecap="round"/>';
  g += R(-92, 70, 184, 64, "#f4ecdb", 1.6) + '<path d="M-84 124 L-40 104 L0 112 L40 84 L84 92" stroke="' + BLUE + '" stroke-width="3" fill="none"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * k) + ')', g);
}
// hormone molecules (a ring of hexagons) drifting up
function molecule(x, y, s, col) { var h = function (cx, cy) { var d = ""; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; d += (i ? "L" : "M") + f(cx + Math.cos(a) * 12) + " " + f(cy + Math.sin(a) * 12); } return '<path d="' + d + 'Z" fill="#fbf8f1" stroke="' + col + '" stroke-width="3"/>'; }; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', h(0, 0) + h(21, 12) + '<path d="M33 12 l14 -8" stroke="' + col + '" stroke-width="3"/>'); }
function house(x, fl, w, h, k) {   // a house outline drawn around them (k: drawn in)
  var d = "M" + f(x - w / 2) + " " + fl + " V" + f(fl - h) + " L" + f(x) + " " + f(fl - h - w * .32) + " L" + f(x + w / 2) + " " + f(fl - h) + " V" + fl;
  return draw(d, k, OLIVE, 5);
}

// ── 3 · bumper art: the flame
// ── 4 · «قبل ما نشرح… قاعدة صغيرة… خليك فاكرها» — a rule card pinned on the paper
function ruleCard(u, t, k2) {
  var s = G('rotate(-3 320 380)', R(150, 230, 340, 300, "#fbf8f1", 2.4, 4) + R(150, 230, 340, 54, OLIVE, 2.4, 4) + T("قاعدة", 320, 268, 30, "#fbf8f1", 800) +
    draw("M190 330 H450", at(u, .3, .4), "#b8ad96", 7) + draw("M190 372 H450", at(u, .5, .4), "#b8ad96", 7) + draw("M190 414 H400", at(u, .7, .4), "#b8ad96", 7) + flame(250, 500, .5, t, at(u, .9, .3)));
  return s + '<circle cx="320" cy="232" r="11" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>';
}
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + ruleCard(u, t); });
shot([4, 2], still(320, 393, 1), function (u, d, t) {   // «خليك فاكرها»: a string tied on the finger, a hand from the kit
  return paper() + ruleCard(9, t) + iconBox(510, 640, 170, PERSON.hand([0, 50], -Math.PI / 2, "point", 1, 2.2, PERSON.colors, false) + '<path d="M-10 -8 q10 -8 20 0 q-10 8 -20 0" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>', at(u, 0, .3));
});

// ── 5 · the rule: a calorie is the energy your body spends; more effort, a faster heart, more burning
var M5 = 160;
function man5(t, o) { return standP(M5, 760, 1.25, t, o).svg; }
shot(5, still(320, 393, 1), function (u, d, t) {
  return paper() + floor(760) + man5(t) + flame(M5, 400, .55, t, at(u, .2, .4)) + label(M5 + 20, 370, 400, 300, "طاقة", BLUE, at(u, .6, .5), 26);
});
shot([5, 2], still(320, 393, 1), function (u, d, t) {   // effort goes up: the meter fills
  var e = at(u, 0, 1.2); return paper() + floor(760) + man5(t, { face: { mouth: "open", brows: "raised" } }) + flame(M5, 400, .55, t) +
    R(470, 260, 60, 380, "#fbf8f1", 2.4, 8) + R(470, 640 - 380 * (.15 + .7 * e), 60, 380 * (.15 + .7 * e), ORANGE, 2.4, 8) + T("مجهود", 500, 690, 26, INK, 800);
});
shot([5, 3], still(320, 393, 1), function (u, d, t) {   // the heart beats faster
  var bpm = 70 + 60 * at(u, 0, d); return paper() + floor(760) + man5(t, { face: { mouth: "open", brows: "raised" } }) + flame(M5, 400, .55, t) +
    heart(450, 380, 1.05, t, bpm) + chip(Math.round(bpm) + " نبضة", 450, 560, RED, at(u, .1, .3), 22);
});
shot([5, 4], still(320, 393, 1), function (u, d, t) {   // the burning goes up: the flame grows
  var g = .55 + .45 * at(u, 0, .8); return paper() + floor(760) + man5(t, { face: { mouth: "smile", brows: "raised" } }) + heart(460, 330, .8, t, 130) + flame(M5, 400, g, t) +
    arrow(470, 520, 470, 440, ORANGE, 5, 0) + G("", T("حرق أكتر", 460, 560, 30, ORANGE, 800), at(u, .2, .3));
});

// ── 6 · who measured it? A university in Montreal, 2013
shot(6, still(320, 393, 1), function (u, d, t) { return paper() + Q(320, 470, 220, at(u, 0, .3)) + G("", T("مين قاسها؟", 320, 600, 34, INK, 800), at(u, .2, .3)); });
shot([6, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + floor(640) + G("", university(320, 600, 1.15), at(u, 0, .4)) + tag("جامعة كيبيك", 320, 160, at(u, .3, .3), 30, OLIVE);
});
shot([6, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + floor(640) + university(320, 600, 1.15) + tag("جامعة كيبيك", 320, 160, 1, 30, OLIVE) + chip("مونتريال · كندا", 200, 720, BLUE, at(u, 0, .3), 22) + numBox("2013", 470, 728, at(u, .2, .3), 32);
});

// ── 7 · they brought 21 young couples — the heads fill in one by one, the count runs to 21
shot(7, still(320, 393, 1), function (u, d, t) {
  var s = paper(), n = Math.floor(21 * at(u, 0, 1.3)) + (u > 0.05 ? 1 : 0);
  for (var i = 0; i < Math.min(21, n); i++) { var cx = 58 + (i % 7) * 87, cy = 230 + Math.floor(i / 7) * 150, k = at(u, i * 1.3 / 21, .25);
    s += G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(pop(k)) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', headIcon(cx - 17, cy, .78, false, t, i) + headIcon(cx + 17, cy, .78, true, t, i + .5)); }
  return s + numBox(String(Math.min(21, n)), 320, 680, at(u, 0, .3), 36, true);
});

// ── 8 · each one wore a small device on the arm, like a sports watch — the husband in a T-shirt, the band on his upper arm
var A8 = { x: 320, fl: 780, s: 1.4 };
function man8(t) { return standP(A8.x, A8.fl, A8.s, t, { outfit: "casual", face: { mouth: "smile" } }); }
function band8(P, t, k) { if (k <= 0) return ""; var a = P.joints.sh[0], b = P.joints.el[0], m = [lerp(a[0], b[0], .6), lerp(a[1], b[1], .6)], ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI - 90; return G("", band(m[0] - 4, m[1], ang, 1.05 * A8.s * pop(k), t), 1); }
function bandPt() { var P = man8(0); var a = P.joints.sh[0], b = P.joints.el[0]; return [lerp(a[0], b[0], .6), lerp(a[1], b[1], .6)]; }
shot(8, still(320, 393, 1), function (u, d, t) { var P = man8(t); return paper() + floor(780) + P.svg + band8(P, t, at(u, .3, .3)); });
shot([8, 1], function (u) { var b = bandPt(); return fly(FULL, [b[0] + 60, b[1] + 10, 2.0], 1.8)(u); }, function (u, d, t) {
  var P = man8(t), b = bandPt(); return paper() + floor(780) + P.svg + band8(P, t, 1) + label(b[0] - 10, b[1] + 22, b[0] + 30, b[1] + 110, "على الدراع", OLIVE, at(u, 1.6, .5), 18);
});
shot([8, 2], function () { var b = bandPt(); return [b[0] + 60, b[1] + 10, 2.0]; }, function (u, d, t) {
  var P = man8(t), b = bandPt(); return paper() + floor(780) + P.svg + band8(P, t, 1) + label(b[0] - 10, b[1] + 22, b[0] + 30, b[1] + 110, "على الدراع", OLIVE, 1, 18) +
    G('translate(' + f(b[0] + 150) + ' ' + f(b[1] - 50) + ') scale(.5)', iconBox(0, 0, 150, '<path d="M-20 -60 H20 V60 H-20 Z" fill="#3a3e46" stroke="' + INK + '" stroke-width="2"/>' + R(-38, -38, 76, 76, "#2f3238", 2.4, 14) + R(-30, -30, 60, 60, "#7fa6b5", 1.6, 8) + T("٧٢", 0, 8, 22, "#fbf8f1", 800), at(u, .1, .3)));
});

// ── 9 · it measures movement, skin heat and sweat, and works the calories out of them
shot(9, still(320, 393, 1), function (u, d, t) { return paper() + G("", bandBig(320, 330, 1.4, t, at(u, .8, .4), 0, 0), 1) + label(194, 330, 120, 520, "حركة", ORANGE, at(u, 1.2, .5), 24); });
function b8x() { return bandPt()[0] + 20; } function b8y() { return bandPt()[1]; }
shot([9, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + bandBig(320, 330, 1.4, t, 1, at(u, 0, .4), at(u, .5, .4)) + label(194, 330, 120, 520, "حركة", ORANGE, 1, 24) + label(320, 400, 320, 560, "حرارة الجلد", ORANGE, at(u, .2, .5), 24) + label(446, 330, 520, 520, "عرق", BLUE, at(u, .6, .5), 24);
});
shot([9, 2], still(320, 393, 1), function (u, d, t) {
  var k = at(u, 0, .8); return paper() + bandBig(320, 260, 1.2, t, 1, 1, 1) + arrow(210, 360, 300, 520, INK, 3, k) + arrow(320, 360, 320, 520, INK, 3, k) + arrow(430, 360, 340, 520, INK, 3, k) +
    flame(320, 650, .9, t, at(u, .6, .3)) + chip("سعرات", 320, 720, ORANGE, at(u, .9, .3), 26);
});

// ── 10 · they lived as usual, at home, a whole month, with no camera at all
function home10(t, days) {
  var s = floor(700) + R(170, 400, 300, 300, "#efe6d2", 2.6) + P("M150 400 L320 280 L490 400 Z", "#c27a68", 2.6) + R(200, 470, 90, 90, "#f1d98a", 2.2) + '<path d="M245 470 V560 M200 515 H290" stroke="' + INK + '" stroke-width="2"/>' + R(350, 560, 80, 140, "#8f4f34", 2.2) + '<circle cx="415" cy="632" r="4" fill="' + INK + '"/>';
  s += '<path d="M245 ' + f(515 + 4 * Math.sin(t * 1.2)) + '" stroke="none"/>' + G("", '<rect x="200" y="470" width="90" height="90" fill="#fff6c8" opacity="' + f(.25 + .2 * Math.sin(t * 2)) + '"/>', 1);
  return s;
}
shot(10, still(320, 393, 1), function (u, d, t) { return paper() + home10(t) + tag("بيتهم", 320, 220, at(u, .2, .3), 28, OLIVE); });
shot([10, 1], still(320, 393, 1), function (u, d, t) { return paper() + home10(t) + tag("بيتهم", 320, 220, 1, 28, OLIVE) + iconBox(520, 150, 170, cal(Math.floor(30 * at(u, 0, d + .4))), at(u, 0, .3)); });
shot([10, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + home10(t) + tag("بيتهم", 320, 220, 1, 28, OLIVE) + iconBox(520, 150, 170, cal(30), 1) + iconBox(120, 150, 170, icCamera() + cross(0, 0, .7, at(u, .4, .5)), at(u, 0, .3));
});

// ── 11 · how much did it come to? On average, about 25 minutes
shot(11, still(320, 393, 1), function (u, d, t) { return paper() + stopwatch(320, 400, 190, t, at(u, 0, .3)) + Q(560, 200, 120, at(u, .3, .3)); });
shot([11, 1], still(320, 393, 1), function (u, d, t) { return paper() + stopwatch(320, 400, 190, t) + chip("المتوسط", 320, 680, OLIVE, at(u, .1, .3), 26); });
shot([11, 2], still(320, 393, 1), function (u, d, t) {
  var k = at(u, 0, .9), a = k * (25 / 60) * Math.PI * 2;
  return paper() + stopwatch(320, 360, 170, t, 1, a) + '<path d="M320 360 L320 210 A150 150 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + f(320 + Math.sin(a) * 150) + ' ' + f(360 - Math.cos(a) * 150) + ' Z" fill="' + ORANGE + '" opacity=".25"/>' +
    bigNum(count(25, at(u, 0, .9)), "دقيقة", 320, 650, at(u, 0, .3), ORANGE, 90);
});

// ── 12 · the husband burned about 100 calories, the wife about 70 — a flame and a number over each
var C12 = { cx: 320, fl: 770, s: 1.15 };
shot(12, still(320, 393, 1), function (u, d, t) {
  var c = couple(C12.cx, C12.fl, C12.s, t); return paper() + floor(C12.fl) + c.svg + flame(C12.cx - 74, 200, .9, t, at(u, .2, .3)) + numBox(count(100, at(u, .3, .9)), C12.cx - 74, 90, at(u, .2, .3), 34, true);
});
shot([12, 1], still(320, 393, 1), function (u, d, t) {
  var c = couple(C12.cx, C12.fl, C12.s, t); return paper() + floor(C12.fl) + c.svg + flame(C12.cx - 74, 200, .9, t) + numBox("100", C12.cx - 74, 90, 1, 34, true) +
    flame(C12.cx + 74, 200, .68, t + .7, at(u, 0, .3)) + numBox(count(70, at(u, .1, .8)), C12.cx + 74, 108, at(u, 0, .3), 30);
});

// ── 13 · and those 100 calories… one medium banana
shot(13, still(320, 393, 1), function (u, d, t) { return paper() + flame(160, 470, 1.2, t) + numBox("100", 160, 560, 1, 34, true) + G("", T("=", 320, 420, 80, INK, 800), at(u, .3, .3)) + G("", banana(470, 380, .85 + .02 * Math.sin(t * 2), -30), pop(at(u, .5, .4))); });
shot([13, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + flame(160, 470, 1.2, t) + numBox("100", 160, 560, 1, 34, true) + T("=", 320, 420, 80, INK, 800) + banana(470, 380, .85 + .02 * Math.sin(t * 2), -30) + label(470, 430, 430, 600, "صباع موز متوسط", OLIVE, at(u, .1, .5), 24);
});

// ── 14 · compared with the gym? The same people did half an hour on the treadmill
var TF = 690;
function tm14(t, o) { o = o || {}; var ph = t * Math.PI * 2 * .95; return floor(TF) + treadmill(300, TF, 1, t, true) + walker(290, TF - 48, 1.15, ph, true, { mouth: o.mouth || "neutral", brows: o.brows, outfit: "casual" }); }
shot(14, still(320, 393, 1), function (u, d, t) { return paper() + tm14(t) + Q(110, 230, 120, at(u, .2, .3)); });
shot([14, 1], still(320, 393, 1), function (u, d, t) { return paper() + tm14(t) + label(150, TF - 40, 90, TF + 50, "المشاية", OLIVE, at(u, .2, .5), 24); });
shot([14, 2], still(320, 393, 1), function (u, d, t) { return paper() + tm14(t) + label(150, TF - 40, 90, TF + 50, "المشاية", OLIVE, 1, 24) + iconBox(110, 170, 160, stopwatch(0, 6, 56, t * 4, 1) + T("30 دقيقة", 0, 104, 20, INK, 800), at(u, 0, .3)); });

// ── 15 · the husband burned about 270 there: nearly three times
var BASE = 620;
function bars15(u, k1, k2) {
  return paper() + '<path d="M60 ' + BASE + ' H580" stroke="' + INK + '" stroke-width="2.6"/>' + bar(200, BASE, 130, 130, ORANGE, k1, "100") + bar(440, BASE, 130, 359, BLUE, k2, k2 > .97 ? "270" : count(270, k2)) +
    flame(200, BASE + 60, .3, window.__t, 1) + T("العلاقة", 200, BASE + 80, 22, INK, 800) + T("المشاية", 440, BASE + 80, 22, INK, 800);
}
shot(15, still(320, 393, 1), function (u, d, t) { return bars15(u, 1, at(u, .2, 1.2)); });
shot([15, 2], still(320, 393, 1), function (u, d, t) { return bars15(u, 1, 1) + measure(560, BASE, 560, BASE - 359, at(u, 0, .6), "") + G("", '<path d="M265 ' + (BASE - 130) + ' H375" stroke="' + ORANGE + '" stroke-width="2.6" stroke-dasharray="8 6"/>', 1) + chip("×3 تقريبًا", 200, 380, ORANGE, at(u, .3, .3), 28); });

// ── 16 · so the effort is like a brisk walk uphill, not a run
function slopeY(x) { return 720 - (x - 40) * .34; }
shot(16, still(320, 393, 1), function (u, d, t) {
  var s = paper() + P("M-200 " + f(slopeY(-200)) + " L840 " + f(slopeY(840)) + " L840 1200 L-200 1200 Z", "#e3d7bd", 2.6) + '<path d="M-200 ' + f(slopeY(-200)) + ' L840 ' + f(slopeY(840)) + ' L840 1200 L-200 1200 Z" fill="url(#hatch)" opacity=".35"/>';
  var x = 300; s += walker(x, slopeY(x + 10) + 4, 1.15, t * Math.PI * 2 * 1.05, true, { lean: 10, outfit: "home", mouth: "smile" });
  return s + chip("مشي سريع على طلعة", 320, 170, BLUE, at(u, .2, .3), 24) + check(540, 260, .8, at(u, .8, .4));
});
shot([16, 2], still(320, 393, 1), function (u, d, t) {
  var s = paper() + P("M-200 " + f(slopeY(-200)) + " L840 " + f(slopeY(840)) + " L840 1200 L-200 1200 Z", "#e3d7bd", 2.6);
  s += walker(300, slopeY(310) + 4, 1.15, t * Math.PI * 2 * 1.05, true, { lean: 10, outfit: "home", mouth: "smile" });
  return s + chip("مشي سريع على طلعة", 320, 170, BLUE, 1, 24) + check(540, 260, .8, 1) + iconBox(130, 300, 150, chip("جري", 0, 0, MUTE, 1, 28) + cross(0, 0, .7, at(u, .3, .5)), at(u, 0, .3));
});

// ── 17 · why does the number differ from one to another? weight, age, fitness — and the duration before anything
function four17(u, t, ks, hi) {
  var box = function (x, y, inner, name, k, h) { if (k <= 0) return ""; return G("", iconBox(x, y, 200, inner + T(name, 0, 84, 24, h ? ORANGE : INK, 800), k) + (h ? G('translate(' + x + ' ' + y + ') scale(' + f(pop(k)) + ')', '<rect x="-104" y="-104" width="208" height="208" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>') : ""), 1); };
  return box(190, 260, G('translate(0 -10)', icScale(t, .5)), "الوزن", ks[0], 0) + box(450, 260, G('translate(0 -6)', icCake(t)), "السن", ks[1], 0) +
    box(190, 530, G('translate(0 -10)', icDumbbell(t)), "اللياقة", ks[2], 0) + box(450, 530, stopwatch(0, -6, 52, t * 3, 1), "المدة", ks[3], hi);
}
shot(17, still(320, 393, 1), function (u, d, t) {
  return paper() + headIcon(230, 400, 3, false, t, 0) + headIcon(410, 400, 3, false, t, 2.2) + flame(230, 260, .6, t, at(u, .5, .3)) + flame(410, 260, .35, t + 1, at(u, .7, .3)) + Q(320, 650, 120, at(u, 1, .3));
});
shot([17, 2], still(320, 393, 1), function (u, d, t) { return paper() + four17(u, t, [at(u, 0, .3), at(u, .35, .3), at(u, .7, .3), 0], 0); });
shot([17, 3], still(320, 393, 1), function (u, d, t) { return paper() + G("", four17(u, t, [1, 1, 1, 0], 0), 1 - .55 * at(u, .1, .4)) + four17(u, t, [0, 0, 0, at(u, 0, .3)], 1); });

// ── 18 · many think it can replace exercise… no
shot(18, still(320, 393, 1), function (u, d, t) {
  var P = standP(200, 770, 1.15, t, { face: { mouth: "smile", brows: "raised", look: [.5, -.4] } });
  return paper() + floor(770) + P.svg + G("", '<circle cx="290" cy="250" r="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><circle cx="310" cy="220" r="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' +
    '<ellipse cx="450" cy="160" rx="150" ry="80" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + T("بتغني عن", 450, 150, 28, INK, 800) + T("الرياضة", 450, 190, 28, INK, 800), at(u, .2, .3));
});
shot([18, 1], still(320, 393, 1), function (u, d, t) {
  var no = u > .5, P = standP(200, 770, 1.15, t, { face: no ? { mouth: "o", brows: "raised", eyes: 1.25 } : { mouth: "smile", brows: "raised", look: [.5, -.4] } });
  return paper() + floor(770) + P.svg + '<circle cx="290" cy="250" r="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><circle cx="310" cy="220" r="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' +
    '<ellipse cx="450" cy="160" rx="150" ry="80" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + T("بتغني عن", 450, 150, 28, INK, 800) + T("الرياضة", 450, 190, 28, INK, 800) + cross(450, 170, 1.1, at(u, .6, .5));
});

// ── 19 · another study in a big medical journal: a 70-kilo man, 6 minutes, about 21 calories
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + journal(320, 380, 1.5, at(u, .1, .4)); });
shot([19, 1], still(320, 393, 1), function (u, d, t) { return paper() + journal(320, 380, 1.5) + G("", '<rect x="150" y="140" width="340" height="66" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>', at(u, .3, .3)); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return paper() + G("", journal(170, 300, .9), 1) + iconBox(450, 220, 190, G('translate(0 -10)', icScale(t, .65)) + T("70 كيلو", 0, 76, 24, BLUE, 800), at(u, 0, .3)); });
shot([19, 3], still(320, 393, 1), function (u, d, t) { return paper() + journal(170, 300, .9) + iconBox(450, 220, 190, G('translate(0 -10)', icScale(t, .65)) + T("70 كيلو", 0, 76, 24, BLUE, 800), 1) + iconBox(450, 470, 190, stopwatch(0, -8, 56, t * 3, 1) + T("6 دقايق", 0, 78, 24, ORANGE, 800), at(u, 0, .3)); });
shot([19, 4], still(320, 393, 1), function (u, d, t) {
  return paper() + journal(170, 300, .9) + iconBox(450, 220, 190, G('translate(0 -10)', icScale(t, .65)) + T("70 كيلو", 0, 76, 24, BLUE, 800), 1) + iconBox(450, 470, 190, stopwatch(0, -8, 56, t * 3, 1) + T("6 دقايق", 0, 78, 24, ORANGE, 800), 1) +
    flame(200, 640, .45, t, at(u, 0, .3)) + bigNum(count(21, at(u, .1, .7)), "سعرة بس", 320, 680, at(u, 0, .3), ORANGE, 80);
});

// ── 20 · bottom line: it burns, but little… don't count on it to lose weight
shot(20, still(320, 393, 1), function (u, d, t) { return paper() + flame(320, 430, 1.4, t, at(u, 0, .3)); });
shot([20, 1], still(320, 393, 1), function (u, d, t) { var g = 1.4 - .9 * at(u, 0, .8); return paper() + flame(320, 430, g, t) + check(470, 300, .7, at(u, .2, .4)) + chip("بس قليل", 320, 560, ORANGE, at(u, .7, .3), 28); });
shot([20, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + flame(170, 300, .5, t) + chip("بس قليل", 170, 380, ORANGE, 1, 22) + G('translate(400 470) scale(2.6)', icScale(t, .5)) + T("التخسيس", 400, 680, 34, INK, 800) + cross(400, 470, 1.3, at(u, .5, .5));
});

// ── 21 · the oddest: the top man in the study burned 306… more than the half hour on the treadmill
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + G("", T("!", 320, 500, 260, ORANGE, 800), pop(at(u, 0, .3))); });
function bars21(u, t, k, line) {
  var s = paper() + '<path d="M60 ' + BASE + ' H580" stroke="' + INK + '" stroke-width="2.6"/>' + bar(250, BASE, 140, 398, k > .99 ? ORANGE : RED, k, k > .97 ? "306" : count(306, k));
  s += headIcon(250, BASE + 52, 1.4, false, t, 0) + T("أعلى راجل", 250, BASE + 110, 24, INK, 800);
  if (line > 0) s += draw("M60 " + (BASE - 359) + " H580", line, BLUE, 3, ' stroke-dasharray="12 8"') + G("", T("نص ساعة مشاية", 470, BASE - 410, 22, BLUE, 800) + T("276", 470, BASE - 374, 30, BLUE, 800), clamp(line * 2 - 1));
  return s;
}
shot([21, 1], still(320, 393, 1), function (u, d, t) { return bars21(u, t, at(u, 0, 1.6), 0); });
shot([21, 3], still(320, 393, 1), function (u, d, t) { return bars21(u, t, 1, at(u, 0, .7)) + G("", '<path d="M180 ' + (BASE - 398) + ' H320" stroke="' + ORANGE + '" stroke-width="5"/>', at(u, .6, .3)); });

// ── 22 · and nearly all of them said it was far more enjoyable than the treadmill
shot(22, still(320, 393, 1), function (u, d, t) {
  var c = couple(320, 770, 1.15, t, { mface: { mouth: "grin" }, wface: { mouth: "grin" } }); return paper() + floor(770) + c.svg + G("", T("98%", 320, 120, 54, OLIVE, 800), pop(at(u, .3, .3)));
});
shot([22, 1], still(320, 393, 1), function (u, d, t) {
  var c = couple(320, 770, 1.15, t, { mface: { mouth: "grin" }, wface: { mouth: "grin" } }); return paper() + floor(770) + c.svg + T("98%", 320, 120, 54, OLIVE, 800) + chip("أمتع", 320, 190, OLIVE, at(u, .3, .3), 30) +
    iconBox(540, 140, 150, G('translate(0 40) scale(.25)', treadmill(0, 0, 1, t, true)) + T("زهق", 0, -40, 22, MUTE, 800), at(u, 0, .3));
});

// ── 23 · the real benefit isn't the calories: a working heart, hormones that calm the nerves, a closeness that holds the house
function c23(t) { return couple(320, 770, 1.15, t, { mface: { mouth: "smile" }, wface: { mouth: "smile" } }); }
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + floor(770) + c23(t).svg; });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return paper() + floor(770) + c23(t).svg + iconBox(540, 140, 140, flame(0, 34, .5, t) + cross(0, 0, .6, at(u, .4, .5)), at(u, 0, .3)); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + floor(770) + c23(t).svg + iconBox(540, 140, 140, flame(0, 34, .5, t) + cross(0, 0, .6, 1), 1) + heart(140, 170, .6, t, 75) + label(190, 160, 260, 110, "قلب", RED, at(u, .2, .5), 26); });
shot([23, 3], still(320, 393, 1), function (u, d, t) {
  var s = paper() + floor(770) + c23(t).svg + heart(140, 170, .6, t, 75) + label(190, 160, 260, 110, "قلب", RED, 1, 26);
  for (var i = 0; i < 5; i++) { var v = (t * .25 + i / 5) % 1; s += G("", molecule(420 + 60 * Math.sin(i * 2.1 + t * .6), 380 - v * 260, .9, BLUE), Math.min(1, at(u, i * .1, .3)) * (1 - v)); }
  return s + chip("هرمونات", 480, 90, BLUE, at(u, .2, .3), 24);
});
shot([23, 4], fly(FULL, [320, 440, .85], 1.8), function (u, d, t) { return paper() + floor(770) + c23(t).svg + heart(140, 170, .6, t, 75) + house(320, 770, 420, 380, at(u, .3, 1.2)) + tag("البيت", 320, 230, at(u, 1.4, .3), 28, OLIVE); });


// ── the hook's bed: seen from its foot, a little above. Husband (left) and wife (right) lying on their pillows,
// the blanket pulled up to their chins, their arms under it; only the heads show. Panel units of the intro card (608 × 660).
var WOOD = "#9a6a48", WOODD = "#7a5038", SHEET = "#f6f2ea", BLANKET = "#7f97a6", BLANKETD = "#61798a";
function bedScene(t, o) {
  o = o || {}; var g = "", cx = 304;
  // headboard
  g += R(cx - 250, 150, 500, 190, WOOD, 2.6, 10) + R(cx - 228, 172, 210, 140, WOODD, 2, 6) + R(cx + 18, 172, 210, 140, WOODD, 2, 6);
  g += '<path d="M' + (cx - 228) + ' 190 H' + (cx - 18) + ' M' + (cx + 18) + ' 190 H' + (cx + 228) + '" stroke="#b07f5b" stroke-width="2"/>';
  // mattress top (the sheet) in perspective
  g += P("M" + (cx - 240) + " 320 L" + (cx + 240) + " 320 L" + (cx + 290) + " 540 L" + (cx - 290) + " 540 Z", SHEET, 2.4);
  // pillows
  var pil = function (x) { return P("M" + (x - 92) + " 300 C" + (x - 100) + " 270 " + (x - 60) + " 262 " + x + " 264 C" + (x + 60) + " 262 " + (x + 100) + " 270 " + (x + 92) + " 300 C" + (x + 100) + " 340 " + (x + 60) + " 350 " + x + " 348 C" + (x - 60) + " 350 " + (x - 100) + " 340 " + (x - 92) + " 300 Z", "#fbf8f1", 2.2) + '<path d="M' + (x - 70) + ' 336 C' + (x - 30) + ' 328 ' + (x + 30) + ' 328 ' + (x + 70) + ' 336" stroke="#d8d2c4" stroke-width="2" fill="none"/>'; };
  g += pil(cx - 104) + pil(cx + 104);
  // heads on the pillows, tilted a little toward each other, looking at each other
  var hy = 292, mF = Object.assign({ eyes: blink(t), mouth: "smile", brows: "neutral", look: [.55, .05] }, o.mface || {}),
      wF = Object.assign({ eyes: blink(t, 1.3), mouth: "smile", brows: "neutral", look: [-.55, .05] }, o.wface || {});
  g += PERSON.head([cx + 104, hy + 1.5 * Math.sin(t * 1.5 + 1)], 2.35, -7 + 1.5 * Math.sin(t * 1.1 + 1), { face: wF, head: { turn: -.25 }, _of: WOF }, WCOL);
  g += PERSON.head([cx - 104, hy + 1.5 * Math.sin(t * 1.5)], 2.35, 7 + 1.5 * Math.sin(t * 1.1), { face: mF, head: { turn: .25 } }, PERSON.colors);
  // the blanket up to the chins: a turned-down sheet band, two soft bumps of the bodies under it, breathing
  var b1 = 3 * Math.sin(t * 1.8), b2 = 3 * Math.sin(t * 1.8 + 1.7), top = 352;
  var bl = "M" + (cx - 262) + " " + (top + 6) + " C" + (cx - 200) + " " + (top - 4 + b1) + " " + (cx - 40) + " " + (top - 4 + b1) + " " + cx + " " + (top + 4) +
           " C" + (cx + 40) + " " + (top - 4 + b2) + " " + (cx + 200) + " " + (top - 4 + b2) + " " + (cx + 262) + " " + (top + 6) +
           " L" + (cx + 300) + " 560 L" + (cx + 300) + " 640 L" + (cx - 300) + " 640 L" + (cx - 300) + " 560 Z";
  g += P(bl, BLANKET, 2.6) + '<path d="' + bl + '" fill="url(#hatch)" opacity=".18"/>';
  g += P("M" + (cx - 262) + " " + (top + 6) + " C" + (cx - 200) + " " + (top - 4 + b1) + " " + (cx - 40) + " " + (top - 4 + b1) + " " + cx + " " + (top + 4) + " C" + (cx + 40) + " " + (top - 4 + b2) + " " + (cx + 200) + " " + (top - 4 + b2) + " " + (cx + 262) + " " + (top + 6) +
         " L" + (cx + 266) + " " + (top + 40) + " C" + (cx + 200) + " " + (top + 30 + b2) + " " + (cx + 40) + " " + (top + 30 + b2) + " " + cx + " " + (top + 38) + " C" + (cx - 40) + " " + (top + 30 + b1) + " " + (cx - 200) + " " + (top + 30 + b1) + " " + (cx - 266) + " " + (top + 40) + " Z", SHEET, 2.2);
  // folds over the two bodies and down the front edge
  g += '<path d="M' + (cx - 170) + ' ' + (top + 70) + ' C' + (cx - 150) + ' ' + (top + 130) + ' ' + (cx - 160) + ' ' + (top + 190) + ' ' + (cx - 140) + ' 560 M' + (cx + 170) + ' ' + (top + 70) + ' C' + (cx + 150) + ' ' + (top + 130) + ' ' + (cx + 160) + ' ' + (top + 190) + ' ' + (cx + 140) + ' 560 M' + cx + ' ' + (top + 60) + ' C' + (cx - 6) + ' ' + (top + 120) + ' ' + (cx + 6) + ' ' + (top + 170) + ' ' + cx + ' 560" stroke="' + BLANKETD + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  g += '<path d="M' + (cx - 300) + ' 560 H' + (cx + 300) + '" stroke="' + BLANKETD + '" stroke-width="2"/>';
  // bed legs
  g += R(cx - 296, 640, 22, 18, WOODD, 2) + R(cx + 274, 640, 22, 18, WOODD, 2);
  return g;
}

// ── opening card (hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the couple in bed under the blanket, a flame and a question. line 1: «300 سعرة» said around. line 2: the number crossed out, science measured it
  var s = bedScene(t, li >= 2 ? { mface: { brows: "raised", mouth: "o", look: [0, -.6] }, wface: { brows: "raised", mouth: "o", look: [0, -.6] } } : null);
  if (li === 0) s += flame(250, 120, .8, t, ease(t / .4)) + T("؟", 380, 110, 110, ORANGE, 800);
  if (li >= 1) { var k = ease((t - LN[1].start) / .3); s += G("", tag("300 سعرة؟", 304, 100, k, 40, ORANGE), 1); }
  if (li >= 2) s += cross(304, 90, 1.2, ease((t - LN[2].start - .4) / .5));
  return s;
};
SCENE.bumper = function (u, t) { return flame(90, 170, 1.25, t); };
SCENE.outro = function (svg, u, t) {
  var c = couple(300, 270, .5, t);
  return G('translate(0 0)', c.svg) + band(200, 160, 0, .8, t) + G('translate(500 270) scale(.42)', treadmill(0, 0, 1, t, true)) + flame(90, 230, .7, t) +
    callout("1", 200, 118, ease(u / .3)) + callout("2", 300, 40, ease(u / .3 - .5)) + callout("3", 520, 100, ease(u / .3 - 1));
};
