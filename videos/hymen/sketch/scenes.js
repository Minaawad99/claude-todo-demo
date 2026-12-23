window.CHUNKS = [[0.0, 0.575], [0.0, 0.6364], [0.0, 0.5135], [0.0, 0.4194], [0.0, 0.1145, 0.4561, 0.6069, 0.8435], [0.0], [0.0, 0.3457, 0.5761, 0.7922], [0.0, 0.2219, 0.4823, 0.7781], [0.0, 0.1993, 0.4452, 0.7608], [0.0, 0.7175], [0.0, 0.5115], [0.0, 0.2383, 0.6036, 0.7876], [0.0, 0.1696, 0.4103, 0.5838, 0.7574], [0.0, 0.3277, 0.8128], [0.0, 0.3291, 0.6838], [0.0, 0.6356], [0.0, 0.427], [0.0, 0.4118, 0.7059], [0.0, 0.4318, 0.6818], [0.0, 0.1146, 0.4964, 0.6945], [0.0, 0.3193, 0.49, 0.753], [0.0], [0.0, 0.1419, 0.3265, 0.6376, 0.8427], [0.0, 0.2236, 0.4808, 0.5974, 0.8466], [0.0, 0.1599, 0.337, 0.5559, 0.7345], [0.0, 0.2401, 0.565, 0.8448], [0.0], [0.0, 0.6304]];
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

