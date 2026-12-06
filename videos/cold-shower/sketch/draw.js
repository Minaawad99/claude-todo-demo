/* «الدش الساقع» — the episode's own drawings (sketch style). Self-contained SVG builders used by shots.js.
   Panel units 640 × 786. Anatomy after the textbook pictures in ../refs/SOURCES.md, cut open the way «طب إزاي؟» v20 cuts the
   skin (block with layers, fat as circles, receptors as dots on nerve endings) and v17 draws lungs and heart. */
var CS = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var EPI = "#d9907d", DER = "#efc4b4", FAT = "#ece2bd", FATL = "#d8cb9c", VEIN = "#b8463a", TILE = "#dfe6e4", TILED = "#c3cfcc",
    WATER = "#8fb3c9", WATERD = "#5f8aa6", BRAIN = "#9db07e", BRAIND = "#7d915f", LUNG = "#e8a99a", LUNGD = "#cf8676", HEART = "#c4553f", HEARTD = "#9c3f2e",
    SKIN = "#e0a98a", SKIND = "#c07f62", CHROME = "#b9c0c2", CHROMED = "#8d9597";
function f(n) { return (+n).toFixed(1); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function P(pts) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + " L" + f(L[0]) + " " + f(L[1]); }
function line(pts, col, w, ex) { return '<path d="' + P(pts) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function shape(pts, fill, sw, ex) { return '<path d="' + P(pts) + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function rect(x, y, w, h, fill, sw, rx) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"/>'; }
function circ(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function txt(s, x, y, sz, col, w) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:' + (w || 800) + ' ' + sz + 'px Noto Sans Arabic;fill:' + (col || INK) + '">' + s + '</text>'; }
function num(s, x, y, sz, col) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:800 ' + sz + 'px Noto Serif;fill:' + (col || INK) + ';direction:ltr">' + s + '</text>'; }

// ── the bathroom: tiled wall, the shower pipe and head, the water falling (animated), the floor ──
function bathroom(o) {
  o = o || {}; var s = '<rect x="-400" y="-400" width="1440" height="1600" fill="' + TILE + '"/>';
  for (var y = -400; y < 1200; y += 64) s += line([[-400, y], [1040, y]], TILED, 2);
  for (var r = 0, y2 = -400; y2 < 1200; y2 += 64, r++) for (var x = -400 + (r % 2) * 32; x < 1040; x += 64) s += line([[x, y2], [x, y2 + 64]], TILED, 2);
  var hx = o.hx == null ? 230 : o.hx, hy = o.hy == null ? 40 : o.hy;
  s += rect(hx + 150, -400, 18, hy + 400 - 30, CHROME, 2) + line([[hx + 159, hy - 30], [hx + 159, hy - 12], [hx + 70, hy - 12]], CHROMED, 16) + line([[hx + 159, hy - 30], [hx + 159, hy - 12], [hx + 70, hy - 12]], CHROME, 11);
  s += shape([[hx - 70, hy + 30], [hx - 50, hy - 6], [hx + 80, hy - 6], [hx + 100, hy + 30]], CHROME, 2.4) + rect(hx - 74, hy + 26, 178, 12, CHROMED, 2, 6);
  if (o.on !== false) s += water(hx + 15, hy + 44, o.len || 760, 150, o.k == null ? 1 : o.k);
  return s;
}
function water(x, y, len, w, k) {   // falling streams and drops, always running, a mist where they land
  var t = now(), s = "", n = Math.round(30 * k); if (n <= 0) return "";
  for (var i = 0; i < n; i++) {
    var sx = x - w / 2 + w * rnd(i), sp = 700 + 350 * rnd(i + 9), spread = (sx - x) * .7, ph = (t * sp / len + rnd(i + 3)) % 1, yy = y + ph * len, xx = sx + spread * ph, L = 60 + 40 * rnd(i + 2);
    s += line([[xx, yy], [xx + spread * .06, yy + L]], WATERD, 6, ' opacity="' + f(.9 * (1 - ph * .45)) + '"') + line([[xx - 1, yy + 4], [xx - 1, yy + L * .6]], "#e4eff6", 2);
    if (i % 3 === 0) { var dp = (ph * 2.3 + .3) % 1; s += drop(xx + spread * .1, y + dp * len, 4.5, "#a8c6d9"); }
  }
  for (var j = 0; j < 4; j++) { var mp = (t * .7 + j / 4) % 1; s += '<ellipse cx="' + f(x + (j - 1.5) * w * .3) + '" cy="' + f(y + 10 + 30 * mp) + '" rx="' + f(w * .25 + 30 * mp) + '" ry="' + f(10 + 8 * mp) + '" fill="#ffffff" opacity="' + f(.22 * (1 - mp)) + '" data-flat="1"/>'; }
  return s;
}
// the man in the shower, chest up, bare shoulders (the shared person kit with the top in his own skin colour)
function bather(x, y, s, face, o) {
  o = o || {}; var t = now(), br = .5 + .5 * Math.sin(t * 2.2);
  var arms = o.arms || [{ rel: [-20, 120], hand: "relaxed" }, { rel: [20, 120], hand: "relaxed" }];
  var jx = o.shiver ? o.shiver * 4.5 * s * Math.sin(t * 47) : 0, jy = o.shiver ? o.shiver * 2 * s * Math.sin(t * 31 + 1) : 0;
  if (o.hug) { var H = 400 * s, sh = y - .298 * H; arms = [{ to: [x + .085 * H, sh + .07 * H + 3 * Math.sin(t * 40)], hand: "relaxed", bend: 1 }, { to: [x - .085 * H, sh + .1 * H + 3 * Math.sin(t * 43)], hand: "relaxed", bend: -1 }]; }   // arms wrapped round the chest, fists trembling
  var p = PERSON.front({ x: x + jx, y: y + jy, s: s, breath: o.hug ? .9 + .1 * Math.sin(t * 9) : br, legs: "stand", arms: arms, head: o.head || { tilt: (o.shiver ? 3 * Math.sin(t * 23) : 2 * Math.sin(t * .9)) }, face: face || {},
    outfit: "swim" });
  return p.svg;
}
// cold all around him: shiver marks either side, frost flakes drifting, a puff of breath from the mouth, splashes off his
// head and shoulders. (x, y, s) = the bather's hip point and scale; k 0..1 strength
function coldFx(x, y, s, k) {
  if (k <= 0) return ""; var t = now(), H = 400 * s, top = y - .48 * H, sh = y - .298 * H, mouth = [x + .02 * H, top + .1 * H], out = "";
  for (var sd = -1; sd <= 1; sd += 2) for (var j = 0; j < 3; j++) {   // ((( ))) shiver arcs, flickering in turn
    var on = .5 + .5 * Math.sin(t * 14 + j * 2 + sd), r = .05 * H + j * .035 * H, cx = x + sd * .2 * H, cy = sh + .05 * H;
    out += '<path d="M' + f(cx + sd * r * .5) + ' ' + f(cy - r) + ' Q' + f(cx + sd * r * 1.05) + ' ' + f(cy) + ' ' + f(cx + sd * r * .5) + ' ' + f(cy + r) + '" stroke="' + BLUE + '" stroke-width="' + f(3.2 * s) + '" fill="none" stroke-linecap="round" opacity="' + f(k * (.35 + .65 * on)) + '" data-flat="1"/>';
  }
  for (var i = 0; i < 9; i++) {   // frost flakes drifting down slowly and turning
    var ph = (t * .12 + rnd(i + 20)) % 1, fx = x + (rnd(i + 5) - .5) * 1.0 * H + 14 * Math.sin(t * .8 + i), fy = top - .15 * H + ph * .75 * H, a = t * 40 + i * 30, r2 = (5 + 4 * rnd(i)) * s, fl = "";
    for (var q = 0; q < 3; q++) fl += '<path d="M' + f(-r2) + ' 0 H' + f(r2) + '" transform="rotate(' + (q * 60) + ')"/>';
    out += '<g transform="translate(' + f(fx) + ' ' + f(fy) + ') rotate(' + f(a) + ')" stroke="#ffffff" stroke-width="' + f(1.8 * s) + '" stroke-linecap="round" opacity="' + f(k * (1 - ph) * .95) + '">' + fl + '</g>';
  }
  var bp = (t * .9) % 1;   // a breath puff each cycle
  out += '<g opacity="' + f(k * .8 * (1 - bp)) + '" data-flat="1"><circle cx="' + f(mouth[0] + 30 * s * bp) + '" cy="' + f(mouth[1] - 6 * s * bp) + '" r="' + f((5 + 10 * bp) * s) + '" fill="#f4f8fb" stroke="#b9c9d6" stroke-width="1.5"/><circle cx="' + f(mouth[0] + 46 * s * bp) + '" cy="' + f(mouth[1] - 14 * s * bp) + '" r="' + f((3 + 7 * bp) * s) + '" fill="#f4f8fb" stroke="#b9c9d6" stroke-width="1.5"/></g>';
  for (var d = 0; d < 8; d++) {   // splashes bouncing off the head and the shoulders
    var dp = (t * 2.2 + rnd(d + 40)) % 1, sd2 = d % 2 ? 1 : -1, ox = d < 4 ? x + sd2 * .04 * H : x + sd2 * .13 * H, oy = d < 4 ? top + .01 * H : sh, vx = sd2 * (30 + 40 * rnd(d)) * s, px = ox + vx * dp, py = oy - 40 * s * dp + 90 * s * dp * dp;
    out += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(2.6 * s) + '" fill="' + WATER + '" stroke="' + WATERD + '" stroke-width="1" opacity="' + f(k * (1 - dp)) + '"/>';
  }
  return out;
}
// a water droplet shape
function drop(x, y, r, col) { return shape([[x, y - r * 1.7], [x + r * .7, y - r * .3], [x + r, y + r * .3], [x, y + r], [x - r, y + r * .3], [x - r * .7, y - r * .3]], col || WATER, 1.8); }

// ── the skin, cut open (v20 + the «الولادة» solid look): epidermis, dermis, fat as solid globules; a hair, a sweat gland,
//    a small artery; cold receptors (blue bulbs, many) and warm ones (orange, few) on nerve endings that gather into one
//    thick nerve leaving at the bottom right. o.lit: receptors glow · o.sig: signals run down to the nerve · o.drops: water falls
var CR_X = [70, 140, 200, 270, 340, 400, 470, 540, 610], WR_X = [235, 505], NV = [560, 720];
function recY(x) { return 362 + 6 * Math.sin(x / 33); }
function skinBlock(o) {
  o = o || {}; var t = now(), s = "", X0 = -60, X1 = 700, top = 300;
  var surf = []; for (var x = X0; x <= X1; x += 38) surf.push([x, top + 9 * Math.sin(x / 70)]);
  var epiB = surf.map(function (p) { return [p[0], p[1] + 44]; });
  s += solid(surf.concat([[X1, 980], [X0, 980]]), FAT, 3);
  for (var i = 0; i < 24; i++) { var gx = X0 + 40 + (i % 8) * 100 + (Math.floor(i / 8) % 2) * 50, gy = 600 + Math.floor(i / 8) * 86; s += solid([[gx - 44, gy], [gx - 30, gy - 36], [gx + 6, gy - 42], [gx + 40, gy - 22], [gx + 44, gy + 14], [gx + 18, gy + 40], [gx - 26, gy + 36]], "#f2e6bf", 2); }
  s += solid(surf.concat([[X1, 540], [X0, 540]]), DER, 3);
  s += solid(surf.concat(epiB.slice().reverse()), EPI, 3) + shadeBand(epiB, 10, .6);
  // a hair with its follicle and a sweat gland, for scale and detail
  s += solid([[96, top + 20], [108, top + 20], [118, 470], [128, 500], [100, 512], [80, 500], [90, 470]], "#f6d9cd", 2) + line([[102, top - 70], [104, 495]], "#3b2519", 5) + circ(104, 500, 13, "#4a2c1c", 2);
  s += line([[330, top + 40], [334, 430], [322, 470]], "#cfd9e0", 5) + solid([[300, 470], [340, 460], [356, 486], [334, 508], [300, 502], [292, 486]], "#dfe8ee", 2) + line([[304, 476], [334, 470], [340, 492], [306, 494]], "#9fb3c2", 2.4);
  // artery: a red tube with a light top line
  var art = [[X0, 528], [200, 520], [420, 530], [X1, 522]]; s += '<path d="' + CRd(art, false) + '" stroke="' + INK + '" stroke-width="20" fill="none"/><path d="' + CRd(art, false) + '" stroke="#c4553f" stroke-width="14" fill="none"/><path d="' + CRd(art.map(function (p) { return [p[0], p[1] - 3]; }), false) + '" stroke="#e57c66" stroke-width="4" fill="none"/>';
  // nerve fibres → one nerve
  var fib = function (rx) { var ry = recY(rx); return [[rx, ry + 12], [rx + (NV[0] - rx) * .3, ry + 110], [NV[0] - 10 + (rx - 340) * .05, 650], [NV[0], NV[1]]]; };
  CR_X.concat(WR_X).forEach(function (rx) { var q = fib(rx); s += '<path d="' + CRd(q, false) + '" stroke="' + INK + '" stroke-width="8" fill="none" stroke-linecap="round"/><path d="' + CRd(q, false) + '" stroke="#f1e3b8" stroke-width="4.5" fill="none" stroke-linecap="round"/>'; });
  var nerve = [[NV[0], NV[1] - 20], [NV[0] + 8, 860], [NV[0] + 20, 1000]];
  s += '<path d="' + CRd(nerve, false) + '" stroke="' + INK + '" stroke-width="30" fill="none" stroke-linecap="round"/><path d="' + CRd(nerve, false) + '" stroke="#f1e3b8" stroke-width="24" fill="none"/><path d="' + CRd(nerve.map(function (p) { return [p[0] + 6, p[1]]; }), false) + '" stroke="#d8c48c" stroke-width="7" fill="none"/>';
  CR_X.forEach(function (rx, i) { var ry = recY(rx), lit = o.lit ? (.5 + .5 * Math.sin(t * 5 + i)) * o.lit : 0; if (lit) s += circ(rx, ry, 22 + 10 * lit, "none", 2, ' stroke="' + BLUE + '" opacity="' + f(.7 * (1 - lit)) + '"'); s += solid([[rx - 14, ry], [rx - 10, ry - 12], [rx, ry - 16], [rx + 10, ry - 12], [rx + 14, ry], [rx + 8, ry + 12], [rx - 8, ry + 12]], lit > .5 ? "#6f9cc0" : BLUE, 2.4); });
  WR_X.forEach(function (rx) { var ry = recY(rx); s += solid([[rx - 14, ry], [rx - 10, ry - 12], [rx, ry - 16], [rx + 10, ry - 12], [rx + 14, ry], [rx + 8, ry + 12], [rx - 8, ry + 12]], ORANGE, 2.4); });
  if (o.sig) {
    CR_X.forEach(function (rx, i) { var q = fib(rx), ph = (t * 1.1 + i * .13) % 1, seg = Math.min(2, Math.floor(ph * 3)), k = ph * 3 - seg, a = q[seg], b = q[seg + 1]; s += circ(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, 7, "#8fc0e6", 1.6, ' opacity="' + f(o.sig) + '"'); });
    for (var j = 0; j < 5; j++) { var ph2 = (t * .9 + j / 5) % 1; s += circ(NV[0] + 14 * ph2, NV[1] + 280 * ph2, 10, "#8fc0e6", 1.8, ' opacity="' + f(o.sig) + '"'); }
  }
  if (o.drops) for (var d = 0; d < 7; d++) { var ph3 = (t * .8 + rnd(d)) % 1; s += drop(40 + d * 95, top - 250 + 240 * ph3, 15, WATER); }
  return s;
}

// ── the brain from the side (traced from a lateral view: frontal lobe left, cerebellum and stem bottom right), solid green
function brain(x, y, sc, o) {
  o = o || {}; var s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc) + ')">';
  s += solid([[34, 92], [58, 96], [62, 150], [50, 196], [26, 198], [30, 150]], "#8fa070", 2.6);   // brain stem
  var cer = [[40, 80], [96, 62], [146, 74], [160, 104], [138, 132], [86, 136], [44, 116]]; s += solid(cer, BRAIND, 2.6);
  for (var c = 0; c < 4; c++) s += '<path d="M' + (56 + c * 6) + ' ' + (90 + c * 11) + ' Q100 ' + (80 + c * 12) + ' ' + (150 - c * 4) + ' ' + (92 + c * 11) + '" stroke="#5f7448" stroke-width="2.4" fill="none"/>';
  var cx = [[-166, 10], [-170, -46], [-140, -98], [-84, -128], [-10, -136], [64, -126], [124, -96], [162, -48], [170, 8], [150, 52], [104, 70], [52, 78], [16, 96], [-24, 88], [-70, 92], [-118, 80], [-152, 52]];
  s += solid(cx, BRAIN, 3.2);
  var g = [[[-150, -20], [-118, -44], [-128, -84], [-90, -104]], [[-110, 40], [-80, 8], [-108, -16], [-70, -50], [-40, -30], [-50, -96]], [[-20, -126], [-14, -80], [4, -40], [-12, 0], [10, 40]], [[30, -40], [60, -70], [52, -110]], [[40, 0], [80, -26], [110, -10], [130, -54]], [[-60, 70], [-20, 40], [30, 54], [60, 30], [120, 40]], [[80, -110], [96, -76], [140, -70]], [[-30, -60], [-60, -10], [-20, 20]]];
  g.forEach(function (q) { s += '<path d="' + CRd(q, false) + '" stroke="#5f7448" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="' + CRd(q.map(function (p) { return [p[0] - 2, p[1] - 3]; }), false) + '" stroke="#bccc9e" stroke-width="1.6" fill="none" stroke-linecap="round"/>'; });
  s += '<path d="M-120 60 Q-40 40 40 70" stroke="#4f6238" stroke-width="4" fill="none"/>';   // the lateral sulcus
  if (o.alarm) { var k = .5 + .5 * Math.sin(now() * 8); s += '<path d="' + CRd(cx, true) + '" fill="' + ORANGE + '" opacity="' + f(.06 + .1 * k) + '" data-flat="1"/>'; }
  if (o.glow) s += circ(-20, -30, 120, ORANGE, 0, ' opacity="' + f(.18 * o.glow) + '"');
  return s + '</g>';
}
// the big red emergency button (mushroom head on a yellow-black base); press: 0..1
function button(x, y, sc, press, glow) {
  var p = clamp(press || 0), s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc) + ')">';
  s += rect(-80, 20, 160, 70, "#e2c12a", 2.4, 8);
  for (var i = -3; i < 4; i++) s += '<path d="M' + (i * 40 - 10) + ' 20 l30 0 l-30 70 l-30 0 Z" fill="' + INK + '" opacity=".85"/>';
  s += rect(-80, 20, 160, 70, "none", 2.4, 8) + rect(-34, 4 + 14 * p, 68, 20, "#8d9597", 2);
  s += '<ellipse cx="0" cy="' + f(4 + 14 * p) + '" rx="62" ry="22" fill="' + HEARTD + '" stroke="' + INK + '" stroke-width="2.4"/>' + '<ellipse cx="0" cy="' + f(-6 + 14 * p) + '" rx="62" ry="22" fill="' + (glow ? "#e2563c" : HEART) + '" stroke="' + INK + '" stroke-width="2.4"/>' + '<ellipse cx="-18" cy="' + f(-12 + 14 * p) + '" rx="20" ry="6" fill="#f08a74"/>';
  return s + '</g>';
}
// a fire alarm bell (analogy box), ringing
function bell(t, ring) {
  var a = ring ? 10 * Math.sin(t * 30) : 0;
  return '<g transform="rotate(' + f(a) + ' 0 -30)">' + shape([[-34, 22], [-30, -10], [-20, -34], [0, -42], [20, -34], [30, -10], [34, 22]], HEART, 2.2) + rect(-40, 20, 80, 10, HEARTD, 2, 4) + circ(0, 36, 7, "#e2c12a", 1.8) + '</g>' +
    (ring ? line([[-52, -30], [-62, -42]], ORANGE, 3) + line([[52, -30], [62, -42]], ORANGE, 3) + line([[-56, -8], [-70, -10]], ORANGE, 3) + line([[56, -8], [70, -10]], ORANGE, 3) : "");
}

// ── lungs and windpipe (v17 / the birth video's lungs): solid lobes, trachea rings, bronchial tree; k inflates them ──
function lungs(x, y, sc, k, o) {
  o = o || {}; var s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc) + ')">', g = 1 + .14 * k;
  [-1, 1].forEach(function (sd) {
    var L = [[sd * 26, -120], [sd * 74, -128], [sd * 128, -70], [sd * 160, 20], [sd * 168, 110], [sd * 140, 160], [sd * 80, 166], [sd * 40, 140], [sd * 30, 60]];
    s += '<g transform="translate(' + (sd * 28) + ' -40) scale(' + f(g) + ') translate(' + (-sd * 28) + ' 40)">' + solid(L, LUNG, 3) + shadeBand([[sd * 150, 0], [sd * 158, 100], [sd * 130, 150]], 18, .7);
    s += '<path d="M' + sd * 150 + ' 30 Q' + sd * 100 + ' 50 ' + sd * 60 + ' 40" stroke="' + LUNGD + '" stroke-width="3" fill="none"/>';
    var br = [[[sd * 36, -40], [sd * 70, -10], [sd * 110, 40], [sd * 130, 100]], [[sd * 70, -10], [sd * 110, -40], [sd * 130, -70]], [[sd * 90, 20], [sd * 70, 80], [sd * 80, 130]], [[sd * 110, 40], [sd * 150, 50]]];
    br.forEach(function (q, i) { s += '<path d="' + CRd(q, false) + '" stroke="' + INK + '" stroke-width="' + (12 - i * 2) + '" fill="none" stroke-linecap="round"/><path d="' + CRd(q, false) + '" stroke="#f0d7c4" stroke-width="' + (7 - i) + '" fill="none" stroke-linecap="round"/>'; });
    s += '</g>';
  });
  s += solid([[-16, -280], [16, -280], [18, -70], [-18, -70]], "#efdcc0", 3);
  for (var i = 0; i < 8; i++) s += '<path d="M-17 ' + (-266 + i * 25) + ' Q0 ' + (-258 + i * 25) + ' 17 ' + (-266 + i * 25) + '" stroke="#c9b38c" stroke-width="3" fill="none"/>';
  s += '<path d="M0 -72 L-40 -40 M0 -72 L40 -40" stroke="' + INK + '" stroke-width="20" stroke-linecap="round"/><path d="M0 -72 L-40 -40 M0 -72 L40 -40" stroke="#efdcc0" stroke-width="14" stroke-linecap="round"/>';
  if (o.air) { var t = now(); for (var a = 0; a < 5; a++) { var ph = (t * 1.6 + a / 5) % 1; s += circ(0, -360 + 260 * ph, 12 - 4 * ph, "#cfe0ee", 2, ' opacity="' + f(o.air * (1 - ph * .4)) + '"'); } }
  return s + '</g>';
}
// ── the heart (v17 look: rounded, two vessels on top), beating at bpm ──
function heart(x, y, sc, bpm) {
  var t = now(), b = Math.pow(Math.max(0, Math.sin(t * Math.PI * (bpm || 70) / 60)), 8), k = 1 + .08 * b;
  var arch = '<path d="M-6 -60 C-8 -130 70 -140 74 -80" fill="none" stroke="' + INK + '" stroke-width="30" stroke-linecap="round"/><path d="M-6 -60 C-8 -130 70 -140 74 -80" fill="none" stroke="' + HEART + '" stroke-width="24" stroke-linecap="round"/>' +
    line([[10, -118], [6, -150]], INK, 14) + line([[10, -118], [6, -150]], HEART, 9) + line([[34, -126], [36, -158]], INK, 14) + line([[34, -126], [36, -158]], HEART, 9);
  var pulm = '<path d="M30 -50 C30 -90 -40 -100 -60 -80" fill="none" stroke="' + INK + '" stroke-width="26" stroke-linecap="round"/><path d="M30 -50 C30 -90 -40 -100 -60 -80" fill="none" stroke="' + BLUE + '" stroke-width="20" stroke-linecap="round"/>';
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc * k) + ')">' + arch + solid([[-10, -60], [-60, -70], [-96, -40], [-100, 10], [-70, 60], [-10, 110], [50, 70], [86, 10], [80, -40], [40, -64]], HEART, 3) + pulm +
    line([[-20, -40], [-40, 20], [-8, 80]], HEARTD, 3) + '<path d="M-70 -20 Q-60 -40 -40 -44" fill="none" stroke="#e57c66" stroke-width="6" stroke-linecap="round"/></g>';
}
// a little heart-rate chip: ♥ and the bpm number
function bpmChip(x, y, n, k) { if (k <= 0) return ""; return '<g opacity="' + f(clamp(k)) + '" transform="translate(' + f(x) + ' ' + f(y) + ')">' + rect(-70, -26, 140, 52, "#fbf8f1", 2, 10) + heart(-38, 6, .2, 120) + num(String(Math.round(n)), 18, 14, 30, ORANGE) + txt("نبضة/د", 18, 38, 12, INK, 700) + '</g>'; }

