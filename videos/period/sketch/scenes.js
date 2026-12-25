window.CHUNKS = [[0.0, 0.3846, 0.6154], [0.0, 0.3231, 0.5538, 0.8], [0.0, 0.4194], [0.0], [0.0, 0.1754, 0.609], [0.0, 0.2952, 0.5286], [0.0, 0.2763, 0.5345], [0.0, 0.4874], [0.0], [0.0, 0.2805, 0.6883], [0.0, 0.2408, 0.4771, 0.8624], [0.0, 0.6223], [0.0, 0.3737], [0.0, 0.213, 0.4142, 0.7949], [0.0, 0.3896], [0.0, 0.3445, 0.8629], [0.0, 0.316, 0.6743], [0.0, 0.2841, 0.5599], [0.0, 0.5579, 0.8105], [0.0, 0.2427, 0.3897, 0.4854, 0.7767], [0.0, 0.1438, 0.4052, 0.7222, 0.8448], [0.0, 0.4767, 0.7802, 0.9202], [0.0, 0.4084, 0.6178], [0.0], [0.0, 0.6304]];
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
// appear: grey and faint first, then full colour (reference: every new thing). k 0..1. Ramp it over 0.2–0.3 s only, as the «طب إزاي؟» videos do
// (v01, v13): a drawing is never left pale or uncoloured for seconds (the user flagged that after «قمل العانة»).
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
  if (k > 0.55) s += '<g opacity="' + f(clamp((k - 0.55) / 0.3)) + '">' + T(text, tx, ty, sz, col, 700, left ? "start" : "end").replace('<text ', '<text paint-order="stroke" stroke="' + PAPER + '" stroke-width="6" stroke-linejoin="round" ') + '</g>';   // a paper halo so the name reads over the drawing («الولادة»)   // RTL: "start" is the right-hand end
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
// holdFly(a, b, u0, dur): hold on a, then at u0 the «طب إزاي؟» fly onto b — use it on any shot that would stand still
// longer than ~2 s (qa.py --steady counts the still stretches); camPath chains several holds and flies in one shot
function holdFly(a, b, u0, dur) { return function (u) { var k = ease((u - u0) / (dur || 1.8)); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), a[2] * Math.pow(b[2] / a[2], k)]; }; }
function camPath(a, keys) { return function (u) { var c = a; for (var i = 0; i < keys.length; i++) { var kk = keys[i], k = ease((u - kk[0]) / kk[1]), b = kk[2]; if (k <= 0) break; c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; } return c; }; }
function still(x, y, z) { return function () { return [x, y, z || 1]; }; }
var XF = 0.45;   // crossfade length (s)
window.SCENE = window.SCENE || {};
window.__t = 0;
// autoShade(root): the user's rule — every drawing looks solid, even a shape drawn without vol(). After a frame is built, every
// filled closed shape (path, ellipse, circle, rect, polygon) bigger than 22 units that has no shading yet gets a copy with the
// «solid» edge filter on top (shade inside the lower-right edge, light inside the upper-left). Skipped: text, images, lines,
// see-through fills, anything under a filter (the person kit shades itself), shapes vol()/solid() already shaded, the paper,
// and anything inside an element with data-flat (use it for a flat diagram, a chart, a caption box).
function autoShade(root) {
  if (!root || !root.querySelectorAll) return;
  var els = root.querySelectorAll("path,ellipse,circle,rect,polygon");
  for (var i = 0; i < els.length; i++) {
    var e = els[i], fill = e.getAttribute("fill"), st = e.getAttribute("style") || "";
    if (fill == null && !/fill:/.test(st)) continue;
    if (!fill || fill === "none" || /^url\(/.test(fill) || fill === "transparent" || e.hasAttribute("filter")) continue;
    if (+(e.getAttribute("opacity") || 1) < .35 || +(e.getAttribute("fill-opacity") || 1) < .35) continue;
    if (e.closest("defs,clipPath,mask,pattern,[filter],[data-flat],text")) continue;
    var n1 = e.nextElementSibling, n2 = n1 && n1.nextElementSibling;
    if ((n1 && /sol/.test(n1.getAttribute("filter") || "")) || (n2 && /sol/.test(n2.getAttribute("filter") || "") && n2.getAttribute("d") === e.getAttribute("d"))) continue;
    var b; try { b = e.getBBox(); } catch (x) { continue; }
    if (b.width < 22 || b.height < 22 || b.width > 1200 || b.height > 1200) continue;
    var c = e.cloneNode(false); c.removeAttribute("stroke"); c.removeAttribute("stroke-width"); c.removeAttribute("style"); c.removeAttribute("id");
    c.setAttribute("fill", "#000"); c.setAttribute("stroke", "none"); c.setAttribute("filter", "url(#solid)"); c.setAttribute("pointer-events", "none");
    e.parentNode.insertBefore(c, e.nextSibling);
  }
}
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
  autoShade(A); autoShade(B);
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

// ── real drawings (the user's rule after «الولادة»): trace the outline from a real photo or diagram (tools/trace.py),
// draw it as a smooth curve through those points, then give every part volume and shade.
// CRd(pts, closed): a smooth Catmull-Rom path through traced points (keeps the real proportions, never shrinks the shape)
function CRd(pts, closed, tens) {
  tens = tens == null ? 1 : tens; var n = pts.length, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]), m = closed ? n : n - 1;
  for (var i = 0; i < m; i++) { var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { p0 = pts[Math.max(i - 1, 0)]; p3 = pts[Math.min(i + 2, n - 1)]; }
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6 * tens) + " " + f(p1[1] + (p2[1] - p0[1]) / 6 * tens) + " " + f(p2[0] - (p3[0] - p1[0]) / 6 * tens) + " " + f(p2[1] - (p3[1] - p1[1]) / 6 * tens) + " " + f(p2[0]) + " " + f(p2[1]); }
  return d + (closed ? " Z" : "");
}
// vol(pts, kind): the volume layer over a shape — "vol" (default, round parts: bones, organs, limbs, a head),
// "volSoft" (big parts: a body, a wall, a tank), "volIn" (a hollow seen from inside: a cavity, a pipe's bore)
// Every vol() also lays the «solid» edge filter (template.html) over the shape, as in «الولادة» (the user's look for every video)
function vol(pts, kind) { var d = CRd(pts, true); return '<path d="' + d + '" fill="url(#' + (kind || "vol") + ')" stroke="none"/>' + (kind === "volIn" ? "" : '<path d="' + d + '" fill="#000" filter="url(#solid)"/>'); }
// solid(pts, fill, sw, kind): a traced part with its fill, its volume and its ink outline, in one call
function solid(pts, fill, sw, kind) { var d = CRd(pts, true); return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#' + (kind || "vol") + ')"/>' + (kind === "volIn" ? "" : '<path d="' + d + '" fill="#000" filter="url(#solid)"/>') + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
// shadeBand(pts, w, op): a band of darker hatching along the shade side of a part (clip it to the part with clipPts)
function shadeBand(pts, w, op) { return '<path d="' + CRd(pts, false) + '" stroke="url(#hatchD)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function clipPts(pts, inner) { var id = "cp" + (++CLIPN); return '<clipPath id="' + id + '"><path d="' + CRd(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// alive(t, seed, amp, speed): a small breathing / drifting value, so nothing alive stands frozen (a baby, an organ, a cord)
function alive(t, seed, amp, speed) { return (amp || 1) * (Math.sin(t * (speed || 1) + seed) * .7 + Math.sin(t * (speed || 1) * 2.3 + seed * 1.7) * .3); }

// ── «أيام الدورة» — shots. Drawings: uterus.js, things.js, women.js, animals.js, scenes2.js (PR.*, from real photos, ../refs/SOURCES.md),
// approved on ../review-drawings.jpg. Camera: dead still, then an eased fly onto the part being talked about.
// Life: blood cells flow, the womb contracts, she breathes. People: person kit + measured movements (mocap clips).
var Z = KH, W = [320, 393, 1], Q = { RED: "#c22521", TEAL: "#4f8a7a", BLUE: "#4a6f8a", OR: "#bd552f", GOLD: "#a8740f", PUR: "#7a3f96", BR: "#7a5233", INK: "#2a2016", PINK: "#b25a5f" };
(function () { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS + PR.DEFS; document.body.insertBefore(s, document.body.firstChild); })();   // gradients once, first in the page
// the drawings carry their own shading (approved without the automatic edge filter)
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK(line, chunk, delay, length) = 0→1 from there
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function LK(l, c, dl, len) { return clamp((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
// camera: from a, then flies [line, chunk, delay, length, [x, y, zoom]]
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" direction="rtl" text-anchor="middle" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", bx(0, 0, sz, txt, col, txt.length * sz * .62 + 32)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .64 + 28, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), ex = lerp(px, ax, a), ey = lerp(py, ly, a), d = "M" + f(px) + " " + f(py) + " L" + f(ex) + " " + f(ey);
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="5" fill="#2a2016" stroke="#fff" stroke-width="1.6"/>' + op(b, bx(lx, ly, sz, txt, col, w)); }
function arw(a, b, col, w, bend, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var mx = (a[0] + b[0]) / 2 + (bend || 0), my = (a[1] + b[1]) / 2 - Math.abs(bend || 0) * .4, e = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], m = [lerp(a[0], mx, k), lerp(a[1], my, k)]; if (bend) e = [(1 - k) * (1 - k) * a[0] + 2 * k * (1 - k) * mx + k * k * b[0], (1 - k) * (1 - k) * a[1] + 2 * k * (1 - k) * my + k * k * b[1]]; var an = Math.atan2(e[1] - m[1], e[0] - m[0]) * 57.3, d = "M" + f(a[0]) + " " + f(a[1]) + "Q" + f(m[0]) + " " + f(m[1]) + " " + f(e[0]) + " " + f(e[1]); w = w || 9;
  return '<path d="' + d + '" stroke="#2a2016" stroke-width="' + (w + 4) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"/><path d="M-4 ' + (-w * 1.7) + "L" + (w * 2.4) + " 0L-4 " + (w * 1.7) + 'Z" fill="' + col + '" stroke="#2a2016" stroke-width="2" transform="translate(' + f(e[0]) + " " + f(e[1]) + ") rotate(" + f(an) + ')"/>'; }
function mols(kind, n, x0, y0, x1, y1, s, sd, cols, keep) { var o = "", c = cols || 1, r = Math.ceil(n / c), t = window.__t; for (var i = 0; i < n; i++) { var x = x0 + ((i % c + .5) / c + (c > 1 ? (Z.rnd(i * 3.7 + sd) - .5) * .12 : (Z.rnd(i * 3.7 + sd) - .5) * .8)) * (x1 - x0), y = y0 + ((Math.floor(i / c) + .5) / r + (i % c % 2) * .08) * (y1 - y0), q = keep ? keep(i) : 1; if (q > .01) o += PR.mol(x + Math.sin(t * 1.1 + i * 2) * 9, y + Math.cos(t * 1.3 + i) * 8, s * q * (.85 + Z.rnd(i) * .3), kind, i * 47 + t * 9); } return o; }
var PAIN = { eyes: .12, brows: "worried", mouth: "frown", look: [0, .6] }, SOFT = { eyes: .5, brows: "neutral", mouth: "smile", look: [0, .3] };
function mix(a, b, k) { return { eyes: lerp(a.eyes, b.eyes, k), brows: k > .5 ? b.brows : a.brows, mouth: k > .5 ? b.mouth : a.mouth, look: [0, lerp(a.look[1], b.look[1], k)] }; }

// ── 3 · where? the pelvis, then in onto the womb ──
sc(3, flies([320, 400, 1.06], [[4, 0, -.15, .95, [320, 402, 1.75]]]), function (u, t) { return PR.bones({ x: 320, y: 412, s: 1.03 }) + PR.womb({ x: 320, y: 424, s: .56, lin: 20 }) + lab(110, 280, 118, 90, "الحوض", Q.BR, (u - .15) / .5) + lab(334, 372, 440, 250, "الرحم", Q.RED, KK(4, 0, .1, .4), 18); });
// ── 4 · a hollow muscle the size of her fist, with a soft lining ──
sc([4, 1], flies(W, [[4, 2, -.1, 1.1, [300, 235, 1.8]]]), function (u, t) { var k = ease((u - .55) / .5);
  return PR.womb({ x: 320, y: 262, s: .84, lin: 20 }) + lab(402, 200, 540, 56, "عضلة", Q.PINK, (u - .1) / .5) + G("translate(0 " + f((1 - k) * 330) + ")", PR.fist({ x: 320, y: 616, s: .84 })) + chip(510, 640, "نفس الحجم", Q.BR, (u - 1.0) / .35) + lab(268, 230, 186, 100, "البطانة", Q.RED, KK(4, 2, .35, .5), 17); }, "in");
// ── 5 · the lining grows: thin on the left, and this one rises ──
sc(5, flies(W, [[5, 1, -.1, .95, [452, 430, 1.5]], [5, 2, -.05, .9, W]]), function (u, t) { var g = lerp(.04, 1, ease((u - .3) / 2.7));
  return PR.block({ x: 172, y: 520, s: .56, W: 480, th: 0 }) + PR.block({ x: 458, y: 520, s: .56, W: 480, th: g }) + arw([130, 380], [325, 306], Q.TEAL, 9, 10, (u - .3) / 1.2) + chip(172, 690, "كام مللي", Q.BR, KK(5, 2, .1, .35)) + chip(458, 690, "1.5 سم", Q.RED, KK(5, 2, .8, .35)) + lab(476, 420, 430, 250, "عروق دم", Q.RED, KK(5, 1, .2, .4) * (1 - KK(5, 2, -.1, .3)), 20); });
// ── 6 · like soil made ready for a seed; the seed is the fertilised egg ──
sc(6, flies([320, 420, 1.08], [[6, 1, 0, .9, [320, 440, 1.32]]]), function (u, t) { return PR.soil({ x: 320, y: 520, rain: 1 - KK(6, 1, .1, .5), seed: KK(6, 1, -.05, .55), grow: 0 }); });
sc([6, 2], flies(W, [[6, 2, .55, 1.0, [310, 270, 1.4]]]), function (u, t) { var k = ease(u / 1.15); return PR.block({ x: 320, y: 500, th: 1, pro: .5 }) + PR.egg(300 - 60 * (1 - k), lerp(-60, 196, k) + Math.sin(t * 1.4) * 5, 1.7) + lab(330, 176, 440, 92, "البويضة", Q.BR, (u - .9) / .45, 20); });
// ── 7 · progesterone, from the yellow body in the ovary, keeps it going ──
sc(7, flies(W, [[7, 1, -.1, .9, [310, 262, 1.2]]]), function (u, t) { var o = ""; for (var i = 0; i < 9; i++) { var v = (t * .2 + i / 9) % 1, x = lerp(300, 110 + (i * 53) % 430, sm(0, .8, v)), y = lerp(216, 610, v); o += op(Math.min(1, v * 6, (1 - v) * 5), PR.mol(x + 8 * Math.sin(t * 1.3 + i), y, .62 + .2 * v, "prog", i * 47 + t * 12)); }
  return PR.block({ x: 320, y: 730, s: .8, th: .62, pro: .7 + .3 * Math.sin(t * 2) }) + PR.ovaryCut({ x: 320, y: 214, s: .98, k: 1 }) + o + lab(300, 160, 158, 44, "الجسم الأصفر", Q.GOLD, (u - .2) / .5, 19) + chip(500, 44, "المبيض", Q.BR, (u - .1) / .35, 21) + chip(306, 402, "بروجسترون", Q.GOLD, KK(7, 1, .35, .35), 25); });
// ── 8 · and if no seed comes? the soil waits, dries; the hormone drops ──
sc(8, flies([320, 560, 1.16], [[9, 0, -.12, .8, [320, 200, 1.32]]]), function (u, t) { var k = KK(9, 0, 0, .9); return PR.soil({ x: 320, y: 590, s: .86, dry: ease((u - .15) / 1.4) }) + op(KK(9, 0, -.25, .4), PR.ovaryCut({ x: 226, y: 184, s: .8, k: 1 - k }) + op(1 - k * .9, PR.mol(424, 120 + 60 * k, 1.1 * (1 - .5 * k), "prog", 20 + t * 14)) + op(1 - k, PR.mol(448, 220 + 70 * k, .8, "prog", 80 + t * 11))) + arw([524, 90], [524, 250], Q.GOLD, 13, 0, LK(9, 0, .1, .5)) + chip(440, 316, "الهرمون بينزل", Q.GOLD, KK(9, 0, .25, .35), 21); });
// ── 9 · the arteries that feed the lining clamp shut ──
sc([9, 1], flies([320, 560, 1.12], [[9, 2, -.35, .8, [320, 220, 1.12]]]), function (u, t) { var k = KK(9, 2, -.05, .8); return PR.block({ x: 320, y: 610, s: .8, th: 1, pinch: k, pale: KK(9, 2, .2, 1) }) + op(KK(9, 2, -.42, .4), PR.vessel({ x: 170, y: 176, s: .92, k: 0 }) + PR.vessel({ x: 470, y: 176, s: .92, k: k })) + arw([284, 176], [350, 176], Q.RED, 9, 0, LK(9, 2, -.1, .35)) + chip(170, 320, "شريان مفتوح", Q.TEAL, KK(9, 2, -.1, .3), 20) + chip(470, 320, "مقفول", Q.RED, KK(9, 2, .4, .3), 22); });
// ── 10 · the top layer dies and falls piece by piece, with the blood of the open vessels; that is the period ──
sc(10, flies([320, 360, 1.12], [[10, 1, -.05, .9, [320, 440, 1]], [10, 2, .1, 1.0, [320, 380, 1.45]]]), function (u, t) { return PR.block({ x: 320, y: 420, s: 1.05, th: 1, pinch: 1, pale: lerp(.35, 1, ease(u / .9)), shed: 1 - Math.pow(1 - clamp((t - CS(10, 1) + .35) / 2.9), 1.35), fall: 420 }) + lab(336, 416, 446, 560, "عروق مفتوحة", Q.RED, KK(10, 2, .5, .4), 18); });
function wombDay(t, o) { return PR.womb(Object.assign({ x: 320, y: 262, s: .9, lin: 7, raw: 1, sq: .4, wave: (t * .4) % 1.4 }, o || {})) + PR.calendar({ x: 320, y: 620, s: .72, red: 5 }); }
sc([10, 3], still(320, 393, 1), function (u, t) { return wombDay(t); });
// ── 11–12 · the link line, then back to the womb ──
sc(11, still(320, 393, 1), function (u, t) { var back = t >= CS(12); return LINKHOOK.frame(wombDay(t), back ? t - CS(12) : u, { phase: back ? "out" : "in" }); });   // one shot, so the phone is never seen twice in a crossfade
sc([12, 1], flies(W, [[12, 1, .25, .95, [304, 372, 1.1]]]), function (u, t) { var sy = 540, w = PR.woman("crampSofa", 1.2 + u * 1.15, { x: 296, y: sy - 38, s: 2.1, fine: true, legs: "sit", face: PAIN }); return PR.sofa({ x: 320, y: sy, s: 1.12, w: 500, pillow: true }) + w.svg + PR.throb(296, sy - 86, 50); });
// ── 13 · prostaglandin out of the lining into the muscle; the muscle wrings itself; what is inside comes down ──
var PGS = [[-104, -136], [-108, -62], [-84, 16], [104, -136], [108, -62], [84, 16], [-46, -166], [46, -166], [-60, 86], [60, 86]];
function bdrop(x, y, r) { return '<path transform="translate(' + f(x) + " " + f(y) + ") scale(" + (r / 10).toFixed(2) + ')" d="M0 -19C5 -10 10 -4 10 3A10 10 0 1 1 -10 3C-10 -4 -5 -10 0 -19Z" fill="url(#prBlood)" stroke="#4a0a0d" stroke-width="1.8"/><ellipse cx="' + f(x - r * .35) + '" cy="' + f(y) + '" rx="' + f(r * .2) + '" ry="' + f(r * .38) + '" fill="#fff" opacity=".85"/>'; }
sc(13, flies([320, 330, 1.42], [[13, 1, .1, .9, W], [13, 3, -.1, 1.0, [320, 520, 1.3]]]), function (u, t) { var c = KK(13, 2, 0, .4), b = c * (.5 + .5 * Math.sin((t - CS(13, 2)) * 5.2 - 1.2)), dn = T_(13, 3);
  var M = PGS.map(function (p, i) { var q = ease((u - .05 - (i % 5) * .09) / 1.1); return q <= 0 ? "" : op(q * 3, PR.mol(320 + lerp(p[0] * .1, p[0], q) * (1 - .17 * b) + 6 * Math.sin(t * 1.4 + i), 390 + lerp(p[1] * .16, p[1], q) + 6 * Math.cos(t * 1.2 + i), lerp(.3, .6, q), "pg", i * 47 + t * 10)); }).join("");
  var A = c <= 0 ? "" : op(c, [[140, 236, 205, 262], [500, 236, 435, 262], [156, 430, 226, 420], [484, 430, 414, 420]].map(function (a) { var s = 8 * b, d = a[0] < 320 ? 1 : -1; return arw([a[0] + d * s, a[1]], [a[2] + d * s, a[3]], Q.RED, 9); }).join(""));
  var D = dn <= 0 ? "" : [0, 1, 2, 3, 4].map(function (i) { var v = (dn * .75 + i * .23) % 1.15; return v > 1 || dn * .75 < i * .1 ? "" : bdrop(320 + 5 * Math.sin(i * 2.4), 628 + 140 * v * v, 11 * (1 - .2 * v)); }).join("");
  return PR.womb({ x: 320, y: 400, s: 1.05, lin: 12, raw: dn > 0 ? Math.min(1, dn / .8) : 0, sq: lerp(.1, 1.75, b), wave: c > 0 ? (t * .7) % 1.4 - .1 : null, adn: false }) + M + A + D + chip(320, 56, "بروستاجلاندين", Q.PUR, KK(13, 1, .15, .35), 27); });
// ── 14 · like wringing a wet towel ──
sc(14, flies([330, 330, 1.02], [[14, 0, .5, .9, [336, 390, 1.12]]]), function (u, t) { return PR.wring({ x: 330, y: 330, s: .56, k: sm(.1, 1.45, u) }); });
// ── 15 · it squeezes its own artery: less blood reaches the muscle, and that hurts ──
sc(15, flies(W, [[15, 1, -.1, .9, [330, 390, 1.42]]]), function (u, t) { var k = ease((u - .1) / .95), h = KK(15, 2, -.05, .25); return PR.fibres({ x: 320, y: 390, s: 1.12, k: k * (.93 + .07 * Math.sin(t * 5)) }) + arw([60, 250], [150, 300], Q.RED, 10, 0, (u - .1) / .4) + arw([580, 250], [490, 300], Q.RED, 10, 0, (u - .1) / .4) + arw([60, 560], [150, 500], Q.RED, 10, 0, (u - .2) / .4) + arw([580, 560], [490, 500], Q.RED, 10, 0, (u - .2) / .4) + lab(372, 376, 440, 212, "شريان مخنوق", Q.RED, KK(15, 1, .25, .4), 19) + op(h, PR.throb(320, 400, 120)); });
// ── 16 · it spreads to the back and the thighs, and the bowel moves too ──
sc(16, flies([225, 380, 1.16], [[16, 2, -.15, .8, [330, 430, 1.04]]]), function (u, t) { var w = PR.woman("backPain", 1.6 + u * 1.0, { x: 225, y: 440, s: 1.75, fine: true, face: PAIN, pose: function (p) { p.arms[1].behind = true; p.arms[1].rel = [p.arms[1].rel[0] - 22, p.arms[1].rel[1] + 6]; } }), b = KK(16, 2, -.1, .45);
  return w.svg + PR.throb(225, 400, 40) + op(KK(16, 1, -.1, .3), PR.throb(262, 372, 36)) + op(KK(16, 1, .3, .3), PR.throb(186, 580, 36) + PR.throb(266, 580, 36)) + (b > 0 ? G("translate(486 520) scale(" + f(pop(b) * 100) / 100 + ") translate(-486 -520)", '<path d="M262 400L402 440L396 590Z" fill="#fff2d8" opacity=".6"/><circle cx="486" cy="520" r="122" fill="#f6e2d2" stroke="#2a2016" stroke-width="4"/>' + PR.bowel({ x: 484, y: 520, s: .82, k: 1 })) : "") + chip(486, 672, "الأمعاء كمان", Q.OR, KK(16, 2, .35, .35), 22); });
// ── 17 · warmth on the belly, about as good as the painkiller in one trial ──
sc(17, flies([320, 400, 1.0], [[17, 1, -.1, .9, [320, 480, 1.32]], [17, 2, -.05, .9, W]]), function (u, t) { var w = PR.woman("holdBottle", 2.4 + .8 * Math.sin(u * 1.25 - 1.57), { x: 320, y: 640, s: 2.35, fit: "h", fine: true, face: mix(PAIN, SOFT, KK(17, 1, .3, .5)), nod: .15 }), wr = w.joints.wr, by = (wr[0][1] + wr[1][1]) / 2, b = KK(17, 1, -.35, .5);
  return w.svg + op(1 - KK(17, 1, -.2, .5), PR.throb(320, by, 60)) + (b > 0 ? op(b * 2, PR.hotBottle({ x: 320, y: by - 14 + (1 - b) * 150, s: .7, heat: KK(17, 1, .1, .5) })) : "") + PR.hold(w, by + 16) +
    op(KK(17, 2, .5, .35), '<rect x="30" y="52" width="196" height="150" rx="14" fill="#fbf3e0" stroke="#2a2016" stroke-width="2.6"/>' + PR.hotBottle({ x: 76, y: 128, s: .3, heat: 0 }) + '<path d="M122 118H144M122 134H144" stroke="#2a2016" stroke-width="6" stroke-linecap="round"/>' + PR.pill(186, 126, 1.2)); });
// ── 18 · ibuprofen makes less of it; ask your doctor first ──
sc(18, flies(W, [[18, 0, .7, 1.0, [320, 430, 1.05]]]), function (u, t) { var pk = ease((u - .1) / .6), gone = function (i) { return i === 3 || i === 6 ? 1 : 1 - ease((u - .95 - (i % 5) * .13) / .5); };
  return PR.blister({ x: 320, y: 150, s: 1.15, open: 1 }) + PR.pill(320, lerp(190, 330, pk), lerp(1, 1.7, pk), 0) + '<path d="M320 400V760" stroke="#2a2016" stroke-width="2" stroke-dasharray="7 7"/>' + mols("pg", 10, 24, 400, 306, 720, .78, 2, 2) + mols("pg", 10, 334, 400, 616, 720, .78, 6, 2, gone) + chip(170, 742, "قبل", Q.PUR, (u - .5) / .35) + chip(480, 742, "بعد", Q.TEAL, (u - 1.1) / .35); });
function doctor(x, y, s, t, o) { o = o || {}; return PERSON.front({ x: x, y: y, s: s, outfit: "doctorHijab", breath: .5 + .5 * Math.sin(t * 2), head: { tilt: 2.5 * Math.sin(t * 1.3), nod: .12 + .1 * Math.sin(t * 2.6), turn: o.turn || 0 }, face: { eyes: (t % 2.7) > 2.58 ? .1 : o.eyes || .9, brows: o.brows || "neutral", mouth: o.mouth || (Math.sin(t * 11) > .1 ? "talk" : o.rest || "smile"), look: o.look || [0, 0] }, arms: [{}, {}] }).svg; }
sc([18, 1], flies([320, 400, 1.0], [[18, 1, .3, .9, [320, 330, 1.18]]]), function (u, t) { return doctor(320, 720, 2.7, t) + G("translate(116 176)", '<circle r="74" fill="#fbf3e0" stroke="#2a2016" stroke-width="3"/>' + PR.pill(0, 0, 2) + '<text x="0" y="-86" text-anchor="middle" style="font:800 64px \'Noto Sans Arabic\';fill:#bd552f">؟</text>', ease(u / .4)); });
// ── 19 · «bad blood»? no. blood of her blood, and the lining: about three tablespoons ──
sc(19, flies([320, 220, 1.32], [[19, 2, -.1, .5, [320, 220, 1.6]]]), function (u, t) { return PR.jar({ x: 320, y: 220, s: 1.45 }) + chip(320, 442, "دم فاسد؟", Q.BR, (u - .8) / .35, 26) + (T_(19, 1) > 0 ? arw([420, 200], [540, 130], Q.BR, 11, 0, LK(19, 1, .05, .4)) : "") + op(LK(19, 2, 0, .12), G("translate(320 230) scale(" + f(pop(LK(19, 2, 0, .5)) * 100) / 100 + ") translate(-320 -230)", PR.cross(320, 230, 1.7))); });
sc([19, 3], flies([330, 400, 1.0], [[19, 3, .4, 1.1, [250, 372, 1.4]]]), function (u, t) { var k = ease(u / .7), bits = [[-48, -6, 16, 9, -10], [-14, 14, 20, 10, 14], [26, -8, 17, 9, -24], [2, -16, 12, 7, 30], [44, 10, 12, 7, 6]].map(function (b, i) { var y = Math.sin(t * 1.6 + i) * 1.6, q = ease((u - .35 - i * .12) / .5); return '<g transform="translate(' + f(b[0]) + " " + f(b[1] + y - (1 - q) * 120) + ") rotate(" + f(b[4] + 5 * Math.sin(t + i)) + ')" opacity="' + q.toFixed(2) + '"><ellipse rx="' + b[2] + '" ry="' + b[3] + '" fill="#e98d84" stroke="#4a0a0d" stroke-width="1.6"/><ellipse cx="-3" cy="-3" rx="' + b[2] * .6 + '" ry="' + b[3] * .4 + '" fill="#ffd0c4" opacity=".85"/><path d="M' + (-b[2] * .5) + " 3q5 4 " + b[2] + ' 0" stroke="#a83a3a" stroke-width="1.3" fill="none"/></g>'; }).join("");
  var cells = ""; for (var i = 0; i < 9; i++) cells += '<use href="#' + (i % 3 ? "prbc" : "prbs") + '" transform="translate(' + f(-44 + i * 11 + 4 * Math.sin(t + i)) + " " + f(18 * Math.sin(i * 2.2) + 3 * Math.cos(t * 1.2 + i)) + ") rotate(" + f(i * 40 + t * 20) + ') scale(.3)"/>';
  return PR.spoon({ x: 230, y: 400, s: 2.6, fill: k }) + G("translate(230 400) scale(2.1)", op(k, cells) + bits) + lab(170, 372, 120, 236, "دم", Q.RED, (u - .5) / .45) + lab(290, 384, 356, 236, "بطانة", Q.PINK, (u - .9) / .45); });
sc([19, 4], flies(W, [[19, 4, .1, 1.1, [330, 400, 1.12]]]), function (u, t) { return [0, 1, 2].map(function (i) { return G("translate(0 " + f(3 * Math.sin(t * 1.8 + i)) + ")", PR.spoon({ x: 190, y: 220 + i * 160, s: 1.45, fill: ease((u + .1 - i * .3) / .45) })); }).join("") + chip(320, 690, "حوالي 3 معالق كبار", Q.RED, (u - .75) / .35, 28); });
// ── 20 · the whole month in one wheel ──
function wheelK() { return [[20, 0, 0], [20, 1, .02], [20, 2, .3], [20, 3, .62], [20, 4, .8]].reduce(function (v, q, i, A) { var n = i + 1 < A.length ? A[i + 1][2] : 1, len = i + 1 < A.length ? CS(A[i + 1][0], A[i + 1][1]) - CS(q[0], q[1]) : .75; return v + (n - q[2]) * ease((window.__t - CS(q[0], q[1])) / len); }, 0); }
sc(20, flies([320, 393, .96], [[20, 1, .1, .9, [440, 330, 1.22]], [20, 2, .1, .9, [380, 520, 1.22]], [20, 3, -.35, .6, [230, 393, 1.22]], [20, 4, -.05, .7, [320, 393, 1]]]), function (u, t) { var on = function (l, c, a) { return 1 + .1 * pop(LK(20, c, 0, .4)) * (1 - LK(20, Math.min(4, c + 1), 0, .4)); };
  function big(x, y, c, s) { var z = on(20, c); return G("translate(" + f(x) + " " + f(y) + ") scale(" + z.toFixed(3) + ") translate(" + f(-x) + " " + f(-y) + ")", s); }
  return PR.wheel({ x: 320, y: 393, r: 215, k: wheelK() }, [function (x, y) { return PR.block({ x: x, y: y + 30, s: .34, th: lerp(0, .3, KK(20, 4, .1, .6)) }); }, function (x, y) { return big(x, y, 1, PR.block({ x: x - 26, y: y + 62, s: .34, th: lerp(.15, 1, KK(20, 1, 0, 1.3)) })); }, function (x, y) { var d = KK(20, 2, .5, .9); return big(x, y, 2, PR.mol(x, y - 20 + 26 * d, 1.35 * (1 - .35 * d), "prog", t * 12) + arw([x + 88, y - 40], [x + 88, y + 36], Q.GOLD, 9, 0, LK(20, 2, .5, .5))); }, function (x, y) { return big(x, y, 3, PR.block({ x: x + 26, y: y + 40, s: .34, th: 1, shed: lerp(.05, .5, KK(20, 3, -.1, .8)), pinch: 1, pale: 1, fall: 240 })); }]) + chip(320, 372, "28 يوم", Q.INK, (u - .3) / .35) + chip(320, 420, "تقريبًا", Q.BR, (u - .45) / .35); });
// ── 21 · when it is not normal ──
sc(21, flies([320, 230, 1.1], [[21, 0, .75, 1.0, [320, 420, 1.0]]]), function (u, t) { var h = 12 + 2 * ease((u - .85) / 1.5); return PR.pad({ x: 320, y: 206, s: 1.22, wet: ease(u / 1.2) }) + PR.clock({ x: 320, y: 540, s: 1.75, h: h, arc: [0, h - 12] }) + chip(320, 742, "كل ساعة أو ساعتين", Q.RED, (u - 1.4) / .35, 26); });
sc([21, 1], flies(W, [[21, 1, .3, .95, [304, 372, 1.1]]]), function (u, t) { var sy = 540, w = PR.woman("crampSofa", 3.2 + u, { x: 296, y: sy - 38, s: 2.1, fit: "b", fine: true, legs: "sit", face: PAIN }); return PR.sofa({ x: 320, y: sy, s: 1.12, w: 500, pillow: true }) + w.svg + PR.sweat(w.joints.head, 2.1) + PR.throb(296, sy - 86, 56); });
sc([21, 2], flies([320, 400, 1.0], [[21, 3, -.1, .5, [320, 330, 1.16]]]), function (u, t) { return doctor(320, 720, 2.7, t, { rest: "neutral", eyes: 1 }) + chip(320, 92, "مش عادي", Q.RED, (u - .05) / .3, 34) + chip(320, 636, "اكشفي", Q.BLUE, KK(21, 3, 0, .3), 34); });
// ── 22 · ninety-eight per cent of mammals never get it ──
sc(22, flies([320, 226, 1.02], [[22, 2, .1, .95, W]]), function (u, t) { var hs = [KK(22, 1, -.12, .4), KK(22, 1, .22, .4), KK(22, 1, .5, .4)], up = function (k, s) { return op(k * 2, G("translate(0 " + f((1 - k) * 40) + ")", s)); }, lo = KK(22, 2, .25, .5);
  return up(hs[0], PR.horse({ x: 190, y: 210, s: .33 })) + up(hs[1], PR.cat({ x: 480, y: 120, s: .54 })) + up(hs[2], PR.cow({ x: 455, y: 340, s: .35 })) + op(1 - LK(22, 1, -.25, .25), G("translate(320 230) scale(" + f(pop(u / .4) * 100) / 100 + ")", '<text x="0" y="20" text-anchor="middle" direction="ltr" style="font:800 118px \'Noto Serif\';fill:#bd552f;paint-order:stroke;stroke:#fbf3e0;stroke-width:12px">' + Math.round(98 * ease((u + .1) / 1.0)) + "%</text>")) +
    chip(140, 420, "98% مفيش دورة", Q.TEAL, KK(22, 2, 0, .35), 20) + op(lo, '<path d="M30 462H610" stroke="#2a2016" stroke-width="2" stroke-dasharray="9 8"/>' + PR.woman("rubBelly", u, { x: 120, y: 660, s: .92, fit: "a", fine: true, face: { eyes: 1, brows: "neutral", mouth: "smile" } }).svg + PR.monkey({ x: 318, y: 640, s: .56 }) + PR.bat({ x: 510, y: 630, s: .62 })) + chip(505, 492, "عندهم دورة", Q.RED, KK(22, 2, .6, .35), 20); });

// ── the hook card (608×660): she folds over, the lens opens on what is inside, we go in, it bleeds, and it closes without a scar ──
SCENE.intro = function (svg, t, li) { window.__t = t; var L1 = LN[1].start, inn = 1.55, k1 = ease((t - .15) / 1.3), kl = ease((t - inn) / .5), zi = ease((t - L1 + .5) / .75), n = ease((t - L1 + .12) / .4), cl = 5.55, heal = ease((t - cl) / 1.05);
  var s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)"><rect width="608" height="660" fill="#f1e4cf"/>';
  if (n < 1) { var z = lerp(1.02, 1.3, k1), cx = lerp(300, 230, k1), cy = lerp(330, 270, k1); z = lerp(z, .88, kl); cx = lerp(cx, 330, kl); cy = lerp(cy, 408, kl); z *= Math.pow(3.4, zi); cx = lerp(cx, 438, zi); cy = lerp(cy, 540, zi);
    var w = PR.woman("crampFold", 2.3 + t * .95, { x: 212, y: 560, s: 2.6, fine: true, face: PAIN }), hy = w.pose.y - 42, gl = .55 + .45 * Math.sin(t * 5), q = pop(kl);
    s += G("translate(304 330) scale(" + z.toFixed(4) + ") translate(" + f(-cx) + " " + f(-cy) + ")", w.svg + PR.sweat(w.joints.head, 2.6) + PR.throb(212, hy, 62) + (kl > 0 ? op(kl * 2, PR.lens({ x: lerp(300, 438, q), y: lerp(540, 566, q), r: 196 * q, fx: 212, fy: hy, fr: 20, bg: "#f3d6c4" }, PR.womb({ x: 438, y: 574, s: .84, lin: 20, raw: 1, sq: .5 + .5 * Math.sin(t * 1.6), wave: (t * .4) % 1.4 - .2 }) + '<circle cx="438" cy="530" r="110" fill="url(#prGlow)" opacity="' + (.45 * gl).toFixed(2) + '"/>')) : "")); }
  if (n > 0) { var o = lerp(.35, 1, ease((t - L1 - .15) / .8)) * (1 - heal), zz = lerp(1.18, 1, ease((t - L1) / 1.0)) * lerp(1, 1.12, ease((t - 4.3) / 1.1)) * lerp(1, .9, ease((t - cl) / 1.2)); s += op(n, G("translate(304 330) scale(" + zz.toFixed(4) + ")", PR.wound({ x: 0, y: -20, open: o, heal: heal }))); if (t > 6.6) s += chip(304, 560, "ولا ندبة!", Q.TEAL, (t - 6.68) / .35, 40); }
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return '<rect x="18" y="40" width="146" height="146" fill="#f3d6c4"/>' + PR.womb({ x: 90, y: 110, s: .33 * (1 + .03 * Math.sin(t * 5)), lin: 18, adn: false, raw: 1, sq: .4 + .4 * Math.sin(t * 2), wave: (t * .5) % 1.4 - .1 }); };
SCENE.outro = function (svg, u, t) { window.__t = t; return '<rect width="600" height="280" fill="#f3e2cf"/>' + PR.womb({ x: 300, y: 148, s: .6, lin: 18, sq: .15 + .15 * Math.sin(t * 1.6), wave: (t * .3) % 1.4 - .1 }) + callout("1", 372, 64, ease(u / .3)) + callout("2", 270, 108, ease(u / .3 - .5)) + callout("3", 122, 162, ease(u / .3 - 1)) + callout("4", 150, 46, ease(u / .3 - 1.5)); };
