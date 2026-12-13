window.CHUNKS = [[0.0, 0.5455], [0.0, 0.6579], [0.0, 0.254, 0.5079], [0.0, 0.4194], [0.0], [0.0, 0.1739, 0.7174], [0.0, 0.2857, 0.5556], [0.0, 0.3514, 0.6216, 0.8243], [0.0, 0.1967, 0.459, 0.8033], [0.0, 0.1884, 0.5362, 0.7246], [0.0, 0.5079], [0.0, 0.4412], [0.0, 0.3261, 0.7391], [0.0, 0.4231, 0.6923], [0.0, 0.5778], [0.0, 0.32, 0.6], [0.0, 0.4483, 0.6724], [0.0, 0.2045, 0.4545, 0.5568, 0.7386], [0.0, 0.2027, 0.3514, 0.5676, 0.7703], [0.0, 0.3438, 0.5312, 0.7188], [0.0, 0.3065, 0.5806, 0.8065], [0.0, 0.2048, 0.3976, 0.5422, 0.5904, 0.7711], [0.0, 0.1829, 0.2683, 0.5, 0.6585], [0.0, 0.2439, 0.4756, 0.7073, 0.8293], [0.0, 0.34, 0.72], [0.0, 0.5172], [0.0, 0.6304]];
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

