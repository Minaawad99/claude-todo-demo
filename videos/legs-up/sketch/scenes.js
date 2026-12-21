window.CHUNKS = [[0.0, 0.2317, 0.439, 0.6341, 0.8659], [0.0, 0.5789], [0.0, 0.5], [0.0, 0.4194], [0.0, 0.3478, 0.6304], [0.0, 0.3091, 0.6909], [0.0, 0.3913, 0.6739], [0.0, 0.4], [0.0, 0.3649, 0.6351], [0.0, 0.254, 0.5079, 0.7619], [0.0, 0.3611], [0.0, 0.25, 0.5147, 0.7941], [0.0, 0.5306], [0.0, 0.3333, 0.6087], [0.0, 0.2258, 0.629], [0.0, 0.4792], [0.0, 0.2687, 0.5672], [0.0, 0.4082, 0.7347], [0.0, 0.3273, 0.7455], [0.0, 0.2235, 0.4941, 0.6706], [0.0, 0.4906, 0.7358], [0.0, 0.4098, 0.6721], [0.0, 0.2577, 0.4433, 0.7216], [0.0, 0.1613, 0.4086, 0.6344, 0.8387], [0.0, 0.3243, 0.5135, 0.7027], [0.0, 0.4872], [0.0, 0.6304]];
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

// ── «رفع الرجلين بعد العلاقة» — shots. Drawings in draw.js (LU.*), the woman from the shared person kit.
// Camera: the «طب إزاي؟» move — the frame holds dead still on one drawing, then flies (eased, ~1.8 s) onto the part being
// talked about and later back out. The life is in the drawings: sperm tails beat, she breathes, curtains sway, stars twinkle.
var Z = LU, GREY = "#6d6a64";
function pp() { return paper() + Z.DEFS; }
var W = [320, 420, 1], VAG = [320, 660, 1.7], CERV = [320, 540, 1.9], TUB = [190, 300, 1.6], UTR = [320, 420, 1.35], ROOM = [320, 393, 1], LEGS = [450, 330, 1.5];
var X0 = 320, Y0 = 560, S0 = .6;
function rpX(ix, iy) { return Z.rp(X0, Y0, S0, [ix, iy]); }
function U(o) { return Z.repro(X0, Y0, S0, o); }
function lb(ix, iy, lx, ly, txt, col, k, sz) { var p = rpX(ix, iy); return label(p[0], p[1], lx, ly, txt, col, k, sz || 24); }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.75) + '" rx="9" fill="' + col + '"/>' + T(txt, 0, sz * .33, sz, "#fbf8f1", 800)); }
function bigQ(x, y, r, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * (1 + .03 * Math.sin(window.__t * 3))) + ')', '<circle r="' + r + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + T("؟", 0, r * .45, r * 1.3, ORANGE, 800)); }
function face(cx, cy, s, fc) { var hip = cy + 166 * s; return PERSON.front({ x: cx, y: hip, s: s, outfit: Z.PJ, face: fc, breath: (Math.sin(window.__t * 1.5) + 1) / 2, head: { tilt: 2 * Math.sin(window.__t * .9) } }).svg; }
function strands(cx, cy, s) { var t = window.__t || 0, g = "", i;
  for (i = 0; i < 260; i++) { var sd = i % 2 ? 1 : -1, u = Z.rnd(i * 1.7), x0 = cx + sd * (2 + u * 19) * s, y0 = cy - (25 - u * 6) * s, x1 = cx + sd * (19 + u * 9 + Z.rnd(i * 3.1) * 5) * s, y1 = cy + (58 + Z.rnd(i * 2.3) * 34) * s, sw = Math.sin(t * .9 + i) * 1.5;
    g += '<path d="M' + f(x0) + ' ' + f(y0) + ' C' + f(x0 + sd * 16 * s) + ' ' + f(cy - 12 * s) + ' ' + f(x1 + sw - sd * 2 * s) + ' ' + f(cy + 20 * s) + ' ' + f(x1 + sw) + ' ' + f(y1) + '" stroke="' + ["#2a1810", "#3b2519", "#4e3222", "#6a4530"][i % 4] + '" stroke-width="' + (0.9 + Z.rnd(i * 5) * 1.4).toFixed(2) + '" fill="none" opacity=".75"/>'; }
  for (i = 0; i < 46; i++) { var sd2 = i % 2 ? 1 : -1, v = Z.rnd(i * 9.1), xs = cx + sd2 * (12 + v * 12) * s, ys = cy - 8 * s + Z.rnd(i * 4) * 50 * s;
    g += '<path d="M' + f(xs) + ' ' + f(ys) + ' q' + f(sd2 * 3 * s) + ' ' + f(9 * s) + ' ' + f(sd2 * 4 * s) + ' ' + f(20 * s) + '" stroke="#b78a62" stroke-width="1.3" fill="none" opacity="' + (.25 + v * .35).toFixed(2) + '"/>'; }
  return g; }
