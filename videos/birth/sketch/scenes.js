window.CHUNKS = [[0.0, 0.1739, 0.5217], [0.0, 0.2698, 0.6984], [0.0, 0.4194], [0.0, 0.3913, 0.587], [0.0, 0.2955, 0.6818], [0.0, 0.5556], [0.0, 0.2727, 0.5303, 0.7121], [0.0, 0.3265, 0.7551], [0.0, 0.2877, 0.5616], [0.0, 0.3382, 0.8235], [0.0, 0.6047], [0.0, 0.2895, 0.6711], [0.0, 0.193, 0.6491], [0.0, 0.26, 0.62], [0.0, 0.0843, 0.4578, 0.759], [0.0, 0.1857, 0.6857], [0.0, 0.5185], [0.0, 0.2405, 0.5316, 0.7722], [0.0, 0.4156, 0.7143], [0.0, 0.3934, 0.7541], [0.0, 0.3205, 0.6538], [0.0, 0.1408, 0.662], [0.0, 0.4667, 0.6833], [0.0, 0.2895, 0.6711], [0.0, 0.48], [0.0, 0.5493], [0.0, 0.5175, 0.6667], [0.0, 0.5714], [0.0, 0.3659], [0.0, 0.6304]];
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

// ── real drawings (the user's rule after «الولادة»): trace the outline from a real photo or diagram (tools/trace.py),
// draw it as a smooth curve through those points, then give every part volume and shade.
// CRd(pts, closed): a smooth Catmull-Rom path through traced points (keeps the real proportions, never shrinks the shape)
function CRd(pts, closed, tens) {
  tens = tens == null ? 1 : tens; var n = pts.length, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]), m = closed ? n : n - 1;
  for (var i = 0; i < m; i++) { var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { p0 = pts[Math.max(i - 1, 0)]; p3 = pts[Math.min(i + 2, n - 1)]; }
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6 * tens) + " " + f(p1[1] + (p2[1] - p0[1]) / 6 * tens) + " " + f(p2[0] - (p3[0] - p1[0]) / 6 * tens) + " " + f(p2[1] - (p3[1] - p1[1]) / 6 * tens) + " " + f(p2[0]) + " " + f(p2[1]); }
  return d + (closed ? " Z" : "");
}
// vol(pts, kind): the volume layer over a shape — "vol" (default, round parts: bones, organs, limbs, a head),
// "volSoft" (big parts: a body, a wall, a tank), "volIn" (a hollow seen from inside: a cavity, a pipe's bore)
function vol(pts, kind) { return '<path d="' + CRd(pts, true) + '" fill="url(#' + (kind || "vol") + ')" stroke="none"/>'; }
// solid(pts, fill, sw, kind): a traced part with its fill, its volume and its ink outline, in one call
function solid(pts, fill, sw, kind) { var d = CRd(pts, true); return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#' + (kind || "vol") + ')"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
// shadeBand(pts, w, op): a band of darker hatching along the shade side of a part (clip it to the part with clipPts)
function shadeBand(pts, w, op) { return '<path d="' + CRd(pts, false) + '" stroke="url(#hatchD)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function clipPts(pts, inner) { var id = "cp" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + CRd(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// alive(t, seed, amp, speed): a small breathing / drifting value, so nothing alive stands frozen (a baby, an organ, a cord)
function alive(t, seed, amp, speed) { return (amp || 1) * (Math.sin(t * (speed || 1) + seed) * .7 + Math.sin(t * (speed || 1) * 2.3 + seed * 1.7) * .3); }

// ── «الولادة الطبيعية ولا القيصري؟» — 20 s sample shots. Drawings in draw.js (BR.*), drawn in the sketch hand after real
// anatomy; the real images appear only in a small framed box («الصورة الحقيقية»), the way the laser episode shows her face.
// Camera: the «طب إزاي؟» move — still on one drawing, then an eased fly in onto the part being talked about.
function Q(x, y) { return [12 + .82 * x, 60 + .82 * y]; }                 // traced-diagram coords → panel
function body(o) { return G('translate(12 60) scale(.82)', BR.pregCut(o)); }
function realBox(x, y, src, k, w, h) {   // a small framed box with the real anatomy image and its tag under it
  k = pop(k); if (k <= 0) return ""; w = w || 190; h = h || 200; var id = "rb" + (++CLIPN);
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')',
    '<rect x="' + f(-w / 2 - 6) + '" y="' + f(-h / 2 - 6) + '" width="' + f(w + 12) + '" height="' + f(h + 12) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.8"/>' +
    '<clipPath id="' + id + '"><rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '"/></clipPath>' +
    '<image href="' + src + '" x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + ')"/>' +
    '<rect x="' + f(-w / 2 + 10) + '" y="' + f(h / 2 - 8) + '" width="' + f(w - 20) + '" height="34" fill="' + INK + '"/>' + T("الصورة الحقيقية", 0, h / 2 + 16, 18, "#fbf8f1", 800));
}
function hormone(t, k, x0, y0, x1, y1) {   // hormone dots running through the body (calm life)
  var s = ""; for (var i = 0; i < 9; i++) { var u = (t * .35 + i / 9) % 1, x = lerp(x0, x1, u) + 18 * Math.sin(u * 9 + i), y = lerp(y0, y1, u);
    s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="7" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="1.2" opacity="' + f(k * Math.sin(Math.PI * u)) + '"/>'; } return s;
}
var UTC = Q(250, 290), CERV = Q(487, 500);
var PREAL = "../../birth/samples/img/preg.png", PELREAL = "../../birth/samples/img/pelvis.png";

// 3 · «طب إيه اللي بيحصل جوه جسمك…؟» — the cut-open body at term, named part by part; then the real picture beside it
shot(3, still(320, 393, 1), function (u, d, t) {
  var a = Q(40, 250), b = Q(300, 420);
  return paper() + appear(at(u, 0, .6), body()) + label(a[0], a[1], 520, 660, "الرحم", WALLC, at(u, .5, .5), 26) + label(b[0], b[1], 150, 660, "البيبي", INK, at(u, 1.0, .5), 26);
});
shot([3, 2], still(320, 393, 1), function (u, d, t) {
  var a = Q(40, 250), b = Q(300, 420);
  return paper() + body() + label(a[0], a[1], 520, 660, "الرحم", WALLC, 1, 26) + label(b[0], b[1], 150, 660, "البيبي", INK, 1, 26) + realBox(490, 170, PREAL, at(u, .05, .35), 250, 268);
});
// 4 · near the due date the body releases relaxin — blue hormone dots run down to the pelvis
shot(4, still(320, 393, 1), function (u, d, t) {
  var p = Q(290, 640);
  return paper() + body() + hormone(t, at(u, .2, .6), 160, 120, p[0], p[1]) + tag("ريلاكسين", 470, 120, at(u, 1.1, .3), 24, BLUE);
});
// 5 · it loosens the pelvis's ligaments… so the pelvis widens a little (front view of the pelvis, real picture beside it)
shot(5, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 430) scale(.98)', BR.pelvis({ glow: at(u, .4, .6) })) + tag("ريلاكسين", 470, 120, 1, 24, BLUE) +
    label(320, 590, 320, 700, "أربطة الحوض", ORANGE, at(u, .6, .5), 26);
});
shot([5, 1], still(320, 393, 1), function (u, d, t) {
  var sp = 16 * at(u, .1, 1.0);
  return paper() + G('translate(320 430) scale(.98)', BR.pelvis({ glow: 1, spread: sp })) + label(320, 590, 320, 700, "أربطة الحوض", ORANGE, 1, 26) +
    arrow(60, 420, 60 - 40 * at(u, .1, .8), 420, ORANGE, 6, 1) + arrow(580, 420, 580 + 40 * at(u, .1, .8), 420, ORANGE, 6, 1) +
    realBox(470, 150, PELREAL, at(u, .3, .35), 250, 200);
});
// 6 · then a second hormone, oxytocin, starts labour: the uterus squeezes and relaxes (fly in on the uterus)
var WIDE = [320, 393, 1], UT = [UTC[0] + 20, UTC[1] + 40, 1.3];
function squeeze(t, t0) { if (t < t0) return 0; return Math.pow(Math.sin(Math.PI * (((t - t0) / 1.1) % 1)), 2); }
shot(6, fly(WIDE, UT, 1.6), function (u, d, t) { return paper() + body() + hormone(t, at(u, .3, .6), 120, 60, UTC[0] - 40, UTC[1]) + tag("أوكسيتوسين", 300, 120, at(u, 1.2, .3), 22, BLUE); });
shot([6, 2], still(UT[0], UT[1], UT[2]), function (u, d, t) {
  var sq = squeeze(u, .3), s = paper() + body({ squeeze: sq, ring: .9 * sq }) + tag("أوكسيتوسين", 300, 120, 1, 22, BLUE);
  [[-1, 0], [1, 0], [0, -1], [-.7, .7]].forEach(function (v) { var r1 = 200, r0 = 165 - 18 * sq; s += arrow(UTC[0] + v[0] * r1, UTC[1] + v[1] * r1, UTC[0] + v[0] * r0, UTC[1] + v[1] * r0, ORANGE, 6, .3 + .7 * sq); });
  return s + tag("انقباضة", CERV[0] - 90, CERV[1] + 60, at(u, .4, .3), 20, ORANGE);
});


