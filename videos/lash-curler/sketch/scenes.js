window.CHUNKS = [[0.0, 0.5484], [0.0], [0.0, 0.3659], [0.0, 0.4194], [0.0, 0.5357], [0.0, 0.5306], [0.0, 0.5405], [0.0], [0.0, 0.1692, 0.4462, 0.6462], [0.0, 0.4444, 0.7333], [0.0, 0.549, 0.7451], [0.0, 0.4894], [0.0], [0.0, 0.5079], [0.0, 0.4643], [0.0, 0.6667], [0.0, 0.3036, 0.6964], [0.0, 0.2787, 0.4754, 0.7869], [0.0], [0.0, 0.2941, 0.6275], [0.0], [0.0, 0.3585, 0.6415], [0.0, 0.4524], [0.0, 0.2025, 0.519, 0.5696, 0.7975], [0.0, 0.1974, 0.4474, 0.6842, 0.8553], [0.0, 0.2969, 0.6562], [0.0], [0.0, 0.6304]];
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

// ── «مكبس الرموش بيعمل إيه في رموشك؟» — shots. Drawings in draw.js (LC.*, all traced from real photos, see ../refs/SOURCES.md),
// hands from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the
// part being talked about and back out. The life is in the drawing: the lashes sway, the eye blinks, bonds glow, steam rises.
var Z = LC, LCO = Z.C;
function pp() { return paper() + Z.DEFS; }                                  // the paper and draw.js's own gradients and filters
var W = [320, 393, 1];                                                      // the whole panel
function sway(t, a) { return (a || .04) * Math.sin(t * 1.3); }             // lashes breathe a little
function blinkAt(t) { var p = (t % 3.7) / 3.7; return p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; }   // a blink every 3.7 s
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function chunkT(i, c) { var l = LN[i], ch = window.CHUNKS[i]; return l.start + (l.end - l.start) * (ch[c] || 0); }
// the eye from the front, with an optional curler and falling lashes
var EF = [320, 380, 1.45];
function eyeF(t, o) { return Z.eyeFront(EF[0], EF[1], EF[2], Object.assign({ curl: 1, blink: blinkAt(t), look: [.15 * Math.sin(t * .5), .05] }, o || {})); }
// the eye in profile with the curler
var ES = [420, 330, 2.0];
function eyeS(t, o) { o = Object.assign({}, o || {}); if (o.curl != null && !o.clamp) o.curl = clamp(o.curl + sway(t)); return Z.eyeSide(ES[0], ES[1], ES[2], o); }
function curS(k) { return Z.curlerSide(ES[0], ES[1], ES[2], { k: k }); }
// falling lashes: each drifts down, turning
function falling(t, n, x0, y0, seed) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * .22 + i / n + (seed || 0)) % 1), x = x0 + (i * 97 % 300) - 150 + 30 * Math.sin(t + i), y = y0 + p * 340;
  s += G("", Z.lashSvg(x, y, .4 + i * 1.3 + t * (.6 + i * .1), 78 - i * 5, 6, .5, LCO.LASH, i % 2 === 0), p < .1 ? p * 10 : p > .85 ? (1 - p) / .15 : 1); } return s; }