// ── a blood vessel under the skin, cut along its length (a solid tube, its wall in section): w = open width (1 .. .45);
//    red cells flow; heat squiggles escape up through the skin
function vessel(o) {
  o = o || {}; var t = now(), w = o.w == null ? 1 : o.w, cy = 470, hw = 110 * w, s = "", wall = 24;
  s += solid([[-80, 150], [720, 150], [720, 270], [-80, 270]], EPI, 3) + solid([[-80, 270], [720, 270], [720, 760], [-80, 760]], DER, 3);
  s += solid([[-80, cy - hw - wall], [720, cy - hw - wall], [720, cy - hw], [-80, cy - hw]], "#c97f6b", 3) + solid([[-80, cy + hw], [720, cy + hw], [720, cy + hw + wall], [-80, cy + hw + wall]], "#c97f6b", 3);
  for (var m = 0; m < 14; m++) { var mx = -60 + m * 56; s += '<path d="M' + mx + ' ' + f(cy - hw - wall + 4) + ' l14 ' + (wall - 8) + ' M' + mx + ' ' + f(cy + hw + 4) + ' l14 ' + (wall - 8) + '" stroke="#a65e4c" stroke-width="2.4"/>'; }
  s += '<rect x="-80" y="' + f(cy - hw) + '" width="800" height="' + f(hw * 2) + '" fill="#f6dcd2" data-flat="1"/>';
  for (var i = 0; i < 12; i++) { var ph = ((t * .18) + i / 12) % 1, cx = -60 + 780 * ph, yy = cy + (rnd(i) - .5) * hw * 1.2, rx = 30 * Math.max(.6, w), ry = 14 * Math.max(.65, w);
    s += '<ellipse cx="' + f(cx) + '" cy="' + f(yy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + HEART + '" stroke="' + INK + '" stroke-width="2.2"/><ellipse cx="' + f(cx) + '" cy="' + f(yy) + '" rx="' + f(rx * .45) + '" ry="' + f(ry * .35) + '" fill="#a8432f"/>'; }
  var heat = o.heat == null ? w : o.heat;
  for (var h = 0; h < Math.round(7 * heat); h++) { var hp = (t * .7 + h / 7) % 1, hx = 30 + h * 90, hy = cy - hw - 40 - 280 * hp; s += line([[hx, hy], [hx + 12, hy - 16], [hx, hy - 32], [hx + 12, hy - 48]], ORANGE, 5, ' opacity="' + f(1 - hp) + '"'); }
  return s;
}
// a window with two shutters closing (k 0 open .. 1 shut) and snow outside
function windowBox(k) {
  var s = rect(-56, -56, 112, 112, "#cfe0ee", 2.4);
  for (var i = 0; i < 6; i++) s += circ(-44 + rnd(i) * 88, -44 + ((now() * 30 + rnd(i + 4) * 88) % 88), 3, "#fbf8f1", 0);
  var w = 56 * clamp(k); s += rect(-56, -56, w, 112, "#a9784d", 2) + rect(56 - w, -56, w, 112, "#a9784d", 2) + rect(-62, -62, 124, 124, "none", 3);
  return s;
}

// ── the body from the front (person kit) with the blood pulled to the core: arrows from the limbs to the chest ──
function bodyCore(k, face) {
  var t = now(), s = PERSON.front({ x: 320, y: 520, s: 1.25, breath: .5 + .5 * Math.sin(t * 2), legs: "stand", arms: [{ rel: [-30, 125], hand: "relaxed" }, { rel: [30, 125], hand: "relaxed" }], face: face || {}, outfit: "swim" }).svg;
  return s;
}

// ── a kidney with the adrenal gland on top (traced from an anatomy plate), releasing noradrenaline (orange molecules drifting up) ──
function adrenal(x, y, sc, k) {
  var t = now(), s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc) + ')">';
  s += '<path d="M-44 10 Q-90 14 -130 0" stroke="' + INK + '" stroke-width="20" fill="none"/><path d="M-44 10 Q-90 14 -130 0" stroke="#7a2e2e" stroke-width="14" fill="none"/>' + '<path d="M-44 30 Q-90 40 -130 40" stroke="' + INK + '" stroke-width="18" fill="none"/><path d="M-44 30 Q-90 40 -130 40" stroke="#4a6f8a" stroke-width="12" fill="none"/>';
  s += solid([[-40, -76], [10, -100], [56, -70], [74, 0], [56, 80], [10, 112], [-36, 92], [-56, 50], [-36, 20], [-42, -10], [-62, -36]], "#a5473b", 3);
  s += '<path d="M-30 -30 Q-10 0 -30 40" stroke="#7d3329" stroke-width="3" fill="none"/>';
  s += solid([[-50, -80], [-36, -136], [6, -158], [50, -128], [56, -80], [20, -92], [-10, -98]], "#e2b04a", 3);
  s += '<path d="M-24 -120 Q4 -132 30 -112" stroke="#b98a2c" stroke-width="2.4" fill="none"/>';
  s += '</g>';
  for (var i = 0; i < Math.round(14 * k); i++) { var ph = (t * .5 + i / 14) % 1, px = x + sc * (0 + (rnd(i) - .5) * 160 + 40 * Math.sin(ph * 6 + i)), py = y + sc * (-160 - 480 * ph); s += mol(px, py, 10 * sc + 4, 1 - ph * .6); }
  return s;
}
function mol(x, y, r, op) { var s = ""; for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; s += (i ? " L" : "M") + f(x + r * Math.cos(a)) + " " + f(y + r * Math.sin(a)); } return '<path d="' + s + ' Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(op == null ? 1 : op) + '"/>'; }

