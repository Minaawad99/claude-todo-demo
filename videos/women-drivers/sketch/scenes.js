window.CHUNKS = [[0.0, 0.5745], [0.0, 0.5152], [0.0, 0.4194], [0.0, 0.2353, 0.7647], [0.0, 0.2881, 0.5932], [0.0, 0.5], [0.0, 0.5, 0.7895], [0.0, 0.4032, 0.6935], [0.0, 0.22, 0.84], [0.0, 0.5833], [0.0, 0.5], [0.0, 0.3939], [0.0, 0.6765], [0.0, 0.3279, 0.8033], [0.0, 0.3871, 0.8065], [0.0, 0.5849], [0.0, 0.3243, 0.5405, 0.7027], [0.0, 0.2407, 0.6667], [0.0, 0.88], [0.0, 0.4375, 0.7969], [0.0, 0.3542, 0.7292], [0.0, 0.4545, 0.697, 0.9545], [0.0, 0.2553, 0.5745], [0.0, 0.1765, 0.4353, 0.6, 0.8353], [0.0, 0.2277, 0.4356, 0.7129], [0.0, 0.2121, 0.6061, 0.7576], [0.0], [0.0, 0.6304]];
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

// ── «الستات مابيعرفوش يسوقوا؟» — shots. Side-view drawings in draw.js (WD.*, traced from real photos, ../refs/SOURCES.md),
// the road from above in plan.js (PL.*, cars moved by physics), people from the shared person kit, the link hook from
// _templates/link-hook. Camera: the «طب إزاي؟» move — dead still, then an eased ~1.8 s fly in or out.
var Z = WD, ZC = Z.C;
function pp() { return paper() + Z.DEFS + PL.DEFS; }
var W = [320, 393, 1];
var GOLD = "#c9a24a", STEEL = "#7f97a6", GREY = "#6d6a64";
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .6 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function road2(y, sp) { return Z.road(y, 640, { speed: sp || 0 }); }
// a speech bubble, its tail pointing to (tx, ty)
function bubble(x, y, w, h, tx, size, tail, k) { k = pop(k == null ? 1 : k); if (k <= 0) return "";
  var d = 'M' + (x + 16) + ' ' + y + ' H' + (x + w - 16) + ' Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + 16) + ' V' + (y + h - 16) + ' Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - 16) + ' ' + (y + h) +
    ' H' + (tail[2] + 22) + ' L' + tail[0] + ' ' + tail[1] + ' L' + tail[2] + ' ' + (y + h) + ' H' + (x + 16) + ' Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - 16) + ' V' + (y + 16) + ' Q' + x + ' ' + y + ' ' + (x + 16) + ' ' + y + ' Z';
  return G('translate(' + f(x + w / 2) + ' ' + f(y + h / 2) + ') scale(' + f(k) + ') translate(' + f(-x - w / 2) + ' ' + f(-y - h / 2) + ')', '<path d="' + d + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + T(tx, x + w / 2, y + h / 2 + size * .36, size, INK, 800)); }
