window.CHUNKS = [[0.0, 0.4545], [0.0, 0.463, 0.6852], [0.0, 0.5588], [0.0, 0.4194], [0.0, 0.3091, 0.6], [0.0, 0.5455], [0.0, 0.2281, 0.5789], [0.0, 0.3051, 0.5424, 0.7288], [0.0, 0.2553, 0.6596], [0.0, 0.5], [0.0], [0.0, 0.3902, 0.7561], [0.0, 0.5], [0.0, 0.6562], [0.0, 0.5532], [0.0, 0.2766, 0.6383], [0.0, 0.439], [0.0, 0.4035, 0.7544], [0.0, 0.25, 0.625], [0.0, 0.2963, 0.5741, 0.9444], [0.0, 0.5581], [0.0, 0.2759, 0.6034], [0.0, 0.4524, 0.619], [0.0, 0.2941, 0.6275], [0.0, 0.2889, 0.4889], [0.0, 0.2679, 0.4643, 0.7143], [0.0, 0.1233, 0.3562, 0.6849], [0.0, 0.5833], [0.0, 0.6304]];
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

// ── «الكسر اللي مالوش عضم» — shots. Drawings in draw.js (PF.*, traced from Gray's plates 1155 / 1158 and real photos,
// see ../refs/SOURCES.md), people from the shared person kit, the link hook from the shared link-hook kit.
// Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about.
// The life is in the drawing: the sponge pulses with blood, the body breathes, the pressure needle trembles.
var Z = PF, PC = Z.C, MUTE = "#6d6a64";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function arrowC(d, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; return draw(d, k, ORANGE, 6) + (k > .95 ? '' : ''); }
function arrowHead(x, y, ang, k) { if (k < .9) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ')', '<path d="M-14 -11 L8 0 L-14 11 Z" fill="' + ORANGE + '"/>'); }
// the scenes, each in one place so a crossfade never jumps
function XS(o, s) { return Z.crossSection(320, 390, s || 1.28, o || {}); }                       // the transverse section, full panel
function SIDE(o) { return Z.shaft(-20, 500, 1.0, Object.assign({ e: 1, a0: -14 }, o || {})); }    // the shaft from the side, atlas view
function BENT(b, o) { return Z.shaft(-10, 640, .9, Object.assign({ e: 1, a0: -58 + 0 * b, bend: 62 * b, at: 210, bw: 45 }, o || {})); }
function rings(x, y, s, k) { k = pop(k == null ? 1 : k); if (k <= 0) return "";
  var r = function (cx, rot) { return '<ellipse cx="' + cx + '" cy="0" rx="46" ry="46" fill="none" stroke="#8a6a1e" stroke-width="17" transform="rotate(' + rot + ' ' + cx + ' 0)"/><ellipse cx="' + cx + '" cy="0" rx="46" ry="46" fill="none" stroke="#e2b54c" stroke-width="12" transform="rotate(' + rot + ' ' + cx + ' 0)"/><path d="M' + (cx - 30) + ' -30 A42 42 0 0 1 ' + (cx + 10) + ' -44" stroke="#fff5cf" stroke-width="4" fill="none" opacity=".8"/>'; };
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * k) + ')', '<ellipse cx="0" cy="62" rx="90" ry="10" fill="#2a2016" opacity=".12"/>' + r(-26, -12) + r(26, 12)); }
function clock(x, y, s, t, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var a = t * 60, b = t * 5;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * k) + ')', Z.solid(Z.ell(0, 0, 62, 62, 24), "#fbf8f1", 3) + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var q2 = i * Math.PI / 6; return '<path d="M' + f(Math.cos(q2) * 50) + ' ' + f(Math.sin(q2) * 50) + ' L' + f(Math.cos(q2) * 56) + ' ' + f(Math.sin(q2) * 56) + '" stroke="' + INK + '" stroke-width="' + (i % 3 ? 2 : 4) + '"/>'; }).join("") +
    '<path d="M0 0 L0 -44" stroke="' + ORANGE + '" stroke-width="4" stroke-linecap="round" transform="rotate(' + f(a) + ')"/><path d="M0 0 L0 -30" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" transform="rotate(' + f(b) + ')"/><circle r="6" fill="' + INK + '"/>'); }
