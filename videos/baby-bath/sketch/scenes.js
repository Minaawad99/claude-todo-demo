window.CHUNKS = [[0.0, 0.5128], [0.0, 0.5], [0.0, 0.449], [0.0, 0.4194], [0.0, 0.5758], [0.0, 0.5667, 0.8], [0.0, 0.439, 0.7561], [0.0, 0.5918], [0.0, 0.5088, 0.6491], [0.0, 0.4074], [0.0, 0.371, 0.6129], [0.0, 0.5079], [0.0, 0.4828], [0.0, 0.5714], [0.0, 0.7209], [0.0, 0.64], [0.0, 0.3448, 0.6897], [0.0, 0.5833], [0.0, 0.2593, 0.5556, 0.7407], [0.0, 0.4032, 0.6129], [0.0, 0.4737], [0.0, 0.1882, 0.5412, 0.5882], [0.0, 0.5714, 0.8393], [0.0, 0.1923, 0.4231, 0.6154, 0.7949], [0.0, 0.2632, 0.6, 0.8211], [0.0, 0.5263], [0.0, 0.6304]];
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

// ── «ليه البيبي بيصرّخ في البانيو؟» — shots. Drawings in draw.js (BB.*, traced from real photos, see ../refs/SOURCES.md);
// the baby (PERSON.baby) and the mother come from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a
// drawing, then an eased ~1.8 s fly onto the part being talked about and back out. Life: the baby breathes, cries and
// kicks, the water ripples, vapour and heat rise, the water pours.
var Z = BB, BC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function box(x, y, w, h, inner) { var id = "bx" + x + "_" + y; return '<g transform="translate(' + f(x) + ' ' + f(y) + ')"><clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="#2a2016" stroke-width="2.4"/></g>'; }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function numBox(x, y, txt, sub, col, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; col = col || ORANGE;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="-76" y="-56" width="152" height="112" rx="10" fill="#fbf8f1" stroke="' + col + '" stroke-width="3"/>' + N(txt, 0, 14, 54, col) + (sub ? T(sub, 0, 44, 17, INK, 700) : "")); }
function measure(x, y0, y1, txt, k) { k = clamp(k); if (k <= 0) return ""; var ym = lerp(y1, y0, k);
  return Z.line([[x, y1], [x, ym]], ORANGE, 2.6) + Z.line([[x - 12, y1], [x + 12, y1]], ORANGE, 2.6) + (k > .95 ? Z.line([[x - 12, y0], [x + 12, y0]], ORANGE, 2.6) : "") + chip(txt, x + 70, (y0 + y1) / 2, ORANGE, at(k, .8, .2)); }
// the baby lying in the tub: o.baby goes to PERSON.baby; o.cloth k crossfades the washcloth in
function bath(t, o) { o = o || {}; var b = Object.assign({ face: "cry", arms: .2, kick: .6 }, o.baby || {});
  if (o.clothK != null && o.clothK < 1) { var A = Z.babyInTub(o.x || 300, o.y || 540, o.s || .9, Object.assign({}, o, { baby: Object.assign({}, b, { cloth: 0 }) })), B = Z.babyInTub(o.x || 300, o.y || 540, o.s || .9, Object.assign({}, o, { baby: Object.assign({}, b, { cloth: 1 }) }));
    return { svg: G("", A.svg, 1 - o.clothK) + G("", B.svg, o.clothK), T: B.T, b: B.b }; }
  return Z.babyInTub(o.x || 300, o.y || 540, o.s || .9, Object.assign({}, o, { baby: b })); }
// the mother lowering the crying baby into the tub (the hook); dip 0..1 how far he is down
function lowering(t, dip, face, arms) { var T1 = Z.tub(270, 580, .78, {}), y = T1.wy - 70 + 40 * dip, B1 = PERSON.baby({ x: 190, y: y, s: .33, face: face || "cry", arms: arms == null ? .45 : arms, kick: 1, rot: 8 });
  return T1.back + T1.water + Z.motherAt([B1.joints.back[0] + 10, B1.joints.back[1] + 6], 1.25).svg + B1.svg + T1.front; }
function feetFirst(t, k) { var T12 = Z.tub(250, 600, .8, {}), B12 = PERSON.baby({ x: 190, y: T12.wy - 40 + 30 * k, s: .34, face: "calm", rot: 38, kick: .4 });
  return { svg: T12.back + Z.motherAt([B12.joints.nape[0] + 6, B12.joints.nape[1] + 4], 1.2, { arms: [{ sh: -24, el: 22, hand: "flat" }, { sh: -40, el: 20, hand: "open" }] }).svg + B12.svg + T12.water + T12.front, b: B12 }; }

// 4 · «طب لو المية دافية، هو بيبرد منين؟»
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { var B = bath(t); return pp() + B.svg + label(170, B.T.wy + 30, 130, 700, "دافية", OLIVE, at(u, .2, .5), 24) + q(540, 200, at(u, .6, .3)); });
// 5 · five centimetres of water, for safety
shot(5, camPath([320, 393, 1], [[.2, 1.8, [300, 500, 1.35]]]), function (u, d, t) { var B = bath(t); return pp() + B.svg; }, { tr: "in" });
shot([5, 1], still(300, 500, 1.35), function (u, d, t) { var B = bath(t); return pp() + B.svg + measure(110, B.T.wy, B.T.floor, "5 سم", at(u, 0, .8)); });
shot([5, 2], fly([300, 500, 1.35], W, 1.8), function (u, d, t) { var B = bath(t); return pp() + B.svg + measure(110, B.T.wy, B.T.floor, "5 سم", 1) + chip("عشان الأمان", 320, 160, OLIVE, at(u, .3, .3)) + check(470, 160, .7, at(u, .6, .5), OLIVE); });
// 6 · the upper half stays wet, out in the air
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { var B = bath(t); return pp() + B.svg + G("", '<rect x="60" y="' + f(B.T.wy - 150) + '" width="520" height="150" fill="#7fb0cf" opacity=".12"/>', at(u, .2, .6)) + label(B.b.joints.chest[0], B.b.joints.chest[1] - 10, 440, 180, "فوق المية", BLUE, at(u, .4, .5), 24); });
shot([6, 1], fly(W, [380, 470, 1.6], 1.8), function (u, d, t) { var B = bath(t, { baby: { face: "cry", arms: .2, wet: 1 } }); return pp() + B.svg + label(B.b.joints.belly[0], B.b.joints.belly[1] - 6, 330, 330, "مبلول", BLUE, at(u, 1.2, .5), 24); });
shot([6, 2], fly([380, 470, 1.6], W, 1.8), function (u, d, t) { var B = bath(t, { baby: { face: "cry", arms: .2, wet: 1 } }); return pp() + B.svg + Z.coldAir(40, 250, 600, 420, at(u, .2, .8)) + chip("الهوا", 520, 200, BLUE, at(u, .6, .3)); });
// 7 · the skin in section: the water film evaporates and takes heat with it
shot(7, still(320, 430, 1.05), function (u, d, t) { return pp() + Z.skinCut(320, 470, 1.05, { evap: at(u, .3, 1) }) + label(140, 412, 120, 660, "مية على الجلد", BLUE, at(u, .2, .5), 22) + label(560, 560, 520, 720, "الجلد", OLIVE, at(u, .6, .5), 22) + label(260, 330, 170, 150, "بخار", MUTE, at(u, 1.2, .5), 22); }, { tr: "in" });
shot([7, 1], fly([320, 430, 1.05], [360, 330, 1.5], 1.8), function (u, d, t) { return pp() + Z.skinCut(320, 470, 1.05, { evap: 1 }) + label(470, 300, 500, 170, "حرارة", ORANGE, at(u, .6, .5), 24); });
// 8 · like stepping out of the shower wet and shivering before the towel
var W8 = function (t, sh) { return PERSON.front({ x: 270, y: 430, s: 1.45, breath: .5 + .5 * Math.sin(t * 2), outfit: { base: "womanCasual", colors: { shirt: "#e9d6c3", shirtD: "#c9b29c" } }, arms: sh ? [{ rel: [46, 52], bend: -1, hand: "fist" }, { rel: [-46, 52], bend: 1, hand: "fist" }] : [{ rel: [20, 130], bend: -1, hand: "relaxed" }, { rel: [-20, 130], bend: 1, hand: "relaxed" }], face: { eyes: 1, brows: sh ? "worried" : "neutral", mouth: sh ? "frown" : "neutral" }, legs: "stand" }).svg; };
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.shower(60, 70, 1.3, { on: 1 }) + G('translate(' + f(Math.sin(t * 40) * .0) + ' 0)', W8(t, 0)) + Z.drops(200, 150, 340, 420, 14) + Z.towelRail(520, 260, 1.0); }, { tr: "out" });
shot([8, 1], fly(W, [280, 300, 1.5], 1.8), function (u, d, t) { var j = Math.sin(t * 46) * 1.6; return pp() + Z.shower(60, 70, 1.3, { on: 0 }) + G('translate(' + f(j) + ' 0)', W8(t, 1)) + Z.drops(200, 150, 340, 420, 14) + Z.shiver(270, 230, 120) + Z.towelRail(520, 260, 1.0); });
shot([8, 2], fly([280, 300, 1.5], W, 1.8), function (u, d, t) { var j = Math.sin(t * 46) * 1.6; return pp() + Z.shower(60, 70, 1.3, { on: 0 }) + G('translate(' + f(j) + ' 0)', W8(t, 1)) + Z.drops(200, 150, 340, 420, 14) + Z.shiver(270, 230, 120) + Z.towelRail(520, 260, 1.0) + label(520, 360, 520, 600, "الفوطة", OLIVE, at(u, .8, .5), 24); });
// 9 · «طب وليه هو بيبرد أسرع مننا؟»
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.baby({ x: 220, y: 470, s: .42, face: "calm", wet: 1, kick: .5 }).svg + q(540, 220, at(u, .4, .3)); }, { tr: "fade" });
// 10 · his skin, for his weight, is three times ours: heat escapes faster
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.baby({ x: 220, y: 470, s: .42, face: "calm", wet: 1, kick: .5 }).svg + label(300, 380, 180, 200, "الجلد", OLIVE, at(u, .3, .5), 24); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.baby({ x: 220, y: 470, s: .42, face: "calm", wet: 1, kick: .5 }).svg + numBox(480, 170, "×3", "جلد لكل كيلو", ORANGE, at(u, 0, 1)); });
shot([10, 2], fly(W, [330, 420, 1.3], 1.8), function (u, d, t) { return pp() + PERSON.baby({ x: 220, y: 470, s: .42, face: "cry", wet: 1, kick: .8 }).svg + numBox(480, 170, "×3", "جلد لكل كيلو", ORANGE, 1) + Z.heatOut(330, 420, 150, 9, 60); });
// 11 · the link-in-bio hook over the bath; 12 · back to the bath
function hookScene(t) { return bath(t, { baby: { face: "calm", arms: .1 } }).svg; }
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(t), u, { phase: "in" }); });
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(t), u, { phase: "out" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hookScene(t) + q(540, 200, at(u, .2, .3)); });
// 13 · soak a washcloth and lay it on his chest and belly
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bath(t, { baby: { face: "cry", arms: .2 } }).svg + G('translate(' + f(lerp(500, 0, at(u, .2, 1))) + ' ' + f(lerp(-300, 0, at(u, .2, 1))) + ')', "") + chip("فوطة", 470, 180, OLIVE, at(u, .3, .3)); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { var B = bath(t, { clothK: at(u, 0, .8), baby: { face: "cry", arms: .1 } }); return pp() + B.svg + label(B.b.joints.belly[0], B.b.joints.belly[1] - 10, 200, 170, "على صدره وبطنه", ORANGE, at(u, .8, .5), 22); });
// 14 · pour warm water over it, away from his face
shot(14, fly(W, [330, 400, 1.2], 1.8), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1 } }); return pp() + B.svg + Z.jug(400, 210, 1.0, -48 * at(u, .1, .6), { pour: at(u, .6, .4), to: [B.b.joints.chest[0] - 40, B.b.joints.chest[1] - 10] }); });
shot([14, 1], still(330, 400, 1.2), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1 } }); return pp() + B.svg + Z.jug(400, 210, 1.0, -48, { pour: 1, to: [B.b.joints.chest[0] - 40, B.b.joints.chest[1] - 10] }) + Z.cross(B.b.joints.head[0], B.b.joints.head[1] - 120, .7, at(u, .2, .5)) + chip("بعيد عن وشه", 470, 150, ORANGE, at(u, .4, .3), 20); });
// 15 · the cloth cuts the evaporation and he feels covered
shot(15, fly([330, 400, 1.2], W, 1.8), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1 } }); return pp() + B.svg + label(B.b.joints.belly[0], B.b.joints.belly[1] - 10, 200, 170, "فوطة دافية", ORANGE, at(u, .4, .5), 24) + Z.cross(470, 200, .6, at(u, 1.0, .5)) + T("بخر", 470, 270, 26, BLUE, 800); });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1 } }); return pp() + B.svg + chip("متغطي", 470, 200, OLIVE, at(u, .2, .3)) + check(470, 270, .8, at(u, .4, .5), OLIVE); });
// 16 · just like a blanket; many babies calm down
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1, arms: 0, kick: .2 } }); return pp() + B.svg + G("", box(400, 40, 210, 150, Z.blanket(105, 75, .62)), at(u, .1, .4)); });
shot([16, 1], fly(W, [400, 450, 1.5], 1.8), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1, arms: 0, kick: .1 } }); return pp() + B.svg + box(400, 40, 210, 150, Z.blanket(105, 75, .62)) + chip("بيسكت", 470, 300, OLIVE, at(u, 1.4, .3)); });
shot([16, 2], fly([400, 450, 1.5], W, 1.8), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1, arms: 0, kick: .1 } }); return pp() + B.svg + box(400, 40, 210, 150, Z.blanket(105, 75, .62)) + check(140, 160, .9, at(u, .3, .5), OLIVE); });
// 17 · «طب ليه دراعاته بتطير أول ما تنزّليه؟»
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + lowering(t, at(u, .1, 1.4), "cry", .2 + .6 * at(u, .8, .4)) + q(110, 180, at(u, .5, .3)); }, { tr: "fade" });
// 18 · the Moro reflex: the head tips back suddenly, he feels he is falling, flings his arms out and screams
function moro(t, k, tilt) { return PERSON.baby({ x: 200, y: 520, s: .44, face: "cry", arms: k, tilt: tilt, kick: .8 }); }
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + moro(t, .2, 0).svg + chip("رد فعل مورو", 320, 150, ORANGE, at(u, .2, .3), 26); }, { tr: "fade" });
shot([18, 1], fly(W, [480, 520, 1.5], 1.8), function (u, d, t) { var k = at(u, .3, .6); return pp() + moro(t, .2, 16 * k).svg + G("", '<path d="M560 470 A70 70 0 0 1 600 570" fill="none" stroke="' + BLUE + '" stroke-width="4"/>' + Z.arrow([596, 556], [600, 574], BLUE, 4, 14), k) + label(560, 600, 480, 700, "مالت لورا", BLUE, at(u, 1.0, .5), 22); });
shot([18, 2], fly([480, 520, 1.5], W, 1.8), function (u, d, t) { return pp() + moro(t, .2 + .5 * at(u, .2, .6), 16).svg + chip("بيحس إنه بيقع", 320, 150, BLUE, at(u, .3, .3)); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { var B = moro(t, at(u, 0, .4), 16); return pp() + B.svg + label(B.joints.chest[0] + 40, B.joints.chest[1] - 160, 300, 110, "دراعاته بتطير", ORANGE, at(u, .3, .5), 24); });
// 19 · lower him slowly, feet first, a hand under the head and neck
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + feetFirst(t, at(u, 0, d + 2)).svg + chip("بالراحة", 470, 150, OLIVE, at(u, .3, .3)); }, { tr: "fade" });
shot([19, 1], fly(W, [200, 560, 1.5], 1.8), function (u, d, t) { var F = feetFirst(t, .5 + .2 * at(u, 0, 2)); return pp() + F.svg + label(F.b.joints.toe[0], F.b.joints.toe[1], 140, 720, "رجليه الأول", OLIVE, at(u, 1.0, .5), 24); });
shot([19, 2], fly([200, 560, 1.5], [400, 440, 1.4], 1.8), function (u, d, t) { var F = feetFirst(t, .75); return pp() + F.svg + label(F.b.joints.nape[0], F.b.joints.nape[1], 420, 160, "سانده راسه", ORANGE, at(u, 1.0, .5), 24); });
// 20 · keep a hand on him the whole bath, never leave him, not for a second
shot(20, fly([400, 440, 1.4], W, 1.8), function (u, d, t) { return pp() + feetFirst(t, .85).svg; });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + feetFirst(t, .85).svg + chip("ولا ثانية", 320, 150, ORANGE, at(u, .2, .3), 26) + check(460, 150, .8, at(u, .5, .5), ORANGE); });
// 21 · the myth: hotter water. No: it can burn his skin
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.thermo(320, 420, 1.0, lerp(37, 46, at(u, .3, d)), {}) + Z.steam(320, 170, 140, 4); }, { tr: "fade" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.thermo(320, 420, 1.0, 46, { mark: 46, markC: ORANGE }) + Z.steam(320, 170, 140, 4) + cross(320, 140, 1.3, at(u, 0, .4)); });
shot([21, 3], fly(W, [300, 450, 1.2], 1.8), function (u, d, t) { return pp() + Z.thermo(320, 420, 1.0, 46, { mark: 46, markC: ORANGE }) + Z.steam(320, 170, 140, 4) + cross(320, 140, 1.3, 1) + chip("تلسع جلده", 470, 520, ORANGE, at(u, .5, .3)); });
// 22 · about 37 degrees, tested with the elbow, not the hand
function elbowBox() { var T13 = Z.tub(0, 0, .5, {}), M13 = Z.mother(0, 0, .9, { arms: [{ sh: -10, el: 110, hand: "relaxed" }, { sh: -50, el: 40 }] }), E13 = M13.joints.elbow;
  return T13.back + '<g transform="translate(' + f(-E13[0]) + ' ' + f(-E13[1] + T13.wy + 4) + ')">' + M13.svg + '</g>' + T13.water + T13.front; }
