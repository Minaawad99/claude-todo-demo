window.CHUNKS = [[0.0, 0.4033, 0.7581], [0.0, 0.5161], [0.0, 0.7447], [0.0, 0.4654], [0.0], [0.0, 0.1279, 0.4806, 0.6741, 0.8778], [0.0, 0.4857], [0.0, 0.2457, 0.6585], [0.0, 0.4677, 0.7516], [0.0, 0.3698, 0.6867], [0.0], [0.0], [0.0, 0.224, 0.5355, 0.7623], [0.0, 0.116, 0.31, 0.728], [0.0, 0.4103], [0.0, 0.5229, 0.771], [0.0, 0.4223, 0.8072], [0.0, 0.3503, 0.623], [0.0, 0.3107, 0.5367, 0.8794], [0.0, 0.2498, 0.6628, 0.7947], [0.0, 0.1864, 0.3877, 0.5799, 0.8885], [0.0, 0.6018], [0.0], [0.0, 0.0964, 0.2703, 0.4302, 0.5928, 0.7525, 0.953], [0.0, 0.1826, 0.3619, 0.534, 0.6988, 0.8546], [0.0, 0.5, 0.7857], [0.0, 0.4286], [0.0, 0.6304]];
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

// ── «الفرن اللي مابيقفلش» — shots. Drawings: draw.js + draw2.js (SF.*, from real pictures, ../refs/SOURCES.md), approved on
// ../review-drawings.jpg. Camera: dead still, then an eased fly onto the part being talked about. People: person kit + measured clips.
var W = [320, 393, 1], Q = { RED: "#c0392b", BLUE: "#4a6f8a", OR: "#bd552f", OL: "#5e653a", INK: "#2a2016", GOLD: "#a77a14", BLOOD: "#a62f27" }, X = SF;
(function () {   // gradients once, first in the page (a url(#id) takes the first element with that id)
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = KH.DEFS + SF.DEFS; document.body.insertBefore(s, document.body.firstChild);
})();
// the drawings carry their own shading (approved without the automatic edge filter) and hold thousands of parts: skip them
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK(line, chunk, delay, length) = 0→1 from there
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function flat(fn) { return function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }; }
function sc(start, cam, fn, tr) { shot(start, cam, flat(fn), { tr: tr || "fade" }); }
function scT(sec, cam, fn, tr) { SH.push({ a: sec, cam: cam, draw: flat(fn), tr: tr || "fade" }); SH.sort(function (p, q) { return p.a - q.a; }); }   // a shot that starts on a second, not on a chunk
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function bg(col) { return '<rect x="-400" y="-400" width="1440" height="1600" fill="' + col + '"/>'; }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="' + f(sz * .34) + '" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" text-anchor="middle" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", bx(0, 0, sz, txt, col, txt.length * sz * .6 + sz * 1.2)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var z = sz / 22, w = txt.length * sz * .6 + sz * 1.2, ax = Math.abs(px - lx) < w / 2 - 14 * z ? px : lx < px ? lx + w / 2 - 12 * z : lx - w / 2 + 12 * z, a = clamp(k * 1.6), b = clamp((k - .5) / .4), ex = lerp(px, ax, a), ey = lerp(py, ly, a), d = "M" + f(px) + " " + f(py) + " L" + f(ex) + " " + f(ey);
  return X.S(d, "#fff", 5 * z, ' opacity=".7"') + X.S(d, Q.INK, 1.9 * z) + X.E(px, py, 5 * z, 5 * z, Q.INK, 0) + '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(5 * z) + '" fill="none" stroke="#fff" stroke-width="' + f(1.6 * z) + '"/>' + op(b, bx(lx, ly, sz, txt, col, w)); }
function big(x, y, s, sz, col, halo) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:800 ' + sz + 'px \'Noto Serif\';fill:' + col + '" paint-order="stroke" stroke="' + (halo || PAPER) + '" stroke-width="' + f(sz * .09 + 4) + '" stroke-linejoin="round">' + s + "</text>"; }
function ask(x, y, sz, k, t, halo) { k = pop(k); return k <= 0 ? "" : G("translate(" + x + " " + f(y + 5 * Math.sin(t * 3)) + ") scale(" + f(k * 100) / 100 + ")", big(0, sz * .34, "?", sz, Q.OR, halo)); }
function frameBox(x, y, w, h, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G("translate(" + f(x + w / 2) + " " + f(y + h / 2) + ") scale(" + f(k * 100) / 100 + ") translate(" + f(-w / 2) + " " + f(-h / 2) + ")", '<rect width="' + w + '" height="' + h + '" fill="' + PAPER + '"/>' + X.clip("M0 0 h" + w + " v" + h + " h-" + w + "Z", inner) + '<rect width="' + w + '" height="' + h + '" fill="none" stroke="#2a2016" stroke-width="2.6"/>'); }
function xmark(x, y, s, k) { k = clamp(k); if (k <= 0) return ""; var a = clamp(k * 2), b = clamp(k * 2 - 1), d = "M-26 -26 L" + f(-26 + 52 * a) + " " + f(-26 + 52 * a) + (b > 0 ? " M26 -26 L" + f(26 - 52 * b) + " " + f(-26 + 52 * b) : ""); return G("translate(" + x + " " + y + ") scale(" + s + ")", X.S(d, "#fff", 17) + X.S(d, Q.RED, 11)); }
// a fat arrow along a cubic that draws itself
function arr(p, k, col, w) { k = clamp(k); if (k <= 0) return ""; w = w || 12; var i, d = "", q, r; function at_(v) { var u = 1 - v; return [u * u * u * p[0] + 3 * u * u * v * p[2] + 3 * u * v * v * p[4] + v * v * v * p[6], u * u * u * p[1] + 3 * u * u * v * p[3] + 3 * u * v * v * p[5] + v * v * v * p[7]]; }
  for (i = 0; i <= 20; i++) { q = at_(k * i / 20); d += (i ? " L" : "M") + f(q[0]) + " " + f(q[1]); } r = at_(Math.max(0, k - .06)); var a = Math.atan2(q[1] - r[1], q[0] - r[0]) * 57.3;
  return X.S(d, Q.INK, w + 4) + G("translate(" + f(q[0]) + " " + f(q[1]) + ") rotate(" + f(a) + ")", '<path d="M' + w * 1.7 + ' 0 L' + -w * .9 + " " + -w * 1.6 + " L" + -w * .9 + " " + w * 1.6 + 'Z" fill="' + col + '" stroke="#2a2016" stroke-width="2.4" stroke-linejoin="round"/>') + X.S(d, col, w); }

