/* «الديجا فو» — the episode's own drawings (sketch style). Panel units 640 × 786.
   The head is the shared person kit in profile (PERSON.side, scaled up, cut at the chest), with the skull opened the way
   «طب إزاي؟» v04 / v11 open it: a bone ring, the brain with its gyri, the cerebellum hatched, the brainstem.
   Brain layout after the lateral lobes diagram and the hippocampus model listed in ../refs/SOURCES.md:
   frontal lobe in front, temporal lobe under the lateral sulcus just above the ear, the hippocampus curled inside the
   temporal lobe (shown dashed: it sits on the inner face), the rhinal cortex beside its front end. */
var DV = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var TIS = "#dca58c", TISD = "#b8735c", BONE = "#efe3c8", BONED = "#d8c7a2", CERE = "#c98a72", STEM = "#d39a80", HIPC = "#8f9a5a";
var N = 0;
function f(n) { return (+n).toFixed(1); }
function now() { return (typeof window !== "undefined" && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function P(pts, close) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var l = pts[pts.length - 1]; return d + " L" + f(l[0]) + " " + f(l[1]) + (close ? " Z" : ""); }
function line(pts, col, w, ex) { return '<path d="' + P(pts) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { return '<path d="' + P(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function poly(pts, fill, sw, ex) { return '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function T(t, x, y, sz, col, w, anc) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anc || "middle") + '" style="font:' + (w || 800) + ' ' + sz + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + t + '</text>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + Math.max(0, op).toFixed(3) + '"' : "") + '>' + inner + '</g>'; }

// ── the brain, in its own units: front = +x, 200 wide, top −75, temporal lobe bottom ≈ +58 ──
var CEREBRUM = [[100, 8], [96, -24], [80, -50], [52, -68], [14, -76], [-24, -72], [-58, -60], [-86, -38], [-100, -8], [-98, 18], [-84, 34], [-58, 40], [-34, 44], [-14, 54], [16, 58], [42, 52], [58, 40], [64, 24], [72, 22], [88, 30], [99, 22]];
var SYLVIAN = [[64, 24], [44, 16], [18, 8], [-8, 2], [-30, -4]];                     // the lateral sulcus: temporal lobe under it
var CENTRAL = [[-2, -75], [4, -56], [12, -40], [16, -24], [24, -8], [26, 6]];         // the central sulcus: frontal lobe in front of it
var FRONTAL = [[100, 8], [96, -24], [80, -50], [52, -68], [14, -76], [-2, -75], [4, -56], [12, -40], [16, -24], [24, -8], [26, 6], [44, 16], [64, 24], [72, 22], [88, 30], [99, 22]];
var TEMPORAL = [[64, 24], [44, 16], [18, 8], [-8, 2], [-30, -4], [-52, 6], [-70, 30], [-58, 40], [-34, 44], [-14, 54], [16, 58], [42, 52], [58, 40]];
var HIPPO = [[44, 34], [30, 38], [12, 40], [-8, 36], [-24, 26], [-32, 12], [-30, 2]];   // the hippocampus: a curled band, front end low, tail curling up and back
var RHINAL = [52, 40];                                                                     // the rhinal cortex, beside its front end: the «familiar» signal
function gyri(seed, n) {   // short wiggly folds scattered over the surface (clipped to the cerebrum)
  var s = "";
  for (var i = 0; i < n; i++) {
    var x = -95 + rnd(seed + i * 3) * 190, y = -72 + rnd(seed + i * 3 + 1) * 128, a = rnd(seed + i * 3 + 2) * Math.PI * 2, L = 16 + rnd(i + seed * 7) * 22, pts = [];
    for (var k = 0; k <= 4; k++) { var u = k / 4, w = Math.sin(u * Math.PI * 2 + i) * 5; pts.push([x + Math.cos(a) * L * u - Math.sin(a) * w, y + Math.sin(a) * L * u + Math.cos(a) * w]); }
    s += line(pts, TISD, 2.8);
  }
  return s;
}
var GYRI = gyri(11, 70);
// o: {frontal 0..1 blue, temporal 0..1 olive, hippo 0..1 (dashed hippocampus), glow 0..1 (rhinal glow), spark 0..1, dim 0..1}
function brain(o) {
  o = o || {}; var id = "dvb" + (++N), t = now(), s = "";
  s += '<clipPath id="' + id + '"><path d="' + P(CEREBRUM, true) + '"/></clipPath>';
  // cerebellum (hatched folia) and brainstem behind the cerebrum
  s += shape([[-20, 40], [-16, 70], [-22, 96], [-40, 104], [-44, 86], [-38, 60], [-36, 42]], STEM, 2.2);
  s += '<ellipse cx="-64" cy="50" rx="34" ry="21" fill="' + CERE + '" stroke="' + INK + '" stroke-width="2.2"/>';
  for (var i = 0; i < 7; i++) s += line([[-94 + i * 2, 42 + i * 3.5], [-64, 36 + i * 4.2], [-34 - i * 2, 42 + i * 3.5]], "#a8654f", 1.4);
  s += shape(CEREBRUM, TIS, 2.6);
  var inner = GYRI;
  if (o.frontal) inner += G("", '<path d="' + P(FRONTAL, true) + '" fill="#86a9c4"/>', .75 * o.frontal);
  if (o.temporal) inner += G("", '<path d="' + P(TEMPORAL, true) + '" fill="#a3b06e"/>', .7 * o.temporal);
  if (o.glow) { var b = .85 + .15 * Math.sin(t * 4); inner += '<circle cx="' + RHINAL[0] + '" cy="' + RHINAL[1] + '" r="' + f(30 * b) + '" fill="#f0c66a" opacity="' + f(.55 * o.glow) + '"/><circle cx="' + RHINAL[0] + '" cy="' + RHINAL[1] + '" r="' + f(14 * b) + '" fill="' + ORANGE + '" opacity="' + f(.8 * o.glow) + '"/>'; }
  s += G("", '<g clip-path="url(#' + id + ')">' + inner + '</g>');
  s += line(SYLVIAN, INK, 2.8) + line(CENTRAL, INK, 2.4);
  if (o.hippo) {   // seen through the cortex: a dashed curled band
    s += G("", line(HIPPO, HIPC, 13) + line(HIPPO, INK, 1.8, ' stroke-dasharray="5 4"') + line(HIPPO.map(function (p) { return [p[0] + 1, p[1] - 6]; }), INK, 1.4, ' stroke-dasharray="5 4"'), o.hippo);
  }
  if (o.spark) s += spark(RHINAL[0] - 4, RHINAL[1] - 4, o.spark, 1.3);
  if (o.dim) s = G("", s, 1 - .5 * o.dim);
  return s;
}
function spark(x, y, k, sc) {   // a small electric spark that flickers
  var t = now(), on = (Math.sin(t * 23) + Math.sin(t * 37)) > -.4 ? 1 : .25, s = "";
  for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3 + t * 2, r1 = 6 * sc, r2 = (16 + 6 * Math.sin(t * 9 + i)) * sc; s += line([[x + Math.cos(a) * r1, y + Math.sin(a) * r1], [x + Math.cos(a + .25) * (r1 + r2) / 2, y + Math.sin(a + .25) * (r1 + r2) / 2], [x + Math.cos(a) * r2, y + Math.sin(a) * r2]], "#e9b949", 3 * sc); }
  s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(6 * sc) + '" fill="#fff6c8" stroke="' + ORANGE + '" stroke-width="' + f(2 * sc) + '"/>';
  return G("", s, clamp(k) * on);
}

// ── the head: the person kit in profile, scaled up, cut at the chest, the skull opened ──
// x, y: the centre of the head on the panel; sc: px per kit unit (8 ≈ a head 400 px tall).
// o: brain options + {face, cut: 0..1 how open the skull is, outfit, breath}
var HEAD_C = [6, -166], BR_O = [-3, -14.5], BR_S = .195;   // the kit's head centre (hip-relative) and where the brain sits in it
function head(x, y, sc, o) {
  o = o || {}; var t = now(), br = .5 + .5 * Math.sin(t * 1.7), cut = o.cut == null ? 1 : o.cut;
  var blink = (Math.sin(t * 2.3 + 1) > .985) ? .05 : 1, fc = Object.assign({ eyes: 1, brows: "neutral", mouth: "neutral" }, o.face || {});
  if (fc.eyes > .2) fc.eyes *= blink;
  var hipX = x - HEAD_C[0] * sc, hipY = y - HEAD_C[1] * sc - br * .7 * sc * .5;
  var id = "dvh" + (++N);
  var p = PERSON.side({ x: hipX, y: hipY, s: sc, dir: 1, breath: br, face: fc, head: { tilt: o.tilt || 0 }, outfit: o.outfit || "casual", arms: [{ sh: 4, el: 8 }, { sh: -2, el: 8 }] });
  var kk = (o.ink || 3.6) / (2.2 * sc), body = thin(p.svg, kk);
  var s = '<clipPath id="' + id + '"><rect x="' + f(x - 60 * sc) + '" y="' + f(y - 60 * sc) + '" width="' + f(120 * sc) + '" height="' + f((o.clip || 108) * sc) + '"/></clipPath><g clip-path="url(#' + id + ')">' + body + '</g>';
  if (cut > 0) {
    var hx = x, hy = y - br * .7 * sc * .5 * 0;   // the brain moves with the head
    var tr = "translate(" + f(hx + BR_O[0] * sc) + " " + f(hy + BR_O[1] * sc) + ") scale(" + f(BR_S * sc) + ")";
    var ex = function (q) { return [q[0] * 1.09, -10 + (q[1] + 10) * 1.09]; };
    var ring = CEREBRUM.slice(0, 9).map(ex).concat([[-110, 22], [-106, 58], [-82, 78], [-54, 80], [-52, 112], [-12, 112], [-10, 70], [10, 68]], CEREBRUM.slice(14).map(ex));
    var b = '<path d="' + P(ring, true) + '" fill="' + BONE + '" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<path d="' + P(ring, true) + '" fill="none" stroke="' + BONED + '" stroke-width="6" transform="translate(0 -10) scale(.97) translate(0 10)"/>' + '<path d="' + P(ring, true) + '" fill="#7a4a3a" opacity=".18" transform="translate(0 -10) scale(.94) translate(0 10)"/>' + brain(o);
    s += G(tr, b, cut);
    // the ear goes back on top: the temporal lobe sits right above it
    s += G("translate(" + f(hx) + " " + f(hy) + ") scale(" + f(sc) + ")", '<path d="M-5 -4 C3 -6 5 8 -3 10 C-1 6 -1 0 -5 -4 Z" fill="' + PERSON.colors.skin + '" stroke="' + INK + '" stroke-width="' + f(2.4 / sc) + '"/><path d="M-2.5 -1 C1 -1 1.5 5 -1.5 6" stroke="' + PERSON.colors.skinD + '" stroke-width="1.1" fill="none"/>', cut);
  }
  return s;
}
// the kit's ink outlines scale with the figure; at head close-up size they would be 15 px thick, so ink strokes are thinned
// back to the sketch's 2–3 px (only ink-coloured strokes: brows, hair strands and shading keep their weight)
function thin(svg, k) {
  svg = svg.replace(/stroke="#2a2016" stroke-width="([\d.]+)"/g, function (m, w) { return 'stroke="#2a2016" stroke-width="' + (w * k).toFixed(3) + '"'; });
  return svg.replace(/r="([\d.]+)" fill="#2a2016"/g, function (m, r) { return 'r="' + Math.max(0, r - 1.3 * (1 - k) * 1).toFixed(2) + '" fill="#2a2016"'; });
}
// a point given in brain units → panel coordinates, for labels on a head drawn with head(x, y, sc)
function bpt(x, y, sc, bx, by) { return [x + (BR_O[0] + bx * BR_S) * sc, y + (BR_O[1] + by * BR_S) * sc]; }

// ── the two lamps of recognition: «مألوف» (the feeling) and «فين؟» (the memory of where) ──
function lamp(x, y, on, col, name, sub) {
  var t = now(), g = .85 + .15 * Math.sin(t * 5), s = "";
  if (on > 0) s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(40 * g) + '" fill="' + col + '" opacity="' + f(.22 * on) + '"/>';
  s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="24" fill="#d9d2c1" stroke="' + INK + '" stroke-width="2.6"/>';
  if (on > 0) s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="24" fill="' + col + '" opacity="' + f(on) + '"/><circle cx="' + f(x - 7) + '" cy="' + f(y - 8) + '" r="6" fill="#fff" opacity="' + f(.6 * on) + '"/>';
  s += '<rect x="' + f(x - 12) + '" y="' + f(y + 22) + '" width="24" height="12" rx="2" fill="#8a8170" stroke="' + INK + '" stroke-width="2"/>';
  s += T(name, x, y + 62, 22, on > .5 ? col : "#6d6a64") + (sub ? T(sub, x, y + 86, 15, "#6d6a64", 700) : "");
  return s;
}
function lamps(x, y, a, b, k) {   // a = «مألوف» on, b = «فين؟» on; k fades the panel in
  var s = '<rect x="' + f(x - 130) + '" y="' + f(y - 46) + '" width="260" height="150" rx="12" fill="#f6f0e2" stroke="' + INK + '" stroke-width="2.4"/>' +
    lamp(x - 62, y, a, OLIVE, "مألوف", "الإحساس") + lamp(x + 62, y, b, BLUE, "فين؟", "الذكرى");
  return G("", s, k == null ? 1 : k);
}

// ── an isometric room (as «طب إزاي؟» v11/v12 draw rooms): floor, two walls, a window, a door, a sofa, a rug, a lamp ──
// o: {wall, wall2, floor, sofa, rug, faded 0..1 (an old memory, sepia), frame: a picture on the wall, man: svg drawn inside}
function iso(x, y, s) { return function (u, v, h) { return [x + (u - v) * .866 * s, y + (u + v) * .5 * s - h * s]; }; }
function room(x, y, s, o) {
  o = o || {}; var Q = iso(x, y, s), q = function (pts) { return pts.map(function (p) { return Q(p[0], p[1], p[2]); }); }, r = "";
  var W = 200, D = 200, H = 150;
  r += poly(q([[0, 0, 0], [W, 0, 0], [W, D, 0], [0, D, 0]]), o.floor || "#d9c49b", 2.4);                    // floor
  for (var i = 1; i < 8; i++) r += line(q([[i * W / 8, 0, 0], [i * W / 8, D, 0]]), "rgba(42,32,22,.18)", 1.2);  // boards
  r += poly(q([[0, 0, 0], [0, D, 0], [0, D, H], [0, 0, H]]), o.wall2 || "#b9c4c2", 2.4);                    // left wall
  r += poly(q([[0, 0, 0], [W, 0, 0], [W, 0, H], [0, 0, H]]), o.wall || "#d8cdb7", 2.4);                     // back wall
  // window on the left wall (sky, cross bars)
  r += poly(q([[0, 120, 50], [0, 170, 50], [0, 170, 120], [0, 120, 120]]), "#cfe0e6", 2.2) + line(q([[0, 145, 50], [0, 145, 120]]), INK, 2) + line(q([[0, 120, 85], [0, 170, 85]]), INK, 2);
  // door on the back wall, right
  r += poly(q([[150, 0, 0], [185, 0, 0], [185, 0, 100], [150, 0, 100]]), o.door || "#a9784d", 2.2) + '<circle cx="' + f(Q(156, 0, 50)[0]) + '" cy="' + f(Q(156, 0, 50)[1]) + '" r="3" fill="' + INK + '"/>';
  if (o.frame) r += poly(q([[60, 0, 80], [100, 0, 80], [100, 0, 115], [60, 0, 115]]), "#f2ead6", 2) + poly(q([[66, 0, 86], [94, 0, 86], [94, 0, 109], [66, 0, 109]]), o.frame, 1.4);
  // rug
  r += poly(q([[50, 60, 0], [150, 60, 0], [150, 150, 0], [50, 150, 0]]), o.rug || "#bd7a5c", 1.8) + poly(q([[60, 70, 0], [140, 70, 0], [140, 140, 0], [60, 140, 0]]), "none", 1.2);
  // sofa against the back wall, left of the door: seat block, back, two arms
  var sc = o.sofa || "#8e9468", scd = o.sofaD || "#6f7550";
  function box(u0, v0, h0, u1, v1, h1, c, cd) {
    return poly(q([[u0, v1, h0], [u1, v1, h0], [u1, v1, h1], [u0, v1, h1]]), c, 2) + poly(q([[u1, v0, h0], [u1, v1, h0], [u1, v1, h1], [u1, v0, h1]]), cd, 2) + poly(q([[u0, v0, h1], [u1, v0, h1], [u1, v1, h1], [u0, v1, h1]]), c, 2);
  }
  r += box(20, 4, 0, 130, 22, 60, sc, scd) + box(20, 22, 0, 130, 56, 28, sc, scd) + box(20, 22, 0, 34, 56, 42, sc, scd) + box(116, 22, 0, 130, 56, 42, sc, scd);
  // a floor lamp in the far corner
  r += line(q([[8, 8, 0], [8, 8, 95]]), INK, 2.4) + poly(q([[0, 0, 95], [18, 0, 95], [16, 16, 115], [0, 16, 115]]), o.shade || "#e9c47a", 1.8);
  var lg = Q(9, 8, 104), gk = .5 + .5 * Math.sin(now() * 2.4);   // the lamp glows and breathes: calm life in a still room
  r += '<circle cx="' + f(lg[0]) + '" cy="' + f(lg[1]) + '" r="' + f(s * (22 + 8 * gk)) + '" fill="#f0c66a" opacity="' + f(.18 + .22 * gk) + '"/>';
  var cl = Q(0, 133, 102), cx = (now() * 6) % 40;   // a cloud drifting past the window
  r += '<ellipse cx="' + f(cl[0] + cx * .866 * s * .4) + '" cy="' + f(cl[1] + cx * .5 * s * .4) + '" rx="' + f(7 * s) + '" ry="' + f(3 * s) + '" fill="#fbf8f1" opacity=".85"/>';
  if (o.man) r += o.man;
  if (o.faded) r = '<g style="filter:sepia(' + f(.8 * o.faded) + ') saturate(' + f(1 - .5 * o.faded) + ')" opacity="' + f(1 - .45 * o.faded) + '">' + r + '</g>';
  return r;
}
// the panel point of a room's floor spot (u, v, h) for room(x, y, s)
function roomPt(x, y, s, u, v, h) { return iso(x, y, s)(u, v, h || 0); }

// ── a speech or thought bubble ──
function bubble(x, y, w, h, inner, k, tail, thought) {
  if (k <= 0) return ""; var s = '<rect x="' + f(x - w / 2) + '" y="' + f(y - h / 2) + '" width="' + w + '" height="' + h + '" rx="18" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>';
  if (tail) s += thought ? '<circle cx="' + f(tail[0] * .5 + x * .5) + '" cy="' + f(tail[1] * .5 + (y + h / 2) * .5) + '" r="7" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.2"/><circle cx="' + f(tail[0]) + '" cy="' + f(tail[1]) + '" r="4" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>'
    : '<path d="M' + f(x - 14) + ' ' + f(y + h / 2 - 1.5) + ' L' + f(tail[0]) + ' ' + f(tail[1]) + ' L' + f(x + 14) + ' ' + f(y + h / 2 - 1.5) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/><path d="M' + f(x - 12) + ' ' + f(y + h / 2 - 1) + ' H' + f(x + 12) + '" stroke="#fbf8f1" stroke-width="4"/>';
  return G("", s + G("translate(" + f(x) + " " + f(y) + ")", inner), k);
}
// a loop arrow (the «again» sign of déjà vu)
function loop(x, y, r, k, col, w) {
  col = col || ORANGE; w = w || 6; var a0 = -.3, a1 = a0 + Math.PI * 1.7 * clamp(k), pts = [];
  for (var i = 0; i <= 24; i++) { var a = a0 + (a1 - a0) * i / 24; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); }
  if (k <= 0) return ""; var e = pts[pts.length - 1], a = a1 + Math.PI / 2, s = line(pts, col, w);
  if (k > .95) s += '<path d="M' + f(e[0] + Math.cos(a) * 14) + ' ' + f(e[1] + Math.sin(a) * 14) + ' L' + f(e[0] + Math.cos(a - 2.3) * 14) + ' ' + f(e[1] + Math.sin(a - 2.3) * 14) + ' L' + f(e[0] + Math.cos(a + 2.3) * 14) + ' ' + f(e[1] + Math.sin(a + 2.3) * 14) + ' Z" fill="' + col + '"/>';
  return s;
}
// an eye seen from the side (for the myth): white, iris, a nerve running back
function eye(x, y, r) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + r + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><circle cx="' + f(x + r * .55) + '" cy="' + f(y) + '" r="' + f(r * .4) + '" fill="#4a6f8a" stroke="' + INK + '" stroke-width="2"/><circle cx="' + f(x + r * .7) + '" cy="' + f(y) + '" r="' + f(r * .18) + '" fill="' + INK + '"/>'; }
// a small brain icon (for the bumper and the myth)
function brainIcon(x, y, sc, o) { return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(sc) + ")", brain(o || {})); }
// dark glasses and a white cane for the blind man, on a PERSON.front() figure (joints from its result)
function glasses(hc, s) { var x = hc[0], y = hc[1] - 2 * s; return '<path d="M' + f(x - 19 * s) + ' ' + f(y) + ' H' + f(x + 19 * s) + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/><ellipse cx="' + f(x - 8 * s) + '" cy="' + f(y + 2 * s) + '" rx="' + f(7.5 * s) + '" ry="' + f(5.5 * s) + '" fill="#1e1e22" stroke="' + INK + '" stroke-width="' + f(1.5 * s) + '"/><ellipse cx="' + f(x + 8 * s) + '" cy="' + f(y + 2 * s) + '" rx="' + f(7.5 * s) + '" ry="' + f(5.5 * s) + '" fill="#1e1e22" stroke="' + INK + '" stroke-width="' + f(1.5 * s) + '"/>'; }
function cane(wr, floorY) { var a = [wr[0], wr[1] - 14], b = [wr[0] + 34, floorY]; return line([a, b], INK, 9) + line([a, b], "#f4f2ec", 6) + line([[b[0] - 3, floorY - 34], b], ORANGE, 6); }

return { brain: brain, head: head, bpt: bpt, spark: spark, lamp: lamp, lamps: lamps, room: room, roomPt: roomPt, bubble: bubble, loop: loop, eye: eye, brainIcon: brainIcon, glasses: glasses, cane: cane,
  line: line, shape: shape, T: T, RHINAL: RHINAL, HIPPO: HIPPO };
})();
