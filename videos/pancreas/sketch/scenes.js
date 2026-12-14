window.CHUNKS = [[0.0, 0.3125, 0.625], [0.0, 0.4194], [0.0, 0.4107, 0.7143], [0.0, 0.6087], [0.0, 0.3571, 0.5893], [0.0, 0.4667], [0.0], [0.0, 0.137, 0.4247, 0.726], [0.0, 0.2653, 0.6939], [0.0, 0.5], [0.0, 0.5333], [0.0, 0.2069, 0.5172, 0.7759], [0.0, 0.2692, 0.6538], [0.0, 0.4038, 0.75], [0.0, 0.4423, 0.7115], [0.0, 0.2167, 0.5667], [0.0, 0.1944, 0.5417, 0.6806], [0.0, 0.4412, 0.8529], [0.0, 0.2195, 0.7805], [0.0, 0.172, 0.5054, 0.5484, 0.7849], [0.0], [0.0, 0.434, 0.7547], [0.0, 0.2955, 0.6591], [0.0, 0.3803, 0.6479], [0.0, 0.2143, 0.4143, 0.5714, 0.8], [0.0, 0.2576, 0.5909, 0.7424], [0.0], [0.0, 0.6304]];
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

// ── «البنكرياس» — shots. Drawings in draw.js (PN.*, traced from real pictures, see ../refs/SOURCES.md; review sheet
// ../review-drawings.png approved by the user), people from the shared person kit, the link hook from the shared hook.js.
// Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about.
var Z = PN;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function big(txt, x, y, k, sz, col) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', N(txt, 0, 0, sz || 110, col || ORANGE)); }
var MUTE = "#6d6a64", PURP = "#7d3d6c";
// recurring pieces
function panc(o) { return Z.pancreas(320, 380, .95, o); }
function body(t, o) { return Z.organs(320, 380, .82, o); }
function door(o) { return Z.cellDoor(320, 420, .9, o); }
function isl(o) { return Z.islet(320, 393, 1.2, o); }
function inset(cx, cy, r, inner, k) { if (k <= 0) return ""; var id = "in" + Math.round(cx) + Math.round(cy);
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(pop(k)) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 3) + '" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'); }

// 2 · «العضو ده هو البنكرياس… قاعد ورا المعدة، وطوله حوالي شبر»
shot(2, camPath([320, 393, 1], [[1.2, 1.8, [380, 420, 1.15]]]), function (u, d, t) { var g = at(u, .2, .8);
  return pp() + body(t, { stomach: 1, glow: g, dimOthers: .3 * g }) + label(470, 455, 470, 660, "البنكرياس", ORANGE, at(u, .4, .5), 26); });
shot([2, 1], still(380, 420, 1.15), function (u, d, t) { var k = at(u, .1, 1);
  return pp() + body(t, { stomach: 1 - .65 * k, glow: 1, dimOthers: .3 }) + label(470, 455, 470, 660, "البنكرياس", ORANGE, 1, 26) + label(560, 300, 470, 170, "المعدة", MUTE, at(u, .3, .5), 24); });
shot([2, 2], still(320, 393, 1), function (u, d, t) { var m = at(u, .3, 1);
  return pp() + Z.pancreas(320, 340, .95, { glow: .4 }) + '<path d="M140 560 H' + f(140 + 460 * m) + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M140 546 V574" stroke="' + INK + '" stroke-width="2.4"/>' + (m > .98 ? '<path d="M600 546 V574" stroke="' + INK + '" stroke-width="2.4"/>' : '') +
    chip("15 سم ≈ شبر", 370, 615, ORANGE, at(u, 1.2, .3), 24); }, { tr: "in" });