// ══ the rest of the episode ═══════════════════════════════════════════════════════════════════════════════════════════
var GREEN = "#5e653a", CERVC = Q(487, 500);
function pc(o, x, y, s) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', BR.pregCut(o)); }
function caption2(t, x, y, k, col, sz) { return G("", T(t, x, y, sz || 24, col || INK, 800), k); }
// the patient's gown and the mother's clothes (the shared person kit; her clothes follow the scene)
var MOM = { base: "womanCasual", hair: "long", fem: true, colors: { shirt: "#c98a7a", shirtD: "#a86e60" } };
var GOWN = { base: "womanCasual", hair: "long", fem: true, colors: { shirt: "#9fc2d6", shirtD: "#7fa3ba", pants: "#9fc2d6", pantsD: "#7fa3ba" } };
var SURGEON = { base: "doctor", colors: { shirt: "#6fa58c", shirtD: "#52866e", pants: "#6fa58c", pantsD: "#52866e" } };
function babyBundle(x, y, s, t) {   // a newborn wrapped in a blanket, its face up
  var b = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ') rotate(-18)">';
  b += '<ellipse cx="0" cy="0" rx="64" ry="34" fill="#f2e8cf" stroke="' + INK + '" stroke-width="2"/><ellipse cx="0" cy="0" rx="64" ry="34" fill="url(#vol)"/>';
  b += '<path d="M-40 -20 Q-10 6 30 -24" stroke="#d8c9a3" stroke-width="2" fill="none"/><path d="M-30 18 Q0 4 34 22" stroke="#d8c9a3" stroke-width="2" fill="none"/>';
  b += '<circle cx="-46" cy="-6" r="26" fill="#e9b096" stroke="' + INK + '" stroke-width="2"/><circle cx="-46" cy="-6" r="26" fill="url(#vol)"/>';
  b += '<path d="M-56 -8 q4 3 8 0 M-42 -10 q4 3 8 0" stroke="' + INK + '" stroke-width="1.6" fill="none"/><path d="M-50 4 q4 3 8 0" stroke="#b5604a" stroke-width="1.6" fill="none"/><ellipse cx="-58" cy="0" rx="5" ry="3" fill="#e98f7c" opacity=".6"/>';
  return b + '</g>';
}
function wallClock(x, y, r, h, m) { var a = (h % 12 + m / 60) / 12 * 6.2832, b = m / 60 * 6.2832, s = '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#vol)"/>';
  for (var i = 0; i < 12; i++) { var c = i / 12 * 6.2832; s += '<line x1="' + f(x + Math.sin(c) * r * .8) + '" y1="' + f(y - Math.cos(c) * r * .8) + '" x2="' + f(x + Math.sin(c) * r * .92) + '" y2="' + f(y - Math.cos(c) * r * .92) + '" stroke="' + INK + '" stroke-width="2.4"/>'; }
  return s + '<line x1="' + x + '" y1="' + y + '" x2="' + f(x + Math.sin(a) * r * .5) + '" y2="' + f(y - Math.cos(a) * r * .5) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><line x1="' + x + '" y1="' + y + '" x2="' + f(x + Math.sin(b) * r * .75) + '" y2="' + f(y - Math.cos(b) * r * .75) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="' + ORANGE + '"/>'; }
function gauge(v, k) {   // a blood-pressure dial, 0–300, the needle at v
  var g = '<circle r="110" fill="#d9cfb8" stroke="' + INK + '" stroke-width="2.4"/><circle r="110" fill="url(#vol)"/><circle r="96" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>';
  g += '<path d="M' + f(Math.cos(Math.PI * .75 + 1.5 * Math.PI * 140 / 300) * 82) + ' ' + f(Math.sin(Math.PI * .75 + 1.5 * Math.PI * 140 / 300) * 82) + ' A82 82 0 0 1 ' + f(Math.cos(Math.PI * 2.25) * 82) + ' ' + f(Math.sin(Math.PI * 2.25) * 82) + '" stroke="' + ORANGE + '" stroke-width="12" fill="none" opacity=".6"/>';
  for (var i = 0; i <= 30; i++) { var a = Math.PI * .75 + 1.5 * Math.PI * i / 30, l = i % 5 ? 8 : 16; g += line2(Math.cos(a) * 94, Math.sin(a) * 94, Math.cos(a) * (94 - l), Math.sin(a) * (94 - l), i % 5 ? 1.2 : 2.4); }
  var na = Math.PI * .75 + 1.5 * Math.PI * v * k / 300;
  return g + line2(0, 0, Math.cos(na) * 78, Math.sin(na) * 78, 5, ORANGE) + '<circle r="8" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>' + N(String(Math.round(v * k)), 0, 56, 30, ORANGE);
}
function line2(x1, y1, x2, y2, w, col) { return '<line x1="' + f(x1) + '" y1="' + f(y1) + '" x2="' + f(x2) + '" y2="' + f(y2) + '" stroke="' + (col || INK) + '" stroke-width="' + w + '" stroke-linecap="round"/>'; }
function calendar(x, y, s, big, small, k) { k = pop(k == null ? 1 : k); if (k <= 0) return "";
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * k) + ')', '<rect x="-80" y="-70" width="160" height="150" rx="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-80" y="-70" width="160" height="150" rx="10" fill="url(#volSoft)"/><rect x="-80" y="-70" width="160" height="40" rx="10" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<rect x="-50" y="-84" width="10" height="26" rx="4" fill="' + INK + '"/><rect x="40" y="-84" width="10" height="26" rx="4" fill="' + INK + '"/>' + N(big, 0, 34, 46, INK) + T(small, 0, 66, 18, INK, 700)); }

