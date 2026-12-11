window.CHUNKS = [[0.0, 0.2833, 0.75], [0.0, 0.4545], [0.0, 0.5455], [0.0, 0.4194], [0.0, 0.1702, 0.4787, 0.7766], [0.0, 0.4062], [0.0, 0.2816, 0.4175, 0.6602, 0.8447], [0.0, 0.2692, 0.4615, 0.7051], [0.0, 0.2222, 0.4306, 0.7361], [0.0, 0.2667, 0.4933, 0.64], [0.0, 0.3947], [0.0, 0.5], [0.0, 0.3488], [0.0, 0.3582, 0.4776, 0.6866], [0.0, 0.2105, 0.5789], [0.0, 0.2281, 0.5439, 0.6842], [0.0, 0.2909, 0.4182, 0.7455], [0.0, 0.3273, 0.5273, 0.7091], [0.0, 0.3404, 0.6809, 0.9362], [0.0, 0.1977, 0.3372, 0.5465, 0.8721], [0.0, 0.2051, 0.4103, 0.6026], [0.0, 0.1728, 0.4815, 0.6543], [0.0, 0.1446, 0.3253, 0.7108], [0.0, 0.1731, 0.6923], [0.0, 0.1562, 0.4479, 0.6354, 0.8125], [0.0, 0.2674, 0.4302, 0.7442, 0.8256], [0.0], [0.0, 0.6304]];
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

// ── «الحشيش بيدمّن بجد؟» — shots. Drawings in draw.js (WD.*, traced from real pictures, see ../refs/SOURCES.md), people from
// the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being
// talked about and back out. The life is in the drawing: vesicles drift, keys travel, THC spreads, the train runs, eyes blink.
var Z = WD, ZC = Z.C, PK = PERSON;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function HD(o) { return PK.front(o).joints.head; }
var YOUNG = { base: "casual", colors: { shirt: "#5f7d8c", shirtD: "#46606d", pants: "#3e4a5a", pantsD: "#2c3542" } };
function br(t, o, x, y, s) { return Z.place(x == null ? 10 : x, y == null ? 90 : y, s || 1, Z.brain(o || {})); }      // the brain, front of the head on the right
function syn(o) { return Z.place(20, 40, 1, Z.synapse(o || {})); }
var BP = function (k) { var p = Z.BRAINPT[k]; return [10 + p[0], 90 + p[1]]; };            // a brain landmark in panel units
function man(t, o) { o = Object.assign({ legs: "stand", outfit: YOUNG, breath: .5 + .5 * Math.sin(t * 1.6) }, o); return PK.front(o).svg; }