// 3 · «طب بيعمل إيه؟ شغلانتين»
shot(3, still(320, 393, 1), function (u, d, t) { return pp() + panc({ glow: .3 }) + q(320, 690, at(u, .1, .3)); });
shot([3, 1], still(320, 393, 1), function (u, d, t) { return pp() + panc({ glow: .3 }) + chip("1 عصارة", 190, 650, OLIVE, at(u, 0, .3), 26) + chip("2 إنسولين", 450, 650, ORANGE, at(u, .35, .3), 26); });
// 4 · the juice: the duct opens, juice runs to the duodenum; the acini; a litre and a half a day
shot(4, camPath([320, 393, 1], [[.9, 1.8, [330, 380, 1.35]]]), function (u, d, t) { return pp() + panc({ duct: at(u, .1, .5) > .5, flow: 1 }) + label(400, 300, 470, 130, "القناة", OLIVE, at(u, .4, .5), 24); }, { tr: "in" });
shot([4, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.acini(320, 400, 1.1, { flow: 1 }) + label(150, 410, 220, 110, "خلايا العصارة", PURP, at(u, .2, .5), 24) + label(320, 640, 470, 720, "العصارة", ORANGE, at(u, .6, .5), 24); }, { tr: "in" });
shot([4, 2], still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1.6);
  return pp() + Z.pancreas(200, 250, .45, { duct: 1, flow: 1 }) + Z.bottle(440, 440, .95, { fill: .05 + .9 * k, label: "1.5 لتر" }) + chip("كل يوم", 180, 520, OLIVE, at(u, .4, .3), 24) + Z.line([[280, 262], [370, 330]], ORANGE, 3, ' stroke-dasharray="7 6"'); }, { tr: "out" });
// 5 · «والتانية أهم: بيطلع الإنسولين» — islets appear, fly into one under the microscope
shot(5, still(320, 393, 1), function (u, d, t) { return pp() + panc({ islets: at(u, .1, .8) }) + chip("جزر صغيرة", 320, 650, ORANGE, at(u, .6, .3), 24); });
shot([5, 1], camPath([320, 393, .9], [[.0, 1.8, [320, 393, 1.05]]]), function (u, d, t) { return pp() + isl({ beta: at(u, .3, .8) }) + label(330, 370, 450, 700, "خلايا بيتا", ORANGE, at(u, .8, .5), 26); }, { tr: "in" });
// 6 · «طب الإنسولين ده إيه؟» — insulin leaves the beta cells
shot(6, still(320, 393, 1.05), function (u, d, t) { var s = "";
  for (var i = 0; i < 5; i++) { var p = ((t * .35 + i / 5) % 1); s += Z.insulin(330 + Math.cos(i * 1.3) * p * 260, 393 + Math.sin(i * 1.3) * p * 260, 18, t * 40 + i * 70); }
  return pp() + isl({ beta: 1 }) + s + q(520, 220, at(u, .3, .3), 120); });
