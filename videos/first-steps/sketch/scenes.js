window.CHUNKS = [[0.0, 0.3269, 0.7885], [0.0], [0.0, 0.7056], [0.0, 0.4423], [0.0, 0.4055, 0.5918], [0.0, 0.7087], [0.0, 0.6287], [0.0, 0.2127, 0.4751, 0.7431], [0.0, 0.3011, 0.6657], [0.0, 0.3788, 0.6758], [0.0, 0.1876, 0.6849], [0.0], [0.0, 0.3761, 0.6125], [0.0, 0.625], [0.0, 0.261, 0.739], [0.0, 0.6552], [0.0, 0.2933, 0.6311, 0.8156], [0.0, 0.6923], [0.0, 0.2718, 0.5356, 0.7578], [0.0, 0.4609, 0.8296], [0.0, 0.1337, 0.4531, 0.5295, 0.7101], [0.0, 0.6026], [0.0, 0.5867], [0.0, 0.1423, 0.3076, 0.6, 0.837], [0.0, 0.2056, 0.4813, 0.7196], [0.0, 0.2991, 0.5912, 0.7381], [0.0], [0.0, 0.6304]];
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

// ── «أول خطوة» — shots. The drawings are the approved panels (art.js, built from panels.js and inside-panels.js; sources in
// ../refs/SOURCES.md). Camera: dead still, then an eased fly onto the part being talked about. When a body moves, the camera goes
// inside it (lines 7–9, 11, 14, 19, 20). People: the shared person kit + toddler.js + grownup.js, moved by measured clips.
var A = ART, AK = A.K, W = [320, 393, 1];
(function () {   // gradients once, first in the page (a url(#id) takes the first element with that id)
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = KH.DEFS + TODDLER.DEFS + FS.DEFS; document.body.insertBefore(s, document.body.firstChild);
  window.addEventListener("load", function () { var r = window.renderAt, P0 = window.DATA.promise; window.renderAt = function (t) { r(t);
    if (t > LN[P0].start + .5) document.getElementById("introArt").innerHTML = "";              // ids of a hidden card would win over the panel's
    if (t > LN[P0 + 1].start + .5) document.getElementById("bumperArt").innerHTML = "";
    var im = document.querySelectorAll("image"); if (!im.length) return;
    return Promise.all([].map.call(im, function (e) { return e.decode ? e.decode().catch(function () { }) : 0; })); }; });
})();
autoShade = function () { };   // the drawings carry their own shading, approved on the review sheets
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function PP(l, c, dl, len) { return pop((window.__t - CS(l, c) - (dl || 0)) / (len || .55)); }          // the same with a small bounce
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function bump(x, y, k, s) { return k <= 0 ? "" : '<g transform="translate(' + f(x) + " " + f(y) + ") scale(" + Math.max(.01, k).toFixed(3) + ") translate(" + f(-x) + " " + f(-y) + ')">' + s + "</g>"; }

// 5 · the rule: he walks in, stops with everything on one leg
sc(4, flies(W, [[4, 2, .35, 1.3, [350, 452, 1.2]]]), function (u) { var m = CS(4, 2) - CS(4), k = Math.min(1, u / (m - .05)), v = 2 * k - k * k, ph = .24 - 1.15 * (1 - v), q = MOCAP.travel("walk", .24, { amp: .95 }) - MOCAP.travel("walk", ph, { amp: .95 });
  return A.p(4, u, { ph: ph + (k >= 1 ? .006 * Math.sin((u - m) * 3) : 0), dx: -q * 1.74, mk: KK(4, 2, -.05, .3), l1: KK(4, 2, .15, .3), l2: KK(4, 2, .75, .3) }); });
// 6 · and your child wobbles
sc(5, flies(W, [[5, 1, -.35, 1.2, [320, 330, 1.35]]]), function (u) { return A.p(5, u + .4); });

