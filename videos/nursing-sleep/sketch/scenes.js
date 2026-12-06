window.CHUNKS = [[0.0], [0.0, 0.5676], [0.0, 0.6765], [0.0, 0.4194], [0.0, 0.325, 0.775], [0.0, 0.1905, 0.3968, 0.6032, 0.8413], [0.0, 0.5128], [0.0, 0.4186, 0.6744], [0.0, 0.375, 0.6667], [0.0], [0.0, 0.3913, 0.6957], [0.0, 0.6154], [0.0, 0.2, 0.5636, 0.6909], [0.0], [0.0, 0.2951, 0.5246, 0.8525], [0.0, 0.2245, 0.6939], [0.0, 0.2206, 0.5441, 0.7941], [0.0, 0.3125, 0.5469, 0.8281], [0.0, 0.2118, 0.3765, 0.5647, 0.8353], [0.0, 0.375, 0.7292, 0.9375], [0.0, 0.35, 0.5667], [0.0, 0.4, 0.775], [0.0, 0.2273, 0.4545, 0.6364], [0.0, 0.2019, 0.3558, 0.5962, 0.7212, 0.8365], [0.0, 0.5278], [0.0, 0.6304]];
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

// ── «ليه النونو بينام وهو بيرضع؟» — shots and the episode's own drawings.
// People: the mother nursing and the baby close-up are drawings in art/ (made from a realistic reference, states cross-faded in soft masks);
// the woman in bed and the baby in the cradle are the shared person kit.
// Camera: the «طب إزاي؟» move — the frame holds dead still, flies (eased ~1.8 s) in onto the part being talked about, and back.
// Life comes from the drawing: breathing, blinks, the suck, the heartbeat, milk running, hormone dots travelling.