function hit(x, y, k) { if (k <= 0) return ""; var s = pop(k); return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', '<path d="M-36 0 L-12 -10 L-20 -38 L4 -16 L22 -42 L22 -10 L48 -6 L22 8 L32 34 L6 18 L-8 42 L-10 14 Z" fill="#f5d36a" stroke="' + ORANGE + '" stroke-width="3" stroke-linejoin="round"/>'); }

// 4 · «طب هو جوّاه إيه؟» — the atlas side view, then the cut through it
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + SIDE({}) + '<path d="M300 300 L300 640" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="10 8" opacity="' + f(at(u, .3, .4)) + '"/>' + q(520, 650, at(u, .2, .3)); });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + XS({}) + label(220, 360, 120, 130, "إسفنج", BLUE, at(u, .3, .5), 24); }, { tr: "in" });
shot([4, 2], fly(W, [230, 380, 1.55], 1.8), function (u, d, t) { return pp() + XS({}) + label(220, 360, 120, 130, "إسفنج", BLUE, 1, 24) + label(420, 330, 470, 150, "الأجسام الكهفية", ORANGE, at(u, .6, .5), 22); });
// 5 · wrapped in a very tough sheath: the tunica albuginea
shot(5, fly([230, 380, 1.55], W, 1.8), function (u, d, t) { return pp() + XS({}) + label(116, 372, 120, 150, "غشا جامد", OLIVE, at(u, 1.4, .5), 24); });
shot([5, 1], fly(W, [150, 380, 2.0], 1.8), function (u, d, t) { return pp() + XS({}) + label(116, 372, 150, 250, "الغلالة البيضا", BLUE, at(u, .9, .5), 22); });
// 6 · in erection, blood fills the sponge and the pressure climbs
shot(6, fly([150, 380, 2.0], W, 1.8), function (u, d, t) { return pp() + XS({ e: 0 }) + chip("وقت الانتصاب", 320, 70, ORANGE, at(u, .3, .3)); });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) { var e = at(u, 0, 1.6); return pp() + XS({ e: e }) + chip("وقت الانتصاب", 320, 70, ORANGE, 1) + label(230, 380, 110, 690, "الدم", "#a0302c", at(u, .5, .5), 26); });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + XS({ e: 1 }) + Z.gauge(540, 680, .75, { k: .2 + .35 * at(u, .1, 1.5) }) + chip("الضغط", 420, 700, ORANGE, at(u, 0, .3), 20); });
// 7 · the sheath, about 2 mm thick… stretches and thins to a quarter of a millimetre
function both(u, e2) { return chip("عادي", 320, 46, MUTE, 1, 20) + Z.crossSection(320, 210, .68, { e: 0 }) + chip("وقت الانتصاب", 320, 400, ORANGE, 1, 20) + Z.crossSection(320, 590, .78, { e: e2 == null ? 1 : e2 }); }
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + both(u); });
shot([7, 1], fly(W, [210, 210, 2.1], 1.8), function (u, d, t) { return pp() + both(u) + label(222, 205, 170, 140, "2 ملّي", BLUE, at(u, 1.3, .5), 16); }, { tr: "in" });
shot([7, 2], fly([210, 210, 2.1], [200, 590, 2.1], 1.8), function (u, d, t) { return pp() + both(u) + label(222, 205, 170, 140, "2 ملّي", BLUE, 1, 16); });
shot([7, 3], still(200, 590, 2.1), function (u, d, t) { return pp() + both(u) + label(203, 586, 160, 650, "ربع ملّي", ORANGE, at(u, .2, .5), 16); });
// 8 · like a balloon: the more you blow it up, the thinner the rubber
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.balloon(320, 300, 1.15, { k: .15 + .1 * Math.sin(t * 2) * 0, cut: 1 }) + chip("جلد تخين", 320, 720, MUTE, at(u, .3, .3)); });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = .15 + .85 * at(u, 0, 2.0); return pp() + Z.balloon(320, 300, 1.15, { k: k, cut: 1 }); });
shot([8, 2], fly(W, [320, 560, 1.6], 1.8), function (u, d, t) { return pp() + Z.balloon(320, 300, 1.15, { k: 1, cut: 1 }) + chip("جلد رفيع", 470, 650, ORANGE, at(u, 1.0, .3), 20); });
// 9–10 · the link in bio (the shared hook): the balloon blurs, the phone comes up, a finger taps; then back to the balloon
function balloonScene() { return pp() + Z.balloon(320, 300, 1.15, { k: 1, cut: 1 }); }
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(balloonScene(), u, { phase: "in" }); });
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(balloonScene(), u, { phase: "out" }); });
// 11 · «طب بيتكسر إزاي؟» — bent suddenly while erect
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + BENT(0) + q(520, 220, at(u, .2, .3)); }, { tr: "fade" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { var b = at(u, .1, .7); return pp() + BENT(b) + arrowC("M470 360 C540 420 540 520 470 590", at(u, 0, .6)) + arrowHead(470, 590, 130, at(u, 0, .6)) + chip("فجأة", 540, 300, ORANGE, at(u, .3, .3)); });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + BENT(1) + chip("فجأة", 540, 300, ORANGE, 1); });
// 12 · the pressure inside jumps more than tenfold
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + BENT(1) + Z.gauge(500, 150, 1, { k: .3 + .66 * at(u, .2, 1.4) }); });
shot([12, 1], fly(W, [500, 190, 1.7], 1.8), function (u, d, t) { return pp() + BENT(1) + Z.gauge(500, 150, 1, { k: .96 }) + chip("×10", 500, 260, ORANGE, at(u, .8, .3), 26); });
// 13 · the thin sheath tears… and you hear «crack»
shot(13, fly([500, 190, 1.7], [200, 470, 1.5], 1.8), function (u, d, t) { return pp() + BENT(1, { tear: at(u, 1.2, .5) }) + Z.gauge(500, 150, 1, { k: .96 }); });
shot([13, 1], still(200, 470, 1.5), function (u, d, t) { return pp() + BENT(1, { tear: 1 }) + Z.gauge(500, 150, 1, { k: .2 }) + tag("طق!", 300, 380, at(u, 0, .3), 34, ORANGE); });
// 14 · in a second the erection is gone… and blood spreads under the skin
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + XS({ e: 1 - .8 * at(u, .2, 1.2), tear: 1, hema: .2 }) + label(150, 410, 110, 640, "التمزق", "#a0302c", at(u, .2, .5), 24); }, { tr: "fade" });
shot([14, 1], fly(W, [170, 450, 1.6], 1.8), function (u, d, t) { return pp() + XS({ e: .2, tear: 1, hema: .2 + .8 * at(u, .2, 2) }) + label(150, 470, 200, 640, "دم تحت الجلد", "#a0302c", at(u, 1.2, .5), 20); });
// 15 · it swells and turns purple: «the eggplant»
function EGG(k, o) { return Z.shaft(-40, 330, 1.0, Object.assign({ e: .35, swell: k, bruise: .2 + .8 * k, a0: 16, bend: -34 * k, at: 240, bw: 90 }, o || {})); }
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + EGG(at(u, 0, 2.0)); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + EGG(1) + label(260, 440, 300, 660, "دم تحت الجلد", BLUE, at(u, .2, .5), 22); });
shot([15, 2], fly(W, [300, 330, 1.3], 1.8), function (u, d, t) { return pp() + EGG(1) + chip("شكل الباذنجانة", 330, 170, "#5d3b72", at(u, .2, .3), 24); });
// 16 · «طب ده بيحصل إمتى؟» — most cases, in bed
function BED(t, o) { return Z.bed(330, 600, 1.1, { w: 560 }) + PERSON.side(Object.assign({ x: 340, y: 510, s: 1.05, rot: -90, dir: 1, breath: .5 + .5 * Math.sin(t * 1.4), face: { eyes: 0 } }, o || {})).svg; }
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + BED(t) + q(520, 260, at(u, .2, .3)); });
shot([16, 1], fly(W, [330, 520, 1.25], 1.8), function (u, d, t) { return pp() + BED(t) + chip("في السرير", 330, 330, ORANGE, at(u, .8, .3), 24); });
// 17 · a sudden bend… against something hard, like the pubic bone
function KNOCK(k, b) { return Z.pubis(130, 360, 2.0, {}) + Z.shaft(680 + 90 * (1 - k), 420, .82, { e: 1, a0: 180, bend: -46 * b, at: 240, bw: 40 }); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.1), b = at(u, 1.0, .4); return pp() + KNOCK(k, b) + hit(270, 360, at(u, 1.05, .3)); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + KNOCK(1, 1) + hit(270, 360, 1) + chip("حاجة جامدة", 420, 200, ORANGE, at(u, .1, .3)); });
shot([17, 2], fly(W, [170, 360, 1.5], 1.8), function (u, d, t) { return pp() + KNOCK(1, 1) + label(140, 300, 140, 120, "عضمة الحوض", OLIVE, at(u, .6, .5), 22); });
// 18 · most often in marital sex… when the movement is rough
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rings(320, 330, 1.6, at(u, .1, .6)); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rings(320, 330, 1.6, 1) + chip("العلاقة الزوجية", 320, 560, OLIVE, at(u, 0, .3)); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rings(320, 330, 1.6, 1) + chip("العلاقة الزوجية", 320, 560, OLIVE, 1) + chip("حركة عنيفة", 320, 640, ORANGE, at(u, 0, .3)) + Z.gauge(520, 140, .7, { k: .85 }); });
// 19 · many think it only happens then… no
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rings(320, 330, 1.6, 1) + chip("بس كده؟", 320, 560, MUTE, at(u, .2, .3)); });
shot([19, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rings(320, 330, 1.6, 1) + cross(320, 330, 2.6, at(u, 0, .5)) + chip("لأ", 320, 600, ORANGE, at(u, .2, .3), 34); });
// 20 · in our region, most cases come from something else entirely
shot(20, fly([320, 393, .9], [330, 393, 1.15], 1.8), function (u, d, t) { return pp() + globe(320, 380, 230, 22 + (t - LN[20].start) * 1.5, 24, { dot: [31.2, 30.0] }) + chip("منطقتنا", 470, 245, ORANGE, at(u, .6, .3)); }, { tr: "fade" });
shot([20, 1], still(330, 393, 1.15), function (u, d, t) { return pp() + globe(320, 380, 230, 22 + (t - LN[20].start) * 1.5, 24, { dot: [31.2, 30.0] }) + chip("منطقتنا", 470, 245, ORANGE, 1) + q(160, 200, at(u, .1, .3)); });
// 21 · bending it by hand to make it go down… or rolling onto it asleep
function HANDB(k) { var b = at(k, 0, 1); return Z.shaft(-30, 470, .95, { e: 1, a0: -10, bend: 30 * b, at: 300, bw: 70 }) + G('translate(' + f(14 * b) + ' ' + f(36 * b) + ')', PERSON.handTap([360, 418], 1.35, 1.0, { sleeve: "#7d8fa6" })); }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + HANDB(u * .9) + cross(130, 650, 1.2, at(u, 1.2, .5)); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + HANDB(1) + cross(130, 650, 1.2, 1) + chip("غلط", 270, 650, ORANGE, at(u, 0, .3)); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { var r = at(u, .3, 1.2); return pp() + BED(t, { rot: -90 + 12 * r, y: 510 - 10 * r }) + draw("M200 300 C260 250 380 250 440 300", at(u, 0, .6), ORANGE, 5) + arrowHead(440, 300, 40, at(u, 0, .6)); }, { tr: "fade" });
// 22 · if it happens: emergency, surgery within 24 hours
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + XS({ e: .3, tear: 1, hema: .6 }, 1.1) + chip("طوارئ", 320, 70, "#a0302c", at(u, .3, .3), 30); }, { tr: "fade" });
shot([22, 1], fly(W, [170, 420, 1.6], 1.8), function (u, d, t) { var k = at(u, .4, 1); return pp() + XS(k > .5 ? { e: .3, tear: .2, suture: 1 } : { e: .3, tear: 1, hema: .6 }, 1.1) + label(160, 380, 150, 560, "خياطة الغلالة", "#2c3e6b", at(u, 1.1, .5), 20); });
shot([22, 2], fly([170, 420, 1.6], W, 1.8), function (u, d, t) { return pp() + XS({ e: .3, tear: .2, suture: 1 }, 1.1) + clock(500, 640, 1, t, at(u, .5, .4)) + chip("24 ساعة", 330, 690, ORANGE, at(u, .9, .3), 26); });
// 23 · if delayed: it may stay curved, or erectile dysfunction
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + clock(320, 300, 1.6, t * 3, 1) + chip("اتأخر", 320, 480, MUTE, at(u, .2, .3), 26); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.shaft(-20, 520, 1.0, { e: 1, a0: -6, bend: -30 * at(u, 0, 1.2), at: 250, bw: 70 }) + chip("معووج", 470, 160, ORANGE, at(u, .4, .3), 26); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + XS({ e: .6 - .4 * at(u, .1, 1.5) }) + chip("ضعف انتصاب", 320, 70, ORANGE, at(u, .3, .3), 24); });
// 24 · so if it happens… don't be shy: urology ER right away (the person kit: the patient and the doctor)
function ER(t, k) { return PERSON.front({ x: 200, y: 470, s: 1.05, breath: .5 + .5 * Math.sin(t * 1.4), face: { brows: k > .5 ? "neutral" : "worried", mouth: k > .5 ? "smile" : "frown", eyes: 1 } }).svg +
  PERSON.front({ x: 460, y: 470, s: 1.05, outfit: "doctor", breath: .5 + .5 * Math.sin(t * 1.3 + 1), face: { mouth: "smile" }, arms: [{ rel: [-60, -40], hand: "open", bend: -1 }, null] }).svg; }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ER(t, 0); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ER(t, 0) + chip("ميتكسفش", 200, 70, OLIVE, at(u, .1, .3), 24); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ER(t, 1) + chip("طوارئ مسالك", 330, 70, ORANGE, at(u, .1, .3), 26) + check(520, 70, .8, at(u, .5, .5), OLIVE); });
