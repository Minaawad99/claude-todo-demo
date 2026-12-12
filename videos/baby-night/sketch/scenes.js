window.CHUNKS = [[0.0, 0.4688], [0.0, 0.5278], [0.0, 0.4194], [0.0, 0.2264, 0.7358], [0.0, 0.2151, 0.4731, 0.6022, 0.7419], [0.0], [0.0, 0.2295, 0.5902, 0.8197], [0.0, 0.5556], [0.0, 0.1818, 0.5152, 0.6818], [0.0, 0.1375, 0.35, 0.55, 0.8375], [0.0, 0.5079], [0.0, 0.3714], [0.0, 0.6333], [0.0, 0.42, 0.76], [0.0, 0.3, 0.7167], [0.0, 0.5814], [0.0, 0.125, 0.3542, 0.7708], [0.0, 0.4444, 0.7222], [0.0, 0.38, 0.7], [0.0, 0.6154], [0.0, 0.3562, 0.6849], [0.0, 0.1684, 0.4316, 0.6316, 0.6737, 0.8211], [0.0, 0.2436, 0.5256, 0.7179], [0.0, 0.1376, 0.3028, 0.4771, 0.6606, 0.844], [0.0, 0.3433, 0.597, 0.7761], [0.0, 0.55], [0.0, 0.6304]];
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

// ── «ليه البيبي بيسهر بالليل؟» — shots. Drawings in draw.js (BN.*, traced from real photos, see ../refs/SOURCES.md), the
// pregnancy cut from «الولادة» (BR.pregCut), people from the shared person kit. Camera: the «طب إزاي؟» move — still on a
// drawing, then an eased ~1.8 s fly onto the part being talked about and back. The life is in the drawing: the baby breathes
// and kicks, the clock hand wanders, the curtains open, the hormone specks flow.
var Z = BN, BC = Z.C;
function pp() { return paper() + Z.DEFS + (window.BR && BR.DEFS ? BR.DEFS : ""); }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function day(inner, op) { return Z.room() + Z.windowBox(90, 80, 200, 200, { open: op == null ? 1 : op }) + inner; }
function night(inner, op, sh) { return Z.room() + Z.windowBox(90, 80, 200, 200, { night: 1, open: op == null ? .35 : op }) + Z.nightShade(sh == null ? .5 : sh) + inner; }
function bigCot(x, bo) { return Z.cot(x, 338, 1.35, bo || {}); }
function zzz(x, y, t) { var s = ""; for (var i = 0; i < 3; i++) { var p = (t * .4 + i / 3) % 1; s += '<text x="' + f(x + p * 40 + i * 6) + '" y="' + f(y - p * 80) + '" style="font:800 ' + f(20 + p * 16) + 'px Noto Serif;fill:' + BLUE + '" opacity="' + Math.sin(p * Math.PI).toFixed(2) + '">z</text>'; } return s; }
function arcs(x, y, r0, n, col, dir, t) { var s = ""; for (var i = 0; i < n; i++) { var r = r0 + i * 18, op = (1 - i / n * .6) * (.6 + .4 * Math.sin(t * 4 - i)); s += '<path d="M' + x + ' ' + f(y - r * .6) + ' A' + r + ' ' + r + ' 0 0 ' + (dir > 0 ? 1 : 0) + ' ' + x + ' ' + f(y + r * .6) + '" transform="translate(' + f(dir * r * .4) + ' 0)" stroke="' + col + '" stroke-width="3" fill="none" opacity="' + f(op) + '" stroke-linecap="round"/>'; } return s; }
function arrowR(x1, y, x2, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var xe = lerp(x1, x2, k); return '<path d="M' + x1 + ' ' + y + ' H' + f(xe - 14) + '" stroke="' + (col || INK) + '" stroke-width="4"/><path d="M' + f(xe - 18) + ' ' + (y - 10) + ' L' + f(xe) + ' ' + y + ' L' + f(xe - 18) + ' ' + (y + 10) + ' Z" fill="' + (col || INK) + '"/>'; }
// a point of the traced head cut (image px) on the panel
function hp(x, y, s, ix, iy) { return [x + ix * .5 * s, y + iy * .5 * s]; }
function labH(H, ix, iy, lx, ly, txt, col, k, sz) { var p = hp(H[0], H[1], H[2], ix, iy); return label(p[0], p[1], lx, ly, txt, col, k, sz || 24); }
var HD = [70, 150, .98];                                   // the adult head cut, as approved
function head(o) { return Z.headCut(Object.assign({ x: HD[0], y: HD[1], s: HD[2] }, o)); }
var SCNp = hp(HD[0], HD[1], HD[2], 405, 402), PINp = hp(HD[0], HD[1], HD[2], 640, 370);
// the baby head cut with the unset dial inset (approved panel 6)
var HB = [70, 190, .98];
function babyHead(t, k) { return Z.headCut({ x: HB[0], y: HB[1], s: HB[2], baby: 1, scn: 0 }) + G("", '<circle cx="510" cy="130" r="92" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/>' + Z.dial(510, 130, 74, { set: 0 }), k == null ? 1 : k); }
// the tired mother in the night room (approved panel 2)
function tiredMom(t) { return PERSON.front({ x: 500, y: 470, s: .95, outfit: "woman", breath: (Math.sin(t * 1.4) + 1) / 2, face: { eyes: .35 + .1 * Math.sin(t * .7), tired: true, brows: "worried", mouth: "neutral" }, slump: .4, arms: [{ rel: [-10, 120], hand: "relaxed" }, { to: [518, 300], bend: 1, hand: "relaxed" }], head: { tilt: -6 + 2 * Math.sin(t * .8) } }).svg; }

