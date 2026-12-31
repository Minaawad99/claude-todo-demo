window.CHUNKS = [[0.0, 0.5405], [0.0, 0.2292, 0.5625, 0.8333], [0.0, 0.641], [0.0, 0.4194], [0.0, 0.2169, 0.3373, 0.6787, 0.8072], [0.0], [0.0, 0.3205, 0.6185, 0.8081], [0.0, 0.4103], [0.0, 0.2234, 0.6702], [0.0, 0.3333, 0.597, 0.8955], [0.0, 0.6048], [0.0, 0.3684, 0.7807], [0.0, 0.2547, 0.3933, 0.618, 0.8127], [0.0, 0.4127], [0.0, 0.3503, 0.6178], [0.0, 0.4307, 0.6423], [0.0, 0.3629, 0.6855], [0.0, 0.2612, 0.597, 0.9328], [0.0, 0.2, 0.4682, 0.8227], [0.0, 0.3719, 0.6749], [0.0, 0.177, 0.3128, 0.4774, 0.7449], [0.0, 0.2346, 0.6034, 0.7989], [0.0, 0.1925, 0.3556, 0.5021, 0.728], [0.0, 0.374, 0.5725], [0.0, 0.2919, 0.4833, 0.8373], [0.0, 0.1832, 0.356, 0.6597], [0.0], [0.0, 0.6304]];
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

