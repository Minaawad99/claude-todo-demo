/* The drawings of «الروج الأحمر»: every shape read off the real pictures in ../refs/SOURCES.md, the lipstick stroke off a real film (moves.js).
   Built on the close-up kit (videos/_templates/people/closeup.js). Face units: the mouth is 400 wide, its middle at 0,0. */
var RL = (function () {
var C = CLOSEUP, f = C.f, CR = C.CR, PL = C.PL, tap = C.tap, part = C.part, path = C.path, clip = C.clip, spot = C.spot, Air = C.Air, rnd = C.rnd, lerp = C.lerp, clamp = C.clamp, ease = C.ease, soft = C.soft, at = C.at, T = C.TONE, INK = C.INK;
function lg(id, st, v) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (v ? 0 : 1) + '" y2="' + (v ? 1 : 0) + '">' + st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : "") + "/>"; }).join("") + "</linearGradient>"; }
function rg(id, st, fx, fy) { return '<radialGradient id="' + id + '" cx=".5" cy=".5" r=".62" fx="' + (fx || .34) + '" fy="' + (fy || .28) + '">' + st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : "") + "/>"; }).join("") + "</radialGradient>"; }
var DEFS = "<defs>" +
  lg("rlGold", [[0, "#3d2a0c"], [.035, "#8d6a2a"], [.07, "#f3dfa8"], [.2, "#fff6d8"], [.33, "#d8b66a"], [.385, "#7a5a22"], [.4, "#1d1508"], [.56, "#2c2110"], [.58, "#8f6d2c"], [.64, "#e3c581"], [.8, "#fdeebf"], [.9, "#c49a48"], [.96, "#6d4e18"], [1, "#2f2008"]]) +
  lg("rlGoldM", [[0, "#6b4c17"], [.08, "#c39c4f"], [.2, "#f7e6b4"], [.34, "#e2c37e"], [.55, "#a98240"], [.72, "#e8cd8c"], [.86, "#c79c43"], [.94, "#8a641f"], [1, "#4a3410"]]) +
  lg("rlGoldV", [[0, "#fff3cc"], [.3, "#d2ad5f"], [.7, "#8e6a29"], [1, "#4a3410"]], 1) +
  lg("rlRed", [[0, "#7d0713"], [.1, "#b50d1c"], [.22, "#e4303a"], [.32, "#ff8f86"], [.38, "#ee3d42"], [.5, "#c40f1f"], [.75, "#a30a19"], [.92, "#7a0612"], [1, "#4f030b"]]) +
  lg("rlRedF", [[0, "#ff9d92"], [.35, "#ee4146"], [1, "#b30d1e"]], 1) +
  rg("rlBug", [[0, "#aaa4b0"], [.35, "#7d7785"], [.7, "#4c4653"], [1, "#25202b"]]) +
  rg("rlBugD", [[0, "#8b4a52"], [.4, "#5d2831"], [.8, "#34141b"], [1, "#1a080d"]]) +
  rg("rlBlood", [[0, "#e2304a"], [.4, "#b00f2b"], [.8, "#74061b"], [1, "#44030f"]]) +
  rg("rlPad", [[0, "#b9c98a"], [.4, "#8ba463"], [.78, "#5c7a43"], [1, "#35502b"]]) +
  rg("rlFruit", [[0, "#ee8a86"], [.4, "#c43a4a"], [.8, "#8b1c33"], [1, "#560c1f"]]) +
  rg("rlStone", [[0, "#d5d0c6"], [.4, "#a7a197"], [.8, "#6f6a62"], [1, "#46423c"]]) +
  '<filter id="rlRough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter>' +
  "</defs>";
function wrap(o, inner) { return '<g transform="translate(' + f(o.x || 0) + " " + f(o.y || 0) + ")" + (o.rot ? " rotate(" + f(o.rot) + ")" : "") + " scale(" + f((o.flip ? -1 : 1) * (o.s || 1)) + " " + f(o.s || 1) + ')">' + inner + "</g>"; }
// hundreds of tiny dabs in one path: fn(i) → [x, y] or null
function dabs(n, fn, col, r, op, len) { var d = ""; for (var i = 0; i < n; i++) { var p = fn(i); if (!p) continue; d += "M" + f(p[0]) + " " + f(p[1]) + "l" + f((p[2] || 0) * (len || 1) + .01) + " " + f((p[3] || 0) * (len || 1)); } return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + r + '" stroke-linecap="round" opacity="' + op + '"/>'; }