function worried(t) { return face(320, 300, 5, { brows: "worried", mouth: "frown", look: [.15 * Math.sin(t * .7), .1], eyes: Math.sin(t * 2.1) > .97 ? .05 : 1 }) + strands(320, 300, 5); }
function bars(x, y, a, b, la, lb2, title, k, hide) { k = k == null ? 1 : k; var H = 300, out = '<g data-flat="1"><rect x="' + x + '" y="' + y + '" width="440" height="430" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + T(title, x + 220, y + 52, 30, INK, 800) + '<path d="M' + (x + 40) + ' ' + (y + 380) + ' H' + (x + 400) + '" stroke="' + INK + '" stroke-width="2.4"/>';
  [[a, la, OLIVE, 130], [b, lb2, "#8d8577", 310]].forEach(function (c) { var h = c[0] / 30 * H * ease(k); out += '<rect x="' + (x + c[3] - 55) + '" y="' + f(y + 380 - h) + '" width="110" height="' + f(h) + '" fill="' + c[2] + '" stroke="' + INK + '" stroke-width="2"/>' +
    (hide || k < .2 ? "" : N(Math.round(c[0] * ease(k)) + "%", x + c[3], y + 368 - h, 30, INK)) + T(c[1], x + c[3], y + 412, 20, INK, 800); });
  return out + '</g>'; }
function sitIcon(x, y, sz, k) { return iconBox(x, y, sz, G('translate(' + f(-sz / 2) + ' ' + f(-sz / 2) + ') scale(' + f(sz / 786) + ') translate(73 0)', Z.bedroom({ pose: "sit" })), k); }
function room(o) { return Z.DEFS + Z.bedroom(o); }

