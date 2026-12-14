window.CHUNKS = [[0.0, 0.4722], [0.0, 0.6579], [0.0, 0.2353, 0.4559, 0.7206], [0.0, 0.4194], [0.0, 0.4091], [0.0, 0.3673, 0.7551], [0.0, 0.3208, 0.6226], [0.0, 0.5079], [0.0, 0.2553, 0.5745], [0.0, 0.4545, 0.8409], [0.0, 0.4815, 0.6543], [0.0, 0.3261], [0.0, 0.3137, 0.7647], [0.0, 0.4828], [0.0, 0.4231], [0.0, 0.5897], [0.0, 0.3973, 0.6301], [0.0, 0.2632, 0.7368], [0.0, 0.4412, 0.5882], [0.0, 0.5854], [0.0, 0.5098], [0.0, 0.2118, 0.6471, 0.7412], [0.0, 0.3137, 0.4608, 0.5, 0.7157], [0.0, 0.1974, 0.5395, 0.7895], [0.0, 0.1594, 0.7536], [0.0, 0.4688], [0.0, 0.6304]];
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

// ── «14 حاجة بتتغير في جسمك بعد الولادة» — shots. Drawings in draw.js (PP.*, traced from real photos, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, an eased ~1.8 s fly onto the
// part being talked about and back out. Life is in the drawing: the baby cries, ligaments stretch, hairs fall, cells drift.
var Z = PP, ZC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
// the count badge: a big numbered disc in the top corner for each of the 14 changes
function badge(n, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var col = [ORANGE, BLUE, OLIVE][(n - 1) % 3];
  return G('translate(70 74) scale(' + f(k) + ')', '<circle r="44" fill="' + col + '" stroke="' + INK + '" stroke-width="3"/><circle r="44" fill="url(#ppv)"/>' + N(String(n), 0, 16, 46, "#fbf8f1")); }
var MOMC = { shirt: "#b9a3cf", shirtD: "#937cae", pants: "#d98aa0", pantsD: "#b86b82" };
function mom(x, fy, s, t, ex) { var hy = fy - 208 * s;
  return PERSON.front(Object.assign({ x: x, y: hy, s: s, breath: (Math.sin(t * 1.5) + 1) / 2, outfit: { base: "woman", hair: "long", fem: true, colors: MOMC },
    face: { eyes: (t % 3.9) > 3.75 ? .1 : .8, tired: true, mouth: "neutral", brows: "worried" }, arms: [{ rel: [10, 70], bend: 1, hand: "relaxed" }, { rel: [-10, 70], bend: -1, hand: "relaxed" }] }, ex || {})); }
function ring14(cx, cy, rx, ry, k) { var s = ""; for (var i = 0; i < 14; i++) { var a = -Math.PI / 2 + i / 14 * Math.PI * 2, kk = pop(clamp(k * 14 - i)); if (kk <= 0) continue;
  s += G('translate(' + f(cx + Math.cos(a) * rx) + ' ' + f(cy + Math.sin(a) * ry) + ') scale(' + f(kk) + ')', '<circle r="22" fill="' + [ORANGE, BLUE, OLIVE][i % 3] + '" stroke="' + INK + '" stroke-width="2"/>' + N(String(i + 1), 0, 8, 22, "#fff")); } return s; }
function footS(t, o) { return Z.foot(300, 330, 1.02, o); }
function arrowR(x, y, k) { return G("", '<path d="M' + x + ' ' + y + ' h70" stroke="' + ORANGE + '" stroke-width="5"/><path d="M' + (x + 60) + ' ' + (y - 11) + ' l13 11 l-13 11" stroke="' + ORANGE + '" stroke-width="5" fill="none"/>', clamp(k)); }

