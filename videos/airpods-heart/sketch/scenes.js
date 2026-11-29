window.CHUNKS = [[0.0, 0.2951, 0.6557], [0.0, 0.4706], [0.0, 0.5128], [0.0, 0.4194], [0.0], [0.0, 0.2708, 0.5], [0.0, 0.3269, 0.6346], [0.0, 0.4054, 0.7027], [0.0, 0.3115, 0.6557], [0.0], [0.0, 0.2537, 0.5373, 0.806], [0.0, 0.1957, 0.6739], [0.0, 0.375, 0.5714], [0.0, 0.2927, 0.4268, 0.6585], [0.0, 0.3542, 0.8333], [0.0, 0.5435, 0.8043], [0.0, 0.3833, 0.5833], [0.0, 0.6129], [0.0], [0.0, 0.3143, 0.6429], [0.0], [0.0, 0.325], [0.0, 0.3793, 0.6724], [0.0, 0.4909, 0.9455], [0.0, 0.2206, 0.4706, 0.7941], [0.0, 0.4727, 0.6182], [0.0, 0.5405], [0.0, 0.6304]];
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

// ── «إزاي السماعة بتقيس نبضك؟» — shots. Drawings in draw.js (AP.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing, then flies (~1.8 s) onto the part being talked
// about and back out. The life is in the drawing, all on one heartbeat clock: the vessels swell, the light runs, the wave scrolls.
var E = [320, 393, 1], EC = [262, 392, 2.1], SK = [320, 450, 1];
function ear(o) { return AP.earCut(o).svg; }
function skinV(o) { return AP.skin(40, 300, 560, o).svg; }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = (sz || 22) * 1.35; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.85) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .4, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 130, ORANGE, 800), clamp(k)); }
function chunkT(li, c) { var l = LN[li], ch = window.CHUNKS[li]; return l.start + (l.end - l.start) * (ch[c] || 0); }
// the small skin (scaled) above a graph of the returned light
function skinSmall(o) { return G("translate(130 40) scale(.68)", AP.skin(40, 300, 560, o).svg); }
function soundRings(x, y, t, k, col) { var s = ""; for (var i = 0; i < 3; i++) { var u = (t * .8 + i / 3) % 1; s += '<path d="M' + f(x + 20 + u * 70) + ' ' + f(y - 30 - u * 30) + ' Q' + f(x + 40 + u * 80) + ' ' + f(y) + ' ' + f(x + 20 + u * 70) + ' ' + f(y + 30 + u * 30) + '" stroke="' + (col || BLUE) + '" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + f(k * (1 - u)) + '"/>'; } return s; }

// 4 · «طب السماعة بتعرف النبض منين؟» — the bud, big, and a question mark
shot(4, still(E[0], E[1], E[2]), function (u, d, t) { return paper() + AP.bud(300, 360, 2.6 + .03 * Math.sin(t * 1.5), {}) + q(520, 260, at(u, .3, .3)); });
// 5 · inside each bud a small sensor, resting on the skin inside your ear
shot(5, still(E[0], E[1], E[2]), function (u, d, t) {
  return paper() + AP.bud(300, 360, 2.6, { glow: .25 + .2 * Math.sin(t * 3) }) + label(264, 446, 150, 560, "حساس النبض", OLIVE, at(u, .2, .5), 24);
});
shot([5, 1], still(E[0], E[1], E[2]), function (u, d, t) {
  return paper() + AP.bud(300, 360, 2.6, { glow: .3 }) + label(264, 446, 150, 560, "حساس النبض", OLIVE, 1, 24) + inset(470, 600, 110, AP.sensorFace(0, 0, 2, .3 + .2 * Math.sin(t * 3)), at(u, .1, .4)) + draw("M290 450 L380 540", at(u, .1, .4), INK, 1.6, ' stroke-dasharray="5 5"');
});
shot([5, 2], still(E[0], E[1], E[2]), function (u, d, t) {
  return paper() + ear({}) + label(258, 410, 120, 600, "الحساس على الجلد", OLIVE, at(u, .4, .5), 23) + label(420, 296, 470, 200, "قناة الودن", INK, at(u, .9, .5), 21);
}, { tr: "fade" });
// 6 · it sends out infrared light, which your eyes can't see
shot(6, fly(E, EC, 1.8), function (u, d, t) { return paper() + ear({ glow: at(u, .4, .8) }); });
shot([6, 1], still(EC[0], EC[1], EC[2]), function (u, d, t) {
  return paper() + ear({ glow: .85 + .15 * Math.sin(t * 9) }) + chip("ضوء تحت الأحمر", 250, 520, "#a5332a", at(u, 0, .3), 13);
});
shot([6, 2], still(EC[0], EC[1], EC[2]), function (u, d, t) {
  return paper() + ear({ glow: .85 + .15 * Math.sin(t * 9) }) + chip("ضوء تحت الأحمر", 250, 520, "#a5332a", 1, 13) + iconBox(330, 300, 96, G("scale(.8)", AP.eye(.6 + .4 * Math.abs(Math.cos(t * 1.3)))) + cross(0, 0, .8, at(u, .4, .5)), at(u, .05, .3));
});
// 7 · not once… 256 times a second
shot(7, still(EC[0], EC[1], EC[2]), function (u, d, t) { var on = Math.sin(t * 22) > 0 ? 1 : .25; return paper() + ear({ glow: on }) + callout("1", 330, 330, at(u, .1, .3), 16); });
shot([7, 1], fly(EC, E, 1.8), function (u, d, t) {
  var on = Math.sin(t * 26) > 0 ? 1 : .2; return paper() + ear({ glow: on }) + G("", '<rect x="400" y="560" width="210" height="120" rx="12" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2.4"/>' + N(count(256, at(u, .2, 1.6)), 505, 640, 62, ORANGE), at(u, .1, .3));
});
shot([7, 2], still(E[0], E[1], E[2]), function (u, d, t) {
  var on = Math.sin(t * 26) > 0 ? 1 : .2; return paper() + ear({ glow: on }) + '<rect x="400" y="560" width="210" height="120" rx="12" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2.4"/>' + N("256", 505, 640, 62, ORANGE) + T("مرة في الثانية", 505, 712, 20, INK, 800);
});
// 8 · the light goes into the skin; part of it is drunk by the blood; the rest comes back to the sensor
shot(8, still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ light: at(u, .3, .6), labels: u > .8 }) + label(600, 330, 560, 200, "الجلد", INK, at(u, 1, .4), 21); }, { tr: "in" });
shot([8, 1], still(SK[0], SK[1], SK[2]), function (u, d, t) {
  return paper() + skinV({ light: 1, labels: 1 }) + label(300, 470, 300, 640, "الدم بيشرب الضوء", ORANGE, at(u, .1, .5), 21);
});
shot([8, 2], still(SK[0], SK[1], SK[2]), function (u, d, t) {
  return paper() + skinV({ light: 1, labels: 1, meter: 1 }) + label(300, 470, 300, 640, "الدم بيشرب الضوء", ORANGE, 1, 21) + arrow(470, 420, 500, 300, BLUE, 5, at(u, .1, .5)) + G("", T("بيرجع", 560, 400, 22, BLUE, 800), at(u, .4, .3));
});
// 9 · so what does the heart have to do with it?
shot(9, still(320, 393, 1), function (u, d, t) { return paper() + AP.heart(300, 420, 2.2) + q(520, 260, at(u, .2, .3)); });
// 10 · every beat pushes an extra surge of blood into the small vessels in your ear
shot(10, still(320, 393, 1), function (u, d, t) {
  var b = AP.beat(); return paper() + AP.heart(300, 420, 2.2) + G("", T("دق", 520, 260, 50 + 14 * b, ORANGE, 800), at(u, .1, .3));
});
shot([10, 1], still(320, 393, 1), function (u, d, t) {   // the surge travels up the artery to the ear
  var s = paper() + AP.heart(170, 560, 1.3) + draw("M190 400 C200 300 320 220 450 230", at(u, 0, .6), BLOOD_C, 8) + inset(480, 240, 120, G("translate(-220 -300) scale(.75)", AP.earCut({}).svg), at(u, .2, .3));
  for (var i = 0; i < 3; i++) { var p = ((t * .9 + i / 3) % 1); s += '<circle cx="' + f(190 + p * 260 - 60 * Math.sin(p * 3)) + '" cy="' + f(400 - 170 * Math.sin(p * 1.6)) + '" r="9" fill="#e27b6e" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(at(u, .5, .3)) + '"/>'; }
  return s;
});
var BLOOD_C = "#b8463a";
shot([10, 2], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ noSensor: 1 }) + label(316, 380, 470, 230, "عروق صغيرة", BLOOD_C, at(u, .3, .5), 23); });
shot([10, 3], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ noSensor: 1 }) + label(316, 380, 470, 230, "عروق صغيرة", BLOOD_C, 1, 23) + iconBox(140, 180, 130, AP.heart(0, 10, .55), 1); });
// 11 · more blood: more light drunk, less light back
shot(11, still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ blood: .55 + .45 * at(u, 0, .6), light: 1, meter: 1 }) + chip("دم أكتر", 150, 190, BLOOD_C, at(u, .1, .3)); });
shot([11, 1], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ blood: 1, light: 1, meter: 1 }) + chip("دم أكتر", 150, 190, BLOOD_C, 1) + label(300, 470, 300, 640, "ضوء أكتر بيتشرب", ORANGE, at(u, .1, .5), 21); });
shot([11, 2], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ blood: 1, light: 1, meter: 1 }) + chip("دم أكتر", 150, 190, BLOOD_C, 1) + arrow(616, 160, 616, 250, BLUE, 5, at(u, .1, .4)) + G("", T("أقل", 560, 140, 22, BLUE, 800), at(u, .2, .3)); });
// 12 · between beats: less blood, more light back
shot(12, still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ blood: 1 - at(u, .2, 1.4), light: 1, meter: 1 }) + chip("بين الدقتين", 160, 190, INK, at(u, .1, .3)); });
shot([12, 1], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ blood: 0, light: 1, meter: 1 }) + chip("دم أقل", 150, 190, "#6d6a64", at(u, .1, .3)); });
shot([12, 2], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ blood: 0, light: 1, meter: 1 }) + chip("دم أقل", 150, 190, "#6d6a64", 1) + arrow(616, 250, 616, 160, BLUE, 5, at(u, .1, .4)) + G("", T("أكتر", 560, 140, 22, BLUE, 800), at(u, .2, .3)); });
// 13 · like a phone's flashlight behind your finger: it glows red — that's light passing through blood
shot(13, still(320, 393, 1), function (u, d, t) { return paper() + AP.finger(470, 430, 2.1, 0) + G("", T("كشاف الموبايل", 330, 680, 30, INK, 800), at(u, .3, .3)); });
shot([13, 1], still(320, 393, 1), function (u, d, t) { return paper() + AP.finger(470, 430, 2.1, at(u, .1, .5) * (.85 + .15 * AP.beat())); });
shot([13, 2], fly([320, 393, 1], [330, 430, 1.4], 1.8), function (u, d, t) { return paper() + AP.finger(470, 430, 2.1, .85 + .15 * AP.beat()) + G("", T("أحمر", 330, 300, 40, "#c0392b", 800), at(u, .3, .3)); });
shot([13, 3], still(330, 430, 1.4), function (u, d, t) { return paper() + AP.finger(470, 430, 2.1, .85 + .15 * AP.beat()) + T("أحمر", 330, 300, 40, "#c0392b", 800) + label(380, 440, 330, 690, "الضوء بيعدّي من الدم", INK, at(u, .2, .5), 20); });
// 14 · so the light coming back rises and falls with every beat, like a wave
shot(14, still(320, 393, 1), function (u, d, t) { return paper() + skinSmall({ light: 1, meter: 1 }) + AP.graph(40, 560, 560, 170, t, { k: at(u, .2, 1.2) }); }, { tr: "out" });
shot([14, 1], still(320, 393, 1), function (u, d, t) { return paper() + skinSmall({ light: 1, meter: 1 }) + AP.graph(40, 560, 560, 170, t, {}) + arrow(30, 700, 30, 600, ORANGE, 4, at(u, .1, .3)); });
shot([14, 2], fly([320, 393, 1], [320, 645, 1.6], 1.8), function (u, d, t) { return paper() + skinSmall({ light: 1, meter: 1 }) + AP.graph(40, 560, 560, 170, t, {}) + G("", T("موجة", 320, 760, 26, ORANGE, 800), at(u, .2, .3)); });
// 15 · the bud counts these waves per minute — and that's your pulse
var GZ = [320, 470, 1.25];
shot(15, fly([320, 645, 1.6], GZ, 1.8), function (u, d, t) { return paper() + AP.graph(40, 360, 560, 200, t, { dots: 1, bpm: 150 }); });
shot([15, 1], still(GZ[0], GZ[1], GZ[2]), function (u, d, t) { return paper() + AP.graph(40, 360, 560, 200, t, { dots: 1, bpm: 150 }) + N(count(152, at(u, 0, 1)), 320, 650, 58, ORANGE) + T("في الدقيقة", 320, 690, 20, INK, 800); });
shot([15, 2], still(GZ[0], GZ[1], GZ[2]), function (u, d, t) { return paper() + AP.graph(40, 360, 560, 200, t, { dots: 1, bpm: 150 }) + N("152", 320, 650, 58, ORANGE) + chip("نبضك", 320, 300, ORANGE, at(u, .05, .3), 24); });
// 16 · it's called PPG — the same idea as the Apple Watch on your wrist
shot(16, still(320, 393, 1), function (u, d, t) { return paper() + tag("PPG", 320, 250, at(u, .2, .3), 54, BLUE) + G("", T("ضوء + دم = نبض", 320, 360, 26, INK, 800), at(u, .8, .3)) + AP.graph(80, 450, 480, 150, t, { k: at(u, .4, 1) }); });
shot([16, 1], still(320, 393, 1), function (u, d, t) { return paper() + tag("PPG", 320, 250, 1, 54, BLUE) + G("translate(200 520)", AP.watchBack(1.5)) + G("translate(440 520)", AP.bud(0, 0, 1.5, { glow: .6 })); });
shot([16, 2], still(320, 393, 1), function (u, d, t) { return paper() + tag("PPG", 320, 250, 1, 54, BLUE) + G("translate(200 520)", AP.watchBack(1.5)) + G("translate(440 520)", AP.bud(0, 0, 1.5, { glow: .6 })) + T("=", 320, 535, 60, ORANGE, 800) + label(200, 520, 120, 700, "ساعة أبل", INK, at(u, .2, .4), 21); });
// 17 · why does the pulse sometimes show as dashes?
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + AP.phone(300, 420, 1.8, { dashes: 1 }) + q(530, 250, at(u, .5, .3)); });
// 18 · because the sensor has to touch the skin
shot(18, still(EC[0], EC[1], EC[2]), function (u, d, t) {
  var gp = 14 * at(u, .1, .6) * (1 - at(u, 1.3, .5)); return paper() + ear({ glow: .8, gap: gp }) + (u < 1.4 ? cross(330, 320, .6, at(u, .5, .4)) : check(330, 320, .7, at(u, 1.6, .4), "#4f8a7a"));
}, { tr: "fade" });
// 19 · Apple says the tip that seals sound best isn't always the best for the pulse
var TS = [["XXS", 20], ["XS", 25], ["S", 30], ["M", 36], ["L", 42]];
function tips(sel, k) { var s = "", x = 26; TS.forEach(function (q, i) { var r = q[1] * 1.72; x += r; s += G("", AP.earTip(x, 470 - r * .3, r, i === sel, q[0]), clamp(k * 5 - i)); x += r + 12; }); return s; }
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + tips(-1, at(u, 0, .8)) + T("السدادات", 320, 280, 40, INK, 800); });
shot([19, 1], still(320, 393, 1), function (u, d, t) { return paper() + tips(4, 1) + chip("عزل الصوت", 550, 600, "#4f8a7a", at(u, .1, .3), 16) + check(550, 660, .5, at(u, .4, .4), "#4f8a7a"); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return paper() + tips(4, 1) + chip("عزل الصوت", 550, 600, "#4f8a7a", 1, 16) + check(550, 660, .5, 1, "#4f8a7a") + chip("النبض", 320, 600, ORANGE, at(u, .1, .3), 16) + q(320, 700, at(u, .4, .3), 60); });
// 20 · so try another tip size
shot(20, still(320, 393, 1), function (u, d, t) { var i = Math.min(4, Math.floor(at(u, 0, 1.2) * 3) + 2); i = 4 - Math.min(2, Math.floor(u / .45)); return paper() + tips(i, 1) + arrow(520, 560, 300, 560, ORANGE, 4, at(u, .1, .6)); });
// 21 · as a result, in the cold the reading can drop out
function flakes(t, k) { var s = ""; for (var i = 0; i < 8; i++) { var y = ((t * 40 + i * 110) % 860) - 40, x = 50 + (i * 83) % 560 + 12 * Math.sin(t + i); s += AP.snow(x, y, 14 + (i % 3) * 5, t * .5 + i); } return G("", s, k); }
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + flakes(t, at(u, 0, .5)) + AP.phone(320, 430, 1.7, {}); });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return paper() + flakes(t, 1) + AP.phone(320, 430, 1.7, { dashes: u > .5 }) + cross(470, 250, .7, at(u, .6, .4)); });
// 22 · the cold sends less blood to your ears, so the wave is weaker
shot(22, still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ cold: 1, noSensor: 1 }) + flakes(t, .6) + chip("دم أقل", 150, 190, BLUE, at(u, .3, .3)); });
shot([22, 1], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + skinV({ cold: 1, noSensor: 1 }) + flakes(t, .6) + chip("دم أقل", 150, 190, BLUE, 1) + label(316, 380, 470, 230, "عروق أرفع", BLUE, at(u, .2, .5), 21); });
shot([22, 2], still(320, 393, 1), function (u, d, t) { return paper() + flakes(t, .5) + AP.graph(40, 220, 560, 170, t, { amp: 1 }) + AP.graph(40, 470, 560, 170, t, { amp: .3 }) + chip("دافي", 100, 200, ORANGE, 1, 16) + chip("برد", 100, 450, BLUE, at(u, .1, .3), 16); });
// 23 · many people think the bud listens to your heartbeat with its mic. No.
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + AP.heart(170, 460, 1.2) + soundRings(230, 400, t, 1) + AP.mic(470, 400, 1.6); });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return paper() + AP.heart(170, 460, 1.2) + soundRings(230, 400, t, 1) + AP.mic(470, 400, 1.6) + G("", T("دقات قلبك", 320, 640, 26, INK, 800), at(u, .1, .3)); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + AP.heart(170, 460, 1.2) + soundRings(230, 400, t, .4) + AP.mic(470, 400, 1.6) + cross(470, 380, 1.6, at(u, 0, .4)) + G("", T("لأ", 320, 680, 60, ORANGE, 800), at(u, .1, .3)); });
// 24 · bottom line: light, the blood drinks it, it rises and falls with each beat, the waves are counted
function recap(n, t) { return paper() + skinSmall({ light: 1 }) + AP.graph(40, 560, 560, 170, t, { dots: n >= 4 }) + callout("1", 240, 230, n >= 1 ? 1 : 0, 18) + callout("2", 300, 370, n >= 2 ? 1 : 0, 18) + callout("3", 70, 590, n >= 3 ? 1 : 0, 18) + callout("4", 580, 590, n >= 4 ? 1 : 0, 18); }
shot(24, still(320, 393, 1), function (u, d, t) { return recap(0, t); }, { tr: "fade" });
shot([24, 1], still(320, 393, 1), function (u, d, t) { return recap(u > .6 ? 2 : 1, t); });
shot([24, 2], still(320, 393, 1), function (u, d, t) { return recap(3, t); });
shot([24, 3], still(320, 393, 1), function (u, d, t) { return recap(4, t); });
// 25 · the oddest: one bud alone in your ear is enough to read your pulse
var RZ = [330, 300, 1.7];
shot(25, still(320, 393, 1), function (u, d, t) { var r = AP.runner(300, 720, 1.3, t); return paper() + '<path d="M0 720 H640" stroke="' + INK + '" stroke-width="2"/>' + r.svg; });
shot([25, 1], fly([320, 393, 1], RZ, 1.8), function (u, d, t) { var r = AP.runner(300, 720, 1.3, t); return paper() + '<path d="M0 720 H640" stroke="' + INK + '" stroke-width="2"/>' + r.svg + callout("1", r.ear[0] + 60, r.ear[1] - 50, at(u, 1.2, .3), 18); });
shot([25, 2], still(RZ[0], RZ[1], RZ[2]), function (u, d, t) { var r = AP.runner(300, 720, 1.3, t); return paper() + '<path d="M0 720 H640" stroke="' + INK + '" stroke-width="2"/>' + r.svg + callout("1", r.ear[0] + 60, r.ear[1] - 50, 1, 18) + check(r.ear[0] + 110, r.ear[1] + 20, .6, at(u, .3, .4), "#4f8a7a"); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: running, a bud in his ear, no watch. line 1: the phone shows the pulse. line 2: the bud never heard the heart
  var s = "";
  if (li === 0) { var r = AP.runner(250, 600, 1.25, t); s += '<path d="M0 600 H608" stroke="' + INK + '" stroke-width="2"/>'; for (var i = 0; i < 6; i++) { var x = 608 - ((t * 260 + i * 120) % 720); s += '<path d="M' + f(x) + ' 620 h40" stroke="' + INK + '" stroke-width="2" opacity=".4"/>'; } s += r.svg + inset(500, 150, 90, G("translate(-" + f(r.ear[0] * 3) + " -" + f(r.ear[1] * 3) + ") scale(3)", r.svg), ease((t - LN[0].start - .6) / .4)); }
  else if (li === 1) s += AP.phone(304, 330, 1.9, {}) + G("", AP.heart(520, 150, .5), ease((t - LN[1].start - .4) / .3));
  else s += AP.bud(200, 300, 2.2, {}) + AP.heart(470, 360, 1.1) + soundRings(250, 300, t, 1, "#8a857b") + cross(390, 300, 1.2, ease((t - LN[2].start - .5) / .4));
  return s;
};
SCENE.bumper = function (u, t) { return AP.bud(100, 100, .95, { glow: .5 + .5 * Math.abs(Math.sin(t * 6)) }); };
SCENE.outro = function (svg, u, t) {
  return G("translate(10 -40) scale(.42)", AP.skin(40, 300, 560, { light: 1 }).svg) + G("translate(0 0)", AP.graph(270, 60, 320, 150, t, { dots: 1 })) +
    callout("1", 70, 110, ease(u / .3)) + callout("2", 140, 200, ease(u / .3 - .5)) + callout("3", 300, 50, ease(u / .3 - 1)) + callout("4", 560, 50, ease(u / .3 - 1.5));
};
