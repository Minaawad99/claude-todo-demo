window.CHUNKS = [[0.0, 0.5758], [0.0, 0.5098], [0.0, 0.3684], [0.0, 0.4194], [0.0, 0.4615], [0.0, 0.2363, 0.5442, 0.7279], [0.0, 0.3675, 0.7416], [0.0], [0.0, 0.4065, 0.7413], [0.0, 0.532], [0.0, 0.2901, 0.6107], [0.0, 0.6199], [0.0, 0.4028], [0.0, 0.355, 0.6105, 0.8884], [0.0, 0.2196, 0.4344, 0.6969], [0.0, 0.3164, 0.6406], [0.0, 0.2496, 0.3558, 0.4973, 0.8478], [0.0, 0.1944, 0.431, 0.7831], [0.0, 0.3543, 0.9462], [0.0, 0.4019, 0.7267], [0.0, 0.2603, 0.5567, 0.7423], [0.0, 0.1154, 0.216, 0.3713, 0.5666, 0.8358], [0.0, 0.1908, 0.5157, 0.8029], [0.0, 0.2447, 0.534, 0.7277, 0.9043], [0.0, 0.1229, 0.3047, 0.4848, 0.7643], [0.0, 0.223, 0.4775, 0.7477], [0.0], [0.0, 0.6304]];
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

// ── «حقنة البرد» — shots. Drawings: hook.js, body.js, things.js, animals.js, people.js, ambulance.js (CI.*, from real photos, ../refs/SOURCES.md),
// approved on ../review-drawings.jpg. Camera: dead still, then an eased fly onto the part being talked about.
// People: person kit + measured movements (mocap clips). Fire, the drop, the hand's tremor, the vulture's head, the cow's tail: measured on real clips.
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

// ── 4 · what is inside? the syringe, then a lens onto the three layers ──
function band(y0, y1, c, h) { return '<rect x="-45" y="' + y0 + '" width="90" height="' + (y1 - y0) + '" fill="' + c + '" opacity=".88"/><ellipse cx="0" cy="' + y0 + '" rx="45" ry="6" fill="' + h + '"/>'; }
var INN = band(60, 160, "#7ba9d8", "#cfe3f7") + band(160, 262, "#e8604f", "#ffc4b6") + band(262, 372, "#f1b93c", "#fff0b8");
sc(4, flies([250, 470, 1.12], [[4, 0, .35, .9, W]]), function (u, t) { var k = ease((u - .35) / .6), x = lerp(252, 470, k);
  return PR.at(250, 372, .82, CI.syringe({ p: 0, nl: 300, inner: INN, noBub: false })) + (k > 0 ? op(k * 3, PR.lens({ fx: 252, fy: 540, x: x, y: 560, r: 138 * k, fr: 40 * k }, PR.at(x, 560 - 2.1 * 212, 2.1, CI.syringe({ p: 0, nl: 300, inner: INN, noBub: true })))) : "") + q_(520, 190, 150, (u - .75) / .5); });
// ── 5 · three drugs, one syringe ──
sc(5, flies(W, [[5, 2, -.12, .7, [176, 270, 1.75]], [5, 3, -.1, .75, [440, 270, 1.55]]]), function (u, t) { var y = CS(5, 1) - CS(5), d2 = KK(5, 2, -.12, .5), d3 = KK(5, 3, -.1, .5), oA = 1 - .8 * d3, oB = 1 - .8 * d2 * (1 - d3);
  return op(oA, pin(140, 560, u / .4, CI.vial({ x: 34, y: 84, s: .37, powder: true, liq: .5, label: "مضاد حيوي", col: "#2f7bc4" }))) + op(oB, pin(356, 560, (u - .25) / .4, CI.ampoule({ x: 300, y: 50, s: .285, label: "مسكّن", tip: "ctRed" })) + pin(526, 560, (u - .5) / .4, CI.ampoule({ x: 470, y: 50, s: .285, label: "كورتيزون", tip: "ctBlu", kind: "ctClr", col: "#1f5a99" }))) +
    rise((u - y + .2) / .45, 120, PR.at(120, 712, .62, PR.g("rotate(90)", PR.g("translate(0 -520)", CI.syringe({ p: .1, nl: 200 }))))) + op(LK(5, 1, .1, .2), CI.arrow(140, 584, 236, 652, "#2f7bc4", 15)) + op(LK(5, 1, .25, .2), CI.arrow(356, 572, 340, 640, "#d2322a", 15)) + op(LK(5, 1, .4, .2), CI.arrow(532, 572, 452, 650, "#f1b93c", 15)); });
