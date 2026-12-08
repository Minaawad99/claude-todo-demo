window.CHUNKS = [[0.0, 0.2281, 0.4386, 0.7368], [0.0, 0.4286, 0.7321], [0.0, 0.551], [0.0, 0.4194], [0.0, 0.4828], [0.0, 0.4902], [0.0, 0.1954, 0.4368, 0.6437], [0.0, 0.3429, 0.7857], [0.0, 0.6364], [0.0, 0.3636, 0.5758], [0.0, 0.5], [0.0, 0.4167], [0.0], [0.0, 0.3651, 0.7619], [0.0, 0.303], [0.0, 0.1596, 0.5106, 0.6809], [0.0, 0.3714], [0.0, 0.2188, 0.7031], [0.0, 0.2951, 0.6393], [0.0, 0.4889], [0.0, 0.3846, 0.6923], [0.0, 0.1571, 0.6857], [0.0, 0.25, 0.7656], [0.0, 0.1579, 0.4316, 0.7263], [0.0, 0.0732, 0.2358, 0.4146, 0.5854, 0.7642], [0.0, 0.2692, 0.4744, 0.7564], [0.0], [0.0, 0.6304]];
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
// appear: grey and faint first, then full colour (reference: every new thing). k 0..1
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

// ── «ليه واحدة أوطى من التانية؟» — shots. Drawings in draw.js (UV.*, traced from Gray's Anatomy and real photos, see
// ../refs/SOURCES.md), people from the shared person kit. Camera: the «طب إزاي؟» move — still on a drawing, an eased ~1.8 s
// fly onto the part being talked about, and back out. Life: the testes breathe and sway, blood runs, steam rises, sperm swim.
var Z = UV, ZC = Z.C, MUTEC = "#6d6a64", PURP = "#6b5aa0";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function sw(t) { return [2.2 * Math.sin(t * 1.3), 2.2 * Math.sin(t * 1.3 + .7)]; }               // the pair sways a little
function pr(t, o, x, y, s) { return Z.pair(x || 320, y || 440, s || 1.15, Object.assign({ tags: 1, swing: sw(t) }, o || {})); }
function arrowV(x, y1, y2, col, k) { if (k != null && k <= 0) return ""; return G("", Z.line([[x, y1], [x, y2]], col, 4) + '<path d="M' + (x - 9) + ' ' + (y2 + (y2 > y1 ? -12 : 12)) + ' L' + x + ' ' + y2 + ' L' + (x + 9) + ' ' + (y2 + (y2 > y1 ? -12 : 12)) + '" stroke="' + col + '" stroke-width="4" fill="none"/>', k == null ? 1 : clamp(k)); }
function meas(x, y1, y2, txt, col, k, left) { k = clamp(k); if (k <= 0) return ""; var ym = lerp(y1, y2, k);
  return Z.line([[x, y1], [x, ym]], col, 2.6) + Z.line([[x - 10, y1], [x + 10, y1]], col, 2.6) + (k > .95 ? Z.line([[x - 10, y2], [x + 10, y2]], col, 2.6) + chip(txt, x + (left ? -62 : 62), (y1 + y2) / 2 + 6, col, at(k, .95, .05)) : ""); }
