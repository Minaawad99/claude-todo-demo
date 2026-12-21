window.CHUNKS = [[0.0, 0.575], [0.0], [0.0, 0.4737], [0.0, 0.4194], [0.0, 0.3492, 0.6825], [0.0, 0.4894], [0.0, 0.3585], [0.0, 0.5345], [0.0, 0.3846], [0.0], [0.0, 0.1846, 0.5692], [0.0, 0.2535, 0.493, 0.6761], [0.0, 0.3913], [0.0, 0.5], [0.0, 0.3333, 0.6429], [0.0, 0.5536], [0.0, 0.4516], [0.0, 0.3231, 0.6769], [0.0, 0.4533, 0.7333], [0.0, 0.3455], [0.0, 0.625], [0.0, 0.3137, 0.9412], [0.0, 0.3333, 0.5556, 0.8025], [0.0, 0.1744, 0.4651, 0.686], [0.0, 0.125, 0.4861, 0.8472], [0.0, 0.381], [0.0, 0.6304]];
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

// ── «اللبوسة… إيه الحكاية؟» — shots. Drawings in draw.js (SP.*, traced from real photos and Gray's plates, ../refs/SOURCES.md),
// approved on review-drawings.jpg. Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about
// and back. Life: the person kit breathes and blinks, the body inside beats and breathes, specks run along the routes.
var Z = SP, RED = "#c3203a", GREEN = "#4f8a3a", GOLD = "#9a7a1a", SLATE = "#4a6f8a", DBLUE = "#2f6fd0", DARK = "#2a2016", LIVC = "#8a3b2e", ROT = "#4f6a2a";
var EG = "egypt", KID = { on: false, head: 1.32, leg: .7, trunk: .78, arm: .76 };
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function S() { return still(W[0], W[1], W[2]); }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 150, ORANGE, 800), clamp(k == null ? 1 : k)); }
function bubble(cx, cy, rx, ry, inner) { return '<ellipse cx="' + (cx - rx * .9) + '" cy="' + (cy + ry * 1.25) + '" rx="9" ry="7" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/><ellipse cx="' + (cx - rx * 1.15) + '" cy="' + (cy + ry * 1.6) + '" rx="5" ry="4" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/>' +
  '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4"/>' + inner; }

// ── scenes (the approved review panels) ──
function hookDoc(t) { var p = PERSON.front({ x: 200, y: 520, s: 1.45, outfit: EG, face: { brows: "raised", look: [.6, -.6], mouth: "neutral" }, head: { tilt: -6 }, breath: .4, arms: [{}, {}] });
  return Z.relief(0, 0, 640, 786, { seed: 3 }) + '<rect width="640" height="786" fill="#eee5d0" opacity=".25"/>' + p.svg + bubble(460, 130, 130, 84, Z.supp(392, 130 + 4 * Math.sin(t * 2), 1.3, 0, { glow: .8, noShadow: 1 })) +
    Z.blister(250, 560, 1.15, -16, { open: 3, out: .45 + .05 * Math.sin(t * 1.5), glow: .6 }); }
function rectQ() { return Z.rectumCut(320, 140, 1.12, { supp: { y: 460, rot: -90, s: .92 } }); }
function vesselQ(t) { return Z.vessel(60, 230, 1, {}) + Z.supp(140, 600, 2.6, -8, { glow: .7 }) +
  Z.line([[330, 560], [400, 470], [360, 400], [420, 330]], ORANGE, 5, ' stroke-dasharray="10 8" stroke-dashoffset="' + f(-t * 30) + '" marker-end="url(#spArr)"'); }
function egypt(t, k) { var p = PERSON.front({ x: 320, y: 560, s: 1.55, outfit: EG, face: { brows: "neutral", mouth: "smile", look: [0, 0] }, breath: .4, arms: [{}, {}] });
  return Z.relief(0, 0, 640, 786, { seed: 5 }) + '<rect width="640" height="786" fill="#eee5d0" opacity=".25"/>' + p.svg; }
