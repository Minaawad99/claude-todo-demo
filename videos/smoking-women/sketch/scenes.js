window.CHUNKS = [[0.0, 0.2881, 0.5593], [0.0, 0.4333, 0.7333], [0.0, 0.325, 0.725], [0.0, 0.4194], [0.0, 0.619], [0.0, 0.2031, 0.5312, 0.8125], [0.0, 0.3404, 0.6809], [0.0, 0.2308, 0.4945, 0.8352], [0.0, 0.3265, 0.5918], [0.0, 0.3971, 0.6765], [0.0, 0.5079], [0.0, 0.3333], [0.0, 0.3, 0.5, 0.7625], [0.0, 0.25, 0.5147, 0.7941], [0.0, 0.34, 0.62], [0.0, 0.1406, 0.6406], [0.0, 0.3291, 0.519, 0.7089], [0.0, 0.25, 0.6029, 0.6618], [0.0, 0.2742, 0.3387, 0.6935], [0.0, 0.3146, 0.3596, 0.5506, 0.8315], [0.0], [0.0, 0.2857], [0.0, 0.2716, 0.5309, 0.716], [0.0, 0.338, 0.6479], [0.0, 0.4194, 0.5806], [0.0, 0.2083, 0.5417, 0.7778], [0.0, 0.3333, 0.5256, 0.8462], [0.0, 0.2778], [0.0], [0.0, 0.6304]];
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

