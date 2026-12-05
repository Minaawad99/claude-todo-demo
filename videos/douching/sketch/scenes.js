window.CHUNKS = [[0.0, 0.5333], [0.0, 0.3115, 0.6721], [0.0, 0.5455], [0.0, 0.4194], [0.0, 0.6444], [0.0, 0.2045, 0.3068, 0.5568, 0.8068], [0.0, 0.3175, 0.5873], [0.0, 0.5366], [0.0, 0.1912, 0.3382, 0.5882, 0.7353], [0.0], [0.0, 0.3729, 0.7288], [0.0, 0.5333], [0.0, 0.7636], [0.0, 0.25, 0.6042], [0.0, 0.2368, 0.4868, 0.75], [0.0, 0.1692, 0.4154, 0.7538], [0.0, 0.1818, 0.4935, 0.7143, 0.8701], [0.0, 0.451], [0.0, 0.25, 0.4464, 0.6607], [0.0, 0.5484], [0.0, 0.4545, 0.803], [0.0, 0.3125, 0.4219, 0.7969], [0.0, 0.3065, 0.6452, 0.9516], [0.0, 0.64], [0.0, 0.1807, 0.4096, 0.7229, 0.9036], [0.0, 0.2625, 0.525, 0.7, 0.8375], [0.0, 0.5], [0.0, 0.6304]];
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

// ── «ليه ممنوع تغسلي المهبل من جوه؟» — shots. Drawings in draw.js (DC.*). People: the traced-people casts (RIG.draw,
// videos/_templates/people-traced): the woman in six poses, the woman doctor, the guards. One pose per shot; a new pose
// comes in with the shot's crossfade and plays its motion (lift, jolt, blink) from the shot's start.
// Camera: still frames and eased ~1.8 s flies (the user's rule: the frame never shakes); the life is in the drawing.
// a bit more life than the rig's own defaults (breath and a slow sway), so held shots never freeze
function alive(R, o) { var m = R.motion || {}; return Object.assign({ motion: { breath: Math.max(m.breath || 0, .012), sway: m.sway || 1.1 } }, o || {}); }
function woman(pose, u, x, y, h, o) { var R = CAST["woman-casual"][pose]; return RIG.draw(R, u, Object.assign({ x: x, y: y, h: h }, alive(R, o))); }
function doctor(u, x, y, h, o) { var R = CAST["doctor-f"].explains; return RIG.draw(R, u, Object.assign({ x: x, y: y, h: h }, alive(R, o))); }
function pelvis(o, sc) { return G("translate(320 300) scale(" + (sc || .9) + ")", DC.pelvis(Object.assign({ t: window.__t }, o))); }
function wall(o) { return DC.wall(Object.assign({ t: window.__t }, o)); }
function box(x, y, s, inner, k) { return iconBox(x, y, s, inner, k); }
function douche(x, y, sc, a) { return DC.douche(x, y, sc, a, { t: window.__t, spray: false }); }
var PV = [320, 393, 1], PVV = [320, 470, 1.5], WL = [320, 393, 1], WLZ = [330, 330, 1.6];

