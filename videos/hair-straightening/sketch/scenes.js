window.CHUNKS = [[0.0, 0.3158, 0.7368], [0.0, 0.3265, 0.6735], [0.0], [0.0, 0.4194], [0.0, 0.5667], [0.0, 0.4333, 0.7833], [0.0, 0.4032, 0.629], [0.0, 0.32, 0.6], [0.0], [0.0, 0.4098, 0.6557], [0.0, 0.5312], [0.0, 0.3088, 0.5147], [0.0, 0.3393, 0.6607], [0.0, 0.2368], [0.0, 0.2931, 0.5517], [0.0], [0.0, 0.5079], [0.0, 0.2353, 0.6275], [0.0, 0.4493, 0.7101], [0.0, 0.35, 0.55], [0.0, 0.1842, 0.4649, 0.6842, 0.8772], [0.0, 0.4462, 0.7846, 0.9538], [0.0, 0.2414, 0.4828, 0.6322], [0.0, 0.2113, 0.3803, 0.5915, 0.831], [0.0, 0.2632, 0.5, 0.7368], [0.0], [0.0, 0.6304]];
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

// ── «فرد الشعر» — shots. Drawings in draw.js (HS.*, traced from real photos, see ../refs/SOURCES.md) and LC.* from
// videos/lash-curler/sketch/draw.js (the hair cut and the keratin rope); the woman from the shared person kit.
// Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back.
// The life is in the drawing: hair sways, she breathes and blinks, steam rises, bonds glow.
var Z = LC, H = HS, LCO = Z.C;
function pp() { return paper() + Z.DEFS + H.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
var GOLD = "#b08a12", TEAL = "#4f8a7a";

// ── the woman's clips (Higgsfield / Gemini video from the user's character pictures, ../clips/, frames by clips/extract.sh) ──
// vid(name, seconds into the clip, {x, y, w, W, H}): the frame at that moment as an <image>, 9:16, centred by default
var CLIPS = { iron: 141, teary: 141, flip: 188, jar: 240, side: 188 };
function vid(name, ct, o) { o = o || {}; var n = CLIPS[name], i = Math.max(1, Math.min(n, Math.floor(ct * 24) + 1)), W0 = o.W || 640, H0 = o.H || 786,
  w = o.w || W0, h = w * 16 / 9, x = o.x == null ? (W0 - w) / 2 : o.x, y = o.y == null ? (H0 - h) / 2 : o.y;
  return '<image href="../clips/frames/' + name + '/' + ("000" + i).slice(-4) + '.jpg" x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" preserveAspectRatio="none"/>'; }
// render tools call this after each renderAt: wait until every new clip frame on the page has loaded
window.FRAME_READY = function () {
  var ims = [].slice.call(document.querySelectorAll("svg image")).filter(function (im) { return !im.__seen; });
  return Promise.all(ims.map(function (im) { im.__seen = 1; return new Promise(function (r) { var to = setTimeout(r, 4000); im.addEventListener("load", function () { clearTimeout(to); r(); }); im.addEventListener("error", function () { clearTimeout(to); r(); }); }); }))
    .then(function () { return new Promise(function (r) { requestAnimationFrame(function () { requestAnimationFrame(r); }); }); });
};
function chunkT(i, c) { var l = LN[i], ch = window.CHUNKS[i]; return l.start + (l.end - l.start) * (ch[c] || 0); }
function tearT(t) { return Math.min(5.8, .6 + (t - chunkT(14, 1)) * .9); }   // the watering-eyes clip runs on from line 15 into the link hook

// the woman (person kit, dark salon cape), the iron at her lock
function happy(o) { return H.woman(320, 300, 4.3, Object.assign({ mood: "happy", iron: 1, ix: -7, iy: 9.5 }, o || {})); }
function teary(o) { return H.woman(320, 300, 4.3, Object.assign({ mood: "teary", vapor: 1, vx: 3 }, o || {})); }
// a lock being ironed: k = how far down the iron has gone (straight above, curly below)
function ironing(k, x) { x = x || 250; return H.lock(x, 20, 1, { split: k, top: 0, bottom: 1, len: 740, n: 50, shine: .8 }) + H.ironFace(x + 10, 20 + k * 720, .55, { hot: 1, steam: 1 }); }
function inChains(x, y, r, s, o, k) { return inset(x, y, r, H.chains(0, 0, s, o), k); }

// 4 · «طب الشعرة معمولة من إيه أصلاً؟» — one straight shiny lock
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.lock(260, 30, 1, { curl: 0, len: 720, n: 46, shine: .9 }) + label(262, 360, 470, 300, "شعرة", ORANGE, at(u, .2, .5), 26) + q(500, 600, at(u, .5, .3)); });
// 5 · keratin: chains twisted together like a braided rope
shot(5, camPath([300, 330, 1.15], []), function (u, d, t) {
  return pp() + Z.lashCut(290, 290, 1.1) + label(150, 230, 160, 110, "القشرة", OLIVE, at(u, .3, .5), 24) + label(395, 240, 470, 140, "الكيراتين", ORANGE, at(u, .7, .5), 24);
}, { tr: "in" });
shot([5, 1], fly([300, 330, 1.15], [330, 560, 1.5], 1.8), function (u, d, t) {
  var k = at(u, 0, .6), rp = '<clipPath id="rp5"><circle cx="330" cy="590" r="137"/></clipPath><g clip-path="url(#rp5)"><rect x="180" y="440" width="300" height="300" fill="#eee5d0"/>' + G('translate(' + f(-30 * Math.sin(t * .6)) + ' 0)', Z.rope(330, 590, 1.0, 380)) + '</g>';
  return pp() + Z.lashCut(290, 290, 1.1) + G("", '<circle cx="330" cy="590" r="140" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/>' + rp + Z.line([[400, 330], [420, 456]], INK, 1.6), k);
});
shot([5, 2], still(330, 560, 1.5), function (u, d, t) {
  var rp = '<clipPath id="rp5b"><circle cx="330" cy="590" r="137"/></clipPath><g clip-path="url(#rp5b)"><rect x="180" y="440" width="300" height="300" fill="#eee5d0"/>' + G('translate(' + f(-30 * Math.sin(t * .6)) + ' 0)', Z.rope(330, 590, 1.0, 380)) + '</g>';
  return pp() + Z.lashCut(290, 290, 1.1) + '<circle cx="330" cy="590" r="140" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/>' + rp + label(380, 640, 450, 700, "حبل مجدول", ORANGE, at(u, .2, .5), 22);
});
// 6 · the chains hold each other with weak bonds and strong bridges
shot(6, still(320, 400, 1.05), function (u, d, t) { return pp() + H.chains(320, 400, 1.05); }, { tr: "out" });
shot([6, 1], still(320, 400, 1.05), function (u, d, t) { return pp() + H.chains(320, 400, 1.05) + label(236, 437, 170, 610, "رابطة ضعيفة", BLUE, at(u, .1, .5), 24); });
shot([6, 2], still(320, 400, 1.05), function (u, d, t) { return pp() + H.chains(320, 400, 1.05) + label(236, 437, 170, 610, "رابطة ضعيفة", BLUE, 1, 24) + label(230, 363, 190, 190, "رابطة قوية", GOLD, at(u, .1, .5), 24); });
// 7 · the strong bonds decide curly or straight
shot(7, fly([320, 400, 1.05], [240, 370, 1.6], 1.8), function (u, d, t) { var g = .5 + .5 * Math.sin(t * 4); return pp() + H.chains(320, 400, 1.05) + '<circle cx="230" cy="363" r="' + f(26 + 6 * g) + '" fill="' + GOLD + '" opacity="' + f(.15 + .15 * g) + '"/>' + label(230, 363, 190, 190, "رابطة قوية", GOLD, 1, 24); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + H.lock(170, 70, 1, { curl: 1, len: 600, n: 46 }) + H.lock(470, 70, 1, { curl: 0, len: 600, n: 46, shine: .8 }) + chip("كيرلي", 170, 730, ORANGE, at(u, .1, .3)) + chip("ناعم", 470, 730, BLUE, at(u, .5, .3));
}, { tr: "out" });
// 8 · «طب المكواة بتعمل إيه؟» — the flat iron, open
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.ironSide(80, 250, .62, { open: 16 + 6 * Math.sin(t * 2), hot: 1 }) + label(330, 300, 470, 560, "المكواة", ORANGE, at(u, .2, .5), 26) + q(150, 640, at(u, .4, .3)); });
// 9 · it opens the weak bonds only; the lock straightens… until water or humidity
shot(9, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = .08 + .55 * at(u, .1, d + .4);
  return pp() + ironing(k) + inChains(500, 640, 120, .55, { hOpen: at(u, .6, 1.2) }, at(u, .3, .4)) + chip("اتفكت", 500, 492, BLUE, at(u, 1.2, .3));
}, { tr: "in" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = .63 + .25 * at(u, 0, d); return pp() + ironing(k) + inChains(500, 640, 120, .55, { hOpen: 1 }, 1) + chip("اتفكت", 500, 492, BLUE, 1); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var c = .75 * at(u, .2, 1.6), s = ""; for (var i = 0; i < 12; i++) { var p = (u * .7 + i / 12) % 1; s += G("", Z.drop(110 + (i * 53) % 260, 60 + p * 600, 6 + (i % 3) * 2), p > .85 ? (1 - p) / .15 : 1); }
  return pp() + H.lock(220, 40, 1, { curl: c, len: 640, n: 46, wet: 1 }) + s + inChains(470, 560, 140, .62, { hOpen: .7, water: 1, wave: .5 * at(u, .2, 1.4) }, at(u, .1, .4)) + chip("رطوبة", 470, 390, BLUE, at(u, .4, .3));
});
// 10 · «طب الكيراتين بقى بيقعد شهور ليه؟» — her silky hair, months later
function calendar(x, y, txt, col, k) { k = pop(k); if (k <= 0) return "";
  var s = '<rect x="-62" y="-50" width="124" height="112" rx="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/><rect x="-62" y="-50" width="124" height="30" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-34 -60 V-40 M34 -60 V-40" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
  for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) s += '<rect x="' + (-50 + c * 21) + '" y="' + (-12 + r * 22) + '" width="15" height="14" rx="2" fill="#e8dfcb"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', s + T(txt, 0, 92, 26, col, 800)); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + vid("flip", 4.7 + u) + calendar(520, 130, "شهور", ORANGE, at(u, .2, .3)) + q(110, 160, at(u, .5, .3), 110); }, { tr: "out" });