// ── people ──
function man(x, y, s, clip, t, outfit, face, o) { var p = MOCAP.pose(clip, Math.max(0, Math.min(MOCAP.clip(clip).dur - .02, t)), (o && o.hands) || ["relaxed", "relaxed"]), bl = (window.__t + x * .01) % 3.4 < .13 ? .1 : 1; return PERSON.front(Object.assign({ x: x, y: y, s: s, outfit: outfit, legs: "stand", breath: (Math.sin(window.__t * 1.7 + x) + 1) / 2 }, p, o || {}, { face: Object.assign({ eyes: 1, brows: "neutral", mouth: "neutral" }, face, bl < 1 ? { eyes: bl } : {}) })); }
function foot(x, y, w) { return X.E(x, y, w, 12, Q.INK, 0, 0, ' opacity=".26" filter="url(#sfB5)"'); }
// the back of the hand really touches the forehead: the measured arm is moved onto it while it is up
function wipe(x, y, s, t) { var p = MOCAP.pose("foreheadHand", t, ["relaxed", "flat"]), q = Object.assign({ x: x, y: y, s: s, outfit: "chef", legs: "stand", breath: (Math.sin(window.__t * 1.7) + 1) / 2, face: { eyes: .7, brows: "worried", mouth: "neutral", look: [-.4, .3] } }, p), J = PERSON.front(q).joints, i = J.wr[0][1] < J.wr[1][1] ? 0 : 1, a = q.arms[i], up = sm(120, 40, Math.hypot(J.wr[i][0] - J.head[0], J.wr[i][1] - J.head[1]) / s), b = (a.rot || 0) * Math.PI / 180, tx = J.head[0] + (i ? 8 : -8) * s, ty = J.head[1] - (15 + 17 * Math.pow(Math.sin(b), 2)) * s, ex = (tx - Math.cos(b) * 24 * s - J.wr[i][0]) / s * up, ey = (ty - Math.sin(b) * 24 * s - J.wr[i][1]) / s * up; a.front = up > .3; a.rel = [a.rel[0] + ex, a.rel[1] + ey]; if (a.elRel) a.elRel = [a.elRel[0] + ex * .35, a.elRel[1] + ey * .35]; return PERSON.front(q); }

// ── the places ──
function testis() { return G("translate(20 14) scale(.45)", X.testis()); }
// a few glowing dots that travel along the real path of the coil: head, body, tail of the epididymis
var EPI = [[300, 262], [352, 262], [400, 318], [402, 392], [406, 470], [404, 560], [408, 640], [420, 694]];
function along(p, u) { var n = p.length - 1, q = clamp(u) * n, i = Math.min(n - 1, Math.floor(q)), k = q - i; return [lerp(p[i][0], p[i + 1][0], k), lerp(p[i][1], p[i + 1][1], k)]; }
function dots(p, n, sp, r) { var o = "", i; for (i = 0; i < n; i++) { var v = (window.__t * sp + i / n) % 1, q = along(p, v); o += op(Math.min(1, v * 8, (1 - v) * 8), X.C(q[0], q[1], r, "#ffe9a8", r * .36) + X.C(q[0] - r * .25, q[1] - r * .25, r * .35, "#fff", 0)); } return o; }
function wall() { var o = bg("#cbb999"), i; for (i = 0; i < 18; i++) o += X.S("M" + (440 + (i % 5) * 54) + " -60 V840", "#b9a682", 1.4) + X.S("M440 " + (i * 54 - 54) + " H720", "#b9a682", 1.4); return o; }
function ovenRoom(t, tc, n) { return wall() + (n == null ? "" : G("translate(546 116)", '<rect x="-62" y="-74" width="124" height="148" fill="url(#sfWood)" stroke="#2a2016" stroke-width="2.6"/><rect x="-50" y="-62" width="100" height="124" fill="#a9d0e2" stroke="#2a2016" stroke-width="1.8"/>' + op(1 - n, X.C(8, -14, 22, "#ffd35a", 2) + X.C(2, -20, 8, "#fff3c0", 0)) + op(n, '<rect x="-50" y="-62" width="100" height="124" fill="#1b2446" stroke="#2a2016" stroke-width="1.8"/>' + X.C(10, -18, 19, "#e9e4cf", 1.8) + X.C(4, -22, 4, "#cfc8ab", 0) + X.C(15, -10, 5, "#cfc8ab", 0) + [[-32, -44], [-22, 12], [30, 30], [-38, 40], [36, -48]].map(function (p) { return X.C(p[0], p[1], 1.8, "#fff", 0); }).join("")) + X.S("M0 -62 V62 M-50 0 H50", "#2a2016", 6) + X.S("M0 -62 V62 M-50 0 H50", "#b98246", 3.4))) +
  X.oven() + X.rack(96, 560, 210, 2, { n: 3 }) + foot(520, 790, 96) + wipe(520, 556, 1.12, tc % 5.4).svg + op((n || 0) * .34, '<rect x="-400" y="-400" width="1440" height="1600" fill="#101a3c"/>'); }
