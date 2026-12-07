/* «ليه بنستنى ست شهور قبل الأكل؟» — the episode's own drawings (BF.*), in the «اسكتش» hand after «الولادة»: every part a
   smooth curve through points read off a real picture, a flat fill, the shared volume gradient + «solid» edge filter, ink
   outline, hatching on the shade side, and calm life (breathing, blinks, a sway).
   - baby(): the sitting six-month baby, traced from the Freepik photo «Baby boy sitting on the sofa waiting to eat»
     (img/baby-sit.jpg, refs/SOURCES.md). Coordinates are that photo's pixels (401 × 600); the baby sits about x 76–380, y 94–540.
   - mouthCut(): an infant head in profile with the mouth and throat cut open (tongue, palates, airway, food pipe), after
     the standard sagittal diagrams of the infant airway (refs/SOURCES.md). Local box 0–400.
   - the rest are small objects (milk drop, iron jar, filter jug, lunch bag, door, spoon, bowl, calendar). */
var BF = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a";
var SK = "#f0c2a2", SKD = "#d99c7b", SKL = "#f8d9c2", CHEEK = "#ec9a8a", HAIR = "#c99a64", HAIRD = "#a47a4a",
    SUIT = "#f2d3d6", SUITD = "#d9acb2", LIP = "#d47b72", MILK = "#fbf7ec", MILKD = "#e8dfc8", IRON = "#8a3b2a", IROND = "#6b2a1d",
    TONG = "#d9707a", TONGD = "#b9545f", MUC = "#e9a0a0", BONE = "#f1e8d2", BONED = "#d9cba7", AIR = "#cfe0e8", FOOD = "#e59a3c", FOODD = "#c27a22",
    GUT = "#e7a99a", GUTD = "#c98475", STOM = "#e3b38f", LIVER = "#a9533f", KID = "#b8604f";
