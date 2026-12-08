window.CHUNKS = [[0.0, 0.3404, 0.6383], [0.0, 0.2927, 0.6585], [0.0, 0.4615], [0.0, 0.2708, 0.625], [0.0, 0.5], [0.0, 0.36, 0.6133, 0.84], [0.0, 0.2456, 0.6491], [0.0, 0.625], [0.0, 0.4, 0.6], [0.0, 0.2034, 0.4746, 0.8136], [0.0, 0.5], [0.0, 0.2745, 0.6863], [0.0, 0.4043, 0.7447], [0.0, 0.3214, 0.6607], [0.0, 0.3958, 0.625], [0.0], [0.0, 0.4706, 0.7843], [0.0, 0.3286, 0.6857], [0.0, 0.3878, 0.7347], [0.0, 0.2613, 0.4865, 0.7297], [0.0, 0.2143, 0.5857, 0.7714], [0.0, 0.2879, 0.6818], [0.0, 0.2162, 0.6216], [0.0, 0.3556, 0.9333], [0.0, 0.3485, 0.7121], [0.0, 0.3125, 0.6094, 0.75], [0.0, 0.2706, 0.4471, 0.6941, 0.8706], [0.0, 0.321, 0.5062, 0.7407], [0.0], [0.0, 0.6304]];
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

// ── «الجاثوم» (sleep paralysis) — shots. Drawings in draw.js (SP.*: the brain traced from a real midsagittal specimen, the
// foot, chest, breaker, the room; see ../refs/SOURCES.md), people from the shared person kit, the eye from the lash-curler
// episode (LC.eyeFront, traced from real photos). Camera: the «طب إزاي؟» move — dead still, then an eased fly in or out.
var Z = SP, LCO = Z.C;
var W = [320, 393, 1];
function pp() { return paper() + Z.DEFS + LC.DEFS; }                      // paper card + draw.js gradients
function dk() { return Z.DEFS + LC.DEFS + Z.room({ corner: 1 }); }          // the dark bedroom (it paints its own night)
function q(x, y, k, sz, col) { return G("", T("؟", x, y, sz || 140, col || ORANGE, 800), clamp(k == null ? 1 : k)); }
// a pill label with a leader line (reads on the dark room and on paper alike)
function pill(px, py, lx, ly, txt, col, k) {
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var w = txt.length * 13 + 30, ax = lx < px ? lx + w / 2 : lx - w / 2, ex = lerp(px, ax, clamp(k * 1.6)), ey = lerp(py, ly, clamp(k * 1.6));
  return '<path d="M' + f(px) + ' ' + f(py) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#fff" stroke-width="5" opacity=".6"/><path d="M' + f(px) + ' ' + f(py) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="1.8"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="5" fill="' + INK + '" stroke="#fff" stroke-width="1.5"/>' +
    (k > .55 ? G("", '<rect x="' + f(lx - w / 2) + '" y="' + f(ly - 20) + '" width="' + w + '" height="38" rx="8" fill="' + (col || INK) + '"/>' + T(txt, lx, ly + 8, 21, "#fbf8f1", 800), clamp((k - .55) / .3)) : "");
}
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function box(x, y, w, h, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "bx" + (++CLIPN);
  return G('translate(' + f(x + w / 2) + ' ' + f(y + h / 2) + ') scale(' + f(k) + ') translate(' + f(-w / 2) + ' ' + f(-h / 2) + ')', '<clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>'); }
