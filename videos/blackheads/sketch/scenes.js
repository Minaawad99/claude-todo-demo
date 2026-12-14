window.CHUNKS = [[0.0, 0.375, 0.75], [0.0, 0.6], [0.0, 0.5897], [0.0, 0.4194], [0.0], [0.0, 0.4182, 0.7818], [0.0, 0.3636, 0.6818], [0.0, 0.5469], [0.0, 0.4314, 0.8431], [0.0, 0.2963, 0.6852], [0.0], [0.0, 0.6607], [0.0, 0.3182, 0.697], [0.0, 0.5079], [0.0, 0.4062], [0.0, 0.3382, 0.5441], [0.0], [0.0, 0.4342, 0.8421], [0.0, 0.7021], [0.0], [0.0, 0.4699, 0.6867], [0.0, 0.5814], [0.0, 0.4839, 0.6774], [0.0, 0.3605, 0.5233, 0.7791], [0.0, 0.3462, 0.8718], [0.0, 0.4667], [0.0, 0.6304]];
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

// ── «النقط السودا اللي على مناخيرك» — shots. Drawings in draw.js (BH.*, traced from real photos, see ../refs/SOURCES.md),
// hands from the shared person kit. Camera: the «طب إزاي؟» move — dead still on one drawing, then an eased ~1.8 s fly onto
// the part being talked about and back out. The life is in the drawing: oil drops rise in the canal, the nostril breathes,
// the flame flickers, the tap runs, molecules dive.
var Z = BH, ZC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
// the nose (traced profile), as in the review panels
function nose(o) { return Z.noseSide(-60, 40, .9, Object.assign({ dots: "filament" }, o || {})); }
// the skin block, whole panel: local → world
var CW = [20, 60, .95];
function cut(o) { return Z.skinCut(CW[0], CW[1], CW[2], Object.assign({ fill: 1, flow: 1 }, o || {})); }
function cp(lx, ly) { return [CW[0] + CW[2] * lx, CW[1] + CW[2] * ly]; }
var CX0 = Z.CX, SF = Z.SURF, TOP = cp(CX0, SF), GLAND = cp(CX0 - 104, 372), CANAL = cp(CX0, 330);
function lab(p, lx, ly, txt, col, k, sz) { return label(p[0], p[1], lx, ly, txt, col, k, sz || 24); }
// camera targets on the block
var C_ALL = [320, 400, 1], C_TOP = [TOP[0], TOP[1] + 60, 2.2], C_UP = [TOP[0], TOP[1] + 130, 1.5], C_GL = [GLAND[0] + 40, GLAND[1], 1.6];

