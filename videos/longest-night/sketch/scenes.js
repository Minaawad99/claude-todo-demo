window.CHUNKS = [[0.0, 0.3846, 0.6731], [0.0, 0.537], [0.0, 0.4194], [0.0], [0.0, 0.619], [0.0, 0.3867, 0.7467], [0.0, 0.5], [0.0, 0.2973], [0.0], [0.0, 0.3115, 0.8197], [0.0, 0.2603, 0.5616, 0.8493], [0.0, 0.549], [0.0, 0.5], [0.0, 0.2791, 0.6977], [0.0, 0.4828], [0.0, 0.4342, 0.6711], [0.0, 0.3333, 0.5362, 0.6812], [0.0, 0.4333], [0.0, 0.2099, 0.5309, 0.8519], [0.0, 0.2667, 0.5167, 0.95], [0.0, 0.4722, 0.6667], [0.0, 0.1485, 0.2772, 0.5644, 0.703], [0.0, 0.3529, 0.6588, 0.8], [0.0, 0.5882], [0.0, 0.6304]];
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

// ── «أطول ليلة في السنة» — shots. Drawings in draw.js + draw2.js + draw3.js (LN.*), approved on review-drawings.jpg.
// Real Earth from the NASA Blue Marble + city lights, the Sun from a NASA SDO photo, space cards for every Earth–Sun shot.
// Camera: dead still, then an eased ~1.8 s fly onto the part being talked about and back. Life: the Earth turns slowly,
// the Sun's surface turns, city lights and stars shimmer, the clock's second hand runs, the Nile and the boat move.
var Z = window.LNK, W = [320, 393, 1], SUB = [-23.44, -132.6], CAIRO = [30.04, 31.24];
var RED = "#c3203a", GOLDD = "#9a7a1a", NAVY = "#1b2547", DARK = "#2a2016";
Z.loadTex();
function tt() { return window.__t || 0; }
var ANC = 0;   // the line whose start the Earth's turn counts from (set by each drawing)
function sl(b) { return b + Math.round(Math.max(0, tt() - ANC) * 6) / 4; }          // the Earth turns about 1.5° a second (steps of 0.25°)
function A(l) { ANC = startOf(l); return ""; }
function pp() { return paper() + Z.DEFS; }
function sp(x) { return Z.DEFS + '<g data-flat="1">' + x + '</g>'; }   // space cards: no paper, no auto edge shading
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .58 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '" stroke="#fbf8f1" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz, col) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', T("؟", 0, 0, sz || 150, col || ORANGE, 800)); }
function lab(px, py, lx, ly, txt, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var w = txt.length * 13 + 26, ax = lx < px ? lx + w / 2 : lx - w / 2, e = clamp(k * 1.6);
  var ex = px + (ax - px) * e, ey = py + (ly - py) * e;
  return '<path d="M' + px + ' ' + py + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="M' + px + ' ' + py + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#2a2016" stroke-width="1.6"/><circle cx="' + px + '" cy="' + py + '" r="4.5" fill="#2a2016" stroke="#fff" stroke-width="1.5"/>' +
    (k > .55 ? G("", '<rect x="' + (lx - w / 2) + '" y="' + (ly - 19) + '" width="' + w + '" height="36" rx="7" fill="' + (col || DARK) + '"/>' + T(txt, lx, ly + 7, 20, "#fbf8f1", 800), clamp((k - .55) / .3)) : ""); }
