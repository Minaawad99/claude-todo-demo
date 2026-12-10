window.CHUNKS = [[0.0, 0.5476], [0.0, 0.3095, 0.5952], [0.0], [0.0, 0.4194], [0.0, 0.2131, 0.5902, 0.7705], [0.0, 0.3286, 0.5714, 0.7429], [0.0], [0.0, 0.1842, 0.4605, 0.6447, 0.8158], [0.0, 0.4231], [0.0, 0.2462, 0.5692, 0.8], [0.0, 0.1571, 0.5286, 0.7857], [0.0, 0.2037, 0.5741, 0.7222], [0.0, 0.5], [0.0], [0.0, 0.3594, 0.625, 0.7969], [0.0, 0.2791, 0.7907], [0.0, 0.3273, 0.6727], [0.0, 0.3065, 0.6452], [0.0, 0.4545, 0.6909], [0.0, 0.2368, 0.5526, 0.7895], [0.0, 0.2623, 0.5902, 0.9508], [0.0, 0.6429], [0.0, 0.1829, 0.3293, 0.5732, 0.8293], [0.0, 0.1023, 0.2955, 0.5114, 0.7614], [0.0], [0.0, 0.6304]];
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

// ── «ليه الراجل عنده حلمات؟» — shots. Drawings in draw.js (MN.*, traced from real pictures, see ../refs/SOURCES.md),
// the man from the shared person kit (outfit "bare"). Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased
// ~1.8 s fly onto the part being talked about and back out. Life is in the drawings: the embryo breathes and its heart
// beats, the milk line glows, testosterone drifts out, the mouse's whiskers twitch, the man breathes.
var Z = MN, MC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
var PINKC = "#b5566a", MUTE = "#6d6a64";
function man(t, o) { return PERSON.front(Object.assign({ x: 290, y: 600, s: 2.35, outfit: "bare", breath: .5 + .5 * Math.sin(t * 1.4), head: { nod: .35, tilt: -6 },
  face: { look: [.1, 1], brows: "worried", mouth: "o", eyes: (t % 3.4) > 3.25 ? .1 : 1 }, arms: [{ rel: [10, 120] }, { to: [420, 470], hand: "point", rot: -140, bend: -1 }] }, o || {})).svg; }
function twins(t, k) { return Z.embryo(170, 400, .78, {}) + Z.embryo(470, 400, .78, {}); }
function e4(o) { return Z.embryo(330, 400, 1.45, Object.assign({ week: 4 }, o || {})); }
function e6(o) { return Z.embryo(330, 390, 1.35, Object.assign({ week: 6 }, o || {})); }
function e8(o) { return Z.embryo(300, 320, 1.12, Object.assign({ week: 8 }, o || {})); }
function chestC(o) { return Z.chest(320, 420, .9, o || {}); }
function chest3(o) { return Z.chest(320, 330, .78, Object.assign({ hair: .7 }, o || {})); }

