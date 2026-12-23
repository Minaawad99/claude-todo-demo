window.CHUNKS = [[0.0, 0.5111], [0.0, 0.4211, 0.7632], [0.0], [0.0, 0.4194], [0.0, 0.5], [0.0, 0.3373, 0.5663], [0.0, 0.4722, 0.7778], [0.0, 0.3333], [0.0, 0.6383], [0.0, 0.5122], [0.0, 0.2597, 0.5325], [0.0, 0.6053], [0.0, 0.48], [0.0, 0.2241, 0.7931], [0.0, 0.4667], [0.0, 0.5072, 0.6667], [0.0, 0.5], [0.0, 0.3243], [0.0, 0.403, 0.7463], [0.0, 0.2979, 0.6596], [0.0, 0.5116], [0.0, 0.2872, 0.4894, 0.5319, 0.8511], [0.0, 0.1648, 0.4505, 0.6374], [0.0, 0.569, 0.7414], [0.0, 0.5094], [0.0, 0.5526], [0.0, 0.6304]];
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

// ── «الغطا اللي فوق القاهرة» («هوا سام») — shots. Drawings: city.js, things.js, anatomy.js, traced.js (SM.*, from real photos,
// ../refs/SOURCES.md), approved on ../review-drawings.jpg. Camera: dead still, then an eased fly onto the part being talked about.
// Life: smoke curls, traffic crawls, cells flow, lungs breathe. People: person kit + measured movements (mocap clips).
var Z = KH, W = [320, 393, 1], Q = { RED: "#c3203a", TEAL: "#4f8a7a", BLUE: "#4a6f8a", OR: "#bd552f", GAS: "#6d6a64", BR: "#7a5233", INK: "#2a2016", GOLD: "#9a7a1a" };
var MAN = { base: "casual", colors: { shirt: "#5a7f9a", shirtD: "#41627a", hair: "#2f2620" } };
(function () {   // gradients once, first in the page (a url(#id) takes the first element with that id)
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS + SM.DEFS; document.body.insertBefore(s, document.body.firstChild);
  var kinds = "BDLNWY", keep = window.__smoke = []; for (var i = 0; i < 6; i++) for (var v = 0; v < 8; v++) { var im = new Image(); im.src = "smoke/" + kinds[i] + v + ".webp"; keep.push(im); }
  // the renderer waits until every smoke picture of the frame is decoded and painted
  window.addEventListener("load", function () { var r = window.renderAt; window.renderAt = function (t) { r(t);
    return Promise.all([].map.call(document.querySelectorAll("image"), function (e) { return e.decode ? e.decode().catch(function () { }) : 0; })).then(function () { return new Promise(function (ok) { requestAnimationFrame(function () { requestAnimationFrame(ok); }); }); }); }; });
})();
// the drawings carry their own shading (approved without the automatic edge filter), and a city has thousands of parts: skip them
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };

// time inside the script: CS(line, chunk) = when a caption chunk starts; K(line, chunk, delay, length) = 0→1 from there
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
// camera: from a, then flies [line, chunk, delay, length, [x, y, zoom]]
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" text-anchor="middle" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", bx(0, 0, sz, txt, col, txt.length * sz * .62 + 32)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .64 + 28, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), ex = lerp(px, ax, a), ey = lerp(py, ly, a), d = "M" + f(px) + " " + f(py) + " L" + f(ex) + " " + f(ey);
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/>' + SM.E(px, py, 5, 5, "#2a2016", 0, ' stroke="#fff" stroke-width="1.6"') + op(b, bx(lx, ly, sz, txt, col, w)); }
function xmark(x, y, s, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G("translate(" + f(x) + " " + f(y) + ") scale(" + (s * k).toFixed(3) + ")", '<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#c3203a" stroke-width="10" stroke-linecap="round"/>'); }
function warn(x, y, s) { return Z.G("translate(" + x + " " + y + ") scale(" + s.toFixed(3) + ")", '<path d="M0 -58 L62 46 Q64 54 54 54 H-54 Q-64 54 -62 46Z" fill="#f2c230" stroke="#2a2016" stroke-width="7" stroke-linejoin="round"/><path d="M0 -58 L62 46 Q64 54 54 54 H-54 Q-64 54 -62 46Z" fill="url(#khv)"/><path d="M-7 -26 H7 L4 18 H-4Z" fill="#2a2016"/><circle cx="0" cy="34" r="7.5" fill="#2a2016"/>'); }
function molsAt(list, t, s) { return list.map(function (q, i) { return SM.mol(q[0], q[1] + 6 * Math.sin(t + i), q[2] + 6 * Math.cos(t + i), s || 1, q[3] + 6 * Math.sin(t * .8 + i * 2)); }).join(""); }
function dawn(k) { return op(1 - k, SM.R(-10, -10, 660, 810, "url(#smNight)", 0)) + op(k, SM.R(-10, -10, 660, 810, "url(#smNoon)", 0)); }

// ── people: measured movements, the hand brought onto the mouth / the mask by hand ──
function touch(o, arm, pt, k, len) { var J = PERSON.front(o).joints, a = o.arms[arm], s = o.s || 1, b = (a.rot || 0) * Math.PI / 180, ex = (pt[0] - Math.cos(b) * len * s - J.wr[arm][0]) / s * k, ey = (pt[1] - Math.sin(b) * len * s - J.wr[arm][1]) / s * k; if (k > .3) a.front = true; a.rel = [a.rel[0] + ex, a.rel[1] + ey]; if (a.elRel) a.elRel = [a.elRel[0] + ex * .3, a.elRel[1] + ey * .3]; }
function onMouth(o, arm, k, dx, dy) { var h = PERSON.front(o).joints.head, s = o.s || 1; touch(o, arm, [h[0] + (dx || 0) * s, h[1] + dy * s], k, 15); return PERSON.front(o); }
function coughMan(x, y, s, t) { var p = MOCAP.pose("coughFist", t, ["fist", "relaxed"]), k = sm(.55, 1.15, t) * (1 - sm(2.2, 2.6, t)), j = k * Math.max(0, Math.sin(t * 13)) * 3; p.head.nod += j * .06; return onMouth(Object.assign({ x: x, y: y + j, s: s, outfit: MAN, breath: .5, face: { eyes: 1 - .75 * k, brows: "worried", mouth: k > .2 ? "o" : "neutral", look: [0, .3], tired: true, stubble: true } }, p), 0, k, 0, 19); }
function masked(x, y, s, t) { var o = Object.assign({ x: x, y: y, s: s, outfit: MAN, breath: .4, face: { eyes: 1, brows: "worried", mouth: "neutral", look: [.1, .3] } }, MOCAP.pose("maskOn", t, ["relaxed", "relaxed"])), h = PERSON.front(o).joints.head, up = sm(.7, 1.9, t), on = t > 1.95, ear = sm(2.2, 2.8, t), k = 1 - sm(4.5, 5.3, t);
  var M = [h[0], h[1] + (lerp(74, 8, up) + 26 * (1 - sm(0, .7, t))) * s]; [0, 1].forEach(function (i) { var d = i ? 1 : -1; touch(o, i, [M[0] + d * lerp(15, 21, ear) * s, M[1] + lerp(4, -8, ear) * s], k, 27); }); if (on) o.face.mask = "n95"; var p = PERSON.front(o); if (!on) p.svg += Z.G("translate(" + f(M[0]) + " " + f(M[1] - 8 * s) + ") scale(" + s + ")", PERSON.mask("n95")); return p; }