// ── the 1-hour tub at 14 °C: a tub in a cut, water level, the man sitting in it (person kit) ──
function tub(face, k) {
  var t = now(), s = "";
  s += PERSON.front({ x: 300, y: 560, s: 1.05, breath: .5 + .5 * Math.sin(t * 2.4), legs: "sit", arms: [{ rel: [-60, 60], hand: "fist" }, { rel: [60, 60], hand: "fist" }], face: face || {}, outfit: "swim" }).svg;
  var wl = 470 + 4 * Math.sin(t * 1.5);
  s += '<path d="M40 ' + f(wl) + ' Q180 ' + f(wl - 8) + ' 320 ' + f(wl) + ' T600 ' + f(wl) + ' L600 640 L40 640 Z" fill="' + WATER + '" opacity=".72" stroke="' + WATERD + '" stroke-width="2.4"/>';
  s += '<path d="M20 380 L40 660 Q320 700 600 660 L620 380" fill="none" stroke="' + INK + '" stroke-width="5"/>' + rect(10, 372, 620, 16, "#f4f2ec", 2.4, 8);
  for (var i = 0; i < 4; i++) { var px = 90 + i * 140, ph = (t * .6 + rnd(i)) % 1; s += line([[px, wl + 30 + 60 * ph], [px + 20, wl + 30 + 60 * ph]], "#d7e6ef", 3, ' opacity="' + f(1 - ph) + '"'); }
  return s;
}
function thermo(x, y, k, label) {
  var s = rect(x - 12, y, 24, 160, "#fbf8f1", 2.2, 12) + circ(x, y + 172, 20, BLUE, 2.2) + '<rect x="' + f(x - 5) + '" y="' + f(y + 150 - 140 * k) + '" width="10" height="' + f(140 * k + 10) + '" fill="' + BLUE + '"/>';
  for (var i = 0; i < 6; i++) s += line([[x + 12, y + 20 + i * 24], [x + 24, y + 20 + i * 24]], INK, 2);
  return s + (label ? num(label, x + 2, y - 16, 30, BLUE) : "");
}
// two bars before/after, b grows to `ratio` times a
function bars(x, y, k, ratio, a, b) {
  var h0 = 60, h1 = h0 + (h0 * ratio - h0) * clamp(k), s = line([[x - 20, y], [x + 260, y]], INK, 3);
  s += rect(x, y - h0, 80, h0, "#b7ad97", 2) + rect(x + 140, y - h1, 80, h1, ORANGE, 2) + txt(a, x + 40, y + 30, 20) + txt(b, x + 180, y + 30, 20);
  return s;
}