// 4 · the rule: we all start from the same blueprint — two identical embryos
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + twins(t) + chip("قاعدة صغيرة", 320, 110, INK, at(u, .3, .3)); }, { tr: "fade" });
shot([4, 2], fly(W, [320, 400, 1.12], 1.8), function (u, d, t) { return pp() + twins(t) + chip("ولد؟", 170, 120, BLUE, at(u, .2, .3)) + chip("بنت؟", 470, 120, PINKC, at(u, .5, .3)); });
shot([4, 3], still(320, 400, 1.12), function (u, d, t) { return pp() + twins(t) + chip("ولد؟", 170, 120, BLUE) + chip("بنت؟", 470, 120, PINKC) + chip("نفس الرسمة", 320, 690, ORANGE, at(u, .1, .3)); });
// 5 · boy or girl, the body is built from the exact same plan
shot(5, still(320, 400, 1.12), function (u, d, t) { return pp() + twins(t) + chip("ولد؟", 170, 120, BLUE) + chip("بنت؟", 470, 120, PINKC) + chip("نفس الرسمة", 320, 690, ORANGE); });
shot([5, 2], fly([320, 400, 1.12], [470, 400, 1.6], 1.8), function (u, d, t) { return pp() + twins(t) + chip("بنت؟", 470, 120, PINKC); });
shot([5, 3], fly([470, 400, 1.6], W, 1.8), function (u, d, t) { return pp() + twins(t) + chip("نفس الخطة بالظبط", 320, 690, MUTE, at(u, .6, .3)) + check(320, 610, .8, at(u, 1, .5), OLIVE); });
// 6 · «طب الحلمات بتظهر إمتى؟» — back to the chest
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chestC() + q(540, 230, at(u, .2, .3), 120); }, { tr: "fade" });
// 7 · week 4: the milk line grows from the arm bud to the leg bud
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e4() + chip("4 أسابيع", 530, 80, INK, at(u, .1, .3), 24); }, { tr: "fade" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e4() + chip("4 أسابيع", 530, 80, INK); });
shot([7, 2], fly(W, [300, 450, 1.5], 1.8), function (u, d, t) { return pp() + e4({ line: at(u, .2, 1.4) }) + chip("4 أسابيع", 530, 80, INK); });
shot([7, 3], still(300, 450, 1.5), function (u, d, t) { return pp() + e4({ line: 1 }) + label(290, 412, 150, 330, "برعم الدراع", OLIVE, at(u, .1, .5), 22); });
shot([7, 4], still(300, 450, 1.5), function (u, d, t) { return pp() + e4({ line: 1 }) + label(290, 412, 150, 330, "برعم الدراع", OLIVE, 1, 22) + label(312, 533, 460, 590, "برعم الرجل", OLIVE, at(u, .1, .5), 22); });
// 8 · these two lines are called the milk line
shot(8, fly([300, 450, 1.5], W, 1.8), function (u, d, t) { return pp() + e4({ line: 1 }); });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e4({ line: 1 }) + label(262, 460, 120, 640, "خط اللبن", ORANGE, at(u, .1, .5), 28); });
// 9 · week 6: two spots marked on it — the nipples
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({ line: .4 }) + chip("6 أسابيع", 530, 70, INK, at(u, .1, .3), 24); }, { tr: "fade" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({ line: .4, spots: at(u, .2, 1) }) + chip("6 أسابيع", 530, 70, INK); });
shot([9, 2], fly(W, [250, 420, 1.9], 1.8), function (u, d, t) { return pp() + e6({ line: .4, spots: 1 }); });
shot([9, 3], still(250, 420, 1.9), function (u, d, t) { return pp() + e6({ line: .4, spots: 1 }) + label(246, 422, 180, 520, "الحلمة", ORANGE, at(u, .1, .5), 20); });
// 10 · like an architect marking the windows before anyone lives there
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.blueprint(320, 400, 1.08, { k: 0 }); }, { tr: "fade" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.blueprint(320, 400, 1.08, { k: at(u, 0, d + .3) }); });
shot([10, 2], fly(W, [320, 440, 1.6], 1.8), function (u, d, t) { return pp() + Z.blueprint(320, 400, 1.08, { k: 1 }); });
shot([10, 3], still(320, 440, 1.6), function (u, d, t) { return pp() + Z.blueprint(320, 400, 1.08, { k: 1 }) + chip("مين؟", 430, 540, ORANGE, at(u, .1, .3), 20); });
// 11 · «طب والجنين بيعرف إمتى إنه ولد؟» — then the story flips: week 8
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({ spots: 1 }) + q(540, 250, at(u, .2, .3), 120); }, { tr: "fade" });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e8({ spots: 1 }) + chip("8 أسابيع", 530, 70, INK, at(u, .1, .3), 24); }, { tr: "fade" });
shot([11, 3], fly(W, [300, 360, 1.2], 1.8), function (u, d, t) { return pp() + e8({ spots: 1, testis: .3 + .3 * Math.sin(t * 4) }) + chip("8 أسابيع", 530, 70, INK); });
// 12 · the link in bio: the explanation blurs, the phone comes up, the finger taps; 13 · back to the embryo
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(e8({ spots: 1 }), u, { phase: "in" }); });
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(e8({ spots: 1 }), u, { phase: "out" }); });
// 14 · around week 8 the testis starts making testosterone
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e8({ spots: 1, testis: at(u, .3, 1) }) + chip("8 أسابيع", 530, 70, INK); });
shot([14, 1], fly(W, [300, 420, 1.8], 1.8), function (u, d, t) { return pp() + e8({ spots: 1, testis: 1 }) + label(300, 432, 170, 520, "الخصية", ORANGE, at(u, 1, .5), 20); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.testisCut(320, 330, 1.6, { glow: at(u, 0, .8) }) + label(246, 290, 330, 640, "خلايا بتفرز الهرمون", ORANGE, at(u, .4, .5), 20); }, { tr: "in" });
shot([14, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.testisCut(320, 330, 1.6) + G('translate(0 0)', Z.testo(320, 660, .8), at(u, 0, .4)) + chip("التستوستيرون", 320, 560, ORANGE, at(u, .2, .3)); });
// 15 · the hormone turns the blueprint into a boy's body
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e8({ spots: 1, testis: 1 }) + Z.testo(470, 660, .55); }, { tr: "out" });
shot([15, 1], fly(W, [320, 360, 1.15], 1.8), function (u, d, t) { return pp() + e8({ spots: 1, testis: 1 }) + Z.testo(470, 660, .55); });
shot([15, 2], still(320, 360, 1.15), function (u, d, t) { return pp() + e8({ spots: 1, testis: 1 }) + Z.testo(470, 660, .55) + chip("جسم ولد", 160, 120, BLUE, at(u, .1, .3), 24); });
// 16 · but by then the nipples are already there, and nothing erases them
shot(16, fly([320, 360, 1.15], [350, 350, 1.9], 1.8), function (u, d, t) { return pp() + e8({ spots: 1, testis: .6 }); });
shot([16, 1], still(350, 350, 1.9), function (u, d, t) { return pp() + e8({ spots: 1, testis: .6 }) + label(358, 358, 300, 290, "اتحطّت خلاص", OLIVE, at(u, .1, .5), 18); });
shot([16, 2], fly([350, 350, 1.9], W, 1.8), function (u, d, t) { return pp() + e8({ spots: 1, testis: .6 }) + check(470, 160, .9, at(u, .6, .5), OLIVE); });
// 17 · why not erase them? They do no harm, and removing them gains nothing
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chestC() + q(540, 230, at(u, .1, .3), 120); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chestC() + chip("مش مضرّة", 320, 640, OLIVE, at(u, .1, .3), 24) + check(450, 640, .6, at(u, .3, .5), "#fbf8f1"); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chestC() + chip("مش مضرّة", 320, 640, OLIVE) + chip("شيلها = صفر فايدة", 320, 710, MUTE, at(u, .1, .3), 22); });
// 18 · like an extra button on a shirt
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.shirt(320, 410, .9, { k: 0 }); }, { tr: "fade" });
shot([18, 1], fly(W, [480, 640, 1.8], 1.8), function (u, d, t) { return pp() + Z.shirt(320, 410, .9, { k: at(u, .9, .5) }); });
shot([18, 2], still(480, 640, 1.8), function (u, d, t) { return pp() + Z.shirt(320, 410, .9, { k: 1 }) + label(520, 680, 400, 580, "زرار زيادة", ORANGE, at(u, .1, .5), 18); });
// 19 · some people have a small third nipple on the same milk line, mistaken for a mole
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chest3(); }, { tr: "fade" });
shot([19, 1], fly(W, [250, 500, 1.6], 1.8), function (u, d, t) { return pp() + chest3({ third: at(u, .6, .8) }); });
shot([19, 2], fly([250, 500, 1.6], W, 1.8), function (u, d, t) { return pp() + chest3({ third: 1, milk: at(u, .2, 1.2) }) + label(232, 510, 100, 640, "حلمة تالتة", ORANGE, at(u, 1.4, .5), 22); });
shot([19, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chest3({ third: 1, milk: 1 }) + label(232, 510, 100, 640, "حلمة تالتة", ORANGE, 1, 22) +
  G("", Z.skinPatch(450, 640, 90, Z.mole(450, 640, 26)) + chip("شامة", 450, 755, MUTE, 1, 20), at(u, .1, .4)); });
