window.CHUNKS = [[0.0, 0.3659, 0.6341], [0.0, 0.3636], [0.0, 0.4], [0.0, 0.4194], [0.0, 0.4545, 0.8182], [0.0, 0.22, 0.48], [0.0, 0.3846, 0.7115], [0.0, 0.3, 0.625], [0.0, 0.4884, 0.7674], [0.0, 0.4419, 0.8605], [0.0, 0.3333, 0.5556], [0.0, 0.2308, 0.5577, 0.75], [0.0, 0.4, 0.6667], [0.0, 0.4138], [0.0, 0.3273, 0.7636], [0.0], [0.0, 0.4043, 0.766], [0.0, 0.3833, 0.7], [0.0, 0.2667, 0.6], [0.0, 0.3333, 0.619], [0.0, 0.2923, 0.4615, 0.7077, 0.8154], [0.0, 0.3171, 0.5488, 0.7195], [0.0, 0.3333, 0.6, 0.8667], [0.0, 0.1923, 0.4744, 0.7308], [0.0, 0.274, 0.6027, 0.7808], [0.0], [0.0, 0.6304]];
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

// ── «ليه بنستنى ست شهور قبل الأكل؟» — shots. Drawings in draw.js (BF.*): the sitting baby traced from a real photo, the
// mouth-and-throat cut, the belly cut; the pregnant cut-away comes from «الولادة» (BR.pregCut, ../../birth/sketch/draw.js).
// Camera: the «طب إزاي؟» move — still on one drawing, then an eased fly onto the part being talked about.
var WIDE = [320, 393, 1];
function B(o, x, y, s) { return G('translate(' + f(x == null ? 24 : x) + ' ' + f(y == null ? 30 : y) + ') scale(' + f(s || 1.3) + ')', BF.baby(o)); }
function BP(x, y, ox, oy, s) { s = s || 1.3; return [(ox == null ? 24 : ox) + x * s, (oy == null ? 30 : oy) + y * s]; }   // a point on the baby photo → panel
function M(o, x, y, s) { return G('translate(' + f(x == null ? 20 : x) + ' ' + f(y == null ? 120 : y) + ') scale(' + f(s || 1.45) + ')', BF.mouthCut(o)); }
function MP(x, y) { return [20 + x * 1.45, 120 + y * 1.45]; }
function big(text, x, y, sz, col, k) { return appear(k == null ? 1 : k, T(text, x, y, sz || 30, col || INK, 800)); }
function ask(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<circle r="40" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2.4"/>' + T("؟", 0, 20, 56, ORANGE, 800)); }

// 4 · in the first six months milk alone is enough: the baby, the calendar, the milk drop
function milkScene(u, kc, kd, kk) {
  return paper() + B({ look: [.5, 0] }, -20, 150, 1.0) + G('translate(470 170)', appear(kc, BF.calendar(0, 0, .9, "6", "شهور"))) +
    G('translate(470 470) scale(.95)', appear(kd, BF.milkDrop({}))) + label(470, 520, 540, 690, "اللبن", BLUE, kd, 26) + check(470, 470, 1.4, kk, OLIVE);
}
shot(4, still(320, 393, 1), function (u, d, t) { return milkScene(u, at(u, .2, .4), 0, 0); });
shot([4, 1], still(320, 393, 1), function (u, d, t) { return milkScene(u, 1, at(u, 0, .5), 0); });
shot([4, 2], still(320, 393, 1), function (u, d, t) { return milkScene(u, 1, 1, at(u, .1, .5)); });
// 5 · it has the water, the energy, everything — fly into the drop
var DROP = [470, 470, 1.9];
shot(5, fly(WIDE, DROP, 1.4), function (u, d, t) {
  return paper() + B({}, -20, 150, 1.0) + G('translate(470 470) scale(.95)', BF.milkDrop({ water: at(u, .6, 1.4) })) + label(410, 520, 330, 600, "مية", BLUE, at(u, 1.4, .4), 18);
});
shot([5, 1], still(DROP[0], DROP[1], DROP[2]), function (u, d, t) {
  return paper() + G('translate(470 470) scale(.95)', BF.milkDrop({ water: 1, bolt: at(u, 0, .5) })) + label(410, 520, 330, 600, "مية", BLUE, 1, 18) + label(490, 430, 580, 360, "طاقة", ORANGE, at(u, .3, .4), 18);
});
shot([5, 2], fly(DROP, [430, 450, 1.3], 1.6), function (u, d, t) {
  return paper() + B({ mouth: "smile" }, -20, 150, 1.0) + G('translate(470 470) scale(.95)', BF.milkDrop({ water: 1, bolt: 1, dots: at(u, 0, .6) })) + label(410, 520, 330, 600, "مية", BLUE, 1, 18) +
    label(490, 430, 580, 360, "طاقة", ORANGE, 1, 18) + label(450, 560, 560, 640, "كل اللي محتاجاه", OLIVE, at(u, .4, .4), 18);
});
// 6 · what if you put the spoon in her mouth now? — the mouth cut, the spoon comes in
var MOUTH = MP(300, 262);
shot(6, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .5), M({ spoon: at(u, .6, 1.4), food: "spoon" })); });
shot([6, 1], still(320, 393, 1), function (u, d, t) { return paper() + M({ spoon: 1, food: "spoon" }) + label(MOUTH[0] + 80, MOUTH[1] - 10, 560, 190, "المعلقة", ORANGE, at(u, .1, .4), 22); });
shot([6, 2], fly(WIDE, [MOUTH[0] - 40, MOUTH[1], 1.5], 1.6), function (u, d, t) { return paper() + M({ spoon: 1, food: "mouth" }) + ask(560, 170, at(u, .2, .4)); });
// 7 · her tongue pushes the food out, without meaning to (the tongue-thrust / extrusion reflex)
var MZ = [MOUTH[0] - 40, MOUTH[1], 1.5];
function thrust(u, t0) { return Math.max(0, Math.sin(Math.PI * clamp((u - t0) / 1.1))); }
shot(7, still(MZ[0], MZ[1], MZ[2]), function (u, d, t) {
  var p = thrust(u, .2);
  return paper() + M({ spoon: 1, push: p, food: u < 1 ? "mouth" : "out", sp: 1 }) + label(MP(260, 268)[0], MP(260, 268)[1], MP(240, 190)[0], MP(240, 190)[1], "اللسان", OLIVE, at(u, .3, .4), 20) +
    arrow(MP(330, 300)[0], MP(330, 300)[1], MP(372, 300)[0], MP(372, 300)[1], ORANGE, 5, at(u, .3, .4) * (.5 + .5 * p));
});
shot([7, 2], fly(MZ, WIDE, 1.6), function (u, d, t) { var p = thrust(u % 1.6, 0); return paper() + M({ spoon: 1, push: p, food: "out" }) + label(MP(260, 268)[0], MP(260, 268)[1], MP(240, 190)[0], MP(240, 190)[1], "اللسان", OLIVE, 1, 20); });
// 8 · a reflex she is born with, to protect her from choking — the airway lights up
shot(8, still(320, 393, 1), function (u, d, t) { return paper() + M({ spoon: 1, push: thrust(u % 1.4, 0) * .8, food: "out" }) + tag("من يوم ما اتولدت", 320, 90, at(u, .2, .3), 24, BLUE); });
shot([8, 1], holdFly(WIDE, [MP(215, 320)[0], MP(215, 320)[1], 1.35], .5, 1.6), function (u, d, t) {
  return paper() + M({ spoon: 1, food: "out", air: 1 }) + label(MP(214, 360)[0], MP(214, 360)[1], 520, 650, "مجرى النَفَس", BLUE, at(u, .2, .4), 22) + tag("من يوم ما اتولدت", 320, 90, 1, 24, BLUE);
});
shot([8, 2], still(MP(215, 320)[0], MP(215, 320)[1], 1.35), function (u, d, t) {
  return paper() + M({ spoon: 1, food: "out", air: 1 }) + label(MP(214, 360)[0], MP(214, 360)[1], 520, 650, "مجرى النَفَس", BLUE, 1, 22) + cross(MP(300, 330)[0], MP(300, 330)[1], 1, at(u, .1, .5)) + T("شرقة", MP(300, 330)[0], MP(300, 330)[1] + 60, 22, ORANGE, 800);
});
// 9 · like a door that shuts by itself when something strange comes near
shot(9, still(320, 393, 1), function (u, d, t) {
  var k = at(u, .9, .6), p = thrust(u % 1.6, .1);
  return paper() + G('translate(320 380) scale(1.3)', BF.door(k)) + G('translate(' + f(lerp(600, 420, at(u, .2, .9))) + ' 380)', BF.foodBlob(0, 0, 2.2)) +
    iconBox(130, 640, 190, G('translate(-120 -82) scale(.5)', BF.mouthCut({ spoon: 1, push: p, food: "out" })), at(u, 1.6, .4));
});
shot([9, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 380) scale(1.3)', BF.door(1)) + G('translate(' + f(420 + 30 * at(u, 0, .4)) + ' 380)', BF.foodBlob(0, 0, 2.2)) + cross(420, 380, 1.1, at(u, .2, .4)) +
    iconBox(130, 640, 190, G('translate(-120 -82) scale(.5)', BF.mouthCut({ spoon: 1, push: thrust(u % 1.6, 0), food: "out" })), 1);
});
// 10 · the reflex fades little by little, between month 4 and 6 — a flat chart that draws itself
function reflexChart(k, hl) {
  var X = function (m) { return 90 + m * 62; }, Y = function (v) { return 560 - v * 330; }, pts = [];
  for (var m = 0; m <= 8.01; m += .25) { var v = 1 / (1 + Math.exp((m - 5) * 2.2)); pts.push([X(m), Y(v * .92 + .04)]); }
  var s = '<g data-flat="1"><rect x="' + X(4) + '" y="200" width="' + (X(6) - X(4)) + '" height="360" fill="' + BLUE + '" opacity="' + f(.18 * hl) + '"/>';
  s += '<path d="M90 190 V560 H600" stroke="' + INK + '" stroke-width="2.4" fill="none"/>';
  for (var i = 0; i <= 8; i += 2) s += '<path d="M' + X(i) + ' 560 v10" stroke="' + INK + '" stroke-width="2"/>' + N(String(i), X(i), 600, 24, INK);
  s += T("عمر البيبي بالشهور", 345, 650, 22, INK, 700) + T("قوة زقة اللسان", 90, 170, 22, INK, 700, "end");
  s += draw(CRd(pts, false), k, ORANGE, 5) + '</g>';
  return s;
}
shot(10, still(320, 393, 1), function (u, d, t) { return paper() + reflexChart(at(u, .1, 2.2), 0); });
shot([10, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + reflexChart(1, at(u, 0, .5)) + tag("4 – 6", 400, 300, at(u, .3, .3), 30, BLUE) + B({ mouth: "smile" }, 470, 380, .4);
});
// 11 · to swallow safely she must sit with her head steady — slumped ✗, upright ✓
shot(11, still(320, 393, 1), function (u, d, t) { return paper() + B({ slump: .9 * at(u, .2, .8), eyes: .8 }, 90, 120, 1.15); });
shot([11, 1], still(320, 393, 1), function (u, d, t) { return paper() + B({ slump: .9, eyes: .8 }, 90, 120, 1.15) + cross(500, 220, 1.3, at(u, .1, .5)); });
shot([11, 2], still(320, 393, 1), function (u, d, t) {
  var h = BP(200, 120, 90, 120, 1.15);
  return paper() + B({ look: [0, 0] }, 90, 120, 1.15) + draw("M" + f(h[0]) + " 120 V700", at(u, .1, .6), BLUE, 2.4, ' stroke-dasharray="10 8"') + check(500, 220, 1.3, at(u, .3, .5), OLIVE);
});
shot([11, 3], fly(WIDE, [BP(200, 180, 90, 120, 1.15)[0], BP(200, 180, 90, 120, 1.15)[1], 1.7], 1.6), function (u, d, t) {
  var h = BP(200, 120, 90, 120, 1.15);
  return paper() + B({}, 90, 120, 1.15) + '<path d="M' + f(h[0]) + ' 120 V700" stroke="' + BLUE + '" stroke-width="2.4" stroke-dasharray="10 8"/>' + label(BP(150, 160, 90, 120, 1.15)[0], BP(150, 160, 90, 120, 1.15)[1], 140, 140, "راسها ثابتة", OLIVE, at(u, .3, .4), 22) + check(500, 220, 1.3, 1, OLIVE);
});
// 12 · and her stomach? her gut is still maturing — the belly cut
var BELLY = BP(200, 360, 24, 20, 1.3);
shot(12, still(320, 393, 1), function (u, d, t) { return paper() + B({ skin: 1, cut: BF.bellyCut({}) }, 24, 20, 1.3) + ask(540, 160, at(u, .1, .4)); });
shot([12, 1], fly(WIDE, [BELLY[0], BELLY[1], 1.9], 1.4), function (u, d, t) {
  return paper() + B({ skin: 1, cut: BF.bellyCut({ gut: 1 }) }, 24, 20, 1.3) + label(BP(200, 370)[0], BP(200, 370 - 10, 24, 20)[1], 470, 600, "الأمعاء", OLIVE, at(u, 1, .4), 16);
});
shot([12, 2], still(BELLY[0], BELLY[1], 1.9), function (u, d, t) {
  return paper() + B({ skin: 1, cut: BF.bellyCut({ gut: 1 }) }, 24, 20, 1.3) + label(BP(200, 370)[0], BP(200, 360, 24, 20)[1], 470, 600, "الأمعاء", OLIVE, 1, 16) + tag("لسه بتنضج", BELLY[0] - 70, BELLY[1] - 110, at(u, .1, .3), 16, ORANGE);
});
// 13 · and her kidneys can't handle salt yet — kidneys light up, salt grains fall
shot(13, still(BELLY[0], BELLY[1] - 20, 1.7), function (u, d, t) {
  var s = paper() + B({ skin: 1, cut: BF.bellyCut({ kid: 1 }) }, 24, 20, 1.3), k1 = BP(165, 336, 24, 20), k2 = BP(235, 336, 24, 20);
  for (var i = 0; i < 10; i++) { var ph = (u * .7 + i / 10) % 1, x = BELLY[0] + 80 + (i * 31) % 60, y = BELLY[1] - 130 + ph * 110; s += '<rect x="' + f(x) + '" y="' + f(y) + '" width="8" height="8" transform="rotate(' + (i * 40) + ' ' + f(x + 4) + ' ' + f(y + 4) + ')" fill="#fbfbf6" stroke="' + INK + '" stroke-width="1.2" opacity="' + f(at(u, .4, .3) * (1 - ph)) + '"/>'; }
  return s + label(k1[0], k1[1], k1[0] - 70, k1[1] + 120, "الكلى", ORANGE, at(u, .2, .4), 16) + label(k2[0], k2[1], k2[0] + 70, k2[1] + 120, "الكلى", ORANGE, at(u, .2, .4), 16) + tag("ملح", BELLY[0] + 110, BELLY[1] - 150, at(u, .6, .3), 16, INK);
});
// 14 · like a small water filter: run salty water through it and it wears out fast
shot(14, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(300 420) scale(1.35)', appear(at(u, .3, .5), BF.filterJug(0))) + label(300, 330, 470, 150, "فلتر", BLUE, at(u, 1, .4), 26);
});
shot([14, 1], still(320, 393, 1), function (u, d, t) {
  var k = at(u, .2, d - .3), s = paper() + G('translate(300 420) scale(1.35)', BF.filterJug(k)) + label(300, 330, 470, 150, "فلتر", BLUE, 1, 26);
  for (var i = 0; i < 6; i++) { var ph = (u * .8 + i / 6) % 1; s += '<rect x="' + f(260 + i * 14) + '" y="' + f(90 + ph * 150) + '" width="9" height="9" fill="#fbfbf6" stroke="' + INK + '" stroke-width="1.2" opacity="' + f(1 - ph) + '"/>'; }
  return s + tag("مية مالحة", 160, 130, at(u, .1, .3), 22, ORANGE);
});
shot([14, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(300 420) scale(1.35)', BF.filterJug(1)) + label(300, 330, 470, 150, "فلتر", BLUE, 1, 26) + cross(300, 380, 1.4, at(u, .1, .5)) +
    iconBox(530, 640, 150, G('translate(-50 -24) scale(.5)', '<g transform="translate(0 0)">' + kidneyPair() + '</g>'), at(u, .4, .4));
});
function kidneyPair() { var K = [[30, 0], [62, -10], [80, 20], [70, 46], [80, 70], [56, 92], [26, 80], [16, 40]]; return solid(K, "#c9584a", 2) + solid(K.map(function (p) { return [200 - p[0], p[1]]; }), "#c9584a", 2); }
// 15 · so why six months exactly? — the calendar pages flip 1 → 6
shot(15, still(320, 393, 1), function (u, d, t) {
  var m = Math.min(6, 1 + Math.floor(at(u, 0, 1.1) * 5.99));
  return paper() + G('translate(320 380) scale(' + f(1.6 + .06 * Math.sin(t * 3)) + ')', BF.calendar(0, 0, 1, String(m), "شهور")) + ask(500, 170, at(u, .9, .4));
});
// 16 · the baby is born with an iron store from her mother's body — iron dots run down the cord (the cut-away from «الولادة»)
var PLAC = [292, 104], BBY = [200, 318];
function pregIron(u, t, k) {
  var s = BR.DEFS + G('translate(12 60) scale(.82)', BR.pregCut({}));
  for (var i = 0; i < 10; i++) { var ph = (t * .45 + i / 10) % 1, x = lerp(PLAC[0], BBY[0], ph) + 18 * Math.sin(ph * 7), y = lerp(PLAC[1], BBY[1], ph);
    s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="7" fill="' + BF.IRON + '" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(k * Math.sin(Math.PI * ph)) + '"/>'; }
  return s;
}
shot(16, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .5), pregIron(u, t, at(u, .4, .4))) + tag("حديد", 520, 90, at(u, .8, .3), 26, BF.IRON); });
shot([16, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + pregIron(u, t, 1) + tag("حديد", 520, 90, 1, 26, BF.IRON) + G('translate(560 640) scale(' + f(.6 * pop(at(u, .1, .4))) + ')', BF.ironJar(at(u, .3, 1.2), "حديد")) + T("مخزون", 560, 545, 22, BF.IRON, 800);
});
shot([16, 2], holdFly(WIDE, [BBY[0], BBY[1], 1.4], .2, 1.6), function (u, d, t) {
  return paper() + pregIron(u, t, 1) + G('translate(560 640) scale(.6)', BF.ironJar(1, "حديد")) + T("مخزون", 560, 545, 22, BF.IRON, 800) + label(BBY[0] + 20, BBY[1], 250, 680, "من بطن أمه", OLIVE, at(u, .3, .4), 22);
});
// 17 · the store starts running out around month 6, and milk has little iron — the jar drains along a timeline
function timeline(k) {
  var s = '<g data-flat="1"><path d="M80 660 H560" stroke="' + INK + '" stroke-width="3"/>';
  for (var m = 0; m <= 6; m++) s += '<path d="M' + (80 + m * 80) + ' 650 v20" stroke="' + INK + '" stroke-width="2.4"/>' + N(String(m), 80 + m * 80, 705, 24, m === 6 ? ORANGE : INK);
  return s + '<circle cx="' + f(80 + 480 * k) + '" cy="660" r="12" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>' + T("شهور", 590, 705, 20, INK, 700, "end") + '</g>';
}
shot(17, still(320, 393, 1), function (u, d, t) { var k = at(u, .1, d - .2); return paper() + G('translate(320 330) scale(1.6)', BF.ironJar(1 - .9 * k, "حديد")) + timeline(k); });
shot([17, 1], still(320, 393, 1), function (u, d, t) { return paper() + G('translate(320 330) scale(1.6)', BF.ironJar(.1 - .04 * Math.sin(t * 2) * 0, "حديد")) + timeline(1) + tag("بيخلص", 320, 560, at(u, 0, .3), 26, ORANGE); });
shot([17, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(220 400) scale(1.25)', BF.milkDrop({ iron: 1 })) + label(245, 488, 470, 600, "حديد قليل", BF.IRON, at(u, .3, .4), 26) + G('translate(500 300) scale(.8)', BF.ironJar(.1, "حديد"));
});
// 18 · like a lunch bag packed for a trip: after six months it is empty
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + G('translate(320 420) scale(1.7)', appear(at(u, 0, .4), BF.lunchBag(1))) + T("شنطة الرحلة", 320, 120, 30, BLUE, 800); });
shot([18, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 420) scale(1.7)', BF.lunchBag(1 - at(u, .1, 1.2))) + T("شنطة الرحلة", 320, 120, 30, BLUE, 800) + G('translate(520 640) scale(' + f(.7 * pop(at(u, .5, .4))) + ')', BF.calendar(0, 0, 1, "6", "شهور"));
});
// 19–20 · three signs together — a checklist held on top, ticked one by one
var SIGNS = [["تقعد وراسها ثابتة", [20, 0]], ["تحط الأكل في بُقها", [20, 1]], ["تبلعه بدل ما تزقه", [20, 3]]];
hud([19, 2], 21, function (u, t) {
  var s = '<g data-flat="1"><rect x="330" y="24" width="290" height="160" rx="12" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2"/>';
  SIGNS.forEach(function (sg, i) { var on = t >= startOf(sg[1]) + .3, y = 64 + i * 46;
    s += '<rect x="580" y="' + (y - 20) + '" width="28" height="28" rx="5" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + T(sg[0], 568, y + 2, 20, on ? OLIVE : MUTE, 800, "start") +
      (on ? check(594, y - 6, .55, ease((t - startOf(sg[1]) - .3) / .4), OLIVE) : ""); });
  return s + '</g>';
});
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + B({ look: [0, 0] }, 24, 120, 1.15) + ask(530, 200, at(u, .2, .4)); });
shot([19, 2], still(320, 393, 1), function (u, d, t) { return paper() + B({}, 24, 160, 1.1) + big("3", 120, 200, 90, ORANGE, at(u, 0, .3)); });
// 20 · she sits with her head steady… she brings food to her mouth… and swallows it instead of pushing it out
shot([20, 0], fly(WIDE, [300, 420, 1.15], 1.6), function (u, d, t) { var h = BP(200, 120, 24, 160, 1.1); return paper() + B({}, 24, 160, 1.1) + draw("M" + f(h[0]) + " 170 V760", at(u, .2, .6), BLUE, 2.4, ' stroke-dasharray="10 8"'); });
shot([20, 1], still(300, 420, 1.15), function (u, d, t) { var k = at(u, .1, 1.4); return paper() + B({ armR: "mouth", armK: k, food: 1, mouth: k > .8 ? "o" : "neutral", look: [.3, .4] }, 24, 160, 1.1); });
shot([20, 3], still(320, 393, 1), function (u, d, t) {
  var dn = at(u, .3, d - .5);
  return paper() + M({ food: "down", down: dn }) + label(MP(189, 370)[0], MP(189, 370)[1], 480, 700, "بتبلع", OLIVE, at(u, .6, .4), 22) + arrow(MP(196, 300)[0] - 50, MP(196, 300)[1], MP(196, 300)[0] - 50, MP(196, 380)[1], OLIVE, 5, at(u, .5, .5));
});
// 21 · many think a baby needs water in the heat… no: milk has all the water she needs
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + BF.sun(130, 140, 50) + B({ mouth: "o" }, 40, 210, .95) + G('translate(500 450)', appear(at(u, .4, .4), BF.cup(0, 0, 1.4))); });
shot([21, 2], still(320, 393, 1), function (u, d, t) { return paper() + BF.sun(130, 140, 50) + B({}, 40, 210, .95) + G('translate(500 450)', BF.cup(0, 0, 1.4)) + cross(500, 450, 1.5, at(u, 0, .5)) + big("لأ", 500, 300, 60, ORANGE, at(u, .2, .3)); });
shot([21, 3], fly(WIDE, [470, 440, 1.3], 1.6), function (u, d, t) {
  return paper() + BF.sun(130, 140, 50) + B({ mouth: "smile" }, 40, 210, .95) + G('translate(480 440) scale(.95)', appear(at(u, 0, .5), BF.milkDrop({ water: at(u, .3, 1.2) }))) + check(480, 640, 1.2, at(u, 1.3, .4), OLIVE);
});
// 22 · and that sucking her fist or waking at night means she wants food… no again
shot(22, still(320, 393, 1), function (u, d, t) { return paper() + B({ armR: "mouth", armK: 1, mouth: "o", eyes: .9 }, 24, 140, 1.15); });
shot([22, 1], still(320, 393, 1), function (u, d, t) {
  var n = at(u, 0, .6);
  return paper() + '<rect x="-20" y="-20" width="700" height="840" fill="#2c3448" opacity="' + f(.5 * n) + '"/>' + G("", BF.moon(520, 150, 54), n) + B({ mouth: "o", eyes: 1.1 }, 24, 140, 1.15);
});
shot([22, 2], still(320, 393, 1), function (u, d, t) { return paper() + '<rect x="-20" y="-20" width="700" height="840" fill="#2c3448" opacity=".5"/>' + BF.moon(520, 150, 54) + B({ mouth: "o" }, 24, 140, 1.15) + BF.bowl(510, 560, .9) + ask(510, 430, at(u, .2, .4)); });
shot([22, 3], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(40 120) scale(.42)', B({ armR: "mouth", armK: 1, mouth: "o" }, 0, 0, 1)) + G('translate(360 120) scale(.42)', '<rect x="-30" y="-30" width="740" height="840" rx="30" fill="#2c3448" opacity=".6"/>' + BF.moon(560, 120, 70) + B({ mouth: "o" }, 0, 0, 1)) +
    cross(170, 560, 1.4, at(u, 0, .4)) + cross(490, 560, 1.4, at(u, .25, .4)) + T("مص الإيد", 170, 660, 24, INK, 800) + T("الصحيان بالليل", 490, 660, 24, INK, 800) + T("مش جوع للأكل", 320, 740, 26, ORANGE, 800);
});
// 23 · bottom line: milk for six months, then the three signs, then food, slowly
function recap(k1, k2, k3) {
  return G('translate(120 300) scale(.62)', appear(k1, BF.milkDrop({ water: 1 }))) + appear(k1, N("6", 120, 440, 46, ORANGE)) +
    arrow(190, 300, 240, 300, INK, 4, k2) + G('translate(320 300)', appear(k2, '<rect x="-70" y="-80" width="140" height="160" rx="12" fill="#f8f2e4" stroke="' + INK + '" stroke-width="2.4"/>' + check(-20, -40, .7, 1, OLIVE) + check(-20, 0, .7, 1, OLIVE) + check(-20, 40, .7, 1, OLIVE) + N("3", 40, 16, 50, OLIVE))) +
    arrow(400, 300, 450, 300, INK, 4, k3) + appear(k3, BF.bowl(530, 300, .8) + BF.spoon(540, 250, -30, .7, 1)) + appear(k3, T("بالراحة", 530, 440, 26, ORANGE, 800));
}
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + T("من الآخر", 320, 120, 34, INK, 800) + recap(at(u, .1, .4), 0, 0); });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return paper() + T("من الآخر", 320, 120, 34, INK, 800) + recap(1, 0, 0) + T("اللبن لوحده", 120, 500, 22, BLUE, 800); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + T("من الآخر", 320, 120, 34, INK, 800) + recap(1, at(u, 0, .4), 0) + T("اللبن لوحده", 120, 500, 22, BLUE, 800) + appear(at(u, .3, .3), T("العلامات", 320, 500, 22, OLIVE, 800)); });
shot([23, 3], fly(WIDE, [430, 360, 1.25], 1.6), function (u, d, t) { return paper() + T("من الآخر", 320, 120, 34, INK, 800) + recap(1, 1, at(u, 0, .4)) + T("اللبن لوحده", 120, 500, 22, BLUE, 800) + T("العلامات", 320, 500, 22, OLIVE, 800) + B({ mouth: "chew" }, 470, 520, .35); });
// 24 · the oddest part: the taste of your food reaches her before she eats — what you eat changes the taste of your milk
var MOM = { base: "woman", colors: { shirt: "#c98a7a", shirtD: "#a86e60" } };
function momEats(u, t, k) {
  var s = 1.25, x = 200, y = 790 - 208 * s;
  var P = PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: MOM, breath: .5 + .5 * Math.sin(t * 2), face: { mouth: k > .5 ? "smile" : "open", brows: "raised" }, head: { tilt: -4 },
    arms: [{ to: [x - 50 * s, y + 10 * s], bend: -1, hand: "relaxed" }, { to: [x + 30 * s, y - 140 * s + 3 * Math.sin(t * 2.4)], bend: 1, hand: "fist", front: true }] });
  var w = P.joints.wr[1];
  return P.svg + BF.carrot(w[0] + 4, w[1] - 4, 112, 1.1);
}
function taste(t, x0, y0, x1, y1, k) { var s = ""; for (var i = 0; i < 3; i++) s += wave(x0, y0 + i * 22 - 22, x1, y1 + i * 22 - 22, t + i, "#e5822f", 6, 26, k, 3.2); return s; }
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + momEats(u, t, at(u, 1, .4)) + tag("طعم", 470, 160, at(u, .8, .3), 30, ORANGE); });
shot([24, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + momEats(u, t, 1) + taste(t, 260, 300, 440, 420, at(u, 0, .8)) + G('translate(500 470) scale(.8)', BF.milkDrop({})) +
    '<g transform="translate(500 470) scale(.8)" opacity="' + f(.35 * at(u, .6, .8)) + '"><path d="' + CRd([[0, -150], [40, -80], [84, -10], [96, 50], [76, 110], [30, 140], [-30, 140], [-76, 110], [-96, 50], [-84, -10], [-40, -80]], true) + '" fill="#e5822f"/></g>';
});
shot([24, 2], fly(WIDE, [440, 470, 1.25], 1.6), function (u, d, t) {
  return paper() + momEats(u, t, 1) + G('translate(500 470) scale(.8)', BF.milkDrop({})) + '<g transform="translate(500 470) scale(.8)" opacity=".35"><path d="' + CRd([[0, -150], [40, -80], [84, -10], [96, 50], [76, 110], [30, 140], [-30, 140], [-76, 110], [-96, 50], [-84, -10], [-40, -80]], true) + '" fill="#e5822f"/></g>' +
    label(560, 430, 600, 300, "طعم لبنك", ORANGE, at(u, .6, .4), 22) + B({ mouth: "smile" }, 400, 560, .38);
});