// ── «حقنة منع الحمل بتعمل إيه في جسمك؟» — shots. Drawings in draw.js (CS.*, traced from real photos, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» move — dead still, then an eased ~1.8 s fly onto the part being
// talked about. The life is in the drawings: the tube's fimbriae sway, the signal flows, crystals melt, the people breathe.
var Z = CS, CO = Z.C, PK = PERSON;
var PURPLE = "#7a5a9a", RED = "#b8434d";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chipK(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', Z.chip(x, y, txt, col, sz)); }
function crossK(x, y, r, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', Z.cross(x, y, r)); }
function checkK(x, y, r, k, col) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', Z.check(x, y, r, col)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function zz(x, y, k) { return G("", '<text x="' + f(x) + '" y="' + f(y + 4 * Math.sin(window.__t * 2)) + '" style="font:800 30px \'Noto Serif\';fill:#4a6f8a">z<tspan dy="-12" font-size="22">z</tspan><tspan dy="-10" font-size="16">z</tspan></text>', clamp(k == null ? 1 : k)); }

// the brain → ovary picture (pituitary at about (282, 241), right ovary at about (469, 602))
var BR = [320, 393, 1], PIT = [300, 270, 1.6], OV = [440, 560, 1.6];
function brainOv(o) { o = o || {};
  return Z.place(320, 210, .62, Z.brain({ hl: o.hl, signal: o.signal || 0, stop: o.stop })) +
    G("", Z.arrow([[282, 250], [300, 340], [470, 470]], o.stop ? "#b9b2a3" : BLUE, 4, "10 8"), o.arrow == null ? 1 : o.arrow) +
    Z.uterusAt(300, 600, .95, { egg: o.egg || 0, ovaryRing: o.ring, sleep: o.sleep }); }
// a vein with hormone molecules floating in it
function veinH(n, n2) { return Z.place(320, 430, 1.15, Z.vessel({ n: n, n2: n2 || 0 })); }
// the muscle under the skin, with the depot of crystals
var MB = [300, 420, 1.15];
function muscle(o) { return Z.place(MB[0], MB[1], MB[2], Z.muscleBlock(o)); }
// months strip: 12 boxes, w 42, from x 46
function strip(y, marks, n) { return Z.place(46, y, 1, Z.months({ n: 12, w: 42, marks: (marks || []).slice(0, n == null ? 12 : n) })); }
var IRREG = ["spot", "drop", "spot", "spot", "none", "spot", "none", "none", "spot", "none", "none", "none"], MONTHLY = Array(12).fill("drop");
// the mother feeding her baby (person kit)
function mother(o) { o = o || {}; var w = PK.front({ x: 320, y: 560, s: 1.3, outfit: "woman", legs: "stand", head: { tilt: 10 + 2 * Math.sin(window.__t * 1.1), turn: -.2, nod: .25 }, face: { eyes: .45, look: [-.4, .8], mouth: "smile", brows: "neutral" },
    arms: [{ to: [335, 468], bend: -1, hand: "fist" }, { to: [345, 470], bend: 1, hand: "relaxed" }] });
  return w.svg + Z.place(318, 478, .95, Z.baby({ suck: true })) + PK.hand([300, 506], -.3, "relaxed", 1, 1.3) + PK.hand([372, 466], -2.6, "relaxed", -1, 1.3); }
// fertility-return chart
function fertChart(kM, kQ) { var s = '<g data-flat="1"><path d="M60 560 H600" stroke="#2a2016" stroke-width="2"/>' +
    [0, 2, 4, 6, 8, 10, 12].map(function (m) { var x = 60 + m * 45; return '<path d="M' + x + ' 552 V568" stroke="#2a2016" stroke-width="2"/><text x="' + x + '" y="596" text-anchor="middle" style="font:700 20px \'Noto Sans\';fill:#2a2016">' + m + '</text>'; }).join("") +
    '<text x="330" y="630" text-anchor="middle" style="font:800 20px \'Noto Sans Arabic\';fill:#6d6a64">شهور بعد آخر حقنة</text>';
  if (kM > 0) s += '<rect x="60" y="250" width="' + f(70 * kM) + '" height="60" rx="8" fill="#8a63a8" stroke="#2a2016" stroke-width="2"/>';
  if (kQ > 0) s += '<rect x="60" y="400" width="' + f(450 * kQ) + '" height="60" rx="8" fill="#bd552f" stroke="#2a2016" stroke-width="2"/>';
  return s + '</g>'; }
// the self-injection at home
function selfShot(sq, inset) {
  return '<path d="M-20 300 Q320 210 660 290 L660 800 L-20 800 Z" fill="#eec1a3" stroke="#2a2016" stroke-width="2.4"/><path d="M-20 300 Q320 210 660 290 L660 800 L-20 800 Z" fill="url(#csv)"/>' +
    '<ellipse cx="200" cy="470" rx="13" ry="20" fill="#c98a72" stroke="#2a2016" stroke-width="2"/><path d="M193 460 q8 12 0 22" stroke="#a86a52" stroke-width="2" fill="none"/>' +
    Z.solid([[300, 420], [360, 376], [430, 370], [480, 400], [470, 440], [380, 446]], "#f1c7ab", 2.2) + Z.line([[330, 430], [400, 404], [460, 420]], "#d39c7e", 2) +
    Z.place(392, 382, 1.25, Z.bubbleInjector({ squeeze: sq }), 45) + G('translate(' + f(-3 * sq) + ' ' + f(4 * sq) + ')', PK.handTap([300, 292], .8, 1.0, { sleeve: "#e9d6c3", colors: { skin: "#e0a98a" } })) +
    (inset > 0 ? G('translate(150 650) scale(' + f(pop(inset)) + ') translate(-150 -650)', '<circle cx="150" cy="650" r="118" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="ins18"><circle cx="150" cy="650" r="115"/></clipPath><g clip-path="url(#ins18)">' + Z.place(150, 700, .62, Z.muscleBlock({ needle: "sc" })) + '</g>') + Z.line([[262, 610], [370, 440]], "#2a2016", 1.6) : ""); }
function pulse(t, a, s) { return (a || .25) * (.5 + .5 * Math.sin(t * (s || 3))); }


// ── helpers for the new scenes ──
// the side cut through the pelvis (traced, see draw.js pelvisSide); key points on the panel:
var PV = [320, 393, 1], CERV = [372, 410, 1.8], LINV = [300, 350, 1.7], OVV = [262, 275, 1.9];
function pel(o) { return Z.place(-5, -20, .92, Z.pelvisSide(o)); }
function pt(x, y) { return [x * .92 - 5, y * .92 - 20]; }
// the shot in the upper arm: gloved fingertip on the plunger (liquid: milky = 3-month, oil = monthly)
// the shot in her bare arm, the injection point at panel (ix, iy): the needle slides in and vanishes under the skin (ins),
// then the gloved thumb presses the plunger (pk)
function armAt(ix, iy, s, liq, ins, pk, ss, hs) { var X = ix - Z.ARM_IP[0] * s, Y = iy - Z.ARM_IP[1] * s, a = -6 * Math.PI / 180, d = (-18 + 40 * ins) * ss / .7, tx = ix + Math.cos(a) * d, ty = iy + Math.sin(a) * d;
  return Z.place(X, Y, s, Z.armShot({ depot: .5 * pk, ins: ins })) + Z.outsideArm(X, Y, s, Z.syringeAt(tx, ty, ss, -6, { liquid: liq, fill: .55, push: .35 * pk }) +
    PK.handTap([tx - 222 * ss / .7 + 14 * pk, ty + 30 * ss / .7], -.1, 1.15 * hs, { sleeve: "#9fc6dc", colors: { skin: "#d9e6ee", skinD: "#9fb8c6" } })); }
function armScene(liq, push) { var p = push || 0; return armAt(386, 333, 1.15, liq, clamp(p / .35), clamp((p - .35) / .65), .7, 1); }
// what the lens shows: skin, fat and muscle turned so the skin faces the needle, the needle in the muscle letting the liquid out
function inMuscle(cx, cy, s, liq, inj, pk) { return Z.place(cx, cy, s, Z.muscleBlock({ needle: true, inject: inj, push: pk, liquid: liq, depot: inj * .9 }), -90); }
// a magnifier on a point, showing what is inside
function lens(cx, cy, r, inner, k, from) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "ln" + Math.round(cx) + Math.round(cy) + Math.round(r);
  return (from ? G("", Z.line([from, [cx - r * .7, cy + r * .7]], INK, 1.8), k) : "") + G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')',
    '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r + 5) + '" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r + 3) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>'); }
function molecules(cx, cy, r, n, col, n2, t) { var s = '<rect x="' + f(cx - r) + '" y="' + f(cy - r) + '" width="' + f(2 * r) + '" height="' + f(2 * r) + '" fill="#f3e4b0"/>';
  for (var i = 0; i < n + (n2 || 0); i++) { var a = i * 2.39 + t * .25, rr = r * (.2 + .7 * ((i * .37) % 1)); s += Z.steroid(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, .9, i < n ? col : CO.ESTR, i * 40 + t * 20); } return s; }
// the wall calendar
function cal(x, y, s, o) { return Z.place(x, y, s, Z.calendar(o)); }
var DROPS = { 3: "drop", 4: "drop", 5: "drop", 6: "drop" };
function marksIrr(seed) { var m = {}; [2, 9, 10, 17, 23, 28].forEach(function (d, i) { if ((d + seed) % 3) m[(d + seed * 5) % 30 + 1] = i % 2 ? "spot" : "drop"; }); return m; }
// a group of women (person kit), two of them lit up
function women(kHalf, t) { var s = "", xs = [110, 250, 390, 530], outs = ["womanCasual", "woman", "womanCasual", "woman"];
  for (var i = 0; i < 4; i++) { if (i % 2 === 0 && kHalf > 0) s += '<ellipse cx="' + xs[i] + '" cy="430" rx="80" ry="200" fill="' + ORANGE + '" opacity="' + f(.22 * kHalf) + '" filter="url(#csglow)"/>';
    s += PK.front({ x: xs[i], y: 520, s: .95, outfit: outs[i], legs: "stand", head: { tilt: 3 * Math.sin(t * 1.1 + i) }, face: { mouth: "smile", look: [i < 2 ? .3 : -.3, 0] }, arms: [{ rel: [-10, 150], hand: "relaxed" }, { rel: [10, 150], hand: "relaxed" }] }).svg; }
  return s; }

// 4 · «طب الحمل بيحصل إزاي أصلاً؟» — the pelvis cut from the side: where it all happens
shot(4, still(PV[0], PV[1], PV[2]), function (u, d, t) { var o = pt(282, 298), c = pt(340, 400);
  return pp() + pel({ lining: 1, hl: "ovary" }) + label(o[0], o[1], 120, 120, "المبيض", OLIVE, at(u, .2, .4), 22) + label(c[0], c[1], 150, 690, "الرحم", ORANGE, at(u, .5, .4), 22); });
// 5 · every month the brain signals the ovary, and an egg comes out
shot(5, still(BR[0], BR[1], BR[2]), function (u, d, t) { return pp() + brainOv({ arrow: 0 }) + label(282, 241, 470, 110, "كل شهر", ORANGE, at(u, 0, .4), 22); }, { tr: "out" });
shot([5, 1], camPath(BR, [[.0, 1.4, PIT], [1.5, 1.4, BR]]), function (u, d, t) { return pp() + brainOv({ hl: true, signal: at(u, .2, .8), arrow: at(u, 1.3, .6) }) + label(282, 241, 290, 330, "الغدة النخامية", BLUE, at(u, .4, .4), 18) + label(390, 400, 520, 330, "إشارة", BLUE, at(u, 1.6, .4), 21); });
shot([5, 2], fly(BR, OV, 1.4), function (u, d, t) { return pp() + brainOv({ signal: 1, egg: .02 + .5 * at(u, .3, 1.6), ring: true }) + label(475, 590, 540, 720, "بويضة", ORANGE, at(u, .5, .4), 21); });
// 6 · the shot has a hormone like progesterone, the one that rises in pregnancy
shot(6, still(320, 393, 1), function (u, d, t) { return pp() + armScene(CO.MILKY, at(u, .2, 1.2)) + label(384, 330, 300, 120, "هرمون", ORANGE, at(u, .4, .4), 24); }, { tr: "in" });
shot([6, 1], still(320, 393, 1), function (u, d, t) { return pp() + armScene(CO.MILKY, 1) + lens(220, 170, 115, molecules(220, 170, 115, 7, CO.HORM, 0, t), at(u, 0, .5), [384, 330]) + label(250, 62, 360, 46, "شبه البروجسترون", ORANGE, at(u, .4, .4), 22); });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.round(3 + 9 * at(u, .1, 1.3));
  return pp() + veinH(n) + label(240, 470, 160, 640, "الدم", RED, at(u, .2, .4), 22) + label(400, 420, 470, 180, "بيعلى في الحمل", ORANGE, at(u, .3, .4), 22) + G("", '<path d="M520 300 V180 M500 205 L520 180 L540 205" stroke="' + ORANGE + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', at(u, .6, .3)); }, { tr: "out" });
// 7 · the brain sees it high in the blood, acts as if pregnant, stops the signal… no egg
shot(7, still(320, 330, 1.15), function (u, d, t) { var s = ""; for (var i = 0; i < 6; i++) { var a = i * 1.05 + t * .3; s += Z.steroid(320 + Math.cos(a) * 190, 250 + Math.sin(a) * 130, 1.1, CO.HORM); }
  return pp() + Z.place(320, 240, .85, Z.brain({ hl: true })) + G("", s, at(u, 0, .6)) + label(320 + 190 * Math.cos(t * .3), 250 + 130 * Math.sin(t * .3), 470, 600, "عالي في الدم", ORANGE, at(u, .3, .4), 22); });
shot([7, 1], still(320, 330, 1.15), function (u, d, t) { var s = ""; for (var i = 0; i < 6; i++) { var a = i * 1.05 + t * .3; s += Z.steroid(320 + Math.cos(a) * 190, 250 + Math.sin(a) * 130, 1.1, CO.HORM); }
  return pp() + Z.place(320, 240, .85, Z.brain({ hl: true })) + s + label(300, 200, 260, 600, "فاكر إن فيه حمل", PURPLE, at(u, 0, .4), 22); });
shot([7, 2], fly([320, 330, 1.15], BR, 1.2), function (u, d, t) { return pp() + brainOv({ signal: 1, stop: true, sleep: true }) + crossK(330, 360, 26, at(u, .6, .4)) + label(282, 241, 120, 140, "الإشارة وقفت", MUTE, at(u, .9, .4), 21); }, { tr: "out" });
shot([7, 3], fly(BR, OV, 1.2), function (u, d, t) { return pp() + brainOv({ signal: 1, stop: true, sleep: true }) + Z.cross(330, 360, 26) + zz(510, 540, at(u, .2, .4)) + crossK(470, 600, 18, at(u, .5, .4)) + label(470, 598, 540, 720, "مافيش بويضة", ORANGE, at(u, .7, .4), 21); });
// 8 · like an AC: once the room hits the temperature you set, it switches itself off
var ACV = [320, 280, 1.25];
function ac(on, temp) { return '<rect x="-300" y="-300" width="1240" height="820" fill="#efe7d6"/>' + Z.place(320, 200, 1.1, Z.acUnit({ on: on, temp: temp })); }
shot(8, still(ACV[0], ACV[1], ACV[2]), function (u, d, t) { return pp() + ac(1, "30°") + label(320, 250, 200, 420, "التكييف", BLUE, at(u, .1, .4), 22); }, { tr: "in" });
shot([8, 1], still(ACV[0], ACV[1], ACV[2]), function (u, d, t) { var tc = Math.round(30 - 4 * at(u, 0, 1.2)); return pp() + ac(1, tc + "°") + label(320, 280, 200, 420, "الأوضة بتبرد", BLUE, at(u, 0, .4), 22); });
shot([8, 2], fly(ACV, [500, 210, 1.9], 1.4), function (u, d, t) { var tc = Math.round(26 - 2 * at(u, 0, 1.0)); return pp() + ac(1, tc + "°") + label(517, 206, 540, 110, "٢٤°", ORANGE, at(u, 1.0, .4), 22); });
shot([8, 3], fly([500, 210, 1.9], W, 1.6), function (u, d, t) { return pp() + ac(0, "24°") + label(517, 206, 470, 380, "فصل لوحده", BLUE, at(u, .1, .4), 22) + Z.place(210, 600, .6, Z.brain({ signal: 1, stop: true })) + label(250, 600, 470, 640, "والمخ نفس الحكاية", ORANGE, at(u, .8, .4), 20); });
// 9 · thick cervical mucus blocks the way, and the lining gets thin (the side cut)
shot(9, still(PV[0], PV[1], PV[2]), function (u, d, t) { var v = pt(350, 690); return pp() + pel({ lining: 1, sperm: true, sleep: true }) + label(v[0], v[1] - 30, 140, 700, "الحيوانات المنوية", MUTE, at(u, .2, .4), 21); }, { tr: "out" });
shot([9, 1], fly(PV, CERV, 1.5), function (u, d, t) { var c = pt(410, 450); return pp() + pel({ lining: 1, sperm: true, sleep: true, mucus: at(u, .4, 1.2), hl: "cervix" }) + label(c[0], c[1], 390, 520, "إفرازات تقيلة", BLUE, at(u, 1.2, .4), 16); });
shot([9, 2], still(CERV[0], CERV[1], CERV[2]), function (u, d, t) { var c = pt(410, 450), x = pt(404, 500); return pp() + pel({ lining: 1, sperm: true, sleep: true, mucus: 1 }) + label(c[0], c[1], 390, 520, "إفرازات تقيلة", BLUE, 1, 16) + crossK(x[0], x[1], 14, at(u, .2, .4)); });
shot([9, 3], fly(CERV, LINV, 1.3), function (u, d, t) { var l = pt(330, 386); return pp() + pel({ lining: 1 - .75 * at(u, .3, 1.2), sleep: true, mucus: 1 }) + label(l[0], l[1], 200, 230, "بطانة رفيعة", ORANGE, at(u, 1.2, .4), 18); });
// 10 · the hook: blur, a phone in a hand, a finger taps the link in the bio (shared kit)
function hookScene() { return pel({ lining: .25, mucus: 1, sleep: true }); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(), u, { phase: "in" }); });
// 11 · back to the two shots: «so what's the difference?»
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(), u, { phase: "out" }); });
function twoShots(k) { return Z.vialAt(180, 330, 1.25, { liquid: CO.MILKY, settled: .25, text: "١٥٠ مجم", band: ORANGE }) + Z.syringeAt(500, 560, 1.0, 90, { liquid: CO.OIL, fill: .9, hub: "#9fc6dc" }) +
  label(180, 450, 120, 640, "الـ3 شهور", ORANGE, k, 24) + label(500, 380, 520, 120, "الشهر", PURPLE, k, 24); }
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + twoShots(at(u, 0, .4)) + q(340, 700, at(u, .3, .3), 110); }, { tr: "in" });
// 12 · the 3-month shot: progesterone only, in a big dose (drawn up from the vial)
shot(12, fly(W, [200, 360, 1.5], 1.4), function (u, d, t) { return pp() + twoShots(1); });
shot([12, 1], still(200, 360, 1.5), function (u, d, t) { return pp() + twoShots(1) + lens(250, 230, 70, molecules(250, 230, 70, 6, CO.HORM, 0, t), at(u, 0, .5), [180, 330]) + label(250, 300, 200, 470, "بروجسترون بس", ORANGE, at(u, .4, .4), 18); });
shot([12, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, d * .9);
  return pp() + Z.vialAt(320, 470, 1.2, { liquid: CO.MILKY, settled: .25 * (1 - k), text: "١٥٠ مجم", band: ORANGE, cap: false }) + Z.syringeAt(320, 300, 1.05, 90, { liquid: CO.MILKY, fill: .1 + .85 * k }) + label(380, 200, 520, 140, "جرعة كبيرة", ORANGE, at(u, .4, .4), 24); }, { tr: "out" });
