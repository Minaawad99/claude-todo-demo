window.CHUNKS = [[0.0], [0.0, 0.3704, 0.7593], [0.0, 0.2533, 0.4667, 0.7333], [0.0, 0.4194], [0.0, 0.3191, 0.6304], [0.0, 0.4388], [0.0, 0.2419, 0.5957], [0.0, 0.2542, 0.4676, 0.705], [0.0], [0.0, 0.2481, 0.562, 0.7316], [0.0, 0.3835, 0.5808, 0.7011, 0.8647], [0.0, 0.6298], [0.0, 0.5143], [0.0, 0.465, 0.6218], [0.0, 0.2371, 0.6564], [0.0, 0.217, 0.5189, 0.8632], [0.0, 0.305, 0.4275, 0.5925, 0.86], [0.0, 0.6119], [0.0, 0.2087, 0.4453, 0.7117, 0.8628], [0.0, 0.1587, 0.3978, 0.5739, 0.6804, 0.8761], [0.0, 0.1533, 0.4046, 0.6025, 0.7487, 0.8627], [0.0, 0.2844, 0.5261, 0.7986], [0.0, 0.2885, 0.692, 0.859], [0.0, 0.2352, 0.5342, 0.7329], [0.0], [0.0, 0.6304]];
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

// ── «جلدة الغسالة» — shots. Drawings: washer.js, seal.js, cut.js, things.js, people.js, more.js (WM.*, from real photos, ../refs/SOURCES.md),
// approved on ../review-drawings.jpg. Camera: dead still, then an eased fly onto the part being talked about.
// People: person kit + measured movements (mocap clips closeWasher, smellCloth, coughFist). The door's swing, the thumb and the wiping path: measured on real clips.
var Z = KH, W = [320, 393, 1], Q = { RED: "#b3231c", TEAL: "#2f7a45", BLUE: "#2f5a99", OR: "#bd552f", GOLD: "#a06a0a", PUR: "#6d1f8a", BR: "#7a5233", INK: "#2a2016" };
(function () { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS + PR.DEFS + (window.BR && BR.DEFS || ""); document.body.insertBefore(s, document.body.firstChild); })();   // gradients once, first in the page
// the drawings carry their own shading (approved without the automatic edge filter)
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK(line, chunk, delay, length) = 0→1 from there
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function LK(l, c, dl, len) { return clamp((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
// camera: from a, then flies [line, chunk, delay, length, [x, y, zoom]]
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1"' + (start === 11 ? "" : ' direction="ltr"') + ">" + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" direction="rtl" text-anchor="middle" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", bx(0, 0, sz, txt, col, txt.length * sz * .62 + 32)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .64 + 28, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), ex = lerp(px, ax, a), ey = lerp(py, ly, a), d = "M" + f(px) + " " + f(py) + " L" + f(ex) + " " + f(ey);
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="5" fill="#2a2016" stroke="#fff" stroke-width="1.6"/>' + op(b, bx(lx, ly, sz, txt, col, w)); }
function arw(a, b, col, w, bend, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var mx = (a[0] + b[0]) / 2 + (bend || 0), my = (a[1] + b[1]) / 2 - Math.abs(bend || 0) * .4, e = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], m = [lerp(a[0], mx, k), lerp(a[1], my, k)]; if (bend) e = [(1 - k) * (1 - k) * a[0] + 2 * k * (1 - k) * mx + k * k * b[0], (1 - k) * (1 - k) * a[1] + 2 * k * (1 - k) * my + k * k * b[1]]; var an = Math.atan2(e[1] - m[1], e[0] - m[0]) * 57.3, d = "M" + f(a[0]) + " " + f(a[1]) + "Q" + f(m[0]) + " " + f(m[1]) + " " + f(e[0]) + " " + f(e[1]); w = w || 9;
  return '<path d="' + d + '" stroke="#2a2016" stroke-width="' + (w + 4) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"/><path d="M-4 ' + (-w * 1.7) + "L" + (w * 2.4) + " 0L-4 " + (w * 1.7) + 'Z" fill="' + col + '" stroke="#2a2016" stroke-width="2" transform="translate(' + f(e[0]) + " " + f(e[1]) + ") rotate(" + f(an) + ')"/>'; }

function pin(x, y, k, s) { k = pop(k); return k <= 0 ? "" : k === 1 ? s : G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 1000) / 1000 + ") translate(" + f(-x) + " " + f(-y) + ")", s); }   // s grows out of (x, y)
function rise(k, d, s) { k = clamp(k); return k <= 0 ? "" : op(k * 2, G("translate(0 " + f((1 - ease(k)) * d) + ")", s)); }
var p_ = PR.pth, WALL = '<rect width="640" height="786" fill="#dfe9ee" opacity=".55"/>', SKYW = '<rect x="-200" y="-200" width="1040" height="800" fill="#e7f0f3" opacity=".6"/>';
function q_(x, y, s, k) { return pin(x, y, k, '<text x="' + x + '" y="' + f(y + s * .33) + '" text-anchor="middle" style="font:800 ' + s + 'px \'Noto Sans Arabic\';fill:#bd552f;paint-order:stroke;stroke:#fbf3e0;stroke-width:12px;stroke-linejoin:round">؟</text>'); }
// a real thumb pushing a real plunger: slow and even, in small steps (clip syr_vial)
function push(k) { k = clamp(k); return clamp(k + .012 * Math.sin(k * 31)); }
var g_ = PR.g, at_ = PR.at, END = { lcd: "END" };
function FD(o) { var c = o.door > .5 ? "#bfcac7" : "#4f5a60"; return '<rect x="-400" y="-400" width="1500" height="1800" fill="' + c + '"/>' + WM.fold(o); }
function big(x, y, s, o) { return at_(x, y, s, WM.front(Object.assign({ a: null }, o))); }
function wall(c) { return '<rect x="-400" y="-400" width="1440" height="1600" fill="' + (c || "#dfe9ee") + '" opacity=".55"/>'; }

// ── 4 · the mistake: she shuts the door the moment it ends ──
sc(4, flies([300, 400, 1.08], [[4, 1, -.1, .9, [262, 430, 1.38]]]), function (u, t) { return wall() + WM.closer({ t: Math.min(3.1, .1 + u * .96), x: 244, y: 452, s: .86, px: 506, ps: 1.72, fy: 742 }); });
// ── 5 · the seal; without it the water runs out ──
sc(5, flies([330, 393, 1], [[5, 0, .15, .7, [190, 400, 1.18]]]), function (u, t) { return G("translate(20 40)", WM.cut({ water: 1, hl: 1 })) + lab(142, 508, 92, 640, "الجلدة", Q.OR, (u - .2) / .4) + lab(142, 300, 92, 190, "الجلدة", Q.OR, (u - .3) / .4); });
sc([5, 1], flies([190, 400, 1.18], [[5, 1, .25, .85, [140, 560, 1.55]]]), function (u, t) { return G("translate(20 40)", WM.cut({ seal: false, water: 1, leak: clamp((u - .05) / .3) })) + pin(56, 420, (u - .35) / .35, CI.no(56, 420, 34)); });
// ── 6 · folded like an accordion, because the drum shakes ──
sc(6, flies([340, 230, 1.45], [[6, 1, -.2, .75, W]]), function (u, t) { var sk = LK(6, 2, -.05, .25), k = lerp(.92, .5 + .42 * Math.cos(T_(6, 2) * 6.2), sk), sh = 7 * sk * Math.sin(t * 22), up = LK(6, 1, -.25, .45);
  return PR.clip("M-200 -200H840V360H-200Z", G("translate(" + f(-10 + sh) + " -735) scale(1.95)", WM.cut({ water: 1, hl: 1, fold: 1 }))) + p_("M-200 360H840", Q.INK, 3) + op(sk, CI.arrow(470, 56, 390, 56, "#bd552f", 16) + CI.arrow(510, 56, 590, 56, "#bd552f", 16)) + rise(up, 160, WM.accordion(lerp(158, 112, k), 400, .82, { open: k })); });
// ── 7 · the bottom fold keeps the water, the lint, the soap ──
sc(7, flies([320, 430, 1.02], [[7, 1, -.1, .9, [286, 535, 1.5]], [7, 3, .5, .9, [330, 520, 1.2]]]), function (u, t) { return FD({ door: 1, water: lerp(.02, 1, KK(7, 1, -.05, 1.0)), dirt: KK(7, 3, -.1, .8) }) + op(1 - LK(7, 3, .3, .3), lab(268, 552, 210, 420, "مية واقفة", "#2f7fa8", KK(7, 1, .55, .4), 20)) + lab(300, 616, 450, 730, "وبر وصابون", "#7a5a3a", KK(7, 3, .55, .4), 24); });
// ── 8 · and then the door is shut ──
sc(8, still(320, 393, 1), function (u, t) { var a = u < .15 ? 74 : 74 * (1 - sm(.15, .95, u)), X = [322, 380, 1.5], h = WM.doorPt(a, 118, 20, -8), p = 5 * sm(.95, 1.05, u); return wall() + g_("translate(" + X[0] + " " + X[1] + ") scale(" + X[2] + ")", WM.front({ a: a, mold: .6, lcd: "END" })) + g_("translate(" + f(X[0] + X[2] * h[0] + 8 - p) + " " + f(X[1] + X[2] * h[1]) + ") scale(-.56 .56)", WM.pressHand(0, 0, 1, 0)); });
// ── 9 · the water turns to vapour with no way out; like a lunch box left in a school bag ──
sc(9, flies([320, 420, 1.05], [[9, 1, -.1, .9, [320, 330, 1.22]]]), function (u, t) { return FD({ door: 0, water: lerp(1, .72, clamp(u / 1.6)), dirt: 1, vap: clamp(u / .5), mold: .22 }); });
sc([9, 2], flies([430, 330, 1.25], [[9, 3, -.15, .85, W]]), function (u, t) { var k = LK(9, 3, -.15, .45); return rise(k, 90, WM.bag(174, 760, .86, { inside: 1 })) + pin(446, 420, u / .35, WM.lunch(446, 300, .3, { fur: 1 })) + op((u - .3) / .3, WM.stink(446, 150, 1)); });
// ── 10 · dark, damp and fed: the mould grows; the black spots are the mould itself ──
sc(10, flies([320, 400, 1.02], [[10, 1, -.1, .9, [300, 525, 1.4]]]), function (u, t) { return FD({ door: 0, water: .75, dirt: 1, vap: 1, mold: lerp(.22, .5, ease(u / 1.4)) + .5 * KK(10, 1, 0, .8) }); });
sc([10, 2], flies([330, 380, 1.0], [[10, 3, -.1, .85, [300, 470, 1.45]]]), function (u, t) { return G("translate(-140 0) scale(.945)", WM.pull({ k: .86 + .14 * ease(u / .5) })); });
sc([10, 4], flies(W, [[10, 4, .15, .85, [440, 220, 1.3]]]), function (u, t) { var k = ease((u + .1) / .5), x = lerp(330, 440, k), y = lerp(560, 230, k); return FD({ door: 0, water: .75, dirt: 1, vap: 1, mold: 1 }) + (k > 0 ? op(k * 3, PR.lens({ fx: 330, fy: 560, x: x, y: y, r: 180 * k + .1, fr: 40 }, G("translate(" + f(x) + " " + f(y) + ")", WM.spores(380, 380, 1)))) : "") + op((u - .35) / .25, chip(440, 440, "تحت الميكروسكوب", Q.BLUE, (u - .35) / .3, 20)); });
// ── 11–12 · the link line, then back to the seal ──
function sealed(k) { return wall() + big(320, 400, 1.35, { mold: 1 }); }
sc(11, still(320, 393, 1), function (u, t) { var back = t >= CS(12); return LINKHOOK.frame(sealed(), back ? t - CS(12) : u, { phase: back ? "out" : "in" }); });   // one shot, so the phone is never seen twice in a crossfade
sc([12, 1], flies(W, [[12, 1, .1, .85, [320, 440, 1.3]]]), function (u, t) { return sealed() + pin(320, 360, (u - .2) / .4, '<text x="320" y="425" text-anchor="middle" style="font:800 190px \'Noto Sans Arabic\';fill:#bd552f;paint-order:stroke;stroke:#fbf3e0;stroke-width:16px;stroke-linejoin:round">؟</text>'); });
// ── 13–14 · the count: about 100 on top, 31,000 at the bottom ──
sc(13, flies([320, 300, 1.0], [[13, 1, -.15, .8, [250, 190, 1.55]], [13, 2, -.1, .85, [200, 610, 1.5]], [14, 0, -.1, .85, [340, 330, 1.3]], [14, 2, -.2, .75, [440, 610, 1.45]], [14, 2, .95, .8, W]]), function (u, t) {
  var b = KK(14, 2, -.1, .95), N2 = Math.round(31000 * b / 100) * 100, n1 = 9 * LK(13, 2, -.1, .9);
  return at_(320, 236, .98, WM.front({ a: null, mold: 1, clear: 1, noshade: true })) + '<rect x="-200" y="452" width="1040" height="700" fill="#eee5d0"/>' + p_("M-200 452H840", Q.INK, 3) + lab(302, 128, 110, 66, "من فوق", Q.TEAL, KK(13, 1, 0, .45) * (1 - LK(14, 0, -.2, .25)), 24) + lab(322, 332, 512, 402, "من تحت", Q.RED, KK(14, 0, 0, .45), 24) +
    WM.petri(166, 590, 116, { n: Math.round(n1), sd: 3 }) + WM.petri(474, 590, 116, { n: Math.round(420 * b), sd: 7 }) + chip(166, 748, "فوق: 100", Q.TEAL, LK(13, 2, .35, .35), 24) + (b > 0 ? chip(474, 748, "تحت: " + N2.toLocaleString("en-US"), Q.RED, LK(14, 2, -.1, .3), 24) : ""); });
// ── 15 · fifty household machines ──
sc(15, flies([320, 210, 1.7], [[15, 1, -.25, .9, W]]), function (u, t) { var k = KK(15, 2, -.05, 1.5); return WM.fifty(88, 78, 1, k) + chip(450, 744, "50 غسالة", Q.INK, LK(15, 1, 0, .35), 24) + (k > 0 ? chip(170, 744, Math.round(82 * k) + "%", Q.RED, LK(15, 2, 0, .35), 34) : ""); });
// ── 16 · your clothes: a musty smell on a clean towel ──
sc(16, flies([300, 400, 1.04], [[16, 2, -.1, .9, [330, 250, 1.4]]]), function (u, t) { var c = Math.min(4.4, .35 + u), m = WM.smell({ t: c, x: 236, fy: 756, s: 1.8 }); return wall() + m.svg + m.tow + m.over + op(LK(16, 1, 0, .4), WM.stink(m.hand[0] + 50, m.hand[1] + 30, .9)); });
// ── 17 · harder on anyone with asthma or allergies ──
sc(17, flies([310, 393, 1.02], [[17, 1, -.1, .9, [330, 370, 1.16]]]), function (u, t) { var m = WM.cough(226, 850, 3, Math.min(2.9, .5 + u)); return wall() + m.svg + pin(492, 640, (u - .25) / .4, SM.inhaler(488, 590, .92, 0, {})) + WM.air([[470, 130], [540, 210], [430, 230], [580, 110], [390, 120], [500, 300], [330, 170], [590, 300], [440, 60]], 1.25); });
// ── 18 · what else feeds it: too much soap, softener, cold washes ──
sc(18, flies([320, 300, 1.12], [[18, 2, -.1, .9, [320, 520, 1.22]]]), function (u, t) { var k = LK(18, 2, -.1, .5); return pin(176, 470, (u - .1) / .4, WM.deterg(176, 476, .43, {})) + pin(452, 470, (u - .4) / .4, WM.soft(452, 476, .43, {})) + op(clamp(1 - LK(18, 1, -.35, .3)), q_(320, 130, 130, u / .4)) +
  rise(k, 90, '<g transform="translate(320 640)"><clipPath id="flm"><rect x="-290" y="-120" width="580" height="250" rx="14"/></clipPath><g clip-path="url(#flm)">' + WM.film(600, 270, { gs: 1.1 }) + '</g><rect x="-290" y="-120" width="580" height="250" rx="14" fill="none" stroke="#2a2016" stroke-width="4"/></g>'); });
sc([18, 3], flies([320, 300, 1.12], [[18, 4, -.15, .75, [360, 420, 1.0]]]), function (u, t) { var k = KK(18, 4, -.2, .5), x = lerp(320, 476, k), y = lerp(480, 610, k); return wall("#cfe3ee") + big(300, 370, 1.12, { a: 0, rot: t * 150, lcd: "20°", lcdc: "#6fc7ff", prog: 1 }) + op(1 - k, chip(300, 24, "مية باردة", "#2f7fa8", (u - .1) / .35, 26)) +
  (k > 0 ? op(k * 3, PR.lens({ fx: 300, fy: 470, x: x, y: y, r: 138 * k + .1, fr: 30 }, G("translate(" + f(x) + " " + f(y) + ")", WM.film(300, 300, { gs: 1 })))) + pin(476, 700, LK(18, 4, .25, .35), CI.no(580, 716, 36)) : ""); });
// ── 19 · bleach with vinegar does not clean better: it gives off a toxic gas ──
sc(19, flies([320, 420, 1.04], [[19, 1, -.1, .9, [320, 500, 1.18]], [19, 3, -.15, .6, W]]), function (u, t) { var no = LK(19, 3, 0, .3), gone = LK(19, 4, .1, .3), k = LK(19, 4, -.05, .7); return pin(170, 762, LK(19, 0, .15, .4), WM.bleach(170, 762, .5, {})) + pin(478, 762, LK(19, 1, .1, .4), WM.vinegar(478, 762, .52, {})) + op(k, WM.gas(330, 400, 1.2)) + pin(320, 86, LK(19, 5, -.05, .35), WM.skull(320, 86, 1.05)) +
  (no > 0 ? op(1 - gone, G("translate(320 330) rotate(-5) scale(" + f(lerp(1.7, 1, ease(LK(19, 3, -.02, .2))) * 100) / 100 + ")", '<rect x="-130" y="-66" width="260" height="126" rx="16" fill="#fffdf6"/><rect x="-130" y="-66" width="260" height="126" rx="16" fill="none" stroke="#d2322a" stroke-width="12"/><text x="0" y="38" text-anchor="middle" direction="rtl" style="font:400 118px Lalezar;fill:#d2322a">لأ</text>')) : "") + pin(326, 640, LK(19, 4, .2, .35), CI.no(326, 640, 50)); });
// ── 20 · wipe it, leave it ajar, once a month empty on the hottest cycle ──
function wiping(u, o) { var w = WM.wipePt(Math.max(0, u)), x = 330 + w[0] * 1.25, y = 520 - Math.pow(w[0] / 90, 2) * 26 + w[1] * .16; o = o || {}; return G("translate(320 230) scale(2.6)", WM.front({ a: null, mold: o.mold == null ? .15 : o.mold, noshade: true })) + G("translate(" + f((1 - ease(o.k == null ? 1 : o.k)) * 300) + " " + f((1 - ease(o.k == null ? 1 : o.k)) * 330) + ")", WM.wipeHand(x, y, .95, 0)); }
sc(20, flies([320, 420, 1.0], [[20, 1, -.15, .8, [320, 500, 1.22]]]), function (u, t) { return wiping(u - .5, { k: (u - .1) / .45, mold: lerp(.7, .05, KK(20, 1, .1, 1.1)) }); });
sc([20, 2], flies(W, []), function (u, t) { return wall() + at_(320, 400, 1.24, WM.front({ a: 46 * ease(u / .7) + 3 * Math.sin(t * 1.4), mold: 0, lcd: "END" })) + op((u - .35) / .3, WM.breeze(610, 440, 390, 420)) + pin(72, 712, (u - .55) / .35, CI.yes(72, 712, 46)); });
sc([20, 3], flies(W, [[20, 5, -.2, .8, [330, 220, 1.55]]]), function (u, t) { var hot = LK(20, 5, -.1, .4); return wall() + at_(320, 400, 1.2, WM.front({ a: 0, rot: LK(20, 4, 0, .3) * t * 160, lcd: hot > .3 ? "90°" : "30°", lcdc: hot > .3 ? "#ff6a3c" : "#7fe0c0", prog: 1 })) + pin(104, 690, (u - .02) / .4, WM.month(104, 690, .78, "كل شهر")); });
// ── 21 · a small child in the house: dry it and shut it ──
sc(21, flies([340, 420, 1.0], [[21, 0, .35, .85, [400, 470, 1.25]], [21, 1, -.1, .6, W]]), function (u, t) { return wall() + WM.obl(250, 440, .84, { a: 0 }) + WM.toddler({ x: 420, s: 1.28, fy: 716, to: [338, 480], to2: [330, 452] }).svg + pin(150, 96, LK(21, 1, .1, .4), WM.lock(150, 96, 1.1)); });
sc([21, 2], flies([320, 393, 1.0], [[21, 3, -.35, .8, [320, 384, 1.1]]]), function (u, t) { var c = LK(21, 3, -.05, .55); return wall("#e9d3cb") + at_(320, 420, 1.3, WM.front({ a: 74 * (1 - c * c) + 2 * Math.sin(t * 1.3) * (1 - c), mold: 0, lcd: "END" })) + pin(124, 120, (u - .3) / .4, CI.warn(124, 120, .95)); });
// ── 22 · the odd fact: it washed at 65, but the seal likely never got there ──
sc(22, flies([320, 400, 1.04], [[22, 1, -.15, .85, [330, 210, 1.6]]]), function (u, t) { var h = LK(22, 1, -.05, .4); return wall("#d5e6e2") + at_(320, 410, 1.24, WM.front({ a: 0, rot: t * 150, lcd: h > .2 ? "65°" : "--", lcdc: h > .2 ? "#ff6a3c" : "#7fe0c0", prog: 1 })) + op(1 - h, chip(320, 726, "غسالة المستشفى", Q.INK, (u - .1) / .35, 22)); });
sc([22, 2], flies(W, [[22, 2, .1, .95, [170, 480, 1.6]]]), function (u, t) { return G("translate(20 40)", WM.cut({ water: 1, heat: 1, hlc: "#4fa3d6" })) + op(1 - LK(22, 3, .0, .3), chip(350, 330, "المية 65°", Q.RED, (u - .05) / .3, 24)) + lab(142, 508, 170, 640, "الجلدة أبرد", "#2f7fa8", LK(22, 3, -.2, .45), 20); });
// ── 23 · so wipe it by hand too; and none of the babies got sick ──
sc(23, flies([320, 440, 1.1], [[23, 1, -.1, .85, [330, 520, 1.45]]]), function (u, t) { return wiping(u + .6, { mold: lerp(.45, 0, ease(u / 1.5)) }); });
sc([23, 2], flies([290, 330, 1.0], [[23, 3, -.1, .9, [250, 400, 1.32]]]), function (u, t) { return wall("#d5e6e2") + WM.incubator(-78, 130, .62, { germs: 0 }) + pin(520, 690, LK(23, 3, .15, .4), CI.yes(420, 640, 44)); });

// ── the hook card (608×660): the thumb shuts the door; what is hiding under the lip; it goes home with the clothes; the German ward ──
SCENE.intro = function (svg, t, li) { window.__t = t; var L1 = CS(1), L2 = CS(2), KID = L1 + 1.5, s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g direction="ltr" clip-path="url(#inC)"><rect width="608" height="660" fill="#e9dfc8"/>';
  function C3(c, z, inner) { return G("translate(304 330) scale(" + z.toFixed(4) + ") translate(" + f(-c[0]) + " " + f(-c[1]) + ")", inner); }
  var a = ease((t - L1 + .12) / .3), b = ease((t - KID + .15) / .3), c = ease((t - L2 + .15) / .35);
  if (a < 1) { var an = 74 * (1 - sm(.12, 1.05, t)), X = [322, 380, 1.5], h = WM.doorPt(an, 118, 20, -8), p = 5 * sm(1.05, 1.2, t);
    s += C3([330, 400], 1.0, paper() + wall() + g_("translate(" + X[0] + " " + X[1] + ") scale(" + X[2] + ")", WM.front({ a: an, mold: 1, lcd: "END" })) + g_("translate(" + f(X[0] + X[2] * h[0] + 8 - p) + " " + f(X[1] + X[2] * h[1]) + ") scale(-.56 .56)", WM.pressHand(0, 0, 1, 0))); }
  if (a > 0 && b < 1) { var q = t - L1, z = lerp(1.0, 1.28, ease((q - .75) / .8)); s += op(a, C3([lerp(320, 300, ease((q - .75) / .8)), lerp(380, 440, ease((q - .75) / .8))], z, G("translate(-140 0) scale(.945)", WM.pull({ k: sm(-.05, .75, q) })))); }
  if (b > 0 && c < 1) { var m = WM.family(), w = t - KID, GR = [[196, 330], [236, 372], [184, 402], [262, 318], [214, 446], [420, 548], [446, 580], [414, 596], [180, 560], [262, 600]].filter(function (_, i) { return w > .1 + i * .06; }), k = ease((w - .35) / .5), lx = lerp(440, 490, k), ly = lerp(566, 170, k), i, wv = '<rect x="-130" y="-130" width="260" height="260" fill="#eab02f"/>';
    for (i = -9; i < 10; i++) wv += p_("M" + (i * 16) + " -130Q" + (i * 16 + 9) + " 0 " + (i * 16) + " 130", "#a8740f", 5) + p_("M" + (i * 16 + 4) + " -130Q" + (i * 16 + 13) + " 0 " + (i * 16 + 4) + " 130", "#ffe28a", 2.4) + PR.pth("M-130 " + (i * 16) + "Q0 " + (i * 16 + 8) + " 130 " + (i * 16), "#c98f1d", 4, ' stroke-dasharray="11 9"');
    s += op(b, C3([330, 393], .9, paper() + wall() + m.dad.svg + m.kid.svg + WM.germs(GR, .62) + (k > 0 ? PR.lens({ fx: 440, fy: 566, x: lx, y: ly, r: 124 * k + .1, fr: 26 }, G("translate(" + f(lx) + " " + f(ly) + ")", wv + WM.germs([[-50, -44], [22, -62], [66, -10], [-18, 4], [-70, 30], [30, 44], [-24, 76], [82, 58], [-92, -20]], 1.5))) : ""))); }
  if (c > 0) { var v = t - L2, g1 = ease((v - .95) / .6), g3 = LK(2, 0, 1.9, .5); s += op(c, C3([lerp(320, 320, g1), lerp(270, 393, g1)], lerp(1.12, .86, g1), paper() + wall("#d5e6e2") + WM.incubator(20, 60, .462, { germs: g3 > .3 ? 1 : 0 }) + pin(150, 740, (v - 1.0) / .4, at_(150, 628, .4, WM.front({ a: 0, rot: t * 120, lcd: "65°", noshade: true }))) + op(g3, CI.arrow(252, 560, 330, 470, "#d8382b", 20)) +
    chip(440, 654, "غسالة بيت عادية", Q.TEAL, (v - 1.15) / .35, 21) + chip(440, 590, "بكتيريا مقاومة للمضادات", Q.BLUE, (v - 2.35) / .35, 21) + chip(440, 520, "13 مولود", Q.RED, (v - 3.7) / .35, 30))); }
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return '<rect x="18" y="40" width="146" height="146" fill="#cfe0d8"/>' + at_(91, 110, .235, WM.front({ a: 0, rot: t * 160, lcd: "END" })); };
SCENE.outro = function (svg, u, t) { window.__t = t; var w = WM.wipePt(u); return '<g direction="ltr"><rect width="600" height="280" fill="#e9dfc8"/>' + at_(100, 134, .42, WM.front({ a: null, mold: .1 })) + '<clipPath id="ouA"><rect width="198" height="280"/></clipPath><g clip-path="url(#ouA)">' + WM.wipeHand(108 + w[0] * .28, 196 + w[1] * .05, .3, 0) + "</g>" + at_(300, 134, .42, WM.front({ a: 46 + 3 * Math.sin(t * 1.4), mold: 0, lcd: "END" })) + at_(500, 134, .42, WM.front({ a: 0, rot: t * 160, lcd: "90°", lcdc: "#ff6a3c", prog: 1 })) + callout("1", 30, 34, ease(u / .3)) + callout("2", 226, 34, ease(u / .3 - .5)) + callout("3", 426, 34, ease(u / .3 - 1)) + "</g>"; };