// 7 · sugar in the blood… insulin the key… lets it into the cell
shot(7, still(320, 393, 1), function (u, d, t) { return pp() + Z.plate(320, 300, 1.3) + Z.line([[320, 370], [320, 470]], ORANGE, 4) + '<path d="M306 466 L320 490 L334 466 Z" fill="' + ORANGE + '"/>' + chip("بتاكل", 320, 560, OLIVE, at(u, .1, .3), 26); });
shot([7, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.bloodVessel(320, 393, .95, { sugar: at(u, 0, 1) * .6 }) + label(250, 360, 160, 140, "سكر", BLUE, at(u, .4, .5), 26) + label(400, 420, 500, 650, "كرات دم حمرا", MUTE, at(u, .8, .5), 22); }, { tr: "fade" });
shot([7, 2], camPath([320, 393, 1], [[.6, 1.8, [230, 330, 1.35]]]), function (u, d, t) { return pp() + door({ dock: at(u, .1, 1.2), sugar: .6 }) + label(194, 296, 100, 110, "الإنسولين", ORANGE, at(u, .9, .5), 24) + inset(520, 130, 80, Z.key(520, 130, .55, -20), at(u, .3, .3)); }, { tr: "fade" });
shot([7, 3], fly([230, 330, 1.35], [320, 393, 1], 1.8), function (u, d, t) { return pp() + door({ dock: 1, open: at(u, .2, .8), sugar: .6 }) + label(419, 400, 520, 120, "الباب اتفتح", OLIVE, at(u, .8, .5), 24) + label(350, 600, 480, 720, "السكر جوه الخلية", BLUE, at(u, 1.4, .5), 22); });
// 8 · like a delivery: nobody opens the door, the food stays outside
shot(8, still(320, 393, 1), function (u, d, t) { return pp() + Z.doorScene(320, 470, .95, {}); }, { tr: "fade" });
shot([8, 1], camPath([320, 393, 1], [[.1, 1.8, [250, 330, 1.3]]]), function (u, d, t) { return pp() + Z.doorScene(320, 470, .95, { wait: 1 }) + cross(200, 260, 1.1, at(u, .9, .5)); });
shot([8, 2], fly([250, 330, 1.3], [320, 393, 1], 1.8), function (u, d, t) { return pp() + door({ dock: 0, open: 0, sugar: 1 }) + chip("السكر برة", 320, 120, ORANGE, at(u, .8, .3), 26); }, { tr: "fade" });
// 9 · the link hook: blur, phone, tap
function doorBg(t) { return door({ dock: 1, open: 1, sugar: .6 }); }
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(doorBg(t), u, { phase: "in" }); });
// 10 · back to the pancreas. «طب بيتعب إزاي؟»
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(panc({ glow: .2 }), u, { phase: "out" }); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + panc({ glow: .2 }) + q(320, 690, at(u, .1, .3)); });
// 11 · every time you eat, even a biscuit, the pancreas releases insulin
shot(11, still(320, 393, 1), function (u, d, t) { return pp() + Z.plate(320, 393, 1.6) + chip("وجبة", 320, 560, OLIVE, at(u, .1, .3), 26); }, { tr: "fade" });
shot([11, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.biscuit(320, 393, 1.6 + .05 * at(u, 0, d), { bite: at(u, .3, .2) > .5 }) + chip("بسكوتة", 320, 600, ORANGE, at(u, .2, .3), 26); });
shot([11, 2], still(320, 393, 1.05), function (u, d, t) { var s = ""; for (var i = 0; i < 6; i++) { var p = ((t * .4 + i / 6) % 1); s += Z.insulin(330 + Math.cos(i) * p * 280, 393 + Math.sin(i) * p * 280, 18, t * 40 + i * 60); }
  return pp() + isl({ beta: 1 }) + s + chip("إنسولين", 320, 90, ORANGE, at(u, .2, .3), 26); }, { tr: "fade" });
// 12 · eating every little while, sugar and starch: the clock runs, snacks pile up, the line climbs
function snackClock(t, u) { var h = 8 + (u * 3) % 12; return Z.clock(320, 190, .95, Math.floor(h), (h % 1) * 60); }
shot(12, still(320, 393, 1), function (u, d, t) { var s = ""; for (var i = 0; i < 5; i++) s += G("", Z.biscuit(110 + i * 105, 520 + (i % 2) * 70, .5), at(u, .2 + i * .3, .3));
  return pp() + snackClock(t, u) + s; }, { tr: "fade" });
shot([12, 1], still(320, 393, 1), function (u, d, t) { return pp() + snackClock(t, u + 2) + Z.insulinChart(60, 400, 520, 280, "snack", at(u, 0, d + .4)) + T("الإنسولين", 120, 390, 22, ORANGE, 800); });
shot([12, 2], still(320, 393, 1), function (u, d, t) { return pp() + snackClock(t, u + 4) + Z.insulinChart(60, 400, 520, 280, "snack", 1) + T("الإنسولين", 120, 390, 22, ORANGE, 800) + chip("سكر ونشويات", 430, 330, BLUE, at(u, .2, .3), 22); });
// 13 · insulin stays high; the cells get fed up and stop listening
shot(13, still(320, 393, 1), function (u, d, t) { return pp() + Z.insulinChart(60, 200, 520, 380, "snack", 1) + chip("عالي طول اليوم", 320, 660, ORANGE, at(u, .1, .3), 26); });
shot([13, 1], still(320, 393, 1), function (u, d, t) { return pp() + door({ resist: at(u, 0, .8), sugar: 1 }) + label(194, 296, 120, 700, "مستقبل زهقان", MUTE, at(u, .6, .5), 22); }, { tr: "fade" });
shot([13, 2], camPath([320, 393, 1], [[.0, 1.8, [230, 330, 1.4]]]), function (u, d, t) { return pp() + door({ resist: 1, sugar: 1 }) + cross(194, 260, .9, at(u, 1.2, .5)); });
// 14 · the pancreas pushes more and more… like a pump motor that never cools
shot(14, fly([320, 393, 1.05], [320, 393, 1.3], 1.8), function (u, d, t) { var s = ""; for (var i = 0; i < 10; i++) { var p = ((t * .7 + i / 10) % 1); s += Z.insulin(330 + Math.cos(i * 2.1) * p * 300, 393 + Math.sin(i * 2.1) * p * 300, 18, t * 60 + i * 40); }
  return pp() + isl({ beta: 1 }) + s + chip("أكتر… وأكتر", 320, 90, ORANGE, at(u, .3, .3), 26); }, { tr: "fade" });
