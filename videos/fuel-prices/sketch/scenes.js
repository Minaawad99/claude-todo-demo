window.CHUNKS = [[0.0, 0.7143], [0.0, 0.6757], [0.0, 0.5185], [0.0, 0.6857], [0.0, 0.2208, 0.4156, 0.5844, 0.7273], [0.0, 0.1562, 0.3281, 0.625], [0.0, 0.3448, 0.6034], [0.0, 0.2778, 0.5185], [0.0, 0.3725, 0.7255], [0.0, 0.2623, 0.623], [0.0, 0.3944, 0.662], [0.0, 0.6111], [0.0, 0.5], [0.0], [0.0, 0.2763, 0.5395, 0.8289], [0.0, 0.4681], [0.0], [0.0, 0.3235, 0.5588, 0.7206], [0.0, 0.2679, 0.75], [0.0, 0.3429, 0.6429, 0.8286], [0.0, 0.141, 0.5513, 0.7692], [0.0, 0.3968, 0.746], [0.0, 0.5641], [0.0], [0.0, 0.28, 0.5867, 0.8533], [0.0, 0.2857, 0.6071], [0.0, 0.2857, 0.4762, 0.8413], [0.0, 0.3585, 0.6226]];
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

// ── «ليه البنزين بيغلى في العالم كله؟» — shots. Drawings in draw.js (FP.*: traced from real photos, real Natural Earth maps,
// see ../refs/SOURCES.md). Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being
// talked about and back out. The life is in the drawing: the sea's waves run, fire flickers, smoke rises, wheels turn.
var Z = FP, FC = Z.C;
// draw.js's gradients and filters once, in an svg that is never hidden (a url(#id) into a display:none svg paints nothing)
document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute">' + Z.DEFS + '</svg>');
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var MUTE = "#6d6a64", RED = FC.RED, GREEN = FC.GREEN;
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .6 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function up(x, y, s, k) { k = pop(k == null ? 1 : k); return k > 0 ? Z.upArrow(x, y, s * k) : ""; }
function pj(m, lon, lat) { return Z.proj(m, lon, lat); }
function mapAt(m, y, o, inner) { return '<g transform="translate(0 ' + y + ')">' + Z.mapView(m, o || {}) + (inner || "") + '</g>'; }
function mini(m, lon, lat, rot, s) { var p = pj(m, lon, lat); return Z.place(p[0], p[1], s || .075, Z.tanker(0, 0, 1, { calm: 1 }), rot || 0); }
function lbl(m, lon, lat, s, size, dx) { var p = pj(m, lon, lat); return Z.mapLabel(p[0] + (dx || 0), p[1], s, size); }
function sea(m, lon, lat, s, size, rot) { var p = pj(m, lon, lat); return Z.seaLabel(p[0], p[1], s, size, rot); }

// ── the maps, with what is drawn on each
var HZ = "hormuz", HZY = 132, HZO = { col: { IRN: "#e6d3a6", OMN: "#ecdcb6", ARE: "#efe2c2" }, grat: 1 };
var LANE = [[54.4, 26.25], [55.6, 26.42], [56.1, 26.58], [56.45, 26.55], [56.7, 26.2], [56.9, 25.75], [57.4, 25.3], [58.4, 24.95], [60.2, 24.7]];
function hormuz(t, o) { o = o || {}; var s = "", lk = o.lane == null ? 1 : o.lane;
  if (lk > 0) { var q = LANE.map(function (p) { return pj(HZ, p[0], p[1]); }); s += draw(Z.CR(q, false), lk, "#fbf8f1", 10) + draw(Z.CR(q, false), lk, ORANGE, 5, ' stroke-dasharray="12 7" stroke-dashoffset="' + f(-t * 30) + '"'); }
  if (o.ships) { var n = 4; for (var i = 0; i < n; i++) { var u = (t * .05 + i / n) % 1, q2 = LANE.map(function (p) { return pj(HZ, p[0], p[1]); });
      var k = u * (q2.length - 1), j = Math.min(q2.length - 2, Math.floor(k)), r = k - j, x = lerp(q2[j][0], q2[j + 1][0], r), y = lerp(q2[j][1], q2[j + 1][1], r), ang = Math.atan2(q2[j + 1][1] - q2[j][1], q2[j + 1][0] - q2[j][0]) * 57.3;
      s += Z.place(x, y, .075, Z.tanker(0, 0, 1, { calm: 1 }), ang); } }
  if (o.mine) { var mp = pj(HZ, 56.3, 26.38); s += Z.burst(mp[0], mp[1], .9, t); }
  s += lbl(HZ, 57.8, 27.5, "إيران", 30) + lbl(HZ, 56.15, 25.95, "عُمان", 20, -30) + lbl(HZ, 55.0, 24.6, "الإمارات", 24) + sea(HZ, 54.6, 26.9, "الخليج العربي", 20) + sea(HZ, 58.6, 24.4, "خليج عُمان", 20);
  return mapAt(HZ, HZY, HZO, s); }
