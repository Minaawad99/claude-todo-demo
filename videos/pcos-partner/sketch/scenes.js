window.CHUNKS = [[0.0, 0.2679, 0.5714], [0.0, 0.3636], [0.0, 0.4706], [0.0, 0.4194], [0.0, 0.3889, 0.7407], [0.0], [0.0, 0.2692, 0.6538], [0.0, 0.4194, 0.7097], [0.0, 0.6842], [0.0, 0.6364], [0.0], [0.0, 0.4189, 0.8514], [0.0, 0.3553, 0.6842], [0.0, 0.5455], [0.0, 0.5], [0.0], [0.0, 0.2211, 0.4737, 0.6632], [0.0, 0.5, 0.7273], [0.0, 0.4902], [0.0, 0.1364, 0.6515], [0.0, 0.6346, 0.9423], [0.0, 0.2524, 0.4757, 0.699], [0.0, 0.2466, 0.5479, 0.726], [0.0, 0.2273, 0.6212, 0.7727], [0.0, 0.1111, 0.6543], [0.0], [0.0, 0.6304]];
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
// appear: grey and faint first, then full colour (reference: every new thing). k 0..1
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

// ── «تكيّس المبايض… مش ذنبها» — shots. Drawings in draw.js (PC.*, traced from real pictures, ../refs/SOURCES.md); people from
// the shared person kit, posed from real photos (the table, sitting up in bed, the sofa, the counter, walking, the doctor).
// Camera: the «طب إزاي؟» move — still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back out.
var Z = PC, P = PERSON;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .6 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function blinkE(t, seed, open) { var p = ((t + (seed || 0)) % 3.9) / 3.9, b = p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; return (open == null ? 1 : open) * (1 - b); }
function br(t, seed) { return (Math.sin(t * 1.6 + (seed || 0)) + 1) / 2; }
function box(x, y, w, h, inner, k, cap) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "bx" + Math.round(x) + "_" + Math.round(y);
  return G('translate(' + f(x + w / 2) + ' ' + f(y + h / 2) + ') scale(' + f(k) + ') translate(' + f(-w / 2) + ' ' + f(-h / 2) + ')', '<clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>' + (cap ? T(cap, w / 2, -10, 18, INK, 800) : "")); }
function uparrow(x, y, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; return G("", Z.line([[x, y + 40], [x, y + 6]], col, 5) + '<path d="M' + (x - 12) + ' ' + (y + 14) + ' L' + x + ' ' + (y - 6) + ' L' + (x + 12) + ' ' + (y + 14) + ' Z" fill="' + col + '"/>', k); }

