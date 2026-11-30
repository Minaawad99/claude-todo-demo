window.CHUNKS = [[0.0, 0.275, 0.65], [0.0, 0.5769], [0.0, 0.25, 0.5469, 0.7812], [0.0, 0.4194], [0.0], [0.0, 0.3571, 0.5429, 0.7714], [0.0, 0.5714], [0.0, 0.2712, 0.5254, 0.7797], [0.0, 0.4595], [0.0, 0.4333], [0.0, 0.2075, 0.566], [0.0, 0.3947, 0.7368], [0.0, 0.4815], [0.0, 0.3333, 0.5185, 0.8148], [0.0, 0.5588], [0.0, 0.1528, 0.3056, 0.4097, 0.5069, 0.6944, 0.7986, 0.9097], [0.0, 0.2093, 0.7442], [0.0, 0.3421], [0.0, 0.1781, 0.4521, 0.6027, 0.7534], [0.0, 0.32, 0.6, 0.94], [0.0, 0.2063, 0.381, 0.7302], [0.0, 0.1136, 0.3977, 0.5568, 0.6705, 0.8636], [0.0, 0.2055, 0.3699, 0.5068, 0.6849], [0.0, 0.1486, 0.3378, 0.4865, 0.7838], [0.0, 0.1125, 0.425, 0.7125], [0.0], [0.0, 0.6304]];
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

// ── «ليه الشد بيصحّيك بالليل؟» — shots. Drawings in draw.js (CR.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing for several lines, then flies (eased ~1.8 s) onto the
// part being talked about and back out. Life comes from the drawing: signals run down the nerve, the guards glow,
// the cramping belly throbs, he breathes.
var AX = 385, AY = 440, AS = 1.15;                                        // the big calf: ankle point and scale
function calfV(o, t) { return CR.calf(AX, AY, AS, Object.assign({ cut: true, t: t, id: "m" }, o)); }
var P0 = CR.calf(AX, AY, AS, { cut: true, foot: 50 }).P;
var M = [335, 375, 1.12], SPIN = [P0.spindle[0] + 10, P0.spindle[1] - 10, 2.1], TEND = [P0.gto[0] + 40, P0.gto[1] - 10, 2.0], TOES = [500, 330, 1.5];
// the board: spinal column at the left, the long nerve down to a small calf at the bottom right
var BCX = 600, BCY = 640, BCS = .62, B0 = [320, 393, 1], BS = [190, 260, 1.6], BC = [440, 620, 1.9];
function board(t, o) {
  o = o || {}; var c = CR.calf(BCX, BCY, BCS, Object.assign({ cut: true, t: t, id: "b" }, o.calf || {})), nv = CR.bez([140, 470], [170, 640], c.P.nerveIn, 14);
  var s = CR.spine(110, 40, 470, 1, { lit: o.gas > .5 }) + CR.line(nv, INK, 9) + CR.line(nv, "#e2cf86", 6);
  if (o.nerveK != null && o.nerveK < 1) s = CR.spine(110, 40, 470, 1, {}) + draw(CR.sp(nv, false), o.nerveK, INK, 9) + draw(CR.sp(nv, false), o.nerveK, "#e2cf86", 6);
  s += c.svg;
  if (o.gas) s += CR.signals(nv, t, ORANGE, 6, .6 + .8 * o.gas, 1, Math.min(1, o.gas * 1.5), 7);
  if (o.brake) s += CR.signals(nv, t, BLUE, 5, .7, -1, o.brake, 6);
  if (o.sec) s += inset(300, 200, 92, CR.cordSection(0, 0, 90, o.gas || 0, o.brake || 0, t), o.sec);
  return { svg: s, P: c.P, nv: nv };
}
function speech(text, x, y, col, k) {   // a speech bubble the guards «say»
  k = pop(k); if (k <= 0) return ""; var w = text.length * 17 + 36;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<path d="M' + f(-w / 2) + ' -26 H' + f(w / 2) + ' V22 H14 L0 40 L-6 22 H' + f(-w / 2) + ' Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>' + T(text, 0, 9, 26, col, 800));
}
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 14 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-20" width="' + w + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 9, 22, "#fbf8f1", 800)); }
var BED = { x: 40, y: 560, s: 1 }, BV = [320, 450, 1], FEET = [470, 470, 2.1];
function bedV(t, o) { return CR.windowNight(400, 110, 170, 190) + CR.bed(BED.x, BED.y, BED.s, Object.assign({ t: t }, o || {})).svg; }
// gas / brake over time (the HUD meters and the drawings share it)
function gb(t) {
  var K = [[LN[8].start, .5, .5], [LN[12].start, .45, .45], [LN[12].start + 1.6, .45, .05], [LN[13].start + 2.4, .6, .05], [LN[14].start + .6, 1, 0], [LN[16].start + .8, 1, 0], [LN[17].start + .5, .2, 1], [LN[18].start, .2, 1]];
  if (t <= K[0][0]) return [K[0][1], K[0][2]]; for (var i = 1; i < K.length; i++) if (t <= K[i][0]) { var k = ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return [lerp(K[i - 1][1], K[i][1], k), lerp(K[i - 1][2], K[i][2], k)]; }
  return [K[K.length - 1][1], K[K.length - 1][2]];
}
hud([8, 1], 18, function (u, t) { var g = gb(t); return CR.meters(372, 16, g[0] + .03 * Math.sin(t * 9) * g[0], g[1], 1); });

