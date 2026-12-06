window.CHUNKS = [[0.0, 0.5294], [0.0, 0.5122], [0.0, 0.3333, 0.7273], [0.0, 0.4194], [0.0, 0.4262, 0.6885], [0.0, 0.3137, 0.6275], [0.0, 0.5246, 0.6721], [0.0, 0.4722, 0.7778], [0.0, 0.2549, 0.5882], [0.0, 0.5714], [0.0, 0.463, 0.7593], [0.0, 0.2267, 0.6667], [0.0, 0.6, 0.8182], [0.0, 0.5429, 0.7571], [0.0, 0.3855, 0.7952], [0.0, 0.3265], [0.0, 0.2769, 0.7538], [0.0, 0.3855, 0.6988], [0.0, 0.386, 0.7018], [0.0, 0.5185, 0.9444], [0.0, 0.5208], [0.0, 0.3113, 0.6226, 0.8302], [0.0, 0.4655, 0.7241], [0.0, 0.202, 0.3939, 0.6768], [0.0, 0.3833, 0.7], [0.0], [0.0, 0.6304]];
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

// ── «سرطان القولون» — shots. Drawings in draw.js (CC.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move — dead still on one drawing, then an eased fly in onto the part being talked about.
// Life comes from the drawings: the polyp breathes and grows, bacteria drift, fibre sways, the DNA turns, steam rises.
var WIDE = [320, 393, 1];
var MANC = { shirt: "#c9a77c" };
function man(x, y, s, face, o) { o = o || {}; return PERSON.front(Object.assign({ x: x, y: y, s: s, outfit: "casual", breath: .5 + .5 * Math.sin(window.__t * 1.6), face: face || {}, head: { tilt: 2 * Math.sin(window.__t * .9) } }, o)).svg; }
function woman(x, y, s, face) { return PERSON.front({ x: x, y: y, s: s, outfit: "woman", breath: .5 + .5 * Math.sin(window.__t * 1.6 + 1), face: face || {}, head: { tilt: -2 * Math.sin(window.__t * .8) } }).svg; }
function face(x, y, sz, fc, k, fem) {   // a face in a framed box (iconBox look), breathing and blinking
  var bl = Math.sin(window.__t * 2.3) > .96 ? .05 : (fc.eyes || 1);
  return iconBox(x, y, sz, '<clipPath id="fc' + (++CLIPN) + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#fc' + CLIPN + ')">' +
    PERSON.head([0, sz * .1 + 2 * Math.sin(window.__t * 1.6)], sz / 80, 3 * Math.sin(window.__t * 1.1), { face: Object.assign({}, fc, { eyes: bl }), _of: fem ? { hair: "long", fem: true } : {} }, PERSON.colors) + '</g>', k);
}
function belly(cx, cy, sc, o, k) {   // the see-through window on his belly with the colon inside
  k = k == null ? 1 : k; if (k <= 0) return "";
  return G("", '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + f(150 * sc) + '" ry="' + f(165 * sc) + '" fill="#cfe0e4" opacity=".9" stroke="' + BLUE + '" stroke-width="2.5" stroke-dasharray="8 6"/>' +
    G('translate(' + cx + ' ' + cy + ') scale(' + sc + ') translate(-265 -205)', CC.colon(o)), k);
}
function pp(t) { return 1 + .06 * Math.sin(t * 3); }   // the polyp's slow pulse
var WX = 70, WY = 470, WW = 440, POLY = [WX + WW * .45 + 46 * .45, WY - 70 * .45];   // the wall block and where its polyp sits
function wallS(o) { return CC.wall(WX, WY, WW, o); }
function pencil(k) { return iconBox(150, 150, 190, G('rotate(35) translate(-10 30)', solid([[-14, -120], [14, -120], [14, 10], [0, 44], [-14, 10]], "#e9b949", 2) + '<path d="M-14 10 L0 44 L14 10 Z" fill="#e8cfa4" stroke="#2a2016" stroke-width="2"/><path d="M-4 33 L0 44 L4 33 Z" fill="#2a2016"/><rect x="-14" y="-138" width="28" height="18" fill="#c0b49c" stroke="#2a2016" stroke-width="2"/>'), k); }
function cal(x, y, txt, k, col) { return iconBox(x, y, 150, '<rect x="-48" y="-40" width="96" height="84" rx="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-48" y="-40" width="96" height="22" fill="' + (col || ORANGE) + '" stroke="' + INK + '" stroke-width="2.4"/>' +
  '<path d="M-28 -50 V-32 M28 -50 V-32" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' + N(txt, 0, 26, txt.length > 4 ? 26 : 34, INK), k); }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .9) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .36, sz, "#fbf8f1", 800)); }
