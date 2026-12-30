window.CHUNKS = [[0.0, 0.2426, 0.7134], [0.0, 0.6471], [0.0, 0.5373], [0.0, 0.4839], [0.0, 0.2207, 0.3397, 0.5017, 0.6847, 0.8511], [0.0], [0.0, 0.3774, 0.7723], [0.0, 0.2865, 0.5885], [0.0, 0.3012, 0.6739], [0.0, 0.4792, 0.7014], [0.0], [0.0, 0.4074], [0.0, 0.3732], [0.0], [0.0, 0.498], [0.0, 0.5891], [0.0, 0.5758], [0.0, 0.2843, 0.4929, 0.7473], [0.0, 0.2748, 0.7994], [0.0], [0.0, 0.5053], [0.0, 0.2668, 0.4239, 0.4741, 0.6013, 0.9168], [0.0, 0.6873], [0.0, 0.2053, 0.4248, 0.5919, 0.7613], [0.0, 0.4762, 0.735], [0.0, 0.5526], [0.0, 0.6304]];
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

// ── «العيد اللي ليه تاريخين» — shots. Drawings: church.js, things.js (XM.*, from real photos, ../refs/SOURCES.md), approved on
// ../review-drawings.jpg. Camera: dead still, then an eased fly onto the part being talked about. People: person kit + measured movements.
var Z = KH, X = XM, W = [320, 393, 1], Q = { RED: "#b3202a", BLUE: "#1d4f80", OR: "#bd552f", BR: "#7a5233", GR: "#2f6a3a", INK: "#2a2016" };
window.SMOKE = "../../cairo-smog/sketch/smoke/";
(function () { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS + SM.DEFS + X.DEFS + X.DEFS2; document.body.insertBefore(s, document.body.firstChild);
  window.addEventListener("load", function () { var r = window.renderAt; window.renderAt = function (t) { r(t); ["introArt", "bumperArt"].forEach(function (id) { var e = document.getElementById(id), q = getComputedStyle(e); if (q.visibility === "hidden" || !e.getClientRects().length || t > CS(4) + 1) e.innerHTML = ""; }); return Promise.all([].map.call(document.querySelectorAll("image"), function (e) { return e.decode ? e.decode().catch(function () { }) : 0; })).then(function () { return new Promise(function (ok) { requestAnimationFrame(function () { requestAnimationFrame(ok); }); }); }); }; }); })();
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };   // the drawings carry their own shading

