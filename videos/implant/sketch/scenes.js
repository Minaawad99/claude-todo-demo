window.CHUNKS = [[0.0, 0.2745, 0.5882], [0.0, 0.6429], [0.0, 0.3333, 0.625], [0.0, 0.4194], [0.0], [0.0, 0.3953, 0.6977], [0.0, 0.2241, 0.5172, 0.8103], [0.0], [0.0, 0.1553, 0.2524, 0.5437, 0.767, 0.9223], [0.0, 0.2927, 0.5366], [0.0], [0.0, 0.1379, 0.4138, 0.6034], [0.0, 0.3182, 0.7955], [0.0, 0.2941, 0.6176, 0.7941], [0.0], [0.0, 0.2299, 0.4483, 0.6207, 0.8391], [0.0], [0.0, 0.2676, 0.5775, 0.7887], [0.0, 0.2, 0.4, 0.8333], [0.0, 0.2, 0.5692, 0.7077], [0.0, 0.1857, 0.3286, 0.7], [0.0, 0.2262, 0.5119, 0.6429, 0.8095], [0.0, 0.3208, 0.6792, 0.9434], [0.0, 0.1867, 0.48, 0.6, 0.8], [0.0, 0.2273, 0.3788, 0.5909, 0.803], [0.0, 0.371, 0.6613], [0.0, 0.4688], [0.0, 0.6304]];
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

// ── «كبسولة منع الحمل» — shots. Drawings in draw.js (IM.*), people from the shared person kit.
// The user's rule for this episode («الاتنين»): every anatomical part first appears as a REAL photo (refs/photos, credited in
// refs/SOURCES.md), taped on the paper with a «صورة حقيقية» tag, and then dissolves into the sketch traced from it.
// Camera: the «طب إزاي؟» move: a dead-still frame for several chunks, then an eased ~1.8 s fly in / out.
var PHD = "../refs/photos/", PHS = {
  rod: ["implanon-04-extracted.jpg", 1400, 1043], applTop: ["implanon-03.jpg", 1400, 838], applSide: ["implanon-05.jpg", 1400, 748],
  removal: ["implanon-02-removal.jpg", 1400, 1050], skin: ["skin-section.jpg", 1168, 1400], brain: ["brain-midsagittal.jpg", 423, 374],
  ovary: ["ovary-corpus-luteum.jpg", 1400, 1339], womb: ["uterus-museum.jpg", 566, 468], appl: ["implanon-01-applicator.jpg", 1400, 1179], cervix: ["cervix.jpg", 640, 380]
};
// real footage (refs/clips, frames at 24 fps from «Implanon implantation», Vera de Kok, CC BY-SA 4.0): the needle going in, and the arm afterwards
var CLIPS = { insert: 84, after: 120 };
(function () { for (var c in CLIPS) for (var i = 1; i <= CLIPS[c]; i++) { var im = new Image(); im.src = "../refs/clips/" + c + "/f" + ("00" + i).slice(-3) + ".jpg"; (window.__pre = window.__pre || []).push(im); } })();
function realClip(c, x, y, w, h, u, k, o) {   // plays the clip at real speed from the shot's start, holds its last frame; taped like the photos, «فيديو حقيقي»
  var i = Math.max(1, Math.min(CLIPS[c], 1 + Math.floor(u * 24))), src = "../refs/clips/" + c + "/f" + ("00" + i).slice(-3) + ".jpg";
  return IM.photo(src, 640, 360, [40, 0, 560, 360], x, y, w, h, k, (o && o.dis) || 0, { tag: false, rot: -1 }) + G("", '<rect x="' + f(x + w - 132) + '" y="' + f(y + h - 40) + '" width="128" height="34" rx="6" fill="' + INK + '"/>' + T("فيديو حقيقي", x + w - 68, y + h - 16, 18, "#fbf8f1", 800), k);
}
(function () { for (var k in PHS) { var im = new Image(); im.src = PHD + PHS[k][0]; (window.__pre = window.__pre || []).push(im); } })();   // decode before the first frame
// the real photo in a box (whole picture, cropped to the box's shape); k fades it in, dis dissolves it toward the drawing
function real(key, x, y, w, h, k, dis, o) { var p = PHS[key], c = (o && o.crop) || [0, 0, p[1], p[2]]; return IM.photo(PHD + p[0], p[1], p[2], c, x, y, w, h, k, dis, o); }
// photo → drawing: the photo holds, then from u0 the drawing builds over it while the photo fades
function morph(u, u0, photoSvg, drawingSvg) { var k = at(u, u0, .9); return (k < 1 ? photoSvg(k) : "") + (k > 0 ? appear(k, drawingSvg) : ""); }

var WOMAN = { hair: "long", fem: true }, WCOL = Object.assign({}, PERSON.colors, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" });
function halo(cx, cy, r, ph, col) {   // a soft glow that breathes behind what's being talked about (the calm life qa.py needs)
  var k = .2 + .18 * Math.sin(window.__t * 2.4 + (ph || 0)); return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + r + '" fill="' + (col || ORANGE) + '" opacity="' + k.toFixed(3) + '" filter="url(#soft)"/>'; }
function breathe(cx, cy, amp, ph, inner) { var k = 1 + amp * Math.sin(window.__t * 1.9 + (ph || 0)); return (inner ? halo(cx, cy, 200, ph) : '') + '<g transform="translate(' + cx + ' ' + cy + ') scale(' + k.toFixed(4) + ') translate(' + (-cx) + ' ' + (-cy) + ')">' + inner + '</g>'; }
function blink(t, o) { return Math.sin(t * 2.3 + (o || 0)) > .97 ? .08 : 1; }
function face(x, y, sz, fc, k) {   // her face in a framed box (iconBox look); she breathes, tilts and blinks
  return halo(x, y, sz * .9, 1) + iconBox(x, y, sz, '<clipPath id="fc' + (++CLIPN) + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#fc' + CLIPN + ')">' +
    PERSON.head([0, sz * .1 + 5 * Math.sin(window.__t * 1.6)], sz / 80, 5 * Math.sin(window.__t * 1.1), { face: Object.assign({}, fc, { eyes: blink(window.__t) * (fc.eyes || 1) }), _of: WOMAN }, WCOL) + '</g>', k);
}
function cal(x, y, txt, k, sz) { sz = sz || 130; return iconBox(x, y, sz, '<rect x="-40" y="-34" width="80" height="70" rx="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-40" y="-34" width="80" height="18" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>' +
  '<path d="M-24 -42 V-28 M24 -42 V-28" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' + T(txt, 0, 20, txt.length > 6 ? 15 : 19, INK, 800), k); }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .68 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-20" width="' + f(w) + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 9, sz, "#fbf8f1", 800)); }
function qmark(x, y, k, t) { return G("", T("؟", x, y + 4 * Math.sin((t || 0) * 2), 130, ORANGE, 800), k); }
function stopwatch(x, y, r, k, t) {   // a stopwatch whose hand sweeps once per «minute» (sped up), ring filling
  k = pop(k); if (k <= 0) return ""; var a = ((t || 0) * .9) % 1 * Math.PI * 2;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="-10" y="' + f(-r - 18) + '" width="20" height="12" fill="' + INK + '"/><circle r="' + r + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' +
    '<path d="M0 0 L0 ' + f(-r) + ' A' + r + ' ' + r + ' 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + f(Math.sin(a) * r) + ' ' + f(-Math.cos(a) * r) + ' Z" fill="' + ORANGE + '" opacity=".25"/>' +
    '<path d="M0 0 L' + f(Math.sin(a) * r * .85) + ' ' + f(-Math.cos(a) * r * .85) + '" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round"/><circle r="5" fill="' + INK + '"/>');
}

