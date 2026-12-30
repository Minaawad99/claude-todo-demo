window.CHUNKS = [[0.0, 0.2857, 0.6667], [0.0, 0.2857, 0.6286], [0.0, 0.6], [0.0, 0.4194], [0.0], [0.0, 0.2543, 0.6617], [0.0, 0.4015], [0.0, 0.3462, 0.5906, 0.8187], [0.0, 0.4874, 0.7172], [0.0, 0.3075, 0.6205], [0.0, 0.241, 0.704], [0.0, 0.6643], [0.0, 0.3986, 0.8217], [0.0, 0.6475], [0.0, 0.3559], [0.0, 0.1619, 0.4095, 0.7562], [0.0, 0.5596], [0.0, 0.3923, 0.6785], [0.0, 0.1915, 0.3738, 0.4494, 0.7145], [0.0, 0.5924], [0.0, 0.1687, 0.3183, 0.5565, 0.7565], [0.0, 0.2447, 0.4895, 0.8354], [0.0], [0.0, 0.6304]];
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

// «المراية والصورة» — shots. Drawings: draw.js (MS.*), the measured face ../../_templates/people/face3d, approved on ../review-drawings.jpg.
// Sources: ../refs/SOURCES.md. Camera: dead still, then an eased fly onto the part being talked about. People: the person kit + measured movements.
var M = MS, W = [320, 393, 1], Q = { RED: "#c3203a", OL: "#5e653a", BLUE: "#4a6f8a", OR: "#bd552f", TEAL: "#3f7f78", GR: "#6d6a64", INK: "#2a2016" };
(function () { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = KH.DEFS + M.DEFS; document.body.insertBefore(s, document.body.firstChild); })();
// the drawings carry their own shading, and a head has thousands of hairs: the automatic edge filter is skipped
autoShade = function () { };

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK = 0→1 from there
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return inside(c, 320 / c[2], 393 / c[2]); }; }
function inside(c, hw, hh) { return [clamp((c[0] - hw) / Math.max(1e-6, 640 - 2 * hw)) * Math.max(0, 640 - 2 * hw) + Math.min(hw, 320), clamp((c[1] - hh) / Math.max(1e-6, 786 - 2 * hh)) * Math.max(0, 786 - 2 * hh) + Math.min(hh, 393), c[2]]; }   // never past the drawing's edge
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" text-anchor="middle" style="font:800 ' + sz + "px 'Noto Sans Arabic';direction:rtl;fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", bx(0, 0, sz, txt, col, txt.length * sz * .6 + 32)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 28, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), ex = lerp(px, ax, a), ey = lerp(py, ly, a), d = "M" + f(px) + " " + f(py) + " L" + f(ex) + " " + f(ey);
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/>' + M.E(px, py, 5, 5, "#2a2016", 0, ' stroke="#fff" stroke-width="1.6"') + op(b, bx(lx, ly, sz, txt, col, w)); }
function mark(x, y, s, k, d, col) { k = pop(k); return k <= 0 ? "" : M.at(x, y, s * k, M.L(d, "#fff", 18) + M.L(d, col, 11)); }
function xmark(x, y, s, k) { return mark(x, y, s, k, "M-20 -20 L20 20 M20 -20 L-20 20", Q.RED); }
function tick(x, y, s, k) { return mark(x, y, s, k, "M-20 2 L-6 18 L24 -20", Q.OL); }
function dash(d, c, w, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var id = "ds" + (++CLIPN); return '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="-50" y="-50" width="740" height="900"><path d="' + d + '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + (1 - k).toFixed(3) + '" stroke="#fff" stroke-width="22" fill="none"/></mask><g mask="url(#' + id + ')"><path d="' + d + '" stroke="#fbf8f1" stroke-width="' + ((w || 3) + 3) + '" fill="none" opacity=".7"/><path d="' + d + '" stroke="' + (c || Q.OR) + '" stroke-width="' + (w || 3) + '" stroke-dasharray="11 8" stroke-dashoffset="' + f(-window.__t * 14) + '" fill="none"/></g>'; }
function ring(x, y, r, k) { k = pop(k); if (k <= 0) return ""; r = (r + 2 * Math.sin(window.__t * 4)) * k; return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="#fff" stroke-width="7"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="' + Q.OR + '" stroke-width="4"/>'; }
function dimK(a, y, b, txt, col, k) { k = clamp(k); return k <= 0 ? "" : op(k * 2, M.dim(a, y, lerp(a, b, ease(.25 + .75 * k)), y, txt, col)); }

// ── faces and people ──
function eyesNow() { var p = window.__t % 3.4; return p < .16 ? Math.abs(p - .08) / .08 : 1; }
function wob() { return 2 * Math.sin(window.__t * 2); }
function SMILE(k) { return { mix: [["warm", 128 + wob(), k == null ? 1 : k]] }; }
function GRIN() { return { mix: [["talk", 77 + .75 * wob(), 1]] }; }
function CALM() { return { mix: [["calm", 19 + .6 * wob(), 1]] }; }
function SAD(k) { k = k == null ? 1 : k; return { mix: [["calm", 19 + .6 * wob(), 1]], frown: .75 * k, brow: -.12 * k }; }
function TALK(t) { return { clip: "talk", t: t % 9.8 }; }
function FOTO(a, b) { var q = Object.assign({ asym: 1, mole: true, eyes: 1 }, a, b || {}); if (q.mix) q.mix = q.mix.map(function (m) { return [m[0], Math.round(m[1] - (m[0] === "calm" ? .6 : 1) * wob()), m[2]]; }); return q; }   // a printed photo: nothing in it moves
function FA(a, b) { return Object.assign({ asym: 1, mole: true, eyes: eyesNow() }, a, b || {}); }
function hang(i) { return i ? { rel: [14, 130], rot: 88 } : { rel: [-14, 130], rot: 92 }; }
function sideMan(nx, ny, k, dir, hd, o) { var q = Object.assign({ x: 0, y: 0, s: k, line: Math.max(.35, .8 / Math.sqrt(k)), outfit: { base: "casual", colors: M.SHIRT }, breath: .5 + .5 * Math.sin(window.__t * 1.6), arms: [{ sh: 3, el: 10, hand: "relaxed" }, { sh: -3, el: 10, hand: "relaxed" }] }, o || {}); q.hd = Object.assign({ asym: 1, eyes: eyesNow() }, CALM(), hd || {}); var r = PERSON.side(q), J = r.joints.head; return M.G("translate(" + f(nx) + " " + f(ny) + ") scale(" + dir + " 1) translate(" + f(-J[0] - 27.5 * k) + " " + f(-J[1] - 14 * k) + ")", r.svg); }
function pt(r, p) { var J = r.joints.head; return [J[0] + p[0] * r.k, J[1] + p[1] * r.k]; }
var tiles0 = null; function wall() { return tiles0 || (tiles0 = M.tiles(0, 0, 640, 786, 66, 34)); }
var BROWN = { shirt: { shirt: "#c9713f", shirtD: "#8f451f" }, col: { hair: "#4a2e1c" } }, GREEN = { shirt: { shirt: "#5e7a4a", shirtD: "#3d5530" }, col: { hair: "#241a14" } };
function clockF(x, y, s) { var tk = "", t = window.__t; for (var i = 0; i < 60; i++) { var a = i * Math.PI / 30, r0 = i % 5 ? 41 : 36; tk += "M" + f(Math.sin(a) * r0) + " " + f(-Math.cos(a) * r0) + "L" + f(Math.sin(a) * 45) + " " + f(-Math.cos(a) * 45); } var sa = Math.floor(t) * Math.PI / 30 + 2 + .105 * ease((t % 1) / .15); return M.at(x, y, s, M.E(4, 6, 56, 56, "#1c140c", 0, ' opacity=".3" filter="url(#msB5)"') + M.E(0, 0, 56, 56, "#8f5f36", 2.4) + M.E(0, 0, 56, 56, "url(#khv)") + M.E(0, 0, 48, 48, "#fbf8f1", 1.8) + M.L(tk, M.INK, 1.6) + M.L("M0 4 L-20 -16", M.INK, 5.5) + M.L("M0 6 L10 -34", M.INK, 3.6) + M.L("M" + f(-10 * Math.sin(sa)) + " " + f(10 * Math.cos(sa)) + "L" + f(38 * Math.sin(sa)) + " " + f(-38 * Math.cos(sa)), "#c3203a", 1.8) + M.E(0, 0, 4, 4, "#c3203a", 1.2) + M.L("M-34 -24 Q-24 -38 -8 -41", "#fff", 4, .8)); }

// ── drawings used more than once (the approved panels) ──
function hookScene(hd) { return wall() + M.mirror({ x: 168, y: 78, w: 452, h: 520, inner: M.him(428, 288, 14.4, FA(GRIN(), Object.assign({ mirror: true, yaw: 13 + 2.5 * Math.sin(window.__t * .9), look: [.12, .05] }, hd || {}))).svg }) + M.lamp(214, 26, 356) + M.counter(644, 160) + M.at(604, 690, .92, M.plant()) + M.at(322, 668, .84, M.diffuser()) + M.at(404, 668, .9, M.pump()) + M.basin(386, 704, 210, 90) + M.at(500, 716, .82, M.tap()) + M.at(268, 742, .95, M.cup()) + M.behind(76, 318, 21.5, {}); }
function twoScene() { return M.tiles(0, 0, 640, 786, 66, 34, { a: "#c9bd9d", b: "#ddd2b6", grout: "#efe7d3" }) + M.mirror({ x: 32, y: 150, w: 256, h: 580, inner: M.him(160, 368, 11.4, FA(GRIN(), { mirror: true })).svg }) + clockF(320, 72, 1.05) + M.at(476, 440, 1, M.phone(276, 584, M.selfieBg(-140, -292, 280, 584) + M.him(0, -66, 11, FA(SAD(), { cam: 24, yaw: -4 })).svg + M.camUI(276, 584))); }
function selfieScene(t) { var p = MOCAP.pose("selfieTake", t, ["relaxed", "fist"]), up = sm(1.2, 2, t) * (1 - sm(5.9, 6.5, t)), r = M.him(176, 250, 7.4, FA(SMILE(), { yaw: 26 * up, pitch: 14 * (1 - up), look: [.5 * up, .3 * (1 - up)] }), Object.assign(p, { head: Object.assign(p.head, { turn: 0 }) })), w = r.joints.wr[1], e = r.joints.el[1], a = Math.atan2(w[1] - e[1], w[0] - e[0]), hx = w[0] + Math.cos(a) * 34, hy = w[1] + Math.sin(a) * 34;
  return M.selfieBg(0, 0, 640, 786) + r.svg + M.G("translate(" + f(hx) + " " + f(hy - 26) + ") rotate(" + f(a * 57.3 + 96) + ")", M.phoneBack(66, 134) + [0, 1, 2, 3].map(function (i) { var y = 2 + i * 14.5, l = [30, 35, 34, 28][i]; return M.R(36 - l, y, l + 4, 13.5, "#e0a681", 6.7, 1.8) + M.R(37 - l, y + 2, 9, 9, "#f4d3c4", 4, 0, ' stroke="#b8704f" stroke-width="1"') + M.L("M" + (36 - l * .4) + " " + (y + 3) + "v7", "#9a5638", 1.2, .8); }).join("")); }
function held(cx, inner) { var h = PERSON.handHold({ x0: cx - 155, y0: 60, x1: cx + 155, y1: 690 }, 1.15, { sleeve: M.SHIRT.shirt }); return h.back + M.at(cx, 375, 1, M.phone(310, 630, inner)) + h.front; }
function bigNose(hd) { return M.selfieBg(-160, -315, 320, 630) + M.him(0, -70, 13.5, FOTO(CALM(), Object.assign({ cam: 17 }, hd || {}))).svg; }
function deleteScene(u) { var tp = sm(.12, .34, u) - sm(.42, .6, u), gone = sm(.42, .8, u); return M.selfieBg(0, 0, 640, 786) + M.him(150, 200, 10.5, FA(SAD(), { yaw: 22, look: [.7, .55], pitch: 6 })).svg + held(417, M.R(-160, -315, 320, 630, "#15181f") + op(1 - gone, M.G("translate(" + f(100 * gone) + " " + f(270 * gone) + ") scale(" + f((1 - .8 * gone) * 100) / 100 + ")", bigNose({ eyes: .72 }))) + M.galUI(310, 630, 1 + .15 * tp)) + PERSON.handTap([520 + 26 * (1 - tp), 640 + 26 * (1 - tp)], -2.35, .72, { sleeve: M.SHIRT.shirt }); }
function talkScene(t) { return M.selfieBg(0, 0, 640, 786) + M.him(300, 236, 9.6, FA(TALK(t), { yaw: 5 * Math.sin(t * .8) })).svg; }

// ── 4–5 · what does the mirror do? it flips him; the mole on his right cheek stays on the right ──
sc(4, flies(W, [[4, 0, .1, 1.5, [330, 330, 1.3]], [5, 1, .3, 1.6, [366, 370, 1.42]], [5, 2, 0, 1.4, W]]), function (u, t) {
  var k = KK(5, 0, 0, .7), c = Math.cos(k * Math.PI), mir = k > .5, r = M.him(330, 330, 17, FA(CALM(), { mirror: mir })), m = pt(r, r.face.mole), e = KK(5, 1, .2, .3), sx = Math.max(.02, Math.abs(c));
  return wall() + M.mirror({ x: 54, y: 70, w: 532, h: 640, inner: k > 0 && k < 1 ? M.G("translate(330 0) scale(" + sx.toFixed(3) + " 1) translate(-330 0)", r.svg) : r.svg }) +
    op(KK(5, 0, 0, .3) * (1 - KK(5, 1, -.1, .3)), M.arrow(250, 118, 180, 118, Q.BLUE, 7) + M.arrow(410, 118, 480, 118, Q.BLUE, 7) + chip(330, 118, "معكوس", Q.BLUE)) +
    ring(m[0], m[1], 17, KK(5, 1, .2, .5) ) + lab(m[0] + 15, m[1] - 9, 500, 252, "الحسنة", Q.OR, KK(5, 1, .4, .5)) + chip(480, 672, "اليمين", Q.OR, KK(5, 2, .35, .4)) + chip(160, 672, "الشمال", Q.GR, KK(5, 2, .5, .4)); });
// ── 6 · whoever faces him sees it on their left ──
sc(6, flies([300, 330, 1.18], [[6, 1, -.1, 1.4, W]]), function (u, t) { var r = M.him(300, 262, 15, FA(SMILE(.8))), m = pt(r, r.face.mole);
  return M.selfieBg(0, 0, 640, 786) + r.svg + ring(m[0], m[1], 16, 1) + lab(m[0] - 14, m[1] - 8, 100, 196, "الحسنة", Q.OR, 1) + M.G("translate(0 " + f(330 * (1 - ease(u / .7))) + ")", M.behind(516, 548, 13.5, Object.assign({ yaw: 192 }, BROWN))) + dash("M452 520 L" + f(m[0] + 22) + " " + f(m[1] + 18), Q.OR, 3.4, KK(6, 1, .1, .6)) + chip(112, 736, "شماله هو", Q.OR, KK(6, 1, .5, .4)); });
// ── 7 · no two halves are the same ──
sc(7, flies(W, [[7, 1, -.1, 1.3, [362, 190, 1.42]], [7, 3, -.15, 1.3, [360, 480, 1.42]]]), function (u, t) { var r = M.him(318, 316, 20.5, FA(SMILE(), { asym: 1.9 })), q = function (i) { return pt(r, r.face.at(i)); }, a = q(105), b = q(334), c = q(61), d = q(291), k1 = KK(7, 1, .15, .4), k3 = KK(7, 3, .2, .4);
  return r.svg + dash("M318 40 V650", Q.BLUE, 3.4, ease((u - .15) / .8)) + draw("M" + f(a[0] - 50) + " " + f(a[1] - 5) + "h90", k1, Q.OR, 4) + draw("M" + f(b[0] - 40) + " " + f(b[1] - 5) + "h90", k1, Q.OR, 4) + op(KK(7, 1, .4, .3), M.arrow(b[0] + 62, a[1] + 4, b[0] + 62, b[1] - 4, Q.OR, 5)) + lab(b[0] + 20, b[1] - 8, 494, 152, "حاجب أعلى", Q.OR, KK(7, 1, .3, .5)) + lab(244, 112, 254, 44, "الشعر على جنب", Q.BLUE, KK(7, 2, .1, .5)) + draw("M" + f(c[0]) + " " + f(c[1]) + "L" + f(d[0]) + " " + f(d[1]), k3, Q.OR, 3.6) + lab(d[0] + 4, d[1], 460, 690, "ضحكة مايلة سِنّة", Q.OR, KK(7, 3, .35, .5)); });
// ── 8 · the flipped copy, every day since he was a child; the brain likes it ──
sc(8, flies([320, 470, 1.12], [[8, 2, -.2, 1.4, [320, 250, 1.4]]]), function (u, t) { return wall() + [116, 320, 524].map(function (x, i) { var y0 = 330, k = ease((u - .1 - i * .45) / .45), inner;
    if (i === 0) inner = M.G("translate(" + x + " 548) scale(1 .98) translate(" + -x + " -548)", M.him(x, 548, 6.6, FA(SMILE(), { mirror: true, beard: 0, child: 1 })).svg.split(M.SHIRT.shirt).join("#d8a03f").split(M.SHIRT.shirtD).join("#a87420")); else inner = M.him(x, i === 1 ? 486 : 470, i === 1 ? 7 : 7.9, FA(SMILE(), { mirror: true, beard: i === 1 ? 0 : .8 })).svg;
    return op(k, M.mirror({ x: x - 84, y: y0, w: 168, h: 380, fr: 11, back: M.room(x - 84, y0, 168, 380), inner: inner })); }).join("") + op((u - .5) / .3, M.arrow(122, 288, 296, 290, Q.OR, 5)) + op((u - .95) / .3, M.arrow(344, 290, 512, 290, Q.OR, 5)) +
    op(KK(8, 2, -.35, .4), M.R(212, 36, 216, 196, "#eee5d0", 16, 2.4) + M.brain(320, 146, 1.45 + .025 * Math.sin(t * 3)) + M.heart(388, 82, Math.max(.01, pop(KK(8, 2, .35, .5))) * (1.1 + .12 * Math.sin(t * 6)))); });
// ── 9 · the photo turns it back; like your own voice on a recording ──
sc(9, flies([330, 300, 1.16], [[9, 2, -.3, 1.3, W]]), function (u, t) { var k = KK(9, 0, .35, .6), c = Math.max(.02, Math.abs(Math.cos(k * Math.PI))), bad = KK(9, 1, 0, .4), up = KK(9, 2, -.1, .55), w = "";
  for (var i = 0; i < 46; i++) { var a = 6 + 44 * Math.abs(Math.sin(i * .47 + t * 3) * Math.sin(i * .13 + 1)) * (.5 + .5 * M.rnd(i)); w += "M" + f(-176 + i * 7.8) + " " + f(-a) + "V" + f(a); }
  return M.selfieBg(0, 0, 640, 786) + M.him(196, 236, 11.6, FA({ mix: [["calm", 19 + .6 * wob(), 1]], frown: .6 * bad, brow: .1 * bad }, { yaw: 20, look: [.75, .25] })).svg + M.print(366, 70, 236, 300, M.G("translate(118 0) scale(" + c.toFixed(3) + " 1) translate(-118 0)", M.him(118, 122, 9.6, FOTO(SMILE(.7), { mirror: k < .5 })).svg), 5, "الصورة") + (bad > 0 ? chip(330, 116, "؟!", Q.RED, bad, 30) : "") +
    (up > 0 ? M.at(384, 610 + 330 * (1 - up), 1, M.G("rotate(90)", M.phone(236, 456, "")) + M.R(-196, -96, 392, 192, "#15181f", 18) + M.L(w, "#e8894f", 4) + M.L("M22 -70 V70", "#fff", 2.4) + M.E(22, -72, 5, 5, "#fff") + M.txt(0, -72, 20, "صوتك في تسجيل", "#fbf8f1").replace('x="0"', 'x="-92"')) : ""); });
// ── 10 · the study: seven of ten chose the flipped photo, their friends the normal one ──
var CROWD = [["casual", "#5a7f9a"], ["woman", "#c56f7b"], ["office", "#e8e4da"], ["womanHijab", "#8a9a6a"], ["casual", "#b98a3a"], ["womanCasual", "#6a8fb0"], ["home", "#7a6a9a"], ["casual", "#8a4a3a"], ["womanHijab", "#b0785a"], ["home", "#4f7a6a"]];
function bust(x, y, i, s) { var q = CROWD[i], bl = (window.__t + i * .7) % 3.1, o = { x: x, y: 0, s: s, line: .8, outfit: { base: q[0], colors: { shirt: q[1], hair: ["#2a211b", "#4a2e1c", "#3a2a20"][i % 3] } }, face: { mouth: "smile", eyes: bl < .14 ? .1 : 1, stubble: i % 4 === 0, glasses: i === 2, beard: i === 6 }, arms: [hang(0), hang(1)] }, J = PERSON.front(o).joints.head; o.y = y - J[1]; return PERSON.front(o).svg; }
sc(10, flies([320, 250, 1.3], [[10, 1, -.3, 1.4, W]]), function (u, t) { var g = "", i, x; for (i = 0; i < 10; i++) { x = 38 + i * 57; var on = i < 7, kt = KK(10, 1, .25 + i * .12, .3), ka = KK(10, 0, .3 + i * .06, .3); g += op(ka, M.clip(M.box(x - 26, 424, 52, 112, 6), M.R(x - 26, 424, 52, 112, on && kt > 0 ? M.mix("#d8d2c2", "#e9b48c", kt) : "#d8d2c2", 6) + M.G("", bust(x, 470, i, .82), on ? "" : ' opacity="' + (1 - .65 * KK(10, 1, 1.1, .4)).toFixed(2) + '"')) + M.R(x - 26, 424, 52, 112, "none", 6, 2)) + (on ? tick(x, 548, .5, kt) : ""); }
  for (i = 0; i < 5; i++) { x = 164 + i * 78; g += op(KK(10, 2, -.1 + i * .07, .3), M.clip(M.box(x - 35, 632, 70, 118, 6), M.R(x - 35, 632, 70, 118, "#b9cdd8", 6) + bust(x, 682, 9 - i, .92)) + M.R(x - 35, 632, 70, 118, "none", 6, 2)); }
  var k2 = KK(10, 2, .35, .5), p2 = "M516 690H612V400"; return M.print(56, 44, 218, 262, M.him(109, 112, 8.6, FOTO(SMILE(), { mirror: true })).svg, -2, "المعكوسة") + M.print(366, 44, 218, 262, M.him(109, 112, 8.6, FOTO(SMILE())).svg, 2, "العادية") + chip(320, 398, "صاحب الصورة", Q.OR, KK(10, 0, .3, .4), 22) + g + op(KK(10, 1, .8, .3), M.arrow(140, 404, 160, 356 + 4 * Math.sin(t * 5), Q.OR, 7)) + chip(320, 604, "وصحابهم", Q.BLUE, KK(10, 2, -.05, .4), 22) + draw(p2, k2, M.INK, 11) + draw(p2, k2, Q.BLUE, 7) + op(KK(10, 2, .8, .2), M.arrow(612, 420, 596, 362 + 4 * Math.sin(t * 5), Q.BLUE, 7)); });
// ── 11 · why does the nose grow in a selfie? the phone comes in from far to near ──
sc(11, still(320, 393, 1), function (u, t) { var k = ease((u - .1) / 1.7), r = M.him(320, 300, 24, FA(CALM(), { cam: 1 / lerp(1 / 200, 1 / 15, k), look: [0, .1] })), a = pt(r, r.face.P(-2.4, 3.6, 2.6)), b = pt(r, r.face.P(2.4, 3.6, 2.6)), e = clamp((k - .3) / .4), l = 60 + 18 * k + 5 * Math.sin(t * 5);
  return M.selfieBg(0, 0, 640, 786) + r.svg + op(e, M.arrow(a[0] - 4, a[1], a[0] - l, a[1], Q.OR, 8) + M.arrow(b[0] + 4, b[1], b[0] + l, b[1], Q.OR, 8)) + M.shutter(26, 60, 588, 660, "#fbf8f1"); });
// ── 12 · 30 cm to the nose, 42 to the ear ──
sc(12, flies([300, 340, 1.12], [[12, 1, 0, 1.4, [330, 360, 1.04]]]), function (u, t) { var k = 3.7, s = k * 2.75, nx = 408, ny = 326, lens = nx - 30 * s, ear = nx + 12.2 * s, ry = ny - 14, k1 = KK(12, 1, 0, .5), k2 = KK(12, 2, -.05, .5), px = lens - 9 - 150 * (1 - ease(u / .7));
  return sideMan(nx, ny, k, -1, { look: [0, 0] }) + op(k1, M.P("M" + lens + " " + ry + "L" + (nx + 4) + " " + (ny - 24) + "L" + (nx + 4) + " " + (ny + 18) + "Z", "#e8894f", 0, ' opacity=".35"')) + draw("M" + lens + " " + ry + "L" + nx + " " + ny, k1, Q.OR, 4) + dash("M" + lens + " " + ry + "L" + (ear - 6) + " " + (ny - 30), Q.BLUE, 3.4, k2) + M.at(px, ry + 58, 1, M.phoneSide(168)) + dimK(lens, 440, nx, "30 سم", Q.OR, ease((u - .6) / .5)) + dimK(lens, 520, ear, "42 سم", Q.BLUE, k2) + dash("M" + nx + " " + (ny + 16) + "V432", Q.OR, 2, ease((u - .6) / .4)) + dash("M" + f(ear) + " " + (ny + 24) + "V512", Q.BLUE, 2, k2) + lab(nx + 4, ny - 4, 300, 214, "المناخير", Q.OR, KK(12, 1, .1, .5)) + lab(ear, ny - 20, 544, 150, "الودن", Q.BLUE, KK(12, 2, 0, .5)); });
// ── 13 · the palm held out to the lens ──
sc(13, flies(W, [[13, 1, -.2, 1.5, [285, 350, 1.12]]]), function (u, t) { var d = Math.max(.8, CS(13, 1) - CS(13)), k = .5 + .5 * ease((u - .15) / d) + .012 * Math.sin(t * 2.4); return M.selfieBg(0, 0, 640, 786) + M.him(410, 262, 13.4, FA(CALM()), { arms: [{ hide: true }, hang(1)] }).svg + M.palm(206, 340 + 470 * (1 - k), 1.78 * k); });
// ── 14 · the same face from 30 cm and from a metre and a half ──
function noseCard(x, cam, txt, col, kc) { var r = M.him(142, 262, 14.2, FOTO(CALM(), { cam: cam })), a = pt(r, r.face.P(-2.2, 3.8, 2.3)), b = pt(r, r.face.P(2.2, 3.8, 2.3)), ax = x + a[0], bx = x + b[0], y = 90 + a[1]; return M.print(x, 90, 284, 480, r.svg, 0) + dash("M" + f(ax) + " " + f(y + 6) + "V654", col, 2.6) + dash("M" + f(bx) + " " + f(y + 6) + "V654", col, 2.6) + M.L("M" + f(ax) + " 660H" + f(bx), "#fbf8f1", 12) + M.L("M" + f(ax) + " 660H" + f(bx) + "M" + f(ax) + " 648v24M" + f(bx) + " 648v24", col, 6) + chip(x + 142, 52, txt, col, kc, 22); }
sc(14, flies(W, [[14, 1, .1, 1.5, [320, 520, 1.2]]]), function (u, t) { var k = ease((u - .5) / 1.3); return noseCard(24, 1 / lerp(1 / 140, 1 / 20, k), "الكاميرا على 30 سم", Q.OR, u / .4) + noseCard(332, 140, "على متر ونص", Q.BLUE, (u - .2) / .4) + chip(166, 714, "أعرض " + Math.round(30 * KK(14, 1, .5, .9)) + "٪", Q.OR, KK(14, 1, .4, .4)) + chip(474, 714, "العرض الحقيقي", Q.BLUE, KK(14, 1, .2, .4), 22); });
// ── 15 · the mirror doubles the distance ──
sc(15, flies([230, 300, 1.25], [[15, 1, .1, 1.5, W]]), function (u, t) { var k = 1.5, cm = k * 400 / 170, d = 50 * cm, y = 250, g = KK(15, 2, -.1, .6);
  return M.R(328, 0, 312, 786, "#c7d6d6", 0, 0, ' opacity="' + (.5 * g).toFixed(2) + '"') + M.tiles(312, 0, 16, 786, 16, 34) + sideMan(320 - d, y, k, 1, { mole: false }) + (g > 0 ? M.G("translate(" + f(-60 * (1 - g)) + " 0)", sideMan(320 + d, y, k, -1, { mole: false }), ' opacity="' + (.5 * g).toFixed(2) + '"') : "") + M.R(311, 96, 12, 460, "url(#msW)", 3, 2) + M.R(306, 104, 7, 444, "#dff0f2", 1, 1.6) + dash("M" + (320 - d) + " " + (y - 22) + "H312", Q.OR, 3, KK(15, 1, .1, .5)) + dash("M312 " + (y - 22) + "H" + (320 + d), Q.OR, 3, g) +
    dimK(320 - d, 330, 312, "50 سم", Q.OR, KK(15, 1, .3, .5)) + dimK(326, 330, 320 + d, "50 سم", Q.BLUE, KK(15, 2, .3, .5)) + dimK(320 - d, 420, 320 + d, "متر كامل", Q.RED, KK(15, 2, .8, .6)) + chip(320, 62, "المراية", Q.TEAL, (u - .2) / .4) + chip(500, 742, "صورتك جوه المراية", Q.BLUE, KK(15, 2, .4, .4), 22) + chip(90, 742, "إنت", Q.OR, (u - .4) / .4); });
sc([15, 3], flies([330, 340, 1.25], []), function (u, t) { return wall() + M.mirror({ x: 54, y: 70, w: 532, h: 640, inner: M.him(330, 330, 17, FA(SMILE(ease(u / .8)), { mirror: true, cam: 100, yaw: 4 * Math.sin(t * 1.2) })).svg }) + tick(520, 170, 1.7, (u - .4) / .4); });
// ── 16 · he moves and fixes his angle (a real person fixing his hair) ──
sc(16, flies(W, [[16, 1, -.1, 1.6, [290, 300, 1.4]]]), function (u, t) { var c = Math.min(8.2, u), p = MOCAP.pose("fixHair", c, ["relaxed", "relaxed"]), R4 = MOCAP.pose("fixHair", 4.6, []).arms[1].rot; p.arms[0] = hang(0);
  var r = M.him(276, 262, 9.4, FA(SMILE(.5), { mirror: true, yaw: -14 + 10 * Math.sin(c * 1.6), look: [.2, 0] }), Object.assign(p, { head: Object.assign(p.head, { turn: 0 }) }), function (o) { o.arms[1] = Object.assign({}, o.arms[1], { front: true }); var J = PERSON.front(o).joints, a = J.wr[1], to = [J.head[0] + 24 * o.s, J.head[1] - 15 * o.s], dx = to[0] - a[0], dy = to[1] - a[1], q = Math.max(0, 1 - 9 * o.s / Math.max(Math.hypot(dx, dy), 1e-3)); o.arms[1] = Object.assign({}, o.arms[1], { rel: null, to: [to[0] + 6 * o.s * Math.sin(c * 2.6) - dx * (1 - q), to[1] + 3 * o.s * Math.cos(c * 2.6) - dy * (1 - q) * .5], rot: R4 + (o.arms[1].rot - R4) * .22 }); });
  return wall() + M.mirror({ x: 60, y: 82, w: 520, h: 640, inner: r.svg }) + M.lamp(150, 28, 340); });
// ── 17 · a photo stops the face at one instant, maybe in the middle of a blink ──
sc(17, flies([320, 330, 1.1], []), function (u, t) { var z = CS(17, 1) + .12, left = Math.max(0, z - t), fz = left <= 0, fl = fz ? 1 - clamp((t - z) / .4) : 0, r = M.him(320, 270, 14.6, FA(TALK(4.67 - left + 9.8), { eyes: left < .08 ? .38 : left < .16 ? .7 : 1, roll: 4 }));
  return M.selfieBg(0, 0, 640, 786) + (fz ? '<g style="filter:saturate(.55)">' + r.svg + "</g>" : r.svg) + M.shutter(70, 60 , 500, 620, "#fbf8f1") + (fl > 0 ? M.R(-100, -100, 840, 990, "#fff", 0, 0, ' opacity="' + fl.toFixed(2) + '"') : "") + M.at(320, 640, 1.5 * Math.max(.01, pop(clamp((t - z - .1) / .4))), M.R(-26, -20, 52, 40, Q.RED, 8, 2) + M.R(-12, -11, 8, 22, "#fff") + M.R(4, -11, 8, 22, "#fff")); });
sc([17, 2], flies([320, 230, 1.35], [[17, 2, .5, 1.3, W]]), function (u, t) { var g = M.R(-60, 34, 760, 176, "#1b1d22", 0, 2), sh = -26 * (1 - ease(u / .6)); for (var i = -1; i < 17; i++) g += M.R(8 + i * 41 + sh, 42, 20, 14, "#eee5d0", 3) + M.R(8 + i * 41 + sh, 188, 20, 14, "#eee5d0", 3);
  [[60, 1], [66, .8], [70, .38], [74, .9]].forEach(function (q, i) { var x = 14 + i * 156 + sh; g += M.clip(M.box(x, 64, 146, 116, 3), M.selfieBg(x, 64, 146, 116) + FACE.head(FA({ mix: [["talk", q[0], 1]] }, { x: x + 73, y: 116, s: 5.1, eyes: q[1], neck: true })).svg) + (i === 2 ? op((u - .3) / .2, M.R(x - 3, 61, 152, 122, "none", 4, 0, ' stroke="#e8894f" stroke-width="7"')) : ""); });
  var k = ease((u - .5) / .6); return g + op(k, M.arrow(400, 214, 360, 262 + 4 * Math.sin(t * 5), Q.OR, 7) + M.G("translate(320 " + f(476 - 200 * (1 - k)) + ") scale(" + (.5 + .5 * k).toFixed(3) + ") translate(-320 -476)", M.print(150, 276, 340, 400, M.him(170, 168, 14.6, FA({ mix: [["talk", 70, 1]] }, { eyes: .38, roll: 4 })).svg, -2 + .8 * Math.sin(t * 1.5)) + M.shutter(170, 296, 300, 360, "#fbf8f1"))); });
// ── 18 · the myth: the selfie is the real you? no: people see you from farther, talking and laughing ──
sc(18, flies(W, [[18, 1, -.2, 1.4, [320, 330, 1.18]]]), function (u, t) { return M.selfieBg(0, 0, 640, 786) + M.G("translate(0 " + f(500 * (1 - ease(u / .6))) + ")", held(320, bigNose()) + chip(320, 560, "شكلك الحقيقي؟", Q.BLUE, KK(18, 1, .2, .4))) + xmark(320, 330, 5.2, KK(18, 2, -.02, .3)); });
function friends(t) { return talkScene(t) + M.behind(96, 520, 13, Object.assign({ yaw: 150 }, BROWN)) + M.behind(590, 540, 13, Object.assign({ yaw: 214 }, GREEN)); }
sc([18, 3], flies(W, [[18, 4, -.2, 1.5, [300, 280, 1.42]]]), function (u, t) { return friends(t) + tick(300, 60, 1.3, (u - .5) / .4) + op(0, ""); });
// ── 19–20 · the link in the bio, then back ──
sc(19, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(friends(t), u, { phase: "in", sleeve: M.SHIRT.shirt }); });
sc(20, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(friends(t), u, { phase: "out", sleeve: M.SHIRT.shirt }); });
// ── 20 · a metre and a half away, zoom in, a few shots while talking ──
sc([20, 1], flies([330, 500, 1.25], [[20, 2, .3, 1.5, W]]), function (u, t) { var k = .98, cm = k * 400 / 170, fl = 738, nx = 96 + 150 * cm, hyO = { x: 0, y: 0, s: k, outfit: { base: "casual", colors: M.SHIRT } }, hy = PERSON.sideHipY(hyO, fl), J = PERSON.side(hyO).joints.head, ny = hy + J[1] + 14 * k, h = (fl - ny + 10) / .93 - 44 / .93, z = KK(20, 3, .1, .9), far = ease((u - .2) / 1.0), tx = lerp(170, 0, far);
  return M.selfieBg(0, 0, 640, 786) + M.R(0, 716, 640, 70, "#b48a5c", 0, 2) + M.L("M0 734H640M0 756H640M90 716v18M240 734v22M420 716v18M560 734v22M150 756v30M350 756v30", "#7a5632", 1.8, .8) + M.G("", M.P("M" + f(92 + tx) + " " + f(ny - 6) + "L" + (nx + 6) + " " + f(ny - lerp(150, 34, z)) + "V" + f(ny + lerp(150, 26, z)) + "Z", "#7fb0cf", 0, ' opacity=".3"')) + sideMan(nx, ny, k, -1, Object.assign(TALK(t), { mole: false }), { legs: [{ hip: 2, knee: 3 }, { hip: -3, knee: 2 }] }) + M.at(82 + tx, fl, 1, M.tripod(h)) + dimK(90, 650, nx, "متر ونص", Q.BLUE, KK(20, 2, .3, .6)) +
    M.at(160, 300, Math.max(.01, pop(clamp((t - CS(20, 3)) / .4))) * (1 + .06 * Math.sin(t * 4)), M.E(0, 0, 30, 30, "#e9f3f7", 5) + M.L("M22 22L48 48", M.INK, 12) + M.L("M22 22L48 48", "#8b929e", 7) + M.L("M-12 0H12M0 -12V12", Q.OR, 5)) +
    [["talk", 77], ["warm", 130], ["talk", 100]].map(function (m, i) { var a = KK(20, 4, .05 + i * .32, .35); return a > 0 ? op(a * 2, M.G("translate(" + f((i * 200 - 290) * -.4 * (1 - a)) + " " + f(170 * (1 - a)) + ")", M.print(36 + i * 200, 40, 150, 168, M.him(75, 76, 6.6, Object.assign({ asym: 1, mole: true }, { mix: [[m[0], m[1], 1]] }, { cam: 150, eyes: 1 })).svg, [-4, 1, 4][i]))) : ""; }).join("") + tick(570, 226, 1.1, KK(20, 4, 1.15, .4)); });
