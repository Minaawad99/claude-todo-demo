window.CHUNKS = [[0.0, 0.5], [0.0, 0.4468], [0.0], [0.0, 0.4194], [0.0, 0.4808], [0.0, 0.3882, 0.6, 0.7765], [0.0, 0.25, 0.5833], [0.0, 0.4103], [0.0, 0.5714], [0.0, 0.2533, 0.4667, 0.8], [0.0, 0.32, 0.56], [0.0, 0.5208], [0.0, 0.5], [0.0, 0.5185], [0.0, 0.2698, 0.5238, 0.8095], [0.0, 0.4426, 0.7049], [0.0, 0.4222, 0.7556], [0.0, 0.2763, 0.6447], [0.0, 0.1311, 0.3279, 0.4672, 0.582, 0.6148, 0.8033], [0.0, 0.2459, 0.6557], [0.0, 0.2188, 0.6562], [0.0, 0.2951, 0.623], [0.0, 0.3673, 0.7143], [0.0, 0.137, 0.4247, 0.6849], [0.0, 0.459, 0.7377], [0.0, 0.163, 0.3152, 0.5761, 0.7826, 0.9239], [0.0, 0.2143, 0.3776, 0.5408, 0.7857], [0.0, 0.4688], [0.0, 0.6304]];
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

