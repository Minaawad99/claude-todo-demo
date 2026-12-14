window.CHUNKS = [[0.0], [0.0, 0.5429], [0.0], [0.0, 0.4194], [0.0], [0.0, 0.2239, 0.4925, 0.7761], [0.0, 0.3774, 0.6981], [0.0, 0.6389], [0.0, 0.2545, 0.5455], [0.0, 0.2708, 0.8125], [0.0, 0.4667], [0.0, 0.5079], [0.0, 0.3846], [0.0, 0.2687, 0.4925, 0.7164], [0.0, 0.3944, 0.507, 0.7324], [0.0, 0.2462, 0.5385, 0.8154], [0.0, 0.4091, 0.5909, 0.6515], [0.0, 0.2179, 0.5385, 0.7436], [0.0, 0.1857, 0.4429, 0.7857], [0.0, 0.1475, 0.459, 0.7869], [0.0, 0.4324, 0.6892], [0.0, 0.2368, 0.6316], [0.0, 0.58], [0.0, 0.2344, 0.4219, 0.6562], [0.0, 0.2833, 0.7167], [0.0], [0.0, 0.6304]];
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

// ── «تكيس المبايض» — shots. Drawings in draw.js (PC.*, traced from real anatomy pictures, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the
// part being talked about and back out. The life is in the drawing: she breathes and blinks, red cells drift, keys fly, sugar flows.
var Z = PC, ZC = Z.C, MUTE = "#6d6a64", RD = ZC.RED;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = String(txt).length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .42, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function blinkAt(t) { var p = (t % 3.9) / 3.9; return p > .955 ? 0 : 1; }
function woman(x, hipY, s, o, t) { o = o || {}; var fc = Object.assign({ eyes: blinkAt(t) }, o.face || {}); return PERSON.front(Object.assign({ x: x, y: hipY, s: s, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.6) }, o, { face: fc })).svg; }
var LN0 = 0;
function lens(cx, cy, r, inner, k, col) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "ln" + (++LN0);
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 5) + '" fill="#2a2016" opacity=".12"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f3ebda"/><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + (col || ORANGE) + '" stroke-width="5"/>'); }
function keysFly(t, n, x0, y0, x1, y1, s, seed) { var o = ""; for (var i = 0; i < n; i++) { var p = ((t * .3 + i / n + (seed || 0)) % 1), x = lerp(x0, x1, p) + 30 * Math.sin(i * 2.1 + t), y = lerp(y0, y1, p) + 24 * Math.cos(i * 1.7);
  o += Z.key(x, y, s || .4, -30 + 40 * Math.sin(i + t * .5), { op: p < .12 ? p / .12 : p > .88 ? (1 - p) / .12 : 1 }); } return o; }

// recurring drawings
var HIP1 = 420;
function hookWoman(t, k) { return woman(150, HIP1, 1.62, { face: { mouth: "neutral", brows: "worried", look: [.5, 0] }, arms: [{ rel: [-14, 70], hand: "relaxed" }, { to: [196, HIP1 - 12], hand: "flat" }] }, t) +
  lens(150, HIP1 - 10, 34, Z.uterusFront(150, HIP1 - 30, .105, { pcos: true, glow: .6 + .4 * Math.sin(t * 3) }), 1) +
  G("", '<path d="M180 ' + (HIP1 - 30) + ' L300 300 M182 ' + (HIP1 + 10) + ' L330 520" stroke="#2a2016" stroke-width="1.6" stroke-dasharray="5 4"/>', k) +
  lens(430, 400, 205, Z.uterusFront(430, 300, .7, { pcos: true, glow: .7 + .3 * Math.sin(t * 3) }), k); }