// ── 4–5 · what is in this air? a magnifier over the city, then the exhaust ──
function lensMix(t) { return SM.R(90, 120, 420, 420, "#d8c08e", 0) + SM.puffs(8, 9, 110, 490, 150, 510, 60, 110, "B", .7, .8) + SM.drift(["CO", "NO2", "SO2"], 9, 130, 160, 340, 340, .92, { seed: 21 }) + [[180, 260], [390, 220], [300, 420], [420, 400]].map(function (p, i) { return SM.soot(p[0] + 8 * Math.sin(t * .7 + i), p[1] + 6 * Math.cos(t * .9 + i), 1.05, i * 9 + 2); }).join("") + [[250, 200], [340, 330], [200, 390], [450, 310]].map(function (p, i) { return SM.dust(p[0] + 7 * Math.cos(t * .6 + i), p[1] + 7 * Math.sin(t * .8 + i), 1, i * 5 + 1); }).join(""); }
sc(4, flies(W, [[5, 0, .1, 1.5, [300, 330, 1.55]]]), function (u, t) { var k = ease(u / .7); return '<g filter="url(#khSm1)">' + SM.cairo({ time: "noon", smog: 1.1, cars: false }) + "</g>" + G("translate(" + f(lerp(420, 0, k)) + " " + f(lerp(330, 0, k)) + ")", SM.magnifier(300, 330, 196, lensMix(t))); });
// carbon monoxide: the tail pipe, then the seats of the red cells: CO takes the place of oxygen
var CELLS = [[60, 545, .95, 12, 0], [222, 632, 1.02, -14, 1], [380, 550, 1, 8, 2], [550, 634, .98, -8, 1]];
sc([5, 1], flies([290, 256, 1.34], [[5, 2, -.1, 1.4, [320, 500, 1.18]]]), function (u, t) { var q = T_(5, 2), jy = 1.2 * Math.sin(t * 31);
  return SM.sedan(-478, 292 + jy, 1.75, { taxi: 1 }) + SM.tailpipe(214, 262 + jy, .62, 0) + SM.billow(12, [[262, 262], [360, 240], [470, 190], [600, 110], [700, 40]], 26, 92, 34, "D", { sp: .1 }) + SM.drift(["CO"], 5, 380, 70, 210, 190, 1, { seed: 3 }) + SM.mol("CO", 330 + 4 * Math.sin(t * 1.3), 348, 1.35, -10) + chip(320, 412, "أول أكسيد الكربون CO", Q.INK, KK(5, 1, .15, .35), 22) +
    SM.vessel(480, 210, CELLS.map(function (c, i) { var seats = ["O2", "O2", "O2", "O2"].map(function (o, j) { return i && j < 2 + c[4] && q > .5 + i * .28 + j * .22 ? "CO" : o; }); return SM.redcell(c[0] + 12 * q + 3 * Math.sin(t + c[1]), c[1] + 3 * Math.cos(t * 1.1 + i), c[2], c[3] + 4 * Math.sin(t * .7 + i), seats); }).join("") + SM.drift(["CO"], 4, 60, 500, 520, 170, .5, { seed: 40, op: .95 })) +
    lab(60 + 12 * q, 560, 110, 742, "أكسجين", Q.TEAL, KK(5, 2, .3, .5), 21) + lab(380 + 12 * q, 560, 430, 742, "واخد مكان الأكسجين", Q.RED, KK(5, 2, 1.2, .5), 21); });
// ── 6 · nitrogen and sulphur oxides, and the airways they irritate ──
sc(6, flies([267, 300, 1.2], [[6, 2, -.1, 1.4, [392, 590, 1.3]]]), function (u, t) { return SM.plant(300, 372, .92) + SM.stack(232, 352, .72) + SM.stack(300, 366, .8) + SM.billow(31, [[232, 112], [250, 80], [330, 50], [470, 20], [680, -30]], 18, 74, 30, "D", { sp: .07 }) + SM.billow(37, [[300, 100], [322, 74], [400, 62], [520, 60], [700, 40]], 20, 80, 30, "N", { sp: .07 }) +
  op(KK(6, 0, .1), molsAt([["NO2", 90, 74, 8]], t, 1.25)) + op(KK(6, 0, .8), molsAt([["SO2", 90, 226, -6]], t + 2, 1.25)) + chip(90, 146, "NO₂", Q.BLUE, KK(6, 0, .3)) + chip(90, 304, "SO₂", Q.GOLD, KK(6, 0, 1)) +
  SM.lungs(400, 618, .73, { sore: 1 }) + op(KK(6, 2, .4), [0, 1, 2, 3, 4].map(function (i) { var v = (t * .45 + i / 5) % 1, y = lerp(400, 592, v); return op(Math.min(1, (1 - v) * 4, v * 5), SM.mol(i % 2 ? "SO2" : "NO2", 401 + 3 * Math.sin(t * 2 + i), y, .3, i * 70 + t * 40)); }).join("")) + lab(350, 604, 262, 470, "الشُعب متهيّجة", Q.RED, KK(6, 2, .5, .5)); });
// ── 7 · you cannot see the gases; you see the smoke and the dust ──
sc(7, flies([320, 240, 1.3], [[7, 1, -.1, 1.3, [320, 578, 1.32]]]), function (u, t) { var g = KK(7, 0, .55, .7), L1 = [["CO", 210, 170], ["NO2", 300, 110], ["SO2", 420, 150], ["CO", 330, 210], ["SO2", 230, 280], ["NO2", 430, 260], ["CO", 340, 330]];
  function set(o) { return L1.map(function (q, i) { return SM.mol(q[0], q[1] + 7 * Math.sin(t + i), q[2] + 7 * Math.cos(t + i), 1.05, i * 53 + t * 6, o); }).join(""); }
  return SM.lens(320, 215, 178, SM.R(120, 20, 400, 400, "#e9eee6", 0) + op(1 - g, set({})) + op(g, set({ ghost: 1 })) + '<path d="M210 120 Q250 70 320 62" stroke="#fff" stroke-width="16" fill="none" opacity=".6" stroke-linecap="round"/>') + chip(320, 408, "الغازات: مش باينة", Q.GAS, KK(7, 0, .8)) +
    SM.lens(320, 590, 160, SM.R(140, 420, 380, 340, "#c9ad78", 0) + SM.bank(5, 160, 480, 480, 220, 40, 80, 18, "N", .8) + [[230, 520], [330, 560], [410, 500], [270, 650], [390, 660]].map(function (p, i) { return SM.soot(p[0] + 6 * Math.sin(t * .8 + i), p[1] + 6 * Math.cos(t * .7 + i), 1.3, i * 7 + 3); }).join("") + [[290, 500], [230, 590], [360, 620], [430, 580], [320, 690]].map(function (p, i) { return SM.dust(p[0] + 7 * Math.cos(t * .6 + i), p[1] + 5 * Math.sin(t + i), 1.25, i * 4 + 9); }).join("")) + chip(320, 758, "الدخان والتراب: ده اللي شايفه", Q.BR, KK(7, 1, .4), 22); });