// 7 · with each contraction the cervix opens… up to ten centimetres
shot(7, fly(WIDE, [CERVC[0] - 30, CERVC[1] - 60, 1.9], 1.4), function (u, d, t) {
  return paper() + body({ open: .3 * at(u, .4, 1.5), squeeze: .5 * Math.max(0, Math.sin(u * 3)) }) + label(CERVC[0], CERVC[1], CERVC[0] - 40, CERVC[1] + 110, "عنق الرحم", GREEN, at(u, .9, .4), 20);
});
shot([7, 1], still(320, 393, 1), function (u, d, t) {
  var cm = 1 + 9 * at(u, .2, d - .4);
  return paper() + G('translate(320 340) scale(1.35)', BR.cervixDial(cm)) + G('translate(320 640)', BR.ruler(cm, 520)) + T("عنق الرحم من تحت", 320, 70, 26, GREEN, 800);
});
shot([7, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 340) scale(1.35)', BR.cervixDial(10)) + G('translate(320 640)', BR.ruler(10, 520)) + T("عنق الرحم من تحت", 320, 70, 26, GREEN, 800) + numBox("10 سم", 320, 520, at(u, 0, .3), 40);
});
// 8 · the baby turns its head on the way down: sideways through the inlet, face-down through the outlet
shot(8, still(320, 393, 1), function (u, d, t) {
  var k = at(u, 1.2, 3.2), hy = lerp(250, 600, k), ang = lerp(90, 0, at(u, 2.2, 2.6));
  return paper() + G('translate(300 250) scale(.82)', BR.pelvisTop("in")) + G('translate(300 600) scale(.72)', BR.pelvisTop("out")) +
    T("فتحة الحوض من فوق: عريضة بالعرض", 320, 64, 22, INK, 800) + T("ومن تحت: طويلة لقدام", 320, 430, 22, INK, 800) +
    G('translate(300 ' + f(hy) + ') scale(' + f(lerp(.82, .72, k)) + ')', BR.headTop(ang)) + arrow(580, 260, 580, 560, ORANGE, 6, at(u, 1.2, 1)) +
    G('translate(580 410)', '<path d="M-30 -20 A36 36 0 1 1 -30 20" stroke="' + ORANGE + '" stroke-width="5" fill="none" opacity="' + f(at(u, 2.2, .4)) + '"/>');
});
// 9 · squeezed through the canal, some of the fluid in its lungs comes out
shot(9, still(320, 393, 1), function (u, d, t) {
  var k = at(u, 1, d - 1.2);
  return paper() + G('translate(320 430) scale(1.3)', BR.lungs(k)) + arrow(40, 470, 110 - 10 * Math.sin(t * 4), 470, ORANGE, 7, at(u, .6, .4)) + arrow(600, 470, 530 + 10 * Math.sin(t * 4), 470, ORANGE, 7, at(u, .6, .4)) +
    label(250, 560, 210, 720, "مية في الرئة", BLUE, at(u, .4, .4), 24) + T("رئة البيبي", 320, 60, 26, INK, 800);
});
// 10 · and good bacteria from you that start building its immunity
shot(10, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(300 330) scale(1.15)', appear(at(u, 0, .6), BR.bacteria(16, t))) + T("بكتيريا نافعة", 320, 80, 28, GREEN, 800) +
    G('translate(320 600) scale(' + f(pop(at(u, 1.3, .5))) + ')', BR.shield(1.3)) + T("مناعة", 320, 740, 26, BLUE, 800);
});
// 11 · after a natural birth you're on your feet within hours, the baby on your chest
var MOMCHEST = "../../birth/samples/img/momchest.png";   // free vector «Mother and child embracing» (Freepik), background cut out
shot(11, still(320, 393, 1), function (u, d, t) {
  var k = pop(at(u, 0, .5)), br = Math.sin(t * 1.5), w = 372, h = 614, cx = 320, by = 742;
  var img = '<g transform="translate(' + f(cx) + ' ' + f(by) + ') scale(' + f(k) + ' ' + f(k * (1 + .008 * br)) + ') rotate(' + f(.8 * Math.sin(t * .7)) + ')">' +
    '<ellipse cx="0" cy="4" rx="170" ry="16" fill="' + INK + '" opacity=".12"/>' +
    '<image href="' + MOMCHEST + '" x="' + f(-w / 2) + '" y="' + f(-h) + '" width="' + w + '" height="' + h + '"/></g>';
  return paper() + img + check(96, 150, 1.1, at(u, 1.4, .5), GREEN) + T("بعد ساعات", 96, 222, 24, GREEN, 800) + appear(at(u, 1.6, .4), T("على رجليكي", 96, 252, 20, INK, 700)) +
    label(290, 590, 150, 640, "على صدرك", GREEN, at(u, 3, .5), 24) + appear(at(u, 3.2, .4), T("على طول", 96, 676, 20, INK, 700));
});
// 12 · the downsides: the pain, and its date is a surprise — maybe 3 a.m.
shot(12, still(320, 393, 1), function (u, d, t) {
  var s = 1.2, x = 330, y = 770 - 208 * s;
  var P = PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: MOM, face: { mouth: "frown", brows: "worried", eyes: 1.1 }, head: { tilt: 6 },
    arms: [{ to: [x - 30 * s, y - 40 * s], bend: -1, hand: "flat" }, { to: [x + 20 * s, y - 70 * s], bend: 1, hand: "flat" }] });
  var night = '<rect x="0" y="0" width="640" height="786" fill="#2c3448" opacity="' + f(.55 * at(u, 1.6, .6)) + '"/>';
  return paper() + night + '<rect x="40" y="90" width="170" height="210" fill="#1f2638" stroke="' + INK + '" stroke-width="3"/><line x1="125" y1="90" x2="125" y2="300" stroke="' + INK + '" stroke-width="3"/><circle cx="90" cy="150" r="22" fill="#f4eccc"/><circle cx="100" cy="144" r="20" fill="#1f2638"/>' +
    wallClock(510, 170, 80, 3, 0) + P.svg + G("", '<path d="M' + f(x - 60) + ' ' + f(y - 60) + ' l-30 -10 m30 30 l-34 6 m60 -50 l-14 -26" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round"/>', at(u, .5, .3) * (.6 + .4 * Math.sin(t * 6))) +
    G("", T("3:00", 510, 300, 40, "#f4eccc", 800), at(u, 1.6, .4));
});
// 13 · it can take long, or a small tear in the pelvic floor muscles
shot(13, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 400) scale(1.15)', BR.pelvicFloor({ tear: at(u, .8, .6) })) + T("عضلات قاع الحوض من فوق", 320, 70, 24, GREEN, 800) +
    label(320, 420, 440, 700, "تمزق بسيط", ORANGE, at(u, 1, .4), 24);
});
// 14 · the fix: the epidural in the back for the pain, and Kegel exercises after the birth
shot(14, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(150 400) scale(.95)', BR.lumbar(at(u, .8, 1.6), u > 2.6)) + T("حقنة في الضهر", 320, 70, 26, INK, 800) + tag("إبيدورال", 470, 130, at(u, 1.4, .3), 26, BLUE) +
    label(290, 490, 470, 690, "حوالين الأعصاب", BLUE, at(u, 1.6, .4), 22);
});
shot([14, 2], still(320, 393, 1), function (u, d, t) {
  var lf = (Math.sin(u * 3) + 1) / 2;
  return paper() + G('translate(320 400) scale(1.15)', BR.pelvicFloor({ lift: lf, hl: 1 })) + tag("تمارين كيجل", 320, 80, at(u, 0, .3), 28, GREEN) +
    arrow(40, 400, 70 + 20 * lf, 400, GREEN, 7, 1) + arrow(600, 400, 570 - 20 * lf, 400, GREEN, 7, 1) + arrow(320, 740, 320, 700 - 20 * lf, GREEN, 7, 1);
});
// 15 · the C-section: major surgery, not a tooth pulled — a spinal, and you're awake
function tooth() { return '<path d="M-30 -34 Q-16 -44 0 -36 Q16 -44 30 -34 Q40 -14 30 6 Q24 40 14 44 Q6 30 0 14 Q-6 30 -14 44 Q-24 40 -30 6 Q-40 -14 -30 -34Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><path d="M-30 -34 Q-16 -44 0 -36 Q16 -44 30 -34 Q40 -14 30 6 Q24 40 14 44 Q6 30 0 14 Q-6 30 -14 44 Q-24 40 -30 6 Q-40 -14 -30 -34Z" fill="url(#vol)"/>'; }
shot(15, still(320, 393, 1), function (u, d, t) {
  var S = PERSON.front({ x: 440, y: 470, s: 1.0, legs: "stand", outfit: SURGEON, face: { mouth: "neutral", look: [-.3, .6] }, head: { nod: .3 },
    arms: [{ to: [400, 548], bend: -1, hand: "open" }, { to: [500, 552], bend: 1, hand: "open" }] });
  var M = PERSON.side({ x: 300, y: 576, s: .95, rot: -90, outfit: GOWN, legs: [{ hip: 0, knee: 3, ankle: 0 }, { hip: 0, knee: 3, ankle: 0 }], arms: [{ sh: 10, el: 10 }, { sh: 6, el: 6 }], face: { eyes: 1 } });
  var lamp = '<ellipse cx="380" cy="60" rx="120" ry="30" fill="#d9cfb8" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="380" cy="60" rx="120" ry="30" fill="url(#vol)"/><path d="M290 80 L230 560 L600 560 L470 80 Z" fill="#fff7d6" opacity=".3"/>';
  var table = '<rect x="40" y="600" width="560" height="24" rx="6" fill="#b9c3c8" stroke="' + INK + '" stroke-width="2.4"/><rect x="40" y="600" width="560" height="24" rx="6" fill="url(#volSoft)"/><rect x="300" y="624" width="44" height="130" fill="#9aa6ac" stroke="' + INK + '" stroke-width="2.2"/>';
  var sheet = '<path d="M250 604 L250 574 Q330 540 400 548 Q470 556 600 576 L600 604 Z" fill="#6fa58c" stroke="' + INK + '" stroke-width="2.4"/><path d="M250 604 L250 574 Q330 540 400 548 Q470 556 600 576 L600 604 Z" fill="url(#volSoft)"/>';
  var screen = '<path d="M244 604 L244 440 L262 436 L262 604 Z" fill="#5f9680" stroke="' + INK + '" stroke-width="2.2"/><line x1="236" y1="440" x2="270" y2="434" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  return paper() + lamp + S.svg + M.svg + table + sheet + screen + tag("بنج نصفي", 130, 200, at(u, 3.4, .3), 24, BLUE) + G("", T("صاحية", 120, 520, 24, BLUE, 800), at(u, 4.2, .3)) +
    iconBox(540, 190, 120, tooth(), at(u, 1.4, .4)) + cross(540, 190, 1.1, at(u, 1.8, .5));
});
// 16–17 · the surgeon opens layer after layer to reach the uterus
// 16–17 · the real C-section vector (free «Hand drawn cesarean section illustrated», Freepik) split into layers:
// the belly closed → the cut opens along the wound → the uterus and the baby; the gloves are their own layer and move.
// Under it a lens on the wall, where the layers are cut one by one (BR.abWall) with their names.
var CSI = "../../birth/samples/img/", CS_W = 640, CS_H = 426.67, CS_Y = 70, CSC = [228, CS_Y + 186];
function csBelly(open, t, gk) {   // the closed belly, and the open one shown through a slit that widens along the cut
  var br = 1 + .006 * Math.sin(t * 1.4), id = "csm" + (++CLIPN), cx = CSC[0], cy = CSC[1] - CS_Y, rx = 152 * Math.min(1, .76 + open), ry = 112 * open;
  var el = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + f(rx) + '" ry="' + f(ry) + '" transform="rotate(12 ' + cx + ' ' + cy + ')"';
  var gy = (1 - open) * -30 + 3 * Math.sin(t * 2);
  var gl = gk > 0 ? '<g opacity="' + f(gk) + '" transform="translate(0 ' + f(gy - (1 - gk) * 80) + ')"><image href="' + CSI + 'cs_gloves.png" width="' + CS_W + '" height="' + CS_H + '"/></g>' : "";
  var inner = open >= 1 ? '<image href="' + CSI + 'cs_base.png" width="' + CS_W + '" height="' + CS_H + '"/>' :
    '<image href="' + CSI + 'cs_closed.png" width="' + CS_W + '" height="' + CS_H + '"/>' + (open > 0 ? '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="' + CS_W + '" height="' + CS_H + '">' + el + ' fill="#fff"/></mask>' +
      '<image href="' + CSI + 'cs_base.png" width="' + CS_W + '" height="' + CS_H + '" mask="url(#' + id + ')"/>' + el + ' fill="none" stroke="#b8442a" stroke-width="3" opacity="' + f(1 - open) + '"/>' : "");
  return '<g transform="translate(0 ' + CS_Y + ') translate(0 ' + f(CS_H * .55) + ') scale(1 ' + f(br) + ') translate(0 ' + f(-CS_H * .55) + ')">' + inner + gl + '</g>';
}
function csCut(k) {   // the incision line along the wound, drawn from left to right
  if (k <= 0) return ""; var a = 12 * Math.PI / 180, L = 230, x0 = CSC[0] - Math.cos(a) * L / 2, y0 = CSC[1] - Math.sin(a) * L / 2;
  return '<line x1="' + f(x0) + '" y1="' + f(y0) + '" x2="' + f(x0 + Math.cos(a) * L * k) + '" y2="' + f(y0 + Math.sin(a) * L * k) + '" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 6" stroke-linecap="round"/>';
}
function wallShot(c0, c1) { return function (u, d, t) {
  var cut = lerp(c0, c1, at(u, .2, d - .3)), open = clamp((cut - 3.2) / 3.6), W = BR.abWall({ cut: cut }), s = '', LX = 205, LY = 514, SC = .62, lk = at(u, 0, .4);
  var ly = -1e9; W.rows.forEach(function (r, i) { var k = clamp(cut - i + .6), y = Math.max(LY + r[1] * SC + 7, ly + 25); ly = y; if (k > 0) s += G('', T(BR.LAYERS[i][0], 625, y, 19, i === 6 ? ORANGE : INK, 800, "start") + line2(378, LY + r[1] * SC, 488, y - 6, 1.2), k); });
  var cid = "csl" + (++CLIPN), lens = '<clipPath id="' + cid + '"><rect x="28" y="' + (LY - 6) + '" width="354" height="262" rx="18"/></clipPath>' +
    '<rect x="28" y="' + (LY - 6) + '" width="354" height="262" rx="18" fill="#fbf8f1"/>' + G('', G('translate(' + LX + ' ' + LY + ') scale(' + SC + ')', W.svg), 1).replace('<g', '<g clip-path="url(#' + cid + ')"') +
    '<rect x="28" y="' + (LY - 6) + '" width="354" height="262" rx="18" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  var con = '<circle cx="' + CSC[0] + '" cy="' + CSC[1] + '" r="16" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' + line2(CSC[0] - 14, CSC[1] + 8, 44, LY - 6, 1.6) + line2(CSC[0] + 14, CSC[1] + 8, 366, LY - 6, 1.6);
  var cutK = c0 === 0 ? at(u, .1, 1.2) : 1;
  return paper() + csBelly(open, t, c0 === 0 ? at(u, 0, .6) : 1) + (open < .15 ? csCut(cutK) : "") + T("القيصري من الجنب", 320, 52, 24, INK, 800) +
    G('', con + lens + s, lk) + (open > .9 ? tag("الرحم والبيبي", 545, 150, at(u, d - 1.2, .3), 22, ORANGE) : "");
}; }
shot(16, still(320, 393, 1), wallShot(0, 3));
shot(17, still(320, 393, 1), wallShot(3, 7));
// 18 · the baby is out in about ten minutes, but closing the layers takes more than half an hour
shot(18, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(170 330) scale(1.05)', BR.stopwatch(10, at(u, .2, 1.2), GREEN)) + T("البيبي يطلع", 170, 500, 24, GREEN, 800) + N("10", 170, 560, 44, GREEN) + T("دقايق", 170, 594, 18, GREEN, 700) +
    G('translate(470 330) scale(1.05)', BR.stopwatch(45, at(u, 1.8, 2), ORANGE)) + G("", T("قفل الطبقات", 470, 500, 24, ORANGE, 800) + N("+30", 470, 560, 44, ORANGE) + T("دقيقة", 470, 594, 18, ORANGE, 700), at(u, 1.8, .4));
});

