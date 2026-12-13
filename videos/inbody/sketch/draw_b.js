// ════════ 4. THE SCREEN FACE-ON (the analyser's head straight on: bezel, screen with the result, keypad, grips in holsters) ════════
// local box about 520 × 400, centred on (x, y). o.k counts the numbers up; o.show: "result" | "water"; o.vals: {mus, fat, wat}
function screenFront(x, y, s, o) {
  o = o || {}; var k = clamp(o.k == null ? 1 : o.k), g = "", v = o.vals || { mus: 34.2, fat: 18.6, wat: 44.1 }, t = now();
  // the grips in their holsters on both sides, cables looping down
  [-1, 1].forEach(function (sd) { var gx = sd * 252;
    g += '<path d="M' + (gx) + ' 120 Q' + (gx + sd * 30) + ' 230 ' + (gx - sd * 40) + ' 250" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M' + (gx) + ' 120 Q' + (gx + sd * 30) + ' 230 ' + (gx - sd * 40) + ' 250" stroke="#6d7378" stroke-width="4" fill="none" stroke-linecap="round"/>';
    g += box([[gx - 22, -40], [gx + 22, -40], [gx + 18, 30], [gx - 18, 30]], "#9ba1a4", 2, 6);
    g += '<g transform="translate(' + gx + ' -86) rotate(90) scale(2.3)">' + grip(0, 0, 1, 0, { glow: o.glow }).svg + '</g>';
  });
  // the head's face: a rounded slab with a soft bevel
  g += shadow(6, 214, 250, 16, .25);
  g += box([[-236, -196], [236, -196], [244, 200], [-244, 200]], "url(#ibplast)", 3, 26);
  g += '<path d="' + rp([[-222, -182], [222, -182], [229, 186], [-229, 186]], 20) + '" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>';
  // the screen
  g += box([[-200, -170], [200, -170], [200, 60], [-200, 60]], "#2b3a44", 2.4, 8);
  g += '<g transform="translate(-192 -162) scale(3.84 2.14)">' + screenFace(o) + '</g>';
  g += '<path d="M-192 -162 L-60 -162 L-140 52 L-192 52 Z" fill="#fff" opacity=".16"/>';
  // keypad: 4 × 3 digits and two function keys, a green start key
  var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "◀", "0", "▶"];
  for (var i = 0; i < 12; i++) { var kx = -120 + (i % 3) * 64, ky = 82 + Math.floor(i / 3) * 27;
    g += box([[kx, ky], [kx + 54, ky], [kx + 54, ky + 21], [kx, ky + 21]], "#fbfbfa", 1.4, 5) + txt(kx + 27, ky + 16, keys[i], 14, "#4a4f55", 700, "middle", "'Noto Sans'"); }
  g += box([[90, 86], [176, 86], [176, 128], [90, 128]], "#6cbf7e", 2, 8) + txt(133, 113, "START", 15, "#fff", 800, "middle", "'Noto Sans'");
  g += box([[90, 140], [176, 140], [176, 182], [90, 182]], "#e8eaea", 1.6, 8) + txt(133, 167, "PRINT", 13, "#4a4f55", 800, "middle", "'Noto Sans'");
  for (var j = 0; j < 18; j++) g += '<circle cx="' + (-200 + (j % 6) * 9) + '" cy="' + (100 + Math.floor(j / 6) * 9) + '" r="2.2" fill="#8f9496"/>';   // speaker holes
  return place(x, y, s, g);
}
// the result screen in a 100 × 100 box (stretched by the caller): segmental figure, three labelled bars with numbers
function screenFace(o) {
  var k = clamp(o.k == null ? 1 : o.k), v = o.vals || { mus: 34.2, fat: 18.6, wat: 44.1 }, w = o.show === "water", g = "";
  g += '<rect width="100" height="100" fill="#f4f8fa"/><rect width="100" height="11" fill="#2f5d7a"/>';
  g += '<g transform="scale(.26 .46)">' + txt(14, 18, "Body Composition", 13, "#fff", 700, "start", "'Noto Sans'") + '</g>';
  // the segmental body figure, each segment shaded by how much it holds
  var sg = w ? ["#4a8fc4", "#4a8fc4", "#4a8fc4", "#4a8fc4", "#4a8fc4"] : ["#7fb6d6", "#5d9bc2", "#6aa6cb", "#4f86ab", "#5a90b4"];
  g += '<g transform="translate(4 14) scale(.95 1)"><ellipse cx="14" cy="8" rx="4.5" ry="5.5" fill="#d7a98d"/><rect x="7.5" y="15" width="13" height="30" rx="4" fill="' + sg[1] + '"/>' +
    '<rect x="1" y="16" width="5" height="28" rx="2.5" fill="' + sg[0] + '" transform="rotate(8 3.5 16)"/><rect x="22" y="16" width="5" height="28" rx="2.5" fill="' + sg[2] + '" transform="rotate(-8 24.5 16)"/>' +
    '<rect x="8" y="46" width="5.6" height="36" rx="2.8" fill="' + sg[3] + '"/><rect x="14.4" y="46" width="5.6" height="36" rx="2.8" fill="' + sg[4] + '"/></g>';
  var rows = w ? [["مية", "#4a8fc4", v.wat, .9]] : [["عضل", "#c0544a", v.mus, .72], ["دهون", "#d6a531", v.fat, .46], ["مية", "#4a8fc4", v.wat, .9]];
  rows.forEach(function (r, i) { var yy = 18 + i * 27;
    g += '<g transform="translate(96 ' + (yy + 6) + ') scale(.32 .56)">' + txt(0, 0, r[0], 20, "#2a3a44", 800, "start") + '</g>';
    g += '<rect x="36" y="' + (yy + 9) + '" width="44" height="9" rx="2" fill="#dde6ea"/><rect x="36" y="' + (yy + 9) + '" width="' + f(44 * r[3] * k) + '" height="9" rx="2" fill="' + r[1] + '"/>';
    g += '<g transform="translate(37 ' + (yy + 5.5) + ') scale(.3 .52)">' + txt(0, 0, (r[2] * k).toFixed(1) + " kg", 17, r[1], 800, "start", "'Noto Serif'") + '</g>';
  });
  return g;
}