// ── 8 · thirty times thinner than a hair, down to the end of the lung ──
var AW = [[-178, -240], [-132, -196], [-90, -138], [-56, -76], [-6, 6]], SITES = [[50, 50, .8], [96, 66, .72], [112, 108, .7], [82, 144, .7], [36, 150, .66], [8, 122, .62], [12, 80, .6], [56, 102, .95]];
function along(p, u) { var n = p.length - 1, q = clamp(u) * n, i = Math.min(n - 1, Math.floor(q)), k = q - i; return [lerp(p[i][0], p[i + 1][0], k), lerp(p[i][1], p[i + 1][1], k)]; }
sc(8, flies([320, 210, 1.25], [[8, 1, -.2, 1.5, [330, 556, 1.32]]]), function (u, t) { return Z.cuticle(320, 150, .86) + lab(110, 130, 126, 284, "شعرة", Q.BR, KK(8, 0, .1, .5) * (1 - KK(8, 1, -.1, .4))) + op(KK(8, 0, .5), [[330, 92], [372, 120], [300, 172], [420, 170], [352, 200], [262, 118], [452, 110]].map(function (p, i) { var r = 9 + 2 * Math.sin(t * 3 + i); return SM.soot(p[0], p[1], .13, i) + SM.E(p[0], p[1], r, r, "none", 0, ' stroke="#c3203a" stroke-width="2"'); }).join("")) + lab(420, 170, 398, 284, "الحبيبات: 1 على 30 منها", Q.RED, KK(8, 0, .8, .5) * (1 - KK(8, 1, -.1, .4)), 20) +
  SM.alveoli(318, 566, .93, { inner: SITES.map(function (p, i) { var q = clamp((T_(8, 1) + .4 - i * .12) / 1.5), a = along(AW.concat([[p[0], p[1]]]), q), w = 2 * Math.sin(t * 1.4 + i); return q <= 0 ? "" : SM.soot(a[0] + w, a[1] + w, lerp(.55, p[2], q), i * 3 + 1); }).join("") }) + lab(406, 628, 462, 760, "آخر الرئة", Q.OR, KK(8, 1, .6, .5)); }, "fade");
// ── 9–10 · a normal day: where does it go? the sun warms the ground, the ground warms the air, the warm air lifts it away ──
sc(9, flies(W, [[10, 1, -.1, 1.3, [320, 560, 1.4]], [10, 2, .1, 1.4, W]]), function (u, t) { var s1 = KK(10, 0, .1, .8), s2 = KK(10, 1, 0, .8), s3 = KK(10, 2, 0, .9), low = 1 - KK(10, 2, .5, 1.4);
  return SM.R(-10, -10, 660, 660, "url(#smClear)", 0) + op(s1 * .5, [[-190, 90], [-60, 210], [70, 330], [190, 440]].map(function (b, i) { return SM.P([[506, 140], [530, 140], [320 + b[0] + 90 + 8 * Math.sin(t + i), 640], [320 + b[0] - 10 + 8 * Math.sin(t + i), 640]], "#ffe59a", 0, ' opacity="' + f(.55 + .2 * Math.sin(t * 2 + i)) + '"'); }).join("")) + SM.sun(520, 100, 50) +
    op(s3, [110, 250, 400, 540].map(function (x, i) { return SM.billow(60 + i, [[x, 560], [x + 14, 420], [x - 8, 280], [x + 10, 60]], 16, 40, 12, "L", { sp: .13, op: .8, spread: .5 }); }).join("")) + op(s3, SM.air(180, lerp(560, 520, s3), 330 * s3 + 40, 40, "#e8743e", { ph: 1 }) + SM.air(330, 540, 400 * s3 + 40, 48, "#e8743e", { ph: 2 }) + SM.air(482, 520, 300 * s3 + 40, 40, "#e8743e", { ph: 3 })) +
    SM.strip(-10, 640, 670, { s: .5 }) + op(low, SM.bank(95, 0, 640, 520, 90, 30, 52, 20, "N", .85)) + SM.ground(640) + op(s1, '<g opacity="' + f(.7 + .15 * Math.sin(t * 3)) + '">' + SM.E(320, 646, 330, 26, "url(#smRed)", 0) + "</g>") + op(s2 * (1 - s3), [70, 150, 230, 320, 410, 500, 580].map(function (x, i) { var v = (t * .8 + i * .37) % 1; return op(Math.min(1, v * 4, (1 - v) * 3), SM.air(x, 632 - v * 34, 52, 16, "#e8743e", { ph: i })); }).join("")) +
    chip(320, 724, "الأرض سخنة", Q.OR, KK(10, 0, .7)) + lab(330, 220, 130, 110, "هوا سخن بيطلع", Q.OR, KK(10, 2, .9, .5)) + op(KK(9, 1, 0) * (1 - KK(10, 0, -.2, .3)), T("؟", 320, 330 + 6 * Math.sin(t * 3), 170, ORANGE, 800)); });
// ── 11–12 · like a kitchen hood over the city; at night it switches off ──
sc(11, flies(W, [[11, 1, -.1, 1.3, [320, 300, 1.32]], [12, 0, -.1, 1.2, W]]), function (u, t) { var nk = KK(12, 0, 0, .8), off = KK(12, 1, .1, .2), sink = KK(12, 1, .2, 1);
  return op(nk, SM.R(-10, -10, 660, 810, "url(#smNight)", 0) + SM.moon(560, 74, 40)) + SM.hood(320, 270, 1.12, { on: off < .5 }) + op(1 - sink, [170, 250, 330, 410, 480].map(function (x, i) { return SM.billow(80 + i, [[x, 600], [x + (320 - x) * .15, 480], [x + (320 - x) * .3, 380], [x + (320 - x) * .4, 318]], 26, 15, 13, i % 2 ? "B" : "N", { sp: .22, op: .9, spread: .55, fade: 6 }); }).join("")) +
    op(1 - nk, SM.strip(85, 654, 480, { s: .46, seed: 77 })) + op(nk, SM.strip(85, 654, 480, { s: .46, seed: 77, nk: .4 })) + op(sink, SM.bank(91, 40, 600, 470, 130, 40, 74, 30, "N", .9)) + SM.hob(320, 648, 1.08) + op(1 - off, SM.air(110, 520, 170, 30, "#e8743e", { tilt: 50 }) + SM.air(545, 520, 170, 30, "#e8743e", { tilt: -50 })) + chip(320, 370, "مطفي", Q.RED, KK(12, 1, .3)); });
