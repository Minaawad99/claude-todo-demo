window.CHUNKS = [[0.0, 0.6364], [0.0, 0.7283], [0.0, 0.4932], [0.0, 0.4233], [0.0, 0.5484], [0.0, 0.4747], [0.0, 0.2922, 0.6383], [0.0, 0.6395], [0.0, 0.6842], [0.0, 0.5368], [0.0, 0.5897], [0.0, 0.2853, 0.651], [0.0, 0.341, 0.7364], [0.0, 0.6608], [0.0, 0.5714], [0.0, 0.4173, 0.6469], [0.0, 0.4909], [0.0, 0.692], [0.0, 0.3913, 0.5604], [0.0, 0.4233, 0.6299], [0.0, 0.5859], [0.0, 0.2023, 0.3725, 0.4279, 0.6728], [0.0, 0.1705, 0.3889, 0.6054, 0.8467], [0.0, 0.3861, 0.676], [0.0, 0.3661, 0.7696], [0.0, 0.575], [0.0, 0.6304]];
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

// ── «البرفان اللي إنت مش شامه»: shots. Drawings: hook.js, head.js, things.js, body.js, places.js, plants.js (PF.*, from real
// photos, ../refs/SOURCES.md), approved on ../review-drawings.jpg. Camera: dead still, then an eased fly onto the part being
// talked about. People: person kit + measured movements (sprayNeck, coverNose, waveSmoke, walk).
var W = [320, 393, 1], HP = PF.hookParts, Q = { RED: "#c3203a", TEAL: "#3f7d6e", BLUE: "#3f6f97", OR: "#bd552f", INK: "#2a2016", GOLD: "#a9780f", GR: "#3f7d3a", VI: "#7b3fa8" };
(function () {   // gradients and filters once, first in the page
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = KH.DEFS + PF.DEFS; document.body.insertBefore(s, document.body.firstChild);
})();
// the drawings carry their own shading (approved without the automatic edge filter) and have thousands of parts: skip them
autoShade = function () { };

function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
// camera: from a, then flies [line, chunk, delay, length, [x, y, zoom]]
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" text-anchor="middle" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", bx(0, 0, sz, txt, col, txt.length * sz * .62 + 32)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .64 + 28, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), ex = lerp(px, ax, a), ey = lerp(py, ly, a), d = "M" + f(px) + " " + f(py) + " L" + f(ex) + " " + f(ey);
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="5" fill="#2a2016" stroke="#fff" stroke-width="1.6"/>' + op(b, bx(lx, ly, sz, txt, col, w)); }
function xmark(x, y, s, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G("translate(" + f(x) + " " + f(y) + ") scale(" + (s * k).toFixed(3) + ")", '<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#c3203a" stroke-width="10" stroke-linecap="round"/>'); }
function pgl(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G("translate(" + f(x) + " " + f(y) + ") scale(" + k.toFixed(3) + ") translate(" + f(-x) + " " + f(-y) + ")", inner); }
function badge(x, y, n, k) { return pgl(x, y, k, PF.badge(x, y, n)); }
function bg(a, b) { var g = PF.rad(300, 300, 640, [[0, a], [1, b]]); return g.def + PF.rect(-300, -300, 1240, 1390, g.url); }
function fl(x) { return Math.floor(x); }

// ── the head cut and the scent on its way in ──
var SPB = bg("#d8e6e1", "#5f8780");
var IN = [[572, 760], [500, 700], [418, 600], [420, 500], [464, 436], [520, 392], [600, 368], [660, 380]], WF = [[560, 800], [500, 700], [420, 590], [430, 490], [462, 440]];
function headScene(o) { return PF.g(PF.headCut(o) + (o.scent === 0 ? "" : PF.waft(WF, 60, {}) + PF.stream(IN, o.n || 8, { w: 16, s: .62, sp: o.sp || .14 })), "translate(-338 -76) scale(.889)"); }
var NOSE = [[338, 352], [272, 300], [246, 214], [286, 128], [348, 98], [386, 92], [401, 72]];
function neckNose(k) { return op(k, PF.waft(NOSE, 80, { op: .5, n: 8, into: true }) + PF.stream(NOSE, 7, { w: 22, s: .8, sp: .16, into: true })); }

