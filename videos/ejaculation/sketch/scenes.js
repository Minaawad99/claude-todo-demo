window.CHUNKS = [[0.0, 0.587], [0.0], [0.0, 0.2609, 0.5797, 0.7971], [0.0, 0.4194], [0.0, 0.2875, 0.575], [0.0, 0.4205, 0.7614], [0.0, 0.3929], [0.0, 0.2371, 0.4021, 0.5361, 0.7835], [0.0], [0.0, 0.4375], [0.0, 0.3585, 0.6226], [0.0], [0.0, 0.3333, 0.5873], [0.0, 0.2333, 0.5, 0.75], [0.0], [0.0, 0.3684, 0.6842], [0.0, 0.2667, 0.6889], [0.0, 0.3585, 0.6981], [0.0, 0.4074, 0.6111], [0.0, 0.4219, 0.6875], [0.0, 0.3774, 0.6604], [0.0, 0.1667, 0.4048, 0.6786, 0.881], [0.0, 0.1948, 0.4675, 0.6234, 0.8182], [0.0, 0.1077, 0.2615, 0.3923, 0.5846, 0.6846, 0.8308], [0.0], [0.0, 0.6304]];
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

// ── «القذف بيحصل إزاي جوه جسمك؟» — shots. Drawings in draw.js (EJ.*, traced from real anatomy, ../refs/SOURCES.md),
// the man and the hands from the shared person kit, the link hook from the shared link-hook kit. Camera: the «طب إزاي؟»
// move — dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about, and back out. The life is in
// the drawing: sperm travel, the nerve fires, glands glow, the neck clamps, the bulb muscle pulses every 0.8 s.
var Z = EJ, ZC = Z.C, SP = Z.SGPT, MUTE = "#6d6a64";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
// the master cut placed at (x, y, s); pt(name) gives where a part sits on the panel
var SG0 = [330, 400, .74];
function sag(o, at0) { var a = at0 || SG0; return Z.sagittal(a[0], a[1], a[2], o); }
function pt(n, at0) { var a = at0 || SG0; return [a[0] + SP[n][0] * a[2], a[1] + SP[n][1] * a[2]]; }
function L(n, lx, ly, txt, col, k, sz, at0) { var p = pt(n, at0); return label(p[0], p[1], lx, ly, txt, col, k, sz || 22); }
function lens(cx, cy, r, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "ln" + (++CLIPN);
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#eee5d0" stroke="#2a2016" stroke-width="4"/><g clip-path="url(#' + id + ')"><rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="#eee5d0"/>' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2a2016" stroke-width="3"/>'); }
function box(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 32; var w = txt.length * sz * .6 + 50;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-40" width="' + f(w) + '" height="80" rx="12" fill="' + col + '"/>' + T(txt, 0, 12, sz, "#fbf8f1", 900)); }
function ring(x, y, r, v, k, txt) { k = clamp(k); var a = v * k * 6.283, ex = x + Math.sin(a) * r, ey = y - Math.cos(a) * r;
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbf8f1" stroke="#d8cdb4" stroke-width="18"/>' + (k > 0 ? '<path d="M' + x + ' ' + (y - r) + ' A' + r + ' ' + r + ' 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + f(ex) + ' ' + f(ey) + '" stroke="' + OLIVE + '" stroke-width="18" fill="none" stroke-linecap="round"/>' : '') +
    '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 10) + '" fill="none" stroke="' + INK + '" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="' + (r - 10) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>' + N(txt || Math.floor(v * 100 * k) + "%", x, y + 16, 46, OLIVE); }
function brain(x, y, s) { var o = '<path d="M-60 10 C-80 -30 -50 -70 -10 -66 C10 -90 60 -80 66 -40 C96 -30 90 20 60 30 C50 56 -10 60 -30 40 C-60 50 -80 30 -60 10 Z" fill="#e9b9b0" stroke="' + INK + '" stroke-width="3"/>' +
  '<path d="M-40 -30 q20 -10 30 10 q10 -20 30 -10 M-50 10 q20 10 40 -6 q20 16 50 0 M0 -60 q-6 30 6 60" stroke="#b5776d" stroke-width="2.4" fill="none"/><path d="M10 40 q6 20 -6 40" stroke="' + INK + '" stroke-width="10" stroke-linecap="round" fill="none"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', o); }

// ── 4 · «طب الإشارة بتيجي منين؟ من أعصاب في أسفل ضهرك… المرحلة الأولى: الإطلاق» ──
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.spine(250, 400, .95, { signal: 0 }) + q(520, 260, at(u, .2, .3)); });
shot([4, 1], fly(W, [330, 300, 1.45], 1.8), function (u, d, t) { return pp() + Z.spine(250, 400, .95, { signal: at(u, .2, .6) }) + label(410, 218, 520, 120, "الإشارة", ORANGE, at(u, 1.2, .5), 24) + chip("T12 – L2", 200, 120, MUTE, at(u, .6, .3), 20); });
shot([4, 2], still(SG0[0], SG0[1], 1), function (u, d, t) { return pp() + sag({ nerve: 1 }) + L("nerve", 470, 70, "العصب", ORANGE, at(u, .3, .5)) + box("١  الإطلاق", 170, 700, BLUE, at(u, .6, .3)); }, { tr: "fade" });
// ── 5 · sperm stored behind the testis, up two long tubes, ~30 cm each ──
shot(5, fly([330, 393, 1], [250, 600, 1.7], 1.8), function (u, d, t) { return pp() + sag({ sperm: .15 }) + L("testis", 150, 470, "الخصية", BLUE, at(u, 1.4, .5)) + L("epi", 390, 480, "البربخ", OLIVE, at(u, 1.7, .5)); });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.testisCut(250, 450, 1.05, { flow: 1 }) + label(560, 260, 520, 90, "القناة الناقلة", ORANGE, at(u, .3, .5), 22) + lens(140, 690, 80, Z.sperm(140, 690, 1.6, 0, t * 9), at(u, .8, .4)); }, { tr: "in" });
shot([5, 2], fly(W, [330, 393, .9], 1.8), function (u, d, t) { return pp() + sag({ sperm: at(u, 0, 2.2) }) + L("vas", 110, 170, "القناة الناقلة", ORANGE, at(u, .2, .5)) + chip("٣٠ سم", 520, 680, ORANGE, at(u, .9, .3), 26); }, { tr: "out" });
// ── 6 · on the way, glands add the fluid ──
shot(6, fly([330, 393, .9], [420, 300, 1.6], 1.8), function (u, d, t) { var k = at(u, .6, 1); return pp() + sag({ sperm: 1, sv: k, pr: k }) + L("sv", 560, 140, "غدد", OLIVE, at(u, 1.3, .5)) + L("prostate", 520, 300, "غدد", OLIVE, at(u, 1.5, .5)); });
// ── 7 · seminal vesicles: about two thirds, mostly sugar… fuel for the sperm, like petrol in the tank ──
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.glandsBack(320, 380, 1.0, { sv: at(u, .1, .8), vas: 1 }) + label(430, 400, 545, 520, "الحويصلة المنوية", OLIVE, at(u, .4, .5), 22) + chip("⅔", 540, 120, ORANGE, at(u, 1.0, .3), 34); }, { tr: "fade" });
shot([7, 2], fly(W, [440, 420, 1.7], 1.8), function (u, d, t) { return pp() + Z.glandsBack(320, 380, 1.0, { sv: 1, vas: 1 }) + chip("سكر الفركتوز", 450, 300, ORANGE, at(u, 1.2, .3), 20); });
shot([7, 3], still(440, 420, 1.7), function (u, d, t) { return pp() + Z.glandsBack(320, 380, 1.0, { sv: 1, vas: 1 }) + chip("سكر الفركتوز", 450, 300, ORANGE, 1, 20) + lens(470, 520, 70, Z.sperm(470, 520, 1.5, Math.PI, t * 14, { col: "#fff6cf" }) + Z.glowAt(470, 520, 60, .6), at(u, 0, .4)); });
shot([7, 4], fly([440, 420, 1.7], W, 1.8), function (u, d, t) { return pp() + Z.glandsBack(320, 380, 1.0, { sv: 1, vas: 1 }) + chip("وقود", 150, 120, ORANGE, at(u, .2, .3), 26); });
// ── 8 · the prostate adds most of the rest ──
shot(8, fly(W, [320, 500, 1.35], 1.8), function (u, d, t) { return pp() + Z.glandsBack(320, 380, 1.0, { sv: 1, pr: at(u, .2, .8) }) + label(370, 600, 450, 720, "البروستاتا", ORANGE, at(u, .8, .5), 24); });
// ── 9 · so why doesn't the fluid go back to the bladder? ──
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { close: 0 }) + label(320, 240, 320, 90, "المثانة", BLUE, at(u, .2, .5), 24) + arrow(320, 520, 320, 300, ORANGE, 5, at(u, .4, .6)) + q(520, 300, at(u, .6, .3)); }, { tr: "fade" });
// ── 10 · because at that moment, a muscle at the bladder neck clamps shut ──
shot(10, fly(W, [320, 470, 1.7], 1.8), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { close: 0 }) + label(390, 474, 420, 330, "عضلة رقبة المثانة", ORANGE, at(u, 1.2, .5), 20); });
shot([10, 1], still(320, 470, 1.7), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { close: at(u, .1, .8) }) + label(390, 474, 420, 330, "عضلة رقبة المثانة", ORANGE, 1, 20) + chip("بتتقفل", 230, 380, ORANGE, at(u, .6, .3), 22); });
shot([10, 2], still(320, 470, 1.7), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { close: 1 }) + label(390, 474, 420, 330, "عضلة رقبة المثانة", ORANGE, 1, 20) + chip("بتتقفل", 230, 380, ORANGE, 1, 22); });
// ── 11 · that's why you can't pee then ──
shot(11, fly([320, 470, 1.7], W, 1.8), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { close: 1 }) + arrow(320, 760, 320, 600, BLUE, 5, at(u, .4, .5)) + cross(320, 660, 1.1, at(u, 1.0, .5)) + chip("ماتقدرش تتبول", 470, 700, ORANGE, at(u, 1.2, .3), 20); });
// ── 12 · the fluid pools at the start of the urethra… the point of no return ──
var SGZ = [250, 250, 1.5];
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ pool: at(u, .2, 1.2), neck: 1, sv: .4, pr: .4 }, SGZ) + label(pt("prostate", SGZ)[0] - 8, pt("prostate", SGZ)[1] + 30, 470, 560, "السايل اتجمع هنا", MUTE, at(u, .9, .5), 22); }, { tr: "in" });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ pool: 1, neck: 1, sv: .4, pr: .4 }, SGZ) + label(pt("prostate", SGZ)[0] - 8, pt("prostate", SGZ)[1] + 30, 470, 560, "السايل اتجمع هنا", MUTE, 1, 22) + box("نقطة اللاعودة", 460, 670, ORANGE, at(u, .2, .3)); });
// ── 13 · the link-in-bio hook, then 14 · back to stage two: expulsion ──
function pool(t) { return sag({ pool: 1, neck: 1 }, SGZ); }
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(pool(t), u, { phase: "in" }); });
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(pool(t), u, { phase: "out" }) + box("٢  الدفع", 470, 700, ORANGE, at(u, .8, .3)); });
// ── 15 · muscles at the base contract in pulses, one every 0.8 s ──
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.perineum(320, 390, .95, { squeeze: at(u, .3, .4) }) + label(320, 300, 520, 150, "العضلة البصلية", ORANGE, at(u, .5, .5), 22) + label(180, 300, 110, 140, "العضلة الوركية", OLIVE, at(u, 1.0, .5), 20); }, { tr: "fade" });
shot([15, 1], fly(W, [320, 300, 1.4], 1.8), function (u, d, t) { return pp() + Z.perineum(320, 390, .95, { squeeze: 1 }) + label(320, 300, 430, 120, "العضلة البصلية", ORANGE, 1, 22); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ push: 1, neck: 1 }) + L("bulbo", 470, 600, "عضلة الدفع", ORANGE, at(u, .2, .5)) + Z.stopwatch(540, 130, .55, { k: (t % .8) / .8, label: "٠.٨ ث" }); }, { tr: "fade" });
// ── 16 · like squeezing a toothpaste tube… press after press ──
function squeeze(t) { return Math.max(0, Math.sin(((t % .8) / .8) * Math.PI)); }
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { var k = squeeze(t); return pp() + Z.toothpaste(270, 430, .85, { sq: k, open: 1, ribbon: .3 + .6 * clamp(u / d) }) + G('translate(0 ' + f(14 * k) + ')', PERSON.handTap([270, 395], 1.57, 1.0, { sleeve: "#c9a77c" })); }, { tr: "fade" });
shot([16, 1], fly(W, [380, 420, 1.35], 1.8), function (u, d, t) { var k = squeeze(t); return pp() + Z.toothpaste(270, 430, .85, { sq: k, open: 1, ribbon: .9 }) + G('translate(0 ' + f(14 * k) + ')', PERSON.handTap([270, 395], 1.57, 1.0, { sleeve: "#c9a77c" })) + chip("ضغطة… ضغطة", 430, 560, ORANGE, at(u, .4, .3), 22); });
// ── 17 · many think it all comes from the testicles… no ──
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.testisCut(250, 450, 1.05, { flow: 1 }) + q(560, 220, at(u, .3, .3)); }, { tr: "fade" });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.testisCut(250, 450, 1.05, { flow: 1 }) + cross(260, 430, 2.2, at(u, 0, .5)); });
// ── 18 · sperm are under 5 % of it, the rest comes from the glands ──
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.cylinder(220, 420, 1.0, { k: at(u, .1, 1.2) }) + chip("أقل من ٥٪ حيوانات منوية", 450, 610, BLUE, at(u, .8, .3), 20); }, { tr: "fade" });
shot([18, 1], fly(W, [300, 420, 1.15], 1.8), function (u, d, t) { return pp() + Z.cylinder(220, 420, 1.0, { k: 1 }) + chip("أقل من ٥٪ حيوانات منوية", 450, 610, BLUE, 1, 20) + chip("٣٠٪ البروستاتا", 470, 520, ORANGE, at(u, .3, .3), 22) + chip("٦٥٪ الحويصلات", 470, 340, OLIVE, at(u, .8, .3), 22); });
// ── 19 · not a decision at all… a reflex run by the spinal cord by itself ──
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + brain(320, 330, 1.6) + cross(320, 330, 1.8, at(u, .5, .5)) + chip("مش قرار", 320, 560, MUTE, at(u, .3, .3), 26); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.cordCut(300, 400, .82, { arc: at(u, .2, .6) }) + label(270, 340, 210, 620, "النخاع الشوكي", BLUE, at(u, .4, .5), 22) + chip("رد فعل", 320, 120, ORANGE, at(u, .7, .3), 26); }, { tr: "in" });
shot([19, 2], fly(W, [320, 360, 1.35], 1.8), function (u, d, t) { return pp() + Z.cordCut(300, 400, .82, { arc: 1 }) + chip("رد فعل", 320, 120, ORANGE, 1, 26); });
// ── 20 · can you control it? the good news: these muscles can be trained ──
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.perineum(320, 390, .95, { squeeze: .4 }) + q(540, 160, at(u, .2, .3)); }, { tr: "out" });
shot([20, 1], fly(W, [320, 330, 1.3], 1.8), function (u, d, t) { return pp() + Z.perineum(320, 390, .95, { squeeze: 1 }) + chip("بتتمرن", 320, 600, OLIVE, at(u, .6, .3), 26) + check(430, 600, .6, at(u, 1.0, .5), OLIVE); });
// ── 21 · a study: pelvic floor exercises helped over 80 % in 3 months ──
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pelvicFloor(320, 360, 1.0, { lift: at(u, .3, .6) }) + label(320, 260, 320, 90, "عضلات قاع الحوض", ORANGE, at(u, .5, .5), 22); }, { tr: "fade" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pelvicFloor(320, 300, .7, { lift: 1 }) + ring(320, 610, 90, .825, at(u, .1, 1.2), null); });
shot([21, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pelvicFloor(320, 300, .7, { lift: 1 }) + ring(320, 610, 90, .825, 1, "82%") + chip("١٢ أسبوع", 520, 520, OLIVE, at(u, .1, .3), 22); });
// ── 22 · bottom line: nerves signal, glands fill, the bladder shuts, the muscles push ──
var STEPS = [["الأعصاب", ORANGE], ["الغدد", OLIVE], ["المثانة", BLUE], ["العضلات", ORANGE]];
function steps(n, u0) { var s = ""; for (var k = 0; k < STEPS.length; k++) if (k < n) s += chip((k + 1) + ". " + STEPS[k][0], 110 + (k % 2) * 210 + (k > 1 ? 0 : 0), 640 + Math.floor(k / 2) * 64, STEPS[k][1], k === n - 1 ? at(u0, 0, .3) : 1, 20); return s; }
var SGS = [330, 340, .62];
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ nerve: 1 }, SGS) + steps(1, u); }, { tr: "fade" });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ nerve: 1, sv: 1, pr: 1 }, SGS) + steps(2, u); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ sv: 1, pr: 1, neck: 1, pool: 1 }, SGS) + steps(3, u); });
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ neck: 1, push: 1 }, SGS) + steps(4, u); });
// ── 23 · the oddest: if that muscle doesn't shut, the fluid goes back into the bladder — diabetes, some prostate drugs ──
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { close: 0 }) + label(390, 474, 520, 560, "مفتوحة", ORANGE, at(u, .4, .5), 22); }, { tr: "fade" });
shot([23, 2], fly(W, [320, 300, 1.3], 1.8), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { retro: at(u, .2, 1.6), pool: 1 - at(u, .2, 1.6) }) + arrow(320, 440, 320, 260, ORANGE, 5, at(u, .3, .6)); });
shot([23, 4], fly([320, 300, 1.3], W, 1.8), function (u, d, t) { return pp() + G("", Z.neckCut(250, 330, .8, { retro: 1 }), 1) + Z.meter(520, 330, .8, 240) + chip("السكر", 520, 470, ORANGE, at(u, .3, .3), 22); });
shot([23, 6], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.neckCut(250, 330, .8, { retro: 1 }) + Z.meter(520, 330, .8, 240) + chip("السكر", 520, 470, ORANGE, 1, 22) + Z.pills(500, 620, .8) + chip("أدوية البروستاتا", 470, 730, ORANGE, at(u, .2, .3), 20); });

