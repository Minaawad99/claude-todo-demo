window.CHUNKS = [[0.0], [0.0], [0.0, 0.5], [0.0, 0.2868, 0.6537], [0.0, 0.3256, 0.6899], [0.0, 0.2426, 0.4885, 0.682, 0.8951], [0.0, 0.6404], [0.0, 0.418, 0.746], [0.0, 0.4194], [0.0], [0.0, 0.4794, 0.6634, 0.8571], [0.0, 0.6343], [0.0, 0.3204, 0.7217], [0.0, 0.3765, 0.6853], [0.0], [0.0, 0.6906], [0.0, 0.3763, 0.7062], [0.0, 0.3415, 0.7317], [0.0, 0.2997, 0.6048, 0.817], [0.0], [0.0, 0.2782, 0.5599], [0.0, 0.1448, 0.3378, 0.6564], [0.0, 0.1464, 0.289, 0.5304, 0.6179, 0.8992], [0.0, 0.6157], [0.0], [0.0, 0.2151, 0.4605, 0.7479], [0.0, 0.2037, 0.4185, 0.5506, 0.7051, 0.868], [0.0, 0.4167], [0.0, 0.6304]];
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

// «ليه الجرّاحين بيلبسوا أخضر؟» — shots. Drawings: base.js, draw.js (GS.*, traced from real photos, ../refs/SOURCES.md), approved on
// ../review-drawings.jpg; the acted scenes: acts.js (SC.*, movements measured from real people), approved in the motion test.
// Lines 3–7 are the ghost test, full screen, exactly as the user approved it on a phone: red on black, then plain white.
// The ghost the viewer sees on the white is never drawn.
var Z = GS, W = [320, 393, 1];
(function () {   // gradients once, first in the page (a url(#id) takes the first element with that id)
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS; document.body.insertBefore(s, document.body.firstChild);
})();
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };   // the drawings carry their own shading

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK(line, chunk, delay, length) = 0→1 from there
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function box(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || C2.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" text-anchor="middle" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 25; return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", box(0, 0, sz, txt, col, txt.length * sz * .6 + 32)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .62 + 30, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), d = "M" + f(px) + " " + f(py) + " L" + f(lerp(px, ax, a)) + " " + f(lerp(py, ly, a));
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/><circle cx="' + px + '" cy="' + py + '" r="5" fill="#2a2016" stroke="#fff" stroke-width="1.6"/>' + op(b, box(lx, ly, sz, txt, col, w)); }
function xmark(x, y, s, k) { k = pop(k); if (k <= 0) return ""; return G("translate(" + f(x) + " " + f(y) + ") scale(" + (s * k).toFixed(3) + ")", '<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#c3203a" stroke-width="10" stroke-linecap="round"/>'); }
function s4(k) { return f(k * 100) / 100; }

// ── 9–13 · where did the ghost come from? the eye, the three kinds of cone, the tired red one, white minus red ──
sc(9, flies([320, 410, 1], [[9, 0, .15, 1.1, [320, 400, 1.5]]]), function (u) { return SC.eye(u + .15); });
sc(10, flies([330, 393, 1], [[10, 0, .55, 1.3, [440, 340, 1.75]]]), function (u) { return Z.eyeCut(320, 330, 1.72, { light: 1 }) + lab(452, 318, 520, 190, "الشبكية", "#9a6a1a", (u - .35) / .5, 21); }, "in");
sc([10, 1], still(320, 393, 1), function (u, t) { var kr = KK(10, 1, -.1, .35), kg = KK(10, 2, -.1, .35), kb = KK(10, 3, -.1, .35), T = ease((t - CS(11, 0) - .3) / 1.5), q = function (k, x, c) { return '<g opacity="' + (.16 + .84 * k).toFixed(3) + '">' + Z.cone(x, 130, 1.12, c, c === "red" ? { tired: T } : {}) + "</g>"; }, e = KK(11, 0, 0, .4), w = KK(11, 1, -.05, .35);
  return q(kr, 130, "red") + q(kg, 320, "green") + q(kb, 510, "blue") + (e < .5 ? chip(130, 78, "الأحمر", C2.RED, T_(10, 1) / .35) : chip(130, 78, "تعبانة", "#8a8378", T_(11, 0) / .4)) + chip(320, 78, "الأخضر", "#2f7a38", T_(10, 2) / .35) + chip(510, 78, "الأزرق", "#2f559c", T_(10, 3) / .35) + (t >= CS(11, 1) ? chip(130, 742, "إشارة ضعيفة", "#8a8378", T_(11, 1) / .35, 22) + chip(415, 742, "إشارة قوية", C2.GREEN, T_(11, 1) / .35 - .5, 22) : ""); }, "in");
