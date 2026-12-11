// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var T = window.__t || 1.3;
function inset(cx, cy, r, inner, col) { var id = "in" + N + "_" + cx; return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#eee5d0" stroke="' + (col || "#bd552f") + '" stroke-width="5"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2a2016" stroke-width="2.2"/>'; }
function cross(x, y, r) { return '<path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#c0392b" stroke-width="12" stroke-linecap="round"/>'; }
function check(x, y, r) { return '<path d="M' + (x - r) + ' ' + y + ' L' + (x - r * .3) + ' ' + (y + r * .7) + ' L' + (x + r) + ' ' + (y - r * .8) + '" stroke="#5e653a" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function deg(a) { return a * 57.2958; }
// a mite walking on the skin away from (or toward) a follicle opening h = [x, y, edgeAngle, scale]
function walker(h, dist, turn, s, o) { var la = h[2] + Math.PI / 2 + .25, away = la + Math.PI + (turn || 0); // up-left, away from the lash
  var hx = h[0] + Math.cos(away) * dist, hy = h[1] + Math.sin(away) * dist; return Z.mite(hx, hy, s || .34, deg(away) + 180, o); }
// a mite going head first into an opening: everything past the rim is hidden by a mask
function intoHole(h, depth, s, k) { var la = h[2] + Math.PI / 2 + .25, inA = la, id = "mk" + N + "_" + k, L = 300 * s;
  var hx = h[0] + Math.cos(inA) * depth, hy = h[1] + Math.sin(inA) * depth;   // head position: depth past the opening's centre
  var rim = '<g transform="translate(' + h[0].toFixed(1) + ' ' + h[1].toFixed(1) + ') rotate(' + deg(h[2]).toFixed(1) + ')"><ellipse cx="0" cy="0" rx="' + (13 * h[3]) + '" ry="' + (6 * h[3]) + '"/><rect x="' + (-13 * h[3]) + '" y="0" width="' + (26 * h[3]) + '" height="400"/></g>';
  var mask = '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1100" height="1200"><rect x="-200" y="-200" width="1100" height="1200" fill="#fff"/><g fill="#000">' + rim + '</g></mask>';
  return mask + '<g mask="url(#' + id + ')">' + Z.mite(hx, hy, s, deg(inA) + 180, { squeeze: .5, seed: k }) + '</g>'; }

// 1 hook: asleep at night, a magnifier on his closed eye: mites crawling out of the lashes
(function () {
  var bg = '<rect width="640" height="786" fill="#24314d"/><rect width="640" height="786" fill="url(#lcv)" opacity=".4"/>' + Z.moon(560, 70, 30);
  for (var i = 0; i < 18; i++) bg += '<circle cx="' + (LC.rnd(i) * 640).toFixed(0) + '" cy="' + (LC.rnd(i * 3) * 200).toFixed(0) + '" r="1.6" fill="#f6efcf" opacity=".7"/>';
  var FL = 690, s = 1.18, o = { x: 210, y: FL - 150, s: s, dir: 1, rot: -90, outfit: "home", breath: .5, legs: [{ hip: 0, knee: 5, ankle: -12 }, { hip: 3, knee: 8, ankle: -8 }], arms: [{ sh: -4, el: 20 }, { sh: 4, el: 18 }], face: { eyes: 0, mouth: "neutral" } };
  var P = PERSON.side(o), hd = P.joints.head;
  var sc = Z.bed(330, FL - 92, 1) + Z.pillowSide(hd[0] + 4, FL - 112, 1.05) + P.svg + Z.blanket(hd[0] + 70, FL - 110, 1, 430);
  var night = '<rect width="640" height="786" fill="#1d2a44" opacity=".35"/>';
  var LM = Z.lidMargin({ night: .6, mites: function (H) { return walker(H[5], 120, .2, .5) + walker(H[9], 70, -.3, .5) + walker(H[18], 40, .1, .45); } }).svg;
  panel("وانت نايم دلوقتي…", bg + sc + night + inset(330, 250, 190, '<g transform="translate(330 250) scale(.75) translate(-300 -330)">' + LM + '</g>') + LC.line([[hd[0] + 8, hd[1] - 6], [250, 420]], "#bd552f", 3));
})();
// 2 out of the lashes onto the face
panel("بتطلع من جوه رموشك وتتمشى على وشك", Z.lidMargin({ night: .7, mites: function (H) { return walker(H[3], 170, .15, .46) + walker(H[6], 60, -.25, .46) + walker(H[10], 250, .3, .46) + walker(H[17], 40, 0, .42) + walker(H[22], 150, -.2, .42); } }).svg + Z.moon(70, 70, 28));
// 3 before morning they squeeze back in, head first
panel("وقبل الصبح… بترجع تتحشر جوه جذر الرمش", Z.lidMargin({ mites: function (H) { return intoHole(H[6], -14, .46, 1) + intoHole(H[10], -40, .46, 2) + walker(H[19], 110, 0, .42); } }).svg + '<rect width="640" height="786" fill="#f3b46a" opacity=".1"/>');
// 4 the mite itself, labelled
(function () {
  var m = Z.mite(80, 300, 1.75, 14, { walk: 1 });
  panel("اسمهم «ديموديكس»: عتّ قريب العنكبوت", m +
    lab(100, 302, 120, 150, "الفم", C.ORANGE) + lab(185, 270, 290, 130, "8 رجلين قصيرين", C.OLIVE) + lab(420, 390, 500, 250, "جسم طويل مخطط", C.BLUE) +
    '<g transform="rotate(14 80 300)">' + LC.line([[80, 400], [605, 400]], "#2a2016", 2) + LC.line([[80, 386], [80, 414]], "#2a2016", 2) + LC.line([[605, 386], [605, 414]], "#2a2016", 2) + '</g>' + chip(330, 560, "0.3 – 0.4 مم", C.ORANGE));
})();
// 5 the scale: a millimetre ruler, the mite and a lash beside it
panel("طوله أقل من نص ملّي", Z.ruler(40, 600, 1.85, 1) + Z.mite(40, 450, .65, 0, { walk: 2 }) + LC.lashSvg(0, 280, 0, 700, 55, .02, "#1e1712", true) +
  lab(150, 452, 330, 380, "عتّ واحد ≈ 0.35 مم", C.ORANGE) + lab(430, 270, 430, 160, "رمشة واحدة، سُمكها ≈ 0.1 مم", "#6d6a64") + LC.line([[40, 490], [40, 570]], "#bd552f", 3) + LC.line([[235, 490], [235, 570]], "#bd552f", 3));
// 6 almost every adult has them, you too
(function () {
  var P = PERSON.front({ x: 300, y: 560, s: 1.55, legs: "stand", outfit: "casual", face: { mouth: "o", brows: "raised", eyes: 1.2 } });
  var hd = P.joints.head, LM = Z.lidMargin({ mites: function (H) { return intoHole(H[7], -20, .5, 3) + walker(H[14], 60, .1, .5); } }).svg;
  panel("وكل الكبار تقريبًا عندهم منه… وانت كمان", P.svg + LC.line([[hd[0] + 12, hd[1] - 6], [470, 200]], "#bd552f", 3) + inset(470, 170, 140, '<g transform="translate(470 170) scale(.6) translate(-300 -330)">' + LM + '</g>'));
})();
// 7 by day: head down inside the root, tails out
var DAYMITES = [[.17, -1, 4, .55], [.2, 1, -5, .55], [.27, .1, 2, .5]];
panel("طول النهار راسهم لتحت جوه جذر الرمش", Z.follicleCut(330, 150, .86, { mites: DAYMITES, sebum: .4 }) +
  lab(286, 560, 120, 680, "جذر الرمش", C.OLIVE) + lab(470, 300, 540, 420, "غدة دهنية", "#a8862e") + lab(325, 260, 140, 340, "ديموديكس", C.ORANGE) + lab(350, 130, 520, 60, "ديلهم برّه", C.BLUE));
// 8 eating the oil the skin makes
panel("بياكلوا الزيت اللي جلدك بيطلّعه", '<g transform="translate(320 393) scale(1.9) translate(-330 -260)">' + Z.follicleCut(330, 150, .86, { mites: [[.16, -1, 4, .55], [.24, 1, -6, .55]], sebum: 1 }) + '</g>' +
  lab(440, 330, 520, 560, "زيت الجلد (سيبم)", "#a8862e") + lab(300, 560, 150, 660, "بيتغذّوا عليه", C.ORANGE));
// 9 at night they come out to find a mate
panel("بالليل بيطلعوا يدوّروا على شريك", Z.lidMargin({ night: .7, mites: function (H) { var a = H[6], b = H[9]; return Z.mite(230, 260, .5, 195) + Z.mite(410, 205, .5, 15) + walker(H[19], 80, .2, .45); } }).svg + Z.moon(70, 70, 28) +
  '<path d="M318 214 c-6 -10 -20 -6 -16 6 c3 8 16 14 16 14 c0 0 13 -6 16 -14 c4 -12 -10 -16 -16 -6 z" fill="#e06a6a" stroke="#2a2016" stroke-width="1.5"/>');
// 10 back in, the eggs laid inside the same root
panel("ويرجعوا يحطّوا البيض جوه نفس الجذر", Z.follicleCut(330, 150, .86, { mites: [[.16, -1, 4, .55], [.22, 1, -5, .55]], eggs: [[.38, -.8, .62, 10, { glow: 1 }], [.45, .75, .62, -12, { glow: 1 }], [.53, -.7, .58, 6, { glow: 1 }]] }) + lab(300, 470, 130, 600, "البيض", C.ORANGE));
// 11 the link in the bio over the blurred drawing
panel("ولو عايز تعمل فيديوهات زي دي… اللينك في البايو", LINKHOOK.frame(Z.follicleCut(330, 150, .86, { mites: DAYMITES }), 2.6, {}));
// 12 crowded: eggs hatch, too many mites in one root
panel("جذر واحد متزنق فيه عتّ كتير", Z.follicleCut(330, 150, .86, { swell: 1, sebum: .2, mites: [[.12, -1.1, 6, .5], [.14, .25, -3, .5], [.16, 1.15, -6, .5], [.22, -.7, 3, .5], [.26, .85, -4, .5], [.33, -1, 5, .46], [.36, .5, 0, .4, { larva: 1 }], [.42, -.5, 4, .38, { larva: 1 }]],
  eggs: [[.48, .8, .46, -10, { hatch: 1 }], [.52, -.85, .44, 8], [.56, .75, .42, 0]] }) + lab(280, 460, 110, 560, "بيض بيفقس", C.ORANGE) + lab(220, 140, 110, 60, "الجذر بيوسع", C.BLUE));
// 13 blepharitis: red itchy lid, white flakes round the lashes
panel("الجفن يحمرّ ويهرش… وقشر أبيض حوالين الرموش", Z.eyeBleph(320, 300, 1.45) + inset(470, 600, 140, '<g transform="translate(470 600) scale(3.2) translate(-' + (320 + 1.45 * 70) + ' -' + (300 + 1.45 * -52) + ')">' + Z.eyeBleph(320, 300, 1.45) + '</g>') +
  LC.line([[421, 225], [440, 465]], "#bd552f", 3) + chip(180, 560, "قشر ملفوف حوالين الرمش", "#6d6a64"));
// 14 the root weakens, the lash falls on the pillow
panel("لحد ما الرمش يقع على المخدة", Z.pillow(320, 400, 1.05, { lashes: [[-20, -40, -.35, 1.1], [80, 90, .5, .8], [-120, 120, 2.6, .9]] }) + '<rect width="640" height="786" fill="#24314d" opacity=".12"/>' + lab(222, 340, 150, 200, "البصيلة", C.ORANGE));
// 15 clean the lid margin every day
(function () { var eye = LC.eyeFront(320, 330, 1.4, { blink: 1, curl: .5 });
  panel("نضّف حافة الجفن كل يوم بغسول مخصوص", eye + Z.pad(250, 330, .9, -10) + PERSON.handTap([240, 322], -2.3, .9, { sleeve: "#d79b8e" }) + chip(470, 120, "غسول للجفون", C.BLUE)); })();
// 16 take the makeup off, don't share mascara
panel("شيل المكياج قبل ما تنام… وماتشاركش الماسكرا", LC.mascara(210, 380, 1.15, -25) + LC.mascara(420, 360, 1.15, 205) + cross(320, 380, 70) + chip(320, 620, "ماتشاركش الماسكرا", "#c0392b"));
// 17 the eye doctor and the special drops
(function () { var P = PERSON.front({ x: 220, y: 520, s: 1.45, legs: "stand", outfit: "doctor", face: { mouth: "smile", eyes: 1 }, arms: [{ rel: [-10, 60], hand: "relaxed", bend: 1 }, { to: [420, 350], hand: "point", bend: -1 }] });
  panel("روح لدكتور عيون… في نقط وعلاج مخصوص", P.svg + Z.drops(500, 420, 1.2, { drop: 1 })); })();
// 18 your lashes are a home with residents
panel("رموشك… بيت فيه سكان", Z.lidMargin({ mites: function (H) { return intoHole(H[2], 10, .46, 4) + intoHole(H[6], 20, .46, 5) + intoHole(H[10], 4, .46, 6) + intoHole(H[17], 14, .42, 7) + intoHole(H[21], 6, .4, 8); } }).svg + chip(320, 70, "سكان", C.ORANGE));