// 11 · what straightens it isn't the keratin… usually formaldehyde
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(320, 470, 1.05, { vapor: 1, mol: 1 }) + label(320, 520, 520, 660, "كيراتين", OLIVE, at(u, .2, .5), 24); });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(320, 470, 1.05, { vapor: 1, mol: 1 }) + label(320, 520, 520, 660, "كيراتين", OLIVE, 1, 24) + cross(520, 650, 1.3, at(u, .1, .5)); });
shot([11, 2], fly([320, 420, .9], [320, 420, 1.0], 1.8), function (u, d, t) { return pp() + G('rotate(' + f(4 * Math.sin(t * .8)) + ' 320 420)', H.formaldehyde(320, 420, 1.55)) + chip("فورمالديهايد", 320, 120, ORANGE, at(u, .3, .3), 26); }, { tr: "in" });
// 12 · with the iron's heat it makes new bonds that hold the hair straight
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.ironSide(80, 150, .62, { open: 10, hot: 1 }) + H.chains(320, 470, 1.05, { hOpen: .6 }); }, { tr: "out" });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.ironSide(80, 150, .62, { open: 10, hot: 1 }) + H.chains(320, 470, 1.05, { xlink: at(u, .1, .8), hOpen: .6 }) + label(250, 470, 170, 660, "رابطة جديدة", ORANGE, at(u, .6, .5), 24); });
shot([12, 2], fly(W, [270, 470, 1.5], 1.8), function (u, d, t) { return pp() + H.ironSide(80, 150, .62, { open: 10, hot: 1 }) + H.chains(320, 470, 1.05, { xlink: 1, hOpen: .6 }) + label(250, 470, 170, 660, "رابطة جديدة", ORANGE, 1, 24); });
// 13 · like starch keeps a collar standing
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.collar(290, 450, .92); }, { tr: "out" });
shot([13, 1], fly(W, [300, 300, 1.4], 1.8), function (u, d, t) { return pp() + H.collar(290, 450, .92) + chip("واقفة", 470, 150, ORANGE, at(u, .6, .3)); });
// 14 · the heat turns it into vapour… that burns your eyes and throat
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ironing(.45, 300) + H.steam(300, 300, 1.2, 8, 1); }, { tr: "out" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + vid("teary", tearT(t)) + chip("بخار", 120, 140, BLUE, at(u, .2, .3)); });
shot([14, 2], fly(W, [310, 270, 1.4], 1.8), function (u, d, t) { return pp() + vid("teary", tearT(t)) + label(282, 206, 200, 110, "العين", ORANGE, at(u, .5, .5), 24) + label(320, 336, 430, 430, "الزور", ORANGE, at(u, 1.1, .5), 24); });
// 15 · and that vapour isn't the worst part
shot(15, fly([310, 270, 1.4], W, 1.8), function (u, d, t) { return pp() + vid("teary", tearT(t)) + chip("مش أخطر حاجة", 320, 640, ORANGE, at(u, .3, .3), 24); });
// 16–17 · the link-in-bio hook: the drawing blurs, a phone comes up in her hand and a finger taps the link; then back
function hookScene(t) { return pp() + vid("teary", tearT(t)); }
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(hookScene(t), u, { phase: "in" }); });
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(hookScene(t), u, { phase: "out" }); });
// «طب والفرد الكيميائي اللي بيقعد على طول؟» — a relaxer jar
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.jar(300, 450, 1.15) + q(520, 200, at(u, .4, .3)); });
// 18 · it breaks the strong bonds themselves; that part never curls again
shot(18, still(320, 400, 1.05), function (u, d, t) { return pp() + H.chains(320, 400, 1.05, { ssBroken: at(u, .2, 1.2) }) + label(230, 363, 180, 190, "اتكسرت", ORANGE, at(u, 1.0, .5), 24); }, { tr: "in" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.lock(320, 30, 1, { curl: 0, len: 720, n: 46, shine: .6 }); }, { tr: "out" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { var s = ""; for (var i = 0; i < 10; i++) { var p = (u * .7 + i / 10) % 1; s += G("", Z.drop(140 + (i * 61) % 360, 60 + p * 600, 7), p > .85 ? (1 - p) / .15 : 1); }
  return pp() + H.lock(320, 30, 1, { curl: 0, len: 720, n: 46, wet: 1 }) + s + chip("مية", 140, 150, BLUE, at(u, 0, .3)) + chip("ولا كيرلي", 470, 700, ORANGE, at(u, .6, .3)) + cross(470, 600, .9, at(u, .9, .5)); });
// 19 · weaker, snaps easily; new hair grows in curly from the root
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.scalp(320, 520, 1, { newCurl: 1, weak: 1, grow: .3 }) + label(460, 210, 470, 140, "أضعف", ORANGE, at(u, .2, .5), 24); });
shot([19, 1], fly(W, [400, 300, 1.4], 1.8), function (u, d, t) { return pp() + H.scalp(320, 520, 1, { newCurl: 1, weak: 1, grow: .3 }) + label(460, 210, 470, 140, "أضعف", ORANGE, 1, 24) + chip("بتتقصف", 470, 360, ORANGE, at(u, .8, .3)); });
shot([19, 2], fly([400, 300, 1.4], [320, 440, 1.2], 1.8), function (u, d, t) { return pp() + H.scalp(320, 520, 1, { newCurl: 1, weak: 1, grow: .3 + .5 * at(u, 0, d) }) + label(290, 450, 120, 300, "جديد: كيرلي", TEAL, at(u, .8, .5), 24); });
// 20 · the study: more than 4 times a year, more than double the uterine cancer risk
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.jar(300, 450, 1.15) + chip("دراسة أمريكية", 320, 120, INK, at(u, .2, .3), 24); }, { tr: "out" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.min(4, Math.floor(u / .35) + 1), s = "";
  for (var i = 0; i < 4; i++) s += calendar(110 + i * 140, 160, i < n ? "فردة" : "", i < n ? ORANGE : MUTE, i < n ? 1 : 0);
  return pp() + H.jar(300, 500, 1.0) + s + chip("+4 في السنة", 320, 330, ORANGE, at(u, 1.2, .3), 24); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.uterus(320, 330, .78, { risk: at(u, .3, 1.2) }) + label(320, 300, 520, 120, "الرحم", ORANGE, at(u, .4, .5), 24); }, { tr: "in" });
