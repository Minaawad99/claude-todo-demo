window.CHUNKS = [[0.0, 0.375, 0.725], [0.0, 0.3265, 0.6531], [0.0, 0.4194], [0.0], [0.0, 0.4255], [0.0, 0.4386], [0.0], [0.0, 0.3333, 0.7246], [0.0, 0.4366, 0.7746], [0.0, 0.4348], [0.0, 0.8909], [0.0, 0.6349], [0.0, 0.6078], [0.0, 0.5769], [0.0, 0.5079], [0.0, 0.2222, 0.7037], [0.0, 0.4487, 0.7179], [0.0], [0.0, 0.194, 0.5075], [0.0, 0.5079], [0.0, 0.8364], [0.0, 0.4103, 0.6538], [0.0, 0.4222, 0.5889], [0.0, 0.2727, 0.4182, 0.6545, 0.9091], [0.0, 0.2473, 0.7312], [0.0], [0.0]];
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

// ── «ليه ركبتك أغمق من باقي رجلك؟» — shots. Drawings in draw.js (DK.*, traced from real photos, see ../refs/SOURCES.md),
// people from the shared person kit, the link-in-bio hook from the shared hook.js. Camera: the «طب إزاي؟» move — dead
// still on a drawing, then an eased ~1.8 s fly onto the part being talked about. The life is in the drawing: the leg sways,
// pigment grains travel up the melanocytes' branches, the loofah scrubs, flakes lift, cells climb.
var Z = DK, KC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function box(x, y, w, h, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "bx" + (++CLIPN);
  return G('translate(' + f(x + w / 2) + ' ' + f(y + h / 2) + ') scale(' + f(k) + ') translate(' + f(-w / 2) + ' ' + f(-h / 2) + ')', '<clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>'); }

// the legs (knee of the near leg at local KN); the knee close-up; the skin section
var KN = [-30, -172], LG = [300, 410, 1.35];
function legsW(o) { return Z.legs(LG[0], LG[1], LG[2], o); }
var KZ = 3.0, KX = 320 - KN[0] * KZ, KY = 360 - KN[1] * KZ;
function kneeZ(o) { return Z.legs(KX, KY, KZ, o); }
function scrub(t, a) { return Z.loofah(300 + Math.sin(t * 6) * (a || 40), 300, 1.05, -18); }
function scrubArcs(k) { return G("", '<path d="M170 210 Q300 150 450 210" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="10 8"/><path d="M180 420 Q320 480 460 420" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="10 8"/>', clamp(k)); }
var SK = [290, 450, .98];
function skin(o) { return Z.skinCut(SK[0], SK[1], SK[2], o); }
function skP(x, y) { return [SK[0] + x * SK[2], SK[1] + y * SK[2]]; }           // a point of the section in panel units
function jyS(xx) { return 90 + Math.sin(xx * .028 + .6) * 26; }
var MEL = skP(-120, jyS(-120) - 12);                                            // one melanocyte
var CAPP = skP(-30, -10);                                                        // the spiny layer, where the caps sit

