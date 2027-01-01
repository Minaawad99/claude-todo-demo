window.CHUNKS = [[0.0, 0.5429], [0.0, 0.5], [0.0], [0.0, 0.4194], [0.0, 0.1609, 0.5193, 0.6888], [0.0, 0.2029, 0.4558, 0.716], [0.0], [0.0], [0.0, 0.2846, 0.6277], [0.0, 0.3473, 0.5458, 0.7939], [0.0, 0.2364, 0.5477, 0.75], [0.0, 0.6303], [0.0, 0.4607, 0.7435], [0.0, 0.2108, 0.4615, 0.6446, 0.8185], [0.0, 0.3194, 0.6432, 0.8392], [0.0], [0.0, 0.2849, 0.5983], [0.0, 0.2252, 0.5184, 0.6019, 0.8097], [0.0, 0.6292], [0.0], [0.0, 0.1458, 0.3616, 0.5997, 0.8021], [0.0, 0.2684, 0.4321, 0.6301, 0.8085], [0.0], [0.0, 0.6304]];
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

// ── «نوم الستات» — shots. Drawings: draw.js, things2.js, traced.js and parts.js (WS.*, from real photos, ../refs/SOURCES.md),
// approved on ../review-drawings.jpg. Camera: dead still, then an eased fly onto the part being talked about. People: person kit
// with measured movements (mocap clips). Life: breathing, blinking, water in the jars, paper running, only where the voice is.
var Z = KH, W = [320, 393, 1];
(function () {   // gradients once, first in the page (a url(#id) takes the first element with that id)
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS + SM.DEFS + WS.DEFS; document.body.insertBefore(s, document.body.firstChild);
})();
// the drawings carry their own shading (approved without the automatic edge filter)
autoShade = function () { };

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK(line, chunk, delay, length) = 0→1 from there
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function PK(l, c, dl, len) { return clamp((window.__t - CS(l, c) - (dl || 0)) / (len || .36)); }   // linear 0→1, for things that pop in
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
// camera: from a, then flies [line, chunk, delay, length, [x, y, zoom]]
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return inside(c); }; }
// the frame never looks past the drawing's own edge (640 × 786)
function inside(c) { var w = 320 / c[2], h = 393 / c[2]; return [w >= 320 ? 320 : Math.max(w, Math.min(640 - w, c[0])), h >= 393 ? 393 : Math.max(h, Math.min(786 - h, c[1])), c[2]]; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function popAt(x, y, k, s) { k = popk(k); return k <= 0 ? "" : k === 1 ? s : G("translate(" + f(x) + " " + f(y) + ") scale(" + k.toFixed(3) + ") translate(" + f(-x) + " " + f(-y) + ")", s); }
function chip(x, y, txt, col, k) { var w = txt.length * 14 + 30; return popAt(x, y, k, '<rect x="' + f(x - w / 2) + '" y="' + f(y - 22) + '" width="' + w + '" height="40" rx="8" fill="' + (col || "#2a2016") + '" stroke="#2a2016" stroke-width="1.2"/><text x="' + f(x) + '" y="' + f(y + 6) + '" text-anchor="middle" style="direction:rtl;font:800 22px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + "</text>"); }
function lab(px, py, lx, ly, txt, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var w = txt.length * 13 + 26, ax = lx < px ? lx + w / 2 : lx - w / 2, a = clamp(k * 1.6), d = "M" + f(px) + " " + f(py) + " L" + f(lerp(px, ax, a)) + " " + f(lerp(py, ly, a));
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.6"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="4.5" fill="#2a2016" stroke="#fff" stroke-width="1.5"/>' +
    op((k - .5) / .4, '<rect x="' + f(lx - w / 2) + '" y="' + f(ly - 19) + '" width="' + w + '" height="36" rx="7" fill="' + (col || "#2a2016") + '"/><text x="' + f(lx) + '" y="' + f(ly + 7) + '" text-anchor="middle" style="direction:rtl;font:800 20px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + "</text>"); }
function qmark(x, y, sz, col, k) { return popAt(x, y - sz * .35, k, WS.txt(x, y, "؟", sz, col, ' stroke="#fff6e0" stroke-width="10" paint-order="stroke"')); }
function rect(x, y, w, h, fill, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="' + fill + '"' + (ex || "") + "/>"; }
function blink(t, seed) { var c = (t + seed) % 3.4; return c < .16 ? 1 - Math.sin(c / .16 * Math.PI) : 1; }   // 1 open … 0 shut
function bedClose(x, y, z, o) { return Z.G("translate(320 420) scale(" + z + ") translate(" + x + " " + y + ")", WS.bedTop(o)); }

// ── 4 · the rule: seven hours, not alike ──
var DP = [.78, .66, .5, .3, .2, .1, .06];
sc(4, flies(W, [[4, 2, -.1, 1.4, [320, 450, 1.1]]]), function (u, t) { var fill = T_(4, 2), sx = ease((t - CS(4) - .1) / 2.2), a = lerp(0, 1, sx);
  var o = rect(-10, -10, 660, 810, "url(#wsDawn)") + WS.stars(0, 0, 400, 300, 60, 21) + '<path d="M50 250 Q320 20 592 250" stroke="#fff6d8" stroke-width="2.4" stroke-dasharray="3 9" fill="none" opacity=".8"/>';
  o += SM.moon(96, 190, 40) + '<circle cx="548" cy="196" r="' + f(88 + 4 * Math.sin(t * 2)) + '" fill="url(#wsSunR)" opacity="' + f(.3 + .7 * a) + '"/>' + SM.sun(548, 196, 36);
  for (var i = 0; i < 7; i++) { var k = popk(PK(4, 0, .25 + i * .2, .34)), x = 42 + i * 80, h = 330, y = 318, dh = h * DP[i] * ease((fill - .12 * i) / .8), wv = 3 * Math.sin(t * 2 + i); if (!k) continue;
    o += G("translate(" + f(x + 36) + " 648) scale(" + k.toFixed(3) + ") translate(" + f(-x - 36) + " -648)", card(x, y, 72, h, rect(x, y, 72, h, "url(#wsLite)") + (dh > 2 ? '<path d="M' + x + " " + f(y + h - dh) + " q18 " + f(-6 - wv) + " 36 0 t36 0 V" + (y + h + 2) + " H" + x + 'Z" fill="url(#wsDeep)" stroke="#15294f" stroke-width="2"/>' + [0, 1, 2, 3].map(function (q) { var yy = y + h - ((t * 14 + q * 61 + i * 29) % Math.max(12, dh)); return '<circle cx="' + (x + 14 + (q * 23 + i * 7) % 46) + '" cy="' + f(yy) + '" r="' + (2 + q % 3) + '" fill="none" stroke="#bcd8ee" stroke-width="1.4" opacity=".7"/>'; }).join("") : "") + '<rect x="' + (x + 6) + '" y="' + (y + 8) + '" width="10" height="' + (h - 16) + '" rx="5" fill="#fff" opacity=".4"/>') + WS.txt(x + 36, y + h + 36, "١٢٣٤٥٦٧"[i], 30, "#fff6d8")); }
  return o + chip(160, 738, "نوم عميق", "#15294f", PK(4, 3, .25)) + chip(478, 738, "نوم خفيف", "#4f86a8", PK(4, 3, .5)); });

// ── 5 · light and deep sleep, on paper and in the brain ──
function sheet(k, s, y, h) { return k <= 0 ? "" : k >= 1 ? s : WS.clip("M0 " + (y - 30) + " H" + f(36 + 590 * k) + " V" + (y + h + 30) + " H0Z", s); }
sc(5, flies(W, [[5, 2, .05, 1.5, [330, 200, 1.15]]]), function (u, t) { var gl = KK(5, 2, .3, 1.2), rest = KK(5, 3, 0, 1.0);
  return rect(-10, -10, 660, 1200, "url(#wsSkyN)") + WS.stars(0, 0, 640, 300, 60, 31) + '<ellipse cx="320" cy="200" rx="330" ry="220" fill="#8fc0ff" opacity="' + (.16 + .06 * Math.sin(t * 2.2) + .16 * gl).toFixed(3) + '" filter="url(#wsB9)"/>' + WS.brain(330, 204, .8) + op(rest * .9, calm(t)) +
    sheet(ease((t - CS(5)) / .8), WS.eeg(36, 412, 568, 130, "light", "#3f6ea8", { a: 1.05 }), 412, 130) + chip(520, 412, "نوم خفيف", "#4f86a8", PK(5, 0, .3)) + sheet(KK(5, 1, 0, .8), WS.eeg(36, 588, 568, 160, "deep", "#15294f", { a: 1.45, sw: 3.4 }), 588, 160) + chip(520, 588, "نوم عميق", "#15294f", PK(5, 1, .35)); });
// slow waves of calm passing over the brain while it rests
function calm(t) { return [0, 1, 2].map(function (i) { var v = (t * .42 + i / 3) % 1, o = Math.sin(v * Math.PI) * .75, r = 60 + v * 250; return '<ellipse cx="330" cy="200" rx="' + f(r) + '" ry="' + f(r * .68) + '" fill="none" stroke="#bfe0ff" stroke-width="' + f(7 - 4 * v) + '" opacity="' + o.toFixed(3) + '"/>'; }).join(""); }

// ── 6 · like a phone on its charger ──
sc(6, flies([330, 380, 1.02], [[6, 0, .3, 1.2, [236, 410, 1.42]]]), function (u, t) { return wall(1) + WS.wood(0, 640, 640, 150, "#7d5233", 5, { vert: false, gap: 4 }) + '<rect y="632" width="640" height="12" fill="#a87650" stroke="#2a2016" stroke-width="1.6"/>' + WS.socket(470, 190, .8) + WS.cable([[402, 268], [404, 340], [470, 430], [452, 560], [380, 676], [270, 718], [212, 704], [210, 680]], 9) + flow(t, [[402, 268], [404, 340], [470, 430], [452, 560], [380, 676], [270, 718], [212, 704], [210, 680]]) + '<rect x="200" y="638" width="20" height="46" rx="5" fill="#efebe1" stroke="#2a2016" stroke-width="2"/>' +
  '<g transform="translate(403 190)"><rect x="-32" y="-40" width="72" height="92" rx="17" fill="#1a130c" opacity=".4" filter="url(#wsB4)"/><rect x="-36" y="-46" width="72" height="90" rx="17" fill="#f7f4ec" stroke="#2a2016" stroke-width="2.4"/><rect x="-36" y="-46" width="72" height="90" rx="17" fill="url(#khv)"/><rect x="-29" y="-39" width="58" height="76" rx="12" fill="none" stroke="#c9c3b5" stroke-width="1.6"/><path d="M-22 -32 H8" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="-9" y="38" width="18" height="40" rx="5" fill="#efebe1" stroke="#2a2016" stroke-width="2"/></g>' +
  '<ellipse cx="218" cy="664" rx="120" ry="18" fill="#1a130c" opacity=".45" filter="url(#wsB4)"/>' + WS.phone(210, 412, 1.24, .18 + .8 * sm(.1, 1.7, u)); });
// the current running down the cable
function flow(t, p) { var q = WS.spl(p, 60), o = ""; for (var i = 0; i < 7; i++) { var v = (t * .55 + i / 7) % 1, z = q[Math.min(59, Math.floor(v * 59))]; o += '<circle cx="' + f(z[0]) + '" cy="' + f(z[1]) + '" r="4.2" fill="#ffd23a" opacity=".95"/><circle cx="' + f(z[0]) + '" cy="' + f(z[1]) + '" r="8" fill="#ffd23a" opacity=".3"/>'; } return o; }

// ── 7 · what has it to do with being a woman? (shrug) ──
sc(7, flies([320, 400, 1.04], [[7, 0, .45, 1.1, [320, 360, 1.2]]]), function (u, t) { var w = her(Object.assign({ x: 320, y: 690, s: 2.05, face: { eyes: 1.05 * blink(t, .6), brows: "raised", mouth: "o", look: [0, -.2] } }, MOCAP.pose("shrug", .9 + u, ["open", "open"])));
  return WS.cache("rm7", function () { return '<g filter="url(#wsB1)">' + WS.bedFront("", { y0: 620, wx: 92 }) + "</g>"; }) + w.svg + qmark(96, 330, 130, Q.OR, PK(7, 0, .25)) + qmark(548, 250, 96, Q.PINK, PK(7, 0, .5)); });

// ── 8 · the study: seventy thousand wrists, then who woke more ──
sc(8, flies([300, 236, 1.34], [[8, 2, -.35, 1.3, [320, 520, 1.05]]]), function (u, t) { var c8 = KK(8, 2, -.4, .5), f8 = WS.cache("fold8", function () { var r = WS.S(6), o = ""; for (var i = 0; i < 26; i++) { var x = r(-20, 600), y = r(10, 470); o += WS.fold([[x, y], [x + r(30, 70), y + r(-20, 30)], [x + r(90, 170), y + r(-10, 60)]], r(7, 15), { op: .4, hop: .36 }); } return o; });
  function kf(a) { return function (n) { return PK(8, 2, .1 + n * a, .3); }; }
  return rect(-10, -10, 660, 1000, "url(#wsDv)") + rect(-10, -10, 660, 1000, "url(#wsSprig)", ' opacity=".7"') + f8 + wrist(300, 232) + op(c8, G("translate(0 " + f(60 * (1 - c8)) + ")", card(28, 474, 584, 290, strip(508, "الستات", [.1, .24, .41, .55, .7, .86], Q.PINK, kf(.16)) + strip(640, "الرجالة", [.18, .47, .76], Q.BLUE, kf(.32)), "#fbf4e0"))); });
hud([8, 0], [8, 2], function (u, t) { var k = PK(8, 1, -.5, .36), n = count(70000, clamp((t - CS(8, 1) + .4) / 1.1)).replace(/\d/g, function (q) { return "٠١٢٣٤٥٦٧٨٩"[q]; }).replace(",", "٬"); return popAt(320, 612, k, '<rect x="150" y="548" width="340" height="132" rx="16" fill="#1a130c" opacity=".3" transform="translate(4 7)"/><rect x="150" y="548" width="340" height="132" rx="16" fill="#fbf4e0" stroke="#2a2016" stroke-width="2.6"/><text x="320" y="616" text-anchor="middle" style="direction:ltr;font:800 62px \'Noto Sans Arabic\';fill:#bd552f">' + n + "</text>" + WS.txt(320, 660, "واحد وواحدة", 26, Q.INK)); });

// ── 9 · the years of raising children; before the period, in pregnancy, with the hot flashes ──
sc(9, flies([300, 430, 1.04], [[9, 0, .35, 1.4, [290, 500, 1.36]]]), function (u, t) { return wall(1) + WS.win(64, 76, 190, 250, { night: 1, cw: 66, mr: 30 }) + SM.clock(500, 150, 70, 3, 0, { bells: false, col: "#5d3822" }) + WS.cot(530, 744, 1.08) + mother(286, 742, 2.05, 2.2 + u, her, { eyes: .42 * blink(t, 1.1) }) + rect(0, 0, 640, 786, "url(#wsNight)"); });
function pregnant(t) { var b = Math.sin(t * 1.6), x = 508, y = 326, s = 1.3; return her({ x: x, y: y, s: s, outfit: { base: "pregnant", colors: { hair: "#2a1810", hairL: "#62412c" } }, face: { eyes: .6 * blink(t, .4), brows: "worried", mouth: "neutral", tired: true, look: [-.4, .6] }, head: { tilt: -6, turn: -.3, nod: .3 }, arms: [{ to: [x - 20 * s, y - 58 * s - b], elTo: [x - 64 * s, y - 56 * s], rot: 14, hand: "flat" }, { to: [x + 20 * s, y - 14 * s - b], elTo: [x + 66 * s, y - 46 * s], rot: 172, hand: "flat" }] }).svg; }
function hotFlash(t, v) { var m = her(Object.assign({ x: 372, y: 806, s: 1.72, face: { eyes: .55, brows: "worried", mouth: "open", tired: true } }, MOCAP.pose("fanSelf", 1.9 + v, ["flat", "relaxed"]))), h = m.joints.head, k = .8 + .2 * Math.sin(t * 3); return '<ellipse cx="' + f(h[0]) + '" cy="' + f(h[1] + 50) + '" rx="' + f(210 * k) + '" ry="' + f(190 * k) + '" fill="url(#wsHot)"/>' + WS.sofa(196, 608, 440, 186, "#6f7a4c") + m.svg + '<ellipse cx="' + f(h[0]) + '" cy="' + f(h[1] + 30) + '" rx="110" ry="120" fill="url(#wsHot)" opacity="' + f(.5 * k) + '"/>' + [[-22, -18], [20, -22], [-26, 6], [25, 2], [-10, -30]].map(function (d, i) { var w = (t * .35 + i * .23) % 1; return Z.drop(h[0] + d[0] * 1.72, h[1] + (d[1] + w * 16) * 1.72, 4.6, "#9fd4ee"); }).join("") + [0, 1, 2].map(function (i) { var x0 = h[0] - 70 + i * 70, yy = h[1] - 62 - 5 * Math.sin(t * 2 + i); return Z.line([[x0, yy], [x0 + 8, yy - 12], [x0 - 4, yy - 24], [x0 + 6, yy - 38]], "#ff8a4a", 5, ' opacity=".8"'); }).join(""); }
sc([9, 1], flies([168, 207, 1.88], [[9, 2, .2, .9, W]]), function (u, t) { var mk = {}, n = Math.floor(clamp((t - CS(9, 1) - .15) / 1.0) * 9 + .001), i; for (i = 0; i < n; i++) mk[22 + i] = i < 5 ? "#8a6aa0" : "drop";
  return popAt(164, 200, PK(9, 1, -.1), card(18, 18, 292, 366, rect(18, 18, 292, 366, "#ead9bd") + rect(18, 18, 292, 366, "url(#wsPaper)") + WS.cal(164, 64, 1.08, { title: "قبل الدورة", col: "#a9485a", days: 30, marks: mk }) + chip(164, 356, "نوم متقطع", "#8a6aa0"))) +
    popAt(476, 200, PK(9, 2, .42), card(330, 18, 292, 366, rect(330, 18, 292, 366, "#33475a") + rect(330, 18, 292, 366, "url(#wsPaper)") + WS.win(352, 62, 84, 104, { night: 1, cw: 28, mr: 13 }) + pregnant(t) + chip(410, 356, "في الحمل", Q.TEAL))) +
    popAt(320, 585, PK(9, 3, -.1), card(18, 402, 604, 366, rect(18, 402, 604, 366, "#33475a") + rect(18, 402, 604, 366, "url(#wsPaper)") + WS.win(60, 448, 130, 150, { night: 1, cw: 44, mr: 18 }) + hotFlash(t, T_(9, 3)) + chip(140, 738, "هبّات السخونة", Q.OR))); });

// ── 10 · she wakes; someone pulls the plug; down again from the top ──
sc(10, flies([320, 393, 1], []), function (u, t) { return bedClose(-424, -268, 2.5, { eyes: 1.02 * sm(.25, .5, u) * blink(t, 2.2), brows: "worried", herO: { breath: .5 + .5 * sm(.2, .5, u) } }); });
function pullPlug(u, t) { var k = sm(.25, .8, u), x = 232 + 96 * k, y = 380 + 62 * k, o = WS.cable([[x + 150, y + 62], [x + 200, y + 130], [x + 150, 660], [300, 700], [120, 690], [-20, 740]], 13) + WS.charger(x, y, 1.45, 24) + gripHand(x + 44, y + 20, 1.36);
  if (k > .25) o += op((1.25 - u) / .3 + 1, [[-34, -18], [-58, 10], [-30, 34], [-66, -28]].map(function (p, i) { var q = (1 + .25 * Math.sin(t * 9 + i)) * popk((k - .25) * 3); return q <= 0 ? "" : Z.G("translate(" + f(x - 128 + p[0]) + " " + f(y - 66 + p[1]) + ") rotate(" + i * 40 + ") scale(" + q.toFixed(3) + ")", '<path d="M0 -15 L3.6 -3.6 L15 0 L3.6 3.6 L0 15 L-3.6 3.6 L-15 0 L-3.6 -3.6Z" fill="#ffd23a" stroke="#2a2016" stroke-width="1.8"/>'); }).join("")); return o; }
sc([10, 1], still(320, 393, 1), function (u, t) { return rect(0, 0, 640, 786, "#dcd0c0") + rect(0, 0, 640, 786, "url(#smFace)") + WS.cache("plast", function () { var r = WS.S(12), o = ""; for (var i = 0; i < 260; i++) o += '<circle cx="' + r(0, 640).toFixed(0) + '" cy="' + r(0, 786).toFixed(0) + '" r="' + r(.6, 2).toFixed(1) + '" fill="' + (r() < .5 ? "#fff" : "#8d7f6c") + '" opacity=".35"/>'; return o; }) +
  '<g transform="translate(238 270) matrix(1.28 -.2 0 1.28 0 0)">' + WS.socket(0, 0, 1) + "</g>" + pullPlug(u, t); });
var WHOLE = [[0, 0], [.05, .5], [.1, 1], [.34, 1], [.38, .3], [.43, .15], [.49, .6], [.54, 1], [.7, 1], [.74, .4], [.8, .2], [.86, .5], [.93, .4], [1, 0]], CUT = [[0, 0], [.05, .5], [.1, .9], [.17, 1], [.2, 0], [.25, .4], [.32, .72], [.38, .8], [.4, 0], [.46, .5], [.54, .85], [.58, 0], [.64, .4], [.72, .7], [.76, 0], [.84, .5], [.92, .4], [1, 0]];
sc([10, 2], still(320, 393, 1), function (u, t) { return rect(-10, -10, 660, 900, "url(#wsSkyN)") + WS.stars(0, 0, 640, 786, 70, 41) + descent(26, 50, "نوم متواصل", WHOLE, 0, clamp(u / .8)) + descent(26, 424, "نوم متقطع", CUT, 1, clamp((u - .3) / 1.75)); });

// ── 11 · and when sleep runs short? awake, and the clock goes round ──
sc(11, flies([320, 393, 1], [[11, 1, -.1, 1.0, [330, 330, 1.16]]]), function (u, t) { var h = 1 + 3.2 * ease(u / 1.5); return bedClose(-424, -318, 1.72, { eyes: 1.02 * blink(t, 1.9), brows: "worried" }) + SM.clock(104, 116, 66, Math.floor(h), (h % 1) * 60, { bells: false, col: "#5d3822" }) + qmark(536, 140, 110, "#e0973a", PK(11, 1, 0)); });

// ── 12 · one night without sleep: worry, his and hers ──
sc(12, flies([320, 470, 1.3], [[12, 1, -.5, 1.3, W]]), function (u, t) { var a = KK(12, 1, .1, .9), b = KK(12, 1, .15, 1.5), j = (.3 + .5 * b) * Math.sin(t * 22), dawn = sm(.2, 1.9, u), w = tousled(Object.assign({ x: 462 + j, y: 690, s: 1.96, face: { eyes: (.8 + .32 * b) * blink(t, .2), brows: "worried", mouth: b > .35 ? "pain" : "neutral", tired: true } }, MOCAP.pose("worryHands", .6 + u, ["relaxed", "relaxed"]))), m = man({ x: 166, y: 690, s: 1.96, face: { eyes: .72 * blink(t, 1.7), brows: "worried", mouth: "neutral", tired: true }, head: { tilt: 3 }, arms: [{}, {}] });
  return wall(1) + WS.win(256, 60, 128, 150, { night: 1, cw: 44, mr: 18 }) + m.svg + w.svg + '<rect x="-10" y="668" width="660" height="130" fill="#fbf4e0" stroke="#2a2016" stroke-width="2.4"/>' + gauge(172, 764, 84, .12 + .3 * a, "#2c4f86") + gauge(458, 764, 84, .12 + .74 * b, "#c3203a") + WS.txt(316, 740, "القلق", 30, Q.INK); });

// ── 13 · an hour and a half less every night; six weeks; insulin resistance up 15 % ──
sc(13, flies([470, 218, 1.62], [[13, 2, -.45, 1.0, [176, 196, 1.5]], [13, 3, -.3, 1.1, [320, 560, 1.05]]]), function (u, t) { var c = KK(13, 1, .1, 1.2), h = 7 - 1.5 * c, mk = {}, n = Math.floor(clamp((t - CS(13, 2) - .1) / 1.05) * 42 + .001), i, k = KK(13, 3, .1, 1.3); for (i = 1; i <= n; i++) mk[i] = "#a9485a";
  return rect(-10, -10, 660, 850, "#eadcc0") + rect(-10, -10, 660, 850, "url(#wsPaper)") + WS.cal(168, 44, 1.14, { title: "٦ أسابيع", rows: 6, days: 42, marks: mk, col: "#2c4f86" }) +
    SM.clock(482, 190, 104, Math.floor(h), (h % 1) * 60, Object.assign({ bells: false, col: "#5d3822" }, c > .02 ? { arc: [h, 7], arcCol: "#c3203a" } : {})) + chip(482, 346, "ناقص ساعة ونص", Q.RED, PK(13, 1, .7)) +
    card(30, 400, 580, 360, rect(30, 400, 580, 360, "#fbf4e0") + [0, 1, 2, 3, 4].map(function (q) { return '<path d="M60 ' + (700 - q * 60) + ' H580" stroke="#cbbd9c" stroke-width="1.6" stroke-dasharray="5 6"/>'; }).join("") + tube(150, 700, 86, 200, "قبل", "#4f86a8", 0) + tube(330, 700, 86, 200 + 30 * k, "بعد", "#c3392f", 30 * k) +
      popAt(490, 540, PK(13, 4, 0), Z.G("translate(490 540)", '<circle r="74" fill="#c3392f" stroke="#2a2016" stroke-width="3.4"/><circle r="74" fill="url(#khv)"/><circle r="64" fill="none" stroke="#fff6e0" stroke-width="2.4" stroke-dasharray="6 5"/>' + WS.txt(0, 20, "+١٥٪", 50, "#fff6e0"))) + WS.txt(490, 654, "مقاومة الإنسولين", 22, Q.INK)); });

// ── 14 · insulin: the key that lets sugar into the cell; and it sticks ──
sc(14, flies([290, 400, 1.3], [[14, 1, -.3, 1.2, W]]), function (u, t) { var k = sm(.15, 1.0, u), tu = KK(14, 0, .95, .35), v = T_(14, 1), o = WS.lockPlate(320, 424, 1.02), i; for (i = 0; i < 9; i++) { var q = clamp((v + .15 - i * .1) / 1.0), a = [60 + i * 68, 150 + (i % 3) * 62], b = [[176, 590], [300, 714], [452, 612], [214, 706], [376, 652], [540, 560], [262, 636], [440, 726], [60, 690]][i], m = [320 + (i % 2 ? 130 : -130), 430], p; q = ease(q); p = q < .5 ? [lerp(a[0], m[0], q * 2), lerp(a[1], m[1], q * 2)] : [lerp(m[0], b[0], q * 2 - 1), lerp(m[1], b[1], q * 2 - 1)]; o += WS.glu(p[0] + 4 * Math.sin(t * 1.3 + i), p[1] + 4 * Math.cos(t + i * 2), 1.05, i * 40 + t * 12); }
  return cellWall(0) + o + WS.key(316 - 210 * (1 - k), 436 - 130 * (1 - k), 1.28, 34 - 16 * tu) + chip(132, 262, "الإنسولين", "#7c5316", PK(14, 0, .1)) + op(KK(14, 1, .35, .4), chip(112, 52, "الدم", "#7a2426") + chip(560, 752, "الخلية", "#8a5a24")) + lab(66, 690, 150, 744, "سكر", "#b5742a", PK(14, 1, 1.05, .3)); });
sc([14, 2], flies([320, 393, 1], [[14, 3, -.25, 1.1, [330, 380, 1.5]]]), function (u, t) { var s = T_(14, 3), j = (s > 0 ? 2.6 : 1.2) * Math.sin(t * 24), o = '<ellipse cx="320" cy="424" rx="210" ry="210" fill="url(#wsHot)" opacity="' + f(KK(14, 3, -.2, .4)) + '"/>' + WS.lockPlate(320, 424, 1.02, { jam: 1 }), i, r = WS.S(15), k = ease(u / .9); for (i = 0; i < 30; i++) { var x = 30 + (i % 10) * 64 + r(-16, 16), y = 86 + Math.floor(i / 10) * 92 + r(-22, 22) + (Math.abs(x - 320) < 110 && i > 19 ? -60 : 0); o += WS.glu(x + 3 * Math.sin(t * 2 + i), y - 170 * (1 - k) * (i < 20 ? 1 : .4) + 3 * Math.cos(t * 1.7 + i), .98, i * 37); }
  return cellWall(1) + o + WS.key(300 + j, 428, 1.28, 30 + j * .6) + xmark(414, 372, 1.5, PK(14, 3, .1)) + op(KK(14, 3, 0, .2), [0, 1, 2].map(function (q) { return Z.line([[352 + q * 16, 330 - q * 12], [366 + q * 20, 308 - q * 14]], "#ffd23a", 6); }).join("")) + op(1 - KK(14, 3, -.25, .35), chip(320, 52, "السكر واقف برّه", Q.RED, PK(14, 2, .15)) + chip(560, 752, "الخلية", "#8a5a24")); });

// ── 15 · so does she need more? (shrugDoc) ──
sc(15, flies([320, 400, 1.04], [[15, 0, .5, 1.1, [320, 370, 1.12]]]), function (u, t) { var w = her(Object.assign({ x: 320, y: 706, s: 2.1, face: { eyes: 1.05 * blink(t, 2.4), brows: "raised", mouth: "neutral", look: [.5, -.6] } }, MOCAP.pose("shrugDoc", 1.3 + u, ["open", "open"])));
  return WS.cache("rm19", function () { return '<g filter="url(#wsB1)">' + WS.bedFront("", { y0: 620, wx: 250 }) + "</g>"; }) + w.svg + SM.clock(104, 250, 62, 7, 0, { arc: [11, 11.02 + 7.98 * ease((u - .1) / 1.2)], arcCol: "#2c4f86", col: "#a9485a" }) + qmark(540, 290, 150, Q.OR, PK(15, 0, .7)); });

// ── 16 · deep sleep: nearly double ──
function sleeper(x, who, m) { return SM.lens(x, 146, 112, '<rect x="' + (x - 130) + '" y="10" width="260" height="260" fill="#f4efe4"/>' + WS.pillow(x, 150, 290, 230, { seed: m ? 4 : 8, stripe: m ? "#9db4a0" : null }) + (m ? "" : Z.G("translate(" + x + " 150) scale(1.5) translate(-428 -250)", WS.hairSpread(428, 250, 1.4, {}))) + who({ x: x, y: 150 + 158 * 2.3, s: 2.3, hairBack: m, head: { tilt: m ? 4 : -5, turn: m ? .2 : -.2, nod: .25 }, face: { eyes: 0, mouth: m ? "neutral" : "smile" } }).svg + (m ? "" : WS.hairFront(x, 148, 2.3, -5)), { bg: "#f4efe4" }); }
sc(16, flies([320, 200, 1.22], [[16, 1, -.4, 1.1, W]]), function (u, t) { var k = KK(16, 1, .1, 1.3), d = KK(16, 2, .1, .4); return rect(-10, -200, 660, 1000, "url(#wsSkyN)") + WS.stars(0, 0, 640, 786, 80, 51) + deepBar(184, 720, 400 * Math.max(.03, k), k > .2 ? "الستات" : "") + deepBar(456, 720, 200 * Math.max(.05, k), k > .45 ? "الرجالة" : "") + sleeper(184, her, 0) + sleeper(456, man, 1) +
  (d > 0 ? '<path d="M376 ' + 520 + " H" + f(376 - 128 * d) + '" stroke="#ffd98a" stroke-width="4" stroke-dasharray="9 7"/>' : "") + popAt(320, 482, PK(16, 2, .15), WS.txt(320, 500, "٢ ×", 62, "#ffd98a", ' stroke="#15294f" stroke-width="8" paint-order="stroke"')) + chip(320, 752, "نوم عميق", "#15294f", PK(16, 1, .2)); });

// ── 17 · not two hours: a quarter of an hour ──
sc(17, flies([196, 236, 1.7], [[17, 2, .2, 1.3, W]]), function (u, t) { var c = KK(17, 1, .05, 1.1), q = KK(17, 4, -.25, .7), h = 10 * 60 + 10; return wall(0) + SM.clock(170, 196, 92, 10, 10, Object.assign({ col: "#8a8478" }, c > .01 ? { arc: [0, 2 * c], arcCol: "#c3203a" } : {})) + chip(170, 340, "ساعتين زيادة؟", Q.RED, PK(17, 1, .2)) + xmark(170, 196, 2.3, PK(17, 2, 0, .3)) +
  SM.clock(470, 196, 92, 12, 15 * q, { col: "#5e8a3c" }) + (q > .02 ? '<path d="M470 196 L470 124 A72 72 0 0 1 ' + f(470 + 72 * Math.sin(q * Math.PI / 2)) + " " + f(196 - 72 * Math.cos(q * Math.PI / 2)) + 'Z" fill="#6fa34a" opacity=".55"/>' : "") + chip(470, 340, "ربع ساعة", Q.GREEN, PK(17, 4, .1)) + tick(556, 106, .8, PK(17, 4, .4)) +
  card(28, 392, 584, 368, night(470, "الستات", 7.5 * KK(17, 3, -.15, .9), .25, Q.PINK, KK(17, 4, -.1, .5)) + night(634, "الرجالة", 7.5 * KK(17, 3, 0, .9), 0, Q.BLUE)); });

// ── 18–19 · the link in the bio, over the sleeping couple; back to sleep ──
sc(18, flies(W, [[19, 0, .2, 1.0, [320, 340, 1.12]]]), function (u, t) { var b = CS(19), out = t >= b; return LINKHOOK.frame(WS.bedTop(), out ? t - b : u, { phase: out ? "out" : "in", sleeve: "#dba3a6" }); });

// ── 20 · the advice: eight hours, one wake-up time, share the night ──
sc(20, flies(W, [[20, 3, .1, 1.3, [320, 560, 1.06]]]), function (u, t) { var c = KK(20, 1, .05, 1.0), rg = T_(20, 2), ring = rg > .15 && rg < 1.5 ? 1 : 0, s3 = PK(20, 3, -.15), hk = KK(20, 1, 0, .5);
  return rect(-10, -10, 660, 850, "#e3d3b0") + rect(-10, -10, 660, 850, "url(#wsPaper)", ' opacity=".7"') + [[18, 18, 292, 300], [330, 18, 292, 300], [18, 338, 604, 430]].map(function (q, i) { return op(KK(20, 0, .05 + i * .15, .35), '<rect x="' + q[0] + '" y="' + q[1] + '" width="' + q[2] + '" height="' + q[3] + '" rx="12" fill="#fbf4e0" opacity=".75" stroke="#2a2016" stroke-width="2" stroke-dasharray="10 8"/>' + WS.txt(q[0] + q[2] / 2, q[1] + q[3] / 2 + 34, "١٢٣"[i], 96, "#c9b587")); }).join("") +
    popAt(164, 168, PK(20, 1, -.15), card(18, 18, 292, 300, rect(18, 18, 292, 300, "url(#wsDawn)") + WS.stars(18, 18, 170, 200, 26, 8) + SM.clock(164, 150, 96, Math.floor((11 + 8 * c) % 12), ((11 + 8 * c) % 1) * 60, { bells: false, arc: [11, 11.02 + 7.98 * c], arcCol: "#2c4f86", col: "#5d3822" }) + chip(164, 290, "٨ ساعات", Q.BLUE, PK(20, 1, .5)))) +
    popAt(476, 168, PK(20, 2, -.15), card(330, 18, 292, 300, rect(330, 18, 292, 300, "#eadcc0") + rect(330, 18, 292, 300, "url(#wsPaper)") + WS.wood(326, 250, 300, 80, "#7d5233", 8, { vert: false, gap: 4 }) + Z.G("translate(476 158) rotate(" + f(ring * 3.4 * Math.sin(t * 42)) + ")", SM.clock(0, 0, 78, 7, 0)) + op(ring, [[-1, 0], [-1, 1], [1, 0], [1, 1]].map(function (d) { var x = 476 + d[0] * (100 + d[1] * 15), y = 82 - d[1] * 5; return '<path d="M' + f(x - 7 * d[0]) + " " + f(y - 15) + " Q" + f(x + 10 * d[0]) + " " + f(y) + " " + f(x - 3 * d[0]) + " " + f(y + 20) + '" stroke="#bd552f" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + f(.5 + .5 * Math.sin(t * 20 + d[1])) + '"/>'; }).join("")) + chip(476, 292, "نفس الميعاد كل يوم", Q.OR, PK(20, 2, .3)))) +
    popAt(320, 553, s3, card(18, 338, 604, 430, s3 > 0 ? '<g transform="translate(-20 308)">' + wall(1) + WS.win(54, 62, 110, 130, { night: 1, cw: 40, mr: 16 }) + "</g>" + WS.headboard(330, 604, 470, 640) + WS.pillow(470, 610, 210, 120, { seed: 8, pipe: "#a9485a" }) + Z.G("translate(470 612) scale(.6) translate(-428 -250)", WS.hairSpread(428, 250, 1.4, {})) + her({ x: 470, y: 612 + 158 * 1.1, s: 1.1, hairBack: false, head: { tilt: 6, nod: .25 }, face: { eyes: 0, mouth: "smile" } }).svg + WS.hairFront(478, 611, 1.1, 6) + '<g transform="translate(300 330) scale(.54)">' + WS.lap(662, [314], 1.3, "s") + "</g>" + mother(186, 800, 1.62, 1.2 + T_(20, 3), man, { eyes: .8 * blink(t, .9), mouth: "smile", tired: false, brows: "neutral" }) + chip(470, 742, "نوبتك إنت", Q.GREEN, PK(20, 4, .1)) : "")); });

// ── 21 · the yardstick came from young men ──
var YOUNG = { base: "pajamas", colors: { shirt: "#cdb890", shirtD: "#9c8658", hair: "#2a211b" }, print: { kind: "stripe", col: "#efe6cf", col2: "#6a5a36", step: 11 }, piping: "#6a5a36" };
sc(21, flies([150, 300, 1.75], [[21, 1, -.15, 1.5, W], [21, 3, -.3, 1.5, [170, 330, 1.7]]]), function (u, t) { var m = man({ x: 320, y: 158 + 158 * 1.9, s: 1.9, outfit: YOUNG, face: { eyes: 0, mouth: "neutral" }, head: { tilt: 3, nod: .2 }, arms: [{}, {}] }), h = m.joints.head, q = KK(21, 4, -.1, .4), rk = KK(21, 0, .5, .6);
  return rect(-10, -10, 660, 810, "#cfc4a6") + rect(-10, -10, 660, 810, "url(#wsPaper)", ' opacity=".8"') + rect(-10, -10, 660, 810, "url(#smFace)") + WS.cache("pl24", function () { return WS.pillow(320, 176, 440, 260, { seed: 21, stripe: "#b9a887" }); }) + m.svg + WS.leads(h, 1.9, [572, 418]) + WS.eegMachine(410, 604, 786) + '<path d="M150 318 L232 446 M60 352 L196 446" stroke="#fff6e0" stroke-width="5" opacity=".75"/><path d="M150 318 L232 446 M60 352 L196 446" stroke="#2a2016" stroke-width="1.7" stroke-dasharray="6 5"/><rect x="196" y="446" width="40" height="34" fill="none" stroke="#c3203a" stroke-width="3" rx="3"/>' +
    SM.lens(106, 268, 92, '<rect x="0" y="160" width="220" height="220" fill="#fbf5e4"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<path d="M' + (4 + n * 20) + " 170 V370 M6 " + (168 + n * 20) + ' H210" stroke="#d98f76" stroke-width="1" opacity=".5"/>'; }).join("") + (function () { for (var d = "", n = 0; n <= 100; n++) d += (n ? "L" : "M") + (8 + n * 2) + " " + (244 + WS.wave("deep", t * .35 + 2.2 - n / 46) * 1.5).toFixed(1); return '<path d="' + d + '" fill="none" stroke="#1f3560" stroke-width="4" stroke-linejoin="round"/>'; })() + '<path d="M44 ' + f(273 - 41 * rk) + " V" + f(273 + 41 * rk) + " M32 " + f(273 - 41 * rk) + " h24 M32 " + f(273 + 41 * rk) + ' h24" stroke="#c3203a" stroke-width="' + f(5 + 2.5 * q * (.5 + .5 * Math.sin(t * 7))) + '" stroke-linecap="round"/>', { bg: "#fbf5e4" }) + chip(112, 384, "٧٥ ميكروفولت", Q.RED, PK(21, 0, .8)) + popAt(250, 226, PK(21, 3, .5), Z.G("translate(262 226)", '<circle r="50" fill="#15294f" stroke="#2a2016" stroke-width="3"/><circle r="50" fill="url(#khv)"/>' + WS.txt(0, 15, "٢ × ؟", 36, "#ffd98a"))); });

// ── the hook card, the bumper, the summary picture ──
function wakesFresh(u, t) { var ct = 1.25 + u * 1.5, p = MOCAP.pose("wakeStretch", ct, ["fist", "fist"]), st = sm(2.2, 2.9, ct) * (1 - sm(3.3, 3.8, ct)); return WS.bedFront(man(Object.assign({ x: 320, y: 612, s: 1.5, face: { eyes: 1 - .9 * st, brows: "raised", mouth: "smile" } }, p)).svg, { y0: 596, xs: [320], wx: 60, mid: 320 }) + WS.batt(500, 150, 1.3, .35 + .65 * sm(0, .8, u), { bolt: 1 }); }
function drained(u, t, z) { var p = lift(MOCAP.pose("tiredFace", 1.7 + u, ["relaxed", "relaxed"]), 0, 17); return tousled(Object.assign({ x: 320, y: z ? 1130 : 612, s: z || 1.5, slump: z ? 0 : .5, face: { eyes: (z ? .5 : .42) * (.35 + .65 * blink(t, 1.3)), brows: "worried", mouth: "frown", tired: true, look: [0, .3] } }, p)); }
SCENE.intro = function (svg, t, li) { window.__t = t; var c1 = CS(1), L1 = LN[1], cw = L1.start + 1.0, c2 = CS(2), a = ease((t - c1 + .12) / .3), b = ease((t - cw + .1) / .28), m = ease((t - c2 + .12) / .3), z0 = ease((t - .75) / 1.5), z = lerp(.95, 1.5, z0), cx = 320, cy = lerp(368, 276, z0), s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  function full(inner, x, y, q) { return G("translate(304 330) scale(" + q.toFixed(4) + ") translate(" + f(-x) + " " + f(-y) + ")", inner); }
  if (a < 1) s += full(WS.bedTop(), cx, cy, z) + chip(304, 604, "نفس الـ ٧ ساعات", Q.INK, (t - 1.15) / .36);
  if (a > 0 && b < 1) s += op(a, full(wakesFresh(t - c1 + .12, t), 320, 340, 1.0));
  if (b > 0 && m < 1) { var w = drained(t - cw, t); s += op(b, full(WS.bedFront(w.svg, { y0: 596, xs: [320], wx: 60, mid: 320 }) + WS.batt(486, 196, 1.3, .55 - .41 * sm(.1, .8, t - cw)), 320, lerp(360, 400, ease((t - cw - .2) / .8)), lerp(1.0, 1.15, ease((t - cw - .2) / .8)))); }
  if (m > 0) { var v = drained(1.4 + t - c2, t, 4.3), h = v.joints.head; s += op(m, full('<g filter="url(#wsB4)" transform="translate(-16 -20) scale(1.05)">' + cacheRoom() + "</g>" + v.svg + stamp(118, 150, "دلع", -9, (t - c2 - .25) / .34, (t - c2 - .5) / .3) + stamp(524, 150, "كسل", 8, (t - c2 - .6) / .34, (t - c2 - .82) / .3), 320, 430, .95)); }
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return G("translate(90 112) scale(.36) translate(-322 -268)", WS.bedTop()); };
SCENE.outro = function (svg, u, t) { window.__t = t; var k = clamp((u - .2) / 1.6); return rect(0, 0, 600, 280, "url(#wsSkyN)") + WS.stars(0, 0, 600, 280, 50, 61) + G("translate(134 0) scale(.775)", descent(4, 40, "نوم متقطع", CUT, 1, k)) + G("translate(58 150) scale(.44) translate(-184 -146)", sleeper(184, her, 0)) + callout("1", 131, 80, ease(u / .3)) + callout("2", 131, 156, ease(u / .3 - .5)) + callout("3", 131, 232, ease(u / .3 - 1)) + callout("4", 268, 62, ease(u / .3 - 2.5)); };