function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function tr(x, y, s, inner) { return G("translate(" + f(x) + " " + f(y) + ") scale(" + (+s).toFixed(4) + ")", inner); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/>' + X.T(x, y + sz * .3, sz, txt, "#fbf8f1"); }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 26; return tr(x, y, k, bx(0, 0, sz, txt, col, txt.replace(/\u200e/g, "").length * sz * .6 + 34)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 23; var w = txt.length * sz * .62 + 28, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), d = "M" + f(px) + " " + f(py) + " L" + f(lerp(px, ax, a)) + " " + f(lerp(py, ly, a));
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/>' + SM.E(px, py, 5, 5, "#2a2016", 0, ' stroke="#fff" stroke-width="1.6"') + op(b, bx(lx, ly, sz, txt, col, w)); }
function xmark(x, y, s, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : tr(x, y, s * k, '<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#c3203a" stroke-width="10" stroke-linecap="round"/>'); }
function big(x, y, sz, txt, col, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : tr(x, y, k, X.T(0, sz * .36, sz, txt, col, { x: ' stroke="#2a2016" stroke-width="' + f(sz * .06) + '" paint-order="stroke"' })); }
function ring(x, y, rx, ry, k) { return k <= 0 ? "" : X.ring(x, y, rx, ry, k * 1.05); }
function all(c) { return SM.R(-700, -700, 2040, 2200, c, 0); }
function room(c) { return all(c) + SM.R(-260, -300, 1160, 886, "url(#khv)", 0, ' opacity=".45"') + SM.R(-700, 584, 2040, 14, "#8a5a32", 2) + SM.R(-700, 598, 2040, 700, "#a8713c", 2) + [630, 676, 736, 806].map(function (y) { return SM.L(-700, y, 1340, y, "#5a3214", 2); }).join(""); }

// ── the calendar pages ──
var TM25 = ["5:16", "6:49", "11:55", "2:43", "5:01", "6:24"], TM7 = ["5:20", "6:52", "12:01", "2:51", "5:10", "6:33"];
var P25 = { wd: "الجمعة", en: "Friday|25 December", d: 25, m: "ديسمبر", y: 2026, cop: "16 كيهك", hij: "16 رجب", foot: "عيد الميلاد · الكاثوليك", times: TM25 },
  P7 = { wd: "الخميس", en: "Thursday|7 January", d: 7, m: "يناير", y: 2027, cop: "29 كيهك", hij: "29 رجب", foot: "عيد الميلاد المجيد", col: Q.BLUE, times: TM7 },
  P8 = { wd: "السبت", en: "Saturday|8 January", d: 8, m: "يناير", y: 2101, cop: "29 كيهك", hij: "1817 للشهداء", foot: "عيد الميلاد المجيد", col: Q.OR, times: TM7 };
function pg(x, y, s, p, rot) { return G("translate(" + f(x) + " " + f(y) + ") scale(" + (+s).toFixed(4) + ") rotate(" + (+(rot || 0)).toFixed(2) + ")", SM.cache("pg" + [p.d, p.m, p.y, p.wd].join("_"), function () { return X.page(0, 0, 1, p); })); }
function sway(i, a) { return (a || 1.2) * Math.sin(window.__t * 1.5 + (i || 0)); }
var picA = '<g transform="translate(-196 -190) scale(.31)">' + X.ourlady({}) + "</g>", picB = '<g transform="translate(-196 -204) scale(.31)">' + X.nativity() + "</g>";
function padA(x, y, s) { return tr(x, y, s, SM.cache("padA", function () { return X.pad(0, 0, 1, Object.assign({ pic: picA }, P25)); })); }
function padB(x, y, s) { return tr(x, y, s, SM.cache("padB", function () { return X.pad(0, 0, 1, Object.assign({ pic: picB, board: "#23466b" }, P7)); })); }
function crib(cx, cy, r, id) { return '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath>' + SM.E(cx + 6, cy + 9, r + 3, r + 3, "#1a130c", 0, ' opacity=".25" filter="url(#khsoft)"') + '<g clip-path="url(#' + id + ')">' + tr(cx - 660 * r / 412, cy - 485 * r / 412, r / 412, X.crib()) + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2a2016" stroke-width="4"/>'; }
function arw(x0, y0, x1, y1, c, b, k) { k = clamp(k); if (k <= 0) return ""; var mx = (x0 + x1) / 2, my = (y0 + y1) / 2 - (b || 0), a = Math.atan2(y1 - my, x1 - mx) * 57.3; return draw("M" + x0 + " " + y0 + " Q" + mx + " " + my + " " + x1 + " " + y1, k, c, 7) + op((k - .8) * 5, G("translate(" + x1 + " " + y1 + ") rotate(" + f(a) + ")", '<path d="M10 0 L-16 -14 L-10 0 L-16 14Z" fill="' + c + '" stroke="' + c + '" stroke-width="3" stroke-linejoin="round"/>')); }

// ── 4–5 · the rule: one feast, but each church counts it on its own calendar ──
sc(4, flies([190, 260, 1.36], [[4, 0, 1.1, 1.5, [450, 260, 1.36]], [4, 3, -.2, 1.4, [320, 420, 1]], [5, 0, -.2, 1.3, [320, 300, 1.32]]]), function (u, t) { var c = KK(4, 3, 0, .5), qk = KK(5, 0, .05, .5);
  return room("#dcc9a0") + tr(0, 0, 1, padA(170, 180, .74) + padB(470, 180, .74)) + ring(170, 320, 86, 54, KK(4, 4, .1, .6)) + ring(470, 320, 86, 54, KK(4, 5, .1, .6)) + op(c, crib(320, 664, 104 * lerp(.6, 1, pop(c)), "c4")) + arw(228, 640, 150, 544, "#c3203a", 16, KK(4, 4, 0, .7)) + arw(412, 640, 490, 544, "#c3203a", 16, KK(4, 4, .5, .7)) + (qk > 0 ? big(320, 296 + 6 * Math.sin(t * 3), 170, "؟", "#f2c230", qk) : ""); });

// ── 6 · the Earth goes round the Sun: 365 days and 6 hours, minus 11 minutes ──
function stars() { return SM.cache("stars", function () { var s = "", i; for (i = 0; i < 190; i++) s += SM.E(-300 + Z.rnd(i * 7) * 1240, -300 + Z.rnd(i * 13 + 5) * 1400, 1 + Z.rnd(i) * 1.6, 1 + Z.rnd(i) * 1.6, "#fff", 0, ' opacity="' + (.3 + Z.rnd(i * 3) * .6).toFixed(2) + '"'); return s; }); }
sc(6, flies(W, [[6, 2, -.15, 1.4, [506, 420, 1.62]]]), function (u, t) { var a0 = .36, g0 = .62, k = clamp((t - CS(6)) / (CS(6, 2) + .25 - CS(6))), a = a0 + g0 + (6.2832 - g0) * (k < 1 ? k * (1.12 - .12 * k) : 1), RX = 236, RY = 128, ex = 320 + Math.cos(a) * RX, ey = 350 + Math.sin(a) * RY, bk = Math.sin(a) < 0, pt = function (q) { return f(320 + Math.cos(q) * RX) + " " + f(350 + Math.sin(q) * RY); }, i, d = "", m = KK(6, 2, .1, .5);
  for (i = 0; i <= 80; i++) d += (i ? "L" : "M") + pt(a0 + g0 + (a - a0 - g0) * i / 80);
  var e = X.earth(ex, ey, 56 + 14 * Math.sin(a), 30 - t * 60, 20), g = "M"; for (i = 0; i <= 10; i++) g += (i ? "L" : "") + pt(a0 + g0 * i / 10);
  return all("#101a30") + stars() + '<ellipse cx="320" cy="350" rx="236" ry="128" fill="none" stroke="#cdd8e6" stroke-width="2.4" stroke-dasharray="3 9" opacity=".7"/><path d="' + d + '" fill="none" stroke="#8fc0e6" stroke-width="5" stroke-linecap="round"/>' + op(m, '<path d="' + g + '" fill="none" stroke="#ff9a4a" stroke-width="' + f(9 + 2 * Math.sin(t * 6)) + '" stroke-linecap="round"/>') + (bk ? e : "") + SM.sun(320, 350, 62) + (bk ? "" : e) + op(m, lab(320 + Math.cos(a0 + .5) * RX, 350 + Math.sin(a0 + .5) * RY, 420, 560, "11 دقيقة", Q.OR, KK(6, 2, .15, .5), 22)) +
    chip(320, 596, count(365, clamp((t - CS(6)) / 1.7)) + " يوم", Q.BLUE, KK(6, 0, .3) * (1 - KK(6, 2, -.15, .3)), 32) + chip(320, 664, "و6 ساعات", Q.BLUE, KK(6, 1, .9) * (1 - KK(6, 2, -.15, .3)), 26); });

// ── 7 · Caesar's calendar ignored them ──
function romanBoard() { return SM.cache("rb", function () { return X.wood([[-130, 0], [130, -4], [134, 470], [-128, 474]], "#8a5a32", 4) + SM.R(-110, 24, 220, 424, "#efe4c4", 2.4) + X.T(0, 66, 30, "IVLIVS", "#7a1a1c", { f: "Cinzel','Noto Serif", w: 700 }) + SM.L(-94, 82, 94, 82, "#2a2016", 2) + ["KAL", "V · NON", "NONAE", "VI · ID", "IDVS", "XVII · KAL", "V · KAL"].map(function (q, i) { return X.T(0, 124 + i * 46, 25, q, "#2a2016", { f: "Cinzel','Noto Serif", w: 700 }); }).join(""); }); }
sc(7, flies([486, 330, 1.42], [[7, 1, -.15, 1.3, [236, 310, 1.36]], [7, 2, -.1, 1.3, [330, 420, 1.04]]]), function (u, t) { var o = KK(7, 2, 1.1, .8);
  return all("#cdb98e") + SM.R(-700, 640, 2040, 700, "#8d7a5a", 2) + tr(-30, 30, .39, X.caesar()) + '<g clip-path="url(#cz)"><path d="M' + f(-200 + (t * 170) % 900) + ' 20 l90 0 l-170 700 l-90 0Z" fill="#fff" opacity=".1"/></g><clipPath id="cz"><rect x="50" y="60" width="330" height="560"/></clipPath>' + tr(486, 150, .8, romanBoard()) + chip(486, 606, "365 يوم و6 ساعات", Q.BR, KK(7, 2, -.1), 22) + op(1 - o, G("translate(" + f(486 + 90 * o) + " " + f(692 + 120 * o * o) + ") rotate(" + f(38 * o) + ")", chip(0, 0, "11 دقيقة", Q.OR, KK(7, 2, .1), 24))) + xmark(486, 692, 1.5, KK(7, 2, .7, .3) * (1 - KK(7, 2, 1.45, .3))); });

// ── 8 · the Coptic calendar, Tuba and Amshir ──
var MON = ["توت", "بابه", "هاتور", "كيهك", "طوبة", "أمشير", "برمهات", "برمودة", "بشنس", "بؤونة", "أبيب", "مسرى", "نسيء"];
sc(8, flies(W, [[8, 1, -.1, 1.4, [372, 300, 1.2]], [8, 2, .05, 1.3, W]]), function (u, t) { var hk = KK(8, 1, .1, .35), p = PERSON.front(Object.assign({ x: 210, y: 500, s: 1.62, outfit: "saidi", breath: .5, face: { eyes: .8, brows: "worried", mouth: "neutral" } }, MOCAP.pose("rubArmsCold", (1.2 + u) % 7, ["relaxed", "relaxed"])));
  return X.nile(330) + SM.R(-10, 560, 660, 240, "#a98a5a", 2) + SM.E(210, 752, 120, 14, "#1a130c", 0, ' opacity=".3" filter="url(#khsoft)"') + p.svg + G("translate(430 70)", SM.R(6, 8, 190, 640, "#1a130c", 0, ' opacity=".25" filter="url(#khsoft)"') + SM.R(0, 0, 190, 640, "#fbf5e2", 2.6) + SM.R(0, 0, 190, 52, Q.BLUE, 2) + X.T(95, 36, 25, "السنة القبطية", "#fff") + MON.map(function (m, i) { var h = i === 4 || i === 5; return (h ? op(hk, SM.R(4, 58 + i * 44, 182, 42, "#bd552f", 1.6)) : "") + X.T(95, 88 + i * 44, 25, m, h && hk > .5 ? "#fff" : "#2a2016") + (i < 12 ? SM.L(12, 101 + i * 44, 178, 101 + i * 44, "#c9bb96", 1.2) : ""); }).join("")) + chip(212, 116, "365 يوم و6 ساعات", Q.BR, KK(8, 2, .3), 24); });

// ── 9 · like a clock that loses a second a day, until the train is gone ──
sc(9, flies([320, 330, 1], [[9, 0, .5, 1.6, [372, 250, 1.2]]]), function (u, t) { var n = Math.floor(u / .32);
  return room("#c9b083") + X.wclock(300, 250, 1.45, 7, 20 + u * 1.2, 20 + n * 6) + chip(552, 150, "\u200e−1\u200e ثانية", Q.OR, KK(9, 0, 1), 26) + chip(552, 214, "كل يوم", Q.INK, KK(9, 0, 1.45), 22); });
sc([9, 2], flies(W, [[9, 2, .5, 1.2, [300, 440, 1.16]]]), function (u, t) { var v = 90 * u + 150 * u * u, p = Object.assign({ x: 210, y: 0, s: 1.24, outfit: { base: "casual" }, face: { eyes: 1, brows: "worried", mouth: "open" } }, MOCAP.pose("run", (.2 + u) % 3, ["fist", "fist"])); p.lean += 6; p.y = PERSON.sideHipY(p, 716) - 8 - 4 * Math.abs(Math.sin(u * 8.6)); var bs = u * 170;
  return SM.R(-10, -10, 660, 570, "url(#xmSkyM)", 0) + X.train(-560 + v, 560, .9, { n: 2, roll: v * 3 }) + X.rails(560, 640) + SM.R(-10, 610, 660, 190, "#b5aa94", 2.4) + SM.R(-10, 610, 660, 16, "#e3b93a", 2) + [0, 1, 2, 3, 4, 5].map(function (i) { var x = ((i * 150 - bs) % 900 + 900) % 900 - 100; return SM.L(x, 628, x - 50, 790, "#8a806c", 1.6); }).join("") + SM.E(214, 722, 100, 10, "#1a130c", 0, ' opacity=".35" filter="url(#khsoft)"') + PERSON.side(p).svg + SM.R(520, -10, 34, 630, "#4a5a62", 2.4) + SM.R(524, -10, 8, 630, "#8fa3ac", 0) + SM.R(-10, -10, 660, 44, "#3a474e", 2.4) + SM.R(-10, 26, 660, 10, "#e3b93a", 1.6) + X.wclock(536, 190, .74, 7, 20, (t * 1) % 60); });

// ── 10–11 · eleven minutes a year fill a whole day in 128 years ──
sc(10, flies([330, 210, 1.7], [[11, 0, -.1, 1.3, W]]), function (u, t) { var k = lerp(.0077, 1, sm(CS(11) + .1, CS(11, 1) + .75, t)), y = Math.max(1, Math.round(k * 128));
  return X.dial(320, 330, 232, k) + op(KK(10, 0, .3) * (1 - KK(11, 0, -.2, .3)), lab(326, 152, 420, 120, "11 دقيقة", Q.OR, 1, 17)) + op(KK(11, 0, 0), big(320, 640, 74, y + " سنة", "#8fc0e6", 1)) + chip(320, 728, "= يوم كامل", Q.OR, KK(11, 1, .6), 30); });

// ── 12 · by 1582 the gap was ten days ──
function desk() { return SM.cache("desk", function () { var s = SM.R(-10, -10, 660, 810, "#7a5432", 0), i; for (i = 0; i < 7; i++) s += SM.L(-10, i * 116, 650, i * 116 + 3, "#3f2812", 3) + [22, 48, 74, 96].map(function (q, j) { return '<path d="M-10 ' + (i * 116 + q) + " Q" + (120 + j * 90) + " " + (i * 116 + q + (j % 2 ? 12 : -10)) + " 340 " + (i * 116 + q) + " T650 " + (i * 116 + q + 4) + '" stroke="' + (j % 2 ? "#a87a4c" : "#5a3a1c") + '" stroke-width="2" fill="none" opacity=".55"/>'; }).join(""); return s; }); }
sc(12, flies(W, [[12, 1, .3, 1.4, [320, 420, 1.03]]]), function (u, t) { var s = desk(), i, n = 0; for (i = 0; i < 10; i++) { var k = ease((t - CS(12) - .15 - i * .19) / .4); if (k > .5) n = i + 1; if (k > 0) s += op(k * 3, pg(76 + (i % 5) * 122, 70 + Math.floor(i / 5) * 200 + (i % 2) * 8 - 260 * (1 - k), .42 * lerp(1.5, 1, k), { wd: "أكتوبر", d: 5 + i, m: "1582", old: 1, col: "#7a1a1c" }, (Z.rnd(i * 7) - .5) * 9 + 30 * (1 - k) + sway(i, .8))); } return s + (n ? big(320, 594, 128 * (1 + .03 * Math.sin(t * 5)), String(n), "#f2c230", 1) : "") + big(320, 696, 46, "أيام فرق", "#fff8ea", KK(12, 1, .2)); });

// ── 13–14 · Pope Gregory takes the ten days off at once ──
sc(13, flies([420, 250, 1.3], [[14, 0, -.1, 1.4, [270, 310, 1.22]], [14, 1, -.25, .9, W]]), function (u, t) { var c = CS(14, 1), q0 = t < c ? lerp(.3, 1.25, clamp((t - CS(13)) / (c - CS(13)))) : Math.min(3.5, 1.25 + (t - c) * 1.1), q = MOCAP.pose("openCurtain", q0, ["pinch", "pinch"]), k = sm(.25, 1.45, t - c), s, i;
  var p = PERSON.front({ x: 216, y: 470, s: 1.5, outfit: "pope", age: "old", breath: .5, face: { eyes: .9, brows: "neutral", mouth: "neutral", beard: "full", look: [.5, .1] }, head: q.head, arms: [{}, q.arms[1]] });
  s = all("#2a261c") + X.curtain() + X.chair(216, 500, 1.1) + pg(486, 96, .74, { wd: "Venerdì", d: 15, m: "Ottobre", y: "1582", old: 1, col: "#7a1a1c" });
  for (i = 0; i < 10; i++) { var v = Math.max(0, k * 1.7 - i * .07), z = v * v; s += pg(486 + (v * 44 - 12 + i) * (i % 2 ? 1 : -1), 96 + z * (300 + i * 14) - i * .6, .74 - v * .14, { wd: "Ottobre", d: 14 - i, m: "1582", old: 1, col: "#7a1a1c" }, (i % 2 ? 1 : -1) * v * (18 + i * 5)); }
  return s + p.svg + lab(196, 184, 130, 110, "جريجوريوس", Q.RED, KK(14, 0, .2, .5) * (1 - KK(14, 1, .3, .3)), 22) + chip(486, 60, "\u200e−10\u200e أيام", Q.OR, KK(14, 1, .75), 30); });

// ── 15 · asleep on Thursday the 4th, awake on Friday the 15th ──
sc(15, flies([320, 340, 1.22], [[15, 1, -.2, 1.2, W]]), function (u, t) { var c = CS(15, 1), up = sm(-.15, .55, t - c), q = MOCAP.pose("yawnStretch", up > 0 ? Math.min(5.3, 1.5 + (t - c)) : 0, ["fist", "fist"]), br = Math.sin(t * 1.9) * 2;
  if (up < 1) { q.arms = q.arms.map(function (a) { return up > .35 ? a : {}; }); q.head = Object.assign({}, q.head, { tilt: lerp(12, (q.head && q.head.tilt) || 0, up) }); }
  var p = PERSON.front(Object.assign({ x: 320, s: 1.36, outfit: { base: "home", colors: { shirt: "#efe6cf", shirtD: "#c9bb98", hair: "#4a2f1c" } }, breath: .6, face: { eyes: up < .6 ? 0 : t - c > 2.4 ? .8 : .2, brows: up < .6 ? "neutral" : "raised", mouth: "neutral" } }, q, { y: lerp(652, 520, up) + br * (1 - up) })), bl = lerp(-34, 0, up);
  return all("#c9b083") + SM.R(-700, 640, 2040, 700, "#7a5a3a", 2) + tr(16, 60, .65, X.bed("back")) + '<path d="M150 470 Q180 440 240 446 H400 Q470 440 492 470 L486 520 H154Z" fill="#f7f1e2" stroke="#2a2016" stroke-width="2.4"/><path d="M236 474 Q320 456 404 474" stroke="#b9ab8c" stroke-width="3" fill="none"/><clipPath id="bdc"><rect x="0" y="0" width="640" height="600"/></clipPath><g clip-path="url(#bdc)">' + p.svg + "</g>" +
    '<path d="M112 520 Q190 ' + f(494 + bl) + " 320 " + f(506 + bl - 10 * (1 - up) + br) + " Q450 " + f(494 + bl) + ' 530 520 L540 650 Q320 670 104 650Z" fill="#8c1f22" stroke="#2a2016" stroke-width="2.6"/><path d="M112 520 Q190 ' + f(494 + bl) + " 320 " + f(506 + bl - 10 * (1 - up) + br) + " Q450 " + f(494 + bl) + " 530 520 L532 546 Q320 " + f(524 + bl) + ' 110 546Z" fill="#f3ead2" stroke="#2a2016" stroke-width="2"/><path d="M160 556 Q150 610 158 652 M236 548 Q226 600 232 658 M330 552 Q322 600 330 662 M420 548 Q430 600 424 658 M490 556 Q500 610 492 652" stroke="#5a0f14" stroke-width="4" fill="none" opacity=".6"/>' +
    tr(16, 60, .65, X.wood([[150, 850], [790, 850], [790, 930], [150, 930]], "#8a5a2c", 3) + [190, 340, 490, 640].map(function (x) { return SM.R(x, 864, 116, 52, "#6d3f1a", 2) + SM.R(x + 8, 872, 100, 36, "#96602e", 1.6); }).join("")) + tr(16, 60, .65, X.bed("front")) + op((1 - up) * .5, all("#0d1a3a")) + op(1 - up, [0, 1, 2].map(function (i) { var v = (t * .5 + i / 3) % 1; return op(Math.min(1, v * 4, (1 - v) * 3), X.T(392 + v * 70, 400 - v * 120, 26 + v * 22, "Z", "#dfe8ff", { f: "Noto Serif", w: 700 })); }).join("")) +
    op(up, X.glow(320, 120, 420, .35)) + op(KK(15, 0, .3), pg(150, 672, .27, { wd: "الخميس", d: 4, m: "أكتوبر", old: 1, col: "#7a1a1c" }, -5)) + arw(216, 734, 416, 734, "#ff9a4a", 34, KK(15, 1, -.1, .6)) + op(KK(15, 1, .35), pg(490, 672, .27 * pop(KK(15, 1, .35)), { wd: "الجمعة", d: 15, m: "أكتوبر", old: 1, col: "#7a1a1c" }, 5)); });
hud(15, 16, function (u, t) { var k = KK(15, 1, 0, .4); return '<g data-flat="1">' + op(1 - k, chip(110, 60, "الخميس 4", Q.BLUE, KK(15, 0, .5), 26)) + op(k, chip(110, 60, "الجمعة 15", Q.OR, k, 26)) + "</g>"; });

// ── 16 · the new calendar on paper (October 1582), then the Catholic Christmas ──
sc(16, still(320, 393, 1), function (u, t) { var k = pop((u - .3) / .5), cy = lerp(880, 500, ease((u - .15) / .7)); return tr(20, 20, .67, X.lunario()) + G("translate(0 " + f(cy - 500) + ")", SM.lens(400, 500, 186, tr(400 - 175 * 1.75, 500 - 792 * 1.75, 1.75, X.lunario()), { bg: "#ece3bd" })) + (u > .9 ? lab(396, 530, 430, 738, "بعد 4 على طول 15", Q.RED, (u - .9) / .5) : ""); });
sc([16, 1], flies([320, 330, 1.04], [[16, 1, .3, 1.3, [410, 430, 1.24]]]), function (u, t) { return all("#4f8fc0") + tr(-230, 60, .82, X.ourlady({ lit: 1 })) + pg(470, 330 - 420 * (1 - ease(u / .45)), .8, P25, sway(0, .7)) + ring(470, 480, 94, 58, KK(16, 1, .5, .5)); });

// ── 17 · the Coptic Orthodox Church kept its calendar: 29 Kiahk = 7 January ──
sc(17, flies([330, 420, 1.24], [[17, 0, .3, 1.8, W]]), function (u, t) { return tr(-120, 330, .7, X.nativity()) + lab(330, 540, 400, 730, "كاتدرائية ميلاد المسيح", Q.BLUE, (u - .8) / .5, 21) + pg(158, 54 - 400 * (1 - KK(17, 1, .1, .5)), .62, P7, -4 + sway(1)); });
sc([17, 2], flies([320, 393, 1], [[17, 2, 0, 1.2, [418, 330, 1.9]], [17, 3, -.05, 1.3, [320, 420, 1.12]]]), function (u, t) { return room("#cbb58a") + padB(320, 262, 1.08) + ring(429, 326, 54, 50, KK(17, 2, .5, .5)) + ring(320, 466, 122, 78, KK(17, 3, .4, .55)); });

// ── 18 · in Upper Egypt they keep the same day ──
sc(18, flies([320, 400, 1], [[18, 1, .2, 1.6, [315, 330, 1.26]]]), function (u, t) { var q = Math.min(4.05, .75 + u * 1.0), a = Object.assign({ x: 214, s: 1.42, outfit: "saidi", face: { eyes: 1, mouth: "smile", brows: "raised" } }, MOCAP.pose("shakeHands", q, ["open", "relaxed"])); a.y = PERSON.sideHipY(Object.assign({}, a, MOCAP.pose("shakeHands", 2, ["open", "relaxed"])), 730); var b = Object.assign({}, a, { outfit: { base: "saidi", colors: { shirt: "#5a6f86", shirtD: "#3f5266" } } });
  return X.nile(360) + X.felucca(300 + u * 5, 404, .4) + SM.R(-10, 600, 660, 200, "#a98a5a", 2) + SM.E(320, 736, 230, 14, "#1a130c", 0, ' opacity=".3" filter="url(#khsoft)"') + G("translate(632 0) scale(-1 1)", PERSON.side(b).svg) + PERSON.side(a).svg + chip(170, 96, "كاثوليكي", Q.RED, KK(18, 1, .2), 22) + chip(462, 96, "أرثوذكسي", Q.BLUE, KK(18, 1, .9), 22) + op(KK(18, 2, 0), pg(316, 150 - 200 * (1 - KK(18, 2, 0, .4)), .3, P7, sway(2, 2))); });

// ── 19–20 · from ten to thirteen: the three leap days the new calendar skipped ──
sc(19, flies([320, 330, 1.3], [[20, 0, -.2, 1.2, W]]), function (u, t) { var s = all("#e3d3ae"), h = KK(20, 0, -.2, .4), n = 0, i;
  s += op(1 - h, big(190, 330, 130, "10", "#8fc0e6", clamp(u / .3)) + arw(290, 330, 356, 330, Q.OR, 0, (u - .2) / .4) + big(466, 330, 130, "13", "#f2a04a", clamp((u - .4) / .3)) + X.T(320, 480, 90, "؟", Q.OR));
  if (h > 0) { [1700, 1800, 1900].forEach(function (y, i) { var k = KK(20, 0, i * .25, .4), x = 120 + i * 200, z = KK(20, 1, .15 + i * .38, .35); if (z > .5) n++; s += op(k, pg(x, 110 - 60 * (1 - k), .58, { wd: "يوم زيادة", d: 29, m: "فبراير", y: y, col: "#7a5233" }, sway(i, .9))) + draw("M" + (x - 66) + " 268 L" + (x + 66) + " 178", z, "#fff", 16) + draw("M" + (x - 66) + " 268 L" + (x + 66) + " 178", z, "#c3203a", 10) + arw(x, 362, x, 424, Q.OR, 0, KK(20, 1, .3 + i * .38, .3)) + big(x, 462, 44, "+1", "#f2a04a", KK(20, 1, .45 + i * .38, .3)); });
    s += op(h, chip(320, 56, "كل 4 سنين: 29 فبراير", Q.BR, KK(20, 0, .5) * (1 - KK(20, 1, 0, .3)), 26) + chip(320, 56, "الجديدة فوّتته", Q.RED, KK(20, 1, .1), 26) + big(320, 606, 102 * (1 + .02 * Math.sin(t * 4)), n ? "10 + " + n + " = " + (10 + n) : "10", "#8fc0e6", 1) + X.T(320, 706, 34, "يوم فرق", Q.INK)); }
  return s; });

// ── 21 · 25 December is Christmas; New Year's Eve is the 31st ──
sc(21, flies([320, 400, 1], [[21, 1, -.1, 1.4, [372, 370, 1.12]], [21, 3, 0, 1.2, W]]), function (u, t) { return all("#7a3f2c") + SM.R(-260, -300, 1160, 950, "url(#khv)", 0, ' opacity=".5"') + SM.R(-700, 650, 2040, 700, "#5a3214", 2) + [690, 740].map(function (y) { return SM.L(-700, y, 1340, y, "#2c1608", 2); }).join("") + X.glow(250, 380, 330, .35) + tr(-30, 70, .7, X.tree()) + pg(506, 90, .66, P25, sway(1, 1)) + chip(506, 420, "راس السنة؟", Q.GR, KK(21, 1, .1) * (1 - KK(21, 3, -.1, .3)), 32) + xmark(506, 420, 2.2, KK(21, 2, 0, .3) * (1 - KK(21, 3, -.1, .3))) + chip(506, 420, "عيد الميلاد", Q.RED, KK(21, 3, .1), 34); });
sc([21, 4], flies(W, [[21, 5, -.3, 1.5, [330, 360, 1.12]]]), function (u, t) { return SM.cairo({ time: "night", smog: 0 }) + [[180, 220, 130, "#f2c230", 3, 0], [430, 170, 120, "#e0564a", 9, .35], [320, 320, 100, "#6fc0e8", 5, .7], [540, 300, 90, "#8fe08a", 11, .15], [90, 340, 80, "#e8a0e0", 15, .55]].map(function (q) { var v = t * .62 + q[5]; return X.burst(q[0] + 30 * (Math.floor(v) % 2), q[1], q[2], v % 1, q[3], q[4] + Math.floor(v)); }).join("") + pg(520, 420, .6, { wd: "الخميس", d: 31, m: "ديسمبر", col: Q.GR }, sway(0, 1.4)) + chip(200, 664, "ليلة راس السنة", Q.GR, KK(21, 4, .4), 32); });

// ── 22 · the link in the bio, over the pad; 23 · back to the calendar: one feast, two calendars, thirteen days ──
function padBack() { return room("#cbb58a") + padA(320, 262, 1.0); }
sc(22, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(padBack(), u, { phase: "in" }); });
sc(23, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(padBack(), u, { phase: "out" }); });
sc([23, 1], flies([320, 250, 1.24], [[23, 3, -.2, 1.2, [320, 400, 1.02]]]), function (u, t) { var a = KK(23, 3, 0, .45), b = KK(23, 3, .2, .45), s = all("#e3d3ae") + crib(320, 220, 190, "c23"), i; for (i = 1; i < 13; i++) { var k = KK(23, 4, -.05 + i * .05, .25); s += op(k, pg(140 + i * 27.6, 530 - Math.sin(i / 13 * 3.14) * 34 - 30 * (1 - k), .22, { wd: "", d: i < 7 ? 25 + i : i - 6, m: "", col: "#8a7a5a" }, sway(i, .8))); }
  return s + op(a, pg(120 - 160 * (1 - a), 490, .5, P25, sway(0, .7))) + op(b, pg(520 + 160 * (1 - b), 490, .5, P7, sway(3, .7))) + chip(320, 664, "13 يوم", Q.OR, KK(23, 4, .5), 40); });