// 4 · «طب النقط دي إيه؟» — the nose, its dots, a question
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nose() + q(150, 230, at(u, .1, .3)); });
// 5 · inside every pore, a gland making oil called sebum
shot(5, still(C_ALL[0], C_ALL[1], C_ALL[2]), function (u, d, t) { return pp() + cut({ flow: 0 }) + lab(TOP, 470, 110, "مسام", ORANGE, at(u, .3, .5)); }, { tr: "in" });
shot([5, 1], fly(C_ALL, C_GL, 1.8), function (u, d, t) { return pp() + cut() + lab(TOP, 470, 110, "مسام", ORANGE, 1) + lab(GLAND, 250, 600, "غدة دهنية", OLIVE, at(u, .8, .5)); });
shot([5, 2], still(C_GL[0], C_GL[1], C_GL[2]), function (u, d, t) { return pp() + cut() + lab(GLAND, 250, 600, "غدة دهنية", OLIVE, 1) + lab(CANAL, 330, 260, "السيبم", BLUE, at(u, .2, .5)); });
// 6 · the oil travels up a thin channel to the surface
shot(6, fly(C_GL, C_UP, 1.8), function (u, d, t) { return pp() + cut() + lab(cp(CX0 + 12, 230), 400, 200, "قناة", OLIVE, at(u, 1.2, .5)) + draw("M" + f(TOP[0] + 40) + " " + f(CANAL[1]) + " L" + f(TOP[0] + 40) + " " + f(TOP[1] + 20), at(u, .4, 1.2), ORANGE, 4); });
// 7 · the channel fills with oil and dead cells; its tip is a small grey dot
shot(7, still(C_UP[0], C_UP[1], C_UP[2]), function (u, d, t) { return pp() + cut({ fill: .45 + .55 * at(u, 0, d) }) + lab(cp(CX0 - 4, 300), 350, 420, "خلايا ميتة", ORANGE, at(u, .8, .5)); });
shot([7, 1], fly(C_UP, C_TOP, 1.8), function (u, d, t) { return pp() + cut() + lab(cp(CX0 - 24, SF + 6), 300, 90, "نقطة رمادي", "#6d6a64", at(u, 1.1, .5), 20); });
// 8 · these are sebaceous filaments: everyone has them, not a disease
shot(8, still(C_TOP[0], C_TOP[1], C_TOP[2]), function (u, d, t) { return pp() + cut() + lab(cp(CX0 - 24, SF + 6), 300, 90, "خيط دهني", BLUE, at(u, .1, .5), 22); });
shot([8, 1], fly(C_TOP, C_ALL, 1.8), function (u, d, t) { return pp() + cut() + lab(TOP, 330, 110, "خيط دهني", BLUE, 1) + chip("عند كل الناس", 460, 700, OLIVE, at(u, 1.2, .3)) + check(360, 700, .5, at(u, 1.5, .5), OLIVE); });
// 9 · like a candle wick: it must stay full so the oil can reach the surface
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.candle(240, 440, .95, { cut: 0 }); });
shot([9, 1], fly(W, [380, 470, 1.5], 1.8), function (u, d, t) { return pp() + Z.candle(240, 440, .95, { cut: 1 }) + chip("مليان", 420, 640, ORANGE, at(u, 1.0, .3)); });
// 10 · «طب ليه بترجع بسرعة كده؟» — the dots back, a calendar
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nose() + Z.calendar(130, 140, pop(at(u, 0, .5)), "٣", "بعد") + q(520, 230, at(u, .3, .3)); }, { tr: "fade" });
// 11 · the strip takes the top only; the gland keeps working
shot(11, still(TOP[0], TOP[1] + 100, 1.35), function (u, d, t) { return pp() + cut({ fill: 1, strip: at(u, .2, 1.4), tip: "filament" }) + lab(cp(CX0 + 12, SF - 60), 360, 90, "الطرف بس", ORANGE, at(u, 1.6, .5)); });
shot([11, 1], fly([TOP[0], TOP[1] + 100, 1.35], [GLAND[0] + 60, GLAND[1] - 30, 1.3], 1.8), function (u, d, t) { var gl = .5 + .5 * Math.sin(t * 4); return pp() + cut({ fill: .85, strip: 1 }) + '<circle cx="' + f(GLAND[0]) + '" cy="' + f(GLAND[1]) + '" r="' + f(60 + 8 * gl) + '" fill="' + ORANGE + '" opacity="' + f(.1 + .1 * gl) + '"/>' + lab(GLAND, 120, 560, "شغالة", ORANGE, at(u, 1.2, .5)); });
// 12 · the channel refills, like a glass under a tap
shot(12, still(TOP[0], TOP[1] + 130, 1.35), function (u, d, t) { return pp() + cut({ fill: .55 + .45 * at(u, 0, d), strip: 0 }) + arrow2(TOP[0] + 50, CANAL[1], TOP[1] + 40, at(u, .2, 1)) + chip("تاني", 470, 150, ORANGE, at(u, .4, .3)); });
function arrow2(x, y0, y1, k) { if (k <= 0) return ""; var y = lerp(y0, y1, k); return '<path d="M' + f(x) + ' ' + f(y0) + ' L' + f(x) + ' ' + f(y) + '" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/><path d="M' + f(x - 10) + ' ' + f(y + 12) + ' L' + f(x) + ' ' + f(y - 6) + ' L' + f(x + 10) + ' ' + f(y + 12) + '" fill="' + ORANGE + '"/>'; }
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { var c = (u % 2.2) / 2.2, k = c < .8 ? c / .8 : 1 - (c - .8) / .2; return pp() + Z.tapGlass(360, 330, .95, { k: .1 + .75 * k, loop: 1 }); });
// 13 · the link-in-bio hook: the block blurs, a phone comes up, a finger taps the link
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + cut(), u, { phase: "in" }); });
// 14 · back to the pores; «طب العصر بيعمل إيه؟»
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + cut(), u, { phase: "out" }); });
shot([14, 1], still(TOP[0], TOP[1] + 170, 1.2), function (u, d, t) { return pp() + cut({ squeeze: .12 * at(u, 0, .8) }) + q(520, 160, at(u, .2, .3), 110); });
// 15 · pressure stretches the pore wall, irritates the skin: wider and red
shot(15, still(TOP[0], TOP[1] + 170, 1.2), function (u, d, t) { return pp() + cut({ squeeze: .12 + .88 * at(u, 0, 1.2) }); });
shot([15, 1], fly([TOP[0], TOP[1] + 170, 1.2], [TOP[0] + 30, TOP[1] + 120, 1.6], 1.8), function (u, d, t) { return pp() + cut({ squeeze: 1 }) + lab(cp(CX0 + 34, 180), 380, 400, "جدار بيتمط", BLUE, at(u, .9, .5), 22); });
shot([15, 2], still(TOP[0] + 30, TOP[1] + 120, 1.6), function (u, d, t) { return pp() + cut({ squeeze: 1 }) + lab(cp(CX0 + 34, 180), 380, 400, "جدار بيتمط", BLUE, 1, 22) + lab(cp(CX0 - 110, 240), 200, 470, "التهاب", "#b8433a", at(u, .3, .5), 22); });
// 16 · «طب والرؤوس السودا الحقيقية؟» — a real blackhead
shot(16, still(C_ALL[0], C_ALL[1], C_ALL[2]), function (u, d, t) { return pp() + cut({ tip: "blackhead", flow: 0 }) + q(520, 220, at(u, .2, .3), 110); });
// 17 · clogged pores opened to the air: the oil goes dark from oxidation, not dirt
shot(17, fly(C_ALL, [TOP[0], TOP[1] + 60, 2.0], 1.8), function (u, d, t) { return pp() + cut({ tip: "blackhead" }) + lab(cp(CX0 + 30, SF - 18), 330, 110, "على الهوا", BLUE, at(u, 1.1, .5), 20); });
shot([17, 1], still(TOP[0], TOP[1] + 60, 2.0), function (u, d, t) { var gl = .5 + .5 * Math.sin(t * 3); return pp() + cut({ tip: "blackhead" }) + '<circle cx="' + f(TOP[0]) + '" cy="' + f(TOP[1] - 8) + '" r="' + f(40 + 5 * gl) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(.5 + .4 * gl) + '"/>' + chip("أكسدة", TOP[0] + 100, TOP[1] + 40, ORANGE, at(u, .1, .3), 20); });
shot([17, 2], still(TOP[0], TOP[1] + 60, 2.0), function (u, d, t) { return pp() + cut({ tip: "blackhead" }) + chip("أكسدة", TOP[0] + 100, TOP[1] + 40, ORANGE, 1, 20) + chip("وسخ", TOP[0] - 100, TOP[1] + 40, "#6d6a64", at(u, 0, .3), 20) + cross(TOP[0] - 100, TOP[1] + 40, .7, at(u, .3, .5)); });
// 18 · like a cut apple left out: it browns on its own
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var b = at(u, .4, d - .4); return pp() + Z.appleHalf(170, 420, .88, { brown: 0 }) + Z.appleHalf(470, 420, .88, { brown: b }) + chip("دلوقتي", 170, 150, OLIVE, at(u, 0, .3)) + chip("بعد ساعة", 470, 150, "#8a5a2a", at(u, .3, .3)); });
// 19 · «طب الحل إيه؟»
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(320, 440, 1.05, { mark: 0 }) + q(530, 220, at(u, 0, .25), 110); });
// 20 · turn the bottle: salicylic acid; it dissolves in oil, so it gets inside the pore
shot(20, fly(W, [320, 400, 1.35], 1.8), function (u, d, t) { return pp() + Z.bottle(320, 440, 1.05, { mark: at(u, 1.2, .3) > .5 ? 1 : 0 }); });
shot([20, 1], still(TOP[0], TOP[1] + 150, 1.45), function (u, d, t) { return pp() + cut({ sal: at(u, 0, 1.5) }) + chip("ساليسيليك أسيد", TOP[0] + 60, TOP[1] - 20, ORANGE, at(u, .1, .3), 20); }, { tr: "fade" });
shot([20, 2], still(TOP[0], TOP[1] + 150, 1.45), function (u, d, t) { return pp() + cut({ sal: 1 }) + chip("ساليسيليك أسيد", TOP[0] + 60, TOP[1] - 20, ORANGE, 1, 20) + lab(cp(CX0, 260), 340, 440, "بيدوب الزيت", ORANGE, at(u, .3, .5), 20); });
// 21 · niacinamide: the gland makes less oil
shot(21, fly([TOP[0], TOP[1] + 150, 1.45], [GLAND[0] + 70, GLAND[1] - 10, 1.25], 1.8), function (u, d, t) { return pp() + cut({ nia: at(u, .2, 1.6), fill: 1 - .3 * at(u, .2, 1.6) }) + chip("نياسيناميد", 330, GLAND[1] - 170, "#3f6f9c", at(u, .2, .3), 20) + lab(GLAND, 330, GLAND[1] + 200, "زيت أقل", OLIVE, at(u, 1.4, .5), 20); });
// 22 · the myth: hot water opens pores, cold closes them… no: no muscles
function drops(u) { return Z.drop(TOP[0] - 120, TOP[1] - 70 + 6 * Math.sin(u * 3), 1.1, "#e98a6e", true) + Z.drop(TOP[0] + 120, TOP[1] - 70 + 6 * Math.sin(u * 3 + 1), 1.1, "#8fc0e0", false); }
shot(22, still(TOP[0], TOP[1] + 110, 1.4), function (u, d, t) { return pp() + cut() + drops(u) + chip("بتفتح؟", TOP[0] - 120, TOP[1] - 150, "#b8433a", at(u, .5, .3), 20); }, { tr: "fade" });
shot([22, 1], still(TOP[0], TOP[1] + 110, 1.4), function (u, d, t) { return pp() + cut() + drops(u) + chip("بتفتح؟", TOP[0] - 120, TOP[1] - 150, "#b8433a", 1, 20) + chip("بتقفل؟", TOP[0] + 120, TOP[1] - 150, BLUE, at(u, 0, .3), 20); });
shot([22, 2], still(TOP[0], TOP[1] + 110, 1.4), function (u, d, t) { return pp() + cut({ nomuscle: at(u, .1, .3) > .5 }) + drops(u) + chip("مفيش عضلات", TOP[0], TOP[1] + 250, INK, at(u, .6, .3), 22); });
// 23 · bottom line: normal · squeezing widens · salicylic lightens · not gone forever
var TIPS = [["طبيعية", OLIVE, 1], ["العصر بيوسّع", ORANGE, 0], ["ساليسيليك بيخففها", BLUE, 1], ["مش هتختفي للأبد", INK, 2]];
function tips(i, u0) { var s = ""; for (var k = 0; k <= i; k++) { var y = 470 + k * 74, kk = k === i ? u0 : 9;
  s += chip(TIPS[k][0], 340, y, TIPS[k][1], at(kk, 0, .3), 22) + (TIPS[k][2] === 1 ? check(110, y, .5, at(kk, .2, .5), INK) : TIPS[k][2] === 0 ? cross(110, y, .5, at(kk, .2, .5)) : ""); } return '<rect x="40" y="420" width="560" height="320" rx="14" fill="' + PAPER + '" opacity=".9" stroke="' + INK + '" stroke-width="2"/>' + s; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nose() + tips(0, u); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nose() + tips(1, u); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nose() + tips(2, u); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nose() + tips(3, u); });