// ── 13 · the ground cools; the air on it gets cold and heavy and stays ──
sc(13, flies(W, [[13, 1, -.1, 1.4, [250, 535, 1.42]]]), function (u, t) { var c = KK(13, 0, .2, 1), h = KK(13, 1, .1, .9), y = lerp(500, 548, KK(13, 1, .2, 1.2));
  return SM.R(-10, -10, 660, 660, "url(#smNight)", 0) + SM.moon(540, 90, 44) + SM.strip(-10, 640, 670, { s: .5, nk: .4 }) + op(h, SM.R(-10, 330, 660, 310, "url(#smCold)", 0)) + SM.bank(95, 0, 640, y, 74, 30, 50, 17, "N", .75) + SM.ground(640, { nk: 1 }) + op(c, SM.R(-10, 640, 660, 260, "#24508a", 0, ' opacity=".34"')) + op(h, [110, 330, 540].map(function (x, i) { return SM.air(x, 340 + 10 * Math.sin(t * 2 + i), 130, 30, "#5f93bd", { down: 1, ph: i }); }).join("")) +
    SM.thermo(60, 610, .85, lerp(.8, .2, KK(13, 0, .2, 1.8)), "#4a7fc0") + chip(320, 724, "الأرض باردة", Q.BLUE, KK(13, 0, .4)) + chip(300, 500, "هوا بارد وتقيل", Q.BLUE, KK(13, 1, .7), 22); });
// ── 14 · a warmer layer on top, like the lid of a pot ──
function potCity(t, o) { o = o || {}; var w = o.warm == null ? 1 : o.warm, n = o.noon || 0, sk = o.smoke == null ? 1 : o.smoke; return SM.pot(320, o.y || 720, .98, SM.R(-260, -340, 520, 340, "url(#smNight)", 0) + op(n, SM.R(-260, -340, 520, 340, "url(#smNoon)", 0)) + op(1 - n, SM.strip(-230, -26, 470, { s: .42, seed: 53, nk: .36 })) + op(n, SM.strip(-230, -26, 470, { s: .42, seed: 53 })) + op((1 - n) * sk, SM.bank(97, -230, 230, -240, 130, 30, 58, 34, "N", .92)) + op(n * sk, SM.bank(115, -230, 230, -230, 150, 30, 56, 26, "L", .85)) + op(w, SM.R(-260, -345, 520, 170, "url(#smLidW)", 0)), { lift: o.lift || 0 }); }
sc(14, flies([320, 540, 1.22], [[14, 1, .1, 1.3, [320, 470, 1.02]]]), function (u, t) { var lift = 1 - KK(14, 1, .1, .8), land = T_(14, 1) - .9, b = land > 0 ? 5 * Math.exp(-land * 7) * Math.sin(land * 30) : 0;
  return G("translate(0 " + f(b) + ")", potCity(t, { lift: lift, warm: KK(14, 0, .1, .9) })) + chip(320, 446, "طبقة أدفى", Q.OR, KK(14, 0, .6)) + chip(320, 590, "الدخان محبوس", Q.INK, KK(14, 1, .9)); });
// ── 15 · it should get colder as you climb; here it is upside down ──
var CL = { h: "#d9482e", w: "#ec8a3a", m: "#e2b86a", c: "#6fa3cc", f: "#3f74a6" };
function column(x, lay, title, tc, ks, k0, kt) { var o = '<g data-flat="1">'; lay.forEach(function (l, i) { var k = clamp(k0 * 3 - (2 - i)); if (k > 0) o += '<rect x="' + x + '" y="' + f(120 + i * 150 + 150 * (1 - k)) + '" width="270" height="' + f(150 * k) + '" fill="' + l + '" stroke="#2a2016" stroke-width="2.4"/>'; }); o += "</g>";
  ks.forEach(function (q, i) { var k = clamp((k0 * 3 - (2 - i) - .5) * 2); o += op(k, SM.thermo(x + 60, 236 + i * 150, .62, q[0] * k + .02 * Math.sin(window.__t * 3 + i), q[1]) + '<text x="' + (x + 175) + '" y="' + (205 + i * 150) + '" text-anchor="middle" style="font:800 34px \'Noto Sans Arabic\';fill:#fff;paint-order:stroke;stroke:#2a2016;stroke-width:6px">' + q[2] + "</text>"); }); return o + chip(x + 135, 86, title, tc, kt); }
sc(15, flies([200, 393, 1.18], [[15, 1, -.1, 1.2, W], [15, 2, 0, 1.4, [452, 330, 1.3]]]), function (u, t) { return column(30, [CL.f, CL.m, CL.h], "العادي", Q.TEAL, [[.15, "#3f74a6", "بارد"], [.5, "#d99a3a", "دافي"], [.9, "#d9482e", "سخن"]], sm(0, 1.6, u), KK(15, 0, .2)) + SM.strip(30, 640, 270, { s: .3, seed: 41 }) + op(KK(15, 1, -.2, .3), column(340, [CL.c, CL.w, CL.f], "الانقلاب الحراري", Q.RED, [[.4, "#5f93bd", "بارد"], [.85, "#d9482e", "أدفى"], [.15, "#3f74a6", "بارد"]], KK(15, 1, -.1, 1), KK(15, 2, .1)) + SM.strip(340, 640, 270, { s: .3, seed: 43, nk: .3 }) + SM.bank(99, 380, 570, 590, 40, 20, 34, 16, "N", .85) + SM.R(340, 640, 270, 34, "url(#smSoil)", 2.4)) + SM.R(30, 640, 270, 34, "url(#smSoil)", 2.4) +
  draw("M17 600 V" + 130, sm(.3, 1.6, u), INK, 3.6) + op(sm(1.4, 1.7, u), '<path d="M17 126 l-9 16 M17 126 l9 16" stroke="#2a2016" stroke-width="3.6" stroke-linecap="round"/>'); });
