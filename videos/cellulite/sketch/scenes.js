window.CHUNKS = [[0.0, 0.2778, 0.5556], [0.0, 0.3, 0.6], [0.0, 0.5778], [0.0, 0.4194], [0.0, 0.25, 0.4, 0.65], [0.0, 0.4286], [0.0, 0.2535, 0.4648, 0.7183, 0.8592], [0.0, 0.2051, 0.4359, 0.6923, 0.9103], [0.0, 0.2045, 0.7045], [0.0, 0.2073, 0.4146, 0.6098, 0.8171], [0.0, 0.1803, 0.3443, 0.7213], [0.0, 0.2754, 0.4638, 0.7391], [0.0, 0.3333, 0.6061, 0.9091], [0.0, 0.2105, 0.4211, 0.6842], [0.0, 0.1864, 0.5424, 0.7966], [0.0, 0.4516], [0.0, 0.1803, 0.3607, 0.5738], [0.0, 0.375, 0.7083], [0.0, 0.25, 0.5833, 0.8167], [0.0, 0.3333, 0.5882, 0.9412], [0.0, 0.1279, 0.3256, 0.5349, 0.7791], [0.0, 0.2143, 0.3857, 0.6429], [0.0, 0.1714, 0.4286, 0.5619, 0.7333, 0.9238], [0.0], [0.0, 0.6304]];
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

// ── «ليه الستات بس عندهم سيلوليت؟» — shots. Drawings in draw.js (CL.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds dead still on one drawing, then flies (eased, ~1.8 s) onto the part being
// talked about and later back out. The life between moves is in the drawing: the bumps breathe, blood runs, people breathe
// and blink.
var W = [320, 393, 1], CX0 = 50, CY0 = 250, CW = 540;
function blink(t) { return Math.sin(t * 2.3) > .97 ? .05 : 1; }
function woman(x, y, s, t, face, extra) {
  return PERSON.front(Object.assign({ x: x, y: y, s: s, outfit: "womanShorts", lean: 1.4 * Math.sin(t * 1.2), breath: .5 + .5 * Math.sin(t * 1.6), head: { tilt: 2 * Math.sin(t * 1.1) },
    face: Object.assign({ eyes: blink(t) }, face || {}) }, extra || {})).svg;
}
function man(x, y, s, t, face, extra, belly) {
  return PERSON.front(Object.assign({ x: x, y: y, s: s, outfit: { base: "manShorts", belly: belly !== false }, lean: 1.4 * Math.sin(t * 1.1 + 2), breath: .5 + .5 * Math.sin(t * 1.5 + 1), head: { tilt: -2 * Math.sin(t * 1.0) },
    face: Object.assign({ eyes: blink(t + .7) }, face || {}) }, extra || {})).svg;
}
function cutF(o) { return CL.cut(CX0, CY0, CW, Object.assign({ sex: "f" }, o || {})).svg; }
function cutM(o) { return CL.cut(CX0, CY0, CW, Object.assign({ sex: "m" }, o || {})).svg; }
function CT(i, c) { var l = LN[i], ch = window.CHUNKS[i]; return l.start + (l.end - l.start) * (ch[c] || 0); }   // when chunk c of line i starts
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 15 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-21" width="' + w + '" height="42" rx="8" fill="' + col + '"/>' + T(txt, 0, 9, 23, "#fbf8f1", 800)); }
function thighInset(cx, cy, r, k, smooth, seed) { r *= 1 + .04 * Math.sin(window.__t * 2.4 + cx); var ring = k > 0 ? '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r + 8) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="10 9" stroke-dashoffset="' + f(-window.__t * 40) + '" opacity="' + f(clamp(k)) + '"/>' : ''; return inset(cx, cy, r, smooth ? CL.smoothSkin(r) : CL.dimples(r, 1, seed), k) + ring; }
function leader(x1, y1, x2, y2, k) { return k > 0 ? '<path d="M' + f(x1) + ' ' + f(y1) + ' L' + f(lerp(x1, x2, clamp(k))) + ' ' + f(lerp(y1, y2, clamp(k))) + '" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="5 5"/>' : ""; }
function upArrows(sep, k, t, sYf) {   // the fat squeezed up between the cords
  var s = ""; for (var i = 0; i <= sep.length; i++) { var x = i === 0 ? CX0 + CW / 10 : i === sep.length ? CX0 + CW - CW / 10 : (sep[i - 1] + sep[i]) / 2, y = sYf(x) + 150 - 8 * Math.sin(t * 4 + i);
    s += G("", arrow(x, y, x, y - 60, ORANGE, 4, 1), clamp(k)); } return s;
}