// 4 · 40 to 300 million each time — the cut, then down to the vagina
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 90, k: .1, pool: 1 }) + lb(1020, 470, 540, 150, "المبيض", OLIVE, at(u, .3, .4)) + lb(420, 220, 140, 110, "قناة فالوب", ORANGE, at(u, .6, .4)) + lb(800, 520, 560, 420, "الرحم", OLIVE, at(u, .9, .4)); }, { tr: "fade" });
shot([4, 1], fly(W, VAG, 1.8), function (u, d, t) { return pp() + U({ sperm: 90, k: .1, pool: 1 }) + lb(760, 900, 470, 740, "المهبل", BLUE, at(u, .3, .4)); });
shot([4, 2], still(VAG[0], VAG[1], VAG[2]), function (u, d, t) { return pp() + U({ sperm: 90, k: .1, pool: 1 }) + lb(760, 900, 470, 740, "المهبل", BLUE, 1) + tag("40–300 مليون", 320, 560, at(u, 0, .4), 24, ORANGE); });
// 5 · when do they get there? the fastest in the tube within minutes
shot(5, fly(VAG, W, 1.8), function (u, d, t) { return pp() + U({ sperm: 90, k: .1 + .3 * at(u, 0, d + 1.5), pool: 1 }) + bigQ(520, 140, 50, at(u, .2, .4)); }, { tr: "fade" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 90, k: .4 + .6 * at(u, 0, d + .8), pool: .95, flag: 1 }) + lb(420, 220, 140, 110, "قناة فالوب", ORANGE, at(u, .2, .4)); });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 90, k: 1, pool: .95, flag: 1 }) + lb(420, 220, 140, 110, "قناة فالوب", ORANGE, 1) + chip("دقايق", 320, 90, ORANGE, at(u, 0, .4), 30); });
// 6 · the race is over before you think of getting up
shot(6, fly(W, TUB, 1.8), function (u, d, t) { return pp() + U({ sperm: 90, k: 1, pool: .95, flag: 1 }); });
shot([6, 1], still(TUB[0], TUB[1], TUB[2]), function (u, d, t) { return pp() + U({ sperm: 90, k: 1, pool: .95, flag: 1 }) + G('translate(190 300) scale(.625) translate(-190 -300)', sitIcon(340, 180, 220, at(u, .1, .4))); });
shot([6, 2], fly(TUB, W, 1.8), function (u, d, t) { return pp() + U({ sperm: 90, k: 1, pool: .95, flag: 1 }) + sitIcon(500, 130, 220, 1); });
// 7 · how so fast? the sperm doesn't swim there alone
shot(7, still(320, 393, 1), function (u, d, t) { return pp() + '<circle cx="320" cy="393" r="290" fill="#efe7d4" stroke="' + INK + '" stroke-width="3"/>' + clipCirc(320, 393, 287, Z.spermBig(370, 393, 2.6, t * .6)) + bigQ(520, 120, 46, at(u, .2, .4)); }, { tr: "fade" });
shot([7, 1], still(320, 393, 1), function (u, d, t) { return pp() + '<circle cx="320" cy="393" r="290" fill="#efe7d4" stroke="' + INK + '" stroke-width="3"/>' + clipCirc(320, 393, 287, Z.spermBig(370, 393, 2.6, t * .6)) + chip("مش لوحده", 320, 720, ORANGE, at(u, .1, .4), 26) + cross(470, 140, 1.2, at(u, .3, .5)); });
function clipCirc(cx, cy, r, inner) { var id = "cc" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// 8 · the uterus muscles squeeze and pull it up, whatever your position — like a straw
function sq(t) { return .5 + .5 * Math.sin(t * 2.6); }
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 80, k: .3 + .25 * at(u, 0, d), squeeze: sq(t) }) + lb(612, 560, 110, 620, "عضلات الرحم", OLIVE, at(u, .3, .4)); }, { tr: "fade" });
shot([8, 1], fly(W, UTR, 1.8), function (u, d, t) { return pp() + U({ sperm: 80, k: .55 + .2 * at(u, 0, d), squeeze: sq(t) }); });
shot([8, 2], still(UTR[0], UTR[1], UTR[2]), function (u, d, t) { return pp() + U({ sperm: 80, k: .75, squeeze: sq(t) }) + G('translate(320 420) scale(.74) translate(-320 -420)', iconBox(500, 190, 230, G('translate(-75 -100) scale(.68)', Z.juice(0, 0, 1, .3 + .6 * at(u, 0, d))), at(u, 0, .35))); });
// 9 · the link in bio: blur, a phone in a hand, a finger taps the link
function hookScene() { return U({ sperm: 80, k: .75 }); }
shot(9, still(320, 393, 1), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(), u, { phase: "in" }); }, { tr: "fade" });
// 10 · back to the race… what does the road inside look like?
shot(10, still(320, 393, 1), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(), u, { phase: "out" }); });
shot([10, 1], fly(W, CERV, 1.8), function (u, d, t) { return pp() + U({ sperm: 60, k: .2, mucus: 1 }) + lb(730, 690, 110, 420, "عنق الرحم", BLUE, at(u, .9, .4), 22); });
// 11 · around ovulation the cervical mucus turns thin and stretchy, like egg white
shot(11, still(320, 393, 1), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1) + label(260, 160, 520, 110, "إفرازات", BLUE, at(u, .3, .4), 24); }, { tr: "in" });
shot([11, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1) + label(260, 160, 520, 110, "إفرازات", BLUE, 1, 24) + chip("رفيعة ومطاطة", 320, 740, BLUE, at(u, .1, .4), 24); });
shot([11, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1) + iconBox(470, 560, 260, G('translate(-110 -110) scale(.55)', Z.eggWhite(0, 0, 1)), at(u, 0, .4)); });
shot([11, 3], still(320, 393, 1), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1) + iconBox(470, 560, 260, G('translate(-110 -110) scale(.55)', Z.eggWhite(0, 0, 1)), 1) + chip("زي بياض البيض", 470, 400, INK, at(u, 0, .35), 22); });
// 12 · it makes tiny channels that guide the sperm inward
shot(12, fly([320, 393, 1], [320, 393, 1.8], 1.8), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1); });
shot([12, 1], still(320, 393, 1.8), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1) + label(330, 330, 430, 270, "قنوات", BLUE, at(u, .1, .4), 16); });
// 13 · and what comes out? fluid whose job is to protect them at first
shot(13, still(VAG[0], VAG[1], VAG[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .45, pool: 1 }) + bigQ(470, 520, 32, at(u, .2, .4)); }, { tr: "fade" });
shot([13, 1], still(VAG[0], VAG[1], VAG[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .5, pool: 1 }) + lb(740, 930, 440, 740, "سائل بيحميهم", GREY, at(u, .1, .4), 18); });
shot([13, 2], still(VAG[0], VAG[1], VAG[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .55, pool: 1 }) + lb(740, 930, 440, 740, "سائل بيحميهم", GREY, 1, 18) + tag("بيحمي", 410, 600, at(u, 0, .4), 16, OLIVE); });
// 14 · after 15–30 minutes it melts and flows out… those that got in are in
shot(14, still(VAG[0], VAG[1], VAG[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .6, pool: 1 - .5 * at(u, 0, d + 2) }) + Z.hourglass(430, 560, .34, at(u, 0, d + 2)); });
shot([14, 1], fly(VAG, W, 1.8), function (u, d, t) { return pp() + U({ sperm: 70, k: .6 + .3 * at(u, 0, d), pool: .5 }); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .95, pool: .45 }) + lb(500, 230, 150, 110, "دخلوا خلاص", OLIVE, at(u, .1, .4)) + chip("15–30 دقيقة", 470, 720, INK, 1, 22); });
// 15 · completely normal; it doesn't mean the chance is gone
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .95, pool: .4 }) + check(520, 150, 1.2, at(u, .1, .5), OLIVE) + chip("طبيعي جدًا", 520, 250, OLIVE, at(u, .3, .4), 24); });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .95, pool: .4 }) + check(520, 150, 1.2, 1, OLIVE) + chip("طبيعي جدًا", 520, 250, OLIVE, 1, 24) + chip("الفرصة ماراحتش", 320, 740, INK, at(u, .1, .4), 22); });
// 16 · what does science say? the Netherlands, 2009, women having IUI
function iuiBob(t) { return Z.iui(330, 140 + 4 * Math.sin(t * 1.4), .9, -8 + Math.sin(t * .9)); }
shot(16, still(320, 393, 1), function (u, d, t) { return pp() + iuiBob(t) + bigQ(320, 420, 90, at(u, .1, .4)) + T("العلم", 320, 580, 40, INK, 800); }, { tr: "fade" });
shot([16, 1], still(320, 393, 1), function (u, d, t) { return pp() + iuiBob(t) + tag("هولندا 2009", 320, 360, at(u, 0, .4), 34, INK) + chip("تلقيح صناعي", 320, 470, BLUE, at(u, .4, .4), 26); });
shot([16, 2], still(320, 393, 1), function (u, d, t) { return pp() + iuiBob(t) + bars(100, 240, 27, 18, "نايمة ربع ساعة", "قامت على طول", "تلقيح صناعي", 0) + chip("391 ست", 320, 720, GREY, at(u, .1, .4), 22); });
// 17 · those who lay a quarter of an hour got pregnant more: 27% vs 18%
shot(17, still(320, 393, 1), function (u, d, t) { return pp() + iuiBob(t) + bars(100, 240, 27, 18, "نايمة ربع ساعة", "قامت على طول", "تلقيح صناعي", at(u, .2, 2.2)) + chip("391 ست", 320, 720, GREY, 1, 22); });
shot([17, 2], fly([320, 393, 1], [240, 450, 1.35], 1.8), function (u, d, t) { return pp() + iuiBob(t) + bars(100, 240, 27, 18, "نايمة ربع ساعة", "قامت على طول", "تلقيح صناعي", 1); });
// 18 · but a bigger 2017 study ran the same test… and found no difference
shot(18, still(320, 393, 1), function (u, d, t) { return pp() + tag("2017", 320, 120, at(u, 0, .4), 40, ORANGE) + chip("دراسة أكبر", 320, 200, INK, at(u, .3, .4), 24) + bars(100, 260, 14, 14, "نايمة ربع ساعة", "قامت على طول", "نفس التجربة", .02, 1); }, { tr: "out" });
shot([18, 1], still(320, 393, 1), function (u, d, t) { return pp() + tag("2017", 320, 120, 1, 40, ORANGE) + bars(100, 260, 14, 14, "نايمة ربع ساعة", "قامت على طول", "نفس التجربة", at(u, 0, 1.4), 1); });
shot([18, 2], still(320, 393, 1), function (u, d, t) { return pp() + tag("2017", 320, 120, 1, 40, ORANGE) + bars(100, 260, 14, 14, "نايمة ربع ساعة", "قامت على طول", "نفس التجربة", 1, 1) + T("=", 320, 470, 70, ORANGE, 800) + chip("مفيش فرق", 320, 740, "#c3203a", at(u, 0, .4), 28); });
// 19 · many think legs up the wall raises the chance. No — no evidence to this day
shot(19, still(ROOM[0], ROOM[1], ROOM[2]), function (u, d, t) { return room({ pose: "wall" }); }, { tr: "fade" });
shot([19, 1], fly(ROOM, LEGS, 1.8), function (u, d, t) { return room({ pose: "wall" }); });
shot([19, 2], still(LEGS[0], LEGS[1], LEGS[2]), function (u, d, t) { return room({ pose: "wall", brows: "neutral" }) + cross(520, 280, 1.4, at(u, 0, .5)); });
shot([19, 3], fly(LEGS, ROOM, 1.8), function (u, d, t) { return room({ pose: "wall", brows: "neutral" }) + cross(520, 280, 1.4, 1) + chip("مفيش دليل", 460, 160, "#c3203a", at(u, .2, .4), 26); });
// 20 · resting a quarter hour does no harm… but it isn't the secret
shot(20, still(ROOM[0], ROOM[1], ROOM[2]), function (u, d, t) { return room({ pose: "flat", eyesClosed: 1 }) + Z.hourglass(570, 330, .5, at(u, 0, d + 2)) + chip("ربع ساعة", 555, 440, INK, at(u, .2, .4), 22); }, { tr: "fade" });
shot([20, 1], still(ROOM[0], ROOM[1], ROOM[2]), function (u, d, t) { return room({ pose: "flat", eyesClosed: 1 }) + Z.hourglass(570, 330, .5, .5 + .2 * u / d) + chip("ربع ساعة", 555, 440, INK, 1, 22) + check(470, 250, 1.1, at(u, .1, .5), OLIVE) + chip("مفيش ضرر", 470, 160, OLIVE, at(u, .3, .4), 24); });
shot([20, 2], still(ROOM[0], ROOM[1], ROOM[2]), function (u, d, t) { return room({ pose: "flat", eyesClosed: 1 }) + Z.hourglass(570, 330, .5, .75) + check(470, 250, 1.1, 1, OLIVE) + chip("بس مش هو السر", 320, 720, INK, at(u, .1, .4), 24); });
// 21 · the real secret is timing: the six days that end on ovulation day
function cal(u, n) { return Z.calendar(110, 170, 1, { ov: 14 }); }
shot(21, still(320, 393, 1), function (u, d, t) { return pp() + Z.calendar(110, 170, 1, { ov: 14 }) + chip("التوقيت", 320, 100, INK, at(u, .1, .4), 30); }, { tr: "fade" });
shot([21, 1], fly([320, 393, 1], [300, 360, 1.4], 1.8), function (u, d, t) { return pp() + Z.calendar(110, 170, 1, { ov: 14 }) + G("", '<rect x="137" y="331" width="331" height="60" rx="10" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 6" stroke-dashoffset="' + f(-t * 20) + '"/>', at(u, .8, .4)) + chip("6 أيام", 300, 440, "#9a7a1a", at(u, 1.2, .4), 22); });
shot([21, 2], still(300, 360, 1.4), function (u, d, t) { return pp() + Z.calendar(110, 170, 1, { ov: 14 }) + '<rect x="137" y="331" width="331" height="60" rx="10" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 6" stroke-dashoffset="' + f(-t * 20) + '"/>' + chip("6 أيام", 300, 440, "#9a7a1a", 1, 22) + label(165, 361, 210, 270, "يوم التبويض", ORANGE, at(u, .1, .4), 18); });
// 22 · sperm live up to 5 days hiding in the cervix's folds… the egg just one day
shot(22, still(320, 393, 1), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1, { reservoir: 1 }) + chip("5 أيام", 540, 120, OLIVE, at(u, .3, .4), 26); }, { tr: "fade" });
shot([22, 1], fly([320, 393, 1], [220, 300, 1.7], 1.8), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1, { reservoir: 1 }) + chip("5 أيام", 540, 120, OLIVE, 1, 26); });
shot([22, 2], still(220, 300, 1.7), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1, { reservoir: 1 }) + label(150, 200, 170, 140, "ثنايا عنق الرحم", OLIVE, at(u, .1, .4), 15); });
shot([22, 3], fly([220, 300, 1.7], [320, 393, 1], 1.8), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1, { reservoir: 1 }) + chip("5 أيام", 540, 120, OLIVE, 1, 26) + iconBox(470, 600, 230, Z.egg(0, 0, .8, { dying: .3 * at(u, 0, d) }), at(u, .6, .4)) + chip("يوم واحد", 470, 455, ORANGE, at(u, .9, .4), 22); });
// 23 · bottom line: minutes · the uterus pulls · what comes out is normal · timing
var RECAP = [["في دقايق", ORANGE], ["الرحم بيشد", OLIVE], ["اللي بينزل طبيعي", BLUE], ["المهم التوقيت", ORANGE]];
function recap(i, u0) { var s = ""; for (var k = 0; k < RECAP.length; k++) if (k <= i) s += chip(RECAP[k][0], 340, 300 + k * 92, RECAP[k][1], k === i ? at(u0, 0, .3) : 1, 28) + check(110, 300 + k * 92, .6, k === i ? at(u0, .2, .5) : 1, INK); return s; }
shot(23, still(320, 393, 1), function (u, d, t) { return pp() + dim(.7, U({ sperm: 60, k: 1, squeeze: sq(t) })) + T("يعني من الآخر", 320, 160, 40, INK, 800); }, { tr: "out" });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return pp() + dim(.7, U({ sperm: 60, k: 1, squeeze: sq(t) })) + recap(0, u); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return pp() + dim(.7, U({ sperm: 60, k: 1, squeeze: sq(t) })) + recap(1, u); });
shot([23, 3], still(320, 393, 1), function (u, d, t) { return pp() + dim(.7, U({ sperm: 60, k: 1, squeeze: sq(t) })) + recap(2, u); });
shot([23, 4], still(320, 393, 1), function (u, d, t) { return pp() + dim(.7, U({ sperm: 60, k: 1, squeeze: sq(t) })) + recap(3, u); });
// 24 · the oddest: the first to arrive usually aren't the ones that fertilize
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: 1, flag: 1 }); }, { tr: "fade" });
shot([24, 1], fly(W, TUB, 1.8), function (u, d, t) { return pp() + U({ sperm: 70, k: 1, fade: .9 * at(u, .6, 1), flag: 1 }) + lb(400, 210, 150, 110, "الأوائل", GREY, at(u, 1, .4)); });
shot([24, 2], fly(TUB, W, 1.8), function (u, d, t) { return pp() + U({ sperm: 70, k: 1, fade: .9, reservoir: 1 }) + cross(170, 160, 1, at(u, 0, .5)); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: 1, fade: .9, reservoir: 1 }) + lb(740, 650, 520, 740, "اللي بيلقّح", OLIVE, at(u, .1, .4)) + cross(170, 160, 1, 1); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {   // 608 × 660: line 0 legs up the wall, line 1 sitting up worried, line 2 her face
  var s = Z.DEFS, id = "ic" + (++CLIPN);
  var inner = li === 0 ? Z.bedroom({ pose: "wall" }) : li === 1 ? Z.bedroom({ pose: "sit" }) : '<rect width="640" height="786" fill="#eee5d0"/>' + worried(t);
  return s + '<clipPath id="' + id + '"><rect width="608" height="660"/></clipPath><g clip-path="url(#' + id + ')"><g transform="translate(-16 -' + (li === 2 ? 40 : 80) + ')">' + inner + '</g></g>';
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.egg(90, 100, .38) + Z.sperm(40, 150, .55, -.6, t) + Z.sperm(30, 70, .5, .3, t + 1) + Z.sperm(150, 160, .5, -2.4, t + 2); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.repro(300, 250, .3, { sperm: 30, k: 1, pool: .4 }) +
    callout("1", 336, 236, ease(u / .3)) + callout("2", 336, 200, ease(u / .3 - .5)) + callout("3", 360, 140, ease(u / .3 - 1)) + callout("4", 210, 110, ease(u / .3 - 1.5));
};
