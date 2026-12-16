window.CHUNKS = [[0.0], [0.0, 0.5714], [0.0, 0.6512], [0.0, 0.4194], [0.0, 0.2267, 0.4133, 0.6267, 0.7733], [0.0, 0.3243, 0.527, 0.6757, 0.8919], [0.0, 0.1912, 0.3971, 0.7206], [0.0, 0.3279, 0.5902, 0.8361], [0.0, 0.24, 0.56, 0.7733], [0.0, 0.4333], [0.0, 0.403, 0.6716, 0.8209], [0.0, 0.5], [0.0, 0.1687, 0.4699, 0.7229], [0.0, 0.2969, 0.5, 0.7344], [0.0, 0.381, 0.7143], [0.0, 0.3906, 0.6406, 0.8125], [0.0, 0.3878, 0.7347], [0.0, 0.36, 0.6933], [0.0, 0.3387, 0.5806, 0.8548], [0.0, 0.3538, 0.5538, 0.7538], [0.0, 0.381, 0.9286], [0.0, 0.2951, 0.6066, 0.7869], [0.0, 0.1705, 0.3295, 0.4886, 0.6705, 0.8523], [0.0, 0.2574, 0.4257, 0.5644, 0.8515], [0.0, 0.575], [0.0, 0.6304]];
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

// ── «تكميم ولا تحويل مسار؟» — shots. Drawings in draw.js (SB.*, traced from real plates and photos, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto
// the part being talked about and back out. The life is in the drawing: the stomach breathes, food and juice run, acid climbs.
var Z = SB, SC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function box(x, y, w, h, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "bx" + (++CLIPN);
  return G('translate(' + f(x + w / 2) + ' ' + f(y + h / 2) + ') scale(' + f(k) + ') translate(' + f(-w / 2) + ' ' + f(-h / 2) + ')', '<clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>'); }
// the drawings used across several lines
function full(o) { return Z.stomach(330, 380, 1, o || {}); }
function sleeve(o) { return Z.stomach(300, 380, 1, Object.assign({ mode: "sleeve" }, o || {})); }
function byp(o) { return Z.bypass(320, 390, .78, o || {}); }
function reflux(u) { return Z.stomach(300, 420, 1, { mode: "sleeve", cut: true, cutOes: true, acid: .45, reflux: .85, burn: 1, pressure: 1, les: "weak" }); }
function bars(k1, k2, hi) { var g = '<path d="M90 640 H560" stroke="#2a2016" stroke-width="3"/>', v = [[200, 55, SC.BLUE, "تكميم", k1], [440, 62, SC.ORANGE, "تحويل", k2]];
  v.forEach(function (b, i) { var h = b[1] * 7 * ease(b[4]); g += '<rect x="' + (b[0] - 60) + '" y="' + f(640 - h) + '" width="120" height="' + f(h) + '" fill="' + b[2] + '" stroke="#2a2016" stroke-width="2.4"' + (hi === i ? ' style="filter:drop-shadow(0 0 10px #f2c230)"' : '') + '/>' +
    (b[4] > .05 ? '<text x="' + b[0] + '" y="' + f(620 - h) + '" text-anchor="middle" style="font:800 40px \'Noto Serif\';fill:#2a2016">~' + Math.round(b[1] * ease(b[4])) + '٪</text>' : '') + '<text x="' + b[0] + '" y="690" text-anchor="middle" style="font:800 28px \'Noto Sans Arabic\';fill:#2a2016">' + b[3] + '</text>'; });
  return '<g data-flat="1">' + g + '<text x="320" y="120" text-anchor="middle" style="font:800 26px \'Noto Sans Arabic\';fill:#2a2016">من الوزن الزيادة بعد ٥ سنين</text></g>'; }
