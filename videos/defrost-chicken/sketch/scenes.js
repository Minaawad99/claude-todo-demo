window.CHUNKS = [[0.0, 0.3514, 0.5946], [0.0, 0.5526], [0.0, 0.3077], [0.0, 0.4194], [0.0, 0.3922, 0.7647], [0.0, 0.2941, 0.4588, 0.6, 0.7412], [0.0, 0.2903, 0.6129], [0.0, 0.3636, 0.6364], [0.0, 0.3462, 0.6923], [0.0, 0.24, 0.45, 0.66, 0.87], [0.0, 0.4038, 0.7115], [0.0, 0.2429, 0.5429, 0.8143], [0.0, 0.5918], [0.0, 0.5854], [0.0, 0.2676, 0.5775, 0.7887], [0.0, 0.2453, 0.5472], [0.0, 0.2656, 0.5, 0.7031], [0.0], [0.0, 0.3373, 0.5542, 0.7711], [0.0, 0.3279, 0.7213], [0.0, 0.1791, 0.4478, 0.6567], [0.0, 0.2135, 0.4607, 0.6404, 0.8315], [0.0, 0.2174, 0.4203, 0.6377], [0.0, 0.2667, 0.5444, 0.8667], [0.0, 0.5641], [0.0, 0.6304]];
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

// ── «الفرخة اللي على الرخامة» — shots. Drawings in draw.js (CK.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing while parts change, then flies (~1.8 s) in or out.
// The simulation view (the chicken cut in half, three numbers over it) carries most of the episode; the clock runs inside it.
var W = [320, 393, 1], CUT = [320, 470, 1.9], ICEZ = [300, 470, 1.6];
function hm(h) { var H = Math.floor(h), M = Math.floor((h - H) * 60 + 1e-6); return (H < 10 ? "0" : "") + H + ":" + (M < 10 ? "0" : "") + M; }
function chickenOnCounter(o) { o = o || {}; var s = o.s || .62; return CK.plate(330, 452, 230, { drip: o.drip }) + CK.chicken(330, 452 - 56 * s + 2, s, { ice: o.ice == null ? 1 : o.ice, heat: o.heat }); }
function kit(h, o) { o = o || {}; return paper() + CK.kitchen({ h: h, night: o.night }) + chickenOnCounter(o); }
function cut(h, o) { o = o || {}; h = h + (window.__t % 40) * .004; var st = o.st || CK.sim(h); return paper() + CK.readout(320, 160, st, o.time || hm(h), o.labels) + CK.cutChicken(320, 470, 1.9, st, { arrows: o.arrows, probe: 1 }) + (o.noLegend ? "" : CK.legend(320, 735)); }
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 15 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-21" width="' + w + '" height="42" rx="8" fill="' + col + '"/>' + T(txt, 0, 9, 22, "#fbf8f1", 800)); }
function mom(face, arms, x, y, s) { return PERSON.front({ x: x || 250, y: y || 548, s: s || 1.45, breath: .5 + .5 * Math.sin(window.__t * 1.6), outfit: { base: "woman", over: "apron", colors: { apron: "#f4f2ec" } }, face: face, arms: arms }).svg; }
var MOM_HOLD = [{ to: [240, 456], hand: "relaxed", bend: -1 }, { to: [420, 456], hand: "relaxed", bend: 1 }];

