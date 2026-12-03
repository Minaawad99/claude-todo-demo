window.CHUNKS = [[0.0, 0.6], [0.0, 0.381, 0.7143], [0.0, 0.2041, 0.4184, 0.6633, 0.8367], [0.0, 0.4194], [0.0, 0.1277, 0.4149, 0.5532, 0.766], [0.0, 0.1806, 0.4722, 0.6944], [0.0, 0.36, 0.64], [0.0, 0.1392, 0.3418, 0.5696, 0.8354], [0.0, 0.2459, 0.6393], [0.0, 0.5], [0.0, 0.3108, 0.5676, 0.7432], [0.0, 0.3214, 0.625], [0.0, 0.1972, 0.5775, 0.7887], [0.0], [0.0, 0.2857, 0.5357, 0.7738], [0.0, 0.181, 0.3238, 0.4381, 0.581, 0.7238, 0.8571], [0.0, 0.1324, 0.4265, 0.7206], [0.0, 0.6], [0.0, 0.2419, 0.5645, 0.8065], [0.0, 0.25, 0.6875, 0.9531], [0.0, 0.1566, 0.3976, 0.6024, 0.7711], [0.0, 0.2174, 0.4348, 0.5942, 0.7826], [0.0, 0.2432, 0.5, 0.7162, 0.8919], [0.0, 0.5556], [0.0, 0.55], [0.0, 0.6304]];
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