// 4 · hashish, bango, the plant they come from, THC
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hashish(60, 560, .95 * pop(at(u, .1, .5)) || .001) + Z.bango(480, 590, pop(at(u, .5, .5)) || .001) + label(170, 570, 140, 700, "حشيش", "#6b4a33", at(u, .4, .4), 24) + label(470, 580, 520, 700, "بانجو", OLIVE, at(u, .8, .4), 24) + Z.leaf(320, 300, .95 * at(u, .2, .8), 0); });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hashish(60, 560, .95) + Z.bango(480, 590, 1) + Z.leaf(320, 300, .95, 0) + label(170, 570, 140, 700, "حشيش", "#6b4a33", 1, 24) + label(470, 580, 520, 700, "بانجو", OLIVE, 1, 24) + G('translate(320 440) scale(' + f(1 + 2 * (1 - pop(at(u, .1, .45)))) + ')', Z.stamp(0, 0, 1, "ممنوع"), at(u, .1, .25)); });
shot([4, 2], fly(W, [320, 260, 1.5], 1.8), function (u, d, t) { return pp() + Z.leaf(320, 300, .95, 0) + Z.hashish(60, 560, .95) + Z.bango(480, 590, 1) + label(320, 100, 470, 80, "القنّب", OLIVE, at(u, 1.2, .5), 22); });
shot([4, 3], still(320, 260, 1.5), function (u, d, t) { return pp() + Z.leaf(320, 300, .95, 0) + label(320, 100, 470, 80, "القنّب", OLIVE, 1, 22) + '<circle cx="320" cy="230" r="' + f(150 * at(u, 0, .5)) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3" opacity=".96"/>' + G("", Z.thc(232, 236, .75), at(u, .3, .5)) + chip("THC", 320, 330, ORANGE, at(u, .6, .3), 22); });
// 5 · «طب المادة دي بتعمل إيه جوه المخ؟» — the brain cut open, THC starts to spread
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + br(t, { dots: .15 + .5 * at(u, .3, d) }) + q(540, 160, at(u, .3, .3)); }, { tr: "fade" });
// 6 · the brain's own key opening locks on the nerves; it sets mood, memory and fear
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + br(t, {}) + label(BP("cortex")[0], BP("cortex")[1] + 40, 520, 70, "خلايا عصبية", "#a44c40", at(u, .3, .5), 22); });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + syn({ mode: "natural" }) + label(20 + 213, 40 + 520, 110, 650, "المفتاح", OLIVE, at(u, .3, .5), 24); }, { tr: "in" });
shot([6, 2], fly(W, [320, 430, 1.6], 1.8), function (u, d, t) { return pp() + syn({ mode: "natural" }) + label(20 + 213, 40 + 520, 110, 650, "المفتاح", OLIVE, 1, 24) + label(320, 426, 470, 330, "القفل", BLUE, at(u, 1.3, .5), 22); });
shot([6, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + br(t, { hi: "mood" }) + label(330, 280, 470, 70, "المزاج", OLIVE, at(u, .3, .5), 24); }, { tr: "out" });
shot([6, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + br(t, { hi: "fear" }) + label(330, 280, 470, 70, "المزاج", OLIVE, 1, 24) + label(BP("hip")[0], BP("hip")[1], 140, 640, "الذاكرة", BLUE, at(u, .2, .5), 24) + label(BP("amy")[0], BP("amy")[1], 540, 640, "الخوف", ORANGE, at(u, .6, .5), 24); });
// 7 · THC: a fake copy of the key — same locks, stays much longer
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + syn({ mode: "thc", k: .35 * at(u, 0, d) }) + G("", Z.thc(380, 180, .6), at(u, .2, .4)) + chip("نسخة مضروبة", 470, 720, ORANGE, at(u, .5, .3)); }, { tr: "in" });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + syn({ mode: "thc", k: .35 + .65 * at(u, 0, d) }) + chip("نسخة مضروبة", 470, 720, ORANGE, 1); });
shot([7, 3], fly(W, [320, 440, 1.7], 1.8), function (u, d, t) { return pp() + syn({ mode: "thc", k: 1 }) + label(405, 472, 520, 600, "مستني جوه", ORANGE, at(u, 1.3, .5), 22); });
// 8 · like someone with a copy of your apartment key
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.door(300, 420, .95, {}) + Z.key(480, 160, 1.6 * pop(at(u, .3, .5)) || .001, -20, ORANGE, true) + chip("نسخة", 480, 260, ORANGE, at(u, .6, .3)); }, { tr: "fade" });
shot([8, 1], fly(W, [380, 480, 1.7], 1.8), function (u, d, t) { return pp() + Z.door(300, 420, .95, { key: "copy" }) + label(430, 476, 520, 640, "مفتاح شقتك", OLIVE, at(u, 1.3, .5), 22); });
shot([8, 2], fly([380, 480, 1.7], W, 1.8), function (u, d, t) { return pp() + Z.door(300, 420, .95, { key: "copy", open: .25 * at(u, .4, 1.4) }); });
shot([8, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.door(300, 420, .95, { key: "copy", open: .25 }) + Z.clock(140, 140, 60, 3, 10 + u * 20) + cross(500, 140, 1, at(u, .3, .5)); });
// 9 · it turns on its user: anxiety, terror, everyone watching
function scared(t, k) { var o = { x: 320, y: 560, s: 1.3, head: { turn: -.2 * k, tilt: -6 * k }, face: { eyes: 1 + .25 * k, look: [-.8 * k, -.1], brows: k > .5 ? "worried" : "neutral", mouth: k > .5 ? "o" : "neutral" } }, h = HD(Object.assign({ legs: "stand", outfit: YOUNG }, o));
  o.arms = k > .5 ? [{ to: [h[0] - 58, h[1] + 14], bend: -1, hand: "open" }, { to: [h[0] + 58, h[1] + 14], bend: 1, hand: "open" }] : [{ rel: [-10, 100], hand: "relaxed" }, { rel: [10, 100], hand: "relaxed" }]; return man(t, o); }