function floorRoom() { var o = bg("#cbb999") + '<rect x="-400" y="640" width="1440" height="700" fill="#a98f6b" stroke="#2a2016" stroke-width="2.4"/>', j; for (j = 0; j < 6; j++) o += X.S("M-400 " + (680 + j * 34) + " H1040", "#8f7550", 1.6); return o + X.E(320, 676, 250, 22, "#2a1a0c", 0, 0, ' opacity=".35" filter="url(#sfB12)"'); }
function topPile(n) { var o = "", i; for (i = 0; i < n; i++) o += X.loaf(150 + (i % 5) * 82, 190 - Math.floor(i / 5) * 24 - (i % 2) * 6, 52, 15, { seed: i + 30, th: 6, flat: 1, rot: (X.R(i) - .5) * 16 }); return o; }
function drop(x0, y0, x1, y1, u, rx, seed) { if (u <= 0) return ""; var k = clamp(u / .62), y = y0 + (y1 - y0) * k * k, b = u > .62 ? 16 * Math.exp(-(u - .62) * 7) * Math.abs(Math.sin((u - .62) * 13)) : 0; return X.loaf(lerp(x0, x1, k), y - b, rx, rx * .36, { seed: seed, rot: (1 - k) * 60 * (x1 > x0 ? 1 : -1), old: seed % 2 }); }
function bubble(x, y, inner, k) { k = pop(k); if (k <= 0) return ""; return G("translate(" + x + " " + y + ") scale(" + f(k * 100) / 100 + ") translate(" + -x + " " + -y + ")", X.C(x, y, 152, "#f6eedb", 4) + X.clip("M" + (x - 152) + " " + y + " a152 152 0 1 1 304 0 a152 152 0 1 1 -304 0", inner) + X.C(x, y, 152, "url(#khin)", 0) + '<circle cx="' + x + '" cy="' + y + '" r="152" fill="none" stroke="#2a2016" stroke-width="5"/>'); }
function routes(t, a1, a2, b1, b2, m) { return '<g filter="url(#sfSh)">' + X.tube(X.CR(X.serp([[320, -30], [322, 70], [318, 190]], 74, 58), false, 1.35), 28, X.col.FLESH, { sw: 4 }) + "</g>" + arr([286, 236, 250, 300, 200, 320, 172, 372], a1, "#ecc64a", 13) + arr([354, 236, 390, 300, 440, 320, 468, 372], a2, "#f0a64a", 13) + bubble(166, 556, G("translate(-84 356) scale(.5)", X.bladder()), b1) + bubble(474, 556, X.macro(432, 560, 88, m == null ? .5 : m), b2) + chip(166, 742, "1 مع البول", Q.GOLD, b1 - .3) + chip(474, 742, "2 الجسم يفكّه", Q.OR, b2 - .3); }
function tissue(seed, n, h) { return bg("#f3d9cc") + X.between(-20, -20, 660, h || 800, seed, n).replace(/<g /, '<g opacity=".5" '); }

// ── 4–5 · where are they made? the testis cut open, then into its tubes, thin as thread ──
sc(4, flies(W, [[5, 0, .15, 1.6, [214, 500, 2.05]]]), function (u, t) {
  return testis() + ask(560, 150, 170, (u - .1) / .35 * (1 - KK(5, 0, -.1, .3)), t) + op(1 - KK(5, 0, .3, .4), lab(110, 470, 104, 236, "الخصية", Q.OR, KK(4, 0, .5, .5))) + lab(196, 520, 164, 652, "أنابيب رفيعة", Q.OR, KK(5, 1, .3, .5), 12); });
hud([5, 1], [5, 2], function (u, t) { var k = u - 1.0; return k <= 0 ? "" : '<g data-flat="1">' + frameBox(420, 34, 184, 218, G("translate(92 100) scale(.62)", X.reel()) , k / .35) + chip(512, 280, "زي الخيط", Q.OL, k / .35 - .4, 22) + "</g>"; });
sc([5, 2], flies([320, 393, 1.02], []), function (u, t) { var k = sm(.1, 1.9, u), day = Math.round(74 * sm(.3, 2.3, u)), x0 = lerp(640, -20, k);
  return X.clip("M" + f(x0) + " 0 H700 V470 H" + f(x0) + "Z", G("translate(0 -20)", X.stages(250))) + chip(554, 130, "خلية أم", Q.RED, (u - .2) / .35, 21) + chip(112, 130, "حيوان منوي", Q.BLUE, (u - 1.75) / .35, 21) +
    [[508, "الشهر ١", 0, 30, -3], [320, "الشهر ٢", 30, 30, 2], [132, "نص كمان", 60, 14, -2]].map(function (q, i) { return G("translate(" + q[0] + " 500) scale(" + f(pop((u - .15 - i * .22) / .35) * 100) / 100 + ")", X.calSheet(0, 0, 1.36, q[1], q[4], { c: Q.OL, done: Math.max(0, Math.min(q[3], day - q[2])) })); }).join("") + chip(320, 700, day + " يوم", Q.OR, (u - .3) / .35, 34); });
// ── 6 · finished, but the tail does not move yet ──
sc(6, flies([430, 300, 1.22], [[6, 1, -.35, 1.3, [180, 440, 1.15]]]), function (u, t) { var tw = T_(6, 1), a = .05 + .16 * Math.max(0, Math.sin(Math.min(1, tw / .7) * Math.PI));
  return '<rect x="-400" y="-400" width="1440" height="1600" fill="url(#sfField)"/>' + X.sperm(470, 270 + 3 * Math.sin(t * 1.3), 232, { a: -32, amp: a, ph: 1 + 5 * Math.min(1, tw / .7), bend: .035, len: 8 }) + op(1, lab(548, 196, 520, 78, "الطربوش", Q.OR, KK(6, 0, .05))) + op(1 - KK(6, 1, .5), lab(440, 296, 496, 440, "المادة الوراثية", Q.BLUE, KK(6, 0, .25))) + lab(120, 494, 250, 640, "الديل… واقف", Q.INK, KK(6, 1, .2, .5), 26); });
