window.CHUNKS = [[0.0, 0.6836], [0.0, 0.2643, 0.4806, 0.7216], [0.0, 0.4801, 0.7305], [0.0, 0.5], [0.0, 0.6286], [0.0, 0.2472, 0.5483, 0.7992], [0.0, 0.2686, 0.5827, 0.7616], [0.0], [0.0, 0.0745, 0.1967, 0.3599, 0.5922, 0.7961], [0.0, 0.3356, 0.4418, 0.6735], [0.0], [0.0, 0.25, 0.4768, 0.7708], [0.0, 0.6458], [0.0, 0.106, 0.351, 0.5901], [0.0, 0.1451, 0.3675, 0.5888, 0.7869], [0.0, 0.4426, 0.7006, 0.8475], [0.0, 0.3012, 0.7651], [0.0, 0.1292, 0.4587, 0.6583, 0.7691], [0.0, 0.5321], [0.0, 0.1529, 0.3488, 0.5616, 0.7818], [0.0, 0.1801, 0.3794, 0.5577, 0.6992], [0.0, 0.301, 0.5601, 0.7863], [0.0], [0.0, 0.6304]];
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

// ── «الروج الأحمر معمول من إيه؟» — shots. Drawings: draw.js, props.js, real.js, woman.js and the shared portrait (../refs/SOURCES.md).
// Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about. Life: the measured movements
// (lipstick, pestle, spoon, ring, bite), her blinks, the colony breathing, lead running in the blood.
var Z = RL, CU = CLOSEUP, RED = "#b3142c", GREEN = "#4f8a3a", LEADC = "#4a6f8a", GOLD = "#8a6420", DARK = "#2a2016";
var ZDEFS = (CU.DEFS + Z.DEFS + Z.PDEFS).replace(/<(pattern|mask) /g, '<$1 visibility="visible" ');
function pp() { return paper() + ZDEFS; }
function flat(s) { return '<g data-flat="1">' + s + "</g>"; }                    // the drawings carry their own shading
function g(x, y, s, i) { return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + i + "</g>"; }
var W = [320, 393, 1];
var W1 = { base: "womanCasual", colors: { lip: "#c4142a", shirt: "#8fb0a8", shirtD: "#6a8d85" } };
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', flat('<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800))); }
// a name on a leader line that starts on a busy drawing: dot, line, box
function lab(px, py, lx, ly, txt, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var e = ease(k * 1.6), w = txt.length * 13 + 26, ax = Math.abs(lx - px) < w / 2 ? lx : lx < px ? lx + w / 2 : lx - w / 2, x = lerp(px, ax, e), y = lerp(py, ly, e);
  return flat('<path d="M' + px + ' ' + py + ' L' + f(x) + ' ' + f(y) + '" stroke="#fbf8f1" stroke-width="5" opacity=".8"/><path d="M' + px + ' ' + py + ' L' + f(x) + ' ' + f(y) + '" stroke="#2a2016" stroke-width="1.8"/><circle cx="' + px + '" cy="' + py + '" r="4.6" fill="#2a2016" stroke="#fff" stroke-width="1.5"/>' + (k > .5 ? chip(txt, lx, ly, col, (k - .5) * 2, 21) : "")); }
function qm(x, y, k, sz) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<text text-anchor="middle" style="font:900 ' + (sz || 150) + "px 'Noto Sans Arabic';fill:" + ORANGE + ';paint-order:stroke;stroke:#fbf8f1;stroke-width:10;stroke-linejoin:round">؟</text>'); }
function big(x, y, z, t, col, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<text direction="ltr" text-anchor="middle" style="font:800 ' + z + "px 'Noto Serif',serif;fill:" + (col || "#8b0a20") + ';paint-order:stroke;stroke:#fbf8f1;stroke-width:9;stroke-linejoin:round">' + t + "</text>"); }
function badge(x, y, r, ok, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * r / 82) + ')', flat('<circle r="82" fill="' + (ok ? OLIVE : "#b3142c") + '" stroke="#2a2016" stroke-width="4"/><path d="' + (ok ? "M-38 2L-10 32L42 -30" : "M-32 -32L32 32M32 -32L-32 32") + '" fill="none" stroke="#fbf8f1" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>')); }
function arr(x0, y0, x1, y1, k) { k = ease(k); if (k <= 0) return ""; var a = Math.atan2(y1 - y0, x1 - x0), X = lerp(x0, x1, k), Y = lerp(y0, y1, k), h = 24, bx = X - Math.cos(a) * 10, by = Y - Math.sin(a) * 10;
  return flat('<path d="M' + x0 + " " + y0 + "L" + f(bx) + " " + f(by) + '" stroke="#fbf8f1" stroke-width="13" stroke-linecap="round"/><path d="M' + x0 + " " + y0 + "L" + f(bx) + " " + f(by) + '" stroke="' + ORANGE + '" stroke-width="7" stroke-linecap="round"/><path d="M' + f(X) + " " + f(Y) + "L" + f(X - Math.cos(a - .5) * h) + " " + f(Y - Math.sin(a - .5) * h) + "L" + f(X - Math.cos(a + .5) * h) + " " + f(Y - Math.sin(a + .5) * h) + 'Z" fill="' + ORANGE + '" stroke="#2a2016" stroke-width="1.6"/>'); }