// ── 4 · up from the neck to the nose ──
sc(4, still(345, 300, 1.4), function (u, t) { return PF.close(PF.drops(985, 360, 60, 60, 40, 5, 5)) + neckNose(u / .5); });
// ── 5 · what is in the bottle ──
var LENS = [[410, 380], [470, 350], [540, 370], [394, 450], [462, 424], [540, 432], [586, 416], [420, 520], [490, 526], [560, 510], [600, 476], [450, 566], [520, 566]];
sc(5, flies(W, [[5, 1, -.2, 1.5, [440, 510, 1.42]]]), function (u, t) { var k = ease((u - .15) / .5), kk = Math.max(.01, k), z = PF.lens(486, 450, 134, LENS.map(function (p, i) { return PF.mol("alc", p[0] + 5 * Math.sin(t * 1.4 + i), p[1] + 5 * Math.cos(t * 1.1 + i * 2), 1.05, i * 47 + t * 20); }).join("") + op(KK(5, 1, -.1, .35), PF.mol("oil", 500, 476, 1.3 * (1 + .06 * Math.sin(t * 4)), 20 + 8 * Math.sin(t))), { bg: "#ffe3a0" });
  return PF.bottle(214, 752, 1.62, { cut: true, press: .5 + .5 * Math.sin(t * 2.4) }) + op(k, PF.zoomTo(300, 640, 34, 486, 450, 138)) + G("translate(300 640) scale(" + kk.toFixed(3) + ") translate(-300 -640) translate(" + f(-186 * (1 - k)) + " " + f(190 * (1 - k)) + ")", z) + chip(486, 636, "كحول", Q.BLUE, (u - .7) / .3) + chip(486, 690, "زيوت الريحة", Q.GOLD, T_(5, 1) / .3); });
// ── 6–7 · on the skin: alcohol gone, oils one by one; warmer, faster ──
var BD = [[210, 44], [330, 62], [452, 40]];
function skinScene(t, a, o, h) { var i, s = PF.skin({ y: 440, beads: BD }), ph = t * .1 + .3 * Math.max(0, t - CS(7)) * h;
  if (h > 0) s = bg("#f6e3c4", "#eec9a0").replace("<rect", '<rect opacity="' + (.75 * h).toFixed(2) + '"') + s + PF.blur(PF.ell(320, 640, 330, 120, "#ff6a2a"), 34, +(.42 * h * (1 + .12 * Math.sin(t * 5))).toFixed(2)) + [90, 210, 330, 450, 560].map(function (x, j) { var u = (t * .7 + j * .23) % 1; return PF.path("M" + x + " " + f(560 - 90 * u) + "q-10 -14 0 -28t0 -28", null, "#e0461c", 5, .8 * h * Math.min(1, u * 5, (1 - u) * 4)); }).join("");
  if (a > 0) s += op(a, PF.each(15, function (i) { var x0 = 60 + 520 * PF.rnd(i + 3), u = (PF.rnd(i + 8) + t * (.5 + .3 * PF.rnd(i))) % 1, y = 428 - u * 420; return PF.path("M" + f(x0) + " " + f(y + 18) + "v" + f(16 + 22 * u), null, "#5f8fb5", 3, .5) + PF.mol("alc", x0 + 12 * Math.sin(u * 6 + i), y, .8, PF.rnd(i) * 360 + t * 90, Math.min(1, u * 8, (1 - u) * 4)); }));
  if (o > 0) s += op(o, PF.each(6, function (i) { var x0 = BD[i % 3][0] + 26 * (PF.rnd(i + 5) - .5), u = (i / 6 + ph) % 1, y = 406 - u * 350; return PF.mol("oil", x0 + 18 * Math.sin(u * 5 + i * 1.4 + t * .5), y, .92, PF.rnd(i) * 360 + t * 24, Math.min(1, u * 9, (1 - u) * 5)); }));
  return s; }
