window.CHUNKS = [[0.0, 0.4839], [0.0], [0.0, 0.2264, 0.6415], [0.0, 0.4194], [0.0, 0.6098], [0.0, 0.2698, 0.6032], [0.0, 0.6486], [0.0], [0.0, 0.3133, 0.494, 0.6265], [0.0], [0.0, 0.549], [0.0, 0.5079], [0.0, 0.4828], [0.0, 0.5625], [0.0, 0.2295, 0.6066], [0.0, 0.3667, 0.5833], [0.0, 0.3455, 0.7091], [0.0, 0.4464, 0.6786], [0.0, 0.4468], [0.0, 0.4328, 0.7164], [0.0, 0.1684, 0.3579, 0.6632, 0.7053], [0.0], [0.0, 0.0556, 0.2361, 0.5694], [0.0, 0.1724, 0.3678, 0.5517, 0.8506], [0.0, 0.1915, 0.4787, 0.7872], [0.0], [0.0, 0.6304]];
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

// ── «مكواة الشعر بتعمل إيه في شعرك؟» — shots. Drawings in draw.js (HS.*, traced from real photos, see ../refs/SOURCES.md),
// people from the shared person kit (the woman posed from a real photo of a woman straightening her hair). Camera: the
// «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back out.
// The life is in the drawing: plates glow, steam curls up, water molecules jiggle, bubbles grow, she breathes.
var Z = HS, C = Z.C, LNID = 0;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function br(t) { return .5 + .5 * Math.sin(t * 1.6); }
function woman(o, iron) { o = o || {}; var r = PERSON.front(Object.assign({ x: 320, y: 880, s: 2.8, outfit: { base: "womanCasual", hairStyle: o.hs || "straight" }, legs: "stand",
  arms: [{ to: [222, 560], bend: -1, hand: "fist" }, { to: [425, 880], bend: 1, hand: "relaxed" }], face: { mouth: "smile", look: [-.35, .1] }, head: { tilt: 3 } }, o));
  return r.svg + (iron === false ? "" : rotI(Z.flatIron(222, 640, .38, { glow: 1, steam: o.steam }), -90, 222, 640)); }
function rotI(svg, a, x, y) { return '<g transform="rotate(' + a + ' ' + x + ' ' + y + ')">' + svg + '</g>'; }
function lens(cx, cy, r, inner, fromX, fromY) { var id = "lns" + (++LNID); return (fromX != null ? Z.line([[fromX, fromY], [cx, cy]], "#2a2016", 1.6) : "") + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 4) + '" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function boom(txt, x, y, sz, col) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font:900 ' + (sz || 54) + 'px \'Noto Sans Arabic\';fill:' + (col || "#bd552f") + ';paint-order:stroke;stroke:#fbf8f1;stroke-width:8px">' + txt + '</text>'; }

function grip(c, ax, S, n) {   // four fingers wrapped over a handle seen from the back of the hand: rounded segments across the axis, the
  // knuckle row, nails tucked under, the thumb along the far side (as in the photo's grip on the iron)
  var ca = Math.cos(ax), sa = Math.sin(ax), out = "", W = 6.2 * S, L = 15 * S, P = function (u, v) { return [c[0] + u * ca - v * sa, c[1] + u * sa + v * ca]; };
  var back = [P(-14 * S, -12 * S), P(14 * S, -12 * S), P(16 * S, 2 * S), P(-16 * S, 2 * S)];
  out += Z.solid(back, "#eec1a3", 2);
  for (var i = 0; i < 4; i++) { var u = (-1.5 + i) * W * 1.05, len = L * [.92, 1, .97, .82][i], seg = [P(u, -4 * S), P(u + .4 * S, len * .5), P(u - .3 * S, len)];
    out += Z.line(seg, "#2a2016", W + 2.6) + Z.line(seg, "#eec1a3", W) + Z.line([P(u - W * .25, len * .25), P(u - W * .25, len * .8)], "#fff", 1.4, ' opacity=".35"') +
      Z.line([P(u - W * .35, len * .55), P(u + W * .35, len * .55)], "#c48a6f", 1.2) + '<ellipse cx="' + P(u, len)[0].toFixed(1) + '" cy="' + P(u, len)[1].toFixed(1) + '" rx="' + (W * .38).toFixed(1) + '" ry="' + (W * .3).toFixed(1) + '" fill="#f3d2c4" stroke="#2a2016" stroke-width="1.1"/>'; }
  for (i = 0; i < 4; i++) { var k = P((-1.5 + i) * W * 1.05, -6 * S); out += '<circle cx="' + k[0].toFixed(1) + '" cy="' + k[1].toFixed(1) + '" r="' + (1.6 * S * .5).toFixed(1) + '" fill="#d39c7e" opacity=".7"/>'; }
  return out; }