// ── «غشاء البكارة: باب مقفول ولا برواز باب؟» — shots. Drawings in draw.js / draw2.js / draw3.js (HY.*, traced from real photos, see
// ../refs/SOURCES.md), people from the shared person kit moved by measured clips (MOCAP), the pictures the user approved on the review
// sheet (panels.js) brought to life. Camera: dead still on a drawing, then an eased fly onto the part being talked about and back out.
(function () {
var Z = HY, W = [320, 393, 1];
var C2 = { RED: "#a81f2b", GREEN: "#4f8a3a", TEAL: "#3f7a6d", PINK: "#b25a5f", BROWN: "#7a5233", GREY: "#6d6a64", BLUE: "#4a6f8a", ORANGE: "#bd552f", VIOLET: "#7a3f8c", INK: "#2a2016" };
var DOC = { base: "doctorHijab", steth: true },
    GIRL = { base: "womanHijab", colors: { shirt: "#7f9f8f", shirtD: "#5f7f70", hijab: "#e8d5c0", hijabD: "#c2a88c", hijabL: "#fbf0e2" } },
    RIDER = { base: "womanHijab", hat: "helmet", colors: { shirt: "#d98a5a", shirtD: "#b3683c", hijab: "#5f8a96", hijabD: "#466c77", hijabL: "#93b8c2" } },
    GYM = { base: "womanHijab", colors: { shirt: "#7a4f96", shirtD: "#5c3874", pants: "#7a4f96", pantsD: "#5c3874", hijab: "#7a4f96", hijabD: "#5c3874", hijabL: "#a582bd", shoes: "#f2eadb" } },
    MUM = { base: "womanHijab", colors: { shirt: "#8a5a6d", shirtD: "#6a4052", hijab: "#6d5f7f", hijabD: "#50445f", hijabL: "#9a8db0", pants: "#4a4048", pantsD: "#352d34" } },
    SISA = { base: "womanHijab", colors: { hijab: "#7fa3a0", hijabD: "#5f827f", hijabL: "#aecac7" } }, SISB = { base: "womanHijab", colors: { hijab: "#d9a7a0", hijabD: "#b9837c", hijabL: "#f1cdc8" } };

// ── small tools ──
function ss(a, b, x) { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }
function blink(t, k) { var u = (t + (k || 0)) % 3.1; return u < .16 ? Math.abs(u - .08) / .08 : 1; }
function br(t, k) { return .5 + .5 * Math.sin(t * 1.7 + (k || 0)); }
function ct(i, c) { var l = LN[i], ch = window.CHUNKS[i]; return (l.end - l.start) * (ch[c] || 0); }            // chunk c of line i, in seconds after the line starts
function S(start, cam, fn, opt) {   // start: a line, [line, chunk] or [line, null, seconds]; everything is shaded by hand already, so autoShade keeps off
  var a = Array.isArray(start) && start[2] != null ? LN[start[0]].start + start[2] : startOf(start);
  SH.push({ a: a, cam: cam, tr: (opt && opt.tr) || "fade", draw: function (u, d, t) { return '<g data-flat="1">' + paper() + Z.DEFS + fn(u, d, t) + '</g>'; } }); SH.sort(function (p, q) { return p.a - q.a; }); }
function H(i, from, to, fn) { HUD.push({ a: LN[i].start + from, b: LN[i].start + to, draw: function (u, t) { return '<g data-flat="1">' + fn(u, t) + '</g>'; } }); }   // fixed on the panel, seconds after line i
var CTX = document.createElement("canvas").getContext("2d");
function RT(s) { return "\u2067" + s + "\u2069"; }
function tw(s, px) { CTX.font = "800 " + px + "px 'Noto Sans Arabic'"; return CTX.measureText(s).width; }
function popIn(x, y, u, inner) { var k = pop(u); return k <= 0 ? "" : k === 1 ? inner : '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + k.toFixed(3) + ') translate(' + f(-x) + ' ' + f(-y) + ')">' + inner + '</g>'; }
function chip(x, y, s, col, px, u) { px = px || 23; var w = tw(s, px) + 30; return popIn(x, y - px * .1, u == null ? 9 : u, '<rect x="' + f(x - w / 2 + 3) + '" y="' + f(y - px + 5) + '" width="' + f(w) + '" height="' + f(px * 1.82) + '" rx="8" fill="#3a2a1c" opacity=".25" filter="url(#hyb2)"/><rect x="' + f(x - w / 2) + '" y="' + f(y - px) + '" width="' + f(w) + '" height="' + f(px * 1.82) + '" rx="8" fill="' + (col || INK) + '"/><rect x="' + f(x - w / 2) + '" y="' + f(y - px) + '" width="' + f(w) + '" height="' + f(px * 1.82) + '" rx="8" fill="#000" filter="url(#hysol2)" opacity=".6"/><text x="' + f(x) + '" y="' + f(y + px * .28) + '" text-anchor="middle" style="font:800 ' + px + 'px \'Noto Sans Arabic\';fill:#fbf8f1">' + RT(s) + '</text>'); }
function txt(x, y, s, px, col, u) { return popIn(x, y - px * .3, u == null ? 9 : u, '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" paint-order="stroke" stroke="' + PAPER + '" stroke-width="7" stroke-linejoin="round" style="font:800 ' + px + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + RT(s) + '</text>'); }
function lab(px, py, lx, ly, s, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var w = tw(s, 21) + 24, ax = lx < px ? lx + w / 2 : lx - w / 2; if (Math.abs(lx - px) < w / 2) ax = Math.max(lx - w / 2 + 14, Math.min(lx + w / 2 - 14, px)); var ay = Math.abs(lx - px) < w / 2 ? (ly < py ? ly + 17 : ly - 19) : ly, q = clamp(k * 1.7), ex = lerp(px, ax, q), ey = lerp(py, ay, q), o = clamp((k - .5) / .35);
  return '<path d="M' + f(px) + ' ' + f(py) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#fff" stroke-width="5" opacity=".75"/><path d="M' + f(px) + ' ' + f(py) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#2a2016" stroke-width="1.8"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="4.8" fill="#2a2016" stroke="#fff" stroke-width="1.6"/>' +
    (o > 0 ? '<g opacity="' + f(o) + '"><rect x="' + f(lx - w / 2) + '" y="' + f(ly - 20) + '" width="' + f(w) + '" height="38" rx="7" fill="' + (col || INK) + '"/><rect x="' + f(lx - w / 2) + '" y="' + f(ly - 20) + '" width="' + f(w) + '" height="38" rx="7" fill="#000" filter="url(#hysol2)" opacity=".6"/><text x="' + f(lx) + '" y="' + f(ly + 7) + '" text-anchor="middle" style="font:800 21px \'Noto Sans Arabic\';fill:#fbf8f1">' + RT(s) + '</text></g>' : ""); }
function quest(x, y, px, u, col) { return popIn(x, y - px * .3, u, G('rotate(' + f(3 * Math.sin(window.__t * 2.4)) + ' ' + f(x) + ' ' + f(y - px * .3) + ')', Z.quest(x, y, px, col))); }
function tick(x, y, r, u) { return popIn(x, y, u, Z.tick(x, y, r)); }
function no(x, y, r, u) { return popIn(x, y, u, Z.cross(x, y, r)); }
var RID = 0; function ring(x, y, s, o) { return Z.place(x, y, s, Z.ringModel(Object.assign({ id: ++RID }, o))); }
function cutAt(x, y, s, o) { return Z.place(x, y, s, Z.sideCut(o)); }
function Pc(x, y, s, p) { return [x + p[0] * s, y + p[1] * s]; }
function floor(y, w) { return '<ellipse cx="320" cy="' + (y + 4) + '" rx="' + (w || 250) + '" ry="13" fill="#3a2a1c" opacity=".28" filter="url(#hyb4)"/>'; }
function act(clip, ck, t, x, y, s, outfit, face, hands, more, fr) { var m = MOCAP.pose(clip, ck, hands); if (fr) m.arms.forEach(function (a, i) { if (fr[i]) a.front = true; }); return PERSON.front(Object.assign({ x: x, y: y, s: s, outfit: outfit, breath: br(t), lean: m.lean, head: m.head, arms: m.arms, face: face }, more || {})).svg; }
function faceIn(t, x, y, r, s, of, fc, dy) { return Z.lens(x, y, r, PERSON.front({ x: x, y: y + dy * s, s: s, outfit: of, face: fc, breath: .4 }).svg, null, "#eee5d0"); }
// a soft light that breathes over a spot: the part being talked about
function glow(x, y, r, col, t) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * (1 + .07 * Math.sin(t * 5))) + '" fill="none" stroke="' + col + '" stroke-width="5" opacity="' + f(.55 + .35 * Math.sin(t * 5)) + '"/>'; }

// ── the side section, always in the same place, so the eye knows it when it comes back ──
var CX = -157, CY = -22, CS = 1.15; function cp(p) { return Pc(CX, CY, CS, p); }
function cl(p, lx, ly, s, c, k) { var a = cp(p); return lab(a[0], a[1], lx, ly, s, c, k); }

// 4 · the rule: this is not a locked door, it is the door's frame. One door: the camera goes to the chain, then the leaves go and light comes through
var D4 = { x: 78, y: 40, s: 1.16 };
S(4, camPath(W, [[.5, 1.8, [330, 455, 1.75]], [ct(4, 3) - .35, 1.6, W]]), function (u, d, t) {
  var c3 = ct(4, 3), c4 = ct(4, 4), gone = at(u, c4 - .1, .7);
  return Z.place(D4.x, D4.y, D4.s, Z.carvedDoor({ shut: true, lock: true, gone: gone })) + (gone < 1 ? G("", no(320, 330, 62, u - c3 - .15), 1 - gone) + G("", chip(320, 452, "مش باب مقفول", C2.RED, 30, u - c3 - .3), 1 - gone) : "") + tick(320, 330, 62, u - c4 - .35) + chip(320, 452, "ده برواز الباب", C2.GREEN, 32, u - c4 - .3); });

