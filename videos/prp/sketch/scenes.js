window.CHUNKS = [[0.0, 0.6071], [0.0, 0.4545], [0.0, 0.4194], [0.0, 0.5806], [0.0, 0.3067, 0.7467], [0.0, 0.3793, 0.7069], [0.0, 0.3415, 0.5732], [0.0], [0.0, 0.3778], [0.0, 0.5], [0.0, 0.5088], [0.0, 0.4746], [0.0, 0.4667], [0.0, 0.3438], [0.0, 0.5079], [0.0, 0.1818, 0.7424], [0.0, 0.3165, 0.6076, 0.7089], [0.0, 0.5294], [0.0, 0.2881, 0.9492], [0.0, 0.561], [0.0, 0.2581, 0.5161], [0.0, 0.4865], [0.0, 0.3692, 0.6923], [0.0, 0.4, 0.6462], [0.0, 0.4881], [0.0], [0.0, 0.6304]];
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

// ── «حقن البلازما» — shots. Drawings in draw.js (PR.*, traced from real photos, see ../refs/SOURCES.md), people and hands
// from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part
// being talked about and back out. Calm life only on what the narrator talks about: she breathes and blinks, the rotor spins,
// platelets drift, plasma seeps, hairs sway.
var Z = PR, PC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var WOMAN = { hair: "long", fem: true }, WCOL = Object.assign({}, PERSON.colors, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" });
var GCOL = Object.assign({}, PERSON.colors, { skin: PC.GLOVE, skinD: PC.GLOVED, skinL: "#8fb4e2" });
var PLASC = "#b8902c", PLTC = "#7d5b93", REDC = "#8e1b22";
function blinkAt(t) { var p = (t % 3.9) / 3.9; return p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
// the woman, big: shoulders in a rose top, the kit's head breathing, swaying a little and blinking
function face(t, fc, turn, extra, cx, cy, s) {
  cx = cx || 300; cy = cy || 340; s = s || 7.5; var br = 3 * Math.sin(t * 1.6), e = fc.eyes == null ? 1 : fc.eyes;
  var F = Object.assign({}, fc, { eyes: e > .2 ? e * (1 - blinkAt(t)) : e });
  return '<path d="M' + (cx - 250) + ' 820 C' + (cx - 240) + ' ' + (cy + 250 + br) + ' ' + (cx - 120) + ' ' + (cy + 200 + br) + ' ' + cx + ' ' + (cy + 200 + br) + ' C' + (cx + 120) + ' ' + (cy + 200 + br) + ' ' + (cx + 240) + ' ' + (cy + 250 + br) + ' ' + (cx + 250) + ' 820 Z" fill="#d79b8e" stroke="#2a2016" stroke-width="2.4"/>' +
    '<path d="M' + (cx - 48) + ' ' + (cy + 150) + ' L' + (cx - 46) + ' ' + (cy + 215 + br) + ' Q' + cx + ' ' + (cy + 240 + br) + ' ' + (cx + 46) + ' ' + (cy + 215 + br) + ' L' + (cx + 48) + ' ' + (cy + 150) + ' Z" fill="#e0a98a" stroke="#2a2016" stroke-width="2.2"/>' +
    G('translate(0 ' + f(br * .5) + ')', PERSON.head([cx, cy], s, 1.5 * Math.sin(t * 1.1), { face: F, head: { turn: turn || 0 }, _of: WOMAN }, WCOL) + (extra || ""));
}
// the doctor's forearm in a coat sleeve coming in from off the panel, gloved hand at w
function gArm(w, from, ang, s) {
  var dx = w[0] - from[0], dy = w[1] - from[1], d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d, a = 30, b = 22, c0 = [w[0] - dx / d * 26, w[1] - dy / d * 26];
  var arm = [[from[0] + nx * a, from[1] + ny * a], [c0[0] + nx * b, c0[1] + ny * b], [c0[0] - nx * b, c0[1] - ny * b], [from[0] - nx * a, from[1] - ny * a]];
  var cuff = [[c0[0] + nx * (b + 2), c0[1] + ny * (b + 2)], [w[0] + nx * 17, w[1] + ny * 17], [w[0] - nx * 17, w[1] - ny * 17], [c0[0] - nx * (b + 2), c0[1] - ny * (b + 2)]];
  return Z.solid(arm, "#f6f4ee", 2.2) + Z.line([[from[0] + nx * 8, from[1] + ny * 8], [c0[0] + nx * 6, c0[1] + ny * 6]], "#d8d4c8", 2) + Z.solid(cuff, PC.GLOVE, 2) + PERSON.hand(w, ang, "relaxed", 1, s, GCOL);
}
function doctor(t, o) { o = o || {}; return PERSON.front(Object.assign({ x: 300, y: 480, s: 1.45, breath: .5 + .5 * Math.sin(t * 1.6), outfit: { base: "doctor", tie: false, hair: "long", fem: true },
  face: { mouth: "smile", look: [.6, -.2], eyes: 1 - blinkAt(t) }, head: { turn: .25, tilt: 2 * Math.sin(t * .9) } }, o)); }
function docTube(t, state) { var D = doctor(t, { arms: [{ rel: [-6, 76], bend: 1, hand: "relaxed" }, { rel: [40, -20], bend: 1, hand: "fist" }] });
  return Z.tube(D.joints.wr[1][0] + 2, D.joints.wr[1][1] - 36, .55, { state: state || "whole", rot: 6 + 2 * Math.sin(t) }) + D.svg; }
var CEN = [320, 470, 1.15];
function cen(t, o) { return Z.centrifuge(CEN[0], CEN[1], CEN[2], o); }
function tubes2(k) { return Z.tube(200, 420, 1.6, { state: k > .5 ? "spun" : "whole" }) + Z.tube(430, 420, 1.6, { state: "spun", glow: 1 }); }
// one tube that separates as it is talked about: k 0 whole → 1 spun
function sepTube(x, y, s, k) { return G("", Z.tube(x, y, s, { state: "whole" }), 1 - clamp(k)) + G("", Z.tube(x, y, s, { state: "spun", glow: 1 }), clamp(k)); }
function cal(x, y, n, k) {
  var o = '<g data-flat="1">';
  for (var i = 0; i < 3; i++) { var px = x + i * 180, kk = clamp(k * 3 - i); o += '<g opacity="' + f(.35 + .65 * (kk > 0 ? 1 : 0)) + '"><rect x="' + px + '" y="' + y + '" width="160" height="190" rx="10" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4"/><rect x="' + px + '" y="' + y + '" width="160" height="40" rx="10" fill="#bd552f"/>' +
    '<text x="' + (px + 80) + '" y="' + (y + 28) + '" text-anchor="middle" style="font:800 20px \'Noto Sans Arabic\';fill:#fff">شهر ' + ["1", "2", "3"][i] + '</text>';
    for (var d = 0; d < 20; d++) o += '<rect x="' + (px + 12 + (d % 5) * 28) + '" y="' + (y + 54 + Math.floor(d / 5) * 32) + '" width="22" height="24" rx="3" fill="' + (d == 7 && i < n && kk > .5 ? "#f2cf63" : "#ece3cf") + '" stroke="#2a2016" stroke-width="1"/>';
    o += '</g>'; }
  return o + '</g>';
}
function drop(x, y, s) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', '<path d="M0 -80 C-40 0 -60 40 -60 80 A60 60 0 0 0 60 80 C60 40 40 0 0 -80 Z" fill="#8e1b22" stroke="#2a2016" stroke-width="2.4"/><ellipse cx="-20" cy="60" rx="12" ry="20" fill="#fff" opacity=".4"/>'); }

// 3 · «طب الدكتورة بتعمل إيه بالدم ده؟» — the doctor holds the tube up
shot(3, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + docTube(t) + q(130, 240, at(u, .3, .3)); }, { tr: "fade" });
// 4 · she draws a tube or two, puts them in a machine that spins very fast: the centrifuge
shot(4, camPath([320, 393, 1], [[.1, 1.8, [300, 500, 1.3]]]), function (u, d, t) { return pp() + Z.armDraw({ fill: .25 + .6 * at(u, 0, d) }) + label(300, 470, 470, 640, "الوريد", BLUE, at(u, .4, .5), 24); });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cen(t, { lid: 1, tubes: 2, spin: 0 }) + Z.tube(lerp(200, 196, at(u, 0, 1)), lerp(120, 330, at(u, .1, 1.2)), .6, { state: "whole" }) + label(150, 470, 120, 690, "الأنابيب", ORANGE, at(u, .8, .5), 24); });
shot([4, 2], camPath([320, 393, 1], [[.1, 1.8, [290, 430, 1.4]]]), function (u, d, t) { var sp = at(u, .2, 1.2); return pp() + cen(t, { lid: 1 - at(u, 0, .6), tubes: 2, spin: t * 600 * sp, blur: sp, screen: "4000" }) + chip("الطرد المركزي", 320, 130, BLUE, at(u, .6, .3), 24); });
// 5 · like the washing machine on spin: the heavy goes out, the light stays in
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.washer(320, 400, 1.5, { spin: t * 500 }) + chip("الغسالة وهي بتعصر", 320, 70, OLIVE, at(u, .2, .3), 22); }, { tr: "fade" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cen(t, { lid: 0, tubes: 2, spin: t * 600, blur: 1, screen: "4000" }) + iconBox(510, 110, 220, Z.washer(0, 0, .55, { spin: t * 500 })) + chip("التقيل لبرة", 180, 110, ORANGE, at(u, .3, .3), 22); });
shot([5, 2], fly(W, [300, 430, 1.6], 1.8), function (u, d, t) { return pp() + cen(t, { lid: 0, tubes: 2, spin: t * 600, blur: 1, screen: "4000" }) + chip("الخفيف جوه", 320, 230, BLUE, at(u, 1.2, .3), 22); });
// 6 · after ten minutes the blood separates: red cells below, clear yellow plasma on top
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .3, 1.4); return pp() + sepTube(320, 420, 1.75, k) + chip("بعد 10 دقايق", 320, 70, ORANGE, at(u, 0, .3)); }, { tr: "fade" });
shot([6, 1], fly(W, [330, 530, 1.5], 1.8), function (u, d, t) { return pp() + sepTube(320, 420, 1.75, 1) + label(342, 560, 480, 660, "الكرات الحمرا", REDC, at(u, 1.0, .5), 24); });
shot([6, 2], fly([330, 530, 1.5], [330, 330, 1.5], 1.8), function (u, d, t) { return pp() + sepTube(320, 420, 1.75, 1) + label(342, 560, 480, 660, "الكرات الحمرا", REDC, 1, 24) + label(342, 300, 480, 220, "البلازما", PLASC, at(u, 1.0, .5), 26); });
// 7 · «طب إيه اللي مميز فيها؟»
shot(7, fly([330, 330, 1.5], W, 1.2), function (u, d, t) { return pp() + sepTube(320, 420, 1.75, 1) + q(140, 300, at(u, .2, .3)); });
// 8 · the platelets… the ones that seal a cut
shot(8, camPath([320, 400, 1], [[.2, 1.8, [290, 330, 1.5]]]), function (u, d, t) { return pp() + Z.field(320, 400, 280, { rbc: 12, plt: 12, wbc: 1 }) + label(280, 300, 130, 90, "صفيحة", PLTC, at(u, .6, .5), 26); }, { tr: "in" });
shot([8, 1], camPath(W, [[.4, 1.8, [320, 360, 1.3]]]), function (u, d, t) { return pp() + Z.wound({ plug: at(u, .2, 2.2) }) + label(320, 360, 500, 110, "الصفايح بتسد الجرح", PLTC, at(u, 1.4, .5), 22); }, { tr: "fade" });
// 9 · inside them: growth factors telling the cells «work, repair»
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.platelet(240, 300, 110, { act: at(u, .1, 1), seed: 4, release: at(u, .6, 1) }) + label(370, 380, 500, 560, "عوامل نمو", ORANGE, at(u, 1.0, .5), 26); }, { tr: "fade" });
shot([9, 1], camPath(W, [[.2, 1.8, [360, 520, 1.3]]]), function (u, d, t) { return pp() + Z.platelet(200, 230, 90, { act: 1, seed: 4, release: 1 }) + Z.fibroblast(380, 560, 1.0, { work: at(u, .4, 2) }) +
  chip("اشتغلي", 460, 380, ORANGE, at(u, .3, .3), 22) + chip("صلّحي", 520, 440, ORANGE, at(u, .9, .3), 22) + label(330, 560, 440, 720, "خلية بتصنع كولاجين", OLIVE, at(u, 1.6, .5), 22); });
