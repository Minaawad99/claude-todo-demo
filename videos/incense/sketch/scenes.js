window.CHUNKS = [[0.0, 0.5], [0.0], [0.0, 0.4865], [0.0, 0.4194], [0.0], [0.0, 0.2576, 0.6364], [0.0, 0.4667, 0.6833], [0.0], [0.0, 0.1781, 0.5753, 0.7534], [0.0, 0.6286], [0.0, 0.5], [0.0, 0.3611], [0.0, 0.3377, 0.5325, 0.7792], [0.0, 0.2571, 0.6286], [0.0, 0.28, 0.6933], [0.0], [0.0, 0.3673, 0.8776], [0.0, 0.3647, 0.6941], [0.0, 0.2532, 0.6203, 0.8228], [0.0, 0.1684, 0.3474, 0.3895, 0.6211, 0.8105], [0.0, 0.1579, 0.2947, 0.4737, 0.6842], [0.0, 0.3011, 0.6989, 0.8172], [0.0], [0.0, 0.6304]];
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

// ── «دخان البخور» — shots. Drawings in draw.js + draw2.js (IN.*, traced from real photos, ../refs/SOURCES.md). People from the shared kit,
// moved by measured clips (IN.act). Camera: dead still, then an eased ~1.8 s fly. A scene that runs over several chunks uses lt(line), the
// seconds since its line began, so nothing restarts at a chunk.
var Z = IN, FX = Z.FX, RED = "#b3261e", GREEN = "#4f8a3a", NAVY = "#1f4e79", DARK = "#2a2016", GREY = "#6d6a64", W = [320, 393, 1];
function S0() { return still(W[0], W[1], W[2]); }
function pp() { return paper() + Z.DEFS; }
function lt(i) { return (window.__t || 0) - LN[i].start; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 26; var w = txt.length * sz * .58 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/><text y="' + f(sz * .32) + '" text-anchor="middle" style="direction:rtl;font:800 ' + sz + 'px Noto Sans Arabic,Noto Sans;fill:#fbf8f1">' + txt + '</text>'); }
function q(x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ')', '<text text-anchor="middle" y="' + (sz || 150) * .3 + '" style="font:900 ' + (sz || 150) + 'px Noto Sans Arabic;fill:' + ORANGE + ';stroke:#fbf8f1;stroke-width:10;paint-order:stroke">؟</text>'); }
function bang(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ')', '<circle r="40" fill="' + RED + '" stroke="#fbf8f1" stroke-width="5"/>' + T("!", 0, 19, 54, "#fff", 900)); }
function bad(m, e) { var t = window.__t || 0; return { eyes: (t % 3.1) < .13 ? .05 : e == null ? .55 : e, brows: "worried", mouth: m || "frown", tired: true }; }
function br() { return (Math.sin((window.__t || 0) * 1.7) + 1) / 2; }
// the burner without its built-in smoke, and a free plume over it
function mab(x, y, s, H, o) { o = o || {}; return Z.burner(x, y, s, { smoke: 0, hot: o.hot }) + (H ? Z.plume(x, y - 1530 * s, H, { n: o.n || 7, w: o.w || H * .42, base: 120 * s, drift: o.drift || 0, specks: o.specks == null ? 60 : o.specks, sr: o.sr || 4.4, op: o.op || .95, seed: 2 }) : ""); }
function sofaMan(clip, t, hands, fx, o) { o = o || {}; var s = o.s || 1.7, hx = o.x || 455, fl = o.fl || 660; return PERSON.sofaFront(hx, fl + 6, o.w || 560, s) + Z.act(clip, t, { x: hx, y: fl - 114 * s, s: s, legs: "sit", outfit: "home", breath: br(), face: o.face || bad() }, hands, fx).svg; }
function hookRoom(t, night) { return Z.room(570) + Z.win(60, 60, 170, 200, { night: night }) + sofaMan("waveSmoke", .7 + t, ["open", "relaxed"], FX.wave) + Z.table(195, 742, 185, 70) + mab(195, 752, .28, 360, { drift: 200, specks: 80, w: 190 }); }
function coughRoom(t) { var on = Math.sin(t * 7) > -.3; return Z.room(700) + Z.act("coughFist", .5 + t, { x: 330, y: 760, s: 2.9, legs: "stand", outfit: "home", breath: br(), face: { eyes: on ? .08 : .4, brows: "worried", mouth: on ? "open" : "frown", tired: true } }, ["fist", "relaxed"], FX.cough).svg + Z.haze(640, 790, .62); }
function versus(t) { return mab(185, 740, .25, 330, { specks: 130, sr: 5, w: 200 }) + Z.ashtray(478, 730, .6, Z.cig(-190, -176, .95, 19, {}) + Z.plume(62, -112, 430, { n: 3, w: 90, base: 5, drift: 40, specks: 14, sr: 6 })); }
function burnOud() { return Z.oud(330, 540, 1.75, 0, { burn: .42, oil: 1 }) + Z.plume(300, 480, 440, { n: 7, w: 300, base: 70, specks: 90, sr: 4.6 }); }
function chest(t, o) {   // the smoke goes in at the nose, down the windpipe and out into both lungs
  o = o || {}; var s = 3, y = 850, L = [[320, 330], [320, 420], [320, 560]], g = PERSON.front({ x: 320, y: y, s: s, legs: "stand", outfit: "casual", breath: br(), face: { eyes: (t % 3.3) < .13 ? .05 : 1, mouth: "neutral", brows: "worried" } }).svg + Z.lungs(320, y - 60 * s, .3, { soot: o.soot == null ? .6 : o.soot }), i;
  function P(u, k) { var sd = k % 2 ? 1 : -1; if (u < .3) { var a = u / .3; return [lerp(70, 316, a), lerp(520, 368, ease(a)) - 60 * Math.sin(a * 3.1)]; } if (u < .72) { return [320, lerp(368, 650, (u - .3) / .42)]; } var b = (u - .72) / .28; return [320 + sd * (18 + 70 * b), 650 + (20 + 50 * (k % 3)) * b]; }
  for (i = 0; i < 34; i++) { var u = (Z.rnd(i * 3) + t * .28) % 1, p = P(u, i); g += '<circle cx="' + f(p[0] + (Z.rnd(i * 7) - .5) * 16) + '" cy="' + f(p[1] + (Z.rnd(i * 5) - .5) * 12) + '" r="' + f(3 + 3 * Z.rnd(i)) + '" fill="url(#insoot)" stroke="#fff" stroke-width=".8" opacity="' + f(Math.min(1, u * 8, (1 - u) * 6)) + '"/>'; }
  return Z.plume(70, 640, 280, { n: 4, w: 80, base: 14, drift: 120, specks: 0, op: .8 }) + g; }
