window.CHUNKS = [[0.0, 0.2917, 0.5972, 0.875], [0.0, 0.3953, 0.6744], [0.0, 0.3182, 0.6364], [0.0, 0.3889, 0.6852], [0.0, 0.2581, 0.3226, 0.5591, 0.7312], [0.0, 0.1948, 0.3247, 0.5974, 0.8442], [0.0, 0.1765, 0.6176, 0.8088], [0.0, 0.1765, 0.5735, 0.7794], [0.0, 0.1667, 0.625, 0.8333], [0.0, 0.3151, 0.6438, 0.8493], [0.0, 0.2698, 0.6349, 0.8413], [0.0], [0.0, 0.4308, 0.7077], [0.0, 0.2027, 0.4459, 0.8108], [0.0, 0.2394, 0.4648, 0.7465], [0.0, 0.2717, 0.4565, 0.7174], [0.0, 0.3485, 0.6515], [0.0, 0.2154, 0.6], [0.0, 0.3288, 0.6164, 0.7945], [0.0, 0.1532, 0.2973, 0.4234, 0.6396, 0.8288], [0.0, 0.4231, 0.75], [0.0, 0.2949, 0.5, 0.8077], [0.0, 0.375], [0.0, 0.4348], [0.0, 0.3167, 0.6]];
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

// ── «What happens to her body without intimacy?» — shots (English, left to right). Drawings in draw.js (AN.*),
// people from the shared person kit (the gynecologist is a woman, the user's rule for women's topics).
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing, then flies (~1.8 s) onto the part being talked about.
// English text: T() and label() are redefined here in Inter and left-to-right.
function T(text, x, y, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 700) + ' ' + sz + 'px Inter;fill:' + (col || INK) + '">' + text + '</text>'; }
function label(px, py, lx, ly, text, col, k, sz) {
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; col = col || INK; sz = sz || 20;
  var ex = lerp(px, lx, clamp(k * 1.6)), ey = lerp(py, ly, clamp(k * 1.6)), left = lx < px, tx = lx + (left ? -7 : 7), ty = ly + sz * 0.35;
  var s = '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="3.5" fill="' + INK + '"/><path d="M' + f(px) + ' ' + f(py) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="1.3"/>';
  if (k > 0.55) s += '<g opacity="' + f(clamp((k - 0.55) / 0.3)) + '">' + T(text, tx, ty, sz, col, 800, left ? "end" : "start") + '</g>';
  return s;
}
function tag(text, x, y, k, sz, col) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * .66 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * 1.05) + '" width="' + f(w) + '" height="' + f(sz * 1.65) + '" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>' + T(text, 0, sz * .3, sz, col || INK, 800)); }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .62 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .9) + '" width="' + f(w) + '" height="' + f(sz * 1.75) + '" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .36, sz, "#fbf8f1", 800)); }
function blink(t, off) { return Math.sin(t * 2.3 + (off || 0)) > .97 ? .05 : 1; }
function chunkT(l, c) { return LN[l].start + (LN[l].end - LN[l].start) * (window.CHUNKS[l][c] || 0); }

