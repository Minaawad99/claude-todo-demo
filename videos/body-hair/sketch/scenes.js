window.CHUNKS = [[0.0, 0.3095, 0.6905], [0.0, 0.5926], [0.0, 0.3793], [0.0, 0.4194], [0.0, 0.4615], [0.0, 0.1413, 0.4022, 0.6522, 0.8804], [0.0, 0.4412, 0.7647], [0.0], [0.0, 0.2917, 0.625], [0.0, 0.3696, 0.6087], [0.0, 0.209, 0.4179, 0.791], [0.0, 0.4314, 0.6471], [0.0, 0.2951, 0.4918, 0.6066, 0.8197], [0.0, 0.1912, 0.3824, 0.6765], [0.0, 0.2373, 0.4407, 0.7288], [0.0, 0.2133, 0.5867, 0.8], [0.0, 0.1688, 0.4545, 0.7532], [0.0, 0.1585, 0.4634, 0.7317], [0.0, 0.3019, 0.6226, 0.9434], [0.0, 0.1833, 0.55, 0.8333], [0.0, 0.4706, 0.8824], [0.0, 0.1379, 0.5517, 0.7241], [0.0, 0.2131, 0.4098, 0.7049], [0.0, 0.2, 0.4267, 0.7067], [0.0, 0.1744, 0.4302, 0.593, 0.8023], [0.0], [0.0, 0.6304]];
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

