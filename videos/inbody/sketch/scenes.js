window.CHUNKS = [[0.0, 0.4722], [0.0, 0.6341], [0.0, 0.4545], [0.0, 0.4194], [0.0, 0.5714], [0.0, 0.2059, 0.5, 0.8088], [0.0, 0.4464, 0.7679], [0.0, 0.375, 0.6562], [0.0, 0.5], [0.0, 0.5556], [0.0, 0.5652], [0.0, 0.4, 0.6909], [0.0, 0.2333, 0.5, 0.75], [0.0, 0.2653, 0.5918], [0.0, 0.403, 0.5672, 0.7463], [0.0, 0.4118, 0.8039], [0.0, 0.4706], [0.0, 0.5], [0.0, 0.2405, 0.481, 0.6835], [0.0, 0.2766, 0.6596], [0.0, 0.241, 0.3976, 0.7349], [0.0, 0.1735, 0.3367, 0.5408, 0.6735, 0.8776], [0.0, 0.3556, 0.6667], [0.0, 0.6034], [0.0, 0.1974, 0.4868, 0.7105], [0.0, 0.2192, 0.3973, 0.589, 0.8082], [0.0, 0.5], [0.0, 0.6304]];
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

// ── «إزاي جهاز الإن بودي بيعرف جواك؟» — shots. Drawings in draw.js (IB.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move (the user's rule): the frame holds dead still on one drawing for a line or two, then flies
// (eased, ~1.8 s) in onto the part being talked about and later back out. The life is in the drawing: he breathes,
// the current runs, the screen glows, the water sways.
var Z = IB, C = Z.C;
function pp() { return paper() + Z.DEFS; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .4, sz, "#fbf8f1", 800)); }

// ── the gym scene (opening, the plates, the grips) ──
var MS = 1.38, MX = 190, MY = 720, MWR = Z.onMachine(0, 0, 1, {}).wr;
var WIDE = [320, 393, 1], SCR = [452, 352, 2.7], FEET = [320, 640, 2.3], HAND = [MX + (MWR[0] + 18) * MS, MY + (MWR[1] + 6) * MS, 3.1];
function gymScene(o) { return pp() + Z.gym(640, 786, 660, { mx: 330 }) + Z.kettlebell(60, 700, .9) + Z.kettlebell(110, 706, 1, "#2c2f33") + Z.waterBottle(585, 712, .85, { level: .8 }) + Z.onMachine(MX, MY, MS, o || {}).svg; }
// ── the body from the front (water, the current's path, the segments) ──
var BW = [320, 380, 1.45], BJ = Z.bodyFront(0, 0, 1, {}).J;
function bj(p) { return [BW[0] + p[0] * BW[2], BW[1] + p[1] * BW[2]]; }
function body(o) { return pp() + Z.bodyFront(BW[0], BW[1], BW[2], o || {}).svg; }
var ARM = bj(BJ.el[0]), LEG = bj(BJ.knee[0]), CHEST = bj([0, BJ.sh[0][1] + 40]);

// 4 · «طب الجهاز بيعمل إيه وإنت واقف عليه؟» — the gym, he stands on it, a question mark over the machine
shot(4, still(WIDE[0], WIDE[1], 1), function (u, d, t) { return gymScene({ screen: "body", k: 1 }) + G('', T("؟", 520, 230, 120, ORANGE, 800), at(u, .2, .4)); });
shot([4, 1], fly(WIDE, [330, 520, 1.5], 1.8), function (u, d, t) { return gymScene({ screen: "body", k: 1 }); });
// 5 · metal plates under the feet and in the grips, sending a current too weak to feel
shot(5, fly([330, 520, 1.5], FEET, 1.8), function (u, d, t) { return gymScene({ screen: "body", glow: .3 + .3 * Math.sin(t * 3) }); }, { tr: "in" });
shot([5, 1], still(FEET[0], FEET[1], FEET[2]), function (u, d, t) { return gymScene({ screen: "body", glow: .5 + .3 * Math.sin(t * 3) }) + label(262, 672, 220, 600, "ألواح معدن", BLUE, at(u, .1, .5), 12); });
shot([5, 2], fly(FEET, HAND, 1.8), function (u, d, t) { return gymScene({ screen: "body", glow: .5 + .4 * Math.sin(t * 3) }); });
shot([5, 3], still(HAND[0], HAND[1], HAND[2]), function (u, d, t) { return gymScene({ screen: "body", glow: .5 + .4 * Math.sin(t * 3) }) + label(HAND[0] + 8, HAND[1] - 30, HAND[0] - 70, HAND[1] - 70, "كهربا ضعيفة", ORANGE, at(u, .1, .5), 10); });
// 6 · that's why you go barefoot: the current has to touch your skin
function feetClose(o) { return pp() + Z.onMachine(-40, 700, 3.6, Object.assign({ screen: "body" }, o || {})).svg; }
shot(6, still(320, 420, 1), function (u, d, t) { return feetClose({ glow: .4 + .3 * Math.sin(t * 3) }) + chip("حافي", 470, 150, ORANGE, at(u, .3, .3), 26); }, { tr: "fade" });
shot([6, 1], still(320, 420, 1), function (u, d, t) { var s = ""; for (var i = 0; i < 6; i++) { var p = (t * .8 + i / 6) % 1; s += Z.spark(250 + i * 50, 655 - p * 80, 8, 1 - p); }
  return feetClose({ glow: .7 + .3 * Math.sin(t * 3) }) + s + chip("الكهربا تلمس الجلد", 360, 150, BLUE, at(u, .1, .3), 22) + check(560, 150, .7, at(u, .4, .5), OLIVE); });