// ── the lipstick ── upright, the bullet's tip at 0,0, y down; sizes from the photo (66 wide bullet, 114 wide base). up 0..1: how far it is wound out; worn: used tip
function stick(o) {
  o = o || {}; var q = o.lw || 1, up = o.up == null ? 1 : o.up, s = "", i, dy = (1 - up) * 96, W = 2.6 * q;
  function band(x0, x1, y0, y1, r, fill) { return path("M" + x0 + " " + (y0 + r) + "Q" + (x0 + x1) / 2 + " " + (y0 - r * .6) + " " + x1 + " " + (y0 + r) + "V" + (y1 - r) + "Q" + (x0 + x1) / 2 + " " + (y1 + r * 1.4) + " " + x0 + " " + (y1 - r) + "Z", fill, INK, W); }
  // the bullet: body, cut face, the ridge between them, streaks left by the lips
  var B = [[-19, 120], [-19.5, 60], [-18, 38], [-12, 18], [-6, 6], [1, 0], [8, 2], [24, 11], [37, 22], [44, 34], [47, 48], [47, 120]], F = [[1, 0], [8, 2], [24, 11], [37, 22], [44, 34], [46, 43], [34, 41], [20, 34], [10, 24], [4, 12]];
  var bul = path("M-19 124V60C-19 40 -10 14 1 0C16 4 46 22 47 48V124Z", "url(#rlRed)", INK, W);
  bul += clip("M-19 124V60C-19 40 -10 14 1 0C16 4 46 22 47 48V124Z", soft([[-8, 122], [-9, 62], [0, 20]], "#fff", 9, .5) + soft([[44, 122], [44, 60]], "#3a0208", 20, .7) +
    path(CR(F, true), "url(#rlRedF)", "#7d0713", 1.3 * q) + path(tap([[4, 12], [10, 24], [20, 34], [34, 41], [46, 43]], 3), "#ffc3ba", null, 0, .9) +
    dabs(o.fine === false ? 0 : 60, function (i) { var u = rnd(i + 3), v = rnd(i + 40); return [lerp(6, 40, u), lerp(8, 38, v) * (.4 + .6 * u), 5 + 4 * rnd(i), 2.6]; }, "#8e0a18", .8, .45) +
    dabs(o.fine === false ? 0 : 90, function (i) { return [lerp(-17, 45, rnd(i + 9)), lerp(48, 118, rnd(i + 80)), 0, 4 + 6 * rnd(i)]; }, i % 2 ? "#fff" : "#5e0410", .7, .28) +
    path(tap([[-9, 116], [-10, 66], [-3, 28]], 5), "#fff", null, 0, .85) + path(tap([[-3, 112], [-3, 72]], 2), "#fff", null, 0, .5));
  s += '<g transform="translate(0 ' + f(dy) + ')">' + bul + "</g>";
  // inner tube with its rim and the dark window reflection
  s += band(-28, 57, 114, 262, 5, "url(#rlGold)") + '<ellipse cx="14.5" cy="118" rx="42" ry="6" fill="#4a0a10" stroke="' + INK + '" stroke-width="' + 1.6 * q + '"/>';
  // cover the lower half of the hole with the tube's front lip
  s += '<g transform="translate(0 ' + f(dy) + ')">' + clip("M-19 " + (118 - dy) + "Q14 " + (127 - dy) + " 47 " + (118 - dy) + "V90H-19Z", bul) + "</g>" + path("M-28 119Q14.5 131 57 119", null, "#fff3cc", 2.4 * q, .9);
  s += path("M-21 132V250", null, "#fff", 2 * q, .8) + path("M41 134V252", null, "#fff", 1.6 * q, .7);
  // collar with its dimples, then the wide base
  s += band(-33, 62, 258, 298, 5, "url(#rlGold)"); [-24, -2, 28, 56].forEach(function (x, k) { s += '<ellipse cx="' + x + '" cy="279" rx="' + (k === 0 || k === 3 ? 2.4 : 4.4) + '" ry="4.6" fill="#8b6a2b" stroke="#2f2008" stroke-width="1"/><path d="M' + (x - 3) + " 281a4 4 0 0 0 " + (k === 0 || k === 3 ? 4 : 6.5) + ' 0" stroke="#fff6d8" stroke-width="1.6" fill="none"/>'; });
  s += band(-43, 71, 292, 474, 7, "url(#rlGoldM)") + path("M-42 304Q14 318 70 304", null, "#fff3cc", 2.4 * q, .85) + path("M-41 308Q14 322 69 308", null, "#4a3410", 1.6 * q, .5) + path("M-42 462Q14 478 70 462", null, "#5a3f12", 2 * q, .6);
  s += dabs(150, function (i) { return [lerp(-38, 66, rnd(i + 5)), lerp(318, 460, rnd(i + 91)), 0, 7 + 16 * rnd(i)]; }, "#6b4c17", .6, .2) + path("M-28 324V456", null, "#fff", 4 * q, .45);
  return wrap(o, s); }
