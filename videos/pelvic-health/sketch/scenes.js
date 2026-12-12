window.CHUNKS = [[0.0, 0.2321, 0.5179, 0.7321], [0.0, 0.3023, 0.6047], [0.0], [0.0, 0.4194], [0.0], [0.0, 0.2188, 0.6406], [0.0, 0.3462, 0.6923], [0.0, 0.6667], [0.0, 0.3438, 0.6562], [0.0, 0.5079], [0.0, 0.3421], [0.0, 0.25, 0.5385], [0.0, 0.6875], [0.0, 0.6226], [0.0, 0.3659], [0.0], [0.0, 0.641], [0.0, 0.3654, 0.6923], [0.0, 0.3623, 0.6377], [0.0, 0.3939], [0.0, 0.3, 0.65], [0.0, 0.34], [0.0, 0.2125, 0.5125, 0.7125, 0.7625], [0.0, 0.2381, 0.746], [0.0, 0.3947, 0.6316], [0.0], [0.0, 0.6304]];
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

// ── «إزاي المهبل بيوسع وبيرجع تاني؟» — shots. Drawings in draw.js (PH.*, traced from real references, see ../refs/SOURCES.md),
// women from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the
// part being talked about and back out. The life is in the drawing: the body breathes, folds sway, blood runs in the lining.
var Z = PH, MUTE = "#6d6a64", RED = "#b8262b";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var MOM = { base: "womanCasual", hair: "long", fem: true, colors: { shirt: "#c98a7a", shirtD: "#a86e60" } };
var PS = 1.42, PX = -165 * PS + 10, PY = 60;                                 // the pelvis section across the panel
function pq(x, y) { return [PX + x * PS, PY + y * PS]; }                      // a point of the section → panel
function pel(o) { return G('translate(' + f(PX) + ' ' + f(PY) + ') scale(' + PS + ')', Z.pelvisSide(o || {})); }
function camOn(x, y, z) { var p = pq(x, y); return [p[0], p[1], z]; }
var VAG = camOn(398, 290, 1.9), UTR = camOn(360, 170, 1.6), FLR = camOn(440, 330, 1.7), BLD = camOn(330, 280, 1.7);
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function upArrows(t, pts, k) { return G("", pts.map(function (q0) { var p = pq(q0[0], q0[1]), b = 6 * Math.sin(t * 3); return '<path d="M' + f(p[0]) + ' ' + f(p[1] + 34 - b) + ' v-36" stroke="' + ORANGE + '" stroke-width="6"/><path d="M' + f(p[0] - 11) + ' ' + f(p[1] - 2 - b) + ' l11 -16 l11 16Z" fill="' + ORANGE + '"/>'; }).join(""), k); }
function squeezeAt(t) { var c = (t % 2.2) / 2.2; return c < .45 ? ease(c / .45) : c < .7 ? 1 : 1 - ease((c - .7) / .3); }
// the vaginal wall opened out, centred in the panel
function rug(o, s) { var r = Z.rugae(o); return { svg: G('translate(320 400) scale(' + (s || 1.15) + ')', r.svg), W: r.W * (s || 1.15) }; }
// the people
function mom(o) { var s = o.s || 1.2, x = o.x || 320, y = (o.floor || 770) - 208 * s; return PERSON.front(Object.assign({ x: x, y: y, s: s, legs: "stand", outfit: MOM, breath: .5 + .5 * Math.sin(Z.now() * 1.5) }, o.p || {}, { x: x, y: y, s: s })); }
function blink(t) { var p = (t % 3.9) / 3.9; return p > .955 ? .1 : 1; }
function baby(x, y, s) {
  var b = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ') rotate(-18)">';
  b += Z.solid([[-64, 0], [-40, -30], [20, -34], [62, -12], [60, 16], [20, 34], [-40, 30]], "#f2e8cf", 2) + '<path d="M-40 -20 Q-10 6 30 -24 M-30 18 Q0 4 34 22" stroke="#d8c9a3" stroke-width="2" fill="none"/>';
  b += Z.solid([[-72, -6], [-66, -26], [-46, -32], [-26, -24], [-21, -4], [-28, 14], [-46, 20], [-66, 12]], "#e9b096", 2);
  b += '<path d="M-58 -8 q4 3 8 0 M-44 -10 q4 3 8 0" stroke="' + INK + '" stroke-width="1.6" fill="none"/><path d="M-52 4 q4 3 8 0" stroke="#b5604a" stroke-width="1.6" fill="none"/><ellipse cx="-62" cy="0" rx="5" ry="3" fill="#e98f7c" opacity=".6"/>';
  return b + '</g>';
}
function momBaby(t, x, floor, s) { var y = floor - 208 * s; return PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: MOM, breath: .5 + .5 * Math.sin(t * 1.5), face: { mouth: "frown", brows: "worried", look: [0, .5], eyes: blink(t) }, head: { tilt: -6, nod: .25 },
  arms: [{ to: [x + 30 * s, y - 92 * s], bend: -1, hand: "relaxed" }, { to: [x - 34 * s, y - 70 * s], bend: 1, hand: "relaxed" }] }).svg + baby(x - 4, y - 92 * s + 1.5 * Math.sin(t * 2), 1.3 * s / 1.6); }