// ── desk scene (the woman leaning on her elbows) ──
function deskScene(t) {
  var b = .5 + .5 * Math.sin(t * 1.4);
  var P = PERSON.front({ x: 320, y: 700, s: 1.9, breath: b, legs: "sit", outfit: "womanCasual", arms: [{ to: [328, 590], bend: 1, hand: "relaxed" }, { to: [312, 601], bend: -1, hand: "relaxed" }], face: { mouth: "neutral", look: [0, .3], tired: true, eyes: (t % 3.3) > 3.15 ? .1 : 1 } });
  var e = P.joints.el, dy = Math.max(e[0][1], e[1][1]) + 6;
  return { svg: P.svg + R(20, dy, 600, 26, "#b98a5a", 2.4) + '<rect x="20" y="' + dy + '" width="600" height="26" fill="url(#dkv)"/>' + R(40, dy + 26, 560, 400, "#a7784a", 2.4) + '<rect x="40" y="' + (dy + 26) + '" width="560" height="400" fill="url(#dkh)" opacity=".5"/>' +
    '<g transform="translate(520 ' + (dy - 6) + ')"><rect x="-70" y="-14" width="140" height="14" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/><rect x="-62" y="-26" width="124" height="12" fill="#f0e6c8" stroke="#2a2016" stroke-width="2"/></g>', e: e, dy: dy };
}
// ── neck + doctor scene ──
function neckScene(t, k) {
  var base = { x: 190, y: 560, s: 1.3, breath: .5 + .5 * Math.sin(t * 1.3), outfit: "womanCasual", face: { brows: "worried", mouth: "neutral", look: [.4, 0] } };
  var hd = PERSON.front(base).joints.head, nk = [hd[0] + 4, hd[1] + 56];
  var W1 = PERSON.front(Object.assign({}, base, { arms: [{ rel: [-14, 150], hand: "relaxed" }, { to: [nk[0] + 18, nk[1] + 6], bend: 1, hand: "flat" }] }));
  var reach = clamp(k == null ? 1 : k), D = PERSON.front({ x: 480, y: 600, s: 1.15, breath: .5 + .5 * Math.sin(t * 1.1 + 1), outfit: { base: "doctor", tie: false, hair: "long", fem: true }, face: { mouth: "smile", look: [-.5, 0] },
    arms: [{ to: [lerp(430, 372, reach), lerp(560, 470, reach)], bend: -1, hand: reach > .5 ? "point" : "relaxed", straight: reach > .5 }, { rel: [10, 150], hand: "relaxed" }] });
  return { svg: W1.svg + '<ellipse cx="' + nk[0] + '" cy="' + nk[1] + '" rx="22" ry="11" fill="url(#dkdark)" opacity=".9"/>' + D.svg, nk: nk };
}
function neckSkin(cx, cy) { var o = '<rect x="' + (cx - 130) + '" y="' + (cy - 130) + '" width="260" height="260" fill="#e3ab86"/><ellipse cx="' + cx + '" cy="' + (cy + 10) + '" rx="150" ry="62" fill="url(#dkdark)" opacity=".95"/>';
  for (var i = 0; i < 9; i++) { var y = cy - 40 + i * 11; o += Z.line([[cx - 120, y + Math.sin(i) * 4], [cx - 40, y - 3], [cx + 40, y + 3], [cx + 120, y - Math.sin(i) * 4]], '#3a2216', 1.4, ' opacity=".45"'); }
  for (i = 0; i < 160; i++) o += '<circle cx="' + f(cx - 110 + hash(i) * 220) + '" cy="' + f(cy - 30 + hash(i + 500) * 80) + '" r="1.3" fill="#3a2216" opacity=".35"/>';
  return o; }
function zoomC(cx, cy, r, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "zc" + (++CLIPN);
  return G('translate(' + cx + ' ' + cy + ') scale(' + f(k) + ') translate(' + (-cx) + ' ' + (-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 4) + '" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'); }