// ── «متحور كورونا الجديد» — shots. Drawings: virus.js, face.js, things.js, people.js, places.js (CV.*, from real photos and the real molecules, ../refs/SOURCES.md),
// approved on ../review-drawings.jpg. Camera: dead still, then an eased fly onto the part being talked about.
// People: person kit + measured movements (mocap clips docShrug, coughFist, blowNose, smellCup, pharmacistTalk, oldBreath, chestPain, dizzy, reachFridge; the lean on the door).
var Z = KH, W = [320, 393, 1], Q = { RED: "#b3231c", TEAL: "#1f6d60", BLUE: "#2f5a99", OR: "#bd552f", SKY: "#3a6377", INK: "#2a2016", YE: "#ffd43c" }, EL = CI.el, RC = CI.R, BL = FD.bl;
(function () { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS + PR.DEFS + (window.BR && BR.DEFS || "") + (window.SM && SM.DEFS || ""); document.body.insertBefore(s, document.body.firstChild); })();   // gradients once, first in the page
// the drawings carry their own shading (approved without the automatic edge filter)
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK(line, chunk, delay, length) = 0→1 from there, eased; LK the same, straight
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function LK(l, c, dl, len) { return clamp((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
// camera: from a, then flies [line, chunk, delay, length, [x, y, zoom]]
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return inside(c, 320, 393, 640, 786); }; }
// the drawings are 640 × 786 with a few units to spare: the camera never looks past their edge
function inside(c, hw, hh, w, h) { var z = Math.max(c[2], 1), a = hw / z - 7, b = hh / z - 7; return [Math.max(a, Math.min(w - a, c[0])), Math.max(b, Math.min(h - b, c[1])), c[2]]; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1"' + (start === 10 ? "" : ' direction="ltr"') + ">" + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function ar(n) { return String(n).replace(/\d/g, function (q) { return "٠١٢٣٤٥٦٧٨٩"[q]; }); }
function pin(x, y, k, s) { k = pop(k); return k <= 0 ? "" : k === 1 ? s : G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 1000) / 1000 + ") translate(" + f(-x) + " " + f(-y) + ")", s); }   // s grows out of (x, y)
function chip(x, y, txt, col, k, sz) { sz = sz || 22; var w = txt.length * sz * .63 + 30; return pin(x, y, k == null ? 1 : k, '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.6"/><text x="' + f(x) + '" y="' + f(y + sz * .28) + '" direction="rtl" text-anchor="middle" style="font:800 ' + sz + 'px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + "</text>"); }
// a name with its line: the dot on the part, the line runs out, the box pops
function lab(px, py, lx, ly, txt, col, k) { k = k == null ? 1 : clamp(k); if (k <= 0) return ""; var w = txt.length * 13 + 26, ax = lx < px ? lx + w / 2 : lx - w / 2, e = ease(k * 1.8), X = lerp(px, ax, e), Y = lerp(py, ly, e), d = "M" + f(px) + " " + f(py) + "L" + f(X) + " " + f(Y);
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/>' + EL(px, py, 5, 5, "#2a2016", 0, ' stroke="#fff" stroke-width="1.6"') + pin(lx, ly, (k - .4) / .6, '<rect x="' + f(lx - w / 2) + '" y="' + f(ly - 19) + '" width="' + w + '" height="36" rx="7" fill="' + (col || Q.INK) + '"/><text x="' + f(lx) + '" y="' + f(ly + 7) + '" direction="rtl" text-anchor="middle" style="font:800 20px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text>'); }
function big(x, y, s, t, c, k) { return pin(x, y - s * .3, k == null ? 1 : k, '<text x="' + x + '" y="' + y + '" text-anchor="middle" direction="rtl" style="font:400 ' + s + 'px Lalezar;fill:' + (c || "#fff") + ';stroke:#1b120a;stroke-width:' + s * .14 + ';paint-order:stroke;stroke-linejoin:round">' + t + '</text>'); }
function stamp(txt, x, y, k, col, fs, w) { k = clamp(k); return k <= 0 ? "" : op(k * 3, G("translate(" + x + " " + y + ") rotate(-5) scale(" + f(lerp(1.7, 1, ease(k)) * 100) / 100 + ")", '<rect x="' + -w / 2 + '" y="' + -fs * .74 + '" width="' + w + '" height="' + fs * 1.3 + '" rx="16" fill="#fffdf6" stroke="' + col + '" stroke-width="11"/><text x="0" y="' + fs * .32 + '" text-anchor="middle" direction="rtl" style="font:400 ' + fs + 'px Lalezar;fill:' + col + '">' + txt + "</text>")); }
function room(c1, c2) { return '<linearGradient id="rm' + c1.slice(1) + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' + RC(-10, -10, 660, 810, "url(#rm" + c1.slice(1) + ")", 0, 0); }
// an empty tile waiting for its picture: a dashed frame and its number
function wait(x, y, w, h, n, u, t) { return '<rect x="' + (x + 12) + '" y="' + (y + 12) + '" width="' + (w - 24) + '" height="' + (h - 24) + '" rx="12" fill="#e9e1cd" stroke="#8d8264" stroke-width="3" stroke-dasharray="16 11" stroke-dashoffset="' + f(-t * 22) + '"/>' + pin(x + w / 2, y + h / 2, (u - .05 - n * .1) / .35, '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 40) + '" text-anchor="middle" style="font:800 120px \'Noto Serif\';fill:#b9ab87">' + n + "</text>"); }

// ── the pictures used by more than one shot ──
var HOT = [[-74, 41, 26], [-0.1, 51.5, 30], [2.3, 48.8, 22], [77, 28.6, 26], [116, 40, 22], [103.8, 1.3, 24], [28, -26, 24], [-46, -23, 22], [37, 55, 20], [13.4, 52.5, 20], [18, 59.3, 18]], LN_ = [[1, 3], [1, 0], [3, 5], [2, 7], [10, 8], [1, 6], [3, 4], [2, 9]];
function space() { var z = "", i; for (i = 0; i < 170; i++) z += EL(640 * Z.rnd(i * 3), 786 * Z.rnd(i * 7), .8 + 1.5 * Z.rnd(i), .8 + 1.5 * Z.rnd(i), "#dcecff", 0, ' opacity="' + (.3 + .6 * Z.rnd(i * 5)).toFixed(2) + '"'); return RC(-10, -10, 660, 810, "#060d16", 0, 0) + BL(34, EL(120, 120, 220, 160, "#27466a", 0, ' opacity=".7"') + EL(560, 330, 180, 200, "#4a1d2c", 0, ' opacity=".7"')) + z; }
function hookWorld(t, k) { return space() + CV.globe(320, 720, 330, { lon: 24 + t * 5, lat: 34, hot: HOT, lines: LN_, grow: k }) + CV.far([[70, 330, 36, .75], [590, 120, 30, .7], [54, 90, 24, .6]], 4) + BL(34, EL(330, 270, 270, 240, "#ff3a20", 0, ' opacity=".38"')) + CV.virion(326, 262, 172, { pal: "neo", rot: t * 7, sway: 8 }); }
function achy(t, q) { var m = CV.blow(320, 770, 2.7, 1.6 + q * .6), p = .5 + .5 * Math.sin(t * 7); return room("#c9d8d6", "#7f9b9c") + CI.window(408, 40, 190, 230, { night: true }) + BL(8, RC(30, 210, 130, 12, "#3a2616", 0, 0)) + RC(26, 196, 140, 14, "#8a6238", 2, 3) + [0, 1, 2, 3].map(function (i) { return RC(36 + i * 28, 120 + (i % 2) * 8, 22, 76 - (i % 2) * 8, ["#a8452f", "#3f6f8a", "#c9a24a", "#5b7a4a"][i], 2, 2.6); }).join("") + m.svg + [[232, 470], [410, 470], [250, 640], [392, 640]].map(function (q, i) { var o = pop((window.__t - AT0 - .12 * i) / .3); return EL(q[0], q[1], (48 + 16 * p) * o, (46 + 16 * p) * o, "url(#cvRed)", 0); }).join(""); }
var AT0 = 0;
function clinic(tt, qs) { return room("#e4eef0", "#a9c1c8") + BL(8, RC(30, 44, 226, 236, "#1b2a33", 10, 0, ' opacity=".4"')) + RC(22, 34, 226, 236, "#e9eef0", 10, 5) + RC(36, 48, 198, 208, "#0c1a26", 4, 3) + BL(16, EL(135, 150, 90, 90, "#8fd0ee", 0, ' opacity=".45"')) + '<g opacity=".82" style="filter:grayscale(1) brightness(1.5) contrast(.9)">' + SM.lungs(135, 158, .4, {}) + '</g>' + RC(420, 40, 190, 150, "#8a6238", 3, 4) + RC(434, 54, 162, 122, "#fffaf0", 0, 2) + PR.pth("M460 84H570M476 104H556M476 118H556M476 132H530", "#6b5b44", 3) + EL(566, 146, 14, 14, "#c23a2c", 2.4) + CV.docShrug(300, 660, 2.02, tt).svg + big(96, 470, 130, "؟", Q.YE, qs) + big(392, 250, 120, "؟", Q.YE, qs - .5) + big(560, 400, 96, "؟", "#ff7a55", qs - 1); }
function guarded(k, tube) { var s = CV.deep(6), i, A = [], t = window.__t; for (i = 0; i < 15; i++) { var a = i * .4189 + .2, r = lerp(430, 196, clamp(k * 1.25 - .25 * Z.rnd(i))) + (i % 2) * 8; A.push(CV.mol("ab", 384 + Math.cos(a) * r, 366 + Math.sin(a) * r, .235, { a: "c", rot: a * 57.3 + 90 + 6 * Math.sin(t * 2 + i), pal: i % 2 ? "ab" : "abB" })); } return s + CV.virion(384, 366, 132, { pal: "neo", rot: 10, sway: lerp(9, 2.5, k) }) + A.join("") + (tube === false ? "" : CV.blood(98, 560, 1.36, { rot: -8, fs: 14 })); }
function cougher(t) { var m = CV.cough(400, 770, 2.75, t); return room("#d9cdb2", "#a58e6a") + CI.window(40, 50, 170, 210) + m.svg; }

// ── 4 · not seen in Egypt so far, and no evidence that it is more severe ──
sc(4, flies([330, 400, 1.0], [[4, 2, -.2, .95, [270, 420, 1.32]]]), function (u, t) { var k = t - CS(4, 2), n = sm(0, 1.6, u) - sm(-.05, .55, k) * 1.25; function v(a, b) { return [lerp(a[0], b[0], n), lerp(a[1], b[1], n), a[2], 1]; }
  return RC(-10, -10, 660, 810, "#a8d2e2", 0, 0) + BL(16, EL(120, 60, 220, 60, "#d9f0f7", 0) + EL(560, 720, 200, 80, "#6fa9c2", 0)) + CV.egypt(300, 400, .98, {}) + lab(329, 252, 212, 152, "القاهرة", Q.INK, (u - .35) / .5) + CV.far([v([60, 86, 40], [70, 150]), v([596, 540, 38], [540, 470]), v([330, 50, 32], [320, 130]), v([70, 690, 36], [120, 620]), v([610, 250, 30], [556, 270])], 1.5) + pin(190, 440, k / .4, CV.shield(190, 440, 1.3)); });
sc([4, 3], flies([320, 393, 1.0], [[4, 4, -.1, .8, [320, 393, 1.03]]]), function (u, t) { return CV.deep(4) + CV.virion(470, 330, 104, { pal: "cov", rot: 20 }) + CV.virion(170, 330, 104, { pal: "neo", rot: -10 }) + chip(470, 530, "اللي قبله", Q.SKY, (u - .1) / .3) + chip(170, 530, "الجديد", Q.RED, (u - .2) / .3) + big(170, 150, 92, "أشد؟", Q.YE, (t - CS(4, 4)) / .3) + stamp("مفيش دليل", 320, 660, (t - CS(4, 4) - .28) / .24, "#2f7a45", 74, 420); });
// ── 5–6 · what a virus is: a ball with spikes ──
sc(5, flies([318, 420, 1.12], [[6, 0, -.15, .9, [318, 400, 1.0]]]), function (u, t) { return CV.deep(2) + CV.far([[70, 120, 34, .7], [590, 700, 40, .7], [580, 90, 26, .6]], 4) + CV.virion(318, 420, 206, { pal: "cov", rot: t * 5 - 80 }) + op(1 - LK(6, 0, -.1, .2), big(318, 510, 260, "؟", Q.YE, (u - .25) / .35)) + lab(404, 498, 520, 726, "الفيروس", Q.SKY, LK(6, 0, .1, .4)) + lab(312, 158, 150, 60, "شوكة", Q.RED, LK(6, 0, .92, .4)); });
sc([6, 1], flies([320, 250, 1.3], [[6, 1, .42, .75, [320, 540, 1.3]]]), function (u, t) { return CV.cylinder(-72, -6, .98, lerp(.35, 1.72, sm(0, .6, u))) + PR.pth("M30 356H610", Q.INK, 3, ' stroke-dasharray="3 12"') + CV.mol("spikeDn", 320, 372 + 14 * Math.sin(t * 2), .33, { a: "b", rot: 3 * Math.sin(t * 1.4), pal: "cov" }) + CV.mol("ace", 330, 776, .4, { a: "b" }) + lab(300, 480, 170, 440, "المفتاح", Q.RED, (u - .7) / .4) + lab(376, 690, 500, 640, "القفل", Q.TEAL, (u - .9) / .4); });
sc([6, 2], flies([330, 330, 1.0], [[6, 2, .3, 1.0, [350, 560, 1.3]]]), function (u, t) { var k = sm(.1, 1.5, u); return CV.dock({ k: k }) + op(1 - sm(.9, 1.3, u), lab(306, 408 + lerp(-110, 62, k), 140, 420 - 60 * (1 - k), "الشوكة", Q.RED, (u - .1) / .4)) + lab(400, 640, 520, 550, "القفل", Q.TEAL, (u - .05) / .4) + lab(150, 740, 230, 764, "خلية المناخير", Q.INK, LK(6, 3, .25, .4)); });
// ── 7 · copies, and a tooth that changes ──
sc(7, flies([320, 300, 1.12], [[7, 1, -.2, .9, [330, 610, 1.22]]]), function (u, t) { var k = sm(.55, 1.25, t - CS(7, 1)), g1 = sm(.1, .45, u), c = CS(7, 1), a = CV.deep(5), sp = ease((u - .18) / .55);
  a += op(g1, CI.arrow(270, 200, lerp(268, 190, g1), lerp(204, 262, g1), "#ffd84a", 13) + CI.arrow(370, 200, lerp(372, 450, g1), lerp(204, 262, g1), "#ffd84a", 13));
  if (sp > 0) a += CV.bug("cov2S", lerp(320, 160, sp), lerp(116, 340, sp), lerp(50, 72, sp)) + BL(16, EL(480, 340, 110, 100, "#ff4a2a", 0, ' opacity="' + f(.7 * k) + '"')) + op(1 - k, CV.bug("cov2S", lerp(320, 480, sp), lerp(116, 340, sp), lerp(50, 72, sp))) + op(k, CV.virion(480, 340, 74, { pal: "neo" }));
  return a + CV.bug("cov2S", 320, 116, 84) + RC(22, 470, 596, 296, "#efe6cf", 16, 4) + CV.key(196, 546, 1.4, { cuts: [3, 5, 2, 4, 3] }) + CV.key(196, 694, 1.4, { cuts: [3, 5, lerp(2, 5, k), 4, lerp(3, 1, k)], hot: k > .5 ? [2, 4] : [] }) + chip(506, 618, "اتغيّر", Q.RED, (k - .7) / .3, 20); });
// ── 8 · twenty-four changes, so it grips the lock harder ──
sc(8, flies([320, 330, 1.3], [[8, 1, -.25, .85, W]]), function (u, t) { var s = CV.deep(8), S = MOL.spike, z = 1.02, x0 = 320 - S.w / 2 * z, y0 = 424 - S.h / 2 * z, n = Math.round(24 * clamp((t - CS(8, 1) + .3) / 1.25));
  s += BL(34, EL(320, 420, 240, 300, "#ff4a2a", 0, ' opacity=".35"')) + CV.mol("spike", 320, 424, z, { pal: "grey" }); S.m.concat([[0, 255, 210], [0, 300, 470], [0, 214, 430], [0, 330, 250], [0, 280, 560]]).slice(0, 24).forEach(function (m, i) { if (i >= n) return; var x = x0 + m[1] * z, y = y0 + m[2] * z, p = .5 + .5 * Math.sin(t * 5 + i), b = i >= S.m.length; s += EL(x, y, (b ? 22 : 30) + 8 * p, (b ? 22 : 30) + 8 * p, "url(#cvRed)", 0) + EL(x, y, b ? 9 : 11, b ? 9 : 11, "#ff3b22", 3) + EL(x - 3, y - 4, 4, 3, "#fff", 0); });
  return s + (n > 0 ? big(110, 130, 108, ar(n), Q.YE) + big(110, 176, 36, "تغيير") : ""); });
sc([8, 2], flies([322, 340, 1.0], [[8, 2, .2, .95, [270, 500, 1.5]]]), function (u, t) { var p = .5 + .5 * Math.sin(t * 6), k = sm(.7, 1.0, u); return CV.deep(3) + BL(8, CV.cilia(70, 740, 160, 380, 26, { th: 15, seed: 4 })) + CV.membrane(-24, 664, 700, 24) + RC(-10, 746, 660, 60, "url(#cvCyto)", 0, 0) + PR.pth("M236 640Q246 676 240 716", "#1d3a34", 34) + PR.pth("M236 640Q246 676 240 716", "#3a8479", 25) + BL(16, EL(262, 505, 120, 80, "url(#cvGold)", 0, ' opacity="' + f(k) + '"')) + CV.grip(322, lerp(276, 296, sm(0, .8, u)), .9) + op(k, [0, 1, 2, 3, 4, 5, 6].map(function (i) { var a = (-168 + i * 26) * Math.PI / 180, r = 120 + 14 * p; return PR.pth("M" + f(258 + Math.cos(a) * r * 1.35) + " " + f(512 + Math.sin(a) * r * .55) + "l" + f(Math.cos(a) * 30) + " " + f(Math.sin(a) * 18), "#ffd84a", 7); }).join("")); });
// ── 9 · the guard: antibodies from the blood of people who had the updated vaccine ──
sc(9, flies([320, 393, 1.0], [[9, 0, .3, .85, [320, 380, 1.16]]]), function (u, t) { var k = ease(u / .6); return CV.deep(6) + CV.far([[80, 640, 44, .8], [572, 640, 40, .8], [590, 110, 30, .7]], 3) + BL(34, EL(320, 380, 230, 220, "#ffd84a", 0, ' opacity=".3"')) + CV.mol("ab", 320, lerp(300, 372, k) + 5 * Math.sin(t * 2), 1.25, { a: "c", rot: 3 * Math.sin(t * 1.4), pal: "ab" }) + chip(320, 664, "جسم مضاد", "#8a6210", (t - 28.66) / .3, 32); });
sc([9, 1], flies([150, 560, 1.75], [[9, 2, -.25, .95, [345, 400, 1.0]]]), function (u, t) { return guarded(sm(-.1, 1.15, t - CS(9, 2))) + lab(250, 214, 150, 90, "أجسام مضادة", "#8a6210", LK(9, 2, .65, .4)) + pin(560, 690, LK(9, 3, 0, .35), CV.shield(560, 690, .8)); });
// ── 10–11 · the link line, then back to the cough (one shot, so the phone is never seen twice in a crossfade) ──
sc(10, flies([345, 400, 1.0], [[10, 0, 0, .5, W], [11, 1, -.05, .85, [400, 330, 1.35]]]), function (u, t) { var v = t - CS(11), k = sm(.95, 1.5, u), x = v > .85 ? null : op(1 - k, guarded(1) + lab(250, 214, 150, 90, "أجسام مضادة", "#8a6210") + CV.shield(560, 690, .8)) + op(k, cougher(v + .12)); return x == null ? cougher(v + .12) + op(LK(11, 1, .1, .2), big(212, 420, 150, "؟", Q.YE, LK(11, 2, -.05, .35))) : LINKHOOK.frame(x, v > 0 ? v : u, { phase: v > 0 ? "out" : "in" }); });
// ── 12 · a hundred of the ministry's samples ──
sc(12, flies([320, 420, 1.12], [[12, 1, -.1, .8, W], [12, 4, -.05, .85, [420, 440, 1.5]]]), function (u, t) { var n = 28 * LK(12, 2, 0, .95) + 28 * LK(12, 3, .1, .8) + 2 * LK(12, 4, 0, .3); return room("#dfe9ec", "#9fb6bf") + CV.rack({ n: n }) + op(1 - LK(12, 2, -.2, .2), chip(320, 110, "عينات الوزارة", Q.SKY, (u - .1) / .35, 32)) +
  [["rhino", 110, "برد: ٢٨", "#2f7bc4", 2], ["flu", 320, "إنفلونزا: ٢٨", "#b87a0c", 3], ["cov2S", 530, "كورونا: ٢", "#c9261c", 4]].map(function (q) { var k = LK(12, q[4], -.05, .35); return pin(q[1], 70, k, CV.bug(q[0], q[1], 70, q[0] === "rhino" ? 44 : 42)) + chip(q[1], 158, q[2], q[3], k); }).join("") + chip(432, 392, "كورونا: ٢ بس", "#c9261c", LK(12, 4, .5, .3), 22); });
// ── 13 · the doctor listens and still cannot tell ──
sc(13, flies([320, 420, 1.0], [[13, 1, -.15, .75, [322, 350, 1.05]]]), function (u, t) { var q = CV.auscult({ t: .35 + u * 1.6 }), k = (u - .12) / .3; return room("#e4eef0", "#a9c1c8") + pin(470, 230, k, '<path d="M96 40Q60 40 60 84V140Q60 184 104 184H420L470 236L468 184H540Q584 184 584 140V84Q584 40 540 40Z" fill="#fffdf6" stroke="#2a2016" stroke-width="4"/>' + CV.bug("rhino", 140, 112, 42) + CV.bug("flu", 266, 112, 42) + CV.bug("cov2S", 396, 112, 40)) + pin(512, 112, LK(13, 1, 0, .3), '<text x="512" y="150" text-anchor="middle" style="font:400 110px Lalezar;fill:#d2322a">؟</text>') + q.p.svg + q.d.svg + CV.ill([q.p.joints.head[0] + 18, q.p.joints.head[1] + 4], 1.5, .8, 0) + CV.scope(q.H, q.W, 2.05); });
// ── 14 · the cough and the fever are your own body, fighting ──
sc(14, flies([470, 560, 1.4], [[14, 1, -.15, .85, W], [14, 2, -.1, .85, [290, 440, 1.32]]]), function (u, t) { var k = sm(.05, 1.0, u), r = sm(-.1, .7, t - CS(14, 2)); return CV.deep(9, {}) + BL(34, EL(330, 420, 300, 300, "#c23a1e", 0, ' opacity="' + f(.2 + .4 * k) + '"')) + CI.wbc({ x: lerp(130, 190, r), y: 500, s: 1.24, reach: .35 + .65 * r, ra: -.3 }) + CI.wbc({ x: 150, y: 190, s: .84, reach: .3 + .4 * r, ra: .5 }) + CV.virion(lerp(424, 416, r) + 3 * r * Math.sin(t * 19), 420, 78, { pal: "cov" }) + CV.virion(320, 180, 44, { pal: "cov" }) + CV.bug("cov2S", 440, 660, 54) + SM.thermo(570, 640, 1.9, .9 * k, "#d2322a") + big(566, 760, 56, ar(Math.round(lerp(37, 39, k))), Q.YE); });
// ── 15 · like a fight behind a shut door ──
sc(15, flies([330, 393, 1.0], [[15, 1, -.35, .9, [400, 330, 1.42]]]), function (u, t) { return CV.door({ k: CV.lean(u * 1.5 + .1) }) + big(470, 226, 130, "؟", Q.YE, LK(15, 2, .3, .35)); });
// ── 16 · what opens the door is a test: a swab from the back of the nose ──
sc(16, flies([330, 393, 1.0], [[16, 0, .15, .8, [330, 380, 1.16]]]), function (u, t) { var k = ease((u - .1) / .55), sx = lerp(1, .24, k), base = CV.door({ man: false, k: 0 }); return base + '<clipPath id="dAp"><path d="M118 42H546V704H118Z"/></clipPath><g clip-path="url(#dAp)">' + RC(100, 30, 470, 690, "#7c1f16", 0, 0) + BL(34, EL(350, 380, 220, 330, "#ffb84a", 0) + EL(350, 380, 130, 220, "#fff3c4", 0)) + CI.wbc({ x: 440, y: 480, s: .95, reach: .6, ra: 3 }) + CV.virion(366 + 4 * Math.sin(t * 17), 300, 84, { pal: "cov" }) + '</g>' + G("translate(120 0) skewY(" + f(-9 * k) + ") scale(" + f(sx * 1000) / 1000 + " 1) translate(-120 0)", '<clipPath id="dLf"><path d="M118 42H546V704H118Z"/></clipPath><g clip-path="url(#dLf)">' + base + '</g>' + RC(120, 44, 424, 658, "#1a0f08", 0, 0, ' opacity="' + f(.45 * k) + '"')); });
sc([16, 1], still(320, 393, 1), function (u, t) { var k = sm(-.1, 1.0, u); return CV.swabIn({ k: k }) + pin(530, 610, (u - .1) / .35, RC(438, 440, 186, 324, "#cfe3e6", 14, 4) + CV.cassette(531, 602, 1.12, { rot: 0, k: sm(.4, 1.3, u), pos: sm(1.2, 1.5, u) })) + lab(140, 250, 150, 600, "آخر المناخير", Q.RED, LK(16, 2, .15, .4)); });
// ── 17 · «I can smell, so it is not covid»: no ──
sc(17, flies([320, 420, 1.0], [[17, 1, -.1, .85, [320, 350, 1.06]]]), function (u, t) { var m = CV.smell(320, 830, 2.9, .3 + u * .95), n = LK(17, 3, -.04, .22); return room("#e9d6b4", "#b58e5c") + CI.window(430, 60, 170, 200) + m.svg + pin(290, 250, LK(17, 1, .15, .35), CI.bubble(206, 40, 330, 96, "شامم… يبقى مش كورونا", { tx: 292, ty: 300, fs: 26 })) + stamp("لأ", 330, 560, n, "#d2322a", 170, 330); });
// ── 18 · omicron, this variant's grandfather: only 4 in 100 lost their smell ──
sc(18, flies([420, 393, 1.12], [[18, 1, -.15, .85, W]]), function (u, t) { var k = LK(18, 1, -.05, .4); return CV.deep(1) + CV.virion(462, 380, 116, { pal: "cov", rot: t * 4 }) + chip(462, 590, "أوميكرون", Q.SKY, (u - .1) / .3, 28) + op(k * 2, CI.arrow(330, 170, lerp(328, 236, ease(k)), lerp(170, 236, ease(k)), "#e8a31c", 17)) + big(400, 160, 74, "الجِد", Q.YE, LK(18, 1, 0, .35)) + pin(166, 400, LK(18, 1, .1, .4), CV.virion(166, 400, 96, { pal: "neo", rot: -t * 4 })) + chip(166, 590, "المتحور ده", Q.RED, LK(18, 1, .3, .3), 28); });
sc([18, 2], flies([320, 393, 1.0], [[18, 3, -.2, .9, [330, 520, 1.4]]]), function (u, t) { return RC(-10, -10, 660, 810, "#e9e0c8", 0, 0) + CV.poll({ k: sm(-.2, 1.0, u) }) + CV.virion(566, 108, 48, { pal: "cov" }) + big(252, 150, 98, "٤ من ١٠٠", Q.YE, (u - .1) / .35); });
// ── 19 · why it travels fast: you pass it on before you feel a thing ──
sc(19, flies([320, 420, 1.0], [[19, 0, .2, .95, [320, 420, 1.14]]]), function (u, t) { return space() + CV.globe(320, 400, 290, { lon: -10 + 38 * u, lat: 26, hot: HOT, lines: LN_, grow: sm(-.2, 1.2, u) }); });
sc([19, 1], flies([320, 393, 1.0], [[19, 2, -.1, .9, [318, 340, 1.05]]]), function (u, t) { var q = CV.friends({}), s = "", i, a = q.a, b = q.b, k = clamp(u / .8); for (i = 0; i < 30; i++) { var vb = i % 5 === 0, v = (t * .34 + (vb ? i / 30 : Z.rnd(i * 3))) % 1, x = lerp(a[0] + 40, b[0] - 44, v), y = a[1] + 32 + (vb ? (i / 5 % 3 - 1) * 26 * (.2 + v) : 80 * (Z.rnd(i * 7) - .5) * (.25 + v)) - 14 * Math.sin(Math.PI * v) + 5 * Math.sin(t * 2 + i), z = Math.min(1, v * 5, (1 - v) * 7); if (v > k) continue; s += vb ? CV.bug("cov2S", x, y, 17 * z + .1) : EL(x, y, (3 + 5 * Z.rnd(i)) * z, (3 + 5 * Z.rnd(i)) * z, "#cfeaf3", 1.4, ' opacity=".9"'); }
  return room("#dfe7d2", "#9db389") + BL(8, EL(90, 300, 130, 180, "#7f9b63", 0) + EL(560, 280, 150, 190, "#6f8c55", 0) + EL(330, 330, 90, 110, "#8aa76c", 0) + RC(-10, 560, 660, 260, "#c9bb97", 0, 0)) + q.svg + s + pin(180, 190, LK(19, 2, .05, .35), CI.bubble(186, 50, 270, 92, "أنا زي الفل", { tx: 180, ty: 206, fs: 36 })); });
// ── 20 · in short: got a cold? home, a mask, no antibiotics on your own ──
sc(20, flies([320, 420, 1.0], [[20, 1, -.1, .8, [320, 330, 1.2]]]), function (u, t) { AT0 = CS(20) + .2; return achy(t, .2 + u * .8); });
sc([20, 2], still(320, 393, 1), function (u, t) { function on(c) { return (t - CS(20, c) + .05) / .35; } var s = wait(0, 0, 640, 392, 1, 9, t) + wait(0, 396, 318, 390, 2, 9, t) + wait(322, 396, 318, 390, 3, 9, t);
  s += pin(320, 196, on(2), CV.tile(0, 0, 640, 392, CI.armchair(250, 268, .82) + CI.shiver({ x: 250, y: 268, s: .98, t: (t - CS(20, 2) + 1) % 6 }).svg + CI.window(420, 60, 150, 170, { night: true }) + pin(590, 340, on(2) - 1, CI.yes(590, 340, 30)), "#cfe0dc"));
  s += pin(159, 591, on(3), CV.tile(0, 396, 318, 390, (function () { var b = Math.sin(t * 1.8), m = PERSON.front({ x: 158, y: 372, s: 1.5, breath: .5 + .5 * b, outfit: CV.MAN, head: { turn: .25 * Math.sin(t * 1.1) }, face: { eyes: (t % 2.4) < .12 ? .05 : 1, brows: "neutral", mask: "surgical" } }); return m.svg + pin(276, 344, on(3) - 1, CI.yes(276, 344, 28)); })(), "#d9e6ef"));
  return s + pin(481, 591, on(4), CV.tile(322, 396, 318, 390, PR.blister({ x: 158, y: 196, s: .98 }) + pin(158, 200, on(4) - .9, CI.no(158, 200, 92)), "#f1dfcf")); });
// ── 21 · older, diabetic or a heart patient: call the doctor from day one ──
sc(21, still(320, 393, 1), function (u, t) { function on(c) { return (t - CS(21, c) + .05) / .35; } var b = Math.sin(t * 1.9), s = wait(322, 0, 318, 392, 2, 9, t) + wait(0, 396, 640, 390, 3, 9, t);
  s += pin(159, 196, 1, CV.tile(0, 0, 318, 392, PERSON.front({ x: 158, y: 500, s: 2, breath: .5 + .5 * b, outfit: CV.OLD, head: { turn: .2 * Math.sin(t * 1.2), nod: .05 + .05 * b }, face: { eyes: (t % 2.1) < .12 ? .05 : .8, brows: "worried", mouth: "neutral", wrinkles: true } }).svg, "#e6dcc4"));
  s += pin(481, 196, on(1), CV.tile(322, 0, 318, 392, CI.sugar({ x: 88, y: 150, s: .58, num: 260 }) + pin(232, 218, (t - 71.15) / .35, CV.heart(232, 218, .23)), "#f3d9d2"));
  return s + pin(320, 591, on(2), CV.tile(0, 396, 640, 390, CV.call(440, 196, t), "#cfe3e6")) + (on(3) > 0 ? '<rect x="38" y="452" width="262" height="292" rx="16" fill="none" stroke="#d2322a" stroke-width="9" opacity="' + f(clamp(on(3)) * (.6 + .4 * Math.sin(t * 7))) + '"/>' : ""); });
// ── 22 · the danger signs, then straight to hospital ──
sc(22, flies([310, 420, 1.0], [[22, 0, .05, .8, [320, 360, 1.12]]]), function (u, t) { var m = CV.breath(320, 760, 2.7, 2.6 + u); return room("#cdd6de", "#7d8fa0") + m.svg + PR.lens({ fx: 330, fy: 520, x: 116, y: 180, r: 106 + 2 * Math.sin(t * 5), fr: 26 }, '<rect x="0" y="60" width="240" height="240" fill="#f6d9cf"/>' + SM.lungs(116, 184, .42 * (1 + .03 * Math.sin(t * 5.2)), { sore: 1 })); });
sc([22, 1], still(320, 393, 1), function (u, t) { var k = (t - CS(22, 3) + .05) / .35; return CV.tile(0, 0, 318, 786, CV.chest(150, 660, 1.8, 1.4 + u).svg, "#efd3cb") + wait(322, 0, 318, 786, 2, 9, t) + pin(481, 393, k, CV.tile(322, 0, 318, 786, CV.dizzy(150, 660, 1.8, 2.8 + (t - CS(22, 3))).svg, "#d8d2e6")); });
sc([22, 4], flies([330, 330, 1.2], [[22, 4, .1, .9, W]]), function (u, t) { return CV.er({}) + CI.ambulance({ x: lerp(560, 10, 1 - Math.pow(1 - clamp((u + .1) / 1.35), 3)), y: 446 + 1.2 * Math.sin(t * 22), s: .312 }); });
// ── 23 · you most likely had a coronavirus long before anyone heard of covid ──
sc(23, flies([320, 393, 1.0], [[23, 1, -.15, .95, [330, 330, 1.35]]]), function (u, t) { return room("#8f6f4c", "#4d3823") + CV.frame(320, 372, 420, 520, '<g filter="url(#cvSepia)">' + RC(-220, -270, 440, 540, "#d8c9a4", 0, 0) + CI.window(20, -240, 160, 190) + (function () { var m = PERSON.front({ x: 0, y: 330, s: 2.7, age: "child", breath: .5 + .5 * Math.sin(t * 2), outfit: { base: "home", colors: { shirt: "#7f8f5a", shirtD: "#5d6b3f" } }, head: { tilt: 2 * Math.sin(t * 1.4) }, face: { eyes: (t % 2.3) < .13 ? .05 : .8, brows: "worried", mouth: "frown", tired: true } }), h = m.joints.head; return m.svg + CV.ill(h, 2.7) + CV.bead(h[0] - 5, h[1] + 30 + 4 * Math.sin(t * 2), 7); })() + '</g>', { rot: -3 }) + '<text x="462" y="606" text-anchor="middle" transform="rotate(-3 462 606)" style="font:800 26px \'Noto Sans Arabic\';fill:#ff9a4a">١٩٩٨</text>' + pin(198, 200, LK(23, 1, .05, .35), EL(198, 200, 74, 70, "url(#cvRed)", 0) + CV.bug("oc43", 198, 200, 42)) + chip(320, 742, "نزلة برد عادية؟", "#7d3f1c", (u - .15) / .35); });
// ── 24 · the four old ones: up to 30% of colds ──
sc(24, flies([320, 330, 1.12], [[24, 1, .15, .9, W]]), function (u, t) { var b = sm(.1, 1.1, t - CS(24, 2)); return CV.deep(7) + [["e229", 162, 140, "229E"], ["nl63", 478, 140, "NL63"], ["oc43", 162, 450, "OC43"], ["hku1", 478, 450, "HKU1"]].map(function (q, i) { return pin(q[1], q[2], (u - .02 - i * .17) / .35, CV.bug(q[0], q[1], q[2], 84) + '<rect x="' + (q[1] - 58) + '" y="' + (q[2] + 104) + '" width="116" height="38" rx="8" fill="#0b1622" opacity=".8"/><text x="' + q[1] + '" y="' + (q[2] + 132) + '" text-anchor="middle" style="font:800 26px \'Noto Sans\';fill:#fff">' + q[3] + '</text>'); }).join("") + op(LK(24, 2, -.1, .25), '<g data-flat="1">' + RC(50, 706, 540, 40, "#33485a", 20, 4) + (b > .02 ? RC(52, 708, lerp(36, 160, b), 36, "#ffb52e", 18, 0) : "") + '</g>') + big(320, 672, 84, ar(Math.round(30 * b)) + "٪", Q.YE, LK(24, 2, -.05, .3)); });
// ── 25 · one of them came from the cow, about 1890 ──
sc(25, flies([220, 420, 1.28], [[25, 2, -.35, .9, W]]), function (u, t) { var k = sm(.05, 1.05, t - CS(25, 2)), c = sm(-.2, .3, t - CS(25, 2)), H = CV.reach(u * .9, 50, 28), m = PERSON.side({ x: 574, y: 560, s: 1.55, dir: -1, lean: 3 * H.k, outfit: "farmer1890", arms: [{ sh: H.sh, el: H.el, hand: "open" }, { sh: 4, el: 16, hand: "relaxed" }], face: { eyes: 1, brows: "neutral", mouth: "smile", stubble: true } }), x = lerp(400, 518, k), y = lerp(392, 308, k) - 170 * Math.sin(Math.PI * k);
  return CV.farm({}) + CV.cow(-128, 268, 1.02) + m.svg + op(c, '<path d="M396 372Q420 60 530 296" pathLength="100" fill="none" stroke="#7d0f0a" stroke-width="8" stroke-dasharray="' + (function () { var d = "", n = 0; while (n + 5 < 100 * k) { d += "3 2 "; n += 5; } return d + "0 200"; })() + '" opacity=".8"/>' + CV.bug("oc43", x, y, lerp(40, 13, sm(.72, 1, k)))) + pin(108, 160, LK(25, 3, -.05, .35), CV.cal(108, 160, .92, "١٨٩٠", { old: true })); });

// ── the hook card (608×660): the virus over the world, his face, his aching body, the doctor who cannot tell ──
SCENE.intro = function (svg, t, li) { window.__t = t; var L1 = CS(1), L2 = CS(2), TC = 4.26, s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g direction="ltr" clip-path="url(#inC)"><rect width="608" height="660" fill="#0c1826"/>';
  function C3(c, z, inner) { c = inside([c[0], c[1], z], 304, 330, 640, 786); return G("translate(304 330) scale(" + z.toFixed(4) + ") translate(" + f(-c[0]) + " " + f(-c[1]) + ")", inner); }
  function kk(a, d) { return ease((t - a) / (d || .26)); }
  var b = kk(L1 - .06), c = kk(TC), d = kk(L2 - .06), q;
  if (b < 1) { q = ease((t - .62) / 1.0); s += C3([lerp(326, 320, q), lerp(262, 393, q)], lerp(1.42, .95, q) + .03 * t, hookWorld(t, sm(1.0, 2.3, t))); }
  if (b > 0 && c < 1) { q = t - L1; var up = sm(.12, .36, q) - sm(.86, 1.14, q), j = up * Math.max(0, Math.sin(q * 15)) * 9, h = ease((q - .92) / .7); s += op(b, C3([lerp(320, 322, h), lerp(372, 400, h)], lerp(.96, 1.3, h), RC(-10, -10, 660, 810, "#7f9ca6", 0, 0) + G("translate(0 " + f(j) + ")", CV.sick({ t: q + 2.55, up: up })))); }
  if (c > 0 && d < 1) { q = t - TC; AT0 = TC + .1; h = ease((q - .75) / .6); s += op(c, C3([320, lerp(410, 380, h)], lerp(.96, 1.1, h), achy(t, q * 1.2) + pin(120, 380, (t - 5.24) / .3, EL(120, 380, 96, 90, "url(#cvRed)", 0) + CV.bug("cov2S", 120, 380, 52, { pal: "neo" })) + big(230, 196, 140, "هو؟", Q.YE, (t - 5.42) / .3))); }
  if (d > 0) { q = t - L2; h = ease((q - .75) / .8); s += op(d, C3([lerp(320, 330, h), lerp(393, 350, h)], lerp(.96, 1.08, h), clinic(.3 + q * 1.25, (q - .5) / .35))); }
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return '<rect x="0" y="20" width="180" height="180" fill="#1d3448"/>' + CV.virion(90, 112, 46, { pal: "neo", rot: t * 20, sway: 8 }); };
SCENE.outro = function (svg, u, t) { window.__t = t; function box(i, inner, bg) { var x = 6 + i * 200; return '<clipPath id="ou' + i + '"><rect x="' + x + '" y="8" width="188" height="264" rx="10"/></clipPath><g clip-path="url(#ou' + i + ')"><rect x="' + x + '" y="8" width="188" height="264" fill="' + bg + '"/>' + G("translate(" + x + " 8)", inner) + '</g><rect x="' + x + '" y="8" width="188" height="264" rx="10" fill="none" stroke="#2a2016" stroke-width="3"/>'; }
  return '<g direction="ltr"><rect width="600" height="280" fill="#e9dfc8"/>' + box(0, CI.armchair(94, 182, .58) + CI.shiver({ x: 94, y: 182, s: .7, t: 2 + u % 3, j: .5 }).svg, "#cfe0dc") + box(1, PERSON.front({ x: 94, y: 318, s: 1.3, breath: .5 + .5 * Math.sin(t * 1.8), outfit: CV.MAN, head: { turn: .2 * Math.sin(t) }, face: { eyes: (t % 2.4) < .12 ? .05 : 1, brows: "neutral", mask: "surgical" } }).svg, "#d9e6ef") + box(2, CV.cassette(94, 134, .92, { rot: 6 + Math.sin(t * 1.5), k: 1, pos: 1 }), "#b9d3d8") + callout("1", 32, 36, ease(u / .3)) + callout("2", 232, 36, ease(u / .3 - .5)) + callout("3", 432, 36, ease(u / .3 - 1)) + "</g>"; };
