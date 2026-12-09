// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var GLOWBG = '<rect width="640" height="786" fill="#f3e3c8"/>';
// 1 hook: her face glowing, «six weeks»
panel("فيه أكلة… لو كلتيها ست أسابيع", Z.face(320, 300, 250, { glow: 1, face: { mouth: "smile" } }) + chip(320, 700, "٦ أسابيع… من غير كريم", C.ORANGE));
// 2 the study: before / after photos
panel("دراسة في جامعة سانت أندروز", Z.photo(180, 330, 220, 260, Z.face(0, -10, 170, { dull: .8, face: { mouth: "neutral" } }), "قبل", -4) + Z.photo(460, 340, 220, 260, Z.face(0, -10, 170, { glow: .9, seed: 2 }), "بعد ٦ أسابيع", 4));
// 3 the carrot, whole with its leaves, and cut
panel("أول أكلة: الجزر", Z.carrot(200, 330, 1.25, { rot: 42 }) + lab(330, 470, 470, 650, "الجزر", C.ORANGE));
// 4 the pigment: slice + beta-carotene formula
panel("صبغة اسمها الكاروتين", Z.carrotSlice(320, 560, 2.2, { pig: 1 }) + Z.betaCarotene(320, 200, 1.6, { glow: 1 }) + chip(320, 330, "بيتا كاروتين", C.ORANGE));
// 5 the gut takes it in, the blood carries it
panel("الأمعاء بتمتص الصبغة، والدم يوصّلها", Z.villi(40, 230, 1.0, { pig: 1, inside: 1, flow: 1 }) + lab(180, 300, 120, 120, "الأمعاء", C.OLIVE) + lab(520, 576, 480, 720, "الدم", C.RED));
// 6 it settles in the skin
panel("لحد الجلد… وتستقر فيه", Z.skinCut(40, 180, 1.0, { carot: 1, flow: 1, hi: "epi" }) + lab(300, 260, 160, 100, "البشرة", C.ORANGE) + lab(480, 560, 470, 740, "الكاروتين", C.ORANGE));
// 7 the golden glow
panel("لون دهبي خفيف، كأنه ضي من جوه", Z.face(320, 320, 270, { glow: 1, seed: 1 }));
// 8 three portions a day, six weeks
panel("٣ حصص في اليوم… ست أسابيع", Z.plate(320, 250, 1.3, Z.carrot(-150, -10, .55, { leaves: false, rot: -4 }) + Z.kiwi(60, -10, .45) + Z.tomato(140, -14, .9)) + Z.calendar(320, 560, 1.3, "٦"));
// 9 more attractive than a sun tan
panel("أحلى وأصح من سُمرة الشمس", Z.face(170, 330, 170, { tan: 1, face: { mouth: "neutral" } }) + Z.face(470, 330, 170, { glow: 1, seed: 3 }) + chip(170, 600, "سُمرة الشمس", "#8a5a40") + chip(470, 600, "لون الكاروتين", C.ORANGE));
// 10 water vs fat
panel("مابيدوبش في المية… بيدوب في الدهون", Z.glassWater(200, 360, 1.1) + Z.oilDrop(490, 430, 1.5, { k: 1 }) + chip(200, 680, "مية ✗", C.BLUE) + chip(490, 680, "دهون ✓", C.ORANGE));
// 11 only a little gets in
panel("مايستفيدش غير بحتة صغيرة", Z.villi(40, 230, 1.0, { pig: 1, inside: .15 }));
// 12 link in bio
panel("دوسي على اللينك اللي في البايو", LINKHOOK.frame(Z.villi(40, 230, 1.0, { pig: 1, inside: .15 }), 2.2, { phase: "in", w: 640, h: 786 }));
// 13 the avocado
panel("والحل هنا: الأفوكادو", Z.avocado(210, 380, 1.55, { half: 1, oil: 1 }) + Z.avocado(470, 420, 1.15, { rot: 10 }) + lab(250, 470, 330, 660, "دهون صحية", C.OLIVE));
// 14 fat carries carotene in
panel("بتمسك الكاروتين وتدخّله الدم", Z.villi(40, 230, 1.0, { pig: 1, fat: 1, inside: 1, flow: 1 }) + lab(70, 270, 120, 110, "دهون + كاروتين", C.OLIVE));
// 15 six times more
panel("بيمتص الكاروتين أكتر بست مرات", Z.bars(320, 300, 1.4, { k: 1 }) + Z.carrot(120, 590, .45, { leaves: false }) + Z.carrot(350, 590, .45, { leaves: false }) + Z.avocado(520, 590, .5, { half: 1 }) +
  '<text x="430" y="200" text-anchor="middle" style="font:700 92px \'Noto Serif\';fill:' + C.ORANGE + '">×٦</text>');
// 16 the kiwi, vitamin C
panel("الكيوي مليان فيتامين سي", Z.kiwi(250, 470, 1.8, { c: 1 }) + Z.kiwi(520, 640, .7, { whole: 1 }) + Z.vitC(470, 170, 1.15));
// 17 collagen, the net that holds the skin
panel("الكولاجين زي الشبكة اللي شايلة الجلد", Z.skinCut(40, 180, 1.0, { hi: "derm" }) + lab(260, 420, 150, 690, "الكولاجين", C.ORANGE));
// 18 vitamin C ties the threads
panel("فيتامين سي بيربط خيوط الشبكة", chip(320, 70, "من غير فيتامين سي", "#6d6a64") + Z.collagen(320, 200, 1.2, { k: .15 }) + chip(320, 400, "مع فيتامين سي", C.ORANGE) + Z.collagen(320, 540, 1.2, { k: 1, ties: 1 }));
// 19 lentils
panel("وهنا ييجي دور العدس", Z.lentils(320, 420, 1.45) + lab(320, 330, 470, 150, "عدس", C.ORANGE));
// 20 amino acids, the bricks
panel("الأحماض الأمينية، الطوب", Z.amino(320, 200, 1.4, { k: 0 }) + Z.amino(320, 430, 1.4, { k: 1 }) + Z.collagen(320, 640, .9, { k: 1 }) + chip(520, 330, "سلسلة", C.OLIVE));
// 21 keratin: hair and nails
panel("والكيراتين: شعرك وضوافرك", Z.hairLock(170, 400, 1.3) + Z.nailTip(440, 430, 1.5) + lab(440, 360, 520, 120, "الضافر", C.OLIVE) + lab(180, 300, 150, 110, "الشعر", C.OLIVE));
// 22 the palm turns orange
panel("كفّ إيدك ممكن يقلب برتقالي", Z.palm(300, 400, .9, { orange: 1 }));