// ════════ 5. A THIGH IN CROSS-SECTION (after MRI slices of the mid-thigh): skin, the fat under it with its septa, the
// fascia, the four quadriceps heads in front, the hamstrings behind, the adductors inside, the femur (cortex and marrow)
// and the femoral artery and vein. Drawn as a thick slice (a disc with its side band). o.cur 0..1 runs sparks; o.water dots.
var THIGH = (function () {   // outlines, in local units of a slice about 300 wide (front at the top, inside on the left)
  var out = [], i, n = 60; for (i = 0; i < n; i++) { var a = i / n * Math.PI * 2, r = 150 + 10 * Math.cos(2 * a) - 8 * Math.sin(a) + 6 * Math.cos(3 * a + .4); out.push([Math.cos(a) * r * 1.02, Math.sin(a) * r * .94]); }
  var fas = out.map(function (p, i) { var a = i / n * Math.PI * 2, k = .78 + .05 * Math.sin(a * 2 + 1) - .04 * Math.cos(a); return [p[0] * k, p[1] * k]; });
  return { skin: out, fascia: fas };
})();
function thighCut(x, y, s, o) {
  o = o || {}; var t = now(), g = "", th = 34;
  // the side band of the slice (the thigh goes on below the cut)
  var band = THIGH.skin.map(function (p) { return [p[0], p[1] + th]; });
  g += shadow(0, 176, 170, 18, .25);
  g += '<path d="' + CR(band, true) + '" fill="' + C.SKIND + '" stroke="' + INK + '" stroke-width="2.4"/>';
  g += '<path d="M' + f(-156) + ' ' + f(0) + ' L' + f(-156) + ' ' + f(th) + ' A156 145 0 0 0 156 ' + th + ' L156 0 Z" fill="' + C.SKIN + '" opacity=".9"/>';
  for (i = 0; i < 26; i++) { var a = Math.PI * (i / 25); g += lin([Math.cos(a) * 154, Math.sin(a) * 141 + 4], [Math.cos(a) * 154, Math.sin(a) * 141 + th - 2], C.SKIND, 1, ' opacity=".5"'); }
  g += hatchBand([[60, 150], [150, 70]], 26, .5);
  // the cut face: skin, then fat with lobules and septa
  g += solid(THIGH.skin, C.SKINL, 2.6, "ibs");
  var fatR = THIGH.skin.map(function (p) { return [p[0] * .965, p[1] * .962]; });
  g += '<path d="' + CR(fatR, true) + '" fill="' + C.FAT + '" stroke="' + C.FATD + '" stroke-width="1.4"/>';
  g += clipTo(fatR, (function () { var q = ""; for (var j = 0; j < 140; j++) { var a = rnd(j) * Math.PI * 2, rr = 118 + rnd(j + 50) * 34, cx = Math.cos(a) * rr * 1.02, cy = Math.sin(a) * rr * .94, r0 = 6 + rnd(j + 99) * 7;
      q += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r0) + '" fill="' + C.FATL + '" stroke="' + C.FATD + '" stroke-width=".8" opacity=".85"/>'; }
    for (j = 0; j < 30; j++) { var a2 = j / 30 * Math.PI * 2 + rnd(j) * .2; q += lin([Math.cos(a2) * 112, Math.sin(a2) * 104], [Math.cos(a2 + .05) * 156, Math.sin(a2 + .05) * 146], C.FATD, 1, ' opacity=".55"'); }
    return q; })());
  // the fascia and the muscle groups inside it
  g += '<path d="' + CR(THIGH.fascia, true) + '" fill="' + C.MUSD + '" stroke="' + INK + '" stroke-width="2"/>';
  var groups = [   // centre, radii, rotation, colour shade: quadriceps (rectus, vastus lateralis, medialis, intermedius), hamstrings ×3, adductors ×2, sartorius, gracilis
    [10, -78, 40, 30, 0, 0], [80, -30, 44, 52, 25, 1], [-62, -50, 36, 40, -20, 1], [16, -22, 46, 24, 0, 2], [60, 62, 34, 36, 0, 1], [18, 88, 30, 26, 0, 0], [-28, 70, 32, 30, 0, 2], [-80, 16, 34, 44, 10, 0], [-58, 70, 22, 20, 0, 1], [-104, -18, 12, 16, 0, 2], [-104, 50, 12, 14, 0, 0]];
  var shade = [C.MUS, "#a93f37", "#c25a4f"];
  groups.forEach(function (m, j) { var pts = []; for (var q = 0; q < 22; q++) { var a = q / 22 * Math.PI * 2, rr = 1 + .08 * Math.sin(a * 3 + j); pts.push([m[0] + Math.cos(a) * m[2] * rr, m[1] + Math.sin(a) * m[3] * rr]); }
    var rot = m[4] * Math.PI / 180; pts = pts.map(function (p) { var dx = p[0] - m[0], dy = p[1] - m[1]; return [m[0] + dx * Math.cos(rot) - dy * Math.sin(rot), m[1] + dx * Math.sin(rot) + dy * Math.cos(rot)]; });
    g += clipTo(THIGH.fascia, solid(pts, shade[m[5]], 1.4, "ibs") + clipTo(pts, (function () { var d = ""; for (var u = 0; u < 34; u++) d += '<circle cx="' + f(m[0] + (rnd(u + j * 40) - .5) * m[2] * 1.8) + '" cy="' + f(m[1] + (rnd(u + j * 40 + 7) - .5) * m[3] * 1.8) + '" r="' + f(1.6 + rnd(u) * 1.6) + '" fill="' + C.MUSD + '" opacity=".45"/>'; return d; })()));
  });
  // the femur: cortex ring, marrow, a little posterior ridge (linea aspera)
  g += solid([[-30, -2], [-22, -24], [0, -32], [24, -24], [32, -2], [22, 22], [6, 30], [0, 38], [-8, 30], [-26, 20]], C.BONE, 2.2, "ibs");
  g += solid([[-17, -2], [-12, -16], [0, -20], [13, -15], [18, -2], [11, 13], [0, 17], [-12, 12]], C.MARROW, 1.4, "ibs");
  // the femoral artery and vein (medial, between the adductors and sartorius)
  g += ell(-74, -12, 9, 8, "#c0392b", 1.6) + ell(-74, -12, 4, 3.5, "#7b1e16", 0) + ell(-60, -4, 11, 9, "#4a6f8a", 1.6);
  // water: blue dots in the muscle, few in the fat; the current: sparks racing round the muscle, crawling in the fat
  if (o.water) for (var w2 = 0; w2 < 70; w2++) { var a3 = rnd(w2 + 500) * Math.PI * 2, rr3 = rnd(w2 + 600) * 100; g += '<circle cx="' + f(Math.cos(a3) * rr3) + '" cy="' + f(Math.sin(a3) * rr3 * .9) + '" r="2.4" fill="' + C.WATERL + '" stroke="' + C.WATERD + '" stroke-width=".8" opacity="' + f(o.water) + '"/>'; }
  if (o.cur) for (var c = 0; c < 10; c++) { var ph = (t * .6 + c / 10) % 1, a4 = ph * Math.PI * 2 + c, r4 = 60 + 30 * Math.sin(c); g += '<circle cx="' + f(Math.cos(a4) * r4) + '" cy="' + f(Math.sin(a4) * r4 * .9) + '" r="5" fill="url(#ibspark)" opacity="' + f(o.cur) + '"/>'; }
  return place(x, y, s, g);
}

