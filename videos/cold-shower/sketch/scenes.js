window.CHUNKS = [[0.0, 0.3061, 0.6531], [0.0, 0.3922, 0.6863], [0.0, 0.5], [0.0, 0.4194], [0.0, 0.2353, 0.5098, 0.7647], [0.0, 0.1452, 0.3387, 0.6129, 0.8387], [0.0, 0.4444], [0.0, 0.2157, 0.4902, 0.7059], [0.0, 0.253, 0.4458, 0.6747, 0.8434], [0.0], [0.0, 0.1803, 0.4098, 0.623, 0.8689], [0.0, 0.3333, 0.6667], [0.0], [0.0, 0.2222, 0.537, 0.7778], [0.0, 0.4], [0.0, 0.3077, 0.6731], [0.0], [0.0, 0.2424, 0.5758, 0.8182], [0.0, 0.1111, 0.2778, 0.5444, 0.7778], [0.0, 0.2963, 0.5741, 0.9444], [0.0, 0.2292, 0.4792, 0.6354, 0.8229], [0.0, 0.15, 0.32, 0.42, 0.6, 0.77], [0.0, 0.2917, 0.4722, 0.6667, 0.8333], [0.0, 0.1122, 0.2551, 0.449, 0.6429, 0.898], [0.0, 0.4545], [0.0, 0.6304]];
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

// ── «الدش الساقع» — shots. Drawings in draw.js (CS.*), the man from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing for a few lines, then flies (eased, ~1.8 s) onto the
// part being talked about. The life is inside the drawing: water falls, receptors glow, signals run, the heart beats.
var MID = [320, 393, 1];
function face(o) { var t = window.__t; return Object.assign({ eyes: Math.sin(t * 2.3) > .97 ? .08 : (o.eyes || 1) }, o, { eyes: Math.sin(t * 2.3) > .97 ? .08 : (o.eyes || 1) }); }
function shower(fc, o) { o = o || {}; return CS.bathroom({ hx: o.hx == null ? 290 : o.hx, hy: 30, k: o.k }) + CS.bather(o.x || 320, o.y || 505, o.s || 1.9, face(fc), o); }
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 15 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-22" width="' + w + '" height="44" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, 9, 23, "#fbf8f1", 800)); }
function chunkAt(l, c) { var L = LN[l]; return L.start + (L.end - L.start) * (window.CHUNKS[l][c] || 0); }
var GASP = { mouth: "o", eyes: 1.25, brows: "raised", look: [0, -.3] }, AWAKE = { mouth: "smile", eyes: 1.25, brows: "raised" }, CALM = { mouth: "smile", eyes: 1, brows: "neutral" };