// ── the people scenes (poses from real photos) ──
function dinner(t, o) { o = o || {}; var fl = 760, s = 1.05, top = fl - 172 * s, hy = fl - 118 * s, mx = 190, wx = 450, b = Math.sin(t * 2.2);
  var m = P.front({ x: mx, y: hy, s: s, legs: "sit", outfit: "casual", breath: br(t), head: { turn: .15, nod: .15 + .05 * b }, face: { mouth: "smile", look: [.2, .4], eyes: blinkE(t, 0) },
    arms: [{ to: [mx - 30, top - 6 - 6 * Math.max(0, b)], hand: "fist", bend: 1, rot: 20 }, { to: [mx + 34, top - 4], hand: "relaxed", bend: -1, rot: 160 }] });
  var gh = P.front({ x: wx, y: hy, s: s, legs: "sit", outfit: { base: "woman" } }).joints.head, sad = o.sad == null ? 1 : o.sad;
  var w = P.front({ x: wx, y: hy, s: s, legs: "sit", outfit: { base: "woman" }, breath: br(t, 1), head: { turn: -.15, tilt: 6, nod: .2 }, face: { brows: sad > .5 ? "worried" : "neutral", mouth: sad > .5 ? "frown" : "neutral", look: [-.2, .6], eyes: blinkE(t, 1.3, .8) },
    arms: [{ to: [gh[0] - 6, gh[1] + 52], hand: "fist", bend: 1, rot: -80, front: true }, { to: [wx + 36, top - 4], hand: "relaxed", bend: -1, rot: 160 }] });
  return Z.chair(mx, fl, s) + Z.chair(wx, fl, s) + m.svg + w.svg + Z.tableFront(70, fl, 500, s) + Z.plate(mx, top + 14, 1.15, 1) + Z.plate(wx, top + 14, 1.15, 1);
}
function bedTired(t, o) { o = o || {}; var fl = 740, s = 1.1, cx = 300, hy = fl - 150 * s;
  var ob = { x: cx, y: hy, s: s, legs: "sit", slump: .45, outfit: { base: "woman", colors: { shirt: "#a9c3dc", shirtD: "#7f9bb6" } }, breath: br(t), head: { tilt: 8 + 2 * Math.sin(t * .9), turn: .2, nod: .1 }, face: { eyes: blinkE(t, 0, .3), brows: "worried", mouth: o.yawn && (t % 4) < 1.4 ? "yawn" : "frown", tired: true } };
  var gh = P.front(ob).joints.head; ob.arms = [{ to: [cx - 40 * s, hy + 6 * s], hand: "relaxed", bend: 1, rot: 70 }, { to: [gh[0] + 23 * s, gh[1] - 13 * s], bend: 1, hand: "flat", front: true, rot: -168, palm: true }];
  var p = P.front(ob), g = "";
  g += Z.solid(Z.rectP(70, fl - 430 * s, 460, 250 * s, 18), "#c9a98a", 2.2, "pcs") + [1, 2, 3].map(function (i) { return Z.line([[90, fl - 430 * s + i * 60 * s], [510, fl - 430 * s + i * 60 * s]], "#a88a6c", 2); }).join("");
  g += Z.solid(Z.ell(190, fl - 205 * s, 90, 40, 20, -8, .06, 2), "#f6f2ea", 2, "pcs") + Z.solid(Z.ell(410, fl - 205 * s, 90, 40, 20, 8, .06, 3), "#f6f2ea", 2, "pcs");
  var bl = Z.solid([[40, fl - 160 * s], [170, fl - 175 * s], [300, fl - 165 * s], [440, fl - 178 * s], [560, fl - 160 * s], [575, fl - 20], [25, fl - 20]], "#f3efe6", 2.4, "pcs") + Z.line([[200, fl - 150 * s], [260, fl - 60]], "#d9d1c0", 2) + Z.line([[380, fl - 150 * s], [420, fl - 70]], "#d9d1c0", 2);
  return g + p.svg + bl + '<rect x="540" y="' + (fl - 175) + '" width="100" height="175" fill="#8a6040" stroke="#2a2016" stroke-width="2"/>' + Z.clock(590, fl - 218, 1.3, 8, 0);
}
function sofa(t, hold) { var fl = 740, s = 1.0, y = fl - 114 * s, wx = 395, mx = 255, h = clamp(hold || 0);
  var wo = { x: wx, y: y, s: s, legs: "sit", slump: .5, outfit: { base: "woman" }, breath: br(t, 2), head: { tilt: 8, turn: -.25, nod: .2 - .1 * h }, face: { eyes: blinkE(t, 2, .55), brows: "worried", mouth: h > .8 ? "neutral" : "frown", look: [-.2 - .4 * h, .6 - .4 * h] } };
  var gh = P.front(wo).joints.head; wo.arms = [{ to: [wx - 24, y + 10], hand: "relaxed", bend: 1, rot: 20 }, { to: [gh[0] + 23, gh[1] - 13], bend: 1, hand: "flat", front: true, rot: -168, palm: true }];
  var tg = [lerp(mx + 34, wx - 30, h), lerp(y + 6, y + 4, h)];
  var man = P.front({ x: mx, y: y, s: s, legs: "sit", outfit: "casual", breath: br(t), head: { tilt: 8, turn: .45 }, face: { brows: "worried", mouth: "smile", look: [.8, .3], eyes: blinkE(t, .7) },
    arms: [{ to: [mx - 34, y + 6], hand: "relaxed", bend: 1, rot: 80 }, { to: tg, hand: "relaxed", bend: -1, front: true, rot: lerp(100, 10, h) }] });
  return P.sofaFront(320, fl, 470, s) + P.front(wo).svg + man.svg;
}
function cook(t) { var fl = 760, s = 1.0, top = fl - 190 * s, hy = fl - 208 * s, c = Math.max(0, Math.sin(t * 6)) * 10;
  var m = P.front({ x: 210, y: hy, s: s, legs: "stand", outfit: { base: "casual" }, breath: br(t), head: { turn: .2, nod: .25 }, face: { mouth: "smile", look: [.1, .7], eyes: blinkE(t, .3) }, arms: [{ to: [180, top - 4], hand: "fist", bend: 1, rot: 10 }, { to: [242, top - 6 - c], hand: "fist", bend: -1, rot: 170 }] });
  var w = P.front({ x: 430, y: hy, s: s, legs: "stand", outfit: { base: "woman" }, breath: br(t, 1), head: { turn: -.3, nod: .1, tilt: 3 * Math.sin(t) }, face: { mouth: "smile", look: [-.6, .3], eyes: blinkE(t, 1.7) }, arms: [{ to: [398, top - 6], hand: "relaxed", bend: 1, rot: 20 }, { to: [462, top - 6], hand: "relaxed", bend: -1, rot: 160 }] });
  var knife = Z.line([[246, top - 8 - c], [262, top - 20 - c]], "#3a2a20", 6) + Z.line([[262, top - 20 - c], [300, top - 12 - c]], "#d5dadd", 6);
  return m.svg + knife + w.svg + Z.counter(60, fl, 520, s);
}
// walking: a gait cycle from real side-view photos (heel strike with a straight front leg, toe-off with a soft knee, the swing
// knee bending most mid-swing, the arms swinging against the legs)
function gaitLeg(p) { p = ((p % 6.283) + 6.283) % 6.283; if (p < Math.PI) { var k = p / Math.PI; return { hip: lerp(18, -15, k), knee: 3 + 10 * k * k, ankle: lerp(-10, 22, k * k) }; }
  var u = (p - Math.PI) / Math.PI; return { hip: lerp(-15, 18, ease(u)), knee: 14 + 46 * Math.sin(u * Math.PI) * (1 - .3 * u), ankle: lerp(22, -10, u) }; }
