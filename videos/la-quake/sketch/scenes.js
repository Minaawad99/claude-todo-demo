window.CHUNKS = [[0.0, 0.2364, 0.4364], [0.0, 0.1711, 0.3158, 0.6184], [0.0, 0.4, 0.7231], [0.0, 0.3889, 0.6852], [0.0, 0.2373, 0.5085, 0.7288], [0.0, 0.4242], [0.0, 0.6129], [0.0, 0.5357], [0.0, 0.2388, 0.5075, 0.7761], [0.0, 0.2093, 0.4186, 0.686], [0.0, 0.2241, 0.4828, 0.7759], [0.0, 0.2568, 0.5541, 0.7027], [0.0, 0.1789, 0.4, 0.5368, 0.7895], [0.0], [0.0, 0.1447, 0.4474, 0.5921], [0.0, 0.2152, 0.4557, 0.7089], [0.0, 0.2766, 0.6809], [0.0, 0.3448, 0.5172, 0.8621], [0.0, 0.1702, 0.5745], [0.0, 0.3393, 0.6964], [0.0, 0.3462, 0.8269], [0.0, 0.2568, 0.5, 0.8108], [0.0, 0.1548, 0.5119, 0.7619], [0.0, 0.3906, 0.7812], [0.0, 0.5312], [0.0, 0.2037, 0.4444, 0.7778], [0.0, 0.3231, 0.4308, 0.6], [0.0, 0.3235, 0.6471, 0.9265], [0.0, 0.2133, 0.4133, 0.7067], [0.0, 0.4364, 0.6182], [0.0, 0.2771, 0.5904, 0.8072], [0.0, 0.1687, 0.3373, 0.5542, 0.747], [0.0, 0.3239, 0.5211, 0.8169], [0.0, 0.375, 0.6375], [0.0, 0.4222, 0.8], [0.0, 0.7083], [0.0, 0.3293, 0.5244, 0.7683], [0.0, 0.5], [0.0, 0.3167, 0.6833]];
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

// ── «The LA earthquake» — shots (English, left to right). Drawings in draw.js (LQ.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds dead still on one drawing for several lines, then flies (eased, ~1.8 s)
// onto the part being talked about and later back out. Life between moves comes from the drawing: rings, waves, the
// blinking tower light, the stress glow, the scrolling seismograph.

// English text: the Latin font, and leader-line labels anchored for left-to-right
function T(text, x, y, sz, col, w, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 700) + ' ' + sz + 'px Noto Sans;fill:' + (col || INK) + '">' + text + '</text>'; }
function label(px, py, lx, ly, text, col, k, sz) {
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; col = col || INK; sz = sz || 20;
  var ex = lerp(px, lx, clamp(k * 1.6)), ey = lerp(py, ly, clamp(k * 1.6)), left = lx < px, tx = lx + (left ? -7 : 7), ty = ly + sz * 0.35;
  var s = '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="3.5" fill="' + INK + '"/><path d="M' + f(px) + ' ' + f(py) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="1.3"/>';
  if (k > 0.55) s += '<g opacity="' + f(clamp((k - 0.55) / 0.3)) + '">' + T(text, tx, ty, sz, col, 700, left ? "end" : "start") + '</g>';
  return s;
}
function tag(text, x, y, k, sz, col) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 30; var w = text.length * sz * .6 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * 1.05) + '" width="' + f(w) + '" height="' + f(sz * 1.65) + '" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>' + T(text, 0, sz * .3, sz, col || INK, 800)); }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.85) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .38, sz, "#fbf8f1", 800)); }
function chunkT(line, c) { var l = LN[line], ch = window.CHUNKS[line]; return l.start + (l.end - l.start) * (ch[c] || 0); }
function blink(t, k) { return Math.sin(t * 2.3 + (k || 0)) > .97 ? .08 : 1; }

// people: a man at home in LA (casual), the tower controller (office shirt + headset)
var GUY = "casual";
function guy(x, y, s, t, face, arms, extra) {
  return PERSON.front(Object.assign({ x: x, y: y, s: s, legs: "stand", breath: .5 + .5 * Math.sin(t * 2), outfit: GUY, head: { tilt: 3 * Math.sin(t * 1.1) },
    face: Object.assign({ eyes: blink(t) }, face || {}), arms: arms || [{ rel: [-10, 70], hand: "relaxed" }, { rel: [10, 70], hand: "relaxed" }] }, extra || {})).svg;
}
function controller(x, y, s, t, face, arms) {
  var p = PERSON.front({ x: x, y: y, s: s, legs: "sit", breath: .5 + .5 * Math.sin(t * 2.2), outfit: { base: "office", colors: { shirt: "#e8eef3", tie: "#4a6f8a" } },
    head: { tilt: 2 * Math.sin(t), turn: .15 }, face: Object.assign({ eyes: blink(t, 1) }, face || {}), arms: arms || [{ rel: [-30, 60], hand: "relaxed" }, { rel: [40, 50], hand: "relaxed" }] });
  return p.svg + LQ.headset(p.joints.head, s);
}

// views (world 640×786)
var MAP = [320, 393, 1], EPI = [LQ.EPI[0] + 40, LQ.EPI[1] - 10, 1.9], LAXV = [LQ.LAX[0] + 10, LQ.LAX[1] + 10, 2.4];
var BLK = [330, 470, 1.05], HYP = [LQ.HYPO[0] + 20, LQ.HYPO[1] - 50, 1.7];
function mapAt(t, o) { return paper() + LQ.map(Object.assign({ t: t }, o || {})); }
function epi(t, k, rings) { var e = LQ.EPI; return (rings ? LQ.rings(e[0], e[1], t, rings, 4) : "") + G('translate(' + f(e[0]) + ' ' + f(e[1]) + ') scale(' + f(pop(k)) + ')', LQ.star(0, 0, 18)); }