// 4 · a small rule first — the emergency button appears, dim, under a «قاعدة» tag
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + tag("قاعدة صغيرة", 320, 160, at(u, .1, .3), 34, ORANGE) + appear(at(u, .6, .8), CS.button(320, 470, 1.6, 0)); });
shot([4, 3], still(320, 393, 1), function (u, d, t) { return paper() + tag("قاعدة صغيرة", 320, 160, 1, 34, ORANGE) + CS.button(320, 470, 1.6, 0) + label(330, 440, 430, 330, "خليك فاكرها", INK, at(u, .1, .5), 24); });
// 5 · your body has an emergency button… it switches everything on at once
shot(5, still(320, 393, 1), function (u, d, t) { return paper() + CS.button(320, 470, 1.6, 0) + G("", T("جسمك", 320, 200, 40, INK, 800), at(u, .1, .3)); });
shot([5, 1], still(320, 393, 1), function (u, d, t) { return paper() + CS.button(320, 470, 1.6, 0) + label(390, 450, 420, 300, "زرار طوارئ", ORANGE, at(u, .1, .5), 24); });
shot([5, 2], fly(MID, [320, 440, 1.35], 1.8), function (u, d, t) { var p = at(u, .4, .3); return paper() + CS.button(320, 470, 1.6, p, p > .5) + (p > .5 ? T("خطر!", 320, 240, 44, ORANGE, 800) : ""); });
shot([5, 3], fly([320, 440, 1.35], MID, 1.8), function (u, d, t) {
  var s = paper() + CS.button(320, 470, 1.6, 1, true), items = [[120, 160, CS.heart(0, 10, .45, 130)], [520, 160, CS.lungs(0, 40, .22, .6 + .4 * Math.sin(t * 6))], [110, 640, '<ellipse rx="42" ry="22" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><circle r="15" fill="#4a3426"/>'], [530, 640, CS.mol(0, 0, 26, 1)]];
  items.forEach(function (q, i) { s += iconBox(q[0], q[1], 140, q[2], at(u, .3 + i * .15, .3)); }); return s;
});
// 6 · so who pressed the button? — the button and a water drop, a question mark
shot(6, still(320, 393, 1), function (u, d, t) { return paper() + CS.button(400, 520, 1.3, 0) + CS.drop(170, 300 + 18 * Math.sin(t * 3), 44, CS.C.WATER) + T("؟", 330, 260, 130, ORANGE, 800); });
// 7 · your skin is full of cold sensors, many more than the warm ones
var SK = [320, 393, 1], SKZ = [300, 380, 1.7];
shot(7, still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + CS.skinBlock({ drops: true }) + label(80, 330, 120, 160, "الجلد", INK, at(u, .2, .5), 24); });
shot([7, 1], fly(SK, SKZ, 1.8), function (u, d, t) { return paper() + CS.skinBlock({ drops: true, lit: at(u, .5, .5) }) + label(140, 362, 200, 200, "حساسات برد", BLUE, at(u, 1, .5), 24); });
shot([7, 2], fly(SKZ, SK, 1.2), function (u, d, t) { return paper() + CS.skinBlock({ lit: 1 }) + label(140, 362, 200, 200, "حساسات برد", BLUE, 1, 24) + label(505, 362, 470, 250, "حساسات حر", ORANGE, at(u, LN[7].end - chunkAt(7, 2) - .6 > 1 ? 1 : .5, .5), 14); });
// 8 · the water touches them; a signal runs to the brain in a split second — like a fire bell that smells smoke
shot(8, still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + CS.skinBlock({ drops: true, lit: 1, sig: at(u, .2, .5) }); });
shot([8, 1], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + CS.skinBlock({ lit: 1, sig: 1 }) + arrow(570, 760, 600, 600, ORANGE, 5, at(u, .1, .4)) + label(565, 740, 400, 640, "إشارة للمخ", ORANGE, at(u, .3, .5), 24); });
shot([8, 2], still(SK[0], SK[1], SK[2]), function (u, d, t) { return paper() + CS.skinBlock({ lit: 1, sig: 1 }) + label(565, 740, 400, 640, "إشارة للمخ", ORANGE, 1, 24) + chip("جزء من الثانية", 320, 150, ORANGE, at(u, .1, .3)); });
shot([8, 3], still(SK[0], SK[1], SK[2]), function (u, d, t) {
  var smoke = ""; for (var i = 0; i < 3; i++) { var ph = (t * .5 + i / 3) % 1; smoke += '<circle cx="' + f(-30 + 20 * i + 10 * Math.sin(t + i)) + '" cy="' + f(50 - 70 * ph) + '" r="' + f(10 + 14 * ph) + '" fill="#b7ad97" opacity="' + f(.7 * (1 - ph)) + '"/>'; }
  return paper() + CS.skinBlock({ lit: 1, sig: 1 }) + iconBox(510, 150, 170, '<g transform="translate(0 6)">' + CS.bell(t, u > .6) + '</g>' + G("", smoke, at(u, .2, .4)), at(u, .1, .3));
});
// 9 · so why do you gasp? — his face, mouth open
var FACE = [320, 330, 1.45];
shot(9, still(FACE[0], FACE[1], FACE[2]), function (u, d, t) { return paper() + shower(GASP, { k: 1, shiver: 1, hug: true }) + CS.coldFx(320, 505, 1.9, 1) + G("", T("؟", 470, 170, 80, ORANGE, 800), at(u, .3, .3)); }, { tr: "in" });
// 10 · the brain reads the sudden cold as danger, presses the button, pulls a deep breath
var BR = [320, 393, 1];
shot(10, still(BR[0], BR[1], BR[2]), function (u, d, t) { return paper() + CS.brain(320, 330, 1.35, { alarm: u > .8 }) + label(180, 260, 230, 110, "المخ", OLIVE, at(u, .2, .5), 24); }, { tr: "out" });
shot([10, 1], still(BR[0], BR[1], BR[2]), function (u, d, t) { return paper() + CS.brain(320, 330, 1.35, { alarm: true }) + iconBox(130, 620, 150, CS.drop(0, 10, 34, CS.C.WATER) + T("مفاجئ", 0, 62, 18, BLUE, 800), at(u, .1, .3)); });
shot([10, 2], still(BR[0], BR[1], BR[2]), function (u, d, t) { var p = at(u, .2, .3); return paper() + CS.brain(320, 330, 1.35, { alarm: true }) + CS.button(470, 640, .9, p, p > .5) + chip("خطر", 320, 120, ORANGE, at(u, 0, .3)); });
shot([10, 3], still(320, 400, 1), function (u, d, t) { var k = at(u, .1, 1); return paper() + CS.lungs(320, 470, 1.25, k, { air: 1 - at(u, 1.2, .5) }) + label(420, 420, 400, 140, "نفس عميق", BLUE, at(u, .5, .5), 24); });
// 11 · then fast breathing, the heart racing
shot(11, still(320, 400, 1), function (u, d, t) { var k = .5 + .5 * Math.sin(t * 9); return paper() + CS.lungs(320, 470, 1.25, k, { air: .7 }) + chip("سريع", 320, 120, ORANGE, at(u, .3, .3)); });
shot([11, 2], still(320, 393, 1), function (u, d, t) { var n = 70 + 50 * at(u, .2, 1.2); return paper() + CS.heart(320, 420, 2.4, n) + CS.bpmChip(320, 680, n, at(u, 0, .3)); });
// 12 · so what does the blood do? — a vessel under the skin, cut along
shot(12, still(320, 430, 1), function (u, d, t) { return paper() + CS.vessel({ w: 1 }) + label(120, 360, 120, 90, "عِرق تحت الجلد", INK, at(u, .2, .5), 24) + G("", T("؟", 540, 120, 100, ORANGE, 800), at(u, .5, .3)); });
// 13 · the vessels under the skin narrow, so the heat doesn't escape
shot(13, still(320, 430, 1), function (u, d, t) { return paper() + CS.vessel({ w: 1 }) + label(120, 360, 120, 90, "عِرق تحت الجلد", INK, 1, 24); });
shot([13, 1], still(320, 430, 1), function (u, d, t) { var w = 1 - .55 * at(u, .1, 1.4); return paper() + CS.vessel({ w: w, heat: w }) + arrow(320, 230, 320, 330, ORANGE, 5, at(u, .2, .4)) + arrow(320, 730, 320, 630, ORANGE, 5, at(u, .2, .4)) + chip("بتضيق", 320, 110, ORANGE, at(u, .4, .3)); });
shot([13, 2], fly([320, 430, 1], [320, 300, 1.5], 1.8), function (u, d, t) { return paper() + CS.vessel({ w: .45, heat: .45 - .3 * at(u, 0, 1.5) }) + label(330, 260, 300, 130, "الحرارة متهربش", ORANGE, at(u, 1.4, .5), 24); });
// 14 · like closing the windows in winter
shot(14, still(320, 300, 1.5), function (u, d, t) { return paper() + CS.vessel({ w: .45, heat: .15 }) + iconBox(420, 170, 150, CS.windowBox(at(u, .5, 1.2)), at(u, .1, .3)); });
// 15 · the blood is pushed in, to the heart and the brain, and the pressure rises a little
shot(15, still(320, 393, 1), function (u, d, t) {
  var s = paper() + CS.bodyCore(at(u, 0, 1), face(CALM)), k = at(u, .3, .8), ph = (t * .8) % 1;
  [[150, 560, 290, 420], [490, 560, 360, 420], [250, 740, 300, 520], [390, 740, 340, 520]].forEach(function (a) { s += arrow(a[0], a[1], lerp(a[0], a[2], .8), lerp(a[1], a[3], .8), ORANGE, 5, k); });
  return s;
});
shot([15, 1], fly(MID, [320, 360, 1.6], 1.8), function (u, d, t) { var s = paper() + CS.bodyCore(1, face(CALM)) + G("", CS.heart(335, 400, .3, 120), at(u, .3, .4)); return s + label(335, 400, 200, 330, "القلب", HEART_C(), at(u, 1.4, .4), 24) + label(320, 305, 200, 250, "المخ", OLIVE, at(u, 1.6, .4), 24); });
function HEART_C() { return "#c4553f"; }
shot([15, 2], still(320, 360, 1.6), function (u, d, t) { return paper() + CS.bodyCore(1, face(CALM)) + CS.heart(335, 400, .3, 120) + iconBox(450, 300, 110, CS.gauge(0, 0, 46, .45 + .25 * at(u, .2, 1.2), ""), at(u, 0, .3)) + chip("الضغط ↑", 450, 380, ORANGE, at(u, .6, .3)); });
// 16 · so where does the wide-awake feeling come from?
shot(16, still(FACE[0], FACE[1], FACE[2]), function (u, d, t) { return paper() + shower(AWAKE, { k: .8 }) + G("", T("؟", 470, 170, 80, ORANGE, 800), at(u, .3, .3)); });
// 17 · the body pumps noradrenaline — it keeps you alert and awake
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + CS.adrenal(320, 560, 1.5, at(u, .2, 1)) + label(320, 340, 440, 280, "الغدة الكظرية", OLIVE, at(u, .3, .5), 24); }, { tr: "fade" });
shot([17, 1], still(320, 393, 1), function (u, d, t) { return paper() + CS.adrenal(320, 560, 1.5, 1) + chip("النورأدرينالين", 320, 120, ORANGE, at(u, .1, .3)); });
shot([17, 2], still(320, 393, 1), function (u, d, t) {
  var s = paper() + CS.brain(320, 360, 1.35, {}), k = at(u, 0, 1);
  for (var i = 0; i < 12; i++) { var ph = (t * .45 + i / 12) % 1, x = 320 + 220 * Math.cos(i * 2.1) * (1 - ph), y = 360 + 260 * Math.sin(i * 2.1) * (1 - ph); s += CS.mol(x, y, 14, k * (1 - ph * .5)); }
  return s;
});
shot([17, 3], still(FACE[0], FACE[1], FACE[2]), function (u, d, t) { return paper() + shower(AWAKE, { k: .8 }) + CS.mol(150, 150, 22, 1) + CS.mol(500, 260, 18, 1) + check(490, 140, .9, at(u, .3, .5)); });
// 18 · the experiment: an hour in water at 14 °C, noradrenaline up more than five times
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + CS.tub({ mouth: "frown", brows: "worried", eyes: 1 }) + chip("تجربة", 320, 110, INK, at(u, .1, .3)); });
shot([18, 1], still(320, 393, 1), function (u, d, t) { var a = t * 2; return paper() + CS.tub({ mouth: "frown", brows: "worried" }) + iconBox(530, 150, 140, '<circle r="46" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + CS.line([[0, 0], [Math.sin(a) * 36, -Math.cos(a) * 36]], ORANGE, 4) + T("ساعة", 0, 68, 18, INK, 800), at(u, .1, .3)); });
shot([18, 2], still(320, 393, 1), function (u, d, t) { return paper() + CS.tub({ mouth: "frown", brows: "worried" }) + CS.thermo(570, 130, .25, "") + G("", N("14°", 470, 200, 48, BLUE), at(u, .2, .3)); });
shot([18, 3], still(320, 393, 1), function (u, d, t) { return paper() + T("النورأدرينالين", 320, 180, 34, ORANGE, 800) + CS.bars(220, 620, at(u, .2, 1.6), 5.3, "قبل", "بعد"); }, { tr: "fade" });
shot([18, 4], still(320, 393, 1), function (u, d, t) { return paper() + T("النورأدرينالين", 320, 180, 34, ORANGE, 800) + CS.bars(220, 620, 1, 5.3, "قبل", "بعد") + G("", N("×5", 500, 300, 64, ORANGE), at(u, .1, .3)); });
// 19 · many think a cold shower means you never get sick… no
shot(19, still(FACE[0], FACE[1], FACE[2]), function (u, d, t) { return paper() + shower(CALM, { k: .8 }) + chip("مش هتعيا خالص", 320, 120, "#4f8a7a", at(u, .3, .3)); });
shot([19, 3], still(FACE[0], FACE[1], FACE[2]), function (u, d, t) { return paper() + shower(CALM, { k: .8 }) + chip("مش هتعيا خالص", 320, 120, "#4f8a7a", 1) + cross(320, 120, 1.3, at(u, 0, .5)); });
// 20 · the study of 3,000 people: same sickness, about a third fewer days off work
shot(20, still(320, 393, 1), function (u, d, t) { var n = Math.round(80 * at(u, 0, 1.2)); return paper() + CS.crowd(100, 230, 10, 8, 49, function (i) { return i < n ? "#b7ad97" : "none"; }) + G("", N("3,000", 320, 160, 56, ORANGE), at(u, .2, .3)); });
shot([20, 1], still(320, 393, 1), function (u, d, t) { return paper() + CS.crowd(100, 230, 10, 8, 49, function (i) { return (i % 10) < 5 ? (at(u, .2, .6) > .5 ? "#7fa3bf" : "#b7ad97") : "#b7ad97"; }) + N("3,000", 320, 160, 56, ORANGE) + chip("مية ساقعة", 200, 700, "#4a6f8a", at(u, .3, .3)) + chip("مية دافية", 440, 700, "#8f8576", at(u, .3, .3)); });
shot([20, 2], still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1); return paper() + T("أيام العيا", 320, 190, 34, INK, 800) + CS.hbar(200, 300, 340, k, "#7fa3bf", "ساقعة") + CS.hbar(200, 380, 340, k, "#b7ad97", "دافية") + G("", T("=", 320, 560, 90, INK, 800), at(u, 1, .3)); }, { tr: "fade" });
shot([20, 3], still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1); return paper() + T("الغياب عن الشغل", 320, 190, 34, INK, 800) + CS.hbar(200, 300, 340 * .71, k, "#7fa3bf", "ساقعة") + CS.hbar(200, 380, 340, k, "#b7ad97", "دافية"); });
shot([20, 4], still(320, 393, 1), function (u, d, t) { return paper() + T("الغياب عن الشغل", 320, 190, 34, INK, 800) + CS.hbar(200, 300, 340 * .71, 1, "#7fa3bf", "ساقعة") + CS.hbar(200, 380, 340, 1, "#b7ad97", "دافية") + measure(441, 470, 540, 470, at(u, .1, .5), "") + G("", N("−29%", 490, 560, 54, ORANGE), at(u, .4, .3)); });
// 21 · bottom line: four numbered boxes
function recap(u, n0) {
  var t = window.__t, B = [[175, 230, CS.drop(0, 10, 34, CS.C.WATER) + T("الجلد", 0, 80, 20, BLUE, 800)], [465, 230, CS.button(0, -10, .6, .3 + .3 * Math.sin(t * 4), true) + T("المخ", 0, 80, 20, OLIVE, 800)], [175, 560, CS.heart(-20, 0, .45, 130) + CS.lungs(40, 30, .2, .5 + .5 * Math.sin(t * 8)) + T("نفس وقلب", 0, 80, 20, ORANGE, 800)], [465, 560, CS.mol(-20, -10, 20, 1) + CS.mol(20, 10, 16, 1) + T("صاحي", 0, 80, 20, ORANGE, 800)]];
  var s = paper(); B.forEach(function (b, i) { var k = i < n0 ? 1 : 0; if (k) s += iconBox(b[0], b[1], 230, b[2], 1) + callout(String(i + 1), b[0] - 100, b[1] - 100, 1, 18); }); return s;
}
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + T("يعني من الآخر", 320, 400, 44, INK, 800); });
shot([21, 1], still(320, 393, 1), function (u, d, t) { return recap(u, 1); });
shot([21, 2], still(320, 393, 1), function (u, d, t) { return recap(u, 2); });
shot([21, 4], still(320, 393, 1), function (u, d, t) { return recap(u, 3); });
shot([21, 5], still(320, 393, 1), function (u, d, t) { return recap(u, 4); });
// 22 · the shock peaks in the first minute, then the body calms by itself
shot(22, still(320, 393, 1), function (u, d, t) { return paper() + T("الصدمة", 140, 170, 30, ORANGE, 800) + CS.curve(90, 620, 480, 380, at(u, .2, 2)); }, { tr: "fade" });
shot([22, 2], fly(MID, [230, 330, 1.6], 1.8), function (u, d, t) { return paper() + T("الصدمة", 140, 170, 30, ORANGE, 800) + CS.curve(90, 620, 480, 380, 1, true) + G("", T("أول دقيقة", 260, 210, 26, ORANGE, 800), at(u, .8, .3)); });
shot([22, 3], fly([230, 330, 1.6], MID, 1.8), function (u, d, t) { return paper() + T("الصدمة", 140, 170, 30, ORANGE, 800) + CS.curve(90, 620, 480, 380, 1, true) + T("أول دقيقة", 260, 210, 26, ORANGE, 800) + label(420, 520, 470, 380, "بيهدى لوحده", BLUE, at(u, 1.4, .5), 24); });
// 23 · heart or pressure problems: ask your doctor first, don't jump into cold water at once
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + CS.heart(220, 420, 1.5, 80) + CS.gauge(470, 420, 90, .6 + .1 * Math.sin(t), "ضغط"); });
shot([23, 3], still(320, 393, 1), function (u, d, t) {
  return paper() + PERSON.front({ x: 320, y: 440, s: 1.45, breath: .5 + .5 * Math.sin(t * 2), legs: "stand", arms: [{ rel: [-20, 120], hand: "relaxed" }, { rel: [50, -40], hand: "point", straight: false }], face: face({ mouth: "smile", brows: "neutral" }), outfit: "doctor" }).svg + chip("اسأل دكتورك", 320, 110, "#4a6f8a", at(u, .2, .3));
});
shot([23, 4], still(320, 393, 1), function (u, d, t) { return paper() + CS.bathroom({ hx: 250, hy: 160 }) + cross(320, 480, 2, at(u, .5, .6)) + chip("مرة واحدة", 320, 110, ORANGE, at(u, .1, .3)); });