// 3 · «طب الجلد أصلاً لونه جاي منين؟» — the leg, then the skin opens into a section
shot(3, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + legsW({ dark: .8 }) + label(LG[0] + KN[0] * LG[2], LG[1] + KN[1] * LG[2], 150, 120, "اللون؟", ORANGE, at(u, .2, .5), 24) + q(520, 640, at(u, .5, .3)); });
// 4 · small cells deep down make a pigment called melanin
shot(4, fly([320, 420, .95], [300, 430, 1.0], 1.8), function (u, d, t) { return pp() + skin({ mel: .6 * at(u, .5, 1.5) }) + label(165, 495, 230, 660, "الخلايا الصبغية", ORANGE, at(u, .6, .5), 24); }, { tr: "in" });
shot([4, 1], fly([300, 430, 1.0], [MEL[0] + 40, MEL[1] - 60, 1.9], 1.8), function (u, d, t) {
  return pp() + skin({ mel: .6, active: .4 }) + label(165, 495, 230, 660, "الخلايا الصبغية", ORANGE, 1, 24) + label(MEL[0] + 30, MEL[1] - 60, MEL[0] + 120, MEL[1] - 170, "الميلانين", "#5a3418", at(u, 1.2, .5), 22);
});
// 5 · the pigment is the skin's shield, like an umbrella over each cell
shot(5, fly([MEL[0] + 40, MEL[1] - 60, 1.9], [CAPP[0], CAPP[1], 2.3], 1.8), function (u, d, t) { return pp() + skin({ mel: .6 + .4 * at(u, .2, 1.5) }) + label(CAPP[0] - 4, CAPP[1] + 2, CAPP[0] - 80, CAPP[1] - 90, "درع", OLIVE, at(u, 1.4, .5), 18); });
shot([5, 1], still(CAPP[0], CAPP[1], 2.3), function (u, d, t) {
  return pp() + skin({ mel: 1 }) + label(CAPP[0] - 4, CAPP[1] + 2, CAPP[0] - 80, CAPP[1] - 90, "درع", OLIVE, 1, 18) + G('translate(' + f(CAPP[0] + 62) + ' ' + f(CAPP[1] - 48) + ') scale(' + f(pop(at(u, .1, 1)) / 2.3) + ')', box(-150, -140, 300, 280, Z.umbrella(150, 160, .68, { sun: 1 })));
});
// 6 · «طب إيه دخل ركبتك في الموضوع؟»
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + legsW({ dark: 1 }) + label(LG[0] + KN[0] * LG[2], LG[1] + KN[1] * LG[2], 150, 120, "الركبة", ORANGE, at(u, .2, .5), 24) + q(520, 640, at(u, .5, .3)); }, { tr: "out" });
// 7 · kneeling on the floor; leaning the elbows on a desk; the skin gets rubbed and pressed
shot(7, still(320, 430, 1), function (u, d, t) { return pp() + Z.kneel(330, 560, .95, { press: at(u, .3, .6) }) + label(160, 545, 120, 330, "ضغط واحتكاك", ORANGE, at(u, .7, .5), 22); });
shot([7, 1], still(320, 480, 1.05), function (u, d, t) { var S = deskScene(t); return pp() + S.svg + Z.ell(S.e[0][0], S.e[0][1] + 2, 24, 10, "url(#dkdark)", ' opacity="' + f(.9 * at(u, .4, .8)) + '"') + Z.ell(S.e[1][0], S.e[1][1] + 2, 24, 10, "url(#dkdark)", ' opacity="' + f(.9 * at(u, .4, .8)) + '"') + label(S.e[0][0], S.e[0][1] + 2, 110, S.dy - 170, "الكوع", ORANGE, at(u, .6, .5), 22); });
shot([7, 2], still(300, 430, 1.0), function (u, d, t) { return pp() + skin({ mel: .6, rub: at(u, 0, .4) }) + chip("حك", 320, 150, ORANGE, at(u, .2, .3)); }, { tr: "in" });
// 8 · the skin reads the rubbing as an attack… the cells work harder… and make more pigment
shot(8, still(300, 430, 1.0), function (u, d, t) { return pp() + skin({ mel: .6, rub: 1 }) + chip("هجوم!", 320, 150, ORANGE, at(u, .1, .3), 26); });
shot([8, 1], fly([300, 430, 1.0], [MEL[0] + 40, MEL[1] - 50, 1.8], 1.8), function (u, d, t) { return pp() + skin({ mel: .7, active: at(u, .3, .8) }) + label(MEL[0], MEL[1], MEL[0] + 130, MEL[1] + 90, "شغالة زيادة", ORANGE, at(u, 1.3, .5), 20); });
shot([8, 2], fly([MEL[0] + 40, MEL[1] - 50, 1.8], [300, 430, 1.0], 1.8), function (u, d, t) { return pp() + skin({ mel: .7 + .3 * at(u, .2, 1.2), active: 1 }) + chip("صبغة أكتر", 320, 150, ORANGE, at(u, .8, .3)); });
// 9 · day after day… the spot gets darker, little by little
var STEPS = ["الأول", "بعد شهور", "بعد سنين"];
function darkSteps(u, n0) { var s = ""; for (var i = 0; i < 3; i++) { var k = i < n0 ? 1 : at(u, (i - n0) * .9 + .1, .4); if (k <= 0) continue; var cx = 110 + i * 205;
  s += box(cx - 95, 180, 190, 360, Z.legs(95 - KN[0] * 2.4, 180 - KN[1] * 2.4, 2.4, { dark: [0, .5, 1][i] }), k) + chip(STEPS[i], cx, 590, MUTE, k); } return s; }
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + darkSteps(u, 0); }, { tr: "out" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + darkSteps(9, 3) + arrow(140, 660, 500, 660, ORANGE, 5, at(u, .1, 1)); });
// 10 · the skin defends itself another way: it gets thicker
shot(10, still(300, 440, 1.0), function (u, d, t) { return pp() + skin({ mel: .9, thick: .4 * at(u, .5, 2) }); }, { tr: "in" });
shot([10, 1], fly([300, 440, 1.0], [250, 300, 1.6], 1.8), function (u, d, t) { return pp() + skin({ mel: .9, thick: .4 + .6 * at(u, 0, 1.2) }) + chip("بيتخن", 230, 140, ORANGE, at(u, .6, .3), 26); });
// 11 · it piles up dead cells, like the callus on your foot
shot(11, still(250, 300, 1.6), function (u, d, t) { return pp() + skin({ mel: .9, thick: 1 }) + label(140, 240, 160, 150, "خلايا ميتة", MUTE, at(u, .2, .5), 18); });
shot([11, 1], fly([250, 300, 1.6], [320, 400, 1.0], 1.8), function (u, d, t) { return pp() + skin({ mel: .9, thick: 1, dry: .4 }) + box(400, 20, 220, 200, Z.heelCallus(37, -62, 1.0), at(u, .6, 1)) + label(400 + 37 + 108, 20 - 62 + 150, 380, 260, "الكالو", BLUE, at(u, 1.3, .5), 20); });
// 12 · that dry layer looks dull and darker than what's under it
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + box(30, 60, 580, 320, Z.skinCut(260, 380, .9, { thick: 0, light: 1, mel: .5 })) + chip("ناعمة: بتلمع", 520, 90, OLIVE, at(u, .2, .3), 20); }, { tr: "out" });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + box(30, 60, 580, 320, Z.skinCut(260, 380, .9, { thick: 0, light: 1, mel: .5 })) + chip("ناعمة: بتلمع", 520, 90, OLIVE, 1, 20) +
  box(30, 410, 580, 320, Z.skinCut(260, 380, .9, { thick: 1, light: 1, dry: 1, mel: .9 }), at(u, 0, .6)) + chip("ناشفة: باهتة", 510, 440, ORANGE, at(u, .5, .3), 20); });