sc(12, flies([170, 300, 1.55], [[12, 1, .35, 1.5, [440, 330, 1.4]]]), function (u, t) { var q = KK(12, 2, -.15, .5); return '<g opacity="' + (1 - .72 * q).toFixed(3) + '">' + Z.speaker(150, 270, .92, { loud: q < .5 ? 1 : 0 }) + (q < 1 ? op(1 - q, Z.waves(236, 290, 1, 1, 4)) : "") + "</g>" + circ("p12", 470, 300, 150, Z.ear(470, 300, 1.12)) + chip(470, 498, "كل حاجة بقت واطية", C2.BROWN, q > 0 ? T_(12, 2) / .35 + .1 : 0, 23); });
sc(13, flies([320, 393, 1], [[13, 2, .1, 1.2, [320, 420, 1.16]]]), function (u, t) { var k = KK(13, 1, -.05, .6), m = KK(13, 2, -.1, .4), c = function (x, y, col, o) { return '<circle cx="' + x + '" cy="' + y + '" r="150" fill="' + col + '" opacity="' + o.toFixed(3) + '" style="mix-blend-mode:screen"/>'; }, b = 1 + .012 * Math.sin(t * 2.4);
  return '<rect x="34" y="34" width="572" height="650" rx="16" fill="#14161a" stroke="#2a2016" stroke-width="3"/><g style="isolation:isolate" transform="translate(320 360) scale(' + b.toFixed(4) + ') translate(-320 -360)">' + c(320, 270, "#ff2828", 1 - k) + c(236, 416, "#28eb3c", 1) + c(404, 416, "#284dff", 1) + "</g>" + op(k, '<circle cx="320" cy="270" r="148" fill="none" stroke="#ff6a60" stroke-width="3.4" stroke-dasharray="10 9"/>') +
    (m < 1 ? op(1 - m, k < .5 ? chip(320, 632, "التلاتة مع بعض = أبيض", C2.INK, (u - .25) / .35) : chip(320, 632, "الأحمر ناقص", C2.RED, T_(13, 1) / .35)) : "") + chip(320, 632, "أخضر مزرق", C2.TEAL, m > 0 ? T_(13, 2) / .35 + .1 : 0, 30); });

// ── 14–18 · in the operating room ──
sc(14, flies(W, [[14, 0, .1, 1.3, [310, 320, 1.35]]]), function (u) { return SC.hook1(u + .6); });
sc(15, flies([330, 610, 1.6], [[15, 1, -.75, 1.1, [320, 353, 1.12]]]), function (u, t) { return SC.operate(u * 1.05) + lab(320, 92, 500, 230, "كشاف قوي", C2.INK, KK(15, 1, .05, .4)); });
sc(16, flies(W, [[16, 2, -.2, 1.3, [320, 440, 1.18]], [17, 0, -.2, 1.0, W], [17, 1, -.1, 1.6, [320, 520, 1.6]]]), function (u, t) { return SC.team(u, CS(17, 0) - CS(16) + .35, { bare: 1, g0: CS(16, 1) - CS(16) - .2, gk: KK(16, 1, -.15, .5) }); });
hud([16, 1], [17, 0], function (u) { return '<g data-flat="1">' + chip(320, 62, "على الأبيض: باينة", C2.RED, u / .35) + "</g>"; });
hud([17, 1], 18, function (u) { return '<g data-flat="1">' + chip(320, 62, "على الأخضر: بتستخبّى", C2.GREEN, u / .35) + "</g>"; });
sc(18, still(320, 393, 1), function (u, t) { var T = 1 - KK(18, 1, -.1, .9); return '<rect x="-20" y="-20" width="680" height="830" fill="#3f9a86" opacity="' + (.42 * ease(u / .5)).toFixed(3) + '"/>' + SC.cones(0, { T: T, bare: 1 }) + (T > .5 ? chip(130, 78, "تعبانة", "#8a8378") : chip(130, 78, "ارتاحت", C2.RED, T_(18, 1) / .35 - .4)); });
sc([18, 2], still(320, 393, 1), function (u, t) { var k = ease((u - .25) / .9), mix = function (a, b) { return "#" + [1, 3, 5].map(function (i) { return ("0" + Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)).toString(16)).slice(-2); }).join(""); };
  return circ("p18", 320, 330, 268, Z.field(320, 330, 2.3, { bare: 1, shades: lerp(.1, 1, k) }), mix("#a32a28", "#d99a62")) + Z.shades(166, 640, 314, 34, ["#5e0f12", "#8f1d1f", "#b5332f", "#d8483f", "#f07a68"].map(function (c) { return mix("#a32a28", c); })) + (k < .5 ? chip(320, 716, "عين تعبانة", "#8a8378") : chip(320, 716, "عين مرتاحة", C2.GREEN, (u - .7) / .35)); });