// a framed box with a person (or anything) inside, clipped
var BXN = 0;
function box(x, y, w, h, inner) { var id = "bx" + (++BXN); return '<g transform="translate(' + f(x) + ' ' + f(y) + ')"><clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#e8dfc9"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/></g>'; }
// a crash burst (the comic star), for counting crashes
function burst(x, y, r, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var p = []; for (var i = 0; i < 16; i++) { var a = i / 16 * Math.PI * 2, rr = i % 2 ? r * .5 : r; p.push((Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr).toFixed(1)); }
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<path d="M' + p.join(' L') + ' Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/><path d="M' + p.map(function (s) { var q = s.split(' '); return (q[0] * .55).toFixed(1) + ' ' + (q[1] * .55).toFixed(1); }).join(' L') + ' Z" fill="#f2c230"/>'); }
function measure(y, x1, x2, txt, k, col) { k = clamp(k); if (k <= 0) return ""; var xe = lerp(x1, x2, k);
  return '<path d="M' + x1 + ' ' + y + ' H' + f(xe) + ' M' + x1 + ' ' + (y - 12) + ' V' + (y + 12) + (k > .98 ? ' M' + x2 + ' ' + (y - 12) + ' V' + (y + 12) : '') + '" stroke="' + (col || ORANGE) + '" stroke-width="3.4"/>' + (k > .9 ? chip(txt, (x1 + x2) / 2, y - 28, col || ORANGE, (k - .9) * 10) : ""); }
// the faces
function face(who, mood, x, y, s) { return PERSON.front({ x: x, y: y, s: s || 1.25, outfit: who === "woman" ? "woman" : "office", head: { tilt: mood && mood.tilt || 0 }, face: mood || { mouth: "neutral" } }).svg; }
// the plan view (from above) in the panel; each scene runs on its own clock from u0
function PV(ppm) { return { ppm: ppm, w: 640, h: 786, cx: 320, cy: 432, camY: 0 }; }
function plan(fn, u, ppm) { return '<rect x="-400" y="-400" width="1440" height="1586" fill="#8f8d64"/>' + fn(u, PV(ppm)); }
function chunkT(i, c) { var l = LN[i], ch = window.CHUNKS[i]; return l.start + (l.end - l.start) * (ch[c] || 0); }

// the hook drawing, shared by the opening card and line 0's art: the woman driving (cut-open door: seat, belt, pedals,
// hands on the wheel, eyes on the road), the man who says it shouting from his box, the speedometer at a calm 60
function hookArt(t, k) {
  return road2(660, 120) + Z.sedan(250, 660, 1.95, { driver: "woman", cut: true, col: GOLD, rot: 1.2 + .3 * Math.sin(t * 9), speed: 1, face: { mouth: "neutral", look: [1, 0] } }) +
    box(20, 24, 180, 180, face("man", { mouth: Math.sin(t * 11) > 0 ? "open" : "o", brows: "angry", eyes: 1.1, tilt: -6 }, 90, 250)) +
    bubble(222, 50, 400, 84, "الستات مابيعرفوش يسوقوا!", 26, [250, 150, 280], k) +
    inset(530, 280, 86, Z.cluster(0, 50, .48, { speed: 60 + 2 * Math.sin(t * 2) }), at(k, .4, .5)) + chip("60 كم/س", 530, 392, OLIVE, at(k, .6, .4)) +
    label(332, 470, 120, 330, "الحزام مربوط", OLIVE, at(k, .9, .5), 21) + label(453, 540, 330, 735, "رجلها على الفرامل", BLUE, at(k, 1.2, .5), 21) + label(400, 402, 300, 236, "إيديها على الدركسيون", INK, at(k, 1.5, .5), 21);
}

// 3 · «قبل ما نشرح… قاعدة صغيرة… خليك فاكرها»: the two drivers on the same road, a rule card
shot(3, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + road2(330, 140) + road2(680, 140) + Z.sedan(330, 330, 1.0, { driver: "man", col: STEEL, rot: 2, speed: 1 }) + Z.sedan(330, 680, 1.0, { driver: "woman", col: GOLD, rot: 3, speed: 1 }) +
    chip("قاعدة صغيرة", 320, 110, INK, at(u, chunkT(3, 1) - LN[3].start, .3), 26);
});
// 4 · the fair test: the same kilometres for both
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + road2(330, 140) + road2(680, 140) + Z.sedan(330, 330, 1.0, { driver: "man", col: STEEL, rot: 2, speed: 1 }) + Z.sedan(330, 680, 1.0, { driver: "woman", col: GOLD, rot: 3, speed: 1 }) +
    measure(140, 60, 580, "1000 كم", at(u, .2, 1.2)) + measure(492, 60, 580, "1000 كم", at(u, .6, 1.2));
});
// 5 · who drives less crashes less: a long road with three crashes, a short one with one
shot(5, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + road2(300, 140) + road2(650, 140) + Z.sedan(190, 300, .8, { driver: "man", col: STEEL, speed: 1 }) + Z.sedan(190, 650, .8, { driver: "woman", col: GOLD, speed: 1 }) +
    measure(110, 40, 600, "كتير", at(u, .1, 1)) + measure(470, 40, 220, "قليل", at(u, .3, .6), BLUE) +
    burst(420, 250, 30, at(u, 1.2, .3)) + burst(500, 250, 30, at(u, 1.5, .3)) + burst(580, 250, 30, at(u, 1.8, .3)) + burst(420, 600, 30, at(u, 2.3, .3));
}, { tr: "fade" });
// 6 · «طب لما قارنوهم كده في أمريكا، طلع إيه؟»
shot(6, fly(W, [320, 400, 1.06], 1.8), function (u, d, t) {
  return pp() + road2(330, 140) + road2(680, 140) + Z.sedan(330, 330, 1.0, { driver: "man", col: STEEL, rot: 2, speed: 1 }) + Z.sedan(330, 680, 1.0, { driver: "woman", col: GOLD, rot: 3, speed: 1 }) +
    chip("أمريكا", 320, 110, OLIVE, at(u, .4, .3), 26) + q(580, 560, at(u, 1.0, .3), 110);
});
// 7 · per km, men have about 1.5× the fatal crashes: the bars grow
shot(7, still(W[0], W[1], W[2]), function (u, d, t) {
  var a = at(u, .3, 1.2), b = at(u, .3, 1.0);
  return pp() + '<g data-flat="1"><path d="M70 680 H590" stroke="' + INK + '" stroke-width="3"/>' + R(140, 680 - 420 * a, 140, 420 * a, ORANGE, 2.4) + R(380, 680 - 280 * b, 140, 280 * b, "#8c97a3", 2.4) + '</g>' +
    box(160, 560, 100, 100, face("man", { mouth: "neutral" }, 50, 150, .7)) + box(400, 560, 100, 100, face("woman", { mouth: "neutral" }, 50, 150, .7)) +
    chip("حوادث قاتلة لنفس المسافة", 320, 80, INK, at(u, 0, .3)) + G("", N("×1.5", 210, 240, 58, ORANGE), at(u, 1.5, .4)) + G("", N("×1", 450, 380, 58, GREY), at(u, 1.3, .4));
}, { tr: "fade" });
shot([7, 2], fly(W, [210, 330, 1.5], 1.8), function (u, d, t) {
  return pp() + '<g data-flat="1"><path d="M70 680 H590" stroke="' + INK + '" stroke-width="3"/>' + R(140, 260, 140, 420, ORANGE, 2.4) + R(380, 400, 140, 280, "#8c97a3", 2.4) + '</g>' +
    box(160, 560, 100, 100, face("man", { mouth: "neutral" }, 50, 150, .7)) + box(400, 560, 100, 100, face("woman", { mouth: "neutral" }, 50, 150, .7)) +
    chip("حوادث قاتلة لنفس المسافة", 320, 80, INK) + N("×1.5", 210, 240, 58, ORANGE) + N("×1", 450, 380, 58, GREY);
});
// 8 · 2024: of every ten killed on US roads, seven were men
shot(8, still(W[0], W[1], W[2]), function (u, d, t) {
  var n = Math.min(7, Math.floor(Math.max(0, u - 1.2) / .22));
  return pp() + Z.people(20, 620, 600, 7, { lit: false, s: .38 }) + G("", Z.people(20, 620, 600, n, { lit: true, s: .38, sad: true }), 1) + chip("2024", 320, 110, OLIVE, at(u, 0, .3), 30) +
    (n >= 7 ? '<path d="M28 650 H436" stroke="' + ORANGE + '" stroke-width="4"/>' + chip("7 رجالة", 232, 690, ORANGE, at(u, 2.8, .3)) + chip("3 ستات", 530, 690, GREY, at(u, 3.0, .3)) : "");
}, { tr: "fade" });
// 9 · more than 28,000 men, against 10,000 women
shot(9, fly(W, [320, 330, 1.12], 1.8), function (u, d, t) {
  return pp() + Z.people(20, 620, 600, 7, { lit: true, s: .38, sad: true }) + '<path d="M28 650 H436" stroke="' + ORANGE + '" stroke-width="4"/>' + chip("7 رجالة", 232, 690, ORANGE) + chip("3 ستات", 530, 690, GREY) +
    bigNum(count(28000, at(u, .2, 1.4)), "راجل", 170, 170, at(u, .1, .3), ORANGE, 60) + bigNum(count(10000, at(u, 1.6, 1.0)), "ست", 470, 170, at(u, 1.5, .3), GREY, 60);
});
// 10 · the link hook: the people blur, a phone comes up in a hand, a finger taps the link in the bio
function peopleScene() { return Z.people(20, 620, 600, 7, { lit: true, s: .38, sad: true }) + '<path d="M28 650 H436" stroke="' + ORANGE + '" stroke-width="4"/>'; }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(peopleScene(), u, { phase: "in", w: 640, h: 786 }); });
// 11 · back to the road: the phone drops, the blur clears. «طب ليه الرجالة أكتر؟»
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(peopleScene(), u, { phase: "out", w: 640, h: 786 }); });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + road2(600, 160) + Z.sedan(300, 600, 1.4, { driver: "man", col: STEEL, rot: 2.5, speed: 1, face: { mouth: "grin" } }) + q(540, 260, at(u, .1, .3), 150);
}, { tr: "fade" });
// 12 · not the skill… the habits: the wheel and «المهارة» crossed, then the two roads from above
shot(12, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.wheelFront(320, 420, 1.15, { turn: 6 * Math.sin(t * 1.4) }) + chip("المهارة", 320, 120, INK, at(u, .1, .3), 28) + cross(320, 120, 1.3, at(u, .8, .5));
});
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return plan(PL.sceneHabits, u + .5, 18) + chip("العادات", 320, 740, ORANGE, at(u, .2, .3), 28); });
// 13 · speeding in fatal crashes: 20% of men, 12% of women — the needle climbs past the limit
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { var v = 90 + 75 * at(u, .2, 1.6) + 2 * Math.sin(t * 5);
  return pp() + Z.cluster(320, 420, 1.02, { speed: v, warn: v > 140 }); }, { tr: "fade" });
