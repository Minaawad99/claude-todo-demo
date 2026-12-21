window.CHUNKS = [[0.0, 0.3051, 0.6102], [0.0], [0.0, 0.4565, 0.7391], [0.0, 0.4194], [0.0, 0.5435], [0.0, 0.4603, 0.7778], [0.0, 0.3881, 0.7612], [0.0, 0.2055, 0.5616], [0.0, 0.475], [0.0, 0.3784], [0.0, 0.4615], [0.0, 0.284, 0.5185, 0.6914], [0.0], [0.0, 0.3544, 0.5696, 0.7468], [0.0, 0.2469, 0.4568, 0.7284], [0.0, 0.4706, 0.75], [0.0], [0.0, 0.4035, 0.6842], [0.0, 0.2043, 0.3656, 0.6989, 0.8495], [0.0, 0.475], [0.0, 0.254, 0.619], [0.0, 0.2679, 0.4821, 0.75], [0.0, 0.4286], [0.0, 0.4717], [0.0, 0.3382, 0.7353], [0.0, 0.2738, 0.4762, 0.7976], [0.0, 0.413], [0.0, 0.2206, 0.4706, 0.6618], [0.0, 0.2333, 0.4667, 0.6667, 0.9222], [0.0, 0.4286], [0.0, 0.6304]];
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

// ── «بوابات السوبر ماركت» — the 2D shots. The six Blender shots (gate and sticker teardowns, the strip, the gates from
// above, the checkout pad, the missed pad) are laid over the panel by ../assemble.py; here those stretches are plain paper.
// The 2D drawings follow the same real objects as the Blender models (refs/): an acousto-magnetic pedestal (dark frame,
// two windows, base housing, red alarm cap), the AM label (hollow case, loose metal strip, bias magnet under it), a steel
// tuning fork, and people from the shared kit.

var STEEL = "#3b4048", STEEL_L = "#5a616c", COIL = "#c8743a", REDL = "#d8453a", CASE = "#f2efe6";

// a ring that runs out from (x,y): radius r, fading as it grows
function ring(x, y, r, col, w, op) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="none" stroke="' + col + '" stroke-width="' + (w || 3) + '" opacity="' + clamp(op).toFixed(3) + '"/>'; }
function arcs(x, y, t, col, n, rmax, dir, speed) {   // sound / field arcs running out (dir 1) or coming in (dir -1), on the right side
  var s = ""; for (var i = 0; i < n; i++) { var k = ((t * (speed || .9) + i / n) % 1), r = dir < 0 ? rmax * (1 - k) + 10 : 10 + rmax * k, op = dir < 0 ? k : 1 - k;
    s += '<path d="M' + f(x + r * Math.cos(-.7)) + ' ' + f(y + r * Math.sin(-.7)) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(x + r * Math.cos(.7)) + ' ' + f(y + r * Math.sin(.7)) + '" fill="none" stroke="' + col + '" stroke-width="3.2" stroke-linecap="round" opacity="' + (op * .95).toFixed(3) + '"/>'; }
  return s;
}

