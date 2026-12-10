window.CHUNKS = [[0.0, 0.4576, 0.6949], [0.0, 0.575], [0.0, 0.4194], [0.0, 0.3922, 0.7647], [0.0, 0.4035, 0.807], [0.0], [0.0, 0.3523, 0.7841], [0.0, 0.5441], [0.0, 0.4262], [0.0, 0.2791], [0.0, 0.2333, 0.5, 0.75], [0.0], [0.0, 0.3023, 0.6977], [0.0, 0.6585], [0.0, 0.5349], [0.0, 0.2623, 0.8197], [0.0, 0.5357], [0.0, 0.403, 0.6567], [0.0, 0.48, 0.74], [0.0, 0.5795], [0.0], [0.0, 0.2976, 0.619], [0.0, 0.4, 0.7143], [0.0, 0.5385, 0.7179], [0.0, 0.7041], [0.0], [0.0, 0.6304]];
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

// ── «إزاي كنت جوه جدتك؟» — the eggs episode. Drawings in draw.js (EG.*) and the birth episode's cut (BR.pregCut).
// Camera: the «طب إزاي؟» move — still on one drawing, then one eased fly onto the part being talked about.
var LABEL0 = label; label = function () { return LABEL0.apply(null, arguments).replace(/<text /g, '<text paint-order="stroke" stroke="' + PAPER + '" stroke-width="6" stroke-linejoin="round" '); };
var PAPER0 = paper; paper = function () { return PAPER0() + BR.DEFS; };
function holdFly(a, b, u0, dur) { return function (u) { var k = ease((u - u0) / (dur || 1.8)); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), a[2] * Math.pow(b[2] / a[2], k)]; }; }
function camPath(a, keys) { return function (u) { var c = a; for (var i = 0; i < keys.length; i++) { var kk = keys[i], k = ease((u - kk[0]) / kk[1]), b = kk[2]; if (k <= 0) break; c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; } return c; }; }
var GREEN = "#5e653a", WALLC = "#c8553d";
var WIDE = [320, 393, 1];
// the pregnant cut (grandmother carrying the mother), placed like the birth episode
function Q(x, y) { return [12 + .82 * x, 60 + .82 * y]; }
function body(o) { return G('translate(12 60) scale(.82)', BR.pregCut(o || {})); }
var BABYC = Q(300, 400), PELV = Q(214, 300);   // the baby's middle; its little pelvis (where her ovaries sit)
function ovary(o, x, y, s) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', EG.ovaryCut(o)); }
function zoomIn(cx, cy, r, inner, k) { return inset(cx, cy, r, inner, k); }
function youEgg(x, y, s, k) { return G('', EG.egg(x, y, s, { glow: 1 }), k); }
function spermBand(t, k) { return EG.spermSwarm(320, 330, 700, 420, 14, k, 3); }
// the 3-generation chain: grandmother's cut → the baby (mom) → her ovary → the egg (you)
function chain(u, t, kk) {
  var s = body();
  s += label(Q(60, 300)[0], Q(60, 300)[1], 110, 730, "جدتك", GREEN, kk[0], 26) + label(BABYC[0], BABYC[1], 330, 730, "مامتك", WALLC, kk[1], 26);
  s += zoomIn(480, 210, 135, G('scale(.46)', EG.ovaryCut({ dens: 1, graaf: 0 })) + youEgg(30, -20, .28, 1), kk[2]);
  if (kk[2] > 0) s += '<path d="M' + f(PELV[0]) + ' ' + f(PELV[1]) + ' L' + f(400) + ' ' + f(300) + '" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 5" opacity="' + f(kk[2]) + '"/>';
  s += tag("إنت", 510, 100, kk[3], 28, ORANGE);
  return s;
}