function steam(x, y, t, n, k) { var s = ""; for (var i = 0; i < (n || 4); i++) { var u = (t * .5 + i / (n || 4)) % 1, xx = x - 50 + i * 32; s += '<path d="M' + f(xx) + ' ' + f(y - u * 90) + ' q10 -12 0 -24 t0 -24" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity="' + f((k == null ? 1 : k) * .8 * Math.sin(Math.PI * u)) + '"/>'; } return s; }
function pot(x, y, t, inner) {   // a steel pot on the boil with the broccoli in it
  return '<ellipse cx="' + x + '" cy="' + (y + 150) + '" rx="190" ry="20" fill="#2a2016" opacity=".15"/>' + solid([[x - 170, y], [x + 170, y], [x + 160, y + 140], [x - 160, y + 140]], "#b9bec4", 2.4, "volSoft") +
    '<ellipse cx="' + x + '" cy="' + y + '" rx="170" ry="34" fill="#7fa0b3" stroke="' + INK + '" stroke-width="2.4"/>' + inner +
    '<path d="M' + (x - 170) + ' ' + y + ' A170 34 0 0 0 ' + (x + 170) + ' ' + y + '" stroke="' + INK + '" stroke-width="2.4" fill="#b9bec4"/>' + R(x - 205, y + 20, 36, 16, "#55585f", 2, 6) + R(x + 169, y + 20, 36, 16, "#55585f", 2, 6) +
    (function () { var b = ""; for (var i = 0; i < 9; i++) { var u = (t * .9 + i / 9) % 1; b += '<circle cx="' + f(x - 140 + hash(i * 3) * 280) + '" cy="' + f(y + 4 - u * 16) + '" r="' + f(4 + 3 * hash(i)) + '" fill="#d8e6ee" stroke="' + INK + '" stroke-width="1" opacity="' + f(1 - u) + '"/>'; } return b; })() + steam(x, y - 30, t, 5);
}
function molecule(x, y, s, col, t) {   // a small ring molecule (sulforaphane drawn as a chain with S=O and N=C=S, simplified)
  var r = 16 * s, q = "", pts = []; for (var i = 0; i < 6; i++) { var a = i / 6 * Math.PI * 2 + Math.PI / 6 + .05 * Math.sin(t * 1.5); pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
  q += '<path d="M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="none" stroke="' + INK + '" stroke-width="' + f(3 * s) + '"/>';
  q += '<path d="M' + f(pts[0][0]) + ' ' + f(pts[0][1]) + ' l' + f(22 * s) + ' ' + f(-12 * s) + ' l' + f(22 * s) + ' ' + f(12 * s) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(3 * s) + '"/>' + C(pts[0][0] + 44 * s, pts[0][1], 7 * s, col || "#e9b949", 1.6) + C(pts[3][0] - 20 * s, pts[3][1] + 4 * s, 7 * s, BLUE, 1.6);
  return q;
}
function enzymeBlob(x, y, s, k, t) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var b = CC.blob(x, y, 28 * s, 12, .12, 9); b[3] = [x + 26 * s * Math.cos(.4 * Math.sin(t * 4)), y - 6 * s]; return G("", solid(b, "#8fb0c8", 1.8), k); }
function cigPack(x, y, s) { return G('translate(' + x + ' ' + y + ') scale(' + s + ')', solid([[-50, -70], [50, -70], [50, 70], [-50, 70]], "#f4efe4", 2.2, "volSoft") + R(-50, -70, 100, 40, "#a8302f", 2) + R(-34, -96, 14, 30, "#e7c28c", 1.6) + R(-34, -104, 14, 10, "#f4efe4", 1.4) + R(-12, -100, 14, 34, "#e7c28c", 1.6) + R(-12, -108, 14, 10, "#f4efe4", 1.4)); }
function rat(x, y, s) { return G('translate(' + x + ' ' + y + ') scale(' + s + ')', solid([[-40, 10], [-30, -12], [0, -20], [26, -14], [42, -2], [50, 6], [30, 16], [-20, 18]], "#b9b4ac", 2) + C(30, -16, 7, "#e6b9ae", 1.5) + C(40, -2, 2.4, INK, 0) + C(52, 6, 3, "#d98f8f", 1) + '<path d="M-40 10 q-30 6 -46 -14" stroke="#d98f8f" stroke-width="3" fill="none" stroke-linecap="round"/>' + '<path d="M50 6 l14 -4 M50 8 l14 4" stroke="' + INK + '" stroke-width="1"/>'); }
function scaleK(x, y, val, k) {   // a kitchen scale with the sandwich on it
  return solid([[x - 110, y], [x + 110, y], [x + 96, y + 70], [x - 96, y + 70]], "#e8e4dc", 2.2, "volSoft") + '<rect x="' + (x - 46) + '" y="' + (y + 18) + '" width="92" height="38" rx="5" fill="#2f3b36" stroke="' + INK + '" stroke-width="2"/>' +
    N(val, x, y + 48, 26, "#9fe0b0") + '<ellipse cx="' + x + '" cy="' + y + '" rx="120" ry="16" fill="#cfd3d6" stroke="' + INK + '" stroke-width="2"/>';
}
function sandwich(x, y, s) { return G('translate(' + x + ' ' + y + ') scale(' + s + ')', solid([[-110, 10], [-100, -6], [100, -6], [110, 10], [100, 26], [-100, 26]], "#d9a35e", 2) + CC.luncheon(-30, -10, 74, 2).replace(/^/, "") +
  '<path d="M-104 -10 Q-80 -22 -60 -10 Q-40 -22 -20 -10 Q0 -22 20 -10 Q40 -22 60 -10 Q80 -22 104 -10" stroke="#7aa14a" stroke-width="7" fill="none" stroke-linecap="round"/>' + solid([[-110, -16], [-96, -54], [0, -66], [96, -54], [110, -16]], "#e3b36e", 2) + '<path d="M-70 -48 l8 -3 M-20 -56 l8 -3 M40 -52 l8 -3" stroke="#f6e5c2" stroke-width="3" stroke-linecap="round"/>'); }
