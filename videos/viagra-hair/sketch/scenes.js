window.CHUNKS = [[0.0, 0.4576, 0.8983], [0.0, 0.3617, 0.766], [0.0, 0.6667], [0.0, 0.4194], [0.0, 0.4375], [0.0, 0.3111, 0.6444], [0.0, 0.4355, 0.7258], [0.0, 0.4154, 0.6769], [0.0], [0.0, 0.2133, 0.5733, 0.76], [0.0, 0.619], [0.0, 0.5091, 0.7818], [0.0, 0.5], [0.0, 0.25, 0.7083], [0.0, 0.2308, 0.5192], [0.0, 0.6154], [0.0, 0.3966, 0.6724], [0.0, 0.3594, 0.6719], [0.0, 0.2222, 0.5833, 0.7778], [0.0, 0.35, 0.5833], [0.0, 0.2712, 0.5763, 0.9492], [0.0, 0.2576, 0.4697, 0.7727], [0.0, 0.3623, 0.7246], [0.0, 0.3059, 0.5765, 0.7529], [0.0, 0.2381, 0.6032], [0.0, 0.2405, 0.481, 0.6962], [0.0, 0.4054], [0.0, 0.6304]];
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

// ── «الحباية الزرقا بتطلّع شعر؟» — shots. Drawings in draw.js (VH.*, traced from real photos, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» move — still on a drawing, then an eased ~1.8 s fly onto the
// part being talked about. The life is inside the drawings: blood flows, the hair sways, the man breathes and blinks.
var Z = VH, ZC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var GREEN = "#4f8a7a", RED = "#a33a30";
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
// the man (shared person kit), thinning hair; breathing and a small head turn keep him alive
function manJ(o, t) { t = t || 0; o = Object.assign({ x: 320, y: 560, s: 2.15, outfit: { base: "casual", thin: .85 }, breath: .5 }, o);
  o.head = Object.assign({ tilt: 2 * Math.sin(t * .9), turn: .06 * Math.sin(t * .6) }, o.head || {}); return PERSON.front(o); }
function man(o, t) { return manJ(o, t).svg; }
function armHair(el, wr, n) { var g = ""; for (var i = 0; i < n; i++) { var k = .1 + .8 * ((i * .618) % 1), px = el[0] + (wr[0] - el[0]) * k + (((i * .37) % 1) - .5) * 22, py = el[1] + (wr[1] - el[1]) * k; g += Z.line([[px, py], [px + 4, py + 9]], "#2b1c14", 1.6, ' opacity=".85"'); } return g; }
function backHair(x, y, n) { var g = ""; for (var i = 0; i < n; i++) { var px = x + ((i * 47) % 150) - 75, py = y + ((i * 83) % 220) - 110; g += Z.line([[px, py], [px + 3, py + 8]], "#2b1c14", 1.5, ' opacity=".8"'); } return g; }
function pillHand(t, o) { return man(Object.assign({ face: { mouth: "smile", brows: "raised", look: [.5, -.2] }, arms: [{ rel: [-10, 150], hand: "relaxed" }, { to: [470, 470], bend: -1, hand: "point", rot: -80 }] }, o || {}), t) + Z.pill(528, 352 + 4 * Math.sin(t * 1.4), .62, -20, { glow: 1 }); }