// 13 · it sits in the muscle as tiny crystals that dissolve slowly
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + muscle({ needle: true, depot: at(u, .2, 1.2) }) + label(60, 255, 120, 110, "الجلد", "#a8655a", at(u, .1, .4), 21) + label(130, 520, 110, 690, "العضلة", "#8a3c32", at(u, .4, .4), 21); }, { tr: "in" });
shot([13, 1], fly(W, [310, 440, 1.7], 1.2), function (u, d, t) { return pp() + muscle({ needle: true, depot: 1 }) + label(310, 440, 520, 640, "بلورات الدوا", BLUE, at(u, .6, .4), 21); });
shot([13, 2], fly([310, 440, 1.7], W, 1.4), function (u, d, t) { return pp() + muscle({ depot: 1 - .2 * at(u, 0, d), release: .2 + .5 * at(u, 0, d) }) + label(300, 520, 470, 690, "شعيرة دموية", RED, at(u, .6, .4), 21) + label(300, 470, 520, 230, "بتدوب شوية بشوية", ORANGE, at(u, 1.0, .4), 21); });
// 14 · like an ice cube in a glass, it doesn't melt all at once
shot(14, still(320, 400, 1), function (u, d, t) { return pp() + Z.place(320, 400, 1.6, Z.glassIce({ melt: .05 + .1 * at(u, 0, d) })); }, { tr: "out" });
shot([14, 1], fly([320, 400, 1], [320, 330, 1.6], 1.4), function (u, d, t) { return pp() + Z.place(320, 400, 1.6, Z.glassIce({ melt: .15 + .1 * at(u, 0, d) })) + chipK("بالراحة", 320, 520, BLUE, at(u, .8, .3), 22); });
// 15 · the monthly shot: two hormones, progesterone and estrogen
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + armScene(CO.OIL, at(u, .2, 1.2)) + label(384, 330, 300, 120, "حقنة الشهر", PURPLE, at(u, .3, .4), 24); }, { tr: "in" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + armScene(CO.OIL, 1) + lens(220, 170, 115, molecules(220, 170, 115, 4, CO.HORM, Math.round(4 * at(u, .3, .6)), t), at(u, 0, .5), [384, 330]) + label(250, 62, 360, 46, "هرمونين", ORANGE, at(u, .4, .4), 22); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + veinH(6, 6) + label(200, 420, 150, 200, "بروجسترون", ORANGE, at(u, 0, .4), 21) + label(420, 450, 500, 640, "إستروجين", PURPLE, at(u, .3, .4), 21); }, { tr: "out" });
// 16 · estrogen keeps the cycle regular: the lining builds and sheds, a period every month about on time
shot(16, still(LINV[0], LINV[1], 1.3), function (u, d, t) { var l = pt(330, 386); return pp() + pel({ lining: .6 + .4 * at(u, 0, d), bleed: at(u, d * .6, .4) }) + label(l[0], l[1], 240, 190, "الدورة", RED, at(u, .4, .4), 22); }, { tr: "in" });
shot([16, 1], still(320, 330, 1.25), function (u, d, t) { var n = Math.min(3, Math.floor(u / (d / 3))), fl = (u % (d / 3)) / (d / 3);
  return pp() + cal(320, 220, 1.3, { title: "شهر " + (n + 1), marks: DROPS, head: PURPLE, flip: n < 2 && fl > .75 ? (fl - .75) * 4 : 0, underTitle: "شهر " + (n + 2), underMarks: DROPS }); }, { tr: "out" });