// an acousto-magnetic pedestal seen from the front: dark frame with two windows, base housing, red alarm cap.
// o.coil 0..1 copper coil glow, o.col its colour, o.led 0..1 the alarm cap lit
function gate2d(cx, fy, H, o) {
  o = o || {}; var W = H * .34, x0 = cx - W / 2, top = fy - H, pb = fy - H * .1, r = W * .22;
  var rr = function (x, y, w, h, q) { return "M" + f(x + q) + " " + f(y) + " H" + f(x + w - q) + " Q" + f(x + w) + " " + f(y) + " " + f(x + w) + " " + f(y + q) + " V" + f(y + h - q) + " Q" + f(x + w) + " " + f(y + h) + " " + f(x + w - q) + " " + f(y + h) + " H" + f(x + q) + " Q" + f(x) + " " + f(y + h) + " " + f(x) + " " + f(y + h - q) + " V" + f(y + q) + " Q" + f(x) + " " + f(y) + " " + f(x + q) + " " + f(y) + " Z"; };
  var ww = W * .62, wx = cx - ww / 2, h1 = (pb - top) * .4, w1y = top + (pb - top) * .08, w2y = w1y + h1 + (pb - top) * .07, h2 = pb - (pb - top) * .07 - w2y;
  var d = rr(x0, top, W, pb - top, r) + " " + rr(wx, w1y, ww, h1, ww * .18) + " " + rr(wx, w2y, ww, h2, ww * .18);
  var s = '<ellipse cx="' + f(cx) + '" cy="' + f(fy + 2) + '" rx="' + f(W * .9) + '" ry="' + f(W * .12) + '" fill="' + INK + '" opacity=".14"/>';
  // base housing with vents
  s += R(cx - W * .42, pb - 4, W * .84, fy - pb + 4, "#30343b", 2, 4) + '<rect x="' + f(cx - W * .42) + '" y="' + f(pb - 4) + '" width="' + f(W * .84) + '" height="' + f(fy - pb + 4) + '" fill="url(#volSoft)"/>';
  for (var v = 0; v < 5; v++) s += '<path d="M' + f(cx - W * .25 + v * W * .12) + ' ' + f(pb + 6) + ' v' + f(fy - pb - 14) + '" stroke="#1d2025" stroke-width="2.4"/>';
  // the frame
  s += '<path d="' + d + '" fill="' + STEEL + '" fill-rule="evenodd"/><path d="' + d + '" fill="url(#volSoft)" fill-rule="evenodd"/><path d="' + d + '" fill="#000" fill-rule="evenodd" filter="url(#solid)"/>';
  // a light edge down the left side (the shine on the moulded plastic)
  s += '<path d="M' + f(x0 + W * .07) + ' ' + f(top + r) + ' V' + f(pb - r) + '" stroke="' + STEEL_L + '" stroke-width="' + f(W * .05) + '" stroke-linecap="round" opacity=".8"/>';
  // the copper coil inside the frame, glowing when it fires or listens
  if (o.coil > 0) { var cd = rr(x0 + W * .09, top + W * .09, W * .82, pb - top - W * .18, r * .7), col = o.col || COIL;
    s += '<path d="' + cd + '" fill="none" stroke="' + col + '" stroke-width="' + f(W * .09) + '" filter="url(#soft)" opacity="' + (o.coil * .8).toFixed(3) + '"/>' +
         '<path d="' + cd + '" fill="none" stroke="' + col + '" stroke-width="3.4" opacity="' + Math.min(1, .35 + o.coil).toFixed(3) + '"/>'; }
  s += '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  // the alarm cap on top
  var led = o.led || 0, lc = led > 0 ? REDL : "#7a3330";
  s += '<path d="' + rr(x0 + W * .08, top - H * .035, W * .84, H * .05, H * .02) + '" fill="' + lc + '" stroke="' + INK + '" stroke-width="2"/>';
  if (led > 0) s += '<ellipse cx="' + f(cx) + '" cy="' + f(top - H * .01) + '" rx="' + f(W * .7) + '" ry="' + f(H * .06) + '" fill="' + REDL + '" filter="url(#soft)" opacity="' + (led * .7).toFixed(3) + '"/>';
  return s;
}

// a paper shopping bag with the razor box peeking out (hangs from a hand at hx,hy)
function bag(hx, hy, s) {
  s = s || 1; var w = 64 * s, h = 78 * s, x = hx - w / 2, y = hy + 16 * s;
  return R(x + w * .55, y - 16 * s, 22 * s, 30 * s, "#24324d", 1.6, 2) + R(x + w * .58, y - 4 * s, 18 * s, 4 * s, ORANGE, 0) +
    '<path d="M' + f(hx - 14 * s) + ' ' + f(y + 2) + ' Q' + f(hx) + ' ' + f(hy - 4 * s) + ' ' + f(hx + 14 * s) + ' ' + f(y + 2) + '" fill="none" stroke="#8a6a44" stroke-width="' + f(3 * s) + '"/>' +
    R(x, y, w, h, "#c9a77a", 2, 2) + '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#volSoft)"/>' +
    '<path d="M' + f(x + w * .7) + ' ' + f(y) + ' V' + f(y + h) + '" stroke="#a8875c" stroke-width="1.4"/>';
}

