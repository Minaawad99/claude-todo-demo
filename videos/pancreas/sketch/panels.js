var T = function (u) { return u; };
// 1 hook: the man, his older self in the mirror, the pancreas glowing through his belly, the hourglass running twice as fast
var M2 = Z.man(470, 690, 1.35, { old: 1, head: { turn: -.25 } });
var M1 = Z.man(190, 760, 1.6, { xray: 1, glow: 1, dimOthers: .15, head: { turn: .3 }, face: { look: [.8, 0], brows: "raised", mouth: "o" } });
panel("في عضو في جسمك بيكبّرك الضعف…", Z.mirror(470, 380, 270, 640, M2.svg) + M1.svg + lab(178, 655, 90, 380, "البنكرياس", C.ORANGE) + Z.hourglass(575, 690, .3, { k: .6, fast: 1 }) + chip(575, 568, "٢×", C.ORANGE));
// 2 hook close: inside the belly, the pancreas glows behind the stomach
panel("…وإنت مش واخد بالك", Z.organs(320, 380, .82, { stomach: .4, glow: 1, dimOthers: .55 }) + lab(470, 455, 470, 660, "البنكرياس", C.ORANGE) + lab(170, 300, 120, 120, "الكبد", "#6d6a64") + lab(540, 300, 560, 120, "المعدة", "#6d6a64"));
// 3 the pancreas itself
panel("البنكرياس… ورا المعدة، طوله شبر", Z.pancreas(320, 360, .95, { glow: .4 }) + lab(150, 330, 90, 120, "الرأس", C.OLIVE) + lab(320, 330, 330, 120, "الجسم", C.OLIVE) + lab(540, 300, 560, 160, "الديل", C.OLIVE) + lab(120, 470, 140, 650, "الاتني عشر", "#6d6a64") +
  '<path d="M130 560 H600" stroke="#2a2016" stroke-width="2"/><path d="M130 548 V572 M600 548 V572" stroke="#2a2016" stroke-width="2"/>' + chip(365, 600, "١٥ سم ≈ شبر", C.ORANGE));
// 4 job one: the juice, the acini, the duct and the bottle
panel("بيطلع عصارة… لتر ونص في اليوم", Z.pancreas(320, 175, .58, { duct: 1, flow: 1 }) + '<circle cx="230" cy="500" r="200" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="r4"><circle cx="230" cy="500" r="197"/></clipPath><g clip-path="url(#r4)">' + Z.acini(230, 520, .82, { flow: 1 }) + '</g>' + Z.line([[300, 175], [270, 302]], "#2a2016", 1.6) + Z.bottle(540, 560, .62, { fill: .9 }) + lab(120, 470, 80, 300, "خلايا العصارة", "#7d3d6c"));
// 5 job two: the islet and its beta cells
panel("والتانية أهم: الإنسولين", Z.islet(320, 380, 1.2, { beta: 1 }) + lab(330, 370, 450, 690, "خلايا بيتا", C.ORANGE) + lab(110, 200, 120, 90, "خلايا العصارة", "#7d3d6c"));
// 6 the key and the door of the cell
panel("الإنسولين هو المفتاح", Z.cellDoor(320, 420, .9, { dock: 1, open: 1, sugar: .6 }) + lab(194, 296, 120, 110, "الإنسولين", C.ORANGE) + lab(419, 400, 520, 120, "باب السكر", C.OLIVE) + lab(80, 160, 90, 700, "سكر", C.BLUE) + '<g transform="translate(470 650)">' + Z.key(0, 0, .7, -20) + '</g>');
// 7 the delivery analogy
panel("زي الدليفري… محدش فتحله", Z.doorScene(320, 470, .95, { wait: 1 }));
// 8 snacking all day: clock, biscuit, the insulin line that never comes down
panel("كل شوية بسكوتة…", Z.clock(170, 150, .7, 4, 20) + Z.biscuit(470, 170, .9, { bite: 1 }) + Z.insulinChart(60, 360, 520, 300, "snack", 1) + tag(320, 720, "الإنسولين طول اليوم عالي", C.ORANGE));
// 9 the cells stop listening
panel("الخلايا تزهق وتبطل تسمعله", Z.cellDoor(320, 420, .9, { resist: 1, sugar: 1 }) + lab(194, 296, 140, 700, "مستقبل مقفول", "#6d6a64"));
// 10 the pump that never cools
panel("زي موتور شغال من غير ما يبرد", Z.pump(320, 420, 1.05, { hot: 1 }));
// 11 tired pancreas, high sugar
panel("لحد ما يتعب… والسكر يعلى", Z.pancreas(320, 220, .7, { tired: 1, islets: .6 }) + Z.bloodVessel(320, 560, .82, { sugar: 1 }) + tag(320, 400, "السكر من النوع التاني", C.ORANGE));
// 12 the artery and the clot
panel("بيبوّظ الشرايين… والجلطة", Z.artery(320, 400, .9, { plaque: 1, clot: 1, sticky: 1 }) + lab(320, 300, 420, 110, "ترسيب", "#b38a1e") + lab(380, 420, 520, 650, "جلطة", C.ORANGE));
// 13 Egypt, one in five
panel("واحد من كل خمسة", Z.egypt(330, 250, .5) + Z.crowd(320, 600, 1, 2));
// 14 the myth: not only sweets, the paunch and the long sit
panel("مش الحلويات بس… الكرش والقعدة", Z.couch(320, 700, 1.25, { belly: 1 }) + Z.clock(520, 140, .55, 11, 40));
// 15 the fix: meals on time, nothing between, an early dinner and 12 hours at night
panel("مواعيد ثابتة… و١٢ ساعة بالليل", Z.clock(320, 180, 1.05, 8, 0, { arc: [8, 8], arcCol: "#4a6f8a" }) + Z.moon(150, 120, .7) + Z.plate(160, 470, .8) + Z.plate(480, 470, .8) + Z.insulinChart(60, 560, 520, 170, "meals", 1));
// 16 the walk
panel("اتمشى عشر دقايق بعد الأكل", Z.walker(320, 720, 1.55, { muscle: 1 }) + lab(330, 520, 470, 260, "العضلة بتسحب السكر", C.OLIVE));
// 17 the odd fact: the islets are under 2 %
panel("أقل من ٢٪ من البنكرياس", Z.pancreas(320, 330, .95, { islets: 1 }) + '<text x="320" y="640" text-anchor="middle" style="font:800 120px \'Noto Serif\';fill:#bd552f">2%</text>');
