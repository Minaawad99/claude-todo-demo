window.CHUNKS = [[0.0, 0.2927, 0.561], [0.0, 0.1951, 0.4878, 0.7439], [0.0, 0.4423], [0.0, 0.4194], [0.0, 0.2414, 0.4483, 0.6897], [0.0, 0.129, 0.371, 0.6129], [0.0], [0.0, 0.1746, 0.5238, 0.8095], [0.0, 0.2069, 0.4138, 0.5402, 0.7586], [0.0, 0.3125, 0.6, 0.7125], [0.0, 0.1837, 0.551], [0.0, 0.1918, 0.3562, 0.5753, 0.8904], [0.0, 0.3208, 0.6226], [0.0, 0.3676, 0.6176, 0.75], [0.0, 0.191, 0.382, 0.6404, 0.8876], [0.0], [0.0, 0.3898, 0.7627], [0.0, 0.1972, 0.5775, 0.7887], [0.0], [0.0, 0.2923, 0.5538, 0.8308], [0.0, 0.3148, 0.6296], [0.0, 0.3194, 0.5139, 0.8194], [0.0, 0.3194, 0.5833, 0.7778], [0.0, 0.1961, 0.6863], [0.0, 0.3158], [0.0, 0.3043, 0.5942, 0.7826], [0.0, 0.4], [0.0, 0.3043, 0.5652], [0.0, 0.3226, 0.4839, 0.6613], [0.0, 0.2807, 0.614, 0.9474], [0.0, 0.2623, 0.4262, 0.7377], [0.0, 0.1912, 0.5441, 0.8676], [0.0, 0.2055, 0.411, 0.6301, 0.8219], [0.0, 0.5, 0.84], [0.0, 0.325, 0.725], [0.0, 0.3585, 0.6792], [0.0, 0.4688], [0.0, 0.6304]];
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

