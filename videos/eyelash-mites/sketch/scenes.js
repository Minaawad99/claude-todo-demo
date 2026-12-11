window.CHUNKS = [[0.0, 0.2857, 0.7619], [0.0, 0.2778, 0.7222], [0.0, 0.4194], [0.0, 0.25, 0.5, 0.7083], [0.0, 0.5745], [0.0, 0.1923, 0.8077], [0.0, 0.4839, 0.7258], [0.0, 0.6038], [0.0, 0.2105, 0.5684, 0.7158], [0.0, 0.625], [0.0, 0.5], [0.0], [0.0, 0.4138, 0.7586], [0.0, 0.3061], [0.0, 0.4706, 0.7941], [0.0, 0.3654, 0.7115], [0.0, 0.4, 0.7286], [0.0, 0.5], [0.0, 0.3714, 0.6143], [0.0, 0.6], [0.0, 0.375], [0.0, 0.6304]];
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

// ── «مين ساكن في رموشك؟» — shots. Drawings in draw.js (DM.*, traced from real pictures, see ../refs/SOURCES.md) on top of
// «مكبس الرموش»'s kit (LC.*), people and hands from the shared person kit, the bio-link from the shared link-hook.
// Camera: the «طب إزاي؟» move — still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back.
// The life is in the drawing: the mites walk, wiggle and squeeze, oil drops drift, the eye blinks, lashes fall.
var Z = DM, MO = Z.C;
function pp() { return paper() + LC.DEFS + DM.DEFS; }
var W = [320, 393, 1];
function deg(a) { return a * 57.2958; }
function blinkAt(t) { var p = (t % 3.7) / 3.7; return p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function lens(cx, cy, r, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "ln" + cx + "_" + cy;
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="' + PAPER + '" stroke="' + ORANGE + '" stroke-width="5"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>'); }

// ── mites on the lid margin ──
// a mite walking on the skin from a follicle opening h = [x, y, edgeAngle, scale], out to dist (grows with time)
function walker(h, dist, turn, s, t, seed) { var away = h[2] + Math.PI / 2 + .1 + Math.PI + (turn || 0), wob = .12 * Math.sin(t * 1.3 + (seed || 0));
  var hx = h[0] + Math.cos(away + wob) * dist, hy = h[1] + Math.sin(away + wob) * dist; return Z.mite(hx, hy, s || .46, deg(away + wob) + 180, { walk: t * 8 + (seed || 0), seed: seed }); }
// a mite going head first into an opening: what is past the rim is hidden by a mask. depth: head distance past the centre
function intoHole(h, depth, s, k, t) { var inA = h[2] + Math.PI / 2 + .1, id = "mk" + k;
  var hx = h[0] + Math.cos(inA) * depth, hy = h[1] + Math.sin(inA) * depth;
  var rim = '<g transform="translate(' + f(h[0]) + ' ' + f(h[1]) + ') rotate(' + f(deg(h[2])) + ')"><ellipse cx="0" cy="0" rx="' + f(10 * h[3]) + '" ry="' + f(4.6 * h[3]) + '"/><rect x="' + f(-10 * h[3]) + '" y="0" width="' + f(20 * h[3]) + '" height="400"/></g>';
  return '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="-300" y="-300" width="1300" height="1400"><rect x="-300" y="-300" width="1300" height="1400" fill="#fff"/><g fill="#000">' + rim + '</g></mask>' +
    '<g mask="url(#' + id + ')">' + Z.mite(hx, hy, s, deg(inA) + 180, { squeeze: .5, seed: k, walk: t * 6 + k }) + '</g>'; }
function LM(o) { return Z.lidMargin(o).svg; }
function nightLM(t, k, extra) { return LM({ night: .7, mites: function (H) { var g = clamp(k); return walker(H[3], 30 + 150 * g, .15, .46, t, 1) + walker(H[6], 20 + 60 * g, -.25, .46, t, 2) + walker(H[10], 40 + 220 * g, .3, .46, t, 3) + walker(H[17], 10 + 50 * g, 0, .42, t, 4) + walker(H[22], 30 + 130 * g, -.2, .42, t, 5) + (extra ? extra(H) : ""); } }) + Z.moon(70, 70, 28); }

// ── the follicle in section ──
var FCP = [330, 150, .86];
var DAYM = [[.17, -1, 4, .55], [.2, 1, -5, .55], [.27, .1, 2, .5]];
function FC(o) { return Z.follicleCut(FCP[0], FCP[1], FCP[2], o); }
function dayFC(t, o) { return FC(Object.assign({ mites: DAYM, sebum: .4 }, o || {})); }

// ── people and things ──
function sleeper(t) {
  var bg = '<rect width="640" height="786" fill="#24314d"/><rect width="640" height="786" fill="url(#lcv)" opacity=".4"/>' + Z.moon(560, 70, 30);
  for (var i = 0; i < 18; i++) bg += '<circle cx="' + (LC.rnd(i) * 640).toFixed(0) + '" cy="' + (LC.rnd(i * 3) * 200).toFixed(0) + '" r="1.6" fill="#f6efcf" opacity="' + f(.4 + .4 * Math.sin(t * 2 + i)) + '"/>';
  var FL = 690, o = { x: 210, y: FL - 150, s: 1.18, dir: 1, rot: -90, outfit: "home", breath: (Math.sin(t * 1.4) + 1) / 2, legs: [{ hip: 0, knee: 5, ankle: -12 }, { hip: 3, knee: 8, ankle: -8 }], arms: [{ sh: -4, el: 20 }, { sh: 4, el: 18 }], face: { eyes: 0, mouth: "neutral" } };
  var P = PERSON.side(o), hd = P.joints.head;
  return { svg: bg + Z.bed(330, FL - 92, 1) + Z.pillowSide(hd[0] + 4, FL - 112, 1.05) + P.svg + Z.blanket(hd[0] + 70, FL - 110, 1, 430) + '<rect width="640" height="786" fill="#1d2a44" opacity=".35"/>', head: hd };
}
function viewer(t, mouth) { return PERSON.front({ x: 300, y: 560, s: 1.55, legs: "stand", outfit: "casual", breath: (Math.sin(t * 1.6) + 1) / 2, head: { tilt: 2 * Math.sin(t * .8) }, face: { mouth: mouth || "o", brows: "raised", eyes: blinkAt(t) > .5 ? .05 : 1.2 } }); }
function doctor(t, arm) { return PERSON.front({ x: 220, y: 520, s: 1.45, legs: "stand", outfit: "doctor", breath: (Math.sin(t * 1.6) + 1) / 2, face: { mouth: "smile", eyes: blinkAt(t + 1) > .5 ? .05 : 1 },
  arms: [{ rel: [-10, 60], hand: "relaxed", bend: 1 }, arm ? { to: [420, 350], hand: "point", bend: -1 } : { rel: [10, 62], hand: "relaxed", bend: -1 }] }).svg; }
function eyeF(t, o) { return LC.eyeFront(320, 330, 1.4, Object.assign({ curl: .5, blink: blinkAt(t), look: [.1 * Math.sin(t * .5), .05] }, o || {})); }
function bleph(t, k) { return Z.eyeBleph(320, 300, 1.45, { k: k }); }
function fallingLash(t, u0) { var p = clamp(u0), x = 330 + 60 * Math.sin(t * 1.3), y = 150 + p * 460; return LC.lashSvg(x, y, .4 + p * 2.4, 120, 6, .45, "#1e1712") + '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="6" ry="4.5" fill="#f4ecd6" stroke="#8a7a5a"/>'; }

// 3 · «اسمهم ديموديكس…» — the mite itself, big, then its size against a millimetre
var MITEP = function (t) { return Z.mite(80, 300, 1.75, 14 + 1.5 * Math.sin(t * .7), { walk: t * 3 }); };
shot(3, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + MITEP(t) + chip("ديموديكس", 320, 130, ORANGE, at(u, .3, .3), 30); }, { tr: "out" });
shot([3, 1], fly(W, [200, 330, 1.35], 1.8), function (u, d, t) { return pp() + MITEP(t) + chip("ديموديكس", 320, 130, ORANGE, 1, 30) + label(100, 302, 120, 200, "عتّ", BLUE, at(u, .6, .5), 26); });
shot([3, 2], fly([200, 330, 1.35], W, 1.8), function (u, d, t) {
  var sp = '<g transform="translate(540 620) scale(.9)">' + LC.solid([[0, -22], [16, -12], [18, 8], [0, 22], [-18, 8], [-16, -12]], "#5a4636", 1.6) + '<circle cx="0" cy="-30" r="12" fill="#4a382a" stroke="#2a2016" stroke-width="1.6"/>';
  [-1, 1].forEach(function (s) { for (var i = 0; i < 4; i++) { var a = (-.9 + i * .55) * s; sp += LC.line([[s * 10, -10 + i * 8], [s * 40, -30 + i * 14], [s * 58, -6 + i * 18]], "#2a2016", 3); } });
  sp += '</g>';
  return pp() + MITEP(t) + chip("ديموديكس", 320, 130, ORANGE, 1, 30) + label(100, 302, 120, 200, "عتّ", BLUE, 1, 26) + G("", '<rect x="460" y="540" width="160" height="160" rx="10" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2.4"/>' + sp, at(u, .2, .4)) + chip("قريب العنكبوت", 480, 740, OLIVE, at(u, .6, .3), 20);
});
shot([3, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, .8);
  return pp() + Z.ruler(40, 600, 1.85, 1) + Z.mite(40, 450, .65, 0, { walk: t * 3 }) + LC.lashSvg(0, 280, 0, 700, 55, .02, "#1e1712", true) +
    label(150, 452, 330, 380, "عتّ واحد ≈ 0.35 مم", ORANGE, at(u, .4, .5), 24) + label(430, 270, 430, 160, "رمشة واحدة، سُمكها ≈ 0.1 مم", MUTE, at(u, 1.0, .5), 22) + G("", LC.line([[40, 490], [40, 570]], ORANGE, 3) + LC.line([[235, 490], [235, 570]], ORANGE, 3), k);
}, { tr: "fade" });
// 4 · eight short legs up front, a long body like a worm
shot(4, fly(W, [160, 300, 1.7], 1.8), function (u, d, t) { return pp() + MITEP(t) + label(185, 270, 290, 150, "8 رجلين قصيرين", OLIVE, at(u, 1.2, .5), 22) + label(150, 330, 230, 400, "", OLIVE, 0); }, { tr: "fade" });
shot([4, 1], fly([160, 300, 1.7], [330, 380, 1.15], 1.8), function (u, d, t) { return pp() + MITEP(t) + label(185, 270, 290, 150, "8 رجلين قصيرين", OLIVE, 1, 22) + label(420, 390, 500, 250, "جسم طويل مخطط", BLUE, at(u, .8, .5), 24); });
// 5 · almost every adult has them… you too
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { var P = viewer(t, "neutral"); return pp() + P.svg + chip("كل الكبار تقريبًا", 320, 80, ORANGE, at(u, .2, .3), 24); }, { tr: "fade" });
shot([5, 2], fly(W, [400, 260, 1.3], 1.8), function (u, d, t) {
  var P = viewer(t, "o"), hd = P.joints.head, lm = LM({ mites: function (H) { return intoHole(H[7], -20 + 8 * Math.sin(t * 2), .5, 31, t) + walker(H[14], 60 + 10 * Math.sin(t), .1, .5, t, 6); } });
  return pp() + P.svg + G("", LC.line([[hd[0] + 12, hd[1] - 6], [470, 200]], ORANGE, 3), at(u, .1, .3)) + lens(470, 170, 140, '<g transform="translate(470 170) scale(.6) translate(-300 -330)">' + lm + '</g>', at(u, .2, .5)) + chip("وانت كمان", 160, 120, ORANGE, at(u, .6, .3), 24);
});
// 6 · all day: head down inside the lash root, tails sticking out
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dayFC(t) + chip("طول النهار", 140, 60, OLIVE, at(u, .1, .3)) + label(286, 560, 120, 680, "جذر الرمش", OLIVE, at(u, .5, .5), 24); }, { tr: "fade" });
shot([6, 1], fly(W, [320, 260, 1.6], 1.8), function (u, d, t) { return pp() + dayFC(t) + label(325, 260, 160, 330, "راسهم لتحت", ORANGE, at(u, 1.2, .5), 22); });
shot([6, 2], fly([320, 260, 1.6], [330, 160, 1.8], 1.8), function (u, d, t) { return pp() + dayFC(t) + label(325, 260, 160, 330, "راسهم لتحت", ORANGE, 1, 22) + label(350, 130, 470, 60, "ديلهم برّه", BLUE, at(u, 1.0, .5), 20); });
// 7 · they eat the oil your skin makes to keep the lash healthy
var SEBM = [[.16, -1, 4, .55], [.24, 1, -6, .55]];
function sebScene(t, k) { return '<g transform="translate(320 393) scale(1.9) translate(-330 -260)">' + FC({ mites: SEBM, sebum: .4 + .6 * k }) + '</g>'; }
shot(7, fly([330, 393, .9], W, 1.8), function (u, d, t) { return pp() + sebScene(t, at(u, 0, 2)) + label(440, 330, 520, 560, "زيت الجلد", "#a8862e", at(u, .6, .5), 24); }, { tr: "in" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sebScene(t, 1) + label(440, 330, 520, 560, "زيت الجلد", "#a8862e", 1, 24) + label(300, 560, 150, 660, "بيتغذّوا عليه", ORANGE, at(u, .3, .5), 24); });
// 8 · at night they come out to find a mate… then lay eggs in the same root
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nightLM(t, at(u, 0, d)); }, { tr: "fade" });
shot([8, 1], fly(W, [320, 240, 1.35], 1.8), function (u, d, t) { var k = at(u, 0, 1.6);
  return pp() + LM({ night: .7, mites: function (H) { return Z.mite(200 + 30 * k, 270 - 8 * k, .5, 195, { walk: t * 8 }) + Z.mite(440 - 30 * k, 200 + 6 * k, .5, 15, { walk: t * 8 + 2 }) + walker(H[19], 80, .2, .45, t, 7); } }) + Z.moon(70, 70, 28) +
    G('translate(320 212) scale(' + f(pop(at(u, 1.4, .5)) * (1 + .08 * Math.sin(t * 6))) + ')', '<path d="M0 0 c-6 -10 -20 -6 -16 6 c3 8 16 14 16 14 c0 0 13 -6 16 -14 c4 -12 -10 -16 -16 -6 z" fill="#e06a6a" stroke="#2a2016" stroke-width="1.5"/>') + chip("شريك", 320, 120, ORANGE, at(u, 1.2, .3));
});
shot([8, 2], fly([320, 240, 1.35], W, 1.8), function (u, d, t) { var k = at(u, 0, d); return pp() + LM({ night: .5 * (1 - k), mites: function (H) { return intoHole(H[6], -50 + 60 * k, .46, 41, t) + intoHole(H[10], -60 + 60 * k, .46, 42, t); } }); });
shot([8, 3], still(W[0], W[1], W[2]), function (u, d, t) { var g = .5 + .5 * Math.sin(t * 4), k = at(u, .1, 1.2);
  var eggs = [[.38, -.8, .62 * k, 10, { glow: g }], [.45, .75, .62 * at(u, .5, .6), -12, { glow: g }], [.53, -.7, .58 * at(u, .9, .6), 6, { glow: g }]].filter(function (e) { return e[2] > .01; });
  return pp() + FC({ mites: [[.16, -1, 4, .55], [.22, 1, -5, .55]], eggs: eggs }) + label(300, 470, 130, 600, "البيض", ORANGE, at(u, .5, .5), 26);
}, { tr: "fade" });
// 9 · «طب… إمتى يبقوا مشكلة بجد؟»
shot(9, camPath([330, 393, 1], [[.2, 1.8, [330, 300, 1.25]]]), function (u, d, t) { return pp() + dayFC(t) + q(140, 620, at(u, .2, .3)); }, { tr: "fade" });
shot([9, 1], still(330, 300, 1.25), function (u, d, t) { return pp() + dayFC(t) + q(140, 620, 1) + chip("مشكلة؟", 330, 120, ORANGE, at(u, .1, .3), 26); });
// 10 · the bio link: the drawing blurs, a hand taps the link; 11 · back to the mites
var HOOKSCENE = function (t) { return dayFC(t); };
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(HOOKSCENE(t), u, { phase: "in" }); });
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(HOOKSCENE(t), u, { phase: "out" }); });
// 12 · the eggs hatch in a few days, the young grow in the same root
shot(12, fly(W, [320, 420, 1.45], 1.8), function (u, d, t) { var h = at(u, .4, 1.2);
  return pp() + FC({ mites: [[.16, -1, 4, .55], [.22, 1, -5, .55]].concat(h > .3 ? [[.45, .7, -10, .32 * h, { larva: 1 }]] : []), eggs: [[.38, -.8, .62, 10, { hatch: h > .2 ? 1 : 0 }], [.45, .75, .62 * (1 - h), -12, { hatch: 1 }], [.53, -.7, .58, 6]].filter(function (e) { return e[2] > .05; }) }) + label(300, 470, 460, 560, "بيفقس", ORANGE, at(u, .8, .5), 24);
}, { tr: "fade" });
shot([12, 1], still(320, 420, 1.45), function (u, d, t) { var g = at(u, 0, d);
  return pp() + FC({ mites: [[.16, -1, 4, .55], [.22, 1, -5, .55], [.45 - .12 * g, .7, -10, .32 + .12 * g, { larva: 1 }], [.5 - .1 * g, -.7, 8, .28 + .1 * g, { larva: 1 }]], eggs: [[.58, .3, .5, 0]] }) + label(300, 500, 470, 640, "عتّ صغير", BLUE, at(u, .3, .5), 22);
});
shot([12, 2], fly([320, 420, 1.45], W, 1.8), function (u, d, t) { return pp() + FC({ mites: [[.16, -1, 4, .55], [.22, 1, -5, .55], [.32, .6, -10, .46], [.38, -.6, 8, .42, { larva: 1 }]] }) + chip("جوه نفس الجذر", 320, 70, OLIVE, at(u, .4, .3)); });
// 13 · if their number grows, one root is crammed with mites
var CROWD = [[.12, -1.1, 6, .5], [.14, .25, -3, .5], [.16, 1.15, -6, .5], [.22, -.7, 3, .5], [.26, .85, -4, .5], [.33, -1, 5, .46], [.36, .5, 0, .4, { larva: 1 }], [.42, -.5, 4, .38, { larva: 1 }]];
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, d); var n = 3 + Math.round(5 * k); return pp() + FC({ swell: k, mites: CROWD.slice(0, n), eggs: k > .5 ? [[.48, .8, .46, -10], [.52, -.85, .44, 8]] : [] }) + chip("العدد بيزيد", 160, 70, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([13, 1], fly(W, [320, 230, 1.5], 1.8), function (u, d, t) { return pp() + FC({ swell: 1, mites: CROWD, eggs: [[.48, .8, .46, -10, { hatch: 1 }], [.52, -.85, .44, 8], [.56, .75, .42, 0]] }) + label(250, 200, 160, 330, "متزنق", ORANGE, at(u, 1.0, .5), 24); });
// 14 · the lid turns red and itchy… white flakes wrap round the lashes
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, d); return pp() + bleph(t, .2 + .8 * k) + chip("يحمرّ ويهرش", 320, 640, ORANGE, at(u, .4, .3), 26); }, { tr: "fade" });
shot([14, 1], fly(W, [400, 250, 1.9], 1.8), function (u, d, t) { return pp() + bleph(t, 1) + label(421, 225, 320, 400, "قشر أبيض", "#6d6a64", at(u, 1.2, .5), 22); });
shot([14, 2], still(400, 250, 1.9), function (u, d, t) { return pp() + bleph(t, 1) + label(421, 225, 320, 400, "قشر أبيض", "#6d6a64", 1, 22) + label(380, 235, 300, 140, "ملفوف حوالين الرمش", ORANGE, at(u, .2, .5), 18); });
// 15 · the root widens and weakens… the lash falls on the pillow
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, d); return pp() + FC({ swell: 1, loose: .5 * k, mites: CROWD }) + chip("بيوسع ويضعف", 160, 70, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bleph(t, .9) + fallingLash(t, at(u, .1, d)); });
shot([15, 2], fly([320, 393, 1.0], [300, 380, 1.2], 1.8), function (u, d, t) { var k = at(u, 0, 1.2);
  return pp() + Z.pillow(320, 400, 1.05, { lashes: [[-20, -40 - 120 * (1 - k), -.35 + .6 * (1 - k), 1.1], [80, 90, .5, .8], [-120, 120, 2.6, .9]] }) + '<rect width="640" height="786" fill="#24314d" opacity=".12"/>' + label(222, 340, 150, 200, "البصيلة", ORANGE, at(u, 1.1, .5), 24);
}, { tr: "fade" });
// 16 · doctors say: clean the lid margin every day with a special lid cleanser
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + doctor(t, false) + chip("الدكاترة بيقولوا", 440, 140, BLUE, at(u, .2, .3), 24); }, { tr: "fade" });
function wipe(t, u) { var x = 200 + 120 * (.5 + .5 * Math.sin(u * 2.6)); return LC.eyeFront(320, 330, 1.4, { blink: 1, curl: .5 }) + Z.pad(x, 330, .9, -10) + PERSON.handTap([x - 10, 322], -2.3, .9, { sleeve: "#d79b8e" }); }
shot([16, 1], fly([320, 393, 1.0], [300, 340, 1.25], 1.8), function (u, d, t) { return pp() + wipe(t, u) + chip("حافة الجفن", 320, 560, OLIVE, at(u, .5, .3)); });
shot([16, 2], still(300, 340, 1.25), function (u, d, t) { return pp() + wipe(t, u + 1) + chip("غسول للجفون", 320, 560, BLUE, at(u, .1, .3)) + check(470, 200, .9, at(u, .5, .6), OLIVE); });
// 17 · take the makeup off before bed, don't share mascara
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { var x = 360 - 140 * at(u, .2, 1.4);
  return pp() + eyeF(t, { blink: 1, coat: 1 - at(u, .4, 1.2) }) + Z.pad(x, 330, .9, -10) + Z.moon(560, 80, 30) + chip("قبل ما تنام", 160, 90, BLUE, at(u, .2, .3)); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, .9);
  return pp() + LC.mascara(210 - 40 * (1 - k), 380, 1.15, -25) + LC.mascara(420 + 40 * (1 - k), 360, 1.15, 205) + cross(320, 380, 2.2, at(u, .8, .6)) + chip("ماتشاركش الماسكرا", 320, 620, "#c0392b", at(u, .9, .3)); }, { tr: "fade" });