function ironing(o) {
  o = o || {}; var S = 2.8, HX = 320, HY = 415, U = function (x, y) { return [HX + x * S, HY + y * S]; };
  var r = PERSON.front(Object.assign({ x: 320, y: 880, s: S, outfit: { base: "womanCasual", hairStyle: "straight" }, legs: "stand",
    arms: [{ to: [169, 591], bend: -1, hand: "fist" }, { to: [405, 605], bend: -1, hand: "fist" }],
    face: { mouth: "smile", look: [-.6, .15] }, head: { tilt: 4, turn: -.15 } }, o.p || {}));
  var J = r.joints, out = r.svg;
  // the iron: the handle in her right hand, slanting up and across so the plates clamp the lock beside her face
  var hw = J.wr[1], ha = Math.atan2(hw[1] - J.el[1][1], hw[0] - J.el[1][0]), hc = [hw[0] + Math.cos(ha) * 11 * S, hw[1] + Math.sin(ha) * 11 * S];
  var A = o.A || 26, hs = o.hs || .4, grp = 175 * hs, cx = hc[0] - Math.cos(A / 57.3) * grp, cy = hc[1] - Math.sin(A / 57.3) * grp;
  // the lock of hair: pulled out from the hair beside her jaw, through the iron's plates (clamped near the tip), down into
  // her left hand and falling a little below it — a band of fine strands, tapering at the end
  var hl = J.wr[0], la = Math.atan2(hl[1] - J.el[0][1], hl[0] - J.el[0][0]), hlc = [hl[0] + Math.cos(la) * 12 * S, hl[1] + Math.sin(la) * 12 * S];
  var tip = [cx - Math.cos(A / 57.3) * 230 * hs, cy - Math.sin(A / 57.3) * 230 * hs], lk = "";
  for (var i = 0; i < 9; i++) { var dx = (i - 4) * 1.6, ln = [[U(-31, 16)[0] + dx, U(-31, 16)[1]], [tip[0] + dx * .6, tip[1] + 6], [hlc[0] + dx * .5, hlc[1] - 6], [hlc[0] + dx * .9 - 2, hlc[1] + 60 + (i % 3) * 10]];
    lk += Z.line(ln, i % 3 ? "#3b2519" : "#7a5238", i % 3 ? 2.6 : 1.4); }
  out += Z.line([U(-31, 16), [tip[0], tip[1] + 6], [hlc[0], hlc[1] - 6], [hlc[0] - 2, hlc[1] + 56]], "#2a2016", 16) + Z.line([U(-31, 16), [tip[0], tip[1] + 6], [hlc[0], hlc[1] - 6], [hlc[0] - 2, hlc[1] + 56]], "#3b2519", 12) + lk;
  out += '<g transform="rotate(' + A + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')">' + Z.flatIron(cx, cy, hs, { glow: 1, steam: o.steam }) + '</g>';
  out += grip([hlc[0], hlc[1] - 8], -Math.PI / 2 + .25, S * .68);
  out += grip(hc, A / 57.3 + Math.PI / 2, S * .62);
  return '<g transform="translate(320 120) scale(' + (o.zoom || 1.3) + ') translate(-320 -340)">' + out + '</g>';
}
// the tress with the iron gliding down it: above the plates ironed straight, below still wavy
function glide(t, k, o) { o = o || {}; var y = lerp(o.y0 || 120, o.y1 || 560, k);
  return Z.tress(320, -20, 1.15, { cut: y + 20, frizz: 1, wet: o.wet }) + Z.flatIron(330, y, .72, { glow: 1, steam: 1 }); }
// a hair cut open, as a panel
function shaft(o, y, s) { return Z.hairCut(320, y || 393, s || 1.0, o); }

