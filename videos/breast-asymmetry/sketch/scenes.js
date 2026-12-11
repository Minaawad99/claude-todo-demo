window.CHUNKS = [[0.0, 0.4118], [0.0, 0.5676], [0.0, 0.2955, 0.5909], [0.0, 0.4194], [0.0, 0.48], [0.0, 0.2381, 0.6032], [0.0, 0.5161], [0.0, 0.6154], [0.0, 0.6585], [0.0, 0.5, 0.8243], [0.0, 0.5625], [0.0, 0.3966, 0.7241], [0.0], [0.0, 0.5079], [0.0, 0.4], [0.0, 0.3378, 0.6892], [0.0, 0.2542, 0.7119], [0.0, 0.2603, 0.6301], [0.0, 0.3684, 0.6316], [0.0], [0.0, 0.3365, 0.5481, 0.8365], [0.0], [0.0, 0.2113, 0.5493, 0.6761], [0.0, 0.4815], [0.0, 0.4894], [0.0, 0.5833], [0.0, 0.6304]];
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

// ── «ليه ناحية من الصدر أكبر من التانية؟» — shots. Drawings in draw.js (BA.*, traced from real pictures, see ../refs/SOURCES.md),
// people from the shared person kit (all women clothed; the doctor is a woman). Camera: the «طب إزاي؟» move — dead still on a
// drawing, then an eased ~1.8 s fly onto the part being talked about and back out. The life is in the drawing: the section
// breathes, the trees sway, fluid drops bob, the women breathe and blink.
var Z = BA, BC = Z.C, ROSE = "#b8545c", MUSD = "#9c3a30", FATC = "#a8761c", MUTE = "#6d6a64";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .4, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function blinkAt(t, s) { var p = ((t + (s || 0)) % 3.9) / 3.9; return p > .955 ? 1 - Math.sin((p - .955) / .045 * Math.PI) : 1; }
function dash(x1, y1, x2, y2, k) { return G("", '<path d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="10 8" opacity=".7"/>', clamp(k == null ? 1 : k)); }
function woman(t, o) { var b = { x: 320, y: 470, s: 1.25, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.4) }; for (var k in o) b[k] = o[k];
  b.face = Object.assign({ eyes: blinkAt(t, b.x * .01) }, o.face || {}); return PERSON.front(b).svg; }
// the breast section at panel scale; S places it, P maps a local point of the section to the panel
var SG = [30, 40, .62];
function sag(o, at3) { var a = at3 || SG; return Z.place(a[0], a[1], a[2], Z.sagittal(o || {})); }
function PT(x, y, at3) { var a = at3 || SG; return [a[0] + x * a[2], a[1] + y * a[2]]; }
function lb(pt, lx, ly, txt, col, k, sz) { return label(pt[0], pt[1], lx, ly, txt, col, k, sz || 24); }
var NIP = [52, 575], GLD = [380, 520], FATP = [150, 820], PECP = [620, 450], RIBP = [742, 372], DUCTP = [200, 560], LOBP = [360, 440];
// the mirror: a woman in front of a tall oval mirror, her reflection inside
function mirrorScene(t, o) { o = o || {};
  var me = { x: 190, y: 480, s: 1.2, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.4), face: { brows: o.brows || "raised", mouth: o.mouth || "o", look: [.7, .1], eyes: blinkAt(t) }, head: { turn: .45, tilt: 4 },
    arms: [{ rel: [-26, 120], bend: 1, hand: "relaxed" }, { rel: [40, 100], bend: -1, hand: "relaxed" }] };
  var body = PERSON.front(me).svg;
  return '<ellipse cx="490" cy="740" rx="150" ry="14" fill="' + INK + '" opacity=".15"/><rect x="372" y="96" width="236" height="600" rx="110" fill="#cfdde3"/>' +
    '<clipPath id="mir1"><rect x="372" y="96" width="236" height="600" rx="110"/></clipPath><g clip-path="url(#mir1)" opacity=".8"><g transform="translate(680 60) scale(-1 .9)">' + body + '</g>' +
    '<path d="M400 120 L470 120 L380 300 Z" fill="#fff" opacity=".35"/><path d="M520 140 L560 140 L430 420 L410 420 Z" fill="#fff" opacity=".25"/></g>' +
    '<rect x="364" y="88" width="252" height="616" rx="118" fill="none" stroke="#7a5a3a" stroke-width="16"/><rect x="364" y="88" width="252" height="616" rx="118" fill="none" stroke="' + INK + '" stroke-width="2.4"/><rect x="356" y="80" width="268" height="632" rx="126" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' + body; }
