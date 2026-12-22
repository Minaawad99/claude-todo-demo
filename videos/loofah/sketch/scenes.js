window.CHUNKS = [[0.0, 0.4528, 0.8302], [0.0, 0.2222, 0.4861, 0.6944, 0.8611], [0.0, 0.7262], [0.0, 0.4194], [0.0], [0.0, 0.6731], [0.0, 0.6271], [0.0, 0.7209], [0.0], [0.0, 0.2361, 0.6389], [0.0, 0.5], [0.0, 0.15, 0.5375, 0.7875], [0.0], [0.0, 0.6949], [0.0], [0.0, 0.2459, 0.6557], [0.0, 0.3594, 0.7656], [0.0, 0.1731], [0.0, 0.6857], [0.0, 0.2727, 0.5091], [0.0, 0.2464, 0.4638, 0.8116], [0.0, 0.1636, 0.6364], [0.0, 0.4884], [0.0, 0.7321], [0.0], [0.0, 0.6304]];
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

// ── «ليفة الاستحمام» — shots. Drawings in draw.js + scenes-parts.js (LF.*, traced from real photos, ../refs/SOURCES.md).
// Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back.
var Z = LF, RED = "#c3203a", GREEN = "#4f8a3a", TEAL = "#4f8a7a", BROWN = "#7a5233", DARK = "#2a2016", PURP = "#7a3a92";
function pp() { return paper() + KH.DEFS + Z.DEFS; }
var W = [320, 393, 1], SW = still(W[0], W[1], W[2]);
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 150, ORANGE, 800), clamp(k == null ? 1 : k)); }
function bang(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<circle r="34" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/>' + T("!", 0, 16, 46, "#fff", 900)); }
function ring(cx, cy, r, inner, k, id) { k = k == null ? 1 : k; if (k <= 0) return "";
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(pop(k)) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#000" opacity=".12"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 3) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'); }
function pin(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', s); }
function wall() { return Z.tiles(-64, -64, 704, 850); }
function squeezed(u) { return Z.pouf(320, 330, 2, { rope: "side", dirty: 0 }) + u; }
// the germs in the patient's skin and in his loofah, side by side: the same chains
function same(k) { var c = function (x, y) { return Z.chain(x - 105, y - 36, 2.3, 12, 6, 3) + Z.chain(x - 70, y + 50, 2.1, -14, 5, 8); };
  return Z.lens(320, 205, 180, G('translate(-60 -480) scale(1.7)', Z.arm({ red: 1, pim: 1 })) + c(320, 205), false) +
    G("", Z.lens(320, 590, 180, G('translate(120 380) scale(.62)', Z.mesh({ wet: 1 })) + c(320, 590), false) + chip("=", 320, 398, DARK, k, 40), clamp(k * 3)); }
function hook19(u) { return Z.windowOpen(60, 60, 220, 270) + Z.breeze(250, 330, 120, 4) + Z.hook(460, 220, 1.2) + Z.pouf(460, 410, 1.2, { sway: 5 }); }
function soak(k) { return Z.basin(290, 560, 1.15) + Z.clock(160, 180, 84, k, ""); }

shot(4, SW, function (u, d, t) { return pp() + Z.pouf(320, 380, 2.1, { rope: "side" }) + q(520, 700, at(u, .2, .3)); }, { tr: "in" });
shot(5, SW, function (u, d, t) { return pp() + Z.pouf(320, 380, 2.1, { rope: "side" }) + label(250, 300, 200, 80, "خيوط ملفوفة", PURP, at(u, .4, .5), 24); });
shot([5, 1], fly([320, 393, 1.25], W, 1.6), function (u, d, t) { return pp() + Z.mesh({}) + chip("فتحات", 320, 120, DARK, at(u, .3, .3), 28); }, { tr: "fade" });
shot(6, SW, function (u, d, t) { return pp() + wall() + Z.wash({ t: t, x: 320, y: 900, s: 3.3 }).svg; }, { tr: "fade" });
shot([6, 1], SW, function (u, d, t) { return pp() + Z.mesh({ flakes: at(u, 0, 1.2) }) + chip("خلايا جلد ميّتة", 320, 110, BROWN, at(u, .5, .3), 28); }, { tr: "fade" });
shot(7, SW, function (u, d, t) { return pp() + Z.buffet({ k: at(u, 0, .8) }); }, { tr: "fade" });
shot([7, 1], SW, function (u, d, t) { return pp() + Z.buffet({ k: 1, eat: at(u, 0, d) }) + chip("بوفيه مفتوح", 320, 90, OR(), at(u, .1, .3), 30); });
function OR() { return "#bd552f"; }
shot(8, SW, function (u, d, t) { return pp() + Z.hangWet({ on: 1, shower: 1 }) + q(330, 640, at(u, .1, .3), 190); }, { tr: "fade" });
shot(9, fly(W, [230, 410, 1.5], 1.8), function (u, d, t) { return pp() + Z.hangWet({ dirty: .3 }) + chip("رطوبة", 130, 300, "#3f7ba8", at(u, .3, .3), 20) + chip("دفا", 330, 300, OR(), at(u, .7, .3), 20); });
shot([9, 1], SW, function (u, d, t) { return pp() + Z.mesh({ flakes: .5, wet: at(u, 0, .8), bac: .1 }) + chip("لسه مبلولة من جوه", 320, 110, "#3f7ba8", at(u, .3, .3)); }, { tr: "fade" });
shot([9, 2], SW, function (u, d, t) { return pp() + Z.mesh({ flakes: .5, wet: 1, bac: .1 + .9 * at(u, 0, 1.6) }); });
function cliff() { return Z.mesh({ flakes: .5, wet: 1, bac: 1 }); }
shot(10, SW, function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "in" }); });
shot(11, SW, function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "out" }); });
shot([11, 1], SW, function (u, d, t) { return pp() + Z.petri(320, 400, 1.35, { grow: .12 }) + label(320, 370, 480, 130, "بكتيريا", GREEN, at(u, .5, .5), 26); }, { tr: "fade" });
shot([11, 2], SW, function (u, d, t) { return pp() + Z.petri(320, 400, 1.35, { grow: .12 }) + chip("ليف معقّم", 320, 660, "#3f7ba8", at(u, .1, .3), 26); });
shot([11, 3], fly(W, [320, 390, 1.35], 1.8), function (u, d, t) { return pp() + Z.petri(320, 400, 1.35, { grow: .12 + .7 * at(u, 0, 1.6) }); });
shot(12, SW, function (u, d, t) { return pp() + Z.skin({}) + q(500, 180, at(u, .1, .3)); }, { tr: "fade" });
shot(13, SW, function (u, d, t) { var x = 230 + 70 * Math.sin(u * 5); return pp() + Z.arm({ scr: at(u, .3, 1.6) }) + Z.pouf(x, 330, .9, { rope: false }) + Z.foam(x, 410, 22, 110, 3); }, { tr: "fade" });
shot([13, 1], fly(W, [250, 300, 1.45], 1.8), function (u, d, t) { return pp() + Z.skin({ scratch: 1, bac: .45 * at(u, .4, 1.4) }) + chip("باب مفتوح", 260, 165, RED, at(u, .5, .3), 22); }, { tr: "fade" });
shot(14, SW, function (u, d, t) { return u < .85 ? pp() + Z.arm({ pim: at(u, 0, .6) }) : pp() + Z.skin({ pus: at(u, .85, .5) }) + label(452, 290, 250, 130, "صديد", OR(), at(u, 1, .4), 28); }, { tr: "fade" });
shot(15, SW, function (u, d, t) { return pp() + Z.skin({ scratch: .6, bac: at(u, 0, 1), cell: .15 }); }, { tr: "fade" });
shot([15, 1], SW, function (u, d, t) { return pp() + Z.skin({ scratch: .6, bac: 1, cell: .15 + .85 * at(u, 0, 1.4) }); });
shot([15, 2], SW, function (u, d, t) { return pp() + Z.skin({ scratch: .6, bac: 1, cell: 1 }) + chip("التهاب خلوي", 320, 130, RED, at(u, .4, .3), 32); });
shot(16, fly(W, [320, 560, 1.5], 1.8), function (u, d, t) { return pp() + Z.skin({ scratch: .6, bac: 1, cell: 1 }); });
shot([16, 1], SW, function (u, d, t) { return pp() + Z.vessel({ bac: at(u, .2, 1) }) + chip("جوه الدم", 320, 110, RED, at(u, .3, .3), 28); }, { tr: "fade" });
shot([16, 2], SW, function (u, d, t) { return pp() + Z.siren(320, 380, 1.9) + chip("طوارئ: على المستشفى", 320, 650, RED, at(u, .1, .3), 28); }, { tr: "fade" });
shot(17, SW, function (u, d, t) { return pp() + Z.shield(320, 370, 2.1) + chip("نادر", 320, 680, GREEN, at(u, .05, .3), 32); }, { tr: "fade" });
shot([17, 1], SW, function (u, d, t) { return pp() + pin(180, 330, at(u, 0, .4), Z.glucometer(180, 330, 1.5)) + chip("سكر", 180, 560, OR(), at(u, .4, .3), 28) + pin(460, 330, at(u, .9, .4), Z.shield(460, 330, 1.25)) + G("", '<path d="M452 200 l-26 70 l34 26 l-30 60 l22 70" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linejoin="round"/>', at(u, 1.2, .4)) + chip("مناعة ضعيفة", 460, 560, RED, at(u, 1.3, .3), 26); }, { tr: "fade" });
shot(18, SW, function (u, d, t) { return pp() + Z.pouf(320, 370, 1.9, { rope: "side" }) + Z.foam(320, 420, 46, 220, 9) + check(500, 620, 1.3, at(u, 1.2, .5), GREEN); }, { tr: "fade" });
shot([18, 1], SW, function (u, d, t) { return pp() + Z.pouf(320, 370, 1.9, { rope: "side", dirty: 1 }) + Z.foam(320, 420, 46, 220, 9) + cross(320, 380, 2.6, at(u, .05, .4)) + chip("تعقيم", 190, 680, "#3f7ba8", at(u, .7, .3), 28) + chip("تنشيف", 450, 680, GREEN, at(u, 1.1, .3), 28); });
shot(19, SW, function (u, d, t) { return pp() + Z.pouf(320, 360, 1.7, { rope: "side" }); }, { tr: "fade" });
shot([19, 1], SW, function (u, d, t) { var k = .5 + .5 * Math.sin(u * 5), s = "", i; for (i = 0; i < 9; i++) { var p = (t * .9 + i / 9) % 1; s += Z.drop(210 + i * 27, 500 + p * p * 250, 8 + i % 3 * 3); } return pp() + G('translate(320 360) scale(' + f(1 - .2 * k) + ' ' + f(1 + .05 * k) + ') translate(-320 -360)', Z.pouf(320, 360, 1.7, { rope: false })) + s + arrowIn(90, 360, 1, k) + arrowIn(550, 360, -1, k); });
function arrowIn(x, y, dir, k) { var o = 16 * k * dir; return '<path transform="translate(' + f(x + o) + ' ' + y + ') scale(' + dir + ' 1)" d="M-50 -16 L4 -16 L4 -38 L46 0 L4 38 L4 16 L-50 16 Z" fill="' + OR() + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>'; }
shot([19, 2], SW, function (u, d, t) { return pp() + hook19(u) + chip("برّه الدش", 320, 690, GREEN, at(u, .4, .3), 30); }, { tr: "fade" });
shot(20, SW, function (u, d, t) { return pp() + Z.calendar(320, 370, 2, [7, 14, 21, 28], "مرة في الأسبوع"); }, { tr: "fade" });
shot([20, 1], SW, function (u, d, t) { return pp() + soak(at(u, 0, d)) + chip("5 دقايق", 400, 185, OR(), at(u, .3, .3), 34); }, { tr: "fade" });
shot([20, 2], SW, function (u, d, t) { return pp() + soak(1) + Z.bleach(510, 250, 1.1, -30) + label(500, 260, 370, 90, "شوية كلور", "#3f7ba8", at(u, .1, .4), 26) + chip("متخلطوش بأي منظّف", 330, 745, RED, at(u, .5, .3), 26); });
shot([20, 3], SW, function (u, d, t) { return pp() + wall() + Z.shower(430, 90, 1, { on: 1 }) + Z.pouf(320, 500, 1.4, { rope: false }) + chip("اشطفها كويس", 150, 180, "#3f7ba8", at(u, .1, .3), 28); }, { tr: "fade" });
function swap(k1, k2, u) { return pin(170, 330, 1, Z.luffa(170, 330, 1.9)) + Z.pouf(462, 350, 1.15, { rope: "side" }) + chip("3 – 4 أسابيع", 170, 660, OR(), k1, 28) + chip("شهرين", 470, 660, PURP, k2, 28); }
shot(21, SW, function (u, d, t) { return pp() + swap(0, 0, u); }, { tr: "fade" });
shot([21, 1], SW, function (u, d, t) { return pp() + swap(at(u, .3, .3), 0, u) + label(170, 230, 290, 80, "طبيعي", OLIVE, at(u, 0, .4), 26); });
shot([21, 2], SW, function (u, d, t) { return pp() + swap(1, at(u, .3, .3), u) + label(170, 230, 290, 80, "طبيعي", OLIVE, 1, 26) + label(470, 250, 490, 110, "بلاستيك", PURP, at(u, 0, .4), 26); });
shot(22, SW, function (u, d, t) { return pp() + PERSON.front({ x: 320, y: 1090, s: 4.3, outfit: HE, breath: .5, face: { eyes: 1, brows: "worried", mouth: "flat", look: [.7, .2] } }).svg + Z.pouf(520, 330, .85, { rope: false }) + cross(520, 330, 1.5, at(u, .5, .4)); }, { tr: "fade" });
shot([22, 1], SW, function (u, d, t) { return pp() + Z.arm({ scr: .4 }) + Z.razor(300, 180, 1.3, 35) + cross(480, 200, 1.4, at(u, .9, .4)); }, { tr: "fade" });
function garden(c) { return Z.vine() + Z.leaf(130, 250, 1.1, -20) + Z.leaf(520, 210, 1, 24) + Z.gourd(250, 430, 2, c); }
shot(23, SW, function (u, d, t) { return pp() + garden(.5 * at(u, 1, 1.2)) + label(250, 470, 470, 640, "الليف جوه الثمرة", OLIVE, at(u, 2, .4), 26); }, { tr: "fade" });
shot([23, 1], SW, function (u, d, t) { return pp() + garden(.5) + pin(490, 420, at(u, 0, .4), Z.cucumber(490, 420, 1.5)) + chip("خيار", 490, 660, GREEN, at(u, .4, .3), 30); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) { window.__t = t; var L = window.TIMING.lines[li], u = t - L.start, s = KH.DEFS + Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) s += G('translate(-6 -20) scale(.96)', Z.hangWet({ dirty: 0 }));
  else if (li === 1) s += G('translate(-6 -40) scale(.96)', u < 2.55 ? Z.skin({ scratch: 1, bac: ease(u / 2), cell: .5 * ease(u / 2.4) }) : Z.vessel({ bac: ease((u - 2.55) / .8) }));
  else s += G('translate(0 0) scale(.84)', G('translate(42 0)', same(clamp((u - 2.5) / .4)))) + chip("جلد المريض", 480, 60, RED, 1, 22) + chip("ليفته", 500, 620, PURP, clamp((u - 2.5) / .4), 24);
  return s + '</g>'; };
SCENE.bumper = function (u, t) { window.__t = t; return KH.DEFS + Z.DEFS + Z.pouf(150, 110, .75, { rope: "up", sway: 4 }); };
SCENE.outro = function (svg, u, t) { window.__t = t; var box = function (id, x, s) { return '<clipPath id="' + id + '"><rect x="' + x + '" y="20" width="170" height="240" rx="12"/></clipPath><g clip-path="url(#' + id + ')">' + s + '</g><rect x="' + x + '" y="20" width="170" height="240" rx="12" fill="none" stroke="' + INK + '" stroke-width="2.4"/>'; };
  return KH.DEFS + Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.pouf(100, 150, .75, { rope: "up", sway: 3 }) + box("o1", 215, G('translate(170 0) scale(.4)', Z.skin({ scratch: 1, bac: 1, cell: .5 }))) + box("o2", 405, G('translate(370 0) scale(.4)', Z.vessel({ bac: 1 }))) +
    callout("1", 30, 60, ease(u / .3)) + callout("2", 300, 160, ease(u / .3 - .5)) + callout("3", 330, 95, ease(u / .3 - 1)) + callout("4", 490, 140, ease(u / .3 - 1.5)); };
