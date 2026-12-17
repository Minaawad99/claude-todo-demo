window.CHUNKS = [[0.0], [0.0], [0.0, 0.5897], [0.0, 0.4194], [0.0, 0.3861, 0.5149, 0.802], [0.0], [0.0, 0.2857, 0.5714], [0.0, 0.4853, 0.7794], [0.0, 0.4643, 0.7321], [0.0], [0.0, 0.3704, 0.7037], [0.0, 0.6383], [0.0, 0.5667], [0.0, 0.5079], [0.0, 0.1786, 0.4643, 0.7024], [0.0, 0.2716, 0.4321, 0.8642], [0.0, 0.35], [0.0, 0.4219, 0.8125], [0.0], [0.0, 0.4578, 0.7831], [0.0, 0.5862], [0.0, 0.1649, 0.5361, 0.5773, 0.7835], [0.0, 0.197, 0.5455], [0.0, 0.4643, 0.6786], [0.0, 0.1705, 0.4205, 0.6364], [0.0, 0.3415, 0.5488, 0.8659], [0.0], [0.0, 0.6304]];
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

// ── «البروتين بيعمل إيه في شعرك؟» — shots. Drawings in draw.js + draw2.js (KH.*, traced from real photos, ../refs/SOURCES.md).
// The locked «البروتين» look (videos/_templates/DRAWING.md). Camera: dead still on a drawing, then an eased ~1.8 s fly onto
// the part being talked about and back. Life: smoke curls, gas drifts, hair sways, drops fall, the iron shimmers.
var Z = KH, RED = "#c3203a", GREEN = "#4f8a3a", TEAL = "#4f8a7a", PINKL = "#b25a5f", BROWN = "#7a5233", GAS = "#6d6a64", GOLD = "#c9a24a", DARK = "#2a2016";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var W1 = { base: "woman", colors: { shirt: "#26262b", shirtD: "#141417", hair: "#3b2416", hairL: "#7a5238" } };
var W2 = { base: "womanCasual", colors: { shirt: "#2c2c31", shirtD: "#18181c", pants: "#2a2d36", pantsD: "#1c1e24", hair: "#5b3a24", hairL: "#9a6c48" } };
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 150, ORANGE, 800), clamp(k == null ? 1 : k)); }
function bang(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<circle r="34" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/>' + T("!", 0, 16, 46, "#fff", 900)); }
function ring(cx, cy, r, inner, k, id) { k = k == null ? 1 : k; if (k <= 0) return "";
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(pop(k)) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#000" opacity=".12"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 3) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'); }
// faces and people from the shared kit
function face(cx, cy, s, fc, of) { return PERSON.front({ x: cx, y: cy + 166 * s, s: s, outfit: of || W1, face: fc, breath: .4 }).svg; }
function tears(cx, cy, s) { var t = window.__t || 0, out = ""; [-1, 1].forEach(function (sd, i) { var ex = cx + sd * 11 * s, ey = cy + 4 * s, k = (t * .5 + i * .4) % 1;
  out += '<path d="M' + ex + ' ' + ey + ' q' + (sd * 4) + ' ' + (3 * s) + ' ' + (sd * 2) + ' ' + (6 * s + k * 40) + '" stroke="#bfe0f2" stroke-width="' + (1.4 * s) + '" fill="none" stroke-linecap="round" opacity=".85"/>' +
    '<path d="M' + (ex + sd * 2) + ' ' + (ey + 6 * s + k * 40) + ' c-6 10 -6 18 0 20 c6 -2 6 -10 0 -20 z" fill="#d8eefa" stroke="#4a6f8a" stroke-width="1.4"/>'; }); return out; }
// the glossy straight hair from behind (hook line 1, and the shine in line 17)
function glossy(sp) { var t = window.__t || 0, sw = 6 * Math.sin(t * 1.3);
  var head = [[220, 150], [232, 90], [272, 52], [320, 42], [368, 52], [408, 90], [420, 150], [412, 200], [370, 232], [320, 244], [270, 232], [228, 200]];
  var sh = [[60, 800], [90, 650], [200, 600], [440, 600], [550, 650], [580, 800]];
  return '<path d="' + Z.CR(sh, true) + '" fill="#e9d6c3" stroke="' + INK + '" stroke-width="2.2"/>' + Z.vol(sh, 'khs') +
    Z.lock([[262, 120], [222, 300], [196 + sw * .5, 560], [190 + sw, 820]], 110, 170, 150, { seed: 21, shine: [.2, .34], ragged: .03 }) +
    Z.lock([[378, 120], [418, 300], [444 + sw * .5, 560], [450 + sw, 820]], 110, 170, 150, { seed: 22, shine: [.2, .34], ragged: .03 }) +
    Z.lock([[320, 140], [320, 420], [320 + sw * .4, 830]], 200, 250, 260, { seed: 23, shine: [.12, .32], ragged: .02, sheen: .3 }) +
    Z.solid(head, "#3b2416", 2.2) + Z.clipTo(head, Z.lock([[320, 40], [320, 140], [320, 260]], 160, 240, 120, { seed: 24, shine: [.25, .6], ragged: 0, sheen: .4 })) +
    (sp ? [[170, 250], [470, 420], [200, 560], [420, 180]].map(function (p, i) { var k = .6 + .4 * Math.sin(t * 3 + i);
      return '<path d="M' + p[0] + ' ' + (p[1] - 18 * k) + ' L' + (p[0] + 5) + ' ' + (p[1] - 5) + ' L' + (p[0] + 18 * k) + ' ' + p[1] + ' L' + (p[0] + 5) + ' ' + (p[1] + 5) + ' L' + p[0] + ' ' + (p[1] + 18 * k) + ' L' + (p[0] - 5) + ' ' + (p[1] + 5) + ' L' + (p[0] - 18 * k) + ' ' + p[1] + ' L' + (p[0] - 5) + ' ' + (p[1] - 5) + ' Z" fill="#fff8e6" stroke="#c9a24a" stroke-width="1.2"/>'; }).join('') : "");
}
function smokeFace() { return face(320, 290, 5.2, { eyes: .3, brows: "worried", mouth: "frown", look: [0, .1] }) + tears(320, 290, 5.2) +
  Z.G('translate(20 740) rotate(-12)', Z.flatIron(0, 0, .9, { hot: 1 })) + Z.smoke([[60, 700], [130, 690], [500, 640], [560, 630]], 560, { n: 10, drift: 10, op: .55 }) + Z.smoke([[250, 660], [380, 650]], 170, { n: 4, drift: 0, op: .45 }); }
// the scalp section, the keratin chains, the iron on a lock
function scalp(o) { return Z.scalpCut(40, 60, 1, o || { dead: 1 }); }
function ironLock(temp) { return Z.lock([[320, -20], [320, 400], [320, 820]], 160, 200, 170, { seed: 5, shine: [.6, .8], ragged: .03, sheen: .3 }) +
  Z.G('translate(70 420) rotate(-4)', Z.flatIron(0, 0, .95, { hot: 1, temp: temp || "230°" })) + Z.smoke([[160, 370], [260, 360], [360, 360], [450, 370]], 360, { n: 10, drift: 20 }); }
function gasIron(n) { return Z.lock([[320, 500], [320, 650], [320, 820]], 160, 190, 140, { seed: 9, ragged: .03 }) + Z.G('translate(70 560) rotate(-4)', Z.flatIron(0, 0, .95, { hot: 1 })) + Z.gas(110, 90, 420, 400, n || 14, { s: .5 }); }
function twoWomen(u) {
  var cl = PERSON.front({ x: 210, y: 900, s: 2.1, outfit: W1, breath: .5, face: { eyes: .35, brows: "worried", mouth: "frown" }, head: { turn: .2 }, arms: [{ rel: [10, 140], hand: "relaxed" }, { rel: [-10, 140], hand: "relaxed" }] });
  var st = PERSON.front({ x: 470, y: 800, s: 1.9, outfit: W2, breath: .5, face: { eyes: .4, brows: "worried", mouth: "frown" }, head: { turn: -.5 }, arms: [{ to: [330, 470], hand: "fist" }, { rel: [0, 150], hand: "relaxed" }] });
  return { svg: st.svg + cl.svg + Z.G('translate(318 470) rotate(-70)', Z.flatIron(-40, 0, .42, { hot: 1 })) + Z.gas(150, 150, 380, 300, 12, { s: .34, haze: .75 }), h1: cl.joints.head, h2: st.joints.head };
}
function cream() { return Z.bowl(220, 560, 1) + Z.bottle(500, 470, .9); }

// 4 · the rule: the hair outside your head is dead, and no cream feeds it
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp(); }, { tr: "in" });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scalp() + label(320, 380, 520, 430, "فروة الراس", PINKL, at(u, .1, .5), 24) + label(170, 520, 130, 720, "حيّة: البصيلة", RED, at(u, .5, .5), 24); });
shot([4, 2], fly(W, [330, 230, 1.6], 1.8), function (u, d, t) { return pp() + scalp() + label(330, 150, 470, 110, "ميّتة", GAS, at(u, 1.1, .5), 26); });
shot([4, 3], fly([330, 230, 1.6], W, 1.8), function (u, d, t) { return pp() + scalp() + label(330, 150, 470, 110, "ميّتة", GAS, 1, 26) + G('translate(470 560) scale(.55)', Z.bowl(0, 0, 1), at(u, .9, .4)) + cross(470, 540, 1.1, at(u, 1.3, .5)); });
// 5 · «طب الشعرة معمولة من إيه؟»
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.strand(40, 330, 1, { L: 560, R: 30, wave: .06 }) + q(470, 640, at(u, .2, .3)); }, { tr: "fade" });
// 6 · chains of a protein called keratin, twisted like a rope
function hairIn() { return Z.lashCut(290, 230, 1.18); }
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hairIn() + label(150, 200, 130, 90, "القشور", OLIVE, at(u, .2, .5), 24); }, { tr: "fade" });
shot([6, 1], fly(W, [420, 260, 1.6], 1.8), function (u, d, t) { return pp() + hairIn() + label(150, 200, 130, 90, "القشور", OLIVE, 1, 24) + label(400, 230, 470, 90, "الكيراتين", ORANGE, at(u, 1.0, .5), 24); });
shot([6, 2], fly([420, 260, 1.6], W, 1.8), function (u, d, t) { return pp() + hairIn() + label(400, 230, 470, 90, "الكيراتين", ORANGE, 1, 24) + ring(320, 560, 170, Z.rope(320, 560, 1.4, 420), at(u, .6, .5), "r6") + G("", Z.line([[430, 260], [360, 400]], INK, 1.6), at(u, .6, .5)) + chip("زي الحبل", 320, 760, OLIVE, at(u, 1.2, .3)); });
// 7 · bonds hold the chains together… they decide straight or curly
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratin(320, 300, 1.1) + label(232, 262, 130, 110, "رابطة قوية", "#9a7a1a", at(u, .3, .5), 22) + label(150, 302, 520, 110, "روابط ضعيفة", BLUE, at(u, .7, .5), 22); }, { tr: "fade" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratin(320, 300, 1.1) + label(232, 262, 130, 110, "رابطة قوية", "#9a7a1a", 1, 22) + label(150, 302, 520, 110, "روابط ضعيفة", BLUE, 1, 22) + G("", Z.strand(60, 600, .5, { wave: 0, L: 480 }) + Z.strand(360, 600, .5, { wave: .9, L: 480 }), at(u, .2, .5)); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratin(320, 300, 1.1) + Z.strand(60, 600, .5, { wave: 0, L: 480 }) + Z.strand(360, 600, .5, { wave: .9, L: 480 }) + chip("ناعم", 180, 700, DARK, at(u, .1, .3)) + chip("كيرلي", 480, 700, DARK, at(u, .4, .3)); });
// 8 · outside the rope, small scales overlap like roof tiles
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.cuticle(320, 330, .78); }, { tr: "fade" });
shot([8, 1], fly(W, [360, 320, 1.7], 1.8), function (u, d, t) { return pp() + Z.cuticle(320, 330, .78) + label(330, 330, 470, 210, "القشور", OLIVE, at(u, 1.0, .5), 24); });
shot([8, 2], fly([360, 320, 1.7], W, 1.8), function (u, d, t) { return pp() + Z.cuticle(320, 200, .78) + ring(320, 560, 175, '<rect x="100" y="380" width="440" height="360" fill="#bfe0f2"/>' + Z.roof(120, 400, 1), at(u, .5, .5), "r8") + chip("قرميد السقف", 320, 760, ORANGE, at(u, 1.1, .3)); });
// 9 · «طب السشوار بيفرد الشعر إزاي؟»
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.strand(30, 330, .9, { wave: .7, L: 600, R: 24 }) + Z.blowDryer(330, 640, .72, -90, { air: 1 }) + q(520, 240, at(u, .3, .3)); }, { tr: "fade" });
// 10 · heat breaks the weak bonds… but with humidity they close again and it frizzes
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.4); return pp() + Z.blowDryer(350, 600, .72, -90, { air: 1 }) + Z.strand(10, 640, .5, { wave: .7 * (1 - k) + .1, L: 520, R: 26 }) + ring(250, 230, 160, Z.keratin(250, 230, .8, { broken: .8 * k }), 1, "r10") + chip("الروابط الضعيفة اتفكّت", 250, 420, BLUE, at(u, 1.2, .3)); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var dr = [[120, 380], [260, 330], [430, 360], [540, 430], [90, 650], [330, 690], [520, 650]].map(function (p, i) { return Z.drop(p[0], p[1] + 10 * Math.sin(t * 2 + i), 11, "#8fc4e6"); }).join('');
  return pp() + Z.strand(40, 520, .95, { wave: .1 + .8 * at(u, .2, 1.2), L: 600, R: 20, frizz: .3 * at(u, .5, 1) }) + G("", dr, at(u, 0, .4)); }, { tr: "fade" });
