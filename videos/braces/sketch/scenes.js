window.CHUNKS = [[0.0, 0.4545], [0.0, 0.4444], [0.0, 0.6522], [0.0, 0.4194], [0.0, 0.1008, 0.2185, 0.3277, 0.437, 0.563, 0.6471, 0.7731, 0.8739], [0.0, 0.4242], [0.0, 0.1507, 0.3014, 0.5342, 0.6575, 0.8219], [0.0, 0.1613, 0.3118, 0.5376, 0.6667, 0.7849], [0.0], [0.0, 0.2333, 0.4333, 0.6333, 0.8333], [0.0, 0.0938, 0.2083, 0.3333, 0.4375, 0.6458, 0.8333], [0.0, 0.4865, 0.7297], [0.0, 0.4667], [0.0, 0.1667, 0.3333, 0.5303, 0.803], [0.0, 0.3889, 0.6111, 0.8889], [0.0, 0.1724, 0.4483, 0.7931], [0.0, 0.4359, 0.7692], [0.0, 0.32, 0.66], [0.0, 0.1972, 0.3944, 0.5775, 0.7887], [0.0, 0.2188, 0.5625, 0.7969], [0.0, 0.1642, 0.3134, 0.5373, 0.8358], [0.0, 0.2, 0.4182, 0.6727], [0.0, 0.1071, 0.3571, 0.5, 0.7024, 0.8452], [0.0, 0.25, 0.5156, 0.6719, 0.9531], [0.0, 0.2321, 0.4821, 0.6964], [0.0, 0.1471, 0.2941, 0.4706, 0.5882, 0.7353, 0.8824], [0.0, 0.1809, 0.3617, 0.5532, 0.734, 0.8936], [0.0], [0.0, 0.6304]];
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

// ── Rough.js: the hand-drawn pen (lib/rough.min.js, MIT; build.py always loads it) ─────────────────────────────
// For a scene that should feel drawn by hand. Each shape gets a fixed seed (from its own arguments unless o.seed is
// given), so it looks the same in every frame and the render stays deterministic. Results are cached.
//   rRect(x, y, w, h, o) · rPath(d, o) · rLine(x1, y1, x2, y2, o) · rCircle(cx, cy, diameter, o) · rEllipse(cx, cy, w, h, o) · rPoly(pts, o)
//   o: the Rough.js options (stroke, strokeWidth, fill, fillStyle "hachure" | "cross-hatch" | "zigzag" | "solid" | "dots",
//      hachureGap, hachureAngle, fillWeight, roughness ~1–2.5, bowing) and k (0..1): the pen draws the shape in.
var ROUGH_G = null, ROUGH_CACHE = {};
function roughShape(kind, args, o) {
  if (!window.rough) return "";
  ROUGH_G = ROUGH_G || rough.generator();
  o = o || {};
  var k = o.k == null ? 1 : clamp(o.k); if (k <= 0) return "";
  var opt = Object.assign({ stroke: INK, strokeWidth: 2, roughness: 1.6 }, o); delete opt.k;
  var key = kind + JSON.stringify(args) + JSON.stringify(opt), paths = ROUGH_CACHE[key];
  if (!paths) {
    if (opt.seed == null) { var h = 7; for (var i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) % 2147483; opt.seed = 1 + h; }
    paths = ROUGH_CACHE[key] = ROUGH_G.toPaths(ROUGH_G[kind].apply(ROUGH_G, args.concat([opt])));
  }
  var dash = k < 1 ? ' pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + (1 - k).toFixed(4) + '"' : "";
  return paths.map(function (p) {
    return '<path d="' + p.d + '" stroke="' + p.stroke + '" stroke-width="' + p.strokeWidth + '" fill="' + (p.fill || "none") + '"' +
      (p.fill && p.fill !== "none" ? ' fill-opacity="' + k.toFixed(3) + '"' : dash) + ' stroke-linecap="round" stroke-linejoin="round"/>';
  }).join("");
}
function rRect(x, y, w, h, o) { return roughShape("rectangle", [x, y, w, h], o); }
function rPath(d, o) { return roughShape("path", [d], o); }
function rLine(x1, y1, x2, y2, o) { return roughShape("line", [x1, y1, x2, y2], o); }
function rCircle(cx, cy, d, o) { return roughShape("circle", [cx, cy, d], o); }
function rEllipse(cx, cy, w, h, o) { return roughShape("ellipse", [cx, cy, w, h], o); }
function rPoly(pts, o) { return roughShape("polygon", [pts], o); }