// ── people ──
var WOMAN = { base: "woman", colors: { shirt: "#c7a0b8", shirtD: "#a37f96" } };
var DOC = { base: "doctor", tie: false, hair: "long", fem: true, colors: { hair: "#5a3a26", hairL: "#8a6248", lip: "#b8545c" } };
function standing(x, fl, s, outfit, face, t, arms) {
  var y = fl - 210 * s, A = arms || [{ to: [x - 50 * s, y + 60 * s], hand: "relaxed", bend: 1 }, { to: [x + 50 * s, y + 60 * s], hand: "relaxed", bend: -1 }];
  return PERSON.front({ x: x, y: y, s: s, outfit: outfit, breath: .5 + .5 * Math.sin(t * 1.6), head: { tilt: 2 * Math.sin(t * .9) }, face: Object.assign({ eyes: blink(t) }, face), arms: A }).svg;
}
function sitting(x, fl, s, outfit, face, t, head) {
  var y = fl - 114 * s, A = [{ to: [x - 40 * s, y + 2 * s], hand: "relaxed", bend: 1, rot: 70 }, { to: [x + 40 * s, y + 2 * s], hand: "relaxed", bend: -1, rot: 110 }];
  return PERSON.front({ x: x, y: y, s: s, outfit: outfit, legs: "sit", breath: .5 + .5 * Math.sin(t * 1.6), head: Object.assign({ tilt: 2 * Math.sin(t * .9) }, head || {}), face: Object.assign({ eyes: blink(t) }, face), arms: A }).svg;
}
function faceBox(x, y, sz, outfit, fc, k) {   // a face in a framed box (iconBox look); she breathes and blinks
  var t = window.__t, of = PERSON.outfits[outfit.base || outfit] || {}, col = Object.assign({}, PERSON.colors, of.colors || {}, outfit.colors || {}), id = "fc" + (++CLIPN);
  return iconBox(x, y, sz, '<clipPath id="' + id + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#' + id + ')">' +
    PERSON.head([0, sz * .1 + 2 * Math.sin(t * 1.6)], sz / 80, 3 * Math.sin(t * 1.1), { face: Object.assign({}, fc, { eyes: blink(t) * (fc.eyes || 1) }), _of: Object.assign({}, of, outfit) }, col) + '</g>', k);
}
var MAN = { base: "casual" };

// ── stage positions ──
var FULL = [320, 393, 1];
var ANA = [320, 410, 1], ANAV = [320, 500, 1.45];          // the anatomy, and the camera on the vagina
var WALL = [320, 400, 1];
function anat(o) { return AN.anatomy(320, 380, 1, o); }
function wall(o) { return AN.wallCut(70, 360, 470, 300, o).svg; }