function blinkAt(t, per) { var p = (t % (per || 3.7)) / (per || 3.7); return p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; }
function bedS(t, o, x, y, s) { return Z.sleeper(x == null ? -10 : x, y == null ? 600 : y, s || 1.25, o || {}); }
function arrowH(x1, x2, y, k, col) { var d = x2 > x1 ? 1 : -1; return '<g opacity="' + f(k) + '"><path d="M' + x1 + ' ' + y + ' H' + x2 + '" stroke="' + col + '" stroke-width="8" stroke-linecap="round"/><path d="M' + (x2 - d * 22) + ' ' + (y - 16) + ' L' + x2 + ' ' + y + ' L' + (x2 - d * 22) + ' ' + (y + 16) + '" fill="none" stroke="' + col + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>'; }
function gaze(t) { var period = .55, ph = (t % (period * 2)) / period, k = ph < 1 ? ease(ph / .35) : 1 - ease((ph - 1) / .35); return lerp(-1, 1, k); }
var HC = [70, 120, 1.05];                                                   // the head cut, filling the panel
function head(o) { return Z.headCut(HC[0], HC[1], HC[2], o); }
function hA(k) { return Z.headAnchor(HC[0], HC[1], HC[2], k); }
function cordPt() { return [HC[0] + HC[2] * 165, HC[1] + HC[2] * 470]; }
var PONS = hA("pons"), AMY = hA("amyg"), CC = hA("cc");

// 4 · «طب إحنا بنتشل كده ليه أصلاً؟» — him frozen in bed, the question
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return dk() + '<g style="filter:grayscale(.6)">' + bedS(t, { eyes: 1.2, brows: "worried", look: [.5 * Math.sin(t * 2.5), -.5], strain: 1 }).svg + '</g>' + q(470, 300, at(u, .1, .3), 150, "#f0d9a8"); });
shot([4, 1], fly(W, [180, 520, 1.8], 1.8), function (u, d, t) { return dk() + '<g style="filter:grayscale(.6)">' + bedS(t, { eyes: 1.2, brows: "worried", look: [.5 * Math.sin(t * 2.5), -.5], strain: 1 }).svg + '</g>' + q(470, 300, 1, 150, "#f0d9a8"); });
// 5 · dream sleep, then the brain switches the muscles off (the pons sends «off» down the cord)
shot(5, still(W[0], W[1], W[2]), function (u, d, t) {
  var z = ""; for (var i = 0; i < 3; i++) { var p = (t * .35 + i / 3) % 1; z += G("", T("z", 150 + p * 60 + i * 8, 450 - p * 140, 26 + p * 22, "#cfd9ea", 800), p < .15 ? p / .15 : 1 - p); }
  return dk() + bedS(t, { eyes: 0 }).svg + z;
}, { tr: "out" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 0 }).svg + Z.dreamRun(330, 300, .9 * pop(at(u, 0, .6))) + chip("نوم الأحلام", 470, 520, BLUE, at(u, .3, .3)); });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ stem: at(u, .2, .8), eyes: 0 }) + pill(PONS[0], PONS[1], 120, 560, "جذع المخ", ORANGE, at(u, .4, .5)); }, { tr: "in" });
shot([5, 3], fly(W, [PONS[0] - 20, PONS[1] + 120, 1.6], 1.8), function (u, d, t) { var c = cordPt(); return pp() + head({ stem: 1, eyes: 0 }) + pill(PONS[0], PONS[1], 120, 560, "جذع المخ", ORANGE, 1) + pill(c[0], c[1], 130, 700, "النخاع الشوكي", BLUE, at(u, .6, .5)); });
// 6 · dreaming of running or fighting — but the body stays still
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 0 }).svg + Z.dreamRun(330, 300, .95); }, { tr: "out" });
shot([6, 1], fly(W, [330, 300, 1.45], 1.8), function (u, d, t) { return dk() + bedS(t, { eyes: 0 }).svg + Z.dreamRun(330, 300, .95); });
shot([6, 2], fly([330, 300, 1.45], W, 1.6), function (u, d, t) { var B = bedS(t, { eyes: 0 }); return dk() + B.svg + Z.dreamRun(330, 300, .95) + pill(B.chest[0] + 40, B.chest[1] + 10, 470, 470, "مش بيتحرك", OLIVE, at(u, .9, .5)) + check(560, 400, .9, at(u, 1.3, .5), "#e9e2cf"); });
// 7 · like cutting the power to a room before you fix it
shot(7, still(320, 430, 1.05), function (u, d, t) { var off = at(u, .4, .6); return pp() + Z.breaker(300, 330, 1.25, { off: off }) + Z.bulb(320, 640, 1.4, 1 - off) + pill(152, 300, 120, 130, "السكينة", ORANGE, at(u, .2, .5)); });
shot([7, 1], still(320, 430, 1.05), function (u, d, t) {
  var tl = ""; [[540, 600], [580, 660]].forEach(function (p, i) { tl += G('translate(' + p[0] + ' ' + p[1] + ') rotate(' + f(-30 + 8 * Math.sin(t * 3 + i)) + ')', '<rect x="-6" y="-46" width="12" height="70" rx="5" fill="#8a8f96" stroke="' + INK + '" stroke-width="2"/><rect x="-10" y="20" width="20" height="40" rx="6" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>'); });
  return pp() + Z.breaker(300, 330, 1.25, { off: 1 }) + Z.bulb(320, 640, 1.4, 0) + pill(152, 300, 120, 130, "السكينة", ORANGE, 1) + G("", tl, at(u, .1, .5)) + check(130, 640, .9, at(u, .5, .5), OLIVE);
});
// 8 · the mind wakes before the body… and the switch is still off
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ awake: at(u, .1, 1), stem: .6, eyes: 1 }) + pill(CC[0], CC[1], 140, 70, "صاحي", ORANGE, at(u, .5, .5)); }, { tr: "in" });
shot([8, 1], fly(W, [PONS[0], PONS[1] + 140, 1.5], 1.8), function (u, d, t) { var c = cordPt(); return pp() + head({ awake: 1, stem: .6, eyes: 1 }) + pill(CC[0], CC[1], 140, 70, "صاحي", ORANGE, 1) + pill(c[0], c[1], 130, 700, "لسه مقفول", "#6d6a64", at(u, .6, .5)); });
shot([8, 2], still(PONS[0], PONS[1] + 140, 1.5), function (u, d, t) { var c = cordPt(); return pp() + head({ awake: 1, stem: .6 + .3 * Math.sin(t * 4), eyes: 1 }) + pill(c[0], c[1], 130, 700, "لسه مقفول", "#6d6a64", 1); });
hud([8, 2], 9, function (u, t) { return box(420, 40, 200, 200, Z.breaker(100, 90, .55, { off: 1 }), at(u, .1, .5)); });
// 9 · awake, the body still asleep — that's sleep paralysis, the «jathoom»
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", look: [.6 * Math.sin(t * 2), -.4], wake: 0, keepHead: 1 }); return dk() + B.svg + pill(B.head[0] + 6, B.head[1] - 20, 200, 270, "صاحي", ORANGE, at(u, .1, .5)); }, { tr: "out" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", look: [.6 * Math.sin(t * 2), -.4], wake: 0, keepHead: 1 }); return dk() + B.svg + pill(B.head[0] + 6, B.head[1] - 20, 200, 270, "صاحي", ORANGE, 1) + pill(B.chest[0] + 60, B.chest[1] + 10, 470, 420, "نايم", "#6d6a64", at(u, .1, .5)); });
shot([9, 2], fly(W, [200, 520, 1.5], 1.8), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", look: [.6 * Math.sin(t * 2), -.4], wake: 0, keepHead: 1, strain: 1 }); return dk() + B.svg + Z.shadowMan(560, 650, 1.1, { k: .6 * at(u, .4, 1.2) }) + chip("شلل النوم", 200, 330, ORANGE, at(u, .2, .3), 26); });
shot([9, 3], still(200, 520, 1.5), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", look: [.8, -.4], wake: 0, keepHead: 1, strain: 1 }); return dk() + B.svg + Z.shadowMan(560, 650, 1.1, { k: .6 }) + chip("شلل النوم", 200, 330, ORANGE, 1, 26) + chip("الجاثوم", 200, 410, INK, at(u, .1, .3), 28); });
// 10 · the link-in-bio hook: the brain blurs, a phone comes up, a finger taps the link; 11 · back to the jathoom
function linkScene(t) { return pp() + head({ awake: 1, eyes: 1 }); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(linkScene(t), u, { phase: "in", w: 640, h: 786 }); });
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(linkScene(t), u, { phase: "out", w: 640, h: 786 }); });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", chest: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, at(u, .1, .6)); }, { tr: "fade" });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", chest: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, 1) + q(540, 260, at(u, .1, .3), 150, "#f0d9a8"); });
// 12 · the brain's fear centre is working hard
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ fear: at(u, .2, .6) * (.75 + .25 * Math.sin(t * 6)), eyes: 1 }) + pill(AMY[0], AMY[1], 520, 620, "مركز الخوف", ORANGE, at(u, .4, .5)); }, { tr: "in" });
shot([12, 1], fly(W, [AMY[0], AMY[1], 2.0], 1.8), function (u, d, t) { return pp() + head({ fear: .75 + .25 * Math.sin(t * 9), eyes: 1 }) + pill(AMY[0], AMY[1], 520, 620, "مركز الخوف", ORANGE, 1); });
shot([12, 2], fly([AMY[0], AMY[1], 2.0], W, 1.6), function (u, d, t) { return pp() + head({ fear: .75 + .25 * Math.sin(t * 9), eyes: 1 }) + pill(AMY[0], AMY[1], 520, 620, "مركز الخوف", ORANGE, 1) + chip("شغال جامد", 470, 110, ORANGE, at(u, .3, .3)); });
// 13 · the dream still running, so the brain draws a shadow standing in the corner
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ fear: .7, dream: at(u, .1, .8), eyes: 1 }) + pill(HC[0] + HC[2] * 220, HC[1] + HC[2] * 80, 130, 70, "الحلم", BLUE, at(u, .4, .5)); });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried", look: [1, -.5] }, -120, 700).svg + Z.shadowMan(500, 650, 1.35, { k: at(u, .2, 1.2) }); }, { tr: "out" });
shot([13, 2], fly(W, [500, 420, 1.5], 1.8), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried", look: [1, -.5] }, -120, 700).svg + Z.shadowMan(500, 650, 1.35, { k: 1 }) + pill(500, 330, 420, 140, "خيال", ORANGE, at(u, 1.2, .5)); });
// 14 · the chest muscles asleep: heavy, as if someone were choking you
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.chest(320, 400, 1.35, { k: .5 + .5 * Math.sin(t * 1.4) }) + G("", '<rect x="120" y="180" width="400" height="420" fill="#8e8a82" opacity=".35"/>', at(u, .2, .8)) + chip("نايمة", 320, 120, "#6d6a64", at(u, .3, .3)); }, { tr: "fade" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", chest: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, at(u, 0, .4)); });
shot([14, 2], fly(W, [200, 500, 1.4], 1.8), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "open", chest: 1, strain: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, 1) + chip("مش عارف يتنفس؟", 250, 260, ORANGE, at(u, .3, .3), 22); });
// 15 · «طب أفلت منه إزاي؟»
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried", look: [.6 * Math.sin(t * 3), -.6], strain: 1 }).svg + Z.croucher(330, 520, .75, .7) + q(500, 260, at(u, .1, .3), 150, "#f0d9a8"); }, { tr: "out" });
// 16 · don't try to jump up at once… the harder you pull, the more scared you get
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", strain: 1.6, look: [0, -.8] }).svg + chip("تقوم مرة واحدة", 320, 230, ORANGE, at(u, .2, .3)) + cross(320, 330, 1.2, at(u, .7, .6)); });
shot([16, 1], fly(W, [200, 500, 1.5], 1.6), function (u, d, t) { var tg = .5 + .5 * Math.sin(t * 22); return dk() + bedS(t, { eyes: 1.25, brows: "worried", mouth: "open", strain: 2 + tg }).svg + chip("تشد جامد", 280, 320, ORANGE, at(u, .3, .3)); });
shot([16, 2], still(200, 500, 1.5), function (u, d, t) { return pp() + head({ fear: .8 + .2 * Math.sin(t * 12), eyes: 1 }) + pill(AMY[0], AMY[1], 520, 620, "خوف أكتر", ORANGE, at(u, .2, .5)); }, { tr: "in" });
// 17 · focus on one thing: the left big toe, and try to move it for a few seconds
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried" }).svg + chip("حاجة واحدة بس", 320, 220, OLIVE, at(u, .2, .3)); });
shot([17, 1], fly([320, 420, 1], [380, 300, 1.25], 1.8), function (u, d, t) { return pp() + Z.foot(320, 540, 1.7, { toe: 0 }) + pill(395, 180, 520, 110, "الصباع الكبير", ORANGE, at(u, .6, .5)); }, { tr: "in" });
shot([17, 2], still(380, 300, 1.25), function (u, d, t) { var c = (u % 1.1) / 1.1, k = c < .4 ? ease(c / .4) : 1 - ease((c - .4) / .6); return pp() + Z.foot(320, 540, 1.7, { toe: .5 * k, arc: 1, glow: .4 + .4 * k }) + pill(395, 180, 520, 110, "الصباع الكبير", ORANGE, 1) + chip("كام ثانية", 200, 640, BLUE, at(u, .4, .3)); });
// 18 · once the toe moves, the rest of the body wakes up behind it, bit by bit
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var c = (u % 1) / 1, k = c < .4 ? ease(c / .4) : 1 - ease((c - .4) / .6); return pp() + Z.foot(320, 540, 1.7, { toe: .5 * k, arc: 1, glow: 1 }) + G("", '<path d="M320 560 V760" stroke="' + OLIVE + '" stroke-width="10" stroke-dasharray="18 14" stroke-dashoffset="' + f(-t * 60) + '"/>', at(u, .2, .5)); });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: .6 + .5 * at(u, 1.6, .5), wake: at(u, 0, 2.4) }).svg; }, { tr: "out" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 1.1, brows: "neutral", wake: .6 + .4 * at(u, 0, 1.4) }).svg + check(500, 300, 1, at(u, .8, .5), "#e9e2cf"); });
// 19 · move your eyes left and right, fast: the eyes are among the few muscles still working
var EYE = [320, 360, 1.4];
function eyeClose(t, u, o) { var g = gaze(t), bl = t % 2.1 > 2.0 ? Math.sin((t % 2.1 - 2.0) / .1 * Math.PI) : 0; return LC.eyeFront(EYE[0], EYE[1], EYE[2], Object.assign({ curl: .6, look: [g * 2.2, 0], blink: bl }, o || {})) + arrowH(250, 90, 640, g < 0 ? 1 : .35, ORANGE) + arrowH(390, 550, 640, g > 0 ? 1 : .35, ORANGE); }
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeClose(t, u); }, { tr: "in" });
shot([19, 1], fly(W, [320, 360, 1.3], 1.8), function (u, d, t) { return pp() + eyeClose(t, u) + chip("يمين وشمال", 320, 120, ORANGE, at(u, .1, .3)); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var g = gaze(t), B = bedS(t, { eyes: 1.15, look: [g, -.3], brows: "worried", wake: 0, keepHead: 1 }, -30, 600, 1.4);
  return dk() + B.svg + arrowH(B.head[0] - 30, B.head[0] - 110, B.head[1] - 120, g < 0 ? 1 : .35, ORANGE) + arrowH(B.head[0] + 30, B.head[0] + 110, B.head[1] - 120, g > 0 ? 1 : .35, ORANGE) +
    pill(B.head[0] + 6, B.head[1] - 18, 230, 220, "العين شغالة", OLIVE, at(u, .4, .5)) + pill(460, 560, 470, 380, "الجسم مقفول", "#6d6a64", at(u, .9, .5));
}, { tr: "out" });
shot([19, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var g = gaze(t), w = at(u, .4, 1.6), B = bedS(t, { eyes: 1.15, look: [g * (1 - w), -.3], brows: w > .6 ? "neutral" : "worried", wake: w, keepHead: 1 }, -30, 600, 1.4);
  return dk() + B.svg + pill(B.head[0] + 6, B.head[1] - 18, 230, 220, "العين شغالة", OLIVE, 1) + chip("تفوق", 470, 300, OLIVE, at(u, 1.6, .3));
});
// 20 · still stuck? something I tried myself: I close my eyes completely
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried", strain: 1 }).svg + chip("لسه متكتف", 320, 230, "#6d6a64", at(u, .2, .3)); }, { tr: "out" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var P = PERSON.front({ x: 320, y: 640, s: 1.9, outfit: "casual", face: { eyes: 1, mouth: "smile", brows: "neutral", look: [0, 0], blink: blinkAt(t, 3) }, breath: (Math.sin(t * 1.6) + 1) / 2, head: { tilt: 3 * Math.sin(t * .8) },
    arms: [{ rel: [-10, 150], hand: "relaxed", bend: 1 }, { rel: [10, 150], hand: "relaxed", bend: -1 }] });
  return pp() + P.svg + chip("جربتها بنفسي", 320, 110, ORANGE, at(u, .2, .3));
}, { tr: "fade" });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .7); return pp() + LC.eyeFront(EYE[0], EYE[1], EYE[2], { curl: .6, blink: 1.5 * k }) + chip("بغمّض عيني", 320, 640, OLIVE, at(u, .6, .3)); }, { tr: "in" });
// 21 · while they're open, the brain mixes the dream with the room and draws scary things
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LC.eyeFront(EYE[0], EYE[1], EYE[2], { curl: .6, look: [.3 * Math.sin(t * 1.5), 0], blink: blinkAt(t) }) + chip("مفتوحة", 320, 640, ORANGE, at(u, .2, .3)); }, { tr: "out" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ dream: 1, fear: .5 + .2 * Math.sin(t * 5), eyes: 1 }) + pill(HC[0] + HC[2] * 220, HC[1] + HC[2] * 80, 130, 70, "الحلم", BLUE, at(u, .2, .5)) + pill(HC[0] + HC[2] * 420, HC[1] + HC[2] * 222, 520, 520, "الأوضة", OLIVE, at(u, .6, .5)); }, { tr: "in" });
shot([21, 2], fly(W, [480, 430, 1.3], 1.8), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried", look: [1, -.4] }, -120, 700).svg + Z.shadowMan(500, 650, 1.35, { k: .3 + .7 * at(u, 0, 1.2) }); }, { tr: "out" });
// 22 · close them? you see nothing… and you wake up right away
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .5); return dk() + bedS(t, { eyes: 1.2 * (1 - k), brows: "neutral" }, -120, 700).svg + Z.shadowMan(500, 650, 1.35, { k: 1 - k }); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LC.eyeFront(EYE[0], EYE[1], EYE[2], { curl: .6, blink: 1.5 }) + G("", '<rect x="0" y="0" width="640" height="786" fill="#0d1220"/>', .55 * at(u, .1, .6)) + chip("ولا حاجة", 320, 640, OLIVE, at(u, .3, .3)); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .6); return dk() + bedS(t, { eyes: 1.1 * k, brows: "neutral", mouth: k > .7 ? "smile" : "neutral", wake: .3 + .7 * at(u, 0, 1) }).svg + check(500, 300, 1, at(u, .6, .5), "#e9e2cf"); }, { tr: "out" });
// 23 · many think you can suffocate and die in it. No.
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", chest: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, 1); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", chest: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, 1) + chip("تتخنق وتموت؟", 320, 200, ORANGE, at(u, .1, .3), 26); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", chest: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, 1) + chip("تتخنق وتموت؟", 320, 200, ORANGE, 1, 26) + cross(320, 200, 1.6, at(u, 0, .5)) + chip("لأ", 320, 330, OLIVE, at(u, .3, .3), 40); });
// 24 · the diaphragm never stops; an episode ends in seconds, two minutes at most
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.chest(320, 400, 1.35, { k: (Math.sin(t * 2.2) + 1) / 2, mark: .6 + .3 * Math.sin(t * 2.2) }) + pill(430, 470, 520, 660, "الحجاب الحاجز", BLUE, at(u, .3, .5)) + pill(220, 330, 120, 170, "الرئة", BLUE, at(u, .7, .5)); }, { tr: "fade" });
function dial(k, t) {   // a stopwatch: the hand sweeps two minutes
  var a = k * Math.PI * 2 - Math.PI / 2, s = '<circle cx="320" cy="400" r="190" fill="#f7f1e3" stroke="' + INK + '" stroke-width="5"/><rect x="300" y="182" width="40" height="22" rx="5" fill="' + INK + '"/>';
  for (var i = 0; i < 60; i++) { var b = i / 60 * Math.PI * 2, r1 = i % 5 ? 172 : 160; s += '<path d="M' + f(320 + Math.cos(b) * r1) + ' ' + f(400 + Math.sin(b) * r1) + ' L' + f(320 + Math.cos(b) * 182) + ' ' + f(400 + Math.sin(b) * 182) + '" stroke="' + INK + '" stroke-width="' + (i % 5 ? 1.5 : 3) + '"/>'; }
  s += '<path d="M320 400 L320 230 A170 170 0 ' + (k > .5 ? 1 : 0) + ' 1 ' + f(320 + Math.cos(a) * 170) + ' ' + f(400 + Math.sin(a) * 170) + ' Z" fill="' + OLIVE + '" opacity=".25"/>';
  return s + '<path d="M320 400 L' + f(320 + Math.cos(a) * 160) + ' ' + f(400 + Math.sin(a) * 160) + '" stroke="' + ORANGE + '" stroke-width="7" stroke-linecap="round"/><circle cx="320" cy="400" r="12" fill="' + ORANGE + '"/>';
}
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(.12 * at(u, 0, 1.5), t) + chip("ثواني", 320, 680, ORANGE, at(u, .2, .3)); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(.12 + .88 * at(u, 0, 1.6), t) + chip("دقيقتين بالكتير", 320, 680, ORANGE, at(u, .3, .3)); });
// 25 · what brings it on? too little sleep, late nights, stress, sleeping on your back
function causes(n, u) {
  var s = box(20, 30, 290, 340, Z.clock(145, 160, 1.3, { h: 3 }), n > 0 ? 1 : 0) + box(330, 30, 290, 340, Z.phoneNight(145, 170, 1.3), n > 1 ? (n === 2 ? at(u, 0, .4) : 1) : 0) +
    box(20, 400, 290, 340, Z.worry(145, 330, 1.1), n > 2 ? (n === 3 ? at(u, 0, .4) : 1) : 0) + box(330, 400, 290, 340, Z.sleeper(-10, 230, .62, { eyes: 0 }).svg, n > 3 ? at(u, 0, .4) : 0);
  if (n > 0) s += chip("قلة النوم", 165, 330, ORANGE, 1); if (n > 1) s += chip("السهر", 475, 330, BLUE, 1); if (n > 2) s += chip("التوتر", 165, 700, ORANGE, 1); if (n > 3) s += chip("على ضهرك", 475, 700, OLIVE, at(u, .2, .3));
  return s;
}
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ eyes: 1 }) + q(520, 220, at(u, .1, .3), 150); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + causes(u < .9 ? 1 : 2, u < .9 ? u : u - .9); }, { tr: "fade" });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + causes(3, u); });
shot([25, 3], camPath(W, [[.3, 1.6, [475, 570, 1.6]]]), function (u, d, t) { return pp() + causes(4, u); });
// 26 · bottom line: stay calm, move your toe, move your eyes, then close them, and sleep enough
var TIPS = [["متتخضش", OLIVE], ["حرك صباعك", ORANGE], ["حرك عينك", ORANGE], ["غمّضها", OLIVE], ["نام كفاية", BLUE]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 350, 482 + k * 62, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 22) + check(170, 482 + k * 62, .45, k === i ? at(u0, .2, .5) : 1, INK); return s; }
function tipArt(i, t) {
  if (i === 1) { var c = (t % 1.1) / 1.1, k = c < .4 ? ease(c / .4) : 1 - ease((c - .4) / .6); return Z.foot(320, 410, 1.05, { toe: .5 * k, arc: 1, glow: .6 }); }
  if (i === 2) return LC.eyeFront(320, 230, .9, { curl: .6, look: [gaze(t) * 2.2, 0] });
  if (i === 3) return LC.eyeFront(320, 230, .9, { curl: .6, blink: 1.5 });
  if (i === 4) return Z.sleeper(30, 360, .8, { eyes: 0 }).svg;
  var P = PERSON.front({ x: 320, y: 330, s: 1.25, outfit: "casual", face: { eyes: 1, mouth: "smile", blink: blinkAt(t, 3) }, breath: (Math.sin(t * 1.2) + 1) / 2 }); return P.svg;
}
for (var ti = 0; ti < 5; ti++) (function (i) { shot([26, i], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + box(80, 30, 480, 400, G('translate(-80 -30)', tipArt(i, t))) + tips(i, u); }, { tr: "fade" }); })(ti);
// 27 · the oddest: «nightmare» comes from «mare», a spirit believed to sit on sleepers' chests
shot(27, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(320 330) scale(' + f(pop(at(u, .1, .6))) + ')', '<rect x="-230" y="-70" width="460" height="130" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + Z.Tl("Night", -70, 22, 64, INK) + Z.Tl("mare", 110, 22, 64, ORANGE)); });
shot([27, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(320 330)', '<rect x="-230" y="-70" width="460" height="130" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + Z.Tl("Night", -70, 22, 64, MUTE) + Z.Tl("mare", 110, 22, 64 * (1 + .12 * at(u, 0, .4)), ORANGE)) + chip("مير", 430, 470, ORANGE, at(u, .3, .3), 28); });
shot([27, 2], still(W[0], W[1], W[2]), function (u, d, t) { var M = bedS(t, { eyes: 0, mouth: "o", brows: "worried" }, -60, 640, 2.0); return dk() + M.svg + Z.mare(M.chest[0], M.chest[1] + 4, 1.6, at(u, .1, .8)); }, { tr: "fade" });
shot([27, 3], fly(W, [260, 470, 1.35], 1.8), function (u, d, t) { var M = bedS(t, { eyes: 0, mouth: "o", brows: "worried" }, -60, 640, 2.0); return dk() + M.svg + Z.mare(M.chest[0], M.chest[1] + 4, 1.6, 1) + chip("Night + Mare", 320, 120, INK, at(u, .3, .3)); });

