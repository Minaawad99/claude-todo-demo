window.VER = "B"; window.CHUNKS = [[0.0, 0.5429], [0.0, 0.4783], [0.0, 0.3077, 0.6667], [0.0, 0.4194], [0.0, 0.2121, 0.4091, 0.7424], [0.0, 0.2025, 0.4177, 0.7468], [0.0, 0.6923], [0.0, 0.4675, 0.7143], [0.0, 0.4912], [0.0, 0.3704], [0.0, 0.2791, 0.4767, 0.6279], [0.0, 0.2778, 0.7083], [0.0, 0.561], [0.0, 0.5079], [0.0, 0.3714, 0.6571], [0.0, 0.1596, 0.4255, 0.6383, 0.7872], [0.0], [0.0, 0.6061], [0.0, 0.2625, 0.5125, 0.6125, 0.7875], [0.0, 0.4314, 0.7843], [0.0, 0.1765, 0.4941, 0.6471, 0.7647], [0.0, 0.4286, 0.6964], [0.0, 0.119, 0.3175, 0.4206, 0.5794, 0.8254], [0.0, 0.3117, 0.7143], [0.0], [0.0, 0.6304]];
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

/* «أضرار الفيلر» — the shots, timed on the narrator. Drawings: LF.* (draw.js … harms.js) and CLOSEUP, all from real photos, scans and films
   (../refs/SOURCES.md). No needle, syringe or injection anywhere: TikTok keeps those out of For You. After every movement of the body
   (talking, chewing, the probe, the cough) the camera goes inside and shows what it does in there. VER "A" (TikTok) has no line 13. */
var CU = CLOSEUP, W = [320, 393, 1], VZ = [-9, -19, 10, 4], Q = { RED: "#c3203a", TEAL: "#2f7f8f", BLUE: "#4a6f8a", OR: "#bd552f", BR: "#7a5233", INK: "#2a2016", GOLD: "#9a7a1a", GR: "#4f8a5a", PU: "#7a4f8a" };
(function () {   // gradients once, first in the page (a url(#id) takes the first element with that id); the drawings carry their own shading, so no automatic edge filter
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = CU.DEFS + LF.DEFS; document.body.insertBefore(s, document.body.firstChild);
  var im = [SKIN_TILE, SPECKLE, MOTTLE].map(function (h) { var i = new Image(); i.src = h; return i; });
  window.addEventListener("load", function () { var r = window.renderAt; window.renderAt = function (t) { r(t); return Promise.all(im.map(function (i) { return i.decode(); })).then(function () { return new Promise(function (ok) { requestAnimationFrame(function () { requestAnimationFrame(ok); }); }); }); }; });
})();
autoShade = function () { };

