window.CHUNKS = [[0.0, 0.5], [0.0, 0.5556], [0.0, 0.5306], [0.0, 0.4194], [0.0, 0.6111], [0.0, 0.1795, 0.4615], [0.0, 0.2623, 0.623], [0.0, 0.5758], [0.0, 0.4082, 0.6122], [0.0, 0.4423, 0.6923], [0.0, 0.3333], [0.0, 0.339, 0.6949], [0.0, 0.4426, 0.7869], [0.0, 0.5], [0.0, 0.375, 0.6562], [0.0, 0.2609, 0.5217, 0.7391], [0.0, 0.52], [0.0, 0.275, 0.3875, 0.675, 0.875], [0.0, 0.1882, 0.4588, 0.6353, 0.6824, 0.8353], [0.0, 0.6471], [0.0, 0.1807, 0.3494, 0.4578, 0.6024, 0.7349], [0.0, 0.7368], [0.0, 0.413, 0.6522], [0.0, 0.1912, 0.4559, 0.8382], [0.0, 0.2371, 0.4227, 0.5052, 0.6598, 0.8763], [0.0, 0.2344, 0.5312, 0.7969], [0.0, 0.0857, 0.2762, 0.4286, 0.6571, 0.8381], [0.0, 0.4545], [0.0, 0.6304]];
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

