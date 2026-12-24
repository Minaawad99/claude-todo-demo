window.CHUNKS = [[0.0, 0.4894], [0.0, 0.4028, 0.8056], [0.0, 0.6067], [0.0, 0.5443], [0.0, 0.6364], [0.0, 0.3294, 0.5911], [0.0, 0.2618, 0.4057, 0.7349], [0.0, 0.5667], [0.0, 0.2892, 0.52, 0.8114], [0.0, 0.1195, 0.2781, 0.4138, 0.6278, 0.7811], [0.0, 0.6011], [0.0, 0.4976, 0.7874], [0.0, 0.2207, 0.3556, 0.7022, 0.8254], [0.0, 0.2857, 0.6167], [0.0, 0.3641, 0.6412, 0.8865], [0.0, 0.1495, 0.299, 0.4804, 0.6022, 0.8571], [0.0, 0.2273, 0.5273, 0.8339], [0.0, 0.52], [0.0, 0.2347, 0.4701, 0.664, 0.8191], [0.0, 0.2046, 0.5363, 0.687, 0.8609], [0.0, 0.2331, 0.492, 0.7351], [0.0, 0.2328, 0.4779, 0.6867], [0.0, 0.1209, 0.3595, 0.5239, 0.7953], [0.0, 0.5897], [0.0, 0.6304]];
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

