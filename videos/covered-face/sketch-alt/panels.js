// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var t = window.__t;
// 1 hook: the bedroom at night, the duvet over his head; a magnifier shows what is under it
var H1 = Z.bedroomScene({ cover: 1 });
var U1 = Z.underCut(300, 330, 1.05, .75, { loop: true });
panel("لو بتنام وإنت مغطي وشك وراسك… ممكن تموت", H1.svg +
  Z.line([[H1.top[6][0], H1.top[6][1] - 4], [250, 330]], "#fbf8f1", 3, ' stroke-dasharray="6 5"') + '<circle cx="' + H1.top[6][0] + '" cy="' + (H1.top[6][1] - 4) + '" r="6" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/>' +
  Z.magnifier(200, 220, 150, Z.G('translate(-100 -100)', U1.svg)) + chip(200, 410, "تحت البطانية", C.ORANGE));
// 2 the breath: out of the nose, along the duvet, back in
var U2 = Z.underCut(330, 470, 1.3, .45, { loop: true });
panel("ومش من البرد… من نَفَسك إنت", U2.svg + lab(U2.nose[0] + 120, U2.nose[1] - 50, 470, 150, "النفس الطالع", C.ORANGE) + lab(U2.nose[0] - 110, U2.nose[1] - 40, 150, 150, "بيرجع تاني", C.BLUE));
// 3 the baby in the cot with the blanket over its face
var K3 = Z.cotScene(320, 400, .98, { blanket: "over" });
panel("وخصوصاً لو اللي نايم كده طفل صغير", K3.svg + lab(K3.baby.joints.head[0] + 40, K3.baby.joints.head[1], 540, 110, "وشه متغطي", C.ORANGE));
// 4 room air vs breath out: two jars of molecules
var J1 = Z.cloud(70, 260, 250, 600, [["n2", 30], ["o2", 9], ["co2", 1]], 9, 1), J2 = Z.cloud(390, 260, 570, 600, [["n2", 28], ["o2", 6], ["co2", 14]], 9, 2);
panel("ثاني أكسيد كربون أكتر بحوالي ١٠٠ مرة", Z.jar(160, 430, 210, 360, J1) + Z.jar(480, 430, 210, 360, J2) +
  chip(160, 650, "هوا الأوضة", C.BLUE) + chip(480, 650, "النَفَس الطالع", C.ORANGE) + Z.N("0.04%", 160, 715, 34, C.BLUE) + Z.N("4%", 480, 715, 40, C.ORANGE) +
  chip(320, 90, "× ١٠٠", C.ORANGE) + Z.mol("co2", 110, 160, 13, 0) + Z.T("ثاني أكسيد الكربون", 250, 168, 22, C.INK, 800) + Z.mol("o2", 440, 160, 13, 0) + Z.T("أكسجين", 520, 168, 22, C.INK, 800));
// 5 stale air: oxygen falls, CO2 rises, it gets hot
var U5 = Z.underCut(330, 520, 1.3, 1, { loop: true, heat: true });
panel("الأكسجين بيقل، والكربون بيزيد، والجو بيسخن", U5.svg + '<rect x="20" y="20" width="420" height="150" rx="12" fill="#fbf8f1" stroke="#2a2016" stroke-width="2" opacity=".95"/>' +
  Z.gauge(40, 40, 200, .45 + .1 * Math.sin(t), C.BLUE, "أكسجين ↓") + Z.gauge(40, 80, 200, .85, "#3b3b3e", "ثاني أكسيد الكربون ↑") + Z.gauge(40, 120, 200, .8, C.RED, "حرارة ↑") + Z.thermo(560, 200, 150, .85, 1.1));
// 6 the bag analogy
panel("زي ما تنفخ في كيس… وترجع تتنفس منه", Z.bagScene(230, 360, 1.25));
// 7 the brain's CO2 sensor in the medulla
var HB = Z.headBrain(300, 380, 1.18, { sense: 1 });
panel("المخ فيه حساس بيحس بالكربون", HB + Z.mol("co2", 390, 600, 11, .4) + Z.mol("co2", 420, 640, 11, 2) + Z.mol("co2", 360, 660, 11, 1) +
  lab(326, 452, 520, 560, "حساس الكربون", C.ORANGE) + lab(290, 520, 120, 660, "جذع المخ", C.OLIVE) + lab(250, 260, 110, 110, "المخ", "#6d6a64"));