// 4 · First, is it dangerous? Nope. Ask any gynecologist, she'll tell you it won't hurt her health.
shot(4, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + AN.calendar(320, 330, 1.6, Math.min(20, 8 + Math.floor(u * 6)), "MONTHS") + tag("DANGEROUS?", 320, 620, at(u, .3, .3), 40, ORANGE);
});
shot([4, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + AN.calendar(320, 330, 1.6, 20, "MONTHS") + tag("DANGEROUS?", 320, 620, 1, 40, ORANGE) + cross(320, 605, 1.6, at(u, 0, .4));
});
shot([4, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + standing(230, 760, 1.55, DOC, { mouth: "smile", brows: "raised" }, t) + label(270, 330, 420, 240, "Gynecologist", OLIVE, at(u, .3, .5), 26);
});
shot([4, 4], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + standing(230, 760, 1.55, DOC, { mouth: "smile" }, t) + label(270, 330, 420, 240, "Gynecologist", OLIVE, 1, 26) +
    AN.heart(500, 470, 1.4 * (1 + .05 * Math.sin(t * 5))) + check(500, 470, 1.1, at(u, .2, .4), "#fbf8f1") + G("", T("HEALTHY", 500, 580, 30, OLIVE, 900), at(u, .4, .3));
});
// 5 · But her desire can fade. The less she has it, the less her brain asks for it.
function desire(v, u) { return AN.dial(320, 520, 200, v, "DESIRE"); }
shot(5, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + faceBox(320, 160, 190, WOMAN, { mouth: "smile" }, at(u, 0, .3)) + desire(.85 + .02 * Math.sin(t * 3)); });
shot([5, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + faceBox(320, 160, 190, WOMAN, { mouth: "neutral" }, 1) + desire(lerp(.85, .4, at(u, .1, 1.2)) + .02 * Math.sin(t * 3)); });
shot([5, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + AN.calendar(170, 170, 1, Math.min(20, 4 + Math.floor(u * 8)), "MONTHS") + desire(lerp(.4, .22, at(u, 0, d)) + .015 * Math.sin(t * 3)) + arrow(330, 160, 470, 160, ORANGE, 5, at(u, .2, .4)) + T("less", 540, 172, 34, ORANGE, 900);
});
shot([5, 3], still(330, 360, 1), function (u, d, t) {
  return paper() + AN.brainHead(300, 420, 1.35, { eyes: 1 }) + AN.bubble(500, 170, 170, 120, AN.heart(500, 172, .9, lerp(1, 0, 0) ? "#d9b5ad" : ORANGE) + '<g opacity="' + f(lerp(1, .25, at(u, .3, 1.2))) + '"></g>') +
    G("", T("?", 540, 150, 40, INK, 900), at(u, .6, .3));
});
// 6 · Like a song she hasn't played in a while. Still there, just on mute.
shot(6, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + AN.phone(320, 410, 1.4, AN.note(0, -30, 2 * (1 + .04 * Math.sin(t * 4))) + '<rect x="-60" y="80" width="120" height="8" rx="4" fill="#d6cbb2"/><rect x="-60" y="80" width="' + f(40 + 10 * Math.sin(t)) + '" height="8" rx="4" fill="' + ORANGE + '"/>') + AN.speaker(520, 180, 1.1, false);
});
shot([6, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + AN.phone(320, 410, 1.4, AN.note(0, -30, 2) + '<rect x="-60" y="80" width="120" height="8" rx="4" fill="#d6cbb2"/><rect x="-60" y="80" width="50" height="8" rx="4" fill="' + ORANGE + '"/>') + AN.speaker(520, 180, 1.1, true) + chip("MUTE", 520, 300, BLUE, at(u, .2, .3), 28);
});
// 7 · And stress? An orgasm floods her brain with oxytocin and endorphins.
function zig(x, y, t, n) { var s = ""; for (var i = 0; i < n; i++) { var a = -1.1 + i * .55, r = 210 + 10 * Math.sin(t * 6 + i); s += draw("M" + f(x + Math.cos(a) * r) + " " + f(y + Math.sin(a) * r) + " l14 -10 l6 14 l14 -10 l6 14", 1, ORANGE, 4); } return s; }
var BH = [300, 420, 1.35], BRN = [300, 340, 1.7];
shot(7, still(320, 380, 1), function (u, d, t) { return paper() + AN.brainHead(BH[0], BH[1], BH[2], { eyes: 1 }) + zig(300, 300, t, 5); });
shot([7, 1], fly([320, 380, 1], BRN, 1.8), function (u, d, t) { return paper() + AN.brainHead(BH[0], BH[1], BH[2], { eyes: 1, dots: [{ col: "#8fb3c7", k: at(u, .8, 2) }] }); });
shot([7, 2], still(BRN[0], BRN[1], BRN[2]), function (u, d, t) { return paper() + AN.brainHead(BH[0], BH[1], BH[2], { eyes: 1, dots: [{ col: "#8fb3c7", k: 1 }] }) + chip("Oxytocin", 210, 210, BLUE, at(u, .1, .3), 18); });
shot([7, 3], still(BRN[0], BRN[1], BRN[2]), function (u, d, t) { return paper() + AN.brainHead(BH[0], BH[1], BH[2], { eyes: 1, dots: [{ col: "#8fb3c7", k: 1 }, { col: "#a7ad6c", k: at(u, 0, 1) }] }) + chip("Oxytocin", 210, 210, BLUE, 1, 18) + chip("Endorphins", 360, 450, OLIVE, at(u, .3, .3), 18); });
// 8 · Without it, she loses a built-in chill pill, and some women sleep worse.
shot(8, fly(BRN, [320, 380, 1], 1.8), function (u, d, t) { var k = 1 - at(u, .2, 1.4); return paper() + AN.brainHead(BH[0], BH[1], BH[2], { eyes: 1, dots: [{ col: "#8fb3c7", k: k }, { col: "#a7ad6c", k: k }] }); });
shot([8, 1], still(320, 380, 1), function (u, d, t) { return paper() + AN.brainHead(BH[0], BH[1], BH[2], { eyes: 1 }) + AN.pill(500, 180, 1.4) + cross(500, 180, 1.3, at(u, .5, .4)) + G("", T("chill pill", 500, 270, 26, BLUE, 800), at(u, .1, .3)); });
shot([8, 2], still(310, 500, 1.25), function (u, d, t) { return paper() + AN.bed(40, 600, .78, { eyes: 1, mouth: "frown" }) + AN.clock(480, 330, 66, 3, 10 + u * 4) + G("", T("3 AM", 480, 430, 28, ORANGE, 900), at(u, .3, .3)); });
// 9 · But the biggest change happens somewhere else. And it depends on her age.
shot(9, still(ANA[0], ANA[1], ANA[2]), function (u, d, t) { return paper() + appear(at(u, 0, .8), anat({})) + G("", T("?", 560, 160, 110, ORANGE, 900), at(u, .6, .3)); });
shot([9, 2], still(ANA[0], ANA[1], ANA[2]), function (u, d, t) { return paper() + anat({}) + chip("30s", 140, 140, OLIVE, at(u, 0, .3), 30) + chip("55+", 500, 140, ORANGE, at(u, .4, .3), 30) + G("", T("vs", 320, 152, 30, INK, 800), at(u, .3, .3)); });
// 10 · the bio line: the drawing blurs behind a phone, a finger taps the link (user's rule for every video)
function blurred(inner, k) { return '<filter id="bb' + (++CLIPN) + '"><feGaussianBlur stdDeviation="' + f(10 * k) + '"/></filter><g filter="url(#bb' + CLIPN + ')" opacity="' + f(1 - .35 * k) + '">' + inner + '</g>'; }
shot(10, still(ANA[0], ANA[1], ANA[2]), function (u, d, t) {
  var k = at(u, 0, .4), tap = u > 1 ? Math.max(0, Math.sin((u - 1) * 5)) : 0, fx = 340, fy = 440 + 30 * (1 - at(u, .3, .6)) + 8 * tap;
  var pillS = '<rect x="-140" y="-34" width="280" height="68" rx="34" fill="#f2c230" stroke="' + INK + '" stroke-width="3"/>' + T("LINK IN BIO ↑", 0, 12, 32, INK, 900);
  return paper() + blurred(anat({}), k) + G("", AN.phone(320, 400, 1.5, '<circle cx="0" cy="-90" r="34" fill="#d8ccae" stroke="' + INK + '" stroke-width="2"/>' + T("@heresthedeal", 0, -30, 18, INK, 800)) + G("translate(320 470) scale(" + f(1 - .06 * tap) + ")", pillS), at(u, .1, .4)) +
    G("", PERSON.hand([fx + 40, fy + 230], -Math.PI / 2 - .2, "point", 1, 4.6, PERSON.colors, false), at(u, .4, .3));
});
// 11 · Back to that change.
shot(11, still(ANA[0], ANA[1], ANA[2]), function (u, d, t) { return paper() + blurred(anat({}), 1 - at(u, 0, .5)); });
// 12 · So what happens down there? Before menopause, honestly, not much.
shot(12, fly(ANA, ANAV, 1.8), function (u, d, t) { return paper() + anat({ hi: u > .4 ? "vagina" : null }) + label(355, 540, 440, 470, "Vagina", ORANGE, at(u, 1.6, .5), 20); });
shot([12, 1], still(ANAV[0], ANAV[1], ANAV[2]), function (u, d, t) { return paper() + anat({ hi: "vagina", flow: .4 }) + label(355, 540, 440, 470, "Vagina", ORANGE, 1, 20) + chip("Before menopause", 320, 660, OLIVE, at(u, 0, .3), 18); });
shot([12, 2], still(ANAV[0], ANAV[1], ANAV[2]), function (u, d, t) { return paper() + anat({ hi: "vagina", flow: .4 }) + label(355, 540, 440, 470, "Vagina", ORANGE, 1, 20) + chip("Before menopause", 320, 660, OLIVE, 1, 18) + check(220, 560, .8, at(u, .1, .4), OLIVE) + G("", T("not much", 200, 640, 20, OLIVE, 800), 0); });
// 13 · Estrogen keeps the vaginal walls thick, stretchy and moist, sex or no sex.
function estro(k, x, y) { var s = ""; for (var i = 0; i < 9; i++) { var a = i * .7 + window.__t * .6, r = 40 + 18 * (i % 3); s += '<circle cx="' + f(x + Math.cos(a) * r) + '" cy="' + f(y + Math.sin(a) * r * .6) + '" r="9" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(clamp(k * 9 - i)) + '"/>'; } return s; }
shot(13, still(WALL[0], WALL[1], WALL[2]), function (u, d, t) { return paper() + wall({ th: 1, moist: .2 }) + chip("Estrogen", 320, 150, BLUE, at(u, .1, .3), 28) + estro(at(u, .2, 1), 320, 240) + label(110, 390, 150, 300, "Vaginal wall", INK, at(u, .6, .5), 24); });
shot([13, 1], still(WALL[0], WALL[1], WALL[2]), function (u, d, t) { return paper() + wall({ th: 1, moist: .3 }) + chip("Estrogen", 320, 150, BLUE, 1, 28) + estro(1, 320, 240) + label(110, 390, 150, 300, "Vaginal wall", INK, 1, 24); });
shot([13, 2], still(WALL[0], WALL[1], WALL[2]), function (u, d, t) {
  var m = at(u, .3, 1); return paper() + wall({ th: 1, moist: m }) + chip("Estrogen", 320, 150, BLUE, 1, 28) + estro(1, 320, 240) + measure(40, 352, 40, 456, at(u, 0, .4), "") + G("", T("thick", 30, 330, 24, OLIVE, 900, "start"), at(u, .3, .3)) + label(300, 345, 420, 280, "moist", BLUE, at(u, 1, .5), 26);
});
shot([13, 3], still(WALL[0], WALL[1], WALL[2]), function (u, d, t) { return paper() + wall({ th: 1, moist: 1 }) + chip("Estrogen", 320, 150, BLUE, 1, 28) + estro(1, 320, 240) + chip("sex or no sex", 320, 720, INK, at(u, .1, .3), 22); });
// 14 · After menopause, estrogen drops, and those walls get thinner and drier.
function eBar(x, y, k) { return R(x - 22, y - 160, 44, 160, "#f4ecdb", 2.4, 8) + '<rect x="' + f(x - 16) + '" y="' + f(y - 154 * k) + '" width="32" height="' + f(150 * k) + '" rx="5" fill="' + BLUE + '"/>' + T("Estrogen", x, y + 34, 18, BLUE, 800); }
shot(14, still(WALL[0], WALL[1], WALL[2]), function (u, d, t) { return paper() + wall({ th: 1, moist: 1 }) + chip("After menopause", 320, 150, ORANGE, at(u, 0, .3), 26) + eBar(560, 290, .9); });
shot([14, 1], still(WALL[0], WALL[1], WALL[2]), function (u, d, t) { return paper() + wall({ th: 1, moist: 1 }) + chip("After menopause", 320, 150, ORANGE, 1, 26) + eBar(560, 290, lerp(.9, .2, at(u, 0, 1))) + arrow(500, 160, 500, 280, ORANGE, 5, at(u, .3, .5)); });
shot([14, 2], still(WALL[0], WALL[1], WALL[2]), function (u, d, t) { var k = at(u, 0, d + .8); return paper() + wall({ th: 1 - .85 * k, moist: 1 - k, dry: clamp(k * 2 - 1) }) + chip("After menopause", 320, 150, ORANGE, 1, 26) + eBar(560, 290, .2); });
shot([14, 3], still(WALL[0], WALL[1], WALL[2]), function (u, d, t) { return paper() + wall({ th: .15, moist: 0, dry: 1 }) + chip("After menopause", 320, 150, ORANGE, 1, 26) + eBar(560, 290, .2) + tag("thinner", 200, 740, at(u, 0, .3), 26, ORANGE) + tag("drier", 440, 740, at(u, .4, .3), 26, ORANGE); });
// 15 · That's where it matters: regular arousal, with a partner or solo, keeps blood flowing there.
shot(15, still(WALL[0], WALL[1], WALL[2]), function (u, d, t) { return paper() + wall({ th: .15, flow: .2, dry: 1 }) + G("", T("!", 560, 220, 110, ORANGE, 900), at(u, .2, .3)); });
shot([15, 1], fly(WALL, [320, 470, 1.6], 1.8), function (u, d, t) { var k = at(u, .3, 1.5); return paper() + wall({ th: .15 + .2 * k, flow: .2 + .8 * k, moist: .4 * k, dry: 1 - k }) + chip("Arousal", 250, 300, ORANGE, at(u, .1, .3), 20); });
shot([15, 3], still(320, 470, 1.6), function (u, d, t) { return paper() + wall({ th: .35, flow: 1, moist: .4 }) + chip("Arousal", 250, 300, ORANGE, 1, 20) + label(300, 470, 380, 600, "Blood flow", ORANGE, at(u, .1, .5), 22); });
// 16 · Like watering a plant. Skip it for months, and the soil dries out.
shot(16, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + AN.plant(320, 560, 1.6, 1, at(u, .2, .4)); });
shot([16, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var k = at(u, .2, d); return paper() + AN.plant(380, 560, 1.6, 1 - k) + AN.calendar(130, 170, .9, Math.min(20, Math.floor(u * 8)), "MONTHS"); });
shot([16, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + AN.plant(380, 560, 1.6, 0) + AN.calendar(130, 170, .9, 20, "MONTHS") + label(380, 500, 520, 700, "dry soil", ORANGE, at(u, .1, .5), 24); });
// 17 · Now, a lot of guys think going without makes her "tighter." Nope.
shot(17, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + standing(200, 790, 1.5, MAN, { mouth: "smile", brows: "raised", look: [.6, -.4] }, t) + AN.bubble(460, 200, 250, 130, T('"tighter"', 460, 214, 38, INK, 900)) ;
});
shot([17, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + standing(200, 790, 1.5, MAN, { mouth: "o", brows: "raised", eyes: 1.2 }, t) + AN.bubble(460, 200, 250, 130, T('"tighter"', 460, 214, 38, INK, 900)) + cross(460, 200, 1.6, at(u, 0, .4)) + tag("MYTH", 460, 380, at(u, .3, .3), 36, ORANGE);
});
// 18 · That comes from arousal and relaxed muscles, not from how long it's been.
shot(18, still(ANA[0], ANA[1], ANA[2]), function (u, d, t) { return paper() + anat({ hi: "vagina", flow: .8 }) + chip("Arousal", 140, 120, ORANGE, at(u, .1, .3), 24) + check(270, 120, .6, at(u, .4, .3), OLIVE); });
shot([18, 1], still(ANA[0], ANA[1], ANA[2]), function (u, d, t) { return paper() + anat({ hi: "vagina", flow: .8 }) + chip("Arousal", 140, 120, ORANGE, 1, 24) + check(270, 120, .6, 1, OLIVE) + chip("Relaxed muscles", 420, 190, OLIVE, at(u, 0, .3), 22) + check(590, 190, .6, at(u, .3, .3), OLIVE); });
shot([18, 2], still(ANA[0], ANA[1], ANA[2]), function (u, d, t) { return paper() + anat({ hi: "vagina", flow: .8 }) + chip("Arousal", 140, 120, ORANGE, 1, 24) + check(270, 120, .6, 1, OLIVE) + chip("Relaxed muscles", 420, 190, OLIVE, 1, 22) + check(590, 190, .6, 1, OLIVE) + AN.calendar(510, 650, .8, 20, "TIME") + cross(510, 650, 1.4, at(u, .3, .4)); });
// 19 · So, bottom line: nothing breaks, desire fades, stress loses an outlet, and after menopause, blood flow matters.
var BOX = [[175, 230], [465, 230], [175, 560], [465, 560]];
function recap(n, u, t) {
  var s = paper(), items = [
    function () { return AN.heart(0, -10, 1.1) + check(0, -10, .8, 1, "#fbf8f1"); },
    function () { return AN.dial(0, 30, 80, .25 + .02 * Math.sin(t * 3), ""); },
    function () { return AN.pill(0, -10, 1) + cross(0, -10, .9, 1); },
    function () { return '<g transform="scale(.42) translate(-235 -110)">' + AN.wallCut(0, 60, 470, 200, { th: .35, flow: 1 }).svg + '</g>'; }],
    words = [["Nothing breaks", OLIVE], ["Desire fades", ORANGE], ["Less stress relief", BLUE], ["Blood flow matters", ORANGE]];
  for (var i = 0; i < 4; i++) { var k = i < n - 1 ? 1 : i === n - 1 ? at(u, 0, .3) : 0; if (k <= 0) continue; s += iconBox(BOX[i][0], BOX[i][1], 230, items[i](), k) + G("", T(words[i][0], BOX[i][0], BOX[i][1] + 150, 22, words[i][1], 900), k); s += callout(String(i + 1), BOX[i][0] - 115, BOX[i][1] - 115, k, 18); }
  return s;
}
shot(19, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + T("BOTTOM LINE", 320, 100, 34, INK, 900); });
shot([19, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return recap(1, u, t); });
shot([19, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return recap(2, u, t); });
shot([19, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return recap(3, u, t); });
shot([19, 5], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return recap(4, u, t); });
// 20 · And the wildest part? Her body doesn't wait for you.
shot(20, still(300, 530, 1.35), function (u, d, t) { return paper() + '<rect x="-100" y="-100" width="840" height="1000" fill="#2f3a4a" opacity="' + f(.18 * at(u, 0, .8)) + '"/>' + AN.moonStars(470, 330, t) + AN.bed(40, 600, .78, { eyes: .05 }) + zzzs(200, 470, t); });
function zzzs(x, y, t) { var s = ""; for (var i = 0; i < 3; i++) { var p = (t * .45 + i / 3) % 1; s += G("", T("z", x + p * 40 + i * 4, y - p * 90, 30 * (.6 + .5 * p), BLUE, 900), Math.min(1, p * 4, (1 - p) * 3)); } return s; }
// 21 · Several times a night, in dream sleep, blood rushes down there all on its own.
var HYX = [150, 290, 440, 220];
shot(21, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + AN.hypno(HYX[0], HYX[1], HYX[2], HYX[3], 8 * at(u, 0, d + .6)) + AN.moonStars(530, 120, t); });
shot([21, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + AN.hypno(HYX[0], HYX[1], HYX[2], HYX[3], 8) + AN.moonStars(530, 120, t) + label(HYX[0] + 1.5 / 8 * HYX[2], HYX[1] + HYX[3] / 3 - 10, 300, 215, "Dream sleep (REM)", BLUE, at(u, .1, .5), 26); });
shot([21, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + AN.hypno(HYX[0], HYX[1], HYX[2], HYX[3], 8, { mark: at(u, .1, 1.6) }) + label(HYX[0] + 1.5 / 8 * HYX[2], HYX[1] + HYX[3] / 3 - 10, 300, 215, "Dream sleep (REM)", BLUE, 1, 26) + G("", T("blood flow ↑", 370, 640, 30, ORANGE, 900), at(u, .4, .3)); });
shot([21, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + AN.hypno(HYX[0], HYX[1], HYX[2], HYX[3], 8, { mark: 1 }) + label(HYX[0] + 1.5 / 8 * HYX[2], HYX[1] + HYX[3] / 3 - 10, 300, 215, "Dream sleep (REM)", BLUE, 1, 26) + T("blood flow ↑", 370, 640, 30, ORANGE, 900) + tag("on its own", 320, 720, at(u, .1, .3), 30, ORANGE); });
// 22 · Even if she's not dreaming about anything spicy.
function dreamBeach(x, y) { return '<circle cx="' + f(x + 40) + '" cy="' + f(y - 20) + '" r="18" fill="#e9b949" stroke="' + INK + '" stroke-width="2"/>' + wave(x - 70, y + 14, x + 70, y + 14, window.__t, BLUE, 5, 26, 1, 3) + '<path d="M' + f(x - 70) + ' ' + f(y + 30) + ' H' + f(x + 70) + '" stroke="' + INK + '" stroke-width="2"/>'; }
shot(22, still(310, 500, 1.25), function (u, d, t) { return paper() + '<rect x="-100" y="-100" width="840" height="1000" fill="#2f3a4a" opacity=".18"/>' + AN.bed(40, 600, .78, { eyes: .05, mouth: "smile" }) + G("", AN.bubble(440, 330, 240, 150, dreamBeach(440, 330)), at(u, .1, .4)) + zzzs(200, 470, t); });
shot([22, 1], still(310, 500, 1.25), function (u, d, t) { return paper() + '<rect x="-100" y="-100" width="840" height="1000" fill="#2f3a4a" opacity=".18"/>' + AN.bed(40, 600, .78, { eyes: .05, mouth: "smile" }) + AN.bubble(440, 330, 240, 150, dreamBeach(440, 330)) + zzzs(200, 470, t) + chip("not spicy", 440, 455, BLUE, at(u, .2, .3), 22); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: she sits alone on the sofa, the calendar crosses off months. line 1: a dashed ring on her and a «?». line 2: his face, puzzled
  var s = PERSON.sofaFront(250, 620, 360, 1.25) + sitting(250, 620, 1.25, WOMAN, { mouth: "neutral", look: [.4, 0] }, t, { turn: .2 }) + AN.calendar(500, 170, .85, Math.min(20, 2 + Math.floor(t * 5)), "MONTHS");
  if (li >= 1) { var k = ease((t - LN[1].start) / .4); s += '<ellipse cx="250" cy="420" rx="150" ry="190" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="14 10" opacity="' + f(k) + '"/>' + G("", T("?", 470, 400, 120, ORANGE, 900), k); }
  if (li >= 2) s += faceBox(500, 560, 150, MAN, { mouth: "o", brows: "raised", eyes: 1.2 }, ease((t - LN[2].start) / .3));
  return s;
};
SCENE.bumper = function (u, t) { return AN.heart(90, 112, 1.25 * (1 + .06 * Math.sin(t * 6))); };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(20 10) scale(.58)">' + AN.brainHead(200, 260, 1, { eyes: 1, dots: [{ col: "#8fb3c7", k: 1 }, { col: "#a7ad6c", k: 1 }] }) + '</g>' +
    '<g transform="translate(300 -10) scale(.66)">' + AN.anatomy(260, 240, .85, { flow: 1, pelvis: false }) + '</g>' +
    callout("1", 110, 40, ease(u / .3)) + callout("2", 175, 75, ease(u / .3 - .5)) + callout("3", 520, 190, ease(u / .3 - 1)) + callout("4", 420, 230, ease(u / .3 - 1.5));
};