function gait(ph) { var a = gaitLeg(ph), b = gaitLeg(ph + Math.PI); return { legs: [a, b], arms: [{ sh: -.85 * a.hip, el: 12 + .3 * Math.max(0, -a.hip), hand: "relaxed" }, { sh: -.85 * b.hip, el: 12 + .3 * Math.max(0, -b.hip), hand: "relaxed" }] }; }
function walkers(t, u) { var fl = 720, ph = t * 3.4, dx = 30 * u;
  function wk(x, out, g, face) { var o = Object.assign({ x: x, s: 1, dir: 1, lean: 2, outfit: out, breath: .5, head: { tilt: -2 }, face: face }, g); o.y = P.sideHipY(o, fl); return P.side(o).svg; }
  var trees = ""; for (var i = 0; i < 5; i++) { var tx = ((i * 190 - t * 40) % 950 + 950) % 950 - 120; trees += Z.solid(Z.ell(tx, fl - 250, 60, 70, 18, 0, .2, i), "#8f9a62", 2, "pcs") + '<rect x="' + (tx - 8) + '" y="' + (fl - 190) + '" width="16" height="190" fill="#8a6040" stroke="#2a2016" stroke-width="2"/>'; }
  var tiles = ""; for (var j = 0; j < 9; j++) { var px = ((j * 90 - t * 40) % 810 + 810) % 810 - 80; tiles += Z.line([[px, fl + 4], [px - 30, fl + 90]], "#bfb294", 2); }
  return trees + '<rect x="-20" y="' + (fl + 2) + '" width="680" height="120" fill="#d8cdb3"/>' + tiles + Z.line([[-20, fl + 2], [660, fl + 2]], INK, 2) +
    wk(230 + dx, { base: "woman" }, gait(ph + 2.2), { mouth: "smile", eyes: blinkE(t, .4) }) + wk(400 + dx, { base: "home", colors: { shirt: "#c9a77c", shirtD: "#a5845c", pants: "#4b5a6e", pantsD: "#38445a" }, feet: "shoes" }, gait(ph), { mouth: "smile", eyes: blinkE(t, 1.1) });
}
function doctor(t) { var fl = 760, s = .95, y = fl - 114 * s, dx = 500, pt = Math.sin(t * 1.5) * 6;
  var doc = P.front({ x: dx, y: fl - 208 * s, s: s, legs: "stand", outfit: { base: "doctor", tie: false, hair: "long", fem: true }, breath: br(t), head: { turn: -.35 }, face: { mouth: "smile", look: [-.6, -.2], eyes: blinkE(t, .5) }, arms: [{ to: [360 + pt, fl - 470 + pt], hand: "point", straight: true, front: true }, { to: [dx + 46 * s, fl - 200 * s], hand: "relaxed", bend: 1, rot: 95 }] });
  var w = P.front({ x: 150, y: y, s: s, legs: "sit", outfit: { base: "woman" }, breath: br(t, 1), head: { turn: .3 }, face: { look: [.6, -.3], eyes: blinkE(t, 1.4) }, arms: [{ to: [130, y + 8], hand: "relaxed", bend: 1, rot: 60 }, { to: [172, y + 8], hand: "relaxed", bend: -1, rot: 120 }] }),
      m = P.front({ x: 300, y: y, s: s, legs: "sit", outfit: "casual", breath: br(t, 2), head: { turn: .4 }, face: { look: [.6, -.4], eyes: blinkE(t, 2.2) }, arms: [{ to: [268, y + 8], hand: "relaxed", bend: 1, rot: 60 }, { to: [330, y + 8], hand: "relaxed", bend: -1, rot: 120 }] });
  return Z.screen(320, 170, .95, Z.usFan(320, 160, .9, t)) + Z.chair(150, fl, s) + Z.chair(300, fl, s) + Z.chairFront(150, fl, s) + Z.chairFront(300, fl, s) + w.svg + m.svg + doc.svg;
}
// her face close up: acne, chin hair, the thinning hair in an inset
var FS = 4.4;
function faceClose(t, o) { o = o || {}; var s = FS, p = P.front({ x: 320, y: 300 + 166 * s, s: s, outfit: { base: "woman" }, legs: "stand", breath: br(t), head: { tilt: 2 * Math.sin(t * .8) }, face: { brows: "worried", mouth: o.mouth || "frown", look: [0, .3], eyes: blinkE(t, 0, o.eyes || 1) } }), h = p.joints.head, u = s, g = p.svg;
  var ac = clamp(o.acne || 0), ch = clamp(o.chin || 0);
  [[-.42, .1], [-.35, .28], [-.5, .3], [.4, .14], [.33, .3], [.48, .25], [-.2, .52], [.18, .5], [.02, .62]].forEach(function (q2, i) { if (i / 9 > ac) return; var x = h[0] + q2[0] * 37 * u, y = h[1] + q2[1] * 52 * u; g += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(6 + 4 * Z.rnd(i)) + '" fill="#d0675c" opacity=".85"/><circle cx="' + f(x - 2) + '" cy="' + f(y - 2) + '" r="2.4" fill="#f7d8c4"/>'; });
  for (var i = 0; i < 22; i++) { if (i / 22 > ch) break; var x = h[0] + (-.25 + .5 * Z.rnd(i + 30)) * 37 * u, y = h[1] + (.44 + .08 * Z.rnd(i + 40)) * 52 * u; g += Z.line([[x, y], [x + 4 - 8 * Z.rnd(i), y + 10], [x + 6 - 12 * Z.rnd(i + 2), y + 20]], "#2f2219", 2.8); }
  return { svg: g, h: h };
}
function scalp(k, t) { var sc = '<rect width="190" height="170" fill="#f0cdb5"/>'; for (var j = 0; j < 40; j++) { var hx = 20 + 150 * Z.rnd(j + 60), thin = hx > 60 && hx < 130; if (thin && j % 3) continue; var sw = 3 * Math.sin(t * 1.2 + j);
  sc += Z.line([[hx, 160], [hx + 6 - 12 * Z.rnd(j) + sw * .5, 90], [hx + 10 - 20 * Z.rnd(j + 1) + sw, 20]], "#3b2519", thin ? 1.2 : 3); } return box(18, 70, 190, 170, sc, k, "شعر الراس بيخف"); }