// 7 · current runs through salty water, and you are mostly salty water
shot(7, still(BW[0], 393, 1), function (u, d, t) { return body({ water: .62 * at(u, .2, 2.2) }); });
shot([7, 1], fly([BW[0], 393, 1], [CHEST[0], CHEST[1] + 60, 1.8], 1.8), function (u, d, t) { return body({ water: .62 }) + chip("مية + أملاح", 320, 120, BLUE, at(u, .4, .3), 24); });
// 8 · muscle is about three quarters water: the current gets through fast
shot(8, still(320, 393, 1), function (u, d, t) { return pp() + Z.muscleBlock(350, 390, 1.0, { water: at(u, .1, .8), cur: at(u, .8, .5) }) + label(230, 330, 150, 170, "عضلة", C.MUS, at(u, .2, .5), 22); }, { tr: "fade" });
shot([8, 1], fly([320, 393, 1], [250, 400, 1.5], 1.8), function (u, d, t) { return pp() + Z.muscleBlock(350, 390, 1.0, { water: 1, cur: 1 }) + label(230, 330, 150, 170, "عضلة", C.MUS, 1, 22) + chip("75% مية", 300, 560, BLUE, at(u, .6, .3), 22); });
// 9 · fat is almost dry: the current gets stuck in it
shot(9, still(320, 393, 1), function (u, d, t) { return pp() + Z.fatTissue(320, 393, 1, { w: 640, h: 786, cur: at(u, .4, .5) }); }, { tr: "fade" });
shot([9, 1], fly([320, 393, 1], [200, 300, 1.5], 1.8), function (u, d, t) { return pp() + Z.fatTissue(320, 393, 1, { w: 640, h: 786, cur: 1 }) + chip("مية قليلة", 200, 420, ORANGE, at(u, .5, .3), 22); });
// 10 · like a car on asphalt and a car stuck in sand
shot(10, still(320, 393, 1), function (u, d, t) { return pp() + Z.carRoads(320, 300, 1) + check(560, 190, .8, at(u, .4, .5), OLIVE); }, { tr: "fade" });
shot([10, 1], fly([320, 393, 1], [320, 520, 1.5], 1.8), function (u, d, t) { return pp() + Z.carRoads(320, 300, 1) + check(560, 190, .8, 1, OLIVE) + cross(560, 470, .8, at(u, .8, .5)); });
// 11 · the machine measures how much the current slowed, hand to foot
shot(11, still(BW[0], 393, 1), function (u, d, t) { return body({ path: ["ra", "tr", "rl"], k: at(u, .2, 2.2), ghost: .9 }); }, { tr: "fade" });
shot([11, 1], still(BW[0], 393, 1), function (u, d, t) { return body({ path: ["ra", "tr", "rl"], k: 1, ghost: .9 }) + label(bj(BJ.wr[0])[0], bj(BJ.wr[0])[1], 120, 610, "من إيدك", BLUE, at(u, .1, .5), 22) + label(bj(BJ.ankle[0])[0], bj(BJ.ankle[0])[1], 150, 720, "لرجلك", BLUE, at(u, .6, .5), 22); });
// 12 · the link in the bio (the shared hook), over the current's path
function pathScene(t) { return body({ path: ["ra", "tr", "rl"], k: 1, ghost: .9 }); }
shot(12, still(BW[0], 393, 1), function (u, d, t) { return LINKHOOK.frame(pathScene(t), u, { phase: "in" }); });
// 13 · back to the machine: why a number for each arm and leg?
shot(13, still(BW[0], 393, 1), function (u, d, t) { return LINKHOOK.frame(pathScene(t), u, { phase: "out" }); });
shot([13, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.screenFront(320, 380, 1.15, { k: 1 }) + T("؟", 320, 700, 90, ORANGE, 800); }, { tr: "fade" });
// 14 · it keeps switching the path: right arm, left arm, the legs, the trunk
var ROUTES = [["ra", "tr", "rl"], ["la", "trl", "ll"], ["rl", "ll"], ["ra", "la"]];
shot(14, still(BW[0], 393, 1), function (u, d, t) { var i = Math.min(3, Math.floor(u / Math.max(.8, d / 4))); return body({ path: ROUTES[i], k: 1, ghost: .9 }) + chip("سكة " + (i + 1), 520, 120, BLUE, 1, 22); }, { tr: "fade" });
// 15 · so it knows your right arm has more muscle than the left
shot(15, still(BW[0], 393, 1), function (u, d, t) { return body({ seg: at(u, 0, .6) }) + chip("الدراع اليمين 3.6", 160, 160, "#c0544a", at(u, .5, .3), 20) + chip("الشمال 3.3", 500, 160, "#d9766a", at(u, .9, .3), 20); }, { tr: "fade" });
shot([15, 1], fly([BW[0], 393, 1], [ARM[0] + 40, ARM[1], 1.8], 1.8), function (u, d, t) { return body({ seg: 1 }) + chip("الدراع اليمين 3.6", 160, 160, "#c0544a", 1, 20) + chip("الشمال 3.3", 500, 160, "#d9766a", 1, 20); });
// 16 · is that water inside the cells or outside them?
shot(16, still(320, 393, 1), function (u, d, t) { return pp() + Z.cellsField(320, 393, 1.15, { mode: "none" }) + T("جوه؟", 200, 120, 44, BLUE, 800) + T("برا؟", 460, 120, 44, BLUE, 800); }, { tr: "fade" });
// 17 · a cell is a balloon full of water, and its skin blocks the slow current
shot(17, fly([320, 393, 1], [320, 393, 1.6], 1.8), function (u, d, t) { return pp() + Z.cellsField(320, 393, 1.15, { mode: "none" }); });
shot([17, 1], still(320, 393, 1.6), function (u, d, t) { return pp() + Z.cellsField(320, 393, 1.15, { mode: "none" }) + label(320, 365, 240, 260, "بالونة مية", OLIVE, at(u, .1, .5), 14) + label(375, 393, 420, 300, "الغشا", ORANGE, at(u, .6, .5), 14); });
// 18 · slow waves go round, fast ones go through: the difference is the water inside
shot(18, fly([320, 393, 1.6], [320, 393, 1], 1.8), function (u, d, t) { return pp() + Z.cellsField(320, 393, 1.15, { mode: "slow", k: at(u, .3, 2) }) + chip("بطيئة", 140, 110, ORANGE, at(u, .3, .3), 22); });
shot([18, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.cellsField(320, 393, 1.15, { mode: "both", k: 1, k2: at(u, .1, 1.6) }) + chip("بطيئة", 140, 110, ORANGE, 1, 22) + chip("سريعة", 500, 690, BLUE, at(u, .1, .3), 22); });
shot([18, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.cellsField(320, 393, 1.15, { mode: "both", k: 1, k2: 1 }) + chip("الفرق = المية اللي جوه", 320, 690, BLUE, at(u, .1, .3), 22); });
// 19 · so the machine really measures one thing: water
shot(19, still(320, 393, 1), function (u, d, t) { return pp() + Z.screenFront(320, 340, 1.15, { show: "water", k: 1 }) + chip("بيقيس المية بس", 320, 680, BLUE, at(u, .5, .3), 26); }, { tr: "fade" });
// 20 · from water: the fat-free weight; subtracted from the scale… the rest is written as fat
shot(20, still(320, 393, 1), function (u, d, t) { return pp() + Z.stackChart(280, 430, 1.1, { k: 1 + Math.floor(at(u, .2, 1.6) * 1.99), brace: u > 1.4 }); }, { tr: "fade" });
shot([20, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.stackChart(280, 430, 1.1, { k: 3, brace: 1 }) + chip("الباقي = دهون", 320, 110, ORANGE, at(u, .2, .3), 24); });
// 21 · drink a bottle first: the scale feels it, the current doesn't, it's still in your stomach… so it counts as fat
shot(21, still(320, 393, 1), function (u, d, t) { return pp() + Z.stomach(330, 400, 1.8, { level: .2 + .55 * at(u, .2, 2) }) + Z.waterBottle(130, 650, 1.3, { level: .8 - .5 * at(u, .2, 2), rot: -20 }); }, { tr: "fade" });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.stomach(330, 400, 1.8, { level: .75 }) + Z.waterBottle(130, 650, 1.3, { level: .3, rot: -20 }) + Z.lcdNum(480, 130, 1, "+1.0 kg", ORANGE) + chip("الميزان حس", 480, 220, OLIVE, at(u, .2, .3), 20); });
shot([21, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.stomach(330, 400, 1.8, { level: .75 }) + Z.lcdNum(480, 130, 1, "+1.0 kg", ORANGE) + chip("الكهربا لأ", 480, 220, BLUE, at(u, .1, .3), 20) + cross(600, 220, .5, at(u, .3, .4)) + label(330, 420, 140, 300, "لسه في المعدة", BLUE, at(u, .6, .5), 22); });
shot([21, 3], still(320, 393, 1), function (u, d, t) { return pp() + Z.stackChart(280, 430, 1.1, { k: 3, brace: 1 }) + chip("+1 kg دهون؟!", 320, 110, ORANGE, at(u, .1, .3), 24); }, { tr: "fade" });
// 22 · many think the number is as exact as a scale. No.
shot(22, still(320, 393, 1), function (u, d, t) { var j = Math.floor(t * 3); return pp() + Z.screenFront(320, 360, 1.15, { vals: { mus: 34.2 + (j % 3) * .4, fat: 18.6 + ((j + 1) % 3) * .5, wat: 44.1 - (j % 2) * .6 }, k: 1 }) + cross(320, 690, 1.2, at(u, 1, .5)); }, { tr: "fade" });
// 23 · food, water and training shift it: measure in the morning, before eating
function plate() { var g = '<ellipse rx="52" ry="20" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><ellipse rx="36" ry="12" fill="none" stroke="#d6ccb5" stroke-width="1.6"/><ellipse cx="-12" cy="-6" rx="16" ry="9" fill="#d9a441" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="14" cy="-4" rx="14" ry="8" fill="#7d8f45" stroke="' + INK + '" stroke-width="1.6"/>'; return g; }
function sunrise(t) { var s = '<path d="M-60 20 H60" stroke="' + INK + '" stroke-width="3"/><path d="M-34 20 A34 34 0 0 1 34 20 Z" fill="#e9b949" stroke="' + INK + '" stroke-width="2.4"/>'; for (var r = 0; r < 7; r++) { var a = Math.PI + r * Math.PI / 6; s += '<path d="M' + f(Math.cos(a) * 44) + ' ' + f(20 + Math.sin(a) * 44) + ' L' + f(Math.cos(a) * 56) + ' ' + f(20 + Math.sin(a) * 56) + '" stroke="#c9962a" stroke-width="4" stroke-linecap="round"/>'; } return s; }
shot(23, still(320, 393, 1), function (u, d, t) { return pp() + iconBox(130, 250, 170, plate(), at(u, .1, .3)) + iconBox(320, 250, 170, Z.waterBottle(0, 60, .8, { level: .8 }), at(u, .5, .3)) + iconBox(510, 250, 170, Z.dumbbell(-36, 0, 1.3, 54), at(u, .9, .3)) +
  G('', T("بيغيّروا الرقم", 320, 420, 34, ORANGE, 800), at(u, 1.3, .3)); }, { tr: "fade" });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return pp() + iconBox(130, 250, 170, plate()) + iconBox(320, 250, 170, Z.waterBottle(0, 60, .8, { level: .8 })) + iconBox(510, 250, 170, Z.dumbbell(-36, 0, 1.3, 54)) + cross(130, 250, 1, at(u, .1, .4)) +
  iconBox(320, 560, 220, sunrise(t), at(u, .3, .3)) + chip("الصبح على الريق", 320, 720, OLIVE, at(u, .6, .3), 24) + check(470, 720, .7, at(u, .9, .5), OLIVE); });