// ── «إزاي التقويم بيحرّك سنانك؟» — shots. Drawings in draw.js (BR.*), people from the shared person kit, the three
// analogies (the sofa, the pole in the sand, the rubber band) with the hand-drawn pen (rough*, Rough.js).
// Camera: the «طب إزاي؟» move: the frame holds dead still on one drawing, then flies (~1.8 s) in onto the part being
// talked about and later back out. Calm life only on what is being said: the wire's glow, the cells at work, the fibres.
var TC = [320, 445, 1], RS = [392, 500, 1.9], LS = [250, 500, 1.9], NK = [320, 330, 1.6], AR = [320, 450, 1], BR8 = [320, 330, 1.35];
var DOC = { outfit: "doctor" };
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 15 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-20" width="' + w + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 9, 22, "#fbf8f1", 800)); }
function numUnit(num, unit, x, y, k, sz) {   // a number and its unit as separate runs (Noto Serif digits are LTR): the number on the right, read first
  k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 32; var nw = num.length * sz * .62, uw = unit.length * sz * .42, w = nw + uw + sz * 1.1;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .9) + '" width="' + f(w) + '" height="' + f(sz * 1.45) + '" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>' +
    N(num, w / 2 - sz * .35 - nw / 2, sz * .3, sz, ORANGE) + T(unit, -w / 2 + sz * .35 + uw / 2, sz * .22, sz * .68, INK, 800));
}
function tc(o) { return BR.toothCut(o); }
function ar(o) { return BR.arch(o); }
function blink(t, ph) { return ((t + (ph || 0)) * 1000) % 3400 < 130 ? .05 : 1; }
// the doctor (person kit, lab coat): stands at hx, points a straight arm at [px,py]
function doctor(hx, fl, s, t, pt, face) {
  var y = fl - 210 * s, o = Object.assign({ x: hx, y: y, s: s, legs: "stand", breath: (Math.sin(t * 1.7) + 1) / 2,
    head: { tilt: 1.5 * Math.sin(t * .9), turn: pt ? .3 : 0 }, face: Object.assign({ eyes: blink(t), brows: "neutral", mouth: "smile", look: pt ? [.7, -.2] : [0, 0] }, face || {}),
    arms: [{ to: [hx - 50 * s, y + 60 * s], hand: "relaxed", bend: 1 }, pt ? { to: pt, straight: true, hand: "point" } : { to: [hx + 50 * s, y + 60 * s], hand: "relaxed", bend: -1 }] }, DOC);
  return PERSON.front(o).svg;
}
function face(x, y, sz, fc, k, extra) {   // a face in a framed box (iconBox look): it breathes and blinks
  return iconBox(x, y, sz, '<clipPath id="fc' + (++CLIPN) + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#fc' + CLIPN + ')">' +
    PERSON.head([0, sz * .08 + 2 * Math.sin(window.__t * 1.6)], sz / 80, 2 * Math.sin(window.__t * 1.1), { face: Object.assign({}, fc, { eyes: blink(window.__t) * (fc.eyes || 1) }) }, PERSON.colors) + (extra || "") + '</g>', k);
}

// 4 · the rule: a tooth isn't glued into the bone, it hangs in it by a ligament about 0.2 mm thick
shot(4, still(TC[0], TC[1], TC[2]), function (u, d, t) { return paper() + appear(at(u, 0, .6), tc({ bracket: false, wire: false, dx: 2.2 * Math.sin(t * 1.6) })); });
shot([4, 2], fly(TC, [320, 430, 1.25], 1.8), function (u, d, t) { return paper() + tc({ bracket: false, wire: false, dx: 2.2 * Math.sin(t * 1.6) }) + chip("قاعدة", 320, 110, ORANGE, at(u, 0, .3)) + label(180, 600, 150, 690, "العضم", INK, at(u, 1.9, .4), 13) + label(440, 330, 520, 250, "اللثة", INK, at(u, 2.5, .4), 13); });
shot([4, 4], still(320, 430, 1.25), function (u, d, t) { return paper() + tc({ bracket: false, wire: false, dx: 2.2 * Math.sin(t * 1.6) }) + tag("مش لازقة", 320, 110, at(u, 0, .3), 26) + cross(500, 560, .7, at(u, .5, .5)); });
shot([4, 6], fly([320, 430, 1.25], RS, 1.8), function (u, d, t) { return paper() + tc({ bracket: false, wire: false, pdl: at(u, .6, .6) }); });
shot([4, 7], still(RS[0], RS[1], RS[2]), function (u, d, t) {
  var r = BR.rootEdge(320, 1)[6];
  return paper() + tc({ bracket: false, wire: false, pdl: 1 }) + label(r[0] + 4, r[1], 470, r[1] - 70, "الرباط", BLUE, at(u, 0, .4), 13) + measure(r[0] - 4, r[1] + 30, r[0] + 12, r[1] + 30, at(u, .8, .4), "0.2 ملّي", 10);
});