shot([14, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.pump(320, 420, 1.05, { hot: at(u, .1, 1.2) }); }, { tr: "fade" });
shot([14, 2], camPath([320, 393, 1], [[.1, 1.8, [260, 380, 1.3]]]), function (u, d, t) { return pp() + Z.pump(320, 420, 1.05, { hot: 1 }) + chip("سخن", 320, 640, ORANGE, at(u, .5, .3), 26); });
// 15 · until it wears out, sugar rises: type 2 diabetes
shot(15, still(320, 393, 1), function (u, d, t) { return pp() + panc({ tired: at(u, .1, 1.2), islets: .6 }); }, { tr: "fade" });
shot([15, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.bloodVessel(320, 393, .95, { sugar: .4 + .6 * at(u, .1, 1.2) }) + chip("السكر عالي", 320, 120, ORANGE, at(u, .4, .3), 26); }, { tr: "fade" });
shot([15, 2], camPath([320, 393, 1], [[.2, 1.8, [320, 393, .8]]]), function (u, d, t) { return pp() + Z.bloodVessel(320, 393, .95, { sugar: 1 }) + tag("السكر من النوع التاني", 320, 690, at(u, .2, .3), 30, ORANGE); });
// 16 · high sugar slowly damages the arteries… the clot risk doubles
shot(16, still(320, 393, 1), function (u, d, t) { return pp() + Z.bloodVessel(320, 393, .95, { sugar: 1, sticky: at(u, .1, 1) }) + label(420, 270, 500, 110, "السكر لازق في الجدار", ORANGE, at(u, .6, .5), 22); });
shot([16, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.artery(320, 400, .9, { plaque: at(u, .1, 1.4), sticky: 1 }) + label(320, 300, 420, 110, "ترسيب", "#b38a1e", at(u, 1, .5), 24); }, { tr: "fade" });
shot([16, 2], still(320, 400, .9), function (u, d, t) { return pp() + Z.artery(320, 400, .9, { plaque: 1, sticky: 1, clot: at(u, .1, 1.2) }); }, { tr: "in" });
shot([16, 3], fly([320, 400, .9], [320, 393, 1], 1.8), function (u, d, t) { return pp() + Z.artery(320, 400, .9, { plaque: 1, clot: 1, sticky: 1 }) + label(380, 420, 520, 650, "جلطة", ORANGE, at(u, .1, .5), 26) + big("×2", 150, 700, at(u, .6, 1), 90); });
// 17 · silently, for years: the man with the see-through belly and the hourglass
shot(17, still(320, 393, 1), function (u, d, t) { var M = Z.man(260, 760, 1.6, { xray: at(u, .1, .6), glow: 1, dimOthers: .2, face: { mouth: "smile" } }); return pp() + M.svg + Z.hourglass(540, 560, .5, { k: (u * .2) % 1 }); }, { tr: "fade" });
shot([17, 1], camPath([320, 393, 1], [[.0, 1.8, [520, 540, 1.6]]]), function (u, d, t) { var M = Z.man(260, 760, 1.6, { xray: 1, glow: 1, dimOthers: .2, face: { mouth: "smile" } });
  return pp() + M.svg + Z.hourglass(540, 560, .5, { k: .3 + (u * .25) % .7, fast: 1 }) + chip("سنين", 540, 380, ORANGE, at(u, 1, .3), 22); });