// 3 · «قبل ما نشرح… قاعدة صغيرة… خليكي فاكراها» — a clock that is set, the idea we need first
shot(3, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dial(320, 360, 200, { set: 1, ang: -1.2 + .05 * Math.sin(t) }) + chip("قاعدة صغيرة", 320, 640, ORANGE, at(u, .6, .3), 28); });
shot([3, 2], fly(W, [320, 360, 1.25], 1.8), function (u, d, t) { return pp() + Z.dial(320, 360, 200, { set: 1, ang: -1.2 + .05 * Math.sin(t) }) + chip("قاعدة صغيرة", 320, 640, ORANGE, 1, 28); });
// 4 · a small clock in every brain, behind the eyes, that sees the light and tells the body day from night
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ light: at(u, .2, 1), scn: 1 }); }, { tr: "in" });
shot([4, 1], fly(W, [SCNp[0] - 60, SCNp[1] + 20, 1.35], 1.8), function (u, d, t) {
  return pp() + head({ light: 1, scn: 1 }) + labH(HD, 405, 402, 330, 90, "الساعة", ORANGE, at(u, .4, .5), 26);
});
shot([4, 2], fly([SCNp[0] - 60, SCNp[1] + 20, 1.35], W, 1.8), function (u, d, t) {
  return pp() + head({ light: 1, scn: 1 }) + labH(HD, 405, 402, 330, 90, "الساعة", ORANGE, 1) + labH(HD, 100, 430, 110, 640, "العين", OLIVE, at(u, .3, .5)) + labH(HD, 280, 440, 330, 700, "عصب العين", MUTE, at(u, .8, .5));
});
shot([4, 4], still(W[0], W[1], W[2]), function (u, d, t) {
  var n = at(u, 0, 1.2);
  return pp() + '<rect width="640" height="786" fill="#2b3550" opacity="' + f(.18 * n) + '"/>' + head({ light: 1 - n, night: n, path: n, scn: 1 }) +
    labH(HD, 405, 402, 150, 90, "الساعة", ORANGE, 1) + labH(HD, 640, 370, 470, 90, "الغدة الصنوبرية", OLIVE, at(u, .6, .5), 22) + labH(HD, 700, 560, 500, 720, "هرمون النوم", BLUE, at(u, 1.1, .5));
});
// 5 · «طب ساعة البيبي فين؟»
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + babyHead(t, at(u, .2, .5)) + q(150, 700, at(u, .3, .3), 110); }, { tr: "out" });
// 6 · the baby is born with the clock not set yet… like a new clock nobody has set
shot(6, fly(W, [420, 280, 1.2], 1.8), function (u, d, t) { return pp() + babyHead(t, 1) + chip("لسه مش مظبوطة", 510, 255, MUTE, at(u, .5, .3), 20); });
shot([6, 2], still(320, 430, 1.05), function (u, d, t) { return pp() + G("", Z.clockBox(300, 500, 1.3), at(u, 0, .4)) + chip("جديدة", 300, 640, ORANGE, at(u, .5, .3), 28); });
// 7 · so day and night feel the same to him
shot(7, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.dial(320, 360, 200, { set: 0 }) + chip("نهار", 200, 650, MUTE, at(u, .2, .3)) + N("=", 320, 666, 48, INK) + chip("ليل", 440, 650, MUTE, at(u, .6, .3));
}, { tr: "out" });
// 8 · in your belly your sleep hormone passed to him through the cord, so he knew night from you
var cordP = [[420, 70], [372, 120], [362, 160], [352, 190], [318, 208], [306, 236], [262, 255], [224, 270]];
function preg(t, flow) { return '<g transform="translate(-60 -10) scale(.92)">' + BR.pregCut({}) + (flow > 0 ? cordP.map(function (p, i) { var pr = (t * .5 + i / cordP.length) % 1, k = Math.floor(pr * (cordP.length - 1)), w = pr * (cordP.length - 1) - k, a = cordP[k], b = cordP[k + 1]; return Z.mel(a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w, 9, flow); }).join("") : "") + '</g>'; }
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + preg(t, 0); });
shot([8, 1], fly(W, [270, 230, 1.35], 1.8), function (u, d, t) { return pp() + preg(t, at(u, .1, .6)) + label(300, 120, 330, 330, "هرمون النوم بتاعك", BLUE, at(u, .5, .5), 22) + label(262, 112, 470, 260, "المشيمة", OLIVE, at(u, 1.0, .5), 22); });
shot([8, 3], fly([270, 230, 1.35], W, 1.8), function (u, d, t) { return pp() + preg(t, 1) + label(300, 120, 330, 330, "هرمون النوم بتاعك", BLUE, 1, 22) + chip("الليل", 480, 680, BLUE, at(u, .4, .3)); });
// 9 · at birth that signal stopped; now his tiny stomach runs the clock, every 2–3 hours
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + preg(t, 1 - at(u, .2, .6)) + cross(300, 180, 1.2, at(u, .5, .5)); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babySide({ x: 40, y: 600, s: 2.3, eyes: 1, mouth: "o", kick: .4 }) + G("", Z.wallClock(130, 170, 80, 0, 0), at(u, .3, .5)); }, { tr: "out" });
shot([9, 3], fly(W, [400, 330, 1.2], 1.8), function (u, d, t) {
  return pp() + Z.babySide({ x: 40, y: 600, s: 2.3, eyes: 1, mouth: "o", kick: .4 }) + Z.wallClock(130, 170, 80, 0, 0) + G("", Z.stomachInset(470, 190, 110) + Z.line([[390, 266], [290, 520]], INK, 1.6), at(u, 0, .5)) + label(480, 214, 560, 360, "المعدة", ORANGE, at(u, .6, .5));
});
function sector(k) { var a = k * Math.PI * 2 / 12 * 3, x = 130 + 80 * Math.sin(a), y = 170 - 80 * Math.cos(a); return k <= 0 ? "" : '<path d="M130 170 L130 90 A80 80 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + f(x) + ' ' + f(y) + ' Z" fill="' + ORANGE + '" opacity=".35"/>'; }
shot([9, 4], fly([400, 330, 1.2], W, 1.8), function (u, d, t) {
  return pp() + Z.babySide({ x: 40, y: 600, s: 2.3, eyes: 1, mouth: "o", kick: .4 }) + Z.stomachInset(470, 190, 110) + Z.line([[390, 266], [290, 520]], INK, 1.6) + Z.wallClock(130, 170, 80, 0, 0) + sector(at(u, .2, 1.2)) + chip("2–3 ساعات", 130, 300, ORANGE, at(u, .8, .3));
});
// 10–11 · the link hook over the stomach drawing, then back to the baby
function stomachScene(t) { return paper() + Z.DEFS + Z.babySide({ x: 40, y: 600, s: 2.3, eyes: 1, mouth: "o", kick: .4 }) + Z.stomachInset(470, 190, 110) + Z.line([[390, 266], [290, 520]], INK, 1.6) + Z.wallClock(130, 170, 80, 0, 0) + sector(1); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(stomachScene(t), u, { phase: "in" }); });
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(stomachScene(t), u, { phase: "out" }); });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dial(320, 360, 200, { set: at(u, .6, .8) > .5 ? 1 : 0, ang: -1.2 }) + q(530, 660, at(u, .1, .3), 110); });
// 12 · bright days, boring nights: the room by day, then by night
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + day(bigCot(20, { eyes: 1 }) + chip("منوّر", 490, 200, ORANGE, at(u, .3, .3), 28)); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(bigCot(20, {}) + chip("ممل", 490, 200, BLUE, at(u, .3, .3), 28) + zzz(250, 400, t), .35, .5 * at(u, 0, .8)); });
// 13 · morning: open the curtains, take him out a little, play with him
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + day(bigCot(20, { eyes: 1, kick: .3 }), at(u, .1, 1.4)) + chip("افتحي الستاير", 420, 380, ORANGE, at(u, .9, .3)); });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + day(Z.momHold({ x: 420, y: 860, s: 1.7, babyEyes: 1, babyMouth: "o", kick: .5 + .3 * Math.sin(t * 2), face: { eyes: 1, look: [-.3, .7], mouth: "grin" } })); }, { tr: "out" });
shot([13, 2], fly(W, [300, 420, 1.3], 1.8), function (u, d, t) { return pp() + day(Z.momHold({ x: 420, y: 860, s: 1.7, babyEyes: 1, babyMouth: "o", kick: .6 + .4 * Math.sin(t * 3), face: { eyes: 1, look: [-.3, .7], mouth: "grin" } })) + chip("العبي معاه", 180, 300, ORANGE, at(u, .8, .3)); });
// 14 · day naps: leave the house noise as it is
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + day(Z.door(470, 600, 300, .55) + bigCot(-170, {}) + zzz(160, 400, t)); }, { tr: "out" });
shot([14, 1], fly(W, [400, 360, 1.25], 1.8), function (u, d, t) { return pp() + day(Z.door(470, 600, 300, .55) + bigCot(-170, {}) + arcs(455, 380, 26, 4, ORANGE, -1, t) + chip("صوت البيت", 520, 230, ORANGE, at(u, .4, .3)) + zzz(160, 400, t)); });
shot([14, 2], fly([400, 360, 1.25], W, 1.8), function (u, d, t) { return pp() + day(Z.door(470, 600, 300, .55) + bigCot(-170, {}) + arcs(455, 380, 26, 4, ORANGE, -1, t) + chip("صوت البيت", 520, 230, ORANGE, 1) + zzz(160, 400, t) + check(160, 250, .9, at(u, .5, .6), OLIVE)); });
// 15 · at night: dim light, a soft voice
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(Z.lamp(120, 596, 1.1, .7) + Z.momHold({ x: 380, y: 860, s: 1.7, babyEyes: 1, face: { eyes: .55, look: [-.3, .8], mouth: "neutral" } })) + chip("نور خفيف", 140, 330, BLUE, at(u, .5, .3)); }, { tr: "out" });
shot([15, 1], fly(W, [300, 330, 1.3], 1.8), function (u, d, t) { return pp() + night(Z.lamp(120, 596, 1.1, .7) + Z.momHold({ x: 380, y: 860, s: 1.7, babyEyes: .6, face: { eyes: .55, look: [-.3, .8], mouth: "neutral" } }) + arcs(320, 270, 12, 2, "#c9d6e0", -1, t)) + chip("صوت واطي", 470, 160, BLUE, at(u, .6, .3)); });
// 16 · feed, change, straight back to bed, no play
shot(16, still(W[0], W[1], W[2]), function (u, d, t) {
  var k1 = at(chunkU(16, 1, u), 0, .4), k2 = at(chunkU(16, 2, u), 0, .4);
  return pp() + Z.milkBottle(110, 470, .8, {}) + T("يرضع", 110, 540, 26, INK, 800) +
    arrowR(170, 380, 230, INK, k1) + G("", Z.diaper(320, 380, .9) + T("يتغيّر", 320, 540, 26, INK, 800), k1) +
    arrowR(420, 380, 470, INK, k2) + G("", Z.place(470, 300, .35, Z.cotBack() + Z.babySide({ x: 120, y: 140, s: .95 }) + Z.cotFront()) + T("سريره", 550, 540, 26, INK, 800), k2);
}, { tr: "out" });
shot([16, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(bigCot(20, {}) + zzz(250, 400, t) + chip("من غير لعب", 440, 200, ORANGE, at(u, .2, .3)) + cross(560, 200, .5, at(u, .5, .5)), .35, .5); });
function chunkU(i, c, u) { return u - (chunkT(i, c) - chunkT(i, 0)); }
function chunkT(i, c) { var l = LN[i], ch = window.CHUNKS[i]; return l.start + (l.end - l.start) * (ch[c] || 0); }
// 17 · like dimming the living-room light: the guests understand the party is over
function salon(u, t, walk) {
  var dim = at(u, .2, 1.2);
  return Z.room() + Z.nightShade(.05 + .3 * dim) + Z.ceilLamp(300, 200, 1, 1 - .65 * dim) + Z.door(470, 600, 330, .7) + PERSON.sofaFront(170, 600, 260, .9) +
    PERSON.side({ x: 400 + walk * 30, y: PERSON.sideHipY({ s: .9 }, 600), s: .9, outfit: "office", face: { eyes: .6, mouth: "smile" }, legs: PERSON.walkPose(t * 2 * walk + 1, .7 * walk).legs, arms: PERSON.walkPose(t * 2 * walk + 1, .7 * walk).arms }).svg +
    PERSON.side({ x: 330 + walk * 30, y: PERSON.sideHipY({ s: .86 }, 600), s: .86, outfit: "womanCasual", face: { eyes: .7, mouth: "smile" }, legs: PERSON.walkPose(t * 2 * walk + 2.6, .7 * walk).legs, arms: PERSON.walkPose(t * 2 * walk + 2.6, .7 * walk).arms }).svg;
}
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + salon(u, t, 0) + label(300, 230, 150, 110, "نور الصالة", ORANGE, at(u, .4, .5)); });
shot([17, 1], fly(W, [420, 470, 1.25], 1.8), function (u, d, t) { return pp() + salon(9, t, at(u, 0, .6)) + chip("السهرة خلصت", 470, 220, ORANGE, at(u, 1.4, .3)); });
// 18 · start his day at the same time, with the room bright
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + day(Z.wallClock(490, 150, 60, 7, 0, { col: ORANGE }) + bigCot(20, { eyes: at(u, .4, .6), kick: .3 })) + chip("7 الصبح", 490, 255, ORANGE, at(u, .5, .3)); }, { tr: "out" });
shot([18, 1], fly(W, [470, 200, 1.6], 1.8), function (u, d, t) { return pp() + day(Z.wallClock(490, 150, 60, 7, 0, { col: ORANGE }) + bigCot(20, { eyes: 1, kick: .3 })) + chip("7 الصبح", 490, 255, ORANGE, 1) + chip("كل يوم", 490, 320, INK, at(u, .6, .3), 20); });
shot([18, 2], fly([470, 200, 1.6], W, 1.8), function (u, d, t) { return pp() + day(Z.wallClock(490, 150, 60, 7, 0, { col: ORANGE }) + bigCot(20, { eyes: 1, kick: .5 })) + chip("7 الصبح", 490, 255, ORANGE, 1); });
// 19 · «طب ده بيعمل إيه جوه دماغه؟»
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.headCut({ x: HB[0], y: HB[1], s: HB[2], baby: 1, scn: 1 }) + q(530, 680, at(u, .2, .3), 110); }, { tr: "in" });
// 20 · daylight wakes the clock; the dark teaches his body to make the sleep hormone on its own
function split20(u, t, kn) { return '<rect x="0" y="393" width="640" height="393" fill="#2b3550" opacity=".22"/>' + Z.headCut({ x: 150, y: 20, s: .62, baby: 1, light: 1, scn: 1 }) + G("", Z.headCut({ x: 150, y: 412, s: .62, baby: 1, night: 1, path: 1, scn: .8 }), kn) + chip("نهار", 80, 50, "#c9922f", 1) + chip("ليل", 80, 440, BLUE, kn) + Z.line([[0, 393], [640, 393]], INK, 2); }
shot(20, camPath([320, 393, 1], [[.2, 1.8, [330, 200, 1.45]]]), function (u, d, t) { return pp() + split20(u, t, 0) + label(150 + 405 * .31, 20 + 402 * .31, 480, 90, "الساعة صحيت", ORANGE, at(u, 1.6, .5), 22); });
shot([20, 1], fly([330, 200, 1.45], [330, 590, 1.45], 1.8), function (u, d, t) { return pp() + split20(u, t, at(u, 0, .6)); });
shot([20, 2], fly([330, 590, 1.45], W, 1.8), function (u, d, t) { return pp() + split20(u, t, 1) + label(150 + 700 * .31, 412 + 560 * .31, 420, 740, "هرمون النوم", BLUE, at(u, .4, .5), 22); });
// 21 · the myth: keep him awake all day so he sleeps better at night… no: overtired, he wakes more
function awakeDay(t) { return day(bigCot(20, { eyes: 1, kick: .6 + .3 * Math.sin(t * 2.5), arm: "up", mouth: "o" })); }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + awakeDay(t) + chip("صاحي طول النهار", 450, 330, MUTE, at(u, .5, .3), 22); }, { tr: "out" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + awakeDay(t) + chip("صاحي طول النهار", 450, 330, MUTE, 1, 22) + chip("= نوم أحسن؟", 450, 400, MUTE, at(u, .2, .3), 22); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + awakeDay(t) + chip("صاحي طول النهار", 450, 330, MUTE, 1, 22) + chip("= نوم أحسن؟", 450, 400, MUTE, 1, 22) + cross(450, 365, 1.6, at(u, 0, .5)); });
shot([21, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(tiredMom(t) + bigCot(-150, { eyes: 0, mouth: "cry", kick: .8 + .2 * Math.sin(t * 4), arm: "up" })) + chip("تعبان زيادة", 200, 200, ORANGE, at(u, .3, .3)); }, { tr: "out" });
// 22 · he will still wake to feed at night, that's normal — but a boring night puts him back to sleep faster
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(Z.lamp(120, 596, 1.1, .7) + Z.momHold({ x: 380, y: 860, s: 1.7, bottle: 1, babyEyes: 1, face: { eyes: .55, look: [-.3, .8], mouth: "neutral" } })); }, { tr: "out" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(Z.lamp(120, 596, 1.1, .7) + Z.momHold({ x: 380, y: 860, s: 1.7, bottle: 1, babyEyes: .7, face: { eyes: .55, look: [-.3, .8], mouth: "smile" } })) + chip("طبيعي", 170, 230, OLIVE, at(u, .2, .3)) + check(280, 230, .6, at(u, .5, .5), OLIVE); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(bigCot(20, { eyes: 1 - at(u, .3, 1.5) }) + zzz(250, 400, t), .35, .5); });
shot([22, 3], fly(W, [250, 420, 1.35], 1.8), function (u, d, t) { return pp() + night(bigCot(20, {}) + zzz(250, 400, t), .35, .5) + chip("أسرع", 470, 200, BLUE, at(u, .4, .3)); });
// 23 · bottom line: light and play by day, dark and calm by night, the same start time, and around month 3 the clock sets
var TIPS = [["نور ولعب بالنهار", "#c9922f"], ["ضلمة وهدوء بالليل", BLUE], ["نفس ميعاد الصحيان", ORANGE]];
function tips(i, u0) { var s = ""; for (var k = 0; k <= i; k++) s += chip(TIPS[k][0], 340, 540 + k * 70, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 24) + check(120, 540 + k * 70, .5, k === i ? at(u0, .2, .5) : 1, INK); return s; }
function dialDN(t) { return Z.dial(320, 260, 170, { set: 1, ang: -1.2 + .6 * Math.sin(t * .4) }); }
shot(23, still(320, 393, 1), function (u, d, t) { return pp() + dialDN(t); }, { tr: "out" });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return pp() + dialDN(t) + tips(0, u); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return pp() + dialDN(t) + tips(1, u); });
shot([23, 3], still(320, 393, 1), function (u, d, t) { return pp() + dialDN(t) + tips(2, u); });
function charts(k) { return Z.sleepChart(70, 110, 500, 240, { k: 0, rows: 8 }) + G("", Z.sleepChart(70, 440, 500, 240, { k: 1, rows: 8 }), k) + chip("أول أسبوع", 320, 80, MUTE, 1) + chip("الشهر التالت", 320, 410, ORANGE, k) +
  T("6 م", 70, 378, 18, INK, 700, "start") + T("6 ص", 320, 378, 18, INK, 700) + T("6 م", 570, 378, 18, INK, 700, "end"); }
