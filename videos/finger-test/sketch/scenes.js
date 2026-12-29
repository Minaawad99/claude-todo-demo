window.CHUNKS = [[0.0, 0.5757, 0.803], [0.0, 0.8369], [0.0, 0.3793], [0.0, 0.4898], [0.0, 0.726], [0.0, 0.645], [0.0, 0.2024, 0.5198, 0.7817], [0.0, 0.4359], [0.0, 0.3636, 0.6364], [0.0], [0.0, 0.4359, 0.7308], [0.0, 0.2876, 0.7714], [0.0], [0.0, 0.5531], [0.0, 0.5841], [0.0, 0.5594], [0.0], [0.0, 0.5], [0.0, 0.3522, 0.6981, 0.8729], [0.0, 0.6957], [0.0, 0.3259, 0.6102], [0.0, 0.5048], [0.0, 0.6316], [0.0], [0.0, 0.3465, 0.619], [0.0, 0.0739, 0.4523, 0.7108], [0.0], [0.0, 0.6304]];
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

// ── «المس صوابعك» — shots. The drawings are the approved review sheet (panels.js), now moving. Hands: touch3d.js with the four touches
// measured in real clips (tap_motion.js); people: MOCAP clips measured from real videos (docShow, holdElbow, rubArmsCold, foreheadHand,
// worryHands, raiseHand); the drummer: DRUM, his median strike. Sources: ../refs/SOURCES.md. Everything is already shaded: data-flat.
var DF = HAND.DEFS + ANAT.DEFS, W = [320, 393, 1], MEMO = {};
function memo(k, fn) { return MEMO[k] || (MEMO[k] = fn()); }
function S0(svg) { return paper() + DF + '<g data-flat="1">' + svg + '</g>'; }
function S1(svg) { return DF + '<g data-flat="1">' + svg + '</g>'; }
function A0(k, svg) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? svg : '<g opacity="' + k.toFixed(3) + '">' + svg + '</g>'; }
function at0(x, y, s, svg, r) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + (+s).toFixed(4) + ')' + (r ? ' rotate(' + f(r) + ')' : '') + '">' + svg + '</g>'; }
function P0(x, y, k, svg) { k = pop(k); return k <= 0 ? "" : k === 1 ? svg : '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + k.toFixed(4) + ') translate(' + f(-x) + ' ' + f(-y) + ')">' + svg + '</g>'; }   // pops in round (x, y)
function ct(i, k) { return startOf([i, k]); }                                                        // when chunk k of line i starts
function tag0(x, y, t, col, cw, sz, h) { var w = t.length * cw + 28; return '<rect x="' + f(x - w / 2) + '" y="' + f(y - h / 2) + '" width="' + f(w) + '" height="' + h + '" rx="8" fill="' + (col || BLK) + '"/><text x="' + f(x) + '" y="' + f(y + sz * .32) + '" text-anchor="middle" style="font:800 ' + sz + 'px \'Noto Sans Arabic\';fill:#fbf8f1">\u200f' + t + '\u200f</text>'; }
function chip(x, y, t, col, k) { return P0(x, y, k == null ? 1 : k, tag0(x, y, t, col, 14.4, 25, 44)); }
function lab(px, py, lx, ly, t, col, k) { k = k == null ? 1 : k; if (k <= 0) return ""; var w = t.length * 13.4 + 28, ax = lx < px ? lx + w / 2 : lx - w / 2, q = ease(k / .3), ex = px + (ax - px) * q, ey = py + (ly - py) * q;
  return '<path d="M' + f(px) + ' ' + f(py) + 'L' + f(ex) + ' ' + f(ey) + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="M' + f(px) + ' ' + f(py) + 'L' + f(ex) + ' ' + f(ey) + '" stroke="' + BLK + '" stroke-width="1.8"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="5" fill="' + BLK + '" stroke="#fff" stroke-width="1.5"/>' + P0(lx, ly, k - .18, tag0(lx, ly, t, col, 13.4, 22, 38)); }

// ── the 3D hand inside a drawing: each picture is drawn once into its own canvas, and put in place after the page's SVG is written ──
var GLC = document.createElement("canvas"), READY = 0, HC = new Map(), FRAME = 0; GLC.width = GLC.height = 64; window.NEEDS_3D = 1;
TOUCH3D.init(GLC).then(function () { READY = 1; window.READY_3D = 1; if (window.renderAt) window.renderAt(window.__t || 0); });
function H3(o) { var w = o.w || 640, h = o.h || 786, k = o.k || 1.6, x = o.x || 0, y = o.y || 0, fl = o.flip, pose = typeof o.p === "string" ? TOUCH[o.p] : o.p, cm = Object.assign({ az: 0, el: 2, d: 6.4, look: [0, .45, -.1] }, o.cam || {}), R1 = function (q, v) { return typeof v === "number" ? Math.round(v * 40) / 40 : v; };
  var key = JSON.stringify([w, h, k, o.dress === 0 ? 0 : 1, pose, cm, o.glow || 0], R1), e = HC.get(key);
  if (!READY) return { svg: "", at: function () { return [x + w / 2, y + h / 2]; } };
  if (!e) { TOUCH3D.size(Math.round(w * k), Math.round(h * k)); TOUCH3D.dressed(o.dress !== 0); TOUCH3D.draw({ p: pose, cam: cm, glow: o.glow }); var c = HC.size > 14 ? HC.get(HC.keys().next().value).c : document.createElement("canvas"); if (HC.size > 14) HC.delete(HC.keys().next().value);
    c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext("2d").drawImage(GLC, 0, 0); e = { c: c, P: {} }; ["thumb", "index", "middle", "ring", "little"].forEach(function (n) { e.P[n] = [0, 1, 2, 3].map(function (j) { return TOUCH3D.at(n, j); }); }); }
  HC.delete(key); HC.set(key, e); var id = "h" + (e.id || (e.id = ++H3.n)); H3.by[id] = e;
  return { svg: '<g transform="translate(' + f(x + (fl ? w : 0)) + ' ' + f(y) + ') scale(' + (fl ? -1 : 1) + ' 1)"' + (o.sh === 0 ? '' : ' style="filter:drop-shadow(' + (fl ? -9 : 9) + 'px 13px 11px rgba(42,32,22,.38))"') + '><foreignObject width="' + w + '" height="' + h + '"><div data-h3="' + id + '" style="width:' + w + 'px;height:' + h + 'px"></div></foreignObject></g>',
    at: function (n, j) { var q = e.P[n][j]; return [x + (fl ? 1 - q[0] : q[0]) * w, y + q[1] * h]; } }; }
H3.n = 0; H3.by = {};
function hydrate() { var L = document.querySelectorAll("[data-h3]"), i; FRAME++; for (i = 0; i < L.length; i++) { var e = H3.by[L[i].getAttribute("data-h3")]; if (!e) continue; var c = e.c; if (e.fr === FRAME) { c = document.createElement("canvas"); c.width = e.c.width; c.height = e.c.height; c.getContext("2d").drawImage(e.c, 0, 0); } e.fr = FRAME; c.style.cssText = "display:block;" + L[i].style.cssText; L[i].replaceWith(c); }
  if (H3.n % 200 === 0) for (var k in H3.by) if (H3.by[k].fr !== FRAME) delete H3.by[k]; }
(function () { var fn; Object.defineProperty(window, "renderAt", { configurable: true, get: function () { return fn; }, set: function (g) { fn = function (t) { window.__t = t; g(t); hydrate(); }; } }); })();

// ── small moving things ──
function along(Q, s) { var L = [0], k; for (k = 1; k < Q.length; k++) L.push(L[k - 1] + Math.hypot(Q[k][0] - Q[k - 1][0], Q[k][1] - Q[k - 1][1])); var d = clamp(s) * L[L.length - 1]; for (k = 1; k < Q.length - 1 && L[k] < d; k++); var u = (d - L[k - 1]) / (L[k] - L[k - 1]); return [Q[k - 1][0] + (Q[k][0] - Q[k - 1][0]) * u, Q[k - 1][1] + (Q[k][1] - Q[k - 1][1]) * u]; }
function pulse(Q, s, r) { if (s < 0 || s > 1) return ""; var o = "", k, q = along(Q, s); for (k = 3; k >= 0; k--) { var p = along(Q, s - k * .035); o += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(r * (1 - k * .2)) + '" fill="#fff6cf" opacity="' + (1 - k * .24).toFixed(2) + '"/>'; } return '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(r * 4.4) + '" fill="url(#fglow)"/>' + o; }
function smooth(Q, n) { var o = [], i, j; n = n || 8; for (i = 0; i < Q.length - 1; i++) { var a = Q[Math.max(0, i - 1)], b = Q[i], c = Q[i + 1], d = Q[Math.min(Q.length - 1, i + 2)]; for (j = 0; j < n; j++) { var t = j / n, g = function (z) { return .5 * (2 * b[z] + (c[z] - a[z]) * t + (2 * a[z] - 5 * b[z] + 4 * c[z] - d[z]) * t * t + (3 * b[z] - a[z] - 3 * c[z] + d[z]) * t * t * t); }; o.push([g(0), g(1)]); } } o.push(Q[Q.length - 1]); return o; }
function wire(id, Q, w, t, per, on) { var S = MEMO["s" + id] || (MEMO["s" + id] = smooth(Q)); return memo(id, function () { return nerve(Q, w); }) + (on === 0 ? "" : pulse(S, (t % per) / per * 1.25, w * .8)); }   // a nerve with the order running down it
function hitFx(c, T, r, n) { var h = T.n ? clamp(1 - T.since / .26) : 0, s = "", i; if (h <= 0) return ""; s = A0(h * 1.6, tick(c[0], c[1], r + r * .6 * (1 - h), -80 + T.n * 17, 80 + T.n * 17, n || 9)); for (i = 0; i < 6; i++) { var g = T.n * 2.4 + i * 1.05, R_ = r * 1.45 + (1 - h) * r * (1.2 + HAND.rnd(i + T.n)); s += A0(h, star4(c[0] + R_ * Math.cos(g), c[1] + R_ * Math.sin(g), r * (.12 + .2 * HAND.rnd(i + T.n * 3)), i % 3 ? "#ffd23e" : "#fff6cf")); } return s; }
// a hand doing the test: o = H3's place and camera + rate, amp, t0. Gives the picture, the touch point and the marks round it
function tapper(t, o) { var T = TAPS.at(t, { rate: o.rate || 3, t0: o.t0 == null ? .3 : o.t0, amp: o.amp }), hit = T.n ? clamp(1 - T.since / .26) : 0, gl = {}; if (T.n && T.since < .16 && !o.noglow) { gl[T.last] = +(.7 * (1 - T.since / .16)).toFixed(1); gl.thumb = +(gl[T.last] * .7).toFixed(1); }
  var az = (o.cam.az || 0) + (o.follow === 0 ? 0 : (T.az + 4) * .55), h = H3(Object.assign({}, o, { p: o.pose ? o.pose(T.p) : T.p, glow: gl, cam: Object.assign({}, o.cam, { az: az }) })), a = h.at("thumb", 3), b = h.at(T.last || "index", 3), c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  return { svg: h.svg, T: T, hit: hit, c: c, at: h.at, back: glow(f(c[0]), f(c[1]), f((o.gr || 150) * (1 + .35 * hit)), (.6 + .4 * hit).toFixed(2)), fx: hitFx(c, T, o.r || 44) }; }
// the recorder paper running under its pen, in step with a hand that taps `rate` times a second (46 px a tap)
function strip(id, kind, x, y, w, h, t, rate, col, len) { var id2 = "sr" + id + (++BN); return '<rect x="' + (x + 6) + '" y="' + (y + 9) + '" width="' + w + '" height="' + h + '" fill="#2a2016" opacity=".28"/><clipPath id="' + id2 + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/></clipPath><g clip-path="url(#' + id2 + ')">' + at0(x - Math.max(0, t) * 46 * rate, y, 1, memo("strip" + id, function () { return T2.taps(kind, w + (len || 900), h, { col: col }); })) + '</g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + BLK + '" stroke-width="3.6"/>'; }
var BR = function () { return memo("brain", function () { return TH.brain({ strip: 1 }); }); }, SAG = function () { return memo("sag", function () { return PLATE.sag({ hi: ["cbl", "cbl2"], dim: 1 }); }); }, COR = function () { return memo("cor", function () { return PLATE.cor({}); }); }, CORB = function () { return memo("corb", function () { return PLATE.cor({ hi: ["cau", "put", "pal"], dim: 1 }); }); }, ROADS = function (arm) { return memo("road" + arm, function () { return T2.road({ arm: arm }); }); };
var ROADQ = smooth(T2.ROAD), ROADT = smooth(T2.ROAD.slice(0, 15));
function zapk(Q, w, k) { return A0(k, TH.zap(Q, w)); }
function breathe(t, w) { return .5 + .5 * Math.sin(t * (w || 5)); }
function brainLens(x, y, r, hit, id) { return memo("bl" + id, function () { return inside(x, y, r, BB, TH.brain({ strip: 1 })); }) + zapk([[x + r * .12, y - r * .59], [x + r * .245, y - r * .39], [x + r * .08, y - r * .22], [x + r * .18, y]], r * .062, .2 + .8 * hit); }
function mix2(a, b, k) { return S1(a) + A0(k, b); }

// ── the hook card: a full scene in the big window (world 640 x 712), the hand really tapping ──
var HNV = [[104, 210], [88, 300], [140, 410], [214, 530], [300, 720]], HTOP = { index: [566, 214], middle: [398, 34], ring: [276, 60], little: [196, 196] };
function hookScene(t, stopAt) { var tt = Math.min(t, stopAt), o = { x: 62, y: -6, w: 600, h: 812, cam: { az: -7, el: 2, d: 7.3, look: [-.03, .56, -.1], roll: 3 }, r: 60, gr: 250, t0: .3, rate: 3 }, h = tapper(tt, o), T = h.T, i, m = "", c = h.c;
  if (t > stopAt) { var k = clamp((t - stopAt) / .22), q = H3(Object.assign({}, o, { p: TOUCH3D.mix(T.p, TOUCH.open, ease(k)), cam: Object.assign({}, o.cam, { az: -7 + (T.az + 4) * .55 * (1 - ease(k)) }) })); h.svg = q.svg; h.fx = ""; h.hit = 0; }
  for (i = 0; i < T.n; i++) { var gr = Math.floor(i / 5), z = i % 5, x = 466 + (gr % 3) * 54, y = 596 + Math.floor(gr / 3) * 0; m += z < 4 ? 'M' + (x + z * 10) + ' ' + y + 'v36' : 'M' + (x - 6) + ' ' + (y + 31) + 'L' + (x + 37) + ' ' + (y + 5); }
  return '<rect x="-60" y="-60" width="800" height="900" fill="#f1e4c6"/><g transform="rotate(' + f(t * 5) + ' 400 330)">' + memo("hr", function () { return rays(400, 330, 40, "#e2a94e", .5, 30) + rays(400, 330, 90, "#fff3cf", .34, 60); }) + '</g>' + h.back + (h.hit ? '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f(80 + 250 * (1 - h.hit)) + '" fill="none" stroke="#fff6cf" stroke-width="' + f(12 * h.hit) + '" opacity="' + f(h.hit) + '"/>' : "") +
    wire("hn", HNV, 12, tt + .2, 1 / 3) + brainLens(104, 116, 96, h.hit, "h") + at0(112, 566, .43, T2.stopwatch(tt, { zone: 10 }), -10) + h.svg + h.fx +
    TAPS.SEQ.map(function (n, k) { var on = T.n && T.last === n && T.since < .24 && t <= stopAt; return num(HTOP[n][0], HTOP[n][1], "١٢٣٤"[k], on ? RED : BLU, on ? 34 : 26); }).join("") +
    '<g transform="rotate(-5 540 600)">' + box(446, 538, 184, 118, '<path d="M446 570h184M446 602h184M446 636h184" stroke="#a9c3d2" stroke-width="2.6"/><path d="' + m + '" stroke="' + RED + '" stroke-width="5.5" stroke-linecap="round" fill="none"/>' + T2.T(538, 566, 25, "كام لمسة؟"), { fill: "#fdfaf2" }) + '</g>'; }
// ten seconds, and what pulls the fingers: the muscles inside the forearm work with every touch
function countScene(u, t) { var sec = 10 * ease(u / 1.35), pull = Math.pow(Math.abs(Math.sin(t * Math.PI * 1.5)), 1.5);
  return '<rect x="-60" y="-60" width="800" height="900" fill="#efe4cb"/>' + '<g transform="rotate(' + f(t * 5) + ' 430 270)">' + memo("cr", function () { return rays(430, 270, 200, "#e2c98d", .5, 24); }) + '</g>' + at0(434, 296, .74, T2.stopwatch(sec, { zone: 10, cord: 0 })) + P0(140, 130, u / .4, big(140, 150, 150, "١٠", RED) + big(140, 214, 50, "ثواني", BLK)) +
    inside(184, 512, 182, [-20, 640, 760], forearm(.25 + .75 * pull, { ang: { index: Math.round(20 * pull) / 5 } })) + lab(196, 572, 470, 640, "العضلة بتشد", RED, (u - .15) / .35) + lab(144, 410, 480, 566, "الوتر", BLU, (u - .3) / .35); }
function stopScene(u, t, T0) { var k = u; return hookScene(t, T0) + '<rect x="-60" y="-60" width="800" height="900" fill="#2a2016" opacity="' + f(.34 * ease(k / .3)) + '"/>' + P0(320, 360, (k - .05) / .4, '<g transform="rotate(-6 320 360)">' + box(150, 210, 340, 300, '<path d="M150 210h340v78h-340z" fill="' + RED + '"/>' + [340, 392, 444].map(function (y) { return '<path d="M150 ' + y + 'h340" stroke="#a9c3d2" stroke-width="3"/>'; }).join("") + T2.T(320, 264, 42, "رقمك", { col: "#fff" }) + T2.T(320, 452, 150, "؟؟", { col: BLK }), { fill: "#fdfaf2" }) + '</g>'); }
// the doctor (docShow: a real doctor presenting to his side), mirrored so that he shows the patient's hand; the stopwatch hangs from his lower hand
function docScene(u, t, fromT, W_) { var m = MOCAP.pose("docShow", Math.min(4.9, fromT + u), ["relaxed", "open"]), d = person(Object.assign({ x: 292, y: 800, s: 3.05, outfit: MED, face: { eyes: 1, look: [-.7, .5], brows: "raised", mouth: Math.sin(t * 13) > 0 ? "smile" : "talk", glasses: true } }, m)), hx = tapper(t, { x: 268, y: 196, w: 420, h: 610, cam: { az: -12, el: 2, d: 6.8, look: [0, .42, -.1], roll: -4 }, r: 34, gr: 110 });
  return '<rect x="-60" y="-60" width="800" height="920" fill="#dfe6e2"/><rect x="-60" y="560" width="800" height="300" fill="#cbd6d1"/>' + memo("chart", function () { return box(430, 22, 190, 170, '<g transform="translate(440 40) scale(.165)">' + TH.brain({ strip: 1 }) + '</g><g stroke="#8a8f94" stroke-width="5">' + [160, 174].map(function (y, i) { return '<path d="M446 ' + y + 'h' + [84, 62][i] + '"/>'; }).join("") + '</g>', { fill: "#fbf8f1" }); }) +
    '<g transform="translate(472 0) scale(-1 1)">' + d.svg + '</g>' + at0(96, 616, .36, T2.stopwatch(t - LN[2].start, { zone: 10 }), -8) + hx.back + hx.svg + hx.fx; }
SCENE.intro = function (svg, t, li) { svg.style.overflow = "visible"; var HR = document.getElementById("hookRule"); if (HR) HR.style.display = "none"; var L1 = LN[1].start, L2 = LN[2].start, D2 = ct(2, 1), X = .3, s, T0 = L2 + .05;
  if (t < L1) s = hookScene(t, 99); else if (t < L2) s = (t < L1 + X ? hookScene(t, 99) : "") + A0(ease((t - L1) / X), countScene(t - L1, t));
  else if (t < D2) s = (t < L2 + X ? countScene(t - L1, t) : "") + A0(ease((t - L2) / X), stopScene(t - L2, t, T0)); else s = (t < D2 + X ? stopScene(t - L2, t, T0) : "") + A0(ease((t - D2) / X), docScene(t - D2, t, .75));
  return DF + '<defs><clipPath id="winC"><rect x="-18" y="-36" width="644" height="716"/></clipPath></defs><g data-flat="1" clip-path="url(#winC)"><g transform="translate(-18 -36) scale(1.00625)">' + s + '</g></g><path d="M-18 -36H626M-18 680H626" stroke="' + BLK + '" stroke-width="2.2"/>'; };
SCENE.bumper = function (u, t) { var h = tapper(u, { x: -18, y: 14, w: 216, h: 236, k: 5, cam: { az: -8, el: 2, d: 6.3, look: [0, .62, -.1] }, r: 13, gr: 46, dress: 0, sh: 0 }); return DF + '<g data-flat="1">' + h.back + h.svg + h.fx + '</g>'; };

// ── what has a finger touching a finger to do with the brain? ──
shot(4, still(320, 393, 1), function (u, d, t) { var b = ct(4, 1) - LN[4].start, h = tapper(t - LN[4].start, { x: -70, y: 130, w: 640, h: 680, cam: { az: -14, el: 2, d: 5.7, look: [.06, .62, -.1] }, r: 52, gr: 180 }), c = h.c;
  return S0(h.back + h.svg + h.fx + A0((u - b + .1) / .25, dots([c[0] + 50, c[1] - 84], [410, 254], RED)) + P0(478, 150, (u - b + .15) / .4, brainLens(478, 150, 134, h.hit, "4")) + P0(566, 430, (u - b - .1) / .4, big(566, 440, 150, "؟", RED)) + P0(96, 150, (u - .25) / .4, big(96, 150, 96, "؟", ORG))); });
// ── the order leaves the motor strip ──
shot(5, camPath(W, [[.2, 1.4, [322, 292, 1.42]]]), function (u, d, t) { var b = ct(5, 1) - LN[5].start, k = breathe(t, 6), Q = [[320, 400], [390, 520], [440, 610], [500, 640]];
  return S0(glow(336, 260, f(230 + 26 * k), .9) + P0(300, 300, (u + .1) / .45, PL(14, 170, .585, BR())) + '<g opacity="' + f(clamp(u - .5) * (.25 + .45 * k)) + '">' + glow(338, 250, 96, 1) + '</g>' + zapk([[330, 240], [348, 270], [326, 292], [342, 322]], 7, u > .5 ? (t * 3 % 1 < .55 ? 1 : .15) : 0) + A0((u - .6) / .3, wire("n5", Q, 10, u, .8)) + memo("ph5", function () { return PL(420, 560, .27, HAND.palm({})); }) + lab(338, 246, 338, 74, "القشرة الحركية", YEL, (u - b) / .4)); });
// ── down the road, across, down the cord, to the hand's muscles ──
shot(6, camPath(W, [[.05, .8, [430, 220, 1.4]], [ct(6, 1) - LN[6].start - .15, 1.0, [392, 470, 1.5]], [ct(6, 2) - LN[6].start + .1, 1.2, [318, 500, 1.08]]]), function (u, d, t) { var a = ct(6, 1) - LN[6].start, b = ct(6, 2) - LN[6].start, c = ct(6, 3) - LN[6].start, s = u < a + .45 ? .56 * ease(u / (a + .45)) : u < c ? .56 + .44 * ease((u - a - .45) / (c - a - .45)) : 2, q = u - c - .05, pull = q > 0 ? Math.pow(Math.abs(Math.sin(q * Math.PI * 1.6)), 1.4) : 0, on = function (x, y) { return u > x && u < y; };
  return S0(glow(518, 60, 90, on(0, .5) ? 1 : .35) + at0(176, 4, .545, ROADS(1) + pulse(ROADQ, s, 16) + (u > c ? pulse(ROADQ, ((u - c) % .62) / .62, 14) : "")) + inside(128, 640, 122, [40, 720, 640], forearm(.2 + .8 * pull, { ang: { index: Math.round(10 * pull) } })) + num(560, 60, "١", on(0, a) ? RED : BLU, on(0, a) ? 28 : 23) + num(464, 452, "٢", on(a, b) ? RED : BLU, on(a, b) ? 28 : 23) + num(236, 520, "٣", u > c ? RED : BLU, u > c ? 28 : 23) +
    A0(1 - (u - a + .15) / .25, lab(466, 176, 548, 300, "بينزل كهربا", YEL, (u - .15) / .4)) + lab(398, 476, 520, 566, "بيعدّي", RED, (u - a - .1) / .4) + lab(384, 640, 500, 706, "النخاع الشوكي", BRN, (u - b - .05) / .4)); });
// ── right hand, left half ──
shot(7, still(320, 393, 1), function (u, d, t) { var b = ct(7, 1) - LN[7].start, h = tapper(t - LN[7].start, { x: -52, y: 386, w: 350, h: 430, cam: { az: -6, el: 2, d: 7.1, look: [0, .5, -.1] }, r: 24, gr: 80, k: 1.7 }), g = H3({ p: "open", flip: 1, x: 352, y: 386, w: 350, h: 430, cam: { az: 0, el: 2, d: 7.1, look: [0, .5, -.1] } }), k = clamp((u - b + .1) / .4), Q = [[292, 612], [262, 640], [210, 690], [150, 720]];
  return S0(A0(k, glow(420, 140, f(220 + 24 * breathe(t, 6)), .9)) + at0(116, 6, .5, ROADS(0) + pulse(ROADT, (u * 1.5 % 1) * 1.1, 17)) + '<path d="M96 6 H318 V322 H96Z" fill="#eee5d0" opacity="' + f(.6 * k) + '"/><g opacity=".5">' + g.svg + '</g>' + h.back + h.svg + h.fx + wire("n7", Q, 9, u + .2, .67) + chip(110, 372, "إيدك اليمين", RED, (u - .15) / .4) + chip(520, 40, "الشمال", RED, (u - b - .05) / .4) + chip(110, 40, "اليمين", BLU, (u - b - .2) / .4)); });
// ── one fiftieth of a second ──
shot(8, camPath(W, [[ct(8, 2) - LN[8].start - .1, 1.3, [400, 250, 1.35]]]), function (u, d, t) { var b = ct(8, 1) - LN[8].start, c = ct(8, 2) - LN[8].start, n = Math.round(50 * ease((u - .25) / (c - .25))), k = clamp((u - c) / .25), Q = [[190, 66], [300, 30], [352, 170], [334, 186]];
  var sl = memo("sl", function () { var a = [], i; for (i = 0; i < 50; i++) { var p = (i * 7.2 - 90) * Math.PI / 180, q = p + 7.2 * Math.PI / 180; a.push('<path d="M320 400L' + f(320 + 214 * Math.cos(p)) + ' ' + f(400 + 214 * Math.sin(p)) + 'A214 214 0 0 1 ' + f(320 + 214 * Math.cos(q)) + ' ' + f(400 + 214 * Math.sin(q)) + 'Z" fill="' + (i % 2 ? "#fbf8ee" : "#efe6d0") + '" stroke="' + BLK + '" stroke-width="1.4"/>'); } return a; });
  return S0(memo("sw8", function () { return at0(320, 400, 1.06, T2.stopwatch(0, { cord: 0 })); }) + sl.slice(0, n).join("") + (k > 0 ? '<path d="M320 400L320 186A214 214 0 0 1 ' + f(320 + 214 * Math.sin(.12566)) + ' ' + f(400 - 214 * Math.cos(.12566)) + 'Z" fill="#e2402c" stroke="' + BLK + '" stroke-width="3" opacity="' + f(k * (.75 + .25 * breathe(t, 8))) + '"/>' : "") + '<circle cx="320" cy="400" r="78" fill="#fbf8f1" stroke="' + BLK + '" stroke-width="5"/>' + T2.T(320, 392, 44, "ثانية", {}) + T2.T(320, 436, 36, "واحدة", {}) +
    inside(110, 118, 96, BB, BR()) + memo("h8", function () { return inside(536, 676, 96, [-60, 0, 1120], HAND.palm({})); }) + wire("n8", Q, 8, u, .7) + A0((u - c - .1) / .25, TH.arrow([470, 110], [352, 186], 26, 22, RED)) + P0(540, 130, (u - c) / .4, big(540, 130, 80, "١/٥٠", RED))); });
// ── the order alone: the finger misses ──
shot(9, still(320, 393, 1), function (u, d, t) { var k = u * 1.9 % 1, s = k < .45 ? ease(k / .45) : 1 - ease((k - .45) / .55), p = TOUCH3D.mix(TOUCH.open, TOUCH.index, .25 + .37 * s); p.index = [16 + 42 * s, 10 + 24 * s, 6 + 8 * s]; var h = H3({ p: p, x: 0, y: 100, w: 640, h: 690, cam: { az: -18, el: 2, d: 6.1, look: [.05, .56, -.1] } }), a = h.at("thumb", 3), b = h.at("index", 3), m = clamp(1 - Math.abs(k - .45) * 4);
  return S0(h.svg + arcTo(b, [a[0] + 70, a[1] + 40], -30, RED) + P0(a[0] + 104, a[1] - 20, u > .25 ? 1 : 0, '<g transform="translate(' + f(a[0] + 104) + ' ' + f(a[1] - 20) + ') scale(' + f(.85 + .25 * m) + ')">' + X(0, 0, 34) + '</g>') + brainLens(118, 130, 104, breathe(t, 9), "9") + chip(478, 60, "بيعدّي وما بيلمسش", ORG, (u - .2) / .4)); });
// ── the cerebellum keeps the rhythm ──
shot(10, camPath(W, [[.25, 1.4, [411, 505, 1.38]]]), function (u, d, t) { var b = ct(10, 1) - LN[10].start, beat = 1 - (t * 3 % 1);
  return S0(glow(506, 541, f(150 + 34 * beat), f(.5 + .5 * beat)) + at0(8, 110, .5, SAG()) + lab(496, 548, 286, 596, "المخيخ", GRN, (u - .5) / .4) + A0((u - b) / .3, strip("10", "steady", 206, 676, 412, 84, u, 3))); });
shot([10, 2], still(320, 393, 1), function (u, d, t) { var per = .62, a = DRUM.at(t, per, 0), b = DRUM.at(t, per, .5), h = Math.pow(1 - a, 5), beat = 1 - (t / (per / 2) % 1);
  return S0(glow(452, 326, f(110 + 26 * beat), f(.5 + .5 * beat)) + at0(66, 6, .36, SAG()) + lab(452, 326, 570, 390, "المخيخ", GRN) + box(20, 430, 600, 340, at0(4, 430, .5, T2.tabla({ hit: h > .3, f: 26 * a, b: 25 * b }))) + A0(h * 1.8, tick(262, 676, 60, 200, 340, 7)) + strip("10b", "steady", 36, 446, 270, 56, u, 3)); });
// ── deep inside: the size and speed of the movement ──
shot(11, camPath(W, [[.1, 1.3, [322, 420, 1.6]]]), function (u, d, t) { return S0(at0(320, 90, .52, CORB()) + '<g opacity="' + f(.35 + .4 * breathe(t, 5)) + '">' + glow(210, 424, 90, .8) + glow(430, 424, 90, .8) + '</g>' + lab(440, 440, 408, 606, "العقد القاعدية", ORG, (u - .5) / .4)); });
shot([11, 1], still(320, 393, 1), function (u, d, t) { var v = 5 + 4.4 * Math.sin(u * 3.4 - 1.2), z = v / 9.4, h = tapper(t - ct(11, 1), { x: 90, y: 4, w: 460, h: 470, rate: 3, amp: .06 + .62 * z, cam: { az: -6, el: 2, d: 6.2, look: [0, .62, -.1] }, r: 36, gr: 130 });
  return S0(h.back + h.svg + h.fx + inside(96, 104, 84, [-330, 330, 660], CORB()) + at0(320, 612, .66, T2.knob(v, { w: 860, h: 480 })) + chip(540, 60, "حجم الحركة", ORG, (u - .2) / .4) + chip(556, 116, "وسرعتها", BRN, (u - .5) / .4)); });
shot([11, 2], still(320, 393, 1), function (u, d, t) { return S0('<g opacity="' + f(.4 + .5 * breathe(t, 6)) + '">' + glow(250, 236, 76, .9) + glow(390, 236, 76, .9) + '</g>' + at0(320, 6, .36, CORB()) + lab(419, 262, 522, 34, "العقد القاعدية", ORG) + at0(320, 598, .72, T2.knob(2 + 6.5 * ease(u / .9), { w: 800, h: 480 }))); });
// ── what the doctor looks at ──
shot(12, still(320, 393, 1), function (u, d, t) { var m = MOCAP.pose("docShow", Math.min(4.9, 2.2 + u), ["relaxed", "open"]), p = person(Object.assign({ x: 390, y: 900, s: 3.7, outfit: MED, face: { eyes: 1, look: [-.8, .5], brows: "raised", mouth: "neutral", glasses: true } }, m)), h = tapper(t - LN[12].start, { x: -40, y: 250, w: 330, h: 540, cam: { az: 0, el: 2, d: 7.2, look: [0, .48, -.1] }, r: 26, gr: 90 });
  return S0('<rect x="-900" y="-900" width="2500" height="2600" fill="#dfe6e2"/>' + p.svg + h.back + h.svg + h.fx + ['السرعة', 'الإيقاع', 'حجم الحركة'].map(function (q, i) { return P0(596, 500 + i * 88, (u - .15 - i * .22) / .35, num(596, 500 + i * 88, "١٢٣"[i], [RED, GRN, ORG][i])) + chip(480, 506 + i * 88, q, BLK, (u - .2 - i * .22) / .35); }).join("")); });
shot(13, camPath(W, [[ct(13, 1) - LN[13].start + .1, 1.4, [320, 250, 1.5]]]), function (u, d, t) { var b = ct(13, 1) - LN[13].start, C = { el: 2, d: 6.6, look: [0, .42, -.1] }, h = tapper(u, { rate: 1.3, x: -30, y: 256, w: 340, h: 420, cam: Object.assign({ az: -6 }, C), r: 24, gr: 80 }), g = tapper(u, { rate: 4, flip: 1, x: 330, y: 256, w: 340, h: 420, cam: Object.assign({ az: -6 }, C), r: 24, gr: 80 }), k = clamp((u - b) / .3);
  return S0('<g opacity="' + f(k * (.5 + .4 * breathe(t, 6))) + '">' + glow(376, 118, 90, 1) + '</g>' + at0(150, 0, .42, ROADS(0) + pulse(ROADT, u < b ? u % .9 / .9 : (u - b) % .8 / .8 * .13, 18)) + h.back + h.svg + h.fx + g.back + g.svg + g.fx + strip("13a", "slow", 24, 662, 270, 96, u, 1.3 * 2) + strip("13b", "steady", 346, 662, 270, 96, u, 4, GRN) + A0(1 - (u - b) / .3, chip(100, 236, "أبطأ", RED, (u - .3) / .4) + chip(546, 236, "سريعة", GRN, (u - .45) / .4)) + P0(376, 118, (u - b - .5) / .4, X(376, 118, 24))); });
// the uneven rhythm: the same measured touches, at uneven moments (the strip's own gaps)
var UNE = [30, 74, 38, 100, 27, 62, 88, 34, 54, 110];
function uneven(t) { var i = 0, x = Math.max(0, t) * 150; while (x > UNE[i % 10]) { x -= UNE[i % 10]; i++; } return i + x / UNE[i % 10]; }
shot(14, still(320, 393, 1), function (u, d, t) { var b = ct(14, 1) - LN[14].start, h = tapper(uneven(u) + .3, { rate: 1, x: -50, y: 20, w: 500, h: 610, cam: { az: 2, el: 2, d: 6.8, look: [0, .46, -.1] }, r: 36, gr: 120 });
  return S0(h.back + h.svg + h.fx + strip("14", "uneven", 40, 610, 560, 140, u, 150 / 46) + P0(470, 300, (u - b + .1) / .4, inside(470, 300, 158, [620, 560, 760], SAG())) + (u > b ? '<g opacity="' + f(.5 * breathe(t, 7)) + '">' + glow(500, 330, 90, 1) + '</g>' : "") + lab(500, 330, 500, 90, "المخيخ", GRN, (u - b - .15) / .4) + chip(520, 566, "ملخبط", RED, (u - .35) / .4)); });
// ── smaller and slower ──
function fading(t) { var i = 0, x = Math.max(0, t) * 130; while (x > 42 + i * 6 && i < 30) { x -= 42 + i * 6; i++; } return { n: i + x / (42 + i * 6), a: Math.max(.04, .98 - i * .098) }; }
shot(15, still(320, 393, 1), function (u, d, t) { var F = fading(u), h = tapper(F.n + .3, { rate: 1, amp: .72 * F.a, x: 30, y: 8, w: 580, h: 602, cam: { az: -8, el: 2, d: 6.1, look: [0, .55, -.1] }, r: 40 * (.4 + .6 * F.a), gr: 150 }), x = 40 + 130 * u;
  return S0(h.back + h.svg + h.fx + memo("st15", function () { return at0(40, 606, 1, T2.taps("fade", 560, 150)); }) + '<rect x="' + f(x) + '" y="609" width="' + f(Math.max(0, 598 - x)) + '" height="144" fill="#fdf3e4"/>' + memo("gr15", function () { var g = "", i; for (i = 52; i < 600; i += 26) g += '<path d="M' + i + ' 609V753"/>'; for (i = 632; i < 750; i += 26) g += '<path d="M42 ' + i + 'H598"/>'; return '<g stroke="#e39a86" stroke-width="1" opacity=".45">' + g + '</g>'; }) + '<path d="M' + f(x) + ' 600V760" stroke="' + BLK + '" stroke-width="3.6"/>' + chip(110, 70, "بتصغر", RED, (u - .5) / .4) + chip(530, 70, "وبتبطأ", ORG, (u - 1) / .4)); });
shot([15, 1], still(320, 393, 1), function (u, d, t) { var s = "", i; for (i = 0; i < 4; i++) s += H3({ p: TOUCH3D.mix(TOUCH.index, TOUCH.open, [1, .62, .34, .14][i]), x: -34 + i * 152, y: 14, w: 260, h: 370, dress: 0, cam: { az: -18, el: 2, d: 6.9, look: [.04, .52, -.1] } }).svg;
  return S0(s + memo("st15b", function () { return at0(30, 372, 1, T2.taps("fade", 580, 150)); }) + inside(180, 662, 112, [-330, 330, 660], CORB()) + '<g opacity="' + f(.15 + .3 * breathe(t, 5)) + '">' + glow(136, 660, 46, .9) + glow(224, 660, 46, .9) + '</g>' + at0(450, 662, .42, T2.knob(8 - 6.6 * ease(u / 1.4), { w: 640, h: 440 })) + chip(180, 556, "الشلل الرعاش", BLU, (u - .35) / .4)); });
// ── your number ──
shot(16, still(320, 393, 1), function (u, d, t) { var m = MOCAP.pose("raiseHand", 1.5 + u * 1.1, ["open", "relaxed"]), p = person(Object.assign({ x: 300, y: 800, s: 3.3, outfit: TEAL, face: { eyes: 1.1, look: [-.7, .1], brows: "raised", mouth: "smile" } }, m)); return S0('<g transform="rotate(' + f(t * 4) + ' 320 330)">' + memo("r16", function () { return rays(320, 330, 120); }) + '</g>' + p.svg + P0(540, 190, (u + .05) / .4, big(540, 200, 150, "؟", RED)) + P0(512, 635, (u - .1) / .4, '<g transform="rotate(6 520 640)">' + box(412, 560, 200, 150, '<path d="M412 600h200M412 636h200M412 672h200" stroke="#a9c3d2" stroke-width="2.6"/>' + T2.T(512, 662, 76, "؟؟", { col: RED }), { fill: "#fdfaf2" }) + '</g>')); });
function ruler(k, v) { var x = function (q) { return 40 + q * 9.3; }, s = memo("rul", function () { var s = T2.sha("M20 540H620V700H20Z", 8, 14) + '<rect x="20" y="540" width="600" height="160" rx="8" fill="#e0b063" stroke="' + BLK + '" stroke-width="5"/>', i; for (i = 0; i < 26; i++) s += '<path d="M24 ' + (546 + i * 6) + 'q150 ' + (HAND.rnd(i) * 10 - 5) + ' 300 0t292 0" stroke="#a9742c" stroke-width="' + (1 + HAND.rnd(i + 5)) + '" fill="none" opacity=".45"/>'; return s; });
  if (k > 0) s += '<rect x="' + x(20) + '" y="543" width="' + f((x(40) - x(20)) * k) + '" height="154" fill="#3f9d57" opacity=".62"/>'; s += memo("rul2", function () { var s = "", i; for (i = 0; i <= 60; i++) s += '<path d="M' + x(i) + ' 543v' + (i % 10 ? i % 5 ? 24 : 38 : 58) + '" stroke="' + BLK + '" stroke-width="' + (i % 10 ? 2 : 4.6) + '"/>'; for (i = 0; i <= 60; i += 10) s += T2.T(x(i), 640, 34, String(i).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }), { halo: "#f3d79c", hw: 5 }); return s; });
  return s + '<g transform="translate(' + f(x(v)) + ' 536)"><path d="M0 4L-17 -30H17Z" fill="' + RED + '" stroke="#fbf8f1" stroke-width="3"/><path d="M0 0V160" stroke="' + RED + '" stroke-width="5"/></g>'; }
shot(17, still(320, 393, 1), function (u, d, t) { var b = ct(17, 1) - LN[17].start, h = tapper(u, { rate: 3, x: 90, y: 6, w: 460, h: 522, cam: { az: -6, el: 2, d: 6.8, look: [0, .47, -.1] }, r: 34, gr: 120 }), k = ease((u - b) / .5), v = 30 * ease(u / (b + .7)); return S0(h.back + h.svg + h.fx + ruler(k, v) + A0(k, T2.T(319, 688, 26, "لمسة في ١٠ ثواني", { col: "#fff", halo: "#1f5a30", hw: 6 })) + P0(319, 742, (u - b - .5) / .4, num(319, 742, "✓", GRN, 24))); });
// ── age, and the hand that writes ──
var AGE = smooth([[70, 646], [150, 600], [240, 574], [330, 590], [430, 632], [580, 694]], 12);
shot(18, still(320, 393, 1), function (u, d, t) { var b = ct(18, 1) - LN[18].start, k = ease((u - .5) / (d - .9)), p = along(AGE, k), dd = "M" + AGE.filter(function (q) { return q[0] < p[0]; }).concat([p]).map(function (q) { return f(q[0]) + " " + f(q[1]); }).join("L"), pk = k > .3;
  return S0('<g transform="translate(70 -26) scale(.53) rotate(' + f(1.1 * Math.sin(t * 1.7)) + ' 100 60)">' + memo("old", function () { return T2.oldHand(); }) + '</g>' + memo("agebox", function () { var s = T2.sha("M30 520H610V770H30Z", 6, 10) + '<rect x="30" y="520" width="580" height="250" fill="#fdf8ec" stroke="' + BLK + '" stroke-width="4"/>', i; for (i = 1; i < 14; i++) s += '<path d="M' + (30 + i * 41.4) + ' 520V770" stroke="#c9dbe4" stroke-width="1.6"/>'; for (i = 1; i < 6; i++) s += '<path d="M30 ' + (520 + i * 41.6) + 'H610" stroke="#c9dbe4" stroke-width="1.6"/>'; return s + T2.T(90, 756, 26, "١٨") + T2.T(570, 756, 26, "٨٠") + T2.T(456, 566, 28, "السرعة", { col: RED }); }) +
    '<path d="' + dd + '" fill="none" stroke="#fff" stroke-width="16"/><path d="' + dd + '" fill="none" stroke="' + RED + '" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' + (pk ? '<path d="M240 582V744" stroke="' + BLK + '" stroke-width="3" stroke-dasharray="7 6"/>' + P0(240, 574, (u - b + .25) / .4 > 0 ? (u - b + .25) / .4 : (k - .3) * 8, num(240, 574, "٣٥", GRN, 27)) : "") + (k < 1 ? '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="13" fill="' + RED + '" stroke="#fbf8f1" stroke-width="4"/>' : "")); });
// he writes from right to left: the hand follows the pen's tip along the line it leaves (tip at (103, 503) in the drawing)
var PEN = (function () { var P_ = [], i; for (i = 0; i <= 220; i++) { var a = i / 220, x = 318 - 214 * a, k = i / 9; P_.push([x + 5 * Math.sin(k * 1.7), 545 - 28 * a + (i % 60 < 14 ? -26 * Math.sin((i % 60) / 14 * Math.PI) : 7 * Math.sin(k * 2.3) + 4 * Math.sin(k * 5.1))]); } return P_; })();
function writing(k) { var n = Math.max(2, Math.round(clamp(k) * (PEN.length - 1))), q = PEN[n], D_ = "M" + PEN.slice(0, n + 1).map(function (p) { return f(p[0]) + " " + f(p[1]); }).join("L");
  return memo("pap", function () { return '<path d="' + T2.pl([[-20, 424], [330, 380], [700, 560], [660, 830], [-20, 830]]) + '" fill="#fdfaf2" stroke="' + BLK + '" stroke-width="4"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<path d="M-20 ' + (570 + i * 52) + 'L640 ' + (470 + i * 62) + '" stroke="#a9c3d2" stroke-width="3"/>'; }).join(""); }) + '<path d="' + D_ + '" fill="none" stroke="#24406b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(' + f(q[0] - 103) + ' ' + f(q[1] - 503) + ')">' + memo("wh", function () { return at0(96, 30, .78, T2.penTip() + TRACE.draw("write") + T2.pen()); }) + '</g>'; }