// 4 · «طب الرمش أصلاً معمول من إيه؟» — the eye close up, one lash picked out
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .95 }) + label(300, 250, 200, 140, "رمشة", ORANGE, at(u, .2, .5), 26) + q(130, 190, at(u, .5, .3)); });
// 5 · keratin, wound like a twisted rope: the lash cut open, then the rope inside
shot(5, camPath([300, 330, 1.15], []), function (u, d, t) {
  return pp() + Z.lashCut(290, 290, 1.1) + label(150, 230, 250, 110, "القشرة", OLIVE, at(u, .3, .5), 24) + label(395, 240, 470, 150, "الكيراتين", ORANGE, at(u, .7, .5), 24) + label(545, 290, 470, 440, "النخاع", MUTE, at(u, 1.1, .5), 22);
}, { tr: "in" });
shot([5, 1], fly([300, 330, 1.15], [330, 560, 1.5], 1.8), function (u, d, t) {
  var k = at(u, 0, .6), rp = '<clipPath id="rp5"><circle cx="330" cy="590" r="137"/></clipPath><g clip-path="url(#rp5)"><rect x="180" y="440" width="300" height="300" fill="#eee5d0"/>' + G('translate(' + f(-30 * Math.sin(t * .6)) + ' 0)', Z.rope(330, 590, 1.0, 380)) + '</g>';
  return pp() + Z.lashCut(290, 290, 1.1) + G("", '<circle cx="330" cy="590" r="140" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/>' + rp + Z.line([[400, 330], [420, 456]], INK, 1.6), k) + label(250, 620, 170, 720, "حبل مجدول", ORANGE, at(u, 1.6, .5), 22);
});
// 6 · the strands hold each other with tiny bonds
shot(6, still(320, 393, 1.05), function (u, d, t) {
  return pp() + Z.keratin(320, 380, 1.15, { reform: 0 }) + label(250, 343, 200, 560, "روابط صغيرة", BLUE, at(u, .3, .5), 24) + label(150, 343, 120, 200, "رابطة ثابتة", OLIVE, at(u, 1.0, .5), 22);
}, { tr: "out" });
// 7 · «طب المكبس بيعمل إيه؟» — the curler open at the lid, in profile
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeS(t, { curl: .1 }) + curS(.1 * at(u, .2, 1)) + label(330, 380, 160, 560, "المكبس", ORANGE, at(u, .3, .5), 26) + q(560, 640, at(u, .6, .3)); });
// 8 · press: the bonds break, the hair bends and sets in the new shape
shot(8, camPath([320, 393, 1], [[.2, 1.6, [250, 360, 1.35]]]), function (u, d, t) { var k = at(u, 0, .9); return pp() + eyeS(t, k > .9 ? { clamp: 1 } : { curl: .1 }) + curS(k); });
shot([8, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.keratin(320, 380, 1.1, { broken: .55 * at(u, .1, .8) }) + chip("المكبس يضغط", 320, 120, ORANGE, at(u, 0, .3)) + label(232, 380, 330, 600, "رابطة اتفكت", MUTE, at(u, .7, .5), 22); }, { tr: "in" });
shot([8, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.keratin(320, 393, 1.0, { broken: .55, bend: .78 * at(u, 0, 1.2) }) + chip("بتتني", 320, 120, ORANGE, at(u, 0, .3)); });
shot([8, 3], still(320, 393, 1), function (u, d, t) {
  return pp() + Z.keratin(320, 393, 1.0, { broken: .55, bend: .78, reform: at(u, .1, .8) }) + chip("وتثبت", 320, 120, BLUE, at(u, 0, .3)) + label(300, 414, 470, 640, "رابطة جديدة", ORANGE, at(u, .7, .5), 24);
});
// 9 · like ironing a shirt: the crease stays… until it gets wet
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.iron(320, 400, .86); }, { tr: "out" });
shot([9, 1], fly(W, [430, 260, 1.6], 1.8), function (u, d, t) { return pp() + Z.iron(320, 400, .86) + label(470, 270, 400, 180, "الكسرة", ORANGE, at(u, 1.4, .5), 24); });
shot([9, 2], still(430, 260, 1.6), function (u, d, t) {
  var s = ""; for (var i = 0; i < 6; i++) { var p = (u * .9 + i / 6) % 1; s += G("", Z.drop(380 + i * 22, 140 + p * 120, 7), p > .85 ? (1 - p) / .15 : 1); }
  return pp() + Z.iron(320, 400, .86) + label(470, 270, 400, 180, "الكسرة", ORANGE, 1, 24) + s + chip("مية", 360, 330, BLUE, at(u, .2, .3), 20);
});
// 10 · humidity, tears, washing your face
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeS(t, { curl: .95, wet: at(u, .1, .5) > .5 ? 1 : 0 }) + chip("رطوبة", 150, 620, BLUE, at(u, .2, .3)); }, { tr: "out" });
shot([10, 1], fly(W, [330, 420, 1.5], 1.8), function (u, d, t) { return pp() + eyeS(t, { curl: .9, tear: 1 }) + chip("دموع", 150, 620, BLUE, 1); });
shot([10, 2], fly([330, 420, 1.5], W, 1.8), function (u, d, t) {
  var s = ""; for (var i = 0; i < 14; i++) { var p = (u * .8 + i / 14) % 1; s += Z.drop(80 + (i * 53) % 260, 60 + p * 560, 6 + (i % 3) * 2); }
  return pp() + eyeS(t, { curl: .85, wet: 1 }) + s + chip("غسيل الوش", 260, 620, BLUE, at(u, 0, .3));
});
// 11 · water breaks the bonds; the lash goes straight again
shot(11, still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + Z.keratin(320, 393, 1.0, { broken: .55 + .3 * k, bend: .78 * (1 - .8 * k), water: 1 }) + chip("المية", 320, 120, BLUE, at(u, 0, .3)); }, { tr: "in" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeS(t, { curl: .85 - .6 * at(u, .1, 1.2), wet: 1 }) + label(270, 330, 150, 560, "مستقيم تاني", ORANGE, at(u, 1.0, .5), 24); }, { tr: "out" });
// 12 · so you curl again… and again
shot(12, still(W[0], W[1], W[2]), function (u, d, t) {
  var c = (u % .8) / .8, k = c < .5 ? ease(c * 2) : ease((1 - c) * 2), n = Math.min(3, 2 + Math.floor(u / .8));
  return pp() + eyeS(t, k > .9 ? { clamp: 1 } : { curl: .3 }) + curS(k) + chip("×" + n, 540, 130, ORANGE, at(u, 0, .3), 30);
});
// 13 · the hook: the explanation blurs, a phone comes up in her hand and a finger taps the link in the bio
var PH = { x0: 173, y0: 103, x1: 467, y1: 677 }, HH = PERSON.handHold(PH, 1.1, { sleeve: "#d79b8e" });
function blurred(t, b) { return '<g filter="url(#lcblur)" opacity="' + f(1 - .25 * b) + '">' + eyeS(t, { curl: .3, wet: 1 }) + '</g>'; }
function phoneUp(k, tap, fing) {
  var dy = (1 - k) * 760, fx = (1 - fing) * 150, fy = (1 - fing) * 260;
  return G('translate(0 ' + f(dy) + ')', HH.back + Z.phone(320, 390, 1.15, { tap: tap }) + HH.front + G('translate(' + f(fx) + ' ' + f(fy) + ')', PERSON.handTap([240, 394], -2.1, .95, { sleeve: "#d79b8e" })));
}
shot(13, still(W[0], W[1], W[2]), function (u, d, t) {
  var b = at(u, 0, .6);
  return pp() + G("", eyeS(t, { curl: .3, wet: 1 }), 1 - b) + G("", blurred(t, 1), b) + '<rect x="-100" y="-100" width="840" height="986" fill="#2a2016" opacity="' + f(.12 * b) + '"/>' + phoneUp(at(u, .4, .9), 0, at(u, 1.3, .7));
});
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var tp = (u % 1.1) / 1.1, press = tp < .2 ? tp / .2 : tp < .35 ? 1 : 0;
  return pp() + blurred(t, 1) + '<rect x="-100" y="-100" width="840" height="986" fill="#2a2016" opacity=".12"/>' + G('translate(' + f(-4 * press) + ' ' + f(6 * press) + ')', "") + phoneUp(1, tp < .2 ? 0 : clamp((tp - .2) / .8), 1 - .06 * (1 - press));
});
// 14 · back to the lashes: the phone drops away, the blur clears. «So where's the problem?»
shot(14, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, 0, .8);
  return pp() + G("", blurred(t, 1), 1 - k) + G("", eyeS(t, { curl: .3 }), k) + '<rect x="-100" y="-100" width="840" height="986" fill="#2a2016" opacity="' + f(.12 * (1 - k)) + '"/>' + phoneUp(1 - k, 0, 1 - k);
});
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeS(t, { curl: .3 }) + q(150, 620, at(u, .1, .3)); });
// 15 · outside the lash: a layer of scales that protects it
shot(15, fly([300, 393, 1.0], [300, 400, 1.25], 1.8), function (u, d, t) { return pp() + Z.cuticle(300, 400, 1.0, { damage: 0 }) + label(250, 330, 140, 170, "القشور", OLIVE, at(u, .5, .5), 26); }, { tr: "in" });
shot([15, 1], still(300, 400, 1.25), function (u, d, t) {
  var sh = '<path d="M0 -40 L32 -28 L30 8 Q26 34 0 48 Q-26 34 -30 8 L-32 -28 Z" fill="' + OLIVE + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M-12 4 L-2 14 L14 -8" stroke="#fbf8f1" stroke-width="5" fill="none"/>';
  return pp() + Z.cuticle(300, 400, 1.0, { damage: 0 }) + label(250, 330, 140, 170, "القشور", OLIVE, 1, 26) + G('translate(470 250) scale(' + f(pop(at(u, .1, 1))) + ')', sh);
});
// 16 · hard pressure on the same spot every day: the scales crack
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { var c = (u % .9) / .9, k = c < .5 ? ease(c * 2) : ease((1 - c) * 2); return pp() + eyeS(t, k > .9 ? { clamp: 1 } : { curl: .3 }) + curS(k); }, { tr: "out" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var c = (u % .9) / .9, k = c < .5 ? ease(c * 2) : ease((1 - c) * 2), n = Math.min(7, 1 + Math.floor(u / .25)), cal = "";
  for (var i = 0; i < 7; i++) cal += chip(i < n ? "✓" : "", 110 + i * 70, 680, i < n ? ORANGE : "#b8ad96", 1, 18);
  return pp() + eyeS(t, k > .9 ? { clamp: 1 } : { curl: .3 }) + curS(k) + chip("كل يوم", 320, 610, INK, at(u, 0, .3)) + cal;
});
shot([16, 2], still(300, 400, 1.25), function (u, d, t) { return pp() + Z.cuticle(300, 400, 1.0, { damage: .7 * at(u, .1, 1.4) }) + chip("متشرخة", 300, 560, ORANGE, at(u, 1.0, .3)); }, { tr: "in" });
// 17 · the lash gets dry and snaps, like a wire bent back and forth until it breaks
shot(17, still(300, 400, 1.25), function (u, d, t) { return pp() + Z.cuticle(300, 400, 1.0, { damage: .7 + .25 * at(u, 0, 1) }) + chip("ناشف", 300, 560, ORANGE, 1); });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8, broken: .2 + .15 * at(u, .1, .6), gap: .2 }) + falling(t, 2, 320, 520, .3); }, { tr: "out" });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.wire(300, 420, 1.0, { flex: 1 }); });
shot([17, 3], fly(W, [300, 420, 1.6], 1.8), function (u, d, t) { return pp() + Z.wire(300, 420, 1.0, { flex: 1 }) + chip("اتقطع", 300, 560, ORANGE, at(u, .3, .3)); });
// 18 · the worst: curling after mascara
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeS(t, { curl: .6, coat: 1 }) + Z.mascara(160 + 10 * Math.sin(t * 2), 640, .9, -20) + label(330, 330, 160, 520, "ماسكرا", INK, at(u, .4, .5), 24); }, { tr: "out" });
// 19 · mascara dries, sticks to the curler, and pulls the lash from its root
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeS(t, { curl: .6, coat: 1 }) + chip("بتنشف", 160, 620, ORANGE, at(u, .1, .3)); });
shot([19, 1], camPath([320, 393, 1], [[.1, 1.6, [270, 360, 1.5]]]), function (u, d, t) { var k = at(u, 0, .7); return pp() + eyeS(t, k > .9 ? { clamp: 1, coat: 1 } : { curl: .6, coat: 1 }) + curS(k) + label(230, 330, 130, 200, "بتلزق", ORANGE, at(u, 1.4, .5), 22); });
shot([19, 2], still(270, 360, 1.5), function (u, d, t) {
  var k = at(u, .2, 1.0), pull = 34 * k;
  return pp() + eyeS(t, { clamp: 1, coat: 1, n: 28 }) + G('translate(' + f(-pull * .6) + ' ' + f(pull) + ')', curS(1) + Z.lashSvg(214, 320, Math.PI * .62, 52, 5, .4, LCO.LASH, false, 1) + '<ellipse cx="214" cy="320" rx="4" ry="6" fill="#efe3d0" stroke="' + INK + '" stroke-width="1.2"/>') +
    label(214, 330, 120, 470, "من جذره", ORANGE, at(u, .9, .5), 22);
});
// 20 · «طب لو اتقصف، هيرجع؟»
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8, broken: .35, gap: .3 }) + q(540, 640, at(u, .2, .3)); }, { tr: "out" });
// 21 · the broken bit, no… but the lash grows from a bulb inside the lid
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8, broken: .35, gap: .3 }) + cross(340, 230, 1, at(u, .1, .6)); });
shot([21, 1], fly([320, 330, .9], [300, 380, 1.15], 1.8), function (u, d, t) { return pp() + Z.eyelidCut(330, 330, 1.0, { newHair: 0, grow: 1 }) + label(400, 230, 330, 120, "الجفن", OLIVE, at(u, .4, .5), 24); }, { tr: "in" });
shot([21, 2], fly([300, 380, 1.15], [240, 420, 1.7], 1.8), function (u, d, t) {
  var gl = .5 + .5 * Math.sin(t * 3);
  return pp() + Z.eyelidCut(330, 330, 1.0, { newHair: 0, grow: 1 }) + '<circle cx="245" cy="392" r="' + f(24 + 6 * gl) + '" fill="' + ORANGE + '" opacity="' + f(.15 + .15 * gl) + '"/>' + label(245, 392, 290, 300, "البصيلة", ORANGE, at(u, .6, .5), 24);
});
// 22 · a healthy bulb grows a new hair in its place
shot(22, still(240, 420, 1.7), function (u, d, t) { return pp() + Z.eyelidCut(330, 330, 1.0, { newHair: 1, grow: .05 + .2 * at(u, .2, d) }) + label(245, 392, 290, 300, "البصيلة", ORANGE, 1, 24) + check(330, 300, .7, at(u, .3, .6), OLIVE); });
shot([22, 1], fly([240, 420, 1.7], [300, 400, 1.1], 1.8), function (u, d, t) { return pp() + Z.eyelidCut(330, 330, 1.0, { newHair: 1, grow: .25 + .2 * at(u, 0, d) }) + label(262, 482, 120, 610, "شعرة جديدة", "#4f8a7a", at(u, .6, .5), 24); });
// 23 · the myth: not two days — about two months to full length
function calendar(x, y, txt, col, k) { k = pop(k); if (k <= 0) return "";
  var s = '<rect x="-62" y="-50" width="124" height="112" rx="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/><rect x="-62" y="-50" width="124" height="30" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-34 -60 V-40 M34 -60 V-40" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
  for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) s += '<rect x="' + (-50 + c * 21) + '" y="' + (-12 + r * 22) + '" width="15" height="14" rx="2" fill="#e8dfcb"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', s + T(txt, 0, 92, 26, col, 800)); }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8, gap: .3 }) + calendar(160, 140, "يومين", MUTE, at(u, .3, .3)); }, { tr: "out" });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8, gap: .3 }) + calendar(160, 140, "يومين", MUTE, 1) + cross(160, 150, 1.2, at(u, 0, .5)); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var g = at(u, .2, d + 1.5), bar = '<rect x="120" y="680" width="400" height="22" rx="11" fill="#e8dfcb" stroke="' + INK + '" stroke-width="2"/><rect x="120" y="680" width="' + f(400 * g) + '" height="22" rx="11" fill="#4f8a7a"/>';
  return pp() + eyeF(t, { curl: .8, gap: .3 * (1 - g) }) + calendar(160, 140, "يومين", MUTE, 1) + cross(160, 150, 1.2, 1) + calendar(480, 140, "شهرين", ORANGE, at(u, 0, .3)) + bar;
});
// 24 · bottom line: before mascara, gently, no pulling, a new pad every few months
var TIPS = [["قبل الماسكرا", OLIVE], ["بهدوء من غير شد", BLUE], ["غيري الجلدة", ORANGE]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 320, 560 + k * 62, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 21) + check(150, 560 + k * 62, .45, k === i ? at(u0, .2, .5) : 1, INK); return s; }
shot(24, still(320, 330, 1.05), function (u, d, t) { return pp() + eyeF(t, { curl: .3 }) + Z.curlerFront(320, 238, 1.25, { k: .6 + .2 * Math.sin(t * 2) }); }, { tr: "out" });
shot([24, 1], still(320, 330, 1.05), function (u, d, t) { return pp() + eyeF(t, { curl: .3 }) + Z.curlerFront(320, 238, 1.25, { k: .8 }) + tips(0, u); });
shot([24, 2], still(320, 330, 1.05), function (u, d, t) { return pp() + eyeF(t, { curl: .3 + .2 * Math.sin(t * 1.5) }) + Z.curlerFront(320, 238, 1.25, { k: .55 + .25 * Math.sin(t * 1.5) }) + tips(1, u); });
shot([24, 3], fly([320, 330, 1.05], [320, 250, 1.8], 1.8), function (u, d, t) { return pp() + eyeF(t, { curl: .3 }) + Z.curlerFront(320, 238, 1.25, { k: .8 }) + label(320, 262, 470, 140, "الجلدة", ORANGE, at(u, 1.2, .5), 22); });
shot([24, 4], fly([320, 250, 1.8], [320, 330, 1.05], 1.8), function (u, d, t) { return pp() + eyeF(t, { curl: .3 }) + Z.curlerFront(320, 238, 1.25, { k: .8 }) + tips(2, u); });
// 25 · the oddest: one to five lashes a day fall out, and you never notice
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8 }) + falling(t, 3, 320, 470); }, { tr: "out" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8 }) + falling(t, 5, 320, 470) + G('translate(320 140) scale(' + f(pop(at(u, .1, 1))) + ')', '<rect x="-120" y="-50" width="240" height="96" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/>' + N("1–5", 0, 22, 64, ORANGE) ); });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8 }) + falling(t, 5, 320, 470) + G('translate(320 140)', '<rect x="-120" y="-50" width="240" height="96" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/>' + N("1–5", 0, 22, 64, ORANGE)) + chip("عادي", 320, 700, OLIVE, at(u, .3, .3), 24) + check(420, 700, .5, at(u, .6, .5), OLIVE); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the curler closing on the lashes. line 1: lashes up and pretty. line 2: falling and broken
  var s = Z.DEFS, l2 = LN[2];
  if (li === 0) { var c = (t % 1.6) / 1.6, k = c < .5 ? ease(c * 2) : ease((1 - c) * 2); s += Z.eyeFront(304, 330, 1.3, { curl: .15 + .2 * k, blink: blinkAt(t) }) + Z.curlerFront(304, 260, 1.3, { k: .3 + .6 * k }); }
  else if (li === 1) s += Z.eyeFront(304, 360, 1.45, { curl: clamp(.9 + sway(t, .1)), blink: blinkAt(t) });
  else s += Z.eyeFront(304, 330, 1.45, { curl: .7, gap: .35, broken: .3, blink: blinkAt(t) }) + falling(t - l2.start, 3, 304, 420);
  return s;
};
SCENE.bumper = function (u, t) { var c = (t % 1.4) / 1.4, k = c < .5 ? ease(c * 2) : ease((1 - c) * 2); return Z.DEFS + Z.eyeFront(90, 150, .38, { curl: .3 + .5 * k }) + Z.curlerFront(90, 128, .38, { k: k }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.keratin(150, 150, .42, { bend: .78, broken: .55, reform: 1 }) + Z.eyeSide(470, 120, .7, { curl: clamp(.8 + sway(t, .1)) }) + Z.curlerSide(470, 120, .7, { k: 0 }) +
    callout("1", 70, 60, ease(u / .3)) + callout("2", 230, 60, ease(u / .3 - .5)) + callout("3", 330, 200, ease(u / .3 - 1)) + callout("4", 520, 230, ease(u / .3 - 1.5));
};
