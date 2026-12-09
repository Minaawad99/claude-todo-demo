window.CHUNKS = [[0.0, 0.2, 0.3647, 0.4941, 0.6706, 0.8235], [0.0, 0.3226, 0.6129], [0.0, 0.4194], [0.0], [0.0, 0.4783], [0.0, 0.4857, 0.8429], [0.0, 0.4118, 0.7059], [0.0, 0.4184, 0.6122, 0.8061], [0.0, 0.4384, 0.5753], [0.0, 0.2258, 0.7419], [0.0, 0.4262, 0.7541], [0.0, 0.5079], [0.0, 0.4], [0.0, 0.3276, 0.6724], [0.0, 0.2941, 0.5882, 0.8039], [0.0], [0.0, 0.4237, 0.661], [0.0, 0.3333, 0.6957], [0.0, 0.3333, 0.75], [0.0, 0.5484], [0.0, 0.3548], [0.0, 0.5294], [0.0, 0.3778], [0.0, 0.1562, 0.3542, 0.5625, 0.7917], [0.0, 0.0978, 0.3261, 0.6848, 0.8152], [0.0, 0.525], [0.0, 0.6136]];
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

// ── «الأكل اللي بينوّر البشرة» — shots. Drawings in draw.js (GF.*, traced from real photos, see ../refs/SOURCES.md);
// the woman is the user's own Gemini pictures (../gemini/), kept alive here: she breathes, the glow pulses, sparkles turn.
// Camera: the «طب إزاي؟» move — still on a drawing, then an eased ~1.8 s fly onto the part being talked about.
var Z = GF, C = Z.C, RED = C.RED;
// the Gemini pictures fade into the panel paper at their edges (their own paper is a shade different)
var PMASK = '<defs><radialGradient id="gfpmg" cx=".5" cy=".46" r=".6"><stop offset="0" stop-color="#fff"/><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<mask id="gfpm" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#gfpmg)"/></mask></defs>';
function pp() { return paper() + Z.DEFS + PMASK; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }

// ── the Gemini pictures (1449×2576). pic(): full panel width, alive (a slow breath and a little drift)
var GEM = "../gemini/", PW = 640, PH = PW * 2576 / 1449;
function pic(name, t, o) { o = o || {}; var w = o.w || PW, h = w * 2576 / 1449, x = o.x == null ? 320 : o.x, y = o.y == null ? 393 : o.y, br = 1 + .006 * Math.sin(t * 1.6 + (o.seed || 0));
  return G('translate(' + f(x) + ' ' + f(y + 2 * Math.sin(t * .8)) + ') scale(' + f(br) + ')', '<image href="' + GEM + name + '.jpg" x="' + f(-w / 2) + '" y="' + f(-h / 2 + (o.dy || 0)) + '" width="' + f(w) + '" height="' + f(h) + '" mask="url(#gfpm)"/>'); }
// the warm glow from within, over her face (screen blend so it lightens like light, not paint)
function glow(x, y, r, k, t) { if (k <= 0) return ""; var p = .75 + .25 * Math.sin(t * 2.2);
  return '<g data-flat="1" style="mix-blend-mode:screen" opacity="' + f(k * p) + '"><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#ffc66b" opacity=".45" filter="url(#gfsoft8)"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * .55) + '" fill="#ffe2a8" opacity=".35" filter="url(#gfsoft8)"/></g>'; }
function sparkle(x, y, s, t, ph) { var k = .5 + .5 * Math.sin(t * 3 + (ph || 0)); if (k < .05) return ""; s *= .6 + .5 * k;
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(t * 30 + (ph || 0) * 40) + ') scale(' + f(s) + ')', '<path d="M0 -20 Q2 -2 20 0 Q2 2 0 20 Q-2 2 -20 0 Q-2 -2 0 -20Z" fill="#fff6d8" stroke="#b8862e" stroke-width="1.4"/>', k); }
// a photo print holding one Gemini picture, face centred in the frame
function print(name, x, y, w, h, cap, rot, t, seed) { var iw = w * 1.45, ih = iw * 2576 / 1449;
  var inner = G('scale(' + f(1 + .008 * Math.sin(t * 1.5 + (seed || 0))) + ')', '<image href="' + GEM + name + '.jpg" x="' + f(-iw / 2) + '" y="' + f(-ih * .39) + '" width="' + f(iw) + '" height="' + f(ih) + '"/>');
  return Z.photo(x, y, w, h, inner, cap, rot); }