// ── 6 · the antibiotic bursts bacteria; the virus does not even notice ──
sc(6, flies([310, 210, 1.5], [[6, 1, -.15, .9, [330, 600, 1.5]], [6, 2, -.05, .8, W]]), function (u, t) { var b1 = ease((u - .55) / .7), b2 = ease((u - .8) / .7);
  function rain(P0, y0) { return P0.map(function (q, i) { var k = ease((u - i * .06) / .6); return CI.drugMol(q[0] + 6 * Math.sin(t * 1.3 + i), lerp(q[1] - y0, q[1], k) + 5 * Math.cos(t * 1.1 + i), 1.1, i * 50 + t * 14); }).join(""); }
  return '<rect x="-200" y="-400" width="1040" height="792" fill="#dcebd2" opacity=".7"/><rect x="-200" y="392" width="1040" height="800" fill="#f3d3c4" opacity=".7"/>' + p_("M-200 392H840", Q.INK, 4) + CI.bug({ x: 180, y: 150, s: 1.18, burst: .8 * b1, r: -14 }) + CI.bug({ x: 420, y: 250, s: 1.3, burst: b2, r: 18 }) + rain([[90, 90], [300, 110], [300, 330], [110, 270]], 200) + pin(570, 90, (u - 1.1) / .4, CI.yes(570, 90, 40)) + op(KK(6, 2, 0, .35), chip(504, 356, "بكتيريا: بتموت", Q.TEAL, 1, 22)) +
    CI.virus({ x: 170, y: 560, s: 1.25 }) + CI.virus({ x: 410, y: 520, s: 1.05, kind: 2, sd: 2 }) + CI.virus({ x: 330, y: 690, s: .8, sd: 4 }) + CI.virus({ x: 540, y: 660, s: .9, kind: 2, sd: 5 }) + op(KK(6, 1, .2, .4), [[250, 470], [300, 600], [470, 630], [90, 470], [60, 660]].map(function (q, i) { return CI.drugMol(q[0] + 9 * Math.sin(t * 1.2 + i * 2), q[1] + 8 * Math.cos(t + i), 1.1, i * 50 + t * 14); }).join("")) + pin(572, 456, LK(6, 2, 0, .4), CI.no(572, 456, 40)) + op(KK(6, 2, .15, .35), chip(150, 744, "فيروس: ولا حاجة", Q.RED, 1, 22)); });
// ── 7 · then what got you up? ──
sc(7, flies([360, 420, 1.06], []), function (u, t) { return CI.window(60, 70, 190, 220) + CI.act("stretchUp", 1.5 + u * .95, { x: 390, y: 690, s: 1.75, outfit: CI.HOME, face: { eyes: .3, brows: "raised", mouth: "grin", stubble: true } }, ["fist", "fist"]).svg + q_(150, 480, 210, (u - .15) / .5); });
// ── 8 · fever and aches: mostly your own body fighting ──
sc(8, flies([250, 470, 1.22], [[8, 1, -.15, .9, W], [8, 2, -.1, .9, [430, 240, 1.5]]]), function (u, t) { var m = CI.shiver({ x: 250, y: 610, s: 1.75, t: (.6 + u * .9) % 7 }), k = KK(8, 1, 0, .55), re = KK(8, 2, -.05, .9);
  return CI.armchair(250, 610, 1.46) + m.svg + PR.sweat(m.joints.head, 1.8) + SM.thermo(596, 640, 1.05, lerp(.3, .86, ease((u - .1) / 1.4)), "#d2322a") + (k > 0 ? op(k * 3, PR.lens({ fx: 250, fy: 392, x: lerp(250, 486, k), y: lerp(392, 190, k), r: 142 * k + .1, fr: 24 }, G("translate(" + f(lerp(-236, 0, k)) + " " + f(lerp(202, 0, k)) + ")", '<rect x="330" y="30" width="320" height="320" fill="#f6d9cf"/>' + CI.wbc({ x: lerp(396, 436, re), y: 196, s: .8, reach: re, ra: .25 }) + CI.virus({ x: 566 - 8 * re, y: 220, s: .62 }) + CI.virus({ x: 540, y: 100, s: .5, sd: 3 })))) : ""); });
// ── 9 · like a fire bell when the house is burning ──
function fireScene(t, fi, bell) { return CI.house({ x: 262, y: 768, s: .86, fire: fi }) + CI.bell(Object.assign({ x: 34, y: 100, s: .36 }, bell)); }
sc(9, flies([190, 350, 1.55], [[9, 1, -.25, .95, W]]), function (u, t) { return fireScene(t, KK(9, 1, -.35, .8), { ring: 1 }); });
// ── 10 · the drugs gag the bell; the fire burns on ──
sc(10, flies(W, [[10, 1, -.1, .8, [180, 360, 1.5]], [10, 2, -.12, .9, [440, 520, 1.5]]]), function (u, t) { var k = KK(10, 1, -.35, .4), gone = ease((u - .15) / .5);
  return fireScene(t, 1, { ring: 1 - k, gag: k }) + G("translate(" + f((1 - gone) * -260) + " " + f((1 - gone) * 120) + ")", PR.at(150, 690, .4, PR.g("rotate(24)", CI.syringe({ p: .1 + .55 * push((u - .6) / 1.4), nl: 200 })))); });
