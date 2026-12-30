window.CHUNKS = [[0.0], [0.0], [0.0, 0.5333], [0.0, 0.4194], [0.0], [0.0, 0.3284, 0.6985], [0.0, 0.2804, 0.4268, 0.6526, 0.9206], [0.0, 0.4139, 0.8175], [0.0], [0.0, 0.2251, 0.536, 0.7216], [0.0], [0.0, 0.6197], [0.0, 0.2776, 0.6179], [0.0, 0.1815, 0.4783, 0.7599], [0.0, 0.203, 0.5788, 0.8423], [0.0, 0.4362], [0.0, 0.383, 0.6605, 0.8778], [0.0, 0.3884, 0.6177], [0.0, 0.2857, 0.5536, 0.9286], [0.0, 0.222, 0.4268, 0.6707], [0.0, 0.2082, 0.5386, 0.7961], [0.0, 0.6157], [0.0, 0.2276, 0.4049, 0.6026, 0.8489], [0.0, 0.2834, 0.4423, 0.6792, 0.7976], [0.0], [0.0]];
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

// ── «التصبغات بترجع ليه؟» — shots. The drawings are the approved panels (panels.js) over ML.*; here they get the clock and the camera.
// Camera: dead still on a drawing, then one eased fly onto the part being named. Every move and label is tied to a caption chunk.
(function () {
var Z = KH, M = MS, Q = KO, O = "#bd552f", B = "#4a6f8a", OL = "#5e653a", RD = "#a3262a", VI = "#7a3fa0", INKC = "#2a2016", W0 = [320, 393, 1];
var FULL = { x0: -400, x1: 1500, y0: -600, y1: 1500 };
function pp(s) { return paper() + Z.DEFS + WX.DEFS + ML.DEFS + '<g data-flat="1">' + s + '</g>'; }   // the drawings carry their own shading
function sm(a, b, x) { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }
function S(l, c) { return window.__t - startOf([l, c || 0]); }                                       // seconds since a caption chunk
function KK(l, c, dl, du) { return sm(0, du || .45, S(l, c) - (dl || 0)); }
function cl(x, y, z) { return [Math.max(320 / z, Math.min(640 - 320 / z, x)), Math.max(393 / z, Math.min(786 - 393 / z, y)), z]; }   // never past the edge of the drawing
function cam(l, c, a, keys) { var s = startOf([l, c]); return camPath(a, keys.map(function (q) { return [startOf([q[0], q[1]]) + q[2] - s, q[4] || 1.8, q[3]]; })); }
function op(k, g) { return k <= 0 ? "" : k >= 1 ? g : '<g opacity="' + k.toFixed(3) + '">' + g + '</g>'; }
function lin(a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }
function tilt(x, y, a, s, g) { return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ') scale(' + (+s).toFixed(4) + ')', g); }
function popAt(x, y, k, s) { k = pop(k); return k <= 0 ? "" : '<g transform="translate(' + x + ' ' + y + ') scale(' + k.toFixed(3) + ') translate(' + -x + ' ' + -y + ')">' + s + '</g>'; }
function chip(x, y, txt, col, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var w = txt.length * 14 + 30; return '<g transform="translate(' + x + ' ' + y + ') scale(' + (+k).toFixed(3) + ')"><rect x="' + (-w / 2) + '" y="-22" width="' + w + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 6, 22, "#fbf8f1", 800) + '</g>'; }
function lab(px, py, lx, ly, txt, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var w = txt.length * 13 + 26, ax = lx < px ? lx + w / 2 : lx - w / 2, k1 = clamp(k * 1.7), ex = lerp(px, ax, k1), ey = lerp(py, ly, k1), kp = pop((k - .5) * .8);
  return '<path d="M' + px + ' ' + py + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="M' + px + ' ' + py + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#2a2016" stroke-width="1.6"/><circle cx="' + px + '" cy="' + py + '" r="4.5" fill="#2a2016" stroke="#fff" stroke-width="1.5"/>' +
    (kp > 0 ? '<g transform="translate(' + lx + ' ' + ly + ') scale(' + kp.toFixed(3) + ')"><rect x="' + (-w / 2) + '" y="-19" width="' + w + '" height="36" rx="7" fill="' + col + '"/>' + T(txt, 0, 7, 20, "#fbf8f1", 800) + '</g>' : ""); }
