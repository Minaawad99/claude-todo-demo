window.CHUNKS = [[0.0], [0.0], [0.0, 0.2436, 0.5256, 0.7436], [0.0, 0.4194], [0.0, 0.3939, 0.5253, 0.8485], [0.0, 0.5357], [0.0, 0.2459, 0.6721], [0.0, 0.5128], [0.0], [0.0, 0.3286, 0.5571], [0.0, 0.3636], [0.0, 0.3455, 0.6909], [0.0, 0.3175, 0.5238], [0.0, 0.5079], [0.0, 0.2029, 0.5507, 0.7826], [0.0, 0.4627, 0.7015], [0.0], [0.0, 0.3492, 0.6667], [0.0, 0.3333, 0.5769, 0.7949], [0.0, 0.6327], [0.0], [0.0, 0.2564, 0.5, 0.7564], [0.0, 0.5102], [0.0, 0.1928, 0.4699, 0.5181, 0.7952], [0.0, 0.1531, 0.5, 0.7347], [0.0, 0.25, 0.5375, 0.6875], [0.0], [0.0, 0.6304]];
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

// ── «الضوافر الصناعي بتعمل إيه في ضفرك؟» — shots. Drawings in draw.js (NL.*, traced from real pictures, see ../refs/SOURCES.md).
// Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back.
// The life is in the drawing: the hand sways, the matrix glows, germs wriggle, dust falls, drops shine.
var Z = NL, NC = Z.C, RED = "#c3203a", GREEN = "#4f8a3a", PURPLE = "#7a56a0", TEAL = "#4f8a7a", PINKL = "#b25a5f", BONEC = "#8a6a3a";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function bang(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<circle r="34" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/>' + T("!", 0, 16, 46, "#fff", 900)); }
// the fingertip section, two framings: the nail alone (S) and with a long acrylic tip (A)
var SX = 215, SY = 380, SS = 1.32, AX = 150, AY = 400, AS = 1.1;
function M(X, Y, S, lx, ly) { return [X + lx * S, Y + ly * S]; }
function cutS(o) { return Z.fingerCut(SX, SY, SS, Object.assign({ layers: 6 }, o || {})); }
function cutA(o) { return Z.fingerCut(AX, AY, AS, Object.assign({ layers: 6, acr: 1 }, o || {})); }
function labS(lx, ly, px, py, txt, col, k, sz) { var p = M(SX, SY, SS, lx, ly); return label(p[0], p[1], px, py, txt, col, k, sz || 24); }
function labA(lx, ly, px, py, txt, col, k, sz) { var p = M(AX, AY, AS, lx, ly); return label(p[0], p[1], px, py, txt, col, k, sz || 24); }
var GAP = M(AX, AY, AS, 250, -40);   // the gap under a lifted acrylic, for the camera
function hand(kind, x, y, s) { return Z.handBack(x || 320, y || 470, s || 1.6, { nails: kind, ring: 1 }); }
function tip(o, x, y, s) { return Z.tipTop(x || 320, y || 440, s || 1.7, o || {}); }
function gauge(x, y, v, k) { k = clamp(k); if (k <= 0) return ""; var h = 150 * v;
  return G('translate(' + f(x) + ' ' + f(y) + ')', '<rect x="-14" y="-80" width="28" height="160" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-8" y="' + f(74 - h) + '" width="16" height="' + f(h) + '" rx="8" fill="' + (v < .4 ? RED : TEAL) + '"/>' + T("السُمك", 0, 108, 18, INK, 800), k); }
function filing(t, x, y, s, rot) { return Z.buffer(x + 18 * Math.sin(t * 7), y, s, rot); }

// 4 · the rule: the nail you see is dead, and it can't repair itself
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("natural", 320, 500, 1.5); });
shot([4, 1], fly(W, [320, 440, 1.0], 1.8), function (u, d, t) { return pp() + tip({}, 320, 440, 1.75); }, { tr: "in" });
shot([4, 2], still(320, 440, 1.0), function (u, d, t) { return pp() + tip({}, 320, 440, 1.75) + label(330, 270, 470, 120, "خلايا ميتة", MUTE, at(u, .1, .5), 26); });
shot([4, 3], still(320, 440, 1.0), function (u, d, t) { return pp() + tip({}, 320, 440, 1.75) + label(330, 270, 470, 120, "خلايا ميتة", MUTE, 1, 26) + chip("مبيصلّحش نفسه", 320, 690, RED, at(u, .1, .3), 26) + cross(150, 690, .7, at(u, .3, .5)); });
// 5 · «طب الضفر أصلاً معمول من إيه؟»
shot(5, still(320, 440, 1.0), function (u, d, t) { return pp() + tip({}, 320, 440, 1.75) + q(540, 640, at(u, .2, .3)); });
// 6 · thin layers of keratin, stacked like a ream of paper
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutS() + labS(-80, 100, 110, 640, "الصباع من جوه", MUTE, at(u, .3, .5), 22); }, { tr: "in" });
shot([6, 1], fly(W, [400, 360, 1.7], 1.8), function (u, d, t) { return pp() + cutS() + labS(150, -24, 400, 250, "طبقات كيراتين", ORANGE, at(u, 1.2, .5), 22); });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.ream(300, 560, 1.35, { n: 22 }) + chip("رزمة ورق", 320, 140, OLIVE, at(u, .2, .3), 26); }, { tr: "fade" });
// 7 · these layers give the nail its strength
shot(7, still(W[0], W[1], W[2]), function (u, d, t) {
  var gl = .5 + .5 * Math.sin(t * 3), P = M(SX, SY, SS, 150, -20);
  var sh = '<path d="M0 -40 L32 -28 L30 8 Q26 34 0 48 Q-26 34 -30 8 L-32 -28 Z" fill="' + TEAL + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M-12 4 L-2 14 L14 -8" stroke="#fbf8f1" stroke-width="5" fill="none"/>';
  return pp() + cutS() + '<ellipse cx="' + f(P[0]) + '" cy="' + f(P[1]) + '" rx="230" ry="34" fill="' + TEAL + '" opacity="' + f(.12 + .1 * gl) + '"/>' + G('translate(140 170) scale(' + f(pop(at(u, .2, 1))) + ')', sh) + chip("صلابة", 260, 170, TEAL, at(u, .4, .3), 24);
}, { tr: "fade" });
// 8 · «طب التركيب بيعمل فيه إيه؟» — the hand with long red nails
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("acrylic") + q(540, 650, at(u, .3, .3)); }, { tr: "fade" });
// 9 · before the fake nail goes on, they file your nail rough so the glue sticks
shot(9, still(320, 470, 1.0), function (u, d, t) { return pp() + tip({ filed: at(u, .4, 1) }, 320, 520, 1.5) + filing(t, 330, 300, 1.25, -6); }, { tr: "fade" });
shot([9, 1], still(320, 470, 1.0), function (u, d, t) {
  var dust = ""; for (var i = 0; i < 30; i++) { var p = (t * .5 + i / 30) % 1; dust += '<circle cx="' + f(230 + Z.rnd(i) * 200) + '" cy="' + f(300 + p * 180) + '" r="' + f(1.5 + Z.rnd(i * 5) * 2.5) + '" fill="#f0d7cf" stroke="#b98580" stroke-width=".6" opacity="' + f(1 - p) + '"/>'; }
  return pp() + tip({ filed: 1 }, 320, 520, 1.5) + filing(t, 330, 300, 1.25, -6) + dust + chip("برد السطح", 500, 140, ORANGE, at(u, .1, .3));
});
shot([9, 2], fly([320, 470, 1.0], [320, 520, 1.5], 1.8), function (u, d, t) { return pp() + tip({ filed: 1 }, 320, 520, 1.5) + label(310, 420, 470, 640, "خشن", ORANGE, at(u, 1.2, .5), 26); });
// 10 · so every time, part of the ream is gone
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutS({ filed: 1, thin: .35 * at(u, .1, 1.2), dust: 1 }) + filing(t, 420, 250, .9, -4) + chip("سطح خشن", 130, 130, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.ream(300, 560, 1.35, { n: 22, lost: Math.min(3, Math.floor(u / .5)) }) + chip("جزء من الرزمة", 320, 140, ORANGE, at(u, 0, .3), 26); }, { tr: "fade" });
// 11 · with every new set: thinner, weaker, peels easily
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.min(3, 1 + Math.floor(u / .55)); return pp() + cutS({ thin: .35 + .5 * at(u, 0, 1.6), filed: .6 }) + chip("×" + n + " تركيبات", 130, 130, MUTE, 1) + gauge(560, 200, 1 - .7 * at(u, 0, 1.6), 1); }, { tr: "fade" });
shot([11, 1], fly(W, [400, 360, 1.6], 1.8), function (u, d, t) { return pp() + cutS({ thin: .85, filed: .6, crack: at(u, .8, .3) > .5 }) + labS(232, -14, 470, 560, "شرخ", RED, at(u, 1.1, .5), 22); });
shot([11, 2], fly([400, 360, 1.6], W, 1.8), function (u, d, t) { return pp() + cutS({ thin: .85, filed: .6, crack: 1 }) + chip("أضعف وأسهل يتقشّر", 400, 650, RED, at(u, .6, .3)) + gauge(560, 200, .3, 1); });
// 12 · not the worst part… the worst is when the fake nail starts lifting
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutA({ thin: .3, acr: at(u, .1, 1) }) + labA(380, -10, 470, 190, "الضفر الصناعي", RED, at(u, .9, .5), 22); }, { tr: "fade" });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutA({ thin: .3 }) + labA(380, -10, 470, 190, "الضفر الصناعي", RED, 1, 22) + labA(150, -24, 200, 640, "ضفرك الحقيقي", PINKL, at(u, .1, .5), 22); });
shot([12, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutA({ thin: .3, lift: .55 * at(u, .1, 1.2) }) + bang(470, 200, at(u, 1.0, .4)); });
// 13 · the link-in-bio hook: the section blurs, a phone comes up in her hand and a finger taps the link
function liftScene() { return cutA({ thin: .3, lift: .55 }); }
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(liftScene(), u, { phase: "in" }); });
// 14 · back to the nails: the gap under the lifted edge
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(liftScene(), u, { phase: "out" }); });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutA({ thin: .3, lift: .55 + .15 * at(u, 0, 1) }); });
shot([14, 2], fly(W, [GAP[0] - 30, GAP[1] + 10, 1.8], 1.8), function (u, d, t) { return pp() + cutA({ thin: .3, lift: .7 }) + labA(200, -44, 230, 230, "فراغ", MUTE, at(u, 1.2, .5), 22); });
shot([14, 3], still(GAP[0] - 30, GAP[1] + 10, 1.8), function (u, d, t) { return pp() + cutA({ thin: .3, lift: .7 }) + labA(200, -44, 230, 230, "فراغ", MUTE, 1, 22); });
// 15 · moisture gets trapped… a home for bacteria and fungi
shot(15, still(GAP[0] - 30, GAP[1] + 10, 1.8), function (u, d, t) { return pp() + cutA({ thin: .3, lift: .7, water: at(u, .1, .4) > .5 }) + labA(260, -50, 470, 230, "رطوبة", BLUE, at(u, .4, .5), 20); });
shot([15, 1], still(GAP[0] - 30, GAP[1] + 10, 1.8), function (u, d, t) { return pp() + cutA({ thin: .3, lift: .7, water: 1, germs: at(u, .1, .3) > .5 }) + labA(260, -50, 470, 230, "رطوبة", BLUE, 1, 20); });
shot([15, 2], fly([GAP[0] - 30, GAP[1] + 10, 1.8], W, 1.8), function (u, d, t) {
  return pp() + cutA({ thin: .3, lift: .7, water: 1, germs: 1, fungi: 1 }) + G("", Z.colony(450, 180, 130, { fungi: 1 }) + Z.line([GAP, [430, 310]], INK, 1.6), at(u, 1.2, .5)) + chip("بكتيريا", 160, 120, GREEN, at(u, 1.5, .3)) + chip("فطريات", 160, 180, PURPLE, at(u, 1.8, .3));
});
// 16 · «طب والشيل؟»
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("acrylic") + q(540, 650, at(u, .1, .3)); }, { tr: "fade" });
// 17 · acetone dries the nail and the skin around it, for a while
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.soak(300, 500, 1.35); }, { tr: "fade" });
shot([17, 1], still(320, 440, 1.0), function (u, d, t) { return pp() + tip({ dry: at(u, 0, 1) }, 320, 470, 1.65) + chip("جفاف", 470, 150, BONEC, at(u, .3, .3)); }, { tr: "fade" });
shot([17, 2], still(320, 440, 1.0), function (u, d, t) { return pp() + tip({ dry: 1 - .8 * at(u, .3, 1.6) }, 320, 470, 1.65) + chip("مؤقت", 470, 150, TEAL, at(u, .1, .3)) + check(360, 150, .6, at(u, .3, .5), TEAL); });
// 18 · pull it off by force and it rips off the top layers of your real nail
shot(18, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, .2, 1.2), tw = M(AX, 480, AS, 290, -40);
  return pp() + Z.fingerCut(AX, 480, AS, { layers: 6, thin: .2, acr: 1 }) + Z.tweezers(lerp(620, tw[0] + 61 * 1.4, k), lerp(160, tw[1] - 18 * 1.4, k), 1.4, 165, { k: k });
}, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.0); return pp() + Z.fingerCut(AX, 480, AS, { layers: 6, thin: .2, acr: 1, peel: .8 * k }) + Z.tweezers(470 + 61 * 1.4, 356 - 18 * 1.4 - 30 * k, 1.4, 165, { k: 1 }); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.fingerCut(AX, 480, AS, { layers: 6, thin: .2, acr: 1, peel: .8 }) + Z.tweezers(470 + 61 * 1.4, 326 - 18 * 1.4, 1.4, 165, { k: 1 }) + label(AX + 150 * AS, 480 - 62 * AS, 200, 170, "طبقات اتقلعت", RED, at(u, .1, .5), 24); });
shot([18, 3], fly(W, [320, 440, 1.5], 1.8), function (u, d, t) { return pp() + Z.fingerCut(AX, 480, AS, { layers: 6, thin: .2, acr: 1, peel: .8 }) + label(AX + 160 * AS, 480 - 22 * AS, 260, 560, "سطح مجروح", PINKL, at(u, 1.0, .5), 20); });
// 19 · like a sticker off a wall: it takes the paint with it
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.sticker(300, 470, 1.05); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.sticker(300, 470, 1.05) + chip("بتاخد الدهان معاها", 400, 690, BLUE, at(u, .1, .3)); });
// 20 · «طب هيرجع زي الأول؟» — the damaged nail
shot(20, still(320, 440, 1.0), function (u, d, t) { return pp() + tip({ damage: 1 }, 320, 440, 1.75) + q(540, 650, at(u, .1, .3)); }, { tr: "fade" });
// 21 · the damaged part, no… the new nail grows from under the skin and pushes the old one forward
shot(21, still(320, 440, 1.0), function (u, d, t) { return pp() + tip({ damage: 1 }, 320, 440, 1.75) + cross(320, 260, 1.4, at(u, .1, .6)); });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutS({ grow: 1 }); }, { tr: "fade" });
shot([21, 2], fly(W, [250, 420, 1.7], 1.8), function (u, d, t) { return pp() + cutS({ grow: 1 }) + labS(-80, 30, 190, 560, "منطقة النمو", "#c0394f", at(u, 1.0, .5), 22); });
shot([21, 3], fly([250, 420, 1.7], W, 1.8), function (u, d, t) { var k = at(u, .3, 1.4); return pp() + cutS({ grow: 1 }) + labS(-80, 30, 110, 610, "منطقة النمو", "#c0394f", 1, 22) + (k > 0 ? Z.arrow([M(SX, SY, SS, 0, -64), M(SX, SY, SS, 40 + 100 * k, -80), M(SX, SY, SS, 60 + 200 * k, -84)], "#c0394f", 6) : ""); });
// 22 · four to six months until the whole nail is replaced
shot(22, still(W[0], W[1], W[2]), function (u, d, t) {
  var g = at(u, .2, d + 1.5), bar = '<rect x="120" y="680" width="400" height="22" rx="11" fill="#e8dfcb" stroke="' + INK + '" stroke-width="2"/><rect x="120" y="680" width="' + f(400 * g) + '" height="22" rx="11" fill="' + TEAL + '"/>';
  return pp() + cutS({ grow: 1 }) + Z.arrow([M(SX, SY, SS, 0, -64), M(SX, SY, SS, 140, -80), M(SX, SY, SS, 260, -84)], "#c0394f", 6) + G('translate(470 150) scale(' + f(pop(at(u, .1, 1))) + ')', '<rect x="-110" y="-46" width="220" height="92" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/>' + N("4–6", -30, 18, 54, ORANGE) + T("شهور", 62, 14, 26, INK, 800)) + bar;
});
// 23 · the myth: the nail needs to breathe… no, it's fed by the blood
function o2(k, crossed) { k = pop(k); if (k <= 0) return ""; return G('translate(470 160) scale(' + f(k) + ')', '<circle r="56" fill="#dbe9f2" stroke="' + INK + '" stroke-width="2.4"/><text x="0" y="14" text-anchor="middle" style="font:800 40px \'Noto Sans\';fill:' + BLUE + '">O<tspan font-size="22" dy="8">2</tspan></text>'); }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutS(); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { var b = (t * .6) % 1; return pp() + cutS() + o2(at(u, .1, 1)) + '<circle cx="' + f(400 - 40 * b) + '" cy="' + f(250 + 50 * b) + '" r="8" fill="#dbe9f2" stroke="' + BLUE + '" stroke-width="1.5" opacity="' + f(1 - b) + '"/>' + chip("يتنفّس؟", 470, 250, BLUE, at(u, .3, .3)); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + cutS() + o2(1) + cross(470, 160, 1.3, at(u, 0, .5)); });
shot([23, 3], fly(W, [300, 420, 1.5], 1.8), function (u, d, t) { return pp() + cutS({ blood: 1 }) + o2(1) + cross(470, 160, 1.3, 1); });
shot([23, 4], still(300, 420, 1.5), function (u, d, t) { return pp() + cutS({ blood: 1 }) + labS(60, 32, 300, 560, "الدم", "#c0394f", at(u, .1, .5), 24); });
// 24 · bottom line: rest between sets, no over-filing, never pull it off
function tipsRow(n, u) { var s = "", L = [["cal", "راحة بين التركيب", TEAL], ["file", "متبرديش زيادة", "#c97a86"], ["force", "متشدّيهوش بالعافية", RED]];
  for (var i = 0; i < n; i++) { var k = i === n - 1 ? at(u, 0, .4) : 1; s += G('translate(' + (120 + i * 200) + ' 130) scale(' + f(.95 * pop(k)) + ')', Z.tipIcon(0, 0, L[i][0], L[i][1], L[i][2])); } return s; }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("natural", 320, 590, 1.05); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("natural", 320, 590, 1.05) + tipsRow(1, u); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("natural", 320, 590, 1.05) + tipsRow(2, u); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hand("natural", 320, 590, 1.05) + tipsRow(3, u) + chip("ضفر سليم", 470, 310, GREEN, at(u, .6, .3)) + check(360, 310, .6, at(u, .8, .5), GREEN); });
