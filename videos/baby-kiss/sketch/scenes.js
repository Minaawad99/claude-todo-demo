window.CHUNKS = [[0.0, 0.3721, 0.6744], [0.0, 0.4151, 0.5849, 0.7736], [0.0, 0.5455], [0.0, 0.4194], [0.0, 0.5667], [0.0, 0.2923, 0.6769], [0.0, 0.6098], [0.0], [0.0, 0.3404, 0.5745], [0.0, 0.1695, 0.5932, 0.6949], [0.0, 0.2203, 0.6102, 0.8814], [0.0, 0.5079], [0.0, 0.4333], [0.0, 0.2542, 0.6949], [0.0, 0.3103], [0.0, 0.725], [0.0, 0.3243, 0.8378], [0.0, 0.4872], [0.0, 0.4923, 0.8769], [0.0, 0.3214, 0.7143], [0.0], [0.0, 0.5088, 0.7193], [0.0, 0.1928, 0.5904, 0.6386, 0.8434], [0.0, 0.3056, 0.5833, 0.7639], [0.0, 0.2319, 0.4203, 0.7391], [0.0, 0.1875, 0.3875, 0.575, 0.875], [0.0, 0.2903, 0.7097], [0.0], [0.0, 0.6304]];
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

// ── «بوسة البيبي» — shots. Drawings in draw.js (BK.*, traced from real photos, see ../refs/SOURCES.md), people from the
// shared person kit, the nursing mother a free Pixabay vector with the mask drawn on. Camera: the «طب إزاي؟» move — dead
// still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back out. Life: the baby breathes,
// the virions turn, the nerve glows, the tap drips, the fire flickers.
var Z = BK;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function box(x, y, w, h, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "bx" + (++CLIPN);
  return G('translate(' + f(x + w / 2) + ' ' + f(y + h / 2) + ') scale(' + f(k) + ') translate(' + f(-w / 2) + ' ' + f(-h / 2) + ')', '<clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>'); }
var RED = "#c0392b";