// 10 · she takes only that part, with several times the platelets of your normal blood
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, 1.4); return pp() + Z.tube(240, 430, 1.6, { state: "prp", left: lerp(1, .4, k) }) + Z.syringe(262, 160, 1.0, 28 - 90, { fill: lerp(.05, .6, k) }) + chip("الجزء ده بس", 470, 640, PLASC, at(u, .5, .3), 22); }, { tr: "fade" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.field(170, 330, 130, { rbc: 10, plt: 3 }) + Z.field(470, 330, 130, { rbc: 0, plt: Math.round(4 + 26 * at(u, .3, 1.2)) }) +
  chip("دم عادي", 170, 510, MUTE, at(u, 0, .3)) + chip("البلازما الغنية", 470, 510, ORANGE, at(u, .3, .3)) + chip("أضعاف", 320, 640, ORANGE, at(u, 1.2, .3), 30); });
// 11 · on the face: fine needles, or a pen of tiny needles
shot(11, camPath(W, [[.3, 1.8, [360, 400, 1.5]]]), function (u, d, t) { var pk = at(u, .4, 1.4), dots = [[340, 400], [360, 420], [330, 430], [372, 395], [350, 380]].slice(0, Math.round(5 * pk)).map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#c0392b" opacity=".7"/>'; }).join("");
  return pp() + face(t, { eyes: .05 }, -.2, dots) + Z.syringe(372 + 6 * Math.sin(t * 3), 410, 1.0, -28, { fill: .7, push: .3 * pk }) + gArm([540 + 6 * Math.sin(t * 3), 340], [700, 240], 3.4, 2.6); }, { tr: "fade" });