// 25 · bottom line: no bone… a sheath that thins… bend it and it tears
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + SIDE({}); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + SIDE({}) + chip("مفيش عضمة", 160, 110, INK, at(u, 0, .3), 22) + cross(300, 110, .8, at(u, .2, .4)); });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + XS({ e: 1 }) + chip("غشا بيرق", 320, 70, BLUE, at(u, 0, .3), 24); }, { tr: "fade" });
shot([25, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + BENT(1, { tear: at(u, .2, .6) }) + chip("يتقطع", 500, 160, ORANGE, at(u, .2, .3), 26); }, { tr: "fade" });
// 26 · the oddest: dogs and chimps have a real bone in there… only humans lost it
shot(26, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + q(320, 420, at(u, .1, .3), 200); }, { tr: "fade" });
shot([26, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.baculum(320, 240, 1.25, {}) + label(140, 240, 120, 120, "عضمة الكلب", OLIVE, at(u, .2, .5), 22) + Z.baculum(250, 470, .16, {}) + label(250, 470, 250, 560, "عضمة الشمبانزي", OLIVE, at(u, .9, .5), 20); });
shot([26, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.baculum(320, 240, 1.25, {}) + label(140, 240, 120, 120, "عضمة الكلب", OLIVE, 1, 22) + Z.baculum(250, 470, .16, {}) + label(250, 470, 250, 560, "عضمة الشمبانزي", OLIVE, 1, 20); });
shot([26, 3], fly(W, [460, 600, 1.4], 1.8), function (u, d, t) { return pp() + Z.baculum(320, 240, 1.25, {}) + Z.baculum(250, 470, .16, {}) + Z.crossSection(500, 650, .4, {}) + cross(500, 650, 1.1, at(u, .8, .5)) + chip("الإنسان", 330, 700, INK, at(u, .5, .3), 22); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: a real femur breaks. line 1: the organ (atlas view) bends with a «crack». line 2: no bone anywhere in it
  var s = Z.DEFS;
  if (li === 0) s += Z.femur(304, 330, .9, { crack: clamp((t - .6) / .5) });
  else if (li === 1) { var c = (t % 2.4) / 2.4; s += Z.shaft(-6, 470, .8, { e: 1, a0: -40, bend: 50 * ease(c * 2.2), at: 210, bw: 45, tear: c > .45 ? 1 : 0 }) + (c > .45 ? tag("طق!", 430, 230, (c - .45) * 6, 30, ORANGE) : ""); }
  else s += Z.shaft(-16, 420, .82, { e: 1, a0: -14 }) + G("", Z.femur(320, 220, .32, {}), .35) + cross(320, 220, 1.4, clamp(t - LN[2].start - .2));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.crossSection(90, 140, .28, { e: .5 + .5 * Math.sin(t * 2) }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.crossSection(130, 140, .52, { e: 1 }) + Z.shaft(270, 230, .48, { e: 1, a0: -40, bend: 55, at: 210, bw: 45, tear: 1 }) +
    callout("1", 70, 50, ease(u / .3)) + callout("2", 230, 70, ease(u / .3 - .5)) + callout("3", 330, 200, ease(u / .3 - 1));
};