// ── 16 · the link in the bio, over the pot; 17 · back to the lid: why the early morning? ──
function potBack(t) { return paper() + potCity(t) + chip(320, 446, "طبقة أدفى", Q.OR) + chip(320, 590, "الدخان محبوس", Q.INK); }
sc(16, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(potBack(t), u, { phase: "in" }); });
sc(17, flies(W, [[17, 1, 0, 1.3, [320, 300, 1.16]]]), function (u, t) { var h = lerp(1, 6, KK(17, 1, .1, 1.2)); return LINKHOOK.frame(potBack(t) + op(KK(17, 1, -.1, .3), SM.clock(320, 196, 96, Math.floor(h), (h % 1) * 60)), u, { phase: "out" }); });
// ── 18 · fumes pile up all night, the traffic comes out, the lid is still shut ──
sc(18, flies(W, []), function (u, t) { var d = Math.max(1.2, CS(18, 1) - CS(18)), k = clamp(u / d), h = lerp(10, 18, k), H = (Math.floor(h) % 12) || 12;
  return SM.R(-10, -10, 660, 810, "url(#smNight)", 0) + SM.clock(320, 210, 118, H, (h % 1) * 60) + SM.strip(-10, 700, 670, { s: .6, seed: 31, nk: .34 }) + op(.25 + .75 * k, SM.bank(101, 0, 640, lerp(590, 492, k), 40, 36, 56, 18, "D", .85)) + SM.bank(103, 0, 640, lerp(610, 556, k), 60, 36, 60, 16, "N", .8) + SM.bank(105, 0, 640, 670, 40, 24, 40, 12, "N", .55) + SM.R(-10, 700, 660, 100, "#3a3630", 0) + SM.ground(724, { nk: 1 }) + SM.R(-10, 736, 660, 60, "#141a30", 0, ' opacity=".45"') +
    '<path d="M0 418 H640" stroke="#ec8a3a" stroke-width="10" opacity=".75" stroke-dasharray="26 12" stroke-dashoffset="' + f(-t * 20) + '"/>' + lab(540, 418, 500, 368, "الغطا", Q.OR, KK(18, 0, .5, .5)); });
sc([18, 1], flies([320, 470, 1.12], []), function (u, t) { var j = function (i) { return .8 * Math.sin(t * 27 + i * 2); }, a = -16 * u, b = -20 * u;
  return SM.R(-10, -10, 660, 810, "url(#smNoon)", 0) + SM.strip(-10, 400, 670, { s: .86, seed: 23 }) + SM.bank(107, 0, 640, 270, 110, 34, 60, 14, "L", .62) + SM.R(-10, 396, 660, 22, "#b9ab8c", 2.2) + SM.R(-10, 416, 660, 400, "#6a655d", 2.2) + [0, 1, 2, 3, 4].map(function (i) { return SM.P([[20 + i * 150, 596], [100 + i * 150, 596], [94 + i * 150, 604], [12 + i * 150, 604]], "#efe9da", 1.2); }).join("") +
    G("translate(" + f(a) + " 0)", SM.sedan(-26, 522 + j(1), 1.02, { taxi: 1, spin: -u * 22 }) + SM.microbus(372, 530 + j(2), 1, { spin: -u * 20 }) + SM.billow(111, [[324, 498], [356, 470], [370, 410], [392, 330]], 10, 34, 16, "D", { op: .7, sp: .14 })) + G("translate(" + f(b) + " 0)", SM.microbus(-176, 744 + j(3), 1.12, { stripe: "#b5553a", spin: -u * 22 }) + SM.billow(113, [[372, 712], [402, 684], [422, 620], [434, 540]], 12, 40, 18, "D", { op: .85, sp: .14 }) + SM.sedan(422, 748 + j(4), 1.14, { col: "#9c3a30", spin: -u * 22 })) + SM.bank(109, 0, 640, 756, 30, 30, 50, 14, "N", .6); });
sc([18, 2], flies([320, 470, 1.02], [[18, 2, .1, 1.2, [320, 430, 1.3]]]), function (u, t) { var z = Math.exp(-u * 4) * Math.sin(u * 28) * 4; return G("translate(0 " + f(z) + ")", potCity(t)) + chip(320, 452, "لسه مقفول", Q.RED, KK(18, 2, .2)); });
// ── 19 · the sun climbs and the lid loosens, but on bad days never all the way: the smoke stays until midday ──
sc(19, flies([320, 420, 1], [[19, 1, 0, 1.3, [320, 540, 1.28]]]), function (u, t) { var up = KK(19, 0, .1, 1.3), dn = KK(19, 1, .1, .9), lf = Math.max(0, up * 1 - dn * .62) + .02 * Math.sin(t * 5);
  return SM.sun(112, lerp(420, 120, up), 50) + op(up * (1 - .6 * dn), SM.billow(117, [[500, 384], [544, 290], [570, 200], [600, 90]], 16, 56, 18, "L", { sp: .14 }) + SM.billow(119, [[400, 384], [446, 262], [430, 170], [440, 60]], 12, 40, 12, "B", { sp: .14 })) + potCity(t, { y: 700, noon: up, warm: 1 - up, lift: lf, smoke: 1 }) + lab(220, 560, 320, 742, "لسه فيه دخان", Q.INK, KK(19, 1, .6, .5)); });
sc([19, 2], flies([320, 340, 1.18], [[19, 2, .4, 1.8, [330, 470, 1.5]]]), function (u, t) { var h = lerp(9, 12, sm(.1, 1.2, u)); return SM.cairo({ time: "noon", smog: 1.15 }); });
hud([19, 2], 20, function (u) { var h = lerp(9, 12, sm(.1, 1.2, u)); return '<g data-flat="1">' + SM.clock(118, 128, 74, Math.floor(h + .001) || 12, (h % 1) * 60, { bells: false }) + "</g>"; });
// ── 20 · fog is drops of water, gone when the sun is up; the smoke stays ──
sc(20, flies([188, 300, 1.45], [[20, 1, .5, 1.3, W]]), function (u, t) { var g = KK(20, 1, .1, .9), dr = [[110, 190, 30], [200, 160, 22], [250, 240, 34], [150, 280, 26], [215, 335, 30], [90, 330, 20], [285, 330, 18], [170, 225, 14], [255, 170, 13]];
  return SM.lens(166, 250, 138, SM.R(20, 90, 330, 330, "#dfe9ee", 0) + op(1 - g, SM.puffs(61, 8, 40, 320, 110, 390, 50, 90, "W", .9, .8)) + dr.map(function (d, i) { var k = 1 - ease(g * 1.7 - i * .08), y = d[1] + 5 * Math.sin(t * 2 + i) - 46 * (1 - k), r = d[2] * (.35 + .65 * k); return op(k, SM.E(d[0], y, r, r, "url(#smDrop)", 2) + SM.E(d[0] - r * .35, y - r * .4, r * .26, r * .18, "#fff", 0)); }).join("")) + chip(166, 440, "شبورة: نقط مية", Q.BLUE, KK(20, 0, .4), 22) + SM.sun(166, lerp(760, 590, g), 40) + (g < .1 ? SM.R(60, 648, 220, 200, "#eee5d0", 0) : "") + chip(166, 720, "الشمس تطلع… تروح", Q.TEAL, KK(20, 1, .7), 22) +
    SM.lens(478, 250, 138, SM.R(310, 90, 330, 330, "#c9ad78", 0) + SM.bank(63, 330, 610, 130, 230, 30, 60, 14, "N", .8) + [[400, 200], [500, 180], [440, 290], [545, 290], [490, 350]].map(function (p, i) { return SM.soot(p[0] + 5 * Math.sin(t + i), p[1] + 5 * Math.cos(t * .8 + i), 1.35, i * 11 + 4); }).join("") + [[450, 160], [560, 220], [390, 300]].map(function (p, i) { return SM.dust(p[0] + 5 * Math.cos(t + i), p[1], 1.2, i * 6 + 2); }).join("")) + chip(478, 440, "سموم: دخان وغاز", Q.RED, KK(20, 0, .5), 22) + SM.clock(478, 590, 56, 12, 0) + chip(478, 720, "لسه موجود", Q.INK, KK(20, 1, 1.3), 22) + '<path d="M322 90 V740" stroke="#2a2016" stroke-width="2" stroke-dasharray="7 7"/>'; });