var GF = "gulf", RT = pj(GF, 50.16, 26.64);
function gulf(t, k) { return mapAt(GF, 60, { col: { SAU: "#e6d3a6", IRN: "#ecdcb6" }, hi: ["SAU"], grat: 2 },
  (k > 0 ? Z.burst(RT[0], RT[1], 1.1 * pop(k), t) : "") + lbl(GF, 48.2, 24.2, "السعودية", 30) + lbl(GF, 52.5, 30.2, "إيران", 26) + sea(GF, 51.9, 27.4, "الخليج العربي", 20, -25)) +
  label(RT[0], RT[1] + 60, 200, 160, "رأس تنورة", RED, k, 26); }
var RU = "russia", REFS = [[32.02, 59.45, "كيريشي"], [44.2, 56.15, "كستوفو"], [39.7, 54.6, ""], [44.45, 48.65, "فولجوجراد"], [39.07, 44.1, ""]];
function russia(t, n) { var s = "", u = pj(RU, 33.5, 49.5);
  REFS.forEach(function (q, i) { var k = clamp(n - i); if (k <= 0) return; var p = pj(RU, q[0], q[1]);
    s += draw('M' + f(u[0]) + ' ' + f(u[1]) + ' Q' + f((u[0] + p[0]) / 2 - 40) + ' ' + f((u[1] + p[1]) / 2 - 40) + ' ' + f(p[0]) + ' ' + f(p[1]), k * 1.5, MUTE, 2, ' stroke-dasharray="6 5"');
    if (k > .65) s += Z.burst(p[0], p[1], .65 * pop((k - .65) / .35), t + i) + (q[2] ? Z.mapLabel(p[0] + 8, p[1] - 22, q[2], 17, INK) : ""); });
  return mapAt(RU, 70, { col: { RUS: "#e6d3a6", UKR: "#efe2c2" }, hi: ["RUS"], grat: 5 }, s + lbl(RU, 50, 58.5, "روسيا", 34) + lbl(RU, 31.5, 49, "أوكرانيا", 24) + sea(RU, 34.5, 43.6, "البحر الأسود", 17)); }
var EG = "egypt", PS = pj(EG, 32.31, 31.26), SZ = pj(EG, 32.55, 29.95), CAI = pj(EG, 31.24, 30.04), RS = [[37.3, 21.6], [36.1, 24.3], [34.6, 26.5], [33.6, 27.8], [32.7, 29.5]];
function egypt(t, o) { o = o || {}; var s = '<path d="M' + f(PS[0]) + ' ' + f(PS[1]) + ' L' + f(pj(EG, 32.33, 30.6)[0]) + ' ' + f(pj(EG, 32.33, 30.6)[1]) + ' L' + f(SZ[0]) + ' ' + f(SZ[1]) + '" stroke="#5f8fa8" stroke-width="3.2" fill="none"/>';
  if (o.ship != null) { var q = RS.map(function (p) { return pj(EG, p[0], p[1]); }), u = clamp(o.ship), kk = u * (q.length - 1), j = Math.min(q.length - 2, Math.floor(kk)), r = kk - j;
    s += draw(Z.CR(q, false), 1, ORANGE, 4, ' stroke-dasharray="10 6"') + Z.place(lerp(q[j][0], q[j + 1][0], r), lerp(q[j][1], q[j + 1][1], r), .1, Z.tanker(0, 0, 1, { calm: 1 }), Math.atan2(q[j + 1][1] - q[j][1], q[j + 1][0] - q[j][0]) * 57.3); }
  s += Z.dot(CAI[0], CAI[1], INK, 6) + Z.mapLabel(CAI[0] - 46, CAI[1] + 6, "القاهرة", 18, INK) + lbl(EG, 28.6, 26.5, "مصر", 40) + sea(EG, 28.5, 32.2, "البحر المتوسط", 20) + sea(EG, 35.6, 25.6, "البحر الأحمر", 19, 58);
  return mapAt(EG, 40, { col: { EGY: "#e8c48a" }, hi: ["EGY"], grat: 2, riverW: 2.6 }, s); }
