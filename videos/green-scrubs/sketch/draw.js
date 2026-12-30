/* «لبس الجرّاحين الأخضر» — the episode's own drawings, each written in the pixels of the real photo it was measured from
   (refs/SOURCES.md) and then placed with (x, y, s): the surgical lamp, the theatre, the eye cut, the cone cells, the ear, the
   loudspeaker, the steam steriliser, the old white theatre, the spinach leaf and the paint brush. */
(function () {
var K = GS, f = K.f, rnd = K.rnd, line = K.line, shape = K.shape, solid = K.solid, vol = K.vol, place = K.place, G = K.G, CR = K.CR, clipTo = K.clipTo, clipD = K.clipD, lerp = K.lerp, clamp = K.clamp, now = K.now;
var INK = "#2a2016", RED = "#d81f26", CYAN = "#2fb7a4", GREEN = "#3f9a86", GREEND = "#256b5d";
K.DEFS += '<defs><filter id="gsB4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter><filter id="gsB12" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="12"/></filter><filter id="gsB26" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26"/></filter>' +
  '<radialGradient id="gsGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffdf0" stop-opacity=".95"/><stop offset=".4" stop-color="#fff8dc" stop-opacity=".5"/><stop offset="1" stop-color="#fff8dc" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="gsBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe4" stop-opacity=".75"/><stop offset="1" stop-color="#fffbe4" stop-opacity=".08"/></linearGradient>' +
  '<radialGradient id="gsVit" cx=".45" cy=".45" r=".6"><stop offset="0" stop-color="#f5b9a4"/><stop offset=".6" stop-color="#e58570"/><stop offset="1" stop-color="#bf4a3f"/></radialGradient>' +
  '<radialGradient id="gsLens" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#f4fafc"/><stop offset=".6" stop-color="#b9d0dc"/><stop offset="1" stop-color="#7f9fb0"/></radialGradient>' +
  '<radialGradient id="gsBulb" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#fff6d6"/><stop offset="1" stop-color="#cfd8da"/></radialGradient>' +
  '<radialGradient id="gsCham" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#b9ab93"/><stop offset=".6" stop-color="#5a5046"/><stop offset="1" stop-color="#1f1b18"/></radialGradient>' +
  '<linearGradient id="gsSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3f3f0"/><stop offset=".3" stop-color="#a9a59a"/><stop offset=".5" stop-color="#f7f6f2"/><stop offset=".72" stop-color="#8e897d"/><stop offset="1" stop-color="#d9d6cd"/></linearGradient>' +
  '<radialGradient id="gsVig" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#1c2b26" stop-opacity="0"/><stop offset="1" stop-color="#1c2b26" stop-opacity=".5"/></radialGradient>' +
  '<pattern id="gsMesh" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#1b1b1d"/><circle cx="1.5" cy="1.5" r="1.25" fill="#4a4a4e"/><circle cx="4.5" cy="4.5" r="1.25" fill="#4a4a4e"/></pattern></defs>';
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : "") + (ex || "") + '/>'; }
function poly(pts, fill, sw, ex) { return '<path d="M' + pts.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"' : "") + (ex || "") + '/>'; }
function rr(x, y, w, h, r, fill, sw, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + r + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : "") + (ex || "") + '/>'; }
function tube(pts, col, w, hi) { return line(pts, INK, w + 3) + line(pts, col, w) + line(pts.map(function (p) { return [p[0] - w * .18, p[1] - w * .18]; }), hi || "#fff", w * .28, ' opacity=".55"'); }

// ════ the round theatre lamp from below (after a photo of a modern lamp): a grey disc with a black rim, ten lenses outside and six
// inside, each lens six small lenses round a dark LED, clips on the rim, the hub with its sterile handle, the mount and the swing arm. Photo px, centre (201,273)
var LO = [[153, 153], [234, 137], [306, 174], [342, 245], [332, 327], [281, 392], [202, 416], [124, 391], [76, 318], [89, 224]], LI = [[189, 217], [253, 222], [279, 284], [240, 342], [171, 335], [145, 271]];
function lensD(x, y, r, on) { var g = ell(x, y, r, r, "#e9eff1", 1.6) + ell(x, y, r * .93, r * .93, on ? "url(#gsBulb)" : "#cfd8dc", .8);
  for (var i = 0; i < 6; i++) { var a = i * 1.0472 + x; g += ell(x + Math.cos(a) * r * .57, y + Math.sin(a) * r * .57, r * .31, r * .31, on ? "#ffffff" : "#e3e9ec", 0, ' stroke="#8fa1a9" stroke-width=".9"') + '<path d="M' + f(x + Math.cos(a) * r * .57 - r * .16) + ' ' + f(y + Math.sin(a) * r * .57 - r * .1) + ' q' + f(r * .12) + ' ' + f(-r * .12) + ' ' + f(r * .24) + ' 0" stroke="#9fb1b8" stroke-width=".7" fill="none"/>'; }
  return g + ell(x, y, r * .24, r * .24, "#4c565c", 1) + ell(x - 1, y - 1, r * .1, r * .1, "#cfd8dc"); }
function lamp(x, y, s, o) { o = o || {}; var on = o.on !== 0, g = "", i;
  // ceiling mount, neck, swing arm
  g += rr(150, -190, 78, 190, 8, "#dfe4e4", 2.4) + rr(150, -190, 78, 190, 8, "url(#gsmetx)", 0, ' opacity=".55"');
  g += solid([[148, 0], [160, -8], [218, -8], [232, 0], [232, 34], [220, 50], [212, 56], [172, 56], [158, 48], [148, 34]], "#e8ecec", 2.4) + rr(172, 54, 42, 34, 3, "#cfd6d8", 2) + line([[172, 66], [214, 66]], "#8d989c", 1.6);
  g += tube([[166, 58], [230, 60], [300, 82], [350, 116], [390, 172]], "#dfe4e4", 11);
  g += solid([[376, 150], [396, 150], [402, 178], [392, 188], [374, 184]], "#d3dadb", 2);
  if (on) g += ell(201, 273, 250, 250, "url(#gsGlow)");
  g += ell(201, 275, 190, 193, "#23282b", 2.4) + ell(201, 272, 182, 185, "#b4c1c7", 1.6) + ell(201, 272, 182, 185, "url(#gsv)", 0, ' opacity=".7"') + ell(201, 272, 174, 177, "none", 0, ' stroke="#e6edef" stroke-width="2.4" opacity=".8"');
  // the pressed ridges of the shell between the two rings
  var wav = []; for (i = 0; i < 40; i++) { var a = i / 40 * 6.2832, r = 112 + 9 * Math.cos(a * 6 + .4); wav.push([201 + Math.cos(a) * r, 277 + Math.sin(a) * r]); } g += '<path d="' + CR(wav, true) + '" fill="#c3ced3" stroke="#8b999f" stroke-width="2"/>';
  LO.forEach(function (p) { g += lensD(p[0], p[1], 32, on); }); LI.forEach(function (p) { g += lensD(p[0], p[1], 28, on); });
  [[98, 166], [288, 128], [52, 268], [250, 432], [367, 290]].forEach(function (p) { g += rr(p[0] - 7, p[1] - 9, 14, 17, 3, "#2c3134", 1.4) + ell(p[0], p[1] - 2, 3, 3, "#8c979b"); });
  g += rr(120, 74, 11, 28, 3, "#23282b", 1.6);
  g += ell(215, 282, 31, 31, "#4b4a4b", 2) + ell(215, 282, 31, 31, "url(#gsv)") + ell(194, 280, 2.4, 2.4, "#cfd8dc") + ell(210, 311, 2.4, 2.4, "#cfd8dc");
  g += solid([[214, 276], [226, 268], [252, 292], [240, 306]], "#e8ecec", 2) + solid([[238, 306], [252, 292], [262, 302], [274, 324], [266, 328], [254, 314]], "#2c3134", 2);
  return place(x, y, s, G("translate(-201 -273)", g)); }