// ── 21 · the mask: it catches the particles, the gas goes through ──
sc(21, still(320, 500, 1.3), function (u, t) { return masked(320, 900, 2.8, Math.min(5.5, .25 + u * 1.05)).svg + xmark(492, 286, 2, KK(21, 2, 0, .3)); });
sc([21, 3], flies([444, 220, 1.6], [[21, 4, -.15, 1.2, W]]), function (u, t) { var p = PERSON.front({ x: 190, y: 756, s: 2.35, outfit: MAN, breath: .4, face: { eyes: 1, brows: "worried", mouth: "neutral", mask: "n95", look: [.6, .2] }, head: { turn: .3 }, arms: [{ rel: [-10, 128], hand: "relaxed" }, { rel: [10, 128], hand: "relaxed" }] }), h = p.joints.head, g = KK(21, 4, .1, .9), end = [h[0] + 50, h[1] + 28];
  return p.svg + SM.lens(456, 210, 160, SM.R(290, 40, 340, 340, "#5c6a76", 0) + SM.fibres(456, 210, 165) + [[384, 156], [452, 186], [534, 170], [396, 268], [506, 276], [446, 322], [556, 244]].map(function (q, i) { var k = ease((u - i * .13) / .5); return SM.soot(q[0] + (1 - k) * 210, q[1] - (1 - k) * 60 + (k >= 1 ? Math.sin(t * 9 + i) * .8 : 0), 1.5, i * 5 + 2); }).join("") + op(KK(21, 4, -.2, .4), [0, 1, 2, 3].map(function (i) { var v = (t * .4 + i / 4) % 1; return SM.mol(i % 2 ? "NO2" : "CO", lerp(620, 290, v), 110 + i * 60 + 10 * Math.sin(t + i), .95, t * 40 + i * 70); }).join(""))) + '<path d="M' + f(h[0] + 34) + " " + f(h[1] + 24) + ' L330 306" stroke="#2a2016" stroke-width="2.4"/>' + chip(456, 404, "الحبيبات بتقف", Q.BR, KK(21, 3, .6)) +
    op(g, '<path d="M600 560 C500 520 400 470 ' + f(end[0] + 10) + " " + f(end[1] + 4) + '" stroke="#c3203a" stroke-width="6" fill="none" stroke-dasharray="14 9" stroke-dashoffset="' + f(-t * 60) + '"/><path d="M' + f(end[0] - 4) + " " + f(end[1] - 4) + ' l26 -4 l-9 23Z" fill="#c3203a" stroke="#2a2016" stroke-width="1.6"/>' + [0, 1, 2, 3, 4].map(function (i) { var v = (t * .33 + i / 5) % 1, w = 1 - v, x = w * w * w * 620 + 3 * w * w * v * 520 + 3 * w * v * v * 410 + v * v * v * (end[0] + 14), y = w * w * w * 566 + 3 * w * w * v * 524 + 3 * w * v * v * 474 + v * v * v * (end[1] + 8); return op(Math.min(1, v * 6, w * 5), SM.mol(["CO", "SO2", "NO2"][i % 3], x, y + 6 * Math.sin(t * 2 + i), lerp(1.05, .6, v), t * 50 + i * 60)); }).join("")) + chip(500, 700, "الغاز بيعدّي", Q.RED, KK(21, 4, .3)); });
// ── 22 · what to do: air the house at midday, put off the run, keep the inhaler close ──
function drape(x0, x1, xh, yh, d) { var o = "", n = 9; for (var i = 0; i < n; i++) { var a = lerp(x0, x1, i / n), b = lerp(x0, x1, (i + 1) / n), ha = lerp(x0, xh, i / n), hb = lerp(x0, xh, (i + 1) / n); o += '<path d="M' + f(a) + " 96 Q" + f(ha) + " " + f(yh * .7) + " " + f(ha) + " " + f(yh) + " Q" + f(ha - d * 6) + " " + f((yh + 640) / 2) + " " + f(lerp(x0, x1, i / n * .8)) + " 640 L" + f(lerp(x0, x1, (i + 1) / n * .8)) + " 640 Q" + f(hb - d * 6) + " " + f((yh + 640) / 2) + " " + f(hb) + " " + f(yh) + " Q" + f(hb) + " " + f(yh * .7) + " " + f(b) + ' 96Z" fill="' + (i % 2 ? "#e9d6b4" : "#cdb48a") + '" stroke="#2a2016" stroke-width="1.6"/>'; } return o; }
function mirror(s) { return '<g transform="translate(640 0) scale(-1 1)">' + s + "</g>"; }
function curtainMan(t) { return Object.assign({ x: 320, y: 660, s: 1.3, outfit: { base: "home" }, breath: .5, face: { eyes: 1, brows: "raised", mouth: "smile" } }, MOCAP.pose("openCurtain", t, ["fist", "fist"])); }
sc(22, flies([320, 393, 1.04], []), function (u, t) { var q = Math.min(3.5, .15 + Math.max(0, t - CS(22, 1) + .35)), m = PERSON.front(curtainMan(q)), J = PERSON.front(curtainMan(Math.min(q, 1.75))).joints, hl = J.wr[0], hr = J.wr[1], opn = sm(.5, 1.6, q);
  return SM.R(0, 0, 640, 786, "#c9805c", 0) + '<g transform="scale(1.6)">' + SM.R(0, 0, 400, 492, "url(#smBrick)", 0) + "</g>" + SM.R(84, 62, 472, 604, "#efe6d2", 3) + SM.R(108, 88, 424, 554, "#4a4238", 2.4) + '<clipPath id="wn"><rect x="108" y="88" width="424" height="554"/></clipPath><g clip-path="url(#wn)">' + SM.R(108, 88, 424, 554, "#8a7a5e", 0) + op(opn * .55, SM.R(108, 88, 424, 554, "#ffe9b4", 0)) + SM.R(150, 130, 120, 90, "#c9a24a", 2.4) + SM.R(160, 140, 100, 70, "#7fa6bd", 1.4) + drape(108, lerp(316, 190, opn), Math.max(152, hl[0] + 4), hl[1], -1) + mirror(drape(108, lerp(316, 190, opn), Math.max(152, 640 - hr[0] + 4), hr[1], -1)) + m.svg + "</g>" + SM.R(108, 88, 424, 554, "none", 3) + SM.R(64, 640, 512, 26, "#e4d8bd", 2.6) + SM.R(64, 640, 512, 26, "url(#smFace)", 0) +
    op(opn, [176, 464].map(function (x, i) { var v = (t * .5 + i * .33) % 1; return op(Math.min(1, v * 4, (1 - v) * 4), SM.air(x, 726 - v * 70, 100, 26, "#8fc0d6", { ph: i })); }).join("")) + G("translate(530 120) scale(" + f(pop(KK(22, 1, .1)) * 100) / 100 + ")", SM.clock(0, 0, 66, 12 + Math.floor(4 * sm(.4, 2, T_(22, 1))), ((4 * sm(.4, 2, T_(22, 1))) % 1) * 60, { bells: false, arc: [12, 4], col: "#4f8a7a" })) + chip(320, 728, "من 12 لـ 4 العصر", Q.TEAL, KK(22, 1, .5)); });