// 4 · «At 9:30 a.m., a magnitude 5.0 hit just off Manhattan Beach.»
function clock(x, y, r, t, hh, mm, k) {
  var a1 = (hh % 12 + mm / 60) / 12 * Math.PI * 2, a2 = mm / 60 * Math.PI * 2, s = '<circle r="' + r + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>';
  for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; s += '<path d="M' + f(Math.sin(a) * r * .82) + ' ' + f(-Math.cos(a) * r * .82) + ' L' + f(Math.sin(a) * r * .94) + ' ' + f(-Math.cos(a) * r * .94) + '" stroke="' + INK + '" stroke-width="2.4"/>'; }
  s += '<path d="M0 0 L' + f(Math.sin(a1) * r * .5) + ' ' + f(-Math.cos(a1) * r * .5) + '" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/><path d="M0 0 L' + f(Math.sin(a2) * r * .78) + ' ' + f(-Math.cos(a2) * r * .78) + '" stroke="' + ORANGE + '" stroke-width="3.5" stroke-linecap="round"/><circle r="4" fill="' + INK + '"/>';
  var sec = (t * 6) % (Math.PI * 2); s += '<path d="M0 0 L' + f(Math.sin(sec) * r * .85) + ' ' + f(-Math.cos(sec) * r * .85) + '" stroke="' + ORANGE + '" stroke-width="1.3"/>';
  return iconBox(x, y, r * 2 + 30, s, k);
}
shot(4, still(MAP[0], MAP[1], MAP[2]), function (u, d, t) { return mapAt(t) + clock(540, 110, 52, t, 9, 30, at(u, .1, .3)) + chip("SAT · NOV 28", 540, 210, INK, at(u, .4, .3), 17); });
shot([4, 1], still(MAP[0], MAP[1], MAP[2]), function (u, d, t) { return mapAt(t) + clock(540, 110, 52, t, 9, 30, 1) + epi(t, at(u, 0, .4), 150 * at(u, .2, .6)) + numBox("M5.0", 150, 300, at(u, .3, .3), 30, true); });
shot([4, 2], fly(MAP, EPI, 1.8), function (u, d, t) { return mapAt(t) + epi(t, 1, 150) + label(LQ.MB[0], LQ.MB[1], LQ.MB[0] + 60, LQ.MB[1] + 70, "3.7 mi offshore", ORANGE, at(u, 1.6, .5), 14) + measure(LQ.EPI[0], LQ.EPI[1] + 26, LQ.MB[0], LQ.MB[1] + 26, at(u, 1.3, .6), "", 20); });
// 5 · «About 7 miles under the seafloor.» — the cut through the ground, the depth measured to the star
shot(5, still(BLK[0], BLK[1], BLK[2]), function (u, d, t) {
  var h = LQ.HYPO, B = LQ.BLOCK; return paper() + LQ.block({ t: t }) + LQ.rings(h[0], h[1], t, 60 * at(u, .3, .5), 3) + LQ.star(h[0], h[1], 18 * pop(at(u, .2, .4))) +
    measure(150, B.y0 + 26, 150, h[1], at(u, .6, .8), "") + G("", N("7 mi", 186, (B.y0 + h[1]) / 2 + 10, 34, ORANGE, "start") + T("(12 km)", 188, (B.y0 + h[1]) / 2 + 40, 16, MUTE, 700, "start"), at(u, 1.2, .3)) +
    label(130, B.y0 + 12, 110, B.y0 - 70, "seafloor", BLUE, at(u, .1, .4), 18);
});
// 6 · «LA's biggest quake in 12 years.» — a timeline 2014 → 2026
shot(6, still(320, 393, 1), function (u, d, t) {
  var k = at(u, .2, 1.2), x0 = 90, x1 = 550, s = paper() + '<path d="M' + x0 + ' 420 H' + f(lerp(x0, x1, k)) + '" stroke="' + INK + '" stroke-width="4"/>';
  for (var y = 0; y <= 12; y++) { var x = lerp(x0, x1, y / 12); if (y / 12 <= k + .001) s += '<path d="M' + f(x) + ' 410 V430" stroke="' + INK + '" stroke-width="2.4"/>'; }
  s += LQ.seismo(x0 - 50, 330, 100, 26, t, MUTE) + N("2014", x0, 480, 30, MUTE) + T("La Habra · M5.1", x0, 512, 17, MUTE, 700);
  s += G("", LQ.seismo(x1 - 60, 330, 120, 40, t, ORANGE) + N("2026", x1, 480, 30, ORANGE) + T("Manhattan Beach · M5.0", x1 - 20, 512, 17, ORANGE, 800), at(u, 1.2, .3));
  return s + G("", N("12 years", 320, 280, 58, INK) + T("of no M5 in the LA area", 320, 318, 18, MUTE, 700), at(u, 1.4, .4));
});
// 7 · «So why does LA shake at all?» — a man in LA, puzzled
shot(7, still(320, 393, 1), function (u, d, t) {
  return paper() + G("", LQ.map({ t: t, names: false }), .25) + guy(300, 560, .95, t, { brows: "raised", mouth: "o", look: [.4, -.5] }, [{ rel: [-58, 42], hand: "open", palm: true }, { rel: [58, 42], hand: "open", palm: true }]) +
    G("", T("?", 500, 260, 150, ORANGE, 800), at(u, .2, .3));
});
// 8 · «California sits right on the line between two giant plates of rock.» — the globe, the boundary draws itself
var GR = 2000, GC = [320, 400], GP = GEO.globe(GC[0], GC[1], GR, -119.5, 35.5).project;
function gp(lon, lat) { return GP([lon, lat]); }
var GL = [320, 393, 1], BP = gp(-118.9, 34.6), BEND = [BP[0] + 20, BP[1] + 30, 1.6];
function gCA(o) { return LQ.globeCA(GC[0], GC[1], GR, o); }
function corner(cam, px, py) { return [cam[0] + (px - 320) / cam[2], cam[1] + (py - 393) / cam[2], 1 / cam[2]]; }   // a point fixed on screen, in world units
shot(8, still(GL[0], GL[1], GL[2]), function (u, d, t) { return paper() + gCA({ draw: 0 }).svg; });
shot([8, 1], still(GL[0], GL[1], GL[2]), function (u, d, t) { return paper() + gCA({ draw: at(u, 0, 1.6), la: true }).svg + label(gp(-120.4, 35.9)[0], gp(-120.4, 35.9)[1], gp(-120.4, 35.9)[0] - 110, gp(-120.4, 35.9)[1] + 60, "the line", ORANGE, at(u, 1.2, .5), 22); });
function plates(u, k, t) {
  var a = gp(-124.2, 32.6), b = gp(-115.5, 38.6);
  return tag("PACIFIC PLATE", a[0], a[1], k, 22, BLUE) + tag("NORTH AMERICAN PLATE", b[0] - 20, b[1], at(u, .4, .3), 20, OLIVE);
}
shot([8, 2], still(GL[0], GL[1], GL[2]), function (u, d, t) { return paper() + gCA({ la: true }).svg + plates(u, at(u, 0, .3), t); });
// 9 · «The Pacific Plate grinds northwest, about 2 inches a year, as fast as your nails grow.»
function npArrows(t, k) {   // the Pacific side moves NW, the land side SE: arrows that keep creeping
  var s = "", ph = ((t * .5) % 1) * 24 - 12;
  [[-123.4, 33.6], [-121.9, 31.9], [-125.2, 35.4]].forEach(function (q) { var p = gp(q[0], q[1]); s += arrow(p[0] + 35 - ph * .6, p[1] + 45 - ph, p[0] - 35 - ph * .6, p[1] - 45 - ph, BLUE, 6, k); });
  var p = gp(-116.2, 36.6); return s + arrow(p[0] - 25 + ph * .4, p[1] - 35 + ph * .6, p[0] + 25 + ph * .4, p[1] + 35 + ph * .6, OLIVE, 6, k * .9);
}
shot(9, still(GL[0], GL[1], GL[2]), function (u, d, t) { return paper() + gCA({ la: true }).svg + plates(u, 1, t) + npArrows(t, at(u, .1, .5)); });
shot([9, 2], still(GL[0], GL[1], GL[2]), function (u, d, t) { return paper() + gCA({ la: true }).svg + plates(u, 1, t) + npArrows(t, 1) + numBox("2 in / yr", 170, 250, at(u, 0, .3), 28, true); });
shot([9, 3], still(GL[0], GL[1], GL[2]), function (u, d, t) {
  return paper() + gCA({ la: true }).svg + plates(u, 1, t) + npArrows(t, 1) + numBox("2 in / yr", 170, 250, 1, 28, true) + iconBox(530, 110, 150, G("scale(1.1) translate(0 6)", LQ.nail(.5 + .5 * Math.sin(t * 1.4))), at(u, .1, .3));
});
// 10 · «But near LA, the big fault, the San Andreas, takes a bend.»
shot(10, fly(GL, BEND, 1.8), function (u, d, t) { return paper() + gCA({ la: true }).svg; });
shot([10, 2], still(BEND[0], BEND[1], BEND[2]), function (u, d, t) { var g = gCA({ la: true }), p = g.project([-120.4, 35.9]); return paper() + g.svg + label(p[0], p[1], p[0] + 40, p[1] - 50, "San Andreas", OLIVE, at(u, .1, .5), 15); });
shot([10, 3], still(BEND[0], BEND[1], BEND[2]), function (u, d, t) { var g = gCA({ la: true, bend: true, t: t }), p = g.project([-120.4, 35.9]); return paper() + g.svg + label(p[0], p[1], p[0] + 40, p[1] - 50, "San Andreas", OLIVE, 1, 15) + G("", T("the Big Bend", BP[0] + 10, BP[1] - 58, 17, ORANGE, 800), at(u, .2, .3)); });
// 11 · «So the plates jam, and LA gets squeezed, like a rug shoved against a wall.»
function squeeze(t, k, la) { var w = 6 * Math.sin(t * 5); return arrow(la[0] - 130 - w, la[1] + 70, la[0] - 40, la[1] + 20, ORANGE, 7, k) + arrow(la[0] + 40 + w * 0, la[1] - 120 - w, la[0] + 10, la[1] - 40, ORANGE, 7, k); }
shot(11, still(BEND[0], BEND[1], BEND[2]), function (u, d, t) { var g = gCA({ la: true, bend: true, t: t }); return paper() + g.svg + T("jam", BP[0] - 60, BP[1] - 40, 22, ORANGE, 800); });
shot([11, 1], still(BEND[0], BEND[1], BEND[2]), function (u, d, t) { var g = gCA({ la: true, bend: true, t: t }), la = g.project([-118.3, 34.0]); return paper() + g.svg + squeeze(t, at(u, 0, .5), la) + label(la[0], la[1], la[0] + 50, la[1] + 50, "LA", INK, at(u, .2, .4), 18); });
shot([11, 2], still(BEND[0], BEND[1], BEND[2]), function (u, d, t) {
  var g = gCA({ la: true, bend: true, t: t }), la = g.project([-118.3, 34.0]);
  return paper() + g.svg + squeeze(t, 1, la) + label(la[0], la[1], la[0] + 50, la[1] + 50, "LA", INK, 1, 18) + (function () { var c = corner(BEND, 520, 120); return G("translate(" + f(c[0]) + " " + f(c[1]) + ") scale(" + f(c[2]) + ")", iconBox(0, 0, 230, G("scale(1.3)", LQ.rug(at(u, .3, d), t)), at(u, 0, .3))); })();
});
// 12 · «The rug wrinkles into smaller faults. Top suspect: the Palos Verdes fault, right off the beach.»
shot(12, fly([BEND[0], BEND[1], 1.2], MAP, 1.8), function (u, d, t) { return mapAt(t, { faults: at(u, 1.2, .8) }); });
shot([12, 2], still(MAP[0], MAP[1], MAP[2]), function (u, d, t) { return mapAt(t, { faults: 1, pvHot: true }) + tag("TOP SUSPECT", 470, 690, at(u, .1, .3), 22, ORANGE); });
shot([12, 3], still(MAP[0], MAP[1], MAP[2]), function (u, d, t) { return mapAt(t, { faults: 1, pvHot: true }) + tag("TOP SUSPECT", 470, 690, 1, 22, ORANGE) + label(LQ.M(33.82, -118.385)[0], LQ.M(33.82, -118.385)[1], 470, 610, "Palos Verdes fault", ORANGE, at(u, 0, .5), 17) + epi(t, at(u, .5, .3), 0); });
// 13 · «So what actually happened?» — the cut-away block appears under the coast
shot(13, still(BLK[0], BLK[1], BLK[2]), function (u, d, t) { return paper() + appear(at(u, 0, .7), LQ.block({ t: t })) + G("", T("?", 560, 180, 110, ORANGE, 800), at(u, .4, .3)); });
// 14 · «For years, the rock on both sides was stuck, and the pressure kept building.»
function push2(t, k) { var w = 4 * Math.sin(t * 4); return arrow(30 - w, 500, 120, 500, ORANGE, 7, k) + arrow(610 + w, 470, 520, 470, ORANGE, 7, k); }
function glow(x, y, k, t) { var s = ""; for (var i = 3; i >= 1; i--) s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(i * 22 * k * (1 + .06 * Math.sin(t * 3 + i))) + '" fill="' + ORANGE + '" opacity="' + f(.16 * k) + '"/>'; return s; }
shot(14, still(BLK[0], BLK[1], BLK[2]), function (u, d, t) { return paper() + LQ.block({ t: t }) + label(LQ.HYPO[0], LQ.HYPO[1], 520, 640, "stuck", INK, at(u, .6, .5), 20); });
shot([14, 2], still(BLK[0], BLK[1], BLK[2]), function (u, d, t) { var b = at(u, 0, d + 1.6) * .6; return paper() + LQ.block({ t: t, bend: b }) + push2(t, at(u, 0, .4)) + glow(LQ.HYPO[0], LQ.HYPO[1], b, t) + label(LQ.HYPO[0], LQ.HYPO[1], 520, 640, "stuck", INK, 1, 20); });
shot([14, 3], fly(BLK, HYP, 1.8), function (u, d, t) { var b = .6 + .4 * at(u, 0, d); return paper() + LQ.block({ t: t, bend: b }) + push2(t, 1) + glow(LQ.HYPO[0], LQ.HYPO[1], b, t) + G("", T("pressure", LQ.HYPO[0] + 60, LQ.HYPO[1] - 60, 20, ORANGE, 800, "start"), at(u, 1.4, .3)); });
// 15 · «Then it snapped. One side shoved up and over the other, in a couple of seconds.»
shot(15, still(HYP[0], HYP[1], HYP[2]), function (u, d, t) {
  var k = at(u, .05, .35), h = LQ.HYPO; return paper() + LQ.block({ t: t, bend: 1 - k, slip: k, faultHot: true, shake: (1 - at(u, .4, 1.5)) }) + LQ.rings(h[0], h[1], t, 120, 4, .9) + LQ.star(h[0], h[1], 20 * pop(at(u, 0, .3)));
});
shot([15, 1], fly(HYP, BLK, 1.8), function (u, d, t) {
  var h = LQ.HYPO; return paper() + LQ.block({ t: t, slip: 1, faultHot: true }) + LQ.rings(h[0], h[1], t, 160, 4, .7) + LQ.star(h[0], h[1], 18) + arrow(h[0] + 30, h[1] + 40, h[0] - 10, h[1] - 60, ORANGE, 7, at(u, .3, .5));
});
shot([15, 3], still(BLK[0], BLK[1], BLK[2]), function (u, d, t) {
  var h = LQ.HYPO; return paper() + LQ.block({ t: t, slip: 1, faultHot: true }) + LQ.rings(h[0], h[1], t, 160, 4, .7) + LQ.star(h[0], h[1], 18) + arrow(h[0] + 30, h[1] + 40, h[0] - 10, h[1] - 60, ORANGE, 7, 1) +
    tag("THRUST", 470, 230, at(u, 0, .3), 24, ORANGE) + chip("~2 seconds", 180, 230, INK, at(u, .4, .3), 20);
});
// 16 · «Like a ruler you bend and bend, until it slips.»
shot(16, still(BLK[0], BLK[1], BLK[2]), function (u, d, t) {
  var l = LN[16], k = clamp((t - l.start) / ((l.end - l.start) * .62)), sn = clamp((t - (l.start + (l.end - l.start) * .62)) / .8);
  return paper() + LQ.block({ t: t, slip: 1 }) + iconBox(320, 190, 230, G("scale(1.25)", LQ.ruler(k, sn)), at(u, 0, .3));
});
// 17 · «That jolt raced out as waves, and the whole coast felt it.»
shot(17, fly(BLK, [BLK[0], BLK[1], .8], 1.8), function (u, d, t) { var h = LQ.HYPO; return paper() + LQ.block({ t: t, slip: 1, houseShake: 1 - at(u, 0, d + 1) }) + LQ.rings(h[0], h[1], t, 300, 5, .8, BLUE) + LQ.star(h[0], h[1], 18); });
shot([17, 2], still(MAP[0], MAP[1], MAP[2]), function (u, d, t) { return mapAt(t) + epi(t, 1, 0) + LQ.rings(LQ.EPI[0], LQ.EPI[1], t, 520, 6, .45, BLUE) + chip("26,916 \"I felt it\" reports (USGS)", 330, 720, INK, at(u, .2, .3), 20); });
// 18 · «At LAX, ceiling tiles fell and glass shattered.»
shot(18, fly(MAP, LAXV, 1.6), function (u, d, t) { return mapAt(t) + epi(t, 1, 0) + LQ.rings(LQ.EPI[0], LQ.EPI[1], t, 520, 6, .45, BLUE); });
shot([18, 1], still(320, 393, 1), function (u, d, t) { var l = LN[18]; return LQ.terminal(t, clamp((t - chunkT(18, 1)) / (l.end - chunkT(18, 1) + .8))); });
// 21 · «And no plane lands until crews check the runway for cracks. So, go around.»
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + LQ.runway(t, { truck: 80 + 60 * u, crack: true }) + G("", T("RUNWAY CLOSED", 320, 520, 26, ORANGE, 800), at(u, .2, .3)); });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return paper() + LQ.runway(t, { truck: 160 + 60 * u, crack: true }) + inset(330, 400, 110, G("scale(2.8) translate(-332 -612)", LQ.runway(t, { crack: true })), at(u, .1, .3)) + label(330, 515, 470, 560, "cracks?", ORANGE, at(u, .5, .4), 20); });
shot([21, 3], still(320, 393, 1), function (u, d, t) {
  var k = clamp(u / 1.5), x = lerp(600, 120, k), y = k < .25 ? lerp(480, 540, k / .25) : lerp(540, 250, Math.pow((k - .25) / .75, 1.3)), r = k < .25 ? -3 : lerp(-3, 14, clamp((k - .25) / .2));
  return paper() + LQ.runway(t, { truck: 300, crack: true }) + LQ.plane(x, y, .95, r, { gear: k < .4 }) + chip("GO AROUND", 470, 130, ORANGE, at(u, .1, .3), 24);
});
// 24 · «So how strong is a five, really?» — the seismograph
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + '<rect x="60" y="230" width="520" height="240" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + LQ.seismo(70, 350, 500, 80, t) + bigNum("5", "how strong?", 320, 620, at(u, .1, .3), ORANGE, 96); });
// 25 · «Every step up the scale is about 32 times more energy.» — squares: area = energy
function steps(u, n) {
  var s = "", base = 520, xs = [90, 170, 330], sides = [8, 45, 256], names = ["M5", "M6", "M7"];
  for (var i = 0; i < n; i++) s += appear(at(u, i * .5, .4), LQ.esq(xs[i], base, sides[i], i === 0 ? ORANGE : i === 1 ? "#d98a4a" : "#e8b48a", names[i], 22));
  return s;
}
shot(25, still(320, 393, 1), function (u, d, t) { return paper() + steps(u, 1) + LQ.seismo(60, 160, 520, 20, t, MUTE); });
shot([25, 2], still(320, 393, 1), function (u, d, t) { return paper() + steps(u + 1, 3) + G("", N("×32", 140, 380, 34, ORANGE) + N("×32", 320, 220, 34, ORANGE), at(u, .4, .3)); });
shot([25, 3], still(320, 393, 1), function (u, d, t) { return paper() + steps(9, 3) + N("×32", 140, 380, 34, ORANGE) + N("×32", 320, 220, 34, ORANGE) + G("", T("energy = area", 470, 640, 20, MUTE, 700), at(u, .1, .3)); });
// 26 · «The Northridge quake in '94 was a 6.7. Around 350 times stronger.»
shot(26, still(320, 393, 1), function (u, d, t) { return paper() + LQ.esq(60, 600, 10, ORANGE, "", 0) + T("M5.0", 66, 640, 18, ORANGE, 800) + G("", tag("NORTHRIDGE · 1994", 360, 150, 1, 22, INK), at(u, .2, .3)); });
shot([26, 2], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, 1.2); return paper() + LQ.esq(60, 600, 10, ORANGE, "", 0) + T("M5.0", 66, 640, 18, ORANGE, 800) + tag("NORTHRIDGE · 1994", 360, 150, 1, 22, INK) + LQ.esq(190, 600, 10 + 177 * k, "#d98a4a", "", 0) + G("", N("M6.7", 290, 640, 26, INK), at(u, .8, .3)); });
shot([26, 3], still(320, 393, 1), function (u, d, t) { return paper() + LQ.esq(60, 600, 10, ORANGE, "", 0) + T("M5.0", 66, 640, 18, ORANGE, 800) + tag("NORTHRIDGE · 1994", 360, 150, 1, 22, INK) + LQ.esq(190, 600, 187, "#d98a4a", "", 0) + N("M6.7", 290, 640, 26, INK) + N("×" + count(350, at(u, 0, 1)), 500, 330, 54, ORANGE); });
// 27 · «A lot of people think magnitude is how hard your house shakes. Nope.»
shot(27, still(320, 393, 1), function (u, d, t) { return paper() + '<path d="M-100 640 H740" stroke="' + INK + '" stroke-width="2.4"/>' + LQ.house(200, 640, 1.4, 3 * Math.sin(t * 22)) + guy(470, 640, .9, t, { brows: "worried", mouth: "open", eyes: 1.25 }, [{ rel: [-95, 12], hand: "point", straight: true }, { rel: [12, 70], hand: "relaxed" }]) + T("≈ shaking?", 320, 160, 30, INK, 800); });
shot([27, 3], still(320, 393, 1), function (u, d, t) { return paper() + '<path d="M-100 640 H740" stroke="' + INK + '" stroke-width="2.4"/>' + LQ.house(200, 640, 1.4, 3 * Math.sin(t * 22)) + guy(470, 640, .9, t, { brows: "raised", mouth: "o" }) + T("≈ shaking?", 320, 160, 30, INK, 800) + cross(320, 150, 1.3, at(u, 0, .5)); });
// 28 · «It's the energy at the source. What you feel depends on distance and depth.»
shot(28, still(BLK[0], BLK[1], BLK[2]), function (u, d, t) { var h = LQ.HYPO; return paper() + LQ.block({ t: t, slip: 1 }) + glow(h[0], h[1], 1, t) + LQ.star(h[0], h[1], 18) + label(h[0], h[1], 520, 650, "the energy", ORANGE, at(u, .1, .5), 20); });
shot([28, 2], fly(BLK, [330, 330, .62], 1.8), function (u, d, t) {
  var h = LQ.HYPO; return paper() + LQ.block({ t: t, slip: 1, house: false }) + LQ.rings(h[0], h[1], t, 420, 5, .6, BLUE) + LQ.star(h[0], h[1], 18) +
    P("M560 330 L630 284 L1010 284 L940 330 Z", "#c2c48e", 2) + LQ.house(470, 300, .7, 5 * Math.sin(t * 24)) + LQ.house(840, 300, .7, 1.2 * Math.sin(t * 24)) + G("", T("near: strong", 470, 170, 24, ORANGE, 800) + T("far: weak", 840, 170, 24, BLUE, 800), at(u, 1.2, .4)) +
    measure(110, 356, 110, h[1], at(u, 1.4, .6), "") + G("", T("depth", 40, (356 + h[1]) / 2, 22, BLUE, 800), at(u, 1.8, .3));
});
// 31 · «So basically: plates grind, LA gets squeezed, the rock snaps, and the ground rings.»
shot(31, still(GL[0], GL[1], GL[2]), function (u, d, t) { return paper() + gCA({ la: true }).svg + npArrows(t, 1) + callout("1", gp(-123.4, 33.6)[0] + 60, gp(-123.4, 33.6)[1], at(u, .4, .3), 22); });
shot([31, 2], still(GL[0], GL[1], GL[2]), function (u, d, t) { var g = gCA({ la: true, bend: true, t: t }), la = g.project([-118.3, 34.0]); return paper() + g.svg + npArrows(t, 1) + squeeze(t, 1, la) + callout("1", gp(-123.4, 33.6)[0] + 60, gp(-123.4, 33.6)[1], 1, 22) + callout("2", la[0] + 60, la[1] + 40, at(u, 0, .3), 22); });
shot([31, 3], still(BLK[0], BLK[1], BLK[2]), function (u, d, t) { var h = LQ.HYPO; return paper() + LQ.block({ t: t, slip: at(u, .1, .3), faultHot: true }) + LQ.star(h[0], h[1], 18) + callout("3", h[0] + 50, h[1], at(u, .2, .3), 22); });
shot([31, 4], still(BLK[0], BLK[1], BLK[2]), function (u, d, t) { var h = LQ.HYPO; return paper() + LQ.block({ t: t, slip: 1, faultHot: true, houseShake: .6 }) + LQ.rings(h[0], h[1], t, 260, 5, .7, BLUE) + LQ.star(h[0], h[1], 18) + callout("3", h[0] + 50, h[1], 1, 22) + callout("4", 520, 230, at(u, 0, .3), 22); });
// 32 · «And the craziest part? On the radio, a controller guessed it was a 7.5.» — the tower cab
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
shot(32, still(320, 393, 1), function (u, d, t) { return cab(t, 1, false); });
shot([32, 1], still(320, 393, 1), function (u, d, t) { return cab(t, 1, false) + chip("ON THE RADIO", 320, 110, INK, at(u, 0, .3), 20); });
shot([32, 3], still(320, 393, 1), function (u, d, t) { return cab(t, 1, true) + chip("ON THE RADIO", 320, 110, INK, 1, 20) + numBox("7.5?", 500, 250, at(u, .2, .3), 40); });
// 33 · the real clip: «We probably just had about like a 7.5 earthquake.» — REC card over the cab
function recBar(t, k, txt) {
  var s = '<rect x="20" y="20" width="600" height="64" rx="6" fill="#1b1d22" stroke="' + INK + '" stroke-width="2"/><circle cx="52" cy="52" r="10" fill="' + (Math.sin(t * 6) > 0 ? "#e0453a" : "#7a2a24") + '"/>';
  s += T("REAL ATC AUDIO", 76, 48, 19, "#fbf8f1", 800, "start") + T(txt, 76, 72, 14, "#c6c6c0", 600, "start");
  for (var i = 0; i < 14; i++) { var h = 6 + 22 * Math.abs(Math.sin(t * 9 + i * 1.7) * Math.sin(t * 3.1 + i)); s += '<rect x="' + (470 + i * 10) + '" y="' + f(52 - h / 2) + '" width="6" height="' + f(h) + '" fill="' + ORANGE + '"/>'; }
  return G("", s, k);
}
shot(33, still(320, 393, 1), function (u, d, t) { return cab(t, 1, true) + numBox("7.5?", 500, 250, 1, 40) + recBar(t, at(u, 0, .3), "LAX TOWER · 133.9 · NOV 28, 2026 · 9:31 A.M."); });
// 34 · «That would've been over 5,000 times stronger.»
shot(34, still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1.4); return paper() + LQ.esq(50, 690, 6.4, ORANGE, "", 0) + T("M5.0", 50, 726, 16, ORANGE, 800, "start") + LQ.esq(110, 690, 6.4 + 473.6 * k, "#e8b48a", "", 0) + G("", N("M7.5", 345, 726, 26, INK), at(u, 1, .3)); });
shot([34, 1], still(320, 393, 1), function (u, d, t) { return paper() + LQ.esq(50, 690, 6.4, ORANGE, "", 0) + T("M5.0", 50, 726, 16, ORANGE, 800, "start") + LQ.esq(110, 690, 480, "#e8b48a", "", 0) + N("M7.5", 345, 726, 26, INK) + N("×" + count(5600, at(u, 0, 1.1)), 350, 450, 72, ORANGE); });