function arr(P, col, w, k) { k = clamp(k == null ? 1 : k); if (k <= .04) return ""; var q = [], n = 14, i; for (i = 0; i <= n; i++) { var p = M.at(P, k * i / n); q.push([p.x, p.y]); }
  var b = q[n], a = q[n - 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]), s = w * 2.6, d = Z.CR(q), H = [0, 2.2, -2.2].map(function (r) { return f(b[0] + Math.cos(an + r) * s) + " " + f(b[1] + Math.sin(an + r) * s); }).join(" L");
  return '<path d="' + d + '" stroke="#fff" stroke-width="' + (w + 6) + '" fill="none" stroke-linecap="round"/><path d="M' + H + ' Z" fill="' + col + '" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"/><path d="M' + H + ' Z" fill="' + col + '"/>'; }
function crossK(x, y, r, k) { k = clamp(k); if (k <= 0) return ""; var a = clamp(k * 2), b = clamp(k * 2 - 1), d = 'M' + f(x - r) + ' ' + f(y - r) + ' L' + f(x - r + 2 * r * a) + ' ' + f(y - r + 2 * r * a) + (b > 0 ? ' M' + f(x + r) + ' ' + f(y - r) + ' L' + f(x + r - 2 * r * b) + ' ' + f(y - r + 2 * r * b) : ""); return '<path d="' + d + '" stroke="#fff" stroke-width="' + f(r * .48 + 8) + '" stroke-linecap="round"/><path d="' + d + '" stroke="#c0261f" stroke-width="' + f(r * .4) + '" stroke-linecap="round"/>'; }
function checkK(x, y, r, k) { k = clamp(k); if (k <= 0) return ""; var a = clamp(k * 3), b = clamp((k - .333) * 1.5), d = 'M' + f(x - r) + ' ' + f(y) + ' L' + f(x - r + r * .75 * a) + ' ' + f(y + r * .75 * a) + (b > 0 ? ' L' + f(x - r * .25 + r * 1.25 * b) + ' ' + f(y + r * .75 - r * 1.55 * b) : ""); return '<path d="' + d + '" stroke="#fff" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="#3f7a3a" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; }
function table(y) { return '<path d="M-10 ' + y + ' H650 V800 H-10 Z" fill="#8f6238" stroke="#2a2016" stroke-width="2.4"/>' + Array.from({ length: 14 }, function (_, i) { return Z.line([[-10, y + 14 + i * 14], [240, y + 8 + i * 14 + M.rnd(i) * 6], [650, y + 10 + i * 14]], i % 2 ? "#6d4424" : "#b98a55", 2 + M.rnd(i) * 2, ' opacity=".6"'); }).join(""); }
function box(x, y, w, h, inner) { var id = "ib" + (++CLIPN); return '<g transform="translate(' + x + ' ' + y + ')"><clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="#2a2016" stroke-width="2.4"/></g>'; }
function sky() { return '<rect width="640" height="786" fill="url(#mlSky)"/>'; }
function fill(c) { return '<rect width="640" height="786" fill="' + c + '"/>'; }
// a ray that shoots from a to b, then keeps running
function ray(a, b, kind, w, k) { k = clamp(k); return k < .08 ? "" : ML.ray(a, lin(a, b, k), kind, w); }
// a quick blink every few seconds, each face on its own beat: 0 open … 1 shut
function wink(t, ph) { var x = (t + ph) % 3.3; return x < .1 ? sm(0, .1, x) : x < .15 ? 1 : x < .36 ? 1 - sm(.15, .36, x) : 0; }
function face(o) { o = Object.assign({}, o); var w = wink(window.__t, o.ph || 0), b = o.blink == null ? .16 : o.blink; o.blink = Math.max(b, lerp(b, .96, w)); return ML.face(o); }
// the people breathe and blink (the drawings themselves hold them still)
var F0 = PERSON.front; PERSON.front = function (o) { var t = window.__t, ph = (o.x || 0) * .013, fc = o.face || {}; o = Object.assign({}, o, { breath: .5 + .5 * Math.sin(t * 1.9 + ph * 3), face: Object.assign({}, fc, { eyes: (fc.eyes == null ? 1 : fc.eyes) * (1 - wink(t, ph)) }) }); return F0(o); };
function mark(x, y, sz, col, k) { k = pop(k); return k <= 0 ? "" : tilt(x, y, 0, k, ML.txt(0, 0, sz, "؟", col)); }

// ── the hook: she rubs the cream in → hides from the sun → the patch comes back in the same place → under it the cells are still at work ──
function hookCam(c, s) { return '<g transform="translate(304 330) scale(' + c[2].toFixed(4) + ') translate(' + f(-c[0]) + ' ' + f(-c[1]) + ')">' + s + '</g>'; }
function camK(a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), a[2] * Math.pow(b[2] / a[2], k)]; }
var H0 = [320, 400, .95];
SCENE.intro = function (svg, t) { window.__t = t; CLIPN = 0; var s = Z.DEFS + WX.DEFS + ML.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">', a1 = LN[1].start, a2 = LN[2].start, b2 = 4.45, c2 = 5.0, r, u;
  if (t < a1 + .25) { r = ML.rub(t, .5); s += hookCam(camK(H0, [404, 420, 1.42], sm(.3, 1.6, t)), ML.face({ mood: .1, brow: .2, mel: .75, blink: .16, look: [r[0] * .1, 0], cream: ML.creamOn(502 + r[0] * .35, 446 + r[1] * .35, 0, 1 - sm(.2, 1.8, t) * .6), over: ML.hand(516 + r[0], 470 + r[1]) + ML.tube(104, 640, .62, { rot: -14 }) })); }
  if (t >= a1 - .08 && t < a2 + .25) { u = t - a1; s += op(sm(-.08, .18, u), hookCam(camK(H0, [330, 330, 1.25], sm(.1, 1.3, u)), ML.walkOut())); }
  if (t >= a2 - .08 && t < c2 + .3) { u = t - a2; var ring = sm(0, .4, t - b2), z = sm(.75, 1.75, u), bk = sm(.15, 1.5, u);   // the patch darkens back while she looks
    s += op(sm(-.08, .18, u), hookCam(camK(H0, [486, 440, 2.3], z), ML.face({ mood: lerp(-.2, -1, bk), brow: lerp(.3, 1, bk), blink: .2, look: [0, 24], mel: lerp(.12, 1, bk) }) + (ring > 0 ? '<g transform="translate(508 446) scale(' + lerp(1.5, 1, ring).toFixed(3) + ')" opacity="' + ring.toFixed(3) + '"><circle r="84" fill="none" stroke="#fff" stroke-width="9"/><circle r="84" fill="none" stroke="#a3262a" stroke-width="5" stroke-dasharray="17 9" stroke-dashoffset="' + f(-t * 22) + '"/></g>' : ""))); }
  if (t >= c2) { u = t - c2; s += op(sm(0, .28, u), hookCam(camK([320, 430, 1.75], [320, 430, .98], sm(0, 1, u)), ML.tissue({ act: 1, dark: .85 }))); }
  return s + '</g>'; };
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + WX.DEFS + ML.DEFS + '<g transform="translate(-24 4) scale(.3)">' + ML.face({ mood: -.3, brow: .7, blink: Math.max(.16, wink(t, 1.6)) }) + '</g>'; };

