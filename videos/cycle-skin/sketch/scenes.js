window.CHUNKS = [[0.0, 0.322, 0.6271], [0.0, 0.2698, 0.4603, 0.8095], [0.0, 0.4], [0.0, 0.4194], [0.0, 0.0992, 0.3223, 0.4463, 0.6198, 0.7438, 0.8264], [0.0, 0.5], [0.0, 0.3188, 0.5942, 0.6957], [0.0], [0.0, 0.3333, 0.5079, 0.7778], [0.0, 0.475], [0.0, 0.2963, 0.4444, 0.6914, 0.8148], [0.0, 0.561], [0.0, 0.3115, 0.5246, 0.9016], [0.0, 0.2237, 0.3947, 0.6316, 0.8553], [0.0, 0.2553, 0.7872], [0.0, 0.4318], [0.0, 0.1972, 0.5775, 0.7887], [0.0], [0.0, 0.3279, 0.7213], [0.0, 0.2917, 0.5972, 0.7778], [0.0, 0.2794, 0.4853, 0.7794], [0.0, 0.1786, 0.4821, 0.7679], [0.0, 0.2787, 0.7213, 0.9508], [0.0, 0.3294, 0.4824, 0.6118, 0.8588], [0.0, 0.2674, 0.5465, 0.7791], [0.0, 0.2344, 0.4219, 0.625, 0.8125], [0.0, 0.4286, 0.6714, 0.8286], [0.0], [0.0, 0.6304]];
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

