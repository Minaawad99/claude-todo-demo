window.CHUNKS = [[0.0, 0.2766, 0.617], [0.0], [0.0, 0.2951, 0.5574], [0.0, 0.4194], [0.0, 0.7027], [0.0, 0.2466, 0.4521, 0.7397], [0.0, 0.2877, 0.6027, 0.8219], [0.0, 0.4259, 0.6667], [0.0, 0.3281, 0.5, 0.7656], [0.0, 0.5], [0.0, 0.3261, 0.6087], [0.0, 0.36, 0.72], [0.0, 0.1786, 0.4643, 0.75], [0.0, 0.2113, 0.4085, 0.5915, 0.8169], [0.0], [0.0, 0.6786], [0.0, 0.3636, 0.6364], [0.0, 0.2241, 0.5172, 0.7931], [0.0, 0.5, 0.6964], [0.0, 0.3214, 0.7857], [0.0, 0.2222, 0.4815, 0.6852], [0.0, 0.2667, 0.6833, 0.75], [0.0, 0.2, 0.4316, 0.6632, 0.7895], [0.0, 0.191, 0.3933, 0.6742, 0.8315], [0.0, 0.2308, 0.3385, 0.5385, 0.6615, 0.8923], [0.0, 0.2778, 0.4444, 0.6667], [0.0], [0.0, 0.6304]];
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

// ── «عضة البطارية» — shots. Drawings in draw.js (BB.*, traced from real photos, see ../refs/SOURCES.md; approved on the
// review sheet ../review-drawings.jpg), hands and people from the shared person kit. Camera: the «طب إزاي؟» move — dead
// still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back out. The life is in the drawing:
// electrons run round the wire, bubbles crowd the rod and drift off, the beam arcs, the man breathes, the flame flickers.
var Z = BB, BC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function pt(c, x, y) { var a = (c[3] || 0) * Math.PI / 180; return [c[0] + (x * Math.cos(a) - y * Math.sin(a)) * c[2], c[1] + (x * Math.sin(a) + y * Math.cos(a)) * c[2]]; }
function lab(c, x, y, lx, ly, txt, col, k, sz) { var p = pt(c, x, y); return label(p[0], p[1], lx, ly, txt, col, k, sz || 24); }
function zoomRing(a, b, k) { return G("", Z.line([a, b], MUTE, 2, ' stroke-dasharray="6 5"'), k); }