function lifeBar(x, y, w, base, extra, k, lab) {   // a lifespan bar: base years in grey, then extra years growing in green
  var s = '<g data-flat="1"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="40" rx="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' +
    '<rect x="' + x + '" y="' + y + '" width="' + f(w * base) + '" height="40" rx="6" fill="' + MUTE + '" stroke="' + INK + '" stroke-width="2"/>' +
    '<rect x="' + f(x + w * base) + '" y="' + y + '" width="' + f(w * extra * clamp(k)) + '" height="40" fill="#6f9a4e" stroke="' + INK + '" stroke-width="2"/></g>';
  return s + T(lab, x, y - 14, 22, INK, 800, "start");
}
function dots7(i, k) {   // the 7-things progress: seven circles, the current one orange
  var s = ""; for (var j = 0; j < 7; j++) { var x = 130 + j * 64, on = j === i, done = j < i; s += '<circle cx="' + x + '" cy="40" r="' + (on ? 22 : 16) + '" fill="' + (on ? ORANGE : done ? OLIVE : PAPER) + '" stroke="' + INK + '" stroke-width="2"/>' + N(String(j + 1), x, 40 + (on ? 9 : 7), on ? 24 : 18, on || done ? "#fbf8f1" : INK); }
  return G("", s, k);
}

