window.CHUNKS = [[0.0, 0.5897], [0.0], [0.0, 0.5652], [0.0, 0.1884, 0.5217, 0.7101], [0.0], [0.0, 0.2, 0.6182], [0.0, 0.2, 0.4333, 0.75], [0.0, 0.197, 0.5455, 0.7576, 0.9242], [0.0, 0.4138], [0.0, 0.1765, 0.3922, 0.6471], [0.0, 0.3696, 0.6522], [0.0, 0.2558, 0.6047], [0.0, 0.5217], [0.0, 0.2237, 0.4342, 0.6053, 0.8421], [0.0, 0.1892, 0.5676], [0.0, 0.5], [0.0, 0.5652], [0.0, 0.5, 0.7115], [0.0, 0.3134, 0.4478, 0.7164], [0.0, 0.2963, 0.6296], [0.0, 0.2, 0.3889, 0.5222, 0.7111, 0.8667], [0.0, 0.4, 0.58], [0.0, 0.1702, 0.4574, 0.5, 0.6702, 0.8617], [0.0, 0.1376, 0.3211, 0.4312, 0.5596, 0.7706], [0.0, 0.2152, 0.443, 0.6076, 0.8101], [0.0], [0.0, 0.1596, 0.3191, 0.5, 0.8191]];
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

// ── «أفنجرز دومزداي» — shots. Drawings in draw.js + draw2.js (DS.*, traced from real photos, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» hold-then-fly. The life is in the drawing: stones pulse, dust
// blows, lightning crackles, the man breathes, the timeline keeps branching.
var Z = DS, ZC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function bg(col) { return '<rect x="-2000" y="-2000" width="4640" height="4800" fill="' + col + '"/>'; }
function space() { return bg("#120e1e") + '<rect width="640" height="786" fill="url(#dsspace)"/>' + Z.stars(140, 3); }
function rays(cx, cy, col, n, op) { var o = "", t = window.__t * .05; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + t; o += '<path d="M' + cx + ' ' + cy + ' L' + f(cx + Math.cos(a) * 900) + ' ' + f(cy + Math.sin(a) * 900) + ' L' + f(cx + Math.cos(a + 3.14 / n) * 900) + ' ' + f(cy + Math.sin(a + 3.14 / n) * 900) + 'Z" fill="' + col + '" opacity="' + (op || .08) + '"/>'; } return o; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.8"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz, col) { return G("", T("؟", x, y, sz || 150, col || ORANGE, 800), clamp(k == null ? 1 : k)); }
function flash(k) { return k > 0 ? '<rect x="-2000" y="-2000" width="4640" height="4800" fill="#fff6dc" opacity="' + f(k) + '"/>' : ""; }

// the hero pieces
function helmetScene(o) { o = o || {}; return bg("#241a14") + rays(320, 360, "#ffcf8a", 18, .06) + Z.helmet(320, 360, 1.25, Object.assign({ damage: 1, glow: .6 + .4 * Math.sin(window.__t * 3), smoke: 1, sparks: 1 }, o)); }
function gauntletScene(lit, snap) { return space() + Z.gauntlet(320, 380, 1.05, { lit: lit, snap: snap || 0 }); }
function crowdScene(k, arm, flashK, gone) { return bg("#e9d7b8") + '<path d="M-200 700 L840 700 L840 1000 L-200 1000 Z" fill="#cdb48c"/>' + Z.crowd(770, .82, { n: 5, gone: gone || [1, 3], k: k }) +
  (arm > 0 ? '<g transform="translate(' + f(500 + (1 - arm) * 300) + ' ' + f(170 - (1 - arm) * 200) + ') rotate(-40) translate(-500 -170)">' + Z.snapArm(500, 170, .4) + '</g>' : "") + flash(flashK || 0); }
function tony(o) { o = o || {}; var m = Z.suitMan(300, 740, 1.2, { damage: o.damage == null ? .6 : o.damage, arms: o.raise ? [{ rel: [-26, 124], bend: 1, hand: "relaxed" }, { rel: [70 * o.raise - 26 * (1 - o.raise), -110 * o.raise + 124 * (1 - o.raise)], bend: -1, hand: "fist" }] : [{ rel: [-26, 124], bend: 1, hand: "relaxed" }, { rel: [26, 124], bend: -1, hand: "relaxed" }] }), w = m.joints.wr[1];
  return bg("#2a2420") + '<path d="M-200 700 Q160 660 320 690 T840 680 L840 1000 L-200 1000 Z" fill="#3a302a" stroke="' + INK + '" stroke-width="2"/>' + m.svg +
    (o.raise ? Z.glowDot(w[0], w[1] - 20, 150 * (o.snap || .4), 'dsglowo', .8) + Z.gauntlet(w[0], w[1] - 30, .17, { lit: 1, snap: o.snap || 0 }) : "") + flash(o.flash || 0); }