var EYES = [[90, 120, [.8, .3]], [540, 110, [-.8, .3]], [80, 420, [.9, -.2]], [560, 430, [-.9, -.2]], [320, 70, [0, .8]], [200, 260, [.6, .5]], [450, 270, [-.6, .5]]];
function eyesN(n, t) { var s = ""; for (var i = 0; i < n; i++) { var e = EYES[i]; s += Z.eye(e[0], e[1], .9, [e[2][0] + .1 * Math.sin(t + i), e[2][1]]); } return s; }
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scared(t, at(u, 1.0, .6)); }, { tr: "fade" });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + '<rect width="640" height="786" fill="#2a2016" opacity="' + f(.18 * at(u, 0, .5)) + '"/>' + eyesN(Math.min(4, 1 + Math.floor(u / .4)), t) + scared(t, 1); });
shot([9, 3], fly(W, [320, 330, 1.25], 1.8), function (u, d, t) { return pp() + '<rect width="640" height="786" fill="#2a2016" opacity=".18"/>' + eyesN(Math.min(7, 4 + Math.floor(u / .4)), t) + scared(t, 1); });
// 10 · when it keeps happening… the real trouble begins (cliffhanger)
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { var m = Math.min(6, 1 + Math.floor(u / .5)); return pp() + br(t, { dots: .5 + .5 * at(u, 0, d) }, 40, 150, .9) + Z.calendar(510, 110, .6, m) + chip("كل يوم", 140, 100, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([10, 1], fly(W, [330, 420, 1.4], 1.8), function (u, d, t) { return pp() + br(t, { dots: 1, hi: "fear" }, 40, 150, .9) + Z.calendar(510, 110, .6, 6) + T("!", 560, 600, 160, ORANGE, 800); });
// 11 · the link in the bio: the brain blurs, phone up, tap
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + br(t, { dots: 1, hi: "fear" }, 40, 150, .9), u, { phase: "in", sleeve: "#5f7d8c" }); });
// 12 · back to the drugs: «why can't people stop?»
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + syn({ mode: "thc", k: 1 }), u, { phase: "out", sleeve: "#5f7d8c" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + syn({ mode: "thc", k: 1 }) + q(560, 160, at(u, .1, .3), 120); });
// 13 · every day: the brain says «too much» and pulls in some of its locks
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + syn({ mode: "thc", k: 1 }) + Z.calendar(530, 640, .5, 1 + Math.min(5, Math.floor(u / .35))); });
shot([13, 2], fly(W, [300, 330, 1.3], 1.8), function (u, d, t) { return pp() + syn({ mode: "thc", k: 1 }) + chip("ده كتير!", 300, 150, ORANGE, at(u, .3, .3)); });
shot([13, 3], still(300, 330, 1.3), function (u, d, t) { var n = Math.min(3, Math.floor(at(u, .1, 1.2) * 3.2)); return pp() + syn({ mode: "thc", k: 1, off: n }) + label(150, 290, 140, 170, "أقفال اتقفلت", MUTE, at(u, 1.0, .5), 22); });
// 14 · the same dose stops working; he needs more and more
shot(14, fly([300, 330, 1.3], W, 1.8), function (u, d, t) { return pp() + syn({ mode: "thc", k: 1, off: 3 }); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { var n = 1 + Math.min(3, Math.floor(u / .5)); return pp() + syn({ mode: "thc", k: 1, off: 3 }) + chip("×" + n, 540, 120, ORANGE, 1, 34) + chip("يحتاج أكتر", 470, 720, ORANGE, at(u, .3, .3)); });
// 15 · living next to the railway: after a month, he doesn't hear the train
function roomRail(t, tx, sleep) { var sl = PK.side({ x: 330, y: 318, s: .55, rot: -90, outfit: { base: "home" }, face: { eyes: sleep ? 0 : 1 }, breath: .5 + .5 * Math.sin(t * 1.4) }).svg;
  return '<rect x="30" y="80" width="580" height="330" fill="#f3ead6" stroke="' + INK + '" stroke-width="3"/><rect x="380" y="130" width="160" height="120" fill="#cfe2ea" stroke="' + INK + '" stroke-width="3"/><path d="M460 130 V250 M380 190 H540" stroke="' + INK + '" stroke-width="2"/>' +
    Z.solidP([[60, 330], [420, 330], [420, 372], [60, 372]], "#b98a5a", 2) + Z.solidP([[60, 310], [420, 310], [420, 334], [60, 334]], "#e9e2d2", 2) + Z.solid([[62, 292], [128, 290], [132, 312], [64, 314]], "#f7f3ec", 2) + sl +
    Z.rails(-20, 700, 640) + Z.train(tx, 630, .95); }
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + roomRail(t, -560 + ((u * 200 + 420) % 1300), false) + [0, 1, 2].map(function (i) { var k = (u * 1.4 + i / 3) % 1; return '<path d="M' + f(200 + k * 60) + ' ' + f(470 - i * 10) + ' q12 -14 0 -28" fill="none" stroke="' + INK + '" stroke-width="3" opacity="' + f(1 - k) + '"/>'; }).join(""); }, { tr: "fade" });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + roomRail(t, -560 + ((u * 200 + 420) % 1300), true) + chip("بعد شهر", 160, 740, OLIVE, at(u, .1, .3)); });
shot([15, 3], fly(W, [240, 300, 1.6], 1.8), function (u, d, t) { return pp() + roomRail(t, -560 + ((u * 200 + 420) % 1300), true) + [0, 1, 2].map(function (i) { var k = (t * .5 + i / 3) % 1; return T("z", 150 + k * 40 + i * 10, 270 - k * 60, 22 + i * 6, BLUE, 800); }).join(""); });
// 16 · trying to stop: irritable, no appetite, can't sleep
function quit(t, o) { var oo = { x: 260, y: 560, s: .95, legs: "sit", face: { brows: "angry", mouth: "frown", tired: true }, head: { tilt: 5 } }, h = HD(Object.assign({ outfit: YOUNG }, oo));
  oo.arms = o.head ? [{ to: [h[0] - 6, h[1] - 26], bend: -1, hand: "flat" }, { to: [330, 470], bend: 1, hand: "fist" }] : [{ to: [200, 470], bend: -1, hand: "fist" }, { to: [330, 470], bend: 1, hand: "fist" }]; return man(t, oo); }