// 18 · if the itch and flakes go on… see an eye doctor, there are special drops
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bleph(t, 1) + chip("لسه بيهرش؟", 320, 640, ORANGE, at(u, .2, .3), 26); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + doctor(t, true) + Z.drops(500, 420, 1.2) + chip("دكتور عيون", 220, 90, OLIVE, at(u, .2, .3), 24); }, { tr: "fade" });
shot([18, 2], fly(W, [480, 330, 1.5], 1.8), function (u, d, t) { return pp() + doctor(t, true) + Z.drops(500, 420, 1.2, { drop: 1 }) + chip("نقط مخصوصة", 480, 600, BLUE, at(u, .8, .3), 22); });
// 19 · your lashes aren't just hair… they're a home with residents
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .6 }); }, { tr: "fade" });
shot([19, 1], fly([320, 393, 1.0], [330, 330, 1.15], 1.8), function (u, d, t) { var b = 4 * Math.sin(t * 2);
  return pp() + LM({ mites: function (H) { return intoHole(H[2], 10 + b, .46, 51, t) + intoHole(H[6], 20 - b, .46, 52, t) + intoHole(H[10], 4 + b, .46, 53, t) + intoHole(H[17], 14 - b, .42, 54, t) + intoHole(H[21], 6 + b, .4, 55, t); } }) + chip("سكان", 320, 80, ORANGE, at(u, .6, .3), 30); }, { tr: "fade" });