shot([16, 2], still(320, 330, 1.25), function (u, d, t) { return pp() + cal(320, 220, 1.3, { title: "شهر 3", marks: DROPS, head: PURPLE }) + checkK(450, 160, 26, at(u, .1, .4)) + label(220, 340, 160, 120, "في ميعادها", OLIVE, at(u, .3, .4), 22); });
// 17 · the 3-month shot: irregular at first, then after a year about half stop bleeding
shot(17, still(LINV[0], LINV[1], 1.3), function (u, d, t) { var l = pt(330, 386); return pp() + pel({ lining: .45, bleed: .4 * at(u, .3, .5), sleep: true }) + label(l[0], l[1], 240, 190, "الـ3 شهور", ORANGE, at(u, .2, .4), 22); }, { tr: "in" });
shot([17, 1], still(320, 330, 1.25), function (u, d, t) { var n = Math.min(2, Math.floor(u / (d / 2))), fl = (u % (d / 2)) / (d / 2);
  return pp() + cal(320, 220, 1.3, { title: "شهر " + (n + 1), marks: marksIrr(n), head: ORANGE, flip: n < 1 && fl > .7 ? (fl - .7) / .3 : 0, underTitle: "شهر " + (n + 2), underMarks: marksIrr(n + 1) }) + label(170, 300, 140, 110, "بتتلخبط", ORANGE, at(u, .2, .4), 22); }, { tr: "out" });