// ── opening card (608 × 660), bumper (180 × 200), summary art (600 × 280) ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t;   // the hook card does not set the drawing clock by itself: without this the water stood still
  // the hook from frame one: the cold water already falling on him, he hugs himself and shivers, cold all around him;
  // line 1 the gasp (shiver hardest), line 2 he's wide awake and the coffee is crossed out
  var fc = li === 0 ? { mouth: "o", eyes: 1.2, brows: "worried", look: [0, -.2] } : li === 1 ? { mouth: "o", eyes: 1.3, brows: "raised", look: [0, -.3] } : AWAKE;
  var sv = li === 2 ? Math.max(0, 1 - (t - LN[2].start) / 1.2) : 1, hug = li < 2 || sv > .4;
  var s = '<defs><clipPath id="ic"><rect x="0" y="0" width="608" height="660"/></clipPath></defs><g clip-path="url(#ic)">' + CS.bathroom({ hx: 280, hy: 40, k: 2.2 }) +
    CS.bather(304, 590, 1.75, face(fc), { shiver: (li === 1 ? 1.4 : 1) * sv, hug: hug }) + CS.water(296, 250, 420, 150, .7) + CS.coldFx(304, 590, 1.75, sv) + '</g>';   // streams running over his head and shoulders too
  if (li === 0) s += G("", T("؟", 520, 190, 110, ORANGE, 800), ease((t - .6) / .3));
  if (li === 1) s += G("", '<rect x="440" y="96" width="140" height="120" fill="#eee5d0" stroke="#2a2016" stroke-width="2"/>' + CS.heart(510, 166, .42, 150), ease((t - LN[1].start - 1.6) / .3));
  if (li >= 2) { var k = ease((t - LN[2].start - 1.2) / .4); s += G("", '<rect x="430" y="90" width="150" height="150" fill="#eee5d0" stroke="#2a2016" stroke-width="2"/>' + CS.cup(505, 175, .9), k) + (k > 0 ? cross(505, 165, 1.3, ease((t - LN[2].start - 1.8) / .5)) : ""); }
  return s;
};
SCENE.bumper = function (u, t) { window.__t = t; return '<g transform="translate(0 -20)">' + CS.shape([[50, 70], [62, 46], [118, 46], [130, 70]], "#b9c0c2", 2) + CS.rect(46, 66, 88, 8, "#8d9597", 2, 4) + CS.water(90, 78, 130, 70, .7) + '</g>'; };
SCENE.outro = function (svg, u, t) {
  window.__t = t;
  return '<g transform="translate(20 20)">' + CS.drop(70, 130, 40, CS.C.WATER) + CS.brain(220, 120, .45, {}) + CS.button(220, 210, .45, .5, true) + CS.heart(370, 130, .7, 120) + CS.mol(510, 110, 22, 1) + CS.mol(540, 150, 16, 1) + '</g>' +
    callout("1", 90, 60, ease(u / .3)) + callout("2", 240, 50, ease(u / .3 - .5)) + callout("3", 390, 50, ease(u / .3 - 1)) + callout("4", 540, 60, ease(u / .3 - 1.5));
};