// 7–8 · the hands go up, the camera goes in after them: the blade turns, the ribs lift, the muscles are pulled
sc(6, still(320, 393, 1), function (u, t) { var c0 = CS(6), tau = u < .15 ? 0 : u < .7 ? (u - .15) / .55 * .42 : u < 2.1 ? .42 + (u - .7) / 1.4 * .1 : .52 + Math.min(1, (u - 2.1) / 2.1) * .98, up = A.raised(tau), k = KK(6, 1, .1, .85),
    C = [[1, 320, 393], [2.6, 322, 446], [2.75, 322, 420]], a = KK(6, 1, -.1, 1.35), b = KK(7, 1, .1, 1.8), m = function (p, q, x) { return [p[0] * Math.pow(q[0] / p[0], x), lerp(p[1], q[1], x), lerp(p[2], q[2], x)]; }, c = m(m(C[0], C[1], a), C[2], b);
  A.at(t); var L = A.lift(up, k, c, { muscles: KK(7, 2, -.15, .4), hi: { scap: .95 * KK(7, 1, .05, .35), clav: .8 * KK(7, 1, .3, .35) } }), J = L.J, y = L.at(J.T(0, -34))[1], rb = KK(7, 2, .05, .3), dy = 6 * Math.sin(t * 5);
  return L.svg + FS.vignette(1 - k * .7) + A.pin(L, J.tip[1], 536, 610, "لوح الكتف بيلف", A.GOLD2, KK(7, 1, .12, .3)) + A.pin(L, J.T(-12, -74), 112, 610, "العضلات اتشدت", AK.RED, KK(7, 2, .3, .3)) +
    op(rb, A.arrow(236, y + 84 - dy, 236, y + 14 - dy, 18, AK.TEAL) + A.arrow(404, y + 84 - dy, 404, y + 14 - dy, 18, AK.TEAL) + A.chip(320, Math.min(742, y + 122), "الضلوع اترفعت", AK.TEAL)); });
hud([6, 1], 7, function (u) { return '<g data-flat="1">' + bump(548, 640, pop(u / .5), A.big(548, 700, "؟", 250, AK.RED, 10)) + "</g>"; });
// 8 end · from the side: the back arches
sc([7, 3], still(320, 393, 1), function (u, t) { return A.p(35, t, { ball: 250, lean: .12, arch: ease((u - .15) / .75), hi: 1, wl: 0, l1: at(u, .35, .3), l2: 0 }); });
// 9 · the weight goes up into your hands
sc([8, 0], still(320, 393, 1), function (u, t) { A.at(t); var L = A.lift(1, 1, [1.56, 322, 512], { legs: .4, flow: function (J, s) { return A.pullUp(J, s, at(u, .05, .3), 2.7); } }), J = L.J; return L.svg + A.pin(L, J.sh[1], 540, 470, "الشد هنا", A.PUL, at(u, .15, .3)) + A.pin(L, J.knee[0], 112, 720, "رجليه شايلة أقل", AK.INK, at(u, .45, .3)); });
//     the body leans forward, then the camera goes down to the foot
sc([8, 1], flies(W, [[8, 2, -.42, .7, [268, 612, 2.3]]]), function (u, t) { return A.p(35, t, { ball: 250, lean: lerp(.12, 1, ease((u - .1) / .6)), arch: 1, hi: .3, wl: at(u, .1, .3), l1: 0, l2: at(u, .4, .3) * (1 - KK(8, 2, -.42, .25)) }); });
//     and he goes up on his toes: the calf pulls the heel
sc([8, 2], still(320, 393, 1), function (u, t) { return A.p(36, .35 + u * 1.15); });

// 10 · the marionette: it walks, then you drop the strings
sc(9, flies(W, [[9, 1, -.1, 1.0, [326, 510, 1.42]], [9, 2, -.25, .6, W]]), function (u, t) { var dr = clamp((t - CS(9, 2) - .42) / .34); return FS.puppetScene(t, dr); });

// 11 · he slips, you jerk, and the elbow from inside
sc(10, flies(W, [[10, 1, .15, 1.0, [330, 400, 1.3]]]), function (u, t) { return A.p(11, t, { slip: KK(10, 0, .12, .42), jerk: KK(10, 1, .12, .2), lift: 1 }); });
sc([10, 1], still(320, 393, 1), function (u, t) { return ""; });
SH[SH.length - 1].a = CS(10, 1) + .72; SH[SH.length - 1].cam = flies(W, [[10, 2, .05, 1.2, [446, 584, 1.42]]]); SH[SH.length - 1].draw = function (u, d, t) { return '<g data-flat="1">' + paper() + A.p(37, u + .42) + "</g>"; };