function table(cross_k) { return Z.solidP([[420, 560], [600, 560], [600, 580], [420, 580]], "#8a5c34", 2) + '<ellipse cx="510" cy="550" rx="70" ry="16" fill="#f7f3ec" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="510" cy="546" rx="40" ry="8" fill="#d9a27c" stroke="' + INK + '" stroke-width="1.5"/>' + cross(510, 510, .7, cross_k); }
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PK.sofaFront(260, 640, 330, .95) + quit(t, {}) + table(0); }, { tr: "fade" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PK.sofaFront(260, 640, 330, .95) + quit(t, {}) + table(0) + chip("عصبية", 140, 160, ORANGE, at(u, .1, .3)); });
shot([16, 2], fly(W, [480, 540, 1.7], 1.8), function (u, d, t) { return pp() + PK.sofaFront(260, 640, 330, .95) + quit(t, {}) + table(at(u, 1.2, .5)); });
shot([16, 3], fly([480, 540, 1.7], W, 1.8), function (u, d, t) { return pp() + PK.sofaFront(260, 640, 330, .95) + quit(t, { head: 1 }) + table(1) + Z.clock(510, 150, 70, 3, 10 + u * 6) + '<circle cx="110" cy="130" r="40" fill="#f3e3a8" stroke="' + INK + '" stroke-width="2.4"/><circle cx="128" cy="120" r="36" fill="' + PAPER + '"/>'; });
// 17 · about 3 in 10 end up addicted
function ten(t, n, hi) { var s = ""; for (var i = 0; i < 10; i++) { var on = i < n, px = 80 + (i % 5) * 120, py = 300 + Math.floor(i / 5) * 290;
  s += man(t + i, { x: px, y: py, s: .55, outfit: { base: "casual", colors: on ? { shirt: ORANGE, shirtD: "#8e3a1c" } : { shirt: "#cfc6b0", shirtD: "#a99f88" } }, face: { brows: on ? "worried" : "neutral", mouth: on ? "frown" : "neutral" }, head: { nod: on ? .4 : 0 } }); } return s; }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ten(t, 0); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ten(t, Math.min(3, Math.floor(u / .3) + 1)) + N("3 / 10", 320, 750, 70 * pop(at(u, .8, .4)) || 1, ORANGE); });