// ── opening card: the grandmother pregnant with your mom; inside the baby's tiny ovary, the egg you came from
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = "";
  if (li === 0) { var l = LN[0], k1 = ease((t - l.start) / .5), zk = ease((t - l.start - 1.2) / 2.0), zs = 1 + .3 * zk;
    s += G('translate(70 40) scale(.62) translate(300 400) scale(' + f(zs) + ') translate(-300 -400)', appear(k1, BR.pregCut({})));
    s += G('', T("مامتك", 470, 560, 30, WALLC, 800), ease((t - l.start - 1.6) / .4));
  } else { var l1 = LN[1], k2 = ease((t - l1.start) / .4);
    s += G('translate(70 40) scale(.62) translate(300 400) scale(1.3) translate(-300 -400)', BR.pregCut({}));
    s += inset(430, 330, 160, G('scale(.5)', EG.ovaryCut({ dens: 1, graaf: 0 })) + youEgg(30, -20, .32, 1), k2);
    s += G('', T("إنت", 460, 540, 34, ORANGE, 800), ease((t - l1.start - 1.0) / .3)) + G('', T("جدتك", 150, 620, 30, GREEN, 800), ease((t - l1.start - 1.6) / .3));
  }
  return s;
};
SCENE.bumper = function (u, t) { return '<clipPath id="bmc"><circle cx="90" cy="100" r="70"/></clipPath><g clip-path="url(#bmc)">' + BR.DEFS + EG.egg(90, 100, .42, {}) + '</g>'; };
SCENE.outro = function (svg, u, t) {
  return G('translate(10 6) scale(.32)', BR.pregCut({})) + inset(330, 140, 90, G('scale(.3)', EG.ovaryCut({ dens: 1, graaf: 0 })), 1) + EG.egg(510, 140, .45, { glow: 1 }) +
    N("1", 40, 40, 22, INK) + N("2", 120, 150, 22, WALLC) + N("3", 330, 40, 22, INK) + N("4", 560, 40, 22, ORANGE) +
    '<path d="M230 140 L240 140 M420 140 L440 140" stroke="' + INK + '" stroke-width="3"/>';
};