function lineT(i) { return LN[i].start; }

// 4 · «طب الصدر من جوه شكله إيه؟» — the section appears, a question
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G("", sag(), at(u, 0, .5)) + q(560, 690, at(u, .4, .3)); }, { tr: "fade" });
// 5 · like a small tree: ducts are the branches, lobules the leaves
shot([5, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(320, 650, 1.25 * (0.7 + .3 * at(u, 0, 1)), Z.tree({ grow: .6 + .4 * at(u, 0, 1.2) })) + chip("شجرة صغيرة", 320, 720, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([5, 1], fly(W, [400, 420, 1.0], 1.8), function (u, d, t) { var k = at(u, 0, 1);
  return pp() + Z.place(lerp(320, 155, k), 650, lerp(1.25, .92, k), Z.tree()) + G("", Z.place(480, 650, .9, Z.ductTree({ grow: .4 + .6 * at(u, .3, 1.2) })), at(u, .2, .6)) +
    '<path d="M320 120 V700" stroke="' + INK + '" stroke-width="1.5" stroke-dasharray="6 6" opacity="' + f(k) + '"/>' + label(480, 540, 450, 130, "فروع = قنوات اللبن", ORANGE, at(u, 1.2, .5), 22).replace("",""); });
shot([5, 2], still(400, 420, 1.0), function (u, d, t) {
  return pp() + Z.place(155, 650, .92, Z.tree()) + Z.place(480, 650, .9, Z.ductTree()) + '<path d="M320 120 V700" stroke="' + INK + '" stroke-width="1.5" stroke-dasharray="6 6"/>' +
    label(480, 540, 450, 130, "فروع = قنوات اللبن", ORANGE, 1, 22) + label(420, 330, 430, 64, "ورق = فصوص", ROSE, at(u, .3, .5), 22) + chip("شجرة", 155, 720, OLIVE, 1) + chip("الصدر من جوه", 480, 720, ROSE, at(u, .5, .3)); });
// 6 · all of it wrapped in soft fat: the section, then a magnified circle on a lobule in its fat
shot([6, 0], fly(W, [200, 520, 1.5], 1.8), function (u, d, t) { return pp() + sag() + lb(PT(FATP[0], FATP[1]), 110, 700, "دهون", FATC, at(u, .9, .5)); }, { tr: "fade" });
shot([6, 1], fly([200, 520, 1.5], W, 1.6), function (u, d, t) { var k = at(u, .1, .7), fat = "";
  for (var i = 0; i < 40; i++) { var x = 120 + (i % 7) * 70 + (Math.floor(i / 7) % 2) * 35, y = 220 + Math.floor(i / 7) * 75 + 3 * Math.sin(t * 1.3 + i); fat += '<ellipse cx="' + x + '" cy="' + y + '" rx="34" ry="32" fill="url(#bafat)" stroke="#b8761c" stroke-width="2"/><ellipse cx="' + (x - 12) + '" cy="' + (y - 12) + '" rx="8" ry="5" fill="#fff" opacity=".7"/>'; }
  return pp() + sag() + G('translate(330 430) scale(' + f(pop(k)) + ') translate(-330 -430)', '<circle cx="330" cy="430" r="210" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="s6"><circle cx="330" cy="430" r="207"/></clipPath><g clip-path="url(#s6)"><rect x="100" y="200" width="460" height="460" fill="#f2c14e"/>' + fat + Z.place(330, 430, 1.1, Z.lobule()) + '</g>') +
    label(330, 380, 330, 160, "فص صغير", ROSE, at(u, .8, .5), 22) + label(190, 560, 120, 700, "دهون طرية", FATC, at(u, 1.1, .5), 22); }, { tr: "fade" });
// 7 · why aren't the two trees the same?
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(170, 660, .8, Z.ductTree({ grow: .85, lob: .8 })) + Z.place(470, 660, .8, Z.ductTree({ grow: 1 })) + chip("يمين", 170, 720, BLUE, 1) + chip("شمال", 470, 720, ROSE, 1) + q(320, 260, at(u, .2, .3)); }, { tr: "fade" });
// 8 · each grows on its own, from puberty
shot([8, 0], still(W[0], W[1], W[2]), function (u, d, t) { var g = at(u, 0, 1.6); return pp() + Z.place(170, 660, .8, Z.ductTree({ grow: .2 + .5 * g, lob: .2 + .5 * g })) + Z.place(470, 660, .8, Z.ductTree({ grow: .2 + .75 * g, lob: .2 + .7 * g })) + chip("يمين", 170, 720, BLUE, 1) + chip("شمال", 470, 720, ROSE, 1) + chip("لوحدها", 320, 120, ORANGE, at(u, .3, .3)); }, { tr: "fade" });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { var g = at(u, 0, 1.2); return pp() + Z.place(170, 660, .8, Z.ductTree({ grow: .7, lob: .7 })) + Z.place(470, 660, .8, Z.ductTree({ grow: .95, lob: .9 })) + chip("يمين", 170, 720, BLUE, 1) + chip("شمال", 470, 720, ROSE, 1) + chip("من أول البلوغ", 320, 120, BLUE, at(u, 0, .3)); });
// 9 · estrogen says "grow"… but each side hears it differently
function e2trees(gL, gR) { return Z.place(170, 660, .8, Z.ductTree({ grow: gL, lob: gL })) + Z.place(470, 660, .8, Z.ductTree({ grow: gR, lob: gR })) + chip("يمين", 170, 720, BLUE, 1) + chip("شمال", 470, 720, ROSE, 1); }
shot([9, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e2trees(.6, .7) + G('translate(320 160) scale(' + f(pop(at(u, .1, .5))) + ') rotate(' + f(4 * Math.sin(t)) + ')', Z.estrogen()) + chip("إستروجين", 320, 70, ROSE, at(u, .3, .3)); }, { tr: "fade" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, 1);
  return pp() + e2trees(.6 + .1 * k, .7 + .3 * k) + G('translate(320 160) rotate(' + f(4 * Math.sin(t)) + ')', Z.estrogen()) + chip("إستروجين", 320, 70, ROSE, 1) + Z.arrow(270, 230, lerp(270, 190, k), lerp(230, 330, k), ROSE, 5) + Z.arrow(370, 230, lerp(370, 450, k), lerp(230, 330, k), ROSE, 5); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e2trees(.7, 1) + G('translate(320 160) rotate(' + f(4 * Math.sin(t)) + ')', Z.estrogen()) + chip("أقل", 170, 400, MUTE, at(u, .1, .3)) + chip("أكتر", 470, 330, ORANGE, at(u, .3, .3)); });