function membr(st, t) { return Z.membrane(320, 400, .98, { state: st }); }
var LOCK = [173, 300];
function muscleW(t, glow) { var w6 = woman(320, 420, 1.62, { face: { mouth: "smile" } }, t), g = "";
  [[290, 510], [352, 510], [262, 250], [380, 250]].forEach(function (p, i) { g += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="' + (i < 2 ? 40 : 26) + '" ry="' + (i < 2 ? 110 : 70) + '" fill="url(#pcglow)" opacity="' + f(glow * (.65 + .25 * Math.sin(t * 3 + i))) + '"/>'; });
  return w6 + g; }
function faceClose(t, o) { o = o || {}; var fs = 4.2, fHip = 900, FC = [320, fHip - 0.415 * 400 * fs], sp = "";
  var face = PERSON.front({ x: 320, y: fHip, s: fs, outfit: "womanCasual", breath: .3 * Math.sin(t), face: { mouth: o.mouth || "frown", brows: o.brows || "worried", eyes: blinkAt(t), look: [.3, .1] } }).svg;
  var ak = o.acne == null ? 1 : o.acne, hk = o.hair == null ? 1 : o.hair;
  if (ak > 0) [[-58, 28, 9], [-40, 52, 7], [62, 40, 8], [48, 70, 6], [-70, 60, 6], [30, -64, 6]].forEach(function (a) { var x = FC[0] + a[0] * 1.27, y = FC[1] + a[1] * 1.27, r = a[2] * 1.25;
    sp += G("", '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * 1.9) + '" fill="#d77a6c" opacity=".45"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#cf6253" stroke="#9a3b30" stroke-width="1.4"/><circle cx="' + f(x) + '" cy="' + f(y - 1) + '" r="' + f(r * .38) + '" fill="#fbf1d8"/><circle cx="' + f(x - r * .4) + '" cy="' + f(y - r * .45) + '" r="' + f(r * .2) + '" fill="#fff" opacity=".8"/>', ak); });
  if (hk > 0) [[-14, 70, 1.9], [2, 73, 1.6], [16, 69, 1.3], [-26, 64, 2.2], [26, 64, 1.1], [-8, 38, 2.6], [8, 38, .5]].forEach(function (h) { var x = FC[0] + h[0] * 1.27, y = FC[1] + h[1] * 1.27, a = h[2];
    sp += G("", '<path d="M' + f(x) + ' ' + f(y) + ' q' + f(Math.cos(a) * 9) + ' ' + f(Math.sin(a) * 9) + ' ' + f(Math.cos(a + .4) * 18) + ' ' + f(Math.sin(a + .4) * 18) + '" stroke="#241812" stroke-width="2.4" fill="none" stroke-linecap="round"/>', hk); });
  return { svg: '<clipPath id="fcc"><rect x="-50" y="-50" width="740" height="' + (o.clip || 900) + '"/></clipPath><g clip-path="url(#fcc)">' + face + sp + '</g>', FC: FC }; }
var USIMG = '<rect x="378" y="28" width="242" height="336" fill="#fbf8f1" stroke="#2a2016" stroke-width="3"/><image href="us-pcos.jpg" x="384" y="34" width="230" height="324" preserveAspectRatio="xMidYMid meet"/>';
function usRings(k) { var o = ""; [[472, 265, 26], [452, 161, 18], [547, 185, 20], [503, 118, 16], [408, 225, 16]].forEach(function (c, i) { o += G("", '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="6 4"/>', clamp(k * 5 - i)); }); return o; }
function walker(t, glow) { var ph = t * 3.2, wp = PERSON.walkPose(ph), o = Object.assign({ x: 170, s: 1.5, outfit: { base: "womanCasual", colors: { shirt: "#9fb6c6", shirtD: "#7f97a6" } }, face: { mouth: "smile", eyes: blinkAt(t) } }, wp); o.y = PERSON.sideHipY(o, 760);
  return PERSON.side(o).svg + G("", '<ellipse cx="180" cy="' + f(o.y + 80) + '" rx="40" ry="90" fill="url(#pcglow)"/>', glow * (.6 + .3 * Math.sin(t * 4))); }
function tenWomen(t, hl, qk) { var row = ""; for (var r = 0; r < 10; r++) { var hx = 64 + (r % 5) * 128, hy = 260 + Math.floor(r / 5) * 330, on = r === 6;
  row += (on ? G("", '<ellipse cx="' + hx + '" cy="' + (hy - 60) + '" rx="60" ry="170" fill="url(#pcglow)"/>', hl) : '') + PERSON.front({ x: hx, y: hy, s: .78, outfit: on && hl > .5 ? "woman" : { base: "womanCasual", colors: { shirt: ["#d8c7b3", "#b9c6cf", "#cdb9c6", "#c9cfb4", "#e0c9a8"][r % 5] } }, vol: .7, breath: .5 + .5 * Math.sin(t * 1.6 + r), face: { mouth: on ? "neutral" : "smile", eyes: blinkAt(t + r * .7) } }).svg; }
  return row + (qk ? q(64 + 1 * 128 + 40, 400, qk, 70) : ""); }

// 4 · «طب إيه علاقة العضلات بالمبايض؟» — the muscle and the ovary side by side, a question between them
shot(4, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.muscleBundle(200, 230, .5, { fiber: false }) + Z.ovaryCut(380, 560, .55, { pcos: true }) + q(470, 260, at(u, .3, .3), 120) + '<path d="M250 330 Q300 420 330 470" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="7 6" fill="none"/>' +
    label(200, 230, 130, 90, "العضلة", ORANGE, at(u, .2, .5), 24) + label(380, 560, 520, 730, "المبيض", OLIVE, at(u, .6, .5), 24);
}, { tr: "fade" });
// 5 · after a meal, sugar enters the blood; the body releases insulin
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.vessel(320, 450, .98, { sugar: .15 }) + iconBox(150, 150, 220, Z.loaf(0, 0, .72), at(u, .1, .5)); });
shot([5, 1], fly(W, [330, 450, 1.35], 1.8), function (u, d, t) { return pp() + Z.vessel(320, 450, .98, { sugar: .15 + .85 * at(u, 0, 1.5) }) + iconBox(150, 150, 220, Z.loaf(0, 0, .72), 1) + label(380, 400, 480, 300, "سكر", ORANGE, at(u, .8, .5), 26); });
shot([5, 2], still(330, 450, 1.35), function (u, d, t) { return pp() + Z.vessel(320, 450, .98, { sugar: 1 }) + keysFly(t, 5, 140, 380, 520, 520, .42) + label(200, 470, 160, 600, "الإنسولين", BLUE, at(u, .3, .5), 26); });
// 6 · insulin is a key: it comes down to the lock, turns, the gate opens, sugar flows in
shot(6, fly([330, 450, 1.35], W, 1.8), function (u, d, t) { var k = at(u, .2, 1.4), ky = lerp(60, 226, k);
  return pp() + membr("closed", t) + Z.key(LOCK[0], ky, .93, -90, {}) + label(LOCK[0] + 40, ky - 40, 470, 120, "مفتاح", ORANGE, at(u, .4, .5), 26); }, { tr: "fade" });
shot([6, 1], camPath(W, [[.1, 1.8, [250, 320, 1.4]]]), function (u, d, t) { return pp() + membr("open", t) + label(LOCK[0], 330, 90, 560, "القفل", OLIVE, at(u, .3, .5), 26); });
shot([6, 2], fly([250, 320, 1.4], W, 1.8), function (u, d, t) { return pp() + membr("open", t) + label(440, 400, 560, 240, "باب السكر", BLUE, at(u, .4, .5), 26) + chip("السكر بيدخل", 320, 740, OLIVE, at(u, .9, .3)); });
// 7 · the biggest place that takes the sugar: her muscles
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { var s = ""; for (var i = 0; i < 8; i++) { var p = (t * .35 + i / 8) % 1, side = i % 2; s += Z.glucose(lerp(side ? 600 : 40, side ? 360 : 280, p), lerp(120 + i * 40, 500, p), 13, i, 1 - p * .6); }
  return pp() + muscleW(t, at(u, .2, 1)) + s; }, { tr: "fade" });
shot([7, 1], fly(W, [320, 480, 1.5], 1.8), function (u, d, t) { return pp() + muscleW(t, 1) + label(352, 510, 520, 640, "عضلاتك", ORANGE, at(u, .6, .5), 28); });
// 8 · with PCOS the lock jams
shot(8, fly([320, 480, 1.5], W, 1.8), function (u, d, t) { return pp() + membr("closed", t) + Z.key(LOCK[0], 226, .93, -90, {}); }, { tr: "fade" });
shot([8, 1], camPath(W, [[0, 1.8, [210, 300, 1.7]]]), function (u, d, t) { return pp() + membr("stuck", t) + label(LOCK[0] - 20, 330, 90, 520, "معصلج", ORANGE, at(u, 1.2, .5), 26); });
shot([8, 2], fly([210, 300, 1.7], W, 1.8), function (u, d, t) { return pp() + membr("stuck", t) + chip("السكر برا", 470, 120, MUTE, at(u, .3, .3)) + label(440, 520, 560, 650, "الأبواب جوه", BLUE, at(u, .9, .5), 24); });
// 9 · like an old door: you turn the key once, twice… it won't open
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.oldDoor(320, 400, .98); }, { tr: "fade" });
shot([9, 1], fly(W, [320, 390, 1.6], 1.8), function (u, d, t) { return pp() + Z.oldDoor(320, 400, .98) + chip(at(u, .8, .1) > .5 ? "تاني" : "مرة", 320, 230, ORANGE, at(u, .1, .3)); });
shot([9, 2], still(320, 390, 1.6), function (u, d, t) { return pp() + Z.oldDoor(320, 400, .98) + cross(320, 390, 1.6, at(u, .1, .6)); });
// 10 · so the pancreas makes more and more keys
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pancreas(355, 500, .7, { keys: .1 }) + label(420, 470, 520, 680, "البنكرياس", ORANGE, at(u, .3, .5), 26); }, { tr: "fade" });
shot([10, 1], camPath(W, [[.1, 1.8, [330, 330, 1.25]]]), function (u, d, t) { return pp() + Z.pancreas(355, 500, .7, { keys: at(u, 0, 2), islet: [-150, -390] }) + label(250, 230, 120, 70, "خلايا بيتا", BLUE, at(u, .8, .5), 24) + chip("مفاتيح أكتر", 470, 720, ORANGE, at(u, 1.4, .3)); });
// 11 · the link in the bio over the pancreas, blurred
function linkScene(t) { return pp() + Z.pancreas(355, 500, .7, { keys: 1, islet: [-150, -390] }); }
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(linkScene(t), u, { phase: "in" }); });
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(linkScene(t), u, { phase: "out" }); });
// 12b · «طب الزيادة دي بتروح فين؟» — the keys drift away… toward the pelvis
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.uterusFront(320, 250, .98, { pcos: true }) + keysFly(t, 6, 320, -40, 130, 340, .45) + keysFly(t, 6, 320, -40, 520, 340, .45, .5) + q(320, 690, at(u, .2, .3), 110); });
// 13 · the extra insulin reaches the ovaries and says: make more male hormones
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.uterusFront(320, 250, .98, { pcos: true, glow: at(u, .2, 1) }) + keysFly(t, 6, 320, -40, 130, 340, .45) + keysFly(t, 6, 320, -40, 520, 340, .45, .5); }, { tr: "fade" });
shot([13, 1], fly(W, [125, 360, 2.2], 1.8), function (u, d, t) { return pp() + Z.uterusFront(320, 250, .98, { pcos: true, glow: 1 }) + keysFly(t, 6, 200, 200, 125, 355, .3) + label(125, 355, 190, 420, "المبيض", OLIVE, at(u, 1.2, .5), 12); });
shot([13, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.follicleZoom(300, 380, 1.0, { theca: at(u, 0, 1), keys: at(u, .1, 1.2) }) + label(300, 600, 160, 720, "خلايا الثيكا", ORANGE, at(u, .6, .5), 26); }, { tr: "in" });
shot([13, 3], camPath(W, [[.1, 1.8, [380, 440, 1.25]]]), function (u, d, t) { return pp() + Z.follicleZoom(300, 380, 1.0, { theca: 1, keys: 1, testo: at(u, 0, 1.2) }) + label(470, 520, 560, 700, "هرمون ذكورة", ORANGE, at(u, .8, .5), 22); });
// 14 · acne, extra hair, the missed period
shot(14, fly([380, 440, 1.25], W, 1.8), function (u, d, t) { return pp() + Z.follicleZoom(300, 380, 1.0, { theca: 1, keys: 1, testo: 1 }); });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { var F = faceClose(t, { acne: at(u, .1, .8), hair: 0 }); return pp() + F.svg + label(F.FC[0] - 74, F.FC[1] + 36, 110, 120, "حبوب", RD, at(u, .4, .5), 28); }, { tr: "fade" });
shot([14, 2], fly(W, [320, 330, 1.5], 1.8), function (u, d, t) { var F = faceClose(t, { acne: 1, hair: at(u, .3, .8) }); return pp() + F.svg + label(F.FC[0] - 18, F.FC[1] + 92, 470, 470, "شعر خشن", MUTE, at(u, .9, .5), 22); });
shot([14, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 380, 1.15, { days: [3, 4, 5, 6], missing: at(u, .3, .2) > .5, title: "الدورة" }); }, { tr: "fade" });
// 15 · the eggs stop halfway; on the scan, a string of pearls
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, .95) + label(206, 380, 110, 170, "بويضة بتكمل", OLIVE, at(u, .3, .5), 24); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, .95, { pcos: true }) + chip("واقفة", 320, 120, ORANGE, at(u, .3, .3)); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G("", USIMG, at(u, 0, .5)) + chip("الصورة الحقيقية", 498, 392, INK, at(u, .2, .3)) + Z.ovaryCut(260, 590, .72, { pcos: true }); });
shot([15, 3], fly(W, [480, 230, 1.6], 1.8), function (u, d, t) { return pp() + USIMG + usRings(at(u, .2, 1)) + chip("الصورة الحقيقية", 498, 392, INK, 1) + Z.ovaryCut(260, 590, .72, { pcos: true }) + label(472, 285, 420, 440, "عقد اللولي", ORANGE, at(u, 1.0, .5), 18); });
// 16 · not cysts to remove: eggs waiting
shot(16, fly([480, 230, 1.6], W, 1.8), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, .95, { pcos: true }) + chip("أكياس؟", 320, 120, MUTE, at(u, .8, .3)); }, { tr: "fade" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, .95, { pcos: true }) + chip("أكياس؟", 320, 120, MUTE, 1) + chip("تتشال؟", 320, 680, MUTE, at(u, .1, .3)); });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, .95, { pcos: true }) + chip("أكياس؟", 320, 120, MUTE, 1) + cross(320, 120, 1.4, at(u, 0, .4)); });
shot([16, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.follicleZoom(320, 390, 1.0, {}) + label(390, 450, 420, 700, "بويضة مستنية", OLIVE, at(u, .5, .5), 24); }, { tr: "in" });
// 17 · a new name: PMOS, because the root is hormones and sugar
function nameCard(u, t, k2) { var a = '<g transform="translate(320 200)"><rect x="-170" y="-60" width="340" height="120" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + '<text x="0" y="26" text-anchor="middle" style="font:800 74px \'Noto Serif\';fill:' + INK + '">PCOS</text></g>';
  return a + cross(320, 200, 2.2, k2) + G("", '<g transform="translate(320 400)"><rect x="-170" y="-60" width="340" height="120" rx="14" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/><text x="0" y="26" text-anchor="middle" style="font:800 74px \'Noto Serif\';fill:#fbf8f1">PMOS</text></g>', at(u, .3, .5)); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nameCard(-1, t, at(u, .4, .5)); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nameCard(u, t, 1); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nameCard(1, t, 1) + iconBox(180, 640, 200, Z.key(0, 0, .9, -20, {}), at(u, .1, .4)) + iconBox(460, 640, 200, Z.glucose(-40, 0, 30) + Z.testo(10, 10, .9), at(u, .5, .4)); });
