window.CHUNKS = [[0.0, 0.5098], [0.0, 0.4681], [0.0, 0.5484], [0.0, 0.4194], [0.0, 0.7358], [0.0, 0.4286, 0.5455, 0.7792], [0.0], [0.0, 0.3333], [0.0], [0.0, 0.2656, 0.7344], [0.0, 0.7183], [0.0, 0.3167, 0.6333], [0.0, 0.2586, 0.8276], [0.0, 0.5079], [0.0, 0.4], [0.0, 0.4815], [0.0, 0.2712, 0.8644], [0.0, 0.4603, 0.7619], [0.0, 0.4118, 0.6765], [0.0, 0.2941, 0.6275], [0.0, 0.3151, 0.5068, 0.7671], [0.0, 0.5882], [0.0, 0.1311, 0.5246], [0.0, 0.2632, 0.7719], [0.0, 0.117, 0.7234], [0.0], [0.0, 0.6304]];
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

// ── «البقعة البرتقالي» — shots. Drawings in draw.js (UB.*, traced/read from real pictures, see ../refs/SOURCES.md), people
// from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part
// being talked about and back out. The life is in the drawing: she breathes and blinks, bacteria sway, acid drops rise,
// ions rain, the patch glows, the needle swings.
var Z = UB, UC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var VIO = UC.VIO, ACIDC = "#b77a14", GLYC = "#a63f78", MUTE = "#6d6a64";
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function blinkAt(t) { var p = (t % 3.9) / 3.9; return p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; }
function woman(t, o) { return PERSON.front(Object.assign({ x: 320, y: 448, s: 1.5, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.6) }, o, { face: Object.assign({ eyes: 1 - blinkAt(t) }, o.face || {}) })).svg; }
function ring(cx, cy, r, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "rg" + (++CLIPN);
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 3) + '" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>'); }
function glow(x, y, r, t, col) { var g = .5 + .5 * Math.sin(t * 3); return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r * (1 + .08 * g)) + '" ry="' + f(r * 1.6 * (1 + .08 * g)) + '" fill="none" stroke="' + (col || ORANGE) + '" stroke-width="4" opacity="' + f(.35 + .35 * g) + '"/>'; }

// the hook pose: she holds the brief up by the waistband and looks at it
function holding(t, o, face) {
  o = o || {}; var bob = 2 * Math.sin(t * 1.6);
  return woman(t, { arms: [{ to: [226, 318 + bob], hand: "fist", bend: 1 }, { to: [414, 318 + bob], hand: "fist", bend: -1 }], face: face || { look: [0, .8], brows: "raised", mouth: "o" }, head: { nod: .15 } }) +
    Z.brief(320, 400 + bob, .5, { patch: o.patch == null ? .8 : o.patch }) + PERSON.hand([226, 318 + bob], 1.75, "fist", -1, 1.5) + PERSON.hand([414, 318 + bob], 1.4, "fist", 1, 1.5);
}
var BI = [320, 393, 1.18];                                         // the brief spread open, inside up
function spread(o) { return Z.briefIn(BI[0], BI[1], BI[2], o); }
var PATCH = [320, 420, 2.0];                                       // camera close on the patch

