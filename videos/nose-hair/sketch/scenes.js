window.CHUNKS = [[0.0, 0.4516], [0.0, 0.6157], [0.0, 0.4783], [0.0, 0.4194], [0.0], [0.0, 0.3243, 0.656], [0.0, 0.3055, 0.6691], [0.0], [0.0, 0.2841, 0.7131], [0.0, 0.1111, 0.4462, 0.6496, 0.7932], [0.0], [0.0, 0.2749, 0.4905], [0.0, 0.5564], [0.0, 0.6165], [0.0, 0.3246], [0.0, 0.464, 0.6827], [0.0, 0.2212, 0.5115, 0.8106], [0.0, 0.5393], [0.0, 0.2399, 0.4702, 0.6683, 0.8229], [0.0, 0.1945, 0.3835, 0.4514, 0.7229], [0.0, 0.588], [0.0, 0.2386, 0.4627, 0.7687], [0.0, 0.377, 0.7579], [0.0, 0.1732, 0.4627, 0.7675], [0.0, 0.1734, 0.4234, 0.5891, 0.8531], [0.0], [0.0, 0.6304]];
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
// appear: grey and faint first, then full colour (reference: every new thing). k 0..1. Ramp it over 0.2–0.3 s only, as the «طب إزاي؟» videos do
// (v01, v13): a drawing is never left pale or uncoloured for seconds (the user flagged that after «قمل العانة»).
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

