window.CHUNKS = [[0.0, 0.2576, 0.5758, 0.803], [0.0], [0.0], [0.0, 0.4194], [0.0, 0.55], [0.0, 0.5231], [0.0, 0.3913, 0.7246], [0.0, 0.625], [0.0], [0.0, 0.6154], [0.0, 0.561], [0.0, 0.2333, 0.5, 0.75], [0.0, 0.3529], [0.0, 0.4157, 0.6404, 0.8202], [0.0, 0.4366, 0.7887], [0.0, 0.5], [0.0, 0.4565], [0.0, 0.614], [0.0, 0.2667, 0.4667, 0.7222], [0.0, 0.6667, 0.9474], [0.0, 0.25, 0.5125], [0.0, 0.2273, 0.3939, 0.5758, 0.8182], [0.0, 0.5769, 0.7821], [0.0, 0.8235], [0.0], [0.0, 0.6304]];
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

// ── «النفس الطويل والأنيميا» — shots. Drawings in draw3.js (KH.ia.*, traced from real photos, ../refs/SOURCES.md), on the
// «البروتين» helpers (draw.js + draw2.js). Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being
// talked about and back. Life: the woman breathes, air runs down the airways, cells flow in the vessel, wheels turn, the heart beats.
var Z = KH, IA = KH.ia, RED = "#c3203a", GREEN = "#4f8a3a", BROWN = "#7a5233", GOLD = "#9a7a1a", PURP = "#7d4b9a", DARK = "#2a2016";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var WOM = { base: "woman", colors: { shirt: "#d8b43a", shirtD: "#b08e22", pants: "#3e4656", pantsD: "#2b3240", hair: "#6b3a22", hairL: "#a8653a" } };
function tt() { return window.__t || 0; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .45, sz, "#fbf8f1", 800)); }
function ring(cx, cy, r, inner, k, id) { k = k == null ? 1 : k; if (k <= 0) return "";
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(pop(k)) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#000" opacity=".12"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 3) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'); }
function face(cx, cy, s, fc) { return PERSON.front({ x: cx, y: cy + 166 * s, s: s, outfit: WOM, face: fc, breath: .5 + .5 * Math.sin(tt() * 1.6) }).svg; }
function meter(x, y, k, lab) { var w = 220; return '<rect x="' + (x - 60) + '" y="' + (y - 50) + '" width="340" height="90" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="11" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + f((w - 6) * k) + '" height="16" rx="8" fill="' + (k < .5 ? RED : GREEN) + '"/>' + T(lab, x + w / 2, y - 12, 19, INK, 800); }
function smear(cx, cy, r, def, seed, n) { var out = '<rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + (2 * r) + '" height="' + (2 * r) + '" fill="#f6ead8"/>'; n = n || (def ? 13 : 24);
  for (var i = 0; i < n; i++) { var a = hash(i + seed) * 6.28, d = Math.sqrt(hash(i * 7 + seed)) * r * .85; out += IA.rbc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, (def ? 20 : 30) * (.9 + hash(i) * .2), { tilt: .05 + hash(i + 3) * .2, pale: def, rot: hash(i) * 90 + tt() * 6 }); } return out; }
function sinuses(cx, cy, s, blocked, k) { k = k == null ? 1 : k; var out = "", fill = blocked ? "#c9c35a" : "#dceef7", st = blocked ? "#7d7a2a" : "#4a6f8a";
  [-1, 1].forEach(function (sd) {
    out += '<path d="M' + (cx + sd * 2 * s) + ' ' + (cy - 22 * s) + ' q' + (sd * 7 * s) + ' ' + (-7 * s) + ' ' + (sd * 10 * s) + ' ' + (1 * s) + ' q' + (-sd * 4 * s) + ' ' + (3 * s) + ' ' + (-sd * 10 * s) + ' ' + (2 * s) + 'z" fill="' + fill + '" stroke="' + st + '" stroke-width="2.4" opacity=".88"/>';
    out += '<path d="M' + (cx + sd * 4 * s) + ' ' + (cy - 1 * s) + ' q' + (sd * 8 * s) + ' ' + (-2 * s) + ' ' + (sd * 9 * s) + ' ' + (4 * s) + ' q0 ' + (5 * s) + ' ' + (-sd * 6 * s) + ' ' + (6 * s) + ' q' + (-sd * 3 * s) + ' ' + (-2 * s) + ' ' + (-sd * 3 * s) + ' ' + (-9 * s) + 'z" fill="' + fill + '" stroke="' + st + '" stroke-width="2.4" opacity=".88"/>';
    if (blocked) for (var i = 0; i < 5; i++) out += '<circle cx="' + (cx + sd * (6 + hash(i) * 5) * s) + '" cy="' + (cy + (1 + hash(i + 4) * 5) * s + Math.sin(tt() * 2 + i) * 2) + '" r="' + (3 + hash(i) * 3) + '" fill="#fff" opacity=".5"/>'; });
  return G("", out, k); }
function arrows(p0, p1, col, n, stopAt) { var out = "", t = tt(); for (var i = 0; i < n; i++) { var k = (t * .6 + i / n) % 1; if (stopAt != null) k = Math.min(k, stopAt);
    var x = p0[0] + (p1[0] - p0[0]) * k, y = p0[1] + (p1[1] - p0[1]) * k, ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 57.3;
    out += '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ')"><path d="M-16 -7 L4 0 L-16 7" stroke="' + col + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'; } return out; }