// 4 · so where do they come from?
shot(4, still(320, 393, 1), function () { return pp(face({ mood: -.6, brow: .8, ph: 1 }) + popAt(430, 560, (S(4) - .25) / .9, M.lens(430, 560, 196, G('translate(228 300) scale(.72)', ML.block({ patch: 1 })), "#efe4cf"))); });
// 5 · inside the skin, cells whose job is colour… melanin
shot(5, cam(5, 0, W0, [[5, 0, .55, cl(320, 350, 1.7), 1.3]]), function () { return pp(sky() + ML.block({ patch: 0, act: .25, top: 260 }) + lab(300, 336, 232, 196, "خلية اللون", O, S(5) * 1.6 - .1)); });
shot([5, 1], still(320, 393, 1), function () { return pp(Q.bg("#f3d9c4", "#c07a5a") + ML.mela(320, 520, 1.42, { act: .25 + .35 * sm(0, 1, S(5, 1)) }) + lab(400, 510, 520, 660, "مصنع اللون", O, (S(5, 1) - .2) / .5)); });
shot([5, 2], still(320, 393, 1), function (u) { return pp(fill("#8a4a24") + M.lens(320, 380, 300, Q.bg("#e8a860", "#8e4417") + Array.from({ length: 46 }, function (_, i) { return ML.grain(60 + M.rnd(i * 3) * 520 + 5 * Math.sin(u * 2 + i * 2.1), 110 + M.rnd(i * 7) * 540 + 5 * Math.cos(u * 1.7 + i), (17 + M.rnd(i) * 17) * sm(0, .35, u - i * .008 + .1), i * 41); }).join(""), "#e39a52") + chip(320, 734, "الميلانين", O, (u - .5) / .5)); });
// 6 · long arms that hand the colour out to the cells round it… like parasols to the neighbours
shot(6, cam(6, 0, W0, [[6, 1, -.35, cl(200, 380, 1.45), 1.4]]), function () { return pp(ML.tissue({ act: .3, dark: .25 * sm(0, 1.6, S(6, 1)), out: 1 }) + lab(236, 330, 200, 210, "دراع", O, (S(6) - .5) / .5)); });
shot([6, 2], still(320, 393, 1), function () { var k = sm(-.1, .9, S(6, 2)); return pp(Q.bg("#f8dcc4", "#d08f70") + tilt(320, 400, 0, 1, ML.kera(0, 0, 268, 236, 7, .15 + .35 * k, { cap: k, extra: Math.round(14 * k) })) + lab(330, 440, 480, 680, "قلب الخلية", RD, (S(6, 2) - .15) / .4) + lab(320, 300, 170, 90, "شمسية من الميلانين", O, (S(6, 2) - .55) / .45)); });
shot([6, 3], cam(6, 3, W0, [[6, 3, .75, cl(320, 300, 1.22), 1.4]]), function () { return pp(ML.neighbours(sm(.15, .95, S(6, 3)))); });
// 7 · in dark patches the cells overwork, so the spot darkens
shot(7, cam(7, 0, W0, [[7, 1, .1, cl(320, 520, 1.3), 1.3]]), function () { return pp(ML.tissue({ act: .3 + .7 * sm(.7, 1.9, S(7)), dark: .1 + .7 * sm(.9, 3, S(7)) })); });
hud([7, 1], [7, 2], function (u) { return chip(320, 60, "زيادة عن اللزوم", RD, u / .5); });
shot([7, 2], still(320, 393, 1), function () { var k = sm(.05, .85, S(7, 2)); return pp(fill("#dfe9ea") + G('translate(20 -160) scale(.92)', ML.block({ patch: 0, bot: 620, top: 250 })) + G('translate(20 220) scale(.92)', ML.block({ patch: k, bot: 620, top: 250 })) + chip(100, 44, "عادي", OL) + chip(120, 424, "تصبغات", RD, S(7, 2) / .4)); });
// 8 · who woke them up?
shot(8, still(320, 393, 1), function (u) { return pp(fill("#4a2430") + '<circle cx="320" cy="400" r="380" fill="url(#koAlarm)" opacity="' + f(.7 + .25 * Math.sin(u * 7)) + '"/>' + ML.mela(320, 560, 1.3, { act: 1 }) + mark(520, 210, 200, "#ffe9a8", (u - .2) / .5)); });
// 9 · hormones, coming up from the blood… pregnancy, or the pill
shot(9, cam(9, 0, W0, [[9, 1, -.3, cl(320, 560, 1.4), 1.4]]), function () { return pp(ML.tissue({ act: .5 + .5 * sm(.2, 1.8, S(9)), dark: .5, horm: 1 })); });
hud(9, [9, 2], function (u) { return chip(320, 60, "الهرمونات", VI, (u - .15) / .5); });
shot([9, 2], still(320, 393, 1), function () { return pp(Q.bg("#efe0cf", "#b98f6c") + ML.pregnant()); });
shot([9, 3], holdFly(W0, cl(320, 440, 1.2), .1, 1.2), function (u) { return pp(Q.bg("#f3dfe0", "#c78a96") + ML.pills(320, 392, 1.12, 9 - 2 * sm(0, .6, u))); });
// 10 · and the sun presses the button every day
shot(10, still(320, 393, 1), function (u) { var p = Math.pow(Math.max(0, Math.sin(u * 5.2 - .7)), .7); return pp(Q.bg("#fbe7b2", "#e09a3a") + ML.button(320, 610, 1.35, p) + G('translate(0 ' + f(-34 * (1 - p) - 6) + ')', PERSON.handTap([322, 582 + 30], 1.15, 1.15, { side: 1, sleeve: "#f79a24", colors: { skin: "#ffb347", skinD: "#b8610f", skinL: "#ffe08a" } }).replace(/#f4d3c4/g, "#fff0b0")) + ML.sun(340, 120, 118 + 5 * p)); });
// 11 · but you are wearing sunscreen? here is the secret
shot(11, cam(11, 0, W0, [[11, 0, .75, cl(190, 540, 1.5), 1.5]]), function () { return pp(face({ mood: -.7, brow: .9, look: [-90, 60], ph: 2.4 }) + ML.tube(120, 560, .92, { rot: -10 }) + mark(560, 160, 150, "#ffe9a8", (S(11) - .4) / .5)); });
// 12 · rays you cannot see… and ordinary light you can
shot(12, cam(12, 0, cl(320, 200, 1.6), [[12, 0, .35, W0, 1.3]]), function () { var a = S(12, 1), b = S(12, 2); return pp(sky() + ML.sun(320, 96, 74) + ML.block({ top: 610, bot: 800, patch: .5 }) + ray([250, 190], [170, 590], "uv", 9, a / .7) + ray([200, 160], [80, 580], "uv", 9, (a - .15) / .7) + ray([390, 190], [470, 590], "vis", 14, b / .7) + ray([440, 160], [560, 580], "vis", 14, (b - .15) / .7) + chip(130, 330, "أشعة مستخبية", VI, (a - .3) / .5) + chip(510, 330, "ضوء عادي", O, (b - .3) / .5)); });
// 13 · the clear film stops most rays, the light goes through… like a window
shot(13, cam(13, 0, W0, [[13, 2, -.2, cl(440, 430, 1.4), 1.3]]), function () { var a = S(13, 1), b = S(13, 2); return pp(sky() + ML.block({ top: 400, film: "clear", bot: 770 }) + ray([120, 60], [180, 330], "uv", 9, (a + .1) / .6) + ray([230, 60], [280, 330], "uv", 9, a / .6) + arr([[190, 350], [130, 300], [60, 330]], VI, 8, (a - .55) / .4) + arr([[290, 350], [330, 290], [376, 300]], VI, 8, (a - .7) / .4) + ray([430, 60], [430, 480], "vis", 13, b / .8) + ray([520, 60], [510, 470], "vis", 13, (b - .12) / .8) + lab(320, 378, 150, 250, "صن بلوك شفاف", B, (S(13) - .2) / .5 * (1 - sm(-.35, 0, a)))); });
shot([13, 3], still(320, 393, 1), function () { return pp(ML.windowLight()); });
// 14 · that light alone can wake the colour cells… most of all in medium and dark skin
shot(14, cam(14, 0, W0, [[14, 1, -.2, cl(320, 520, 1.3), 1.4]]), function () { var u = S(14), k = sm(.6, 1.5, u); return pp(ML.tissue({ act: .15 + .85 * k, dark: .15 + .5 * sm(.8, 2.2, u), sky: "#f7edd0", over: ray([200, -30], [290, 480], "vis", 13, (u - .05) / .7) + ray([430, -30], [350, 480], "vis", 13, (u - .2) / .7) })); });
hud([14, 1], [14, 2], function (u) { return chip(320, 60, "صحيت", RD, (u - .3) / .5); });
shot([14, 2], still(320, 393, 1), function () { var u = S(14, 2); return pp(fill("#e6dcc8") + [["#fff6ee", 1, "فاتحة", .15, OL, 0], ["#efc79c", 0, "قمحي", .9, RD, 1.22], ["#c08a5c", 2, "سمرا", .95, RD, 1.6]].map(function (q, i) { return popAt(114 + i * 206, 340, (u + .3 - i * .12) / .5, box(16 + i * 206, 60, 196, 560, G('translate(' + (-172) + ' 0) scale(.72)', face({ tone: q[0], mel: lerp(.12, q[3], i ? sm(.3, 1.6, u) : 1), mood: -.3, ph: i })))) + chip(114 + i * 206, 664, q[2], q[4], (u - q[5] + (i ? 0 : -.3)) / .4); }).join("")); });
// 15 · so how do you protect yourself? with a tinted one
shot(15, still(320, 393, 1), function (u) { return pp(face({ mood: -.35, brow: .9, look: [40, -40], ph: .4 }) + mark(560, 160, 150, "#ffe9a8", (u - .1) / .5)); });
shot([15, 1], still(320, 393, 1), function (u) { return pp(Q.bg("#f3e4cf", "#c49a6c") + popAt(250, 372, (u + .1) / .6, tilt(250, 372, 0, 1, ML.tube(0, 0, 1.34, { tint: 1, rot: -8 }))) + op(sm(.3, .7, u), ML.smear(470, 640, .95, -30, "#dcae80")) + op(sm(.5, .9, u), ML.smear(520, 480, .7, -34, "#b9814f")) + checkK(530, 130, 51, (u - .75) / .5)); });
// 16 · its colour is iron oxides, the family of rust… and they block part of the light too
shot(16, holdFly(W0, cl(320, 430, 1.25), .3, 1.5), function (u) { return pp(ML.powders()); });
hud(16, [16, 1], function (u) { return chip(320, 730, "أكاسيد الحديد", O, (u - .6) / .5); });
shot([16, 1], holdFly(W0, cl(330, 420, 1.2), .1, 1.2), function (u) { return pp(ML.nails()); });
hud([16, 1], [16, 2], function (u) { return chip(320, 730, "صدا", RD, (u - .4) / .5); });
shot([16, 2], still(320, 393, 1), function () { var u = S(16, 2); return pp(sky() + ML.block({ top: 400, film: "tint", bot: 770 }) + ray([90, 60], [150, 330], "uv", 9, 1) + ray([200, 60], [250, 330], "uv", 9, 1) + ray([350, 60], [350, 330], "vis", 13, (u + .1) / .55) + ray([440, 60], [435, 330], "vis", 13, u / .55) + arr([[350, 350], [400, 300], [470, 306]], O, 8, (u - .5) / .35) + ray([540, 60], [530, 460], "vis", 6, (u - .15) / .8)); });
shot([16, 3], still(320, 393, 1), function (u) { var k = clamp((u + .15) / .45); return pp(fill("#5a2f16") + M.lens(320, 380, 304, '<rect width="640" height="786" fill="#dcae80"/>' + Array.from({ length: 120 }, function (_, i) { var r = 6 + M.rnd(i) * 17; return M.el(30 + M.rnd(i * 3) * 580, 90 + M.rnd(i * 7) * 580, r, r * .82, ["#a63a1e", "#cf9a2e", "#3b322e", "#b5622a"][i % 4], 1) + M.el(28 + M.rnd(i * 3) * 580, 86 + M.rnd(i * 7) * 580, r * .4, r * .25, "#fff", .6); }).join("") + ray([90, 130], [260, 330], "vis", 11, k) + ray([290, 330], [470, 170], "vis", 7, (u - .3) / .35), "#dcae80")); });
// 17 · again every two hours outdoors, with a cap or a parasol
shot(17, still(320, 393, 1), function () { var u = S(17), r = ML.rub(u + 1, .5), h = 2 * sm(.1, 1.3, u); return pp(face({ mood: .5, mel: .7, ph: 1.3, look: [r[0] * .1, 0], cream: ML.creamOn(502 + r[0] * .35, 446 + r[1] * .35, 1, 1), over: ML.hand(516 + r[0], 470 + r[1]) }) + M.clock(118, 640, 86, h, h * 60 % 60, { arc: [0, h * 5] }) + chip(140, 756, "كل ساعتين", O, (u - .5) / .5)); });
shot([17, 1], cam(17, 1, W0, [[17, 2, -.1, cl(320, 300, 1.2), 1.2]]), function () { return pp(ML.shade()); });
// 18 · «strong mixtures remove them»? No.
shot(18, cam(18, 0, W0, [[18, 0, .7, cl(320, 470, 1.35), 1.5], [18, 3, -.75, W0, .7]]), function () { return pp(Q.bg("#ecd8cf", "#a5665c") + table(560) + ML.jarMix(320, 480, 1.2) + crossK(500, 200, 78, (S(18, 3) + .05) / .3)); });
// 19 · a strong lightener without a doctor can leave marks that are very hard to remove
shot(19, still(320, 393, 1), function () { var u = S(19), r = ML.rub(u, .5); return pp(face({ mood: 0, brow: .2, ph: 2, look: [r[0] * .1, 0], cream: ML.creamOn(502 + r[0] * .35, 446 + r[1] * .35, 0, 1), over: ML.hand(516 + r[0], 470 + r[1]) }) + G('translate(118 610) scale(.52)', ML.jarMix(0, 0, 1))); });
shot([19, 2], cam(19, 2, W0, [[19, 2, .05, cl(500, 440, 1.7), 1.5]]), function () { var k = sm(.5, 2, S(19, 2)); return pp(face({ mel: 1, mood: lerp(-.2, -1, k), brow: 1, ph: .6, cream: op(k, M.soft(ML.ragged(ML.PATCH.cheekR, 9, 16), "#4a4348", .36, 5) + ML.speck(516, 456, 58, 70, 90, 4, .55, "#3a3338")) })); });
hud([19, 3], 20, function (u) { return chip(320, 730, "غمقان مايل للرمادي", RD, u / .5); });
// 20 · the right treatment takes 3 to 12 months, and they can return
shot(20, still(320, 393, 1), function () { return pp(ML.clinic()); });
shot([20, 1], still(320, 393, 1), function () { var u = S(20, 1); return pp(Q.bg("#e3e9e4", "#8fa79a") + [["٣", "شهور", .75], ["٦", "شهور", .45], ["١٢", "شهر", .2]].map(function (q, i) { var x = 108 + i * 208, k = (u + .2 - i * .28) / .5; return popAt(x, 220, k, tilt(14 + i * 208, 90, 0, 1, M.cal(0, 0, 186, q[0], q[1]))) + popAt(x, 500, k - .1, M.lens(x, 500, 96, G('translate(' + (x - 516 * 1.25) + ' ' + (500 - 456 * 1.25) + ') scale(1.25)', ML.face({ mel: q[2] })), "#eab594")); }).join("") + arr([[80, 660], [320, 690], [560, 660]], OL, 11, (u - .1) / 1.1)); });
shot([20, 2], still(320, 393, 1), function () { var u = S(20, 2), k = sm(.4, 1.7, u); return pp(fill("#e6dcc8") + box(14, 40, 300, 620, G('translate(-165 -4) scale(.84)', face({ mel: .12, mood: .8, ph: .2 }))) + box(326, 40, 300, 620, G('translate(-165 -4) scale(.84)', face({ mel: lerp(.12, 1, k), mood: lerp(.8, -.8, k), brow: .8 * k, ph: 1.9 }))) + chip(164, 716, "مع الحماية", OL, u / .4) + chip(476, 716, "بطّلت", RD, (S(20, 3) + .1) / .4)); });
// 21 · link in bio, 22 · back
function still21() { return '<g data-flat="1">' + Z.DEFS + WX.DEFS + ML.DEFS + face({ mel: .2, mood: .8 }) + '</g>'; }
shot(21, still(320, 393, 1), function (u) { return paper() + LINKHOOK.frame(still21(), u, { phase: "in" }); });
shot(22, still(320, 393, 1), function (u) { return paper() + LINKHOOK.frame(still21(), u, { phase: "out" }); });
// 22 · the bottom line: tinted, again, shade, doctor
shot([22, 2], still(320, 393, 1), function () { function p(i, x, y, c, dl, inner, txt, col) { var k = (S(22, c) - dl + .12) / .5; return popAt(x, y, k, M.lens(x, y, 146, inner, "#efe4cf")) + chip(x, y + 172, txt, col, k - .5); }
  var h = 2 * sm(0, 1.2, S(22, 3));
  return pp(Q.bg("#efe4cf", "#b99a70") + p(0, 168, 180, 2, 0, Q.bg("#f3e4cf", "#c49a6c") + ML.tube(168, 180, .62, { tint: 1 }), "ملوّن", O) + p(1, 472, 180, 3, 0, Q.bg("#dfe8e6", "#8fa7a2") + M.clock(472, 176, 96, h, h * 60 % 60, { arc: [0, h * 5] }), "كل ساعتين", O) + p(2, 168, 530, 3, .84, G('translate(18 396) scale(.5)', ML.walkOut()), "ضل", B) + p(3, 472, 530, 4, 0, G('translate(330 366) scale(.88)', ML.clinic()), "دكتورة", OL)); });
// 23 · the strange end: the colour cells carry a light sensor, the family of the ones in your eyes
shot(23, holdFly(W0, cl(320, 540, 1.9), .25, 1.5), function (u) { return pp(ML.tissue({ act: .6, dark: .4 })); });
shot([23, 1], cam(23, 1, cl(320, 380, 1.9), [[23, 1, .1, W0, 1.1]]), function () { var u = S(23, 1), k = sm(.35, .8, u); return pp(Q.bg("#dfe8f3", "#7f98c2") + tilt(-20, -190, 0, 1.75, ML.wall(300, -10, 146) + ML.wall(300, 254, 420) + ML.sensor(196, 300, 1, k)) + ray([330, -20], [324, 230], "vis", 14, (u - .05) / .4) + chip(320, 700, "حسّاس الضوء", "#4d2b78", (u - .2) / .5)); });
shot([23, 2], still(320, 393, 1), function () { return pp(ML.rods({ lit: 1 }) + popAt(320, 610, (S(23, 3) + .25) / .5, M.lens(320, 610, 158, G('translate(168 470) scale(.48)', M.eyeAt(316, 290, .56, Object.assign({}, FULL, { coat: .3, wet: .7, blink: wink(S(23, 3), 2.7) }))))) + chip(320, 60, "حساسات العين", B, S(23, 2) / .5)); });
shot([23, 4], still(320, 393, 1), function (u) { return pp(ML.face({ mel: .5, mood: .3, blink: .16 + .76 * sm(0, .45, u), over: ray([640, 60], [566, 330], "vis", 14, (u - .15) / .45) + [[238, 452], [520, 452]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(74 + 5 * Math.sin(u * 6)) + '" fill="url(#mlGlow)"/>'; }).join("") + popAt(238, 456, (u - .25) / .5, M.lens(238, 456, 60, ML.mela(238, 484, .28, { act: 1 }), "#f3c9a4")) + popAt(522, 456, (u - .35) / .5, M.lens(522, 456, 60, ML.mela(522, 484, .28, { act: 1 }), "#f3c9a4")) })); });
// the summary card: the colour cell with its arms, and the skin under a tinted film with the dark patch on it
SCENE.outro = function (svg, u, t) { window.__t = t; CLIPN = 0; var c = function (i) { return clamp((u - .3 - i * .3) / .4); };
  return Z.DEFS + WX.DEFS + ML.DEFS + '<rect width="600" height="280" fill="#eee5d0"/><svg x="0" y="0" width="298" height="280" viewBox="70 270 500 470" preserveAspectRatio="xMidYMid slice">' + ML.tissue({ act: .8, dark: .5, out: 1 }) + '</svg><svg x="302" y="0" width="298" height="280" viewBox="0 180 640 600" preserveAspectRatio="xMidYMid slice">' + sky() + G('translate(0 -70)', ML.block({ top: 400, bot: 860, patch: 1, film: "tint", x1: 540 })) + '</svg><path d="M300 0 V280" stroke="#2a2016" stroke-width="2"/>' +
    callout("1", 128, 172, c(0), 13) + callout("2", 84, 92, c(1), 13) + callout("3", 352, 58, c(2), 13) + callout("4", 440, 88, c(3), 13); };
})();
// the drawings hold a few small pictures: the renderer waits for them (renderAt returns a promise)
window.addEventListener("load", function () { var r = window.renderAt, seen = {}; window.renderAt = function (t) { r(t); var l = []; document.querySelectorAll("image").forEach(function (q) { var h = q.getAttribute("href"); if (h && !seen[h]) { seen[h] = new Image(); seen[h].src = h; l.push(seen[h].decode().catch(function () {})); } }); return l.length ? Promise.all(l) : null; }; });