shot([18, 2], still(320, 393, 1), function (u, d, t) { var b = ct(18, 3) - ct(18, 2); return S0(writing(u / (d + .3)) + A0((u - b + .1) / .3, strip("18a", "steady", 330, 594, 280, 78, u, 4.4, GRN) + strip("18b", "slow", 330, 690, 280, 78, u, 3, RED)) + chip(236, 634, "اللي بتكتب", GRN, (u - b) / .4) + chip(256, 730, "التانية", RED, (u - b - .15) / .4)); });
// ── the myth ──
shot(19, still(320, 393, 1), function (u, d, t) { var b = LN[19].end - LN[19].start - .55, no = u > b, m = MOCAP.pose("worryHands", 1 + u, ["relaxed", "relaxed"]), p = person(Object.assign({ x: 200, y: 800, s: 3.1, outfit: TEAL, face: { eyes: no ? 1 : 1.2, look: [.9, .1], brows: no ? "raised" : "worried", mouth: no ? "smile" : "o" } }, m));
  return S0(p.svg + P0(470, 290, (u + .05) / .4, '<g transform="rotate(5 470 290)">' + memo("cal", function () { return box(356, 130, 240, 280, '<path d="M356 130h240v62h-240z" fill="' + RED + '"/>' + T2.T(476, 174, 30, "رقم قليل", { col: "#fff" }) + T2.T(476, 290, 96, "١٥"), { fill: "#fdfaf2" }); }) + '</g>') + P0(462, 384, (u - ct(19, 1) + LN[19].start) / .35, '<g transform="rotate(5 470 270)">' + T2.T(474, 376, 44, "= مرض؟", { col: RED }) + '</g>') +
    (no ? (function () { var k = (u - b) / .22, z = k < 1 ? 1.9 - .9 * ease(k) : 1; return '<g opacity="' + f(clamp(k * 2)) + '" transform="translate(480 540) scale(' + z.toFixed(3) + ') rotate(-9)"><rect x="-128" y="-64" width="256" height="128" rx="16" fill="#fbf8f1" stroke="' + GRN + '" stroke-width="11"/><rect x="-114" y="-50" width="228" height="100" rx="9" fill="none" stroke="' + GRN + '" stroke-width="4"/>' + T2.T(0, 34, 92, "لأ!", { col: GRN }) + '</g>'; })() : "")); });