// the AM label in a side cut: hollow case, the loose metal strip in the cavity, the bias magnet under it.
// vib 0..1 how hard the strip rings, t time
function stickerCut(cx, cy, Wd, vib, t, mag) {
  var w = Wd, h = w * .16, x = cx - w / 2, y = cy - h / 2, s = "";
  // case body (white plastic) with the cavity
  s += R(x, y, w, h, CASE, 2.4, 10) + '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="10" fill="url(#volSoft)"/>';
  var cx0 = x + w * .05, cw = w * .9, cy0 = y + h * .14, ch = h * .46;
  s += R(cx0, cy0, cw, ch, "#dcd7c9", 1.6, 4) + '<rect x="' + f(cx0) + '" y="' + f(cy0) + '" width="' + f(cw) + '" height="' + f(ch) + '" fill="url(#volIn)"/>';
  // the strip, loose in the cavity: it bows and rings
  var sy = cy0 + ch * .58, amp = vib * ch * .3, d = "";
  for (var i = 0; i <= 40; i++) { var u = i / 40, px = cx0 + cw * .04 + cw * .92 * u, py = sy + Math.sin(u * Math.PI) * amp * Math.sin(t * 38); d += (i ? " L" : "M") + f(px) + " " + f(py); }
  s += '<path d="' + d + '" stroke="#8d939a" stroke-width="' + f(ch * .2) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#d6dade" stroke-width="' + f(ch * .07) + '" fill="none" stroke-linecap="round" transform="translate(0 ' + f(-ch * .05) + ')"/>';
  // the bias magnet under the cavity
  var my = y + h * .7, mh = h * .16;
  s += R(cx0 + cw * .02, my, cw * .96, mh, mag == null ? "#5b5f58" : mag, 1.8, 2) + '<rect x="' + f(cx0 + cw * .02) + '" y="' + f(my) + '" width="' + f(cw * .96) + '" height="' + f(mh) + '" fill="url(#vol)"/>' +
       T("N", cx0 + cw * .06, my + mh * .82, mh * .8, "#fff", 800) + T("S", cx0 + cw * .94, my + mh * .82, mh * .8, "#fff", 800);
  return { svg: s, strip: [cx, sy], magnet: [cx, my + mh / 2], top: y, bottom: y + h, x0: cx0, x1: cx0 + cw, my: my + mh / 2 };
}