shot([17, 2], still(320, 330, 1.25), function (u, d, t) { var fl = clamp(u / d * 1.2); return pp() + cal(320, 220, 1.3, { title: "شهر 12", head: ORANGE, flip: fl < 1 ? fl : 0, underTitle: "بعد سنة" }); });
shot([17, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + women(at(u, .2, .6), t) + label(110, 330, 250, 130, "حوالي النص", RED, at(u, .5, .4), 24) + Z.line([[250, 140], [390, 330]], INK, 1.6); }, { tr: "in" });
shot([17, 4], still(LINV[0], LINV[1], 1.3), function (u, d, t) { var l = pt(330, 386); return pp() + pel({ lining: .25, sleep: true }) + label(l[0], l[1], 240, 190, "الدورة وقفت", RED, at(u, .3, .4), 22); }, { tr: "out" });
// 18 · which one? breastfeeding → the 3-month shot; estrogen can reduce milk
var MOM = [330, 470, 1.55];
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + twoShots(1) + q(340, 700, at(u, .1, .3), 110); }, { tr: "out" });
shot([18, 1], still(MOM[0], MOM[1], MOM[2]), function (u, d, t) { return pp() + mother(); }, { tr: "in" });
shot([18, 2], still(MOM[0], MOM[1], MOM[2]), function (u, d, t) { return pp() + mother() + label(300, 470, 250, 380, "الـ3 شهور", ORANGE, at(u, 0, .4), 18) + checkK(210, 405, 12, at(u, .3, .4)); });
shot([18, 3], fly(MOM, [400, 360, 1.3], 1.2), function (u, d, t) { return pp() + mother() + Z.steroid(520, 260, 1.5 * pop(at(u, .3, .5)), CO.ESTR) + label(520, 290, 520, 380, "الإستروجين", PURPLE, at(u, .6, .4), 20); });
shot([18, 4], still(400, 360, 1.3), function (u, d, t) { var s = ""; for (var i = 0; i < 3; i++) { var p = ((t * .5 + i / 3) % 1); s += G("", Z.drop(360 - p * 10, 470 + p * 40, 5, "#fbf8f1"), (1 - p) * (1 - at(u, .2, .8))); }
  return pp() + mother() + s + Z.steroid(520, 260, 1.5, CO.ESTR) + crossK(520, 262, 30, at(u, .1, .4)) + label(345, 480, 520, 420, "اللبن يقل", BLUE, at(u, .5, .4), 20); });