// ── 19–22 · who noticed first, the white room, Sherman's green, steam not colour ──
sc(19, flies(W, [[19, 0, .1, 1.2, [320, 330, 1.25]]]), function (u) { var b = SC.br(u); return Z.oldRoom({ tx: 520, ty: 700 }) + '<g style="filter:brightness(0)" opacity=".86">' + man(300, 330, 2.2, { outfit: WHT, arms: CLASP, breath: b, face: { mask: "gauze" } }).svg + "</g>" + G("translate(300 600) scale(" + s4(pop((u - .15) / .4)) + ")", word(0, 40, "؟", 170, "#fbf8f1")); });
sc(20, flies(W, [[20, 2, -.1, 1.2, [250, 360, 1.3]]]), function (u, t) { return SC.glare(Math.max(0, t - CS(20, 2) + .25), { b: u, bare: 1 }); });
hud([20, 2], 21, function (u) { return '<g data-flat="1">' + chip(490, 62, "النور بيزغلل", C2.RED, (u - .15) / .35) + "</g>"; });
sc(21, still(320, 393, 1), function (u, t) { var sp = CS(21, 2) + .75, kp = pop((t - sp) / .4), ky = pop(T_(21, 3) / .4 + (t < CS(21, 3) ? -1 : 0));
  return SC.paint(u * .78, { bare: 1 }) + chip(150, 62, "هاري شيرمان", C2.BLUE, t < CS(21, 1) ? 0 : T_(21, 1) / .35) + (kp > 0 ? G("translate(530 640) scale(" + s4(kp) + ") translate(-530 -640)", circ("p21", 530, 640, 86, Z.leaf(530, 642, .34, 14 + 3 * Math.sin(t * 1.4)), "#f7f3e8") + box(530, 752, 23, "لون السبانخ", "#3f7a2f", 196)) : "") +
    (ky > 0 ? G("translate(132 214) rotate(-5) scale(" + s4(ky) + ")", journal()) : ""); });
// the printed page he wrote about it: columns of text, the year on top (no made-up title)
function journal() { var g = '<path d="M-88 -112 H84 L90 116 H-84Z" fill="#2a2016" opacity=".28" transform="translate(7 9)"/><path d="M-88 -112 H84 L90 116 H-84Z" fill="#f4ecd8" stroke="#2a2016" stroke-width="2.4"/><path d="M-88 -112 H84 L90 116 H-84Z" fill="url(#volSoft)"/>' + N("1914", 0, -56, 46, "#c3203a") + '<path d="M-68 -38 H66" stroke="#2a2016" stroke-width="2"/>', i, c; for (c = 0; c < 2; c++) for (i = 0; i < 12; i++) g += '<path d="M' + (-68 + c * 72) + " " + (-22 + i * 11) + " h" + (i % 5 === 4 ? 34 : 60) + '" stroke="#6f6556" stroke-width="2.6"/>'; return g; }
sc(22, flies([320, 408, 1.05], [[22, 1, 0, 1.3, [320, 440, 1.3]]]), function (u, t) { var b = SC.br(u); return Z.theatre({ mist: .35 }) + man(320, 250, 2.2, { arms: CLASP, breath: b, face: { mask: "surgical", eyes: SC.blink(u, .3) } }).svg + (t > CS(22, 2) ? G("", chip(320, 452, "معقّمة؟", C2.INK, T_(22, 2) / .35, 40)) : "") + (t > CS(22, 3) ? xmark(320, 456, 3, T_(22, 3) / .32) : ""); });
sc([22, 4], flies(W, [[22, 4, .2, 1.3, [320, 380, 1.12]]]), function (u, t) { return SC.steam(u, { bare: 1 }) + chip(320, 660, "بخار سخن تحت ضغط", C2.GREEN, (u - .2) / .35); });