// ════════ 6. MUSCLE (after an anatomical cut of skeletal muscle: the belly in its sheath, fascicles in the cut end, fibres pulled
// out with their stripes and nuclei) and FAT (after light micrographs and a 3D render of white adipose tissue: packed round
// adipocytes, each one big lipid droplet, a thin rim and a nucleus squeezed to the edge, a capillary between them) ════════
function muscleBlock(x, y, s, o) {
  o = o || {}; var t = now(), g = "";
  // the belly: a tapering spindle, cut square at the right, fibres along it
  var belly = [[-230, -40], [-150, -78], [-40, -96], [60, -96], [120, -92], [126, -60], [128, 0], [126, 60], [120, 92], [60, 96], [-40, 94], [-150, 72], [-230, 34], [-262, 0]];
  g += shadow(-40, 120, 230, 14, .25);
  g += solid(belly, C.MUS, 2.6, "ibs");
  g += clipTo(belly, (function () { var d = ""; for (var i = 0; i < 26; i++) { var yy = -92 + i * 7.4; d += '<path d="M-270 ' + f(yy * .4) + ' Q-120 ' + f(yy * 1.02) + ' 130 ' + f(yy) + '" stroke="' + (i % 2 ? C.MUSD : C.MUSL) + '" stroke-width="' + (i % 2 ? 1.4 : 1) + '" fill="none" opacity=".6"/>'; } return d; })());
  g += hatchBand([[-200, 60], [-40, 88], [110, 86]], 20, .55);
  // the tendon into the bone at the left
  g += solid([[-262, 0], [-300, -8], [-340, -10], [-344, 8], [-300, 10]], "#efe3cf", 2, "ibs") + lin([-336, -2], [-268, -1], "#cdbb9a", 1.2);
  // the cut end: an ellipse packed with fascicles (each with fibre dots and its perimysium)
  g += ell(126, 0, 34, 96, "#f0d2c0", 2.4);
  var fp = [[126, -62, 16, 26], [132, -14, 18, 26], [124, 36, 16, 24], [116, 74, 12, 16], [140, 70, 8, 14], [110, -24, 9, 20], [112, 12, 9, 18], [140, 18, 9, 18]];
  fp.forEach(function (q, j) { g += ell(q[0], q[1], q[2] * .55, q[3], C.MUS, 1.2); for (var u = 0; u < 9; u++) g += '<circle cx="' + f(q[0] + (rnd(u + j * 9) - .5) * q[2] * .8) + '" cy="' + f(q[1] + (rnd(u + j * 9 + 3) - .5) * q[3] * 1.5) + '" r="1.6" fill="' + C.MUSD + '"/>'; });
  // three fibres pulled out of the cut, striated, with nuclei
  [[-18, 0], [20, 1], [52, 2]].forEach(function (q, j) { var y0 = q[0];
    var fb = [[140, y0 - 6], [240, y0 - 8 - j * 10], [330, y0 - 14 - j * 22], [334, y0 - 2 - j * 22], [244, y0 + 4 - j * 10], [140, y0 + 6]];
    g += solid(fb, C.MUSL, 1.6, "ibs");
    for (var u = 0; u < 22; u++) { var k = u / 22, ax = lerp(150, 326, k), ay = lerp(y0, y0 - 8 - j * 22, k); g += lin([ax, ay - 6], [ax + 2, ay + 6], C.MUSD, .9, ' opacity=".7"'); }
    g += ell(lerp(150, 326, .4), lerp(y0, y0 - 8 - j * 22, .4) - 3, 5, 2, "#4a6f8a", .8) + ell(lerp(150, 326, .75), lerp(y0, y0 - 8 - j * 22, .75) + 3, 5, 2, "#4a6f8a", .8);
  });
  // water in it (drops between the fibres) and the current racing along the fibres
  if (o.water) for (var w = 0; w < 26; w++) g += drop(-200 + rnd(w + 70) * 310, -70 + rnd(w + 80) * 140, 5 + rnd(w) * 3, o.water);
  if (o.cur) for (var c = 0; c < 9; c++) { var ph = (t * .9 + c / 9) % 1, yy2 = -64 + c * 16; g += spark(lerp(-240, 120, ph), yy2 * (1 - .3 * (1 - ph)), 9, o.cur) + lin([lerp(-240, 120, ph) - 40, yy2 * (1 - .3 * (1 - ph))], [lerp(-240, 120, ph) - 8, yy2 * (1 - .3 * (1 - ph))], C.CUR, 2.4, ' opacity="' + f(.6 * o.cur) + '"'); }
  return place(x, y, s, g);
}
function drop(cx, cy, r, op) { return '<path d="M' + f(cx) + ' ' + f(cy - r * 1.6) + ' Q' + f(cx + r) + ' ' + f(cy - r * .2) + ' ' + f(cx + r) + ' ' + f(cy + r * .3) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(cx - r) + ' ' + f(cy + r * .3) + ' Q' + f(cx - r) + ' ' + f(cy - r * .2) + ' ' + f(cx) + ' ' + f(cy - r * 1.6) + ' Z" fill="' + C.WATER + '" stroke="' + C.WATERD + '" stroke-width="1" opacity="' + f(op == null ? 1 : op) + '"/><circle cx="' + f(cx - r * .35) + '" cy="' + f(cy - r * .1) + '" r="' + f(r * .25) + '" fill="#fff" opacity="' + f(.8 * (op == null ? 1 : op)) + '"/>'; }
function spark(cx, cy, r, op) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * 1.8) + '" fill="url(#ibspark)" opacity="' + f(op) + '"/><path d="M' + f(cx - r * .3) + ' ' + f(cy - r * .9) + ' L' + f(cx + r * .4) + ' ' + f(cy - r * .1) + ' L' + f(cx - r * .1) + ' ' + f(cy + r * .05) + ' L' + f(cx + r * .3) + ' ' + f(cy + r * .9) + '" stroke="#fff" stroke-width="1.6" fill="none" opacity="' + f(op) + '"/>'; }
// adipocytes packed like soap bubbles: a jittered grid of centres, each cell a rounded polygon toward its neighbours
function fatTissue(x, y, s, o) {
  o = o || {}; var t = now(), g = "", W = o.w || 520, H = o.h || 420, R = o.r || 46;
  var cells = []; for (var r = 0; r * R * 1.6 < H + R; r++) for (var c = 0; c * R * 1.85 < W + R; c++) { var i = cells.length; cells.push([-W / 2 + c * R * 1.85 + (r % 2) * R * .92 + (rnd(i) - .5) * R * .35, -H / 2 + r * R * 1.6 + (rnd(i + 40) - .5) * R * .3, R * (.88 + rnd(i + 90) * .22)]); }
  g += '<rect x="' + (-W / 2) + '" y="' + (-H / 2) + '" width="' + W + '" height="' + H + '" fill="#f6e7c7"/>';
  // a capillary snaking between the cells with red cells in it
  var cap = [[-W / 2, -20], [-W / 4, 30], [0, -10], [W / 4, 40], [W / 2, 0]];
  g += line(cap, "#9c2f28", 12) + line(cap, "#d9544a", 8);
  for (var b = 0; b < 12; b++) { var p = along(cap, (b / 12 + t * .05) % 1); g += ell(p[0], p[1], 4.5, 3, "#b3352d", .6); }
  cells.forEach(function (q, i) { var pts = []; for (var a = 0; a < 18; a++) { var an = a / 18 * Math.PI * 2, rr = q[2] * (1 + .06 * Math.sin(an * 3 + i)) + alive(t, i + a * .1, .8, 1.2); pts.push([q[0] + Math.cos(an) * rr, q[1] + Math.sin(an) * rr * .92]); }
    g += solid(pts, C.FAT, 1.8, "ibv");
    var hl = pts.map(function (p) { return [q[0] + (p[0] - q[0]) * .82, q[1] + (p[1] - q[1]) * .82]; });
    g += '<path d="' + CR(hl, true) + '" fill="none" stroke="' + C.FATL + '" stroke-width="2" opacity=".8"/>';
    var na = rnd(i + 7) * Math.PI * 2; g += '<path d="M' + f(q[0] + Math.cos(na - .35) * q[2] * .86) + ' ' + f(q[1] + Math.sin(na - .35) * q[2] * .8) + ' Q' + f(q[0] + Math.cos(na) * q[2] * 1.02) + ' ' + f(q[1] + Math.sin(na) * q[2] * .96) + ' ' + f(q[0] + Math.cos(na + .35) * q[2] * .86) + ' ' + f(q[1] + Math.sin(na + .35) * q[2] * .8) + ' Q' + f(q[0] + Math.cos(na) * q[2] * .88) + ' ' + f(q[1] + Math.sin(na) * q[2] * .82) + ' ' + f(q[0] + Math.cos(na - .35) * q[2] * .86) + ' ' + f(q[1] + Math.sin(na - .35) * q[2] * .8) + '" fill="#7a5a9a" stroke="' + INK + '" stroke-width=".8"/>';   // the nucleus pressed to the rim
    g += '<ellipse cx="' + f(q[0] - q[2] * .32) + '" cy="' + f(q[1] - q[2] * .34) + '" rx="' + f(q[2] * .22) + '" ry="' + f(q[2] * .12) + '" fill="#fff" opacity=".55" transform="rotate(-30 ' + f(q[0] - q[2] * .32) + ' ' + f(q[1] - q[2] * .34) + ')"/>';
  });
  // the current crawling: a few sparks that move slowly and stop at cell walls, with little × marks
  if (o.cur) for (var c2 = 0; c2 < 5; c2++) { var ph = (t * .12 + c2 / 5) % 1, sx = lerp(-W / 2, -W / 2 + W * .45, ph), sy = -H / 2 + 60 + c2 * (H - 120) / 4; g += spark(sx, sy, 7, o.cur * (1 - ph * .7)); }
  return place(x, y, s, clipD('M' + (-W / 2) + ' ' + (-H / 2) + ' h' + W + ' v' + H + ' h' + (-W) + ' Z', g));
}