// ── «شعر المناخير» — shots. Drawings: look.js, things.js, anatomy.js, objects.js, places.js (NH.*, from real photos, ../refs/SOURCES.md),
// approved on ../review-drawings.jpg. Camera: dead still, then one eased fly onto the part being talked about. Life: only what is being
// talked about moves (the pull, the tears, the signal, the cilia, the bacteria). People: person kit + measured movements.
window.SMOKE = "../../cairo-smog/sketch/smoke/";
var Z = KH, W = [320, 393, 1], Q = { RED: "#c3203a", GREEN: "#4f8a3a", TEAL: "#4f8a7a", BLUE: "#4a6f8a", OR: "#bd552f", BR: "#7a5233", GREY: "#6d6a64", GOLD: "#a87f1c", VIO: "#7a4f92", INK: "#2a2016" };
(function () {   // gradients once, first in the page (a url(#id) takes the first element with that id)
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS + SM.DEFS + NH.DEFS; document.body.insertBefore(s, document.body.firstChild);
  var keep = window.__smoke = []; for (var v = 0; v < 8; v++) { var im = new Image(); im.src = window.SMOKE + "D" + v + ".webp"; keep.push(im); }
  // the renderer waits until every smoke picture of the frame is decoded and painted
  window.addEventListener("load", function () { var r = window.renderAt; window.renderAt = function (t) { r(t); var I = document.querySelectorAll("image"); if (!I.length) return;
    return Promise.all([].map.call(I, function (e) { return e.decode ? e.decode().catch(function () { }) : 0; })).then(function () { return new Promise(function (ok) { requestAnimationFrame(function () { requestAnimationFrame(ok); }); }); }); }; });
})();
// the drawings carry their own shading (approved without the automatic edge filter)
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK(line, chunk, delay, length) = 0→1 from there
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1"' + (tr === "rtl" ? "" : ' direction="ltr"') + ">" + paper() + fn(u, t, d) + "</g>"; }); }   // ltr: the English on the drawings (the page itself is rtl); the phone wants rtl
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function blinkAt(t, a) { return 1 - sm(a, a + .2, t) + sm(a + .32, a + .52, t); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" text-anchor="middle" direction="rtl" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; return G("translate(" + f(x) + " " + f(y) + ") scale(" + k.toFixed(3) + ")", bx(0, 0, sz, txt, col, txt.length * sz * .62 + 32)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .64 + 28, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), ex = lerp(px, ax, a), ey = lerp(py, ly, a), d = "M" + f(px) + " " + f(py) + " L" + f(ex) + " " + f(ey);
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/>' + SM.E(px, py, 5, 5, "#2a2016", 0, ' stroke="#fff" stroke-width="1.6"') + op(b, bx(lx, ly, sz, txt, col, w)); }
function xm(x, y, r, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var d = "M" + -r + " " + -r + "L" + r + " " + r + "M" + r + " " + -r + "L" + -r + " " + r; return G("translate(" + f(x) + " " + f(y) + ") scale(" + k.toFixed(3) + ")", '<g stroke-linecap="round" fill="none"><path d="' + d + '" stroke="#fff" stroke-width="' + r * .85 + '"/><path d="' + d + '" stroke="' + Q.RED + '" stroke-width="' + r * .5 + '"/></g>'); }
function tk(x, y, r, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var d = "M" + -r + " 0L" + -r * .2 + " " + r * .8 + "L" + r * 1.1 + " " + -r * .9; return G("translate(" + f(x) + " " + f(y) + ") scale(" + k.toFixed(3) + ")", '<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="' + d + '" stroke="#fff" stroke-width="' + r * .85 + '"/><path d="' + d + '" stroke="' + Q.GREEN + '" stroke-width="' + r * .5 + '"/></g>'); }
function cl(x, y, w, h, s) { return NH.clipD("M" + x + " " + y + "h" + w + "v" + h + "h" + -w + "Z", s); }
function flat(s) { return '<g data-flat="1">' + s + "</g>"; }

// ── 4 · what about the eye? the eye from the hook, looking down at the nose, the tear still running ──
sc(4, flies([306, 392, 1.06], []), function (u, t) { return NH.eyeMacro(306, 392, 1.06, { fill: 1, drop: lerp(.5, 1, clamp(u / 1.1)), open: 1, look: [-.45 * ease((u - .12) / .35), .5 * ease((u - .12) / .35)] }); });
// ── 5 · one nerve for the nose and the eye; the brain opens the tears ──
sc(5, flies(W, [[5, 1, -.1, 1.3, [505, 262, 1.5]], [5, 2, -.1, 1.2, [350, 284, 1.1]]]), function (u, t) {
  return NH.headSide(30, 110, .74, { nerve: 1, sig: t > CS(5) + .6 ? 1 : 0, gland: 1, tear: sm(.15, 1.5, t - CS(5, 2)), touch: 1 }) +
    lab(481, 436, 560, 690, "عصب واحد", Q.GOLD, KK(5, 0, .45, .5)) + lab(505, 212, 548, 40, "غدة الدموع", Q.BLUE, KK(5, 1, .5, .5)) + lab(230, 150, 120, 44, "المخ", Q.BR, KK(5, 2, 0, .5)); });
// ── 6 · the fire bell: smoke in one flat, the whole block wakes ──
sc(6, flies([232, 318, 1.5], [[6, 1, .72, 1.2, W]]), function (u, t) { return NH.flats({ ring: sm(.1, .25, u) * (1 - sm(2.4, 2.7, u)), wake: clamp((t - CS(6, 2) + .22) / 1.05) }); });
// ── 7 · so what is the hair for? into the nostril ──
function noseLens(o) { return SM.lens(306, 330, 284, NH.noseC(160, 262, 1.02, Object.assign({ field: "full", n: 15 }, o)), { bg: "#e6b190" }); }
sc(7, flies([306, 340, 1.06], [[7, 0, .1, 1.1, [318, 292, 1.75]]]), function () { return noseLens({}); });
// ── 8 · ten tanks of air a day, with its dust and smoke ──
sc(8, flies(W, [[8, 2, -.15, 1.3, [394, 420, 1.28]]]), function (u, t) { return NH.roof({ dust: .25 + .75 * KK(8, 2, -.2, .8), n: 1 + Math.max(0, u - .35) * 7.5 }); });
hud([8, 1], 9, function () { return flat(chip(320, 92, "حوالي ١٠ آلاف لتر في اليوم", Q.BLUE, KK(8, 1, .68, .35), 28)); });
// ── 9 · a hundred and twenty hairs at the door, like the window screen ──
sc(9, flies([320, 262, 1.22], [[9, 2, -.15, 1.1, W], [9, 3, -.15, 1.0, [320, 606, 1.34]]]), function (u, t) { var k = KK(9, 2, -.05, .6), g = "";
  for (var i = 0; i < 14; i++) g += NH.speck(i % 2 ? "d" : "s", 90 + ((Z.rnd(i * 3) * 470 + u * 62) % 470), 496 + Z.rnd(i * 5) * 220, .42, i);
  // the air goes through: blue strokes crossing the mesh from left to right
  var air = op(KK(9, 3, -.1, .4), [0, 1, 2, 3].map(function (i) { var y = 520 + i * 58, d = "M84 " + y + "C200 " + (y - 22) + " 300 " + (y + 22) + " 420 " + y + "S540 " + (y - 12) + " 556 " + y; return '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="10" opacity=".5"/><path d="' + d + '" fill="none" stroke="#3f83ad" stroke-width="5.5" stroke-dasharray="26 18" stroke-dashoffset="' + f(-t * 150 - i * 20) + '" opacity=".95"/>'; }).join(""));
  return NH.noseC(320, 226, .78, { field: "shadow", catch: 1, catchK: clamp((t - CS(9, 2)) / 1.2), n: 16 }) + (k > 0 ? G("translate(0 " + f((1 - k) * 360) + ")", cl(50, 448, 540, 320, NH.screen(76, 474, 488, 270, { inner: g + air + NH.mosquito(330, 604 + 1.5 * Math.sin(t * 3), 1.1, 24 + 3 * Math.sin(t * 2.2)) }))) : ""); });
hud([9, 1], [9, 2], function () { return flat(chip(320, 690, "حوالي ١٢٠ شعرة في كل فتحة", Q.OR, KK(9, 1, .38, .35), 27)); });
// ── 9 end, 10 · inside: the big ones stop on the hairs, the small ones slip through ──
sc([9, 4], flies(W, [[10, 0, -.12, 1.1, [214, 548, 1.5]]]), function (u, t) { return SM.lens(320, 392, 296, Z.G("translate(24 29) scale(.925)", NH.inside({ come: clamp(u / .95) })), { bg: "#d58270" }) +
  op(1 - KK(10, 0, -.1, .4), lab(436, 306, 540, 62, "حبة لقاح", Q.OR, KK(9, 4, .62, .45))) + lab(189, 588, 130, 742, "دخان وتراب ناعم", Q.GREY, KK(10, 0, .15, .45)); });
// ── 11 · mucus on top, the cilia beating under it (slowed to about three beats a second so the stroke is seen) ──
sc(11, flies(W, [[11, 1, -.1, 1.4, [392, 268, 1.5]]]), function () { return NH.mucosa(320, 330, 1.02, { ps: 1.1, hz: 3, sp: 70 }) + op(1 - KK(11, 1, 0, .5), lab(200, 214, 130, 90, "المخاط", Q.GREEN, KK(11, 0, .5, .45))) + lab(420, 300, 520, 90, "الأهداب", Q.OR, KK(11, 1, .45, .45)); });
hud([11, 2], 12, function () { return flat(chip(320, 730, "أكتر من ١٠ ضربات في الثانية", Q.RED, KK(11, 2, .25, .35), 24)); });
// ── 12 · back to the throat, and a swallow ──
sc(12, flies(W, [[12, 1, -.5, 1.3, [396, 512, 1.42]]]), function (u, t) { return NH.headCut(30, 110, .74, { mucus: 1, lump: clamp((t - CS(12, 1) + .1) / 1.05) }) + lab(430, 341, 548, 600, "المخاط", Q.GREEN, KK(12, 0, .2, .45)) + lab(361, 520, 548, 680, "الزور", Q.OR, KK(12, 0, .75, .45)); });
// ── 13 · the pluck, close: the skin stands up with the hair, lets go, and a red point is left ──
var PD = [Math.sin(.42), Math.cos(.42)];
sc(13, flies([306, 360, 1], [[13, 1, -.1, 1.3, [396, 412, 1.9]]]), function (u, t) { var go = .6, v = u - go, pull = v < 0 ? .22 + .68 * sm(.02, go, u) : .9 * Math.max(.0001, Math.exp(-v * 16) * Math.cos(v * 46)), off = v < 0 ? 0 : 620 * Math.pow(Math.min(1, v / .75), 1.25), tp = v < 0 ? pull : .9, s = "";
  if (pull < .0001) pull = .0001; var A = [160 + 1.02 * (240 + PD[0] * (74 * tp + 20)), 262 + 1.02 * (146 + PD[1] * (74 * tp + 20))];
  s += noseLens({ pull: pull }); if (v > 0) { var k = sm(0, .12, v), th = 1 + .18 * Math.sin(t * 7); s += op(k, SM.E(405, 411, 26 * th, 24 * th, "#e0281e", 0, ' opacity=".4" filter="url(#nhb8)"') + SM.E(405, 411, 9.5, 8.5, "#7a1410", 2.4) + SM.E(402.5, 408.5, 3, 2.4, "#ff8d80", 0)); }
  if (off < 600) s += G("translate(" + f(PD[0] * off) + " " + f(PD[1] * off) + ")", NH.pullTools(160, 262, 1.02, tp) + (v > 0 ? G("translate(" + f(A[0]) + " " + f(A[1]) + ") rotate(-24)", '<path d="M-5 14 C-10 4 -11 -8 -5 -15 C0 -20 7 -17 9 -9 C11 0 8 9 5 14Z" fill="#f3e2c8" stroke="#2a2016" stroke-width="2.4"/><circle cx="0" cy="-10" r="4" fill="#d24a42"/>') : ""));
  return s; });
// ── 14 · in section: out with its root, an open hole left ──
sc(14, flies([320, 400, 1], [[14, 1, 0, 1.4, [286, 420, 1.42]]]), function (u, t) { var l = .02 + .1 * sm(.05, .35, u) + .62 * sm(.33, .72, u) + .9 * sm(1.0, 1.7, u); return NH.follicle(320, 330, .98, { lift: l, wound: .92 * sm(.7, 2.1, u), sig: 1 }) +
  op(1 - sm(1.0, 1.3, u), lab(230 + 120 * l, 653 - 421 * l, 500, 200, "الجدر", Q.BR, KK(14, 0, .5, .4))) + lab(268, 560, 130, 320, "الجرح", Q.RED, KK(14, 1, .7, .45)); });
// ── 15 · the bacteria that already live there go in; the boil ──
sc(15, flies([320, 250, 1.24], [[15, 1, -.25, 1.3, [300, 400, 1.34]]]), function (u, t) { return NH.follicle(320, 260, .98, { hair: false, wound: 1, staph: .02 + 1.13 * sm(-.15, 1.15, t - CS(15, 1)) }) + op(1 - KK(15, 1, -.1, .4), lab(398, 214, 500, 110, "بكتيريا", Q.VIO, KK(15, 0, .35, .45)) + lab(330, 246, 130, 110, "الفتحة", Q.RED, KK(15, 0, .95, .4))); });
sc([15, 2], flies(W, []), function (u, t) { var b = .12 + .88 * ease(u / .8), k = ease((u - .15) / .35), th = .78 + .22 * Math.sin(t * 8); return NH.noseC(320, 250, .84, { field: "shadow", n: 16, boil: b, red: b * th }) + op(k, KH.line([[478, 330], [318, 476]], "#2a2016", 3) + '<circle cx="488" cy="309" r="31" fill="none" stroke="#2a2016" stroke-width="3"/>' +
  SM.lens(206, 590, 164, NH.R(20, 400, 380, 380, "#eee5d0", 0) + NH.follicle(216, 502, .72, { hair: false, pus: .25 + .75 * ease((u - .1) / .9), staph: 1 }))) + lab(524, 352, 544, 540, "دمّل", Q.RED, clamp((u - .25) / .45)) + chip(500, 700, "بكتيريا جوه", Q.VIO, (u - .55) / .35); });
// ── 16 · the veins of the face have a way into the skull ──
sc(16, flies([486, 400, 1.3], [[16, 1, -.15, 1.3, [452, 290, 1.5]], [16, 2, 0, 1.3, W], [16, 3, -.25, 1.2, [360, 292, 1.5]]]), function (u, t) { return NH.headSide(30, 110, .74, { veins: 1, path: lerp(.02, .97, sm(CS(16, 1) - .1, CS(16, 3) + .2, t)) }) + lab(440, 432, 556, 660, "وريد الوش", Q.BLUE, KK(16, 0, 1.0, .5)) + lab(386, 250, 250, 470, "جنب المخ", Q.RED, KK(16, 3, .02, .5)); });
hud([16, 2], 17, function () { return flat(chip(526, 44, "نادر جدًا", Q.GREEN, KK(16, 2, .85, .35), 26)); });
// ── 17 · the filter before and after ──
sc(17, flies(W, []), function (u, t) { var k = KK(17, 1, -.25, .55), g = ""; for (var i = 0; i < 20; i++) { var v = (Z.rnd(i * 3) + u * .42) % 1, d = i % 2 ? 1 : -1; g += NH.speck("dspd"[i % 4], 320 + d * (112 + (Z.rnd(i * 7) - .5) * 120 * (1.15 - v)), 786 - v * 170, .85 * (1 - .4 * v), i * 3); }
  return cl(0, 0, 640, 392, NH.noseC(320, 206, .7, { field: "shadow", catch: 1, n: 16 })) + '<path d="M-400 393H1040" stroke="#2a2016" stroke-width="3"/>' + cl(0, 394, 640, 392, (k < 1 ? NH.noseC(320, 600, .7, { field: "shadow", n: 16 }) : "") + op(k, NH.noseC(320, 600, .7, { field: "shadow", n: 3, red: .4 })) + op(KK(17, 1, .1, .4), g)) + chip(92, 40, "قبل", Q.GREEN, u / .3) + chip(92, 434, "بعد", Q.RED, KK(17, 0, .35, .35)); });
// ── 18 · the study ──
function side(x, n, sore, pc, col, name, a, b) { return G("translate(" + x + " 150) scale(" + a.toFixed(3) + ") translate(" + -x + " -150)", NH.C(x, 150, 118, "#e6b190", 3) + NH.clipD("M" + (x - 117) + " 150a117 117 0 1 0 234 0a117 117 0 1 0 -234 0Z", NH.noseC(x, 158, .5, { field: "full", n: n, hk: 1.6 })) + '<circle cx="' + x + '" cy="150" r="118" fill="none" stroke="#2a2016" stroke-width="4"/>') + op(a, SM.lungs(x, 500, .56, { sore: sore })) +
  (b > 0 ? G("translate(" + x + " 662) scale(" + pop(b).toFixed(3) + ")", '<text y="22" text-anchor="middle" direction="rtl" style="font:800 62px \'Noto Sans Arabic\';fill:' + col + '">' + pc + "</text>") : ""); }
sc(18, flies(W, [[18, 2, -.35, 1.2, [320, 560, 1.2]], [18, 3, -.15, 1.2, W]]), function (u, t) { return side(170, 2, 1, "٤٤٫٧٪", Q.RED, "", pop(u / .4), KK(18, 2, -.35, .4)) + side(470, 22, 0, "١٦٫٧٪", Q.GREEN, "", pop((u - .18) / .4), KK(18, 2, .18, .4)) + chip(170, 300, "شعر قليل", Q.RED, KK(18, 1, .1, .35)) + chip(470, 300, "شعر كتير", Q.GREEN, KK(18, 1, .45, .35)) +
  chip(320, 740, "٢٣٣ مريض حساسية · مش دليل قاطع", Q.GREY, KK(18, 3, .15, .35)); });
// ── 19 · pluck or cut ──
function split(t) { var snip = CS(19, 3) + .44, o = t - snip, cut = o > 0, open = o < 0 ? .55 + .35 * sm(-.5, -.15, o) - .9 * sm(-.14, 0, o) : .55 * sm(.15, .5, o), dr = Math.max(0, o), sg = sm(-.2, 1.1, t - CS(19, 4));
  return cl(-360, -400, 678, 1586, NH.follicle(190, 330, .92, { hair: false, wound: 1, staph: .06 + .95 * sg, w: 330 }) + G("translate(0 " + f(-10 * sm(0, .8, t - CS(19, 4)) + 2 * Math.sin(t * 2)) + ")", NH.tweezers(236, 196, 2.6, 168, { gap: 0, len: 90 }) + NH.G2(236, 200))) +
    cl(322, -400, 678, 1586, NH.follicle(500, 330, .92, cut ? { cut: 1, w: 331 } : { lift: 0, w: 331 }) + (cut && dr < .8 ? G("translate(" + f(510 - 60 * dr) + " " + f(300 + 20 * dr + 620 * dr * dr) + ") rotate(" + f(-40 - 200 * dr) + ")", op(1 - sm(.5, .8, dr), KH.line([[0, 0], [10, -70], [34, -150]], "#2b1c14", 15) + KH.line([[-2, -4], [7, -70], [30, -140]], "#a07c60", 3))) : "") + NH.scissors(574, 297, 1.12, -86, open)) +
    '<path d="M320 -400V1186" stroke="#2a2016" stroke-width="4"/>'; }
sc(19, flies(W, [[19, 3, -.1, 1.2, [486, 446, 1.26]], [19, 4, -.2, 1.2, [182, 446, 1.26]]]), function (u, t) { return split(t) + chip(110, 740, "النتف", Q.RED, KK(19, 0, .3, .35)) + chip(530, 740, "القص", Q.GREEN, KK(19, 0, .6, .35)) + xm(262, 56, 26, KK(19, 2, 0, .35)) + tk(372, 56, 26, KK(19, 2, .25, .35)); });
// ── 20 · the link; 21 opens on the same man, then goes to his nose ──
sc(20, flies(W, []), function (u) { return LINKHOOK.frame(NH.hookScene({ tear: 1 }), u, { phase: "in" }); }, "rtl");
sc(21, flies(W, [[21, 0, .2, 1.0, [318, 352, 1.5]]]), function (u) { return LINKHOOK.frame(NH.hookScene({ tear: 1 }), u, { phase: "out" }); }, "rtl");
// ── 21 · only the tip that shows, with round-tipped scissors ──
sc([21, 1], flies([300, 330, 1.08], [[21, 1, .45, 1.0, W], [21, 3, -.25, 1.3, [366, 470, 1.42]]]), function (u, t) { var a = t - (CS(21) + 2.0), b = t - (CS(21) + 2.45), c = sm(.1, .8, u), o = function (v) { return v < 0 ? sm(-.4, -.16, v) * (1 - sm(-.14, 0, v)) : 0; }, open = t < CS(21, 2) ? .5 : Math.max(o(a), o(b), .6 * sm(.25, .7, b)), trim = .5 * sm(-.02, .04, a) + .5 * sm(-.02, .04, b), bits = "";
  [[a, 420], [b, 452]].forEach(function (q, i) { var v = q[0]; if (v > 0 && v < .9) for (var j = 0; j < 2; j++) bits += op(1 - sm(.55, .9, v), G("translate(" + f(q[1] + j * 24 + (j ? 70 : -50) * v) + " " + f(446 + j * 10 + (j ? 560 : 470) * v * v) + ") rotate(" + f((j ? 24 : 8) + (j ? 200 : -150) * v) + ")", KH.line([[0, -20], [6, 0], [0, 22]], "#1f1511", 7))); });
  return NH.noseC(300, 254, .86, { field: "shadow", n: 16, out: 1, trim: trim }) + bits + G("translate(" + f((1 - c) * 260) + " " + f((1 - c) * 190) + ")", NH.scissors(500, 566, 1.72, -14, open)) + op(1 - KK(21, 3, -.2, .4), lab(147, 432, 110, 570, "الطرف بس", Q.BR, KK(21, 2, .15, .45))) + lab(412, 414, 250, 640, "سنّ مدوّر", Q.GREEN, KK(21, 3, .2, .45)); });
// ── 22 · swollen? hands off, see a doctor ──
sc(22, flies([206, 356, 1.55], [[22, 1, -.12, 1.3, W]]), function (u, t) { return NH.clinic({ clip: "crossNo", t0: -CS(22) - .1, hand: "open" }) + xm(262, 300, 24, KK(22, 1, 0, .35)); });
// ── 23 · the recap ──
function row(y, inner, a, col, k, c) { return op(k, G("translate(" + f(-60 * (1 - k)) + " 0)", SM.magnifier(176, y, 116, inner))) + chip(462, y, a, col, c); }
sc(23, flies(W, []), function (u, t) { var k2 = KK(23, 2, -.15, .4), k3 = KK(23, 3, -.15, .4); return row(134, Z.G("translate(26 -30) scale(.47)", NH.inside({ come: clamp((t - CS(23, 1) + .5) / .9) })), "الشعر بيمسك الكبير", Q.OR, ease((u - .02) / .4), KK(23, 1, -.05, .35)) +
  (k2 > 0 ? row(392, NH.R(40, 260, 280, 280, "#eee5d0", 0) + NH.mucosa(176, 400, .6, { ps: 1.3, hz: 3, sp: 70 }), "المخاط بيمسك الصغير", Q.GREEN, k2, KK(23, 2, .1, .35)) : "") + (k3 > 0 ? row(650, NH.R(40, 520, 280, 280, "#eee5d0", 0) + NH.follicle(190, 600, .52, { hair: false, wound: 1, staph: .3 + .8 * KK(23, 3, 0, 1) }), "النتف بيفتح جرح", Q.RED, k3, KK(23, 3, .1, .35)) : ""); });
// ── 24 · counted one by one, and the prize ──
sc(24, flies(W, [[24, 1, -.25, 1.2, [378, 506, 1.34]], [24, 2, -.2, 1.1, [202, 238, 1.64]]]), function (u, t) { return NH.labScene({ live: 1 }) + SM.magnifier(222 + 5 * Math.sin(t * 1.3), 596 + 3 * Math.cos(t * 1.1), 92, cl(120, 490, 210, 210, NH.noseC(382, 572, 1.12, { field: "full", n: 16 }))) + NH.counter(548, 652, .95, Math.round(120 * clamp((t - CS(24) - .9) / 1.6))); });
sc([24, 3], flies(W, [[24, 3, .55, 1.3, [320, 380, 1.12]]]), function (u, t) { return NH.stage({ u: u + .2 }) + lab(190, 510, 150, 640, "علبة ورق", Q.BR, KK(24, 3, .75, .45)) + lab(214, 344, 232, 112, "١٠ تريليون دولار زيمبابوي", Q.GREEN, KK(24, 4, -.15, .45)); });

// ── the hook card: the pull, the eye, the sneeze, the eye nobody touched ──
function view(cx, cy, z, s) { return G("translate(304 330) scale(" + (.95 * z).toFixed(4) + ") translate(" + f(-cx) + " " + f(-cy) + ")", s); }
var HK = [
  function (t) { var z = ease((t - .15) / .8), tr = 1.6 * Math.sin(t * 40) * sm(.3, .8, t); return view(lerp(320, 322, z), lerp(368, 352, z), lerp(1, 1.5, z), NH.hookScene({ pull: lerp(.5, 1.15, sm(.25, .9, t)) + tr * .03, tear: lerp(.7, 1.05, sm(0, 1, t)) })); },
  function (t) { var p = .24 + .16 * sm(.85, 1.25, t) + .5 * sm(1.28, 1.5, t) + .012 * Math.sin(t * 44); return view(314, 348, 1.02, noseLens({ pull: p }) + NH.pullTools(160, 262, 1.02, p)); },
  function (t) { var T = t - 1.55; return view(306, 372, 1.02, NH.eyeMacro(306, 392, 1.06, { fill: sm(0, .5, T), drop: sm(.36, 1.45, T), open: blinkAt(T, .7) })); },
  function (t) { var T = t - 3.04, x = sm(.46, .54, T), k = clamp((T - .47) / .5), m = NH.hookMan({ y: lerp(312 - 10 * sm(0, .42, T), 318, x), face: x > .5 ? { eyes: 0, brows: "worried", mouth: "scream" } : { eyes: lerp(.9, .15, sm(.05, .42, T)), brows: "raised", mouth: "o", look: [0, -.4] }, head: { nod: lerp(-.3 * sm(0, .42, T), .35, x) } }), c = m.u(0, 14);
    return view(320, 368, 1, NH.bathC() + NH.towel(24, 128) + NH.shelf(464, 330) + m.svg + (k > 0 ? op((1 - sm(.85, 1, k)) * .25 + .75, NH.spray(c[0], c[1], .12 + .86 * (1 - Math.pow(1 - k, 2.4)), 54)) : "")); },
  function (t) { var T = t - CS(2), j = 3 * Math.sin(t * 9) * sm(.1, .4, T), z = ease((T - .25) / 1.0); return view(lerp(320, 352, z), lerp(368, 306, z), lerp(1, 1.14, z), paper() + NH.headSide(-850, -40, 1.62, { closed: 1, touch: 1 }) + NH.tweezers(372 + j * .5, 500 + j, 4.2, -34, { gap: 0, len: 110 }) + op(KK(2, 0, .2, .3), '<circle cx="246" cy="262" r="' + f(96 + 3 * Math.sin(t * 5)) + '" fill="none" stroke="#fff" stroke-width="8" opacity=".8"/><circle cx="246" cy="262" r="' + f(96 + 3 * Math.sin(t * 5)) + '" fill="none" stroke="' + Q.GREEN + '" stroke-width="4" stroke-dasharray="14 10"/>') + lab(320, 206, 520, 130, "محدش لمسها", Q.GREEN, KK(2, 0, .3, .45)) + lab(384, 452, 530, 380, "الشدّة هنا", Q.RED, KK(2, 0, .62, .45))); }];
SCENE.intro = function (svg, t) { window.__t = t; var A = [0, .84, CS(1) - .06, CS(1, 1) - .06, CS(2) - .08], i = 0, XK = .2; while (i < 4 && t >= A[i + 1]) i++; var k = i ? ease((t - A[i]) / XK) : 1;
  return '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">' + (k < 1 ? HK[i - 1](t) : "") + op(k, HK[i](t)) + "</g>"; };
// ── the bumper, the summary picture ──
SCENE.bumper = function (u, t) { window.__t = t; return NH.noseC(90, 108, .27, { field: "full", n: 13, hk: 1.5 }); };
SCENE.outro = function (svg, u, t) { window.__t = t; var bl = blinkAt(t % 2.6, 1.6);
  var man = NH.bathC() + NH.shelf(466, 300) + NH.hookMan({ s: 3.5, x: 336, y: 262, face: { eyes: bl, brows: "raised", mouth: "smile", look: [0, 0] }, arms: [{ to: [92 + 9 * Math.sin(t * 5), 500], hand: "open", palm: true, bend: -1, rot: -96 + 9 * Math.sin(t * 5) }, { rel: [8, 128], hand: "relaxed" }] }).svg;
  return SM.R(0, 0, 600, 280, "#efe4cb", 0) + cl(0, 0, 212, 280, G("translate(-16 -24) scale(.384)", man)) + '<path d="M212 0V280" stroke="#2a2016" stroke-width="2.4"/>' +
    SM.lens(314, 138, 88, Z.G("translate(206 30) scale(.33)", NH.inside({})), { bg: "#d58270" }) + SM.lens(506, 138, 88, NH.R(400, 30, 220, 220, "#eee5d0", 0) + NH.mucosa(506, 150, .44, { ps: 1.3, hz: 2.4, sp: 60 })) +
    callout("1", 250, 56, ease(u / .3)) + callout("2", 444, 56, ease(u / .3 - .5)) + callout("3", 568, 222, ease(u / .3 - 1)) + op(ease(u / .3 - 1.5), '<path d="M118 84L150 101" stroke="#2a2016" stroke-width="1.6"/><circle cx="117" cy="83.5" r="2.6" fill="#2a2016"/>') + callout("4", 162, 105, ease(u / .3 - 1.5)); };