// ── «إدمان الإباحية… ليه صعب تبطّل؟» — shots. Drawings in draw.js … draw4.js (PA.*, traced from real photos, ../refs/SOURCES.md),
// approved on the review sheet (../review-drawings.jpg). The locked «البروتين» look (videos/_templates/DRAWING.md).
// Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about, a new shot on every caption
// chunk (1.5–3 s). Life: the man breathes and blinks, dopamine drifts in the cleft, the feed scrolls, the wave rolls.
var Z = PA, RED = "#c3203a", GREEN = "#4f8a3a", TEAL = "#4f8a7a", DARK = "#2a2016", GOLD = "#c9a24a";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
// keep the view inside the 640×786 drawing at any zoom
function cam(x, y, z) { var hw = 320 / z, hh = 393 / z; return [Math.min(640 - hw, Math.max(hw, x)), Math.min(786 - hh, Math.max(hh, y)), z]; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .58 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<g data-flat="1"><rect x="' + f(-w / 2 + 3) + '" y="' + f(-sz * .95 + 4) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="#000" opacity=".18"/><rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/></g>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 150, ORANGE, 800), clamp(k == null ? 1 : k)); }
function popAt(x, y, k, inner) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', inner); }
// seq(line, cams, draw): one shot per caption chunk of the line, still on cams[0] then a fly from each camera to the next.
// draw(u, d, t, j) gets the chunk index j, so what appeared in an earlier chunk stays drawn.
function seq(line, cams, draw, tr) {
  cams.forEach(function (c, j) {
    var prev = j ? cams[j - 1] : null, same = prev && prev[0] === c[0] && prev[1] === c[1] && prev[2] === c[2];
    shot(j ? [line, j] : line, j && !same ? fly(prev, c, 1.8) : still(c[0], c[1], c[2]), function (u, d, t) { return pp() + draw(u, d, t, j); }, { tr: j ? "fade" : (tr || "fade") });
  });
}
function on(j, from, u, t0, dur) { return j > from ? 1 : j < from ? 0 : at(u, t0 || .1, dur || .4); }

// 4 · what happens in your brain while you watch: the lens on the man's head
seq(4, [W, cam(440, 250, 1.6)], function (u, d, t, j) { return Z.brainLens() + (j === 1 ? chip("مخك", 440, 440, ORANGE, at(u, .9, .3)) : ""); });
// 5 · dopamine in the reward centre, the same as eating when hungry
var B5 = [320, 380, .42], NAC = Z.brainAt(320, 380, .42, "NAC"), VTA = Z.brainAt(320, 380, .42, "VTA");
function brain5(u, j) { var g = j === 0 ? at(u, .1, 1.6) : 1;
  return Z.brainSag(B5[0], B5[1], B5[2], { path: g, glow: j >= 1 ? 1 : g * .6, flow: 1 }) +
    label(VTA[0], VTA[1], 470, 640, "الدوبامين", ORANGE, on(j, 0, u, .5, .6), 26) + label(NAC[0], NAC[1], 262, 600, "مركز المكافأة", ORANGE, on(j, 1, u, .6, .6), 26); }
seq(5, [W, cam(NAC[0] + 30, NAC[1] + 40, 1.7), W, W], function (u, d, t, j) {
  return brain5(u, j) + (j >= 2 ? popAt(520, 120, on(j, 2, u, .1, .5), Z.iconBoxG(420, 20, 200, 180, '<rect width="200" height="180" fill="#f4eee0"/>' + Z.koshary(100, 100, .6))) : "") +
    (j === 3 ? G("", Z.halo(520, 232, "لما تاكل وإنت جعان", 22, DARK), at(u, .1, .4)) : ""); });
// 6 · every click brings something new… and the brain releases dopamine again
seq(6, [W, cam(300, 380, 1.45), W], function (u, d, t, j) {
  if (j < 2) return Z.phoneFeed(300, 380, 1.05) + (j === 1 ? chip("حاجة جديدة", 300, 90, ORANGE, at(u, .9, .3)) : chip("ضغطة", 470, 700, DARK, at(u, .3, .3)));
  return Z.brainSag(B5[0], B5[1], B5[2], { path: 1, glow: .7 + .3 * Math.sin(t * 3), flow: 1, flood: at(u, 0, 1.2) * .7 }) + chip("دوبامين تاني", 320, 720, ORANGE, at(u, .3, .3)); }, "fade");
// 7 · like an open buffet where nobody says enough
seq(7, [W, cam(360, 430, 1.25)], function (u, d, t, j) { return Z.buffet() + (j === 1 ? chip("ماحدش بيقولك كفاية", 340, 680, RED, at(u, .9, .3)) : ""); });
// 8 · so why do you need more with time?  9 · flooded with dopamine every day, the brain cuts its receptors to protect itself
var SY = [320, 400, .95];
seq(8, [W, cam(320, 470, 1.35)], function (u, d, t, j) { return Z.synapse(SY[0], SY[1], SY[2], { flood: .2 }) + label(250, 488, 300, 650, "المستقبلات", OLIVE, on(j, 0, u, .3, .5), 26) + (j === 1 ? chip("أكتر", 480, 690, ORANGE, at(u, .2, .3)) + q(480, 640, at(u, .4, .3), 90) : ""); });
seq(9, [cam(320, 470, 1.35), W, cam(320, 580, 1.4), W], function (u, d, t, j) {
  var fl = j === 0 ? .2 + .5 * at(u, 0, 1.6) : j === 1 ? .7 + .3 * at(u, 0, 1) : 1, rec = j < 2 ? 9 : j === 2 ? 9 - Math.round(5 * at(u, .2, 1.6)) : 4, lost = j < 2 ? 0 : j === 2 ? Math.round(3 * at(u, .4, 1.4)) : 3;
  return Z.synapse(SY[0], SY[1], SY[2], { flood: fl, rec: rec, lost: lost }) + (j >= 1 ? chip("كل يوم", 120, 90, BLUE, on(j, 1, u, .2, .3)) : "") +
    (j >= 2 ? label(358, 600, 250, 700, "بتتسحب جوه", ORANGE, on(j, 2, u, 1, .5), 22) : "") + (j === 3 ? chip("مستقبلات أقل", 320, 740, RED, at(u, .1, .3)) + chip("بيحمي نفسه", 500, 90, BLUE, at(u, .5, .3)) : ""); });
// 10 · longer and stronger, to feel the same thing
seq(10, [cam(320, 190, 1.3), cam(320, 410, 1.3), cam(320, 610, 1.3)], function (u, d, t, j) { return Z.timeStronger(); });
// 11 · like a man who drinks a lot of coffee… the cup no longer wakes him
seq(11, [W, cam(267, 330, 1.2)], function (u, d, t, j) { return Z.coffeeMan() + (j === 0 ? chip("فنجان ورا فنجان", 320, 700, DARK, at(u, .4, .3)) : ""); });
// 12 · link in bio  13 · back to the topic: so where's the harm?
function cliff() { return Z.brainSag(320, 400, .42, { path: 1, glow: 1 }); }
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "in" }); }, { tr: "fade" });
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "out" }); });
shot([13, 1], fly(W, cam(320, 420, 1.2), 1.8), function (u, d, t) { var k = at(u, 0, 1.4); return pp() + Z.brainSag(320, 400, .42, { path: 1 - k, glow: 1 - k, dull: k }) + chip("الضرر فين", 320, 730, DARK, at(u, .6, .3)) + q(470, 700, at(u, .8, .3), 80); });
// 14 · normal things — studying, work, time with people — feel dull
seq(14, [W, cam(320, 210, 1.5), cam(320, 500, 1.5), W], function (u, d, t, j) { return Z.dullLife(); });
// 15 · masturbation becomes the button you press with any boredom or upset
seq(15, [W, cam(320, 430, 1.55), cam(250, 260, 1.35)], function (u, d, t, j) { return Z.redButton(); });
// 16 · then comes guilt, the guilt upsets you… so you go back
seq(16, [W, cam(320, 440, 1.5), W], function (u, d, t, j) { return Z.guiltLoop(); });
// 17 · doctors link it to problems in the real relationship: the body got used to the screen
seq(17, [W, cam(240, 520, 1.5), cam(394, 300, 1.3)], function (u, d, t, j) { return Z.ringsScreen(); });
// 18 · myths: blindness, hair loss, infertility… no. The real harm: when it's the only way out of any upset
var M18 = [cam(110, 170, 1.8), cam(318, 170, 1.8), cam(528, 170, 1.8), cam(320, 200, 1.25), cam(320, 560, 1.45), cam(320, 560, 1.45), W];
seq(18, [W].concat(M18.slice(0, 6)), function (u, d, t, j) {
  return Z.myths() + (j === 4 ? G('translate(320 200)', cross(0, 0, 2.6, at(u, .1, .5))) + chip("لأ", 320, 340, RED, at(u, .2, .3), 34) : ""); });