// ── cold, tired, first time ──
shot(20, still(320, 393, 1), function (u, d, t) { var b = ct(20, 1) - LN[20].start, c = ct(20, 2) - LN[20].start, a = person(Object.assign({ x: 160, y: 440, s: 1.75, outfit: { base: "home", hat: "beanie" }, face: { eyes: .8, brows: "worried", mouth: "pain" } }, MOCAP.pose("rubArmsCold", MOCAP.sway("rubArmsCold", u + 1), ["flat", "flat"]))), e = person(Object.assign({ x: 480, y: 440, s: 1.75, outfit: TEAL, face: { eyes: .3, brows: "worried", mouth: "yawn", tired: true } }, MOCAP.pose("foreheadHand", .1 + .78 * ease(Math.max(0, u - b) / .8) + .05 * Math.sin(t * 2.4), ["relaxed", "relaxed"]))), h = tapper(Math.max(0, u - c) * .9 + .1, { rate: 1.6, t0: .3, x: 120, y: 428, w: 340, h: 372, cam: { az: 4, el: 2, d: 6.8, look: [0, .5, -.1] }, r: 26, gr: 80 }), fl = "";
  [[40, 70], [280, 60], [58, 190], [270, 210], [36, 330], [290, 330]].forEach(function (q, n) { var y = 30 + (q[1] + t * 46) % 390, i; for (i = 0; i < 3; i++) fl += '<path d="M-13 0H13M9 -4L13 0L9 4M-9 -4L-13 0L-9 4" transform="translate(' + f(q[0] + 8 * Math.sin(t * 2 + n)) + ' ' + f(y) + ') rotate(' + f(i * 60 + t * 40) + ')" stroke="#4f86a8" stroke-width="3.4" fill="none"/>'; });
  return S0(memo("e20", function () { return '<g fill="#e6dcc4" stroke="#b9a987" stroke-width="3" stroke-dasharray="10 8"><rect x="16" y="16" width="296" height="390" rx="10"/><rect x="328" y="16" width="296" height="390" rx="10"/><rect x="16" y="422" width="608" height="352" rx="10"/></g>' + big(476, 250, 120, "؟", "#b9a987") + big(320, 640, 120, "؟", "#b9a987"); }) + P0(164, 211, (u + .1) / .4, box(16, 16, 296, 390, a.svg + fl, { fill: "#d5e4ea" }) + chip(164, 382, "سقعان", BLU)) + P0(476, 211, (u - b + .05) / .4, box(328, 16, 296, 390, e.svg + A0(breathe(t, 3), T2.T(570, 90, 40, "z", { col: BLU }) + T2.T(596, 62, 28, "z", { col: BLU })), { fill: "#eadfcd" }) + chip(476, 382, "تعبان", BRN)) + P0(320, 598, (u - c + .05) / .4, box(16, 422, 608, 352, h.svg + h.fx + big(500, 610, 130, "؟", ORG), { fill: "#e8ddc3" }) + chip(520, 740, "أول مرة", ORG))); });