// the globe: real countries, the routes out of Hormuz, the rising prices
var GH = Z.gproj(56.3, 26.5), DEST = [[8, 52], [120, 32], [140, 37], [31, 31], [-74, 40], [78, 22]];
function routes(k, t) { return DEST.map(function (q, i) { var e = Z.gproj(q[0], q[1]), mx = (GH[0] + e[0]) / 2, my = (GH[1] + e[1]) / 2 - 60, d = 'M' + f(GH[0]) + ' ' + f(GH[1]) + ' Q' + f(mx) + ' ' + f(my) + ' ' + f(e[0]) + ' ' + f(e[1]);
  return draw(d, clamp(k * 1.4 - i * .12), ORANGE, 3.5, ' stroke-dasharray="9 6" stroke-dashoffset="' + f(-t * 20) + '"'); }).join("") + Z.dot(GH[0], GH[1], RED, 8); }
function earth(x, y, s, inner, o) { return Z.globe(x, y, s, Object.assign({ col: { EGY: "#e8c48a" } }, o || {})) + '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + (inner || "") + '</g>'; }
function arrowsOn(k, t) { return DEST.map(function (q, i) { var e = Z.gproj(q[0], q[1]); return up(e[0], e[1] - 30, .32 + .03 * Math.sin(t * 3 + i), clamp(k * 1.5 - i * .15)); }).join(""); }
function warns(k, t) { return [[10, 50], [100, 15], [125, 35], [67, 30], [-5, 40]].map(function (q, i) { var e = Z.gproj(q[0], q[1]), kk = pop(clamp(k * 1.5 - i * .15)); if (kk <= 0) return "";
  return Z.place(e[0], e[1] - 26, kk * (1 + .06 * Math.sin(t * 4 + i)), '<path d="M0 -26 L24 16 L-24 16 Z" fill="#f2c34a" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M0 -12 V2" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="9" r="2.6" fill="' + INK + '"/>'); }).join(""); }
// a receipt (the home's bill): torn bottom edge, lines, the total ringed
function bill(x, y, s, k, t) { var e = ""; for (var i = 0; i <= 12; i++) e += (i ? " L" : "M") + f(-90 + i * 15) + " " + (i % 2 ? 128 : 118);
  var s2 = "";
  s2 += '<path d="M-90 -130 H90 V120 L75 130 L60 120 L45 130 L30 120 L15 130 L0 120 L-15 130 L-30 120 L-45 130 L-60 120 L-75 130 L-90 120 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>';
  s2 += T("فاتورة البيت", 0, -96, 22, INK, 800) + seg2(-70, -80, 70, -80);
  [["مواصلات", 0], ["خضار", 1], ["غاز", 2], ["عيش", 3]].forEach(function (r) { var yy = -50 + r[1] * 36; s2 += T(r[0], 64, yy, 18, INK, 700, "start") + '<rect x="-70" y="' + (yy - 12) + '" width="' + f(40 + 20 * clamp(k * 2 - r[1] * .3)) + '" height="6" fill="#cfc4ad"/>'; });
  s2 += seg2(-70, 82, 70, 82) + T("الإجمالي", 64, 106, 19, INK, 800, "start") + N("↑", -50, 108, 28, RED);
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * pop(k)) + ') rotate(-3)', s2); }
function seg2(x1, y1, x2, y2) { return '<path d="M' + x1 + ' ' + y1 + ' H' + x2 + '" stroke="' + INK + '" stroke-width="1.2" stroke-dasharray="4 3"/>'; }
// a comment bubble that types itself
function comment(x, y, k, t) { var full = "اكتبلي هنا…", n = Math.floor(clamp(k) * full.length), caret = Math.floor(t * 2.2) % 2 ? "" : "|";
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(pop(clamp(k * 3))) + ')', '<path d="M-200 -60 Q-200 -80 -180 -80 H180 Q200 -80 200 -60 V30 Q200 50 180 50 H-60 L-100 90 L-96 50 H-180 Q-200 50 -200 30 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/>' +
    '<circle cx="150" cy="-16" r="26" fill="#e3d8c0" stroke="' + INK + '" stroke-width="1.6"/>' + T(full.slice(0, n) + caret, 110, -4, 28, INK, 700, "start") + T("التعليقات", 110, 34, 16, MUTE, 700, "start")); }