function sweatDrops(t, x, y) { var s = ""; for (var i = 0; i < 4; i++) { var p = (t * .5 + i / 4) % 1; s += G("", '<path d="M' + f(x + i * 26) + ' ' + f(y + p * 60) + ' q6 10 0 16 q-6 -6 0 -16z" fill="#9fd0ff" stroke="' + INK + '" stroke-width="1.2"/>', p > .8 ? (1 - p) * 5 : 1); } return s; }
function stars(t, x, y) { var s = ""; for (var i = 0; i < 3; i++) { var a = t * 2.4 + i * 2.1; s += T("✦", x + 60 * Math.cos(a), y + 18 * Math.sin(a), 26, "#f2c230", 800); } return s; }

// 4 · «طب الفرق في إيه؟» — the normal stomach, then the sleeve's cut line, ¾ removed, the banana-sized tube left
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + full() + q(130, 190, at(u, .2, .3)) + label(500, 140, 540, 70, "المعدة", OLIVE, at(u, .4, .5), 24); }, { tr: "fade" });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .8); return pp() + G("", full(), 1) + G("", full({ dash: 1 }), k) + chip("تكميم", 140, 120, BLUE, at(u, 0, .3), 26); });
shot([4, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + (k < 1 ? G("", full({ dash: 1 }), 1 - k) : "") + G("", sleeve({ ghost: .4 + .6 * k }), k) + chip("¾ بيتشال", 470, 90, ORANGE, at(u, .3, .3), 26); });
shot([4, 3], fly([320, 393, 1], [300, 380, 1.3], 1.8), function (u, d, t) { return pp() + sleeve({ ghost: 1 }) + label(330, 380, 210, 640, "خط الدبابيس", ORANGE, at(u, .9, .5), 22); }, { tr: "in" });
shot([4, 4], still(300, 380, 1.3), function (u, d, t) { return pp() + sleeve({ ghost: 1 }) + label(330, 380, 210, 640, "خط الدبابيس", ORANGE, 1, 22) + box(420, 520, 190, 150, Z.banana(95, 80, .58, -30), at(u, .1, .3)); });
// 5 · the bypass removes nothing: a small pouch the size of an egg, joined straight to the bowel
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + full() + chip("مش بيشيل حاجة", 320, 90, ORANGE, at(u, .2, .3), 24) + check(470, 260, 1.2, at(u, .5, .5), OLIVE); }, { tr: "out" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp() + label(250, 250, 90, 160, "الجيب", ORANGE, at(u, .3, .5), 24) + label(430, 310, 560, 120, "باقي المعدة", "#6d6a64", at(u, .7, .5), 22); }, { tr: "fade" });
shot([5, 2], fly(W, [270, 250, 1.7], 1.8), function (u, d, t) { return pp() + byp() + label(250, 250, 90, 160, "الجيب", ORANGE, 1, 24); });
shot([5, 3], fly([270, 250, 1.7], W, 1.8), function (u, d, t) { return pp() + byp({ food: at(u, .2, 1.5) }) + label(350, 520, 510, 600, "المصران", OLIVE, at(u, .8, .5), 24) + box(30, 560, 170, 180, Z.egg(85, 90, .95, 0), 1); });
shot([5, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + label(350, 520, 510, 600, "المصران", OLIVE, 1, 24) + box(30, 560, 170, 180, Z.egg(85, 90, .95, 0), 1); });
// 6 · the sleeve shrinks the plate; the bypass shrinks the plate and changes the road too
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .3, 1); return pp() + chip("تكميم", 320, 90, BLUE, at(u, 0, .3)) + Z.plateTop(320 - 150 * k, 240, 1, 130, 1) + G("", Z.plateTop(480, 240, 1, 70, .5) + Z.line([[300, 240], [380, 240]], ORANGE, 5) + '<path d="M380 226 L405 240 L380 254 Z" fill="#bd552f"/>', k); }, { tr: "fade" });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chip("تكميم", 320, 90, BLUE, 1) + Z.plateTop(170, 240, 1, 130, 1) + Z.plateTop(480, 240, 1, 70, .5) + Z.line([[300, 240], [380, 240]], ORANGE, 5) + '<path d="M380 226 L405 240 L380 254 Z" fill="#bd552f"/>' + check(480, 330, .7, at(u, .2, .5), OLIVE); });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chip("تكميم", 320, 90, BLUE, 1) + Z.plateTop(170, 240, 1, 130, 1) + Z.plateTop(480, 240, 1, 70, .5) + Z.line([[60, 380], [580, 380]], "#b9a98a", 2, ' stroke-dasharray="8 8"') + chip("تحويل", 320, 440, ORANGE, at(u, 0, .3)) + G("", Z.plateTop(130, 590, 1, 70, .5), at(u, .3, .5)); });
shot([6, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1); return pp() + chip("تكميم", 320, 90, BLUE, 1) + Z.plateTop(170, 240, 1, 130, 1) + Z.plateTop(480, 240, 1, 70, .5) + Z.line([[60, 380], [580, 380]], "#b9a98a", 2, ' stroke-dasharray="8 8"') + chip("تحويل", 320, 440, ORANGE, 1) + Z.plateTop(130, 590, 1, 70, .5) + G("", Z.roadSign(420, 580, .75), k) +
  (k > .5 ? Z.circ(420 + 90 * Math.cos(Math.PI + (t * 1.2 % 1) * Math.PI) * .75, 625 - 90 * Math.sin((t * 1.2 % 1) * Math.PI) * .75 * 1.1 - 40, 9, "#c9a27a", 1.4) : ""); });