// ── «الشنطة على كتف واحد» — shots. Drawings in draw.js (BP.*), people from the shared person kit (seen from behind with
// the anatomy through the shirt, after Gray's plates 409 / 389). Camera: the «طب إزاي؟» move — the frame holds still on
// one drawing, then flies (eased, ~1.8 s) onto the part being talked about and back out. Life is in the drawing: he
// breathes, the bag swings a little, the loaded muscle glows, pain marks throb.
var FL = 727, RELAX = "#d9b3a6", CO = BP.C;
var W = [320, 393, 1], CM = [320, 340, 1.3], MID = [330, 330, 1.22], NECK = [355, 262, 2.0], SHL = [395, 250, 1.9], LOW = [320, 345, 1.75];
function glow(t) { var q = .5 + .5 * Math.sin(t * 4), A = [189, 85, 47], B = [226, 128, 84]; return "rgb(" + A.map(function (v, i) { return Math.round(v + (B[i] - v) * q); }).join(",") + ")"; }   // the loaded muscle breathes
// the man from behind; k 0..1 = how far the bag has gone onto one shoulder (lean, shrug, curve all follow)
function man(o, k) {
  k = k == null ? 0 : clamp(k);
  var p = Object.assign({ x: 330, y: 420, s: 1.45, lean: -5 * k, shrug: [0, 9 * k], spine: { bend: 7 * k } }, o);
  if (k > 0 && p.bag === undefined) p.bag = "one";
  return BP.back(p);
}
function scene(h) { return paper() + BP.floor(FL, 60, 600) + h.svg; }
function tagK(h, a, b, s, col, side, dy, k) { var q = h.T(a, b); return appear(k, BP.tag(q[0], q[1], s, col, side, dy)); }
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 14 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-22" width="' + w + '" height="44" rx="10" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>' + T(txt, 0, 9, 24, "#fbf8f1", 800)); }
function qmark(x, y, k, sz) { return appear(k, T("؟", x, y, sz || 120, ORANGE, 800)); }
function ouchK(x, y, r, k) { return k > 0 ? G("", BP.ouch(x, y, r * (.6 + .4 * k) * (1 + .14 * Math.sin((window.__t || 0) * 5 + x))), clamp(k)) : ""; }   // pain marks throb
function clock(x, y, t, k) { var a = t * 1.4; return iconBox(x, y, 120, '<circle r="40" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + BP.line([[0, 0], [Math.sin(a) * 30, -Math.cos(a) * 30]], INK, 3) + BP.line([[0, 0], [Math.sin(a / 12) * 20, -Math.cos(a / 12) * 20]], INK, 4), k); }

// 4 · «قبل ما نشرح… قاعدة صغيرة… جسمك عايز مركز تقله فوق رجليه»
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { var h = man({ spine: { bend: 0 } }, 0), c = h.T(40, 6); return scene(h) + appear(at(u, .2, .4), '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f(14 + 5 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/><circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="6" fill="' + ORANGE + '"/>'); });
shot([4, 2], fly(W, CM, 1.8), function (u, d, t) { var h = man({ spine: { bend: 0 } }, 0), c = h.T(40, 6); return scene(h) + '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f(14 + 5 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/><circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="6" fill="' + ORANGE + '"/>'; });
shot([4, 3], fly(CM, W, 1.8), function (u, d, t) { var h = man({}, 0); return scene(h) + appear(at(u, .1, .5), BP.plumb(h.T, FL)) + tagK(h, 40, 6, "مركز التقل", ORANGE, 1, 40, at(u, .5, .4)); });
hud([4, 1], 6, function (u, t) { return chip("القاعدة: التقل فوق رجليك", 320, 70, INK, ease(u / .4)); });
// 5 · without a bag both sides work the same, the column straight
shot(5, fly(W, LOW, 1.8), function (u, d, t) { return scene(man({ erector: [OLIVE, OLIVE] }, 0)); });
shot([5, 2], still(LOW[0], LOW[1], LOW[2]), function (u, d, t) { var h = man({ erector: [OLIVE, OLIVE] }, 0); return scene(h) + chip("بالتساوي", 320, 455, OLIVE, at(u, .1, .4)); });
shot([5, 3], fly(LOW, W, 1.6), function (u, d, t) { var h = man({}, 0); return scene(h) + check(540, 120, 1.2, at(u, .6, .5), OLIVE); });
// 6 · «طب إيه اللي بيحصل لما الوزن كله ييجي على كتف واحد؟» — the bag in the air over his right shoulder
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({}, 0)) + appear(at(u, .1, .4), BP.icon(470, 130 + 4 * Math.sin(t * 2), 1.2)) + qmark(580, 140, at(u, .4, .4)); });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, 1.2); return scene(man({}, 0)) + BP.icon(lerp(470, 425, k), lerp(130, 215, k), lerp(1.2, .9, k)) + BP.arrow([520, 210], [470, 250], ORANGE, 4) + qmark(580, 140, 1); });
// 7 · the back leans away to balance it — like a bucket of water in one hand
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, 1.4), h = man({}, k); return scene(h) + appear(at(u, 1.2, .4), BP.arrow(h.T(150, -12), [h.T(150, -12)[0] - 80, h.T(150, -12)[1] - 4], BLUE, 5)); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { var h = man({}, 1), q = h.T(40, 40); return scene(h) + BP.plumb(h.T, FL) + appear(at(u, 0, .4), BP.arrow([q[0] + 50, q[1]], [q[0] + 50, q[1] + 100], ORANGE, 5) + T("الوزن", q[0] + 60, q[1] + 140, 24, ORANGE, 800)); });
function bucketMan(u, t, k) {
  var o = { x: 300, y: 430, s: 1.35, outfit: BP.OUT, lean: 7 * k, head: { tilt: -4 * k }, face: { mouth: "frown", brows: "worried", eyes: Math.sin(t * 2.3) > .96 ? .05 : .9 }, breath: .5 + .5 * Math.sin(t * 2.2),
    arms: [{ to: [300 - 62 * 1.35, 430 + 18 * 1.35], hand: "fist", straight: true }, { rel: [lerp(20, 110, k), lerp(128, 30, k)], hand: "open", straight: k > .5 }] };
  var p = PERSON.front(o), wr = p.joints.wr[0];
  return paper() + BP.floor(FL + 4, 60, 600) + p.svg + BP.bucket(wr[0], wr[1] + 6, 1.35);
}
shot([7, 3], still(W[0], W[1], W[2]), function (u, d, t) { return bucketMan(u, t, at(u, .2, 1)) + iconBox(540, 110, 120, BP.icon(0, 0, .7), at(u, 0, .3)); });
shot([7, 4], still(W[0], W[1], W[2]), function (u, d, t) { return bucketMan(u, t, 1) + iconBox(540, 110, 120, BP.icon(0, 0, .7), 1) + appear(at(u, 0, .4), BP.arrow([200, 230], [320, 230], BLUE, 5) + T("بيميل", 260, 210, 24, BLUE, 800)); });
// 8 · and the loaded shoulder rises so the strap doesn't slip
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({}, 1)); });
shot([8, 1], fly(W, SHL, 1.8), function (u, d, t) {
  var h = man({}, 1), a = h.J.sh[0], b = h.J.sh[1], k = at(u, .6, .8), m = (a[1] - b[1]) / (b[0] - a[0]);
  return scene(h) + G("", '<path d="M' + f(a[0] - 40) + ' ' + f(b[1]) + ' H' + f(b[0] + 70) + '" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="6 6"/>' + BP.line([[a[0] - 40, a[1] + m * 40], [b[0] + 70, b[1] - m * 70]], ORANGE, 3), k);
});
shot([8, 2], still(SHL[0], SHL[1], SHL[2]), function (u, d, t) {
  var h = man({}, 1), a = h.J.sh[0], b = h.J.sh[1], m = (a[1] - b[1]) / (b[0] - a[0]);
  return scene(h) + '<path d="M' + f(a[0] - 40) + ' ' + f(b[1]) + ' H' + f(b[0] + 70) + '" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="6 6"/>' + BP.line([[a[0] - 40, a[1] + m * 40], [b[0] + 70, b[1] - m * 70]], ORANGE, 3) +
    BP.arrow([b[0] + 30, b[1] + 30], [b[0] + 30, b[1] - 10 - 4 * Math.sin(t * 5)], ORANGE, 4) + tagK(h, 120, 40, "بيترفع", ORANGE, 1, -50, at(u, .2, .4));
});
// 9 · «طب مين اللي بيدفع التمن؟» — a magnifier over the neck
shot(9, fly(SHL, W, 1.2), function (u, d, t) {
  var h = man({ trap: [RELAX, RELAX] }, 1); return scene(h) + appear(at(u, .2, .4), '<circle cx="390" cy="235" r="70" fill="#fbf8f1" fill-opacity=".15" stroke="' + INK + '" stroke-width="6"/>' + BP.line([[440, 285], [510, 355]], INK, 14)) + qmark(570, 150, at(u, .3, .3), 100);
});
// 10 · the trapezius, behind the neck, stays tight the whole time the bag is on
shot(10, fly(W, NECK, 1.8), function (u, d, t) { var k = at(u, .8, 1); return scene(man({ trap: [RELAX, k > .5 ? glow(t) : RELAX] }, 1)); });
shot([10, 1], still(NECK[0], NECK[1], NECK[2]), function (u, d, t) { var h = man({ trap: [RELAX, glow(t)] }, 1); return scene(h) + tagK(h, 134, 8, "الترابيزيوس", ORANGE, 1, -40, at(u, .1, .4)); });
shot([10, 2], still(NECK[0], NECK[1], NECK[2]), function (u, d, t) { var h = man({ trap: [RELAX, glow(t)] }, 1); return scene(h) + tagK(h, 124, 22, "مشدودة", ORANGE, 1, -50, at(u, 0, .3)) + appear(at(u, .4, .3), T("مرتاحة", 285, 300, 18, MUTE, 800)); });
shot([10, 3], still(NECK[0], NECK[1], NECK[2]), function (u, d, t) { var h = man({ trap: [RELAX, glow(t)] }, 1); return scene(h) + tagK(h, 124, 22, "مشدودة", ORANGE, 1, -50, 1) + clock(250, 170, t, at(u, .1, .3)); });
// 11 · the odd part isn't here… it's where the pain shows up (the cliffhanger)
shot(11, fly(NECK, W, 1.8), function (u, d, t) { return scene(man({ erector: [RELAX, RELAX] }, 1)); });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var h = man({ erector: [RELAX, RELAX] }, 1), p = .35 + .25 * Math.sin(t * 5);
  return scene(h) + G("", BP.ouch(h.T(40, -30)[0], h.T(40, -30)[1], 40) + BP.ouch(h.T(40, 30)[0], h.T(40, 30)[1], 40), p) + appear(at(u, .2, .3), '<circle cx="320" cy="120" r="62" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' + T("؟", 320, 158, 96, "#fbf8f1", 800));
});
// 12–13 · the bio line: the drawing blurs, a hand taps the link; «نرجع للشنطة» and the blur clears
function cliff(t) { var h = man({ erector: [RELAX, RELAX] }, 1); return BP.floor(FL, 60, 600) + h.svg + '<circle cx="320" cy="120" r="62" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' + T("؟", 320, 158, 96, "#fbf8f1", 800); }
function blurred(b, inner) { return '<defs><filter id="bl' + (++CLIPN) + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="' + f(b) + '"/></filter></defs><g filter="url(#bl' + CLIPN + ')" opacity="' + f(1 - .03 * b) + '">' + inner + '</g>'; }
shot(12, still(W[0], W[1], W[2]), function (u, d, t) {
  var b = 10 * at(u, 0, .6), tap = u > 1.8 ? clamp(((u - 1.8) % 1.2) / .6) : 0;
  return paper() + blurred(b, cliff(t)) + appear(at(u, .3, .4), BP.phone(320, 440, tap)) + chip("اللينك في البايو ↑", 320, 140, "#c99a2a", at(u, .5, .3));
});
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { var b = 10 * (1 - at(u, 0, .5)); return paper() + blurred(b, cliff(t)); });
// 14 · the bag is on the right… but the muscles on the LEFT of the spine do the most work, to keep him from tipping
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { var h = man({ erector: [RELAX, RELAX] }, 1); return scene(h) + tagK(h, 60, 62, "الشنطة هنا", BLUE, 1, 150, at(u, .1, .4)); });
shot([14, 1], fly(W, LOW, 1.8), function (u, d, t) { var k = at(u, .8, .6); return scene(man({ erector: [k > .5 ? glow(t) : RELAX, RELAX] }, 1)); });
shot([14, 2], still(LOW[0], LOW[1], LOW[2]), function (u, d, t) { var h = man({ erector: [glow(t), RELAX] }, 1); return scene(h) + tagK(h, 50, -16, "شغالة أكتر", ORANGE, 1, 110, at(u, .1, .4)); });
shot([14, 3], still(LOW[0], LOW[1], LOW[2]), function (u, d, t) {
  var h = man({ erector: [glow(t), RELAX] }, 1), a = h.T(80, -16); return scene(h) + tagK(h, 50, -16, "شغالة أكتر", ORANGE, 1, 110, 1) + appear(at(u, 0, .4), BP.arrow([a[0], a[1]], [a[0] - 4, a[1] + 60 + 6 * Math.sin(t * 5)], ORANGE, 5));
});
// 15 · the heavier and longer, the more they tire; by evening: a tight neck, a sore back, a headache
shot(15, fly(LOW, W, 1.8), function (u, d, t) { return scene(man({ erector: [glow(t), RELAX], trap: [RELAX, glow(t)] }, 1)) + chip("تقيلة", 520, 470, ORANGE, at(u, .4, .3)); });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({ erector: [glow(t), RELAX], trap: [RELAX, glow(t)] }, 1)) + chip("تقيلة", 520, 470, ORANGE, 1) + clock(495, 150, t * 3, at(u, 0, .3)); });
function tired(u, t, li) {
  var o = { x: 320, y: 430, s: 1.35, outfit: BP.OUT, slump: .4, head: { tilt: 8 }, breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "frown", brows: "worried", eyes: Math.sin(t * 2.3) > .95 ? .05 : .55, tired: true } };
  var p = PERSON.front(o), hd = p.joints.head;
  return { svg: paper() + BP.floor(FL + 4, 60, 600) + p.svg, hd: hd, hip: p.joints.hip[0] };
}
shot([15, 3], fly(W, MID, 1.8), function (u, d, t) { var m = tired(u, t); return m.svg + clock(495, 150, t * 3, 1); });
shot([15, 4], still(MID[0], MID[1], MID[2]), function (u, d, t) { var m = tired(u, t); return m.svg + clock(495, 150, t * 3, 1) + ouchK(m.hd[0] + 36, m.hd[1] + 66, 40, at(u, 0, .3)); });
shot([15, 5], still(MID[0], MID[1], MID[2]), function (u, d, t) { var m = tired(u, t); return m.svg + clock(495, 150, t * 3, 1) + ouchK(m.hd[0] + 36, m.hd[1] + 66, 40, 1) + ouchK(m.hip[0] - 40, m.hip[1] - 40, 40, at(u, 0, .3)); });
shot([15, 6], still(MID[0], MID[1], MID[2]), function (u, d, t) { var m = tired(u, t); return m.svg + clock(495, 150, t * 3, 1) + ouchK(m.hd[0] + 36, m.hd[1] + 66, 40, 1) + ouchK(m.hip[0] - 40, m.hip[1] - 40, 40, 1) + ouchK(m.hd[0] - 10, m.hd[1] - 60, 40, at(u, 0, .3)); });
// 16 · the fix: both shoulders, the load split in half, the back straight again
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({ erector: [RELAX, RELAX] }, 1)) + qmark(540, 160, at(u, .1, .3)); });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = 1 - at(u, 0, 1); return scene(man({ bag: "two", lean: -5 * k, shrug: [0, 9 * k], spine: { bend: 7 * k } }, 0)); });
shot([16, 2], fly(W, MID, 1.8), function (u, d, t) {
  var h = man({ bag: "two" }, 0); return scene(h) + [0, 1].map(function (i) { var sh = h.J.sh[i]; return appear(at(u, i * .3, .4), BP.arrow([sh[0], sh[1] - 110 + 6 * Math.sin(t * 3)], [sh[0], sh[1] - 30 + 6 * Math.sin(t * 3)], OLIVE, 5) + T("½", sh[0], sh[1] - 124, 34, OLIVE, 800)); }).join("");
});
shot([16, 3], still(MID[0], MID[1], MID[2]), function (u, d, t) {
  var h = man({ bag: "two" }, 0); return scene(h) + [0, 1].map(function (i) { var sh = h.J.sh[i]; return BP.arrow([sh[0], sh[1] - 110 + 6 * Math.sin(t * 3)], [sh[0], sh[1] - 30 + 6 * Math.sin(t * 3)], OLIVE, 5) + T("½", sh[0], sh[1] - 124, 34, OLIVE, 800); }).join("") + appear(at(u, .1, .4), BP.plumb(h.T, FL, OLIVE)) + check(530, 130, 1.2, at(u, .5, .5), OLIVE);
});
// 17 · like two supermarket bags, one in each hand
function bags(u, t, kx) {
  var br = .5 + .5 * Math.sin(t * 2.2), bl = Math.sin(t * 2.3) > .96 ? .05 : 1;
  var a = PERSON.front({ x: 190, y: 440, s: 1.1, outfit: BP.OUT, breath: br, face: { mouth: "smile", eyes: bl }, arms: [{ to: [190 - 52 * 1.1, 446], hand: "fist", straight: true }, { to: [190 + 52 * 1.1, 446], hand: "fist", straight: true }] });
  var b = PERSON.front({ x: 460, y: 440, s: 1.1, outfit: BP.OUT, breath: br, lean: 8, face: { mouth: "frown", brows: "worried", eyes: bl }, arms: [{}, { to: [460 + 66 * 1.1, 446], hand: "fist", straight: true }] });
  var wa = a.joints.wr, wb = b.joints.wr[1];
  return paper() + BP.floor(FL - 50, 40, 620) + a.svg + BP.shopBag(wa[0][0], wa[0][1] + 8, 1.1) + BP.shopBag(wa[1][0], wa[1][1] + 8, 1.1, "#e8dcc4") +
    G("", b.svg + BP.shopBag(wb[0] - 8, wb[1] + 8, 1.1) + BP.shopBag(wb[0] + 10, wb[1] + 12, 1.1, "#e8dcc4"), kx);
}
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return bags(u, t, at(u, .6, .4)) + check(190, 100, 1.2, at(u, .2, .5), OLIVE); });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return bags(u, t, 1) + check(190, 100, 1.2, 1, OLIVE) + cross(460, 100, 1, at(u, 0, .5)); });
// 18 · tighten the straps so it sits against the back; no more than a tenth of your weight
var TW = [320, 330, 1.35];
shot(18, still(W[0], W[1], W[2]), function (u, d, t) {
  var h = man({ x: 250, bag: "two" }, 0), sh = h.J.sh, k = Math.sin(t * 5) * 6;
  return scene(h) + appear(at(u, .1, .3), BP.arrow([sh[0][0] - 50, sh[0][1] + 80 + k], [sh[0][0] - 20, sh[0][1] + 30 + k], ORANGE, 4) + BP.arrow([sh[1][0] + 50, sh[1][1] + 80 + k], [sh[1][0] + 20, sh[1][1] + 30 + k], ORANGE, 4));
});
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { var h = man({ x: 250, bag: "two" }, 0); return scene(h) + tagK(h, 70, 0, "لازقة", OLIVE, 1, -30, at(u, .1, .4)); });
function scale(u, t, k) {
  return appear(k, '<rect x="430" y="470" width="150" height="34" rx="6" fill="#d6d2c6" stroke="' + INK + '" stroke-width="2.4"/><rect x="455" y="500" width="100" height="16" fill="' + INK + '"/>' + BP.icon(505, 430, .55) +
    '<rect x="445" y="545" width="120" height="58" rx="8" fill="' + INK + '"/>' + T("7 كجم", 505, 586, 28, "#e9b949", 800) + '<rect x="430" y="150" width="160" height="110" rx="10" fill="#f6f0e2" stroke="' + INK + '" stroke-width="2.6"/>' +
    T("وزنك 70", 510, 200, 30, INK, 800) + T("الشنطة 7", 510, 242, 28, ORANGE, 800));
}
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({ x: 250, bag: "two" }, 0)) + scale(u, t, at(u, 0, .4)); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({ x: 250, bag: "two" }, 0)) + scale(u, t, 1) + bigNum("10%", "من وزنك", 505, 680, at(u, 0, .3), ORANGE, 52); });
// 19 · many think the catastrophe is a spine bent for good. No.
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({}, 1)); });
shot([19, 1], fly(W, [330, 330, 1.5], 1.6), function (u, d, t) { return scene(man({}, 1)) + chip("تعوّج دائم؟", 330, 120, CO.RED, at(u, .3, .3)); });
shot([19, 3], still(330, 330, 1.5), function (u, d, t) { return scene(man({}, 1)) + chip("تعوّج دائم؟", 330, 120, CO.RED, 1) + cross(330, 120, 1.3, at(u, 0, .4)); });
// 20 · the lean goes the moment the bag comes off… the catastrophe is the pain that comes back every day, and grows
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { var k = 1 - at(u, .3, 1.2); return scene(man({ bag: k > .5 ? "one" : null }, k)) + appear(at(u, 1.2, .4), T("اقلعها", 320, 120, 30, OLIVE, 800)) + check(540, 120, 1.1, at(u, 1.6, .5), OLIVE); });
var DAYS = ["سبت", "حد", "اتنين", "تلات", "أربع", "خميس"];
function week(u, t, n, grow) {
  var s = paper(); DAYS.forEach(function (dname, i) { var x = 60 + (i % 3) * 180, y = 150 + Math.floor(i / 3) * 260, k = clamp(n - i);
    if (k <= 0) return; s += appear(k, '<rect x="' + x + '" y="' + y + '" width="160" height="210" rx="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/><rect x="' + x + '" y="' + y + '" width="160" height="50" rx="8" fill="' + CO.RED + '" stroke="' + INK + '" stroke-width="2.6"/>' + T(dname, x + 80, y + 36, 24, "#fbf8f1", 800) + BP.ouch(x + 80, y + 160, 26 + i * 6 * grow)); });
  return s;
}
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return week(u, t, u * 3, 0); });
shot([20, 4], still(W[0], W[1], W[2]), function (u, d, t) { return week(u, t, 6, at(u, 0, 1.2)); });
// 21 · the recap: weight on one side → the back leans → muscles tighten → pain at the end of the day
var STEPS = [["وزن على ناحية", function () { return BP.icon(0, 0, .7); }], ["ضهر بيميل", function () { return BP.line([[0, 60], [10, 20], [6, -20], [-10, -60]], INK, 10) + BP.line([[0, 60], [10, 20], [6, -20], [-10, -60]], "#efe6d2", 6); }],
  ["عضلات بتتشد", function (t) { return '<path d="' + BP.P([[-50, 0], [-20, -24], [20, -24], [50, 0], [20, 24], [-20, 24]], true) + '" fill="' + glow(t) + '" stroke="' + INK + '" stroke-width="3"/>' + BP.line([[-40, -6], [40, -6]], "rgba(0,0,0,.3)", 2) + BP.line([[-40, 8], [40, 8]], "rgba(0,0,0,.3)", 2); }],
  ["وجع آخر اليوم", function () { return BP.ouch(0, 20, 60); }]];