// ── people icons grid (3000 people study): n figures, a fraction coloured ──
function crowd(x, y, cols, rows, sz, fn) {
  var s = ""; for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) { var i = r * cols + c, col = fn ? fn(i) : "#b7ad97", px = x + c * sz, py = y + r * sz * 1.25; s += circ(px, py - sz * .32, sz * .17, col, 1.2) + '<path d="M' + f(px - sz * .28) + ' ' + f(py + sz * .32) + ' Q' + f(px - sz * .28) + ' ' + f(py - sz * .12) + ' ' + f(px) + ' ' + f(py - sz * .12) + ' Q' + f(px + sz * .28) + ' ' + f(py - sz * .12) + ' ' + f(px + sz * .28) + ' ' + f(py + sz * .32) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="1.2"/>'; }
  return s;
}
// a calendar-row of work days: n days, absent days marked
function hbar(x, y, w, k, col, label) { return rect(x, y, w * clamp(k), 46, col, 2, 6) + txt(label, x - 70, y + 32, 20, INK, 800); }

// ── the shock curve: rises fast in the first minute, then eases down; k draws it; dot at time u ──
function curve(x, y, w, h, k, mark) {
  var s = line([[x, y], [x + w, y]], INK, 3) + line([[x, y], [x, y - h - 20]], INK, 3), pts = [];
  for (var i = 0; i <= 60; i++) { var tt = i / 60 * 5, v = tt < 1 ? Math.sin(tt * Math.PI / 2) : Math.exp(-(tt - 1) * .9) * .85 + .15 * Math.exp(-(tt - 1) * .3); pts.push([x + w * i / 60, y - h * v]); }
  var n = Math.max(2, Math.round(pts.length * clamp(k))); s += line(pts.slice(0, n), ORANGE, 6);
  for (var m = 0; m <= 5; m++) s += line([[x + w * m / 5, y], [x + w * m / 5, y + 12]], INK, 2) + num(String(m), x + w * m / 5, y + 42, 22, INK);
  s += txt("دقايق", x + w / 2, y + 78, 20, INK, 700);
  if (mark) s += line([[x + w / 5, y], [x + w / 5, y - h]], ORANGE, 2, ' stroke-dasharray="8 8"') + circ(x + w / 5, y - h, 12, ORANGE, 2);
  return s;
}
// a coffee cup (crossed out in the hook)
function cup(x, y, sc) { var t = now(); return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sc) + ')">' + shape([[-40, -30], [40, -30], [32, 40], [-32, 40]], "#f4f2ec", 2.4) + '<path d="M40 -16 q30 0 26 22 q-4 18 -30 16" fill="none" stroke="' + INK + '" stroke-width="5"/>' + '<ellipse cx="0" cy="-30" rx="40" ry="8" fill="#6b4a33" stroke="' + INK + '" stroke-width="2"/>' +
  [0, 1, 2].map(function (i) { var ph = (t * .8 + i / 3) % 1; return line([[-16 + i * 16, -44 - 40 * ph], [-8 + i * 16, -56 - 40 * ph], [-16 + i * 16, -68 - 40 * ph]], "#8f8576", 3, ' opacity="' + f(1 - ph) + '"'); }).join("") + '</g>'; }