// before → after: the golden line sweeps right to left, the after picture is revealed behind it
function wipe(k, t) { var wx = 640 - 640 * k, id = "gfwp";
  return pic("woman-before", t, { dy: 0 }) + '<clipPath id="' + id + '"><rect x="' + f(wx) + '" y="-200" width="' + f(700) + '" height="1200"/></clipPath><g clip-path="url(#' + id + ')">' + pic("woman-after", t) + glow(336, 250, 170, .6, t) + '</g>' +
    (k > 0 && k < 1 ? '<rect x="' + f(wx - 3) + '" y="-20" width="6" height="830" fill="#f2b632" stroke="' + INK + '" stroke-width="1.5"/>' : ''); }

// 3 · «أول أكلة: الجزر.»
shot(3, still(300, 400, 1), function (u, d, t) { return pp() + G('rotate(' + f(1.5 * Math.sin(t * .9)) + ' 330 470)', Z.carrot(210, 330, 1.25, { rot: 42 })) + label(330, 470, 470, 650, "الجزر", ORANGE, at(u, .2, .5), 26); }, { tr: "out" });
// 4 · the colour comes from a pigment: carotene. The slice, then the molecule draws in above it
shot(4, camPath([320, 440, 1.1], [[.3, 1.8, [320, 393, 1]]]), function (u, d, t) {
  return pp() + Z.carrotSlice(320, 560, 2.2, { pig: at(u, .2, 1) }) + Z.betaCarotene(320, 200, 1.6, { k: at(u, 1.2, 1.6), glow: at(u, 2.4, .8) }) + chip("بيتا كاروتين", 320, 330, ORANGE, at(u, 2.6, .4));
}, { tr: "in" });
// 5 · the gut takes it in, the blood carries it… to the skin, where it settles
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, 1.4);
  return pp() + Z.villi(40, 230, 1.0, { pig: 1, inside: k, flow: 0 }) + label(180, 300, 120, 120, "الأمعاء", OLIVE, at(u, .4, .5), 24); }, { tr: "out" });
shot([5, 1], fly(W, [360, 560, 1.35], 1.8), function (u, d, t) {
  return pp() + Z.villi(40, 230, 1.0, { pig: 1, inside: 1, flow: at(u, 0, 1) }) + label(180, 300, 120, 120, "الأمعاء", OLIVE, 1, 24) + label(520, 576, 480, 700, "الدم", RED, at(u, .9, .5), 24); });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.skinCut(40, 180, 1.0, { carot: at(u, .2, 1.6), flow: 1, hi: "epi" }) + label(300, 260, 160, 100, "البشرة", ORANGE, at(u, .3, .5), 24) + label(480, 560, 470, 740, "الكاروتين", ORANGE, at(u, 1.1, .5), 24); }, { tr: "in" });
// 6 · the result: a light golden tone, like a glow from within (the Gemini picture)
shot(6, camPath([320, 393, 1], [[.4, 2.4, [330, 300, 1.25]]]), function (u, d, t) {
  var g = at(u, .3, 1.4);
  return pp() + pic("woman-glow", t) + glow(336, 250, 190, g, t) + sparkle(470, 190, 1.1 * g, t, 0) + sparkle(505, 240, .7 * g, t, 1.7) + sparkle(160, 300, .8 * g, t, 3.1);
}, { tr: "out" });
// 7 · three portions a day… six weeks… the difference showed in the photos
shot(7, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.plate(320, 300, 1.3, G("", Z.carrot(-150, -10, .55, { leaves: false, rot: -4 }), at(u, .2, .4)) + G("", Z.kiwi(60, -10, .45), at(u, .6, .4)) + G("", Z.tomato(140, -14, .9), at(u, 1.0, .4)));
}, { tr: "out" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.plate(320, 300, 1.3, Z.carrot(-150, -10, .55, { leaves: false, rot: -4 }) + Z.kiwi(60, -10, .45) + Z.tomato(140, -14, .9)) + chip("×٣ في اليوم", 320, 470, ORANGE, at(u, .1, .4), 26);
});
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.min(6, 1 + Math.floor(at(u, 0, 1.4) * 5.99));
  return pp() + Z.calendar(320, 380, 1.6, ["١", "٢", "٣", "٤", "٥", "٦"][n - 1]) + chip("أسابيع", 320, 640, ORANGE, at(u, .2, .4), 26); }, { tr: "in" });