function lokiScene() { return bg("#14202a") + Z.glowDot(420, 300, 260, 'dsglowb', .3 + .1 * Math.sin(window.__t * 2)) + Z.loki(300, 740, 1.15); }
function clapScene(stamp, chair) { return bg("#e9dcc2") + Z.directorChair(500, 740, .9, { name: "KANG", torn: chair == null ? 1 : chair }) + Z.clapper(270, 330, .95, { stamp: stamp, rot: -6 }); }
function doomScene(o) { o = o || {}; return bg("#132016") + Z.castle(560) + '<rect x="-2000" y="560" width="4640" height="2000" fill="#0e160f"/>' + Z.doomFull(320, 760, 1.25, Object.assign({ lightning: 1 }, o)); }
function cribScene() { return bg("#e9dcc2") + '<path d="M380 0 L640 0 L640 560 L470 560 Q430 300 380 0 Z" fill="#2a2016" opacity="' + f(.22 + .05 * Math.sin(window.__t * 1.4)) + '"/>' + Z.crib(300, 640, 1) + Z.steelHand(460, 430 + 3 * Math.sin(window.__t * 1.6), 1.25, -6); }
function multiScene(t) { return space() + Z.universe(120, 170, 90, ["#9ad0ff", "#2f62c8"], t) + Z.universe(540, 220, 80, ["#ffd09a", "#d0662f"], t, { glow: 'dsglowo' }) + Z.universe(110, 640, 80, ["#b6ffb0", "#2f9a4a"], t, { glow: 'dsglowg' }) + Z.universe(540, 640, 90, ["#e0b6ff", "#7a3fc8"], t) +
  Z.doomFull(320, 740, 1.05, { lightning: 1, arms: [{ rel: [-110, -40], bend: 1, hand: "open" }, { rel: [110, -40], bend: -1, hand: "open" }] }); }
function splitScene(t) { return bg("#0f1a12") + rays(320, 393, "#7dff8a", 16, .07) + Z.splitFace(320, 380, .95, {}); }

