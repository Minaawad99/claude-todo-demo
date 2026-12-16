// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var t = window.__t;
// 1 hook: the clinic, the doctor at the board with both operations, the heavy patient turned to him
panel("أول سؤال هتسمعه من الدكتور: تكميم ولا تحويل مسار؟", Z.clinic({ t: t }));
// 2 hook: the board up close, the two operations side by side
panel("تكميم ولا تحويل مسار؟", Z.stomach(180, 400, .6, { mode: "sleeve", ghost: .8 }) + Z.bypass(470, 380, .44, { food: 1 }) +
  chip(170, 70, "تكميم", C.BLUE) + chip(470, 70, "تحويل مسار", C.ORANGE) + '<text x="320" y="420" text-anchor="middle" style="font:800 80px \'Noto Serif\';fill:#bd552f">?</text>');
// 3 hook: the wrong choice, heartburn that never ends
panel("والاختيار الغلط ممكن يجيبلك حموضة", Z.heartburn({ t: t }) + iconBox(390, 40, 230, 320, Z.stomach(132, 178, .4, { mode: "sleeve", cut: true, cutOes: true, acid: .55, reflux: .9, burn: 1, pressure: 1 })) + chip(505, 390, "حموضة", C.ORANGE) + Z.line([[470, 360], [345, 470]], "#2a2016", 2) + Z.circ(345, 470, 5, "#2a2016", 0));
// 4 the normal stomach: what both operations start from
panel("المعدة الطبيعية", Z.stomach(330, 360, 1, {}) + lab(500, 120, 560, 60, "قاع المعدة", C.OLIVE) + lab(530, 330, 500, 420, "الانحناء الكبير", C.OLIVE) + lab(250, 520, 110, 640, "البواب", C.BLUE) + lab(280, 100, 140, 70, "المريء", C.BLUE) + lab(420, 520, 480, 690, "شرايين", C.ORANGE));
// 5 the sleeve: the cut line along the stomach
panel("التكميم بيشيل حوالي تلات أرباع المعدة", Z.stomach(330, 380, 1, { dash: 1 }) + chip(480, 90, "٧٥٪ بيتشال", C.ORANGE));
// 6 the sleeve left: a tube like a banana, the removed part as a ghost, the staple line
panel("واللي فاضل أنبوبة قد الموزة", Z.stomach(300, 380, 1, { mode: "sleeve", ghost: 1 }) + lab(330, 380, 140, 700, "خط الدبابيس", C.ORANGE) + lab(450, 300, 500, 110, "الجزء اللي اتشال", "#6d6a64") +
  iconBox(420, 560, 200, 170, Z.banana(100, 90, .6, -30)));
// 7 the sleeve cut open: the inside, the mucosa ridges
panel("من جوه: أنبوبة ضيقة", Z.stomach(300, 380, 1, { mode: "sleeve", cut: true, ghost: .6 }) + lab(300, 330, 120, 160, "بطانة المعدة", C.ORANGE));
// 8 the bypass: nothing removed, a pouch like an egg joined to the bowel
panel("التحويل بيعمل جيب صغير قد البيضة", Z.bypass(320, 390, .78, { food: 1 }) + lab(250, 250, 90, 160, "الجيب", C.ORANGE) + lab(430, 310, 560, 120, "باقي المعدة", "#6d6a64") + lab(350, 520, 560, 560, "المصران", C.OLIVE) +
  iconBox(30, 560, 170, 180, Z.egg(85, 90, .95, 0)));
// 9 the bypass cut open, both routes: food through the pouch and limb, juice through the old road, meeting at the Y
panel("ويوصله بالمصران… فيبقى الشكل Y", Z.bypass(330, 400, .74, { food: 1, juice: 1, cut: true }) + lab(330, 700, 480, 740, "التقاطع Y", C.ORANGE) + lab(140, 560, 80, 700, "عصارة", C.OLIVE));
// 10 the plate and the road: a smaller plate, and a smaller plate with a new road
panel("بيصغّر الطبق… ويغيّر الطريق كمان", chip(320, 90, "تكميم", C.BLUE) + Z.plateTop(170, 230, 1, 130, 1) + Z.plateTop(490, 230, 1, 70, .5) + Z.line([[320, 230], [395, 230]], C.ORANGE, 5) + '<path d="M395 216 L420 230 L395 244 Z" fill="#bd552f"/>' +
  Z.line([[60, 380], [580, 380]], "#b9a98a", 2, ' stroke-dasharray="8 8"') + chip(320, 440, "تحويل", C.ORANGE) + Z.plateTop(130, 590, 1, 70, .5) + Z.roadSign(420, 580, .75));
