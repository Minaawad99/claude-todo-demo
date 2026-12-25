window.CHUNKS = [[0.0, 0.4583], [0.0], [0.0, 0.4667], [0.0, 0.4194], [0.0], [0.0], [0.0, 0.3939, 0.7273], [0.0, 0.5818], [0.0, 0.463, 0.7222], [0.0], [0.0, 0.2529, 0.4253, 0.6552, 0.7931], [0.0, 0.5], [0.0, 0.14, 0.32, 0.52, 0.65], [0.0, 0.4792], [0.0, 0.5085], [0.0, 0.5636], [0.0, 0.3816, 0.6711], [0.0, 0.28, 0.5867], [0.0], [0.0, 0.4058, 0.7246], [0.0, 0.1818, 0.4318, 0.6818, 0.8295], [0.0, 0.1786, 0.381, 0.6667, 0.7976], [0.0, 0.0874, 0.233, 0.4757, 0.6893], [0.0, 0.5116], [0.0, 0.5116], [0.0, 0.6304]];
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

// ── «صوابعك مش بتسمع كلامك» — shots. Drawings: hand.js, trace.js, anatomy.js, things.js, props.js (traced from real photos,
// ../refs/SOURCES.md). Movement: hand_motion.js and MOCAP (measured from real videos). Everything here is already shaded, so it sits
// in data-flat (no second shading pass) and looks exactly like the approved review sheet (../review-drawings.jpg).
var DF = HAND.DEFS + ANAT.DEFS, W = [320, 393, 1], MEMO = {};
function memo(k, fn) { return MEMO[k] || (MEMO[k] = fn()); }
function S0(svg) { return paper() + DF + '<g data-flat="1">' + svg + '</g>'; }
function A0(k, svg) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? svg : '<g opacity="' + k.toFixed(3) + '">' + svg + '</g>'; }
function box(x, y, txt, col, k, cw, sz, hh) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var w = txt.length * cw + 28;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-hh / 2 - 2) + '" width="' + f(w) + '" height="' + hh + '" rx="8" fill="' + (col || BLK) + '"/><text y="' + f(sz * .3) + '" text-anchor="middle" style="font:800 ' + sz + 'px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text>'); }
function chip(x, y, txt, col, k) { return box(x, y, txt, col, k, 15, 25, 44); }
function lab(px, py, lx, ly, txt, col, k) { k = k == null ? 1 : k; if (k <= 0) return ""; var w = txt.length * 13.6 + 28, ax = lx < px ? lx + w / 2 : lx - w / 2, q = ease(k / .3), ex = px + (ax - px) * q, ey = py + (ly - py) * q;
  return '<path d="M' + f(px) + ' ' + f(py) + 'L' + f(ex) + ' ' + f(ey) + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="M' + f(px) + ' ' + f(py) + 'L' + f(ex) + ' ' + f(ey) + '" stroke="' + BLK + '" stroke-width="1.8"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="5" fill="' + BLK + '" stroke="#fff" stroke-width="1.5"/>' + box(lx, ly, txt, col, k - .18, 13.6, 22, 38); }
function qm(x, y, sz, col, u) { var t = window.__t; return G('translate(' + f(x) + ' ' + f(y + 5 * Math.sin(t * 2.6 + x)) + ') rotate(' + f(4 * Math.sin(t * 1.9 + x)) + ') scale(' + f(pop(u == null ? 1 : u)) + ')', big(0, 0, sz, "؟", col)); }
function badge(n, x, y, col, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ')', '<circle r="16" fill="#fbf8f1" stroke="' + BLK + '" stroke-width="2.4"/><text y="8" text-anchor="middle" style="font:800 23px \'Noto Sans Arabic\';fill:' + col + '">' + n + '</text>'); }
function mark(x, y, r, k, ok) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', ok ? OK(0, 0, r) : X(0, 0, r)); }
function dots(P, t, n, sp, r, col) { var L = [0], i, o = ""; for (i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var T0 = L[L.length - 1];   // signals running along a nerve or a cord
  for (var j = 0; j < n; j++) { var d = ((t * sp + j / n) % 1) * T0; for (i = 1; i < P.length - 1 && L[i] < d; i++); var k = (d - L[i - 1]) / (L[i] - L[i - 1]), x = P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, y = P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k;
    o += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 2.6) + '" fill="url(#fglow)"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="' + (col || "#fffbe0") + '" stroke="' + BLK + '" stroke-width="1.6"/>'; } return o; }
function wig(t) { return { index: 3 * Math.sin(t * 2.1), ring: 1.6 * Math.sin(t * 1.7 + 1), little: 2.4 * Math.sin(t * 1.9 + 2) }; }   // a living hand is never quite still
function qang(a) { var o = {}; for (var k in a) o[k] = Math.round(a[k] * 5) / 5; return o; }
function rays(t) { var r = "", i; for (i = 0; i < 26; i++) { var a = i * Math.PI / 13 + t * .05; r += '<path d="M' + f(320 + 150 * Math.cos(a)) + ' ' + f(300 + 150 * Math.sin(a)) + 'L' + f(320 + 680 * Math.cos(a - .05)) + ' ' + f(300 + 680 * Math.sin(a - .05)) + 'L' + f(320 + 680 * Math.cos(a + .05)) + ' ' + f(300 + 680 * Math.sin(a + .05)) + 'Z" fill="#e2c98d" opacity=".38"/>'; } return r; }

// ── hook card: the table challenge, in real 3D (table3d.js). The canvas lies under the card's drawing layer, which only carries the arrow and labels ──
// MO.land and MO.fold: a hand coming down on a table and a finger closing onto the palm, measured from real videos (../refs/SOURCES.md)
function keys(K, t) { for (var i = 0; i < K.length - 2 && t >= K[i + 1][0]; i++); var a = K[i], b = K[i + 1], q = clamp((t - a[0]) / (b[0] - a[0])); q = q * q * (3 - 2 * q); return a.map(function (v, j) { return v + (b[j] - v) * q; }); }
var C3 = null;
function table3d(host, boxCss, st) {   // one canvas, moved to the card or the panel that shows it
  if (!C3) { C3 = document.createElement("canvas"); C3.width = boxCss[2] * 3; C3.height = boxCss[3] * 3; C3.style.cssText = "position:absolute;left:" + boxCss[0] + "px;top:" + boxCss[1] + "px;width:" + boxCss[2] + "px;height:" + boxCss[3] + "px;border:solid #2a2016;border-width:1.1px 0;background:radial-gradient(circle at 42% 40%,#f1e6cd,#dccdab)"; TABLE3D.init(C3).then(function () { C3.ok = 1; renderAt(window.__t || 0); }); }
  var id = boxCss.join(); if (C3.ok && C3.boxId !== id) { C3.boxId = id; C3.style.left = boxCss[0] + 'px'; C3.style.top = boxCss[1] + 'px'; C3.style.width = boxCss[2] + 'px'; C3.style.height = boxCss[3] + 'px'; TABLE3D.size(boxCss[2] * 3, boxCss[3] * 3); }
  if (C3.parentNode !== host) host.insertBefore(C3, host.firstChild); if (C3.ok) TABLE3D.draw(st); return C3.ok; }