function room() { return IA.room({ live: 1 }).svg; }
function chestLungs() { return face(320, 190, 3.6, { eyes: .15, brows: "worried", mouth: "o", look: [0, .2] }) + IA.lungs(320, 560, .48, { air: 1 }); }
function vesselFew(y, h) { return IA.vessel(0, y, 640, h, { o2: 1, n: 3, pale: 1, small: 1 }); }

// 4 · where does the oxygen go after the lungs?
shot(4, still(W[0], W[1], W[2]), function (u) { return pp() + IA.lungs(320, 450, .95, { air: 1 }) + label(320, 120, 470, 90, "الهوا", BLUE, at(u, .2, .5), 24); }, { tr: "fade" });
shot([4, 1], fly(W, [200, 560, 1.9], 1.8), function (u) { return pp() + IA.lungs(320, 450, .95, { air: 1 }) + label(150, 560, 110, 690, "الأكياس الهوائية", "#b25a5f", at(u, 1.2, .5), 22); });
// 5 · millions of red cells, filled with haemoglobin
shot(5, still(W[0], W[1], W[2]), function (u) { return pp() + IA.alveoli(320, 430, 1.25, {}) + label(270, 520, 130, 700, "أوعية دم", RED, at(u, .2, .5), 24); }, { tr: "in" });
shot([5, 1], still(W[0], W[1], W[2]), function (u) { return pp() + IA.vessel(0, 220, 640, 200, { o2: 1, n: 7 }) + label(340, 160, 520, 70, "كرة دم حمرا", RED, at(u, .2, .5), 24) +
  ring(320, 560, 180, IA.rbc(320, 560, 120, { tilt: .2 }) + (function () { var r = ""; for (var i = 0; i < 26; i++) r += '<circle cx="' + f(250 + hash(i) * 140 + Math.sin(tt() + i) * 3) + '" cy="' + f(520 + hash(i + 9) * 80) + '" r="7" fill="' + PURP + '" stroke="' + INK + '" stroke-width="1"/>'; return r; })(), at(u, .3, .5), "r5") +
  label(330, 560, 500, 760, "هيموجلوبين", PURP, at(u, .8, .5), 24); }, { tr: "fade" });