// 10 · like twins eating the same food… one grows taller
function twins(t, k) { return woman(t, { x: 190, y: 500, s: 1.08, outfit: { base: "womanCasual", colors: { shirt: "#a9c3dc", shirtD: "#7f9bb6" } }, face: { mouth: "smile" }, arms: [{ rel: [-20, 110], bend: 1, hand: "relaxed" }, { rel: [34, 60], bend: -1, hand: "open", palm: true }] }) +
  woman(t, { x: 450, y: 500 - 30 * k, s: 1.08 + .12 * k, face: { mouth: k > .5 ? "grin" : "smile" }, arms: [{ rel: [-34, 60], bend: 1, hand: "open", palm: true }, { rel: [20, 110], bend: -1, hand: "relaxed" }] }) +
  Z.bowl(232, 436, .7) + Z.bowl(408, 436 - 14 * k, .7); }
shot([10, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + twins(t, 0) + chip("توأم", 320, 120, OLIVE, at(u, .2, .3)) + chip("نفس الأكل", 320, 760, OLIVE, at(u, .8, .3)); }, { tr: "fade" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.1); return pp() + twins(t, k) + dash(80, 284, 600, 284, 1) + dash(80, 284 - 54 * k, 600, 284 - 54 * k, k) + chip("أطول", 560, 200, ORANGE, at(u, .9, .3)); });
// 11 · one side builds more lobules, or stores more fat, or just grows faster
var SL = [-4, 120, .36], SR = [316, 120, .36];
function divider() { return '<path d="M320 100 V700" stroke="' + INK + '" stroke-width="1.5" stroke-dasharray="6 6"/>'; }
shot([11, 0], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + sag({}, SL) + sag({ lob: 1 + .5 * k }, SR) + divider() + chip("فصوص أكتر", 470, 560, ROSE, at(u, .6, .3)); }, { tr: "fade" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + sag({}, SL) + sag({ fat: 1 + .6 * k, grow: 1 + .06 * k }, SR) + divider() + chip("دهون أكتر", 470, 560, FATC, at(u, .5, .3)); });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + sag({}, SL) + sag({ grow: 1 + .14 * k }, SR) + divider() + chip("أسرع", 470, 560, ORANGE, at(u, .4, .3)) + Z.arrow(400, 650, 400 + 120 * k, 650, ORANGE, 5); });
// 12 · but that's not the whole story… (the cliffhanger before the link line)
shot(12, fly(W, [320, 393, 1.3], 1.4), function (u, d, t) { return pp() + sag() + q(540, 660, at(u, .1, .3), 160); }, { tr: "fade" });
// 13 · the link-in-bio hook (shared): the section blurs, a phone comes up, a finger taps the link
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(sag(), u, { phase: "in", sleeve: "#e9d6c3" }); });
// 14 · back to the breast: the phone drops, the blur clears — what else makes a difference?
shot([14, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(sag(), u, { phase: "out", sleeve: "#e9d6c3" }); });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag() + q(560, 690, at(u, .1, .3)); });
// 15 · the ribs and the muscle underneath aren't perfectly even… so one side sticks out more
shot([15, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(320, 430, 1.05, Z.ribcage({ pec: at(u, .4, .1) > .5 })) + chip("الضلوع والعضلة", 320, 70, INK, at(u, .1, .3)) + label(170, 470, 130, 700, "الضلوع", OLIVE, at(u, .3, .5), 22) + label(470, 230, 520, 700, "العضلة", MUSD, at(u, .7, .5), 22); }, { tr: "fade" });
shot([15, 1], fly(W, [400, 330, 1.4], 1.8), function (u, d, t) { var k = at(u, .1, 1.4); return pp() + Z.place(320, 430, 1.05, Z.ribcage({ tilt: .07 * k, pec: true })) + chip("مش متساويين", 470, 120, ORANGE, at(u, .6, .3)); });
shot([15, 2], fly([400, 330, 1.4], W, 1.6), function (u, d, t) { return pp() + Z.place(320, 430, 1.05, Z.ribcage({ tilt: .07, pec: true })) + Z.arrow(500, 330, 500 + 90 * at(u, .2, .6), 330, ORANGE, 6) + chip("بارزة أكتر", 540, 290, ORANGE, at(u, .5, .3)); });
// 16 · breastfeeding: if the baby prefers one side, that side grows
shot([16, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag() + chip("الرضاعة", 140, 90, BLUE, at(u, .1, .3)); }, { tr: "fade" });
shot([16, 1], fly(W, [266, 387, 1.5], 1.8), function (u, d, t) { var k = at(u, .2, 1.5); return pp() + sag({ milk: k, lob: 1 + .3 * k }) + lb(PT(LOBP[0], LOBP[1]), 260, 160, "لبن", BLUE, at(u, 1.0, .5)); });
shot([16, 2], fly([266, 387, 1.5], W, 1.6), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + sag({ milk: .1 }, SL) + sag({ milk: 1, grow: 1 + .1 * k, lob: 1.3 }, [310, 110, .38]) + divider() + chip("رضاعة أقل", 165, 560, MUTE, at(u, .3, .3)) + chip("رضاعة أكتر", 470, 560, BLUE, at(u, .5, .3)); });
// 17 · even within one month, hormones fill the breast with fluid… the gap grows and shrinks with the cycle
function cal(k, day) { var hl = []; for (var i = 1; i <= day; i++) hl.push(i); return Z.place(470, 600, .6, Z.calendar({ title: "الشهر", hl: hl })); }
shot([17, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({}, [20, 20, .48]) + G("", cal(1, Math.min(28, 1 + Math.floor(u * 9))), at(u, 0, .4)); }, { tr: "fade" });
shot([17, 1], fly(W, [230, 300, 1.5], 1.8), function (u, d, t) { var k = at(u, .1, 1.4); return pp() + sag({ fluid: k }, [20, 20, .48]) + cal(1, 28) + label(220, 250, 400, 110, "مية", BLUE, at(u, 1.0, .5), 24); });
shot([17, 2], fly([230, 300, 1.5], W, 1.6), function (u, d, t) { var k = .5 + .5 * Math.sin(t * 2.4); return pp() + sag({ fluid: k, grow: 1 + .04 * k }, [20, 20, .48]) + cal(1, 28) + chip(k > .5 ? "يزيد" : "يقل", 470, 380, BLUE, 1); });
// 18 · many think the difference means a problem… no — a small difference is normal
shot([18, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { brows: "worried", mouth: "frown" }, arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { rel: [30, 120], bend: -1, hand: "relaxed" }] }) + chip("ناس كتير فاكرة", 320, 90, INK, at(u, .1, .3)); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { brows: "worried", mouth: "frown" }, arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { rel: [30, 120], bend: -1, hand: "relaxed" }] }) + chip("مشكلة؟", 520, 260, ORANGE, at(u, 0, .3), 28); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { mouth: "smile" }, arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { rel: [30, 120], bend: -1, hand: "relaxed" }] }) + chip("مشكلة؟", 520, 260, MUTE, 1, 28) + cross(520, 260, 1, at(u, 0, .4)) + chip("طبيعي", 520, 360, OLIVE, at(u, .5, .3), 28) + check(430, 360, .6, at(u, .7, .5), OLIVE); });
// 19 · so when should I worry?
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { brows: "raised", mouth: "o", look: [.3, -.3] }, arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { to: [352, 340], bend: -1, hand: "relaxed" }] }) + q(520, 300, at(u, .1, .3)); }, { tr: "fade" });
// 20 · the four signs, one box per chunk
var BX = 290;
function sign(i, k) { var boxes = [[20, 20], [330, 20], [20, 350], [330, 350]], b = boxes[i], inner;
  if (i === 0) inner = Z.place(4, 90, .15, Z.sagittal({})) + Z.place(140, 70, .15, Z.sagittal({ grow: 1.22 })) + Z.arrow(150, 60, 250, 60, ORANGE, 6);
  else if (i === 1) inner = Z.place(-10, -110, .5, Z.sagittal({ lump: 1 }));
  else if (i === 2) inner = Z.place(145, 145, 1.1, Z.peel());
  else inner = Z.place(60, -380, .9, Z.sagittal({})) + '<circle cx="112" cy="138" r="78" fill="none" stroke="' + INK + '" stroke-width="7"/><path d="M168 194 L230 256" stroke="' + INK + '" stroke-width="14" stroke-linecap="round"/>';
  var names = ["تغيير مفاجئ", "كتلة جديدة", "زي قشر البرتقان", "الحلمة اتغيرت"];
  var id = "sg" + i, box = '<clipPath id="' + id + '"><rect width="' + BX + '" height="' + BX + '"/></clipPath><rect width="' + BX + '" height="' + BX + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + BX + '" height="' + BX + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  return G('translate(' + (b[0] + BX / 2) + ' ' + (b[1] + BX / 2) + ') scale(' + f(pop(k)) + ') translate(' + (-BX / 2) + ' ' + (-BX / 2) + ')', box + chip(names[i], BX / 2, BX - 10, ORANGE, 1)); }