// ── 7 · the epididymis: one tube coiled on itself; pull it straight and it is six metres ──
sc(7, flies(W, [[7, 0, 0, 1.15, [384, 330, 1.85]], [7, 1, .15, 1.4, [400, 560, 1.75]]]), function (u, t) { return testis() + dots(EPI, 14, .16, 5) + op(1 - KK(7, 1, .2, .4), lab(372, 292, 452, 206, "البربخ", Q.OL, KK(7, 0, .15, .5), 13)) + lab(408, 520, 502, 470, "ماسورة واحدة", Q.OR, KK(7, 1, .5, .5), 13); });
scT(CS(7, 2) - .5, flies(W, []), function (u, t) { var U = 650 / 6, gy = 742, s = 1.75 * U / 400, top = gy - 6 * U, k = ease((u - .45) / 1.05), i, out = bg("#dfe6e4"), n = 1 - k;
  function m(j) { return PERSON.front({ x: 470, y: gy - 208 * s - j * 1.75 * U, s: s, outfit: "casual", legs: "stand", breath: .5, head: { tilt: 0, turn: -.35 }, face: { eyes: 1.1, brows: "raised", mouth: "smile", look: [-.6, lerp(.3, -.6, k)] }, arms: MOCAP.pose("shrugDoc", 0, ["relaxed", "relaxed"]).arms }).svg; }
  out += '<rect x="-400" y="' + (gy - 2) + '" width="1440" height="600" fill="#b9ab8c" stroke="#2a2016" stroke-width="2"/>'; for (i = 0; i <= 6; i++) out += X.S("M20 " + f(gy - i * U) + " H620", "#a9b9b7", 1.2, ' stroke-dasharray="5 7"') + X.S("M20 " + f(gy - i * U) + " h26", Q.INK, 3) + big(66, gy - i * U + 8, String(i), 22, Q.INK, "#dfe6e4"); out += X.S("M33 " + gy + " V" + f(top), Q.INK, 3);
  out += X.clip("M300 " + f(gy - Math.max(1.745, 6 * k) * U) + " H640 V800 H300Z", '<g opacity=".34">' + m(3) + m(2) + m(1) + "</g>") + m(0);
  // the coil shrinks while the straight part grows out of its top
  var h = 190 * n, y1 = gy - 12 - h, y2 = lerp(y1, top, k), ax = [[182, gy - 14], [182, gy - 14 - h * .5], [182, y1]], coil = h > 26 ? X.CR(X.serp(ax, 66, 26), false, 1) : "M182 " + gy, d = coil + " C" + 182 + " " + f(lerp(y1, y2, .3)) + " 192 " + f(lerp(y1, y2, .6)) + " 178 " + f(y2);
  return out + '<g filter="url(#sfSh)"><rect x="90" y="' + (top - 20) + '" width="190" height="700" fill="none"/>' + X.tube(d, 17, X.col.FLESH, { sw: 3.2 }) + "</g>" + op(sm(.05, .3, k), X.S("M234 " + f(y2) + " V" + gy + " M224 " + f(y2) + " h20 M224 " + gy + " h20", Q.OR, 3)) + chip(316, lerp(650, 400, k), f(6 * k).replace(".0", "") + " متر", Q.OR, (u - .4) / .3, 34); });
// ── 8 · a few days inside: they learn to swim, then wait at the end ──
sc(8, flies([320, 393, 1.04], [[8, 0, .7, 1.5, [320, 390, 1.95]]]), function (u, t) { var am = lerp(.05, .55, KK(8, 1, -.1, .9)); return bg(PAPER) + paper() + X.between(-20, -20, 660, 800, 3, 60) + X.capil(96, 92, 36, 4, 10) + X.capil(588, 730, 38, 7, 50) + X.epiCut(320, 390, 336) +
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(function (i) { var a = i * 2.4 + u * .16 + .5 * Math.max(0, T_(8, 1) - .2) * (.6 + .6 * X.R(i)) * .5, q = 25 * Math.sqrt(i); return X.sperm(320 + Math.cos(a) * q, 390 + Math.sin(a) * q, 26, { a: a * 57.3 + 95, seed: i, amp: am, len: 4 }); }).join("") + op(1 - KK(8, 2, -.2, .3), lab(432, 320, 408, 234, "شعيرات البطانة", Q.OR, KK(8, 0, 1.0, .5), 13)) + op(1 - KK(8, 2, -.2, .3), lab(196, 420, 232, 552, "خلايا البربخ", Q.BLUE, KK(8, 0, 1.4, .5), 13)); });
sc([8, 2], flies([320, 393, 1.0], []), function (u, t) { return G("translate(-46 -40) scale(1.12)", X.duct()) + chip(360, 150, "آخر البربخ", Q.OL, (u - .15) / .35, 28) + chip(330, 700, "مستنيين", Q.BLUE, (u - .45) / .35, 28); });
// ── 9 · like a bakery that runs day and night, with a small shelf ──
sc(9, flies(W, [[9, 2, -.1, 1.4, [214, 610, 1.72]]]), function (u, t) { var v = T_(9, 1), n = v <= 0 ? 0 : v < .7 ? ease(v / .7) : 1 - ease((v - .8) / .6); return ovenRoom(t, u + .15, n) + lab(200, 622, 330, 520, "الرف", Q.OR, KK(9, 2, .6, .5), 16); });
// ── 10 · the shelf is full ──
function fullRack(u) { return floorRoom() + X.rack(118, 210, 400, 5, { n: 4, high: u > .5 ? 3 : u > .2 ? 2 : 1, old: 1 }); }
sc(10, still(320, 393, 1), function (u, t) { return fullRack(u) + topPile(Math.min(9, Math.floor((u - .45) / .06))) + drop(500, 180, 566, 722, u - .75, 60, 44) + drop(140, 180, 74, 706, u - .95, 58, 43) + drop(420, 170, 452, 748, u - 1.12, 52, 45) + ask(566, 100, 110, (u - .5) / .35, t, "#cbb999"); });
// ── 11 · two routes ──
sc(11, still(320, 393, 1), function (u, t) { return routes(t, sm(.1, .55, u), sm(.3, .75, u), (u - .35) / .35, (u - .55) / .35); });
// ── 12 · the first: out with the urine ──
sc(12, flies([320, 350, 1.04], [[12, 1, .1, 1.6, [320, 560, 1.85]], [12, 3, -.1, 1.2, [320, 393, 1]]]), function (u, t) { return G("translate(-20 26) scale(.68)", X.bladder()) + op(1, lab(320, 226, 320, 112, "البول", Q.GOLD, KK(12, 0, .2))) + lab(196, 306, 96, 640, "الحبل الناقل", Q.BLUE, KK(12, 3, .5, .4)) + lab(428, 540, 540, 640, "البروستاتا", Q.OL, KK(12, 3, .7, .4)) + lab(322, 610, 408, 700, "نازل مع البول", Q.OR, KK(12, 1, .7, .5), 13); });
// ── 13 · the second: it dies where it is, a cell swallows it, and its parts are used again ──
sc(13, flies([320, 393, 1], [[13, 1, 0, 1.0, [380, 380, 1.3]]]), function (u, t) { var d = KK(13, 1, .1, .7), a = lerp(.5, .02, sm(0, 1, clamp(d * 1.1))), y = 380 + 24 * d + 4 * Math.sin(t * 1.4), o = { a: 172 - 8 * d, amp: a, ph: 9 * CS(13, 0) + 9 * (Math.min(u, .9)), bend: .03 * d, len: 3.6 };
  return tissue(12, 26) + op(1 - d, X.sperm(230, y, 150, o)) + op(d, X.sperm(230, y, 150, Object.assign({ dead: 1 }, o))) + chip(400, 600, "عمره خلص", Q.INK, KK(13, 1, .12, .3), 24); });
