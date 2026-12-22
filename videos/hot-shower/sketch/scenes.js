window.CHUNKS = [[0.0, 0.4186], [0.0, 0.4848], [0.0], [0.0, 0.4194], [0.0, 0.7353], [0.0, 0.1053, 0.6053], [0.0, 0.4531, 0.75], [0.0], [0.0, 0.4528], [0.0, 0.1944, 0.375, 0.7083], [0.0, 0.3387, 0.629], [0.0, 0.5079], [0.0, 0.2391], [0.0, 0.375, 0.675], [0.0, 0.2667, 0.6, 0.84], [0.0, 0.3469, 0.6939], [0.0, 0.2152, 0.5316, 0.7595], [0.0, 0.3553, 0.6316], [0.0], [0.0, 0.5405], [0.0, 0.4364, 0.7636], [0.0, 0.4545], [0.0, 0.3882, 0.5176, 0.7294], [0.0, 0.4909, 0.5636], [0.0, 0.2206, 0.3971, 0.6324], [0.0, 0.2949, 0.6538, 0.8205], [0.0], [0.0, 0.6304]];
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

// ── «ليه الستات بتستحمى بمية نار؟» — shots. Drawings in draw.js (HS) + kh1/kh2.js (KH), traced from real photos (../refs/SOURCES.md).
// People: the shared person kit, moved by clips measured from real people (MOCAP). Camera: dead still, then an eased fly.
var Z = KH, H = HS, INKC = "#2a2016", RED = "#c3203a", ORG = "#bd552f", OLV = "#5e653a", SLT = "#4a6f8a", BRN = "#7a5233", PNK = "#b25a5f", GOLD = "#9a7212";
var HER = { base: "womanRobe" }, HIM = { base: "robe", colors: { shirt: "#5f86a8", shirtD: "#3f627f" } }, HERC = { base: "womanCasual" }, HIMC = { base: "casual" };
var W = [320, 393, 1], BATH = { damask: 0, col: ["#8fb4b8", "#86acb1", "#97babd", "#7fa5ab"], tw: 150, th: 120, beads: 110 };
function pp() { return paper() + Z.DEFS + H.DEFS; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect data-flat="1" x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T("\u200F" + txt + "\u200F", 0, sz * .32, sz, "#fbf8f1", 800)); }
function qm(x, y, k, sz) { return G('translate(' + x + ' ' + y + ') scale(' + f(pop(k == null ? 1 : k)) + ')', '<g style="paint-order:stroke;stroke:#f4ecd9;stroke-width:9px">' + T("؟", 0, 0, sz || 150, ORG, 800) + '</g>'); }
function big(x, y, txt, col, sz, k) { return G("", '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font:900 ' + (sz || 60) + 'px \'Noto Serif\';fill:' + col + ';direction:ltr;paint-order:stroke;stroke:#f4ecd9;stroke-width:7px">' + txt + '</text>', clamp(k == null ? 1 : k)); }
var CN = 0;
function circ(x, y, r, inner, k, bg) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "cc" + (++CN % 40); return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ') translate(' + (-x) + ' ' + (-y) + ')', '<circle cx="' + (x + 6) + '" cy="' + (y + 8) + '" r="' + r + '" fill="#2a2016" opacity=".25" filter="url(#khSm)"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (bg || "#f4ecd9") + '"/><clipPath id="' + id + '"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#2a2016" stroke-width="3.4"/>'); }
function blink(t) { var p = (t % 3.4) / 3.4; return p > .955 ? 1 - Math.sin((p - .955) / .045 * Math.PI) : 1; }
var WETC = ["#1d120c", "#2b1a11", "#3b2518", "#4a3020", "#24160e", "#543824"];
function wet(p, w0, w1, n, seed, o) { return Z.lock(p, w0, w1, n, Object.assign({ seed: seed, base: "#2b1a11", cols: WETC, shine: [.2, .5], sheen: .55, ragged: .06, wave: .22, waves: 4 }, o || {})); }
// the woman under the shower: the kit's head, large; wet hair strand by strand, foam on the crown and over the shoulders
function showerWoman(cx, cy, s, o) { o = o || {}; var u = function (a) { return a.map(function (q) { return [cx + q[0] * s, cy + q[1] * s]; }); }, out = "";
  out += wet(u([[-14, -20], [-29, 4], [-27, 34], [-31, 70]]), 15 * s, 17 * s, 90, 31) + wet(u([[14, -20], [29, 4], [27, 34], [31, 70]]), 15 * s, 17 * s, 90, 32);
  var pose = o.pose, W = Object.assign({ x: cx, y: cy + 166 * s, s: s, breath: .4, split: !!pose, outfit: { base: "woman", hair: "short", top: pose ? "tshirt" : undefined, colors: { shirt: "#e9b795", shirtD: "#cf9270", skin: "#e9b795", skinD: "#b9775a", skinL: "#fbe0cd", hair: "#2b1a11", hairL: "#4a3020", lip: "#c4505a" } }, face: o.face || { eyes: 0, brows: "raised", mouth: "smile" }, head: { tilt: 0 } }, pose ? { arms: pose.arms } : {}), body;
  if (pose) W.arms = MOCAP.onHead(W, pose, 1, o.nudge);
  body = PERSON.front(W); out += body.svg;
  // the crown: locks combed back from the forehead, then falling past the ears
  [[[-3, -23], [-13, -21], [-20, -8], [-23, 14], [-25, 44]], [[3, -23], [13, -21], [20, -8], [23, 14], [25, 44]]].forEach(function (p, i) { out += wet(u(p), 9 * s, 11 * s, 80, 40 + i); });
  [[[-2, -33], [-12, -30], [-21, -18], [-25, 2], [-29, 30], [-27, 58]], [[2, -33], [12, -30], [21, -18], [25, 2], [29, 30], [27, 58]]].forEach(function (p, i) { out += wet(u(p), 11 * s, 12 * s, 90, 44 + i); });
  [[[-22, 20], [-19, 38], [-24, 54], [-19, 70]], [[22, 18], [19, 40], [25, 56], [20, 72]], [[-12, -21], [-17, -12], [-18.5, 2], [-17, 16]]].forEach(function (p, i) { out += wet(u(p), 3 * s, 2 * s, 18, 50 + i, { ragged: .3 }); });
  // both hands in the hair, working the foam
  if (pose) out += body.arms.join(""); else if (!o.bare) [-1, 1].forEach(function (m) { out += '<g transform="translate(' + (cx + m * 43 * s) + ' ' + (cy + 5 * s) + ') rotate(' + (-m * 33) + ')">' + H.thermalHand(0, 0, s * .8, m < 0 ? -1 : 1, null, { skin: "#e9b795", skinD: "#b9775a" }, 60) + '</g>'; });
  // the drops on her skin
  for (var i = 0; i < 26; i++) { var a = Z.rnd(i * 3 + 2), b = Z.rnd(i * 7 + 1), x = cx + (a - .5) * 30 * s, y = cy + (b * 46 - 14) * s; if (Math.abs(y - cy - 0) < 5 * s && Math.abs(x - cx) < 14 * s) continue; out += '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (.55 * s) + '" ry="' + (.8 * s) + '" fill="#fff" fill-opacity=".45" stroke="#9a6247" stroke-width="1"/><circle cx="' + (x - .15 * s) + '" cy="' + (y - .3 * s) + '" r="' + (.2 * s) + '" fill="#fff"/>'; }
  out += H.foam(u([[-19, -26], [-14, -36], [-4, -43], [8, -42], [17, -35], [20, -26], [12, -24], [0, -27], [-10, -24]]), 230, 2.9 * s, 7);
  if (!o.bare) out += H.foam(u([[-62, 48], [-44, 40], [-30, 44], [-14, 40], [0, 43], [14, 39], [30, 44], [44, 40], [62, 48], [70, 120], [-70, 120]]), 520, 4.2 * s, 17);
  return out; }


// ── people moved by the measured clips ──
function curve(t, K) { for (var i = 1; i < K.length; i++) if (t <= K[i][0]) return lerp(K[i - 1][1], K[i][1], ss((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return t < K[0][0] ? K[0][1] : K[K.length - 1][1]; }
function ss(k) { k = clamp(k); return k * k * (3 - 2 * k); }
function loopT(t, a, b) { var L = b - a, u = t % (2 * L); return a + (u < L ? u : 2 * L - u); }
function near(p, i, dx, dy, ex) { var a = p.arms[i]; a.rel = [a.rel[0] + dx, a.rel[1] + dy]; a.elRel = [a.elRel[0] + (ex || 0), a.elRel[1]]; }
function mixerScene(t) { var hot = ss((t - 1.5) / 1.1);
  return H.wall({ damask: 200, tw: 170, th: 128, beads: 110 }) + '<path d="M-4 560 Q320 540 644 566 V800 H-4 Z" fill="url(#hsTub)" stroke="#2a2016" stroke-width="2.6"/><path d="M-4 574 Q320 554 644 580" stroke="#fff" stroke-width="9" fill="none"/>' + H.pump(588, 560, .98, "#3f9a98") + H.plant(520, 556, .95) +
    H.hose([[412, 520], [420, 600], [360, 690], [220, 720], [80, 650], [20, 480], [14, 250], [30, -20]], 25) +
    H.mixer(424, 372, 3.05, { hand: 1, spout: t > 1.5, turn: curve(t, [[0, -15], [1.35, -15], [2.5, 0]]), hx: curve(t, [[0, -120], [.5, -6], [.8, 0]]), hy: curve(t, [[0, 190], [.36, 20], [.5, -12], [.85, 0]]), hr: curve(t, [[0, 14], [.5, -5], [.85, 3], [1.35, 0]]) }) +
    G("", Z.smoke([[400, 700], [450, 690], [480, 720]], 560, { n: 9, drift: 20, op: .6 }), hot); }
function washScene(t, o) { var p = MOCAP.pose("washHair", loopT(t, .3, 2.1), ["relaxed", "relaxed"]); p.h = p.h.map(function (q) { return [Math.max(-39, Math.min(39, q[0])), -9 + (q[1] + 2) * .55]; }); p.arms.forEach(function (a, i) { a.rot += i ? 14 : -14; });
  return H.wall(BATH) + H.shower(140, -40, .98, { jetsOnly: 1, L: 760, fan: 240 }) + '<g transform="rotate(' + (p.head.tilt * .5 - 1).toFixed(2) + ' 320 780)">' + showerWoman(320, 440, 4, { pose: p, nudge: [1, 1], face: o && o.face }) + '</g>' + H.shower(140, -62, .98, { L: 150, fan: 40 }) + H.bubbles([[70, 300, 22], [590, 300, 24], [560, 200, 13]]) + Z.smoke([[60, 760], [160, 740], [470, 740], [590, 760]], 640, { n: 9, drift: 24, op: .4 }); }
// u: seconds in the clip; calm until about .55, then the shock
function scaldMan(x, y, s, t) { var u = Math.max(0, t - .35) * 1.35 + .35, p = MOCAP.pose("scaldShock", u, [u > 1 ? "open" : "relaxed", u > 1 ? "open" : "relaxed"]), k = ss((t - .55) / .5), sh = k * s * Math.sin(t * 34) * Math.exp(-Math.max(0, t - .9) * .6);
  var M = { x: x + 30 * s * k + sh, y: y - 11 * s * Math.sin(Math.PI * ss((t - .55) / .4)), s: s, lean: p.lean + 7 * k, outfit: HIM, breath: .5 + .4 * Math.sin(t * 5), face: { eyes: k > .1 ? 1.25 : .9, brows: k > .1 ? "raised" : "neutral", mouth: k > .3 ? "scream" : k > .05 ? "o" : "smile", look: [-.7 * k, -.1] }, head: { tilt: p.head.tilt + 5 * k, turn: p.head.turn - .2 * k, nod: p.head.nod }, arms: p.arms };
  M.arms = MOCAP.onHead(M, p, ss((u - 1) / .6), [-3, -5]); M.arms.forEach(function (a, i) { a.rot += ((i ? 246 : -66) - a.rot) * ss((u - 1.1) / .5); }); return PERSON.front(M).svg; }
function scaldScene(t) { return H.wall(BATH) + H.shower(-10, -40, .8, { hot: 1, L: 900, fan: 60 }) + scaldMan(300, 690, 2.2, t) + Z.smoke([[60, 780], [160, 760], [260, 780]], 700, { n: 8, drift: 10, op: .6 }); }
function coldWoman(x, y, s, t, fc) { var p = MOCAP.pose("rubArmsCold", loopT(t * 1.15 + 1, 1, 6.8), ["flat", "flat"]); near(p, 0, -2, -4, 0); near(p, 1, 9, -4, 0);
  return PERSON.front({ x: x, y: y, s: s, lean: p.lean, outfit: HER, breath: .5 + .4 * Math.sin(t * 3), face: Object.assign({ eyes: .85 * blink(t), brows: "worried", mouth: "neutral" }, fc || {}), head: p.head, arms: p.arms }).svg; }
function scratchWoman(x, y, s, t) { var p = MOCAP.pose("scratchForearm", loopT(t, .3, 1.15), ["relaxed", "relaxed"]); near(p, 0, 24, 18, 8); p.arms[0].front = true;
  return PERSON.front({ x: x, y: y, s: s, lean: p.lean, outfit: HER, breath: .5 + .3 * Math.sin(t * 3), face: { eyes: .75 * blink(t), brows: "worried", mouth: "frown", look: [.5, .7] }, head: p.head, arms: p.arms }).svg; }
function pair(t, k, o) { o = o || {}; var y = o.y || 398, s = o.s || 1.62, a = PERSON.front({ x: 170, y: y, s: s, outfit: HERC, breath: .5 + .4 * Math.sin(t * 2), face: o.fa || { eyes: .9 * blink(t), brows: "worried", mouth: "neutral" } }), b = PERSON.front({ x: 470, y: y, s: s, outfit: HIMC, breath: .5 + .4 * Math.sin(t * 2 + 1), face: o.fb || { eyes: blink(t + 1.3), mouth: "smile" } }), out = o.core ? "" : H.glow(470, 300, 190, 330, 1, .55 * k); out += a.svg + b.svg;
  [[a, 0], [b, 1]].forEach(function (q) { if (o.core && q[1]) return; q[0].joints.wr.forEach(function (w) { out += H.glow(w[0], w[1] + 26, 62, 66, q[1], .95 * k); }); if (!o.core) q[0].joints.ankle.forEach(function (w) { out += H.glow(w[0], w[1] + 12, 56, 46, q[1], .95 * k); }); });
  return out; }
function hands() { return H.thermalHand(165, 330, 5.4, 1, [[0, "#ff9a5a"], [.35, "#ffd36a"], [.6, "#7fd0b0"], [.82, "#4a94dc"], [1, "#2a55b8"]]) + H.thermalHand(478, 340, 6, -1, [[0, "#ff5a3a"], [.5, "#ff8a3c"], [.8, "#ffc04a"], [1, "#ffe07a"]], { skin: "#d99f7e", skinD: "#b5734f" }); }
function weather(side) { return '<rect width="322" height="790" fill="#b9cfe0"/><rect x="320" width="322" height="790" fill="#f7c868"/>' + (function () { var o = '<rect x="50" y="56" width="220" height="230" fill="#5f7f9c" stroke="#7a5233" stroke-width="13"/><path d="M160 56 V286 M50 171 H270" stroke="#7a5233" stroke-width="8"/>'; for (var i = 0; i < 26; i++) { var y = (Z.rnd(i * 3) * 220 + window.__t * 30) % 215; o += '<path d="M' + (64 + Z.rnd(i) * 192) + ' ' + (62 + y) + ' l-5 14" stroke="#e8f3fb" stroke-width="2.6" stroke-linecap="round"/>'; }
  o += H.glow(480, 160, 200, 200, 1, .8); for (i = 0; i < 16; i++) o += '<path d="M480 78 L472 40 L488 40 Z" transform="rotate(' + (i * 22.5 + window.__t * 6) + ' 480 160)" fill="#e8892c" stroke="#8a4a14" stroke-width="1.6"/>'; o += '<circle cx="480" cy="160" r="70" fill="#f9b52e" stroke="#2a2016" stroke-width="2.6"/><circle cx="480" cy="160" r="70" fill="url(#khBall)"/>'; return o; })() + '<path d="M0 700 H640 V790 H0 Z" fill="#8a5a38" stroke="#2a2016" stroke-width="2.6"/>' + [0, 1, 2, 3].map(function (i) { return Z.line([[0, 716 + i * 20], [200, 712 + i * 20], [420, 720 + i * 20], [640, 714 + i * 20]], "#5b3820", 2, ' opacity=".6"'); }).join("") + '<path d="M320 0 V790" stroke="#2a2016" stroke-width="3"/>'; }
function bars(gk) { return [[110, 90, .3, "دفيان"], [320, 160, .55, "بردان"], [530, 236, .9, "متلج"]].map(function (q, i) { var y = 720, c = ["#e8b45a", "#e0853c", "#c3452b"][i]; var R = function (ex) { return '<rect x="' + (q[0] - 48) + '" y="' + (y - (q[1] * gk(i))) + '" width="96" height="' + (q[1] * gk(i)) + '" rx="9" ' + ex + '/>'; }; return H.shadow(q[0] + 8, y, 58, 8) + R('fill="' + c + '"') + R('fill="url(#khs)"') + R('fill="none" stroke="#2a2016" stroke-width="2.6"') + '<rect x="' + (q[0] - 38) + '" y="' + (y - (q[1] * gk(i)) + 12) + '" width="9" height="' + ((q[1] * gk(i)) - 26) + '" rx="4.5" fill="#fff" opacity=".6"/>' + '<text x="' + q[0] + '" y="752" text-anchor="middle" style="font:800 24px \'Noto Sans Arabic\';fill:#2a2016">' + q[3] + '</text>'; }).join(""); }
var NERVE = '<path d="M573 612 Q628 540 616 400 Q596 262 440 268 Q330 268 289 250" stroke="#7d5a10" stroke-width="10" fill="none"/><path d="M573 612 Q628 540 616 400 Q596 262 440 268 Q330 268 289 250" stroke="#f3cf4e" stroke-width="6" fill="none"/>';
function receptors(sig) { return H.skinCut(24, 318, .98, { sig: sig }) + NERVE + H.brain(90, 26, .44, { glow: sig === 2 }); }

// ── the shots ──
var S0 = still(W[0], W[1], W[2]);
// 4 · does your skin stand fire better than his?
shot(4, S0, function (u) { return pp() + H.skinCut(24, 300, .98) + H.waves(90, 250, 6, 150, 88) + label(200, 420, 130, 130, "جلدك", PNK, at(u, .2, .5), 26); }, { tr: "in" });
shot([4, 1], fly(W, [320, 400, 1.3], 1.4), function (u) { return pp() + H.skinCut(24, 300, .98) + H.waves(90, 250, 6, 150, 88) + qm(320, 260, at(u, 0, .4), 190); });
// 5 · no: you step into the shower colder than him
shot(5, still(320, 400, 1.3), function (u) { return pp() + H.skinCut(24, 300, .98) + H.waves(90, 250, 6, 150, 88) + cross(320, 380, 3, at(u, 0, .4)); });
shot([5, 1], S0, function (u, d, t) { return pp() + pair(t, 0) + chip("إنتي", 170, 742, PNK, at(u, .1, .3)) + chip("هو", 470, 742, SLT, at(u, .25, .3)); });
shot([5, 2], fly(W, [250, 430, 1.35], 1.4), function (u, d, t) { return pp() + pair(t, at(u, 0, .6)) + G("", H.flake(60, 380, 22) + H.flake(316, 330, 17) + H.flake(80, 620, 18) + H.flake(262, 640, 14), at(u, .1, .5)) + chip("أطراف أبرد", 200, 690, SLT, at(u, .4, .3)); });
// 6 · the measurement
shot(6, S0, function (u) { return pp() + hands() + chip("ست", 165, 56, PNK, at(u, .2, .3)) + chip("راجل", 478, 56, SLT, at(u, .35, .3)); });
shot([6, 1], fly(W, [250, 440, 1.25], 1.5), function (u, d, t) { return pp() + hands() + G('translate(' + f(440 + 300 * (1 - at(u, 0, .5))) + ' 700) rotate(40)', H.irGun(0, 0, .72, "30.7", 520)) + big(120, 610, "30.7°", "#2f6fb5", 58, at(u, .5, .3)); });
shot([6, 2], fly([250, 440, 1.25], W, 1.2), function (u) { return pp() + hands() + G('translate(440 700) rotate(40)', H.irGun(0, 0, .72, "30.7", 520), 1 - at(u, 0, .3)) + big(120, 610, "30.7°", "#2f6fb5", 58) + big(500, 610, "32.2°", "#d2452b", 58, at(u, .1, .3)) + chip("فرق 1.5 درجة", 320, 712, ORG, at(u, .5, .3), 28); });
// 7 · why colder?
shot(7, S0, function (u) { return pp() + H.thermalHand(320, 420, 7.4, 1, [[0, "#ff9a5a"], [.35, "#ffd36a"], [.6, "#7fd0b0"], [.82, "#4a94dc"], [1, "#2a55b8"]]) + qm(540, 240, at(u, 0, .3), 190); });
// 8 · muscles are the heater; women have less on average
shot(8, holdFly(W, [330, 330, 1.25], .3, 1.4), function (u) { return pp() + H.glow(300, 330, 240, 340, 1, .7) + H.muscleArm(300, 120, 1.1, 1) + label(318, 330, 480, 170, "العضلة", RED, at(u, .15, .5), 26) + H.waves(70, 420, 2, 130, 36); });
shot([8, 1], S0, function (u) { return pp() + H.glow(180, 330, 210, 330, 1, .7) + H.muscleArm(180, 120, 1.05, 1) + G("", H.muscleArm(470, 180, .8, .45), at(u, 0, .35)) + chip("راجل", 180, 60, SLT, 1) + chip("ست", 470, 110, PNK, at(u, .1, .3)) + circ(330, 660, 112, H.radiator(252, 726, .62, 8), at(u, .5, .4), "#f7e3c4"); });
// 9 · the body saves: narrows the vessels to hands and feet, keeps warm blood inside
function saver(t, core) { var a = PERSON.front({ x: 320, y: 470, s: 2, outfit: HERC, breath: .5 + .4 * Math.sin(t * 2), face: { eyes: .9 * blink(t), brows: "neutral", mouth: "neutral" } }), o = a.svg; a.joints.wr.forEach(function (w) { o += H.glow(w[0], w[1] + 30, 78, 84, 0, .95 * core); }); return o + H.glow(320, 330, 120, 170, 1, core) + H.glow(320, 330, 78, 110, 1, core); }
shot(9, S0, function (u, d, t) { return pp() + saver(t, .15); });
shot([9, 1], S0, function (u) { var k = 1 - .95 * at(u, .1, .9); return pp() + H.artery(80, 210, 1.1, k, { squeeze: u > .15 ? 1 : 0 }) + H.artery(80, 560, 1.1, 1) + chip("لإيدك: بيضيق", 320, 380, SLT, at(u, .2, .3)) + chip("لجوه الجسم: مفتوح", 320, 724, ORG, at(u, .3, .3)); });
shot([9, 2], holdFly(W, [320, 360, 1.25], .2, 1.4), function (u) { var k = 1 - .95 * at(u, 0, .9); return pp() + H.handVessels(320, 440, 7, k) + H.flake(560, 160, 24) + H.flake(90, 220, 18) + H.flake(550, 560, 18) + label(300, 560, 170, 610, "العروق", SLT, at(u, .3, .5), 26); });
shot([9, 3], fly(W, [320, 340, 1.3], 1.5), function (u, d, t) { return pp() + saver(t, at(u, 0, .7)) + chip("الدم السخن جوه", 320, 600, ORG, at(u, .3, .3)); });
// 10 · like the heating in the far rooms
shot(10, S0, function () { return pp() + H.house(); });
shot([10, 1], fly(W, [320, 260, 1.45], 1.2), function (u) { return pp() + H.house() + chip("مطفية", 236, 214, SLT, at(u, .1, .3)) + chip("مطفية", 404, 214, SLT, at(u, .3, .3)); });
shot([10, 2], fly([320, 260, 1.45], [240, 500, 1.35], 1.4), function (u) { return pp() + H.house() + chip("مطفية", 236, 214, SLT) + chip("مطفية", 404, 214, SLT) + chip("الصالة دافية", 150, 440, ORG, at(u, .5, .3)); });
// 11–12 · link in bio, then back to the shower: why does it feel so good?
shot(11, S0, function (u) { return pp() + LINKHOOK.frame(H.house(), u, { phase: "in" }); });
shot(12, S0, function (u) { return pp() + LINKHOOK.frame(H.house(), u, { phase: "out" }); });
shot([12, 1], fly(W, [320, 360, 1.25], 1.8), function (u, d, t) { return pp() + washScene(t); });
// 13 · the skin's sensors tell the brain we're cold
shot(13, S0, function (u) { return pp() + receptors(0) + label(95, 488, 110, 270, "حساس البرد", SLT, at(u, .2, .4), 24) + label(520, 518, 440, 740, "حساس السخونة", RED, at(u, .4, .4), 24); });
shot([13, 1], S0, function (u) { return pp() + receptors(1) + label(95, 488, 110, 270, "حساس البرد", SLT, 1, 24) + label(280, 620, 200, 740, "العصب", "#8a6414", at(u, .1, .4), 24); });
shot([13, 2], fly(W, [230, 230, 1.7], 1.3), function (u) { return pp() + receptors(1) + chip("إحنا بردانين!", 250, 262, SLT, at(u, .3, .3), 20); });
// 14 · the water hits, the brain rewards; the colder, the better
shot(14, S0, function (u, d, t) { return pp() + H.skinCut(24, 400, .98) + H.shower(150, -60, .74, { hot: 1, L: 470, fan: 60 }) + Z.smoke([[100, 420], [300, 410], [500, 420]], 330, { n: 8, drift: 16, op: .5 }); });
shot([14, 1], holdFly(W, [320, 260, 1.25], .3, 1.6), function (u) { return pp() + H.brain(66, 90, .82, { glow: 1 }) + chip("راحة", 320, 520, ORG, at(u, .7, .3), 34); });
shot([14, 2], S0, function (u) { return pp() + H.brain(140, 40, .58, { glow: 1 }) + bars(function (i) { return Math.max(.12, at(u, .15 * i, .5) * [1, .75, .5][i]); }); });
shot([14, 3], S0, function (u) { return pp() + H.brain(140, 40, .58, { glow: 1 }) + bars(function (i) { return Math.max([1, .75, .5][i], at(u, .1 * i, .6)); }) + chip("الراحة", 130, 560, ORG, at(u, .2, .3)); });
// 15 · tea: a hug in winter, torture in August
shot(15, S0, function () { return pp() + '<rect width="640" height="790" fill="#b9cfe0"/><path d="M0 660 H640 V800 H0 Z" fill="#8a5a38" stroke="#2a2016" stroke-width="2.6"/>' + H.tea(320, 660, 2.3, { steam: 1, mint: 1 }); });
function teas(t) { return weather() + H.tea(160, 690, 1.18, { steam: 1, mint: 1 }) + H.tea(476, 690, 1.18, { steam: 1, mint: 1 }); }
shot([15, 1], fly(W, [190, 440, 1.5], 1.3), function (u, d, t) { return pp() + teas(t) + chip("يناير", 160, 340, SLT, at(u, .1, .3)); });
shot([15, 2], fly([190, 440, 1.5], [450, 440, 1.5], 1.2), function (u, d, t) { return pp() + teas(t) + chip("يناير", 160, 340, SLT) + chip("أغسطس", 480, 300, RED, at(u, .3, .3)) + G("", [[392, 480], [560, 440], [590, 540], [384, 590]].map(function (q, i) { return H.drop(q[0], q[1] + (t * 40 + i * 13) % 40, 13); }).join(""), at(u, .4, .4)); });
// 16 · the womb's muscle
shot(16, S0, function (u) { return pp() + H.uterus(320, 380, 1.9, { squeeze: 1 }) + label(218, 370, 100, 610, "الرحم", PNK, at(u, .2, .4), 28); });
shot([16, 1], S0, function (u) { return pp() + H.glow(320, 400, 330, 330, 1, at(u, 0, .6)) + H.uterus(320, 380, 1.9, { squeeze: 1 - .3 * at(u, .4, .8) }) + H.waves(230, 720, 6, 90, 36) + chip("سخونة", 320, 90, ORG, at(u, .1, .3), 28); });
shot([16, 2], fly(W, [320, 390, 1.25], 1.4), function (u) { return pp() + H.glow(320, 400, 330, 330, 1, 1) + H.uterus(320, 380, 1.9, { squeeze: .7 * (1 - at(u, .1, .9)) }) + H.waves(230, 720, 6, 90, 36) + chip("العضلة بترتخي", 320, 610, OLV, at(u, .5, .3)); });
shot([16, 3], S0, function (u) { return pp() + H.uterus(320, 200, 1.32, { squeeze: 1 }) + chip("تقلّص = وجع", 320, 396, RED, at(u, .1, .3)) + H.glow(320, 580, 280, 200, 1, .85) + H.uterus(320, 580, 1.32) + chip("مع الدفا: مرتخية", 320, 740, OLV, at(u, .4, .3)); });
// 17 · the trial: a heat patch did as well as ibuprofen
function crowd(t, k) { var o = "", F = [HERC, { base: "womanHijab" }, { base: "woman" }, HERC, { base: "womanHijab" }]; for (var r = 0; r < 3; r++) for (var i = 0; i < 5; i++) { var n = r * 5 + i, q = clamp(k * 15 - n); if (q <= 0) continue; var C = ["#b25a5f", "#4a6f8a", "#c9a24a", "#5e8a6a", "#8a6aa0"][(n * 2 + r) % 5]; o += G("", PERSON.front({ x: 84 + i * 118 + (r % 2 ? 24 : -8), y: 330 + r * 140, s: .72, outfit: Object.assign({}, F[(i + r) % 5], { colors: { shirt: C, shirtD: "#5a4a44" } }), breath: .5 + .4 * Math.sin(t * 2 + n), face: { eyes: blink(t + n * .7), brows: "neutral", mouth: "smile" } }).svg, q); } return o; }
shot(17, S0, function (u, d, t) { return pp() + crowd(t, at(u, 0, .8)) + big(320, 130, count(80, at(u, .1, 1.1)), ORG, 110) + T("ست في التجربة", 320, 172, 28, INK, 700); });
shot([17, 1], fly(W, [320, 400, 1.2], 1.5), function (u) { return pp() + H.patch(320, 390, 2.2) + chip("لزقة دافية", 320, 610, ORG, at(u, .1, .3), 28); });
shot([17, 2], S0, function (u) { return pp() + H.patch(320, 210, 1.75) + G("", big(320, 480, "=", ORG, 120), at(u, .3, .3)) + G("", H.blister(320, 600, 1.5), at(u, .4, .4)) + chip("لزقة حرارية", 320, 372, ORG) + chip("إيبوبروفين", 320, 730, PNK, at(u, .6, .3)); });
// 18 · so where's the problem?
shot(18, S0, function (u, d, t) { return pp() + H.scratch(-150, 40, 1.8) + qm(500, 640, at(u, 0, .3), 200); });
// 19 · the skin's oils lock the water in
shot(19, S0, function (u) { return pp() + H.barrier(40, 250, 1) + label(330, 236, 470, 120, "طبقة الدهون", GOLD, at(u, .2, .5), 26) + label(150, 350, 130, 130, "خلايا الجلد", PNK, at(u, .5, .5), 24); });
shot([19, 1], fly(W, [320, 460, 1.35], 1.4), function (u) { return pp() + H.barrier(40, 250, 1) + chip("المية محبوسة جوه", 320, 640, SLT, at(u, .4, .3)); });
// 20 · scalding water strips them, like grease off a plate
shot(20, S0, function (u, d) { return pp() + H.barrier(40, 380, 1, { strip: at(u, .2, 1.3) }) + H.shower(150, -60, .74, { hot: 1, L: 430, fan: 60 }) + Z.smoke([[100, 400], [300, 390], [500, 400]], 330, { n: 8, drift: 16, op: .5 }); });
function plateS() { return H.shower(150, -60, .74, { hot: 1, L: 560, fan: 60 }) + H.plate(320, 560, 1.32) + Z.smoke([[160, 600], [320, 560], [500, 600]], 480, { n: 8, drift: 16, op: .5 }); }
shot([20, 1], S0, function (u) { return pp() + plateS() + label(200, 590, 145, 725, "دهن", GOLD, at(u, .2, .4), 26); });
shot([20, 2], fly(W, [325, 520, 1.25], 1.2), function (u) { return pp() + plateS() + label(200, 590, 145, 725, "دهن", GOLD, 1, 26) + label(430, 580, 500, 715, "اتشال", SLT, at(u, .1, .4), 26); });
// 21 · dry and itchy
shot(21, S0, function (u) { return pp() + H.barrier(40, 250, 1, { strip: 1 }) + label(340, 280, 480, 130, "شقوق", RED, at(u, .1, .4), 26) + label(170, 240, 140, 130, "المية بتهرب", SLT, at(u, .3, .4), 24); });
shot([21, 1], S0, function (u, d, t) { return pp() + G('translate(-60 0)', scratchWoman(320, 640, 2.7, t)) + circ(490, 610, 140, G('translate(490 610) scale(.95) translate(-330 -250)', H.scratch(-196, -14, 1.62)), at(u, .3, .4)) + chip("بياكلك!", 500, 110, RED, at(u, .5, .3), 28); });
// 22 · the dermatologists: warm, 5 to 10 minutes, moisturizer
shot(22, S0, function (u, d, t) { return pp() + PERSON.front({ x: 320, y: 640, s: 2.6, outfit: { base: "doctorHijab" }, breath: .5 + .4 * Math.sin(t * 2), face: { eyes: blink(t), brows: "neutral", mouth: Math.sin(t * 13) > 0 ? "open" : "smile" }, head: { tilt: 2 * Math.sin(t * 1.6) } }).svg + chip("دكتورة جلدية", 320, 60, SLT, at(u, .2, .3), 26); });
shot([22, 1], S0, function (u) { return pp() + H.thermo(320, 540, 1.95, .8 - .35 * at(u, 0, .7), "#e0a03a") + chip("دافية", 320, 720, ORG, at(u, .2, .3), 30); });
shot([22, 2], S0, function (u) { return pp() + H.timer(320, 380, 1.9, 5, 10) + chip("5 لـ 10 دقايق", 320, 690, OLV, at(u, .2, .3), 30); });
shot([22, 3], fly(W, [320, 400, 1.2], 1.6), function (u, d, t) { return pp() + H.jar(320, 390, 2.3) + [[110, 220], [540, 200], [90, 560], [560, 580], [500, 120]].map(function (q, i) { return H.drop(q[0], q[1] + 5 * Math.sin(t * 2 + i), 15); }).join("") + chip("وجلدك لسه مندّي", 320, 640, PNK, at(u, .5, .3)); });
// 23 · pampering? no: a cold body warming itself
shot(23, S0, function (u, d, t) { return pp() + washScene(t) + chip("دلع؟", 540, 640, "#8a8272", at(u, .5, .3), 40); });
shot([23, 1], S0, function (u, d, t) { return pp() + washScene(t) + chip("دلع؟", 540, 640, "#8a8272", 1, 40) + cross(320, 400, 4, at(u, 0, .35)); });
shot([23, 2], fly(W, [320, 360, 1.2], 1.6), function (u, d, t) { return pp() + H.glow(320, 400, 330, 400, 1, .3 + .5 * at(u, .3, 1.2)) + coldWoman(320, 640, 2.7, t); });
// 24 · the recap: three circles
function recap(n, u) { var k = function (i) { return i < n - 1 ? 1 : i === n - 1 ? at(u, 0, .4) : 0; };
  return circ(180, 180, 142, H.thermalHand(180, 250, 4.6, 1, [[0, "#ffd36a"], [.5, "#7fd0b0"], [1, "#2a55b8"]]) + H.flake(80, 150, 16) + H.flake(280, 140, 16), k(0)) + chip("أطراف أبرد", 180, 344, SLT, k(0)) +
    circ(460, 380, 142, H.brain(346, 292, .33, { glow: 1 }), k(1)) + chip("مخ بيحب الدفا", 460, 546, ORG, k(1)) +
    circ(180, 590, 142, H.barrier(60, 520, .46) + H.drop(120, 494, 14) + H.drop(180, 480, 14) + H.drop(240, 494, 14), k(2)) + chip("مية أهدى", 180, 744, OLV, k(2)); }
shot(24, S0, function (u, d, t) { return pp() + washScene(t); });
shot([24, 1], S0, function (u) { return pp() + recap(1, u); });
shot([24, 2], S0, function (u) { return pp() + recap(2, u); });
shot([24, 3], S0, function (u) { return pp() + recap(3, u); });
// 25 · the strangest: inside she is slightly warmer, though her hands are icy
function cores(t, a, b, h) { var fa = { eyes: blink(t), brows: "raised", mouth: "smile" }, fb = { eyes: 1.1 * blink(t + 1), brows: "raised", mouth: "neutral", look: [-.8, 0] };
  return pair(t, h, { y: 440, s: 1.75, core: 1, fa: fa, fb: fb }) + H.glow(170, 335, 100, 130, 1, a) + H.glow(170, 335, 70, 90, 1, a) + H.glow(470, 335, 84, 110, 1, b); }
shot(25, S0, function (u, d, t) { return pp() + cores(t, at(u, .5, .7), 0, 0) + big(170, 74, "36.6°", RED, 50, at(u, .7, .3)); });
shot([25, 1], S0, function (u, d, t) { return pp() + cores(t, 1, .8 * at(u, 0, .5), 0) + big(170, 74, "36.6°", RED, 50) + big(470, 74, "36.3°", ORG, 50, at(u, .1, .3)) + chip("حرارة الجسم من جوه", 320, 745, INKC, at(u, .3, .3)); });
shot([25, 2], fly(W, [170, 500, 2], 1.3), function (u, d, t) { return pp() + cores(t, 1, .8, at(u, 0, .5)) + big(170, 74, "36.6°", RED, 50) + big(470, 74, "36.3°", ORG, 50); });
shot([25, 3], still(170, 500, 2), function (u, d, t) { return pp() + cores(t, 1, .8, 1) + G("", H.flake(52, 470, 13) + H.flake(290, 450, 11) + H.flake(60, 610, 10) + H.flake(285, 600, 13), at(u, 0, .4)) + chip("متلجة!", 170, 640, SLT, at(u, .2, .3), 18); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + H.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">', L1 = LN[1].start, L2 = LN[2].start;
  var tr = function (g) { return G('translate(0 -44) scale(.95)', g); }, x;
  if (t < L2 - .15) { x = at(t, 1.3, .35);   // the hand turns the lever, then she is under the water
    if (t < L1) s += (x < 1 ? tr(mixerScene(t * 1.7 + .42)) : "") + G("", tr(washScene(t)), x);
    else { var h = at(t, L1 - .02, .3), v = t - L1; s += (h < 1 ? tr(washScene(t)) : "") + G("", tr(scaldScene(v < .8 ? Math.min(.5, v * .6) : .5 + (v - .8))) + G("", tr(chip("آاااه!", 540, 130, RED, at(v, 1.35, .25), 34))), h); } }
  else s += tr('<rect width="322" height="800" fill="#f3d9c0"/><rect x="320" width="322" height="800" fill="#cfe0ea"/>' + H.shower(34, -8, .52, { L: 700, fan: 10 }) + PERSON.front({ x: 158, y: 640, s: 1.6, outfit: HER, face: { eyes: 0, brows: "raised", mouth: "smile" }, breath: .5 + .4 * Math.sin(t * 2), head: { tilt: 4 * Math.sin(t * 2) } }).svg + H.shower(34, -8, .52, { L: 190, fan: 10 }) +
    H.shower(354, -8, .52, { hot: 1, L: 700, fan: 10 }) + scaldMan(440, 640, 1.6, 2.4 + t - L2) + '<path d="M320 0 V800" stroke="#2a2016" stroke-width="3"/>' + H.thermo(320, 600, .9, .72, "#d2452b") + chip("نفس السخونة", 320, 716, INKC, at(t, L2 + .1, .3), 26));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + H.DEFS + H.shower(52, 34, .21, { hot: 1, L: 420, fan: 20 }) + Z.smoke([[60, 150], [130, 140]], 80, { n: 4, drift: 6 }); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + H.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + H.thermalHand(100, 200, 3.3, 1, [[0, "#ffd36a"], [.5, "#7fd0b0"], [1, "#2a55b8"]]) + H.brain(196, 70, .29, { glow: 1 }) + H.barrier(396, 110, .33) +
    callout("1", 40, 60, ease(u / .3)) + callout("2", 220, 50, ease(u / .3 - .5)) + callout("3", 420, 70, ease(u / .3 - 1));
};