// 13 · if the loofah removes that layer… why does the knee get darker?
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kneeZ({ dark: 1, dry: .6 }) + scrub(t) + scrubArcs(at(u, .2, .4)); }, { tr: "out" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kneeZ({ dark: 1 + .1 * Math.sin(t * 3), dry: .3 }) + scrub(t, 20) + chip("أغمق؟", 470, 620, ORANGE, at(u, .1, .3), 28) + q(150, 680, at(u, .3, .3)); });
// 14 · the link-in-bio hook: the knee blurs, the phone comes up, the finger taps the link; 15 · back to the loofah
function hookScene(t) { return kneeZ({ dark: 1, dry: .3 }) + scrub(t, 20); }
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(t), u, { phase: "in" }); });
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(t), u, { phase: "out" }); });
// 15 · hard scrubbing is more rubbing… which means more pigment
shot([15, 1], still(300, 430, 1.0), function (u, d, t) { return pp() + skin({ mel: .7, rub: 1, thick: .5 }) + Z.loofah(300 + Math.sin(t * 6) * 26, 150, .8, 0); }, { tr: "in" });
shot([15, 2], still(300, 430, 1.0), function (u, d, t) { return pp() + skin({ mel: .7 + .3 * at(u, .1, 1), active: 1, rub: 1, thick: .5 }) + Z.loofah(300 + Math.sin(t * 6) * 26, 150, .8, 0) + cross(560, 110, 1, at(u, .5, .6)); });
// 16 · lemon doesn't lighten: it irritates, and with the sun it darkens more
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.lemon(320, 400, 1.05) + chip("بيفتّح؟", 320, 150, BLUE, at(u, .2, .3), 26); }, { tr: "out" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.lemon(320, 400, 1.05) + cross(160, 150, 1.4, at(u, 0, .6)) + chip("بيهيّج الجلد", 330, 680, ORANGE, at(u, .4, .3), 24); });
shot([16, 2], fly(W, [380, 300, 1.25], 1.8), function (u, d, t) { return pp() + Z.lemon(320, 400, 1.05) + cross(160, 150, 1.4, 1) + Z.sun(510, 130, at(u, .1, .8)) + chip("+ الشمس = أغمق", 380, 520, ORANGE, at(u, 1.0, .3), 22); });
// 17 · «طب أعمل إيه؟»
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + legsW({ dark: .8 }) + q(520, 640, at(u, .1, .3)); }, { tr: "out" });
// 18 · exfoliate gently, only twice a week… patch test first
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var a = t * 1.2; return pp() + kneeZ({ dark: .8 }) + Z.loofah(300 + Math.cos(a) * 40, 300 + Math.sin(a) * 26, 1.05, -18) + chip("بهدوء", 470, 640, OLIVE, at(u, .3, .3), 26); });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 300, 1.1, { on: u > 1 ? [1, 4] : u > .5 ? [1] : [] }) + chip("مرتين بس", 320, 520, ORANGE, at(u, .8, .3), 26); }, { tr: "in" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 300, 1.1, { on: [1, 4] }) + chip("جربي على حتة صغيرة الأول", 320, 560, OLIVE, at(u, .2, .3), 22) + check(320, 650, .8, at(u, .8, .6), OLIVE); });
// 19 · moisturise every night on damp skin, with urea or lactic acid
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { var s = ""; for (var i = 0; i < 7; i++) { var p = (t * .5 + i / 7) % 1; s += G("", Z.drop(140 + (i * 67) % 380, 90 + p * 600, 9), p > .85 ? (1 - p) / .15 : 1); }
  return pp() + kneeZ({ dark: .8, shine: at(u, .2, 1.2) }) + s + chip("مبلول", 470, 640, BLUE, at(u, .3, .3), 26); }, { tr: "out" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kneeZ({ dark: .75, shine: 1 }) + '<rect x="-100" y="-100" width="840" height="986" fill="#eee5d0" opacity="' + f(.75 * at(u, 0, .4)) + '"/>' + G('translate(320 380) scale(' + f(pop(at(u, .1, 1))) + ')', Z.jar(0, 0, 1.6)); });