// 6 · iron at its heart grabs the oxygen and carries it round the body
shot(6, still(W[0], W[1], W[2]), function (u) { return pp() + IA.hemoglobin(320, 400, 1.55, { o2: 0 }); }, { tr: "fade" });
shot([6, 1], fly(W, [210, 330, 1.7], 1.8), function (u) { return pp() + IA.hemoglobin(320, 400, 1.55, { o2: u < 1 ? 0 : 1 + Math.floor(Math.min(3, (u - 1) * 3)) }) + label(208, 338, 160, 250, "حديد", "#b5651d", at(u, .2, .5), 24) + label(228, 290, 330, 230, "أكسجين", RED, at(u, 1.2, .5), 24); });
shot([6, 2], fly([210, 330, 1.7], W, 1.8), function (u) { return pp() + IA.hemoglobin(320, 400, 1.55, { o2: 4 }) + chip("الحديد هو اللي بيمسك الأكسجين", 320, 700, DARK, at(u, .6, .4), 22); });
// 7 · like delivery: iron is the motorbike, oxygen the order
shot(7, still(W[0], W[1], W[2]), function (u) { return pp() + IA.scooter(340, 560, .82, { rider: 1, order: 0 }) + chip("الموتوسيكل = الحديد", 180, 110, BROWN, at(u, .6, .3)); }, { tr: "fade" });
shot([7, 1], fly(W, [220, 360, 1.5], 1.8), function (u) { return pp() + IA.scooter(340, 560, .82, { rider: 1, order: 1 }) + chip("الموتوسيكل = الحديد", 180, 110, BROWN, 1) + chip("الأوردر = الأكسجين", 220, 220, RED, at(u, .4, .3)); });
// 8 · what if iron is low?
shot(8, still(W[0], W[1], W[2]), function (u) { return pp() + IA.scooter(340, 560, .82, { rider: 1, speed: .2, lines: false }) + G("", T("؟", 520, 300, 170, ORANGE, 800), at(u, .1, .3)); }, { tr: "fade" });
// 9 · fewer, smaller red cells… fewer bikes
shot(9, still(W[0], W[1], W[2]), function (u) { return pp() + ring(170, 330, 140, smear(170, 330, 140, 0, 1), at(u, 0, .4), "r9a") + ring(470, 330, 140, smear(470, 330, 140, 1, 7), at(u, .5, .4), "r9b") +
  chip("حديد كفاية", 170, 510, GREEN, at(u, .2, .3)) + chip("حديد قليل", 470, 510, RED, at(u, .7, .3)); }, { tr: "fade" });
shot([9, 1], still(W[0], W[1], W[2]), function (u) { return pp() + ring(170, 330, 140, smear(170, 330, 140, 0, 1), 1, "r9c") + ring(470, 330, 140, smear(470, 330, 140, 1, 7), 1, "r9d") + chip("حديد كفاية", 170, 510, GREEN, 1) + chip("حديد قليل", 470, 510, RED, 1) +
  G("", IA.scooter(110, 640, .24, { rider: 1, lines: false, speed: .3 }) + IA.scooter(230, 640, .24, { rider: 1, lines: false, speed: .3 }) + IA.scooter(170, 730, .24, { rider: 1, lines: false, speed: .3 }), at(u, .1, .3)) +
  G("", IA.scooter(470, 690, .24, { rider: 1, lines: false, speed: .3 }), at(u, .5, .3)); });