// the cap lying on its side: open end to the left, closed end to the right
function cap(o) { o = o || {}; var s = "";
  s += path("M0 -56L190 -40A33 58 0 0 1 190 76L0 60Z", "url(#rlGoldV)", INK, 2.6) + soft([[10, 44], [170, 60]], "#3d2a0c", 26, .6) + soft([[10, -36], [180, -22]], "#fff", 14, .8) + dabs(120, function (i) { return [lerp(8, 170, rnd(i + 5)), lerp(-46, 58, rnd(i + 91)), 14 * rnd(i) + 5, 1]; }, "#6b4c17", .6, .22);
  s += '<ellipse cx="190" cy="18" rx="33" ry="58" fill="url(#rlGoldM)" stroke="' + INK + '" stroke-width="2.6"/><ellipse cx="190" cy="18" rx="27" ry="50" fill="none" stroke="#fff3cc" stroke-width="1.6" opacity=".7"/>' + (o.shut ? "" : '<ellipse cx="0" cy="2" rx="30" ry="58" fill="url(#rlGoldM)" stroke="' + INK + '" stroke-width="2.6"/><ellipse cx="2" cy="2" rx="24" ry="50" fill="#2b1d08"/>' + soft([[14, -34], [22, 0], [14, 38]], "#e3c581", 10, .7)); return wrap(o, s); }

