window.CHUNKS = [[0.0, 0.4082], [0.0, 0.475], [0.0, 0.1806, 0.4861, 0.7917], [0.0, 0.4194], [0.0, 0.5197], [0.0, 0.2692, 0.601, 0.8221], [0.0, 0.3931, 0.731], [0.0, 0.6], [0.0, 0.3299, 0.7887], [0.0, 0.4535], [0.0, 0.2275, 0.5079, 0.8201], [0.0, 0.5856], [0.0, 0.3223, 0.6825], [0.0, 0.3018, 0.497, 0.8225], [0.0, 0.4208, 0.7049], [0.0, 0.3613, 0.6258], [0.0, 0.2237, 0.411, 0.7489], [0.0, 0.4218, 0.9456], [0.0, 0.1422, 0.4133, 0.6667, 0.84], [0.0, 0.1673, 0.3156, 0.5741, 0.7871], [0.0, 0.2715, 0.5158, 0.8371], [0.0, 0.4306], [0.0, 0.1806, 0.3115, 0.4974, 0.644, 0.8455], [0.0, 0.3622, 0.7402], [0.0], [0.0, 0.6304]];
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

// ── «الشبورة على الطريق» — shots. Drawings: base.js, cabin.js, cars.js, side.js, close.js, places.js, hook.js, cards.js, more.js (FD.*, from real photos, ../refs/SOURCES.md),
// approved on ../review-drawings.jpg. Camera: dead still, then an eased fly onto the part being talked about.
// People: person kit + measured movements (mocap clips shieldEyes, raiseTorch, driveSide). The stalk's push and the fading red lamps: measured on real clips.
var Z = KH, W = [320, 393, 1], Q = { RED: "#b3231c", TEAL: "#2f7a45", BLUE: "#2f5a99", OR: "#bd552f", SKY: "#4a6f8a", INK: "#2a2016" };
(function () { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS + PR.DEFS + (window.BR && BR.DEFS || "") + (window.SM && SM.DEFS || ""); document.body.insertBefore(s, document.body.firstChild); })();   // gradients once, first in the page
// the drawings carry their own shading (approved without the automatic edge filter)
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK(line, chunk, delay, length) = 0→1 from there, eased; LK the same, straight
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function LK(l, c, dl, len) { return clamp((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
// camera: from a, then flies [line, chunk, delay, length, [x, y, zoom]]
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return inside(c, 320, 393, 640, 786); }; }
// the drawings are 640 × 786 with a few units to spare: the camera never looks past their edge
function inside(c, hw, hh, w, h) { var z = Math.max(c[2], 1), a = hw / z - 7, b = hh / z - 7; return [Math.max(a, Math.min(w - a, c[0])), Math.max(b, Math.min(h - b, c[1])), c[2]]; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1"' + (start === 11 ? "" : ' direction="ltr"') + ">" + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" direction="rtl" text-anchor="middle" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", bx(0, 0, sz, txt, col, txt.length * sz * .62 + 32)); }
function pin(x, y, k, s) { k = pop(k); return k <= 0 ? "" : k === 1 ? s : G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 1000) / 1000 + ") translate(" + f(-x) + " " + f(-y) + ")", s); }   // s grows out of (x, y)
function q_(x, y, s, k) { return pin(x, y, k, '<text x="' + x + '" y="' + f(y + s * .33) + '" text-anchor="middle" style="font:800 ' + s + 'px \'Noto Sans Arabic\';fill:#bd552f;paint-order:stroke;stroke:#fbf3e0;stroke-width:12px;stroke-linejoin:round">؟</text>'); }
function big(txt, x, y, k, col, fs) { k = clamp(k); return k <= 0 ? "" : op(k * 3, G("translate(" + x + " " + y + ") rotate(-5) scale(" + f(lerp(1.7, 1, ease(k)) * 100) / 100 + ")", '<rect x="' + -(fs || 118) * 1.1 + '" y="' + -(fs || 118) * .74 + '" width="' + (fs || 118) * 2.2 + '" height="' + (fs || 118) * 1.3 + '" rx="16" fill="#fffdf6" stroke="' + col + '" stroke-width="12"/><text x="0" y="' + (fs || 118) * .32 + '" text-anchor="middle" direction="rtl" style="font:400 ' + (fs || 118) + 'px Lalezar;fill:' + col + '">' + txt + "</text>")); }
var at_ = PR.at, HB = "#7db8ff";
function cab(o) { return at_(0, 0, .5, FD.cabin(o)); }
// the blue high-beam lamp of the dashboard, lit by k
function blue(x, y, r, k) { return CI.el(x, y, r, r, "#10161b", 5) + CI.el(x, y, r - 7, r - 7, "none", 0, ' stroke="url(#fcChr)" stroke-width="5"') + (k > .05 ? FD.bl(16, CI.el(x, y, r * .7, r * .6, "#3a8bff", 0, ' opacity="' + .75 * k + '"')) : "") + FD.beam(x + r * .16, y, r / 37, "hi", k > .5 ? HB : "#3a4650"); }
function stalkOn(p) { return at_(-60, 262, .95, FD.stalk({ p: p })) + blue(320, 118, 96, p > .85 ? 1 : 0); }
var LO = { k: 0, v: 30, speed: 30 };   // the calm drive on low beam