// 4 · part two: the lash curler, then the iron
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + lens(320, 330, 230, Z.eyeFront(320, 360, 1.05, { curl: 1 }) + Z.curlerFront(320, 310, 1.05, { k: .55 + .25 * Math.sin(t * 2) })) + chip("الجزء 1: المكبس", 320, 640, MUTE, at(u, .2, .3), 26); }, { tr: "fade" });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.flatIron(320, 380, .9 * pop(at(u, 0, .5)) + .001, { glow: 1, steam: 1 }) + chip("الجزء 2: المكواة", 320, 600, ORANGE, at(u, .3, .3), 28); });
// 5 · keratin: the hair cut open, then the twisted rope inside
shot(5, still(300, 330, 1.15), function (u, d, t) { return pp() + Z.lashCut(290, 290, 1.1) + label(150, 230, 160, 110, "القشرة", OLIVE, at(u, .2, .5), 24) + label(395, 240, 420, 120, "الكيراتين", ORANGE, at(u, .6, .5), 24) + label(545, 290, 560, 420, "النخاع", MUTE, at(u, 1.0, .5), 22); });
shot([5, 2], fly([300, 330, 1.15], [330, 560, 1.5], 1.8), function (u, d, t) {
  var k = at(u, 0, .6), rp = lens(330, 590, 137, G('translate(' + f(-30 * Math.sin(t * .6)) + ' 0)', Z.rope(330, 590, 1.0, 380)));
  return pp() + Z.lashCut(290, 290, 1.1) + G("", rp + Z.line([[400, 330], [420, 456]], INK, 1.6), k) + label(250, 620, 170, 720, "حبل مجدول", ORANGE, at(u, 1.4, .5), 22);
});
// 6 · the strands hold each other with tiny bonds (wavy hair: the bundle sits bent)
shot(6, still(320, 393, 1.0), function (u, d, t) { return pp() + Z.keratin(320, 400, 1.0, { bend: .85 }) + chip("شعرة مموّجة", 320, 110, MUTE, at(u, 0, .3)); }, { tr: "in" });
shot([6, 1], fly([320, 393, 1.0], [260, 380, 1.5], 1.8), function (u, d, t) { return pp() + Z.keratin(320, 400, 1.0, { bend: .85 }) + chip("شعرة مموّجة", 320, 110, MUTE, 1) + label(250, 343, 180, 560, "روابط صغيرة", BLUE, at(u, .6, .5), 24); });
// 7 · «طب المكواة بتعمل إيه؟» — the iron opens, the plates heat
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.flatIron(320, 420, .9, { open: .8 * at(u, .1, .8), glow: at(u, .6, .6), temp: Math.round(lerp(60, 200, at(u, .4, 1.2))) }) + q(320, 230, at(u, .5, .3)); });
// 8 · heat opens the bonds → the hair straightens → it cools and the bonds lock straight
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + glide(t, at(u, 0, d + .4) * .45); }, { tr: "fade" });
shot([8, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.keratin(320, 393, 1.0, { bend: .85 * (1 - at(u, .5, d)), broken: .8 * at(u, 0, .6) }) + chip("سخونية", 320, 120, ORANGE, at(u, 0, .3)) + label(232, 380, 330, 640, "رابطة اتفكت", MUTE, at(u, .5, .5), 22); }, { tr: "fade" });
shot([8, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.keratin(320, 393, 1.0, { broken: .8 }) + chip("بتبرد", 320, 120, BLUE, at(u, 0, .3)); });
shot([8, 3], still(320, 393, 1), function (u, d, t) { return pp() + Z.keratin(320, 393, 1.0, { broken: .8, reform: at(u, .1, .8) }) + chip("تتقفل مفرودة", 320, 120, BLUE, 1) + label(300, 414, 470, 640, "رابطة جديدة", ORANGE, at(u, .7, .5), 24); });
// 9 · exactly like ironing a shirt
shot(9, camPath(W, [[.4, 1.8, [430, 260, 1.5]]]), function (u, d, t) { return pp() + Z.iron(320, 400, .86) + label(470, 270, 400, 180, "الكسرة", ORANGE, at(u, 1.6, .5), 24); }, { tr: "fade" });
// 10 · humidity: water opens the bonds, the frizz comes back
shot(10, still(320, 393, 1), function (u, d, t) { var k = at(u, .2, 1.4); return pp() + Z.keratin(320, 393, 1.0, { broken: .55 + .3 * k, bend: .8 * k, water: 1 }) + chip("رطوبة", 320, 120, BLUE, at(u, 0, .3)); }, { tr: "fade" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var s = ""; for (var i = 0; i < 8; i++) { var p = (t * .35 + i / 8) % 1; s += G("", Z.drop(70 + (i * 73) % 500, 60 + p * 300, 7, "#8fbfdc"), p > .8 ? (1 - p) * 5 : 1); }
  return pp() + woman({ hs: "frizz", breath: br(t), face: { mouth: "frown", brows: "worried", look: [.3, -.4] }, arms: [{ to: [205, 880], bend: -1, hand: "relaxed" }, { to: [435, 880], bend: 1, hand: "relaxed" }] }, false) + s + chip("بيتكشكش", 500, 640, ORANGE, at(u, .3, .3));
});
// 11 · the link-in-bio hook over the blurred iron; 12 · back to the iron
function ironScene(t) { return Z.flatIron(320, 420, .9, { glow: 1, steam: 1 }); }
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(ironScene(t), u, { phase: "in", sleeve: "#e9d6c3" }); }, { tr: "fade" });
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(ironScene(t), u, { phase: "out", sleeve: "#e9d6c3" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ironScene(t) + q(320, 220, at(u, .1, .3)); });
// 13 · there is water inside the hair, even dry
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ water: 1 }) + label(250, 300, 140, 170, "مية", BLUE, at(u, .3, .5), 26); }, { tr: "fade" });
shot([13, 1], fly(W, [230, 380, 1.6], 1.8), function (u, d, t) { return pp() + shaft({ water: 1 }) + label(250, 300, 140, 170, "مية", BLUE, 1, 26) + chip("حتى وهي ناشفة", 230, 520, MUTE, at(u, 1.2, .3), 20); });
// 14 · the iron 180–200 degrees… water boils at 100
var TY = function (v) { return 480 + .78 * (230 - v * 2.24); };
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.thermo(250, 480, .78, { t: 30 }) + Z.flatIron(470, 250, .32, { glow: 1, steam: 1 }); }, { tr: "fade" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { var v = lerp(30, 200, at(u, 0, d)); return pp() + Z.thermo(250, 480, .78, { t: v }) + Z.flatIron(470, 250, .32, { glow: 1, steam: 1 }) + label(310, TY(190), 470, 140, "المكواة: 180–200", ORANGE, at(u, d - .6, .4), 22); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.thermo(250, 480, .78, { t: 200 }) + Z.flatIron(470, 250, .32, { glow: 1, steam: 1 }) + label(310, TY(190), 470, 140, "المكواة: 180–200", ORANGE, 1, 22) +
  '<circle cx="250" cy="' + f(TY(100)) + '" r="' + f(16 + 4 * Math.sin(t * 4)) + '" fill="none" stroke="' + BLUE + '" stroke-width="4"/>' + label(275, TY(100), 470, 470, "المية بتغلي: 100", BLUE, at(u, .2, .4), 22); });