// 4 · «طب الحباية دي اتعملت لإيه أصلاً؟» — the pill close, turning a little
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pill(320, 400, 3.0, -18 + 6 * Math.sin(t * .8), { glow: 1 }) + q(520, 250, at(u, .3, .3)); });
// 5 · the nineties: they tried it for chest pain — the heart
function heartS(t, w) { return Z.heart(73, 30, .72, { wide: w || 0 }); }
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + heartS(t, 0) + chip("التسعينات", 500, 720, INK, at(u, .1, .3)); }, { tr: "in" });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + heartS(t, 0) + chip("التسعينات", 500, 720, INK, 1) + chip("وجع القلب", 150, 720, ORANGE, at(u, 0, .3)); });
// 6 · widen the arteries that feed the heart: fly onto the coronary, it opens
shot(6, fly(W, [200, 470, 1.7], 1.8), function (u, d, t) { return pp() + heartS(t, 0) + label(136, 496, 250, 610, "شريان القلب", ORANGE, at(u, 1.4, .5), 15); });
shot([6, 1], still(200, 470, 1.7), function (u, d, t) { return pp() + heartS(t, at(u, .1, 1.4)) + label(136, 496, 250, 610, "شريان القلب", ORANGE, 1, 15) + chip("بيوسع", 300, 340, GREEN, at(u, .6, .3)); });
shot([6, 2], fly([200, 470, 1.7], W, 1.8), function (u, d, t) { return pp() + heartS(t, 1) + chip("الدم يعدّي أسهل", 320, 730, GREEN, at(u, .2, .3)); });
// 7 · the men in the trial noticed another effect… — a raised brow
shot(7, still(320, 330, 1.15), function (u, d, t) { return pp() + man({ face: { mouth: "flat", brows: "raised", look: [-.4, 0] }, arms: [{ rel: [-30, 150], hand: "relaxed" }, { rel: [30, 150], hand: "relaxed" }] }, t) + chip("تجربة", 130, 140, INK, at(u, .2, .3)); }, { tr: "out" });
shot([7, 1], still(320, 330, 1.15), function (u, d, t) { return pp() + man({ face: { mouth: "o", brows: "raised", look: [.3, .4] }, head: { tilt: -6 }, arms: [{ rel: [-30, 150], hand: "relaxed" }, { rel: [30, 150], hand: "relaxed" }] }, t) + chip("أثر تاني", 130, 140, ORANGE, at(u, .1, .3)) + q(520, 200, at(u, .4, .3), 110); });
shot([7, 2], still(320, 330, 1.15), function (u, d, t) { return pp() + man({ face: { mouth: "grin", brows: "raised", look: [.7, -.2] }, head: { tilt: 5 }, arms: [{ rel: [-30, 150], hand: "relaxed" }, { rel: [30, 150], hand: "relaxed" }] }, t) + chip("أثر تاني", 130, 140, ORANGE, 1); });
// 8 · «طب إيه علاقة ده بالشعر؟» — the thinning head, close
shot(8, still(320, 300, 1.5), function (u, d, t) { return pp() + man({ face: { mouth: "flat", brows: "worried", look: [0, -.6] }, arms: [{ rel: [-30, 150], hand: "relaxed" }, { rel: [30, 150], hand: "relaxed" }] }, t) + label(300, 186, 430, 190, "الشعر", ORANGE, at(u, .1, .4), 22) + q(170, 250, at(u, .4, .3), 90); }, { tr: "out" });
// 9 · every hair comes from a follicle under the skin, wrapped in a net of fine vessels
var FOL = [{ x: .2 }, { x: .52 }, { x: .84 }];
function block(o) { return Z.scalpBlock(60, 200, 470, FOL, Object.assign({ vessels: 1, flow: true }, o || {})).svg; }
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + block({ vessels: 0 }) + label(300, 210, 470, 110, "فروة الراس", OLIVE, at(u, .3, .5), 22); }, { tr: "in" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + block({ vessels: 0 }) + label(232, 520, 140, 700, "البُصيلة", ORANGE, at(u, .1, .5), 24); });
shot([9, 2], fly(W, [300, 470, 1.45], 1.8), function (u, d, t) { return pp() + block({ vessels: at(u, .2, 1.4) }) + label(232, 520, 140, 700, "البُصيلة", ORANGE, 1, 24); });
shot([9, 3], still(300, 470, 1.45), function (u, d, t) { return pp() + block() + label(232, 520, 140, 700, "البُصيلة", ORANGE, 1, 24) + label(330, 470, 470, 330, "أوعية دموية", RED, at(u, .1, .5), 22); });
// 10 · the vessels bring the follicle oxygen and food: one follicle close, blood flowing into the papilla
function fol10() { return Z.place(330, 70, 1.45, Z.follicle({ vessels: 1.3, flow: true, depth: 400, out: 40 }), 0); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + fol10() + label(330, 610, 140, 720, "الحليمة", ORANGE, at(u, .3, .5), 22) + label(388, 560, 490, 470, "شعيرات دموية", RED, at(u, .7, .5), 22); }, { tr: "in" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + fol10() + label(330, 610, 140, 720, "الحليمة", ORANGE, 1, 22) + label(388, 560, 490, 470, "شعيرات دموية", RED, 1, 22) + chip("أكسجين", 150, 300, BLUE, at(u, .1, .3)) + chip("أكل", 150, 380, GREEN, at(u, .5, .3)); });
// 11 · like the hose that waters a plant: less water, the plant wilts
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.plantHose(250, 450, 1.1); }, { tr: "out" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.plantHose(250, 450, 1.1, { dry: at(u, .1, 1.2) * .5 }) + chip("المية قلّت", 320, 120, ORANGE, at(u, 0, .3)); });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.plantHose(250, 450, 1.1, { dry: .5 + .5 * at(u, 0, 1.2) }) + chip("المية قلّت", 320, 120, ORANGE, 1) + cross(560, 170, .8, at(u, .5, .5)); });
// 12 · the link-in-bio line: the hose blurs, a phone comes up, a finger taps the link
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + Z.plantHose(250, 450, 1.1, { dry: 1 }), u, { phase: "in" }); });
// 13 · back to the hair: the phone drops away. «who said blood matters that much?»
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + Z.plantHose(250, 450, 1.1, { dry: 1 }), u, { phase: "out" }); });
shot([13, 1], still(320, 300, 1.5), function (u, d, t) { return pp() + man({ face: { mouth: "flat", brows: "raised", look: [-.4, -.4] }, arms: [{ rel: [-30, 150], hand: "relaxed" }, { rel: [30, 150], hand: "relaxed" }] }, t) + chip("الدم؟", 170, 250, RED, at(u, .1, .3)); }, { tr: "in" });
shot([13, 2], still(320, 300, 1.5), function (u, d, t) { return pp() + man({ face: { mouth: "o", brows: "raised", look: [-.4, -.4] }, arms: [{ rel: [-30, 150], hand: "relaxed" }, { rel: [30, 150], hand: "relaxed" }] }, t) + chip("الدم؟", 170, 250, RED, 1) + q(480, 260, at(u, .1, .3), 100); });
// 14 · at Harvard they added vessels round the follicles of mice
function mouseS(t, o) { return Z.mouse(30, 230, .95, Object.assign({ shaved: true, regrow: .05 }, o || {})); }
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mouseS(t) + chip("هارفارد", 150, 110, RED, at(u, .1, .3)); }, { tr: "out" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mouseS(t) + chip("هارفارد", 150, 110, RED, 1) + chip("أوعية أكتر", 470, 110, GREEN, at(u, .1, .3)); });
shot([14, 2], fly(W, [330, 380, 1.35], 1.8), function (u, d, t) { return pp() + mouseS(t) + chip("هارفارد", 150, 110, RED, 1) + chip("أوعية أكتر", 470, 110, GREEN, 1) + label(300, 340, 170, 650, "فار", INK, at(u, 1.2, .5), 22); });
// 15 · the hair came back faster, and thicker
shot(15, still(330, 380, 1.35), function (u, d, t) { return pp() + mouseS(t, { regrow: .05 + .95 * at(u, .1, 1.8), thick: true }) + chip("أسرع", 200, 610, GREEN, at(u, .4, .3)); });
shot([15, 1], still(330, 380, 1.35), function (u, d, t) { return pp() + mouseS(t, { regrow: 1, thick: true }) + chip("أسرع", 200, 610, GREEN, 1) + chip("أتخن", 440, 610, GREEN, at(u, .1, .3)) + check(320, 240, .7, at(u, .3, .5), GREEN); });
// 16 · when they blocked those vessels, the follicles shrank and bald patches stayed
var BALD = [[250, 150, 26], [340, 120, 22], [360, 180, 18]];
shot(16, fly([330, 380, 1.35], W, 1.8), function (u, d, t) { return pp() + mouseS(t, { regrow: .7 }) + chip("أوعية مقفولة", 320, 110, ORANGE, at(u, .3, .3)); }, { tr: "out" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(330, 90, 1.3, Z.follicle({ vessels: .2, mini: at(u, .1, 1.4), depth: 400, out: 40 }), 0) + chip("صغرت", 160, 400, ORANGE, at(u, .4, .3)); }, { tr: "in" });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1); return pp() + mouseS(t, { regrow: .7, bald: BALD.map(function (b) { return [b[0], b[1], b[2] * k]; }) }) + chip("أوعية مقفولة", 320, 110, ORANGE, 1) + label(267, 372, 150, 680, "حتت صلعة", ORANGE, at(u, .6, .5), 22); }, { tr: "out" });
// 17 · the blue pill relaxes the vessel wall: it opens and more blood goes through
function art(k) { return Z.arteryCut(-40, 400, 1.5, { open: k }).svg; }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + art(0) + Z.pill(540, 150, .7, 10 + 4 * Math.sin(t)) + label(415, 290, 220, 150, "جدار الوعاء", ORANGE, at(u, .3, .5), 22); }, { tr: "in" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + art(at(u, .1, 2.2)) + Z.pill(540, 150, .7, 10 + 4 * Math.sin(t)) + label(415, 290, 220, 150, "جدار الوعاء", ORANGE, 1, 22) + chip("بيرتخي", 480, 700, GREEN, at(u, .2, .3)); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + art(1) + Z.pill(540, 150, .7, 10 + 4 * Math.sin(t)) + chip("دم أكتر", 320, 700, RED, at(u, .1, .3)); });
// 18 · minoxidil, today's best-known lotion for baldness, began as a blood-pressure pill
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(320, 400, 1.3, "مينوكسيديل") + chip("مش أول مرة", 320, 110, INK, at(u, .1, .3)); }, { tr: "out" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(320, 400, 1.3, "مينوكسيديل") + chip("لوشن للصلع", 320, 110, GREEN, at(u, .1, .3)); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(320, 400, 1.3, "مينوكسيديل") + label(320, 420, 470, 700, "المينوكسيديل", ORANGE, at(u, .1, .5), 24); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, .9); return pp() + G('translate(' + f(-130 * k) + ' 0)', Z.bottle(320, 400, 1.3 - .3 * k, "مينوكسيديل")) + G("", Z.tablet(470, 400, 1.4) + Z.bpDial(470, 620, .6, .7), at(u, .3, .5)) + chip("حباية للضغط", 470, 110, RED, at(u, .4, .3)); });
// 19 · the patients who took it grew hair on their faces, arms and backs
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + man({ y: 600, s: 2.0, outfit: { base: "casual", thin: 0 }, face: { mouth: "flat", brows: "neutral" }, arms: [{ rel: [-40, 140], hand: "relaxed" }, { rel: [40, 140], hand: "relaxed" }] }, t) + Z.tablet(520, 620, .9); }, { tr: "out" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var g = at(u, .1, 2.4), m = manJ({ y: 600, s: 2.0, outfit: { base: "casual", thin: 0 }, face: { mouth: "o", brows: "raised", stubble: g > .3 }, arms: [{ rel: [-40, 140], hand: "relaxed" }, { rel: [40, 140], hand: "relaxed" }] }, t);
  return pp() + m.svg + armHair(m.joints.el[0], m.joints.wr[0], Math.round(34 * g)) + armHair(m.joints.el[1], m.joints.wr[1], Math.round(34 * g)) + label(m.joints.el[1][0] + 6, m.joints.el[1][1] + 40, 520, 330, "شعر في الدراع", ORANGE, at(u, 1.6, .5), 22) + Z.tablet(520, 620, .9);
});
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var m = manJ({ y: 600, s: 2.0, outfit: { base: "casual", thin: 0 }, face: { mouth: "o", brows: "raised", stubble: true }, arms: [{ rel: [-40, 140], hand: "relaxed" }, { rel: [40, 140], hand: "relaxed" }] }, t);
  return pp() + m.svg + armHair(m.joints.el[0], m.joints.wr[0], 34) + armHair(m.joints.el[1], m.joints.wr[1], 34) + chip("وش · دراع · ضهر", 320, 110, ORANGE, at(u, .1, .3)) + Z.tablet(520, 620, .9);
});
// 20 · many think the blue pill is now an approved baldness treatment. No.
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pillHand(t) + chip("ناس كتير فاكرة", 320, 110, INK, at(u, .1, .3)); }, { tr: "out" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pillHand(t) + chip("علاج معتمد للصلع؟", 320, 110, BLUE, at(u, .1, .3)); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pillHand(t, { face: { mouth: "flat", brows: "worried", look: [.5, -.2] } }) + chip("علاج معتمد للصلع؟", 320, 110, BLUE, 1) + cross(320, 112, 1.3, at(u, 0, .5)) + T("لأ", 320, 260, 110, ORANGE, 800); });
// 21 · small studies, only dozens of people — and minoxidil beat it on hair thickness
function scope(n, mk) { return Z.trichoscope(320, 380, 190, n, { mark: mk }); }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scope(22, true) + chip("دراسات صغيرة", 320, 110, ORANGE, at(u, .1, .3)); }, { tr: "in" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scope(22, true) + chip("دراسات صغيرة", 320, 110, ORANGE, 1) + chip("عشرات بس", 320, 680, INK, at(u, .1, .3)); });
function vs(kk) { var a = Z.place(170, 380, 1, Z.pill(0, 0, .9, -15)), b = Z.bottle(470, 400, .95, "مينوكسيديل");
  var bar = function (x, h, col) { return '<rect x="' + f(x - 34) + '" y="' + f(700 - h) + '" width="68" height="' + f(h) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>'; };
  return a + b + bar(170, 70 * kk, BLUE) + bar(470, 130 * kk, GREEN) + '<path d="M90 700 H550" stroke="' + INK + '" stroke-width="2.4"/>'; }
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + vs(at(u, .2, 1.2)) + chip("تُخن الشعرة", 320, 110, INK, at(u, .1, .3)); }, { tr: "out" });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + vs(1) + chip("تُخن الشعرة", 320, 110, INK, 1) + check(470, 180, .8, at(u, .1, .5), GREEN); });
// 22 · don't crush a pill on your head, don't take it without a doctor — it drops the blood pressure
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .8); return pp() + Z.pill(320, 380, 1.6, 0, { crushed: k }) + cross(320, 380, 1.5, at(u, 1.0, .5)); }, { tr: "in" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pill(320, 380, 1.6, 0) + chip("من غير دكتور", 320, 140, RED, at(u, .1, .3)) + cross(320, 380, 1.3, at(u, .4, .5)); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bpDial(320, 400, 1.6, .75 - .55 * at(u, .1, 1.6)) + chip("الضغط بينزل", 320, 110, ORANGE, at(u, .3, .3)); }, { tr: "out" });
// 23 · what you can do today: massage the scalp every day, quit smoking — it narrows the vessels
function rub(t) { var r = 8 * Math.sin(t * 5); return man({ y: 620, s: 2.0, outfit: { base: "casual", thin: .6 }, face: { mouth: "smile", eyes: .3 }, arms: [{ to: [266 + r, 172], bend: -1, hand: "open", rot: 62 }, { to: [374 - r, 172], bend: 1, hand: "open", rot: 118 }] }, t); }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + man({ y: 620, s: 2.0, outfit: { base: "casual", thin: .6 }, face: { mouth: "smile" }, arms: [{ rel: [-40, 140], hand: "relaxed" }, { rel: [40, 140], hand: "relaxed" }] }, t) + chip("النهارده", 320, 110, GREEN, at(u, .1, .3)); }, { tr: "out" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rub(t) + chip("دلّك كل يوم", 320, 110, GREEN, at(u, .1, .3)) + check(150, 110, .5, at(u, .3, .5), GREEN); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rub(t) + chip("دلّك كل يوم", 320, 110, GREEN, 1) + Z.cigarette(470, 620, .9, -8) + cross(500, 610, .9, at(u, .3, .5)); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.6); return pp() + Z.arteryCut(-40, 400, 1.5, { open: 1 - k }).svg + Z.cigarette(520, 130, .7, -8) + chip("بتضيّق", 320, 700, ORANGE, at(u, .4, .3)); }, { tr: "in" });
// 24 · bottom line: the hair lives on blood, and blood needs open vessels
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + fol10(); }, { tr: "out" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + fol10() + chip("الشعرة عايشة على الدم", 320, 110, RED, at(u, .1, .3)); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + art(1) + chip("أوعية مفتوحة", 320, 700, GREEN, at(u, .1, .3)) + check(320, 120, .8, at(u, .3, .5), GREEN); }, { tr: "in" });
// 25 · the oddest: the vessels round a hair grow while it grows, and vanish when it rests
function pair(v1, v2, rest) { return Z.place(180, 140, 1.0, Z.follicle({ vessels: v1, flow: true, depth: 420, out: 90, seed: 2 })) + Z.place(470, 140, 1.0, Z.follicle({ rest: rest, vessels: v2, depth: 420, out: 70, seed: 3 })); }
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pair(1.4, 1.4, false); }, { tr: "out" });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.5); return pp() + pair(.6 + .8 * k, 1.4, false) + chip("بتطول", 180, 70, GREEN, at(u, .1, .3)) + chip("أوعية أكتر", 180, 700, RED, at(u, .6, .3)); });
shot([25, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.6); return pp() + pair(1.4, 1.4 - 1.15 * k, k > .5) + chip("بتطول", 180, 70, GREEN, 1) + chip("نايمة", 470, 70, MUTE, at(u, .3, .3)) + chip("بتختفي", 470, 700, ORANGE, at(u, .9, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the man laughs, the blue pill in his hand. line 1: Egyptian doctors test it. line 2: they counted the hair: more
  var s = Z.DEFS;
  if (li === 0) s += G('translate(-6 -150) scale(.97)', man({ y: 830, s: 3.0, face: { mouth: "grin", brows: "raised", look: [.6, -.3] }, head: { tilt: -5 + 3 * Math.sin(t * 2.2) },
      arms: [{ rel: [-10, 150], hand: "relaxed" }, { to: [470, 590], bend: -1, hand: "point", rot: -80 }] }, t) + Z.pill(528, 468 + 4 * Math.sin(t * 1.6), .72, -20, { glow: 1 }));
  else if (li === 1) s += Z.bottle(170, 360, 1.0, "سيلدينافيل") + Z.trichoscope(430, 330, 140, 14) + chip("مصر", 304, 600, ORANGE, 1, 26);
  else { var g = clamp((t - LN[2].start) / 1.6); s += Z.trichoscope(304, 320, 200, Math.round(14 + 16 * g), { mark: g > .4 }) + chip("زاد", 304, 600, GREEN, g > .6 ? 1 : 0, 28); }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.pill(90, 110, .55, -20 + 12 * Math.sin(t * 2), { glow: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.place(110, 10, .42, Z.follicle({ vessels: 1.3, flow: true, depth: 400, out: 40 }), 0) + Z.pill(300, 150, .6, -20) + Z.bottle(500, 150, .55, "") +
    callout("1", 50, 60, ease(u / .3)) + callout("2", 170, 230, ease(u / .3 - .5)) + callout("3", 300, 70, ease(u / .3 - 1)) + callout("4", 560, 60, ease(u / .3 - 1.5));
};