// ── volume (the «الولادة» look, locked for every video): a gradient lit from the top-left on a path, and the solid edge filter ──
function volD(d, kind) { return '<path d="' + d + '" fill="url(#' + (kind || "vol") + ')" stroke="none"/><path d="' + d + '" fill="#000" filter="url(#solid)"/>'; }
function flat(s) { return '<g data-flat="1">' + s + '</g>'; }   // charts stay flat
// the woman at term, cut open (the traced drawing from «الولادة», videos/birth/sketch/draw.js → BR.pregCut)
function Q(x, y) { return [12 + .82 * x, 60 + .82 * y]; }
function body(o, extra) { return G('translate(12 60) scale(.82)', BR.pregCut(o) + (extra || "")); }
function utIn(s) { return BR.CR(BR.UT.map(function (p) { return [250 + (p[0] - 250) * s, 280 + (p[1] - 280) * s]; }), true); }
function miniBody(t) { return G('translate(-70 -84) scale(.2)', BR.pregCut({})); }
// ── small parts ──
function blink(t, seed) { var p = (t + (seed || 0)) % 3.7; return p > 3.55 ? .08 : 1; }
function zz(x, y, t, k, sz) {   // sleep z's drifting up
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var s = "";
  for (var i = 0; i < 3; i++) { var u = (t * .45 + i / 3) % 1; s += G("", T("z", x + u * 30 + i * 4, y - u * 60, sz * (.7 + u * .6), BLUE, 800), k * Math.sin(u * Math.PI)); }
  return s;
}
function heartShape(x, y, r, fill) {
  return '<path d="M' + f(x) + ' ' + f(y + r * .9) + ' C' + f(x - r * 1.5) + ' ' + f(y - r * .1) + ' ' + f(x - r * .9) + ' ' + f(y - r * 1.2) + ' ' + f(x) + ' ' + f(y - r * .45) +
    ' C' + f(x + r * .9) + ' ' + f(y - r * 1.2) + ' ' + f(x + r * 1.5) + ' ' + f(y - r * .1) + ' ' + f(x) + ' ' + f(y + r * .9) + ' Z" fill="' + (fill || "#b8463a") + '" stroke="' + INK + '" stroke-width="2"/>';
}
function beat(t) { var p = (t * 1.2) % 1; return p < .12 ? Math.sin(p / .12 * Math.PI) : p > .22 && p < .32 ? .6 * Math.sin((p - .22) / .1 * Math.PI) : 0; }   // lub-dub at 72 a minute
function heart(x, y, r, t, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var b = beat(t); return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * (1 + .14 * b)) + ')', heartShape(0, 0, r) + '<path d="M' + f(-r * .5) + ' ' + f(-r * .45) + ' q' + f(r * .2) + ' ' + f(-r * .3) + ' ' + f(r * .45) + ' ' + f(-r * .2) + '" stroke="#e7a39a" stroke-width="2" fill="none" stroke-linecap="round"/>'); }
function soundArcs(x, y, ang, t, k, col, n) {   // arcs travelling out from (x, y) toward angle ang (deg)
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var s = "", a = ang * Math.PI / 180; n = n || 3;
  for (var i = 0; i < n; i++) { var u = (t * .9 + i / n) % 1, r = 14 + u * 60, a0 = a - .5, a1 = a + .5;
    s += '<path d="M' + f(x + Math.cos(a0) * r) + ' ' + f(y + Math.sin(a0) * r) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + Math.cos(a1) * r) + ' ' + f(y + Math.sin(a1) * r) + '" stroke="' + (col || ORANGE) + '" stroke-width="3" fill="none" stroke-linecap="round" opacity="' + f(k * (1 - u)) + '"/>'; }
  return s;
}
function ecg(x1, x2, y, t, k, col) {   // a heartbeat trace scrolling left to right
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var d = "", w = x2 - x1;
  for (var xx = 0; xx <= w * k; xx += 3) { var p = ((xx / 140) - t * 1.2) % 1; p = p < 0 ? p + 1 : p; var v = p < .05 ? -6 * Math.sin(p / .05 * Math.PI) : p < .09 ? 40 * Math.sin((p - .05) / .04 * Math.PI) : p < .13 ? -14 * Math.sin((p - .09) / .04 * Math.PI) : p > .25 && p < .35 ? -8 * Math.sin((p - .25) / .1 * Math.PI) : 0;
    d += (xx ? " L" : "M") + f(x1 + xx) + " " + f(y - v); }
  return flat('<path d="' + d + '" stroke="' + (col || ORANGE) + '" stroke-width="3" fill="none" stroke-linejoin="round"/>');
}
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .66 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .9) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .36, sz, "#fbf8f1", 800)); }
function drop(x, y, r, fill, inner) {   // a milk drop
  var d = 'M' + f(x) + ' ' + f(y - r * 1.55) + ' C' + f(x + r * .35) + ' ' + f(y - r * 1.05) + ' ' + f(x + r) + ' ' + f(y - r * .55) + ' ' + f(x + r) + ' ' + f(y) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x - r) + ' ' + f(y) + ' C' + f(x - r) + ' ' + f(y - r * .55) + ' ' + f(x - r * .35) + ' ' + f(y - r * 1.05) + ' ' + f(x) + ' ' + f(y - r * 1.55) + ' Z';
  return '<path d="' + d + '" fill="' + (fill || "#fbf7ee") + '" stroke="' + INK + '" stroke-width="2.6"/>' + volD(d, "volSoft") + (inner || "") + '<path d="M' + f(x - r * .55) + ' ' + f(y - r * .1) + ' q' + f(r * .02) + ' ' + f(-r * .4) + ' ' + f(r * .25) + ' ' + f(-r * .65) + '" stroke="#fff" stroke-width="' + f(r * .1) + '" fill="none" stroke-linecap="round"/>';
}
function battery(x, y, k, s) {   // charge 0..1, green → orange → red
  s = s || 1; var col = k > .55 ? "#6f9a4c" : k > .25 ? "#d79a3a" : "#b8463a";
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', '<rect x="-40" y="-20" width="80" height="40" rx="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="40" y="-8" width="7" height="16" rx="2" fill="' + INK + '"/>' +
    '<rect x="-35" y="-15" width="' + f(70 * clamp(k)) + '" height="30" rx="3" fill="' + col + '"/>');
}
function glassG(x, y, k, s, col) {   // a glass that fills (v04's gauge): the tummy getting full
  s = s || 1; var h = 120 * clamp(k), w0 = 40, w1 = 32;
  var top = 60 - h, wt = lerp(w1, w0, (top + 60) / 120);
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', (k > 0 ? '<path d="M' + f(-wt) + ' ' + f(top) + ' L' + f(wt) + ' ' + f(top) + ' L' + w1 + ' 60 L' + (-w1) + ' 60 Z" fill="' + (col || "#f6f1e4") + '"/>' + '<path d="M' + f(-wt) + ' ' + f(top) + ' L' + f(wt) + ' ' + f(top) + '" stroke="#c9bfa8" stroke-width="2"/>' : "") +
    '<path d="M-40 -60 L-32 60 L32 60 L40 -60" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/><path d="M-28 -40 L-24 40" stroke="#fff" stroke-width="3" opacity=".7"/>');
}
function clockI(x, y, r, a) { return C(x, y, r, "#fbf8f1", 2.4) + '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + Math.sin(a) * r * .75) + ' ' + f(y - Math.cos(a) * r * .75) + '" stroke="' + ORANGE + '" stroke-width="3.5" stroke-linecap="round"/><path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + Math.sin(a / 12) * r * .5) + ' ' + f(y - Math.cos(a / 12) * r * .5) + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/>' + C(x, y, 3, INK, 0); }
function moonC(x, y, r, col) { return '<path d="M' + f(x + r * .3) + ' ' + f(y - r) + ' A' + f(r) + ' ' + f(r) + ' 0 1 0 ' + f(x + r) + ' ' + f(y + r * .35) + ' A' + f(r * .78) + ' ' + f(r * .78) + ' 0 0 1 ' + f(x + r * .3) + ' ' + f(y - r) + ' Z" fill="' + (col || "#e9cf7a") + '" stroke="' + INK + '" stroke-width="2"/>'; }
function wail(x, y, t, k) {   // the cry: short lines bursting from the mouth
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var s = "", p = .6 + .4 * Math.abs(Math.sin(t * 6));
  [-40, -10, 20].forEach(function (a, i) { var r = a * Math.PI / 180; s += '<path d="M' + f(x + Math.cos(r) * 12) + ' ' + f(y + Math.sin(r) * 12) + ' L' + f(x + Math.cos(r) * (12 + 18 * p)) + ' ' + f(y + Math.sin(r) * (12 + 18 * p)) + '" stroke="' + ORANGE + '" stroke-width="3.5" stroke-linecap="round" opacity="' + f(k) + '"/>'; });
  return s;
}

// ── the mother nursing and the baby close-up: drawings made from a real-looking reference (art/, see refs/SOURCES.md) ──
// Each state (baby awake / asleep / crying, mother drowsy / yawning) is the same drawing with only the face changed, so the
// faces cross-fade inside soft masks while the rest stays put. Life: breathing, a slow sway, the suck, blinks.
var ART = "../art/";
function img(name, w, h, extra) { return '<image href="' + ART + name + '.png" x="0" y="0" width="' + w + '" height="' + h + '" preserveAspectRatio="none"' + (extra || "") + '/>'; }
function softMask(id, cx, cy, rx, ry) {   // a feathered ellipse, in the drawing's own pixels
  return '<radialGradient id="' + id + 'G"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
    '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="1100" height="1200"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="url(#' + id + 'G)"/></mask>';
}
function layer(name, w, h, mask, k) { k = clamp(k); return k <= .001 ? "" : '<g mask="url(#' + mask + ')" opacity="' + f(k) + '">' + img(name, w, h) + '</g>'; }
// the nursing drawing: 896 × 1152 px, placed at (40, 14), scale .66
var NK = .66, NO = [40, 14];
function P(x, y) { return [NO[0] + NK * x, NO[1] + NK * y]; }
var BH = P(588, 556);                 // the baby's head
var BMOUTH = P(524, 572);
var HEART = P(432, 592);              // her heart, behind the baby's ear
var MFACE = P(512, 368);              // her face
function nurse(o, t) {
  o = o || {};
  var e = o.eyes == null ? 1 : clamp(o.eyes), cry = o.mouth === "cry" ? (o.tears == null ? 1 : Math.max(.6, clamp(o.tears))) : 0;
  var me = o.momEyes == null ? 1 : clamp(o.momEyes), yawn = o.momMouth === "yawn" ? 1 : 0;
  var sleepB = (1 - e) * (1 - cry), drowsyM = Math.max(1 - me, 1 - blink(t, .6)) * (1 - yawn) * (1 - cry);
  var defs = '<defs>' + softMask("nmB", 580, 560, 130, 115) + softMask("nmM", 505, 370, 125, 140) + softMask("nmS", 522, 578, 30, 24) + '</defs>';
  var W = 896, H = 1152, g = defs + img("n-awake", W, H);
  // the suck: the lips and cheek move a little while awake
  if (e > .2 && !cry) g += '<g mask="url(#nmS)"><g transform="translate(0 ' + f(2.2 * Math.sin(t * Math.PI * 1.8) * e) + ')">' + img("n-awake", W, H) + '</g></g>';
  g += layer("n-sleep", W, H, "nmB", sleepB) + layer("n-momsleep", W, H, "nmM", drowsyM) + layer("n-yawn", W, H, "nmM", yawn) +
    layer("n-cry", W, H, "nmB", cry) + layer("n-cry", W, H, "nmM", cry);
  var br = Math.sin(t * 1.6), sw = .5 * Math.sin(t * .55);
  var fig = '<g transform="translate(' + NO[0] + ' ' + NO[1] + ') scale(' + NK + ') translate(450 1060) rotate(' + f(sw) + ') scale(1 ' + f(1 + .006 * br) + ') translate(-450 -1060)">' + g + '</g>';
  return '<ellipse cx="' + f(P(470, 1070)[0]) + '" cy="' + f(P(470, 1070)[1]) + '" rx="230" ry="16" fill="#6b5a40" opacity=".12"/>' + fig + (o.held || "");
}
// the baby close-up: 1024 × 1024 px, placed at (34, 18), scale .56
var BK = .56, BO = [34, 18];
function babyBig(x, y, s, o, t) {
  o = o || {}; var e = o.eyes == null ? 1 : clamp(o.eyes), W = 1024, H = 1024;
  var dz = e >= .6 ? (1 - e) / .4 : 1, sl = e >= .6 ? 0 : (.6 - e) / .6;
  dz = Math.max(dz, 1 - blink(t, .2));
  var g = '<defs>' + softMask("bbE", 600, 370, 230, 120) + softMask("bbS", 668, 505, 70, 60) + '</defs>' + img("b-awake", W, H);
  if (o.mouth !== "sleep") g += '<g mask="url(#bbS)"><g transform="translate(0 ' + f(3 * Math.sin(t * Math.PI * 1.8)) + ')">' + img("b-awake", W, H) + '</g></g>';
  g += layer("b-drowsy", W, H, "bbE", dz * (1 - sl)) + layer("b-sleep", W, H, "bbE", sl);
  var br = Math.sin(t * 1.6);
  return '<g transform="translate(' + BO[0] + ' ' + BO[1] + ') scale(' + BK + ') translate(512 980) rotate(' + f(.6 * Math.sin(t * .5)) + ') scale(' + f(1 + .004 * br) + ' ' + f(1 + .008 * br) + ') translate(-512 -980)">' + g + '</g>';
}
function babyPic(cx, cy, sz, e) {   // the close-up drawing, small: e = 1 awake, .5 drowsy, 0 asleep
  e = e == null ? 1 : e; var k = sz / 1024;
  return G('translate(' + f(cx - sz / 2) + ' ' + f(cy - sz / 2) + ') scale(' + f(k) + ')', e <= 0 ? img("b-sleep", 1024, 1024) : img(e < .8 ? "b-drowsy" : "b-awake", 1024, 1024));
}

// ── the womb, cut open (after «طب إزاي؟» v17 and textbook diagrams of a term fetus, head down) ──
function fetus(e) {   // local units: R = 100 around (0, 0); head down, the back curled to the left, the bottom up, the legs folded on the right
  var sk = "#e9a58c", skD = "#cf8a72", g = "";
  var sh = function (pts, fill, w) { return '<path d="' + pP(pts, true) + '" fill="' + (fill || sk) + '" stroke="' + INK + '" stroke-width="' + (w || 2.4) + '" stroke-linejoin="round"/>'; };
  g += sh([[-22, 14], [-44, -10], [-47, -44], [-32, -72], [0, -82], [26, -72], [36, -50], [32, -20], [20, 6], [6, 14]]);   // the back and the bottom
  g += '<path d="' + pP([[-36, 0], [-41, -30], [-34, -58]]) + '" stroke="' + skD + '" stroke-width="7" fill="none" opacity=".45" stroke-linecap="round"/>';
  g += sh([[0, -72], [36, -62], [58, -40], [58, -22], [42, -22], [24, -36], [4, -44]]);   // the thigh folded up to the belly
  g += sh([[54, -36], [62, -14], [54, 6], [40, 14], [32, 8], [40, -6], [44, -24]]);   // the shin, down along the front
  g += '<ellipse cx="36" cy="16" rx="11" ry="6.5" transform="rotate(-25 36 16)" fill="' + sk + '" stroke="' + INK + '" stroke-width="2"/>';   // the foot
  g += '<ellipse cx="0" cy="44" rx="32" ry="30" fill="' + sk + '" stroke="' + INK + '" stroke-width="2.4"/>';   // the head (a quarter of the body)
  g += '<path d="M-12 36 C-20 34 -21 48 -12 50" stroke="' + INK + '" stroke-width="1.6" fill="' + sk + '"/>';   // ear
  g += '<path d="M12 40 Q17 44 22 40" stroke="' + INK + '" stroke-width="1.7" fill="none" stroke-linecap="round"/><path d="M29 46 Q34 50 29 54" stroke="' + INK + '" stroke-width="1.6" fill="none"/><path d="M20 61 Q24 63 27 60" stroke="' + INK + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';   // closed eye, nose, mouth
  g += sh([[0, 4], [24, -6], [36, 4], [34, 24], [26, 30], [20, 24], [24, 12], [6, 16]], sk, 2);   // the arm bent, the hand up by the face
  return g;
}
function womb(cx, cy, r, t, o) {
  o = o || {}; var sq = 1 - .035 * (o.squeeze || 0) * (.5 + .5 * Math.sin(t * 2.4)), R = r * sq, g = "", id = "wb" + (++CLIPN);
  g += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(R) + '" fill="#b5533c" stroke="' + INK + '" stroke-width="3"/><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(R) + '" fill="url(#hatch)"/>';
  g += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(R * .86) + '" fill="#c9d6d4" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(R * .86) + '"/></clipPath><g clip-path="url(#' + id + ')">';
  g += '<path d="M' + f(cx + R * .25) + ' ' + f(cy - R * .95) + ' C' + f(cx + R * .7) + ' ' + f(cy - R * .9) + ' ' + f(cx + R * .95) + ' ' + f(cy - R * .5) + ' ' + f(cx + R * .9) + ' ' + f(cy - R * .2) + ' C' + f(cx + R * .7) + ' ' + f(cy - R * .3) + ' ' + f(cx + R * .45) + ' ' + f(cy - R * .55) + ' ' + f(cx + R * .25) + ' ' + f(cy - R * .95) + ' Z" fill="#5e7a3a" stroke="' + INK + '" stroke-width="2.2"/>';   // placenta
  var sc = R / 100 * .82, fx = cx - R * .08, fy = cy + R * .02;
  var c0 = [cx + R * .62, cy - R * .42], c1 = [fx + 26 * sc, fy - 6 * sc], cd = 'M' + f(c0[0]) + ' ' + f(c0[1]) + ' C' + f(cx + R * .5) + ' ' + f(cy + R * .1) + ' ' + f(cx + R * .25) + ' ' + f(cy - R * .3) + ' ' + f(c1[0]) + ' ' + f(c1[1]);
  g += '<path d="' + cd + '" stroke="' + INK + '" stroke-width="' + f(R * .075 + 3) + '" fill="none" stroke-linecap="round"/><path d="' + cd + '" stroke="#e7ddc8" stroke-width="' + f(R * .075) + '" fill="none" stroke-linecap="round"/>' +
       '<path d="' + cd + '" stroke="#b8463a" stroke-width="' + f(R * .03) + '" fill="none" stroke-dasharray="7 7" stroke-dashoffset="' + f(-t * 12) + '"/>';   // the cord, blood running in it
  g += G('translate(' + f(fx) + ' ' + f(fy + 1.5 * Math.sin(t * 1.3)) + ') scale(' + f(sc) + ')', fetus());
  if (o.dark) g += '<rect x="' + f(cx - R) + '" y="' + f(cy - R) + '" width="' + f(2 * R) + '" height="' + f(2 * R) + '" fill="#1d2430" opacity="' + f(.42 * clamp(o.dark)) + '"/>';
  if (o.warm) g += '<circle cx="' + f(fx) + '" cy="' + f(fy) + '" r="' + f(R * (.62 + .04 * Math.sin(t * 2))) + '" fill="' + ORANGE + '" opacity="' + f(.22 * clamp(o.warm)) + '"/>';
  return g + '</g>';
}
function squeezeArrows(cx, cy, r, t, k) { k = clamp(k); if (k <= 0) return ""; var s = "", p = .5 + .5 * Math.sin(t * 2.4);
  for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4 + .3, r1 = r * 1.22 + 10 * p, r2 = r * 1.02 + 10 * p; s += arrow(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, cx + Math.cos(a) * r2, cy + Math.sin(a) * r2, OLIVE, 5, k); }
  return s; }

function along(pts, u) { var L = [], tot = 0; for (var i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; } var r = u * tot; for (var k = 0; k < L.length; k++) { if (r <= L[k]) { var a = r / L[k]; return [lerp(pts[k][0], pts[k + 1][0], a), lerp(pts[k][1], pts[k + 1][1], a)]; } r -= L[k]; } return pts[pts.length - 1]; }
function pP(pts, close) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + (close ? " Q" + f(L[0]) + " " + f(L[1]) + " " + f(pts[0][0]) + " " + f(pts[0][1]) + " Z" : " L" + f(L[0]) + " " + f(L[1])); }
function mix2(a, b, k) { var p = function (c, i) { return parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); }; return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16)).slice(-2); }).join(""); }
// ── the baby cut open, front view: the sepia drawing (art/c-*.png, 960 × 1280) with the real digestive-tract anatomy
//    (art/gi-tract.js, a Freepik anatomy vector, path by path) inside the opened chest and belly, the gullet up to the throat,
//    the vagus nerve from the gut to the brainstem, and the brain (a real brain drawing) in a round inset. Animated: the milk
//    going down, the stomach filling, the bowel moving (each loop on its own phase), CCK released, the signal running up,
//    the brain glowing, the eyes closing (the sleeping drawing cross-faded in a face mask). Built after the birth cut (BR.pregCut).
var CI = { k: .6, x: 32, y: 8 };
function cw(p) { return [CI.x + CI.k * p[0], CI.y + CI.k * p[1]]; }            // drawing pixels → panel
var GX = 366, GY = 492, SX = 1.25, SY = .85;                                     // anatomy units → drawing pixels
function gp(u, v) { return [GX + SX * u, GY + SY * v]; }
var OPEN = "M407 516 Q487 486 567 516 Q598 628 578 748 Q487 774 396 748 Q376 628 407 516 Z";   // the opening, chest to the diaper
var ESO = [[485, 392], [484, 425], [488, 460], [502, 486], gp(118, 6), gp(119, 26), gp(122, 44)];
var VAG = [gp(66, 150), gp(92, 128), gp(108, 92), gp(113, 50), gp(112, 12), [504, 478], [478, 446], [472, 416], [474, 396]];
var VAG2 = [gp(150, 80), gp(128, 58), gp(113, 50)];
var CCKS = [gp(56, 118), gp(64, 140), gp(82, 154), gp(98, 152), gp(52, 200), gp(90, 214), gp(126, 196), gp(70, 236)];
var GUTC = { "#C95A4C": 1, "#EA6C6E": 1, "#DA585C": 1, "#811B26": 1, "#CE666B": 1, "#BF4248": 0 };
var BRAIN_AT = [800, 236], BRAIN_R = 118;
function giSvg(t, gut) {
  var s = "", P = window.GI_TRACT || [];
  for (var i = 0; i < P.length; i++) {
    var q = P[i], mv = GUTC[q[0]] && gut > 0 ? ' transform="translate(' + f(.7 * gut * Math.sin(t * 2.2 + i * .7)) + ' ' + f(.9 * gut * Math.sin(t * 1.7 + i * 1.3)) + ')"' : "";
    s += '<path fill="' + q[0] + '" d="' + q[1] + '"' + (q.length > 2 ? ' opacity="' + q[2] + '"' : "") + mv + '/>';
  }
  return s;
}
function tubePts(pts) { return pP(pts, false); }
function babyCut(o, t) {
  o = o || {}; var W = 960, H = 1280, e = o.eyes == null ? 1 : clamp(o.eyes), g = "";
  var br = Math.sin(t * 1.6);
  g += '<defs><clipPath id="cutOpen"><path d="' + OPEN + '"/></clipPath>' + softMask("cutFace", 487, 300, 150, 120) +
    '<clipPath id="stomachC"><path transform="translate(' + GX + ' ' + GY + ') scale(' + SX + ' ' + SY + ')" d="' + ((window.GI_TRACT || [])[21] || ["", ""])[1] + '"/></clipPath>' +
    '<radialGradient id="cutDeep"><stop offset="0" stop-color="#9a4636"/><stop offset=".75" stop-color="#6e2a22"/><stop offset="1" stop-color="#4a1a16"/></radialGradient></defs>';
  g += img("c-awake", W, H) + layer("c-sleep", W, H, "cutFace", 1 - e);
  // the gullet, seen through the neck and chest
  g += '<path d="' + tubePts(ESO.slice(0, 5)) + '" stroke="#CB6B7D" stroke-width="14" fill="none" stroke-linecap="round" opacity=".45"/><path d="' + tubePts(ESO.slice(0, 5)) + '" stroke="#F8C5BE" stroke-width="9" fill="none" stroke-linecap="round" opacity=".6"/>';
  // the opening: the cavity, the organs (real anatomy), the milk, the rim
  var org = '<path d="' + OPEN + '" fill="url(#cutDeep)"/>' + '<g data-flat="1" transform="translate(' + GX + ' ' + GY + ') scale(' + SX + ' ' + f(SY * (1 + .006 * br)) + ')">' + giSvg(t, o.gut == null ? .4 : .4 + .9 * clamp(o.gut)) + '</g>';
  var full = clamp(o.full || 0);
  if (full > 0) { var lv = gp(0, 118 - 70 * full)[1], wv = ""; for (var x = 470; x <= 600; x += 10) wv += " L" + x + " " + f(lv + 3 * Math.sin(x / 14 + t * 3));
    org += '<g clip-path="url(#stomachC)"><path d="M470 ' + f(lv) + wv + ' L600 640 L470 640 Z" fill="#fffaf0" opacity=".9"/></g>'; }
  g += '<g clip-path="url(#cutOpen)">' + org + '</g>';
  g += '<path d="' + OPEN + '" fill="none" stroke="#7a4a30" stroke-width="7" opacity=".55"/><path d="' + OPEN + '" fill="none" stroke="#e9b89a" stroke-width="2.5" opacity=".8" transform="translate(0 -3)"/>';
  // milk going down the gullet
  var mk = clamp(o.milk || 0);
  if (mk > 0 && mk < 1 || o.milk === 1 && full < .99) { for (var i = 0; i < 3; i++) { var u = ((mk < 1 ? mk : 0) * 1.4 + t * .55 + i / 3) % 1; var p = along(ESO, u); g += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="6" ry="9" fill="#fffaf0" stroke="#d9cbb5" stroke-width="1.2" opacity="' + f(Math.sin(u * Math.PI)) + '"/>'; } }
  // CCK from the duodenum and the gut wall
  var ck = clamp(o.cck || 0);
  if (ck > 0) CCKS.forEach(function (c, i) { var k = pop(ck * 2.2 - i * .15); if (k > 0) g += '<circle cx="' + f(c[0] + 2 * Math.sin(t * 2 + i)) + '" cy="' + f(c[1] + 2 * Math.cos(t * 1.7 + i)) + '" r="' + f(7 * k * (1 + .15 * Math.sin(t * 4 + i))) + '" fill="' + ORANGE + '" stroke="#fff" stroke-width="2"/>'; });
  // the vagus nerve, gut → brainstem, and the signal running up it
  var nv = clamp(o.nerve || 0);
  if (nv > 0) {
    var L = Math.max(2, Math.ceil(VAG.length * nv)), part = VAG.slice(0, L); if (nv < 1) { var tip = along(VAG, nv); part = VAG.slice(0, Math.max(1, Math.floor((VAG.length - 1) * nv) + 1)).concat([tip]); }
    g += '<path d="' + pP(part, false) + '" stroke="#8a6a12" stroke-width="7" fill="none" stroke-linecap="round"/><path d="' + pP(part, false) + '" stroke="#f2cf45" stroke-width="4" fill="none" stroke-linecap="round"/>';
    if (nv > .2) g += '<path d="' + pP(VAG2, false) + '" stroke="#8a6a12" stroke-width="5" fill="none" stroke-linecap="round" opacity="' + f(clamp(nv * 2 - .4)) + '"/><path d="' + pP(VAG2, false) + '" stroke="#f2cf45" stroke-width="2.6" fill="none" stroke-linecap="round" opacity="' + f(clamp(nv * 2 - .4)) + '"/>';
  }
  var rn = clamp(o.run || 0);
  if (rn > 0) for (var j = 0; j < 4; j++) { var uu = (t * .45 + j / 4) % 1, q = along(VAG, uu); g += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="8" fill="' + ORANGE + '" stroke="#fff" stroke-width="2.4" opacity="' + f(rn * Math.sin(uu * Math.PI)) + '"/>'; }
  // the brain: a real brain drawing in a round inset off the head
  var bk = clamp(o.brain || 0);
  if (bk > 0 || rn > 0) {
    var a = pop(Math.max(bk, rn)), bx = BRAIN_AT[0], by = BRAIN_AT[1];
    g += '<path d="M600 300 L' + f(bx - BRAIN_R * .8) + ' ' + f(by + BRAIN_R * .5) + '" stroke="' + INK + '" stroke-width="3" stroke-dasharray="8 6" opacity="' + f(a) + '"/>';
    g += '<g transform="translate(' + bx + ' ' + by + ') scale(' + f(a) + ')"><circle r="' + BRAIN_R + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="4"/>' +
      (bk > 0 ? '<circle r="' + f(BRAIN_R * (.8 + .05 * Math.sin(t * 3))) + '" fill="' + ORANGE + '" opacity="' + f(.25 * bk) + '"/>' : "") +
      '<image href="' + ART + 'brain-side.png" x="' + f(-BRAIN_R * .88) + '" y="' + f(-BRAIN_R * .85) + '" width="' + f(BRAIN_R * 1.76) + '" height="' + f(BRAIN_R * 1.69) + '"/></g>';
  }
  return '<g transform="translate(487 1100) scale(' + f(1 + .003 * br) + ' ' + f(1 + .005 * br) + ') translate(-487 -1100)">' + g + '</g>';
}
function cutAt(o, t) { return G('translate(' + CI.x + ' ' + CI.y + ') scale(' + CI.k + ')', babyCut(o, t)); }

// ── a rocking cradle (wooden, on two curved rockers) with the baby asleep in it ──
function cradle(cx, cy, s, t, sw) {
  var a = (sw == null ? 6 : sw) * Math.sin(t * Math.PI * .9), g = "";
  g += '<path d="M-130 40 Q0 92 130 40" stroke="' + INK + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-130 40 Q0 92 130 40" stroke="#a9784d" stroke-width="11" fill="none" stroke-linecap="round"/>';
  g += G("translate(-4 -52) rotate(-80)", babyPic(0, 0, 118, 0));   // lying inside, the front wall hides the blanket
  g += R(-110, -40, 220, 80, "#c08a5a", 2.4, 8) + '<rect x="-110" y="-40" width="220" height="80" rx="8" fill="url(#vol)"/>' + R(-110, -40, 220, 14, "#a9784d", 2.4, 6);
  for (var i = 0; i < 9; i++) g += R(-96 + i * 24, -24, 6, 60, "#a9784d", 1.4);
  g += '<path d="M-110 -40 Q-118 -120 -40 -122 L-40 -40 Z" fill="#d79b8e" stroke="' + INK + '" stroke-width="2.4"/>';   // canopy at the head end
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + s + ') rotate(' + f(a) + ' 0 66)', g);
}
// ── a bed seen from the side with the mother lying in it (head on the pillow, the blanket over her) ──
function bedSide(x, y, w, o, t) {
  o = o || {}; var g = "";
  g += R(x, y, w, 40, o.frame || "#a9784d", 2.4, 4) + R(x - 10, y - 90, 18, 160, o.frame || "#a9784d", 2.4, 4) + R(x + w - 8, y - 40, 18, 110, o.frame || "#a9784d", 2.4, 4);
  g += R(x + 8, y - 28, w - 16, 30, o.sheet || "#f4efe4", 2.2, 8);
  g += '<ellipse cx="' + f(x + 60) + '" cy="' + f(y - 38) + '" rx="52" ry="18" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.2"/>';
  var p = PERSON.side({ x: x + 195, y: y - 42, s: .8, dir: 1, rot: -90, outfit: "woman", legs: [{ hip: 0, knee: 0 }, { hip: 0, knee: 0 }], arms: [{ sh: 0, el: 0 }, { sh: 0, el: 0 }], face: { eyes: o.eyes == null ? 0 : o.eyes, mouth: o.eyes ? "neutral" : "smile", brows: o.brows } });
  g += p.svg;
  g += '<path d="M' + f(x + 120) + ' ' + f(y - 66 + 1.2 * Math.sin(t * 1.6)) + ' Q' + f(x + w * .55) + ' ' + f(y - 80 + 1.5 * Math.sin(t * 1.6)) + ' ' + f(x + w - 14) + ' ' + f(y - 58) + ' L' + f(x + w - 10) + ' ' + f(y + 6) + ' L' + f(x + 112) + ' ' + f(y + 6) + ' Z" fill="' + (o.blanket || "#8fb0c8") + '" stroke="' + INK + '" stroke-width="2.4"/>';
  return g;
}
// ── molecules: tryptophan drawn as its indole ring (a hexagon fused to a pentagon) with a short tail; melatonin dots ──
function trp(x, y, r, rot, col) {
  var h = "", p = ""; for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; h += (i ? " L" : "M") + f(Math.cos(a) * r) + " " + f(Math.sin(a) * r); }
  var v = [[r * .866, -r * .5], [r * .866, r * .5], [r * 1.75, r * .62], [r * 2.1, 0], [r * 1.75, -r * .62]]; p = "M" + v.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + " Z";
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ')', '<path d="' + h + ' Z" fill="#fbf1e4" stroke="' + (col || ORANGE) + '" stroke-width="2.4"/><path d="' + p + '" fill="#fbf1e4" stroke="' + (col || ORANGE) + '" stroke-width="2.4"/><path d="M' + f(r * 1.75) + ' ' + f(-r * .62) + ' l' + f(r * .5) + ' ' + f(-r * .9) + ' l' + f(r * .8) + ' 0" stroke="' + (col || ORANGE) + '" stroke-width="2.4" fill="none"/>');
}
function melDots(x, y, r, n, t, k) { var s = ""; for (var i = 0; i < n; i++) { var a = hash(i + 3) * Math.PI * 2, d = Math.sqrt(hash(i + 41)) * r, px = x + Math.cos(a) * d + 2 * Math.sin(t * 1.5 + i), py = y + Math.sin(a) * d * .9 + 2 * Math.cos(t * 1.3 + i); s += G("", C(px, py, 5.5, BLUE, 1.3), pop(k * 3 - i / n * 2)); } return s; }