// 19 · how to quit: first know when it comes — alone? at night? bored?
seq(19, [W, cam(322, 430, 1.5), cam(320, 150, 1.2)], function (u, d, t, j) { return Z.triggers() + (j === 0 ? chip("إزاي تبطّل", 320, 720, ORANGE, at(u, .3, .3)) : ""); });
// 20 · make it harder: the phone out of the bedroom at night, and a filter
seq(20, [W, cam(260, 560, 1.4), cam(500, 250, 1.6)], function (u, d, t, j) { return Z.doorFilter() + (j === 0 ? chip("صعّب الطريق", 320, 80, ORANGE, at(u, .2, .3)) : ""); });
// 21 · when the urge comes don't sit there, get up: shower, walk, workout, call
seq(21, [W, cam(260, 470, 1.4), cam(320, 130, 1.15)], function (u, d, t, j) { return Z.moveOut(); });
// 22 · an urge is like a wave… it rises, then breaks on its own
seq(22, [cam(320, 220, 1.35), cam(300, 520, 1.5), cam(420, 600, 1.3)], function (u, d, t, j) { return Z.waveUrge(); });
// 23 · if you slip don't say «it's all ruined»… start again right away; the brain recovers with time
seq(23, [cam(318, 320, 1.6), cam(318, 320, 1.6), cam(290, 480, 1.25), cam(460, 640, 1.6)], function (u, d, t, j) {
  return Z.streak() + (j === 1 ? G('translate(318 220)', Z.stamp(0, 0, 1, "خلاص باظت", -10), at(u, .1, .3)) + G('translate(318 220)', cross(0, 0, 1.7, at(u, .9, .5))) : ""); });