// 4 · oil is one market: the globe and the routes out of the Gulf, then a barrel stops and the price rises everywhere
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + earth(320, 360, .95, routes(at(u, .1, 1.6), t)) + chip("سوق واحد", 320, 60, BLUE, at(u, .2, .3)); });
shot([4, 2], fly([320, 380, 1], [460, 560, 1.25], 1.8), function (u, d, t) { return pp() + earth(320, 360, .95, routes(1, t)) + Z.barrel(470, 640, .7) + cross(470, 640, 1.1, at(u, .4, .5)); });
shot([4, 4], fly([460, 560, 1.25], [320, 380, 1], 1.8), function (u, d, t) { return pp() + earth(320, 360, .95, routes(1, t) + arrowsOn(at(u, .2, 1.2), t)) + Z.barrel(470, 640, .7) + up(580, 600, .75, at(u, 0, .4)); });
// 5 · the Strait of Hormuz on the real coast; about a fifth of the world's oil
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hormuz(t, { lane: 0 }) + chip("أول حاجة", 320, 64, INK, at(u, 0, .3)); });
shot([5, 1], fly(W, [380, 340, 1.5], 1.8), function (u, d, t) { var p = pj(HZ, 56.45, 26.5); return pp() + hormuz(t, { lane: at(u, .4, 1.4) }) + label(p[0], p[1] + HZY, 470, 600, "مضيق هرمز", ORANGE, at(u, 1.2, .5), 24); });
shot([5, 2], fly([380, 340, 1.5], W, 1.8), function (u, d, t) { return pp() + hormuz(t, { ships: 1 }) + chip("حوالي 20٪ من بترول العالم", 320, 64, ORANGE, at(u, .6, .3)); });
// 6 · since the war: tankers hit, mines exploding
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hormuz(t, { ships: 1, mine: at(u, .8, .3) > 0 }) + chip("حرب إيران", 320, 64, RED, at(u, .1, .3)); });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, .3); return pp() + Z.tanker(320, 470, .98, { hit: k > 0, fire: u > .2, list: -1.5 * k }) + (u < 1.6 ? Z.splash(300, 470, .6 * pop(at(u, 0, .4)), t) : ""); }, { tr: "in" });
shot([6, 2], fly(W, [320, 430, 1.35], 1.8), function (u, d, t) { return pp() + Z.tanker(320, 470, .98, { hit: 1, fire: 1, list: -1.5 }) + label(300, 470, 150, 640, "لغم بحري", MUTE, at(u, .3, .5), 24); });
// 7 · insurance up, freight up, the barrel up before it arrives
shot(7, fly([320, 430, 1.35], W, 1.4), function (u, d, t) { return pp() + Z.tanker(320, 470, .98, { hit: 1, fire: 1, list: -1.5 }) + chip("التأمين ↑", 170, 690, RED, at(u, .6, .3)); });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tanker(320, 470, .98, { hit: 1, fire: 1, list: -1.5 }) + chip("التأمين ↑", 170, 690, RED, 1) + chip("الشحن ↑", 470, 690, RED, at(u, 0, .3)); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.barrel(320, 450, 1.3 + .02 * Math.sin(t * 3), { label: "خام" }) + up(500, 380, 1.1, at(u, .2, .4)) + chip("قبل ما يوصل", 320, 120, ORANGE, at(u, .3, .3)); }, { tr: "in" });
// 8 · the refineries: the crude column cut open, the fractions drawn off
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.column(340, 420, .86) + chip("تاني حاجة", 140, 70, INK, at(u, 0, .3)); });
shot([8, 2], fly(W, [420, 330, 1.45], 1.8), function (u, d, t) { return pp() + Z.column(340, 420, .86); });
// 9 · Ras Tanura on the real Gulf coast, then the refinery burning
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + gulf(t, at(u, .5, .4)); });
shot([9, 1], fly(W, [RT[0] + 40, RT[1] + 80, 1.6], 1.8), function (u, d, t) { return pp() + gulf(t, 1); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.refinery(330, 600, 1.0, { hit: 1 }) + chip("أكبر مصفاة في السعودية", 320, 90, RED, at(u, .1, .3)); }, { tr: "out" });
// 10 · Ukraine hits a Russian refinery about every three days; diesel becomes scarce
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + russia(t, u * 2.2); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + russia(t, 5) + chip("كل 3 أيام تقريبًا", 320, 40, ORANGE, at(u, 0, .3)); });
shot([10, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.column(340, 420, .86, { outs: [["غاز", "#9fb7c8"], ["بنزين", "#e9c45a"], ["كيروسين", "#d9a34a"], ["سولار", "#b9822f"], ["مازوت", "#5a4430"]] }) +
  '<rect x="440" y="' + f(420 + .86 * 160 - 40) + '" width="190" height="70" rx="10" fill="none" stroke="' + RED + '" stroke-width="4" opacity="' + f(.5 + .5 * Math.sin(t * 5)) + '"/>' + chip("عملة نادرة", 470, 720, RED, at(u, .2, .3)); }, { tr: "in" });