shot([23, 4], still(320, 393, 1), function (u, d, t) { return pp() + charts(0); }, { tr: "in" });
shot([23, 5], fly(W, [320, 500, 1.1], 1.8), function (u, d, t) { return pp() + charts(at(u, 0, .8)); });
// 24 · the oddest: your night milk carries the sleep hormone; day milk almost none
function milk(t, kn) { return '<rect x="320" y="0" width="320" height="786" fill="#2b3550" opacity=".2"/>' + Z.milkBottle(170, 640, 1.35, {}) + G("", Z.milkBottle(470, 640, 1.35, { night: 1 }), kn) + Z.dial(170, 120, 50, { set: 1, ang: -1.9 }) + G("", Z.dial(470, 120, 50, { set: 1, ang: 1.3 }), kn); }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + milk(t, at(u, .2, .6)) + chip("لبن الليل", 470, 230, BLUE, at(u, .6, .3)); }, { tr: "out" });
shot([24, 1], fly(W, [470, 470, 1.4], 1.8), function (u, d, t) { return pp() + milk(t, 1) + chip("لبن الليل", 470, 230, BLUE, 1) + label(470, 470, 560, 360, "هرمون النوم", BLUE, at(u, .6, .5), 24); });
shot([24, 2], fly([470, 470, 1.4], [170, 470, 1.4], 1.8), function (u, d, t) { return pp() + milk(t, 1) + chip("لبن النهار", 170, 230, "#c9922f", at(u, .6, .3)); });
shot([24, 3], fly([170, 470, 1.4], W, 1.8), function (u, d, t) { return pp() + milk(t, 1) + chip("لبن النهار", 170, 230, "#c9922f", 1) + chip("لبن الليل", 470, 230, BLUE, 1) + chip("تقريبًا مفيش", 170, 300, MUTE, at(u, .3, .3), 20); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: asleep all day in the sunny room, clock at one. line 1: night, clock at two, the baby kicking, the tired mother
  var s = Z.DEFS + '<g transform="translate(-16 0) scale(1)">';
  if (li === 0) s += day(Z.wallClock(490, 150, 60, 1, 0) + bigCot(20, {}) + zzz(250, 400, t));
  else s += night(Z.lamp(590, 596, 1.1, .9) + Z.wallClock(490, 150, 60, 2, 0) + tiredMom(t) + bigCot(-150, { eyes: 1, mouth: "o", kick: .7 + .3 * Math.sin(t * 3), arm: "up" }));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.dial(90, 150, 70, { set: 0 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.place(0, 0, .72, Z.headCut({ x: 0, y: 0, s: .62, baby: 1, light: 1, scn: 1 })) +
    Z.place(270, 30, .5, Z.cotBack() + Z.babySide({ x: 120, y: 98, s: .95 }) + Z.cotFront()) + Z.milkBottle(560, 240, .45, { night: 1 }) +
    callout("1", 150, 70, ease(u / .3)) + callout("2", 30, 140, ease(u / .3 - .5)) + callout("3", 420, 40, ease(u / .3 - 1)) + callout("4", 560, 150, ease(u / .3 - 1.5));
};