// ── «السيجارة بتعمل إيه في جسم الست؟» — shots. Drawings in draw.js + draw2.js (SW.*, traced from real pictures, ../refs/SOURCES.md),
// on the shared helpers of KH (videos/keratin-hair/sketch/draw*.js). The locked «البروتين» look (videos/_templates/DRAWING.md).
// Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back. Life: smoke curls,
// the heart beats, the lungs breathe, blood runs, she breathes and blinks.
var Z = KH, S = SW, RED = "#c3203a", GREEN = "#4f8a3a", PINKL = "#b25a5f", BROWN = "#7a5233", GAS = "#6d6a64", GOLD = "#c9a24a", DARK = "#2a2016", VIO = "#7a3e72";
function pp() { return paper() + Z.DEFS + S.DEFS; }
var W = [320, 393, 1];
var WOM = { base: "womanCasual", colors: { shirt: "#24303d", shirtD: "#141c26", hair: "#2a1a12", hairL: "#6a4430", lip: "#b14a55" } };
var FRIEND = { base: "woman", colors: { shirt: "#c98a7e", shirtD: "#a86c62", hair: "#4a2c1a", hairL: "#8a5a3a" } };
var DOC = { base: "doctor", hair: "long", fem: true, colors: { hair: "#3a2416", hairL: "#7a5238" } };
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 26; var w = txt.length * sz * .6 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<g data-flat="1"><rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .38, sz, "#fff", 800) + '</g>'); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 150, ORANGE, 800), clamp(k == null ? 1 : k)); }
function ring(cx, cy, r, inner, k, col) { k = k == null ? 1 : k; if (k <= 0) return ""; var id = "rg" + (++CLIPN);
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(pop(k)) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#000" opacity=".12"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + PAPER + '" stroke="' + (col || INK) + '" stroke-width="4"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 3) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'); }
function woman(cx, cy, s, face, arms, head, of) { return PERSON.front({ x: cx, y: cy + 166 * s, s: s, outfit: of || WOM, face: face, arms: arms, head: head || {}, breath: .5 + .5 * Math.sin((window.__t || 0) * 1.6) }); }
function grow(k, cx, cy, inner) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', inner); }

// the drawings of the review sheet, as functions (same places, so the sheet and the video match)
function lightUp(lit) { return S.cigarette(-60, 300, 2.1, 0, { L: 230, w: 22, ash: lit > .8 ? 4 : 0, lit: lit > .3, puff: 1 }) + S.lighter(456 - 18 * 1.5, 340 + 202 * 1.5, 1.5, 0, { flame: lit > .05 }) + (lit > .3 ? S.smokeUp([[430, 290]], 280, { n: 6, op: .6 * clamp((lit - .3) / .5) }) : ""); }
function brainV(o) { return S.brain(320, 360, .95, o || { glow: 1, nic: 1 }); }
function staircase(face) { return S.stairs(-20, 770, 1.05, 8) + woman(320, 230, 3.2, face || { eyes: .7, mouth: "open", brows: "worried" }, [{ to: [300, 420], bend: 1, hand: "flat" }, { to: [470, 560], bend: -1, hand: "relaxed" }], { tilt: 4 }).svg; }
function teeth(cx, cy) { return S.lipsClose(cx, cy + 10, .5, { damage: .3 }) + '<rect x="' + (cx - 40) + '" y="' + (cy + 8) + '" width="80" height="12" fill="#e8d9a0" stroke="#2a2016" stroke-width="1.4" rx="3"/>' + [-30, -14, 2, 18].map(function (x) { return '<path d="M' + (cx + x + 8) + ' ' + (cy + 8) + ' v12" stroke="#b5a060" stroke-width="1.4"/>'; }).join(''); }
function cigGrid(n) { var o = ""; for (var i = 0; i < n; i++) { var x = 372 + (i % 5) * 50, y = 110 + Math.floor(i / 5) * 28; o += '<g data-flat="1"><rect x="' + x + '" y="' + y + '" width="44" height="12" rx="2" fill="url(#swPaper)" stroke="#2a2016" stroke-width="1.2"/><rect x="' + x + '" y="' + y + '" width="13" height="12" rx="2" fill="url(#swCork)" stroke="#2a2016" stroke-width="1.2"/></g>'; } return o; }
function four(k) { k = k == null ? [1, 1, 1, 1] : k; return ring(170, 200, 140, S.heart(170, 200, .4, {}), k[0]) + ring(470, 200, 140, S.skinBlock(360, 100, .62, {}), k[1]) + ring(170, 540, 140, S.uterus(170, 560, .55, {}), k[2]) + ring(470, 540, 140, S.femur(460, 560, .75, {}), k[3]); }

// 4 · «طب إيه اللي بيحصل في جسمك أول ما تولّعيها؟»
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { var lit = at(u, .6, .5); return pp() + lightUp(lit) + q(500, 680, at(u, .2, .3)); }, { tr: "fade" });
shot([4, 1], fly(W, [400, 300, 1.7], 1.8), function (u, d, t) { return pp() + lightUp(1) + label(432, 300, 520, 110, "الجمرة", ORANGE, at(u, .9, .5), 26) + label(60, 300, 120, 160, "الفلتر", BROWN, at(u, 1.2, .5), 24); });
// 5 · in 10 seconds nicotine reaches the brain, dopamine… relief
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + brainV({ glow: 0, nic: at(u, .2, 1.2) }) + chip(Math.round(10 * at(u, .1, 1)) + " ثواني", 140, 90, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + brainV({ glow: 0, nic: 1 }) + chip("10 ثواني", 140, 90, ORANGE) + label(390, 560, 520, 660, "النيكوتين", GAS, at(u, .1, .5), 24); });
shot([5, 2], fly(W, [330, 330, 1.6], 1.8), function (u, d, t) { return pp() + brainV({ glow: at(u, .3, 1.2), nic: 1 }) + label(320, 360, 500, 160, "الدوبامين", GOLD, at(u, 1.0, .5), 26); });
shot([5, 3], fly([330, 330, 1.6], W, 1.8), function (u, d, t) { return pp() + brainV({ glow: 1, nic: 1 }) + ring(500, 640, 110, woman(500, 600, 1.9, { eyes: .15, mouth: "smile", brows: "neutral" }, null, { tilt: 6 }).svg, at(u, .6, .4), "#c9a24a") + chip("راحة", 330, 720, BLUE, at(u, 1.0, .3)); });
// 6 · at the same moment the arteries narrow and the heart races
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.artery(320, 330, 1.05, { narrow: 0 }) + chip("نفس اللحظة", 320, 110, DARK, at(u, .1, .3)); }, { tr: "fade" });
shot([6, 1], fly(W, [320, 330, 1.4], 1.8), function (u, d, t) { return pp() + S.artery(320, 330, 1.05, { narrow: .85 * at(u, .2, 1.6) }) + label(320, 290, 470, 160, "الشريان بيضيق", RED, at(u, 1.2, .5), 24); });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.artery(320, 200, .8, { narrow: .85 }) + S.heart(320, 540, .55, { fast: 1 }) + chip("دقات أسرع", 140, 720, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
// 7 · carbon monoxide grabs the blood 200 times harder than oxygen
function coSmoke(n) { var t = window.__t || 0, o = S.smokeUp([[320, 760], [200, 780], [440, 780]], 640, { n: 7, op: .5 }); for (var i = 0; i < n; i++) { var x = 120 + hash(i) * 400, y = 680 - ((t * 40 + hash(i + 9) * 600) % 600); o += S.co(x, y, 1.4, t * 30 + i * 50); } return o; }
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + coSmoke(Math.round(8 * at(u, .2, 1.2))) + chip("غاز", 320, 90, GAS, at(u, .1, .3)); }, { tr: "fade" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + coSmoke(8) + grow(at(u, .1, .4), 320, 360, S.co(320, 360, 5)) + chip("أول أكسيد الكربون CO", 320, 520, DARK, at(u, .3, .3)); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.rbc(320, 330, 1.7, { co: Math.round(6 * at(u, .1, 1.6)), o2: 3 }) + S.o2(470, 640, 2.4) + label(250, 300, 120, 160, "كرة دم حمرا", RED, at(u, .2, .5), 24) + chip("أكسجين O₂", 470, 710, RED, at(u, .4, .3)); }, { tr: "fade" });
shot([7, 3], fly(W, [320, 360, 1.3], 1.8), function (u, d, t) { return pp() + S.rbc(320, 330, 1.7, { co: 6, o2: 3 }) + S.o2(470, 640, 2.4) + chip("× " + Math.round(200 * at(u, .1, 1.2)), 320, 120, ORANGE, at(u, .1, .3), 34); });
// 8 · like someone took your seat on the bus… and oxygen is left standing
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.busSeat(260, 640, 1.05, {}); }, { tr: "fade" });
shot([8, 1], fly(W, [300, 480, 1.5], 1.8), function (u, d, t) { return pp() + S.busSeat(260, 640, 1.05, {}) + label(300, 560, 160, 420, "أول أكسيد الكربون قاعد", DARK, at(u, 1.0, .5), 22); });
shot([8, 2], fly([300, 480, 1.5], [500, 420, 1.5], 1.8), function (u, d, t) { return pp() + S.busSeat(260, 640, 1.05, {}) + chip("الأكسجين واقف", 520, 230, RED, at(u, 1.0, .3)); });
// 9 · out of breath on the stairs, dull skin, breath and teeth change
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + staircase() + chip("نَفَس قصير", 520, 120, BLUE, at(u, .3, .3)); }, { tr: "fade" });
shot([9, 1], fly(W, [320, 260, 1.8], 1.8), function (u, d, t) { return pp() + staircase({ eyes: .6, mouth: "open", brows: "worried" }) + chip("بشرة باهتة", 470, 140, GAS, at(u, 1.0, .3), 20); });
shot([9, 2], fly([320, 260, 1.8], W, 1.8), function (u, d, t) { return pp() + staircase() + ring(110, 120, 80, teeth(110, 120), at(u, .6, .4), BROWN) + chip("سنان صفرا", 110, 225, BROWN, at(u, .9, .3), 22); });
// 10 · link in bio (blur, the phone in a hand, the tap)
function cliff() { return S.lungs(320, 380, .95, { short: 1 }); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "in" }); }, { tr: "fade" });
// 11 · back to the cigarette: and in the long run?
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "out" }); });
shot([11, 1], fly([320, 300, 1.4], W, 1.8), function (u, d, t) { return pp() + S.hookScene({}).svg + chip("بعد سنين", 470, 110, DARK, at(u, .6, .3)) + q(540, 720, at(u, .9, .3), 120); }, { tr: "fade" });
// 12 · smoke breaks the collagen that holds the skin tight: early wrinkles, round the mouth
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.skinBlock(120, 200, 1.0, { damage: at(u, .3, 1.6) }) + label(240, 320, 230, 140, "الكولاجين", VIO, at(u, .2, .5), 24); }, { tr: "fade" });
shot([12, 1], fly(W, [300, 330, 1.5], 1.8), function (u, d, t) { return pp() + S.skinBlock(120, 200, 1.0, { damage: 1 }) + label(240, 320, 230, 180, "كولاجين مكسّر", VIO, 1, 24); });
shot([12, 2], fly([300, 330, 1.5], W, 1.8), function (u, d, t) { return pp() + S.skinBlock(120, 200, 1.0, { damage: 1 }) + label(300, 202, 520, 120, "تجعيدة", PINKL, at(u, 1.0, .5), 24); });
shot([12, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ring(320, 390, 230, S.lipsClose(320, 390, .95, { damage: at(u, .1, 1.2) }), 1, PINKL) + chip("حوالين البُق", 320, 700, PINKL, at(u, .5, .3)); }, { tr: "fade" });
// 13 · it harms the eggs: pregnancy harder, menopause 1–2 years early
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.uterus(320, 360, 1.0, { damage: 0 }) + label(530, 360, 520, 600, "البويضات", VIO, at(u, .2, .5), 24); }, { tr: "fade" });
shot([13, 1], fly(W, [480, 360, 1.7], 1.8), function (u, d, t) { return pp() + S.uterus(320, 360, 1.0, { damage: at(u, .8, 1.2) }) + label(530, 360, 520, 600, "بويضات أقل", VIO, at(u, 1.2, .5), 24); });
shot([13, 2], fly([480, 360, 1.7], W, 1.8), function (u, d, t) { return pp() + S.uterus(320, 360, 1.0, { damage: 1 }) + label(315, 260, 140, 620, "الرحم", PINKL, at(u, .9, .5), 24) + chip("الحمل أصعب", 320, 110, ORANGE, at(u, 1.2, .3)); });
shot([13, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.uterus(320, 360, 1.0, { damage: 1 }) + S.calendar(500, 140, .45, {}) + chip("سنة لسنتين بدري", 320, 720, RED, at(u, .2, .3)); });
// 14 · it drains the bones: brittle after menopause
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.femur(320, 360, 1.25, {}) + chip("العضم", 320, 720, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.femur(150, 360, 1.0, {}) + grow(at(u, .1, .4), 430, 360, S.femur(430, 360, 1.0, { porous: 1 })) + chip("عضم سليم", 200, 720, OLIVE, 1) + chip("عضم هش", 470, 720, RED, at(u, .4, .3)); }, { tr: "fade" });
shot([14, 2], fly(W, [440, 260, 1.8], 1.8), function (u, d, t) { return pp() + S.femur(150, 360, 1.0, {}) + S.femur(430, 360, 1.0, { porous: 1, crack: at(u, .9, .5) > .5 ? 1 : 0 }) + label(450, 230, 560, 100, "شرخ", RED, at(u, 1.2, .5), 24); });
// 15 · lung cancer ×25, cervical cancer ×2
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.lungs(320, 330, 1.05, {}) + chip("والأخطر", 320, 720, RED, at(u, .1, .3)); }, { tr: "fade" });
shot([15, 1], fly(W, [270, 380, 1.6], 1.8), function (u, d, t) { var k = at(u, .3, 1.2); return pp() + S.lungs(320, 330, 1.05, { tumor: k, dark: .4 * k }) + label(242, 398, 100, 160, "ورم", RED, at(u, 1.0, .5), 26) + chip("× " + Math.round(25 * at(u, 1.0, 1)), 170, 470, RED, at(u, 1.0, .3), 32); });
shot([15, 2], fly([270, 380, 1.6], W, 1.8), function (u, d, t) { return pp() + S.lungs(320, 330, 1.05, { tumor: 1, dark: .4 }) + chip("× 25", 150, 640, RED, 1, 32) + ring(500, 640, 110, S.uterus(500, 580, .55, {}), at(u, .5, .4), VIO) + chip("عنق الرحم × 2", 500, 758, VIO, at(u, .9, .3), 22); });
// 16 · on the pill and past 35, cigarettes raise the risk of clots sharply
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.pills(320, 360, 1.6, {}) + chip("حبوب منع الحمل", 320, 640, BLUE, at(u, .3, .3)); }, { tr: "fade" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.pills(320, 360, 1.6, {}) + chip("+ 35 سنة", 320, 640, ORANGE, at(u, .1, .3), 32); });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.pills(200, 200, 1.1, {}) + S.cigarette(120, 520, 1.0, -8, { L: 300 }) + T("+", 470, 260, 90, RED, 900); }, { tr: "fade" });
shot([16, 3], fly(W, [320, 520, 1.4], 1.8), function (u, d, t) { return pp() + S.pills(200, 200, 1.1, {}) + S.clot(320, 520, .95, { grow: at(u, .2, 1.4) }) + label(320, 520, 480, 380, "جلطة", RED, at(u, 1.1, .5), 26); });
// 17 · many women think slim cigarettes are lighter. No. Same poisons, in a chic shape
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + grow(at(u, .1, .4), 330, 330, S.slimVsRegular(330, 330, 1.18)); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.slimVsRegular(330, 330, 1.18) + chip("أخف؟", 320, 560, OLIVE, at(u, .1, .3), 32); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.slimVsRegular(330, 330, 1.18) + cross(320, 560, 1.8, at(u, .05, .4)); });
shot([17, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.slimVsRegular(330, 330, 1.18) + '<text x="320" y="200" text-anchor="middle" style="font:900 70px \'Noto Sans Arabic\';fill:#c3203a">=</text>' +
  chip("نيكوتين", 150, 520, GAS, at(u, .1, .3)) + chip("قطران", 320, 590, "#3a2e2a", at(u, .3, .3)) + chip("أول أكسيد الكربون", 470, 520, DARK, at(u, .5, .3), 22); });