sc([22, 2], still(320, 420, 1.12), function (u, t) { var p = Object.assign({ x: 330, y: 0, s: 1.36, outfit: { base: "casual", colors: { shirt: "#d9702e", shirtD: "#a94f1a", pants: "#2f3a4a", pantsD: "#1f2733" } }, face: { eyes: .6, brows: "worried", mouth: "open" } }, MOCAP.pose("run", (.2 + u) % 3, ["fist", "fist"])); p.lean += 6; p.y = PERSON.sideHipY(p, 676) - 8 - 5 * Math.abs(Math.sin(u * 8.6)); var g = u * 190, bs = (u * 42) % 640;
  return SM.R(-10, -10, 660, 810, "url(#smNight)", 0) + G("translate(" + f(-bs) + " 0)", SM.strip(-10, 560, 670, { s: .8, seed: 37, nk: .3 }) + G("translate(650 0)", SM.strip(-10, 560, 670, { s: .8, seed: 37, nk: .3 }))) + SM.bank(121, 0, 640, 430, 110, 34, 60, 15, "N", .7) + SM.R(-10, 556, 660, 240, "#4d4a46", 2.4) + SM.R(-10, 640, 660, 64, "#8d8068", 2) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var x = ((i * 110 - g) % 880 + 880) % 880 - 60; return SM.L(x, 642, x - 24, 702, "#2a2016", 1.4); }).join("") + SM.E(330, 684, 120, 9, "#1a130c", 0, ' opacity=".4" filter="url(#khsoft)"') + PERSON.side(p).svg + SM.bank(123, 0, 640, 730, 40, 34, 58, 16, "N", .8) + SM.clock(122, 208, 62, 6, 0) + xmark(122, 212, 1.8, KK(22, 2, .5, .3)); });
sc([22, 3], flies([320, 420, 1.12], []), function (u, t) { var dy = -150 * (1 - ease((u - .25) / .8)), o = SM.R(-10, 470, 660, 330, "#3d5a7c", 2.6), i; for (i = 0; i < 150; i++) o += SM.L(i * 9 - 330, 796, i * 9 - 10, 472, i % 2 ? "#54749a" : "#2f4763", 1.3, ' opacity=".5"'); o += SM.R(-10, 470, 660, 34, "#35506f", 2.4) + '<path d="M0 478 H640 M0 497 H640" stroke="#d9a24a" stroke-width="2.4" stroke-dasharray="9 5"/>' + SM.R(-10, 470, 660, 330, "url(#smFace)", 0); var br = 1 + .006 * Math.sin(t * 2.2);
  return G("translate(320 470) scale(" + br.toFixed(4) + ") translate(-320 -470)", SM.R(-10, -10, 660, 490, "#5a7f9a", 0) + SM.R(-10, -10, 660, 490, "url(#smFace)", 0) + '<path d="M60 -10 Q40 200 90 470 M580 -10 Q606 210 548 470 M300 -10 Q320 240 290 470" stroke="#41627a" stroke-width="5" fill="none" opacity=".6"/>' + o + '<ellipse cx="320" cy="548" rx="166" ry="16" fill="#16202c"/>' + SM.inhaler(306, 480 + dy, 1.36, -4 + dy * .04) + '<path d="M150 548 Q320 578 490 548 V700 L320 772 L150 700Z" fill="#46678c" stroke="#2a2016" stroke-width="3"/><path d="M150 548 Q320 578 490 548 V700 L320 772 L150 700Z" fill="url(#smFace)"/><path d="M160 566 Q320 594 480 566 M160 578 Q320 606 480 578 M162 560 V694 L320 760 L478 694 V560" stroke="#d9a24a" stroke-width="2.6" fill="none" stroke-dasharray="9 5"/>' + [[158, 556], [482, 556]].map(function (r) { return SM.E(r[0], r[1], 8, 8, "#c98a4a", 2) + SM.E(r[0] - 2, r[1] - 2, 3, 3, "#fff", 0, ' opacity=".6"'); }).join("")) + lab(330, 350, 500, 200, "بخاخة الربو", Q.INK, KK(22, 3, 1, .5)); });
// ── 23–24 · the same lid over London, 1952 ──
function flare(w, t) { return SM.L(w[0] + 5, w[1] + 16, w[0] - 6, w[1] - 26, "#2a2016", 11) + SM.L(w[0] + 5, w[1] + 16, w[0] - 6, w[1] - 26, "#8a5a35", 7) + SM.billow(139, [[w[0] - 6, w[1] - 62], [w[0] - 16, w[1] - 96], [w[0] + 6, w[1] - 140], [w[0] + 30, w[1] - 190]], 6, 24, 12, "N", { sp: .24, op: .7 }) + Z.G("translate(" + f(w[0] - 7) + " " + f(w[1] - 24) + ") scale(" + (1 + .06 * Math.sin(t * 17)).toFixed(3) + " " + (1 + .1 * Math.sin(t * 13)).toFixed(3) + ")", '<path d="M-10 0 C-19 -16 -8 -24 -10 -38 C-2 -32 0 -44 5 -52 C5 -38 17 -30 11 0Z" fill="#f39a35" stroke="#2a2016" stroke-width="1.8"/><path d="M-6 0 C-11 -12 -3 -18 -3 -28 C4 -22 9 -14 6 0Z" fill="#ffe79a"/><path d="M-3 0 C-5 -7 0 -10 1 -15 C4 -9 5 -5 3 0Z" fill="#fff"/>'); }
sc(23, flies([250, 330, 1.22], [[23, 1, 0, 1.5, W], [23, 2, .2, 1.6, [414, 520, 1.4]]]), function (u, t) { var sw = 6 * Math.sin(t * 1.9), b = PERSON.front({ x: 548, y: 620, s: .92, outfit: "bobby", breath: .5, face: { eyes: .8, brows: "worried", mouth: "neutral" }, arms: [{ rel: [-112 + sw * .3, 34 + sw], hand: "fist", bend: 1 }, { rel: [8, 128], hand: "relaxed" }] }), w = b.joints.wr[0], x = lerp(-40, -6, ease(u / 5));
  return SM.R(-10, -10, 660, 810, "#8a7a52", 0) + SM.puffs(131, 14, 0, 640, 0, 700, 90, 170, "B", .7, .7) + SM.bigben(196, 640, .74, { hz: .34, hazeCol: "#a08d5e" }) + SM.bank(133, 0, 640, 60, 560, 50, 100, 26, "Y", .5) + SM.lamp(372, 610, .8) + SM.R(-10, 636, 660, 160, "#4e483c", 2.4) + SM.rtbus(x, 694 + .7 * Math.sin(t * 25), .9, { spin: x * 2.2 }) + SM.bank(135, 0, 640, 610, 90, 36, 66, 9, "Y", .34) + SM.E(w[0] - 4, w[1] - 46, 96 + 5 * Math.sin(t * 9), 96 + 5 * Math.sin(t * 9), "url(#smGlow)", 0) + b.svg + flare(w, t) + SM.bank(137, 0, 640, 730, 60, 40, 80, 16, "Y", .85); });