// 24 · in short: current, runs through water, sticks in fat, and from water it works out the rest
var STEPS = [["كهربا", BLUE], ["تجري في المية", BLUE], ["تتزنق في الدهن", ORANGE], ["يحسب الباقي", OLIVE]];
shot(24, still(BW[0], 393, 1), function (u, d, t) { var n = Math.min(4, 1 + Math.floor(u / Math.max(.7, d / 4))), s = body({ path: ["ra", "tr", "rl"], k: 1, ghost: .9 });
  for (var i = 0; i < n; i++) s += chip(STEPS[i][0], i % 2 ? 500 : 140, 150 + i * 150, STEPS[i][1], i === n - 1 ? at(u - i * Math.max(.7, d / 4), 0, .3) : 1, 20); return s; }, { tr: "out" });
// 25 · oddest: the trunk is half your weight, but only a tenth of the resistance
shot(25, still(BW[0], 393, 1), function (u, d, t) { return body({ seg: .9 }) + chip("الوسط = 50% من وزنك", 320, 110, BLUE, at(u, .2, .3), 22); }, { tr: "fade" });
shot([25, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.tube(80, 220, 1, 480, 26, { cur: 1, speed: .25 }) + Z.tube(220, 520, 1, 200, 120, { cur: 1, speed: 1 }) + chip("دراع: رفيع وطويل", 320, 140, ORANGE, at(u, .1, .3), 22) + chip("وسط: عريض وقصير", 320, 700, BLUE, at(u, .4, .3), 22); }, { tr: "fade" });
shot([25, 2], fly([320, 393, 1], [320, 520, 1.4], 1.8), function (u, d, t) { return pp() + Z.tube(80, 220, 1, 480, 26, { cur: 1, speed: .25 }) + Z.tube(220, 520, 1, 200, 120, { cur: 1, speed: 1 }) + chip("وسط: عريض وقصير", 320, 700, BLUE, 1, 22) + chip("10% بس من التعطيل", 320, 330, ORANGE, at(u, .6, .3), 22); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the gym and the man on the machine. line 1: the screen with muscle and fat, a thigh cut. line 2: fat it never saw
  var s = Z.DEFS;
  if (li === 0) s += '<g transform="translate(-16 -63) scale(1)">' + Z.gym(640, 786, 660, { mx: 330 }) + Z.kettlebell(60, 700, .9) + Z.kettlebell(110, 706, 1, "#2c2f33") + Z.waterBottle(585, 712, .85, { level: .8 }) + Z.onMachine(MX, MY, MS, { screen: "body", k: 1, glow: .25 + .25 * Math.sin(t * 3) }).svg + '</g>';
  else if (li === 1) { var k = clamp((t - LN[1].start) / 1.6); s += Z.screenFront(304, 190, .95, { k: k }) + Z.thighCut(304, 500, .85, { cur: .8 }) + '<g>' + label(240, 460, 90, 600, "عضل", C.MUS, 1, 24) + label(420, 560, 520, 630, "دهون", "#a77a12", 1, 24) + '</g>'; }
  else s += Z.fatTissue(304, 330, 1, { w: 608, h: 660, r: 54 }) + Z.eyeCross(304, 320, 1.4 + .05 * Math.sin(t * 2)) + chip("ولا جرام", 304, 600, ORANGE, clamp((t - LN[2].start) / .3), 28);
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.grip(88, 30, 3.2, 90 + 6 * Math.sin(t * 2), { glow: .5 + .4 * Math.sin(t * 4) }).svg; };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.onMachine(20, 268, .9, { screen: "body", glow: .4 }).svg + Z.muscleBlock(470, 80, .32, { cur: 1 }) + Z.fatTissue(470, 210, .5, { w: 220, h: 120, r: 26 }) +
    callout("1", 60, 250, ease(u / .3)) + callout("2", 250, 120, ease(u / .3 - .5)) + callout("3", 360, 60, ease(u / .3 - 1)) + callout("4", 360, 210, ease(u / .3 - 1.5));
};