shot([13, 1], fly(W, [320, 420, 1.3], 1.8), function (u, d, t) { var v = 165 + 2 * Math.sin(t * 5);
  return pp() + Z.cluster(320, 420, 1.02, { speed: v, warn: true }) + chip("رجالة 20%", 200, 140, ORANGE, at(u, .3, .3), 24); });
shot([13, 2], fly([320, 420, 1.3], W, 1.8), function (u, d, t) { var v = 165 + 2 * Math.sin(t * 5);
  return pp() + Z.cluster(320, 420, 1.02, { speed: v, warn: true }) + chip("رجالة 20%", 170, 70, ORANGE, 1, 24) + chip("ستات 12%", 470, 70, GREY, at(u, .2, .3), 24); });
// 14 · a third of the men killed at the wheel had been drinking; women, a quarter
shot(14, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.bottle(220, 430, 1.55, -8 + 3 * Math.sin(t * 1.2)) + Z.glass(450, 500, 1.35) + chip("رجالة: التلت", 170, 70, ORANGE, at(u, chunkT(14, 1) - LN[14].start, .3), 24) + chip("ستات: الربع", 470, 70, GREY, at(u, chunkT(14, 2) - LN[14].start, .3), 24);
}, { tr: "fade" });
// 15 · more than half of the men killed had no seat belt on: the latch plate hangs away from the buckle
shot(15, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.buckle(330, 430, 1.05, { k: .15 + .04 * Math.sin(t * 1.6) }) + chip("أكتر من النص", 320, 60, ORANGE, at(u, .2, .3), 26) +
    label(320, 368, 480, 330, "المشبك", BLUE, at(u, .5, .5), 22) + label(298, 252, 170, 190, "اللسان", OLIVE, at(u, .8, .5), 22) + cross(530, 470, 1.6, at(u, chunkT(15, 1) - LN[15].start, .5));
}, { tr: "fade" });
// 16 · like running down the stairs with a tray: you may not fall… but if you do, it's bad
function runner(t, x, fall) {
  var po = Object.assign({ x: x, s: .95, dir: 1, outfit: "casual", face: fall ? { mouth: "o", brows: "worried", eyes: 1.3 } : { mouth: "o", brows: "raised", eyes: 1.2 } }, PERSON.walkPose(t * 2.2, 1.1));
  po.arms = [{ sh: 40, el: 70, hand: "flat" }, { sh: 36, el: 74, hand: "flat" }]; po.lean = 10 + (fall ? 18 : 0);
  var gy = 300 + (Math.floor(x / 110) + 1) * 75; po.y = PERSON.sideHipY(po, gy) - 8 * Math.abs(Math.sin(t * 2.2 * Math.PI));
  return PERSON.side(po);
}
shot(16, still(W[0], W[1], W[2]), function (u, d, t) {
  var pj = runner(t, 270, 0); return pp() + Z.stairs(0, 300, 6, 110, 75) + pj.svg + Z.tray(pj.joints.wrist[0] + 30, pj.joints.wrist[1] - 4, 1.1, 4 * Math.sin(t * 4.4), 0);
}, { tr: "fade" });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var pj = runner(t, 270, 0); return pp() + Z.stairs(0, 300, 6, 110, 75) + pj.svg + Z.tray(pj.joints.wrist[0] + 30, pj.joints.wrist[1] - 4, 1.1, 4 * Math.sin(t * 4.4), 0) + check(520, 160, 1, at(u, .1, .5), OLIVE);
});
shot([16, 3], fly(W, [330, 400, 1.3], 1.8), function (u, d, t) {
  var k = at(u, 0, .8), pj = runner(t, 270, 1); return pp() + Z.stairs(0, 300, 6, 110, 75) + pj.svg + Z.tray(pj.joints.wrist[0] + 30, pj.joints.wrist[1] - 4, 1.1, 6 + 30 * k, k) + chip("وحشة", 470, 160, ORANGE, at(u, .6, .3), 28);
});
// 17 · so a crash with a man at the wheel is usually worse: from above — tailgating, late braking, the hit, the spin
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return plan(PL.sceneCrash, u + 2.4, 24); }, { tr: "fade" });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + road2(600, 0) + Z.barrier(500, 600, 220) + Z.sedan(250, 600, 1.0, { driver: "man", crush: 1, airbag: 1, col: STEEL }) +
    label(336, 474, 300, 300, "الوسادة الهوائية", BLUE, at(u, .3, .5), 22) + label(456, 500, 470, 320, "مقدمة اتطبقت", ORANGE, at(u, .6, .5), 22);
}, { tr: "fade" });
// 18 · «طب يعني الست في أمان؟ لأ.»
shot(18, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + road2(600, 120) + Z.sedan(300, 600, 1.4, { driver: "woman", col: GOLD, rot: 2.5, speed: 1, face: { mouth: "neutral" } }) + chip("أمان؟", 320, 170, BLUE, at(u, .2, .3), 30) + cross(320, 170, 1.5, at(u, chunkT(18, 1) - LN[18].start, .5));
}, { tr: "fade" });
// 19 · a frontal crash for the woman: from above, the man runs the red and her front hits his side; then the cut-open
//      car and the number: seriously hurt up to 73% more
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return plan(PL.sceneJunction, u + 2.6, 19); }, { tr: "fade" });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + road2(640, 0) + Z.barrier(540, 640, 230) + Z.sedan(210, 640, 1.62, { driver: "woman", cut: true, crush: .85 * at(u, 0, .4), airbag: at(u, .1, .3), col: GOLD, face: { mouth: "o", brows: "worried", eyes: 1.2 } }) +
    G("", N("73%", 170, 120, 84, ORANGE), at(u, .5, .4)) + label(355, 545, 160, 730, "الرجلين", ORANGE, at(u, .9, .5), 22) + label(272, 460, 130, 260, "الصدر", ORANGE, at(u, 1.2, .5), 22);
}, { tr: "fade" });
// 20 · much of it is the cars (smaller, lighter) and the kind of crash (hit from the side, at junctions)
shot(20, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + road2(640, 120) + Z.sedan(130, 640, .55, { col: GOLD, speed: 1, driver: "woman" }) + Z.sedan(475, 640, .75, { col: STEEL, speed: 1, driver: "man" }) +
    chip("أصغر وأخف", 150, 420, OLIVE, at(u, chunkT(20, 1) - LN[20].start, .3), 22) + chip("أكبر وأتقل", 455, 380, GREY, at(u, chunkT(20, 1) - LN[20].start + .3, .3), 22);
}, { tr: "fade" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return plan(PL.sceneJunction, 4.6 + u * .3, 19) + chip("خبطة من الجنب", 320, 90, ORANGE, at(u, .2, .3), 24); }, { tr: "fade" });
// 21 · many think it means any woman beats any man. No.
function pair(t, mw, mm) { return box(40, 150, 250, 420, face("woman", mw, 125, 560, 1.7)) + box(350, 150, 250, 420, face("man", mm, 125, 560, 1.7)); }
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pair(t, { mouth: "smile" }, { mouth: "neutral" }) + G("", N("&gt;", 320, 400, 90, ORANGE), at(u, .4, .3)) + chip("أي ست", 165, 620, OLIVE, at(u, .2, .3)) + chip("أي راجل", 475, 620, GREY, at(u, .8, .3)); }, { tr: "fade" });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pair(t, { mouth: "neutral" }, { mouth: "neutral" }) + N("&gt;", 320, 400, 90, ORANGE) + cross(320, 370, 1.4, at(u, 0, .5)) + chip("أي ست", 165, 620, OLIVE) + chip("أي راجل", 475, 620, GREY); });
// 22 · these are averages… a careful man beats anyone reckless: two overlapping curves, then the careful man vs the speeder
function curve(cx, sd, hgt, col, k) { var p = []; for (var x = 60; x <= 580; x += 8) { var z = (x - cx) / sd; p.push(f(x) + ' ' + f(560 - hgt * Math.exp(-z * z / 2) * k)); }
  return '<path d="M60 560 L' + p.join(' L') + ' L580 560 Z" fill="' + col + '" opacity=".55" stroke="' + INK + '" stroke-width="2"/>'; }