function grow(k, x, y, s) { k = pop(k); return k <= 0 ? "" : '<g transform="translate(' + x + " " + y + ") scale(" + f(k * 100) / 100 + ") translate(" + -x + " " + -y + ')">' + s + "</g>"; }

// ── pictures used more than once ──
function facePic(t, o) { return g(322, 486, .43, Z.woman(Object.assign({ t: t }, o || {}))); }
function lensColony(t, k) { return grow(k, 330, 545, Z.lens(330, 545, 178, Z.pad({ x: 330, y: 800, s: 2.1 }) + g(330, 545, .62, Z.colony({ t: t, n: .7 })), { handle: false })); }
function boxPic(k, hi) { return Z.carton({ x: 318, y: 262, s: .94, rot: 24 }) + grow(k, 330, 560, Z.lens(330, 560, 172, '<g transform="translate(330 560) rotate(8) scale(1.78) translate(' + -Z.CARM[0] + " " + -Z.CARM[1] + ')">' + Z.carton({ hi: hi == null ? 1 : hi }) + "</g>", { ang: 50 })); }
function crush(k) { return Z.palm({ x: -128, y: 150, s: .66, k: k }) + Z.lens(116, 158, 98, Z.bug({ x: 116, y: 158, s: 1.62, sd: 4, bare: .05, n: 3.4 }), { handle: false }); }
var SEVENTY = (function () { var s = ""; for (var i = 0; i < 112; i++) s += Z.bug({ x: 30 + (i % 16) * 38.5 + 30 * (CU.rnd(i) - .5), y: 562 + Math.floor(i / 16) * 31 + 24 * (CU.rnd(i + 5) - .5), s: .36, rot: 360 * CU.rnd(i + 9), sd: i, dry: 1, n: .4 }) + "\n"; return s.split("\n"); })();
var POW = Z.powder({ x: -86, y: 86, s: .4 }), RICE = Z.riceClose({ x: -190, y: -110, s: .8 }), RICE0 = Z.riceClose({ x: -190, y: -110, s: .8, stone: false }), PREG = null;
function eat(t) { var o = Object.assign({ x: 320, y: 690, s: 2.75, lw: .66, breath: .5 + .5 * Math.sin(t * 1.5), outfit: W1, legs: "stand" }, MOCAP.pose("eatSofa", .6 + t, ["fist", "relaxed"]), { face: { eyes: 1, mouth: "neutral", look: [0, .4] } }), P = PERSON.front(o), w = P.joints.wr[0], h = P.joints.head, d = Math.hypot(w[0] - h[0], w[1] - h[1]), k = CU.ease((250 - d) / 90), r = o.arms[0].rot * Math.PI / 180;
  if (k > 0) { var to = [h[0] + 8 - Math.cos(r) * 82, h[1] + 20 - Math.sin(r) * 82]; o.arms[0] = Object.assign({}, o.arms[0], { rel: null, front: true, to: [w[0] + (to[0] - w[0]) * k, w[1] + (to[1] - w[1]) * k] }); if (k > .55) o.face.mouth = "open"; P = PERSON.front(o); w = P.joints.wr[0]; }
  return P.svg + (t > 1.15 ? "" : g(w[0] + Math.cos(r) * 76, w[1] + Math.sin(r) * 76, .36, Z.berry({ rot: r * 57.3 - 90 }))); }