// 10 · the food is ready, nobody to deliver it
shot(10, still(W[0], W[1], W[2]), function (u) { return pp() + IA.restaurant(320, 450, .95, { bell: 0 }); }, { tr: "fade" });
shot([10, 1], fly(W, [320, 560, 1.4], 1.8), function (u) { return pp() + IA.restaurant(320, 450, .95, { bell: 1 }) + '<path d="M120 720 L520 720" stroke="' + INK + '" stroke-width="3" stroke-dasharray="20 14"/>' + chip("مفيش دليفري!", 320, 650, RED, at(u, .5, .3)); });
// 11 · link in bio
shot(11, still(W[0], W[1], W[2]), function (u) { return pp() + LINKHOOK.frame(IA.restaurant(320, 450, .95, {}), u, { phase: "in" }); });
// 12 · back to breathing: why the long breaths?
shot(12, still(W[0], W[1], W[2]), function (u) { return pp() + LINKHOOK.frame(face(320, 300, 5.2, { eyes: .15, brows: "worried", mouth: "o", look: [0, .2] }), u, { phase: "out" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 300, 5.2, { eyes: .15, brows: "worried", mouth: "o", look: [0, .2] }) + IA.breath(400, 420, 1.2, { dir: 1 }) + G("", T("؟", 540, 220, 150, ORANGE, 800), at(u, .2, .3)); }, { tr: "fade" });
// 13 · the body makes up: the heart races, you sigh
shot(13, still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 300, 5.2, { eyes: .5, brows: "worried", mouth: "neutral" }) + meter(210, 690, .25, "الأكسجين في العضلات والمخ"); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u) { return pp() + IA.heart(330, 420, 1.15, { rate: 1.2 }); }, { tr: "fade" });
shot([13, 2], fly(W, [330, 380, 1.35], 1.8), function (u) { return pp() + IA.heart(330, 420, 1.15, { rate: 2.2 }) + chip("القلب يدق أسرع", 330, 160, RED, at(u, .2, .3)) +
  draw("M60 690 L170 690 L190 650 L210 730 L230 600 L250 690 L330 690 L350 650 L370 730 L390 600 L410 690 L580 690", at(u, .1, 1.4), RED, 4); });