// the kiss: grandma with a cold sore kissing the sleeping newborn (drawn for the hook, panel 1)
function kiss(sore) { return Z.grandma(-60, 30, .8, { sore: sore, part: "back" }) + Z.babyHead(512, 432, 1.05, {}) + Z.grandma(-60, 30, .8, { sore: sore, part: "front" }); }
function kissInset(k) {
  var t = window.__t, v = "";
  [[170, 548, 20], [212, 600, 18], [132, 622, 16], [232, 660, 15], [80, 680, 14]].forEach(function (p, i) { v += Z.virion(p[0] + 6 * Math.sin(t + i), p[1] + 6 * Math.cos(t * .8 + i), p[2], { rot: t * 20 + i * 40 }); });
  var g = '<circle cx="150" cy="610" r="128" fill="#f3c9ad" stroke="#2a2016" stroke-width="3"/><clipPath id="hk1"><circle cx="150" cy="610" r="125"/></clipPath><g clip-path="url(#hk1)">' +
    '<rect x="0" y="470" width="300" height="120" fill="url(#bklip)"/><path d="M20 590 C80 580 200 600 290 586" stroke="#2a2016" stroke-width="2" fill="none"/>' +
    '<rect x="0" y="592" width="300" height="160" fill="#f3c9ad"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<path d="M' + (20 + i * 38) + ' 600 q10 20 0 50" stroke="#d9a184" stroke-width="2" fill="none"/>'; }).join("") +
    Z.vesicle(110, 560, 22) + v + '</g>';
  return G('translate(150 610) scale(' + f(pop(k)) + ') translate(-150 -610)', g);
}
// three women lean over the crib to kiss (panel 4)
function family(t) {
  var P = function (x, hair, shirt, turn, mouth, lean) { return PERSON.front({ x: x, y: 560, s: 1.35, lean: lean, outfit: { base: "woman", colors: { hair: hair, hairL: hair === "#b9b4ad" ? "#e6e2db" : "#7a5238", shirt: shirt, shirtD: shirt } }, head: { turn: turn, tilt: 14 + 3 * Math.sin(t + x) }, face: { eyes: .55, mouth: mouth, brows: "raised" }, arms: [{ to: [x - 40, 600], hand: "open", straight: true }, { to: [x + 40, 600], hand: "open", straight: true }] }).svg; };
  var crib = '<rect x="40" y="640" width="560" height="150" fill="#e9dcc4" stroke="#2a2016" stroke-width="2.4"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return '<rect x="' + (52 + i * 52) + '" y="640" width="12" height="150" fill="#d4b98f" stroke="#2a2016" stroke-width="1.6"/>'; }).join("") + '<rect x="30" y="628" width="580" height="22" rx="8" fill="#c9a77c" stroke="#2a2016" stroke-width="2.4"/>';
  return P(130, "#b9b4ad", "#7d5a78", .5, "o", 12) + P(320, "#3b2519", "#4a6f8a", 0, "o", 0) + P(510, "#5a3a24", "#d79b8e", -.5, "o", -12) + crib + Z.babyHead(330, 640, .42, {});
}
function heart(x, y, k) { k = pop(k); if (k <= 0) return ""; return '<path transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(1.6 * k) + ')" d="M0 8 C-14 -6 -10 -18 0 -10 C10 -18 14 -6 0 8 Z" fill="#c0392b" stroke="#2a2016" stroke-width="1.4"/>'; }
// three adults, two carrying the virus (panel 6)
function adults(t, k1, k2) {
  var A = function (x, o) { return PERSON.front(Object.assign({ x: x, y: 640, s: 1.3, head: { turn: .15 * Math.sin(t * .7 + x) }, face: { eyes: 1, mouth: "smile" } }, o)).svg; };
  var mark = function (x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ')', '<circle r="34" fill="#f3e3d6" stroke="#c0392b" stroke-width="3"/>' + Z.virion(0, 0, 20, { rot: t * 30 })); };
  return A(115, { outfit: "office" }) + A(320, { outfit: "woman" }) + A(525, { outfit: "casual", face: { eyes: 1, mouth: "neutral" } }) + mark(115, 140, k1) + mark(320, 140, k2) + chip("سليم", 525, 140, OLIVE, k2);
}
function nerve(o) { return Z.headNerve(320, 400, 1.22, o); }
function zzz(k) { return G("", '<text x="410" y="340" style="font:800 30px \'Noto Serif\';fill:#4a6f8a">z<tspan dy="-12" font-size="24">z</tspan><tspan dy="-10" font-size="18">z</tspan></text>', clamp(k)); }
function sunIcon(t) { return '<circle cx="55" cy="55" r="22" fill="#f6b632" stroke="#2a2016" stroke-width="2"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4 + t * .5; return '<path d="M' + f(55 + Math.cos(a) * 30) + ' ' + f(55 + Math.sin(a) * 30) + ' L' + f(55 + Math.cos(a) * 44) + ' ' + f(55 + Math.sin(a) * 44) + '" stroke="#e08a2a" stroke-width="4" stroke-linecap="round"/>'; }).join(""); }
function defence(t) {
  return Z.wcell(220 + 6 * Math.sin(t), 300, 90) + Z.wcell(450, 420 + 6 * Math.sin(t * .8), 80) + Z.wcell(260, 560, 70) + Z.virion(360, 290, 22, { dim: 1, rot: t * 10 }) + Z.virion(340, 520, 20, { dim: 1, rot: -t * 10 }) +
    [[380, 250, -30], [400, 300, 40], [330, 250, 10], [320, 330, -60], [370, 480, 30], [300, 500, -20], [380, 560, 70]].map(function (p, i) { return Z.antibody(p[0] + 4 * Math.sin(t * 1.3 + i), p[1], 1, p[2] + 8 * Math.sin(t + i)); }).join("");
}
function weak(t) {
  return Z.wcell(160, 220, 45, {}) + [[300, 200], [360, 260], [420, 210], [330, 330], [460, 320], [390, 400], [270, 420], [480, 450], [350, 480], [420, 520]].map(function (p, i) { return Z.virion(p[0] + 8 * Math.sin(t * .9 + i), p[1] + 8 * Math.cos(t * .7 + i), 22, { rot: i * 20 + t * 25 }); }).join("");
}
function icons(n8) { var g = ""; for (var i = 0; i < 10; i++) g += Z.babyIcon(95 + (i % 5) * 112, 260 + Math.floor(i / 5) * 230, .26, i < n8); return g; }
function noKiss(k) { k = pop(k); if (k <= 0) return ""; return G('translate(455 300) scale(' + f(k) + ') translate(-455 -300)', '<circle cx="455" cy="300" r="92" fill="#eee5d0" stroke="#c0392b" stroke-width="12"/>' + Z.lips(455, 300, .17, { bare: 1 }) + '<circle cx="455" cy="300" r="92" fill="none" stroke="#c0392b" stroke-width="12"/><path d="M390 235 L520 365" stroke="#c0392b" stroke-width="12"/>'); }
function washHands(t) {
  var bub = [0, 1, 2, 3, 4].map(function (i) { var p = (t * .4 + i / 5) % 1; return '<circle cx="' + f(90 + i * 18 + 6 * Math.sin(t * 2 + i)) + '" cy="' + f(190 - p * 60) + '" r="' + (8 + i % 3 * 3) + '" fill="#fff" stroke="#8fb3c9" stroke-width="1.5" opacity="' + f(1 - p) + '"/>'; }).join("");
  var rub = 6 * Math.sin(t * 6);
  return Z.faucet(230, 70, .42, {}) + PERSON.hand([70 + rub, 230], -1.35, "open", 1, 2.6) + PERSON.hand([150 - rub, 236], -1.8, "open", -1, 2.6) + bub;
}
var MUM = { S: .56, X: 4, Y: 64 };
function mum(t, maskK) {
  var b = 2 * Math.sin(t * 1.4), mx = MUM.X + 800 * MUM.S, my = MUM.Y + 384 * MUM.S;
  return '<ellipse cx="330" cy="770" rx="260" ry="18" fill="#2a2016" opacity=".12"/>' + G('translate(0 ' + f(b) + ')', '<image href="../img/bf-hijab-pixabay.png" x="' + MUM.X + '" y="' + MUM.Y + '" width="' + f(1139 * MUM.S) + '" height="' + f(1280 * MUM.S) + '"/>' +
    G('rotate(-12 ' + f(mx) + ' ' + f(my) + ')', Z.mask(mx, my - (1 - clamp(maskK)) * 30, 94), clamp(maskK)));
}
var MX = MUM.X + 800 * MUM.S, MY = MUM.Y + 384 * MUM.S;

// 4 · «طب إيه اللي ممكن يكون في بوسة؟» — the kiss, a question mark
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kiss(0) + q(560, 200, at(u, .3, .3)); });
// 5 · the herpes virus, cut open; the same one that makes the cold sore
shot(5, fly([320, 393, 1.0], [320, 390, 1.15], 1.8), function (u, d, t) {
  return pp() + Z.virion(320, 390, 210, { cut: 1, rot: 8 + t * 4 }) + label(320, 182, 470, 90, "الغلاف", OLIVE, at(u, .3, .5), 24) + label(232, 168, 120, 130, "بروتينات بارزة", ORANGE, at(u, .6, .5), 22) + label(330, 330, 520, 640, "الكبسولة", ORANGE, at(u, .9, .5), 24) + label(300, 400, 140, 680, "المادة الوراثية", BLUE, at(u, 1.2, .5), 22);
}, { tr: "in" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.lips(320, 400, .78, { sore: at(u, .1, 1) }) + label(330, 300, 480, 120, "الشفايف", OLIVE, at(u, .2, .5), 24); }, { tr: "out" });
shot([5, 2], fly(W, [200, 440, 1.7], 1.8), function (u, d, t) { return pp() + Z.lips(320, 400, .78, { sore: 1 }) + label(160, 400, 140, 560, "فقاقيع مية", RED, at(u, 1.2, .5), 22); });
// 6 · two in three adults carry it, and most don't know
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + adults(t, at(u, .3, .4), at(u, .8, .4)) + chip("2 من كل 3", 320, 50, RED, at(u, 1.2, .3), 26); }, { tr: "out" });
shot([6, 1], fly(W, [220, 300, 1.35], 1.8), function (u, d, t) { return pp() + adults(t, 1, 1) + chip("2 من كل 3", 320, 50, RED, 1, 26) + q(220, 260, at(u, 1.0, .3), 90); });
// 7 · «طب هو مستخبي فين؟» — an adult head
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nerve({}) + q(130, 210, at(u, .2, .3)); });
// 8 · inside a nerve in the face, next to the ear… asleep
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nerve({ sleep: 1, glow: at(u, .1, .8) }) + label(548, 330, 520, 100, "العصب الخامس", OLIVE, at(u, .4, .5), 24); });
shot([8, 1], fly(W, [370, 390, 1.6], 1.8), function (u, d, t) { return pp() + nerve({ sleep: 1, glow: 1 }) + label(369, 393, 395, 245, "العقدة العصبية", ORANGE, at(u, 1.0, .5), 22); });
shot([8, 2], still(370, 390, 1.6), function (u, d, t) { return pp() + nerve({ sleep: 1, glow: 1 }) + label(369, 393, 395, 245, "العقدة العصبية", ORANGE, 1, 22) + zzz(at(u, .1, .5)); });
// 9 · now and then — tiredness, fever or sun — it wakes and runs down to the lips
shot(9, fly([370, 390, 1.6], W, 1.8), function (u, d, t) { return pp() + nerve({ sleep: 1, glow: 1 }) + box(20, 600, 120, 150, Z.thermo(60, 75, .45, 20), at(u, .3, .4)); });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nerve({ sleep: 1, glow: 1 }) + box(20, 600, 120, 150, Z.thermo(60, 75, .45, 20), 1) + box(150, 640, 110, 110, sunIcon(t), at(u, .4, .4)); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nerve({ travel: .5 * at(u, 0, d) }) + box(20, 600, 120, 150, Z.thermo(60, 75, .45, 20), 1) + box(150, 640, 110, 110, sunIcon(t), 1); });
shot([9, 3], camPath(W, [[.2, 1.8, [470, 520, 1.5]]]), function (u, d, t) { return pp() + nerve({ travel: .5 + .4 * at(u, 0, 1.2), sore: at(u, 1.0, .8) }) + label(565, 556, 500, 680, "حباية", RED, at(u, 1.4, .5), 24); });
// 10 · sometimes with no sore at all… like a closed tap that still drips
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.lips(320, 380, .78, { shed: at(u, .2, 1) }); }, { tr: "fade" });
shot([10, 1], fly(W, [320, 360, 1.2], 1.8), function (u, d, t) { return pp() + Z.lips(320, 380, .78, { shed: 1 }) + label(240, 360, 330, 620, "فيروس من غير حباية", ORANGE, at(u, .4, .5), 22) + cross(470, 200, .9, at(u, .8, .6)); });
shot([10, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.faucet(430, 300, 1.1, {}); }, { tr: "fade" });
shot([10, 3], fly(W, [260, 440, 1.5], 1.8), function (u, d, t) { return pp() + Z.faucet(430, 300, 1.1, {}) + chip("بتنقط", 300, 600, BLUE, at(u, .6, .3)); });
// 11 · the link-in-bio hook: the drawing blurs, a phone comes up, a finger taps the link
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(Z.faucet(430, 300, 1.1, {}), u, { phase: "in" }); });
// 12 · back to the baby: the phone drops away. «So why the baby?»
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(Z.babyHead(330, 400, 1.0, {}), u, { phase: "out" }); });
shot([12, 1], fly(W, [330, 380, 1.15], 1.8), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, {}) + q(560, 640, at(u, .2, .3)); });
// 13 · your body has an army that knows the virus and puts it out
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.front({ x: 320, y: 610, s: 2.0, outfit: "womanCasual", face: { eyes: 1, mouth: "smile" }, head: { turn: .1 * Math.sin(t * .6) } }).svg + chip("جسمك", 320, 70, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + defence(t) + label(220, 300, 190, 130, "كرات بيضا", BLUE, at(u, .2, .5), 24) + label(400, 300, 470, 150, "أجسام مضادة", BLUE, at(u, .6, .5), 22); }, { tr: "in" });
shot([13, 2], fly(W, [360, 420, 1.4], 1.8), function (u, d, t) { return pp() + defence(t) + chip("اتطفى", 340, 700, OLIVE, at(u, .8, .3)) + check(470, 700, .6, at(u, 1.1, .5), OLIVE); });
// 14 · like a spark falling on a wet floor
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.wetFloor(-160, 30, 1.5, { out: .05 }); }, { tr: "fade" });
shot([14, 1], fly(W, [335, 360, 1.5], 1.8), function (u, d, t) { return pp() + Z.wetFloor(-160, 30, 1.5, { out: at(u, .2, 1.4) }) + chip("أرض مبلولة", 335, 560, BLUE, at(u, .4, .3)); });
// 15 · but the baby's immunity is still new, still learning
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, {}) + chip("مناعة جديدة", 320, 80, ORANGE, at(u, .3, .3)); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + weak(t) + label(160, 220, 230, 100, "كرات بيضا قليلة", BLUE, at(u, .2, .5), 22); }, { tr: "in" });
// 16 · so that spark falls on dry paper… and catches fire
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.paperFire(-110, 80, 1.35, { fire: 0 }); }, { tr: "fade" });
shot([16, 1], fly(W, [320, 430, 1.25], 1.8), function (u, d, t) { return pp() + Z.paperFire(-110, 80, 1.35, { fire: .15 * at(u, .3, 1) }) + chip("ورق ناشف", 320, 680, ORANGE, at(u, .3, .3)); });
shot([16, 2], still(320, 430, 1.25), function (u, d, t) { return pp() + Z.paperFire(-110, 80, 1.35, { fire: .15 + .85 * at(u, 0, .8) }); });
// 17 · the virus can reach the liver and the brain within days
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyBody(330, 430, .62, { spread: .4 * at(u, .1, d) }); }, { tr: "fade" });
shot([17, 1], camPath(W, [[.1, 1.8, [340, 470, 1.25]]]), function (u, d, t) { return pp() + Z.babyBody(330, 430, .62, { spread: .4 + .6 * at(u, 0, 1.6) }) + label(330, 600, 520, 700, "الكبد", RED, at(u, .6, .5), 24) + label(345, 330, 450, 270, "المخ", RED, at(u, 1.1, .5), 24); });
// 18 · untreated, more than 8 in 10 babies die
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + icons(0) + chip("لو اتنشر ومتعالجش", 320, 80, RED, at(u, .2, .3)); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + icons(Math.min(8, Math.floor(at(u, .1, 1.6) * 8.99))) + chip("لو اتنشر ومتعالجش", 320, 80, RED, 1) + bigNum("8/10", "", 320, 740, at(u, 1.2, .4), RED, 60); });
shot([18, 2], fly(W, [320, 420, 1.12], 1.8), function (u, d, t) { return pp() + icons(8) + chip("لو اتنشر ومتعالجش", 320, 80, RED, 1) + bigNum("8/10", "", 320, 740, 1, RED, 60); });
// 19 · rare cases… but the risk is highest in the first 6 weeks
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, {}) + chip("نادرة", 320, 90, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 420, 1.12, { fill: at(u, .1, d) }); }, { tr: "fade" });
shot([19, 2], fly(W, [320, 460, 1.2], 1.8), function (u, d, t) { return pp() + Z.calendar(320, 420, 1.12, { fill: 1 }) + chip("أول 6 أسابيع = 42 يوم", 320, 735, RED, at(u, .3, .3)); });
// 20 · «طب أعمل إيه؟»
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, {}) + q(560, 640, at(u, .1, .3)); }, { tr: "fade" });
// 21 · no kisses on the face for anyone; whoever holds him washes their hands first
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(280, 400, .9, {}) + noKiss(at(u, .3, .4)) + chip("لأي حد", 455, 450, RED, at(u, 1.0, .3)); });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.front({ x: 320, y: 610, s: 2.0, outfit: "casual", face: { eyes: 1, mouth: "smile" }, arms: [{ to: [280, 470], hand: "open" }, { to: [360, 470], hand: "open" }] }).svg + chip("اللي يشيله", 320, 70, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + box(70, 160, 500, 380, G('scale(1.55)', washHands(t)), 1) + chip("يغسل إيده الأول", 320, 640, BLUE, at(u, .3, .3)); }, { tr: "fade" });
// 22 · the myth: a kiss on the hand is fine… no, the baby puts his hand in his mouth and eyes
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyFist(320, 420, 1.6, {}) + chip("بوسة على الإيد", 320, 120, INK, at(u, .2, .3)); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyFist(320, 420, 1.6, { virus: at(u, .3, .6) }) + chip("بوسة على الإيد", 320, 120, INK, 1) + check(500, 120, .7, at(u, .6, .5), OLIVE); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyFist(320, 420, 1.6, { virus: 1 }) + chip("بوسة على الإيد", 320, 120, INK, 1) + cross(500, 120, .8, at(u, 0, .5)); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(380, 390, 1.0, { mouth: .3 }) + Z.babyFist(186 + 10 * at(u, 0, 1), 470 - 20 * at(u, 0, 1), 1.1, { virus: 1 }); }, { tr: "fade" });
shot([22, 4], fly(W, [300, 440, 1.4], 1.8), function (u, d, t) { return pp() + Z.babyHead(380, 390, 1.0, { mouth: .3 }) + Z.babyFist(196, 450, 1.1, { virus: 1 }) + label(230, 500, 120, 660, "فيروس على إيده", ORANGE, at(u, .6, .5), 22); });
// 23 · if you get a sore: cover it, wear a mask, wash your hands… and keep breastfeeding
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.lips(320, 400, .78, { sore: 1 }) + G("", '<rect x="120" y="470" width="150" height="70" rx="14" fill="#e9c9a8" stroke="' + INK + '" stroke-width="2"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<circle cx="' + (150 + i * 22) + '" cy="505" r="3" fill="#b98f6a"/>'; }).join(""), at(u, .4, .4)) + chip("غطيها", 320, 90, OLIVE, at(u, .5, .3)); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mum(t, at(u, .2, .6)) + label(MX + 30, MY + 4, 540, 420, "ماسك", BLUE, at(u, .7, .5), 24); }, { tr: "fade" });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + box(70, 160, 500, 380, G('scale(1.55)', washHands(t)), 1) + chip("اغسلي إيدك", 320, 640, BLUE, at(u, .3, .3)); }, { tr: "fade" });
shot([23, 3], fly([320, 393, 1.0], [360, 420, 1.15], 1.8), function (u, d, t) { return pp() + mum(t, 1) + label(MX + 30, MY + 4, 540, 420, "ماسك", BLUE, 1, 24) + chip("كملي رضاعة عادي", 160, 56, OLIVE, at(u, .3, .3)); }, { tr: "fade" });
// 24 · fever, stops feeding, blisters → the ER now
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, { flush: at(u, 0, 1) }) + Z.thermo(560, 300, .8, 25, "38.5°"); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, { flush: 1 }) + Z.thermo(560, 300, .8, 25, "38.5°") + chip("بطل يرضع", 160, 120, ORANGE, at(u, .2, .3)); });
shot([24, 2], fly(W, [330, 400, 1.3], 1.8), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, { flush: 1, blisters: at(u, .2, .6) }) + Z.thermo(560, 300, .8, 25, "38.5°") + chip("بطل يرضع", 160, 120, ORANGE, 1) + label(330, 380, 430, 650, "حبوب مية", RED, at(u, 1.0, .5), 22); });
shot([24, 3], fly([330, 400, 1.3], W, 1.8), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, { flush: 1, blisters: 1 }) + Z.thermo(560, 300, .8, 25, "38.5°") + chip("طوارئ فورًا", 320, 720, RED, at(u, .2, .3), 28); });
// 25 · bottom line: the virus hides, it doesn't have to show, the baby has no immunity yet… so no kisses
var RECAP = [["الفيروس مستخبي", BLUE], ["مش لازم يبان", BLUE], ["البيبي ملوش مناعة", ORANGE], ["بلاش بوس", RED]];
function recap(i, u0) { var s = ""; for (var k = 0; k <= i && k < RECAP.length; k++) s += chip(RECAP[k][0], 320, 470 + k * 74, RECAP[k][1], k === i ? at(u0, 0, .3) : 1, 26) + check(110, 470 + k * 74, .5, k === i ? at(u0, .2, .5) : 1, INK); return s; }
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 230, .62, {}); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 230, .62, {}) + recap(0, u); });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 230, .62, {}) + recap(1, u); });
shot([25, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 230, .62, {}) + recap(2, u); });
shot([25, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 230, .62, {}) + recap(3, u); });
// 26 · the strangest: most of us caught it as kids… from the kiss of someone who loved us
shot(26, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + family(t); }, { tr: "fade" });
shot([26, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kiss(0) + heart(470, 120, at(u, .3, .4)); }, { tr: "fade" });
shot([26, 2], fly(W, [330, 360, 1.2], 1.8), function (u, d, t) { return pp() + kiss(0) + heart(470, 120, 1) + heart(540, 190, at(u, .2, .4)) + heart(400, 80, at(u, .5, .4)); });