// 12 · so where do I hold?
sc(11, still(320, 393, 1), function (u, t) { return A.p(14, u + .3, { q1: at(u, .05, .3), q2: at(u, .3, .3) }); });
// 13 · round the ribs, his weight on his own feet
sc(12, flies(W, [[12, 1, -.25, 1.0, [300, 392, 1.62]], [12, 2, -.05, 1.1, [300, 470, 1.22]]]), function (u, t) { return A.p(15, u, { dn: KK(12, 2, .25, .4) * (.92 + .08 * Math.sin(t * 6)), ok: 0 }); });
hud([12, 1], 13, function (u) { return '<g data-flat="1">' + bump(588, 62, pop((u - .2) / .5), A.mark(588, 62, 1, 1)) + "</g>"; });
// 14 · then the hands come down, never above the shoulder: now the weight runs down his own bones
sc(13, still(320, 393, 1), function (u, t) { A.at(t); var up = lerp(1, .3, KK(13, 0, .25, 1.0)), k = KK(13, 1, .42, .5), z = KK(13, 0, .1, 1.3), n = KK(13, 1, .7, .35), L = A.lift(up, k, [lerp(1, 1.5, z), 322, lerp(393, 526, z)], { flow: function (J, s) { return A.goDown(J, n, 3); } }), J = L.J, y = L.at(J.sh[1])[1] - 8, ln = KK(13, 1, 0, .3);
  return L.svg + FS.vignette(1 - k * .8) + op(ln, A.dash([[320 - 300 * ln, y], [320 + 300 * ln, y]], AK.TEAL, 5) + A.chip(560, y - 34, "كتفه", AK.TEAL)) + op(n, A.lab(L.at(J.knee[0])[0], L.at(J.knee[0])[1], 104, 690, "ورجليه شايلة", AK.TEAL)); });
hud([13, 1], 14, function (u) { return '<g data-flat="1">' + bump(588, 62, pop((u - .45) / .5), A.mark(588, 62, 1, 1)) + "</g>"; });
// 15 · in front of him, a lighter and lighter grip, down to one hand
sc(14, flies(W, [[14, 1, -.05, 1.2, [300, 440, 1.6]]]), function (u, t) { A.at(t); return A.dadFront(0); });
sc([14, 2], flies([300, 440, 1.6], [[14, 2, .1, 1.1, W]]), function (u, t) { A.at(t); return A.dadFront(1); });

// 16 · but he lifts them when he walks alone?
sc(15, flies(W, [[15, 1, -.1, 1.0, [324, 340, 1.22]]]), function (u, t) { return A.p(19, u + .2, { hands: lerp(.25, 1, KK(15, 1, -.1, .5)), q: KK(15, 1, .15, .3) }); });
// 17 · like a tightrope walker
sc(16, flies(W, [[16, 1, .55, 1.2, [350, 512, 1.45]]]), function (u, t) { return A.p(20, t, { ct: Math.min(2.2, u * .76) }); });
//      a few weeks later the hands come down by themselves
sc([16, 2], still(320, 393, 1), function (u, t) { var k = KK(16, 3, -.1, .8), n = KK(16, 3, .05, .3) * (1 - KK(17, 0, -.25, .25)); return A.p(19, u + .2, { hands: 1 - .9 * k, q: 0, top: op(n, A.arrow(92, 330, 92, 330 + 110 * n, 24, AK.TEAL) + A.arrow(548, 330, 548, 330 + 110 * n, 24, AK.TEAL)) }); });