function signs(n, u) { var s = ""; for (var i = 0; i < n; i++) s += sign(i, i === n - 1 ? at(u, 0, .4) : 1); return s; }
shot([20, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + signs(1, u); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + signs(2, u); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + signs(3, u) + Z.place(560, 720, .26, Z.orange()); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + signs(4, u) + Z.place(560, 720, .26, Z.orange()) + chip("أي علامة منهم", 320, 740, INK, at(u, .6, .3)); });
// 21 · then go to the (woman) doctor right away
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + '<rect x="330" y="110" width="280" height="330" rx="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + sag({}, [345, 125, .3]) +
  PERSON.front({ x: 210, y: 480, s: 1.25, outfit: { base: "doctor", tie: false, hair: "long", fem: true }, breath: .5 + .5 * Math.sin(t * 1.4), face: { mouth: "smile", look: [.6, -.1], eyes: blinkAt(t) }, head: { turn: .3 },
    arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { to: [lerp(300, 372, at(u, .1, .6)), lerp(380, 300, at(u, .1, .6))], bend: -1, hand: "point" }] }).svg + chip("الدكتورة", 470, 520, BLUE, at(u, .3, .3)); }, { tr: "fade" });
// 22 · bottom line: a small, long-standing difference… your body; check yourself every month
var TIPS = [["فرق بسيط وثابت", OLIVE], ["ده جسمك", BLUE], ["اكشفي كل شهر", ROSE]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 340, 560 + k * 62, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 22) + check(170, 560 + k * 62, .45, k === i ? at(u0, .2, .5) : 1, INK); return s; }
shot([22, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({}, [-4, 60, .34]) + sag({ grow: 1.06 }, [316, 60, .34]) + divider(); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({}, [-4, 60, .34]) + sag({ grow: 1.06 }, [316, 60, .34]) + tips(0, u); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({}, [-4, 60, .34]) + sag({ grow: 1.06 }, [316, 60, .34]) + tips(1, u); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { x: 230, y: 490, s: 1.2, outfit: "woman", face: { look: [-.2, .5] }, head: { nod: .2 }, arms: [{ rel: [-26, 120], bend: 1, hand: "relaxed" }, { to: [214, 360], bend: -1, hand: "flat" }] }) +
  Z.place(500, 230, .5, Z.calendar({ title: "كل شهر", hl: [1] })) + chip("يوم ثابت كل شهر", 500, 400, ROSE, at(u, .3, .3)); }, { tr: "fade" });