sc(6, flies(W, [[6, 1, -.1, 1.4, [330, 428, 1.6]], [6, 2, .1, 1.4, W]]), function (u, t) { return skinScene(t, 1 - KK(6, 1, .1, .9), KK(6, 2, -.2, .5), 0) + chip(320, 66, "الكحول: طار", Q.BLUE, (u - .2) / .3); });
sc([6, 2], flies([330, 428, 1.6], [[6, 2, -.1, 1.4, W]]), function (u, t) { return skinScene(t, 0, KK(6, 2, -.2, .5), KK(7, 0, 0, .6)); });
hud([6, 2], [7, 1], function (u, t) { return chip(320, 60, KK(7, 0, 0, .1) > .5 ? "أدفى = أسرع" : "الزيت: على مهله", KK(7, 0, 0, .1) > .5 ? Q.OR : Q.GOLD, KK(7, 0, 0, .1) > .5 ? T_(7) / .3 : u / .3); });
sc([7, 1], still(312, 420, 1.14), function (u, t) { return bg("#5b3f2c", "#140b06") + PF.table(610) + PF.coffee(300, 690, 1.18, { h: 400 }) + PF.each(9, function (i) { var q = (i / 9 + t * .22) % 1; return PF.mol("oil", 300 + 90 * Math.sin(q * 5 + i * 2), 440 - q * 400, .7, i * 60 + t * 30, Math.min(1, q * 8, (1 - q) * 5)); }); });
// ── 8–9 · why did you stop? the neck is right under the nose, every breath brings it in ──
sc(8, flies([392, 214, 1.7], [[9, 0, -.15, 1.5, [330, 330, 1.12]]]), function (u, t) { return PF.close(PF.drops(985, 360, 60, 60, 40, 5, 5)) + neckNose(KK(9, 0, .2, .6)) + op(1 - KK(9, 0, -.05, .35), pgl(536, 180, (u - .35) / .35, N("؟", 540, 214, 118, "#ffd84a").replace('style="', 'paint-order="stroke" stroke="#2a2016" stroke-width="9" stroke-linejoin="round" style="'))); });
hud([9, 0], [9, 1], function () { return '<g data-flat="1">' + lab(420, 66, 520, 170, "مناخيرك", Q.OR, KK(9, 0, .9, .45), 24) + lab(352, 392, 150, 470, "رقبتك", Q.BLUE, KK(9, 0, .5, .45), 24) + "</g>"; });
sc([9, 1], still(262, 300, 1.55), function (u, t) { return headScene({ breath: .35 + .65 * Math.max(0, Math.sin((t - CS(9, 1)) * 3.2)), sp: .3 }); });
hud([9, 1], 10, function (u) { return '<g data-flat="1">' + lab(258, 316, 170, 130, "مستقبلات الشم", Q.GOLD, (u - .35) / .45, 24) + "</g>"; });
// ── 10 · the brain turns the volume down ──
sc(10, still(320, 393, 1), function (u, t) { var k = KK(10, 1, 0, 1); return PF.g(PF.headCut({ on: lerp(1, .12, k), breath: .8 }) + PF.waft(WF, 60, {}) + PF.stream(IN, 8, { w: 16, s: .62, sp: .2 }), "translate(-330 -80) scale(.9)") + G("translate(0 " + f(330 * (1 - ease((u - .3) / .6))) + ")", PF.knob(420, 610, .62, lerp(.86, .14, k) + .008 * Math.sin(t * 9)) + chip(420, 756, "صوت الريحة", Q.OR)); });
// ── 11 · like the fridge ──
sc(11, flies(W, [[11, 2, .1, 1.5, [430, 262, 1.52]]]), function (u, t) { return PF.kitchen({ k: 1 - KK(11, 2, .25, 1.1) }); });
// ── 12 · another spray, and the neighbour in the microbus pays ──
sc(12, still(270, 340, 1.22), function (u, t) { return PF.hook({ press: sm(.1, .25, u), mist: sm(.14, .4, u) }); });
function busAt(t) { return PF.bus({ k: KK(12, 1, .2, .7), ct: Math.min(3.2, .1 + Math.max(0, t - CS(12, 1) - .35) * 1.1) }).svg; }
sc([12, 1], flies(W, [[12, 2, -.35, 1.5, [430, 520, 1.6]]]), function (u, t) { return busAt(t); });
// ── 13–14 · the link in the bio, then back ──
sc(13, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(busAt(t), u, { phase: "in" }); });
sc(14, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(busAt(t), u, { phase: "out" }); });
sc([14, 1], still(320, 393, 1), function (u, t) { return SPB + PF.spots({ k: Math.min(4, Math.max(0, fl((u - .25) / .22) + 1)) }); });
// ── 15 · one: behind the neck ──
sc(15, still(320, 393, 1), function (u, t) { return HP.room(t) + PF.g(PF.nape({ wet: sm(.3, 1, u) }), "translate(-352 -92) scale(.87)") + PF.sprayer(120, 306, .62, 30, { press: sm(.15, .3, u) }) + HP.mist(t, sm(.2, .45, u), 126, 309, 250, 366); });
sc([15, 1], flies([334, 222, 1.8], [[15, 2, -.1, 1.5, W]]), function (u, t) { return PF.walkBy({ t: t - CS(15, 1) + .6 }); });
hud(15, [15, 1], function (u) { return badge(588, 60, 1, u / .35); });
// ── 16–17 · two: the shoulder of the shirt; cloth keeps it, silk stains ──
sc(16, still(286, 430, 1.18), function (u, t) { return PF.close("", { tr: "translate(-296 -8) scale(.8)" }) + PF.sprayer(150, 386, .74, 26, { press: sm(.15, .3, u) }) + HP.mist(t, sm(.2, .45, u), 156, 390, 344, 494); });
hud(16, [16, 1], function (u) { return badge(110, 62, 2, u / .35); });
var CLOTH = { p: 62, a: ["#7fa3c6", "#bcd3e8", "#46678a"], b: ["#dbe7f2", "#ffffff", "#8fa8c0"], s: ["#4f7aa6", "#7fa3c6", "#2c4d70"], check: 3, fuzz: 90, gap: "#24384c", fz: "#eef4f9" }, CB = [[96, 110, 17], [214, 76, 13], [330, 190, 21], [460, 120, 15], [556, 250, 18], [180, 280, 15], [400, 320, 13]];
sc([16, 1], still(320, 393, 1), function (u, t) { var go = sm(.9, 2.6, u);
  return '<clipPath id="skc"><rect x="-300" y="400" width="1240" height="700"/></clipPath><g clip-path="url(#skc)">' + PF.g(PF.skin({ y: 596, beads: [[210, 26 * (1 - .75 * go)], [420, 30 * (1 - .75 * go)]] }), "translate(0 40)") + PF.each(7, function (i) { var q = (i / 7 + t * .55) % 1, y = 610 - q * 250; return PF.mol("oil", (i % 2 ? 210 : 420) + 40 * (PF.rnd(i) - .5) + 16 * Math.sin(q * 6 + i), y, .8, i * 50 + t * 60, Math.min(1, q * 8, (1 - q) * 4) * (1 - .6 * go)); }) + "</g>" +
    PF.weave(-20, -20, 690, 420, CLOTH) + CB.map(function (b, i) { return PF.bead(b[0], b[1], b[2] * (1 + .04 * Math.sin(t * 2.6 + i)), { col: "#f5c04a", op: .85 }); }).join("") + PF.each(2, function (i) { var q = (i / 2 + t * .1) % 1; return PF.mol("oil", CB[i * 2][0] + 10 * Math.sin(t + i), CB[i * 2][1] - 60 * q, .7, i * 50 + t * 14, Math.min(1, q * 6, (1 - q) * 4)); }) + PF.rect(-300, 398, 1240, 7, "#2a2016") + chip(176, 366, "القماش", Q.BLUE, (u - .2) / .3) + chip(176, 440, "الجلد", Q.OR, (u - 1.1) / .3); });