// the same lamp seen at an angle (after a photo): the tilted disc, seven round lamps, the hub, the centre handle, the yoke with two pivots
function lampTilt(x, y, s, o) { o = o || {}; var on = o.on !== 0, g = "", L = [[-122, -67], [135, -67], [-208, 27], [225, 25], [-132, 108], [150, 108], [7, 140]];
  g += rr(-22, -420, 60, 165, 5, "#e2e4e2", 2.4) + rr(-22, -420, 60, 165, 5, "url(#gsmetx)", 0, ' opacity=".5"') + solid([[-52, -285], [-50, -250], [-30, -236], [44, -236], [66, -252], [66, -285]], "#eceeec", 2.4) + rr(-24, -238, 62, 46, 4, "#d9dcd9", 2.2);
  g += tube([[-24, -232], [-130, -205], [-260, -150], [-338, -80], [-345, -24]], "#e6e8e5", 24);
  if (on) g += ell(0, 40, 400, 300, "url(#gsGlow)", 0, ' opacity=".8"');
  g += '<path d="M-318 -6 C-312 -122 -150 -190 5 -190 C165 -190 318 -120 326 -4 C326 14 318 36 312 40 L-306 40 C-314 28 -318 10 -318 -6 Z" fill="#dcdedb" stroke="' + INK + '" stroke-width="2.6"/>' + '<path d="M-296 -60 C-240 -130 -120 -160 5 -160 C130 -160 250 -130 304 -60" stroke="#6c625a" stroke-width="9" fill="none"/>';
  g += ell(4, 14, 312, 186, "#ecebe6", 2.6) + ell(4, 14, 312, 186, "url(#gss)") + ell(4, 10, 298, 174, "#d9d4c9", 1.4);
  L.forEach(function (p) { var rx = 82 + p[1] * .02, ry = 44 + p[1] * .05; g += ell(p[0], p[1], rx + 6, ry + 5, "#bab4a7", 0) + ell(p[0], p[1], rx, ry, "#2f2c29", 1.8) + ell(p[0], p[1] - 1, rx - 5, ry - 4, on ? "url(#gsBulb)" : "#8f9698", 1);
    for (var i = 0; i < 8; i++) { var a = i * .785 + .3; g += ell(p[0] + Math.cos(a) * rx * .62, p[1] + Math.sin(a) * ry * .62, rx * .17, ry * .19, "#fff", 0, ' stroke="#a49c8c" stroke-width="1.1" opacity=".85"'); }
    g += on ? ell(p[0], p[1] - 6, rx * .4, ry * .5, "#fff", 0, ' filter="url(#gsB4)"') : ""; });
  g += ell(10, 14, 112, 62, "#e9e6dd", 2) + ell(10, 14, 112, 62, "url(#gss)") + ell(10, 14, 92, 49, "none", 0, ' stroke="#b9b2a4" stroke-width="1.6"') + ell(10, 36, 34, 20, "#b1aa9d", 2);
  g += solid([[-10, 36], [30, 36], [27, 128], [10, 134], [-7, 128]], "#f1efe8", 2.2) + ell(10, 130, 17, 6, "#bdb6a7", 1.4) + line([[-1, 50], [2, 118]], "#fff", 4, ' opacity=".7"');
  [[-345, -12], [350, 0]].forEach(function (p) { g += solid([[p[0] - 28, p[1] - 28], [p[0] + 26, p[1] - 30], [p[0] + 32, p[1] + 26], [p[0] - 22, p[1] + 30]], "#a9a497", 2.2); });
  return place(x, y, s, g); }

// ════ tiles: rows of square tiles with grout, each tile its own small difference and its own shine (after the photo of a tiled 1950s theatre and a museum's old theatre)
function tiles(x, y, w, h, t, cols, grout, seed) { var g = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + grout + '"/>', i, j, n = 0;
  for (j = 0; j * t < h; j++) for (i = 0; i * t < w; i++) { n++; var q = rnd(n + (seed || 0)); g += '<rect x="' + f(x + i * t + 1.2) + '" y="' + f(y + j * t + 1.2) + '" width="' + (t - 2.4) + '" height="' + (t - 2.4) + '" rx="1.6" fill="' + cols[Math.floor(q * cols.length)] + '"/><path d="M' + f(x + i * t + 4) + ' ' + f(y + j * t + 5) + ' h' + f(t * (.3 + q * .4)) + '" stroke="#fff" stroke-width="1.6" opacity=".45" stroke-linecap="round"/>'; }
  return g; }
// a heart monitor on its arm: a bezel, a green trace that runs, numbers, buttons
function monitor(x, y, s) { var t = now(), g = rr(-4, 0, 158, 114, 8, "#d9dedb", 2.2) + rr(-4, 0, 158, 114, 8, "url(#gss)") + rr(8, 9, 118, 92, 4, "#0f1f1c", 1.8), d = "M12 44", k;
  for (k = 0; k < 57; k++) { d += " l2 " + f([0, 0, -3, -2, 3, 2, 0, 4, -26, 40, -20, 2, 0, -4, -5, 3, 4, 2, 0][k % 19] || 0); }
  g += '<path d="' + d.replace("M12 44", "M12 56") + '" stroke="#5ef0a0" stroke-width="2.2" fill="none" stroke-linejoin="round" transform="translate(0 18) scale(1 .6)"/><path d="M12 80 q8 -16 16 0 t16 0 t16 0 t16 0 t16 0 t16 0" stroke="#6fc7f0" stroke-width="2" fill="none"/>' + '<text x="112" y="30" text-anchor="end" style="font:800 17px \'Noto Sans\';fill:#5ef0a0">72</text>';
  for (k = 0; k < 4; k++) g += rr(133, 14 + k * 21, 14, 13, 3, ["#8fb7a8", "#d8b04a", "#8fa6b7", "#c46a5a"][k], 1.2);
  return place(x, y, s, tube([[75, 112], [75, 330]], "#c9d0ce", 9) + g + line([[14, 14], [60, 14]], "#fff", 2, ' opacity=".35"')); }
// a drip stand: the hooked pole, a bag with its level and scale, the chamber and the line
function drip(x, y, s) { var g = tube([[0, 0], [0, 420]], "#c9d0ce", 6) + tube([[-34, 6], [-30, -6], [0, -4], [30, -6], [34, 6]], "#c9d0ce", 4);
  g += solid([[-56, 14], [-16, 14], [-14, 30], [-15, 104], [-24, 118], [-48, 118], [-57, 104], [-58, 30]], "#e8f1ef", 1.8) + clipTo([[-56, 14], [-16, 14], [-14, 30], [-15, 104], [-24, 118], [-48, 118], [-57, 104], [-58, 30]], '<rect x="-60" y="44" width="50" height="80" fill="#bfe0e6" opacity=".9"/>' + [52, 64, 76, 88].map(function (q) { return '<path d="M-54 ' + q + ' h12" stroke="#4a6f8a" stroke-width="1.6"/>'; }).join("")) + rr(-40, 118, 9, 20, 4, "#dfeef0", 1.4) + line([[-36, 138], [-32, 220], [-14, 280], [-26, 380]], "#9fc4cc", 2.4);
  return place(x, y, s, g); }