// ── «ليه بشرتك بتتغير كل أسبوع؟» — shots. Drawings in draw.js (CY.*, Rough.js line), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing for several lines, then flies (eased, ~1.8 s) in onto
// the part being talked about and later back out. The life is in the drawing: oil creeps, water drops breathe, sparkles,
// the plant droops, the marker turns.
var Z = CY, C = Z.C;
var WHOLE = [330, 470, 1.0], PORE = [320, 330, 1.9], GLAND = [255, 410, 1.9], FACE = [320, 330, 1.0], CHIN = [320, 400, 1.7];
var SX = 60, SY = 330, SW = 480;   // the skin block
function sk(o) { return Z.skin(SX, SY, SW, o); }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.9) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .4, sz, "#fbf8f1", 800)); }
function face(o) { return Z.portrait(320, 300, Object.assign({ s: 7 }, o)).svg; }
function wk(i) { return Z.WK[i].col; }
// the week now playing, from the line (for the corner wheel)
function weekAt(t) { var L = 0; for (var i = 0; i < LN.length; i++) if (LN[i].start <= t) L = i; return L < 9 ? 0 : L < 12 ? 1 : L < 15 ? 2 : 3; }
var DAY = [3, 10, 18, 25];
// the graph sits in the middle of the panel
var GX = 80, GY = 560, GW = 500, GH = 330;
function graph(o) { return Z.graph(GX, GY, GW, GH, o); }
function gpt(fn, d) { return [GX + GW * (d - 1) / 27, GY - GH * fn(d)]; }
function legend(show) { var s = ""; if (show.e) s += chip("إستروجين", 170, 150, C.est, show.e, 18); if (show.p) s += chip("بروجسترون", 340, 150, C.pro, show.p, 18); if (show.a) s += chip("ذكورية", 500, 150, C.andr, show.a, 18); return s; }
function egg(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', Z.rough.ell(0, 0, 34, 34, { fill: "#f6e7b8", sw: 2, seed: 300 }) + Z.rough.ell(0, 0, 14, 14, { fill: "#e0b24a", sw: 1.4, seed: 301 })); }

// ══ 4 · the rule: 28 days, 4 weeks, each week has a hormone in charge ══
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .6), Z.wheel(320, 400, 210, -1, {})) + T("قاعدة", 320, 110, 34, ORANGE, 800); });
shot([4, 3], still(320, 393, 1), function (u, d, t) {   // 28 days: the marker runs round once
  var day = 1 + 27 * at(u, 0, Math.min(d, 2.2)); return paper() + Z.wheel(320, 400, 210, -1, { day: day }) + bigNum(String(Math.round(day)), "يوم", 320, 140, 1, ORANGE, 52);
});
shot([4, 4], still(320, 393, 1), function (u, d, t) {   // 4 weeks: the quarters take their colours one by one
  var k = [0, 1, 2, 3].map(function (i) { return at(u, i * .25, .3); });
  return paper() + Z.wheel(320, 400, 210, k[3] > .5 ? null : k[2] > .5 ? 2 : k[1] > .5 ? 1 : 0, { day: 28 }) + T("4 أسابيع", 320, 140, 40, ORANGE, 800);
});
shot([4, 5], still(320, 393, 1), function (u, d, t) {   // each week has a hormone: the curves draw across the 4 weeks
  return paper() + graph({ upto: 1 + 27 * at(u, .1, d + .6), show: { e: 1, p: 1 } }) + legend({ e: at(u, .2, .3), p: at(u, .5, .3) });
});
// ══ 5 · «طب الأسبوع الأول، أيام الدورة نفسها؟» ══
shot(5, still(320, 393, 1), function (u, d, t) {
  return paper() + Z.wheel(320, 400, 210, 0, { day: 1 + 2 * at(u, 0, 1), k: [at(u, .1, .4), 0, 0, 0], labels: true }) + T("؟", 560, 160, 120, ORANGE, 800);
});
// ══ 6 · hormones all low → the skin is dry, dull and more sensitive ══
shot(6, still(320, 393, 1), function (u, d, t) {
  return paper() + graph({ show: { e: 1, p: 1 }, hi: [1, 7.5] }) + legend({ e: 1, p: 1 }) + arrow(150, 380, 150, 470, ORANGE, 4, at(u, .3, .5)) + chip("واطية", 150, 350, ORANGE, at(u, .5, .3));
});
shot([6, 1], fly(WHOLE, [330, 360, 1.35], 1.8), function (u, d, t) { return paper() + sk({ dry: at(u, 0, 1.2), coll: .35, gland: .8 }) + label(140, 334, 120, 200, "ناشف", ORANGE, at(u, .8, .5), 18); });
shot([6, 2], still(320, 330, 1), function (u, d, t) { return paper() + face({ dull: at(u, 0, .8), face: { mouth: "neutral" } }) + chip("باهت", 320, 690, "#8c8273", at(u, .2, .3)); });
shot([6, 3], still(320, 330, 1), function (u, d, t) {
  var red = .45 + .2 * Math.sin(t * 3);
  return paper() + face({ dull: 1, face: { mouth: "frown", brows: "worried" } }) + '<ellipse cx="250" cy="330" rx="40" ry="26" fill="' + C.red + '" opacity="' + f(red * at(u, 0, .6)) + '"/><ellipse cx="390" cy="330" rx="40" ry="26" fill="' + C.red + '" opacity="' + f(red * at(u, 0, .6)) + '"/>' +
    chip("حساس", 320, 690, C.red, at(u, .2, .3));
});
// ══ 7 · like a plant you forgot to water ══
shot(7, still(320, 393, 1), function (u, d, t) {
  var w = at(u, .2, d + .5); return paper() + Z.plant(320, 640, 1.9, w + .03 * Math.sin(t * 2)) + iconBox(110, 130, 150, G("translate(0 6) scale(.7)", Z.rough.path("M-30 30 Q-36 -10 0 -40 Q36 -10 30 30 Z", { fill: "#f4e7c9", sw: 2, seed: 310 }) + cross(0, -2, .55, 1)), at(u, .4, .3));
});
// ══ 8 · so this week: a gentle cleanser, a heavy moisturiser, no exfoliating ══
shot(8, still(320, 393, 1), function (u, d, t) { return paper() + Z.plant(320, 640, 1.9, 1) + T("الأسبوع 1", 320, 120, 30, wk(0), 800); });
shot([8, 1], still(320, 393, 1), function (u, d, t) { return paper() + G("", Z.pumpBottle(200, 600, 1.7, BLUE, "هادي"), pop(at(u, 0, .4))) + chip("غسول", 200, 650, BLUE, at(u, .2, .3)); });
shot([8, 2], still(320, 393, 1), function (u, d, t) { return paper() + Z.pumpBottle(200, 600, 1.7, BLUE, "هادي") + chip("غسول", 200, 650, BLUE, 1) + G("", Z.jar(450, 600, 1.6, "#e8d9b8", "تقيل"), pop(at(u, 0, .4))) + chip("مرطب", 450, 650, OLIVE, at(u, .2, .3)); });
shot([8, 3], still(320, 393, 1), function (u, d, t) { return paper() + G("", Z.pumpBottle(200, 600, 1.7, BLUE, "هادي") + Z.jar(450, 600, 1.6, "#e8d9b8", "تقيل"), .35) + Z.scrub(320, 420, 1.5) + cross(320, 330, 1.4, at(u, .2, .5)); });
// ══ 9 · «طب الأسبوع التاني؟» estrogen goes up ══
shot(9, still(320, 393, 1), function (u, d, t) { return paper() + Z.wheel(320, 400, 210, 1, { day: 8 + 2 * at(u, 0, 1), k: [0, at(u, .1, .4), 0, 0], labels: true }) + T("؟", 560, 160, 120, ORANGE, 800); });
shot([9, 1], still(320, 393, 1), function (u, d, t) {
  var up = 7 + 6.5 * at(u, 0, d); return paper() + graph({ upto: up, show: { e: 1 }, hi: [8, 14.5] }) + legend({ e: 1 }) + G("", arrow(gpt(Z.est, 9)[0] - 30, gpt(Z.est, 9)[1] + 20, gpt(Z.est, 12)[0] - 30, gpt(Z.est, 12.4)[1], ORANGE, 4, 1), at(u, .6, .4));
});
// ══ 10 · estrogen makes the skin hold water and build more collagen… your face at its best ══
shot(10, still(WHOLE[0], WHOLE[1], WHOLE[2]), function (u, d, t) { return paper() + sk({ coll: .4 }) + chip("إستروجين", 160, 180, C.est, at(u, .1, .3)); });
shot([10, 1], still(WHOLE[0], WHOLE[1], WHOLE[2]), function (u, d, t) { return paper() + sk({ water: at(u, 0, 1), coll: .4 }) + label(470, 470, 520, 230, "مية", BLUE, at(u, .6, .5), 18); });
shot([10, 2], fly(WHOLE, [400, 430, 1.6], 1.8), function (u, d, t) { return paper() + sk({ water: 1, coll: .4 + .6 * at(u, 0, 1.4) }) + label(420, 420, 470, 300, "كولاجين", OLIVE, at(u, 1, .5), 16); });
shot([10, 3], still(320, 330, 1), function (u, d, t) { return paper() + face({ glow: at(u, 0, .8), face: { mouth: "smile" } }); });
shot([10, 4], still(320, 330, 1), function (u, d, t) { return paper() + face({ glow: 1, face: { mouth: "grin" } }) + chip("أحسن حالاته", 320, 690, ORANGE, at(u, .1, .3)); });
// ══ 11 · the best week to exfoliate, and for occasions and photos ══
shot(11, still(320, 393, 1), function (u, d, t) { return paper() + face({ glow: 1, face: { mouth: "smile" } }) + G("", Z.scrub(540, 720, 1.1), pop(at(u, .1, .4))) + check(540, 560, .9, at(u, .5, .5)); });
shot([11, 1], still(320, 393, 1), function (u, d, t) { var fl = Math.max(0, 1 - ((t * .9) % 1) * 3); return paper() + face({ glow: 1, face: { mouth: "grin" } }) + Z.camera(120, 150, 1.1, fl) + '<rect x="-100" y="-100" width="900" height="1000" fill="#fff8e6" opacity="' + f(fl * .25) + '"/>'; });
// ══ 12 · «طب الأسبوع التالت؟» after ovulation, a hormone called progesterone goes up ══
shot(12, still(320, 393, 1), function (u, d, t) { return paper() + Z.wheel(320, 400, 210, 2, { day: 15 + 2 * at(u, 0, 1), k: [0, 0, at(u, .1, .4), 0], labels: true }) + T("؟", 560, 160, 120, ORANGE, 800); });
shot([12, 1], still(320, 393, 1), function (u, d, t) { return paper() + Z.wheel(320, 400, 210, 2, { day: 15, labels: true }) + egg(110, 120, at(u, .1, .4)) + G("", T("التبويض", 110, 180, 26, INK, 800), at(u, .2, .3)); });
shot([12, 2], still(320, 393, 1), function (u, d, t) {
  var up = 14 + 8 * at(u, 0, d + 1); return paper() + graph({ upto: up, show: { p: 1, e: .25 }, hi: [15, 22] }) + legend({ p: 1 }) + egg(gpt(Z.pro, 14)[0], GY - GH - 10, 1);
});
// ══ 13 · oil glands work harder, the skin puffs a little, presses on the pores and they look wider ══
shot(13, still(WHOLE[0], WHOLE[1], WHOLE[2]), function (u, d, t) { var g = 1 + .35 * at(u, .2, 1.2); return paper() + sk({ gland: g, glandHi: at(u, 0, .4) }) + label(200, 470, 120, 250, "غدد الدهون", OLIVE, at(u, .3, .5), 24); });
shot([13, 1], fly(WHOLE, GLAND, 1.8), function (u, d, t) { return paper() + sk({ gland: 1.35, oil: .2 + .5 * at(u, 0, d + .5) }); });
shot([13, 2], fly(GLAND, PORE, 1.8), function (u, d, t) { return paper() + sk({ gland: 1.35, oil: .7 + .3 * at(u, 0, d), swell: at(u, .6, 1) }); });
shot([13, 3], still(PORE[0], PORE[1], PORE[2]), function (u, d, t) { return paper() + sk({ gland: 1.35, oil: 1, swell: 1 + .04 * Math.sin(t * 3) }) + label(338, 327, 420, 250, "المسام", ORANGE, at(u, .1, .5), 13); });
shot([13, 4], fly(PORE, [320, 330, 1], 1.8), function (u, d, t) { return paper() + face({ oily: at(u, .3, 1), face: { mouth: "neutral", brows: "raised" } }); });
// ══ 14 · this week: a cleanser with salicylic acid, and a lighter cream ══
shot(14, still(320, 393, 1), function (u, d, t) { return paper() + G("", Z.pumpBottle(200, 600, 1.7, "#4f8a7a", "BHA"), pop(at(u, 0, .4))) + chip("ساليسيليك", 200, 650, "#4f8a7a", at(u, .3, .3)) + T("الأسبوع 3", 320, 120, 30, wk(2), 800); });
shot([14, 1], still(320, 393, 1), function (u, d, t) { return paper() + Z.pumpBottle(200, 600, 1.7, "#4f8a7a", "BHA") + chip("ساليسيليك", 200, 650, "#4f8a7a", 1) + G("", Z.tube(450, 600, 1.5, "#9ab0c0", "جل"), pop(at(u, 0, .4))) + chip("أخف", 450, 650, BLUE, at(u, .3, .3)); });
// ══ 15 · but week four… is the one that makes all the trouble ══
shot(15, still(320, 393, 1), function (u, d, t) { var p = .5 + .5 * Math.sin(t * 5); return paper() + Z.wheel(320, 400, 210, 3, { day: 22 + 2 * at(u, 0, 1), k: [0, 0, 0, at(u, .1, .4)], labels: true }) + '<circle cx="320" cy="400" r="' + f(236 + 8 * p) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5" opacity="' + f(.3 + .5 * p) + '"/>' + T("!", 560, 170, 130, ORANGE, 800); });
// ══ 16 · the bio line: the drawing blurs behind, a hand taps the link ══
function bioScene(u, d, t) {
  var tap = (t * .8) % 1, press = tap < .2 ? Math.sin(tap / .2 * Math.PI) : 0;
  var phone = Z.rough.rect(190, 170, 260, 470, { fill: "#2f2a28", sw: 2.4, seed: 320 }) + '<rect x="204" y="200" width="232" height="410" rx="10" fill="#fbf8f1"/>' +
    '<circle cx="320" cy="260" r="34" fill="#d8cfbd" stroke="' + INK + '" stroke-width="2"/>' + T("إيه الحكاية؟", 320, 330, 22, INK, 800) +
    G("translate(320 400) scale(" + f(1 - .06 * press) + ")", '<rect x="-96" y="-26" width="192" height="52" rx="26" fill="#e9b949" stroke="' + INK + '" stroke-width="2.4"/>' + T("اللينك في البايو ↑", 0, 8, 20, INK, 800));
  var hand = PERSON.hand([430 + 4 * press, 560 - 30 * press], -Math.PI / 2 - .5, "point", 1, 2.6, PERSON.colors);
  return '<filter id="bioBlur"><feGaussianBlur stdDeviation="9"/></filter><g filter="url(#bioBlur)" opacity=".55">' + paper() + Z.wheel(320, 400, 210, 3, { labels: true }) + '</g>' +
    G("", phone, pop(at(u, 0, .4))) + G("", hand, at(u, .3, .3)) + (press > .3 ? '<circle cx="380" cy="400" r="' + f(30 + 30 * tap * 5) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(1 - tap * 4) + '"/>' : "");
}
shot(16, still(320, 393, 1), bioScene);
// ══ 17 · back to week four ══
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + Z.wheel(320, 400, 210, 3, { day: 23 + 2 * at(u, 0, 1), k: [0, 0, 0, 1], labels: true }); });
// ══ 18 · right before the period, estrogen and progesterone fall together ══
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + graph({ show: { e: 1, p: 1 }, hi: [22, 28] }) + legend({ e: 1, p: 1 }); });
shot([18, 2], still(320, 393, 1), function (u, d, t) {
  var k = at(u, 0, .6), dot = function (fn, col) { var dd = 22 + 6 * at(u, .1, d), p = gpt(fn, dd); return '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="9" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>'; };
  return paper() + graph({ show: { e: 1, p: 1 }, hi: [22, 28] }) + legend({ e: 1, p: 1 }) + dot(Z.est, C.est) + dot(Z.pro, C.pro) + arrow(530, 300, 530, 470, ORANGE, 5, k);
});
// ══ 19 · so the male hormones, which every woman has a little of, end up on top ══
function bars(e, p, a, k) {   // the share each hormone has in the skin's balance, as three bars
  var B = function (x, h, col, lab) { return Z.rough.rect(x - 44, 600 - h, 88, h, { fill: col, sw: 2, seed: 330 + x, fs: "hachure", gap: 5 }) + Z.rough.rect(x - 44, 600 - h, 88, h, { sw: 2.2, seed: 340 + x }) + T(lab, x, 640, 22, INK, 800); };
  return Z.rough.line(80, 600, 560, 600, { sw: 2.4, seed: 350 }) + B(170, 40 + 300 * e, C.est, "إستروجين") + B(320, 40 + 300 * p, C.pro, "بروجسترون") + B(470, 40 + 300 * a, C.andr, "ذكورية");
}
shot(19, still(320, 393, 1), function (u, d, t) { var k = at(u, 0, 1.2); return paper() + bars(lerp(.8, .15, k), lerp(.85, .1, k), .45, 1); });
shot([19, 1], still(320, 393, 1), function (u, d, t) { return paper() + bars(.15, .1, .45, 1) + chip("عند كل ست", 470, 200, ORANGE, at(u, .1, .3)); });
shot([19, 3], still(320, 393, 1), function (u, d, t) { var p = .5 + .5 * Math.sin(t * 4); return paper() + bars(.15, .1, .45, 1) + '<rect x="420" y="' + f(250 - 6 * p) + '" width="100" height="' + f(330) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 7" rx="8"/>' + T("الأعلى", 470, 220, 30, ORANGE, 800); });
// ══ 20 · more oil, the pore clogs, pimples come out, mostly on the chin and jaw ══
shot(20, still(WHOLE[0], WHOLE[1], WHOLE[2]), function (u, d, t) { return paper() + sk({ gland: 1.35, oil: .3 + .7 * at(u, 0, d + .3) }) + chip("ذكورية", 160, 180, C.andr, at(u, .1, .3)); });
shot([20, 1], fly(WHOLE, PORE, 1.8), function (u, d, t) { return paper() + sk({ gland: 1.35, oil: 1, plug: at(u, .6, 1) }) + label(320, 345, 430, 240, "انسداد", INK, at(u, 1.4, .4), 14); });
shot([20, 2], fly(PORE, [320, 380, 1.4], 1.8), function (u, d, t) { return paper() + sk({ gland: 1.35, oil: .8, plug: 1, inflame: at(u, .2, 1.4) }) + label(380, 300, 470, 200, "حباية", C.red, at(u, 1.2, .4), 16); });
shot([20, 3], still(CHIN[0], CHIN[1] - 40, 1.3), function (u, d, t) { return paper() + face({ spots: at(u, 0, 1.2), zones: at(u, .8, .5), face: { mouth: "frown", brows: "worried" } }); });
// ══ 21 · benzoyl peroxide on the spot only, or a pimple patch ══
shot(21, still(CHIN[0], CHIN[1] - 40, 1.3), function (u, d, t) { return paper() + face({ spots: 1, face: { mouth: "neutral", brows: "worried" } }); });
shot([21, 1], still(CHIN[0], CHIN[1] - 40, 1.3), function (u, d, t) {
  var k = at(u, 0, .8); return paper() + face({ spots: 1, face: { mouth: "neutral" } }) + Z.tube(lerp(560, 360, k), lerp(560, 500, k), .9, "#c9d8e0", "BP", lerp(0, -140, k)) + chip("بنزويل بيروكسايد", 320, 640, BLUE, at(u, .2, .3), 18);
});
shot([21, 2], still(CHIN[0], CHIN[1] - 40, 1.3), function (u, d, t) { return paper() + face({ spots: 1, face: { mouth: "neutral" } }) + Z.tube(360, 500, .9, "#c9d8e0", "BP", -140) + '<circle cx="320" cy="460" r="24" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' + chip("على الحباية بس", 320, 640, ORANGE, at(u, .1, .3), 18); });
shot([21, 3], still(CHIN[0], CHIN[1] - 40, 1.3), function (u, d, t) { return paper() + face({ spots: 1, patches: at(u, .1, 1), face: { mouth: "smile" } }) + chip("لزقة حبوب", 320, 640, BLUE, at(u, .3, .3), 18); });
// ══ 22 · many women think the fix is to change the whole routine every week. No. ══
function pile(t, k) {   // bottles keep swapping in and out (the routine changing every week)
  var s = "", sw = Math.floor(t * 1.5);
  for (var i = 0; i < 6; i++) { var x = 110 + i * 84, kind = (i + sw) % 4, col = ["#b8546c", "#d19a3c", "#4f8a7a", "#7a5a8c"][(i + sw * 3) % 4], y = 600 - (i % 2) * 20;
    s += G("", kind === 0 ? Z.pumpBottle(x, y, .8, col) : kind === 1 ? Z.dropper(x, y, 1, col) : kind === 2 ? Z.tube(x, y, .8, col) : Z.jar(x, y, .6, col), pop(clamp(k * 6 - i))); }
  return s;
}
shot(22, still(320, 393, 1), function (u, d, t) { return paper() + Z.portrait(320, 200, { s: 3.6, face: { mouth: "smile" } }).svg + pile(t, at(u, 0, 1)); });
shot([22, 1], still(320, 393, 1), function (u, d, t) { return paper() + pile(t, 1) + Z.wheel(320, 250, 120, Math.floor(t * 1.5) % 4, { labels: false }); });
shot([22, 3], still(320, 393, 1), function (u, d, t) { return paper() + G("", pile(t, 1) + Z.wheel(320, 250, 120, 2, {}), .5) + cross(320, 420, 2.2, at(u, 0, .5)) + T("لأ", 320, 740, 60, ORANGE, 800); });
// ══ 23 · keep the basics the same every day: cleanser, moisturiser, sunscreen… and add one thing by the week ══
function basics(k) { return G("", Z.pumpBottle(150, 560, 1.3, BLUE, "غسول"), pop(k[0])) + G("", Z.jar(320, 560, 1.2, "#e8d9b8", "مرطب"), pop(k[1])) + G("", Z.tube(490, 560, 1.3, ORANGE, "SPF"), pop(k[2])); }
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + basics([at(u, .1, .4), at(u, .1, .4), at(u, .1, .4)]) + T("كل يوم", 320, 140, 40, OLIVE, 800); });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return paper() + basics([1, 1, 0]) + check(150, 650, .7, at(u, 0, .4), OLIVE) + check(320, 650, .7, at(u, .4, .4), OLIVE) + T("كل يوم", 320, 140, 40, OLIVE, 800); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + basics([1, 1, at(u, 0, .4)]) + check(150, 650, .7, 1, OLIVE) + check(320, 650, .7, 1, OLIVE) + check(490, 650, .7, at(u, .3, .4), OLIVE) + T("كل يوم", 320, 140, 40, OLIVE, 800); });
shot([23, 3], still(320, 393, 1), function (u, d, t) {
  var w = Math.floor(t * .9) % 4; return paper() + G("", basics([1, 1, 1]), .55) + Z.wheel(320, 250, 110, w, {}) + chip("+1", 470, 160, ORANGE, at(u, .1, .3), 30);
});
// ══ 24 · if it comes back hard every month without fail, go to a dermatologist (a woman doctor): there are hormonal options ══
shot(24, still(320, 393, 1), function (u, d, t) {
  var s = ""; for (var m = 0; m < 3; m++) s += G("", Z.rough.rect(90 + m * 160, 150, 120, 110, { fill: "#fbf8f1", sw: 2, seed: 360 + m }) + Z.rough.rect(90 + m * 160, 150, 120, 28, { fill: ORANGE, sw: 2, seed: 370 + m }) +
    T(["شهر 1", "شهر 2", "شهر 3"][m], 150 + m * 160, 230, 22, INK, 800) + '<circle cx="' + (176 + m * 160) + '" cy="236" r="9" fill="' + C.red + '"/>', pop(at(u, m * .3, .3)));
  return paper() + s + Z.portrait(320, 520, { s: 4.4, spots: 1, face: { mouth: "frown", brows: "worried" } }).svg;
});
shot([24, 2], still(320, 393, 1), function (u, d, t) {
  var br = .5 + .5 * Math.sin(t * 1.5), wave = Math.sin(t * 3) * .2;
  var doc = PERSON.front({ x: 320, y: 500, s: 2.5, outfit: { base: "doctor", tie: false, hair: "long", fem: true }, legs: "stand", breath: br, face: { mouth: "smile", eyes: Math.sin(t * 2.3) > .98 ? .05 : 1 },
    }).svg;
  return paper() + G("", doc, at(u, 0, .4)) + chip("دكتورة جلدية", 320, 745, OLIVE, at(u, .2, .3));
});
shot([24, 3], still(320, 393, 1), function (u, d, t) {
  var br = .5 + .5 * Math.sin(t * 1.5);
  var doc = PERSON.front({ x: 200, y: 500, s: 2.5, outfit: { base: "doctor", tie: false, hair: "long", fem: true }, legs: "stand", breath: br, face: { mouth: "smile", eyes: Math.sin(t * 2.3) > .98 ? .05 : 1 },
    arms: [null, { to: [335, 385], bend: 1, hand: "point" }] }).svg;
  return paper() + doc + chip("دكتورة جلدية", 200, 745, OLIVE, 1) + G("", Z.graph(380, 420, 200, 140, { show: { e: 1, p: 1 } }), at(u, .1, .4)) + chip("حلول هرمونية", 480, 480, BLUE, at(u, .4, .3), 17);
});
// ══ 25 · bottom line: dry week, glowing week, oily week, pimple week ══
shot(25, still(320, 393, 1), function (u, d, t) { return paper() + Z.wheel(320, 400, 210, -1, { labels: true }) + T("من الآخر", 320, 120, 34, ORANGE, 800); });
[1, 2, 3, 4].forEach(function (c, i) {
  shot([25, c], still(320, 393, 1), function (u, d, t) { return paper() + Z.wheel(320, 400, 210, i, { labels: true, k: [0, 1, 2, 3].map(function (j) { return j === i ? at(u, 0, .4) : 0; }), day: DAY[i] }) + T("من الآخر", 320, 120, 34, ORANGE, 800); });
});
// ══ 26 · the oddest: the same progesterone raises body temperature up to half a degree after ovulation ══
shot(26, still(320, 393, 1), function (u, d, t) { return paper() + graph({ show: { p: 1 }, hi: [15, 28] }) + legend({ p: 1 }); });
shot([26, 1], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, d + .6); return paper() + G("", graph({ show: { p: 1 } }), .3) + Z.thermo(320, 620, 1.9, .45 + .2 * k + .01 * Math.sin(t * 4)); });
shot([26, 2], still(320, 393, 1), function (u, d, t) { return paper() + G("", graph({ show: { p: 1 } }), .3) + Z.thermo(320, 620, 1.9, .65 + .01 * Math.sin(t * 4)) + bigNum("+0.5", "درجة", 490, 330, at(u, 0, .4), ORANGE, 58); });
shot([26, 3], still(320, 393, 1), function (u, d, t) { return paper() + G("", graph({ show: { p: 1 } }), .3) + Z.thermo(320, 620, 1.9, .65 + .01 * Math.sin(t * 4)) + bigNum("+0.5", "درجة", 490, 330, 1, ORANGE, 58) + egg(170, 300, at(u, 0, .4)) + T("بعد التبويض", 170, 370, 22, INK, 800); });