// ── the real uterus vector (free «Baby inside woman womb», Freepik) split into parts that move: the empty uterus, the
// baby (turns: breech as drawn, 180 = head down, 90 = lying across), the placenta (top / low over the cervix / in the scar).
// Native px: 887×1100. Our own drawing sits beside it in a small card (wombCard).
var WB = "../../birth/samples/img/";
function womb(o, t) {
  o = o || {}; var g = "", br = 1 + .008 * Math.sin(t * 1.3), rot = (o.rot || 0) + 2 * Math.sin(t * .9), pt = o.plTop == null ? 1 : o.plTop;
  g += '<image href="' + WB + (pt >= 1 ? 'womb_empty.png' : 'womb_noplac.png') + '" width="887" height="1100"/>';
  if (pt > 0 && pt < 1) g += '<image href="' + WB + 'womb_plac.png" x="293" y="64" width="264" height="193" opacity="' + f(pt) + '"/>';
  function plac(x, y, r, s, k) { return k > 0 ? '<g opacity="' + f(k) + '" transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ') translate(-132 -96)"><image href="' + WB + 'womb_plac.png" width="264" height="193"/></g>' : ""; }
  g += '<g transform="translate(' + f(o.dx || 0) + ' ' + f(o.dy || 0) + ') translate(342 467) rotate(' + f(rot) + ') scale(' + f(o.bs || 1) + ') translate(-342 -467)"><image href="' + WB + 'womb_baby.png" x="70" y="131" width="613" height="647"/></g>';
  g += plac(640, 742, 165, .9, o.plLow || 0);
  if (o.scar) g += '<path d="M466 798 Q520 812 574 806" stroke="#4a0c10" stroke-width="8" fill="none" stroke-linecap="round" opacity="' + f(o.scar) + '"/>' +
    [0, 1, 2, 3, 4, 5].map(function (i) { var x = 474 + i * 19, y = 803 + 3 * Math.sin(i * 1.3); return '<line x1="' + x + '" y1="' + (y - 12) + '" x2="' + (x + 3) + '" y2="' + (y + 12) + '" stroke="#4a0c10" stroke-width="3.4" opacity="' + f(o.scar) + '"/>'; }).join("");
  if (o.plScar) { var k = o.plScar, roots = "";
    for (var i = 0; i < 8; i++) { var x = 470 + i * 14; roots += '<path d="M' + x + ' 776 q' + f(5 * Math.sin(i * 2)) + ' ' + f(22 * k) + ' ' + (4 - i) + ' ' + f(40 * k) + '" stroke="#7a1030" stroke-width="3.4" fill="none" opacity="' + f(k) + '"/>'; }
    g += plac(520, 748, 182, .7, Math.min(1, k * 2)) + roots; }
  if (o.cord) { var c = o.cord, d = "M500 448 C560 520 640 600 700 690 C740 740 770 770 790 820 C800 860 800 900 " + f(790) + " " + f(940), L = 640 * c;
    g += ['#5a1418|19', '#d9707a|13', '#f2b1b5|3'].map(function (q) { q = q.split('|'); return '<path d="' + d + '" stroke="' + q[0] + '" stroke-width="' + q[1] + '" fill="none" stroke-linecap="round" stroke-dasharray="' + f(L) + ' 3000"/>'; }).join(""); }
  return '<g transform="translate(443 550) scale(1 ' + f(br) + ') translate(-443 -550)">' + g + '</g>';
}
function wombZ(z, o, t) {   // z 0 = the whole uterus, 1 = close on the lower segment and the cervix (native 700,760)
  var w = lerp(380, 900, z), sc = w / 887, cx = lerp(150 + .4284 * 700, 330, z), cy = lerp(40 + .4284 * 760, 300, z), id = "wz" + (++CLIPN);
  return '<clipPath id="' + id + '"><rect x="0" y="0" width="640" height="512"/></clipPath><g clip-path="url(#' + id + ')">' + wombAt(cx - 700 * sc, cy - 760 * sc, w, o, t) + '</g>';
}
function wombAt(x, y, w, o, t) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(w / 887) + ')', womb(o, t)); }
function wombCard(o, k, title) {   // our drawing of the whole body in a small card, bottom left
  if (k <= 0) return "";
  return G('', '<rect x="22" y="528" width="236" height="250" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + G('translate(40 540) scale(.25)', BR.pregCut(o)) + T(title || "جوه جسم الأم", 140, 770, 17, INK, 800), k);
}
// 19 · the C-section saves lives: a baby upside down (breech) or lying sideways
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + body({}) + tag("طوارئ", 470, 120, at(u, .2, .3), 26, ORANGE); });
shot([19, 1], still(320, 393, 1), function (u, d, t) { return paper() + wombAt(150, 40, 380, { rot: 0 }, t) + tag("مقلوب", 470, 600, at(u, 0, .3), 30, ORANGE) +
  T("رجليه ناحية عنق الرحم", 470, 680, 20, INK, 800) + wombCard({ pose: "breech" }, at(u, .4, .4)) + label(479, 370, 420, 470, "عنق الرحم", GREEN, at(u, .8, .4), 20); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return paper() + wombAt(150, 40, 380, { rot: lerp(0, -80, at(u, 0, 1.4)), bs: lerp(1, .74, at(u, 0, 1.4)), dx: lerp(0, 60, at(u, 0, 1.4)), dy: lerp(0, 40, at(u, 0, 1.4)) }, t) + tag("نايم بالعرض", 470, 600, at(u, .6, .3), 30, ORANGE) +
  T("مفيش راس ولا رجلين قدام الفتحة", 470, 680, 18, INK, 800) + wombCard({ pose: "transverse" }, 1); });