// ── 4 · «الزائدة دي اسمها بوليب، بتبدأ مليمتر واحد، قد سن القلم الرصاص.»
shot(4, holdFly(WIDE, [POLY[0], POLY[1] + 60, 1.8], 2.0), function (u, d, t) {
  return paper() + wallS({ polyp: .55 * pp(t), bact: .25 }) + label(POLY[0], POLY[1] - 4, POLY[0] + 140, POLY[1] - 110, "بوليب", ORANGE, at(u, .5, .5), 26);
});
shot([4, 1], still(POLY[0], POLY[1] + 60, 1.8), function (u, d, t) {
  return paper() + wallS({ polyp: .55 * pp(t), bact: .25 }) + label(POLY[0], POLY[1] - 4, POLY[0] + 140, POLY[1] - 110, "بوليب", ORANGE, 1, 26) + numBox("1 mm", POLY[0] - 110, POLY[1] - 70, at(u, .1, .3), 22);
});
shot([4, 2], still(POLY[0], POLY[1] + 60, 1.8), function (u, d, t) {
  return paper() + wallS({ polyp: .55 * pp(t), bact: .25 }) + label(POLY[0], POLY[1] - 4, POLY[0] + 140, POLY[1] - 110, "بوليب", ORANGE, 1, 26) + G('translate(' + (POLY[0] - 95) + ' ' + (POLY[1] - 95) + ') scale(.55) translate(-150 -150)', pencil(at(u, .1, .35)));
});
// ── 5 · it grows over the years to a blueberry, and you feel nothing
shot(5, still(POLY[0], POLY[1] - 30, 1.5), function (u, d, t) {
  var g = .6 + 2.4 * at(u, .2, d + 1.4); return paper() + wallS({ polyp: g * (g > 2 ? 1 : pp(t)), bact: .25 }) + cal(130, 140, String(1 + Math.round(9 * at(u, .2, d + 1.4))), at(u, 0, .3)) + G("", T("سنين", 130, 240, 22, INK, 800), at(u, .1, .3));
});
shot([5, 1], still(POLY[0], POLY[1] - 30, 1.5), function (u, d, t) {
  return paper() + wallS({ polyp: 3, bact: .25 }) + iconBox(POLY[0] + 120, 240, 120, CC.blueberry(0, 0, 32, 3), at(u, 0, .3)) + label(POLY[0] + 22, POLY[1] - 75, POLY[0] - 60, 250, "قد التوتة", BLUE, at(u, .3, .5), 22);
});
shot([5, 2], fly([POLY[0], POLY[1] - 30, 1.5], WIDE, 1.5), function (u, d, t) {
  return paper() + wallS({ polyp: 3, bact: .25 }) + face(130, 140, 180, { mouth: "smile", brows: "neutral" }, at(u, .2, .3)) + chip("ولا عرض", 500, 140, MUTE, at(u, .8, .3));
});
// ── 6 · born 1990 → twice the risk of born 1950
shot(6, holdFly([320, 430, 1], [320, 400, 1.08], 2.2), function (u, d, t) {
  return paper() + cal(220, 170, "1950", at(u, 0, .3), MUTE) + cal(440, 170, "1990", at(u, .3, .3), ORANGE) + CC.bars(160, 640, [1, 2], [MUTE, ORANGE], ["1950", "1990"], at(u, .5, 1.4), 2, 120).replace(/<text[^>]*>(1950|1990)<\/text>/g, "") +
    G("", N("×2", 445, 330, 54, ORANGE), at(u, 1.8, .3));
});
// ── 7 · «طب الأبحاث بتقول إيه يوقفه؟ سبع حاجات.» — the seven foods appear in a grid
var GRID7 = [[130, 190], [320, 190], [510, 190], [130, 410], [320, 410], [510, 410], [320, 620]];
function seven(k, t) {
  var items = [
    function () { return CC.broccoli(0, 60, .62); }, function () { return CC.bowl(0, 0, 150, CC.heap(0, 8, 120, 20, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, 1, i); }, 2)); },
    function () { return CC.capsule(0, 0, .85, -15); }, function () { return CC.brazilNut(0, 0, 150, -10); }, function () { return CC.bowl(0, 0, 150, CC.berries(0, 0, 130, true), "#9fb7c3", "#c9d6dc"); },
    function () { return CC.sausage(0, 0, 130, -8) + cross(0, 0, 1.1, 1); }, function () { return CC.edamame(-10, 0, 140, -12) + CC.edamame(20, 30, 130, 8); }];
  var s = ""; for (var i = 0; i < 7; i++) { var kk = pop(clamp(k * 8 - i)); if (kk <= 0) continue; s += G('translate(' + GRID7[i][0] + ' ' + GRID7[i][1] + ') scale(' + f(kk) + ')', '<circle r="86" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 5"/>' + items[i]() + G("", callout(String(i + 1), -66, -66, 1, 17), 1)); }
  return s;
}
shot(7, still(320, 400, 1), function (u, d, t) { return paper() + G("", T("؟", 320, 420, 200, ORANGE, 800), 1 - at(u, .9, .3)) + seven(at(u, .9, d + 1.2), t); });
shot([7, 2], holdFly([320, 400, 1], [320, 410, 1.05], .2, 1.6), function (u, d, t) { return paper() + seven(1, t) + bigNum("7", "", 320, 780, at(u, 0, .3), ORANGE, 80); });
// ── 8 · one: broccoli — its enzyme switches on a compound called sulforaphane
hud(8, 22, function (u, t) {
  var i = 0, starts = [8, 11, 13, 14, 16, 17, 21]; for (var j = 0; j < 7; j++) if (t >= LN[starts[j]].start) i = j; return dots7(i, 1);
});
shot(8, still(300, 430, 1), function (u, d, t) { return paper() + appear(at(u, 0, .5), CC.broccoli(300, 720, 2.1)) + label(300, 420, 470, 250, "البروكلي", OLIVE, at(u, .4, .5), 26); });
shot([8, 1], holdFly([300, 430, 1], [220, 330, 1.6], .1, 1.6), function (u, d, t) {
  return paper() + CC.broccoli(300, 720, 2.1) + inset(220, 330, 110, enzymeBlob(-30, 0, 1.3, at(u, .9, .4), t) + T("إنزيم", -30, 70, 22, BLUE, 800), at(u, 1.3, .35));
});
shot([8, 2], still(220, 330, 1.6), function (u, d, t) {
  var k = at(u, .1, .8); return paper() + CC.broccoli(300, 720, 2.1) + inset(220, 330, 110, enzymeBlob(-40 + 10 * k, 0, 1.3, 1, t) + G("", molecule(40, -4, 1.1, ORANGE, t), k) + T("سلفورافان", 20, 72, 21, BLUE, 800), 1) +
    arrow(150, 330, 200, 330, BLUE, 3, at(u, 0, .4));
});
// ── 9 · studied for switching off genes that help tumours grow
shot(9, holdFly(WIDE, [300, 380, 1.15], 1.4), function (u, d, t) {
  var off = at(u, 1.1, .5), sw = '<rect x="470" y="160" width="80" height="120" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="490" y="' + f(lerp(180, 222, off)) + '" width="40" height="40" rx="6" fill="' + (off > .5 ? MUTE : ORANGE) + '" stroke="' + INK + '" stroke-width="2"/>';
  var tumor = ""; for (var i = 0; i < 9; i++) { var a = i * 2.4, r = 30 + 18 * hash(i), g = 1 - .45 * off; tumor += solid(CC.blob(220 + Math.cos(a) * r * 1.4, 620 + Math.sin(a) * r, 22 * g, 9, .1, i), "#c8443a", 1.6); }
  return paper() + CC.dna(60, 380, 520, t, 0, 0) + '<rect x="250" y="340" width="120" height="80" rx="10" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 7"/>' + T("جين", 310, 330, 22, ORANGE, 800) + sw +
    G("", tumor, 1 - .5 * off) + label(240, 600, 420, 690, "الورم", ORANGE, at(u, .4, .5), 22);
});
// ── 10 · cooking kills the enzyme; a pinch of mustard seed brings it back
shot(10, still(320, 420, 1), function (u, d, t) {
  return paper() + pot(320, 420, t, CC.broccoli(300, 470, 1.1)) + enzymeBlob(470, 220, 1.3, 1 - at(u, .8, .5), t) + cross(470, 220, 1.2, at(u, .9, .5)) + T("إنزيم", 470, 290, 22, BLUE, 800);
});
shot([10, 1], still(320, 420, 1), function (u, d, t) {
  var seeds = "", fall = at(u, .2, 1.4); for (var i = 0; i < 26; i++) { var y0 = 150 + hash(i * 9) * 40, y1 = 470 + hash(i * 4) * 70; seeds += CC.mustardSeed(250 + hash(i * 3) * 160, lerp(y0, y1, clamp(fall * 1.3 - hash(i) * .3)), 6); }
  return paper() + CC.bowl(320, 520, 360, CC.broccoli(330, 600, .95) + CC.broccoli(240, 590, .8), "#e8e2d4", "#d9d3c4") + seeds +
    G('translate(470 150) rotate(' + f(-40 + 10 * Math.sin(t * 6)) + ')', solid([[-40, -20], [30, -26], [40, 0], [30, 26], [-40, 20]], "#c99a2e", 2) + T("مستردة", 0, 8, 18, "#fbf8f1", 800));
});
shot([10, 2], still(320, 420, 1), function (u, d, t) {
  var seeds = ""; for (var i = 0; i < 26; i++) seeds += CC.mustardSeed(250 + hash(i * 3) * 160, 470 + hash(i * 4) * 70, 6);
  return paper() + CC.bowl(320, 520, 360, CC.broccoli(330, 600, .95) + CC.broccoli(240, 590, .8), "#e8e2d4", "#d9d3c4") + seeds + enzymeBlob(470, 220, 1.3, at(u, 0, .4), t) + check(540, 220, 1.1, at(u, .4, .4), "#4f8a5a") + T("إنزيم", 470, 290, 22, BLUE, 800);
});
// ── 11 · two: fava beans and lentils — their fibre feeds the good bacteria that guard the colon lining
shot(11, still(320, 380, 1), function (u, d, t) {
  return paper() + appear(at(u, 0, .4), CC.bowl(180, 360, 250, CC.heap(180, 372, 210, 34, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, 1.4, i); }, 2))) +
    appear(at(u, .5, .4), CC.bowl(460, 360, 250, CC.heap(460, 372, 210, 90, function (x, y, i) { return CC.lentil(x, y, hash(i) * 180, 1.3, i); }, 5))) +
    label(180, 350, 120, 210, "فول", OLIVE, at(u, .4, .5), 24) + label(460, 350, 520, 210, "عدس", ORANGE, at(u, .9, .5), 24);
});
shot([11, 1], fly([320, 380, 1], [300, 470, 1.35], 1.6), function (u, d, t) {
  return paper() + G("", CC.bowl(180, 160, 220, CC.heap(180, 172, 180, 26, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, 1.3, i); }, 2)) + CC.bowl(460, 160, 220, CC.heap(460, 172, 180, 60, function (x, y, i) { return CC.lentil(x, y, hash(i) * 180, 1.2, i); }, 5)), 1 - at(u, .3, .6)) +
    wallS({ bact: at(u, .3, .8), fiber: at(u, .6, 1.4), butyrate: at(u, 1.8, 1), seed: 3 }) + label(130, 440, 150, 330, "ألياف", "#6f8a3c", at(u, 1.6, .5), 22) + label(250, 452, 330, 300, "بكتيريا", "#4f8a5a", at(u, 2.0, .5), 22);
});
shot([11, 2], still(300, 470, 1.35), function (u, d, t) {
  return paper() + wallS({ bact: 1, fiber: 1, butyrate: 1, seed: 3 }) + label(130, 440, 150, 330, "ألياف", "#6f8a3c", 1, 22) + label(250, 452, 330, 300, "بكتيريا", "#4f8a5a", 1, 22) + label(90, 500, 160, 650, "بطانة القولون", OLIVE, at(u, .2, .5), 22);
});
// ── 12 · every extra 10 g of fibre a day cuts the risk about 10%
shot(12, still(320, 400, 1), function (u, d, t) {
  var g = Math.round(10 * at(u, .3, 1.2));
  return paper() + scaleK(220, 520, g + " g", 1) + CC.bowl(220, 470, 180, CC.heap(220, 480, 150, 50, function (x, y, i) { return CC.lentil(x, y, hash(i) * 180, 1.1, i); }, 5)) +
    CC.bars(400, 620, [1, .9], [ORANGE, "#6f9a4e"], ["", ""], 1, 1, 70).replace(/<text[^>]*><\/text>/g, "") + T("الخطر", 470, 660, 22, INK, 800);
});
shot([12, 2], still(320, 400, 1), function (u, d, t) {
  return paper() + scaleK(220, 520, "10 g", 1) + CC.bowl(220, 470, 180, CC.heap(220, 480, 150, 50, function (x, y, i) { return CC.lentil(x, y, hash(i) * 180, 1.1, i); }, 5)) +
    CC.bars(400, 620, [1, .9], [ORANGE, "#6f9a4e"], ["", ""], 1, 1, 70).replace(/<text[^>]*><\/text>/g, "") + T("الخطر", 470, 660, 22, INK, 800) + numBox("−10%", 470, 240, at(u, 0, .3), 32) + arrow(470, 270, 520, 360, "#4f8a5a", 4, at(u, .2, .4));
});
// ── 13 · three: a probiotic with several strains; a review of trials linked it to fewer polyps
shot(13, holdFly([320, 380, 1], [320, 360, 1.15], 1.2), function (u, d, t) { return paper() + appear(at(u, 0, .4), CC.capsule(320, 330, 2.2, -12)) + label(420, 320, 500, 520, "أنواع بكتيريا", "#4f8a5a", at(u, 1.2, .5), 22); });
shot([13, 1], still(320, 393, 1), function (u, d, t) {
  var k = at(u, .3, 1.4), P2 = [WX + WW * .2 + 46 * .3, WY - 70 * .3], P3 = [WX + WW * .78 + 46 * .6, WY - 70 * .6];
  return paper() + wallS({ bact: 1, polyp: 1.5 * pp(t), seed: 7 }) + G("", CC.polyp(P2[0], P2[1], 1.3) + CC.polyp(P3[0], P3[1], 1.6), 1 - k) + CC.capsule(470, 170, .9, -12) +
    label(POLY[0], POLY[1] - 14, 200, 230, "زوايد أقل", ORANGE, at(u, 1.4, .5), 22);
});
// ── 14 · four: one Brazil nut a day — its selenium helps fix DNA copying errors
shot(14, still(320, 360, 1), function (u, d, t) { return paper() + appear(at(u, 0, .4), CC.brazilNut(320, 330, 380, -10 + 2 * Math.sin(t))) + label(300, 330, 140, 520, "بندق برازيلي", OLIVE, at(u, .6, .5), 24) + chip("1 في اليوم", 470, 180, OLIVE, at(u, 1.0, .3)); });
shot([14, 1], fly([320, 360, 1], [320, 430, 1], 1.6), function (u, d, t) {
  var dots = ""; for (var i = 0; i < 8; i++) { var k = clamp(at(u, .4, 1.6) * 1.4 - i * .06); dots += G("", tag("Se", lerp(330, 120 + i * 60, k), lerp(320, 520 + 20 * Math.sin(t * 2 + i), k), 1, 16, BLUE), k > 0 ? 1 : 0); }
  return paper() + CC.brazilNut(320, 330, 380, -10) + G("", CC.dna(60, 580, 520, t, 1, 0), at(u, .6, .5)) + dots + T("سيلينيوم", 500, 230, 24, BLUE, 800);
});
shot([14, 2], still(320, 520, 1.25), function (u, d, t) {
  var fx = at(u, .9, .4); return paper() + CC.brazilNut(320, 330, 380, -10) + CC.dna(60, 580, 520, t, 1, fx) + label(373 + 0, 560, 470, 430, fx > .5 ? "اتصلّحت" : "غلطة", fx > .5 ? "#4f8a5a" : ORANGE, at(u, .1, .4), 22) + tag("Se", 330, 660, 1, 18, BLUE);
});
// ── 15 · stop at two: selenium builds up in the body
shot(15, still(320, 400, 1), function (u, d, t) {
  var s = paper(); for (var i = 0; i < 2; i++) s += CC.brazilNut(200, 250 + i * 70, 200, -8); s += check(200, 420, 1.2, at(u, .3, .4), "#4f8a5a") + T("2", 200, 160, 40, OLIVE, 800);
  var n = Math.round(lerp(2, 8, at(u, .8, 1.6))); for (var j = 0; j < n; j++) s += CC.brazilNut(460 + (j % 2) * 40 - 20, 220 + j * 38, 150, -8 + j * 7);
  return s + (u > 2.0 ? cross(460, 400, 1.6, at(u, 2.0, .4)) : "");
});
shot([15, 1], still(320, 400, 1), function (u, d, t) {
  var lv = at(u, .1, d + .5); return paper() + iconBox(320, 400, 300, '<path d="M-60 -110 H60 V-90 Q90 -80 90 -40 V110 H-90 V-40 Q-90 -80 -60 -90 Z" fill="#e9eef0" stroke="' + INK + '" stroke-width="2.4" opacity=".9"/>' +
    '<rect x="-88" y="' + f(108 - 200 * lv) + '" width="176" height="' + f(200 * lv) + '" fill="' + BLUE + '" opacity=".7"/>' + T("Se", 0, 20, 40, "#fbf8f1", 800) + '<path d="M88 ' + f(108 - 200 * .8) + ' h20" stroke="' + ORANGE + '" stroke-width="4"/>', 1) + chip("بيتراكم", 320, 640, ORANGE, at(u, .3, .3));
});
// ── 16 · five: frozen berries — feed good gut bacteria, calm inflammation
shot(16, still(320, 400, 1), function (u, d, t) { return paper() + appear(at(u, 0, .4), CC.bowl(320, 420, 420, CC.berries(320, 420, 380, true), "#9fb7c3", "#c9d6dc")) + label(240, 380, 140, 220, "توت", "#8e2433", at(u, .5, .5), 24) + chip("مجمّد", 470, 200, BLUE, at(u, .8, .3)); });
shot([16, 1], still(320, 393, 1), function (u, d, t) { return paper() + wallS({ bact: .4 + .6 * at(u, .2, 1.4), inflame: .8, seed: 5 }) + iconBox(520, 140, 150, CC.berries(0, 20, 120, false), 1) + label(250, 452, 330, 300, "بكتيريا كويسة", "#4f8a5a", at(u, .6, .5), 22); });
shot([16, 2], still(320, 393, 1), function (u, d, t) { return paper() + wallS({ bact: 1, inflame: .8 * (1 - at(u, .1, 1.4)), seed: 5 }) + iconBox(520, 140, 150, CC.berries(0, 20, 120, false), 1) + label(110, 500, 160, 660, "الالتهاب بيهدى", ORANGE, at(u, .3, .5), 22); });
// ── 17 · six: cut processed meat and alcohol — luncheon, sausage, pastrami are Group 1 carcinogens
shot(17, holdFly([320, 400, 1], [320, 420, 1.08], 1.5), function (u, d, t) {
  return paper() + appear(at(u, 0, .4), CC.luncheon(170, 260, 110, 4)) + appear(at(u, .3, .4), CC.sausage(440, 400, 270, -8 + Math.sin(t))) + appear(at(u, .6, .4), CC.pastrami(220, 600, 190)) +
    G('translate(500 600)', solid([[-24, -90], [24, -90], [24, -40], [40, -10], [40, 90], [-40, 90], [-40, -10], [-24, -40]], "#5e7d4a", 2.2, "volSoft") + R(-30, 10, 60, 50, "#e9dcc0", 1.6), at(u, .9, .4));
});
shot([17, 1], still(320, 420, 1.08), function (u, d, t) {
  return paper() + CC.luncheon(170, 260, 110, 4) + CC.sausage(440, 400, 270, -8 + Math.sin(t)) + CC.pastrami(220, 600, 190) +
    label(170, 260, 90, 140, "لانشون", ORANGE, at(u, .1, .4), 22) + label(440, 400, 540, 300, "سجق", ORANGE, at(u, .5, .4), 22) + label(220, 600, 120, 720, "بسطرمة", ORANGE, at(u, .9, .4), 22);
});
shot([17, 2], still(320, 420, 1.08), function (u, d, t) {
  return paper() + dim(.5, CC.luncheon(170, 260, 110, 4) + CC.sausage(440, 400, 270, -8) + CC.pastrami(220, 600, 190)) + tag("مسرطن – المجموعة 1", 320, 430, at(u, .1, .3), 30, ORANGE) + T("منظمة الصحة العالمية", 320, 490, 18, INK, 700);
});
// ── 18 · every 50 g a day, about one luncheon sandwich, raises the risk 18%
shot(18, still(320, 420, 1), function (u, d, t) { return paper() + scaleK(320, 520, Math.round(50 * at(u, .2, 1.2)) + " g", 1) + sandwich(320, 480, at(u, 0, .4) * 1.1); });
shot([18, 1], still(320, 420, 1), function (u, d, t) { return paper() + scaleK(320, 520, "50 g", 1) + sandwich(320, 480, 1.1) + label(300, 440, 460, 280, "سندوتش لانشون", ORANGE, at(u, .1, .5), 22); });
shot([18, 2], holdFly([320, 420, 1], [320, 380, 1.1], .4, 1.6), function (u, d, t) { return paper() + scaleK(320, 520, "50 g", 1) + sandwich(320, 480, 1.1) + numBox("+18%", 320, 230, at(u, 0, .3), 44) + arrow(420, 260, 470, 170, ORANGE, 5, at(u, .3, .4)); });
// ── 19 · myth: as dangerous as cigarettes? No.
shot(19, still(320, 420, 1), function (u, d, t) { return paper() + man(320, 640, 1.25, { mouth: "o", brows: "raised", eyes: 1.2 }) + CC.sausage(170, 260, 160, -12) + cigPack(480, 270, .9) + G("", T("=", 320, 290, 70, INK, 800), at(u, .9, .3)); });
shot([19, 1], still(320, 420, 1), function (u, d, t) { return paper() + man(320, 640, 1.25, { mouth: "frown", brows: "worried" }) + CC.sausage(170, 260, 160, -12) + cigPack(480, 270, .9) + T("=", 320, 290, 70, INK, 800) + chip("نفس الخطر؟", 320, 140, INK, at(u, .1, .3)); });
shot([19, 2], still(320, 420, 1), function (u, d, t) { return paper() + man(320, 640, 1.25, { mouth: "neutral", brows: "raised" }) + CC.sausage(170, 260, 160, -12) + cigPack(480, 270, .9) + T("=", 320, 290, 70, INK, 800) + cross(320, 280, 1.6, at(u, 0, .4)); });
// ── 20 · it means the evidence is certain, not that the risk is the same size
shot(20, still(320, 400, 1), function (u, d, t) {
  var k = at(u, .2, 1); return paper() + T("الدليل", 320, 150, 28, BLUE, 800) + CC.sausage(130, 220, 120, -8) + cigPack(130, 330, .5) +
    '<g data-flat="1"><rect x="210" y="200" width="' + f(330 * k) + '" height="34" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/><rect x="210" y="310" width="' + f(330 * k) + '" height="34" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/></g>' + (k > .9 ? T("أكيد", 470, 280, 22, BLUE, 800) : "");
});
shot([20, 1], still(320, 400, 1), function (u, d, t) {
  var k = at(u, .2, 1.2); return paper() + T("الدليل", 320, 150, 28, BLUE, 800) + CC.sausage(130, 220, 120, -8) + cigPack(130, 330, .5) +
    '<g data-flat="1"><rect x="210" y="200" width="330" height="34" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/><rect x="210" y="310" width="330" height="34" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/></g>' +
    T("حجم الخطر", 320, 470, 28, ORANGE, 800) + CC.sausage(130, 540, 120, -8) + cigPack(130, 650, .5) +
    '<g data-flat="1"><rect x="210" y="520" width="' + f(40 * k) + '" height="34" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/><rect x="210" y="630" width="' + f(330 * k) + '" height="34" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/></g>';
});
// ── 21 · seven: edamame — rat studies gave soy a bad name, studies in people tie it to a healthier colon
shot(21, still(320, 400, 1), function (u, d, t) { return paper() + appear(at(u, 0, .4), CC.edamame(250, 300, 260, -14 + Math.sin(t)) + CC.edamame(390, 420, 240, 10) + CC.edamame(260, 560, 250, -4)) + label(300, 300, 470, 170, "إدامامي", OLIVE, at(u, .6, .5), 24) + chip("فول صويا أخضر", 320, 700, OLIVE, at(u, 1.1, .3)); });
shot([21, 1], still(320, 400, 1), function (u, d, t) { return paper() + dim(.6, CC.edamame(250, 300, 260, -14) + CC.edamame(390, 420, 240, 10) + CC.edamame(260, 560, 250, -4)) + iconBox(320, 360, 260, rat(0, 10, 2 + .03 * Math.sin(t * 5)), at(u, 0, .3)) + chip("سمعة وحشة", 320, 560, MUTE, at(u, .6, .3)); });
shot([21, 2], still(320, 420, 1), function (u, d, t) { return paper() + man(320, 680, 1.35, { mouth: "smile" }) + CC.edamame(150, 260, 160, -14) + CC.edamame(500, 260, 150, 12) + iconBox(540, 470, 120, rat(0, 10, .9), 1).replace(/<g/, '<g opacity=".5"') + cross(540, 470, .9, 1); });
shot([21, 3], holdFly([320, 420, 1], [320, 470, 1.15], .3, 1.4), function (u, d, t) { return paper() + man(320, 680, 1.35, { mouth: "smile" }) + belly(320, 590, .52, {}, 1) + check(450, 420, 1.3, at(u, .3, .5), "#4f8a5a") + CC.edamame(150, 260, 160, -14); });
// ── 22 · bottom line: lots of fibre, good bacteria, less processed meat
var REC = [[150, 300], [320, 520], [490, 300]];
shot(22, still(320, 410, 1), function (u, d, t) { return paper() + G('translate(150 330)', CC.bowl(0, 0, 200, CC.heap(0, 10, 160, 30, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, 1.2, i); }, 2)), 1) + T("ألياف كتير", 150, 460, 26, OLIVE, 800); });
shot([22, 1], still(320, 410, 1), function (u, d, t) { return paper() + G('translate(150 330)', CC.bowl(0, 0, 200, CC.heap(0, 10, 160, 30, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, 1.2, i); }, 2)), 1) + T("ألياف كتير", 150, 460, 26, OLIVE, 800) + CC.capsule(470, 330, 1.05, -12) + T("بكتيريا كويسة", 470, 460, 26, BLUE, 800); });
shot([22, 2], still(320, 410, 1), function (u, d, t) { return paper() + G('translate(150 330)', CC.bowl(0, 0, 200, CC.heap(0, 10, 160, 30, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, 1.2, i); }, 2)), 1) + T("ألياف كتير", 150, 460, 26, OLIVE, 800) + CC.capsule(470, 330, 1.05, -12) + T("بكتيريا كويسة", 470, 460, 26, BLUE, 800) +
  CC.sausage(320, 600, 200, -6 + Math.sin(t)) + arrow(450, 560, 450, 660, ORANGE, 5, at(u, .2, .4)) + T("مصنعة أقل", 320, 700, 26, ORANGE, 800); });