// 11 weight: close, the bypass a little ahead (long-term trials)
panel("الاتنين قريبين… والتحويل بفرق صغير", '<g data-flat="1">' + bars() + '</g>');
function bars() { var g = '<path d="M90 640 H560" stroke="#2a2016" stroke-width="3"/>', v = [[170, 55, C.BLUE, "تكميم"], [430, 62, C.ORANGE, "تحويل"]];
  v.forEach(function (q) { var h = q[1] * 7; g += '<rect x="' + (q[0] - 60) + '" y="' + (640 - h) + '" width="120" height="' + h + '" fill="' + q[2] + '" stroke="#2a2016" stroke-width="2.4"/>' + '<text x="' + q[0] + '" y="' + (620 - h) + '" text-anchor="middle" style="font:800 40px \'Noto Serif\';fill:#2a2016">~' + q[1] + '٪</text>' + '<text x="' + q[0] + '" y="690" text-anchor="middle" style="font:800 26px \'Noto Sans Arabic\';fill:#2a2016">' + q[3] + '</text>'; });
  return g + '<text x="320" y="110" text-anchor="middle" style="font:800 24px \'Noto Sans Arabic\';fill:#2a2016">من الوزن الزيادة بعد ٥ سنين</text>'; }
// 12 diabetes: food reaches the far bowel early, hormones, the meter drops
panel("السكر بيتحسن أكتر مع التحويل", Z.bypass(250, 390, .66, { food: 1 }) + Z.meter(520, 520, .9, "١١٠", C.OLIVE) + lab(290, 640, 420, 250, "هرمونات الشبع", C.ORANGE));
// 13 heartburn: the sleeve's narrow tube, high pressure, acid pushed up the oesophagus
panel("الضغط جواها عالي… فيزق الحامض لفوق", Z.stomach(300, 420, 1, { mode: "sleeve", cut: true, cutOes: true, acid: .45, reflux: .85, burn: 1, pressure: 1, les: "weak" }) + lab(300, 160, 120, 110, "الحامض طالع", C.OLIVE) + lab(320, 420, 500, 600, "ضغط عالي", C.ORANGE));
// 14 the link-in-bio hook over the heartburn drawing
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(Z.stomach(300, 420, 1, { mode: "sleeve", cut: true, cutOes: true, acid: .45, reflux: .85, burn: 1, pressure: 1 }), 2.6, { phase: "in" }));
// 15 the bypass pouch has almost no acid: the acid stays in the sealed stomach
panel("الجيب الصغير تقريباً مفيهوش حامض", Z.bypass(320, 400, .78, { cut: true, acid: .5 }) + lab(250, 250, 130, 130, "جيب من غير حامض", C.BLUE) + lab(440, 420, 500, 110, "الحامض محبوس هنا", C.OLIVE));
// 16 the price: vitamins for life, dumping with sweets
panel("فيتامينات طول العمر… ودوخة مع السكريات", Z.bottle(110, 230, .9, "#bd552f", "B12") + Z.bottle(320, 230, .9, "#4a6f8a", "حديد") + Z.bottle(530, 230, .9, "#5e653a", "كالسيوم") + Z.sweets(320, 560, 1));
// 17 painkillers and smoking: an ulcer at the join
panel("المسكنات والسجاير… قرحة عند التوصيلة", Z.bypass(330, 330, .7, { ulcer: 1 }) + Z.blister(170, 650, .8, -8) + Z.cigarette(470, 670, .9, -10) + lab(325, 268, 120, 130, "قرحة", C.ORANGE));
// 18 the sleeve can't be undone: the removed part on the tray
panel("التكميم مالوش رجوع", Z.tray(320, 260, 1.2) + Z.stomach(300, 590, .5, { mode: "sleeve", ghost: .5 }) + chip(520, 440, "مش هيرجع", C.ORANGE));
// 19 the sleeve can become a bypass later
panel("ممكن يتحوّل بعدين لتحويل مسار", Z.stomach(150, 400, .52, { mode: "sleeve" }) + Z.line([[260, 400], [340, 400]], C.ORANGE, 6) + '<path d="M336 386 L360 400 L336 414 Z" fill="#bd552f"/>' + Z.bypass(480, 380, .4, {}));
// 20 both are done by keyhole surgery
panel("الاتنين بالمنظار", Z.belly(320, 440, .95, {}) + lab(320, 230, 470, 110, "الكاميرا", C.BLUE) + lab(205, 383, 110, 720, "فتحة صغيرة", C.ORANGE));
// 21 taste changes: the tongue and the sweets they don't want any more
panel("طعم الأكل بيتغير… والحلويات مبقوش طايقينها", Z.tongue(200, 330, 1.1) + Z.sweets(470, 560, .7) + cross(470, 560));
function cross(x, y) { return '<path d="M' + (x - 90) + ' ' + (y - 70) + ' L' + (x + 90) + ' ' + (y + 70) + ' M' + (x + 90) + ' ' + (y - 70) + ' L' + (x - 90) + ' ' + (y + 70) + '" stroke="#bd552f" stroke-width="12" stroke-linecap="round"/>'; }