// 11 · here the story reaches the part that matters most… Egypt
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + earth(320, 380, .95, routes(1, t)); });
shot([11, 1], fly([320, 380, 1], [320 + Z.gproj(31, 27)[0] * .95, 380 + Z.gproj(31, 27)[1] * .95, 2.2], 1.8), function (u, d, t) { var e = Z.gproj(31, 27); return pp() + earth(320, 380, .95, routes(1, t) + Z.dot(e[0], e[1], ORANGE, 9 + Math.sin(t * 5))); });
// 12–13 · the link-in-bio hook over the Egypt map, then back
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + egypt(t), u, { phase: "in" }); });
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + egypt(t), u, { phase: "out" }); });
// 14 · Egypt imports fuel in dollars; the budget counted on a cheaper barrel
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + egypt(t, { ship: .15 + u * .25 }) + chip("بتستورد", 470, 700, BLUE, at(u, 0, .3)); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + egypt(t, { ship: .5 + u * .2 }) + Z.dollars(300, 690, .8 * pop(at(u, 0, .4))); });
shot([14, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .6, .5);
  return pp() + Z.barrel(200, 430, 1.0, { label: "متوقع" }) + Z.barrel(450, 430, 1.0 + .2 * k, { label: "الحقيقي" }) + up(560, 250, .8, k) + chip("الميزانية", 320, 120, INK, at(u, 0, .3)); }, { tr: "in" });
// 15 · the price up about 10%, diesel at 22.5 pounds
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.priceBoard(400, 150, 1.0, [["سولار", "22.50", "كان 20.50"], ["بنزين 92", "24.50"], ["بنزين 80", "22.75"]], { title: "أسعار الوقود" }) +
  Z.nozzle(300, 580, .9, { drip: 1 }) + G("", N("10%", 120, 230, 62, RED), pop(at(u, .2, .4))) + up(120, 340, .9, at(u, .3, .4)); });