function f(n) { return (+n).toFixed(1); }
function d(pts, cl) { return CRd(pts, cl); }
function part(pts, fill, sw, kind) { return solid(pts, fill, sw == null ? 2.2 : sw, kind); }
function ln(pts, col, w, ex) { return '<path d="' + CRd(pts, false) + '" stroke="' + (col || INK) + '" stroke-width="' + (w || 1.6) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function now() { return window.__t || 0; }
function tr(pts, dx, dy) { return pts.map(function (p) { return [p[0] + dx, p[1] + dy]; }); }
function rot(pts, cx, cy, a) { var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return pts.map(function (p) { var x = p[0] - cx, y = p[1] - cy; return [cx + x * c - y * s, cy + x * s + y * c]; }); }

// ── the face of the baby (photo coords). o.mouth: "neutral" | "o" | "smile" | "tongue" | "chew" | "fist"; o.eyes 0..1; o.look [dx,dy]
function face(o) {
  var t = now(), bl = o.eyes == null ? 1 : o.eyes, blink = (t % 3.7) > 3.55 ? .1 : 1, e = bl * blink, lk = o.look || [0, 0], s = "";
  [[183, 184], [220, 184]].forEach(function (c, i) {
    var x = c[0], y = c[1];
    var id = "be" + (++CLIPN), ey = 'M' + f(x - 12) + ' ' + f(y) + ' Q' + f(x) + ' ' + f(y - 13 * e) + ' ' + f(x + 12) + ' ' + f(y) + ' Q' + f(x) + ' ' + f(y + 10 * e) + ' ' + f(x - 12) + ' ' + f(y) + 'Z';
    s += '<clipPath id="' + id + '"><path d="' + ey + '"/></clipPath><path d="' + ey + '" fill="#fbf8f1"/>';
    if (e > .3) s += '<g clip-path="url(#' + id + ')"><circle cx="' + f(x + lk[0] * 3) + '" cy="' + f(y + lk[1] * 2) + '" r="8" fill="#5a4230"/><circle cx="' + f(x + lk[0] * 3) + '" cy="' + f(y + lk[1] * 2) + '" r="3.8" fill="' + INK + '"/><circle cx="' + f(x + lk[0] * 3 - 2.6) + '" cy="' + f(y + lk[1] * 2 - 2.8) + '" r="2.3" fill="#fff"/></g>';
    s += '<path d="' + ey + '" fill="none" stroke="' + INK + '" stroke-width="1"/><path d="M' + f(x - 12.5) + ' ' + f(y) + ' Q' + f(x) + ' ' + f(y - 13.5 * e) + ' ' + f(x + 12.5) + ' ' + f(y) + '" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/>';   // upper lid
    s += '<path d="M' + f(x - 9) + ' ' + f(y - 17) + ' Q' + f(x) + ' ' + f(y - 21 - (o.brows || 0) * 4) + ' ' + f(x + 9) + ' ' + f(y - 17) + '" stroke="' + HAIRD + '" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>';   // a faint brow
  });
  s += '<ellipse cx="170" cy="210" rx="13" ry="8" fill="' + CHEEK + '" opacity=".45"/><ellipse cx="232" cy="210" rx="13" ry="8" fill="' + CHEEK + '" opacity=".45"/>';
  s += '<path d="M196 196 Q194 205 197 208 M204 196 Q206 205 203 208" stroke="' + SKD + '" stroke-width="1.5" fill="none"/><path d="M195 209 Q200 212 205 209" stroke="' + INK + '" stroke-width="1.4" fill="none"/>';
  var m = o.mouth || "neutral", my = 226;
  if (m === "o") s += '<ellipse cx="200" cy="' + my + '" rx="6.5" ry="7" fill="#7a2f2f" stroke="' + INK + '" stroke-width="1.6"/><path d="M195 230 Q200 233 205 230" stroke="' + TONG + '" stroke-width="3" fill="none"/>';
  else if (m === "smile") s += '<path d="M188 222 Q200 236 212 222 Q200 228 188 222Z" fill="#7a2f2f" stroke="' + INK + '" stroke-width="1.6"/>';
  else if (m === "tongue") s += '<path d="M190 222 Q200 230 210 222 Q206 232 200 233 Q194 232 190 222Z" fill="#7a2f2f" stroke="' + INK + '" stroke-width="1.6"/><path d="M193 226 Q200 244 207 226 Z" fill="' + TONG + '" stroke="' + INK + '" stroke-width="1.4"/>';
  else if (m === "chew") { var c = .5 + .5 * Math.sin(t * 7); s += '<path d="M191 ' + f(my - 1) + ' Q200 ' + f(my + 4 + 3 * c) + ' 209 ' + f(my - 1) + '" stroke="' + LIP + '" stroke-width="4" fill="none" stroke-linecap="round"/>'; }
  else s += '<path d="M192 224 Q200 229 208 224" stroke="' + LIP + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
  return s;
}
function hand(cx, cy, a, sc, grab) {   // a chubby baby hand: palm, four fingers and a thumb, creases (local, rotated by a)
  var g = '<g transform="translate(' + f(cx) + ' ' + f(cy) + ') rotate(' + f(a) + ') scale(' + f(sc || 1) + ')">';
  var palm = [[-12, -9], [6, -11], [16, -6], [18, 6], [8, 12], [-10, 11], [-15, 2]];
  g += part(palm, SK, 1.8);
  for (var i = 0; i < 4; i++) { var y = -7 + i * 5.2, L = grab ? 8 : [13, 15, 14, 11][i];
    g += '<path d="M14 ' + f(y) + ' q' + f(L * .6) + ' -1.5 ' + f(L) + ' 1.2 q2 2.6 -1 3.8 q' + f(-L * .5) + ' 1 ' + f(-L + 1) + ' .2" fill="' + SK + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>'; }
  g += '<path d="M-6 -9 q4 -9 12 -10 q4 1 1 5 q-5 3 -6 8" fill="' + SK + '" stroke="' + INK + '" stroke-width="1.4"/>';   // thumb
  g += '<path d="M-6 2 q6 2 14 -2 M-4 7 q6 1 12 -1" stroke="' + SKD + '" stroke-width="1.1" fill="none"/>';
  return g + '</g>';
}

function limb(a, b, w1, w2) {   // a chubby limb segment, one smooth outline with rounded ends, shaded
  var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  var P = [[a[0] + nx * w1 / 2, a[1] + ny * w1 / 2], [m[0] + nx * (w1 + w2) / 3.6, m[1] + ny * (w1 + w2) / 3.6], [b[0] + nx * w2 / 2, b[1] + ny * w2 / 2], [b[0] + dx / L * w2 / 2.4, b[1] + dy / L * w2 / 2.4],
           [b[0] - nx * w2 / 2, b[1] - ny * w2 / 2], [m[0] - nx * (w1 + w2) / 3.6, m[1] - ny * (w1 + w2) / 3.6], [a[0] - nx * w1 / 2, a[1] - ny * w1 / 2], [a[0] - dx / L * w1 / 2.4, a[1] - dy / L * w1 / 2.4]];
  return part(P, SK, 2);
}
// ── the sitting baby (front), traced from the photo. o: {mouth, eyes, look, tilt (deg), slump 0..1, skin (no onesie: belly cut),
//    cut: inner SVG drawn into the belly window, armR: "down" | "mouth" (the hand brings food up), food: true, sway}
var HEAD = [[200, 96], [226, 100], [246, 115], [256, 140], [258, 168], [253, 196], [243, 220], [225, 238], [200, 247], [175, 238], [157, 220], [147, 196], [142, 168], [145, 140], [155, 115], [175, 100]];
var EARL = [[148, 170], [137, 174], [134, 190], [140, 204], [151, 207]], EARR = [[252, 170], [263, 174], [266, 190], [260, 204], [249, 207]];
var HAIRC = [[146, 146], [151, 116], [172, 99], [200, 93], [228, 99], [249, 116], [254, 146], [243, 130], [226, 120], [212, 126], [200, 116], [186, 125], [172, 120], [157, 130]];
var BODY = [[152, 240], [176, 249], [200, 254], [224, 249], [248, 240], [270, 254], [287, 292], [297, 324], [280, 334], [263, 324], [258, 362], [258, 398], [262, 424], [242, 440], [200, 450], [158, 440], [138, 424], [142, 380], [140, 332], [122, 330], [100, 326], [104, 292], [124, 256]];
var DIAPER = [[156, 428], [200, 440], [244, 428], [248, 452], [232, 472], [200, 480], [170, 472], [152, 452]];
var LEGL = [[150, 424], [160, 452], [172, 472], [192, 488], [210, 498], [218, 514], [212, 532], [193, 541], [176, 533], [160, 517], [138, 506], [118, 494], [102, 476], [92, 456], [91, 434], [104, 418], [126, 414]];
var LEGR = [[246, 420], [270, 404], [298, 402], [320, 412], [328, 432], [319, 452], [300, 465], [283, 476], [272, 490], [263, 503], [247, 508], [230, 500], [220, 486], [228, 472], [246, 461], [262, 450], [248, 444]];
var ARML = [[100, 322], [128, 330], [122, 360], [114, 388], [124, 407], [138, 416], [130, 430], [112, 432], [94, 420], [79, 402], [75, 378], [84, 348]];
var ARMR = [[263, 324], [296, 326], [310, 350], [322, 376], [334, 400], [348, 414], [344, 432], [326, 426], [310, 408], [294, 382], [280, 356], [268, 338]];
function baby(o) {
  o = o || {}; var t = now(), br = Math.sin(t * 2.1) * .012, sway = o.sway == null ? 1 : o.sway, tilt = (o.tilt || 0) + sway * 2.2 * Math.sin(t * .8), sl = o.slump || 0;
  var s = '<ellipse cx="205" cy="532" rx="150" ry="16" fill="' + INK + '" opacity=".1"/>';
  // legs (crossed): right leg behind, left leg in front
  s += part(LEGR, SK) + clipPts(LEGR, shadeBand([[300, 466], [270, 492], [246, 508]], 16, .6)) + ln([[300, 410], [306, 430], [298, 448]], SKD, 1.4);
  s += ln([[250, 470], [256, 478], [262, 488]], SKD, 1.1) + ln([[236, 478], [242, 488]], SKD, 1.1);   // toes of the far foot
  s += part(LEGL, SK) + clipPts(LEGL, shadeBand([[104, 478], [140, 506], [176, 532]], 16, .6)) + ln([[110, 440], [124, 446], [140, 444]], SKD, 1.4) + ln([[184, 500], [192, 512], [198, 528]], SKD, 1.3);
  for (var k = 0; k < 5; k++) s += '<ellipse cx="' + f(181 + k * 6.6) + '" cy="' + f(538 - Math.abs(k - 1.5) * 1.8) + '" rx="3.6" ry="4.4" fill="' + SK + '" stroke="' + INK + '" stroke-width="1.2"/>';   // toes of the near foot
  // trunk: onesie (or bare skin with a cut window), breathing
  var trunk = '<g transform="translate(200 440) scale(1 ' + f(1 + br) + ') translate(-200 -440)">';
  if (o.skin) { trunk += part(BODY.map(function (p) { return [p[0], p[1]]; }), SK, 2.2, "volSoft") + (o.cut || "") + part(DIAPER, "#f6f2e8", 2) + ln([[176, 446], [200, 452], [224, 446]], "#ddd5c2", 1.4); }
  else { trunk += part(BODY, SUIT, 2.2, "volSoft") + clipPts(BODY, shadeBand([[250, 262], [262, 340], [258, 420]], 24, .55)) +
    ln([[124, 290], [140, 300]], SUITD, 1.6) + ln([[278, 292], [262, 300]], SUITD, 1.6) + ln([[170, 380], [190, 392], [214, 386]], SUITD, 1.4) + ln([[180, 412], [204, 420], [228, 412]], SUITD, 1.4) +
    part(DIAPER, SUIT, 2) + ln([[162, 248], [200, 262], [238, 248]], SUITD, 3) + '<circle cx="190" cy="452" r="3" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1"/><circle cx="210" cy="452" r="3" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1"/>'; }
  trunk += '</g>';
  s += trunk;
  // arms: left on the knee; right down to the sofa, or bent up to the mouth
  s += part(ARML, SK) + clipPts(ARML, shadeBand([[84, 352], [80, 390], [104, 424]], 12, .5)) + hand(132, 424, 70, 1.05);
  if (!o.skin) s += ln([[100, 322], [128, 330]], SUITD, 2.4);
  if (o.armR === "mouth") {
    var up = o.armK == null ? 1 : o.armK, el = [lerp(322, 300, up), lerp(380, 362, up)], wr = [lerp(346, 236, up), lerp(424, 262, up)];
    var shp = [280, 318];
    s += limb(shp, el, 30, 27) + limb(el, wr, 27, 21) + hand(wr[0], wr[1], lerp(60, -110, up), 1.1, true) + (o.food ? '<g transform="translate(' + f(wr[0] - 8) + ' ' + f(wr[1] - 10) + ') rotate(-30)">' + part([[-6, -14], [6, -16], [10, 0], [4, 14], [-6, 12], [-9, -2]], "#f3dc8e", 1.6) + ln([[-2, -10], [0, 8]], "#d9bd62", 1.2) + '</g>' : "");
  } else s += part(ARMR, SK) + clipPts(ARMR, shadeBand([[296, 332], [322, 380], [344, 428]], 12, .5)) + hand(354, 426, 10, 1.05);
  if (!o.skin && o.armR !== "mouth") s += ln([[263, 324], [296, 326]], SUITD, 2.4);
  // head, ears, hair, face — tilted and slumped as asked
  var h = part(EARL, SK, 1.8) + part(EARR, SK, 1.8) + ln([[143, 182], [146, 192]], SKD, 1.2) + ln([[257, 182], [254, 192]], SKD, 1.2) + part(HEAD, SK, 2.4) +
    clipPts(HEAD, shadeBand([[250, 170], [244, 212], [220, 240]], 18, .45)) + solid(HAIRC, HAIR, 1.4, "volSoft");
  for (var w = 0; w < 9; w++) { var x = 158 + w * 11; h += ln([[x, 128 + Math.abs(w - 4) * 2], [x + 3, 112 + Math.abs(w - 4) * 3]], HAIRD, 1.3); }
  h += face(o);
  var hy = 248, hx = 200;
  s += '<g transform="translate(' + f(hx) + ' ' + f(hy) + ') rotate(' + f(tilt + sl * 28) + ') translate(' + f(-hx) + ' ' + f(-hy + sl * -14) + ')">' + h + '</g>';
  if (o.food && o.armR === "mouth" && (o.armK || 0) > .95) s += '';
  return '<g transform="rotate(' + f(sl * -16) + ' 200 520)">' + s + '</g>';
}

// ── the belly cut (photo coords, inside the trunk): liver, stomach, small and large intestine, kidneys behind
function bellyCut(o) {
  o = o || {}; var t = now(), g = "", win = [[148, 272], [200, 266], [252, 272], [256, 340], [252, 420], [200, 432], [148, 420], [144, 340]];
  var inner = '<path d="' + CRd(win, true) + '" fill="#f3d8cf"/>';
  var kL = [[160, 318], [172, 310], [180, 322], [176, 340], [180, 356], [168, 364], [156, 352], [154, 334]], kR = tr(kL.map(function (p) { return [400 - p[0], p[1]]; }), 0, 0);
  var kid = function (pts, hl) { return part(pts, hl ? "#c9584a" : KID, 1.8) + ln([[pts[2][0] + (pts[0][0] < 200 ? 0 : 0), pts[2][1] + 4], [pts[3][0], pts[3][1] + 4]], "#8f3f33", 1.2); };
  inner += kid(kL, o.kid) + kid(kR, o.kid) + ln([[170, 362], [176, 392], [190, 420]], "#e3c46a", 2.4) + ln([[230, 362], [224, 392], [210, 420]], "#e3c46a", 2.4);   // ureters
  var LIV = [[150, 278], [200, 272], [222, 280], [214, 300], [186, 312], [160, 316], [148, 300]];
  var ST = [[212, 282], [236, 278], [250, 292], [250, 314], [238, 330], [214, 334], [200, 326], [208, 312], [226, 306], [222, 292]];
  var gutOp = o.gutOnly ? 1 : (o.kid ? .35 : 1), gut = part(LIV, LIVER, 1.8) + ln([[160, 296], [180, 300], [200, 292]], "#8a3f2f", 1.2) + part(ST, STOM, 1.8) + ln([[214, 300], [236, 298], [244, 310]], "#c4936d", 1.2);
  // large intestine: a frame round the small coils
  gut += '<path d="' + CRd([[164, 412], [156, 380], [158, 346], [182, 338], [222, 338], [246, 346], [248, 382], [240, 412]], false) + '" stroke="' + INK + '" stroke-width="17" fill="none" stroke-linecap="round"/>' +
         '<path d="' + CRd([[164, 412], [156, 380], [158, 346], [182, 338], [222, 338], [246, 346], [248, 382], [240, 412]], false) + '" stroke="#d8988a" stroke-width="13.5" fill="none" stroke-linecap="round"/>';
  for (var i = 0; i < 12; i++) { var a = i / 12, p = [[164, 412], [156, 380], [158, 346], [182, 338], [222, 338], [246, 346], [248, 382], [240, 412]]; var q = p[Math.floor(a * 7.99)]; gut += '<path d="M' + f(q[0] - 5) + ' ' + f(q[1] - 3) + ' q5 4 10 0" stroke="#b97568" stroke-width="1" fill="none"/>'; }
  // small intestine coils, breathing a little (peristalsis)
  for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) { var cx = 180 + c * 21 + (r % 2) * 4, cy = 360 + r * 18, w = 1 + .05 * Math.sin(t * 3 + r + c);
    gut += '<path d="M' + f(cx - 11 * w) + ' ' + f(cy) + ' C' + f(cx - 11 * w) + ' ' + f(cy - 13) + ' ' + f(cx + 11 * w) + ' ' + f(cy - 13) + ' ' + f(cx + 11 * w) + ' ' + f(cy) + ' S' + f(cx - 4) + ' ' + f(cy + 10) + ' ' + f(cx - 11 * w) + ' ' + f(cy) + '" fill="' + (o.gut ? "#ec9f8e" : GUT) + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M' + f(cx - 5) + ' ' + f(cy - 3) + ' q5 -5 10 0" stroke="' + GUTD + '" stroke-width="1.2" fill="none"/>'; }
  inner += '<g opacity="' + f(gutOp) + '">' + gut + '</g>';
  if (o.kid) inner += kid(kL, 1) + kid(kR, 1);
  g += clipPts(win, inner) + '<path d="' + CRd(win, true) + '" fill="url(#volIn)" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="7 4"/>';
  return g;
}

// ── the infant head in profile, mouth and throat cut open (local 0–400). o: {spoon 0..1 (spoon comes in), push 0..1 (tongue
//    thrust: tip forward, food out), food: where the food is ("spoon" | "mouth" | "out" | "down" with o.down 0..1), air: glow on the airway}
function mouthCut(o) {
  o = o || {}; var t = now(), br = Math.sin(t * 2.1), g = "", push = o.push || 0;
  var HEADP = [[178, 38], [250, 52], [300, 92], [322, 140], [326, 178], [342, 214], [348, 232], [336, 244], [338, 262], [332, 274], [336, 286], [326, 298], [316, 322], [296, 340], [262, 350], [250, 396], [130, 396], [124, 330], [84, 300], [54, 240], [50, 170], [72, 104], [118, 56]];
  g += part(HEADP, SK, 2.6, "volSoft");
  g += clipPts(HEADP, shadeBand([[70, 250], [100, 310], [140, 360]], 30, .45));
  // hair and ear outside the cut
  g += solid([[118, 58], [180, 36], [252, 52], [300, 92], [288, 96], [250, 72], [196, 62], [150, 74], [110, 104], [80, 150], [70, 128], [86, 90]], HAIR, 1.6, "volSoft");
  g += part([[118, 198], [132, 186], [146, 192], [148, 214], [140, 236], [124, 240], [114, 226]], SK, 2) + ln([[128, 200], [138, 212], [130, 228]], SKD, 1.4);
  // eye (closed calm or open) and brow
  var blink = (t % 3.3) > 3.15 ? .15 : 1;
  g += '<path d="M282 168 Q298 ' + f(160 + 8 * (1 - blink)) + ' 312 170" stroke="' + INK + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + (blink > .5 ? '<path d="M286 170 Q298 178 308 171" fill="#4f3a2a" stroke="' + INK + '" stroke-width="1.2"/>' : "") +
       '<path d="M282 150 Q298 144 314 152" stroke="' + HAIRD + '" stroke-width="2" fill="none" opacity=".6"/><ellipse cx="292" cy="220" rx="16" ry="10" fill="' + CHEEK + '" opacity=".4"/>';
  // the cut window: mouth, nose, throat
  var WIN = [[222, 198], [330, 206], [346, 234], [336, 246], [338, 262], [330, 274], [336, 288], [324, 300], [312, 322], [286, 338], [260, 348], [246, 396], [176, 396], [172, 330], [188, 260], [200, 214]];
  var inner = '<path d="' + CRd(WIN, true) + '" fill="#e9b3a8"/>';
  // nasal cavity and airway (blue), food pipe behind it
  var AIRW = [[214, 214], [318, 214], [326, 236], [240, 240], [222, 252], [214, 282], [218, 318], [226, 350], [228, 396], [206, 396], [204, 350], [198, 300], [198, 250]];
  inner += part(AIRW, o.air ? "#b9d6e6" : AIR, 1.6) + (o.air ? '<path d="' + CRd(AIRW, true) + '" fill="' + BLUE + '" opacity="' + f(.18 + .1 * Math.sin(t * 3)) + '"/>' : "");
  for (var i = 0; i < 4; i++) inner += ln([[222, 360 + i * 10], [230, 362 + i * 10]], "#8fa9b6", 2.2);   // tracheal rings
  inner += part([[180, 330], [196, 330], [200, 396], [178, 396]], "#d58f86", 1.6);   // food pipe (oesophagus)
  // spine behind
  for (var v = 0; v < 4; v++) inner += part([[150, 260 + v * 34], [176, 258 + v * 34], [178, 284 + v * 34], [150, 288 + v * 34]], BONE, 1.4);
  // hard and soft palate, the uvula
  inner += part([[236, 236], [324, 238], [324, 246], [238, 246]], BONE, 1.6) + part([[238, 240], [222, 248], [210, 266], [206, 278], [214, 276], [226, 258], [240, 248]], MUC, 1.4);
  // lower jaw and the epiglottis
  inner += part([[256, 320], [300, 304], [322, 296], [318, 310], [292, 330], [262, 338]], BONE, 1.6) + part([[212, 300], [222, 290], [226, 312], [216, 318]], "#e4a29a", 1.4);
  // the tongue: a big muscle that fills a baby's mouth; push moves the tip forward and out between the lips
  var tip = [lerp(318, 346, push), lerp(268, 270, push)];
  var TG = [[214, 296], [222, 268], [246, 256], [280, 254], [306, 258], [tip[0], tip[1] - 4], [tip[0] + 4, tip[1] + 6], [tip[0] - 8, tip[1] + 14], [290, 290], [266, 304], [244, 316], [222, 318]];
  inner += part(TG, TONG, 2) + clipPts(TG, shadeBand([[226, 312], [260, 302], [300, 288]], 12, .5)) + ln([[236, 272], [270, 266], [300, 266]], TONGD, 1.3) + ln([[240, 300], [262, 290]], TONGD, 1.1);
  g += clipPts(WIN, inner) + '<path d="' + CRd(WIN, true) + '" fill="url(#volIn)" stroke="' + INK + '" stroke-width="2.6"/>';
  // lips drawn over the cut edge
  g += part([[326, 248], [344, 252], [346, 262], [330, 264]], LIP, 1.8) + part([[322, 282], [342, 280], [340, 292], [324, 294]], LIP, 1.8);
  // the spoon and the food
  var sp = o.spoon || 0;
  if (sp > 0) { var sx = lerp(520, 352, sp) + push * 30, sy = 262;
    g += '<g transform="translate(' + f(sx) + ' ' + f(sy) + ')">' + part([[-26, -10], [-2, -14], [8, 0], [-2, 12], [-26, 10], [-34, 0]], "#d4d8dc", 1.8) + '<rect x="6" y="-4" width="130" height="8" rx="4" fill="#d4d8dc" stroke="' + INK + '" stroke-width="1.8"/><rect x="100" y="-7" width="60" height="14" rx="7" fill="#7fb3c9" stroke="' + INK + '" stroke-width="1.8"/></g>'; }
  var fd = o.food;
  if (fd === "spoon" && sp > 0) g += foodBlob(lerp(520, 352, sp) - 16, 254, 1);
  else if (fd === "mouth") g += foodBlob(lerp(300, 330 + push * 40, push), lerp(262, 268, push), 1);
  else if (fd === "out") g += foodBlob(360 + 10 * push, 290 + 50 * push, 1) + '<path d="M352 300 q8 14 6 30" stroke="' + FOODD + '" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>';
  else if (fd === "down") { var dn = o.down || 0, pts = [[300, 262], [240, 270], [212, 290], [190, 330], [189, 390]], q = Math.min(3.999, dn * 4), i0 = Math.floor(q), k = q - i0; g += foodBlob(lerp(pts[i0][0], pts[i0 + 1][0], k), lerp(pts[i0][1], pts[i0 + 1][1], k), lerp(1, .7, dn)); }
  return g;
}
function foodBlob(x, y, s) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + part([[-14, -6], [-2, -12], [12, -8], [16, 4], [6, 12], [-10, 10]], FOOD, 1.6) + '<circle cx="-3" cy="-4" r="3" fill="#f6c47a"/></g>'; }

// ── a big milk drop cut open: water inside rises with k.water, energy bolt, small building blocks
function milkDrop(o) {
  o = o || {}; var t = now(), DR = [[0, -150], [40, -80], [84, -10], [96, 50], [76, 110], [30, 140], [-30, 140], [-76, 110], [-96, 50], [-84, -10], [-40, -80]], g = "";
  var inner = '<path d="' + CRd(DR, true) + '" fill="' + MILK + '"/>', wk = o.water || 0;
  if (wk > 0) { var lvl = 140 - 270 * wk * .88, w = "M-120 " + f(lvl);
    for (var x = -120; x <= 120; x += 10) w += " L" + x + " " + f(lvl + 4 * Math.sin(x / 14 + t * 3));
    inner += '<path d="' + w + ' L120 160 L-120 160 Z" fill="#a9c6d6" opacity=".75"/>'; }
  if (o.dots) for (var i = 0; i < 14; i++) { var px = -60 + ((i * 37) % 120), py = -10 + ((i * 53) % 130) + 4 * Math.sin(t * 2 + i); inner += '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + (i % 3 ? 5 : 7) + '" fill="' + (i % 2 ? "#e8c46a" : "#e7a99a") + '" stroke="' + INK + '" stroke-width="1.2" opacity="' + f(o.dots) + '"/>'; }
  if (o.iron) inner += '<circle cx="20" cy="70" r="6" fill="' + IRON + '" stroke="' + INK + '" stroke-width="1.2"/>';
  g += part(DR, MILK, 2.6, "volSoft") + clipPts(DR, inner) + '<path d="' + CRd(DR, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>' + '<path d="M-40 -40 Q-56 0 -50 40" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>';
  if (o.bolt) g += G('translate(0 -10) scale(' + f(o.bolt) + ')', part([[6, -46], [-22, 6], [-2, 6], [-10, 46], [22, -8], [2, -8]], "#f0c23c", 2));
  return g;
}
// ── the iron store: a jar with dark iron filings, level k (0..1)
function ironJar(k, lab) {
  var t = now(), J = [[-60, -86], [60, -86], [66, -70], [66, 96], [50, 110], [-50, 110], [-66, 96], [-66, -70]], lvl = 104 - 186 * k, inner = '<path d="' + CRd(J, true) + '" fill="#eef1ee"/>';
  if (k > 0.01) { inner += '<path d="M-80 ' + f(lvl) + ' Q0 ' + f(lvl - 8) + ' 80 ' + f(lvl) + ' L80 130 L-80 130Z" fill="' + IRON + '"/>';
    for (var i = 0; i < 40; i++) { var x = -56 + ((i * 29) % 112), y = lvl + 6 + ((i * 47) % 100); if (y < 106) inner += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="2.4" fill="' + IROND + '"/>'; } }
  return part(J, "#eef1ee", 2.6, "volSoft") + clipPts(J, inner) + '<path d="' + CRd(J, true) + '" fill="url(#vol)" stroke="' + INK + '" stroke-width="2.6"/>' +
    '<rect x="-70" y="-112" width="140" height="30" rx="6" fill="#6e7a86" stroke="' + INK + '" stroke-width="2.4"/><path d="M-60 -100 h120" stroke="#55606b" stroke-width="2"/>' +
    '<rect x="-46" y="-30" width="92" height="40" fill="#f4ecdb" stroke="' + INK + '" stroke-width="1.8"/>' + T(lab || "حديد", 0, -2, 22, IRON, 800) +
    '<path d="M-44 -60 Q-52 0 -46 70" stroke="#fff" stroke-width="7" fill="none" opacity=".7" stroke-linecap="round"/>';
}
// ── a jug water filter: the cartridge clogs with salt crystals (k 0..1)
function filterJug(k) {
  var t = now(), g = "", JG = [[-90, -120], [90, -120], [96, 140], [-96, 140]], CT = [[-34, -110], [34, -110], [30, 10], [-30, 10]];
  var inner = '<path d="' + CRd(JG, true) + '" fill="#eef4f6"/><path d="M-110 60 Q0 ' + f(52 + 4 * Math.sin(t * 2)) + ' 110 60 L110 160 L-110 160Z" fill="#b5d0dd"/>';
  g += part(JG, "#eef4f6", 2.6, "volSoft") + clipPts(JG, inner) + '<path d="' + CRd(JG, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  g += '<path d="M90 -90 Q150 -80 150 0 Q150 70 96 90" stroke="' + INK + '" stroke-width="14" fill="none"/><path d="M90 -90 Q150 -80 150 0 Q150 70 96 90" stroke="#dfe7ea" stroke-width="9" fill="none"/>';
  g += part(CT, "#f2f2ee", 2.2) + '<rect x="-30" y="-40" width="60" height="40" fill="#cfc8b4" stroke="' + INK + '" stroke-width="1.4"/>';
  for (var i = 0; i < 26 * k; i++) { var x = -26 + ((i * 17) % 52), y = -36 + ((i * 23) % 34); g += '<rect x="' + f(x) + '" y="' + f(y) + '" width="7" height="7" transform="rotate(' + (i * 37 % 90) + ' ' + f(x + 3) + ' ' + f(y + 3) + ')" fill="#fbfbf6" stroke="' + INK + '" stroke-width="1"/>'; }
  for (var j = 0; j < 3; j++) { var ph = ((t * .9 + j / 3) % 1), y2 = lerp(14, 70, ph); if (k < .6) g += '<path d="M0 ' + f(y2) + ' q-5 8 0 12 q5 -4 0 -12z" fill="#7fb3c9" stroke="' + INK + '" stroke-width="1" opacity="' + f(1 - ph) + '"/>'; }
  return g;
}
// ── a packed lunch bag that empties (k = how full)
function lunchBag(k) {
  var BG = [[-90, -60], [90, -60], [100, 120], [-100, 120]], g = "";
  var items = [[-50, 20, "#e9c46a"], [-8, 10, "#c96a4a"], [36, 24, "#8fae6a"], [-30, 70, "#e8a0b0"], [20, 72, "#d9b38c"], [60, 70, "#e9c46a"]], inner = "";
  items.forEach(function (it, i) { if (i < Math.round(items.length * k)) inner += part([[it[0] - 18, it[1] - 14], [it[0] + 16, it[1] - 16], [it[0] + 20, it[1] + 14], [it[0] - 16, it[1] + 16]], it[2], 1.6); });
  g += part(BG, "#c7a27a", 2.6, "volSoft") + clipPts(BG, '<rect x="-120" y="-60" width="240" height="200" fill="#a8835c" opacity=".35"/>' + inner);
  g += '<path d="M-90 -60 Q-80 -110 0 -112 Q80 -110 90 -60" stroke="' + INK + '" stroke-width="10" fill="none"/><path d="M-90 -60 Q-80 -110 0 -112 Q80 -110 90 -60" stroke="#8a6a48" stroke-width="6" fill="none"/>';
  return g + ln([[-100, 10], [100, 10]], "#a8835c", 2) + '<path d="' + CRd(BG, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
}
// ── a door that shuts by itself (k 0 open .. 1 shut)
function door(k) {
  var w = 120 * Math.cos(k * 1.2 - 1.2 + 0.0001) , ww = lerp(40, 120, k), g = R(-70, -150, 140, 300, "#9a7a5a", 3);
  g += '<rect x="-60" y="-140" width="120" height="290" fill="#2f2a26"/>';
  var dp = 'M-60 -140 L' + f(-60 + ww) + ' ' + f(-140 + (1 - k) * 14) + ' L' + f(-60 + ww) + ' ' + f(150 - (1 - k) * 14) + ' L-60 150 Z';
  g += '<path d="' + dp + '" fill="#c9925e" stroke="' + INK + '" stroke-width="2.4"/><path d="' + dp + '" fill="url(#volSoft)"/>';
  if (k > .3) g += '<rect x="' + f(-50 + ww * .1) + '" y="-120" width="' + f(ww * .7) + '" height="110" fill="none" stroke="#a8743f" stroke-width="2.4"/><rect x="' + f(-50 + ww * .1) + '" y="10" width="' + f(ww * .7) + '" height="120" fill="none" stroke="#a8743f" stroke-width="2.4"/>';
  if (k > .5) g += '<circle cx="' + f(-60 + ww - 16) + '" cy="10" r="7" fill="#e3c46a" stroke="' + INK + '" stroke-width="1.6"/>';
  return g;
}
function spoon(x, y, a, s, food) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ') scale(' + f(s || 1) + ')">' + part([[-30, -12], [-4, -16], [8, 0], [-4, 14], [-30, 12], [-40, 0]], "#d4d8dc", 1.8) + '<rect x="6" y="-4" width="110" height="8" rx="4" fill="#d4d8dc" stroke="' + INK + '" stroke-width="1.8"/><rect x="80" y="-7" width="54" height="14" rx="7" fill="#7fb3c9" stroke="' + INK + '" stroke-width="1.8"/>' + (food ? foodBlob(-18, -6, .9) : "") + '</g>'; }
function bowl(x, y, s) { var B = [[-80, -10], [80, -10], [64, 40], [30, 58], [-30, 58], [-64, 40]]; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')">' + '<ellipse cx="0" cy="64" rx="70" ry="10" fill="' + INK + '" opacity=".12"/>' + part(B, "#7fb3c9", 2.4) + '<ellipse cx="0" cy="-10" rx="80" ry="14" fill="' + FOOD + '" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="-20" cy="-13" rx="20" ry="4" fill="#f6c47a"/>' + '</g>'; }
function calendar(x, y, s, big, small) {
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')"><rect x="-80" y="-70" width="160" height="150" rx="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-80" y="-70" width="160" height="150" rx="10" fill="url(#volSoft)"/><rect x="-80" y="-70" width="160" height="40" rx="10" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<rect x="-50" y="-84" width="10" height="26" rx="4" fill="' + INK + '"/><rect x="40" y="-84" width="10" height="26" rx="4" fill="' + INK + '"/>' + N(big, 0, 40, 60, INK) + T(small, 0, -42, 18, "#fbf8f1", 800) + '</g>';
}
function sunIcon(x, y, r) { var t = now(), s = ""; for (var k = 0; k < 12; k++) { var a = k / 12 * 6.283 + t * .3; s += '<path d="M' + f(x + Math.cos(a) * r * 1.2) + ' ' + f(y + Math.sin(a) * r * 1.2) + ' L' + f(x + Math.cos(a) * r * 1.5) + ' ' + f(y + Math.sin(a) * r * 1.5) + '" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/>'; } return s + part([[x - r, y], [x, y - r], [x + r, y], [x, y + r]].map(function (p, i) { var a = i / 4 * 6.283 + 3.1416; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }), "#e9a64a", 2.4); }
function cup(x, y, s) { var C = [[-40, -60], [40, -60], [32, 60], [-32, 60]]; return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s || 1) + ')">' + part(C, "#e9f1f4", 2.4) + clipPts(C, '<rect x="-50" y="-20" width="100" height="90" fill="#9fc0d2"/>') + '<path d="' + CRd(C, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/></g>'; }
function moonIcon(x, y, r) { return '<path d="M' + f(x + r * .3) + ' ' + f(y - r) + ' A' + r + ' ' + r + ' 0 1 0 ' + f(x + r * .3) + ' ' + f(y + r) + ' A' + f(r * .75) + ' ' + f(r * .85) + ' 0 1 1 ' + f(x + r * .3) + ' ' + f(y - r) + 'Z" fill="#f0e3a8" stroke="' + INK + '" stroke-width="2.4"/>'; }
function carrot(x, y, a, s) { return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ') scale(' + f(s || 1) + ')">' + part([[-8, -40], [8, -40], [4, 30], [0, 44], [-4, 30]], "#e5822f", 1.8) + ln([[-4, -20], [2, -18]], "#b9601e", 1.2) + ln([[-3, 0], [3, 2]], "#b9601e", 1.2) + part([[-10, -40], [-14, -62], [-2, -46], [2, -66], [6, -46], [14, -60], [10, -40]], "#6f9a4a", 1.4) + '</g>'; }
return { baby: baby, bellyCut: bellyCut, mouthCut: mouthCut, milkDrop: milkDrop, ironJar: ironJar, filterJug: filterJug, lunchBag: lunchBag, door: door,
  spoon: spoon, bowl: bowl, calendar: calendar, sun: sunIcon, cup: cup, moon: moonIcon, carrot: carrot, hand: hand, foodBlob: foodBlob, IRON: IRON, FOOD: FOOD };
})();