// 19 · planning a pregnancy soon → the monthly shot; fertility comes back fast
shot(19, fly(PV, OVV, 1.4), function (u, d, t) { var o = pt(282, 298); return pp() + pel({ lining: 1, egg: .1 + .6 * at(u, .4, d), hl: "ovary" }) + label(o[0], o[1], 215, 190, "حمل قريب", OLIVE, at(u, .3, .4), 16); }, { tr: "out" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + armScene(CO.OIL, 1) + label(384, 330, 300, 120, "الشهر أحسن", PURPLE, at(u, 0, .4), 24) + checkK(240, 200, 22, at(u, .3, .4)); }, { tr: "in" });
shot([19, 2], still(320, 330, 1.25), function (u, d, t) { return pp() + cal(320, 220, 1.3, { title: "آخر حقنة", marks: { 8: "shot" }, head: PURPLE }) + label(240, 270, 170, 120, "آخر حقنة", PURPLE, at(u, .2, .4), 20); }, { tr: "out" });
shot([19, 3], still(320, 330, 1.25), function (u, d, t) { var fl = clamp(u / .8); return pp() + cal(320, 220, 1.3, { title: "الشهر اللي بعده", marks: { 14: "egg" }, head: OLIVE, flip: fl < 1 ? fl : 0, underTitle: "الشهر اللي بعده" }) + label(320, 300, 470, 120, "الخصوبة رجعت", OLIVE, at(u, 1.0, .4), 20); });
// 20 · after the 3-month shot, pregnancy can be delayed about 10 months from the last shot
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + armScene(CO.MILKY, 1) + label(384, 330, 300, 120, "الـ3 شهور", ORANGE, at(u, 0, .4), 24); }, { tr: "in" });
shot([20, 1], still(320, 330, 1.25), function (u, d, t) { var m = Math.min(9, Math.floor(u / d * 10)), fl = (u / d * 10) % 1;
  return pp() + cal(320, 220, 1.3, { title: "شهر " + (m + 1), head: ORANGE, marks: m === 0 ? { 8: "shot" } : {}, flip: m < 9 ? fl : 0, underTitle: "شهر " + (m + 2) }); }, { tr: "out" });