// ── 24 · the gap still grows: 2101, 8 January ──
var N24 = 7, WD = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"], WE = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function yr24(i) { return i >= N24 ? 2101 : Math.round(lerp(2027, 2100, i / (N24 - 1))); }
function pg24(i) { var y = yr24(i), w = new Date(Date.UTC(y, 0, 7)).getUTCDay(); return Object.assign({}, P7, { y: y, wd: WD[w], en: WE[w] + "|7 January", hij: (y - 284) + " للشهداء", flat: 1 }); }
function v24(t) { var a = CS(24) + .35; return clamp((t - a) / (CS(24, 2) - a)) * N24; }
sc(24, flies([320, 420, 1.04], [[24, 2, -.1, 1.3, [320, 440, 1.24]]]), function (u, t) { var v = v24(t), i = Math.floor(v), e = v - i, s = room("#cfd9d6") + tr(320, 262, 1.02, SM.cache("pad8", function () { return X.pad(0, 0, 1, Object.assign({ pic: picB, board: "#23466b" }, P8)); }));
  if (i < N24) s += tr(320, 262, 1.02, (i + 1 < N24 ? X.page(0, 0, 1, pg24(i + 1)) : "") + G("translate(" + f(-60 * e * e) + " " + f(460 * e * e) + ") rotate(" + f(-24 * e) + ")", op((1 - e) * 3, X.page(0, 0, 1, Object.assign(pg24(i), { curl: Math.min(1, e * 2.2) })))) + SM.R(-156, -12, 312, 20, "#c9ced2", 2) + SM.R(-156, -12, 312, 7, "#fff", 0, ' opacity=".6"'));
  return s + ring(320, 454, 112, 74, KK(24, 2, .25, .6)); });