// 4 · «قبل ما نشرح… قاعدة صغيرة» — an empty thermometer
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .6), CK.thermo(300, 110, 480, {})) + T("قاعدة", 470, 150, 40, OLIVE, 800); });
// 5 · bacteria asleep in the ice… they wake from 8 to 63: the danger zone
shot(5, still(320, 393, 1), function (u, d, t) { return paper() + CK.sleepers(320, 330, 1.6, false) + T("بتنام… مش بتموت", 320, 560, 34, BLUE, 800); });
shot([5, 2], still(320, 393, 1), function (u, d, t) { return paper() + CK.thermo(300, 110, 480, { danger: at(u, .1, 1) }) + G("translate(500 380)", CK.colony(0, 0, 3, 1, 4), at(u, .6, .4)); });
shot([5, 4], still(320, 393, 1), function (u, d, t) { return paper() + CK.thermo(300, 110, 480, { danger: 1 }) + G("translate(500 380)", CK.colony(0, 0, 3, 1, 4)) + tag("منطقة الخطر", 170, 330, at(u, .1, .3), 24, ORANGE); });
// 6 · what happens to it on the counter? cut it in two
shot(6, still(320, 393, 1), function (u, d, t) { return kit(8.0); });
shot([6, 2], fly(W, [330, 420, 2.2], 1.8), function (u, d, t) { return kit(8.0) + draw("M170 " + 414 + " H490", at(u, 1.2, .6), ORANGE, 4, ' stroke-dasharray="12 8"'); });
// 7 · 08:00 — the chicken −18, the kitchen 20
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return cut(8, { arrows: 1 }); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { return cut(8, { arrows: 1 }) + chip("المطبخ 20°", 320, 290, ORANGE, at(u, .1, .3)); });
// 8 · heat comes in from outside… like a plate of rice in the microwave
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { var h = lerp(8, 10, at(u, 0, d + 2)); return cut(h, { arrows: 1 }); });
shot([8, 2], still(W[0], W[1], W[2]), function (u, d, t) { var h = lerp(9.4, 10.2, at(u, 0, d + 1)); return cut(h, { arrows: 1 }) + iconBox(510, 300, 190, G("translate(0 20) scale(.8)", CK.ricePlate(0, 0, 1)), at(u, .1, .3)); });
// 9 · why does the middle lag? melting ice soaks the heat up and stays at 0 until it has all melted
shot(9, fly(W, ICEZ, 1.8), function (u, d, t) { return cut(10.6, { arrows: 1 }); });
shot([9, 2], still(ICEZ[0], ICEZ[1], ICEZ[2]), function (u, d, t) {
  return cut(10.6, { arrows: 1 }) + iconBox(470, 370, 170, CK.iceCube(-10, 40, .9, .25 * at(u, 0, d)) + arrow(-70, -40, -30, 0, ORANGE, 4, at(u, .1, .4)) + arrow(70, -50, 30, -10, ORANGE, 4, at(u, .3, .4)) + N("0°", 0, -46, 26, BLUE), at(u, 0, .3));
});
// 10 · while there's ice the middle stays below zero; the outside doesn't
shot(10, fly(ICEZ, W, 1.8), function (u, d, t) { return cut(lerp(10.6, 11.6, at(u, 0, d + 1)), { arrows: 1 }); });
shot([10, 2], still(W[0], W[1], W[2]), function (u, d, t) { return cut(11.65, { arrows: 1 }) + G("", '<rect x="420" y="108" width="140" height="70" rx="10" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>', at(u, 0, .3)); });
// 11 · 12:07 — the skin passes 8 °C: the danger zone. The middle is still −6
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return cut(lerp(11.7, 12.12, at(u, 0, d)), { arrows: 1 }); });
shot([11, 2], fly(W, [400, 440, 1.7], 1.8), function (u, d, t) { return cut(12.12, { arrows: 1 }) + chip("منطقة الخطر", 470, 300, ORANGE, at(u, 1.2, .3)); });
shot([11, 3], fly([400, 440, 1.7], W, 1.8), function (u, d, t) { return cut(12.2, { arrows: 1 }) + G("", '<rect x="60" y="108" width="140" height="70" rx="10" fill="none" stroke="' + BLUE + '" stroke-width="3"/>', at(u, 1, .3)); });
// 12 · here the bacteria start doubling, about every 20 minutes
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return cut(12.3, { arrows: 1 }) + inset(470, 360, 120, '<rect x="-130" y="-130" width="260" height="260" fill="' + CK.C.DANGER + '" opacity=".55"/>' + CK.colony(0, 0, 1, 1.4, 1), at(u, 0, .3)) + label(150, 500, 300, 430, "", ORANGE, 1, 1); });
shot([12, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var n = Math.pow(2, Math.min(4, Math.floor(at(u, 0, d) * 4.99))); return cut(12.3, { arrows: 1 }) + inset(470, 360, 120, '<rect x="-130" y="-130" width="260" height="260" fill="' + CK.C.DANGER + '" opacity=".55"/>' + CK.colony(0, 0, n, 1.1, 1), 1) + CK.timer(120, 615, 44, (t * .5) % 1, "20 دقيقة");
});
// 13 · the real surprise waits for you at four o'clock
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.clock(320, 360, 170, lerp(12.3, 15.6, at(u, 0, d + .5))) + T("؟", 540, 200, 120, ORANGE, 800); });
// 14 · bio: the drawing blurs, a hand taps the link
shot(14, still(W[0], W[1], W[2]), function (u, d, t) {
  var tap = (t * .9) % 1, hy = 380 - 18 * Math.max(0, Math.sin(tap * Math.PI));
  return '<g filter="url(#soft)" opacity=".75">' + cut(12.3) + '</g>' + CK.phone(320, 400, 1.3, pop(at(u, 0, .4)), tap < .5 ? tap * 2 : 0) +
    G("", PERSON.hand([360, hy + 120], -Math.PI / 2 - .25, "point", 1, 2.6, PERSON.colors), at(u, .3, .3));
});
// 15 · back to the chicken. 15:55 — the last of the ice melts
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return cut(lerp(14.8, 15.92, at(u, .3, d + 1)), { arrows: 1 }); });
shot([15, 2], fly(W, ICEZ, 1.8), function (u, d, t) { return cut(15.92, { arrows: 1 }) + chip("آخر تلج", 300, 600, BLUE, at(u, 1.2, .3)); });
// 16 · the skin sat in the danger zone for nearly five hours — the day as two curves
shot(16, fly(ICEZ, W, 1.8), function (u, d, t) { return paper() + CK.chart(110, 180, 460, 380, lerp(8, 16, at(u, 0, d + 1.5))); });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.chart(110, 180, 460, 380, 16, {}) + G("", '<circle cx="' + f(240 + 330 * ((t * .25) % 1)) + '" cy="196" r="7" fill="' + ORANGE + '"/>', .8) + measure(240, 160, 570, 160, at(u, 0, .8), "") + G("", T("قرب 5 ساعات", 405, 140, 30, ORANGE, 800), at(u, .6, .3)); });
// 17 · the fix? the fridge
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.fridgeOpen(320, 400, 1.15, { ice: 1 }); });
// 18 · the fridge never passes 4 °C, so the chicken never enters the danger zone; it takes about a day
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var hh = lerp(0, 20.6, at(u, 0, d + 2)) + (t % 40) * .004, st = CK.simF(hh); return paper() + CK.readout(320, 160, st, hm((22 + hh) % 24), { l2: hh < 2 ? "بالليل" : "تاني يوم" }) + CK.cutChicken(320, 470, 1.9, st, { probe: 1 }) + CK.legend(320, 735) + chip("التلاجة 4°", 320, 290, BLUE, at(u, .1, .3)); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { var st = CK.simF(20.6 + u * .02); return paper() + CK.readout(320, 160, st, hm((18.53 + u * .02) % 24), { l2: "تاني يوم" }) + CK.cutChicken(320, 470, 1.9, st, { probe: 1 }) + CK.legend(320, 735) + chip("حوالي 21 ساعة", 320, 290, INK, at(u, .1, .3)); });
// 19 · so from the freezer to the fridge the night before, cook it the next day
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .4, 1.4); return paper() + CK.kitchen({ h: 22, night: true }) + tag("فريزر", 600, 120, 1, 18, BLUE) + tag("تلاجة", 600, 560, 1, 18, BLUE) +
  '<path d="M560 200 Q480 330 560 440" stroke="' + BLUE + '" stroke-width="4" fill="none" stroke-dasharray="10 8"/>' + G("translate(" + f(lerp(560, 560, k)) + " " + f(lerp(200, 440, k)) + ") translate(" + f(-80 * Math.sin(k * Math.PI)) + " 0) scale(.42)", CK.chicken(0, 0, 1, { ice: 1 })); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.fridgeOpen(320, 400, 1.15, { ice: .2 }) + iconBox(520, 110, 150, CK.clock(0, 0, 55, 18.5), at(u, .1, .3)); });