function preg(t, k) { var s = "", P = [[70, 300], [74, 210], [110, 130], [180, 92], [262, 104], [300, 180], [316, 260]], i; for (i = 0; i < 26 * k; i++) { var u = (i / 26 + t * .05) % 1, q = CU.at(P, u); s += Z.lead(q[0] + 10 * (CU.rnd(i) - .5), q[1] + 10 * (CU.rnd(i + 3) - .5), 5); } return g(-6, 70, .84, BR.pregCut({})) + flat(s); }

// 4 · «طب الروج الأحمر معمول من إيه أصلاً؟»
function stickPic() { return Z.stick({ x: 350, y: 90, s: 1.3, rot: 10 }) + Z.cap({ x: 60, y: 660, s: 1.1, rot: -14 }); }
shot(4, fly(W, [330, 300, 1.2], 2.2), function (u, d, t) { return pp() + flat(stickPic()) + qm(170, 330, at(u, .3, .4), 190); }, { tr: "in" });
// 5 · wax, oil and colour… the colour often comes from an insect, the cochineal
function inPic(t) { return Z.inside({ x: 300, y: 60, s: 1.6, t: t }); }
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(inPic(t)) + lab(250, 300, 100, 190, "شمع", GOLD, at(u, .05, .5)) + lab(398, 302, 556, 230, "زيت", "#a86a10", at(u, .45, .5)) + lab(300, 560, 96, 560, "لون", RED, at(u, .9, .5)); }, { tr: "fade" });
shot([5, 1], fly(W, [290, 560, 1.9], 1.6), function (u, d, t) { return pp() + flat(inPic(t)) + lab(300, 560, 160, 500, "لون", RED, 1); });
shot([5, 2], fly([320, 393, .92], [320, 400, 1.08], 1.8), function (u, d, t) { return pp() + flat(Z.bug({ x: 320, y: 370, s: 4.4, sd: 4, bare: .06, n: 4, legs: 1 })) + lab(430, 260, 500, 110, "حشرة حقيقية", LEADC, at(u, .4, .5)); }, { tr: "fade" });
shot([5, 3], still(320, 400, 1.08), function (u, d, t) { return pp() + flat(Z.bug({ x: 320, y: 370, s: 4.4, sd: 4, bare: .06, n: 4, legs: 1 })) + lab(430, 260, 500, 110, "حشرة حقيقية", LEADC, 1) + chip("الدودة القرمزية", 320, 680, RED, at(u, .05, .35), 34); });
// 6 · on the prickly pear, white outside; crushed, it bleeds deep red
shot(6, holdFly(W, [320, 420, 1.22], .8, 1.4), function (u, d, t) { return pp() + flat(Z.cactus({ x: 320, y: 716, s: .84, t: t, bugs: .75 })) + lab(322, 222, 480, 170, "تين شوكي", OLIVE, at(u, .1, .5)); }, { tr: "fade" });
shot([6, 1], fly([320, 393, 1], [330, 400, 1.3], 2.2), function (u, d, t) { return pp() + flat(Z.pad({ x: 320, y: 1010, s: 4.1 }) + g(320, 390, 1, Z.colony({ t: t }))) + lab(262, 330, 180, 210, "شمع أبيض", LEADC, at(u, .5, .5)); }, { tr: "in" });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(crush(at(u, .55, 1))) + arr(190, 236, 274, 336, u / .4); }, { tr: "fade" });
shot([6, 3], fly(W, [330, 400, 1.55], 1.7), function (u, d, t) { return pp() + flat(crush(1)) + chip("ده لون الروج", 360, 590, RED, at(u, .5, .35), 26); });
// 7 · how does it reach your lips?
shot(7, fly([320, 330, 1.12], W, 1.5), function (u, d, t) { return pp() + flat(facePic(t, { red: 1, look: [0, .1] })) + qm(520, 700, at(u, .4, .4), 150); }, { tr: "fade" });
// 8 · dried, ground, boiled, strained; half a kilo takes about 70,000 insects
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(Z.tray({ x: 320, y: 560, s: 1.28 }) + Z.bug({ x: 190, y: 240, s: 2.3, sd: 6, bare: .1, n: 3.4 }) + grow(at(u, .1, .3), 476, 250, Z.bug({ x: 476, y: 250, s: 1.7, sd: 3, dry: 1, rot: 20 }))) + arr(310, 244, 380, 248, (u - .05) / .25); }, { tr: "fade" });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(Z.mortar({ x: 300, y: 430, s: 2.3, k: .45, t: t })); }, { tr: "fade" });
shot([8, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(Z.pot({ x: 320, y: 340, s: 1.02, t: t })); }, { tr: "fade" });
shot([8, 3], fly([320, 420, 1.6], [320, 393, 1], 1.8), function (u, d, t) { return pp() + flat(POW) + chip("بودرة الكارمين", 320, 640, RED, at(u, .4, .35), 28); }, { tr: "fade" });
shot([8, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(POW + SEVENTY.slice(0, Math.floor(112 * at(u, .1, 1.3))).join("")) + chip("نص كيلو", 320, 130, GOLD, at(u, .1, .35), 34); });
shot([8, 5], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(POW + SEVENTY.join("")) + big(320, 130, 110, count(70000, at(u, 0, .9)), null, 1); });
// 9 · it is called carmine: that is the name on the box, with no word about an insect
var CARDS = [["كارمين", 110], ["CI 75470", 320], ["E120", 530]];
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(Z.bug({ x: 320, y: 190, s: 2.5, sd: 9, bare: .1, n: 4 }) + CARDS.map(function (q, i) { var k = at(u, .3 + i * .3, .4); return arr(320 + (q[1] - 320) * .45, 330, q[1], 430, k) + grow(k, q[1], 490, '<rect x="' + (q[1] - 95) + '" y="446" width="190" height="92" rx="8" fill="#fbf6ea" stroke="#2a2016" stroke-width="2.6"/>' + Z.txt(q[0], q[1], 504, 34, "#8b0a20", 0, "Noto Sans Arabic", 800)); }).join("") + Z.smear({ x: 110, y: 655, s: 1.28 })); }, { tr: "fade" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(boxPic(at(u, -.1, .35))); }, { tr: "fade" });
shot([9, 2], fly(W, [330, 545, 1.55], 1.5), function (u, d, t) { return pp() + flat(boxPic(1)); });
shot([9, 3], fly([330, 545, 1.55], W, 1.7), function (u, d, t) { return pp() + flat(boxPic(1)) + grow(at(u, 1, .5), 556, 660, flat(Z.bug({ x: 556, y: 650, s: 1.3, sd: 2, n: 2 }))) + qm(550, 180, at(u, 1.2, .4), 130); });
// 10 · is it dangerous?
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(facePic(t, { red: 1, brows: "worried", browK: at(u, .1, .5), wide: .4 * at(u, .1, .5), smile: 1 - 1.4 * at(u, .1, .5) })) + qm(530, 700, at(u, .2, .4), 170); }, { tr: "fade" });
// 11 · not for most people; a few are allergic, sometimes badly
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(facePic(t, { red: 1, smile: 1.7 * at(u, 0, .6) })) + badge(530, 680, 66, 1, at(u, .5, .4)); });
function sw(k, face) { return Z.swollen({ k: k, face: face }); }
shot([11, 1], fly([320, 330, .96], [320, 330, 1.1], 1.8), function (u, d, t) { return pp() + flat(g(320, 330, .9, sw(at(u, .2, 1.8)))); }, { tr: "in" });
shot([11, 2], still(320, 330, 1.1), function (u, d, t) { return pp() + flat(g(320, 330, .9, sw(1) + G("", CU.dabsRash(), at(u, .05, .7)))) + lab(230, 318, 110, 150, "ورم", RED, at(u, .3, .5)) + lab(560, 330, 520, 180, "طفح", RED, at(u, .6, .5)); });
shot([11, 3], fly([322, 486, 2.1], W, 1.9), function (u, d, t) { return pp() + flat(g(322, 486, .43, sw(1, { hair: "brown", eyes: true, brows: "worried", wide: .8, t: t }) + CU.dabsRash())); }, { tr: "fade" });
// 12 · when is it really poisonous? when it is fake
shot(12, fly(W, [310, 290, 1.2], 1.8), function (u, d, t) { return pp() + flat(stickPic()) + qm(170, 330, at(u, .2, .4), 170); }, { tr: "fade" });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(Z.stall({ x: 320, y: 640, s: 1 })) + badge(540, 160, 62, 0, at(u, .4, .4)); }, { tr: "fade" });
// 13 · a British lab: lead at 370 times the limit
function tubeP(t) { return Z.tube({ x: 90, y: 130, s: 1.5, t: t, lev: 100 }); }
function leadLens(t) { var s = '<rect x="200" y="290" width="420" height="420" fill="#c8405a"/>', i; for (i = 0; i < 34; i++) s += Z.lead(250 + 320 * CU.rnd(i * 3) + 5 * Math.sin(t * 1.1 + i), 340 + 320 * CU.rnd(i * 5 + 1) + 5 * Math.cos(t * .9 + i * 2), 9 + 9 * CU.rnd(i + 8)); return Z.lens(410, 500, 172, s + Z.lead(446, 478, 24), { handle: false }); }
function tubes(t) { return Z.tube({ x: 120, y: 240, s: 1.7, t: t, lev: 100 }) + Z.tube({ x: 320, y: 240, s: 1.7, t: t + 2, lev: 130 }) + Z.tube({ x: 520, y: 240, s: 1.7, t: t + 4, lev: 80 }); }
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(tubes(t)) + chip("معمل في بريطانيا", 320, 140, OLIVE, at(u, .2, .4), 28); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(tubeP(t) + G('translate(' + f(60 * (1 - at(u, 0, .6))) + ' 0)', Z.stick({ x: 420, y: 250, s: .82, rot: 14 }), at(u, 0, .4))) + chip("معمل في بريطانيا", 400, 170, OLIVE, 1, 28) + chip("مقلّد", 540, 640, RED, at(u, .5, .35), 30); });
shot([13, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(tubeP(t) + Z.lead(262, 210, 9 * at(u, .1, .4)) + G("", Z.txt("المسموح", 262, 262, 24, OLIVE, 0, "Noto Sans Arabic", 800), at(u, .3, .4)) + grow(at(u, .1, .5), 410, 500, leadLens(t))) + lab(446, 478, 500, 280, "رصاص", LEADC, at(u, .5, .5)); }, { tr: "fade" });
shot([13, 3], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.round(370 * at(u, .05, 1.5)); return pp() + flat(tubeP(t) + Z.lead(262, 210, 9) + Z.txt("المسموح", 262, 262, 24, OLIVE, 0, "Noto Sans Arabic", 800) + (n ? Z.leads({ x: 170, y: 330, n: n, cols: 23, r: 9 }) : "") + G("", Z.txt("اللي لقوه في المقلّد", 380, 706, 28, "#8b0a20", 0, "Noto Sans Arabic", 800), at(u, .9, .4))) + big(450, 240, 96, "×" + Math.max(1, n), null, 1); });
// 14 · lead hides in mineral colours, like small stones in rice; a decent factory cleans it out, nobody tests a fake
function minP(t) { return Z.lens(320, 390, 260, Z.mineral({ x: 320, y: 390, s: 1.62, lead: .1 }), { handle: false }); }
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(minP(t)) + lab(362, 200, 520, 90, "رصاص", LEADC, at(u, .5, .5)); }, { tr: "fade" });
shot([14, 1], fly(W, [350, 330, 1.5], 1.7), function (u, d, t) { return pp() + flat(minP(t)) + lab(362, 200, 440, 150, "رصاص", LEADC, 1) + chip("لون من معدن", 330, 480, RED, at(u, .4, .35), 24); });
shot([14, 2], fly([320, 393, 1], [330, 350, 1.35], 2), function (u, d, t) { return pp() + flat(RICE) + lab(270, 350, 150, 230, "زلطة", "#3b3438", at(u, .5, .5)); }, { tr: "fade" });
shot([14, 3], still(330, 350, 1.35), function (u, d, t) { var k = at(u, .2, 1.3); return pp() + flat(RICE0 + '<g transform="translate(' + f(-190 + 330 * k) + " " + f(-110 - 480 * k) + ") scale(.8) rotate(" + f(-14 * k) + ' 610 600)">' + Z.pebble() + "</g>") + badge(200, 540, 52, 1, at(u, 1.1, .4)); });
shot([14, 4], fly([330, 350, 1.35], W, 1.7), function (u, d, t) { return pp() + flat(RICE) + qm(500, 640, at(u, .5, .4), 170) + chip("مقلّد", 130, 690, RED, at(u, .9, .35), 30); }, { tr: "fade" });
// 15 · swallowed with every bite, stored in the bones for years, then it harms the kidneys and the brain
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eat(Math.min(2.2, u * .95)); }, { tr: "fade" });
function boneP(k) { return Z.bone({ x: 320, y: 400, s: 1.95, pb: k }); }
shot([15, 1], holdFly(W, [360, 470, 1.5], .9, 1.7), function (u, d, t) { return pp() + flat(boneP(at(u, .2, 1.8))) + lab(376, 520, 500, 600, "رصاص", LEADC, at(u, .5, .5)); }, { tr: "fade" });
function organs(k) { return Z.kidney({ x: 300, y: 215, s: 1.12, pb: .7 * k }) + Z.brain({ x: 320, y: 580, s: .72, pb: .6 * k }); }
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(organs(at(u, .1, .9))); }, { tr: "fade" });
shot([15, 3], fly(W, [320, 393, 1.12], 1.6), function (u, d, t) { return pp() + flat(organs(1)) + lab(480, 120, 540, 60, "الكلى", RED, at(u, .05, .4)) + lab(236, 520, 100, 460, "المخ", "#a9625c", at(u, .5, .4)); });
// 16 · in pregnancy it can leave the bone for the blood and reach the baby
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + preg(t, 0) + lab(500, 250, 560, 120, "العضم", GOLD, at(u, .4, .5)); }, { tr: "fade" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + preg(t, at(u, 0, 1.4)) + lab(500, 250, 560, 120, "العضم", GOLD, 1) + lab(180, 92, 130, 34, "الدم", RED, at(u, .7, .5)); });
shot([16, 2], fly(W, [210, 330, 1.6], 1.7), function (u, d, t) { return pp() + preg(t, 1); });
// 17 · the gold-ring myth
function ringP(t, k) { return Z.ringRub({ x: 10, y: 172, s: 1.56, t: t }); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(ringP(t)); }, { tr: "fade" });
shot([17, 1], camPath(W, [[.7, 1.6, [370, 400, 1.6]]]), function (u, d, t) { return pp() + flat(ringP(t)) + lab(398, 354, 450, 240, "دبلة دهب", GOLD, at(u, .2, .5)) + lab(330, 384, 230, 270, "اسودّ", "#3b3438", at(u, 1.5, .5)); });
shot([17, 2], still(370, 400, 1.6), function (u, d, t) { return pp() + flat(ringP(t)) + lab(330, 384, 230, 270, "اسودّ", "#3b3438", 1) + chip("رصاص؟", 440, 250, LEADC, at(u, .1, .35), 24); });
shot([17, 3], still(370, 400, 1.6), function (u, d, t) { return pp() + flat(ringP(t)) + badge(245, 232, 56, 0, at(u, 0, .3)) + chip("إشاعة", 440, 232, RED, at(u, .15, .3), 34); });
shot([17, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(tubes(t)) + badge(180, 130, 66, 1, at(u, .3, .4)) + chip("المعمل بس", 400, 135, OLIVE, at(u, .5, .35), 38); }, { tr: "fade" });
// 18 · the link in the bio (after second 60: the test on three episodes)
function ringScene() { return flat(ringP(0)); }
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(ringScene(), u, { phase: "in" }); });
// 19 · back: do we throw ours away? no: 400 lipsticks tested in the US, none over the limit
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(ringScene(), u, { phase: "out" }); });
shot([19, 1], fly(W, [350, 300, 1.3], 1.6), function (u, d, t) { return pp() + flat(stickPic()) + qm(170, 330, at(u, .2, .4), 170); }, { tr: "fade" });
function rackP(n) { return Z.rack({ x: 320, y: 610, s: 1.32, n: 8, rows: n || 6 }); }
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(rackP()) + chip("معمل في أمريكا", 320, 150, OLIVE, at(u, .5, .35), 30); }, { tr: "fade" });
shot([19, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(rackP()) + chip("معمل في أمريكا", 320, 150, OLIVE, 1, 30) + big(320, 720, 76, count(400, at(u, 0, 1)) + " / 400", OLIVE, 1); });
shot([19, 4], fly([320, 393, 1], [320, 420, 1.1], 1.7), function (u, d, t) { return pp() + flat(rackP()) + badge(320, 165, 76, 1, at(u, .2, .4)) + big(320, 720, 76, "400 / 400", OLIVE, 1); });
// 20 · in short
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(facePic(t, { red: 1, smile: 1.4 })); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(rackP()) + badge(150, 150, 62, 1, at(u, .5, .4)) + chip("مكان مضمون", 390, 150, OLIVE, at(u, .2, .35), 36); }, { tr: "fade" });
shot([20, 2], fly([320, 393, 1.18], W, 1.6), function (u, d, t) { return pp() + flat(Z.tissue({ x: 320, y: 410, s: 2, kiss: at(u, .2, .8) })) + chip("قبل الأكل", 320, 700, LEADC, at(u, .5, .35), 34); }, { tr: "fade" });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(g(320, 330, .9, sw(.55) + CU.dabsRash())); }, { tr: "fade" });
shot([20, 4], holdFly(W, [330, 545, 1.5], .7, 1.6), function (u, d, t) { return pp() + flat(boxPic(at(u, .1, .5))); }, { tr: "fade" });
// 21 · the odd fact: the same insect is eaten, in strawberry yogurt and red sweets
shot(21, fly([320, 393, .94], [320, 393, 1.1], 1.8), function (u, d, t) { return pp() + flat(Z.bug({ x: 320, y: 390, s: 4.6, sd: 2, n: 4, legs: 1 })); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eat(Math.min(1.25, .5 + u * .7)); }, { tr: "fade" });
function yog(k) { return Z.yogurt({ x: 260, y: 560, s: 1.55 }) + grow(k, 520, 560, Z.lens(520, 560, 96, Z.bug({ x: 520, y: 560, s: 1.4, sd: 2 }), { handle: false })); }
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(yog(at(u, .1, .35))) + arr(430, 500, 350, 450, (u - .4) / .3); }, { tr: "fade" });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + flat(G('rotate(' + f(3 * Math.sin(t * 1.6)) + ' 240 640)', Z.lolly({ x: 240, y: 300, s: 1.7 })) + Z.jelly({ x: 420, y: 520, s: 2.1, rot: -14 }) + Z.jelly({ x: 520, y: 660, s: 1.8, rot: 24 })) + chip("E120", 460, 200, RED, at(u, .3, .35), 44); }, { tr: "fade" });