// ── 21 · trace your face on the steamed glass: half its size, near or far ──
sc(21, flies(W, [[21, 1, -.2, 1.6, [376, 330, 1.32]]]), function (u, t) { var X = 372, Y = 330, s = 9, r = M.him(X, Y, s, FA(CALM(), { mirror: true })), q = function (i) { return pt(r, r.face.at(i)); }, ov = [234, 93, 132, 58, 172, 136, 150, 176, 152, 400, 379, 365, 397, 288, 361, 323, 454].map(q), top = [[X + 7.6 * s, Y - 4 * s], [X + 6.6 * s, Y - 9.4 * s], [X + 3 * s, Y - 12.6 * s], [X - 1 * s, Y - 12.9 * s], [X - 5 * s, Y - 11.4 * s], [X - 7.4 * s, Y - 7 * s], [X - 7.5 * s, Y - 2 * s]], all = top.concat(ov[0][0] < ov[16][0] ? ov : ov.slice().reverse()); all.push(top[0]);
  var e = (all.length - 1) * sm(CS(21) + .5, CS(21, 2) - .1, t), n = Math.floor(e), part = all.slice(0, n + 1), nx = all[Math.min(all.length - 1, n + 1)], tip = [lerp(all[n][0], nx[0], e - n), lerp(all[n][1], nx[1], e - n)]; part.push([tip[0] + .1, tip[1] + .1]); var d = part.length > 2 ? M.CR(part, false) : "M" + f(part[0][0]) + " " + f(part[0][1]) + "L" + f(tip[0] + .2) + " " + f(tip[1]), fg = M.fog(130, 70, 470, 560, 3), run = "", away = 260 * KK(21, 2, .1, .7), i;
  for (i = 3; i < n; i += 5) run += "M" + f(all[i][0] + 6) + " " + f(all[i][1] + 6) + "v" + f(Math.min(1, (e - i) / 5) * (14 + 26 * M.rnd(i)));
  return wall() + M.mirror({ x: 130, y: 70, w: 470, h: 560, inner: M.G("", r.svg, ' filter="url(#msB9)"') + fg.back + fg.top + '<mask id="fogm" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="786"><path d="' + d + '" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></mask><g mask="url(#fogm)">' + M.room(130, 70, 470, 560) + r.svg + "</g>" + '<path d="' + d + '" fill="none" stroke="#5d757a" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" opacity=".35" style="mix-blend-mode:multiply"/>' + M.L(run, "#6f8a90", 4, .7) + M.L(run, "#fff", 1.4, .8) }) +
    M.G("translate(" + f(away) + " " + f(away) + ")", PERSON.handTap(tip, -2.35, .62, { sleeve: M.SHIRT.shirt })) + M.behind(70, 640, 18, { yaw: 150 }) + op(KK(21, 2, .1, .4), M.dim(X - 106, Y - 12.9 * s, X - 106, Y + 11.8 * s, "نص وشك", Q.OR)); });