// 4 · «طب إزاي بيوسع كده أصلاً؟» — the whole section, the vagina lit
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { var p = pq(398, 300); return pp() + pel({ hl: "vagina", dim: .4 * at(u, .1, .5) }) + label(p[0], p[1], 520, 700, "المهبل", ORANGE, at(u, .2, .5), 26) + q(560, 200, at(u, .6, .3)); });
// 5 · its walls are lined with transverse folds: fly onto the vagina, then the wall opened out
shot(5, fly(W, VAG, 1.8), function (u, d, t) { return pp() + pel({ hl: "vagina", dim: .4 }); });
shot([5, 1], still(320, 400, 1), function (u, d, t) { var r = rug({ open: 0 }); return pp() + r.svg + label(320, 330, 500, 90, "ثنية", ORANGE, at(u, .4, .5), 24); }, { tr: "in" });
shot([5, 2], fly([320, 400, 1], [320, 400, 1.18], 1.8), function (u, d, t) { var r = rug({ open: 0 }); return pp() + r.svg + label(320, 330, 500, 90, "ثنية", ORANGE, 1, 24) + chip("الثنيات المهبلية", 320, 730, OLIVE, at(u, .2, .3), 24); });
// 6 · like a pleated skirt: folded hanging, flat when pulled
shot(6, still(320, 400, 1), function (u, d, t) { return pp() + G('translate(320 400) scale(1.05)', Z.skirt({ pull: 0 })); }, { tr: "out" });
shot([6, 1], still(320, 400, 1), function (u, d, t) { return pp() + G('translate(320 400) scale(1.05)', Z.skirt({ pull: 0 })) + chip("مطبّقة", 320, 700, MUTE, at(u, .1, .3), 24); });
shot([6, 2], still(320, 400, 1), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + G('translate(320 400) scale(1.05)', Z.skirt({ pull: k })) + arrow(150, 640, 60, 640, ORANGE, 6, k) + arrow(490, 640, 580, 640, ORANGE, 6, k) + chip("اتفردت", 320, 720, ORANGE, at(u, 1.0, .3), 24); });
// 7 · at birth the folds unfold and the head passes
shot(7, still(320, 400, 1), function (u, d, t) { var k = at(u, .1, 1.6), r = rug({ open: k }); return pp() + r.svg + chip("بتتفرد", 320, 730, ORANGE, at(u, 1.2, .3), 24); }, { tr: "in" });
shot([7, 1], still(320, 400, 1), function (u, d, t) { var r = rug({ open: 1, head: at(u, 0, 1.8) * .8 }); return pp() + r.svg + measure(320 - r.W, 80, 320 + r.W, 80, at(u, .3, .6), "حوالي 10 سم", 22); });
// 8 · it recovers over months; Kegels help
shot(8, still(320, 400, 1), function (u, d, t) { var k = at(u, .1, 1.6), r = rug({ open: 1 - .9 * k }); return pp() + r.svg + chip("بيرجع", 320, 730, BLUE, at(u, .4, .3), 24); });
shot([8, 1], still(320, 400, 1), function (u, d, t) { var r = rug({ open: .1 }); return pp() + r.svg + chip("شهور", 320, 90, INK, at(u, .1, .3), 26) + check(450, 90, .5, at(u, .4, .5), OLIVE); });
shot([8, 2], fly(W, FLR, 1.8), function (u, d, t) { var p = pq(500, 320); return pp() + pel({ floor: 1, squeeze: squeezeAt(t), hl: "floor", dim: .45 }) + upArrows(t, [[330, 382], [440, 392], [520, 352]], at(u, .4, .4)) + label(p[0], p[1], 470, 700, "عضلات قاع الحوض", ORANGE, at(u, .2, .5), 22); }, { tr: "out" });
// 9 · the link-in-bio hook over the Kegel scene; 10 · back to the vagina
function kegelScene(t) { return pp() + pel({ floor: 1, squeeze: squeezeAt(t), hl: "floor", dim: .45 }); }
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(kegelScene(t), u, { phase: "in" }); });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(kegelScene(t), t - LN[9].start, { phase: "in" }); });
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(kegelScene(t), u, { phase: "out" }); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pel({ hl: "vagina", dim: .3 }) + q(540, 200, at(u, .2, .3)); }, { tr: "fade" });
// 11 · it changes shape: the top lengthens and balloons
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.4); return pp() + pel({ tent: k, hl: "vagina", dim: .3 }); });
shot([11, 1], fly(W, camOn(405, 255, 1.7), 1.8), function (u, d, t) { return pp() + pel({ tent: 1, hl: "vagina", dim: .3 }); });
shot([11, 2], still(camOn(405, 255, 1.7)[0], camOn(405, 255, 1.7)[1], 1.7), function (u, d, t) { var p = pq(412, 252), b = .9 + .1 * Math.sin(t * 2.4); return pp() + pel({ tent: b, hl: "vagina", dim: .3 }) + label(p[0], p[1], p[0] + 30, p[1] - 140, "زي البالونة", ORANGE, at(u, .2, .5), 20); });
// 12 · the uterus and cervix lift out of the way
shot(12, fly(camOn(405, 255, 1.7), UTR, 1.8), function (u, d, t) { var p = pq(330, 118); return pp() + pel({ tent: 1, hl: "uterus", dim: .3 }) + label(p[0], p[1], p[0] - 60, p[1] - 70, "الرحم بيترفع", OLIVE, at(u, 1.2, .5), 20); });
shot([12, 1], fly(UTR, W, 1.8), function (u, d, t) { var k = .6 + .4 * Math.sin(t * 1.2); return pp() + pel({ tent: k, hl: "uterus", dim: .3 }) + chip("بيفسحوا الطريق", 320, 720, OLIVE, at(u, .6, .3), 22); });
// 13 · like a tent when you push its pole up
shot(13, still(320, 400, 1), function (u, d, t) { var tt = Z.tent({ pole: at(u, .2, 1.6) }); return pp() + G('translate(320 470) scale(1.05)', tt.svg) + arrow(320, 700, 320, 600, ORANGE, 6, at(u, .1, .4)); }, { tr: "fade" });
shot([13, 1], fly([320, 400, 1], [320, 420, 1.45], 1.8), function (u, d, t) { return pp() + G('translate(320 470) scale(1.05)', Z.tent({ pole: 1 }).svg) + label(330, 480, 480, 250, "وسعت من جوه", ORANGE, at(u, .8, .5), 22); });
// 14 · that takes time, so rushing hurts
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { var k = .5 + .5 * Math.sin(t * .9); return pp() + pel({ tent: k, hl: "vagina", dim: .3 }) + chip("بياخد وقت", 520, 110, BLUE, at(u, .1, .3), 22); }, { tr: "fade" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pel({ tent: .15, hl: "vagina", dim: .3 }) + G('translate(540 150) scale(' + f(pop(at(u, .1, .4)) * (1 + .06 * Math.sin(t * 8))) + ')', Z.bolt()) + chip("بيوجع", 540, 260, ORANGE, at(u, .3, .3), 24); });
// 15 · «طب ليه بيلم بسرعة؟» — a block of the lining
var LB = [330, 420, 1.18];
function lin(o) { var r = Z.lining(o || {}); return { svg: G('translate(' + LB[0] + ' ' + LB[1] + ') scale(' + LB[2] + ')', r.svg), y: function (k) { return LB[1] + LB[2] * r.y[k]; } }; }
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + lin().svg + q(540, 180, at(u, .2, .3), 110); }, { tr: "fade" });
// 16 · soft, moist, full of blood
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { var L0 = lin(); return pp() + L0.svg + label(250, L0.y("surf") + 8, 130, 140, "مبلولة", BLUE, at(u, .2, .5), 24) + label(420, L0.y("epi"), 540, 150, "طرية", OLIVE, at(u, .7, .5), 24); });
shot([16, 1], fly(W, [260, 470, 1.7], 1.8), function (u, d, t) { var L0 = lin(); return pp() + L0.svg + label(210, L0.y("lp") + 20, 190, 650, "دم كتير", RED, at(u, 1.2, .5), 22); });
// 17 · just like inside your mouth: a bitten cheek heals in days
var MB = [320, 390, 1.35];
function mo(h) { return G('translate(' + MB[0] + ' ' + MB[1] + ') scale(' + MB[2] + ')', Z.mouth({ heal: h })); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mo(0); }, { tr: "fade" });
shot([17, 1], fly(W, [440, 410, 1.6], 1.8), function (u, d, t) { return pp() + mo(0) + label(MB[0] + MB[2] * 104, MB[1] + MB[2] * 12, 470, 600, "عضّة", ORANGE, at(u, 1.0, .5), 22); });
shot([17, 2], fly([440, 410, 1.6], W, 1.8), function (u, d, t) { return pp() + mo(at(u, .3, 1.6)) + chip("كام يوم", 320, 700, OLIVE, at(u, .6, .3), 26) + check(440, 700, .5, at(u, 1.2, .5), OLIVE); });
// 18 · small tears, even from birth, close in a few weeks
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var L0 = lin({ wound: at(u, .1, .5), heal: 0 }); return pp() + L0.svg + label(LB[0] - LB[2] * 20, L0.y("surf") + 30, 160, 140, "جرح صغير", ORANGE, at(u, .4, .5), 22); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { var L0 = lin({ wound: 1, heal: .45 * at(u, 0, 1.4) }); return pp() + L0.svg + label(LB[0] - LB[2] * 20, L0.y("surf") + 30, 160, 140, "جرح صغير", ORANGE, 1, 22); });
shot([18, 2], fly(W, [330, 330, 1.5], 1.8), function (u, d, t) { var L0 = lin({ wound: 1, heal: .45 + .55 * at(u, .2, 1.6) }); return pp() + L0.svg + chip("كام أسبوع", 330, 200, INK, at(u, .4, .3), 24); });
// 19 · but some things you shouldn't keep quiet about
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mom({ s: 1.5, floor: 830, p: { face: { mouth: "neutral", brows: "raised", eyes: blink(t) }, arms: [{ rel: [-20, 70], bend: 1, hand: "relaxed" }, { rel: [20, 70], bend: -1, hand: "relaxed" }] } }).svg + chip("!", 520, 150, ORANGE, at(u, .2, .3), 60); }, { tr: "fade" });
// 20 · the three signs: pain, a heavy dragging feeling, leaking with a laugh
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { var s = 1.4, x = 340, y = 830 - 208 * s;
  var P0 = PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: MOM, face: { mouth: "frown", brows: "worried", eyes: .8 * blink(t) }, head: { tilt: 8 }, arms: [{ to: [x - 22 * s, y - 6 * s], bend: 1, hand: "flat" }, { to: [x + 22 * s, y - 10 * s], bend: -1, hand: "flat" }] });
  return pp() + P0.svg + G('translate(130 200) scale(' + f(pop(at(u, .2, .4))) + ')', Z.bolt()) + chip("وجع", 130, 300, ORANGE, at(u, .4, .3), 24); });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.4); var p = pq(380, 255); return pp() + pel({ prolapse: k, hl: "uterus", dim: .4 }) + G('translate(560 120) scale(' + f(.8 * pop(at(u, .2, .4))) + ')', Z.weight()) + label(p[0], p[1] + 40 * k, 460, 600, "تقل لتحت", ORANGE, at(u, 1.0, .5), 22); }, { tr: "fade" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { var s = .95, x = 505, y = 775 - 208 * s, ps = 1.08, px = -165 * ps - 4, py = 30;
  var P0 = PERSON.front({ x: x, y: y + 2 * Math.sin(t * 9), s: s, legs: "stand", outfit: MOM, face: { mouth: "grin", eyes: .25 }, head: { tilt: -10 + 3 * Math.sin(t * 9) }, arms: [{ to: [x - 30 * s, y - 128 * s], bend: -1, hand: "relaxed" }, { to: [x + 24 * s, y - 8 * s], bend: 1, hand: "relaxed" }] });
  return pp() + G('translate(' + f(px) + ' ' + py + ') scale(' + ps + ')', Z.pelvisSide({ leak: at(u, .3, 1), hl: "bladder", dim: .45 })) + P0.svg + chip("هاهاها", 430, 300, ORANGE, at(u, .1, .3)) + chip("بتنقطي", 150, 620, BLUE, at(u, .8, .3), 24); });