// ── opening card (the hook, extra detail), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS, l = LN[li], u = t - l.start;
  if (li === 0) {
    // the whole system in median section, every part named one after another, a stopwatch running
    var A = [300, 360, .66], p = function (n) { return [A[0] + SP[n][0] * A[2], A[1] + SP[n][1] * A[2]]; }, lb = function (n, lx, ly, tx, col, k) { var q = p(n); return label(q[0], q[1], lx, ly, tx, col, k, 20); };
    s += Z.sagittal(A[0], A[1], A[2], { sperm: .7, nerve: 1, sv: .5, pr: .5 }) + Z.stopwatch(520, 560, .55, { k: (t % 3) / 3, label: "٣ ث" }) +
      lb("bladder", 280, 40, "المثانة", BLUE, at(u, .1, .3)) + lb("prostate", 460, 250, "البروستاتا", ORANGE, at(u, .35, .3)) + lb("sv", 520, 140, "الحويصلة", OLIVE, at(u, .6, .3)) +
      lb("vas", 100, 160, "القناة الناقلة", OLIVE, at(u, .85, .3)) + lb("testis", 110, 640, "الخصية", BLUE, at(u, 1.1, .3)) + lb("epi", 320, 640, "البربخ", OLIVE, at(u, 1.35, .3)) +
      lb("ur", 100, 440, "مجرى البول", BLUE, at(u, 1.6, .3)) + lb("bulbo", 470, 470, "عضلة الدفع", ORANGE, at(u, 1.85, .3)) + lb("nerve", 470, 30, "العصب", ORANGE, at(u, 2.1, .3));
  } else if (li === 1) {
    var man = PERSON.side({ x: 200, y: 420, s: 1.3, dir: -1, outfit: "casual", breath: .5 + .5 * Math.sin(t * 1.4), face: { brows: "raised" }, head: { tilt: -4 } });
    s += (man.svg || man) + '<path d="M212 434 L350 420" stroke="#2a2016" stroke-width="2.5"/>' + lens(440, 420, 150, Z.sagittal(440, 420, .34, { nerve: 1, sperm: .6 }), at(u, 0, .4)) + q(500, 170, at(u, .2, .3), 130);
  } else {
    s += lens(170, 200, 140, Z.glandsBack(170, 200, .4, { sv: 1, pr: 1 }), at(u, 0, .4)) + chip("١  الإطلاق", 170, 380, BLUE, at(u, .3, .3), 22) +
      lens(430, 470, 140, Z.perineum(430, 470, .42, { squeeze: 1 }), at(u, .7, .4)) + chip("٢  الدفع", 430, 640, ORANGE, at(u, 1.0, .3), 22) + box("مش في إيدك", 440, 120, INK, at(u, 1.9, .3), 30);
  }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.sagittal(90, 110, .17, { push: 1, neck: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.sagittal(300, 150, .3, { nerve: 1, sv: 1, pr: 1, neck: 1, push: 1 }) +
    callout("1", 380, 40, ease(u / .3)) + callout("2", 400, 110, ease(u / .3 - .5)) + callout("3", 300, 90, ease(u / .3 - 1)) + callout("4", 380, 175, ease(u / .3 - 1.5));
};