// ── the hand that holds it ── photo pixels of the hook picture (mouth 187 wide, middle at 331,128)
var SK = { base: "#e2ac8a", dark: "#8f4a2c", light: "#fff0e2", line: "#7c3f26" };
function sk(P, x) { x = x || {}; return part(P, Object.assign({ fill: SK.base, dark: SK.dark, light: SK.light, line: SK.line, rim: 8, sw: 1.3, under: '<path d="' + CR(P, true) + '" fill="url(#cu_tile2)" opacity=".4"/>' }, x)); }
function nail(P, gl, col) { return part(P, { fill: col || "#c4142a", dark: "#5c0410", light: "#ffd5cf", rim: 4, sw: 1, over: path(tap(gl, 3.4), "#fff", null, 0, .9) }); }
function handUnder() { return sk([[126, 330], [150, 312], [186, 292], [207, 296], [217, 314], [220, 336], [216, 360], [196, 364], [150, 352]], { ao: [[[[140, 326], [170, 318], [196, 330]], 24, .8]], hi: [[[[212, 316], [214, 344]], 6, .5]] }); }
function handOver() {
  var s = "";
  // first finger with its nail, laid along the tube's collar
  s += sk([[213, 268], [205, 279], [200, 291], [188, 302], [168, 311], [148, 321], [130, 328], [112, 334], [86, 342], [64, 362], [46, 392], [34, 430], [30, 480], [26, 560], [-60, 560], [-44, 500], [-22, 440], [-4, 400], [10, 368], [20, 344], [26, 326], [33, 318], [46, 311], [66, 302], [86, 293], [105, 281], [120, 274], [140, 267], [162, 262], [186, 258], [205, 259]],
    { hi: [[[[36, 326], [70, 308], [112, 286], [150, 274]], 15, .75], [[[6, 400], [20, 356], [30, 334]], 12, .55], [[[150, 296], [180, 288]], 10, .45]], ao: [[[[60, 352], [100, 334], [150, 318], [192, 300]], 18, .7], [[[18, 540], [30, 440], [52, 380]], 22, .6]],
      fo: [[[[106, 284], [112, 296], [110, 308]], 2.2, .5], [[[112, 281], [119, 294], [117, 307]], 2, .42], [[[100, 288], [105, 298], [103, 306]], 1.6, .3], [[[28, 326], [36, 334], [38, 346]], 2.4, .4], [[[34, 320], [44, 330], [46, 342]], 2, .32], [[[151, 270], [156, 280], [172, 285], [192, 282]], 1.8, .6]] });
  s += nail([[153, 268], [161, 263], [180, 259], [199, 258], [210, 261], [215, 266], [208, 274], [195, 279.5], [176, 283], [161, 280], [154, 274]], [[166, 268], [186, 264], [204, 265]]);
  // middle finger, its nail seen edge-on
  s += sk([[66, 340], [84, 333], [112, 331], [150, 333], [176, 337], [198, 344], [212, 354], [223, 366], [234, 382], [246, 396], [258, 404], [263, 411], [254, 417], [240, 415], [216, 406], [196, 396], [178, 392], [150, 392], [120, 410], [104, 440], [96, 490], [92, 560], [10, 560], [14, 490], [20, 430], [36, 386], [54, 354]],
    { hi: [[[[74, 348], [112, 342], [154, 344], [192, 354], [214, 372]], 15, .75], [[[26, 450], [36, 404], [56, 366]], 13, .5]], ao: [[[[120, 398], [170, 384], [216, 402], [250, 412]], 18, .7], [[[84, 540], [92, 460], [112, 406]], 24, .6]],
      fo: [[[[62, 350], [70, 358], [72, 370]], 2.4, .42], [[[70, 344], [80, 354], [82, 366]], 2, .34], [[[196, 348], [200, 360], [196, 372]], 2.2, .5], [[[203, 352], [208, 363], [204, 376]], 1.9, .42], [[[189, 346], [192, 357], [189, 367]], 1.5, .3]] });
  s += nail([[225, 367], [235, 371], [246, 380], [257, 393], [263, 403], [262, 410], [253, 408], [243, 399], [234, 386], [228, 376]], [[233, 374], [247, 386], [256, 398]]);
  // ring finger and the little one behind it
  s += sk([[104, 368], [118, 362], [134, 361], [152, 367], [174, 379], [190, 393], [204, 408], [212, 426], [214, 448], [204, 462], [190, 456], [178, 440], [166, 432], [158, 450], [156, 490], [156, 560], [76, 560], [72, 480], [78, 424], [90, 388]],
    { hi: [[[[108, 378], [134, 372], [162, 384], [186, 406]], 15, .7], [[[84, 480], [88, 424], [102, 388]], 12, .5]], ao: [[[[150, 540], [152, 470], [164, 428], [196, 452]], 20, .7]], fo: [[[[104, 380], [112, 388], [114, 400]], 2.4, .4], [[[112, 374], [122, 383], [124, 396]], 2, .32], [[[170, 380], [170, 394], [162, 404]], 2.2, .46], [[[177, 386], [178, 399], [170, 410]], 1.8, .36]] });
  s += sk([[142, 432], [154, 424], [168, 424], [182, 434], [194, 450], [200, 470], [196, 486], [184, 490], [176, 500], [178, 560], [122, 560], [124, 480]], { hi: [[[[148, 440], [166, 434], [184, 456]], 12, .65]], ao: [[[[170, 550], [170, 500], [190, 484]], 16, .6]], fo: [[[[146, 442], [153, 450], [154, 460]], 2, .36], [[[178, 440], [178, 452], [172, 462]], 1.8, .4]] });
  // fine hairs and pores on the backs of the fingers
  s += dabs(90, function (i) { var k = i % 3, x = [60, 110, 110][k] + 60 * rnd(i + 3), y = [306, 346, 374][k] + [-.35, .02, .25][k] * (x - 60) * .7 + 14 * rnd(i + 50); return [x, y, 3 + 2 * rnd(i), -1.5 + 2 * rnd(i + 7)]; }, "#7c4326", .5, .4);
  return s; }
var PK = 400 / 187;
// tube + hand, the bullet's tip at x,y in face units
function holding(o) { o = o || {}; var g = 'transform="translate(' + f(o.x) + " " + f(o.y) + ") rotate(" + f(o.rot || 0) + ") scale(" + f(PK) + ') translate(-286 -125)"', tube = '<g transform="translate(286 125) rotate(30) scale(.66)">' + stick({ lw: 1.25, x: -1, y: -1 }) + "</g>";
  return "<g " + g + ">" + handUnder() + tube + soft([[150, 268], [190, 288], [222, 292]], "#2a1206", 12, .55) + handOver() + "</g>"; }