// 23 · the odd part: the left side is usually the bigger one
shot([23, 0], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { mouth: "smile" }, arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { rel: [30, 120], bend: -1, hand: "relaxed" }] }) + dash(320, 150, 320, 760, at(u, 0, .5)) + chip("اليمين", 130, 220, BLUE, at(u, .3, .3)) + label(372, 300, 520, 220, "الشمال", ROSE, at(u, .6, .5), 24); }, { tr: "fade" });
shot([23, 1], fly(W, [380, 320, 1.4], 1.8), function (u, d, t) { return pp() + woman(t, { face: { mouth: "smile" }, arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { rel: [30, 120], bend: -1, hand: "relaxed" }] }) + dash(320, 150, 320, 760) + chip("اليمين", 130, 220, BLUE, 1) + label(372, 300, 520, 220, "الشمال", ROSE, 1, 24) + chip("غالباً أكبر", 520, 290, ORANGE, at(u, .3, .3)); });
// 24 · because your body was never made to be a mirror image
shot([24, 0], fly([380, 320, 1.4], W, 1.6), function (u, d, t) { return pp() + mirrorScene(t, { mouth: "smile", brows: "neutral" }); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mirrorScene(t, { mouth: "smile", brows: "neutral" }) + chip("مش صورة في مراية", 320, 60, ORANGE, at(u, .2, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS;
  if (li === 0) s += G('translate(-10 -50) scale(.97)', mirrorScene(t));
  else if (li === 1) s += G('translate(-10 -50) scale(.97)', mirrorScene(t, { brows: "worried", mouth: "o" })) + chip("ناحية أكبر", 420, 60, ORANGE, at(t - LN[1].start, .1, .3), 26);
  else { var u = t - LN[2].start, cols = [["#e9d6c3", "#c9b29c"], ["#a9c3dc", "#7f9bb6"], ["#d79b8e", "#b57a6e"], ["#c8d6a8", "#a6b585"], ["#e7c66d", "#c4a24a"]];
    for (var i = 0; i < 5; i++) { var k = at(u, i * .18, .4); if (k <= 0) continue;
      s += G("", PERSON.front({ x: 70 + i * 117, y: 380, s: .72, outfit: { base: "womanCasual", colors: { shirt: cols[i][0], shirtD: cols[i][1] } }, breath: .5 + .5 * Math.sin(t * 1.4 + i), face: { mouth: "smile", eyes: blinkAt(t, i) } }).svg, k); }
    s += chip("كل ست تقريباً", 304, 70, INK, at(u, .9, .3), 28); }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.place(30, 88, .14, Z.sagittal({})); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.place(10, 20, .24, Z.sagittal({})) + Z.place(220, 10, .25, Z.sagittal({ grow: 1.06, fat: 1.3 })) + Z.place(510, 190, .38, Z.ribcage({ tilt: .06, pec: true })) +
    callout("1", 95, 120, ease(u / .3)) + callout("2", 270, 230, ease(u / .3 - .5)) + callout("3", 380, 120, ease(u / .3 - 1)) + callout("4", 560, 200, ease(u / .3 - 1.5));
};