// 5 · «what does it look like?» — a grey guess, then the thing itself
var R5 = [320, 330, 1.38];
S(5, still(W[0], W[1], W[2]), function (u, d, t) { return '<g opacity=".4" style="filter:saturate(0)">' + ring(R5[0], R5[1], R5[2], { kind: "round" }) + '</g>' + quest(320, 420, 330, u - .12); });
S(6, still(W[0], W[1], W[2]), function (u, d, t) { return ring(R5[0], R5[1], R5[2], { kind: "round" }) + lab(320, 340, 128, 742, "الفتحة", C2.GREEN, at(u, .55, .4)) + lab(220, 230, 116, 62, "حلقة رفيعة وطرية", C2.VIOLET, at(u, .1, .4)); });
// where it is: the side section, a close-up in a lens
S([6, 1], still(W[0], W[1], W[2]), function (u, d, t) { var m = cp([445, 503]);
  return cutAt(CX, CY, CS, { ring: true }) + cl([448, 320], 92, 190, "الرحم", C2.PINK, at(u, .1, .35)) + cl([398, 402], 84, 330, "المثانة", C2.ORANGE, at(u, .2, .35)) + cl([488, 448], 330, 742, "المهبل", C2.RED, at(u, .15, .35)) +
    popIn(118, 620, u - .1, Z.lens(118, 620, 108, ring(118, 614, .62, { kind: "round", foot: false }), m, C2.VIOLET)) + chip(118, 754, "الحلقة", C2.VIOLET, 23, u - .3) + glow(m[0], m[1], 24, C2.VIOLET, t); }, { tr: "in" });
// it stretches and comes back; then the same move in a cloth hair tie, in two hands
S([6, 2], function (u) { var c = ct(6, 3) - ct(6, 2); return holdFly([320, 335, 1.18], W, c - .35, 1.4)(u); }, function (u, d, t) {
  var k = .5 - .5 * Math.cos(u * 4.1), c = ct(6, 3) - ct(6, 2);
  return ring(320, 170, .82, { kind: "round", pull: [1 + .24 * k, 1 - .05 * k] }) + G("", Z.arrow([150 - 20 * k, 176], [74 - 20 * k, 176], 0, C2.VIOLET, 6) + Z.arrow([490 + 20 * k, 176], [566 + 20 * k, 176], 0, C2.VIOLET, 6), .25 + .75 * k) + G("", Z.stretched(320, 560, .66, 1.06 + .4 * k, 1.0 - .05 * k), at(u, c - .4, .35)); }, { tr: "out" });

// 7 · it differs from one woman to the next, the way her nose is not her sister's
var na = { mouth: "smile", nose: { w: .86, l: .9 } }, nb = { mouth: "smile", nose: { w: 1.3, l: 1.16 } };
function sisters(t) { return faceIn(t, 166, 206, 142, 4, SISA, Object.assign({ eyes: blink(t, .6), look: [.45, 0] }, na), 163) + faceIn(t, 474, 206, 142, 4, SISB, Object.assign({ eyes: blink(t, 2), look: [-.6, 0] }, nb), 163); }
S(7, still(W[0], W[1], W[2]), function (u, d, t) { return sisters(t) + popIn(166, 560, u - .05, ring(166, 556, .7, { kind: "round", foot: false })) + popIn(474, 560, u - .3, ring(474, 556, .7, { kind: "crescent", foot: false })) + txt(320, 586, "≠", 84, C2.ORANGE, u - .6); });
S([7, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  function N8(x, of, fc, c, k) { return popIn(x, 566, u - k, Z.lens(x, 566, 122, PERSON.front({ x: x, y: 566 + 159.5 * 9.4, s: 9.4, outfit: of, face: Object.assign({ eyes: 1 }, fc) }).svg, [x, 214], c)); }
  var c = ct(7, 3) - ct(7, 2); return sisters(t) + N8(166, SISA, na, C2.TEAL, .05) + N8(474, SISB, nb, C2.PINK, c - .1) + chip(166, 742, "إنتي", C2.TEAL, 27, u - .2) + chip(474, 742, "أختك", C2.PINK, 27, u - c - .05); });

// 8 · round, crescent, fringed: each comes in with its name, and all of them are normal
S(8, still(W[0], W[1], W[2]), function (u, d, t) { var a = ct(8, 1), b = ct(8, 2), c = ct(8, 3);
  return popIn(170, 190, u + .02, ring(170, 172, .72, { kind: "round" })) + chip(170, 358, "المدوّرة", C2.VIOLET, 24, u - .12) + popIn(470, 190, u - a + .1, ring(470, 172, .72, { kind: "crescent" })) + chip(470, 358, "الهلال", C2.TEAL, 24, u - a - .08) +
    popIn(320, 540, u - b + .1, ring(320, 526, .82, { kind: "scallop" })) + chip(320, 738, "المشرشرة", C2.ORANGE, 24, u - b - .08) + tick(556, 548, 40, u - c + .05) + txt(550, 632, "كله طبيعي", 28, C2.GREEN, u - c - .1); });