var HB = [19, 218, 322, 358];   // the hook window on the card, css px
function hookState(t) { var L1 = LN[1].start, L2 = LN[2].start, end = LN[2].end + .3, F0 = 1.45, tr = function (a, d) { return t > a && t < a + d ? Math.sin((t - a) / d * Math.PI) : 0; };
  var strain = Math.max(tr(L1 + .55, .95), tr(L1 + 1.6, 1.2), tr(L2 + .25, 1.7)), dare = clamp((t - L1 - 1.45) / .35);   // three real tries; the glow starts with the word «أتحداك»
  var hit = .62, sh = t > hit ? Math.exp(-(t - hit) * 9) * Math.sin((t - hit) * 46) : 0, q = keys([[0, -170, 27, 4.7, 0, 1.0, .34], [.68, -166, 27, 4.2, 0, 1.12, .1], [1.5, -160, 25, 3.8, .02, 1.2, .08], [2.45, -152, 23, 3.6, .02, 1.22, .08], [L1 + .8, -8, 58, 4.0, .06, 1.08, .06], [L1 + 2.2, 0, 56, 3.4, .12, 1.2, .06], [L2 + .5, 8, 52, 3.25, .15, 1.24, .06], [end, 15, 48, 3.05, .17, 1.26, .08]], t);
  return { t: t, down: .28 + .72 * MO.land(t / hit), fold: MO.fold((t - F0) / .8), lift: strain * (2.2 * MO.tap(t * .8) + 1.2 + .55 * Math.sin(t * 61) + .35 * Math.sin(t * 97)), little: strain * 1.4 * MO.tap(t * .8 + .1), index: strain * .5 * Math.sin(t * 13), pull: strain * .7 * Math.sin(t * 47), breathe: .5 * Math.sin(t * 1.9), heat: clamp(.16 * strain + dare * (.78 + .22 * strain)), cracks: dare * (.62 + .38 * strain),
    cam: { az: q[1], el: q[2], d: q[3], look: [q[4], q[5], q[6] + sh * .018], roll: strain * .12 * Math.sin(t * 53) } }; }
SCENE.intro = function (svg, t, li) { window.__t = t; svg.style.overflow = "visible"; var u = t - LN[li].start, st = hookState(t), ok = table3d($$("intro"), HB, st), s = "", P = function (f_, j) { var p = TABLE3D.at(f_, j); return [(HB[0] + p[0] * HB[2] - 28) * 2, (HB[1] + p[1] * HB[3] - 236) * 2]; };
  if (ok) { s += '<clipPath id="winC"><rect x="-18" y="-34" width="644" height="712"/></clipPath><g clip-path="url(#winC)">' + sparkSvg(function (p) { return [(HB[0] + p[0] * HB[2] - 28) * 2, (HB[1] + p[1] * HB[3] - 236) * 2]; }) + '</g>'; var r = P("ring", 3), m = P("middle", 1), i;
    if (li === 0) s += A0(Math.min((t - 1.95) / .3, (LN[1].start - .1 - t) / .2), lab(m[0], m[1] - 6, m[0] - 40, 560, "الوسطاني تحت", BLU, (t - 1.95) / .5));
    if (li === 1) { i = strainBob(t); s += A0((u - .25) / .3, TH.arrow([r[0] + 6, r[1] - 22 - i], [r[0] + 14, r[1] - 118 - i], 10, 22, RED)); s += lab(r[0] + 8, r[1] + 26, 510, 170, "البنصر", RED, (u - .35) / .5); }
    if (li === 2) s += mark(r[0] + 60, r[1] - 78, 40, (u - .5) / .4); }
  return DF + '<g data-flat="1">' + s + '</g>'; };
// a 3D shot in the panel: the same canvas between the two panel layers, its labels on a third layer above it
var HP = [0, 0, 330, 405], P3 = null;
function shot3(start, state, labels) { shot(start, still(320, 393, 1), function () { return ""; }); SH.forEach(function (q) { if (q.a === startOf(start) && !q.d3) q.d3 = { state: state, lab: labels }; }); }
var panel2d = SCENE.panel;
SCENE.panel = function (A, B, t) { panel2d(A, B, t); var i = 0; while (i < SH.length - 1 && SH[i + 1].a <= t) i++; var c = SH[i], u = t - c.a, q = null, op = 1, lo = 1;
  if (c.d3) { q = c; op = i && SH[i - 1].d3 ? 1 : ease(u / XF); lo = ease(u / XF); } else if (i && SH[i - 1].d3 && u < XF) { q = SH[i - 1]; lo = 1 - ease(u / XF * 1.6); }
  if (!P3) { P3 = document.createElementNS("http://www.w3.org/2000/svg", "svg"); P3.setAttribute("viewBox", "0 0 640 786"); P3.setAttribute("preserveAspectRatio", "xMidYMid slice"); A.parentNode.appendChild(P3); }
  if (!q) { P3.innerHTML = ""; if (C3 && C3.parentNode === A.parentNode) C3.style.visibility = "hidden"; return; }
  var v = t - q.a; if (table3d(A.parentNode, HP, q.d3.state(v, t))) { A.parentNode.insertBefore(C3, B); C3.style.visibility = "visible"; C3.style.opacity = op.toFixed(3); }
  var pt = function (f_, j) { var p = TABLE3D.at(f_, j); return [p[0] * 640, p[1] * 786]; }; P3.innerHTML = C3.ok ? DF + '<g opacity="' + lo.toFixed(3) + '" data-flat="1">' + sparkSvg(function (p) { return [p[0] * 640, p[1] * 786]; }) + q.d3.lab(v, t, pt) + '</g>' : ""; };
function sparkSvg(at) { return TABLE3D.sparks().map(function (q) { var X = function (p) { p = at(p); return f(p[0]) + " " + f(p[1]); }, w = (1.6 + 3.4 * q[3]) * (1 - .6 * q[2]), d = "M" + X(q[0]) + "L" + X(q[1]), o = Math.min(1, (1 - q[2]) * 2.2); return '<path d="' + d + '" stroke="#ff5a12" stroke-width="' + f(w * 2.4) + '" stroke-linecap="round" opacity="' + f(o * .3) + '"/><path d="' + d + '" stroke="' + (q[2] < .45 ? "#ffd76a" : "#ff8a2a") + '" stroke-width="' + f(w) + '" stroke-linecap="round" opacity="' + f(o) + '"/>'; }).join(""); }
function strainBob(t) { return 9 * Math.abs(Math.sin(t * 4.2)); }
function $$(id) { return document.getElementById(id); }
SCENE.bumper = function (u, t) { window.__t = t; var h = HANDMO.at(Math.min(3.5, .2 + u)); return DF + '<g data-flat="1"><circle cx="86" cy="80" r="80" fill="url(#fglow)"/>' + PL(28, 4, .155, HAND.palm({ ang: qang({ index: h.index * 1.3, ring: h.ring, little: h.little }), detail: 0 })) + '</g>'; };

// ── how a finger moves ──
shot(4, still(320, 393, 1), function (u, d, t) { var a = qang(wig(t)), T0 = 'translate(14 10) scale(.8)', w = HAND.warp(a), y = 250 + 60 * ease(u / 1.3), x = 262 - 16 * ease(u / 1.3), h = HAND.palm({ ang: a });
  var inn = '<g transform="' + T0 + '"><rect x="-200" y="-200" width="1400" height="1800" fill="#f3e2d0"/>' + ghost({ ang: a }, .5) + ANAT.bones(w) + '</g>';
  return S0('<g transform="' + T0 + '">' + h + '</g>' + TH.lens(x, y, 168, inn, { handle: 38 }) + qm(566, 170, 130, ORG, u / .4) + lab(x + 28, y - 60, 552, 330, "عضم", BRN, (u - .4) / .4)); });
shot(5, still(320, 393, 1), function (u) { return S0(PL(30, 220, .6, memo("fc", function () { return TH.fingerCut(); })) + lab(300, 316, 170, 150, "عضم", BRN, u / .4) + lab(250, 276, 370, 96, "وتر", BLU, (u - .15) / .4) + lab(566, 284, 566, 150, "ضفر", ORG, (u - .3) / .4) + lab(556, 362, 520, 500, "دهن", YEL, (u - .45) / .4) +
  A0((u - .35) / .25, PL(200, 590, .9, memo("mus", function () { return ANAT.muscle([0, 60], [260, 60], 92, {}); }))) + mark(318, 644, 52, (u - .75) / .4) + chip(318, 742, "ولا عضلة!", RED, (u - .9) / .4)); }, { tr: "in" });