// 7 · who loses more? close, the bypass a little ahead
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scale(320, 520, 1.6, "؟؟") + q(320, 300, at(u, .1, .3), 160); }, { tr: "fade" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bars(at(u, .1, 1.2), at(u, .3, 1.2)); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bars(1, 1, 1); });
shot([7, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bars(1, 1, 1) + measure(500, 206, 500, 255, at(u, .1, .5), "") + chip("فرق صغير", 470, 170, ORANGE, at(u, .3, .3), 20); });
// 8 · type 2 diabetes improves more with the bypass: food reaches the far bowel early, the meter drops
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.meter(320, 400, 1.8, "١٨٠", ORANGE) + chip("سكر", 320, 120, ORANGE, at(u, .1, .3), 26); }, { tr: "fade" });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bypass(250, 390, .66, { food: 1 }) + Z.meter(520, 520, .9, "١٨٠", ORANGE); }, { tr: "out" });
shot([8, 2], fly(W, [300, 520, 1.4], 1.8), function (u, d, t) { var gl = .5 + .5 * Math.sin(t * 4); return pp() + Z.bypass(250, 390, .66, { food: 1 }) + Z.meter(520, 520, .9, "١٨٠", ORANGE) + '<circle cx="292" cy="600" r="' + f(26 + 8 * gl) + '" fill="#f2c230" opacity="' + f(.25 + .2 * gl) + '"/>' + label(292, 600, 160, 700, "هرمونات الشبع", ORANGE, at(u, 1.0, .5), 22); });
shot([8, 3], fly([300, 520, 1.4], W, 1.8), function (u, d, t) { var k = at(u, .4, 1.2), v = Math.round(180 - 70 * k), ar = "٠١٢٣٤٥٦٧٨٩"; var vs = String(v).replace(/\d/g, function (c) { return ar[c]; });
  return pp() + Z.bypass(250, 390, .66, { food: 1 }) + Z.meter(520, 520, .9, vs, k > .9 ? OLIVE : ORANGE) + check(520, 380, .8, at(u, 1.6, .5), OLIVE); });
