window.CHUNKS = [[0.0, 0.4792], [0.0, 0.2549, 0.6275], [0.0, 0.5641], [0.0, 0.4194], [0.0, 0.5946], [0.0, 0.6304], [0.0, 0.5312], [0.0], [0.0, 0.2083, 0.5417, 0.8056], [0.0, 0.6053], [0.0, 0.3148, 0.6111], [0.0, 0.5], [0.0, 0.3256, 0.7674], [0.0, 0.4828, 0.7586], [0.0, 0.2394, 0.5915, 0.6901], [0.0, 0.5, 0.8519], [0.0, 0.3636, 0.6], [0.0, 0.4583], [0.0, 0.3492, 0.5873], [0.0, 0.5], [0.0, 0.1579, 0.4605, 0.6579, 0.8421], [0.0, 0.4667, 0.7333], [0.0, 0.2807, 0.7368, 0.9474], [0.0, 0.2449, 0.8571], [0.0, 0.2703, 0.6351, 0.9189], [0.0, 0.1923, 0.4487, 0.6923], [0.0, 0.2277, 0.4158, 0.5743, 0.7426], [0.0], [0.0, 0.6304]];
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

// ── «آخر سيجارة» — shots. Drawings in draw.js (QS.*, traced from real photos, ../refs/SOURCES.md); the approved sheet is ../review-drawings.jpg.
// Camera: dead still, then an eased ~1.8 s fly onto the part being talked about and back. Every acted gesture is a measured clip (MOCAP).
var Z = QS, RED = "#c0392b", GREEN = "#5e7a3a", DARK = "#2a2016", CO = "#3a3b42", W = [320, 393, 1];
var SHIRT = { top: "shirt", feet: "shoes", colors: { shirt: "#3f6f9f", shirtD: "#2b5078", pants: "#4a4a52", pantsD: "#33333a" } };
var OLD = { base: "home", colors: { shirt: "#8a6d4a", shirtD: "#6a5136", hair: "#c9c4bb", hairL: "#eeeae2" } };
function pp() { return paper() + Z.DEFS; }
// the drawings carry their own shading, so the template's autoShade is told to leave them (it also keeps the frame fast)
function sc(start, cam, fn, tr) { shot(start, cam || still(W[0], W[1], 1), function (u, d, t) { return pp() + '<g data-flat="1">' + fn(u, d, t) + '</g>'; }, tr ? { tr: tr } : null); }
function man(o) { return PERSON.front(Object.assign({ outfit: SHIRT, breath: .5 + .5 * Math.sin(window.__t * 1.6) }, o)); }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 25; var w = txt.length * sz * .56 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800).replace('style="', 'style="direction:rtl;')); }
function big(txt, x, y, sz, col, k) { return G("", T(txt, x, y, sz, col, 800).replace('<text ', '<text paint-order="stroke" stroke="' + PAPER + '" stroke-width="8" ').replace('style="', 'style="direction:rtl;'), clamp(k == null ? 1 : k)); }
function no(x, y, s, k) { k = clamp(k); return k <= 0 ? "" : draw("M" + (x - s) + " " + (y - s) + " L" + (x + s) + " " + (y + s), k * 2, RED, s * .3) + draw("M" + (x + s) + " " + (y - s) + " L" + (x - s) + " " + (y + s), k * 2 - 1, RED, s * .3); }
function yes(x, y, s, k) { return check(x, y, s, k, GREEN); }
function blinkEye(t, e) { var b = (t * .31) % 1; return b < .035 ? .05 : e; }
function mid(J) { return [(J.sh[0][0] + J.sh[1][0]) / 2, (J.sh[0][1] + J.sh[1][1]) / 2]; }
function chest(P, s, o) { o = o || {}; var m = mid(P.joints), w = 41 * s, h = 88 * s, y = m[1] - 3 * s;
  var B = [[m[0] - w * .55, y], [m[0], y - 4 * s], [m[0] + w * .55, y], [m[0] + w, y + h * .3], [m[0] + w * .98, y + h * .8], [m[0] + w * .6, y + h], [m[0], y + h * 1.03], [m[0] - w * .6, y + h], [m[0] - w * .98, y + h * .8], [m[0] - w, y + h * .3]];
  return Z.solid(B, "#6e2620", 3, "qsin") + Z.clipTo(B, Z.lungs(m[0], y + h * .43, s * .158, { tar: o.tar || 0, noLarynx: 1 }) + Z.heart(m[0] + 5 * s, y + h * .62, s * .068, { rate: o.rate || 1.4 })); }