sc([13, 2], flies([320, 400, 1.02], [[13, 2, 1.0, 1.1, [270, 416, 1.75]]]), function (u, t) { return tissue(12, 26) + X.macro(216, 400, 190, clamp(.12 + u / 1.7)) + op(1 - KK(13, 2, 1.1, .4), lab(150, 310, 124, 92, "خلية بلعمية", Q.OR, KK(13, 2, .1, .5))) + lab(256, 424, 330, 560, "بيتفكّ هنا", Q.INK, KK(13, 2, 1.3, .4), 14); });
function parts(t, u) { var K = ["sfNb", "sfAcr", "sfFat", "sfNr", "sfVac"], o = "", i, R0 = X.R; for (i = 0; i < 46; i++) { var v = (R0(i * 3.1) + u * .22) % 1, x = 230 + 330 * v * (.5 + .7 * R0(i)) + 20 * Math.sin(i), y = 250 + 330 * Math.pow(v, 1.3) + (R0(i * 7) - .5) * 90 * (1 - v), w = "M" + f(x) + " " + f(y) + " q6 -10 12 0 t12 0 t12 0"; if (v < .95) o += op(Math.min(1, v * 9, (.95 - v) * 12), i % 3 ? X.C(x, y, 7 + 6 * R0(i), "url(#" + K[i % 5] + ")", 1.6) + X.E(x - 3, y - 3, 3, 1.8, "#fff", 0, -30, ' opacity=".8"') : X.S(w, Q.INK, 6) + X.S(w, K[i % 5] === "sfNb" ? "#6f8fb6" : "#f2bb86", 3.4)); } return o; }
sc([13, 3], flies([322, 338, 1.1], [[13, 3, .45, 1.1, [330, 420, 1.06]]]), function (u, t) { return tissue(21, 20, 560) + X.macro(176, 200, 150, 1, { noPrey: 1, noArms: 1 }) + X.vessel(-60, 560, 780, 150) + parts(t, u + 1.5) + lab(338, 330, 486, 190, "بروتين ودهون وسكر", Q.OR, KK(13, 3, .35, .4)) + lab(400, 640, 400, 752, "رجعوا للدم", Q.BLOOD, KK(13, 3, .8, .4)); });
// ── 14 · like stale bread ground into breadcrumbs ──
var BOARD = '<rect x="-60" y="381" width="348" height="39" fill="url(#sfWood)" stroke="#2a2016" stroke-width="2.8"/>' + X.S("M-60 394 q110 -5 200 0 t146 0 M-60 408 q110 5 200 0 t146 0", "#8d5b28", 1.4, ' opacity=".55"');
function crate() { var o = '<rect x="372" y="672" width="216" height="66" fill="url(#sfWood)" stroke="#2a2016" stroke-width="2.6"/>', j; for (j = 0; j < 4; j++) o += X.S("M375 " + f(672 + (j + .6) * 16.5) + " q65 " + (j % 2 ? 5 : -5) + " 108 0 t102 0", "#8d5b28", 1.4, ' opacity=".55"'); return o; }
sc(14, flies(W, [[14, 1, .3, 1.4, [190, 400, 1.42]]]), function (u, t) { return bg("#dccbab") + '<rect x="-400" y="716" width="1440" height="600" fill="#a98f6b" stroke="#2a2016" stroke-width="2.4"/><rect x="40" y="544" width="40" height="190" fill="url(#sfWoodX)" stroke="#2a2016" stroke-width="2.6"/>' + X.E(480, 744, 130, 14, "#2a1a0c", 0, 0, ' opacity=".3" filter="url(#sfB5)"') + crate() + X.loaf(474, 660, 82, 22, { seed: 51, old: 1, flat: 1 }) + X.loaf(490, 636, 78, 21, { seed: 52, old: 1, flat: 1 }) + X.loaf(468, 612, 80, 21, { seed: 53, old: 1, flat: 1 }) + G("translate(10 90) scale(1.08)", X.mill({ board: BOARD })) + X.bowl(96, 452, 84) + op(1 - KK(14, 1, .4, .4), lab(490, 612, 540, 540, "عيش بايت", Q.INK, KK(14, 0, .15))) + lab(96, 430, 190, 560, "بقسماط", Q.OR, KK(14, 1, .7, .5), 18); });
// ── 15 · which one is the bigger? the scientists still disagree ──
sc(15, flies([320, 236, 1.09], [[15, 1, -.35, 1.2, W]]), function (u, t) { var c = Math.max(0, t - CS(15, 1) + .35), p = 1 + .05 * Math.max(0, Math.sin(t * 4)), q = 1 + .05 * Math.max(0, Math.sin(t * 4 + Math.PI));
  function pulse(x, s, inner) { return G("translate(" + x + " 114) scale(" + s.toFixed(3) + ") translate(" + -x + " -114)", inner); }
  return pulse(166, p, frameBox(56, 26, 220, 176, G("translate(-30 -8) scale(.28)", X.bladder()), u / .3)) + pulse(474, q, frameBox(364, 26, 220, 176, X.macro(82, 90, 64, .5), (u - .15) / .3)) + ask(320, 114, 100, (u - .3) / .35, t) + foot(150, 716, 80) + foot(442, 716, 80) + man(150, 500, 1, "shrugDoc", c, "doctor", { brows: "raised", mouth: "frown", glasses: true }, { hands: ["open", "open"] }).svg + man(442, 500, 1, "shrug", c + .2, "doctor", { brows: "raised", mouth: "o", moustache: true }, { hands: ["open", "open"], age: "old" }).svg; });