var GUY = "casual";
// ── shared pieces copied from the English cut (videos/la-quake/sketch/shots.js): people, the clock, the tower cab, the radar ──
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.85) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .38, sz, "#fbf8f1", 800)); }
function chunkT(line, c) { var l = LN[line], ch = window.CHUNKS[line]; return l.start + (l.end - l.start) * (ch[c] || 0); }
function blink(t, k) { return Math.sin(t * 2.3 + (k || 0)) > .97 ? .08 : 1; }
function guy(x, y, s, t, face, arms, extra) {
  return PERSON.front(Object.assign({ x: x, y: y, s: s, legs: "stand", breath: .5 + .5 * Math.sin(t * 2), outfit: GUY, head: { tilt: 3 * Math.sin(t * 1.1) },
    face: Object.assign({ eyes: blink(t) }, face || {}), arms: arms || [{ rel: [-10, 70], hand: "relaxed" }, { rel: [10, 70], hand: "relaxed" }] }, extra || {})).svg;
}
function controller(x, y, s, t, face, arms) {
  var p = PERSON.front({ x: x, y: y, s: s, legs: "sit", breath: .5 + .5 * Math.sin(t * 2.2), outfit: { base: "office", colors: { shirt: "#e8eef3", tie: "#4a6f8a" } },
    head: { tilt: 2 * Math.sin(t), turn: .15 }, face: Object.assign({ eyes: blink(t, 1) }, face || {}), arms: arms || [{ rel: [-30, 60], hand: "relaxed" }, { rel: [40, 50], hand: "relaxed" }] });
  return p.svg + LQ.headset(p.joints.head, s);
}
function clock(x, y, r, t, hh, mm, k) {
  var a1 = (hh % 12 + mm / 60) / 12 * Math.PI * 2, a2 = mm / 60 * Math.PI * 2, s = '<circle r="' + r + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>';
  for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; s += '<path d="M' + f(Math.sin(a) * r * .82) + ' ' + f(-Math.cos(a) * r * .82) + ' L' + f(Math.sin(a) * r * .94) + ' ' + f(-Math.cos(a) * r * .94) + '" stroke="' + INK + '" stroke-width="2.4"/>'; }
  s += '<path d="M0 0 L' + f(Math.sin(a1) * r * .5) + ' ' + f(-Math.cos(a1) * r * .5) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><path d="M0 0 L' + f(Math.sin(a2) * r * .78) + ' ' + f(-Math.cos(a2) * r * .78) + '" stroke="' + ORANGE + '" stroke-width="3.5" stroke-linecap="round"/><circle r="4" fill="' + INK + '"/>';
  var sec = (t * 6) % (Math.PI * 2); s += '<path d="M0 0 L' + f(Math.sin(sec) * r * .85) + ' ' + f(-Math.cos(sec) * r * .85) + '" stroke="' + ORANGE + '" stroke-width="1.3"/>';
  return iconBox(x, y, r * 2 + 30, s, k);
}
function glow(x, y, k, t) { var s = ""; for (var i = 3; i >= 1; i--) s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(i * 22 * k * (1 + .06 * Math.sin(t * 3 + i))) + '" fill="' + ORANGE + '" opacity="' + f(.16 * k) + '"/>'; return s; }
function cab(t, k, guess, face) {
  var s = paper() + '<rect x="-60" y="60" width="760" height="420" fill="#cfdde2" stroke="' + INK + '" stroke-width="2.4"/>';
  s += '<path d="M-60 400 H700 V480 H-60 Z" fill="#a7ad6c"/><path d="M-60 400 H700 V418 H-60 Z" fill="#8a8a84"/>' + LQ.plane(lerp(560, 160, clamp(t * .08 % 1)), lerp(330, 170, clamp(t * .08 % 1)), .55, 12, {});
  for (var m = 0; m <= 5; m++) s += '<path d="M' + (-60 + m * 152) + ' 60 L' + (-40 + m * 148) + ' 480" stroke="' + INK + '" stroke-width="6"/>';
  s += controller(330, 578, 1.05, t, face || (guess ? { mouth: "open", brows: "raised", eyes: 1.2 } : { mouth: "neutral" }), guess ? [{ rel: [-40, 80], hand: "relaxed" }, { rel: [62, -58], hand: "point", straight: true }] : [{ rel: [-40, 80], hand: "relaxed" }, { rel: [40, 80], hand: "relaxed" }]);
  s += '<path d="M-80 560 H720 V800 H-80 Z" fill="#b9a06d" stroke="' + INK + '" stroke-width="2.4"/><path d="M-80 560 H720 V580 H-80 Z" fill="#a48c62" stroke="' + INK + '" stroke-width="2"/>';   // the console, in front of him
  s += '<rect x="40" y="600" width="140" height="64" fill="#3a3d42" stroke="' + INK + '" stroke-width="2"/>' + LQ.seismo(46, 632, 128, 16 * k, t, "#7cf29a");
  s += '<rect x="440" y="600" width="150" height="64" fill="#3a3d42" stroke="' + INK + '" stroke-width="2"/>';
  for (var b = 0; b < 5; b++) s += '<circle cx="' + (462 + b * 26) + '" cy="632" r="6" fill="' + (Math.sin(t * 5 + b) > .3 ? "#e9b949" : "#6d6a64") + '"/>';
  return s;
}
function scope(t, dark) {   // a radar scope: rings, a turning sweep, blips; dark 0..1 = the picture dies
  var a = t * 2.4, s = '<circle r="70" fill="#1f3a2c" stroke="' + INK + '" stroke-width="3"/>';
  for (var r = 20; r <= 60; r += 20) s += '<circle r="' + r + '" fill="none" stroke="#5fae7a" stroke-width="1" opacity=".5"/>';
  s += '<path d="M0 0 L' + f(Math.cos(a) * 66) + ' ' + f(Math.sin(a) * 66) + ' A66 66 0 0 0 ' + f(Math.cos(a - .6) * 66) + ' ' + f(Math.sin(a - .6) * 66) + ' Z" fill="#7cf29a" opacity=".35"/>';
  [[20, -30], [-35, 10], [40, 25], [-10, 45]].forEach(function (b, i) { s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="3.5" fill="#b8ffcb" opacity="' + f(.4 + .6 * Math.abs(Math.sin(t * 2 + i))) + '"/>'; });
  s += '<circle r="70" fill="#111" opacity="' + f(clamp(dark) * (.85 + .1 * Math.sin(t * 30))) + '"/>';
  if (dark > .5) s += T("مفيش رادار", 0, 6, 15, ORANGE, 800);
  return s;
}
// ── «زلزال لوس أنجلوس» (Egyptian cut) — shots. Drawings in draw-eg.js (EG.*) and the English cut's draw.js (LQ.*).
// The «طب إزاي؟» camera: the frame holds dead still, then flies (~1.8 s) onto the part being talked about. No shake, ever.
function recBar(t, k, txt) {   // RTL: the red dot and the words on the right, the level meter on the left
  var s = '<rect x="20" y="20" width="600" height="64" rx="6" fill="#1b1d22" stroke="' + INK + '" stroke-width="2"/><circle cx="590" cy="52" r="10" fill="' + (Math.sin(t * 6) > 0 ? "#e0453a" : "#7a2a24") + '"/>';
  s += T("تسجيل حقيقي من برج المراقبة", 568, 48, 19, "#fbf8f1", 800, "start") + T(txt, 568, 72, 14, "#c6c6c0", 600, "start");
  for (var i = 0; i < 14; i++) { var h = 6 + 22 * Math.abs(Math.sin(t * 9 + i * 1.7) * Math.sin(t * 3.1 + i)); s += '<rect x="' + (40 + i * 10) + '" y="' + f(52 - h / 2) + '" width="6" height="' + f(h) + '" fill="' + ORANGE + '"/>'; }
  return G("", s, k);
}
function footWin(t, k, top, sub) { return G("", '<rect x="14" y="208" width="612" height="350" fill="#1b1d22" stroke="' + INK + '" stroke-width="3"/>' + T(top, 320, 190, 20, ORANGE, 800) + T(sub, 320, 592, 15, MUTE, 700), k); }
function corner(cam, px, py) { return [cam[0] + (px - 320) / cam[2], cam[1] + (py - 393) / cam[2], 1 / cam[2]]; }
function onScreen(cam, px, py, inner) { var c = corner(cam, px, py); return G("translate(" + f(c[0]) + " " + f(c[1]) + ") scale(" + f(c[2]) + ")", inner); }

// views
var MAP = [320, 393, 1], EPI = [LQ.EPI[0] + 40, LQ.EPI[1] - 10, 1.9];
var SEC = [320, 470, 1], FOC = [EG.FOCUS[0] - 10, EG.FOCUS[1] - 90, 1.6], WIDE = [320, 470, .82];
var SS = [380, 470, .95], GLB = [320, 400, 1];
function laMap(t, o) {   // the coast map with Arabic names
  var s = paper() + LQ.map(Object.assign({ t: t, names: false }, o || {})), M = LQ.M;
  s += T("سانتا مونيكا", M(34.02, -118.49)[0] - 8, M(34.02, -118.49)[1] + 6, 17, INK, 700, "start");
  s += T("المطار", LQ.LAX[0] + 40, LQ.LAX[1] + 6, 17, INK, 800, "end");
  s += T("مانهاتن بيتش", LQ.MB[0] + 14, LQ.MB[1] + 6, 17, OLIVE, 800, "end");
  s += T("بالوس فيرديس", M(33.765, -118.37)[0], M(33.765, -118.37)[1] + 5, 14, INK, 700);
  s += T("المحيط الهادي", M(33.74, -118.52)[0], M(33.74, -118.52)[1], 17, BLUE, 700);
  return s;
}
function epi(t, k, rings) { var e = LQ.EPI; return (rings ? LQ.rings(e[0], e[1], t, rings, 4) : "") + G('translate(' + f(e[0]) + ' ' + f(e[1]) + ') scale(' + f(pop(k)) + ')', LQ.star(0, 0, 18)); }
// the plate map: west of North America, with the boundary types drawn the geologist's way
var PM = { r: 1100, lon: -121, lat: 36 }, PG = GEO.globe(320, 400, PM.r, PM.lon, PM.lat).project;
function pp(lat, lon) { return PG([lon, lat]); }
var SAFP = [[31.0, -114.9], [32.4, -115.5], [33.35, -115.75], [34.3, -117.45], [34.8, -118.85], [35.9, -120.4], [37.7, -122.55], [38.95, -123.7], [40.3, -124.4]].map(function (q) { return pp(q[0], q[1]); });
var CASC = [[40.3, -124.6], [42.5, -125.0], [44.8, -125.2], [47.0, -125.6], [49.0, -126.6]].map(function (q) { return pp(q[0], q[1]); });
var GULF = [[23.0, -108.6], [25.5, -110.2], [27.5, -111.8], [29.5, -113.2], [31.0, -114.9]].map(function (q) { return pp(q[0], q[1]); });
function plateMap(t, o) {
  o = o || {}; var s = paper() + globe(320, 400, PM.r, PM.lon, PM.lat), k = o.draw == null ? 1 : o.draw;
  if (k > 0) {
    var n = Math.max(2, Math.round(SAFP.length * clamp(k)));
    s += '<path d="' + "M" + SAFP.slice(0, n).map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + '" stroke="' + INK + '" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="' + "M" + SAFP.slice(0, n).map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + '" stroke="' + (o.safHot ? ORANGE : "#e8b48a") + '" stroke-width="4" fill="none" stroke-linejoin="round"/>';
    s += G("", EG.teeth(CASC, -1) + '<path d="' + "M" + GULF.map(function (p) { return f(p[0] + 5) + " " + f(p[1]); }).join(" L") + '" stroke="' + INK + '" stroke-width="3" fill="none"/><path d="' + "M" + GULF.map(function (p) { return f(p[0] - 5) + " " + f(p[1]); }).join(" L") + '" stroke="' + INK + '" stroke-width="3" fill="none"/>', clamp(k * 2 - 1));
  }
  var la = pp(34.05, -118.25); s += C(la[0], la[1], 8, INK, 2) + C(la[0], la[1], 3, "#fff", 0);
  if (o.tags) { var a = pp(31.0, -127.5), b = pp(40.0, -113.5); s += tag("لوح المحيط الهادي", a[0], a[1], o.tags, 24, BLUE) + tag("لوح أمريكا الشمالية", b[0], b[1], clamp(o.tags * 2 - .6), 24, OLIVE); }
  if (o.arrows) { var w = ((t * .5) % 1) * 20 - 10; [[33.0, -122.5], [36.0, -125.0], [30.5, -119.5]].forEach(function (q) { var p = pp(q[0], q[1]); s += arrow(p[0] + 30 - w * .5, p[1] + 40 - w, p[0] - 30 - w * .5, p[1] - 40 - w, BLUE, 7, o.arrows); }); var p2 = pp(37.5, -116.5); s += arrow(p2[0] - 20 + w * .3, p2[1] - 30 + w * .5, p2[0] + 20 + w * .3, p2[1] + 30 + w * .5, OLIVE, 7, o.arrows); }
  if (o.half) { [3, 5, 7].forEach(function (i) { var a = SAFP[i], b = SAFP[i + 1]; s += EG.halfArrows([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], Math.atan2(b[1] - a[1], b[0] - a[0]), t); }); }
  return s;
}

// 4 · زلزال قوته خمسة، قدام شط مانهاتن بيتش، الساعة تسعة ونص الصبح
shot(4, still(MAP[0], MAP[1], MAP[2]), function (u, d, t) { return laMap(t) + epi(t, at(u, .1, .4), 150 * at(u, .3, .6)) + numBox("5.0", 150, 300, at(u, .5, .3), 34, true); });
shot([4, 2], still(MAP[0], MAP[1], MAP[2]), function (u, d, t) { return laMap(t) + epi(t, 1, 150) + numBox("5.0", 150, 300, 1, 34, true) + clock(540, 110, 52, t, 9, 30, at(u, .1, .3)) + chip("السبت 28 نوفمبر", 540, 210, INK, at(u, .4, .3), 17); });
// 5 · على عمق حوالي اتناشر كيلو — the cross-section, the focus, the depth; the biggest in 12 years
shot(5, fly(MAP, SEC, 1.6), function (u, d, t) { return u < .9 ? laMap(t) + epi(t, 1, 150) : paper() + appear(at(u, .9, .6), EG.section(t)) + EG.focus(t, at(u, 1.2, .4), 0); });
shot([5, 1], still(SEC[0], SEC[1], SEC[2]), function (u, d, t) { var F = EG.FOCUS; return paper() + EG.section(t) + EG.focus(t, 1, 0) + LQ.rings(F[0], F[1], t, 60, 3) + measure(90, 312, 90, F[1], at(u, 0, .7), "") + G("", T("12 كم", 110, (312 + F[1]) / 2 + 10, 30, ORANGE, 800, "end"), at(u, .6, .3)); });
shot([5, 3], still(SEC[0], SEC[1], SEC[2]), function (u, d, t) { var F = EG.FOCUS; return paper() + EG.section(t) + EG.focus(t, 1, 0) + LQ.rings(F[0], F[1], t, 60, 3) + measure(90, 312, 90, F[1], 1, "") + T("12 كم", 110, (312 + F[1]) / 2 + 10, 30, ORANGE, 800, "end") + chip("الأقوى من 12 سنة", 320, 130, ORANGE, at(u, .1, .3), 22); });
// 6 · طب ليه لوس أنجلوس بالذات؟
shot(6, still(320, 393, 1), function (u, d, t) { return paper() + G("", LQ.map({ t: t, names: false }), .22) + guy(320, 560, .95, t, { brows: "raised", mouth: "o", look: [-.4, -.5] }, [{ rel: [-58, 42], hand: "open", palm: true }, { rel: [58, 42], hand: "open", palm: true }]) + G("", T("؟", 140, 260, 150, ORANGE, 800), at(u, .2, .3)); });
// 7 · قشرة الأرض مكسّرة لألواح… فوق صخر سخن بيتحرك — the Earth cut open
shot(7, still(GLB[0], GLB[1], GLB[2]), function (u, d, t) { return paper() + EG.earthCut(230, 400, 200, t, { labels: at(u, .4, 1.6) }); });
shot([7, 2], fly(GLB, [340, 420, 1.25], 1.8), function (u, d, t) { return paper() + EG.earthCut(230, 400, 200, t, { labels: 1 }); });
// 8 · كاليفورنيا على الحدود بين لوحين
shot(8, still(GLB[0], GLB[1], GLB[2]), function (u, d, t) { return plateMap(t, { draw: at(u, .1, 1.8) }); });
shot([8, 2], still(GLB[0], GLB[1], GLB[2]), function (u, d, t) { return plateMap(t, { tags: at(u, 0, .6) }); });
// 9 · بيحكّوا جنب بعض، خمسة سنتي في السنة، زي إيديك وإنت بتدفّيهم
shot(9, still(GLB[0], GLB[1], GLB[2]), function (u, d, t) { return plateMap(t, { tags: 1, half: true, arrows: at(u, .2, .5) }); });
shot([9, 1], still(GLB[0], GLB[1], GLB[2]), function (u, d, t) { return plateMap(t, { tags: 1, half: true, arrows: 1 }) + numBox("5 سم / سنة", 470, 690, at(u, .1, .3), 28, true); });
shot([9, 2], still(GLB[0], GLB[1], GLB[2]), function (u, d, t) { return plateMap(t, { tags: 1, half: true, arrows: 1 }) + numBox("5 سم / سنة", 470, 690, 1, 28, true) + iconBox(120, 120, 190, EG.hands(t), at(u, .1, .3)); });
// 10 · والشق ده اسمه سان أندرياس، طوله حوالي ألف ومتين كيلو
shot(10, still(GLB[0], GLB[1], GLB[2]), function (u, d, t) { var p = SAFP[5]; return plateMap(t, { tags: 1, safHot: true }) + label(p[0], p[1], p[0] + 130, p[1] - 30, "سان أندرياس", ORANGE, at(u, .2, .5), 24); });
shot([10, 2], still(GLB[0], GLB[1], GLB[2]), function (u, d, t) { var p = SAFP[5], a = SAFP[0], b = SAFP[8]; return plateMap(t, { tags: 1, safHot: true }) + label(p[0], p[1], p[0] + 130, p[1] - 30, "سان أندرياس", ORANGE, 1, 24) + measure(a[0] + 60, a[1] + 40, b[0] + 60, b[1] + 40, at(u, 0, .8), "", 26) + G("", chip("≈ 1,200 كم", 470, 330, INK, 1, 24), at(u, .7, .3)); });
// 11 · من الطيارة: مجرى مية نصه اتزق عن نصه التاني 130 متر — the block of the fault (Carrizo Plain, Wallace Creek)
shot(11, still(SS[0], SS[1], SS[2]), function (u, d, t) { return paper() + appear(at(u, 0, .6), EG.strikeSlip(t, { slip: 0 })) + onScreen(SS, 120, 120, iconBox(0, 0, 170, G("scale(.75)", LQ.plane(0, 0, 1, 6, {})), at(u, .2, .3))) + label(EG.SA.f1[0], EG.SA.f1[1] + 10, EG.SA.f1[0] + 100, EG.SA.f1[1] - 40, "الشق", ORANGE, at(u, .5, .5), 22); });
shot([11, 2], still(SS[0], SS[1], SS[2]), function (u, d, t) { return paper() + EG.strikeSlip(t, { slip: at(u, 0, 2.2), arrows: true, hot: true }) + onScreen(SS, 120, 120, iconBox(0, 0, 170, G("scale(.75)", LQ.plane(0, 0, 1, 6, {})), 1)); });
shot([11, 4], fly(SS, [440, 380, 1.6], 1.8), function (u, d, t) { return paper() + EG.strikeSlip(t, { slip: 1, arrows: true, hot: true, measure: at(u, 1.4, .8) }); });
// 12 · طب والمشكلة فين؟ قرب لوس أنجلوس، الشق بيلف لفة كبيرة
var SC = [320, 400, 1];
shot(12, still(SC[0], SC[1], SC[2]), function (u, d, t) { return paper() + appear(at(u, 0, .6), EG.socal(320, 420, 4200, t, {}).svg) + G("", T("؟", 520, 170, 120, ORANGE, 800), at(u, .2, .3) * (1 - at(u, 1.6, .3))); });
shot([12, 2], still(SC[0], SC[1], SC[2]), function (u, d, t) { var g = EG.socal(320, 420, 4200, t, { bend: true }); var b = g.P([34.75, -118.75]); return paper() + g.svg + G("", T("اللفة الكبيرة", b[0], b[1] - 88, 22, ORANGE, 800), at(u, .2, .3)); });
// 13 · اللوحين بيزنقوا… والمدينة بتتعصر، زي سجادة بتزقها في الحيطة
shot(13, still(SC[0], SC[1], SC[2]), function (u, d, t) { var g = EG.socal(320, 420, 4200, t, { bend: true, squeeze: at(u, .2, .6) }); return paper() + g.svg; });
shot([13, 2], still(SC[0], SC[1], SC[2]), function (u, d, t) { var g = EG.socal(320, 420, 4200, t, { bend: true, squeeze: 1 }), la = g.P([34.05, -118.25]); return paper() + g.svg + label(la[0], la[1], la[0] - 90, la[1] + 60, "لوس أنجلوس", INK, 1, 20) + iconBox(510, 130, 220, G("scale(1.25)", LQ.rug(at(u, .3, d), t)), at(u, 0, .3)); });
// 14 · شقوق صغيرة… والمتهم الأول: شق بالوس فيرديس، قدام الشط
shot(14, fly([SC[0], SC[1], 1.3], MAP, 1.8), function (u, d, t) { return laMap(t, { faults: at(u, 1.3, .8) }); });
shot([14, 2], still(MAP[0], MAP[1], MAP[2]), function (u, d, t) { var p = LQ.M(33.82, -118.385); return laMap(t, { faults: 1, pvHot: true }) + tag("المتهم الأول", 470, 690, at(u, .1, .3), 24, ORANGE) + label(p[0], p[1], 520, 610, "شق بالوس فيرديس", ORANGE, at(u, .4, .5), 18) + epi(t, at(u, .8, .3), 0); });
// 15 · طب إيه اللي حصل بالظبط؟
shot(15, still(SEC[0], SEC[1], SEC[2]), function (u, d, t) { return paper() + appear(at(u, 0, .6), EG.section(t, { labels: at(u, .4, .6) })) + G("", T("؟", 560, 150, 110, ORANGE, 800), at(u, .3, .3)); });
// 16 · الصخر ماسك في بعض سنين، والضغط بيتجمع
function push2(t, k) { var w = 4 * Math.sin(t * 4); return arrow(-10 - w, 520, 90, 520, ORANGE, 8, k) + arrow(650 + w, 470, 550, 470, ORANGE, 8, k); }
function glow(x, y, k, t) { var s = ""; for (var i = 3; i >= 1; i--) s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(i * 24 * k * (1 + .06 * Math.sin(t * 3 + i))) + '" fill="' + ORANGE + '" opacity="' + f(.16 * k) + '"/>'; return s; }
shot(16, still(SEC[0], SEC[1], SEC[2]), function (u, d, t) { var F = EG.FOCUS, b = at(u, .3, d + 1.6) * .6; return paper() + EG.section(t, { bend: b, labels: 1 }) + push2(t, at(u, 0, .4)) + glow(F[0], F[1], b, t) + label(F[0], F[1], F[0] + 120, F[1] + 120, "ماسكين في بعض", INK, at(u, .4, .5), 18); });
shot([16, 2], fly(SEC, FOC, 1.8), function (u, d, t) { var F = EG.FOCUS, b = .6 + .4 * at(u, 0, d); return paper() + EG.section(t, { bend: b, labels: 1 }) + push2(t, 1) + glow(F[0], F[1], b, t) + G("", T("ضغط", F[0] + 70, F[1] - 50, 24, ORANGE, 800), at(u, 1.2, .3)); });
// 17–18 · the mid-video bio line (the user's rule): the cliffhanger frame holds — the pressure keeps glowing at the
// focus — and a yellow pill «اللينك في البايو ↑» pops near the top; «نرجع للصخر…» takes it away and the snap follows.
function bioPill(k) { k = pop(k); if (k <= 0) return ""; return G("translate(320 92) scale(" + f(k) + ")", '<rect x="-150" y="-30" width="300" height="60" rx="30" fill="#f2c230" stroke="' + INK + '" stroke-width="2.4"/>' + T("اللينك في البايو ↑", 0, 11, 28, INK, 900)); }
function stressed(t) { var F = EG.FOCUS; return paper() + EG.section(t, { bend: 1, labels: 1 }) + push2(t, 1) + glow(F[0], F[1], 1, t); }
shot(17, still(FOC[0], FOC[1], FOC[2]), function (u, d, t) { return stressed(t) + onScreen(FOC, 0, 0, bioPill(at(u, .2, .3))); });
shot(18, still(FOC[0], FOC[1], FOC[2]), function (u, d, t) { return stressed(t) + onScreen(FOC, 0, 0, G("", bioPill(1), 1 - at(u, 0, .35))); });
// 19 · فجأة اتكسر، والكتلة اللي فوق طلعت على اللي تحت في ثانيتين
shot(19, still(FOC[0], FOC[1], FOC[2]), function (u, d, t) { var k = at(u, .05, .35), F = EG.FOCUS; return paper() + EG.section(t, { bend: 1 - k, slip: k, hot: true, labels: 1, shake: 1 - at(u, .4, 1.5) }) + LQ.rings(F[0], F[1], t, 120, 4, .9) + EG.focus(t, at(u, 0, .3), 0); });
shot([19, 2], fly(FOC, SEC, 1.8), function (u, d, t) { var F = EG.FOCUS; return paper() + EG.section(t, { slip: 1, hot: true, labels: 1, walls: at(u, 1, .3) > .5 }) + EG.focus(t, 1, 0) + arrow(F[0] + 40, F[1] + 50, F[0] - 4, F[1] - 60, ORANGE, 8, at(u, .3, .5)) + chip("في ثانيتين", 470, 130, INK, at(u, 1.2, .3), 22); });
// 20 · زي مسطرة بلاستيك بتثنيها… لحد ما تفلت
shot(20, still(SEC[0], SEC[1], SEC[2]), function (u, d, t) { var l = LN[20], k = clamp((t - l.start) / ((l.end - l.start) * .62)), sn = clamp((t - (l.start + (l.end - l.start) * .62)) / .8); return paper() + EG.section(t, { slip: 1, hot: true, walls: true }) + EG.focus(t, 1, 0) + iconBox(320, 150, 250, G("scale(1.35)", LQ.ruler(k, sn)), at(u, 0, .3)); });
// 21 · النقطة اللي اتكسرت اسمها البؤرة، واللي فوقها على السطح اسمها المركز
shot(21, fly(SEC, [EG.FOCUS[0] + 30, 430, 1.25], 1.8), function (u, d, t) { var F = EG.FOCUS; return paper() + EG.section(t, { slip: 1 }) + glow(F[0], F[1], 1, t) + EG.focus(t, 1, 0) + label(F[0], F[1], F[0] + 140, F[1] + 70, "البؤرة", ORANGE, at(u, .6, .5), 26); });
shot([21, 2], still(EG.FOCUS[0] + 30, 430, 1.25), function (u, d, t) { var F = EG.FOCUS, E = EG.EPIC; return paper() + EG.section(t, { slip: 1 }) + EG.focus(t, 1, at(u, 0, .8)) + label(F[0], F[1], F[0] + 140, F[1] + 70, "البؤرة", ORANGE, 1, 26) + label(E[0], E[1] - 22, E[0] + 120, E[1] - 110, "المركز", OLIVE, at(u, .7, .5), 26); });
// 22 · موجات: الأولى سريعة بتزق، والتانية أبطأ بتهز يمين وشمال
shot(22, fly([EG.FOCUS[0] + 30, 430, 1.25], WIDE, 1.8), function (u, d, t) { return paper() + EG.section(t, { slip: 1 }) + EG.focus(t, 1, 1) + EG.waves(t, at(u, .2, .6), 0); });
shot([22, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + EG.section(t, { slip: 1, shake: .3 }) + EG.focus(t, 1, 1) + EG.waves(t, 1, 0) + tag("الموجة الأولى: بتزق", 320, 150, at(u, 0, .3), 24, ORANGE) + iconBox(560, 150, 130, '<path d="M-48 0 H48" stroke="' + INK + '" stroke-width="2"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var x = -42 + i * 14 + 6 * Math.sin(t * 8 - i); return '<path d="M' + f(x) + ' -24 V24" stroke="' + ORANGE + '" stroke-width="3"/>'; }).join(""), at(u, .2, .3)); });
shot([22, 2], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + EG.section(t, { slip: 1, shake: .8 }) + EG.focus(t, 1, 1) + EG.waves(t, 1, at(u, 0, .6)) + tag("التانية: بتهز يمين وشمال", 320, 150, at(u, 0, .3), 24, BLUE) + iconBox(560, 150, 130, LQ.seismo(-50, 0, 100, 18, t, BLUE).replace(/stroke-width="2.4"/, 'stroke-width="3"'), at(u, .2, .3)); });
// 23 · في المطار السقف وقع والإزاز اتكسر، والبرج نفسه قال:
shot(23, still(320, 393, 1), function (u, d, t) { var l = LN[23]; return LQ.terminal(t, clamp((t - l.start - .3) / 2.4)); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return cab(t, 1, false, { mouth: "open", brows: "worried", eyes: 1.2 }) + iconBox(520, 200, 170, scope(t, at(u, .6, .6)), at(u, 0, .3)); });
// 24 · the real clip: «Now we're losing all of our ground radars up here.»
shot(24, still(320, 393, 1), function (u, d, t) { return cab(t, 1, false, { mouth: "open", brows: "worried", eyes: 1.2 }) + iconBox(520, 200, 170, scope(t, 1), 1) + recBar(t, at(u, 0, .3), "LAX GROUND · 9:36 الصبح"); });
// 25 · والطيارات ممنوع تنزل لحد ما يفتشوا الممر… عشان كده: ارجع
shot(25, still(320, 393, 1), function (u, d, t) { return paper() + LQ.runway(t, { truck: 80 + 60 * u, crack: true }) + G("", T("الممر مقفول", 320, 240, 30, ORANGE, 800), at(u, .2, .3)); });
shot([25, 1], still(320, 393, 1), function (u, d, t) { return paper() + LQ.runway(t, { truck: 160 + 60 * u, crack: true }) + inset(330, 400, 110, G("scale(2.8) translate(-332 -612)", LQ.runway(t, { crack: true })), at(u, .1, .3)) + label(330, 515, 190, 560, "شروخ؟", ORANGE, at(u, .5, .4), 22); });
shot([25, 3], still(320, 393, 1), function (u, d, t) { var k = clamp(u / 1.6), x = lerp(600, 120, k), y = k < .25 ? lerp(480, 540, k / .25) : lerp(540, 250, Math.pow((k - .25) / .75, 1.3)), r = k < .25 ? -3 : lerp(-3, 14, clamp((k - .25) / .2)); return paper() + LQ.runway(t, { truck: 300, crack: true }) + LQ.plane(x, y, .95, r, { gear: k < .4 }) + chip("ارجع!", 470, 130, ORANGE, at(u, .1, .3), 28); });
// 26 · طب خمسة دي قوية قد إيه؟ — a drum seismograph
shot(26, still(320, 400, 1), function (u, d, t) { return paper() + EG.seismograph(320, 420, t, .4 + .6 * at(u, .2, 1)) + G("", N("5", 320, 220, 110, ORANGE), at(u, .3, .3)) + label(380, 402, 520, 620, "جهاز رصد الزلازل", INK, at(u, .5, .5), 18); });
// 27 · كل درجة زيادة = حوالي 32 مرة طاقة — cubes: volume = energy
function cubes(u, n, big) {
  var s = "", base = 600, a5 = 22, xs = [60, 130, 260], sides = [a5, a5 * 3.17, a5 * 10.08], names = ["5", "6", "7"], cols = [["#e8a07e", "#c9703f", ORANGE], ["#efc29a", "#d99a62", "#d98a4a"], ["#f4dcc0", "#e2b88e", "#e8b48a"]];
  for (var i = 0; i < n; i++) { var a = sides[i]; s += appear(at(u, i * .5, .4), EG.cube(xs[i], base - a, a, cols[i][0], cols[i][1], cols[i][2]) + N(names[i], xs[i] + a / 2, base + 40, 30, INK)); }
  return s;
}
shot(27, still(320, 393, 1), function (u, d, t) { return paper() + cubes(u, 1) + T("طاقة الزلزال = حجم المكعب", 320, 160, 22, MUTE, 700); });
shot([27, 2], still(320, 393, 1), function (u, d, t) { return paper() + cubes(u + 1, 3) + T("طاقة الزلزال = حجم المكعب", 320, 160, 22, MUTE, 700) + G("", N("×32", 165, 470, 30, ORANGE) + N("×32", 370, 330, 34, ORANGE), at(u, .5, .3)); });
// 28 · نورثريدج 1994 (6.7) أقوى منه 350 مرة
shot(28, still(320, 393, 1), function (u, d, t) { var a5 = 22; return paper() + EG.cube(60, 600 - a5, a5, "#e8a07e", "#c9703f", ORANGE) + N("5.0", 71, 640, 22, ORANGE) + tag("نورثريدج 1994", 360, 150, at(u, .2, .3), 24, INK); });
shot([28, 2], still(320, 393, 1), function (u, d, t) { var a5 = 22, k = at(u, 0, 1.2), A = a5 + a5 * 6.05 * k; return paper() + EG.cube(60, 600 - a5, a5, "#e8a07e", "#c9703f", ORANGE) + N("5.0", 71, 640, 22, ORANGE) + tag("نورثريدج 1994", 360, 150, 1, 24, INK) + EG.cube(170, 600 - A, A, "#efc29a", "#d99a62", "#d98a4a") + G("", N("6.7", 170 + A / 2, 640, 28, INK), at(u, .8, .3)); });
shot([28, 3], still(320, 393, 1), function (u, d, t) { var a5 = 22, A = a5 * 7.05; return paper() + EG.cube(60, 600 - a5, a5, "#e8a07e", "#c9703f", ORANGE) + N("5.0", 71, 640, 22, ORANGE) + tag("نورثريدج 1994", 360, 150, 1, 24, INK) + EG.cube(170, 600 - A, A, "#efc29a", "#d99a62", "#d98a4a") + N("6.7", 170 + A / 2, 640, 28, INK) + N("×" + count(350, at(u, 0, 1)), 520, 300, 54, ORANGE); });
// 29 · ناس كتير فاكرة إن الرقم ده بيقولك بيتك هيتهز قد إيه. لأ.
shot(29, still(320, 393, 1), function (u, d, t) { return paper() + '<path d="M-100 640 H740" stroke="' + INK + '" stroke-width="2.4"/>' + LQ.house(440, 640, 1.4, 3 * Math.sin(t * 22)) + guy(170, 640, .9, t, { brows: "worried", mouth: "open", eyes: 1.25 }, [{ rel: [12, 70], hand: "relaxed" }, { rel: [95, 12], hand: "point", straight: true }]) + T("الرقم = الهزة؟", 320, 160, 32, INK, 800); });
shot([29, 3], still(320, 393, 1), function (u, d, t) { return paper() + '<path d="M-100 640 H740" stroke="' + INK + '" stroke-width="2.4"/>' + LQ.house(440, 640, 1.4, 3 * Math.sin(t * 22)) + guy(170, 640, .9, t, { brows: "raised", mouth: "o" }) + T("الرقم = الهزة؟", 320, 160, 32, INK, 800) + cross(320, 150, 1.3, at(u, 0, .5)); });
// 30 · ده طاقة الزلزال من مصدره، واللي بتحسه بيعتمد على بُعدك وعمقه
shot(30, still(SEC[0], SEC[1], SEC[2]), function (u, d, t) { var F = EG.FOCUS; return paper() + EG.section(t, { slip: 1 }) + glow(F[0], F[1], 1, t) + EG.focus(t, 1, 0) + label(F[0], F[1], F[0] + 150, F[1] + 90, "طاقة الزلزال", ORANGE, at(u, .1, .5), 22); });
shot([30, 2], fly(SEC, [480, 400, .66], 1.8), function (u, d, t) { var F = EG.FOCUS; return paper() + EG.section(t, { slip: 1, shake: .6 }) + '<path d="M700 270 L960 270 L960 330 L700 330 Z" fill="#e6d3a3" stroke="' + INK + '" stroke-width="2"/>' + LQ.house(880, 270, .7, 1.2 * Math.sin(t * 24)) + LQ.rings(F[0], F[1], t, 600, 5, .55, BLUE) + EG.focus(t, 1, 1) + G("", T("قريب: هزة قوية", 600, 170, 26, ORANGE, 800) + T("بعيد: أخف", 880, 170, 26, BLUE, 800), at(u, 1.2, .4)) + measure(90, 312, 90, F[1], at(u, 1.4, .6), "") + G("", T("العمق", 40, (312 + F[1]) / 2, 24, BLUE, 800), at(u, 1.8, .3)); });
// 31 · بعد ساعتين، هزة تانية قوتها 4.5، ودي كاميرا سوبر ماركت جنب الشط — the real store footage is laid into the window after the render
shot(31, still(EPI[0], EPI[1], EPI[2]), function (u, d, t) { var e = LQ.EPI; return laMap(t) + epi(t, 1, 0) + LQ.rings(e[0] - 18, e[1] + 10, t, 70, 3, .8) + G("translate(" + f(e[0] - 18) + " " + f(e[1] + 10) + ") scale(" + f(pop(at(u, .5, .4)) * .7) + ")", LQ.star(0, 0, 14, "#d98a4a")) + clock(EPI[0] + 120, EPI[1] - 150, 26, t, 11, 41, at(u, .2, .3)); });
shot([31, 1], still(320, 393, 1), function (u, d, t) { return paper() + footWin(t, 1, "فيديو حقيقي · هزة الساعة 11:41", "كاميرا سوبر ماركت في هيرموسا بيتش · عن قناة RUPTURE") + chip("4.5", 320, 690, ORANGE, at(u, .3, .3), 28); });
shot(32, still(320, 393, 1), function (u, d, t) { return paper() + footWin(t, 1, "فيديو حقيقي · هزة الساعة 11:41", "كاميرا سوبر ماركت في هيرموسا بيتش · عن قناة RUPTURE") + chip("4.5", 320, 690, ORANGE, 1, 28); });
// 32 · يعني من الآخر: لوحين بيحكّوا، المدينة بتتعصر، الصخر بيتكسر، والأرض بتتهز
shot([32, 1], still(GLB[0], GLB[1], GLB[2]), function (u, d, t) { var p = SAFP[4]; return plateMap(t, { tags: 1, half: true, arrows: 1 }) + callout("1", p[0] + 60, p[1] + 40, at(u, .3, .3), 24); });
shot([32, 2], still(SC[0], SC[1], SC[2]), function (u, d, t) { var g = EG.socal(320, 420, 4200, t, { bend: true, squeeze: 1 }), la = g.P([34.05, -118.25]); return paper() + g.svg + callout("2", la[0] + 60, la[1] + 30, at(u, 0, .3), 24); });
shot([32, 3], still(SEC[0], SEC[1], SEC[2]), function (u, d, t) { var F = EG.FOCUS; return paper() + EG.section(t, { slip: at(u, .1, .3), hot: true }) + EG.focus(t, 1, 0) + callout("3", F[0] + 60, F[1], at(u, .2, .3), 24); });
shot([32, 4], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { var F = EG.FOCUS; return paper() + EG.section(t, { slip: 1, hot: true, shake: .6 }) + EG.waves(t, 1, 1) + EG.focus(t, 1, 1) + callout("3", F[0] + 60, F[1], 1, 24) + callout("4", 600, 200, at(u, 0, .3), 24); });
// 33 · والأغرب إن واحد في البرج خمّن على الراديو إنه سبعة ونص!
shot(33, still(320, 393, 1), function (u, d, t) { return cab(t, 1, false); });
shot([33, 2], still(320, 393, 1), function (u, d, t) { return cab(t, 1, true) + chip("على الراديو", 320, 110, INK, 1, 20) + numBox("7.5?", 500, 250, at(u, .2, .3), 40); });
// 34 · the real clip «We probably just had about like a 7.5 earthquake»
shot(34, still(320, 393, 1), function (u, d, t) { return cab(t, 1, true) + numBox("7.5?", 500, 250, 1, 40) + recBar(t, at(u, 0, .3), "LAX TOWER · 9:31 الصبح"); });
// 35 · ولو كان سبعة ونص فعلًا، كانت طاقته أكبر بخمس تلاف مرة
shot(35, still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1.4), a5 = 22, A = a5 + a5 * 16.8 * k; A = Math.min(A, 400); return paper() + EG.cube(30, 690 - a5, a5, "#e8a07e", "#c9703f", ORANGE) + N("5.0", 41, 730, 20, ORANGE) + EG.cube(90, 690 - A, A, "#f4dcc0", "#e2b88e", "#e8b48a") + G("", N("7.5", 90 + A / 2, 730, 28, INK), at(u, 1, .3)); });
shot([35, 2], still(320, 393, 1), function (u, d, t) { var a5 = 22, A = 400; return paper() + EG.cube(30, 690 - a5, a5, "#e8a07e", "#c9703f", ORANGE) + N("5.0", 41, 730, 20, ORANGE) + EG.cube(90, 690 - A, A, "#f4dcc0", "#e2b88e", "#e8b48a") + N("7.5", 290, 730, 28, INK) + N("×" + count(5600, at(u, 0, 1.1)), 290, 500, 64, ORANGE); });

// ── the hook card, the bumper and the summary card ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {   // lines 0–1: the real LAX camera window (laid in after the render); line 2: the bay, the star
  var s = "";
  if (li <= 1) {
    s += '<rect x="10" y="36" width="588" height="334" fill="#1b1d22" stroke="' + INK + '" stroke-width="3"/>';
    s += '<g transform="translate(-6 352)">' + recBar(t, 1, li === 0 ? "LAX TOWER ← DELTA 1972 · 9:30 الصبح" : "AIRLINE VIDEOS LIVE · مطار لوس أنجلوس").replace(/^<g>|<\/g>$/g, "") + '</g>';
    s += T(li === 0 ? "فيديو وصوت حقيقي" : "فيديو حقيقي", 304, 28, 16, ORANGE, 800);
  } else {
    var k = ease((t - LN[2].start) / .5);
    s += '<g opacity="' + f(k) + '"><clipPath id="imap"><rect x="10" y="20" width="588" height="560"/></clipPath><g clip-path="url(#imap)"><g transform="translate(-60 -40) scale(1.05)">' + LQ.map({ t: t, names: false }) + LQ.rings(LQ.EPI[0], LQ.EPI[1], t, 200, 4, .8) + LQ.star(LQ.EPI[0], LQ.EPI[1], 20) + '</g></g><rect x="10" y="20" width="588" height="560" fill="none" stroke="' + INK + '" stroke-width="2.4"/></g>';
  }
  return s;
};
SCENE.bumper = function (u, t) { return '<rect x="0" y="0" width="180" height="200" fill="#fbf8f1"/>' + LQ.seismo(10, 112, 160, 40, t, ORANGE) + '<path d="M10 150 H170" stroke="' + INK + '" stroke-width="1.5"/>'; };
SCENE.outro = function (svg, u, t) {
  var F = EG.FOCUS;
  return '<g transform="translate(95 -110) scale(.6)">' + EG.section(t, { slip: 1, hot: true }) + EG.waves(t, 1, 1) + EG.focus(t, 1, 1) + '</g>' +
    callout("1", 470, 60, ease(u / .3)) + callout("2", 300, 120, ease(u / .3 - .5)) + callout("3", 95 + F[0] * .6 + 26, -110 + F[1] * .6, ease(u / .3 - 1)) + callout("4", 95 + F[0] * .6, 60, ease(u / .3 - 1.5));
};