// 4 · «1: رجلك. طب ليه بتكبر؟» — the foot in profile, the count badge
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + footS(t, { flat: 0 }) + badge(1, at(u, 0, .4)); });
shot([4, 1], fly(W, [320, 470, 1.4], 1.8), function (u, d, t) { return pp() + footS(t, { flat: .6 * at(u, .2, 1.4) }) + badge(1) + q(520, 260, at(u, .3, .3)); });
// 5 · relaxin loosens the pelvic ligaments… and the foot's too
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { var g = .5 + .5 * Math.sin(t * 3); return pp() + Z.pelvisCut(320, 400, 1.05, {}) + '<circle cx="330" cy="300" r="' + f(60 + 20 * g) + '" fill="url(#ppglowB)" opacity=".8"/>' + chip("ريلاكسين", 470, 110, BLUE, at(u, .1, .4)) + badge(1); }, { tr: "fade" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pelvisCut(320, 400, 1.05, { press: .35 + .25 * Math.sin(t * 2) }) + chip("ريلاكسين", 470, 110, BLUE, 1) + label(300, 560, 470, 690, "أربطة الحوض", OLIVE, at(u, .2, .5), 22) + badge(1); });
shot([5, 2], camPath([320, 393, 1], [[.2, 1.8, [360, 520, 1.45]]]), function (u, d, t) { return pp() + footS(t, { flat: .5, bones: true, lig: .4 + .6 * at(u, .1, 1) }) + chip("ريلاكسين", 470, 110, BLUE, 1) + label(330, 545, 470, 700, "أربطة الرجل", ORANGE, at(u, .6, .5), 22) + badge(1); }, { tr: "fade" });
// 6 · the arch drops, the foot gets up to 1 cm longer. Bye bye, high heels
shot(6, still(360, 520, 1.45), function (u, d, t) { return pp() + footS(t, { flat: .5 + .5 * at(u, 0, 1.2), bones: true, lig: 1 }) + label(330, 553, 470, 700, "القوس بيهبط", ORANGE, at(u, .5, .5), 22) + badge(1); });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .9);
  return pp() + Z.footprint(190, 380, 1.25, { flat: 0 }) + G("", Z.footprint(450, 380, 1.32, { flat: 1 }), k) + arrowR(270, 380, k) + chip("قبل", 190, 660, OLIVE, 1) + chip("بعد", 450, 660, ORANGE, at(u, .4, .4)) + chip("+1 سم", 450, 130, ORANGE, at(u, .8, .4)) + badge(1); }, { tr: "out" });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { var j = .5 + .5 * Math.sin(t * 9);
  return pp() + Z.ruler(80, 652, 480, 24, { every: 2 }) + G('rotate(' + f(-6 * at(u, .3, .6)) + ' 320 460)', Z.pump(310, 470, 1.5, { size: "38" })) + chip("باي باي", 470, 140, ORANGE, at(u, .2, .4)) + cross(330, 360, 1.6, at(u, .6, .5)) + badge(1); });
// 7 · the link in the bio (the shared hook), over the foot blurred
function scene7(t) { return Z.DEFS + footS(t, { flat: 1 }); }
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + LINKHOOK.frame(scene7(t), u * d, { phase: "in", sleeve: MOMC.shirt }); });
// 8 · back to your body. 2: the voice gets deeper, for about a year
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + LINKHOOK.frame(scene7(t), u * d, { phase: "out", sleeve: MOMC.shirt }); });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.larynx(230, 400, .95, { thick: at(u, .2, 1), vib: 1 }) + badge(2, at(u, 0, .4)) + label(262, 410, 450, 700, "الأحبال الصوتية", ORANGE, at(u, .6, .5), 22); }, { tr: "fade" });
shot([8, 2], fly(W, [470, 300, 1.25], 1.8), function (u, d, t) {
  return pp() + Z.larynx(230, 400, .95, { thick: 1, vib: 1 }) + '<circle cx="470" cy="250" r="128" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/>' + Z.foldsTop(470, 250, .92, { thick: 1, vib: 1 }) +
    Z.wave(370, 480, 200, 6, 16, "#9aa1a8", -t * 8) + Z.wave(370, 560, 200, 3.4, 26, ORANGE, -t * 5) + T("قبل", 470, 450, 18, MUTE) + T("بعد: أتقل", 470, 615, 20, ORANGE) + chip("سنة", 560, 80, BLUE, at(u, 1.4, .4)) + badge(2); });