// 18 · shisha is gentler? No. One hour can give you the smoke of 100 cigarettes
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.hookah(320, 400, 1.15, {}) + chip("أرحم؟", 520, 140, OLIVE, at(u, .4, .3), 30); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.hookah(320, 400, 1.15, {}) + cross(520, 140, 1.3, at(u, .05, .4)); });
shot([18, 2], fly(W, [320, 180, 1.9], 1.8), function (u, d, t) { return pp() + S.hookah(320, 400, 1.15, {}) + chip("ساعة", 450, 120, ORANGE, at(u, 1.0, .3)); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.round(100 * at(u, .1, 2.0)); return pp() + S.hookah(190, 400, 1.15, {}) + cigGrid(n) + chip("= " + n + " سيجارة", 480, 740, RED, at(u, .1, .3)) + chip("ساعة", 190, 740, ORANGE, 1); }, { tr: "fade" });
// 19 · it calms your nerves? No. It calms the stress nicotine itself caused when it dropped in your blood
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.hookScene({}).svg + chip("بتهدّي أعصابك؟", 320, 100, OLIVE, at(u, .3, .3)); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.hookScene({}).svg + cross(320, 120, 1.6, at(u, .05, .4)); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sweep(40, 150, 560, 400, at(u, .1, 2.0), "r", S.nicChart(60, 200, 1.0, {})) + chip("التوتر", 460, 620, RED, at(u, .6, .3)); }, { tr: "fade" });
shot([19, 3], fly(W, [330, 330, 1.4], 1.8), function (u, d, t) { return pp() + S.nicChart(60, 200, 1.0, {}) + chip("التوتر", 460, 620, RED, 1) + chip("النيكوتين في الدم", 170, 620, BLUE, at(u, .9, .3)); });
shot([19, 4], fly([330, 330, 1.4], W, 1.8), function (u, d, t) { return pp() + S.nicChart(60, 200, 1.0, {}) + chip("التوتر", 460, 620, RED, 1) + chip("النيكوتين في الدم", 170, 620, BLUE, 1) + chip("لما ينزل… تتوتري", 320, 120, DARK, at(u, .9, .3)); });
// 20 · «طب إزاي تبطّلي؟»
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.pack(320, 600, 1.4, { n: 12, open: 1 }) + q(500, 260, at(u, .2, .3), 200); }, { tr: "fade" });
// 21 · pick a day, and tell someone close to cheer you on
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.calendar(320, 400, 1.2, {}) + chip("يوم البطلان", 320, 720, RED, at(u, .4, .3)); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { var w = (window.__t || 0) * 2.2;
  return pp() + woman(210, 220, 2.6, { eyes: .9, mouth: "smile", brows: "neutral", look: [.4, 0] }, null, { turn: .3 }).svg + woman(440, 230, 2.5, { eyes: 1, mouth: "open", brows: "raised", look: [-.4, 0] }, [{ rel: [10, 150], hand: "relaxed" }, { rel: [-10 + 4 * Math.sin(w), 150], hand: "relaxed" }], { turn: -.3 }, FRIEND).svg + chip("يشجعك", 320, 90, GREEN, at(u, .5, .3)); }, { tr: "fade" });
