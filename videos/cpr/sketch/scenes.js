window.CHUNKS = [[0.0, 0.4662, 0.7074], [0.0, 0.5385], [0.0, 0.5], [0.0, 0.4713], [0.0], [0.0, 0.1893, 0.6141], [0.0, 0.4571, 0.8095], [0.0, 0.4276, 0.7138], [0.0], [0.0, 0.2857], [0.0, 0.25, 0.6107], [0.0, 0.2946, 0.6402], [0.0, 0.6022, 0.8011], [0.0, 0.5], [0.0, 0.6614], [0.0, 0.1395, 0.3709, 0.6365, 0.8932], [0.0, 0.3683, 0.7854], [0.0, 0.2458, 0.6279], [0.0, 0.4797], [0.0, 0.2522, 0.7126], [0.0, 0.2569, 0.6877], [0.0, 0.5034, 0.6429], [0.0, 0.3001, 0.9082], [0.0, 0.5141], [0.0, 0.1618, 0.4988, 0.8354], [0.0, 0.1659, 0.4366, 0.5696, 0.7402], [0.0, 0.337, 0.6019, 0.8456], [0.0, 0.5], [0.0, 0.6304]];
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

// ── «إيديك مكان قلبه» (CPR) — shots. Drawings approved on ../review-drawings.jpg: panels.js → parts.js (DR[n](t)), scene.js (the room, CP.scene),
// body.js (the lying body cut open), seine.js. Rule of the episode: after every movement outside, the camera goes in and shows what it does inside.
// Camera: dead still, then an eased fly. Life: the pushes (measured, clip cprFront), the heart, the blood, the wave on the monitor.
var W = [320, 393, 1], RED = "#b3261e", GRN = "#2e7d4f", BLU = "#2f6db0", ORG = "#c96a1f";
(function () { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = CP.DEFS; document.body.insertBefore(s, document.body.firstChild); })();
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };   // the drawings carry their own shading
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function cam(x, y, z) { return [Math.max(320 / z, Math.min(640 - 320 / z, x)), Math.max(393 / z, Math.min(786 - 393 / z, y)), z]; }   // never past the edge of the drawing
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c[2] >= 1 ? cam(c[0], c[1], c[2]) : c; }; }
function sc(start, cm, fn, tr) { shot(start, cm, function (u, d, t) { window.DRX = window.DRX || {}; for (var k in DRX) delete DRX[k]; DR.lb = 1; return '<g data-flat="1">' + DR.dark + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function chp(x, y, txt, col, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", DR.chip(0, 0, txt, col)); }
function lb(px, py, lx, ly, txt, col, k) { return op(k == null ? 1 : k, DR.lab(px, py, lx, ly, txt, col)); }
function xm(x, y, s, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G("translate(" + f(x) + " " + f(y) + ") scale(" + (s * k).toFixed(3) + ")", '<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#c3203a" stroke-width="10" stroke-linecap="round"/>'); }
function room(t, o) { return CP.scene(Object.assign({ t: t }, o || {})); }
function siren(t, k) { var a = .5 + .5 * Math.sin(t * 9); return op(k, '<g style="mix-blend-mode:screen"><rect width="640" height="786" fill="url(#cpSr)" opacity="' + (.75 * a).toFixed(2) + '"/><rect width="640" height="786" fill="url(#cpSb)" opacity="' + (.75 * (1 - a)).toFixed(2) + '"/></g>'); }
(function () { var s = document.querySelector("svg"); s.insertAdjacentHTML("beforeend", '<defs><radialGradient id="cpSr" cx="0" cy=".2" r=".9"><stop offset="0" stop-color="#ff3020"/><stop offset="1" stop-color="#ff3020" stop-opacity="0"/></radialGradient><radialGradient id="cpSb" cx="1" cy=".2" r=".9"><stop offset="0" stop-color="#2060ff"/><stop offset="1" stop-color="#2060ff" stop-opacity="0"/></radialGradient></defs>'); })();

// one unbroken move: the room, through the shirt into the chest (at tin), then up the neck to the brain (at tup)
var b2 = .1715;
function dive(t, tin, tup) { var p = CP.press(t), h = CP.handAt(0), kz = Math.exp(Math.log(1.25) * ease(t / Math.max(.6, tin)) + Math.log(6.67 / 1.25) * ease((t - tin) / 1.5)), up = ease((t - tup) / 1.7), k = kz * (1 + .12 * up);
  function b2s(x, y) { return [h[0] + (x - 948) * b2, h[1] + (y + 88) * b2]; } var fa = b2s(980, 96), fb = b2s(400, 170), z = ease(t / (tin + 1.2)), fx = lerp(lerp(320, fa[0], z), fb[0], up), fy = lerp(lerp(393, fa[1], z), fb[1], up), gx = Math.max(320 / kz, Math.min(640 - 320 / kz, fx)), gy = Math.max(393 / kz, Math.min(786 - 393 / kz, fy)), q = t < tup ? clamp((kz - 3) / 3) : 1; fx = lerp(gx, fx, q); fy = lerp(gy, fy, q);
  var cm = "translate(320 393) scale(" + k.toFixed(4) + ") translate(" + (-fx).toFixed(2) + " " + (-fy).toFixed(2) + ")", inn = clamp((kz - 2.6) / 2.4), feed = clamp((t - tin - 1.6) / (tup + 1.6 - tin - 1.6));
  return DR.dark + (inn < 1 ? G(cm, room(t)) : "") + op(inn, inn > 0 ? DR.dark + G(cm, G("translate(" + h[0] + " " + h[1] + ") scale(" + b2 + ") translate(-948 88)", DR.handsOn(p.c, { sleeve: "#c98a3a" }) + DR.bodyAt(t, { shadow: false, brain: .15 + .85 * feed, art: .1 + .9 * feed, face: .35 + .5 * feed, ox: .55 + .4 * feed }))) : ""); }

// the chest cut, pushed to c by hand (slow, so the squeeze is seen)
function chest(t, c, n, o) { return DR.view(690, -330, 540, DR.handsOn(c, { sleeve: "#c98a3a" }) + DR.bodyAt(t, Object.assign({ c: c, flow: n, heart: { sq: c, drops: 1, open: c > .15 && !(o && o.fill) ? 1 : 0, vf: .1 } }, o || {}))); }

// ── 4–6 · what happened to his heart: into his chest, the spark, the storm ──
sc(4, flies(W, [[4, 0, .1, 1.3, cam(190, 580, 2.3)]]), function (u, t) { return room(t, { who: "none" }); });
sc(5, flies(cam(300, 160, 1.7), [[5, 1, .5, 1.5, W]]), function (u, t) { DR.lb = 1; return DR[7](u + .02); });
sc(6, flies(cam(330, 300, 1.55), [[6, 0, .55, 1.4, W], [6, 2, -.05, 1.1, cam(320, 640, 1.22)]]), function (u, t) { return DR[8](t) + chp(320, 556, "مفيش دم طالع", RED, KK(6, 2, .15)); });
// ── 7 · four minutes: the brain ──
sc(7, flies(W, [[7, 1, -.1, 1.5, cam(200, 290, 1.6)]]), function (u, t) { DRX.mn = 1.676 * KK(7, 0, .1, 1.5); DRX.br = lerp(.6, .04, KK(7, 1, 0, 1.8)); return DR[9](t); });
// ── 8–11 · what your hands do ──
sc(8, flies(W, [[8, 0, 0, 1.25, cam(190, 540, 2.2)]]), function (u, t) { return room(t); });
sc(9, flies(cam(350, 330, 1.35), [[9, 0, .5, 1.3, W]]), function (u, t) { DR.lb = 0; var s = DR[3](t); DR.lb = 1; return s + lb(395, 380, 510, 110, "القلب", RED, KK(9, 0, .1)) + lb(290, 236, 150, 90, "عضمة الصدر", ORG, KK(9, 1, .1)) + lb(330, 650, 200, 740, "العمود الفقري", BLU, KK(9, 1, .75)); });
sc(10, flies(W, [[10, 1, -.1, 1, cam(330, 420, 1.28)]]), function (u, t) { var c = KK(10, 0, .15, .55), rel = KK(10, 1, .35, .35), c2 = KK(10, 1, .72, .35), k = c * (1 - .85 * rel) + .85 * c2 * rel; return chest(t, k, .92 * c + .9 * c2) + DR.arrow(560, 60 + 26 * k, 560, 150 + 26 * k, RED, 15) + chp(330, 672, "بيتعصر", RED, KK(10, 1, .05)); });
sc([10, 2], flies(cam(330, 200, 1.45), [[10, 2, .2, 1.2, W]]), function (u, t) { return DR[6](u + .1); });
sc(11, flies(W, [[11, 2, -.1, 1.3, cam(330, 420, 1.35)]]), function (u, t) { var c = 1 - KK(11, 0, .35, .8); return chest(t, c, .92 + .08 * (1 - c), { fill: 1, back: 1 + .9 * KK(11, 1, .2, 2.4), heart: { sq: c * (1 - .1 * Math.sin(t * 2)), drops: 1, open: 0, vf: .08 } }) + op(1 - KK(11, 2, -.1, .3), DR.arrow(560, 170 - 30 * (1 - c), 560, 70 - 30 * (1 - c), GRN, 15)) + lb(598, 566, 470, 690, "دم راجع للقلب", BLU, KK(11, 1, .5) * (1 - KK(11, 2, -.1, .3))) + chp(330, 640, "بيتملي", BLU, KK(11, 2, .6)); });
// ── 12 · the sponge: squeezed on «تعصرها», let go on «تسيبها» ──
sc(12, still(320, 393, 1), function (u, t) { var a = KK(12, 1, -.05, .3), b = KK(12, 2, -.05, .4), P0 = CP.press; CP.press = function () { var c = a * (1 - b); return { c: c, n: 0, up: b > 0, flow: .92 * a + .08 * b, back: b }; }; var s = DR[10](t); CP.press = P0; return s; });
// ── 13–14 · the link, and back to him ──
sc(13, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(room(t), u, { phase: "in" }); });
sc(14, flies(W, [[14, 1, -.1, 1.4, cam(200, 560, 1.7)]]), function (u, t) { return LINKHOOK.frame(room(t, { who: "none" }), u, { phase: "out" }); });
// ── 15 · shake him, call him (measured clip shakeHim); inside, nobody answers; the gasp; the phone (measured clip callSpeaker) ──
function shout(t) { var s = "", i; for (i = 0; i < 3; i++) { var v = (t * 1.6 + i / 3) % 1; s += '<path d="M' + f(196 - 20 - 46 * v) + " " + f(372 + 34 * v) + " q-16 14 -10 " + f(26 + 22 * v) + '" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="' + (1 - v).toFixed(2) + '"/><path d="M' + f(196 - 20 - 46 * v) + " " + f(372 + 34 * v) + " q-16 14 -10 " + f(26 + 22 * v) + '" fill="none" stroke="#c96a1f" stroke-width="4" stroke-linecap="round" opacity="' + (1 - v).toFixed(2) + '"/>'; } return s; }
sc(15, function () { return cam(200, 480, 1.55); }, function (u, t) { return room(t, { who: "shake", u: u + .2 }) + shout(t); });
sc([15, 1], flies(cam(250, 330, 1.5), [[15, 1, .75, 1.3, W]]), function (u, t) { var j = Math.exp(-u * 1.6) * Math.sin(u * 17) * 9; return DR.view(20 + j, -330, 760, CP.body({ t: t, shadow: false, ox: .35, brain: .25, art: 0, art1: .15, face: .3, heart: { vf: 1, open: .2 }, cloth: "#4f7f8f" })) + chp(150, 300 - 40, "مش بيرد", RED, KK(15, 1, .1)) + chp(500, 700, "مفيش نفَس", RED, KK(15, 1, .85)); });
sc([15, 2], function () { return cam(150, 556, 3.5); }, function (u, t) { var g = Math.max(0, Math.sin((u - .25) * 4.2)) * (u < 1.05 ? 1 : 0); return room(t, { who: "none", mouth: g > .12 ? "open" : "neutral", gasp: g }) + (g > .15 ? [0, 1, 2].map(function (i) { var v = (u * 2.6 + i / 3) % 1; return G("translate(" + f(147) + " " + f(505 + 38 * v) + ") scale(.5)", '<path d="M-10 -12 L0 10 L10 -12 L0 -6Z" fill="#3f9fe0" stroke="#174a70" stroke-width="2" opacity="' + (g * (1 - v * .5)).toFixed(2) + '"/>'); }).join("") : ""); });
hud([15, 2], [15, 3], function (u) { return '<g data-flat="1">' + chp(470, 100, "شهقة، مش نفَس", RED, (u - .2) / .35) + "</g>"; });
sc([15, 3], function () { return cam(215, 430, 1.6); }, function (u, t) { return room(t, { who: "call", u: .55 + u }); });
sc([15, 4], flies(W, [[15, 4, 0, 1, cam(420, 420, 1.25)]]), function (u, t) { return DR[12](u); });
// ── 16 · where the hand goes ──
sc(16, flies(W, [[16, 0, .1, 1.3, cam(260, 590, 1.35)]]), function (u, t) { return room(t, { who: "none" }) + chp(330, 480, "على ضهره… على الأرض", GRN, KK(16, 0, .4)); });
sc([16, 1], flies(W, [[16, 1, .3, 1.3, cam(346, 340, 1.5)]]), function (u, t) { DR.lb = 0; var s = DR[13](t); DR.lb = 1; return s + lb(405, 362, 480, 520, "نص الصدر", RED, KK(16, 1, .3) * (1 - KK(16, 2, -.1, .25))) + lb(372, 300, 446, 190, "الإيد التانية فوق", GRN, KK(16, 2, .05)); });
// ── 17–18 · straight arms, how deep, how fast ──
sc(17, function () { return cam(200, 420, 1.5); }, function (u, t) { var h = CP.handAt(CP.press(t).c), k = KK(17, 0, .15, .5); return room(t) + op(k, [-1, 1].map(function (s) { return '<path d="M' + f(h[0] + 6 + s * 62) + " " + f(h[1] - 186) + " L" + f(h[0] + 6 + s * 12) + " " + f(h[1] - 14) + '" stroke="#fff" stroke-width="7" stroke-dasharray="12 9" opacity=".9"/><path d="M' + f(h[0] + 6 + s * 62) + " " + f(h[1] - 186) + " L" + f(h[0] + 6 + s * 12) + " " + f(h[1] - 14) + '" stroke="#2e7d4f" stroke-width="4" stroke-dasharray="12 9"/>'; }).join("")) + (window.__t > CS(17, 1) ? op(KK(17, 1, .05), DR.arrow(330, 330, 330, 430 + 14 * CP.press(t).c, RED, 12)) : ""); });
sc([17, 2], still(320, 393, 1), function (u, t) { DR.lb = 0; var s = DR[14](t); DR.lb = 1; return s + chp(320, 725, "من 5 لـ 6 سنتي", RED, KK(17, 2, .15)); });
sc(18, flies(W, [[18, 0, .2, 1.3, cam(320, 300, 1.3)]]), function (u, t) { var p = CP.press(t); return DR.dark + DR.view(660, -400, 600, DR.handsOn(p.c, { sleeve: "#c98a3a" }) + DR.bodyAt(t, { shadow: false })); });
hud(18, [18, 1], function (u, t) { var p = CP.press(t); return '<g data-flat="1">' + chp(320, 90, "ضغطتين في الثانية", GRN, u / .35) + [0, 1].map(function (i) { var on = (p.n % 2) === i ? 1 - Math.min(1, p.ph * 1.6) : 0; return '<circle cx="' + (296 + i * 48) + '" cy="142" r="' + f(12 + 6 * on) + '" fill="' + (on > .05 ? "#e8434a" : "#f6efdf") + '" stroke="#2a2016" stroke-width="2.4"/>'; }).join("") + "</g>"; });
sc([18, 1], still(320, 393, 1), function (u, t) { var p = CP.press(t); return DR.view(690, -330, 540, DR.handsOn(p.c, { sleeve: "#c98a3a" }) + DR.bodyAt(t)) + op(p.up ? 1 - p.c : .15, DR.arrow(560, 170, 560, 60, GRN, 15)) + chp(320, 725, "سيبه يرجع لآخره", GRN, KK(18, 1, .15)); });
// ── 19 · a quarter of the blood, and the brain it saves ──
sc(19, flies(cam(320, 230, 1.35), [[19, 1, -.1, 1.2, W]]), function (u, t) { return DR[15](t); });
sc([19, 2], flies(W, [[19, 2, .2, 1.2, cam(240, 330, 1.35)]]), function (u, t) { var p = CP.press(t); return DR.view(36, -130, 640, CP.body({ t: t, shadow: false, c: p.c, ox: .75, blood: 1, flow: p.flow, brain: lerp(.2, .85, KK(19, 2, .1, 1.4)), art: .9, face: .7, heart: { sq: p.c, open: .4 } })) + chp(250, 610, "المخ لسه عايش", GRN, KK(19, 2, .35)); });
// ── 20 · the rib; keep going until the ambulance ──
sc(20, flies(cam(249, 270, 1.9), [[20, 1, -.1, 1.2, W]]), function (u, t) { DRX.heal = u < CS(20, 1) - CS(20) + .1 ? -1 : (T_(20, 1) - .35) / .55; return DR[16](t); });
sc([20, 2], flies(W, [[20, 2, .1, 1.5, cam(210, 480, 1.35)]]), function (u, t) { return room(t) + siren(t, u / .5); });
// ── 21–23 · the defibrillator, and what the shock really does ──
sc(21, flies(cam(330, 600, 1.22), [[21, 1, -.1, 1.3, W]]), function (u, t) { return DR[17](t); });
hud([21, 2], 22, function (u) { return '<g data-flat="1">' + G("translate(496 700)", '<path d="M-124 -34 H124 Q134 -34 134 -24 V24 Q134 34 124 34 H-60 L-92 56 L-88 34 H-124 Q-134 34 -134 24 V-24 Q-134 -34 -124 -34Z" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4" opacity="' + ease(u / .3).toFixed(2) + '"/>' + op(u / .3, T("«الزق اللزقتين على صدره»", 0, 7, 20, "#2a2016", 800))) + "</g>"; });
sc(22, flies(W, [[22, 1, 0, 1.3, cam(320, 420, 1.12)]]), function (u, t) { var z = (t * 2.2) % 1; return DR.view(752, -78, 330, CP.heartWhole({ t: t, ox: .4, open: .2, drops: .5, flow: 0 })) + CP.monitor(40, 590, 560, 170, function () { return "flat"; }, t, { col: "#ffd84a" }) + op(KK(22, 1, .1) * (z < .5 ? 1 : .35), G("translate(320 230)", CP.spark(0, 0, 170, 5 + Math.floor(t * 2.2)))) + xm(320, 330, 4.2, (window.__t - CS(22, 2)) / .3); });
hud([22, 1], 23, function (u) { return '<g data-flat="1">' + chp(320, 64, "الصدمة بتشغّل قلب واقف؟", BLU, (u - .1) / .35) + "</g>"; });
sc(23, flies(W, [[23, 1, .5, 1.4, cam(320, 640, 1.22)]]), function (u, t) { return DR[18](Math.min(3.95, u * .88 + .1) % 3.2 + (u * .88 + .1 > 3.2 ? 1.9 + .001 : 0)) + chp(320, 556, u < .95 ? "رعشة" : u < 2 ? "لحظة سكون" : "إيقاع", u < .95 ? RED : u < 2 ? ORG : GRN, 1); });
// ── 24 · children and drowning: breaths too ──
sc(24, flies(cam(300, 260, 1.35), [[24, 1, 0, 1.4, W]]), function (u, t) { return DR[19](t); });
sc([24, 2], function () { return cam(200, 450, 1.45); }, function (u, t) { return room(t) + chp(250, 686, "اضغط وبس", GRN, KK(24, 3, -.05)); });
// ── 25 · in short ──
sc(25, flies(W, [[25, 1, -.2, 1.4, cam(140, 580, 2.3)]]), function (u, t) { return room(t, { who: "none" }); });
hud([25, 1], [25, 2], function (u) { return '<g data-flat="1">' + chp(320, 110, "1 · مش بيرد ومش بيتنفس", RED, u / .3) + "</g>"; });
sc([25, 2], function () { return cam(215, 430, 1.6); }, function (u, t) { return room(t, { who: "call", u: 1.7 + u }); });
hud([25, 2], [25, 3], function (u) { return '<g data-flat="1">' + chp(320, 110, "2 · اطلب الإسعاف", ORG, u / .3) + "</g>"; });
sc([25, 3], function () { return cam(346, 350, 1.35); }, function (u, t) { DR.lb = 0; var s = DR[13](t); DR.lb = 1; return s; });
hud([25, 3], [25, 4], function (u) { return '<g data-flat="1">' + chp(320, 110, "3 · نص الصدر", GRN, u / .3) + "</g>"; });
sc([25, 4], flies(W, [[25, 4, .3, 1.4, cam(330, 420, 1.2)]]), function (u, t) { var p = CP.press(t); return DR.dark + DR.view(660, -400, 600, DR.handsOn(p.c, { sleeve: "#c98a3a" }) + DR.bodyAt(t, { shadow: false })) + siren(t, .8 * ease(u / .6)); });
hud([25, 4], 26, function (u) { return '<g data-flat="1">' + chp(320, 80, "4 · جامد وبسرعة، ومتقفش", RED, u / .3) + "</g>"; });
// ── 26 · the face of the training doll ──
sc(26, flies(cam(419, 560, 1.45), [[26, 1, -.1, 1.5, cam(384, 281, 1.4)]]), function (u, t) { return '<rect width="640" height="786" fill="#e9dcc0"/><rect y="640" width="640" height="150" fill="#cbb891"/>' + DR[20](t); });
sc([26, 2], flies(W, [[26, 2, .7, 1.8, cam(330, 560, 1.35)]]), function (u, t) { return CP.seine(t, { mask: ease((u - .3) / 1.2) }); });
hud([26, 2], 27, function (u) { return '<g data-flat="1">' + chp(320, 70, "نهر السين، باريس", BLU, (u - .15) / .35) + chp(320, 126, "«بيتقال»… محدش متأكد", "#2a2016", KK(26, 3, .1)) + "</g>"; });

// ── the hook card: his hands outside, his heart inside, his brain fed, in one move ──
SCENE.intro = function (svg, t, li) { window.__t = t; DR.lb = 1; var c1 = CS(1), c2 = CS(2);
  return '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">' + G("translate(0 -43) scale(.95)", dive(t, c1 - 1.15, c2 - .1)) +
    op(ease((t - c1 - .55) / .3) * (1 - ease((t - c2 + .1) / .3)), G("translate(500 610)", CP.press(t).up ? DR.chip(0, 0, "بيتملي", BLU) : DR.chip(0, 0, "بيتعصر", RED))) + op(ease((t - c2 - 1.05) / .3), DR.chip(456, 610, "الدم وصل للمخ", RED)) + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; var p = CP.press(t); return '<rect x="10" y="30" width="160" height="160" fill="#e9b9a0"/>' + G("translate(90 106) scale(.24) translate(-320 -290)", DR.view(752, -78, 330, CP.heartWhole({ t: t, ox: 1, sq: p.c, beat: p.c * .7, open: p.c > .2 ? 1 : 0, drops: 1, flow: p.flow }))); };
SCENE.outro = function (svg, u, t) { window.__t = t; var c = CP.press(t).c; return '<rect width="600" height="280" fill="#efe4cb"/>' + G("scale(.4545) translate(0 0)", G("translate(-20 440) scale(1) ", DR.handsOn(c, { sleeve: "#c98a3a" }) + DR.bodyAt(t, { shadow: false }))) + callout("1", 398, 128, ease(u / .3)) + callout("2", 452, 226, ease(u / .3 - .5)) + callout("3", 520, 262, ease(u / .3 - 1)) + callout("4", 300, 232, ease(u / .3 - 1.5)); };