// ── the red on the lips ── laid over the kit's lips: their creases stay, the colour multiplies. k 0..1 painted from the left; edge is a waxy, broken line
function rouge(o, k, col) {
  var g = C.geom(o), n = 40, i, a = [], up, lo, out = "", x1 = lerp(-215, 230, k); if (k <= 0) return "";
  up = PL(g.uo.concat(g.ui.slice().reverse()), true); lo = PL(g.li.concat(g.lo.slice().reverse()), true);
  var E = "M-260 -200H" + f(x1); for (i = 0; i <= 150; i++) E += "L" + f(x1 + 9 * Math.sin(i * .11) + 5 * Math.sin(i * .37 + 1) + (rnd(i + 5) - .5) * 13) + " " + f(-200 + i * 2.8); E += "H-260Z";
  var body = soft(CR(g.uo), "#b9705c", 13, .5, "translate(0 -5)") + soft(CR(g.lo), "#b9705c", 12, .4, "translate(0 5)") + '<g style="mix-blend-mode:multiply">' + path(up, col || "#d8152c") + path(lo, col || "#d8152c") + "</g>" + '<g opacity=".34">' + path(up, "#a9061d") + path(lo, "#c10d24") + "</g>";
  // the wax sits in flakes: hundreds of light and dark ticks along the creases, thicker at the edge of the lip
  function flakes(A, B, sd, m, c, w, op) { return dabs(m, function (i) { var u = rnd(i * 3 + sd), v = .04 + .92 * rnd(i * 7 + sd + 11), p = at(A, u), q = at(B, u); return [lerp(p[0], q[0], v), lerp(p[1], q[1], v), (u - .5) * -3, 2 + 5 * rnd(i + sd)]; }, c, w, op); }
  body += clip(up + lo, flakes(g.uo, g.ui, 1, 520, "#ffb3ab", 1, .42) + flakes(g.li, g.lo, 2, 640, "#ffb3ab", 1.05, .5) + flakes(g.uo, g.ui, 3, 420, "#4d0310", 1.1, .5) + flakes(g.li, g.lo, 4, 460, "#4d0310", 1.1, .42) + soft(CR(g.lo), "#3c020c", 16, .5, "translate(0 3)") + soft(CR(g.uo), "#ffd1c8", 6, .35, "translate(0 6)"));
  // shine that lies on the lower lip, broken by the creases
  body += dabs(46, function (i) { var u = lerp(.33, .55, rnd(i + 2)), p = at(g.li, u), q = at(g.lo, u), v = lerp(.36, .6, rnd(i + 60)); return [lerp(p[0], q[0], v), lerp(p[1], q[1], v), 0, 5 + 9 * rnd(i)]; }, "#fff", 2.4, .62) + dabs(20, function (i) { var u = lerp(.38, .47, rnd(i + 21)), p = at(g.uo, u), q = at(g.ui, u), v = lerp(.12, .3, rnd(i + 70)); return [lerp(p[0], q[0], v), lerp(p[1], q[1], v), 0, 3 + 5 * rnd(i)]; }, "#fff", 2, .6);
  body += path(CR(g.uo), null, "#7a0715", 2.4, .8) + path(CR(g.lo), null, "#7a0715", 2.4, .8);
  return clip(E, body); }
// the measured stroke: seconds → lips and where the bullet touches
function stroke(sec) { var M = MOVES, x = Math.max(0, Math.min(M.talk.length - 1.001, sec * M.fps)), i = Math.floor(x), k = x - i, a = M.talk[i], b = M.talk[i + 1], p = M.tip[i], q = M.tip[i + 1];
  return { talk: a.map(function (v, z) { return lerp(v, b[z], k) * .55; }), tip: [lerp(p[0], q[0], k), lerp(p[1], q[1], k), lerp(p[2], q[2], k)] }; }