// 21 · see a gynaecologist or a pelvic-floor physio
function clinic(t, u, n) { var y = 770 - 208;
  var M = PERSON.front({ x: 190, y: y, s: 1, legs: "stand", outfit: MOM, breath: .5 + .5 * Math.sin(t * 1.5), face: { mouth: "neutral", look: [.6, 0], eyes: blink(t) }, head: { turn: .4 } });
  var D = PERSON.front({ x: 450, y: y - 6, s: 1.04, legs: "stand", outfit: { base: "doctor", hair: "long", fem: true }, breath: .5 + .5 * Math.sin(t * 1.5 + 1), face: { mouth: (t * 3 | 0) % 2 ? "open" : "smile", look: [-.6, 0], eyes: blink(t + 1) }, head: { turn: -.4 } });
  return pp() + M.svg + D.svg + chip("دكتور نسا", 450, 120, OLIVE, n === 0 ? at(u, .2, .3) : 1, 24) + (n > 0 ? chip("علاج طبيعي لقاع الحوض", 450, 172, BLUE, at(u, .1, .3), 22) : ""); }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return clinic(t, u, 0); }, { tr: "fade" });
shot([21, 1], fly(W, [400, 330, 1.25], 1.8), function (u, d, t) { return clinic(t, u, 1); });
// 22 · many think it's normal and must be endured… no: common and treatable
function thinker(t, txt, k) { return mom({ s: 1.4, x: 230, floor: 830, p: { face: { mouth: "frown", brows: "worried", look: [.6, -.4], eyes: blink(t) }, head: { tilt: 6, turn: .2 }, arms: [{ rel: [-20, 70], bend: 1, hand: "relaxed" }, { rel: [20, 70], bend: -1, hand: "relaxed" }] } }).svg +
  G("", '<ellipse cx="470" cy="190" rx="140" ry="80" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><circle cx="350" cy="290" r="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><circle cx="325" cy="325" r="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + T(txt, 470, 202, 30, INK, 800), k); }
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + thinker(t, "عادي…", at(u, .3, .4)); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + thinker(t, "طبيعي بعد الولادة", 1); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + thinker(t, "لازم أستحمل", 1); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + thinker(t, "لازم أستحمل", 1) + cross(470, 190, 1.6, at(u, 0, .4)); });
function signs(u, tick) { return [[Z.bolt(), "وجع"], [Z.weight(), "تقل"], [Z.drops(), "تنقيط"]].map(function (c, i) { var x = 130 + i * 190, k = at(u, .1 + i * .2, .3);
  return G('translate(' + x + ' 330) scale(' + f(pop(k)) + ')', '<rect x="-80" y="-110" width="160" height="230" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><g transform="translate(0 -20) scale(.9)">' + c[0] + '</g>' + T(c[1], 0, 90, 26, INK, 800)) + check(x, 500, .6, tick ? at(u, .6 + i * .2, .4) : 0, OLIVE); }).join(""); }
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + signs(u, true) + chip("منتشر وليه علاج", 320, 640, OLIVE, at(u, .3, .3), 26); }, { tr: "fade" });
// 23 · in short: stretches, changes shape, heals fast — and pain is not normal
function recap(u, n) { var items = [[G('scale(.46)', Z.skirt({ pull: 1 })), "بيوسع"], [G('translate(0 40) scale(.52)', Z.tent({ pole: 1 }).svg), "بيغيّر شكله"], [G('scale(.44)', Z.lining({ wound: 1, heal: .9 }).svg), "بيلم بسرعة"]];
  return items.map(function (c, i) { if (i > n) return ""; var y = 160 + i * 230, k = at(u, .1, .3); return G('translate(0 0)', G('translate(190 ' + y + ') scale(' + f(i === n ? pop(k) : 1) + ')', c[0]) + chip(c[1], 470, y, [ORANGE, BLUE, OLIVE][i], i === n ? k : 1, 26)); }).join(""); }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recap(u, 0); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.min(2, Math.floor(u / .9)); return pp() + recap(u - n * .9, n) + (n > 0 ? recap(1, n - 1) : ""); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(320 330) scale(' + f(1.6 * pop(at(u, .1, .4))) + ')', Z.bolt()) + cross(320, 330, 2, at(u, .5, .5)) + chip("الوجع مش طبيعي", 320, 600, ORANGE, at(u, .3, .3), 28); }, { tr: "fade" });