// ── 11–12 · the link line, then back ──
sc(11, still(320, 393, 1), function (u, t) { var back = t >= CS(12); return LINKHOOK.frame(fireScene(t, 1, { gag: 1 }), back ? t - CS(12) : u, { phase: back ? "out" : "in" }); });   // one shot, so the phone is never seen twice in a crossfade
sc([12, 1], flies([320, 300, 1.05], [[12, 1, .5, .9, [320, 480, 1.3]]]), function (u, t) { return CI.muscle({ k: ease((u - .1) / .55), inj: .9 * push((u - .75) / 1.0) }) + lab(60, 262, 120, 60, "الجلد", Q.BR, (u - .2) / .4 * (1 - LK(12, 1, .5, .3)), 20); });
// ── 13 · allergy: the drug lands on a mast cell, and it goes off as if it were poison ──
sc(13, flies([330, 380, 1.12], [[13, 1, -.1, .95, [430, 260, 1.55]], [13, 3, -.12, .9, W]]), function (u, t) { return '<rect x="-200" y="-200" width="1040" height="1200" fill="#f3d7d0" opacity=".6"/>' + CI.mast({ x: 330, y: 380, s: 1.12, arm: KK(13, 1, .1, 1.1), burst: .8 * KK(13, 3, -.12, .8) }) +
  lab(286, 356, 160, 690, "خلية مناعة", Q.INK, (u - .3) / .5 * (1 - LK(13, 1, -.15, .3)) + KK(13, 3, .1, .35)) + op(LK(13, 1, .8, .3), lab(491, 196, 520, 60, "الدوا", Q.GOLD, KK(13, 1, .8, .5))) + lab(514, 616, 500, 720, "هيستامين", Q.PUR, KK(13, 3, 0, .35)); });
// ── 14 · pressure falls, the throat swells, the breath is shut off: in minutes ──
sc(14, flies([250, 240, 1.25], []), function (u, t) { return CI.gauge({ x: 270, y: 200, s: 1.02, v: lerp(120, 52, ease((u - .1) / .75)), shake: u > .1 }) + op((u - .15) / .3, CI.arrow(560, 90, 560, lerp(150, 360, ease((u - .15) / .6)), "#d2322a", 26)); });
sc([14, 1], flies([300, 400, 1.08], [[14, 2, -.15, .7, [250, 470, 1.75]]]), function (u, t) { return CI.throat({ x: 40, y: -20, s: .66, sw: lerp(.05, .98, ease((u - .1) / 1.0)) }) + lab(236, 480, 130, 100, "الزور بيورم", Q.RED, (u - .2) / .4 * (1 - LK(14, 2, -.2, .25))) + pin(247, 496, LK(14, 2, .1, .35), CI.no(247, 496, 30)); });
sc([14, 3], flies([320, 400, 1.04], []), function (u, t) { return CI.gasp({ x: 230, y: 790, s: 2.5, t: 4.2 + u * .8 }).svg + pin(512, 560, u / .4, CI.stopwatch({ x: 512, y: 560, s: .62, m: 9 * ease((u - .1) / 1.2) })) + chip(512, 716, "دقايق", Q.RED, (u - .55) / .35, 28); });
// ── 15 · handed over the counter, and nobody asks ──
sc(15, flies([290, 380, 1.12], [[15, 1, 0, .9, W]]), function (u, t) { var o = { x: 210, y: 610, s: 1.75, outfit: { base: "doctor" }, face: { eyes: 1, brows: "neutral", mouth: Math.sin(t * 11) > .1 ? "talk" : "smile", look: [.6, .2] }, fix: function (p) { var t2 = Math.min(2.88, 1.95 + Math.max(0, u - .85) * .62), b = MOCAP.pose("pharmacistTalk", t2, ["open", "fist"]), k = sm(.65, 1.0, u), up = sm(2.05, 2.5, t2); p.arms.forEach(function (a, i) { a.rel = [lerp(a.rel[0], b.arms[i].rel[0], k), lerp(a.rel[1], b.arms[i].rel[1], k)]; a.rot = lerp(a.rot, b.arms[i].rot, k); }); p.arms[1].rot = lerp(p.arms[1].rot, -62, up); } }, m = CI.act("pharmacistTalk", Math.min(.95, .25 + u * .8), o, ["open", "fist"]), h = m.joints.wr[1];
  return CI.shelves({ rows: 3, h: 520 }) + PR.at(h[0] + 14, h[1] - 118, .3, PR.g("rotate(8)", CI.syringe({ p: .15, nl: 200 }))) + m.svg + CI.counter(600) + PR.blister({ x: 520, y: 584, s: .5 }) + op(KK(15, 1, 0, .4), CI.bubble(440, 60, 330, 104, "عندك حساسية؟", { tx: 262, ty: 268, fs: 36, dash: true, col: "#8d857a" })) + pin(604, 62, LK(15, 2, .15, .35), CI.no(604, 62, 30)); });