// 20 · the myth: we all start as girls? No.
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({}) + chip("كلنا بنات؟", 320, 100, MUTE, at(u, .3, .3), 26); }, { tr: "fade" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({}) + chip("كلنا بنات؟", 320, 100, MUTE, 1, 26) + chip("وبعدين ولد", 320, 700, BLUE, at(u, .1, .3), 22); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({}) + chip("كلنا بنات؟", 320, 100, MUTE, 1, 26) + chip("وبعدين ولد", 320, 700, BLUE, 1, 22) + cross(320, 100, 1.4, at(u, 0, .4)); });
// 21 · neutral: neither boy nor girl
shot(21, fly(W, [320, 393, 1.1], 1.8), function (u, d, t) { return pp() + e6({}) + chip("رسمة محايدة", 320, 100, ORANGE, at(u, .1, .3), 26); });
shot([21, 1], still(320, 393, 1.1), function (u, d, t) { return pp() + e6({}) + chip("رسمة محايدة", 320, 100, ORANGE, 1, 26) + chip("لا ولد", 200, 690, BLUE, at(u, 0, .3), 22) + chip("ولا بنت", 440, 690, PINKC, at(u, .3, .3), 22); });
// 22 · the recap, one picture per clause
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chestC() + chip("من الآخر", 320, 100, INK, at(u, .1, .3), 26); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + twins(t) + chip("1", 70, 80, ORANGE, at(u, 0, .3), 26) + chip("نفس الرسمة", 320, 690, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({ line: .5, spots: 1 }) + chip("2", 70, 80, ORANGE, at(u, 0, .3), 26) + chip("بدري", 320, 700, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e8({ spots: 1, testis: 1 }) + chip("3", 70, 80, ORANGE, at(u, 0, .3), 26) + chip("متأخر", 320, 700, BLUE, at(u, .1, .3)); }, { tr: "fade" });
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chestC() + chip("4", 70, 80, ORANGE, at(u, 0, .3), 26) + check(320, 690, .9, at(u, .2, .5), OLIVE); }, { tr: "fade" });
// 23 · the oddest: male mice are born with no nipples — their testosterone erases them before birth
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.mouse(320, 400, 1.2, { female: true }) + q(540, 200, at(u, .1, .3), 110); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.mouse(170, 330, .82, { female: true }) + Z.mouse(470, 600, .82, {}) + chip("أنثى", 150, 80, PINKC, at(u, 0, .3)) + chip("ذكر", 470, 380, BLUE, at(u, .3, .3)); }, { tr: "fade" });
shot([23, 2], fly(W, [440, 560, 1.5], 1.8), function (u, d, t) { return pp() + Z.mouse(170, 330, .82, { female: true }) + Z.mouse(470, 600, .82, {}) + chip("أنثى", 150, 80, PINKC) + chip("ذكر", 470, 380, BLUE) + chip("صفر حلمات", 470, 755, ORANGE, at(u, 1, .3)); });
shot([23, 3], fly([440, 560, 1.5], W, 1.8), function (u, d, t) { return pp() + Z.mouse(170, 330, .82, { female: true }) + Z.mouse(470, 600, .82, {}) + chip("أنثى", 150, 80, PINKC) + chip("ذكر", 470, 380, BLUE) + chip("صفر حلمات", 470, 755, ORANGE) + label(196, 438, 90, 560, "حلمات", ORANGE, at(u, .4, .5), 22); });
shot([23, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.mouse(170, 330, .82, { female: true }) + Z.mouse(470, 600, .82, {}) + chip("أنثى", 150, 80, PINKC) + chip("ذكر", 470, 380, BLUE) + chip("صفر حلمات", 470, 755, ORANGE) +
  Z.testo(470, 230, .55, {}) + chip("قبل ما يتولد", 470, 330, INK, at(u, .2, .3), 18); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the man looking down at his chest, a baby bottle crossed out. line 1: his chest close up. line 2: a question mark
  var s = Z.DEFS;
  if (li === 0) s += man(t, { x: 260, y: 520, s: 2.3 }) + Z.bottle(500, 470, .6, 12) + '<path d="M440 360 L560 580 M560 360 L440 580" stroke="' + ORANGE + '" stroke-width="9" stroke-linecap="round"/>';
  else if (li === 1) s += Z.chest(304, 330, .86);
  else s += Z.chest(304, 330, .86) + G("", T("؟", 500, 200, 130, ORANGE, 800), .9);
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.embryo(90, 112, .3, { week: 6, spots: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.embryo(110, 150, .55, { week: 6, line: .4, spots: 1 }) + Z.embryo(300, 140, .45, { week: 8, testis: 1, spots: 1 }) +
    '<g transform="translate(500 140)"><circle r="90" fill="#eee5d0"/></g>' + G("", Z.skinPatch(500, 140, 90, Z.areola(500, 140, 40, 1, 3)), 1) +
    callout("1", 50, 50, ease(u / .3)) + callout("2", 70, 220, ease(u / .3 - .5)) + callout("3", 300, 250, ease(u / .3 - 1)) + callout("4", 560, 50, ease(u / .3 - 1.5));
};