function necklace(t) { var g = "", n = 13; for (var i = 0; i < n; i++) { var u = i / (n - 1), x = 20 + 150 * u, y = 40 + 70 * Math.sin(u * Math.PI) + 2 * Math.sin(t * 1.5 + i); g += Z.solid(Z.ell(x, y, 9, 9, 14), "#f4f1ea", 1.6, "pcs") + '<circle cx="' + f(x - 3) + '" cy="' + f(y - 3) + '" r="2.4" fill="#fff"/>'; }
  return Z.line([[20, 40], [95, 112], [170, 40]], "#b8a98a", 1.4) + g; }
function tenWomen(t, k) { var g = ""; for (var i = 0; i < 10; i++) { var x = 70 + (i % 5) * 125, y = 360 + Math.floor(i / 5) * 290, hi = i === 7;
  var p = P.front({ x: x, y: y, s: .42, legs: "stand", outfit: hi ? { base: "woman", colors: { shirt: "#bd552f", shirtD: "#93401f" } } : { base: "woman", colors: { shirt: "#cfc4ae", shirtD: "#a99d86", pants: "#9a9587", pantsD: "#7f7a6d" } }, breath: br(t, i), face: { eyes: blinkE(t, i), mouth: hi ? "neutral" : "smile" } });
  g += (hi ? '<circle cx="' + x + '" cy="' + (y - 40) + '" r="' + f(95 * pop(k)) + '" fill="#f2b23a" opacity=".22"/>' : "") + G("", p.svg, hi ? 1 : .8); } return g; }