// ── measured gestures ──
function sm(k) { k = clamp(k); return k * k * (3 - 2 * k); }
function L2(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
// a cough into the fist (clip coughFist): time, head and trunk as filmed; the fist is pinned on the mouth while it is up
function cough(tc, x, y, s, face, outfit) { var q = MOCAP.pose("coughFist", tc, ["fist", "relaxed"]), base = { x: x, y: y, s: s, lean: q.lean, head: { tilt: q.head.tilt * .6, turn: q.head.turn * .45, nod: .25 }, face: face };
  var J = PERSON.front(Object.assign({ outfit: SHIRT, arms: q.arms }, base)).joints, k = sm((y - J.wr[0][1]) / s / 60 - .15), W0 = J.wr[0], E0 = J.el[0], H = J.head;
  var P = man(Object.assign(base, { arms: [{ elTo: L2(E0, [H[0] - 50 * s, H[1] + 86 * s], k), to: L2(W0, [H[0] - 15 * s, H[1] + 37 * s], k), rot: q.arms[0].rot + 14 * k, hand: "fist", front: k > .3 }, q.arms[1]] })); P.k = k; return P; }
// the hand to the forehead (clip foreheadHand): the fingertips land on the forehead
function forehead(tc, x, y, s, face) { var q = MOCAP.pose("foreheadHand", tc, ["relaxed", "flat"]), base = { x: x, y: y, s: s, lean: q.lean, head: { tilt: q.head.tilt * .45, turn: q.head.turn * .5, nod: .2 }, face: face };
  var J = PERSON.front(Object.assign({ outfit: SHIRT, arms: q.arms }, base)).joints, w = J.wr[1], H = J.head, k = sm(((y - w[1]) / s - 130) / 45), up = (y - w[1]) / s > 70;
  return man(Object.assign(base, { arms: [q.arms[0], { elTo: L2(J.el[1], [H[0] + 92 * s, H[1] + 14 * s], k), to: L2(w, [H[0] + 47 * s, H[1] - 8 * s], k), rot: q.arms[1].rot + (204 - q.arms[1].rot) * k, hand: "flat", front: up }] })); }
// the smoker in profile (clip smokeSide): hand at the lips, then down as he breathes out
function smoker(tc, x, y, s, cigOn) { var q = MOCAP.pose("smokeSide", tc, ["relaxed", "relaxed"]), a = q.arms[0], k = tc < 3 ? sm((tc - .5) / 1.1) : 1 - sm((tc - 5) / .75);
  var arms = [{ sh: a.sh + 22 * k, el: a.el + 37 * k, hand: "relaxed" }, { sh: 4, el: 12 + 2 * Math.sin(tc), hand: "relaxed" }];
  var o = { x: x, y: y, s: s, outfit: SHIRT, face: { eyes: .4 + .25 * (1 - k), mouth: k > .5 ? "neutral" : "open", stubble: true }, breath: .5 + .5 * Math.sin(tc * 1.4), arms: arms }, P = PERSON.side(o), J = P.joints;
  var ref = PERSON.side(Object.assign({}, o, { arms: [{ sh: 52, el: 140, hand: "relaxed" }, arms[1]] })).joints, mo = ref.mouth || [J.head[0] + 28 * s, J.head[1] + 16 * s], an = function (Q) { return Math.atan2(Q.wrist[1] - Q.elbow[1], Q.wrist[0] - Q.elbow[0]); };
  var da = an(J) - an(ref), dx = mo[0] - 8 - ref.wrist[0], dy = mo[1] - ref.wrist[1], cx = J.wrist[0] + dx * Math.cos(da) - dy * Math.sin(da), cy = J.wrist[1] + dx * Math.sin(da) + dy * Math.cos(da), rot = -6 + da * 57.3, L = 190 * .82, tip = [cx + Math.cos(rot / 57.3) * (L + 24), cy + Math.sin(rot / 57.3) * (L + 24)];
  var out = P.svg + Z.cig(cx, cy, rot, .82, { L: 190, lit: 1, ash: 30 }) + Z.smoke(tip[0], tip[1] - 12, 280, { w: 40, op: .22 });
  var e = clamp((tc - 5.3) / 1.6); if (e > 0 && tc > 5) out += G('translate(' + f(mo[0] + 40 + 170 * ease(e)) + ' ' + f(mo[1] - 6 - 24 * e) + ')', Z.puff(0, 0, .5 + 1.5 * ease(e), { n: 18 }), 1 - .5 * e);
  return out; }
function spray(x, y, dir, t, k) { if (k <= 0) return ""; var g = "", b = (t * 1.5) % 1, i; for (i = 0; i < 44; i++) { var a = dir + (Z.rnd(i) - .5) * .95, d = 24 + (Z.rnd(i * 3) * 60 + 120) * b * (.5 + .7 * Z.rnd(i * 9)); g += Z.E(x + Math.cos(a) * d, y + Math.sin(a) * d + 26 * b * b, 1.6 + Z.rnd(i * 5) * 4, 1.4 + Z.rnd(i * 7) * 3.2, i % 3 ? "#a9c7d3" : "#dbe9ee", .9); }
  for (i = 0; i < 5; i++) { a = dir + (i - 2) * .22; var r0 = 34 + 40 * b; g += Z.ln([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * (r0 + 44), y + Math.sin(a) * (r0 + 44)]], ORANGE, 4, 1); } return G("", g, k * (1 - b * b)); }
var HUSH = { eyes: .05, brows: "worried", mouth: "open", stubble: true };
function table1() { var spill = "", i; for (i = 0; i < 90; i++) { var a = Z.rnd(i * 3) * 6.28, r = .72 + Z.rnd(i * 7) * .7; spill += Z.E(330 + Math.cos(a) * r * 320, 640 + Math.sin(a) * r * 105, 1 + Z.rnd(i) * 3.4, .8 + Z.rnd(i * 2) * 1.8, ["#d8d2c8", "#8f8a84", "#3a3531"][i % 3], .5); }
  return Z.table(452, 640, 340) + Z.pack(556, 470, .95, 8) + Z.lighter(76, 500, .92, -12) + spill + Z.cig(28, 722, -7, .95, { L: 120, F: 66, stub: 1, seed: 31 }); }
function hookStub() { return table1() + Z.stubHook(28, 6, 1.14, { press: 1 }); }
function hook2(u, x, y, s) { var tc = .35 + u, P = cough(tc, x, y, s, u < .95 ? { eyes: .8, brows: "neutral", mouth: "smile", stubble: true } : HUSH), H = P.joints.head; return P.svg + spray(H[0] - 21 * s, H[1] + 10 * s, Math.PI * .97, u, sm((u - 1.3) / .3)) + chip("كح كح!", x - 262, 120, RED, at(u, 1.5, .3)); }