// ── 16 · cortisone lifts sugar and pressure; the painkiller tires the kidney and wounds the stomach ──
sc(16, flies([500, 240, 1.35], [[16, 1, -.15, .8, [250, 260, 1.25]], [16, 2, -.1, .8, [380, 560, 1.3]]]), function (u, t) { var k = KK(16, 1, 0, 1.0), b = KK(16, 2, -.05, .7);
  return PR.at(520, 226, .46, CI.syringe({ p: .4 + .2 * push(u / 2.6), nl: 170, liq: "#f1b93c" })) + chip(530, 60, "كورتيزون", Q.GOLD, (u - .2) / .35, 24) + CI.sugar({ x: 160, y: 270, s: 1.12, num: Math.round(lerp(110, 312, k)) }) + op(k * 2, CI.arrow(350, 420, 350, lerp(330, 110, k), "#d2322a", 26)) + CI.bpm({ x: 400, y: 620, s: 1.06, sys: Math.round(lerp(120, 190, b)), dia: Math.round(lerp(80, 110, b)) }); });
sc([16, 3], flies(W, [[16, 3, .35, .9, [450, 540, 1.45]], [16, 4, -.2, .75, [230, 260, 1.4]]]), function (u, t) { return CI.stomach({ x: 16, y: 40, s: .5, ul: KK(16, 4, -.1, .7) }) + CI.kidney({ x: 340, y: 330, s: .36, dead: .5 * ease((u - .6) / 1.1), x0: false }) + lab(500, 560, 330, 690, "الكلى", Q.RED, (u - .5) / .4) + lab(316, 275, 400, 110, "قرحة", Q.RED, KK(16, 4, .2, .4)); });
// ── 17 · four people it is worse for ──
sc(17, flies(W, []), function (u, t) { var w = [KK(17, 0, .25, .4), KK(17, 1, 0, .35), KK(17, 2, 0, .35), KK(17, 2, .5, .35)], hot = LK(17, 3, 0, .3), pul = hot * (.5 + .5 * Math.sin(t * 7));
  return op(hot, [[0, 0], [320, 0], [0, 392], [320, 392]].map(function (q) { return '<rect x="' + q[0] + '" y="' + q[1] + '" width="320" height="394" fill="#d2322a" opacity="' + f(.1 + .12 * pul) + '"/>'; }).join("")) + p_("M320 -40V826M-40 392H680", Q.INK, 3) +
    [["سكر", 160, 176, CI.sugar({ x: 160, y: 176, s: .66, num: 260 })], ["ضغط", 480, 170, CI.gauge({ x: 480, y: 170, s: .62, v: 190, bulb: false })], ["ربو", 160, 600, SM.inhaler(160, 640, .95, 0, {})], ["كلى", 480, 580, CI.kidney({ x: 390, y: 440, s: .215 })]].map(function (q, i) { return pin(q[1], q[2], w[i], q[3]) + chip(i % 2 ? 480 : 160, i > 1 ? 744 : 356, q[0], Q.RED, w[i], 26); }).join("") + pin(320, 392, LK(17, 3, .05, .4), CI.warn(320, 388, 1.1)); });
// ── 18 · every year the same «cure»? no ──
sc(18, flies(W, [[18, 2, -.1, .45, [320, 372, 1.08]]]), function (u, t) { return [[170, 152, 1.1, "٢٠٢٣", 3], [468, 152, 1.1, "٢٠٢٤", 9], [170, 590, 1.04, "٢٠٢٥", 14], [468, 590, 1.04, "٢٠٢٦", 20]].map(function (q, i) { return pin(q[0], q[1], (u - .05 - i * .34) / .4, CI.cal.apply(CI, q)); }).join("") +
  (LK(18, 2, 0, .3) > 0 ? G("translate(320 372) rotate(-5) scale(" + f(lerp(1.7, 1, ease(LK(18, 2, -.02, .2))) * 100) / 100 + ")", '<rect x="-130" y="-66" width="260" height="126" rx="16" fill="#fffdf6"/><rect x="-130" y="-66" width="260" height="126" rx="16" fill="none" stroke="#d2322a" stroke-width="12"/><text x="0" y="38" text-anchor="middle" direction="rtl" style="font:400 118px Lalezar;fill:#d2322a">لأ</text>') : ""); });