// 15 · the water inside boils into steam, trapped inside
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ water: 1, boil: .4 * at(u, 0, d) }) + chip("بتغلي", 320, 150, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ water: 1, boil: .4 + .3 * at(u, 0, d) }) + Z.steamPuff(320, 240, t, 4, .7) + chip("بخار", 320, 150, BLUE, at(u, 0, .3)); });
shot([15, 2], fly(W, [380, 390, 1.6], 1.8), function (u, d, t) { return pp() + shaft({ water: 1, boil: .7 }) + label(420, 390, 480, 600, "محبوس", ORANGE, at(u, 1.2, .5), 24); });
// 16 · bubbles puff the hair up from inside, like a popcorn kernel
shot(16, fly([380, 390, 1.6], W, 1.8), function (u, d, t) { return pp() + shaft({ water: 1, boil: .7 + .3 * at(u, 0, d + .5) }) + label(420, 390, 520, 600, "فقاعات", ORANGE, at(u, .4, .5), 24); }, { tr: "out" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1 }, 200, .62) + Z.kernel(320, 560, 1.0, { cut: 1, heat: 1 }) + label(292, 552, 150, 700, "نقطة مية", BLUE, at(u, .3, .4), 22); });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1 }, 200, .62) + Z.kernel(320, 560, 1.0, { pop: at(u, .3, .5) }) + boom("طَقّ!", 470, 420, 56 * pop(at(u, .5, .3)) + .1); });
// 17 · full of holes like a sponge… it snaps at the slightest pull
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hairEnd(320, 380, 1.05, { holes: at(u, .2, d) }) + chip("تحت الميكروسكوب", 320, 690, MUTE, at(u, 0, .3)); }, { tr: "fade" });
shot([17, 1], fly(W, [320, 380, 1.4], 1.8), function (u, d, t) { return pp() + Z.hairEnd(320, 380, 1.05, { holes: 1 }) + label(380, 330, 520, 120, "زي الإسفنجة", OLIVE, at(u, .8, .5), 24); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1, snap: at(u, .4, .6) }) + boom("طَق!", 330, 200, 60 * pop(at(u, .6, .3)) + .1); }, { tr: "fade" });
// 18 · much worse when the hair is still wet
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tress(320, -20, 1.1, { wet: 1, cut: -1 }) + chip("شعر مبلول", 150, 640, BLUE, at(u, .2, .3)); }, { tr: "fade" });
shot([18, 1], fly(W, [320, 360, 1.35], 1.8), function (u, d, t) { var k = at(u, 0, .6); return pp() + Z.tress(320, -20, 1.1, { wet: 1, cut: -1 }) + Z.flatIron(330, lerp(-120, 380, k), .72, { glow: 1, steam: 1 }) + Z.steamPuff(250, 330, t, 5, 1.2 * at(u, .5, .4)) + Z.steamPuff(400, 330, t + 1, 5, 1.2 * at(u, .5, .4)); });
// 19 · the scales crack: dull and frizzy
shot(19, still(300, 400, 1.15), function (u, d, t) { return pp() + Z.cuticle(300, 400, 1.0, { damage: 0 }) + label(250, 330, 140, 170, "القشور", OLIVE, at(u, .3, .5), 26); }, { tr: "fade" });
shot([19, 1], still(300, 400, 1.15), function (u, d, t) { return pp() + Z.cuticle(300, 400, 1.0, { damage: .75 * at(u, .1, d) }) + chip("بتتشرخ", 300, 560, ORANGE, at(u, .3, .3)); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman({ hs: "damaged", breath: br(t), face: { mouth: "o", brows: "worried", look: [-.5, .4] }, arms: [{ to: [205, 880], bend: -1, hand: "relaxed" }, { to: [435, 880], bend: 1, hand: "relaxed" }] }, false); }, { tr: "fade" });
// 20 · the myth: the sizzle is water boiling inside your hair
function sizzle(t, k) { return Z.tress(320, -20, 1.0, { wet: 1, cut: -1 }) + Z.flatIron(330, 380, .85, { glow: 1, steam: 1 }) + Z.steamPuff(200, 330, t, 6, 1.4) + Z.steamPuff(380, 330, t + 2.1, 6, 1.4); }
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sizzle(t); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sizzle(t) + boom("تشششش!", 320, 160, 74 * pop(at(u, .05, .3)) + .1); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sizzle(t) + boom("تشششش!", 320, 160, 74) + chip("شغالة كويس؟", 320, 640, MUTE, at(u, .1, .3), 26); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sizzle(t) + boom("تشششش!", 320, 160, 74) + cross(320, 640, 1.4, at(u, 0, .4)); });
shot([20, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ water: 1, boil: .75 + .1 * Math.sin(t * 3) }) + Z.steamPuff(320, 240, t, 4, .8) + chip("المية بتغلي جوه شعرك", 320, 600, ORANGE, at(u, .1, .3), 24); }, { tr: "in" });
// 21 · «طب الشعر المحروق ده يتصلح؟»
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1, crack: .6 }) + q(320, 230, at(u, .2, .3)); }, { tr: "fade" });
// 22 · no… hair is dead, it can't repair itself: cut that part off
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1, crack: .6 }) + cross(320, 393, 1.6, at(u, 0, .4)); });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1, crack: .6 }) + chip("الشعرة ميتة", 320, 620, MUTE, at(u, 0, .3), 26); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ boil: 1, crack: .6 }) + chip("مبتصلحش نفسها", 320, 620, ORANGE, at(u, 0, .3), 26); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .3, .9), c = (u % .7) / .7;
  return pp() + Z.tress(250, -20, 1.0, { cut: 900 }) + G('translate(0 ' + f(k * 260) + ')', Z.tress(250, 470, .7, { dry: 1, ends: 1, frizz: 1, n: 30, L: 260 }), 1 - k) +
    Z.scissors(390, 470, .85, { open: k > 0 ? 0 : .35 * (c < .5 ? c * 2 : 2 - c * 2) }) + '<path d="M120 470 H560" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="10 8"/>' + label(300, 600, 470, 690, "الجزء المحروق", ORANGE, at(u, 0, .4) * (1 - k), 22); }, { tr: "fade" });