// ── v2: more of the real radio (the user's ask): the radar going dark, the runway checks, the aftershocks, the joke ──
function scope(t, dark) {   // a radar scope: rings, a turning sweep, blips; dark 0..1 = the picture dies
  var a = t * 2.4, s = '<circle r="70" fill="#1f3a2c" stroke="' + INK + '" stroke-width="3"/>';
  for (var r = 20; r <= 60; r += 20) s += '<circle r="' + r + '" fill="none" stroke="#5fae7a" stroke-width="1" opacity=".5"/>';
  s += '<path d="M0 0 L' + f(Math.cos(a) * 66) + ' ' + f(Math.sin(a) * 66) + ' A66 66 0 0 0 ' + f(Math.cos(a - .6) * 66) + ' ' + f(Math.sin(a - .6) * 66) + ' Z" fill="#7cf29a" opacity=".35"/>';
  [[20, -30], [-35, 10], [40, 25], [-10, 45]].forEach(function (b, i) { s += '<circle cx="' + b[0] + '" cy="' + b[1] + '" r="3.5" fill="#b8ffcb" opacity="' + f(.4 + .6 * Math.abs(Math.sin(t * 2 + i))) + '"/>'; });
  s += '<circle r="70" fill="#111" opacity="' + f(clamp(dark) * (.85 + .1 * Math.sin(t * 30))) + '"/>';
  if (dark > .5) s += T("NO RADAR", 0, 6, 15, ORANGE, 800);
  return s;
}
shot(19, still(320, 393, 1), function (u, d, t) { return cab(t, 1, false) + iconBox(520, 200, 170, scope(t, at(u, 1.4, .8)), at(u, 0, .3)) + chip("+6 MIN", 150, 120, INK, at(u, .2, .3), 20); });
shot(20, still(320, 393, 1), function (u, d, t) { return cab(t, 1, false) + iconBox(520, 200, 170, scope(t, 1), 1) + recBar(t, at(u, 0, .3), "LAX GROUND · 9:36 A.M."); });
shot(22, still(320, 393, 1), function (u, d, t) {
  var k = clamp(u / 3.5); return paper() + LQ.runway(t, { truck: 200 + 70 * u, crack: true }) + LQ.plane(lerp(200, -80, k), lerp(240, 120, k), .8, 14, {}) + recBar(t, at(u, 0, .3), "LAX TOWER → ALASKA 412 · 9:31 A.M.");
});
shot(23, still(320, 393, 1), function (u, d, t) {
  return paper() + LQ.runway(t, { truck: 360 + 120 * at(u, .2, 2.5) }) + chip("+10 MIN", 150, 140, INK, at(u, .1, .3), 20) + chip("RUNWAY OPEN", 420, 470, OLIVE, at(u, 1.2, .3), 24) + check(560, 400, .9, at(u, 1.6, .4), OLIVE);
});
function after(t, n, k) {   // aftershocks: small stars round the epicentre under Santa Monica Bay
  var s = "", e = LQ.EPI; for (var i = 0; i < n; i++) { var a = hash(i + 3) * 6.28, r = 14 + hash(i + 7) * 46; s += G("translate(" + f(e[0] + Math.cos(a) * r) + " " + f(e[1] + Math.sin(a) * r * .8) + ") scale(" + f(pop(clamp(k - i * .08)) * .5) + ")", LQ.star(0, 0, 14, "#e8b48a")); }
  return s;
}
shot(29, still(EPI[0], EPI[1], EPI[2]), function (u, d, t) { var e = LQ.EPI; return mapAt(t) + epi(t, 1, 0) + LQ.rings(e[0] - 18, e[1] + 10, t, 70, 3, .8) + G("translate(" + f(e[0] - 18) + " " + f(e[1] + 10) + ") scale(" + f(pop(at(u, .4, .4)) * .7) + ")", LQ.star(0, 0, 14, "#d98a4a")); });
// the real store footage (security cam, Boccatos Groceries, Hermosa Beach, during the 11:41 aftershock, from the RUPTURE
// video the user sent) is laid into this dark window after the render: world 20,214 600×338 at still(320,393,1)
function footWin(t, k, top, sub) {
  return G("", '<rect x="14" y="208" width="612" height="350" fill="#1b1d22" stroke="' + INK + '" stroke-width="3"/>' + T(top, 320, 190, 19, ORANGE, 800) + T(sub, 320, 590, 15, MUTE, 700), k);
}
shot([29, 1], still(320, 393, 1), function (u, d, t) { return paper() + footWin(t, 1, "REAL FOOTAGE · THE 11:41 A.M. AFTERSHOCK", "Security cam, Boccatos Groceries, Hermosa Beach · via RUPTURE") + chip("M4.5", 320, 680, ORANGE, at(u, .3, .3), 26); });
shot(30, still(320, 393, 1), function (u, d, t) { return paper() + footWin(t, 1, "REAL FOOTAGE · THE 11:41 A.M. AFTERSHOCK", "Security cam, Boccatos Groceries, Hermosa Beach · via RUPTURE") + chip("M4.5", 320, 680, ORANGE, 1, 26) + recBar(t, at(u, 0, .3), "LAX TOWER → DELTA 867 · 11:44 A.M."); });
shot([30, 2], still(EPI[0], EPI[1], EPI[2]), function (u, d, t) { var c = corner(EPI, 320, 700); return mapAt(t) + after(t, 10, at(u, .1, 2.5)) + epi(t, 1, 0) + recBar2(t, 1, "LAX TOWER → DELTA 867 · 11:44 A.M.", EPI) +
  G("translate(" + f(c[0]) + " " + f(c[1]) + ") scale(" + f(c[2]) + ")", chip("89 aftershocks by Saturday night (USGS)", 0, 0, INK, at(u, .6, .3), 20)); });