shot([11, 1], fly([360, 400, 1.5], [300, 230, 1.6], 1.8), function (u, d, t) { return pp() + face(t, { eyes: .05 }, -.2) + Z.mpen(250 + 8 * Math.sin(t * 4), 236, .62, -40, { on: 1 }) + label(250, 236, 120, 110, "جهاز إبر", BLUE, at(u, 1.2, .5), 22); });
// 12 · the cells make more collagen, the skin smoother, scars fade
shot(12, camPath(W, [[.2, 1.8, [300, 330, 1.3]]]), function (u, d, t) { return pp() + Z.skin(300, 400, 1.0, { collagen: .25, needles: at(u, 0, .8), plasma: at(u, .6, 1), line: 1 }) + label(120, 300, 110, 110, "البلازما", PLASC, at(u, 1.2, .5), 24); }, { tr: "in" });
shot([12, 1], fly([300, 330, 1.3], W, 1.8), function (u, d, t) { var k = at(u, .2, 2.2); return pp() + Z.skin(300, 400, 1.0, { collagen: lerp(.25, 1, k), line: lerp(1, .15, k), work: k }) + label(200, 470, 120, 690, "كولاجين", OLIVE, at(u, .6, .5), 26) + chip("أنعم", 520, 110, BLUE, at(u, 1.4, .3), 24); });
// 13 · «طب والشعر؟» — her hair, then the head from above
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + face(t, { eyes: 1, look: [0, -1], brows: "raised", mouth: "neutral" }, 0) + q(540, 160, at(u, .2, .3)); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scalpTop(320, 420, 1.45, { thin: .8 }); }, { tr: "fade" });
// 14 · the link-in-bio hook over the scalp, then back to the hair
function scalpS(t, o) { return Z.scalpTop(320, 420, 1.45, Object.assign({ thin: .8 }, o || {})); }
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(scalpS(t), u, { phase: "in" }); });
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(scalpS(t), u, { phase: "out" }); });
// 15 · she injects the scalp in small points close together where the hair is thin
shot([15, 1], camPath(W, [[.2, 1.8, [320, 330, 1.35]]]), function (u, d, t) { var k = at(u, .2, 2.4); return pp() + scalpS(t, { dots: k }) + Z.syringe(340, lerp(150, 400, k), .95, -30, { fill: .6 - .3 * k }); });
shot([15, 2], still(320, 330, 1.35), function (u, d, t) { return pp() + scalpS(t, { dots: 1 }) + label(320, 300, 470, 150, "الحتة الخفيفة", ORANGE, at(u, .2, .5), 22); });
// 16 · plasma reaches the follicle, like fertilizer to a root: it strengthens it and lengthens the growth phase
shot(16, camPath(W, [[.2, 1.8, [340, 520, 1.4]]]), function (u, d, t) { return pp() + Z.follicle(320, 420, 1.3, { state: "weak", plasma: at(u, .3, 1.2) }) + label(330, 560, 160, 700, "البُصيلة", ORANGE, at(u, 1.2, .5), 26); }, { tr: "in" });
shot([16, 1], still(340, 520, 1.4), function (u, d, t) { return pp() + Z.follicle(320, 420, 1.3, { state: "weak", plasma: 1 }) + iconBox(450, 380, 200, Z.seedling(0, -10, .6, {}), at(u, 0, 1)); });
shot([16, 2], fly([340, 520, 1.4], W, 1.8), function (u, d, t) { var k = at(u, .2, 2); return pp() + Z.follicle(320, 420, 1.3, { state: "weak", plasma: 1 - k * .5, grow: k }) + chip("بتقوى", 320, 90, OLIVE, at(u, .8, .3), 24); });
shot([16, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.follicle(320, 420, 1.3, { state: "weak", plasma: .5, grow: 1 }) + chip("فترة نمو أطول", 320, 90, BLUE, at(u, 0, .3), 24); });
// 17 · not right away: about three sessions, a month apart
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scalpTop(320, 420, 1.45, { thin: .8, grow: 0 }) + chip("مش على طول", 320, 90, ORANGE, at(u, .3, .3), 24); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cal(50, 300, 3, at(u, .1, 1.8)) + Z.syringe(200, 200, .9, 0, { fill: .7 }) + N("3", 320, 640, 90, ORANGE); });
// 18 · the myth: plasma grows hair on any bald spot. No.
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + face(t, { eyes: 1, look: [.6, -.6], brows: "raised", mouth: "smile" }, .2); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.follicle(320, 430, 1.25, { state: "dead" }) + label(345, 400, 520, 250, "حتة صلعا", MUTE, at(u, .3, .5), 22); }, { tr: "fade" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.follicle(320, 430, 1.25, { state: "dead" }) + label(345, 400, 520, 250, "حتة صلعا", MUTE, 1, 22) + cross(320, 640, 1.6, at(u, 0, .5)); });
// 19 · if the follicle is dead, nothing can wake it
shot(19, camPath(W, [[.1, 1.8, [340, 380, 1.5]]]), function (u, d, t) { return pp() + Z.follicle(320, 430, 1.25, { state: "dead" }) + label(345, 400, 500, 230, "البُصيلة ماتت", ORANGE, at(u, .8, .5), 22); });
// 20 · allergy is rare… but redness and bruising for a few days
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + face(t, { eyes: 1, mouth: "smile" }, 0) + check(520, 160, .9, at(u, .3, .6), OLIVE); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + face(t, { eyes: 1, mouth: "smile" }, 0) + check(520, 160, .9, 1, OLIVE) + chip("حساسية نادرة", 320, 90, BLUE, at(u, 0, .3), 24); });
shot([20, 2], camPath(W, [[.2, 1.8, [300, 410, 1.4]]]), function (u, d, t) { var k = at(u, .1, 1.2);
  return pp() + face(t, { eyes: 1, brows: "worried", mouth: "frown" }, 0, '<ellipse cx="360" cy="400" rx="60" ry="44" fill="url(#prred)" opacity="' + f(k) + '"/><ellipse cx="240" cy="410" rx="46" ry="36" fill="url(#prbruise)" opacity="' + f(k) + '"/>') +
    label(360, 400, 500, 560, "احمرار", "#c0392b", at(u, 1.2, .5), 22) + label(240, 410, 130, 560, "زرقان", "#6b4a7a", at(u, 1.6, .5), 22); });