// 4 · the vagina cleans itself, like the eye
shot(4, still(PV[0], PV[1], PV[2]), function (u, d, t) {
  return paper() + appear(at(u, 0, .6), pelvis({ hl: "vagina" })) + label(340, 560, 470, 640, "المهبل", ORANGE, at(u, .5, .5), 26) +
    label(340, 290, 470, 150, "الرحم", OLIVE, at(u, 1.0, .5), 22) + label(490, 245, 580, 90, "الأنابيب", OLIVE, at(u, 1.4, .5), 20);
});
shot([4, 2], still(PV[0], PV[1], PV[2]), function (u, d, t) {
  return paper() + pelvis({ hl: "vagina" }) + label(340, 560, 470, 640, "المهبل", ORANGE, 1, 26) + box(520, 110, 170, DC.eye(t, false), at(u, 0, .3));
});
// 5 · the eye washes itself with tears; the vagina sends discharge out with the old cells and germs
shot(5, still(PV[0], PV[1], PV[2]), function (u, d, t) { return paper() + pelvis({ hl: "vagina" }) + box(520, 110, 170, DC.eye(t, true), 1); });
shot([5, 2], fly(PV, PVV, 1.8), function (u, d, t) {
  return paper() + pelvis({ hl: "vagina", flow: at(u, .3, 1.2) }) + box(520, 110, 170, DC.eye(t, true), 1 - at(u, 0, .4));
});
shot([5, 3], still(PVV[0], PVV[1], PVV[2]), function (u, d, t) {
  return paper() + pelvis({ hl: "vagina", flow: 1 }) + label(330, 600, 200, 660, "إفرازات لبره", BLUE, at(u, .2, .5), 15) +
    label(300, 520, 180, 470, "خلايا قديمة", INK, at(u, 1.0, .5), 13);
});
// 6 · who protects it? an army of good bacteria: lactobacilli — fly into the wall
shot(6, fly(PVV, [320, 560, 2.6], 1.8), function (u, d, t) { return paper() + pelvis({ hl: "vagina", flow: 1 }); });
shot([6, 1], still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: at(u, .1, 1.4), eat: 0 }) + (u > 1.2 ? label(330, 300, 470, 140, "لاكتوباسيلس", OLIVE, at(u, 1.2, .5), 22) : "");
}, { tr: "in" });
// 7 · the same family as the bacteria that make yogurt
shot(7, still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: 1 }) + label(330, 300, 470, 140, "لاكتوباسيلس", OLIVE, 1, 22) + box(110, 110, 150, G("scale(1.1)", DC.yogurt()), at(u, .2, .3));
});
// 8 · they eat sugar stored in the wall and give out lactic acid
shot(8, fly(WL, WLZ, 1.8), function (u, d, t) { return paper() + wall({ rods: 1, eat: at(u, 1.2, 1.5) }) + label(372, 486, 480, 420, "سكر متخزن", "#9a7420", at(u, 1.6, .5), 16); });
shot([8, 3], still(WLZ[0], WLZ[1], WLZ[2]), function (u, d, t) {
  return paper() + wall({ rods: 1, eat: 1, acid: at(u, .1, 1.2) }) + label(372, 486, 480, 420, "سكر متخزن", "#9a7420", 1, 16) + tag("حمض اللاكتيك", 330, 205, at(u, .3, .3), 14, BLUE);
});
// 9 · so the place stays acidic all the time — the pH ruler
shot(9, still(320, 393, 1), function (u, d, t) {
  return paper() + DC.phScale(40, 420, 560, at(u, 0, 1.0), { marks: [{ v: 4.1, txt: "المهبل", col: ORANGE, k: at(u, 1.0, .4) }, { v: 7, txt: "متعادل", col: INK, k: at(u, 1.3, .4) }], band: at(u, 1.1, .4) }) +
    T("حمضي", 120, 560, 26, BLUE, 800) + T("قلوي", 520, 560, 26, "#535c92", 800) + G("", N("pH", 320, 300, 64, INK), at(u, .2, .4));
});
// 10 · the acidity is the wall: harmful germs can't live in it
shot(10, still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: 1, eat: 1, acid: 1, bad: 1, kill: at(u, .6, d) }) + tag("السور", 470, 90, at(u, 0, .3), 26, OLIVE);
});
// 11 · so what happens when you wash inside? — she asks; the douche bulb
shot(11, still(320, 393, 1), function (u, d, t) {
  return paper() + woman("asks", u, 230, 760, 700) + box(520, 150, 190, douche(-10, 30, .55, 60), at(u, .4, .3)) + G("", T("؟", 520, 330, 110, ORANGE, 800), at(u, 1.0, .3));
});
// 12 · water and soap sweep the good bacteria away, and the acidity drops
shot(12, still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: 1, acid: 1 - .5 * at(u, .3, d), wash: at(u, .3, d) }) + G("translate(70 380)", douche(60, 0, 1.0, 60));
});
shot([12, 1], still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: 1 - .8 * at(u, 0, d), acid: .5, wash: .6 + .4 * at(u, 0, d) }) + G("translate(70 380)", douche(60, 0, 1.0, 60)) + tag("الحموضة تقل", 430, 90, at(u, 1.0, .3), 20, ORANGE);
});
// 13 · like chasing the guards out of the house and leaving the door open
shot(13, still(320, 420, 1), function (u, d, t) { return paper() + DC.house({ t: t, out: 0, door: 0 }); });
shot([13, 1], still(320, 420, 1), function (u, d, t) { return paper() + DC.house({ t: t, out: at(u, .1, 2.0), door: 0 }); });
shot([13, 2], still(320, 420, 1), function (u, d, t) { return paper() + DC.house({ t: t, out: 1, door: at(u, .1, .8) }) + tag("الباب مفتوح", 320, 150, at(u, .5, .3), 22, ORANGE); });
// 14 · so the harmful ones come in and multiply; the smell and the strange discharge
shot(14, still(320, 420, 1), function (u, d, t) { return paper() + DC.house({ t: t, out: 1, door: 1, germs: at(u, 0, d + 1) }); });
shot([14, 2], still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: .1, bad: 1, grow: at(u, 0, d), wash: 1, calm: true }) + tag("ريحة وإفرازات غريبة", 320, 90, at(u, .2, .3), 22, ORANGE);
});
// 15 · and then? the douche itself pushes the germs up, to the uterus and the tubes
shot(15, still(PV[0], PV[1], PV[2]), function (u, d, t) { return paper() + pelvis({ germs: at(u, .3, 1.2) * .3, jet: at(u, .5, 1) }) + T("؟", 540, 140, 100, ORANGE, 800); });
shot([15, 2], still(PV[0], PV[1], PV[2]), function (u, d, t) {
  return paper() + pelvis({ germs: .3 + .7 * at(u, 0, d + 1), jet: 1 }) + arrow(320, 520, 320, 330, ORANGE, 5, at(u, .1, .6)) + label(340, 290, 470, 150, "الرحم", OLIVE, at(u, .8, .4), 22) + label(490, 245, 580, 90, "الأنابيب", OLIVE, at(u, 1.2, .4), 20);
});
// 16 · studies: with douching, the risk of pelvic infection goes up about 70% — she is shocked; the bars
shot(16, still(320, 393, 1), function (u, d, t) { return paper() + woman("shocked", u, 320, 760, 700); });
shot([16, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + G("translate(-20 30)", DC.bars(120, 600, at(u, 0, .6), at(u, .6, 1.4))) + G("", N("+70%", 400, 210, 92, ORANGE), at(u, 1.6, .4));
});
// 17 · the infection can close the tubes and make pregnancy hard later — her belly pain, then the tubes closing
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + woman("belly-pain", u, 320, 760, 700); });
shot([17, 1], still(PV[0], PV[1], PV[2]), function (u, d, t) {
  return paper() + pelvis({ germs: 1, infl: at(u, 0, .8), block: at(u, .6, .8), egg: at(u, 1.0, .6) }) + label(470, 240, 560, 120, "التهاب", ORANGE, at(u, .4, .4), 22) + label(440, 245, 380, 120, "انسداد", INK, at(u, 1.0, .4), 18);
});
// 18 · how do I clean then? outside only, lukewarm water, no perfumed soap
shot(18, still(320, 393, 1), function (u, d, t) {
  return paper() + woman("thumbs-up", u, 200, 760, 700) + box(500, 150, 200, DC.tap(t), at(u, .6, .3)) + G("", T("مية فاترة", 500, 290, 22, OLIVE, 800), at(u, 1.0, .3));
});
shot([18, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + woman("thumbs-up", u + 3, 200, 760, 700) + box(500, 150, 200, DC.tap(t), 1) + T("مية فاترة", 500, 290, 22, OLIVE, 800) +
    box(500, 430, 170, '<rect x="-36" y="-28" width="72" height="56" rx="14" fill="#e8c7d6" stroke="' + INK + '" stroke-width="2.2"/>' + T("معطر", 0, 8, 18, INK, 800), at(u, .1, .3)) + cross(500, 430, 1.1, at(u, .5, .5));
});
// 19 · cotton underwear, changed every day
shot(19, still(320, 393, 1), function (u, d, t) {
  return paper() + box(320, 330, 300, G("scale(1.5)", DC.pants(t)), at(u, 0, .3)) + G("", T("قطن", 320, 540, 34, OLIVE, 800), at(u, .5, .3)) + G("", T("كل يوم", 320, 600, 26, INK, 800), at(u, 1.4, .3)) + check(440, 210, 1, at(u, 1.6, .4), OLIVE);
});
// 20 · always dry from front to back, so bacteria from the back don't come forward
shot(20, still(320, 393, 1), function (u, d, t) {
  return paper() + box(320, 330, 320, T("قدام", 100, -70, 34, INK, 800) + T("ورا", -100, -70, 34, INK, 800) + arrow(80, 10, -80, 10, OLIVE, 8, at(u, .4, .8)) + check(0, 100, 1.2, at(u, 1.2, .4), OLIVE), at(u, 0, .3)) +
    G("translate(320 620)", G("scale(1.2)", DC.roll()), at(u, .3, .3));
});
shot([20, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + box(320, 330, 320, T("قدام", 100, -70, 34, INK, 800) + T("ورا", -100, -70, 34, INK, 800) + arrow(-80, 10, 80, 10, ORANGE, 8, at(u, .2, .8)) + cross(0, 100, 1.2, at(u, 1.0, .5)) +
    germClump(-110, 40, t), 1) + G("translate(320 620)", G("scale(1.2)", DC.roll()));
});
function germClump(x, y, t) { return DC.germClump(x, y, 4, .7, t, 3); }
// 21 · a bad smell, itching or discharge of a changed colour: go to a doctor
shot(21, still(320, 393, 1), function (u, d, t) {
  return paper() + tag("ريحة وحشة", 460, 150, at(u, .1, .3), 22, ORANGE) + tag("هرش", 460, 230, at(u, .7, .3), 22, ORANGE) + tag("لون متغير", 460, 310, at(u, 1.3, .3), 22, ORANGE) + woman("shy", u, 180, 760, 680);
});
shot([21, 3], still(320, 393, 1), function (u, d, t) { return paper() + doctor(u, 320, 760, 700); });
// 22 · many think any light smell means it isn't clean. No.
shot(22, still(320, 393, 1), function (u, d, t) {
  return paper() + woman("shy", u, 210, 760, 700) + box(500, 170, 190, DC.nose(t, false), at(u, .3, .3)) + G("", T("لأ.", 500, 380, 70, ORANGE, 800), at(u, Math.max(.5, d - 1.0), .3));
});
// 23 · it's a natural smell, not dirt
shot(23, still(320, 393, 1), function (u, d, t) {
  return paper() + woman("thumbs-up", u, 210, 760, 700) + box(500, 170, 190, DC.nose(t, true), 1) + check(500, 360, 1.2, at(u, .2, .4), OLIVE) + G("", T("طبيعي", 500, 450, 30, OLIVE, 800), at(u, .5, .3));
});
// 24 · bottom line: it cleans itself, the good bacteria guard it, washing inside chases them out — numbered on the wall
shot(24, still(WL[0], WL[1], WL[2]), function (u, d, t) { return paper() + wall({ rods: 1, acid: 1 }) + callout("1", 520, 120, at(u, .3, .3), 22); });
shot([24, 2], still(WL[0], WL[1], WL[2]), function (u, d, t) { return paper() + wall({ rods: 1, acid: 1 }) + callout("1", 520, 120, 1, 22) + tag("حراسه", 380, 200, at(u, 0, .4), 26, OLIVE) + callout("2", 520, 200, at(u, .2, .3), 22); });
shot([24, 3], still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: 1 - .8 * at(u, .4, d), acid: 1 - .5 * at(u, .4, d), wash: at(u, .4, d) }) + G("translate(70 380)", douche(60, 0, 1.0, 60)) + callout("1", 520, 120, 1, 22) + callout("2", 520, 200, 1, 22) + callout("3", 520, 280, at(u, .2, .3), 22);
});
// 25 · the oddest: it's more acidic than the cup of coffee you drink — and that is exactly what protects you
shot(25, still(320, 393, 1), function (u, d, t) {
  return paper() + box(170, 200, 220, G("scale(1.25)", DC.coffee(t)), at(u, 0, .3)) + DC.phScale(40, 470, 560, 1, { marks: [{ v: 4.1, txt: "المهبل", col: ORANGE, k: at(u, .6, .4) }, { v: 5, txt: "القهوة", col: INK, k: at(u, 1.2, .4), dy: 34 }] });
});
shot([25, 3], still(320, 393, 1), function (u, d, t) { return paper() + wall({ rods: 1, acid: 1, bad: 1, kill: at(u, .2, d) }) + check(520, 120, 1.2, at(u, .4, .4), OLIVE); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: she asks (the douche bulb crossed). line 1: shocked — a catastrophe. line 2: years later, the negative test
  var u = t - LN[li].start, s = "";
  if (li === 0) s += woman("asks", u + .9, 210, 655, 640) + box(470, 170, 200, douche(-10, 30, .6, 60), 1) + cross(470, 170, 1.3, ease((u - .4) / .5));
  if (li === 1) s += woman("shocked", u, 300, 655, 640);
  if (li === 2) s += woman("hook-test", u, 200, 655, 640) + box(470, 130, 170, DC.calendar("بعد سنين"), ease(u / .3)) +
    inset(470, 380, 92, G("translate(-40 0) scale(3.2)", DC.test(true)), ease((u - .7) / .3)) + G("", T("خط واحد", 470, 505, 24, ORANGE, 800), ease((u - 1.0) / .3));
  return s;
};
SCENE.bumper = function (u, t) { return G("translate(80 140) scale(.62)", DC.douche(0, 0, 1, 60, { t: t, spray: false })); };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(30 -40) scale(.48)">' + DC.wall({ t: t, rods: 1, acid: 1 }) + '</g>' + '<g transform="translate(330 0) scale(.48)">' + DC.wall({ t: t, rods: .2, wash: 1, bad: 1, grow: 1, calm: true }) + DC.douche(130, 380, 1, 60, { t: t, spray: false }) + '</g>' +
    callout("1", 190, 70, ease(u / .3)) + callout("2", 120, 170, ease(u / .3 - .5)) + callout("3", 480, 120, ease(u / .3 - 1)) + callout("4", 420, 220, ease(u / .3 - 1.5));
};