function jars(k1, k2) { var g = Z.jar(180, 730, 190, 480, Math.max(.02, .2 * k1)) + (k2 == null ? "" : Z.jar(460, 730, 190, 480, Math.max(.02, .9 * k2))); return g; }
function coals() { return Z.shadow(320, 680, 260, 30) + Z.coal(200, 610, 120, 4) + Z.coal(440, 610, 125, 9) + Z.coal(320, 530, 125, 6) + Z.oud(330, 450, .75, -6, { burn: .3, oil: 1 }) + Z.plume(320, 440, 420, { n: 6, w: 340, base: 120, op: .85, specks: 20 }); }
function crowd(k) { var g = "", O = ["casual", "womanHijab", "office", "woman", "worker", "womanCasual", "home", "doctor"], i = 0, tot = 26 * k; for (var r = 0; r < 4; r++) for (var c = 0; c < 7 - (r % 2); c++) { if (i >= tot) { i++; continue; } var s = .62 + r * .13, p = clamp(tot - i); g += G("translate(0 " + f((1 - ease(p)) * 40) + ")", PERSON.front({ x: 50 + c * 90 + (r % 2) * 45, y: 300 + r * 145, s: s, legs: "stand", outfit: O[(i * 5 + r + 5) % 8], face: { eyes: 1, mouth: "neutral" }, breath: (Math.sin((window.__t || 0) * 1.6 + i) + 1) / 2, head: { tilt: (i % 3 - 1) * 3 + 2 * Math.sin((window.__t || 0) * .9 + i * 2) } }).svg, p); i++; } return g; }
function bars(k) { var h = 250 * .5, H = 250 + 200 * k; return '<g data-flat="1"><path d="M80 690 H560" stroke="#2a2016" stroke-width="4"/><rect x="130" y="440" width="140" height="250" fill="#7f97a6" stroke="#2a2016" stroke-width="3"/><rect x="370" y="' + f(690 - H) + '" width="140" height="' + f(H) + '" fill="' + RED + '" stroke="#2a2016" stroke-width="3"/><path d="M120 440 H520" stroke="#2a2016" stroke-width="2.5" stroke-dasharray="9 8"/></g>' + T("من غير بخور", 200, 730, 24, INK, 800) + T("بخور لسنين طويلة", 440, 730, 24, INK, 800); }
function hazard(x, y, s) { return G('translate(' + x + ' ' + y + ') scale(' + s + ')', Z.shadow(6, 128, 150, 16) + Z.solidD("M-14 -130 Q0 -152 14 -130 L146 98 Q156 122 128 124 L-128 124 Q-156 122 -146 98 Z", "#1c1a17", 3) + Z.solidD("M-8 -104 Q0 -116 8 -104 L118 88 Q124 102 108 102 L-108 102 Q-124 102 -118 88 Z", "#f0b92c", 2.4) + Z.solidD("M-15 -44 Q0 -56 15 -44 L8 36 Q0 44 -8 36 Z", "#1c1a17", 0) + Z.solidD(Z.ellD(0, 66, 14, 14), "#1c1a17", 0)); }
function clock(x, y, r, t) { var g = Z.shadow(x + 6, y + r + 10, r * .8, 10) + Z.solidD(Z.ellD(x, y, r, r), "url(#ingold)", 3) + Z.solidD(Z.ellD(x, y, r * .86, r * .86), "#fbf6ea", 2, "invs"), i; for (i = 0; i < 12; i++) { var a = i * .5236; g += Z.line([[x + Math.sin(a) * r * .78, y - Math.cos(a) * r * .78], [x + Math.sin(a) * r * (i % 3 ? .7 : .62), y - Math.cos(a) * r * (i % 3 ? .7 : .62)]], INK, i % 3 ? 2 : 5); }
  var m = t * 1.6; g += '<path d="M' + x + ' ' + y + ' L' + x + ' ' + f(y - r * .8) + ' A' + f(r * .8) + ' ' + f(r * .8) + ' 0 0 1 ' + f(x + r * .8 * Math.sin(1.05)) + ' ' + f(y - r * .8 * Math.cos(1.05)) + ' Z" fill="' + GREEN + '" opacity=".45"/>'; return g + Z.line([[x, y], [x + Math.sin(.6) * r * .45, y - Math.cos(.6) * r * .45]], INK, 8) + Z.line([[x, y], [x + Math.sin(Math.min(1.05, m)) * r * .7, y - Math.cos(Math.min(1.05, m)) * r * .7]], INK, 5) + '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/>'; }