shot([20, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.uterus(320, 250, .62, { risk: 1 }) + H.riskChart(320, 720, .9, { k: at(u, .1, 1.2) }); });
// 21 · "formaldehyde-free" means safe? No.
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(300, 480, 1.0, { label: "من غير فورمالديهايد" }); }, { tr: "out" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(300, 480, 1.0, { label: "من غير فورمالديهايد" }) + check(500, 200, 1.2, at(u, .1, .5), OLIVE) + chip("أمان؟", 500, 300, OLIVE, at(u, .3, .3)); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(300, 480, 1.0, { label: "من غير فورمالديهايد" }) + cross(500, 200, 1.3, at(u, 0, .4)) + chip("لأ", 500, 300, ORANGE, at(u, .1, .3), 30); });
// 22 · some release it once heated; other substitutes were linked to kidney injury
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(300, 480, 1.0, { label: "من غير فورمالديهايد" }) + H.ironSide(380, 720, .3, { open: 6, hot: 1 }); });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.bottle(300, 480, 1.0, { label: "من غير فورمالديهايد", vapor: at(u, 0, .8), mol: 1 }) + H.ironSide(380, 720, .3, { open: 6, hot: 1 }) + chip("بتطلّعه", 480, 110, ORANGE, at(u, .4, .3)); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + H.kidney(360, 400, 1.15, { hurt: 0 }) + label(400, 300, 520, 140, "الكلى", OLIVE, at(u, .2, .5), 26); }, { tr: "in" });
shot([22, 3], fly(W, [360, 400, 1.25], 1.8), function (u, d, t) { return pp() + H.kidney(360, 400, 1.15, { hurt: at(u, .1, .8) }) + label(400, 300, 520, 140, "الكلى", ORANGE, 1, 26) + chip("حالات أذى", 220, 690, ORANGE, at(u, .6, .3)); });
// 23 · bottom line: straighten less, read the ingredients, stop if it burns
var TIPS = [["قللي الفرد", OLIVE], ["اقري المكونات", BLUE], ["لو حرقان: وقّفي", ORANGE]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 330, 600 + k * 62, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 22) + check(140, 600 + k * 62, .45, k === i ? at(u0, .2, .5) : 1, INK); return s; }
function calm(t) { return vid("jar", 1.2 + (t - LN[23].start), { y: -250 }); }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calm(t); }, { tr: "out" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calm(t) + tips(0, u); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calm(t) + tips(1, u); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calm(t) + tips(2, u); });
// 24 · the oddest: shoulder-length ends are about two years old, and every treatment stays with them
var SIDE = { x: 100, y: -200 };
function ruler(k) { k = clamp(k); if (k <= 0) return ""; var x = 165, y0 = 60, y1 = 745, s = draw("M" + x + " " + y0 + " L" + x + " " + y1, k, INK, 3);
  for (var i = 0; i <= 24; i++) { var q = i / 24; if (q > k) break; var y = lerp(y0, y1, q), big = i % 6 === 0;
    s += '<path d="M' + x + ' ' + f(y) + ' h' + (big ? 18 : 9) + '" stroke="' + INK + '" stroke-width="' + (big ? 2.6 : 1.4) + '"/>';
    if (big) s += T(["الجذر", "٦ شهور", "سنة", "سنة ونص", "سنتين"][i / 6], x - 10, y + 8, 22, INK, 800, "end").replace('<text ', '<text paint-order="stroke" stroke="' + PAPER + '" stroke-width="6" stroke-linejoin="round" '); }
  return s; }