// 20 · or the placenta blocks the way, or the cord comes first, or your blood pressure is high
shot(20, still(320, 393, 1), function (u, d, t) { var k = at(u, 0, .6);
  return paper() + wombZ(at(u, 0, .8), { rot: 180, bs: .82, dx: -20, dy: -30, plTop: 1 - k, plLow: k }, t) + label(269, 288, 150, 480, "المشيمة", ORANGE, at(u, .6, .3), 24) + label(391, 322, 500, 485, "عنق الرحم", GREEN, at(u, .8, .3), 20) +
    tag("قافلة الطريق", 470, 600, at(u, .7, .3), 30, ORANGE) + wombCard({ placenta: "low" }, at(u, .2, .4)); });
shot([20, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + wombZ(.8, { rot: 180, bs: .82, dx: -20, dy: -30, cord: at(u, .2, 1.8) }, t) + label(412, 400, 260, 480, "الحبل السري", ORANGE, at(u, 1.2, .4), 24) +
    tag("نازل قبل البيبي", 470, 600, at(u, 1.2, .3), 26, ORANGE) + wombCard({ cord: "down" }, 1); });
shot([20, 2], still(320, 393, 1), function (u, d, t) { return paper() + G('translate(320 360) scale(1.4)', gauge(170, at(u, .2, 1))) + T("ضغط الأم", 320, 90, 28, INK, 800) + tag("خطر", 320, 640, at(u, 1.2, .3), 30, ORANGE); });
// 21 · natural-birth pain ends when you deliver… C-section pain starts after
shot(21, still(320, 393, 1), function (u, d, t) {
  var a = at(u, .2, 1.8), b = at(u, 2.6, 1.6);
  return paper() + G('translate(320 380) scale(1.15)', BR.painGraph(a, "nat") + (b > 0 ? BR.painGraph(b, "cs") : "")) + T("الوجع", 70, 200, 22, INK, 800) + T("الولادة", 320, 540, 22, INK, 800) +
    G("", T("طبيعي", 180, 240, 26, GREEN, 800), a) + G("", T("قيصري", 470, 300, 26, ORANGE, 800), b);
});
// 22 · four to six weeks to recover, and a risk of bleeding or a wound infection
shot(22, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 430) scale(1.1)', BR.belly(at(u, 0, 1), true)) + calendar(520, 150, .9, "4–6", "أسابيع", at(u, .3, .4)) + tag("نزيف", 140, 120, at(u, 2.2, .3), 24, ORANGE) + tag("التهاب", 140, 210, at(u, 3.2, .3), 24, ORANGE);
});
// 23 · the scar in the uterus has its say in the next pregnancy: a gap between births
shot(23, still(320, 393, 1), function (u, d, t) { var p = Q(198, 503); return paper() + body({ scar: at(u, .3, .5) }) + label(p[0], p[1], 120, 720, "الندبة", ORANGE, at(u, .6, .4), 26) + calendar(520, 640, .8, "سنة+", "بين الولادتين", at(u, 3, .4)); });
// 24 · every C-section raises the chance the placenta grows into the scar
shot(24, still(320, 393, 1), function (u, d, t) { var k = at(u, .4, 1.6);
  return paper() + wombZ(.75, { rot: 180, bs: .82, dx: -20, dy: -30, scar: 1, plTop: 1 - Math.min(1, k * 2), plScar: k }, t) + label(200, 360, 120, 480, "الندبة", ORANGE, at(u, .2, .4), 24) +
    tag("المشيمة لازقة في الندبة", 400, 600, at(u, 1.6, .3), 22, ORANGE) + wombCard({ scar: 1, placenta: "scar" }, 1); });