// 9 · «طب والحموضة؟» — the man with heartburn
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.heartburn({ t: t }) + q(540, 200, at(u, .1, .3)); }, { tr: "fade" });
shot([9, 1], fly(W, [320, 260, 1.6], 1.8), function (u, d, t) { return pp() + Z.heartburn({ t: t }) + chip("الفرق الكبير", 320, 120, ORANGE, at(u, .6, .3), 24); });
// 10 · the narrow sleeve: high pressure inside pushes acid up
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.stomach(300, 420, 1, { mode: "sleeve", cut: true, cutOes: true, acid: .45 }) + label(300, 420, 140, 650, "أنبوبة ضيقة", BLUE, at(u, .2, .5), 22); }, { tr: "fade" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.stomach(300, 420, 1, { mode: "sleeve", cut: true, cutOes: true, acid: .45, pressure: 1 }) + label(320, 420, 500, 600, "ضغط عالي", ORANGE, at(u, .2, .5), 24); });
shot([10, 2], fly(W, [280, 200, 1.5], 1.8), function (u, d, t) { return pp() + Z.stomach(300, 420, 1, { mode: "sleeve", cut: true, cutOes: true, acid: .45, pressure: 1, reflux: .85 * at(u, .2, 1.4), burn: at(u, .8, 1), les: "weak" }); });
shot([10, 3], still(280, 200, 1.5), function (u, d, t) { return pp() + reflux() + label(300, 160, 140, 110, "الحامض طالع", OLIVE, at(u, .1, .5), 22); });
// 11 · the link-in-bio hook over the reflux drawing
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + reflux(), u, { phase: "in" }); });
// 12 · back to heartburn: the bypass pouch makes almost no acid; the acid stays shut in the old stomach
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + reflux(), u, { phase: "out" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bypass(320, 400, .78, { cut: true, acid: .5 }) + label(250, 250, 230, 120, "جيب من غير حامض", BLUE, at(u, .3, .5), 22); }, { tr: "fade" });
shot([12, 2], fly(W, [340, 320, 1.3], 1.8), function (u, d, t) { return pp() + Z.bypass(320, 400, .78, { cut: true, acid: .5 }) + label(250, 250, 230, 120, "جيب من غير حامض", BLUE, 1, 22) + label(440, 420, 500, 110, "الحامض محبوس هنا", OLIVE, at(u, 1.0, .5), 22); });
shot([12, 3], still(340, 320, 1.3), function (u, d, t) { return pp() + Z.bypass(320, 400, .78, { cut: true, acid: .5 }) + label(250, 250, 230, 120, "جيب من غير حامض", BLUE, 1, 22) + label(440, 420, 500, 110, "الحامض محبوس هنا", OLIVE, 1, 22) + check(170, 340, .9, at(u, .2, .5), OLIVE); });
// 13 · so with bad reflux the doctor usually picks the bypass
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.clinic({ t: t }); }, { tr: "out" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.clinic({ t: t }) + chip("ارتجاع جامد", 470, 470, ORANGE, at(u, .1, .3), 22); });
shot([13, 2], fly(W, [510, 210, 2.0], 1.8), function (u, d, t) { return pp() + Z.clinic({ t: t }) + chip("ارتجاع جامد", 470, 470, ORANGE, 1, 22); });
shot([13, 3], still(510, 210, 2.0), function (u, d, t) { return pp() + Z.clinic({ t: t }) + '<ellipse cx="510" cy="200" rx="' + f(80 + 4 * Math.sin(t * 4)) + '" ry="100" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>' + check(560, 300, .5, at(u, .2, .5), OLIVE); });
// 14 · is the bypass always better? no, it has a price
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + q(140, 220, at(u, .1, .3)); }, { tr: "in" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + q(140, 220, 1) + chip("أحسن على طول؟", 320, 90, INK, at(u, .1, .3), 22); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + cross(140, 180, 1.4, at(u, 0, .5)) + chip("ليه تمن", 320, 90, ORANGE, at(u, .3, .3), 26); });
// 15 · vitamins, iron and calcium for life; dizziness and sweating with sweets
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G("", Z.bottle(110, 300, 1, "#bd552f", "B12"), at(u, .1, .4)) + G("", Z.bottle(320, 300, 1, "#4a6f8a", "حديد"), at(u, .5, .4)) + G("", Z.bottle(530, 300, 1, "#5e653a", "كالسيوم"), at(u, .9, .4)); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(110, 300, 1, "#bd552f", "B12") + Z.bottle(320, 300, 1, "#4a6f8a", "حديد") + Z.bottle(530, 300, 1, "#5e653a", "كالسيوم") + chip("طول العمر", 320, 560, OLIVE, at(u, .1, .3), 26); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.sweets(320, 480, 1.3) + stars(t, 320, 230) + sweatDrops(t, 300, 140); }, { tr: "fade" });
shot([15, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.sweets(320, 480, 1.3) + stars(t, 320, 230) + sweatDrops(t, 300, 140) + chip("دوخة وعرق", 320, 680, ORANGE, at(u, .1, .3), 24); });
// 16 · painkillers and smoking: an ulcer at the join
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.blister(200, 400, 1.3, -8) + G("", Z.cigarette(440, 430, 1.2, -10, t), at(u, .6, .4)); }, { tr: "fade" });
shot([16, 1], fly([320, 330, 1], [330, 230, 1.7], 1.8), function (u, d, t) { return pp() + Z.bypass(330, 330, .7, { ulcer: at(u, .6, 1.4) }) + Z.blister(170, 650, .8, -8) + Z.cigarette(470, 670, .9, -10, t); });
shot([16, 2], still(330, 230, 1.7), function (u, d, t) { return pp() + Z.bypass(330, 330, .7, { ulcer: 1 + .1 * Math.sin(t * 4) }) + label(325, 268, 180, 160, "قرحة", ORANGE, at(u, .1, .5), 22); });
// 17 · so for daily painkillers or a smoker who won't quit, the sleeve usually fits better
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.blister(200, 360, 1.2, -8) + chip("كل يوم", 200, 520, ORANGE, at(u, .2, .3)); }, { tr: "out" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.blister(200, 360, 1.2, -8) + chip("كل يوم", 200, 520, ORANGE, 1) + Z.cigarette(430, 420, 1.2, -10, t); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sleeve() + chip("التكميم أنسب", 470, 120, BLUE, at(u, .1, .3), 24) + check(470, 220, .9, at(u, .4, .5), OLIVE); }, { tr: "fade" });
// 18 · the sleeve is simpler and shorter, but there's no going back
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sleeve() + chip("أبسط وأقصر", 470, 120, BLUE, at(u, .1, .3), 24); });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tray(320, 260, 1.2) + Z.stomach(300, 590, .5, { mode: "sleeve", ghost: .5 }) + chip("مالوش رجوع", 520, 440, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([18, 2], fly(W, [320, 260, 1.5], 1.8), function (u, d, t) { return pp() + Z.tray(320, 260, 1.2) + Z.stomach(300, 590, .5, { mode: "sleeve", ghost: .5 }) + label(330, 230, 140, 110, "الجزء اللي اتشال", "#6d6a64", at(u, .9, .5), 20); });
shot([18, 3], still(320, 260, 1.5), function (u, d, t) { return pp() + Z.tray(320, 260, 1.2) + Z.stomach(300, 590, .5, { mode: "sleeve", ghost: .5 }) + label(330, 230, 140, 110, "الجزء اللي اتشال", "#6d6a64", 1, 20) + cross(420, 330, .9, at(u, .2, .5)); });
// 19 · it can later become a bypass, if the weight comes back or heartburn gets worse
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, 1); return pp() + Z.stomach(150, 400, .52, { mode: "sleeve" }) + G("", Z.line([[260, 400], [340, 400]], ORANGE, 6) + '<path d="M336 386 L360 400 L336 414 Z" fill="#bd552f"/>', k) + G("", Z.bypass(480, 380, .4, { food: 1 }), at(u, .8, .6)); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.stomach(150, 400, .52, { mode: "sleeve" }) + Z.line([[260, 400], [340, 400]], ORANGE, 6) + '<path d="M336 386 L360 400 L336 414 Z" fill="#bd552f"/>' + Z.bypass(480, 380, .4, { food: 1 }) + chip("تحويل مسار", 480, 110, ORANGE, at(u, .1, .3), 22); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.stomach(150, 400, .52, { mode: "sleeve" }) + Z.line([[260, 400], [340, 400]], ORANGE, 6) + '<path d="M336 386 L360 400 L336 414 Z" fill="#bd552f"/>' + Z.bypass(480, 380, .4, { food: 1 }) + chip("تحويل مسار", 480, 110, ORANGE, 1, 22) + chip("الوزن رجع", 200, 680, INK, at(u, .1, .3), 20); });
shot([19, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.stomach(150, 400, .52, { mode: "sleeve" }) + Z.line([[260, 400], [340, 400]], ORANGE, 6) + '<path d="M336 386 L360 400 L336 414 Z" fill="#bd552f"/>' + Z.bypass(480, 380, .4, { food: 1 }) + chip("تحويل مسار", 480, 110, ORANGE, 1, 22) + chip("الوزن رجع", 200, 680, INK, 1, 20) + chip("الحموضة زادت", 450, 680, ORANGE, at(u, .1, .3), 20); });
// 20 · the myth: the bypass is far more dangerous. No.
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + chip("أخطر بكتير؟", 320, 90, INK, at(u, .1, .3), 26); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + chip("أخطر بكتير؟", 320, 90, INK, 1, 26); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + chip("أخطر بكتير؟", 320, 90, INK, 1, 26) + cross(320, 90, 1.6, at(u, 0, .5)); });
// 21 · both by keyhole surgery; serious complications rare and similar
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.belly(320, 440, .95, { k: at(u, .1, 1.2) }) + label(320, 230, 470, 110, "الكاميرا", BLUE, at(u, 1.0, .5), 22); }, { tr: "fade" });
shot([21, 1], fly(W, [230, 420, 1.6], 1.8), function (u, d, t) { return pp() + Z.belly(320, 440, .95, {}) + label(205, 383, 110, 560, "فتحة صغيرة", ORANGE, at(u, .9, .5), 20); });
shot([21, 2], fly([230, 420, 1.6], W, 1.8), function (u, d, t) { return pp() + Z.belly(320, 440, .95, {}); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G("", Z.belly(320, 440, .95, {}), .2) + '<g data-flat="1">' + [[200, BLUE, "تكميم"], [440, ORANGE, "تحويل"]].map(function (b) { var h = 46 * at(u, .1, .8); return '<rect x="' + (b[0] - 60) + '" y="' + f(560 - h) + '" width="120" height="' + f(h) + '" fill="' + b[1] + '" stroke="#2a2016" stroke-width="2.4"/>' + T(b[2], b[0], 600, 26, INK, 800); }).join("") + '<path d="M100 560 H540" stroke="#2a2016" stroke-width="3"/></g>' + chip("قليلة وقريبة", 320, 380, OLIVE, at(u, .5, .3), 24); });
// 22 · bottom line
function both(t) { return Z.stomach(180, 380, .6, { mode: "sleeve" }) + Z.bypass(470, 360, .44, { food: 1 }); }
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + both(t) + chip("تكميم", 170, 70, BLUE, 1) + chip("تحويل", 470, 70, ORANGE, 1); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + both(t) + chip("تكميم", 170, 70, BLUE, 1) + chip("تحويل", 470, 70, ORANGE, 1) + chip("أبسط", 170, 680, BLUE, at(u, .1, .3), 22) + check(170, 610, .6, at(u, .3, .5), BLUE); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + both(t) + chip("تكميم", 170, 70, BLUE, 1) + chip("تحويل", 470, 70, ORANGE, 1) + chip("أبسط", 170, 680, BLUE, 1, 22) + check(170, 610, .6, 1, BLUE); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + both(t) + chip("تكميم", 170, 70, BLUE, 1) + chip("تحويل", 470, 70, ORANGE, 1) + chip("أبسط", 170, 680, BLUE, 1, 22) + check(170, 610, .6, 1, BLUE) + chip("حموضة + سكر", 470, 680, ORANGE, at(u, .1, .3), 22) + check(470, 610, .6, at(u, .3, .5), ORANGE); });
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.clinic({ t: t }); }, { tr: "fade" });
shot([22, 5], fly(W, [470, 560, 1.6], 1.8), function (u, d, t) { return pp() + Z.clinic({ t: t }) + chip("على حسب جسمك", 470, 420, OLIVE, at(u, 1.0, .3), 18); });
// 23 · the oddest: after both operations taste changes, and the sweets they loved become unbearable
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tongue(320, 380, 1.4); }, { tr: "fade" });
shot([23, 1], fly(W, [320, 300, 1.4], 1.8), function (u, d, t) { var gl = .5 + .5 * Math.sin(t * 3); return pp() + Z.tongue(320, 380, 1.4) + '<circle cx="320" cy="250" r="' + f(60 + 10 * gl) + '" fill="#f2c230" opacity="' + f(.15 + .15 * gl) + '"/>' + label(320, 250, 480, 130, "طعم الأكل", ORANGE, at(u, .9, .5), 22); });
shot([23, 2], fly([320, 300, 1.4], W, 1.8), function (u, d, t) { return pp() + Z.tongue(320, 380, 1.4) + chip("بيتغير", 470, 200, ORANGE, at(u, .3, .3), 26); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tongue(200, 330, 1.1) + Z.sweets(450, 560, .8); });
shot([23, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tongue(200, 330, 1.1) + Z.sweets(450, 560, .8) + cross(450, 560, 2.6, at(u, .1, .6)); });