// 4 · «طب إيه أول حاجة بتحصل بعد آخر سيجارة؟»
var s5 = 2.5; function body(o) { var P = man({ x: 320, y: 680, s: s5, legs: "stand", face: { eyes: blinkEye(window.__t, 1), mouth: "neutral", stubble: true }, arms: [{ rel: [-22, 128], hand: "relaxed" }, { rel: [22, 128], hand: "relaxed" }] }); return P.svg + (o.k > 0 ? G("", chest(P, s5, { tar: .45, rate: 1.7 }), o.k) : ""); }
sc(4, still(320, 393, 1), function (u) { return body({ k: at(u, .15, .5) }); }, "in");
sc([4, 1], fly(W, [320, 500, 1.55], 1.5), function (u) { return body({ k: 1 }) + label(268, 470, 150, 330, "الرئة", "#b5503f", at(u, .5, .4), 20) + label(338, 520, 490, 330, "القلب", RED, at(u, .8, .4), 20); });
// 5 · nicotine narrowed the arteries and made the heart race
function squeeze(k, u) { return arrow(320, 30, 320, lerp(60, 104, k), ORANGE, 12, k) + arrow(320, 432, 320, lerp(400, 364, k), ORANGE, 12, k); }
sc(5, still(W[0], W[1], 1), function (u) { var k = at(u, .25, 1); return Z.artery(320, 230, 1.12, { w: lerp(76, 22, k), nic: 1, speed: 110 }) + Z.heart(320, 610, .52, { rate: 2.1 }) + squeeze(k) + chip("نيكوتين", 120, 480, "#a5701c", at(u, .1, .3)); });
sc([5, 1], fly(W, [320, 590, 1.6], 1.3), function (u) { return Z.artery(320, 230, 1.12, { w: 22, nic: 1, speed: 110 }) + Z.heart(320, 610, .52, { rate: 2.1 }) + squeeze(1) + chip("نيكوتين", 120, 480, "#a5701c") + chip("بيجري", 490, 560, RED, at(u, .5, .3)); });
// 6 · after 20 minutes
function calm(u, a, b) { return Z.artery(320, 560, 1.12, { w: lerp(24, 76, a), speed: 45 }) + Z.heart(190, 195, .5, { rate: 1 }) + Z.clock(470, 190, 112, 12, 20 * b, .0001 + .333 * b); }
sc(6, still(W[0], W[1], 1), function (u) { return calm(u, 0, at(u, .1, .9)) + chip("20 دقيقة", 470, 348, ORANGE, at(u, .8, .3)); });
sc([6, 1], still(W[0], W[1], 1), function (u) { return calm(u, at(u, .05, 1), 1) + chip("20 دقيقة", 470, 348, ORANGE) + yes(190, 372, 1, at(u, .5, .5)); });
// 7–8 · carbon monoxide takes oxygen's seats
var SEAT = [[-.56, -.28], [.5, -.36], [-.48, .36], [.56, .3]].map(function (p) { return [320 + p[0] * 256, 420 + p[1] * 256]; }), OUT = [[90, 110], [560, 110], [70, 700], [575, 700]];
function cellBase(load) { return Z.rbcSeats(320, 420, 256, load); }
function drift(i) { var t = window.__t; return [8 * Math.sin(t * 1.3 + i * 2), 7 * Math.cos(t * 1.1 + i)]; }
sc(7, still(320, 393, 1), function (u, d, t) { var g = "", i; for (i = 0; i < 20; i++) g += Z.rbc((Z.rnd(i * 3) * 800 + t * (50 + 50 * Z.rnd(i))) % 800 - 80, 60 + Z.rnd(i * 7) * 680, 50 + 34 * Z.rnd(i * 5), .45 + .45 * Z.rnd(i * 2), Z.rnd(i) * 80 - 40 + t * 14); return '<rect x="-60" y="-60" width="760" height="900" fill="#8e1f1c"/><rect x="-60" y="-60" width="760" height="900" fill="url(#qsin)"/>' + g; }, "in");
sc(8, still(W[0], W[1], 1), function (u) { return Z.cig(60, 640, -14, 1.7, { L: 200, lit: 1, ash: 30 }) + Z.smoke(425, 540, 480, { w: 66, n: 6, op: .22 }) + [0, 1, 2, 3, 4].map(function (i) { var q = drift(i); return G("", Z.molCO(330 + (i % 3) * 90 + q[0], 440 - i * 85 + q[1], 1.1, i * 40), at(u, .1 + i * .12, .3)); }).join(""); });
sc([8, 1], still(W[0], W[1], 1), function (u) { var q = drift(1); return G('translate(' + f(q[0]) + ' ' + f(q[1]) + ')', Z.molCO(320, 340, 6.2, -10)) + label(240, 350, 130, 170, "كربون", CO, at(u, .15, .4), 30) + label(410, 330, 510, 170, "أكسجين", RED, at(u, .35, .4), 30) + chip("أول أكسيد الكربون", 320, 570, CO, at(u, .5, .3), 32); });
function swap(k, u) { var g = cellBase(["", "", "", ""]), i; for (i = 0; i < 4; i++) { var a = clamp(k * 1.7 - i * .22), e = ease(a), q = drift(i), p = L2(SEAT[i], [OUT[i][0] + q[0], OUT[i][1] + q[1]], e), from = [OUT[i][0] < 320 ? -80 : 720, SEAT[i][1] - 160], c = L2(from, SEAT[i], e); g += Z.molO2(p[0], p[1], 1.45, 12 - i * 9 + 50 * e) + Z.molCO(c[0], c[1] - 2, 1.46, -14 + i * 9 + 90 * (1 - e)); } return g; }
sc([8, 2], still(W[0], W[1], 1), function (u) { return swap(clamp(u / 1.5), u); });
sc([8, 3], still(W[0], W[1], 1), function (u) { return swap(1, u) + chip("أكسجين مش لاقي مكان", 320, 40, BLUE, at(u, .1, .3)); });
// 9 · like someone parked in your spot
function road() { var g = '<rect x="-80" y="330" width="800" height="560" fill="#75736f"/>', i; for (i = 0; i < 500; i++) g += Z.E(Z.rnd(i * 3) * 640, 332 + Z.rnd(i * 7) * 450, .8 + Z.rnd(i) * 2, .7 + Z.rnd(i) * 1.2, i % 2 ? "#5b5955" : "#94918b"); g += '<path d="M36 372 L4 612 M604 372 L636 612 M36 372 H604" stroke="#f7f3e8" stroke-width="13" fill="none"/><rect x="-80" y="312" width="800" height="26" fill="#c9c1b0" stroke="#2a2016" stroke-width="2.2"/>'; for (i = -1; i < 11; i++) g += '<path d="M' + (i * 70) + ' 312 l-6 26" stroke="#2a2016" stroke-width="1.4"/>';
  return g + '<path d="M96 316 V150" stroke="#2a2016" stroke-width="9"/><path d="M96 316 V150" stroke="#b9c0c5" stroke-width="5"/><rect x="46" y="70" width="100" height="100" rx="9" fill="#4a6f8a" stroke="#2a2016" stroke-width="2.2"/><rect x="46" y="70" width="100" height="100" rx="9" fill="url(#qsv)"/>' + '<text x="96" y="146" text-anchor="middle" style="font:800 72px Noto Sans;fill:#fff">P</text>'; }