// 24 · the oddest: the black comes from melanin, the pigment that colours your skin
var MEL = cp(100, 172);
shot(24, still(C_ALL[0], C_ALL[1], C_ALL[2]), function (u, d, t) { return pp() + cut({ tip: "blackhead", melanin: at(u, .3, 1) }); }, { tr: "fade" });
shot([24, 1], fly(C_ALL, [MEL[0] + 80, MEL[1] + 30, 2.0], 1.8), function (u, d, t) { return pp() + cut({ tip: "blackhead", melanin: 1 }) + lab(MEL, MEL[0] + 40, MEL[1] + 120, "صبغة", ORANGE, at(u, 1.2, .5), 18); });
shot([24, 2], fly([MEL[0] + 80, MEL[1] + 30, 2.0], [TOP[0], TOP[1] + 40, 1.6], 1.8), function (u, d, t) { return pp() + cut({ tip: "blackhead", melanin: 1 }) + lab(cp(CX0 - 20, SF - 14), 340, TOP[1] - 80, "الميلانين", ORANGE, at(u, 1.0, .5), 24); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the strip peeling off the nose, a hand pulling it. line 1: the dots back, three days later. line 2: under the magnifier
  var s = Z.DEFS, x = -64, y = 10, sc = .84;
  if (li === 0) { var k = .1 + .65 * ease(clamp(t / 3)), S = Z.stripOnNose(x, y, sc, { peel: k }); s += Z.noseSide(x, y, sc, { dots: "filament", zone: [440, 330, 760, 540], back: 0 }) + S.svg + PERSON.handTap(S.corner, 2.55, .8, { sleeve: "#d79b8e" }); }
  else if (li === 1) s += Z.noseSide(x, y, sc, { dots: "filament" }) + Z.calendar(120, 130, pop(clamp((t - LN[1].start) / .4)), "٣", "بعد");
  else s += Z.noseSide(x, y, sc, { dots: "filament" }) + Z.poreMacro(250, 250, 165, { black: 2 });
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.stripFlat(90, 110, .22 + .01 * Math.sin(t * 3)); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + '<clipPath id="oa"><rect x="0" y="0" width="296" height="280"/></clipPath><clipPath id="ob"><rect x="304" y="0" width="296" height="280"/></clipPath>' +
    '<g clip-path="url(#oa)">' + Z.skinCut(20, -6, .44, { fill: 1, flow: 1 }) + '</g><g clip-path="url(#ob)">' + Z.skinCut(320, -6, .44, { fill: 1, tip: "blackhead", melanin: 1 }) + '</g>' +
    callout("1", 40, 160, ease(u / .3)) + callout("2", 190, 40, ease(u / .3 - .5)) + callout("3", 490, 40, ease(u / .3 - 1)) + callout("4", 360, 120, ease(u / .3 - 1.5));
};