shot(6, camPath([320, 393, 1], [[.15, 1.3, [380, 610, 1.5]], [1.75, 1.5, [236, 330, 1.4]]]), function (u, d, t) { var k = MO.squeeze(t - LN[6].start + .05), a = qang({ index: -2.5 * k, ring: 0 }), w = HAND.warp(a);
  return S0('<g transform="translate(64 -56) scale(.56)">' + ghost({ ang: a }, .5) + ANAT.bones(w) + ANAT.tendons(w, { y0: 1200, bx: 46, off: { index: -26 * k } }) + ANAT.flexors(w, { index: Math.max(.05, k) }) + '</g>' +
    A0((2.3 - u) / .35, lab(300, 640, 510, 540, "العضلات", RED, (u - .5) / .5)) + lab(350, 308, 402, 176, "عضم", BRN, (u - 2.4) / .5) + lab(206, 420, 396, 436, "أوتار", BLU, (u - 2.8) / .5) + A0((u - 1.6) / .3, G('translate(0 ' + f(16 * k) + ')', TH.arrow([84, 380], [116, 590], -20, 22, RED))) + chip(98, 350, "بتشد", RED, (u - 1.7) / .4)); });
shot(7, camPath([300, 210, 1.3], [[1.35, 1.2, [350, 545, 1.28]]]), function (u, d, t) { var k = MO.squeeze(u + .12), c = MO.squeeze(u + .06);
  return S0(memo("cable", function () { return ANAT.cord([[-8, 256], [-34, 268], [-22, 332], [70, 352], [200, 322], [300, 262], [346, 250], [364, 292]], 11, ["#3a3f48", "#15171c", "#8d949c"]); }) + PL(36, 14, .46, TH.lever(k)) + PL(250, 250, .5, TH.caliper(c, 70)) + dots([[-22, 332], [70, 352], [200, 322], [300, 262], [346, 250], [364, 292]], u, 3, .55, 5, "#ffd23e") +
    G('translate(0 ' + f(-10 * k) + ')', TH.arrow([520, 330], [500, 218], 14, 20, RED)) + A0((1.7 - u) / .3, lab(436, 206, 494, 360, "تدوس", RED, (u - .3) / .4)) + lab(170, 334, 196, 452, "السلك", BLU, (u - .9) / .4) + lab(382, 700, 192, 640, "يشد هنا", ORG, (u - 1.9) / .4) + A0((u - 1.9) / .3, G('translate(' + f(8 * c) + ' 0)', TH.arrow([214, 700], [330, 696], -14, 18, ORG)))); }, { tr: "in" });
function holdMan(u, t) { var m = MOCAP.pose("holdElbow", Math.min(2.7, .35 + u * 1.35), ["relaxed", Math.sin(t * 7) > 0 ? "open" : "relaxed"]);
  return PERSON.front(Object.assign({ x: 330, y: 780, s: 3.2, outfit: CAS, breath: .4, face: { eyes: 1, look: [-.2, .8], brows: "raised", mouth: "smile" } }, m)); }
shot(8, camPath([320, 393, 1], [[1.55, 1.2, [362, 442, 1.18]]]), function (u, d, t) { var p = holdMan(u, t), e = p.joints.el[1], w = p.joints.wr[1], g = clamp((u - 1.7) / .3), k = .5 + .5 * Math.sin(t * 7);
  var lens = G('translate(490 380) scale(' + f(pop((u - 1.75) / .45)) + ') translate(-490 -380)', TH.lens(490, 380, 112, '<g transform="translate(286 -186) scale(.44)">' + memo("gho", function () { return ghost({}, .5) + ANAT.bones(W0); }) + ANAT.tendons(W0, { y0: 1200, bx: 46, off: { index: -26 * k, middle: 26 * k } }) + ANAT.flexors(W0, { index: k, ring: 1 - k }) + '</g>', { rim: 0, glass: 0 }));
  return S0(p.svg + '<g fill="none" stroke="' + ORG + '" stroke-width="6" stroke-linecap="round" opacity="' + f(clamp(u - .8) * (.4 + .6 * k)) + '"><path d="M' + f(w[0] - 110) + ' ' + f(w[1] - 40) + 'q-14 26 0 52 M' + f(w[0] - 128) + ' ' + f(w[1] - 30) + 'q-10 18 0 34"/></g>' + (g > 0 ? lens + lab(500, 410, 524, 552, "العضلة", RED, (u - 2.1) / .4) : "")); });

// ── the seven small muscles ──
function hands7(a, kd, kp, extra) { var w = HAND.warp(a), cols = ["#c2643a", "#8a3d1e", "#f1ae82"], s = "";
  ANAT.DORS.forEach(function (m, i) { s += A0(kd(i), ANAT.muscle(m[1], m[2], m[3], { bend: m[4], w: w, n: "palm" })); }); ANAT.PALM.forEach(function (m, i) { s += A0(kp(i), ANAT.muscle(m[1], m[2], m[3], { bend: m[4], w: w, n: "palm", cols: cols })); });
  return '<g transform="translate(14 10) scale(.86)">' + ghost({ ang: a }) + ANAT.bones(w) + s + (extra ? extra(w) : "") + '</g>'; }
var ONE = function () { return 1; }, NIL = function () { return 0; };
function openK(u) { return clamp(HANDMO.at(Math.max(0, Math.min(.97, u))).index / 13.77); }
function xr(t) { return tendonPic(t, 1); }
shot(11, still(320, 393, 1), function (u, d, t) { return paper() + DF + LINKHOOK.frame('<g data-flat="1">' + xr(t) + '</g>', u, { phase: "in" }); });
shot(12, still(320, 393, 1), function (u, d, t) { var s = '<g data-flat="1">' + xr(t) + '</g>'; return paper() + DF + (u < .85 ? LINKHOOK.frame(s, u, { phase: "out" }) : s); });
shot3([12, 1], function (u, t) { var d = LN[12].end - LN[12].start, a = d * (window.CHUNKS[12][3] - window.CHUNKS[12][1]), k = MO.land((u - a + .25) / .5), w = MO.tap(t * .8); return { t: t, down: 1, fold: 1, index: k * (31 + 8 * w) + (1 - k) * 2 * w, heat: 0, cracks: 0, breathe: .5 * Math.sin(t * 1.9), cam: { az: lerp(-4, -58, ease(u / (a + .7))), el: lerp(54, 26, ease(u / (a + .7))), d: 3.8, look: [-.14, 1.12, .24] } }; },
  function (u, t, pt) { var r = pt("index", 3), d = LN[12].end - LN[12].start, a = d * (window.CHUNKS[12][3] - window.CHUNKS[12][1]); return A0((a + .1 - u) / .2, TH.arrow([r[0], r[1] - 26 - strainBob(t)], [r[0] + 6, r[1] - 124 - strainBob(t)], 10, 22, GRN)) + lab(r[0] + 4, r[1] + 24, r[0] + 170, r[1] + 6 - 40 * clamp(1 - u), "السبابة", GRN, (u - .2) / .4) + mark(r[0] + 60, Math.max(70, r[1] - 110), 40, (u - a - .1) / .35, 1); });
shot([12, 4], camPath([330, 420, 1.0], [[.7, 1.5, [330, 480, 1.12]]]), function (u, d, t) { var g = .5 + .5 * Math.sin(t * 5); return S0(tendonPic(t, 0) + PL(70, 6, .66, '<ellipse cx="300" cy="1000" rx="90" ry="190" fill="url(#fglow)" opacity="' + f(.5 + .4 * g) + '"/>' + memo("eip", function () { return ANAT.muscle([318, 1180], [276, 900], 74, { bend: 8 }) + ANAT.cord([[276, 905], [262, 780], [250, 620], [262, 456], [262, 250], [262, 140]], 13, ["#7fce8a", "#2f7a3e", "#e6ffe4"]); })) + lab(262, 690, 470, 640, "عضلة السبابة", GRN, (u - .3) / .4) + chip(462, 574, "زيادة ليها لوحدها", GRN, (u - 1.1) / .4)); }, { tr: "in" });
var NERVE = [[300, 1560], [236, 1300], [186, 1080], [156, 930], [150, 860], [158, 806], [196, 742], [250, 690], [312, 672], [350, 640]];