function air(x, y0, h, t, k) { var s = ""; for (var i = 0; i < 4; i++) { var u = (t * .45 + i / 4) % 1, yy = y0 + h - u * h; s += '<path d="' + Z.CR([[x - 10, yy + 30], [x + 8, yy + 15], [x - 8, yy], [x + 10, yy - 15]], false) + '" stroke="' + BLUE + '" stroke-width="3" fill="none" stroke-linecap="round" opacity="' + f(k * Math.sin(u * Math.PI)) + '"/>'; } return s; }
// the man, front and walking
function manF(t, o) { return PERSON.front(Object.assign({ x: 300, y: 400, s: 1.38, outfit: "casual", breath: (Math.sin(t * 2) + 1) / 2, face: { mouth: "neutral", look: [.2 * Math.sin(t * .4), 0], eyes: (t % 3.9) > 3.75 ? .1 : 1 } }, o || {})).svg; }
function manWalk(t, x, s, floor) { var ph = t * 5.2, o = Object.assign({ x: x, s: s, dir: 1, outfit: "casual", lean: 3, breath: .5, face: { mouth: "neutral" }, head: { tilt: 2 * Math.sin(ph * 2) } }, PERSON.walkPose(ph, 1)); o.y = PERSON.sideHipY(o, floor); return PERSON.side(o).svg; }
function ground(t, y) { var s = Z.line([[-100, y], [740, y]], INK, 2.4); for (var i = 0; i < 12; i++) { var x = ((i * 80 - t * 150) % 960 + 960) % 960 - 160; s += Z.line([[x, y + 14], [x + 40, y + 14]], "#b8ad96", 2); } return s; }
// a 10×10 dot chart: n of 100 in orange (flat, a chart)
function dots(x, y, n, k) { var s = '<g data-flat="1">'; for (var i = 0; i < 100; i++) { var c = i % 10, r = Math.floor(i / 10), on = i < n * clamp(k); s += '<circle cx="' + (x + c * 30) + '" cy="' + (y + r * 30) + '" r="11" fill="' + (on ? ORANGE : "#d8cdb6") + '" stroke="' + INK + '" stroke-width="1.2"/>'; } return s + '</g>'; }
// two marble ovals as a sculptor would carve them: the left lower AND bigger (the Greek mistake)
function marblePair(x, y, s, big) { var o = '<rect x="-120" y="-110" width="240" height="220" fill="#e9e4da"/>';
  o += Z.solid(Z.ell(-40, -14, 36, 50, -10, 28), "url(#uvmarb)", 2.4) + Z.solid(Z.ell(40, 16, 36 * big, 50 * big, 12, 28), "url(#uvmarb)", 2.4);
  o += Z.line([[-30, -60], [-10, -10]], "#b6ada0", .9) + Z.line([[50, -20], [30, 40]], "#b6ada0", .9); return Z.place(x, y, s, o); }