// 3 · «قاعدة صغيرة»: the rule card — men keep making, women are born with all
shot(3, still(320, 393, 1), function (u, d, t) {
  return paper() + spermBand(t, at(u, 0, 1.2)) + tag("قاعدة صغيرة", 320, 690, at(u, .3, .3), 30, INK);
});
// 4 · men: millions of sperm a day… / women: born with every egg… / not one new one
shot(4, still(320, 393, 1), function (u, d, t) {
  return paper() + spermBand(t, 1) + tag("ملايين كل يوم", 320, 690, at(u, .2, .3), 30, BLUE) + label(330, 300, 520, 110, "حيوان منوي", BLUE, at(u, .6, .4), 24);
});
shot([4, 1], holdFly([320, 393, 1], [320, 420, 1.12], 1.2, 1.8), function (u, d, t) {
  return paper() + ovary({ dens: 1 }, 320, 400, 1.05) + label(320 - 260, 400 - 10, 110, 130, "المبيض", GREEN, at(u, .2, .4), 26) + tag("كل البويضات من الأول", 320, 690, at(u, .5, .3), 26, GREEN);
});
shot([4, 2], still(320, 420, 1.12), function (u, d, t) {
  return paper() + ovary({ dens: 1 }, 320, 400, 1.05) + tag("ولا واحدة جديدة", 320, 690, 1, 28, ORANGE) +
    G('translate(320 200)', '<circle r="44" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2.4"/>' + T("+1", 0, 14, 40, INK, 800)) + cross(320, 200, 1.4, at(u, .2, .4));
});
// 5 · «طب البويضات دي بتتعمل إمتى؟» — the mother pregnant with a girl, the question mark over the baby
shot(5, still(320, 393, 1), function (u, d, t) {
  return paper() + appear(at(u, 0, .5), body()) + G('', T("؟", BABYC[0] + 30, BABYC[1] - 170, 90, ORANGE, 800), at(u, .2, .3));
});
// 6 · while the girl is a fetus in the 5th month… her ovary holds about 7 million eggs… the most in her life
shot(6, holdFly(WIDE, [BABYC[0] - 30, BABYC[1] - 40, 1.5], .2, 1.8), function (u, d, t) {
  return paper() + body() + label(BABYC[0], BABYC[1], 160, 700, "جنين في الشهر الـ5", WALLC, at(u, .3, .4), 26);
});
shot([6, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + ovary({ dens: 1 }, 320, 420, 1.08) + numBox(count(7000000, at(u, .1, 2.2)), 320, 120, at(u, 0, .3), 40) + label(320 - 250, 410, 120, 700, "بويضات نايمة", GREEN, at(u, .8, .4), 24);
});
shot([6, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + ovary({ dens: 1 }, 320, 420, 1.08) + numBox("7,000,000", 320, 120, 1, 40) + tag("أكبر رقم في حياتها", 320, 700, at(u, .1, .3), 28, ORANGE);
});
// 7 · birth: 1–2 million… first period: about 300,000 (the real curve)
var CHC = [320, 400], CHS = 1.05;
function chart(k, marks) { return G('translate(' + CHC[0] + ' ' + CHC[1] + ') scale(' + CHS + ')', EG.eggChart(k, { marks: marks })); }
function MK(u, which) { var all = [[-.35, 7, "7 مليون", 1, 70, 10], [0, 1.6, "1–2 مليون", 1, 80, 0], [12.5, .32, "300 ألف", 1, 20, -22], [51, .001, "~1000", 1, -20, -24]]; return all.filter(function (m, i) { return which.indexOf(i) >= 0; }).map(function (m, i) { var c = m.slice(); c[3] = typeof u === "number" ? u : 1; return c; }); }
shot(7, still(320, 393, 1), function (u, d, t) {
  var k = .02 + .18 * at(u, .2, d - .4);
  return paper() + chart(k, MK(1, [0]).concat(MK(at(u, d - .8, .4), [1])));
});
shot([7, 1], holdFly(WIDE, [300, 440, 1.25], .2, 1.8), function (u, d, t) {
  return paper() + chart(.2 + .17 * at(u, 0, 1.6), MK(1, [0, 1]).concat(MK(at(u, 1.4, .4), [2])));
});
// 8 · a piggy bank filled once… after that only withdrawals, never a deposit
shot(8, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(300 380) scale(1.15)', EG.piggy({ fill: 1 - .2 * at(u, .3, d) })) + tag("اتملت مرة واحدة", 320, 120, at(u, .2, .3), 28, GREEN);
});
shot([8, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(300 380) scale(1.15)', EG.piggy({ fill: .8 - .4 * at(u, 0, d), coins: 1 })) + tag("سحب بس", 200, 120, 1, 28, ORANGE) +
    G('translate(470 120)', '<rect x="-70" y="-30" width="140" height="56" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>' + T("إيداع", 0, 8, 26, INK, 800)) + cross(470, 116, 1.2, at(u, .5, .4));
});
// 9 · 300,000… how many will she use? (the cliffhanger before the bio line)
shot(9, still(320, 393, 1), function (u, d, t) {
  return paper() + ovary({ dens: .25, graaf: 0 }, 320, 420, 1.08) + numBox("300,000", 320, 120, at(u, 0, .3), 40);
});
shot([9, 1], holdFly(WIDE, [320, 420, 1.25], .1, 1.6), function (u, d, t) {
  return paper() + ovary({ dens: .25, graaf: 0 }, 320, 420, 1.08) + numBox("300,000", 320, 120, 1, 40) + G('', T("؟", 320, 700, 110, ORANGE, 800), at(u, .2, .3));
});
// 10–11 · the link-in-bio line: blur, phone, tap; then «نرجع للبويضات» back to the ovary
shot(10, still(320, 393, 1), function (u, d, t) { return LINKHOOK.frame(paper() + ovary({ dens: .25, graaf: 0 }, 320, 420, 1.08), u, { phase: "in" }); });
shot(11, still(320, 393, 1), function (u, d, t) { return LINKHOOK.frame(paper() + ovary({ dens: .25, graaf: 0 }, 320, 420, 1.08), u, { phase: "out" }); });
// 12 · every month about 1000 eggs wake up and grow together
shot(12, still(320, 393, 1), function (u, d, t) {
  return paper() + ovary({ dens: .25, wake: at(u, .1, d - .2), graaf: 0 }, 320, 420, 1.08) + tag("~1000 كل شهر", 320, 120, at(u, .3, .3), 30, ORANGE);
});
// 13 · only one wins and is released… the rest die
shot(13, holdFly(WIDE, [380, 330, 1.3], 1.2, 1.8), function (u, d, t) {
  return paper() + ovary({ dens: .25, wake: 1, win: at(u, .1, 1.4) }, 320, 420, 1.08) + tag("واحدة بس", 320, 120, at(u, .4, .3), 30, ORANGE);
});
shot([13, 1], still(380, 330, 1.3), function (u, d, t) {
  return paper() + ovary({ dens: .25, wake: 1, win: 1, burst: at(u, .1, d - .1) }, 320, 420, 1.08) + label(320 - 110, 420 - 120, 140, 640, "الباقي بيموت", INK, at(u, .3, .4), 24);
});
// 14 · like 1000 runners in a race… only one makes it
shot(14, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 420) scale(.95)', EG.race(at(u, 0, 2.4))) + tag("1000 عدّاء", 320, 150, at(u, .2, .3), 30, INK);
});
shot([14, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 420) scale(.95)', EG.race(.85 + .15 * at(u, 0, 1.2))) + tag("واحد بس", 320, 150, 1, 30, ORANGE) + check(540, 250, 1.2, at(u, .6, .4), GREEN);
});
// 15 · in her whole life… only 400 to 500 released… out of 7 million
shot(15, still(320, 393, 1), function (u, d, t) {
  return paper() + chart(1, MK(1, [0, 1, 2, 3])) + T("طول العمر", 320, 110, 30, INK, 800);
});
shot([15, 1], still(320, 393, 1), function (u, d, t) {
  var s = paper(); for (var i = 0; i < 40; i++) { var x = 90 + (i % 8) * 66, y = 230 + Math.floor(i / 8) * 66; s += G('', EG.egg(x, y, .17, {}), at(u, i * .03, .2)); }
  return s + bigNum("400–500", "بويضة بس", 320, 640, at(u, .6, .3), ORANGE, 70);
});
shot([15, 2], holdFly(WIDE, [320, 393, .82], .1, 1.6), function (u, d, t) {
  var s = paper(); for (var i = 0; i < 40; i++) { var x = 90 + (i % 8) * 66, y = 230 + Math.floor(i / 8) * 66; s += EG.egg(x, y, .17, {}); }
  return s + bigNum("400–500", "بويضة بس", 320, 640, 1, ORANGE, 70) + numBox("من 7,000,000", 320, 110, at(u, .2, .3), 34);
});
// 16 · why does fertility drop with age? — a woman of 35 (person kit), worried
function woman(face, x) { return PERSON.front({ x: x || 200, y: 470, s: 1.05, outfit: "womanCasual", face: face, breath: .5 + .5 * Math.sin(window.__t * 1.6) }).svg; }
shot(16, still(320, 393, 1), function (u, d, t) {
  return paper() + appear(at(u, 0, .4), woman({ mouth: "neutral", brows: "worried" }, 320)) + G('', T("؟", 450, 170, 90, ORANGE, 800), at(u, .3, .3));
});
// 17 · eggs age with her: 35 years old… her eggs are 35 too
shot(17, still(320, 393, 1), function (u, d, t) {
  return paper() + woman({ mouth: "neutral", brows: "raised" }) + EG.egg(470, 330, .75, { age: .3 * at(u, 0, d) });
});
shot([17, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + woman({ mouth: "neutral", brows: "raised" }) + EG.egg(470, 330, .75, { age: .3 }) + numBox("35 سنة", 200, 100, at(u, 0, .3), 32);
});
shot([17, 2], holdFly(WIDE, [460, 360, 1.3], .3, 1.8), function (u, d, t) {
  return paper() + woman({ mouth: "neutral", brows: "raised" }) + EG.egg(470, 330, .75, { age: .3 + .4 * at(u, 0, d) }) + numBox("35 سنة", 200, 100, 1, 32) + numBox("35 سنة", 470, 520, at(u, .1, .3), 32);
});
// 18 · when the stock is almost gone… periods stop… that's menopause
shot(18, still(320, 393, 1), function (u, d, t) {
  return paper() + ovary({ dens: .25 * (1 - .9 * at(u, 0, d)), graaf: 0, age: at(u, 0, d) }, 320, 420, 1.08) + tag("المخزون", 320, 120, at(u, .1, .3), 30, GREEN);
});
shot([18, 1], holdFly(WIDE, [480, 560, 1.4], .1, 1.8), function (u, d, t) {
  return paper() + chart(1, MK(1, [0, 1, 2]).concat(MK(at(u, .6, .4), [3])));
});
shot([18, 2], still(480, 560, 1.4), function (u, d, t) {
  var p = EG.eggChart.XY(51, .001);
  return paper() + chart(1, MK(1, [0, 1, 2, 3])) + tag("سن اليأس", CHC[0] + p[0] * CHS - 40, CHC[1] + p[1] * CHS - 70, at(u, 0, .3), 24, BLUE);
});
// 19 · many think the pill saves eggs… no, each month's 1000 still die
shot(19, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 380) scale(1.4)', EG.pillPack({ taken: Math.round(9 * at(u, 0, d)) })) + tag("بتحوّش البويضات؟", 320, 650, at(u, .3, .3), 28, BLUE);
});
shot([19, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 230) scale(.8)', EG.pillPack({ taken: 9 })) + cross(320, 230, 2.2, at(u, 0, .35)) +
    ovary({ dens: .25, wake: 1, win: .6 * at(u, .4, d - .6), graaf: 0 }, 320, 560, .72) + tag("بيموتوا برضه", 320, 730, at(u, .8, .3), 26, ORANGE);
});
// 20 · «طب وإيه حكاية جدتك؟» — back to the grandmother, carrying your mom
shot(20, still(320, 393, 1), function (u, d, t) {
  return paper() + appear(at(u, 0, .4), body()) + label(Q(60, 300)[0], Q(60, 300)[1], 110, 730, "جدتك", GREEN, at(u, .2, .4), 26);
});
// 21 · your mom as a fetus inside your grandmother… her ovary was making eggs… among them the egg you came from
shot(21, holdFly(WIDE, [BABYC[0] - 20, BABYC[1] - 30, 1.35], .1, 1.8), function (u, d, t) {
  return paper() + body() + label(Q(60, 300)[0], Q(60, 300)[1], 110, 730, "جدتك", GREEN, 1, 26) + label(BABYC[0], BABYC[1], 330, 730, "مامتك", WALLC, at(u, .3, .4), 26);
});
shot([21, 1], still(320, 393, 1), function (u, d, t) { return paper() + chain(u, t, [1, 1, at(u, .1, .5), 0]); });
shot([21, 2], holdFly(WIDE, [490, 220, 1.7], .1, 1.8), function (u, d, t) { return paper() + chain(u, t, [1, 1, 1, at(u, 1.0, .3)]); });
// 22 · grandma carried mom… mom carried a piece of you… three generations in one body
shot(22, holdFly([490, 220, 1.7], WIDE, .1, 1.8), function (u, d, t) { return paper() + chain(u, t, [1, 1, 1, 1]); });
shot([22, 1], still(320, 393, 1), function (u, d, t) { return paper() + chain(u, t, [1, 1, 1, 1]) + '<circle cx="510" cy="190" r="' + f(40 + 6 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>'; });
shot([22, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + chain(u, t, [1, 1, 1, 1]) + numBox("3 أجيال", 320, 90, at(u, 0, .3), 38);
});
// 23 · bottom line: made once… fewer every month… when they run out, periods stop (a 3-step strip)
function recap(k) {
  return G('translate(330 150) scale(.5)', EG.ovaryCut({ dens: 1, graaf: 0 })) + G('', N("1", 40, 120, 40, ORANGE), k[0]) +
    G('translate(330 390) scale(.5)', EG.eggChart(1, {})) + G('', N("2", 40, 380, 40, ORANGE), k[1]) +
    G('translate(330 630) scale(.5)', EG.ovaryCut({ dens: .02, graaf: 0, age: 1 })) + G('', N("3", 40, 620, 40, ORANGE), k[2]);
}
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + appear(1, recap([1, 0, 0])) + tag("مرة واحدة", 520, 60, at(u, .2, .3), 26, ORANGE); });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return paper() + recap([1, 1, 0]) + tag("مرة واحدة", 520, 60, 1, 26, ORANGE) + tag("بتقل كل شهر", 520, 300, at(u, .1, .3), 26, ORANGE); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + recap([1, 1, 1]) + tag("مرة واحدة", 520, 60, 1, 26, ORANGE) + tag("بتقل كل شهر", 520, 300, 1, 26, ORANGE) + tag("الدورة بتقف", 520, 540, at(u, .1, .3), 26, ORANGE); });
// 24 · stranger still: the egg stays paused mid-division from before the girl is born… until it's released, maybe 40 years later
shot(24, holdFly(WIDE, [340, 380, 1.5], .8, 1.8), function (u, d, t) {
  return paper() + EG.egg(320, 380, 1.55, { chrom: at(u, .1, .6), pause: at(u, 1.0, .3) }) + label(340, 380, 520, 700, "واقفة في نص الانقسام", BLUE, at(u, 1.3, .4), 22);
});
shot([24, 1], still(340, 380, 1.5), function (u, d, t) {
  return paper() + EG.egg(320, 380, 1.55, { chrom: 1, pause: 1 }) + numBox(count(40, at(u, 0, 1.4)) + " سنة", 330, 140, at(u, 0, .3), 40);
});
