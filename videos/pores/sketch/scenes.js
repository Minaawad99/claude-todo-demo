window.CHUNKS = [[0.0, 0.525], [0.0], [0.0, 0.5556], [0.0, 0.4194], [0.0], [0.0, 0.3582, 0.6269], [0.0, 0.5122], [0.0, 0.425], [0.0, 0.5128], [0.0, 0.4789, 0.6479], [0.0, 0.7885], [0.0, 0.5079], [0.0, 0.4062], [0.0, 0.2388, 0.6418], [0.0, 0.375], [0.0, 0.2024, 0.631, 0.7857], [0.0], [0.0, 0.2118, 0.5059, 0.6941], [0.0, 0.4386, 0.6667], [0.0, 0.3846], [0.0, 0.3696, 0.9348], [0.0, 0.3231, 0.5692], [0.0, 0.2143, 0.4, 0.7286], [0.0, 0.3857, 0.6286], [0.0, 0.2571, 0.6286], [0.0], [0.0, 0.6304]];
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

// ── «المسام» — shots. Drawings in draw.js (PO.*, traced from real anatomy pictures and macro photos, see ../refs/SOURCES.md),
// the woman from the shared person kit, the link-in-bio hook from the shared link-hook kit. Camera: the «طب إزاي؟» move —
// dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back out. The life is in the
// drawing: oil drops rise up the canal, steam drifts, the hair sways, ice melts, molecules sink in.
var Z = PO, POC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var PC = [285, 300, .9];                                    // the pore section: opening at (285,300), gland ~(345,426), bulb ~(285,600)
function pore(o) { return Z.poreCut(PC[0], PC[1], PC[2], o || {}); }
var OPEN = [285, 330, 2.0], GLAND = [330, 420, 1.7], CANAL = [285, 420, 1.45];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function measure(x0, x1, y, k) { k = clamp(k); if (k <= 0) return ""; return G("", '<path d="M' + x0 + ' ' + (y + 14) + ' V' + (y - 14) + ' M' + x1 + ' ' + (y + 14) + ' V' + (y - 14) + ' M' + x0 + ' ' + y + ' H' + x1 + '" stroke="' + ORANGE + '" stroke-width="3"/>', k); }
// the woman with the ice cube on her cheek (stand-in for the user's real clip on the hook card)
function womanIce(cx, headY, s, face, t) {
  var o = { x: cx, y: 0, s: s, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.6), face: face };
  var j = PERSON.front(o).joints; o.y = headY - j.head[1];
  var rub = Math.sin(t * 2.2) * 10; o.arms = [{}, { to: [cx + 155 * s / 4.2, headY + 270 * s / 4.2 + rub], hand: "relaxed", bend: 1 }];
  var P = PERSON.front(o), wr = P.joints.wr[1];
  return P.svg + Z.iceCube(wr[0] - 30 * s / 4.2, wr[1] - 165 * s / 4.2, .9 * s / 4.2, { rot: -14 });
}