sc(17, flies(W, [[17, 1, -.2, 1.5, [330, 410, 1.5]]]), function (u, t) { var k = sm(-.1, 1.1, t - CS(17, 1)), sh = 14 * Math.sin(t * 1.1), S0 = [[330, 400, 108], [476, 238, 34], [196, 566, 28], [436, 590, 20]];
  return PF.silk({ st: k > .02 ? S0.map(function (p, i) { return [p[0], p[1], p[2] * Math.max(.05, Math.min(1, k * 1.25 - i * .08))]; }) : [] }) + PF.blur(PF.path("M" + f(120 + sh * 4) + " -20Q" + f(180 + sh * 5) + " 300 " + f(110 + sh * 4) + " 820", null, "#fff", 44), 24, .5) + PF.each(6, function (i) { var q = clamp((u - .1 - i * .09) / .55); return q > 0 && q < 1 ? PF.bead(lerp(560, 260 + 40 * i, q), lerp(60, 330 + 30 * PF.rnd(i) + 40, q), 7 + 5 * PF.rnd(i), { col: "#f5c04a", op: .85 }) : ""; }) ; });
hud(17, 18, function (u) { return xmark(560, 92, 2.1, (u - .55) / .3); });
// ── 18 · three: inside the elbow ──
sc(18, flies(W, [[18, 1, -.1, 1.5, [306, 292, 1.32]]]), function (u, t) { var h = KK(18, 1, 0, .4), m = KK(18, 2, .1, .5), a = 2.2 * m * Math.sin(T_(18, 2) * 3), gone = KK(18, 1, -.3, .5);
  return bg("#d6e2de", "#7f9b96") + G("rotate(" + a.toFixed(2) + " 300 330)", PF.g(PF.elbow({ wet: sm(.3, 1, u) }), "translate(-330 40) scale(.8)") + (h > 0 ? PF.blur(PF.ell(306, 330, 110, 74, "#ff5a1f"), 28, +(.5 * h * (1 + .16 * Math.sin(t * 5))).toFixed(2)) : "")) + op(.35 * h + .65 * m, PF.stream([[320, 300], [350, 200], [330, 110], [360, 10]], 8, { w: 60, s: .9, grow: true, sp: .3 }) + PF.waft([[312, 320], [340, 230], [326, 130], [356, 0]], 90, { op: .45, n: 6 })) +
    op(1 - gone, PF.sprayer(196, 470, .74, -38, { press: sm(.15, .3, u) }) + HP.mist(t, sm(.2, .45, u), 200, 466, 292, 336)); });