shot([7, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .3, 1.6);
  return pp() + wipe(k, t) + chip("قبل", 520, 720, "#6d6a64", 1 - at(u, 1.2, .3)) + chip("بعد ٦ أسابيع", 140, 720, ORANGE, at(u, 1.4, .4)); }, { tr: "out" });
// 8 · people found this colour more attractive and healthier than a sun tan (Gemini: the same woman twice)
shot(8, camPath([320, 393, 1], [[.6, 2.2, [420, 350, 1.12]]]), function (u, d, t) {
  return pp() + pic("tan-vs-carotene", t, { y: 380 }) + glow(495, 230, 140, at(u, 1.6, 1), t) + chip("سُمرة الشمس", 160, 700, "#8a5a40", at(u, .2, .4)) + chip("لون الكاروتين", 490, 700, ORANGE, at(u, .8, .4)) + check(600, 150, .7, at(u, 2.6, .6), OLIVE);
}, { tr: "out" });
// 9 · the problem: carotene doesn't dissolve in water… it dissolves in fat
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.carrotSlice(320, 420, 2.4, { pig: 1 }) + q(320, 250, at(u, .1, .4), 150); }, { tr: "out" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.glassWater(200, 360, 1.1) + Z.oilDrop(490, 430, 1.5, { k: 0 }) + chip("مية", 200, 680, BLUE, at(u, .1, .4)) + cross(200, 330, 1.2, at(u, .7, .6)); }, { tr: "in" });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.glassWater(200, 360, 1.1) + Z.oilDrop(490, 430, 1.5, { k: at(u, 0, 1.2) }) + chip("مية", 200, 680, BLUE, 1) + cross(200, 330, 1.2, 1) + chip("دهون", 490, 680, ORANGE, at(u, .2, .4)) + check(490, 610, .8, at(u, .9, .6), OLIVE); });
// 10 · eat lots of carrots… and only a little gets in
function villiLow(t) { return Z.villi(40, 230, 1.0, { pig: 1, inside: .15 }); }
shot(10, camPath([320, 393, 1], [[1.6, 1.8, [330, 330, 1.3]]]), function (u, d, t) { return pp() + villiLow(t) + chip("بحتة صغيرة", 320, 700, ORANGE, at(u, 2.6, .4)); }, { tr: "out" });
// 11 · the link-in-bio hook (shared LINKHOOK): blur, a phone in a hand, a finger taps the link
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(villiLow(t), u, { phase: "in" }); });
// 12 · back to the problem: the phone drops away… and the fix: avocado
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(villiLow(t), u, { phase: "out" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + G("", Z.avocado(470, 420, 1.15, { rot: 10 + 3 * Math.sin(t) }), at(u, .1, .5)) + G("", Z.avocado(210, 380, 1.55, { half: 1, oil: 1 }), at(u, .4, .5)) + label(250, 470, 330, 660, "دهون صحية", OLIVE, at(u, 1.0, .5), 24);
}, { tr: "in" });
// 13 · its healthy fat catches the carotene and carries it into the blood
shot(13, camPath(W, [[2.2, 1.8, [380, 560, 1.4]]]), function (u, d, t) {
  return pp() + Z.villi(40, 230, 1.0, { pig: 1, fat: 1, inside: at(u, .4, 1.6), flow: at(u, 1.6, 1) }) + label(70, 270, 120, 110, "دهون + كاروتين", OLIVE, at(u, .3, .5), 22) + label(520, 576, 480, 700, "الدم", RED, at(u, 2.6, .5), 24);
}, { tr: "in" });
// 14 · Ohio State: carrots with avocado → about six times more carotene
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.carrot(200, 400, .9, { leaves: false, rot: -8 }) + T("+", 340, 420, 90, INK, 800) + Z.avocado(470, 400, 1.0, { half: 1 }); }, { tr: "out" });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.8);
  return pp() + Z.bars(320, 300, 1.4, { k: k }) + Z.carrot(120, 590, .45, { leaves: false }) + Z.carrot(350, 590, .45, { leaves: false }) + Z.avocado(520, 590, .5, { half: 1 }) +
    G("", N("×6", 430, 200, 92, ORANGE), at(u, 1.6, .4)); }, { tr: "in" });