// a pressure gauge (dial): v 0..1
function gauge(x, y, r, v, lab) {
  var s = circ(x, y, r, "#fbf8f1", 3), a0 = Math.PI * .8, a1 = Math.PI * 2.2;
  for (var i = 0; i <= 8; i++) { var a = a0 + (a1 - a0) * i / 8; s += line([[x + Math.cos(a) * r * .78, y + Math.sin(a) * r * .78], [x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92]], i > 5 ? ORANGE : INK, 3); }
  var av = a0 + (a1 - a0) * clamp(v); s += line([[x, y], [x + Math.cos(av) * r * .72, y + Math.sin(av) * r * .72]], ORANGE, 5) + circ(x, y, 8, INK, 0);
  return s + (lab ? txt(lab, x, y + r * .55, r * .24, INK, 800) : "");
}
return { coldFx: coldFx, bathroom: bathroom, water: water, bather: bather, drop: drop, skinBlock: skinBlock, brain: brain, button: button, bell: bell, lungs: lungs, heart: heart, bpmChip: bpmChip, vessel: vessel, windowBox: windowBox, bodyCore: bodyCore, adrenal: adrenal, mol: mol, tub: tub, thermo: thermo, bars: bars, crowd: crowd, hbar: hbar, curve: curve, cup: cup, gauge: gauge, line: line, shape: shape, txt: txt, num: num, circ: circ, rect: rect,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, SKIN: SKIN, WATER: WATER } };
})();
