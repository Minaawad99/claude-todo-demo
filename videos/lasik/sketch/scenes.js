window.CHUNKS = [[0.0, 0.3865], [0.0, 0.6507], [0.0], [0.0, 0.4568], [0.0], [0.0, 0.1722, 0.6479], [0.0, 0.2275, 0.7074], [0.0, 0.325], [0.0, 0.3556, 0.621], [0.0, 0.3069, 0.5799, 0.7182], [0.0, 0.2538, 0.6145, 0.8369], [0.0, 0.3867, 0.6917], [0.0], [0.0, 0.3048, 0.6524], [0.0, 0.1838, 0.503, 0.8404], [0.0, 0.3915, 0.5816], [0.0], [0.0, 0.2866, 0.7494], [0.0, 0.3818, 0.6114, 0.7173], [0.0], [0.0, 0.1526, 0.3258, 0.5336, 0.7758], [0.0, 0.2255, 0.4356, 0.494, 0.8114], [0.0, 0.5508], [0.0, 0.1358, 0.2377, 0.4, 0.5698, 0.6893, 0.8629], [0.0, 0.1015, 0.5162, 0.7236, 0.9111], [0.0], [0.0, 0.6304]];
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

// ── «الليزك» — shots. Drawings: draw.js, draw2.js, draw3.js (LZ.*, from real photos and films, ../refs/SOURCES.md), approved on ../review-drawings.jpg.
// Camera: dead still, then an eased fly onto the part being talked about. Life: the eye drifts, smoke curls, light runs, beams pulse.
// People: person kit + measured movements (rubEyes, glassesOn).
var Z = KH, W = [320, 393, 1], Q = { RED: "#c3203a", TEAL: "#4f8a7a", BLUE: "#4a6f8a", OR: "#bd552f", VIO: "#5a4be0", BR: "#7a5233", INK: "#2a2016", GRN: "#2f8a45" };
window.SMOKE = "../../cairo-smog/sketch/smoke/";
(function () {   // gradients once, first in the page (a url(#id) takes the first element with that id)
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS + SM.DEFS + LZ.DEFS; document.body.insertBefore(s, document.body.firstChild);
  var kinds = "NW", keep = window.__smoke = []; for (var i = 0; i < 2; i++) for (var v = 0; v < 8; v++) { var im = new Image(); im.src = window.SMOKE + kinds[i] + v + ".webp"; keep.push(im); }
  // the renderer waits until every smoke picture of the frame is decoded and painted
  window.addEventListener("load", function () { var r = window.renderAt; window.renderAt = function (t) { r(t); var im = document.querySelectorAll("image"); if (!im.length) return;
    return Promise.all([].map.call(im, function (e) { return e.decode ? e.decode().catch(function () { }) : 0; })).then(function () { return new Promise(function (ok) { requestAnimationFrame(function () { requestAnimationFrame(ok); }); }); }); }; });
})();
// the drawings carry their own shading (approved without the automatic edge filter): skip it
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK(line, chunk, delay, length) = 0→1 from there
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function LK(l, c, dl, len) { return clamp((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" text-anchor="middle" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", bx(0, 0, sz, txt, col, txt.length * sz * .6 + 32)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .6 + 28, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), ex = lerp(px, ax, a), ey = lerp(py, ly, a), d = "M" + f(px) + " " + f(py) + " L" + f(ex) + " " + f(ey);
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/>' + SM.E(px, py, 5, 5, "#2a2016", 0, ' stroke="#fff" stroke-width="1.6"') + op(b, bx(lx, ly, sz, txt, col, w)); }
function xmark(x, y, s, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G("translate(" + f(x) + " " + f(y) + ") scale(" + (s * k).toFixed(3) + ")", '<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#c3203a" stroke-width="10" stroke-linecap="round"/>'); }
function okmark(x, y, s, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G("translate(" + f(x) + " " + f(y) + ") scale(" + (s * k).toFixed(3) + ")", '<path d="M-22 2 L-6 20 L24 -18" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-22 2 L-6 20 L24 -18" stroke="#4b8a4f" stroke-width="10.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function warn(x, y, s) { return Z.G("translate(" + x + " " + y + ") scale(" + s.toFixed(3) + ")", '<path d="M0 -58 L62 46 Q64 54 54 54 H-54 Q-64 54 -62 46Z" fill="#f2c230" stroke="#2a2016" stroke-width="7" stroke-linejoin="round"/><path d="M0 -58 L62 46 Q64 54 54 54 H-54 Q-64 54 -62 46Z" fill="url(#khv)"/><path d="M-7 -26 H7 L4 18 H-4Z" fill="#2a2016"/><circle cx="0" cy="34" r="7.5" fill="#2a2016"/>'); }
function ask(x, y, sz, k) { return op(k, T("؟", x, y + 6 * Math.sin(window.__t * 3), sz, ORANGE, 800)); }
// «nothing burns»: a flame crossed out
function noFire(x, y, s, k) { k = pop(k); if (k <= 0) return ""; var t = window.__t; return G("translate(" + f(x) + " " + f(y) + ") scale(" + (s * k).toFixed(3) + ")", SM.E(0, 0, 66, 66, "#fbf8f1", 0, ' stroke="#2a2016" stroke-width="3"') + G("translate(0 42) scale(" + (1.5 + .05 * Math.sin(t * 17)).toFixed(3) + " " + (1.5 + .1 * Math.sin(t * 13)).toFixed(3) + ")", '<path d="M-10 0 C-19 -16 -8 -24 -10 -38 C-2 -32 0 -44 5 -52 C5 -38 17 -30 11 0Z" fill="#f39a35" stroke="#2a2016" stroke-width="1.8"/><path d="M-6 0 C-11 -12 -3 -18 -3 -28 C4 -22 9 -14 6 0Z" fill="#ffe79a"/><path d="M-3 0 C-5 -7 0 -10 1 -15 C4 -9 5 -5 3 0Z" fill="#fff"/>') + '<circle r="66" fill="none" stroke="#c3203a" stroke-width="10"/><path d="M-46 -46 L46 46" stroke="#fff" stroke-width="15"/><path d="M-46 -46 L46 46" stroke="#c3203a" stroke-width="10"/>'); }

// ── people: measured movements, the hands brought onto the face ──
function rub(x, y, s, t, o) { var p = MOCAP.pose("rubEyes", t, ["fist", "fist"]), k = sm(.5, 1.3, t), q = Object.assign({ x: x, y: y, s: s, outfit: "casual", face: { eyes: 1 - k, brows: "worried", mouth: "neutral" } }, o || {}, p); q.arms = MOCAP.onHead(q, p, k, [-2, -37 * k]); return PERSON.front(q); }
function specs(x, y, s, rot) { return Z.G("translate(" + f(x) + " " + f(y) + ") rotate(" + f(rot || 0) + ") scale(" + s.toFixed(3) + ")", '<path d="M-24 0 h18 q3 0 3 4 v6 q0 7 -8 7 h-7 q-8 0 -8 -8 v-5 q0 -4 2 -4 M24 0 h-18 q-3 0 -3 4 v6 q0 7 8 7 h7 q8 0 8 -8 v-5 q0 -4 -2 -4" fill="#dff0f6" fill-opacity=".6" stroke="#2a2016" stroke-width="3.4"/><path d="M-4 4 q4 -3 8 0" stroke="#2a2016" stroke-width="3" fill="none"/>'); }
var OLD = { base: "home", colors: { hair: "#c9c5be" } };
function wearer(x, y, s, t, o) { o = o || {}; var old = !o.young, p = MOCAP.pose("glassesOn", t, ["pinch", "relaxed"]), on = t > 2, k = sm(.5, 1.5, t), q = Object.assign({ x: x, y: y, s: s, outfit: old ? OLD : "casual", face: { eyes: on || !old ? 1 : .6, brows: on || !old ? "neutral" : "worried", mouth: old ? "neutral" : "smile", glasses: on, look: old ? [.3, .5] : [0, .1] } }, old ? { age: "old" } : {}, p); if (!old) q.arms[1] = { rel: [10, 128], hand: "relaxed" };
  q.arms = MOCAP.onHead(q, p, [k * .95, 0], [-4, 2]); if (!old) q.arms[1] = { rel: [10, 128], hand: "relaxed" }; var r = PERSON.front(q), w = r.joints.wr, a = (q.arms[1].rot || 0) * Math.PI / 180, hx = w[1][0] + Math.cos(a) * 22 * s, hy = w[1][1] + Math.sin(a) * 22 * s, R_ = LZ.R, E_ = LZ.E;
  return { svg: r.svg + (old ? Z.G("translate(" + f(hx) + " " + f(hy) + ") rotate(-14) scale(" + s + ")", R_(-15, -30, 30, 58, "#23282c", 1.6, 5) + R_(-12.4, -26, 25, 49, "#cfe6f2", .8, 2) + [0, 1, 2, 3, 4].map(function (i) { return R_(-9, -20 + i * 8, i % 2 ? 12 : 18, 2.6, "#4a6f8a", 0, 1); }).join("") + E_(-14, 4, 4.4, 5, "#e0a581", 1) + E_(-14, 12, 4.2, 4.6, "#e0a581", 1)) : "") + (on ? "" : (function () { var g = sm(1.35, 2, t), h = r.joints.head; return specs(lerp(w[0][0] + 6 * s, h[0], g), lerp(w[0][1] - 32 * s, h[1] - 5.5 * s, g), s * lerp(.68, .585, g), lerp(-20, p.head.tilt || 0, g)); })()), joints: r.joints }; }
function room(o) { o = o || {}; var t = window.__t, S = 1.2, hx = 180, hy = 600, ex = hx + 193, b = Math.sin(t * 1.6), pt = PERSON.side({ x: hx, y: hy, s: S, dir: -1, rot: 90, outfit: "patient", face: { eyes: 1.15 }, breath: .5 + .5 * b }), sg = PERSON.side({ x: 596, y: 478, s: S, dir: -1, lean: 6, breath: .5 - .4 * b, outfit: "surgeon", face: { mask: "surgical", eyes: 1 }, legs: [{ hip: 78, knee: 100, ankle: -6 }, { hip: 66, knee: 92, ankle: -6 }], arms: [{ sh: 24 + b, el: 36, hand: "relaxed" }, { sh: 40 - b, el: 26, hand: "relaxed" }] });
  return LZ.room() + LZ.machine(ex, hy - 100, .9, { on: o.on }) + LZ.stool(608, 506) + (o.on ? LZ.P("M" + (ex - 12) + " " + (hy - 104) + " H" + (ex + 12) + " L" + (ex + 9) + " " + (hy - 18) + " H" + (ex - 9) + " Z", "url(#lzBeamV)", 0, ' opacity="' + f(.5 + .4 * Math.sin(t * 26)) + '"') : "") + LZ.bedSide(-20, hy + 32, 470) + pt.svg + sg.svg; }
// the far street, sharp or out of focus
function street(bl, id) { var s = SM.R(-60, -60, 760, 900, "#bfe0ee", 0) + SM.strip(-60, 420, 760, { s: .86, seed: 23 }) + SM.R(-60, 416, 760, 22, "#b9ab8c", 2.2) + SM.R(-60, 436, 760, 460, "#6a655d", 2.2) + [0, 1, 2, 3, 4, 5].map(function (i) { return SM.P([[-60 + i * 150, 640], [30 + i * 150, 640], [22 + i * 150, 650], [-70 + i * 150, 650]], "#efe9da", 1.2); }).join("") + SM.microbus(130, 590 + .8 * Math.sin(window.__t * 27), 1.5, {});
  return bl < .3 ? s : '<filter id="' + id + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="' + f(bl) + '"/></filter><g filter="url(#' + id + ')">' + s + "</g>"; }

// ── 4 · why does sight blur at all? the street in front of you goes soft ──
sc(4, flies([320, 430, 1], [[4, 0, .1, 1.3, [320, 420, 1.12]]]), function (u, t) { return street(9 * sm(.15, 1.1, u), "lzStB") + ask(320, 232, 180, KK(4, 0, .35)); });
// ── 5 · the cornea gathers the light onto the retina ──
sc(5, flies(W, [[5, 1, -.15, .95, [126, 360, 1.8]], [5, 2, -.1, 1.1, W]]), function (u, t) { var k = KK(5, 2, .1, .7), a = LZ.eyeCut(300, 390, 1.12, { focus: 1, rays: false });
  return (k < 1 ? a : "") + op(k, LZ.eyeCut(300, 390, 1.12, { focus: 1 })) + lab(92, 345, 170, 218, "القرنية", Q.BLUE, KK(5, 1, .5, .5)) + lab(474, 360, 520, 130, "الشبكية", Q.OR, KK(5, 2, .7, .5)); });
// ── 6 · short sight: the light meets too early ──
sc(6, flies(W, [[6, 1, -.1, 1, [418, 380, 1.5]], [6, 2, -.1, .9, W]]), function (u, t) { var k = KK(6, 0, .05, .75), b = KK(6, 2, .05, .4);
  return LZ.eyeCut(lerp(300, 284, k), 390, 1.12, { focus: lerp(1, .76, k), long: lerp(1, 1.13, k) }) + lab(433, 384, 340, 222, "اتجمّع هنا", Q.RED, KK(6, 1, .3, .5)) + lab(482, 372, 520, 560, "الشبكية ورا", Q.OR, KK(6, 1, .75, .5)) +
    (b > 0 ? G("translate(" + f(lerp(-90, 0, b)) + " " + f(lerp(90, 0, b)) + ")", SM.lens(150, 640, 128, G("translate(20 440) scale(.42)", street(9, "lzStC")))) : "") + chip(440, 742, "البعيد مزغلل", Q.RED, KK(6, 2, .2)); });
// ── 7 · like a projector out of focus ──
sc(7, flies(W, [[7, 1, -.1, 1.2, [320, 238, 1.14]]]), function (u, t) { var R_ = LZ.R; return R_(-60, -60, 760, 650, "#d9cdb2", 0) + R_(-60, 590, 760, 300, "#8a6a4a", 0) + LZ.L("M-60 590 H700", Q.INK, 2.4) + LZ.P("M296 600 L60 60 H580 L312 600 Z", "url(#lzThrow)", 0, ' opacity="' + f(.5 + .06 * Math.sin(t * 19)) + '"') + LZ.wallPic(60, 60, 520, 330, R_(0, 0, 520, 330, "#bfe0ee", 0) + SM.strip(0, 210, 520, { s: .4, seed: 23 }) + R_(0, 210, 520, 120, "#6a655d", 1.6) + SM.microbus(36 + 10 * Math.sin(t * .9), 300, .92, {}), true) + LZ.projector(250, 640, .92) + chip(320, 470, "الفوكس مش مظبوط", Q.RED, KK(7, 1, .4), 23); });
// ── 8 · the laser reshapes the cornea until the picture is right ──
sc(8, flies(W, [[8, 1, -.15, .85, [118, 382, 1.85]], [8, 2, 0, 1.1, W]]), function (u, t) { var c = LK(8, 1, .1, 1.1), g = KK(8, 2, .15, .9), beam = c > 0 && g < .2, fc = lerp(.76, 1, g), ln = 1.13, pu = .55 + .4 * Math.sin(t * 26);
  return LZ.eyeCut(284, 390, 1.12, { focus: fc, long: ln, flat: ease(c), old: c > .02 }) + (beam ? [-52, 0, 48].map(function (dy, i) { var q = ((t * 5 + i * .33) % 1); return LZ.P("M-300 " + f(382 + dy) + " H" + (56 + Math.abs(dy) * .3) + " V" + f(398 + dy) + " H-300 Z", "#7a6cff", 0, ' opacity="' + f(q < .5 ? pu : .3) + '"') + LZ.E(56 + Math.abs(dy) * .3, 390 + dy, 14, 18, "url(#lzUV)", 0, ' opacity="' + f(q < .5 ? 1 : .2) + '"'); }).join("") : "") +
    ask(560, 180, 150, KK(8, 0, .1) * (1 - KK(8, 1, -.2, .3))) + lab(60, 330, 150, 222, "بتتنحت سنة", Q.VIO, KK(8, 1, .3, .5)) + lab(484, 380, 470, 80, "اتظبطت على الشبكية", Q.TEAL, KK(8, 2, .6, .5)); });

// ── 9 · the drop, the suction ring, the lights go dim ──
sc(9, flies([320, 393, 1], [[9, 0, .15, 1.2, [325, 400, 1.22]]]), function (u, t) { var v = clamp((u - .3) / .55), y = 292 + 150 * v * v, w = clamp((u - .85) / .5); return LZ.eye(320, 450, 1.02, { spec: false }) + LZ.bottle(330, 262, .84, 8) + (v < 1 ? LZ.drop(332, y, .9, 1.05) : w < 1 ? [0, 1, 2].map(function (i) { return LZ.E(326, 446, (18 + 90 * w) * (1 - i * .25), (12 + 66 * w) * (1 - i * .25), "none", 0, ' stroke="#dff3fb" stroke-width="' + f(5 * (1 - w)) + '" opacity="' + f(.9 * (1 - w)) + '"'); }).join("") : "") + lab(366, 180, 510, 230, "بنج موضعي", Q.BLUE, KK(9, 0, .35, .5)); });
sc([9, 1], flies([320, 393, 1], [[9, 2, -.35, 1.1, [320, 420, 1.3]]]), function (u, t) { var k = ease(u / .8), pr = sm(.75, 1.15, u), j = u > .8 && u < 1.1 ? 2.4 * Math.sin(u * 60) * (1.1 - u) * 3 : 0; return LZ.eye(320, 420 + j, 1, { ring: { press: pr, tube: true, k: k, y: lerp(-620, 0, k), x: lerp(-40, 0, k) }, light: "ring" }) + lab(190, 520, 150, 700, "حلقة معدن", Q.INK, KK(9, 1, .95, .4) * (1 - KK(9, 2, -.3, .3))) + chip(320, 640, "العين ثابتة", Q.TEAL, KK(9, 2, .15), 22); });
// what the patient sees: the ring of lights blurs and fades
sc([9, 3], still(320, 393, 1), function (u, t) { var d = sm(.1, 1.5, u), bl = lerp(1, 16, d), g = '<filter id="lzPv" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="' + f(bl) + '"/></filter>' + LZ.R(-20, -20, 700, 840, "#1c2430", 0) + '<g filter="url(#lzPv)" opacity="' + f(1 - .62 * d) + '">' + LZ.E(320, 380, 236, 236, "#39424e", 3) + LZ.E(320, 380, 206, 206, "#59646f", 3) + LZ.E(320, 380, 128, 128, "#141a22", 3);
  for (var i = 0; i < 8; i++) { var a = i / 8 * 6.283 + .39; g += LZ.E(320 + 167 * Math.cos(a), 380 + 167 * Math.sin(a), 30, 30, "#fff8dc", 2) + LZ.E(320 + 167 * Math.cos(a), 380 + 167 * Math.sin(a), 46, 46, "#fff2bd", 0, ' opacity=".35"'); }
  return g + LZ.E(320, 380, 26 + 4 * Math.sin(t * 9), 26 + 4 * Math.sin(t * 9), "#39e07a", 0) + LZ.E(320, 380, 60, 60, "#39e07a", 0, ' opacity=".3"') + "</g>" + chip(320, 706, "ده اللي إنت شايفه", Q.BLUE, KK(9, 3, .15)); });

// ── 10 · the first laser: bubbles inside the cornea, a flap as thin as paper ──
sc(10, flies(W, [[10, 1, .5, 1.3, [300, 410, 1.1]], [10, 2, -.05, 1, [300, 360, 1.2]]]), function (u, t) { var b = lerp(.03, 1, sm(CS(10, 1) - CS(10) - .5, CS(10, 2) - CS(10) - .1, u)), l = .34 * KK(10, 2, .05, 1.1), pk = KK(10, 3, -.35, .5);
  return LZ.corneaCut(320, 440, 1, l > .016 ? { lift: l } : { bub: b }) + op(1 - KK(10, 2, -.2, .3), SM.lens(150, 172, 118, Z.G("translate(150 168) scale(.9)", LZ.eye(0, 0, 1, { bubbles: b, light: "ring" }))) + chip(150, 312, "من فوق", Q.INK, KK(10, 0, .3), 21)) + lab(420, 520, 510, 640, "فقاقيع", Q.BLUE, KK(10, 1, .7, .5) * (1 - KK(10, 2, -.2, .3))) +
    (pk > 0 ? op(pk, G("translate(" + f(lerp(200, 0, pk)) + " 0)", sheet(446, 196))) + lab(456, 226, 456, 316, "ورقة", Q.BR, KK(10, 3, .05, .4), 21) : "") + lab(...flapTip(l), 138, 146, "القشرة", Q.OR, KK(10, 2, .5, .5)); });
function flapTip(l) { var p = LZ.flapM(l)(-150, 30); return [320 + p[0], 440 + p[1]]; }
// a sheet of paper cut across, at the same scale as the flap (about 0.1 mm)
function sheet(x, y) { var o = LZ.R(x - 90, y, 196, 62, "#fbf7ea", 2.4), i; for (i = 0; i < 34; i++) { var a = x - 84 + LZ.rnd(i * 3) * 156, b = y + 6 + LZ.rnd(i * 7) * 50; o += '<path d="M' + f(a) + " " + f(b) + " q" + f(9 + LZ.rnd(i) * 10) + " " + f(-6 + LZ.rnd(i * 5) * 12) + " " + f(24 + LZ.rnd(i) * 14) + " " + f(-3 + LZ.rnd(i * 2) * 6) + '" stroke="' + (i % 3 ? "#cdbf9d" : "#a8987a") + '" stroke-width="' + (i % 3 ? 2.6 : 1.6) + '" fill="none" stroke-linecap="round"/>'; } return o + LZ.R(x - 90, y, 196, 62, "none", 2.4) + LZ.L("M" + (x - 88) + " " + (y + 3) + " H" + (x + 104), "#fff", 3); }
// ── 11 · the surgeon lifts it, like a book cover, one edge still holding ──
sc(11, flies([320, 410, 1.06], [[11, 0, .1, 1.2, [326, 410, 1.24]]]), function (u, t) { var q = sm(.1, 1.35, u); return LZ.eye(320, 440, 1.02, { flap: .14 + .56 * q, light: "ring", pupil: 40 }) + LZ.spatula(396 - 30 * q, 484 - 126 * q, 1.02, 150); });
sc([11, 1], flies([320, 420, 1], [[11, 1, .1, .9, [330, 405, 1.05]]]), function (u, t) { return LZ.book(470, 640, 1.18, .02 + .52 * sm(.05, .95, u)); });
sc([11, 2], flies([380, 420, 1.05], [[11, 2, .15, 1.1, [440, 440, 1.5]]]), function (u, t) { return LZ.corneaCut(320, 440, 1, { lift: .52 + .22 * sm(0, 1.2, u) + .012 * Math.sin(t * 2.4) }) + lab(495, 462, 470, 610, "الطرف الماسك", Q.RED, KK(11, 2, .3, .5), 21); });

// ── 12 · where does the smell come from? the patient catches a whiff ──
sc(12, flies([320, 393, 1], [[12, 0, .1, 1.2, [330, 330, 1.14]]]), function (u, t) { var p = PERSON.front({ x: 320, y: 1010, s: 3.7, outfit: "patient", breath: .5 + .5 * Math.sin(t * 5), face: { eyes: 1.1, brows: "raised", mouth: "neutral", look: [.25, .35] }, head: { tilt: 3 * Math.sin(t * 1.7) }, arms: [{ rel: [-10, 128], hand: "relaxed" }, { rel: [10, 128], hand: "relaxed" }] }), h = p.joints.head;
  return '<g filter="url(#khSm2)">' + LZ.room() + "</g>" + p.svg + SM.billow(7, [[70, 850], [150, 740], [96, 630], [150, 530], [h[0] - 56, h[1] + 62], [h[0] + 6, h[1] + 28]], 40, 9, 26, "W", { sp: .15, op: .8, fade: 7, spread: .45 }) + ask(548, 230, 190, KK(12, 0, .25)); });
// ── 13 · from the second laser: ultraviolet, carving under the flap ──
sc(13, flies(W, [[13, 0, .05, 1.1, [372, 520, 1.75]]]), function (u, t) { return room({ on: 1 }) + lab(373, 520, 250, 440, "الليزر التاني", Q.VIO, KK(13, 0, .45, .45), 15); });
sc([13, 1], flies(W, [[13, 2, -.3, 1.2, [292, 420, 1.42]]]), function (u, t) { return LZ.corneaCut(320, 440, 1, { lift: 1, abl: sm(.1, 2.7, u), uv: true }) + lab(330, 160, 150, 90, "أشعة فوق بنفسجية", Q.VIO, KK(13, 1, .15, .5) * (1 - KK(13, 2, -.3, .4)), 21) + lab(236, 462, 200, 610, "تحت القشرة", Q.OR, KK(13, 2, .3, .5), 20); });
// ── 14 · it does not burn: the bonds let go, tiny pieces fly off ──
sc(14, flies(W, [[14, 1, 0, 1, [320, 430, 1.18]], [14, 2, .1, 1, [325, 330, 1.28]], [14, 3, -.1, 1, [352, 290, 1.62]]]), function (u, t) { var v = T_(14, 1), v2 = v - 1.6, q = v2 < 0 ? v / 1.6 : v2 < .45 ? v2 / .45 * .3 : .3 + .52 * (v2 - .45) / 2.1, r = v2 < 0 ? sm(.88, 1, q) : 0, pc = piece(1, 2, q), B = v > 0 ? LZ.bonds(320, 400, 1, { k: q }) : LZ.bonds(320, 400, 1, { k: 0 });
  return op(1 - r, B) + (r > 0 ? op(r, LZ.bonds(320, 400, 1, { k: 0 })) : "") + noFire(320, 180, 1.15, KK(14, 0, .1) * (1 - KK(14, 1, -.15, .3))) + lab(200, 464, 210, 660, "روابط النسيج", Q.VIO, KK(14, 1, .35, .5) * (1 - KK(14, 2, .1, .4))) + lab(pc[0], pc[1], 440, 150, "ده اللي بتشمه", Q.OR, KK(14, 3, .1, .45), 20); });
// where a flying piece of LZ.bonds(320, 400, 1) is now
function piece(k, j, q) { var h = [[-120, 0], [60, 0], [-10, 62], [170, 62]][k], z = sm(.3, 1, q), a = -1.57 + (LZ.rnd(k * 9 + j) - .5) * 1.5, d = z * (190 + LZ.rnd(k * 5 + j * 3) * 190); return [320 + h[0] + Math.cos(a) * d * .7, 400 + h[1] + Math.sin(a) * d]; }
// ── 15 · one dioptre: a layer five times thinner than a hair ──
sc(15, flies([320, 505, 1.24], [[15, 1, -.1, 1.2, [320, 410, 1]]]), function (u, t) { var n = 4 * sm(.1, 1.3, T_(15, 2)); return LZ.hairScale(320, 390, 1, { n: n }) + lab(140, 506, 210, 420, "لدرجة واحدة", Q.RED, KK(15, 0, .4, .5)) + chip(320, 92, "شعرة", Q.BR, KK(15, 2, 0)) + chip(320, 720, "5 طبقات زيها = شعرة واحدة", Q.INK, KK(15, 2, .9), 22) + LZ.L("M594 486 V676 M582 486 H606 M582 676 H606", Q.RED, 3, ' opacity="' + f(KK(15, 2, .7)) + '"'); });

// ── 16–17 · what if the eye moves? a camera follows it, and the laser follows the camera ──
var HOPS = [[0, 0], [0, 0], [50, 6], [-42, 12], [34, -14], [-50, -4], [14, 14], [48, -6], [-30, 10], [40, 10], [-46, -8], [6, 2], [44, 8], [-20, -12]];
function gaze(v) { var a = v / .48, i = Math.floor(a), k = sm(0, .22, a - i), p = HOPS[Math.min(i, HOPS.length - 1)], q = HOPS[Math.min(i + 1, HOPS.length - 1)]; return [lerp(p[0], q[0], k) + 1.2 * Math.sin(v * 7), lerp(p[1], q[1], k) + Math.cos(v * 6)]; }
sc(16, flies([320, 420, 1.02], []), function (u, t) { return LZ.eye(320, 420, 1.02, { flap: 1, look: gaze(u + .2), light: "ring", ablate: .15 }) + ask(96, 742, 160, KK(16, 0, .1)); });
sc(17, flies([320, 420, 1.02], [[17, 1, -.1, 1, [320, 420, 1.34]], [17, 2, -.1, .9, W]]), function (u, t) { var lk = gaze(u + 1.6), on = KK(17, 2, -.1, .3); return LZ.eye(320, 420, 1.02, { flap: 1, ablate: .15 + .6 * on, spots: on ? on : null, tracker: true, look: lk, light: "ring" }) + op(on, LZ.P("M" + f(320 + lk[0] - 20) + " -40 H" + f(320 + lk[0] + 20) + " L" + f(320 + lk[0] * 1.02 + 34) + " " + f(424 + lk[1]) + " H" + f(320 + lk[0] * 1.02 - 34) + " Z", "url(#lzBeamV)", 0, ' opacity="' + f(.42 + .2 * Math.sin(t * 26)) + '"')) + chip(320, 742, "العين تتحرك… الليزر وراها", Q.VIO, KK(17, 2, .3), 23); });
hud([17, 1], [17, 2], function (u) { return '<g data-flat="1">' + chip(320, 720, "مئات المرات في الثانية", Q.RED, u / .35, 25) + "</g>"; });
// ── 18 · under a minute; the flap goes back and sticks, no stitches ──
function needle(x, y, s) { var d = "M-60 20 A62 62 0 1 1 40 46"; return Z.G("translate(" + f(x) + " " + f(y) + ") scale(" + s + ")", '<path d="M40 46 C70 74 104 40 132 66 S170 96 190 70" stroke="#2a2016" stroke-width="5.4" fill="none" stroke-linecap="round"/><path d="M40 46 C70 74 104 40 132 66 S170 96 190 70" stroke="#5f7fb0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#2a2016" stroke-width="13" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#b9c3c9" stroke-width="8.6" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#fff" stroke-width="2.6" fill="none" transform="translate(-1.6 -1.6)" stroke-linecap="round"/><path d="M-66 14 L-52 46 L-50 14 Z" fill="#b9c3c9" stroke="#2a2016" stroke-width="2"/>'); }
sc(18, flies([320, 420, 1.02], [[18, 1, 0, 1, [330, 410, 1.22]], [18, 3, -.1, .9, [320, 410, 1]]]), function (u, t) { var fl = 1 - KK(18, 1, .05, .85), lz = u < CS(18, 1) - CS(18) - .2, q = clamp(T_(18, 2) / 1.2), sp = KK(18, 1, .75, .4), a = Math.sin((t - CS(18, 2)) * 5.2) * .55, ex = KK(18, 3, .5, .5);
  return LZ.eye(320, 420, 1.02, { flap: fl, ablate: lerp(.5, 1, clamp(u / 1.3)), spots: lz ? 1 : null, light: "ring" }) + (lz ? LZ.P("M300 -40 H340 L354 424 H286 Z", "url(#lzBeamV)", 0, ' opacity="' + f(.42 + .2 * Math.sin(t * 26)) + '"') : "") + op(1 - ex, sp > 0 ? LZ.sponge(330 + 72 * Math.cos(a) + 260 * (1 - sp), 444 + 70 * Math.sin(a) - 260 * (1 - sp), .95, 38, true) : "") + (function () { var k = KK(18, 3, .1, .35); return k > 0 ? op(k, needle(420, 704, .95)) + xmark(584, 652, 1.5, KK(18, 3, .4, .3)) + chip(190, 716, "ولا غرزة", Q.TEAL, KK(18, 3, .55), 24) : ""; })(); });
hud(18, [18, 1], function (u) { var k = clamp(u / 1.5); return '<g data-flat="1">' + SM.clock(110, 676, 74, 12, 50 * ease(k), { bells: false }) + chip(330, 706, "أقل من دقيقة", Q.OR, KK(18, 0, .3), 24) + "</g>"; });

// ── 19–20 · not every eye: in the Sohag study one in six had a cone-shaped cornea ──
var SIX = [["casual", {}], ["woman", { hair: "long", fem: true }], ["office", {}], [{ base: "casual", colors: { shirt: "#c98a3a", shirtD: "#9a6522" } }, {}], ["womanHijab", {}], ["home", {}]];
sc(19, flies([320, 176, 1.72], [[19, 0, .35, 1.3, W], [20, 2, .1, 1.2, [250, 480, 1.3]]]), function (u, t) { var h = KK(20, 1, .05, .5), dimk = 1 - .62 * h;
  return SIX.map(function (q, i) { var hot = i === 3, x = 118 + (i % 3) * 202, y = 222 + Math.floor(i / 3) * 366, b = PERSON.front(Object.assign({ x: x, y: y, s: .77, outfit: q[0], breath: .5 + .5 * Math.sin(t * 1.6 + i), face: { eyes: (t * .37 + i * .31) % 1 < .05 ? .1 : 1, brows: hot && h > .5 ? "worried" : "neutral", mouth: hot && h > .5 ? "neutral" : "smile", look: [.3 * Math.sin(t * .8 + i), 0] }, head: { turn: .12 * Math.sin(t * .7 + i * 2) } }, q[1])).svg; return hot ? op(h, LZ.E(x, y + 4, 98, 184, "#c3203a", 0, ' opacity=".2"') + LZ.E(x, y + 4, 98, 184, "none", 0, ' stroke="#c3203a" stroke-width="5" stroke-dasharray="14 9" stroke-dashoffset="' + f(-t * 24) + '"')) + b : op(dimk, b); }).join(""); });
hud(20, [20, 3], function (u) { return '<g data-flat="1">' + chip(320, 30, "دراسة في سوهاج", Q.BLUE, u / .35, 22) + "</g>"; });
sc([20, 3], flies(W, [[20, 4, -.1, 1.2, [470, 580, 1.5]]]), function (u, t) { var c = sm(.15, 1.1, u), a = KK(20, 3, .5, .4) * (1 - KK(20, 4, -.1, .5)), b = KK(20, 3, .8, .4); return LZ.eyeCut(300, 220, .62, { cone: c }) + lab(162, 226, 120, 60, "بارزة ورفيّعة", Q.RED, KK(20, 3, .7, .5) * (1 - KK(20, 4, -.1, .4))) + (a > 0 ? op(a, LZ.topo(170, 570, 136)) + chip(170, 742, "سليمة", Q.TEAL, KK(20, 3, .6) * (1 - KK(20, 4, -.1, .4))) : "") + (b > 0 ? op(b, LZ.topo(470, 570, 136, true)) + chip(470, 742, "مخروطية", Q.RED, KK(20, 3, .9)) : "") + (function () { var k = pop(KK(20, 4, .25)); return k > 0 ? warn(576, 452, .8 * k * (1 + .04 * Math.sin(t * 7))) : ""; })(); });

// ── 21 · the myth: no glasses for life? after forty the lens stiffens ──
sc(21, flies([320, 420, 1], [[21, 1, -.3, 1.4, [320, 380, 1.22]]]), function (u, t) { var v = lerp(3.4, .75, sm(.35, 2.9, u)); return wearer(320, 800, 2.75, v, { young: true }).svg + xmark(500, 180, 2.3, KK(21, 2, -.02, .3)); });
sc([21, 3], flies(W, [[21, 3, .45, 1.2, [448, 425, 1.22]]]), function (u, t) { return LZ.lens(170, 390, 1.12, false, .5 + .5 * Math.sin(t * 2.6)) + LZ.lens(470, 390, 1.12, true) + chip(170, 742, "طرية", Q.TEAL, KK(21, 3, .05)) + chip(470, 712, "ناشفة", Q.RED, KK(21, 3, .5)); });
sc([21, 4], flies([320, 430, 1], [[21, 4, .3, 1.2, [330, 420, 1.16]]]), function (u, t) { return wearer(330, 800, 2.75, Math.min(4.7, .85 + u * 1.15)).svg + chip(176, 156, "بعد الـ40", Q.OR, KK(21, 4, .2)); });

// ── 22 · the link in the bio, over the eye; 23 · back to your eye: the recap ──
// both shots draw the same phone at the same moment, so it never shows twice while one fades into the other
function linkShot() { var v = window.__t - CS(23, 0); return LINKHOOK.frame(paper() + LZ.eye(320, 420, 1.02, { light: "ring" }), v < 0 ? T_(22, 0) : v, { phase: v < 0 ? "in" : "out" }); }
sc(22, still(320, 393, 1), linkShot);
sc(23, flies(W, [[23, 1, -.2, .9, [320, 420, 1.2]]]), linkShot);
sc([23, 2], flies(W, [[23, 3, -.1, 1, [300, 420, 1.2]], [23, 4, -.1, .9, W]]), function (u, t) { var b = clamp(u / .5), l = sm(.5, 1.25, u) * (1 - KK(23, 4, .05, .75)), ab = LK(23, 3, .05, 1.2), uv = T_(23, 3) > .05 && T_(23, 4) < .02;
  return LZ.corneaCut(320, 440, 1, l > .016 ? { lift: l, abl: ab, uv: uv } : { bub: u < 1 ? lerp(.03, .999, b) : 0, cut: u < 1 && b >= 1 }) + okmark(320, 250, 2, KK(23, 4, .55, .3)); });
hud([23, 2], [23, 5], function (u) { return '<g data-flat="1">' + chip(320, 60, "1 يفتح القشرة", Q.OR, (u / .3) * (T_(23, 3) > 0 ? 0 : 1), 24) + chip(320, 60, "2 ينحت تحتها", Q.VIO, T_(23, 4) > 0 ? 0 : KK(23, 3, 0, .3), 24) + chip(320, 60, "3 ترجع مكانها", Q.TEAL, KK(23, 4, 0, .3), 24) + "</g>"; });
// scan the cornea first: rings of light on the eye, then its map
sc([23, 5], flies([320, 420, 1.1], [[23, 5, .1, 1.1, [320, 420, 1.42]]]), function (u, t) { var m = sm(.35, .85, u), s = "", i; for (i = 1; i < 11; i++) s += LZ.E(320, 420, i * 11.6, i * 11.6, "none", 0, ' stroke="#fff" stroke-width="5" opacity="' + f(.85 * clamp(u * 12 - i * .5)) + '"'); return LZ.eye(320, 420, 1.02, { spec: false, look: [0, 0] }) + s + op(m, LZ.topo(320, 420, 122)) + chip(320, 600, "خريطة القرنية", Q.TEAL, KK(23, 5, .4), 21); });
sc([23, 6], flies([320, 420, 1], [[23, 6, .1, 1.1, [320, 400, 1.12]]]), function (u, t) { return rub(320, 800, 2.75, 1.05 + u * 1.25).svg + xmark(530, 150, 2.1, KK(23, 6, .35, .3)); });

// ── 24 · the odd fact: 1981, a scientist, a laser and the leftover turkey ──
sc(24, flies(W, []), function (u, t) { var e = CS(24, 2) - CS(24), k = sm(.15, 1.5, u), y = Math.round(lerp(2026, 1981, k)), a = 1 - sm(1.0, 1.7, u); return op(a, '<g style="filter:sepia(' + f(.9 * k) + ')">' + room({ on: 0 }) + "</g>" + LZ.R(-20, -20, 700, 840, "#eee5d0", 0, 0, ' opacity="' + f(.45 * k) + '"')) + SM.clock(320, 236, 104, 12, (60 - 300 * k) % 60, { bells: false }) + '<text x="320" y="520" text-anchor="middle" style="font:800 ' + f(lerp(130, 168, KK(24, 1, 1.1, .5))) + 'px Noto Serif;fill:' + (k >= 1 ? ORANGE : INK) + ';direction:ltr;paint-order:stroke;stroke:#eee5d0;stroke-width:22px;stroke-linejoin:round">' + y + "</text>" + (k >= 1 ? LZ.L("M" + f(320 - 190 * sm(1.6, 2, u)) + " 552 H" + f(320 + 190 * sm(1.6, 2, u)), ORANGE, 6) : ""); });
sc([24, 2], flies([320, 460, 1.06], []), function (u, t) { return LZ.slice(320, 500, 1.02, { uv: clamp((u - .05) / .7), gr: clamp((u - .05) / .7) }) + chip(200, 160, "فوق بنفسجي", Q.VIO, KK(24, 2, 0, .3), 22) + chip(436, 160, "ليزر أخضر", Q.GRN, KK(24, 2, .1, .3), 22) + chip(200, 676, "قطع نضيف", Q.TEAL, KK(24, 2, .5, .3), 22) + chip(436, 676, "حرق", Q.RED, KK(24, 2, .6, .3), 22); });
sc([24, 3], flies([250, 460, 1.5], [[24, 3, .15, 1.2, [320, 390, 1.04]]]), function (u, t) { return LZ.turkey(320, 380, .52) + chip(320, 716, "بواقي عزومة، 1981", Q.BR, KK(24, 3, .7), 23); });

// ── the hook card, the bumper, the summary picture ──
SCENE.intro = function (svg, t, li) { window.__t = t; var c1 = CS(1), cE = CS(1, 1), c2 = CS(2), n = ease((t - c1 + .1) / .4), m = ease((t - cE + .1) / .4), r = ease((t - c2 + .12) / .35), s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  function cam(x, y, z, inner) { return G("translate(304 330) scale(" + (.95 * z).toFixed(4) + ") translate(" + f(-x) + " " + f(-y) + ")", inner); }
  if (n < 1) { var q = sm(.15, 2.5, t), z = ease((t - .7) / 1.8); s += cam(lerp(320, 330, z), lerp(430, 410, z), lerp(1, 1.42, z), LZ.eye(320, 440, 1.02, { flap: .18 + .5 * q, light: "ring", pupil: 40 }) + LZ.spatula(392 - 26 * q, 474 - 116 * q, 1.02, 150)); }
  if (n > 0 && m < 1) { var z1 = ease((t - c1 - .3) / 1.8); s += op(n, cam(lerp(320, 330, z1), lerp(360, 540, z1), lerp(1, 1.5, z1), LZ.R(-200, -200, 1040, 1200, "#eee5d0", 0) + SM.billow(5, [[330, 660], [240, 560], [180, 400], [230, 220], [150, 20]], 20, 80, 14, "N", { sp: .08, op: .6, spread: .5 }) + SM.billow(6, [[400, 660], [480, 540], [470, 400], [540, 220], [500, 20]], 18, 76, 13, "N", { sp: .08, op: .55, spread: .5 }) + LZ.burntHair(330, 420, 1))); }
  if (m > 0 && r < 1) { var z2 = ease((t - cE - .05) / 1.2); s += op(m, cam(lerp(325, 330, z2), lerp(420, 370, z2), lerp(1.05, 1.3, z2), LZ.eye(320, 440, 1.02, { flap: 1, ablate: .6, spots: 1, light: "ring", pupil: 40 }) + SM.billow(3, [[326, 440], [352, 340], [322, 230], [380, 120], [350, -40]], 12, 76, 15, "W", { sp: .12, op: .8, spread: .4 }))); }
  if (r > 0) { var z3 = ease((t - c2 - .1) / 1.4); s += op(r, cam(lerp(320, 360, z3), lerp(393, 500, z3), lerp(1, 1.5, z3), room({ on: 1 }))) + noFire(112, 112, 1.2, (t - c2 - .55) / .4); }
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return G("translate(90 113) scale(.4) translate(-320 -420)", LZ.eye(320, 420, 1.02, { light: "ring", spec: false })); };
SCENE.outro = function (svg, u, t) { window.__t = t; return SM.R(-20, -10, 640, 300, "#efe4cb", 0) + Z.G("translate(290 186) scale(.56)", LZ.corneaCut(0, 0, 1, { lift: 1, abl: .85, uv: true })) + callout("1", 470, 60, ease(u / .3)) + callout("2", 404, 214, ease(u / .3 - .5)) + callout("3", 236, 50, ease(u / .3 - 1)) + callout("4", 250, 226, ease(u / .3 - 1.5)); };