// ════ the theatre behind the surgeon (after the photo of a surgeon in a green theatre): ceiling with its light panel, walls, a door with its window, a tiled band, floor. Panel 640 × 786
function theatre(o) { o = o || {}; var W = o.wall || ["#cfe3d6", "#c6ddcf"], T = o.tile || ["#8fc4ae", "#86bca6", "#99ccb7"], g = "";
  g += '<rect width="640" height="786" fill="' + W[0] + '"/>' + poly([[0, 0], [640, 0], [470, 110], [150, 110]], o.ceil || "#4f9d8c") + poly([[0, 0], [150, 110], [150, 560], [0, 786]], W[1]) + poly([[640, 0], [470, 110], [470, 560], [640, 786]], "#b9d3c4") + poly([[0, 786], [150, 560], [470, 560], [640, 786]], o.floor || "#a9c5bb");
  g += tiles(150, 330, 320, 230, 32, T, "#e6f0e9", 3);
  // tiled bands on the slanting side walls
  for (var i = 0; i <= 5; i++) { var u = i / 5; g += '<path d="M150 ' + f(330 + u * 230) + ' L0 ' + f(392 + u * 394) + ' M470 ' + f(330 + u * 230) + ' L640 ' + f(392 + u * 394) + '" stroke="#86bca6" stroke-width="2"/>'; }
  g += '<path d="M150 330 L0 392 V786 L150 560 Z M470 330 L640 392 V786 L470 560 Z" fill="' + T[0] + '" opacity=".45"/>';
  g += poly([[230, 28], [410, 28], [386, 82], [252, 82]], "#ffffff", 1.6) + poly([[230, 28], [410, 28], [386, 82], [252, 82]], "#fff", 0, ' filter="url(#gsB12)" opacity=".8"');
  // the door
  g += poly([[22, 236], [112, 262], [112, 612], [22, 744]], "#7fb39c", 2) + poly([[52, 300], [86, 306], [86, 420], [52, 430]], "#2c4b43", 2) + poly([[56, 306], [70, 308], [60, 420], [56, 422]], "#9fd0c0", 0, ' opacity=".5"') + rr(96, 470, 7, 34, 3, "#e8ecec", 1.4);
  g += line([[0, 0], [150, 110], [150, 560], [0, 786]], INK, 1.6, ' opacity=".55"').replace(/ C[^"]*/, " L150 110 L150 560 L0 786") + '<path d="M640 0 L470 110 V560 L640 786 M150 110 H470 M150 560 H470" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".55"/>';
  g += monitor(486, 330, .92) + drip(196, 210, .82);
  return g + '<rect width="640" height="786" fill="#eaf4ee" opacity="' + (o.mist == null ? .28 : o.mist) + '"/><rect width="640" height="786" fill="url(#gsVig)"/>'; }

// ════ the ghost: our own shape (the one of the approved test); col, eyes; a soft double edge when it is an afterimage
var GD = "M540 560C690 560 760 720 772 920C782 1080 784 1230 792 1330C760 1362 728 1330 700 1340C668 1352 650 1378 612 1364C580 1352 566 1330 536 1340C500 1352 480 1382 440 1366C408 1352 392 1326 356 1340C330 1350 306 1352 288 1330C296 1230 298 1080 308 920C320 720 390 560 540 560Z";
function ghost(x, y, s, o) { o = o || {}; var t = now(), col = o.col || CYAN, g = "";
  if (o.after) g += '<path d="' + GD + '" fill="' + col + '" filter="url(#gsB26)" opacity=".75"/><path d="' + GD + '" fill="' + col + '" opacity=".72" filter="url(#gsB4)"/><path d="' + GD + '" fill="url(#gsv)" opacity=".6"/>';
  else g += '<path d="' + GD + '" fill="' + col + '"/>';
  g += ell(468, 760, 34, 48, o.eye || (o.after ? "#0f4d45" : "#000")) + ell(612, 760, 34, 48, o.eye || (o.after ? "#0f4d45" : "#000"));
  if (o.after) g += ell(458, 742, 9, 13, "#dff7f2") + ell(602, 742, 9, 13, "#dff7f2") + '<path d="M500 850 q40 34 80 0" stroke="#0f4d45" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M372 760 C388 660 440 606 500 596" stroke="#fff" stroke-width="22" fill="none" opacity=".45" stroke-linecap="round" filter="url(#gsB4)"/>';
  return G("translate(" + f(x) + " " + f(y + (o.still ? 0 : 7 * Math.sin(t * 1.6 + x))) + ") rotate(" + (o.rot || 0) + ") scale(" + s + ") translate(-540 -950)", g, o.op); }

// ════ the eye cut open from the side (after a labelled anatomy plate, in its pixels, centre 380,424): sclera, choroid and retina stepped at a cut, the clear front
// chamber, iris, lens on its fibres, the vitreous, the vessels and the optic nerve. o.light: rays going in; o.red: a red picture on the retina
function eyeCut(x, y, s, o) { o = o || {}; var g = "", i, SC = [[290, 366], [303, 343], [328, 320], [362, 305], [400, 303], [436, 314], [466, 340], [485, 374], [493, 408], [510, 424], [540, 424], [566, 432], [588, 448], [583, 498], [560, 484], [532, 468], [504, 462], [492, 470], [482, 498], [458, 526], [418, 545], [376, 546], [336, 530], [306, 502], [286, 482]];
  var CHO = [[296, 372], [310, 350], [333, 329], [364, 314], [400, 312], [432, 323], [459, 347], [476, 378], [483, 410], [500, 432], [540, 434], [576, 452], [575, 482], [540, 460], [500, 453], [483, 462], [474, 492], [452, 517], [416, 535], [376, 536], [341, 522], [312, 496], [293, 476]];
  var RET = [[322, 352], [340, 337], [366, 322], [400, 320], [428, 331], [452, 353], [468, 382], [474, 412], [478, 432], [476, 456], [466, 486], [446, 509], [414, 526], [377, 528], [345, 515], [322, 496]];
  var VIT = [[318, 372], [342, 348], [368, 332], [399, 329], [424, 340], [445, 360], [459, 386], [465, 414], [467, 436], [466, 455], [458, 481], [440, 502], [412, 517], [378, 519], [348, 506], [320, 480], [332, 456], [335, 426], [331, 394]];
  g += ell(392, 566, 120, 12, INK, 0, ' opacity=".18" filter="url(#gsB4)"');
  g += solid(SC, "#f0e2c4", 2) + shape(CHO, "#c9505a", 1.1) + shape(RET, "#efb25c", 1.1) + shape(VIT, "url(#gsVit)", 1.2);
  for (i = 0; i < 46; i++) { var a = -1.9 + i / 45 * 3.8, r1 = 108, X = 379 + Math.cos(a) * 99, Y = 424 + Math.sin(a) * 104; if (Math.abs(a) < .22) continue; g += '<path d="M' + f(X) + ' ' + f(Y) + ' l' + f(Math.cos(a) * 5.5) + ' ' + f(Math.sin(a) * 5.5) + '" stroke="#a96f22" stroke-width=".8" opacity=".7"/>'; }
  // vessels fan out from the nerve head, seen on the retina's wall
  [[[470, 434], [448, 420], [428, 396], [404, 372], [384, 348]], [[446, 418], [424, 414], [398, 402], [376, 384]], [[470, 444], [450, 462], [430, 486], [404, 504]], [[448, 464], [420, 466], [392, 476], [372, 494]]].forEach(function (p, n) { g += line(p, n % 2 ? "#7f3f7a" : "#a81f26", 1.8 - n * .15, ' opacity=".85"') + line([p[2], [p[2][0] - 16, p[2][1] + (n < 2 ? 8 : -9)], [p[2][0] - 32, p[2][1] + (n < 2 ? 4 : -4)]], n % 2 ? "#7f3f7a" : "#a81f26", .9, ' opacity=".7"'); });
  g += line([[480, 436], [520, 438], [556, 450], [582, 468]], "#a81f26", 2.2) + line([[480, 442], [520, 446], [554, 459], [580, 476]], "#4a6f8a", 2) + [[508, 429], [506, 458], [512, 450]].map(function (p) { return line([p, [p[0] + 36, p[1] + 4], [p[0] + 68, p[1] + 22]], "#b98a4a", 1); }).join("");
  // ciliary body, iris, zonules
  [[1, 0], [-1, 848]].forEach(function (q) { var S = function (p) { return [p[0], q[1] + q[0] * p[1]]; };
    g += solid([[293, 372], [309, 352], [326, 350], [328, 368], [316, 384], [304, 388]].map(S), "#d98a7c", 1.4);
    for (i = 0; i < 5; i++) g += line([[306 + i * 5, 386 - i * 5], [305 + i * 4, 394 + i * 1.5]].map(S), "#8a4a40", 1); for (i = 0; i < 4; i++) g += line([[314 + i * 4, 378 - i * 3], [309 + i * 3, 392 + i]].map(S), "#dfe8ea", 1);
    g += solid([[292, 378], [299, 380], [302, 396], [300, 411], [295, 412], [293, 396]].map(S), "#7a5330", 1.3) + line([[295, 384], [298, 406]].map(S), "#c08a4e", 1.2); });
  // the clear window in front, its water, the lens
  g += '<path d="M290 366 C262 380 250 402 250 424 C250 446 262 468 287 482 C294 460 298 444 298 424 C298 404 295 386 290 366 Z" fill="#cfe6ee" opacity=".72" stroke="' + INK + '" stroke-width="1.8"/><path d="M285 377 C266 390 258 406 258 424 C258 442 266 458 283 471" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/><path d="M268 398 C263 408 262 416 262 424" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>';
  g += ell(314, 424, 16, 35, "url(#gsLens)", 1.8) + '<path d="M307 400 C303 412 303 424 305 436" stroke="#fff" stroke-width="3" fill="none" opacity=".9" stroke-linecap="round"/><path d="M314 394 V454" stroke="#7f9fb0" stroke-width=".8" opacity=".7"/>';
  if (o.light) { var t = now(); g += poly([[140, 380], [252, 408], [314, 398], [467, 438], [314, 450], [252, 440], [140, 468]], "#ff5a4a", 0, ' opacity=".26"') + '<path d="M140 380 L252 406 L314 398 L467 438 M140 468 L252 442 L314 450 L467 438" stroke="#d81f26" stroke-width="2.2" fill="none" stroke-dasharray="9 6" stroke-dashoffset="' + f(-t * 40) + '"/>'; }
  return place(x, y, s, G("translate(-390 -424)", g)); }

// ════ a cone cell (after the retina plate): the tapering outer part packed with discs of pigment, the thin neck, the swollen inner part with its mitochondria, the
// body with its nucleus, the fibre and the foot. Local: tip at (0,0), 420 tall. o.tired 0..1: the pigment fades, the tip droops and few signals run down
function cone(x, y, s, col, o) { o = o || {}; var T = o.tired || 0, t = now(), g = "", i, bend = function (h) { var u = clamp((170 - h) / 170); return T * 46 * u * u; }, drop = T * 16, C2 = { red: ["#d8322f", "#8d1518", "#f58d7f"], green: ["#3f9f48", "#1f5f2b", "#a4dba0"], blue: ["#3f6fc4", "#1f3d80", "#a5c2f0"] }[col];
  var fade = function (c, k) { var p = function (h, j) { return parseInt(h.substr(1 + j * 2, 2), 16); }, r = "#"; for (var j = 0; j < 3; j++) r += ("0" + Math.round(lerp(p(c, j), [206, 192, 182][j], k)).toString(16)).slice(-2); return r; }, A = fade(C2[0], T * .72), D = fade(C2[1], T * .5), L = fade(C2[2], T * .5);
  // the body first
  g += solid([[-9, 176], [9, 176], [22, 196], [26, 222], [20, 250], [12, 262], [-12, 262], [-20, 250], [-26, 222], [-22, 196]], "#f0cfc0", 2);
  for (i = 0; i < 9; i++) { var mx = -14 + rnd(i + 3) * 28, my = 196 + i * 6; g += '<g transform="rotate(' + f(70 + rnd(i) * 40) + ' ' + f(mx) + ' ' + f(my) + ')">' + ell(mx, my, 7.5, 3.2, "#c98a72", 1) + '<path d="M' + f(mx - 5) + ' ' + f(my) + ' l2.5 -2 l2.5 4 l2.5 -4 l2 2" stroke="#7a4030" stroke-width=".9" fill="none"/></g>'; }
  g += solid([[-11, 258], [11, 258], [25, 282], [25, 306], [12, 326], [-12, 326], [-25, 306], [-25, 282]], "#f3d8ca", 2) + ell(0, 294, 15, 17, "#8a6a9c", 1.4) + ell(0, 294, 15, 17, "url(#gsv)") + ell(4, 290, 4.5, 4.5, "#4c3560");
  g += solid([[-6, 322], [6, 322], [5, 360], [5, 392], [22, 408], [24, 420], [-24, 420], [-22, 408], [-5, 392], [-5, 360]], "#f0cfc0", 2);
  g += rr(-5, 166, 10, 14, 3, "#e6bba9", 1.4);
  // the outer part: discs stacked in a cone, bending when tired
  var Lp = [], Rp = []; for (i = 0; i <= 10; i++) { var h = 168 - i * 16.2, w = 24 * Math.pow(i === 10 ? .32 : 1 - i * .062, 1), b = bend(h), yy = h + drop * clamp((168 - h) / 168); Lp.push([b - w, yy]); Rp.unshift([b + w, yy]); }
  var OUT = Lp.concat(Rp); g += solid(OUT, A, 2.2); var ds = ""; for (i = 0; i < 27; i++) { var h2 = 163 - i * 6, b2 = bend(h2), y2 = h2 + drop * clamp((168 - h2) / 168); ds += '<path d="M' + f(b2 - 30) + ' ' + f(y2) + ' Q' + f(b2) + ' ' + f(y2 + 7) + ' ' + f(b2 + 30) + ' ' + f(y2) + '" stroke="' + (i % 2 ? D : L) + '" stroke-width="' + (i % 2 ? 1.8 : 1.3) + '" fill="none" opacity=".85"/>'; } g += clipTo(OUT, ds) + '<path d="' + CR(OUT, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>' + line(Lp.slice(1, 9).map(function (p) { return [p[0] + 8, p[1]]; }), "#fff", 4, ' opacity="' + f(.5 - T * .3) + '"');
  // signals: sparks running from the foot down
  var n = T > .5 ? 1 : 4; for (i = 0; i < n; i++) { var k = ((t * (T > .5 ? .5 : 1.4) + i / n) % 1), py = 432 + k * 74, op = (1 - k) * (T > .5 ? .5 : 1); g += '<path d="M0 ' + f(py - 14) + ' L-9 ' + f(py + 2) + ' L-1 ' + f(py + 2) + ' L-4 ' + f(py + 16) + ' L10 ' + f(py - 3) + ' L2 ' + f(py - 3) + ' L6 ' + f(py - 14) + ' Z" fill="' + (T > .5 ? "#d9c9a8" : "#ffc83a") + '" stroke="' + INK + '" stroke-width="1.4" opacity="' + f(Math.max(.15, op)) + '"/>'; }
  return place(x, y, s, g); }

// ════ a big party loudspeaker on its stand (after a photo, in its pixels, box 50..296 × 40..400)
function speaker(x, y, s, o) { o = o || {}; var t = now(), th = o.loud ? 1 + .018 * Math.sin(t * 24) : 1, g = "";
  g += ell(172, 726, 150, 16, INK, 0, ' opacity=".22" filter="url(#gsB4)"') + tube([[172, 400], [172, 690]], "#2b2b2e", 20, "#8a8a90") + solid([[150, 398], [186, 398], [186, 428], [156, 428]], "#222225", 2);
  g += tube([[158, 590], [110, 660], [44, 722]], "#2b2b2e", 13, "#8a8a90") + tube([[186, 590], [234, 660], [300, 722]], "#2b2b2e", 13, "#8a8a90") + tube([[168, 676], [118, 652]], "#3a3a3e", 7) + tube([[176, 676], [226, 652]], "#3a3a3e", 7) + rr(34, 716, 22, 12, 5, "#111113", 2) + rr(290, 716, 22, 12, 5, "#111113", 2) + rr(152, 572, 40, 34, 5, "#222225", 2.2) + rr(158, 664, 28, 24, 4, "#222225", 2) + solid([[134, 536], [152, 542], [152, 556], [134, 560], [126, 548]], "#1d1d1f", 2) + rr(154, 532, 36, 30, 4, "#222225", 2);
  g += rr(49, 41, 246, 359, 10, "#29292c", 2.6) + rr(49, 41, 246, 359, 10, "url(#gsv)", 0, ' opacity=".6"');
  g += solid([[78, 62], [96, 54], [116, 62], [122, 82], [122, 142], [114, 160], [94, 166], [74, 158], [66, 140], [66, 82]], "#0b0b0c", 2) + solid([[230, 62], [250, 54], [268, 62], [276, 82], [276, 142], [268, 158], [250, 166], [230, 160], [222, 142], [222, 82]], "#0b0b0c", 2);
  g += rr(120, 62, 98, 92, 4, "#3a3a3e", 2.2) + poly([[132, 70], [206, 70], [192, 86], [146, 86]], "#1a1a1c") + poly([[132, 144], [206, 144], [192, 128], [146, 128]], "#55555a") + poly([[132, 70], [146, 86], [146, 128], [132, 144]], "#6d6d73") + poly([[206, 70], [192, 86], [192, 128], [206, 144]], "#26262a") + rr(146, 86, 46, 42, 1, "#050505", 1.2);
  g += ell(172, 276, 114, 114, "#111113", 2.4) + ell(172, 276, 106 * th, 106 * th, "url(#gsMesh)", 2) + ell(172, 276, 106 * th, 106 * th, "url(#gsv)", 0, ' opacity=".55"') + ell(172, 276, 44 * th, 44 * th, "#000", 0, ' opacity=".28"');
  [[103, 206], [241, 206], [103, 346], [241, 346]].forEach(function (p) { g += ell(p[0], p[1], 8, 8, "#77777d", 1.4) + '<path d="M' + (p[0] - 4) + ' ' + p[1] + ' h8 M' + p[0] + ' ' + (p[1] - 4) + ' v8" stroke="#1a1a1c" stroke-width="2"/>'; });
  g += line([[60, 52], [60, 380]], "#fff", 3, ' opacity=".22"') + line([[62, 50], [280, 49]], "#fff", 2.6, ' opacity=".3"');
  return place(x, y, s, G("translate(-172 -276)", g)); }
// sound waves from a point: k = strength (thick and near, or faint)
function waves(x, y, k, dir, n) { var g = "", t = now(); for (var i = 0; i < (n || 4); i++) { var r = 34 + i * 34 + (t * 30) % 34, a = .62; g += '<path d="M' + f(x + dir * Math.cos(a) * r) + ' ' + f(y - Math.sin(a) * r) + ' A' + f(r) + ' ' + f(r) + ' 0 0 ' + (dir > 0 ? 1 : 0) + ' ' + f(x + dir * Math.cos(a) * r) + ' ' + f(y + Math.sin(a) * r) + '" stroke="' + (k > .5 ? "#bd552f" : "#8a8378") + '" stroke-width="' + f(2 + k * 9) + '" fill="none" stroke-linecap="round" opacity="' + f((1 - i * .16) * (.35 + k * .6)) + '"/>'; } return g; }

// ════ a man's ear, side of the head (after a macro photo, in its pixels): the rolled rim, the fold inside with its two legs, the bowl, the little flap in front, the notch, the lobe, short hair behind
function ear(x, y, s) { var g = "", i, E = [[146, 163], [172, 168], [194, 180], [205, 196], [208, 220], [210, 246], [214, 262], [214, 284], [216, 304], [226, 322], [236, 348], [243, 368], [240, 384], [226, 392], [204, 386], [180, 372], [156, 354], [136, 336], [118, 312], [104, 286], [92, 262], [84, 236], [82, 210], [88, 188], [102, 172], [122, 164]];
  g += '<path d="' + CR([[-40, 120], [60, 70], [220, 60], [350, 110], [370, 260], [350, 420], [240, 470], [80, 450], [-30, 340]], true) + '" fill="#e9b596"/>';
  g += '<path d="' + CR([[-60, 40], [120, 20], [380, 30], [380, 130], [300, 150], [230, 150], [200, 168], [150, 156], [104, 160], [80, 190], [72, 240], [66, 300], [40, 360], [-60, 400]], true) + '" fill="#3d2a1e" opacity=".8" filter="url(#gsB4)"/>';
  for (i = 0; i < 1500; i++) { var u = rnd(i * 3.3), v = rnd(i * 5.9), hx = -40 + u * 420, hy = 30 + v * 360, lim = hx < 72 ? 370 - Math.max(0, hx) * .9 : hx < 100 ? 240 : hx < 215 ? 166 : 160 - (hx - 215) * .1; if (hy > lim - rnd(i * 2) * 16) continue; if (hx > 78 && hy > 158) continue; var an = hx < 80 ? 1.75 : 1.2 + (hx - 80) / 420, Lh = 15 + rnd(i) * 9; g += '<path d="M' + f(hx) + ' ' + f(hy) + ' q' + f(Math.cos(an) * Lh * .5 + 2) + ' ' + f(Math.sin(an) * Lh * .5) + ' ' + f(Math.cos(an) * Lh) + ' ' + f(Math.sin(an) * Lh) + '" stroke="' + ["#2a1c14", "#3d2a1e", "#6b5040", "#8b6f5a"][i % 4] + '" stroke-width="' + f(1 + rnd(i * 2) * .9) + '" fill="none" stroke-linecap="round"/>'; }
  var BK = E.slice(1, 3).reverse().concat([E[0]], E.slice(6).reverse());   // the free edge: over the top, down the back, round the lobe (in front the ear runs into the cheek with no line)
  g += '<path d="' + CR(E.map(function (p) { return [p[0] - 7, p[1] + 8]; }), true) + '" fill="#7a4a34" opacity=".45" filter="url(#gsB4)"/>' + clipTo(E, '<rect x="60" y="140" width="200" height="280" fill="#f0bfa2"/>' + '<path d="' + CR(BK, false) + '" stroke="#a8664a" stroke-width="22" fill="none" opacity=".5" filter="url(#gsB4)"/>') + line([[194, 180], [172, 168], [146, 163], [122, 164], [102, 172], [88, 188], [82, 210], [84, 236], [92, 262], [104, 286], [118, 312], [136, 336], [156, 354], [180, 372], [204, 386], [226, 392], [240, 384], [243, 368], [237, 352]], INK, 2.4);
  // the hollow under the rim, the inner fold, the bowl, the canal
  g += '<path d="' + CR([[104, 204], [116, 194], [138, 188], [160, 190], [180, 200], [190, 216], [188, 226], [170, 234], [152, 246], [140, 264], [140, 284], [150, 304], [170, 316], [150, 322], [130, 306], [116, 284], [104, 256], [100, 228]], true) + '" fill="#d98f74"/><path d="' + CR([[104, 204], [116, 194], [138, 188], [160, 190], [180, 200], [190, 216]], false) + '" stroke="#8a4a36" stroke-width="3" fill="none" stroke-linecap="round"/>';
  g += solid([[122, 226], [132, 210], [148, 206], [166, 212], [180, 224], [166, 236], [150, 244], [138, 260], [134, 282], [140, 300], [152, 312], [136, 308], [122, 286], [116, 258]], "#f3c7ac", 1.4) + '<path d="' + CR([[150, 210], [164, 206], [178, 212], [186, 222]], false) + '" stroke="#c06a55" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round" filter="url(#gsB4)"/>';
  g += '<path d="' + CR([[192, 232], [176, 236], [158, 246], [146, 264], [144, 284], [156, 300], [176, 304], [192, 312], [206, 318], [216, 314], [212, 298], [206, 280], [208, 262], [196, 262], [186, 268], [192, 250]], true) + '" fill="#c9775f" stroke="#6b3424" stroke-width="1.6"/><path d="' + CR([[150, 270], [152, 288], [164, 298], [182, 302]], false) + '" stroke="#f6d3bd" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round" filter="url(#gsB4)"/>';
  g += '<path d="' + CR([[194, 284], [207, 268], [212, 282], [214, 296], [224, 306], [225, 318], [214, 322], [202, 312]], true) + '" fill="#4a1f15"/><path d="' + CR([[208, 250], [222, 256], [232, 276], [232, 298], [222, 306], [213, 298], [211, 280], [207, 266]], true) + '" fill="#f0bfa2"/>' + line([[205, 248], [208, 264], [211, 280], [213, 297], [222, 306]], INK, 1.8) + '<path d="' + CR([[218, 266], [223, 280], [222, 294]], false) + '" stroke="#fff" stroke-width="5" fill="none" opacity=".35" stroke-linecap="round" filter="url(#gsB4)"/>';
  g += line([[96, 250], [108, 282], [126, 310], [148, 330], [170, 346]], "#c98268", 2.2, ' opacity=".8"') + line([[92, 206], [96, 188], [112, 176], [136, 170]], "#fff", 5, ' opacity=".4"') + ell(222, 370, 14, 10, "#fff", 0, ' opacity=".28" filter="url(#gsB4)"');
  return place(x, y, s, G("translate(-160 -276)", g)); }

// ════ the table-top steam steriliser, door open (after two photos, in their pixels 626 × 433): white shell, the steel ring, the dark chamber, the wire rack with two
// trays, the round pressed door on its hinges, and a pack of folded green gowns on each tray; steam out of it. o.steam 0..1
function autoclave(x, y, s, o) { o = o || {}; var g = "", i, t = now();
  g += rr(-30, -28, 680, 486, 44, "#ecebee", 2.8) + rr(-30, -28, 680, 486, 44, "url(#gss)") + rr(-14, -14, 648, 458, 34, "none", 0, ' stroke="#fff" stroke-width="4" opacity=".8"') + rr(60, 452, 70, 22, 6, "#4b4640", 2) + rr(500, 452, 70, 22, 6, "#4b4640", 2);
  // the control panel above
  g += rr(300, -96, 300, 74, 12, "#dfe0e4", 2.4) + rr(322, -82, 112, 46, 5, "#16302b", 2) + '<text x="378" y="-50" text-anchor="middle" style="font:800 30px \'Noto Sans\';fill:#6ff0b0">134°</text>' + [462, 502, 542, 578].map(function (X, n) { return ell(X, -60, 12, 12, ["#4f9f6a", "#d8b04a", "#c44a3c", "#8a94a0"][n], 1.6) + ell(X - 3, -64, 3.4, 3.4, "#fff", 0, ' opacity=".7"'); }).join("");
  g += ell(372, 200, 176, 180, "url(#gsSteel)", 2.6) + ell(372, 202, 158, 160, "#6e675c", 1.6) + ell(372, 204, 150, 152, "url(#gsCham)", 1.4) + ell(338, 172, 52, 44, "#8d7f6b", 1.4) + ell(338, 200, 7, 5, "#14110f");
  g += line([[262, 90], [236, 130], [226, 190], [232, 260]], "#fff", 4, ' opacity=".25"');
  // folded packs
  function pack(px, py, w, h, c, d) { var q = ""; for (var j = 0; j < 4; j++) q += solid([[px, py - j * h], [px + 6, py - (j + 1) * h + 2], [px + w - 6, py - (j + 1) * h + 1], [px + w, py - j * h - 2], [px + w - 3, py - j * h], [px + 3, py - j * h + 1]], j % 2 ? c : d, 1.6) + line([[px + 8, py - j * h - h * .45], [px + w * .5, py - j * h - h * .55], [px + w - 8, py - j * h - h * .45]], INK, .8, ' opacity=".35"'); return q; }
  g += pack(276, 118, 96, 11, GREEN, "#358773") + pack(380, 118, 92, 11, "#f1efe8", "#dcd8cc");
  g += solid([[246, 114], [248, 138], [262, 144], [480, 142], [496, 134], [498, 112]], "#e9e7e2", 2.2) + line([[252, 120], [494, 118]], "#fff", 2.6);
  g += pack(288, 238, 170, 13, "#f1efe8", GREEN) + solid([[262, 212], [462, 212], [488, 250], [484, 268], [468, 274], [262, 274], [246, 266], [244, 250]], "#d8d5cd", 2.2) + poly([[268, 218], [458, 218], [478, 246], [254, 246]], "#b9b5aa", 1.2);
  for (i = 0; i < 60; i++) { var u = i % 15, v = Math.floor(i / 15); g += ell(272 + u * 13 + (v - 1) * -1.5 * (u - 7) * -.25, 223 + v * 6.4, 2, 1.3, "#6e685d"); }
  g += pack(292, 243, 166, 12, "#f1efe8", GREEN) + solid([[244, 248], [488, 248], [486, 268], [470, 275], [262, 275], [247, 267]], "#efede8", 2.2);
  // the wire rack
  [[[232, 106], [262, 70], [480, 70], [512, 106], [508, 306], [470, 344], [268, 344], [238, 306]], [[262, 90], [262, 330]], [[480, 90], [480, 330]]].forEach(function (p, n) { g += '<path d="M' + p.map(function (q) { return q.join(" "); }).join(" L") + (n ? "" : " Z") + '" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M' + p.map(function (q) { return q.join(" "); }).join(" L") + (n ? "" : " Z") + '" stroke="#dcdad4" stroke-width="4" fill="none" stroke-linejoin="round"/>'; });
  g += ell(574, 206, 26, 25, "#d6d5da", 2) + ell(574, 208, 16, 15, "#1d1b1b", 1.4);
  [[186, 20], [200, 348]].forEach(function (p) { g += solid([[p[0], p[1]], [p[0] + 40, p[1] + 4], [p[0] + 38, p[1] + 36], [p[0] + 4, p[1] + 34]], "url(#gsSteel)", 2); });
  // the round door, swung open to the left: pressed ribs like petals
  g += ell(56, 214, 146, 222, "#e4e3e6", 2.6) + ell(62, 214, 128, 204, "url(#gsSteel)", 2) + ell(60, 214, 112, 184, "#8f8a80", 1.4) + ell(60, 214, 112, 184, "url(#gsv)");
  for (i = 0; i < 14; i++) { var a = i / 14 * 6.2832 + .1; g += '<g transform="translate(60 214) scale(.61 1) rotate(' + f(a * 57.3) + ')"><path d="M34 0 C70 -20 140 -26 168 -14 C176 -4 176 6 168 14 C140 24 70 18 34 0 Z" fill="#d9d6ce" stroke="' + INK + '" stroke-width="1.6"/><path d="M44 -2 C80 -14 130 -18 160 -9" stroke="#fff" stroke-width="5" fill="none" opacity=".9" stroke-linecap="round"/><path d="M50 5 C90 14 130 16 160 10" stroke="#6f695e" stroke-width="3" fill="none" opacity=".7"/></g>'; }
  g += ell(60, 214, 18, 28, "#4b4640", 1.6) + ell(56, 206, 7, 11, "#c9c5bb");
  if (o.steam) g += smoke([[300, 90], [360, 70], [430, 80], [270, 150]], 330, { n: 12, drift: -30, op: .62 * o.steam });
  return place(x, y, s, G("translate(-310 -190)", g)); }
// steam / smoke: soft white threads that bend as they rise
function smoke(src, H, o) { o = o || {}; var t = now(), out = "", n = o.n || 7;
  for (var i = 0; i < n; i++) { var p = src[i % src.length], ph = t * (.8 + rnd(i) * .5) + i * 1.7, h = H * (.6 + rnd(i * 3) * .5), dx = o.drift || 40, pts = [];
    for (var k = 0; k <= 8; k++) { var u = k / 8; pts.push([p[0] + Math.sin(u * 5 + ph) * (10 + u * 34) + u * dx, p[1] - u * h]); }
    out += '<path d="' + CR(pts, false) + '" stroke="#fff" stroke-width="' + f(18 + rnd(i) * 18) + '" fill="none" stroke-linecap="round" opacity="' + f((o.op || .55) * (.6 + rnd(i * 7) * .4)) + '" filter="url(#gsB12)"/><path d="' + CR(pts, false) + '" stroke="#f3f1ec" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6" filter="url(#gsB4)"/>'; }
  return out; }

// ════ the spinach leaf (traced from a photo: the blade, then the stalk by eye off the grid)
function leaf(x, y, s, rot) { var B = [[300, 88], [281, 93], [264, 101], [249, 113], [235, 127], [222, 142], [212, 159], [204, 176], [197, 194], [192, 212], [187, 231], [183, 250], [180, 269], [179, 289], [180, 309], [183, 329], [186, 348], [192, 366], [200, 383], [207, 400], [217, 417], [232, 426], [250, 430], [270, 426], [288, 432], [298, 446], [306, 452], [318, 452], [324, 438], [336, 426], [356, 422], [380, 424], [398, 420], [410, 408], [420, 392], [430, 372], [437, 348], [441, 320], [443, 292], [442, 262], [438, 225], [433, 207], [427, 189], [419, 171], [409, 157], [399, 140], [387, 125], [373, 111], [357, 99], [340, 92], [320, 88]], g = "", i;
  g += '<path d="' + CR(B.map(function (p) { return [p[0] + 10, p[1] + 14]; }), true) + '" fill="' + INK + '" opacity=".22" filter="url(#gsB4)"/>' + solid(B, "#3f8a34", 2.4);
  var inn = ""; for (i = 0; i < 9; i++) { var y0 = 410 - i * 36, L = 118 - Math.abs(i - 3) * 9; [-1, 1].forEach(function (d) { var p = [[312, y0], [312 + d * L * .4, y0 - 22], [312 + d * L * .75, y0 - 52], [312 + d * L * 1.02, y0 - 92]]; inn += '<path d="' + CR(p.map(function (q) { return [q[0] + 4, q[1] + 12]; }), false) + '" stroke="#235c1f" stroke-width="15" fill="none" opacity=".5" filter="url(#gsB4)"/>' + line(p, "#8fc46a", 2.6) + line([p[1], [p[1][0] + d * 26, p[1][1] - 4], [p[1][0] + d * 44, p[1][1] - 16]], "#8fc46a", 1.3) + line([p[2], [p[2][0] + d * 4, p[2][1] - 26], [p[2][0] - d * 4, p[2][1] - 46]], "#8fc46a", 1.1); }); }
  for (i = 0; i < 26; i++) { var hx = 200 + rnd(i) * 220, hy = 130 + rnd(i * 3) * 270; inn += '<path d="M' + f(hx) + ' ' + f(hy) + ' q8 -10 20 -10" stroke="#d3ecb8" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>'; }
  g += clipTo(B, inn) + solid([[308, 100], [316, 100], [320, 300], [324, 440], [327, 536], [306, 538], [304, 440], [306, 300]], "#a9cf72", 1.6);
  return place(x, y, s, G("rotate(" + (rot || 0) + ") translate(-312 -300)", g)); }

// ════ the paint brush (after a photo, in its pixels): the shaped handle with its hole, the pressed steel band, the bristles, wet green paint on them
function brush(x, y, s, rot, paint) { var g = "", i, H = [[278, 186], [300, 183], [326, 180], [346, 172], [380, 150], [420, 128], [456, 113], [484, 106], [496, 113], [492, 126], [474, 144], [440, 164], [400, 184], [366, 198], [354, 212], [352, 232], [344, 244], [336, 222]];
  g += solid(H, "#c98a4a", 2.4) + line([[360, 176], [410, 150], [470, 124]], "#f0c48c", 5, ' opacity=".8"') + line([[366, 190], [420, 168], [470, 140]], "#8a5626", 2, ' opacity=".6"') + '<g transform="rotate(-24 468 117)">' + ell(468, 117, 7, 4.6, "#3a2413", 1.4) + '</g>';
  var B = [[218, 221], [196, 232], [172, 246], [152, 262], [146, 278], [158, 290], [178, 302], [198, 312], [214, 322], [232, 326], [250, 318], [266, 300], [284, 282], [290, 262], [280, 248], [250, 234]];
  g += solid(B, "#c9a566", 2); var br = ""; for (i = 0; i < 90; i++) { var u = rnd(i * 2.3), ax = 220 + u * 70, ay = 222 + u * 38; br += line([[ax, ay], [ax - 38 - rnd(i) * 18, ay + 28 + rnd(i * 5) * 10], [ax - 78 - rnd(i * 7) * 12, ay + 48 + rnd(i * 3) * 16]], ["#8a6430", "#e6cf9a", "#a77f45"][i % 3], 1.3, ' opacity=".8"'); }
  g += clipTo(B, br); if (paint) { var P = [[204, 230], [176, 244], [150, 264], [142, 280], [156, 296], [172, 306], [192, 318], [210, 332], [222, 326], [236, 332], [252, 318], [264, 300], [246, 292], [232, 276], [220, 262], [214, 246]]; g += solid(P, paint, 2) + line([[170, 262], [160, 276], [178, 292]], "#fff", 5, ' opacity=".5"'); }
  g += solid([[278, 186], [340, 220], [290, 256], [222, 219]], "url(#gsSteel)", 2.2) + solid([[340, 220], [344, 240], [292, 278], [288, 256]], "#e6e8ea", 2) + [[232, 217, 294, 250], [240, 211, 302, 244]].map(function (q) { return line([[q[0], q[1]], [q[2], q[3]]], "#4f5559", 1.6); }).join("") + [0, 1, 2, 3].map(function (n) { return ell(244 + n * 15, 219 + n * 8, 2.6, 2, "#33383b"); }).join("");
  return place(x, y, s, G("rotate(" + (rot || 0) + ") translate(-410 -156)", g)); }   // placed by the middle of the handle

// ════ the old theatre, all white (after a museum's old operating table and lamp, and the tile grid of a tiled theatre): white tiles, the tall window with its glare,
// the enamel lamp on its cord, the folding white table on its pumped foot. o.green 0..1 paints the walls from the left; o.glare
function oldRoom(o) { o = o || {}; var g = "", gr = o.green || 0, X = gr * 640;
  g += tiles(0, 0, 640, 560, 40, ["#fbfaf6", "#f4f2ec", "#ffffff", "#efece4"], "#cfcabd", 5);
  if (gr) g += '<clipPath id="gsGr' + Math.round(gr * 100) + '"><path d="' + CR([[0, -20], [X, -20], [X + 24, 60], [X - 10, 140], [X + 30, 230], [X - 4, 330], [X + 20, 430], [X - 6, 580], [0, 580]], true) + '"/></clipPath><g clip-path="url(#gsGr' + Math.round(gr * 100) + ')">' + tiles(0, 0, 640, 560, 40, ["#5d8a4a", "#557f43", "#66924f", "#5a8548"], "#3c5e30", 9) + '</g>';
  var F = gr ? ["#6f9a5c", "#668f54"] : ["#efece4", "#e2ded2"]; for (var r = 0; r < 5; r++) for (var c = -6; c < 14; c++) { var y0 = 560 + r * r * 9 + r * 12, y1 = 560 + (r + 1) * (r + 1) * 9 + (r + 1) * 12, k0 = 1 + (y0 - 560) / 300, k1 = 1 + (y1 - 560) / 300; g += poly([[320 + (c * 80 - 320) * k0, y0], [320 + (c * 80 - 240) * k0, y0], [320 + (c * 80 - 240) * k1, y1], [320 + (c * 80 - 320) * k1, y1]], F[(r + c + 20) % 2], 0, ' stroke="#bdb7a8" stroke-width="1.2"'); }
  // the window
  if (!o.noWin) { g += rr(40, 70, 190, 330, 4, "#f7f5ef", 2.4) + rr(54, 84, 162, 302, 2, "#eaf6fb", 1.8) + '<path d="M135 84 V386 M54 184 H216 M54 284 H216" stroke="' + INK + '" stroke-width="7"/><path d="M135 84 V386 M54 184 H216 M54 284 H216" stroke="#fbfaf6" stroke-width="4.4"/>' + rr(30, 398, 210, 16, 3, "#fbfaf6", 2); }
  // enamel lamp
  if (!o.noLamp) g += line([[430, -10], [430, 96]], INK, 3) + ell(430, 92, 8, 9, "#8a7a5a", 1.6) + solid([[422, 100], [438, 100], [456, 118], [506, 148], [518, 164], [342, 164], [354, 148], [404, 118]], "#fbfaf6", 2.4) + ell(430, 164, 88, 13, "#d9d4c4", 2) + ell(430, 168, 34, 11, "#fff8dc", 1.4) + ell(430, 200, 170, 120, "url(#gsGlow)", 0, ' opacity="' + (gr > .6 ? .55 : .95) + '"');
  if (o.table !== 0) g += oldTable(o.tx || 410, o.ty || 560, 1.9);
  if (o.glare) g += ell(135, 230, 260, 280, "url(#gsGlow)") + ell(430, 210, 260, 220, "url(#gsGlow)") + [[135, 230], [430, 180]].map(function (p) { return [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * .785 + .2; return poly([[p[0] + Math.cos(a) * 70, p[1] + Math.sin(a) * 70], [p[0] + Math.cos(a - .03) * 330, p[1] + Math.sin(a - .03) * 330], [p[0] + Math.cos(a + .03) * 330, p[1] + Math.sin(a + .03) * 330]], "#fff", 0, ' opacity=".5" filter="url(#gsB4)"'); }).join(""); }).join("");
  return g; }
// the folding operating table (museum photo, px 18..152 × 250..336)
function oldTable(x, y, s) { var g = "";
  g += tube([[100, 278], [104, 316]], "#e9e7e0", 14) + solid([[88, 312], [118, 312], [124, 322], [84, 322]], "#f1efe8", 1.6) + solid([[92, 322], [114, 322], [134, 336], [126, 340], [104, 330], [82, 340], [74, 336]], "#dcd8cc", 1.6);
  g += ell(88, 306, 9, 11, "none", 0, ' stroke="' + INK + '" stroke-width="4"') + ell(88, 306, 9, 11, "none", 0, ' stroke="#dcd8cc" stroke-width="2.2"');
  g += tube([[62, 300], [64, 336], [54, 338]], "#f1efe8", 3) + tube([[28, 300], [24, 314], [68, 314]], "#f1efe8", 2.6) + tube([[140, 264], [150, 298]], "#8f8a80", 2.4) + tube([[146, 262], [132, 296]], "#8f8a80", 2.4) + tube([[124, 278], [148, 290]], "#8f8a80", 2.2);
  g += poly([[104, 252], [153, 251], [117, 276], [64, 273]], "#fdfcf8", 1.6) + poly([[117, 276], [153, 251], [154, 259], [118, 284]], "#c9c3b3", 1.6) + poly([[62, 273], [116, 276], [84, 303], [24, 301]], "#ffffff", 1.6) + poly([[116, 276], [118, 284], [85, 309], [84, 303]], "#c9c3b3", 1.5) + poly([[24, 301], [84, 303], [85, 309], [25, 306]], "#ddd8ca", 1.4) + poly([[104, 252], [153, 251], [135, 263.5], [84, 262.5]], "#e9e4d6", 0, ' opacity=".6"') + line([[74, 273], [90, 278], [106, 275]], "#8f8a80", 2) + line([[34, 299], [58, 280]], "#fff", 2);
  return place(x, y, s, G("translate(-90 -338)", g)); }

// ════ the operating field from above (after a photo of open surgery, kept simple and calm on purpose): green drapes with their folds, the square opening with its clips, the painted skin, the
// opening held by a steel retractor, the red inside in its different reds. o.shades 0..1 (0 = one muddy red, 1 = every red apart)
function field(x, y, s, o) { o = o || {}; var sh = o.shades == null ? 1 : o.shades, g = "", i, mix = function (a, b) { var r = "#"; for (var j = 0; j < 3; j++) r += ("0" + Math.round(lerp(parseInt(a.substr(1 + j * 2, 2), 16), parseInt(b.substr(1 + j * 2, 2), 16), sh)).toString(16)).slice(-2); return r; }, M = "#a32a28";
  if (!o.bare && !o.nodrape) { g += solid([[-300, -230], [0, -246], [300, -230], [320, 0], [300, 230], [0, 248], [-300, 230], [-318, 0]], o.drape || "#3f9a86", 2.6);
    [[-290, -120, -190, -100, -150, -60], [-296, 60, -210, 50, -156, 80], [-120, -232, -110, -180, -128, -146], [110, -234, 130, -190, 120, -150], [292, -90, 210, -84, 160, -50], [296, 100, 220, 96, 160, 110], [-60, 238, -50, 190, -70, 150], [130, 236, 110, 190, 124, 152], [-240, -200, -200, -150, -160, -140], [230, 200, 196, 160, 158, 146]].forEach(function (q) { var p = [[q[0], q[1]], [q[2], q[3]], [q[4], q[5]]]; g += line(p, o.drapeD || GREEND, 9, ' opacity=".35"') + line(p, o.drapeD || GREEND, 2.2) + line(p.map(function (v) { return [v[0] - 4, v[1] - 5]; }), "#fff", 2.4, ' opacity=".3"'); });
    } if (!o.bare) { g += solid([[-150, -140], [0, -146], [150, -140], [156, 0], [150, 142], [0, 146], [-150, 142], [-157, 0]], "#d99a62", 2.4) + ell(0, 0, 150, 138, "#b9713a", 0, ' opacity=".4" filter="url(#gsB12)"'); }
  var W = [[-104, -8], [-84, -54], [-36, -82], [30, -86], [82, -58], [106, -6], [86, 50], [34, 82], [-32, 84], [-82, 56]];
  g += solid(W.map(function (p) { return [p[0] * 1.1, p[1] * 1.12]; }), mix(M, "#f0c95e"), 2.2);   // the yellow fat under the skin
  for (i = 0; i < 40; i++) { var a = i / 40 * 6.283; g += ell(Math.cos(a) * 110, Math.sin(a) * 91, 8, 6.4, mix(M, i % 2 ? "#f6d878" : "#e6b848"), .8, ' opacity="' + f(.3 + sh * .7) + '"'); }
  g += shape(W, "#7d1518", 2); var inn = "";
  // muscle on both sides, in fibres; the deep dark; a bright vessel and a blue-dark one; a paler organ surface with its shine
  inn += '<rect x="-120" y="-100" width="240" height="200" fill="' + mix(M, "#6e1014") + '"/>';
  [[-1, "#c8403a"], [1, "#b5332f"]].forEach(function (q) { inn += '<path d="' + CR([[q[0] * 118, -90], [q[0] * 58, -76], [q[0] * 44, -20], [q[0] * 52, 40], [q[0] * 70, 90], [q[0] * 122, 92]], true) + '" fill="' + mix(M, q[1]) + '"/>'; for (i = 0; i < 16; i++) inn += line([[q[0] * (54 + i * 4), -84 + i], [q[0] * (48 + i * 4.4), -10], [q[0] * (60 + i * 4), 84]], i % 2 ? mix(M, "#e88a78") : mix(M, "#7d1518"), 1.5, ' opacity="' + f(.2 + sh * .6) + '"'); });
  inn += solid([[-38, -40], [-10, -58], [26, -48], [40, -10], [32, 34], [2, 54], [-28, 42], [-42, 4]], mix(M, "#e0655a"), 1.8) + '<path d="' + CR([[-24, -28], [-8, -42], [12, -42]], false) + '" stroke="#fff" stroke-width="' + f(3 + sh * 4) + '" fill="none" opacity="' + f(.25 + sh * .45) + '" stroke-linecap="round"/>';
  inn += line([[-40, 60], [-14, 20], [4, -10], [34, -44], [60, -80]], INK, 11) + line([[-40, 60], [-14, 20], [4, -10], [34, -44], [60, -80]], mix(M, "#f03a34"), 8) + line([[-42, 57], [-16, 17], [2, -13], [32, -47]], "#ffb3a6", 2.2, ' opacity="' + f(sh * .9) + '"') + line([[4, -10], [22, 8], [30, 36]], INK, 8) + line([[4, -10], [22, 8], [30, 36]], mix(M, "#f03a34"), 5.4) + line([[-70, 40], [-34, 30], [-2, 36], [24, 60]], INK, 9) + line([[-70, 40], [-34, 30], [-2, 36], [24, 60]], mix(M, "#6d2f5e"), 6);
  g += clipTo(W, inn) + '<path d="' + CR(W, true) + '" fill="url(#gsin)"/><path d="' + CR(W, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  if (!o.bare) { // the retractor: two toothed bars and four blades
    [-1, 1].forEach(function (d) { g += solid([[d * 128, -112], [d * 142, -112], [d * 142, 112], [d * 128, 112]], "url(#gsSteel)", 2) + solid([[d * 128, -34], [d * 96, -30], [d * 92, 28], [d * 128, 34]], "#dfe2e2", 2) + line([[d * 120, -24], [d * 104, -20], [d * 102, 18]], "#fff", 3, ' opacity=".8"'); });
    g += solid([[-146, -124], [146, -124], [146, -106], [-146, -106]], "url(#gsSteel)", 2); for (i = 0; i < 26; i++) g += '<path d="M' + (-132 + i * 10.4) + ' -124 v-6 h5 v6" fill="#d6d8d6" stroke="' + INK + '" stroke-width="1.2"/>'; g += solid([[58, -134], [92, -134], [92, -98], [58, -98]], "#c9ccca", 2) + ell(75, -116, 9, 9, "#8d9490", 1.6);
    [[-150, -140, 40], [150, -140, -40], [-150, 142, -40], [150, 142, 40]].forEach(function (q) { g += clamp2(q[0], q[1], .5, q[2]); }); }
  return place(x, y, s, g); }
// a ringed clamp (haemostat / towel clip)
function clamp2(x, y, s, rot) { var g = tube([[0, 0], [-6, 50], [-16, 96]], "#d6d8d6", 7) + tube([[0, 0], [6, 50], [16, 96]], "#c3c7c6", 7) + [-1, 1].map(function (d) { return ell(d * 24, 114, 17, 20, "none", 0, ' stroke="' + INK + '" stroke-width="10"') + ell(d * 24, 114, 17, 20, "none", 0, ' stroke="#d6d8d6" stroke-width="6"'); }).join("") + solid([[-4, 4], [-3, -44], [0, -52], [3, -44], [4, 4]], "#e2e4e2", 1.8) + ell(0, 18, 4.4, 4.4, "#8d9490", 1.4) + tube([[-14, 78], [4, 80]], "#c3c7c6", 4); return G("translate(" + x + " " + y + ") rotate(" + rot + ") scale(" + s + ")", g); }

// a lecture-hall wall of dark wood with a curved rail (after a painting of an operation, 1889) and a tray of old tools
function hall() { var g = '<rect width="640" height="786" fill="#5a3c26"/>', i, j; for (i = 0; i < 9; i++) g += '<rect x="' + (i * 72) + '" y="0" width="70" height="560" fill="' + ["#6a472d", "#614027", "#704c31"][i % 3] + '"/><path d="M' + (i * 72 + 71) + ' 0 V560" stroke="#2a1a10" stroke-width="2.4"/>' + rr(i * 72 + 12, 60, 46, 190, 3, "#553621", 1.6) + rr(i * 72 + 12, 290, 46, 220, 3, "#553621", 1.6) + '<path d="M' + (i * 72 + 16) + ' 66 V244 M' + (i * 72 + 16) + ' 296 V504" stroke="#8f6844" stroke-width="2" opacity=".7"/>';
  for (i = 0; i < 70; i++) { var gx = rnd(i) * 640, gy = rnd(i * 3) * 540; g += line([[gx, gy], [gx + 3, gy + 24], [gx - 1, gy + 52]], "#3a2415", 1.1, ' opacity=".5"'); }
  g += '<rect y="560" width="640" height="226" fill="#7a5836"/>'; for (i = 0; i < 7; i++) g += '<path d="M' + (320 + (i - 3) * 90) + ' 560 L' + (320 + (i - 3) * 170) + ' 786" stroke="#3a2415" stroke-width="2"/>';
  g += ell(320, -30, 420, 300, "#ffdf9a", 0, ' opacity=".28" filter="url(#gsB26)"');
  return g + '<path d="M-20 470 C160 520 480 520 660 470 L660 506 C480 556 160 556 -20 506 Z" fill="#8a5a32" stroke="' + INK + '" stroke-width="2.6"/><path d="M-20 478 C160 528 480 528 660 478" stroke="#d9a468" stroke-width="5" fill="none" opacity=".7"/>'; }
function shades(x, y, w, h, cols) { return cols.map(function (c, i) { return rr(x + i * (w / cols.length), y, w / cols.length - 6, h, 6, c, 2); }).join(""); }

Object.assign(K, { lamp: lamp, lampTilt: lampTilt, tiles: tiles, theatre: theatre, ghost: ghost, eyeCut: eyeCut, cone: cone, speaker: speaker, waves: waves, ear: ear, autoclave: autoclave, smoke: smoke, leaf: leaf, brush: brush, oldRoom: oldRoom,
  oldTable: oldTable, field: field, tool: clamp2, hall: hall, shades: shades, monitor: monitor, drip: drip, ell: ell, poly: poly, rr: rr, tube: tube });
})();