// 9 · 3: in month three, the hair falls by the handful. So why?
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mom(320, 770, 1.62, t, { arms: [{ to: [300, 380], bend: 1, hand: "relaxed" }, { rel: [-10, 70], bend: -1, hand: "relaxed" }] }).svg + badge(3, at(u, 0, .4)) + chip("الشهر 3", 500, 120, ORANGE, at(u, .3, .4)); });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { var n = .3 + .7 * at(u, 0, 1.4), fl = ""; for (var i = 0; i < 8; i++) { var p = (t * .3 + i / 8) % 1; fl += G('translate(' + f(-120 + i * 40) + ' ' + f(p * 300) + ') rotate(' + f(p * 90) + ' 320 120)', Z.line([[300, 120], [330, 160], [310, 210], [340, 250]], "#4a2f1f", 2), p > .8 ? (1 - p) * 5 : 1); }
  return pp() + Z.brush(300, 420, 1.15, { hair: n }) + fl + badge(3) + chip("بالكوم", 320, 140, ORANGE, at(u, .5, .4)); }, { tr: "fade" });
shot([9, 2], still(300, 420, 1.15), function (u, d, t) { return pp() + Z.brush(300, 420, 1.15, { hair: 1 }) + badge(3) + q(520, 640, at(u, .1, .3)); });
// 10 · the pregnancy hormones held the hair… once they drop, it all falls at once
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scalp(320, 440, 1.06, { shed: 0 }) + chip("هرمونات الحمل", 320, 110, BLUE, at(u, .1, .4)) + label(235, 540, 120, 720, "شعرة بتكبر", OLIVE, at(u, .6, .5), 22) + badge(3); }, { tr: "in" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scalp(320, 440, 1.06, { shed: .4 * at(u, .1, 1) }) + chip("الإستروجين ↓", 320, 110, BLUE, 1) + badge(3); });
shot([10, 2], camPath([320, 393, 1], [[.1, 1.8, [300, 330, 1.3]]]), function (u, d, t) { return pp() + Z.scalp(320, 440, 1.06, { shed: .4 + .6 * at(u, 0, 1.6) }) + label(158, 350, 140, 130, "شعرة نايمة", ORANGE, at(u, .4, .5), 22) + chip("مرة واحدة", 470, 110, ORANGE, at(u, 1.2, .4)) + badge(3); });
// 11 · 4: the breasts change, one can end up bigger
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bra(320, 400, 1.35, { big: 0 }) + badge(4, at(u, 0, .4)); }, { tr: "out" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bra(320, 400, 1.35, { big: at(u, .1, 1) }) + label(470, 400, 520, 640, "أكبر", ORANGE, at(u, .8, .5), 24) + label(170, 400, 130, 640, "أصغر", OLIVE, at(u, 1.1, .5), 22) + badge(4); });
// 12 · 5: the nipple darkens, because the baby can't see well, so it finds its food
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, 1.2); return pp() + Z.areola(320, 380, 1.4, { dark: k }) + chip(k > .5 ? "بعد" : "قبل", 320, 650, k > .5 ? ORANGE : OLIVE, 1) + badge(5, at(u, 0, .4)); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { var b = 9 * (1 - .4 * at(u, .2, 1));
  return pp() + Z.areola(170, 280, .85, { dark: 0 }) + Z.areola(470, 280, .85, { dark: 1 }) + '<circle cx="320" cy="600" r="120" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><g filter="url(#ppblur)">' + Z.areola(320, 600, .6, { dark: 1 }) + '</g>' + chip("عين البيبي", 320, 455, BLUE, at(u, .2, .4), 20) + badge(5); }, { tr: "out" });