// 4 · «طب العضلة بتتقبض إزاي؟» — the calf, cut open, and a question mark
shot(4, still(M[0], M[1], M[2]), function (u, d, t) { return paper() + appear(at(u, 0, .6), calfV({ foot: 10 }, t).svg) + G("", T("؟", 520, 190, 150, ORANGE, 800), at(u, .5, .3)); });
// 5 · it doesn't move by itself — a nerve from the spinal cord tells it to work
shot(5, still(M[0], M[1], M[2]), function (u, d, t) { var c = calfV({ foot: 10 }, t); return paper() + c.svg + label(c.P.belly[0], c.P.belly[1], 150, 640, "العضلة", INK, at(u, .2, .5), 22) + T("؟", 520, 190, 150, ORANGE, 800); });
shot([5, 1], still(B0[0], B0[1], B0[2]), function (u, d, t) { var b = board(t, { nerveK: at(u, .1, 1.1), calf: { foot: 10 } }); return paper() + b.svg + label(160, 600, 260, 540, "عصب", OLIVE, at(u, .9, .5), 22); }, { tr: "out" });
shot([5, 2], fly(B0, BS, 1.8), function (u, d, t) { return paper() + board(t, { calf: { foot: 10 } }).svg + label(136, 300, 250, 330, "الحبل الشوكي", OLIVE, at(u, 1.2, .5), 20); });
shot([5, 3], fly(BS, B0, 1.8), function (u, d, t) { var b = board(t, { gas: .7, calf: { foot: 10, gas: .6 } }); return paper() + b.svg + label(136, 300, 250, 330, "الحبل الشوكي", OLIVE, 1, 20) + speech("اشتغلي", 380, 520, ORANGE, at(u, .6, .3)); });
// 6 · the nerve listens to two guards — ① in the muscle, ② in the tendon
shot(6, fly(B0, BC, 1.8), function (u, d, t) { var b = board(t, { calf: { foot: 10 } }); return paper() + b.svg + callout("1", b.P.spindle[0] - 6, b.P.spindle[1] - 34, at(u, 1.2, .3), 13) + callout("2", b.P.gto[0] + 4, b.P.gto[1] - 30, at(u, 1.6, .3), 13); });
shot([6, 1], still(BC[0], BC[1], BC[2]), function (u, d, t) { var b = board(t, { calf: { foot: 10, gas: .3 * (1 + Math.sin(t * 3)) / 2, brake: .3 * (1 - Math.sin(t * 3)) / 2 } }); return paper() + b.svg + callout("1", b.P.spindle[0] - 6, b.P.spindle[1] - 34, 1, 13) + callout("2", b.P.gto[0] + 4, b.P.gto[1] - 30, 1, 13); });
// 7 · one in the muscle says «squeeze», one in the tendon says «let go»
shot(7, fly(M, SPIN, 1.8), function (u, d, t) { var c = calfV({ foot: 10, gas: .25 * at(u, .6, .8) }, t); return paper() + c.svg + label(c.P.spindle[0], c.P.spindle[1], c.P.spindle[0] - 60, c.P.spindle[1] + 90, "حارس العضلة", ORANGE, at(u, 1.4, .5), 12); });
shot([7, 1], still(SPIN[0], SPIN[1], SPIN[2]), function (u, d, t) { var c = calfV({ foot: 10, gas: .9 }, t); return paper() + c.svg + label(c.P.spindle[0], c.P.spindle[1], c.P.spindle[0] - 60, c.P.spindle[1] + 90, "حارس العضلة", ORANGE, 1, 12) + speech("اقبض", c.P.spindle[0] - 10, c.P.spindle[1] - 56, ORANGE, at(u, .1, .3)); });
shot([7, 2], fly(SPIN, TEND, 1.6), function (u, d, t) { var c = calfV({ foot: 10, brake: .3 * at(u, .8, .6) }, t); return paper() + c.svg + label(c.P.gto[0], c.P.gto[1], c.P.gto[0] + 40, c.P.gto[1] + 80, "حارس الوتر", BLUE, at(u, 1.1, .5), 12); });
shot([7, 3], still(TEND[0], TEND[1], TEND[2]), function (u, d, t) { var c = calfV({ foot: 10, brake: .9 }, t); return paper() + c.svg + label(c.P.gto[0], c.P.gto[1], c.P.gto[0] + 40, c.P.gto[1] + 80, "حارس الوتر", BLUE, 1, 12) + speech("سيب", c.P.gto[0] + 6, c.P.gto[1] - 50, BLUE, at(u, .1, .3)); });
// 8 · like the gas and the brake in a car
shot(8, fly(TEND, M, 1.8), function (u, d, t) { var c = calfV({ foot: 10, gas: .5, brake: .5 }, t); return paper() + c.svg + iconBox(130, 150, 190, CR.pedals(t, .3 + .3 * Math.sin(t * 2), .3 - .3 * Math.sin(t * 2)), at(u, .9, .3)); });
shot([8, 1], still(M[0], M[1], M[2]), function (u, d, t) { var c = calfV({ foot: 10, gas: .5, brake: .5 }, t); return paper() + c.svg + iconBox(130, 150, 190, CR.pedals(t, .3 + .3 * Math.sin(t * 2), .3 - .3 * Math.sin(t * 2)), 1); });
// 9 · why does it happen when you're asleep?
shot(9, still(BV[0], BV[1], BV[2]), function (u, d, t) { return paper() + bedV(t) + G("", T("؟", 150, 260, 140, ORANGE, 800), at(u, .5, .3)); });
shot([9, 1], still(BV[0], BV[1], BV[2]), function (u, d, t) { return paper() + bedV(t) + T("؟", 150, 260, 140, ORANGE, 800) + G("", T("z", 120 + 10 * Math.sin(t * 2), 430 - (t * 20 % 40), 34, MUTE, 800) + T("z", 100, 470, 24, MUTE, 800), .7); });
// 10 · you sleep with your foot pointed down, and the blanket pushes it further
shot(10, still(BV[0], BV[1], BV[2]), function (u, d, t) { return paper() + bedV(t); });
shot([10, 1], fly(BV, FEET, 1.8), function (u, d, t) { var j = CR.bed(BED.x, BED.y, BED.s, { t: t }).J; return paper() + bedV(t) + label(j.toe[0], j.toe[1] - 14, j.toe[0] - 70, j.toe[1] - 90, "قدم مفرودة", ORANGE, at(u, 1.3, .5), 13); });
shot([10, 2], still(FEET[0], FEET[1], FEET[2]), function (u, d, t) { var j = CR.bed(BED.x, BED.y, BED.s, { t: t }).J; return paper() + bedV(t) + label(j.toe[0], j.toe[1] - 14, j.toe[0] - 70, j.toe[1] - 90, "قدم مفرودة", ORANGE, 1, 13) + arrow(j.toe[0] + 10, j.toe[1] - 70, j.toe[0] + 10, j.toe[1] - 26, INK, 3, at(u, .2, .4) * (.85 + .15 * Math.sin(t * 5))) + G("", T("البطانية", j.toe[0] + 40, j.toe[1] - 80, 15, INK, 800), at(u, .4, .3)); });
// 11 · so the calf stays short and loose all night
shot(11, still(M[0], M[1], M[2]), function (u, d, t) { return paper() + calfV({ foot: 10 + 45 * at(u, .1, 1.2) }, t).svg; });
shot([11, 1], still(M[0], M[1], M[2]), function (u, d, t) { var c = calfV({ foot: 55 }, t); return paper() + c.svg + measure(40, 620, c.P.J[0], 620, at(u, 0, .7), "") + tag("قصيرة ومرخية", 220, 700, at(u, .5, .3), 22, ORANGE); });
shot([11, 2], still(M[0], M[1], M[2]), function (u, d, t) { var c = calfV({ foot: 55 }, t); return paper() + c.svg + measure(40, 620, c.P.J[0], 620, 1, "") + tag("قصيرة ومرخية", 220, 700, 1, 22, ORANGE) + iconBox(120, 150, 170, '<circle r="56" fill="#4b5a6e" stroke="' + INK + '" stroke-width="2"/>' + moon(14, -10, 22) + T("طول الليل", 0, 76, 17, INK, 800), at(u, .1, .3)); });
// 12 · the tendon goes slack, and the brake falls silent
shot(12, fly(M, TEND, 1.8), function (u, d, t) { var c = calfV({ foot: 55, brake: .45 * (1 - at(u, .3, 1.4)) }, t); return paper() + c.svg + label(c.P.gto[0] + 40, c.P.gto[1] + 8, c.P.gto[0] + 70, c.P.gto[1] + 80, "الوتر مرخي", INK, at(u, 1.5, .5), 12); });
shot([12, 1], still(TEND[0], TEND[1], TEND[2]), function (u, d, t) { var c = calfV({ foot: 55 }, t); return paper() + c.svg + label(c.P.gto[0] + 40, c.P.gto[1] + 8, c.P.gto[0] + 70, c.P.gto[1] + 80, "الوتر مرخي", INK, 1, 12) + speech("…", c.P.gto[0] + 6, c.P.gto[1] - 50, BLUE, at(u, .1, .3)) + cross(c.P.gto[0] + 6, c.P.gto[1] - 56, .5, at(u, .5, .4)); });
// 13 · if the muscle is tired from the day, a small twitch in your sleep…
shot(13, fly(TEND, M, 1.8), function (u, d, t) { return paper() + calfV({ foot: 55, tired: at(u, .8, .8) }, t).svg; });
shot([13, 1], still(M[0], M[1], M[2]), function (u, d, t) { return paper() + calfV({ foot: 55, tired: 1 }, t).svg + tag("تعبانة من اليوم", 220, 700, at(u, .1, .3), 22, INK); });
shot([13, 2], still(M[0], M[1], M[2]), function (u, d, t) {
  var tw = Math.max(0, Math.sin(u * 5)) * at(u, .1, .2), c = calfV({ foot: 55, tired: 1, twitch: tw, gas: .5 * tw }, t);
  var b = c.P.belly, spk = ""; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + u; spk += CR.line([[b[0] + Math.cos(a) * 30, b[1] + Math.sin(a) * 18], [b[0] + Math.cos(a) * (46 + 10 * tw), b[1] + Math.sin(a) * (28 + 6 * tw)]], ORANGE, 3); }
  return paper() + c.svg + G("", spk, tw) + tag("رعشة", 220, 700, at(u, .1, .3), 24, ORANGE);
});
shot([13, 3], still(M[0], M[1], M[2]), function (u, d, t) { var tw = Math.max(0, Math.sin(u * 6)); return paper() + calfV({ foot: 55, tired: 1, twitch: tw, gas: .5 }, t).svg + iconBox(120, 150, 170, '<circle r="56" fill="#4b5a6e" stroke="' + INK + '" stroke-width="2"/>' + moon(14, -10, 22) + T("وإنت نايم", 0, 76, 17, INK, 800), at(u, .1, .3)); });
// 14 · the nerve presses the gas, and nobody brakes
shot(14, still(B0[0], B0[1], B0[2]), function (u, d, t) { var g = at(u, 0, .8); return paper() + board(t, { gas: g, calf: { foot: 55, gas: g, tired: 1 } }).svg; });
shot([14, 1], fly(B0, BS, 1.8), function (u, d, t) { return paper() + board(t, { gas: 1, sec: at(u, .9, .4), calf: { foot: 55, gas: 1 } }).svg + cross(300, 200, 1, at(u, 1.6, .5)) + G("", T("مفيش فرامل", 300, 330, 22, BLUE, 800), at(u, 1.9, .3)); });
// 15 · the muscle balls up and locks, and your toes curl by themselves
shot(15, still(M[0], M[1], M[2]), function (u, d, t) { return paper() + calfV({ foot: 55, gas: 1, cramp: at(u, 0, .7) }, t).svg + G("", T("!", 520, 200, 140, ORANGE, 800), at(u, .5, .2)); });
shot([15, 1], fly(M, TOES, 1.8), function (u, d, t) { var c = calfV({ foot: 55, gas: 1, cramp: 1 }, t); return paper() + c.svg + label(c.P.toe[0], c.P.toe[1], c.P.toe[0] - 30, c.P.toe[1] + 80, "صوابعك", ORANGE, at(u, 1.2, .5), 15); });
// 15 (middle) · «طب تفكها إزاي؟» → the bio line (the user's rule for every video) over the locked calf → «نرجع للسمانة…»
shot([15, 2], still(TOES[0], TOES[1], TOES[2]), function (u, d, t) { var c = calfV({ foot: 55, gas: 1, cramp: 1 }, t); return paper() + c.svg + label(c.P.toe[0], c.P.toe[1], c.P.toe[0] - 30, c.P.toe[1] + 80, "صوابعك", ORANGE, 1, 15) + G("", T("؟", 420, 275, 110, ORANGE, 800), at(u, .1, .3)); });
shot([15, 3], still(TOES[0], TOES[1], TOES[2]), function (u, d, t) { var c = calfV({ foot: 55, gas: 1, cramp: 1 }, t); return paper() + c.svg + label(c.P.toe[0], c.P.toe[1], c.P.toe[0] - 30, c.P.toe[1] + 80, "صوابعك", ORANGE, 1, 15) + T("؟", 420, 275, 110, ORANGE, 800); });
shot([15, 7], fly(TOES, M, 1.6), function (u, d, t) { return paper() + calfV({ foot: 55, gas: 1, cramp: 1 }, t).svg; });
hud([15, 3], [15, 7], function (u, t) { var k = pop(clamp(u / .35)), b = 1 + .03 * Math.sin(t * 4); return G('translate(190 52) scale(' + f(k * b) + ')', '<rect x="-120" y="-24" width="240" height="48" rx="24" fill="#f2c230" stroke="' + INK + '" stroke-width="2.2"/>' + T("اللينك في البايو ↑", 0, 9, 24, INK, 800)); });
// 16 · so when you pull your toes toward you, the cramp lets go
shot(16, still(M[0], M[1], M[2]), function (u, d, t) { return paper() + calfV({ foot: 55, gas: 1, cramp: 1 }, t).svg + bedFace(t, 1, at(u, .8, .3)); });
function bedFace(t, pain, k) {   // his face in a framed box (iconBox look)
  var sz = 170; return iconBox(120, 150, sz, '<clipPath id="fc' + (++CLIPN) + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#fc' + CLIPN + ')">' +
    PERSON.head([0, sz * .1 + 2 * Math.sin(t * 1.6)], sz / 80, 4 * Math.sin(t * 9) * pain, { face: pain > .5 ? { eyes: .06, brows: "worried", mouth: "open" } : { eyes: 1, brows: "raised", mouth: "smile" } }, PERSON.colors) + '</g>', k);
}
function pull(u, d, t, k) {   // a hand pulls the toes toward him: the foot comes up, the cramp lets go
  var c = calfV({ foot: lerp(55, -12, k), gas: lerp(1, .3, k), cramp: 1 - k, brake: k }, t), ball = c.P.ball, toe = c.P.toe;
  var ang = Math.atan2(toe[1] - ball[1], toe[0] - ball[0]) + Math.PI * .9;
  var ha = Math.atan2(.55, .8), hx = toe[0] + 6, hy = toe[1] + 14;
  return { c: c, svg: c.svg + PERSON.hand([hx - Math.cos(ha) * 118, hy - Math.sin(ha) * 118], ha, "relaxed", 1, 3.2, PERSON.colors, false) + arrow(toe[0] + 40, toe[1] + 20, toe[0] - 50, toe[1] - 10, BLUE, 5, at(u, .1, .4)) };
}
shot([16, 1], still(M[0], M[1], M[2]), function (u, d, t) { var k = at(u, .3, 1.6); return paper() + pull(u, d, t, k).svg + G("", T("ناحيتك", 200, 230, 34, BLUE, 800), at(u, .2, .3)); });
shot([16, 2], still(M[0], M[1], M[2]), function (u, d, t) { return paper() + pull(u, d, t, 1).svg + check(250, 620, 1.6, at(u, .2, .5), OLIVE) + bedFace(t, 0, at(u, .1, .3)); });
// 17 · the tendon stretches, and the brake says «let go» again
shot(17, fly(M, TEND, 1.8), function (u, d, t) { var c = pull(u, d, t, 1).c; return paper() + pull(u, d, t, 1).svg + label(c.P.gto[0] + 40, c.P.gto[1] + 4, c.P.gto[0] + 60, c.P.gto[1] + 80, "الوتر بيتمط", BLUE, at(u, 1.4, .5), 12); });
shot([17, 1], still(TEND[0], TEND[1], TEND[2]), function (u, d, t) { var c = pull(u, d, t, 1).c; return paper() + pull(u, d, t, 1).svg + speech("سيب", c.P.gto[0] + 6, c.P.gto[1] - 50, BLUE, at(u, .1, .3)); });
// 18 · it gets worse with age, with pregnancy, and with long standing or sitting
function frame4(i, k, inner, cap) { var X = [170, 470, 170, 470][i], Y = [230, 230, 560, 560][i]; return k > 0 ? G('translate(' + X + ' ' + Y + ') scale(' + f(pop(k)) + ')', '<rect x="-130" y="-140" width="260" height="280" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/><clipPath id="fr' + i + '"><rect x="-128" y="-138" width="256" height="276"/></clipPath><g clip-path="url(#fr' + i + ')">' + inner + '</g>' + T(cap, 0, 168, 22, INK, 800)) : ""; }
var OLD = Object.assign({}, PERSON.colors, { hair: "#cfcac0", hairL: "#e9e4da" });
function four(u, t, n, t0) {
  var s = paper();
  s += frame4(0, n >= 0 ? at(t - t0[0], 0, .35) : 0, PERSON.head([0, 10 + 2 * Math.sin(t * 1.5)], 2.6, 0, { face: { eyes: Math.sin(t * 2.3) > .97 ? .05 : .8, brows: "neutral", mouth: "neutral", tired: true } }, OLD) + T("+60", 80, -100, 26, ORANGE, 800), "السن");
  s += frame4(1, n >= 1 ? at(t - t0[1], 0, .35) : 0, PERSON.front({ x: 0, y: 95, s: .58, outfit: { base: "woman", colors: { shirt: "#d79b8e", shirtD: "#b57a6e" } }, breath: (Math.sin(t * 1.4) + 1) / 2, arms: [{ rel: [10, 40], hand: "relaxed" }, { rel: [-30, 70], hand: "flat" }], face: { mouth: "smile" } }).svg +
    '<path d="M-14 22 Q22 26 22 50 Q20 72 -12 72" fill="#d79b8e" stroke="' + INK + '" stroke-width="2"/>', "الحمل");
  s += frame4(2, n >= 2 ? at(t - t0[2], 0, .35) : 0, PERSON.front({ x: 0, y: 30, s: .5, outfit: "worker", breath: (Math.sin(t * 1.4) + 1) / 2, face: { mouth: "neutral", tired: true } }).svg + clock(80, -100, 26, t), "الوقفة الطويلة");
  s += frame4(3, n >= 3 ? at(t - t0[3], 0, .35) : 0, '<rect x="-60" y="40" width="110" height="14" fill="#a9784d" stroke="' + INK + '" stroke-width="2"/><rect x="-60" y="-30" width="14" height="80" fill="#a9784d" stroke="' + INK + '" stroke-width="2"/>' + line4() +
    PERSON.front({ x: 0, y: 40, s: .5, legs: "sit", outfit: "office", breath: (Math.sin(t * 1.4) + 1) / 2, face: { mouth: "neutral" } }).svg + clock(80, -100, 26, t), "القعدة الطويلة");
  return s;
}
function line4() { return '<rect x="38" y="54" width="10" height="70" fill="#7c5434" stroke="' + INK + '" stroke-width="1.6"/><rect x="-58" y="54" width="10" height="70" fill="#7c5434" stroke="' + INK + '" stroke-width="1.6"/>'; }
function clock(x, y, r, t) { return CR.clock(x, y, r, t); }
shot(18, still(320, 393, 1), function (u, d, t) { var c = calfV({ foot: 10 }, t); return paper() + dim(at(u, .2, .6), c.svg); });
shot([18, 1], still(320, 393, 1), function (u, d, t) { var l = LN[18], c = window.CHUNKS[18], t0 = [1, 2, 3, 4].map(function (j) { return l.start + (l.end - l.start) * c[j]; }), n = -1; t0.forEach(function (q, j) { if (t >= q) n = j; }); return four(u, t, n, t0); });
// 19 · many think the fix is a banana, for the potassium. No.
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .5), CR.banana(320, 400 + 4 * Math.sin(t * 2), 2.4)); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return paper() + CR.banana(320, 400 + 4 * Math.sin(t * 2), 2.4) + tag("بوتاسيوم", 320, 230, at(u, .1, .3), 30, OLIVE); });
shot([19, 3], still(320, 393, 1), function (u, d, t) { return paper() + CR.banana(320, 400 + 4 * Math.sin(t * 2), 2.4) + tag("بوتاسيوم", 320, 230, 1, 30, OLIVE) + cross(320, 400, 2.2, at(u, 0, .4)); });
// 20 · the banana takes about an hour to raise potassium, and only a little
shot(20, still(320, 393, 1), function (u, d, t) { return paper() + CR.banana(190, 260, 1.3) + CR.clock(450, 270, 90, t, at(u, .3, LN[21].start - LN[20].start - .5)); });
shot([20, 1], still(320, 393, 1), function (u, d, t) { return paper() + CR.banana(190, 260, 1.3) + CR.clock(450, 270, 90, t, at(t - LN[20].start, .3, LN[21].start - LN[20].start - .5)) + tag("حوالي ساعة", 450, 420, at(u, .1, .3), 24, ORANGE); });
function graph(k, t) {   // potassium level over an hour: a tiny rise
  var s = '<path d="M80 720 H580 M80 720 V480" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' + T("البوتاسيوم في الدم", 330, 470, 18, INK, 800) + T("ساعة", 560, 750, 16, INK, 700);
  s += '<path d="M80 580 H580" stroke="' + MUTE + '" stroke-width="1.5" stroke-dasharray="6 6"/>';
  var d = ""; for (var i = 0; i <= 50 * k; i++) { var x = 80 + i * 10, y = 580 - 14 * Math.pow(i / 50, 1.5); d += (i ? " L" : "M") + f(x) + " " + f(y); }
  return s + (d ? '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round"/>' : "");
}
shot([20, 2], still(320, 393, 1), function (u, d, t) { return paper() + CR.banana(190, 260, 1.3) + CR.clock(450, 270, 90, t, at(t - LN[20].start, .3, LN[21].start - LN[20].start - .5)) + tag("حوالي ساعة", 450, 420, 1, 24, ORANGE) + graph(at(u, .1, 1.6), t); });
shot([20, 3], still(320, 393, 1), function (u, d, t) { return paper() + CR.banana(190, 260, 1.3) + CR.clock(450, 270, 90, t, 1) + graph(1, t) + measure(600, 580, 600, 566, at(u, .1, .4), "") + tag("حاجة بسيطة", 440, 640, at(u, .3, .3), 22, ORANGE); });
// 21 · a study of 200 triathletes: the ones who cramped had the same salt and water as the rest
function runner(x, y, s, t, ph, col) { var w = PERSON.walkPose(t * 7 + ph, 1); return PERSON.side(Object.assign({ x: x, y: y, s: s, dir: 1, lean: 8, outfit: { base: "casual", colors: { shirt: col, shirtD: col } } }, w)).svg; }
function crowd(t, k, split) {
  var s = ""; for (var i = 0; i < 8; i++) { var row = Math.floor(i / 4), x = 110 + (i % 4) * 140 + row * 40, y = 470 + row * 150, grp = split && i % 4 === 0; s += G("", runner(x, y, .4, t, i * 1.3, grp && split ? ORANGE : "#7f97a6"), clamp(k * 8 - i)); } return s;
}
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + numBox("200", 320, 150, at(u, .2, .3), 54) + crowd(t, at(u, .3, 1), false); });
shot([21, 2], still(320, 393, 1), function (u, d, t) { return paper() + numBox("200", 320, 150, 1, 54) + crowd(t, 1, true) + chip("جالهم شد", 160, 260, ORANGE, at(u, .1, .3)); });
function sw(x, lab, col) { return CR.salt(x - 50, 560, 1) + CR.drop(x + 50, 560, 1.3) + T(lab, x, 690, 24, col, 800); }
shot([21, 3], still(320, 393, 1), function (u, d, t) { return paper() + chip("جالهم شد", 160, 200, ORANGE, 1) + chip("ماجالهمش", 480, 200, "#6d6a64", 1) + runner(140, 370, .5, t, 0, ORANGE) + runner(470, 370, .5, t, 1.5, "#7f97a6") + G("", sw(160, "", ORANGE), at(u, .2, .4)); });
shot([21, 4], still(320, 393, 1), function (u, d, t) { return paper() + chip("جالهم شد", 160, 200, ORANGE, 1) + chip("ماجالهمش", 480, 200, "#6d6a64", 1) + runner(140, 370, .5, t, 0, ORANGE) + runner(470, 370, .5, t, 1.5, "#7f97a6") + sw(160, "", ORANGE) + G("", sw(480, "", INK), at(u, .1, .4)) + G("", N("=", 320, 590, 90, INK), at(u, .5, .3)); });
shot([21, 5], still(320, 393, 1), function (u, d, t) { return paper() + chip("جالهم شد", 160, 200, ORANGE, 1) + chip("ماجالهمش", 480, 200, "#6d6a64", 1) + runner(140, 370, .5, t, 0, ORANGE) + runner(470, 370, .5, t, 1.5, "#7f97a6") + sw(160, "", ORANGE) + sw(480, "", INK) + N("=", 320, 590, 90, INK) + tag("نفس الملح والمية", 320, 720, at(u, .1, .3), 24, BLUE); });
// 22 · bottom line: foot pointed, tendon slack, brake quiet, gas floored (numbered on the calf)
var RC = [330, 430, 1.05];
shot(22, still(RC[0], RC[1], RC[2]), function (u, d, t) { return paper() + calfV({ foot: 55, gas: .6 }, t).svg + CR.meters(372, 120, .6, .05, 1); });
function recap(u, t, n, t0) {
  var c = calfV({ foot: 55, gas: 1, cramp: n >= 3 ? .5 : 0 }, t), P = c.P, s = paper() + c.svg + CR.meters(372, 120, n >= 3 ? 1 : .6, .05, 1);
  var pts = [[P.toe[0] - 10, P.toe[1] - 40], [P.gto[0] + 40, P.gto[1] - 40], [580, 230], [P.spindle[0], P.spindle[1] - 46]];
  for (var i = 0; i <= n; i++) s += callout(String(i + 1), pts[i][0], pts[i][1], at(t - t0[i], 0, .3), 18);
  return s;
}
shot([22, 1], still(RC[0], RC[1], RC[2]), function (u, d, t) { var l = LN[22], c = window.CHUNKS[22], t0 = [1, 2, 3, 4].map(function (j) { return l.start + (l.end - l.start) * c[j]; }), n = 0; t0.forEach(function (q, j) { if (t >= q) n = j; }); return recap(u, t, n, t0); });
// 23 · the oddest: a little pickle juice stopped the cramp about 50 seconds faster than plain water
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .5), CR.pickles(200, 560, 1.5) + CR.glass(440, 560, 1.4, "#b9c27a", .6)); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + CR.pickles(200, 560, 1.5) + CR.glass(440, 560, 1.4, "#b9c27a", .6) + calfMini(t, 1 - at(u, .2, 1.2)); });
function calfMini(t, cr) { return iconBox(470, 170, 230, '<g transform="translate(-20 0)">' + CR.calf(60, 0, .3, { foot: 30 + 25 * cr, cramp: cr, t: t }).svg + '</g>', 1); }
function race(u, t, k) {
  var g = CR.glass(160, 380, 1.1, "#b9c27a", .6) + CR.glass(480, 380, 1.1, "#bfd3df", .6) + T("مية مخلل", 160, 420, 22, OLIVE, 800) + T("مية", 480, 420, 22, BLUE, 800);
  return g + CR.stopwatch(160, 560, 80, Math.min(k, .63), "#b9c27a") + CR.stopwatch(480, 560, 80, k, "#9fbfd3") + (k >= .63 ? check(160, 690, .9, at(k, .63, .1), OLIVE) : "");
}
shot([23, 3], still(320, 393, 1), function (u, d, t) { return paper() + race(u, t, at(u, .1, LN[24].start - (LN[23].start + (LN[23].end - LN[23].start) * window.CHUNKS[23][3]) - .3)); });
shot([23, 4], still(320, 393, 1), function (u, d, t) { return paper() + race(u, t, 1) + G("", '<rect x="230" y="120" width="180" height="120" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>', at(u, 0, .3)) + bigNum("50", "ثانية أسرع", 320, 190, at(u, .1, .3), ORANGE, 62); });
// 24 · faster than it could even reach the blood: the sour taste itself calms the nerves
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + race(u, t, 1) + bigNum("50", "ثانية أسرع", 320, 190, 1, ORANGE, 62); });
shot([24, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + CR.glass(140, 380, 1.3, "#b9c27a", .6) + arrow(200, 330, 400, 330, INK, 4, at(u, .1, .6)) + CR.drop(480, 330, 2.4, "#b0473a") + T("الدم", 480, 440, 26, INK, 800) + cross(480, 330, 1.3, at(u, .9, .4)) + G("", T("لسه ماوصلتش", 320, 520, 28, ORANGE, 800), at(u, 1.1, .3));
});
function sour(t, k) { var sz = 190; return iconBox(470, 150, sz, '<clipPath id="sr' + (++CLIPN) + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#sr' + CLIPN + ')">' + PERSON.head([0, sz * .1], sz / 80, 6 * Math.sin(t * 7), { face: { eyes: .08, brows: "angry", mouth: "o" } }, PERSON.colors) + '</g>', k); }
shot([24, 2], fly([320, 393, 1], B0, .1), function (u, d, t) { var k = at(u, .3, 1.4); return paper() + board(t, { gas: 1 - k, brake: k, calf: { foot: 55 - 30 * k, cramp: 1 - k, gas: 1 - k, brake: k } }).svg + sour(t, at(u, 0, .3)) + draw("M420 210 Q260 120 140 60", at(u, .2, .6), BLUE, 3, ' stroke-dasharray="8 8"'); });
shot([24, 3], still(B0[0], B0[1], B0[2]), function (u, d, t) { return paper() + board(t, { brake: 1, sec: at(u, .1, .4), calf: { foot: 25, brake: 1 } }).svg + sour(t, 1) + G("", T("بتهدّي الأعصاب", 300, 340, 22, BLUE, 800), at(u, .5, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  if (li === 0) { var p = clamp((t - LN[0].start - .9) / .6); return '<g transform="translate(-30 30) scale(1.05)">' + CR.windowNight(380, 40, 150, 170) + CR.bed(20, 470, 1, { t: t, pain: p }).svg + '</g>' + G("", T("!", 110, 330, 110, ORANGE, 800), p); }
  if (li === 1) { var c = CR.calf(360, 330, .95, { foot: 55, cramp: 1, cut: true, gas: 1, t: t, id: "h" }); return c.svg + tag("زي الحجر", 220, 560, ease((t - LN[1].start) / .3), 30, ORANGE); }
  var c2 = CR.calf(560, 560, .5, { foot: 55, cramp: 1, gas: 1, cut: true, t: t, id: "i" }), nv = CR.bez([150, 420], [170, 560], c2.P.nerveIn, 12);
  return CR.spine(130, 30, 420, .9, { lit: true }) + CR.line(nv, INK, 8) + CR.line(nv, "#e2cf86", 5) + CR.signals(nv, t, ORANGE, 5, 1.2, 1, 1, 6) + c2.svg + arrow(400, 420, 230, 220, ORANGE, 6, ease((t - LN[2].start - 1.5) / .6)) + G("", T("ضهرك", 330, 200, 40, ORANGE, 800), ease((t - LN[2].start - 2) / .3));
};
SCENE.bumper = function (u, t) { return CR.calf(150, 110, .26, { foot: 55, cramp: 1, t: t }).svg; };
SCENE.outro = function (svg, u, t) {
  var c = CR.calf(470, 160, .6, { foot: 55, gas: 1, cut: true, t: t, id: "o" }), P = c.P;
  return c.svg + callout("1", P.toe[0] - 10, P.toe[1] - 20, ease(u / .3)) + callout("2", P.gto[0] + 20, P.gto[1] - 26, ease(u / .3 - .5)) + callout("3", P.gto[0] - 10, P.gto[1] + 30, ease(u / .3 - 1)) + callout("4", P.spindle[0], P.spindle[1] - 30, ease(u / .3 - 1.5));
};