function recap(u, t, n) {
  var s = paper(); STEPS.forEach(function (st, i) { var k = clamp(n - i), y = 130 + i * 165; if (k <= 0) return;
    s += appear(k, '<circle cx="90" cy="' + y + '" r="28" fill="' + INK + '"/>' + N(String(i + 1), 90, y + 10, 28, "#fbf8f1") + '<g transform="translate(220 ' + y + ')">' + st[1](t) + '</g>' + T(st[0], 585, y + 10, 32, i === 3 ? ORANGE : INK, 800, "start")) + (i < 3 && n > i + 1 ? BP.arrow([90, y + 34], [90, y + 128], MUTE, 3) : ""); });
  return s;
}
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return recap(u, t, 0); });
[1, 2, 3, 4].forEach(function (j) { shot([21, j], still(W[0], W[1], W[2]), function (u, d, t) { return recap(u, t, j - 1 + at(u, 0, .4)); }); });
// 22 · the oddest: a bag hanging down to the waist tires the back more than the same weight up high
function sideMan(x, low, t) {
  var o = { s: 1.05, dir: 1, lean: low ? 9 : 3, outfit: BP.OUT, breath: .5 + .5 * Math.sin(t * 2.2), arms: [{ sh: 6, el: 20, hand: "hang" }, { sh: -4, el: 16, hand: "hang" }], face: low ? { mouth: "frown", brows: "worried" } : {} };
  o.x = x; o.y = PERSON.sideHipY(o, FL);
  var bg = BP.bagSide({ x: o.x, y: o.y, s: o.s, dir: 1, lean: o.lean, low: low });
  return { svg: PERSON.side(o).svg + bg.svg, c: bg.c };
}
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { var m = sideMan(200, false, t); return paper() + BP.floor(FL, 40, 620) + m.svg + appear(at(u, .2, .3), T("لازقة فوق", 200, 160, 26, OLIVE, 800)) + check(200, 90, 1.1, at(u, .4, .5), OLIVE); });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { var m = sideMan(200, false, t), n = sideMan(470, true, t); return paper() + BP.floor(FL, 40, 620) + m.svg + T("لازقة فوق", 200, 160, 26, OLIVE, 800) + check(200, 90, 1.1, 1, OLIVE) + appear(at(u, 0, .4), n.svg + T("نازلة لحد الوسط", 470, 160, 26, ORANGE, 800)); });
shot([22, 2], fly(W, [400, 470, 1.6], 1.6), function (u, d, t) {
  var m = sideMan(200, false, t), n = sideMan(470, true, t); return paper() + BP.floor(FL, 40, 620) + m.svg + n.svg + T("لازقة فوق", 200, 160, 26, OLIVE, 800) + T("نازلة لحد الوسط", 470, 160, 26, ORANGE, 800) + check(200, 90, 1.1, 1, OLIVE) +
    appear(at(u, .6, .4), BP.arrow(n.c, [n.c[0] - 60 - 6 * Math.sin(t * 5), n.c[1] + 36], ORANGE, 6));
});
shot([22, 4], fly([400, 470, 1.6], W, 1.6), function (u, d, t) { var m = sideMan(200, false, t), n = sideMan(470, true, t); return paper() + BP.floor(FL, 40, 620) + m.svg + n.svg + T("لازقة فوق", 200, 160, 26, OLIVE, 800) + T("نازلة لحد الوسط", 470, 160, 26, ORANGE, 800) + check(200, 90, 1.1, 1, OLIVE) + cross(470, 90, 1, at(u, .2, .5)) + BP.arrow(n.c, [n.c[0] - 60, n.c[1] + 36], ORANGE, 6); });
// 23 · if the pain doesn't go, see an orthopaedic doctor
function xray() { var s = '<rect x="50" y="130" width="230" height="400" fill="#1e2226" stroke="' + INK + '" stroke-width="4"/>'; for (var v = 0; v < 17; v++) { var y = 170 + v * 20, w = v > 11 ? 14 : 10; s += '<rect x="' + (153 - w) + '" y="' + y + '" width="' + (2 * w + 4) + '" height="14" rx="4" fill="#e8eef0" opacity=".9"/>'; }
  for (var r = 0; r < 10; r++) { var yr = 180 + r * 22; s += BP.line([[150, yr], [110, yr + 10], [80, yr + 34]], "rgba(232,238,240,.55)", 4) + BP.line([[170, yr], [210, yr + 10], [240, yr + 34]], "rgba(232,238,240,.55)", 4); } return s; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, .2, .8), doc = PERSON.front({ x: 420, y: 440, s: 1.25, outfit: "doctor", breath: .5 + .5 * Math.sin(t * 2.2), face: { mouth: "smile", eyes: Math.sin(t * 2.3) > .96 ? .05 : 1 }, head: { turn: -.4 }, arms: [{ rel: [lerp(-10, -120, k), lerp(128, -40, k)], hand: "point", straight: k > .5 }, {}] });
  return paper() + BP.floor(FL, 60, 600) + appear(at(u, 0, .4), xray()) + doc.svg;
});