function bigX(x, y, s, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', draw("M-26 -26 L26 26", k * 2, RED, 9) + draw("M26 -26 L-26 26", k * 2 - 1, RED, 9)); }

// the drawings of the review sheet, as functions of time
function card(o) { var c = {}; for (var k in o) c[k] = o[k]; c.lon = sl(o.lon || 25); return Z.seasonCard(c); }
function axisTop(tilt, ex, ey, er) { var a = tilt * Math.PI / 180; return [(ex || 385) + (er || 200) * 1.36 * Math.sin(a), (ey || 390) - (er || 200) * 1.36 * Math.cos(a)]; }
var HE = function () { return { lon: sl(5), pitch: 14, sub: SUB, dots: [CAIRO] }; };
function hookEarth() { return Z.space(640, 786, 11) + Z.earthSpace(330, 330, 250, HE()); }
function cairoLab(k) { var p = Z.earthProj(330, 330, 250, HE())(CAIRO[0], CAIRO[1]); return lab(f(p[0]), f(p[1]), 520, 120, "القاهرة", ORANGE, k); }
var AU = function () { return { lon: sl(135), tilt: 23.44, pitch: -18, sunCam: [-.55, .1, 1], axis: 1.3 }; };
function auLab(k) { var p = Z.earthProj(400, 400, 230, AU())(-25, 134); return lab(f(p[0]), f(p[1]), 540, 680, "أستراليا", ORANGE, k); }
function clock(x, y, r) { return Z.wallClock(x, y, r, 10, 50, tt() * 6 % 60); }
function torches() {
  var s = '<rect y="560" width="640" height="226" fill="#d9c9a6"/>'; for (var i = 0; i < 12; i++) s += '<path d="M' + (i * 56) + ' 560 L' + (i * 56 - 60) + ' 786" stroke="#b9a886" stroke-width="1.4"/>';
  s += '<path d="M0 600 H640 M0 650 H640 M0 712 H640" stroke="#b9a886" stroke-width="1.4"/>';
  var b1 = Z.beam(530, 380, 90, 10, 620, { squash: .3, bright: 1 }), b2 = Z.beam(90, 380, 50, 10, 620, { squash: .22, bright: .55 }), a2 = 50 * Math.PI / 180, L = 170;
  return s + b1.cone + b2.cone + b1.spot + b2.spot + Z.flashlight(530, 380 - L, L, 90, { on: 1 }) + Z.flashlight(90 - L * Math.cos(a2), 380 - L * Math.sin(a2), L, 50, { on: 1 }) + Z.sunDisc(530, 70, 30) + Z.sunDisc(60, 90, 30);
}
function aussie() { return Z.space(640, 786, 15) + Z.realSun(-130, 393, 240) + Z.sunlight(70, 393, 640, 560) +
  Z.earthSpace(400, 400, 230, AU()); }
function peri() { return Z.periSpace(); }

// 3 · «طب ليه الليل بيطول أصلاً؟»
shot(3, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.cairoNight() + q(500, 330, at(u, .2, .3), 170, "#f2c45a"); }, { tr: "fade" });
// 4 · the Earth leans on its side… about 23.5°
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { A(4); var a = axisTop(23.44); return sp(card({ tilt: 23.44, grid: true })) + lab(f(a[0]), f(a[1]), 545, 60, "القطب الشمالي", GOLDD, at(u, .4, .6)); }, { tr: "fade" });
shot([4, 1], fly(W, [400, 250, 1.45], 1.8), function (u, d, t) { A(4); var a = axisTop(23.44); return sp(card({ tilt: 23.44, grid: true, angle: true })) + lab(f(a[0]), f(a[1]), 545, 60, "القطب الشمالي", GOLDD) + chip("23.5°", 330, 110, ORANGE, at(u, .8, .3)); });
// 5 · round the Sun all year, leaning the same way… like a spinning top
shot(5, fly([320, 400, 1.25], W, 1.8), function (u, d, t) { return sp(Z.orbitSpace({ cy: 400 })); }, { tr: "out" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return sp(Z.orbitSpace({ cy: 400 })) + chip("نفس الميل طول السنة", 320, 720, ORANGE, at(u, .2, .3)); });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.spinTop(320, 700, 420, 18, { axis: 1 }) + lab(400, 230, 520, 120, "المحور مايل", ORANGE, at(u, .3, .6)); }, { tr: "fade" });
// 6 · summer: our north leans toward the Sun
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { A(6); return sp(card({ tilt: -23.44, dots: [CAIRO], seed: 8 })) + chip("يونيو: الصيف", 470, 110, GOLDD, at(u, .2, .3)); }, { tr: "fade" });
shot([6, 1], fly(W, [330, 300, 1.5], 1.8), function (u, d, t) { A(6); return sp(card({ tilt: -23.44, dots: [CAIRO], seed: 8 })) + chip("يونيو: الصيف", 470, 110, GOLDD) + chip("ناحية الشمس", 250, 640, ORANGE, at(u, 1.2, .3)); });
// 7 · December: it leans far away
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { A(7); return sp(card({ tilt: 23.44, dots: [CAIRO], seed: 9 })) + chip("ديسمبر: الشتا", 470, 110, BLUE, at(u, .2, .3)); }, { tr: "fade" });
shot([7, 1], fly(W, [390, 290, 1.5], 1.8), function (u, d, t) { A(7); return sp(card({ tilt: 23.44, dots: [CAIRO], seed: 9 })) + chip("ديسمبر: الشتا", 470, 110, BLUE) + chip("بعيد عن الشمس", 300, 640, BLUE, at(u, 1.2, .3)); });
// 8 · «طب ده بيعمل إيه في يومك؟»
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skyDome({ hy: 560 }) + q(470, 300, at(u, .2, .3), 150); }, { tr: "fade" });
// 9 · late sunrise, a low short arc, early sunset (Cairo today, NOAA)
shot(9, fly(W, [210, 520, 1.6], 1.8), function (u, d, t) { return pp() + Z.skyDome({ hy: 560 }); });
shot([9, 1], fly([210, 520, 1.6], W, 1.8), function (u, d, t) { return pp() + Z.skyDome({ hy: 560 }) + chip("قوس واطي وقصير", 320, 120, ORANGE, at(u, 1.2, .3)); });
shot([9, 2], fly(W, [440, 520, 1.6], 1.8), function (u, d, t) { return pp() + Z.skyDome({ hy: 560 }); });
// 10 · slanted light, like a torch pointed sideways: spread over more ground, warms less
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + torches() + chip("الصيف", 530, 132, ORANGE, at(u, .1, .3)) + chip("الشتا", 160, 120, BLUE, at(u, .4, .3)); }, { tr: "fade" });
shot([10, 1], fly(W, [200, 450, 1.5], 1.8), function (u, d, t) { return pp() + torches() + chip("الصيف", 530, 132, ORANGE) + chip("الشتا", 160, 120, BLUE); });
shot([10, 2], fly([200, 450, 1.5], [320, 600, 1.3], 1.8), function (u, d, t) { return pp() + torches() + chip("الصيف", 530, 132, ORANGE) + chip("الشتا", 160, 120, BLUE) + chip("متفرّش: أضعف", 300, 700, BLUE, at(u, 1.0, .3)); });
shot([10, 3], fly([320, 600, 1.3], W, 1.8), function (u, d, t) { return pp() + torches() + chip("الصيف", 530, 132, ORANGE) + chip("الشتا", 160, 120, BLUE) + chip("متفرّش: أضعف", 300, 700, BLUE) + chip("مركّز: يسخّن", 530, 700, ORANGE, at(u, .4, .3)); });
// 11 · the day in Cairo today: about 10¼ hours
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sweep(0, 0, 640, 786, at(u, 0, 1.4), "r", Z.dayDial(320, 390, 220)); }, { tr: "fade" });
shot([11, 1], fly(W, [320, 330, 1.5], 1.8), function (u, d, t) { return pp() + Z.dayDial(320, 390, 220) + chip("10 ساعات و12 دقيقة", 320, 120, ORANGE, at(u, .9, .3)); });
// 12 · link in bio (shared kit), over the dial
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(Z.dayDial(320, 390, 220), u, { phase: "in", w: 640, h: 786 }); });
// 13 · back to the night: what happens at 10:50?
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { A(13); return pp() + LINKHOOK.frame(Z.dayDial(320, 390, 220), u, { phase: "out", w: 640, h: 786 }); });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { A(13); return sp(hookEarth()) + cairoLab(at(u, .2, .5)) + clock(150, 640, 105); }, { tr: "fade" });
shot([13, 2], fly(W, [200, 590, 1.7], 1.8), function (u, d, t) { A(13); return sp(hookEarth()) + cairoLab() + clock(150, 640, 105) + chip("10:50 م", 330, 700, NAVY, at(u, 1.0, .3)); });
// 14 · the moment our north reaches its farthest lean from the Sun
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { A(14); return sp(card({ tilt: 23.44, grid: true, dots: [CAIRO], seed: 12, ey: 350, er: 190 })) + clock(520, 660, 80); }, { tr: "fade" });
shot([14, 1], fly(W, [420, 250, 1.5], 1.8), function (u, d, t) { A(14); var a = axisTop(23.44, 385, 350, 190); return sp(card({ tilt: 23.44, grid: true, dots: [CAIRO], seed: 12, ey: 350, er: 190 })) + clock(520, 660, 80) + lab(f(a[0]), f(a[1]), 540, 70, "أبعد ميل", BLUE, at(u, 1.0, .6)); });
// 15 · the noon Sun stops sinking and climbs again: the winter solstice
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chip("ارتفاع الشمس الضهر في القاهرة", 320, 110, DARK) + sweep(0, 0, 640, 786, at(u, 0, 2), "r", Z.noonChart()); }, { tr: "fade" });
shot([15, 1], fly(W, [324, 470, 1.6], 1.8), function (u, d, t) { return pp() + chip("ارتفاع الشمس الضهر في القاهرة", 320, 110, DARK) + Z.noonChart(); });
shot([15, 2], fly([324, 470, 1.6], W, 1.8), function (u, d, t) { return pp() + chip("ارتفاع الشمس الضهر في القاهرة", 320, 110, DARK) + Z.noonChart() + chip("الانقلاب الشتوي", 324, 650, RED, at(u, .9, .3)); });
// 16 · from tomorrow the day grows: seconds first, about two minutes a day by March
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sweep(0, 0, 640, 786, at(u, 0, .6), "u", Z.gainBars()); }, { tr: "fade" });
shot([16, 1], fly(W, [150, 520, 1.9], 1.8), function (u, d, t) { return pp() + Z.gainBars(); });
shot([16, 2], fly([150, 520, 1.9], W, 1.8), function (u, d, t) { return pp() + Z.gainBars(); });
shot([16, 3], fly(W, [480, 330, 1.5], 1.8), function (u, d, t) { return pp() + Z.gainBars() + chip("حوالي دقيقتين كل يوم", 460, 250, ORANGE, at(u, 1.0, .3)); });
// 17 · at the same moment Australia has its longest day
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { A(17); return sp(aussie()); }, { tr: "fade" });
shot([17, 1], fly(W, [400, 450, 1.35], 1.8), function (u, d, t) { A(17); return sp(aussie()) + auLab(at(u, .6, .6)) + chip("أطول نهار", 470, 110, ORANGE, at(u, 1.2, .3)); });
// 18 · its south leans toward the Sun, so Christmas is in midsummer
shot(18, fly([400, 450, 1.35], W, 1.8), function (u, d, t) { A(17); return sp(aussie()) + auLab() + chip("نصها الجنوبي", 470, 110, GOLDD, at(u, .3, .3)); });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { A(17); return sp(aussie()) + auLab() + chip("ناحية الشمس", 470, 110, ORANGE, at(u, .1, .3)); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { A(17); return pp() + Z.santaBeach(0, 0, 640, 786); }, { tr: "fade" });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { A(17); return pp() + Z.santaBeach(0, 0, 640, 786) + chip("كريسماس في عز الصيف", 320, 120, RED, at(u, .1, .3)); });
// 19 · the myth: winter because the Earth moved away… no
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return sp(peri()); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return sp(peri()) + chip("الشتا؟", 320, 66, BLUE, at(u, .1, .3)); });
shot([19, 2], fly(W, [480, 400, 1.5], 1.8), function (u, d, t) { return sp(peri()) + chip("الشتا؟", 320, 66, BLUE); });
shot([19, 3], fly([480, 400, 1.5], W, 1.2), function (u, d, t) { return sp(peri()) + bigX(110, 92, 1, at(u, .1, .5)) + chip("الشتا مش عشان بعدنا", 360, 92, RED, at(u, .3, .3)); });
// 20 · the Earth is closest to the Sun in early January, in our winter
shot(20, fly(W, [180, 400, 1.6], 1.8), function (u, d, t) { return sp(peri()) + chip("الشتا مش عشان بعدنا", 360, 92, RED); });
shot([20, 1], still(180, 400, 1.6), function (u, d, t) { return sp(peri()) + chip("الشتا مش عشان بعدنا", 360, 92, RED) + chip("أول يناير", 160, 520, ORANGE, at(u, .1, .3)); });
shot([20, 2], fly([180, 400, 1.6], W, 1.8), function (u, d, t) { return sp(peri()) + chip("الشتا مش عشان بعدنا", 360, 92, RED) + Z.hs(320, 740, "(الشكل البيضاوي مكبّر عشان يبان: الفرق الحقيقي 3% بس)", 17, "#c9d6ee"); });
// 21 · bottom line: tilted, our north leans away, the day is short, today the shortest day and the longest night
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { A(21); return sp(card({ tilt: 23.44, seed: 21 })); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { A(21); return sp(card({ tilt: 23.44, seed: 21, angle: true })) + chip("مايلة \u206623.5°\u2069", 330, 110, ORANGE, at(u, .1, .3)); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { A(21); return sp(card({ tilt: 23.44, seed: 21, angle: true, dots: [CAIRO] })) + chip("مايلة \u206623.5°\u2069", 330, 110, ORANGE) + chip("نصنا الشمالي بعيد", 320, 700, BLUE, at(u, .1, .3)); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { A(21); return pp() + Z.dayDial(320, 390, 220) + chip("نهار قصير", 320, 110, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([21, 4], fly([320, 393, 1.25], W, 1.8), function (u, d, t) { A(21); return pp() + Z.cairoNight() + chip("أقصر نهار وأطول ليل", 400, 330, RED, at(u, .3, .3)); }, { tr: "out" });
// 22 · the earliest sunset was 4 December, the latest sunrise comes on 10 January
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sweep(0, 0, 640, 786, at(u, 0, 1.8), "r", Z.sunTimes()); }, { tr: "fade" });
shot([22, 1], fly(W, [210, 250, 1.7], 1.8), function (u, d, t) { return pp() + Z.sunTimes() + chip("4 ديسمبر", 200, 350, ORANGE, at(u, 1.0, .3)); });
shot([22, 2], fly([210, 250, 1.7], [440, 480, 1.7], 1.8), function (u, d, t) { return pp() + Z.sunTimes() + chip("4 ديسمبر", 200, 350, ORANGE); });
shot([22, 3], fly([440, 480, 1.7], W, 1.8), function (u, d, t) { return pp() + Z.sunTimes() + chip("4 ديسمبر", 200, 350, ORANGE) + chip("10 يناير", 465, 545, BLUE, at(u, .2, .3)); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; ANC = li ? LN[1].start : 0; var s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) s += G('translate(-16 -66)', Z.cairoNight() + chip("قرب 14 ساعة ضلمة", 450, 330, RED, ease(t / .5)));
  else s += G('translate(-16 -50)', '<g data-flat="1">' + hookEarth() + '</g>' + cairoLab() + clock(150, 600, 100) + chip("10:50 م", 470, 660, NAVY));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; ANC = LN[2].start;
  return Z.DEFS + '<rect width="180" height="200" fill="#0b1026"/>' + Z.stars(0, 0, 180, 200, 30, 4) + Z.earth(90, 112, 58, { lon: sl(5), pitch: 14, sub: SUB, dots: [CAIRO] }); };
SCENE.outro = function (svg, u, t) { window.__t = t; ANC = LN[23].start;
  return Z.DEFS + '<g data-flat="1"><clipPath id="oC"><rect width="600" height="280" rx="10"/></clipPath><g clip-path="url(#oC)">' + Z.space(600, 280, 31) + Z.realSun(-40, 140, 120) + Z.sunlight(80, 140, 600, 240) +
    Z.earthSpace(360, 140, 100, { lon: sl(25), tilt: 23.44, sunCam: [-1, 0, .22], axis: 1.3, dots: [CAIRO] }) + '</g></g>' +
    callout("1", 60, 60, ease(u / .3)) + callout("2", 420, 18, ease(u / .3 - .5)) + callout("3", 330, 70, ease(u / .3 - 1)) + callout("4", 380, 215, ease(u / .3 - 1.5));
};

// every frame waits until the Earth pictures it just rendered are decoded, so no frame shows a blank globe
window.addEventListener("load", function () { var r0 = window.renderAt; window.renderAt = function (t) { r0(t); return Z.settle(); }; });