// ── sudden weakness: call the ambulance ──
shot(21, still(320, 393, 1), function (u, d, t) { var b = ct(21, 1) - LN[21].start, m = MOCAP.pose("holdElbow", .1 + .43 * ease(u / .8) + .02 * Math.sin(t * 3), ["relaxed", "relaxed"]), p = person(Object.assign({ x: 178, y: 552, s: 2.3, outfit: TEAL, face: { eyes: 1.25, look: [-.3, .9], brows: "worried", mouth: "open" } }, m)), dr = 620 * (1 - ease((u - b + .35) / .9)), on = Math.floor(t * 5) % 2;
  return S0(p.svg + A0((u - .3) / .3, G('translate(0 ' + f(10 * breathe(t, 7)) + ')', TH.arrow([30, 330], [30, 470], 0, 22, RED))) + chip(134, 32, "إيد ضعفت فجأة", RED, (u - .1) / .4) + P0(490, 160, (u - .3) / .4, memo("l21", function () { return inside(490, 160, 122, BB, TH.brain({ strip: 1 })); }) + at0(498, 110, .8 + .3 * breathe(t, 9), TH.spark(0, 0, 44, "#e2402c"))) + '<rect x="-900" y="590" width="2500" height="900" fill="#8d9298"/><path d="M0 752H640" stroke="#fbf8f1" stroke-width="9" stroke-dasharray="66 44"/>' + G('translate(' + f(dr) + ' ' + f(dr > 1 ? 1.5 * Math.sin(t * 40) : 0) + ')', at0(196, 388, .42, memo("amb" + on, function () { return T2.ambulance({ on: on }); }))) + '<g transform="rotate(-5 92 690)">' + chip(92, 690, "اتصل ١٢٣", RED, (u - b - .3) / .4) + '</g>'); });