// 25 · the weirdest: a green spot under the fake nail is a bacteria colony
var CLEAR = "rgba(236,170,175,.55)";
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tip({ acr: 1, len: 140, acrCol: CLEAR, green: at(u, .3, .3) > .5 }, 320, 600, 1.25); }, { tr: "fade" });
shot([25, 1], fly(W, [320, 520, 1.5], 1.8), function (u, d, t) { return pp() + tip({ acr: 1, len: 140, acrCol: CLEAR, green: 1 }, 320, 600, 1.25) + label(330, 515, 470, 640, "بقعة خضرا", GREEN, at(u, 1.0, .5), 22); });
shot([25, 2], fly([320, 520, 1.5], W, 1.8), function (u, d, t) { return pp() + tip({ acr: 1, len: 140, acrCol: CLEAR, green: 1 }, 210, 590, 1.2) + chip("مش صبغة", 470, 420, MUTE, at(u, .6, .3)) + cross(470, 420, .9, at(u, .9, .5)); });
shot([25, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tip({ acr: 1, len: 140, acrCol: CLEAR, green: 1 }, 210, 590, 1.2) + G("", Z.colony(470, 220, 130) + Z.line([[226, 540], [380, 320]], INK, 1.6), at(u, 0, .4)) + chip("بكتيريا", 470, 420, GREEN, at(u, .4, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the hand with long red acrylic nails. line 1: the same, a gentle turn. line 2: after removal, thin and peeling
  var s = Z.DEFS;
  if (li < 2) s += Z.handBack(304, 380, 1.3, { nails: "acrylic", ring: 1 });
  else s += Z.handBack(200, 430, .95, { nails: "damaged", ring: 1 }) + '<circle cx="430" cy="230" r="140" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="inP"><circle cx="430" cy="230" r="137"/></clipPath><g clip-path="url(#inP)">' + Z.tipTop(430, 300, 1.05, { damage: 1 }) + '</g>';
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.tipTop(90, 168, .42, { acr: 1, len: 120 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.fingerCut(250, 140, .62, { layers: 6, thin: .3, acr: 1, lift: .55, water: 1, germs: 1 }) +
    callout("1", 300, 175, ease(u / .3)) + callout("2", 250, 90, ease(u / .3 - .5)) + callout("3", 440, 95, ease(u / .3 - 1)) + callout("4", 190, 175, ease(u / .3 - 1.5));
};