function winMan(t) { var s = 1.6; return Z.room(660) + Z.win(330, 130, 250, 330, { open: clamp((t - .8) / 1.1) }) + PERSON.side(Object.assign({ x: 215, y: 716 - 210 * s, s: s, dir: 1, outfit: "casual", breath: br(), face: { eyes: 1 } }, MOCAP.pose("openCurtain", t, ["open", "open"]))).svg; }
function sleepRoom(t) { var s = .95, x = 330, fl = 700, st = fl - 104 * s; return Z.room(620) + Z.win(80, 90, 170, 200, { night: 1 }) + PERSON.sofaFront(x, fl, 580, s) + PERSON.side({ x: x + 20, y: st - 29 * s, s: s, dir: 1, rot: -90, outfit: "home", breath: (Math.sin(t * 1.5) + 1) / 2, head: { tilt: -4 }, legs: [{ hip: 0, knee: 5, ankle: -12 }, { hip: 3, knee: 8, ankle: -8 }], arms: [{ sh: -4, el: 135, wrist: 55 }, { sh: 4, el: 18 }], face: { eyes: 0, brows: "neutral", mouth: "neutral" } }).svg + mab(500, 770, .19, 330, { drift: -90 }); }
function smoker(t) { var s = 2.7, R = Z.act("smokeCig", t, { x: 320, y: 760, s: s, legs: "stand", outfit: "casual", breath: br(), face: { eyes: (t % 3.1) < .13 ? .05 : .75, mouth: "neutral" } }, ["relaxed", "relaxed"], FX.smoke), p = Z.cigTip(R, s); return R.svg + Z.inHand(R, s) + Z.plume(p[0], p[1], 260, { n: 3, w: 80, base: 4, drift: -40 }); }
function labScene(t) { return Z.dish(320, 250, 1.35, .7) + Z.dish(320, 560, 1.35, .25); }