shot([10, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var dr = [[120, 380], [260, 330], [430, 360], [540, 430], [90, 650], [330, 690], [520, 650]].map(function (p, i) { return Z.drop(p[0], p[1] + 10 * Math.sin(t * 2 + i), 11, "#8fc4e6"); }).join('');
  return pp() + Z.strand(40, 520, .95, { wave: .9, L: 600, R: 20, frizz: .3 }) + dr + ring(320, 180, 140, Z.keratin(320, 180, .7, { broken: .6 * (1 - at(u, .2, 1)), water: 1 }), 1, "r10b") + chip("رطوبة", 320, 350, BLUE, at(u, .1, .3)); });
// 11 · so the treatment must lock them in the new shape
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratin(320, 330, 1.1, { broken: .8 }) + Z.strand(60, 640, .5, { wave: .05, L: 520 }); }, { tr: "fade" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratin(320, 330, 1.1, { broken: .8 }) + Z.strand(60, 640, .5, { wave: .05, L: 520 }) + chip("لازم تتقفل", 320, 130, ORANGE, at(u, .1, .3)) + bang(500, 520, at(u, .4, .4)); });
// 12 · «طب بيقفلها إزاي؟ هنا بقى السر…»
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratin(320, 330, 1.1, { broken: .8 }) + q(320, 690, at(u, .1, .3), 220); });
shot([12, 1], fly(W, [320, 360, 1.3], 1.8), function (u, d, t) { return pp() + Z.keratin(320, 330, 1.1, { broken: .8 }) + q(320, 690, 1, 220); });
// 13 · link in bio
function cliff() { return Z.keratin(320, 330, 1.1, { broken: .8 }); }
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "in" }); });
// 14 · back to keratin: most creams contain formaldehyde, or something that releases it when hot
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "out" }); });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cream() + label(490, 470, 420, 260, "كريم البروتين", BROWN, at(u, .3, .5), 22); }, { tr: "fade" });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cream() + G('translate(' + f(Math.sin(t) * 6) + ' ' + f(Math.cos(t * .8) * 6) + ')', Z.molecule(250, 230, 2.2, -10), at(u, 0, .5)) + label(250, 230, 120, 90, "كربون", "#3d3f46", at(u, .4, .4), 22) + label(355, 230, 500, 100, "أكسجين", RED, at(u, .6, .4), 22) + chip("فورمالدهيد", 250, 380, RED, at(u, .8, .3)); });
shot([14, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cream() + Z.molecule(250, 230, 2.2, -10) + chip("فورمالدهيد", 250, 380, RED, 1) + G("", Z.gas(380, 220, 220, 220, 5, { s: .4 }), at(u, .2, .6)) + chip("لما تسخن", 500, 160, ORANGE, at(u, .5, .3)); });
// 15 · the iron heats the hair to 230 °C, so formaldehyde ties the chains while straight
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ironLock(); }, { tr: "fade" });
shot([15, 1], fly(W, [480, 400, 1.8], 1.8), function (u, d, t) { return pp() + ironLock() + chip("230 درجة", 480, 300, RED, at(u, 1.0, .3)); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratinFix(320, 330, 1.1, { fix: at(u, .1, 1.6) }); }, { tr: "fade" });
shot([15, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.keratinFix(320, 330, 1.1, { fix: 1 }) + label(320 - 200 * 1.1 + 12, 330 - 35 * 1.1, 150, 120, "غُرزة", ORANGE, at(u, .1, .5), 24) + chip("اتقفلت على الشكل المفرود", 320, 620, DARK, at(u, .4, .3)); });
// 16 · like stitches holding the fabric while it's ironed
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.fabric(60, 220, 1) + label(206, 371, 150, 640, "غرز", ORANGE, at(u, .3, .5), 24); }, { tr: "fade" });
shot([16, 1], fly(W, [260, 380, 1.5], 1.8), function (u, d, t) { return pp() + Z.fabric(60, 220, 1) + label(206, 371, 150, 640, "غرز", ORANGE, 1, 24) + chip("مكويّة… والغرز ماسكاها", 300, 150, DARK, at(u, .6, .3)); });
// 17 · the keratin in the cream: only a coat over the scales, so hair shines
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.coatCut(320, 360, .76); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.coatCut(320, 360, .76) + label(320, 280, 460, 140, "طبقة كيراتين", GOLD, at(u, .1, .5), 24) + label(200, 400, 170, 620, "القشور زي ما هي", BROWN, at(u, .5, .5), 22); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + glossy(1) + chip("بتلمع", 470, 120, GOLD, at(u, .2, .3)); }, { tr: "fade" });
// 18 · «طب والدخان؟»
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ironLock() + q(520, 680, at(u, .1, .3)); }, { tr: "fade" });
// 19 · heat sends it into the air… into your eyes, nose and chest, yours and your stylist's
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gasIron() + chip("غاز", 320, 70, GAS, at(u, .2, .3)); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + smokeFace() + chip("عين", 140, 300, BLUE, at(u, .1, .3)) + chip("مناخير", 500, 380, BLUE, at(u, .35, .3)) + chip("صدر", 320, 660, BLUE, at(u, .6, .3)); }, { tr: "fade" });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { var P = twoWomen(u); return pp() + P.svg + chip("والكوافيرة", P.h2[0] + 40, P.h2[1] - 90, DARK, at(u, .2, .3)); }, { tr: "fade" });
// 20 · classed as a carcinogen with a lot of exposure
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(320 300) scale(' + f(pop(at(u, .1, 1))) + ') translate(-320 -300)', Z.hazard(320, 300, 1.3)) + Z.molecule(320, 560, 1.6, 0); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hazard(320, 300, 1.3) + Z.molecule(320, 560, 1.6, 0) + chip("مسرطن مع التعرّض الكتير", 320, 700, RED, at(u, .1, .3)); });
// 21 · "formaldehyde-free" means safe… no, many release it as soon as the iron touches them
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(320, 330, 1.2, { free: 1 }); }, { tr: "fade" });
shot([21, 1], fly(W, [320, 400, 1.5], 1.8), function (u, d, t) { return pp() + Z.bottle(320, 330, 1.2, { free: 1 }) + check(450, 250, .8, at(u, .3, .5), GREEN); });
shot([21, 2], fly([320, 400, 1.5], W, 1.8), function (u, d, t) { return pp() + Z.bottle(320, 330, 1.2, { free: 1 }) + cross(320, 400, 2.4, at(u, .1, .5)); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(200, 300, 1, { free: 1 }) + '<path d="M120 380 L280 520 M280 380 L120 520" stroke="' + RED + '" stroke-width="14" stroke-linecap="round" opacity=".85"/>' + Z.G('translate(330 640) rotate(-90)', Z.flatIron(0, 0, .55, { hot: 1 })) + G("", Z.gas(360, 120, 240, 360, 8, { s: .45 }), at(u, .2, .6)); }, { tr: "fade" });
shot([21, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(200, 300, 1, { free: 1 }) + '<path d="M120 380 L280 520 M280 380 L120 520" stroke="' + RED + '" stroke-width="14" stroke-linecap="round" opacity=".85"/>' + Z.G('translate(330 640) rotate(-90)', Z.flatIron(0, 0, .55, { hot: 1 })) + Z.gas(360, 120, 240, 360, 8, { s: .45 }) + chip("بيطلّعه مع السخونية", 470, 560, RED, at(u, .1, .3)); });
// 22 · a few months later the cream washes out and new hair grows natural
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { var dr = ""; for (var i = 0; i < 8; i++) { var p = (t * .7 + i / 8) % 1; dr += Z.drop(140 + i * 50, 60 + p * 400, 9, "#8fc4e6"); }
  return pp() + Z.scalpCut(40, 120, 1, { regrow: 0 }) + G("", dr, at(u, .1, .4)) + chip("الغسيل", 470, 80, BLUE, at(u, .4, .3)); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scalpCut(40, 120, 1, { regrow: .35 * at(u, 0, d) }); });