// ── 16 · sometimes on their own, asleep: normal ──
sc(16, flies(W, [[16, 1, -.2, 1.5, [396, 440, 1.3]]]), function (u, t) { return X.night(); });
hud([16, 2], 17, function (u) { return '<g data-flat="1">' + chip(320, 716, "وده طبيعي", Q.OL, (u - .05) / .35, 32) + "</g>"; });
// ── 17 · a long time: more of them, but weaker movement ──
sc(17, flies([320, 250, 1.28], [[17, 1, -.35, 1.2, W], [17, 2, .3, 1.4, [320, 520, 1.22]]]), function (u, t) { var n = Math.round(lerp(6, 74, KK(17, 1, -.2, 1.1))); return X.field(320, 196, 172, 22, { L: 26, v: 1.1, seed: 2 }) + X.field(320, 580, 172, n, { L: 24, v: .3, dead: .5, seed: 5 }) + chip(320, 52, "بعد يومين", Q.OL, (u - .2) / .35, 24) + chip(320, 748, "بعد مدة طويلة", Q.OR, KK(17, 1, 0, .35), 24); });
hud([17, 1], 18, function (u) { return '<g data-flat="1">' + arr([574, 560, 574, 520, 574, 460, 574, 400], (u - .1) / .5, Q.OL, 12) + chip(566, 614, "العدد", Q.OL, u / .35, 25) + "</g>"; });
hud([17, 2], 18, function (u) { return '<g data-flat="1">' + arr([66, 400, 66, 440, 66, 500, 66, 548], (u - .1) / .5, Q.RED, 12) + chip(74, 614, "الحركة", Q.RED, u / .35, 25) + "</g>"; });
// ── 18 · so the lab asks for two to seven days ──
sc(18, flies([260, 430, 1.16], [[18, 1, -.1, 1.4, [440, 300, 1.42]], [18, 2, .85, .95, W]]), function (u, t) { var i, o = bg("#dfe7e6"), k = Math.floor(6 * KK(18, 2, .05, .75)); for (i = -2; i < 11; i++) o += X.S("M" + i * 80 + " -160 V640", "#c5d1d0", 1.6) + X.S("M-160 " + i * 80 + " H800", "#c5d1d0", 1.6);
  return o + '<rect x="-400" y="640" width="1440" height="700" fill="url(#sfWhite)" stroke="#2a2016" stroke-width="2.6"/>' + G("translate(-60 -8) scale(1.27)", X.scope()) + X.calSheet(490, 210, 1.9, "المواعيد", 3, { ring: k > 0 ? [2, 1 + k] : null, c: Q.OL }) + X.S("M232 500 L434 520", Q.INK, 2) + X.field(520, 520, 88, 16, { L: 17, seed: 9 }) + chip(500, 716, "2 لـ 7 أيام", Q.OL, KK(18, 2, .6, .35), 30); });
// ── 19 · the myth ──
sc(19, flies([172, 446, 1.7], [[19, 1, .35, 1.3, W]]), function (u, t) { var n = Math.floor(60 * sm(.1, 2, u)), p = "", i; for (i = 0; i < n; i++) { var r = Math.floor(i / 10), dr = ease((u - .1 - i * .031) / .35); p += X.sperm(60 + (i % 10) * 27 + r * 12 + 8 * X.R(i), lerp(-60, 430 - r * 32 + 10 * X.R(i * 3), dr), 30, { a: (X.R(i * 5) - .5) * 70, seed: i, amp: .15, len: 2.8, dead: 1 }); }
  return G("translate(-22 96) scale(1.12)", X.E(180, 470, 160, 20, Q.INK, 0, 0, ' opacity=".25" filter="url(#sfB5)"') + p) + foot(462, 782, 96) + man(462, 500, 1.3, "crossNo", 2.75 + (t - CS(19, 2)), "doctor", { brows: KK(19, 2) > .5 ? "neutral" : "worried", mouth: "talk", jaw: t > CS(19, 2) ? .15 + .2 * Math.abs(Math.sin(t * 9)) : .05 }, { hands: ["flat", "flat"] }).svg + xmark(172, 470, 3.6, (t - CS(19, 2) + .05) / .35) + chip(176, 730, "مفيش دليل", Q.RED, KK(19, 3, .1, .35), 30); });
// ── 20 · testosterone: the molecule, then the study, its one peak, and the stamp ──
function testo(x, y, s, t) {   // the real skeleton: rings A, B, C, D, =O on C3, C4=C5, OH on C17, methyls on C10 and C13
  var V = [[-.866, -.5], [0, -1], [.866, -.5], [.866, .5], [0, 1], [-.866, .5], [1.732, -1], [2.598, -.5], [2.598, .5], [1.732, 1], [1.732, -2], [2.598, -2.5], [3.464, -2], [3.464, -1], [4.415, -2.309], [5.003, -1.5], [4.415, -.691], [-1.732, 1], [4.72, -3.26], [.866, -1.5], [3.464, -3]],
    B = [[0, 1], [1, 2], [2, 3], [3, 4, 2], [4, 5], [5, 0], [2, 6], [6, 7], [7, 8], [8, 9], [9, 3], [6, 10], [10, 11], [11, 12], [12, 13], [13, 7], [12, 14], [14, 15], [15, 16], [16, 13], [5, 17, 2], [14, 18], [2, 19], [12, 20]], o = "";
  function at_(i) { var a = Math.sin(t * 1.1) * .06, px = V[i][0] - 1.7, py = V[i][1] + 1, c = Math.cos(a), n = Math.sin(a); return [x + s * (px * c - py * n), y + s * (px * n + py * c)]; }
  B.forEach(function (b) { var p = at_(b[0]), q = at_(b[1]), l = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = -(q[1] - p[1]) / l * s * .09, ny = (q[0] - p[0]) / l * s * .09; (b[2] ? [-1, 1] : [0]).forEach(function (e) { var d = "M" + f(p[0] + nx * e) + " " + f(p[1] + ny * e) + " L" + f(q[0] + nx * e) + " " + f(q[1] + ny * e), w = b[2] ? s * .1 : s * .15; o += X.S(d, Q.INK, w + 3.4) + X.S(d, "#b9b3a6", w) + X.S(d, "#fff", w * .3, ' opacity=".7" transform="translate(-1.5 -1.5)"'); }); });
  V.forEach(function (v, i) { var p = at_(i), ox = i === 17 || i === 18, r = s * (ox ? .27 : .22); o += X.C(p[0], p[1], r, ox ? "#d2453a" : "#5a6470", 2.2) + X.C(p[0], p[1], r, "url(#khv)", 0) + X.E(p[0] - r * .35, p[1] - r * .4, r * .34, r * .22, "#fff", 0, -35, ' opacity=".75"'); });
  var h = at_(18), hx = h[0] + s * .42, hy = h[1] - s * .3; return o + X.C(hx, hy, s * .15, "#f4f1ea", 2) + X.E(hx - 3, hy - 3, 3.4, 2.4, "#fff", 0); }