shot([15, 1], fly(W, [380, 220, 1.6], 1.8), function (u, d, t) { return pp() + Z.priceBoard(400, 150, 1.0, [["سولار", "22.50", "كان 20.50"], ["بنزين 92", "24.50"], ["بنزين 80", "22.75"]], { title: "أسعار الوقود" }) +
  '<rect x="245" y="' + f(150 + 62) + '" width="160" height="78" rx="8" fill="none" stroke="' + ORANGE + '" stroke-width="4" opacity="' + f(.5 + .5 * Math.sin(t * 5)) + '"/>' + Z.nozzle(300, 580, .9, { drip: 1 }); });
// 16–18 · Egypt planned ahead: the reserves for about six months, the goods on the shelf
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G("", Z.silos(240, 420, .9), at(u, 0, .6)) + chip("بس…", 320, 90, GREEN, at(u, .1, .3)); });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.silos(220, 360, .7) + G("", Z.storeTank(520, 360, .68, { label: "وقود" }), at(u, .2, .5)) + chip("بدري", 320, 70, GREEN, at(u, 0, .3)); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.silos(220, 360, .7) + Z.storeTank(520, 360, .68, { label: "وقود" }) + G("", Z.sack(130, 540, .85, "قمح", "#ead9b0"), at(u, 0, .4)) + G("", Z.sack(270, 540, .85, "سكر"), at(u, .3, .4)) + G("", Z.bottle(400, 540, .9), at(u, .6, .4)) + G("", Z.storeTank(530, 600, .35), at(u, .8, .4)); });
shot([17, 3], fly(W, [320, 600, 1.15], 1.8), function (u, d, t) { var n = Math.min(6, Math.floor(at(u, .2, d) * 6.99));
  return pp() + Z.silos(220, 360, .7) + Z.storeTank(520, 360, .68, { label: "وقود" }) + Z.months(320, 680, .78, Math.max(1, n)) + chip("حوالي 6 شهور", 320, 580, GREEN, at(u, .4, .3)); });
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chip("السعر ↑", 320, 110, RED, at(u, 0, .3)) + Z.sack(150, 450, 1.0, "قمح", "#ead9b0") + Z.sack(300, 450, 1.0, "سكر") + Z.bottle(430, 450, 1.05) + Z.sack(540, 450, .8, "رز", "#f1ead6") + '<path d="M60 548 H600" stroke="' + INK + '" stroke-width="10"/><path d="M60 548 H600" stroke="#c9a978" stroke-width="7"/>'; });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chip("السعر ↑", 320, 110, RED, 1) + Z.sack(150, 450, 1.0, "قمح", "#ead9b0") + Z.sack(300, 450, 1.0, "سكر") + Z.bottle(430, 450, 1.05) + Z.sack(540, 450, .8, "رز", "#f1ead6") + '<path d="M60 548 H600" stroke="' + INK + '" stroke-width="10"/><path d="M60 548 H600" stroke="#c9a978" stroke-width="7"/>' + check(320, 650, 1.3, at(u, .2, .5), GREEN) + chip("موجودة", 320, 720, GREEN, at(u, .4, .3)); });
// 19 · sadly it is the whole world: fuel up, so goods up
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + earth(320, 380, .95, routes(1, t)); }, { tr: "out" });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + earth(320, 380, .95, routes(1, t) + arrowsOn(at(u, 0, 1.2), t)) + chip("الوقود ↑", 180, 720, RED, at(u, 0, .3)) + chip("السلع ↑", 460, 720, RED, at(u, .9, .3)); });
// 20 · even Russia: 50 litres per car
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + russia(t, 0) + chip("روسيا", 320, 40, RED, at(u, 0, .3)); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { var L = Math.min(50, 50 * at(u, .1, 2.2)); return pp() + Z.dispenser(240, 720, 1.25, { litres: L.toFixed(2), amount: (L * 25).toFixed(2) }) + chip("روسيا · ديسمبر 2026", 440, 100, MUTE, 1, 18); }, { tr: "in" });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dispenser(240, 720, 1.25, { litres: "50.00", amount: "1250.00" }) + chip("روسيا · ديسمبر 2026", 440, 100, MUTE, 1, 18) + Z.place(470, 320, .95 * pop(at(u, 0, .4)), Z.sign(0, 0, 1, "50 لتر بس", "لكل عربية")); });
// 21–22 · other countries warn; a global problem, not only ours
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + earth(320, 380, .95, warns(at(u, .1, 1.4), t)); });
shot(22, fly(W, [320, 380, .8], 1.8), function (u, d, t) { return pp() + earth(320, 380, .95, warns(1, t) + routes(1, t)) + chip("مشكلة عالمية", 320, 90, ORANGE, at(u, .2, .3), 26); });
// 23–24 · where can it lead? diesel runs the microbus and the trucks: fares and vegetables
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.microbus(320, 420, .9) + q(320, 200, at(u, .1, .3), 120); });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.microbus(320, 420, .9) + chip("سولار", 140, 180, "#8a5a24", at(u, 0, .3)); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.microbus(320, 300, .8) + chip("الأجرة ↑", 320, 470, RED, at(u, 0, .3)) + G("", Z.crate(250, 640, .9), at(u, .3, .4)); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.microbus(320, 300, .8) + chip("الأجرة ↑", 320, 470, RED, 1) + Z.crate(250, 640, .9) + up(500, 620, .85, at(u, 0, .4)) + chip("نقل الخضار ↑", 470, 750, RED, at(u, .2, .3), 20); });
// 25 · the faraway strait shows up on your home's bill
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hormuz(t, { ships: 1 }); }, { tr: "out" });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(-160 -120) scale(.6)', hormuz(t, { ships: 1 })) + bill(430, 520, 1.3, at(u, 0, .8), t) + draw("M200 260 Q330 300 360 400", at(u, .1, .6), ORANGE, 4, ' stroke-dasharray="10 6"'); });
// 26 · we hope peace returns to the whole world
shot(26, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + earth(320, 350, 1.0, routes(1, t)) + Z.olive(330, 690, 1.25 * pop(at(u, .3, .6)), -8 + 2 * Math.sin(t * 1.2)); });
shot([26, 2], fly(W, [320, 450, .9], 1.8), function (u, d, t) { return pp() + earth(320, 350, 1.0, routes(1, t)) + Z.olive(330, 690, 1.25, -8 + 2 * Math.sin(t * 1.2)) + chip("بإذن الله", 320, 80, GREEN, at(u, .6, .3), 26); });
// 27 · and you? tell me in the comments
shot(27, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.priceBoard(320, 130, .75, [["سولار", "22.50"], ["بنزين 92", "24.50"]], { title: "إنت حسّيت بإيه؟" }) + comment(320, 620, at(u, .8, 1.6), t); });

// ── opening card: the hook lines (0–3), drawn on the 608×660 card
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS;
  if (li === 0) s += Z.priceBoard(390, 110, .95, [["سولار", "22.50", "كان 20.50"], ["بنزين 92", "24.50"], ["بنزين 80", "22.75"]], { title: "أسعار الوقود" }) + Z.nozzle(260, 540, .82, { drip: 1 }) + Z.upArrow(110, 190, 1.0 + .05 * Math.sin(t * 4));
  else if (li === 1) s += Z.priceBoard(304, 120, .95, [["سولار", "22.50"], ["بنزين 92", "24.50"]], { title: "أسعار الوقود" }) + '<g opacity=".95">' + T("؟", 120, 520, 170, ORANGE, 800) + T("؟", 500, 470, 110, ORANGE, 800) + '</g>';
  else if (li === 2) s += Z.refinery(304, 560, .9, { hit: 1 }) + Z.tanker(304, 620, .5, { hit: 1, fire: 1 });
  else s += Z.globe(304, 330, .95, { col: { EGY: "#e8c48a" } }) + '<g transform="translate(304 330) scale(.95)">' + routes(1, t) + '</g>';
  return s;
};