// 22 · know when you light up: after food, with tea, when upset… and put something else in its place
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(320, 230, 3.4, { eyes: .9, mouth: "neutral", brows: "raised", look: [.5, -.6] }, null, { tilt: -5 }).svg + q(520, 180, at(u, .3, .3), 120); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ring(160, 300, 140, S.plate(160, 320, .85), at(u, .05, .4)) + ring(480, 300, 140, S.teaGlass(480, 380, .85), at(u, .5, .4)) + chip("بعد الأكل", 160, 470, ORANGE, at(u, .3, .3)) + chip("مع الشاي", 480, 470, BROWN, at(u, .8, .3)); }, { tr: "fade" });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ring(320, 360, 220, woman(320, 380, 3.4, { eyes: .8, brows: "angry", mouth: "frown" }, null, { tilt: -6 }).svg, 1) + chip("متضايقة", 320, 650, RED, at(u, .2, .3)); }, { tr: "fade" });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.cigarette(40, 260, .9, 0, { L: 300, lit: false }) + cross(190, 260, 1.4, at(u, .1, .4)) + arrow(320, 330, 320, 430, ORANGE, 5, at(u, .4, .4)) + grow(at(u, .6, .4), 200, 640, S.waterGlass(200, 690, 1.0)) + grow(at(u, .8, .4), 450, 600, S.gum(450, 600, .9)); }, { tr: "fade" });
// 23 · the craving comes like a wave and passes in a few minutes; drink water, walk, wait
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sweep(40, 60, 560, 420, at(u, .1, 2.0), "r", S.wave(60, 120, 1.0, {})) + chip("الموجة", 320, 520, BLUE, at(u, .3, .3)); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.wave(60, 120, 1.0, {}) + chip("كام دقيقة… وتعدّي", 320, 520, BLUE, at(u, .1, .3)); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { var ph = (window.__t || 0) * 4;
  var o = Object.assign({ x: 430, s: 2.3, dir: 1, lean: 3, outfit: WOM, breath: .5, face: { eyes: 1, brows: "neutral", mouth: "smile" } }, PERSON.walkPose(ph, 1)); o.y = PERSON.sideHipY(o, 740);
  return pp() + S.waterGlass(170, 720, 1.1) + PERSON.side(o).svg + '<path d="M40 742 H620" stroke="' + INK + '" stroke-width="2.4"/>' + chip("اشربي مية", 170, 200, BLUE, at(u, .1, .3)) + chip("اتمشي", 430, 120, GREEN, at(u, .5, .3)) + chip("واستني", 320, 300, DARK, at(u, 1.0, .3)); }, { tr: "fade" });