// ── the inner side of her upper arm, close up, traced from the real photo (refs/photos/implanon-02-removal.jpg) and arm anatomy:
// the arm is raised and turned out (the position for the implant), the armpit off the left edge, the elbow at the right.
// The biceps' bulge runs along the top edge, the triceps' softer curve along the bottom, the groove between them along
// the middle (the brachial vessels and nerves run under it, so the implant goes behind it, over the triceps), and the
// inner elbow knob (medial epicondyle) at the bottom right — the landmark the doctor measures 8–10 cm up from.
var ARM = { rx: 230, ry: 478, L: 150 };   // the implant's place on this arm (centre, length)
function armClose(o) { return breathe(300, 420, .012, 0, armClose0(o)); }
function armClose0(o) {
  o = o || {}; var g = "";
  // the upper arm runs left→right (armpit off the left edge), the elbow bends at the right and the forearm goes up toward her head
  var out = [[-60, 186], [100, 176], [260, 186], [400, 210], [500, 236], [528, 200], [544, 100], [556, -40], [770, -40], [752, 140], [716, 300], [676, 440], [640, 548], [604, 600], [540, 598], [440, 602], [300, 608], [150, 608], [-60, 606]];
  g += '<path d="M' + out.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + IM.C.SKIN + '" stroke="none"/>';
  g += IM.line(out.slice(0, 6), INK, 2.6) + IM.line(out.slice(5, 8), INK, 2.6) + IM.line(out.slice(8, 15), INK, 2.6) + IM.line(out.slice(14), INK, 2.6);
  // shading: the underside of the arm, the forearm's far side, the groove between biceps and triceps, the biceps' edge
  g += '<path d="M-60 560 Q 200 580 440 574 Q 560 570 610 590 L604 600 L540 598 L-60 606 Z" fill="' + IM.C.SKIND + '" opacity=".4"/>';
  g += '<path d="M700 -40 L770 -40 L752 140 L716 300 L690 380 Q 700 200 700 -40 Z" fill="' + IM.C.SKIND + '" opacity=".35"/>';
  g += IM.line([[-60, 392], [80, 386], [220, 380], [340, 378], [450, 388], [530, 404]], IM.C.SKIND, 3, ' opacity=".9"') + IM.line([[-60, 300], [100, 290], [260, 288], [400, 300], [490, 326]], IM.C.SKIND, 2, ' opacity=".55"');
  // the elbow: the crease where the forearm folds, the inner elbow knob (medial epicondyle) at the bottom
  g += IM.line([[512, 250], [540, 300], [552, 360]], IM.C.SKIND, 2.6) + '<ellipse cx="588" cy="572" rx="24" ry="16" fill="' + IM.C.SKIND + '" opacity=".65"/>' + IM.line([[566, 560], [588, 552], [610, 560]], INK, 1.4, ' opacity=".5"');
  if (o.sleeve !== false) g += '<path d="M-60 166 L36 170 Q 58 400 36 626 L-60 626 Z" fill="#e9d6c3" stroke="' + INK + '" stroke-width="2.4"/>' + IM.line([[26, 180], [40, 400], [26, 614]], "#c9b29c", 3);
  if (o.measure) g += measure(ARM.rx + ARM.L / 2 + 6, 640, 588, 640, o.measure, "8–10 سنتي", 15);
  // the implant under the skin: a faint raised line, or drawn clearly when o.show
  var rx = ARM.rx, ry = ARM.ry, L = ARM.L;
  if (o.bump) g += '<rect x="' + f(rx - L / 2 - 14) + '" y="' + f(ry - 16) + '" width="' + f(L + 28) + '" height="32" rx="16" fill="' + ORANGE + '" opacity="' + f(.12 * o.bump * (1 + Math.sin(window.__t * 2.4))) + '"/>';
  if (o.bump) g += G("", '<rect x="' + f(rx - L / 2 - 4) + '" y="' + f(ry - 6) + '" width="' + f(L + 8) + '" height="12" rx="6" fill="#f2cdb9" stroke="' + IM.C.SKIND + '" stroke-width="1.6"/>', o.bump);
  if (o.show) g += G("", IM.rod(rx, ry, L, 0, { glow: o.glow || 0 }), o.show);
  if (o.site) g += G("", '<circle cx="' + f(rx + L / 2 + 6) + '" cy="' + f(ry) + '" r="4" fill="#b8463a"/>', o.site);
  if (o.ring) g += G("", '<circle cx="' + f(rx + L / 2 + 6) + '" cy="' + f(ry) + '" r="' + f(40 + 3 * Math.sin(window.__t * 2.4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3.5" stroke-dasharray="9 7"/>', o.ring);
  return g;
}
// a fingertip pressing the skin (her friend's hand, from the kit), pointing down at (x, y)
function finger(x, y, k) {   // her friend\'s forearm comes in from above and the fingertip presses the skin at (x, y)
  var s = 3.0, w = [x, y - 132], dy = -40 * (1 - k) - 12 * (1 - Math.cos(window.__t * 2.8));   // presses, lifts, presses again
  return G('translate(0 ' + f(dy) + ')', '<path d="M' + f(w[0] - 34) + ' ' + f(w[1] + 6) + ' L' + f(w[0] - 60) + ' -80 L' + f(w[0] + 60) + ' -80 L' + f(w[0] + 34) + ' ' + f(w[1] + 6) + ' Z" fill="#d9a088" stroke="' + INK + '" stroke-width="2.4"/>' + PERSON.hand(w, Math.PI / 2 + .05, "point", 1, s, Object.assign({}, WCOL, { skin: "#d9a088", skinD: "#bf866f" })));
}

// 4 · «طب الكبسولة دي إيه أصلاً؟» — the real implant, taken out, next to a tape measure
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + real("rod", 60, 200, 520, 388, at(u, 0, .35)) + qmark(540, 150, at(u, .5, .3), t); });
// 5 · a soft plastic rod, 4 cm long, 2 mm thick — the photo dissolves into the drawing traced from it
function rodBig(u, t, o) { o = o || {}; return IM.rod(320, 330, 480, 0, o) + (o.ruler === false ? "" : ruler(80, 420, 480, 4)); }
function ruler(x, y, w, n) {   // the tape measure under the rod in the photo: 0..n cm
  var s = '<rect x="' + f(x - 20) + '" y="' + y + '" width="' + f(w + 40) + '" height="56" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i <= n * 10; i++) { var xx = x + w * i / (n * 10), h = i % 10 === 0 ? 24 : i % 5 === 0 ? 16 : 10; s += '<path d="M' + f(xx) + ' ' + y + ' v' + h + '" stroke="' + INK + '" stroke-width="' + (i % 10 === 0 ? 2 : 1.2) + '"/>'; if (i % 10 === 0) s += N(String(i / 10), xx, y + 48, 18, INK); }
  return s;
}
shot(5, still(320, 393, 1), function (u, d, t) {
  return paper() + morph(u, .4, function (k) { return real("rod", 60, 200, 520, 388, 1, k); }, rodBig(u, t, { glow: .3 })) + G("", T("طري", 470, 250, 26, OLIVE, 800), at(u, 1.1, .3));
});
shot([5, 1], still(320, 393, 1), function (u, d, t) { return paper() + rodBig(u, t, { glow: .3 }) + measure(80, 280, 560, 280, at(u, .1, .8), "4 سنتي", 22); });
shot([5, 2], fly([320, 393, 1], [548, 335, 2.6], 1.8), function (u, d, t) {
  return paper() + rodBig(u, t, { glow: .3 }) + measure(80, 280, 560, 280, 1, "4 سنتي", 22) + G("", '<path d="M590 312 V348" stroke="' + ORANGE + '" stroke-width="2.4"/><path d="M582 312 H598 M582 348 H598" stroke="' + ORANGE + '" stroke-width="2"/>' + T("2 مللي", 640, 338, 14, ORANGE, 800, "start"), at(u, 1.6, .4)) +
    G("", IM.match(320, 380, 500, 0), at(u, .9, .5) * .0);
});
// 6 · inside it a hormone like progesterone, the one her body makes when she's pregnant
shot(6, fly([548, 335, 2.6], [320, 360, 1.15], 1.8), function (u, d, t) { return paper() + IM.rod(320, 330, 480, 0, { cut: at(u, .6, 1.4), glow: .3 }); });
shot([6, 1], still(320, 360, 1.15), function (u, d, t) {
  return paper() + IM.rod(320, 330, 480, 0, { cut: 1, glow: .4 }) + label(330, 330, 420, 200, "هرمون", ORANGE, at(u, 0, .5), 18) + G("", IM.steroid(220, 210, 1.4), at(u, .5, .4));
});
shot([6, 2], still(320, 360, 1.15), function (u, d, t) {
  var wb = '<g transform="translate(0 4) scale(.42)">' + IM.womb(0, -30, .8, {}) + '</g>' + '<path d="M-6 -36 q 12 -6 14 6 q 2 14 -12 16 q -10 0 -10 -10 q 0 -8 8 -12" fill="#f2c9b8" stroke="' + INK + '" stroke-width="1.6"/>';
  return paper() + IM.rod(320, 330, 480, 0, { cut: 1, glow: .4 }) + label(330, 330, 420, 200, "هرمون", ORANGE, 1, 18) + IM.steroid(220, 210, 1.4) + iconBox(320, 560, 170, wb + T("وإنتي حامل", 0, 72, 17, INK, 800), at(u, .3, .3));
});
// 7 · «طب بتدخل الدراع إزاي؟» — her, standing, a pen in her writing hand
function her(x, y, s, fc, arms, extra) { return PERSON.front(Object.assign({ x: x, y: y, s: s, outfit: "womanCasual", breath: .5 + .5 * Math.sin(window.__t * 1.7), face: Object.assign({}, fc || {}, { eyes: blink(window.__t) * ((fc && fc.eyes) || 1) }) }, arms ? { arms: arms } : {}, extra || {})).svg; }
function pen(x, y, a) { return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a || -30) + ')', '<rect x="-4" y="-46" width="8" height="70" rx="3" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M-4 24 L0 36 L4 24 Z" fill="#e9d6c3" stroke="' + INK + '" stroke-width="1.4"/>'); }
shot(7, still(320, 393, 1), function (u, d, t) {
  var p = PERSON.front({ x: 320, y: 470, s: 1.25, outfit: "womanCasual", face: { mouth: "o", brows: "raised", eyes: blink(t) }, breath: .5 + .5 * Math.sin(t * 1.7), arms: [{ rel: [-14, 96], hand: "fist" }, {}] });
  var w = p.joints.wrist;
  return paper() + p.svg + qmark(130, 260, at(u, .2, .3), t);
});
// 8 · the doctor numbs a small patch on the arm she doesn't write with, then the needle carrying the implant goes under the skin
shot(8, still(320, 393, 1), function (u, d, t) { return paper() + armClose({ site: at(u, .8, .3) }) + IM.syringe(ARM.rx + ARM.L / 2 + 8, ARM.ry - 4, 1, -24, at(u, .6, d)) + chip("بنج موضعي", 470, 120, BLUE, at(u, .2, .3)); });
shot([8, 1], still(320, 393, 1), function (u, d, t) { return paper() + armClose({ site: 1, ring: at(u, 0, .4) }) + chip("بنج موضعي", 470, 120, BLUE, 1); });
shot([8, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + armClose({ site: 1, ring: 1 }) + iconBox(510, 110, 150, '<g transform="scale(.9)">' + PERSON.hand([-34, 10], -.5, "fist", 1, 1, WCOL) + pen(10, -4, -35) + '</g>', at(u, .1, .3)) + cross(510, 110, 1.05, at(u, .6, .5)) + label(ARM.rx, ARM.ry, 150, 700, "الدراع التانية", OLIVE, at(u, .8, .5), 16);
});
shot([8, 3], still(320, 393, 1), function (u, d, t) {   // the real insertion: the applicator's needle going in under the skin of the inner arm
  return paper() + realClip("insert", 40, 200, 560, 315, u, at(u, 0, .3)) + label(300, 470, 470, 640, "الإبرة جواها الكبسولة", ORANGE, at(u, .6, .5), 15);
});
// … under the skin: a real micrograph of skin dissolves into the cut-open skin, the needle slides along just under it
var SK = { x: 110, y: 200, w: 470 };
function skin(o) { return IM.skinCut(SK.x, SK.y, SK.w, o).svg; }
shot([8, 4], still(320, 420, 1), function (u, d, t) {
  var nd = at(u, .9, 1.4) - 0;
  return paper() + morph(u, 1.0, function (k) { return real("skin", 70, 190, 500, 520, at(u, 0, .3), k, { crop: [0, 0, 1168, 1220] }); },
    skin({ labels: u > .9, rod: { x: .45, len: 220, k: nd }, needle: nd * .82 }));
});
shot([8, 5], still(320, 420, 1), function (u, d, t) {   // the needle pulls back; the implant stays lying flat under the skin
  var b = at(u, .1, 1.1); return paper() + skin({ labels: true, rod: { x: .45, len: 220, k: 1 }, needle: .82 * (1 - b) - .15 * b }) + label(250, 390, 470, 140, "تحت الجلد", OLIVE, at(u, .8, .5), 17);
});
// 9 · no cut, no stitch, the whole thing a minute
shot(9, still(320, 393, 1), function (u, d, t) { return paper() + realClip("after", 40, 200, 560, 315, t - LN[9].start, 1) + chip("جرح", 160, 600, INK, at(u, 0, .3)) + cross(160, 600, .8, at(u, .4, .5)); });
shot([9, 1], still(320, 393, 1), function (u, d, t) { return paper() + realClip("after", 40, 200, 560, 315, t - LN[9].start, 1) + chip("جرح", 160, 600, INK, 1) + cross(160, 600, .8, 1) + chip("غرزة", 330, 600, INK, at(u, 0, .3)) + cross(330, 600, .8, at(u, .4, .5)); });
shot([9, 2], still(320, 393, 1), function (u, d, t) { return paper() + realClip("after", 40, 200, 560, 315, t - LN[9].start, 1) + chip("جرح", 160, 600, INK, 1) + cross(160, 600, .8, 1) + chip("غرزة", 330, 600, INK, 1) + cross(330, 600, .8, 1) + stopwatch(510, 610, 56, at(u, 0, .3), t) + G("", T("دقيقة", 510, 710, 24, ORANGE, 800), at(u, .4, .3)); });
// 10 · «طب بتمنع الحمل إزاي؟» — back to the skin, the implant in place
shot(10, still(320, 420, 1), function (u, d, t) { return paper() + skin({ rod: { x: .45, len: 220, k: 1 }, glow: .6 }) + qmark(520, 150, at(u, .3, .3), t); });
// 11 · every day a tiny amount of hormone leaves the implant for the blood
shot(11, still(320, 420, 1), function (u, d, t) { return paper() + skin({ rod: { x: .45, len: 220, k: 1 }, rel: .4 * at(u, 0, 1), glow: .6 }) + cal(500, 120, "كل يوم", at(u, .1, .3), 120); });
shot([11, 1], fly([320, 420, 1], [274, 470, 2.0], 1.8), function (u, d, t) { return paper() + skin({ rod: { x: .45, len: 220, k: 1 }, rel: .5, glow: .6 }); });
shot([11, 3], still(274, 470, 2.0), function (u, d, t) { return paper() + skin({ rod: { x: .45, len: 220, k: 1 }, rel: .7, glow: .6, cap: 1, flow: at(u, .2, 1) }) + label(420, 480, 450, 545, "الدم", "#b8463a", at(u, .6, .5), 12); });
// 12 · like an air freshener, giving off its scent slowly for months
shot(12, still(320, 393, 1), function (u, d, t) { return paper() + IM.freshener(320, 420, 2.2, t) + chip("معطر جو", 320, 160, BLUE, at(u, .1, .3)); });
shot([12, 2], still(320, 393, 1), function (u, d, t) {
  var s = paper() + IM.freshener(320, 420, 2.2, t) + chip("معطر جو", 320, 160, BLUE, 1);
  for (var i = 0; i < 6; i++) s += cal(110 + (i % 3) * 210, 640 + 0 * i, "شهر " + (i + 1), at(u, i * .18, .3) * (i < 3 ? 1 : 0), 110);
  return s;
});
// 13 · the hormone reaches the brain: the brain thinks she's pregnant and stops sending the ovulation signal
// (the brain is drawn facing right, as the real midline photo: refs/photos/brain-midsagittal.jpg)
function brainD(o) { return '<g transform="translate(640 0) scale(-1 1)">' + IM.brain(270, 509, 1.0, o) + '</g>'; }   // pituitary lands at (370, 509)
function dots(x0, y0, x1, y1, t, n, col) { var s = ""; for (var i = 0; i < n; i++) { var u = (t * .25 + i / n) % 1; s += '<circle cx="' + f(lerp(x0, x1, u) + 8 * Math.sin(u * 9 + i)) + '" cy="' + f(lerp(y0, y1, u)) + '" r="5" fill="' + (col || ORANGE) + '" opacity="' + f(Math.min(1, (1 - u) * 3)) + '"/>'; } return s; }
shot(13, still(320, 393, 1), function (u, d, t) {
  return paper() + morph(u, 1.0, function (k) { return real("brain", 40, 160, 560, 495, at(u, 0, .3), k); }, brainD({}) + dots(360, 780, 372, 530, t, 7) );
});
shot([13, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + brainD({ hl: at(u, 0, .6) }) + dots(360, 780, 372, 530, t, 7) + label(330, 470, 470, 180, "المخ فاكرك حامل", ORANGE, at(u, .3, .5), 16);
});
shot([13, 2], fly([320, 393, 1], [400, 540, 1.8], 1.8), function (u, d, t) { return paper() + brainD({ hl: 1, stop: at(u, .6, .6) > .5 }) + dots(360, 780, 372, 530, t, 7); });
shot([13, 3], still(400, 540, 1.8), function (u, d, t) {
  return paper() + brainD({ hl: 1, stop: true }) + dots(360, 780, 372, 530, t, 7) + G("", '<path d="M380 560 Q 420 620 520 640" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-dasharray="12 9"/>' + T("إشارة التبويض", 470, 600, 15, ORANGE, 800), at(u, 0, .4)) + cross(452, 625, .6, at(u, .5, .5));
});
// 14 · so the ovary doesn't release an egg at all (real ovary cut open → the drawing)
shot(14, still(320, 393, 1), function (u, d, t) {
  var ov = IM.ovary(320, 400, 5.2, { fol: .25 + .03 * Math.sin(t * 1.8), quiet: true });
  return paper() + morph(u, 1.0, function (k) { return real("ovary", 90, 160, 460, 440, at(u, 0, .3), k); }, ov + label(250, 330, 140, 150, "المبيض", OLIVE, at(u - 1.4, 0, .5), 18)) +
    (u > 1.3 ? G("", '<circle cx="' + f(395 + 8 * Math.sin(t * 2)) + '" cy="250" r="22" fill="#f3d27a" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="6 5"/>', .6) + cross(395, 250, .8, at(u, 1.5, .5)) + T("بويضة", 470, 205, 20, ORANGE, 800) : "");
});
// 15 · and the mucus at the neck of the womb turns thick as honey, so sperm can't get through (real womb → drawing)
var WB = [320, 330, 1.25];
function wombD(o) { return IM.womb(WB[0], WB[1], WB[2], Object.assign({ cut: true, ovL: { fol: .2, quiet: true }, ovR: { fol: .2, quiet: true } }, o || {})); }
shot(15, still(320, 393, 1), function (u, d, t) {
  return paper() + morph(u, 1.0, function (k) { return real("womb", 70, 180, 500, 414, at(u, 0, .3), k); }, wombD({}) + label(320, 200, 470, 120, "الرحم", OLIVE, at(u - 1.4, 0, .5), 18));
});
shot([15, 1], still(320, 393, 1), function (u, d, t) { return paper() + real("cervix", 60, 210, 520, 309, at(u, 0, .3)) + label(320, 365, 470, 640, "عنق الرحم", OLIVE, at(u, .4, .5), 18); });
function spermUp(t, n, stop) { var s = ""; for (var i = 0; i < n; i++) { var u = (t * .18 + i / n) % 1, y = lerp(760, stop ? 620 : 470, Math.min(1, u * 1.4)), x = 320 + (i - n / 2) * 7 + 4 * Math.sin(t * 3 + i); s += IM.sperm(x, y, .5, -90 + (i - n / 2) * 6, t * 9 + i); } return s; }
shot([15, 2], still(320, 560, 2.0), function (u, d, t) { return paper() + wombD({ mucus: at(u, 0, 1) }) + label(330, 520, 450, 470, "عنق الرحم", OLIVE, 1, 12) + iconBox(430, 610, 80, IM.honey(0, 6, .62, t), at(u, .4, .3)); });
shot([15, 3], still(320, 560, 2.0), function (u, d, t) { return paper() + wombD({ mucus: 1 }) + iconBox(430, 610, 80, IM.honey(0, 6, .62, t), 1) + spermUp(t, 6, true); });
shot([15, 4], still(320, 560, 2.0), function (u, d, t) { return paper() + wombD({ mucus: 1 }) + iconBox(430, 610, 80, IM.honey(0, 6, .62, t), 1) + spermUp(t, 6, true) + cross(320, 600, .55, at(u, .2, .5)); });
// 16 · «طب ليه أضمن من البرشام؟» — the pill strip beside the implant
shot(16, still(320, 393, 1), function (u, d, t) { return paper() + halo(320, 420, 220, 2) + IM.blister(320, 290, 1.4 * (1 + .02 * Math.sin(window.__t * 1.9 + 2)), 9, -1) + IM.rod(320, 560, 360, 0, { glow: .5 }) + qmark(560, 130, at(u, .3, .3), t); });
// 17 · the bio line (the user's rule for every video): the question's drawing holds, a yellow pill «اللينك في البايو ↑»
function bioPill(k) { k = pop(k); if (k <= 0) return ""; return G('translate(320 70) scale(' + f(k * (1 + .04 * Math.sin(window.__t * 3))) + ')', '<rect x="-150" y="-30" width="300" height="60" rx="30" fill="#f2c94c" stroke="' + INK + '" stroke-width="2.4"/>' + T("اللينك في البايو ↑", 0, 10, 28, "#1a1a1a", 900)); }
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + halo(320, 420, 220, 2) + IM.blister(320, 290, 1.4 * (1 + .02 * Math.sin(window.__t * 1.9 + 2)), 9, -1) + IM.rod(320, 560, 360, 0, { glow: .5 + .2 * Math.sin(t * 2) }) + qmark(560, 130, 1, t) + bioPill(at(u, .2, .4)); });
// 18 · the pill can be forgotten; the implant works on its own, day and night
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + halo(320, 420, 220, 2) + IM.blister(320, 290, 1.4 * (1 + .02 * Math.sin(window.__t * 1.9 + 2)), 12, -1) + IM.rod(320, 560, 360, 0, { glow: .5 }); });
shot([18, 1], still(320, 393, 1), function (u, d, t) { return paper() + halo(320, 420, 220, 2) + IM.blister(320, 290, 1.4 * (1 + .02 * Math.sin(window.__t * 1.9 + 2)), 12, 9) + IM.rod(320, 560, 360, 0, { glow: .5 }) + chip("اتنسى", 470, 140, ORANGE, at(u, .3, .3)); });
function sunMoon(x, y, t) {   // day and night: the sun and the moon taking turns round a small arc
  var a = t * .9, s = "";
  s += G('translate(' + f(x + Math.cos(a) * 60) + ' ' + f(y + Math.sin(a) * 30) + ')', '<circle r="20" fill="#e9b949" stroke="' + INK + '" stroke-width="2"/>');
  s += G('translate(' + f(x - Math.cos(a) * 60) + ' ' + f(y - Math.sin(a) * 30) + ')', '<path d="M8 -18 A20 20 0 1 0 8 18 A14 14 0 1 1 8 -18 Z" fill="#cfd6dc" stroke="' + INK + '" stroke-width="2"/>');
  return s;
}
shot([18, 2], still(320, 393, 1), function (u, d, t) { return paper() + G("", halo(320, 420, 220, 2) + IM.blister(320, 290, 1.4 * (1 + .02 * Math.sin(window.__t * 1.9 + 2)), 12, 9), 1 - .6 * at(u, 0, .5)) + IM.rod(320, 560, 360, 0, { glow: .6 + .4 * at(u, 0, .5), rel: .5 }) + check(560, 560, 1, at(u, .5, .5)); });
shot([18, 3], still(320, 393, 1), function (u, d, t) { return paper() + G("", halo(320, 420, 220, 2) + IM.blister(320, 290, 1.4 * (1 + .02 * Math.sin(window.__t * 1.9 + 2)), 12, 9), .4) + IM.rod(320, 560, 360, 0, { glow: 1, rel: .5 }) + check(560, 560, 1, 1) + iconBox(320, 680, 170, sunMoon(0, 0, t), at(u, 0, .3)); });
// 18 · as a result, out of 2,000 women with it, only one may get pregnant in a year
function grid(k, one, t) {   // 2,000 women as 40 × 50 small dots; one of them orange and ringed
  var s = "", n = Math.floor(2000 * k);
  for (var i = 0; i < n; i++) { var c = i % 40, r = Math.floor(i / 40); s += '<rect x="' + f(48 + c * 13.5) + '" y="' + f(120 + r * 12.6) + '" width="9" height="9" rx="4.5" fill="#9e9484"/>'; }
  if (one) { var cx = 48 + 27 * 13.5 + 4.5, cy = 120 + 31 * 12.6 + 4.5; s += '<rect x="' + f(cx - 4.5) + '" y="' + f(cy - 4.5) + '" width="9" height="9" rx="4.5" fill="' + ORANGE + '"/>' + G("", '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(16 + 2 * Math.sin(t * 3)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>', one); }
  return s;
}
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + grid(at(u, 0, 1.6), 0, t) + G("", '<rect x="150" y="10" width="340" height="80" fill="' + PAPER + '"/>' + N(count(2000, at(u, 0, 1.6)), 320, 76, 56, INK), 1); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return paper() + grid(1, at(u, 0, .4), t) + N("2,000", 320, 76, 56, INK); });
shot([19, 3], fly([320, 393, 1], [418, 515, 2.2], 1.8), function (u, d, t) { return paper() + grid(1, 1, t) + N("2,000", 320, 76, 56, INK) + G("", T("واحدة بس", 418, 470, 16, ORANGE, 800), at(u, 1.2, .3)); });
// 19 · some medicines weaken it (some epilepsy and TB drugs): tell the doctor
function bottle(x, y, s, lab) { return halo(x, y, 110 * (s || 1), x) + G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(3 * Math.sin(window.__t * 2 + x)) + ') scale(' + (s || 1) + ')', '<rect x="-40" y="-40" width="80" height="110" rx="10" fill="#c98a4b" stroke="' + INK + '" stroke-width="2.4" opacity=".95"/><rect x="-44" y="-62" width="88" height="26" rx="5" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.2"/><rect x="-32" y="-8" width="64" height="50" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.6"/>' + T(lab, 0, 24, 17, INK, 800)); }
shot(20, still(320, 393, 1), function (u, d, t) { return paper() + IM.rod(320, 330, 380, 0, { glow: .7, rel: .5 }) + G("", bottle(320, 560, 1.4, "دوا"), at(u, .2, .4)); });
shot([20, 1], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, 1); return paper() + IM.rod(320, 330, 380, 0, { glow: .7 * (1 - k) + .1, rel: .5 * (1 - .8 * k) }) + bottle(320, 560, 1.4, "دوا") + arrow(320, 460, 320, 380, ORANGE, 5, at(u, .1, .4)); });
shot([20, 2], still(320, 393, 1), function (u, d, t) { return paper() + IM.rod(320, 330, 380, 0, { glow: .1, rel: .1 }) + bottle(200, 560, 1.2, "صرع") + bottle(440, 560, 1.2, "سل"); });
shot([20, 3], still(320, 393, 1), function (u, d, t) {
  var doc = PERSON.front({ x: 320, y: 440, s: 1.1, outfit: { base: "doctor", hair: "long", fem: true }, face: { mouth: Math.sin(t * 7) > 0 ? "open" : "smile", eyes: blink(t) }, breath: .5 + .5 * Math.sin(t * 1.7), arms: [{}, { rel: [62, -70], bend: 1, hand: "point" }] }).svg;
  return paper() + doc + iconBox(520, 130, 140, bottle(0, -6, .8, "دوا"), at(u, .1, .3)) + chip("قوليلها", 140, 140, BLUE, at(u, .3, .3));
});
// 20 · the most common bother: the period becomes irregular — sometimes less, sometimes gone, sometimes spotting
function month(x, y, pattern, k, t) { return breathe(x, y, .02, 1, month0(x, y, pattern, k, t)); }
function month0(x, y, pattern, k, t) {   // a month's calendar (5 × 7) with the bleeding days as drops; pattern: day → size 0..1
  var s = '<rect x="' + (x - 140) + '" y="' + (y - 120) + '" width="280" height="250" rx="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="' + (x - 140) + '" y="' + (y - 120) + '" width="280" height="34" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>';
  var dd = ((t || 0) * 3.2) % 35, di = Math.floor(dd), dx = x - 120 + (di % 7) * 40 + (dd - di) * 40, dy2 = y - 60 + Math.floor(di / 7) * 40;   // «today» sliding through the days
  s += '<rect x="' + f(Math.min(dx, x + 120) - 18) + '" y="' + f(dy2 - 18) + '" width="36" height="36" rx="6" fill="' + ORANGE + '" opacity=".22" stroke="' + ORANGE + '" stroke-width="2"/>';
  for (var i = 0; i < 35; i++) { var cx = x - 120 + (i % 7) * 40, cy = y - 60 + Math.floor(i / 7) * 40, v = (pattern[i] || 0) * k; s += '<rect x="' + (cx - 16) + '" y="' + (cy - 16) + '" width="32" height="32" fill="none" stroke="#c9bfa9" stroke-width="1"/>';
    if (v > 0) { var r = (4 + 9 * v) * (1 + .12 * Math.sin((t || 0) * 3 + i)); s += '<path d="M' + cx + ' ' + f(cy - r * 1.4) + ' Q ' + f(cx + r) + ' ' + f(cy) + ' ' + cx + ' ' + f(cy + r * .8) + ' Q ' + f(cx - r) + ' ' + f(cy) + ' ' + cx + ' ' + f(cy - r * 1.4) + ' Z" fill="#b8463a" stroke="' + INK + '" stroke-width="1.2"/>'; } }
  return s;
}
var REG = { 2: 1, 3: .9, 4: .8, 5: .6, 6: .4 }, LESS = { 2: .45, 3: .35, 4: .25 }, NONE = {}, SPOT = { 1: .15, 9: .2, 15: .12, 22: .18, 27: .15, 33: .12 };
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + month(320, 380, REG, at(u, 0, .6), t) + G("", T("الدورة", 320, 205, 26, INK, 800), 1); });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return paper() + month(320, 380, REG, 1, t) + T("الدورة", 320, 205, 26, INK, 800) + chip("مش منتظمة", 320, 590, ORANGE, at(u, .2, .3)); });
shot([21, 2], still(320, 393, 1), function (u, d, t) { return paper() + month(320, 380, LESS, 1, t) + chip("تقل", 320, 590, "#8a6a52", at(u, 0, .3)); });
shot([21, 3], still(320, 393, 1), function (u, d, t) { return paper() + month(320, 380, NONE, 1, t) + chip("تختفي", 320, 590, "#8a6a52", at(u, 0, .3)); });
shot([21, 4], still(320, 393, 1), function (u, d, t) { return paper() + month(320, 380, SPOT, at(u, 0, .8), t) + chip("نقط", 320, 590, "#8a6a52", at(u, 0, .3)); });
// 21 · many women think it delays having children after it's removed. No.
shot(22, still(320, 393, 1), function (u, d, t) { return paper() + face(320, 300, 260, { mouth: "frown", brows: "worried", look: [0, .3] }, at(u, 0, .3)); });
shot([22, 1], still(320, 393, 1), function (u, d, t) { return paper() + face(320, 300, 260, { mouth: "frown", brows: "worried", look: [0, .3] }, 1) + chip("بتأخّر الخلفة؟", 320, 540, INK, at(u, .1, .3)); });
shot([22, 3], still(320, 393, 1), function (u, d, t) { return paper() + face(320, 300, 260, { mouth: "o", brows: "raised", eyes: 1.2 }, 1) + chip("بتأخّر الخلفة؟", 320, 540, INK, 1) + cross(320, 540, 1.2, at(u, 0, .5)); });
// 22 · once removed, the hormone leaves the blood within days, and ovulation returns within weeks
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + real("removal", 60, 190, 520, 390, at(u, 0, .3)) + G("", T("بتتشال", 320, 680, 26, INK, 800), at(u, .4, .3)); });
function levelGraph(x, y, w, h, k, t) {   // hormone in the blood: steady, then after removal it drops to zero within a few days
  var s = '<path d="M' + x + ' ' + (y - h) + ' V' + y + ' H' + (x + w) + '" stroke="' + INK + '" stroke-width="2.4" fill="none"/>', pts = [], rm = x + w * .35;
  for (var i = 0; i <= 40; i++) { var xx = x + w * i / 40; if (xx > x + w * k) break; var v = xx < rm ? .8 + .02 * Math.sin(i) : .8 * Math.exp(-(xx - rm) / (w * .06)); pts.push([xx, y - h * v]); }
  if (pts.length > 1) s += '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linejoin="round"/>';
  s += '<path d="M' + rm + ' ' + (y - h - 10) + ' V' + (y + 6) + '" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="6 6"/>' + T("اتشالت", rm, y - h - 18, 15, INK, 800) + T("الهرمون في الدم", x + w * .2, y - h - 18, 15, ORANGE, 800);
  return s;
}
shot([23, 1], still(320, 393, 1), function (u, d, t) { return paper() + levelGraph(70, 420, 500, 250, .35 + .65 * at(u, .1, 1.6), t); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + levelGraph(70, 420, 500, 250, 1, t) + G("", T("أيام", 330, 455, 22, BLUE, 800), at(u, 0, .3)) + cal(320, 620, "أسبوع", at(u, .2, .3), 120); });
shot([23, 3], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, d + .8); return paper() + IM.ovary(320, 400, 5.2, { fol: .25 + .75 * k, egg: k > .9 ? (k - .9) * 10 : 0 }) + label(250, 330, 140, 150, "المبيض", OLIVE, 1, 18); });
shot([23, 4], still(320, 393, 1), function (u, d, t) { return paper() + IM.ovary(320, 400, 5.2, { fol: 1, egg: .6 + .4 * at(u, 0, .8) }) + label(250, 330, 140, 150, "المبيض", OLIVE, 1, 18) + check(500, 160, 1.2, at(u, .4, .4)) + cal(140, 640, "أسابيع", at(u, .2, .3), 120); });
// 23 · bottom line: a small rod, gives off hormone, stops ovulation, closes the way — four small panels, numbered
function quad(i, inner, k) { var x = 40 + (i % 2) * 290, y = 120 + Math.floor(i / 2) * 300; return G("", '<rect x="' + x + '" y="' + y + '" width="270" height="270" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>' + '<g transform="translate(' + (x + 135) + ' ' + (y + 135) + ') scale(' + (1 + .04 * Math.sin(window.__t * 2 + i * 1.3)).toFixed(4) + ')">' + inner + '</g>' + callout(String(i + 1), x + 26, y + 26, 1, 16), k); }
function recap(n, u, t) {
  var a = [IM.rod(0, 0, 220, -20, { glow: .5 }), IM.rod(0, -20, 180, 0, { rel: .8, glow: .4 }) + '<circle cx="0" cy="60" r="10" fill="#b8463a"/>',
    '<g transform="scale(.5)">' + brainD({ hl: 1, stop: true }).replace('translate(640 0) scale(-1 1)', 'translate(320 -400) scale(-1 1)') + '</g>' + cross(40, 70, .5, 1),
    '<g transform="translate(0 -40) scale(.45)">' + IM.womb(0, 0, 1, { cut: true, mucus: 1 }) + '</g>'];
  var q = Math.max(0, n), s = halo(175 + (q % 2) * 290, 255 + Math.floor(q / 2) * 300, 150, 0); for (var i = 0; i < 4; i++) s += quad(i, a[i], i < n ? 1 : i === n ? at(u, 0, .3) : 0); return s;
}
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + recap(-1, u, t); });
shot([24, 1], still(320, 393, 1), function (u, d, t) { return paper() + recap(0, u, t); });
shot([24, 2], still(320, 393, 1), function (u, d, t) { return paper() + recap(1, u, t); });
shot([24, 3], still(320, 393, 1), function (u, d, t) { return paper() + recap(2, u, t); });
shot([24, 4], still(320, 393, 1), function (u, d, t) { return paper() + recap(3, u, t); });
// 24 · the oddest: it beats tying the tubes. Failures in the first year: implant 1 in 2,000 (0.05 %), tubal ligation 1 in 200 (0.5 %)
function bars(k, t) { return breathe(320, 560, .018, 3, bars0(k, t)); }
function bars0(k, t) {
  var s = '<path d="M90 560 H560" stroke="' + INK + '" stroke-width="2.4"/>', h1 = 30 * k, h2 = 300 * k;
  s += '<rect x="140" y="' + f(560 - h1) + '" width="120" height="' + f(h1) + '" fill="' + OLIVE + '" stroke="' + INK + '" stroke-width="2"/><rect x="380" y="' + f(560 - h2) + '" width="120" height="' + f(h2) + '" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>';
  s += T("الكبسولة", 200, 600, 22, INK, 800) + T("ربط الأنابيب", 440, 600, 22, INK, 800) + N("1 / 2000", 200, f(540 - h1), 24, OLIVE) + N("1 / 200", 440, f(540 - h2), 24, ORANGE) + T("حمل في السنة الأولى", 320, 650, 17, "#6f6556", 700);
  return s;
}
shot(25, still(320, 393, 1), function (u, d, t) { return paper() + IM.rod(200, 300, 220, 0, { glow: .4 + .2 * Math.sin(t * 2) }) + G("", '<g transform="translate(440 280) scale(.38)">' + IM.womb(0, 0, 1, {}) + '</g>' + IM.line([[372, 244], [384, 230]], ORANGE, 5) + IM.line([[496, 244], [508, 230]], ORANGE, 5), at(u, .3, .4)); });
shot([25, 1], still(320, 393, 1), function (u, d, t) { return paper() + bars(at(u, 0, 1.2), t); });
shot([25, 2], still(320, 393, 1), function (u, d, t) { return paper() + bars(1, t) + check(200, 420, 1.1, at(u, .3, .4)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
function friends(t, lit, reach) {
  var S = 1.7, X = 505, Y = 650, br = .5 + .5 * Math.sin(t * 1.7);
  var h0 = PERSON.front({ x: X, y: Y, s: S, outfit: "womanCasual" }).joints.head;
  var a = PERSON.front({ x: X, y: Y, s: S, outfit: "womanCasual", breath: br, head: { turn: -.25, tilt: -6 }, face: { mouth: "smile", look: [-.7, .1], eyes: blink(t) }, arms: [{ to: [h0[0] - 10 * S, h0[1] - 34 * S], bend: -1, hand: "relaxed" }, {}] });
  var sh = a.joints.sh[0], el = a.joints.el[0], rc = [sh[0] + (el[0] - sh[0]) * .6, sh[1] + (el[1] - sh[1]) * .6], ang = Math.atan2(el[1] - sh[1], el[0] - sh[0]) * 180 / Math.PI;
  var press = 4 * (1 - Math.cos(t * 2.8)), tx = rc[0] - 6, ty = rc[1] + 22 + press;
  var b = PERSON.front({ x: rc[0] - 188 * S, y: rc[1] + 150 * S, s: S, outfit: { base: "woman", colors: { shirt: "#8fa9b8", shirtD: "#6f8a9a", hair: "#5a3a24" } }, breath: .5 + .5 * Math.sin(t * 1.5 + 1),
    head: { turn: .5 }, face: { mouth: lit ? "o" : "smile", brows: lit ? "raised" : "neutral", look: [.8, -.2], eyes: blink(t, 1) * (lit ? 1.2 : 1) },
    arms: [{}, reach > 0 ? { to: [lerp(rc[0] - 200, tx, ease(reach)), lerp(rc[1] + 160, ty, ease(reach))], straight: true, hand: "point" } : {}] });
  var g = halo(rc[0], rc[1], 150, 0) + a.svg + IM.rod(rc[0], rc[1] + 6, 22 * S, ang, { glow: lit ? .9 : .25 }) + b.svg;
  if (lit) {   // the magnifier on the spot: the skin of the inner arm, the rod under it glowing, her friend's fingertip on it
    var mk = typeof lit === "number" ? lit : 1, ix = 150, iy = 170;
    g += G("", IM.line([[rc[0], rc[1]], [ix + 70, iy + 70]], ORANGE, 2.4, ' stroke-dasharray="7 6"'), mk) + '<circle cx="' + f(rc[0]) + '" cy="' + f(rc[1] + 6) + '" r="26" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(mk) + '"/>' +
      inset(ix, iy, 105, '<rect x="-120" y="-120" width="240" height="240" fill="' + IM.C.SKIN + '"/><path d="M-120 -70 Q 0 -96 120 -64" stroke="' + IM.C.SKIND + '" stroke-width="3" fill="none"/>' +
        IM.rod(0, 14, 170, -12, { glow: .6 + .3 * Math.sin(t * 2.4) }) + PERSON.hand([-26, -78 - 5 * (1 - Math.cos(t * 2.8))], Math.PI / 2 + .1, "point", 1, 2.4, Object.assign({}, WCOL, { skin: "#d9a088", skinD: "#bf866f" })), mk);
  }
  return g;
}
SCENE.intro = function (svg, t, li) {
  window.__t = t;   // the drawings' calm life runs on page time
  // line 0: her friend reaches over and points at the inside of her raised arm. line 1: a thin rod under the skin, the size of a match. line 2: 3 years
  var s = friends(t, li >= 1 ? ease((t - LN[1].start - .2) / .4) || .001 : 0, clamp((t - LN[0].start - .2) / .8));
  if (li >= 1) s += iconBox(460, 120, 200, IM.match(0, 0, 170, -18), ease((t - LN[1].start - .3) / .3)) + G("", T("عود كبريت", 460, 205, 20, INK, 800), ease((t - LN[1].start - .6) / .3));
  if (li >= 2) s += cal(310, 110, "3 سنين", ease((t - LN[2].start) / .3), 130);
  return s;
};
SCENE.bumper = function (u, t) { return '<g transform="translate(90 120) rotate(-25)">' + IM.rod(0, 0, 130, 0, { glow: .6, rel: .4 }) + '</g>'; };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(20 -60) scale(.62)">' + armClose({ show: 1, glow: .6, sleeve: true }) + '</g>' + '<g transform="translate(430 30) scale(.42)">' + IM.womb(0, 120, 1, { cut: true, mucus: 1 }) + '</g>' +
    callout("1", 160, 250, ease(u / .3)) + callout("2", 250, 210, ease(u / .3 - .5)) + callout("3", 470, 40, ease(u / .3 - 1)) + callout("4", 450, 230, ease(u / .3 - 1.5));
};