// ── «ليه الستات عندهم شعر في الجسم؟» — shots. Skin and follicles from draw.js (LZ.*, the laser episode's cut-open skin with
// vellus hair added), people from the shared person kit. Camera: the «طب إزاي؟» hold-then-fly. Line 15 is the bio ad:
// the panel blurs, a phone with the channel's profile slides up, a hand taps the bio link, then the blur lifts (adOverlay).
var FX = [.14, .38, .62, .86], BX = 40, BY = 330, BW = 540;
var W = [320, 470, 1.0], F = [228, 470, 1.75], B = [190, 560, 2.5], WIDE = [320, 393, 1];
var WOMAN = { hair: "long", fem: true }, WCOL = Object.assign({}, PERSON.colors, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" });
var HAIR = "#3b2519", ANDRO = "#c9822f";

// the skin block: every follicle vellus (v 1) unless given; mid = the second follicle's own options
function block(mid, all, o) {
  var fol = FX.map(function (x, i) { return Object.assign({ x: x, v: 1 }, all || {}, i === 1 ? mid || {} : {}); });
  return LZ.skinBlock(BX, BY, BW, fol, Object.assign({ v: 1 }, o || {})).svg;
}
var MIDX = BX + FX[1] * BW;   // x of the follicle we follow (where it meets the skin)
// a face: the kit's head, breathing, tilting and blinking
function head(x, y, s, fc, of, col) {
  var t = window.__t, bl = Math.sin(t * 2.3 + x) > .965 ? .05 : (fc && fc.eyes) || 1;
  return PERSON.head([x, y + 1.5 * Math.sin(t * 1.6 + x)], s, 2.5 * Math.sin(t * 1.1 + x), { face: Object.assign({}, fc || {}, { eyes: bl }), _of: of || WOMAN }, col || WCOL);
}
// two or three dark terminal hairs on the chin of a head drawn at (x, y) scale s; k 0..1 grows them
function chinHairs(x, y, s, k, n) {
  if (k <= 0) return ""; var g = "", P = [[-5, 23.5, -.5], [1, 25.6, .1], [6, 23.2, .6]];
  for (var i = 0; i < (n || 3); i++) { var p = P[i], bx = x + p[0] * s, by = y + p[1] * s, L = (8 + 2 * (i % 3)) * s * k, a = Math.PI / 2 + p[2] + .1 * Math.sin(window.__t * 2 + i);
    g += '<path d="M' + f(bx) + ' ' + f(by) + ' q' + f(Math.cos(a) * L * .6 + 2 * s) + ' ' + f(Math.sin(a) * L * .5) + ' ' + f(Math.cos(a) * L) + ' ' + f(Math.sin(a) * L) + '" stroke="' + HAIR + '" stroke-width="' + f(.95 * s) + '" fill="none" stroke-linecap="round"/>'; }
  return g;
}
// an ant walking (real anatomy: head with mandibles and elbowed antennae, thorax with 6 legs, petiole, gaster), seen from above-side
function ant(x, y, s, t, dir) {
  dir = dir || 1; var g = "", ph = t * 9, C2 = "#4a2a1a";
  for (var i = 0; i < 3; i++) for (var sd = -1; sd <= 1; sd += 2) { var sw = Math.sin(ph + i * 2.1 + (sd > 0 ? Math.PI : 0)) * 5, bx = -4 + i * 6;
    g += '<path d="M' + bx + ' 2 L' + f(bx + (i - 1) * 7 + sw) + ' ' + (sd > 0 ? 10 : 6) + ' L' + f(bx + (i - 1) * 12 + sw * 1.4) + ' 16" stroke="' + INK + '" stroke-width="1.6" fill="none" stroke-linejoin="round"/>'; }
  g += '<ellipse cx="-20" cy="0" rx="13" ry="9" fill="' + C2 + '" stroke="' + INK + '" stroke-width="1.6"/>' + '<ellipse cx="-20" cy="0" rx="13" ry="9" fill="url(#vol)"/>';   // gaster
  g += '<circle cx="-7" cy="1" r="3" fill="' + C2 + '" stroke="' + INK + '" stroke-width="1.2"/>';   // petiole
  g += '<ellipse cx="3" cy="0" rx="9" ry="5.5" fill="' + C2 + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="3" cy="0" rx="9" ry="5.5" fill="url(#vol)"/>';   // thorax
  g += '<ellipse cx="17" cy="-1" rx="7" ry="6.5" fill="' + C2 + '" stroke="' + INK + '" stroke-width="1.6"/><ellipse cx="17" cy="-1" rx="7" ry="6.5" fill="url(#vol)"/><circle cx="20" cy="-3" r="1.4" fill="#111"/>';
  var aw = Math.sin(t * 5) * 2; g += '<path d="M20 -6 L26 -14 L33 ' + f(-12 + aw) + ' M18 -6 L22 -15 L30 ' + f(-18 - aw) + '" stroke="' + INK + '" stroke-width="1.3" fill="none"/><path d="M23 2 l5 2 M23 0 l5 -1" stroke="' + INK + '" stroke-width="1.4"/>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * dir) + ' ' + f(s) + ')">' + g + '</g>';
}
// an androgen molecule (testosterone's skeleton: three six-rings and a five-ring, a =O and an –OH), ball and stick
function steroid(x, y, s, k, glow) {
  if (k <= 0) return ""; var a = 14, r3 = Math.sqrt(3), pts = [], edges = [];
  function hex(cx, cy) { var v = []; for (var i = 0; i < 6; i++) { var an = (90 + 60 * i) * Math.PI / 180; v.push([cx + a * Math.cos(an), cy - a * Math.sin(an)]); } return v; }
  var A = hex(0, 0), Bh = hex(r3 * a, 0), Ch = hex(1.5 * r3 * a, -1.5 * a);
  var c1 = Ch[4], c2 = Ch[5], mx = (c1[0] + c2[0]) / 2 + a * .95, my = (c1[1] + c2[1]) / 2 - a * .2, D = [c2, [mx + 2, my + a * .85], [mx + a * .55, my - a * .1], [mx - 2, my - a * .95], c1];
  [A, Bh, Ch].forEach(function (v) { for (var i = 0; i < 6; i++) edges.push([v[i], v[(i + 1) % 6]]); });
  for (var i = 0; i < 4; i++) edges.push([D[i], D[i + 1]]);
  var O1 = [A[2][0] - a * .9, A[2][1] + a * .5], OH = [D[2][0] + a, D[2][1] - a * .3];
  edges.push([A[2], O1]); edges.push([D[2], OH]);
  var g = glow ? '<circle cx="' + f(a * 1.6) + '" cy="' + f(-a * .6) + '" r="' + f(a * 3.4 * (1 + .06 * Math.sin(window.__t * 4))) + '" fill="' + ANDRO + '" opacity=".22"/>' : "";
  edges.forEach(function (e) { g += '<path d="M' + f(e[0][0]) + ' ' + f(e[0][1]) + ' L' + f(e[1][0]) + ' ' + f(e[1][1]) + '" stroke="' + INK + '" stroke-width="3.6" stroke-linecap="round"/><path d="M' + f(e[0][0]) + ' ' + f(e[0][1]) + ' L' + f(e[1][0]) + ' ' + f(e[1][1]) + '" stroke="#e6b25c" stroke-width="1.8" stroke-linecap="round"/>'; });
  A.concat(Bh, Ch, D).forEach(function (p) { g += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="3.4" fill="' + ANDRO + '" stroke="' + INK + '" stroke-width="1.1"/>'; });
  g += '<circle cx="' + f(O1[0]) + '" cy="' + f(O1[1]) + '" r="5" fill="#c4473a" stroke="' + INK + '" stroke-width="1.2"/><circle cx="' + f(OH[0]) + '" cy="' + f(OH[1]) + '" r="5" fill="#c4473a" stroke="' + INK + '" stroke-width="1.2"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(8 * Math.sin(window.__t * .9 + x)) + ') scale(' + f(s * pop(k)) + ') translate(' + f(-a * 1.6) + ' ' + f(a * .6) + ')', g);
}
// androgen molecules riding the blood vessel at the bottom of the dermis; dock 0..1 pulls them to the followed follicle's bulb
function andros(n, k, dock, t) {
  var g = "", vy = BY + 26 + 250 - 4, bx = MIDX - .18 * 268, by = BY + 268 - 14;
  for (var i = 0; i < n; i++) { var u = ((t * .08 + i / n) % 1), x = BX + 20 + u * (BW - 40), y = vy - 10 + 6 * Math.sin(t * 2 + i);
    var dk = clamp(dock * 1.6 - (i % 3) * .3); if (i < 3) { x = lerp(x, bx - 20 + i * 18, dk); y = lerp(y, by + 18 - (i % 2) * 12, dk); }
    g += steroid(x, y, .42, k, dk > .9); }
  return g;
}
// a big hair close-up (shaving): skin at y0, the hair rising to a tapered tip, or cut flat at cutY; regrow 0..1 after the cut
function bigHair(x, y0, len, o) {
  o = o || {}; var w = 26, g = "", top = y0 - len, cut = o.cut != null ? o.cut : null, sw = 3 * Math.sin(window.__t * 1.6);
  g += '<rect x="-400" y="' + f(y0) + '" width="1440" height="420" fill="#e4a593"/><rect x="-400" y="' + f(y0) + '" width="1440" height="38" fill="#d9907d"/>';
  g += '<path d="M-400 ' + f(y0) + ' Q160 ' + f(y0 - 6) + ' 320 ' + f(y0) + ' T1040 ' + f(y0) + '" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  // the follicle under the skin
  g += '<path d="M' + f(x - w * .9) + ' ' + f(y0) + ' L' + f(x - w * .9) + ' ' + f(y0 + 200) + ' Q' + f(x) + ' ' + f(y0 + 250) + ' ' + f(x + w * .9) + ' ' + f(y0 + 200) + ' L' + f(x + w * .9) + ' ' + f(y0) + '" fill="#f6d9cd" stroke="' + INK + '" stroke-width="2"/>';
  var shaft;
  if (cut == null) shaft = [[x - w / 2, y0 + 190], [x - w / 2, y0 - len * .55], [x - w * .18 + sw, top + 14], [x + sw, top], [x + w * .18 + sw, top + 14], [x + w / 2, y0 - len * .55], [x + w / 2, y0 + 190]];
  else { var ct = cut - (o.regrow || 0) * 70; shaft = [[x - w / 2, y0 + 190], [x - w / 2, ct + 3], [x - w / 2 + 3, ct], [x + w / 2 - 3, ct], [x + w / 2, ct + 3], [x + w / 2, y0 + 190]]; }
  g += '<path d="M' + shaft.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="' + HAIR + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  g += '<path d="M' + shaft.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="url(#vol)"/>';
  for (var j = 0; j < 10; j++) { var yy = y0 + 170 - j * (len + 150) / 11; if (cut != null && yy < cut - (o.regrow || 0) * 70 + 8) break; if (cut == null && yy < top + 30) break; g += '<path d="M' + f(x - w / 2 + 3) + ' ' + f(yy) + ' l' + f(w - 6) + ' -5" stroke="#6e4a33" stroke-width="1.6"/>'; }   // cuticle scales
  return g;
}
// a safety razor seen from the side: handle and head with the blade edge, at (x, y) (blade edge point), angle in deg
function razor(x, y, s, ang) {
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang || 0) + ') scale(' + f(s) + ')">' +
    '<rect x="-12" y="-150" width="24" height="140" rx="10" fill="#8a929c" stroke="' + INK + '" stroke-width="2.4"/><rect x="-12" y="-150" width="24" height="140" rx="10" fill="url(#vol)"/>' +
    '<path d="M-12 -120 h24 M-12 -100 h24 M-12 -80 h24 M-12 -60 h24" stroke="#5d646c" stroke-width="2"/>' +
    '<path d="M-70 -14 L70 -14 L76 0 L-76 0 Z" fill="#c9ced4" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M-78 0 L78 0" stroke="#eef3f7" stroke-width="3"/><path d="M-60 -20 h120" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/></g>';
}
// a retro radio (analogy): body, grille, tuning window, volume knob turned by k, sound arcs as loud as v
function radio(x, y, s, k, v, t) {
  var g = '<rect x="-120" y="-70" width="240" height="140" rx="22" fill="#b8643f" stroke="' + INK + '" stroke-width="3"/><rect x="-120" y="-70" width="240" height="140" rx="22" fill="url(#vol)"/>' +
    '<path d="M-60 -70 L-20 -118 M60 -70 L90 -112" stroke="' + INK + '" stroke-width="3"/><circle cx="90" cy="-114" r="5" fill="' + INK + '"/>' +
    '<rect x="-100" y="-50" width="110" height="100" rx="10" fill="#e9dcc0" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var i = 0; i < 5; i++) for (var j = 0; j < 4; j++) g += '<circle cx="' + (-88 + j * 26) + '" cy="' + (-34 + i * 17) + '" r="5" fill="#7a5a44"/>';
  g += '<rect x="24" y="-50" width="80" height="34" rx="5" fill="#f4ecd4" stroke="' + INK + '" stroke-width="2"/><path d="M32 -33 h64" stroke="' + INK + '" stroke-width="1.2"/><path d="M' + f(50 + 30 * Math.sin(t * .3)) + ' -48 v30" stroke="' + ORANGE + '" stroke-width="2.4"/>';
  var ka = -130 + 260 * k; g += '<circle cx="64" cy="24" r="24" fill="#3a3d44" stroke="' + INK + '" stroke-width="2.4"/><circle cx="64" cy="24" r="24" fill="url(#vol)"/><path d="M64 24 L' + f(64 + 18 * Math.sin(ka * Math.PI / 180)) + ' ' + f(24 - 18 * Math.cos(ka * Math.PI / 180)) + '" stroke="#f4ecd4" stroke-width="4" stroke-linecap="round"/>';
  g += T("الصوت", 64, 66, 13, "#f4ecd4", 800);
  for (var r = 0; r < 3; r++) { var u = (t * .9 + r / 3) % 1, rr = 140 + u * 90, op = v * (1 - u); if (op > .02) g += '<path d="M' + f(-rr * .5) + ' ' + f(-rr * .87) + ' A' + rr + ' ' + rr + ' 0 0 0 ' + f(-rr * .5) + ' ' + f(rr * .87) + '" transform="translate(70 0) scale(-1 1) translate(-70 0)" stroke="' + BLUE + '" stroke-width="' + f(2 + 5 * v) + '" fill="none" opacity="' + f(op) + '"/>'; }
  for (var n = 0; n < 4; n++) { var u2 = (t * .5 + n / 4) % 1, nx = 150 + 60 * u2 + 14 * Math.sin(t * 3 + n), ny = -40 - 120 * u2; g += G('translate(' + f(nx) + ' ' + f(ny) + ')', '<path d="M0 0 v-26 l14 -5 v24" stroke="' + INK + '" stroke-width="2.6" fill="none"/><ellipse cx="-4" cy="1" rx="6" ry="4.5" fill="' + INK + '"/><ellipse cx="10" cy="-6" rx="6" ry="4.5" fill="' + INK + '"/>', (.15 + .85 * v) * (1 - u2)); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + g + '</g>';
}
// a DNA double helix (genes), turning slowly
function dna(x, y, h, t, k) {
  if (k <= 0) return ""; var g = "", n = 15, cols = [ORANGE, BLUE, OLIVE, "#c9a13f"];
  for (var i = 0; i < n; i++) { var yy = y - h / 2 + i * h / (n - 1), a = i * .62 + t * 1.2, x1 = x + 46 * Math.sin(a), x2 = x - 46 * Math.sin(a), z = Math.cos(a);
    g += '<path d="M' + f(x1) + ' ' + f(yy) + ' L' + f(x2) + ' ' + f(yy) + '" stroke="' + cols[i % 4] + '" stroke-width="5" opacity="' + f(.55 + .45 * Math.abs(z)) + '"/>';
    g += '<circle cx="' + f(x1) + '" cy="' + f(yy) + '" r="' + f(6 + 2 * z) + '" fill="#8fa9c7" stroke="' + INK + '" stroke-width="1.4"/><circle cx="' + f(x2) + '" cy="' + f(yy) + '" r="' + f(6 - 2 * z) + '" fill="#8fa9c7" stroke="' + INK + '" stroke-width="1.4"/>'; }
  return appear(k, g);
}
// a dial (sensitivity) 0..1
function dial(x, y, r, v, txt) {
  var a = (-120 + 240 * v) * Math.PI / 180;
  return '<g data-flat="1"><path d="M' + f(x - r * .87) + ' ' + f(y + r * .5) + ' A' + r + ' ' + r + ' 0 1 1 ' + f(x + r * .87) + ' ' + f(y + r * .5) + '" stroke="' + INK + '" stroke-width="3" fill="none"/>' +
    '<path d="M' + f(x + r * .5) + ' ' + f(y - r * .87) + ' A' + r + ' ' + r + ' 0 0 1 ' + f(x + r * .87) + ' ' + f(y + r * .5) + '" stroke="' + ORANGE + '" stroke-width="7" fill="none"/>' +
    '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + r * .8 * Math.sin(a)) + ' ' + f(y - r * .8 * Math.cos(a)) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="6" fill="' + INK + '"/></g>' + T(txt, x, y + r * .9 + 20, 20, INK, 800);
}
// a woman's front with the organs that make androgens drawn through her: kidneys with the adrenal caps, the womb with both ovaries
function womanOrgans(x, y, s, kO, kA, t) {
  var P = PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.5), face: { mouth: "neutral", look: [0, .3] } }).svg;
  var g = '<g opacity=".93">', u = function (dx, dy) { return [x + dx * s, y + dy * s]; };
  // the kidneys (bean shapes) and the adrenal glands sitting on top of them like caps
  [-1, 1].forEach(function (sd) {
    var c = u(sd * 15, -50), kid = [];
    for (var i = 0; i < 16; i++) { var an = i / 16 * Math.PI * 2, rr = 1 - (Math.cos(an) * sd < -.6 ? .25 : 0); kid.push([c[0] + Math.cos(an) * 6.5 * s * rr, c[1] + Math.sin(an) * 12 * s]); }
    g += solid(kid, "#a4513f", 1.8);
    var ad = [u(sd * 10, -62), u(sd * 15, -70), u(sd * 21, -63), u(sd * 18, -60), u(sd * 12, -60)];
    g += solid(ad, kA > 0 ? LZ.mix("#d9b860", ANDRO, kA) : "#d9b860", 1.6);
    if (kA > 0) g += '<circle cx="' + f(u(sd * 15, -65)[0]) + '" cy="' + f(u(sd * 15, -65)[1]) + '" r="' + f(12 * s * (1 + .15 * Math.sin(t * 5))) + '" fill="' + ANDRO + '" opacity="' + f(.3 * kA) + '"/>';
  });
  // the womb (an upside-down pear), the tubes and the ovaries
  var wb = [u(0, -14), u(-5, -19), u(-7.5, -28), u(-7, -36), u(0, -38), u(7, -36), u(7.5, -28), u(5, -19)];
  g += solid(wb, "#c97a6e", 1.8);
  [-1, 1].forEach(function (sd) {
    var tube = [u(sd * 6.5, -35), u(sd * 12, -38), u(sd * 18, -34), u(sd * 19, -28)]; g += '<path d="' + CRd(tube, false) + '" stroke="' + INK + '" stroke-width="' + f(3.2 * s) + '" fill="none" stroke-linecap="round"/><path d="' + CRd(tube, false) + '" stroke="#d99a8c" stroke-width="' + f(1.8 * s) + '" fill="none" stroke-linecap="round"/>';
    var oc = u(sd * 15, -26), ov = []; for (var i = 0; i < 12; i++) { var an = i / 12 * Math.PI * 2; ov.push([oc[0] + Math.cos(an) * 4.5 * s, oc[1] + Math.sin(an) * 3 * s]); }
    g += solid(ov, kO > 0 ? LZ.mix("#e8c0a8", ANDRO, kO) : "#e8c0a8", 1.6);
    if (kO > 0) g += '<circle cx="' + f(oc[0]) + '" cy="' + f(oc[1]) + '" r="' + f(9 * s * (1 + .15 * Math.sin(t * 5 + 1))) + '" fill="' + ANDRO + '" opacity="' + f(.3 * kO) + '"/>';
  });
  return P + g + '</g>';
}
// an ovary in section: stroma, a few follicles; pcos 0..1 lines it with a string of small cysts under the capsule
function ovary(x, y, s, pcos) {
  var g = "", pts = []; for (var i = 0; i < 24; i++) { var an = i / 24 * Math.PI * 2; pts.push([Math.cos(an) * 120 * (1 + .04 * Math.sin(an * 3)), Math.sin(an) * 78 * (1 + .05 * Math.cos(an * 2))]); }
  g += solid(pts, "#e6b8a2", 2.6, "volSoft");
  for (var j = 0; j < 40; j++) g += '<path d="M' + f(-100 + hash(j) * 200) + ' ' + f(-60 + hash(j + 9) * 120) + ' q6 -4 12 0" stroke="#c99580" stroke-width="1.4" fill="none"/>';
  if (pcos < .5) { g += C(-30, -8, 22, "#f4e6c6", 2) + C(40, 18, 14, "#f4e6c6", 1.8) + C(10, -36, 9, "#f4e6c6", 1.6) + C(-60, 30, 8, "#f4e6c6", 1.4); }
  else for (var c = 0; c < 13; c++) { var an = c / 13 * Math.PI * 2 + .2; g += C(Math.cos(an) * 92, Math.sin(an) * 56, 13 + 2 * Math.sin(c * 1.7), "#f2ead2", 1.8); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ') rotate(' + f(1.5 * Math.sin(window.__t)) + ')">' + g + '</g>';
}
// palm, sole and lips thumbnails (the three places with no vellus)
function palmIcon() { return PERSON.hand([0, 48], -Math.PI / 2, "open", 1, 2.6, WCOL, true); }
function soleIcon() {
  var pts = [[-4, -58], [10, -56], [20, -44], [22, -22], [16, 0], [18, 24], [20, 44], [8, 58], [-8, 58], [-18, 42], [-16, 20], [-20, -4], [-22, -30], [-16, -50]];
  var g = solid(pts, WCOL.skin, 2.2);
  [[-10, -66, 8], [3, -70, 6], [13, -66, 5.5], [20, -60, 5], [25, -52, 4.5]].forEach(function (q) { g += '<ellipse cx="' + q[0] + '" cy="' + q[1] + '" rx="' + q[2] + '" ry="' + (q[2] * 1.2) + '" fill="' + WCOL.skin + '" stroke="' + INK + '" stroke-width="1.6"/>'; });
  return g + '<path d="M-14 -20 q14 6 30 0 M-12 30 q12 6 26 0" stroke="' + WCOL.skinD + '" stroke-width="1.4" fill="none"/>';
}
function lipsIcon() {
  var up = [[-46, 4], [-24, -12], [-10, -16], [0, -10], [10, -16], [24, -12], [46, 4], [0, 6]], lo = [[-46, 4], [0, 6], [46, 4], [24, 22], [0, 28], [-24, 22]];
  return solid(up, "#b8545c", 2.2) + solid(lo, "#c4626a", 2.2) + '<path d="M-46 4 Q0 10 46 4" stroke="' + INK + '" stroke-width="2.2" fill="none"/><path d="M-18 16 q18 4 36 0" stroke="#e3a1a6" stroke-width="3" fill="none" opacity=".7"/>';
}
function noHair(x, y, k) { return G('translate(' + f(x) + ' ' + f(y) + ')', '<circle r="18" fill="' + PAPER + '" stroke="' + ORANGE + '" stroke-width="3"/><path d="M-6 8 q2 -10 8 -16" stroke="' + INK + '" stroke-width="2.2" fill="none"/><path d="M-12 12 L12 -12" stroke="' + ORANGE + '" stroke-width="3.4"/>', k); }
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 15 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-20" width="' + w + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 9, 22, "#fbf8f1", 800)); }
function cal(x, y, txt, k) { return iconBox(x, y, 130, '<rect x="-40" y="-34" width="80" height="70" rx="6" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-40" y="-34" width="80" height="18" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>' +
  '<path d="M-24 -42 V-28 M24 -42 V-28" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' + T(txt, 0, 20, txt.length > 6 ? 15 : 19, INK, 800), k); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 120, ORANGE, 800), k); }