// 9 · the wedding night: does there have to be blood?
S(9, still(W[0], W[1], W[2]), function (u, d, t) { var s = 1.36, Y = 744, k = ss(.1, .9, u);
  return floor(Y, 280) + PERSON.front({ x: 446, y: PERSON.frontHipY({ s: s, legs: "stand", outfit: "groom" }, Y), s: s, outfit: "groom", breath: br(t), face: { look: [-.7 * k, .1], brows: k > .5 ? "raised" : "neutral", eyes: blink(t, .9) }, head: { turn: -.35 * k }, arms: [{ rel: [-20, 128], hand: "relaxed" }, { rel: [22, 128], hand: "relaxed" }] }).svg +
    PERSON.front({ x: 212, y: PERSON.frontHipY({ s: s * .96, legs: "stand", outfit: "bride" }, Y), s: s * .96, outfit: "bride", breath: br(t, 1.5), face: { look: [.7 * k, .1], mouth: "neutral", brows: k > .5 ? "raised" : "neutral", eyes: blink(t, 2.2) }, head: { turn: .35 * k }, arms: [{ rel: [18, 98], hand: "relaxed" }, { rel: [-14, 98], hand: "relaxed" }] }).svg + quest(326, 190, 230, u - ct(9, 1) + .25); });

// 10 · five out of ten
var CS5 = [["#7fa3a0", "#5f827f", "#aecac7"], ["#d9a7a0", "#b9837c", "#f1cdc8"], ["#8a7bab", "#695b89", "#b6abd0"], ["#d8c3a5", "#b39d7f", "#efe2cc"], ["#7c93ab", "#5c738c", "#a9bccf"]], SH5 = ["#c98f86", "#7f9f8f", "#c9a566", "#8a5a6d", "#5f7f9a"];
S(10, still(W[0], W[1], W[2]), function (u, d, t) { var g = "", i, c = ct(10, 1);
  for (i = 0; i < 10; i++) { var r = Math.floor(i / 5), q = i % 5, x = 78 + q * 121, y = r ? 762 : 396, s = .56, of = i % 3 === 2 ? { base: "woman", colors: { shirt: SH5[i % 5] } } : { base: "womanHijab", colors: { hijab: CS5[(i * 3) % 5][0], hijabD: CS5[(i * 3) % 5][1], hijabL: CS5[(i * 3) % 5][2], shirt: SH5[(i * 2 + 1) % 5] } };
    g += '<ellipse cx="' + x + '" cy="' + (y + 2) + '" rx="42" ry="6" fill="#3a2a1c" opacity=".3" filter="url(#hyb2)"/>' + PERSON.front({ x: x, y: PERSON.frontHipY({ s: s, legs: "stand", outfit: of }, y), s: s, outfit: of, face: { mouth: i % 2 ? "smile" : "neutral", eyes: blink(t, i * .7) }, breath: br(t, i) }).svg;
    var w = u - (r ? c + .15 : .45) - q * .09, by = 2.4 * Math.sin(t * 3 + i); g += r ? popIn(x, 482, w, Z.drop(x, 482, 1.15, "#d8cfbb", .75) + '<path d="M' + (x - 18) + ' 500 L' + (x + 18) + ' 466" stroke="#6d6a64" stroke-width="4" stroke-linecap="round"/>') : popIn(x, 118 + by, w, Z.drop(x, 118 + by, 1.15)); }
  return g + chip(320, 50, "5 من كل 10 نزل منهم دم", C2.RED, 25, u - .3) + chip(320, 432, "و 5 مانزلش منهم", C2.GREY, 23, u - c - .05); });

// 11 · after puberty the ring stretches wider, comes back, and nothing tore
S(11, still(W[0], W[1], W[2]), function (u, d, t) { var a = ct(11, 1), b = ct(11, 2), c = ct(11, 3), k = at(u, a - .1, .9) * (1 - at(u, b + .15, .8)), o = k * (1 + .03 * Math.sin(t * 6));
  function ar(i) { var q = i * Math.PI / 2 + Math.PI / 4, x = 320 + Math.cos(q) * 105 * (1 + .5 * k), y = 340 + Math.sin(q) * 94 * (1 + .5 * k); return Z.arrow([320 + Math.cos(q) * 34, 340 + Math.sin(q) * 30], [x, y], 0, C2.GREEN, 8); }
  return ring(320, 340, 1.4, { kind: "round", stretch: .86 * o }) + G("", [0, 1, 2, 3].map(ar).join(""), k) + chip(320, 68, "بعد البلوغ", C2.VIOLET, 30, u - .1) + tick(236, 742, 27, u - c + .02) + txt(350, 754, "ولا شرخ", 38, C2.GREEN, u - c - .1); }, { tr: "in" });

// 12 · if there was blood, it is mostly not from the ring: a small cut in the wall of the vagina
S(12, still(W[0], W[1], W[2]), function (u, d, t) { var c = ct(12, 1), q = clamp(u / .55), y = lerp(-60, 300, q * q), k = at(u, c, .35);
  return dim(k * .8, ring(320, 330, 1.38, { kind: "round" })) + (q < 1 ? Z.drop(320, y, 3) : Z.drop(320, 300 + 4 * Math.sin(t * 5), 3 * (1 + .1 * Math.exp(-(u - .55) * 7) * Math.sin((u - .55) * 26)))) + no(320, 310, 92, u - c - .08) + chip(320, 742, "مش منها", C2.RED, 36, u - c - .25); });