// ── the link in the bio, and back ──
function linkBg(t) { return '<g data-flat="1">' + backHands(t, 0, 0, 1) + '</g>'; }
function linkOut(t) { return paper() + DF + LINKHOOK.frame(linkBg(t), t - LN[23].start, { phase: "out" }); }
shot(22, still(320, 393, 1), function (u, d, t) { return t >= LN[23].start ? linkOut(t) : paper() + DF + LINKHOOK.frame(linkBg(t), u, { phase: "in" }); });
shot(23, still(320, 393, 1), function (u, d, t) { return t - LN[23].start < .85 ? linkOut(t) : S0(backHands(t, 0, 0, 1)); });
// ── in short: the cortex orders, the cerebellum keeps time, the fingers show it ──
function backHands(t, k1, k2, u0) { var h = tapper(t - LN[22].start, { x: 90, y: 330, w: 460, h: 470, cam: { az: 4, el: 2, d: 6.7, look: [0, .48, -.1] }, r: 34, gr: 120 }), A = [[120, 260], [86, 430], [150, 600], [282, 690]], B = [[520, 260], [556, 430], [490, 600], [356, 690]];
  return A0(k1, glow(160, 160, f(170 + 20 * breathe(t, 6)), .9)) + A0(k2, glow(480, 160, f(170 + 20 * breathe(t, 6)), .9)) + wire("n24a", A, 10, t, .66, k1 > 0 || u0 != null ? 1 : 0) + wire("n24b", B, 10, t + .33, .66, k2 > 0 || u0 != null ? 1 : 0) + h.back + h.svg + h.fx + brainLens(160, 160, 138, h.hit, "24") + memo("l24", function () { return inside(480, 160, 138, [560, 500, 860], PLATE.sag({ hi: ["cbl", "cbl2"], dim: 1 })); }); }