// ── shots ──
var UT = [320, 300, .98], OVC = [330, 400, 1.55];
function uterus(t, o) { return Z.uterusFront(UT[0], UT[1], UT[2], o); }
// 4 · «اسمها تكيّس المبايض» — the uterus, tubes and ovaries; fly to the ovary; one woman in ten
shot(4, still(320, 393, 1), function (u, d, t) { return pp() + uterus(t, { hi: "ovary" }) + label(552, 382, 520, 560, "المبيض", ORANGE, at(u, .3, .5), 26) + label(88, 382, 130, 560, "المبيض", ORANGE, at(u, .6, .5), 26) + label(320, 420, 320, 690, "الرحم", OLIVE, at(u, 1.0, .5), 24); }, { tr: "fade" });
shot([4, 1], fly([320, 393, 1], [552, 382, 1.9], 1.8), function (u, d, t) { return pp() + uterus(t, { hi: "ovary" }) + label(552, 382, 520, 470, "المبيض", ORANGE, 1, 22); });
shot([4, 2], still(320, 393, 1), function (u, d, t) { return pp() + tenWomen(t, at(u, .3, .6)) + chip("1 من كل 10", 320, 80, ORANGE, at(u, .2, .4), 26); }, { tr: "out" });
// 5 · «طب إيه اللي بيحصل جوه؟» — into the ovary
shot(5, fly([552, 382, 1.2], [552, 382, 2.4], 1.6), function (u, d, t) { return pp() + uterus(t, { hi: "ovary" }) + q(150, 220, at(u, .3, .3)); }, { tr: "in" });
// 6 · a healthy month: one follicle grows, ripens and leaves
shot(6, still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(OVC[0], OVC[1], OVC[2], { dom: .25 }) + label(330, 270, 420, 130, "المبيض من جوه", OLIVE, at(u, .3, .5), 24); }, { tr: "in" });
shot([6, 1], camPath([320, 393, 1], [[.2, 1.8, [250, 410, 1.5]]]), function (u, d, t) { return pp() + Z.ovaryCut(OVC[0], OVC[1], OVC[2], { dom: .25 + .7 * at(u, 0, d) }) + label(220, 410, 150, 640, "بويضة بتكبر", ORANGE, at(u, .6, .5), 24); });
shot([6, 2], fly([250, 410, 1.5], [320, 393, 1], 1.8), function (u, d, t) { var k = at(u, .2, d); return pp() + Z.ovaryCut(370, 430, 1.3, { dom: 1, ovulate: k }) + label(205, 318, 170, 150, "البويضة خرجت", ORANGE, at(u, d - .4, .4), 24); });
// 7 · but here the hormones get mixed up: many start, all stop halfway
shot(7, still(320, 393, 1), function (u, d, t) { var k = at(u, .2, 1.6); return pp() + Z.ovaryCut(320, 400, lerp(1.55, 1.3, k), { pcos: k, stop: .2 }) + chip("الهرمونات", 320, 110, BLUE, at(u, .2, .3)); }, { tr: "fade" });
shot([7, 1], still(320, 400, 1), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1, stop: .2 + .8 * at(u, 0, d) }); });
shot([7, 2], fly([320, 400, 1], [200, 340, 1.6], 1.8), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1, stop: 1 }) + label(180, 330, 150, 160, "وقفت في نص الطريق", ORANGE, at(u, .8, .5), 22); });
// 8 · lined up in the ovary… like a string of pearls (and how it looks on a scan)
shot(8, fly([200, 340, 1.6], [320, 400, 1], 1.8), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1, stop: 1 }) + box(430, 600, 190, 160, Z.usFan(95, 60, 1, t), at(u, 1.2, .5), "شكلها في السونار"); });
shot([8, 1], still(320, 400, 1), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1, stop: 1 }) + box(430, 600, 190, 160, Z.usFan(95, 60, 1, t), 1, "شكلها في السونار") + box(22, 600, 190, 160, necklace(t), at(u, .1, .5), "عقد لولي"); });
// 9 · the ovary makes too many male hormones
shot(9, camPath([320, 393, 1], [[.6, 1.8, [320, 330, 1.25]]]), function (u, d, t) { return pp() + Z.ovaryCut(320, 500, 1.2, { pcos: 1, andro: at(u, .1, 1) }) + G("", Z.testo(300, 170, 1.5, 0), at(u, .6, .6)) + chip("هرمونات ذكورة", 320, 300, ORANGE, at(u, 1.0, .4)); }, { tr: "fade" });
shot([9, 1], still(320, 330, 1.25), function (u, d, t) { return pp() + Z.ovaryCut(320, 500, 1.2, { pcos: 1, andro: 1 }) + Z.testo(300, 170, 1.5, 0) + chip("تستوستيرون", 320, 300, ORANGE, 1) + uparrow(500, 140, ORANGE, at(u, .1, .4)) + uparrow(540, 160, ORANGE, at(u, .3, .4)); });
// 10 · «طب والوزن ماله؟» — back at the table
shot(10, still(320, 430, 1.05), function (u, d, t) { return pp() + dinner(t) + q(540, 260, at(u, .2, .3)); }, { tr: "out" });
// 11 · insulin resistance: insulin knocks on the cell's door, and nobody answers
shot(11, still(320, 393, 1), function (u, d, t) { return pp() + Z.cellWall(320, 380, 1, { knock: at(u, .1, .8), open: at(u, 1.0, .8) }) + chip("الطبيعي: الباب يفتح", 320, 680, OLIVE, at(u, .5, .4), 20) + label(210, 270, 120, 120, "الإنسولين", ORANGE, at(u, .4, .5), 22) + label(420, 410, 520, 120, "باب السكر", OLIVE, at(u, .8, .5), 22); }, { tr: "in" });
shot([11, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.cellWall(320, 380, 1, { knock: 1, resist: true }) + chip("مقاومة الإنسولين", 320, 680, BLUE, at(u, .1, .4), 22); });
shot([11, 2], fly([320, 393, 1], [420, 360, 1.5], 1.8), function (u, d, t) { return pp() + Z.cellWall(320, 380, 1, { knock: 1, resist: true }) + chip("الباب مقفول", 420, 470, ORANGE, at(u, .6, .4), 20) + cross(420, 380, .8, at(u, 1.0, .5)); });
// 12 · so the body pumps more insulin… it stores fat and raises male hormones
shot(12, fly([420, 360, 1.5], [320, 393, 1], 1.8), function (u, d, t) { return pp() + Z.cellWall(320, 380, 1, { knock: 1, resist: true }) + chip("إنسولين أكتر", 320, 110, ORANGE, at(u, .4, .4)); });
shot([12, 1], camPath([320, 393, 1], [[.3, 1.8, [320, 360, 1.3]]]), function (u, d, t) { return pp() + Z.fatCells(320, 360, 1, { fill: .5 + .45 * at(u, 0, d) }) + label(320, 360, 450, 690, "خلية دهون بتتملي", ORANGE, at(u, .5, .5), 22); }, { tr: "fade" });
shot([12, 2], still(320, 330, 1.25), function (u, d, t) { return pp() + Z.ovaryCut(320, 500, 1.2, { pcos: 1, andro: 1 }) + Z.testo(300, 170, 1.5, 0) + uparrow(500, 140, ORANGE, at(u, .1, .4)) + chip("هرمونات ذكورة أكتر", 320, 300, ORANGE, at(u, .2, .4), 20); }, { tr: "fade" });
// 13 · the cliffhanger: this is where what you see every day begins
shot(13, holdFly([320, 393, 1], [450, 300, 1.6], .6, 1.8), function (u, d, t) { return pp() + dinner(t); }, { tr: "out" });
// 14–15 · the link-in-bio hook over the table scene, then back
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(dinner(t), u, { phase: "in" }); });
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(dinner(t), u, { phase: "out" }); });
// 16 · «طب ليه بتصحى تعبانة؟» — sugar up and down, energy crashes like a phone
shot(16, still(320, 393, 1), function (u, d, t) { return pp() + bedTired(t) + Z.battery(520, 130, .75, lerp(.4, .12, at(u, .2, 1))) + q(130, 220, at(u, .2, .3)); }, { tr: "fade" });
shot([16, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.sugarChart(40, 150, 560, 320, at(u, 0, d)) + T("السكر في الدم", 60, 136, 22, ORANGE, 800, "start"); }, { tr: "fade" });
shot([16, 2], fly([320, 393, 1], [520, 420, 1.5], 1.8), function (u, d, t) { return pp() + Z.sugarChart(40, 150, 560, 320, 1) + T("السكر في الدم", 60, 136, 22, ORANGE, 800, "start") + chip("هبوط", 520, 520, BLUE, at(u, 1.0, .4)); });
shot([16, 3], still(320, 393, 1), function (u, d, t) { var lv = lerp(.9, .12, at(u, .3, d - .6)); return pp() + Z.battery(320, 380, 1.6, lv) + chip("طاقتها", 320, 620, ORANGE, at(u, .1, .4)); }, { tr: "fade" });
// 17 · acne, chin hair, hair loss
shot(17, still(320, 393, 1), function (u, d, t) { var F = faceClose(t, { acne: at(u, .2, 1.4) }); return pp() + F.svg + label(F.h[0] + .48 * 37 * FS, F.h[1] + .25 * 52 * FS, 560, 430, "حبوب", ORANGE, at(u, 1.0, .5), 24); }, { tr: "fade" });
shot([17, 1], camPath([320, 393, 1], [[.1, 1.8, [320, 480, 1.4]]]), function (u, d, t) { var F = faceClose(t, { acne: 1, chin: at(u, .4, 1) }); return pp() + F.svg + label(F.h[0] - .1 * 37 * FS, F.h[1] + .5 * 52 * FS, 200, 600, "شعر في الدقن", OLIVE, at(u, 1.2, .5), 22); });
shot([17, 2], fly([320, 480, 1.4], [320, 393, 1], 1.8), function (u, d, t) { var F = faceClose(t, { acne: 1, chin: 1 }); return pp() + F.svg + scalp(at(u, 1.9, .5), t); });
// 18 · never joke about it… it hurts her more than you think
shot(18, still(320, 393, 1), function (u, d, t) { var F = faceClose(t, { acne: 1, chin: 1, eyes: .7 }); return pp() + F.svg + chip("ههههه", 520, 120, MUTE, at(u, .1, .3), 26) + cross(520, 120, 1, at(u, .5, .5)); });
shot([18, 1], holdFly([320, 393, 1], [320, 330, 1.5], .2, 1.8), function (u, d, t) { var F = faceClose(t, { acne: 1, chin: 1, eyes: .45 }), tr = at(u, .6, 1.2), tx = F.h[0] - .2 * 37 * FS, ty = F.h[1] + .02 * 52 * FS + 60 * tr;
  return pp() + F.svg + G("", '<path d="M' + f(tx) + ' ' + f(ty - 14) + ' Q' + f(tx + 9) + ' ' + f(ty) + ' ' + f(tx) + ' ' + f(ty + 6) + ' Q' + f(tx - 9) + ' ' + f(ty) + ' ' + f(tx) + ' ' + f(ty - 14) + ' Z" fill="#cfe2e8" stroke="' + BLUE + '" stroke-width="1.6"/>', clamp(tr * 4)); });