sc([21, 3], still(320, 393, 1), function (u, t) { return [[30, 190, "قريب"], [68, 560, "بعيد"]].map(function (q, i) { var k = 1.12, cm = k * 400 / 170, d = q[0] * cm, y = q[1], mx = 320, e = [mx - d - 3.6 * cm, y - 7.5 * cm], hT = y - 17 * cm, hB = y + 9.4 * cm, gx = mx + d + 8 * cm, f0 = (mx - e[0]) / (gx - e[0]), a = e[1] + (hT - e[1]) * f0, b = e[1] + (hB - e[1]) * f0, kk = ease((u - i * .45) / .4);
    return op(kk, M.clip(M.box(0, y - 150, 640, 300), sideMan(mx - d, y, k, 1, { mole: false }) + M.R(mx, y - 150, 320, 300, "#c7d6d6", 0, 0, ' opacity=".55"') + M.G("", sideMan(mx + d, y, k, -1, { mole: false }), ' opacity=".5"')) + M.R(mx - 5, y - 140, 11, 286, "url(#msW)", 3, 2) + M.P("M" + f(e[0]) + " " + f(e[1]) + "L" + f(gx) + " " + f(hT) + "V" + f(hB) + "Z", "#e8894f", 0, ' opacity=".2"') + M.L("M" + f(e[0]) + " " + f(e[1]) + "L" + f(gx) + " " + f(hT) + "M" + f(e[0]) + " " + f(e[1]) + "L" + f(gx) + " " + f(hB), Q.OR, 2.6) + M.R(mx - 11, a, 15, b - a, Q.RED, 3, 2) + M.L("M" + f(gx + 14) + " " + f(hT) + "V" + f(hB) + "m-8 0h16M" + f(gx + 6) + " " + f(hT) + "h16", Q.BLUE, 4) + chip(74, y - 118, q[2], Q.INK) + lab(mx - 6, (a + b) / 2, i ? 236 : 420, y + 116, "نص الوش", Q.RED, (u - .25 - i * .45) / .4)); }).join("") + M.L("M20 372H620", "#2a2016", 1.6, .5); });