function chimp(s) {   // a chimpanzee's face: dark fur, big ears, the pale bare face with the brow ridge, deep-set eyes, wide nostrils and the long upper lip
  var fur = [[0, -62], [34, -56], [54, -30], [56, 6], [46, 40], [24, 60], [0, 64], [-24, 60], [-46, 40], [-56, 6], [-54, -30], [-34, -56]];
  var face = [[0, -30], [22, -34], [36, -20], [34, 2], [30, 22], [20, 44], [0, 52], [-20, 44], [-30, 22], [-34, 2], [-36, -20], [-22, -34]];
  var g = '<ellipse cx="-58" cy="-2" rx="14" ry="19" fill="#c9a48a" stroke="' + INK + '" stroke-width="2"/><ellipse cx="58" cy="-2" rx="14" ry="19" fill="#c9a48a" stroke="' + INK + '" stroke-width="2"/>' + solid(fur, "#2e231c", 2.2) + solid(face, "#c9a48a", 2);
  for (var i = 0; i < 14; i++) { var an = -2.6 + i * .38; g += '<path d="M' + f(Math.cos(an) * 50) + ' ' + f(Math.sin(an) * 52) + ' l' + f(Math.cos(an) * 10) + ' ' + f(Math.sin(an) * 10) + '" stroke="#5a4636" stroke-width="2"/>'; }
  g += '<path d="M-32 -16 Q-16 -26 0 -18 Q16 -26 32 -16" stroke="' + INK + '" stroke-width="3" fill="#b38e74"/><circle cx="-14" cy="-10" r="4.5" fill="#2a1a10"/><circle cx="14" cy="-10" r="4.5" fill="#2a1a10"/>';
  g += '<path d="M-8 12 q8 6 16 0" stroke="' + INK + '" stroke-width="2" fill="none"/><circle cx="-5" cy="12" r="2.4" fill="' + INK + '"/><circle cx="5" cy="12" r="2.4" fill="' + INK + '"/><path d="M-20 34 Q0 42 20 34" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  return '<g transform="scale(' + s + ')">' + g + '</g>';
}

