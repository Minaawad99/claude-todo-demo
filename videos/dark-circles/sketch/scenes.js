window.CHUNKS = [[0.0, 0.2453, 0.5094, 0.6792], [0.0, 0.3953], [0.0, 0.3889, 0.537, 0.6852], [0.0, 0.4194], [0.0], [0.0, 0.3934, 0.7541], [0.0, 0.6], [0.0, 0.6364], [0.0, 0.3226, 0.7581], [0.0, 0.2698, 0.5714, 0.7619], [0.0, 0.5], [0.0, 0.2182, 0.4727, 0.7636], [0.0, 0.3455, 0.5636], [0.0, 0.3913, 0.7174], [0.0, 0.2273, 0.6061, 0.8788], [0.0, 0.5088], [0.0, 0.3939, 0.5909], [0.0, 0.2444, 0.5333], [0.0, 0.2778, 0.6944], [0.0, 0.5192, 0.6923], [0.0, 0.1781, 0.4247, 0.6301, 0.7808], [0.0, 0.2373, 0.7797], [0.0, 0.1975, 0.5556, 0.6049, 0.8395], [0.0, 0.2273, 0.3788, 0.6818], [0.0, 0.2692, 0.4103, 0.7564], [0.0, 0.209, 0.5821, 0.7313], [0.0], [0.0, 0.6304]];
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

// ── «الهالات السودا» — shots. Drawings in draw.js (DC.*, traced from real photos, see ../refs/SOURCES.md), people from the
// shared person kit, the link-in-bio hook from the shared hook.js. Camera: the «طب إزاي؟» move — dead still on a drawing, then
// an eased ~1.8 s fly onto the part being talked about and back out. Life in the drawing: blinks, a pupil that breathes,
// red cells drifting in the vein, mist off the ice.
var Z = DC, DCO = Z.C;
// draw.js's gradients and filters, once, in an always-rendered SVG: the intro, bumper and panels then all find them
// (a gradient whose first copy sits in a hidden card would paint nothing)
(function () { var g = document.createElementNS("http://www.w3.org/2000/svg", "svg"); g.setAttribute("width", "0"); g.setAttribute("height", "0"); g.setAttribute("style", "position:absolute;left:0;top:0");
  g.innerHTML = Z.DEFS; document.body.insertBefore(g, document.body.firstChild); })();