// 25 · many think a C-section is easier and safer… no: safer only when there's a reason
shot(25, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 380) scale(.9)', BR.belly(1, false)) + tag("أسهل وأأمن؟", 320, 110, at(u, .2, .3), 30, INK) + cross(320, 110, 1.4, at(u, 2.6, .5));
});
shot([25, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 380) scale(.9)', BR.belly(1, false)) + tag("بس لما يبقى فيه سبب", 320, 110, at(u, 0, .3), 28, GREEN) + check(320, 230, 1.4, at(u, .6, .5), GREEN);
});
// 26 · in short: natural birth is the way God made your body for; the C-section for emergencies
shot(26, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(10 140) scale(.42)', BR.pregCut({ open: .5 })) + arrow(222, 330, 222, 420, GREEN, 7, at(u, .6, .6)) + check(160, 90, 1, at(u, 1.2, .5), GREEN) + T("الطريق الطبيعي", 160, 520, 26, GREEN, 800) +
    G('translate(480 330) scale(.55)', appear(at(u, 3.6, .6), BR.belly(1, false))) + G("", T("للطوارئ", 480, 520, 26, ORANGE, 800) + '<circle cx="480" cy="90" r="34" fill="' + ORANGE + '" opacity="' + f(.3 + .3 * Math.sin(t * 8)) + '"/>' + N("!", 480, 106, 46, "#fbf8f1"), at(u, 3.6, .4));
});
// 27 · in the end you decide with your doctor
shot(27, still(320, 393, 1), function (u, d, t) {
  var s = 1.05, y = 760 - 208 * s, br = (Math.sin(t * 1.4) + 1) / 2;
  var W = PERSON.front({ x: 200, y: y, s: s, legs: "stand", outfit: MOM, breath: br, face: { mouth: "smile", look: [.6, 0] }, head: { turn: .4 } });
  var D = PERSON.front({ x: 450, y: y, s: s * 1.04, legs: "stand", outfit: { base: "doctor", hair: "long", fem: true }, breath: 1 - br, face: { mouth: (u * 4 | 0) % 2 ? "open" : "smile", look: [-.6, 0] }, head: { turn: -.4 },
    arms: [{ to: [370, y - 120], bend: -1, hand: "open", palm: true }, null] });
  return paper() + W.svg + D.svg + tag("اسألي دكتورك", 320, 100, at(u, .4, .3), 28, BLUE);
});