// ── opening card (the hook, extra detail), bumper and summary art ──
window.SCENE = window.SCENE || {};
function heavyOnScale(t) {   // a heavy man stands on a bathroom scale, looking down at it, hand on his belly
  var x = 304, fl = 470, s = 1.5, g = Z.scale(x, fl + 60, 1.3, "١٢٠");
  var b = { x: x, y: fl - 104 * s, s: s, outfit: { base: "casual", colors: { shirt: "#7f97a6", shirtD: "#61798a" } }, legs: "stand", heavy: 1, breath: .5 + .5 * Math.sin(t * 1.4),
    head: { tilt: 10, nod: .3 }, face: { brows: "worried", mouth: "frown", look: [0, .9], eyes: 1 } };
  b.arms = [{ to: [x - 10 * s, fl - 150 * s], hand: "flat", bend: 1, front: true, rot: 10 }, { to: [x + 48 * s, fl - 104 * s + 14 * s], hand: "relaxed", bend: -1 }];
  return g + PERSON.front(b).svg + chip("١٢٠ كيلو", 500, 120, ORANGE, 1, 24);
}
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS;
  if (li === 0) s += heavyOnScale(t);
  else if (li === 1) s += G('translate(36 0) scale(.84)', Z.clinic({ t: t }));
  else s += G('translate(-20 -60) scale(.9)', Z.heartburn({ t: t })) + '<g transform="translate(400 30)"><rect width="190" height="250" fill="#eee5d0" stroke="' + INK + '" stroke-width="2.4"/><clipPath id="hbx"><rect width="190" height="250"/></clipPath><g clip-path="url(#hbx)">' + Z.stomach(108, 150, .34, { mode: "sleeve", cut: true, cutOes: true, acid: .55, reflux: .9, burn: 1, pressure: 1 }) + '</g></g>' + Z.line([[400, 270], [300, 330]], INK, 2) + chip("حموضة", 495, 310, ORANGE, 1, 22);
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.stomach(92, 108, .2, { mode: "sleeve", ghost: .7 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.stomach(150, 150, .3, { mode: "sleeve", ghost: .6 }) + Z.bypass(430, 140, .25, { food: 1 }) +
    callout("1", 70, 50, ease(u / .3)) + callout("2", 540, 50, ease(u / .3 - .5)) + callout("3", 360, 70, ease(u / .3 - 1)) + callout("4", 470, 250, ease(u / .3 - 1.5));
};