shot([20, 2], still(320, 330, 1.25), function (u, d, t) { return pp() + cal(320, 220, 1.3, { title: "شهر 10", head: ORANGE, marks: { 16: "egg" } }) + label(320, 300, 470, 120, "حوالي 10 شهور", ORANGE, at(u, .1, .4), 22); });
shot([20, 3], still(320, 330, 1.25), function (u, d, t) { var fl = clamp(1 - u / .8); return pp() + cal(320, 220, 1.3, { title: "شهر 1", head: ORANGE, marks: { 8: "shot" }, flip: fl > 0 ? fl : 0, underTitle: "شهر 1", underMarks: { 8: "shot" } }) + label(240, 270, 170, 120, "من آخر حقنة", ORANGE, at(u, .8, .4), 20); });
// 21 · the myth: blood building up inside when periods stop. No: the lining is thin, nothing builds up
function thinker() { return PK.front({ x: 170, y: 600, s: 1.15, outfit: "womanCasual", legs: "stand", head: { tilt: -6 + 2 * Math.sin(window.__t), turn: .25 }, face: { mouth: "frown", look: [.5, -.5], brows: "worried" },
    arms: [{ rel: [-10, 150], hand: "relaxed" }, { to: [215, 380], bend: 1, hand: "point" }] }).svg; }
function bubble(inner, k) { k = pop(k); if (k <= 0) return ""; return G('translate(420 300) scale(' + f(k) + ') translate(-420 -300)', '<circle cx="270" cy="470" r="10" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/><circle cx="300" cy="430" r="15" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/><ellipse cx="420" cy="300" rx="200" ry="170" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.6"/>' + inner); }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + thinker() + bubble(Z.uterusAt(420, 300, .75, { lining: .25 }), at(u, .2, .4)); }, { tr: "out" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + thinker() + bubble(Z.uterusAt(420, 300, .75, { lining: .25 }), 1) + label(420, 330, 470, 520, "الدورة وقفت", RED, at(u, 0, .4), 18); });
shot([21, 2], fly(W, [420, 300, 1.6], 1.2), function (u, d, t) { return pp() + thinker() + bubble(Z.uterusAt(420, 300, .75, { lining: .25, pool: at(u, .2, .4) > .5 }), 1) + G("", '<circle cx="420" cy="290" r="' + f(30 + 6 * Math.sin(t * 4)) + '" fill="' + RED + '" opacity=".2"/>', at(u, .3, .4)); });
shot([21, 3], still(420, 300, 1.6), function (u, d, t) { return pp() + thinker() + bubble(Z.uterusAt(420, 300, .75, { lining: .25, pool: true }), 1) + crossK(420, 295, 40, at(u, 0, .4)); });
shot([21, 4], still(LINV[0], LINV[1], 1.5), function (u, d, t) { var l = pt(330, 386); return pp() + pel({ lining: .25, sleep: true }) + label(l[0], l[1], 240, 190, "بطانة رفيعة", ORANGE, at(u, .1, .4), 20); }, { tr: "in" });
shot([21, 5], fly([LINV[0], LINV[1], 1.5], PV, 1.3), function (u, d, t) { var l = pt(330, 386); return pp() + pel({ lining: .25, sleep: true }) + label(l[0], l[1], 240, 190, "بطانة رفيعة", ORANGE, 1, 20) + checkK(l[0] + 40, l[1] - 30, 18, at(u, .4, .4), OLIVE); });
// 22 · bottom line, one picture per idea: the hormone → the brain stops the signal → no egg → estrogen and time
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + armScene(CO.MILKY, at(u, .1, .8)); }, { tr: "out" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + veinH(Math.round(4 + 8 * at(u, 0, d))) + label(240, 470, 160, 640, "هرمون", ORANGE, at(u, .1, .4), 24); }, { tr: "in" });
shot([22, 2], still(BR[0], BR[1], BR[2]), function (u, d, t) { return pp() + brainOv({ signal: 1, stop: true, sleep: true }) + crossK(330, 360, 26, at(u, .2, .4)); }, { tr: "out" });
shot([22, 3], fly(BR, OV, 1.0), function (u, d, t) { return pp() + brainOv({ signal: 1, stop: true, sleep: true }) + Z.cross(330, 360, 26) + crossK(470, 600, 18, at(u, .3, .4)); });
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + twoShots(1) + label(180, 260, 330, 160, "المدة", OLIVE, at(u, .3, .4), 22) + label(500, 470, 300, 600, "الإستروجين", PURPLE, at(u, .6, .4), 22); }, { tr: "in" });
// 23 · the oddest: a version of the 3-month shot women give themselves at home, under the skin of the belly
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + selfShot(0, 0) + label(392, 382, 300, 160, "نسخة تانية", ORANGE, at(u, .2, .4), 22); }, { tr: "in" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + selfShot(0, 0) + label(392, 382, 300, 160, "نسخة تانية", ORANGE, 1, 22) + label(420, 400, 330, 620, "من الـ3 شهور", ORANGE, at(u, 0, .4), 20); });
shot([23, 2], fly(W, [380, 360, 1.4], 1.3), function (u, d, t) { return pp() + selfShot(.35 * at(u, .3, .8), 0) + label(318, 312, 330, 170, "بتضغطي الفقاعة", ORANGE, at(u, .4, .4), 21); });
shot([23, 3], still(380, 360, 1.4), function (u, d, t) { return pp() + selfShot(.35, 0) + label(318, 312, 330, 170, "في البيت", OLIVE, at(u, 0, .4), 22); });
shot([23, 4], fly([380, 360, 1.4], W, 1.2), function (u, d, t) { return pp() + selfShot(.35, at(u, .2, .5)) + label(428, 420, 470, 560, "تحت الجلد", BLUE, at(u, .4, .4), 21) + label(145, 645, 330, 600, "في الدهون", "#a88a2e", at(u, .7, .4), 21); });
// 24 · decide with your doctor, based on your own case
function docScene(o) { o = o || {}; var b = Math.sin(window.__t * 1.3);
  var d = PK.front({ x: 190, y: 560, s: 1.2, outfit: { base: "doctor", hair: "long", fem: true, tie: false }, legs: "stand", head: { tilt: 2 * b }, face: { mouth: o.talk ? (Math.sin(window.__t * 9) > 0 ? "open" : "smile") : "smile", look: [.4, 0] }, arms: [{ rel: [-10, 150], hand: "relaxed" }, { to: [285, 545 - 6 * b], bend: 1, hand: "open", palm: true }] });
  var w = PK.front({ x: 470, y: 560, s: 1.2, outfit: "womanCasual", legs: "stand", head: { nod: o.nod ? .2 * Math.max(0, Math.sin(window.__t * 4)) : 0 }, face: { mouth: o.nod ? "smile" : "neutral", look: [-.4, 0], brows: "raised" }, arms: [{ rel: [-10, 150], hand: "relaxed" }, { rel: [10, 150], hand: "relaxed" }] });
  return d.svg + w.svg; }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + docScene({ talk: true }); }, { tr: "out" });