// ── 23–25 · the link in the bio (episode 1 of the after-60-seconds test), back to the room, the short of it ──
sc(23, flies([320, 380, 1.12], [[23, 0, 0, .5, W]]), function (u, t) { return LINKHOOK.frame(SC.steam(u + 2, { bare: 1 }), u, { phase: "in" }); });
sc(24, still(320, 393, 1), function (u) { return LINKHOOK.frame(SC.team(u, -2, { bare: 1, gk: 0 }), u, { phase: "out" }); });
sc(25, flies([320, 200, 1.75], [[25, 2, -.25, 1.1, W]]), function (u, t) { var a = pop((u + .05) / .4), b = pop((t - CS(25, 2) + .1) / .4), c = pop((t - CS(25, 3) + .1) / .4), P1 = function (k, x, y, s) { return k <= 0 ? "" : G("translate(" + x + " " + y + ") scale(" + s4(k) + ") translate(" + -x + " " + -y + ")", s); }, gx = 5 * Math.sin(t * 1.3), gy = 4 * Math.cos(t * 1.1), br = SC.br(t);
  return P1(a, 320, 180, circ("p25a", 320, 180, 132, Z.field(320, 180, 1.16, { bare: 1 }), "#d99a62")) + P1(b, 165, 542, circ("p25b", 165, 542, 142, '<rect x="20" y="392" width="300" height="300" fill="#dfe9e4"/>' + man(165, 462, 1.3, { outfit: WHT, arms: CLASP, breath: br, face: { mask: "surgical", eyes: SC.blink(t, 0) } }).svg + Z.ghost(165 + gx, 622 + gy, .13, { col: "#54cdbb", after: 1 }), "#dfe9e4")) + P1(c, 475, 542, circ("p25c", 475, 542, 142, man(475, 462, 1.3, { arms: CLASP, breath: br, face: { mask: "surgical", eyes: SC.blink(t, 1) } }).svg, "#dfe9e4")) +
    chip(320, 338, "الأحمر بيتعب عينك", C2.RED, t < CS(25, 1) ? 0 : T_(25, 1) / .35, 22) + (b > 0 ? chip(165, 722, "شبح على الأبيض", C2.TEAL, (t - CS(25, 2)) / .35, 21) + draw("M240 366 Q212 374 200 396", KK(25, 2, 0, .4), C2.INK, 3.4) : "") + (c > 0 ? chip(475, 722, "الأخضر بيخبّيه", C2.GREEN, (t - CS(25, 3)) / .35, 21) + draw("M400 366 Q428 374 440 396", KK(25, 3, 0, .4), C2.INK, 3.4) : ""); });

// ── 26 · before white: the dark coat with the old blood on it ──
sc(26, flies([320, 280, 1.45], [[26, 1, -.1, 1.5, W], [26, 3, -.35, 1.1, [320, 528, 1.55]], [26, 5, -.5, 1.2, [320, 346, 1.15]]]), function (u, t) { return SC.frock(u, { up: KK(26, 5, -.2, .6) }); });

// ── the hook card, the bumper, the summary picture ──
SCENE.intro = function (svg, t, li) { window.__t = t; if (t > 5.95) return ""; var c1 = CS(1) - .1, n = clamp((t - c1) / .3), z = lerp(1, 1.12, ease((t - .5) / 1.6)), z2 = lerp(1, 1.12, ease((t - 4.2) / 1.2));
  function v(z, s) { return G("translate(304 330) scale(" + (.96 * z).toFixed(4) + ") translate(-320 -345)", s); }
  return '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">' + (n < 1 ? v(z, SC.hook1(t + .3)) : "") + op(n, v(z2, SC.hook2(Math.max(0, t - c1)))) + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return '<rect x="10" y="30" width="160" height="160" fill="#dfe9e4"/>' + G("translate(90 128) scale(.245) translate(-320 -430)", man(320, 330, 2.3, { breath: SC.br(t), arms: CLASP, face: { mask: "surgical", eyes: 1.1, look: [Math.sin(u * 3) * .8, -.2] } }).svg) + Z.ghost(90 + 44 * Math.sin(u * 3), 74 + 4 * Math.cos(u * 4), .06, { after: 1 }); };