// ── 4 · what fog is: a cloud that has come down to the ground ──
sc(4, flies([320, 330, 1.12], [[4, 1, -.1, 1.0, [320, 500, 1.22]]]), function (u, t) { var d = sm(0, 1.05, t - CS(4, 1) + .15); return FD.cloud({ d: d }) + op(1 - LK(4, 1, -.15, .25), q_(320, 330, 170, (u - .1) / .4)) + op(LK(4, 1, 0, .25) * (1 - LK(4, 1, 1.0, .25)), CI.arrow(516, 330, 516, 470, "#bd552f", 18)); });
// ── 5 · at night the ground cools, the air on it cools, its vapour gathers into drops ──
sc(5, flies([330, 420, 1.0], [[5, 0, .35, .85, [420, 520, 1.42]], [5, 2, -.1, .8, [180, 250, 1.75]]]), function (u, t) { return FD.night({ k: lerp(.02, 1, sm(0, 2.3, u)) }) + pin(170, 244, LK(5, 2, -.15, .4), FD.condense(170, 244, 128, .06 + .94 * sm(-.65, .4, t - CS(5, 3)))); });
// ── 6 · like breath on a mirror, only here the drops hang in the air ──
sc(6, flies([320, 390, 1.0], [[6, 0, .3, .8, [320, 430, 1.3]]]), function (u, t) { return FD.mirror({ k: sm(.3, 1.05, u) }); });
sc([6, 1], flies([330, 400, 1.0], [[6, 2, -.05, .8, [330, 376, 1.5]]]), function (u, t) { return FD.hang(); });
// ── 7 · and the high beam? ──
sc(7, flies([320, 440, 1.05], []), function (u, t) { return stalkOn(FD.push(u - .42)); });
// ── 8 · it hits the drops, each sends a bit back, a white wall ──
sc(8, flies([400, 420, 1.12], [[8, 0, .2, .85, [190, 370, 1.5]]]), function (u, t) { return FD.beams({ k: 1 }); });
sc([8, 1], flies([320, 370, 1.0], [[8, 1, .9, .8, [300, 380, 1.22]]]), function (u, t) { return FD.optics({ u: sm(.1, 1.35, u) }); }, "in");
sc([8, 2], flies([320, 330, 1.12], []), function (u, t) { return cab({ k: sm(-.1, .35, u), v: 100, speed: 60, id: 2 }); });
// ── 9 · a torch in a bathroom full of steam (raising it: measured on a real man) ──
sc(9, flies([340, 400, 1.0], [[9, 1, -.1, .8, [300, 370, 1.18]]]), function (u, t) { return FD.bath({ t: Math.min(2.9, .55 + u) }); });
// ── 10 · the low beam points down at the asphalt: less comes back, the road shows ──
sc(10, flies([420, 440, 1.35], [[10, 1, -.1, .8, [210, 480, 1.5]], [10, 2, -.1, .85, W]]), function (u, t) { var k = LK(10, 2, .1, .4); return FD.beams({ k: 0 }) + pin(410, 680, k, FD.view(200, 606, 420, 160, { k: 0, vis: 60 })) + chip(108, 690, "اللي بتشوفه", Q.SKY, LK(10, 2, .35, .35), 20); });
sc([10, 3], flies([320, 330, 1.12], []), function (u, t) { return cab(Object.assign({ scene: FD.rear(640, 520, .17, { red: .9 }), id: 3 }, LO)); });
// ── 11–12 · the link line, then back to the road ──
sc(11, still(320, 393, 1), function (u, t) { var back = t >= CS(12); return LINKHOOK.frame(cab(Object.assign({ scene: FD.rear(640, 520, .17, { red: .9 }), id: 3 }, LO)), back ? t - CS(12) : u, { phase: back ? "out" : "in" }); });   // one shot, so the phone is never seen twice in a crossfade
sc([12, 1], flies([130, 480, 1.75], [[12, 2, -.15, .7, [320, 400, 1.0]]]), function (u, t) { var v = t - CS(12, 1); return FD.chain(sm(-.25, .3, v) >= 1 ? 1 : (v + .25) / .55, (t - CS(12, 2) + .35) / .6, (t - CS(12, 2) + .2) / .75) + q_(470, 210, 150, (t - CS(12, 2) - .15) / .35); });
// ── 13 · at 100 km/h a car needs about 80 m to stop ──
sc(13, flies([320, 190, 1.75], [[13, 1, -.1, .8, W]]), function (u, t) { var k = sm(-.05, 1.65, t - CS(13, 1)); return FD.braking({ k: k }) + FD.dial(320, 150, 116, { n: 8, u: 20, v: (t < CS(13, 1) ? 100 * sm(-.3, .45, u) : 100 * (1 - k)) / 160, minor: 4, txt: "km/h", red: 5 }) + chip(320, 748, "80 متر", Q.OR, LK(13, 2, 0, .35), 34); });
// ── 14 · you see only 50: the car standing ahead shows too late ──
sc(14, flies([440, 520, 1.35], [[14, 1, -.15, .85, [150, 510, 1.55]]]), function (u, t) { var k = clamp((u - .15) / .5); return FD.fifty({}) + (k > 0 ? CI.arrow(628, 678, lerp(600, 246, ease(k)), 678, "#4a6f8a", 20) : "") + chip(440, 734, "شايف 50 متر بس", Q.SKY, (u - .45) / .35, 22); });
sc([14, 2], flies([320, 330, 1.08], []), function (u, t, d) { return FD.late(clamp(u / 1.15)); });
// ── 15 · the one behind you, and the one behind them: crash after crash ──
sc(15, flies([200, 470, 1.4], [[15, 1, -.15, .8, [320, 440, 1.12]]]), function (u, t) { var b = CS(15, 2); return FD.chain(1, (u - .1) / .62, (t - b + .55) / .62); });
// ── 16 · glued to the red lamps ahead, thinking it is safe ──
sc(16, flies([320, 400, 1.0], [[16, 1, -.1, .9, [320, 420, 1.2]], [16, 3, -.05, .85, [320, 400, 1.0]]]), function (u, t) { var h = 1 - sm(-.1, .9, t - CS(16, 1)), b = sm(.62, .72, t - CS(16, 3)); return FD.glued({ haze: h, brake: b }) + op(h, q_(320, 250, 150, (u - .1) / .4)) + chip(320, 120, "في أمان؟", Q.RED, LK(16, 3, .25, .35), 32); });
// ── 17 · stopping where you are is not the answer ──
sc(17, flies([235, 520, 1.6], [[17, 1, -.4, .85, [235, 560, 1.95]]]), function (u, t) { return cab({ k: 0, v: 42 * (1 - sm(.1, 1.5, u)), speed: 42 * (1 - sm(.1, 1.5, u)), id: 4 }); });
sc([17, 1], flies([180, 480, 1.5], [[17, 1, .35, .85, [300, 420, 1.05]]]), function (u, t) { return FD.stopped({ u: -.6 }) + big("لأ", 320, 270, LK(17, 2, -.03, .22), "#d2322a", 150); });
// ── 18 · the traffic police: never stop on the road, for any reason; the one behind sees you only when it is too late ──
sc(18, flies([420, 330, 1.28], [[18, 1, -.05, .85, [420, 280, 1.6]]]), function (u, t) { return FD.nostop(); });
sc([18, 3], flies([300, 440, 1.0], [[18, 4, -.25, .7, [330, 490, 1.5]]]), function (u, t) { return FD.stopped({ u: lerp(-.35, 1.1, sm(.1, 1.45, u)) }); });
// ── 19 · in short: four rules ──
sc(19, still(320, 393, 1), function (u, t) { var s = "", i, B = [[164, 200], [476, 200], [164, 582], [476, 582]], n = 0; for (i = 1; i <= 4; i++) if (t >= CS(19, i) - .05) n = i; s = FD.rules({ n: Math.max(0, n - 1) });
  for (i = n; i < 4; i++) s += '<rect x="' + (B[i][0] - 146) + '" y="' + (B[i][1] - 176) + '" width="292" height="354" rx="12" fill="#e9e1cd" stroke="#8d8264" stroke-width="3" stroke-dasharray="16 11" stroke-dashoffset="' + f(-t * 22) + '"/>' + pin(B[i][0], B[i][1], (u - .05 - i * .1) / .35, '<text x="' + B[i][0] + '" y="' + (B[i][1] + 40) + '" text-anchor="middle" style="font:800 120px \'Noto Serif\';fill:#b9ab87">' + (i + 1) + "</text>");
  if (n > 0) { var k = clamp((t - CS(19, n) + .05) / .35), full = FD.rules({ n: n }), b = B[n - 1]; s += '<clipPath id="ruc"><rect x="' + (b[0] - 156) + '" y="' + (b[1] - 186) + '" width="312" height="380"/></clipPath>' + pin(b[0], b[1], k, '<g clip-path="url(#ruc)">' + full + "</g>"); } return s; });