// 4 · «طب الحكاية بدأت منين؟» — the empty glove in space
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gauntletScene(0) + q(540, 200, at(u, .2, .3)); }, { tr: "out" });
// 5 · six stones gather in one glove: they light one after the other
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gauntletScene(at(u, .1, 1.4)) + chip("6", 110, 140, ORANGE, at(u, .2, .3), 34); });
shot([5, 1], fly(W, [330, 300, 1.55], 1.8), function (u, d, t) { return pp() + gauntletScene(1) + label(300, 250, 140, 120, "أحجار اللانهاية", ORANGE, at(u, 1.0, .5), 24); });
shot([5, 2], fly([330, 300, 1.55], W, 1.8), function (u, d, t) { return pp() + gauntletScene(1) + label(420, 520, 500, 680, "قفاز واحد", OLIVE, at(u, .6, .5), 24); });
// 6 · Thanos puts it on and snaps: half of everyone turns to dust
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + crowdScene(1, at(u, 0, 1.1), 0, []); }, { tr: "in" });
shot([6, 1], camPath(W, [[.2, 1.2, [430, 300, 1.4]]]), function (u, d, t) { var fl = u < .5 ? 0 : Math.max(0, 1 - (u - .5) / .5); return pp() + crowdScene(1, 1, .6 * fl, []); });
shot([6, 2], fly([430, 300, 1.4], W, 1.6), function (u, d, t) { return pp() + crowdScene(1 - at(u, 0, 2.2), 1, 0); });
shot([6, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + crowdScene(.05, 1, 0) + chip("النص", 320, 120, ORANGE, at(u, .1, .3), 28); });
// 7 · five years later, Tony snaps too: everyone comes back, and he dies
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tony({}) + chip("5 سنين", 320, 110, ORANGE, at(u, .1, .3), 28); }, { tr: "out" });
shot([7, 1], fly(W, [300, 300, 1.45], 1.8), function (u, d, t) { return pp() + tony({}) + label(300, 330, 470, 200, "توني ستارك", BLUE, at(u, .9, .5), 24); });
shot([7, 2], fly([300, 300, 1.45], W, 1.6), function (u, d, t) { var r = at(u, 0, .9), sn = at(u, .9, .3); return pp() + tony({ raise: r, snap: sn, flash: u > 1.1 ? Math.max(0, .7 - (u - 1.1) * 1.4) : 0 }); });
shot([7, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + crowdScene(at(u, 0, 1.2), 0, 0) + check(560, 120, .9, at(u, .6, .5), OLIVE); }, { tr: "in" });
shot([7, 4], camPath([320, 360, 1], [[.1, 2, [320, 340, 1.3]]]), function (u, d, t) { return pp() + helmetScene({ glow: Math.max(0, 1 - at(u, .2, 1.4)), sparks: 0 }); });
// 8 · «طب إيه اللي بوّظ الدنيا تاني؟»
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + space() + Z.timelineTree(320, 760, t, .15) + q(320, 330, at(u, .1, .3), 190); }, { tr: "out" });
// 9 · Loki escapes with a stone; time cracks into endless branches
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + lokiScene(); }, { tr: "in" });
shot([9, 1], fly(W, [400, 360, 1.6], 1.8), function (u, d, t) { return pp() + lokiScene() + label(430, 400, 520, 200, "حجر", "#4a8ad0", at(u, 1.0, .5), 24); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + space() + Z.timelineTree(320, 760, t, at(u, 0, 2.5)); }, { tr: "in" });
shot([9, 3], fly(W, [320, 300, 1.35], 2), function (u, d, t) { return pp() + space() + Z.timelineTree(320, 760, t, 1) + chip("∞", 320, 110, ORANGE, at(u, .2, .3), 40); });
// 10 · like a broken mirror: every shard its own world
shot(10, fly([320, 390, 1.0], [320, 390, 1.15], 2.5), function (u, d, t) { return pp() + bg("#e9dcc2") + Z.mirror(320, 390, 1); }, { tr: "in" });
shot([10, 1], fly([320, 390, 1.15], [250, 330, 1.9], 1.8), function (u, d, t) { return pp() + bg("#e9dcc2") + Z.mirror(320, 390, 1) + label(250, 330, 140, 160, "دنيا", ORANGE, at(u, 1.2, .5), 22); });
// 11 · two universes crash and both are wiped out
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + space() + Z.collide(320, 390, at(u, 0, 2.2) * .9, t); }, { tr: "in" });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, 1.2); return pp() + space() + G("", Z.collide(320, 390, 1, t), 1 - k) + flash(Math.max(0, .8 - u)) + cross(320, 390, 2.2, at(u, .5, .6)); });
// 12 · «طب مين اللي ورا ده كله؟» — a shadow behind the cracks
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + space() + G("", Z.doomFull(320, 760, 1.05, {}), .18) + q(320, 330, at(u, .1, .3), 190); }, { tr: "out" });
// 13 · it was meant to be Kang… then in 2023 Marvel fired the actor
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + clapScene(0, 0); }, { tr: "in" });
shot([13, 1], fly(W, [270, 330, 1.45], 1.8), function (u, d, t) { return pp() + clapScene(0, 0) + label(270, 300, 420, 120, "كانج", ORANGE, at(u, .8, .5), 24); });
shot([13, 2], fly([270, 330, 1.45], W, 1.6), function (u, d, t) { return pp() + clapScene(0, 0) + chip("2023", 520, 120, INK, at(u, .2, .3), 30); });
shot([13, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + clapScene(at(u, 0, .4), at(u, .3, .8)) + chip("2023", 520, 120, INK, 1, 30); });
// 14 · and suddenly the big film has no villain
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + clapScene(1, 1); }, { tr: "out" });
shot([14, 1], fly(W, [440, 520, 1.25], 1.8), function (u, d, t) { return pp() + clapScene(1, 1) + chip("من غير شرير", 470, 420, ORANGE, at(u, 1.2, .3), 22); });
// 15 · the link-in-bio hook over the last scene, then back
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(clapScene(1, 1), u, { phase: "in" }); });
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(clapScene(1, 1), u, { phase: "out" }); });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + clapScene(1, 1) + q(140, 640, at(u, .1, .3)); });
// 17 · they called Robert Downey Jr… but not to come back as Iron Man
var PH = { x0: 190, y0: 130, x1: 450, y1: 650 }, HH = PERSON.handHold(PH, 1.05, { sleeve: "#d79b8e" });
function phone() { return bg("#e9dcc2") + HH.back + Z.callPhone(320, 390, 1) + HH.front; }
shot(17, camPath(W, [[.2, 2, [320, 330, 1.2]]]), function (u, d, t) { return pp() + phone(); }, { tr: "in" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G("", phone(), 1) + G('translate(520 640) scale(.4)', Z.helmet(0, 0, 1, { glow: .8 })) + cross(520, 640, 1.4, at(u, .7, .5)); });
// 18 · to play Doctor Doom: the deadliest enemy in the comics, an iron mask on his face
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + doomScene(); }, { tr: "in" });
shot([18, 1], fly(W, [320, 360, 1.25], 1.8), function (u, d, t) { return pp() + doomScene() + label(470, 330, 540, 130, "دكتور دوم", OLIVE, at(u, .6, .5), 24); });
shot([18, 2], still(320, 360, 1.25), function (u, d, t) { return pp() + doomScene() + label(470, 330, 540, 130, "دكتور دوم", OLIVE, 1, 24) + chip("القصص المصورة", 320, 660, INK, at(u, .2, .3), 22); });
shot([18, 3], fly([320, 360, 1.25], [325, 250, 2.1], 1.8), function (u, d, t) { return pp() + doomScene() + label(330, 270, 160, 150, "ماسك حديد", ORANGE, at(u, 1.3, .5), 20); });
// 19 · the last time we saw him: by the Fantastic Four's baby
shot(19, fly([320, 393, 1.0], [400, 450, 1.3], 3), function (u, d, t) { return pp() + cribScene(); }, { tr: "in" });
shot([19, 1], still(400, 450, 1.3), function (u, d, t) { return pp() + cribScene() + label(310, 566, 210, 690, "بيبي", ORANGE, at(u, .3, .5), 24); });
shot([19, 2], fly([400, 450, 1.3], W, 1.8), function (u, d, t) { return pp() + cribScene() + label(310, 566, 210, 690, "بيبي", ORANGE, 1, 24) + G('translate(560 120)', Z.badge(0, 0, 50, "4"), at(u, .4, .4)); });
// 20 · and now the Avengers, the Fantastic Four, the X-Men… even Steve Rogers: all coming back
function teams(kA, k4, kX, kS) { return bg("#e9dcc2") + G('translate(320 270) scale(' + f(pop(kS)) + ') translate(-320 -270)', Z.capShield(320, 270, 150, window.__t)) +
  G('translate(140 590) scale(' + f(pop(kA)) + ')', Z.badge(0, 0, 80, "a")) + G('translate(320 630) scale(' + f(pop(k4)) + ')', Z.badge(0, 0, 80, "4")) + G('translate(500 590) scale(' + f(pop(kX)) + ')', Z.badge(0, 0, 80, "x")); }
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + teams(at(u, .1, 1), 0, 0, 0); }, { tr: "in" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + teams(1, at(u, 0, 1), 0, 0); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + teams(1, 1, at(u, 0, 1), 0); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + teams(1, 1, 1, at(u, 0, 1)) + label(420, 200, 150, 90, "ستيف روجرز", BLUE, at(u, .8, .5), 20); });
shot([20, 5], fly(W, [320, 400, .92], 1.8), function (u, d, t) { return pp() + teams(1, 1, 1, 1) + check(560, 90, .8, at(u, .3, .5), OLIVE); });
// 21 · universes crashing, and in the middle one man in an iron mask
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + multiScene(t); }, { tr: "in" });
shot([21, 2], fly(W, [320, 330, 1.9], 1.8), function (u, d, t) { return pp() + multiScene(t) + label(345, 300, 500, 160, "ماسك حديد", ORANGE, at(u, 1.2, .5), 20); });
// 22 · many think it's Tony turned evil… no: a different character with the same face
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + splitScene(t); }, { tr: "in" });
shot([22, 1], fly(W, [220, 370, 1.5], 1.8), function (u, d, t) { return pp() + splitScene(t) + label(200, 300, 110, 140, "توني؟", BLUE, at(u, 1.0, .5), 24); });
shot([22, 2], still(220, 370, 1.5), function (u, d, t) { return pp() + splitScene(t) + label(200, 300, 110, 140, "توني؟", BLUE, 1, 24) + cross(200, 380, 1.4, at(u, 0, .4)); });
shot([22, 3], fly([220, 370, 1.5], [420, 370, 1.5], 1.6), function (u, d, t) { return pp() + splitScene(t) + label(440, 300, 540, 140, "شخصية تانية", OLIVE, at(u, 1.4, .5), 20); });
shot([22, 5], fly([420, 370, 1.5], W, 1.8), function (u, d, t) { return pp() + splitScene(t) + chip("نفس الوش", 320, 700, ORANGE, at(u, .4, .3), 26); });
// 23 · the bottom line, piece by piece
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + splitScene(t); });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + crowdScene(.3, 1, 0); }, { tr: "in" });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + crowdScene(1, 0, 0) + check(560, 120, .9, at(u, .2, .5), OLIVE); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + space() + Z.timelineTree(320, 760, t, 1); }, { tr: "in" });
shot([23, 4], camPath([320, 360, 1], [[.1, 1.8, [320, 330, 1.2]]]), function (u, d, t) { return pp() + helmetScene({ glow: 1, damage: 0, smoke: 0, sparks: 0 }); }, { tr: "in" });
shot([23, 5], fly([320, 380, 1.1], [320, 400, .95], 2.4), function (u, d, t) { return pp() + bg("#0d150f") + Z.doomMask(320, 400, 1.05, { lightning: 1 }) + cross(540, 160, 1, at(u, .9, .5)); }, { tr: "in" });
// 24 · the oddest: Downey revealed the role himself, pulling off Doom's mask before thousands at Comic-Con
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.stage({ lift: 0 }); }, { tr: "in" });
shot([24, 2], camPath(W, [[.1, 1.8, [320, 260, 1.5]]]), function (u, d, t) { return pp() + Z.stage({ lift: at(u, .2, 1.2) }); });
shot([24, 3], fly([320, 260, 1.5], [320, 520, 1.15], 1.8), function (u, d, t) { return pp() + Z.stage({ lift: 1 }) + chip("آلاف", 320, 700, ORANGE, at(u, .5, .3), 28); });