SCENE.outro = function (svg, u, t) { window.__t = t; var gx = 4 * Math.sin(t * 1.3), e = function (id, x, s, bg) { return circ(id, x, 134, 86, s, bg); }, b = SC.br(t);
  return e("o1", 104, Z.field(104, 134, .78, { bare: 1 }), "#d99a62") + e("o2", 300, man(300, 86, .82, { outfit: WHT, arms: CLASP, breath: b, face: { mask: "surgical", eyes: SC.blink(t, 0) } }).svg + Z.ghost(300 + gx, 180, .08, { col: "#54cdbb", after: 1 }), "#dfe9e4") + e("o3", 496, man(496, 86, .82, { arms: CLASP, breath: b, face: { mask: "surgical", eyes: SC.blink(t, 1) } }).svg, "#dfe9e4") + arrow(194, 134, 210, 134, INK, 4) + arrow(390, 134, 406, 134, INK, 4) + callout("1", 104, 244, ease(u / .3), 18) + callout("2", 300, 244, ease(u / .3 - .5), 18) + callout("3", 466, 244, ease(u / .3 - 1), 18) + callout("4", 526, 244, ease(u / .3 - 1.5), 18); };

// ── the ghost test (lines 3–7): a layer over the whole page, its own captions above the ghost, the watermark in cream on the black ──
(function () {
  var box = document.querySelector(".canvas"), d = document.createElement("div"), st = document.createElement("style"), T0 = 5.46, RED = 5.70, OFF = CS(5, 4) + .33, END = LN[8].start, cur = "", capI = "";
  st.textContent = "#outro .art,#outro .art svg{background:none;overflow:visible}#test{position:absolute;inset:0;z-index:50;visibility:hidden}#test svg{position:absolute;inset:0;width:360px;height:640px;display:block}#testCap{position:absolute;left:34px;right:34px;top:92px;text-align:center;font:700 16px/1.6 'Noto Sans Arabic',sans-serif}#testCap .en{font-size:11px;margin-top:3px}#test.k #testCap{color:#d8d2c4}#test.k .en{color:#9db6c8}#test.k .k-o,#test.k .en b{color:#ff8a5c}#test.k .k-b{color:#fff}#test.w #testCap{color:#2a2016}";
  document.head.appendChild(st); d.id = "test"; d.innerHTML = '<svg viewBox="0 0 1080 1920"></svg><div id="testCap"></div>'; box.appendChild(d); var svg = d.firstChild, cap = d.lastChild;
  var BODY = "M540 560C690 560 760 720 772 920C782 1080 784 1230 792 1330C760 1362 728 1330 700 1340C668 1352 650 1378 612 1364C580 1352 566 1330 536 1340C500 1352 480 1382 440 1366C408 1352 392 1326 356 1340C330 1350 306 1352 288 1330C296 1230 298 1080 308 920C320 720 390 560 540 560Z";
  function pic(k) { return '<rect width="1080" height="1920" fill="#000"/>' + (k < 0 ? "" : '<path d="' + BODY + '" fill="#ee0000"/><ellipse cx="468" cy="760" rx="34" ry="48" fill="#000"/><ellipse cx="612" cy="760" rx="34" ry="48" fill="#000"/><circle cx="540" cy="880" r="11" fill="#fff"/>' + ["٣", "٢", "١"].map(function (n, i) { return '<text x="' + (640 - i * 100) + '" y="1500" text-anchor="middle" style="font:700 64px \'Noto Sans Arabic\';fill:' + (i < k ? "#fff" : "#444") + '">' + n + "</text>"; }).join("")); }
  function layer(t) {
    var on = t >= T0 && t < END + .4, white = t >= OFF, wm = window.WATERMARK && WATERMARK.el; d.style.visibility = on ? "visible" : "hidden"; if (wm) wm.style.color = on && !white && t > 5.6 ? "#f6f0e0" : "#2a2016"; if (!on) return;
    d.style.opacity = t < RED ? clamp((t - T0) / .2).toFixed(3) : t > END ? (1 - clamp((t - END) / .4)).toFixed(3) : 1; d.className = white ? "w" : "k";
    var k = t < RED ? -1 : [CS(5, 2), CS(5, 3), CS(5, 4)].filter(function (x) { return t >= x; }).length, key = white ? "w" : "k" + k; if (key !== cur) { svg.innerHTML = white ? '<rect width="1080" height="1920" fill="#fff"/><circle cx="540" cy="880" r="11" fill="#000"/>' : pic(k); cur = key; }
    var li = 3, ci = 0; while (li < 7 && LN[li + 1].start <= t) li++; while (ci < CHUNKS[li].length - 1 && CS(li, ci + 1) <= t) ci++; key = li + "," + ci; if (key !== capI) { cap.innerHTML = DATA.caps[li][ci].h; capI = key; } cap.style.opacity = t < LN[3].start ? 0 : ease((t - CS(li, ci)) / .15).toFixed(3); }
  window.addEventListener("load", function () { var r = window.renderAt; window.renderAt = function (t) { var v = r(t); layer(t); return v; }; });
})();