// ── «ليه رجلك بتتلوي تاني؟» — shots. Drawings: draw.js, brain.js, draw2.js, sc.js (AK.*, SC.*, traced from real pictures,
// ../refs/SOURCES.md). Movement: motion-data.js + hook.js (measured from real video). Camera: dead still on a drawing, then an
// eased ~1.8 s fly onto the part being talked about and back. The drawings carry their own shading, so each panel is data-flat.
var W = [320, 393, 1], INKC = AK.C.INK, OR = AK.C.ORANGE, BL = AK.C.BLUE, OL = AK.C.OLIVE, RD = "#c0392b", PU = "#5a2560";
function own(s) { return paper() + AK.DEFS + '<g data-flat="1">' + s + '</g>'; }
function sh(start, cam, draw, tr) { shot(start, cam, function (u, d, t) { return own(draw(u, d, t)); }, { tr: tr || "fade" }); }
var HOLD = still(W[0], W[1], W[2]);
function up(k, s) { return G("", s, clamp(k)); }                                             // a label or a part comes in
function tagP(x, y, t, col, sz, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', SC.tag(x, y, t, col, sz)); }
function qm(x, y, k, sz) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<text x="0" y="' + f((sz || 150) * .34) + '" text-anchor="middle" style="font:900 ' + (sz || 150) + 'px \'Noto Sans Arabic\';fill:' + OR + ';paint-order:stroke;stroke:#f6efdc;stroke-width:14px;stroke-linejoin:round">؟</text>'); }
function on(a, b, cam) { var o = startOf(b) - startOf(a); return function (u) { return cam(u + o); }; }   // the camera move that began in shot a carries on in shot b
function lens(c, s) { return G('translate(' + f(c[0]) + ' ' + f(c[1]) + ') scale(' + (1 / c[2]).toFixed(4) + ') translate(-320 -393)', s); }   // panel coordinates while the camera sits at c
function crossAt(x, y, r, k) { k = pop(k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', SC.cross(x, y, r)); }
function okAt(x, y, r, k) { k = clamp(k); if (k <= 0) return ""; var d = 'M' + (x - r) + ' ' + (y + r * .1) + ' L' + (x - r * .25) + ' ' + (y + r * .8) + ' L' + (x + r) + ' ' + (y - r * .8); return draw(d, k, INKC, r * .5) + draw(d, k, "#5b8a3a", r * .32); }
function circ(x, y, r, col, k) { return draw('M' + (x + r) + ' ' + y + ' a' + r + ' ' + r + ' 0 1 1 -' + (2 * r) + ' 0 a' + r + ' ' + r + ' 0 1 1 ' + (2 * r) + ' 0', k, col || OR, 6); }

// ════ the side view of the ankle, wide and close (one drawing, the camera flies) ════
var SW = function (o) { return SC.side(120, 480, 1, Object.assign({ per: 0 }, o)); }, LIG = [140, 484.3, 3], MID = [215, 470, 1.7];
var ZS = function (o) { return SC.side(260, 380, 3, Object.assign({ per: 0 }, o)); };

// 4 · what holds the foot to the leg?
sh(4, HOLD, function (u) { return AK.bruisedScene({ swell: 0, bruise: 0, scrape: 0 }) + qm(500, 120, at(u, .15, .5), 170); });
sh([4, 1], HOLD, function (u) { return SW() + up(at(u, .1, .3), SC.lab(96, 200, 300, 150, "عضمة الساق الكبيرة", INKC)) + up(at(u, .25, .3), SC.lab(62, 590, 190, 700, "الكعب", INKC)) + up(at(u, .42, .3), SC.lab(330, 520, 430, 380, "عضم المشط", INKC)); });
// 5 · ligaments: strong bands that tie bone to bone
var C5 = fly(W, MID, 1.5);
sh(5, C5, function (u) { return SW(); });
sh([5, 1], on(5, [5, 1], C5), function (u) { return SW() + lens(MID, up(at(u, 0, .3), SC.lab(208, 432, 390, 160, "أربطة", OR, 40))); });
sh([5, 2], on(5, [5, 2], C5), function (u) { return SW() + lens(MID, SC.lab(208, 432, 390, 160, "أربطة", OR, 40) + up(at(u, .1, .3), SC.lab(140, 330, 470, 260, "عضمة", INKC, 30)) + up(at(u, .4, .3), SC.lab(250, 470, 500, 738, "عضمة", INKC, 30))); });
// 6 · the weakest: on the outer side, in front of the bony bump
var C6 = fly(MID, LIG, 1.7);
sh(6, C6, function (u) { return SW({ hot: .6 * at(u, .1, .55) }); });
sh([6, 1], on(6, [6, 1], C6), function (u, d, t) { return SW({ hot: .5 + .15 * Math.sin(t * 5) }) + lens(LIG, up(at(u, .15, .3), SC.lab(262, 386, 440, 640, "الرباط الأمامي", OR, 32))); });
sh([6, 2], still(LIG[0], LIG[1], LIG[2]), function (u, d, t) { return SW({ hot: .5 + .15 * Math.sin(t * 5) }) + lens(LIG, SC.lab(262, 386, 440, 640, "الرباط الأمامي", OR, 32) + up(at(u, .1, .3), SC.lab(200, 270, 170, 100, "العضمة البارزة", BL, 30))); });
// 7 · the foot rolls again and the camera goes in (the measured movement)
sh(7, HOLD, function (u) { return HOOK.roll(Math.min(2.05, .3 + u * 1.05)); });
// 8 · the sole rolls in, the whole weight lands on this ligament
function front(inv, hot, tr) { return G('translate(318 700) rotate(' + f(-.7 * inv) + ') translate(-318 -700)', G('translate(322 330) scale(1.25)', AK.footFront({ inv: inv, cut: 1, hot: hot, tear: tr || 0, ghost: 0 }))); }
var FL = [176, 350, 2.15];
sh(8, HOLD, function (u) { var k = at(u, .1, 1); return front(26 * k, .3 * k) + up(at(u, .1, .3), SC.arrow([[430, 690], [520, 660], [560, 580]], 14, BL)) + up(at(u, .3, .3), SC.txt(540, 745, "لجوه", BL, 34)); });
sh([8, 1], HOLD, function (u, d, t) { var y = 8 * Math.abs(Math.sin(t * 4)); return front(26, .5) + SC.arrow([[430, 690], [520, 660], [560, 580]], 14, BL) + up(at(u, 0, .25), G('translate(0 ' + f(y) + ')', SC.arrow([[470, 30], [452, 90], [430, 150]], 24, OR) + SC.txt(540, 64, "وزنك", OR, 38))); });
sh([8, 2], fly(W, FL, 1.4), function (u, d, t) { return front(26 + 1.2 * Math.sin(t * 7), .8 + .2 * Math.sin(t * 7), .05); });
// 9 · like an overloaded rope: the fibres snap one after another
var C9 = holdFly(W, [320, 330, 1.9], .8, 1.4);
sh(9, C9, function (u, d, t) { return AK.ropeWeight({ k: .1 + .16 * at(u, .4, d - .4) }); });
sh([9, 1], on(9, [9, 1], C9), function (u, d, t) { return AK.ropeWeight({ k: .26 + .36 * at(u, 0, .75) }); });
sh([9, 2], HOLD, function (u, d, t) { return SC.inside({ inv: 34, tear: .12 + .6 * clamp(u / Math.max(.8, d)), blood: .4 * at(u, .3, .9), hot: .6 }); });
// 10 · why can't you catch yourself? the same roll at its real speed
function rollReal(u, per) { var v = u % (per || 1.7), s = v < .45 ? -.44 + v * .98 : Math.min(.08, v - .45), p = HOOK.pose(s); return AK.street({ shadow: 0 }) + G('translate(' + f(p.x) + ' ' + f(p.y) + ') translate(318 640) rotate(' + f(-p.tilt) + ') translate(-318 -640) translate(338 345) scale(.95)', AK.footFront({ inv: p.inv, yaw: p.yaw })); }
sh(10, HOLD, function (u) { return rollReal(u) + tagP(320, 60, "السرعة الحقيقية", INKC, 30, at(u, .1, .4)); });
// 11 · 50 ms, faster than a blink
var U11 = startOf(11) - startOf(10);
sh(11, HOLD, function (u) { return rollReal(u + U11) + SC.tag(320, 60, "السرعة الحقيقية", INKC, 30); });
var U11b = startOf([11, 1]) - startOf(10);
sh([11, 1], HOLD, function (u) { return rollReal(u + U11b) + up(at(u, 0, .2), '<rect x="60" y="20" width="520" height="150" rx="12" fill="#f6efdc" stroke="' + INKC + '" stroke-width="3"/>') + up(at(u, .05, .2), '<text x="200" y="128" text-anchor="middle" style="font:800 104px \'Noto Serif\';fill:' + OR + '">' + Math.round(50 * at(u, .1, .5)) + '</text>' + '<text x="410" y="112" text-anchor="middle" style="font:800 42px \'Noto Sans Arabic\';fill:' + INKC + '">مللي ثانية</text>'); });
sh([11, 2], HOLD, function (u) { var v = clamp((u - .35) / .3), b = Math.sin(Math.PI * v); return (LC.DEFS || "") + LC.eyeFront(320, 300, 1.4, { curl: .1, blink: .06 + .94 * b, look: [0, .1] }) + tagP(320, 640, "اللوية: 50 مللي ثانية", OR, 30, at(u, .1, .4)) + tagP(320, 720, "الرمشة: 100 وأكتر", BL, 26, at(u, .45, .4)); });
// 12 · the muscle that should catch you needs 60 at least: it comes late
function mus(o) { return SC.side(150, 560, 1.15, o); }
function race(a, b, k) { function bar(y, w, col, n, x) { return '<rect x="330" y="' + y + '" width="280" height="40" rx="6" fill="#ded2b6" stroke="' + INKC + '" stroke-width="2"/><rect x="330" y="' + y + '" width="' + f(280 * w) + '" height="40" rx="6" fill="' + col + '" stroke="' + INKC + '" stroke-width="2"/>' + SC.txt(470, y - 10, n, col, 24) + (x || ""); } return up(k, bar(250, a, OR, "اللوية: 50") + bar(335, b, BL, "العضلة: 60 وأكتر")); }
sh(12, HOLD, function (u, d, t) { return mus({ pull: at(u, .1, .5) * (.75 + .25 * Math.sin(t * 5)) }) + up(at(u, .15, .3), SC.lab(100, 130, 380, 110, "العضلة اللي بتلحقك", RD, 28)); });
sh([12, 1], HOLD, function (u, d, t) { return mus({ pull: .75 + .25 * Math.sin(t * 5) }) + SC.lab(100, 130, 380, 110, "العضلة اللي بتلحقك", RD, 28) + race(clamp((u - .3) / .7), clamp((u - .3) / 1.25), at(u, 0, .25)); });
var U12 = startOf([12, 2]) - startOf([12, 1]);
sh([12, 2], HOLD, function (u, d, t) { return mus({ pull: .75 + .25 * Math.sin(t * 5) }) + SC.lab(100, 130, 380, 110, "العضلة اللي بتلحقك", RD, 28) + race(1, clamp((u + U12 - .3) / 1.25), 1) + tagP(470, 440, "وصلت متأخر", RD, 30, at(u, .3, .4)); });
// 13 · link in bio
function torn() { return ZS({ tear: .5 }); }
sh(13, HOLD, function (u) { return LINKHOOK.frame(torn(), u * 1.3, { phase: "in" }); });
// 14 · back to the foot: why does it swell and turn blue?
sh(14, HOLD, function (u) { return LINKHOOK.frame(torn(), u, { phase: "out" }); });
sh([14, 1], HOLD, function (u, d, t) { return AK.bruisedScene({ swell: 1.45 * at(u, 0, .9), bruise: .85 * at(u, .3, 1), throb: 1 }); });
var U14 = startOf([14, 2]) - startOf([14, 1]);
sh([14, 2], fly(W, [190, 430, 1.75], 1.25), function (u, d, t) { return AK.bruisedScene({ swell: 1.45 * at(u + U14, 0, .9), bruise: .85 * at(u + U14, .3, 1), throb: 1 }); });
// 15 · small vessels tear with the ligament, blood and fluid pool under the skin
sh(15, HOLD, function (u) { return AK.skinBlock({ bleed: .02, swell: .02 }) + up(at(u, .3, .3), SC.lab(238, 556, 120, 690, "عرق دم", RD, 30)); });
var S15 = startOf([15, 1]), P15 = [300, 520, 1.7], C15 = camPath(W, [[0, 1.2, P15], [startOf([15, 2]) - S15 + .1, 1.3, W]]);
function skin15(t, lab) { var v = t - S15, a = at(v, .2, 1), b = at(v, startOf([15, 2]) - S15, 1.4), c = at(v, startOf([15, 3]) - S15 + .2, 1); return AK.skinBlock({ bleed: .02 + .33 * a + .4 * b + .2 * c, swell: .02 + .14 * a + .5 * b + .28 * c }) + (lab > 0 ? up(lab, SC.lab(300, 460, 480, 690, "دم وسوايل", RD, 30)) : ""); }
sh([15, 1], C15, function (u, d, t) { return skin15(t, 0); });
sh([15, 2], on([15, 1], [15, 2], C15), function (u, d, t) { return skin15(t, at(u, .5, .3)); });
sh([15, 3], on([15, 1], [15, 3], C15), function (u, d, t) { return skin15(t, 1) + up(at(u, .2, .3), SC.lab(330, 170, 480, 70, "الورم", PU, 32)); });
// 16 · how do you know it isn't broken?
sh(16, HOLD, function (u, d, t) { return AK.bruisedScene({ swell: 1.45, bruise: 1, throb: 1 }) + qm(500, 120, at(u, .1, .4), 170); });
sh([16, 1], HOLD, function (u, d, t) { return G('translate(0 ' + f(-60 * (1 - at(u, 0, .5))) + ')', AK.xray(320, 360, 2.05, { toes: 0 })) + qm(470, 210, at(u, .3, .4), 170); });
// 17 · can't walk 4 steps, or the bone itself hurts when you press it: get an X-ray
function road() { return AK.pavement({ shadow: 0 }); }
// a real man's stride (MOCAP "walk"), with the limp of a sore near foot: he hurries off it and lingers on the good one, short steps, trunk tipping
function strideAt(q) { var w = Math.floor(q), k = q - w; return w + (k < .4 ? k / .4 * .5 : .5 + (k - .4) / .6 * .5); }
var LIMP = { amp: .5 }, LS = 1.62, L0 = .1;             // from just after a near heel lands, over four steps
function X17(u) { return 560 - LS * (MOCAP.travel("walk", strideAt(L0 + u / T17 * .5), LIMP) - MOCAP.travel("walk", strideAt(L0), LIMP)); }
function limp(u) { var q = L0 + u / T17 * .5, p = strideAt(q), k = p - Math.floor(p), W1 = MOCAP.walk("walk", p, LIMP), sore = Math.max(0, Math.sin(k * 2 * Math.PI)); // sore = the weight is on the near foot
  var o = Object.assign({}, W1, { x: X17(u), s: LS, dir: -1, outfit: SC.MAN, lean: 5 + W1.lean + 5 * sore, face: { eyes: .35 - .2 * sore, brows: "worried", mouth: sore > .4 ? "pain" : "frown" }, head: { tilt: 5 + 4 * sore } });
  o.y = PERSON.sideHipY(o, 692); return PERSON.side(o).svg; }
var FT = [.6, 1.8, 2.6, 3.8];                          // when each foot lands (in T17): short, long, short, long
function prints(v) { return FT.map(function (q, i) { var u = q * T17, x = X17(u) - 76; return v < u ? "" : G('translate(' + f(x) + ' 702) scale(1 1.9)', AK.print(0, 0, .98, i % 2, -90)) + tagP(x, 754, String(i + 1), OR, 30, at(v, u, .2)); }).join(""); }
var U17 = startOf([17, 1]) - startOf(17), T17 = (startOf([17, 2]) - startOf(17)) / 4.35; // four steps, one count each, the 4 on «خطوات»
sh(17, HOLD, function (u) { return road() + '<ellipse cx="' + f(X17(u)) + '" cy="698" rx="90" ry="12" fill="#1a120c" opacity=".4"/>' + prints(u) + limp(u); });
sh([17, 1], HOLD, function (u) { var v = u + U17; return road() + '<ellipse cx="' + f(X17(v)) + '" cy="698" rx="90" ry="12" fill="#1a120c" opacity=".4"/>' + prints(v) + limp(v); });
var C17 = holdFly(W, [230, 350, 1.55], .75, 1.4);
sh([17, 2], C17, function (u, d, t) { var k = at(u, .1, .7); return AK.bruisedScene({ swell: 1.2, bruise: .8 }) + G('translate(' + f(240 * (1 - k)) + ' ' + f(-160 * (1 - k)) + ')', PERSON.handTap([196, 352], 2.55, 1.15, { sleeve: "#8fa06a" })); });
sh([17, 3], on([17, 2], [17, 3], C17), function (u, d, t) { var p = 6 * Math.max(0, Math.sin(u * 5)); return AK.bruisedScene({ swell: 1.2, bruise: .8, pain: 1 }) + PERSON.handTap([196 + p, 352 - p], 2.55, 1.15, { sleeve: "#8fa06a" }); });
sh([17, 4], HOLD, function (u) { return G('translate(0 ' + f(-90 * (1 - at(u, 0, .45))) + ')', AK.xray(320, 360, 2.05, { toes: 0 })) + tagP(320, 710, "اعمل أشعة", RD, 40, at(u, .25, .4)); });
// 18 · "if the toes move it isn't broken"… no
function toes(t) { return 7 * Math.sin(t * 5); }
var TOE = [470, 400, 1.8];
var T18 = startOf(18), FR = [200, 340, 1.75], C18 = camPath(W, [[.15, 1.3, TOE], [startOf([18, 1]) - T18 + .85, 1.05, W], [startOf([18, 4]) - T18 + .15, 1.1, FR]]);
function xr(t, frac) { return AK.xray(320, 360, 2.05, { toes: toes(t), frac: frac ? 1 : 0 }); }
function hold18(t, s) { return lens(C18(t - T18), s); }   // tags stay put on the panel while the camera moves
function think18(t) { var a = startOf([18, 2]), b = startOf([18, 3]), o = 1 - at(t, b + .5, .2); return o <= 0 ? "" : '<g opacity="' + f(o) + '">' + hold18(t, tagP(320, 690, "يبقى مفيش كسر؟", OL, 38, at(t, a + .05, .35)) + crossAt(320, 676, 84, at(t, b, .3))) + '</g>'; }
sh(18, C18, function (u, d, t) { return xr(t); });
sh([18, 1], on(18, [18, 1], C18), function (u, d, t) { return xr(t); });
sh([18, 2], on(18, [18, 2], C18), function (u, d, t) { return xr(t) + think18(t); });
sh([18, 3], on(18, [18, 3], C18), function (u, d, t) { return xr(t) + think18(t); });
sh([18, 4], on(18, [18, 4], C18), function (u, d, t) { return xr(t, 1) + think18(t); });
sh([18, 5], on(18, [18, 5], C18), function (u, d, t) { return xr(t, 1) + circ(142, 330, 54, OR, at(u, .15, .45)) + hold18(t, tagP(440, 150, "كسر", RD, 50, at(u, .3, .35))); });
// 19 · does the ligament heal?
sh(19, HOLD, function (u, d, t) { return ZS({ tear: .5, blood: .5, hot: .3 + .2 * Math.sin(t * 5) }) + qm(520, 640, at(u, .3, .4), 170); });
// 20 · usually without surgery, but 6 weeks to 3 months, even if the pain goes early
function cal(top, n, k) { return AK.calendar(520, 150, .95 * (k == null ? 1 : pop(k)) + .0001, { top: top, days: n }); }
sh(20, HOLD, function (u, d, t) { return ZS({ tear: .5, blood: .45 }) + okAt(500, 640, 60, at(u, .2, .5)); });
sh([20, 1], HOLD, function (u, d, t) { return ZS({ tear: .5, blood: .4 }) + SC.tag(480, 730, "من غير عملية", OL, 32) + okAt(500, 640, 60, 1); });
sh([20, 2], HOLD, function (u, d, t) { return ZS({ tear: .5, blood: .38 - .18 * at(u, 0, .6) }) + cal("الأسبوع الأول", Math.floor(7 * clamp(u / .45)), at(u, 0, .3)); });
sh([20, 3], HOLD, function (u, d, t) { return ZS({ tear: .46, blood: .2 * (1 - at(u, 0, .6)), scar: .02 + .5 * at(u, 0, .75) }) + cal("6 أسابيع", 7 + Math.floor(14 * clamp(u / .6))); });
sh([20, 4], HOLD, function (u, d, t) { var k = at(u, 0, .7); return ZS({ tear: .42 * (1 - k), scar: .52 + .48 * k }) + cal("3 شهور", 21 + Math.floor(7 * clamp(u / .5))); });
sh([20, 5], HOLD, function (u, d, t) { return AK.bruisedScene({ swell: .2, bruise: .45, old: 1 }) + tagP(420, 660, "الوجع راح", OL, 34, at(u, .1, .4)) + tagP(420, 734, "والرباط لسه بيلمّ", RD, 32, at(u, .5, .4)); });
// 21 · why does it twist again? the second roll, on flat ground
sh(21, HOLD, function (u) { return HOOK.flat(u) + qm(540, 110, at(u, .5, .4), 160); });
// 22 · the ligament has sensors that tell the brain how the foot tilts
sh(22, holdFly(W, [235, 340, 1.5], .15, 1.25), function (u, d, t) { return AK.sensors({}) + up(at(u, .15, .3), SC.lab(196, 318, 150, 110, "حساس", OR, 34)) + up(at(u, .4, .3), SC.lab(414, 217, 335, 112, "عصب", "#8a6a10", 30)); });
sh([22, 1], HOLD, function (u, d, t) { return SC.nervePath(1); });
sh([22, 2], HOLD, function (u, d, t) { var v = 12 - 11 * Math.cos(u * 3.2); return front(v, 0) + tagP(490, 110, "مايلة كام؟", OR, 36, at(u, .1, .4)) + up(at(u, 0, .3), AK.line([[150, 750], [520, 750]], BL, 6, ' stroke-dasharray="14 10"') + AK.line([[170, 747], [170 + 320 * Math.cos(v * .0105), 747 - 320 * Math.sin(v * .0105)]], OR, 7)); });
// 23 · after the injury the sense weakens, and the late muscle comes even later
sh(23, HOLD, function (u, d, t) { return AK.sensors({ on: 1 - .4 * at(u, .1, .7) }); });
sh([23, 1], fly(W, [320, 330, 1.45], 1.6), function (u, d, t) { return AK.sensors({ dull: at(u, 0, .5), on: .5, stretch: .3 }); });
sh([23, 2], HOLD, function (u, d, t) { return mus({ pull: .3 + .15 * Math.sin(t * 3) }) + SC.lab(100, 130, 380, 110, "العضلة اللي بتلحقك", RD, 28) + race(clamp((u - .2) / .7), clamp((u - .2) / 1.9), at(u, 0, .25)); });
var U23 = startOf([23, 3]) - startOf([23, 2]);
sh([23, 3], HOLD, function (u, d, t) { return mus({ pull: .3 + .15 * Math.sin(t * 3) }) + SC.lab(100, 130, 380, 110, "العضلة اللي بتلحقك", RD, 28) + race(1, clamp((u + U23 - .2) / 1.9), 1) + tagP(470, 440, "متأخرة أكتر", RD, 32, at(u, .1, .4)); });
// 24 · stand on one leg every day: balance training cuts repeat sprains by about a third
function bal(t) { return '<ellipse cx="330" cy="742" rx="120" ry="14" fill="#1a120c" opacity=".28"/>' + SC.balance(t, 330, 735, 1.72); }
var B0 = startOf(24);
sh(24, HOLD, function (u, d, t) { return AK.bruisedScene({ swell: .2 * (1 - at(u, .2, 1)), bruise: .45 * (1 - at(u, .2, 1.2)), old: 1 }) + okAt(500, 660, 50, at(u, .7, .5)); });
sh([24, 1], HOLD, function (u, d, t) { return bal(t - B0); });
sh([24, 2], HOLD, function (u, d, t) { return bal(t - B0) + tagP(510, 90, "كل يوم", OL, 34, at(u, 0, .35)); });
sh([24, 3], HOLD, function (u, d, t) { return bal(t - B0) + SC.tag(510, 90, "كل يوم", OL, 34) + circ(330, 706, 56, OR, at(u, .05, .45)); });
function third(i, u) { var x = [120, 320, 520][i], id = "tb" + i; return '<rect x="' + (x - 90) + '" y="250" width="180" height="240" rx="10" fill="#120f0b" opacity=".18" transform="translate(6 8)"/><clipPath id="' + id + '"><rect x="' + (x - 90) + '" y="250" width="180" height="240" rx="10"/></clipPath><g clip-path="url(#' + id + ')">' + G('translate(' + (x - 98) + ' 218) scale(.36)', u) + '</g><rect x="' + (x - 90) + '" y="250" width="180" height="240" rx="10" fill="none" stroke="' + INKC + '" stroke-width="3"/>'; }
function thirds(k) { var s = SC.flat({ tilt: 20, inv: 26 }); return third(0, s) + third(1, s) + third(2, s) + SC.txt(320, 190, "اللوية التانية", OR, 44); }
sh([24, 4], HOLD, function (u) { return thirds(); });
sh([24, 5], HOLD, function (u) { return thirds() + crossAt(520, 370, 70, at(u, .1, .35)) + tagP(320, 590, "أقل حوالي التلت", OL, 42, at(u, .3, .4)); });
// 25 · bottom line: not broken, give it time, train the balance
function tile(i, k, art, name, col) { var x = [325, 325, 325][i], y = [140, 395, 650][i], id = "tl" + i; k = pop(k); if (k <= 0) return "";
  return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ') translate(' + -x + ' ' + -y + ')', '<rect x="46" y="' + (y - 108) + '" width="560" height="224" rx="12" fill="#120f0b" opacity=".16"/><rect x="40" y="' + (y - 114) + '" width="560" height="224" rx="12" fill="#f6efdc" stroke="' + INKC + '" stroke-width="3"/><clipPath id="' + id + '"><rect x="352" y="' + (y - 104) + '" width="238" height="204" rx="8"/></clipPath><g clip-path="url(#' + id + ')"><rect x="352" y="' + (y - 104) + '" width="238" height="204" fill="#eee5d0"/>' + art + '</g><rect x="352" y="' + (y - 104) + '" width="238" height="204" rx="8" fill="none" stroke="' + INKC + '" stroke-width="2"/>' + '<text x="196" y="' + (y + 14) + '" text-anchor="middle" direction="rtl" style="font:800 40px \'Noto Sans Arabic\';fill:' + col + '">' + name + '</text>'); }
function tiles(n, u, t) { var k = function (i) { return i < n - 1 ? 1 : i === n - 1 ? at(u, 0, .4) : 0; };
  return tile(0, k(0), k(0) > 0 ? AK.xray(471, 140, .86, { toes: toes(t) }) : "", "مش كسر", OR) + tile(1, k(1), k(1) > 0 ? G('translate(471 395) scale(.62) translate(-300 -400)', ZS({ tear: 0, scar: 1 })) : "", "اصبر عليه", BL) + tile(2, k(2), k(2) > 0 ? SC.balance(t - B0, 471, 742, .46) : "", "درّب توازنك", OL); }
sh(25, HOLD, function (u, d, t) { return HOOK.flat(u); });
sh([25, 1], HOLD, function (u, d, t) { return tiles(1, u, t); });
sh([25, 2], HOLD, function (u, d, t) { return tiles(2, u, t); });
sh([25, 3], HOLD, function (u, d, t) { return tiles(3, u, t); });
// 26 · the strangest: the outer bone reaches lower, so it blocks the way out and the foot rolls in
var MB = AK.bbox(AK.F.fibula)[3], MA = AK.bbox(AK.F.tibia)[3];
function mall(o) { o = o || {}; var s = 3.3, X = 318, Y = 330, yo = Y + MB * s, yi = Y + MA * s;
  return G('translate(' + X + ' ' + Y + ') scale(' + s + ')', AK.footFront({ inv: o.inv || 0, cut: 1, ghost: 0, bare: 1 })) +
    (o.a ? draw('M20 ' + yo + ' H330', o.a, OR, 5) + tagP(120, yo + 40, "بره: أوطى", OR, 28, o.a) : "") + (o.b ? draw('M310 ' + yi + ' H620', o.b, BL, 5) + tagP(530, yi - 40, "جوه: أعلى", BL, 28, o.b) : ""); }
sh(26, HOLD, function (u, d, t) { return AK.bruisedScene({ swell: 0, bruise: 0, scrape: 0 }) + qm(500, 120, at(u, .1, .4), 170); });
sh([26, 1], HOLD, function (u, d, t) { var k = at(u, 0, .7), p = 3 * Math.sin(t * 3); return AK.bruisedScene({ swell: 0, bruise: 0, scrape: 0 }) + G('translate(' + f(240 * (1 - k)) + ' ' + f(-160 * (1 - k)) + ')', PERSON.handTap([200 + p, 350 - p], 2.55, 1.15, { sleeve: "#8fa06a" })); });
sh([26, 2], HOLD, function (u, d, t) { return mall({ a: at(u, .3, .5) }); });
sh([26, 3], HOLD, function (u, d, t) { return mall({ a: 1, b: at(u, .1, .5) }); });
sh([26, 4], HOLD, function (u, d, t) { return mall({ a: 1, b: 1, inv: -2 * Math.max(0, Math.sin(u * 4)) }) + up(at(u, 0, .3), SC.arrow([[480, 742], [360, 738], [240, 700]], 16, BL)) + crossAt(130, 662, 48, at(u, .4, .35)); });
sh([26, 5], HOLD, function (u, d, t) { var k = at(u, .1, .8); return front(30 * k, .9 * k, .05) + up(at(u, .1, .3), SC.arrow([[430, 690], [520, 660], [560, 580]], 16, OR)) + up(at(u, .3, .3), SC.txt(540, 745, "لجوه", OR, 38)); });

// ════ opening card: the over-detailed hook, one continuous take ════
window.SCENE = window.SCENE || {};
var H1 = LN[1].start, H2 = LN[2].start, HH = H1 - 1.25;          // HH: back outside, he grips his ankle; H1 «وورمت»; H2 «ممكن بعد شهور»
var HB = lerp(LN[1].start, LN[1].end, .56), HF = lerp(LN[2].start, LN[2].end, .3);   // «وبعدين خفّت», «تتلوي تاني»
window.HOOKT = { hurt: HH, swell: H1, heal: HB, flat: HF, again: HF + 1.5, tear0: 0, tear1: 0, map: null };
function hookMap(t) { return t < 2 ? t : lerp(2, 4.25, clamp((t - 2) / Math.max(.6, HH + .3 - 2))); }   // the tearing fits the voice
function tHook(h) { return h < 2 ? h : 2 + (h - 2) / 2.25 * Math.max(.6, HH + .3 - 2); }               // hook time → video time (cues.js uses the same)
function xf(t, a, x, A, B) { return t < a ? A() : t >= a + x ? B() : A() + G("", B(), clamp((t - a) / x)); }
function gripped(u, z0) { var k = ease(u / 1.1), z = Math.pow(z0 || 1, 1 - k), a = [335, 552]; return G('translate(320 393) scale(' + z.toFixed(4) + ') translate(' + f(-lerp(a[0], 320, k)) + ' ' + f(-lerp(a[1], 393, k)) + ')', SC.hurt()); }
function swollen(u) { var k = ease(u / 1.1), z = Math.pow(2.2, 1 - k), g = ease((u - .1) / 1), b = ease((u - .3) / 1); return G('translate(' + f(lerp(330, 320, k)) + ' ' + f(lerp(390, 393, k)) + ') scale(' + z.toFixed(4) + ') translate(' + f(-lerp(190, 320, k)) + ' ' + f(-lerp(385, 393, k)) + ')', AK.bruisedScene({ swell: g * 1.45, bruise: b, throb: 1, pain: u > .8 ? 1 : 0 })); }
function healed(k) { return AK.bruisedScene({ swell: lerp(1.3, .12, k), bruise: lerp(.9, .4, k), old: 1 }); }
function hookScene(t) {
  if (t < HH + .35) return xf(t, HH, .35, function () { return HOOK.roll(hookMap(t)); }, function () { return gripped(t - HH, 2.6); });
  if (t < H1 + .3) return xf(t, H1 - .1, .3, function () { return gripped(t - HH, 2.6); }, function () { return swollen(t - H1 + .1); });
  if (t < HB + .4) return xf(t, HB, .4, function () { return swollen(t - H1 + .1); }, function () { return healed(0); });
  if (t < H2 + .3) return xf(t, H2 - .05, .3, function () { return healed(ease((t - HB) / 1)); }, function () { return HOOK.flat(0); });
  if (t < HF) return HOOK.flat(0) + G("", AK.calendar(520, 160, .95, { top: "بعد 3 شهور", days: Math.floor(28 * clamp((t - H2 - .2) / Math.max(.3, HF - H2 - .4))) }), ease((t - H2) / .25));
  return xf(t, HF + 1.5, .35, function () { return HOOK.flat(t - HF) + G("", AK.calendar(520, 160, .95, { top: "بعد 3 شهور", days: 28 }), 1 - ease((t - HF) / .25)); }, function () { return SC.hurt(); });
}
SCENE.intro = function (svg, t, li) { window.__t = t;
  return AK.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)"><rect width="608" height="660" fill="#eee5d0"/>' + G('translate(0 -44) scale(.95)', hookScene(t)) + '</g>'; };
SCENE.bumper = function (u, t) { window.__t = t; return AK.DEFS + '<rect width="180" height="200" fill="#eee5d0"/>' + G('translate(58 118) scale(.23)', AK.footSide({ per: 0, hot: .5 + .3 * Math.sin(t * 6) })); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  function box(i, art) { var x = 443 - i * 145, id = "ou" + i; return '<rect x="' + (x + 4) + '" y="16" width="137" height="256" rx="10" fill="#120f0b" opacity=".16"/><clipPath id="' + id + '"><rect x="' + x + '" y="10" width="137" height="256" rx="10"/></clipPath><g clip-path="url(#' + id + ')"><rect x="' + x + '" y="10" width="137" height="256" fill="#f3ead6"/>' + G('translate(' + x + ' 0)', art) + '</g><rect x="' + x + '" y="10" width="137" height="256" rx="10" fill="none" stroke="' + INKC + '" stroke-width="2.4"/>' + callout(String(i + 1), x + 115, 32, ease(u / .3 - i * .5)); }
  return AK.DEFS + '<g data-flat="1">' + box(0, G('translate(-48 6) scale(.36)', SC.flat({ tilt: 20, inv: 26 }))) + box(1, G('translate(68 140) scale(.42) translate(-300 -400)', ZS({ tear: .5, blood: .35 }))) + box(2, G('translate(-46 10) scale(.36)', AK.sensors({}))) + box(3, SC.balance(t, 72, 256, .56)) + '</g>'; };