shot([24, 1], fly(W, [200, 330, 1.4], 1.3), function (u, d, t) { return pp() + docScene({ talk: true }) + chipK("دكتورك", 200, 140, OLIVE, at(u, .5, .3), 24); });
shot([24, 2], fly([200, 330, 1.4], W, 1.3), function (u, d, t) { return pp() + docScene({ nod: true }) + chipK("على حسب حالتك", 320, 120, OLIVE, at(u, .4, .3), 26); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) { return introArt(svg, t, li).replace(/id="cs/g, 'id="ci').replace(/url\(#cs/g, 'url(#ci'); };
function introArt(svg, t, li) {
  // line 0: the shot in the arm. line 1: the ovaries asleep for 3 months. line 2: the monthly shot and the period on time
  var s = Z.DEFS, l = LN[li], u = t - l.start;
  if (li === 0) { var ins = at(u, .1, .45), pk = at(u, .75, 1.1), lk = at(u, .55, .35);
    s += '<rect width="608" height="660" fill="#f4efe4"/>' + armAt(318, 310, .92, CO.MILKY, ins, pk, .56, .86) +
      lens(160, 150, 130, inMuscle(200, 150, .5, CO.MILKY, pk, pk), lk, [318, 310]) + label(232, 95, 300, 40, "العضلة", ORANGE, at(u, .9, .3), 22) + label(206, 152, 300, 128, "الدوا", PURPLE, at(u, 1.1, .3), 22); }
  else if (li === 1) s += Z.place(-8, -48, .9, Z.pelvisSide({ sleep: true, lining: .4 })) + zz(250, 190, 1) + crossK(248, 230, 14, at(u, .4, .3));
  else s += Z.syringeAt(420, 110, .8, 0, { liquid: CO.OIL, fill: .9, hub: "#9fc6dc" }) + Z.place(304, 230, 1.25, Z.calendar({ title: "كل شهر", head: PURPLE, marks: u > .6 ? DROPS : {} }));
  return s;
};
SCENE.bumper = function (u, t) { var k = .5 + .5 * Math.sin(t * 2.4); return Z.DEFS + Z.syringeAt(150, 100, .32, 0, { liquid: CO.OIL, fill: .9, push: .5 * k, hub: "#9fc6dc" }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.steroid(60, 150, 1.1, CO.HORM) + Z.place(200, 130, .28, Z.brain({ signal: 1, stop: true })) + Z.uterusAt(355, 150, .38, { sleep: true }) + Z.place(525, 150, .36, Z.muscleBlock({ depot: 1 })) +
    callout("1", 70, 60, ease(u / .3)) + callout("2", 180, 40, ease(u / .3 - .5)) + callout("3", 440, 70, ease(u / .3 - 1)) + callout("4", 560, 240, ease(u / .3 - 1.5));
};