function rot(t) {
  var pt = PERSON.front({ x: 430, y: 560, s: 1.25, outfit: { base: EG, colors: { shirt: "#e6dcc6", shirtD: "#bfb196" } }, face: { brows: "worried", mouth: "frown", eyes: .7 }, breath: .5, arms: [{ to: [400, 500], bend: 1, hand: "relaxed" }, {}] });
  var dr = PERSON.front({ x: 150, y: 600, s: 1.25, outfit: EG, face: { brows: "neutral", look: [.8, .2] }, arms: [{}, { to: [360, 470], straight: true, hand: "point" }] });
  var r = "", i; for (i = 0; i < 14; i++) { var a = i * 2.4 + t * .8, rr = 10 + i * 4; r += '<path d="M' + f(440 + Math.cos(a) * rr) + ' ' + f(170 + Math.sin(a) * rr * .8) + ' q10 -8 18 2" stroke="' + (i % 2 ? ROT : "#2f3f1a") + '" stroke-width="' + f(3 + i * .3) + '" fill="none" opacity=".85"/>'; }
  var gut = ""; for (var g = 0; g < 9; g++) { var gx = 370 + (g % 3) * 48, gy = 130 + Math.floor(g / 3) * 40 + 2 * Math.sin(t * 2 + g); gut += '<path d="M' + (gx - 24) + ' ' + f(gy) + ' c8 -24 40 -24 48 0 c-8 24 -40 24 -48 0" fill="#f0c3b6" stroke="#9c5a4c" stroke-width="2"/>'; }
  var cl = ""; for (var c = 0; c < 10; c++) cl += '<circle cx="' + f(400 + Math.cos(c * 1.7 + t) * 40) + '" cy="' + f(180 + Math.sin(c * 2.3 + t * .5) * 30) + '" r="' + (14 + c % 3 * 6) + '" fill="#3f4f22" opacity=".35"/>';
  return dr.svg + pt.svg + '<circle cx="440" cy="170" r="110" fill="#e8c9b4" stroke="#2a2016" stroke-width="3"/><clipPath id="g5"><circle cx="440" cy="170" r="107"/></clipPath><g clip-path="url(#g5)">' + gut + cl + r + '</g><circle cx="440" cy="170" r="110" fill="url(#khs)"/>' +
    Z.line([[420, 280], [436, 500]], "#2a2016", 1.6); }
function royal(t) {
  var p = PERSON.front({ x: 300, y: 560, s: 1.5, outfit: EG, face: { mouth: "smile", brows: "raised" }, breath: .4, arms: [{ rel: [-30, 90], hand: "relaxed" }, { rel: [20, 100], hand: "relaxed" }] });
  return Z.relief(0, 0, 640, 786, { seed: 9 }) + '<rect width="640" height="786" fill="#eee5d0" opacity=".2"/>' + p.svg; }
function cartouche(k) { return G('translate(320 113) scale(' + f(pop(k)) + ') translate(-320 -113)', '<rect x="160" y="70" width="320" height="86" rx="43" fill="#f4e2a8" stroke="#2a2016" stroke-width="3"/>' +
  '<path d="M200 112 h40 M260 96 v34 m-10 -18 h20 M300 112 q10 -20 20 0 t20 0 M380 100 a10 10 0 1 0 0.1 0 M420 96 l14 30 l14 -30" stroke="#2a2016" stroke-width="4" fill="none"/>'); }
function sick(o) { o = o || {};
  var kid = PERSON.front({ x: 250, y: 520, s: 1.05, toon: KID, outfit: { base: "casual", colors: { shirt: "#e9d6c3", shirtD: "#c9b29c" } }, legs: "sit", face: { brows: "worried", mouth: o.mouth || "frown", eyes: .55, tired: true }, head: { turn: .35, tilt: 8 }, breath: .7, arms: [{ rel: [10, 60], hand: "relaxed" }, { to: [300, 420], hand: "flat" }] });
  var mom = PERSON.front({ x: 500, y: 560, s: 1.2, outfit: "woman", face: { brows: "worried", mouth: "neutral", look: [-.8, .2] }, arms: [{ to: [360, 440], hand: "relaxed", bend: -1 }, {}] });
  return Z.bed(260, 640, .95) + kid.svg + Z.blanket(260, 640, .95) + mom.svg + (o.spoon === false ? "" : Z.spoon(330, 438, .7, 190, { drip: .5 })) + Z.basin(110, 690, .8) +
    '<ellipse cx="250" cy="300" rx="70" ry="60" fill="url(#spHot)"/>'; }