function parked(u, cx, tc) { var t = window.__t, q = MOCAP.pose("complain", tc, ["relaxed", "open"]), me = PERSON.front({ x: 450, y: 172, s: .72, outfit: SHIRT, legs: "stand", lean: q.lean, head: { tilt: q.head.tilt * .5, turn: q.head.turn * .5 }, arms: q.arms, face: { brows: "angry", mouth: Math.sin(t * 9) > 0 ? "open" : "neutral", stubble: true } });
  return road() + G('translate(' + f(cx) + ' 0)', Z.car(330, 575 + .8 * Math.sin(t * 22), 1.12, "#4b4d55") + Z.molCO(330, 440, 1.9, -8)) + me.svg + Z.molO2(570, 60 + 4 * Math.sin(t * 2), 1.4, -12); }
sc(9, still(W[0], W[1], 1), function (u) { return parked(u, 700 * (1 - at(u, -.35, 1.1)), 1.1 - Math.min(.9, u * .8)); });
sc([9, 1], fly(W, [360, 330, 1.25], 1.0), function (u) { return parked(u, 0, .25 + .16 * Math.sin(u * 5)) + chip("ده مكاني!", 290, 150, RED, at(u, .1, .3)); });
// 10 · the gas leaves, oxygen comes back
function back(k) { var g = cellBase(["", "", "", ""]), i; for (i = 0; i < 4; i++) { var a = clamp(k * 1.7 - i * .22), e = ease(a), b = ease(clamp(k * 3.4 - 1.7 - i * .22)), q = drift(i), c = L2(SEAT[i], [OUT[i][0] < 320 ? -110 : 750, SEAT[i][1] - 260], e), p = L2([OUT[i][0] + q[0], OUT[i][1] + q[1]], SEAT[i], b); g += Z.molCO(c[0], c[1] - 2, 1.46, -14 + i * 9 + 90 * e) + Z.molO2(p[0], p[1], 1.45, 12 - i * 9 + 50 * (1 - b)); } return g; }
sc(10, still(W[0], W[1], 1), function (u) { return back(0) + G("", Z.calendar(320, 110, .95, "3", "أيام", OLIVE), at(u, .1, .3)); });
sc([10, 1], still(W[0], W[1], 1), function (u) { return back(.5 * clamp(u / 1)) + Z.calendar(320, 110, .95, "3", "أيام", OLIVE); });
sc([10, 2], still(W[0], W[1], 1), function (u) { return back(.5 + .5 * clamp(u / 1)) + Z.calendar(320, 110, .95, "3", "أيام", OLIVE) + yes(320, 420, 2, at(u, .8, .4)); });
// 11–12 · the link in the bio, then back
shot(11, still(W[0], W[1], 1), function (u) { return pp() + '<g data-flat="1">' + LINKHOOK.frame(back(1), u, { phase: "in" }) + '</g>'; });
shot(12, still(W[0], W[1], 1), function (u) { return pp() + '<g data-flat="1">' + LINKHOOK.frame(back(1), u, { phase: "out" }) + '</g>'; });
function hard(tc, k2) { return forehead(tc, 300, 760, 2.7, { eyes: .5, brows: "worried", mouth: "frown", tired: true, stubble: true }).svg + Z.calendar(110, 130, .9, "2", "يوم"); }
sc([12, 1], still(W[0], W[1], 1), function (u) { return hard(.9 + u * 1.1); });
sc([12, 2], still(W[0], W[1], 1), function (u) { return hard(2.1 + u * 1.1); });
// 13 · the brain grew more receptors
function brain(k) { return Z.headCut(300, 393, 1.08, { glow: k }); }
sc(13, holdFly(W, [345, 350, 1.35], .3, 1.2), function (u) { return brain(at(u, .2, .5)) + chip("مركز المكافأة", 330, 560, "#a5701c", at(u, .5, .3), 22); });
function lensR(k, full) { return Z.headCut(248, 330, .93, { glow: 1 }) + G('translate(476 610) scale(' + f(pop(k)) + ')', Z.lens(0, 0, 158, Z.receptors(0, -30, .95, { n: 7, full: full }), ORANGE)); }
sc([13, 1], still(W[0], W[1], 1), function (u) { return lensR(at(u, .05, .4), 0) + chip("مستقبلات أكتر", 460, 420, BLUE, at(u, .4, .3)); });
sc([13, 2], fly(W, [476, 590, 1.9], 1.0), function (u) { return lensR(1, Math.round(7 * clamp(u / .8))) + G("", chip("مستقبلات أكتر", 460, 420, BLUE), 1 - at(u, 0, .3)); });
// 14 · then nicotine disappears
function crave(full, face, u, h) { var p = h || man({ x: 320, y: 690, s: 2.75, face: face, head: { tilt: 3 * Math.sin(window.__t * 1.7), turn: .25 * Math.sin(window.__t * 1.1) }, arms: [{ rel: [-14, 116] }, { rel: [14, 116] }] }); return Z.receptors(320, 520, 1.12, { n: 7, full: full }) + '<clipPath id="qp1"><rect x="-60" y="-60" width="760" height="485"/></clipPath><g clip-path="url(#qp1)">' + p.svg + '</g><path d="M-60 425 H700" stroke="#2a2016" stroke-width="2"/>'; }
var MAD = { eyes: .7, brows: "angry", mouth: "frown", stubble: true };
sc(14, still(W[0], W[1], 1), function (u) { return crave(7 - Math.round(7 * clamp(u / .9)), { eyes: 1, brows: "neutral", mouth: "neutral", stubble: true }); });
sc([14, 1], fly(W, [320, 560, 1.5], 1.2), function (u) { return crave(0, MAD) + chip("فاضية", 320, 690, ORANGE, at(u, .6, .3), 26); });
sc([14, 2], fly([320, 560, 1.5], W, .9), function (u) { return crave(0, MAD); });
sc([14, 3], still(W[0], W[1], 1), function (u) { return crave(0, u < .55 ? MAD : { eyes: .3, brows: "worried", mouth: "frown", stubble: true }, u, forehead(1.2 + u * 1.3, 320, 690, 2.75, u < .55 ? MAD : { eyes: .3, brows: "worried", mouth: "frown", stubble: true })) + chip("عصبية", 90, 70, RED, at(u, .05, .3)) + chip("صداع", 90, 150, BLUE, at(u, .75, .3)) + chip("جوع", 90, 230, OLIVE, at(u, 1.4, .3)); });
// 15 · the craving is a wave
sc(15, still(W[0], W[1], 1), function (u) { return G('translate(' + f(420 * (1 - at(u, -.2, 1.5))) + ' ' + f(60 * (1 - at(u, -.2, 1.5))) + ')', Z.wave(300, 520, 1.02)) + '<rect x="-60" y="690" width="760" height="200" fill="#1d4a66" opacity=".0"/>'; });
sc([15, 1], still(W[0], W[1], 1), function (u) { return Z.wave(300, 520, 1.02) + Z.clock(140, 150, 90, 12, 5 * at(u, .1, .9), .0001 + .083 * at(u, .1, .9)) + chip("كام دقيقة", 350, 130, ORANGE, at(u, .3, .3)); });
sc([15, 2], still(W[0], W[1], 1), function (u) { var k = at(u, 0, 1); return G('translate(' + f(-120 * k) + ' ' + f(230 * k) + ') scale(1 ' + f(1 - .35 * k) + ')', Z.wave(300, 520, 1.02)) + Z.clock(140, 150, 90, 12, 5, .083) + chip("كام دقيقة", 350, 130, ORANGE) + yes(520, 260, 1.6, at(u, .3, .4)); });
// 16 · the extra receptors go
function fewer(k, full) { return Z.receptors(320, 330, 1.12, { n: 7, full: full || 0, ghost: k }); }
sc(16, still(W[0], W[1], 1), function (u) { return fewer(0) + [1, 3, 5].map(function (i) { return G("", '<circle cx="' + f(-5 + 650 / 7 * (i + .5)) + '" cy="365" r="66" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="12 8" stroke-dashoffset="' + f(-window.__t * 24) + '"/>', at(u, .15 * i, .3)); }).join("") + chip("زيادة", 320, 150, ORANGE, at(u, .3, .3)); });
sc([16, 1], still(W[0], W[1], 1), function (u) { return fewer(at(u, .05, .9)); });
sc([16, 2], still(W[0], W[1], 1), function (u) { return fewer(1) + Z.calendar(200, 130, .9, "1", "شهر", OLIVE) + G("", arrow(300, 130, 350, 130, OLIVE, 9), at(u, .3, .3)) + G("", Z.calendar(450, 130, .9, "3", "شهور", OLIVE), at(u, .5, .3)); });
// 17 · and the cough?
sc(17, still(W[0], W[1], 1), function (u) { var P = cough(1.7 + u, 372, 900, 3.7, HUSH), H = P.joints.head; return P.svg + spray(H[0] - 78, H[1] + 37, Math.PI * .97, u + .1, 1) + chip("كح كح!", 110, 120, RED, at(u, .1, .3)); }, "in");
sc([17, 1], fly(W, [320, 230, 1.5], 1.1), function (u) { return Z.lungs(320, 390, 1.12, { tar: .35 }) + '<circle cx="320" cy="222" r="' + f(24 + 3 * Math.sin(window.__t * 5)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>'; });
// 18 · the cilia
sc(18, fly([320, 230, 1.5], W, 1.2), function (u) { return Z.lungs(320, 320, .92, {}) + '<path d="M320 226 L320 450" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 6"/><circle cx="320" cy="222" r="19" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>' + G('translate(320 610) scale(' + f(pop(at(u, .3, .4))) + ')', Z.lens(0, 0, 160, Z.cilia(-250, -10, .78, { dust: 14 }), ORANGE)); });
function sweepUp() { return Z.cilia(0, 330, 1, { dust: 30 }); }
sc([18, 1], fly(W, [320, 330, 1.7], 1.1), function (u) { return sweepUp() + label(290, 306, 180, 220, "الأهداب", "#8a3f38", at(u, .4, .4), 22); }, "in");
sc([18, 2], fly([320, 330, 1.7], W, 1.1), function (u) { return sweepUp() + arrow(170, 170, lerp(200, 430, at(u, .5, .7)), 170, OLIVE, 14, at(u, .3, .3)) + chip("لفوق… وبرّه", 290, 110, OLIVE, at(u, .6, .3)) + label(400, 262, 470, 215, "بلغم وتراب", "#6d7230", at(u, .8, .4), 23) + iconBox(555, 105, 134, Z.lungs(0, 14, .2, {}) + arrow(0, -20, 0, -62, OLIVE, 6), at(u, .5, .3)); });
// 19 · smoke had stalled them
function stalled(m, b) { return Z.cilia(0, 400, 1, { beat: b == null ? 0 : b, tar: 1, muc: m, dust: 95, flow: 0 }) + Z.puff(180 + 10 * Math.sin(window.__t), 100, 1.5) + Z.puff(430 - 9 * Math.sin(window.__t * .8), 80, 1.7, { n: 20 }) + Z.puff(320, 140, 1.4) + Z.cig(610, 60, 172, .9, { L: 170, lit: 1, ash: 22 }); }
sc(19, still(W[0], W[1], 1), function (u) { return stalled(60 + 14 * u, 1 - at(u, .1, .7)) + chip("أهداب واقفة", 170, 215, "#4a322c", at(u, .5, .3), 25); });
sc([19, 1], fly(W, [320, 310, 1.35], 1.2), function (u) { return stalled(80 + 90 * at(u, 0, 1.2)) + arrow(320, 300, 320, 214, ORANGE, 11, at(u, .3, .5)); });
// 20 · the brooms start again and bring up the old stuff
function wake(b, m, fl, tar) { return Z.cilia(0, 470, 1, { beat: b, muc: m, dust: 60, tar: tar || 0, flow: fl }); }
sc(20, still(W[0], W[1], 1), function (u) { return table1() + Z.stubHook(28, 6, 1.14, { press: 1 }); }, "in");
sc([20, 1], still(W[0], W[1], 1), function (u) { return wake(at(u, .1, .7), 120, 60 * u * u) + G("", Z.broom(410 + 34 * Math.sin(u * 5), 250, .98, 16 + 12 * Math.sin(u * 5)), at(u, .2, .3)); }, "in");
sc([20, 2], still(W[0], W[1], 1), function (u) { return wake(1, 120 - 50 * at(u, 0, 1.1), 90 + 130 * u) + Z.broom(410 + 34 * Math.sin(u * 5 + 7), 250, .98, 16 + 12 * Math.sin(u * 5 + 7)) + arrow(90, 100, lerp(120, 330, at(u, .1, .6)), 100, OLIVE, 14, 1); });
sc([20, 3], still(W[0], W[1], 1), function (u) { var P = cough(1.9 + u, 372, 900, 3.7, HUSH), H = P.joints.head; return P.svg + spray(H[0] - 78, H[1] + 37, Math.PI * .97, u, 1); });
sc([20, 4], still(W[0], W[1], 1), function (u) { var P = man({ x: 320, y: 760, s: 2.9, face: { eyes: blinkEye(u, 1), brows: "raised", mouth: "smile", stubble: true }, arms: [{ rel: [-22, 128] }, { rel: [22, 128] }] }); return P.svg + chest(P, 2.9, { tar: .45 * (1 - at(u, .1, .9)), rate: 1 }) + yes(530, 200, 2, at(u, .4, .4)); });
// 21 · but see a doctor
function tissue(x, y, k, b) { var P = [[-92, -40], [-40, -62], [10, -46], [66, -66], [98, -30], [84, 16], [96, 52], [36, 60], [-14, 50], [-70, 66], [-96, 30], [-84, -6]], g = Z.shadow(4, 66, 84, 10, .35) + Z.solid(P, "#fbf8f1", 2.2, "qss"), i, h = ""; for (i = 0; i < 9; i++) h += Z.ln([[-80 + i * 20, -56 + 8 * Math.sin(i)], [-70 + i * 19, 0], [-82 + i * 20, 58]], i % 2 ? "#cfc6b4" : "#e6dfd0", 2, .8); for (i = 0; i < 26; i++) h += Z.E(6 + (Z.rnd(i * 3) - .5) * 84, 2 + (Z.rnd(i * 7) - .5) * 56, (2 + Z.rnd(i) * 9) * b, (2 + Z.rnd(i * 2) * 7) * b, i % 3 ? "#b3201c" : "#d8463c", 0, ' opacity=".9"'); return Z.place(x, y, k, g + Z.clipTo(P, h)); }
sc(21, still(W[0], W[1], 1), function (u) { var P = cough(3.3 + u, 372, 900, 3.7, HUSH), H = P.joints.head; return P.svg + spray(H[0] - 78, H[1] + 37, Math.PI * .97, u, 1) + Z.calendar(110, 140, .85, "؟", "ومش بتخف", "#b5312c"); });
sc([21, 1], still(W[0], W[1], 1), function (u) { return tissue(320, 380, 2.7, ease(clamp(u / .5))) + chip("دم في الكحة", 320, 640, RED, at(u, .2, .3), 32); });
sc([21, 2], still(W[0], W[1], 1), function (u, d, t) { var q = MOCAP.pose("coughChest", 2.1 + u * .8, ["flat", "relaxed"]), pq = q.arms[0]; pq.hand = "flat";
  var doc = PERSON.front({ x: 140, y: 690, s: 2, outfit: "doctor", hair: "short", breath: .5 + .5 * Math.sin(t * 1.5), face: { eyes: blinkEye(t + 1, 1), mouth: Math.sin(t * 8) > .2 ? "open" : "neutral", brows: "neutral" }, head: { turn: .6, tilt: 2 * Math.sin(t * 2) }, arms: [{ rel: [-12, 122] }, { rel: [12, 122] }] });
  var p = man({ x: 500, y: 700, s: 2, lean: q.lean, head: { turn: -.6, tilt: q.head.tilt * .5 }, face: { eyes: blinkEye(t, 1), brows: "worried", mouth: "neutral", stubble: true }, arms: q.arms }); return p.svg + doc.svg + chip("روح للدكتور", 320, 130, GREEN, at(u, .1, .3), 32); });
// 22 · «no use after all these years»… no
function oldMan(u, o) { var t = window.__t; return PERSON.front({ x: 320, y: 900, s: 2.9, outfit: OLD, breath: .5 + .5 * Math.sin(t * 1.4), face: { eyes: blinkEye(t, o.e || .6), brows: o.b || "worried", mouth: o.m || "frown", tired: !o.m, stubble: true }, head: { tilt: o.m ? 2 * Math.sin(t * 2) : 5 + 2 * Math.sin(t * 1.3), turn: .2 * Math.sin(t * 1.1) }, arms: [{ rel: [-12, 116] }, { rel: [12, 116] }] }).svg; }
function bubble(k) { return G('translate(320 130) scale(' + f(pop(k)) + ') translate(-320 -130)', '<path d="M150 60 H490 q22 0 22 22 V170 q0 22 -22 22 H372 L336 236 L322 192 H150 q-22 0 -22 -22 V82 q0 -22 22 -22 Z" fill="#fbf8f1" stroke="#2a2016" stroke-width="3"/>' + T("مفيش فايدة", 320, 144, 44, INK, 800)); }
sc(22, still(W[0], W[1], 1), function (u) { return oldMan(u, {}); });
sc([22, 1], fly(W, [320, 430, 1.35], 1.2), function (u) { return oldMan(u, {}); });
sc([22, 2], fly([320, 430, 1.35], W, .7), function (u) { return oldMan(u, {}) + bubble(at(u, .1, .3)); });
sc([22, 3], still(W[0], W[1], 1), function (u) { return oldMan(u, { m: "smile", b: "raised", e: 1 }) + bubble(1) + no(320, 126, 60, at(u, 0, .4)); });
// 23 · 34,439 British doctors, 50 years
var TIE = ["#5a2e2a", "#2f3f55", "#4a4a2c", "#6b5a3a", "#33333a"], HR = ["#2f2620", "#5a4030", "#8c8378", "#3b2a20", "#6e5a42"];
function docs(n, age) { var g = "", r, k, t = window.__t; for (r = 0; r < 3; r++) for (k = 0; k < 5; k++) { var i = r * 5 + k; if (i >= n) continue; g += PERSON.front({ x: 80 + k * 120, y: 372 + r * 150, s: 1.02, outfit: { base: "doctor", colors: { tie: TIE[(r * 2 + k) % 5], hair: HR[(k * 3 + r) % 5], hairL: "#8a7660" } }, breath: .5 + .5 * Math.sin(t * 1.5 + i), face: { eyes: blinkEye(t + i * .7, 1), mouth: k % 2 ? "smile" : "neutral" }, head: { tilt: 2 * Math.sin(t * 1.3 + i * 2), turn: .15 * Math.sin(t + i) }, arms: [{ rel: [-10, 116] }, { rel: [10, 116] }] }).svg; } return g + '<rect x="-60" y="720" width="760" height="160" fill="' + PAPER + '"/>'; }
function num(k) { return N(count(34439, k), 320, 112, 78, ORANGE) + big("دكتور بريطاني", 320, 160, 28, INK, k); }
sc(23, still(W[0], W[1], 1), function (u) { return docs(Math.ceil(15 * clamp((u + .2) / .9))); });
sc([23, 1], still(W[0], W[1], 1), function (u) { return docs(15) + num(clamp(u / 1.5)); });
sc([23, 2], still(W[0], W[1], 1), function (u) { return docs(15) + num(1) + chip("1951", 130, 752, DARK) + arrow(200, 752, 440, 752, ORANGE, 8, at(u, .1, .8)) + chip("2001", 510, 752, DARK, at(u, .8, .3)) + chip("50 سنة", 320, 706, ORANGE, at(u, .4, .3)); });
// 24 · ten years, three years
function pair(a, b, na, nb) { var t = window.__t, g = ""; if (a > 0) g += G("", man({ x: 170, y: 485, s: 1.3, legs: "stand", face: { eyes: blinkEye(t, 1), mouth: na > 0 ? "smile" : "neutral", stubble: true }, head: { tilt: 2 * Math.sin(t * 1.5) }, arms: [{ rel: [-14, 122] }, { rel: [14, 122] }] }).svg + chip("بطّل في سن 30", 170, 60, DARK), a);
  if (b > 0) g += G("", PERSON.front({ x: 470, y: 485, s: 1.3, legs: "stand", outfit: OLD, breath: .5 + .5 * Math.sin(t * 1.4), face: { eyes: blinkEye(t + 1, 1), mouth: nb > 0 ? "smile" : "neutral", tired: true }, head: { tilt: 2 * Math.sin(t * 1.3 + 1) }, arms: [{ rel: [-14, 122] }, { rel: [14, 122] }] }).svg + chip("بطّل في سن 60", 470, 60, DARK), b);
  function yr(x, n, k) { return k > 0 ? N("+" + Math.round(n * ease(k)), x - 20, 172, 76, GREEN) + big("سنين", x + 86, 168, 30, GREEN, k) : ""; } return g + yr(150, 10, na) + yr(450, 3, nb); }
sc(24, still(320, 393, 1), function (u) { return pair(at(u, 0, .3), 0, 0, 0); });
sc([24, 1], fly(W, [200, 300, 1.35], 1.1), function (u) { return pair(1, 0, clamp(u / .8), 0); });
sc([24, 2], fly([200, 300, 1.35], W, 1.0), function (u) { return pair(1, at(u, .1, .4), 1, 0); });
sc([24, 3], still(W[0], W[1], 1), function (u) { return pair(1, 1, 1, clamp(u / .4)); });
// 25 · the recap
function recap(a, b, c) { return G("", Z.heart(130, 160, .42, { rate: 1 }), .25 + .75 * a) + chip("دقايق: نبضك يهدى", 420, 160, RED, a, 27) + G("", Z.rbcSeats(130, 410, 88, ["o2", "o2", "o2", "o2"]), .25 + .75 * b) + chip("أيام: دمك ينضف", 420, 410, BLUE, b, 27) + G("", Z.lungs(130, 640, .4, {}), .25 + .75 * c) + chip("شهور: صدرك ينضف", 420, 640, OLIVE, c, 27); }
sc(25, still(W[0], W[1], 1), function (u) { return recap(0, 0, 0); });
sc([25, 1], still(W[0], W[1], 1), function (u) { return recap(at(u, .05, .35), 0, 0); });
sc([25, 2], still(W[0], W[1], 1), function (u) { return recap(1, at(u, .05, .35), 0); });
sc([25, 3], still(W[0], W[1], 1), function (u) { return recap(1, 1, at(u, .05, .35)); });
// 26 · the odd fact: healthy-looking cells
function cells(g) { return Z.mosaic(320, 380, 268, g); }
sc(26, still(W[0], W[1], 1), function (u) { return Z.lungs(320, 390, 1.12, { tar: .5 }) + '<circle cx="255" cy="290" r="' + f(34 + 3 * Math.sin(u * 5)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>'; });
sc([26, 1], still(W[0], W[1], 1), function (u) { return cells(.1) + label(200, 500, 215, 725, "خلية متضررة", "#4a3431", at(u, .3, .4), 25); }, "in");
sc([26, 2], fly(W, [352, 365, 1.8], 1.2), function (u) { return cells(lerp(.1, .55, at(u, .1, .9))); });
sc([26, 3], fly([352, 365, 1.8], W, 1.1), function (u) { return cells(.55) + label(352, 365, 480, 730, "خلية سليمة", "#b0564a", at(u, .5, .4), 25); });
sc([26, 4], still(W[0], W[1], 1), function (u) { return cells(.55) + label(352, 365, 480, 730, "خلية سليمة", "#b0564a", 1, 25) + chip("4 أضعاف", 320, 70, ORANGE, at(u, .05, .3), 40); });

// ── the hook card, the bumper, the summary art ──
SCENE.intro = function (svg, t, li) { window.__t = t; var u = t - LN[li].start, s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)"><g transform="translate(-16 -10) scale(1)" data-flat="1">';
  if (li === 0) s += G('translate(320 ' + f(330) + ') scale(' + f(1 + .1 * ease(u / 2.4)) + ') translate(-320 -350)', hookStub());
  else if (li === 1) s += hook2(u, 372, 830, 3.6);
  else s += smoker(4.35 + u * 1.15, 135, 840, 3.5);
  return s + '</g></g>'; };
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + Z.cig(38, 128, -12, .56, { L: 170, lit: 1, ash: 26 }) + Z.smoke(146, 98, 70, { w: 14, n: 4, op: .24 }); };
SCENE.outro = function (svg, u, t) { window.__t = t; return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/><g data-flat="1">' + Z.heart(105, 140, .4, { rate: 1 }) + Z.rbcSeats(300, 135, 92, ["o2", "o2", "o2", "o2"]) + Z.lungs(490, 145, .43, {}) + '</g>' + callout("1", 30, 60, ease(u / .3)) + callout("2", 215, 60, ease(u / .3 - .5)) + callout("3", 400, 60, ease(u / .3 - 1)); };