// short first words: these pictures come in a quarter of a second early, inside the pause before the line
[8, 13].forEach(function (i) { SH.forEach(function (q) { if (q.a === LN[i].start) q.a -= .25; }); });

// ── the hook card: 608 × 660, a new picture every second or two ──
SCENE.intro = function (svg, t, li) {
  window.__t = t; var a = LN[li].start, u = t - a, d = (li < 2 ? LN[li + 1].start : LN[3].start) - a, s = ZDEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)"><rect width="608" height="660" fill="#eee5d0"/><g data-flat="1">';
  if (li === 0) s += g(304, 420, .44, Z.whook({ sec: 1.2 + t, from: 1.2, t: t + .6, look: [0, .15] }));
  else if (li === 1) { var c1 = d * .3, c2 = d * .7;                          // the lips → the colony in the lens → the crushed insect
    if (u < c1) s += g(304, 300, lerp(.8, .98, ease(u / c1)), Z.whook({ sec: 1.2 + t, from: 1.2, t: t, hair: false, eyes: false }));
    else if (u < c2) { var k = u - c1; s += g(-12, -74, 1, g(320, 236, .74, Z.woman({ red: 1, hair: false, eyes: false })) + lensColony(t, at(k, .05, .4)) + arr(330, 352, 330, 306, (k - .5) / .4)); }
    else { var k2 = u - c2; s += g(-12, -70, 1, crush(at(k2, .1, .8))); } }
  else s += g(-20 - 40 * at(u, .8, 1.6), -70 - 160 * at(u, .8, 1.6), lerp(1, 1.3, at(u, .8, 1.6)), boxPic(at(u, .15, .4)));
  return s + "</g></g>";
};
SCENE.bumper = function (u, t) { window.__t = t; return ZDEFS + flat(Z.stick({ x: 92, y: 18, s: .3, rot: 12 })); };
SCENE.outro = function (svg, u, t) { window.__t = t; return ZDEFS + flat(Z.bug({ x: 110, y: 140, s: 1.75, sd: 4, bare: .06, n: 2.4 }) + g(200, 72, .128, Z.powder({ x: 0, y: 0, s: 1 })) + Z.stick({ x: 540, y: 24, s: .48, rot: 12 })) + arr(186, 150, 226, 150, u / .4 - .4) + arr(430, 150, 474, 150, u / .4 - 1) +
    callout("1", 40, 60, ease(u / .3)) + callout("2", 310, 50, ease(u / .3 - .8)) + callout("3", 478, 50, ease(u / .3 - 1.6)); };