function cocoa(n) { var s = Z.cocoaPod(320, 170, 1.4);
  if (n > 0) s += Z.butterChunk(150, 370, 1.4, 10, 3) + Z.butterChunk(300, 400, 1, -20, 7) + Z.butterChunk(440, 380, .8, 30, 11);
  if (n > 1) s += Z.supp(120, 600, 3.8, -8, { cut: 1, melt: n > 2 ? .35 : 0 });
  return s; }
function sun(t) { return '<circle cx="540" cy="110" r="56" fill="#f4c24a" stroke="#2a2016" stroke-width="2.4"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { var a = k * Math.PI / 4 + t * .2; return '<path d="M' + f(540 + Math.cos(a) * 66) + ' ' + f(110 + Math.sin(a) * 66) + ' L' + f(540 + Math.cos(a) * 86) + ' ' + f(110 + Math.sin(a) * 86) + '" stroke="#e0a020" stroke-width="5" stroke-linecap="round"/>'; }).join(''); }
function rc(o) { return Z.rectumCut(320, 140, 1.12, o); }
function body(path, focus) { return Z.routes(320, 222, .9, { path: path, focus: focus }); }
// screen points on the routes drawing (local × .9 + (320, 222))
var LIVER = [237, 375], STOM = [409, 375], HEART = [334, 273], RECT = [333, 677], IVC = [300, 490];

// 4 · the first were the ancient Egyptians, over 3500 years ago
shot(4, S(), function (u, d, t) { return pp() + egypt(t); }, { tr: "fade" });
shot([4, 1], fly(W, [320, 330, 1.5], 1.8), function (u, d, t) { return pp() + egypt(t) + chip("المصريين القدام", 320, 110, GOLD, at(u, 1.0, .3)); });
shot([4, 2], fly([320, 330, 1.5], W, 1.8), function (u, d, t) { return pp() + egypt(t) + chip("من +3500 سنة", 320, 690, DARK, at(u, .2, .3), 30); });
// 5 · the Ebers papyrus: recipes given from below
shot(5, S(), function (u, d, t) { return pp() + Z.papyrus(150, 120, 1.15, { hl: 6 * at(u, .3, 1) }) + chip("بردية إيبرس", 320, 80, GOLD, at(u, .1, .3)); }, { tr: "fade" });
shot([5, 1], fly(W, [440, 300, 1.7], 1.8), function (u, d, t) { return pp() + Z.papyrus(150, 120, 1.15, { hl: 6 }) + label(440, 268, 560, 180, "وصفة بالأحمر", RED, at(u, .8, .5), 22); });
// 6 · they thought all illness was rot forming in the belly
shot(6, S(), function (u, d, t) { return pp() + rot(t); }, { tr: "fade" });
shot([6, 1], fly(W, [400, 260, 1.4], 1.6), function (u, d, t) { return pp() + rot(t) + chip("«عفن» في البطن", 220, 110, ROT, at(u, .5, .3)); });
// 7 · so: send the cure straight there
shot(7, fly([400, 260, 1.4], W, 1.8), function (u, d, t) { return pp() + rot(t) + chip("«عفن» في البطن", 220, 110, ROT, 1); });
shot([7, 1], S(), function (u, d, t) { var k = at(u, .1, 1.2), p = [lerp(560, 450, k), lerp(720, 520, k)];
  return pp() + rot(t) + Z.supp(p[0], p[1], 1.4, -110, { glow: .8 }) + chip("العلاج على طول", 320, 110, ORANGE, at(u, .3, .3)); });
// 8 · the palace doctor titled "Shepherd of the Royal Anus"
shot(8, S(), function (u, d, t) { return pp() + royal(t) + cartouche(at(u, .3, .5)); }, { tr: "fade" });
shot([8, 1], fly(W, [320, 260, 1.4], 1.8), function (u, d, t) { return pp() + royal(t) + cartouche(1) + chip("راعي الشرج الملكي", 320, 210, GOLD, at(u, .2, .4), 28); });
// 9 · «طب ونستعملها ليه النهارده؟»
shot(9, S(), function (u, d, t) { return pp() + Z.blister(190, 330, 1.3, -10, { open: 2, out: .5, glow: .5 }) + q(320, 700, at(u, .1, .3)); }, { tr: "fade" });
// 10 · your kid has a fever and throws up every medicine → the doctor says: suppository
shot(10, S(), function (u, d, t) { return pp() + sick({ spoon: false }) + Z.thermo(330, 150, 1.25, 0, { temp: "39.4" }) + chip("سخن", 470, 90, RED, at(u, .2, .3)); }, { tr: "fade" });
shot([10, 1], fly(W, [280, 450, 1.5], 1.6), function (u, d, t) { return pp() + sick() + Z.thermo(330, 150, 1.25, 0, { temp: "39.4" }) + chip("بيرجّع الدوا", 150, 560, RED, at(u, .9, .3)); });
shot([10, 2], fly([280, 450, 1.5], W, 1.8), function (u, d, t) { return pp() + sick() + Z.blister(470, 230, .9, -10, { open: 2, out: .5 * at(u, .4, 1), glow: .6 }) + chip("هاتله لبوسة", 470, 100, GREEN, at(u, .8, .3)); });
// 11 · made of a fat like cocoa butter: hard in the hand, melts at body heat
shot(11, S(), function (u, d, t) { return pp() + cocoa(0); }, { tr: "fade" });
shot([11, 1], S(), function (u, d, t) { return pp() + G("", cocoa(1), 1) + label(300, 390, 480, 290, "زبدة الكاكاو", GOLD, at(u, .2, .5), 24); });
shot([11, 2], S(), function (u, d, t) { return pp() + cocoa(2) + label(300, 390, 480, 290, "زبدة الكاكاو", GOLD, 1, 24) + label(300, 576, 420, 720, "الدوا جواها", ORANGE, at(u, .2, .5), 24); });
shot([11, 3], fly(W, [260, 560, 1.4], 1.8), function (u, d, t) { return pp() + cocoa(3) + chip("بتسيح على 37 درجة", 360, 470, RED, at(u, .8, .3)); });
// 12 · like chocolate melting in your pocket in summer
shot(12, S(), function (u, d, t) { return pp() + Z.jeansPocket(330, 470, 1.25, { melt: .1 }) + sun(t); }, { tr: "fade" });
shot([12, 1], fly(W, [330, 520, 1.4], 1.8), function (u, d, t) { return pp() + Z.jeansPocket(330, 470, 1.25, { melt: .1 + .6 * at(u, 0, 2) }) + sun(t); });
// 13 · link in bio
function cliff() { return rc({ supp: { y: 300, rot: -90 } }); }
shot(13, S(), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "in" }); }, { tr: "fade" });
// 14 · back to the suppository: once in, it melts in minutes
shot(14, S(), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "out" }); });
shot([14, 1], S(), function (u, d, t) { var k = at(u, 0, 1.2); return pp() + rc({ supp: { y: lerp(300, 330, k), rot: -90, melt: .2 * k, glow: .4 } }) + chip("حرارة الجسم", 520, 100, RED, at(u, .2, .3)); });
shot([14, 2], fly(W, [320, 400, 1.5], 1.4), function (u, d, t) { var k = at(u, 0, 1.4); return pp() + rc({ supp: { y: 330, rot: -90, melt: .2 + .5 * k, glow: .7 }, drug: .7 * k }) + label(320, 545, 150, 720, "الدهن بيسيح", GOLD, at(u, .7, .5), 24); });
// 15 · the drug spreads on the rectal wall, full of tiny blood vessels
shot(15, fly([320, 400, 1.5], [430, 420, 2.2], 1.8), function (u, d, t) { return pp() + rc({ supp: { y: 330, rot: -90, melt: .7, glow: .7 }, drug: .9 }) + label(440, 420, 470, 600, "جدار المستقيم", OLIVE, at(u, 1.2, .5), 22); });
shot([15, 1], S(), function (u, d, t) { return pp() + Z.absorb(320, 380, 270, { k: 1 }) + label(200, 160, 130, 70, "الدوا", ORANGE, at(u, .2, .5), 24) + label(300, 540, 470, 720, "وريد", BLUE, at(u, .5, .5), 24); }, { tr: "in" });
// 16 · «طب وإيه الفرق بينه وبين الشراب؟»
shot(16, S(), function (u, d, t) { return pp() + Z.syrup(190, 420, 1.3) + Z.supp(390, 420, 2.4, -20, { glow: .5 }) + T("ولا", 320, 600, 44, DARK, 800) + q(320, 250, at(u, .1, .3), 130); }, { tr: "fade" });
// 17 · syrup → stomach → liver first, which breaks down part of it
shot(17, S(), function (u, d, t) { return pp() + body("oral", "oral") + Z.syrup(560, 110, .55); }, { tr: "fade" });
shot([17, 1], fly(W, [330, 350, 1.5], 1.8), function (u, d, t) { return pp() + body("oral", "oral") + label(STOM[0], STOM[1], 480, 290, "المعدة", ORANGE, at(u, .3, .5), 24) + label(LIVER[0], LIVER[1], 110, 250, "الكبد", LIVC, at(u, 1.0, .5), 24); });
shot([17, 2], fly([330, 350, 1.5], [260, 390, 1.9], 1.6), function (u, d, t) { return pp() + body("oral", "oral") + label(LIVER[0], LIVER[1], 110, 290, "الكبد", LIVC, 1, 24) + chip("حتة بتتكسر", 200, 520, RED, at(u, .9, .3)); });
// 18 · the lower rectal veins go round the liver, straight to the heart
shot(18, fly([260, 390, 1.9], [330, 600, 1.6], 1.8), function (u, d, t) { return pp() + body("rectal", "rectal") + label(RECT[0], RECT[1], 450, 730, "آخر المستقيم", ORANGE, at(u, 1.2, .5), 24); }, { tr: "fade" });
shot([18, 1], fly([330, 600, 1.6], W, 1.8), function (u, d, t) { return pp() + body("rectal", "rectal") + label(IVC[0], IVC[1], 430, 560, "الوريد الأجوف", DBLUE, at(u, .4, .5), 24) + label(LIVER[0], LIVER[1], 175, 205, "بيلفّ حوالين الكبد", LIVC, at(u, 1.2, .5), 22); });
shot([18, 2], fly(W, [330, 300, 1.6], 1.6), function (u, d, t) { return pp() + body("rectal", "rectal") + label(HEART[0], HEART[1], 450, 170, "القلب على طول", RED, at(u, .8, .5), 24); });
// 19 · like the ring road that skips the city traffic
shot(19, S(), function (u, d, t) { return pp() + Z.ringRoad(320, 400, .98) + chip("الطريق الدائري", 470, 90, DBLUE, at(u, .3, .3)); }, { tr: "fade" });
shot([19, 1], S(), function (u, d, t) { return pp() + Z.ringRoad(320, 400, .98) + chip("الطريق الدائري", 470, 90, DBLUE, 1) + chip("زحمة البلد", 320, 400, RED, at(u, .2, .3)); });
// 20 · so it works for a child who vomits or can't swallow
shot(20, S(), function (u, d, t) { return pp() + sick() + check(520, 160, 1.1, at(u, .4, .5), GREEN); }, { tr: "fade" });
shot([20, 1], fly(W, [260, 300, 1.5], 1.8), function (u, d, t) { return pp() + sick({ spoon: false }) + chip("مش قادر يبلع", 260, 170, ORANGE, at(u, 1.0, .3)); });
// 21 · many think it skips the liver completely. No.
shot(21, fly([260, 300, 1.5], W, 1.8), function (u, d, t) { return pp() + body("rectal", "rectal"); }, { tr: "fade" });
shot([21, 1], S(), function (u, d, t) { return pp() + body("rectal", "rectal") + chip("بتهرب من الكبد خالص؟", 320, 110, DARK, at(u, .1, .3)); });
shot([21, 2], S(), function (u, d, t) { return pp() + body("rectal", "rectal") + chip("بتهرب من الكبد خالص؟", 320, 110, DARK, 1) + cross(LIVER[0], LIVER[1], 2.2, at(u, .05, .4)); });
// 22 · the upper rectum drains to the liver too: pushed too deep, part of it is broken down
shot(22, S(), function (u, d, t) { return pp() + rc({ hl: "both", supp: { y: 300, rot: -90 } }) + chip("للكبد", 320, 80, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([22, 1], fly(W, [320, 240, 1.4], 1.6), function (u, d, t) { return pp() + rc({ hl: "both", supp: { y: 300, rot: -90 } }) + chip("للكبد", 320, 80, ORANGE, 1) + chip("للقلب", 110, 400, DBLUE, at(u, .6, .3)) + chip("للقلب", 530, 400, DBLUE, at(u, .8, .3)); });
shot([22, 2], fly([320, 240, 1.4], W, 1.6), function (u, d, t) { var k = at(u, .2, 1.2); return pp() + rc({ hl: "both", supp: { y: lerp(300, 120, k), rot: -90 } }) + chip("للكبد", 320, 80, ORANGE, 1) + chip("لجوه أوي", 520, 300, RED, at(u, .9, .3)); });
shot([22, 3], S(), function (u, d, t) { return pp() + body("upper", "upper") + chip("حتة بتتكسر في الكبد", 320, 110, RED, at(u, .2, .3)); }, { tr: "fade" });
// 23 · bottom line: the fat melts, the drug is absorbed, the blood takes it to the heart without the stomach
shot(23, S(), function (u, d, t) { return pp() + rc({ supp: { y: 330, rot: -90, melt: .7, glow: .7 }, drug: .7 }) + chip("من الآخر", 320, 80, DARK, at(u, .1, .3)); }, { tr: "fade" });
shot([23, 1], S(), function (u, d, t) { return pp() + Z.absorb(320, 380, 270, { k: 1 }) + chip("يسيح ← يتشرب", 320, 720, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([23, 2], S(), function (u, d, t) { return pp() + body("rectal", "rectal") + label(HEART[0], HEART[1], 460, 170, "القلب", RED, at(u, .3, .5), 24); }, { tr: "fade" });
shot([23, 3], fly(W, [380, 340, 1.5], 1.8), function (u, d, t) { return pp() + body("rectal", "rectal") + cross(STOM[0], STOM[1], 1.4, at(u, .6, .4)) + chip("من غير المعدة", 470, 230, DARK, at(u, 1.1, .3)); });
// 24 · the oddest: a study found it stays in better blunt end first, not pointed end first
shot(24, S(), function (u, d, t) { return pp() + Z.supp(140, 380, 3.6, 0, { glow: .4 }) + q(320, 690, at(u, .1, .3), 120); }, { tr: "fade" });
shot([24, 1], S(), function (u, d, t) { return pp() + Z.canal(165, 200, 1.2, { blunt: false }) + Z.canal(475, 200, 1.2, { blunt: true }) + chip("دراسة 1991", 320, 690, DARK, at(u, .2, .3)); }, { tr: "fade" });
shot([24, 2], fly(W, [470, 380, 1.4], 1.6), function (u, d, t) { return pp() + Z.canal(165, 200, 1.2, { blunt: false }) + Z.canal(475, 200, 1.2, { blunt: true }) + check(475, 140, 1, at(u, .5, .5), GREEN) + chip("التخينة الأول", 475, 600, GREEN, at(u, .9, .3)); });
shot([24, 3], fly([470, 380, 1.4], W, 1.6), function (u, d, t) { return pp() + Z.canal(165, 200, 1.2, { blunt: false }) + Z.canal(475, 200, 1.2, { blunt: true }) + check(475, 140, 1, 1, GREEN) + cross(165, 140, 1, at(u, .4, .5)) + chip("المدببة الأول", 165, 600, RED, at(u, .8, .3)); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) s += G('translate(-16 -40) scale(.95)', hookDoc(t));
  else if (li === 1) s += G('translate(-16 -60) scale(.95)', rectQ() + q(320, 120, 1, 120));
  else s += G('translate(-16 -60) scale(.95)', vesselQ(t) + q(470, 520, 1, 110));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + Z.supp(20, 130, .9, -20, { glow: .5, noShadow: 1 }); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.supp(30, 150, 1.1, -10, { cut: 1 }) + Z.routes(330, 30, .3, { path: "rectal" }) + Z.butterChunk(70, 70, .7, 10, 3) +
    callout("1", 90, 60, ease(u / .3)) + callout("2", 330, 200, ease(u / .3 - .5)) + callout("3", 305, 120, ease(u / .3 - 1)) + callout("4", 360, 50, ease(u / .3 - 1.5));
};