// ── 19–20 · a cold's own curve, and the two days cortisone covers ──
var AR = "٠١٢٣٤٥٦٧٨٩", SV = [.42, .92, 1, .74, .52, .36, .24, .15, .08, .03]; function aN(n) { return String(n).split("").map(function (c) { return AR[+c] || c; }).join(""); }
function DX(d) { return 90 + (d - 1) * 54; } function DY(v) { return 560 - v * 330; }
function curve(k, band) { var d = KH.CR(SV.map(function (v, i) { return [DX(i + 1), DY(v)]; }), false), s = "", i; if (band > 0) s += '<rect x="' + DX(2) + '" y="' + f(560 - 370 * band) + '" width="108" height="' + f(370 * band) + '" fill="#f1b93c" opacity=".55"/>' + p_("M" + DX(2) + " " + f(560 - 370 * band) + "V560M" + (DX(2) + 108) + " " + f(560 - 370 * band) + "V560", "#a06a0a", 3);
  s += '<clipPath id="cvK"><rect x="60" y="100" width="' + f(20 + k * 520) + '" height="470"/></clipPath><g clip-path="url(#cvK)"><path d="' + d + "L" + DX(10) + " 560L" + DX(1) + ' 560Z" fill="#d2322a" opacity=".2"/>' + p_(d, Q.INK, 12) + p_(d, "#d2322a", 8) + "</g>" + p_("M70 180V560H610", Q.INK, 5); for (i = 1; i < 11; i++) s += p_("M" + DX(i) + " 560v10", Q.INK, 3) + CI.T(DX(i), 600, 24, aN(i), Q.INK); return s + CI.T(330, 640, 26, "يوم", Q.INK); }
function mood(x, y, k) { var F = [{ eyes: .8, brows: "worried", mouth: "frown", tired: true }, { eyes: .35, brows: "worried", mouth: "open", tired: true }, { eyes: .8, brows: "neutral", mouth: "neutral" }, { eyes: 1, brows: "raised", mouth: "grin" }][k], id = "md" + x + k, tt = window.__t, s = PERSON.front({ x: x, y: y + 192, s: 1.15, outfit: CI.HOME, breath: .5 + .5 * Math.sin(tt * 2), face: Object.assign({ stubble: true, look: [0, .1] }, F), head: { tilt: (k < 2 ? -7 : 3) + 2 * Math.sin(tt * 1.3 + k), turn: 0, nod: k === 1 ? .3 : 0 } }), h = s.joints.head;
  return '<clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="52"/></clipPath><circle cx="' + x + '" cy="' + y + '" r="52" fill="#dfe9ee"/><g clip-path="url(#' + id + ')">' + s.svg + (k < 2 ? PR.sweat(h, 1.1) + '<g filter="url(#ciB3)">' + CI.el(h[0], h[1] + 7, 6, 4.4, "#e0302a", 0, ' opacity=".7"') + "</g>" : "") + '</g><circle cx="' + x + '" cy="' + y + '" r="52" fill="none" stroke="#2a2016" stroke-width="4"/>'; }
sc(19, flies([250, 380, 1.14], [[19, 2, -.1, .9, W]]), function (u, t) { var k = lerp(.32 * ease(u / 1.2), 1, KK(19, 2, -.15, 1.1));
  return curve(k, 0) + pin(80, 110, (u - .1) / .35, mood(80, 110, 0)) + pin(216, 110, LK(19, 1, -.1, .35), mood(216, 110, 1)) + pin(370, 260, LK(19, 2, .1, .35), mood(370, 260, 2)) + pin(550, 400, LK(19, 2, .5, .35), mood(550, 400, 3)) + lab(172, 240, 410, 84, "أوحش يومين", Q.RED, KK(19, 1, .15, .4), 24); });
sc(20, flies(W, [[20, 1, -.1, .85, [240, 380, 1.3]], [20, 2, 0, .9, W]]), function (u, t) { var b = KK(20, 1, -.1, .5), off = KK(20, 2, 0, .4), sl = KK(20, 3, 0, .9);
  return op(1 - .45 * off, curve(1, b)) + op(off, curve(1, 0)) + rise((u - .1) / .5, -160, PR.at(198, 60, .2, CI.syringe({ p: .3 + .5 * push(u / 2), nl: 160, liq: "#f1b93c" }))) + op(1 - off, lab(200, 480, 350, 156, "مفعول الكورتيزون", Q.GOLD, KK(20, 1, .15, .4), 22)) + op(off, chip(430, 160, "خلص مفعوله", Q.BR, KK(20, 2, .05, .3), 24)) + pin(520, 330, LK(20, 3, 0, .35), mood(520, 330, 3)) + (sl > 0 ? arw([330, 300], [330 + 190 * sl, 300 + 170 * sl], Q.TEAL, 9, 0, 1) : ""); });