// 8 he turns and pushes the duvet off his face
var H8 = Z.bedroomScene({ cover: 0, lift: 1, pose: { arms: [{ sh: 125, el: -95, hand: "open" }, { sh: 4, el: 18 }], head: { tilt: -6 }, face: { eyes: .7, brows: "raised", mouth: "o" } } });
panel("فيخليك تتقلب أو تزق الغطا وإنت نايم", H8.svg);
// 9 the link-in-bio hook over the last drawing
panel("ولو عايز تعمل فيديوهات زي دي… دوس على اللينك اللي في البايو", LINKHOOK.frame(H8.svg, 2.2, { phase: "in" }));
// 10 the baby can't push the blanket away
var K10 = Z.cotScene(320, 330, 1.25, { blanket: "over", arms: "reach" });
panel("الطفل الرضيع مش بيعرف يزق البطانية من على وشه", K10.svg + lab(K10.baby.joints.hands[0][0], K10.baby.joints.hands[0][1], 520, 690, "إيده لسه ضعيفة", C.ORANGE));
// 11 who else is at risk
var q = function (x, y, inner, cap, col) { return '<g transform="translate(' + x + ' ' + y + ')"><rect width="290" height="330" rx="14" fill="#f6efdf" stroke="#2a2016" stroke-width="2"/>' + inner + '</g>' + chip(x + 145, y + 300, cap, col); };
panel("المنوم، الشرب، القلب والصدر، والشخير", q(20, 20, Z.pills(165, 130, 1.25), "منوم", C.ORANGE) + q(330, 20, Z.heartLungs(145, 140, 1.05), "القلب والصدر", C.RED) +
  q(20, 370, bottles(145, 150), "شارب", "#6d6a64") + q(330, 370, Z.G("", Z.faceUp(150, 200, .78, { mouth: "open" })) + zzz(220, 110) + '<rect x="40" y="40" width="14" height="40" fill="#2a2016"/><rect x="62" y="40" width="14" height="40" fill="#2a2016"/>', "بيشخر ونفسه بيتقطع", C.BLUE));