// ── summary art, opening card and bumper ──
SCENE.outro = function (svg, u, t) {
  return G('translate(40 20) scale(.45)', BF.baby({ mouth: "smile" })) + G('translate(300 140) scale(.55)', BF.milkDrop({ water: 1 })) + BF.bowl(490, 170, .7) + BF.spoon(500, 120, -30, .6, 1) + N("6", 300, 270, 30, ORANGE);
};
var GRANNY = { base: "woman", colors: { hair: "#b8b3ab", hairL: "#e2ded6", shirt: "#7d6a8f", shirtD: "#5f4f70", pants: "#5a4f45", pantsD: "#40372f" } };
var DOC = { base: "doctor", hair: "long", fem: true, colors: { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" } };
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = "", l = LN[li], u = t - l.start, k = ease(u / .4);
  if (li === 0) {
    s += G('translate(110 40) scale(1.0)', BF.baby({ look: [.4, -.2] })) + G('translate(500 120)', BF.calendar(0, 0, .8, "6", "شهور")) +   // the picture is there from frame one (qa.py)
      BF.spoon(490, 470, -20, 1, 1) + ask(500, 330, ease((u - 1.4) / .4));
  } else if (li === 1) {
    var x = 170, y = 640 - 208 * 1.2;
    var P = PERSON.front({ x: x, y: y, s: 1.2, legs: "stand", outfit: GRANNY, breath: .5 + .5 * Math.sin(t * 2), face: { mouth: "smile", brows: "raised" }, head: { tilt: 6 },
      arms: [{ to: [x - 40, y + 20], bend: -1, hand: "relaxed" }, { to: [x + 150, y - 140 + 6 * Math.sin(t * 2)], straight: true, hand: "fist" }] });
    var w = P.joints.wr[1];
    s += G('translate(300 220) scale(.75)', BF.baby({ mouth: "o", look: [-.6, 0] })) + appear(k, P.svg) + BF.spoon(w[0] - 6, w[1] - 4, 180, 1, 1) + appear(ease((u - .6) / .4), T("لقمة صغيرة…", 450, 120, 32, ORANGE, 800));
  } else {
    var x2 = 440, y2 = 640 - 208 * 1.2;
    var D = PERSON.front({ x: x2, y: y2, s: 1.2, legs: "stand", outfit: DOC, breath: .5 + .5 * Math.sin(t * 2), face: { mouth: "neutral", brows: "raised" },
      arms: [{ to: [x2 - 120, y2 - 150], bend: -1, hand: "flat", palm: true, rot: -90 }, { to: [x2 + 40, y2 + 20], bend: 1, hand: "relaxed" }] });
    s += G('translate(20 260) scale(.6)', BF.baby({ look: [.6, 0] })) + appear(k, D.svg) + appear(ease((u - .5) / .4), T("استني!", 300, 140, 40, BLUE, 800)) + ask(140, 160, ease((u - 1.2) / .4));
  }
  return s;
};
SCENE.bumper = function (u, t) {
  return '<clipPath id="bmc"><circle cx="90" cy="100" r="70"/></clipPath><g clip-path="url(#bmc)"><rect x="0" y="0" width="180" height="200" fill="#f4ecdb"/>' + BF.bowl(90, 130, .55) + BF.spoon(100, 86, -30, .5, 1) + '</g>';
};