// ── the episode's compositions (panel units 640 × 786) ──
// the remote held up in one hand, the other hand's finger pressing power again and again; the TV small at the top left
var RH = { x0: 232, y0: 190, x1: 408, y1: 700 }, HH = PERSON.handHold(RH, 1.05, { sleeve: "#8d9256" });
function handRemote(t, o) {
  o = o || {}; var c = (t % .8) / .8, dn = c < .3 ? Math.sin(c / .3 * Math.PI) : 0, off = (1 - dn) * 18, a = -2.25;
  return Z.place(110, 120, .36, Z.tv({ on: o.on || 0 })) + HH.back + Z.place(320, 452, 1.0, Z.remote({ press: dn > .5 ? "power" : null, led: o.led ? o.led * dn : 0, ir: o.ir || 0 })) + HH.front +
    PERSON.handTap([322 - Math.cos(a) * off, 250 - Math.sin(a) * off], a, .9, { sleeve: "#8d9256" });
}
// the back of the remote open, the door aside, a finger pushing the cell out from its − end (lift 0..1)
function backOut(t, lift) {
  var C0 = [250, 420, 1.15], lx = -27 + lift * 120, ly = 126 - lift * 210, la = (-90 + lift * 60) * Math.PI / 180, sc = .5 + lift * .08;
  var tip = pt(C0, lx - 150 * sc * Math.cos(la), ly - 150 * sc * Math.sin(la));
  return Z.place(C0[0], C0[1], C0[2], Z.remoteBack({ lift: lift, oxide: .4 })) + Z.place(530, 600, .85, Z.remoteDoor(), 14) +
    (lift > .05 ? PERSON.handTap([tip[0] - 4, tip[1] + 6], -1.0, .75, { sleeve: "#8d9256" }) : "");
}
var BITE = [320, 380, .9];
function bite(t, o) { o = o || {}; return Z.place(BITE[0], BITE[1], BITE[2], Z.mouthBite(o)); }
// the cell cut down its length, the wire round to the remote's board
var SEC = [200, 400, 1.04];
function section(o) { return Z.place(SEC[0], SEC[1], SEC[2], Z.cellSection(o)); }
// the cell opened in steps
var LAY = [330, 400, .9, -9];
function layers(pk) { return Z.place(LAY[0], LAY[1], LAY[2], Z.cellLayers({ peel: pk }), LAY[3]); }
// the gas cylinder with its hose to the burner
function gasScene(o) { return Z.place(210, 430, .98, Z.butane({ window: o.window || 0, open: o.open || 0 })) + Z.place(500, 420, .72, Z.burner({ on: o.flame || 0 })); }
// the rod's surface, magnified
var ZB = [320, 380, 1.45];
function zoomBig(o) { return Z.place(ZB[0], ZB[1], ZB[2], Z.rodZoom(o)); }
var MET = [320, 380, .92];
function metro(o) { return Z.place(MET[0], MET[1], MET[2], Z.metroDoor(o)); }
var CON = [330, 400, 1.0];
function contacts(o) { return Z.place(CON[0], CON[1], CON[2], Z.contacts(o)); }
// a cell lying on the table, bobbing a little
function cellBob(t, x, y, s, rot, o) { return Z.place(x, y + 5 * Math.sin(t * 1.6), s, Z.aa(o || {}), (rot || 0) + 1.5 * Math.sin(t * 1.1)); }