// 24 · if you can't do it alone, see a psychiatrist… there's no shame in that
seq(24, [W, cam(420, 500, 1.6), W], function (u, d, t, j) { return Z.doctor(); });
// 25 · bottom line: quick dopamine, the brain adapts and wants more… the fix: know the trigger, make it harder, move
function tips(n, u) { var L = [["triggers", 20, 30, "اعرف السبب"], ["doorFilter", 340, 30, "صعّب الطريق"], ["moveOut", 180, 410, "واتحرك"]], s = "";
  for (var i = 0; i < n; i++) { var k = i === n - 1 ? at(u, 0, .45) : 1, p = L[i], cx = p[1] + 140, cy = p[2] + 170, box = Z.iconBoxG(p[1], p[2], 280, 340, G('scale(.4375)', Z[p[0]]()));
    s += popAt(cx, cy, k, box + chip(p[3], cx, p[2] + 305, GREEN, 1, 24) + check(p[1] + 248, p[2] + 34, .9, i === n - 1 ? at(u, .4, .5) : 1, GREEN)); } return s; }
seq(25, [W, W, cam(320, 560, 1.45), cam(170, 215, 1.55), cam(330, 250, 1.15), W], function (u, d, t, j) {
  if (j === 0) return Z.brainSag(320, 400, .42, { path: 1, glow: 1, flow: 1 }) + chip("دوبامين سريع", 320, 730, ORANGE, at(u, .1, .3));
  if (j === 1) return Z.brainSag(320, 400, .42, { path: 1, glow: 1, flow: 1, flood: 1 }) + chip("دوبامين سريع", 320, 730, ORANGE, 1);
  if (j === 2) return Z.synapse(SY[0], SY[1], SY[2], { flood: 1, rec: 4, lost: 3 }) + chip("ويطلب أكتر", 320, 740, RED, at(u, .9, .3));
  return tips(j - 2, u); });
// 26 · the weirdest: dopamine isn't the pleasure chemical, it's the «want» chemical… an hour of scrolling
seq(26, [W, cam(440, 230, 1.5), cam(200, 230, 1.5), cam(360, 600, 1.3), cam(360, 600, 1.3)], function (u, d, t, j) { return Z.wantLike(); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) s += G('translate(-16 -50) scale(.95)', Z.bedroom({ night: 0, pose: "put" }));
  else if (li === 1) s += G('translate(-16 -50) scale(.95)', Z.bedroom({ night: 1 }));
  else s += G('translate(-16 -60) scale(.95)', Z.faceGlow());
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + '<rect width="180" height="200" fill="#1e2433"/>' + Z.phoneBack(90, 112, 1.05, -8, 1); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.brainSag(100, 140, .14, { path: 1, glow: 1, flow: 1 }) +
    Z.iconBoxG(205, 40, 170, 200, '<rect width="170" height="200" fill="#f6f1e6"/>' + Z.synapse(85, 70, .26, { flood: 1, rec: 4, lost: 2 })) +
    Z.iconBoxG(390, 40, 100, 200, '<rect width="100" height="200" fill="#f6f1e6"/>' + G('translate(-20 -30) scale(.3)', Z.waveUrge())) +
    G('translate(500 50)', Z.G('scale(.2)', Z.streak())) +
    callout("1", 60, 50, ease(u / .3)) + callout("2", 220, 55, ease(u / .3 - .5)) + callout("3", 405, 55, ease(u / .3 - 1)) + callout("4", 515, 60, ease(u / .3 - 1.5));
};