// 12 waking with a headache
panel("ممكن تصحى مصدع ومرهق", Z.bedroomScene({ cover: 0, slippers: false, time: "7:30" }).svg.replace(/<g transform="translate\(430/, '<g opacity="0" transform="translate(430') + sitter());
// 13 the fix for an adult: face out, beanie, socks
var H13 = Z.bedroomScene({ cover: 0, pose: { outfit: { base: "home", hat: "beanie", colors: { shirt: "#9db6cf", shirtD: "#7894b0", pants: "#8ea6bd", pantsD: "#6f879f" } } } });
panel("سيب مناخيرك وبقك برة الغطا… والبس طاقية خفيفة", H13.svg + lab(H13.hx - 170 * H13.s, H13.hy - 40 * H13.s, 170, 250, "مناخيرك وبقك برة", C.OLIVE) + lab(H13.hx - 200 * H13.s, H13.hy - 40 * H13.s, 420, 330, "طاقية خفيفة", C.BLUE));
// 14 the safe cot
var K14 = Z.cotScene(320, 390, .98, { blanket: "chest", feet: true });
panel("على ضهره، ورجليه في آخر السرير، والغطا لحد صدره", K14.svg + lab(K14.baby.joints.chest[0], K14.baby.joints.chest[1] + 30, 540, 120, "الغطا لحد صدره", C.OLIVE) +
  lab(K14.baby.joints.feet[0][0], K14.baby.joints.feet[0][1] + 20, 560, 720, "رجليه في آخر السرير", C.BLUE) + lab(K14.baby.joints.head[0] - 30, K14.baby.joints.head[1], 110, 110, "على ضهره", C.ORANGE));
// 15 overheating vs a light layer
var KA = Z.cotScene(170, 380, .66, { blanket: "heavy", mouth: "cry" }), KB = Z.cotScene(470, 380, .66, { blanket: "chest" });
panel("السخونية أخطر عليه من البرد", KA.svg + KB.svg + Z.thermo(50, 300, 140, .95, .9) + chip(170, 720, "ملفوف زيادة", C.RED) + chip(470, 720, "غطا خفيف", C.OLIVE));
// 16 one in four
var tiles = ""; for (var i = 0; i < 4; i++) { var cs = Z.cotScene(95 + i * 150, 330, .36, { blanket: i === 2 ? "over" : "chest" }); tiles += (i === 2 ? '<rect x="' + (25 + i * 150) + '" y="210" width="140" height="240" rx="12" fill="none" stroke="#bd552f" stroke-width="5"/>' : "") + cs.svg; }
panel("حوالي واحد من كل أربعة اتلاقى راسه متغطية", tiles + Z.N("1", 430, 600, 110, C.ORANGE) + Z.T("من كل", 330, 580, 34, C.INK, 800) + Z.N("4", 230, 600, 110, C.INK));

// small helpers used above
function zzz(x, y) { var s = ""; for (var i = 0; i < 3; i++) { var p = (t * .45 + i / 3) % 1; s += '<text x="' + (x + p * 40 + i * 4) + '" y="' + (y - p * 70) + '" style="font:800 ' + (22 + 16 * p) + 'px \'Noto Serif\';fill:#4a6f8a" opacity="' + Math.sin(p * Math.PI).toFixed(2) + '">z</text>'; } return s; }
function bottles(x, y) { return '<ellipse cx="' + x + '" cy="' + (y + 120) + '" rx="110" ry="10" fill="#000" opacity=".2"/>' +
  Z.solid([[x - 70, y - 20], [x - 70, y - 70], [x - 60, y - 90], [x - 60, y - 130], [x - 44, y - 130], [x - 44, y - 90], [x - 34, y - 70], [x - 34, y + 118], [x - 70, y + 118]], "#4e6b38", 2.2) +
  '<rect x="-66" y="0" width="28" height="44" transform="translate(' + x + ' ' + y + ')" fill="#efe3c2" stroke="#2a2016" stroke-width="1.6"/>' + Z.line([[x - 62, y - 60], [x - 62, y + 110]], "#fff", 4, ' opacity=".5"') +
  Z.solid([[x, y + 10], [x + 70, y + 10], [x + 62, y + 118], [x + 8, y + 118]], "#f2e9d8", 2) + '<path d="M' + (x + 3) + ' ' + (y + 50) + ' H' + (x + 67) + ' L' + (x + 62) + ' ' + (y + 118) + ' H' + (x + 8) + ' Z" fill="#d9a441" opacity=".85"/>' + Z.line([[x + 12, y + 20], [x + 16, y + 108]], "#fff", 4, ' opacity=".6"'); }
function sitter() { var base = { x: 360, s: 1.2, legs: "sit", outfit: { base: "home", colors: { shirt: "#9db6cf", shirtD: "#7894b0", pants: "#8ea6bd", pantsD: "#6f879f" } },
    face: { eyes: .35, brows: "worried", mouth: "frown", tired: true }, head: { tilt: -8 } };
  base.y = 505;
  var hd = PERSON.front(base).joints.head;
  base.arms = [{ to: [hd[0] - 6, hd[1] - 10], hand: "flat", bend: 1, rot: -20 }, { to: [base.x + 60, base.y + 6], hand: "relaxed", bend: -1 }];
  var P = PERSON.front(base), s = "";
  for (var i = 0; i < 5; i++) { var a = -2.4 + i * .28; s += Z.line([[hd[0] + Math.cos(a) * 66, hd[1] + Math.sin(a) * 66], [hd[0] + Math.cos(a) * 90, hd[1] + Math.sin(a) * 90]], "#bd552f", 4); }
  return P.svg + s; }
