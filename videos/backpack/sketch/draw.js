/* «الشنطة على كتف واحد» — the episode's own drawings (sketch style), used by shots.js and review.html.
   People: the shared person kit (videos/_templates/people/person.js), from behind with o.back for the spine scenes.
   Anatomy drawn through the shirt, as the reference «شنو يصير بظهرك» draws the spine through the T-shirt:
   the vertebral column (24 vertebrae + sacrum), the trapezius (occiput → shoulder tips → T12), and the muscles beside the
   spine (erector spinae + quadratus lumborum). Panel units: 640 × 786. */
var BP = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", RED = "#b8463a";
var BAG = "#3f5f73", BAGD = "#2e4757", BAGL = "#5b7d92", BONE = "#efe6d2", BONED = "#cdbf9f", MUS = "#d98b7a", MUSD = "#b86a5a", XR = "#f4efe3";
var OUT = { base: "casual", colors: { shirt: "#7fa39a", shirtD: "#5f8279", pants: "#4b5a6e", pantsD: "#38445a" } };
function f(n) { return (+n).toFixed(1); }
function P(pts, close) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + (close ? " Q" + f(L[0]) + " " + f(L[1]) + " " + f(pts[0][0]) + " " + f(pts[0][1]) + " Z" : " L" + f(L[0]) + " " + f(L[1])); }
function line(pts, col, w, ex) { return '<path d="' + P(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { return '<path d="' + P(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function txt(x, y, s, size, col, anchor) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:800 ' + size + 'px \'Noto Sans Arabic\';fill:' + (col || INK) + '">' + s + '</text>'; }
function tag(x, y, s, col, side, dy) {   // leader-line label: dot, line, the word in a dark chip
  col = col || INK; side = side || 1; dy = dy == null ? -34 : dy; var tx = x + side * 60, ty = y + dy, w = s.length * 13 + 22;
  return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="4" fill="' + col + '"/>' + line([[x, y], [tx, ty]], col, 1.8) +
    '<rect x="' + f(side > 0 ? tx : tx - w) + '" y="' + f(ty - 17) + '" width="' + w + '" height="32" rx="7" fill="' + col + '"/>' + txt(side > 0 ? tx + w / 2 : tx - w / 2, ty + 6, s, 19, "#fbf8f1");
}
function arrow(a, b, col, w) { col = col || ORANGE; w = w || 4; var ang = Math.atan2(b[1] - a[1], b[0] - a[0]), h = 6 + w * 2.4;
  return line([a, [b[0] - Math.cos(ang) * h * .6, b[1] - Math.sin(ang) * h * .6]], col, w) + '<path d="M' + f(b[0]) + ' ' + f(b[1]) + ' L' + f(b[0] - Math.cos(ang - .45) * h) + ' ' + f(b[1] - Math.sin(ang - .45) * h) + ' L' + f(b[0] - Math.cos(ang + .45) * h) + ' ' + f(b[1] - Math.sin(ang + .45) * h) + ' Z" fill="' + col + '"/>'; }
function cross(x, y, r, col) { col = col || RED; return line([[x - r, y - r], [x + r, y + r]], col, r * .32) + line([[x + r, y - r], [x - r, y + r]], col, r * .32); }
function check(x, y, r, col) { col = col || OLIVE; return line([[x - r, y], [x - r * .3, y + r * .7], [x + r, y - r * .8]], col, r * .3); }
function iconBox(x, y, w, h, inner) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + w + '" height="' + h + '" fill="#f6f0e2" stroke="' + INK + '" stroke-width="2.6"/>' + inner; }

// ── the trunk frame of a person() pose: h up from the hip joints, x to the viewer's right (same as person.js) ──
function frame(o) { var s = o.s || 1, l = (o.lean || 0) * Math.PI / 180, up = [Math.sin(l), -Math.cos(l)], rt = [Math.cos(l), Math.sin(l)];
  return function (h, x) { return [o.x + (up[0] * h + rt[0] * x) * s, o.y + (up[1] * h + rt[1] * x) * s]; }; }

// a man seen from behind; o: {x, y, s, lean, shrug, arms, bag: "one" | "two" | null, spine, trap, erector}
//   spine: {bend} the skeleton through the shirt (column, ribs, shoulder blades, iliac crests); bend = lateral curve (units, + bulges to the viewer's right)
//   trap / erector: [left colour, right colour] (viewer's left/right) — the muscles over the bones, coloured by load
function back(o) {
  var po = Object.assign({ outfit: OUT, back: true, breath: .5 + .5 * Math.sin(now() * 2.2) }, o), T = frame(o), g = "";
  if (o.spine || o.trap || o.erector) po.overTorso = function (Tp, J, SR) { return anatomy(o, Tp, SR, J.torso); };
  var body = PERSON.front(po), J = body.joints;
  g += body.svg;
  if (o.bag) g += bagRear(o, T, J, o.shrug || [0, 0]);
  return { svg: g, J: J, T: T };
}
// ── the back's anatomy, after Gray's Anatomy plates 409 (superficial back: trapezius) and 389 (deep back: erector spinae,
// ribs, column, pelvis); levels in trunk units (H = 400, the hip joints at h 0): sacrum −8…28, L5–L1 28…64, T12–T1 64…121,
// C7–C1 121…150, scapula T2–T7 (h 112…80), iliac crest top h 32 ──
var CLIP = 0, SKINX = "#efcdb6", SKINXD = "#ddb093";
function anatomy(o, T, SR, torso) {
  var s = o.s || 1, bend = (o.spine && o.spine.bend) || 0, id = "bk" + (++CLIP), g = "";
  var cx = function (h) { var t = (h + 8) / 158; return bend * Math.sin(Math.PI * Math.max(0, Math.min(1, t))); };
  var A = function (h, x) { return T(h, cx(h) + x); };   // a point that follows the column's curve
  var W = function (n) { return f(n * s); };
  var bone = function (pts, close, w) { var d = P(pts, close); return close ? '<path d="' + d + '" fill="' + BONE + '" stroke="' + INK + '" stroke-width="' + W(w || 1.3) + '" stroke-linejoin="round"/>'
    : '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + W((w || 4) + 2.4) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="' + BONE + '" stroke-width="' + W(w || 4) + '" fill="none" stroke-linecap="round"/>'; };
  // the window: the trunk outline (plus the neck) shows the body under the shirt
  var neck = [T(118, -12), T(152, -10), T(152, 10), T(118, 12)];
  g += '<clipPath id="' + id + '"><path d="' + P(torso, true) + '"/><path d="M' + neck.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L") + ' Z"/></clipPath><g clip-path="url(#' + id + ')">';
  g += '<path d="' + P(torso, true) + '" fill="' + SKINX + '"/>';
  // ribs: 12 pairs from the column out and down (widest at the 7th–8th), 11 and 12 short and floating
  var RW = [26, 31, 35, 38, 41, 43, 44, 44, 42, 38, 30, 22];
  for (var r = 0; r < 12; r++) { var h = 121 - r * 4.75 - 2; [-1, 1].forEach(function (sd) {
    var w = RW[r], d = r > 9 ? 4 : 10;
    g += bone([A(h, sd * 7), A(h + 1.5, sd * 13), T(h - 1, sd * (w * .7)), T(h - d * .9, sd * w), T(h - d * 1.8, sd * (w - 2))], false, 3.2); }); }
  // shoulder blades: a triangle with rounded corners, the spine of the scapula ridge up to the acromion; a shrug lifts it
  [-1, 1].forEach(function (sd, i) { var u = SR[i] * .85;
    g += bone([T(112 + u, sd * 15), T(84 + u * .6, sd * 18), T(78 + u * .5, sd * 23), T(92 + u * .7, sd * 33), T(108 + u, sd * 40), T(114 + u, sd * 37), T(115 + u, sd * 24)], true, 1.5);
    g += line([T(84 + u * .6, sd * 20), T(110 + u, sd * 37)], BONED, 1.2 * s);
    g += bone([T(104 + u, sd * 16), T(110 + u, sd * 28), T(117 + u, sd * 41), T(120 + u, sd * 46)], false, 4.2); });
  // iliac crests and the sacrum
  [-1, 1].forEach(function (sd) { g += bone([T(4, sd * 9), T(22, sd * 16), T(32, sd * 26), T(30, sd * 36), T(20, sd * 41), T(2, sd * 42), T(-6, sd * 30)], true, 1.6); });
  g += bone([A(28, -11), A(28, 11), A(14, 8), A(-2, 4), A(-8, 0), A(-2, -4), A(14, -8)], true, 1.5);
  for (var k = 0; k < 4; k++) [-1, 1].forEach(function (sd) { var q = A(22 - k * 7, sd * 5); g += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + W(1.4) + '" fill="' + INK + '"/>'; });
  // the column, seen from behind: laminae, transverse processes, the spinous process pointing down
  var V = []; for (var v = 0; v < 5; v++) V.push([28 + v * 7.2 + 3.6, 7.2, "L"]); for (v = 0; v < 12; v++) V.push([64 + v * 4.75 + 2.4, 4.75, "T"]); for (v = 0; v < 7; v++) V.push([121 + v * 4.15 + 2, 4.15, "C"]);
  V.forEach(function (q) { var h = q[0], d = q[1] / 2, t = q[2], tw = t === "L" ? 15 : t === "T" ? 10 : 7.5, lw = t === "L" ? 7 : t === "T" ? 5.5 : 4.5;
    g += bone([A(h + d * .2, -tw), A(h + d * .7, -tw + 2), A(h + d * .5, -lw), A(h + d * .95, 0), A(h + d * .5, lw), A(h + d * .7, tw - 2), A(h + d * .2, tw), A(h - d * .2, tw - 1), A(h - d * .4, lw), A(h - d * .95, 0), A(h - d * .4, -lw), A(h - d * .2, -tw + 1)], true, 1.1);
    var sp = t === "L" ? [A(h + d * .5, -2.6), A(h + d * .5, 2.6), A(h - d * .9, 2.4), A(h - d * 1.1, 0), A(h - d * .9, -2.4)] : [A(h + d * .4, -2), A(h + d * .4, 2), A(h - d * 1.2, .9), A(h - d * 1.5, 0), A(h - d * 1.2, -.9)];
    g += '<path d="' + P(sp, true) + '" fill="#fbf7ec" stroke="' + INK + '" stroke-width="' + W(1) + '"/>'; });
  // muscles over the bones: the erector spinae (three strands each side, sacrum → neck), then the trapezius
  if (o.erector) [-1, 1].forEach(function (sd, i) { var col = o.erector[i], L = [], R = [];
    for (var h = 0; h <= 142; h += 6) { var wi = h < 40 ? 14 - (40 - h) * .1 : h < 120 ? 14 - (h - 40) * .06 : 9.2 - (h - 120) * .2; L.push(A(h, sd * 4)); R.unshift(A(h, sd * (4 + wi))); }
    g += '<path d="' + P(L.concat(R), true) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="' + W(1.4) + '" opacity=".95"/>';
    [.33, .66].forEach(function (k) { var ln = []; for (var h = 6; h <= 140; h += 8) { var wi = h < 40 ? 14 - (40 - h) * .1 : h < 120 ? 14 - (h - 40) * .06 : 9.2 - (h - 120) * .2; ln.push(A(h, sd * (4 + wi * k))); } g += line(ln, "rgba(42,32,22,.45)", 1 * s); });
    for (var h = 10; h <= 130; h += 9) { var wi = h < 40 ? 14 - (40 - h) * .1 : 14 - (h - 40) * .06; g += line([A(h, sd * 6), A(h + 7, sd * (3 + wi * .8))], "rgba(255,255,255,.25)", .9 * s); } });
  if (o.trap) [-1, 1].forEach(function (sd, i) { var col = o.trap[i], u = SR[i];
    var tp = [A(152, sd * 1.5), T(152, sd * 7), T(140, sd * 11), T(128 + u * .6, sd * 22), T(122 + u, sd * 36), T(120 + u, sd * 46), T(116 + u, sd * 42), T(112 + u * .9, sd * 34), T(106 + u * .8, sd * 25), T(94 + u * .4, sd * 19), T(78, sd * 11), A(64, sd * 1.5)];
    g += '<path d="' + P(tp, true) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="' + W(1.6) + '" opacity=".96"/>';
    for (var k = 0; k < 11; k++) { var a = k / 10, from = A(150 - a * 86, sd * 2), to = a < .35 ? T(126 + u - a * 10 + u * .2, sd * (24 + a * 50)) : a < .55 ? T(116 + u, sd * (40 - (a - .35) * 40)) : T(109 + u * .8 - (a - .55) * 20, sd * (28 - (a - .55) * 22));
      g += line([from, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + 1.5 * s], to], "rgba(42,32,22,.35)", 1 * s); }
    // the tendinous diamond over C7–T3, as in the plate
    g += '<path d="' + P([A(130, 0), A(122, sd * 6), A(110, 0)], false) + '" stroke="#fbf1e6" stroke-width="' + W(2) + '" fill="none" opacity=".8"/>'; });
  if (o.trap || o.erector) V.forEach(function (q) { var p = A(q[0] - q[1] * .5, 0); g += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="' + W(2) + '" ry="' + W(1.6) + '" fill="#fbf7ec" stroke="' + INK + '" stroke-width="' + W(.9) + '"/>'; });
  // a faint wash of the shirt over everything, so it still reads as seen through his T-shirt
  g += '<path d="' + P(torso, true) + '" fill="' + OUT.colors.shirt + '" opacity=".12"/></g>';
  g += '<path d="' + P(torso, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + W(2.2) + '"/>';
  return g;
}
// a backpack from behind. "one": hung on the viewer's right shoulder by one strap, the bag behind the right side of the back;
// "two": centred, both straps. Real size: 45 × 30 × 15 cm on a 175 cm man → 103 × 69 units.
function bagRear(o, T, J, SR) {
  var s = o.s || 1, one = o.bag === "one", low = o.low, g = "";
  var bx = one ? 56 : 0, top = low ? 50 : 104, bot = top - 103, hw = 34;
  if (one) { var swing = 3 * Math.sin(now() * 1.6); bx += swing * .3; }
  var c = function (h, x) { return T(h, bx + x); };
  var body = [c(top - 4, -hw + 6), c(top + 6, -hw * .5), c(top + 8, 0), c(top + 6, hw * .5), c(top - 4, hw - 6), c(top - 20, hw), c(bot + 12, hw + 1), c(bot, hw - 8), c(bot - 2, 0), c(bot, -hw + 8), c(bot + 12, -hw - 1), c(top - 20, -hw)];
  if (one) {   // the strap: from the bag's top over the right shoulder to the front (hidden), the other strap hangs loose
    var sh = J.sh[1];
    g += '<path d="' + P([c(top + 4, 14), [sh[0] - 10 * s, sh[1] - 9 * s], [sh[0] + 6 * s, sh[1] - 8 * s]]) + '" stroke="' + INK + '" stroke-width="' + f(11 * s) + '" fill="none" stroke-linecap="round"/>' +
         '<path d="' + P([c(top + 4, 14), [sh[0] - 10 * s, sh[1] - 9 * s], [sh[0] + 6 * s, sh[1] - 8 * s]]) + '" stroke="' + BAGD + '" stroke-width="' + f(7.5 * s) + '" fill="none" stroke-linecap="round"/>';
  }
  g += '<path d="' + P(body, true) + '" fill="' + BAG + '" stroke="' + INK + '" stroke-width="' + f(2.4 * s) + '" stroke-linejoin="round"/>';
  g += '<path d="' + P([c(top - 46, -hw + 6), c(top - 42, 0), c(top - 46, hw - 6), c(bot + 8, hw - 6), c(bot + 4, 0), c(bot + 8, -hw + 6)], true) + '" fill="' + BAGL + '" stroke="' + INK + '" stroke-width="' + f(1.8 * s) + '"/>';
  g += line([c(top - 46, -hw + 8), c(top - 42, 0), c(top - 46, hw - 8)], "#d9cfa8", 1.6 * s, ' stroke-dasharray="' + f(3 * s) + ' ' + f(2.5 * s) + '"');
  g += line([c(top - 8, -hw + 10), c(top - 2, 0), c(top - 8, hw - 10)], BAGD, 1.6 * s) + '<rect x="' + f(c(top - 2, -4)[0]) + '" y="' + f(c(top - 2, -4)[1]) + '" width="' + f(8 * s) + '" height="' + f(5 * s) + '" fill="#c9b98f" stroke="' + INK + '" stroke-width="' + f(1 * s) + '"/>';
  g += '<path d="' + P([c(top + 6, -8), c(top + 16, 0), c(top + 6, 8)]) + '" stroke="' + INK + '" stroke-width="' + f(3.2 * s) + '" fill="none"/>';   // the grab loop
  if (one) g += '<path d="' + P([c(top - 4, -16), c(top - 40, -26), c(bot + 20, -22)]) + '" stroke="' + INK + '" stroke-width="' + f(9 * s) + '" fill="none" stroke-linecap="round"/><path d="' + P([c(top - 4, -16), c(top - 40, -26), c(bot + 20, -22)]) + '" stroke="' + BAGD + '" stroke-width="' + f(6 * s) + '" fill="none" stroke-linecap="round"/>';
  else [-1, 1].forEach(function (sd, i) { var sh = J.sh[i]; g += '<path d="' + P([c(top + 2, sd * 16), [sh[0] - sd * 4 * s, sh[1] - 8 * s]]) + '" stroke="' + INK + '" stroke-width="' + f(11 * s) + '" fill="none" stroke-linecap="round"/><path d="' + P([c(top + 2, sd * 16), [sh[0] - sd * 4 * s, sh[1] - 8 * s]]) + '" stroke="' + BAGD + '" stroke-width="' + f(7.5 * s) + '" fill="none" stroke-linecap="round"/>'; });
  return g;
}
// a backpack in profile on a side-view man (dir 1 = facing right): high and tight, or hanging low and away from the back
function bagSide(o, J0) {
  var s = o.s || 1, dir = o.dir || 1, low = o.low, x = o.x, y = o.y, l = (o.lean || 0) * Math.PI / 180, g = "";
  var B = function (h, b) { return [x + dir * (-b * Math.cos(l) + h * Math.sin(l)) * s, y + (-h * Math.cos(l) - b * Math.sin(l)) * s]; };   // h up the trunk, b behind the back
  var gap = low ? 18 : 2, top = low ? 66 : 112, bot = top - 103, d = 36;
  var body = [B(top, 26 + gap), B(top + 4, 30 + gap + d * .5), B(top - 6, 30 + gap + d), B(bot + 10, 32 + gap + d), B(bot, 28 + gap + d * .6), B(bot - 2, 28 + gap), B(bot + 10, 26 + gap)];
  g += line([B(top + 2, 28 + gap), B(118, 24), B(122, 10), B(112, -14), B(96, -22)], INK, 9 * s) + line([B(top + 2, 28 + gap), B(118, 24), B(122, 10), B(112, -14), B(96, -22)], BAGD, 6 * s);
  g += line([B(bot + 6, 28 + gap), B(44, 26), B(56, -10)], INK, 7 * s) + line([B(bot + 6, 28 + gap), B(44, 26), B(56, -10)], BAGD, 4 * s);
  g += '<path d="' + P(body, true) + '" fill="' + BAG + '" stroke="' + INK + '" stroke-width="' + f(2.4 * s) + '"/>';
  g += '<path d="' + P([B(top - 40, 30 + gap + d), B(top - 40, 30 + gap + d + 10), B(bot + 6, 32 + gap + d + 8), B(bot + 4, 30 + gap + d)], true) + '" fill="' + BAGL + '" stroke="' + INK + '" stroke-width="' + f(1.8 * s) + '"/>';
  return { svg: g, c: B((top + bot) / 2, 30 + gap + d / 2) };
}
// a bucket of water, carried by the handle (hx, hy = the hand)
function bucket(hx, hy, s) {
  var y = hy + 24 * s, w1 = 34 * s, w2 = 26 * s, h = 52 * s, g = "";
  g += '<path d="M' + f(hx - w1) + ' ' + f(y) + ' Q' + f(hx) + ' ' + f(hy - 18 * s) + ' ' + f(hx + w1) + ' ' + f(y) + '" stroke="' + INK + '" stroke-width="' + f(2.4 * s) + '" fill="none"/>';
  g += '<path d="M' + f(hx - w1) + ' ' + f(y) + ' L' + f(hx - w2) + ' ' + f(y + h) + ' L' + f(hx + w2) + ' ' + f(y + h) + ' L' + f(hx + w1) + ' ' + f(y) + ' Z" fill="#9aa9b3" stroke="' + INK + '" stroke-width="' + f(2.4 * s) + '"/>';
  g += '<ellipse cx="' + f(hx) + '" cy="' + f(y) + '" rx="' + f(w1) + '" ry="' + f(6 * s) + '" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/>';
  g += line([[hx - w1 + 4 * s, y + 14 * s], [hx + w1 - 4 * s, y + 14 * s]], "#7d8d98", 1.4 * s) + line([[hx - w2 - 2 * s, y + h - 10 * s], [hx + w2 + 2 * s, y + h - 10 * s]], "#7d8d98", 1.4 * s);
  return g;
}
// a plastic supermarket bag held by its loops
function shopBag(hx, hy, s, col) {
  var g = '<path d="' + P([[hx - 10 * s, hy + 4 * s], [hx - 22 * s, hy + 30 * s], [hx - 26 * s, hy + 70 * s], [hx - 18 * s, hy + 84 * s], [hx + 18 * s, hy + 84 * s], [hx + 26 * s, hy + 70 * s], [hx + 22 * s, hy + 30 * s], [hx + 10 * s, hy + 4 * s]], true) + '" fill="' + (col || "#f2ede1") + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/>';
  g += line([[hx - 10 * s, hy + 4 * s], [hx, hy - 6 * s], [hx + 10 * s, hy + 4 * s]], INK, 2 * s) + line([[hx - 12 * s, hy + 40 * s], [hx - 6 * s, hy + 70 * s]], "#cfc6b0", 1.4 * s);
  return g;
}
// pain marks: three short zig-zag rays around a point
function ouch(x, y, r, col) { col = col || RED; var g = "", t = now(); for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + (i - 2) * .55, k = r * (1 + .08 * Math.sin(t * 6 + i)); g += line([[x + Math.cos(a) * k * .55, y + Math.sin(a) * k * .55], [x + Math.cos(a) * k * .8 + Math.sin(a) * 3, y + Math.sin(a) * k * .8 - Math.cos(a) * 3], [x + Math.cos(a) * k, y + Math.sin(a) * k]], col, 3); } return g; }
// the plumb line from the centre of mass to the floor
function plumb(T, floorY, col) { var c = T(40, 0); return '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="9" fill="' + (col || ORANGE) + '" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M' + f(c[0]) + ' ' + f(c[1] + 9) + ' V' + f(floorY) + '" stroke="' + (col || ORANGE) + '" stroke-width="2.4" stroke-dasharray="8 6"/>' + '<path d="M' + f(c[0] - 9) + ' ' + f(floorY) + ' L' + f(c[0] + 9) + ' ' + f(floorY) + ' L' + f(c[0]) + ' ' + f(floorY - 12) + ' Z" fill="' + (col || ORANGE) + '"/>'; }
function floor(y, x0, x1) { var g = line([[x0, y], [x1, y]], INK, 2.4); for (var x = x0 + 10; x < x1; x += 22) g += line([[x, y + 2], [x - 12, y + 14]], "#b9ab8c", 1.4); return g; }

// a backpack seen from behind, alone (bumper, recap, the bag in the air), centred on (cx, cy), k = scale
function icon(cx, cy, k) {
  var T = function (h, x) { return [cx + x * k, cy - h * k]; };
  var g = '<path d="' + P([T(52, -34), T(60, -18), T(62, 0), T(60, 18), T(52, 34), T(-40, 36), T(-50, 26), T(-52, 0), T(-50, -26), T(-40, -36)], true) + '" fill="' + BAG + '" stroke="' + INK + '" stroke-width="' + f(3 * k) + '"/>';
  g += '<path d="' + P([T(6, -28), T(10, 0), T(6, 28), T(-42, 28), T(-46, 0), T(-42, -28)], true) + '" fill="' + BAGL + '" stroke="' + INK + '" stroke-width="' + f(2.4 * k) + '"/>';
  g += line([T(6, -26), T(10, 0), T(6, 26)], "#d9cfa8", 2 * k, ' stroke-dasharray="' + f(4 * k) + ' ' + f(3 * k) + '"') + '<path d="' + P([T(62, -10), T(76, 0), T(62, 10)]) + '" stroke="' + INK + '" stroke-width="' + f(4 * k) + '" fill="none"/>';
  return g;
}
// the phone with the link button, for the bio line; tap 0..1 = the finger pressing
function phone(x, y, tap) {
  var g = '<rect x="' + (x - 100) + '" y="' + (y - 190) + '" width="200" height="380" rx="26" fill="' + INK + '"/><rect x="' + (x - 88) + '" y="' + (y - 170) + '" width="176" height="340" rx="16" fill="#f6f0e2"/>' +
    '<circle cx="' + x + '" cy="' + (y - 110) + '" r="34" fill="' + ORANGE + '"/>' + txt(x, y - 98, "؟", 34, "#fbf8f1") + '<rect x="' + (x - 68) + '" y="' + (y - 52) + '" width="136" height="12" rx="6" fill="#cfc6b0"/><rect x="' + (x - 48) + '" y="' + (y - 30) + '" width="96" height="10" rx="5" fill="#cfc6b0"/>' +
    '<rect x="' + (x - 68) + '" y="' + (y + 10) + '" width="136" height="44" rx="10" fill="' + (tap > .5 ? "#3a5a72" : BLUE) + '"/>' + txt(x, y + 40, "اللينك", 20, "#fbf8f1");
  if (tap > 0) g += '<circle cx="' + (x + 15) + '" cy="' + (y + 32) + '" r="' + f(10 + 22 * tap) + '" fill="none" stroke="#e9b949" stroke-width="4" opacity="' + f(1 - tap * .7) + '"/>';
  g += PERSON.hand([x + 62, y + 120 - 20 * Math.sin(tap * Math.PI)], -2.1, "point", 1, 2.2, PERSON.colors);
  return g;
}

return { C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, RED: RED, MUS: MUS, MUSD: MUSD, BAG: BAG, PAPER: PAPER }, OUT: OUT,
  back: back, icon: icon, phone: phone, bagSide: bagSide, bucket: bucket, shopBag: shopBag, ouch: ouch, plumb: plumb, floor: floor, frame: frame,
  tag: tag, txt: txt, arrow: arrow, cross: cross, check: check, iconBox: iconBox, line: line, shape: shape, P: P };
})();