sc(20, flies(W, []), function (u, t) { return testo(318, 402, 75, t) + chip(320, 660, "هرمون الدكورة", Q.BLUE, KK(20, 1, 0, .35), 32) + ask(250, 170, 150, KK(20, 1, .35, .35) * .999, t) + arr([92, 330, 92, 280, 92, 220, 92, 150], (u - .5) / .5, Q.OL, 14); });
function study(t, c, day7, st) { var i, VV = [100, 101, 99, 102, 100, 104, 146, 101], X0 = function (i) { return 156 + i * 52; }, Y0 = function (v) { return 560 - (v - 60) * 3.5; }, ln = VV.map(function (v, i) { return X0(i) + " " + f(Y0(v)); }).join(" L"), xe = lerp(140, 540, c);
  var o = '<g filter="url(#sfSh)"><g transform="rotate(-2 320 400)"><rect x="70" y="60" width="500" height="650" fill="url(#sfPaper)" stroke="#2a2016" stroke-width="2.6"/>'; for (i = 0; i < 4; i++) o += X.S("M100 " + (100 + i * 17) + " H" + (i === 3 ? 380 : 540), "#8f8576", i ? 4 : 9, ' opacity=".6"'); for (i = 0; i < 6; i++) o += X.S("M130 " + (560 - i * 62) + " H540", "#d6cab0", 1.4); o += X.S("M130 220 V560 H546", Q.INK, 3);
  o += X.clip("M100 160 H" + f(xe) + " V575 H100Z", '<path d="M' + ln + " L" + X0(7) + ' 560 L156 560 Z" fill="#4a6f8a" opacity=".16"/>' + X.S("M" + ln, Q.BLUE, 5) + VV.map(function (v, i) { return i === 6 ? "" : X.C(X0(i), Y0(v), 6, Q.BLUE, 2); }).join(""));
  for (i = 0; i < 8; i++) o += '<text x="' + X0(i) + '" y="588" text-anchor="middle" style="font:800 20px \'Noto Serif\';fill:' + (i === 6 && day7 > .5 ? Q.OR : Q.INK) + '">' + (i + 1) + "</text>";
  o += '<text x="340" y="622" text-anchor="middle" style="font:700 19px \'Noto Sans Arabic\';fill:#2a2016">أيام الامتناع</text>'; if (xe > X0(6)) o += X.C(X0(6), Y0(146), 11 * pop((xe - X0(6)) / 40) + 2 * Math.sin(t * 5), Q.OR, 2); if (day7 > 0) o += op(day7, '<text x="' + X0(6) + '" y="' + f(Y0(146) - 24) + '" text-anchor="middle" style="font:800 22px \'Noto Sans Arabic\';fill:#bd552f">اليوم السابع</text>'); o += "</g></g>";
  if (st > 0) { var k = lerp(2.1, 1, ease(st)); o += '<g transform="translate(300 400) rotate(-16) scale(' + k.toFixed(3) + ') translate(-295 -402)" opacity="' + f(Math.min(.92, st * 1.6)) + '"><rect x="120" y="346" width="350" height="112" rx="12" fill="#fbeee6" fill-opacity=".55" stroke="#c0392b" stroke-width="9"/><rect x="133" y="359" width="324" height="86" rx="6" fill="none" stroke="#c0392b" stroke-width="3"/><text x="295" y="424" text-anchor="middle" style="font:800 58px \'Noto Sans Arabic\';fill:#c0392b">اتسحبت</text></g>'; } return o; }
sc([20, 2], flies(W, [[20, 3, -.1, 1.4, [410, 380, 1.42]], [20, 4, -.25, .8, W]]), function (u, t) { return study(t, lerp(.0, 1, sm(CS(20, 2) + .4, CS(20, 3) + 1.3, t)), KK(20, 3, .8, .4), (t - CS(20, 4) - .15) / .22); });
// ── 21–22 · the link in the bio, over the hook; back to the oven ──
sc(21, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(X.hook(), u, { phase: "in" }); });
sc(22, flies(W, [[23, 1, -.2, 1.3, [250, 300, 1.42]]]), function (u, t) { return u < 1.25 ? LINKHOOK.frame(ovenRoom(t, u + 1.2, 0), Math.max(0, u - .4), { phase: "out" }) : ovenRoom(t, u + 1.2, 0); });
// ── 23 · in short ──
sc([23, 2], still(320, 393, 1), function (u, t) { var lv = 3 - Math.min(2, Math.floor(u / .38)); return floorRoom() + X.rack(118, 210, 400, 5, { n: 4, high: lv, old: lv > 2 }) + topPile(9 - Math.ceil(clamp((u - .05) / .5) * 9)) + arr([92, 250, 40, 330, 40, 450, 66, 590], (u - .15) / .6, "#ecc64a", 14) + arr([548, 250, 600, 330, 600, 450, 574, 590], (u - .3) / .6, "#f0a64a", 14); });
sc([23, 3], flies(W, [[23, 3, .25, 1.0, [226, 540, 1.3]], [23, 4, -.1, .9, [414, 540, 1.3]]]), function (u, t) { return routes(t, 1, 1, 1.4, 1.4, clamp(T_(23, 4) * .7 + .35)); });
sc([23, 5], flies([318, 372, 1.12], [[23, 5, .8, 1.0, W]]), function (u, t) { var p = .5 + .5 * Math.sin(t * 6); return bg("#dfe7e6") + '<rect x="-400" y="700" width="1440" height="600" fill="#b9c4c3" stroke="#2a2016" stroke-width="2.4"/>' + frameBox(228, 40, 184, 210, G("translate(20 -22) scale(.125)", X.testis()) + '<circle cx="62" cy="150" r="' + f(12 + 9 * p) + '" fill="none" stroke="#c0392b" stroke-width="4" opacity="' + f(1 - .6 * p) + '"/>' + X.C(62, 150, 9, "#c0392b", 2), (u - .1) / .3) + foot(170, 706, 90) + foot(462, 706, 90) +
  man(170, 480, 1.06, "worryHands", 2.2 + u, "casual", { brows: "worried", mouth: "frown", look: [.6 * KK(23, 6, -.4), 0] }).svg + man(462, 470, 1.1, "raiseHand", .1 + Math.max(0, t - CS(23, 6) + .75), "doctor", { brows: "neutral", mouth: "talk", jaw: t > CS(23, 6) - .1 ? .15 + .2 * Math.abs(Math.sin(t * 9)) : .05, look: [-.6, .1], glasses: true }).svg + chip(320, 748, "اكشف", Q.OL, KK(23, 6, 0, .3), 34); });