/* hook(o): the lower face with the red going on. o.sec: second of the real stroke (0..9); o.k painted part (left out: follows the bullet); o.hand false */
function hook(o) {
  o = o || {}; var S = stroke(o.sec == null ? 2.6 : o.sec), F = { talk: S.talk, plump: .42, gloss: .35, lw: o.lw || 1, t: o.t, eyes: o.eyes, hair: o.hair, neck: o.neck }, g = C.geom(F);
  // contact set by hand: the film's x and rhythm, the bullet resting on the lower lip
  var tx = clamp((S.tip[0] + 60 + 190) / 380) * 330 - 165, u = (tx + 200) / 400, p = at(g.li, u), q = at(g.lo, u), ty = lerp(p[1], q[1], .34 + .1 * Math.sin((o.sec || 0) * 5)), k = o.k == null ? clamp((tx + 260) / 440) : o.k;
  var s = C.face(F).svg + rouge(F, k); if (o.hand === false) return s;
  // what the tube and hand shade on the chin
  s += clip(CR([[-452, -620], [-446, -300], [-432, -190], [-414, -92], [-352, 34], [-302, 92], [-246, 150], [-190, 206], [-120, 256], [-60, 281], [-6, 288], [52, 282], [112, 258], [186, 210], [250, 152], [350, 30], [410, -96], [448, -620]]) + "Z", soft([[tx - 10, ty + 40], [tx - 90, ty + 150], [tx - 190, ty + 300]], T.deep, 120, .6));
  return s + holding({ x: tx, y: ty, rot: (S.tip[2] + 82) * .35 }); }

// ── the cochineal ── one female, about 100 long; wax powder, ridges, a fringe of wax threads. o.bare 0..1 wax rubbed off, o.dry dried and dark, o.sd seed, o.n detail
function bug(o) {
  o = o || {}; var sd = o.sd || 0, rx = o.rx || 42, ry = o.ry || 46, bare = o.bare || 0, n = o.n == null ? 1 : o.n, P = [], i, s = "", dry = o.dry;
  for (i = 0; i < 22; i++) { var a = i / 22 * 6.283, r = 1 + .035 * Math.sin(a * 3 + sd) + .03 * (rnd(i + sd * 7) - .5) + (dry ? .045 * Math.sin(a * 5 + sd * 2) : 0); P.push([Math.cos(a) * rx * r, Math.sin(a) * ry * r * (Math.sin(a) > 0 ? 1 : .96)]); }
  var d = CR(P, true), inn = "";
  // cross ridges: a dark groove and a lit lip under it, bending round the dome
  for (i = 0; i < 9; i++) { var y = lerp(-ry * .72, ry * .86, i / 8), hw = rx * Math.sqrt(Math.max(.02, 1 - y * y / ry / ry)) * .96, b = ry * .17, L = [[-hw, y - b * .5], [-hw * .5, y + b * .45], [0, y + b * .75], [hw * .5, y + b * .45], [hw, y - b * .5]]; inn += path(tap(L, dry ? 5 : 3.6), dry ? "#12050a" : "#2b2533", null, 0, dry ? .6 : .26 + .5 * bare) + path(tap(L.map(function (p) { return [p[0], p[1] + 3]; }), 2.6), dry ? "#b98a90" : "#d9d4de", null, 0, .4); }
  function dome(i, k) { var a = rnd(i * 3 + sd * 17) * 6.283, r = Math.pow(rnd(i * 5 + sd * 11 + 2), k || .5); return [Math.cos(a) * rx * r, Math.sin(a) * ry * r]; }
  var wax = 1 - bare;
  inn += soft([[-rx * .5, -ry * .3], [-rx * .1, -ry * .62], [rx * .3, -ry * .6]], "#fff", rx * .5, dry ? .3 : .55) + soft([[rx * .8, -ry * .2], [rx * .62, ry * .6], [0, ry * .95]], "#0d0912", rx * .5, .75);
  inn += dabs((dry ? 90 : 330) * n * (dry ? 1 : .25 + .75 * wax), function (i) { return dome(i, .5); }, "#f7f4f8", 1.7, dry ? .4 : .72) + dabs((dry ? 40 : 170) * n * (.3 + .7 * wax), function (i) { return dome(i + 900, .36); }, "#ffffff", 2.8, dry ? .3 : .6) + dabs(110 * n, function (i) { return dome(i + 400); }, dry ? "#0c0306" : "#17121d", 1.5, .55);
  if (!dry) inn += '<g opacity="' + f(.3 + .62 * wax) + '">' + path(d, "#e9e6ee", null, 0, .5 * wax) + dabs(700 * n * wax, function (i) { return dome(i + 1300, .55); }, "#fdfcfd", n > 1.5 ? 1.7 : 3, .55) + soft([[-rx * .7, -ry * .1], [-rx * .3, -ry * .55], [rx * .35, -ry * .55]], "#fff", rx * .7, .6) + soft([[-rx * .5, ry * .5], [rx * .1, ry * .62]], "#fff", rx * .4, .35) + "</g>";
  if (!dry) { // the waxy fringe
    s += dabs(150 * n * (.3 + .7 * wax), function (i) { var a = rnd(i + sd) * 6.283, r = 1 + .02 * rnd(i); return [Math.cos(a) * rx * r, Math.sin(a) * ry * r, Math.cos(a + .5 * (rnd(i + 5) - .5)) * (2.5 + 4.5 * rnd(i + 9)), Math.sin(a + .5 * (rnd(i + 5) - .5)) * (2.5 + 4.5 * rnd(i + 9))]; }, "#fbf9fb", n > 1.5 ? .7 : 1.3, .85); }
  s = '<ellipse cx="' + f(rx * .16) + '" cy="' + f(ry * .22) + '" rx="' + f(rx * 1.14) + '" ry="' + f(ry * 1.1) + '" fill="url(#cu_bk)" opacity=".6"/>' + s + path(d, dry ? "url(#rlBugD)" : "url(#rlBug)") + clip(d, inn) + path(d, null, INK, 1.8, .9);
  if (o.legs) { var lg2 = ""; [-1, 1].forEach(function (z) { for (i = 0; i < 3; i++) lg2 += tap([[z * rx * .8, ry * (-.5 + i * .3)], [z * rx * 1.12, ry * (-.58 + i * .34)], [z * rx * 1.26, ry * (-.38 + i * .4)]], 5, { from: 1, to: .25 }); lg2 += tap([[z * rx * .3, -ry * .92], [z * rx * .42, -ry * 1.15], [z * rx * .56, -ry * 1.26]], 4.4, { from: 1, to: .3 }); }); s = path(lg2, "#3a2230", INK, 1) + s; }
  return wrap(o, s); }