// ── opening card (the hook, extra detail), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + '<clipPath id="ic"><rect x="4" y="4" width="600" height="652" rx="10"/></clipPath><g clip-path="url(#ic)">';
  if (li === 0) s += '<rect width="608" height="660" fill="#241a14"/>' + rays(304, 330, "#ffcf8a", 18, .07) + Z.helmet(304, 330, 1.18 + .04 * clamp(t / 3), { damage: 1, glow: .6 + .4 * Math.sin(t * 3), smoke: 1, sparks: 1 });
  else if (li === 1) s += G('translate(-16 -63)', Z.cinema({ screen: '<rect x="110" y="88" width="420" height="214" fill="#2a1d18"/>' + rays(320, 195, "#ffd58a", 16, .1) + Z.helmet(320, 200, .42, { glow: 1 }) })) + Z.ticket(310, 560, .95, {});
  else s += '<rect width="608" height="660" fill="#0f1a12"/>' + rays(304, 330, "#7dff8a", 16, .08) + Z.splitFace(304, 320, .86, {});
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; var n = Math.min(38, Math.floor(4 + u * 14)); return Z.DEFS + G('translate(90 192) scale(.3) translate(-220 -640)', Z.filmStack(220, 640, n)); };
SCENE.outro = function (svg, u, t) {
  window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.gauntlet(80, 150, .3, { lit: 1 }) + Z.helmet(220, 140, .3, { glow: 1 }) + Z.universe(370, 130, 52, ["#9ad0ff", "#2f62c8"], t) + Z.doomMask(510, 140, .3, {}) +
    callout("1", 40, 40, ease(u / .3)) + callout("2", 180, 40, ease(u / .3 - .5)) + callout("3", 330, 40, ease(u / .3 - 1)) + callout("4", 470, 40, ease(u / .3 - 1.5));
};
// the bumper's line: what the narrator says («38 فيلم… أو دقيقة»), keeping the English under it
(function () { function set() { var g = document.createElement("div"); g.innerHTML = '<svg width="0" height="0" style="position:absolute">' + Z.DEFS + '</svg>'; document.body.insertBefore(g.firstChild, document.body.firstChild);
  var sub = document.querySelector('#bumper .sub'); if (!sub) return; var en = sub.querySelector('.en'); sub.innerHTML = '<span class="k-o">38</span> فيلم… أو <span class="k-o">دقيقة.</span>' + (en ? en.outerHTML : ''); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", set); else set(); })();