shot([12, 2], fly([320, 393, 1], [320, 560, 1.5], 1.8), function (u, d, t) { return pp() + Z.areola(170, 280, .85, { dark: 0 }) + Z.areola(470, 280, .85, { dark: 1 }) + '<circle cx="320" cy="600" r="120" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><g filter="url(#ppblur)">' + Z.areola(320, 600, .6, { dark: 1 }) + '</g>' + Z.baby(470, 640, .45, { cry: 0 }) + badge(5); });
// 13 · 6: a dark line down the belly, like the baby left the zipper open
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.torso(320, 420, 1.35, { line: at(u, .1, 1.2) }) + label(320, 300, 520, 200, "خط غامق", ORANGE, at(u, .9, .5), 22) + badge(6, at(u, 0, .4)); }, { tr: "out" });
shot([13, 1], camPath([320, 393, 1], [[.1, 1.8, [320, 300, 1.4]]]), function (u, d, t) { return pp() + Z.torso(320, 420, 1.35, { line: .6, zip: .15 + .75 * at(u, .2, 1.6) }) + badge(6); });
// 14 · 7: dark patches on the face, "the mask of pregnancy"
var F14 = { x: 320, y: 1400, s: 6.2, outfit: { base: "woman", hair: "long", fem: true }, face: { eyes: 1, mouth: "neutral", look: [0, 0] } };
function face14(t, k) { var p = PERSON.front(Object.assign({}, F14, { face: { eyes: (t % 3.6) > 3.45 ? .1 : 1, mouth: "neutral", look: [.1 * Math.sin(t * .5), 0] } })), hc = p.joints.head, mel = "";
  [[-10, 10, 5.5, 3.6], [10, 10, 5.5, 3.6], [0, -17, 8, 2.6], [0, 13.5, 4, 1.2], [-12, 5, 2.6, 2.2], [12, 13, 2.6, 1.8]].forEach(function (q, i) { var kk = clamp(k * 6 - i);
    mel += '<ellipse cx="' + f(hc[0] + q[0] * 6.2) + '" cy="' + f(hc[1] + q[1] * 6.2) + '" rx="' + f(q[2] * 6.2) + '" ry="' + f(q[3] * 6.2) + '" fill="#8a5a3a" opacity="' + f(.42 * kk) + '" filter="url(#ppsoft6)"/>'; });
  return { svg: p.svg + mel, hc: hc }; }
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { var F = face14(t, at(u, .1, 1.4)); return pp() + F.svg + badge(7, at(u, 0, .4)); }, { tr: "fade" });
shot([14, 1], fly(W, [260, 420, 1.35], 1.8), function (u, d, t) { var F = face14(t, 1); return pp() + F.svg + label(F.hc[0] - 62, F.hc[1] + 30, 140, 700, "كلف", ORANGE, at(u, .3, .5), 24) + tag("قناع الحمل", 300, 200, at(u, .8, .4), 28, BLUE) + badge(7); });
// 15 · 8: up to 9 in 10 get stretch marks — on the belly and in the skin (the dermis tears)
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.torso(320, 360, 1.15, { striae: at(u, .1, 1.2) }) + chip("9 من 10", 500, 120, ORANGE, at(u, .3, .4)) + badge(8, at(u, 0, .4)); }, { tr: "out" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinCut(320, 330, 1.05, { tear: at(u, .1, 1.2) }) + label(320, 380, 470, 620, "ألياف اتقطعت", ORANGE, at(u, .9, .5), 22) + label(150, 330, 130, 130, "الجلد", OLIVE, at(u, .3, .5), 22) + badge(8); }, { tr: "in" });
// 16 · 9: the abs split down the middle; 6 in 10 still have it at six weeks
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.torso(320, 420, 1.35, { abs: at(u, .1, .8), gap: 0, belly: .9 }) + label(400, 420, 470, 680, "عضلة البطن", OLIVE, at(u, .6, .5), 22) + badge(9, at(u, 0, .4)); }, { tr: "out" });
shot([16, 1], camPath([320, 393, 1], [[.1, 1.8, [320, 380, 1.35]]]), function (u, d, t) { var g = at(u, .2, 1.6); return pp() + Z.torso(320, 420, 1.35, { abs: 1, gap: g, belly: .9 }) + G("", measure(320 - 46 * g, 300, 320 + 46 * g, 300, 1, ""), g) + chip("فتحة", 320, 250, ORANGE, at(u, 1.4, .4), 20) + badge(9); });
shot([16, 2], still(320, 380, 1.35), function (u, d, t) { var cal = ""; for (var i = 0; i < 10; i++) cal += '<circle cx="' + (140 + (i % 5) * 90) + '" cy="' + (620 + Math.floor(i / 5) * 80) + '" r="28" fill="' + (i < 6 ? ORANGE : "#cbbfa6") + '" stroke="' + INK + '" stroke-width="2" opacity="' + f(pop(clamp(u * 3 - i * .15))) + '"/>';
  return pp() + Z.torso(320, 380, 1.1, { abs: 1, gap: 1, belly: .9 }) + '<rect x="90" y="570" width="460" height="190" rx="14" fill="#eee5d0" stroke="' + INK + '" stroke-width="2.4"/>' + cal + chip("6 أسابيع", 320, 120, BLUE, at(u, .4, .4)) + badge(9); });