// ── 21 · rest, fluids, something for the fever; and no antibiotic or cortisone without a doctor ──
sc(21, flies([250, 400, 1.25], [[21, 1, .2, .9, W]]), function (u, t) { var m = CI.shiver({ x: 250, y: 440, s: 1.5, t: 5.2 + u * .5, j: 0, red: false, face: { eyes: .75, brows: "neutral", mouth: "smile", stubble: true, look: [0, .4] } });
  return CI.armchair(250, 440, 1.25) + m.svg + chip(104, 660, "راحة", Q.TEAL, LK(21, 1, 0, .35), 28) + pin(500, 700, LK(21, 2, -.05, .4), CI.glass(500, 640, 1.1) + CI.lemon(590, 676, .8)) + pin(330, 700, LK(21, 3, -.05, .4), PR.blister({ x: 330, y: 680, s: .62 })) + rise(LK(21, 3, -.1, .4), 60, SM.thermo(560, 330, 1.05, lerp(.86, .42, KK(21, 3, .25, .8)), "#33a058")); });
sc([21, 4], flies(W, [[21, 5, -.1, .6, [330, 420, 1.0]]]), function (u, t) { var k = KK(21, 5, -.12, .5), a = 1 - .55 * k;
  return op(a, G("translate(" + f(-34 * k) + " 0)", pin(170, 600, u / .4, CI.vial({ x: 60, y: 120, s: .37, powder: true, liq: .5, label: "مضاد حيوي", col: "#2f7bc4" })) + pin(166, 380, (u - .45) / .4, CI.no(166, 400, 116))) + G("translate(" + f(34 * k) + " 0)", pin(480, 600, (u - .7) / .4, CI.ampoule({ x: 424, y: 90, s: .285, label: "كورتيزون", tip: "ctBlu", kind: "ctClr", col: "#1f5a99" })) + pin(480, 380, (u - 1.15) / .4, CI.no(480, 400, 116)))) +
    (k > 0 ? G("translate(" + f((1 - k) * 60) + " " + f((1 - k) * 640) + ")", CI.rx({ x: 325, y: 430, s: 1.25, r: -4 * k })) : ""); });
// ── 22 · can't breathe, or the face swells after any injection: 123 ──
sc(22, flies([320, 420, 1.0], [[22, 1, -.1, .9, [320, 330, 1.35]]]), function (u, t) { return CI.gasp({ x: 320, y: 790, s: 2.9, t: 2.2 + u * 1.5, sw: ease((u - .5) / .9) }).svg; });
sc([22, 2], flies(W, [[22, 3, -.1, .7, [470, 190, 1.75]]]), function (u, t) { var dr = 1 - Math.pow(1 - clamp((u - .05) / 1.0), 3);
  return SKYW + '<rect x="-200" y="386" width="1040" height="800" fill="#c8cdd2"/>' + p_("M-200 386H840", Q.INK, 4) + p_("M-200 760H-60M20 760H180M250 760H420M490 760H640M700 760H840", "#fff", 12) + G("translate(" + f((1 - dr) * -680) + " 0)", CI.ambulance({ x: 14, y: 316, s: .306 })) + pin(470, 176, (u - .1) / .4, CI.phone({ x: 470, y: 176, s: .6, r: 6 + 2.5 * Math.sin(t * 40) * (Math.sin(t * 5) > 0 ? 1 : 0) })); });