// ── the opening card, the stopwatch and the summary card ──
// HW(line, word): when the narrator reaches that word of a hook line
function HW(l, w) { var tx = LN[l].text, i = Math.max(0, tx.indexOf(w)); return LN[l].start + (LN[l].end - LN[l].start) * i / tx.length; }
function cardIn(cx, cy, z, s) { var c = inside([cx, cy, z], 304 / .95 / z, 330 / .95 / z); cx = c[0]; cy = c[1]; return G("translate(304 330) scale(" + (.95 * z).toFixed(4) + ") translate(" + f(-cx) + " " + f(-cy) + ")", s); }
SCENE.intro = function (svg, t, li) { window.__t = t; CLIPN = 0; var b = LN[1].start - .12, c = LN[2].start - .12, d = HW(2, "تاخد") - .12, e = HW(2, "تمسحه") - .25, s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)" data-flat="1">', X = .3;
  function lay(a, z, fn) { if (t < a || t > z + X) return ""; return op(a <= 0 ? 1 : (t - a) / X, fn(t - a)); }
  var z0 = ease((t - .9) / 1.7), z1 = ease((t - b - .7) / 1.6);
  s += lay(-1, b, function () { return cardIn(lerp(320, 400, z0), lerp(393, 330, z0), Math.pow(1.42, z0), hookScene()); }) +
    lay(b, c, function () { return cardIn(lerp(320, 470, z1), lerp(420, 380, z1), 1 + .3 * z1, twoScene()); }) +
    lay(c, d, function (u) { return cardIn(420, 330, 1.5, hookScene({ yaw: 13 + 8 * Math.sin(u * 2.2) })); }) +
    lay(d, e, function (u) { return cardIn(320, 330, 1.06, selfieScene(1.45 + u * 1.5)); }) +
    lay(e, 1e9, function (u) { return cardIn(326, 402, 1, deleteScene(u)); });
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; CLIPN = 0; var a = M.him(91, 104, 6.2, FA(SMILE(), { mirror: true })).svg, b = M.him(91, 104, 6.2, FA(SAD(), { cam: 16 })).svg, x = 91 + 60 * Math.cos(Math.min(1, u / 1.3) * Math.PI) * (u < 1.3 ? 1 : 0) + (u >= 1.3 ? 0 : 0); if (u >= 1.3) x = lerp(31, 91, ease((u - 1.3) / .5));
  return '<g data-flat="1">' + M.R(10, 30, 164, 170, "#95aea6") + M.clip(M.box(10, 30, 164, 170), M.tiles(10, 30, 164, 170, 40, 22) + a) + M.clip(M.box(x, 30, 174 - x, 170), M.selfieBg(0, 30, 182, 170) + b) + M.L("M" + f(x) + " 30V200", "#fbf8f1", 5) + "</g>"; };
SCENE.outro = function (svg, u, t) { window.__t = t; CLIPN = 0; var c = function (x, inner, w) { return M.G("translate(" + x + " 24)", M.R(5, 7, w, 232, "#1c140c", 6, 0, ' opacity=".25" filter="url(#msB5)"') + inner); };
  return '<g data-flat="1">' + M.R(0, 0, 600, 280, "#efe4cb") + M.mirror({ x: 26, y: 24, w: 160, h: 228, fr: 11, back: M.room(26, 24, 160, 228), inner: M.him(106, 116, 7.2, FA(GRIN(), { mirror: true })).svg }) + M.print(224, 26, 156, 200, M.him(78, 86, 7.2, FOTO(SMILE(), { cam: 150 })).svg, 1) + M.at(494, 140, 1, M.phone(136, 252, M.selfieBg(-70, -126, 140, 252) + M.him(0, -20, 6.4, FOTO(SAD(), { cam: 16 })).svg)) + callout("1", 34, 40, ease(u / .3)) + callout("2", 226, 40, ease(u / .3 - .6)) + callout("3", 432, 40, ease(u / .3 - 1.2)) + "</g>"; };