hud([23, 1], 24, function (u) { return '<g data-flat="1">' + chip(118, 74, "لندن 1952", Q.INK, u / .35, 28) + chip(118, 142, "5 أيام", Q.RED, KK(23, 2, .1, .35), 28) + "</g>"; });
sc(24, flies(W, [[24, 0, .5, 1.3, [320, 446, 1.16]], [24, 1, -.1, 1.3, [320, 372, 1.06]]]), function (u, t) { var c = (2.7 + u) % 4.2, q = MOCAP.pose("cough", Math.min(4.15, 2.6 + u * .8), ["open", "open"]); q.head.nod = lerp(.2, 1, sm(.2, .9, u)) * (1 - .5 * KK(24, 1, 0, .6)); var o = Object.assign({ x: 320, y: 500, s: 1.86, outfit: "londoner", breath: .5, face: { eyes: .8, brows: "worried", mouth: "o", look: [0, 1], tired: true } }, q), p = onMouth(o, 0, 1, -4, 43);
  return SM.R(-10, -10, 660, 810, "#8f7e55", 0) + SM.puffs(141, 14, 0, 640, 0, 760, 90, 180, "B", .7, .7) + '<g opacity=".6">' + SM.lamp(96, 640, 1.2) + "</g>" + SM.bank(143, 0, 640, 300, 300, 50, 100, 16, "Y", .55) + p.svg + SM.bank(145, 0, 640, 620, 200, 46, 84, 60, "Y", 1); });
hud([24, 1], 25, function (u) { var k = ease((u - .1) / .35); return op(k, '<g data-flat="1">' + SM.R(330, 40, 280, 120, "#2a2016", 0, ' rx="10" opacity=".92"') + N(count(4000, clamp((u - .2) / 1)) + "+", 470, 100, 54, "#ffd27a") + T("على الأقل… ماتوا", 470, 140, 20, "#fbf8f1", 700) + "</g>"); });

// ── the hook card, the bumper, the summary picture ──
SCENE.intro = function (svg, t, li) { window.__t = t; var c1 = CS(1), n = ease((t - c1 + .1) / .7), c2 = CS(2), m = ease((t - c2 + .12) / .3), L1 = LN[1], sh = L1.start + (L1.end - L1.start) * .72, z0 = ease((t - 1.1) / 1.8), z1 = ease((t - c1 - .5) / 1.8), z = lerp(1, 1.5, z0) , cx = lerp(320, 226, z0), cy = lerp(368, 330, z0);
  z = lerp(z, 1, z1); cx = lerp(cx, 320, z1); cy = lerp(cy, 368, z1); var s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (m < 1) s += G("translate(304 330) scale(" + (.95 * z).toFixed(4) + ") translate(" + f(-cx) + " " + f(-cy) + ")", (n < 1 ? SM.cairo({ time: "night" }) : "") + op(n, SM.cairo({ time: "noon", smog: 1.15 }))) + op(1 - n, warn(88, 96, .95 * pop(Math.min(1, t / .5)) * (1 + .05 * Math.sin(t * 7)))) + (t > sh ? G("translate(118 76)", chip(0, 0, "شبورة؟", Q.BLUE, (t - sh) / .3, 34) + xmark(128, -2, 1.7, (t - sh - .22) / .3)) : "");
  if (m > 0) { var q = Math.min(2.1, .5 + (t - c2 + .12) * 1.0), p = coughMan(330, 940, 3.5, q), h = p.joints.head; s += op(m, G("translate(-16 -96)", Z.G("translate(320 393) scale(1.5) translate(-330 -560)", '<g filter="url(#khSm2)">' + SM.cairo({ time: "noon", smog: 1.1, cars: false }) + "</g>") + SM.puffs(77, 10, 0, 640, 60, 760, 90, 170, "B", .8, .7) + p.svg + SM.billow(3, [[-90, 300], [40, 330], [150, 380], [h[0] - 16, h[1] + 34]], 86, 12, 18, "N", { sp: .16, fade: 5, spread: .45 }) + SM.billow(4, [[730, 280], [600, 320], [500, 380], [h[0] + 20, h[1] + 34]], 86, 12, 18, "N", { sp: .16, fade: 5, spread: .45 }) + SM.bank(9, 0, 640, 730, 50, 60, 96, 16, "N", .95) + molsAt([["CO", 90, 200, 20], ["NO2", 190, 140, 10], ["SO2", 520, 160, -14], ["CO", 590, 250, 60], ["NO2", 70, 540, 30], ["SO2", 580, 540, -20]], t))); }
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return SM.R(18, 40, 146, 146, "url(#smNoon)", 0) + G("translate(90 156) scale(.235)", SM.pot(0, 0, 1, SM.R(-260, -340, 520, 340, "url(#smNight)", 0) + SM.strip(-230, -26, 470, { s: .42, seed: 53, nk: .36 }) + SM.bank(97, -230, 230, -240, 130, 30, 58, 16, "N", .92) + SM.R(-260, -345, 520, 170, "url(#smLidW)", 0), { lift: .5 + .5 * Math.cos(Math.min(1, u / 1.2) * Math.PI) })); };
SCENE.outro = function (svg, u, t) { window.__t = t; return SM.R(0, 0, 600, 280, "#efe4cb", 0) + SM.R(0, 262, 600, 20, "#cbb891", 0) + G("translate(398 264) scale(.56) translate(-320 -720)", potCity(t)) + SM.billow(12, [[176, 246], [186, 226], [196, 190], [204, 140]], 7, 24, 14, "D", { sp: .1, op: .85 }) + SM.sedan(8, 266, .52, { taxi: 1 }) + callout("1", 398, 108, ease(u / .3)) + callout("2", 398, 164, ease(u / .3 - .5)) + callout("3", 330, 232, ease(u / .3 - 1)) + callout("4", 84, 196, ease(u / .3 - 1.5)); };