// 15 · third food: kiwi
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.kiwi(250, 470, 1.8, { c: 0 }) + Z.kiwi(520, 640, .7, { whole: 1, rot: 8 * Math.sin(t) }) + label(250, 470, 470, 200, "الكيوي", OLIVE, at(u, .2, .5), 26); }, { tr: "out" });
// 16 · packed with vitamin C… the body needs it to build collagen
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.kiwi(250, 470, 1.8, { c: at(u, .1, 1.2) }) + Z.kiwi(520, 640, .7, { whole: 1 }) + G("", Z.vitC(470, 170, 1.15), at(u, .5, .6)); });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinCut(40, 180, 1.0, { hi: "derm" }) + label(260, 420, 150, 690, "الكولاجين", ORANGE, at(u, .2, .5), 24); }, { tr: "in" });
// collagen as a net: three triple helices crossing, gently swaying
function net(t, y) { y = y || 393; var s = ""; [[-24, -60], [18, 40], [62, 0]].forEach(function (r, i) { s += G('rotate(' + f(r[0] + 2 * Math.sin(t * .7 + i)) + ' 320 ' + y + ') translate(0 ' + r[1] + ')', Z.collagen(320, y, 1.25, { k: 1, ties: 1 })); });
  return '<clipPath id="gfnet"><circle cx="320" cy="' + y + '" r="250"/></clipPath><g clip-path="url(#gfnet)">' + s + '</g><circle cx="320" cy="' + y + '" r="250" fill="none" stroke="' + INK + '" stroke-width="2.4"/>'; }
// 17 · collagen is the net holding the skin up from inside
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + net(t) + chip("شبكة", 320, 620, ORANGE, at(u, .3, .4)); }, { tr: "in" });
shot([17, 1], fly(W, [280, 430, 1.5], 1.8), function (u, d, t) { return pp() + Z.skinCut(40, 180, 1.0, { hi: "derm" }) + label(260, 420, 150, 690, "الكولاجين", ORANGE, 1, 24); }, { tr: "out" });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + net(t) + chip("مشدود", 320, 620, OLIVE, at(u, .1, .4)) + check(450, 620, .6, at(u, .5, .6), OLIVE); });
// 18 · without vitamin C, the threads can't be tied
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 1.6, 1.8);
  return pp() + chip("من غير فيتامين سي", 320, 70, "#6d6a64", at(u, .1, .4)) + Z.collagen(320, 200, 1.2, { k: .15 }) + chip("مع فيتامين سي", 320, 400, ORANGE, at(u, 1.4, .4)) + G("", Z.collagen(320, 540, 1.2, { k: k, ties: k }), at(u, 1.4, .4)); }, { tr: "out" });
// 19 · but the threads themselves… what are they made of?
shot(19, fly(W, [320, 300, 1.8], 1.8), function (u, d, t) { return pp() + Z.collagen(320, 300, 1.2, { k: 1, ties: 1 }) + q(500, 260, at(u, 1.4, .4), 110); });
// 20 · protein… and here come the lentils
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.amino(320, 380, 1.4, { k: 0 }) + chip("بروتين", 320, 600, ORANGE, at(u, .1, .4)); }, { tr: "in" });
shot([20, 1], camPath([320, 420, 1.2], [[.3, 1.8, W]]), function (u, d, t) { return pp() + Z.lentils(320, 420, 1.45) + label(320, 330, 470, 150, "عدس", ORANGE, at(u, .6, .5), 26); }, { tr: "out" });
// 21 · lentils give amino acids, the bricks collagen is built from
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.amino(320, 220, 1.4, { k: 0 }) + Z.amino(320, 430, 1.4, { k: at(u, .6, 1.6) }) + chip("أحماض أمينية", 320, 620, OLIVE, at(u, .2, .4)); }, { tr: "in" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.amino(320, 200, 1.4, { k: 1 }) + G("", Z.collagen(320, 470, 1.1, { k: at(u, .4, 1.4), ties: at(u, 1.2, 1) }), at(u, .2, .4)) + chip("الطوب", 520, 320, ORANGE, at(u, .1, .4)); });
// 22 · and keratin, what your hair and nails are made of
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hairLock(170, 400, 1.3) + Z.nailTip(440, 430, 1.5) + label(180, 300, 150, 110, "الشعر", OLIVE, at(u, 1.2, .5), 24) + label(440, 360, 520, 120, "الضافر", OLIVE, at(u, 1.8, .5), 24) + chip("كيراتين", 320, 720, ORANGE, at(u, .2, .4)); }, { tr: "out" });
// 23 · bottom line: four foods, four jobs, one after the other
var FOUR = [
  function (t) { return Z.carrot(170, 170, .55, { leaves: false, rot: -10 }); },
  function (t) { return Z.avocado(470, 175, .75, { half: 1 }); },
  function (t) { return Z.kiwi(170, 480, .8, { c: 1 }); },
  function (t) { return Z.lentils(470, 490, .62); }],
  JOBS = [["اللون", ORANGE, 170, 290], ["بيدخّله", OLIVE, 470, 290], ["بيربط", BLUE, 170, 610], ["بيبني", RED, 470, 610]];