var X12 = 22, Y12 = 176, S12 = .94;
S([12, 2], function (u) { return holdFly(W, [320, 330, 1.3], .4, 1.6)(u); }, function (u, d, t) { var k = at(u, .1, .5);
  return Z.place(X12, Y12, S12, Z.wallBlock({ scratch: Math.max(.001, k) * (1 + .03 * Math.sin(t * 4)) })) + lab(X12 + 256 * S12, Y12 + 118 * S12, 190, 92, "جرح صغير", C2.RED, at(u, .35, .4)) + lab(X12 + 470 * S12, Y12 + 42 * S12, 470, 128, "رطوبة طبيعية", C2.BLUE, at(u, .8, .4)); }, { tr: "in" });
H(12, ct(12, 4) - .1, LN[13].start - LN[12].start + .1, function (u) { return chip(420, 676, "عنف", C2.RED, 32, u) + chip(326, 676, "أو", INK, 24, u - .15) + chip(224, 676, "جفاف", C2.ORANGE, 32, u - .3); });
H(12, ct(12, 3) + .05, LN[13].start - LN[12].start + .1, function (u) { return chip(320, 746, "نزيف كتير مابيقفش؟ لدكتورة فورًا", C2.GREEN, 28, u); });

// 13 · the groom has to know this first (hand on his chest: a measured clip)
S(13, still(W[0], W[1], W[2]), function (u, d, t) { var g = 5.15 + u * .95, k = ss(5.4, 6.3, g);
  return popIn(196, 176, u - .15, Z.cloud(196, 176, 150, 104, [352, 330], Z.place(52, 62, .52, Z.wallBlock({ scratch: 1 })))) +
    act("shockChest", g, t, 420, 752, 2.15, "groom", { brows: k > .3 ? "raised" : "neutral", mouth: k > .5 ? "o" : "neutral", eyes: (1 + .2 * k) * blink(t, 1.2), look: [-.6, -.5 * k] }, ["relaxed", k > .15 ? "open" : "relaxed"]) +
    PERSON.front({ x: 136, y: 760, s: 1.72, outfit: "bride", breath: br(t, 1), face: { look: [.8, -.2], mouth: "smile", eyes: blink(t, .3) }, head: { turn: .4 }, arms: [{ rel: [18, 100], hand: "relaxed" }, { rel: [-14, 100], hand: "relaxed" }] }).svg; });

// 14 · can the doctor tell by examining? · 15 · the link in the bio · 16 · she cannot either (her shrug: a measured clip)
function docGlass(t, u) { var m = MOCAP.pose("fingerNo", .4, ["fist", "relaxed"]), p = PERSON.front({ x: 408, y: 800, s: 2.45, outfit: DOC, breath: br(t), face: { brows: "raised", mouth: "neutral", look: [-.8, 0], eyes: blink(t, 1.4) }, head: { turn: -.25 }, arms: [{ to: [176 + 2.5 * Math.sin(t * 1.1), 640 + 2 * Math.sin(t * 1.7)], bend: -1, rot: -84, hand: "fist" }, m.arms[1]] }), w = p.joints.wr[0];
  return Z.magnifier(w[0], w[1] - 268, 118, quest(w[0], w[1] - 196, 230, u), 90) + p.svg; }
S(14, function (u) { return holdFly(W, [296, 402, 1.28], ct(14, 1) - .1, 1.8)(u); }, function (u, d, t) { return docGlass(t, u - .15); });
function docShrug(t, u) { var k = .35 + u * 1.12, sh = ss(.5, 1.1, k); return act("shrugDoc", Math.min(3.1, k), t, 286, 800, 2.4, DOC, { brows: sh > .4 ? "raised" : "neutral", mouth: sh > .5 ? "frown" : "neutral", eyes: blink(t, .4) }, ["open", "open"]); }
// lines 15 and 16 are one shot, so the phone that goes down is the phone that came up; behind the blur the question turns into her shrug
S(15, still(W[0], W[1], W[2]), function (u, d, t) { var o = t - LN[16].start, k = ss(-.6, -.1, o), sc = (k < 1 ? G("", docGlass(t, 9), 1 - k) : "") + (k > 0 ? G("", docShrug(t, Math.max(0, o)), k) : "");
  return o < 0 ? LINKHOOK.frame(sc, u, { phase: "in" }) : LINKHOOK.frame(sc, o, { phase: "out" }) + chip(320, 138, "ماتقدرش", C2.RED, 48, o - 1.2); });

