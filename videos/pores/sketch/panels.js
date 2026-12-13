// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
function woman(cx, headY, s, face, arm) {   // the kit's woman, bust close-up; arm: wrist target for her right hand (viewer's right)
  var o = { x: cx, y: 0, s: s, outfit: "womanCasual", breath: .5, face: face || { mouth: "neutral" } };
  var j = PERSON.front(o).joints; o.y = headY - j.head[1];
  if (arm) o.arms = [{}, { to: arm, hand: "relaxed", bend: 1 }];
  return PERSON.front(o);
}
// 1 hook: ice on the cheek, a big ✗
var W1 = woman(290, 330, 4.2, { mouth: "neutral", look: [.5, 0], brows: "raised" }, [445, 600]);
var HW = W1.joints.wr[1];
panel("التلج والمية الساقعة مش بيقفّلوا المسام", W1.svg + Z.iceCube(HW[0] - 30, HW[1] - 165, .9, { rot: -14 }) + Z.cross(540, 120, 1));
// 2 no muscle: the pore in section, its opening marked
panel("المسام مافيهاش ولا عضلة تفتح وتقفل", Z.poreCut(290, 260, .92, { oil: .6 }) +
  lab(290, 255, 160, 120, "الفتحة", C.ORANGE) + lab(305, 395, 520, 150, "غدة الزيت", C.OLIVE) + lab(290, 470, 470, 650, "القناة", C.BLUE) + lab(290, 580, 120, 700, "البصيلة", "#6d6a64"));
// 3 pipe analogy
panel("زي ماسورة رفيعة بتطلّع زيت", Z.pipe(320, 420, 1.3) + chip(320, 120, "زيت لفوق", C.ORANGE) + Z.arrow([450, 560], [450, 300], C.ORANGE, 5));
// 4 hot water: steam softens the oil, opening the same width
panel("البخار بيليّن الزيت… الفتحة زي ما هي", Z.poreCut(290, 330, .92, { oil: 1, soft: 1 }) + chip(140, 90, "بخار", C.BLUE) +
  '<path d="M262 345 V300 M318 345 V300 M262 310 H318" stroke="#bd552f" stroke-width="3"/>' + chip(290, 270, "نفس العرض", C.ORANGE));
// 5 clogged and stretched
panel("بيسدّوا الفتحة ويمطّوها", Z.poreCut(290, 260, .92, { clog: 1, stretch: 1 }) + lab(290, 290, 130, 120, "زيت", C.ORANGE) + lab(300, 330, 500, 120, "خلايا ميتة", "#6d6a64"));
// 6 balloon analogy
panel("زي البلونة… كل ما تملّيها توسع", Z.balloon(190, 330, 1, .25) + Z.balloon(430, 330, 1, 1) + Z.arrow([250, 330], [320, 330], C.ORANGE, 5));
// 7 collagen young vs old
panel("الكولاجين بيضعف… والفتحة تبان أوسع", Z.poreCut(300, 150, .55, { age: 0 }) + Z.poreCut(300, 470, .55, { age: 1, stretch: .8 }) + Z.sun(560, 420, .6) +
  chip(530, 150, "بشرة شابة", C.OLIVE) + chip(470, 520, "شمس وسن", C.ORANGE) + lab(220, 230, 90, 330, "كولاجين", "#a86476"));
// 8 salicylic acid goes in
panel("ساليسيليك أسيد… بيدخل جوه المسام", Z.poreCut(330, 360, .92, { clog: .7, acid: 1, stretch: .5 }) + Z.dropper(110, 170, .62, { name: "BHA", pct: "2%" }));
// 9 niacinamide + sunscreen
panel("نياسيناميد… وواقي شمس كل يوم", Z.dropper(190, 400, 1, { frost: 1, name: "Niacinamide", pct: "10%" }) + Z.tube(450, 420, 1) + Z.sun(540, 120, .7));
// 10 blackhead: oxidised plug
panel("الراس السودا: زيت اتأكسد مش وساخة", Z.poreCut(290, 260, .92, { clog: 1, black: 1, stretch: .8 }) + lab(290, 250, 140, 110, "اتأكسد", "#2a2016") + chip(470, 100, "هوا", C.BLUE));
// 11 apple analogy
panel("زي التفاحة لما تتقطع وتسمرّ", Z.appleHalf(180, 400, 1.05, { brown: 0 }) + Z.appleHalf(460, 400, 1.05, { brown: 1 }) + Z.arrow([300, 600], [350, 600], C.ORANGE, 5) + chip(180, 620, "دلوقتي", C.OLIVE) + chip(460, 620, "بعد شوية", C.ORANGE));
// 12 odd fact: a fine hair in every pore (macro surface + section inset)
panel("جوه كل مسام شعرة صغيرة مش باينة", Z.skinMacro(320, 330, 1.05) + lab(362, 250, 520, 120, "شعرة", C.ORANGE));