// 18 · in Egypt, about 1 in 5 adults has diabetes
shot(18, still(320, 393, 1), function (u, d, t) { return pp() + Z.egypt(330, 360, .9) ; }, { tr: "fade" });
shot([18, 1], still(320, 393, 1), function (u, d, t) { var k = at(u, .6, .5); return pp() + G("", Z.egypt(330, 250, .5), 1) + G("", Z.crowd(320, 540, 1, k > .5 ? 2 : -1), at(u, 0, .4)) + big("1 / 5", 320, 772, at(u, .9, .4), 54); });
shot([18, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.egypt(330, 250, .5) + Z.crowd(320, 540, 1, 2, { dim: 1 }) + big("1 / 5", 320, 772, 1, 54) + chip("عنده سكر", 330, 330, ORANGE, at(u, .1, .3), 24); });
// 19 · the myth: not only sweets — no — a paunch and long sitting
function sweets() { return Z.biscuit(200, 330, .9) + Z.biscuit(420, 300, .7, { bite: 1 }) + Z.biscuit(330, 470, .8); }
shot(19, still(320, 393, 1), function (u, d, t) { return pp() + sweets() + chip("حلويات", 320, 640, MUTE, at(u, .1, .3), 26); }, { tr: "fade" });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return pp() + sweets() + chip("حلويات", 320, 640, MUTE, 1, 26) + cross(320, 400, 2.4, at(u, 0, .5)); });
shot([19, 3], camPath([320, 393, 1], [[.4, 1.8, [320, 520, 1.35]]]), function (u, d, t) { return pp() + Z.couch(320, 700, 1.25, { belly: 1 }) + Z.clock(520, 140, .55, 11 + Math.floor(u * 2), (u * 120) % 60) + label(320, 545, 150, 430, "الكرش", ORANGE, at(u, .3, .5), 26); }, { tr: "fade" });
shot([19, 4], fly([320, 520, 1.35], [320, 393, 1], 1.8), function (u, d, t) { return pp() + Z.couch(320, 700, 1.25, { belly: 1 }) + Z.clock(520, 140, .55, 3, 10) + chip("قعدة طويلة", 470, 280, ORANGE, at(u, .3, .3), 24); });
// 20 · «طب تريّحه إزاي؟»
shot(20, still(320, 393, 1), function (u, d, t) { return pp() + panc({ glow: .35 }) + q(320, 690, at(u, .1, .3)); }, { tr: "fade" });
// 21 · meals at fixed times, 3–4 hours apart, no snacks between
shot(21, still(320, 393, 1), function (u, d, t) { var h = [8, 14, 20][Math.min(2, Math.floor(u / .6))];
  return pp() + Z.clock(320, 190, 1.0, h, 0) + Z.plate(160, 480, .8) + G("", Z.plate(480, 480, .8), at(u, .6, .3)) + G("", Z.plate(320, 620, .8), at(u, 1.2, .3)); }, { tr: "fade" });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.insulinChart(60, 260, 520, 330, "meals", at(u, 0, d + .3)) + chip("3–4 ساعات", 320, 660, OLIVE, at(u, .5, .3), 26); });