// 21 · a clean clinic and a specialist; infections happened in places that weren't sterile
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.sterilePack(320, 330, 1.3, 0) + chip("معقمة ومقفولة", 320, 470, OLIVE, at(u, .3, .3)) + check(320, 580, 1, at(u, .6, .6), OLIVE); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.syringe(150, 400, 1.0, 0, { fill: .3, col: "#9a7b5c" }) + Z.germs(330, 400, 1.5 * at(u, 0, 1) + .01) + chip("مش معقمة", 320, 560, ORANGE, at(u, .5, .3)) + cross(320, 660, 1, at(u, 1.0, .5)); });
// 22 · a blood problem, or blood thinners: ask your doctor first
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + drop(320, 330, 1.6 + .04 * Math.sin(t * 2)) + chip("مشكلة في الدم", 320, 620, REDC, at(u, .2, .3)); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.blister(320, 340, 1.8) + chip("دوا سيولة", 320, 560, ORANGE, at(u, .1, .3)); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + doctor(t, { face: { mouth: "smile", look: [0, 0], eyes: 1 - blinkAt(t) }, arms: [{ rel: [-6, 76], bend: 1, hand: "relaxed" }, { rel: [56, 30], bend: 1, hand: "point" }] }).svg + chip("اسألي دكتورتك", 320, 70, OLIVE, at(u, .1, .3), 24); });
// 23 · the recap
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sepTube(320, 420, 1.75, at(u, .2, 1.2)) + chip("يتفصل", 320, 70, BLUE, at(u, .1, .3), 24); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.field(320, 400, 260, { rbc: 0, plt: Math.round(6 + 30 * at(u, 0, 1.2)) }) + chip("تتركّز", 320, 70, ORANGE, at(u, .1, .3), 24); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skin(320, 230, .7, { collagen: 1, line: .15 }) + Z.follicle(320, 590, .72, { state: "healthy" }) + chip("جلدك وشعرك", 320, 410, OLIVE, at(u, .3, .3), 22); });
// 24 · the oddest: platelets are not whole cells, but pieces of a giant cell in the bone marrow
shot(24, camPath([320, 300, 1.4], [[.2, 1.8, [320, 393, 1]]]), function (u, d, t) { return pp() + Z.megakaryocyte() + label(470, 200, 520, 60, "صفيحة", PLTC, at(u, .3, .5), 22); }, { tr: "out" });
shot([24, 1], camPath(W, [[.2, 1.8, [320, 470, 1.3]]]), function (u, d, t) { return pp() + Z.megakaryocyte() + label(320, 470, 480, 680, "خلية عملاقة", "#6c3f93", at(u, .5, .5), 24) + chip("نخاع العضم", 160, 700, OLIVE, at(u, 1.2, .3), 22); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS;
  if (li === 0) { var k = ease(clamp(t / 2.2)); s += G('translate(-16 -30) scale(1.05)', face(t, { eyes: 1.25, brows: "raised", mouth: "o", look: [.6, 0] }, .15) + Z.syringe(lerp(470, 395, k), lerp(380, 420, k), .72, -24, { fill: .8, col: PC.BLOOD }) + gArm([lerp(640, 560, k), lerp(320, 350, k)], [720, 250], 3.5, 2.6)); }
  else s += G('translate(-16 -30) scale(1.05)', face(t, { eyes: 1, brows: "raised", mouth: "smile", look: [.5, .2] }, .15)) + Z.tube(520, 420, .9, { state: "spun", glow: 1, rot: 10 });
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.tube(90, 150, .32, { state: "spun", glow: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.tube(70, 150, .65, { state: "whole" }) + Z.centrifuge(210, 160, .32, { lid: 0, spin: t * 600, blur: 1, tubes: 2 }) + Z.tube(360, 150, .65, { state: "spun", glow: 1 }) +
    Z.follicle(500, 150, .42, { state: "healthy" }) +
    callout("1", 70, 40, ease(u / .3)) + callout("2", 210, 40, ease(u / .3 - .5)) + callout("3", 360, 40, ease(u / .3 - 1)) + callout("4", 500, 40, ease(u / .3 - 1.5));
};