// ── time, camera, words ──
function CS(l, c) { return startOf(c == null ? l : [l, c]); }                                  // when a caption chunk starts
function K(t0, len) { return ease((window.__t - t0) / (len || .4)); }                          // 0→1 from there
function cam(a, ks) { return function () { var c = a, t = window.__t; (ks || []).forEach(function (q) { var k = ease((t - q[0]) / q[1]), b = q[2]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(a, cm, fn, tr) { SH.push({ a: a, cam: typeof cm == "function" ? cm : function () { return cm; }, tr: tr || "fade", draw: function () { return '<g data-flat="1">' + paper() + fn(window.__t) + "</g>"; } }); SH.sort(function (p, q) { return p.a - q.a; }); }
function op(k, s) { k = clamp(k); return k <= .003 ? "" : k >= .997 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
var TX = document.createElement("canvas").getContext("2d");
function tw(s, z) { TX.font = "800 " + z + "px 'Noto Sans Arabic'"; return TX.measureText(s).width; }
function ar(n) { return String(n).split("").map(function (c) { return "٠١٢٣٤٥٦٧٨٩"[+c] || c; }).join(""); }
function pill(x, y, s, col, z) { var w = tw(s, z) + z * 1.5, h = z * 1.86; return '<rect x="' + f(x - w / 2) + '" y="' + f(y - h * .53) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + f(z * .36) + '" fill="' + (col || Q.INK) + '"/><text x="' + f(x) + '" y="' + f(y + z * .32) + '" text-anchor="middle" style="font:800 ' + z + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + s + "</text>"; }
function chip(x, y, s, col, k, z) { k = pop(k == null ? 1 : k * .36); return k <= 0 ? "" : g(x, y, k.toFixed(3), pill(0, 0, s, col, z || 22)); }
// a name with its line, as on the review sheets: the dot, the line draws out, then the name
function lab(px, py, lx, ly, s, col, k, z) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; z = z || 20; var w = tw(s, z) + z * 1.5, ax = Math.abs(px - lx) < w / 2 - z * .5 ? px : lx < px ? lx + w / 2 - z * .4 : lx - w / 2 + z * .4, a = ease(k * 1.7), q = z / 20, d = "M" + f(px) + " " + f(py) + "L" + f(lerp(px, ax, a)) + " " + f(lerp(py, ly, a));
  return '<path d="' + d + '" stroke="#fff" stroke-width="' + f(5 * q) + '" opacity=".75"/><path d="' + d + '" stroke="#2a2016" stroke-width="' + f(1.7 * q) + '"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(4.6 * q) + '" fill="#2a2016" stroke="#fff" stroke-width="' + f(1.5 * q) + '"/>' + op((k - .45) / .4, pill(lx, ly, s, col, z)); }
function xmark(x, y, s, k) { k = pop(k * .36); return k <= 0 ? "" : g(x, y, (s * k).toFixed(3), '<path d="M-20 -20L20 20M20 -20L-20 20" stroke="#fff" stroke-width="18" stroke-linecap="round"/><path d="M-20 -20L20 20M20 -20L-20 20" stroke="#c3203a" stroke-width="11" stroke-linecap="round"/>'); }

// ── the drawings put in place ──
function g(x, y, s, inner, rot) { return '<g transform="translate(' + (+x).toFixed(2) + " " + (+y).toFixed(2) + ")" + (rot ? " rotate(" + (+rot).toFixed(2) + ")" : "") + " scale(" + s + ')">' + inner + "</g>"; }
function face(x, y, s, o) { return g(x, y, s, CU.face(o).svg); }
function sec(x, y, s, o, over) { return g(x, y, s, LF.section(Object.assign({ view: VZ }, o)) + (over || "")); }
function dash(d, col, w) { return CU.path(d, null, "#fff", (w || 5) + 5, .8) + CU.path(d, null, col || Q.RED, w || 5, 1, ' stroke-dasharray="14 11"'); }
function arw(P, col, w, k) { k = clamp(k == null ? 1 : k); if (k <= .02) return ""; w = w || 12; var q = CU.samp(P, 12); q = q.slice(0, Math.max(5, Math.ceil(q.length * k))); var n = q.length, a = Math.atan2(q[n - 1][1] - q[n - 4][1], q[n - 1][0] - q[n - 4][0]), e = q[n - 1], h = w * 2.1 * Math.min(1, .4 + k), H = CU.PL([[e[0] + Math.cos(a) * h * .9, e[1] + Math.sin(a) * h * .9], [e[0] + Math.cos(a + 2.35) * h, e[1] + Math.sin(a + 2.35) * h], [e[0] + Math.cos(a + Math.PI) * h * .3, e[1] + Math.sin(a + Math.PI) * h * .3], [e[0] + Math.cos(a - 2.35) * h, e[1] + Math.sin(a - 2.35) * h]], true), L = CU.PL(q);
  return CU.path(L, null, "#fff", w + 9) + CU.path(H, "#fff", "#fff", 9) + CU.path(L, null, Q.INK, w + 4) + CU.path(H, col || Q.RED, Q.INK, 4) + CU.path(L, null, col || Q.RED, w); }
// going in: the scene falls toward cx,cy while the skin opens there and shows what is inside
function into(k, cx, cy, under, inner) { k = clamp(k); if (k <= 0) return under; if (k >= 1) return inner; var z = 1 + .9 * k * k; return '<g transform="translate(' + cx + " " + cy + ") scale(" + z.toFixed(4) + ") translate(" + -cx + " " + -cy + ')">' + under + "</g>" + (k > .12 ? LF.hole(cx, cy, 980 * Math.pow((k - .12) / .88, 1.9) + 2, paper() + inner) : ""); }

// gel in the cut lip, millimetres: where it is put (G0) and where it is found years later (G1), drop for drop; d = whose turn it is to fill
var G0 = [{ x: 1.4, y: -5.6, r: .75, d: 3 }, { x: 1.0, y: -7.4, r: .62, d: 5 }, { x: .8, y: -6.4, r: .5, d: 6 }, { x: 2.1, y: -7.0, r: .9, d: 0 }, { x: 2.0, y: -8.2, r: .9, d: 2 }, { x: 2.7, y: -7.7, r: .75, d: 4 }, { x: 2.6, y: -6.0, r: .6, d: 1 }],
  G1 = [{ x: 1.0, y: -6.0, r: .6 }, { x: -1.2, y: -9.6, r: .5 }, { x: -2.2, y: -7.6, r: .42 }, { x: .4, y: -9.0, r: .8 }, { x: -.4, y: -11.2, r: .9 }, { x: -.9, y: -13.2, r: .8 }, { x: -1.6, y: -12, r: .5 }],
  WAS = "M10 -248C14 -330 60 -360 110 -330C150 -300 150 -220 110 -196C60 -180 14 -200 10 -248Z";
function mixG(A, B, k, s) { return A.map(function (q, i) { return { x: lerp(q.x, B[i].x, k), y: lerp(q.y, B[i].y, k), r: lerp(q.r, B[i].r, k) * (s == null ? 1 : s) }; }); }
// how tight the ring muscle is, from the measured chewing, and from how far apart the lips are when talking
function chewC(t) { var M = MOVES.chew, x = (t * MOVES.fps) % (M.length - 1), i = Math.floor(x), v = CU.lerp(M[i][1], M[i + 1][1], x - i); return 1 - clamp((v - 26) / 70); }
function talkC(v) { var G = CU.geom({ plump: .7, talk: v }); return 1 - clamp((G.li[11][1] - G.ui[11][1]) / 70); }
function creep(t) { var s = 0; for (var q = 0; q < t; q += 1 / 30) s += Math.max(0, chewC(q + .52) - .62) / 30; return clamp(s * 2.3); }
var GEL = [{ up: 1, u: .60, j: .17, l: .10, w: 24 }, { up: 1, u: .77, j: .20, l: .10, w: 19 }, { up: 1, u: .66, j: .42, l: .085, w: 18 }, { up: 0, u: .62, j: .18, l: .10, w: 25 }, { up: 0, u: .80, j: .2, l: .08, w: 16 }];
function gelC(c, t) { return GEL.map(function (e) { return { up: e.up, u: e.u, j: e.j + (e.up ? 1 : .4) * .022 * t + .03 * c, l: e.l * (1 + .4 * c), w: e.w * (1.12 - .42 * c) }; }); }
// a calendar whose pages turn: v = how many pages have gone
function pages(x, y, s, rot, v, head) { var n = Math.floor(v), q = v - n; return LF.calendar({ x: x, y: y, s: s, rot: rot, head: head(n), done: Math.round(30 * clamp(q * 1.7)), flip: clamp((q - .66) / .34) }); }

// ── this episode's own pieces ──
var A = window.VER === "A", C3 = A ? 0 : 1, WO = { base: "womanCasual", hair: "long", fem: true, colors: { shirt: "#e6b7ae", shirtD: "#c38e85" } };
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
// the face with something drawn on it in its own units
function faceOn(x, y, s, o, over) { var F = CU.face(o); return g(x, y, s, F.svg + (over ? over(F) : "")); }
// a drawing that fills 640 x 786, seen through a round window: ox,oy = the point of it that sits in the middle
function through(cx, cy, r, s, ox, oy, inner, from) { return r < 4 ? "" : LF.lens(cx, cy, r, g(cx - ox * s, cy - oy * s, s, inner), from ? { from: from } : {}); }
// the camera for the hook card, which has none of its own
function view(c, inner) { return '<g transform="translate(320 393) scale(' + c[2].toFixed(4) + ") translate(" + f(-c[0]) + " " + f(-c[1]) + ')">' + inner + "</g>"; }
// words that stay put while the camera moves; and the red badge that counts the harms
function hud(a, b, fn) { HUD.push({ a: a, b: b, draw: function (u, t) { return fn(t); } }); }
function badge(n, a, b, x, y) { hud(a - .1, b, function (t) { return chip(x || 112, y || 56, "الضرر " + ar(n), Q.RED, K(a, .4), 31); }); }
// the filler in the artery: it rides on the blood until the pipe is too narrow, and jams. t1 = when it jams. Returns where it is and how far the blood has moved
function jam(t, t1, from) { var T = 1.15, u = clamp((t - t1 + T) / T), e = 1 - Math.pow(1 - u, 1.6); return { x: lerp(from || 980, 476, e), hold: K(t1 - .08, .35), flow: t < t1 - .3 ? t : t1 - .3 + .3 * (1 - Math.exp(-(t - t1 + .3) / .3)), stuck: Math.max(0, t - t1) }; }
function artery(t, t1, o) { var j = jam(t, t1); return LF.arteryBlock(Object.assign({ t: t, x: j.x, hold: j.hold, flow: j.flow, drain: 420 * j.stuck, dry: clamp(j.stuck / 1.1), isc: 0 }, o)); }
// the four harms, each in its own round window; k = [how open each one is], n = names or not
var OLD = [{ x: -.2, y: -7.0, r: .75 }, { x: .5, y: -5.4, r: .7 }, { x: -.4, y: -9.2, r: .7 }, { x: .2, y: -11, r: .6 }], NEW = [{ x: 2.8, y: -6.0, r: .95 }, { x: 2.6, y: -7.6, r: .85 }, { x: 3.0, y: -4.8, r: .7 }],
  FOUR = [[476, 232], [164, 232], [476, 566], [164, 566]], NAMES = ["بيتراكم", "بيتحرّك", "كتل والتهاب", "يسدّ شريان"];
function harmIn(i, cx, cy, r, t) { var q = r / 142, mv = .5 - .5 * Math.cos(t * 1.7);
  if (i === 0) return LF.lens(cx, cy, r, sec(cx + 6 * q, cy + 138 * q, .52 * q, { oldGel: OLD, gel: NEW.map(function (p, j) { return { x: p.x, y: p.y, r: p.r * (.93 + .07 * Math.sin(t * 2.4 + j)) }; }), t: t }));
  if (i === 1) return LF.lens(cx, cy, r, sec(cx + 6 * q, cy + 164 * q, .52 * q, { gel: mixG(G0, G1, mv), t: t }, dash(WAS, Q.RED, 6)));
  if (i === 2) return through(cx, cy, r, .44 * q, 322, 392, LF.immune({ t: t, k: 1, wrap: .8 }));
  return through(cx, cy, r, .62 * q, 440, 596, LF.arteryBlock({ t: t, x: 476, hold: 1, flow: 1.2 + .02 * Math.sin(t * 5), drain: 700, dry: 1, isc: 2 })); }
function four(t, k, nm, skip) { return FOUR.map(function (p, i) { var e = pop(k[i]); return i === skip || e <= .02 ? "" : harmIn(i, p[0], p[1], 142 * e, t); }).join("") + FOUR.map(function (p, i) { var e = pop(k[i] - .12); return e <= .02 ? "" : g(p[0] + (i % 2 ? -104 : 104), p[1] - 104, e.toFixed(3), '<circle r="30" fill="#c3203a" stroke="#fff" stroke-width="5"/><text y="14" text-anchor="middle" style="font:900 40px \'Noto Sans Arabic\';fill:#fff">' + ar(i + 1) + "</text>"); }).join("") + (nm || []).map(function (n, i) { return chip(FOUR[i][0], FOUR[i][1] + 146, NAMES[i], i === 3 ? Q.RED : Q.INK, n, 27); }).join(""); }
// hand to the mouth (a real cough, clip coughFist), and hand to a sore cheek (clip coverNose): the wrist is put where the hand touches
function touch(o, arm, pt, k, len) { var J = PERSON.front(o).joints, a = o.arms[arm], s = o.s || 1, b = (a.rot || 0) * Math.PI / 180, ex = (pt[0] - Math.cos(b) * len * s - J.wr[arm][0]) / s * k, ey = (pt[1] - Math.sin(b) * len * s - J.wr[arm][1]) / s * k; if (k > .3) a.front = true; a.rel = [a.rel[0] + ex, a.rel[1] + ey]; if (a.elRel) a.elRel = [a.elRel[0] + ex * .3, a.elRel[1] + ey * .3]; }
function coughW(x, y, s, t) { var p = MOCAP.pose("coughFist", t, ["fist", "relaxed"]), k = sm(.55, 1.15, t) * (1 - sm(2.2, 2.6, t)), j = k * Math.max(0, Math.sin(t * 13)) * 3; p.head.nod += j * .06; var o = Object.assign({ x: x, y: y + j * s * .4, s: s, lw: .62, outfit: WO, fineHair: true, breath: .5 + .5 * Math.sin(t * 2), face: { eyes: 1 - .75 * k, brows: "worried", mouth: k > .2 ? "o" : "neutral", look: [0, .3], tired: true, flush: .6 } }, p), h = PERSON.front(o).joints.head; touch(o, 0, [h[0], h[1] + 19 * s], k, 15); return PERSON.front(o); }

// ══ the hook card (lines 0–2): the artery beating in the face, the camera falls into it with the filler, it jams, the skin above dies; then the four harms ══
function routed(t, u) { return faceOn(300, 512, .66, { plump: .55, t: t, eyes: true, hair: true, neck: true }, function () { return LF.route({ t: t, k: 1, gel: u }); }); }
function hookArt(t) { var a1 = CS(0, 1), b = CS(1), b1 = CS(1, 1), c = CS(2), c1 = CS(2, 1), T1 = a1 + .55, u = .16 + .12 * t, R = LF.routeAt(u), px = 300 + .66 * R[0], py = 512 + .66 * R[1], q = K(.42, .8), p = K(c - .16, .62), s = "";
  if (p < 1) { var cm = [[430, 541, 1.42], [440, 570, 1.62], [300, 286, 1.14]], k1 = K(T1 - .2, .7), k2 = K(b1 - .45, .85), v = mix2(mix2(cm[0], cm[1], k1), cm[2], k2), isc = 3 * K(b1 - .05, Math.max(.8, c - b1 - .1));
    var art = view(v, artery(t, T1, { isc: Math.max(isc, .8 * K(b + .2, .8)) }) + lab(392, 596, 300, 716, "الفيلر", Q.TEAL, K(T1 - .15) * (1 - k2), 17) + lab(548, 604, 520, 492, "الدم اتحبس", Q.RED, K(b + .12) * (1 - k2), 15) + lab(196, 60, 330, 330, "الجلد بيموت", Q.RED, K(b1 + .25), 21));
    s = q < 1 ? into(q, px, py, routed(t, u), art) : p > 0 ? "" : art;
    // the whole picture shrinks like a card and closes into the fourth round window
    if (p > 0) { var e = p, X = lerp(320, FOUR[3][0], e), Y = lerp(393, FOUR[3][1], e), z = lerp(1.14, .62, e), fx = lerp(300, 440, e), fy = lerp(286, 596, e); s = LF.lens(X, Y, lerp(560, 142, Math.pow(e, .7)), g(X - fx * z, Y - fy * z, z, CU.clip("M0 0H640V786H0Z", LF.arteryBlock({ t: t, x: 476, hold: 1, flow: 1.2, drain: 700, dry: 1, isc: 3 })) + '<rect width="640" height="786" fill="none" stroke="#2a2016" stroke-width="3"/>')); } }
  if (p <= 0) return s;
  var kk = [0, 1, 2].map(function (i) { return K(c + .22 + i * Math.max(.2, (c1 - c) * .45), .42); });
  return (p < 1 ? "" : "") + four(t, [kk[0], kk[1], kk[2], p >= 1 ? 1 : 0], [], p < 1 ? 3 : -1) + s; }
SCENE.intro = function (svg, t) { window.__t = t; CLIPN = 0; return '<g transform="translate(0 -43) scale(.95)">' + paper() + hookArt(t) + '</g><rect x="1.5" y="1.5" width="605" height="657" fill="none" stroke="#2a2016" stroke-width="3"/>'; };
SCENE.bumper = function (u, t) { window.__t = t; return '<rect width="180" height="200" fill="#eee5d0"/>' + faceOn(84, 142, .225, { plump: .55, t: t, eyes: true, hair: true, neck: true }, function () { return LF.route({ t: t, k: 1, gel: .3 + .3 * clamp(u / 1.8) }); }); };

// ══ line 4: what it is: a gel in the lip, threads inside the gel, tied into a net ══
sc(CS(4) - .1, cam(W, [[CS(4) + .55, .8, [292, 520, 2.3]]]), function (t) { var a = CS(4);
  return face(440, 214, .5, { plump: .55, t: t }) + LF.lens(230, 548, 214, sec(240, 762, .66, { gel: G0.map(function (q, i) { return { x: q.x, y: q.y, r: q.r * (1 + .05 * Math.sin(t * 2.2 + i)) }; }), t: t }), { from: [448, 170, 32] }) + lab(306, 520, 408, 640, "الفيلر: جيل", Q.TEAL, K(a + .05) * (1 - K(CS(4) + .7, .3)), 22); });
sc(CS(4, 1) - .2, cam([334, 372, 2.3], [[CS(4, 3) - .5, 1.1, W]]), function (t) { var b = CS(4, 1), c = CS(4, 2), d = CS(4, 3);
  return LF.net({ x: 320, y: 360, w: 500, h: 540, m: 5, r: 12, t: t, tied: K(c - .05, Math.max(.8, d - c)) }) + lab(291, 441, 268, 500, "خيط سكر", Q.OR, K(b + .05) * (1 - K(c - .1, .3)), 11) + lab(334, 372, 400, 318, "رابط من المصنع", Q.BLUE, K(c + .25) * (1 - K(d - .5, .3)), 10) + chip(320, 716, "شبكة", Q.BLUE, K(d + .15), 34); }, "in");

// ══ line 5: the body's enzyme cuts loose threads, but cannot get through the net's holes ══
function cutter(t, a) { var T = 1.02, y = (t - a) / T, b = Math.pow(Math.max(0, Math.sin((y - Math.floor(y)) * Math.PI)), 2), n = Math.floor(y - .5), u = y - .5 - n, s = "", k;
  function feed(P, r, len) { return g(n < 0 ? 0 : -len * (1 - ease((u - .16) / .5)), 0, 1, LF.hexes(P, { r: r }).svg); }
  function bits(x0, y0, R, r) { var o = ""; for (k = 0; k <= n && k < R.length; k++) { var e = 1 - Math.pow(1 - clamp((y - .5 - k) / .95), 2.4), q = R[k]; o += g(lerp(x0, q[0], e), lerp(y0, q[1], e) + 6 * e * Math.sin(t * 1.4 + k), 1, LF.hexes([[-r * 2.35, 4], [0, -4], [r * 2.35, 4]], { r: r }).svg, q[2] * e); } return o; }
  s += bits(268, 262, [[176, 412, -14], [74, 372, 22], [60, 480, 40]], 16) + feed([[-200, 250], [-120, 228], [-40, 236], [60, 222], [150, 244], [240, 262], [322, 258]], 16, 112.8) + LF.enzyme({ x: 432, y: 266, s: 5.5, bite: b, t: t });
  return s + bits(134, 656, [[92, 742, 10], [214, 748, -8]], 15) + feed([[-190, 650], [-100, 664], [-20, 660], [50, 644], [120, 662], [186, 650]], 15, 105.7) + LF.scissors({ x: 330, y: 652, s: 1.4, open: .25 + .75 * (1 - b), rot: 0 }); }
sc(CS(5) - .1, cam([420, 270, 1.5], [[CS(5, 1) - .2, .9, W]]), function (t) { return cutter(t, CS(5) + .05) + lab(430, 330, 466, 500, "إنزيم جسمك بشكله الحقيقي", Q.OR, K(CS(5) + .2)); });
var EAT = [[-300, -40, 78], [-296, 60, 60], [-296, 180, 64], [-10, 336, 74], [70, 372, 60]];
sc(CS(5, 2) - .15, cam([232, 420, 1.45], [[CS(5, 3) - .25, .95, W]]), function (t) { var a = CS(5, 2), b = CS(5, 3), k = K(b - .1, 1.0), hit = 1 - Math.abs(Math.cos((t - a - .1) * 3.1)), bt = function (p) { return Math.max(0, Math.sin(t * 6 + p)) * k; };
  return LF.net({ x: 392, y: 380, w: 520, h: 620, m: 6, r: 10, t: t, eaten: k > .02 ? EAT.map(function (e, i) { return [e[0], e[1], e[2] * ease(k * 1.4 - i * .08)]; }) : [] }) + LF.enzyme({ x: lerp(6 + 62 * hit, 92, k), y: lerp(452, 330, k), s: 2.7, flip: 1, bite: .1 + bt(0), t: t }) + op(k * 2, LF.enzyme({ x: lerp(-60, 100, k), y: 560, s: 2.5, flip: 1, rot: -24, bite: bt(2), t: t + 2 }) + LF.enzyme({ x: 400, y: lerp(860, 704, k), s: 2.5, rot: 80, bite: bt(4), t: t + 1 })) + op(K(a + .15, .3) * (1 - K(b - .3, .3)), '<ellipse cx="220" cy="468" rx="46" ry="66" fill="#c3203a" fill-opacity=".10" stroke="#fff" stroke-width="9"/><ellipse cx="220" cy="468" rx="46" ry="66" fill="none" stroke="#c3203a" stroke-width="5" stroke-dasharray="11 8"/>') + lab(240, 409, 330, 226, "الفتحة أضيق منه", Q.RED, K(a + .2) * (1 - K(b - .3, .3)), 17); });

// ══ line 6: the first harm: it builds up, year after year ══
var PILE = [{ x: 1.5, y: -5.8, r: .62 }, { x: 2.0, y: -7.2, r: .66 }, { x: 1.0, y: -7.0, r: .5 }, { x: 2.7, y: -6.2, r: .6 }, { x: 2.3, y: -8.5, r: .66 }, { x: 1.1, y: -8.6, r: .5 }, { x: 2.9, y: -7.6, r: .6 }, { x: 1.7, y: -4.4, r: .5 }, { x: 1.4, y: -9.9, r: .55 }];
sc(CS(6) - .12, cam(W, [[CS(6, 1) + .35, .9, [286, 470, 1.18]]]), function (t) { var a = CS(6), b = CS(6, 1), y = 2.6 * clamp((t - a - .15) / Math.max(1.2, b - a + .7)), yy = 3.4 * clamp((t - a - .1) / Math.max(1.2, b - a + .7));
  return faceOn(440, 226, .5, { plump: .42 + .2 * y, t: t }) + LF.lens(226, 552, 216, sec(236, 766, .66, { gel: PILE.map(function (q, i) { return { x: q.x, y: q.y, r: q.r * pop((yy - Math.floor(i / 3) - .12 * (i % 3)) * .9) }; }).filter(function (q) { return q.r > .03; }), t: t }), { from: [448, 184, 32] }) + pages(118, 112, .66, -4, y, function (n) { return "سنة " + ar(n + 1); }); });
badge(1, CS(6) + .1, CS(7) - .15);

// ══ lines 7–8: 33 people in the MRI, and the new filler lies on the old ══
function womanFlat(o) { return PERSON.side(Object.assign({ lw: .6, dir: -1, rot: 90, breath: (Math.sin(window.__t * 1.5) + 1) / 2, outfit: { base: "womanCasual", feet: "socks", colors: o.colors }, legs: [{ hip: 0, knee: 4, ankle: -10 }, { hip: 3, knee: 6, ankle: -8 }], arms: [{ sh: -4, el: 33, hand: "relaxed", wrist: -44 }, { sh: 7, el: 27, hand: "relaxed", wrist: -46 }], face: { eyes: o.eyes || 0, brows: "neutral", mouth: "neutral" }, head: { tilt: 0 } }, o)); }
sc(CS(7) - .12, cam(W, [[CS(7) + 1.55, 1.3, [430, 330, 1.5]]]), function (t) { var a = CS(7), P = womanFlat({ x: 270, y: 176, s: .74, colors: { shirt: "#a9cfe0", shirtD: "#7ea9bf", pants: "#a9cfe0", pantsD: "#7ea9bf", socks: "#f1efe8" } });
  return LF.mri({ x: -436, y: 84, s: 2, lw: .62, person: P.svg, slide: .32 * K(a + .25, 2.3), t: t }) + op(1 - K(a + 1.5, .3), chip(330, 62, "أستراليا: ٣٣ حالة بالرنين", Q.TEAL, K(a + .3), 24)); });
sc(CS(7, 1) - .15, cam(W, [[CS(8) + .25, 1.1, [320, 408, 1.09]]]), function (t) { var b = CS(7, 1), c = CS(7, 2), d = CS(8), k = K(c, 1.1), gl = K(d - .1, .8), o = 1 - K(d - .1, .3), x0 = 556, x1 = 84;
  return '<rect x="-60" y="-60" width="760" height="910" fill="#050607"/>' + LF.mriFace({ x: 14, y: 70, s: .885, t: t, glow: gl * (.9 + .1 * Math.sin(t * 5)) }) + op(o, chip(320, 40, "آخر فيلر في الخدود", Q.TEAL, K(b + .15), 24) + op(K(c - .15, .3), '<path d="M' + x0 + " 742H" + x1 + '" stroke="#fff" stroke-width="7" opacity=".35" stroke-linecap="round"/><path d="M' + x0 + " 742H" + f(lerp(x0, x1, k)) + '" stroke="#8fe0f5" stroke-width="7" stroke-linecap="round"/><circle cx="' + f(lerp(x0, x1, k)) + '" cy="742" r="13" fill="#8fe0f5" stroke="#fff" stroke-width="3"/>') + chip(x0 - 26, 690, "من سنتين", Q.TEAL, K(c)) + chip(x1 + 20, 690, "١٥ سنة", Q.RED, K(c + .8), 26)) + op(gl, chip(320, 90, "٣٣ من ٣٣", Q.RED, K(d + .45), 32) + lab(150, 470, 118, 650, "الفيلر", Q.TEAL, K(d + .4)) + lab(498, 470, 522, 650, "الفيلر", Q.TEAL, K(d + .5))); }, "in");
sc(CS(8, 1) - .15, cam([350, 400, 1.2], [[CS(8, 1) + .45, 1.0, W]]), function (t) { var b = CS(8, 1), w = clamp((t - b - .15) / 1.2);
  return sec(330, 640, .92, { oldGel: OLD, gel: w > .01 ? NEW.map(function (q, i) { return { x: q.x, y: q.y, r: q.r * Math.max(.05, ease(w * 1.5 - i * .22)) }; }) : [], t: t }) + lab(322, 384, 176, 262, "القديم", Q.OR, K(b + .05), 26) + lab(442, 420, 548, 606, "الجديد", Q.TEAL, K(b + .55), 26); });

// ══ line 9: the second harm: it moves ══
sc(CS(9) - .12, cam([340, 420, 1.3], [[CS(9) + .35, 1.1, W]]), function (t) { var a = CS(9), b = CS(9, 1), k = K(b - .1, 1.5);
  return sec(330, 640, .92, { gel: mixG(G0, G1, k), t: t }, op(K(b - .1, .3), dash(WAS, Q.RED, 5.5))) + arw([[438, 446], [424, 366], [372, 290]], Q.RED, 11, K(b, 1.1)) + lab(452, 430, 560, 560, "كان هنا", Q.RED, K(b - .05), 24) + lab(300, 152, 470, 74, "بقى هنا", Q.TEAL, K(b + .95), 24); });
badge(2, CS(9) + .1, CS(10) - .15);

// ══ line 10: the muscle round the mouth, talking, then chewing; then inside it; then the toothpaste ══
function mix2(a, b, k) { return k <= 0 ? a : k >= 1 ? b : a.map(function (v, i) { return lerp(v, b[i], k); }); }
sc(CS(10) - .12, cam([322, 372, 1.5], [[CS(10, 1) - .2, 1.0, W], [CS(10, 1) + .85, .7, [410, 356, 1.5]]]), function (t) { var a = CS(10), b = CS(10, 1), c = b + .8, kc = K(c - .3, .4), tk = mix2(LF.talkAt(t - a + .5), LF.chewAt(Math.max(0, t - c + .75) * MOVES.fps), kc), cc = lerp(talkC(tk), chewC(Math.max(0, t - c + .75)), kc), gl = gelC(cc, (t - a) * .8), G = CU.geom({ plump: .7, talk: tk }), P = function (u, up, j) { var p = LF.ringPt(G, up, u, j); return [320 + .86 * p[0], 330 + .86 * p[1]]; }, L = K(a - .1, 1.0), ring = [.53, .62, .72, .82, .91, .97].map(function (u) { return P(u, true, .30); }).concat([.97, .9, .8, .7, .6].map(function (u) { return P(u, false, .30); })), q3 = LF.ringPt(G, gl[3].up, gl[3].u, gl[3].j);
  return g(320, 330, .86, LF.half({ plump: .7, talk: tk, gel: gl, c: cc, lift: L, t: t }).svg) + op(1 - K(b, .3), arw(ring, "#e0a53a", 11, K(a + .5, .9))) + lab(420, 244, 432, 150, "عضلة البق", Q.RED, K(a + .5) * (1 - K(c - .1, .3)), 26) + lab(320 + .86 * q3[0], 330 + .86 * q3[1], 440, 716, "الفيلر", Q.TEAL, K(b) * (1 - K(c - .1, .3)), 24); });
sc(CS(10, 2) - .25, cam([300, 440, 1.5], [[CS(10, 2) - .05, .9, W]]), function (t) { var u = t - CS(10, 2) + .25, c = chewC(u + .52), up = K(CS(10, 2) + .1, .3) * (.35 + .65 * c);
  return LF.strands({ c: c, m: creep(u), t: t }) + op(up, arw([[120, 206], [120, 256], [120, 302]], Q.RED, 11) + arw([[120, 646], [120, 594], [120, 548]], Q.RED, 11)) + lab(430, 268, 470, 90, "الفيلر بيطلع لفوق", Q.TEAL, K(CS(10, 2) + .35), 24); }, "in");
sc(CS(10, 3) - .2, cam(W, [[CS(10, 3) + .5, 1.1, [322, 330, 1.12]]]), function (t) { var a = CS(10, 3), u = t - a, k = ease((u - .1) / 1.55), v = clamp((u - .2) / 1.55);
  return LF.tube({ x: 24, y: 420, s: .98, squeeze: k, out: v, t: t }) + LF.lens(320, 214, 196, sec(330, 470, .66, { squeeze: k, gel: mixG(G0, G1, K(a + .25, 1.5)), t: t }) + arw([[178, 250], [214, 262], [246, 268]], Q.RED, 10, K(a + .1)) + arw([[470, 262], [430, 270], [398, 274]], Q.RED, 10, K(a + .1)) + arw([[326, 176], [318, 130], [306, 92]], Q.TEAL, 9, K(a + .6, .7))) + lab(318, 140, 520, 74, "بيطلع لفوق", Q.TEAL, K(a + .95), 22); });

// ══ line 11: the ultrasound: on the lip, inside, then 52 people ══
sc(CS(11) - .15, cam(W, [[CS(11, 1) - .55, .7, [352, 330, 2.0]]]), function (t) { var pr = LF.probeAt(t - CS(11) + .2); return face(290, 400, .78, { plump: .8, t: t }) + LF.scan({ x: 350 + pr[0] * .9, y: 330 + pr[1] * .25, rot: 36, k: .70 }); });
sc(CS(11, 1) - .1, cam(W, [[CS(11, 1) + .3, .8, [330, 560, 1.32]]]), function (t) { var a = CS(11, 1) - .1, T = t - a;
  return LF.lens(250, 232, 204, sec(262, 478, .68, { squeeze: .25, gel: G1, t: t }) + [0, 1, 2, 3, 4, 5].map(function (i) { var r = 26 + ((i * 50 + T * 130) % 290), v = Math.max(0, 1 - r / 320) * clamp((T * 420 - r) / 60), d = "M" + (330 - r * .80) + " " + (230 - r * .60) + "A" + r + " " + r + " 0 0 0 " + (330 - r * .80) + " " + (230 + r * .60); return CU.path(d, null, "#fff", 11, v * .8) + CU.path(d, null, "#0f7fc6", 6, v); }).join("")) + g(338, 231, .70, LF.probe({ cable: false, gelOver: true }), 90) + LF.screen(96, 486, 450, 252, op(K(a + .15, .5), g(0, -26, .75, LF.sono({ t: t }))), { arm: false }) + lab(330, 594, 500, 452, "الفيلر", Q.TEAL, K(a + .6)); }, "in");
sc(CS(11, 1) + 1.15, W, function (t) { var a = CS(11, 1) + 1.15, b = CS(11, 2), s = "", n = Math.floor(27 * clamp((t - b + .1) / .9));
  for (var i = 0; i < 52; i++) { var x = 66 + (i % 8) * 73, y = 148 + Math.floor(i / 8) * 84; if (i >= 48) x = 66 + (i - 48 + 2) * 73; var k = pop((t - a - .012 * i) * .9), on = i < n ? pop((t - b + .1 - i / 30) * 1.1) : 0; if (k > .01) s += g(x, y, (k * (1 + .22 * Math.sin(clamp(on) * Math.PI))).toFixed(3), LF.lipIcon(0, 0, .98 + .02 * Math.sin(t * 2.2 + i * .7), i < n)); }
  return s + chip(320, 56, n ? ar(n) + " من ٥٢" : "٥٢ واحد", n ? Q.RED : Q.INK, K(a + .2), 32) + chip(320, 746, "الأزرق = فيلر برّه مكانه", Q.TEAL, K(b + .25), 26); });

// ══ line 12: what it looks like from outside ══
function shadow(t) { var a = CS(12), k = K(a - .05, 1.2), R = 128 * pop((t - a + .1) * .9); return face(280, 400, 1.12, { plump: .55, shelf: K(a + .2, 1.2), t: t }) + (R > 4 ? LF.lens(500, 638, R, sec(508, 790, .46, { gel: mixG(G0, G1, k), t: t }), { from: [430, 318, 28] }) : ""); }
sc(CS(12) - .15, cam(W, [[CS(12, 1) - .35, 1.0, [262, 318, 1.62]]]), function (t) { return shadow(t) + lab(200, 302, 170, 196, "ضِل فوق الشفة", Q.BR, K(CS(12, 1) + .05), 15); });

// ══ line 13 and the first words of 14: the link in the bio, then back (version B only) ══
if (!A) { sc(CS(13), W, function (t) { return LINKHOOK.frame(paper() + shadow(t), t - CS(13), { phase: "in" }); });
  sc(CS(14), W, function (t) { return LINKHOOK.frame(paper() + lumpy(t), t - CS(14), { phase: "out" }); }); }

// ══ line 14: the third harm: hard lumps ══
function lumpK(t) { return K(CS(14, C3 + 1) - .15, .8); }
function lumpy(t, k0, o) { var k = k0 == null ? lumpK(t) : k0; return faceOn(262, 500, .94, Object.assign({ plump: .62 + .2 * k, t: t, bump: [{ x: 150, a: 14 * k, w: 90, up: 16 }][0] }, o), function () { return LF.lump(152, -114, 54, 40, k) + LF.lump(270, -216, 78, 60, clamp(k * 1.3 - .3)) + LF.lump(62, 152, 46, 32, clamp(k * 1.5 - .5)); }); }
// in A it opens on the very lips line 12 ended on (same place, same size), then pulls back
sc(CS(14, C3) - (A ? .15 : 0), cam(A ? [246.9, 431.2, 1.93] : W, (A ? [[CS(14, 0) - .05, .8, W]] : []).concat([[CS(14, C3 + 1) + .1, .95, [420, 340, 1.42]]])), function (t) { var b = CS(14, C3 + 1); return lumpy(t) + lab(516, 296, 470, 190, "كتلة ناشفة", Q.RED, K(b + .45), 20); });
badge(3, CS(14, C3) + (A ? .1 : .25), CS(15) - .15);

// ══ line 15: inside: the body's guards gather on the filler and wrap it, and outside it swells ══
sc(CS(15) - .15, cam([322, 392, 1.62], [[CS(15) + .1, 1.7, [322, 392, 1.28]], [CS(15, 2) - .3, 1.1, W]]), function (t) { var c1 = CS(15, 1), c2 = CS(15, 2), c3 = CS(15, 3), k = .06 + .34 * clamp((t - CS(15) - .1) / Math.max(1, c2 - CS(15))) + .6 * K(c2 - .15, Math.max(.8, c3 - c2 + .2)), wr = K(c3 - .05, Math.max(.8, CS(15, 4) - c3));
  return LF.immune({ t: t, k: k, wrap: wr }) + lab(322, 384, 322, 250, "الفيلر", Q.TEAL, K(CS(15) + .15) * (1 - K(c1 - .1, .3)), 18) + lab(494, 470, 478, 640, "خلايا المناعة", Q.PU, K(c2 + .15) * (1 - K(c3 + .1, .3)), 26) + lab(140, 196, 196, 66, "ألياف بتلفّ حواليه", Q.RED, K(c3 + .35), 25); }, "in");
sc(CS(15, 4) - .15, cam(W, [[CS(15, 4) + .3, .9, [372, 372, 1.14]]]), function (t) { var a = CS(15, 4), k = .55 + .45 * K(a - .05, .8), r = 118 * pop((t - a - .05) * .9); return lumpy(t, k * 1.25) + CU.spot(512, 300, 150, 130, "rose", .55 * k) + through(218, 596, r, .36, 322, 392, LF.immune({ t: t, k: 1, wrap: 1 }), [500, 312, 40]) + lab(512, 290, 452, 178, "ورم ناشف", Q.RED, K(a + .3), 20); });

// ══ line 16: months later ══
sc(CS(16) - .12, cam(W, [[CS(16) + .7, .9, [400, 330, 1.22]]]), function (t) { var a = CS(16), k = K(a + .75, .7); return lumpy(t, k * 1.1); });
hud(CS(16) - .12, CS(17) - .15, function (t) { return pages(130, 52, .84, -4, 3.62 * clamp((t - CS(16)) / 1.15), function (n) { return "الشهر " + ar(n + 1); }); });

// ══ line 17: the fourth is rare, but the worst ══
sc(CS(17) - .12, cam(W, [[CS(17, 1) - .15, 1.15, [352, 357.5, 9]]]), function (t) { var a = CS(17), b = CS(17, 1); return LF.rare({ t: t, k: K(a - .05, .8), red: pop((t - a - .3) * .8) }) + op(1 - K(b - .3, .3), lab(352, 380, 400, 520, "حوالي مرة من كل ٦ آلاف", Q.RED, K(a + .4), 27)); });
badge(4, CS(17) + .1, CS(17, 1) - .05, 320, 44);

// ══ line 18: the artery: the filler rides in and jams; the skin turns white, then blue, then dies ══
sc(CS(18) - .15, cam([406, 512, 1.45], [[CS(18, 1) - .1, 1.0, W]]), function (t) { var b = CS(18, 1), T1 = b - .12, w = K(b + .35, 1.0); return artery(t, T1, { isc: w }) + lab(392, 596, 330, 716, "الفيلر", Q.TEAL, K(CS(18) + .3) * (1 - K(T1 - .45, .25)), 17) + lab(388, 596, 470, 716, "الفيلر سدّ الشريان", Q.TEAL, K(b + .05), 24) + lab(210, 470, 190, 640, "مفيش دم", Q.RED, K(b + .45), 26) + lab(190, 58, 330, 196, "الجلد ابيضّ", Q.INK, K(b + .9), 26); }, "in");
// on the face: the same patch, stage by stage
sc(CS(18, 2) - .15, cam([330, 420, 1.12], [[CS(18, 3) - .2, 1.6, [366, 420, 1.26]]]), function (t) { var c = CS(18, 2), d = CS(18, 3), e = CS(18, 4), k = K(c - .1, .55) + K(d - .1, .8) + K(e, 1.2); return faceOn(150, 556, 1.28, { plump: .6, t: t }, function (F) { return LF.patch(k, { uo: F.g.uo }); }); });
hud(CS(18, 2) - .15, CS(19) - .15, function (t) { var n = [CS(18, 2), CS(18, 3), CS(18, 4) + .3]; return ["ابيضّ", "ازرقّ", "بيموت"].map(function (w, i) { return chip([528, 322, 112][i], 738, w, ["#8a8078", "#4a5f9a", "#4a1420"][i], K(n[i] - .02), 36) + (i ? arw([[[458, 734], [430, 734], [404, 734]], [[248, 734], [222, 734], [198, 734]]][i - 1], Q.RED, 8, K(n[i] - .1, .3)) : ""); }).join(""); });

// ══ line 19: in very few people it climbed to the eye's artery ══
var EU = function (t) { var a = CS(19), b = CS(19, 1); return .04 + .94 * Math.pow(clamp((t - a) / Math.max(1, b - a + .05)), .85); };
sc(CS(19) - .12, function () { var t = window.__t, p = LF.routeAt(EU(t)), k = K(CS(19) + .1, .7), z = lerp(1, 1.62, k); return [lerp(320, 250 + .84 * p[0], k), lerp(393, 560 + .84 * p[1] - 10, k), z]; }, function (t) { return faceOn(250, 560, .84, { plump: .55, t: t, eyes: true, hair: true, neck: true }, function () { return LF.route({ t: t, k: 1, gel: EU(t) }); }); });
sc(CS(19, 1) - .05, cam([380, 440, 1.35], [[CS(19, 1) + .15, 1.0, [262, 384, .98]]]), function (t) { var b = CS(19, 1), c = CS(19, 2), g0 = clamp((t - b + .1) / Math.max(.9, c - b - .35)), q = K(c - .3, .6); return g(262, 384, 1, LF.eyeHuman({ t: t, gel: .6 * (1 - Math.pow(1 - g0, 1.5)), dry: q, light: 1 - q })) + lab(516, 470, 470, 640, "شريان العين", Q.RED, K(b + .2), 25); }, "in");
sc(CS(19, 2) - .05, cam(W, [[CS(19, 2) + .1, 1.4, [320, 330, 1.3]]]), function (t) { var c = CS(19, 2); return LF.mirror({ x: 320, y: 262, s: 1.18 }, g(0, 34, .56, CU.face({ plump: .55, t: t, eyes: true, hair: true, neck: true }).svg)) + LF.sight(clamp((t - c - .05) / Math.max(.8, CS(20) - c - .25))); });

// ══ line 20: the three signs, then the emergency door ══
// a chart of open rings like the one at the eye doctor's; seen sharp, or doubled and blurred
function rings(k, t) { var s = '<rect x="-150" y="-150" width="300" height="300" fill="#fffdf6"/>', i, j; [[1, 62, -78], [2, 40, 8], [3, 26, 72], [4, 17, 118]].forEach(function (q, n) { for (i = 0; i < q[0]; i++) { var x = (i - (q[0] - 1) / 2) * q[1] * 2.1, a = [0, 0, 0, 90, 180, 0, 270, 90, 0, 180, 270, 0, 90][n * 3 + i], w = q[1] * .4, r = q[1] / 2 - w / 2 + q[1] * .1; s += '<g transform="translate(' + f(x) + " " + q[2] + ") rotate(" + a + ')"><path d="M' + f(r * Math.cos(.42)) + " " + f(r * Math.sin(.42)) + "A" + f(r) + " " + f(r) + " 0 1 1 " + f(r * Math.cos(.42)) + " " + f(-r * Math.sin(.42)) + '" fill="none" stroke="#1d1a18" stroke-width="' + f(w) + '"/></g>'; } });
  if (k < .02) return s; var d = 15 * k * (1 + .25 * Math.sin(t * 2.6)), e = 7 * k * Math.sin(t * 1.9); return '<rect x="-170" y="-170" width="340" height="340" fill="#fffdf6"/><g filter="url(#cu_b1)"><g opacity=".62" transform="translate(' + f(-d) + " " + f(-e) + ')">' + s + '</g><g opacity=".5" transform="translate(' + f(d) + " " + f(e) + ')">' + s + "</g></g>"; }
function painW(x, y, s, t) { var p = MOCAP.pose("coverNose", 1.7 + .25 * Math.sin(t * 1.3), ["relaxed", "relaxed"]), o = Object.assign({ x: x, y: y, s: s, lw: .62, outfit: WO, fineHair: true, breath: .5 + .5 * Math.sin(t * 3), face: { eyes: 0, brows: "worried", mouth: "pain" } }, p), h = PERSON.front(o).joints.head; touch(o, 1, [h[0] + 17 * s, h[1] + 18 * s], 1, 15); o.split = true; var P = PERSON.front(o), u = (t * 1.6) % 1, c = [h[0] + 13 * s, h[1] + 3 * s];   // the sore cheek glows under her hand, and the pain comes in waves
  return { svg: P.svg + CU.spot(c[0], c[1], 15 * s, 13 * s, "wine", .5 + .3 * Math.sin(t * 10)) + [0, .5].map(function (d) { var q = (u + d) % 1; return '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f((5 + 19 * q) * s) + '" fill="none" stroke="#c3203a" stroke-width="' + f((2.6 * (1 - q) + .5) * s) + '" opacity="' + f(.9 * (1 - q)) + '"/>'; }).join("") + (typeof P.arms === "string" ? P.arms : P.arms.join("")), h: h }; }
// the first sign fills the picture, then steps back to its place in the row when the second one comes
sc(CS(20) - .12, W, function (t) { var a = CS(20), q = [CS(20, 1), CS(20, 2), CS(20, 3)], Y = [138, 393, 648], k = K(q[1] - .42, .6), s = "", w = K(q[0] + .15, .5) + K(q[0] + .85, .8),
    R = [lerp(268, 112, k) * pop((t - a + .02) * .8), 112 * pop((t - q[1] + .12) * .9), 112 * pop((t - q[2] + .12) * .9)], X0 = lerp(320, 486, k), Y0 = lerp(330, Y[0], k), z = lerp(1.86, .92, k);
  if (R[1] > 4) { var P = painW(0, 0, 2.35, t); s += LF.lens(486, Y[1], R[1], '<rect x="340" y="260" width="300" height="290" fill="#e9dcc2"/>' + g(486 - P.h[0] - 8, Y[1] - P.h[1] - 20, 1, P.svg)); }
  if (R[2] > 4) s += LF.lens(486, Y[2], R[2], g(486, Y[2] - 8, .78, rings(K(q[2] + .15, .5), t)));
  if (R[0] > 4) s += LF.lens(X0, Y0, R[0], faceOn(X0 - 170 * z, Y0 + 104 * z, z, { plump: .6, t: t }, function (F) { return LF.patch(w, { uo: F.g.uo }); }));
  return s + g(lerp(320, 196, k), lerp(690, Y[0], k), lerp(1, .72, k).toFixed(3), chip(0, 0, "جلد ابيضّ أو ازرقّ", Q.INK, K(q[0] + .02), 42)) + [["وجع شديد", Q.RED], ["زغللة", Q.BLUE]].map(function (n, i) { return chip(196, Y[i + 1], n[0], n[1], K(q[i + 1] + .1), 40); }).join(""); });
sc(CS(20, 4) - .15, cam(W, [[CS(20, 4) + .45, 1.3, [320, 556, 1.9]]]), function (t) { var a = CS(20, 4); return LF.hospital({ t: t, open: K(a + .15, .9), txt: function (x, y, s, z, c) { return '<text x="' + x + '" y="' + f(y + z * .35) + '" text-anchor="middle" style="font:800 ' + z + "px 'Noto Sans Arabic';fill:" + c + '">' + s + "</text>"; } }); });

// ══ line 21: the enzyme that breaks it, the artery opens, and the clock ══
sc(CS(21) - .15, cam([190, 250, 1.35], [[CS(21) + .15, .9, W]]), function (t) { var a = CS(21), e = 1.1 * K(a + .3, Math.max(1.1, CS(21, 1) - a - .2)), bt = function (k) { return Math.max(0, Math.sin(t * 7 + k)); };
  function E(x, y0, s, q, i) { var k = K(a + .15 + i * .1, .7); return k <= 0 ? "" : op(k * 2, LF.enzyme(Object.assign({ x: lerp(150, x, k), y: lerp(250, y0, k), s: s, bite: bt(i), t: t + i }, q))); }
  return LF.lens(376, 470, 236, LF.net({ x: 376, y: 470, w: 500, h: 500, m: 5, r: 11, t: t, tied: .8, eaten: e > .02 ? [[92, -76, 104 * e], [-40, 20, 92 * e], [70, 120, 84 * e], [-130, -110, 60 * e], [-150, 110, 70 * e], [150, 30, 60 * e]] : [] }) + E(470, 380, 2.1, {}, 0) + E(330, 500, 2.2, {}, 1) + E(450, 600, 2.0, { flip: 1 }, 2) + E(236, 590, 1.7, { rot: 60 }, 3) + E(232, 372, 1.6, { rot: -40 }, 4)) + LF.vial({ x: 120, y: 168, s: 1.12, level: .72 - .1 * K(a, 2) }) + lab(150, 250, 170, 372, "الإنزيم", Q.BLUE, K(a + .15) * (1 - K(a + .8, .3)), 20); });
sc(CS(21, 1) - .2, cam([404, 506, 1.4], [[CS(21, 1) + .45, 1.0, W]]), function (t) { var b = CS(21, 1), d = clamp((t - b + .2) / 1.15), op2 = K(b + .45, .8); return LF.arteryBlock({ t: t, x: 476, hold: 1 - K(b + .1, .4), dis: d, flow: 1.2 + Math.max(0, t - b - .3) * K(b + .3, .6), drain: 700 * (1 - op2), dry: 1 - op2, isc: 1.6 * (1 - K(b + .6, 1.0)) }) + chip(320, 742, "الدم رجع", Q.GR, K(b + .7), 32); }, "in");
sc(CS(21, 2) - .12, W, function (t) { var a = CS(21, 2), h = clamp((t - a) / 1.5); return faceOn(300, 616, .92, { plump: .6, t: t }, function (F) { return LF.patch(.7 + 2.1 * h, { uo: F.g.uo }); }) + LF.clock({ x: 196, y: 190, s: 1.02, h: 10 + 6 * ease(h) }) + chip(478, 190, "كل ساعة بتفرق", Q.RED, K(a + .25), 32); });

// ══ line 22: all four again, then who should do it ══
sc(CS(22) - .12, W, function (t) { var a = CS(22), b = CS(22, 1), c = CS(22, 2), d = CS(22, 3); return four(t, [K(a), K(a + .1), K(a + .2), K(a + .3)], [K(b), K(b + .55), K(c + .05), K(d + .1)]); });
var DOC = function (t) { var s = 2.15, bed = 640, P = womanFlat({ x: 112, y: bed - 31 * s, s: s, lw: .62, eyes: .9, colors: { shirt: "#e6b7ae", shirtD: "#c38e85", pants: "#5a6b80", pantsD: "#435266", socks: "#f1efe8" } }), H = P.joints.head, pr = LF.probeAt(t - CS(22, 4) + .4), tip = [H[0] - 14 * s + pr[0] * .10, H[1] - 26.5 * s + pr[1] * .03];
  // the doctor stands behind the bed, his gloved hand on the probe, his eyes on the screen (the machine: LF.cart, off a real one)
  var D = PERSON.front({ x: 176, y: bed + 40, s: 2.2, lw: .66, breath: (Math.sin(t * 1.7) + 1) / 2, legs: "stand", outfit: { base: "doctor", steth: true, colors: { gloves: "#7cc0ea" } }, lean: 5, head: { tilt: 4, turn: .85, nod: .12 + .04 * Math.sin(t * 2.1) }, face: { eyes: .9, look: [1, -.5], brows: "neutral", mouth: "neutral", glasses: true }, arms: [{ rel: [-26, 70], bend: 1, hand: "relaxed" }, { to: [tip[0] - 40, tip[1] - 62], elTo: [tip[0] - 134, tip[1] - 14], hand: "fist", rot: -6 }] });
  var a = 9 * Math.PI / 180, top = [tip[0] + .36 * 318 * Math.sin(a), tip[1] - .36 * 318 * Math.cos(a)], ld = "M" + top[0] + " " + top[1] + "C" + (top[0] + 6) + " " + (top[1] - 34) + " " + (top[0] + 44) + " " + (top[1] - 40) + " " + (top[0] + 62) + " " + (top[1] + 6) + "C" + (top[0] + 84) + " " + (top[1] + 70) + " " + (top[0] + 70) + " " + (bed - 40) + " " + (top[0] + 40) + " " + bed, hx = H[0], fold = [[60, 6], [128, 10], [236, 7], [330, 11], [420, 8], [548, 10]];
  return LF.cart({ x: 96, y: 6, s: 1.3, lw: .8, pic: '<g transform="scale(.21)">' + LF.sono({ t: t }) + "</g>" }) + LF.lead(ld, 6) + g(tip[0], tip[1], .36, LF.probe({ cable: false }), 9) + D.svg
    + CU.part([[hx - 92, bed + 8], [hx - 84, bed - 8], [hx - 48, bed - 19], [hx - 6, bed - 20], [hx + 30, bed - 32], [hx + 62, bed - 40], [hx + 88, bed - 32], [hx + 98, bed - 8], [hx + 90, bed + 10], [hx, bed + 14]], { fill: "#f8fafb", dark: "#8ea2b1", light: "#fff", rim: 13, sw: 1.8, fo: [[[[hx + 40, bed - 24], [hx + 58, bed - 16], [hx + 80, bed - 14]], 4, .5], [[[hx - 70, bed - 6], [hx - 40, bed - 8], [hx - 10, bed - 4]], 3, .4]], line: "#8ea2b1" })
    + CU.part(LF.poly([[-20, bed, 14], [660, bed, 14], [660, bed + 48, 14], [-20, bed + 48, 14]]), { fill: "#8fbfcb", dark: "#2f5f6d", light: "#e6f7fb", rim: 13, sw: 2, over: CU.path("M-20 " + (bed + 40) + "H660", null, "#3f7382", 1.6, .8) + CU.path("M-20 " + (bed + 42) + "H660", null, "#dff4f9", 1.4, .8) })
    + [40, 556].map(function (x) { return CU.part("M" + x + " " + (bed + 48) + "H" + (x + 26) + "V" + (bed + 170) + "H" + x + "Z", { fill: "#cfd8df", dark: "#4d5b67", light: "#fff", rim: 7, sw: 2 }); }).join("") + P.svg
    + CU.part("M-20 " + (bed + 3) + "C50 " + (bed + 8) + " 92 " + (bed + 7) + " 122 " + (bed - 1) + "C150 " + (bed - 9) + " 200 " + (bed - 13) + " 260 " + (bed - 12) + "C330 " + (bed - 11) + " 400 " + (bed - 6) + " 470 " + (bed - 3) + "S570 " + (bed + 2) + " 606 " + (bed + 1) + "L608 " + (bed + 30) + "C560 " + (bed + 36) + " 520 " + (bed + 27) + " 470 " + (bed + 32) + "S380 " + (bed + 35) + " 320 " + (bed + 29) + "S200 " + (bed + 36) + " 140 " + (bed + 31) + "S40 " + (bed + 34) + " -20 " + (bed + 30) + "Z", { fill: "#f6f8f9", dark: "#93a5b2", light: "#fff", rim: 7, sw: 1.8, line: "#93a5b2", fo: fold.map(function (q) { return [[[q[0], bed + q[1]], [q[0] + 7, bed + q[1] + 10], [q[0] + 4, bed + 32]], 3.4, .55]; }) }); };
sc(CS(22, 4) - .15, cam(W, [[CS(22, 4) + .3, 2.6, [304, 384, 1.09]]]), function (t) { var b = CS(22, 5), k = pop((t - b + .1) * .8); return DOC(t) + (k > .02 ? LF.vial({ x: 98, y: 172, s: (.98 * k).toFixed(3) }) + chip(262, 60, "الإنزيم جاهز عنده", Q.BLUE, K(b + .25), 22) : ""); });

// ══ line 23: the strangest: a cold ══
sc(CS(23) - .15, cam(W, [[CS(23, 1) - .7, .9, [322, 330, 1.6]]]), function (t) { var a = CS(23); return coughW(322, 830, 3.1, .45 + (t - a + .15)).svg; });
sc(CS(23, 1) - .15, cam([322, 392, 1.45], [[CS(23, 1) - .1, 1.2, W]]), function (t) { var b = CS(23, 1); return LF.immune({ t: t, k: 1, wrap: .5, mad: K(b, .6) }) + lab(322, 384, 322, 250, "الفيلر", Q.TEAL, K(b + .05), 24) + lab(494, 470, 460, 650, "المناعة صحيت", Q.RED, K(b + .35), 28); }, "in");
sc(CS(23, 1) + 1.15, cam(W, [[CS(23, 1) + 1.4, 1.2, [306, 400, 1.22]]]), function (t) { var a = CS(23, 1) + 1.15, k = K(a + .05, 1.1); return faceOn(300, 470, .98, { plump: .5 + .5 * k, t: t, bump: { x: 0, a: 26 * k, w: 150, up: 22 } }) + CU.spot(300, 480, 270, 130, "rose", .5 * k) + lab(330, 440, 470, 250, "الفيلر ورم", Q.RED, K(a + .5), 26); });
hud(CS(23, 2) - .25, CS(24) + .4, function (t) { var c = CS(23, 2); return pages(126, lerp(-330, 44, K(c - .25, .45)), .78, -5, 4.62 * clamp((t - c + .1) / 1.2), function (n) { return "الشهر " + ar(n + 1); }); });

// ══ the summary card's picture: the four harms in a row, numbered like the list under it ══
function num(n, x, y, k) { k = pop(k); return k <= 0 ? "" : g(x, y, k.toFixed(3), '<circle r="17" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4"/><text y="7" text-anchor="middle" style="font:800 21px \'Noto Sans Arabic\';fill:#bd552f">' + ar(n) + "</text>"); }
SCENE.outro = function (svg, u, t) { window.__t = t; CLIPN = 0; return paper() + [522, 374, 226, 78].map(function (x, i) { var e = pop((u - .2 - i * .14) * .9); return e <= .02 ? "" : harmIn(i, x, 146, 66 * e, t) + num(i + 1, x + 48, 92, u - .4 - i * .14); }).join(""); };