hud(18, 19, function (u) { return badge(588, 60, 3, u / .35); });
// ── 19 · four: where the watch sits, no rubbing (1.3 rubs a second, measured) ──
sc(19, still(330, 330, 1.12), function (u, t) { return bg("#e6d8bf", "#a98f6b") + PF.sprayer(520, 156, .6, -32, { press: sm(.3, .45, u), flip: 1 }) + PF.g(PF.forearm({ wet: sm(.45, 1.1, u) }), "translate(-120 -46) scale(.8)") + HP.mist(t, sm(.35, .6, u), 514, 160, 430, 316); });
function rub(t) { var k = 22 * Math.sin(t * 8.3); return PF.g(PF.forearm({ seed: 9, shadow: false }), "translate(" + f(-190 + k) + " -110) scale(.86)") + PF.g(PF.forearm({ seed: 5 }), "translate(" + f(806 - k) + " 730) scale(-.86)"); }
sc([19, 1], still(320, 370, 1.04), function (u, t) { var h = KK(19, 2, -.3, .5); return bg("#f3ead6", "#cbb58e") + rub(t) + PF.blur(PF.ell(320, 330, 130, 60, "#ff5a1f"), 24, +(.15 + .35 * h).toFixed(2)) + PF.each(14, function (i) { var q = (i / 14 + t * .8) % 1, x = 230 + 180 * PF.rnd(i); return PF.mol(i % 3 ? "alc" : "oil", x + (x - 320) * .9 * q + 12 * Math.sin(q * 7 + i), 300 - q * 330, .95, i * 50 + t * 120, h * Math.min(1, q * 8, (1 - q) * 4)); }); });
hud(19, [19, 1], function (u) { return badge(588, 60, 4, u / .35); });
hud([19, 1], 20, function (u) { return xmark(560, 92, 2.1, (u - .2) / .3); });
// ── 20 · washing takes it away ──
sc(20, still(320, 393, 1), function (u, t) { return PF.wash({}); });
sc([20, 1], still(362, 340, 1.1), function (u, t) { return SPB + PF.spots({ v: 1, k: u < .2 ? 0 : u < .75 ? 1 : 2 }); });
// ── 21 · the sun: some perfumes hold bergamot oil ──
function sunNeck(t, m, uv) { return PF.close(PF.drops(985, 360, 60, 60, 40, 5, 5) + (m > 0 ? op(m, PF.marks(1)) : ""), { bg: bg("#ffe9b0", "#e8a04a") }) + PF.sun(96, 110, 58) + op(uv, PF.uv(170, 190, 392, 300, 3, { gap: 44 })); }
sc(21, still(320, 393, 1), function (u, t) { return sunNeck(t, 0, KK(21, 1, .1, .5)); });
hud([21, 2], [21, 3], function (u) { return G("translate(0 0)", xmark(320, 380, 6.5, u / .25)); });
sc([21, 3], still(400, 470, 1.24), function (u, t) { return bg("#f3ead6", "#d9c08c") + PF.bottle(214, 752, 1.62, { cut: true, press: 0 }) + PF.zoomTo(300, 640, 34, 486, 450, 138) + PF.lens(486, 450, 134, LENS.map(function (p, i) { return PF.mol(i % 4 === 1 ? "oil" : "alc", p[0] + 5 * Math.sin(t * 1.4 + i), p[1] + 5 * Math.cos(t * 1.1 + i * 2), i % 4 === 1 ? .95 : .9, i * 47 + t * 20); }).join(""), { bg: "#ffe3a0" }) + chip(486, 636, "زيت برجموت", Q.GR, (u - .35) / .3, 26); });
sc([21, 4], flies(W, [[21, 4, .5, 1.6, [420, 330, 1.6]]]), function (u, t) { return sunNeck(t, sm(.5, 2, u), 1); });
// ── 22 · in short ──
sc(22, still(320, 393, 1), function (u, t) { var k = KK(22, 1, .05, .01) + KK(22, 2, .05, .01) + 2 * KK(22, 3, .05, .01); return SPB + PF.spots({ v: 1, k: fl(k + .01) }); });
sc([22, 4], still(320, 350, 1.08), function (u, t) { return bg("#d8e6e1", "#5f8780") + PF.blur(PF.ell(326, 742, 190, 26, "#1c2f2b"), 14, .55) + PF.bottle(320, 742, 1.42, { cap: ease((u - .1) / .55), press: 0 }) + PF.each(3, function (i) { var q = (t * .5 + i / 3) % 1; return PF.path("M" + f(230 + i * 90) + " " + f(560 - 8 * i) + "v" + f(-40 - 30 * q), null, "#fff", 5, .5 * (1 - q)); }); });
// ── 23 · do not add more: they can all smell it ──
function crowdAt(t) { var q = Math.max(0, t - CS(23, 1)); return PF.crowd({ ct: Math.min(3.2, .1 + q * 1.1), wt: q % 4.8 }); }
sc(23, flies([324, 440, 1.6], [[23, 1, .3, 1.5, W]]), function (u, t) { return crowdAt(t); });
hud([23, 1], 24, function (u) { return chip(320, 66, "ماتزوّدش", Q.RED, u / .3, 30); });
// ── 24 · Egypt's jasmine ──
sc(24, still(320, 393, 1), function (u, t) { return bg("#4d6f4a", "#13241a") + PF.each(16, function (i) { return PF.blur(PF.ell(640 * PF.rnd(i) + 10 * Math.sin(t * .6 + i), 786 * PF.rnd(i + 30), 40 + 50 * PF.rnd(i + 9), 30 + 30 * PF.rnd(i + 5), i % 3 ? "#7fa65c" : "#d9e7a8"), 16, .28); }) + PF.g(PF.jasmine({}), "translate(-150 -8) scale(.86)"); });
sc([24, 1], flies([320, 420, .98], [[24, 2, -.4, 1.15, [341, 215, 2.3]]]), function (u, t) { return bg("#a9d3e4", "#4f8fae") + PF.egypt(30, 130, 1.05); });
hud([24, 0], [24, 2], function (u, t) { var k = pop((u - .8) / .35); return k <= 0 ? "" : G("translate(520 690) scale(" + k.toFixed(3) + ")", '<rect x="-96" y="-54" width="192" height="104" rx="10" fill="#2a2016" opacity=".92"/>' + N(count(50, clamp((u - .8) / .8)) + "%", 0, 4, 54, "#ffd27a") + T("ياسمين عطور العالم", 0, 34, 17, "#fbf8f1", 700)); });
hud([24, 2], 25, function (u) { return '<g data-flat="1">' + lab(320, 316, 470, 180, "الغربية", Q.RED, (u - .3) / .35, 34) + "</g>"; });