shot(24, camPath(W, [[.35, 1.1, [214, 262, 1.5]], [ct(24, 1) - LN[24].start - .25, 1.1, [426, 262, 1.5]], [ct(24, 2) - LN[24].start - .1, 1.3, [320, 555, 1.35]]]), function (u, d, t) { var b = ct(24, 1) - LN[24].start, c = ct(24, 2) - LN[24].start, p = ct(24, 0) - LN[24].start; return S0(backHands(t, (u - .5) / .3, (u - b) / .3) + A0(1 - (u - b + .25) / .3, chip(150, 338, "القشرة بتأمر", RED, (u - .7) / .4)) + A0(1 - (u - c) / .3, chip(500, 338, "المخيخ بيظبط", GRN, (u - b - .1) / .4)) + chip(320, 742, "صوابعك بتبيّن", BLU, (u - c - .4) / .4)); });
// ── practice ──
shot(25, still(320, 393, 1), function (u, d, t) { var n = Math.floor(19 * ease((u - .5) / (d - .9))), h = tapper(u, { rate: 2.6, x: 110, y: 340, w: 420, h: 470, cam: { az: -4, el: 2, d: 6.8, look: [0, .46, -.1] }, r: 32, gr: 110 }); return S0(P0(320, 180, (u + .1) / .4, at0(155, 34, 1.1, memo("cal" + n, function () { return T2.calendar(n); }))) + h.back + h.svg + h.fx); });
shot([25, 2], still(320, 393, 1), function (u, d, t) { var h = tapper(u, { rate: 2.4 + 2.4 * clamp(u), x: 70, y: 4, w: 500, h: 556, cam: { az: -4, el: 2, d: 6.4, look: [0, .5, -.1] }, r: 40, gr: 140 }); return S0(h.back + h.svg + h.fx + strip("25a", "slow", 30, 570, 440, 84, u, 3, BLU) + strip("25b", "steady", 30, 676, 440, 84, u, 4.8, GRN) + chip(550, 612, "قبل", BLU, (u - .1) / .4) + chip(550, 718, "بعد", GRN, (u - .35) / .4) + P0(550, 110, (u - .5) / .4, big(550, 120, 62, "أسرع", GRN))); });
shot([25, 3], still(320, 393, 1), function (u, d, t) { var g = 1 + .9 * ease((u - .5) / 1.5), one = function (cx, k, id) { var z = memo("br25" + id, function () { return TH.brain({ strip: 1, stripOp: .75 }); }), r = 158; return inside(cx, 430, r, [330, -30, 470], z + '<g opacity="' + f(.6 + .4 * breathe(t, 6)) + '"><ellipse cx="550" cy="170" rx="' + f(60 * k) + '" ry="' + f(86 * k) + '" fill="url(#fglow)"/></g><ellipse cx="550" cy="170" rx="' + f(32 * k) + '" ry="' + f(50 * k) + '" transform="rotate(14 550 170)" fill="#ffd23e" stroke="#e2402c" stroke-width="9"/><ellipse cx="' + f(550 - 10 * k) + '" cy="' + f(170 - 16 * k) + '" rx="' + f(11 * k) + '" ry="' + f(16 * k) + '" fill="#fff6cf" opacity=".9"/>'); };
  return S0(big(320, 130, 46, "المساحة بتكبر", ORG) + one(162, 1, "a") + one(478, g, "a") + TH.arrow([298, 430], [346, 430], 0, 28, GRN) + chip(162, 640, "قبل", BLU, (u - .1) / .4) + chip(478, 640, "بعد كام أسبوع", GRN, (u - .4) / .4)); });