function sideAt(t) { return vid("side", (t - LN[24].start) * 1.1, SIDE); }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sideAt(t) + ruler(at(u, .3, 2.0)); }, { tr: "out" });
shot([24, 2], fly(W, [345, 520, 1.15], 1.8), function (u, d, t) { return pp() + sideAt(t) + ruler(1) + '<circle cx="215" cy="720" r="' + f(26 + 3 * Math.sin(t * 3)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="7 5"/>' + chip("سنتين", 330, 700, ORANGE, at(u, .9, .3), 26); });
shot([24, 3], still(345, 520, 1.15), function (u, d, t) { var n = Math.min(4, Math.floor(u / .3) + 1), s = "";
  for (var i = 0; i < n; i++) s += chip("فردة", 470, 450 + i * 46, i % 2 ? GOLD : ORANGE, 1, 18);
  return pp() + sideAt(t) + ruler(1) + '<circle cx="215" cy="720" r="' + f(26 + 3 * Math.sin(t * 3)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="7 5"/>' + chip("سنتين", 330, 700, ORANGE, 1, 26) + s; });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: after the keratin, silky hair and the iron. line 1: eyes watering, the steam. line 2: the bottle and its vapour
  var s = Z.DEFS + H.DEFS;
  if (li === 0) s += vid("iron", (t - LN[0].start) * 1.6, { W: 608, H: 660 });
  else if (li === 1) s += vid("teary", 1.0 + (t - LN[1].start) * 1.3, { W: 608, H: 660 });
  else s += H.bottle(304, 380, 1.0, { vapor: 1, mol: 1 }) + T("؟", 500, 200, 120, ORANGE, 800);
  return s;
};
SCENE.bumper = function (u, t) { var k = (t * .35) % 1; return Z.DEFS + H.DEFS + H.lock(90, 18, .26, { split: k, top: 0, bottom: 1, len: 620, n: 30 }) + H.ironFace(92, 18 + k * 160, .16, { hot: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + H.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + H.chains(150, 140, .42, { xlink: 1, hOpen: .6 }) + H.lock(420, 10, .38, { curl: 0, len: 680, n: 34, shine: .8 }) + H.ironFace(425, 130, .2, { hot: 1 }) +
    H.formaldehyde(540, 210, .4) + callout("1", 60, 60, ease(u / .3)) + callout("2", 330, 120, ease(u / .3 - .5)) + callout("3", 560, 140, ease(u / .3 - 1)) + callout("4", 470, 50, ease(u / .3 - 1.5));
};