// 18–19 · without you: along the sofa, the weight going from leg to leg (seen from inside, from behind)
sc(17, flies(W, [[18, 1, .3, 1.3, [322, 486, 1.32]]]), function (u, t) { return A.p(21, u, { lr: KK(18, 1, -.05, .3) * (1 - KK(18, 2, -.1, .3)), "in": KK(18, 2, -.1, .5) }); });
hud([17, 1], 18, function (u) { return '<g data-flat="1">' + bump(320, 160, pop(u / .5), A.big(320, 200, "؟", 190, AK.OR, 8)) + "</g>"; });
// 20 · crawling builds the shoulders and the tummy…
sc(19, flies(W, [[19, 0, .15, 1.2, [330, 430, 1.22]]]), function (u, t) { return A.p(22, u + 1.6, { dx: -40 + 34 * u, m: at(u, .35, .4), l1: at(u, .75, .3), l2: at(u, 1.05, .3) }); });
//      …and walking without ever crawling is usually fine
function noCrawl(u, t) { return KH.G("translate(24 20)", '<g data-flat="1"><rect width="206" height="150" rx="6" fill="#f6efe0" stroke="#2a2016" stroke-width="3"/>' + (A.at(t), A.kid("side", "babyCrawl", 2.4 + (u % 2), 66, 126, .92, { bare: 1, head: { tilt: -46 }, face: { mouth: "smile" } }, ["flat", "flat"]).svg) + "</g>"); }
sc([19, 1], still(320, 393, 1), function (u, t) { return A.p(19, u + .4, { hands: .25, q: 0 }); });
hud([19, 1], 20, function (u, t) { return '<g data-flat="1">' + bump(127, 95, pop((u - .1) / .5), noCrawl(u, t)) + cross(127, 95, 1.7, (u - .55) / .4) + bump(560, 90, pop((t - CS(19, 2)) / .5), A.mark(560, 90, 1.4, 1)) + "</g>"; });

// 21 · the baby walker: no
sc(20, flies(W, [[20, 1, .5, 1.3, [320, 420, 1.12]], [20, 3, -.1, 1.0, [320, 552, 1.7]]]), function (u, t) { return A.p(23, t, { no: 0 }); });
hud([20, 2], [20, 3], function (u) { return '<g data-flat="1">' + bump(320, 330, pop((u - .02) / .4), A.mark(320, 330, 3.4, 0)) + "</g>"; });
sc([20, 4], still(320, 393, 1), function (u, t) { return A.p(24, t, { ban: at(u, .3, .3), yr: at(u, .95, .3) }); });

// 22–23 · the link in the bio (after second 60 in this episode), and back to the child
function askKid(t, k) { return A.p(14, t, { q1: 0, q2: 0 }) + bump(540, 200, k, A.big(540, 250, "؟", 200, AK.RED, 10)); }
sc(21, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(askKid(t, 0), u * 1.2, { phase: "in" }); });
sc(22, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(askKid(t, PP(22, 1, 0, .5)), u, { phase: "out" }); });
SH[SH.length - 1].seam = true;

// 24 · when to worry
sc(23, flies([420, 300, 1.35], [[23, 1, -.2, 1.0, W]]), function (u, t) { var k = pop(u / .5); return A.p(25, t, { cal: clamp(u / .15), calS: k }); });
sc([23, 2], holdFly([336, 440, 1.1], [336, 474, 1.3], .15, 1.2), function (u, t) { A.at(t); return A.hookFeet(t, 1) + op(at(u, .3, .3), A.lab(266, 584, 206, 700, "الكعب في الهوا", AK.INK)) + op(at(u, .65, .3), '<ellipse cx="372" cy="672" rx="86" ry="14" fill="none" stroke="#c3203a" stroke-width="6"/>'); });
sc([23, 3], flies(W, [[23, 3, .3, 1.1, [350, 502, 1.4]]]), function (u, t) { return A.p(28, t, { fall: 1, hit: 0, face: "neutral", n1: 0, n2: 0 }); });
sc([23, 4], flies([320, 330, 1.3], [[23, 4, .1, 1.0, W]]), function (u, t) { return FS.clinic(t); });

// 25 · the summary board
sc(24, still(320, 393, 1), function (u, t) { return A.p(27, t, { r1: KK(24, 1, -.1, .3), r2: KK(24, 2, -.1, .3), r3: KK(24, 3, -.1, .3), ndl: lerp(.1, .8, KK(24, 2, .2, .7)) }); });
// 26 · the steps and the falls of one hour
sc(25, flies([370, 482, 1.3], [[25, 1, -.25, 1.2, W]]), function (u, t) { var k = clamp((t - CS(25, 1)) / 1.5), fl = clamp((t - CS(25, 3) - .02) / .3); fl = fl * fl; return A.p(28, u, { walk: 1, fall: fl, hit: KK(25, 3, .3, .15), n: 2 + Math.floor(8 * clamp((u - .2) / 3)), n1: KK(25, 1, .05, .25), cnt: Math.round(2000 * ease(k) / 10) * 10, n2: KK(25, 3, .25, .25) }); });