// 5 · «why do teeth come in crooked at all?»
shot(5, fly(RS, AR, 1.8), function (u, d, t) { return paper() + appear(at(u, .6, .6), ar({ k: 0, brackets: 0, wire: 0 })) + G("", tc({ bracket: false, wire: false, pdl: 1 }), 1 - at(u, 0, .7)) + T("؟", 540, 210, 120, ORANGE, 800); });
// 6 · a small jaw, too small for the teeth, so they crowd… like five people on a three-seat sofa (hand-drawn)
shot(6, fly(AR, [320, 400, 1.3], 1.8), function (u, d, t) { return paper() + ar({ k: 0, brackets: 0, wire: 0, crowd: at(u, .2, 1.2) }) + measure(70, 690, 570 - 160 * at(u, .2, 1.2), 690, 1, "الفك", 12) + label(320, 400, 470, 180, "الفك صغير", ORANGE, at(u, 1.6, .4), 13); });
shot([6, 3], still(320, 400, 1.3), function (u, d, t) { return paper() + ar({ k: 0, brackets: 0, wire: 0, crowd: 1 }) + arrow(70, 200, 200, 200, ORANGE, 5, at(u, 0, .5)) + arrow(570, 200, 440, 200, ORANGE, 5, at(u, 0, .5)); });
function sofa(u, t) {   // a three-seat sofa (hand-drawn pen) with five people of the kit squeezed on it
  var FL = 640, S = .62, SY = FL - 114 * S, s = rRect(60, 380, 520, 200, { fill: "#8d9256", fillStyle: "hachure", hachureGap: 9, roughness: 1.8 }) +
    rRect(40, 470, 60, 170, { fill: "#a3a86a", fillStyle: "solid" }) + rRect(540, 470, 60, 170, { fill: "#a3a86a", fillStyle: "solid" }) + rRect(90, 520, 460, 70, { fill: "#a3a86a", fillStyle: "solid" }) +
    rLine(243, 524, 243, 586) + rLine(396, 524, 396, 586) + rLine(30, FL, 610, FL, { strokeWidth: 2.4 });
  var X = [130, 225, 320, 415, 510];
  X.forEach(function (hx, i) {
    var k = at(u, .15 * i, .4); if (k <= 0) return;
    var sq = (i === 0 || i === 4) ? 1 : 0, lean = (i - 2) * 3;
    s += G("", PERSON.front({ x: hx, y: SY, s: S, legs: "sit", lean: lean, outfit: ["casual", "home", "office", "casual", "home"][i],
      head: { tilt: (i - 2) * 4 + 1.5 * Math.sin(t * 1.2 + i), turn: 0 }, breath: (Math.sin(t * 1.7 + i) + 1) / 2,
      face: { eyes: blink(t, i * .7), brows: sq ? "worried" : "neutral", mouth: sq ? "frown" : "neutral" },
      arms: [{ to: [hx - 26 * S, SY + 4 * S], hand: "relaxed", bend: 1, rot: 70 }, { to: [hx + 26 * S, SY + 4 * S], hand: "relaxed", bend: -1, rot: 110 }] }).svg, k);
  });
  return s;
}
shot([6, 4], still(320, 470, 1), function (u, d, t) { return paper() + sofa(u, t) + chip("كنبة لـ3", 320, 250, INK, at(u, .2, .3)); });
shot([6, 5], still(320, 470, 1), function (u, d, t) { return paper() + sofa(9, t) + chip("كنبة لـ3", 320, 250, INK, 1) + N("5", 150, 300, 60, ORANGE) + cross(470, 280, .8, at(u, .2, .5)); });

// 7 · or a habit: thumb sucking, breathing through the mouth, a baby tooth lost early and its neighbour tilts in
function thumbFace(k) { var t = window.__t; return face(170, 190, 200, { mouth: "o", eyes: .8 }, k, PERSON.hand([22, 82], -Math.PI / 2 - .25, "fist", 1, 1.9)); }
function airFace(k) { var t = window.__t, a = ""; for (var i = 0; i < 3; i++) { var w = (t * .8 + i / 3) % 1; a += '<path d="M' + f(-4 + w * 40) + ' ' + f(30 + i * 10 - 10) + ' q10 -6 20 0" stroke="' + BLUE + '" stroke-width="3" fill="none" opacity="' + Math.sin(w * Math.PI).toFixed(2) + '"/>'; } return face(470, 190, 200, { mouth: "open", eyes: .9, brows: "neutral" }, k, a); }
shot(7, still(AR[0], AR[1], AR[2]), function (u, d, t) { return paper() + ar({ k: 0, brackets: 0, wire: 0 }) + thumbFace(at(u, .5, .3)); });
shot([7, 2], still(AR[0], AR[1], AR[2]), function (u, d, t) { return paper() + ar({ k: 0, brackets: 0, wire: 0 }) + thumbFace(1) + airFace(at(u, 0, .3)); });
shot([7, 3], still(AR[0], AR[1], AR[2]), function (u, d, t) { return paper() + ar({ k: .6, brackets: 0, wire: 0, gap: 3, ghostGap: true, tilt: 0 }) + iconBox(320, 150, 130, BR.babyTooth(0, 10, 1.4) + T("لبني", 0, 56, 18, INK, 800), at(u, 0, .3)); });
shot([7, 5], still(AR[0], AR[1], AR[2]), function (u, d, t) { return paper() + ar({ k: .6, brackets: 0, wire: 0, gap: 3, ghostGap: true, tilt: at(u, .1, 1.6) }) + arrow(470, 210, 380, 230, ORANGE, 5, at(u, .3, .5)); });