// ── the hook (lines 0–2): the dark bedroom, full bleed over the intro card (the approved hook preview). He wakes, only
// his eyes move, he strains; the figure walks out of the corner with its shadow on the wall and crouches on his chest,
// facing him. At «إيه الحكاية؟» the frame jerks and freezes and the bumper cuts in (with the record scratch in cues.js).
var HW = 640, HH = 1137, HBX = -20, HBY = 760, HBS = 1.3;
function hseg(t, keys) { for (var i = 1; i < keys.length; i++) if (t <= keys[i][0]) { var a = keys[i - 1], b = keys[i], k = ease((t - a[0]) / (b[0] - a[0])); return a[1].map(function (v, j) { return lerp(v, b[1][j], k); }); } return keys[keys.length - 1][1]; }
function hpulse(t, a, d) { var u = (t - a) / d; return u < 0 || u > 1 ? 0 : Math.sin(u * Math.PI); }
function hookSvg(t, tCut) {
  window.__t = t;
  var L1 = LN[1].start, L2 = LN[2].start, sitAt = L2 + 1.05;
  var eyes = t < .35 ? 0 : t < .6 ? 1.25 * ease((t - .35) / .25) : 1.2;
  var look = hseg(t, [[0, [0, -.3]], [.8, [0, -.4]], [1.2, [-.8, -.3]], [1.7, [-.8, -.2]], [2.0, [.8, -.5]], [2.8, [.8, -.5]], [3.1, [0, -.8]], [3.5, [-.6, -.6]], [3.9, [.4, -.7]], [4.2, [1, -.4]], [9, [1, -.3]]]);
  var strain = t > L1 + .1 ? 1 : 0, sit = ease((t - sitAt) / .4);
  var tw = Math.max(hpulse(t, L1 + .4, .35), hpulse(t, L1 + 1.0, .3), hpulse(t, L1 + 1.6, .35), hpulse(t, L2 + .6, .3));
  var mouth = t > L1 + 1.2 && t < L1 + 2.1 ? "o" : t > sitAt + .25 ? "open" : "neutral";
  var o = { eyes: eyes + (sit > .5 ? .05 : 0), look: look, brows: t > L1 + .1 ? "worried" : "neutral", mouth: mouth, strain: strain + sit, chest: sit,
    breath: sit > 0 ? (Math.sin(t * 7) + 1) / 2 * .4 : undefined, blanketX: 300,
    arms: [{ sh: -3, el: 8, wrist: -30 * tw, hand: tw > .4 ? "open" : "relaxed" }, { sh: 3, el: 10 }] };
  var S = Z.sleeper(HBX + Math.sin(t * 41) * .5 * (strain + sit), HBY, HBS, o);
  var fx = hseg(t, [[0, [600]], [L2, [600]], [sitAt, [400]], [99, [400]]])[0], fk = clamp((t - (L2 - 1.3)) / 1.0) * (1 - sit);
  var walking = t > L2 && t < sitAt, ph = walking ? (t - L2) * 6.5 : 0;
  var fig = Z.walker(fx, 830, 1.55, ph, fk, -1), crouch = Z.croucher(S.chest[0] + 45, S.chest[1] + 8, .95, sit);
  var wall = Z.wallShadow(Z.walker(fx + 80, 790, 2.2, ph, fk, -1) + Z.croucher(S.chest[0] + 175, S.chest[1] - 20, 1.7, sit), 1);
  var room = '<g transform="translate(0 190)">' + Z.room({ corner: 1 }) + '</g>';
  var scene = room + '<g clip-path="url(#hwallclip)">' + wall + '</g>' + S.svg + fig + crouch;
  var hd = S.head, cam;
  if (t < L1) cam = [lerp(280, 250, ease(t / L1)), lerp(700, 690, ease(t / L1)), lerp(1.3, 1.42, ease(t / L1))];
  else if (t < L2) cam = [hd[0] + 70, hd[1] + 10, lerp(2.5, 2.7, ease((t - L1) / (L2 - L1)))];
  else cam = hseg(t, [[L2, [330, 640, 1.2]], [sitAt, [320, 640, 1.2]], [sitAt + .95, [S.chest[0], S.chest[1] - 60, 1.7]], [99, [S.chest[0], S.chest[1] - 60, 1.75]]]);
  var jit = t > tCut - .16 ? Math.sin((t - tCut) * 160) * 6 : 0;
  var tr = 'translate(' + f(HW / 2 + jit) + ' ' + HH / 2 + ') scale(' + cam[2] + ') translate(' + (-cam[0]) + ' ' + (-cam[1]) + ')';
  var dip = Math.max(hpulse(t, L1 - .15, .3), hpulse(t, L2 - .15, .3)), dark = .4 + .15 * clamp((t - sitAt) / 1.0);
  return Z.DEFS + '<defs><clipPath id="hwallclip"><rect x="-400" y="-400" width="1600" height="1230"/></clipPath><radialGradient id="hvig" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>' +
    '<linearGradient id="htop" x1="0" y1="0" x2="0" y2="1"><stop offset=".62" stop-color="#03060f" stop-opacity="0"/><stop offset=".74" stop-color="#03060f" stop-opacity=".8"/><stop offset="1" stop-color="#03060f" stop-opacity=".92"/></linearGradient></defs>' +
    '<g transform="' + tr + '">' + scene + '</g>' +
    '<rect width="640" height="1137" fill="#050a18" opacity="' + dark.toFixed(3) + '"/><rect width="640" height="1137" fill="url(#hvig)"/><rect width="640" height="1137" fill="url(#htop)"/>' +
    '<rect width="640" height="1137" fill="#000" opacity="' + (dip * .85).toFixed(3) + '"/>';
}
var HK = null;
function hookLayer() {
  if (HK) return HK; var intro = document.getElementById("intro");
  HK = document.createElementNS("http://www.w3.org/2000/svg", "svg"); HK.setAttribute("viewBox", "0 0 640 1137");
  HK.style.cssText = "position:absolute;left:0;top:0;width:360px;height:640px"; intro.insertBefore(HK, intro.firstChild);
  var st = document.createElement("style");
  st.textContent = "#intro{background:#050a18}#intro .cat,#intro .r,#introChrome,#introArt{display:none}#intro .logo{color:#cfc6b4}" +
    "#intro .hook{color:#fbf6ea;text-shadow:0 1px 8px #000,0 0 2px #000;top:455px}#intro .hook .k-o{color:#ff9a6c}#intro .hook .k-b{color:#9cc3e6}#intro .hook .en{color:#b9cde0}";
  document.head.appendChild(st); return HK;
}
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) { if (t < LN[4].start - .5) { document.getElementById("panelA").innerHTML = ""; document.getElementById("panelB").innerHTML = ""; } var cut = LN[3].start; hookLayer().innerHTML = hookSvg(Math.min(t, cut), cut); return ""; };
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + '<rect width="180" height="200" fill="#eee5d0"/>' + Z.place(88, 151, .21, Z.headCut(-230, -420, 1, { eyes: 1, awake: .5 + .5 * Math.sin(t * 3) })); };
SCENE.outro = function (svg, u, t) {
  window.__t = t;
  return Z.DEFS + LC.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.place(10, 0, .4, Z.headCut(0, 20, 1, { stem: 1, fear: .7, eyes: 1 })) +
    Z.foot(370, 270, .75, { toe: .25 + .25 * Math.sin(t * 4), arc: 1 }) + LC.eyeFront(510, 130, .5, { curl: .6, look: [gaze(t) * 2.2, 0] }) +
    callout("1", 115, 190, ease(u / .3)) + callout("2", 200, 140, ease(u / .3 - .5)) + callout("3", 400, 40, ease(u / .3 - 1)) + callout("4", 560, 60, ease(u / .3 - 1.5));
};