// ── 23 · diclofenac, and the cattle of India ──
sc(23, flies([320, 420, 1.0], [[23, 2, -.15, .8, [330, 470, 1.55]]]), function (u, t) { return pin(320, 700, u / .4, CI.ampoule({ x: 212, y: 40, s: .38, label: "ديكلوفيناك", tip: "ctRed" })) + pin(110, 460, KK(23, 1, 0, .4), CI.vial({ x: 20, y: 330, s: .27, powder: true, liq: .5, label: "مضاد حيوي", col: "#2f7bc4" })) + pin(540, 460, KK(23, 1, .15, .4), CI.ampoule({ x: 500, y: 290, s: .22, label: "كورتيزون", tip: "ctBlu", kind: "ctClr", col: "#1f5a99" })); });
sc([23, 3], flies([330, 420, 1.0], [[23, 3, .35, .9, [250, 340, 1.22]]]), function (u, t) { var k = ease((u - .15) / .4); return SKYW + '<rect x="-200" y="600" width="1040" height="600" fill="#c98f56" opacity=".55"/>' + CI.zebu({ x: 20, y: 214, s: .46, tt: .35 + u }) + G("translate(" + f((1 - k) * -34) + " " + f((1 - k) * -94) + ")", PR.g("translate(92 372) rotate(200) scale(.5)", PR.g("translate(0 " + -CI.tipY(150) + ")", CI.syringe({ p: .15 + .7 * push((u - .5) / 1.3), nl: 150 })))) + CI.ampoule({ x: 486, y: 22, s: .118, label: "ديكلوفيناك", tip: "ctRed" }); });
// ── 24 · the vultures: their kidneys stopped, and ninety-nine of every hundred went ──
sc(24, flies([300, 400, 1.06], [[24, 2, -.12, .85, [440, 520, 1.45]]]), function (u, t) { var k = KK(24, 2, -.15, .55); return SKYW + '<rect x="-200" y="620" width="1040" height="600" fill="#c98f56" opacity=".55"/>' + CI.vulture({ x: 300, y: 90, s: .29, flip: true, sd: 2 }) + CI.vulture({ x: 0, y: 250, s: .5 }) + (k > 0 ? op(k * 3, PR.lens({ fx: 270, fy: 540, x: lerp(270, 520, k), y: lerp(540, 566, k), r: 104 * k + .1, fr: 34 }, G("translate(" + f(lerp(-250, 0, k)) + " " + f(lerp(-26, 0, k)) + ")", '<rect x="400" y="440" width="240" height="250" fill="#4a1c17"/>' + CI.kidney({ x: 452, y: 474, s: .15, dead: KK(24, 2, .2, .8) })))) : ""); });
var VD = [[[54, 152], [58, 128], [98, 88], [165, 66], [250, 46], [322, 78], [349, 150], [338, 222], [330, 300], [350, 450], [300, 470], [240, 405], [200, 340], [215, 245], [216, 188], [150, 154], [66, 152]], [[330, 330], [480, 350], [635, 376], [800, 474], [980, 600], [1180, 760], [1240, 850], [1040, 800], [900, 840], [600, 845], [400, 780], [325, 675], [270, 540], [300, 468]]].map(function (q) { return KH.CR(q, true); });
function bird(x, y, live) { return '<g transform="translate(' + x + " " + y + ') scale(.043)">' + (live ? '<path d="' + VD[1] + '" fill="#2f333b"/><path d="' + VD[0] + '" fill="#8f7d74"/><path d="M275 345Q300 270 400 290Q440 340 374 390Q340 470 300 430Z" fill="#f2ead8"/><path d="M500 830V980M600 830V980" stroke="#2f333b" stroke-width="34"/>' : '<path d="' + VD[1] + VD[0] + '" fill="none" stroke="#a89a80" stroke-width="22"/>') + "</g>"; }
sc([24, 3], flies(W, [[24, 4, .25, .9, [320, 393, 1.06]]]), function (u, t) { var o = "", i, st = CS(24, 3) + .35, ln = CS(24, 4) + .75 - st, gone = Math.floor(99 * ease((t - st) / ln) + .001), ord = 0; for (i = 0; i < 100; i++) { var r = (i * 37 + 11) % 100, live = i === 47 || r >= gone + (r > (47 * 37 + 11) % 100 ? 1 : 0); o += bird(26 + (i % 10) * 60, 40 + Math.floor(i / 10) * 60, live); }
  return '<rect x="-200" y="-200" width="1040" height="1200" fill="#e7f0f3" opacity=".6"/>' + o + pin(320, 706, LK(24, 4, 0, .4), '<rect x="190" y="652" width="260" height="106" rx="14" fill="#b3231c" stroke="#2a2016" stroke-width="5"/><text x="320" y="732" text-anchor="middle" direction="ltr" style="font:800 76px \'Noto Serif\';fill:#fff">−99%</text>'); });
// ── 25 · we stand it far better than they do, but at the right dose, when a doctor says so ──
sc(25, flies(W, []), function (u, t) { var k = KK(25, 1, -.1, .5); return '<rect x="-200" y="-200" width="520" height="1200" fill="#dcebd2" opacity=".7"/><rect x="320" y="-200" width="520" height="1200" fill="#f3d3c4" opacity=".7"/>' + p_("M320 -40V826", Q.INK, 4) + PERSON.front({ x: 158, y: 690, s: 1.55, outfit: CI.HOME, breath: .5 + .5 * Math.sin(t * 2), face: { eyes: 1, brows: "neutral", mouth: "smile", stubble: true, look: [.4, 0] }, head: { tilt: 2 * Math.sin(t * 1.2), turn: .2, nod: .05 }, arms: [{}, {}] }).svg + CI.vulture({ x: 330, y: 380, s: .27 }) +
  pin(160, 110, k * 1.0, CI.kidney({ x: 104, y: 20, s: .15 })) + pin(480, 200, KK(25, 1, .1, .5), CI.kidney({ x: 424, y: 110, s: .15, dead: 1 })) + pin(256, 90, LK(25, 1, .3, .35), CI.yes(256, 90, 30)) + pin(582, 180, LK(25, 1, .45, .35), CI.no(582, 180, 30)); });