// ── the hook card, the bumper and the summary art ──
SCENE.intro = function (svg, t, li) {
  // 0: «اوعى!» — the bag goes onto one shoulder; 1: the catastrophe — the column bends, the trapezius glows; 2: the pains
  var k = li === 0 ? clamp((t - LN[0].start - .3) / 1.2) : 1, o = { x: 300, y: 382, s: 1.25 };
  if (li >= 1) { o.spine = { bend: 7 }; o.trap = [RELAX, glow(t)]; }
  var h = man(o, k), s = BP.floor(382 + 266, 40, 570) + h.svg;
  if (li === 0) s += G('translate(470 90) rotate(-8) scale(' + f(pop((t - LN[0].start) / .5)) + ')', '<rect x="-70" y="-32" width="140" height="64" rx="10" fill="' + CO.RED + '" stroke="' + INK + '" stroke-width="2.4"/>' + T("اوعى!", 0, 14, 36, "#fbf8f1", 800));
  if (li === 1) s += G("", BP.tag(h.T(132, 10)[0], h.T(132, 10)[1], "كارثة", ORANGE, 1, -60), ease((t - LN[1].start - 1) / .4));
  if (li >= 2) { var l2 = LN[2], a = function (dt) { return ease((t - l2.start - dt) / .3); };
    s += ouchK(h.T(140, 14)[0], h.T(140, 14)[1], 36, a(.6)) + ouchK(h.T(40, -26)[0], h.T(40, -26)[1], 36, a(1.4)) + ouchK(h.J.head[0], h.J.head[1] - 70, 36, a(2.6));
    s += iconBox(90, 100, 150, '<clipPath id="fc9"><rect x="-72" y="-72" width="144" height="144"/></clipPath><g clip-path="url(#fc9)">' + PERSON.head([0, 10], 1.9, -6, { face: { mouth: "frown", eyes: Math.sin(t * 2.3) > .96 ? .05 : .8, brows: "worried", look: [.4, .2] } }, PERSON.colors) + '</g>', a(0)); }
  if (li >= 2) { var z = 1 + .22 * ease((t - LN[2].start - 2.9) / 1.8), c = h.T(120, 0); if (z > 1) s = '<g transform="translate(' + f(c[0]) + ' ' + f(c[1]) + ') scale(' + f(z) + ') translate(' + f(-c[0]) + ' ' + f(-c[1]) + ')">' + s + '</g>'; }
  return s;
};
SCENE.bumper = function (u, t) { return BP.icon(90, 105 + 3 * Math.sin(t * 2), 1.15); };
SCENE.outro = function (svg, u, t) {
  var a = man({ x: 180, y: 150, s: .42, trap: [RELAX, glow(t)] }, 1), b = man({ x: 420, y: 150, s: .42, bag: "two" }, 0);
  return BP.floor(150 + 92, 60, 540) + a.svg + b.svg + cross(180, 30, .7, ease(u / .4)) + check(420, 30, .8, ease(u / .4 - .5), OLIVE);
};
