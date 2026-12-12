// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
function numBox(x, y, txt, sub, col) { return '<rect x="' + (x - 70) + '" y="' + (y - 52) + '" width="140" height="104" rx="10" fill="#fbf8f1" stroke="' + (col || C.ORANGE) + '" stroke-width="3"/><text x="' + x + '" y="' + (y + 12) + '" text-anchor="middle" style="font:800 50px \'Noto Serif\';fill:' + (col || C.ORANGE) + '">' + txt + '</text>' + (sub ? '<text x="' + x + '" y="' + (y + 40) + '" text-anchor="middle" style="font:700 17px \'Noto Sans Arabic\';fill:#2a2016">' + sub + '</text>' : ''); }
function measure(x, y0, y1, txt, col) { col = col || C.ORANGE; return Z.line([[x, y0], [x, y1]], col, 2.4) + Z.line([[x - 12, y0], [x + 12, y0]], col, 2.4) + Z.line([[x - 12, y1], [x + 12, y1]], col, 2.4) + chip(x + 74, (y0 + y1) / 2, txt, col); }
// 1 hook: the baby screaming as the mother lowers him into the tub
var T1 = Z.tub(270, 560, .78, {}), B1 = PERSON.baby({ x: 190, y: T1.wy - 40, s: .33, face: "cry", arms: .45, kick: 1, rot: 8 });
panel("لو البيبي بيصرّخ كل ما تنزّليه البانيو…", T1.back + T1.water + Z.motherAt([B1.joints.back[0] + 10, B1.joints.back[1] + 6], 1.25).svg + B1.svg + T1.front + Z.line([[300, 200], [330, 180]], "#0000", 0));
// 2 the hand in the water says it's fine
var T2 = Z.tub(250, 560, .86, {});
panel("دايقة المية بإيدك… دافية ومظبوطة", T2.back + Z.motherAt([250, T2.wy + 14], 1.45, { arms: [{ sh: -30, el: 8, hand: "flat" }, { sh: -60, el: 60, hand: "relaxed" }], face: { eyes: .9, mouth: "smile" } }).svg + T2.water + T2.front + Z.check(110, 190, 30) + chip(110, 262, "دافية", C.OLIVE));
// 3 the water is innocent: the cold air above it
var B3 = Z.babyInTub(320, 560, .9, { baby: { face: "cry", arms: .2 } });
panel("المية مش هي المشكلة… الهوا اللي فوقها", B3.svg + Z.coldAir(40, 250, 600, 430, 1) + lab(160, 560, 150, 690, "المية دافية", C.OLIVE) + lab(520, 300, 500, 130, "الهوا", C.BLUE));
// 4 five centimetres of water, the upper half wet in the air
var B4 = Z.babyInTub(340, 500, .86, { level: 52, baby: { face: "cry", arms: .2, wet: 1 } });
panel("مية قليلة، حوالي خمسة سنتي", B4.svg + measure(80, B4.T.wy, B4.T.floor, "5 سم") + lab(330, B4.T.wy - 60, 230, 150, "مبلول ومكشوف", C.BLUE));
// 5 skin in section: the water film evaporates and carries the heat away
panel("المية بتتبخر… وبتسحب معاها حرارته", Z.skinCut(320, 470, 1.05, { evap: 1 }) + lab(140, 412, 120, 640, "مية على الجلد", C.BLUE) + lab(260, 330, 170, 150, "بخار", "#6d6a64") + lab(470, 300, 500, 120, "حرارة", C.ORANGE) + lab(560, 560, 520, 700, "الجلد", C.OLIVE));
// 6 out of the shower, wet and shivering before the towel
var W6 = PERSON.front({ x: 270, y: 430, s: 1.45, outfit: { base: "womanCasual", colors: { shirt: "#e9d6c3", shirtD: "#c9b29c" } }, arms: [{ rel: [46, 52], bend: -1, hand: "fist" }, { rel: [-46, 52], bend: 1, hand: "fist" }], face: { eyes: 1, brows: "worried", mouth: "frown" }, legs: "stand" });
panel("زي لما تخرجي من الدش مبلولة", Z.shower(60, 70, 1.3, { on: 1 }) + W6.svg + Z.drops(200, 150, 340, 420, 14) + Z.shiver(270, 230, 120) + Z.towelRail(520, 260, 1.0) + Z.arrow([440, 400], [470, 360], C.BLUE, 3));
// 7 a newborn has three times our skin for his weight
var B7 = PERSON.baby({ x: 260, y: 470, s: .36, face: "calm", wet: 1 });
panel("جلده بالنسبة لوزنه تلات أضعاف جلدنا", B7.svg + Z.heatOut(330, 420, 140, 9, 60) + numBox(500, 160, "×3", "جلد لكل كيلو") );
// 8 the link-in-bio hook over the bath
panel("دوسي على اللينك اللي في البايو", LINKHOOK.frame(Z.babyInTub(300, 500, .86, { baby: { face: "cry" } }).svg, 1.6, { phase: "in" }));
// 9 a washcloth over the chest, warm water poured on it
var B9 = Z.babyInTub(300, 520, .9, { baby: { face: "calm", cloth: 1 } });
panel("فوطة على صدره وبطنه… وصبّي عليها مية دافية", B9.svg + Z.jug(390, 200, 1.0, -48, { pour: 1, to: [B9.b.joints.chest[0] - 40, B9.b.joints.chest[1] - 10] }) + lab(B9.b.joints.belly[0], B9.b.joints.belly[1] - 10, 200, 160, "فوطة دافية", C.ORANGE));
// 10 like a blanket: he calms down
var B10 = Z.babyInTub(300, 540, .9, { baby: { face: "calm", cloth: 1, arms: 0 } });
panel("زي البطانية… أول ما يحس بيها بيسكت", B10.svg + iconBox(400, 40, 210, 150, Z.blanket(105, 75, .62)) + Z.check(120, 150, 26));
// 11 the Moro reflex: the head tips back, the arms fly out
var B11 = PERSON.baby({ x: 200, y: 520, s: .44, face: "cry", arms: "moro", tilt: 16 });
panel("رد فعل مورو: بيحس إنه بيقع", B11.svg + '<path d="M560 470 A70 70 0 0 1 600 570" fill="none" stroke="' + C.BLUE + '" stroke-width="4"/>' + Z.arrow([596, 556], [600, 574], C.BLUE, 4, 14) + lab(B11.joints.chest[0] + 40, B11.joints.chest[1] - 160, 300, 110, "دراعاته بتطير", C.ORANGE) + lab(560, 600, 480, 720, "راسه مالت لورا", C.BLUE));
// 12 the right way in: feet first, a hand under the head and neck
var T12 = Z.tub(250, 580, .8, {}), B12 = PERSON.baby({ x: 190, y: T12.wy - 10, s: .34, face: "calm", rot: 38, kick: .4 });
panel("رجليه الأول، وإيدك سانده راسه ورقبته", T12.back + Z.motherAt([B12.joints.nape[0] + 6, B12.joints.nape[1] + 4], 1.2, { arms: [{ sh: -24, el: 22, hand: "flat" }, { sh: -40, el: 20, hand: "open" }] }).svg + B12.svg + T12.water + T12.front + lab(B12.joints.toe[0], B12.joints.toe[1], 120, 720, "رجليه الأول", C.OLIVE) + lab(B12.joints.nape[0], B12.joints.nape[1], 380, 120, "سانده راسه", C.ORANGE));
// 13 the myth: hotter water is not the fix; 37 degrees, tested with the elbow
var T13 = Z.tub(0, 0, .5, {}), M13 = Z.mother(0, 0, .9, { arms: [{ sh: -10, el: 110, hand: "relaxed" }, { sh: -50, el: 40 }] }), E13 = M13.joints.elbow;
var elbowBox = T13.back + G2("translate(" + (-E13[0]) + " " + (-E13[1] + T13.wy + 4) + ")", M13.svg) + T13.water + T13.front;
panel("سبعة وتلاتين درجة… وجربيها بكوعك", Z.thermo(130, 430, .95, 37, { mark: 37 }) + Z.check(130, 160, 28) + Z.thermo(330, 430, .95, 46, { mark: 46, markC: C.ORANGE }) + Z.steam(330, 190, 110, 4) + Z.cross(330, 160, 24) + chip(130, 700, "37°", C.OLIVE) + chip(330, 700, "سخنة أوي", C.ORANGE) +
  iconBox(420, 330, 200, 230, '<g transform="translate(100 120)">' + elbowBox + '</g>') + lab(520, 450, 520, 620, "كوعك", C.OLIVE));
function G2(tr, inner) { return '<g transform="' + tr + '">' + inner + '</g>'; }
// 14 the odd fact: no shivering, brown fat burns to make heat
var B14 = PERSON.baby({ x: 220, y: 480, s: .42, face: "calm", fat: 1 });
panel("مابيترعشش… بيحرق الدهن البني", B14.svg + lab(B14.joints.back[0], B14.joints.back[1] - 20, 420, 650, "الدهن البني", "#8a4f26") + Z.heatOut(330, 420, 140, 7, 50));