function recBar2(t, k, txt, cam) { var c = corner(cam, 0, 0); return G("translate(" + f(c[0]) + " " + f(c[1]) + ") scale(" + f(c[2]) + ")", recBar(t, k, txt)); }
shot(35, still(320, 393, 1), function (u, d, t) { return cab(t, 1, false, { mouth: "smile", eyes: blink(t, 1) }); });
shot(36, still(320, 393, 1), function (u, d, t) {   // the frame stays still (the user's rule); only little shake marks by the windows
  var sh = ""; [[40, 140], [600, 140], [40, 360], [600, 360]].forEach(function (q, i) { var o = 3 * Math.sin(t * 14 + i); sh += '<path d="M' + f(q[0] + o) + ' ' + (q[1] - 18) + ' q-8 9 0 18 t0 18" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>'; });
  return cab(t, 1, false, { mouth: "grin", eyes: blink(t, 1) }) + G("", sh, at(u, .3, .3)) + recBar(t, at(u, 0, .3), "LAX TOWER · NOV 28, 2026");
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
// the footage window on the hook card (introArt units 608×660; the real LAX live-camera video is laid in here after the
// render by ffmpeg, at canvas 35,256 290×163 → 1080p 105,768 870×489): a dark screen, the REC bar under it
SCENE.intro = function (svg, t, li) {
  var s = "";
  if (li <= 1) {
    s += '<rect x="10" y="36" width="588" height="334" fill="#1b1d22" stroke="' + INK + '" stroke-width="3"/>';
    s += '<g transform="translate(-6 352)">' + recBar(t, 1, li === 0 ? "LAX TOWER → DELTA 1972 · 9:30 A.M." : "AIRLINE VIDEOS LIVE · LAX · NOV 28, 2026").replace(/<g>|<\/g>/g, "") + '</g>';
    s += T(li === 0 ? "REAL FOOTAGE + AUDIO" : "REAL FOOTAGE", 304, 28, 15, ORANGE, 800);
  } else {   // line 2: the seafloor jumped — the map with the star and the rings
    var k = ease((t - LN[2].start) / .5);
    s += '<g opacity="' + f(k) + '"><clipPath id="imap"><rect x="10" y="20" width="588" height="560"/></clipPath><g clip-path="url(#imap)"><g transform="translate(-60 -40) scale(1.05)">' + LQ.map({ t: t }) + LQ.rings(LQ.EPI[0], LQ.EPI[1], t, 200, 4, .8) + LQ.star(LQ.EPI[0], LQ.EPI[1], 20) + '</g></g>' +
      '<rect x="10" y="20" width="588" height="560" fill="none" stroke="' + INK + '" stroke-width="2.4"/></g>';
  }
  return s;
};
SCENE.bumper = function (u, t) { return '<rect x="0" y="0" width="180" height="200" fill="#fbf8f1"/>' + LQ.seismo(10, 112, 160, 40, t, ORANGE) + '<path d="M10 150 H170" stroke="' + INK + '" stroke-width="1.5"/>'; };
SCENE.outro = function (svg, u, t) {
  var h = LQ.HYPO;
  return '<g transform="translate(110 -150) scale(.62)">' + LQ.block({ t: t, slip: 1, faultHot: true }) + LQ.rings(h[0], h[1], t, 140, 4, .6, BLUE) + LQ.star(h[0], h[1], 18) + arrow(h[0] + 30, h[1] + 40, h[0] - 10, h[1] - 60, ORANGE, 7, 1) + '</g>' +
    callout("1", 140, 190, ease(u / .3)) + callout("2", 470, 110, ease(u / .3 - .5)) + callout("3", 430, 230, ease(u / .3 - 1)) + callout("4", 300, 200, ease(u / .3 - 1.5));
};