// a steel tuning fork: stem, the U and two long prongs that spread a little as they ring
function fork(cx, by, H, a, t) {
  var pw = H * .07, gap = H * .09, L = H * .6, sy = by - H * .3, s = "";
  var prong = function (sg) {   // sg -1 left, +1 right
    var x = cx + sg * (gap / 2 + pw / 2), off = sg * a * Math.sin(t * 46) * H * .025, pts = [];
    pts.push([x - pw / 2, sy], [x + pw / 2, sy], [x + pw / 2 + off, sy - L], [x - pw / 2 + off, sy - L]);
    return '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="#b8bec6" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/><path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="url(#vol)"/>' +
      '<path d="M' + f(x - pw * .2) + ' ' + f(sy - 6) + ' L' + f(x - pw * .2 + off) + ' ' + f(sy - L + 8) + '" stroke="#eef1f4" stroke-width="' + f(pw * .18) + '" stroke-linecap="round"/>';
  };
  // the U (bow)
  var uw = gap + pw * 2, ud = "M" + f(cx - uw / 2) + " " + f(sy) + " Q" + f(cx - uw / 2) + " " + f(sy + uw * .75) + " " + f(cx) + " " + f(sy + uw * .75) + " Q" + f(cx + uw / 2) + " " + f(sy + uw * .75) + " " + f(cx + uw / 2) + " " + f(sy) + " L" + f(cx + uw / 2 - pw) + " " + f(sy) + " Q" + f(cx + uw / 2 - pw) + " " + f(sy + uw * .42) + " " + f(cx) + " " + f(sy + uw * .42) + " Q" + f(cx - uw / 2 + pw) + " " + f(sy + uw * .42) + " " + f(cx - uw / 2 + pw) + " " + f(sy) + " Z";
  s += R(cx - pw * .38, sy + uw * .7, pw * .76, by - sy - uw * .7, "#9aa1aa", 2, 3) + '<rect x="' + f(cx - pw * .38) + '" y="' + f(sy + uw * .7) + '" width="' + f(pw * .76) + '" height="' + f(by - sy - uw * .7) + '" fill="url(#vol)"/>';
  s += C(cx, by, pw * .55, "#9aa1aa", 2);
  s += '<path d="' + ud + '" fill="#b8bec6" stroke="' + INK + '" stroke-width="2.2"/><path d="' + ud + '" fill="url(#vol)"/>';
  s += prong(-1) + prong(1);
  return { svg: s, tipL: [cx - gap / 2 - pw / 2, sy - L], tipR: [cx + gap / 2 + pw / 2, sy - L], hit: [cx + gap / 2 + pw, sy - L * .55] };
}
// a rubber mallet: wooden handle, dark rubber head; ang = swing angle (deg) about the grip at gx,gy
function mallet(gx, gy, len, ang) {
  return G('rotate(' + f(ang) + ' ' + f(gx) + ' ' + f(gy) + ')', R(gx - 5, gy - len, 10, len, "#b88a5a", 1.8, 4) + '<rect x="' + f(gx - 5) + '" y="' + f(gy - len) + '" width="10" height="' + f(len) + '" fill="url(#vol)"/>' +
    '<ellipse cx="' + f(gx) + '" cy="' + f(gy - len - 14) + '" rx="22" ry="26" fill="#3a2d2a" stroke="' + INK + '" stroke-width="2"/><ellipse cx="' + f(gx) + '" cy="' + f(gy - len - 14) + '" rx="22" ry="26" fill="url(#vol)"/>');
}
// the checkout deactivator pad from above: dark plate, ribs, steel trim
function pad2d(cx, cy, w) {
  var s = R(cx - w / 2 - 8, cy - w / 2 - 8, w + 16, w + 16, "#b9bcc0", 2, 6) + R(cx - w / 2, cy - w / 2, w, w, "#23262b", 1.6, 3) + '<rect x="' + f(cx - w / 2) + '" y="' + f(cy - w / 2) + '" width="' + f(w) + '" height="' + f(w) + '" fill="url(#volSoft)"/>';
  for (var i = 1; i < 8; i++) s += '<path d="M' + f(cx - w * .4) + ' ' + f(cy - w / 2 + w * i / 8) + ' H' + f(cx + w * .4) + '" stroke="#454a52" stroke-width="2.4"/>';
  return s;
}
// the razor box from above with its sticker
function box2d(cx, cy, w) { var h = w * .52; return R(cx - w / 2, cy - h / 2, w, h, "#24324d", 2, 5) + '<rect x="' + f(cx - w / 2) + '" y="' + f(cy - h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" fill="url(#volSoft)"/>' + R(cx - w / 2, cy + h * .22, w, h * .12, ORANGE, 0) + R(cx - w * .32, cy - h * .2, w * .64, h * .26, CASE, 1.6, 3) + R(cx - w * .26, cy - h * .13, w * .52, h * .1, "#c8ccd0", 1, 1); }
function ear(x, y, s) {   // a human ear in profile (outer rim, inner fold, canal)
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', '<path d="M-6 -30 C14 -36 26 -18 22 0 C19 14 10 18 8 28 C6 36 -6 38 -10 30 C-14 22 -6 16 -8 6 C-10 -4 -20 -22 -6 -30 Z" fill="' + SKIN + '" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<path d="M-6 -30 C14 -36 26 -18 22 0 C19 14 10 18 8 28 C6 36 -6 38 -10 30 C-14 22 -6 16 -8 6 C-10 -4 -20 -22 -6 -30 Z" fill="url(#vol)"/><path d="M-2 -20 C10 -22 14 -10 12 0 C10 8 2 10 2 18" fill="none" stroke="' + SKIN2 + '" stroke-width="3"/>' + C(2, 4, 4, "#8f5a44", 1.4));
}

function blank() { return paper(); }
// chunk start, in seconds into the line's own shot
function ck(line, c) { var l = LN[line], ch = window.CHUNKS[line]; return (l.end - l.start) * (ch[c] || 0); }

// ── panel shots ──
// lines 4–5: Blender shot 1 (gate teardown, first half)
shot(4, still(320, 393, 1), blank);

// line 6: the coil is the ear and the mouth: it shouts a pulse, goes quiet and listens. A trace of it below.
shot(6, holdFly([320, 393, 1], [320, 470, 1.15], 2.2, 1.8), function (u, d, t) {
  var P = 1.3, ph = (u % P) / P, fire = ph < .3, s = paper();
  var gx = 150, fy = 470, H = 330;
  var col = fire ? COIL : BLUE, glow = fire ? 1 - ph / .3 * .3 : .45 + .3 * Math.sin(t * 9);
  s += appear(at(u, 0, .4), gate2d(gx, fy, H, { coil: glow, col: col }));
  // pulse rings out while firing, small rings coming back while it listens
  var cy = fy - H * .5;
  if (fire) s += arcs(gx + 40, cy, ph * 2.6, ORANGE, 3, 300, 1, 1);
  else s += arcs(gx + 40, cy, (ph - .3) * 1.6, BLUE, 2, 150, -1, 1);
  s += appear(at(u, .3, .3), tag(fire ? "يزعق" : "يسكت ويسمع", 440, 160, 1, 30, fire ? ORANGE : BLUE));
  // the trace: pulse bursts (orange), then silence with the small ring heard in it (blue)
  var gx0 = 60, gw = 520, gy = 620, span = 3.9, tr = '<g data-flat="1">' + '<path d="M' + gx0 + ' ' + gy + ' H' + (gx0 + gw) + '" stroke="' + INK + '" stroke-width="1.6"/>';
  var pts = "", prev = null;
  for (var x = 0; x <= gw; x += 2) { var tt = x / gw * span; if (tt > u) break; var q = (tt % P) / P, y;
    if (q < .3) y = Math.sin(tt * 90) * 46; else y = Math.sin(tt * 90) * 12 * Math.exp(-(q - .3) * 6);
    var c = q < .3 ? ORANGE : BLUE; if (prev !== c) { if (pts) tr += '<path d="' + pts + '" fill="none" stroke="' + prev + '" stroke-width="2.4"/>'; pts = ""; prev = c; }
    pts += (pts ? " L" : "M") + f(gx0 + x) + " " + f(gy + y); }
  if (pts) tr += '<path d="' + pts + '" fill="none" stroke="' + prev + '" stroke-width="2.4"/>';
  tr += R(gx0, gy - 96, 16, 16, ORANGE, 0) + T("نبضة", gx0 + 70, gy - 82, 20, ORANGE, 800) + R(gx0 + 150, gy - 96, 16, 16, BLUE, 0) + T("سكوت… وسمع", gx0 + 260, gy - 82, 20, BLUE, 800) + '</g>';
  s += appear(at(u, .2, .4), tr);
  return s;
});

// lines 7–8: Blender shot 1 (second half). Lines 9–14: Blender shots 2 and 3
shot(7, still(320, 393, 1), blank);

// line 15: the bias magnet under the strip tunes it to that one note
shot(15, holdFly([320, 393, 1], [320, 400, 1.12], 1.6, 1.8), function (u, d, t) {
  var s = paper(), K = stickerCut(320, 400, 470, .5 + .2 * Math.sin(t * 3), t);
  s += appear(at(u, 0, .4), K.svg);
  // field lines from the magnet's ends arching over the strip
  var fl = ""; [60, 95, 130].forEach(function (hh, i) { var d = "M" + f(K.x0 + 14) + " " + f(K.my) + " C" + f(K.x0 - 20 - i * 8) + " " + f(K.top - hh) + " " + f(K.x1 + 20 + i * 8) + " " + f(K.top - hh) + " " + f(K.x1 - 14) + " " + f(K.my);
    fl += draw(d, at(u, .5 + i * .15, .8), BLUE, 2.4, ' stroke-dasharray="8 7" stroke-dashoffset="' + f(-t * 30) + '" opacity=".85"'); });
  s += fl;
  s += label(K.x0 + 80, K.my, 200, 540, "مغناطيس صغير", OLIVE, at(u, .4, .6), 24) + label(K.x1 - 90, K.strip[1], 470, 610, "الشريط", INK, at(u, .8, .6), 24);
  s += appear(at(u, 1.4, .4), numBox("58,000", 320, 170, 1, 34)) + appear(at(u, 1.6, .4), T("مرة في الثانية، مظبوطة", 320, 222, 20, BLUE, 700));
  return s;
});

// line 16: walking through the gates with the bag
shot(16, still(320, 393, 1), function (u, d, t) {
  var s = paper(), fy = 640, x = 250 + u * 170, ph = u * Math.PI * 2 * 1.7;
  s += gate2d(360, fy - 30, 300, { coil: .3 + .2 * Math.sin(t * 9), col: COIL });
  var o = Object.assign({ x: x, s: .8, dir: 1, lean: 3, breath: (Math.sin(t * 2) + 1) / 2, face: { eyes: 1, mouth: "neutral" }, outfit: "casual" }, walkPose(ph, 1));
  o.y = sideHipY(o, fy); var P = PERSON.side(o);
  s += P.svg; var wr = P.joints.wrist; if (wr) s += bag(wr[0], wr[1], .9);
  s += gate2d(430, fy + 20, 310, { coil: .3 + .2 * Math.sin(t * 9), col: COIL });
  return s;
});

// lines 17–18: Blender shot 4
shot(17, still(320, 393, 1), blank);

// line 19: like a tuning fork: strike it once and it keeps ringing
shot(19, holdFly([320, 400, 1], [330, 320, 1.25], 1.2, 1.1), function (u, d, t) {
  var s = paper(), hit = .45, a = u < hit ? 0 : Math.exp(-(u - hit) * .25), F = fork(300, 690, 600, a, t);
  s += F.svg;
  var sw = u < hit ? lerp(-40, 0, ease(u / hit)) : -18 * ease((u - hit) / .5);
  s += mallet(520, 520, 150, sw - 40);
  if (u > hit) { s += arcs(F.tipR[0] + 20, F.tipR[1] + 40, u, ORANGE, 3, 200, 1, .8) + G("scale(-1 1) translate(-600 0)", arcs(600 - F.tipL[0] + 20, F.tipL[1] + 40, u + .3, ORANGE, 3, 200, 1, .8)); }
  s += label(F.hit[0], F.hit[1], 470, 300, "تخبطها مرة", ORANGE, at(u, hit, .5), 24);
  s += appear(at(u, 1.3, .4), tag("وتفضل ترن", 140, 600, 1, 30, ORANGE));
  return s;
});

// lines 20–25: Blender shots 4, 5 and 6
shot(20, still(320, 393, 1), blank);

// line 26: many think the gate checks the receipt. No.
shot(26, still(320, 393, 1), function (u, d, t) {
  var s = paper(), fy = 690, no = d - .75;
  s += gate2d(500, fy, 380, { coil: .25 });
  var P = PERSON.front({ x: 220, y: fy - 214, s: .82, legs: "stand", outfit: "casual", breath: (Math.sin(t * 2) + 1) / 2,
    face: { mouth: u > no ? "o" : "smile", brows: u > no ? "raised" : "neutral", look: [.7, -.2] }, head: { turn: .35 },
    arms: [{ rel: [-10, 150], hand: "relaxed", bend: -1 }, { to: [330, fy - 330], hand: "relaxed", bend: 1, rot: -80 }] });
  s += P.svg;
  // the receipt in his raised hand
  var rx = 336, ry = fy - 372;
  s += G('rotate(-8 ' + rx + ' ' + ry + ')', R(rx - 26, ry - 70, 52, 96, "#fbf8f0", 1.8, 2) + (function () { var q = ""; for (var i = 0; i < 7; i++) q += '<path d="M' + (rx - 18) + ' ' + (ry - 56 + i * 11) + ' h' + (i % 3 ? 30 : 22) + '" stroke="#9a9384" stroke-width="2"/>'; return q; })() + '<path d="M' + (rx - 26) + ' ' + (ry + 26) + ' l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l4 4" fill="none" stroke="' + INK + '" stroke-width="1.6"/>');
  // the "look" the myth imagines: a dashed sight line from the gate to the receipt
  s += draw("M" + 470 + " " + (fy - 330) + " L" + (rx + 30) + " " + (ry - 20), at(u, .3, .8) * (u > no ? 0 : 1), MUTE, 2.4, ' stroke-dasharray="7 7"');
  s += appear(at(u, .6, .4) * (u > no ? 0 : 1), tag("الفاتورة؟", 470, 150, 1, 28, INK));
  s += cross(rx, ry - 20, 1.4, at(u, no, .45));
  return s;
});

// line 27: in short — four steps, one per caption chunk
shot(27, still(320, 393, 1), function (u, d, t) {
  var s = paper(), tiles = [[170, 230], [470, 230], [170, 560], [470, 560]], k0 = [.2, ck(27, 1) + .1, ck(27, 2) + .1, ck(27, 3) + .1];
  var names = ["نبضة", "شريط بيرن", "بوابة بتسمع", "الدفع بيسكّته"], cols = [ORANGE, BLUE, BLUE, ORANGE];
  tiles.forEach(function (p, i) {
    var k = at(u, k0[i], .45); if (k <= 0) return; var x = p[0], y = p[1], g = "";
    g += '<rect x="' + (x - 135) + '" y="' + (y - 145) + '" width="270" height="290" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>';
    if (i === 0) g += gate2d(x - 50, y + 100, 200, { coil: .7 + .3 * Math.sin(t * 10) }) + arcs(x - 20, y, t, ORANGE, 3, 110, 1, 1);
    if (i === 1) g += G('translate(' + x + ' ' + (y + 10) + ') scale(.42) translate(-320 -400)', stickerCut(320, 400, 540, .8, t).svg) + arcs(x + 40, y - 10, t, BLUE, 3, 90, 1, 1.2);
    if (i === 2) g += gate2d(x - 50, y + 100, 200, { coil: .6, col: BLUE }) + arcs(x - 20, y, t, BLUE, 3, 110, -1, 1);
    if (i === 3) g += pad2d(x, y + 15, 150) + box2d(x, y + 10, 120) + cross(x + 70, y - 70, .7, at(u, k0[i] + .5, .4));
    g += callout(String(i + 1), x - 112, y - 122, 1, 16) + T(names[i], x + 10, y + 128, 24, cols[i], 800);
    s += appear(k, g);
  });
  return s;
});

// line 28: the strip rings right beside you — about three times higher than your ears can hear
shot(28, holdFly([320, 393, 1], [320, 330, 1.12], ck(28, 2) + .2, 1.8), function (u, d, t) {
  var s = paper(), fy = 650;
  // a man walking in place on the panel floor, the bag ringing by his side, his ear hearing nothing
  var ph = t * Math.PI * 2 * 1.2, o = Object.assign({ x: 200, s: .72, dir: 1, lean: 3, breath: (Math.sin(t * 2) + 1) / 2, face: { eyes: 1, mouth: "neutral" }, outfit: "casual" }, walkPose(ph, .8));
  o.y = sideHipY(o, fy); var P = PERSON.side(o); s += appear(at(u, 0, .4), P.svg);
  var wr = P.joints.wrist; if (wr) { s += bag(wr[0], wr[1], .85); s += arcs(wr[0] + 30, wr[1] + 50, t, BLUE, 3, 120, 1, 1.4); }
  // the chart: what the ear hears (20 to 20,000 a second) and where the strip rings (58,000), on a log scale
  var x0 = 80, x1 = 570, y = 190, lg = function (v) { return x0 + (x1 - x0) * (Math.log10(v) - 1) / (5 - 1); };
  var c = '<g data-flat="1">' + draw("M" + x0 + " " + y + " H" + x1, at(u, .3, .6), INK, 2.2);
  [10, 100, 1000, 10000, 100000].forEach(function (v, i) { c += '<path d="M' + f(lg(v)) + ' ' + (y - 8) + ' v16" stroke="' + INK + '" stroke-width="1.6" opacity="' + at(u, .4 + i * .08, .3).toFixed(2) + '"/>'; });
  var kb = at(u, .8, .6);
  c += '<rect x="' + f(lg(20)) + '" y="' + (y - 26) + '" width="' + f((lg(20000) - lg(20)) * kb) + '" height="20" fill="' + OLIVE + '" opacity=".85"/>';
  c += appear(kb, T("اللي ودنك بتسمعه", (lg(20) + lg(20000)) / 2, y - 40, 22, OLIVE, 800) + N("20,000", lg(20000), y + 40, 22, INK));
  var km = at(u, ck(28, 2), .5);
  c += appear(km, '<path d="M' + f(lg(58000)) + ' ' + (y - 60) + ' V' + (y + 6) + '" stroke="' + ORANGE + '" stroke-width="4"/>' + C(lg(58000), y - 64, 8, ORANGE, 2) + T("الشريط: 58,000", lg(58000) + 20, y - 84, 22, ORANGE, 800, "start"));
  var ka = at(u, ck(28, 3), .6);
  c += arrow(lg(20000), y + 70, lg(20000) + (lg(58000) - lg(20000)) * ka, y + 70, ORANGE, 3, ka) + appear(ka, N("×3", (lg(20000) + lg(58000)) / 2, y + 108, 30, ORANGE));
  s += c + '</g>';
  var hy = fy - 400 * .72 * .91; s += label(203, hy, 300, hy - 40, "ودنك مش سامعاه", MUTE, at(u, 1.2, .6), 22);
  return s;
});

// ── the cards ──
SCENE.bumper = function (u, t) {
  var P = 1.1, ph = (u % P) / P;
  return gate2d(90, 205, 150, { coil: ph < .35 ? 1 : .4, col: ph < .35 ? COIL : BLUE }) + (ph < .35 ? arcs(110, 130, ph * 2.8, ORANGE, 2, 70, 1, 1) : arcs(110, 130, ph * 1.6, BLUE, 2, 50, -1, 1));
};
SCENE.outro = function (svg, u, t) {
  var s = gate2d(110, 262, 230, { coil: .5 + .3 * Math.sin(t * 8) }) + G('translate(300 150) scale(.38) translate(-320 -400)', stickerCut(320, 400, 540, .7, t).svg) + arcs(350, 130, t, BLUE, 2, 70, 1, 1.2) + pad2d(490, 160, 140) + box2d(490, 156, 110);
  return s + callout("1", 60, 40, ease(u / .3)) + callout("2", 230, 95, ease(u / .3 - .5)) + callout("3", 420, 70, ease(u / .3 - 1));
};