// ── «ليه الدكتور بيسيب الرصاصة جواك؟» — shots. Drawings: draw.js … draw4.js (GK.*, traced from real pictures, ../refs/SOURCES.md).
// Movement: hook.js (measured from real video). Camera: dead still on a drawing, then an eased fly onto the part being talked
// about and back. The drawings carry their own shading, so each panel is data-flat.
var W = [320, 393, 1], INKC = AK.C.INK, OR = AK.C.ORANGE, BL = AK.C.BLUE, OL = AK.C.OLIVE, RD = "#a3121f", FAT = "#8a5c14", NV = "#9a7212";
var DEF = AK.DEFS + GK.DEFS;
function own(s) { return paper() + DEF + '<g data-flat="1">' + s + '</g>'; }
function sh(start, cam, draw, tr) { shot(start, cam, function (u, d, t) { return own(draw(u, d, t)); }, { tr: tr || "fade" }); }
var HOLD = still(W[0], W[1], W[2]);
function up(k, s) { return G("", s, clamp(k)); }                                             // a label or a part comes in
function tagP(x, y, t, col, sz, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', SC.tag(x, y, t, col, sz)); }
function qm(x, y, k, sz) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<text x="0" y="' + f((sz || 150) * .34) + '" text-anchor="middle" style="font:900 ' + (sz || 150) + 'px \'Noto Sans Arabic\';fill:' + OR + ';paint-order:stroke;stroke:#f6efdc;stroke-width:14px;stroke-linejoin:round">؟</text>'); }
function on(a, b, cam) { var o = startOf(b) - startOf(a); return function (u) { return cam(u + o); }; }   // the camera move that began in shot a carries on in shot b
function lens(c, s) { return G('translate(' + f(c[0]) + ' ' + f(c[1]) + ') scale(' + (1 / c[2]).toFixed(4) + ') translate(-320 -393)', s); }   // panel coordinates while the camera sits at c
function view(c, s) { return G('translate(320 393) scale(' + c[2] + ') translate(' + f(-c[0]) + ' ' + f(-c[1]) + ')', s); }                  // a drawing seen from camera c inside a still panel
function crossAt(x, y, r, k) { k = pop(k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', SC.cross(x, y, r)); }
function okAt(x, y, r, k) { k = clamp(k); if (k <= 0) return ""; var d = 'M' + (x - r) + ' ' + (y + r * .1) + ' L' + (x - r * .25) + ' ' + (y + r * .8) + ' L' + (x + r) + ' ' + (y - r * .8); return draw(d, k, INKC, r * .5) + draw(d, k, "#5b8a3a", r * .32); }
function since(a, t) { return t - startOf(a); }                                               // seconds since a shot began, for states that run over several shots
function len(a, b) { return startOf(b) - startOf(a); }

// ════ the hook, one continuous take, on the voice's clock ════
var HT = HOOK.T, E0 = LN[0].end, S1 = LN[1].start, S2 = LN[2].start, S3 = LN[3].start;
var VH = E0 * .47, VC = E0 + .3, VM = S1 - 1.55;                                               // the hit («ورصاصة طايشة»), the hit seen close («رجلك»), back on the man
function hookClock(t) { return t < VH ? HT.H + (t - VH) : t < VC ? lerp(HT.H, HT.HIT2, (t - VH) / (VC - VH)) : lerp(HT.HIT2, HT.OUT, clamp((t - VC) / (VM - VC))); }
function tHook(h) { return h < HT.H ? VH + h - HT.H : h < HT.HIT2 ? lerp(VH, VC, (h - HT.H) / (HT.HIT2 - HT.H)) : lerp(VC, VM, (h - HT.HIT2) / (HT.OUT - HT.HIT2)); }
var F1 = LN[1].start + (LN[1].end - LN[1].start) * .39, F2 = LN[1].start + (LN[1].end - LN[1].start) * .74;   // «وساب الرصاصة», «وقالك روّح»
window.HOOKT = { VH: VH, VC: VC, VM: VM, F1: F1, F2: F2, tHook: tHook };
var GLOVE = Object.assign({}, PERSON.colors, { skin: "#8fc0d6", skinD: "#5f95ae", skinL: "#c4e2ee" });
// at the doctor's: the swollen, discoloured thigh, a gloved hand wipes round the hole
function treated(u, t) { var W0 = GK.WND(), z = 1.08, a = u * 5.2, x = W0[0] + 34 + 34 * Math.cos(a), y = W0[1] + 8 + 26 * Math.sin(a), k = ease(u / .5), dx = 320 * (1 - k), dy = 120 * (1 - k);
  return '<rect x="-60" y="-60" width="780" height="920" fill="#cfdcd6"/><rect x="-60" y="430" width="780" height="430" fill="#b4c9c1"/>' + G('translate(320 393) scale(' + z + ') translate(-292 -372)', GK.legOut({ swell: ease((u + .3) / 1.1), bruise: ease((u + .2) / 1.1), flaps: 0 }) +
    G('translate(' + f(dx) + ' ' + f(dy) + ')', GK.gauze(x + 6, y + 8, 104, 84, 12 + 8 * Math.sin(a), { layers: 3, stain: .8 * ease(u / 1.2), sx: -14 }) + GK.bigHand([x + 86, y + 52], 200 * Math.PI / 180, "flat", 1, 3.5, GLOVE, false) + GK.forearm([640, 640], [x + 92, y + 62], 150, 86, "#f4f6f4", "#a9b6b2", "#8fc0d6"))); }
function filmClose(u) { var k = ease((u - .15) / 1), b = GK.track(.97); return '<rect x="-60" y="-60" width="780" height="920" fill="#e9edf0"/>' + view([lerp(320, b[0] + 60, k), lerp(393, b[1] + 40, k), 1 * Math.pow(2.05, k)], GK.film(0, 0, 1) + '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(46 + 3 * Math.sin(u * 7)) + '" fill="none" stroke="' + OR + '" stroke-width="5" opacity="' + f(ease((u - .35) / .3)) + '"/>'); }
function xf(t, a, x, A, B) { return t < a ? A() : t >= a + x ? B() : A() + G("", B(), clamp((t - a) / x)); }
// a pattern inside a hidden card paints nothing, so each card carries its own copies of the patterns
var PATS = (DEF.match(/<pattern id="[^"]+"/g) || []).map(function (m) { return m.slice(13, -1); });
function ownPats(s, tag) { PATS.forEach(function (id) { s = s.split('id="' + id + '"').join('id="' + id + tag + '"').split('url(#' + id + ')').join('url(#' + id + tag + ')'); }); return s; }
function hookScene(t) {
  if (t < VM + .35) return xf(t, VM, .35, function () { return HOOK.frame(Math.min(hookClock(t), HT.OUT - .001)); }, function () { return HOOK.man(HT.MAN + t - VM); });
  if (t < F1) return xf(t, S1 - .15, .3, function () { return HOOK.man(HT.MAN + t - VM); }, function () { return treated(t - S1 + .15, t); });
  if (t < F2) return xf(t, F1, .25, function () { return treated(t - S1 + .15, t); }, function () { return filmClose(t - F1); });
  return xf(t, F2, .3, function () { return filmClose(t - F1); }, function () { return GK.clinic() + tagP(530, 200, "روّح!", OR, 44, at(t, F2 + .1, .35)) + okAt(428, 205, 32, at(t, lerp(S2, LN[2].end, .45), .45)); });
}
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) { window.__t = t;
  return ownPats(DEF + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)"><rect width="608" height="660" fill="#eee5d0"/>' + G('translate(0 -44) scale(.95)', hookScene(t)) + '</g>', "I"); };
SCENE.bumper = function (u, t) { window.__t = t; return DEF + '<rect width="180" height="200" fill="#eee5d0"/>' + GK.bullet(90, 104, 2.1, -18 + 3 * Math.sin(t * 2), { mush: .5 }); };

// ════ 4 · what does the bullet do the moment it goes in? ════
var TI = GK.thighInside, CT = [168, 300, 1.8];
sh(4, HOLD, function (u, d) { var k = clamp(u / Math.max(.5, d - .15)); return GK.bokeh(1.7) + view([lerp(150, 92, ease(k)), 287, 1.5], GK.trouser({ hit: clamp((k - .97) * 5), hole: k > .97 ? 1 : 0 }) + GK.blow(k)) + qm(520, 130, at(u, .1, .4), 160); });
function plough(t) { var v = since([4, 1], t); return .04 + .96 * Math.pow(clamp(v / (len([4, 1], [5, 1]) * .92)), .9); }
sh([4, 1], HOLD, function (u, d, t) { return view([lerp(110, 168, at(u, 0, 1.2)), 295, 1.8], TI({ head: plough(t), blood: 0 })); });
sh(5, HOLD, function (u, d, t) { return view(CT, TI({ head: plough(t), blood: 0 })); });
sh([5, 1], HOLD, function (u) { return view(CT, TI({ head: 1, blood: .1 * at(u, .2, 1) })) + up(at(u, .1, .3), SC.lab(250, 364, 420, 640, "النفق", INKC, 34)); });
sh([5, 2], HOLD, function (u) { return view(CT, TI({ head: 1, blood: .1 })) + SC.lab(250, 364, 420, 640, "النفق", INKC, 34) + up(at(u, .1, .25), SC.lab(126, 520, 60, 640, "الجلد", BL, 32)) + up(at(u, .45, .25), SC.lab(176, 590, 96, 742, "الدهون", FAT, 32)) + up(at(u, .85, .25), SC.lab(420, 180, 480, 90, "العضلة", RD, 34)); });
// 6 · the muscle is pushed out and springs back, like water under a brick
var CV = [150, 292, 1.5];
sh(6, HOLD, function (u) { return view(CV, TI({ head: 1, blood: 0, cav: .06 * (1 + Math.sin(u * 8)) })) + up(at(u, .1, .3), SC.lab(430, 190, 480, 90, "العضلة", RD, 34)); });
sh([6, 1], HOLD, function (u) { var k = at(u, 0, .6), b = 6 * Math.sin(u * 9); return view(CV, TI({ head: 1, blood: 0, cav: k })) + up(k, SC.arrow([[270, 250], [270, 120 - b]], 13, OR) + SC.arrow([[270, 520], [270, 660 + b]], 13, OR)); });
sh([6, 2], HOLD, function (u) { var c = u < .12 ? 1 : Math.exp(-(u - .12) * 4) * Math.cos((u - .12) * 13); return view(CV, TI({ head: 1, blood: .05, cav: Math.max(0, c) })); });
sh([6, 3], HOLD, function (u, d) { return GK.brick(.04 + .93 * clamp(u / Math.max(.8, d))); });
// 7 · the most dangerous thing right now?
sh(7, HOLD, function (u) { return HOOK.man(HT.MAN + 1.6 + u) + qm(530, 150, at(u, .1, .4), 170); });
sh([7, 1], fly(W, [285, 545, 2.3], 1.1), function (u) { return HOOK.man(HT.MAN + 1.6 + u + len(7, [7, 1])); });
// 8 · bleeding: a big artery cut can kill in 5 minutes
sh(8, HOLD, function (u) { return GK.press({ c: 0, h: 0, b: .25 + .75 * at(u, 0, 1) }); });
var CA = [360, 215, 1.75], C8 = holdFly(W, CA, .5, 1.3);
sh([8, 1], C8, function (u) { return GK.artery({ bleed: clamp((u - .45) / 1.1) }) + up(at(u, .1, .3) * (1 - at(u, 1, .4)), SC.lab(378, 118, 200, 52, "شريان الفخد", RD, 34)); });
sh([8, 2], on([8, 1], [8, 2], C8), function () { return GK.artery({ bleed: 1 }); });
function clock5(k, t) { var S = "", i, x = 320, y = 400, r = 215, a = k * Math.PI / 6 * 1; S += '<circle cx="328" cy="412" r="' + (r + 14) + '" fill="#120f0b" opacity=".28" filter="url(#gkb8)"/><circle cx="320" cy="400" r="' + (r + 14) + '" fill="#3b4a5c" stroke="' + INKC + '" stroke-width="3"/><circle cx="320" cy="400" r="' + r + '" fill="#fbf6e8" stroke="' + INKC + '" stroke-width="3"/>';
  S += '<path d="M320 400 V' + (y - r + 6) + ' A' + (r - 6) + ' ' + (r - 6) + ' 0 0 1 ' + f(x + Math.sin(a) * (r - 6)) + ' ' + f(y - Math.cos(a) * (r - 6)) + ' Z" fill="#b5162a" opacity=".85"/>';
  for (i = 0; i < 60; i++) { var b = i * Math.PI / 30, l = i % 5 ? 10 : 24; S += '<path d="M' + f(x + Math.sin(b) * (r - 10)) + ' ' + f(y - Math.cos(b) * (r - 10)) + ' L' + f(x + Math.sin(b) * (r - 10 - l)) + ' ' + f(y - Math.cos(b) * (r - 10 - l)) + '" stroke="' + INKC + '" stroke-width="' + (i % 5 ? 2 : 5) + '"/>'; }
  S += AK.line([[x - Math.sin(a) * 34, y + Math.cos(a) * 34], [x + Math.sin(a) * (r - 40), y - Math.cos(a) * (r - 40)]], INKC, 9) + AK.line([[x, y], [x + Math.sin(t * 3) * (r - 60), y - Math.cos(t * 3) * (r - 60)]], RD, 3.4) + '<circle cx="320" cy="400" r="13" fill="' + INKC + '"/><path d="M140 250 A230 230 0 0 1 250 184" stroke="#fff" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round"/>'; return S; }
sh([8, 3], HOLD, function (u, d, t) { return clock5(at(u, .05, .55), t) + tagP(320, 716, Math.round(5 * at(u, .05, .5)) + " دقايق", RD, 54, at(u, 0, .35)); });
// 9 · press with a clean cloth, both hands, all your strength, and don't let go until the ambulance comes
sh(9, HOLD, function (u, d, t) { return GK.press({ c: 0, h: 0, b: 1 }) + G('translate(0 ' + f(10 * Math.sin(t * 6)) + ')', up(at(u, .1, .3), SC.arrow([[276, 40], [276, 210]], 26, OR))) + tagP(500, 700, "\u00a0اضغط\u00a0", OR, 46, at(u, .1, .35)); });
sh([9, 1], HOLD, function (u) { return GK.press({ c: at(u, 0, .55), h: 0, b: 1, stain: .5 * at(u, .5, .6) }); });
sh([9, 2], HOLD, function (u) { return GK.press({ c: 1, h: at(u, 0, .6), b: 1, stain: .5 + .6 * at(u, 0, .8) }); });
sh([9, 3], fly(W, [270, 400, 1.3], 1), function (u, d, t) { return GK.press({ b: 1, p: at(u, .05, .4) + .5 * Math.sin(t * 9) * at(u, .1, .4) }); });
sh([9, 4], HOLD, function (u) { return GK.press({ b: 1, p: 1.2 }) + tagP(200, 700, "ماترفعش إيدك", RD, 40, at(u, .05, .35)); });
function road(t, go) { var o = -((t * 260 * go) % 180), s = '<rect x="0" y="560" width="640" height="230" fill="#6f6a60"/><rect x="0" y="556" width="640" height="8" fill="#2a2016"/>'; for (var i = -1; i < 5; i++) s += '<path d="M' + f(20 + i * 180 + o + 180) + ' 690 h110" stroke="#f3ead2" stroke-width="10"/>'; return s; }
function ambu(u, t) { var k = ease(u / 1.2); return road(t, 1 - k) + GK.phone(320, 176, 1.02, -6 + 2 * Math.sin(t * 22) * (1 - k)) + GK.ambulance(lerp(-330, 320, k), 640, .98, { go: 1 - k }); }
sh([9, 5], HOLD, function (u, d, t) { return ambu(u, t); });
// 10 · link in bio, 11 · back to the bullet
sh(10, HOLD, function (u, d, t) { return LINKHOOK.frame(ambu(9, t), u * 1.3, { phase: "in" }); });
sh(11, HOLD, function (u) { return LINKHOOK.frame(TI({ head: 1, blood: .7 }), u, { phase: "out" }); });
sh([11, 1], HOLD, function () { return GK.clinic(); });
sh([11, 2], HOLD, function (u) { return filmClose(u + .2) + qm(520, 640, at(u, .2, .4), 180); });
// 12 · digging for it can cut nerves and vessels
var CS = [212, 290, 1.7];
sh(12, HOLD, function () { return view(CS, GK.search({})); });
sh([12, 1], HOLD, function () { return view(CS, GK.search({})); });
sh([12, 2], HOLD, function (u) { return view(CS, GK.search({})) + up(at(u, .1, .3), SC.lab(338, 92, 180, 52, "عصب", NV, 36)) + up(at(u, .5, .3), SC.lab(420, 118, 530, 60, "شريان", RD, 36)); });
function harm(v, t) { var b = GK.P([136, 96]), n = GK.P([129, 98]); return view(CS, GK.search({}) + AK.blood(b[0] + 4, b[1] + 26, 34, { k: ease(v / 1.5), seed: 12, n: 26, drips: 4 }) + GK.bolt(n[0] - 10, n[1] - 44, 1.15, -12) + GK.bolt(n[0] - 46, n[1] + 40, .95, 14)); }
sh([12, 3], HOLD, function (u, d, t) { return harm(u, t); });
sh([12, 4], HOLD, function (u, d, t) { return harm(since([12, 3], t), t); });
// 13 · so he leaves it, and the body seals it off
sh(13, HOLD, function (u) { return GK.capsule(0) + okAt(530, 690, 50, at(u, .15, .45)); });
sh([13, 1], HOLD, function (u, d, t) { return GK.capsule(.02 + .98 * clamp(since([13, 1], t) / Math.max(1, len([13, 1], 14) * .72))); });
sh([13, 2], HOLD, function (u, d, t) { return GK.capsule(.02 + .98 * clamp(since([13, 1], t) / Math.max(1, len([13, 1], 14) * .72))) + up(at(u, .35, .3), SC.lab(480, 268, 520, 90, "كيس ألياف", BL, 38)); });
// 14 · unless it stops in a joint, on a nerve or inside an artery
function popR(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G('translate(' + x + ' ' + y + ') scale(' + f(k) + ') translate(' + -x + ' ' + -y + ')', s); }
function three(n, u) { var k = function (i) { return i < n - 1 ? 1 : i === n - 1 ? at(u, 0, .4) : 0; };
  return (k(0) > 0 ? popR(180, 170, k(0), GK.ring(180, 170, 146, GK.jointB(180, 170, 1.35), OR)) + tagP(455, 170, "\u00a0في مفصل\u00a0", OR, 36, k(0)) : "") + (k(1) > 0 ? popR(462, 390, k(1), GK.ring(462, 390, 146, GK.nerveB(462, 390, .62), OR)) + tagP(190, 392, "\u00a0على عصب\u00a0", OR, 34, k(1)) : "") + (k(2) > 0 ? popR(180, 612, k(2), GK.ring(180, 612, 146, GK.arteryB(180, 612, .62), OR)) + tagP(462, 612, "\u00a0جوه شريان\u00a0", OR, 34, k(2)) : ""); }
sh(14, HOLD, function (u) { return three(1, u); });
sh([14, 1], HOLD, function (u) { return three(2, u); });
sh([14, 2], HOLD, function (u) { return three(3, u); });
sh([14, 3], HOLD, function (u) { return three(4, u) + tagP(470, 716, "لازم تطلع!", RD, 44, at(u, .05, .35)); });
// 15 · the myth: it doesn't sterilise anything
var HOT = [startOf([15, 1]), startOf([15, 3])];
sh(15, HOLD, function () { return GK.dirty({ hot: 0, germs: 0, wool: 0 }); });
sh([15, 1], HOLD, function (u) { return GK.dirty({ hot: at(u, 0, .6), germs: 0, wool: 0 }); });
sh([15, 2], HOLD, function (u) { return GK.dirty({ hot: 1, germs: 0, wool: 0 }) + tagP(320, 100, "بتعقّم الجرح؟", INKC, 44, at(u, .05, .35)); });
sh([15, 3], HOLD, function (u) { return GK.dirty({ hot: 1 - at(u, .05, .5), germs: 0, wool: 0 }) + SC.tag(320, 100, "بتعقّم الجرح؟", INKC, 44) + crossAt(320, 90, 62, at(u, .05, .3)); });
sh([15, 4], HOLD, function (u) { return GK.dirty({ germs: at(u, 0, .8), wool: 0 }) + up(at(u, .8, .3), SC.lab(546, 312, 510, 130, "ميكروبات", OL, 38)); });
sh([15, 5], HOLD, function (u) { return GK.dirty({ germs: 1, wool: at(u, 0, .7) }) + SC.lab(546, 312, 510, 130, "ميكروبات", OL, 38) + up(at(u, .55, .3), SC.lab(180, 470, 190, 726, "خيوط من البنطلون", BL, 36)); });
// 16 · so the wound is washed and usually left open
sh(16, HOLD, function (u) { return GK.wash({ dry: 1 }) + up(at(u, .1, .3), SC.lab(250, 420, 460, 180, "الجرح", RD, 36)); });
sh([16, 1], HOLD, function () { return GK.wash({}); });
sh([16, 2], HOLD, function (u) { return G("", GK.wash({ dry: 1 })) + up(at(u, .1, .5), GK.wash({ pack: 1 })) + up(at(u, .6, .3), SC.lab(262, 420, 470, 220, "شاش", BL, 38)); });
function stitched(x, y, k) { k = pop(k); if (k <= 0) return ""; var S = '<rect x="-120" y="-92" width="240" height="184" rx="14" fill="#120f0b" opacity=".25" transform="translate(6 9)"/><rect x="-120" y="-92" width="240" height="184" rx="14" fill="#e6ae89" stroke="' + INKC + '" stroke-width="3"/>' + AK.line([[-86, 6], [-30, -6], [30, 6], [86, -6]], "#7a1a20", 9) + AK.line([[-86, 4], [-30, -8], [30, 4], [86, -8]], "#d8636a", 3), i;
  for (i = 0; i < 6; i++) { var a = -70 + i * 28, b = -4 * Math.sin(i * 2); S += AK.line([[a - 4, b - 26], [a + 4, b], [a - 2, b + 26]], "#1c2430", 5) + '<circle cx="' + (a - 4) + '" cy="' + f(b - 27) + '" r="4" fill="#1c2430"/><circle cx="' + (a - 2) + '" cy="' + f(b + 27) + '" r="4" fill="#1c2430"/>'; } return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ')', S); }
sh([16, 3], HOLD, function (u) { return GK.wash({ pack: 1 }) + stitched(470, 640, at(u, 0, .35)) + crossAt(470, 640, 74, at(u, .35, .35)); });
// 17 · how does the tunnel close?
sh(17, HOLD, function (u) { return GK.fill(.01); });
sh([17, 1], fly(W, [324, 440, 1.25], 1.1), function (u) { return GK.fill(.01) + qm(324, 440, at(u, .1, .4), 190); });
// 18 · platelets plug the hole, fibrin weaves over them like a fishing net
function plug(t) { return .04 + .96 * clamp(since(18, t) / (len(18, [18, 2]) * .9)); }
function net18(t) { return clamp(since([18, 2], t) / (len([18, 2], [18, 4]) * .92)); }
sh(18, HOLD, function (u, d, t) { return GK.clot({ plug: plug(t) }) + up(at(u, .35, .3), SC.lab(330, 470, 500, 650, "صفايح دموية", "#8a4a14", 34)); });
sh([18, 1], HOLD, function (u, d, t) { return GK.clot({ plug: plug(t) }) + SC.lab(330, 470, 500, 650, "صفايح دموية", "#8a4a14", 34); });
sh([18, 2], HOLD, function (u, d, t) { return GK.clot({ plug: 1, fibrin: net18(t) }) + up(at(u, .3, .3), SC.lab(430, 440, 480, 680, "خيوط الفيبرين", "#8a4a14", 34)); });
sh([18, 3], HOLD, function (u, d, t) { return GK.clot({ plug: 1, fibrin: net18(t) }) + SC.lab(430, 440, 480, 680, "خيوط الفيبرين", "#8a4a14", 34); });
sh([18, 4], HOLD, function (u) { return GK.clot({ plug: 1, fibrin: 1 }) + SC.lab(430, 440, 480, 680, "خيوط الفيبرين", "#8a4a14", 34) + popR(160, 610, at(u, 0, .4), GK.ring(160, 610, 150, GK.net(160, 610, 150), OR)); });
// 19 · cells eat the germs, others build new tissue from the bottom up
sh(19, HOLD, function (u, d, t) { return GK.cleanup({ eat: clamp(since(19, t) / (len(19, [19, 2]) * .85)) }); });
sh([19, 1], HOLD, function (u, d, t) { return GK.cleanup({ eat: clamp(since(19, t) / (len(19, [19, 2]) * .85)) }) + up(at(u, .1, .3), SC.lab(548, 112, 436, 48, "ميكروبات", OL, 34)) + up(at(u, .55, .3), SC.lab(146, 48, 268, 48, "نسيج ميت", "#6d3a30", 32)); });
function grow(t) { return .1 + .9 * Math.pow(clamp(since([19, 2], t) / (len([19, 2], 20) * .95)), 1.1); }
sh([19, 2], HOLD, function (u, d, t) { return GK.fill(grow(t)); });
sh([19, 3], HOLD, function (u, d, t) { return GK.fill(grow(t)) + up(at(u, .1, .3), SC.lab(330, 610, 130, 745, "نسيج جديد", RD, 36)); });
sh([19, 4], HOLD, function (u, d, t) { return GK.fill(grow(t)) + SC.lab(330, 610, 130, 745, "نسيج جديد", RD, 36) + up(at(u, 0, .25), SC.arrow([[560, 640], [560, 420 - 12 * Math.sin(t * 6)]], 16, OR)); });
// 20 · three months later: 80 % and never 100
sh(20, HOLD, function (u) { return GK.scar3(0) + popR(180, 640, at(u, .05, .4), AK.calendar(180, 640, .95, { top: "3 شهور", days: Math.floor(28 * clamp((u - .3) / .9)) })); });
sh([20, 1], HOLD, function (u) { var k = at(u, .1, 1); return GK.scar3(k) + SC.tag(552, 76, Math.round(80 * k) + "%", OR, 44) + up(at(u, .1, .3), SC.lab(292, 400, 170, 600, "الندبة", "#9c5a48", 36)); });
sh([20, 2], HOLD, function () { return GK.scar3(1) + SC.tag(552, 76, "80%", OR, 44) + SC.lab(292, 400, 170, 600, "الندبة", "#9c5a48", 36); });
sh([20, 3], HOLD, function (u) { return GK.scar3(1) + SC.tag(552, 76, "80%", OR, 44) + tagP(300, 640, "100%", INKC, 64, at(u, .05, .35)) + crossAt(300, 625, 70, at(u, .4, .35)); });
// 21 · bottom line
function tile(i, k, art, name, col) { var x = 325, y = [140, 395, 650][i], id = "tl" + i; k = pop(k); if (k <= 0) return "";
  return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ') translate(' + -x + ' ' + -y + ')', '<rect x="46" y="' + (y - 108) + '" width="560" height="224" rx="12" fill="#120f0b" opacity=".16"/><rect x="40" y="' + (y - 114) + '" width="560" height="224" rx="12" fill="#f6efdc" stroke="' + INKC + '" stroke-width="3"/><clipPath id="' + id + '"><rect x="332" y="' + (y - 104) + '" width="258" height="204" rx="8"/></clipPath><g clip-path="url(#' + id + ')"><rect x="332" y="' + (y - 104) + '" width="258" height="204" fill="#eee5d0"/>' + art + '</g><rect x="332" y="' + (y - 104) + '" width="258" height="204" rx="8" fill="none" stroke="' + INKC + '" stroke-width="2"/><text x="186" y="' + (y + 14) + '" text-anchor="middle" direction="rtl" style="font:800 38px \'Noto Sans Arabic\';fill:' + col + '">' + name + '</text>'); }
function tiles(n, u, t) { var k = function (i) { return i < n - 1 ? 1 : i === n - 1 ? at(u, 0, .4) : 0; };
  return tile(0, k(0), k(0) > 0 ? G('translate(461 140) scale(.42) translate(-300 -400)', GK.press({ b: 1 })) : "", "اضغط", OR) + tile(1, k(1), k(1) > 0 ? '<rect x="332" y="455" width="258" height="50" fill="#6f6a60"/>' + GK.ambulance(461, 478, .4, {}) : "", "كلّم 123", BL) + tile(2, k(2), k(2) > 0 ? G('translate(461 650) scale(.46) translate(-270 -215)', GK.clinic()) : "", "سيبها للدكتور", OL); }
sh(21, HOLD, function (u, d, t) { return HOOK.man(HT.MAN + 2.2 + u); });
sh([21, 1], HOLD, function (u, d, t) { return tiles(1, u, t); });
sh([21, 2], HOLD, function (u, d, t) { return tiles(2, u, t); });
sh([21, 3], HOLD, function (u, d, t) { return tiles(3, u, t); });
// 22 · the strangest: a bullet shot into the sky comes back fast enough to pierce a skull
function sky(t) { var a = since([22, 1], t), b = len([22, 1], [22, 2]), c = len([22, 2], [22, 4]); return a < 0 ? 0 : a < b ? .04 + .44 * Math.pow(a / b, .8) : .48 + .46 * Math.pow(clamp((a - b) / c), 1.5); }
sh(22, HOLD, function (u, d, t) { return GK.fall({ k: .02 }) + qm(320, 330, at(u, .1, .4), 200); });
sh([22, 1], HOLD, function (u, d, t) { return GK.fall({ k: sky(t) }); });
sh([22, 2], HOLD, function (u, d, t) { return GK.fall({ k: sky(t) }); });
sh([22, 3], HOLD, function (u, d, t) { var k = at(u, .1, 1.1); return GK.fall({ k: sky(t) }) + popR(126, 150, at(u, 0, .35), GK.dial(126, 150, 92, .06 + .7 * k)) + tagP(136, 292, (k < 1 ? "" : "+") + Math.round(200 * k) + " كم/س", RD, 30, at(u, .1, .35)); });
sh([22, 4], HOLD, function (u, d) { return GK.skull({ k: clamp(u / 1.1) }) + up(at(u, .8, .25), SC.lab(470, 392, 500, 230, "عضم الجمجمة", INKC, 36)); });

// ════ the summary card's four pictures ════
SCENE.outro = function (svg, u, t) { window.__t = t;
  function box(i, art) { var x = 443 - i * 145, id = "ou" + i; return '<rect x="' + (x + 4) + '" y="16" width="137" height="256" rx="10" fill="#120f0b" opacity=".16"/><clipPath id="' + id + '"><rect x="' + x + '" y="10" width="137" height="256" rx="10"/></clipPath><g clip-path="url(#' + id + ')"><rect x="' + x + '" y="10" width="137" height="256" fill="#f3ead6"/>' + G('translate(' + x + ' 0)', art) + '</g><rect x="' + x + '" y="10" width="137" height="256" rx="10" fill="none" stroke="' + INKC + '" stroke-width="2.4"/>' + callout(String(i + 1), x + 115, 32, ease(u / .3 - i * .5)); }
  return ownPats(DEF + '<g data-flat="1">' + box(0, G('translate(68 138) scale(.5) translate(-150 -300)', TI({ head: 1, blood: .3 }))) + box(1, G('translate(68 138) scale(.36) translate(-290 -400)', GK.press({ b: 1 }))) + box(2, G('translate(68 138) scale(.33) translate(-320 -400)', GK.capsule(1))) + box(3, G('translate(68 138) scale(.5) translate(-292 -345)', GK.scar3(0))) + '</g>', "O"); };