// ── the corner wheel: which week we are in, held over the week sections (not when the wheel is the main drawing) ──
[[6, 9], [10, 12], [13, 15], [18, 24]].forEach(function (r) { hud(r[0], r[1], function (u, t) { var w = weekAt(t); return '<g transform="translate(560 84)">' + Z.wheel(0, 0, 56, w, { day: DAY[w] }) + '</g>'; }); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the mirror, her face glowing. line 1: two weeks later, pimples on the chin and jaw. line 2: not chance, not the new cream
  var s = "", k1 = li >= 1 ? ease((t - LN[1].start) / .5) : 0;
  if (li === 0) s += Z.mirror(304, 330, 400, 560) + Z.mirrorClip(304, 330, 400, 560, Z.portrait(304, 300, { s: 6, glow: ease(t / 1.2), face: { mouth: "smile" } }).svg);
  else s += Z.mirror(304, 330, 400, 560) + Z.mirrorClip(304, 330, 400, 560, Z.portrait(304, 300, { s: 6, spots: li >= 1 ? clamp((t - LN[1].start - 1.2) / 1.6) : 0, zones: clamp((t - LN[1].start - 2.4) / .5) * (li === 1 ? 1 : 0), face: { mouth: "frown", brows: "worried" } }).svg) +
    G("", Z.rough.rect(450, 40, 130, 110, { fill: "#fbf8f1", sw: 2, seed: 390 }) + Z.rough.rect(450, 40, 130, 30, { fill: ORANGE, sw: 2, seed: 391 }) + T("أسبوعين", 515, 122, 24, INK, 800), k1 * (li === 1 ? 1 : .0));
  if (li >= 2) { var k2 = ease((t - LN[2].start) / .3); s += G("", Z.jar(510, 640, 1, "#e8d9b8", "جديد") + cross(510, 590, .9, ease((t - LN[2].start - .8) / .4)), k2) + T("؟", 90, 160, 110, ORANGE, 800); }
  return s;
};
SCENE.bumper = function (u, t) { return '<g transform="translate(90 100)">' + Z.wheel(0, 0, 66, Math.floor(t * 2) % 4, { day: (t * 14) % 28 + 1 }) + '</g>'; };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(150 140)">' + Z.wheel(0, 0, 118, null, { labels: true }) + '</g>' + G("translate(300 0) scale(.55)", Z.graph(20, 440, 500, 340, { show: { e: 1, p: 1 } }), ease(u / .5));
};