shot([13, 3], still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 300, 5.2, { eyes: .1, brows: "worried", mouth: "o" }) + IA.breath(400, 420, 1.3, { dir: 1 }) + chip("تتنهد أكتر", 320, 700, BLUE, at(u, .3, .3)); }, { tr: "fade" });
// 14 · more air doesn't help: plenty of air, few carriers
shot(14, still(W[0], W[1], W[2]), function (u) { return pp() + IA.lungs(320, 330, .5, { air: 1 }) + label(320, 150, 500, 90, "هوا كتير", GREEN, at(u, .2, .5), 24); }, { tr: "fade" });
shot([14, 1], fly(W, [320, 560, 1.3], 1.8), function (u) { return pp() + IA.lungs(320, 330, .5, { air: 1 }) + label(320, 150, 500, 90, "هوا كتير", GREEN, 1, 24) + G("", vesselFew(640, 150), at(u, .1, .4)); });
shot([14, 2], still(320, 560, 1.3), function (u) { return pp() + IA.lungs(320, 330, .5, { air: 1 }) + vesselFew(640, 150) + label(300, 640, 140, 760, "كرات قليلة", RED, at(u, .1, .5), 24); });
// 15 · how do you tell it from sinuses?
shot(15, still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 330, 5.4, { eyes: .7, brows: "worried", mouth: "neutral" }) + sinuses(320, 330, 5.4, 0, at(u, .4, .4)) + label(285, 215, 120, 90, "الجيوب الأنفية", "#7d7a2a", at(u, .6, .5), 24); }, { tr: "fade" });
// 16 · sinuses block the road
shot(16, still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 330, 5.4, { eyes: .7, brows: "worried", mouth: "open" }) + sinuses(320, 330, 5.4, 1, at(u, 0, .6)) + label(285, 215, 120, 90, "الجيوب الأنفية", "#7d7a2a", 1, 24); });
shot([16, 1], fly(W, [380, 380, 1.5], 1.8), function (u) { return pp() + face(320, 330, 5.4, { eyes: .7, brows: "worried", mouth: "open" }) + sinuses(320, 330, 5.4, 1) + arrows([620, 420], [345, 362], BLUE, 3, .55) + cross(354, 358, .8, at(u, .6, .4)); });
// 17 · anaemia: the air goes in, the delivery fails
shot(17, still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 264, 4.3, { eyes: .5, brows: "worried", mouth: "o" }) + sinuses(320, 264, 4.3, 0) + arrows([620, 300], [345, 282], BLUE, 4) + chip("الهوا داخل ✓", 160, 520, GREEN, at(u, .4, .3)); }, { tr: "fade" });
shot([17, 1], fly(W, [320, 560, 1.25], 1.8), function (u) { return pp() + face(320, 264, 4.3, { eyes: .5, brows: "worried", mouth: "o" }) + sinuses(320, 264, 4.3, 0) + arrows([620, 300], [345, 282], BLUE, 4) + chip("الهوا داخل ✓", 160, 520, GREEN, 1) + vesselFew(640, 150) + chip("التوصيل واقع ✗", 470, 520, RED, at(u, .5, .3)); });
// 18 · what lowers iron
shot(18, still(W[0], W[1], W[2]), function (u) { return pp() + IA.blister(320, 400, .8, {}) + G("", T("؟", 520, 300, 170, ORANGE, 800), at(u, .1, .3)); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u) { return pp() + IA.calendar(320, 330, 1.5, {}) + chip("دورة تقيلة", 320, 620, RED, at(u, .3, .3)); }, { tr: "fade" });
shot([18, 2], still(W[0], W[1], W[2]), function (u) { return pp() + IA.plate(320, 420, 1.7) + chip("لحمة قليلة", 320, 620, BROWN, at(u, .3, .3)); }, { tr: "fade" });
shot([18, 3], still(W[0], W[1], W[2]), function (u) { return pp() + IA.plate(200, 520, .9, { noMeat: false }) + IA.teaGlass(440, 520, 2.2) + chip("شاي ورا الأكل على طول", 320, 690, BROWN, at(u, .3, .3)); }, { tr: "fade" });
// 19 · the myth: stopping the pills when breathing gets better… no
shot(19, still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 260, 3.6, { eyes: 1, brows: "raised", mouth: "smile" }) + IA.blister(480, 600, .55, { gone: Math.min(4, Math.floor(u * 1.5)) }); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u) { return pp() + IA.blister(230, 420, .95, { gone: 4 }) + chip("يوقفوا الحباية؟", 470, 300, DARK, at(u, .1, .3)); }, { tr: "fade" });
shot([19, 2], still(W[0], W[1], W[2]), function (u) { var k = pop(at(u, 0, .5)); return pp() + IA.blister(230, 420, .95, { gone: 4 }) + G('translate(480 300) rotate(-12) scale(' + f(k) + ')', '<rect x="-90" y="-80" width="180" height="150" rx="16" fill="none" stroke="' + RED + '" stroke-width="8"/>' + T("لأ", 0, 35, 110, RED, 900)); });
// 20 · the blood mends first, the store needs about three months
shot(20, still(W[0], W[1], W[2]), function (u) { return pp() + IA.vessel(0, 330, 640, 200, { o2: 1, n: 3 + Math.min(5, Math.floor(u * 2.5)) }) + chip("الدم اتصلّح", 320, 150, GREEN, at(u, .6, .3)); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u) { return pp() + IA.storeJar(320, 430, 1.4, { k: .08 }) + chip("مخزون الحديد", 320, 120, BROWN, at(u, .2, .3)) + label(390, 560, 520, 700, "لسه فاضي", RED, at(u, .5, .5), 24); }, { tr: "fade" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d) { return pp() + IA.storeJar(220, 450, 1, { k: .08 + .8 * at(u, .3, d - .6) }) + IA.calendar(470, 330, .85, { red: [], title: "٣ شهور" }) + chip("مخزون الحديد", 220, 160, BROWN, 1); });
// 21 · bottom line
function chain(n, u) { var items = [["حديد قليل", RED], ["دليفري أقل", BROWN], ["أكسجين مبيوصلش", BLUE], ["والجسم ينهج", ORANGE]], s = "";
  for (var i = 0; i < n; i++) s += chip(items[i][0], 320, 200 + i * 130, items[i][1], i === n - 1 ? at(u, .05, .3) : 1, 26) + (i ? draw("M320 " + (200 + i * 130 - 100) + " L320 " + (200 + i * 130 - 40), i === n - 1 ? at(u, 0, .3) : 1, INK, 3) : ""); return s; }