// ── the hook card, the bumper, the summary picture ──
SCENE.intro = function (svg, t) { window.__t = t; var c1 = CS(1), c2 = CS(2), n = ease((t - c1 + .1) / .45), m = ease((t - c2 + .1) / .45), k, c, s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  function cam(c, inner, o) { return op(o, G("translate(304 330) scale(" + (.96 * c[2]).toFixed(4) + ") translate(" + f(-c[0]) + " " + f(-c[1]) + ")", inner)); }
  if (n < 1) { k = ease((t - .75) / 1.3); s += cam([lerp(320, 384, k), lerp(345, 264, k), Math.pow(1.34, k)], PF.hook({ press: sm(.05, .18, t), mist: sm(.08, .32, t) }), 1); }
  if (n > 0 && m < 1) { s += cam([319, 338, 1.16], PF.mirror({ t: clamp((t - c1 - .1) / 2.65) * 2.65 }), n); }
  if (m > 0) { var dimK = KK(2, 0, 1.25, .9); k = ease((t - c2 - 1.15) / 1.5); s += cam([lerp(250, 320, k), lerp(330, 350, k), lerp(1.4, 1, k)], headScene({ breath: .9, on: lerp(1, .1, dimK), sp: .22 }) + chip(150, 110, "مش شامم حاجة", Q.RED, (t - c2 - 1.7) / .3, 26), m); }
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return PF.rect(18, 40, 146, 146, "#d6e2de") + G("translate(90 184) scale(.27)", PF.bottle(0, 0, 1, { press: Math.max(0, Math.sin(u * 5)) })); };
SCENE.outro = function (svg, u, t) { window.__t = t; function rnd4(i, x, inner) { var r = 66, id = "ou" + i, k = pop((u - .1 - i * .12) / .35); return k <= 0 ? "" : G("translate(" + x + " 128) scale(" + k.toFixed(3) + ")", '<clipPath id="' + id + '"><circle r="' + r + '"/></clipPath><circle r="' + r + '" fill="#efe4cb"/><g clip-path="url(#' + id + ')">' + inner + '</g><circle r="' + r + '" fill="none" stroke="#2a2016" stroke-width="3.4"/>') + callout(String(i + 1), x, 214, k, 17); }
  return '<g data-flat="1">' + PF.rect(0, 0, 600, 280, "#efe4cb") +
    rnd4(0, 76, G("scale(.36) translate(-300 -400)", HP.room(t) + PF.g(PF.nape({ wet: 1 }), "translate(-352 -92) scale(.87)"))) +
    rnd4(1, 226, G("scale(.42) translate(-360 -520)", PF.close("", { tr: "translate(-296 -8) scale(.8)" }))) +
    rnd4(2, 376, G("scale(.36) translate(-300 -330)", bg("#d6e2de", "#7f9b96") + PF.g(PF.elbow({ wet: 1 }), "translate(-330 40) scale(.8)"))) +
    rnd4(3, 526, bg("#d8e6e1", "#8fb0a8") + G("translate(0 56) scale(.24)", PF.bottle(0, 0, 1, { cap: ease((u - .8) / .5), press: 0 }))) + "</g>"; };