// ── 23 · the oddest: start at 20 → up to 13 more years; even at 80 → 3.5 more
shot(23, still(320, 400, 1), function (u, d, t) { return paper() + man(160, 640, 1.0, { mouth: "smile" }) + face(470, 200, 180, { mouth: "smile", brows: "raised" }, at(u, .2, .3)); });
shot([23, 1], still(320, 400, 1), function (u, d, t) { return paper() + man(160, 700, .85, { mouth: "smile" }) + lifeBar(250, 300, 360, .6, 0, 0, "من سن 20") + numBox("20", 210, 170, 1, 28); });
shot([23, 2], still(320, 400, 1), function (u, d, t) { return paper() + man(160, 700, .85, { mouth: "grin" }) + lifeBar(250, 300, 360, .6, .3, at(u, .1, 1.4), "من سن 20") + numBox("+13", 520, 240, at(u, 1.2, .3), 30); });
shot([23, 3], holdFly([320, 400, 1], [380, 450, 1.1], .2, 1.6), function (u, d, t) { return paper() + man(160, 700, .85, { mouth: "smile" }) + lifeBar(250, 300, 360, .6, .3, 1, "من سن 20") + numBox("+13", 520, 240, 1, 30) +
  lifeBar(250, 500, 360, .82, .08, at(u, .3, 1.2), "من سن 80") + numBox("+3.5", 560, 440, at(u, 1.3, .3), 26); });