// 8 · «so what do braces do?» — the doctor
shot(8, still(320, 400, 1), function (u, d, t) { return paper() + '<path d="M0 760 H640" stroke="' + INK + '" stroke-width="2.4"/>' + doctor(170, 760, 1.35, t, null, { mouth: "smile" }) + G("translate(250 210) scale(.58)", ar({ k: 0, brackets: 0, wire: 0 })) + T("؟", 520, 170, 100, ORANGE, 800); });
// 9 · he bonds a small bracket on each tooth and threads a nickel-titanium wire through them
shot(9, still(320, 400, 1), function (u, d, t) { return paper() + '<path d="M0 760 H640" stroke="' + INK + '" stroke-width="2.4"/>' + doctor(170, 760, 1.35, t, [320, 360]) + G("translate(250 210) scale(.58)", ar({ k: 0, brackets: at(u, .2, 1.8), wire: 0 })); });
shot([9, 1], fly([320, 400, 1], BR8, 1.8), function (u, d, t) { return paper() + ar({ k: 0, brackets: 1, wire: 0 }); });
shot([9, 3], still(BR8[0], BR8[1], BR8[2]), function (u, d, t) { return paper() + ar({ k: 0, brackets: 1, wire: at(u, 0, 1.4) }) + label(330, 340, 470, 160, "براكت", OLIVE, at(u, 0, .4), 13); });
shot([9, 4], still(BR8[0], BR8[1], BR8[2]), function (u, d, t) { return paper() + ar({ k: 0, brackets: 1, wire: 1 }) + tag("سلك مخصوص", 320, 160, at(u, 0, .3), 20, BLUE); });

// 10 · the wire remembers its shape: bent into crooked teeth, the warmth of the mouth takes it back to a true arch
var WT = [320, 420, 1];
shot(10, fly(BR8, AR, 1.8), function (u, d, t) { return paper() + ar({ k: 0, brackets: 1, wire: 1 }); });
shot([10, 1], still(WT[0], WT[1], WT[2]), function (u, d, t) { return paper() + BR.wireTop(320, 430, .15 * (1 + Math.sin(t * 1.8)), 0, t) + T("من فوق", 320, 690, 20, INK, 800) + tag("فاكر شكله", 320, 140, at(u, .2, .3), 26, ORANGE) + label(500, 360, 560, 240, "قوس", BLUE, at(u, 1.3, .4), 13) + check(150, 220, .8, at(u, 2.0, .5), OLIVE); });
shot([10, 2], fly(WT, [320, 400, 1.3], 1.8), function (u, d, t) { return paper() + BR.wireTop(320, 430, at(u, 0, 1.2), 0, t); });
shot([10, 4], still(320, 400, 1.3), function (u, d, t) { return paper() + BR.wireTop(320, 430, 1 - .06 * (1 + Math.sin(t * 1.8)), 0, t) + T("معووج", 320, 690, 20, INK, 800); });
shot([10, 5], fly([320, 400, 1.3], WT, 1.8), function (u, d, t) { var h = at(u, 0, .8), b = 1 - at(u, .5, 2); return paper() + BR.wireTop(320, 430, b, h, t) + BR.heatWaves(320, 650, t, h) + chip("37°", 320, 700, ORANGE, at(u, 0, .3)); });
// 11 · so it keeps pulling the teeth, gently, night and day
shot(11, fly(WT, AR, 1.8), function (u, d, t) { return paper() + ar({ k: .15, brackets: 1, wire: 1 }); });
shot([11, 1], still(AR[0], AR[1], AR[2]), function (u, d, t) { return paper() + ar({ k: .15 + .5 * at(u, 0, d), brackets: 1, wire: 1 }) + tag("بالراحة", 320, 150, at(u, 0, .3), 24, BLUE); });
shot([11, 2], still(AR[0], AR[1], AR[2]), function (u, d, t) { var n = (Math.sin(t * .8) + 1) / 2; return paper() + ar({ k: .65 + .15 * at(u, 0, d), brackets: 1, wire: 1 }) + iconBox(320, 140, 120, BR.moon(-22, -8, 22) + '<circle cx="26" cy="-10" r="16" fill="#e9b949" stroke="' + INK + '" stroke-width="2" opacity="' + n.toFixed(2) + '"/>' + T("ليل ونهار", 0, 46, 15, INK, 800), at(u, 0, .3)); });