// 17 · 10: the uterus shrinks from a watermelon to a pear, in six weeks
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.uterus(320, 330, 1.25, { size: 1 }) + label(320, 300, 520, 120, "الرحم", OLIVE, at(u, .4, .5), 24) + badge(10, at(u, 0, .4)); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.uterus(200, 330, .95, { size: 1 }) + Z.watermelon(440, 360, .9 * pop(at(u, .2, 1))) + chip("بطيخة", 440, 560, ORANGE, at(u, .6, .4)) + badge(10); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.6); return pp() + Z.uterus(200, 330 + 50 * k, .95, { size: 1 - k }) + G("", Z.watermelon(440, 360, .9), 1 - k) + G("", Z.pear(440, 400, 1.1), k) + chip(k > .5 ? "كمتراية" : "بطيخة", 440, 560, k > .5 ? OLIVE : ORANGE, 1) + chip("6 أسابيع", 320, 120, BLUE, at(u, .3, .4)) + badge(10); });
// 18 · 11: one in three leaks a little on a sneeze… so she crosses her legs before every «achoo»
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pelvisCut(330, 400, 1.15, {}) + label(380, 600, 520, 700, "عضلات قاع الحوض", OLIVE, at(u, .4, .5), 22) + label(210, 400, 100, 300, "المثانة", BLUE, at(u, .8, .5), 22) + badge(11, at(u, 0, .4)); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .4); return pp() + Z.pelvisCut(330, 400, 1.15, { press: k, leak: at(u, .5, .8) }) + chip("هاتشو!", 160, 100, ORANGE, k) + badge(11); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .8);
  var sit = PERSON.front({ x: 320, y: 500, s: 1.45, outfit: { base: "woman", hair: "long", fem: true, colors: MOMC }, legs: "sit", face: { eyes: .3, mouth: "o", brows: "worried" }, arms: [{ to: [300, 520], bend: 1, hand: "relaxed" }, { to: [340, 520], bend: -1, hand: "relaxed" }] });
  return pp() + '<rect x="160" y="500" width="320" height="40" rx="8" fill="#c9b48c" stroke="' + INK + '" stroke-width="2.2"/><rect x="180" y="540" width="16" height="220" fill="#a8916a" stroke="' + INK + '" stroke-width="2"/><rect x="444" y="540" width="16" height="220" fill="#a8916a" stroke="' + INK + '" stroke-width="2"/>' + sit.svg + chip("هاتشو!", 470, 140, ORANGE, at(u, .6, .4)) + chip("رجلين مضمومة", 320, 740, OLIVE, at(u, .9, .4), 20) + badge(11); }, { tr: "out" });