// ── opening card (the hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the kiss with the cold sore and the magnified virus crossing over. line 1: everyone who loves him. line 2: six weeks
  var s = Z.DEFS + '<rect width="608" height="660" fill="#eee5d0"/>';
  if (li === 0) s += G('translate(-16 -60) scale(.95)', kiss(1) + G("", '<circle cx="360" cy="322" r="16" fill="none" stroke="#c0392b" stroke-width="3"/>' + Z.line([[360, 330], [250, 520]], INK, 1.6), clamp(t / .6)) + kissInset(clamp((t - .4) / .6)));
  else if (li === 1) s += G('translate(-16 -80) scale(.95)', family(t) + heart(200, 140, 1) + heart(330, 110, 1) + heart(460, 140, 1));
  else s += G('translate(-16 -60) scale(.95)', Z.calendar(320, 400, 1.12, { fill: clamp((t - LN[2].start) / 2) }));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.babyHead(92, 112, .3, {}); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.virion(95, 140, 70, { rot: t * 10 }) + Z.headNerve(300, 150, .45, { glow: 1, sleep: 1 }) + Z.babyHead(500, 150, .55, {}) +
    callout("1", 40, 50, ease(u / .3)) + callout("2", 240, 40, ease(u / .3 - .5)) + callout("3", 440, 40, ease(u / .3 - 1));
};