// ── 24 · don't skip the colonoscopy: polyps are removed before they become cancer
shot(24, still(330, 400, 1), function (u, d, t) { var k = at(u, .2, 1.4); return paper() + CC.lumen(330, 380, 420, t) + G('translate(330 400) scale(1.6) translate(-330 -400)', CC.polyp(380, 430, 3)) + CC.scopeTip(lerp(80, 250, k), lerp(640, 520, k), 1.5, -20) + label(150, 620, 120, 720, "منظار", "#fbf8f1", at(u, .9, .5), 24); });
shot([24, 1], still(330, 400, 1), function (u, d, t) { var k = at(u, .2, 1.4); return paper() + CC.lumen(330, 380, 420, t) + G("", G('translate(330 400) scale(1.6) translate(-330 -400)', CC.polyp(380, 430, 3)), 1 - at(u, 1.0, .5)) + CC.scopeTip(250, 520, 1.5, -20, k) + (u > 1.2 ? check(460, 300, 1.4, at(u, 1.2, .4), "#fbf8f1") : ""); });
shot([24, 2], holdFly([330, 400, 1], [330, 400, .85], .2, 1.6), function (u, d, t) { return paper() + CC.lumen(330, 380, 420, t) + CC.scopeTip(250, 520, 1.5, -20, 1) + tag("اتشالت", 460, 300, at(u, 0, .3), 28, "#4f8a5a"); });