// ── 20 · if you see nothing at all: off the road, wait for the sun ──
sc(20, flies([320, 330, 1.12], []), function (u, t) { return cab({ k: 0, v: 20, speed: 20, id: 5, over: '<rect y="90" width="1280" height="780" fill="#eef3f5" opacity="' + f(.35 + .5 * sm(0, .7, u)) + '"/>' }); });
sc([20, 1], flies([320, 470, 1.0], [[20, 2, .1, .9, [330, 520, 1.25]], [20, 3, -.1, .9, [330, 440, 1.0]]]), function (u, t) { var k = sm(-.1, 1.7, u); return at_(-24, 256, .56, FD.station({ up: .05 + .95 * sm(-.2, 1.3, t - CS(20, 3)) })) + FD.sedan(lerp(560, 150, k), 716, 1.02, { col: "#d8483a", lit: 1 - k, brake: k > .7 ? 1 : 0 }); });
// ── 21 · the danger may be on your own glass ──
sc(21, flies([320, 420, 1.0], [[21, 1, -.15, .95, [330, 240, 1.45]]]), function (u, t) { return cab({ k: 0, v: 0, speed: 0, id: 7, glass: FD.mist(0) }); });
// ── 22 · the simulator: the picture fades, and they speed up without feeling it ──
sc(22, flies([300, 400, 1.0], [[22, 1, -.15, .9, [440, 300, 1.45]], [22, 3, -.1, .9, [470, 560, 1.7]], [22, 5, -.1, .8, [210, 340, 1.45]]]), function (u, t) { var a = sm(-.1, 1.4, t - CS(22, 1)), v = sm(-.35, 1.25, t - CS(22, 4)); return FD.sim({ v: lerp(85, 101, v), fade: a, t: 1.7 - 1.4 * Math.cos(u * .8) }) + op(1 - LK(22, 5, -.15, .25), chip(424, 742, "85 ← 101", Q.RED, LK(22, 4, .8, .35), 26)); });
// ── 23 · clear the glass before you move ──
sc(23, flies([250, 560, 1.3], [[23, 1, .28, .8, [320, 330, 1.02]]]), function (u, t) { var on = t > CS(23, 1) + .16, p = ease((u - .05) / .75), m = sm(.35, 1.75, t - CS(23, 1)), px = Math.max(0, 1 - Math.abs(t - CS(23, 1) - .18) / .14) * 7;
  return CI.R(-300, -300, 1240, 1400, "#23282d", 0, 0) + at_(-100, 330, .74, FD.climate({ on: on ? 1 : 0 })) + G("translate(" + f((1 - p) * -330 + (1 - p) * 0 + px * .6) + " " + f((1 - p) * 260 - px * .4) + ")", WM.pressHand(310, 530, 1, 0)) + FD.bl(4, CI.R(26, 28, 600, 300, "#1b1712", 10, 0, ' opacity=".45"')) + '<svg x="20" y="18" width="600" height="300" viewBox="0 110 1280 640" preserveAspectRatio="none">' + FD.cabin({ k: 0, v: 0, speed: 0, id: 8, glass: FD.mist(m) }) + '</svg><rect x="20" y="18" width="600" height="300" rx="8" fill="none" stroke="#f6f1e4" stroke-width="9"/><rect x="20" y="18" width="600" height="300" rx="8" fill="none" stroke="#2a2016" stroke-width="3"/>'; });