shot([22, 2], fly(W, [240, 420, 1.5], 1.8), function (u, d, t) { return pp() + Z.scalpCut(40, 120, 1, { regrow: .35 }) + label(160, 340, 120, 150, "جديد على طبيعته", BROWN, at(u, 1.0, .5), 22) + label(330, 220, 470, 150, "المفرود", ORANGE, at(u, 1.3, .5), 22); });
// 23 · with every session and more heat: drier, and splits more easily
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.strand(30, 330, .95, { L: 520, R: 26, wave: .05 }) + Z.G('translate(70 520) rotate(-4)', Z.flatIron(0, 0, .8, { hot: 1 })) + chip("× جلسة ورا جلسة", 320, 130, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.strand(30, 330, .95, { L: 520, R: 26, dry: 1, frizz: .3 }) + label(200, 330, 160, 530, "ناشفة ومشرّخة", BROWN, at(u, .2, .5), 22); }, { tr: "fade" });
shot([23, 2], fly(W, [480, 340, 1.6], 1.8), function (u, d, t) { return pp() + Z.strand(30, 330, .95, { L: 520, R: 26, dry: 1, frizz: .5, split: at(u, .2, 1) }) + label(520, 330, 500, 170, "طرف متقصّف", RED, at(u, 1.1, .5), 22); });
// 24 · bottom line: open space, away from the scalp, months between sessions
function tips(n, u) { var L = [["window", 160, 230, "مكان مفتوح", TEAL], ["gap", 480, 230, "بعيد عن فروة الراس", ORANGE], ["cal", 320, 540, "شهور بين الجلسات", RED]], s = "";
  for (var i = 0; i < n; i++) { var k = i === n - 1 ? at(u, 0, .4) : 1, p = L[i]; s += G('translate(' + p[1] + ' ' + p[2] + ') scale(' + f(pop(k)) + ') translate(' + (-p[1]) + ' ' + (-p[2]) + ')', Z.tip(p[0], p[1], p[2], 1, p[3], p[4])); } return s; }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + glossy(0); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tips(1, u); }, { tr: "fade" });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tips(2, u); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tips(3, u); });