// ── opening card, bumper and summary art ──
SCENE.intro = function (svg, t, li) {
  // line 0: asleep at night, a lens on his eye: mites crawl out. line 1: before morning they squeeze back into the roots
  var s = LC.DEFS + DM.DEFS, inner;
  if (li === 0) { var S = sleeper(t), k = clamp(t / 4); inner = S.svg + lens(330, 250, 190, '<g transform="translate(330 250) scale(.75) translate(-300 -330)">' + LM({ night: .6, mites: function (H) { return walker(H[5], 40 + 100 * k, .2, .5, t, 1) + walker(H[9], 20 + 60 * k, -.3, .5, t, 2) + walker(H[18], 10 + 40 * k, .1, .45, t, 3); } }) + '</g>', clamp(t / .5)) + LC.line([[S.head[0] + 8, S.head[1] - 6], [250, 420]], ORANGE, 3); }
  else { var u = t - LN[1].start, k2 = clamp(u / 3.5); inner = LM({ mites: function (H) { return intoHole(H[6], -60 + 50 * k2, .46, 61, t) + intoHole(H[10], -80 + 70 * k2, .46, 62, t) + walker(H[19], 110 - 60 * k2, 0, .42, t, 3); } }) + '<rect width="640" height="786" fill="#f3b46a" opacity=".1"/>'; }
  return s + '<g transform="scale(.95)">' + inner + '</g>';
};
SCENE.bumper = function (u, t) { return LC.DEFS + DM.DEFS + '<rect width="180" height="200" fill="#efe0c8"/>' + Z.mite(30, 120, .42, -12, { walk: t * 6 }); };
SCENE.outro = function (svg, u, t) {
  return LC.DEFS + DM.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + '<g transform="translate(330 20) scale(.36)">' + FC({ mites: DAYM, eggs: [[.42, .7, .6, -10]] }) + '</g>' + Z.mite(20, 150, .7, -8, { walk: t * 5 }) +
    callout("1", 60, 110, ease(u / .3)) + callout("2", 450, 230, ease(u / .3 - .5)) + callout("3", 520, 90, ease(u / .3 - 1)) + callout("4", 400, 200, ease(u / .3 - 1.5));
};
