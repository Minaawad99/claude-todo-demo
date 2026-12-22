window.CHUNKS = [[0.0], [0.0, 0.2281, 0.614], [0.0, 0.5333], [0.0, 0.4194], [0.0, 0.5143], [0.0, 0.3382, 0.5441, 0.7647], [0.0, 0.5417], [0.0, 0.6047], [0.0, 0.2885, 0.5769], [0.0, 0.5], [0.0, 0.4186], [0.0, 0.425, 0.7625], [0.0, 0.6857], [0.0, 0.5122], [0.0, 0.2545, 0.6727], [0.0, 0.434, 0.6604], [0.0, 0.3867, 0.7067], [0.0], [0.0, 0.2949, 0.6154], [0.0, 0.3478, 0.6739], [0.0, 0.2526, 0.4105, 0.6947, 0.8947], [0.0, 0.2381, 0.4762, 0.7143], [0.0, 0.3556, 0.6333, 0.8444], [0.0], [0.0, 0.6304]];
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

// ── «أوعى تلبّس ابنك الرضيع جزمة!» — shots. Drawings in draw.js (BS.*, traced from real photos, ../refs/SOURCES.md).
// The locked «البروتين» look. Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about.
// Life: the baby kicks and steps (measured clips putShoe, babySteps), toes wiggle and grip, nerves pulse, arrows press.
var Z = BS, RED = "#c3203a", GREEN = "#4f8a3a", TEAL = "#4f8a7a", CART = "#3f7f9b", BRN = "#7a5233", GOLD = "#a8761c", DARK = "#2a2016", W = [320, 393, 1];
var DAD = { base: "casual", colors: { shirt: "#4f6f8c", shirtD: "#35506a", pants: "#7a6a52", pantsD: "#574a37" } }, KID = "baby";
function pp() { return paper() + Z.DEFS; }
function thin(svg, k) { return svg.replace(/stroke-width="([\d.]+)"/g, function (_, w) { return 'stroke-width="' + (w * k).toFixed(2) + '"'; }); }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<g data-flat="1"><rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800) + '</g>'); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 150, ORANGE, 800).replace('<text ', '<text paint-order="stroke" stroke="' + PAPER + '" stroke-width="10" '), clamp(k == null ? 1 : k)); }
function popAt(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G('translate(' + x + ' ' + y + ') scale(' + k.toFixed(3) + ') translate(' + -x + ' ' + -y + ')', inner); }
function clipBox(id, y, h, inner) { return '<clipPath id="' + id + '"><rect x="-60" y="' + f(y) + '" width="760" height="' + f(h) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function wig(t, a) { return (a || .4) * Math.sin(t * 2.6); }

// ── scenes ──
// the father putting a shoe on the baby (his pose is measured from a real father doing it)
function hookScene(t) {
  var m = MOCAP.pose("putShoe", .4 + t % 2.6, ["relaxed", "relaxed"]), kick = 5 * Math.sin(t * 3);
  var kid = PERSON.side({ x: 474, y: 556, s: 1.72, dir: -1, age: "baby", outfit: KID, legs: [{ hip: 88, knee: 42 + kick, noFoot: 1 }, { hip: 74, knee: 66 - kick }], arms: [{ sh: 12, el: 26 }, { sh: 64 + kick, el: 26 }], face: { mouth: "o", brows: "raised" } });
  var fo = kid.joints.foot0, fx = 0, fy = 0; fo.forEach(function (p) { fx += p[0] / fo.length; fy += p[1] / fo.length; });
  var D = { x: 0, y: 612, s: 1.72, lean: m.lean, arms: m.arms, legs: [{ hip: 96, knee: 100 }, { hip: 24, knee: 112 }], outfit: DAD, face: { mouth: "smile", look: [.4, .4] }, head: { tilt: 8 } };
  D.x = fx - 30 - PERSON.side(D).joints.wrist[0]; var dad = PERSON.side(D);
  return Z.room() + Z.rug(300, 726, 300, 50) + Z.sofa(400, 566, 260, 170) + Z.teddy(596, 516, .78) + Z.blocks(500, 724, .75) + thin(kid.svg, .75) + thin(dad.svg, .8) + Z.shoeSide(fx + 1, fy + 24, .3, { dir: -1, rot: 25, noShadow: 1 });
}
function crooked(t) { return Z.footTop(300, 556, 1.62, { squeeze: 1, wig: wig(t) }); }
function flat(t, k) { return Z.footSide(320, 360, .98, { arch: lerp(.7, -.35, k), cut: 1 }); }
function prints(k) { return popAt(180, 600, k, Z.print(180, 648, .6, 0) + chip("فلات", 180, 494, RED)) + popAt(460, 600, k - .25, Z.print(460, 648, .6, 1) + chip("طبيعي", 460, 494, GREEN)); }
function shoes(t) { return Z.shoeSide(350, 470, 1.02, {}) + Z.shoeSide(290, 640, 1.18, {}); }
function cart(t) { return Z.footSide(310, 440, 1, { baby: 1, age: 0, cut: 1, toe: 3 + 3 * Math.sin(t * 2.4) }); }
function pressShoe(t, sq, ar) { var k = 7 * Math.sin(t * 4);
  return Z.shoeSide(320, 560, 1.42, { stiff: 1, cut: 1, inside: Z.G("translate(205 172) scale(.74)", Z.footSide(8, 0, 1, { baby: 1, age: 0, cut: 1, squeeze: sq, noShadow: 1 })) }) +
    G("", Z.arrow([600, 350 - k], [560, 420 - k], RED, 18) + Z.arrow([410, 270 - k], [390, 350 - k], RED, 18) + Z.arrow([632 + k, 520], [592 + k, 512], RED, 16) + Z.arrow([20 - k, 420], [62 - k, 440], RED, 18) + Z.arrow([440, 660 + k], [440, 584 + k], RED, 18), ar); }
function shoeTop(t, sq) { var S = [[150, 20], [98, 110], [84, 230], [96, 360], [110, 480], [160, 540], [230, 540], [276, 480], [292, 360], [312, 230], [292, 110], [236, 24], [192, 4]].map(function (p) { return [p[0], p[1] + 150]; }), k = 5 * Math.sin(t * 4);
  return G("translate(120 0)", Z.solid(S, "#8a5330", 3) + Z.solid(S.map(function (p) { return [198 + (p[0] - 198) * .84, 420 + (p[1] - 420) * .92]; }), "#d9b98c", 2) + Z.footTop(198, 460, .98, { squeeze: sq, wig: wig(t, .5) }) + G("", Z.arrow([50 - k, 250], [94 - k, 270], RED, 16) + Z.arrow([362 + k, 250], [316 + k, 272], RED, 16), sq)); }
function nail(t) { return Z.lens(320, 380, 230, Z.toe([320, 640], [320, 365], 142, 130, { hurt: 1, whole: 1 }) + Z.blob(420, 380, 70, 90, "bshot", .45 + .35 * Math.sin(t * 5))); }
function sizeUp(t) { return Z.footSide(330, 330, .74, { baby: 1, toe: 3 * Math.sin(t * 2.4) }) + Z.ruler(110, 338, 440, 12) + Z.shoeSide(326, 716, .98, {}); }
function soles(u, t) { return [[130, .62, "النهارده", BLUE], [310, .74, "بعد 6 شهور", GOLD], [510, .88, "بعد سنة", RED]].map(function (p, i) { var k = at(u, .1 + i * .55, .5); return popAt(p[0], 560, k, Z.footTop(p[0], 560 - 196 * p[1], p[1], { sole: 1, wig: wig(t + i, .3) }) + chip(p[2], p[0], 612, p[3], 1, 21)); }).join("") + Z.line([[30, 562], [610, 562]], INK, 2.4) + (u > 1.6 ? sweep(60, 60, 540, 150, at(u, 1.6, .7), "r", Z.arrow([80, 180], [560, 96], ORANGE, 16)) : ""); }
function outgrow(t, k) { return Z.shoeSide(320, 580, 1.38, { cut: 1, inside: Z.G("translate(" + f(190 + 14 * k) + " 172) scale(" + f(lerp(.6, .79, k)) + ")", Z.footSide(8, 0, 1, { baby: 1, squeeze: .8 * k, noShadow: 1 })) }); }
function crying(t) { var o = { x: 320, s: 2.3, age: "baby", outfit: KID, breath: Math.sin(t * 3), face: { eyes: .3, brows: "worried", mouth: "cry", tears: 1 }, head: { tilt: 3 * Math.sin(t * 2.2) }, arms: [{ rel: [-30 + 3 * Math.sin(t * 6), 62] }, { rel: [30 - 3 * Math.sin(t * 6), 62] }] }; o.y = PERSON.frontHipY(o, 690); var b = PERSON.front(o);
  return Z.shadow(320, 716, 190, 18) + thin(b.svg, .62) + b.joints.ankle.map(function (p, i) { var x = p[0] + (i ? 24 : -24); return Z.shoeSide(x, p[1] + 48, .34, { dir: i ? 1 : -1, noShadow: 1 }) + Z.blob(x, p[1] + 14, 80, 60, "bshot", .5 + .3 * Math.sin(t * 5)); }).join(""); }
function walking(t, x, face, shoes) { var m = MOCAP.pose("babySteps", t % 2.6, ["open", "open"]), o = Object.assign({}, m, { x: x, s: 2.3, age: "baby", outfit: KID, face: face || { mouth: "smile", brows: "raised" } }); o.y = PERSON.frontHipY(o, 716); var b = PERSON.front(o);
  return Z.shadow(x, 716, 170, 18) + thin(b.svg, .62) + (shoes ? b.joints.ankle.map(function (p, i) { return Z.shoeSide(p[0] + (i ? 20 : -20), p[1] + 46, .32, { dir: i ? 1 : -1, noShadow: 1 }); }).join("") : ""); }
function grip(t, mus) { var c = 5 + 6 * Math.sin(t * 3); return Z.rect(-60, 442, 760, 70, "url(#bswood)", 0, 2) + Z.footSide(320, 442, 1.05, { baby: 1, age: .1, cut: 1, muscle: mus, toe: c }); }
function pathDots(p, t, on) { var o = Z.line(p, INK, 9) + Z.line(p, on ? "#f2c84a" : "#b5b0a4", 6); if (on) for (var i = 0; i < 6; i++) { var u = (t * .4 + i / 6) % 1 * (p.length - 1), k = Math.min(p.length - 2, Math.floor(u)), r = u - k; o += '<circle cx="' + f(lerp(p[k][0], p[k + 1][0], r)) + '" cy="' + f(lerp(p[k][1], p[k + 1][1], r)) + '" r="9" fill="#fff3b8" stroke="#c98a12" stroke-width="2"/>'; } return o; }
function nerves(t, k) { return Z.footTop(190, 500, 1.12, { sole: 1, nerves: 1 }) + (k > 0 ? G("", pathDots([[230, 640], [380, 690], [520, 560], [548, 400], [506, 300]], t, 1), k) + popAt(460, 200, k, Z.brain(460, 200, 1.35 + .02 * Math.sin(t * 4))) : ""); }
function muted(t) { return Z.shoeSide(270, 610, 1.18, { stiff: 1, cut: 1, inside: Z.G("translate(200 172) scale(.68)", Z.footSide(0, 0, 1, { baby: 1, noShadow: 1 })) }) + pathDots([[470, 600], [560, 520], [560, 400], [500, 300]], t, 0) + dim(1, Z.brain(450, 200, 1.3)); }
function shirt(t) { var g = Z.rect(-60, -60, 760, 906, "#dfe8ee"), i; for (i = -2; i < 24; i++) g += Z.rect(i * 30, -60, 9, 906, "#a9c3d6"); g += Z.rect(-60, -60, 760, 906, "url(#bsfab)");
  g += '<path d="M0 -60 H640 V120 Q520 60 420 180 L330 60 L240 180 Q140 60 0 120 Z" fill="#cfdde6" stroke="#2a2016" stroke-width="2.4"/><path d="M330 60 L240 180 L150 40 Z M330 60 L420 180 L500 40 Z" fill="#eef4f7" stroke="#2a2016" stroke-width="2.4"/>' + Z.rect(292, 100, 76, 760, "#e8f0f4", 0, 2.2) + Z.line([[300, 110], [300, 850]], "#7c98ab", 1.6, ' stroke-dasharray="7 5"') + Z.line([[360, 110], [360, 850]], "#7c98ab", 1.6, ' stroke-dasharray="7 5"');
  [170, 330, 700].forEach(function (y) { g += Z.rect(327, y - 20, 6, 40, "#6d8494", 3) + '<circle cx="332" cy="' + (y + 3) + '" r="17" fill="#2a2016" opacity=".25"/><circle cx="330" cy="' + y + '" r="16" fill="#fbf6ea" stroke="#2a2016" stroke-width="2"/><circle cx="330" cy="' + y + '" r="11" fill="none" stroke="#b9ae98" stroke-width="2"/>' + [[-4, -4], [4, -4], [-4, 4], [4, 4]].map(function (p) { return '<circle cx="' + (330 + p[0]) + '" cy="' + (y + p[1]) + '" r="1.9" fill="#2a2016"/>'; }).join(""); }); return g; }
function gloves(t) { var w = 7 * Math.sin(t * 5), v = 5 * Math.sin(t * 3.3); return shirt(t) + Z.rect(327, 490, 6, 44, "#6d8494", 3) + '<g transform="translate(' + f(322 + w) + ' ' + f(512 + v) + ') rotate(' + f(20 + w * 2) + ')"><ellipse rx="10" ry="17" fill="#fbf6ea" stroke="#2a2016" stroke-width="2"/></g>' + Z.glove(306 + w, 512 + v, .95, 1) + Z.glove(362 - w * .6, 520 + v * .6, .95, -1); }
function chart(a, b, n) { var h1 = 2.8 * 48 * a, h2 = 8.6 * 48 * b;
  return '<g data-flat="1">' + chip("نسبة الفلات فوت", 320, 70, DARK) + Z.line([[70, 600], [570, 600]], INK, 3) + (h1 > 1 ? Z.rect(130, 600 - h1, 130, h1, TEAL, 0, 2.4) + N((2.8 * a).toFixed(1) + "%", 195, 585 - h1, 42, "#2f6355") : "") + (h2 > 1 ? Z.rect(380, 600 - h2, 130, h2, RED, 0, 2.4) + N((8.6 * b).toFixed(1) + "%", 445, 585 - h2, 42, RED) : "") + '</g>' +
    G("", Z.footTop(195, 676, .24, {}) + chip("حافيين", 195, 762, TEAL, 1, 21), a) + G("", Z.shoeSide(445, 706, .4, {}) + chip("بجزم", 445, 762, RED, 1, 21), b); }
function snow(t) { var s = ""; for (var i = 0; i < 22; i++) { var y = (hash(i) * 860 + t * (50 + 40 * hash(i + 50))) % 860 - 40, x = hash(i + 9) * 640 + 12 * Math.sin(t * 1.5 + i), r = 5 + 6 * hash(i + 30), a = ""; for (var j = 0; j < 3; j++) { var g = j * Math.PI / 3 + t * .4 + i; a += 'M' + f(x - r * Math.cos(g)) + ' ' + f(y - r * Math.sin(g)) + ' L' + f(x + r * Math.cos(g)) + ' ' + f(y + r * Math.sin(g)) + ' '; } s += '<path d="' + a + '" stroke="#5f93b8" stroke-width="2.2" stroke-linecap="round" fill="none"/>'; } return s; }
function coldFoot(t) { return Z.footSide(310 + 2 * Math.sin(t * 30), 500, .95, { baby: 1, toe: 6 + 3 * Math.sin(t * 6) }) + snow(t); }
function sock(t) { return G('translate(320 480) rotate(' + f(1.2 * Math.sin(t * 1.8)) + ') translate(-320 -480)', Z.sock(320, 480, 1.36)); }
// a street: a rendered wall, the kerb and paving slabs in perspective with cracks and grit
function street() { var s = Z.rect(-60, -60, 760, 560, "#d8cbb2") + Z.rect(-60, -60, 760, 560, "url(#bsfab)"), i, j; s += Z.rect(-60, 430, 760, 70, "#a89a84", 0, 2.4) + Z.rect(-60, 430, 760, 12, "#c4b79f", 0, 1.4);
  s += Z.rect(60, 60, 190, 230, "#7a5233", 4, 2.6) + Z.rect(76, 76, 158, 198, "#9fc0d0", 0, 2) + Z.line([[155, 76], [155, 274]], "#7a5233", 8) + Z.line([[76, 170], [234, 170]], "#7a5233", 8) + '<path d="M84 160 L140 84 M168 262 L222 186" stroke="#fff" stroke-width="7" opacity=".45"/>' + Z.rect(46, 288, 218, 20, "#c9b997", 2, 2.2);
  s += Z.rect(-60, 500, 760, 360, "#bdb3a2", 0, 2.4); [500, 560, 640, 740].forEach(function (y, r) { s += Z.line([[-60, y], [700, y]], "#6e6555", 2.4) + Z.line([[-60, y + 3], [700, y + 3]], "#e0d8c8", 1.6); }); for (i = -5; i <= 5; i++) s += Z.line([[320 + i * 90, 500], [320 + i * 190, 860]], "#6e6555", 2.4);
  for (i = 0; i < 90; i++) { var y = 508 + hash(i) * 280; s += '<ellipse cx="' + f(hash(i + 100) * 640) + '" cy="' + f(y) + '" rx="' + f(1 + 2 * hash(i + 7)) + '" ry="1" fill="#5d5546" opacity=".45"/>'; }
  return s + '<path d="M90 590 L130 604 L122 622 L170 634 M500 660 L540 672 L560 700" stroke="#5d5546" stroke-width="1.8" fill="none"/>'; }
function bendy(t, k) { return Z.shoeSide(265, 450, 1.2, { bend: k, noShadow: 1 }) + PERSON.handTap([422, 314 + 30 * (1 - k)], -2.9, 1, { sleeve: "#4f6f8c" }); }
function gap(t, k) { return Z.shoeSide(310, 560, 1.42, { cut: 1, inside: Z.G("translate(190 174) scale(.62)", Z.footSide(0, 0, 1, { baby: 1, noShadow: 1, toe: 3 * Math.sin(t * 2.6) })) }) + (k > 0 ? G("", Z.line([[510, 340], [510, 490]], ORANGE, 3) + Z.line([[580, 340], [580, 510]], ORANGE, 3) + Z.line([[514, 356], [576, 356]], ORANGE, 4), k) : ""); }
function three(n, u, t) { var L = [[170, 200, 130, Z.footSide(165, 270, .4, { baby: 1, toe: 6 * Math.sin(t * 3) }), "البيت: حافي", GREEN], [470, 200, 130, Z.sock(470, 262, .56), "البرد: شراب", BLUE], [320, 540, 140, Z.shoeSide(320, 600, .58, {}), "الشارع بس: جزمة", ORANGE]], s = "";
  for (var i = 0; i < n; i++) { var p = L[i], k = i === n - 1 ? at(u, 0, .45) : 1; s += popAt(p[0], p[1], k, Z.lens(p[0], p[1], p[2], p[3]) + chip(p[4], p[0], p[1] + p[2] + 34, p[5], 1, 22)); } return s; }
function babyFlat(t) { return Z.footSide(300, 500, 1.05, { baby: 1, age: 0, cut: 1, toe: 3 * Math.sin(t * 2.4) }); }
function arching(k) { return Z.footSide(300, 440, 1.05, { baby: lerp(1, .1, k), age: .6 * k, cut: 1, arch: 1.05 * k }) + Z.print(320, 690, .5, k); }

// 4 · how can one tiny shoe do all that?
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shoes(t) + q(530, 200, at(u, .5, .4), 170); }, { tr: "fade" });
// 5 · at birth much of the foot is soft cartilage, like the ear
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.footSide(310, 440, 1, { baby: 1, toe: 4 * Math.sin(t * 3) }); }, { tr: "fade" });
shot([5, 1], fly(W, [320, 370, 1.14], 1.8), function (u, d, t) { var k = at(u, 0, .8); return pp() + Z.footSide(310, 440, 1, { baby: 1, toe: 3 + 3 * Math.sin(t * 2.4) }) + sweep(-40, -40, 720, 520, k, "r", cart(t)); });
shot([5, 2], still(320, 370, 1.14), function (u, d, t) { return pp() + cart(t) + label(300, 316, 400, 130, "غضروف طري", CART, at(u, .05, .5), 26); });
shot([5, 3], fly([320, 370, 1.14], W, 1.2), function (u, d, t) { return pp() + cart(t) + label(300, 316, 400, 130, "غضروف طري", CART, 1, 26) + popAt(440, 616, at(u, .3, .5), Z.lens(440, 616, 128, Z.ear(440, 618, .95 + .01 * Math.sin(t * 5)))) + chip("نفس الطراوة", 180, 640, CART, at(u, .5, .4)); });
// 6 · it turns to bone bit by bit, until about eighteen
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, d - .1) * .6; return pp() + Z.footSide(320, 470, lerp(.8, .95, k), { baby: 1 - k, age: k, cut: 1 }) + N(String(Math.round(18 * k)), 320, 640, 90, ORANGE) + T("سنة", 320, 690, 30, INK, 800); }, { tr: "fade" });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = .6 + .4 * at(u, 0, .9); return pp() + Z.footSide(320, 470, lerp(.8, .95, k), { baby: 1 - k, age: k, cut: 1 }) + N(String(Math.round(18 * k)), 320, 640, 90, ORANGE) + T("سنة", 320, 690, 30, INK, 800) + chip("عضم كامل", 320, 745, GOLD, at(u, .9, .3), 22); });
// 7 · a tight or stiff shoe keeps pressing
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pressShoe(t, .3 * at(u, .3, .8), 0); }, { tr: "fade" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pressShoe(t, .3 + .7 * at(u, .1, .8), at(u, 0, .3)) + chip("ضغط من كل ناحية", 440, 150, RED, at(u, .4, .3)); });
// 8 · toes squeezed, cannot spread, the nail pushed into the skin
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shoeTop(t, at(u, .2, .8)); }, { tr: "fade" });
shot([8, 1], fly(W, [320, 290, 1.6], 1.4), function (u, d, t) { return pp() + shoeTop(t, 1); });
shot([8, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nail(t) + label(405, 350, 425, 90, "داخل في اللحم", RED, at(u, .2, .5), 26); }, { tr: "in" });
// 9 · link in bio, 10 · back, and «his size?»
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { var o = t >= LN[10].start; return pp() + LINKHOOK.frame(nail(t), o ? t - LN[10].start : u * 1.4, { phase: o ? "out" : "in", sleeve: "#4f6f8c" }); });   // one shot for both lines: no doubled phone in a crossfade
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sizeUp(t) + draw("M150 392 V412 H508 V392", at(u, .2, .6), ORANGE, 4) + chip("مقاسه بالظبط؟", 326, 418, ORANGE, at(u, .6, .3), 22); }, { tr: "fade" });
// 11 · two sizes a year: today's right shoe squeezes in a few months
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + soles(u, t); }, { tr: "fade" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + outgrow(t, 0) + chip("النهارده", 320, 700, GREEN, at(u, .2, .3)); }, { tr: "fade" });
shot([11, 2], fly(W, [390, 460, 1.25], 1.6), function (u, d, t) { var k = at(u, 0, 1.2); return pp() + outgrow(t, k) + chip(k < .5 ? "النهارده" : "بعد كام شهر", 320, 700, k < .5 ? GREEN : RED, 1) + Z.blob(560, 520, 100, 80, "bshot", .8 * k * (.7 + .3 * Math.sin(t * 6))); });
// 12 · he cannot say it hurts
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + crying(t) + q(110, 190, at(u, .5, .4), 110); }, { tr: "fade" });
// 13 · learning to walk, doesn't he need a shoe?
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + walking(t, 290); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + walking(t, 290) + popAt(536, 680, at(u, 0, .4), Z.shoeSide(536, 716, .42, { stiff: 1 })) + q(546, 570, at(u, .3, .4), 100); });
// 14 · no! barefoot his toes grip and his muscles grow
shot(14, fly(W, [290, 620, 1.9], 1.5), function (u, d, t) { return pp() + walking(t, 290) + G("", Z.shoeSide(536, 716, .42, { stiff: 1 }), 1 - at(u, .2, .5)) + cross(536, 660, 1.6, at(u, 0, .4) * (1 - at(u, .9, .4))); });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + grip(t, 0) + label(560, 430, 440, 590, "صوابع ماسكة", GREEN, at(u, .2, .5), 26); }, { tr: "fade" });
shot([14, 2], fly(W, [325, 410, 1.12], 1.5), function (u, d, t) { return pp() + grip(t, at(u, 0, .4)) + label(330, 412, 280, 570, "عضلات بتشتغل", "#a4392f", at(u, .3, .5), 26); });
// 15 · the skin feels the floor, tells the brain, he learns to balance
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nerves(t, 0) + label(200, 560, 400, 620, "نهايات أعصاب", GOLD, at(u, .4, .5), 26); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nerves(t, at(u, 0, .5)) + chip("المخ", 460, 60, "#a4544c", at(u, .3, .3)); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + walking(t, 320) + check(540, 200, 1.7, at(u, .3, .5), GREEN); }, { tr: "fade" });
// 16 · a stiff shoe mutes it all, like buttoning a shirt with thick gloves
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + muted(t) + cross(560, 460, 1.3, at(u, .5, .5)) + q(450, 90, at(u, .9, .4), 80); }, { tr: "fade" });
shot([16, 1], still(320, 500, 1.35), function (u, d, t) { return pp() + gloves(t); }, { tr: "fade" });
shot([16, 2], fly([320, 500, 1.35], [320, 430, 1.05], 1.5), function (u, d, t) { return pp() + gloves(t); });
// 17 · and the flat feet?
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(t, at(u, 0, .6)) + q(320, 620, at(u, .1, .3), 190); }, { tr: "fade" });
// 18 · 2300 children: about three times more with shoes (an association; Rao & Joseph 1992)
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.1); return pp() + bigNum(count(2300, k), "طفل", 320, 330, at(u, 0, .3), ORANGE, 130) + [0, 1, 2, 3, 4].map(function (i) { return Z.footTop(110 + i * 105, 600, .3, { wig: wig(t + i, .5) }); }).join(""); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chart(at(u, .1, .5), at(u, .5, 1)); }, { tr: "fade" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chart(1, 1) + chip("حوالي 3 مرات", 190, 250, ORANGE, at(u, .2, .4), 30) + draw("M270 290 Q330 330 372 300", at(u, .5, .5), ORANGE, 5); });
// 19 · if it is cold: loose cotton socks with a non-slip sole
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + coldFoot(t); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sock(t) + label(220, 200, 430, 130, "قطن وواسع", TEAL, at(u, .2, .5), 26); }, { tr: "fade" });
shot([19, 2], fly(W, [325, 420, 1.14], 1.4), function (u, d, t) { return pp() + sock(t) + label(330, 474, 370, 600, "نقط بتمنع الزحلقة", ORANGE, at(u, .3, .5), 24); });
// 20 · outside: a shoe, soft sole, a finger's width
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return Z.DEFS + street() + walking(t, 320, { mouth: "o", brows: "raised" }); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return Z.DEFS + street() + walking(t, 320, { mouth: "smile", brows: "raised" }, 1); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bendy(t, .85 * at(u, .3, .8)) + chip("نعل طري", 320, 570, GREEN, at(u, 1, .3), 28); }, { tr: "fade" });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gap(t, at(u, .5, .5)); }, { tr: "fade" });
shot([20, 4], fly(W, [500, 440, 1.6], 1.2), function (u, d, t) { return pp() + gap(t, 1) + chip("عرض صباع", 530, 305, ORANGE, at(u, .1, .3), 20); });
// 21 · bottom line
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + walking(t, 320); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + three(1, u, t); }, { tr: "fade" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + three(2, u, t); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + three(3, u, t); });
// 22 · nearly all babies are flat-footed; the arch shows at about six
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + [[170, .7], [320, .86], [480, .7]].map(function (p, i) { return Z.footTop(p[0], 430, p[1], { sole: 1, wig: wig(t * 1.3 + i * 1.4, .7) }); }).join(""); }, { tr: "fade" });
shot([22, 1], fly(W, [315, 440, 1.1], 1.6), function (u, d, t) { return pp() + babyFlat(t) + label(300, 482, 420, 620, "مخدة دهن", GOLD, at(u, .4, .5), 26); }, { tr: "fade" });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + arching(at(u, .1, d)); }, { tr: "fade" });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + arching(1) + label(290, 405, 440, 560, "القوس", GREEN, at(u, 0, .4), 28) + chip("6 سنين", 120, 640, ORANGE, at(u, .3, .3), 28); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)"><rect width="608" height="660" fill="' + PAPER + '"/>', u = t - LN[Math.max(0, Math.min(2, li))].start;
  function hk(k) { var z = lerp(.95, 1.9, k); return G('translate(304 330) scale(' + z.toFixed(4) + ') translate(' + f(-lerp(320, 330, k)) + ' ' + f(-lerp(436, 560, k)) + ')', hookScene(t)); }
  if (li <= 0) s += hk(0);
  else if (li === 1) { var x = at(u, .95, .4); s += (x < 1 ? hk(at(u, 0, 1.1)) : "") + (x > 0 ? G("", '<rect width="608" height="660" fill="' + PAPER + '"/>' + G('translate(4 -10) scale(.9)', crooked(t) + label(330, 214, 400, 60, "صوابع معووجة", BRN, at(u, 1.2, .4), 28) + label(254, 196, 190, 110, "ضفر غارز", RED, at(u, 2.1, .4), 28)), x) : ""); }
  else s += G('translate(12 -20) scale(.9)', flat(t, at(u, .1, .7)) + label(330, 362, 480, 440, "القوس نازل", RED, at(u, .5, .4), 26) + prints(at(u, .3, .6)));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + Z.shoeSide(100, 140, .38, {}); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + clipBox("ou", 0, 280, Z.footSide(110, 230, .42, { baby: 1, toe: 5 * Math.sin(t * 3) })) + Z.sock(315, 225, .46) + Z.shoeSide(500, 232, .46, {}) +
    callout("1", 40, 60, ease(u / .3)) + callout("2", 240, 60, ease(u / .3 - .5)) + callout("3", 440, 60, ease(u / .3 - 1));
};