// 19 · 12: the hormones crash: she wakes up soaked in sweat
function bed(t, wet) { var sl = PERSON.side({ x: 300, y: 470, s: 1.3, dir: 1, rot: -90, breath: (Math.sin(t * 2.4) + 1) / 2, outfit: { base: "woman", hair: "long", fem: true, colors: MOMC }, legs: [{ hip: 0, knee: 5, ankle: -12 }, { hip: 3, knee: 8, ankle: -8 }], arms: [{ sh: -4, el: 20 }, { sh: 4, el: 18 }], face: { eyes: wet > .5 ? 1.2 : 0, brows: wet > .5 ? "worried" : "neutral", mouth: wet > .5 ? "o" : "neutral" } }), hj = sl.joints.head, dr = "";
  for (var d = 0; d < 9; d++) { var p = (t * .5 + d / 9) % 1; dr += G("", Z.drop(hj[0] - 30 + (d % 5) * 22 + Math.floor(d / 5) * 60, hj[1] - 40 - (d % 3) * 18 + p * 20, 6), wet * (p > .8 ? (1 - p) * 5 : 1)); }
  return '<rect x="60" y="80" width="170" height="200" fill="#26324a" stroke="#2a2016" stroke-width="3"/><circle cx="170" cy="140" r="26" fill="#f3e6b0"/><path d="M145 80 v200 M60 180 h170" stroke="#eee5d0" stroke-width="6"/>' +
    '<rect x="40" y="480" width="580" height="160" rx="14" fill="#e3d4bc" stroke="#2a2016" stroke-width="2.4"/><ellipse cx="' + f(hj[0] - 6) + '" cy="' + f(hj[1] + 24) + '" rx="70" ry="22" fill="#f6f1e6" stroke="#2a2016" stroke-width="2.4"/>' + sl.svg +
    '<path d="M180 470 Q400 440 600 480 L600 600 L180 600 Z" fill="#c9a7d6" stroke="#2a2016" stroke-width="2.4"/>' + dr; }
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { var g = 1 - at(u, .1, 1.2); return pp() + bed(t, at(u, .8, .4)) + '<rect x="420" y="110" width="40" height="' + f(140 * g) + '" transform="translate(0 ' + f(140 * (1 - g)) + ')" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/><rect x="420" y="110" width="40" height="140" fill="none" stroke="' + INK + '" stroke-width="2"/>' + chip("الإستروجين", 500, 290, BLUE, at(u, .2, .4), 18) + badge(12, at(u, 0, .4)); }, { tr: "fade" });
shot([19, 1], fly(W, [250, 420, 1.5], 1.8), function (u, d, t) { return pp() + bed(t, 1) + chip("غرقانة عرق", 470, 140, BLUE, at(u, .5, .4)) + badge(12); });
// 20 · 13: the brain rewires itself to read every cry
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.brain(350, 330, .82, { glow: at(u, .3, 1.2) }) + badge(13, at(u, 0, .4)) + label(180, 290, 330, 100, "مناطق المشاعر", ORANGE, at(u, .9, .5), 22); }, { tr: "fade" });
shot([20, 1], camPath([320, 393, 1], [[.1, 1.8, [300, 450, 1.2]]]), function (u, d, t) { return pp() + Z.brain(350, 330, .82, { glow: 1 }) + Z.baby(150, 640, .9) + Z.wave(230, 600, 120, 4, 14, ORANGE, -t * 9) + badge(13); });
// 21 · 14: breastfeeding hormone puts desire on airplane mode… and the husband? still waiting at the gate
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.phoneSettings(320, 400, 1.2, { on: 0 }) + chip("هرمون الرضاعة", 320, 80, BLUE, at(u, .2, .4), 20) + badge(14, at(u, 0, .4)); }, { tr: "fade" });
shot([21, 1], camPath([320, 393, 1], [[.6, 1.6, [320, 360, 1.12]]]), function (u, d, t) { return pp() + Z.phoneSettings(320, 400, 1.2, { on: at(u, .2, .5) }) + badge(14); });
function gate(t, u, k) { var man = PERSON.front({ x: 400, y: 770 - 208 * 1.45, s: 1.45, breath: (Math.sin(t * 1.4) + 1) / 2, outfit: "office", face: { eyes: (t % 3.3) > 3.15 ? .1 : 1, mouth: "neutral", brows: "worried", look: [-.4, -.4] }, arms: [{ to: [330, 520], bend: 1, hand: "fist" }, { rel: [-10, 70], bend: -1, hand: "relaxed" }] });
  return Z.board(320, 170, 1.05, { rows: [[{ t: "الرغبة" }, { t: "بوابة 14" }, { t: (t % 1.2) < .6 && k ? "متأخرة" : "متأخرة", c: "#ff6b5a" }], [{ t: "النوم" }, { t: "بوابة 3" }, { t: "ملغية", c: "#ff6b5a" }]] }) + man.svg + Z.bouquet(330, 500, .9, -10 + 3 * Math.sin(t * 1.2)); }
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gate(t, u, 0) + q(140, 640, at(u, .1, .3)); }, { tr: "fade" });
shot([21, 3], fly(W, [330, 330, 1.3], 1.8), function (u, d, t) { return pp() + gate(t, u, 1) + badge(14); });
// 22 · the myth: it all goes back after the forty days. No… some take months, the shoe size may never go back
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 400, 1.3, { title: "الأربعين", crossed: Math.floor(40 * at(u, 0, 1.8)) }); }, { tr: "fade" });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 400, 1.3, { title: "الأربعين", crossed: 40 }) + cross(320, 410, 3.2, at(u, 0, .5)); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { var cal = ""; for (var i = 0; i < 12; i++) cal += '<rect x="' + (110 + (i % 4) * 110) + '" y="' + (220 + Math.floor(i / 4) * 120) + '" width="90" height="100" rx="8" fill="' + (i < Math.floor(12 * at(u, 0, 1.6)) ? "#f3d9c8" : "#fbf7ee") + '" stroke="' + INK + '" stroke-width="2"/>' + T(String(i + 1), 155 + (i % 4) * 110, 280 + Math.floor(i / 4) * 120, 28, INK, 800);
  return pp() + cal + chip("شهور", 320, 140, BLUE, at(u, .2, .4)); }, { tr: "fade" });
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pump(287, 600, .9, { size: "38" }) + footS(t, { flat: 1 }) + chip("على طول", 520, 130, ORANGE, at(u, .3, .4)); }, { tr: "fade" });
// 23 · bottom line: the baby rebuilds your body, from the feet to the brain
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mom(320, 770, 1.62, t, { arms: [{ to: [300, 395], bend: 1, hand: "relaxed" }, { to: [372, 420], bend: -1, hand: "relaxed" }] }).svg + Z.baby(336, 418, .56); }, { tr: "fade" });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { var m = mom(320, 770, 1.62, t, { arms: [{ to: [300, 395], bend: 1, hand: "relaxed" }, { to: [372, 420], bend: -1, hand: "relaxed" }] }); return pp() + m.svg + Z.baby(336, 418, .56) + ring14(320, 420, 255, 330, at(u, 0, 1.2)); });
shot([23, 3], camPath([320, 393, 1], [[.1, 1.6, [320, 520, 1.25]]]), function (u, d, t) { var m = mom(320, 770, 1.62, t, { arms: [{ to: [300, 395], bend: 1, hand: "relaxed" }, { to: [372, 420], bend: -1, hand: "relaxed" }] }), hj = m.joints.head, a = m.joints.ankle;
  return pp() + m.svg + Z.baby(336, 418, .56) + ring14(320, 420, 255, 330, 1) + label(a[0][0], a[0][1], 140, 700, "رجلك", ORANGE, at(u, .3, .5), 22) + label(hj[0], hj[1] - 20, 480, 100, "مخك", OLIVE, at(u, .9, .5), 22); });