shot([17, 3], fly(W, [200, 300, 1.5], 1.8), function (u, d, t) { return pp() + ten(t, 3) + N("3 / 10", 320, 750, 70, ORANGE) + chip("إدمان", 200, 100, ORANGE, at(u, 1.2, .3)); });
// 18 · «it's natural, so it's harmless»… no
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.leaf(320, 360, .95, 0) + chip("طبيعي", 320, 120, OLIVE, at(u, .5, .3), 30); }, { tr: "fade" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.leaf(320, 360, .95, 0) + chip("طبيعي", 320, 120, OLIVE, 1, 30) + chip("مالوش ضرر؟", 320, 680, MUTE, at(u, .1, .3), 26); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.leaf(320, 360, .95, 0) + chip("طبيعي", 320, 120, OLIVE, 1, 30) + chip("مالوش ضرر؟", 320, 680, MUTE, 1, 26) + cross(320, 680, 2, at(u, 0, .4)) + T("لأ", 320, 470, 170 * pop(at(u, .1, .4)) || 1, ORANGE, 800); });
// 19 · the brain keeps building until 25; in early starters the planning part thins faster
function ruler(k) { var s = '<rect x="80" y="690" width="480" height="20" rx="10" fill="#e8dfcb" stroke="' + INK + '" stroke-width="2"/><rect x="80" y="690" width="' + f(480 * k) + '" height="20" rx="10" fill="' + OLIVE + '"/>';
  [0, 5, 10, 15, 20, 25].forEach(function (a) { s += N(String(a), 80 + a / 25 * 480, 750, 26, a === 25 ? ORANGE : INK); }); return s; }
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + br(t, {}, 40, 60, .9) + ruler(at(u, 0, d + 1.5) * .6); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + br(t, {}, 40, 60, .9) + ruler(.6 + .4 * at(u, 0, .8)) + chip("لحد 25 سنة", 470, 640, ORANGE, at(u, .6, .3)); });
shot([19, 3], fly(W, [520, 300, 1.6], 1.8), function (u, d, t) { return pp() + br(t, { hi: "pfc" }, 40, 60, .9) + ruler(1) + label(40 + 540 * .9, 60 + 200 * .9, 470, 110, "التفكير والتخطيط", ORANGE, at(u, 1.2, .5), 20); });
shot([19, 4], still(520, 300, 1.6), function (u, d, t) { return pp() + br(t, { hi: "pfc", thin: at(u, .1, 1.2) }, 40, 60, .9) + label(40 + 540 * .9, 60 + 200 * .9, 470, 110, "بيرِق", ORANGE, 1, 22); });
// 20 · daily use: about 5× the risk of psychosis, losing touch with reality
var ROOM = '<rect x="60" y="70" width="170" height="130" fill="#cfe2ea" stroke="' + INK + '" stroke-width="4"/><path d="M145 70 V200 M60 135 H230" stroke="' + INK + '" stroke-width="3"/><rect x="380" y="240" width="140" height="100" fill="#e8c99a" stroke="' + INK + '" stroke-width="4"/>';
function psych(t, k) { var o = { x: 360, y: 640, s: 1.25, head: { tilt: 8 * k }, face: { eyes: 1 + .2 * k, look: [.5, -.5], brows: k > .5 ? "worried" : "neutral", mouth: k > .5 ? "open" : "neutral" } }, h = HD(Object.assign({ legs: "stand", outfit: YOUNG }, o));
  o.arms = k > .5 ? [{ to: [h[0] - 40, h[1] - 30], bend: -1, hand: "open" }, { to: [h[0] + 44, h[1] - 26], bend: 1, hand: "open" }] : [{ rel: [-10, 100], hand: "relaxed" }, { rel: [10, 100], hand: "relaxed" }];
  var g = ROOM + Z.clock(470, 130, 60, 10, 10), sp = 18 * k * (1 + .3 * Math.sin(t * 3));
  return (k > 0 ? '<g opacity="' + f(.5 * k) + '" transform="translate(' + f(sp) + ' ' + f(sp * .5) + ') rotate(' + f(3 * k) + ' 320 400)">' + g.replace(/#cfe2ea/g, "#e7a3a0").replace(/#e8c99a/g, "#c9a2d8") + '</g>' : "") + g +
    (k > .3 ? '<path d="M250 40 l-30 120 l40 40 l-40 150" fill="none" stroke="' + INK + '" stroke-width="4" opacity="' + f(k) + '"/>' : "") + man(t, o); }
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + psych(t, 0) + Z.calendar(130, 620, .55, 1 + Math.min(5, Math.floor(u / .3))); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + psych(t, at(u, .1, 1)) + chip("ذهان", 130, 400, ORANGE, at(u, .4, .3)); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + psych(t, 1) + chip("ذهان", 130, 400, ORANGE, 1) + N("×5", 130, 580, 120 * pop(at(u, .1, .4)) || 1, ORANGE); });
shot([20, 3], fly(W, [330, 300, 1.35], 1.8), function (u, d, t) { return pp() + psych(t, 1) + N("×5", 130, 580, 120, ORANGE); });
// 21 · in men: testosterone may drop, and the sperm count
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + man(t, { x: 320, y: 560, s: 1.2, face: { brows: "worried" }, arms: [{ rel: [-10, 100], hand: "relaxed" }, { rel: [10, 100], hand: "relaxed" }] }) + chip("الرجالة", 320, 120, BLUE, at(u, .1, .3)); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.testosterone(120, 330, .95) + Z.arrowDown(560, 240, 160 * at(u, .3, .8) + 1) + chip("هرمون الرجولة", 320, 160, BLUE, at(u, 0, .3)); });
shot([21, 2], fly(W, [270, 320, 1.4], 1.8), function (u, d, t) { return pp() + Z.testosterone(120, 330, .95) + Z.arrowDown(560, 240, 161) + chip("التستوستيرون", 320, 160, BLUE, 1); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scope(320, 420, 230 * at(u, 0, .5) + 1, Math.max(3, 12 - Math.floor(u * 3)), true) + chip("عدد أقل", 320, 720, ORANGE, at(u, .8, .3)); }, { tr: "in" });
// 22 · and beyond all that: drugs are haram — Al-Azhar and Dar al-Ifta
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.azhar(320, 620, .95); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.azhar(320, 620, .95) + chip("حرام", 320, 720, "#b8322a", at(u, .1, .3), 34); });
shot([22, 2], fly(W, [320, 360, 1.35], 1.8), function (u, d, t) { return pp() + Z.azhar(320, 620, .95) + label(320, 470, 480, 140, "الأزهر", OLIVE, at(u, 1.2, .5), 24); });
shot([22, 3], fly([320, 360, 1.35], W, 1.8), function (u, d, t) { return pp() + Z.azhar(320, 620, .95) + chip("حرام", 320, 720, "#b8322a", 1, 34) + chip("بيغيّب العقل", 320, 100, ORANGE, at(u, .3, .3)); });
// 23 · the law punishes use with prison and a fine
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { var sw = Math.max(0, Math.sin(t * 4)); return pp() + Z.gavel(320, 560, 1.15, sw) + chip("القانون", 320, 120, BLUE, at(u, .1, .3)); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.gavel(320, 560, 1.15, .2) + Z.cuffs(320, 330, 1.2 * pop(at(u, .2, .5)) || .001); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, .6); return pp() + Z.gavel(320, 560, 1.15, .2) + Z.cuffs(320, 330, 1.2) + G('translate(0 ' + f(-800 * (1 - k)) + ')', Z.bars(0, 0, 640, 786, 6)) + chip("سجن وغرامة", 320, 720, ORANGE, at(u, .6, .3)); });
// 24 · bottom line: it steals your brain, health, faith and future — never try it
var LOSS = [["مخك", "brain"], ["صحتك", "scope"], ["دينك", "azhar"], ["مستقبلك", "cal"]];
function lossIcon(k, x, y) { if (k === "brain") return Z.place(x - 60, y - 55, .19, Z.brain({ dots: 1 })); if (k === "scope") return Z.place(x, y, 1, Z.scope(0, 0, 55, 4, true)); if (k === "azhar") return Z.minaret(x, y + 60, .32, {}); return Z.calendar(x, y, .5, 12); }
function losses(n, u0, t) { var s = ""; for (var i = 0; i < 4; i++) { if (i >= n) break; var x = 170 + (i % 2) * 300, y = 200 + Math.floor(i / 2) * 260, k = i === n - 1 ? at(u0, 0, .4) : 1;
  s += G('translate(0 0)', lossIcon(LOSS[i][1], x, y), k) + chip(LOSS[i][0], x, y + 100, ORANGE, k, 24) + cross(x, y, 1.6, i === n - 1 ? at(u0, .3, .4) : 1); } return s; }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hashish(110, 380, 1.4) + Z.bango(320, 600, 1.2); }, { tr: "fade" });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + losses(u < .8 ? 1 : 2, u < .8 ? u : u - .8, t); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + losses(u < .7 ? 3 : 4, u < .7 ? u : u - .7, t); });