// ════════ 7. THE ANALOGY: A CAR ON ASPHALT, A CAR STUCK IN SAND (a hatchback traced from a side photo: bonnet, A-pillar,
// roof, hatch, wheel arches, doors, windows, mirror, lights, tyres with alloy rims) ════════
function car(x, y, s, o) {
  o = o || {}; var t = now(), g = "", spin = (o.spin || 0) * 360, sink = o.sink || 0;
  var body = [[-150, -18], [-148, -44], [-132, -54], [-80, -60], [-52, -98], [-20, -108], [52, -108], [92, -100], [128, -64], [150, -58], [156, -40], [154, -16], [130, -14], [126, -34], [112, -48], [84, -48], [70, -34], [66, -14], [-70, -14], [-74, -34], [-88, -48], [-116, -48], [-130, -34], [-134, -18]];
  g += shadow(0, 4, 150, 8, .35);
  g += solid(body, o.col || "#b5473a", 2.4, "ibs");
  g += box([[-46, -94], [-20, -102], [20, -102], [20, -64], [-62, -62]], "#cfe0e8", 1.8, 4) + box([[26, -102], [50, -102], [84, -96], [114, -66], [26, -64]], "#cfe0e8", 1.8, 4);   // windows
  g += '<path d="M-40 -96 L-20 -100 L-36 -66 L-50 -66 Z" fill="#fff" opacity=".5"/><path d="M34 -100 L48 -100 L32 -66 L28 -66 Z" fill="#fff" opacity=".5"/>';
  g += lin([22, -102], [22, -16], INK, 1.8) + lin([-64, -60], [-68, -16], INK, 1.4) + lin([116, -62], [118, -18], INK, 1.4) + lin([-6, -54], [10, -54], INK, 2.4) + lin([66, -54], [80, -54], INK, 2.4);   // door lines and handles
  g += '<path d="M-60 -64 L-72 -70 L-74 -62 L-62 -58 Z" fill="' + (o.col || "#b5473a") + '" stroke="' + INK + '" stroke-width="1.4"/>';   // mirror
  g += box([[-150, -40], [-138, -46], [-130, -40], [-148, -34]], "#f6e7a8", 1.2, 2) + box([[146, -54], [154, -52], [155, -40], [146, -42]], "#d9544a", 1.2, 2);   // lights
  g += hatchBand([[-140, -22], [150, -22]], 10, .6);
  [[-102, -14], [98, -14]].forEach(function (w) { var cx = w[0], cy = w[1] + 0;
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="31" fill="url(#ibrub)" stroke="' + INK + '" stroke-width="2.2"/><circle cx="' + cx + '" cy="' + cy + '" r="19" fill="url(#ibsteel)" stroke="' + INK + '" stroke-width="1.6"/>';
    for (var k = 0; k < 5; k++) { var a = (k / 5 * 360 + spin) * Math.PI / 180; g += lin([cx + Math.cos(a) * 5, cy + Math.sin(a) * 5], [cx + Math.cos(a) * 17, cy + Math.sin(a) * 17], "#6d757b", 3.2); }
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#4a5055" stroke="' + INK + '" stroke-width="1"/>';
    for (var k2 = 0; k2 < 16; k2++) { var a2 = (k2 / 16 * 360 + spin) * Math.PI / 180; g += lin([cx + Math.cos(a2) * 26, cy + Math.sin(a2) * 26], [cx + Math.cos(a2) * 30, cy + Math.sin(a2) * 30], "#111", 1.6); }
  });
  return place(x, y + sink * 26, s, g, o.tilt || 0);
}
function carRoads(x, y, s, o) {
  o = o || {}; var t = now(), g = "", ph = (t * .5) % 1;
  // top: asphalt with a dashed centre line, the car moving fast (speed lines, wheel spin)
  g += box([[-300, -60], [300, -60], [300, 40], [-300, 40]], "#55524d", 2.4, 2);
  for (var i = 0; i < 260; i++) g += '<circle cx="' + f(-296 + rnd(i) * 592) + '" cy="' + f(-56 + rnd(i + 3) * 92) + '" r=".9" fill="' + (i % 2 ? "#7a766f" : "#3a3733") + '"/>';
  for (var d = 0; d < 7; d++) { var dx = ((d * 100 - ph * 400) % 700 + 700) % 700 - 330; g += '<rect x="' + f(dx) + '" y="-12" width="54" height="7" fill="#f4ead2"/>'; }
  g += car(40, -14, .8, { spin: t * 3, col: "#b5473a" });
  for (var k = 0; k < 4; k++) g += lin([-170 - k * 18, -100 + k * 18], [-110 - k * 10, -100 + k * 18], INK, 2, ' opacity=".5"');
  // bottom: a sand dune, the car sunk to its hubs, sand thrown back from a spinning wheel
  var sy = 200;
  g += '<path d="M-300 ' + (sy + 40) + ' Q-200 ' + (sy - 10) + ' -60 ' + (sy + 6) + ' Q80 ' + (sy + 20) + ' 160 ' + (sy - 6) + ' Q240 ' + (sy - 24) + ' 300 ' + (sy + 4) + ' L300 ' + (sy + 120) + ' L-300 ' + (sy + 120) + ' Z" fill="#e2c48e" stroke="' + INK + '" stroke-width="2.4"/>';
  for (var j = 0; j < 220; j++) g += '<circle cx="' + f(-296 + rnd(j + 900) * 592) + '" cy="' + f(sy + 20 + rnd(j + 901) * 96) + '" r="1" fill="#b99a62" opacity=".8"/>';
  g += hatchBand([[-300, sy + 110], [300, sy + 110]], 20, .4);
  g += car(10, sy + 46, .8, { spin: t * 4, col: "#4a6f8a", tilt: -4 });
  g += '<path d="M-300 ' + (sy + 52) + ' Q-150 ' + (sy + 18) + ' -40 ' + (sy + 30) + ' Q90 ' + (sy + 40) + ' 300 ' + (sy + 30) + ' L300 ' + (sy + 120) + ' L-300 ' + (sy + 120) + ' Z" fill="#e8cf9d" stroke="' + INK + '" stroke-width="2"/>';   // the sand in front of the wheels
  for (var q = 0; q < 18; q++) { var p = (t * 1.4 + q / 18) % 1, ax = -76 - p * 90, ay = sy + 20 - Math.sin(p * Math.PI) * 60 - rnd(q) * 20; g += '<circle cx="' + f(ax) + '" cy="' + f(ay) + '" r="' + f(2 + rnd(q + 5) * 2) + '" fill="#c9a46a" opacity="' + f(1 - p) + '"/>'; }
  return place(x, y, s, g);
}