// ── the hook card, the bumper, the summary picture ──
SCENE.intro = function (svg, t, li) { window.__t = t; var c1 = CS(1), c2 = CS(2), z0 = ease((t - .75) / 1.6), n = ease((t - c1 + .12) / .35), m = ease((t - c2 + .12) / .35), z2 = ease((t - c2 - .75) / 1.1), s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  function view(z, x, y, a) { return G("translate(304 330) scale(" + (.95 * z).toFixed(4) + ") translate(" + f(-x) + " " + f(-y) + ")", a); }
  if (n < 1) s += view(lerp(1, 1.5, z0), lerp(320, 312, z0), lerp(350, 268, z0), A.p(1, t + .1));
  if (n > 0 && m < 1) s += op(n, view(1.02, 326, 440, (A.at(t), A.hookFeet(t))));
  if (m > 0) s += op(m, view(lerp(1, 1.3, z2), lerp(320, 400, z2), lerp(350, 330, z2), A.p(3, t - c2 + .8, { up: ease((t - c2 - 1.3) / .3) })));
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; A.at(t); var b = A.kid("front", "babySolo", (u + .2) % 3.4, 320, 0, 2, { face: { mouth: "grin" } }, ["open", "open"]); return R(18, 40, 146, 146, "#d5c6a4", 0) + R(18, 146, 146, 40, "#b98a56", 0) + '<ellipse cx="90" cy="170" rx="60" ry="13" fill="#8fa36a" stroke="#2a2016" stroke-width=".8"/>' + G("translate(18.8 170) scale(.222)", b.svg); };
SCENE.outro = function (svg, u, t) { window.__t = t; A.at(t); CLIPN = 7000; var up = A.kid("front", null, 0, 170, 604, 1.42, { arms: [{ elRel: [-30, -44], rel: [-34, -98], hand: "none" }, { elRel: [30, -44], rel: [34, -98], hand: "none" }], legs: { k: [[-1, 98], [1, 98]], a: [[-2, 170], [2, 170]], tip: [.9, .9] } }), dn = A.kid("front", null, 0, 476, 604, 1.42, { arms: [{ elRel: [-22, 62], rel: [-28, 112 + 2 * Math.sin(t * 3)], hand: "open" }, { elRel: [22, 62], rel: [28, 112 - 2 * Math.sin(t * 3)], hand: "open" }], legs: { k: [[-6, 98], [6, 98]], a: [[-10, 170], [10, 170]] }, face: { mouth: "smile" } }), w = up.joints.wr;
  function hand(i) { var sd = i ? 1 : -1; return GROWNUP.gripFront(w[i][0], w[i][1] - 3, 1.5, sd, { rot: 58 }); }
  var r = A.sideIn(t, 1, {}), g = [0, 1].map(function (i) { return GROWNUP.gripSide(r.joints.wr[i][0], r.joints.wr[i][1], 2.34, i ? 14 : 8, {}); });
  return R(0, 0, 600, 280, "#efe4cb", 0) + R(0, 258, 600, 22, "#cbb891", 0) +
    G("translate(438 -14) scale(.41)", FS.scaleTop(170, 640, 1.12, .12) + up.svg + hand(0) + hand(1)) + G("translate(178 -14) scale(.41)", FS.scaleTop(476, 640, 1.12, .8 + .01 * Math.sin(t * 4)) + dn.svg) +
    G("translate(180 -4) scale(.36)", g[1] + A.see(r, 1) + g[0]) + G("translate(76 262) scale(.42)", FS.sofa(300, { n: 2 })) +
    callout("1", 560, 60, ease(u / .3)) + callout("2", 418, 60, ease(u / .3 - .5)) + callout("3", 206, 60, ease(u / .3 - 1)) + callout("4", 76, 128, ease(u / .3 - 1.5)); };