// 4 · «طب الشعر ده جه منين أصلاً؟» — the cut-open skin, a question mark
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + appear(at(u, 0, .6), block()) + q(530, 220, at(u, .3, .3)); });
shot([4, 1], fly(W, F, 1.8), function (u, d, t) { return paper() + block() + q(530, 220, 1); });
// 5 · born covered in tiny, soft, pale hair you can't see — vellus
shot(5, still(F[0], F[1], F[2]), function (u, d, t) { return paper() + block() + label(MIDX + 12, BY - 22, MIDX + 120, BY - 120, "شعر صغير", INK, at(u, .2, .5), 20); });
shot([5, 1], fly(F, W, 1.8), function (u, d, t) { return paper() + block() + sweep(0, 0, 640, 786, at(u, .2, 1.4), "r", '<rect x="' + BX + '" y="' + (BY - 80) + '" width="' + (BW + 50) + '" height="80" fill="#e8cfae" opacity=".35"/>'); });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + chip("ناعم", 160, 170, "#b08a66", at(u, .1, .3)) + chip("فاتح", 330, 170, "#c9a984", at(u, .5, .3)); });
shot([5, 3], fly(W, [320, 260, 1.8], 1.8), function (u, d, t) {   // so fine you can't see it: a magnifier finds it
  return paper() + block() + inset(470, 170, 90, '<g transform="scale(2.4) translate(' + f(-MIDX - 30) + ' ' + f(-BY + 30) + ')">' + block() + '</g>', at(u, 1.2, .4));
});
shot([5, 4], still(320, 260, 1.8), function (u, d, t) { return paper() + block() + label(MIDX + 12, BY - 22, MIDX - 60, BY - 140, "الزغب", OLIVE, at(u, .1, .5), 24); });
// 6 · except the palms, the soles and the lips
var NO = [[140, 300], [320, 300], [500, 300]];
function noZones(u, n, ks) {
  var s = paper(), icons = [palmIcon, soleIcon, lipsIcon], names = ["كف الإيد", "بطن الرجل", "الشفايف"];
  for (var i = 0; i < 3; i++) { var k = ks[i]; if (k <= 0) continue; s += iconBox(NO[i][0], NO[i][1], 160, icons[i](), k) + G("", T(names[i], NO[i][0], NO[i][1] + 120, 24, OLIVE, 800), k) + noHair(NO[i][0] + 62, NO[i][1] - 62, k); }
  return s + G("", T("مفيش زغب", 320, 560, 34, ORANGE, 800), ks[2]);
}
shot(6, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return noZones(u, 0, [at(u, 0, .3), 0, 0]); });
shot([6, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return noZones(u, 1, [1, at(u, 0, .3), 0]); });
shot([6, 2], holdFly(WIDE, [320, 360, 1.25], .4), function (u, d, t) { return noZones(u, 2, [1, 1, at(u, 0, .3)]); });
// 7 · «طب الزغب ده لازمته إيه؟»
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + q(530, 200, at(u, .2, .3)); });
// 8 · it feels any insect walking on your skin, before it can bite
function antX(t0, t) { return 120 + (t - t0) * 55; }
function bentBlock(ax) {   // the vellus hairs bend where the ant walks: the followed follicle's hair is pushed when the ant is over it
  var near = Math.abs(ax - (MIDX + 30)) < 60; return block(near ? { out: 50, tilt: .55 } : {});
}
var T8 = LN[8].start;
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { var ax = antX(T8, t); return paper() + bentBlock(ax) + ant(ax, BY - 62, 2.2, t); });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var ax = antX(T8, t), s = paper() + bentBlock(ax) + ant(ax, BY - 62, 2.2, t), bx = MIDX - .18 * 120, by = BY + 120;
  for (var i = 0; i < 6; i++) { var p = ((t * 1.4 + i / 6) % 1); s += '<circle cx="' + f(lerp(bx, BX + 30, p)) + '" cy="' + f(lerp(by, BY + 230, p)) + '" r="6" fill="#7fb2d6" stroke="' + BLUE + '" stroke-width="1.4"/>'; }
  return s + '<path d="M' + f(bx) + ' ' + f(by) + ' L' + (BX + 30) + ' ' + (BY + 230) + '" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="4 6"/>' + label(bx - 30, by + 40, 150, 680, "عصب الإحساس", BLUE, at(u, .3, .5), 19);
});
shot([8, 2], fly(W, [MIDX + 40, 300, 1.8], 1.8), function (u, d, t) { var ax = antX(T8, t); return paper() + bentBlock(ax) + ant(ax, BY - 62, 2.2, t) + G("", T("!", MIDX + 70, 200, 90, ORANGE, 900), at(u, 1.4, .3)); });
// 9 · what turns a soft hair dark and thick?
shot(9, fly([MIDX + 40, 300, 1.8], W, 1.8), function (u, d, t) { return paper() + block(); });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + dim(at(u, .1, .4), block({ v: 1 }, {}, {})) + '<g>' + LZ.follicle(MIDX, BY, 266, { v: 1 }) + '</g>' + '<rect x="' + (MIDX - 60) + '" y="' + (BY - 90) + '" width="120" height="390" rx="12" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="10 8"/>'; });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { var v = 1 - .6 * (.5 - .5 * Math.cos(Math.min(u, 3) * 2.2)); return paper() + dim(1, block()) + LZ.follicle(MIDX, BY, 266, { v: v }) + q(520, 200, at(u, .3, .3)); });
// 10 · hormones called androgens — the «male hormones»
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + andros(6, at(u, 0, .5), 0, t); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + andros(6, 1, 0, t) + iconBox(470, 170, 210, steroid(0, 0, 1.7, 1, true) + T("أندروجين", 0, 88, 22, ANDRO, 800), at(u, 0, .3)); });
shot([10, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + andros(6, 1, 0, t) + iconBox(470, 170, 210, steroid(0, 0, 1.7, 1, true) + T("أندروجين", 0, 88, 22, ANDRO, 800), 1) + tag("«هرمونات رجالي»", 220, 150, at(u, .9, .3), 22, INK); });
// 11 · every woman's body makes them: the ovaries and the adrenal glands
var WO = [320, 450, 1.8], WOv = [320, 486, 3.0], WAd = [320, 430, 3.0];
shot(11, holdFly([320, 430, 1.1], WO, .9), function (u, d, t) { return paper() + womanOrgans(320, 520, 1.6, 0, 0, t); });
shot([11, 1], fly(WO, WOv, 1.4), function (u, d, t) { var k = at(u, .2, .4); return paper() + womanOrgans(320, 520, 1.6, k, 0, t) + label(296, 478, 268, 450, "المبايض", OLIVE, at(u, .4, .5), 10) + steroid(266, 495, .12, k, false); });
shot([11, 2], fly(WOv, WAd, 1.2), function (u, d, t) { var k = at(u, .3, .4); return paper() + womanOrgans(320, 520, 1.6, 1, k, t) + label(342, 414, 300, 392, "الغدة الكظرية", OLIVE, at(u, .6, .5), 10); });
// 12 · if a follicle is sensitive to them, it wakes up, and the hair grows thicker and darker
var MB = [MIDX - .18 * 266, BY + 250, 2.4];
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + andros(6, 1, at(u, .3, d), t); });
shot([12, 1], fly(W, MB, 1.6), function (u, d, t) { return paper() + block() + andros(6, 1, 1, t) + label(MB[0] + 12, MB[1] - 18, MB[0] + 70, MB[1] - 80, "البُصيلة", OLIVE, at(u, 1.2, .4), 12); });
shot([12, 2], still(MB[0], MB[1], MB[2]), function (u, d, t) { return paper() + block({ v: 1 - .15 * at(u, 0, .4), k: .5 + .4 * Math.sin(t * 6) * .5 }) + andros(6, 1, 1, t); });
shot([12, 3], fly(MB, W, 1.6), function (u, d, t) { return paper() + block({ v: 1 - at(u, .1, 2.4) }) + andros(6, 1, 1, t); });
shot([12, 4], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block({ v: 0 }) + andros(6, 1, 1, t) + chip("أتخن وأغمق", MIDX + 20, 170, ORANGE, at(u, .1, .3)); });
// 13 · like turning up the radio: the song was already playing, you just hear it now
shot(13, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + radio(300, 440, 1.5, .08, .08, t); });
shot([13, 1], holdFly(WIDE, [380, 400, 1.2], .3), function (u, d, t) { var k = .08 + .9 * at(u, .1, 1.2); return paper() + radio(300, 440, 1.5, k, k, t); });
shot([13, 2], still(380, 400, 1.2), function (u, d, t) { return paper() + radio(300, 440, 1.5, .98, 1, t) + chip("كانت شغالة", 300, 210, BLUE, at(u, .1, .3)); });
shot([13, 3], still(380, 400, 1.2), function (u, d, t) { return paper() + radio(300, 440, 1.5, .98, 1, t) + chip("كانت شغالة", 300, 210, BLUE, 1) + iconBox(500, 640, 150, '<g transform="translate(-150 -330) scale(.5)">' + block({ v: 0 }) + '</g>', at(u, .3, .3)); });
// 14 (and 15 under the blur) · why does one woman's chin grow hair, and her friend's doesn't?
function twoWomen(u, t, kh, kq) {
  return paper() + head(170, 330, 3.2, { mouth: "neutral", look: [.4, .2] }) + chinHairs(170, 330, 3.2, kh) + head(470, 330, 3.2, { mouth: "smile", look: [-.4, .2] }, WOMAN, Object.assign({}, WCOL, { hair: "#5a3b27", hairL: "#8c6446" })) +
    G("", tag("هي", 170, 620, 1, 26, INK) + tag("صاحبتها", 470, 620, 1, 26, INK), at(u, 0, .4)) + q(325, 250, kq, 140);
}
shot(14, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return twoWomen(u, t, 0, 0); });
shot([14, 1], fly(WIDE, [170, 400, 1.9], 1.4), function (u, d, t) { return twoWomen(u, t, at(u, .3, .8), 0); });
shot([14, 2], fly([170, 400, 1.9], [470, 400, 1.9], 1.2), function (u, d, t) { return twoWomen(u, t, 1, 0) + check(520, 430, .7, at(u, 1, .4), OLIVE); });
shot([14, 3], fly([470, 400, 1.9], WIDE, 1.4), function (u, d, t) { return twoWomen(u, t, 1, at(u, .6, .4)); });
// 16 · back to the hair: genes decide how sensitive the follicle is, not just the amount of hormone
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block({ v: 0 }) + andros(6, 1, 1, t); });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block({ v: 0 }) + andros(6, 1, 1, t) + iconBox(520, 205, 190, dna(0, 0, 160, t, 1) + T("الجينات", 0, 88, 20, OLIVE, 800), at(u, 0, .3)); });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { var v = .5 + .45 * Math.sin(t * 1.4); return paper() + block({ v: 1 - v }) + andros(6, 1, 1, t) + iconBox(520, 205, 190, dna(0, 0, 160, t, 1) + T("الجينات", 0, 88, 20, OLIVE, 800), 1) + G("", dial(140, 200, 56, v, "الحساسية"), at(u, 0, .3)); });
function twoFols(u, t) {   // the same hormone at both follicles: the sensitive one wakes, the other stays vellus
  var s = paper() + LZ.skinBlock(BX, BY, BW, [{ x: .25, v: 0 }, { x: .75, v: 1 }], { v: 1, backHairs: 4 }).svg;
  [[BX + .25 * BW, 0], [BX + .75 * BW, 1]].forEach(function (p, i) { var bx = p[0] - .18 * 266, by = BY + 254; s += steroid(bx - 26, by + 6, .42, 1, true) + steroid(bx + 22, by - 4, .42, 1, true); });
  return s + chip("حساسة", BX + .25 * BW, 190, ORANGE, at(u, .2, .3)) + chip("مش حساسة", BX + .75 * BW, 190, "#6d6a64", at(u, .5, .3)) + G("", T("نفس الهرمون", 320, 760, 26, ANDRO, 800), at(u, .8, .3));
}
shot([16, 3], still(W[0], W[1], W[2]), function (u, d, t) { return twoFols(u, t); });
// 17 · so hair increases at menopause: estrogen drops and the androgens get louder
function hormBars(e, a, t, kL) {
  var g = '<g data-flat="1"><path d="M90 640 H560" stroke="' + INK + '" stroke-width="2.4"/>' + R(150, 640 - 300 * e, 130, 300 * e, "#8fb0c8", 2) + R(370, 640 - 160, 130, 160, ANDRO, 2) + '</g>';
  g += T("الإستروجين", 215, 680, 24, BLUE, 800) + T("الأندروجين", 435, 680, 24, ANDRO, 800);
  for (var r = 0; r < 3; r++) { var uu = (t * .9 + r / 3) % 1, rr = 30 + uu * 70; g += '<path d="M' + f(435 - rr) + ' ' + f(440 - rr * .5) + ' A' + rr + ' ' + rr + ' 0 0 1 ' + f(435 + rr) + ' ' + f(440 - rr * .5) + '" stroke="' + ANDRO + '" stroke-width="4" fill="none" opacity="' + f(a * (1 - uu)) + '"/>'; }
  return g;
}
var OLD = Object.assign({}, WCOL, { hair: "#a39e94", hairL: "#cfcac0" });
shot(17, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + hormBars(1, 0, t) + iconBox(320, 170, 200, head(0, 0, 2.6, { mouth: "neutral" }, WOMAN, OLD), at(u, 0, .3)); });
shot([17, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + hormBars(1, 0, t) + iconBox(320, 170, 200, head(0, 0, 2.6, { mouth: "neutral" }, WOMAN, OLD), 1) + chip("سن اليأس", 320, 318, ORANGE, at(u, .1, .3)); });
shot([17, 2], holdFly(WIDE, [250, 470, 1.2], .2, 1.4), function (u, d, t) { return paper() + hormBars(1 - .65 * at(u, .2, 1.2), 0, t) + iconBox(320, 170, 200, head(0, 0, 2.6, { mouth: "neutral" }, WOMAN, OLD), 1) + chip("سن اليأس", 320, 318, ORANGE, 1) + arrow(215, 380, 215, 470, BLUE, 5, at(u, .4, .5)); });
shot([17, 3], fly([250, 470, 1.2], WIDE, 1.4), function (u, d, t) { return paper() + hormBars(.35, at(u, .2, .5), t) + iconBox(320, 170, 200, head(0, 0, 2.6, { mouth: "neutral" }, WOMAN, OLD) + chinHairs(0, 0, 2.6, at(u, .5, 1)), 1) + chip("صوته أعلى", 435, 560, ANDRO, at(u, 1, .3)); });
// 18 · many think shaving makes hair grow back thicker. No.
var HX = 320, HY0 = 560;
shot(18, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + bigHair(HX, HY0, 330) + razor(560, 300, 1.2, -20); });
shot([18, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { var k = at(u, .1, .8); return paper() + bigHair(HX, HY0, 330, k > .5 ? { cut: HY0 - 40 } : {}) + razor(lerp(560, 60, k), HY0 - 40, 1.2, -8); });
shot([18, 2], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + bigHair(HX, HY0, 330, { cut: HY0 - 40, regrow: at(u, .1, .8) }) + G("", T("أتخن؟", 470, 380, 40, INK, 800), at(u, .3, .3)); });
shot([18, 3], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + bigHair(HX, HY0, 330, { cut: HY0 - 40, regrow: 1 }) + T("أتخن؟", 470, 380, 40, INK, 800) + cross(470, 365, 1.2, at(u, 0, .4)); });
// 19 · the razor cuts the thin tip only, so it grows back with a blunt end that feels coarse
shot(19, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + bigHair(HX, HY0, 330) + label(HX, HY0 - 320, 470, 200, "طرف رفيع", OLIVE, at(u, .1, .5), 24); });
shot([19, 1], holdFly(WIDE, [320, 260, 1.7], .3, 1.4), function (u, d, t) { var k = at(u, .1, .8); return paper() + bigHair(HX, HY0, 330, k > .5 ? { cut: HY0 - 140 } : {}) + razor(lerp(580, 60, k), HY0 - 140, 1.2, -8) + label(HX, HY0 - 320, 470, 200, "طرف رفيع", OLIVE, k > .5 ? 0 : 1, 24); });
shot([19, 2], still(320, 260, 1.7), function (u, d, t) { return paper() + bigHair(HX, HY0, 330, { cut: HY0 - 140, regrow: at(u, 0, .9) }) + label(HX - 12, HY0 - 210, 270, 150, "طرف تخين", ORANGE, at(u, .6, .5), 24); });
shot([19, 3], still(320, 260, 1.7), function (u, d, t) { return paper() + bigHair(HX, HY0, 330, { cut: HY0 - 140, regrow: 1 }) + label(HX - 12, HY0 - 210, 270, 150, "طرف تخين", ORANGE, 1, 24) + tag("خشن", 440, 260, at(u, .1, .3), 26, INK); });
// 20 · lots of dark hair on your face, chest and back… get checked
function zones(u, t, ks) {
  var s = paper() + PERSON.front({ x: 320, y: 470, s: 1.25, legs: "stand", outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.5), face: { mouth: "neutral", brows: "worried", look: [0, .3] } }).svg;
  var Z = [[320, 228, 40, "الوش", 470, 190], [320, 360, 58, "الصدر", 480, 330], [250, 330, 46, "الضهر", 175, 430]];
  Z.forEach(function (z, i) { var k = ks[i]; if (k <= 0) return; s += G("", '<circle cx="' + z[0] + '" cy="' + z[1] + '" r="' + f(z[2] * (1 + .04 * Math.sin(t * 3 + i))) + '" fill="' + ORANGE + '" fill-opacity=".12" stroke="' + ORANGE + '" stroke-width="3.4" stroke-dasharray="9 7"/>', k) + label(z[0] + (z[4] > z[0] ? z[2] * .7 : -z[2] * .7), z[1], z[4], z[5], z[3], ORANGE, k, 24); });
  return s;
}
shot(20, holdFly(WIDE, [320, 330, 1.35], 1.2, 1.4), function (u, d, t) { return zones(u, t, [at(u, .2, .4), at(u, .8, .4), 0]); });
shot([20, 1], still(320, 330, 1.35), function (u, d, t) { return zones(u, t, [1, 1, at(u, .1, .4)]); });
shot([20, 2], still(320, 330, 1.35), function (u, d, t) { return zones(u, t, [1, 1, 1]) + tag("اكشفي", 320, 560, at(u, 0, .3), 34, ORANGE); });
// 21 · about 1 in 10 women have it; the most common cause is PCOS
function tenWomen(u, t, kOn) {
  var s = paper();
  for (var i = 0; i < 10; i++) { var x = 80 + (i % 5) * 120, y = 280 + Math.floor(i / 5) * 250, on = i === 2 && kOn > 0;
    s += PERSON.front({ x: x, y: y, s: .44, legs: "stand", outfit: { base: "womanCasual", hair: "long", fem: true, colors: on ? { shirt: ORANGE, shirtD: "#b85a2a" } : { shirt: "#cfc6b0", shirtD: "#a99f88" } }, breath: .5 + .5 * Math.sin(t * 1.5 + i), face: { mouth: on ? "neutral" : "smile", brows: on ? "worried" : "neutral" } }).svg; }
  return s;
}
shot(21, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return tenWomen(u, t, at(u, .2, .3)) + G("", N("1/10", 320, 760, 60, ORANGE), at(u, .3, .3)); });
shot([21, 1], holdFly(WIDE, [320, 360, 1.3], .6, 1.4), function (u, d, t) { return tenWomen(u, t, 1) + N("1/10", 320, 760, 60, ORANGE); });
shot([21, 2], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + appear(at(u, 0, .5), ovary(320, 400, 1.7, 0)) + T("مبيض طبيعي", 320, 600, 26, OLIVE, 800); });
shot([21, 3], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { var k = at(u, 0, .5); return paper() + G("", ovary(320, 400, 1.7, 0), 1 - k) + G("", ovary(320, 400, 1.7, 1), k) + T("تكيس المبايض", 320, 600, 30, ORANGE, 800) + label(440, 420, 470, 230, "أكياس صغيرة", ORANGE, at(u, .5, .5), 20); });
// 22 · if it shows up suddenly, in a few months, or your voice gets deeper, see a doctor soon
function voiceWave(x, y, w, t, low) { var d = ""; for (var s = 0; s <= w; s += 4) { var o = Math.sin(s / (low ? 34 : 12) * Math.PI - t * 8) * (low ? 30 : 18) * Math.sin(s / w * Math.PI); d += (s ? " L" : "M") + f(x + s) + " " + f(y + o); } return '<path d="' + d + '" stroke="' + (low ? ORANGE : BLUE) + '" stroke-width="4" fill="none"/>'; }
shot(22, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + head(320, 420, 5, { mouth: "o", brows: "worried", eyes: 1.2 }) + chinHairs(320, 420, 5, 1) + G("", T("فجأة!", 520, 200, 40, ORANGE, 800), at(u, .1, .3)); });
shot([22, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return paper() + head(320, 420, 5, { mouth: "o", brows: "worried", eyes: 1.2 }) + chinHairs(320, 420, 5, 1) + cal(140, 170, "كام شهر", at(u, 0, .3)); });
shot([22, 2], holdFly(WIDE, [320, 560, 1.5], .2, 1.2), function (u, d, t) { return paper() + head(320, 420, 5, { mouth: "open", brows: "worried" }) + chinHairs(320, 420, 5, 1) + cal(140, 170, "كام شهر", 1) + voiceWave(200, 650, 240, t, at(u, .5, .4) > .5) + G("", T("الصوت أتخن", 320, 730, 26, ORANGE, 800), at(u, .8, .3)); });
shot([22, 3], fly([320, 560, 1.5], WIDE, 1.4), function (u, d, t) {
  return paper() + PERSON.front({ x: 420, y: 470, s: 1.15, legs: "stand", outfit: { base: "doctor", hair: "long", fem: true }, breath: .5 + .5 * Math.sin(t * 1.5), face: { mouth: "smile", look: [-.5, 0] }, head: { turn: -.3 } }).svg +
    PERSON.front({ x: 180, y: 470, s: 1.1, legs: "stand", outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.6 + 1), face: { mouth: "neutral", brows: "worried", look: [.5, 0] }, head: { turn: .3 } }).svg + tag("دكتور", 420, 110, at(u, .6, .3), 28, OLIVE);
});
// 23 · bottom line: the hair was there, the hormone turns it up, the genes decide how much
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block(); });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block() + callout("1", MIDX + 40, BY - 70, at(u, .1, .3), 22); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block({ v: 1 - at(u, .2, 1) }) + andros(6, 1, 1, t) + callout("1", MIDX + 40, BY - 70, 1, 22) + callout("2", MIDX - 100, BY + 300, at(u, 0, .3), 22); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + block({ v: 0 }) + andros(6, 1, 1, t) + callout("1", MIDX + 40, BY - 70, 1, 22) + callout("2", MIDX - 100, BY + 300, 1, 22) + iconBox(520, 205, 190, dna(0, 0, 160, t, 1), at(u, 0, .3)) + callout("3", 440, 125, at(u, .3, .3), 22); });
// 24 · the oddest: about as many follicles as a chimpanzee, but yours are vellus
function twoSkins(u, t, kc, kd) {
  var s = paper(), L = LZ.skinBlock(20, 380, 270, [{ x: .2 }, { x: .5 }, { x: .8 }], { backHairs: 4 }).svg, Rb = LZ.skinBlock(340, 380, 270, [{ x: .2, v: 1 }, { x: .5, v: 1 }, { x: .8, v: 1 }], { backHairs: 4, v: 1 }).svg;
  s += '<g transform="translate(155 400) scale(.95) translate(-155 -400)">' + L + '</g><g transform="translate(475 400) scale(.95) translate(-475 -400)">' + Rb + '</g>';
  s += G("", T("الشمبانزي", 155, 260, 28, INK, 800) + T("إنتي", 475, 260, 28, INK, 800), at(u, 0, .4));
  if (kd > 0) [0, 1].forEach(function (k) { for (var i = 0; i < 3; i++) s += callout(String(i + 1), 20 + k * 320 + 270 * (.2 + .3 * i), 740, pop(kd), 16); });
  return s + (kc > 0 ? iconBox(155, 140, 170, '<clipPath id="cb1"><rect x="-82" y="-82" width="164" height="164"/></clipPath><g clip-path="url(#cb1)">' + chimp(1.05) + '</g>', kc) + iconBox(475, 140, 170, '<clipPath id="cb2"><rect x="-82" y="-82" width="164" height="164"/></clipPath><g clip-path="url(#cb2)">' + head(0, 14, 2.4, { mouth: "smile" }) + '</g>', kc) : "");
}
shot(24, still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return twoSkins(u, t, at(u, .1, .3), 0); });
shot([24, 1], still(WIDE[0], WIDE[1], WIDE[2]), function (u, d, t) { return twoSkins(u, t, 1, at(u, .2, .3)); });
shot([24, 2], holdFly(WIDE, [320, 450, 1.2], .2, 1.2), function (u, d, t) { return twoSkins(u, t, 1, 1) + G("", T("≈", 315, 560, 90, ORANGE, 800), at(u, .2, .3)); });
shot([24, 3], fly([320, 450, 1.2], [155, 330, 1.6], 1.2), function (u, d, t) { return twoSkins(u, t, 1, 1) + T("≈", 315, 560, 90, ORANGE, 800); });
shot([24, 4], fly([155, 330, 1.6], [475, 330, 1.6], 1.2), function (u, d, t) { return twoSkins(u, t, 1, 1) + T("≈", 315, 560, 90, ORANGE, 800) + tag("زغب", 560, 330, at(u, .8, .3), 28, OLIVE); });