// 18 · even a slim woman's muscles can shut the door
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.front({ x: 200, y: 420, s: 1.62, outfit: "woman", breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "neutral", brows: "worried", eyes: blinkAt(t) } }).svg + Z.scale(470, 600, .62, { kg: "52.0" }) + label(470, 580, 520, 420, "رفيعة", OLIVE, at(u, .3, .5), 26); }, { tr: "fade" });
shot([18, 2], fly(W, [470, 230, 1.7], 1.8), function (u, d, t) { return pp() + PERSON.front({ x: 200, y: 420, s: 1.62, outfit: "woman", breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "neutral", brows: "worried", eyes: blinkAt(t) } }).svg + Z.scale(470, 600, .62, { kg: "52.0" }) + lens(470, 220, 150, Z.membrane(470, 230, .48, { state: "stuck" }), at(u, 0, .6)) + G("", '<path d="M228 510 L400 340" stroke="#2a2016" stroke-width="1.6" stroke-dasharray="5 4"/>', at(u, .2, .5)); });
// 19 · the fix: a moving muscle pulls the sugar in by itself, without a key
shot(19, fly([470, 230, 1.7], W, 1.8), function (u, d, t) { return pp() + walker(t, 0) + q(470, 260, at(u, .1, .3), 120); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + walker(t, at(u, 0, .8)) + label(180, 580, 360, 640, "العضلة شغالة", ORANGE, at(u, .4, .5), 24); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + walker(t, 1) + lens(450, 240, 170, Z.membrane(450, 260, .54, { state: "move" }), at(u, 0, .6)); });
shot([19, 3], fly(W, [450, 300, 1.5], 1.8), function (u, d, t) { return pp() + walker(t, 1) + lens(450, 240, 170, Z.membrane(450, 260, .54, { state: "move" }), 1) + chip("من غير مفتاح", 450, 450, ORANGE, at(u, .4, .3)); });
// 20 · in studies: weeks of exercise, the weight barely moved
shot(20, fly([450, 300, 1.5], W, 1.8), function (u, d, t) { var cal = ""; for (var i = 0; i < 8; i++) cal += chip(i < Math.floor(at(u, .4, 2.4) * 8) ? "✓" : " ", 110 + (i % 4) * 140, 640 + Math.floor(i / 4) * 64, i < Math.floor(at(u, .4, 2.4) * 8) ? OLIVE : "#b8ad96", 1, 20);
  return pp() + walker(t, .6) + cal + chip("كام أسبوع", 470, 120, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scale(170, 300, .62, { kg: "68.0" }) + Z.scale(470, 300, .62, { kg: at(u, .2, 1.2) > .5 ? "67.6" : "68.0" }) + chip("قبل", 170, 140, MUTE, 1) + chip("بعد", 470, 140, OLIVE, at(u, .1, .3)) + chip("تقريبًا زي ما هو", 320, 560, MUTE, at(u, .9, .3)); }, { tr: "fade" });
// 21 · yet insulin dropped and the symptoms calmed
function keyPile(n, x, y) { var s = ""; for (var k = 0; k < n; k++) s += Z.key(x + (k % 3) * 80 - 80, y + Math.floor(k / 3) * 62, .55, -25); return s; }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scale(170, 300, .62, { kg: "68.0" }) + Z.scale(470, 300, .62, { kg: "67.6" }) + keyPile(9, 170, 470) + chip("إنسولين", 170, 680, ORANGE, 1); });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.round(lerp(9, 3, at(u, .1, 1.2))); return pp() + Z.scale(170, 300, .62, { kg: "68.0" }) + Z.scale(470, 300, .62, { kg: "67.6" }) + keyPile(9, 170, 470) + keyPile(n, 470, 470) + chip("إنسولين أقل", 470, 680, OLIVE, at(u, .6, .3)) + '<path d="M300 520 h60" stroke="' + INK + '" stroke-width="4"/><path d="M362 520 l-14 -9 v18 z" fill="' + INK + '"/>'; });
shot([21, 2], fly(W, [320, 330, 1.5], 1.8), function (u, d, t) { var k = at(u, .2, 1.2), F = faceClose(t, { acne: 1 - k, hair: 1 - k, mouth: k > .5 ? "smile" : "neutral", brows: k > .5 ? "neutral" : "worried" }); return pp() + F.svg + check(520, 120, 1, at(u, 1.2, .5), OLIVE); }, { tr: "fade" });
// 22 · exercise doesn't replace the doctor: she decides the treatment
shot(22, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + PERSON.front({ x: 200, y: 420, s: 1.55, outfit: { base: "doctor", hair: "long", fem: true }, breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "smile", eyes: blinkAt(t), look: [.6, 0] }, arms: [{ rel: [-14, 70], hand: "relaxed" }, { to: [300, 390], hand: "open" }] }).svg +
    woman(490, 430, 1.5, { face: { mouth: "smile", look: [-.6, 0] } }, t + 1) + label(200, 260, 120, 90, "الدكتورة", BLUE, at(u, .3, .5), 26);
}, { tr: "fade" });
shot([22, 1], fly(W, [250, 330, 1.35], 1.8), function (u, d, t) {
  return pp() + PERSON.front({ x: 200, y: 420, s: 1.55, outfit: { base: "doctor", hair: "long", fem: true }, breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "smile", eyes: blinkAt(t), look: [.6, 0] }, arms: [{ rel: [-14, 70], hand: "relaxed" }, { to: [300, 390], hand: "open" }] }).svg +
    woman(490, 430, 1.5, { face: { mouth: "smile", look: [-.6, 0] } }, t + 1) + chip("علاجك", 330, 160, BLUE, at(u, .6, .3));
});
// 23 · bottom line: a closed muscle, extra insulin, confused ovaries, symptoms
function recap(u, n) { var s = "", B = [[170, 190], [470, 190], [170, 520], [470, 520]];
  var inner = [Z.muscleBundle(0, 0, .3, { fiber: false }), keyPile(6, 40, -30).replace(/scale\(0\.55\)/g, "scale(0.45)"), Z.ovaryCut(0, 0, .45, { pcos: true }), Z.skinPatch(0, 0, .55, { hair: true })];
  for (var i = 0; i < 4; i++) if (i <= n) s += iconBox(B[i][0], B[i][1], 250, '<clipPath id="rc' + i + '"><rect x="-125" y="-125" width="250" height="250"/></clipPath><g clip-path="url(#rc' + i + ')">' + inner[i] + '</g>', i === n ? at(u, 0, .4) : 1) + callout(String(i + 1), B[i][0] - 110, B[i][1] - 110, i === n ? at(u, .2, .3) : 1, 18);
  for (i = 0; i < 3; i++) if (i < n) s += '<path d="M' + (B[i][0] + (i === 1 ? -60 : 120)) + ' ' + (B[i][1] + (i === 1 ? 120 : 0)) + ' L' + (B[i + 1][0] + (i === 1 ? 60 : -130)) + ' ' + (B[i + 1][1] + (i === 1 ? -130 : 0)) + '" stroke="' + ORANGE + '" stroke-width="4"/>';
  return s; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chip("من الآخر", 320, 400, INK, at(u, 0, .3), 30); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(u, 0); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(u, 1); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = u > 1.2 ? 3 : 2; return pp() + recap(u > 1.2 ? u - 1.2 : u, k); });
