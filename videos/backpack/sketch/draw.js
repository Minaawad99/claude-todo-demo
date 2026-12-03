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

// a man seen from behind; o: {x, y, s, lean, shrug, arms, bag: "one" | "two" | null, spine, trap, erector, look}
//   spine: {bend} the column drawn through the shirt, bend = lateral curve (units, + bulges to the viewer's right)
//   trap / erector: [left colour, right colour] (viewer's left/right) — the muscles through the shirt, by load
function back(o) {
  var po = Object.assign({ outfit: OUT, back: true, breath: .5 + .5 * Math.sin(now() * 2.2) }, o), T = frame(o), s = o.s || 1, g = "";
  var SR = o.shrug || [0, 0], body = PERSON.front(po), J = body.joints;
  var bagBack = o.bag ? bagRear(o, T, J, SR) : "";
  g += body.svg;
  if (o.spine || o.trap || o.erector) g += through(o, T, SR);
  g += bagBack;
  return { svg: g, J: J, T: T };
}
// the anatomy seen through the shirt: a pale window, then the muscles and the spine
function through(o, T, SR) {
  var g = "", s = o.s || 1, bend = (o.spine && o.spine.bend) || 0;
  var cx = function (h) { var t = (h + 6) / 140; return bend * Math.sin(Math.PI * Math.max(0, Math.min(1, t))); };
  if (o.spine) { var wl = [], wr = []; for (var h0 = 2; h0 <= 140; h0 += 12) { wl.push(T(h0, cx(h0) - 15)); wr.unshift(T(h0, cx(h0) + 15)); }
    g += '<path d="' + P(wl.concat(wr), true) + '" fill="' + XR + '" opacity=".55"/>'; }
  if (o.erector) [-1, 1].forEach(function (sd, i) {   // erector spinae beside the column + the quadratus lumborum below the ribs
    var col = o.erector[i], er = [], er2 = [];
    for (var h = 0; h <= 104; h += 8) { er.push(T(h, cx(h) + sd * 6)); er2.unshift(T(h, cx(h) + sd * (h < 50 ? 18 - (50 - h) * .06 : 18 - (h - 50) * .12))); }
    g += '<path d="' + P(er.concat(er2), true) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="' + f(1.4 * s) + '"/>';
    for (var hh = 14; hh <= 94; hh += 16) g += line([T(hh, cx(hh) + sd * 8), T(hh + 8, cx(hh) + sd * 13)], "rgba(42,32,22,.35)", 1 * s);
  });
  if (o.trap) [-1, 1].forEach(function (sd, i) {   // the trapezius: occiput, along the neck to the shoulder tip, back down to T12
    var sr = SR[i], col = o.trap[i];
    var tp = [T(140, sd * 2), T(132, sd * 9), T(122 + sr * .5, sd * 20), T(117 + sr, sd * 34), T(115 + sr, sd * 42), T(108 + sr * .7, sd * 38), T(98 + sr * .4, sd * 26), T(80, sd * 16), T(58, sd * 7), T(40, sd * 1)];
    g += shape(tp, col, 1.6 * s, ' opacity=".93"');
    g += line([T(130, sd * 6), T(116 + sr * .8, sd * 32)], "rgba(42,32,22,.35)", 1 * s) + line([T(112 + sr * .5, sd * 14), T(104 + sr * .5, sd * 34)], "rgba(42,32,22,.3)", 1 * s) + line([T(92, sd * 6), T(76, sd * 14)], "rgba(42,32,22,.3)", 1 * s);
  });
  if (o.spine) {   // the column: sacrum, 5 lumbar, 12 thoracic, 7 cervical, with discs between
    var sac = [T(4, cx(4) - 8), T(12, cx(12) - 10), T(12, cx(12) + 10), T(4, cx(4) + 8), T(-2, cx(-2))];
    g += shape(sac, BONE, 1.6 * s);
    var hs = [], h = 12; for (var v = 0; v < 24; v++) { var size = v < 5 ? 7 : v < 17 ? 5.2 : 4; hs.push([h, size, v < 5 ? 9 : v < 17 ? 7 : 5.5]); h += size + 1.6; }
    var top = h, k = 138 / top;   // fit the column between the sacrum and the skull
    hs.forEach(function (q, v) {
      var hc = 10 + (q[0] - 12) * k + q[1] * k / 2, w = q[2], hh = q[1] * k / 2, a = T(hc, cx(hc));
      var p = [T(hc - hh, cx(hc) - w), T(hc + hh, cx(hc) - w), T(hc + hh, cx(hc) + w), T(hc - hh, cx(hc) + w)];
      g += '<path d="M' + p.map(function (z) { return f(z[0]) + " " + f(z[1]); }).join(" L") + ' Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="' + f(1.2 * s) + '" stroke-linejoin="round"/>';
      g += line([T(hc, cx(hc) - w - 3), T(hc, cx(hc) - w)], BONED, 2 * s) + line([T(hc, cx(hc) + w), T(hc, cx(hc) + w + 3)], BONED, 2 * s);
    });
  }
  return g;
}
// a backpack from behind. "one": hung on the viewer's right shoulder by one strap, the bag behind the right side of the back;
// "two": centred, both straps. Real size: 45 × 30 × 15 cm on a 175 cm man → 103 × 69 units.
function bagRear(o, T, J, SR) {
  var s = o.s || 1, one = o.bag === "one", low = o.low, g = "";
  var bx = one ? 44 : 0, top = low ? 50 : 104, bot = top - 103, hw = 34;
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

return { C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, RED: RED, MUS: MUS, MUSD: MUSD, BAG: BAG, PAPER: PAPER }, OUT: OUT,
  back: back, bagSide: bagSide, bucket: bucket, shopBag: shopBag, ouch: ouch, plumb: plumb, floor: floor, frame: frame,
  tag: tag, txt: txt, arrow: arrow, cross: cross, check: check, iconBox: iconBox, line: line, shape: shape, P: P };
})();