// 25 · the weirdest: formaldehyde dissolved in water is what labs preserve bodies in
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.molecule(320, 300, 2.4, 10 * Math.sin(t)); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + G('translate(0 ' + f(260 * k) + ') scale(1)', Z.molecule(320, 200, 1.6 - .6 * k, 10 * Math.sin(t))) + beaker(t) + chip("مية", 320, 700, BLUE, at(u, .2, .3)); });
// a real glass lab beaker: pouring lip, thick rim, graduation marks, water with a meniscus, glass shine and a cast shadow
function beaker(t) { var b = [[170, 430], [150, 420], [168, 412], [472, 412], [478, 424], [470, 432], [470, 720], [462, 744], [440, 752], [200, 752], [178, 744], [170, 720]];
  var w = [[174, 520], [320, 512 + 3 * Math.sin(t * 2)], [466, 520], [466, 720], [458, 740], [440, 746], [200, 746], [182, 740], [174, 720]], s = "";
  s += '<ellipse cx="320" cy="760" rx="170" ry="16" fill="#000" opacity=".16" filter="url(#khSm)"/>';
  s += Z.solid(w, "#9fcbe6", 0) + Z.clipTo(w, '<rect x="170" y="500" width="40" height="260" fill="#fff" opacity=".25"/><rect x="420" y="500" width="50" height="260" fill="#2b5f80" opacity=".18"/>' + [0, 1, 2, 3, 4].map(function (i) { var y = (t * 30 + i * 50) % 220; return '<circle cx="' + (240 + i * 40) + '" cy="' + f(740 - y) + '" r="' + (3 + i % 2 * 2) + '" fill="#fff" opacity=".6"/>'; }).join(''));
  s += '<path d="M174 520 Q320 530 466 520" stroke="#2b5f80" stroke-width="2.4" fill="none"/>';
  s += '<path d="' + Z.CR(b, true) + '" fill="#e8f3f8" opacity=".25" stroke="' + INK + '" stroke-width="2.6"/>';
  for (var i = 0; i < 6; i++) { var y = 700 - i * 45; s += Z.line([[400, y], [440, y]], INK, 1.6) + (i % 2 ? "" : T(String(100 + i * 100), 380, y + 5, 14, INK, 700)); }
  s += '<rect x="186" y="440" width="12" height="290" rx="6" fill="#fff" opacity=".55"/><rect x="206" y="450" width="5" height="250" rx="3" fill="#fff" opacity=".4"/><path d="M152 420 Q320 404 476 422" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>';
  return s; }
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.jar(320, 330, 1.25); }, { tr: "fade" });
shot([25, 3], fly(W, [320, 380, 1.4], 1.8), function (u, d, t) { return pp() + Z.jar(320, 330, 1.25) + Z.molecule(520, 120, 1, 20) + chip("فورمالين", 160, 120, ORANGE, at(u, .3, .3)); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) s += G('translate(-16 -40) scale(.95)', Z.salonBack({ k: .3 + .06 * Math.sin(t * .8) }));
  else if (li === 1) s += G('translate(-16 -30) scale(.95)', glossy(1));
  else s += G('translate(-16 -60) scale(.95)', smokeFace() + chip("مش مية!", 500, 140, RED, 1));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + Z.G('translate(20 130) rotate(-20)', Z.flatIron(0, 0, .26, { hot: 1 })) + Z.smoke([[60, 110], [110, 100]], 90, { n: 4, drift: 6 }); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.keratinFix(160, 140, .42, { fix: 1 }) + Z.molecule(330, 80, .9, 0) +
    Z.lock([[470, 120], [470, 200], [470, 290]], 70, 80, 60, { seed: 9 }) + Z.G('translate(380 160) rotate(-4)', Z.flatIron(0, 0, .3, { hot: 1 })) + Z.gas(400, 10, 160, 120, 6, { s: .22 }) +
    callout("1", 90, 150, ease(u / .3)) + callout("2", 330, 120, ease(u / .3 - .5)) + callout("3", 430, 200, ease(u / .3 - 1)) + callout("4", 520, 60, ease(u / .3 - 1.5));
};