// ── 24 · the guard does not know them: it learned the body's cells before they existed ──
sc(24, flies([340, 575, 1.22], [[24, 3, .7, 1.4, [320, 332, 1.1]]]), function (u, t) { var o = bg("#efe0d4") + '<rect x="26" y="26" width="588" height="330" rx="6" fill="#c39a63" stroke="url(#sfWood)" stroke-width="14"/><rect x="19" y="19" width="602" height="344" rx="8" fill="none" stroke="#2a2016" stroke-width="2.4"/>', i; for (i = 0; i < 180; i++) o += X.C(40 + 560 * X.R(i * 3), 40 + 300 * X.R(i * 7), 1 + 2 * X.R(i), i % 2 ? "#a57c46" : "#dcb981", 0);
  function ph(i, x, y, name, inner, rot) { var k = pop((t - CS(24, 4) - i * .22) / .35); return k <= 0 ? "" : G("translate(" + x + " " + y + ") scale(" + f(k * 100) / 100 + ") translate(" + -x + " " + -y + ")", X.photo(x, y, 1.06, name, inner, rot, 1)); }
  var re = KK(24, 0, .3, .7) * (1 - KK(24, 1, .1, .5)), sp = 512 + 70 * (1 - ease(u / .8)) + 5 * Math.sin(t * 2);
  return o + ph(0, 112, 130, "دم", X.rbc(-14, -18, 25, 20, .8) + X.rbc(18, 8, 23, -30, .7), -4) + ph(1, 250, 126, "عصب", X.neuron(), 3) + ph(2, 388, 130, "عضل", X.muscle(), -2) + ph(3, 526, 126, "جلد", X.skin(), 4) + op(KK(24, 4, .6), '<text x="320" y="306" text-anchor="middle" style="font:800 27px \'Noto Sans Arabic\';fill:#2a2016" paint-order="stroke" stroke="#d9b781" stroke-width="6">المناعة حافظة دول بس</text>') +
    X.wbc(206 + 4 * Math.sin(t * 1.3), 560, 132, { arms: [[.8, -.3, 340 + 40 * re, 480 - 10 * re, 350 + 52 * re, 520, .3]] }) + X.sperm(sp, 560, 82, { a: 172, amp: .4, seed: 1, len: 3 }) + ask(560, 466, 110, KK(24, 1, -.05, .35), t, "#efe0d4") + chip(470, 716, "ظهرت وقت البلوغ", Q.RED, KK(24, 3, -.1, .35), 24) + op(1 - KK(24, 3, .7, .4), lab(170, 620, 180, 716, "خلية مناعة", Q.BLUE, KK(24, 0, .3, .5))); });
// ── 25 · so the body hides them behind a barrier ──
sc(25, flies(W, [[25, 0, .5, 1.5, [270, 330, 1.5]], [25, 2, -.2, 1.1, W]]), function (u, t) { var b = Math.abs(Math.sin(t * 2.6)); return X.barrier() + X.wbc(84 + 16 * b, 330 + 8 * Math.sin(t), 42) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return X.sperm(560 + 26 * Math.sin(i * 2) + 8 * Math.sin(t * .8 + i), 60 + i * 112 + 6 * Math.cos(t * .7 + i), 44, { a: 160 + 40 * X.R(i), seed: i, amp: .4, len: 4 }); }).join("") + lab(84 + 16 * b, 330, 140, 200, "جهاز المناعة", Q.BLOOD, KK(25, 0, .2, .4), 17) + lab(300, 316, 330, 444, "قفل بين الخلايا", Q.BLUE, KK(25, 0, .9, .4), 17) + lab(540, 396, 536, 726, "هنا بتتصنع", Q.OR, KK(25, 2, .2, .4)); });

// ── the hook card, the bumper, the summary picture ──
SCENE.intro = function (svg, t, li) { window.__t = t; var c1 = CS(1), c2 = CS(2), n = ease((t - c1 + .12) / .45), m = ease((t - c2 + .12) / .4), z0 = ease((t - .5) / 1.7), z = lerp(1.62, 1, z0), cx = lerp(420, 320, z0), cy = lerp(560, 393, z0), s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (n < 1) { var k = clamp((t - 2.3) / 1.1); s += G("translate(304 330) scale(" + (.95 * z).toFixed(4) + ") translate(" + f(-cx) + " " + f(-cy) + ")", X.hook()) + chip(304, 596, "+" + count(1000, k) + " في الثانية", Q.RED, (t - 2.25) / .35, 38); }
  if (n > 0 && m < 1) { var q = clamp((t - c1 - .1) / 1.15); s += op(n, G("translate(304 330) scale(.95) translate(-320 -372)", bg("#23262c") + X.field(320, 372, 338, 210, { L: 21, v: 1 })) + chip(304, 596, "+" + count(80, q) + " مليون في اليوم", Q.BLUE, (t - c1) / .35, 38)); }
  if (m > 0) s += op(m, G("translate(304 330) scale(" + (.95 * lerp(1.18, 1, ease((t - c2) / 1.2))).toFixed(4) + ") translate(-320 -393)", bg(PAPER) + paper() + G("translate(-46 -40) scale(1.12)", X.duct()) + ask(530, 130, 190, (t - c2 - .35) / .35, t)));
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return '<rect x="0" y="20" width="180" height="180" fill="#2b2531"/>' + G("translate(90 113) scale(.3)", X.tubule(0, 0, 232, { seed: 4, free: 10 })); };
SCENE.outro = function (svg, u, t) { window.__t = t; return G("translate(8 6) scale(.158)", X.testis()) + arr([196, 150, 220, 150, 226, 110, 250, 92], ease((u - .4) / .5), "#ecc64a", 8) + arr([176, 204, 220, 292, 360, 292, 424, 226], ease((u - .6) / .5), "#f0a64a", 8) + G("translate(228 4) scale(.262)", X.bladder()) + X.clip("M380 20 H600 V285 H380Z", X.macro(452, 142, 60, .95)) + callout("1", 52, 180, ease(u / .3)) + callout("2", 152, 236, ease(u / .3 - .5)) + callout("3", 262, 40, ease(u / .3 - 1)) + callout("4", 500, 232, ease(u / .3 - 1.5)); };