// 24 · one in ten women, and most don't know
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tenWomen(t, 0, 0); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tenWomen(t, at(u, .1, .6), 0) + chip("1 من 10", 320, 52, ORANGE, at(u, .4, .3), 26); });
shot([24, 2], fly(W, [192, 420, 1.6], 1.8), function (u, d, t) { return pp() + tenWomen(t, 1, at(u, .5, .4)) + chip("1 من 10", 320, 52, ORANGE, 1, 26); });

// ── opening card (the hook, with all the anatomy), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS, k = clamp((t - LN[li].start) / .6);
  if (li === 0) s += G('scale(.95)', hookWoman(t, ease(clamp(t / .7))));
  else if (li === 1) s += G('translate(0 30) scale(.95)', Z.ovaryCut(320, 300, .95, { pcos: true }) + cross(320, 300, 2.4, ease(clamp((t - LN[1].start - .9) / .6))) + label(150, 240, 120, 70, "المبيض", OLIVE, ease(k), 26));
  else s += G('translate(0 20) scale(.95)', Z.muscleBundle(290, 330, .8) + '<ellipse cx="300" cy="330" rx="230" ry="130" fill="url(#pcglow)" opacity="' + f(.35 + .2 * Math.sin(t * 4)) + '"/>' + label(300, 290, 330, 90, "عضلاتك", ORANGE, ease(k), 30));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.ovaryOut(90, 120, .9, -10, { pcos: true }) + Z.key(90, 170, .45, -20 + 20 * Math.sin(t * 3), {}); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.muscleBundle(110, 150, .28, { fiber: false }) + Z.key(250, 110, .5, -20) + Z.key(270, 160, .5, -10) + Z.pancreas(300, 220, .2) + Z.ovaryCut(500, 140, .33, { pcos: true }) +
    callout("1", 40, 60, ease(u / .3)) + callout("2", 230, 60, ease(u / .3 - .5)) + callout("3", 330, 240, ease(u / .3 - 1)) + callout("4", 560, 60, ease(u / .3 - 1.5));
};