// the real colony, insect by insect, from the photo (960 × 720 pixels, middle about 480,370)
var COL = [[470, 118, 34, 45, 10], [630, 150, 34, 25, 0], [570, 160, 32, 38, 20], [415, 185, 45, 52, 15], [510, 172, 34, 40, -20], [705, 190, 42, 46, -30], [620, 213, 43, 47, 0], [343, 226, 45, 50, 10], [472, 225, 32, 34, 0], [262, 253, 48, 47, 0], [542, 243, 42, 38, 0], [695, 280, 38, 45, 20], [420, 278, 40, 42, 0], [775, 300, 45, 46, -30], [350, 315, 45, 40, 0], [640, 322, 44, 46, 0], [417, 357, 37, 36, 0], [300, 360, 38, 45, 10], [190, 370, 36, 38, 0], [355, 385, 32, 28, 0], [245, 380, 25, 38, -10], [572, 367, 40, 37, 0], [480, 398, 38, 37, 0], [743, 400, 36, 40, -20], [608, 410, 38, 36, 0], [530, 430, 38, 35, 0], [670, 430, 38, 38, 0], [430, 438, 47, 42, 10], [258, 450, 42, 44, 0], [340, 450, 42, 42, 20], [595, 478, 43, 32, 10], [625, 525, 40, 35, 0], [520, 503, 42, 37, 0], [392, 520, 54, 43, 15], [563, 570, 27, 43, 15], [493, 562, 42, 46, 0], [392, 635, 38, 45, -5], [458, 635, 28, 18, 40]];
function colony(o) {
  o = o || {}; var n = o.n == null ? 1 : o.n, t = o.t || 0, s = "", i, out = [[200, 300], [236, 214], [320, 180], [380, 130], [440, 74], [520, 100], [600, 112], [690, 130], [760, 180], [770, 240], [830, 290], [800, 370], [770, 440], [700, 480], [690, 590], [650, 560], [590, 610], [500, 620], [430, 570], [340, 550], [300, 500], [210, 500], [150, 420], [140, 350]];
  s += '<g filter="url(#cu_b5)" opacity=".85">' + path(CR(out, true), "#e9ece2") + "</g>" + dabs(1500 * n, function (i) { var a = rnd(i) * 6.283, r = Math.pow(rnd(i + 7), .7) * 1.35; return [480 + Math.cos(a) * 330 * r, 360 + Math.sin(a) * 280 * r]; }, "#fbfaf4", 2, .7);
  // the bare middle: cast skins and old wax
  s += part([[440, 300], [470, 262], [520, 280], [580, 286], [600, 330], [560, 360], [500, 372], [450, 350]], { fill: "#e8d4b8", dark: "#8a6a4a", light: "#fff", rim: 12, sw: 0, over: dabs(260 * n, function (i) { return [lerp(440, 600, rnd(i + 3)), lerp(262, 372, rnd(i + 90)), 7 * rnd(i) - 3, 5 * rnd(i + 5) - 2]; }, "#a9825c", 1.8, .6) + dabs(200 * n, function (i) { return [lerp(440, 600, rnd(i + 13)), lerp(262, 372, rnd(i + 190)), 6 * rnd(i) - 3, 4]; }, "#fff", 2.2, .8) });
  COL.forEach(function (q, i) { var br = .006 * Math.sin(t * 1.4 + i * 1.7); if (o.skip === i) return; s += bug({ x: q[0], y: q[1], rx: q[2] * (1 + br), ry: q[3] * (1 + br), rot: q[4], sd: i, bare: [30, 33, 36, 20].indexOf(i) >= 0 ? .75 : rnd(i + 3) * .16, n: n }); });
  // crawlers: the tiny young ones
  for (i = 0; i < 16; i++) { var a = rnd(i + 40) * 6.283, r = 1.05 + .5 * rnd(i + 8), cx = 480 + Math.cos(a) * 320 * r + 3 * Math.sin(t * .8 + i), cy = 370 + Math.sin(a) * 290 * r; s += wrap({ x: cx, y: cy, rot: 360 * rnd(i), s: .9 }, '<ellipse cx="2" cy="3" rx="8" ry="11" fill="#1b2412" opacity=".4"/><ellipse rx="6" ry="9.5" fill="#7c4148" stroke="' + INK + '" stroke-width="1"/><path d="M-5 -3H5M-5.6 0H5.6M-5 3H5" stroke="#331218" stroke-width="1.1"/><path d="M-6 -4L-10 -7M6 -4L10 -7M-6 0L-11 0M6 0L11 0M-6 4L-10 7M6 4L10 7" stroke="' + INK + '" stroke-width="1"/><ellipse cx="-2" cy="-4" rx="1.6" ry="2.4" fill="#fff" opacity=".6"/>'); }
  return '<g transform="translate(' + f(o.x || 0) + " " + f(o.y || 0) + ") scale(" + (o.s || 1) + ') translate(-480 -370)">' + s + "</g>"; }