// 23 · bottom line: dry first, a heat protectant, the lowest heat that works
var TIPS = [["١ نشفي الأول", BLUE], ["٢ واقي حرارة", OLIVE], ["٣ أقل درجة", ORANGE]];
function tips(i, u) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 460, 150 + k * 90, TIPS[k][1], k === i ? at(u, 0, .3) : 1, 24); return s; }
function kit(t, o) { o = o || {}; return Z.spray(170, 440, .95, { spray: o.spray || 0 }) + Z.flatIron(440, 640, .45, { temp: o.temp || 200, glow: .6 }); }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kit(t); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kit(t) + tips(0, u); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kit(t, { spray: 1 }) + tips(1, u); });
shot([23, 3], fly(W, [400, 560, 1.5], 1.8), function (u, d, t) { return pp() + kit(t, { temp: Math.round(lerp(200, 150, at(u, .3, 1.2))) }) + tips(2, u); });
shot([23, 4], fly([400, 560, 1.5], W, 1.8), function (u, d, t) { return pp() + kit(t, { temp: 150 }) + tips(2, 5) + check(170, 140, 1.2, at(u, .2, .5), OLIVE); });
// 24 · the oddest: hair soaks up water up to a third of its weight
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scale(320, 420, 1.0, { wet: 0 }) + chip("ناشف", 320, 160, MUTE, at(u, 0, .3)); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { var w = at(u, .2, 1.4); return pp() + Z.scale(320, 420, 1.0, { wet: w }) + chip(w > .5 ? "مبلول" : "ناشف", 320, 160, w > .5 ? BLUE : MUTE, 1) + chip("+⅓ من وزنها", 320, 640, ORANGE, at(u, 1.4, .3), 26); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ water: 1, boil: .5 + .3 * at(u, 0, d) }) + chip("مية أكتر", 320, 150, BLUE, at(u, 0, .3)); }, { tr: "fade" });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + shaft({ water: 1, boil: .8 + .2 * at(u, 0, d) }) + chip("فقاعات أكتر", 320, 150, ORANGE, at(u, 0, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: she irons her hair. line 1: the iron glides down a tress, smooth and shiny behind it. line 2: dry split ends
  var s = Z.DEFS;
  if (li === 0) s += G('translate(-16 -60) scale(.95)', ironing({ steam: 1, p: { breath: br(t) } }));
  else if (li === 1) s += G('translate(-16 -40) scale(.95)', glide(t, .2 + .35 * ((t * .25) % 1)));
  else s += G('translate(-16 -40) scale(.95)', woman({ hs: "damaged", breath: br(t), face: { mouth: "o", brows: "worried", look: [-.5, .4] }, arms: [{ to: [205, 880], bend: -1, hand: "relaxed" }, { to: [435, 880], bend: 1, hand: "relaxed" }] }, false) +
    lens(500, 230, 130, Z.tress(500, 70, .85, { dry: 1, ends: 1, frizz: 1, cut: -1 })));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.flatIron(90, 150, .2, { glow: 1, steam: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.keratin(120, 150, .38, { broken: .55, reform: 1 }) + Z.hairCut(400, 140, .5, { water: 1, boil: .85 }) +
    callout("1", 60, 60, ease(u / .3)) + callout("2", 300, 60, ease(u / .3 - .5)) + callout("3", 460, 60, ease(u / .3 - 1)) + callout("4", 540, 230, ease(u / .3 - 1.5));
};