// ════════ 8. THE BODY FROM THE FRONT, WITH THE CURRENT'S PATH (the shared person kit; grips in both hands, arms a little out) ════════
// o.path: list of segment names to light: "ra" right arm, "la", "tr" trunk, "rl" right leg, "ll"; o.k 0..1 how far the light has run;
// o.seg: colour each segment and show its number; o.water 0..1 fills the body with salty water to that height
function bodyFront(x, y, s, o) {
  o = o || {}; var t = now(), g = "";
  var pose = { x: 0, y: 0, s: 1, outfit: "gym", breath: .5 + .5 * Math.sin(t * 1.6), arms: [{ rel: [-26, 128], bend: 1, hand: "fist" }, { rel: [26, 128], bend: -1, hand: "fist" }], face: o.face || { mouth: "neutral", eyes: 1 } };
  var P = PERSON.front(pose), J = P.joints;
  g += shadow(0, 212, 70, 9, .3);
  g += o.ghost ? '<g opacity="' + o.ghost + '">' + P.svg + '</g>' : P.svg;
  // grips in the fists
  [0, 1].forEach(function (i) { var w = J.wr[i]; g += grip(w[0] + (i ? 6 : -6), w[1] - 12, 1, 90).svg; });
  // the water inside the body: a blue fill clipped to a body silhouette, salt crystals sparkling
  if (o.water) { var lvl = 200 - 420 * o.water;
    var sil = [J.wr[0], J.el[0], J.sh[0], [J.sh[0][0] + 6, J.sh[0][1] - 18], [0, J.sh[0][1] - 26], [J.sh[1][0] - 6, J.sh[1][1] - 18], J.sh[1], J.el[1], J.wr[1], [J.hip[1][0] + 18, J.hip[1][1] - 20], J.knee[1], J.ankle[1], [J.ankle[1][0] - 6, J.ankle[1][1]], [6, J.hip[0][1] + 20], [J.ankle[0][0] + 6, J.ankle[0][1]], J.ankle[0], J.knee[0], [J.hip[0][0] - 18, J.hip[0][1] - 20]];
    var lim = function (a, b, w) { return '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' L' + f(b[0]) + ' ' + f(b[1]) + '" stroke="#000" stroke-width="' + w + '" stroke-linecap="round"/>'; };
    var mask = lim(J.sh[0], J.el[0], 24) + lim(J.el[0], J.wr[0], 18) + lim(J.sh[1], J.el[1], 24) + lim(J.el[1], J.wr[1], 18) + lim(J.hip[0], J.knee[0], 34) + lim(J.knee[0], J.ankle[0], 24) + lim(J.hip[1], J.knee[1], 34) + lim(J.knee[1], J.ankle[1], 24) +
      '<rect x="' + f(J.sh[0][0] - 4) + '" y="' + f(J.sh[0][1] - 8) + '" width="' + f(J.sh[1][0] - J.sh[0][0] + 8) + '" height="' + f(J.hip[0][1] - J.sh[0][1] + 24) + '" rx="22"/>' + '<ellipse cx="' + f(J.head[0]) + '" cy="' + f(J.head[1]) + '" rx="24" ry="29"/>';
    g += '<mask id="ibwat" maskUnits="userSpaceOnUse" x="-300" y="-300" width="600" height="700"><g>' + mask.replace(/#000/g, "#fff").replace(/<rect /, '<rect fill="#fff" ').replace(/<ellipse /, '<ellipse fill="#fff" ') + '</g></mask>';
    g += '<g mask="url(#ibwat)"><rect x="-120" y="' + f(lvl) + '" width="240" height="420" fill="' + C.WATER + '" opacity=".62"/>' +
      '<path d="M-120 ' + f(lvl) + ' Q-60 ' + f(lvl - 6 + alive(t, 1, 3)) + ' 0 ' + f(lvl) + ' T120 ' + f(lvl) + '" stroke="#e8f4fa" stroke-width="2.4" fill="none"/>';
    for (var k = 0; k < 40; k++) { var sx = -70 + rnd(k + 300) * 140, sy = lvl + 10 + rnd(k + 301) * (200 - lvl); g += '<rect x="' + f(sx) + '" y="' + f(sy + alive(t, k, 2)) + '" width="3" height="3" fill="#fff" transform="rotate(45 ' + f(sx) + ' ' + f(sy) + ')" opacity=".9"/>'; }
    g += '</g>';
  }
  // segment colours and numbers
  if (o.seg) { var SG = segPaths(J), cols = { ra: "#c0544a", la: "#d9766a", tr: "#4a6f8a", rl: "#5e653a", ll: "#7d8a4f" };
    Object.keys(SG).forEach(function (n) { g += '<path d="' + SG[n] + '" stroke="' + cols[n] + '" stroke-width="' + (n === "tr" ? 54 : n[1] === "a" ? 18 : 28) + '" stroke-linecap="round" fill="none" opacity="' + f(.55 * o.seg) + '"/>'; });
  }
  // the current's path: a glowing blue line with sparks running along it
  if (o.path) { var SG2 = segPaths(J, true), d = o.path.map(function (n) { return SG2[n]; }).join(" ");
    g += '<path d="' + d + '" stroke="' + C.CUR + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".35" pathLength="1" stroke-dasharray="' + f(o.k == null ? 1 : o.k) + ' 1"/>';
    g += '<path d="' + d + '" stroke="' + C.CURL + '" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="6 7" stroke-dashoffset="' + f(-t * 40) + '" opacity=".95"/>';
  }
  return { svg: place(x, y, s, g), J: J };
}
// the five segments as stroke paths through the joints (for colour), or one path hand → foot pieces (for the current)
function segPaths(J, run) {
  var M = function (p) { return f(p[0]) + ' ' + f(p[1]); }, mid = [0, (J.sh[0][1] + J.hip[0][1]) / 2];
  if (run) return { ra: 'M' + M(J.wr[0]) + ' L' + M(J.el[0]) + ' L' + M(J.sh[0]), la: 'M' + M(J.wr[1]) + ' L' + M(J.el[1]) + ' L' + M(J.sh[1]),
    tr: 'M' + M(J.sh[0]) + ' Q' + M([J.sh[0][0] + 20, mid[1]]) + ' ' + M(J.hip[0]), trl: 'M' + M(J.sh[1]) + ' Q' + M([J.sh[1][0] - 20, mid[1]]) + ' ' + M(J.hip[1]),
    rl: 'M' + M(J.hip[0]) + ' L' + M(J.knee[0]) + ' L' + M(J.ankle[0]), ll: 'M' + M(J.hip[1]) + ' L' + M(J.knee[1]) + ' L' + M(J.ankle[1]) };
  return { ra: 'M' + M(J.wr[0]) + ' L' + M(J.el[0]) + ' L' + M(J.sh[0]), la: 'M' + M(J.wr[1]) + ' L' + M(J.el[1]) + ' L' + M(J.sh[1]),
    tr: 'M' + M([0, J.sh[0][1] + 18]) + ' L' + M([0, J.hip[0][1] - 6]), rl: 'M' + M(J.hip[0]) + ' L' + M(J.knee[0]) + ' L' + M(J.ankle[0]), ll: 'M' + M(J.hip[1]) + ' L' + M(J.knee[1]) + ' L' + M(J.ankle[1]) };
}

// ════════ 9. CELLS AS WATER BALLOONS (a membrane of lipid beads, the water inside with a nucleus, the water between cells);
// the slow wave goes round them, the fast wave goes through ════════
function cellsField(x, y, s, o) {
  o = o || {}; var t = now(), g = "", W = 560, H = 420, mode = o.mode || "both";
  g += '<rect x="' + (-W / 2) + '" y="' + (-H / 2) + '" width="' + W + '" height="' + H + '" fill="#d6e8f1"/>';
  for (var i = 0; i < 90; i++) g += '<circle cx="' + f(-W / 2 + rnd(i + 40) * W) + '" cy="' + f(-H / 2 + rnd(i + 41) * H) + '" r="1.6" fill="' + C.WATERD + '" opacity=".35"/>';   // the water between the cells
  var cells = [[-200, -120], [-60, -130], [80, -118], [215, -128], [-140, 0], [0, 4], [140, -4], [-210, 124], [-70, 128], [70, 124], [210, 128], [270, 10], [-270, 4]];
  cells.forEach(function (q, j) { var r = 58 + rnd(j) * 6, pts = []; for (var a = 0; a < 24; a++) { var an = a / 24 * Math.PI * 2, rr = r * (1 + .05 * Math.sin(an * 3 + j) + .02 * Math.sin(t * 2 + an * 2 + j)); pts.push([q[0] + Math.cos(an) * rr * 1.08, q[1] + Math.sin(an) * rr * .86]); }
    g += solid(pts, "#a9d0e4", 2.4, "ibv");
    var inner = pts.map(function (p) { return [q[0] + (p[0] - q[0]) * .9, q[1] + (p[1] - q[1]) * .9]; });
    g += '<path d="' + CR(inner, true) + '" fill="none" stroke="#e6c96e" stroke-width="2" stroke-dasharray="1.5 3" opacity=".9"/>';   // the lipid layer of the membrane
    g += ell(q[0] + 12, q[1] + 6, 17, 14, "#8d77b0", 1.6) + ell(q[0] + 16, q[1] + 3, 5, 4, "#5f4a85", 0);
    g += '<ellipse cx="' + f(q[0] - r * .45) + '" cy="' + f(q[1] - r * .4) + '" rx="' + f(r * .22) + '" ry="' + f(r * .1) + '" fill="#fff" opacity=".7" transform="rotate(-30 ' + f(q[0] - r * .45) + ' ' + f(q[1] - r * .4) + ')"/>';
  });
  // the slow wave: a long gentle wave weaving in the gaps; the fast wave: a tight one straight through the middle row
  if (mode !== "fast" && mode !== "none") { var d = "M" + (-W / 2) + " -62"; for (var xx = -W / 2; xx <= W / 2; xx += 6) d += " L" + xx + " " + f(-62 + 14 * Math.sin(xx / 70 * Math.PI)); g += '<path d="' + d + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="' + f(o.k == null ? 2000 : o.k * 2000) + ' 2000"/>'; }
  if (mode !== "slow" && mode !== "none") { var d2 = "M" + (-W / 2) + " 4"; for (var x2 = -W / 2; x2 <= W / 2; x2 += 2) d2 += " L" + x2 + " " + f(4 + 12 * Math.sin(x2 / 11 * Math.PI)); g += '<path d="' + d2 + '" stroke="' + C.CUR + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="' + f(o.k2 == null ? 4000 : o.k2 * 4000) + ' 4000"/>'; }
  return place(x, y, s, clipD('M' + (-W / 2) + ' ' + (-H / 2) + ' h' + W + ' v' + H + ' h' + (-W) + ' Z', g));
}

// ════════ 10. THE SUM (a flat chart: kept flat) — your weight on the scale = water + the rest of the lean body + fat ════════
function stackChart(x, y, s, o) {
  o = o || {}; var k = o.k == null ? 3 : o.k, g = '<g data-flat="1">', W = 150, B = 160, h = function (v) { return v * 4.2; };
  var parts = [[44.1, C.WATER, "مية", "44.1"], [16.1, "#b9a77a", "بروتين ومعادن", "16.1"], [18.6, C.FAT, "دهون", "18.6"]];
  var yy = B;
  parts.forEach(function (p, i) { if (i >= k) return; var ph = h(p[0]); yy -= ph;
    g += '<rect x="' + (-W / 2) + '" y="' + f(yy) + '" width="' + W + '" height="' + f(ph) + '" fill="' + p[1] + '" stroke="' + INK + '" stroke-width="2.4"/>' +
      (i === 2 ? '<rect x="' + (-W / 2) + '" y="' + f(yy) + '" width="' + W + '" height="' + f(ph) + '" fill="url(#ibh)"/>' : '') +
      txt(0, yy + ph / 2 + 10, p[3], 30, i === 0 ? "#fff" : INK, 800, "middle", "'Noto Serif'") + txt(W / 2 + 18, yy + ph / 2 + 8, p[2], 24, i === 0 ? C.WATERD : i === 2 ? "#a77a12" : OLIVE, 800, "end");
  });
  g += lin([-W / 2 - 30, B], [W / 2 + 30, B], INK, 3);
  if (k >= 3) g += txt(0, B - h(78.8) - 14, "على الميزان: 78.8 kg", 24, INK, 800, "middle");
  if (o.brace) g += '<path d="M' + (-W / 2 - 16) + ' ' + B + ' Q' + (-W / 2 - 30) + ' ' + f(B - h(30)) + ' ' + (-W / 2 - 24) + ' ' + f(B - h(60.2) / 2) + ' Q' + (-W / 2 - 30) + ' ' + f(B - h(45)) + ' ' + (-W / 2 - 16) + ' ' + f(B - h(60.2)) + '" stroke="' + OLIVE + '" stroke-width="3" fill="none"/>' + txt(-W / 2 - 36, B - h(30), "من غير دهون", 22, OLIVE, 800, "start");
  return place(x, y, s, g + '</g>');
}

// ════════ 11. THE GULP OF WATER (a torso cut-away: oesophagus, the stomach traced from an anatomy plate — fundus, body,
// greater curve, the pylorus into the duodenum — with the water sloshing in it, and the current's path that runs down the
// arm and leg without going through it) ════════
function stomach(x, y, s, o) {
  o = o || {}; var t = now(), g = "", lv = o.level == null ? .7 : o.level;
  var st = [[-8, -96], [4, -86], [30, -92], [58, -84], [76, -60], [80, -24], [70, 14], [48, 44], [18, 62], [-16, 70], [-44, 66], [-62, 54], [-60, 40], [-40, 40], [-16, 38], [12, 26], [30, 4], [36, -22], [24, -50], [4, -64], [-8, -74]];
  g += solid([[-14, -170], [-2, -170], [-2, -92], [-14, -92]], "#e9a3a0", 1.8, "ibs");   // the oesophagus
  g += solid(st, "#e79a93", 2.6, "ibs");
  var inner = st.map(function (p) { return [p[0] * .86 + 6, p[1] * .86 - 2]; }), top = 70 - lv * 150;
  g += clipTo(inner, '<rect x="-80" y="' + f(top + alive(t, 2, 2)) + '" width="180" height="200" fill="' + C.WATER + '" opacity=".85"/><path d="M-80 ' + f(top) + ' Q-20 ' + f(top - 8 + alive(t, 1, 4, 2.5)) + ' 30 ' + f(top) + ' T120 ' + f(top) + '" stroke="#e8f4fa" stroke-width="3" fill="none"/>' +
    (function () { var b = ""; for (var i = 0; i < 9; i++) { var p = (t * .3 + i / 9) % 1; b += '<circle cx="' + f(-20 + rnd(i) * 60) + '" cy="' + f(60 - p * (60 - top)) + '" r="' + f(2 + rnd(i + 3) * 3) + '" fill="none" stroke="#e8f4fa" stroke-width="1.2" opacity="' + f(1 - p) + '"/>'; } return b; })());
  for (var r = 0; r < 7; r++) g += '<path d="M' + f(-30 + r * 14) + ' ' + f(-60 + r * 6) + ' Q' + f(-10 + r * 14) + ' ' + f(-20 + r * 8) + ' ' + f(-40 + r * 16) + ' ' + f(30 + r * 4) + '" stroke="#c46f69" stroke-width="1.4" fill="none" opacity=".45"/>';   // rugae
  g += solid([[-62, 54], [-90, 60], [-110, 78], [-104, 92], [-84, 80], [-60, 70]], "#e7a59e", 2, "ibs");   // pylorus into the duodenum
  return place(x, y, s, g);
}

// ════════ 12. A SMALL BATHROOM SCALE'S DISPLAY and a big number tag ════════
function lcdNum(x, y, s, txtv, col) { var g = box([[-90, -36], [90, -36], [90, 36], [-90, 36]], "#2b3a44", 2.4, 8) + box([[-80, -26], [80, -26], [80, 26], [-80, 26]], "#bcd7a8", 1.4, 4) + txt(0, 16, txtv, 40, col || "#26331c", 800, "middle", "'Noto Serif'"); return place(x, y, s, g); }
// a wide short tube and a thin long tube (for the trunk and the arm): the same material, the current through both
function tube(x, y, s, len, rad, o) {
  o = o || {}; var t = now(), g = "", col = o.col || C.MUS;
  g += solid([[0, -rad], [len, -rad], [len, rad], [0, rad]], col, 2.4, "ibs");
  g += ell(0, 0, rad * .32, rad, "#f0d2c0", 2.2) + ell(len, 0, rad * .32, rad, col, 2.2);
  g += hatchBand([[10, rad - 6], [len - 10, rad - 6]], 10, .5);
  if (o.cur) { var n = Math.round(rad / 7); for (var i = 0; i < n; i++) { var ph = (t * (o.speed || .6) + i / n) % 1, yy = -rad + 8 + i * (2 * rad - 16) / Math.max(1, n - 1); g += spark(len * ph, yy, 6, o.cur); } }
  return place(x, y, s, g);
}

function eyeCross(x, y, s) {   // an eye in a tag, struck through: "it never saw"
  var g = shadow(0, 70, 90, 10, .25) + '<circle r="80" fill="#fbf8f1" stroke="' + INK + '" stroke-width="4"/>';
  g += '<path d="M-56 0 Q0 -46 56 0 Q0 46 -56 0 Z" fill="#fff" stroke="' + INK + '" stroke-width="4"/><circle r="20" fill="#6a4a32" stroke="' + INK + '" stroke-width="2.4"/><circle r="9" fill="#1d1510"/><circle cx="-6" cy="-7" r="4" fill="#fff"/>';
  g += lin([-58, -58], [58, 58], ORANGE, 11) + lin([-58, -58], [58, 58], "#fbf8f1", 3, ' opacity=".35"');
  return place(x, y, s, g);
}
function kettlebell(x, y, s, col) { var g = shadow(0, 2, 30, 5, .3) + '<path d="M-16 -44 Q-18 -72 0 -72 Q18 -72 16 -44" stroke="' + INK + '" stroke-width="11" fill="none"/><path d="M-16 -44 Q-18 -72 0 -72 Q18 -72 16 -44" stroke="#3a3e43" stroke-width="7" fill="none"/>' +
  solid([[-26, -40], [0, -50], [26, -40], [32, -14], [22, 0], [-22, 0], [-32, -14]], col || "#3a3e43", 2.2, "ibv") + txt(0, -16, "12", 13, "#d9d4c6", 800, "middle", "'Noto Sans'"); return place(x, y, s, g); }
function towel(x, y, s) { var g = solid([[0, 0], [60, -4], [62, 70], [50, 82], [6, 84], [-2, 70]], "#f1ebdc", 2, "ibs"); for (var i = 0; i < 6; i++) g += lin([6 + i * 9, 4], [8 + i * 8, 78], "#d6ccb5", 1.2); g += '<rect x="2" y="64" width="58" height="7" fill="#4a6f8a" opacity=".8"/>'; return place(x, y, s, g); }

Object.assign(API, { eyeCross: eyeCross, kettlebell: kettlebell, towel: towel,  screenFront: screenFront, screenFace: screenFace, thighCut: thighCut, muscleBlock: muscleBlock, fatTissue: fatTissue, drop: drop, spark: spark, car: car, carRoads: carRoads,
  bodyFront: bodyFront, segPaths: segPaths, cellsField: cellsField, stackChart: stackChart, stomach: stomach, lcdNum: lcdNum, tube: tube, grip: grip });