// 4 · «طب ليه ميبقوش جنب بعض بالظبط؟»
shot(4, still(320, 400, 1.05), function (u, d, t) { return pp() + pr(t, { sac: 1 }) + q(560, 300, at(u, .2, .3)); }, { tr: "fade" });
// 5 · every step, run, sit: they'd knock together
shot(5, still(W[0], W[1], W[2]), function (u, d, t) {
  var step = Math.abs(Math.sin(t * 5.2)); return pp() + ground(t, 700) + manWalk(t, 210, 1.25, 700) + '<path d="M215 430 L400 330" stroke="' + ORANGE + '" stroke-width="2" stroke-dasharray="6 5"/>' +
    inset(470, 230, 150, Z.pair(0, 50, .62, { drop: 0, collide: step }), at(u, .2, .4));
});
shot([5, 1], fly([320, 420, 1.0], [320, 440, 1.35], 1.8), function (u, d, t) { var c = Math.pow(Math.abs(Math.sin(t * 4.5)), 3); return pp() + pr(t, { drop: 0, collide: c }) + chip("هيتخبطوا", 320, 120, ORANGE, at(u, .2, .3), 26); }, { tr: "in" });
// 6 · scientists think one sits higher, so they slide past
shot(6, still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { drop: 0 }) + chip("العلماء بيرجحوا", 320, 110, OLIVE, at(u, .1, .3)); }, { tr: "out" });
shot([6, 1], still(320, 420, 1.0), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + pr(t, { drop: 34 * k }) + arrowV(110, 430, 360, OLIVE, at(u, .2, .4)) + arrowV(530, 440, 510, ORANGE, at(u, .2, .4)); });
shot([6, 2], still(320, 420, 1.0), function (u, d, t) { var k = .5 + .5 * Math.sin(t * 3); return pp() + pr(t, { drop: 34, gap: lerp(112, 86, k) }) + '<path d="M120 300 L180 340 M520 300 L460 340" stroke="' + ORANGE + '" stroke-width="5"/>'; });
shot([6, 3], fly([320, 420, 1.0], [320, 450, 1.4], 1.8), function (u, d, t) { var k = .5 + .5 * Math.sin(t * 3); return pp() + pr(t, { drop: 34, gap: lerp(112, 86, k) }) + check(320, 640, .8, at(u, .6, .5), OLIVE); });
// 7 · two cars on a narrow street: one goes up on the curb
shot(7, still(320, 430, 1.0), function (u, d, t) { return pp() + Z.cars(320, 520, .95, { jam: 1 }); }, { tr: "fade" });
shot([7, 1], fly([320, 430, 1.0], [380, 560, 1.4], 1.8), function (u, d, t) { return pp() + Z.cars(320, 520, .95, { up: at(u, .2, 1.4) }) + label(470, 640, 520, 330, "الرصيف", BLUE, at(u, 1.4, .5), 24); });
shot([7, 2], fly([380, 560, 1.4], [320, 430, 1.0], 1.8), function (u, d, t) { return pp() + Z.cars(320, 520, .95, { up: 1 }) + check(320, 130, .9, at(u, .3, .5), OLIVE); });
// 8 · «طب ليه الشمال بالذات هي اللي تحت؟»
shot(8, fly([320, 400, 1.0], [400, 450, 1.35], 1.8), function (u, d, t) { var g = .5 + .5 * Math.sin(t * 4); return pp() + '<circle cx="388" cy="480" r="' + f(80 + 6 * g) + '" fill="' + ORANGE + '" opacity=".14"/>' + pr(t, { sac: 1 }) + q(560, 300, at(u, .2, .3)); }, { tr: "fade" });
// 9 · the spermatic cord is a bit longer on the left
shot(9, still(320, 393, 1.0), function (u, d, t) { return pp() + pr(t, { drop: 44 }, 320, 520, 1.05); }, { tr: "out" });
shot([9, 1], fly([320, 393, 1.0], [400, 300, 1.6], 1.8), function (u, d, t) { return pp() + pr(t, { drop: 44 }, 320, 520, 1.05) + label(404, 260, 520, 150, "الحبل المنوي", OLIVE, at(u, .6, .5), 22) + label(392, 300, 520, 360, "الوريد", BLUE, at(u, 1.2, .5), 20) + label(400, 320, 270, 400, "الشريان", ART2, at(u, 1.5, .5), 20); });
var ART2 = "#c0453a";
shot([9, 2], fly([400, 300, 1.6], [320, 393, 1.0], 1.8), function (u, d, t) { return pp() + pr(t, { drop: 44 }, 320, 520, 1.05) + meas(80, 170, 466, "أقصر", MUTEC, at(u, .4, 1)) + meas(560, 170, 512, "أطول", ORANGE, at(u, .9, 1), 1); });
// 10–11 · the link-in-bio hook over the pair, then back
function scene10(t) { return pp() + pr(t, { drop: 44 }, 320, 520, 1.05); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(scene10(t), u, { phase: "in" }); });
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(scene10(t), u, { phase: "out" }); });
shot([11, 1], still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { sac: 1 }) + chip("سبب تاني أهم", 320, 110, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
// 12 · «طب ليه أصلاً برّه الجسم؟»
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t) + q(540, 260, at(u, .2, .3)); }, { tr: "fade" });
// 13 · sperm need a temperature 3 degrees lower than the body
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + '<circle cx="320" cy="393" r="300" fill="#f3ecdc" stroke="' + INK + '" stroke-width="3"/>' + Z.sperm(330, 393, 2.2, { n: 7 }) + label(300, 380, 180, 150, "حيوانات منوية", OLIVE, at(u, .3, .5), 24); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t) + Z.thermo(560, 393, .8, { v: lerp(30, 37, at(u, 0, 1.2)) }); }, { tr: "fade" });
shot([13, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t) + Z.thermo(560, 393, .8, { v: 37 - 3 * at(u, .1, 1), col: at(u, .1, 1) > .5 ? BLUE : ART2 }) + chip("−3°", 560, 120, BLUE, at(u, .4, .3), 30); });
// 14 · body 37, they need 34
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t) + Z.thermo(560, 250, .55, { v: 37 }) + chip("37°", 560, 80, ART2, at(u, .1, .3), 26) + label(300, 250, 440, 200, "الجسم", ART2, at(u, .3, .5), 22); });
shot([14, 1], fly(W, [380, 470, 1.4], 1.8), function (u, d, t) { var g = .5 + .5 * Math.sin(t * 3); return pp() + manF(t) + '<circle cx="300" cy="405" r="' + f(36 + 6 * g) + '" fill="' + BLUE + '" opacity=".22"/>' + Z.thermo(560, 250, .55, { v: 37 }) + chip("37°", 560, 80, ART2, 1, 26) + Z.thermo(560, 560, .55, { v: 34, col: BLUE }) + chip("34°", 470, 470, BLUE, at(u, .6, .3), 26) + Z.line([[330, 410], [530, 560]], BLUE, 2); });
// 15 · the gap lets air flow round each one; like two hot plates moved apart
shot(15, still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { gap: 112 + 20 * at(u, .1, 1) }); }, { tr: "out" });
shot([15, 1], fly([320, 420, 1.0], [320, 460, 1.35], 1.8), function (u, d, t) { return pp() + pr(t, { gap: 132 }) + air(320, 330, 220, t, 1) + air(170, 340, 200, t + .3, .7) + air(470, 360, 200, t + .6, .7) + chip("هوا", 320, 300, BLUE, at(u, .6, .3)); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.plates(320, 470, .9, { apart: 0 }); }, { tr: "fade" });
shot([15, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.plates(320, 470, .9, { apart: at(u, .1, 1.2) }) + chip("يبردوا أسرع", 320, 180, BLUE, at(u, 1.2, .3)); });
// 16 · «طب والسباكة؟» — the veins
shot(16, still(320, 393, .95), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1 }) + q(320, 760, at(u, .2, .3), 110); }, { tr: "fade" });
shot([16, 1], still(320, 393, .95), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1 }) + chip("يمين", 130, 740, MUTEC, at(u, .1, .3)) + chip("شمال", 500, 740, ORANGE, at(u, .2, .3)) + chip("الفرق الحقيقي", 320, 70, ORANGE, at(u, .4, .3)); });
// 17 · right vein: straight into the big vein, on a slant
shot(17, fly([320, 393, .95], [250, 560, 1.5], 1.8), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiR: at(u, .2, .6) }) + label(254, 560, 140, 660, "الوريد اليمين", OLIVE, at(u, .8, .5), 22); });
shot([17, 1], fly([250, 560, 1.5], [270, 470, 1.8], 1.8), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiR: 1 }) + label(290, 300, 180, 380, "الوريد الكبير", BLUE, at(u, .6, .5), 20); });
shot([17, 2], still(270, 470, 1.8), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiR: 1, slant: 1 }) + chip("سكة مايلة", 200, 560, OLIVE, at(u, .2, .3), 20) + check(220, 610, .5, at(u, .5, .5), OLIVE); });
// 18 · left vein: into the kidney vein at a right angle
shot(18, fly([270, 470, 1.8], [440, 560, 1.4], 1.8), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiL: at(u, .2, .6) }) + label(444, 600, 540, 680, "الوريد الشمال", ORANGE, at(u, .9, .5), 20); });
shot([18, 1], fly([440, 560, 1.4], [450, 360, 2.0], 1.8), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiL: 1 }) + label(480, 300, 520, 250, "الكلية", OLIVE, at(u, 1.0, .5), 18); });
shot([18, 2], still(450, 360, 2.0), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiL: 1, angle: at(u, .1, .3) > .5 }); });
// 19 · the blood struggles out, like a kinked hose
shot(19, still(450, 380, 2.0), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiL: 1, angle: 1, back: at(u, .2, 1.5) }); });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hose(340, 420, 1.0, { kink: at(u, .1, .8) }) + chip("متني", 380, 600, ORANGE, at(u, .8, .3)); }, { tr: "fade" });
// 20 · about 90% of varicoceles are on the left
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dots(185, 260, 90, at(u, .1, 1.6)) + N(count(90, at(u, .1, 1.6)) + "%", 320, 200, 76, ORANGE); }, { tr: "fade" });
shot([20, 1], still(320, 470, 1.0), function (u, d, t) { return pp() + pr(t, { swell: at(u, .1, 1.2), flow: 1 }, 320, 520, 1.05) + chip("دوالي الخصية", 150, 330, PURP, at(u, .3, .3)); }, { tr: "fade" });
shot([20, 2], fly([320, 470, 1.0], [360, 440, 1.25], 1.8), function (u, d, t) { return pp() + pr(t, { swell: 1, flow: 1 }, 320, 520, 1.05) + chip("دوالي الخصية", 150, 330, PURP, 1) + label(420, 300, 540, 240, "منفوخة", PURP, at(u, .8, .5), 20); });
// 21 · cold pulls them up, heat lets them down
shot(21, still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { sac: 1 }) + Z.snow(110, 140, 1) + '<rect x="-100" y="-100" width="840" height="986" fill="url(#uvcold)" opacity=".5"/>'; }, { tr: "fade" });
shot([21, 1], still(320, 420, 1.0), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + pr(t, { sac: 1, crem: k }) + Z.snow(110, 140, 1) + arrowV(560, 520, 400, BLUE, at(u, .2, .4)) + label(330, 300, 500, 170, "عضلة صغيرة", ART2, at(u, 1.0, .5), 20); });
shot([21, 2], still(320, 420, 1.0), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + pr(t, { sac: 1, crem: 1 - k, relax: k }) + Z.sun(530, 140, 1) + arrowV(560, 420, 560, ORANGE, at(u, .2, .4)); });
// 22 · the myth: one lower means trouble? No, it's normal
shot(22, still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { sac: 1 }) + chip("مشكلة؟", 320, 110, MUTEC, at(u, .1, .3), 28); }, { tr: "fade" });
shot([22, 1], still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { sac: 1 }) + chip("مشكلة؟", 320, 110, MUTEC, 1, 28) + q(560, 330, at(u, .2, .3), 100); });
shot([22, 2], still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { sac: 1 }) + chip("مشكلة؟", 320, 110, MUTEC, 1, 28) + cross(320, 110, 1.1, at(u, 0, .5)) + chip("ده الطبيعي", 320, 690, OLIVE, at(u, .6, .3), 26) + check(470, 690, .6, at(u, .8, .5), OLIVE); });
// 23 · recap
var RECAP = [["مش بيتخبطوا", OLIVE], ["الحبل أطول", ORANGE], ["برّه عشان يبرد", BLUE]];
function recap(i, u) { var s = ""; for (var k = 0; k <= i; k++) s += chip(RECAP[k][0], 320, 590 + k * 60, RECAP[k][1], k === i ? at(u, 0, .3) : 1, 22) + check(150, 590 + k * 60, .45, k === i ? at(u, .2, .5) : 1, INK); return s; }
shot(23, still(320, 393, 1.0), function (u, d, t) { return pp() + pr(t, {}, 320, 360, .9); }, { tr: "fade" });
shot([23, 1], still(320, 393, 1.0), function (u, d, t) { return pp() + pr(t, {}, 320, 360, .9) + recap(0, u); });
shot([23, 2], still(320, 393, 1.0), function (u, d, t) { return pp() + pr(t, {}, 320, 360, .9) + recap(1, u); });
shot([23, 3], still(320, 393, 1.0), function (u, d, t) { return pp() + pr(t, {}, 320, 360, .9) + recap(2, u); });
// 24 · the Greek sculptors noticed it 2,000 years ago, but made the left bigger; really the right is bigger
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.statue(300, 380, .95); }, { tr: "fade" });
shot([24, 1], fly(W, [300, 260, 1.4], 1.8), function (u, d, t) { return pp() + Z.statue(300, 380, .95) + label(300, 200, 170, 120, "نحت إغريقي", OLIVE, at(u, .8, .5), 22); });
shot([24, 2], still(320, 393, 1.0), function (u, d, t) { return pp() + Z.statue(200, 420, .7, { tools: false }) + inset(470, 300, 130, marblePair(0, 0, 1.0, 1), at(u, .1, .4)) + chip("الشمال أوطى", 470, 470, OLIVE, at(u, .6, .3)) + check(470, 530, .6, at(u, .9, .5), OLIVE); }, { tr: "fade" });
shot([24, 3], still(320, 393, 1.0), function (u, d, t) { return pp() + Z.statue(200, 420, .7, { tools: false }) + inset(470, 300, 130, marblePair(0, 0, 1.0, 1), 1) + chip("+2000 سنة", 320, 90, ORANGE, at(u, .1, .3), 28); });
shot([24, 4], still(320, 393, 1.0), function (u, d, t) { return pp() + Z.statue(200, 420, .7, { tools: false }) + inset(470, 300, 130, marblePair(0, 0, 1.0, lerp(1, 1.22, at(u, .1, 1))), 1) + chip("الشمال أكبر؟", 470, 470, ORANGE, at(u, .6, .3)) + cross(470, 300, 1.2, at(u, 1.1, .5)); });
shot([24, 5], still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, {}) + label(250, 440, 120, 640, "اليمين أكبر", OLIVE, at(u, .3, .5), 24) + check(130, 560, .6, at(u, .7, .5), OLIVE); }, { tr: "fade" });
// 25 · check yourself every month; a lump, heaviness or sudden swelling: see a doctor
function calendar(x, y, k) { k = pop(k); if (k <= 0) return ""; var s = '<rect x="-62" y="-50" width="124" height="112" rx="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/><rect x="-62" y="-50" width="124" height="30" rx="8" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-34 -60 V-40 M34 -60 V-40" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
  for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) s += '<rect x="' + (-50 + c * 21) + '" y="' + (-12 + r * 22) + '" width="15" height="14" rx="2" fill="' + (r === 0 && c === 0 ? ORANGE : "#e8dfcb") + '"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', s + T("كل شهر", 0, 92, 24, ORANGE, 800)); }
