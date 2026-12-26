window.CHUNKS = [[0.0, 0.3658, 0.7383], [0.0, 0.6207], [0.0, 0.5703], [0.0, 0.5625], [0.0, 0.4882], [0.0, 0.5517], [0.0, 0.4265, 0.7762], [0.0, 0.2917], [0.0, 0.4354, 0.7085], [0.0, 0.4737], [0.0, 0.3784, 0.5266, 0.6989, 0.7992], [0.0, 0.3193, 0.6975], [0.0, 0.3048, 0.7851], [0.0, 0.3913], [0.0, 0.5983], [0.0, 0.2265, 0.5235], [0.0, 0.6416], [0.0, 0.4643], [0.0, 0.2227, 0.472, 0.6795, 0.8287], [0.0, 0.2152, 0.6492, 0.8143], [0.0, 0.3755, 0.7282], [0.0, 0.3209, 0.5894], [0.0, 0.2146, 0.6667], [0.0, 0.3163, 0.6058, 0.8589], [0.0, 0.2215, 0.3554, 0.4157, 0.7266], [0.0, 0.2219, 0.5944], [0.0, 0.2286, 0.4541, 0.6798, 0.8552], [0.0, 0.4167], [0.0, 0.6304]];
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

// ── «الشغل اللي مابيتشافش» («الحِمل الذهني») — shots. Drawings: body.js, brain.js, things.js (ML.*, from real photos and Gray's plates,
// ../refs/SOURCES.md), approved on ../review-drawings.jpg. People: person kit + measured movements (mocap clips).
// The rule of this episode: after a body moves, the camera flies in through that place and the inside is shown working (dive()).
(function () {
var L = ML, Z = KH, E = L.E, R = L.R, D = L.D, ln = L.ln, op = L.op, X = L.T, sm = L.sm, W = [320, 393, 1], T0 = 0, rnd_ = Z.rnd;
var Q = { RED: "#c3203a", TEAL: "#4f8a7a", BLUE: "#3d6a8c", OR: "#bd552f", BR: "#7a5233", INK: "#2a2016", GOLD: "#9a7a1a", GR: "#3f7a4e" }, NC = ["#ffdf6b", "#ffb9a8", "#b9e0c4", "#bcd9f0", "#ffdf6b", "#ffb9a8"];
(function () { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS + SM.DEFS + ML.DEFS; document.body.insertBefore(s, document.body.firstChild); })();
autoShade = function () { };   // the drawings carry their own shading (approved on the review sheet)
// time inside the script: CS(line, chunk) = when a caption chunk starts; KK = 0→1 from there; TT = seconds since
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((T0 - CS(l, c) - (dl || 0)) / (len || .4)); }
function TT(l, c) { return Math.max(0, T0 - CS(l, c)); }
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = ease((window.__t - CS(q[0], q[1]) - q[2]) / q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { T0 = t; return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function fd(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function pp(k, x, y, s) { k = pop(clamp(k)); return k <= 0 ? "" : k === 1 ? s : G("translate(" + f(x) + " " + f(y) + ") scale(" + k.toFixed(3) + ") translate(" + f(-x) + " " + f(-y) + ")", s); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" text-anchor="middle" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { sz = sz || 24; return pp(k == null ? 1 : k, x, y, bx(x, y, sz, txt, col, txt.length * sz * .6 + 32)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 28, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), d = "M" + f(px) + " " + f(py) + " L" + f(lerp(px, ax, a)) + " " + f(lerp(py, ly, a));
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/>' + E(px, py, 5, 5, "#2a2016", 0, ' stroke="#fff" stroke-width="1.6"') + fd(b, bx(lx, ly, sz, txt, col, w)); }
function xmark(x, y, s, k) { return pp(k, x, y, G("translate(" + f(x) + " " + f(y) + ") scale(" + s + ")", '<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#c3203a" stroke-width="10" stroke-linecap="round"/>')); }
function bubble(x, y, w, h, tx, ty, lines, k) { return pp(k, tx, ty, D("M" + (x - w / 2 + 18) + " " + (y - h / 2) + " H" + (x + w / 2 - 18) + " Q" + (x + w / 2) + " " + (y - h / 2) + " " + (x + w / 2) + " " + (y - h / 2 + 18) + " V" + (y + h / 2 - 18) + " Q" + (x + w / 2) + " " + (y + h / 2) + " " + (x + w / 2 - 18) + " " + (y + h / 2) + " H" + (x - w / 2 + 74) + " L" + tx + " " + ty + " L" + (x - w / 2 + 40) + " " + (y + h / 2) + " H" + (x - w / 2 + 18) + " Q" + (x - w / 2) + " " + (y + h / 2) + " " + (x - w / 2) + " " + (y + h / 2 - 18) + " V" + (y - h / 2 + 18) + " Q" + (x - w / 2) + " " + (y - h / 2) + " " + (x - w / 2 + 18) + " " + (y - h / 2) + "Z", "#fffdf6", 2.6) + lines.map(function (q, i) { return X(x, y + 9 + (i - (lines.length - 1) / 2) * 36, 26, q, Q.INK); }).join("")); }
function lens(k, px, py, cx, cy, r, inner, bg) { return pp(k, px, py, L.zoom(px, py, cx, cy, r, inner, bg)); }
// the camera goes in through (fx, fy) of the outside A, and the inside B opens from there: k = 0 → 1
function dive(k, A, fx, fy, B) { k = clamp(k); if (k <= 0) return A(); if (k >= 1) return B(); var e = ease(k), z = Math.exp(e * 1.75), q = sm(.42, .92, k); return (q < 1 ? Z.G("translate(" + f(fx + (320 - fx) * e) + " " + f(fy + (393 - fy) * e) + ") scale(" + z.toFixed(3) + ") translate(" + f(-fx) + " " + f(-fy) + ")", A()) : "") + (q > 0 ? fd(q, paper() + B()) : ""); }
// each card gets its own ids: a clip that lives in a hidden card would clip everything away (Chrome takes the first element with the id)
function own(s, tag) { var ids = {}; s.replace(/ id="([^"]+)"/g, function (_, i) { ids[i] = 1; }); return s.replace(/( id="|url\(#)([^")]+)/g, function (m, a, i) { return ids[i] ? a + i + tag : m; }); }
function loop(name, t) { return t % (MOCAP.clip(name).dur + .3); }

// ── the drawings of the review sheet, as functions of time ──
var MAN = { base: "casual", colors: { shirt: "#5a7f9a", shirtD: "#41627a", hair: "#2f2620" } }, WIFE = { base: "womanCasual", loose: true, colors: { shirt: "#b86a5e", shirtD: "#8f4b41", hair: "#3b2519", hairL: "#7a5238" } };
function side(o) { var a = PERSON.side(o), b = PERSON.side(Object.assign({}, o, { arms: [o.arms[1], o.arms[0]] })); return { svg: a.svg, j: a.joints, near: a.joints.wrist, far: b.joints.wrist, el: a.joints.elbow }; }
function ins(x, y, w, h, inner) { return Z.G("translate(5 7)", R(x, y, w, h, "#1a130c", 0, op(.35) + ' filter="url(#mlb4)"', 14)) + '<clipPath id="in' + x + y + w + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14"/></clipPath><g clip-path="url(#in' + x + y + w + ')">' + R(x, y, w, h, "#eee5d0", 0) + inner + "</g>" + R(x, y, w, h, "none", 0, ' stroke="#c3203a" stroke-width="5"', 14); }
function blur(g, b) { return '<g filter="url(#mlb' + (b || 4) + ')">' + g + "</g>"; }
function lamp(c) { return R(0, 0, 640, 786, c || "#f6ead2", 0); }
function washing(t, o) { o = o || {}; var g = L.tiles(0, 0, 640, 600, 104, 48) + R(0, 0, 640, 600, "#f2c98a", 0, op(.13)) + R(0, 628, 264, 160, "url(#mtCab)", 2.4) + R(20, 646, 220, 150, "none", 0, ' stroke="#5a1f0f" stroke-width="4"');
  g += L.D("M330 0 H640 V118 H330Z", "url(#mtCab)", 2.6) + [[334, 150], [488, 150]].map(function (c) { return R(c[0] + 8, 6, 138, 100, "none", 0, ' stroke="#5a1f0f" stroke-width="4"') + ln("M" + (c[0] + 11) + " 103 V9 H" + (c[0] + 143), "#d98a62", 2, op(.8)) + R(c[0] + 40, 84, 74, 12, "url(#smSteelY)", 1.8, "", 5); }).join("") + R(330, 118, 310, 9, "#3b160b", 0, op(.4)) + ln("M484 0 V118", Q.INK, 3);
  g += L.wood(0, 566, 640, 62, 5) + ln("M0 566 H640", Q.INK, 2.4) + R(0, 566, 640, 10, "#fff", 0, op(.2));
  g += L.holder(608, 588, .95) + L.plate(392, 520, 92, 62, -16, "p", 1) + L.plate(424, 532, 84, 56, 6, "g", 1) + L.bowl(500, 548, .82) + L.mug(334, 556, .8, { drip: 1 });
  g += R(262, 628, 378, 170, "url(#mtCab)", 0) + R(262, 628, 378, 170, "url(#mtCabX)", 0) + ln("M262 628 V786", Q.INK, 3) + R(268, 622, 372, 14, "url(#smSteelY)", 2.2) + L.D("M296 636 H586 L572 740 Q570 756 552 756 H330 Q312 756 310 740Z", "url(#mtBasin)", 2.6) + L.clip("M296 636 H586 L572 740 Q570 756 552 756 H330 Q312 756 310 740Z", R(290, 662, 300, 100, "#a9cfe0", 0, op(.75)) + L.plate(410, 726, 78, 24, -8, "w") + L.plate(430, 712, 72, 22, 6, "p") + L.mug(520, 712, .8, { rot: 38 }) + ln("M312 640 L324 744", "#fff", 6, op(.7)));
  var sp = L.tap(566, 600, 1.12, { len: 150 }), hx = 150, hy = 668, s = 2.42, p = side(Object.assign({ x: hx, y: hy, s: s, outfit: MAN, breath: .4 + .3 * Math.sin(t * 1.6), face: { mouth: "neutral", look: [.4, .6] } }, MOCAP.pose("washDish", t, ["hold", "hold"])));
  p.far = [Math.max(p.far[0], 0), p.far[1]]; var q = [p.near[0] + 34, p.near[1] + 10], pl = [(p.far[0] + p.near[0]) / 2 + 48, (p.far[1] + p.near[1]) / 2 + 4];
  g += sp + L.suds(442, 668, 290, 46, 74, 4) + Z.G("translate(" + pl[0].toFixed(1) + " " + pl[1].toFixed(1) + ")", L.plate(8, 0, 104, 80, -24, "w", 1)) + L.sponge(q[0] + 14, q[1] - 8, .62, { k: .7, rot: -24 }) + p.svg + L.suds(q[0] + 62, q[1] + 2, 34, 18, 9, 9) + L.suds(pl[0] + 78, pl[1] - 6, 46, 22, 10, 19);
  return { svg: g, p: p }; }
function landing() { return cache3("land", function () { var g = R(0, 0, 640, 786, "#e6d3ae", 0) + R(0, 330, 640, 330, "#b98d5b", 0, op(.5)) + ln("M0 330 H640", "#8f6840", 4), i; for (i = 0; i < 90; i++) g += ln("M" + (rn(i) * 640).toFixed(0) + " " + (rn(i * 3) * 640).toFixed(0) + " q8 5 18 1", "#a08053", 1.4, op(.35));
  g += R(40, 70, 214, 592, "#4a2714", 2.6) + R(54, 84, 186, 578, "url(#mtCab)", 2.2) + R(54, 84, 186, 578, "url(#mtCabX)", 0) + [[76, 110, 62, 150], [156, 110, 62, 150], [76, 290, 62, 130], [156, 290, 62, 130], [76, 450, 62, 180], [156, 450, 62, 180]].map(function (q) { return R(q[0], q[1], q[2], q[3], "#7a2f19", 2, "", 4) + ln("M" + (q[0] + 4) + " " + (q[1] + q[3] - 4) + " V" + (q[1] + 4) + " H" + (q[0] + q[2] - 4), "#e09a70", 2.4, op(.8)) + ln("M" + (q[0] + 5) + " " + (q[1] + q[3] - 3) + " H" + (q[0] + q[2] - 3) + " V" + (q[1] + 6), "#3b160b", 2.4, op(.7)); }).join("") + E(147, 96, 6, 6, "url(#mtGold)", 1.4) + R(126, 268, 42, 20, "url(#mtGold)", 1.6, "", 3) + X(147, 284, 16, "٧") + E(228, 400, 8, 8, "url(#mtGold)", 1.8);
  for (i = 0; i < 5; i++) g += R(470 + i * 40, 612 - i * 62, 200, 62, i % 2 ? "#d8cdb6" : "#e4dac5", 2.2) + R(462 + i * 40, 606 - i * 62, 210, 12, "#f4eddd", 1.8) + ln("M" + (474 + i * 40) + " " + (624 - i * 62) + " H640", "#8d8069", 2, op(.5)); for (i = 0; i < 6; i++) g += ln("M" + (482 + i * 40) + " " + (606 - i * 62) + " v-150", Q.INK, 6) + ln("M" + (482 + i * 40) + " " + (606 - i * 62) + " v-150", "#5b6a72", 3.4); g += ln("M466 470 L700 108", Q.INK, 17) + ln("M466 470 L700 108", "#8a4a26", 13) + ln("M464 466 L698 104", "#d99a6a", 3);
  g += R(0, 660, 640, 126, "#c9bfa8", 0); for (i = 0; i < 9; i++) for (var j = 0; j < 3; j++) g += L.D("M" + (i * 90 - 40 - j * 20) + " " + (662 + j * 42) + " h88 l-20 41 h-90Z", (i + j) % 2 ? "#d9d0bb" : "#b7ab91", 1, op(.9)); return g + ln("M0 660 H640", Q.INK, 2.6); }); }
var C3 = window.__c3 || (window.__c3 = {}); function cache3(k, fn) { return C3[k] || (C3[k] = fn()); } function rn(i) { return Z.rnd(i); }
function lifting(t, x, s) { var o = Object.assign({ x: x, s: s, outfit: MAN, breath: .5, face: { brows: "worried", mouth: "tight", eyes: .8 } }, MOCAP.pose("liftBag", t, ["fist", "fist"])), k = sm(.75, 1.5, t); o.y = 0; o.y = PERSON.sideHipY(o, 716); var p = side(o), GT = 1.25, kn = function (q) { return [(q.near[0] + q.far[0]) / 2 + 18, (q.near[1] + q.far[1]) / 2 + 36]; }, at = function (tt) { var z = Object.assign({}, o, MOCAP.pose("liftBag", tt, ["fist", "fist"])); z.y = 0; z.y = PERSON.sideHipY(z, 716); return kn(side(z)); }, g0 = at(GT), gk = kn(p), w = t < GT ? g0 : [gk[0], Math.min(gk[1], g0[1])], bs = (726 - g0[1]) / 240;   // the bag stands on the floor until the hands close on it, then it goes up with them
  return { p: p, svg: p.svg, bag: L.bag(w[0], w[1], bs, { k: t < GT ? 0 : .5 * k, shadow: false }), w: [w[0] - 6, w[1] - 30], k: k }; }
function kitchen() { return cache3("kit", function () { return L.tiles(0, 0, 640, 480, 88, 42) + R(0, 0, 640, 480, "#f2c98a", 0, op(.16)) + L.D("M0 0 H640 V110 H0Z", "url(#mtCab)", 2.6) + [0, 160, 320, 480].map(function (c) { return R(c + 12, 8, 136, 90, "none", 0, ' stroke="#5a1f0f" stroke-width="4"') + R(c + 44, 78, 72, 11, "url(#smSteelY)", 1.8, "", 5); }).join("") + L.wood(0, 470, 640, 44, 8) + R(0, 514, 640, 280, "url(#mtCab)", 2.4) + [0, 160, 320, 480].map(function (c) { return R(c + 12, 530, 136, 250, "none", 0, ' stroke="#5a1f0f" stroke-width="4"'); }).join("") + L.pan(100, 440, .9) + L.bowl(560, 436, .9) + L.mug(480, 440, .8); }); }
function wife(x, y, s, clip, t, hands, face) { var p = MOCAP.pose(clip, t, hands); var o = Object.assign({ x: x, y: y, s: s, outfit: WIFE, fineHair: true, breath: .5 + .3 * Math.sin(T0 * 1.5), face: Object.assign({ eyes: .72, brows: "worried", mouth: "sad", look: [0, .3] }, face || {}) }, p);
  if (clip === "foreheadHand") { var k = sm(.5, 1.3, t), h = PERSON.front(o).joints; touch(o, 1, [h.head[0] + 9 * s, h.head[1] - 21 * s], k, 15); }   // the palm lands on the forehead itself, whatever the kit's proportions
  return PERSON.front(o); }
function touch(o, arm, pt, k, len) { var J = PERSON.front(o).joints, a = o.arms[arm], s = o.s || 1, b = (a.rot || 0) * Math.PI / 180, ex = (pt[0] - Math.cos(b) * len * s - J.wr[arm][0]) / s * k, ey = (pt[1] - Math.sin(b) * len * s - J.wr[arm][1]) / s * k; if (k > .3) a.front = true; a.rel = [a.rel[0] + ex, a.rel[1] + ey]; if (a.elRel) a.elRel = [a.elRel[0] + ex * .3, a.elRel[1] + ey * .3]; }
var NT = [["اللبن", "خلص"], ["الدكتور", "الحد"], ["المصاريف"], ["عيد", "ميلاد"], ["الغسيل"], ["الواجب"]];
function booking(x, y, s, t) { var p = MOCAP.pose("phoneFile", t, ["hold", "relaxed"]), o = Object.assign({ x: x, y: y, s: s, outfit: MAN, breath: .5, face: { mouth: true ? (Math.sin(T0 * 11) > 0 ? "smile" : "open") : "smile", look: [.2, .3] } }, p), h = PERSON.front(o).joints.head; touch(o, 0, [h[0] - 37 * s, h[1] + 9 * s], 1, 15); o.arms[0].rot = -72; var m = PERSON.front(o), w = m.joints.wr[0];
  var ph = Z.G("translate(" + (h[0] - 33 * s).toFixed(1) + " " + (h[1] + 6 * s).toFixed(1) + ") rotate(9)", R(-5 * s, -22 * s, 10 * s, 42 * s, "url(#khglass)", 2.4, "", 8) + ln("M" + (-2.6 * s) + " " + (-17 * s) + " V" + 15 * s, "#8b95a8", 2.6) + E(1.5 * s, -17 * s, 1.6 * s, 1.6 * s, "#3d6a8c", 1));
  return { svg: m.svg + ph + '<clipPath id="hw"><circle cx="' + w[0] + '" cy="' + (w[1] + 4 * s) + '" r="' + 17 * s + '"/></clipPath><g clip-path="url(#hw)">' + m.svg + "</g>", j: m.joints }; }
function holds(x, y, s, o, lab1) { var by = y - 62 * s, mk = function (d) { return PERSON.front(Object.assign({ x: x, y: y, s: s, breath: .5 + .3 * Math.sin(T0 * 1.5 + x), face: { mouth: "smile" }, arms: [{ to: [x - 31 * s + d, by + 26 * s], hand: "hold", rot: -14, front: true }, { to: [x + 31 * s - d, by + 30 * s], hand: "hold", rot: 194, front: true }] }, o)).svg; }, n = function (q) { return q.replace(/ey\d+/g, "ey"); }, p = mk(0), a = n(p), b = n(mk(4)), i = 0; while (a[i] === b[i] && i < a.length) i++; var j = a.lastIndexOf("<", i), g = p.match(/<g [^>]*pvol[^>]*>/);   // the arms in front are drawn last: they go over the file as well
  return p + L.binder(x + 2, by, .29 * s, [lab1]) + (g ? g[0] : "<g>") + a.slice(j); }
function heart(x, y, s, k) { var d = "M0 26 C-44 -6 -32 -44 -8 -32 C-3 -29 0 -24 0 -20 C0 -24 3 -29 8 -32 C32 -44 44 -6 0 26Z"; return Z.place(x, y, s, L.D(d, "#f1e6da", 2.4) + L.clip(d, R(-50, 26 - 66 * k, 100, 80, "#d8323f", 0)) + L.D(d, "url(#khv)", 0) + L.D(d, "none", 2.4)); }
function iceberg(k1, k2) { var w = "M0 330 C80 316 160 342 240 330 S400 318 480 332 S600 326 640 330 V786 H0Z", i, g = R(0, 0, 640, 786, "#dcebf0", 0); g += L.D("M320 86 L356 120 L392 128 L420 184 L462 222 L500 330 H156 L188 250 L226 214 L250 150 L288 128Z", "#fdfefe", 2.6) + L.D("M320 86 L332 160 L300 210 L322 330 H156 L188 250 L226 214 L250 150 L288 128Z", "#cfe2ea", 0) + L.D("M392 128 L380 200 L410 260 L400 330 H500 L462 222 L420 184Z", "#9fc0ce", 0, op(.8)) + ln("M320 86 L332 160 L300 210 L322 330 M332 160 L380 200 L410 260 M250 150 L262 230 L236 330", "#6f94a5", 2, op(.8));
  g += R(0, 330, 640, 456, "#2f7296", 0) + L.D("M120 330 H540 L584 430 L556 540 L486 640 L404 736 L330 764 L236 716 L150 610 L84 480Z", "#8fc4d8", 2.6) + L.D("M120 330 H300 L262 470 L306 610 L330 764 L236 716 L150 610 L84 480Z", "#c4e4ee", 0, op(.8)) + L.D("M540 330 L584 430 L556 540 L486 640 L404 736 L330 764 L420 600 L470 440Z", "#3f83a3", 0, op(.7)) + ln("M300 330 L262 470 L306 610 L330 764 M470 440 L420 600 L330 764 M262 470 L470 440 M306 610 L420 600", "#e9f7fb", 2, op(.6)) + R(0, 330, 640, 456, "#17506f", 0, op(.22)) + L.D("M0 330 C80 316 160 342 240 330 S400 318 480 332 S600 326 640 330 V346 C600 340 520 350 480 346 S320 334 240 346 S80 332 0 346Z", "#fff", 0, op(.75));
  g += L.plate(300, 262, 58, 32, -10, "w") + L.sponge(372, 268, .5, { k: .4, rot: 12 }) + L.brain(326, 520, .84, { lit: 1 }) + chip(530, 196, "شغل الإيد", Q.BLUE, k1) + chip(328, 712, "الحِمل الذهني", Q.RED, k2, 28); return g; }
// ── the insides, each with its own clock u (seconds since the inside opened) and the person's movement in a small window ──
function shopper(t, o) { o = o || {}; var ph = t * .75, q = Object.assign({ x: 190, s: 1.72, outfit: MAN, breath: .4, face: { mouth: "neutral" } }, MOCAP.walk("walk", ph, { amp: .8, hands: ["fist", "fist"] })); q.arms = q.arms.map(function (a) { return { sh: a.sh * .25 + 3, el: 6, hand: "fist" }; }); q.y = 0; q.y = PERSON.sideHipY(q, 742); var p = side(q), sw = 5 * Math.sin(ph * 6.28);
  return { p: p, svg: landing() + E(200, 748, 130, 12, "#1a130c", 0, op(.35) + ' filter="url(#mlb4)"') + L.shop(p.far[0] + 6, p.far[1] + 18, .92, { rot: -sw, col: "#e08a8a" }) + p.svg + L.shop(p.near[0] + 2, p.near[1] + 18, 1.05, { milk: 1, rot: sw }) }; }
function lift(t) { var a = lifting(t, 236, 2.05); return landing() + E(a.w[0] + 6, 722, 100, 13, "#1a130c", 0, op(.4) + ' filter="url(#mlb4)"') + E(260, 724, 130, 12, "#1a130c", 0, op(.35) + ' filter="url(#mlb4)"') + a.svg + a.bag; }
var WARM = R(-60, -60, 760, 906, "#f7ecd6", 0, op(.6));
function inArm(u, win, o) { o = o || {}; return WARM + L.arm(778, -330, 1.42, { k: .5 - .5 * Math.cos(u * 3.6 + .4), rot: 42, sponge: o.sponge }) + win + lab(536, 158, 372, 92, "عضلات الدراع", Q.RED, (u - .1) / .4) + lab(338, 440, 190, 372, "الأوتار", Q.BR, (u - .3) / .4) + (o.all ? lab(474, 478, 556, 566, "الشريان", Q.RED, (u - .7) / .4) + lab(484, 327, 316, 208, "العصب", Q.GOLD, (u - .5) / .4) : ""); }
function inBack(u, win, o) { o = o || {}; return WARM + L.back(6, 6, .785, { k: sm(.1, .8, u) * (.86 + .14 * Math.sin(u * 5)) }) + win + lab(388, 262, 498, 92, "عضلة الكتف والرقبة", Q.RED, (u - .15) / .4) + lab(320, 668, 130, 702, "الفقرات بتتضغط", Q.OR, (u - .35) / .4); }
function cloud(t) { return [[92, 210, -8], [548, 200, 7], [84, 370, 6], [560, 352, -7], [98, 540, -4], [556, 520, 8]].map(function (q, i) { return pp((t - .5 - i * .16) / .35, q[0], q[1], L.note(q[0], q[1] + 7 * Math.sin(t * 1.4 + i * 1.3), .98, NT[i], q[2] + 2 * Math.sin(t + i), NC[i])); }).join(""); }
function herself(t, u) { return blur(kitchen(), 2) + R(0, 0, 640, 786, "#f7ecd6", 0, op(.3)) + wife(320, 850, 3.1, "foreheadHand", Math.min(5.2, u), ["relaxed", "relaxed"]).svg + cloud(u); }
function inHead(u, o) { o = o || {}; return WARM + L.headIn(-6, 116, 1.02, { lit: .75 + .25 * Math.sin(u * 4), tense: .75 + .2 * Math.sin(u * 2.6) }) + NT.slice(0, 5).map(function (n, i) { var v = (u * .3 + i * .2) % 1, a = [[70, 60], [250, 56], [420, 62], [566, 84], [330, 40]][i], k = v * v; return fd(Math.min(1, v * 6, (1 - v) * 6), L.note(a[0] + (170 - a[0]) * k, a[1] + (290 - a[1]) * k, .8 * (1 - .75 * k), n, -6 + i * 4, NC[i])); }).join("") + lab(214, 268, 144, 176, "القشرة الجبهية", Q.GOLD, (u - .35) / .45) + (o.neck === false ? "" : lab(396, 640, 300, 704, "الرقبة مشدودة", Q.RED, (u - .7) / .45)); }
function couple(tm, tw, o) { o = o || {}; var m = PERSON.front(Object.assign({ x: 142, y: 780, s: 1.52, outfit: MAN, breath: .5 + .3 * Math.sin(T0 * 1.5), face: { brows: "up", mouth: o.talk ? (Math.sin(T0 * 13) > 0 ? "open" : "smile") : "smile" } }, tm == null ? { arms: [{ hand: "relaxed" }, { hand: "relaxed" }] } : MOCAP.pose("shrug", tm, ["open", "open"]))), w = tw == null ? PERSON.front({ x: 508, y: 780, s: 1.6, outfit: WIFE, fineHair: true, breath: .5 + .3 * Math.sin(T0 * 1.5), arms: [{ hand: "relaxed" }, { hand: "relaxed" }], face: { eyes: .72, brows: "worried", mouth: "tight", look: [-.4, .2] } }) : wife(508, 780, 1.6, "complain", Math.min(1.95, tw), ["open", "relaxed"], { mouth: Math.sin(T0 * 12) > 0 && tw < 1.6 ? "open" : "tight", brows: "angry" });
  return { m: m, w: w, svg: blur(kitchen(), 2) + R(0, 0, 640, 786, "#f7ecd6", 0, op(.4)) + m.svg + w.svg }; }

// ── 5–6 · what is she carrying? into her head, then down to the part behind the forehead ──
sc(5, flies([320, 434, 1.12], [[6, 1, 0, 1.3, [232, 330, 1.5]]]), function (u, t) {
  function A() { var g = KK(5, 1, 0, .5), h = wife(320, 850, 2.7, "worryHands", u + 1, ["relaxed", "relaxed"]); return blur(kitchen(), 2) + R(0, 0, 640, 786, "#f7ecd6", 0, op(.35)) + h.svg + [[120, 230], [240, 150], [400, 150], [520, 230], [180, 330], [466, 330]].map(function (q, i) { return fd((.22 + .12 * Math.sin(t * 3 + i)) * KK(5, 0, .1 + i * .08, .3), L.note(q[0], q[1] + 5 * Math.sin(t * 1.6 + i), .84, NT[i], (i - 2.5) * 3, "#ffffff")) + fd(KK(5, 0, .1 + i * .08, .3), R(q[0] - 54, q[1] - 42, 108, 86, "none", 0, ' stroke="#2a2016" stroke-width="2.4" stroke-dasharray="7 7"', 4)); }).join("") + pp((t - CS(5, 1)) / .35, 320, 260, X(320, 292, 120, "؟", Q.RED)); }
  return dive((t - CS(6) + .25) / .95, A, 320, 400, function () { return inHead(TT(6) + .2, { neck: false }) + fd(KK(6, 2, .05), Z.G("translate(384 134) scale(.52)", SM.clock(0, 0, 92, 8 + TT(6, 2) * 12, (TT(6, 2) * 12 % 1) * 60, { bells: false }))); }); });
// ── 7 · about four things at once: the fifth pushes one out ──
sc(7, flies(W, []), function (u, t) { var S4 = [[96, 214], [238, 118], [402, 118], [544, 214]], e = KK(7, 1, 1.0, .55), dr = clamp((t - CS(7, 1) - 1.35) / .9), sh = e > .7 && dr < .5 ? 3 * Math.sin(t * 40) * (1 - dr * 2) : 0;
  return WARM + L.brain(320 + sh, 480, 1.14, { lit: .8 + .2 * Math.sin(t * 4) }) + S4.map(function (q, i) { var k = KK(7, 0, .15 + i * .2, .35), a = i === 0 ? dr : 0, x = q[0] - 60 * a, y = q[1] + 520 * a * a; return k <= 0 ? "" : fd(1 - Math.max(0, a - .8) * 5, (a ? "" : fd(k, ln("M" + q[0] + " " + (q[1] + 46) + " L" + (238 + i * 12) + " 420", Q.GOLD, 3, ' stroke-dasharray="7 6" stroke-dashoffset="' + f(-t * 30) + '"'))) + pp(k, q[0], q[1], L.note(x, y + 4 * Math.sin(t * 2 + i), 1.02, NT[i], (i - 1.5) * 5 - 50 * a, NC[i]) + (a ? "" : E(q[0] - 58, q[1] - 40, 19, 19, Q.GR, 2.2) + X(q[0] - 58, q[1] - 32, 22, "١٢٣٤"[i], "#fff")))); }).join("") +
    (e > 0 ? L.note(lerp(-90, 96, e), lerp(330, 214, e), 1.02, NT[5], 8 - 12 * e, "#ff8f80") : "") + chip(320, 742, "حوالي أربعة بس في المرة", Q.OR, KK(7, 1, .15)); });
// ── 8 · two kinds of work ──
sc(8, flies(W, []), function (u, t) { var a = KK(8, 1, -.1, .5), b = KK(8, 2, -.1, .5); return ln("M320 60 V730", Q.INK, 2, ' stroke-dasharray="5 7"') + fd(.25 + .75 * a, Z.G("translate(160 60)", '<clipPath id="k8a"><rect x="-150" y="0" width="300" height="560"/></clipPath><g clip-path="url(#k8a)">' + L.arm(-124, -176, .82, { k: a * (.6 - .4 * Math.cos(t * 4)) }) + "</g>")) + fd(.25 + .75 * b, L.brain(484, 318, .78, { lit: b * (.8 + .2 * Math.sin(t * 5)) })) + chip(160, 690, "نوع بالإيد", Q.BLUE, a) + chip(484, 690, "نوع في الدماغ", Q.GOLD, b) + fd(a, X(160, 734, 22, "باين")) + fd(b, X(484, 734, 22, "مابيتشافش", Q.RED)); });
// ── 9 · the pouch of milk; he carries it home (and what his shoulder does meanwhile) ──
sc(9, flies([320, 480, 1.2], []), function (u, t) { return lamp("#f3e4c6") + L.tiles(0, 0, 640, 640, 88, 42) + R(0, 0, 640, 640, "#f2c98a", 0, op(.3)) + L.wood(0, 640, 640, 150, 21) + ln("M0 640 H640", Q.INK, 2.6) + L.pouch(320, 452, 2.05, { rot: -3 + 2 * Math.sin(t * 2.4) * Math.exp(-u) }) + L.mug(538, 648, 1.15, { col: "url(#mtCup)" }); });
sc([9, 1], flies(W, []), function (u, t) { var a = shopper(u + .3); return a.svg + lens((u - .3) / .4, a.p.j.head[0] - 6, a.p.j.head[1] + 92, 448, 232, 172, L.back(110, 84, .84, { k: .7 + .3 * Math.sin(t * 5) })) + lab(512, 318, 480, 446, "عضلات الكتف مشدودة", Q.RED, (u - .5) / .35); });
// ── 10–11 · before it: four steps nobody saw ──
var B4 = [[20, 58], [330, 58], [20, 420], [330, 420]], BC = [[165, 236, 1.9], [475, 236, 1.9], [165, 580, 1.9], [475, 580, 1.9]];
function steps(t, k, ghost) { var tx = ["خد باله إنه قرّب يخلص", "فكّر يجيب إيه", "قرّر", "فضل فاكر لحد ما اتأكد"], c = [Q.BLUE, Q.OR, Q.GR, Q.RED], h = 1 + 5 * clamp((t - CS(10, 3)) / 1.9), pu = 1 + .08 * Math.sin(t * 5);
  var I = [Z.G("translate(145 400) scale(.98)", L.fridge(-4, 36, 1, { milk: lerp(.3, .07, sm(.2, 1.3, t - CS(10))) }) + E(22, -355, 44 * pu, 62 * pu, "none", 0, ' stroke="#c3203a" stroke-width="6"')), L.brain(145, 196, .56, { lit: .8 + .2 * Math.sin(t * 6) }) + L.pouch(54, 84 + 5 * Math.sin(t * 3), .42) + L.bottle(236, 118 + 5 * Math.sin(t * 3 + 2), .62, 1) + X(145, 74, 58, "؟", Q.RED), L.pouch(145, 182, 1.02, { rot: 2 * Math.sin(t * 3) }) + pp(k[2] * 1.2 - .2, 222, 88, L.tick(222, 88, 1.3)), L.brain(145, 214, .5, { lit: .8 + .2 * Math.sin(t * 6) }) + SM.clock(78, 86, 46, h, (h % 1) * 60, { bells: false }) + (k[4] > .5 ? pp(k[4], 212, 84, L.note(212, 84, .86, ["اللبن", "جه"], 7, "#b9e0c4") + L.tick(252, 52, .7)) : L.note(212, 84 + 3 * Math.sin(t * 4), .86, ["اللبن", "جه؟"], 7))];
  return B4.map(function (b, i) { var on = i ? k[i] : 1; return fd(ghost ? lerp(1, .3, ghost) : .25 + .75 * on, Z.G("translate(" + b[0] + " " + b[1] + ")", '<clipPath id="b10' + i + '"><rect width="290" height="342" rx="12"/></clipPath>' + R(5, 7, 290, 342, "#1a130c", 0, op(.25), 12) + '<g clip-path="url(#b10' + i + ')">' + R(0, 0, 290, 342, "#fbf5e6", 0) + I[i] + R(0, 294, 290, 50, c[i], 0) + X(145, 327, 21, tx[i], "#fff") + "</g>" + R(0, 0, 290, 342, "none", 2.6, "", 12) + E(28, 28, 19, 19, c[i], 2.2) + X(28, 36, 22, "١٢٣٤"[i], "#fff"))) + (ghost ? fd(ghost, R(b[0], b[1], 290, 342, "none", 0, ' stroke="#2a2016" stroke-width="4" stroke-dasharray="12 10" stroke-dashoffset="' + f(-t * 14) + '"', 12)) : ""); }).join(""); }
sc(10, flies(BC[0], [[10, 1, -.3, .7, BC[1]], [10, 2, -.35, .7, BC[2]], [10, 3, -.35, .7, BC[3]]]), function (u, t) { return steps(t, [1, KK(10, 1, -.2), KK(10, 2, -.2), KK(10, 3, -.2), KK(10, 4, .3)]); });
sc(11, flies(W, []), function (u, t) { return lamp("#f3e4c6") + L.wood(0, 640, 640, 150, 21) + ln("M0 640 H640", Q.INK, 2.6) + L.pouch(320, 452, 2.05, { rot: -3 + Math.sin(t * 2) }) + L.mug(538, 648, 1.15, { col: "url(#mtCup)" }) + chip(320, 90, "المشوار: ١٠ دقايق", Q.BLUE, KK(11, 0, .1), 28) + pp((u - .4) / .35, 470, 200, L.tick(470, 190, 1.5)); });
sc([11, 1], flies([320, 393, 1.06], [[11, 1, 0, 1.2, W]]), function (u, t) { var g = KK(11, 2, -.1, .6); return steps(t, [1, 1, 1, 1, 1], g) + chip(320, 408, "محدش شافهم", Q.INK, KK(11, 2, .1), 34); }, "out");
// ── 12 · the phone with a dark screen and twenty apps behind it ──
sc(12, flies([320, 393, 1], [[12, 2, -.35, 1.0, [320, 555, 1.65]]]), function (u, t) { var h = PERSON.handHold({ x0: 146, y0: 52, x1: 494, y1: 756 }, 1.36, { skin: "#e2a781" }), on = KK(12, 1, -.05, .5); return lamp("#efe0c0") + h.back + L.phoneApps(320, 406, 1.36, { bat: Math.max(.08, .62 - .54 * clamp((t - CS(12, 1)) / 2.5)), apps: on }) + (on < 1 ? fd((1 - on) * .93, R(162, 66, 316, 676, "#07090d", 0, "", 38) + D("M172 200 L300 74 H350 L172 290Z", "#fff", 0, op(.12))) : "") + h.front + chip(320, 26, "عشرين برنامج شغالين", Q.RED, KK(12, 1, .3) * (1 - KK(12, 2, -.4, .3)), 22); });
// ── 13–14 · its name, then the link hook over it ──
sc(13, flies([356, 330, 1.18], [[13, 1, -.35, 1.1, [324, 494, 1.33]]]), function (u, t) { return iceberg(KK(13, 0, .05), KK(13, 1, .1)); });
sc(14, flies(W, []), function (u, t) { if (t < CS(15)) return LINKHOOK.frame(iceberg(1, 1), u, { phase: "in" });
  var v = t - CS(15), sp = t - CS(15, 2), c = couple(sp > -.3 ? sp + .3 : null, t > CS(15, 1) - .5 ? t - CS(15, 1) + .5 : null, { talk: sp > 0 && sp < 1.5 }), g = c.svg + bubble(330, 408, 292, 104, 208, 560, ["قوليلي أعمل إيه", "وأنا أعمله"], (sp + .05) / .35) + lens((sp - .75) / .4, c.m.joints.head[0], c.m.joints.head[1] - 28, 142, 200, 122, L.brain(142, 206, .54, { lit: 0 }), "#dfe6ea") + chip(142, 52, "مستني الأوامر", Q.BLUE, (sp - .95) / .35);
  return v < 1.1 ? LINKHOOK.frame(v < .35 ? iceberg(1, 1) + fd(v / .35, g) : g, v, { phase: "out" }) : g; });
sc(16, flies(W, []), function (u, t) { var c = couple(1.4 + .5 * Math.sin(t), null); return c.svg + lens(KK(16, 0, .05, .5), 66, 660, 142, 236, 132, '<g transform="translate(142 236)">' + L.arm(-66, -318, .4, { k: .5 - .5 * Math.cos(t * 4) }) + "</g>", "#dfe6ea") + chip(142, 76, "شغل الإيد", Q.BLUE, KK(16, 0, .3)) + lens(KK(16, 1, -.05, .5), c.w.joints.head[0], c.w.joints.head[1] - 28, 494, 236, 132, L.brain(494, 242, .58, { lit: .8 + .2 * Math.sin(t * 6) }), "#fff0c4") + chip(494, 76, "شغل الدماغ", Q.RED, KK(16, 1, .2)); });
// ── 17 · and between the two of them? ──
function standing(x, y, s, o) { return PERSON.front(Object.assign({ x: x, y: y, s: s, outfit: MAN, breath: .5 + .4 * Math.sin(T0 * 1.6 + x), arms: [{ hand: "relaxed" }, { hand: "relaxed" }], legs: "stand", face: { mouth: "neutral" } }, o || {})); }
sc(17, flies(W, []), function (u, t) { var b = 1 + .05 * Math.sin(t * 7); return standing(120, 440, 1.36, { face: { mouth: "neutral", look: [.6, 0] } }).svg + standing(520, 446, 1.32, { outfit: WIFE, fineHair: true, face: { mouth: "sad", brows: "worried", look: [-.6, 0] } }).svg + heart(320, 330, 2.5 * b, .72 - .2 * KK(17, 1, 0, .7) + .03 * Math.sin(t * 5)) + pp(KK(17, 1, 0, .4), 320, 330, X(320, 356, 78, "؟", "#fff")); });
// ── 18 · the study: over a thousand women; for those who carry more he becomes one more child ──
var WM = {}; function mini(i, on) { var k = i % 3 + (on ? "a" : "b"); return WM[k] || (WM[k] = PERSON.front({ x: 0, y: 0, s: .66, outfit: { base: "womanCasual", loose: true, colors: [{ shirt: "#b86a5e", shirtD: "#8f4b41", hair: "#3b2519", hairL: "#7a5238" }, { shirt: "#5e8a7a", shirtD: "#416658", hair: "#1f1713", hairL: "#4a372c" }, { shirt: "#8a6f9c", shirtD: "#654d76", hair: "#54331e", hairL: "#8d6243" }][i % 3] }, breath: .5, arms: [{ hand: "relaxed" }, { hand: "relaxed" }], legs: "stand", face: on ? { mouth: "sad", brows: "worried" } : { mouth: "neutral" } }).svg); }
sc(18, flies(W, []), function (u, t) { var h = KK(18, 1, 0, .6), g = "", i, n = Math.round(1000 * ease(u / 1.1)); for (i = 0; i < 10; i++) { var x = 76 + (i % 5) * 122, y = 316 + Math.floor(i / 5) * 312, on = [1, 3, 5, 7, 9].indexOf(i) >= 0; g += fd(KK(18, 0, i * .05, .3) * (on ? 1 : lerp(1, .38, h)), G("translate(" + x + " " + f(y + 1.5 * Math.sin(t * 2 + i)) + ")", mini(i, on && h > .5))) + (on ? [0, 1, 2].map(function (j) { return pp(h * 1.6 - j * .3, x, y - 140, L.note(x + (j - 1) * 24, y - 152 - (j % 2) * 16 + 3 * Math.sin(t * 3 + j + i), .4, ["؟"], (j - 1) * 12, NC[j])); }).join("") : ""); } return g + bx(320, 48, 30, (n > 999 ? "أكتر من " : "") + n.toLocaleString("ar-EG", { useGrouping: false }) + " ست", Q.RED, 330); });
sc([18, 2], flies([215, 296, 1.34], [[18, 3, -.45, 1.0, W]]), function (u, t) { var c = KK(18, 3, -.1, .5), h = KK(18, 4, .05, 1.0), ch = standing(470, 524, 1, { age: "child", outfit: MAN, face: { mouth: Math.sin(t * 5) > 0 ? "smile" : "neutral" } });
  return standing(170, 440, 1.36, { face: { mouth: "smile" } }).svg + fd(c, G("translate(0 " + f(-14 * Math.abs(Math.sin(t * 6)) * (1 - KK(18, 4))) + ")", ch.svg)) + fd(c, ln("M262 330 H378", Q.INK, 11) + ln("M262 330 H378", Q.RED, 7) + D("M372 312 L402 330 L372 348Z", Q.RED, 2) + X(330, 304, 22, "إحساسها بيه")) + heart(170, 112, 1.5 * (1 + .05 * Math.sin(t * 7)), 1) + fd(c, heart(470, 112, 1.5 * (1 + .03 * Math.sin(t * 5)), 1 - .7 * h)) + chip(320, 754, "شايلة الشغل كله ← الانجذاب بيقل", Q.INK, KK(18, 4, .2)); });
// ── 19 · he books the doctor; inside, the load moves from her brain to his; better than roses ──
sc(19, flies([300, 434, 1.12], [[19, 1, 0, 1.3, W]]), function (u, t) { var b = booking(230, 880, 2.75, u + 1.2); return R(-60, -60, 760, 906, "#dfe9e2", 0) + L.wood(0, 700, 640, 90, 12) + b.svg + G("translate(0 " + f(lerp(-60, 0, KK(19, 1, -.1, .5))) + ")", fd(KK(19, 1, -.1, .4), L.calendar(506, 300, 1.12, { k: KK(19, 1, .45, .7) }))) + pp(KK(19, 1, 1.2, .35), 604, 200, L.tick(600, 206, 1.3)); });
sc([19, 2], flies(W, []), function (u, t) { var v = sm(.05, 1.0, u), B = function (v) { var w = 1 - v; return [w * w * 440 + 2 * w * v * 480 + v * v * 300, w * w * 440 + 2 * w * v * 250 + v * v * 200]; }, q = B(v); return WARM + Z.G("translate(332 0) scale(-1 1)", L.brain(166, 250, .78, { lit: .2 + .8 * v })) + L.brain(480, 540, .78, { lit: 1 - .85 * v }) + chip(166, 78, "مخك", Q.BLUE) + chip(546, 372, "مخها", Q.RED) + '<path d="M440 440 Q480 250 300 200" fill="none" stroke="#c3203a" stroke-width="5" stroke-dasharray="12 9" stroke-dashoffset="' + f(-t * 60) + '"/>' + L.note(q[0], q[1], 1, ["الدكتور", "عليّا"], -6, "#b9e0c4") + chip(480, 742, "بترتاح", Q.GR, (u - .6) / .3); }, "in");
sc([19, 3], flies(W, []), function (u, t) { var b = booking(476, 850, 2.4, u + 5); return lamp("#f3e4c6") + R(300, 0, 340, 786, "#dfe9e2", 0) + ln("M300 0 V786", Q.INK, 3) + b.svg + L.calendar(552, 628, .84, { k: 1 }) + G("rotate(" + f(2 * Math.sin(t * 2)) + " 150 500)", L.roses(150, 330, 1.02)) + chip(150, 690, "بوكيه ورد", Q.OR) + chip(470, 748, "شالها من دماغها", Q.GR) + pp((u - .3) / .35, 590, 90, L.tick(580, 90, 2)); });
// ── 20–21 · his work outside: real, but it ends; the house does not ──
sc(20, flies(W, []), function (u, t) { var h = lerp(9, 17, ease(u / 2.0)), o = Object.assign({ x: 180, s: 1.6, outfit: { base: "office" }, breath: .4, face: { mouth: "neutral", tired: true } }, MOCAP.walk("walk", t * .8, { amp: .95 })); o.y = 0; o.y = PERSON.sideHipY(o, 716); var p = side(o), c = KK(20, 2, -.05, .45);
  return R(-60, -60, 760, 760, "url(#smClear)", 0) + G("translate(" + f(-40 - 26 * u) + " 0)", SM.strip(-10, 640, 900, { s: .56 })) + R(-60, 640, 760, 200, "#b9ad98", 0) + ln("M-60 640 H700", Q.INK, 2.6) + [0, 1, 2, 3, 4, 5].map(function (i) { return ln("M" + f(((i * 150 - t * 118) % 900 + 900) % 900 - 130) + " 640 l-46 150", "#8d816c", 2.2); }).join("") + E(200, 722, 120, 11, "#1a130c", 0, op(.35) + ' filter="url(#mlb4)"') + p.svg + fd(1 - c, SM.clock(480, 170, 92, h % 12, (h % 1) * 60, { bells: false })) + lens(c, p.j.head[0] - 6, p.j.head[1] + 86, 448, 250, 172, L.back(110, 100, .84, { k: .7 + .3 * Math.sin(t * 5) })) + chip(448, 468, "تعب حقيقي", Q.GR, KK(20, 2, .3), 28); });
sc(21, flies([230, 393, 1.04], [[21, 2, -.35, 1.0, W]]), function (u, t) { var n = KK(21, 2, -.3, .5), o = Object.assign({ x: 150, s: 1.14, outfit: { base: "office" }, breath: .4, face: { mouth: "smile" } }, MOCAP.walk("walk", t * .8, { amp: .9 })); o.y = 0; o.y = PERSON.sideHipY(o, 690); var h = lerp(4.3, 5, ease(u / .9));
  return R(-60, -60, 380, 906, "#f3e4c6", 0) + R(320, -60, 380, 906, "url(#mtNight)", 0) + Array.apply(0, Array(26)).map(function (_, i) { return E(330 + rn(i) * 300, 20 + rn(i * 3) * 330, 1 + rn(i * 7) * 1.4, 1 + rn(i * 7) * 1.4, "#fff", 0, op(.5 + .5 * Math.sin(t * 2 + i))); }).join("") + ln("M320 -60 V846", Q.INK, 3) + SM.clock(160, 140, 84, h, (h % 1) * 60, { bells: false }) + fd(n, SM.clock(480, 140, 84, 2, 10 + TT(21, 2) * 14, { bells: false, col: "#3d6a8c" })) + E(160, 694, 80, 8, "#1a130c", 0, op(.3) + ' filter="url(#mlb4)"') + PERSON.side(o).svg + fd(.12 + .88 * n, wife(480, 790, 1.9, "foreheadHand", 1.6 + TT(21, 2), ["relaxed", "relaxed"], { eyes: .5 }).svg) + fd(n, L.note(392, 336 + 6 * Math.sin(t * 2), .7, NT[0], -8) + L.note(570, 344 + 6 * Math.sin(t * 2 + 2), .7, NT[1], 8, "#ffb9a8")) + chip(160, 744, "٥ العصر: خلص", Q.GR, KK(21, 1, 0)) + chip(480, 744, "٢ بالليل: لسه", Q.RED, KK(21, 2, .2)); });
// ── 22–23 · the fix: not a task, a whole file ──
sc(22, flies(W, [[23, 1, -.1, 1.1, [272, 452, 1.18]], [23, 2, .3, 1.2, [368, 452, 1.18]]]), function (u, t) { var b = KK(22, 2, -.15, .5), n = 1 - KK(22, 2, -.35, .3);
  return lamp("#f3e4c6") + L.wood(0, 610, 640, 180, 33) + ln("M0 610 H640", Q.INK, 2.6) + fd(n * (1 - KK(22, 1, -.15, .2)), X(320, 420 + 6 * Math.sin(t * 4), 230, "؟", Q.OR)) + fd(n * KK(22, 1, -.05, .3), L.note(320, 360, 2.6, ["هات", "اللبن"], -4 + Math.sin(t * 3)) + xmark(462, 236, 3, KK(22, 1, .45, .35))) + (b > 0 ? G("translate(0 " + f(-560 * (1 - b)) + ")", L.binder(300, 366, 1.46, ["ملف", "الدكاترة"])) : "") +
    pp(KK(23, 1, -.05, .4), 104, 606, L.calendar(104, 606, .92, { k: KK(23, 1, .3, .7), rot: -5 })) + pp(KK(23, 3, -.05, .4), 484, 650, L.meds(484, 650, 1.14)); });
hud([23, 1], 24, function (u, t) { T0 = t; return [["الميعاد", 540, 1, 0], ["الحجز", 326, 2, 0], ["المتابعة", 118, 3, 0]].map(function (q) { var k = KK(23, q[2], q[3], .35); return chip(q[1], 56, q[0], Q.INK, k, 26) + pp(KK(23, q[2], .3, .3), q[1] - 84, 54, L.tick(q[1] - 78, 54, .8)); }).join(""); });
// ── 24 · «half and half»? no: seven of every ten ──
sc(24, flies(W, []), function (u, t) { var ic = [["اللبن"], ["الدكتور"], ["العيد"], ["المدرسة"], ["الغدا"], ["الهدايا"], ["المصاريف"], ["السباكة"], ["العربية"], ["الفواتير"]], half = KK(24, 1, -.05, .3), no = KK(24, 2, -.25, .3), re = KK(24, 3, .8, .3);
  return ic.map(function (n, i) { var c = i % 2, r = Math.floor(i / 2), k = KK(24, 0, .1 + i * .07, .3), x = 188 + c * 264, y = 116 + r * 118, s7 = i < 7, q = KK(24, 4, -.1 + i * .1, .3), her = re < .5 ? c === 0 : s7, col = re >= .5 ? (q > .5 ? (s7 ? "#ffb9a8" : "#bcd9f0") : "#f4ecd8") : half > .5 ? (her ? "#ffb9a8" : "#bcd9f0") : "#ffdf6b", b = re >= .5 ? q : half * (1 - re * 2);
    return pp(k, x, y, L.note(x, y + 3 * Math.sin(t * 2 + i), 1.06 + .1 * Math.sin(Math.PI * q), n, (i % 3 - 1) * 3, col) + pp(b, x - 82, y - 36, E(x - 82, y - 36, 18, 18, her ? Q.RED : Q.BLUE, 2) + X(x - 82, y - 29, 18, her ? "هي" : "هو", "#fff"))); }).join("") +
    fd(half * (1 - re), ln("M320 50 V690", Q.INK, 3, ' stroke-dasharray="10 9"') + bx(188, 738, 26, "٥ عليها", Q.RED, 150) + bx(452, 738, 26, "٥ عليه", Q.BLUE, 150)) + (re < 1 ? fd(1 - re, xmark(320, 380, 7, no)) : "") + chip(196, 738, "٧ عليها", Q.RED, KK(24, 4, .55), 30) + chip(448, 738, "٣ عليه", Q.BLUE, KK(24, 4, 1.0), 30); });
// ── 25 · bottom line: notice first (a real man at a real fridge), then own the file from start to finish ──
sc(25, flies([330, 430, 1.1], [[25, 0, .2, .95, W]]), function (u, t) { var o = Object.assign({ x: 150, s: 1.42, outfit: MAN, breath: .4, face: { brows: "up", mouth: "o", look: [.6, -.1] } }, MOCAP.pose("reachFridge", Math.min(MOCAP.clip("reachFridge").dur, u * .9), ["open", "relaxed"])); o.y = 0; o.y = PERSON.sideHipY(o, 742); var p = side(o), pu = 1 + .07 * Math.sin(t * 6), k = KK(25, 1, .35, .45);
  return R(-60, -60, 760, 906, "#e9dcc0", 0) + L.tiles(0, 0, 640, 560, 88, 42) + R(0, 0, 640, 560, "#f2c98a", 0, op(.3)) + R(-60, 700, 760, 140, "#b9a98c", 0) + ln("M-60 700 H700", Q.INK, 2.6) + L.fridge(462, 742, 1.36, { milk: .07 }) + E(498, 208, 60 * pu, 84 * pu, "none", 0, ' stroke="#c3203a" stroke-width="8"') + E(160, 746, 110, 10, "#1a130c", 0, op(.35) + ' filter="url(#mlb4)"') + p.svg + lens(k, p.j.head[0], p.j.head[1] - 30, 104, 88, 80, L.brain(104, 92, .36, { lit: KK(25, 1, .5, .6) }), "#fff0c4") + chip(462, 60, "اللبن قرّب يخلص", Q.RED, KK(25, 1, .1), 26); });
sc([25, 2], flies([320, 400, 1.08], [[25, 2, 0, 1.3, W]]), function (u, t) { return blur(kitchen(), 2) + R(0, 0, 640, 786, "#f7ecd6", 0, op(.35)) + holds(320, 850, 3, { outfit: MAN, head: { tilt: 2 * Math.sin(t * 1.4) } }, "الدكاترة") + ["تاخد بالك", "تفكّر", "تقرّر", "تتابع"].map(function (q, i) { var x = 548 - i * 152, k = clamp((u - .1 - i * .22) / .3); return chip(x, 150, q, Q.INK, k, 21) + pp((u - .3 - i * .22) / .3, x, 96, L.tick(x, 98, 1)); }).join(""); });
// ── 26 · the odd one: the two shares add up to more than a hundred ──
sc(26, flies(W, [[26, 1, 0, 1.3, [320, 420, 1.1]], [26, 2, -.1, 1.0, W]]), function (u, t) { function bar(x, h, c, tx, k) { var y = 640 - h; return R(x - 56, y + 6, 124, h, "#1a130c", 0, op(.25), 6) + R(x - 62, y, 124, h, c, 2.6, "", 6) + R(x - 62, y, 124, h, "url(#mtCabX)", 0, op(.6), 6) + ln("M" + (x - 48) + " " + f(y + 14) + " V628", "#fff", 7, op(.4)) + fd(k * 2 - 1, X(x, y + 54, 36, tx, "#fff")); }
  var a = KK(26, 1, 0, .8), b = KK(26, 1, .5, .9), w = 2 * Math.sin(t * 3); return ln("M60 640 H580", Q.INK, 4) + bar(180, 60 + 330 * a + w * a, Q.BLUE, "٦٠٪", a) + bar(460, 60 + 390 * b - w * b, Q.RED, "٧٠٪", b) + chip(180, 690, "هو: أنا شايل", Q.BLUE, KK(26, 0, .3)) + chip(460, 690, "هي: أنا شايلة", Q.RED, KK(26, 0, .6)) + pp(KK(26, 2, .1, .4), 320, 70, X(320, 84, 46, "٦٠ + ٧٠ = ١٣٠", Q.INK)) + fd(KK(26, 2, .7), X(320, 748, 24, "مثال: المجموع بيعدّي المية", Q.INK)); });
sc([26, 3], flies(W, []), function (u, t) { var m = standing(142, 780, 1.52, { face: { mouth: "neutral", look: [.4, 0] } }), w = standing(500, 780, 1.6, { outfit: WIFE, fineHair: true, face: { mouth: "neutral", look: [-.4, 0] } }), k = KK(26, 4, -.1, .5), g = 1 + .1 * k + .03 * Math.sin(t * 5);
  return blur(kitchen(), 2) + R(0, 0, 640, 786, "#f7ecd6", 0, op(.4)) + m.svg + w.svg + lens(KK(26, 3, 0, .45), m.joints.head[0], m.joints.head[1] - 28, 150, 220, 138, G("translate(150 226) scale(" + g.toFixed(3) + ")", L.plate(-10, 10, 92, 62, -14, "w", 1) + L.sponge(30, 4, .62, { k: .4, rot: -16 })) + Z.G("translate(236 300) scale(" + f(10 - 4 * k) / 10 + ")", L.note(0, 0, .4, ["؟"], 6)), "#dfe6ea") + lens(KK(26, 3, .3, .45), w.joints.head[0], w.joints.head[1] - 28, 490, 220, 138, G("translate(490 226) scale(" + g.toFixed(3) + ")", [[-52, -34, 0], [46, -40, 1], [-48, 42, 2], [50, 38, 3]].map(function (q) { return L.note(q[0], q[1], .72, NT[q[2]], (q[2] - 1.5) * 5, NC[q[2]]); }).join("")) + Z.G("translate(404 300) scale(" + f(10 - 4 * k) / 10 + ")", L.plate(0, 0, 24, 16, -10, "w")), "#fff0c4") + chip(150, 50, "تعبي أنا", Q.BLUE, KK(26, 3, .3)) + chip(490, 50, "تعبي أنا", Q.RED, KK(26, 3, .6)); });

// ── the hook card, the bumper, the summary picture ──
SCENE.intro = function (svg, t, li) { window.__t = T0 = t; var a1 = CS(0, 1) , t1 = 1.02, t2 = 2.13, c1 = CS(1), bk = 4.62, c2 = CS(2), c3 = CS(3), s = "", mix = function (at, A, B) { var k = ease((t - at) / .22); return k <= 0 ? A() : k >= 1 ? B() : A() + fd(k, B()); };
  var win = function (sc, x, y, inner) { return ins(18, 66, 176, 206, Z.G("translate(18 66) scale(" + sc + ") translate(" + -x + " " + -y + ")", inner)); };
  var wash = function () { return washing(1.1 + t * 1.15).svg; }, bag = function () { return lift(clamp((t - t1) * 1.35 + .5, .5, 2.02)); }, shop = function () { return shopper(t).svg; },
    arm = function () { return dive((t - c1 + .3) / .75, shop, 208, 420, function () { return inArm(t - c1, win(.4, -20, 330, shop()), { sponge: false }); }); }, back = function () { return inBack(t - bk, win(.34, 60, 170, lift(.6 + Math.min(1.4, (t - bk) * 1.3)))); }, her = function () { return dive((t - c3 + .1) / .95, function () { return herself(t, t - c2 + .25); }, 326, 330, function () { return inHead(t - c3 - .3); }); };
  s = t < t1 ? wash() : t < t2 ? mix(t1, wash, bag) : t < bk ? mix(t2, bag, arm) : t < c2 - .12 ? mix(bk, arm, back) : mix(c2 - .12, back, her);
  return own('<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)"><g transform="translate(304 330) scale(.95) translate(-320 -398)">' + R(-20, 0, 680, 800, "#eee5d0", 0) + s + "</g></g>", "I"); };
SCENE.bumper = function (u, t) { window.__t = T0 = t; return own(R(18, 40, 146, 146, "#fff0c4", 0) + L.brain(90, 118, .37, { lit: .7 + .3 * Math.sin(t * 5) }) + [0, 1, 2].map(function (i) { var a = u * 1.5 + i * 2.09; return L.note(90 + 50 * Math.cos(a), 112 + 46 * Math.sin(a), .2, ["؟"], 10 * Math.sin(a), NC[i]); }).join(""), "B"); };
SCENE.outro = function (svg, u, t) { window.__t = T0 = t; var k = function (i) { return ease(u / .3 - i * .5); }, pu = 1 + .06 * Math.sin(t * 4); return own(R(0, 0, 600, 280, "#efe4cb", 0) + L.brain(300, 146, .66, { lit: .8 + .2 * Math.sin(t * 4) }) + [[118, 82], [118, 208], [486, 82], [486, 208]].map(function (q, i) { return ln("M" + q[0] + " " + q[1] + " L" + (q[0] < 300 ? 206 : 396) + " " + (q[1] < 140 ? 116 : 172), Q.GOLD, 2.4, ' stroke-dasharray="6 6" stroke-dashoffset="' + f(-t * 20) + '"'); }).join("") + L.bottle(486, 124, .8, .1) + E(486, 80, 36 * pu, 52 * pu, "none", 0, ' stroke="#c3203a" stroke-width="4"') + X(118, 108, 70, "؟", Q.RED) + L.pouch(486, 212, .5) + L.tick(520, 176, .8) + SM.clock(118, 208, 40, 6 + t % 12, (t % 1) * 60, { bells: false }) +
  callout("1", 560, 44, k(0)) + callout("2", 44, 44, k(1)) + callout("3", 560, 244, k(2)) + callout("4", 44, 244, k(3)), "O"); };
window.SCENE = SCENE;
})();