// ═══ shots (panel 640 × 786) ═══
var W0 = [320, 393, 1], WB = [320, 380, 1];
var NW = [320, 393, 1.0], NB = [BH[0] - 20, BH[1] + 10, 1.9], NM = [MFACE[0] - 10, MFACE[1] + 40, 1.8];

// 4 · «طب أول حاجة: النونو قضى 9 شهور جوه بطنك» — the womb, cut open, appears; 9 months count up
var UTC = Q(250, 300), ULB = Q(40, 250), BLB = Q(300, 420);
function womb5(o, t) {   // the cut-open body with the line-5 overlays: dark, warm, the squeeze
  o = o || {}; var ex = "";
  if (o.dark) ex += '<path d="' + utIn(.885) + '" fill="#1d2430" opacity="' + f(.42 * clamp(o.dark)) + '"/>';
  if (o.warm) ex += '<path d="' + utIn(.885) + '" fill="' + ORANGE + '" opacity="' + f((.16 + .03 * Math.sin(t * 2)) * clamp(o.warm)) + '"/>';
  return body({ squeeze: o.sq ? o.sq * (.5 + .5 * Math.sin(t * 2.4)) : 0 }, ex);
}
shot(4, still(WB[0], WB[1], WB[2]), function (u, d, t) { return paper() + appear(at(u, 0, .7), body({})) + label(BLB[0], BLB[1], 230, 740, "النونو", INK, at(u, .8, .5), 26); });
shot([4, 1], still(WB[0], WB[1], WB[2]), function (u, d, t) {
  var k = at(u, .1, 1.1); return paper() + body({}) + label(BLB[0], BLB[1], 230, 740, "النونو", INK, 1, 26) + numBox(String(Math.max(1, Math.round(9 * k))), 90, 590, at(u, 0, .3), 40) + G("", T("شهور", 90, 650, 26, INK, 800), at(u, .3, .3));
});
shot([4, 2], still(WB[0], WB[1], WB[2]), function (u, d, t) { return paper() + body({}) + label(BLB[0], BLB[1], 230, 740, "النونو", INK, 1, 26) + numBox("9", 90, 590, 1, 40) + T("شهور", 90, 650, 26, INK, 800) + label(ULB[0] + 20, ULB[1] + 100, 150, 600, "الرحم", OLIVE, at(u, .1, .5), 26); });
// 5 · dark, warm, held on every side, and her heartbeat all the time
shot(5, still(WB[0], WB[1], WB[2]), function (u, d, t) {
  var k1 = at(u, .1, .6), k2 = at(u, .8, .6); return paper() + womb5({ dark: k1, warm: k2 }, t) + chip("ضلمة", 100, 600, "#2f3a4a", k1, 26) + chip("دفا", 100, 680, ORANGE, k2, 26) + G("", N("37°", 100, 750, 30, ORANGE), k2);
});
shot([5, 1], fly(WB, [UTC[0] + 20, UTC[1], 1.25], 1.8), function (u, d, t) {
  return paper() + womb5({ dark: 1, warm: 1, sq: at(u, .2, .6) }, t) + squeezeArrows(UTC[0], UTC[1], 178, t, at(u, .3, .8));
});
shot([5, 3], fly([UTC[0] + 20, UTC[1], 1.25], WB, 1.8), function (u, d, t) {
  return paper() + womb5({ dark: 1, warm: 1, sq: 1 }, t) + squeezeArrows(UTC[0], UTC[1], 178, t, 1) +
    heart(100, 100, 34, t, at(u, 0, .4)) + soundArcs(100, 100, 50, t, at(u, .3, .4)) + ecg(-10, 650, 750, t, at(u, .2, 1.2));
});
// 6 · when he feeds in your arms he goes back to that world — the nursing scene, the womb in a corner
shot(6, still(NW[0], NW[1], NW[2]), function (u, d, t) {
  return paper() + appear(at(u, 0, .5), nurse({}, t)) + iconBox(110, 110, 170, miniBody(t), at(u, .4, .3));
});
shot([6, 1], still(NW[0], NW[1], NW[2]), function (u, d, t) {
  return paper() + nurse({}, t) + iconBox(110, 110, 170, miniBody(t), 1) + arrow(200, 150, BH[0] - 30, BH[1] - 40, ORANGE, 4, at(u, .1, .6)) + check(560, 110, 1, at(u, .7, .4));
});
// 7 · the warmth of your skin, your smell, your heartbeat close to his ear — fly in onto the baby at the chest
shot(7, fly(NW, NB, 1.8), function (u, d, t) {
  return paper() + nurse({ held: '<circle cx="' + f(BH[0]) + '" cy="' + f(BH[1]) + '" r="' + f(70 + 4 * Math.sin(t * 2)) + '" fill="' + ORANGE + '" opacity="' + f(.22 * at(u, .6, .8)) + '"/>' }, t) +
    label(BH[0] - 40, BH[1] + 26, BH[0] - 62, BH[1] + 62, "دفا", ORANGE, at(u, 1.6, .5), 12);
});
shot([7, 1], still(NB[0], NB[1], NB[2]), function (u, d, t) {
  var sc = ""; for (var i = 0; i < 3; i++) { var p = (t * .5 + i / 3) % 1; sc += '<path d="M' + f(BMOUTH[0] - 30 + i * 6) + ' ' + f(BMOUTH[1] - 14 - p * 8) + ' q8 -6 4 -12 t4 -12" stroke="' + OLIVE + '" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="' + f(Math.sin(p * Math.PI)) + '" transform="rotate(-20 ' + f(BMOUTH[0] - 30) + ' ' + f(BMOUTH[1] - 14) + ')"/>'; }
  return paper() + nurse({ held: '<circle cx="' + f(BH[0]) + '" cy="' + f(BH[1]) + '" r="' + f(70 + 4 * Math.sin(t * 2)) + '" fill="' + ORANGE + '" opacity=".22"/>' }, t) +
    label(BH[0] - 40, BH[1] + 26, BH[0] - 62, BH[1] + 62, "دفا", ORANGE, 1, 12) + G("", sc, at(u, 0, .4)) + label(BH[0] + 20, BH[1] - 6, BH[0] + 60, BH[1] - 56, "ريحتك", OLIVE, at(u, .3, .5), 12);
});
shot([7, 2], still(NB[0], NB[1], NB[2]), function (u, d, t) {
  return paper() + nurse({ held: '<circle cx="' + f(BH[0]) + '" cy="' + f(BH[1]) + '" r="' + f(70 + 4 * Math.sin(t * 2)) + '" fill="' + ORANGE + '" opacity=".22"/>' }, t) +
    heart(HEART[0], HEART[1], 13, t, at(u, 0, .3)) + soundArcs(HEART[0], HEART[1], 115, t, at(u, .2, .3)) +
    (u > .8 ? label(BH[0] - 9, BH[1] + 2, BH[0] - 70, BH[1] - 40, "ودنه", INK, at(u, .9, .5), 12) : "");
});
// 8 · like you: you fall asleep faster in your own bed than in a strange one
shot(8, still(W0[0], W0[1], W0[2]), function (u, d, t) {
  return paper() + appear(at(u, 0, .5), bedSide(60, 290, 520, { eyes: 0 }, t)) + G("", T("سريرك", 320, 110, 30, OLIVE, 800), at(u, .2, .3)) + zz(250, 180, t, at(u, .5, .5), 26);
});
shot([8, 1], still(W0[0], W0[1], W0[2]), function (u, d, t) {
  return paper() + bedSide(60, 290, 520, { eyes: 0 }, t) + T("سريرك", 320, 110, 30, OLIVE, 800) + zz(250, 180, t, 1, 26) + check(520, 120, 1, at(u, .2, .4)) +
    appear(at(u, .4, .5), bedSide(60, 640, 520, { eyes: 1, brows: "worried", frame: "#8d8f96", sheet: "#e6e6e2", blanket: "#c9c3b5" }, t)) + G("", T("سرير غريب", 320, 455, 28, MUTE, 800), at(u, .6, .3));
});
shot([8, 2], still(W0[0], W0[1], W0[2]), function (u, d, t) {
  return paper() + bedSide(60, 290, 520, { eyes: 0 }, t) + T("سريرك", 320, 110, 30, OLIVE, 800) + zz(250, 180, t, 1, 26) + check(520, 120, 1, 1) +
    bedSide(60, 640, 520, { eyes: 1, brows: "worried", frame: "#8d8f96", sheet: "#e6e6e2", blanket: "#c9c3b5" }, t) + T("سرير غريب", 320, 455, 28, MUTE, 800) + clockI(520, 470, 34, t * 2.4);
});
// 9 · «طب والمص نفسه بيعمل إيه؟» — the baby's face, big, sucking
var BF = [250, 330];
shot(9, still(W0[0], W0[1], W0[2]), function (u, d, t) { return paper() + appear(at(u, 0, .5), babyBig(BF[0], BF[1], 6.2, { eyes: 1, mouth: "suck" }, t)) + G("", T("؟", 560, 640, 120, ORANGE, 800), at(u, .5, .3)); });
// 10 · a steady rhythm; it calms him and cuts his crying
function rhythm(x1, x2, y, t, k) {   // the suck rhythm: a bar for every suck, even and regular
  k = clamp(k); if (k <= 0) return ""; var s = "", n = 9, w = (x2 - x1) / n;
  for (var i = 0; i < n; i++) { var ph = t * .9 * 2 - i * .5, hgt = 18 + 42 * Math.abs(Math.sin(ph * Math.PI / 2)); s += G("", '<rect x="' + f(x1 + i * w + 6) + '" y="' + f(y - hgt) + '" width="' + f(w - 12) + '" height="' + f(hgt) + '" rx="4" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="1.4"/>', clamp(k * n - i)); }
  return flat(s + '<path d="M' + f(x1) + ' ' + f(y) + ' H' + f(x2) + '" stroke="' + INK + '" stroke-width="2"/>');
}
shot(10, still(W0[0], W0[1], W0[2]), function (u, d, t) { return paper() + babyBig(BF[0], BF[1], 6.2, { eyes: 1, mouth: "suck" }, t) + rhythm(80, 560, 700, t, at(u, .1, 1)) + G("", T("منتظم", 320, 760, 26, BLUE, 800), at(u, .6, .3)); });
shot([10, 1], still(W0[0], W0[1], W0[2]), function (u, d, t) {
  var k = at(u, 0, d + .8); return paper() + babyBig(BF[0], BF[1], 6.2, { eyes: 1 - .35 * k, mouth: "suck" }, t) + rhythm(80, 560, 700, t, 1) + T("منتظم", 320, 760, 26, BLUE, 800) + chip("بيهدى", 500, 110, OLIVE, at(u, .1, .3));
});
shot([10, 2], still(W0[0], W0[1], W0[2]), function (u, d, t) {
  var k = at(u, .2, d); var bars = ""; for (var i = 0; i < 5; i++) { var hgt = (100 - i * 18) * (1 - .25 * k) + 0; bars += R(450 + i * 30, 230 - hgt * (1 - k * (i / 6)), 20, hgt * (1 - k * (i / 6)), i < 2 ? ORANGE : "#d79a3a", 1.4, 3); }
  return paper() + babyBig(BF[0], BF[1], 6.2, { eyes: .65, mouth: "suck" }, t) + rhythm(80, 560, 700, t, 1) + T("منتظم", 320, 760, 26, BLUE, 800) + iconBox(510, 170, 190, G("translate(-510 -170)", bars) + T("عياط", 0, 86, 20, ORANGE, 800), at(u, 0, .3)) + arrow(600, 100, 600, 240, ORANGE, 4, at(u, .4, .6));
});
// 11 · like rocking the cradle, only from the inside
shot(11, still(W0[0], W0[1], W0[2]), function (u, d, t) { return paper() + appear(at(u, 0, .5), cradle(320, 380, 1.7, t)) + G("", T("هزّة", 320, 160, 34, BLUE, 800), at(u, .3, .3)); });
shot([11, 1], still(W0[0], W0[1], W0[2]), function (u, d, t) {
  return paper() + cradle(320, 380, 1.7, t) + T("هزّة", 320, 160, 34, BLUE, 800) + rhythm(80, 560, 700, t, 1) + iconBox(540, 150, 150, babyPic(0, 4, 136, .6), at(u, .1, .3)) + G("", T("من جوه", 540, 260, 22, INK, 800), at(u, .3, .3));
});
// 12 · and sucking is work for a newborn — like doing sport: sweat, the battery runs down
shot(12, still(W0[0], W0[1], W0[2]), function (u, d, t) { return paper() + babyBig(BF[0], BF[1], 6.2, { eyes: 1, mouth: "suck" }, t) + battery(500, 640, 1, 1.4); });
shot([12, 2], still(W0[0], W0[1], W0[2]), function (u, d, t) {
  var k = at(u, 0, d + 2), sw = ""; for (var i = 0; i < 3; i++) { var p = (t * .6 + i / 3) % 1; sw += G("", '<path d="M' + f(390 + i * 40) + ' ' + f(160 + p * 70) + ' q-8 14 0 20 q8 -6 0 -20 Z" fill="#9fd0e2" stroke="' + INK + '" stroke-width="1.4"/>', Math.sin(p * Math.PI)); }
  return paper() + babyBig(BF[0], BF[1], 6.2, { eyes: 1 - .3 * k, mouth: "suck" }, t) + battery(500, 640, 1 - .75 * k, 1.4) + G("", sw, at(u, .1, .4)) + chip("مجهود", 150, 640, ORANGE, at(u, 0, .3));
});
shot([12, 3], still(W0[0], W0[1], W0[2]), function (u, d, t) {
  var db = '<rect x="-46" y="-6" width="92" height="12" rx="4" fill="#5b5f66" stroke="' + INK + '" stroke-width="2"/>' + R(-54, -26, 16, 52, "#3a3d44", 2, 4) + R(38, -26, 16, 52, "#3a3d44", 2, 4) + R(-38, -18, 10, 36, "#3a3d44", 2, 3) + R(28, -18, 10, 36, "#3a3d44", 2, 3);
  return paper() + babyBig(BF[0], BF[1], 6.2, { eyes: .55, mouth: "suck" }, t) + battery(500, 640, .25 - .05 * Math.sin(t * 2), 1.4) + chip("مجهود", 150, 640, ORANGE, 1) + iconBox(530, 140, 160, G("rotate(" + f(8 * Math.sin(t * 3)) + ")", db), at(u, 0, .3));
});
// 13 · «طب واللبن نفسه؟» — a milk drop
shot(13, still(W0[0], W0[1], W0[2]), function (u, d, t) { var k = pop(at(u, 0, .5)); return paper() + G('translate(320 420) scale(' + f(k) + ') translate(-320 -420)', drop(320, 440 + 6 * Math.sin(t * 2), 120)) + G("", T("؟", 500, 260, 110, ORANGE, 800), at(u, .3, .3)); });
// 14 · the milk reaches his stomach; the gut releases a hormone, CCK — the baby cut open in profile
var CW = [320, 393, 1], CB = [cw([487, 610])[0], cw([487, 610])[1], 1.75];
function cl(p, tx, ty, txt, col, k, sz) { var q = cw(p); return label(q[0], q[1], tx, ty, txt, col, k, sz); }
var STOM = gp(146, 78), GUTP = gp(92, 214), ESOP = [487, 440];
shot(14, still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + appear(at(u, 0, .5), cutAt({ milk: at(u, .4, d) }, t)) + cl(ESOP, 560, 330, "المريء", INK, at(u, .6, .5), 22); });
shot([14, 1], fly(CW, CB, 1.8), function (u, d, t) { return paper() + cutAt({ milk: 1, full: at(u, .2, d + 1) }, t) + (u > 1.9 ? cl(STOM, 420, 300, "المعدة", OLIVE, at(u, 1.9, .5), 15) : ""); });
shot([14, 2], still(CB[0], CB[1], CB[2]), function (u, d, t) { return paper() + cutAt({ milk: 1, full: .7, gut: at(u, 0, .6), cck: at(u, .3, 1) }, t) + cl(STOM, 420, 300, "المعدة", OLIVE, 1, 15) + cl(GUTP, 220, 500, "الأمعاء", OLIVE, at(u, .1, .5), 15); });
shot([14, 3], still(CB[0], CB[1], CB[2]), function (u, d, t) { var c = cw(CCKS[2]); return paper() + cutAt({ milk: 1, full: .7, gut: 1, cck: 1 }, t) + cl(GUTP, 220, 500, "الأمعاء", OLIVE, 1, 15) + chip("CCK", 240, 330, ORANGE, at(u, 0, .3), 16) + arrow(250, 342, c[0] - 6, c[1] - 6, ORANGE, 3, at(u, .3, .3)); });
// 15 · the hormone tells the brain «that's enough» and brings on sleep — up the vagus nerve, the brain glows, the eyes close
shot(15, fly(CB, CW, 1.8), function (u, d, t) { return paper() + cutAt({ milk: 1, full: .7, gut: 1, cck: 1, nerve: at(u, .2, 1.2), run: at(u, 1, .5) }, t) + cl(VAG[6], 140, 330, "العصب الحائر", "#8a6a12", at(u, .9, .5), 20); });
shot([15, 1], still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + cutAt({ milk: 1, full: .7, gut: 1, cck: 1, nerve: 1, run: 1, brain: at(u, .3, .8) }, t) + tag("كفاية كده", 160, 110, at(u, .5, .3), 24, ORANGE) + cl([800, 330], 540, 300, "المخ", INK, at(u, .1, .5), 22); });
shot([15, 2], still(CW[0], CW[1], CW[2]), function (u, d, t) { return paper() + cutAt({ milk: 1, full: .7, gut: 1, cck: 1, nerve: 1, run: 1, brain: 1, eyes: 1 - at(u, .1, .8) }, t) + tag("كفاية كده", 160, 110, 1, 24, ORANGE) + zz(cw([600, 180])[0], cw([600, 180])[1], t, at(u, .6, .4), 30); });
// 16 · and the milk carries tryptophan; the body makes the sleep hormones from it
shot(16, still(W0[0], W0[1], W0[2]), function (u, d, t) { return paper() + drop(320, 470, 170) + label(190, 520, 120, 690, "لبن", INK, at(u, .2, .5), 24); });
shot([16, 1], still(W0[0], W0[1], W0[2]), function (u, d, t) {
  var m = ""; [[260, 420, 10], [370, 500, 40], [300, 560, -20], [390, 400, 70]].forEach(function (q, i) { m += G("", trp(q[0], q[1] + 4 * Math.sin(t * 1.4 + i), 15, q[2] + 6 * Math.sin(t + i)), pop(at(u, i * .2, .4))); });
  return paper() + drop(320, 470, 170, null, m) + label(300, 560, 150, 700, "تريبتوفان", ORANGE, at(u, .6, .5), 24);
});
shot([16, 2], fly(W0, [320, 393, .8], 1.8), function (u, d, t) {
  var m = ""; [[260, 420, 10], [370, 500, 40], [300, 560, -20], [390, 400, 70]].forEach(function (q, i) { m += trp(q[0], q[1] + 4 * Math.sin(t * 1.4 + i), 15, q[2] + 6 * Math.sin(t + i)); });
  return paper() + drop(320, 470, 170, null, m) + label(300, 560, 150, 700, "تريبتوفان", ORANGE, 1, 24) + arrow(320, 130, 320, 40, ORANGE, 6, at(u, 1.6, .5)) + (u > 2 ? chip("هرمونات النوم", 320, -10, BLUE, at(u, 2, .3), 24) + moonC(470, -10, 22) : "");
});
shot([16, 3], still(320, 393, .8), function (u, d, t) {
  var m = ""; [[260, 420, 10], [370, 500, 40], [300, 560, -20], [390, 400, 70]].forEach(function (q, i) { m += trp(q[0], q[1] + 4 * Math.sin(t * 1.4 + i), 15, q[2] + 6 * Math.sin(t + i)); });
  return paper() + drop(320, 470, 170, null, m) + label(300, 560, 150, 700, "تريبتوفان", ORANGE, 1, 24) + arrow(320, 130, 320, 40, ORANGE, 6, 1) + chip("هرمونات النوم", 320, -10, BLUE, 1, 24) + moonC(470 + 3 * Math.sin(t), -10, 22) + zz(500, -40, t, 1, 26);
});
// 17 · one feed brings it all together: a hug, a calm rhythm, a sleep hormone — back to the mother, he falls asleep
function list3(u0, u, li) {   // the three checks, laid down one by one on the caption chunks of line 17
  var c = window.CHUNKS[17], l = LN[17], s = "", items = [["حضن", OLIVE], ["حركة هادية", BLUE], ["هرمون نوم", ORANGE]];
  var at3 = [l.start + (l.end - l.start) * c[2], l.start + (l.end - l.start) * c[2] + .6, l.start + (l.end - l.start) * c[3]];
  items.forEach(function (q, i) { var k = at(window.__t - at3[i], 0, .3); s += chip(q[0], 130, 120 + i * 62, q[1], k, 22) + check(250, 122 + i * 62, .55, at(window.__t - at3[i], .2, .4), q[1]); });
  return s;
}
shot(17, fly(NB, NW, 1.8), function (u, d, t) { return paper() + nurse({ eyes: 1 - .5 * at(u, 0, d) }, t) + list3(0, u); });
shot([17, 2], still(NW[0], NW[1], NW[2]), function (u, d, t) { return paper() + nurse({ eyes: .5 - .5 * at(u, 1.2, 1.2), mouth: u > 2 ? "sleep" : "suck" }, t) + list3(0, u) + zz(BH[0] + 30, BH[1] - 40, t, at(u, 2.2, .5), 22); });
// 18 · and you get sleepy too: oxytocin and prolactin calm you — fly in on her face
function hormDots(t, k) {   // oxytocin and prolactin: dots released from the head, running down her neck into the body
  var s = ""; for (var i = 0; i < 10; i++) { var p = (t * .45 + i / 10) % 1, sx = (hash(i) - .5) * 30; s += G("", C(MFACE[0] + sx * (1 - p) + (hash(i + 9) - .5) * 60 * p, MFACE[1] - 10 + p * 150, 3.6, ORANGE, .8), clamp(k) * Math.sin(p * Math.PI)); }
  return s;
}
shot(18, fly(NW, NM, 1.8), function (u, d, t) { return paper() + nurse({ eyes: 0, mouth: "sleep", momEyes: .75 - .45 * at(u, .4, d) }, t) + zz(BH[0] + 30, BH[1] - 40, t, 1, 22); });
shot([18, 2], still(NM[0], NM[1], NM[2]), function (u, d, t) { return paper() + nurse({ eyes: 0, mouth: "sleep", momEyes: .3, momMouth: "neutral" }, t) + hormDots(t, at(u, .1, .5)); });
shot([18, 3], still(NM[0], NM[1], NM[2]), function (u, d, t) {
  return paper() + nurse({ eyes: 0, mouth: "sleep", momEyes: .3, momMouth: u > 1.4 ? "yawn" : "neutral" }, t) + hormDots(t, 1) + chip("أوكسيتوسين", MFACE[0] - 68, MFACE[1] - 74, ORANGE, at(u, .1, .3), 10) + chip("برولاكتين", MFACE[0] + 70, MFACE[1] - 74, ORANGE, at(u, .6, .3), 10);
});
shot([18, 4], fly(NM, NW, 1.8), function (u, d, t) { return paper() + nurse({ eyes: 0, mouth: "sleep", momEyes: .2, momMouth: "smile" }, t) + zz(BH[0] + 30, BH[1] - 40, t, 1, 22) + zz(MFACE[0] + 40, MFACE[1] - 30, t + .7, at(u, .8, .5), 22); });
// 19 · many mums think that if he's asleep he's full. No.
shot(19, still(NW[0], NW[1], NW[2]), function (u, d, t) { return paper() + nurse({ eyes: 0, mouth: "sleep" }, t) + zz(BH[0] + 30, BH[1] - 40, t, 1, 22) + iconBox(530, 150, 170, glassG(0, -6, 1, .9) + T("شبع؟", 0, 74, 20, INK, 800), at(u, .9, .3)); });
shot([19, 2], still(NW[0], NW[1], NW[2]), function (u, d, t) { return paper() + nurse({ eyes: 0, mouth: "sleep" }, t) + zz(BH[0] + 30, BH[1] - 40, t, 1, 22) + iconBox(530, 150, 170, glassG(0, -6, 1, .9) + T("شبع؟", 0, 74, 20, INK, 800), 1) + check(600, 90, .7, at(u, .2, .4), MUTE); });
shot([19, 3], still(NW[0], NW[1], NW[2]), function (u, d, t) { return paper() + nurse({ eyes: 0, mouth: "sleep" }, t) + zz(BH[0] + 30, BH[1] - 40, t, 1, 22) + iconBox(530, 150, 170, glassG(0, -6, 1 - .6 * at(u, .2, .6), .9) + T("شبع؟", 0, 74, 20, INK, 800), 1) + cross(530, 150, 1.4, at(u, 0, .5)); });
// 20 · sometimes he falls asleep from tiredness before he's full, especially in the first weeks
shot(20, still(NW[0], NW[1], NW[2]), function (u, d, t) { return paper() + nurse({ eyes: 0, mouth: "sleep" }, t) + battery(110, 140, .15 + .05 * Math.sin(t * 3), 1.2) + T("تعبان", 110, 200, 22, ORANGE, 800) + iconBox(530, 150, 170, glassG(0, -6, .4, .9) + T("لسه", 0, 74, 20, ORANGE, 800), 1); });
shot([20, 2], still(NW[0], NW[1], NW[2]), function (u, d, t) {
  var cal = '<rect x="-48" y="-40" width="96" height="84" rx="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.2"/><rect x="-48" y="-40" width="96" height="20" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.2"/>' + T("الأسابيع الأولى", 0, 18, 13, INK, 800);
  return paper() + nurse({ eyes: 0, mouth: "sleep" }, t) + battery(110, 140, .15 + .05 * Math.sin(t * 3), 1.2) + T("تعبان", 110, 200, 22, ORANGE, 800) + iconBox(530, 150, 170, glassG(0, -6, .4, .9) + T("لسه", 0, 74, 20, ORANGE, 800), 1) + iconBox(110, 680, 150, cal, at(u, 0, .3));
});
// 21 · so if he wakes up hungry soon after, that's normal
shot(21, still(NW[0], NW[1], NW[2]), function (u, d, t) { return paper() + nurse({ eyes: 0, mouth: "sleep" }, t) + iconBox(530, 150, 170, clockI(0, -10, 54, u * 4), 1) + zz(BH[0] + 30, BH[1] - 40, t, 1 - at(u, 1.2, .3), 22); });
shot([21, 1], still(NW[0], NW[1], NW[2]), function (u, d, t) { return paper() + nurse({ eyes: .4, mouth: "cry", tears: at(u, .2, .4), brows: "worried", momMouth: "o" }, t) + wail(BH[0] + 24, BH[1] + 10, t, at(u, .1, .3)) + iconBox(530, 150, 170, glassG(0, -6, .1, .9) + T("جعان", 0, 74, 20, ORANGE, 800), at(u, 0, .3)); });
shot([21, 2], still(NW[0], NW[1], NW[2]), function (u, d, t) { return paper() + nurse({ eyes: 1, mouth: "suck" }, t) + chip("طبيعي", 530, 150, OLIVE, at(u, 0, .3), 30) + check(530, 230, 1, at(u, .3, .4), OLIVE); });
// 22 · bottom line: a hug like the womb, a calming suck, milk that brings the sleep hormone — numbered on the scene
shot(22, still(NW[0], NW[1], NW[2]), function (u, d, t) { return paper() + nurse({ eyes: .8, mouth: "suck" }, t); });
shot([22, 1], still(NW[0], NW[1], NW[2]), function (u, d, t) { return paper() + nurse({ eyes: .8, mouth: "suck" }, t) + callout("1", 170, 360, at(u, 0, .3), 22) + iconBox(110, 130, 170, miniBody(t), at(u, .2, .3)); });
shot([22, 2], still(NW[0], NW[1], NW[2]), function (u, d, t) { return paper() + nurse({ eyes: .5, mouth: "suck" }, t) + callout("1", 170, 360, 1, 22) + iconBox(110, 130, 170, miniBody(t), 1) + callout("2", BH[0] + 50, BH[1] + 30, at(u, 0, .3), 22) + iconBox(320, 100, 150, rhythm(-60, 60, 30, t, 1), at(u, .2, .3)); });
shot([22, 3], still(NW[0], NW[1], NW[2]), function (u, d, t) { return paper() + nurse({ eyes: .1, mouth: "sleep" }, t) + callout("1", 170, 360, 1, 22) + iconBox(110, 130, 170, miniBody(t), 1) + callout("2", BH[0] + 50, BH[1] + 30, 1, 22) + iconBox(320, 100, 150, rhythm(-60, 60, 30, t, 1), 1) + callout("3", 470, 330, at(u, 0, .3), 22) + iconBox(530, 130, 150, drop(-10, 20, 38) + moonC(34, -36, 16), at(u, .2, .3)) + zz(BH[0] + 30, BH[1] - 40, t, at(u, .8, .4), 22); });
// 23 · the oddest: night milk is not day milk — melatonin at night, five times less in the day
var DD = [180, 480], DN = [460, 480];
function dayNight(u, kN, kNd, kD, kDd, kBar, t) {
  var s = paper();
  s += G("", sun(DD[0], 150, 38, t) + drop(DD[0], DD[1], 105, null, melDots(DD[0], DD[1] - 10, 70, 3, t, kDd)) + T("لبن النهار", DD[0], 640, 26, INK, 800), kD);
  s += G("", '<circle cx="' + DN[0] + '" cy="150" r="60" fill="#2f3a4a" opacity=".12"/>' + moonC(DN[0] - 6, 150, 38) + drop(DN[0], DN[1], 105, "#eef2f5", melDots(DN[0], DN[1] - 10, 70, 15, t, kNd)) + T("لبن الليل", DN[0], 640, 26, BLUE, 800), kN);
  if (kBar > 0) s += R(DN[0] - 40, 720 - 60 * kBar, 80, 60 * kBar, BLUE, 2) + R(DD[0] - 40, 720 - 12 * kBar, 80, 12 * kBar, BLUE, 2) + '<path d="M60 720 H580" stroke="' + INK + '" stroke-width="2"/>';
  return s;
}
shot(23, still(W0[0], W0[1], W0[2]), function (u, d, t) { return dayNight(u, at(u, 0, .5), 0, 0, 0, 0, t); });
shot([23, 1], still(W0[0], W0[1], W0[2]), function (u, d, t) { return dayNight(u, 1, 0, at(u, 0, .5), 0, 0, t); });
shot([23, 2], still(W0[0], W0[1], W0[2]), function (u, d, t) { return dayNight(u, 1, at(u, .1, 1), 1, 0, 0, t) + label(DN[0] + 30, DN[1] - 30, 470, 290, "ميلاتونين", BLUE, at(u, 1, .5), 24); });
shot([23, 3], still(W0[0], W0[1], W0[2]), function (u, d, t) { return dayNight(u, 1, 1, 1, 0, 0, t) + label(DN[0] + 30, DN[1] - 30, 470, 290, "ميلاتونين", BLUE, 1, 24) + chip("هرمون النوم", DN[0], 250, BLUE, at(u, 0, .3), 22); });
shot([23, 4], still(W0[0], W0[1], W0[2]), function (u, d, t) { return dayNight(u, 1, 1, 1, at(u, .1, .6), 0, t) + chip("هرمون النوم", DN[0], 250, BLUE, 1, 22); });
shot([23, 5], still(W0[0], W0[1], W0[2]), function (u, d, t) {   // the bar chart: melatonin in night milk vs day milk (about 7.3 vs 1.5 pg/mL)
  var k = at(u, .1, 1), hN = 420 * k, hD = 84 * k, base = 650, s = paper();
  s += moonC(DN[0] - 6, 130, 36) + sun(DD[0], 130, 34, t);
  s += R(DN[0] - 70, base - hN, 140, hN, BLUE, 2.4, 4) + R(DD[0] - 70, base - hD, 140, hD, "#9fb8c9", 2.4, 4) + '<path d="M40 ' + base + ' H600" stroke="' + INK + '" stroke-width="2.4"/>';
  s += T("الليل", DN[0], base + 44, 28, BLUE, 800) + T("النهار", DD[0], base + 44, 28, INK, 800);
  s += G("", melDots(DN[0], base - hN / 2, 50, 10, t, 1), at(u, .6, .5)) + G("", N("×5", 300, 380, 80, ORANGE), at(u, 1, .4)) + arrow(DD[0] + 20, base - hD - 20, DN[0] - 80, base - hN + 40, ORANGE, 4, at(u, .8, .5));
  return s;
});
// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the mother feeding him. line 1: his eyes close, z's. line 2: off the breast he wakes and cries
  var l1 = LN[1], l2 = LN[2], cl = li >= 1 ? clamp((t - l1.start - .2) / .8) : 0, cry = li >= 2;
  var o = cry ? { eyes: .3, mouth: "cry", tears: clamp((t - l2.start) / .5), brows: "worried", momMouth: "o", lift: -8 } : { eyes: 1 - cl, mouth: cl > .8 ? "sleep" : "suck" };
  var s = '<g transform="translate(-12 -60) scale(.98)">' + nurse(o, t) + '</g>';
  if (li === 1) s += zz(BH[0] + 20, BH[1] - 120, t, clamp((t - l1.start - .8) / .4), 26);
  if (cry) s += '<g transform="translate(-12 -60) scale(.98)">' + wail(BH[0] + 24, BH[1] + 10, t, 1) + '</g>';
  return s;
};
SCENE.bumper = function (u, t) {
  return babyPic(120, 104, 190, 0) + zz(172, 50, t, 1, 18) + drop(34, 70, 18);
};
SCENE.outro = function (svg, u, t) {
  return G("translate(4 4) scale(.33)", BR.pregCut({})) + callout("1", 30, 40, ease(u / .3)) +
    babyPic(360, 130, 190, .6) + rhythm(220, 380, 250, t, 1) + callout("2", 230, 60, ease(u / .3 - .5)) +
    drop(510, 170, 58, null, melDots(510, 160, 36, 8, t, 1)) + moonC(570, 60, 20) + callout("3", 450, 60, ease(u / .3 - 1));
};