SCENE.outro = function (svg, u, t) { var k = breathe(t, 4), tile = function (i, id, b, fn, extra) { return '<g transform="translate(' + (i * 150) + ' 0)">' + memo("o" + i, function () { return inside(75, 140, 66, b, fn()); }) + (extra || "") + '</g>'; }, nn = function (i) { return num(i * 150 + 26, 86, "١٢٣٤"[i], [RED, YEL, GRN, ORG][i], 17); };
  return S1(tile(0, "a", BB, function () { return TH.brain({ strip: 1 }); }, '<g opacity="' + f(.3 + .6 * k) + '">' + glow(82, 116, 34, 1) + '</g>') + tile(1, "b", [130, 700, 560], function () { return T2.road({}); }, (function () { var z = 132 / 560, s = (u * .8 % 1) * .4 + .36, p = along(ROADQ, s); if (Math.hypot(p[0] - 410, p[1] - 980) > 240) return ''; return '<circle cx="' + f(9 + (p[0] - 130) * z) + '" cy="' + f(74 + (p[1] - 700) * z) + '" r="13" fill="url(#fglow)"/><circle cx="' + f(9 + (p[0] - 130) * z) + '" cy="' + f(74 + (p[1] - 700) * z) + '" r="4.6" fill="#fff6cf"/>'; })()) + tile(2, "c", [620, 560, 760], function () { return PLATE.sag({ hi: ["cbl", "cbl2"], dim: 1 }); }, '<g opacity="' + f(.6 * breathe(t, 9)) + '">' + glow(88, 150, 40, 1) + '</g>') +
    '<g transform="translate(450 0)">' + inside(75, 140, 66, [-250, -250, 500], T2.knob(5 + 3.4 * Math.sin(t * 1.8), { panel: 0 }), { fill: "#d8ae55" }) + '</g>' + [0, 1, 2, 3].map(nn).join("")); };