// 4 · what does it give off
shot(4, fly([320, 420, 1.12], [320, 330, 1.45], 1.6), function (u, d, t) { return pp() + mab(320, 770, .34, 330, { specks: 40 }) + q(475, 165, at(u, .3, .4), 120); }, { tr: "in" });
// 5 · wood, oils, perfumes; slow, no flame
shot(5, S0(), function (u, d, t) { return pp() + Z.room(570) + sofaMan("waveSmoke", 0, ["relaxed", "relaxed"], null, { face: { eyes: .35, brows: "raised", mouth: "smile" } }) + Z.table(195, 742, 185, 70) + mab(195, 752, .28, 360, { drift: 200, specks: 0, w: 170 }); });
shot([5, 1], S0(), function (u, d, t) { return pp() + G("", Z.shadow(250, 350, 180, 20) + Z.oud(250, 270, 1.15, -8, { oil: 1 }), at(u, 0, .3)) + G("", Z.shadow(230, 600, 150, 16) + Z.oud(230, 540, .95, 12), at(u, .1, .3)) + G("translate(0 " + f(30 * (1 - at(u, .4, .4))) + ")", Z.attar(500, 640, 1.3), at(u, .4, .3)) + label(300, 240, 190, 110, "خشب عود", OLIVE, at(u, .25, .4), 28) + label(500, 420, 480, 130, "زيوت وعطور", ORANGE, at(u, .8, .4), 28); }, { tr: "fade" });
shot([5, 2], fly(W, [270, 520, 1.45], 1.8), function (u, d, t) { return pp() + burnOud() + label(262, 580, 272, 700, "جمر من غير لهب", ORANGE, at(u, .7, .4), 24); }, { tr: "fade" });
// 6 · incomplete burn, smoke, particles
shot(6, still(270, 520, 1.45), function (u, d, t) { return pp() + burnOud() + label(262, 580, 330, 700, "حرق ناقص", RED, at(u, .3, .4), 24); });
shot([6, 1], fly([270, 520, 1.45], W, 1.2), function (u, d, t) { return pp() + burnOud(); });
shot([6, 2], S0(), function (u, d, t) { return pp() + G("scale(" + f(1) + ")", Z.soot(320, 390, 250 * (.55 + .45 * at(u, 0, .9)), 3, { n: 36 })) + chip("جسيم دخان متكبّر آلاف المرات", 320, 720, DARK, at(u, .4, .3), 26); }, { tr: "fade" });
// 7 · several times cigarettes, how
shot(7, S0(), function (u, d, t) { return pp() + versus(t) + q(470, 190, at(u, .3, .4), 180); }, { tr: "fade" });
// 8 · one gram each: 10 mg against 45+
shot(8, S0(), function (u, d, t) { return pp() + Z.scale(320, 520, 1.35, "\u2066" + (at(u, .1, .5)).toFixed(2) + " g\u2069", Z.cig(-130, -188 - 60 * (1 - at(u, 0, .4)), .82, 6, { ash: 0, burn: 0 })) + chip("1 جرام سجاير", 320, 150, NAVY, at(u, .2, .3), 32); }, { tr: "fade" });
shot([8, 1], S0(), function (u, d, t) { return pp() + jars(at(u, .1, 1.1), 0) + chip("سجاير", 180, 90, NAVY, 1, 28) + chip("10 مللي", 180, 175, NAVY, at(u, .9, .3), 34); }, { tr: "fade" });
shot([8, 2], S0(), function (u, d, t) { return pp() + Z.scale(320, 520, 1.35, "\u2066" + (at(u, .1, .5)).toFixed(2) + " g\u2069", Z.oud(0, -196 - 60 * (1 - at(u, 0, .4)), .5, 0)) + chip("1 جرام بخور", 320, 150, RED, at(u, .2, .3), 32); }, { tr: "fade" });
shot([8, 3], S0(), function (u, d, t) { return pp() + jars(1, at(u, .1, 1.2)) + chip("سجاير", 180, 90, NAVY, 1, 28) + chip("10 مللي", 180, 175, NAVY, 1, 34) + chip("بخور", 460, 90, RED, 1, 28) + chip("\u2066+45\u2069 مللي", 460, 175, RED, at(u, 1.0, .3), 34); }, { tr: "fade" });
function ratio(k) { return jars(1, 1) + chip("سجاير", 180, 90, NAVY, 1, 28) + chip("بخور", 460, 90, RED, 1, 28) + G("translate(320 330) scale(" + f(pop(k)) + ")", '<circle r="78" fill="' + ORANGE + '" stroke="#fbf8f1" stroke-width="7"/>' + T("\u2066+4×\u2069", 0, 20, 58, "#fff", 900)); }
shot(9, S0(), function (u, d, t) { return pp() + ratio(at(u, .2, .8)); });
shot([9, 1], S0(), function (u, d, t) { return pp() + ratio(1) + chip("نفس الوزن", 320, 470, DARK, at(u, .1, .3), 26); });
// 10–11 · link in bio, and back
shot(10, S0(), function (u, d, t) { return pp() + LINKHOOK.frame(Z.DEFS + ratio(1), u, { phase: "in" }); });
shot(11, S0(), function (u, d, t) { return pp() + LINKHOOK.frame(Z.DEFS + ratio(1), u, { phase: "out" }); });
shot([11, 1], S0(), function (u, d, t) { return pp() + Z.room(570) + Z.win(60, 60, 170, 200, { night: 1 }) + sofaMan("coverNose", .7 + u, ["relaxed", "flat"], FX.cover) + Z.table(195, 742, 185, 70) + mab(195, 752, .28, 360, { drift: 230, specks: 80, w: 190 }) + q(560, 130, at(u, .2, .4), 150); }, { tr: "fade" });
// 12 · 30 times thinner than a hair; through the nose; to the end of the lungs
function hairS() { return Z.hair(-80, 480, 860, 210, -8) + Z.soot(470, 192, 7, 2, { n: 6 }); }
shot(12, S0(), function (u, d, t) { return pp() + hairS() + label(180, 480, 160, 740, "شعرتك", OLIVE, at(u, .2, .4), 30); }, { tr: "fade" });
shot([12, 1], fly(W, [450, 215, 2.6], 1.5), function (u, d, t) { return pp() + hairS() + label(180, 480, 160, 740, "شعرتك", OLIVE, 1, 30) + label(470, 190, 400, 110, "جسيم بخور", RED, at(u, .7, .3), 15); });
shot([12, 2], still(320, 510, 1.38), function (u, d, t) { return pp() + chest(lt(12), { soot: .3 }); }, { tr: "fade" });
shot([12, 3], fly(W, [410, 470, 1.5], 1.6), function (u, d, t) { return pp() + Z.alveoli(330, 420, 1, { soot: at(u, .1, .8) > .5 ? 1 : .4 }) + label(480, 520, 470, 660, "الحويصلات", RED, at(u, .5, .4), 24); }, { tr: "fade" });
// 13 · carrying benzene and formaldehyde, both carcinogens
function carried(k) { var s = Z.soot(320, 400, 190, 3, { n: 36 }), t = window.__t || 0, A = [["benzene", 130, 200, .5], ["formaldehyde", 500, 190, .62], ["benzene", 520, 590, .46], ["formaldehyde", 130, 610, .6]]; return s + A.map(function (a, i) { return G("", Z.mol(a[0], a[1] + (320 - a[1]) * .16 + 6 * Math.sin(t * 1.4 + i), a[2] + (400 - a[2]) * .16 + 6 * Math.cos(t * 1.2 + i), a[3], 12 * Math.sin(t * .7 + i)), at(k, i * .15, .3)); }).join(""); }
shot(13, S0(), function (u, d, t) { return pp() + carried(u); }, { tr: "fade" });
function twoMol(u) { var t = window.__t || 0; return Z.mol("benzene", 320, 240, 1.25, 5 * Math.sin(t)) + Z.mol("formaldehyde", 300, 610, 1.5, -10 + 5 * Math.cos(t)) + chip("بنزين", 320, 462, DARK, at(u, .1, .3), 30) + chip("فورمالدهيد", 320, 745, DARK, at(u, .7, .3), 30); }
shot([13, 1], S0(), function (u, d, t) { return pp() + twoMol(u); }, { tr: "fade" });
shot([13, 2], S0(), function (u, d, t) { return pp() + G("translate(320 330) scale(" + f(pop(at(u, 0, .8))) + ") translate(-320 -330)", hazard(320, 330, 1.7)) + Z.mol("benzene", 95, 610, .5, 5 * Math.sin(t)) + Z.mol("formaldehyde", 545, 610, .7, 6 * Math.cos(t)) + chip("مواد مسرطنة", 320, 715, RED, at(u, .5, .3), 32); }, { tr: "fade" });
// 14 · on charcoal: carbon monoxide too, no colour and no smell
function cos(op, kk) { var t = window.__t || 0; return G("", Z.mol("co", 190, 250 + 10 * Math.sin(t), .85, 14 + 8 * Math.sin(t * .8)) + Z.mol("co", 430, 160 + 10 * Math.cos(t), 1.05, -12) + Z.mol("co", 480, 350 + 8 * Math.sin(t + 2), .7, 30), op); }
shot(14, fly([320, 560, 1.7], W, 1.6), function (u, d, t) { return pp() + coals() + label(440, 600, 480, 735, "فحم", OLIVE, at(u, .5, .4), 28); }, { tr: "fade" });
shot([14, 1], S0(), function (u, d, t) { return pp() + coals() + cos(at(u, 0, .4)) + chip("أول أكسيد الكربون", 320, 60, RED, at(u, .4, .3), 30); });
shot([14, 2], S0(), function (u, d, t) { return pp() + coals() + cos(1 - .8 * at(u, .2, 1)) + chip("أول أكسيد الكربون", 320, 60, RED, 1, 30) + chip("مش باين", 150, 420, DARK, at(u, .5, .3), 26) + chip("مالوش ريحة", 500, 450, DARK, at(u, .9, .3), 26); });
// 15 · does it really
shot(15, S0(), function (u, d, t) { return pp() + Z.lungs(320, 410, .56, { soot: 1 }) + q(320, 600, at(u, .2, .4), 230); }, { tr: "fade" });
// 16 · Singapore, 60,000 people, for years
shot(16, fly(W, [320, 393, 1.5], 1.4), function (u, d, t) { return pp() + globe(320, 393, 250, 103.8 + 4 * (1 - at(u, 0, 1.2)), 6, { dot: [103.8, 1.35] }) + label(320, 414, 440, 280, "سنغافورة", RED, at(u, .4, .4), 24); }, { tr: "fade" });
shot([16, 1], S0(), function (u, d, t) { return pp() + crowd(at(u, 0, 1.2) + .02) + chip("\u2066+" + count(60000, clamp(u / 1.1)) + "\u2069 شخص", 320, 62, NAVY, 1, 36); }, { tr: "fade" });
shot([16, 2], S0(), function (u, d, t) { return pp() + crowd(1) + chip("\u2066+60,000\u2069 شخص", 320, 62, NAVY, 1, 36) + chip("متابعة لسنين", 320, 135, ORANGE, at(u, .1, .3), 28); });
// 17 · one type of respiratory cancer, about 80 % higher
shot(17, S0(), function (u, d, t) { return pp() + hookRoom(u + .4, 0) + chip("سنين ورا سنين", 320, 40, DARK, at(u, .5, .3), 26); }, { tr: "fade" });
shot([17, 1], fly(W, [320, 330, 1.35], 1.5), function (u, d, t) { var p = 1 + .08 * Math.sin(t * 4); return pp() + Z.lungs(320, 430, .56, { soot: .5 }) + G("translate(320 285) scale(" + f(pop(at(u, .3, .6)) * p) + ")", Z.solidD("M-20 -8 Q-24 -24 -6 -22 Q6 -32 16 -18 Q30 -12 22 4 Q24 20 6 20 Q-6 30 -16 16 Q-30 8 -20 -8 Z", "#8e2f6b", 2.4) + '<circle r="44" fill="none" stroke="' + RED + '" stroke-width="5"/>') + label(350, 290, 415, 180, "نوع واحد", RED, at(u, .7, .4), 24); }, { tr: "fade" });
shot([17, 2], S0(), function (u, d, t) { return pp() + bars(at(u, .2, 1.1)) + chip("سرطان الخلايا الحرشفية في الجهاز التنفسي", 320, 60, NAVY, at(u, 0, .3), 23) + G("translate(440 185) scale(" + f(pop(at(u, 1.0, .5)) * (1 + .03 * Math.sin(t * 4))) + ")", T("\u2066+80%\u2069", 0, 24, 84, RED, 900)); }, { tr: "fade" });
// 18 · a small closed room; the car in a closed garage
function closed(t, k) { return Z.room(620) + Z.win(350, 150, 190, 240, {}) + sofaMan("coverNose", t, ["relaxed", "flat"], FX.cover, { s: 1.15, x: 430, fl: 684, w: 380 }) + mab(140, 760, .19, 330, { drift: 60 }) + Z.haze(640, 790, k); }
shot(18, S0(), function (u, d, t) { return pp() + closed(lt(18), .12 + .2 * lt(18)); }, { tr: "fade" });
shot([18, 1], fly(W, [410, 400, 1.55], 1.6), function (u, d, t) { return pp() + closed(lt(18), Math.min(.95, .12 + .2 * lt(18))); });
function gar(k) { return Z.garage(600) + Z.car(330, 716, 1.1) + Z.plume(50, 690, 560, { n: 7, w: 320, drift: 190, specks: 50, sr: 4 }) + Z.haze(640, 790, k); }
shot([18, 2], S0(), function (u, d, t) { return pp() + gar(.12 + .3 * u); }, { tr: "fade" });
shot([18, 3], S0(), function (u, d, t) { return pp() + gar(Math.min(.85, .5 + .22 * u)) + chip("مقفول", 375, 330, RED, at(u, .2, .3), 34); });
// 19 · cigarettes are not kinder
function trayS() { return Z.ashtray(320, 640, 1.3, Z.cig(-190, -176, .95, 19, {}) + Z.plume(62, -112, 330, { n: 3, w: 90, base: 5, drift: 60, specks: 10 })); }
shot(19, S0(), function (u, d, t) { return pp() + trayS(); }, { tr: "fade" });
shot([19, 1], S0(), function (u, d, t) { return pp() + trayS() + chip("أرحم؟", 320, 110, GREEN, at(u, .1, .3), 40); });
shot([19, 2], S0(), function (u, d, t) { return pp() + trayS() + chip("أرحم؟", 320, 110, GREEN, 1, 40) + cross(320, 380, 5, at(u, 0, .35)); });
shot([19, 3], S0(), function (u, d, t) { return pp() + smoker(.4 + u); }, { tr: "fade" });
shot([19, 4], fly(W, [320, 520, 1.45], 1.6), function (u, d, t) { return pp() + chest(t * 1.8, { soot: 1 }); }, { tr: "fade" });
shot([19, 5], S0(), function (u, d, t) { return pp() + G("", versus(t)) + chip("بخور", 185, 60, DARK, 1, 28) + chip("سجاير", 478, 60, DARK, 1, 28) + G("translate(478 190)", hazard(0, 0, .55), at(u, .1, .3)) + chip("أخطر بكتير", 478, 305, RED, at(u, .3, .3), 32); }, { tr: "fade" });
// 20 · the bottom line
shot(20, S0(), function (u, d, t) { return pp() + winMan(lt(20) + .3); }, { tr: "fade" });
shot([20, 1], S0(), function (u, d, t) { return pp() + winMan(lt(20) + .3) + chip("هوا متجدّد", 460, 60, GREEN, at(u, .2, .3), 30); });
shot([20, 2], S0(), function (u, d, t) { return pp() + mab(190, 750, .27, 260, { specks: 30 }) + clock(470, 380, 125, u) + chip("دقايق مش ساعات", 455, 590, GREEN, at(u, .3, .3), 26); }, { tr: "fade" });
shot([20, 3], S0(), function (u, d, t) { return pp() + sleepRoom(t) + cross(330, 260, 4, at(u, .5, .4)); }, { tr: "fade" });
shot([20, 4], S0(), function (u, d, t) { return pp() + G("rotate(" + f(2 * Math.sin(t * 1.4)) + " 230 400)", Z.shadow(240, 700, 90, 12) + Z.inhaler(230, 390, 1.6, 0)) + mab(500, 740, .17, 200, { specks: 24, drift: 20 }) + cross(500, 560, 4, at(u, .9, .4)) + chip("الأطفال", 470, 130, ORANGE, at(u, .3, .3), 32) + chip("مرضى الربو", 470, 215, ORANGE, at(u, .8, .3), 32); }, { tr: "fade" });
// 21 · the odd fact
shot(21, S0(), function (u, d, t) { return pp() + labScene(t) + chip("تجربة على خلايا في المعمل", 320, 80, NAVY, at(u, .2, .3), 28); }, { tr: "fade" });
shot([21, 1], S0(), function (u, d, t) { return pp() + labScene(t) + chip("بخور", 320, 80, RED, at(u, .2, .3), 30) + chip("سجاير", 320, 410, NAVY, at(u, .7, .3), 30); });
shot([21, 2], fly(W, [320, 420, 1.12], 1.5), function (u, d, t) { return pp() + G("translate(310 730) scale(" + f(pop(at(u, 0, .7))) + ") translate(-310 -730)", Z.pack(300, 730, 1.45)); }, { tr: "fade" });
shot([21, 3], still(320, 420, 1.12), function (u, d, t) { return pp() + Z.pack(300, 730, 1.45) + bang(500, 170, at(u, .1, .4)) + G("rotate(-7 300 560)", chip("مشاركة في الدراسة", 300, 560, RED, at(u, .2, .3), 36)); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) { window.__t = t; var u = t - LN[li].start, s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) { var k = ease(u / 2.2); s += G("translate(" + f(-16 - 0 * k) + " " + f(-118 * 1) + ")", hookRoom(u, 1)); }
  else if (li === 1) s += G("translate(-16 -138)", coughRoom(u + .4) + cosIntro(u));
  else s += G("translate(-16 -112)", '<rect width="640" height="800" fill="#eee5d0"/>' + versus(t) + G("translate(330 420) scale(" + f(pop(at(u, 1.0, .7))) + ")", '<circle r="66" fill="' + RED + '" stroke="#fbf8f1" stroke-width="6"/>' + T("\u2066+4×\u2069", 0, 17, 48, "#fff", 900)));
  return s + "</g>"; };
function cosIntro(u) { var t = window.__t || 0; return G("", Z.mol("benzene", 110, 290 + 8 * Math.sin(t * 2), .55, 10 * Math.sin(t)), at(u, .1, .3)) + G("", Z.mol("formaldehyde", 520, 250 + 8 * Math.cos(t * 2), .7, -10), at(u, .4, .3)) + chip("مواد مسرطنة", 320, 740, RED, at(u, .9, .3), 34); }
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + mab(90, 180, .058, 60, { specks: 0 }); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + mab(90, 272, .1, 100, { specks: 20, sr: 2 }) + Z.soot(240, 160, 62, 3, { n: 30 }) + Z.lungs(395, 150, .2, { soot: 1 }) + Z.coal(535, 190, 52, 6) +
    callout("1", 40, 150, ease(u / .3)) + callout("2", 240, 60, ease(u / .3 - .5)) + callout("3", 320, 60, ease(u / .3 - 1)) + callout("4", 535, 110, ease(u / .3 - 1.5)); };