// 20 · stop leaning on your elbow and kneeling on the tiles… use a cushion
shot(20, still(320, 430, 1), function (u, d, t) { return pp() + Z.kneel(330, 560, .95, { press: 1, dark: .5 }) + cross(520, 150, 1.2, at(u, .8, .6)); }, { tr: "out" });
shot([20, 1], still(320, 430, 1), function (u, d, t) { return pp() + Z.kneel(330, 560, .95, { cushion: at(u, 0, .9), dark: .5 }) + check(520, 150, 1.2, at(u, .8, .6), OLIVE) + label(190, 525, 140, 330, "مخدة", OLIVE, at(u, 1.0, .5), 24); });
// 21 · the skin renews itself about every month… give it a few weeks, and the colour comes back closer
shot(21, still(300, 440, 1), function (u, d, t) { return pp() + skin({ mel: .6, renew: 1 }) + chip("حوالي شهر", 320, 150, OLIVE, at(u, .3, .3), 26); }, { tr: "in" });
shot([21, 1], still(300, 440, 1), function (u, d, t) { return pp() + skin({ mel: .6 - .2 * at(u, .2, 1.5), renew: 1 }) + chip("كام أسبوع", 320, 150, OLIVE, at(u, .1, .3), 26); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + legsW({ dark: 1 - .7 * at(u, .2, 2.2), darkFar: .7 }) + chip("بيقرّب من باقي الرجل", 320, 720, OLIVE, at(u, .8, .3), 22); }, { tr: "out" });
// 22 · dark neck or armpits → see the (woman) doctor: it can be a sign of insulin resistance
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { var S = neckScene(t, 0); return pp() + S.svg + zoomC(470, 180, 120, neckSkin(470, 180), at(u, .3, 1)) + label(S.nk[0] - 14, S.nk[1], 70, 470, "الرقبة", ORANGE, at(u, .8, .5), 22); });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { var S = neckScene(t, at(u, .1, 1)); return pp() + S.svg + zoomC(470, 180, 120, neckSkin(470, 180)) + chip("الدكتورة", 480, 650, BLUE, at(u, .3, .3), 22); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { var S = neckScene(t, 1); return pp() + S.svg + zoomC(470, 180, 120, neckSkin(470, 180)) + chip("مقاومة الإنسولين؟", 480, 720, BLUE, at(u, .1, .3), 22); });
// 23 · bottom line: less rubbing, gentle exfoliation, moisture every day, patience
var TIPS = [["حك أقل", ORANGE], ["تقشير بهدوء", OLIVE], ["ترطيب كل يوم", BLUE], ["وصبر", INK]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 340, 470 + k * 66, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 22) + check(160, 470 + k * 66, .45, k === i ? at(u0, .2, .5) : 1, INK); return s; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.legs(300, 300, .85, { dark: .4 }); }, { tr: "out" });
for (var c23 = 1; c23 <= 4; c23++) (function (c) { shot([23, c], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.legs(300, 300, .85, { dark: .4 }) + '<rect x="90" y="420" width="460" height="300" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2" opacity=".92"/>' + tips(c - 1, u); }); })(c23);
// 24 · odd fact: about the same number of pigment cells in everyone… only the amount of pigment differs
function tones(n, u) { var s = "", L = ["فاتحة", "قمحي", "سمرا"]; for (var i = 0; i < 3; i++) { var k = i < n ? 1 : at(u, (i - n) * .5, .4); if (k <= 0) continue; var y = 30 + i * 245;
  s += box(30, y, 580, 225, Z.skinCut(240, 125, .43, { tone: [.05, .5, 1][i], mel: .9 }), k) + chip(L[i], 540, y + 40, MUTE, k, 20); } return s; }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tones(0, u); }, { tr: "out" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { var s = pp() + tones(3, 0); for (var i = 0; i < 3; i++) s += chip("٦ خلايا صبغية", 530, 30 + i * 245 + 190, ORANGE, at(u, .1 + i * .2, .3), 18); return s; });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { var s = pp() + tones(3, 0); for (var i = 0; i < 3; i++) s += chip("٦ خلايا صبغية", 530, 30 + i * 245 + 190, ORANGE, 1, 18); return s + arrow(600, 60, 600, 700, ORANGE, 5, at(u, .1, 1)) + chip("صبغة أكتر", 560, 745, ORANGE, at(u, .8, .3), 18); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the legs, the knee darker. line 1: the loofah scrubbing the knee, and the dark stays
  var s = Z.DEFS;
  if (li === 0) s += Z.legs(304, 360, 1.05, { dark: 1, darkFar: .7 }) + label(304 + KN[0] * 1.05, 360 + KN[1] * 1.05, 140, 100, "أغمق", ORANGE, 1, 22);
  else s += Z.legs(304 - KN[0] * 2.4, 330 - KN[1] * 2.4, 2.4, { dark: 1, dry: .5 }) + Z.loofah(290 + Math.sin(t * 6) * 36, 290, .9, -18);
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.legs(90, 150, .26, { dark: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.legs(120, 150, .5, { dark: 1 }) + Z.skinCut(400, 150, .45, { mel: .9, thick: .6, active: 1 }) +
    callout("1", 60, 60, ease(u / .3)) + callout("2", 330, 200, ease(u / .3 - .5)) + callout("3", 300, 50, ease(u / .3 - 1)) + callout("4", 200, 240, ease(u / .3 - 1.5));
};