function four(n, u, t) { var s = ""; for (var i = 0; i < 4; i++) { var a = i < n ? 1 : i === n ? at(u, 0, .4) : 0; if (a <= 0) continue; s += G("", FOUR[i](t), a) + chip(JOBS[i][0], JOBS[i][2], JOBS[i][3], JOBS[i][1], i === n ? at(u, .3, .4) : 1, 22); } return s; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + four(-1, u, t) + q(320, 440, at(u, .1, .3), 120); }, { tr: "out" });
for (var j = 0; j < 4; j++) (function (j) { shot([23, j + 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + four(j, u, t); }); })(j);
// 24 · the weirdest: too many carrots can turn your palm orange… harmless, and it fades
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.palm(300, 400, .9, { orange: 0 }) + q(520, 220, at(u, .1, .3), 110); }, { tr: "out" });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.palm(300, 400, .9, { orange: at(u, .1, 1.6) }) + label(300, 470, 500, 680, "كف الإيد", ORANGE, at(u, .8, .5), 22); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.palm(300, 400, .9, { orange: 1 }) + chip("مش خطر", 320, 110, OLIVE, at(u, .1, .4), 26) + check(450, 110, .6, at(u, .4, .6), OLIVE); });
shot([24, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.palm(300, 400, .9, { orange: 1 - at(u, .1, 1.8) }) + chip("مش خطر", 320, 110, OLIVE, 1, 26) + check(450, 110, .6, 1, OLIVE); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the user's Gemini video is laid into this box after the render (../README.md), so the card leaves it blank.
  // line 1: the study — before / after prints of the same woman
  if (li === 0) return Z.DEFS;
  var u = t - LN[1].start;
  return Z.DEFS + G("", print("woman-before", 180, 300, 230, 300, "قبل", -5, t, 0), at(u, 0, .5)) + G("", print("woman-after", 440, 320, 230, 300, "بعد ٦ أسابيع", 5, t, 1) + glow(440, 290, 120, .7, t), at(u, .8, .5));
};
SCENE.bumper = function (u, t) { return Z.DEFS + G('rotate(' + f(6 * Math.sin(t * 2)) + ' 90 150)', Z.carrot(100, 140, .28, { leaves: true, rot: 40 })); };
SCENE.outro = function (svg, u, t) {
  fixAsk();
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.carrot(80, 130, .3, { leaves: false, rot: -10 }) + Z.avocado(230, 150, .5, { half: 1 }) + Z.kiwi(375, 150, .5, { c: 1 }) + Z.lentils(520, 165, .36) +
    callout("1", 70, 50, ease(u / .3)) + callout("2", 230, 50, ease(u / .3 - .5)) + callout("3", 375, 50, ease(u / .3 - 1)) + callout("4", 520, 50, ease(u / .3 - 1.5));
};
// the ask box speaks to a woman, like the script («قوليلنا، عايزة تعرفي…»)
function fixAsk() { var a = document.querySelector("#ask .l1"), b = document.querySelector("#ask .l2"); if (a) a.textContent = "قوليلنا…"; if (b) b.textContent = "عايزة تعرفي"; }
document.addEventListener("DOMContentLoaded", fixAsk);