shot([24, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hashish(110, 380, 1.4) + Z.bango(320, 600, 1.2) + G('translate(320 380) scale(' + f(1 + 2 * (1 - pop(at(u, .05, .45)))) + ')', Z.stamp(0, 0, 1.3, "ماتجرّبش"), at(u, .05, .25)); });
// 25 · treatment exists: the addiction helpline 16023, free and confidential
var PHN = { x0: 170, y0: 90, x1: 470, y1: 690 }, HHN = PERSON.handHold(PHN, 1.1, { sleeve: "#5f7d8c" });
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, .9), dy = (1 - k) * 800; return pp() + G('translate(0 ' + f(dy) + ')', HHN.back + Z.phoneCall(320, 390, 1.0, { ring: 0 }) + HHN.front); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + HHN.back + Z.phoneCall(320, 390, 1.0, { ring: 1 }) + HHN.front + chip("العلاج موجود", 320, 60, OLIVE, at(u, .1, .3)); });
shot([25, 3], fly(W, [320, 270, 1.5], 1.8), function (u, d, t) { return pp() + HHN.back + Z.phoneCall(320, 390, 1.0, { ring: 1 }) + HHN.front; });
shot([25, 4], still(320, 270, 1.5), function (u, d, t) { return pp() + HHN.back + Z.phoneCall(320, 390, 1.0, { ring: 1 }) + HHN.front; });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: a young man offered «just once». line 1: the months go by, he can't stop. line 2: «they thought it wasn't addictive»
  var s = Z.DEFS;
  if (li === 0) { var o = { x: 230, y: 470, s: 1.25, legs: "stand", outfit: YOUNG, head: { turn: .3, tilt: 4 }, face: { look: [.6, 0], brows: "raised" }, arms: [{ rel: [-10, 100], hand: "relaxed" }, { to: [320, 330], bend: 1, hand: "relaxed" }], breath: .5 + .5 * Math.sin(t * 1.6) };
    s += PERSON.front(o).svg + Z.line([[320, 318], [366, 300]], "#f4efe3", 8) + Z.line([[362, 302], [374, 297]], ORANGE, 8) + [0, 1, 2].map(function (i) { var k = (t * .6 + i / 3) % 1; return '<path d="M' + f(376 + k * 20) + ' ' + f(292 - k * 120) + ' q14 -14 0 -28" fill="none" stroke="#8d969d" stroke-width="3" opacity="' + f(.7 * (1 - k)) + '"/>'; }).join("") + chip("مرة واحدة بس", 470, 560, ORANGE, 1, 26); }
  else if (li === 1) { var m = 1 + Math.min(5, Math.floor((t - LN[1].start) / .45)); s += Z.calendar(450, 150, .85, m) + PERSON.front({ x: 230, y: 470, s: 1.25, legs: "stand", outfit: YOUNG, head: { nod: .3 }, face: { brows: "worried", mouth: "frown" }, arms: [{ rel: [-10, 100], hand: "fist" }, { rel: [10, 100], hand: "fist" }], breath: .5 + .5 * Math.sin(t * 1.6) }).svg + Z.cuffs(400, 560, .9); }
  else s += Z.place(20, 60, .92, Z.brain({ dots: .4 + .6 * clamp((t - LN[2].start) / 2) })) + T("؟", 540, 200, 140, ORANGE, 800);
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.leaf(90, 120, .28, 6 * Math.sin(t * 2)); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.place(10, 10, .42, Z.synapse({ mode: "thc", k: 1, off: 2 })) + Z.place(300, 20, .4, Z.brain({ hi: "pfc", dots: .5 })) + Z.minaret(545, 270, .3, {}) +
    callout("1", 60, 210, ease(u / .3)) + callout("2", 140, 120, ease(u / .3 - .5)) + callout("3", 490, 80, ease(u / .3 - 1)) + callout("4", 560, 40, ease(u / .3 - 1.5));
};
