window.CHUNKS = [[0.0, 0.6], [0.0, 0.4528, 0.7547], [0.0, 0.3404, 0.7021], [0.0, 0.4062], [0.0, 0.4483], [0.0, 0.1, 0.3, 0.55, 0.65, 0.77], [0.0, 0.3051, 0.6102, 0.7627], [0.0, 0.2188, 0.4688, 0.6562], [0.0, 0.2239, 0.5224, 0.7463], [0.0], [0.0, 0.2069, 0.4138, 0.6667, 0.8506], [0.0], [0.0, 0.2537, 0.5821, 0.7612], [0.0, 0.25, 0.4853, 0.6912], [0.0, 0.2424, 0.5152, 0.7727], [0.0], [0.0, 0.2121, 0.4697, 0.6515], [0.0, 0.1746, 0.4921, 0.7143], [0.0, 0.3137, 0.8039], [0.0, 0.2333, 0.4833, 0.7167], [0.0, 0.1964, 0.6071, 0.8036], [0.0, 0.1857, 0.4, 0.5857], [0.0, 0.1899, 0.481, 0.7975], [0.0, 0.2056, 0.4393, 0.6542, 0.7944], [0.0, 0.2083, 0.5625], [0.0, 0.3492, 0.6349], [0.0, 0.6304]];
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

// ── «أوعى تدخل البيت بجزمتك» — shots. Drawings in draw.js (JZ.*), people from the shared person kit (the man, the toddler).
// Camera: the «طب إزاي؟» move — still on one drawing while parts appear, then an eased ~1.8 s fly onto the part being talked
// about, and back out. Calm life only on what is talked about: germs drift, flagella wave, the toddler crawls, the man walks.
var W = [320, 393, 1], GERMC = "#55783a";
var FLOOR = 640;
function door(o) { return JZ.entrance(Object.assign({ door: 250, floorY: FLOOR }, o || {})); }
function chunkT(l, c) { var L = LN[l]; return L.start + (L.end - L.start) * window.CHUNKS[l][c]; }
function Q(txt, x, y, k, sz) { return G("", T(txt, x, y, sz || 130, ORANGE, 800), clamp(k)); }
function box(x, y, s, inner, k, cap) { return iconBox(x, y, s, inner + (cap ? T(cap, 0, s / 2 - 12, 17, INK, 800) : ""), k); }
function germBurst(x, y, k, t) { return JZ.specks(x - 60, y - 40, 120, 80, 22, 9, k, t); }
// the man walking in through the door: walk phase from time, x moves with the step length
function manIn(x0, u, speed, o) { var ph = u * 5.4 * (speed || 1); return JZ.walker(x0 + u * 62 * (speed || 1), FLOOR - 20, ph, 1, o).svg; }
// the grid of soles from the study: n soles, the ones in `hit` (indexes) lit
function soleGrid(n, cols, x0, y0, dx, dy, s, hit, k, kHit) {
  var g = ""; for (var i = 0; i < n; i++) { var c = i % cols, r = Math.floor(i / cols), on = hit && hit.indexOf(i) >= 0;
    g += G("", JZ.soleBottom(x0 + c * dx, y0 + r * dy, s, on ? { col: mixC(kHit || 0) } : {}) + (on && kHit ? JZ.bug(x0 + c * dx + 150 * s, y0 + r * dy + 90 * s, .6, -20, "rod", null, kHit) : ""), clamp(k * 3 - i * .08)); }
  return g;
}
function mixC(k) { return k > .5 ? ORANGE : "#d9a24a"; }