// 12 · «how does a tooth walk through bone?» — back to the cut, the wire pulls to the right
shot(12, still(TC[0], TC[1], TC[2]), function (u, d, t) { return paper() + appear(at(u, 0, .5), tc({ force: at(u, .4, .6) })) + T("؟", 540, 120, 90, ORANGE, 800); });
// 13 · on the side it presses, cells eat the bone and open a way
shot(13, fly(TC, RS, 1.8), function (u, d, t) { return paper() + tc({ force: 1, dx: 4 }); });
shot([13, 3], still(RS[0], RS[1], RS[2]), function (u, d, t) { return paper() + tc({ force: 1, dx: 4 + 6 * at(u, 0, d), clasts: at(u, 0, 1.2) }) + label(402, 470, 460, 370, "خلايا بتاكل العضم", ORANGE, at(u, .6, .4), 11); });
shot([13, 4], still(RS[0], RS[1], RS[2]), function (u, d, t) { return paper() + tc({ force: 1, dx: 10 + 6 * at(u, 0, d), clasts: 1 }) + label(402, 470, 460, 370, "خلايا بتاكل العضم", ORANGE, 1, 11); });
// 14 · on the other side, other cells build new bone behind it
shot(14, fly(RS, LS, 1.8), function (u, d, t) { return paper() + tc({ force: 1, dx: 16, clasts: 1, newBone: at(u, .6, 1) }); });
shot([14, 2], still(LS[0], LS[1], LS[2]), function (u, d, t) { return paper() + tc({ force: 1, dx: 16 + 4 * at(u, 0, d), clasts: 1, newBone: 1 }) + label(255, 470, 150, 380, "عضم جديد", OLIVE, at(u, 0, .4), 12) + label(240, 560, 140, 640, "خلايا بتبني", OLIVE, at(u, 1.4, .4), 12); });
// 15 · like pushing a pole through sand: it opens in front and fills behind (hand-drawn)
function sand(u, t, k) {   // a pole pushed through sand, seen from the side: a heap in front, a filling track behind
  var px = 230 + 160 * k, s = rRect(40, 430, 560, 200, { fill: "#e6d3a3", fillStyle: "hachure", hachureGap: 8, hachureAngle: -30, roughness: 1.4, stroke: INK });
  s += rPath("M" + f(px + 16) + " 430 Q" + f(px + 50) + " " + f(370 - 20 * k) + " " + f(px + 96) + " 430", { fill: "#d2b77e", fillStyle: "solid", roughness: 1.2 });
  if (k > 0) s += rPath("M230 430 L" + f(px - 18) + " 430", { stroke: OLIVE, strokeWidth: 3, roughness: 1.2 }) + T("بتتردم", (230 + px) / 2 - 10, 470, 18, OLIVE, 800);
  s += rRect(px - 14, 250, 28, 300, { fill: "#a9784d", fillStyle: "solid", roughness: 1.1 }) + arrow(px - 120, 300, px - 30, 300, ORANGE, 5, 1);
  return s + T("بتتفتح", px + 60, 380, 18, ORANGE, 800);
}
shot(15, still(320, 430, 1), function (u, d, t) { return paper() + sand(u, t, 0); });
shot([15, 1], still(320, 430, 1), function (u, d, t) { return paper() + sand(u, t, at(u, 0, d)); });
shot([15, 2], fly([320, 430, 1], [380, 400, 1.5], 1.8), function (u, d, t) { return paper() + sand(u, t, 1); });
// 16 · so the tooth walks about 1 mm a month
shot(16, still(TC[0], TC[1], TC[2]), function (u, d, t) { return paper() + tc({ force: 1, dx: 20, clasts: 1, newBone: 1 }) + arrow(250, 150, 390, 150, ORANGE, 5, at(u, .5, .5)) + tag("بتمشي", 320, 100, at(u, 1.2, .3), 22); });
shot([16, 1], still(TC[0], TC[1], TC[2]), function (u, d, t) { return paper() + tc({ force: 1, dx: 20 + 8 * at(u, 0, d), clasts: 1, newBone: 1 }) + numUnit("1", "ملّي", 320, 110, at(u, 0, .3), 34); });
shot([16, 2], still(TC[0], TC[1], TC[2]), function (u, d, t) { return paper() + tc({ force: 1, dx: 28, clasts: 1, newBone: 1 }) + numUnit("1", "ملّي", 320, 110, 1, 34) + chip("كل شهر", 320, 170, INK, at(u, 0, .3)); });
// 17 · «if the bone is built behind the tooth… what pulls it back?»
shot(17, fly(TC, [300, 440, 1.3], 1.8), function (u, d, t) { return paper() + tc({ dx: 28 - 1.5 * (1 + Math.sin(t * 2.2)), newBone: 1, wire: false, bracket: false }); });
shot([17, 1], still(300, 440, 1.3), function (u, d, t) { return paper() + tc({ dx: 28 - 1.5 * (1 + Math.sin(t * 2.2)), newBone: 1, wire: false, bracket: false }) + T("؟", 140, 230, 120, ORANGE, 800) + arrow(300, 200, 170, 200, ORANGE, 5, at(u, .2, .5)); });