// 17 · a small tear closes fast, mostly without a trace — like a bite inside the cheek
var R17 = [320, 330, 1.38];
S(17, holdFly(W, [418, 352, 1.95], .15, 1.8), function (u, d, t) { return ring(R17[0], R17[1], R17[2], { kind: "heal", heal: .97 * ss(.6, 2.15, u) }); }, { tr: "in" });
H(17, .1, ct(17, 2) + .05, function (u) { var d = u < .55 ? 0 : u < 1.05 ? 1 : u < 1.5 ? 2 : 3, n = ["النهارده", "بعد يوم", "بعد يومين", "بعد كام يوم"][d], c = [C2.RED, C2.ORANGE, C2.ORANGE, C2.GREEN][d]; return chip(320, 72, n, c, 32, u < .55 ? u : u - [0, .55, 1.05, 1.5][d] + .15) + (u > ct(17, 1) ? tick(196, 740, 28, u - ct(17, 1) - .1) + chip(346, 742, "من غير علامة", C2.GREEN, 32, u - ct(17, 1) - .2) : ""); });
S([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { var h = .93 * ss(.45, 1.55, u); return Z.place(60, 128, 1, Z.cheek({ heal: h, lens: 1 })) + lab(330, 360, 470, 92, "عضة في الخد", C2.RED, at(u, .1, .35) * (1 - ss(.9, 1.2, u))) + chip(320, 704, "لمّت لوحدها", C2.GREEN, 32, u - 1.15); });

// 18 · born with a notch: beside a real tear they look alike
S(18, holdFly([400, 254, 1.55], W, .35, 1.1), function (u, d, t) { var c = ct(18, 2), q = [400 + 88 * .92, 184 + 25 * .92];
  return ring(400, 184, .92, { kind: "cleft" }) + glow(q[0] + 4, q[1], 32, C2.GREEN, t) + chip(120, 170, "مولودة بيه", C2.GREEN, 28, u - .75) + G("", ring(400, 554, .92, { kind: "tear" }), at(u, c - .5, .3)) + chip(120, 566, "شرخ", C2.RED, 30, u - c + .1) + (u > c + .1 ? G("", Z.arrow([84, 372], [84, 222], 0, C2.ORANGE, 7) + Z.arrow([84, 372], [84, 520], 0, C2.ORANGE, 7), at(u, c + .1, .25)) : "") + chip(124, 372, "شبه بعض!", C2.ORANGE, 27, u - c - .15); });

// 19 · the World Health Organization (a summary page, the stamp comes down) · 20 · the Egyptian fatwa house
function page(u, side, o, big, ks) { var k = 1 - at(u, 0, .55), lines = big.map(function (s, i) { return u > ks[i] ? s : ""; }); return G('translate(' + f(92 + side * 620 * k) + ' ' + f(118 + 60 * k) + ') rotate(' + f(side * 9 * k) + ') scale(1.04)', Z.page(Object.assign({ big: lines }, o))); }
S(19, camPath(W, [[ct(19, 1) + .2, 1.8, [312, 396, 1.28]]]), function (u, d, t) { var a = ct(19, 2), b = ct(19, 3);
  return page(u, 1, { head: "منظمة الصحة العالمية", sub: "ملخص بيان مشترك · أكتوبر 2018", cols: [null, C2.RED], stamp: u > b + .55 ? "يتمنع" : null, k: at(u, b + .55, .22), sx: 150, sy: 452, spx: 50 }, ["كشف العذرية", "مالوش أي أساس علمي"], [a - .05, b - .05]) +
    draw("M196 " + f(118 + 212 * 1.04) + " H" + f(446), at(u, b + .3, .45), C2.ORANGE, 6); });
S(20, camPath(W, [[ct(20, 1) - .1, 1.8, [312, 372, 1.28]]]), function (u, d, t) { var a = ct(20, 1), b = ct(20, 2), c = ct(20, 3);
  return page(u, -1, { col: "#1f6b4a", head: "دار الإفتاء المصرية", sub: "ملخص فتوى · ديسمبر 2022", cols: [null, C2.RED, "#1f6b4a"], px: 31 }, ["وجوده أو غيابه", "مش دليل على عفة واحدة", "الدليل: أخلاقها وسلوكها"], [a - .05, b - .05, c - .05]) +
    draw("M150 " + f(118 + 261 * 1.04) + " H" + f(492), at(u, c + .35, .5), "#1f6b4a", 6) + tick(320, 610, 44, u - c - .75); });

// 21 · and if it really is shut? a rare condition: no opening at all
S(21, function (u) { return holdFly(W, [320, 372, 1.22], .5, 1.8)(u); }, function (u, d, t) { return ring(320, 372, 1.42, { kind: "closed", bulge: .35 + .3 * ss(0, 2, u) + .06 * Math.sin(t * 3) }) + quest(320, 460, 300, u - .1) ; }, { tr: "out" });
S(22, still(320, 372, 1.22), function (u, d, t) { return ring(320, 372, 1.42, { kind: "closed", bulge: .62 + .06 * Math.sin(t * 3) }); });
H(22, .02, .78, function (u) { return chip(320, 64, "حالة نادرة", C2.VIOLET, 38, u); });
// the blood is held back, and the womb fills
S([22, null, .72], still(W[0], W[1], W[2]), function (u, d, t) { var h = ss(.05, 1.1, u); return cutAt(CX, CY, CS, { closed: true, held: h * (1 + .02 * Math.sin(t * 5)), blood: 1 }) + cl([468, 345], 104, 226, "الرحم اتملى", C2.PINK, at(u, .3, .4)) + cl([478, 458], 100, 460, "دم متحبس", C2.RED, at(u, .1, .4)) + cl([447, 512], 150, 660, "الحلقة مقفولة", C2.VIOLET, at(u, .45, .4)); }, { tr: "in" });
// her belly hurts every month (a measured clip), no period comes; a small operation fixes it, and she is relieved
S([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { var c2 = ct(22, 3) - ct(22, 2), c3 = ct(22, 4) - ct(22, 2), X = 200, Y = 786, s = 2.35, ck = Math.min(3.95, .75 + u * .8), ok = u > c3 + .45, pl = .5 + .5 * Math.sin(t * 7);
  return act("bellyHand", ck, t, X, Y, s, GIRL, ok ? { brows: "neutral", mouth: "smile", eyes: blink(t, 1) } : { brows: "worried", mouth: "frown", eyes: .35 + .35 * (1 - ss(.3, .9, u)) + .15 * pl }, ["relaxed", "relaxed"]) + (ok ? "" : G("", Z.pain(X + 8, Y - 26 * s, .96 + .12 * pl), at(u, .5, .25))) +
    popIn(513, 163, u - .8, Z.place(414, 64, .66, Z.month({ title: "شهر 1", x: [3, 4, 5, 6, 7].slice(0, Math.max(0, Math.floor((u - c2) / .09))) }))) + popIn(513, 403, u - 1.1, Z.place(414, 304, .66, Z.month({ title: "شهر 2", x: [3, 4, 5, 6, 7].slice(0, Math.max(0, Math.floor((u - c2 - .35) / .09))) }))) +
    popIn(540, 632, u - c3 + .05, Z.scalpel(476, 632, .62, -20 + 1.5 * Math.sin(t * 2))) + chip(508, 722, "عملية بسيطة", C2.GREEN, 25, u - c3 - .15); });

// 23 · her mother keeps her off the bicycle (crossed arms and pedalling: measured clips) — no proof at all that sport harms it
S(23, still(W[0], W[1], W[2]), function (u, d, t) { var c = Math.min(4.8, 1.15 + u * .85), cr = ss(1.6, 2.4, c), rd = "";
  for (var i = 0; i < 9; i++) { var x = 640 - ((t * 190 + i * 97) % 760); rd += '<path d="M' + f(x) + ' ' + (690 + (i % 3) * 13) + ' h' + (28 + (i % 4) * 12) + '" stroke="#8f8576" stroke-width="3.4" stroke-linecap="round" opacity=".55"/>'; }
  return '<path d="M-20 700 H660" stroke="#8f8576" stroke-width="2.4" opacity=".8"/>' + rd + Z.place(222, 330, .66, Z.rider({ t: t % 11.5, outfit: RIDER, face: { mouth: "smile", eyes: blink(t, .2) }, breath: br(t, 1) })) +
    act("crossNo", c, t, 128, 742, 1.72, MUM, { brows: cr > .5 ? "angry" : "neutral", mouth: cr > .5 ? (Math.sin(t * 13) > -.2 && u < 2.9 ? "open" : "frown") : "neutral", eyes: blink(t, 2.3), look: [.8, 0] }, [cr > .3 ? "open" : "relaxed", cr > .3 ? "open" : "relaxed"], null, [cr > .35 ? 1 : 0, cr > .35 ? 1 : 0]) +
    popIn(176, 392, u - .85, Z.bubble(60, 128, 420, 138, [176, 392]) + txt(270, 214, "لأ! بلاش عجلة", 48, C2.RED)); });
S([23, 3], still(W[0], W[1], W[2]), function (u, d, t) {   // from standing on both feet into the measured balance, there and back
  var m = MOCAP.pose("balanceBeam", MOCAP.sway("balanceBeam", Math.max(0, u - .75)), ["flat", "flat"]), k = ss(.15, 1.1, u), Fy = 470, s0 = 1.12,
    A = { lean: 0, head: { tilt: 0 }, arms: [{ rel: [-92, 78], elRel: [-52, 50], rot: 140, hand: "flat" }, { rel: [92, 78], elRel: [52, 50], rot: 40, hand: "flat" }], legs: { k: [[-1, 98], [1, 98]], a: [[-1, 196], [1, 196]] } },
    B = { lean: m.lean, head: { tilt: m.head.tilt * .6 }, arms: m.arms.map(function (a) { return { rel: a.rel, elRel: a.elRel, rot: a.rot, hand: "flat" }; }), legs: m.legs }; B.arms[0].rot = B.arms[0].rot < 0 ? B.arms[0].rot + 360 : B.arms[0].rot;
  var p = PERSON.mix(A, B, k); Object.assign(p, { x: 264 + 32 * k, s: s0, outfit: GYM, breath: .5, face: { mouth: "smile", eyes: blink(t, 1) } }); p.y = Fy - (p.legs.a[0][1] + 14.6) * s0;
  return Z.place(36, Fy, .89, Z.beam({})) + PERSON.front(p).svg + tick(572, 214, 40, u - .55) + txt(566, 296, "آمنة", 32, C2.GREEN, u - .7) + chip(320, 748, "مفيش أي دليل إنها بتأذيه", C2.GREEN, 27, u - 1.0); });

// 24 · the bottom line: four cards, each fills when it is said
function card(x, y, k, u, inner, s, c) { return popIn(x + 143, y + 170, k, Z.rect(x + 5, y + 7, 286, 340, "#3a2a1c", 0, 12, ' opacity=".25" filter="url(#hyb4)"') + Z.rect(x, y, 286, 340, "#fbf6e8", 2.4, 12) + (u > 0 ? popIn(x + 143, y + 150, u, inner()) + chip(x + 143, y + 306, s, c, s.length > 17 ? 20 : 24, u - .12) : '<text x="' + (x + 143) + '" y="' + (y + 206) + '" text-anchor="middle" style="font:400 120px Lalezar;fill:#d8cfbb">؟</text>')); }
S(24, still(W[0], W[1], W[2]), function (u, d, t) { var c = [1, 2, 3, 4].map(function (i) { return ct(24, i) - .12; }), k = .5 - .5 * Math.cos(t * 3.4);
  return card(328, 34, u - .05, u - c[0], function () { return ring(471, 160, .66, { kind: "round", pull: [1.02 + .14 * k, 1 - .05 * k], foot: false }); }, "حلقة مرنة", C2.VIOLET) +
    card(26, 34, u - .17, u - c[1], function () { return Z.place(82, 48, .42, Z.carvedDoor({})); }, "مفتوحة من الأول", C2.GREEN) +
    card(328, 398, u - .29, u - c[2], function () { return ring(406, 496, .4, { kind: "round", foot: false }) + ring(536, 496, .4, { kind: "crescent", foot: false }) + ring(471, 614, .4, { kind: "scallop", foot: false }); }, "شكلها بيفرق", C2.ORANGE) +
    card(26, 398, u - .41, u - c[3], function () { return Z.magnifier(146 + 5 * Math.sin(t * 2), 506, 66, ring(146, 502, .4, { kind: "round", foot: false }), 48) + no(250, 440, 30, u - c[3] - .45); }, "مفيش كشف يحكم عليكي", C2.RED); }, { tr: "out" });

// 25 · the oddest thing: after all this, science knows no use for it
S(25, function (u) { return camPath(W, [[.7, 1.8, [320, 345, 1.55]], [ct(25, 2) + .1, 1.8, [320, 610, 1.75]]])(u); }, function (u, d, t) { return Z.place(40, 34, 1, Z.museum({ item: Z.place(280, 300, .66, Z.ringModel({ kind: "round", id: ++RID })) })) + (u > ct(25, 3) ? quest(462, 692, 104, u - ct(25, 3) - .2) : ""); }, { tr: "out" });

// ── the opening card, the bumper and the summary's picture ──
window.SCENE = window.SCENE || {};
function yank(t) { var s = 0; [.18, 1.15, 2.05].forEach(function (a) { if (t > a) s += 1.7 * (1 - Math.exp(-(t - a) * 22)) * Math.exp(-(t - a) * 2.3); }); return s; }   // somebody pulls at the lock
function hook0(t) { var k = ease((t - .75) / 1.8), cx = lerp(212, 236, k), cy = lerp(300, 396, k), s = 1.5 * Math.pow(2.25 / 1.5, k);
  return '<clipPath id="hyh0"><rect x="4" y="4" width="600" height="652" rx="16"/></clipPath><rect x="10" y="14" width="600" height="650" rx="16" fill="#3a2a1c" opacity=".35" filter="url(#hyb4)"/><g clip-path="url(#hyh0)">' + Z.place(304 - cx * s, 330 - cy * s, s, Z.lockDoor({ jig: yank(t), sway: 1 + yank(t) })) + '</g><rect x="4" y="4" width="600" height="652" rx="16" fill="none" stroke="' + INK + '" stroke-width="4"/>'; }
function hook1(t, u) { var m = cp([445, 503]), n = Math.max(0, Math.min(5, Math.floor((u - .25) / .13))), held = .25 + .35 * ss(0, 1.4, u);
  return G("translate(34 0) scale(.84)", cutAt(CX, CY, CS, { gate: true, held: held, blood: 1 }) + Z.lens(128, 634, 112, Z.place(128 - 445 * 3.1, 634 - 500 * 3.1, 3.1, Z.sideCut({ gate: true, held: held, blood: 1 })), m, C2.RED) + Z.place(452, 590, .56, Z.month({ days: [3, 4, 5, 6, 7].slice(0, n), title: "الدورة" })) + cl([470, 340], 120, 250, "دم متحبس؟", C2.RED, at(u, .3, .4)) + quest(326, 770, 190, u - .75)); }
function hook2(t, u) { return G("translate(34 0) scale(.84)", Z.place(70, 292, .56, Z.newborn({})) + ring(176, 176, .78, { kind: "round" }) + draw("M392 120 Q290 96 210 160", at(u, .25, .4), C2.GREEN, 7) + (u > .6 ? Z.arrow([240, 138], [196, 168], -4, C2.GREEN) : "") + chip(474, 116, "فتحة طبيعية", C2.GREEN, 27, u - .15) + chip(498, 744, "أول يوم في الدنيا", C2.PINK, 24, u - .8)); }
SCENE.intro = function (svg, t, li) { window.__t = t; var a = LN[1].start, b = LN[2].start, x1 = ss(a - .1, a + .3, t), x2 = ss(b - .1, b + .3, t), g = '<g data-flat="1">' + Z.DEFS;
  if (x1 < 1) g += G("", hook0(t), 1 - x1); if (x1 > 0 && x2 < 1) g += G("", hook1(t, t - a), x1 * (1 - x2)); if (x2 > 0) g += G("", hook2(t, t - b), x2); return g + '</g>'; };
SCENE.bumper = function (u, t) { window.__t = t; var k = .5 - .5 * Math.cos(t * 3); return Z.DEFS + ring(90, 112, .36, { kind: "round", pull: [1 + .1 * k, 1 - .03 * k], foot: false }); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  var o = { x: 208, y: 0, s: 1.02, outfit: GIRL, breath: br(t), face: { mouth: "smile", eyes: blink(t, .5) }, legs: { k: [[-3, 96], [4, 92]], a: [[-5, 194], [6, 182]] }, arms: [{ rel: [-26, 124], hand: "relaxed" }, { rel: [24, 122], hand: "relaxed" }] }; o.y = 566 - 194 * 1.02 - 16;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + ring(478, 128, .66, { kind: "round", foot: false, pull: [1 + .08 * (.5 - .5 * Math.cos(t * 2.6)), 1] }) + ring(262, 78, .34, { kind: "crescent", foot: false }) + ring(262, 196, .34, { kind: "scallop", foot: false }) + Z.place(16, 8, .42, Z.carvedDoor({}) + PERSON.front(o).svg) +
    callout("1", 572, 40, ease(u / .3)) + callout("2", 478, 130, ease(u / .3 - .5)) + callout("3", 332, 136, ease(u / .3 - 1)) + callout("4", 208, 34, ease(u / .3 - 1.5)); };
})();