// 4 · nine women out of ten have it; men rarely — ten women in two rows, nine marked, then a man
shot(4, still(W[0], W[1], W[2]), function (u, d, t) {
  var s = paper();
  for (var i = 0; i < 10; i++) {
    var x = 80 + (i % 5) * 120, y = i < 5 ? 270 : 560, k = at(u, i * .08, .3);
    if (k <= 0) continue;
    s += G("", woman(x, y, .42, t + i * .7, { mouth: i % 3 ? "neutral" : "smile" }), k);
    if (i < 9 && u > 1) s += G("", '<circle cx="' + f(x - 9) + '" cy="' + f(y + 34) + '" r="15" fill="none" stroke="' + ORANGE + '" stroke-width="3.5"/>', at(u, 1 + i * .07, .25));
  }
  return s + numBox("9/10", 320, 750, at(u, 1.6, .4), 34, false);
});
shot([4, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + man(320, 380, 1.3, t, { mouth: "smile" }, {}, false) + thighInset(150, 520, 80, at(u, .2, .4), true) + leader(230, 520, 300, 470, at(u, .2, .4)) + chip("نادرًا", 480, 180, BLUE, at(u, .4, .3));
});
// 5 · what's under your skin exactly? — she looks down at her thigh, the inset grows, the camera flies in
shot(5, still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + woman(320, 360, 1.45, t, { look: [-.3, .8], brows: "raised", mouth: "o" }) + thighInset(140, 560, 90, at(u, .3, .4), false, 3) + leader(230, 560, 295, 480, at(u, .3, .4)) + T("؟", 520, 200 + 8 * Math.sin(t * 2.2), 120, ORANGE, 800);
});
shot([5, 1], fly(W, [140, 560, 2.6], 1.6), function (u, d, t) {
  return paper() + woman(320, 360, 1.45, t, { look: [-.3, .8], brows: "raised", mouth: "o" }) + thighInset(140, 560, 90, 1, false, 3) + leader(230, 560, 295, 480, 1);
}, { tr: "fade" });
// 6 · right under the skin there's a layer of fat… not loose fat: it's split into little rooms
shot(6, still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + cutF({ k: .35, cords: 0 }) + label(120, 262, 200, 150, "الجلد", INK, at(u, .2, .5), 28);
}, { tr: "in" });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + sweep(0, 0, 640, 786, 1, "d", cutF({ k: .35, cords: 0 })) + label(120, 262, 200, 150, "الجلد", INK, 1, 28) + label(300, 480, 470, 160, "الدهون", OLIVE, at(u, .1, .5), 28);
});
shot([6, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + cutF({ k: .35, cords: at(u, 0, 1.4) }) + label(120, 262, 200, 150, "الجلد", INK, 1, 28) + label(300, 480, 470, 160, "الدهون", OLIVE, 1, 28);
});
shot([6, 4], still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + cutF({ k: .35, glow: [2] }) + label(320, 520, 470, 160, "أوضة", ORANGE, at(u, .1, .5), 24);
});
// 7 · the rooms' walls are strong thin cords, holding the skin above and running down to the muscle
var CORD1 = [CX0 + CW * 2 / 5, 380];
shot(7, fly(W, [CORD1[0], 400, 1.8], 1.8), function (u, d, t) { return paper() + cutF({ k: .35 }); });
shot([7, 1], still(CORD1[0], 400, 1.8), function (u, d, t) { return paper() + cutF({ k: .35 }) + label(CORD1[0] + 4, 430, CORD1[0] + 120, 380, "خيوط", OLIVE, at(u, .1, .5), 28); });
shot([7, 2], still(CORD1[0], 400, 1.8), function (u, d, t) {
  var r = 18 + 4 * Math.sin(t * 4); return paper() + cutF({ k: .35 }) + label(CORD1[0] + 4, 430, CORD1[0] + 120, 380, "خيوط", OLIVE, 1, 28) + '<circle cx="' + f(CORD1[0]) + '" cy="342" r="' + f(r) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' + arrow(CORD1[0] - 60, 300, CORD1[0] - 14, 336, ORANGE, 3, at(u, .1, .4));
});
shot([7, 3], fly([CORD1[0], 400, 1.8], [CORD1[0], 600, 1.8], 1.6), function (u, d, t) {
  var r = 18 + 4 * Math.sin(t * 4); return paper() + cutF({ k: .35 }) + '<circle cx="' + f(CORD1[0]) + '" cy="604" r="' + f(r) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' + label(CORD1[0] + 30, 650, CORD1[0] + 140, 690, "العضل", INK, at(u, 1, .5), 28);
});
// 8 · so where's the difference between a woman and a man? here's the whole secret
function versus(u, t) { return woman(170, 360, 1.15, t, { brows: "raised", look: [.5, 0] }) + man(470, 360, 1.15, t, { brows: "raised", look: [-.5, 0] }) + T("؟", 320, 210 + 8 * Math.sin(t * 2.2), 120, ORANGE, 800); }
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + versus(u, t); }, { tr: "out" });
shot([8, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + versus(u, t) + chip("السر", 320, 700, ORANGE, at(u, .1, .3)); });
// 9 · «wait a second…» the drawing blurs, the phone slides up and a hand taps the link in the bio, then it all clears
shot(9, still(W[0], W[1], W[2]), function (u, d, t) {
  var b = at(u, 0, .45), ph = at(u, .25, .6), dd = Math.max(3, d), tapT = CT(9, 3) - LN[9].start + .35, hk = at(u, tapT - .75, .6), tp = u > tapT ? clamp((u - tapT) / .6) : 0, out = at(u, dd - .35, .35);
  var blur = '<filter id="ctaBlur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="' + f(9 * b * (1 - out)) + '"/></filter>';
  var s = paper() + blur + '<g filter="url(#ctaBlur)">' + versus(u, t) + chip("السر", 320, 700, ORANGE, 1) + '</g>' + '<rect x="-50" y="-50" width="740" height="890" fill="#2a2016" opacity="' + f(.35 * b * (1 - out)) + '"/>';
  var py = lerp(1100, 400, ph) + 900 * out + 6 * Math.sin(t * 2), press = tp > 0 && tp < .5 ? 6 * Math.sin(Math.PI * tp * 2) : 0;
  s += CL.phone(320, py, 1.32, { tap: tp });
  if (hk > 0) s += CL.tapHand(320 + 70, lerp(950, py - 18, hk) + press + 900 * out, 2.2);
  return s;
});
// 10 · back to the secret: in a woman the cords stand upright, like posts side by side
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + cutF({ k: .45 }); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + cutF({ k: .45 }) + chip("الست", 110, 140, ORANGE, at(u, .05, .3)); });
shot([10, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var c = CL.cut(CX0, CY0, CW, { sex: "f", k: .45 }), s = paper() + c.svg + chip("الست", 110, 140, ORANGE, 1);
  c.sep.forEach(function (x, i) { s += draw("M" + f(x) + " 330 L" + f(x) + " 640", at(u, .1 + i * .12, .5), OLIVE, 3, ' stroke-dasharray="1 0"') + G("", '<path d="M' + f(x - 8) + ' 300 L' + f(x) + ' 286 L' + f(x + 8) + ' 300" stroke="' + OLIVE + '" stroke-width="3" fill="none"/>', at(u, .6 + i * .12, .3)); });
  return s;
});
shot([10, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var fence = ""; for (var i = 0; i < 4; i++) fence += '<rect x="' + (-52 + i * 30) + '" y="-34" width="12" height="70" fill="#a9784d" stroke="' + INK + '" stroke-width="2"/>'; fence += '<path d="M-60 -14 H60 M-60 18 H60" stroke="' + INK + '" stroke-width="2.4"/>';
  return paper() + cutF({ k: .45 }) + chip("الست", 110, 140, ORANGE, 1) + iconBox(530, 130, 150, fence, at(u, .1, .3));
});
// 11 · the posts pull the skin down at points, and the fat between them is squeezed and pushes up
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + cutF({ k: .45, pull: at(u, .2, .5) }); });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var c = CL.cut(CX0, CY0, CW, { sex: "f", k: .45 + .55 * at(u, .1, 1.6), pull: 1 }); return paper() + c.svg + upArrows(c.sep, at(u, .1, .4), t, c.sY);
});
shot([11, 3], fly(W, [CX0 + CW * .5, 300, 1.9], 1.8), function (u, d, t) { var c = CL.cut(CX0, CY0, CW, { sex: "f", k: 1, pull: 1 }); return paper() + c.svg + upArrows(c.sep, 1, t, c.sY); });
// 12 · like a tufted (capitonné) sofa: the button pulls in, the cushion around it puffs up
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CL.sofa(320, 420, 1.05, .2 + .8 * at(u, .3, 1.5)); }, { tr: "fade" });
shot([12, 1], fly(W, [320, 300, 2.2], 1.6), function (u, d, t) {
  var k = 1, s = paper() + CL.sofa(320, 420, 1.05, k); [-1, 1].forEach(function (q) { var x = 320 + q * 42, y = 300 - 16 + 3 * Math.sin(t * 4); s += arrow(x, y - 26, x, y, ORANGE, 3, at(u, .6, .4)); }); return s;
});
shot([12, 2], still(320, 300, 2.2), function (u, d, t) {
  var s = paper() + CL.sofa(320, 420, 1.05, 1 + .08 * Math.sin(t * 3)); [[300, 280], [342, 280]].forEach(function (p) { s += arrow(p[0], p[1] + 30, p[0], p[1] + 6 - 3 * Math.sin(t * 4), ORANGE, 3, 1); }); return s;
});
shot([12, 3], fly([320, 300, 2.2], W, 1.6), function (u, d, t) {
  return paper() + CL.sofa(320, 420, 1.05, 1 + .08 * Math.sin(t * 3)) + G("", '<g transform="translate(320 690) scale(.42)">' + CL.cut(-270, -200, 540, { sex: "f", k: 1 }).svg + '</g>', at(u, 1.2, .5));
});
// 13 · and men? their cords run on the slant, crossing like a net
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + cutM({ cords: 0 }) + chip("الراجل", 110, 140, BLUE, at(u, .05, .3)); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + cutM({ cords: at(u, .1, 1.6) }) + chip("الراجل", 110, 140, BLUE, 1); });
shot([13, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var net = ""; for (var i = -3; i <= 3; i++) net += '<path d="M' + (i * 24 - 40) + ' -40 L' + (i * 24 + 40) + ' 40 M' + (i * 24 + 40) + ' -40 L' + (i * 24 - 40) + ' 40" stroke="' + INK + '" stroke-width="2"/>';
  return paper() + cutM() + chip("الراجل", 110, 140, BLUE, 1) + iconBox(530, 130, 150, '<clipPath id="nb"><rect x="-70" y="-70" width="140" height="140"/></clipPath><g clip-path="url(#nb)">' + net + '</g>', at(u, .1, .3));
});
// 14 · the net holds the fat in place, so it doesn't push up even when there's a lot of it
shot(14, fly(W, [320, 360, 1.5], 1.8), function (u, d, t) { return paper() + cutM({ fat: 0 }) + chip("الراجل", 110, 140, BLUE, 1); });
shot([14, 2], still(320, 360, 1.5), function (u, d, t) { return paper() + cutM({ fat: at(u, .1, 2) }) + check(470, 210, .8, at(u, .8, .5)) + label(400, 262, 470, 160, "مسطّح", BLUE, at(u, .4, .5), 28); });
// 15 · what else? the hormone estrogen
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + T("؟", 320, 360 + 10 * Math.sin(t * 2.2), 160, ORANGE, 800); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + sweep(0, 0, 640, 786, at(u, 0, 1.2), "r", CL.estradiol(250, 400, 2.2 + .04 * Math.sin(t * 2), 1)) + G("", T("الإستروجين", 320, 620, 40, ORANGE, 800), at(u, .6, .4));
});
// 16 · it makes your body store fat in the thighs and hips in particular — her from the side, the areas light up
function sideWoman(t) { return '<g transform="translate(320 370) scale(1.7)">' + PERSON.side({ outfit: "womanShorts", breath: .5 + .5 * Math.sin(t * 1.6), face: { eyes: blink(t) } }).svg + '</g>'; }
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + sideWoman(t) + CL.estradiol(520, 170, .9, 1); });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var s = paper() + sideWoman(t) + CL.estradiol(520, 170, .9, 1), k = at(u, .1, .6);
  for (var i = 0; i < 6; i++) { var q = ((t * .5 + i / 6) % 1); s += G("", CL.estradiol(lerp(520, 300 + (i % 2) * 40, q), lerp(170, 400 + (i % 3) * 40, q), .3, 1), (1 - q) * k); }
  return s + '<ellipse cx="296" cy="394" rx="84" ry="52" fill="' + ORANGE + '" opacity="' + f(.28 * at(u, 1, .5) * (1 + .15 * Math.sin(t * 3))) + '"/><ellipse cx="322" cy="491" rx="56" ry="78" fill="' + ORANGE + '" opacity="' + f(.28 * at(u, 1.3, .5) * (1 + .15 * Math.sin(t * 3 + 1))) + '"/>';
});
shot([16, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + sideWoman(t) + '<ellipse cx="296" cy="394" rx="84" ry="52" fill="' + ORANGE + '" opacity="' + f(.3 * (1 + .15 * Math.sin(t * 3))) + '"/><ellipse cx="322" cy="491" rx="56" ry="78" fill="' + ORANGE + '" opacity="' + f(.3 * (1 + .15 * Math.sin(t * 3 + 1))) + '"/>' +
    label(230, 394, 110, 300, "الأرداف", ORANGE, at(u, .1, .5), 28) + label(350, 510, 490, 600, "الفخاد", ORANGE, at(u, .4, .5), 28);
});
// 17 · and it acts on the cords and the blood flow in that area
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + cutF({ k: 1, est: at(u, .3, 1.2) }) + CL.estradiol(540, 150, .7, 1) + label(CX0 + CW * .4 + 4, 470, CX0 + CW * .4 + 140, 520, "الخيوط", OLIVE, at(u, .3, .5), 28); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + cutF({ k: 1, est: 1 }) + CL.estradiol(540, 150, .7, 1) + label(CX0 + CW * .4 + 4, 470, CX0 + CW * .4 + 140, 520, "الخيوط", OLIVE, 1, 28) + label(160, 300, 90, 160, "الدورة الدموية", ORANGE, at(u, .1, .5), 28); });
// 18 · a woman's skin is thinner than a man's, so any bump under it shows more — the two cuts side by side, measured
function pair(u, t, m1) {
  var a = CL.cut(30, 300, 270, { sex: "f", n: 3, k: 1, thin: 1 }), b = CL.cut(345, 300, 270, { sex: "m" });
  return a.svg + b.svg + chip("الست", 165, 170, ORANGE, 1) + chip("الراجل", 480, 170, BLUE, 1) +
    measure(18, a.sY(30), 18, a.derm, m1, "", 20) + measure(333, b.sY(345), 333, b.derm, m1, "", 20);
}
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + pair(u, t, 0); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + pair(u, t, at(u, .1, .7)) + G("", T("أرفع", 165, 240, 26, ORANGE, 800) + T("أتخن", 480, 240, 26, BLUE, 800), at(u, .7, .3)); });
shot([18, 2], fly(W, [165, 330, 1.9], 1.8), function (u, d, t) { return paper() + pair(u, t, 1) + G("", T("أرفع", 165, 240, 26, ORANGE, 800), 1); });
// 19 · many women think cellulite means they're fat. No.
shot(19, still(W[0], W[1], W[2]), function (u, d, t) {
  var cloud = '<ellipse cx="470" cy="160" rx="120" ry="62" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><circle cx="400" cy="250" r="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><circle cx="378" cy="280" r="7" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + T("تخينة؟", 470, 175, 36, INK, 800);
  return paper() + woman(260, 400, 1.4, t, { brows: "worried", mouth: "frown", look: [-.2, .7] }) + G("", cloud, at(u, .4, .4));
}, { tr: "fade" });
shot([19, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var cloud = '<ellipse cx="470" cy="160" rx="120" ry="62" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><circle cx="400" cy="250" r="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><circle cx="378" cy="280" r="7" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + T("تخينة؟", 470, 175, 36, INK, 800);
  return paper() + woman(260, 400, 1.4, t, { brows: "raised", mouth: "o" }) + cloud + cross(470, 165, 1, at(u, 0, .5));
});
// 20 · it's not a flaw, it's the natural look of most women's skin; losing weight may soften it, but doesn't always remove it
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + woman(320, 400, 1.4, t, { mouth: "smile" }) + check(500, 170, 1, at(u, .2, .5)); });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + woman(320, 400, 1.4, t, { mouth: "smile" }) + check(500, 170, 1, 1) + chip("طبيعي", 500, 270, OLIVE, at(u, .1, .3)); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var k = 1 - .45 * at(u, .3, 2.2); return paper() + CL.cut(CX0, CY0 + 40, CW, { sex: "f", k: k }).svg + CL.scale(520, 140, 1.4, f(62 - 6 * at(u, .3, 2.2)).replace(".0", "")) + arrow(390, 120, 390, 190, BLUE, 4, at(u, .3, .4));
}, { tr: "fade" });
shot([20, 4], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CL.cut(CX0, CY0 + 40, CW, { sex: "f", k: .55 }).svg + CL.scale(520, 140, 1.4, "56") + label(CX0 + CW * .3, CY0 + 30, 150, 150, "لسه موجود", ORANGE, at(u, .2, .5), 28); });
// 21 · bottom line: upright cords, fat pushing up between them, thin skin that shows it all — numbered on the cut
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + cutF({ k: 1 }); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + cutF({ k: 1 }) + callout("1", CX0 + CW * .4 + 26, 500, at(u, 0, .3), 20); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { var c = CL.cut(CX0, CY0, CW, { sex: "f", k: 1 }); return paper() + c.svg + upArrows(c.sep, 1, t, c.sY) + callout("1", CX0 + CW * .4 + 26, 500, 1, 20) + callout("2", CX0 + CW * .5, 440, at(u, 0, .3), 20); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { var c = CL.cut(CX0, CY0, CW, { sex: "f", k: 1 }); return paper() + c.svg + callout("1", CX0 + CW * .4 + 26, 500, 1, 20) + callout("2", CX0 + CW * .5, 440, 1, 20) + callout("3", CX0 + CW * .7, 160, at(u, 0, .3), 20) + leader(CX0 + CW * .7, 176, CX0 + CW * .7, 222, at(u, .2, .4)); });
// 22 · the oddest: a man whose male hormones drop, like one treated with estrogen, can get cellulite too
shot(22, still(W[0], W[1], W[2]), function (u, d, t) {
  var gauge = '<rect x="-14" y="-60" width="28" height="120" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-8" y="' + f(-54 + 90 * at(u, .8, 1.5)) + '" width="16" height="' + f(108 - 90 * at(u, .8, 1.5)) + '" rx="8" fill="' + BLUE + '"/>' + T("♂", 0, 92, 30, BLUE, 800);
  return paper() + man(300, 390, 1.35, t, { brows: "worried", mouth: "neutral" }, {}, false) + iconBox(530, 160, 160, '<g transform="translate(0 -12) scale(.8)">' + gauge + '</g>', at(u, .3, .3));
}, { tr: "fade" });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var pills = '<rect x="-46" y="-30" width="92" height="64" rx="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>'; for (var i = 0; i < 6; i++) pills += '<ellipse cx="' + (-28 + (i % 3) * 28) + '" cy="' + (-10 + Math.floor(i / 3) * 24) + '" rx="10" ry="7" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>';
  return paper() + man(300, 390, 1.35, t, { brows: "worried", mouth: "neutral" }, {}, false) + iconBox(530, 160, 160, pills, at(u, .1, .3)) + G("", CL.estradiol(530, 290, .55, 1), at(u, .4, .4));
});
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) {
  return paper() + man(300, 390, 1.35, t, { brows: "raised", mouth: "o" }, {}, false) + thighInset(140, 560, 90, at(u, .2, .4), false, 7) + leader(230, 560, 285, 500, at(u, .2, .4)) + G("", CL.estradiol(530, 200, .55, 1), 1);
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the thin woman on the scale, an inset of her thigh. line 1: the man with a belly, smooth thigh. line 2: weight ✗
  var s = CL.scale(170, 590, 1.1, "45 kg") + woman(170, 330, 1.15, t, { mouth: "neutral", look: [.2, .3] }) + thighInset(62, 300, 58, ease((t - LN[0].start - 1) / .3), false, 2);
  if (li >= 1) { var k = ease((t - LN[1].start) / .3); s += G("", man(450, 330, 1.15, t, { mouth: "smile" }) + thighInset(560, 300, 52, ease((t - LN[1].start - .6) / .3), true), k); }
  if (li >= 2) s += G("", '<rect x="214" y="40" width="180" height="70" rx="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + T("الوزن", 304, 88, 34, INK, 800), ease((t - LN[2].start) / .3)) + cross(304, 75, .9, ease((t - LN[2].start - .8) / .5));
  return s;
};
SCENE.bumper = function (u, t) { return '<g transform="translate(14 60) scale(.27)">' + CL.cut(0, 60, 540, { sex: "f", k: 1 }).svg + '</g>'; };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(40 -40) scale(.5)">' + CL.cut(30, 200, 540, { sex: "f", k: 1 }).svg + '</g>' + '<g transform="translate(330 -40) scale(.5)">' + CL.cut(30, 200, 500, { sex: "m" }).svg + '</g>' +
    callout("1", 135, 170, ease(u / .3)) + callout("2", 160, 140, ease(u / .3 - .5)) + callout("3", 230, 70, ease(u / .3 - 1)) + callout("4", 560, 40, ease(u / .3 - 1.5));
};