shot(21, still(W[0], W[1], W[2]), function (u) { return pp() + IA.scooter(330, 420, .6, { rider: 1, speed: .3, lines: false }); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u) { return pp() + chain(1, u); }, { tr: "fade" });
shot([21, 2], still(W[0], W[1], W[2]), function (u) { return pp() + chain(2, u); });
shot([21, 3], still(W[0], W[1], W[2]), function (u) { return pp() + chain(3, u); });
shot([21, 4], still(W[0], W[1], W[2]), function (u) { return pp() + chain(4, u) + G('translate(520 690)', IA.breath(0, 0, .8, { dir: 1 })); });
// 22 · the odd fact: the oximeter reads 98
shot(22, still(W[0], W[1], W[2]), function (u) { return pp() + IA.oximeter(380, 380, 1.25, { val: Math.round(60 + 38 * at(u, .3, 1.6)) }); }, { tr: "fade" });
shot([22, 1], fly(W, [300, 320, 1.6], 1.8), function (u) { return pp() + IA.oximeter(380, 380, 1.25, {}) + chip("طبيعي؟!", 320, 560, RED, at(u, .8, .3)); });
shot([22, 2], fly([300, 320, 1.6], W, 1.8), function (u) { return pp() + IA.oximeter(380, 380, 1.25, {}) + chip("طبيعي؟!", 320, 620, RED, 1) + chip("وإنت عندك أنيميا", 320, 710, DARK, at(u, .4, .3)); });
// 23 · it measures how full the bikes are, not how many
shot(23, still(W[0], W[1], W[2]), function (u) { return pp() + IA.scooter(200, 320, .5, { rider: 1, order: 1 }) + IA.scooter(450, 320, .5, { rider: 1, order: 1 }) + chip("الاتنين شايلين = 98٪", 320, 480, GREEN, at(u, .4, .3)); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u) { return pp() + IA.scooter(200, 320, .5, { rider: 1, order: 1 }) + IA.scooter(450, 320, .5, { rider: 1, order: 1 }) + chip("الاتنين شايلين = 98٪", 320, 480, GREEN, 1) + chip("بس هما اتنين بس!", 320, 580, RED, at(u, .1, .3)); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  var zk = ease((t - 1.8) / 1.8), zs = 1 + .35 * zk;
  if (li === 0) s += G('translate(-16 -60) scale(.95) translate(' + f(300 * (1 - zs)) + ' ' + f(400 * (1 - zs)) + ') scale(' + f(zs) + ')', room() + '<path d="M250 64 A46 46 0 0 1 273 70" stroke="' + RED + '" stroke-width="8" fill="none" opacity=".75"/>' + chip("كل ٥ دقايق!", 250, 196, RED, 1));
  else if (li === 1) s += G('translate(-16 -40) scale(.95)', chestLungs() + label(320, 420, 520, 380, "الهوا داخل", GREEN, 1, 24));
  else s += G('translate(-16 -80) scale(.95)', face(320, 300, 5.2, { eyes: .55, brows: "worried", mouth: "open", look: [.2, -.2] }) + meter(210, 690, .22 + .04 * Math.sin(t * 2), "الأكسجين اللي واصل لجسمك") + chip("؟!", 500, 110, RED, 1));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + IA.lungs(70, 150, .16, { air: 1 }); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + IA.lungs(80, 140, .26, { air: 1 }) + IA.rbc(220, 150, 46, { tilt: .3, o2: 4, spin: t }) + IA.hemoglobin(340, 140, .5, {}) + IA.oximeter(500, 150, .42, {}) +
    callout("1", 80, 40, ease(u / .3)) + callout("2", 220, 70, ease(u / .3 - .5)) + callout("3", 340, 40, ease(u / .3 - 1)) + callout("4", 520, 60, ease(u / .3 - 1.5));
};