// 4 · «قبل ما نشرح… قاعدة صغيرة»: a ruler-like pH strip lays down
shot(4, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.phScale(40, 380, 1, { k: at(u, .1, 1.4) }) + tag("قاعدة", 320, 220, at(u, .2, .4), 34, ORANGE);
});
// 5 · pH: water is 7, lower is more acidic
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.phScale(40, 380, 1) + Z.drop(320, 200 + 4 * Math.sin(t * 2), 26, "#bcd6e6", 2) + bigNum("pH", "", 320, 300, at(u, .2, .4), BLUE, 50); });
shot([5, 1], fly(W, [380, 380, 1.5], 1.8), function (u, d, t) { return pp() + Z.phScale(40, 380, 1, { marks: [{ v: 7, txt: "المية", col: BLUE, up: true, k: at(u, .3, .4) }] }) + Z.drop(320, 200 + 4 * Math.sin(t * 2), 26, "#bcd6e6", 2); });
shot([5, 2], fly([380, 380, 1.5], [200, 380, 1.5], 1.8), function (u, d, t) {
  var x = lerp(7, 2, at(u, .2, 1.4)), xx = 40 + x / 14 * 560;
  return pp() + Z.phScale(40, 380, 1, { marks: [{ v: 7, txt: "المية", col: BLUE, up: true }] }) + '<path d="M' + f(xx) + ' 470 l-14 22 h28 z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>' + Z.drop(320, 200 + 4 * Math.sin(t * 2), 26, "#bcd6e6", 2);
});
shot([5, 3], still(200, 380, 1.5), function (u, d, t) { return pp() + Z.phScale(40, 380, 1, { marks: [{ v: 7, txt: "المية", col: BLUE, up: true }, { v: 2, txt: "ليمون", col: "#c8382f", sz: 20, k: at(u, .1, .4) }] }) + chip("أحمض", 150, 280, ORANGE, at(u, .4, .3)) + '<path d="M' + f(260 - 30 * Math.sin(t * 3)) + ' 300 h-60" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round"/>'; });
// 6 · «طب مين الحمضي هنا؟»
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + spread({ patch: 1 }) + q(520, 220, at(u, .1, .3)) + glow(320, 428, 60, t); }, { tr: "fade" });
// 7 · the vagina itself: 3.8–4.5
var RP = [320, 300, 1.02];
function rep(o) { return Z.repro(RP[0], RP[1], RP[2], o); }
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rep({ hl: "vagina" }) + label(372, 520, 520, 640, "المهبل", ORANGE, at(u, .3, .5), 26) + label(320, 230, 520, 120, "الرحم", OLIVE, at(u, .7, .5), 22); });
shot([7, 1], fly(W, [320, 560, 1.35], 1.8), function (u, d, t) { return pp() + rep({ hl: "vagina" }) + label(372, 520, 520, 640, "المهبل", ORANGE, 1, 26) + Z.phScale(70, 690, .9, { marks: [{ v: 4.15, txt: "", col: ORANGE, up: true, range: [3.8, 4.5], k: at(u, 1.2, .5) }] }) + tag("3.8 – 4.5", 180, 610, at(u, 1.6, .4), 26, ORANGE); });
// 8 · «طب الحموضة دي جاية منين؟»
shot(8, fly([320, 560, 1.35], W, 1.8), function (u, d, t) { return pp() + rep({ hl: "vagina" }) + q(540, 600, at(u, .3, .3)); });
// 9 · estrogen from the ovaries → the wall cells store glycogen
var RP2 = [320, 230, .78];
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.repro(RP2[0], RP2[1], RP2[2], { hl: "ovary", est: at(u, .3, .8) }) + label(140, 190, 100, 70, "المبيض", OLIVE, at(u, .1, .5), 22) + tag("إستروجين", 470, 420, at(u, .6, .4), 26, "#b04f8e"); });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.repro(RP2[0], RP2[1], RP2[2], { hl: "ovary", est: 1 }) + ring(320, 600, 150, Z.wallCut(320, 600, .55, { gly: at(u, .2, 1.2) }), at(u, 0, .5)); });
shot([9, 2], fly(W, [320, 600, 2.1], 1.8), function (u, d, t) { return pp() + Z.repro(RP2[0], RP2[1], RP2[2], { hl: "ovary", est: 1 }) + ring(320, 600, 150, Z.wallCut(320, 600, .55, { gly: 1 })) + label(330, 600, 400, 520, "جلايكوجين", GLYC, at(u, 1.5, .5), 14); });
// 10 · lactobacilli eat the sugar and give off lactic acid
var WC = [320, 393, 1.0];
function wall(o) { return Z.wallCut(WC[0], WC[1], WC[2], o); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + wall({ gly: .9, bact: at(u, .1, 1.5) }) + label(250, 120, 140, 70, "لاكتوباسيلس", VIO, at(u, .8, .5), 22) + label(300, 560, 150, 690, "جدار المهبل", GLYC, at(u, .3, .5), 22); }, { tr: "in" });
shot([10, 1], camPath(W, [[.1, 1.8, [330, 300, 1.4]]]), function (u, d, t) { return pp() + wall({ gly: .9 - .3 * at(u, 0, 2), shed: .7 * at(u, 0, 1.5), bact: 1, acid: at(u, .4, 1) }) + label(420, 220, 520, 130, "حمض اللاكتيك", ACIDC, at(u, 1.4, .5), 20); });
// 11 · like yogurt: the same kind of bacteria
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.yogurt(230, 450, 1.25) + tag("زي", 120, 150, at(u, .1, .3), 34, BLUE); }, { tr: "fade" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.yogurt(230, 450, 1.25) + ring(470, 230, 130, '<rect x="300" y="60" width="340" height="340" fill="#f4ece0"/>' + Z.lacto(470, 230, .62), at(u, 0, .5)) + label(470, 230, 520, 420, "نفس البكتيريا", VIO, at(u, .6, .5), 22); });
shot([11, 2], fly(W, [470, 240, 1.7], 1.8), function (u, d, t) { return pp() + Z.yogurt(230, 450, 1.25) + ring(470, 230, 130, '<rect x="300" y="60" width="340" height="340" fill="#f4ece0"/>' + Z.lacto(470, 230, .62)) + chip("لبن ← حمض", 470, 395, ORANGE, at(u, 1.2, .3), 18); });
// 12 · the acid is a shield: bad bacteria and fungi are pushed back
function shield(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * 1.4) + ')', '<path d="M0 -40 L32 -28 L30 8 Q26 34 0 48 Q-26 34 -30 8 L-32 -28 Z" fill="' + OLIVE + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M-12 4 L-2 14 L14 -8" stroke="#fbf8f1" stroke-width="5" fill="none"/>'); }
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + wall({ gly: .8, bact: .8, acid: 1 }) + shield(540, 640, at(u, .2, .9)); }, { tr: "fade" });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + wall({ gly: .8, bact: .8, acid: 1, bad: .5 + .3 * at(u, 0, 1) }) + label(320, 60, 470, 110, "فطريات", "#8a7a3a", at(u, .3, .5), 22) + label(120, 60, 130, 170, "بكتيريا وحشة", "#5f644a", at(u, .7, .5), 22); });
shot([12, 2], camPath(W, [[0, 1.8, [320, 200, 1.4]]]), function (u, d, t) { return pp() + wall({ gly: .8, bact: .8, acid: 1, bad: .8 + .2 * at(u, .3, 1) }) + cross(320, 80, 1, at(u, 1.2, .6)); });
// 13–14 · the link in the bio (shared hook): the wall section blurs, a phone comes up, a finger taps the link; then back
function hookScene(t) { return pp() + wall({ gly: .8, bact: .8, acid: 1 }); }
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(hookScene(t), u, { phase: "in" }); });
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .6, .6); return u < 1.2 ? LINKHOOK.frame(hookScene(t), u, { phase: "out" }) : pp() + spread({ patch: 1 }) + glow(320, 428, 60, t); });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + spread({ patch: 1 }) + glow(320, 428, 60, t) + q(520, 220, at(u, .1, .3)); });
// 15 · normal discharge is acidic and lands on the same spot every day
shot(15, fly(W, [320, 420, 1.5], 1.8), function (u, d, t) { return pp() + spread({ patch: .35, wet: at(u, .3, 1) }) + label(330, 400, 520, 250, "إفرازات حمضية", ACIDC, at(u, 1.2, .5), 22); }, { tr: "fade" });
shot([15, 1], still(320, 420, 1.5), function (u, d, t) {
  var n = Math.min(7, 1 + Math.floor(u / .35)), cal = ""; for (var i = 0; i < 7; i++) cal += chip(i < n ? "✓" : "", 140 + i * 60, 640, i < n ? ORANGE : "#b8ad96", 1, 16);
  return pp() + spread({ patch: .35 + .1 * at(u, 0, 2), wet: 1 }) + label(330, 400, 520, 250, "إفرازات حمضية", ACIDC, 1, 22) + chip("كل يوم", 320, 580, INK, at(u, 0, .3)) + cal;
});
// 16 · acid + air break the black dye in the cotton, bit by bit — the knit close up
var KN = [320, 393, 1.0];
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.knit(KN[0], KN[1], KN[2], { bleach: .05 }) + label(120, 140, 160, 60, "خيط قطن إسود", INK, at(u, .3, .5), 20); }, { tr: "in" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.knit(KN[0], KN[1], KN[2], { bleach: .05 + .35 * at(u, 0, d + .5), at: [0, 30] }) + chip("حمض + هوا", 320, 110, ACIDC, at(u, .1, .3)); });
shot([16, 2], fly(W, [320, 420, 1.4], 1.8), function (u, d, t) { return pp() + Z.knit(KN[0], KN[1], KN[2], { bleach: .4 + .25 * at(u, 0, 2), at: [0, 30] }) + label(320, 420, 470, 600, "حبة حبة", ORANGE, at(u, 1.0, .5), 22); });
// 17 · black is a mix: navy + red + yellow; the navy breaks, orange is left
function mixRow(y, noB, k, kx) { return G("", Z.swatch(130, y, .7, { noBlue: noB }) + N("=", 210, y + 14, 44, INK) + Z.sphere(280, y, 30, "#2b3f8f", 2) + Z.sphere(360, y, 30, "#b2352f", 2) + Z.sphere(440, y, 30, "#e0a92a", 2) + (kx ? cross(280, y, .9, kx) : ""), k); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dyeFibre(320, 250, .95, { k: 0 }) + mixRow(560, 0, at(u, .3, .5)) + chip("خليط ألوان", 320, 420, INK, at(u, .1, .3)); }, { tr: "out" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dyeFibre(320, 250, .95, { k: .1 + .7 * at(u, 0, d) }) + mixRow(560, 0, 1) + label(140, 200, 120, 90, "الأزرق بيتكسر", "#2b3f8f", at(u, .4, .5), 20); });
shot([17, 2], fly(W, [300, 620, 1.3], 1.8), function (u, d, t) { return pp() + Z.dyeFibre(320, 250, .95, { k: .8 }) + mixRow(560, 0, 1) + mixRow(690, at(u, .3, 1), at(u, 0, .4), at(u, .6, .5)); });
// 18 · it changes: lighter during the period — blood raises the pH
var DIAL = [320, 330, 1.3];
function dial(v) { return Z.phDial(DIAL[0], DIAL[1], DIAL[2], { v: v }); }
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(4.1 + .05 * Math.sin(t * 2)) + chip("طبيعي", 320, 620, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(lerp(4.1, 6.2, at(u, .2, 1.2)) + .04 * Math.sin(t * 3)) + Z.drop(110, 640 + 4 * Math.sin(t * 2), 30, "#b3262d", 2) + chip("البريود", 300, 620, "#b3262d", at(u, 0, .3)); });
shot([18, 2], fly(W, [180, 600, 1.6], 1.8), function (u, d, t) { return pp() + dial(6.2 + .04 * Math.sin(t * 3)) + Z.drop(110, 640 + 4 * Math.sin(t * 2), 30, "#b3262d", 2) + label(110, 620, 230, 520, "دم: 7.4", "#b3262d", at(u, 1.2, .5), 22); });
// 19 · after menopause: less estrogen, less acid
shot(19, fly([180, 600, 1.6], W, 1.8), function (u, d, t) { return pp() + dial(lerp(6.2, 4.1, at(u, 0, .8)) + .04 * Math.sin(t * 3)); });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(lerp(4.1, 5.6, at(u, .1, 1.2)) + .04 * Math.sin(t * 3)) + chip("سن اليأس", 320, 600, OLIVE, at(u, 0, .3)); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(5.6 + .04 * Math.sin(t * 3)) + chip("سن اليأس", 320, 600, OLIVE, 1) + chip("إستروجين ↓", 320, 680, MUTE, at(u, 0, .3)); });
// 20 · a bacterial infection: pH up, smell or itching → a doctor
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + wall({ gly: .5, bact: .3, bad: .5 + .1 * Math.sin(t) }) + chip("التهاب", 320, 700, "#5f644a", at(u, .1, .3)); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(lerp(4.1, 5.4, at(u, 0, 1)) + .04 * Math.sin(t * 3)) + tag("فوق 4.5", 320, 620, at(u, .6, .4), 28, ORANGE); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { brows: "worried", mouth: "frown" } }) + chip("ريحة أو هرش", 320, 120, MUTE, at(u, .1, .3)); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { brows: "worried", mouth: "neutral" } }) + chip("ريحة أو هرش", 320, 120, MUTE, 1) + PERSON.front({ x: 540, y: 520, s: 1.0, outfit: { base: "doctor", hair: "long", fem: true }, breath: .5 + .5 * Math.sin(t * 1.4), face: { mouth: "smile" } }).svg + chip("دكتورة", 540, 220, OLIVE, at(u, .2, .3)); });
// 21 · the myth: «poor hygiene». No.
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { x: 360, face: { brows: "worried", mouth: "frown", look: [-.6, 0] } }) + chip("قلة نضافة؟", 150, 150, MUTE, at(u, .2, .3)); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { x: 360, face: { brows: "raised", mouth: "o", look: [-.6, 0] } }) + chip("قلة نضافة؟", 150, 150, MUTE, 1) + cross(150, 150, 1.4, at(u, 0, .6)) + T("لأ", 150, 300, 90, ORANGE, 800); });
// 22 · quite the opposite: the shield is working; no douche needed
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { x: 360, arms: [{ rel: [-30, 120], hand: "relaxed" }, { to: [480, 260 + 4 * Math.sin(t * 2)], hand: "thumb", bend: 1 }], face: { mouth: "smile", brows: "raised" } }) + chip("بالعكس", 150, 150, OLIVE, at(u, .1, .3)); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { x: 360, arms: [{ rel: [-30, 120], hand: "relaxed" }, { to: [480, 260 + 4 * Math.sin(t * 2)], hand: "thumb", bend: 1 }], face: { mouth: "smile", brows: "raised" } }) + shield(150, 330, at(u, 0, .9)) + chip("الدرع شغال", 150, 450, OLIVE, at(u, .4, .3)); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { x: 360, arms: [{ rel: [-30, 120], hand: "relaxed" }, { to: [480, 260], hand: "thumb", bend: 1 }], face: { mouth: "smile" } }) + shield(150, 330, 1) + chip("الدرع شغال", 150, 450, OLIVE, 1) + chip("مش محتاجة دُش", 150, 560, MUTE, at(u, .1, .3)) + cross(150, 560, .9, at(u, .5, .6)); });
// 23 · bottom line: estrogen, sugar, bacteria, acid… and the dye fades
var CHAIN = [["إستروجين", "#b04f8e"], ["سكر", GLYC], ["بكتيريا", VIO], ["حمض", ACIDC]];
function chain(n, u0) { var s = ""; for (var i = 0; i < CHAIN.length; i++) if (i < n) s += chip(CHAIN[i][0], 320, 120 + i * 80, CHAIN[i][1], i === n - 1 ? at(u0, 0, .3) : 1, 24) + (i ? '<path d="M320 ' + (78 + i * 80) + ' v16" stroke="' + INK + '" stroke-width="3"/>' : ""); return s; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chain(1 + Math.min(3, Math.floor(u / .55)), (u % .55)); }, { tr: "fade" });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chain(4, 1) + '<path d="M320 420 v30" stroke="' + INK + '" stroke-width="3"/>' + G("", Z.brief(320, 580, .62, { patch: .6 + .4 * at(u, .1, 1) }), at(u, 0, .4)) + glow(320, 660, 22, t); });
// 24 · the oddest: almost the only mammal with this acidity; most animals near 7
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { mouth: "smile" } }) + tag("pH ≈ 4", 320, 120, at(u, .3, .4), 30, ORANGE); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.dog(200, 520 + Math.sin(t * 2), .95) + chip("pH ≈ 7", 180, 330, BLUE, at(u, .2, .3)) + PERSON.front({ x: 500, y: 520, s: 1.05, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "smile", eyes: 1 - blinkAt(t) } }).svg + chip("pH ≈ 4", 500, 190, ORANGE, 1);
});
shot([24, 2], fly(W, [200, 450, 1.4], 1.8), function (u, d, t) { return pp() + Z.dog(200, 520 + Math.sin(t * 2), .95) + chip("pH ≈ 7", 180, 330, BLUE, 1) + PERSON.front({ x: 500, y: 520, s: 1.05, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "smile", eyes: 1 - blinkAt(t) } }).svg + chip("pH ≈ 4", 500, 190, ORANGE, 1) + chip("معظم الحيوانات", 200, 680, MUTE, at(u, 1.0, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: she holds up the black brief. line 1: the patch, spread open, glowing. line 2: bleach and wash crossed out
  var s = Z.DEFS;
  if (li === 0) s += G('translate(-16 -60) scale(1.0)', holding(t, { patch: 0 }, { look: [0, .8], brows: "neutral", mouth: "neutral" }));
  else if (li === 1) s += Z.briefIn(304, 330, 1.05, { patch: clamp(.5 + (t - LN[1].start) * .4) }) + glow(304, 362, 54, t);
  else { var u = t - LN[2].start; s += Z.bleachJug(180, 330, 1.2) + cross(180, 330, 2.2, at(u, .3, .5)) + Z.brief(450, 300, .4) + [0, 1, 2, 3, 4].map(function (i) { return Z.sphere(390 + i * 30, 420 + (i % 2) * 20 - 6 * Math.sin(t * 2 + i), 10 + i % 3 * 3, "#dbe8f0", 1); }).join("") + cross(450, 330, 1.6, at(u, .9, .5)); }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.brief(90, 110, .26, { patch: .6 + .4 * Math.sin(t * 3) }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.repro(110, 110, .36, { hl: "ovary", est: 1 }) + Z.wallCut(300, 150, .26, { gly: 1, bact: 1, acid: 1 }) + Z.briefIn(500, 145, .42, { patch: 1 }) +
    callout("1", 40, 40, ease(u / .3)) + callout("2", 230, 40, ease(u / .3 - .5)) + callout("3", 360, 40, ease(u / .3 - 1)) + callout("4", 440, 250, ease(u / .3 - 1.5));
};
