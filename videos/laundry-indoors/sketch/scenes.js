window.CHUNKS = [[0.0, 0.3721, 0.7442], [0.0, 0.4412], [0.0, 0.1944, 0.4028, 0.6389], [0.0, 0.4194], [0.0, 0.6765], [0.0, 0.4318, 0.7182], [0.0, 0.5], [0.0, 0.4184], [0.0, 0.4029], [0.0, 0.6498], [0.0, 0.344], [0.0, 0.4172, 0.7178], [0.0, 0.4342, 0.6387], [0.0, 0.6789], [0.0, 0.7431], [0.0, 0.2916, 0.5955], [0.0], [0.0, 0.4106], [0.0], [0.0, 0.3101, 0.7682], [0.0, 0.2883, 0.6577], [0.0, 0.6602, 0.9582], [0.0, 0.4707, 0.7305], [0.0, 0.1773, 0.7546], [0.0, 0.3315, 0.6449, 0.8623], [0.0, 0.5946], [0.0, 0.6304]];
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

// ── «الغسيل جوه البيت» — shots. Drawings: draw.js, draw2.js (LD.*, from real photos, ../refs/SOURCES.md) and the shared SM.* of
// «هوا سام», approved on ../review-drawings.jpg. Camera: dead still, then an eased fly onto the part being talked about.
// Life: rain, vapour, cloth sway, spores, breathing. People: person kit + measured movements (mocap clips).
var Z = KH, D = LD, W = [320, 393, 1], PI = Math.PI, Q = { RED: "#c3203a", TEAL: "#4f8a7a", BLUE: "#2f76a8", OR: "#bd552f", BR: "#7a5233", INK: "#2a2016", GREY: "#5f6b70" };
var DAD = { base: "home", colors: { shirt: "#4f7d78", shirtD: "#38605c", pants: "#4b5060", pantsD: "#363a48", hair: "#2f2620" } }, KID1 = { base: "home", colors: { shirt: "#e2a02c", shirtD: "#b87a18", pants: "#5f7f9e", pantsD: "#466179", hair: "#3a2a1e" } }, KID2 = { base: "home", colors: { shirt: "#c96a7e", shirtD: "#a24c60", pants: "#6d5a7c", pantsD: "#54445f", hair: "#2f2016" } };
(function () {   // gradients once, first in the page (a url(#id) takes the first element with that id)
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS + SM.DEFS + D.DEFS; document.body.insertBefore(s, document.body.firstChild); })();
// the drawings carry their own shading (approved without the automatic edge filter)
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK(line, chunk, delay, length) = 0→1 from there
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" text-anchor="middle" direction="rtl" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", bx(0, 0, sz, txt, col, txt.length * sz * .56 + 32)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .58 + 28, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), ex = lerp(px, ax, a), ey = lerp(py, ly, a), d = "M" + f(px) + " " + f(py) + " L" + f(ex) + " " + f(ey);
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/>' + SM.E(px, py, 5, 5, "#2a2016", 0, ' stroke="#fff" stroke-width="1.6"') + op(b, bx(lx, ly, sz, txt, col, w)); }
function mark(d, col, x, y, s, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G("translate(" + f(x) + " " + f(y) + ") scale(" + (s * k).toFixed(3) + ")", '<path d="' + d + '" stroke="#fff" stroke-width="17" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function xmark(x, y, s, k) { return mark("M-20 -20 L20 20 M20 -20 L-20 20", "#c3203a", x, y, s, k); }
function tick(x, y, s, k) { return mark("M-22 2 L-6 18 L24 -18", "#3b8a5a", x, y, s, k); }
function warn(x, y, s) { return Z.G("translate(" + x + " " + y + ") scale(" + s.toFixed(3) + ")", '<path d="M0 -58 L62 46 Q64 54 54 54 H-54 Q-64 54 -62 46Z" fill="#f2c230" stroke="#2a2016" stroke-width="7" stroke-linejoin="round"/><path d="M0 -58 L62 46 Q64 54 54 54 H-54 Q-64 54 -62 46Z" fill="url(#khv)"/><path d="M-7 -26 H7 L4 18 H-4Z" fill="#2a2016"/><circle cx="0" cy="34" r="7.5" fill="#2a2016"/>'); }
function qm(x, y, sz, k, t) { return op(k, T("؟", x, y + 6 * Math.sin(t * 3), sz, ORANGE, 800)); }
function mist(x, y, w, h, n, r, sd, o) { return D.vapour(x, y, w, h, n, r, sd, Object.assign({ sp: 1.8 }, o)); }
function face(col) { return SM.R(-160, -160, 960, 1110, col, 0) + SM.R(-160, -160, 960, 1110, "url(#smFace)", 0); }

// ── people: the measured movement, the hand brought onto the mouth by hand ──
function touch(o, arm, pt, k, len) { var J = PERSON.front(o).joints, a = o.arms[arm], s = o.s || 1, b = (a.rot || 0) * PI / 180, ex = (pt[0] - Math.cos(b) * len * s - J.wr[arm][0]) / s * k, ey = (pt[1] - Math.sin(b) * len * s - J.wr[arm][1]) / s * k; if (k > .3) a.front = true; a.rel = [a.rel[0] + ex, a.rel[1] + ey]; if (a.elRel) a.elRel = [a.elRel[0] + ex * .3, a.elRel[1] + ey * .3]; }
function cough(o, t) { var p = MOCAP.pose("coughFist", t, ["fist", "relaxed"]), k = sm(.55, 1.15, t) * (1 - sm(2.2, 2.6, t)), j = k * Math.max(0, Math.sin(t * 13)) * 3; p.head.nod += j * .06; var q = Object.assign({ breath: .5, face: { eyes: 1 - .8 * k, brows: "worried", mouth: k > .2 ? "o" : "frown", look: [0, .3], tired: true } }, o, p); q.y += j; var h = PERSON.front(q).joints.head; touch(q, 0, [h[0], h[1] + (o.age === "child" ? 23 : 19) * q.s], k, 15); return PERSON.front(q); }
function blink(t) { var u = (t * .31) % 1; return u > .95 ? .1 : 1; }
function br(t) { return .5 + .5 * Math.sin(t * 2.1); }
function kid(x, y, s, fit, t, o) { o = o || {}; var w = 2 * Math.sin(t * 1.3 + x); return PERSON.front({ x: x, y: y, s: s, age: "child", outfit: fit, breath: br(t + x), face: { eyes: blink(t + x * .01), brows: o.brows || "neutral", mouth: o.mouth || "smile", look: o.look || [.5, -.4] }, head: { turn: o.turn || 0, tilt: w * .6 }, arms: [{ rel: [-8, 118 + w * .4], hand: "relaxed" }, { rel: [8, 118 - w * .4], hand: "relaxed" }] }).svg; }

// ── the room of the hook: rainy window, curtains, the full airer, mould in the corner ──
var pj = D.camera({ D: 3.35 }), pf = D.camera({ D: 3.9 });
function win1(o) { return D.win(76, 74, 380, 278, o) + D.sheer(6, 46, 92, 420, 1) + D.sheer(438, 46, 86, 420, 2) + SM.R(-6, 38, 540, 12, "#8a552c", 2.2) + SM.E(534, 44, 9, 9, "#a8713f", 2.2); }
function cornerMould(k, sd) { return D.mould(452, 36, 140, 330, k, sd, function (u, v) { return Math.max(0, Math.pow(u, 1.5) * (1.15 - v * .75) - .06); }, { key: "c" + k }); }
function laundry(t, o) { o = o || {}; return D.room(pj, { back: -1.2, right: 1.24 }) + op(o.mould == null ? 1 : o.mould, cornerMould(.8, 5)) + win1({ cond: o.cond == null ? .7 : o.cond }) + mist(70, 60, 520, 380, o.vap || 12, 11, 4) + D.airer(pj, { load: D.LOAD, x: -.02, z: .1 }).svg + (o.front ? mist(80, 250, 500, 280, o.front, 14, 31, { sp: 2.4 }) : ""); }
function family(t, st, o) { o = o || {}; var p = MOCAP.pose("shrug", st, ["open", "open"]), w = o.worry || 0, d = PERSON.front(Object.assign({ x: 330, y: 590, s: 1.3, outfit: DAD, breath: br(t), face: { eyes: blink(t), brows: w > .5 ? "worried" : "raised", mouth: w > .5 ? "frown" : "smile", look: w > .5 ? [.7, -.4] : [0, 0] } }, p));
  return D.room(pf, { back: -1.2, right: 1.45 }) + op(w, D.mould(400, 40, 142, 330, .9, 9, function (u, v) { return Math.max(0, Math.pow(u, 1.4) * (1.2 - v * .7) - .05); }, { key: "fam", n: 9000 }) + D.mould(0, 40, 130, 300, .8, 15, function (u, v) { return Math.max(0, Math.pow(1 - u, 1.6) * (1.1 - v * .8) - .05); }, { key: "fam2", n: 8000 })) + D.win(120, 60, 390, 262, { cond: .7 }) + D.airer(pf, { load: D.LOAD, x: 0, z: -.25 }).svg + mist(60, 60, 520, 330, 10, 10, 4) + d.svg + kid(120, 690, .86, KID1, t, { turn: .4, look: w > .5 ? [.3, -.9] : [.7, -.4], mouth: w > .5 ? "o" : "smile", brows: w > .5 ? "worried" : "neutral" }) + kid(540, 706, .74, KID2, t + 1, { turn: -.4, look: w > .5 ? [-.2, -.9] : [-.7, -.4], mouth: w > .5 ? "o" : "grin", brows: w > .5 ? "worried" : "raised" }); }
function mouldHero(t) { var g = SM.R(-10, -10, 660, 810, "#eceadf", 0) + SM.R(-10, -10, 660, 810, "url(#smFace)", 0);
  g += D.mould(0, 0, 372, 640, 1, 8, function (u, v) { return Math.max(0, Math.min(1, 1.5 * Math.pow(u, 1.3) * (.5 + .7 * v) - .1)); }, { n: 24000, z: 1.15, key: "hero" }) + SM.P([[0, 700], [372, 566], [372, 580], [0, 716]], "#77715e", 0, ' opacity=".5"');
  g += SM.P([[-10, 710], [372, 572], [650, 694], [650, 800], [-10, 800]], "#f1efe6", 2.6) + SM.P([[-10, 710], [372, 572], [650, 694], [650, 800], [-10, 800]], "url(#smFace)", 0) + D.mould(120, 570, 300, 100, .7, 12, function (u, v) { return Math.max(0, 1 - Math.abs(u - .78) * 2.6 - v * 1.2); }, { n: 2200, key: "sill" });
  return g + SM.P([[368, -10], [520, -10], [520, 612], [368, 560]], "#fdfdfb", 2.6) + SM.P([[368, -10], [404, -10], [404, 572], [368, 560]], "#c9cfd0", 0, ' opacity=".6"') + SM.P([[470, -10], [520, -10], [520, 612], [470, 594]], "#dfe4e4", 0) + SM.P([[368, 560], [650, 655], [650, 694], [372, 578]], "#e4e8e7", 2.4) + SM.P([[520, -10], [650, -10], [650, 655], [520, 612]], "#f4f6f5", 2.4) + SM.P([[556, -10], [650, -10], [650, 610], [556, 576]], "#3a4146", 2.4) + '<clipPath id="hp"><path d="M568 -10 H650 V598 L568 566Z"/></clipPath><g clip-path="url(#hp)">' + D.outside(560, -10, 200, 620, {}) + D.cond(560, -10, 100, 620, 1, 21, { z: 1.7 }) + "</g>" + SM.R(376, 150, 16, 96, "#e9ecec", 2.2) + SM.R(376, 420, 16, 96, "#e9ecec", 2.2) + SM.L(384, 156, 384, 240, "#9aa3a8", 2) + SM.L(384, 426, 384, 510, "#9aa3a8", 2); }

// ── 4–5 · how much water is in one load? the machine stops, two litres come out ──
sc(4, flies([320, 420, 1.05], [[5, 0, -.1, 1.0, W]]), function (u, t) { var k = KK(5, 0, -.15, .7), st = KK(5, 0, -.1, .3), x = lerp(320, 180, k), y = lerp(716, 700, k), s = lerp(1.15, .96, k);
  function bt(x0, d) { var q = KK(5, 0, d, .55); return op(q * 2, D.bottle(x0, 700 + 90 * (1 - q), 390, { label: "لتر" })); }
  return op(1 - st, D.washer(x, y, s, { spin: 1, disp: "0:01" })) + op(st, D.washer(x, y, s, { disp: "0:00" })) + bt(418, .35) + bt(556, .6) + chip(487, 262, "حوالي ٢ لتر", Q.BLUE, KK(5, 0, .7)) + chip(180, 178, "العصر خلص", Q.INK, KK(5, 0, 1.05)) + qm(566, 220, 150, ease(u / .4) * (1 - k), t) + op(KK(5, 0, .8), mist(340, 20, 280, 170, 6, 13, 4)); });
// the towel, and what is happening between its threads
sc([5, 1], flies([170, 330, 1.42], [[5, 1, .25, 1.2, W]]), function (u, t) { var z = KK(5, 1, .1, .7), v = KK(5, 2, -.1, .6), id = "tw";
  return D.cloth([[20, 40], [250, 40], [262, 700], [6, 700]], "#8a4a63", { seed: 4, folds: 4, pat: "border", pc: "#d9a9ba", drip: 1, dripLen: 60 }) + SM.L(-20, 38, 280, 38, "#2a2016", 15) + SM.L(-20, 38, 280, 38, "#dfe3e4", 11) + SM.L(-20, 35, 280, 35, "#fff", 3) + op(z, '<path d="M150 330 L262 250 M150 330 L300 520" stroke="#2a2016" stroke-width="2.4"/>' + SM.E(150, 330, 13, 13, "none", 3)) +
    G("translate(" + f(lerp(150, 0, z)) + " " + f(lerp(330, 0, z)) + ") scale(" + Math.max(.01, z).toFixed(3) + ")", SM.lens(436, 400, 192, D.weave(240, 200, 400, 400, 86, "#9c5570", "#7d3f58", 3) + [[330, 330], [420, 300], [510, 350], [365, 430], [455, 455], [540, 470], [390, 530], [480, 545], [300, 440]].map(function (q, i) { var up = (t * .28 + Z.rnd(i * 5)) % 1; return op(1 - sm(.3, .7, up), D.drop(q[0], q[1], (13 + 6 * Z.rnd(i)) * (1 - .45 * sm(.2, .7, up)), .35)) + op(sm(.45, .7, up) * (1 - sm(.88, 1, up)), D.ghost(q[0], q[1] - 130 * sm(.45, 1, up), 15)); }).join(""))) +
    op(z, mist(260, 20, 340, 260, 9, 14, 9, { sp: 2.4 })) + chip(470, 660, "ألياف القماش", Q.BR, KK(5, 1, .75)) + chip(520, 60, "بخار", Q.BLUE, v / 1, 28); });
// ── 6–7 · can the air take it? all of it holds half a litre ──
sc(6, flies([322, 280, 1.24], [[7, 1, -.2, 1.0, W]]), function (u, t) { function b(x, h, l, q) { return op(q * 2, D.bottle(x, 770 + 60 * (1 - q), h, { label: l })); }
  return D.cutroom(322, 300, 82, {}).svg + mist(170, 130, 300, 290, 16, 11, 3, { sp: 2 }) + qm(508, 118, 110, ease(u / .4) * (1 - KK(7, 0, -.1, .2)), t) + xmark(512, 100, 1.6, KK(7, 0, 0, .35)) + b(150, 175, "½", KK(7, 1, .1, .5)) + chip(150, 568, "هوا الأوضة يشيل", Q.TEAL, KK(7, 1, .3)) + b(438, 220, "١", KK(7, 1, .85, .5)) + b(514, 220, "١", KK(7, 1, 1.0, .5)) + chip(500, 530, "الغسيل بيطلّع", Q.RED, KK(7, 1, 1.1)); });
// ── 8 · like a sponge: full, then it drips ──
sc(8, flies([320, 400, 1.02], [[8, 1, .1, 1.3, [320, 500, 1.12]]]), function (u, t) { var k = Math.round(40 * lerp(.2, 1, sm(.05, 1.25, u))) / 40, w = KK(8, 1, .35, .9), g = "", i;
  for (i = 0; i < 6; i++) { var v = (t * .85 + i / 6) % 1, x = 190 + (i * 97) % 300; g += op(Math.min(1, v * 6) * (1 - sm(.9, 1, v)) * (1 - .8 * w), D.drop(x, lerp(60, 330 + (x - 190) * .12, v * v), 13, 1.1)); }
  return op(w, '<ellipse cx="330" cy="748" rx="' + f(80 + 170 * w) + '" ry="' + f(10 + 14 * w) + '" fill="#9ccbe6" stroke="#1f4b6b" stroke-width="2.4"/><ellipse cx="300" cy="743" rx="' + f(50 + 90 * w) + '" ry="' + f(4 + 5 * w) + '" fill="#fff" opacity=".5"/>') + D.sponge(40, 330, 2.1, k, w > 0 ? { drip: 1, floor: 196 } : {}) + g + chip(120, 250, "لسه فيها مكان", Q.TEAL, KK(8, 0, .1) * (1 - KK(8, 1, -.2, .2))) + chip(520, 330, "شبعت", Q.RED, KK(8, 1, .1), 28); });
// ── 9–11 · the link in the bio over the laundry; back: where does the extra water go? to the window ──
sc(9, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(laundry(t), u, { phase: "in" }); });
sc(10, flies(W, [[10, 1, -.1, 1.2, [320, 330, 1.18]], [11, 0, .5, 1.3, [268, 212, 1.75]]]), function (u, t) { return LINKHOOK.frame(laundry(t, { front: 7, vap: 14 }) + qm(300, 340, 170, KK(10, 1, .1) * (1 - KK(11, 0, -.1, .3)), t) + op(KK(11, 0, .2, .8), SM.R(91, 89, 350, 248, "#4aa0dc", 0, ' opacity="' + f(.16 + .07 * Math.sin(t * 4)) + '"')) + chip(268, 372, "إزاز الشباك", Q.BLUE, KK(11, 1, 0)), u, { phase: "out" }); });
sc([11, 2], flies([345, 393, 1.06], [[11, 2, .15, 1.0, [430, 330, 1.3]]]), function (u, t) { var c = D.camera({ D: 3.3, cx: 250 });
  return D.room(c, { back: -1.2, right: 1.1, left: -2 }) + D.mould(290, 30, 202, 560, 1, 31, function (u, v) { return Math.max(0, Math.min(1, Math.pow(u, 1.7) * (.55 + Math.abs(v - .45) * 1.3) - .04)); }, { n: 20000, key: "wr" }) + D.mould(493, 20, 110, 590, .85, 37, function (u, v) { return Math.max(0, Math.pow(1 - u, 1.8) * (.5 + v * .5) - .04); }, { n: 11000, key: "wr2" }) + D.wardrobe(74, 640, 284, 520) + D.arrow([[650 + 6 * Math.sin(t * 5), 210], [584, 214], [516, 220]], 20, "#5f9fce") + D.arrow([[650 + 6 * Math.sin(t * 5 + 1), 430], [584, 434], [516, 440]], 20, "#5f9fce") + mist(372, 250, 130, 330, 7, 12, 6, { sp: 2.2 }) + chip(530, 150, "حيطة ساقعة", Q.BLUE, KK(11, 2, .2)); });
// ── 12 · vapour touches the cold pane and is water again; the bottle from the fridge ──
function paneCut(t) { var g = SM.R(-10, -10, 310, 810, "#5f7f98", 0) + D.outside(-10, -10, 310, 810, {}) + SM.R(-10, -10, 310, 810, "url(#smCold)", 0) + SM.R(340, -10, 310, 810, "#f0dfc0", 0) + SM.R(340, -10, 310, 810, "url(#smWarm)", 0, ' opacity=".5"');
  g += SM.R(296, -10, 48, 640, "#bfe0ef", 2.8, ' fill-opacity=".85"') + SM.R(303, -10, 7, 640, "#fff", 0, ' opacity=".75"') + SM.R(331, -10, 4, 640, "#4a7f9f", 0, ' opacity=".5"') + D.bevel(262, 620, 116, 70, 12) + SM.R(286, 612, 68, 14, "#2f3336", 2) + SM.P([[200, 690], [470, 690], [492, 716], [180, 716]], "#e6e7de", 2.4) + SM.R(180, 716, 312, 90, "#b9bcae", 2.4) + SM.R(196, 730, 280, 60, "url(#smBrick)", 0, ' opacity=".6"');
  for (var i = 0; i < 22; i++) { var y = 30 + i * 27 + Z.rnd(i) * 8, gr = .35 + .65 * sm(0, 1, clamp(T_(12, 0) / 1.9 - Z.rnd(i * 7) * .5)), r = (6 + Z.rnd(i * 3) * 9) * gr; g += '<path d="M344 ' + f(y - r) + " Q" + f(344 + r * 1.5) + " " + f(y - r * .2) + " " + f(344 + r * 1.1) + " " + f(y + r * .6) + " Q" + f(344 + r * .6) + " " + f(y + r * 1.2) + " 344 " + f(y + r) + 'Z" fill="url(#ldDrop)" stroke="#1f4b6b" stroke-width="1.8"/>' + SM.E(344 + r * .55, y - r * .1, r * .2, r * .3, "#fff", 0, ' opacity=".9"'); }
  g += D.drop(353, 60 + (t * 260) % 550, 9, 1.1) + D.drop(352, 60 + (t * 200 + 240) % 550, 7, 1.1);
  for (i = 0; i < 12; i++) { var u = (i / 12 + t * .34) % 1; g += D.ghost(640 - u * 272, 80 + Z.rnd(i * 5) * 480 + 20 * Math.sin(u * 5 + i), 16, Math.min(1, u * 6) * (1 - sm(.88, 1, u))); } return g; }
sc(12, flies([320, 393, 1.04], [[12, 0, .5, 1.3, [360, 380, 1.42]]]), function (u, t) { return paneCut(t) + SM.thermo(196, 262, 1, .16 + .01 * Math.sin(t * 3), "#2f76a8") + SM.thermo(530, 262, 1, .66 + .01 * Math.sin(t * 3), "#c3203a") + chip(204, 350, "ساقع", Q.BLUE, KK(12, 0, .1)) + chip(526, 350, "دافي", Q.OR, KK(12, 0, .25)) + lab(360, 470, 480, 560, "رجع مية", Q.BLUE, KK(12, 1, 0, .4), 26); });
sc([12, 2], flies([320, 393, 1.03], [[12, 2, .2, 1.1, [350, 370, 1.18]]]), function (u, t) { var g = SM.R(-10, 600, 660, 200, "#c58a52", 2.6) + D.grain(0, 604, 640, 180, 3, "#7a4a22") + SM.R(-10, 600, 660, 12, "#e0b07c", 0, ' opacity=".7"');
  g += '<ellipse cx="320" cy="700" rx="' + f(120 + 40 * ease(u / 1.3)) + '" ry="20" fill="#a9d8f2" stroke="#1f4b6b" stroke-width="2" opacity=".85"/>' + D.bottle(320, 704, 650, { sweat: 1 }); for (var i = 0; i < 10; i++) { var v = (i / 10 + t * .4) % 1, s = i % 2 ? 1 : -1; g += D.ghost(320 + s * (300 - v * 195), 150 + i * 46, 15, Math.min(1, v * 5) * (1 - sm(.85, 1, v))); } [0, 1, 2].forEach(function (i) { g += D.drop(262 + i * 56, 210 + (t * 190 + i * 170) % 460, 8, 1.1); });
  return g + lab(396, 430, 506, 290, "مية من الهوا", Q.BLUE, KK(12, 2, .3, .5)); });
// ── 13 · a wall that stays wet for a day or two: the first spots, and the threads under them ──
sc(13, flies([140, 210, 1.5], [[13, 0, .35, 1.2, [320, 300, 1.03]], [13, 1, -.35, 1.1, [320, 420, 1.03]]]), function (u, t) { var g = "", k = [["النهارده", 0, .05], ["بعد يوم", .13, .75], ["بعد يومين", .4, 1.5]];
  k.forEach(function (q, i) { var x = 24 + i * 202, a = ease((u - q[2]) / .4); g += op(a, G("translate(0 " + f(24 * (1 - a)) + ")", '<clipPath id="wl' + i + '"><rect x="' + x + '" y="40" width="188" height="300"/></clipPath><g clip-path="url(#wl' + i + ')">' + SM.R(x, 40, 188, 300, "#e9e7da", 0) + SM.R(x, 40, 188, 300, "#7ea3b8", 0, ' opacity=".28"') + D.cond(x, 40, 188, 300, .5, 5 + i, { z: 1.2 }) + (q[1] ? op(ease((u - q[2] - .2) / .8), D.mould(x, 40, 188, 300, q[1], 41, function (u, v) { return Math.max(0, .95 - Math.hypot(u - .5, v - .55) * 1.9); }, { n: 6000, key: "d" + i })) : "") + "</g>" + SM.R(x, 40, 188, 300, "none", 3) + chip(x + 94, 370, q[0], i === 2 ? Q.RED : i ? Q.OR : Q.TEAL))); });
  var l = KK(13, 1, -.3, .5), h = clamp(T_(13, 1) / 1.15 + .12); return g + op(l, '<path d="M510 394 L446 454" stroke="#2a2016" stroke-width="2.4"/>' + SM.lens(320, 590, 186, SM.R(130, 400, 380, 400, "#dcd7c2", 0) + SM.R(130, 400, 380, 400, "#7ea3b8", 0, ' opacity=".3"') + D.hyphae(180, 680, 1.15, h, 7) + D.hyphae(330, 720, .8, h, 13) + [[250, 480], [400, 520], [330, 720], [200, 560], [450, 640]].map(function (q, i) { return D.drop(q[0], q[1] + 4 * Math.sin(t * 2 + i), 9, .3); }).join(""))); });
// ── 14 · spores, and the man who breathes them ──
sc(14, flies([210, 270, 1.5], [[14, 0, 1.3, 1.5, W], [14, 1, -.2, 1.1, [420, 500, 1.36]]]), function (u, t) { var p = MOCAP.pose("deepBreath", Math.max(0, u - .4) % 4, ["relaxed", "relaxed"]), m = PERSON.front(Object.assign({ x: 452, y: 880, s: 2.1, outfit: DAD, breath: br(t), face: { eyes: blink(t), brows: "worried", mouth: "neutral", look: [-.8, -.3] } }, p)), h = m.joints.head;
  return face("#dfe3d4") + D.asper(60, 500, .82, { len: 420, ph: 2 }) + D.asper(196, 372, 1.25, { len: 460 }) + D.spores([[190, 230], [290, 150], [400, 230], [h[0] - 30, h[1] + 58]], 24, 7, 3, { sp: .16, spread: 26 }) + m.svg + D.spores([[330, 160], [420, 280], [h[0] - 4, h[1] + 40]], 8, 6, 9, { spread: 10, sp: .3 }) + lab(236, 246, 400, 96, "أبواغ", Q.TEAL, KK(14, 0, 1.75, .5), 28); });
// ── 15 · most people cope; a child with asthma may not ──
sc(15, flies([330, 420, 1.06], []), function (u, t) { var d = PERSON.front({ x: 250, y: 640, s: 1.62, outfit: DAD, breath: br(t), face: { eyes: blink(t), brows: "neutral", mouth: "smile", look: [.2, 0] }, arms: [{ rel: [-10, 128 + Math.sin(t)], hand: "relaxed" }, { rel: [10, 128 - Math.sin(t)], hand: "relaxed" }] });
  return face("#dfe3d4") + d.svg + kid(470, 760, 1.12, KID2, t, { turn: -.2, mouth: "grin", look: [-.3, 0] }) + D.spores([[-20, 120], [180, 200], [420, 160], [680, 260]], 18, 7, 5, { sp: .14, spread: 60 }) + D.spores([[660, 420], [420, 380], [200, 460], [-30, 400]], 12, 6, 15, { sp: .14, spread: 60 }) + tick(400, 130, 2, KK(15, 0, .55, .4)); });
sc([15, 1], flies([240, 470, 1.35], [[15, 1, .55, 1.3, W]]), function (u, t) { var m = cough({ x: 196, y: 800, s: 1.75, age: "child", outfit: KID1 }, u < 2.45 ? u + .3 : .5 + (u - 2.45)), a = KK(15, 1, .8, .6), b = KK(15, 2, 0, .5), q = 1 + .018 * Math.sin(t * 7);
  return face("#e6dcc6") + D.spores([[660, 40], [420, 130], [300, 280], [m.joints.head[0] + 16, m.joints.head[1] + 40]], 18, 8, 5, { sp: .16 }) + m.svg + op(a, G("translate(498 290) scale(" + q.toFixed(4) + ")", SM.lungs(0, 0, .68, { sore: 1 }))) + lab(474, 268, 490, 478, "الشُعب بتضيق", Q.RED, KK(15, 1, 1.1, .5)) + op(b * 2, SM.inhaler(520, 680 + 60 * (1 - b), .72, -6 + 2 * Math.sin(t * 2))) + chip(390, 744, "بخاخة الربو", Q.BLUE, KK(15, 2, .3)); });
// ── 16–17 · the smell: he sniffs the towel; bacteria, more of them the longer it stays wet ──
sc(16, flies([330, 400, 1.12], [[17, 0, .1, 1.2, [440, 480, 1.3]]]), function (u, t) { var ct = .42 + u * 1.05, p = MOCAP.pose("sniffCloth", ct, ["fist", "relaxed"]), off = sm(1.3, 1.9, ct), m = PERSON.side(Object.assign({ x: 190, y: 640, s: 1.72, dir: 1, outfit: DAD, breath: .4, face: { eyes: off > .5 ? .5 : .15, brows: "worried", mouth: "frown" }, head: { tilt: 8 } }, p)), J = m.joints, w = J.wr || J.wrist; if (Array.isArray(w[0])) w = w[0];
  var v = Math.min(.9, Math.max(.1, (w[1] - 74) / 546)), L = KK(17, 0, .1, .5);
  return face("#d6d9ca") + SM.L(-10, 74, 650, 70, "#2a2016", 6) + SM.L(-10, 74, 650, 70, "#eee", 3) + D.cloth([[-70, 74], [90, 74], [84, 420], [-76, 420]], "#f1eee4", { kind: "tee", seed: 3, folds: 4 }) + D.cloth([[372, 74], [610, 74], [604, 620], [366, 620]], "#6f9a4a", { seed: 6, folds: 5, pat: "border", pc: "#d8e6b8", pull: [0, v, w[0] - 366, 0, .035] }) + [410, 570].map(function (x) { return SM.R(x - 6, 56, 12, 44, "#d9a24a", 2) + SM.R(x - 6, 70, 12, 5, "#8a5a1c", 0); }).join("") + m.svg +
    [0, 1, 2].map(function (i) { var q = (t * .5 + i / 3) % 1; return op(Math.min(1, q * 4) * (1 - q), '<path d="M' + (470 + i * 40) + " " + f(300 - q * 80) + ' q14 -16 0 -32 q-14 -16 0 -32" stroke="#8a9a3a" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>'); }).join("") + chip(500, 700, "كمكمة", Q.OR, KK(16, 0, .3) * (1 - L), 28) + op(L, G("translate(" + f(lerp(440, 0, L)) + " " + f(lerp(420, 0, L)) + ") scale(" + Math.max(.01, L).toFixed(3) + ")", SM.lens(500, 530, 128, G("translate(330 360) scale(.62)", D.bugs(0, 0, 540, 540, 22, 3))))); });
sc([17, 1], flies([310, 380, 1.02], [[17, 1, .4, 1.4, [300, 392, 1.1]]]), function (u, t) { var n = Math.round(lerp(10, 46, clamp(u / 1.8))); return SM.magnifier(300, 340, 262, D.bugs(30, 70, 540, 540, n, 3) + [[150, 230], [420, 180], [380, 470], [210, 500]].map(function (q, i) { return D.drop(q[0], q[1] + 5 * Math.sin(t * 2 + i), 16, .3); }).join("")) + chip(300, 690, "بكتيريا على ألياف القطن", Q.OR, KK(17, 1, .1)); }, "in");
// ── 18–19 · if you have to dry indoors: spin twice, an empty room, space between the clothes ──
sc(18, flies([330, 430, 1.12], []), function (u, t) { return family(t, .7 + u * .9, {}) + qm(560, 200, 140, ease(u / .4), t); });
sc(19, flies([320, 400, 1.06], []), function (u, t) { return D.washer(320, 716, 1.5, { spin: 1, disp: "\u202a×٢\u202c" }) + chip(320, 752, "عصرة زيادة = مية أقل في الأوضة", Q.TEAL, KK(19, 0, .3), 22); });
sc([19, 1], flies(W, [[19, 2, -.2, 1.0, [262, 440, 1.36]]]), function (u, t) { var a = D.airer(pj, { load: D.LOADF, x: 0, z: .1, yaw: -34 }), g = D.room(pj, { back: -1.2, right: 1.24 }) + win1({}) + a.svg; [[-5, -2], [-2, 1], [1, 4]].forEach(function (q, i) { var k = KK(19, 2, .1 + i * .22, .4); if (k <= 0) return; var p = a.rod(q[0], 1), r = a.rod(q[1], 1), y = Math.min(p[1], r[1]) - 34, x1 = lerp(p[0], r[0], k), b = 11 + 1.5 * Math.sin(t * 5 + i); g += SM.L(p[0], y, x1, y, "#fff", 8) + SM.L(p[0], y, x1, y, Q.TEAL, 4.4) + SM.L(p[0], y - b, p[0], y + b, Q.TEAL, 4.4) + SM.L(x1, y - b, x1, y + b, Q.TEAL, 4.4); });
  return g + mist(90, 80, 460, 340, 8, 11, 4) + chip(132, 758, "محدش بينام هنا", Q.INK, KK(19, 1, .3) * (1 - KK(19, 2, -.2, .3))); });
// ── 20 · door shut, window ajar, fan on the clothes ──
sc(20, flies([212, 380, 1.5], [[20, 1, -.2, 1.0, [350, 270, 1.5]], [20, 2, -.2, 1.1, W]]), function (u, t) { var c = D.camera({ D: 4.6, hy: 320 }), o = KK(20, 1, 0, .8), fn = KK(20, 2, .25, .1), g = D.room(c, { back: -1.3, right: 1.75, left: -1.9, front: 2.4 });
  g += D.door(30, 526, 128, 300) + D.win(232, 140, 236, 224, { open: o > 0 ? .06 + .49 * o : 0, b: 11 }) + D.airer(c, { load: D.LOADF, x: -.12, z: -.1 }).svg + D.fan(536, 752, 1.02, { off: fn < 1 });
  if (fn >= 1) for (var i = 0; i < 3; i++) { var a = (t * 1.6 + i * .33) % 1, x = 60 * a, q = [[436 - x, 392 + i * 42], [390 - x, 384 + i * 42 + 6 * Math.sin(t * 6 + i)], [342 - x, 392 + i * 42]]; g += op(Math.min(1, a * 4) * Math.min(1, (1 - a) * 4), Z.line(q, "#fff", 8, ' opacity=".85"') + Z.line(q, "#5f9fce", 4)); }
  g += op(KK(20, 2, .7, .4), D.arrow([[330, 420], [350, 320], [404, 236]], 17, "#a9d8f2", .95)); for (i = 0; i < 6; i++) { var v = (i / 6 + t * .4) % 1; g += op(o, D.ghost(290 + 120 * v + 14 * Math.sin(i + v * 4), 440 - v * 220, 11, Math.min(1, v * 5) * Math.min(1, (1 - v) * 4))); }
  return g + tick(94, 196, 1.2, KK(20, 0, .45)) + tick(350, 116, 1.2, KK(20, 1, .5)) + tick(602, 306, 1.2, KK(20, 2, .5)) + chip(190, 742, "المية تخرج بره", Q.BLUE, KK(20, 2, .8)); });
// ── 21 · the myth: an open window in the rain lets the damp in. No. ──
sc(21, flies([320, 393, 1.02], [[21, 0, 1.0, 1.4, [325, 480, 1.16]], [21, 2, -.1, .8, W]]), function (u, t) { var o = .12 + .68 * sm(.2, 1.5, u), no = KK(21, 2, 0, .3), g = face("#d9dccb") + D.win(70, 80, 500, 520, { open: o, b: 20 }), i;
  for (i = 0; i < 9; i++) { var v = (i / 9 + t * .3) % 1; g += op((1 - no) * KK(21, 0, .9, .5), D.ghost(lerp(400, 250 + 34 * i, v), lerp(260 + (i * 53) % 160, 690, v), 14 + 10 * v, Math.min(1, v * 5) * Math.min(1, (1 - v) * 4))); }
  return g + chip(180, 690, "رطوبة؟", Q.BLUE, KK(21, 1, 0), 32) + xmark(286, 686, 2, KK(21, 2, .03, .35)) + op(no, D.arrow([[430, 330], [446, 480], [380, 640]], 30, "#5f9fce", .95)) + chip(440, 716, "هوا ساقع بس", Q.INK, KK(21, 2, .15)); });
// ── 22 · cold air: a small sponge nearly full; it warms up, grows and is thirsty; it drinks from the clothes ──
sc(22, flies([320, 225, 1.2], [[22, 1, -.15, 1.1, [320, 570, 1.2]]]), function (u, t) { var q = KK(22, 1, .1, 1.0), k = Math.round(40 * lerp(.9, .47, q)) / 40, s = lerp(1.0, 1.67, q), cx = 335, sy = lerp(520, 484, q);
  return SM.R(-160, -200, 960, 592, "#c3d9e6", 0) + SM.R(-160, 392, 960, 600, "#f2dcb4", 0) + SM.R(-160, -200, 960, 1190, "url(#smFace)", 0) + D.rain(0, -120, 640, 500, 80, 7) + '<path d="M-10 392 H650" stroke="#2a2016" stroke-width="2" stroke-dasharray="9 7"/>' + D.sponge(150, 130 + 4 * Math.sin(t * 1.8), 1.36, .9) + SM.thermo(92, 280, .95, .2 + .01 * Math.sin(t * 3), "#2f76a8") + chip(320, 66, "بره ١٠ درجات: سفنجة صغيرة", Q.BLUE, KK(22, 0, .15)) + chip(330, 348, "رطوبة ٩٠٪", Q.BLUE, KK(22, 0, .9)) +
    D.arrow([[556, 262], [574, 390], [560, 500]], 22, lerp(0, 1, q) > .5 ? "#e8964e" : "#5f9fce", KK(22, 1, -.1, .3)) + op(KK(22, 1, -.2, .3), D.sponge(cx - 131 * s, sy + 5 * Math.sin(t * 1.8), s, k)) + SM.thermo(92, 660, .95, lerp(.2, .62, q), "#c3203a") + chip(320, 440, "جوه ٢٠ درجة: كبرت", Q.OR, KK(22, 1, .5)) + chip(320, 752, "رطوبة ٤٧٪ بس", Q.OR, KK(22, 1, .8)); });
sc([22, 2], flies([320, 393, 1.04], [[22, 2, .1, 1.3, [320, 300, 1.16]]]), function (u, t) { var k = Math.round(40 * lerp(.47, .8, clamp(u / 1.5))) / 40, g = D.room(pj, { back: -1.2, right: 1.24 }) + D.win(170, 90, 300, 200, { open: .5, b: 13 }) + D.airer(pj, { load: D.LOADF, x: 0, z: .1, yaw: -34 }).svg, i;
  for (i = 0; i < 14; i++) { var v = (i / 14 + t * .55) % 1, x0 = 110 + (i * 137) % 440; g += D.ghost(lerp(x0, 320 + (x0 - 320) * .35, v), lerp(520 - (i * 47) % 90, 190, v), 14, Math.min(1, v * 5) * (1 - sm(.85, 1, v))); }
  return g + D.sponge(138, 60 + 5 * Math.sin(t * 2), 1.4, k) + chip(320, 300, "بيشرب بخار الهدوم", Q.TEAL, KK(22, 2, .25)); });
// ── 23 · in short ──
sc(23, flies(W, []), function (u, t) { function cell(x, y, inner, txt, q, i) { var k = pop(q); if (k <= 0) return ""; var id = "rc" + i; return G("translate(" + (x + 144) + " " + (y + 160) + ") scale(" + k.toFixed(3) + ") translate(" + -(x + 144) + " " + -(y + 160) + ")", G("translate(" + x + " " + y + ")", '<clipPath id="' + id + '"><rect width="288" height="300"/></clipPath><g clip-path="url(#' + id + ')">' + SM.R(0, 0, 288, 300, "#f4ecd9", 0) + inner + "</g>" + SM.R(0, 0, 288, 300, "none", 3)) + chip(x + 144, y + 326, txt, Q.TEAL)) + tick(x + 262, y + 22, .9, clamp(q * 1.2 - .5)); }
  function q(s) { return (t - s) / .5; } var o = sm(74.9, 75.6, t), v = t * 60 % 60;
  return op(1 - KK(23, 1, -.1, .3), T("يعني من الآخر", 320, 380 + 5 * Math.sin(t * 4), 56, INK, 800)) + cell(24, 24, D.washer(144, 288, .6, { spin: 1, disp: "\u202a×٢\u202c" }), "عصرة زيادة", q(73.05), 0) + cell(328, 24, D.door(84, 292, 120, 256), "باب مقفول", q(73.96), 1) + cell(24, 400, D.win(34, 44, 220, 200, { open: .06 + .5 * o, b: 11 }), "شباك موارب", q(74.84), 2) + cell(328, 400, D.outside(0, 0, 288, 300, {}) + SM.R(-4, 150, 296, 160, "url(#ldWall)", 2.4) + D.arrow([[144, 290], [150, 190], [144, 70]], 30, "#a9d8f2") + [0, 1, 2, 3, 4, 5].map(function (i) { var w = (t * .7 + i / 6) % 1; return D.ghost(70 + (i * 71) % 170, 290 - w * 250, 14, Math.min(1, w * 5) * Math.min(1, (1 - w) * 4)); }).join(""), "المية بره البيت", q(75.85), 3); });
// ── 24 · Glasgow: laundry alone can be a third of a home's moisture ──
sc(24, flies([320, 393, 1.02], [[24, 1, -.3, 1.4, [322, 540, 1.4]], [24, 3, -.1, 1.0, [322, 480, 1.16]]]), function (u, t) { var o = KK(24, 1, 0, .7), th = KK(24, 2, 0, .4), P0 = [];
  function inside(x, y, w, h) { return D.airer(D.camera({ F: 160, D: 3, cx: x + 88, hy: y + 16, H: 1.12 }), { load: D.LOAD.map(function (g) { return Object.assign({}, g, { drip: 0 }); }), x: 0, z: .3 }).svg + mist(x + 20, y + 4, 150, 60, 5, 5, 3) + [0, 1, 2].map(function (i) { var X = x + 236 + i * 58, s = 22 * (i ? 1 : 1 + .1 * th * Math.sin(t * 5)); P0[i] = [X, y + 66]; return op(KK(24, 1, .5 + i * .2, .35), D.drop(X, y + 66, s, .9) + (i ? op(th * .72, D.drop(X, y + 66, s, .9).replace(/url\(#ldDrop\)/, "#c9c4b4")) : "")); }).join(""); }
  return SM.R(-10, -10, 660, 810, "#aebcc4", 0) + SM.R(-10, -10, 660, 810, "url(#ldRain)", 0, ' opacity=".5"') + SM.R(-10, 700, 660, 400, "#5d6366", 2.4) + (o < 1 ? D.tenement(110, 704, {}) : "") + op(o, D.tenement(110, 704, { flat: 1, inside: inside })) + D.rain(0, 0, 640, 700, 150, 3) + lab(356, 548, 410, 660, "التلت من الغسيل", Q.BLUE, KK(24, 2, .25, .5), 26) + chip(190, 470, "الأوضة مقفولة", Q.RED, KK(24, 3, .05), 22); });
hud(24, 25, function (u) { return '<g data-flat="1">' + chip(146, 752, "جلاسجو، اسكتلندا", Q.INK, (u - .5) / .4) + "</g>"; });

// ── the hook card, the bumper, the summary picture ──
function icam(c, s) { return G("translate(304 330) scale(" + (.95 * c[2]).toFixed(4) + ") translate(" + f(-c[0]) + " " + f(-c[1]) + ")", s); }
function ipath(t, a, ks) { var c = a; ks.forEach(function (q) { var k = ease((t - q[0]) / q[1]), b = q[2]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }
SCENE.intro = function (svg, t, li) { window.__t = t; var hk = document.querySelector("#intro .hook"); if (hk) hk.style.fontSize = t >= LN[2].start - .05 ? "14.5px" : "";   // the long third line stays above the rule
  var A = 1.4, B = 3.84, C2 = LN[2].start - .1, s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">', H = [320, 420, 1];
  var fA = ease((t - A + .12) / .35), fB = ease((t - B) / .22), fC = ease((t - C2) / .35);
  if (fA < 1) s += icam(ipath(t, H, [[.1, 1.7, [330, 500, 1.22]]]), laundry(t, { front: 4 }));
  if (fA > 0 && fB < 1) s += op(fA, icam(ipath(t, [325, 430, 1.04], [[2.35, 1.4, [330, 470, 1.3]]]), family(t, Math.min(2.6, .55 + (t - A) * .9), { worry: ease((t - 2.75) / .5) })));
  if (fB > 0 && fC < 1) s += op(fB, icam(ipath(t, [300, 420, 1.35], [[B, .9, [310, 400, 1.02]]]), mouldHero(t)) + warn(498, 112, 1.25 * pop((t - B - .05) / .4) * (1 + .05 * Math.sin(t * 9))));
  if (fC > 0) { var g = ease((t - 6.8) / 1.0); s += op(fC, icam(ipath(t, [300, 540, 1.3], [[5.2, 1.3, H], [6.65, 1.5, [500, 235, 2.05]]]), laundry(t, { front: 12, vap: 16, mould: 0 }) + op(.25 + g * .75, cornerMould(.8, 5)) + op(g, D.sheer(438, 46, 86, 420, 2)))) + (t > 7.1 ? G("translate(120 90)", chip(0, 0, "عفن", Q.RED, (t - 7.1) / .35, 40)) : ""); }
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return D.airer(D.camera({ F: 222, D: 3.35, cx: 91, hy: 58, H: 1.25 }), { load: D.LOAD, x: -.02, z: .1 }).svg + mist(50, 44, 84, 56, 6, 5, 3, { sp: 3 }); };
SCENE.outro = function (svg, u, t) { window.__t = t; var c = D.camera({ F: 430, D: 3.35, cx: 362, hy: 84, H: 1.25 });
  return SM.R(0, 0, 600, 280, "#e4e5d8", 0) + SM.R(0, 236, 600, 50, "#cbb891", 2) + D.door(26, 240, 96, 212) + D.win(146, 12, 170, 108, { open: .5, b: 8 }) + D.airer(c, { load: D.LOADF, x: 0, z: .1, yaw: -30 }).svg + D.fan(542, 268, .5, {}) + mist(230, 20, 190, 110, 6, 8, 4, { sp: 2 }) + callout("1", 74, 62, ease(u / .3)) + callout("2", 396, 92, ease(u / .3 - .5)) + callout("3", 172, 36, ease(u / .3 - 1)) + callout("4", 542, 52, ease(u / .3 - 1.5)); };