// a red splash where one was squashed. k 0..1
function splat(o) { o = o || {}; var k = ease(o.k == null ? 1 : o.k), P = [], i, sd = o.sd || 1, s = ""; if (k <= 0) return ""; for (i = 0; i < 30; i++) { var a = i / 30 * 6.283, r = (i % 2 ? 60 : 53) * (1 + (i % 5 === 1 ? .55 : .16) * (rnd(i + sd) - .3)) * k; P.push([Math.cos(a) * r * 1.15, Math.sin(a) * r]); }
  for (i = 0; i < 26; i++) { var b = rnd(i + sd * 3) * 6.283, q = (70 + 60 * rnd(i + 8)) * k, rr = 1.5 + 6 * rnd(i + 21); s += '<circle cx="' + f(Math.cos(b) * q * 1.15) + '" cy="' + f(Math.sin(b) * q) + '" r="' + f(rr) + '" fill="#9d0b26" stroke="#3a020d" stroke-width="1"/><circle cx="' + f(Math.cos(b) * q * 1.15 - rr * .3) + '" cy="' + f(Math.sin(b) * q - rr * .3) + '" r="' + f(rr * .3) + '" fill="#ffd3d3"/>'; }
  s += part(P, { fill: "url(#rlBlood)", dark: "#2d010a", light: "#ff9aa2", rim: 9, sw: 2, over: path(tap([[-34 * k, -14 * k], [-14 * k, -28 * k], [14 * k, -26 * k]], 7 * k), "#fff", null, 0, .85) + path(tap([[20 * k, 4 * k], [30 * k, -4 * k]], 4), "#fff", null, 0, .6) + dabs(80, function (i) { return [(rnd(i) - .5) * 90 * k, (rnd(i + 50) - .5) * 74 * k, 3, 2]; }, "#4a0312", 2, .5) }); return wrap(o, s); }

return { DEFS: DEFS, C: C, wrap: wrap, dabs: dabs, lg: lg, rg: rg, stick: stick, cap: cap, holding: holding, hook: hook, rouge: rouge, stroke: stroke, bug: bug, colony: colony, splat: splat, sk: sk, nail: nail };
})();