// ── the bio ad (line 15): blur the panel, a phone with the channel's profile, a hand taps the bio link, the blur lifts ──
function phone(t, tap) {
  var g = '<rect x="165" y="95" width="310" height="610" rx="44" fill="#23262c" stroke="' + INK + '" stroke-width="3"/><rect x="165" y="95" width="310" height="610" rx="44" fill="url(#volSoft)"/>' +
    '<rect x="179" y="109" width="282" height="582" rx="32" fill="#fbf8f1"/><rect x="280" y="116" width="80" height="20" rx="10" fill="#23262c"/>';
  g += '<circle cx="320" cy="215" r="46" fill="' + PAPER + '" stroke="' + ORANGE + '" stroke-width="4"/><use href="#mark" transform="translate(286 180) scale(.34)"/>';
  g += T("إيه الحكاية؟", 320, 296, 28, INK, 800) + T("بنشرح أي حاجة في دقيقة", 320, 330, 17, "#6f6556", 600);
  // the bio link: highlighted when tapped
  var hl = clamp(tap); g += '<rect x="205" y="350" width="230" height="46" rx="23" fill="' + LZ.mix("#e7eef4", "#bcd3e6", hl) + '" stroke="' + BLUE + '" stroke-width="2"/>' +
    '<path d="M228 373 a7 7 0 0 1 7 -7 h7 a7 7 0 0 1 0 14 h-4 M248 373 a7 7 0 0 1 -7 7 h-7 a7 7 0 0 1 0 -14 h4" stroke="' + BLUE + '" stroke-width="2.6" fill="none" transform="rotate(-35 238 373)"/>' +
    T("اعملي فيديوهات زي دي", 332, 380, 16, BLUE, 800);
  g += '<rect x="215" y="412" width="210" height="40" rx="10" fill="' + ORANGE + '"/>' + T("متابعة", 320, 439, 19, "#fbf8f1", 800);
  for (var i = 0; i < 6; i++) { var x = 192 + (i % 3) * 87, y = 470 + Math.floor(i / 3) * 110; g += '<rect x="' + x + '" y="' + y + '" width="83" height="104" fill="#eee5d0" stroke="#cbbf9f" stroke-width="1.4"/><circle cx="' + (x + 42) + '" cy="' + (y + 46) + '" r="' + (18 + (i % 3) * 3) + '" fill="' + ["#e4a593", "#8fb0c8", "#a7ad6c"][i % 3] + '" stroke="' + INK + '" stroke-width="1.4"/>'; }
  return g;
}
function tapHand(tip, k, press) {   // the kit's hand pointing, with the forearm coming up from below the screen
  var ang = -Math.PI / 2 - .28, s = 3.1, dx = Math.cos(ang), dy = Math.sin(ang), off = (1 - k) * 520, pr = press * 10;
  var tp = [tip[0] - dx * off + dx * pr, tip[1] - dy * off + dy * pr], w = [tp[0] - dx * 40 * s + 7.4 * s * Math.sin(ang) * -1, tp[1] - dy * 40 * s + 7.4 * s * Math.cos(ang)];
  var e = [w[0] - dx * 380, w[1] - dy * 380], nx = -dy, ny = dx;
  var arm = [[w[0] + nx * 26, w[1] + ny * 26], [e[0] + nx * 42, e[1] + ny * 42], [e[0] - nx * 42, e[1] - ny * 42], [w[0] - nx * 26, w[1] - ny * 26]];
  var sl = [[lerp(w[0], e[0], .45) + nx * 40, lerp(w[1], e[1], .45) + ny * 40], [e[0] + nx * 48, e[1] + ny * 48], [e[0] - nx * 48, e[1] - ny * 48], [lerp(w[0], e[0], .45) - nx * 40, lerp(w[1], e[1], .45) - ny * 40]];
  return '<path d="M' + arm.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="' + WCOL.skin + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M' + arm.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="url(#vol)"/>' +
    '<path d="M' + sl.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="#e9d6c3" stroke="' + INK + '" stroke-width="2.4"/><path d="M' + sl.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="url(#vol)"/>' +
    PERSON.hand(w, ang, "point", 1, s, WCOL, false);
}
var AD0 = LN[15].start, AD1 = LN[16].start, TAP = (function () { var l = LN[15], c = window.CHUNKS[15]; return l.start + (l.end - l.start) * c[2] + .35; })();
function adOverlay(t) {
  var pan = document.querySelector(".panel"), el = document.getElementById("adL");
  if (!el) { el = document.createElement("div"); el.id = "adL"; el.style.cssText = "position:absolute;left:15px;top:15px;width:330px;height:405px;overflow:hidden;pointer-events:none"; el.innerHTML = '<svg viewBox="0 0 640 786" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%;display:block"></svg>'; document.getElementById("main").appendChild(el); }
  var kb = Math.min(ease((t - AD0 + .05) / .35), ease((AD1 - .05 - t) / .35));
  pan.style.filter = kb > .001 ? "blur(" + (4.5 * kb).toFixed(2) + "px)" : "none";
  if (kb <= .001) { el.style.display = "none"; return; }
  el.style.display = "block";
  var kp = Math.min(ease((t - AD0 - .1) / .5), ease((AD1 - .15 - t) / .4)), kh = Math.min(ease((t - TAP + .65) / .6), ease((AD1 - .35 - t) / .5)), press = clamp(1 - Math.abs(t - TAP - .1) / .18), tap = clamp((t - TAP) / .15);
  var g = '<rect width="640" height="786" fill="' + PAPER + '" opacity="' + f(.3 * kb) + '"/>';
  g += '<g transform="translate(0 ' + f((1 - kp) * 800) + ') rotate(' + f(-3 + 1.2 * Math.sin(t * 1.3)) + ' 320 400)">' + phone(t, tap);
  for (var r = 0; r < 2; r++) { var ru = (t - TAP - r * .18) / .6; if (ru > 0 && ru < 1) g += '<circle cx="300" cy="373" r="' + f(10 + 60 * ru) + '" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(5 * (1 - ru)) + '"/>'; }
  if (kh > 0) g += tapHand([300, 375], kh, press);
  g += '</g>' + G("", '<rect x="170" y="26" width="300" height="52" rx="26" fill="#e9b949" stroke="' + INK + '" stroke-width="2.4"/>' + T("اللينك في البايو ↑", 320, 62, 26, INK, 800), kp);
  el.firstChild.innerHTML = g;
}
var basePanel = SCENE.panel;
SCENE.panel = function (A, B, t) { basePanel(A, B, t); adOverlay(t); };

// ── opening card, bumper and summary art ──
// the hook picture (the user's choice: the Gemini illustration instead of the drawn mirror): her face in the bathroom mirror,
// a slow push onto the chin, a pulsing ring on the dark chin hairs and a magnifier that shows them 3× bigger. Built once as
// HTML inside the intro card (so the image never reloads between frames); only transforms and opacities change per frame.
var HOOK = { W: 1536, H: 1520, cx: 551, cy: 861 }, HK = null;
function hookImg(t, li) {
  var card = document.getElementById("intro"); if (!card) return;
  if (!HK) {
    var bs = Math.max(304 / HOOK.W, 330 / HOOK.H), iw = HOOK.W * bs, ih = HOOK.H * bs, ox = (304 - iw) / 2, chx = HOOK.cx * bs + ox, chy = HOOK.cy * bs, ms = bs * 3, R = 46, mx = 50, my = 54;
    HK = document.createElement("div"); HK.style.cssText = "position:absolute;left:28px;top:236px;width:304px;height:330px;overflow:hidden;border:1.2px solid #2a2016;box-sizing:border-box;background:#eee5d0";
    HK.innerHTML = '<img id="hkI" src="../img/hook-gemini.jpg" style="position:absolute;left:' + ox.toFixed(2) + 'px;top:0;width:' + iw.toFixed(2) + 'px;height:' + ih.toFixed(2) + 'px;transform-origin:' + (chx - ox).toFixed(2) + 'px ' + chy.toFixed(2) + 'px">' +
      '<svg id="hkS" viewBox="0 0 304 330" style="position:absolute;inset:0;width:100%;height:100%"></svg>' +
      '<div id="hkM" style="position:absolute;left:' + (mx - R) + 'px;top:' + (my - R) + 'px;width:' + 2 * R + 'px;height:' + 2 * R + 'px;border-radius:50%;overflow:hidden;border:3px solid #bd552f;box-shadow:0 3px 10px rgba(0,0,0,.35);background:#eee5d0"><img src="../img/hook-gemini.jpg" style="position:absolute;left:' + (R - 3 - HOOK.cx * ms).toFixed(2) + 'px;top:' + (R - 3 - HOOK.cy * ms).toFixed(2) + 'px;width:' + (HOOK.W * ms).toFixed(2) + 'px;height:' + (HOOK.H * ms).toFixed(2) + 'px"></div>';
    HK.dataset.c = chx + "," + chy + "," + mx + "," + my + "," + R;
    card.appendChild(HK);
  }
  var c = HK.dataset.c.split(",").map(Number), l1 = LN[1].start, l2 = LN[2].start;
  HK.style.opacity = (1 - ease((t - l2 + .05) / .35)).toFixed(3); HK.style.display = t > l2 + .4 ? "none" : "block";
  var z = t < l1 ? 1 + .06 * ease(t / 2.2) : 1.06 + .5 * ease((t - l1) / 1.3);
  HK.querySelector("#hkI").style.transform = "scale(" + z.toFixed(4) + ")";
  var km = li >= 1 ? ease((t - l1 - .7) / .4) : 0, kr = li >= 1 ? ease((t - l1 - .3) / .3) : 0, m = HK.querySelector("#hkM");
  m.style.opacity = km.toFixed(3); m.style.transform = "scale(" + (.6 + .4 * pop(km)).toFixed(3) + ")";
  var r = 13 + 1.6 * Math.sin(t * 6);
  HK.querySelector("#hkS").innerHTML = kr > 0 ? '<g opacity="' + kr.toFixed(3) + '"><circle cx="' + c[0].toFixed(1) + '" cy="' + c[1].toFixed(1) + '" r="' + r.toFixed(1) + '" fill="none" stroke="#bd552f" stroke-width="2.2"/>' +
    (km > 0 ? '<path d="M' + (c[0] - 10).toFixed(1) + ' ' + (c[1] - 8).toFixed(1) + ' L' + (c[2] + c[4] * .62).toFixed(1) + ' ' + (c[3] + c[4] * .62).toFixed(1) + '" stroke="#bd552f" stroke-width="1.6" stroke-dasharray="4 3" opacity="' + km.toFixed(3) + '"/>' : "") + '</g>' : "";
}
SCENE.intro = function (svg, t, li) {
  // line 0: her face in the mirror in sunlight. line 1: the chin, two or three dark hairs in a magnifier. line 2: belly and chest marked
  var s = "";
  hookImg(t, li);   // lines 0–1: the Gemini illustration (img/hook-gemini.jpg) with a push onto the chin and a magnifier
  if (li <= 1) {
    return " ";
  } else {
    var k = ease((t - LN[2].start) / .3);
    s += PERSON.front({ x: 304, y: 590, s: 2.1, legs: "stand", outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.5), face: { mouth: "frown", brows: "worried", look: [0, .4] } }).svg;
    [[304, 520, 58], [304, 400, 74]].forEach(function (z, i) { s += G("", '<circle cx="' + z[0] + '" cy="' + z[1] + '" r="' + z[2] + '" fill="' + ORANGE + '" fill-opacity=".1" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 7"/>', ease((t - LN[2].start - i * .7) / .3)); });
  }
  return s;
};
SCENE.bumper = function (u, t) {
  var g = '<rect x="0" y="130" width="180" height="80" fill="#e4a593"/><path d="M0 130 H180" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var i = 0; i < 9; i++) { var x = 14 + i * 19, sw = 3 * Math.sin(t * 2 + i); g += '<path d="M' + x + ' 130 q4 -10 ' + f(8 + sw) + ' -16" stroke="#cdb08e" stroke-width="1.6" fill="none"/>'; }
  var k = clamp(u / 1.4); g += '<path d="M92 130 q6 -' + f(30 * k) + ' ' + f(14 + 3 * Math.sin(t * 2)) + ' -' + f(60 * k) + '" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M92 130 q6 -' + f(30 * k) + ' ' + f(14 + 3 * Math.sin(t * 2)) + ' -' + f(60 * k) + '" stroke="' + HAIR + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  return g;
};
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(40 -120) scale(.62)">' + LZ.skinBlock(40, 330, 540, [{ x: .3, v: 1 }, { x: .62, v: 0 }], { backHairs: 4, v: 1 }).svg + steroid(320, 580, .5, 1, true) + '</g>' +
    callout("1", 175, 75, ease(u / .3)) + callout("2", 270, 255, ease(u / .3 - .5)) + callout("3", 255, 215, ease(u / .3 - 1)) + '<g transform="translate(470 140) scale(.8)">' + dna(0, 0, 200, t, 1) + '</g>' + callout("4", 470, 40, ease(u / .3 - 1.5));
};