// 24 · the oddest: the baby's cells live on in the mother for years
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { var m = mom(320, 770, 1.62, t, { face: { eyes: 1, mouth: "smile" } }); return pp() + m.svg; }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { var m = mom(320, 770, 1.62, t, { face: { eyes: 1, mouth: "smile" } }), hj = m.joints.head, k = at(u, .1, 1.2);
  return pp() + m.svg + G("", Z.cells(hj[0], hj[1] - 8, .5, 6, 1) + Z.cells(330, 370, .7, 8, 7) + Z.cells(290, 470, .6, 6, 3), k) + G("", '<circle cx="520" cy="160" r="96" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/>' + Z.cells(520, 160, 1.1, 9, 11), at(u, .8, .4)) + chip("خلايا البيبي", 520, 290, BLUE, at(u, 1.0, .4), 18); });
shot([24, 2], fly(W, [520, 200, 1.6], 1.8), function (u, d, t) { var m = mom(320, 770, 1.62, t, { face: { eyes: 1, mouth: "smile" } }), hj = m.joints.head;
  return pp() + m.svg + Z.cells(hj[0], hj[1] - 8, .5, 6, 1) + Z.cells(330, 370, .7, 8, 7) + Z.cells(290, 470, .6, 6, 3) + '<circle cx="520" cy="160" r="96" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/>' + Z.cells(520, 160, 1.1, 9, 11) + chip("سنين", 520, 290, ORANGE, at(u, 1.2, .4), 20); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the pair of pumps she wore before. line 1: the foot comes down and doesn't fit. line 2: the mother and the fourteen marks
  var s = Z.DEFS, l = LN[li], u = t - l.start;
  if (li === 0) { var sp = .5 + .5 * Math.sin(t * 4); s += Z.ruler(60, 560, 480, 24, { every: 2 }) + Z.pump(360, 330, 1.25, { size: "38", col: "url(#ppredH)" }) + Z.pump(300, 380, 1.55, { size: "38" }) +
      '<path d="M470 290 l6 -18 l6 18 l18 6 l-18 6 l-6 18 l-6 -18 l-18 -6 z" fill="#fff" opacity="' + f(.4 + .6 * sp) + '"/>' + Z.chip(300, 110, "مقاس 38", ZC.OLIVE, 26); }
  else if (li === 1) { var k = ease(clamp(u / 1.2)), sq = .5 + .5 * Math.sin(t * 10);
    s += Z.pump(287, 560, .9, { size: "38" }) + Z.foot(300, 150 + 90 * k, .92, { flat: 1 }) + G("", Z.measure(127, 471, 640, "") + Z.T(299, 630, "+1 سم", 24, ZC.ORANGE), k) +
      G("", '<path d="M470 470 l40 -20 M478 500 l46 -4 M470 530 l40 16" stroke="#bd552f" stroke-width="4" stroke-linecap="round"/>', k * sq) + G("", '<path d="M200 300 L410 510 M410 300 L200 510" stroke="#bd552f" stroke-width="12" stroke-linecap="round" opacity=".85"/>', clamp((u - 1.4) / .3) * .9); }
  else { var m = PERSON.front({ x: 304, y: 640 - 208 * 1.35, s: 1.35, breath: (Math.sin(t * 1.5) + 1) / 2, outfit: { base: "woman", hair: "long", fem: true, colors: { shirt: "#b9a3cf", shirtD: "#937cae", pants: "#d98aa0", pantsD: "#b86b82" } }, face: { eyes: .8, tired: true, brows: "worried" }, arms: [{ to: [288, 300], bend: 1, hand: "relaxed" }, { to: [348, 320], bend: -1, hand: "relaxed" }] });
    s += m.svg + Z.baby(318, 318, .48) + ring14(304, 340, 250, 290, clamp(u / 2.4)); }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.pump(90, 112, .36, { size: "" }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.foot(110, 120, .38, { flat: 1 }) + Z.torso(250, 150, .38, { abs: 1, gap: 1 }) + Z.uterus(390, 140, .45, { size: 0 }) + Z.pear(390, 230, .4) + Z.brain(520, 140, .22, { glow: 1 }) +
    callout("1", 60, 40, ease(u / .3)) + callout("2", 210, 40, ease(u / .3 - .5)) + callout("3", 350, 40, ease(u / .3 - 1)) + callout("4", 470, 40, ease(u / .3 - 1.5));
};