function pp() { return paper(); }
var W = [320, 393, 1];                                                      // the whole panel
var UE = [320, 452, 1.9];                                                   // the camera on the under-eye
function blinkAt(t) { var p = (t % 3.9) / 3.9; return p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; }   // a blink every 3.9 s
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
var PURP = "#5d3a66", VEINC = "#5b4a8c", MUSC = "#a44c40";
// the eye, at the panel's standard place
var EF = [320, 330, 1.45];
function eye(t, o) { return Z.eyeFront(EF[0], EF[1], EF[2], Object.assign({ curl: .55, blink: blinkAt(t), look: [.12 * Math.sin(t * .45), .05] }, o || {})); }
function eyeBox(x, y, w, h, t, eo, cap, col, k) { k = k == null ? 1 : k; if (k <= 0) return "";
  var id = "eb" + Math.round(x) + "_" + Math.round(y);
  return G("", '<g transform="translate(' + x + ' ' + y + ')"><clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><g clip-path="url(#' + id + ')">' +
    Z.eyeFront(w / 2, h * .42, w / 380, Object.assign({ curl: .55, blink: blinkAt(t + x * .01) }, eo)) + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/></g>' + (cap ? chip(cap, x + w / 2, y + h - 30, col, 1, 20) : ""), k); }
function grid4(t, k) { return eyeBox(14, 24, 300, 370, t, {}, "عادي", MUTE, k[0]) + eyeBox(326, 24, 300, 370, t, { circle: 1, kind: "blood" }, "جلد أرفع", PURP, k[1]) +
  eyeBox(14, 406, 300, 370, t, { circle: 1, kind: "hollow" }, "دهن أقل", "#5a4a48", k[2]) + eyeBox(326, 406, 300, 370, t, { circle: 1, kind: "pig", tone: "#a8714c" }, "صبغة زيادة", "#6e4228", k[3]); }
// the two friends from the hook
function friends(t, pointK, talk) {
  var A = { x: 210, y: 600, s: 1.15, outfit: "home", breath: .5 + .5 * Math.sin(t * 1.6), face: { eyes: blinkAt(t) > .5 ? .1 : .8, tired: true, brows: "worried", mouth: "neutral" }, head: { tilt: -4 }, arms: [{ rel: [-12, 128], hand: "relaxed" }, { rel: [12, 128], hand: "relaxed" }] };
  var pk = ease(pointK), B = { x: 470, y: 600, s: 1.15, outfit: "casual", breath: .5 + .5 * Math.sin(t * 1.4 + 1), face: { eyes: 1.1, brows: "raised", mouth: talk && Math.sin(t * 14) > 0 ? "open" : "o", look: [-.6, 0] }, head: { turn: -.4 },
    arms: [pk > .05 ? { to: [lerp(430, 290, pk), lerp(560, 400, pk)], hand: "point", straight: pk > .6 } : { rel: [-12, 128], hand: "relaxed" }, { rel: [12, 128], hand: "relaxed" }] };
  return PERSON.front(A).svg + PERSON.front(B).svg;
}

// 4 · «طب ليه الحتة دي بالذات؟» — the eye with its dark circle; the spot under it gets ringed
shot(4, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, .1, .6);
  return pp() + eye(t, { circle: 1, kind: "blood" }) + '<ellipse cx="320" cy="455" rx="' + f(240 * k) + '" ry="' + f(80 * k) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="14 10" opacity="' + f(k) + '"/>' + q(560, 680, at(u, .5, .3));
});
// 5 · the thinnest skin on the body: about 0.5 mm. Fly in, then the skin in a block, then the cheek's for scale
shot(5, fly(W, UE, 1.8), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood" }) + label(320, 470, 470, 600, "الجلد", ORANGE, at(u, 1.2, .5), 22); });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.skinBlock(40, 150, 1.15, { thin: true }) + chip("تحت العين", 230, 66, PURP, at(u, .1, .3)) + label(160, 156, 260, 360, "جلد رفيع", ORANGE, at(u, .5, .5), 24);
}, { tr: "in" });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.skinBlock(40, 150, 1.15, { thin: true }) + chip("تحت العين", 230, 66, PURP, 1) + Z.bracket(470, 150, 192, "٠٫٥ مم", ORANGE) +
    G("", Z.skinBlock(40, 420, 1.15, { thin: false }) + Z.bracket(470, 420, 547, "~٢ مم", OLIVE) + chip("الخد", 230, 330, OLIVE, 1), at(u, .4, .5));
});
// 6 · if your cheek skin is a blanket… the skin under your eye is a tissue
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.cover(320, 300, 1.0, { kind: "blanket" }) + chip("بطانية", 320, 130, BLUE, at(u, .1, .3)) + chip("جلد الخد", 320, 520, OLIVE, at(u, .5, .3), 20); }, { tr: "fade" });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + G("", Z.cover(320, 300, 1.0, { kind: "blanket" }), 1 - at(u, 0, .4)) + G("", Z.cover(320, 300, 1.0, { kind: "tissue" }), at(u, 0, .4)) + chip("منديل", 320, 130, ORANGE, at(u, .2, .3)) + chip("جلد العين", 320, 520, PURP, at(u, .5, .3), 20);
});
// 7 · what's under the tissue? a web of tiny veins: the skin opens under the eye
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: .8, kind: "blood" }) + q(320, 640, at(u, .1, .3), 120); }, { tr: "fade" });
shot([7, 1], fly(W, [320, 440, 1.5], 1.8), function (u, d, t) { return pp() + eye(t, { circle: .5, kind: "blood", cut: at(u, 0, 1.2), layer: "veins" }) + label(300, 460, 160, 620, "عروق", VEINC, at(u, 1.2, .5), 24); });
// 8 · the blood coming back has given up some oxygen… so it's darker
shot(8, still(320, 393, 1), function (u, d, t) { return pp() + Z.bloodZoom(320, 330, 1.25, { ox: 1 }) + chip("دم فيه أكسجين", 320, 110, "#c0392b", at(u, .1, .3)); }, { tr: "in" });
shot([8, 1], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, 1.4); return pp() + Z.bloodZoom(320, 330, 1.25, { ox: 1 - k, release: 1 }) + chip("O₂", 520, 140, BLUE, at(u, .2, .3)); });
shot([8, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.bloodZoom(320, 330, 1.25, { ox: 0 }) + chip("أغمق", 320, 600, VEINC, at(u, .1, .3), 26); });
// 9 · through thin skin it looks blue-purple, like a blue pen under thin paper
shot(9, still(320, 440, 1.5), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood", cut: 1, layer: "veins" }) + chip("أزرق بنفسجي", 320, 640, VEINC, at(u, .3, .3), 22); }, { tr: "out" });
shot([9, 1], fly([320, 440, 1.5], W, 1.8), function (u, d, t) { var k = at(u, 0, 1.2); return pp() + eye(t, { circle: 1, kind: "blood", cut: 1 - k, layer: "veins" }) + label(300, 460, 160, 640, "من ورا الجلد", PURP, at(u, 1.2, .5), 22); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.cover(320, 380, 1.05, { kind: "tissue" }) + chip("قلم أزرق", 320, 200, BLUE, at(u, .1, .3)); }, { tr: "fade" });
shot([9, 3], fly(W, [320, 380, 1.5], 1.8), function (u, d, t) { return pp() + Z.cover(320, 380, 1.05, { kind: "tissue" }) + label(330, 372, 420, 530, "ورقة خفيفة", ORANGE, at(u, 1.0, .5), 22); });
// 10 · the link-in-bio hook over the veins; 11 · «نرجع لعينك» the phone drops and the eye comes back
function veinsScene(t) { return paper() + eye(t, { circle: .5, kind: "blood", cut: 1, layer: "veins" }); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(veinsScene(t), u, { phase: "in", w: 640, h: 786 }); }, { tr: "fade" });
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(veinsScene(t), u, { phase: "out", w: 640, h: 786 }); });
// under the veins: a ring of muscle round the eye
shot([11, 1], fly(W, [320, 440, 1.5], 1.8), function (u, d, t) { var k = at(u, .2, 1); return pp() + eye(t, { circle: .4, kind: "blood", cut: 1, layer: k > .5 ? "both" : "veins" }) + label(400, 470, 520, 640, "عضلة", MUSC, at(u, 1.1, .5), 24); });
shot([11, 2], fly([320, 440, 1.5], [320, 360, .95], 1.8), function (u, d, t) { return pp() + eye(t, { circle: .3, kind: "blood" }) + Z.muscleRing(320, 330, 1.45 * .95 / .95, { k: at(u, .2, 1.2) }) + label(560, 300, 520, 110, "العضلة الدايرية", MUSC, at(u, 1.3, .5), 22); });
// 12 · it closes your eye every blink… like you just did
shot(12, still(320, 360, .95), function (u, d, t) {
  var c = (u % 1.3) / 1.3, b = c < .25 ? Math.sin(c / .25 * Math.PI) : 0;
  return pp() + eye(t, { blink: b }) + Z.muscleRing(320, 330, 1.45, { k: 1, squeeze: b }) + label(560, 300, 520, 110, "العضلة الدايرية", MUSC, 1, 22);
});
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { var c = (u % 1.0) / 1.0, b = c < .3 ? Math.sin(c / .3 * Math.PI) : 0; return pp() + eye(t, { blink: b }) + chip("رمشة", 320, 650, ORANGE, at(u, .1, .3)); }, { tr: "out" });
shot([12, 2], still(W[0], W[1], W[2]), function (u, d, t) { var b = Math.sin(clamp((u - .2) / .35) * Math.PI); return pp() + eye(t, { blink: b }) + chip("زي ما عملت دلوقتي", 320, 650, ORANGE, 1, 22); });
// 13 · dark red, and it shows through the skin too
shot(13, fly(W, [320, 440, 1.5], 1.8), function (u, d, t) { return pp() + eye(t, { circle: .5, kind: "blood", cut: 1, layer: "muscle" }) + chip("أحمر غامق", 320, 640, MUSC, at(u, .6, .3), 22); });
shot([13, 1], still(320, 440, 1.5), function (u, d, t) { return pp() + eye(t, { circle: .5, kind: "blood", cut: 1, layer: "both" }) + label(250, 470, 160, 640, "عروق", VEINC, at(u, .1, .5), 22) + label(400, 485, 480, 640, "عضلة", MUSC, at(u, .4, .5), 22); });
shot([13, 2], fly([320, 440, 1.5], W, 1.8), function (u, d, t) { var k = at(u, 0, 1.4); return pp() + eye(t, { circle: .5 + .5 * k, kind: "blood", cut: 1 - k, layer: "both" }); });
// 14 · everyone has them… so why only some people? four eyes
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + grid4(t, [at(u, 0, .3), at(u, .4, .3), at(u, .8, .3), at(u, 1.2, .3)]).replace(/صبغة زيادة|دهن أقل|جلد أرفع/g, "؟"); }, { tr: "fade" });
shot([14, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + grid4(t, [1, 1, 1, 1]).replace(/صبغة زيادة|دهن أقل|جلد أرفع/g, "؟") + q(320, 470, at(u, .1, .3), 160); });
// 15 · thinner skin by inheritance, or less fat under the eye
shot(15, fly(W, [476, 209, 1.9], 1.8), function (u, d, t) { return pp() + grid4(t, [1, 1, 1, 1]); });
shot([15, 1], fly([476, 209, 1.9], [164, 591, 1.9], 1.8), function (u, d, t) { return pp() + grid4(t, [1, 1, 1, 1]); });
// 16 · extra pigment, more common in darker skin
shot(16, fly([164, 591, 1.9], [476, 591, 1.9], 1.8), function (u, d, t) { return pp() + grid4(t, [1, 1, 1, 1]); });
shot([16, 2], fly([476, 591, 1.9], W, 1.8), function (u, d, t) { return pp() + grid4(t, [1, 1, 1, 1]); });
// 17 · staying up? not the cause, it makes what's there worse: 3 a.m.
function clock(x, y, s, h, m) { var a = (h % 12 + m / 60) / 12 * 360, b = m / 60 * 360;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', solid([[0, -60], [42, -42], [60, 0], [42, 42], [0, 60], [-42, 42], [-60, 0], [-42, -42]], "#fbf8f1", 3) +
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var r = i * 30 * Math.PI / 180; return '<path d="M' + f(Math.sin(r) * 46) + ' ' + f(-Math.cos(r) * 46) + ' L' + f(Math.sin(r) * 52) + ' ' + f(-Math.cos(r) * 52) + '" stroke="' + INK + '" stroke-width="' + (i % 3 ? 2 : 4) + '"/>'; }).join("") +
    '<path d="M0 0 L' + f(Math.sin(a * Math.PI / 180) * 28) + ' ' + f(-Math.cos(a * Math.PI / 180) * 28) + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><path d="M0 0 L' + f(Math.sin(b * Math.PI / 180) * 42) + ' ' + f(-Math.cos(b * Math.PI / 180) * 42) + '" stroke="' + ORANGE + '" stroke-width="3.5" stroke-linecap="round"/><circle r="5" fill="' + INK + '"/>'); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + '<rect width="640" height="786" fill="#2a3550" opacity="' + f(.18 * at(u, 0, .6)) + '"/>' + eye(t, { circle: 1, kind: "blood", curl: .4 }) + clock(110, 120, .9, 3, (u * 40) % 60) + chip("٣ الفجر", 250, 120, INK, at(u, .2, .3), 20); }, { tr: "fade" });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + '<rect width="640" height="786" fill="#2a3550" opacity=".18"/>' + eye(t, { circle: 1, kind: "blood", curl: .4 }) + clock(110, 120, .9, 3, 20 + u * 10) + chip("بيزوّد", 320, 660, ORANGE, at(u, .1, .3), 24); });