shot([21, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.insulinChart(60, 260, 520, 330, "meals", 1) + Z.biscuit(500, 160, .55) + cross(500, 160, 1.2, at(u, .1, .5)) + chip("من غير تسالي", 280, 660, ORANGE, at(u, .3, .3), 26); });
// 22 · an early dinner, the stomach empty 12 hours at night
shot(22, still(320, 393, 1), function (u, d, t) { return pp() + Z.clock(320, 230, 1.15, 7, 0) + Z.plate(320, 560, 1.0) + chip("عشا بدري", 320, 690, OLIVE, at(u, .2, .3), 26); }, { tr: "fade" });
shot([22, 1], still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1.5), h = 8 + 12 * k; return pp() + Z.moon(140, 140, .8) + Z.clock(330, 400, 1.6, Math.floor(h) % 12, (h % 1) * 60, { arc: [8, 8 + 11.99 * k], arcCol: BLUE }); });
shot([22, 2], camPath([320, 393, 1], [[.1, 1.8, [330, 400, 1.2]]]), function (u, d, t) { return pp() + Z.moon(140, 140, .8) + Z.clock(330, 400, 1.6, 8, 0, { arc: [8, 7.99], arcCol: BLUE }) + big("12", 330, 700, at(u, .3, .5), 80, BLUE) + T("ساعة", 420, 700, 30, BLUE, 800); });
// 23 · walk 10 minutes after eating: the muscles pull the sugar in
shot(23, still(320, 393, 1), function (u, d, t) { return pp() + Z.walker(320, 720, 1.55, {}) + chip("10 دقايق", 470, 160, OLIVE, at(u, .2, .3), 26); }, { tr: "fade" });
shot([23, 1], camPath([320, 393, 1], [[.0, 1.8, [300, 520, 1.5]]]), function (u, d, t) { return pp() + Z.walker(320, 720, 1.55, { muscle: at(u, .4, .6) }) + label(300, 520, 470, 360, "العضلة بتسحب السكر", OLIVE, at(u, 1.2, .5), 22); });
shot([23, 2], fly([300, 520, 1.5], [320, 393, 1], 1.8), function (u, d, t) { return pp() + panc({ glow: .25 }) + check(320, 650, 1.2, at(u, .8, .6), OLIVE) + chip("مرتاح", 450, 650, OLIVE, at(u, 1.1, .3), 24); }, { tr: "fade" });
// 24 · the recap: four ticks over the resting pancreas
var TIPS = [["مواعيد ثابتة", OLIVE], ["تسالي أقل", ORANGE], ["ليل من غير أكل", BLUE], ["رجلين بتتحرك", OLIVE]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k < i || (k === i)) s += chip(TIPS[k][0], 350, 470 + k * 70, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 24) + check(170, 470 + k * 70, .5, k === i ? at(u0, .2, .5) : 1, INK); return s; }
shot(24, still(320, 393, 1), function (u, d, t) { return pp() + Z.pancreas(320, 230, .7, { glow: .3 }); }, { tr: "fade" });
for (var ti = 0; ti < 4; ti++) (function (i) { shot([24, i + 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.pancreas(320, 230, .7, { glow: .3 }) + tips(i, u); }); })(ti);
// 25 · the oddest: the part that makes insulin is under 2 % of the pancreas
shot(25, still(320, 393, 1), function (u, d, t) { return pp() + panc({ islets: .3 }); }, { tr: "fade" });
shot([25, 1], camPath([320, 393, 1], [[.0, 1.8, [320, 380, 1.15]]]), function (u, d, t) { return pp() + panc({ islets: at(u, .1, 1) }) + chip("جزر الإنسولين", 320, 120, ORANGE, at(u, .8, .3), 24); });
shot([25, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.pancreas(320, 300, .9, { islets: 1 }) + big("2%", 320, 660, at(u, .1, .5), 150); }, { tr: "out" });
shot([25, 3], still(320, 393, 1), function (u, d, t) { return pp() + Z.pancreas(320, 300, .9, { islets: 1 }) + big("2%", 320, 660, 1, 150) + chip("بس!", 500, 560, OLIVE, at(u, .1, .3), 26); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // the hook: the man stares at his older self in the mirror; his belly opens on a glowing pancreas; the sand runs twice as fast
  var l0 = LN[0], u = t - l0.start, x = clamp(u / 1.2), s = Z.DEFS;
  var M2 = Z.man(462, 650, 1.5, { old: 1, head: { turn: -.25 } });
  var M1 = Z.man(175, 700, 1.95, { xray: x, glow: x, dimOthers: .15, head: { turn: .3 }, face: { look: [.8, 0], brows: "raised", mouth: u > 1 ? "o" : "neutral" } });
  s += Z.mirror(462, 320, 262, 600, M2.svg) + M1.svg + Z.hourglass(555, 560, .34, { k: (t * .35) % 1, fast: 1 });
  if (x > .3) s += label(175, 585, 150, 250, "البنكرياس", ORANGE, clamp((u - .6) / .5), 30);
  s += G('translate(555 410) scale(' + f(pop(clamp((u - 1.2) / .5))) + ')', '<rect x="-34" y="-24" width="68" height="44" rx="8" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>' + N("×2", 0, 12, 30, "#fbf8f1"));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.pancreas(90, 110, .26, { glow: .5 + .5 * Math.sin(t * 3) }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.pancreas(110, 150, .3, { duct: 1, flow: 1 }) + Z.insulin(250, 140, 26, t * 30) + Z.cellDoor(380, 150, .28, { dock: 1, open: 1, sugar: .4 }) + Z.artery(530, 150, .2, { plaque: 1, clot: 1 }) +
    callout("1", 50, 50, ease(u / .3)) + callout("2", 250, 60, ease(u / .3 - .5)) + callout("3", 380, 40, ease(u / .3 - 1)) + callout("4", 540, 60, ease(u / .3 - 1.5));
};