// 18 · the bio line: the drawing blurs, a hand (person kit) taps the link, the yellow pill
shot(18, still(TC[0], TC[1], TC[2]), function (u, d, t) {
  var k = at(u, 0, .4) * (1 - at(u, d - .4, .4)), tap = Math.abs(Math.sin(t * 3)) * 10;
  var phone = '<rect x="210" y="250" width="220" height="400" rx="26" fill="#1b1d22" stroke="' + INK + '" stroke-width="3"/><rect x="224" y="282" width="192" height="336" rx="10" fill="#fbf8f1"/>' +
    '<circle cx="320" cy="340" r="34" fill="' + ORANGE + '"/>' + T("إيه الحكاية؟", 320, 410, 18, INK, 800) + '<rect x="244" y="440" width="152" height="34" rx="17" fill="#f2c94c"/>' + T("🔗 اللينك", 320, 463, 16, INK, 800);
  var hand = G("translate(0 " + f(tap) + ")", '<path d="M318 700 L330 600 L380 600 L392 700 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + PERSON.hand([350, 600], -Math.PI / 2 - .12, "point", 1, 2.6));
  return paper() + G("", '<g style="filter:blur(' + f(7 * k) + 'px)">' + tc({ dx: 28, newBone: 1, wire: false, bracket: false }) + '</g>') +
    G("", '<rect x="-200" y="-200" width="1040" height="1200" fill="#eee5d0" opacity=".35"/>' + phone + hand, k) +
    G("translate(320 " + f(130 - 10 * (1 - k)) + ")", '<rect x="-130" y="-28" width="260" height="56" rx="28" fill="#f2c94c" stroke="' + INK + '" stroke-width="2"/>' + T("اللينك في البايو ↑", 0, 9, 24, "#1a1a1a", 900), k);
});

// 19 · back to the question: what pulls it back are the gum fibres around it
shot(19, still(TC[0], TC[1], TC[2]), function (u, d, t) { return paper() + tc({ dx: 28 - 1.5 * (1 + Math.sin(t * 2.2)), newBone: 1, wire: false, bracket: false }) + tag("نرجع لسؤالنا", 320, 110, at(u, 0, .3), 24); });
shot([19, 2], fly(TC, NK, 1.8), function (u, d, t) { return paper() + tc({ dx: 28, newBone: 1, wire: false, bracket: false, fibres: { left: at(u, .4, 1) * .2 } }); });
shot([19, 3], still(NK[0], NK[1], NK[2]), function (u, d, t) { return paper() + tc({ dx: 28 - 1.5 * (1 + Math.sin(t * 2.2)), newBone: 1, wire: false, bracket: false, fibres: { left: .2, right: .1 } }) + label(250, 333, 230, 230, "ألياف اللثة", ORANGE, at(u, 0, .4), 13); });
// 20 · the fibres still remember the old place… and pull the tooth toward it, like a rubber band (hand-drawn)
shot(20, still(NK[0], NK[1], NK[2]), function (u, d, t) { var s = .2 + .7 * at(u, .2, 1.2); return paper() + tc({ dx: 28 - 1.5 * (1 + Math.sin(t * 2.2)), newBone: 1, wire: false, bracket: false, ghost: 1, fibres: { left: s } }) + '<path d="' + BR.toothPath(320) + '" fill="none" stroke="' + BLUE + '" stroke-width="2.4" stroke-dasharray="8 7" opacity="' + at(u, 0, .5).toFixed(2) + '"/>'; });
shot([20, 3], still(NK[0], NK[1], NK[2]), function (u, d, t) { var back = 6 * at(u, 0, .8); return paper() + tc({ dx: 28 - back, newBone: 1, wire: false, bracket: false, fibres: { left: .9 } }) + arrow(260, 270, 190, 270, ORANGE, 5, at(u, 0, .4)); });
function band(u, t, k) {   // a rubber band stretched between two pegs, then let go (hand-drawn)
  var x = 470 - 150 * k, s = rCircle(150, 400, 40, { fill: "#a9784d", fillStyle: "solid" }) + rCircle(x, 400, 40, { fill: "#a9784d", fillStyle: "solid" });
  s += rPath("M150 382 L" + f(x) + " 382 M150 418 L" + f(x) + " 418", { stroke: ORANGE, strokeWidth: 5, roughness: 1.1 });
  return s + (k > 0 ? arrow(x + 60, 330, x + 10, 330, ORANGE, 4, 1) : "");
}
shot([20, 4], still(320, 430, 1), function (u, d, t) { return paper() + band(u, t, at(u, .6, .5)) + tag("زي الأستيك", 320, 220, at(u, 0, .3), 26, ORANGE); });
// 21 · and it can take a year or more until they get used to the new place
shot(21, still(NK[0], NK[1], NK[2]), function (u, d, t) { return paper() + tc({ dx: 28, newBone: 1, wire: false, bracket: false, fibres: { left: .9 - .6 * at(u, .3, d) } }); });
shot([21, 1], fly(NK, TC, 1.8), function (u, d, t) { return paper() + tc({ dx: 28, newBone: 1, wire: false, bracket: false, fibres: { left: .3 } }) + tag("سنة أو أكتر", 320, 110, at(u, .6, .3), 26, BLUE); });
// 22 · so the doctor gives you a retainer: a thin wire glued behind the teeth, or a clear tray you wear at night
shot(22, fly(TC, AR, 1.8), function (u, d, t) { return paper() + G("", tc({ dx: 28, newBone: 1, wire: false, bracket: false }), 1 - at(u, 0, .6)) + appear(at(u, .6, .6), ar({ k: 1, brackets: 0, wire: 0 })); });
shot([22, 1], still(AR[0], AR[1], AR[2]), function (u, d, t) { return paper() + ar({ k: 1, brackets: 0, wire: 0 }) + tag("مثبّت", 320, 150, at(u, 0, .3), 28, OLIVE); });
shot([22, 2], fly(AR, [320, 380, 1.5], 1.8), function (u, d, t) { return paper() + ar({ k: 1, brackets: 0, wire: 0, retainer: at(u, 0, 1.4) }) + label(260, 360, 200, 170, "سلك ورا السنان", BLUE, at(u, .6, .4), 13); });
shot([22, 4], fly([320, 380, 1.5], AR, 1.8), function (u, d, t) { return paper() + ar({ k: 1, brackets: 0, wire: 0, tray: at(u, 0, 1) }) + label(520, 300, 470, 150, "طقم شفاف", BLUE, at(u, .6, .4), 13); });
shot([22, 5], still(AR[0], AR[1], AR[2]), function (u, d, t) { return paper() + ar({ k: 1, brackets: 0, wire: 0, tray: 1 }) + iconBox(320, 130, 120, BR.moon(0, -6, 30) + T("بالليل", 0, 46, 16, INK, 800), at(u, 0, .3)); });
// 23 · many think the harder the pull, the faster the teeth move… no
shot(23, fly(AR, TC, 1.8), function (u, d, t) { return paper() + tc({ force: .6 }); });
shot([23, 2], still(TC[0], TC[1], TC[2]), function (u, d, t) { return paper() + tc({ force: .6 + .4 * at(u, 0, .6) }) + '<g transform="translate(540 190) scale(1.8) translate(-540 -190)">' + BR.forceArrow(430, 190, .01, t) + '</g>' + T("جامد", 490, 140, 26, ORANGE, 800); });
shot([23, 3], fly(TC, [330, 300, 1.4], 1.8), function (u, d, t) { return paper() + tc({ force: 1 }) + chip("أسرع؟", 320, 110, INK, at(u, 0, .3)); });
shot([23, 4], still(330, 300, 1.4), function (u, d, t) { return paper() + tc({ force: 1 }) + chip("أسرع؟", 320, 110, INK, 1) + cross(320, 110, 1, at(u, 0, .5)); });
// 24 · a hard pull chokes the ligament, and the tooth stops until it comes back to life
shot(24, fly(TC, RS, 1.8), function (u, d, t) { return paper() + tc({ force: 1, squeeze: at(u, .3, 1) }); });
shot([24, 1], still(RS[0], RS[1], RS[2]), function (u, d, t) { return paper() + tc({ force: 1, squeeze: 1 }) + label(396, 470, 470, 380, "الرباط اتخنق", "#6d6a64", at(u, 0, .4), 12); });
shot([24, 2], still(RS[0], RS[1], RS[2]), function (u, d, t) { return paper() + tc({ force: 1, squeeze: 1 }) + label(396, 470, 470, 380, "الرباط اتخنق", "#6d6a64", 1, 12) + chip("السنة واقفة", 390, 640, INK, at(u, 0, .3)); });
shot([24, 3], still(RS[0], RS[1], RS[2]), function (u, d, t) { var b = at(u, 0, d); return paper() + tc({ force: .4, squeeze: 1 - b, pdl: b }); });
// 25 · the recap, numbered on the one cut: wire, bone eaten, new bone, gum fibres… and the retainer
shot(25, fly(RS, TC, 1.8), function (u, d, t) { return paper() + tc({ dx: 20, force: .5, clasts: 1, newBone: 1 }); });
shot([25, 1], still(TC[0], TC[1], TC[2]), function (u, d, t) { return paper() + tc({ dx: 20, pdl: .8, force: .5, clasts: 1, newBone: 1 }) + callout("1", 90, 228, at(u, 0, .3), 18); });
shot([25, 2], fly(TC, [300, 460, 1.2], 1.8), function (u, d, t) { return paper() + tc({ dx: 20, pdl: .8, force: .5, clasts: 1, newBone: 1 }) + callout("1", 90, 228, 1, 18) + callout("2", 440, 470, at(u, 0, .3), 18) + callout("3", 220, 470, at(u, .6, .3), 18); });
shot([25, 3], fly([300, 460, 1.2], [250, 360, 1.5], 1.8), function (u, d, t) { return paper() + tc({ dx: 20, pdl: .8, force: .5, clasts: 1, newBone: 1, fibres: { left: .7 } }) + callout("1", 90, 228, 1, 18) + callout("2", 440, 470, 1, 18) + callout("3", 220, 470, 1, 18) + callout("4", 170, 300, at(u, 0, .3), 18); });
shot([25, 5], fly([250, 360, 1.5], TC, 1.8), function (u, d, t) { return paper() + tc({ dx: 20, pdl: .8, clasts: 1, newBone: 1, fibres: { left: .3 }, wire: false, bracket: false }) + callout("1", 90, 228, 1, 18) + callout("2", 440, 470, 1, 18) + callout("3", 220, 470, 1, 18) + callout("4", 170, 300, 1, 18) + tag("مثبّت", 320, 110, at(u, 0, .3), 26, OLIVE); });
// 26 · the oddest: your teeth move all your life… even without braces, so the retainer may stay for life
shot(26, fly(TC, AR, 1.8), function (u, d, t) { return paper() + G("", tc({ dx: 20, newBone: 1, wire: false, bracket: false }), 1 - at(u, 0, .6)) + appear(at(u, .6, .6), ar({ k: 1, brackets: 0, wire: 0 })); });
shot([26, 1], still(AR[0], AR[1], AR[2]), function (u, d, t) { var a = at(u, 0, d); return paper() + ar({ k: 1, brackets: 0, wire: 0, age: .5 * a }) + numUnit(String(Math.round(20 + 50 * a)), "سنة", 320, 130, 1, 32); });
shot([26, 2], still(AR[0], AR[1], AR[2]), function (u, d, t) { return paper() + ar({ k: 1, brackets: 0, wire: 0, age: .5 }) + numUnit("70", "سنة", 320, 130, 1, 32) + chip("من غير تقويم", 320, 200, INK, at(u, 0, .3)); });
shot([26, 3], still(AR[0], AR[1], AR[2]), function (u, d, t) { var b = at(u, .2, 1.2); return paper() + ar({ k: 1, brackets: 0, wire: 0, age: .5 * (1 - b), retainer: at(u, 0, .8) }) + tag("مثبّت", 320, 150, at(u, 0, .3), 28, OLIVE); });
shot([26, 5], fly(AR, [320, 380, 1.4], 1.8), function (u, d, t) { return paper() + ar({ k: 1, brackets: 0, wire: 0, retainer: 1 }) + tag("العمر كله", 320, 150, at(u, 0, .3), 30, ORANGE) + check(320, 245, 1, at(u, .9, .6), OLIVE); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: a straight smile in braces, then the braces come off. line 1: the teeth start drifting back (dashed ghosts of
  // where they stood). line 2: what pulls them back is inside the mouth: the gum, a question mark
  var l1 = LN[1], l2 = LN[2], off = clamp((t - LN[0].start - .9) / 1), drift = li >= 1 ? clamp((t - l1.start - .2) / 4.2) : 0;
  var s = '<g transform="translate(-12 -150) scale(1)">' + ar({ k: 1 - .9 * drift, brackets: 1 - off, wire: 1 - off, ghost: drift * .8 }) + '</g>';
  if (li >= 2) s += '<g transform="translate(-12 -150)">' + '<path d="M40 430 L600 430" stroke="' + ORANGE + '" stroke-width="' + f(5 + 2 * Math.sin(t * 4)) + '" opacity=".75"/>' + '</g>' + T("؟", 520, 160, 120, ORANGE, 800);
  return s;
};
SCENE.bumper = function (u, t) {
  return '<g transform="translate(-6 -42) scale(.3)">' + '<path d="' + BR.toothPath(320) + '" fill="' + BR.C.ENAMEL + '" stroke="' + INK + '" stroke-width="6"/>' + BR.bracket(320, 250, 1) + '<path d="M150 250 H490" stroke="#8e979f" stroke-width="10"/></g>';
};
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(150 -78) scale(.5)">' + BR.toothCut({ dx: 20, force: .5, clasts: 1, newBone: 1, fibres: { left: .6 } }) + '</g>' +
    callout("1", 195, 36, ease(u / .3)) + callout("2", 370, 158, ease(u / .3 - .5)) + callout("3", 260, 158, ease(u / .3 - 1)) + callout("4", 235, 74, ease(u / .3 - 1.5));
};