sc([25, 2], flies(W, []), function (u, t) { return CI.rx({ x: 456, y: 360, s: 1.1, r: 4 }) + CI.act("pointSide", Math.min(2.45, 1.45 + u * .8), { x: 146, y: 610, s: 1.9, outfit: { base: "doctor" }, face: { eyes: (t % 2.7) > 2.58 ? .1 : 1, brows: "raised", mouth: Math.sin(t * 11) > .1 ? "talk" : "smile", look: [.5, .1] }, fix: function (p, tt) { p.arms[0] = {}; p.arms[1].rot = lerp(p.arms[1].rot, -28, sm(1.75, 2.15, tt)); } }, ["relaxed", "point"]).svg; });

// ── the hook card (608×660): the drop on the needle, out to the whole pharmacy, the warning; the man who got up like a horse; the one who did not ──
SCENE.intro = function (svg, t, li) { window.__t = t; var L1 = CS(1), L2 = CS(2), cam, s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g direction="ltr" clip-path="url(#inC)"><rect width="608" height="660" fill="#e9dfc8"/>';
  function C3(c, z, inner) { return G("translate(304 330) scale(" + z.toFixed(4) + ") translate(" + f(-c[0]) + " " + f(-c[1]) + ")", inner); }
  var up = L1 + 1.45, a = ease((t - up + .12) / .3), b = ease((t - L2 + .15) / .35);
  if (a < 1) { var o = ease((t - .35) / 1.0), j = ease((t - L1 + .1) / .9), z = lerp(3.1, 1.0, o), c = [lerp(204, 320, o), lerp(120, 360, o)]; z = lerp(z, 1.42, j); c = [lerp(c[0], 330, j), lerp(c[1], 270, j)];
    s += C3(c, z, CI.hook({ warn: pop((t - .95) / .4) })); }
  if (a > 0 && b < 1) { var q = t - up; s += op(a, C3([330, 380], lerp(1.08, 1.0, ease(q / 1.2)), paper() + '<rect x="-60" y="-60" width="760" height="900" fill="#f7ead0" opacity=".7"/>' + CI.window(470, 40, 130, 150) + rise((q - .35) / .45, 70, PR.horse({ x: 350, y: 250, s: .5 })) + CI.act("stretchUp", 1.2 + q * 1.05, { x: 200, y: 690, s: 1.62, outfit: CI.HOME, face: { eyes: .3, brows: "raised", mouth: "grin", stubble: true } }, ["fist", "fist"]).svg)); }
  if (b > 0) { var fl = ease((t - L2 - 1.3) / .5), g2 = ease((t - L2 - .75) / .85); s += op(b, C3([lerp(215, 320, g2), lerp(545, 400, g2)], lerp(1.45, .84, g2), paper() + '<rect x="-60" y="-60" width="760" height="900" fill="#cfdde2" opacity=".75"/>' + CI.pole(320, 400, 760) + CI.monitor({ x: 104, y: 76, s: .94, flat: fl }) + CI.bed({ x: 28, y: 480, s: 1, still: true }))); }
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return '<rect x="18" y="40" width="146" height="146" fill="#cfe0d8"/>' + PR.at(66, 236, .3, PR.g("rotate(20)", PR.g("translate(0 -420)", CI.syringe({ p: .1 + .6 * push(u / 1.8), nl: 150, inner: "" })))); };
SCENE.outro = function (svg, u, t) { window.__t = t; return '<g direction="ltr"><rect width="600" height="280" fill="#e9dfc8"/>' + CI.vial({ x: 84, y: 30, s: .17, powder: true, liq: .5, label: "مضاد حيوي", col: "#2f7bc4" }) + CI.ampoule({ x: 262, y: 26, s: .122, label: "مسكّن", tip: "ctRed" }) + CI.ampoule({ x: 420, y: 26, s: .122, label: "كورتيزون", tip: "ctBlu", kind: "ctClr", col: "#1f5a99" }) + callout("1", 222, 60, ease(u / .3)) + callout("2", 356, 60, ease(u / .3 - .5)) + callout("3", 514, 60, ease(u / .3 - 1)) + "</g>"; };
