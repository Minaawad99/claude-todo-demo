// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var C = Z.C;
// 1 hook: the gym, a man barefoot on the analyser, the screen lit
panel("لو طلعت على جهاز الإن بودي في الجيم…", Z.gym(640, 786, 660, { mx: 330 }) + Z.kettlebell(60, 700, .9) + Z.kettlebell(110, 706, 1, "#2c2f33") + Z.waterBottle(585, 712, .85, { level: .8 }) + Z.onMachine(190, 720, 1.38, { screen: "body", k: 1 }).svg);
// 2 hook: the screen with muscle and fat, and what it claims to know: a thigh cut
panel("هيقولك جواك كام كيلو عضل، وكام كيلو دهون", Z.screenFront(320, 230, .95, { k: 1 }) + Z.thighCut(320, 560, .95, {}) + lab(262, 520, 110, 720, "عضل", C.MUS) + lab(452, 600, 560, 736, "دهون", "#a77a12") + lab(320, 562, 560, 450, "عضمة", "#8a7a55"));
// 3 hook: never saw a gram of fat
panel("مع إنه عمره ما شاف ولا جرام دهون", Z.fatTissue(320, 393, 1, { w: 640, h: 786, r: 54 }) + Z.eyeCross(320, 380, 1.5) + chip(320, 700, "ولا جرام اتشاف", C.ORANGE));
// 4 the plates under the feet and in the grips
var M4 = Z.onMachine(0, 0, 1, {}).wr, S4 = 4.6;
panel("تحت رجليك وفي المقابض ألواح معدن", Z.onMachine(-40, 700, 3.6, { screen: "body", glow: .8 }).svg + '<clipPath id="in4"><circle cx="420" cy="230" r="170"/></clipPath><circle cx="420" cy="230" r="176" fill="#eee5d0" stroke="#2a2016" stroke-width="4"/><g clip-path="url(#in4)"><rect x="240" y="50" width="360" height="360" fill="#eee5d0"/>' + Z.onMachine(420 - (M4[0] + 10) * S4, 230 - (M4[1] - 4) * S4, S4, { screen: "body", glow: .8 }).svg + '</g>' + lab(410, 628, 150, 740, "ألواح الرجل", C.BLUE) + lab(470, 150, 170, 90, "مقبض بلوح معدن", C.BLUE));
// 5 the body is mostly salty water
panel("وجسمك أغلبه مية مالحة", Z.bodyFront(320, 380, 1.45, { water: .6 }).svg);
// 6 muscle: three quarters water, the current runs
panel("العضلة حوالي تلات أرباعها مية", Z.muscleBlock(350, 390, 1.0, { water: 1, cur: 1 }) + lab(230, 330, 150, 150, "عضلة", C.MUS) + chip(470, 620, "75% مية", C.BLUE));
// 7 fat: nearly dry, the current gets stuck
panel("إنما الدهن ناشف تقريبًا", Z.fatTissue(320, 393, 1, { w: 640, h: 786, cur: 1 }) + chip(320, 720, "10–20% مية بس", C.ORANGE));
// 8 asphalt and sand
panel("زي عربية على أسفلت، وعربية غرزت في رملة", Z.carRoads(320, 300, 1));
// 9 the current's path, hand to foot
panel("من إيدك لحد رجلك", Z.bodyFront(320, 380, 1.45, { path: ["ra", "tr", "rl"], ghost: .9 }).svg);
// 10 five segments
panel("دراع يمين، ودراع شمال، والرجلين، والوسط", Z.bodyFront(320, 380, 1.45, { seg: 1 }).svg + chip(120, 300, "يمين 3.6", "#c0544a") + chip(520, 300, "شمال 3.3", "#d9766a") + chip(320, 120, "الوسط 26.1", C.BLUE) + chip(150, 600, "رجل 9.4", C.OLIVE) + chip(490, 600, "رجل 9.3", "#7d8a4f"));
// 11 cells: slow goes round, fast goes through
panel("بطيئة تلف حواليها، وسريعة تخترقها", Z.cellsField(320, 390, 1.1, {}) + chip(150, 90, "ذبذبة بطيئة", C.ORANGE) + chip(470, 720, "ذبذبة سريعة", C.BLUE));
// 12 the sum
panel("والباقي يكتبهولك دهون", Z.stackChart(260, 420, 1, { brace: 1 }));
// 13 the bottle in the stomach
panel("لأنها لسه في معدتك… فتتحسب دهون", Z.stomach(330, 400, 1.8, { level: .75 }) + Z.waterBottle(130, 650, 1.3, { level: .3, rot: -20 }) + Z.lcdNum(480, 130, 1, "+1.0 kg", C.ORANGE));
// 14 the trunk: wide and short; the arm: thin and long
panel("وسطك نص وزنك… بس عُشر التعطيل", Z.tube(80, 220, 1, 480, 26, { cur: 1, speed: .25 }) + Z.tube(220, 520, 1, 200, 120, { cur: 1, speed: 1 }) + chip(320, 140, "دراع: رفيع وطويل", C.ORANGE) + chip(320, 700, "وسط: عريض وقصير", C.BLUE));