// 4 · «طب الجزمة دي شايلة إيه أصلاً؟» — the street shoe, big, a question mark
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + JZ.shoeSide(30, 300, 1.95, { dirt: .5 }) + Q("؟", 560, 200, at(u, .3, .4)); });
// 5 · everywhere you walked today: the sidewalk, the public toilet, the park, the street's water — each one feeds the sole
var V5 = [[150, 130], [490, 130], [150, 370], [490, 370]];
function vign(i, t) {
  if (i === 0) return JZ.tiles(-70, 70, 20, 30, {}).replace(new RegExp(JZ.TILE, "g"), JZ.PAVE) + JZ.dustCloud(0, -10, .6, t);
  if (i === 1) return JZ.wcSign(0, -30, .9) + JZ.puddle(0, 30, 50, t) + JZ.specks(-40, 10, 80, 30, 10, 4, 1, t);
  if (i === 2) return JZ.grass(-70, 70, 30, t) + JZ.specks(-50, 0, 100, 30, 8, 7, 1, t);
  return JZ.puddle(0, 20, 64, t) + JZ.specks(-50, 6, 100, 22, 9, 12, 1, t);
}
var CAP5 = ["الرصيف", "حمام عمومي", "الجنينة", "مية الشارع"];
shot(5, still(320, 393, 1), function (u, d, t) {
  var L = LN[5], s = paper() + JZ.shoeSide(110, 540, 1.4, { dirt: .3 + .7 * at(u, 0, d) });
  for (var i = 0; i < 4; i++) { var ti = chunkT(5, Math.min(i + 1, 4)) - L.start - .3, k = at(u, ti, .4);
    s += box(V5[i][0], V5[i][1], 190, vign(i, t), k, CAP5[i]) + arrow(V5[i][0] + (i % 2 ? -40 : 40), V5[i][1] + 100, 320 + (i % 2 ? 40 : -40), 610, ORANGE, 3, at(u, ti + .3, .5)); }
  return s;
});
// 6 · University of Arizona: the soles of 26 shoes, worn 3 months
shot(6, still(320, 393, 1), function (u, d, t) {
  return paper() + soleGrid(26, 5, 22, 165, 120, 104, .36, null, at(u, .2, 2.4)) + tag("جامعة أريزونا", 320, 110, at(u, 0, .3), 26, BLUE);
});
shot([6, 3], still(320, 393, 1), function (u, d, t) {
  return paper() + soleGrid(26, 5, 22, 165, 120, 104, .36, null, 1) + tag("جامعة أريزونا", 320, 110, 1, 26, BLUE) + JZ.calendar(540, 720, 1.1, "3 شهور");
});
// 7 · on the outside of each shoe, on average, about 420,000 bacteria — the sole big, a magnifier inset, the count
var SB = [20, 250, 2.0];
function bigSole(o) { return JZ.soleBottom(SB[0], SB[1], SB[2], o); }
shot(7, holdFly(W, [320, 360, 1.25], 1.0, 1.8), function (u, d, t) { return paper() + bigSole({ mud: .4, germs: at(u, .4, 1.4) }); });
shot([7, 3], still(320, 360, 1.25), function (u, d, t) {
  var bugs = ""; for (var i = 0; i < 9; i++) bugs += JZ.bug(-80 + (i % 3) * 80 + 10 * Math.sin(t + i), -60 + Math.floor(i / 3) * 60 + 6 * Math.cos(t * 1.2 + i), 1.15, -30 + i * 23, "rod", t + i);
  return paper() + bigSole({ mud: .4, germs: 1 }) + inset(470, 210, 120, '<rect x="-200" y="-200" width="400" height="400" fill="#f3efe2"/>' + bugs, at(u, 0, .4)) +
    label(300, 300, 470, 330, "", INK, at(u, 0, .4)) + numBox(count(420000, at(u, .2, 1.4)), 230, 560, at(u, .1, .3), 44, true);
});
// 8 · one shoe in four carried E. coli, the bacteria from the gut
var HIT8 = [1, 5, 9, 13, 17, 21, 24];
shot(8, still(320, 393, 1), function (u, d, t) {
  return paper() + soleGrid(26, 5, 22, 165, 120, 104, .36, HIT8, 1, at(u, .3, 1)) + tag("1 من كل 4", 320, 110, at(u, .2, .3), 26, ORANGE);
});
shot([8, 1], still(320, 393, 1), function (u, d, t) {
  var b = JZ.bug(0, 6, 4.2, -12, "rod", t);
  return paper() + dim(1, soleGrid(26, 5, 22, 165, 120, 104, .36, HIT8, 1, 1)) + inset(320, 400, 230, '<rect x="-300" y="-300" width="600" height="600" fill="#f3efe2"/>' + b, at(u, 0, .4)) +
    label(380, 420, 520, 680, "إي كولاي", ORANGE, at(u, .4, .5), 30);
});
shot([8, 3], still(320, 393, 1), function (u, d, t) {
  var b = JZ.bug(0, 6, 4.2, -12, "rod", t);
  return paper() + dim(1, soleGrid(26, 5, 22, 165, 120, 104, .36, HIT8, 1, 1)) + inset(320, 400, 230, '<rect x="-300" y="-300" width="600" height="600" fill="#f3efe2"/>' + b, 1) +
    label(380, 420, 520, 680, "إي كولاي", ORANGE, 1, 30) + tag("من الأمعاء", 200, 700, at(u, .1, .3), 24, OLIVE);
});
// 9 · why does it stay stuck? — the sole with mud, a question
shot(9, still(320, 360, 1.25), function (u, d, t) { return paper() + bigSole({ mud: 1, germs: .8 }) + Q("؟", 540, 170, at(u, .2, .4), 110); });
// 10 · look at the sole: grooves and pockets, holding mud and moisture; bacteria live in there — the cut through the tread
shot(10, still(320, 360, 1.25), function (u, d, t) { return paper() + bigSole({ mud: 1, germs: .8, hl: at(u, .3, .6) }) + draw("M40 380 L620 380", at(u, .8, .8), ORANGE, 3, ' stroke-dasharray="10 8"'); });
var TC = [320, 400, 1];
shot([10, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + JZ.treadCut(40, 420, 560, { mud: at(u, .2, .6), water: 0, germs: 0 }) + label(152, 452, 110, 600, "حزوز", OLIVE, at(u, .3, .5), 28);
});
shot([10, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + JZ.treadCut(40, 420, 560, { mud: 1, water: at(u, .2, .4), germs: 0 }) + label(152, 452, 110, 600, "حزوز", OLIVE, 1, 28) +
    label(264, 420, 200, 200, "طين", "#7a5a3c", at(u, .2, .5), 28) + label(382, 390, 500, 200, "رطوبة", BLUE, at(u, .6, .5), 28);
});
shot([10, 3], holdFly(W, [320, 420, 1.7], .2, 1.8), function (u, d, t) {
  return paper() + JZ.treadCut(40, 420, 560, { mud: 1, water: 1, germs: 1 }) + label(258, 402, 210, 300, "بكتيريا", GERMC, at(u, 1.6, .5), 22);
});
// 11 · how does it get into the house? — the man walks in through the door
shot(11, still(320, 393, 1), function (u, d, t) { return paper() + door() + manIn(20, u, 1) + Q("؟", 540, 220, at(u, .3, .4), 110); });
// 12 · every step prints what's on the sole onto the tiles, like a stamp
shot(12, still(320, 393, 1), function (u, d, t) {
  var pr = [[360, at(u, .3, .3)], [470, at(u, 1.3, .3)], [580, at(u, 2.3, .3)]];
  return paper() + door({ prints: pr }) + manIn(150, u, 1);
});
shot([12, 1], still(320, 393, 1), function (u, d, t) {
  var cyc = (u * .8) % 1, press = cyc < .5 ? ease(cyc * 2) : 1 - ease((cyc - .5) * 2);
  return paper() + JZ.treadCut(60, 380, 520, { mud: 1, germs: 1, film: 1, floor: true, press: press, print: at(u, .5, .4) });
});
shot([12, 3], still(320, 393, 1), function (u, d, t) {
  var cyc = (u * .8) % 1, press = cyc < .5 ? ease(cyc * 2) : 1 - ease((cyc - .5) * 2);
  var stamp = solid([[-30, -50], [30, -50], [30, -10], [-30, -10]], "#a9784d", 2) + solid([[-12, -80], [12, -80], [12, -50], [-12, -50]], "#7c5434", 2) + solid([[-40, -10], [40, -10], [40, 4], [-40, 4]], "#4a443e", 2) + '<rect x="-36" y="16" width="72" height="14" fill="' + ORANGE + '" opacity=".7"/>';
  return paper() + JZ.treadCut(60, 380, 520, { mud: 1, germs: 1, film: 1, floor: true, press: press, print: 1 }) + box(520, 150, 170, stamp, at(u, 0, .3), "ختم");
});
// 13 · the same test: 90 to 99% of the bacteria move to clean tiles
function tileSq(x, y, k, t) { var s = JZ.solidL([[x - 120, y - 120], [x + 120, y - 120], [x + 120, y + 120], [x - 120, y + 120]], JZ.TILE, 2.4) + '<path d="M' + (x - 110) + ' ' + y + ' H' + (x + 110) + ' M' + x + ' ' + (y - 110) + ' V' + (y + 110) + '" stroke="#bfb39b" stroke-width="2"/>'; return s + (k > 0 ? G("", G("translate(" + x + " " + (y + 10) + ") scale(2.4) translate(" + (-x) + " " + (-y - 10) + ")", JZ.footPrint(x, y + 10, k, 3, t)).replace(/translate/g, "translate"), k) + G("", JZ.specks(x - 90, y - 60, 180, 140, 60, 21, 1, t), k) : ""); }
shot(13, still(320, 393, 1), function (u, d, t) { return paper() + tileSq(170, 330, 0, t) + tileSq(470, 330, at(u, .6, 1.2), t) + T("قبل", 170, 480, 26, INK, 800) + T("بعد خطوة", 470, 480, 26, INK, 800) + arrow(300, 330, 340, 330, ORANGE, 4, at(u, .2, .4)); });
shot([13, 1], still(320, 393, 1), function (u, d, t) { return paper() + tileSq(170, 330, 0, t) + tileSq(470, 330, 1, t) + T("قبل", 170, 480, 26, INK, 800) + T("بعد خطوة", 470, 480, 26, INK, 800) + arrow(300, 330, 340, 330, ORANGE, 4, 1) + bigNum("90–99%", "من البكتيريا بتتنقل", 320, 620, at(u, 0, .5), ORANGE, 70); });
// 14 · not just bacteria: street dust, pesticides, asphalt residue — each lands beside the shoe
shot(14, still(320, 393, 1), function (u, d, t) {
  var L = LN[14], s = paper() + JZ.shoeSide(90, 470, 1.55, { dirt: .8, germs: .6 });
  s += G("", JZ.dustCloud(150, 250, 1.4, t), at(u, chunkT(14, 1) - L.start - .2, .4)) + G("", JZ.sprayBottle(330, 250, 1), at(u, chunkT(14, 2) - L.start - .2, .4)) + G("", JZ.asphalt(510, 270, 1.3), at(u, chunkT(14, 3) - L.start - .2, .4));
  s += label(150, 280, 110, 150, "تراب", INK, at(u, chunkT(14, 1) - L.start, .5), 24) + label(560, 280, 560, 150, "أسفلت", INK, at(u, chunkT(14, 3) - L.start, .5), 24);
  return s;
});
// 15 · who gets hurt the most? — the toddler on the floor inside, prints all round
var PR = [[340, 1], [440, 1], [540, 1]];
shot(15, still(320, 393, 1), function (u, d, t) { return paper() + door({ prints: PR }) + JZ.toddler(480 + 8 * Math.sin(t), FLOOR - 20, { crawl: .6 }).svg + Q("؟", 120, 260, at(u, .3, .4), 110); });
// 16 · the toddler crawls on the floor, plays on it, then puts the hand in the mouth
var KZ = [470, 560, 1.7];
shot(16, holdFly(W, KZ, .3, 1.8), function (u, d, t) { return paper() + door({ prints: PR }) + JZ.toddler(400 + 14 * u, FLOOR - 20, {}).svg; });
shot([16, 2], still(KZ[0], KZ[1], KZ[2]), function (u, d, t) { return paper() + door({ prints: PR }) + JZ.toddler(430, FLOOR - 20, { crawl: .3 }).svg + JZ.specks(470, 560, 90, 50, 20, 3, 1, t); });
shot([16, 3], still(KZ[0], KZ[1], KZ[2]), function (u, d, t) { return paper() + door({ prints: PR }) + JZ.toddler(460, FLOOR - 20, { sit: 1 }).svg + JZ.specks(470, 560, 60, 40, 14, 3, 1, t); });
// 17 · you too: sitting on the floor, walking barefoot, eating something that fell
var DAD = { base: "home", colors: { socks: "#e0a98a" } };
shot(17, still(320, 393, 1), function (u, d, t) {
  var q = { x: 360, y: FLOOR - 44, s: .82, dir: -1, outfit: DAD, legs: [{ hip: -80, knee: 0, ankle: 0 }, { hip: -76, knee: 30, ankle: 0 }], arms: [{ sh: 20, el: -30, hand: "flat" }, { sh: -40, el: -60, hand: "relaxed" }], breath: .5 + .5 * Math.sin(t * 1.7), face: { eyes: Math.sin(t * 2.1) > .96 ? .05 : 1 } };
  return paper() + door({ prints: PR }) + PERSON.side(q).svg;
});
shot([17, 2], still(320, 393, 1), function (u, d, t) { return paper() + door({ prints: PR }) + JZ.walker(200 + u * 50, FLOOR - 20, u * 5, 1, { outfit: DAD }).svg; });
shot([17, 3], holdFly(W, [460, 590, 2.2], .1, 1.6), function (u, d, t) { return paper() + door({ prints: PR }) + JZ.bread(470, 616, 1.4) + JZ.specks(420, 580, 100, 40, 18, 8, 1, t); });
// 18 · many think wiping the shoe on the doormat is enough. No.
shot(18, still(300, 520, 1.7), function (u, d, t) {
  var wx = 40 * Math.sin(t * 5);
  return paper() + door() + JZ.shoeSide(150 + wx, 547, .34, { dirt: 1, germs: .6, dir: -1 }) + tag("كفاية؟", 200, 440, at(u, 1.2, .3), 22, INK);
});
shot([18, 2], still(300, 520, 1.7), function (u, d, t) { return paper() + door() + JZ.shoeSide(150, 547, .34, { dirt: 1, germs: .6, dir: -1 }) + tag("كفاية؟", 200, 440, 1, 22, INK) + cross(200, 440, .9, at(u, .1, .4)); });
// 19 · the doormat takes the big dirt, but the bacteria stay in the grooves
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + JZ.treadCut(40, 420, 560, { mud: 1, water: 1, germs: 1, left: at(u, .3, 1) }); });
shot([19, 2], holdFly(W, [320, 420, 1.7], .1, 1.6), function (u, d, t) { return paper() + JZ.treadCut(40, 420, 560, { mud: 1, water: 1, germs: 1, left: 1 }) + label(330, 410, 470, 230, "فاضلة", ORANGE, at(u, 1.2, .5), 30); });
// 20 · the fix: shoes off at the door, the house its own slippers
shot(20, still(320, 393, 1), function (u, d, t) {
  return paper() + door() + JZ.shoeRack(140, FLOOR - 40, .9) + JZ.shoeSide(70, FLOOR - 150, .25, { dirt: .5 }) + JZ.shoeSide(140, FLOOR - 150, .25, { dirt: .5 }) + JZ.shoeSide(70, FLOOR - 98, .25, {}) +
    G("", JZ.walker(360 + 30 * u, FLOOR - 20, u * 4, .8, { outfit: DAD }).svg, at(u, .2, .5)) + check(160, 420, 1, at(u, 1.6, .5), OLIVE);
});
shot([20, 2], holdFly(W, [440, 590, 2.0], .1, 1.6), function (u, d, t) { return paper() + door() + JZ.slipper(400, 598, .9, BLUE) + JZ.slipper(520, 598, .9, BLUE) + tag("شبشب البيت", 460, 470, at(u, 1.2, .3), 22, BLUE); });
// 21 · street shoes: wash them now and then with soap and water — washing takes off most of it
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + JZ.basin(320, 520, 1.6, t) + JZ.shoeSide(160, 300 + 10 * Math.sin(t * 2), .9, { dirt: 1 - at(u, .5, d + 2), germs: 1 - at(u, .5, d + 2) }); });
shot([21, 3], still(320, 393, 1), function (u, d, t) { return paper() + JZ.basin(320, 520, 1.6, t) + JZ.shoeSide(160, 300 + 10 * Math.sin(t * 2), .9, { dirt: .1, germs: .08 }) + check(540, 200, 1.1, at(u, .2, .5), OLIVE); });
// 22 · bottom line: street → sole, sole → floor, the fix at the door (numbered)
function recap(u, t, n) {
  var s = paper();
  s += G("", JZ.shoeSide(30, 90, 1.0, { dirt: 1, germs: .5 }) + callout("1", 40, 80, 1, 20), clamp(n));
  s += G("", JZ.treadCut(250, 460, 340, { mud: 1, germs: 1, film: 1, floor: true, press: 1, print: 1 }) + callout("2", 230, 300, 1, 20), clamp(n - 1));
  s += G("", JZ.shoeRack(160, 740, .8) + JZ.shoeSide(80, 640, .22, {}) + JZ.shoeSide(150, 640, .22, {}) + JZ.slipper(420, 730, .8, BLUE) + callout("3", 40, 620, 1, 20) + check(570, 650, 1, 1, OLIVE), clamp(n - 2));
  return s;
}
shot([22, 1], still(320, 393, 1), function (u, d, t) { return recap(u, t, at(u, 0, .5)); });
shot([22, 2], still(320, 393, 1), function (u, d, t) { return recap(u, t, 1 + at(u, 0, .5)); });
shot([22, 3], still(320, 393, 1), function (u, d, t) { return recap(u, t, 2 + at(u, 0, .5)); });
// 23 · in Houston, C. diff (severe diarrhoea) on nearly half the soles tested
var HIT23 = [0, 2, 4, 7, 9];
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + soleGrid(10, 2, 120, 140, 230, 110, .7, null, at(u, 0, 1.2)) + tag("هيوستن", 320, 90, at(u, .1, .3), 26, BLUE); });
shot([23, 1], still(320, 393, 1), function (u, d, t) {
  var b = JZ.bug(-10, 0, 4.4, -14, "spore", t);
  return paper() + dim(1, soleGrid(10, 2, 120, 140, 230, 110, .7, null, 1)) + inset(320, 400, 230, '<rect x="-300" y="-300" width="600" height="600" fill="#f3efe2"/>' + b, at(u, 0, .4)) + label(400, 390, 540, 680, "سي ديفيسيل", ORANGE, at(u, .4, .5), 28) + label(370, 400, 160, 690, "جرثومة", "#8a7a3a", at(u, 1.2, .5), 24);
});
shot([23, 3], still(320, 393, 1), function (u, d, t) { return paper() + soleGrid(10, 2, 120, 140, 230, 110, .7, HIT23, 1, at(u, .2, 1)) + tag("حوالي 45%", 320, 90, at(u, .6, .3), 26, ORANGE); });
// 24 · its spores survive alcohol, and live on floors for months
shot(24, still(320, 393, 1), function (u, d, t) {
  var sp = ""; for (var i = 0; i < 5; i++) sp += JZ.bug(380 + (i % 3) * 70, 260 + Math.floor(i / 3) * 70 + 6 * Math.sin(t + i), 1.6, -20 + i * 30, "spore", t + i);
  return paper() + JZ.sanitizer(180, 360, 1.6) + sp + G("", '<path d="M270 300 Q320 280 350 290" stroke="#9cc6dc" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>', at(u, .1, .4)) + check(480, 330, 1.2, 0) + cross(470, 300, 1.4, at(u, .9, .5));
});
shot([24, 2], still(320, 393, 1), function (u, d, t) {
  var sp = ""; for (var i = 0; i < 5; i++) sp += JZ.bug(380 + (i % 3) * 70, 260 + Math.floor(i / 3) * 70 + 6 * Math.sin(t + i), 1.6, -20 + i * 30, "spore", t + i);
  return paper() + JZ.sanitizer(180, 360, 1.6) + sp + cross(470, 300, 1.4, 1) + JZ.calendar(460, 620, 1.5, "شهور");
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // the art box is 608 × 660: the panel's door scene scaled to fit, toddler inside
  var u = t - LN[li].start, g = "";
  var pr = li >= 2 ? [[340, ease((t - LN[2].start) / .5)], [440, ease((t - LN[2].start - .5) / .5)], [540, ease((t - LN[2].start - 1) / .5)]] : [];
  g += door({ prints: pr });
  if (li >= 1) g += G("", JZ.toddler(470 + 6 * Math.sin(t), FLOOR - 20, { crawl: .5 }).svg, ease((t - LN[1].start) / .4));
  var mx = li === 0 ? 40 + Math.min(u, 2.2) * 40 : 140;
  g += JZ.walker(mx, FLOOR - 20, li === 0 ? Math.min(u, 2.2) * 3.4 : 7.5, li === 0 ? 1 : .2, { face: { brows: "neutral", eyes: 1 } }).svg;
  if (li === 0) g += cross(130, 220, 1.3, ease((u - .8) / .5));
  if (li >= 1) g += JZ.specks(mx + 40, FLOOR - 40, 80, 30, 14, 5, 1, t);
  return '<g transform="translate(-16 -110) scale(1)">' + paper() + g + '</g>';
};
SCENE.bumper = function (u, t) { return JZ.shoeSide(14, 80, .5, { dirt: .6, germs: .5 + .5 * Math.sin(t * 2) }); };
SCENE.outro = function (svg, u, t) {
  return G("", JZ.shoeSide(10, 60, .55, { dirt: 1, germs: 1 }) + callout("1", 40, 60, ease(u / .3)), 1) +
    G("", JZ.treadCut(220, 150, 180, { mud: 1, germs: 1, floor: true, press: 1, print: 1 }).replace(/x="/g, 'x="') + callout("2", 230, 70, ease(u / .3 - .5)), 1) +
    G("", JZ.shoeRack(510, 250, .5) + JZ.slipper(510, 180, .5, BLUE) + callout("3", 450, 70, ease(u / .3 - 1)), 1);
};