// 18 · a pale face, wider veins, so they show more
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1); return pp() + eye(t, { circle: 1, kind: "blood", tone: k > 0 ? "#f3e6de" : null, curl: .4 }) + '<rect width="640" height="786" fill="#f3e6de" opacity="' + f(.15 * k) + '"/>' + chip("وش باهت", 320, 660, MUTE, at(u, .3, .3), 22); });
shot([18, 1], fly(W, [320, 440, 1.5], 1.8), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood", tone: "#f3e6de", cut: at(u, 0, 1), layer: "veins" }) + chip("العروق بتوسع", 320, 640, VEINC, at(u, 1.0, .3), 22); });
// 19 · rubbing, allergies, and age thins the skin
shot(19, fly([320, 440, 1.5], W, 1.8), function (u, d, t) {
  var hx = 300 + 50 * Math.sin(t * 9) * at(u, .3, .3);
  return pp() + eye(t, { circle: 1, kind: "blood", blink: .7 }) + G("", PERSON.handTap([hx, 470], -2.3, .9, { sleeve: "#c9a77c" }), at(u, .2, .4)) + chip("فرك", 120, 120, ORANGE, at(u, .3, .3)) + chip("حساسية", 300, 120, ORANGE, at(u, 1.0, .3));
});
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinBlock(40, 330, 1.25, { thin: true }) + chip("مع السن", 180, 170, OLIVE, at(u, .1, .3)) + chip("بيرق أكتر", 320, 520, ORANGE, at(u, .4, .3), 22); }, { tr: "fade" });
// 20 · what helps: a cold compress in the morning, sunscreen, stop rubbing
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood" }) + q(560, 680, at(u, .1, .3)); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.coldPack(320, 380, 1.15) + chip("كمادة باردة", 320, 140, BLUE, at(u, .1, .3)) + chip("الصبح", 320, 620, OLIVE, at(u, .4, .3), 20); }, { tr: "fade" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.coldPack(320, 380, 1.15) + chip("بتضيّق العروق", 320, 140, BLUE, at(u, 0, .3)) + check(320, 600, .8, at(u, .2, .6), OLIVE); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var s = '<g transform="translate(320 360)">' + solid([[-46, -130], [46, -130], [54, 120], [-54, 120]], "#f4f2ec", 3) + solid([[-30, -170], [30, -170], [30, -130], [-30, -130]], "#f2b84a", 3) + '<rect x="-40" y="-40" width="80" height="80" rx="40" fill="#f2b84a" stroke="' + INK + '" stroke-width="2"/>' + T("SPF", 0, 10, 26, INK, 800) + T("50", 0, 80, 30, ORANGE, 800) + '</g>';
  return pp() + s + chip("واقي شمس", 320, 140, OLIVE, at(u, .1, .3));
}, { tr: "fade" });
shot([20, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: .8, kind: "blood" }) + G("", PERSON.handTap([300, 470], -2.3, .9, { sleeve: "#c9a77c" }), .9) + cross(320, 470, 1.6, at(u, .2, .5)) + chip("بطّل تفرك", 320, 660, ORANGE, at(u, .4, .3)); }, { tr: "fade" });
// 21 · to hide them, a peach concealer cancels the blue
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.concealer(230, 300, 1.15, { swipe: at(u, .3, .3) > .5 }) + chip("كونسيلر خوخي", 320, 110, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.wheel(320, 330, 1.9) + chip("الخوخي", 470, 130, ORANGE, at(u, .3, .3)) + chip("الأزرق", 170, 560, BLUE, at(u, .6, .3)) + chip("يلغي بعض", 320, 650, INK, at(u, 1.0, .3)); }, { tr: "fade" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + eye(t, { circle: 1 - .75 * k, kind: "blood" }) + check(540, 640, .8, at(u, 1.0, .5), OLIVE); }, { tr: "fade" });
// 22 · the myth: dark circles mean you didn't sleep… no: ten hours and they stay
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood", blink: .6 }) + chip("منمتش؟", 320, 120, MUTE, at(u, .1, .3), 24); }, { tr: "fade" });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood", blink: .6 }) + chip("منمتش؟", 320, 120, MUTE, 1, 24) + cross(320, 120, 1.4, at(u, 0, .4)); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { var h = Math.min(10, Math.floor(u * 6)); return pp() + eye(t, { circle: 1, kind: "blood" }) + clock(120, 120, .8, (12 + h) % 12, 0) + bigNum(h + "", "ساعات", 400, 130, at(u, 0, .3), ORANGE, 70); });
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood" }) + clock(120, 120, .8, 10, 0) + bigNum("10", "ساعات", 400, 130, 1, ORANGE, 70) + label(300, 470, 320, 660, "لسه مكانها", PURP, at(u, .2, .5), 24); });
// 23 · in short: thin skin, dark blood and muscle under it, and light passes through
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: .6, kind: "blood", cut: at(u, 0, .8), layer: "both" }); }, { tr: "fade" });
shot([23, 1], fly(W, [320, 440, 1.5], 1.8), function (u, d, t) { return pp() + eye(t, { circle: .6, kind: "blood", cut: 1, layer: "both" }) + chip("جلد رفيع", 320, 600, OLIVE, at(u, .3, .3)); });
shot([23, 2], still(320, 440, 1.5), function (u, d, t) { return pp() + eye(t, { circle: .6, kind: "blood", cut: 1, layer: "both" }) + label(250, 470, 160, 640, "دم غامق", VEINC, at(u, .1, .5), 22) + label(400, 485, 480, 640, "عضلة", MUSC, at(u, .5, .5), 22); });
shot([23, 3], fly([320, 440, 1.5], W, 1.8), function (u, d, t) {
  var rays = ""; for (var i = 0; i < 5; i++) { var p = (t * .6 + i / 5) % 1; rays += '<path d="M' + (150 + i * 80) + ' 0 L' + (230 + i * 60) + ' 440" stroke="#f6d56a" stroke-width="10" opacity="' + f(.35 * (1 - p)) + '" stroke-linecap="round"/>'; }
  return pp() + eye(t, { circle: .6, kind: "blood", cut: 1, layer: "both" }) + rays + chip("النور بيعدي", 320, 120, "#c89a1e", at(u, .6, .3));
});
// 24 · the oddest: that muscle closes your eye about 15,000 times a day
shot(24, still(320, 360, .95), function (u, d, t) { var c = (u % .7) / .7, b = c < .3 ? Math.sin(c / .3 * Math.PI) : 0; return pp() + eye(t, { blink: b }) + Z.muscleRing(320, 330, 1.45, { k: .9, squeeze: b }); }, { tr: "fade" });
shot([24, 2], still(320, 360, .95), function (u, d, t) {
  var c = (u % .7) / .7, b = c < .3 ? Math.sin(c / .3 * Math.PI) : 0, n = Math.round(15000 * at(u, 0, d * .8));
  return pp() + eye(t, { blink: b }) + Z.muscleRing(320, 330, 1.45, { k: .9, squeeze: b }) + numBox(n.toLocaleString("en-US"), 320, 690, at(u, 0, .3), 50);
});
shot([24, 3], still(320, 360, .95), function (u, d, t) { return pp() + eye(t, {}) + Z.muscleRing(320, 330, 1.45, { k: .9 - .5 * at(u, 0, 1) }) + numBox("15,000", 320, 690, 1, 50) + chip("في اليوم", 320, 600, ORANGE, at(u, .1, .3)); });
// 25 · next time someone says you look tired… «no, I'm just a little see-through»
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + friends(t, at(u, .1, .6), true) + chip("شكلك تعبان", 470, 250, ORANGE, at(u, .4, .3)); }, { tr: "fade" });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + friends(t, 1, false) + chip("شكلك تعبان", 470, 250, ORANGE, 1) + chip("قوله…", 190, 250, BLUE, at(u, .2, .3)); });
shot([25, 3], fly(W, [320, 440, 1.3], 1.8), function (u, d, t) { return pp() + eye(t, { circle: .4, kind: "blood", cut: at(u, .1, 1), layer: "both", curl: .7 }) + chip("أنا بس شفاف حبتين", 320, 650, PURP, at(u, .9, .3), 24); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: «مالك؟ شكلك تعبان». line 1: the mirror, the dark circle. line 2: the skin opens: it's your blood
  var s = "", l1 = LN[1], l2 = LN[2];
  if (li === 0) s += G('translate(-16 0) scale(.95)', '<rect x="-100" y="-100" width="900" height="900" fill="#eee5d0"/>' + friends(t, clamp((t - .6) / .7), t > 2.4)) + chip("مالك؟", 470, 130, ORANGE, clamp((t - 2.4) / .3));
  else if (li === 1) s += Z.eyeFront(304, 300, 1.45, { circle: clamp((t - l1.start) / 1.2), kind: "blood", curl: .55, blink: blinkAt(t) });
  else s += Z.eyeFront(304, 300, 1.45, { circle: 1, kind: "blood", curl: .55, blink: blinkAt(t), cut: clamp((t - l2.start - .8) / 1.4), layer: "veins" });
  return s;
};
SCENE.bumper = function (u, t) { return Z.eyeFront(90, 110, .4, { circle: 1, kind: "blood", blink: blinkAt(t * 1.4) }); };
SCENE.outro = function (svg, u, t) {
  return '<rect width="600" height="280" fill="#eee5d0"/>' + Z.eyeFront(170, 110, .62, { circle: .6, kind: "blood", cut: 1, layer: "both", blink: blinkAt(t) }) + Z.skinBlock(380, 70, .5, { thin: true }) +
    callout("1", 450, 40, ease(u / .3)) + callout("2", 120, 200, ease(u / .3 - .5)) + callout("3", 230, 200, ease(u / .3 - 1)) + callout("4", 560, 200, ease(u / .3 - 1.5));
};
