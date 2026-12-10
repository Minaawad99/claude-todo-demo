// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var C = Z.C;
function man(o) { return PERSON.front(Object.assign({ x: 320, y: 560, s: 2.2, outfit: "bare" }, o)).svg; }
// 1 hook: a man, shirt off, looking down at his chest, puzzled; a baby bottle crossed out
panel("ليه الراجل عنده حلمات… وهو عمره ما هيرضّع؟",
  man({ x: 290, y: 600, s: 2.35, head: { nod: .35, tilt: -6 }, face: { look: [.1, 1], brows: "worried", mouth: "o" }, arms: [{ rel: [10, 120] }, { to: [420, 470], hand: "point", rot: -140, bend: -1 }] }) +
  Z.bottle(540, 560, .62, 12) + '<path d="M480 450 L600 670 M600 450 L480 670" stroke="' + C.ORANGE + '" stroke-width="9" stroke-linecap="round"/>' +
  lab(241, 392, 120, 250, "حلمة", C.ORANGE));
// 2 the chest close up
panel("بص على صدرك… عندك اتنين", Z.chest(320, 420, .9) + lab(185, 422, 150, 640, "الحلمة", C.ORANGE) + lab(483, 438, 520, 620, "الهالة", C.OLIVE));
// 3 the same blueprint: two identical embryos
panel("كلنا بنبدأ من نفس الرسمة", Z.embryo(170, 400, .78, {}) + Z.embryo(470, 400, .78, {}) + chip(170, 120, "ولد؟", C.BLUE) + chip(470, 120, "بنت؟", "#b5566a") + chip(320, 700, "نفس الخطة بالظبط", "#6d6a64"));
// 4 week 4: the milk line appears
panel("في الأسبوع الرابع… خط اللبن", Z.embryo(330, 400, 1.45, { week: 4, line: 1 }) + lab(262, 455, 120, 640, "خط اللبن", C.ORANGE) + lab(290, 410, 110, 240, "برعم الدراع", C.OLIVE) + lab(312, 535, 500, 660, "برعم الرجل", C.OLIVE) + chip(530, 80, "4 أسابيع", C.INK));
// 5 week 6: two spots marked on it
panel("بتتعلّم نقطتين… هما الحلمتين", Z.embryo(330, 390, 1.35, { week: 6, line: .3, spots: 1 }) + lab(246, 422, 110, 620, "مكان الحلمة", C.ORANGE) + lab(419, 296, 520, 150, "العين", C.OLIVE) + lab(363, 420, 540, 560, "الإيد", C.OLIVE) + chip(530, 70, "6 أسابيع", C.INK));
// 6 the architect marks the windows before anyone lives there
panel("زي المهندس اللي بيرسم مكان الشبابيك", Z.blueprint(320, 400, 1.08, { k: .75 }));
// 7 week 8: the testis makes testosterone
panel("الأسبوع التامن… التستوستيرون", Z.embryo(300, 320, 1.12, { week: 8, testis: 1, spots: 1 }) + Z.testo(330, 660, .85) + lab(300, 432, 100, 560, "الخصية", C.ORANGE) + lab(358, 358, 470, 110, "الحلمة اتحطت خلاص", C.OLIVE) + chip(540, 470, "تستوستيرون", C.ORANGE));
// 8 inside the testis
panel("الخصية بتفرز التستوستيرون", Z.testisCut(320, 330, 1.6) + lab(246, 290, 120, 640, "خلايا بتفرز الهرمون", C.ORANGE) + lab(336, 330, 500, 660, "أنابيب", C.OLIVE));
// 9 the extra button
panel("زي زرار زيادة في القميص", Z.shirt(320, 410, .9, { k: 1 }) + lab(530, 690, 470, 560, "زرار زيادة", C.ORANGE));
// 10 a third nipple on the milk line, taken for a mole
panel("حلمة تالتة… وبيفتكروها شامة", Z.chest(320, 330, .78, { milk: 1, third: 1, hair: .7 }) + lab(232, 510, 90, 620, "حلمة تالتة", C.ORANGE) + lab(560, 300, 560, 120, "خط اللبن", C.BLUE) +
  Z.skinPatch(410, 650, 90, Z.mole(410, 650, 26)) + chip(410, 760, "شامة", "#6d6a64"));
// 11 neutral start
panel("كلنا بنبدأ من رسمة محايدة", Z.embryo(320, 380, 1.15, { week: 6 }) + chip(320, 90, "لا ولد ولا بنت", C.INK) + '<g opacity=".9">' + chip(130, 690, "ولد ← بعدين", C.BLUE) + chip(510, 690, "بنت ← بعدين", "#b5566a") + '</g>' +
  '<path d="M120 170 L250 230 M250 170 L120 230" stroke="' + C.ORANGE + '" stroke-width="7" stroke-linecap="round"/>' + chip(185, 150, "كلنا بنات؟", "#6d6a64"));
// 12 the mice
panel("ذكر الفار بيتولد من غير حلمات", Z.mouse(170, 330, .82, { female: true }) + Z.mouse(470, 600, .82, {}) + chip(150, 80, "أنثى", "#b5566a") + chip(470, 380, "ذكر", C.BLUE) + lab(196, 438, 120, 560, "حلمات", C.ORANGE) + chip(470, 755, "صفر حلمات", C.ORANGE));
// 13 the link-in-bio hook
window.__t = 2.2;
panel("ولو عايز تعمل فيديوهات زي دي…", LINKHOOK.frame(Z.embryo(330, 390, 1.35, { week: 6, spots: 1 }), 2.2, { phase: "in" }));