var SIGNS = ["كتلة", "تقل", "ورم مفاجئ"];
function signs(n, u) { var s = '<rect x="70" y="40" width="500" height="120" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>'; for (var i = 0; i < 3; i++) { var x = 470 - i * 150, on = i < n ? (i === n - 1 ? at(u, .1, .5) : 1) : 0;
  s += '<rect x="' + x + '" y="85" width="30" height="30" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + (on > 0 ? '<path d="M' + (x + 6) + ' 101 l7 8 l14 -18" stroke="' + ORANGE + '" stroke-width="4" fill="none" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - on) + '"/>' : "") + T(SIGNS[i], x - 46, 110, 22, INK, 800); } return s; }
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t, { x: 260 }) + calendar(520, 300, at(u, .2, .3)); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t, { x: 260, face: { mouth: "neutral", brows: "worried" } }) + signs(1, u); });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t, { x: 260, face: { mouth: "neutral", brows: "worried" } }) + signs(u > 1 ? 3 : 2, u > 1 ? u - 1 : u); });
shot([25, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + PERSON.front({ x: 180, y: 420, s: 1.15, outfit: "casual", breath: (Math.sin(t * 2) + 1) / 2, face: { mouth: "neutral", brows: "worried", look: [.5, 0] }, head: { turn: .3 } }).svg +
    G("", PERSON.front({ x: 440, y: 420, s: 1.15, outfit: "doctor", breath: (Math.sin(t * 2 + 1) + 1) / 2, face: { mouth: "smile", look: [-.5, 0] }, head: { turn: -.3 } }).svg, at(u, 0, .6)) + signs(3, 9);
}, { tr: "fade" });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // the hook card art (608×660): line 0 a man walking + the pair in an inset, line 1 the pair with the left lower, line 2 knocking
  var s = Z.DEFS;
  if (li === 0) s += ground(t, 640) + manWalk(t, 200, 1.15, 640) + '<path d="M205 400 L380 300" stroke="' + ORANGE + '" stroke-width="2" stroke-dasharray="6 5"/>' + inset(440, 220, 150, Z.pair(0, 50, .62, { sac: 1, tags: 1, swing: sw(t) }), 1);
  else if (li === 1) s += Z.pair(304, 400, 1.15, { sac: 1, tags: 1, swing: sw(t) }) + meas(540, 384, 424, "أوطى", ORANGE, 1, 1);
  else s += Z.pair(304, 400, 1.15, { drop: 0, tags: 1, collide: Math.pow(Math.abs(Math.sin(t * 4.5)), 3) });
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.pair(90, 120, .34, { sac: 1, swing: sw(t) }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.pair(150, 170, .5, { tags: 0, swing: sw(t) }) + Z.veins(450, 150, .4, { flow: 1, angle: 1 }) +
    callout("1", 60, 60, ease(u / .3)) + callout("2", 240, 60, ease(u / .3 - .5)) + callout("3", 150, 260, ease(u / .3 - 1)) + callout("4", 540, 60, ease(u / .3 - 1.5));
};
