/* «أوعى تدخل البيت بجزمتك» — the episode's own drawings (sketch style, the «الولادة» look: solid, shaded, traced).
   Shoe side and sole outlines traced from real photos (../img/side1.jpg, ../img/sole2.jpg; ../refs/SOURCES.md) with
   tools/trace.py; the tread, the bacteria (E. coli: a rod with flagella; C. difficile: a rod with an end spore) after
   micrographs and textbook diagrams. Uses the sketch helpers (solid, vol, CRd, clipPts, shadeBand, G, T…) at draw time.
   Panel units: 640 × 786. */
var JZ = (function () {
var UP = "#8c96a0", UPD = "#6c7681", UPL = "#b4bcc4", MID = "#ece6d8", MIDD = "#cfc6b2", OUT = "#4a443e", OUTL = "#6b635a",
    MUD = "#7a5a3c", MUDD = "#5a4029", MUDL = "#a07c58", WATER = "#8fb3c9", GERM = "#7fa35a", GERMD = "#55783a", GERML = "#b5d08f",
    SPORE = "#d9c27a", TILE = "#f3eee3", TILED = "#d8cfbd", GROUT = "#bfb39b", PAVE = "#b9b2a6", PAVED = "#958d80", WALL = "#e3d6bb", WALLD = "#c9b993",
    WOOD = "#a9784d", WOODD = "#7c5434", GRASS = "#7d9a4e", GRASSD = "#5c7636";
var JC = 0;   // own clip ids, never reused (the two crossfading panels must not share an id)
function clipJ(pts, inner) { var id = "jz" + (++JC); return '<clipPath id="' + id + '"><path d="' + CRd(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function now() { return window.__t || 0; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function M(pts, tx) { return pts.map(function (p) { return tx(p[0], p[1]); }); }
function ln(pts, col, w, ex) { return '<path d="' + CRd(pts, false) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function fillP(pts, col, op) { return '<path d="' + CRd(pts, true) + '" fill="' + col + '"' + (op != null ? ' opacity="' + f(op) + '"' : "") + '/>'; }
// solidL: a straight-edged part (a door, a box, a tile, a lug) with the same volume and edge shading as solid()
function solidL(pts, fill, sw, kind) { var d = "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#' + (kind || "volSoft") + ')"/><path d="' + d + '" fill="#000" filter="url(#solid)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function poly(pts, fill, sw) { return '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }

// ── a bacterium. kind "rod" (E. coli: a capsule with wavy flagella), "spore" (C. difficile: a rod with a round end spore),
//    "coccus" (a round cell). s = scale (a rod is 36 × 13 at s = 1), a = angle (deg), t = time (flagella wave), glow 0..1
function bug(x, y, s, a, kind, t, glow) {
  kind = kind || "rod"; t = t == null ? now() : t; var g = "", L = kind === "coccus" ? 0 : 18, W = 6.8;
  if (kind === "coccus") { g += solid([[-7, 0], [-5, -5], [0, -7], [5, -5], [7, 0], [5, 5], [0, 7], [-5, 5]], GERM, 1.4); }
  else {
    if (kind === "rod") for (var k = 0; k < 4; k++) {   // flagella: long, thin, wavy, from around the body
      var bx = -L + k * 10, by = k % 2 ? W : -W, dir = k % 2 ? 1 : -1, pts = [];
      for (var j = 0; j <= 8; j++) pts.push([bx - j * 4.2 - 6, by + dir * j * 3 + 2.6 * Math.sin(j * 1.3 + t * 7 + k)]);
      g += ln(pts, GERMD, 1.1);
    }
    var body = []; for (var i = 0; i <= 10; i++) { var th = -Math.PI / 2 + Math.PI * i / 10; body.push([L - W + Math.cos(th) * W, Math.sin(th) * W]); }
    for (i = 0; i <= 10; i++) { th = Math.PI / 2 + Math.PI * i / 10; body.push([-L + W + Math.cos(th) * W, Math.sin(th) * W]); }
    g += solid(body, kind === "spore" ? "#9fb46e" : GERM, 1.4);
    g += ln([[-L + 7, -2], [L - 8, -2.5]], GERML, 1.6) + ln([[-L + 9, 3], [L - 10, 3]], GERMD, .9, ' opacity=".5"');   // the cell's sheen and its inside
    if (kind === "spore") g += solid([[L - 13, 0], [L - 10, -6], [L - 4, -6.5], [L - 1, 0], [L - 4, 6.5], [L - 10, 6]], SPORE, 1.3);
  }
  var gl = glow ? '<circle r="' + f(L + 16) + '" fill="' + GERML + '" opacity="' + f(.35 * glow) + '"/>' : "";
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a || 0) + ') scale(' + f(s || 1) + ')', gl + g);
}
// a swarm of tiny germs as specks (what the eye can't see, drawn as a light green dust), n of them in a box, drifting a little
function specks(x, y, w, h, n, seed, k, t) {
  if (k <= 0) return ""; t = t == null ? now() : t; var s = "";
  for (var i = 0; i < n; i++) { var px = x + rnd(i + seed) * w + 2 * Math.sin(t * 1.3 + i), py = y + rnd(i * 7 + seed) * h + 2 * Math.cos(t * 1.1 + i), r = 1.6 + rnd(i * 3 + seed) * 1.6;
    s += rnd(i * 5 + seed) > .5 ? '<ellipse cx="' + f(px) + '" cy="' + f(py) + '" rx="' + f(r * 1.8) + '" ry="' + f(r * .9) + '" transform="rotate(' + f(rnd(i + 2) * 180) + ' ' + f(px) + ' ' + f(py) + ')" fill="' + GERM + '" stroke="' + GERMD + '" stroke-width=".7"/>'
                                : '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(r) + '" fill="' + GERM + '" stroke="' + GERMD + '" stroke-width=".7"/>'; }
  return G("", s, clamp(k));
}

// ── the sneaker from the side, traced from a real photo (toe at the left, 300 × 156 at s = 1; o.dir -1 turns it to face right)
var SIDE = [[179, 4], [169, 11], [160, 18], [149, 23], [142, 30], [134, 37], [123, 41], [115, 49], [107, 56], [96, 60], [86, 64], [75, 66], [64, 70], [52, 72], [41, 74], [30, 76], [18, 78], [9, 85], [2, 94], [0, 105], [3, 116], [12, 124], [22, 129], [32, 135], [36, 144], [46, 150], [57, 152], [69, 154], [80, 155], [93, 155], [105, 155], [117, 155], [129, 154], [141, 153], [152, 151], [165, 151], [177, 151], [189, 152], [201, 153], [212, 154], [224, 155], [236, 156], [249, 156], [261, 156], [273, 155], [284, 154], [288, 145], [297, 137], [300, 126], [300, 113], [295, 104], [291, 93], [286, 83], [282, 72], [280, 61], [277, 49], [274, 38], [271, 28], [270, 16], [268, 11], [260, 4], [249, 7], [241, 16], [235, 26], [229, 36], [218, 39], [207, 36], [197, 31], [192, 21], [187, 11]];
// the sole part of the side view: everything under the midsole line
var MIDLINE = [[-6, 114], [20, 122], [60, 126], [110, 124], [160, 121], [210, 119], [260, 115], [306, 110]];
function shoeSide(x, y, s, o) {
  o = o || {}; var t = now(), g = "", dir = o.dir || 1, up = o.col || UP, upd = o.colD || UPD;
  g += solid(SIDE, up, 2.4, "volSoft");
  // the collar opening and its lining, the tongue
  g += solid([[189, 12], [198, 28], [210, 36], [222, 37], [232, 31], [240, 18], [250, 9], [258, 7], [244, 20], [232, 38], [218, 42], [204, 38], [192, 26]], "#3e3a36", 1.4);
  g += solid([[170, 8], [178, 1], [188, 5], [191, 14], [184, 22], [174, 22]], UPL, 1.6);
  // panels: the toe cap, the eyestay, the heel counter, a side stripe (stitching dashes along them)
  g += clipJ(SIDE, fillP([[-10, 80], [30, 74], [52, 84], [58, 104], [46, 124], [-10, 126]], upd, .55) +
                     fillP([[262, 0], [300, 0], [306, 120], [270, 118], [262, 80], [276, 50]], upd, .5) +
                     fillP([[110, 118], [150, 84], [206, 62], [244, 58], [228, 72], [180, 92], [140, 118]], UPL, .9) +
                     shadeBand([[20, 130], [120, 128], [220, 122], [296, 116]], 26, .55) + shadeBand([[290, 40], [300, 110]], 18, .5));
  g += ln([[30, 74], [52, 84], [58, 104], [46, 124]], INK, 1.6) + ln([[276, 50], [262, 80], [270, 118]], INK, 1.6) + ln([[110, 118], [150, 84], [206, 62], [244, 58]], INK, 1.5) + ln([[140, 118], [180, 92], [228, 72], [244, 58]], INK, 1.3);
  g += ln([[36, 80], [56, 90], [62, 106]], "#f4f0e6", 1, ' stroke-dasharray="3 3" opacity=".8"') + ln([[118, 116], [154, 90], [206, 68]], "#f4f0e6", 1, ' stroke-dasharray="3 3" opacity=".8"');
  // the eyestay with eyelets and laces criss-crossing up the throat
  g += ln([[88, 70], [118, 54], [146, 36], [170, 20]], INK, 1.4) + ln([[92, 78], [122, 62], [150, 44], [174, 28]], INK, 1.2, ' opacity=".6"');
  for (var e = 0; e < 5; e++) { var ex = 96 + e * 18, ey = 68 - e * 11.5; g += '<circle cx="' + f(ex) + '" cy="' + f(ey) + '" r="2.6" fill="#d8d2c4" stroke="' + INK + '" stroke-width="1"/>';
    if (e < 4) g += ln([[ex, ey], [ex + 10, ey - 12], [ex + 20, ey - 9]], "#f4f0e6", 3.4) + ln([[ex, ey], [ex + 10, ey - 12], [ex + 20, ey - 9]], INK, .8, ' opacity=".5"'); }
  g += ln([[166, 22], [176, 30], [172, 44], [180, 50]], "#f4f0e6", 3) + ln([[170, 20], [186, 28], [190, 40]], "#f4f0e6", 3);   // the bow loops
  // the heel pull tab
  g += ln([[268, 10], [280, 2], [288, 10], [284, 34]], INK, 3.4) + ln([[268, 10], [280, 2], [288, 10], [284, 34]], up, 1.6);
  // the sole: midsole (off-white foam with its side wall) and the outsole (dark rubber, lugs on the edge)
  var soleOut = SIDE.slice(20, 46).concat([[288, 145], [297, 137], [300, 126], [302, 112]]), soleTop = MIDLINE.slice().reverse();
  var soleP = soleTop.concat(SIDE.slice(19, 47)).concat([[288, 145], [297, 137], [300, 126]]);
  g += clipJ(SIDE, solid(soleP, MID, 2, "volSoft") + fillP([[-10, 140], [60, 146], [160, 143], [300, 140], [310, 170], [-10, 170]], OUT) +
    ln([[-6, 142], [60, 147], [160, 144], [304, 141]], INK, 1.8) + ln([[10, 132], [80, 136], [160, 134], [250, 131], [296, 128]], MIDD, 1.4) +
    (function () { var l = ""; for (var i = 0; i < 16; i++) { var lx = 40 + i * 16; l += poly([[lx, 152], [lx + 4, 145], [lx + 11, 145], [lx + 14, 152]], OUTL, 1); } return l; })());
  g += ln(MIDLINE.slice(1, 7), INK, 2);
  // dirt and germs on the sole
  if (o.dirt) g += G("", clipJ(SIDE, fillP([[40, 148], [90, 141], [150, 146], [220, 140], [284, 146], [290, 160], [36, 160]], MUD, .85 * o.dirt) + specks(50, 138, 230, 18, 18, 3, o.dirt, t)));
  if (o.germs) g += specks(40, 132, 250, 30, 26, 11, o.germs, t) + G("", '<path d="' + CRd(SIDE.slice(22, 46), false) + '" stroke="' + GERML + '" stroke-width="10" fill="none" opacity=".45"/>', o.germs);
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * dir) + ' ' + f(s) + ')' + (dir < 0 ? ' translate(-300 0)' : ""), g);
}

// ── the sole from below, traced from a real photo (heel at the left, toe at the right, 300 × 130 at s = 1)
var SOLE = [[199, 25], [190, 26], [180, 27], [172, 29], [162, 30], [153, 32], [144, 33], [134, 34], [124, 34], [114, 34], [105, 34], [95, 34], [85, 34], [76, 35], [66, 36], [58, 39], [49, 42], [41, 46], [32, 49], [25, 54], [19, 60], [14, 66], [8, 73], [4, 81], [0, 90], [0, 99], [2, 108], [4, 117], [9, 125], [16, 132], [25, 134], [30, 140], [39, 144], [48, 146], [57, 146], [67, 146], [76, 145], [86, 143], [94, 141], [103, 138], [112, 135], [122, 135], [131, 135], [140, 136], [149, 138], [158, 138], [168, 140], [176, 144], [184, 146], [193, 149], [201, 153], [211, 154], [220, 155], [230, 155], [240, 155], [249, 153], [258, 152], [266, 148], [274, 143], [281, 138], [287, 132], [292, 126], [297, 121], [300, 112], [300, 102], [300, 93], [300, 83], [299, 74], [297, 65], [294, 56], [288, 49], [280, 43], [272, 39], [264, 35], [256, 32], [247, 29], [238, 27], [229, 25], [219, 25], [209, 25]];
// o.mud 0..1 (mud packed in the grooves), o.germs 0..1, o.hl: highlight the grooves in orange
//    the grooves are the dark carrier; the mud and germs sit in them (drawn under the lugs), the lugs are raised rubber blocks
function soleBottom(x, y, s, o) {
  o = o || {}; var t = now(), rub = o.col || "#9a928a", rubL = "#b9b2a8", g = "";
  g += solid(SOLE, "#4f4943", 2.6, "volSoft");
  var under = "", lugs = "";
  if (o.mud) for (var i = 0; i < 70; i++) { var mx = 6 + rnd(i + 4) * 290, my = 28 + rnd(i * 9) * 126, r = 2.5 + rnd(i * 3) * 4.5; under += '<ellipse cx="' + f(mx) + '" cy="' + f(my) + '" rx="' + f(r * 1.4) + '" ry="' + f(r) + '" fill="' + (rnd(i) > .5 ? MUD : MUDL) + '" opacity="' + f(o.mud) + '"/>'; }
  if (o.germs) under += G("", specks(6, 28, 290, 126, 90, 5, 1, t), o.germs);
  // heel: horizontal bars round the heel
  // midfoot and forefoot: columns of chevrons pointing to the toe (the real tread)
  for (var c = -3; c < 10; c++) for (var q = 0; q < 6; q++) {
    var bx = 82 + c * 21.5, by = 30 + q * 21; if (c >= 0 && c < 3 && q > 0 && q < 5) continue;   // the bare arch
    lugs += solidL([[bx, by], [bx + 9, by + 7], [bx, by + 14], [bx + 7, by + 14], [bx + 16, by + 7], [bx + 7, by]], rub, 1.1);
    lugs += '<path d="M' + f(bx + 1) + ' ' + f(by + 1) + ' L' + f(bx + 9) + ' ' + f(by + 7) + '" stroke="' + rubL + '" stroke-width="1.4"/>';
  }
  if (o.germs) lugs += G("", specks(10, 30, 285, 120, 30, 17, 1, t), o.germs * .8);
  g += clipJ(SOLE, under + lugs + shadeBand([[20, 140], [120, 140], [230, 158], [296, 124]], 22, .5));
  if (o.hl) g += G("", clipJ(SOLE, ln([[74, 30], [74, 150]], ORANGE, 5) + ln([[136, 30], [136, 150]], ORANGE, 4) + ln([[200, 30], [200, 156]], ORANGE, 4)), o.hl);
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', g);
}

// ── a cut through the sole: midsole foam, the rubber outsole, its lugs pointing down; the grooves between the lugs hold
//    mud packed up into them, moisture and germs. o.mud, o.water, o.germs 0..1; o.left 0..1: after the doormat only the
//    deep part stays; o.floor: a tile under it; o.press 0..1 pushes the sole onto the tile; o.print 0..1 what it leaves
function treadCut(x, y, w, o) {
  o = o || {}; var t = now(), g = "", lw = 120, gw = 56, n = Math.max(2, Math.round(w / lw)), dy = (o.press || 0) * 34;
  lw = w / n; var y0 = y + dy;
  var foam = [[x, y0 - 160], [x + w, y0 - 160], [x + w, y0 - 96], [x, y0 - 96]], band = [[x, y0 - 96], [x + w, y0 - 96], [x + w, y0 - 50], [x, y0 - 50]];
  g += solidL(foam, MID, 2.2) + ln([[x, y0 - 128], [x + w, y0 - 128]], MIDD, 1.2, ' stroke-dasharray="4 6"') + solidL(band, OUT, 2.2) + clipJ(band, shadeBand([[x, y0 - 58], [x + w, y0 - 58]], 14, .5));
  for (var i = 0; i < n; i++) {
    var lx = x + i * lw + gw / 2, rx = x + (i + 1) * lw - gw / 2;
    g += solidL([[lx - 4, y0 - 50], [rx + 4, y0 - 50], [rx - 4, y0 + 40], [lx + 4, y0 + 40]], OUTL, 2, "vol") + ln([[lx + 12, y0 + 30], [rx - 12, y0 + 30]], "#827870", 1.2);
    if (o.film) g += '<rect x="' + f(lx + 4) + '" y="' + f(y0 + 38) + '" width="' + f(rx - lx - 8) + '" height="5" fill="' + MUD + '" opacity="' + f(o.film) + '"/>';
    if (i < n - 1) {   // the groove right of this lug: open at the bottom, mud packed up into it
      var g0 = rx + 4, g1 = rx + gw - 4, gy0 = y0 - 50, gy1 = y0 + 40, keep = o.left ? 1 - .5 * o.left : 1, mb = gy0 + (gy1 - gy0) * (o.mud || 0) * keep;
      if (o.mud) { var pts = [[g0 + 2, gy0 + 1], [g1 - 2, gy0 + 1], [g1 - 6, mb - 4], [g1 - 14, mb + 3], [(g0 + g1) / 2, mb - 2], [g0 + 12, mb + 4], [g0 + 5, mb - 3]];
        g += solid(pts, MUD, 1.6, "vol"); for (var k = 0; k < 6; k++) g += '<circle cx="' + f(g0 + 8 + rnd(k + i * 7) * (g1 - g0 - 16)) + '" cy="' + f(gy0 + 8 + rnd(k * 3 + i) * (mb - gy0 - 14)) + '" r="' + f(1.6 + rnd(k) * 2.4) + '" fill="' + MUDD + '"/>'; }
      if (o.water) g += G("", '<ellipse cx="' + f(g0 + 30) + '" cy="' + f(gy0 + 20) + '" rx="7" ry="9" fill="' + WATER + '" stroke="' + INK + '" stroke-width="1.2"/><circle cx="' + f(g0 + 28) + '" cy="' + f(gy0 + 16) + '" r="2.2" fill="#fff" opacity=".85"/>', o.water);
      if (o.germs) g += G("", bug(g0 + 20, gy0 + 46 + 3 * Math.sin(t * 1.6 + i) - (o.left ? 18 * o.left : 0), .52, 70 + 15 * Math.sin(t + i), "rod", t + i) + bug(g0 + 30, gy0 + 12, .45, -10, "rod", t + i * 2), o.germs);
    }
  }
  if (o.floor) { var fy = y + 40 + 34;
    g += solidL([[x - 40, fy], [x + w + 40, fy], [x + w + 40, fy + 46], [x - 40, fy + 46]], TILE, 2) + ln([[x - 40, fy + 10], [x + w + 40, fy + 10]], TILED, 1.4);
    if (o.print) for (var j = 0; j < n; j++) { var px0 = x + j * lw + gw / 2 + 4, px1 = x + (j + 1) * lw - gw / 2 - 4;
      g += G("", '<rect x="' + f(px0) + '" y="' + f(fy - 4) + '" width="' + f(px1 - px0) + '" height="6" rx="3" fill="' + MUD + '"/>' + bug((px0 + px1) / 2 - 10, fy - 8, .42, 4, "rod", t + j) + bug((px0 + px1) / 2 + 16, fy - 7, .36, -8, "rod", t + j + 2), o.print); }
  }
  return g;
}

// ── floor tiles in a gentle perspective band: x0..x1 at y (front edge), depth d; o.prints: [[x, k]] shoe prints with germs
function tiles(x0, x1, y, d, o) {
  o = o || {}; var g = "", t = now(), n = Math.round((x1 - x0) / 80);
  g += poly([[x0, y - d], [x1, y - d], [x1, y], [x0, y]], TILE, 2) + poly([[x0, y], [x1, y], [x1, y + 26], [x0, y + 26]], TILED, 2);
  for (var i = 1; i < n; i++) { var xx = x0 + (x1 - x0) * i / n; g += ln([[xx + (xx - 320) * .18, y - d], [xx, y]], GROUT, 1.6) + ln([[xx, y], [xx, y + 26]], GROUT, 1.2); }
  g += ln([[x0, y - d * .5], [x1, y - d * .5]], GROUT, 1.6);
  g += clipJ([[x0, y - d], [x1, y - d], [x1, y], [x0, y]], '<rect x="' + f(x0) + '" y="' + f(y - d) + '" width="' + f(x1 - x0) + '" height="' + f(d * .45) + '" fill="#fff" opacity=".35"/>');
  (o.prints || []).forEach(function (p, i) { if (p[1] > 0) g += G("", footPrint(p[0], y - d * .5, p[1], i, t), clamp(p[1])); });
  return g;
}
function footPrint(x, y, k, seed, t) {   // a dirty shoe print on the tile: sole-shaped smudge, lug marks, germs
  var P = SOLE.map(function (q) { return [x - 45 + q[0] * .3, y - 14 + (q[1] - 90) * .2 + 14]; }), m = "";
  for (var i = 0; i < 9; i++) m += '<rect x="' + f(x - 30 + i * 8) + '" y="' + f(y - 6 + (i % 2) * 4) + '" width="5" height="7" fill="' + MUDD + '" opacity=".7"/>';
  return '<path d="' + CRd(P, true) + '" fill="' + MUD + '" opacity=".55"/>' + m + specks(x - 42, y - 10, 84, 22, 9, seed * 13, 1, t);
}

// ── the entrance, cut from the side: outside pavement (left), the wall and the open door, the doormat, the floor inside (right)
//    o.door x of the door (default 250); o.mat true; o.floorY (default 640)
function entrance(o) {
  o = o || {}; var dx = o.door == null ? 250 : o.door, fy = o.floorY || 640, g = "";
  // outside: the pavement slabs with a kerb, a little dirt
  g += poly([[-200, fy - 40], [dx - 20, fy - 40], [dx - 20, fy], [-200, fy]], PAVE, 2) + poly([[-200, fy], [dx - 20, fy], [dx - 20, fy + 26], [-200, fy + 26]], PAVED, 2);
  for (var i = 0; i < 6; i++) g += ln([[dx - 30 - i * 70, fy - 40], [dx - 40 - i * 70, fy]], PAVED, 1.6);
  for (i = 0; i < 14; i++) g += '<circle cx="' + f(dx - 220 + rnd(i) * 200) + '" cy="' + f(fy - 34 + rnd(i * 3) * 30) + '" r="' + f(1.5 + rnd(i * 7) * 2.5) + '" fill="' + MUDD + '" opacity=".6"/>';
  // the floor inside
  g += tiles(dx + 20, 900, fy, 40, { prints: o.prints });
  // the wall, cut (hatched), over the door; the door frame and the open door leaf seen edge-on, swung inside
  g += solidL([[dx - 22, -200], [dx + 22, -200], [dx + 22, 150], [dx - 22, 150]], WALL, 2.2, "volSoft") + hatch('M' + (dx - 22) + ' -200 H' + (dx + 22) + ' V150 H' + (dx - 22) + ' Z');
  g += solidL([[dx - 26, 150], [dx + 26, 150], [dx + 26, 166], [dx - 26, 166]], WOOD, 2);                       // the lintel
  g += solidL([[dx + 24, 166], [dx + 34, 166], [dx + 34, fy - 40], [dx + 24, fy - 40]], WOODD, 1.6);              // the frame
  g += solidL([[dx + 34, 170], [dx + 96, 196], [dx + 96, fy - 26], [dx + 34, fy - 42]], WOOD, 2, "volSoft") +    // the door leaf, open into the house
       ln([[dx + 44, 210], [dx + 86, 226], [dx + 86, 380], [dx + 44, 366]], WOODD, 1.4) + ln([[dx + 44, 410], [dx + 86, 424], [dx + 86, fy - 70], [dx + 44, fy - 82]], WOODD, 1.4) +
       solidL([[dx + 80, 400], [dx + 90, 402], [dx + 90, 412], [dx + 80, 410]], "#c9a74a", 1.2);
  g += poly([[dx - 20, fy - 44], [dx + 28, fy - 44], [dx + 28, fy - 38], [dx - 20, fy - 38]], "#8a8178", 1.4);   // the threshold
  if (o.mat !== false) g += solidL([[dx - 110, fy - 40], [dx - 26, fy - 40], [dx - 26, fy - 33], [dx - 110, fy - 33]], "#7d5a3a", 1.6) + ln([[dx - 104, fy - 37], [dx - 32, fy - 37]], "#a27a52", 1, ' stroke-dasharray="2 3"');
  // the inside wall far right: a skirting line and a picture, so it reads as a home
  g += ln([[dx + 120, fy - 40], [900, fy - 40]], WALLD, 1.4);
  return g;
}
// people: the vector puppet rig (../../_templates/people/rig.js) — clean vector parts, seamless joints, forward kinematics
var MANC = { shirt: "#7d9bb5", shirtD: "#5f7d97", pants: "#4b4a52", pantsD: "#3a3940", shoes: "#5b636c", feet: "shoes" };
var HOMEC = { shirt: "#a9c3dc", shirtD: "#7f9bb6", pants: "#5b5a62", pantsD: "#46454c", feet: "bare", sleeve: "short" };
function blink(t, k) { return Math.sin(t * 2.1 + (k || 0)) > .97 ? .05 : 1; }
// the man walking: phase ph (radians), amp 0..1; o.dir, o.s, o.face, o.clothes
function walker(x, floorY, ph, amp, o) {
  o = o || {}; var t = now(), q = { x: x, s: o.s || .82, dir: o.dir || 1, pose: RIG.walk(ph, amp == null ? 1 : amp), clothes: o.clothes || (o.outfit ? HOMEC : MANC), breath: .5 + .5 * Math.sin(t * 1.7), face: o.face || { eyes: blink(t) } };
  q.y = RIG.hipOnFloor(q, floorY); return RIG.side(q);
}
// the man sitting on the floor, legs out, one knee up, leaning back on his hands (barefoot, at home)
function sitter(x, floorY, o) {
  o = o || {}; var t = now(), b = Math.sin(t * 1.6);
  var q = { x: x, s: o.s || .82, dir: o.dir || 1, clothes: HOMEC, breath: .5 + .5 * b, face: { eyes: blink(t, 1), mouth: "smile" },
    pose: { lean: -10 + b, neck: 10, hip: [90, 142], knee: [2, 122], ankle: [-6, 4], sh: [-40, -46], el: [6, 4], hand: ["flat", "flat"] } };
  q.y = floorY - 24 * q.s; return RIG.side(q);
}
// the toddler crawling (side view, facing right) or sitting with a fist at the mouth (o.sit)
function toddler(x, floorY, o) {
  o = o || {}; var t = now(), s = o.s || .95;
  if (o.sit) {
    var q = { kind: "toddler", x: x, s: s, dir: o.dir || 1, breath: .5 + .5 * Math.sin(t * 2), face: { eyes: blink(t, 2), mouth: "o" },
      pose: { lean: -4 + 2 * Math.sin(t * 1.3), neck: 6, hip: [84, 80], knee: [0, 6], ankle: [-10, -10], sh: [40 + 3 * Math.sin(t * 2), 20], el: [140, 30], hand: ["fist", "flat"] } };
    q.y = floorY - 17 * s; return RIG.side(q);
  }
  var q2 = { kind: "toddler", x: x, s: s, dir: o.dir || 1, breath: .5 + .5 * Math.sin(t * 2), face: { eyes: blink(t, 3), mouth: o.mouth || "smile" }, pose: RIG.crawl(t * 3.4 * (o.crawl == null ? 1 : o.crawl), o.crawl == null ? 1 : Math.min(1, o.crawl + .2)) };
  q2.y = RIG.hipOnFloor(q2, floorY, true); return RIG.side(q2);
}

// ── small props, each solid and shaded
function calendar(x, y, s, txt) {
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')', solidL([[-46, -40], [46, -40], [46, 44], [-46, 44]], "#fbf8f1", 2.2, "volSoft") + solidL([[-46, -40], [46, -40], [46, -18], [-46, -18]], ORANGE, 2.2) +
    ln([[-26, -50], [-26, -32]], INK, 4) + ln([[26, -50], [26, -32]], INK, 4) + T(txt, 0, 22, txt.length > 6 ? 17 : 22, INK, 800));
}
function sprayBottle(x, y, s) {   // a pesticide sprayer (garden pump bottle), with a skull-free warning label: a hazard tag
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')', solidL([[-28, -40], [28, -40], [32, 60], [-32, 60]], "#a9c27a", 2.2) + solidL([[-12, -58], [12, -58], [14, -40], [-14, -40]], "#4a443e", 2) +
    solidL([[-6, -76], [40, -76], [44, -66], [-6, -62]], "#4a443e", 2) + solidL([[-22, -10], [22, -10], [22, 34], [-22, 34]], "#f4ecdb", 1.6) + T("مبيد", 0, 18, 15, ORANGE, 800) +
    specks(48, -86, 36, 24, 8, 2, 1));
}
function asphalt(x, y, s) {
  var g = ""; for (var i = 0; i < 5; i++) { var cx = (rnd(i) - .5) * 70, cy = (rnd(i * 3) - .5) * 30, r = 10 + rnd(i * 5) * 10; g += solid([[cx - r, cy], [cx - r * .4, cy - r * .8], [cx + r * .7, cy - r * .6], [cx + r, cy + r * .2], [cx + r * .2, cy + r * .8], [cx - r * .8, cy + r * .5]], i % 2 ? "#3c3a38" : "#55524d", 1.4); }
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')', g);
}
function dustCloud(x, y, s, t) { t = t == null ? now() : t; var g = ""; for (var i = 0; i < 7; i++) g += '<circle cx="' + f(x + (rnd(i) - .5) * 80 * s + 4 * Math.sin(t + i)) + '" cy="' + f(y + (rnd(i * 2) - .5) * 40 * s - 3 * Math.cos(t * .8 + i)) + '" r="' + f((10 + rnd(i * 4) * 14) * s) + '" fill="#c9b48e" stroke="' + INK + '" stroke-width="1.2" opacity=".85"/>'; return g; }
function slipper(x, y, s, col) {   // a house slipper from the side (open toe strap, flat sole)
  col = col || "#4a6f8a";
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')', solid([[-60, 0], [-56, -8], [54, -10], [62, -4], [58, 4], [-58, 6]], "#e8dfcc", 2) + solid([[-6, -8], [6, -30], [34, -34], [56, -12], [40, -10]], col, 2) + ln([[8, -24], [36, -26]], "#fbf8f1", 1, ' stroke-dasharray="3 3" opacity=".7"'));
}
function shoeRack(x, y, s) {   // a low wooden shoe rack by the door, two shelves
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')', solidL([[-110, -110], [110, -110], [110, -98], [-110, -98]], WOOD, 2) + solidL([[-110, -52], [110, -52], [110, -40], [-110, -40]], WOOD, 2) +
    solidL([[-110, -110], [-98, -110], [-98, 0], [-110, 0]], WOODD, 2) + solidL([[98, -110], [110, -110], [110, 0], [98, 0]], WOODD, 2));
}
function basin(x, y, s, t, k) {   // a plastic basin of soapy water, bubbles rising
  t = t == null ? now() : t; var g = solidL([[-110, -50], [110, -50], [86, 40], [-86, 40]], "#6f9ab8", 2.4, "volSoft") + '<ellipse cx="0" cy="-50" rx="110" ry="16" fill="#cfe3ee" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 9; i++) { var u = (t * .5 + i / 9) % 1, bx = -80 + rnd(i) * 160, by = -50 - u * 90; g += '<circle cx="' + f(bx + 6 * Math.sin(u * 8 + i)) + '" cy="' + f(by) + '" r="' + f(5 + rnd(i * 3) * 7) + '" fill="#fff" fill-opacity=".55" stroke="' + BLUE + '" stroke-width="1.3" opacity="' + f((1 - u) * (k == null ? 1 : k)) + '"/>'; }
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')', g);
}
function sanitizer(x, y, s) {   // an alcohol gel bottle with a pump
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')', solidL([[-30, -50], [30, -50], [34, 70], [-34, 70]], "#d8e8ef", 2.2) + solidL([[-12, -70], [12, -70], [12, -50], [-12, -50]], "#f4f2ec", 2) +
    solidL([[-4, -92], [44, -92], [44, -82], [-4, -78]], "#f4f2ec", 2) + solidL([[-24, -14], [24, -14], [24, 40], [-24, 40]], "#fbf8f1", 1.6) + T("كحول", 0, 20, 15, BLUE, 800) + '<path d="M-28 -40 Q-30 20 -26 60" stroke="#fff" stroke-width="5" opacity=".7" fill="none"/>');
}
function bread(x, y, s) {   // a piece of bread (Egyptian baladi loaf, a quarter) dropped on the floor
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')', solid([[-34, 0], [-30, -16], [0, -22], [30, -14], [36, 0], [0, 6]], "#d9a861", 2) + ln([[-20, -10], [-6, -14]], "#b07c38", 1.4) + ln([[6, -12], [22, -8]], "#b07c38", 1.4));
}
// a public toilet in a cut (tiles, a squat-toilet bowl edge, a puddle on the floor), a park patch, a puddle in the street
function wcSign(x, y, s) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')', solidL([[-34, -24], [34, -24], [34, 24], [-34, 24]], "#4a6f8a", 2) + T("WC", 0, 10, 26, "#fbf8f1", 800)); }
function puddle(x, y, w, t) { t = t == null ? now() : t; return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(w) + '" ry="' + f(w * .16) + '" fill="' + WATER + '" stroke="' + INK + '" stroke-width="1.8"/>' + '<ellipse cx="' + f(x + 10 * Math.sin(t)) + '" cy="' + f(y - 2) + '" rx="' + f(w * .4 * (.6 + .4 * Math.sin(t * 2))) + '" ry="' + f(w * .05) + '" fill="none" stroke="#fff" stroke-width="1.4" opacity=".7"/>'; }
function grass(x0, x1, y, t) { t = t == null ? now() : t; var g = poly([[x0, y], [x1, y], [x1, y + 26], [x0, y + 26]], "#8a6f4c", 2); for (var i = 0; x0 + i * 7 < x1; i++) { var gx = x0 + i * 7, h = 14 + rnd(i) * 14, sw = 3 * Math.sin(t * 1.5 + i * .7); g += ln([[gx, y + 2], [gx + sw, y - h]], i % 3 ? GRASS : GRASSD, 2.4); } return g; }
function microscope(x, y, s) {   // a lab microscope, profile
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')', solidL([[-50, 40], [50, 40], [46, 54], [-46, 54]], "#4a443e", 2) + solidL([[10, -60], [26, -60], [30, 40], [16, 40]], "#5b636c", 2) +
    solidL([[-30, -90], [8, -100], [18, -80], [-22, -64]], "#d8dde2", 2) + solidL([[-34, 0], [30, 0], [30, 10], [-34, 10]], "#5b636c", 2) + solidL([[-14, -66], [-2, -66], [-2, -30], [-14, -30]], "#8c96a0", 1.6));
}
return { solidL: solidL, bug: bug, specks: specks, shoeSide: shoeSide, soleBottom: soleBottom, treadCut: treadCut, tiles: tiles, footPrint: footPrint, entrance: entrance, walker: walker, sitter: sitter, toddler: toddler,
  calendar: calendar, sprayBottle: sprayBottle, asphalt: asphalt, dustCloud: dustCloud, slipper: slipper, shoeRack: shoeRack, basin: basin, sanitizer: sanitizer, bread: bread, wcSign: wcSign,
  puddle: puddle, grass: grass, microscope: microscope, SIDE: SIDE, SOLE: SOLE, MUD: MUD, GERM: GERM, GERMD: GERMD, TILE: TILE, PAVE: PAVE };
})();