// 4 · «طب المسام دي إيه أصلاً؟» — the skin macro, one pore picked out
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false }) + q(560, 160, at(u, .3, .3)); });
// 5 · an opening, a canal under it, an oil gland at its end: cut into the skin
shot(5, camPath([320, 393, 1], []), function (u, d, t) { return pp() + pore({ oil: .3 }) + label(285, 300, 140, 150, "فتحة", OLIVE, at(u, .2, .5), 26); }, { tr: "in" });
shot([5, 1], fly(W, CANAL, 1.8), function (u, d, t) { return pp() + pore({ oil: .3 }) + label(285, 300, 140, 150, "فتحة", OLIVE, 1, 26) + label(285, 470, 150, 520, "قناة", BLUE, at(u, .6, .5), 24); });
shot([5, 2], fly(CANAL, GLAND, 1.4), function (u, d, t) { return pp() + pore({ oil: .5, gland: at(u, .2, .6) }) + label(285, 470, 150, 520, "قناة", BLUE, 1, 24) + label(365, 425, 420, 330, "غدة الزيت", OLIVE, at(u, .4, .5), 22); });
// 6 · the oil rises to moisturise and protect
shot(6, fly(GLAND, [285, 360, 1.5], 1.8), function (u, d, t) { return pp() + pore({ oil: 1, gland: .6 }) + label(300, 330, 400, 230, "زيت", ORANGE, at(u, .3, .5), 24) + arrowUp(t); });
function arrowUp(t) { var k = .6 + .4 * Math.sin(t * 4); return G("", Z.arrow([235, 520], [235, 330], ORANGE, 4), k); }
shot([6, 1], still(285, 360, 1.5), function (u, d, t) { return pp() + pore({ oil: 1 }) + chip("يرطّب", 170, 200, BLUE, at(u, .1, .3)) + chip("يحمي", 400, 200, OLIVE, at(u, .5, .3)); });
// 7 · like a thin pipe carrying oil from below to the outside
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pipe(320, 420, 1.3) + chip("ماسورة", 320, 110, INK, at(u, .1, .3)); }, { tr: "out" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pipe(320, 420, 1.3) + chip("ماسورة", 320, 110, INK, 1) + Z.arrow([460, 600], [460, 260], ORANGE, 5) + chip("لبرة", 520, 220, ORANGE, at(u, .3, .3)); });
// 8 · «طب ليه المية السخنة بتحسسك إنها اتفتحت؟» — steam over the skin
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pore({ oil: .7, soft: 1 }) + chip("مية سخنة", 150, 110, ORANGE, at(u, .1, .3)) + q(540, 160, at(u, .5, .3)); }, { tr: "in" });
// 9 · steam softens the oil inside so it flows easier… but the opening stays the same
shot(9, fly(W, OPEN, 1.8), function (u, d, t) { return pp() + pore({ oil: 1, soft: 1 }) + chip("بخار", 285, 190, BLUE, at(u, .2, .3)); });
shot([9, 1], still(OPEN[0], OPEN[1], OPEN[2]), function (u, d, t) { return pp() + pore({ oil: 1, soft: 1 }) + label(290, 330, 360, 250, "زيت أطرى", ORANGE, at(u, .1, .5), 20); });
shot([9, 2], still(OPEN[0], OPEN[1], OPEN[2]), function (u, d, t) { return pp() + pore({ oil: 1, soft: 1 }) + measure(258, 312, 286, at(u, .1, .4)) + chip("زي ما هي", 285, 252, OLIVE, at(u, .4, .3), 16); });
// 10 · cold tightens the skin around it for a few minutes, then it's back
shot(10, fly(OPEN, W, 1.8), function (u, d, t) { var k = at(u, .2, .6); return pp() + pore({ oil: .3, cold: k > .5 }) + G("", Z.iceCube(470, 150, .8, { rot: -10 }), k); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { var back = at(u, .3, 1); return pp() + pore({ oil: .3 + .4 * back, cold: back < .5 }) + G("", Z.iceCube(470, 150, .8, { rot: -10 }), 1 - back) + chip("دقايق وترجع", 470, 120, OLIVE, at(u, .6, .3)); });
// 11 · the link-in-bio hook: the drawing blurs, the phone comes up, a finger taps the link
function hookScene(t) { return pore({ oil: .6 }); }
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(t), u, { phase: "in" }); });
// 12 · back to pores: «why do they look big?»
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(t), u, { phase: "out" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false, big: 1.3 }) + q(560, 160, at(u, .1, .3)); });
// 13 · more oil, dead skin cells with it: they clog the opening and stretch it
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pore({ oil: 1, gland: .8 }) + chip("زيت كتير", 150, 110, ORANGE, at(u, .1, .3)); }, { tr: "in" });
shot([13, 1], fly(W, [285, 340, 1.6], 1.8), function (u, d, t) { var k = at(u, .1, 1.4); return pp() + pore({ clog: k, oil: 1 }) + label(310, 360, 370, 230, "خلايا ميتة", MUTE, at(u, 1.2, .5), 20); });
shot([13, 2], still(285, 340, 1.6), function (u, d, t) { var k = at(u, 0, 1.4); return pp() + pore({ clog: 1, stretch: k }) + label(310, 360, 370, 230, "خلايا ميتة", MUTE, 1, 20) + chip("بتتمط", 285, 220, ORANGE, at(u, .4, .3), 18); });
// 14 · like a balloon: the more you fill it, the wider it gets
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { var k = .25 + .75 * at(u, .1, 1.3); return pp() + Z.balloon(320, 360, 1.2, k) + Z.G("", T("+", 140, 300, 90, ORANGE, 800), at(u, .1, .3)); }, { tr: "out" });
// 15 · sun and age weaken the collagen round the pore; the skin sags and the opening looks wider
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pore({ oil: .4 }) + Z.sun(560, 120, .8) + chip("السن", 100, 120, MUTE, at(u, .5, .3)); });
shot([15, 1], fly(W, [200, 480, 1.7], 1.8), function (u, d, t) { var a = at(u, 1.6, 1.6); return pp() + pore({ oil: .4, age: a }) + label(130, 450, 120, 610, "كولاجين", "#a86476", at(u, .8, .5), 22); });
shot([15, 2], fly([200, 480, 1.7], OPEN, 1.8), function (u, d, t) { return pp() + pore({ oil: .4, age: 1, stretch: at(u, .5, 1.2) * .8 }) + chip("بيرتخي", 140, 200, ORANGE, at(u, .3, .3)); });
shot([15, 3], still(OPEN[0], OPEN[1], OPEN[2]), function (u, d, t) { return pp() + pore({ oil: .4, age: 1, stretch: .8 }) + measure(252, 318, 286, at(u, .1, .4)) + chip("أوسع", 285, 250, ORANGE, at(u, .3, .3), 16); });
// 16 · «طب الحل إيه؟»
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pore({ clog: 1, stretch: .8 }) + chip("الحل", 320, 110, OLIVE, at(u, .05, .3), 30); }, { tr: "out" });
// 17 · twice a week, salicylic acid: it dissolves in oil, gets inside the pore and cleans it
function week(n, k) { var s = "", days = ["س", "ح", "ن", "ث", "ر", "خ", "ج"]; for (var i = 0; i < 7; i++) { var on = i === 1 || i === 4; s += G('translate(' + (110 + i * 70) + ' 690)', '<circle r="24" fill="' + (on && i <= n ? ORANGE : "#fbf8f1") + '" stroke="' + INK + '" stroke-width="2"/>' + T(days[i], 0, 8, 20, on && i <= n ? "#fff" : INK, 800)); } return G("", s, k); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dropper(320, 380, 1.3, { name: "BHA", pct: "2%" }) + week(Math.floor(u * 4), at(u, .1, .3)); }, { tr: "out" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dropper(320, 380, 1.3, { name: "BHA", pct: "2%" }) + chip("ساليسيليك أسيد", 320, 110, ORANGE, at(u, .1, .3)); });
shot([17, 2], fly([285, 360, 1.1], [285, 340, 1.6], 1.8), function (u, d, t) { return pp() + pore({ clog: 1, stretch: .8, acid: at(u, .1, .5) }) + label(270, 290, 200, 200, "بيدوب في الزيت", ORANGE, at(u, .6, .5), 20); }, { tr: "in" });
shot([17, 3], still(285, 340, 1.6), function (u, d, t) { var k = at(u, .1, 1.6); return pp() + pore({ clog: 1 - k, stretch: .8 - .4 * k, acid: 1 - k * .7, oil: .4 * k }) + check(380, 260, .8, at(u, 1.2, .5), OLIVE); });
// 18 · niacinamide, over time, cuts the oil and makes pores look smaller
shot(18, fly([285, 340, 1.6], W, 1.8), function (u, d, t) { return pp() + Z.dropper(320, 400, 1.3, { frost: 1, name: "Niacinamide", pct: "10%" }) + chip("نياسيناميد", 320, 110, BLUE, at(u, .3, .3)); }, { tr: "out" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false, big: lerp(1.3, .75, at(u, .1, 1.5)) }); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false, big: .75 }) + chip("أصغر", 320, 690, OLIVE, at(u, .1, .3)) + check(440, 690, .6, at(u, .4, .5), OLIVE); });
// 19 · sunscreen every day, to protect the collagen holding them
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tube(320, 410, 1.3) + Z.sun(540, 120, .7) + chip("كل يوم", 320, 700, ORANGE, at(u, .3, .3)); }, { tr: "out" });
shot([19, 1], fly(W, [200, 480, 1.7], 1.8), function (u, d, t) { return pp() + pore({ oil: .4 }) + label(130, 450, 120, 610, "كولاجين", "#a86476", at(u, .8, .5), 22) + check(330, 560, .7, at(u, 1.4, .5), OLIVE); }, { tr: "in" });
// 20 · the myth: many women think a blackhead is dirt. No.
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false, big: 1.2 }) + chip("وساخة؟", 320, 100, MUTE, at(u, .4, .3)); }, { tr: "out" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false, big: 1.2 }) + chip("وساخة؟", 320, 100, MUTE, 1) + cross(320, 100, 1.2, at(u, 0, .4)); });
// 21 · it's oil that met the air, oxidised and turned dark — like a cut apple turning brown
shot(21, still(285, 340, 1.6), function (u, d, t) { return pp() + pore({ clog: 1, stretch: .8, black: at(u, .3, 1.2) }) + chip("هوا", 285, 200, BLUE, at(u, .1, .3), 18); }, { tr: "in" });
shot([21, 1], still(285, 340, 1.6), function (u, d, t) { return pp() + pore({ clog: 1, stretch: .8, black: 1 }) + label(285, 300, 370, 240, "اتأكسد", INK, at(u, .1, .5), 18); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { var b = at(u, .2, 1.4); return pp() + Z.appleHalf(320, 400, 1.6, { brown: b }) + chip("بتسمرّ", 320, 690, ORANGE, at(u, .9, .3)); }, { tr: "out" });
// 22 · bottom line: no muscles, oil clogs, skin sags, the fix is clean and protect
var RECAP = [["مافيش عضلات", ORANGE], ["زيت بيسدّ", ORANGE], ["جلد بيرتخي", MUTE], ["تنضيف وحماية", OLIVE]];
function recap(i, u0) { var s = ""; for (var k = 0; k < RECAP.length; k++) if (k <= i) s += chip(RECAP[k][0], 340, 520 + k * 62, RECAP[k][1], k === i ? at(u0, 0, .3) : 1, 21) + (k === 3 ? check(160, 520 + k * 62, .45, k === i ? at(u0, .2, .5) : 1, OLIVE) : cross(160, 520 + k * 62, .45, k === i ? at(u0, .2, .5) : 1)); return s; }
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.poreCut(310, 110, .55, { clog: .8, stretch: .7 }) + chip("من الآخر", 320, 560, INK, at(u, .1, .3), 26); }, { tr: "out" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.poreCut(310, 110, .55, { clog: .8, stretch: .7 }) + recap(0, u); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.poreCut(310, 110, .55, { clog: .8, stretch: .7, age: .6 }) + recap(2, u) + (u < .3 ? "" : ""); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.poreCut(310, 110, .55, { acid: 1, oil: .4 }) + recap(3, u); });
// 23 · the oddest: almost every pore you see on your face has a tiny hidden hair inside
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: false }); }, { tr: "out" });
shot([23, 1], fly(W, [330, 360, 2.0], 1.8), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { hair: at(u, .4, .3) > .5 }); });
shot([23, 2], still(330, 360, 2.0), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05) + label(362, 300, 440, 260, "شعرة", ORANGE, at(u, .1, .5), 16); });
// 24 · pores won't disappear, they're part of your skin… but you can make them look smaller
shot(24, fly([330, 360, 2.0], W, 1.8), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { big: 1.1 }); });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { big: 1.1 }) + chip("طبيعية", 320, 100, OLIVE, at(u, .1, .3)); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinMacro(320, 380, 1.05, { big: lerp(1.1, .7, at(u, .1, 1.5)) }) + chip("أصغر", 320, 100, OLIVE, at(u, .2, .3)) + check(440, 100, .6, at(u, .5, .5), OLIVE); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the ice on her cheek, a ✗. line 1: steam, a ✗. line 2: the pore in section, no muscle
  var s = Z.DEFS;
  if (li === 0) s += '<g transform="scale(.95)">' + womanIce(300, 300, 4.0, { mouth: "neutral", look: [.5, 0], brows: "raised" }, t) + '</g>' + cross(520, 110, 1.6, clamp((t - LN[0].start - 1.4) / .5));
  else if (li === 1) s += Z.poreCut(290, 300, .9, { oil: 1, soft: 1 }) + cross(520, 110, 1.6, clamp((t - LN[1].start - .6) / .5));
  else s += Z.poreCut(290, 260, .9, { oil: .6 }) + label(285, 260, 200, 120, "مافيش عضلة", ORANGE, clamp((t - LN[2].start - .4) / .4), 26);
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.iceCube(90, 112, .55, { rot: -12, melt: false }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.poreCut(190, 50, .4, { clog: 1, stretch: .8, black: 1 }) + Z.skinMacro(480, 140, .42) +
    callout("1", 70, 40, ease(u / .3)) + callout("2", 240, 40, ease(u / .3 - .5)) + callout("3", 60, 180, ease(u / .3 - 1)) + callout("4", 570, 60, ease(u / .3 - 1.5));
};