// 24 · the oddest: it cleans itself — good bacteria keep it as acidic as tomato juice
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(320 380) scale(1.3)', Z.flora()); }, { tr: "fade" });
shot([24, 1], fly(W, [300, 360, 1.6], 1.8), function (u, d, t) { return pp() + G('translate(320 380) scale(1.3)', Z.flora()) + chip("بكتيريا نافعة", 320, 120, "#7b2f8f", at(u, .8, .3), 24); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(210 300) scale(.85)', Z.flora()) + G('translate(490 330) scale(.85)', Z.tomatoJuice()) + G('translate(70 640)', Z.phScale(500, [[4, "المهبل", ORANGE], [4.4, "", "#c8322a"]], at(u, .3, .4))) + chip("حمضي", 320, 90, ORANGE, at(u, .6, .3), 26); }, { tr: "fade" });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS;
  if (li === 0) s += momBaby(t, 304, 690, 1.45);
  else if (li === 1) { var k = clamp((t - LN[1].start) / 2.4), r = Z.rugae({ open: k, head: k * .7 }); s += G('translate(304 340) scale(1.12)', r.svg); }
  else { var k2 = clamp((t - LN[2].start) / 1.0), r2 = Z.rugae({ open: 1 - .9 * k2 }); s += G('translate(304 340) scale(1.12)', r2.svg); }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + G('translate(90 112) scale(.3)', Z.rugae({ open: .5 + .5 * Math.sin(t * 2) }).svg); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + G('translate(-40 -20) scale(.62)', Z.pelvisSide({ tent: .5 + .5 * Math.sin(t) })) +
    G('translate(500 140) scale(.42)', Z.rugae({ open: .2 }).svg) +
    callout("1", 450, 40, ease(u / .3)) + callout("2", 130, 60, ease(u / .3 - .5)) + callout("3", 560, 250, ease(u / .3 - 1)) + callout("4", 250, 250, ease(u / .3 - 1.5));
};