// 19 · her mood: anxiety and depression are far more common… patience beats advice
shot(19, still(320, 430, 1.05), function (u, d, t) { return pp() + sofa(t, 0) + q(540, 230, at(u, .1, .3)); }, { tr: "fade" });
shot([19, 1], still(320, 430, 1.05), function (u, d, t) { return pp() + sofa(t, 0) + chip("قلق", 190, 160, BLUE, at(u, .1, .4), 26) + chip("اكتئاب", 450, 160, BLUE, at(u, .5, .4), 26); });
shot([19, 2], holdFly([320, 430, 1.05], [330, 560, 1.5], 1.2, 1.8), function (u, d, t) { return pp() + sofa(t, at(u, .1, 1.0)) + chip("الصبر أنفع من النصيحة", 320, 110, OLIVE, at(u, .3, .4), 22); });
// 20 · the myth: PCOS means no children… no
shot(20, still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1 }) + chip("مفيش خلفة؟", 320, 120, MUTE, at(u, .3, .4), 26); }, { tr: "fade" });
shot([20, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1 }) + chip("مفيش خلفة؟", 320, 120, MUTE, 1, 26); });
shot([20, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1 }) + chip("مفيش خلفة؟", 320, 120, MUTE, 1, 26) + cross(320, 120, 1.3, at(u, 0, .4)) + chip("لأ", 320, 690, ORANGE, at(u, .1, .3), 40); });
// 21 · it may take longer… many conceive, especially with the right treatment… pressure only adds stress
shot(21, still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(330, 360, 1.15, { pcos: .35, dom: .3 + .3 * at(u, 0, d) }) + Z.clock(320, 680, 1.4, (t * 2) % 12, (t * 24) % 60) + chip("وقت أطول", 470, 680, MUTE, at(u, .3, .4)); }, { tr: "fade" });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(330, 280, 1.15, { pcos: .35, dom: 1, ovulate: .6 + .3 * at(u, 0, d) }) + Z.pregTest(320, 620, 1.35, at(u, .6, .2) > .5 ? 2 : 1, -8) + label(300, 618, 140, 720, "خطين", ORANGE, at(u, .9, .5), 22); });
shot([21, 2], holdFly([320, 393, 1], [330, 300, 1.3], .3, 1.8), function (u, d, t) { return pp() + Z.ovaryCut(330, 280, 1.15, { pcos: .35, dom: 1, ovulate: .9 }) + Z.pregTest(320, 620, 1.35, 2, -8) + chip("مع العلاج الصح", 330, 110, OLIVE, at(u, .2, .4)); });
shot([21, 3], still(320, 430, 1.05), function (u, d, t) { return pp() + sofa(t, 0) + chip("ضغط = توتر", 320, 130, ORANGE, at(u, .1, .4), 26); }, { tr: "fade" });
// 22 · so what do you do? eat together… walk together… go with her to the (woman) doctor
shot(22, still(320, 430, 1.05), function (u, d, t) { return pp() + sofa(t, 1) + q(540, 230, at(u, .1, .3)); }, { tr: "fade" });
shot([22, 1], camPath([320, 393, 1], [[.3, 1.8, [320, 520, 1.25]]]), function (u, d, t) { return pp() + cook(t) + chip("أكل متوازن", 320, 110, OLIVE, at(u, .2, .4)); }, { tr: "fade" });
shot([22, 2], still(320, 470, 1.1), function (u, d, t) { return pp() + walkers(t, u) + chip("مشي سوا", 320, 175, OLIVE, at(u, .2, .4)); }, { tr: "fade" });
shot([22, 3], holdFly([320, 393, 1], [320, 300, 1.2], .8, 1.8), function (u, d, t) { return pp() + doctor(t) + chip("الدكتورة", 120, 80, OLIVE, at(u, .3, .4)); }, { tr: "fade" });
// 23 · bottom line: hormones and insulin, not laziness… not her fault… she needs you beside her
var RECAP = [["هرمونات وإنسولين", BLUE], ["مش كسل", ORANGE], ["مش ذنبها", ORANGE], ["محتاجاك جنبها", OLIVE]];
function recap(n, u) { var s = ""; for (var i = 0; i < n; i++) s += chip(RECAP[i][0], 320, 150 + i * 58, RECAP[i][1], i === n - 1 ? at(u, .1, .4) : 1, 22); return s; }
shot(23, still(320, 470, 1.05), function (u, d, t) { return pp() + sofa(t, 1); }, { tr: "fade" });
shot([23, 1], still(320, 470, 1.05), function (u, d, t) { return pp() + sofa(t, 1) + recap(2, u); });
shot([23, 2], still(320, 470, 1.05), function (u, d, t) { return pp() + sofa(t, 1) + recap(3, u); });
shot([23, 3], holdFly([320, 470, 1.05], [330, 560, 1.4], .5, 1.8), function (u, d, t) { return pp() + sofa(t, 1) + recap(4, u); });
// 24 · the oddest: the "cysts" are not cysts — they are eggs that stopped halfway
shot(24, still(320, 393, 1), function (u, d, t) { return pp() + Z.ovaryCut(320, 400, 1.3, { pcos: 1 }) + q(540, 200, at(u, .1, .3)); }, { tr: "fade" });
shot([24, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.cystVsFollicle(320, 380, 1.15) + chip("كيس حقيقي", 170, 180, MUTE, at(u, .1, .4)) + lab2(170, 420, 170, 640, "مية بس", BLUE, at(u, .5, .5)) + cross(170, 380, 1.1, at(u, 1.4, .5)); }, { tr: "fade" });
shot([24, 2], fly([320, 393, 1], [470, 380, 1.5], 1.8), function (u, d, t) { return pp() + Z.cystVsFollicle(320, 380, 1.15) + chip("كيس حقيقي", 170, 180, MUTE, 1) + cross(170, 380, 1.1, 1) + chip("بويضة وقفت", 470, 210, ORANGE, at(u, .4, .4)) + lab2(438, 420, 470, 560, "جواه بويضة", ORANGE, at(u, .9, .5)) + check(560, 300, .7, at(u, 1.4, .5), OLIVE); });
function lab2(px, py, lx, ly, txt, col, k) { return label(px, py, lx, ly, txt, col, k, 22); }

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS;
  if (li === 0) s += G('translate(-16 -110) scale(1)', dinner(t)) + G('translate(-16 -110)', chip("نفس الطبق", 320, 330, OLIVE, 1, 22) + uparrow(540, 360, ORANGE, 1));
  else if (li === 1) s += G('translate(-16 -110)', bedTired(t, { yawn: true }) + Z.battery(520, 300, .75, .12));
  else s += G('translate(-16 -110)', bedTired(t) + chip("كسلانة؟", 470, 330, MUTE, 1, 26) + cross(470, 330, 1.1, clamp((t - LN[2].start - .6) / .4)));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.ovaryCut(90, 110, .3, { pcos: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.ovaryCut(130, 140, .5, { pcos: 1 }) + Z.testo(300, 150, .9, 0) + Z.cellWall(490, 170, .3, { knock: 1, resist: true }) +
    callout("1", 40, 50, ease(u / .3)) + callout("2", 270, 50, ease(u / .3 - .5)) + callout("3", 420, 50, ease(u / .3 - 1));
};