shot(22, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, .1, .9);
  return pp() + '<g data-flat="1"><path d="M50 560 H590" stroke="' + INK + '" stroke-width="3"/>' + curve(360, 80, 300, ORANGE, k) + curve(280, 80, 300, "#8c97a3", k) + '</g>' +
    '<path d="M280 250 V560 M360 250 V560" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 5"/>' + chip("متوسط الستات", 220, 220, GREY, at(u, .7, .3), 18) + chip("متوسط الرجالة", 430, 220, ORANGE, at(u, .9, .3), 18) +
    T("أمان أكتر", 90, 610, 20, OLIVE, 800, "start") + T("خطر أكتر", 550, 610, 20, ORANGE, 800, "end");
}, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var k2 = chunkT(22, 2) - LN[22].start;
  return pp() + box(30, 60, 260, 330, face("man", { mouth: "smile" }, 130, 480, 1.5)) + chip("الحريص", 160, 440, OLIVE, at(u, .1, .3), 26) + check(160, 520, 1.1, at(u, .4, .5), OLIVE) +
    road2(660, 260) + Z.sedan(440, 660, .6, { col: "#a9a49a", speed: 1, rot: 3, driver: "man" }) + chip("المتهور", 470, 440, ORANGE, at(u, k2, .3), 26) + cross(470, 520, 1.1, at(u, k2 + .3, .5));
}, { tr: "fade" });
// 23 · bottom line: men speed more, drink more, buckle up less… so more of them die
function three(n, u) { var s = "", it = [[Z.cluster(0, 30, .36, { speed: 160, warn: true }), "بيسرعوا"], [Z.bottle(0, 0, .8, -8), "بيشربوا"], [Z.buckle(0, -50, .2, { k: .15 }), "من غير حزام"]];
  for (var i = 0; i < 3; i++) if (i < n) s += inset(130 + i * 190, 260, 80, it[i][0], i === n - 1 ? at(u, 0, .4) : 1) + chip(it[i][1], 130 + i * 190, 380, ORANGE, i === n - 1 ? at(u, .2, .3) : 1, 20);
  return s; }
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + three(1, u); }, { tr: "fade" });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + three(2, u); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + three(3, u); });
shot([23, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + three(3, 1) + Z.people(20, 700, 600, 7, { lit: true, s: .3, sad: true }) + chip("بيموتوا أكتر", 320, 500, ORANGE, at(u, .1, .3), 26); });
// 24 · the oddest: the "female" crash-test dummy is a scaled-down male dummy… usually put in the passenger seat
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dummy(320, 720, 1.2) + chip("دمية اختبار التصادم", 320, 84, INK, at(u, .2, .3), 24); }, { tr: "fade" });
shot([24, 2], camPath(W, []), function (u, d, t) {
  var k = at(u, .1, 1.2);
  return pp() + Z.dummy(lerp(320, 190, k), 700, lerp(1.2, 1.15, k)) + G("", Z.dummy(470, 700, 1.15, { small: true }), k) + '<path d="M600 148 V700 M588 148 H612 M588 700 H612" stroke="' + INK + '" stroke-width="2" opacity="' + f(k) + '"/>' +
    chip("راجل متوسط", 190, 84, INK, at(u, .6, .3)) + chip("«الست» = ×0.81", 470, 214, ORANGE, at(u, 1.1, .3));
});
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + road2(600, 100) + Z.sedan(300, 600, 1.45, { driver: "dummy", cut: true, col: "#d9d6cf", speed: 1 }) + chip("كرسي الراكب", 320, 150, ORANGE, at(u, .3, .3), 26);
}, { tr: "fade" });
// 25 · next time a woman passes you, don't get angry… speed isn't skill: from above, she signals and passes; then the side
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return plan(PL.scenePass, u + 1.5, 22); }, { tr: "fade" });
shot([25, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.road(470, 640, { speed: 40 }) + Z.sedan(170, 500, .62, { driver: "man", col: STEEL, rot: 1, speed: .4 }) + road2(620, 160) + Z.sedan(400, 660, 1.05, { driver: "woman", col: GOLD, rot: 2, speed: .8 }) +
    box(24, 30, 220, 220, face("man", { mouth: "smile" }, 110, 330, 1.5)) + chip("السرعة مش شطارة", 430, 120, OLIVE, at(u, .2, .3), 24);
}, { tr: "fade" });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS + PL.DEFS;
  if (li === 0) s += G('translate(-4 -40) scale(.96)', hookArt(t, t - LN[0].start));
  else { var u = t - LN[1].start;
    s += G('translate(-16 -40) scale(.96)', bubble(110, 60, 420, 86, "الستات مابيعرفوش يسوقوا!", 27, [320, 190, 300]) + cross(320, 103, 2.6, at(u, .2, .5)) +
      Z.people(20, 700, 600, 7, { lit: false, s: .36 }) + G("", N("؟", 320, 420, 160, ORANGE), at(u, .7, .4))); }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.road(150, 180, { speed: 60 }) + Z.sedan(90, 150, .36, { col: GOLD, speed: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.cluster(90, 170, .3, { speed: 150, warn: true }) + Z.bottle(235, 150, .62, -8) + Z.buckle(380, 150, .42, { k: .15 }) + Z.dummy(520, 270, .3) +
    callout("1", 40, 40, ease(u / .3)) + callout("2", 200, 40, ease(u / .3 - .5)) + callout("3", 340, 40, ease(u / .3 - 1)) + callout("4", 480, 40, ease(u / .3 - 1.5));
};