// 20 · in a hurry? a sealed bag in cold water, change the water every half hour
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.coldBowl(320, 480, 1.25, { ice: .6 }); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.coldBowl(320, 480, 1.25, { ice: .5 }) + CK.timer(500, 180, 64, at(u, 0, d + .5), "كل نص ساعة"); });
// 21 · many think cooking kills everything… no. Some bacteria leave toxins the heat can't touch
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.potFlame(320, 520, 1.3) + CK.colony(320, 300, 6, 1.4, 5); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.potFlame(320, 520, 1.3) + CK.colony(320, 300, 6, 1.4, 5, { dead: true }) + cross(320, 300, 1.6, at(u, .1, .4)) + G("", CK.toxin(220, 250, 2) + CK.toxin(420, 260, 2) + CK.toxin(330, 380, 2) + CK.toxin(250, 360, 2), at(u, .7, .4)); });
shot([21, 4], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.potFlame(320, 520, 1.3) + G("", CK.toxin(220, 250, 2.4) + CK.toxin(420, 260, 2.4) + CK.toxin(330, 380, 2.4) + CK.toxin(250, 360, 2.4)) + label(420, 260, 520, 170, "سموم", CK.C.TOX, at(u, .1, .5), 22); });
// 22 · bottom line: warm outside, frozen inside, bacteria at work in between
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return cut(13, { arrows: 1, noLegend: true }) + callout("1", 140, 330, at(u, .1, .3), 22) + callout("2", 320, 650, at(u, .9, .3), 22) + callout("3", 470, 340, at(u, 1.7, .3), 22); });
// 23 · the oddest: rinsing raw chicken under the tap splashes bacteria over the sink and counter
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.sinkSplash({ k: at(u, .3, 2.2) }); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: mom sets the frozen chicken on the counter at 8. line 1: cut open — ice inside, danger outside. line 2: on the table
  if (li === 0) { var k = ease((t - LN[0].start) / 1.2); return G("translate(-16 -80) scale(1)", CK.kitchen({ h: 8, front: false, clockX: 480 }) + mom({ mouth: "smile", look: [.4, .6] }, MOM_HOLD, 330, 485, 1.5) + CK.kitchenFront({}) + G("translate(0 " + f(-30 * (1 - k)) + ")", chickenOnCounter({ s: .5 }))); }
  if (li === 1) { var st = CK.sim(15.92); return CK.cutChicken(300, 380, 1.75, st, { arrows: 1 }) + tag("متلّجة", 300, 150, ease((t - LN[1].start) / .3), 28, BLUE) + tag("بايظة", 470, 560, ease((t - LN[1].start - 1) / .3), 28, ORANGE); }
  return '<ellipse cx="300" cy="470" rx="250" ry="56" fill="#f6f3ec" stroke="#2a2016" stroke-width="3"/>' + CK.chicken(300, 430, 1.25, { cooked: 1 }) + T("!", 520, 220, 120, ORANGE, 800);
};
SCENE.bumper = function (u, t) { return CK.plate(90, 150, 150) + CK.chicken(90, 128, .5, { ice: 1 }); };
SCENE.outro = function (svg, u, t) {
  return CK.cutChicken(300, 160, 1.05, CK.sim(13), { arrows: 1 }) + callout("1", 140, 60, ease(u / .3)) + callout("2", 200, 120, ease(u / .3 - .5)) + callout("3", 300, 150, ease(u / .3 - 1)) + callout("4", 440, 60, ease(u / .3 - 1.5));
};