// ── the hook card (608×660): his view, the finger on the stalk, the white wall, his eyes, the lorry driver's hands, the crash ──
SCENE.intro = function (svg, t, li) { window.__t = t; var L1 = CS(1), L2 = CS(2), TB = 1.0, TC = 1.98, TE = 4.0, s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g direction="ltr" clip-path="url(#inC)"><rect width="608" height="660" fill="#59646c"/>';
  function C3(c, z, inner) { c = inside([c[0], c[1], z], 304, 330, 640, 786); return G("translate(304 330) scale(" + z.toFixed(4) + ") translate(" + f(-c[0]) + " " + f(-c[1]) + ")", inner); }
  function kk(a, d) { return ease((t - a) / (d || .26)); }
  var b = kk(TB), c = kk(TC), d = kk(L1 - .06), e = kk(TE), g = kk(L2 - .06, .34);
  function drive(k, z) { return FD.cabin({ k: k, v: 100, speed: 60, id: 9, over: op(lerp(.95, .15, k), FD.truck(lerp(300, 236, clamp(t / 2.9)), lerp(800, 850, clamp(t / 2.9)), z, { lit: 1 })) }); }
  if (b < 1) { var z0 = ease(t / 1.2); s += C3([320, lerp(392, 372, z0)], lerp(.96, 1.06, z0), at_(0, 0, .5, drive(0, lerp(.36, .44, t / 1.2)))); }
  if (b > 0 && c < 1) s += op(b, C3([320, 420], 1.0, stalkOn(FD.push(t - TB - .36))));
  if (c > 0 && d < 1) { var q = t - TC; s += op(c, C3([lerp(320, 300, ease(q / .9)), lerp(372, 300, ease(q / .9))], lerp(1.06, 1.3, ease(q / .9)), at_(0, 0, .5, drive(sm(.02, .34, q), lerp(.46, .58, q))))); }
  if (d > 0 && e < 1) { var w = t - L1; s += op(d, C3([320, lerp(400, 370, ease(w / .9))], lerp(1.0, 1.16, ease(w / .9)), FD.eyes({ sq: sm(.1, .45, w) - .3 * sm(.75, .95, w) + .3 * sm(1.0, 1.15, w) }))); }
  if (e > 0 && g < 1) { var v = t - TE; s += op(e, C3([lerp(320, 340, ease(v / 1.1)), lerp(392, 330, ease(v / 1.1))], lerp(1.0, 1.22, ease(v / 1.1)), FD.blinded({ t: .1 + v, k: sm(0, .35, v) }))); }
  if (g > 0) { var y = t - L2, h1 = ease((y - .55) / .75), h2 = ease((y - 2.1) / .75); s += op(g, C3([lerp(lerp(320, 268, h1), 320, h2), lerp(lerp(250, 590, h1), 393, h2)], lerp(lerp(1.12, 1.32, h1), .93, h2), FD.desert({}) + chip(140, 256, "12 مصاب", "#a3261c", (t - 8.02) / .35, 34))); }
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return '<rect x="0" y="20" width="180" height="180" fill="#aeb9c0"/>' + at_(14, 26, .24, FD.glued({ brake: .5 + .5 * Math.sin(t * 6) })); };
SCENE.outro = function (svg, u, t) { window.__t = t; function box(i, inner, bg) { var x = 6 + i * 200; return '<clipPath id="ou' + i + '"><rect x="' + x + '" y="8" width="188" height="264" rx="10"/></clipPath><g clip-path="url(#ou' + i + ')"><rect x="' + x + '" y="8" width="188" height="264" fill="' + bg + '"/>' + G("translate(" + x + " 8)", inner) + '</g><rect x="' + x + '" y="8" width="188" height="264" rx="10" fill="none" stroke="#2a2016" stroke-width="3"/>'; }
  return '<g direction="ltr"><rect width="600" height="280" fill="#e9dfc8"/>' + box(0, FD.bl(16, CI.el(94, 136, 72, 60, "#39e07a", 0, ' opacity="' + f(.42 + .1 * Math.sin(t * 2)) + '"')) + FD.beam(112, 140, 2.5, "lo", "#57f094"), "#12181c") + box(1, FD.dial(94, 128, 80, { n: 6, u: 40, v: (30 + .8 * Math.sin(t * 3)) / 240, minor: 4, txt: "", red: 5 }) + '<text x="94" y="248" text-anchor="middle" style="font:800 40px \'Noto Sans\';fill:#fff">30</text>', "#262c31") + box(2, G("scale(.2) translate(-90 0)", FD.road({ vx: 560, vy: 330, yb: 1560, K: 1000, H: 1.5, zn: 1.2, k: 0, v: 30, vis: 26, id: "fdOu" }) + FD.fog(9, -100, 1380, 100, 400, 160, 260, 12, .7)), "#8d99a3") + callout("1", 32, 36, ease(u / .3)) + callout("2", 232, 36, ease(u / .3 - .5)) + callout("3", 432, 36, ease(u / .3 - 1)) + "</g>"; };