// 24 · nicotine patches or gum, with a doctor, raise your chance of staying quit
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.patchArm(320, 280, .95) + grow(at(u, .5, .4), 320, 580, S.gum(320, 580, 1.2)); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(320, 240, 2.8, { eyes: 1, mouth: "smile", brows: "neutral" }, [{ rel: [10, 150], hand: "relaxed" }, { rel: [-10, 150], hand: "relaxed" }], {}, DOC).svg + chip("مع دكتور", 320, 90, BLUE, at(u, .2, .3)); }, { tr: "fade" });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.patchArm(320, 280, .95) + S.gum(320, 580, 1.2) + check(520, 140, 1.4, at(u, .2, .5), GREEN) + chip("فرصة أكبر", 320, 740, GREEN, at(u, .5, .3)); }, { tr: "fade" });
// 25 · bottom line: shorter breath, narrower arteries, skin, bones and ovaries that age early
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.lungs(320, 360, .95, { short: 1 }) + chip("من الآخر", 320, 90, DARK, at(u, .1, .3)); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.lungs(320, 230, .55, { short: 1 }) + chip("نفس أقصر", 320, 420, BLUE, 1) + S.artery(320, 590, .7, { narrow: .8 }) + chip("شرايين بتضيق", 320, 720, RED, at(u, .4, .3)); });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + four([0, at(u, .05, .4), at(u, .3, .4), at(u, .55, .4)]); }, { tr: "fade" });
shot([25, 3], fly(W, [320, 393, 1.15], 1.8), function (u, d, t) { return pp() + four() + chip("بتكبر قبل وقتها", 320, 370, ORANGE, at(u, .3, .3), 30); });
// 26 · the strangest: 12 hours after the last cigarette, carbon monoxide is back to normal
shot(26, still(W[0], W[1], W[2]), function (u, d, t) { var h = 12 * at(u, .2, 2.0); return pp() + S.clock(320, 330, 1.5, h, { sweep: 1 }) + chip(Math.round(h) + " ساعة", 320, 640, ORANGE, at(u, .1, .3), 30); }, { tr: "fade" });
shot([26, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.clock(320, 330, 1.5, 12, { sweep: 1 }) + chip("من آخر سيجارة", 320, 640, DARK, at(u, .1, .3)); });
shot([26, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, 1.6); return pp() + S.rbc(320, 380, 1.6, { co: Math.round(6 * (1 - k)), o2: Math.round(3 + 6 * k) }) + chip("أول أكسيد الكربون بيخرج", 320, 110, DARK, at(u, .1, .3), 22); }, { tr: "fade" });
shot([26, 3], fly(W, [320, 400, 1.3], 1.8), function (u, d, t) { return pp() + S.rbc(320, 380, 1.6, { o2: 9 }) + chip("طبيعي", 320, 700, GREEN, at(u, .9, .3), 30) + check(500, 180, 1.2, at(u, 1.1, .5), GREEN); });
// 27 · after a year, heart disease risk halves
shot(27, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.heart(320, 330, .75, {}) + chip("بعد سنة", 320, 90, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([27, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.heart(320, 300, .62, {}) + S.bar(120, 640, 1, 1 - .5 * at(u, .2, 1.4), RED) + chip("النص", 320, 730, RED, at(u, 1.2, .3)); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + S.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) s += G('translate(-16 -50) scale(.95)', S.hookScene({ light: clamp(t / 1.2) }).svg);
  else if (li === 1) s += G('translate(-16 -40) scale(.95)', '<rect x="0" y="0" width="640" height="786" fill="#eee5d0"/>' + S.heart(320, 300, .7, { fast: 1 }) + S.cigarette(40, 640, .62, -6, { L: 300 }) + S.pack(440, 770, .85, { n: 19 }) + chip("= ⅓ ضرر العلبة", 470, 480, RED, 1, 24));
  else s += G('translate(-16 -40) scale(.95)', '<rect x="0" y="0" width="640" height="786" fill="#eee5d0"/>' + four() + chip("القلب", 170, 360, RED, 1, 20) + chip("البشرة", 470, 360, PINKL, 1, 20) + chip("المبايض", 170, 700, VIO, 1, 20) + chip("العضم", 470, 700, BROWN, 1, 20));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + S.DEFS + S.cigarette(10, 120, .32, -20, { L: 300 }) + S.smokeUp([[100, 90]], 90, { n: 3, op: .5 }); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + S.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + S.heart(90, 140, .28, {}) + S.rbc(230, 140, .55, { co: 3, o2: 2 }) + S.uterus(380, 150, .3, {}) + S.femur(520, 150, .38, {}) +
    callout("1", 40, 40, ease(u / .3)) + callout("2", 190, 40, ease(u / .3 - .5)) + callout("3", 330, 40, ease(u / .3 - 1)) + callout("4", 480, 40, ease(u / .3 - 1.5));
};