// the summary card's drawing: the two ways side by side
SCENE.outro = function (svg, u, t) {
  return G('translate(20 0) scale(.34)', BR.pregCut({})) + G('translate(440 140) scale(.4)', BR.belly(1, false)) + T("طبيعي", 150, 272, 22, GREEN, 800) + T("قيصري للطوارئ", 440, 272, 22, ORANGE, 800);
};

// ── opening card and bumper ──
var WALLC = "#c8553d";
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: ten women, seven of them light up orange (a C-section). line 1: her body cut open — made for this
  var s = "";
  if (li === 0) { var l = LN[0];
    for (var i = 0; i < 10; i++) { var x = 80 + (i % 5) * 120, y = 290 + Math.floor(i / 5) * 230, k = ease((t - l.start - .2 - i * .08) / .3), on = i < 7 && t > l.start + 1.4 + i * .1;
      var W = PERSON.front({ x: x, y: y, s: .44, legs: "stand", outfit: { base: "womanCasual", hair: "long", fem: true, colors: on ? { shirt: ORANGE, shirtD: "#b85a2a" } : { shirt: "#cfc6b0", shirtD: "#a99f88" } }, face: { mouth: on ? "neutral" : "smile", brows: on ? "worried" : "neutral" } }).svg;
      s += G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(pop(k)) + ') translate(' + f(-x) + ' ' + f(-y) + ')', W); }
    s += G("", T("٧ من ١٠ … قيصري", 320, 690, 34, ORANGE, 800), ease((t - l.start - 2.0) / .3));
  } else {
    var k1 = ease((t - LN[1].start) / .4);
    s += G('translate(70 20) scale(.62)', appear(k1, BR.pregCut({}))) + check(500, 120, 1.1, ease((t - LN[1].start - .9) / .5), OLIVE);
  }
  return s;
};
SCENE.bumper = function (u, t) {
  return '<clipPath id="bmc"><circle cx="90" cy="100" r="70"/></clipPath><g clip-path="url(#bmc)"><g transform="translate(90 100) scale(.36) translate(-260 -300)">' + BR.pregCut({}) + '</g></g>';
};