hud(24, 25, function (u, t) { return '<g data-flat="1">' + chip(84, 60, String(yr24(Math.floor(v24(t) + .4))), Q.INK, u / .35, 34) + "</g>"; });

// ── the hook card, the bumper, the summary picture ──
SCENE.intro = function (svg, t, li) { window.__t = t; var c1 = CS(1), n = ease((t - c1 + .12) / .5), c2 = CS(2), m = ease((t - c2 + .12) / .45), z0 = ease((t - 1.2) / 1.7), z1 = ease((t - c1 - .3) / 1.3), z2 = ease((t - c2 - .1) / 1.7), s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  function cam(cx, cy, z, inner) { return G("translate(304 330) scale(" + z.toFixed(4) + ") translate(" + f(-cx) + " " + f(-cy) + ")", inner); }
  if (n < 1) s += cam(lerp(320, 400, z0), lerp(372, 300, z0), lerp(.96, 1.3, z0), all("#4f8fc0") + tr(-160, 120, .75, X.ourlady({ lit: 1 })) + pg(486, 62 - 60 * (1 - ease((t + .25) / .5)), .74, P25, 4 + sway(0, 1.4)) + ring(486, 201, 88, 54, (t - 2.2) / .5));
  if (n > 0 && m < 1) s += op(n, cam(lerp(320, 270, z1), lerp(400, 340, z1), lerp(.96, 1.22, z1), all("#4a4a6a") + tr(-120, 330, .7, X.nativity()) + pg(170, 70, .78, P7, -4 + sway(1, 1.4)) + ring(170, 217, 90, 56, (t - c1 - .85) / .45)));
  if (m > 0) s += op(m, cam(lerp(320, 324, z2), lerp(380, 560, z2), lerp(.96, 1.7, z2), tr(-70, 232, .58, X.crib())));
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return SM.R(18, 40, 146, 146, "#dcc9a0", 0) + tr(91, 86, .21, SM.cache("padA", function () { return X.pad(0, 0, 1, Object.assign({ pic: picA }, P25)); }) + G("rotate(" + f(-7 - 5 * ease(u / 1.1)) + ")", X.page(0, 6, 1, Object.assign({ flat: 1, curl: .25 + .6 * ease(u / 1.1) }, P7)))); };
SCENE.outro = function (svg, u, t) { window.__t = t; return '<clipPath id="oa"><rect x="0" y="0" width="298" height="280"/></clipPath><clipPath id="ob"><rect x="302" y="0" width="298" height="280"/></clipPath><g clip-path="url(#oa)">' + SM.R(0, 0, 300, 280, "#4f8fc0", 0) + tr(-90, 40, .36, X.ourlady({ lit: 1 })) + '</g><g clip-path="url(#ob)">' + SM.R(302, 0, 300, 280, "#4a4a6a", 0) + tr(280, 122, .3, X.nativity()) + "</g>" + SM.L(300, 0, 300, 280, "#2a2016", 3) + pg(244, 22, .27, P25, 4 + sway(0, 1.5)) + pg(544, 18, .27, P7, -4 + sway(1, 1.5)) + callout("1", 34, 34, ease(u / .3)) + callout("2", 336, 34, ease(u / .3 - .5)); };