// ── the brain ──
shot(13, still(320, 393, 1), function (u) { var h = HANDMO.at(.5 + u), bad = clamp(-h.little / 7); return S0('<g transform="translate(40 60) scale(.74)">' + HAND.palm({ ang: qang({ index: h.index, ring: h.ring, little: h.little }), tint: { ring: ["#e2402c", .22 * bad], little: ["#e2402c", .22 * bad] }, after: skinPlus }) + '</g>' + qm(560, 170, 140, RED, u / .35) + qm(72, 110, 90, ORG, (u - .2) / .35) + qm(560, 330, 90, ORG, (u - .4) / .35)); });
function brainS() { return memo("br", function () { return TH.brain({ strip: 1 }); }); }
shot([13, 1], camPath(W, [[.5, 1.2, [320, 270, 1.45]]]), function (u, d, t) { return S0(PL(14, 150, .585, brainS()) + '<circle cx="330" cy="270" r="' + f(110 + 14 * Math.sin(t * 4)) + '" fill="url(#fglow)" opacity=".8"/>' + dots([[338, 230], [348, 330], [378, 440], [412, 560], [430, 628]], t, 4, .5, 7) + lab(338, 230, 330, 106, "المنطقة اللي بتحرّك جسمك", YEL, (u - .4) / .4)); }, { tr: "in" });
var FC = [["السبابة", "#e2402c"], ["الوسطى", "#e8a31c"], ["البنصر", "#2f8f6a"], ["الخنصر", "#3a6fb0"]];
function button(x, y, r, col, dn) { return '<ellipse cx="' + (x + 8) + '" cy="' + (y + 14) + '" rx="' + r * 1.34 + '" ry="' + r * 1.3 + '" fill="' + BLK + '" opacity=".3" filter="url(#fblur8)"/><circle cx="' + x + '" cy="' + y + '" r="' + r * 1.32 + '" fill="url(#fmet)" stroke="' + BLK + '" stroke-width="3.4"/><circle cx="' + x + '" cy="' + y + '" r="' + r * 1.1 + '" fill="#3a3f48" stroke="' + BLK + '" stroke-width="2"/>' + G('translate(' + x + ' ' + f(y - 8 + 6 * dn) + ')', '<circle cy="7" r="' + r + '" fill="' + BLK + '" opacity=".75"/>' + ANAT.solid('M' + -r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0Z', col, { sw: 3 }) + '<ellipse cx="' + f(-r * .3) + '" cy="' + f(-r * .42) + '" rx="' + r * .42 + '" ry="' + r * .22 + '" fill="#fff" opacity=".6" transform="rotate(-24)"/>'); }
shot(14, still(320, 393, 1), function (u) { var s = '<rect x="66" y="92" width="516" height="560" rx="34" fill="' + BLK + '" opacity=".28" filter="url(#fblur8)" transform="translate(10 14)"/>' + ANAT.solid("M96 92 H552 Q582 92 582 122 V622 Q582 652 552 652 H96 Q66 652 66 622 V122 Q66 92 96 92Z", "#d9d5ca", { sw: 4 }) + [[92, 118], [556, 118], [92, 626], [556, 626]].map(function (q, i) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="10" fill="url(#fmet)" stroke="' + BLK + '" stroke-width="2"/><path d="M-6 0H6" transform="translate(' + q + ') rotate(' + (30 + i * 50) + ')" stroke="' + BLK + '" stroke-width="2.4"/>'; }).join("");
  FC.forEach(function (c, i) { var x = i % 2 ? 214 : 434, y = i < 2 ? 238 : 478; s += button(x, y, 62, c[1], 0) + box(x, y + 112, c[0], BLK, 1, 13, 23, 38); });
  var k = clamp((u - .75) / .45); return S0(s + '<g opacity="' + f(clamp(k * 3)) + '" fill="none" stroke-linecap="round"><path d="M96 120L' + f(96 + 456 * k) + ' ' + f(120 + 500 * k) + '" stroke="#fbf8f1" stroke-width="46"/><path d="M96 120L' + f(96 + 456 * k) + ' ' + f(120 + 500 * k) + '" stroke="' + RED + '" stroke-width="30"/>' + (u > 1.1 ? '<path d="M552 120L' + f(552 - 456 * ease((u - 1.1) / .3)) + ' ' + f(120 + 500 * ease((u - 1.1) / .3)) + '" stroke="#fbf8f1" stroke-width="46"/><path d="M552 120L' + f(552 - 456 * ease((u - 1.1) / .3)) + ' ' + f(120 + 500 * ease((u - 1.1) / .3)) + '" stroke="' + RED + '" stroke-width="30"/>' : "") + '</g>' + chip(320, 722, "مفيش زرار لكل صباع", RED, (u - 1.4) / .4)); });
shot([14, 1], still(320, 393, 1), function (u, d, t) { var Z = [["الخنصر", "#3a6fb0", 372, 372], ["البنصر", "#2f8f6a", 340, 456], ["الوسطى", "#e8a31c", 312, 544], ["السبابة", "#e2402c", 282, 630]];
  var z = Z.map(function (q, i) { var k = pop((u - .1 - i * .14) / .4), g = 1 + .07 * Math.sin(t * 4 - i * .9); return '<ellipse rx="' + f(104 * k * g) + '" ry="' + f(76 * k * g) + '" transform="translate(' + q[2] + ' ' + q[3] + ') rotate(-16)" fill="' + q[1] + '" opacity=".6" stroke="#fff" stroke-opacity=".9" stroke-width="3"/>'; }).join("");
  var inn = memo("brz", function () { return '<g transform="translate(-2166 -259) scale(4.6)">' + TH.brain({ strip: 1, stripOp: .3 }) + '</g>'; }) + z;
  return S0(PL(20, 20, .3, brainS()) + '<circle cx="182" cy="70" r="22" fill="none" stroke="' + BLK + '" stroke-width="4"/><path d="M164 82 L112 420 M204 72 L500 370" stroke="' + BLK + '" stroke-width="2.4" stroke-dasharray="8 6"/>' + TH.lens(318, 500, 222, inn, {}) + lab(410, 356, 552, 262, Z[0][0], Z[0][1], (u - .4) / .4) + lab(270, 456, 78, 372, Z[1][0], Z[1][1], (u - .55) / .4) + lab(388, 552, 566, 690, Z[2][0], "#b57c10", (u - .7) / .4) + lab(236, 650, 84, 742, Z[3][0], Z[3][1], (u - .85) / .4)); }, { tr: "in" });
shot(15, camPath(W, [[1.9, 1.2, [326, 388, 1.08]]]), function (u, d, t) { var hit = 1.0, on = u > hit, come = ease(u / .8), pr = clamp(MO.lift(1 - Math.min(1, Math.abs(u - hit) * 1.6)));   // the finger comes in, dips the switch, both bulbs light
  return S0((on ? memo("b1", function () { return PL(170, 170, .9, TH.bulb(1)) + PL(470, 170, .9, TH.bulb(1)); }) : memo("b0", function () { return PL(170, 170, .9, TH.bulb(0)) + PL(470, 170, .9, TH.bulb(0)); })) + (on ? '<g opacity="' + f(.35 + .25 * Math.sin(t * 6)) + '"><circle cx="170" cy="364" r="190" fill="url(#fglow)"/><circle cx="470" cy="364" r="190" fill="url(#fglow)"/></g>' : "") +
    ANAT.cord([[400, 550], [470, 520], [560, 480], [600, 300], [560, 40], [470, 6]], 6, ["#4a4f58", "#1c1f25", "#8d949c"]) + (on ? dots([[400, 550], [470, 520], [560, 480], [600, 300], [560, 40], [470, 6]], u, 4, .9, 5, "#ffd23e") : "") + PL(230, 520, .84, TH.sw([on, false])) + '<g transform="translate(' + f(186 - 130 * (1 - come)) + ' ' + f(590 + 150 * (1 - come) + (on ? 3 : -7)) + ') scale(.42)">' + memo("pt", function () { return TRACE.draw("point"); }) + '</g>' +
    lab(170, 380, 134, 490, "اللي عايزها", GRN, (u - 1.2) / .4) + lab(530, 380, 546, 490, "جارتها!", RED, (u - 2.1) / .4)); }, { tr: "in" });
function steam(t) { var s = "", i; for (i = 0; i < 4; i++) { var k = (t * .34 + i / 4) % 1, x = 62 + i * 34, y = 214 - 110 * k, a = Math.sin(Math.PI * k), w = 16 * Math.sin(t * 1.6 + i * 2); s += '<path d="M' + f(x) + ' ' + f(y) + 'q' + f(-20 + w) + ' -26 0 -52 t' + f(w * .6) + ' -52" fill="none" stroke="#fffdf6" stroke-width="15" stroke-linecap="round" opacity="' + f(.8 * a) + '"/><path d="M' + f(x + 7) + ' ' + f(y) + 'q' + f(-20 + w) + ' -26 0 -52 t' + f(w * .6) + ' -52" fill="none" stroke="#b9ae97" stroke-width="3" stroke-linecap="round" opacity="' + f(.7 * a) + '"/>'; } return s; }
shot(16, camPath(W, [[.6, 1.3, [300, 440, 1.08]]]), function (u, d, t) { return S0(PL(14, 210, .54, memo("mug", function () { return TRACE.draw("mug"); })) + steam(t) + lab(300, 440, 230, 610, "كلهم مع بعض", ORG, (u - .9) / .4)); });
var PHB = { x0: 193, y0: 113, x1: 447, y1: 640 }, HOLD = null;
function chat(u) { var y = 0, s = "", M = [[1, 150, "#cfe8c8"], [0, 170, "#ffffff"], [1, 96, "#cfe8c8"], [0, 130, "#ffffff"], [1, 176, "#cfe8c8"], [0, 110, "#ffffff"], [1, 140, "#cfe8c8"], [0, 160, "#ffffff"], [1, 120, "#cfe8c8"], [0, 150, "#ffffff"]], off = -190 * ease(u / 1.6); M.forEach(function (m, i) { var w = m[1], x = m[0] ? 428 - w : 212, yy = 196 + i * 58 + off; s += '<rect x="' + x + '" y="' + f(yy) + '" width="' + w + '" height="44" rx="14" fill="' + m[2] + '" stroke="' + BLK + '" stroke-width="1.4"/><path d="M' + (x + 16) + ' ' + f(yy + 16) + 'h' + (w - 36) + 'M' + (x + 16) + ' ' + f(yy + 29) + 'h' + f((w - 36) * .6) + '" stroke="#7b766b" stroke-width="4" stroke-linecap="round"/>'; }); return s; }
shot([16, 1], still(320, 393, 1), function (u, d, t) { HOLD = HOLD || PERSON.handHold(PHB, 1.05, { sleeve: "#3f7f86" });
  return S0(HOLD.back + '<rect x="' + PHB.x0 + '" y="' + PHB.y0 + '" width="254" height="527" rx="34" fill="#1d2027" stroke="' + BLK + '" stroke-width="3.4"/><path d="M200 160 V600" stroke="#8d949c" stroke-width="3" opacity=".8"/><clipPath id="scr"><rect x="204" y="126" width="232" height="500" rx="24"/></clipPath><g clip-path="url(#scr)"><rect x="204" y="126" width="232" height="500" fill="#e9e2d2"/>' + chat(u) + '<rect x="204" y="126" width="232" height="54" fill="#3f7d4e"/><circle cx="410" cy="154" r="16" fill="#fbf8f1"/><path d="M386 154H300" stroke="#fbf8f1" stroke-width="7" stroke-linecap="round"/><path d="M204 126 L330 126 L204 420Z" fill="#fff" opacity=".12"/></g><rect x="284" y="134" width="72" height="16" rx="8" fill="#15181f"/>' + HOLD.front + lab(462, 420, 540, 210, "كل الصوابع", ORG, (u - .5) / .4)); });
shot([16, 2], still(320, 393, 1), function (u, d, t) { var k = Math.sin(u * 3.4), a = 8 * k; a = qang({ index: a, middle: a, ring: a, little: a }); return S0('<g transform="translate(40 80) scale(.74)">' + HAND.palm({ ang: a, tint: { index: ["#e8a31c", .16], middle: ["#e8a31c", .16], ring: ["#e8a31c", .16], little: ["#e8a31c", .16] }, after: skinPlus }) + '</g>' + G('translate(' + f(-16 * k) + ' 0)', '<path d="M88 98 Q210 -4 362 96" fill="none" stroke="#fbf8f1" stroke-width="15" stroke-linecap="round"/><path d="M88 98 Q210 -4 362 96" fill="none" stroke="' + ORG + '" stroke-width="8" stroke-linecap="round"/>') + chip(530, 190, "سوا", ORG, (u - .3) / .4)); });
shot(17, camPath(W, [[1.5, 1.4, [330, 330, 1.18]], [3.9, 1.0, W]]), function (u, d, t) { var go = clamp((u - 1.3) / .4), br = clamp((u - 2.9) / .4), mv = openK(u - 1.6), a = qang({ index: 11 * mv, ring: -3 * mv * (1 - br), little: -5 * mv * (1 - br) }), S = .62, O = [96, 268], w = HAND.warp(a), I = w(HAND.LM[7], "index"), M = w(HAND.LM[11], "middle"); I = [O[0] + I[0] * S, O[1] + I[1] * S]; M = [O[0] + M[0] * S, O[1] + M[1] * S];
  var g1 = [[310, 60], [470, 140], [500, 250], [I[0] + 14, I[1] - 50]], g2 = [[296, 80], [240, 200], [M[0] - 6, M[1] - 78]];
  return S0(PL(170, 10, .27, brainS()) + '<g transform="translate(' + O + ') scale(' + S + ')">' + HAND.palm({ ang: a, tint: { index: ["#2f9f5c", .3 * go], middle: ["#e2402c", .28 * br], ring: ["#e2402c", .16 * br] } }) + '</g>' + A0(go, ANAT.cord(g1, 9, ["#4fc07c", "#1f7a44", "#c9f5da"]) + dots(g1, t, 4, .8, 6, "#d9ffe6")) + A0(br, ANAT.cord(g2, 9, ["#ee6a56", "#9c2418", "#ffd2c8"]) + dots(g2, t, 3, .8, 6, "#ffe1da")) +
    chip(552, 200, "شغّل", GRN, (u - 1.4) / .4) + chip(132, 236, "افرمل", RED, (u - 3) / .4) + mark(I[0] + 74, I[1] + 40, 22, (u - 1.9) / .4, 1) + (br > 0 ? G('translate(' + f(M[0] - 74) + ' ' + f(M[1] - 20) + ') scale(' + f(pop((u - 3.1) / .4)) + ')', '<path d="M-11 -27 H11 L27 -11 V11 L11 27 H-11 L-27 11 V-11Z" fill="' + RED + '" stroke="#fbf8f1" stroke-width="4"/><path d="M-14 0 H14" stroke="#fff" stroke-width="8"/>') : "") + (u < 1.4 ? qm(560, 330, 100, ORG, u / .4) : "")); }, { tr: "in" });

// ── can it get better ──
shot(18, still(320, 393, 1), function (u) { var S = .8, o = [14 + HAND.LM[5][0] * S, 70 + HAND.LM[5][1] * S], g = "", i, n = Math.min(2, Math.floor(u / .7)), k = openK((u - n * .7) * 1.55), amp = [6, 11, 17][n], a = n === 2 ? 17 * k : amp * (k - ease((u - n * .7 - .5) / .2) * .8);
  if (n > 0) g += '<g opacity=".28">' + HAND.palm({ ang: { index: 6 }, shadow: 0, detail: 0 }) + '</g>'; if (n > 1) g += '<g opacity=".28">' + HAND.palm({ ang: { index: 11 }, shadow: 0, detail: 0 }) + '</g>'; var arc = "";
  for (i = 0; i <= 20; i += 2) { var q = (-83 + i + 5) * Math.PI / 180, R0 = i % 10 ? 330 : 342; arc += '<path d="M' + f(o[0] + 316 * Math.cos(q)) + ' ' + f(o[1] + 316 * Math.sin(q)) + 'L' + f(o[0] + R0 * Math.cos(q)) + ' ' + f(o[1] + R0 * Math.sin(q)) + '" stroke="' + BLK + '" stroke-width="' + (i % 10 ? 2.4 : 4.4) + '"/>'; }
  return S0('<g transform="translate(14 70) scale(' + S + ')">' + g + HAND.palm({ ang: qang({ index: a }), after: skinPlus }) + '</g>' + arc + TH.arrow([330, 44], [476, 110], 24, 20, GRN) + chip(530, 330, "كل يوم أحسن", GRN, (u - 1.2) / .4)); }, { tr: "in" });
function pianoHand(k) { return TRACE.draw("keys", { warp: function (p) { var ax = 455 + (p[1] - 60) * .03, w = Math.exp(-Math.pow((p[0] - ax) / 62, 4)) * clamp((430 - p[1]) / 330); return w < .01 ? p : [p[0] + 5 * k * w, p[1] + 40 * k * w]; } }); }   // the index alone comes up off its key (seen from above it gets shorter)
function note(x, y, s, two) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', two ? '<path d="M9 0 v-44 l34 -10 v44" fill="none" stroke="' + BLK + '" stroke-width="6"/><ellipse cx="0" cy="2" rx="13" ry="10" transform="rotate(-20)" fill="' + BLK + '"/><ellipse cx="34" cy="-8" rx="13" ry="10" transform="rotate(-20 34 -8)" fill="' + BLK + '"/>' : '<path d="M9 -2 v-42 q18 12 14 30" fill="none" stroke="' + BLK + '" stroke-width="6"/><ellipse rx="13" ry="10" transform="rotate(-20)" fill="' + BLK + '"/>'); }
shot(19, camPath([320, 393, 1], [[1.5, 1.4, [322, 430, 1.5]], [3.6, 1.0, W]]), function (u, d, t) { var k = MO.tap(u * .8 + .1), dn = k < .22, ns = ""; for (var i = 0; i < 4; i++) { var q = (u * .55 + i / 4) % 1; ns += A0(Math.sin(Math.PI * q) * 1.3, note(80 + i * 150, 150 - 110 * q, .9, i % 2)); }
  return S0(PL(40, 336, .62, (dn ? memo("k6", function () { return TH.keys(6); }) : memo("k0", function () { return TH.keys(-1); })) + pianoHand(Math.round(k * 20) / 20)) + ns + (dn ? '<circle cx="332" cy="330" r="46" fill="url(#fglow)"/>' : "") + lab(326, 400, 466, 500, "لوحده", GRN, (u - 1.7) / .4)); }, { tr: "in" });
shot(20, camPath(W, [[1.3, 1.5, [272, 470, 1.22]]]), function (u, d, t) { var h = HANDMO.at(.45 + (u % 3)), bad = clamp(-h.little / 7), a = qang({ index: h.index, ring: h.ring, little: h.little }), w = HAND.warp(a);
  return S0('<g transform="translate(24 70) scale(.72)">' + HAND.palm({ ang: a, tint: { ring: ["#e2402c", .2 * bad], little: ["#e2402c", .2 * bad] } }) + A0((u - 1.9) / .5, '<g opacity=".85">' + ANAT.ulnar(w) + '</g>' + dots(NERVE, t, 4, .35, 9)) + '</g>' + chip(494, 44, "ميعرفش يعملها", ORG, (u - .8) / .4) + chip(376, 742, "مشكلة في الأعصاب؟", RED, (u - 2.1) / .4)); });
shot([20, 3], still(320, 393, 1), function (u, d, t) { var dk = ["#c98d63", "#c1845a", "#b57850", "#a86c46", "#9a603d", "#8b5434", "#7b482c", "#6a3c24", "#58301c", "#452414"], h = HANDMO.at(.2 + u * 1.1), k = clamp(h.index / 13.77);
  return S0(PL(-8, 150, .46, HAND.palm({ ang: qang({ index: 16 * k + .8 * Math.sin(t * 2) }) })) + PL(318, 150, .46, HAND.palm({ ang: qang({ index: h.index, little: h.little * 1.1, ring: h.ring * 1.2 }), base: "#cf946a", tones: dk, lineCol: "#3a1c10", printCol: "#4a2416" })) + (u < .95 ? A0((.95 - u) / .2, G("translate(320 96) scale(" + f(pop((u + .1) / .4)) + ")", big(0, 30, 110, "لأ!", RED))) : "") + chip(150, 90, "يعرف", GRN, (u - .9) / .4) + chip(480, 90, "ميعرفش", ORG, (u - 1.05) / .4) +
    G('translate(320 722) scale(' + f(pop((u - .9) / .4)) + ') translate(-320 -722)', '<rect x="120" y="690" width="400" height="64" rx="12" fill="' + GRN + '" stroke="' + BLK + '" stroke-width="3"/><text x="300" y="734" text-anchor="middle" style="font:800 32px \'Noto Sans Arabic\';fill:#fbf8f1">الاتنين سليمين</text>' + OK(478, 722, 18))); }, { tr: "in" });

// ── the short answer, then the table trick ──
shot(21, still(320, 393, 1), function (u, d, t) { var k = MO.squeeze(t), c1 = [[320, 260], [180, 400], [160, 470]], c2 = [[320, 260], [460, 400], [480, 470]], Y = ["#f2c832", "#b98a12", "#fff3b0"], on = (u - 3.0) / .4;
  var h = '<g transform="translate(-10 -100) scale(.42)">' + memo("gho", function () { return ghost({}, .5) + ANAT.bones(W0); }) + ANAT.tendons(W0, { y0: 1200, bx: 46, off: { index: -26 * k } }) + ANAT.flexors(W0, { index: Math.max(.05, k) }) + '</g>', c = '<g transform="translate(-20 -290) scale(.86)">' + memo("gd", function () { return ghost({}, .5) + ANAT.bones(W0) + ANAT.dorsal(W0); }) + '</g>';
  var up = function (x, y, q, s) { q = pop(q); return q <= 0 ? "" : G('translate(' + x + ' ' + y + ') scale(' + f(q) + ') translate(' + -x + ' ' + -y + ')', s); };
  var hole = [[320, 162], [162, 580], [478, 580]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="138" fill="#e6dcc4" stroke="' + BLK + '" stroke-width="3" stroke-dasharray="12 9" opacity=".6"/>' + big(p[0], p[1] + 30, 90, "؟", "#b9ae97"); }).join("");
  return S0(hole + A0(on, ANAT.cord(c1, 10, Y) + ANAT.cord(c2, 10, Y) + dots(c1, t, 3, .9, 7) + dots(c2, t, 3, .9, 7)) + up(320, 162, (u - 2.8) / .45, '<g transform="translate(168 32)">' + TH.lens(152, 130, 140, PL(18, 34, .26, brainS()), { rim: 0, glass: 0 }) + '</g>') + up(162, 580, (u - .75) / .45, '<g transform="translate(10 420)">' + TH.lens(152, 160, 140, '<g transform="translate(20 -330)">' + h + '</g>', { rim: 0, glass: 0 }) + '</g>') + up(478, 580, (u - 1.5) / .45, '<g transform="translate(326 420)">' + TH.lens(152, 160, 140, c, { rim: 0, glass: 0 }) + '</g>') +
    chip(320, 334, "الأمر", YEL, (u - 3.1) / .4) + chip(162, 752, "دراعك", RED, (u - 1) / .4) + chip(478, 752, "الأوتار", RED, (u - 1.75) / .4) + (u < 1 ? A0((1 - u) / .25, chip(320, 370, "من الآخر", ORG, u / .3)) : "")); });
shot([21, 3], still(320, 393, 1), function (u, d, t) { var k = Math.sin(u * 3.4), a = 8 * k, c = [[300, 170], [330, 240], [320, 330]]; a = qang({ index: a, middle: a, ring: a, little: a }); return S0(PL(170, 6, .27, brainS()) + '<g transform="translate(110 270) scale(.6)">' + HAND.palm({ ang: a, after: skinPlus }) + '</g>' + ["index", "middle", "ring", "little"].map(function (n) { var p = jt(HAND.F[n][3], a, 110, 270, .6), q = [[310, 150], [(310 + p[0]) / 2 + 20, 220], [p[0], p[1] - 24]]; return ANAT.cord(q, 6, ["#f2c832", "#b98a12", "#fff3b0"]) + dots(q, t + .1, 2, .9, 5); }).join("") + chip(540, 330, "مع بعض", ORG, (u - .4) / .4)); }, { tr: "in" });
var RK = [458, 460], RT = [580, 226];   // the ring finger's knuckle and tip on the traced back of the hand
function lineW(p, a, b, w) { var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), s = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L / L, v = ((p[0] - a[0]) * -dy + (p[1] - a[1]) * dx) / L; return [Math.exp(-Math.pow(v / w, 4)) * clamp(s * 1.4), s, dx, dy]; }
function backHand(o) { o = o || {}; return TRACE.draw("back", { shadow: 0, warp: function (p) { var q = lineW(p, RK, RT, 40), k = (o.lift || 0) * q[0]; if (k > .002) p = [p[0] - q[2] * q[1] * .13 * k, p[1] - q[3] * q[1] * .13 * k];
  if (o.fold) { var m0 = lineW(p, [390, 450], [464, 76], 47), m = lineW(p, [390, 450], [464, 76], 46 + 42 * clamp(m0[1])), g = o.fold * m[0]; if (g > .002) p = [p[0] - m[2] * m[1] * .74 * g, p[1] - m[3] * m[1] * .74 * g]; } return p; } }); }
function folded(lift) { var id = "nomid" + (++CLIPN), cut = '<path d="M-60 -60 H760 V1500 H-60Z M352 -60 L352 398 Q392 440 440 396 L464 352 L498 254 L528 160 L556 90 L560 -60Z" clip-rule="evenodd"/>', h = '<clipPath id="' + id + '">' + cut + '</clipPath><g clip-path="url(#' + id + ')">' + backHand({ lift: lift }) + '</g>', st = HAND.cr([[346, 404], [352, 352], [384, 326], [424, 334], [444, 366], [440, 404], [430, 440], [360, 444]], true);
  return h + memo("stub", function () { return ANAT.solid(st, "#eab58f", { ink: 0 }) + TH.clip(st, '<ellipse cx="392" cy="352" rx="34" ry="22" fill="#fce1c9" filter="url(#fblur8)"/><path d="M340 430 Q392 398 446 428 L446 450 L340 450Z" fill="#c07a56" opacity=".55" filter="url(#fblur8)"/><path d="M436 330 L450 440" stroke="#8a4a30" stroke-width="16" opacity=".5" filter="url(#fblur8)"/>') + ANAT.ln([[346, 408], [350, 352], [384, 326], [426, 334], [446, 368], [440, 402]], BLK, 3.8) + ANAT.ln([[362, 356], [394, 344], [426, 354]], "#7a4430", 2.6, .8) + ANAT.ln([[360, 370], [394, 358], [430, 370]], "#7a4430", 2.2, .7) + ANAT.ln([[372, 340], [396, 334], [414, 340]], "#fff", 6, .6); }); }
function wood() { return memo("wd", function () { return TH.wood(-300, -200, 1240, 1200); }); }
function tryLift(t) { return .28 * MO.tap(t * .8); }   // he really pulls, but the finger hardly leaves the wood
shot3(9, function (u, t) { var k = .5 + .5 * Math.sin(t * 2.2); return { t: t, down: 1, fold: 1, lift: k * (2.2 * MO.tap(t * .8) + 1 + .5 * Math.sin(t * 61)), pull: k * .7 * Math.sin(t * 47), heat: .35 + .3 * k, cracks: .3 + .3 * k, breathe: .5 * Math.sin(t * 1.9), cam: { az: lerp(-20, 6, ease(u / 1.8)), el: 54, d: 3.75, look: [.08, 1.12, .06] } }; },
  function (u, t, pt) { var r = pt("ring", 3); return lab(r[0] + 6, r[1] + 28, Math.min(560, r[0] + 150), r[1] + 60, "البنصر", RED, (u - .2) / .4) + qm(r[0] + 20, r[1] - 60, 110, "#fbf8f1", (u - .1) / .4); });
function tendonPic(t, on) { var s = .66, pull = Math.sin(t * 5), E = memo("bt", function () { var E = [[[292, 1400], [282, 1000], [268, 800], [262, 620], [272, 456], [270, 250], [266, 130]], [[312, 1400], [298, 1000], [312, 800], [350, 620], [390, 456], [436, 230], [462, 110]], [[330, 1400], [312, 1000], [346, 800], [408, 630], [452, 478], [530, 310], [592, 190]], [[346, 1400], [326, 1000], [370, 820], [446, 670], [498, 540], [572, 410], [624, 330]]];
    return '<g opacity=".42">' + TRACE.draw("back", { shadow: 0 }) + '</g>' + E.map(function (e) { return ANAT.cord(e, 20, null, { dash: 1 }); }).join("") + '<g transform="translate(290 860)">' + ANAT.solid(HAND.cr([[-90, 10], [0, -6], [110, 14], [116, 60], [10, 44], [-84, 62]], true), "#c9d6da", { sw: 2.6 }) + ANAT.ln([[-80, 24], [10, 10], [104, 30]], "#7f959e", 2, .8) + ANAT.ln([[-78, 40], [10, 26], [106, 46]], "#7f959e", 2, .8) + '</g>' + ANAT.cord([[262, 660], [312, 640], [340, 660]], 12, null) + ANAT.cord([[428, 640], [446, 650], [458, 648]], 13, null); });
  return PL(70, 6, s, E + '<circle cx="388" cy="560" r="' + f(120 + 16 * pull) + '" fill="url(#fglow)" opacity="' + f(on) + '"/>' + ANAT.cord([[366, 560], [396, 566 + 3 * pull], [428, 566]], 27, ["#ff8a5c", "#b03a1c", "#ffe0cf"])); }
shot(10, camPath([330, 300, 1.05], [[.9, 1.3, [340, 340, 1.42]]]), function (u, d, t) { return S0(tendonPic(t, clamp((u - .9) / .4)) + lab(424, 206, 476, 296, "وتر البنصر", BLU, (u - .1) / .4) + lab(362, 150, 460, 100, "وتر الوسطاني", BLU, (u - 1.0) / .4) + lab(334, 378, 462, 486, "مربوطين هنا", RED, (u - .6) / .4)); }, { tr: "in" });
shot3([10, 2], function (u, t) { var k = MO.fold((u - .25) / .9), d = LN[10].end - LN[10].start, a = d * (window.CHUNKS[10][4] - window.CHUNKS[10][2]), z = clamp((u - a) / .4); return { t: t, down: 1, fold: k, lift: z * (2 * MO.tap(t * .8) + .8 + .5 * Math.sin(t * 61)), heat: z * .9, cracks: z * .7, breathe: .5 * Math.sin(t * 1.9), cam: { az: lerp(-150, -10, ease((u - .9) / 1.7)), el: lerp(24, 54, ease((u - .9) / 1.7)), d: 3.8, look: [.06, 1.14, .08] } }; },
  function (u, t, pt) { var m = pt("middle", 0), r = pt("ring", 0), p = pt("ring", 3), d = LN[10].end - LN[10].start, b = d * (window.CHUNKS[10][3] - window.CHUNKS[10][2]), a = d * (window.CHUNKS[10][4] - window.CHUNKS[10][2]), z = clamp((u - b - .2) / .4); return A0(z, ANAT.cord([[m[0], m[1] + 30], [(m[0] + r[0]) / 2, (m[1] + r[1]) / 2 + 34 + 2 * Math.sin(t * 30)], [r[0], r[1] + 30]], 17, ["#ff8a5c", "#b03a1c", "#ffe0cf"])) + lab((m[0] + r[0]) / 2, (m[1] + r[1]) / 2 + 34, 470, Math.min(720, m[1] + 190), "الرباط", RED, (u - b - .3) / .4) + mark(p[0] + 60, p[1] - 60, 36, (u - a - .3) / .4); });

function hook1(u) { var k = 1 - ease((u - 1.55) / .7), a = { index: 9 * k + .8 * Math.sin(u * 2.2), middle: 1 * k, ring: 6 * k - .6 * Math.sin(u * 1.9), little: -7 * k };   // open hand first, then the «رقم سبعة»
  var s = 1 - k, g = .75 + .25 * Math.sin(u * 5);
  return rays(u) + '<circle cx="214" cy="150" r="210" fill="url(#fglow)" opacity="' + f(.85 * s) + '"/>' + (s > .02 ? '<g opacity="' + s.toFixed(2) + '"><path d="M136 20 L206 262 L262 -4" fill="none" stroke="#fff6cf" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/><path d="M136 20 L206 262 L262 -4" fill="none" stroke="' + RED + '" stroke-width="8" stroke-dasharray="20 13" stroke-dashoffset="' + f(-u * 24) + '" stroke-linejoin="round" stroke-linecap="round" opacity="' + g.toFixed(2) + '"/></g>' : "") +
    PL(52, 24, .72, hookHand(qang(a))) + chip(536, 60, "رقم ٧", RED, (u - 1.9) / .4) + lab(328, 170, 540, 160, "لازقين", BLU, (u - 2.5) / .5) + lab(112, 232, 66, 52, "لازقين", BLU, (u - 2.8) / .5); }
function hook2(u) { var h = HANDMO.at(Math.min(3.5, u * 1.05)), a = { index: h.index, ring: h.ring, little: h.little }, x = 26, y = 44, k = .74, i = jt(8, a, x, y, k), i0 = jt(8, {}, x, y, k), bad = clamp((-h.little) / 7), sh = Math.sin(u * 26) * 2.2 * bad;
  return rays(u + 4) + '<circle cx="110" cy="250" r="190" fill="#e2402c" opacity="' + f(.17 * bad) + '"/>' + PL(x, y, k, hookHand(qang(a), { tint: { ring: ["#e2402c", .2 * bad], little: ["#e2402c", .2 * bad] } })) +
    A0(u / .4, TH.arrow([i0[0] + 34, i0[1] - 62], [i[0] + 96, i[1] - 6], 26, 22, GRN)) + A0(bad * 1.5 - .4, G('translate(' + f(sh) + ' 0)', TH.zap([[82, 206], [98, 240], [84, 262], [108, 302], [96, 324], [116, 366]], 7)) + '<g fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"><path d="M30 196 q-12 24 0 48 M14 204 q-9 18 0 34 M152 124 q14 -20 4 -40 M168 132 q18 -26 6 -54"/></g>') +
    lj(7, a, x, y, k, 560, 240, "السبابة", GRN, (u - .15) / .5) + lj(15, a, x, y, k, 200, 34, "البنصر", RED, (u - 1.0) / .5) + lj(19, a, x, y, k, 66, 76, "الخنصر", RED, (u - 1.3) / .5); }
shot(22, still(320, 393, 1), function (u, d, t) { return S0('<g transform="translate(16 60)">' + hook1(Math.max(0, u - (LN[22].end - LN[22].start) * window.CHUNKS[22][1] + .9)) + '</g>' + (u < 1 ? A0((1 - u) / .25, qm(320, 330, 200, ORG, u / .3)) : "")); }, { tr: "in" });
shot([22, 3], still(320, 393, 1), function (u, d, t) { return S0('<g transform="translate(16 60)">' + hook2(u) + '</g>'); });
shot(23, still(320, 393, 1), function (u, d, t) { var k = pop((u - .55) / .45), y = 4 * Math.sin(t * 2.2); return S0(rays(t) + '<g transform="translate(-30 190)">' + PL(60, 60, .56, hookHand(qang({ index: 13 + Math.sin(t * 2), ring: 0, little: 0 }))) + '</g>' + mark(150, 150, 50, (u - .1) / .4, 1) + (k > 0 ? G('translate(440 ' + f(190 + y) + ') scale(' + f(k) + ')', '<path d="M-170 -84 Q-170 -110 -144 -110 H144 Q170 -110 170 -84 V50 Q170 76 144 76 H-60 L-112 126 L-104 76 H-144 Q-170 76 -170 50Z" fill="#fffdf7" stroke="' + BLK + '" stroke-width="4" stroke-linejoin="round"/><circle cx="118" cy="-56" r="26" fill="#e3c9a8" stroke="' + BLK + '" stroke-width="2.6"/><circle cx="118" cy="-63" r="9" fill="#8a5a3c"/><path d="M101 -39 Q118 -58 135 -39 Q118 -26 101 -39Z" fill="#8a5a3c"/><text x="78" y="-46" direction="rtl" text-anchor="start" style="font:800 27px \'Noto Sans Arabic\';fill:' + BLK + '">إنت</text><text x="140" y="26" direction="rtl" text-anchor="start" style="font:800 34px \'Noto Sans Arabic\';fill:' + BLK + '">عملتها!</text>') : "") + chip(440, 380, "اكتبلنا", RED, (u - 1.0) / .4)); });

// ── summary card (600 × 280) ──
SCENE.outro = function (svg, u, t) { window.__t = t; var k = MO.squeeze(t), tile = function (i, s) { return '<g transform="translate(' + (i * 150) + ' 0)">' + TH.lens(75, 140, 66, s, { rim: 0, glass: 0 }) + '</g>'; };
  return DF + '<rect width="600" height="280" fill="#eee5d0"/><g data-flat="1">' + tile(0, '<g transform="translate(-8 -118) scale(.205)">' + memo("gho", function () { return ghost({}, .5) + ANAT.bones(W0); }) + ANAT.tendons(W0, { y0: 1200, bx: 46, off: { index: -26 * k } }) + ANAT.flexors(W0, { index: Math.max(.05, k) }) + '</g>') + tile(1, '<g transform="translate(-22 -100) scale(.4)">' + memo("gd", function () { return ghost({}, .5) + ANAT.bones(W0) + ANAT.dorsal(W0); }) + '</g>') + tile(2, PL(8, 92, .125, brainS())) + tile(3, '<g transform="translate(-58 34) scale(.31)">' + memo("wdS", function () { return TH.wood(-300, -200, 1240, 1200); }) + G("", folded(.2)) + '</g>') + '</g>' +
    [1, 2, 3, 4].map(function (n, i) { return callout(String(n), 24 + i * 150, 84, ease(u / .3 - i * .5)); }).join(""); };