// ── opening card (hook lines 0–2), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; CLIPN = 0;
  var s = '<rect width="608" height="660" fill="none"/>';
  if (li === 0) { var k = clamp((t - .2) / .5); return s + man(304, 600, 1.55, { mouth: "smile" }) + belly(304, 508, .56, { polyp: { u: .78, r: 5 + 2 * Math.sin(t * 3) } }, k) + label(366, 520, 520, 380, "القولون", OLIVE, clamp((t - .8) / .5), 26); }
  if (li === 1) { var l = LN[1], g = .3 + 2.7 * clamp((t - l.start) / (l.end - l.start + .6)); return s + G('translate(-40 140)', CC.wall(60, 380, 440, { polyp: g, bact: .25 })) + cal(470, 110, "10", 1) + T("سنين", 470, 200, 22, INK, 800); }
  var l2 = LN[2], k2 = clamp((t - l2.start) / .5), k3 = clamp((t - l2.start - 2.6) / .5);
  return s + man(190, 610, 1.1, { mouth: "frown", brows: "worried" }) + woman(430, 610, 1.08, { mouth: "frown", brows: "worried" }) + numBox("#1", 190, 120, k2, 40) + numBox("#2", 430, 120, k3, 40) + G("", T("تحت الـ50", 304, 200, 26, ORANGE, 800), k2);
};
SCENE.bumper = function (u, t) { return G('translate(90 105) scale(.52) translate(-265 -205)', CC.colon({ polyp: { u: .78, r: 7 } })); };
SCENE.outro = function (svg, u, t) {
  window.__t = t; return G('translate(150 140) scale(.95) translate(-265 -205)', CC.colon({ polyp: { u: .78, r: 6 } })) + CC.broccoli(330, 250, .55) + G('translate(470 200)', CC.bowl(0, 0, 120, CC.heap(0, 6, 100, 16, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, .8, i); }, 2)), 1) +
    callout("1", 230, 70, ease(u / .3)) + callout("2", 330, 120, ease(u / .3 - .5)) + callout("3", 470, 150, ease(u / .3 - 1));
};