shot(22, fly([300, 450, 1.2], W, 1.8), function (u, d, t) { return pp() + Z.thermo(200, 420, 1.0, lerp(46, 37, at(u, 0, 1.2)), { mark: 37 }) + chip("37°", 200, 720, OLIVE, at(u, 1.2, .3), 26) + check(200, 150, 1, at(u, 1.4, .5), OLIVE); });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.thermo(200, 420, 1.0, 37, { mark: 37 }) + chip("37°", 200, 720, OLIVE, 1, 26) + check(200, 150, 1, 1, OLIVE) + G("", box(360, 300, 240, 260, '<g transform="translate(120 140) scale(1.2)">' + elbowBox() + '</g>'), at(u, .1, .4)) + label(480, 440, 480, 620, "كوعك", OLIVE, at(u, .5, .5), 24); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.thermo(200, 420, 1.0, 37, { mark: 37 }) + chip("37°", 200, 720, OLIVE, 1, 26) + check(200, 150, 1, 1, OLIVE) + box(360, 300, 240, 260, '<g transform="translate(120 140) scale(1.2)">' + elbowBox() + '</g>') + label(480, 440, 480, 620, "كوعك", OLIVE, 1, 24) + chip("مش إيدك", 480, 220, ORANGE, at(u, .1, .3)); });
// 23 · bottom line, four points, ticked off over the calm baby in his tub
var TIPS = [["مية قليلة ودافية", BLUE], ["فوطة على صدره", OLIVE], ["نزول بالراحة", OLIVE], ["إيدك ماتسيبهوش", ORANGE]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 340, 80 + k * 58, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 21) + check(140, 80 + k * 58, .45, k === i ? at(u0, .2, .5) : 1, INK); return s; }
function calmBath(t) { return bath(t, { y: 600, baby: { face: "calm", cloth: 1, arms: 0, kick: .2 } }).svg; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calmBath(t); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calmBath(t) + tips(0, u); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calmBath(t) + tips(1, u); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calmBath(t) + tips(2, u); });
shot([23, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calmBath(t) + tips(3, u); });
// 24 · the oddest: a newborn can't shiver; he burns brown fat to make heat
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.baby({ x: 220, y: 480, s: .42, face: "calm", kick: .3 }).svg + chip("مابيترعشش", 320, 150, BLUE, at(u, .3, .3), 26); }, { tr: "fade" });
shot([24, 2], fly(W, [420, 520, 1.4], 1.8), function (u, d, t) { var B = PERSON.baby({ x: 220, y: 480, s: .42, face: "calm", kick: .3, fat: at(u, .2, 1) }); return pp() + B.svg; });
shot([24, 3], fly([420, 520, 1.4], W, 1.8), function (u, d, t) { var B = PERSON.baby({ x: 220, y: 480, s: .42, face: "calm", kick: .3, fat: 1 }); return pp() + B.svg + label(B.joints.back[0], B.joints.back[1] - 20, 420, 680, "الدهن البني", "#8a4f26", at(u, .3, .5), 26) + Z.heatOut(330, 430, 150, 7, 50); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // the hook card: line 0 the mother lowering the screaming baby; line 1 her hand in the water, ✓; line 2 the air above
  var s = Z.DEFS, l = LN[li], u = t - l.start, out;
  if (li === 0) out = lowering(t, ((t * .35) % 1), "cry", .45);
  else if (li === 1) { var T2 = Z.tub(250, 560, .86, {}); out = T2.back + Z.motherAt([250, T2.wy + 14], 1.45, { arms: [{ sh: -30, el: 8, hand: "flat" }, { sh: -60, el: 60, hand: "relaxed" }], face: { eyes: .9, mouth: "smile" } }).svg + T2.water + T2.front + check(110, 190, 1, at(u, .5, .5), OLIVE); }
  else { var B = bath(t, { baby: { face: "cry", arms: .3, kick: 1 } }); out = B.svg + Z.coldAir(40, 250, 600, 420, at(u, .2, .8)) + T("الهوا", 520, 200, 30, BLUE, 800); }
  return s + '<g transform="translate(-16 -60) scale(1)">' + out + '</g>';
};
SCENE.bumper = function (u, t) { return Z.DEFS + G('translate(90 120) scale(.26)', Z.tub(0, 0, 1, {}).back + Z.tub(0, 0, 1, {}).water + Z.tub(0, 0, 1, {}).front) + G('translate(90 108)', PERSON.baby({ x: -10, y: 0, s: .09, face: "cry", arms: .3 }).svg); };
SCENE.outro = function (svg, u, t) {
  var B = Z.babyInTub(300, 130, .4, { baby: { face: "calm", cloth: 1, kick: .2 } });
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + B.svg + Z.coldAir(150, 20, 450, 60, .7) +
    callout("1", 120, 40, ease(u / .3)) + callout("2", 300, 120, ease(u / .3 - .5)) + callout("3", 470, 120, ease(u / .3 - 1)) + callout("4", 300, 250, ease(u / .3 - 1.5));
};