// 4 · «طب البطارية بتجيب الكهربا منين أصلاً؟»
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cellBob(t, 320, 420, 1.55, -14) + q(320, 250, at(u, .3, .3)); });
shot([4, 1], fly(W, [330, 410, 1.25], 1.8), function (u, d, t) { return pp() + cellBob(t, 320, 420, 1.55, -14) + q(320, 250, 1) + chip("كهربا؟", 470, 640, BLUE, at(u, .2, .3)); });
// 5 · zinc case, carbon rod in the middle, black paste round it — the cell opens step by step
shot(5, still(330, 400, 1), function (u, d, t) { return pp() + layers(0) + chip("بطارية عادية", 320, 640, INK, at(u, .2, .3)); });
shot([5, 1], still(330, 400, 1), function (u, d, t) { return pp() + layers(.25 * at(u, 0, .8)) + lab(LAY, -20, -72, 160, 150, "غلاف الزنك", MUTE, at(u, .6, .5)); });
shot([5, 2], fly([330, 400, 1], [450, 360, 1.45], 1.8), function (u, d, t) {
  return pp() + layers(.25 + .75 * at(u, 0, 1.2)) + lab(LAY, 250, 12, 470, 520, "عمود الكربون", ORANGE, at(u, 1.1, .5));
}, { tr: "in" });
shot([5, 3], fly([450, 360, 1.45], [330, 400, 1], 1.8), function (u, d, t) {
  return pp() + layers(1) + lab(LAY, -20, -72, 160, 150, "غلاف الزنك", MUTE, 1) + lab(LAY, 250, 12, 470, 520, "عمود الكربون", ORANGE, 1) + lab(LAY, 140, 60, 300, 640, "العجينة السودا", INK, at(u, .5, .5)) + lab(LAY, 68, -66, 260, 110, "ورق فاصل", OLIVE, at(u, 1.0, .5), 21);
});
// 6 · press the key: the zinc gives off electrons, they run round the remote and back to the rod
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + handRemote(t, { led: 1 }); });
shot([6, 1], fly(W, [140, 470, 1.7], 1.8), function (u, d, t) { return pp() + section({ flow: at(u, 0, 1), ions: 1 }) + label(121, 504, 60, 640, "الزنك", MUTE, at(u, 1.2, .5), 22); }, { tr: "in" });
shot([6, 2], fly([140, 470, 1.7], [380, 420, 1.5], 1.8), function (u, d, t) { return pp() + section({ flow: 1 }) + label(410, 380, 520, 300, "الريموت", OLIVE, at(u, 1.0, .5), 24) + chip("إلكترونات", 470, 620, ELEC_COL(), at(u, .3, .3)); });
shot([6, 3], fly([380, 420, 1.5], [230, 180, 1.4], 1.8), function (u, d, t) { return pp() + section({ flow: 1 }) + label(200, 140, 90, 130, "العمود", ORANGE, at(u, 1.0, .5), 24); });
function ELEC_COL() { return BC.ELEC; }
// 7 · the battery doesn't hold ready-made power… it makes it on the spot
shot(7, fly([230, 180, 1.4], W, 1.8), function (u, d, t) { return pp() + section({ flow: 1 }) + chip("مش كهربا جاهزة", 470, 690, MUTE, at(u, .6, .3), 20); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var gl = .5 + .5 * Math.sin(t * 4);
  return pp() + '<rect x="106" y="140" width="26" height="550" rx="10" fill="' + ORANGE + '" opacity="' + f(.12 + .1 * gl) + '"/><rect x="268" y="140" width="26" height="550" rx="10" fill="' + ORANGE + '" opacity="' + f(.12 + .1 * gl) + '"/>' +
    section({ flow: 1, speed: 1.3 }) + chip("بتتعمل ساعتها", 470, 690, OLIVE, at(u, .1, .3), 20) + check(590, 690, .5, at(u, .4, .5), OLIVE);
});
// 8 · like the gas cylinder: gas inside, the flame only when you open it
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gasScene({}); });
shot([8, 1], fly(W, [230, 440, 1.3], 1.8), function (u, d, t) { return pp() + gasScene({ window: at(u, 0, .8) }) + label(200, 520, 70, 700, "غاز جوه", BLUE, at(u, .9, .5), 24); });
shot([8, 2], fly([230, 440, 1.3], [480, 400, 1.6], 1.8), function (u, d, t) { return pp() + gasScene({ window: 1 }) + cross(500, 380, .8, at(u, 1.0, .6)); });
shot([8, 3], still(480, 400, 1.6), function (u, d, t) { var k = at(u, .1, .5); return pp() + gasScene({ window: 1, open: k, flame: at(u, .4, .6) }) + chip("لما تفتح", 500, 500, ORANGE, at(u, .7, .3)); });
// 9 · the link in the bio: the explanation blurs, the phone comes up, the finger taps
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + gasScene({ window: 1, open: 1, flame: 1 }), u, { phase: "in" }); });
// 10 · back to the battery: why does it die with stuff still inside?
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + section({ flow: 1 }), u, { phase: "out" }); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + section({ flow: 1, speed: 1 - .7 * at(u, 0, 1.2) }) + q(470, 250, at(u, .3, .3), 130); });
shot([10, 2], fly(W, [170, 470, 1.6], 1.8), function (u, d, t) { return pp() + section({ flow: 1, speed: .3 }) + label(150, 470, 70, 640, "لسه فيها مواد", INK, at(u, 1.0, .5), 22); });
// 11 · the reaction leaves gas bubbles and leftovers round the rod
shot(11, fly([170, 470, 1.6], W, 1.8), function (u, d, t) { return pp() + section({ flow: 1, gas: .5 * at(u, 0, 1.6) }); });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + section({ flow: 1, gas: .5 + .5 * at(u, 0, 1) }) + label(222, 520, 310, 590, "فقاعات غاز", BLUE, at(u, .5, .5), 24) + label(186, 300, 300, 230, "بواقي", MUTE, at(u, .9, .5), 24); });
shot([11, 2], fly(W, [200, 400, 1.9], 1.8), function (u, d, t) { return pp() + section({ flow: 1, gas: 1 }) + label(222, 520, 310, 590, "فقاعات غاز", BLUE, 1, 24) + label(186, 300, 300, 230, "بواقي", MUTE, 1, 24); });
// 12 · they coat it like a layer, the reaction slows, the remote stops
shot(12, still(ZB[0], ZB[1], 1), function (u, d, t) { return pp() + zoomBig({ clear: 0 }) + label(272, 380, 120, 700, "طبقة", MUTE, at(u, .5, .5), 26); }, { tr: "in" });
shot([12, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + section({ flow: 1, gas: 1, speed: .25 }) + chip("بيبطّأ", 470, 690, ORANGE, at(u, .2, .3)); }, { tr: "out" });
shot([12, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.couch({ on: 0, mood: "frown" }) + cross(150, 200, .9, at(u, .2, .6)); });
// 13 · like a metro door: the people getting off block it, the man outside can't get in
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + metro({ clear: 0 }); });
shot([13, 1], fly(W, [320, 300, 1.5], 1.8), function (u, d, t) { return pp() + metro({ clear: 0 }) + chip("نازلين", 320, 140, MUTE, at(u, .8, .3)); });
shot([13, 2], still(320, 300, 1.5), function (u, d, t) { return pp() + metro({ clear: 0 }) + chip("سادّين الباب", 320, 140, ORANGE, at(u, .1, .3)); });
shot([13, 3], fly([320, 300, 1.5], [470, 400, 1.45], 1.8), function (u, d, t) { return pp() + metro({ clear: 0 }) + chip("سادّين الباب", 320, 140, ORANGE, 1); });
shot([13, 4], still(470, 400, 1.45), function (u, d, t) { return pp() + metro({ clear: 0 }) + cross(478, 330, .7, at(u, .2, .6)); });
// 14 · this is called polarization
shot(14, holdFly([ZB[0], ZB[1], 1], [300, 380, 1.25], .4, 1.8), function (u, d, t) { return pp() + zoomBig({ clear: 0 }) + chip("الاستقطاب", 320, 720, ORANGE, at(u, .2, .3), 28); }, { tr: "fade" });
// 15 · «طب العضة عملت إيه؟» — nothing
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bite(t, { bite: 1 }) + q(560, 640, at(u, .3, .3), 120); });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bite(t, { bite: 1 }) + cross(320, 380, 2.2, at(u, 0, .6)) + chip("ولا حاجة", 320, 700, ORANGE, at(u, .4, .3), 26); });
// 16 · taking it out of the remote… the battery rested
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + backOut(t, .9 * at(u, .1, 1.4)); });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + backOut(t, .9); });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.place(320, 300, .9, Z.stopwatch({ k: .05 + .2 * at(u, 0, d) })) + '<rect x="40" y="610" width="560" height="14" rx="4" fill="#b9a07a" stroke="' + INK + '" stroke-width="2"/>' + cellBob(t, 320, 568, .9, 0) + chip("بترتاح", 320, 700, OLIVE, at(u, .3, .3), 24);
});
// 17 · the gas escapes, fresh paste reaches the rod… the crowd clears
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + section({ gas: 1, rest: .5 * at(u, 0, 1.6) }); });
shot([17, 1], fly(W, [210, 420, 1.6], 1.8), function (u, d, t) { return pp() + section({ gas: 1, rest: .5 + .5 * at(u, 0, 1.4) }) + label(250, 460, 470, 640, "عجينة جديدة", OLIVE, at(u, 1.0, .5), 22); });
shot([17, 2], still(ZB[0], ZB[1], 1), function (u, d, t) { return pp() + zoomBig({ clear: at(u, 0, 1.6) }); }, { tr: "in" });
shot([17, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + metro({ clear: at(u, .1, 2.2) }) + chip("الزحمة خفّت", 320, 140, OLIVE, at(u, 1.2, .3)); }, { tr: "out" });
// 18 · taking it out and back wiped the dirt off its ends
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + contacts({ wipe: 0 }) + label(150, 400, 190, 600, "وسخ وصدا", MUTE, at(u, .4, .5), 24); });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + contacts({ wipe: at(u, 0, 1.6) }) + chip("اتمسحت", 320, 640, OLIVE, at(u, 1.3, .3)); });
shot([18, 2], fly(W, [240, 400, 1.7], 1.8), function (u, d, t) { return pp() + contacts({ wipe: 1 }) + chip("اتمسحت", 320, 640, OLIVE, 1); });
// 19 · the remote isn't greedy: a tiny bit of power is enough… so it works again
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + handRemote(t, { led: 1, ir: .7 }) + chip("مش طماع", 500, 120, OLIVE, at(u, .3, .3)); }, { tr: "out" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + section({ flow: 1, speed: .45 }) + chip("شوية صغيرين", 470, 690, ORANGE, at(u, .2, .3), 20); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.couch({ on: at(u, .1, .5), ir: 1, mood: "grin", press: "power" }); });
// 20 · try it: two minutes without biting
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(320, 330, 1.25, Z.stopwatch({ k: .67 * at(u, 0, 3.5) })) + cellBob(t, 320, 640, 1.0, 0); });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(320, 330, 1.25, Z.stopwatch({ k: .2 + .47 * at(u, 0, d) })) + cellBob(t, 320, 640, 1.0, 0) + chip("دقيقتين", 320, 740, ORANGE, at(u, .1, .3)); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + inset(320, 360, 230, Z.place(-20, 20, .78, Z.mouthBite({ bite: 1 })), at(u, 0, .5)) + cross(320, 360, 2.4, at(u, .4, .6)) + chip("من غير عض", 320, 720, ORANGE, at(u, .3, .3)); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.couch({ on: at(u, .2, .5), ir: 1, mood: "grin", press: "power" }); });
// 21 · the myth: biting charges the battery. No… and biting itself is dangerous
function bolt(x, y, s, k) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * pop(k)) + ')', '<path d="M8 -40 L-18 6 L0 6 L-8 40 L20 -8 L2 -8 Z" fill="#e2b23a" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>'); }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bite(t, { bite: 1, crunch: .6 }); }, { tr: "out" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bite(t, { bite: 1, crunch: 1 }) + bolt(550, 80, 1.2, at(u, .1, 1)) + chip("بتشحن؟", 420, 70, MUTE, at(u, .3, .3)); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bite(t, { bite: 1, crunch: 1 }) + bolt(550, 80, 1.2, 1) + cross(550, 80, 1.0, at(u, 0, .5)); });
shot([21, 3], fly(W, [330, 380, 1.7], 1.8), function (u, d, t) { return pp() + bite(t, { bite: 1, crunch: 1 }) + chip("خطر", 330, 480, "#c0392b", at(u, .9, .3), 28); });
// 22 · a leak, or teeth that break the case: the fluid inside is caustic, the family of drain cleaner
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cellBob(t, 300, 330, 1.5, -12, { leak: at(u, 0, 1.6) }); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cellBob(t, 300, 330, 1.5, -12, { leak: 1, dent: at(u, 0, .8) }) + label(290, 270, 200, 120, "الغلاف اتجرح", ORANGE, at(u, .7, .5), 22); });
shot([22, 2], fly(W, [420, 300, 1.5], 1.8), function (u, d, t) { return pp() + cellBob(t, 300, 330, 1.5, -12, { leak: 1, dent: 1 }) + chip("كاوي", 460, 420, "#c0392b", at(u, .9, .3), 26); });
shot([22, 3], fly([420, 300, 1.5], W, 1.8), function (u, d, t) { var k = at(u, 0, 1.2); return pp() + cellBob(t, lerp(300, 200, k), lerp(330, 300, k), lerp(1.5, 1.3, k), lerp(-12, -20, k), { leak: 1, dent: 1 }) + Z.place(lerp(780, 470, at(u, .3, 1.2)), 520, .95, Z.drainer({})); });
shot([22, 4], fly(W, [470, 520, 1.5], 1.8), function (u, d, t) { return pp() + cellBob(t, 200, 300, 1.3, -20, { leak: 1, dent: 1 }) + Z.place(470, 520, .95, Z.drainer({})) + chip("تسليك البلاعات", 470, 760, INK, at(u, .9, .3), 20); });
// 23 · the published case: an 11-month-old, a leaked battery's fluid, a burnt oesophagus
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(320, 390 + 4 * Math.sin(t * 1.2), 1.4, Z.caseCard({}), -3); });
shot([23, 1], fly(W, [320, 430, 1.4], 1.8), function (u, d, t) { return pp() + Z.place(320, 390 + 4 * Math.sin(t * 1.2), 1.4, Z.caseCard({}), -3); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(230, 410, 1.0, Z.throat({ drop: 1 })) + label(226, 160, 400, 120, "المريء", ORANGE, at(u, .4, .5), 24); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(230, 410, 1.0, Z.throat({ burn: at(u, 0, 1.2), drop: 1 })) + label(226, 160, 400, 120, "المريء", ORANGE, 1, 24); });
shot([23, 4], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.place(230, 410, 1.0, Z.throat({ burn: 1, drop: 1 })) + inset(490, 260, 120, Z.place(0, 0, .8, Z.burnZoom({})), at(u, .1, .6)) + zoomRing([222, 330], [380, 280], at(u, .3, .4)) + chip("حرق", 490, 420, "#c0392b", at(u, .6, .3), 26);
});
// 24 · bottom line: take it out, a minute, put it back… if it dies again, replace it
function frame4(i, k, inner, cap, col) { var x = 40 + (i % 2) * 290, y = 60 + Math.floor(i / 2) * 330, kk = pop(k); if (kk <= 0) return "";
  return G('translate(' + f(x + 135) + ' ' + f(y + 140) + ') scale(' + f(kk) + ') translate(' + f(-x - 135) + ' ' + f(-y - 140) + ')',
    '<rect x="' + x + '" y="' + y + '" width="270" height="280" rx="10" fill="#f6f0e1" stroke="' + INK + '" stroke-width="2.4"/>' + '<clipPath id="f4' + i + '"><rect x="' + x + '" y="' + y + '" width="270" height="280" rx="10"/></clipPath><g clip-path="url(#f4' + i + ')">' + inner + '</g>' +
    chip(cap, x + 135, y + 300, col, 1, 20) + '<circle cx="' + (x + 24) + '" cy="' + (y + 26) + '" r="16" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(String(i + 1), x + 24, y + 33, 20, "#fff", 900)); }
function slot(i, k) { var x = 40 + (i % 2) * 290, y = 60 + Math.floor(i / 2) * 330; return G("", '<rect x="' + x + '" y="' + y + '" width="270" height="280" rx="10" fill="none" stroke="' + MUTE + '" stroke-width="2" stroke-dasharray="8 7"/>' + T(String(i + 1), x + 135, y + 160, 60, "#cfc3a8", 900), clamp(k)); }
function recap(t, n, ku) {
  var s = ""; for (var i = n; i < 4; i++) s += slot(i, 1);
  if (n >= 1) s += frame4(0, n === 1 ? ku : 1, Z.place(175, 210, .45, Z.remoteBack({ lift: .6 + .1 * Math.sin(t * 2) })), "شيلها", OLIVE);
  if (n >= 2) s += frame4(1, n === 2 ? ku : 1, Z.place(465, 195, .62, Z.stopwatch({ k: (t * .1) % 1 })), "دقيقة", BLUE);
  if (n >= 3) s += frame4(2, n === 3 ? ku : 1, Z.place(175, 540, .45, Z.remoteBack({ lift: 0 })) + check(250, 430, .7, 1, OLIVE), "رجّعها", OLIVE);
  if (n >= 4) s += frame4(3, n === 4 ? ku : 1, Z.place(465, 520, .62, Z.aa({}), -20 + 3 * Math.sin(t * 2)) + T("جديدة", 465, 600, 24, ORANGE, 800), "غيّرها", ORANGE);
  return s;
}
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + slot(0, at(u, 0, .4)) + slot(1, at(u, .1, .4)) + slot(2, at(u, .2, .4)) + slot(3, at(u, .3, .4)) + chip("من الآخر", 320, 380, INK, at(u, .4, .3), 30); });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(t, 1, at(u, 0, .4)); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(t, 2, at(u, 0, .4)); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(t, 3, at(u, 0, .4)); });
shot([24, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(t, 3, 1) + chip("فصلت تاني؟", 465, 530, MUTE, at(u, .1, .3)); });
shot([24, 5], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(t, 4, at(u, 0, .4)); });
// 25 · the oddest: a toy's "dead" battery runs a remote for months
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cellBob(t, 320, 400, 1.5, -8) + chip("خلصت؟", 320, 640, MUTE, at(u, .4, .3), 26); });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(320, 330, 1.2, Z.toyCar({})) + cellBob(t, 320, 600, .8, 0) + chip("خلصت في اللعبة", 320, 700, MUTE, at(u, .2, .3)); });
shot([25, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, 0, 1.2), x = lerp(200, 360, k);
  return pp() + Z.place(320, 200, .9, Z.toyCar({})) + cellBob(t, x, 520, .8, 0) + Z.place(530, 540, .55, Z.remote({ ir: at(u, 1.1, .3), led: at(u, 1.1, .3) })) + chip("شهور", 320, 720, OLIVE, at(u, 1.3, .3), 28);
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
function fitCard(s) { return G('translate(35 0) scale(.84)', s); }
SCENE.intro = function (svg, t, li) {
  // line 0, four beats on its words: the remote won't work · battery out · the bite · battery back in
  // line 1: it works — the man on the sofa, the TV on · line 2: not the teeth — something inside
  var s = Z.DEFS, L0 = LN[0], tx = L0.text || "";
  function beat(w) { var i = tx.indexOf(w); return L0.start + (L0.end - L0.start) * (i < 0 ? 0 : i / tx.length); }
  if (li === 0) {
    var b1 = beat("طلّعت"), b2 = beat("عضّيتها"), b3 = beat("ورجّعتها");
    if (t < b1) s += fitCard(Z.place(110, 120, 1, "") + handRemote(t, {}) + cross(110, 112, .9, ease((t - L0.start - .4) / .4)));
    else if (t < b2) s += fitCard(backOut(t, .8 * ease((t - b1) / .7)));
    else if (t < b3) s += fitCard(Z.place(320, 380, .92, Z.mouthBite({ bite: .3 + .7 * ease((t - b2) / .3), crunch: ease((t - b2 - .2) / .3) })));
    else s += fitCard(backOut(t, .8 * (1 - ease((t - b3) / .6))));
  } else if (li === 1) s += fitCard(Z.couch({ on: ease((t - LN[1].start) / .4), ir: 1, mood: "grin", press: "power" }));
  else {
    var u = t - LN[2].start;
    s += fitCard(Z.place(170, 250, .5, Z.mouthBite({ bite: 1 })) + cross(170, 250, 1.6, ease(u / .5)) + Z.place(470, 420, .78, Z.cellSection({ flow: ease((u - 1) / .6) })) + q(340, 330, ease((u - 1.2) / .3), 120));
  }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.place(90, 150, .4, Z.aa({ dent: 1, flat: true }), -30 + 6 * Math.sin(t * 2)); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.place(150, 150, .38, Z.cellLayers({}), -9) + Z.place(380, 140, .5, Z.rodZoom({ clear: .3 + .3 * Math.sin(t * .8) })) + Z.place(530, 150, .3, Z.stopwatch({ k: (t * .1) % 1 })) +
    callout("1", 70, 70, ease(u / .3)) + callout("2", 250, 80, ease(u / .3 - .5)) + callout("3", 400, 250, ease(u / .3 - 1)) + callout("4", 560, 250, ease(u / .3 - 1.5));
};
