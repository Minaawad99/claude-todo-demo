// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
function cross(x, y, k) { return '<path d="M' + (x - 30) + ' ' + (y - 30) + ' L' + (x + 30) + ' ' + (y + 30) + ' M' + (x + 30) + ' ' + (y - 30) + ' L' + (x - 30) + ' ' + (y + 30) + '" stroke="#bd552f" stroke-width="' + (k || 8) + '" stroke-linecap="round"/>'; }
function arrowC(d, col) { return '<path d="' + d + '" stroke="' + (col || "#bd552f") + '" stroke-width="6" fill="none" stroke-linecap="round" marker-end="url(#pfarr)"/>'; }
out += '<defs><marker id="pfarr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#bd552f"/></marker></defs>';

// 1 hook: a real femur, broken
panel("كلنا عارفين إن الكسر بيحصل للعضم…", Z.femur(320, 400, .98, { crack: 1 }) + lab(150, 330, 150, 170, "عضمة الفخد", C.OLIVE) + chip(430, 600, "كسر", C.ORANGE));
// 2 the organ, atlas view: no bone anywhere
panel("مفيهوش ولا عضمة أصلاً!", Z.shaft(-20, 500, 1.0, { e: 1, a0: -14 }) +
  lab(230, 400, 200, 200, "الجسم الكهفي", C.ORANGE) + lab(250, 505, 230, 660, "الجسم الإسفنجي", C.OLIVE) + lab(330, 345, 470, 160, "الشريان الظهري", "#a0302c") + lab(400, 400, 520, 600, "الرأس", "#6d6a64") +
  chip(110, 90, "ولا عضمة", "#2a2016") + cross(200, 90, 6));
// 3 inside: the real cross-section (Gray 1155)
panel("أسطوانتين إسفنج… الأجسام الكهفية", Z.crossSection(320, 390, 1.28, {}) +
  lab(220, 360, 120, 130, "الأجسام الكهفية", C.ORANGE) + lab(330, 540, 470, 690, "الجسم الإسفنجي", C.OLIVE) + lab(322, 532, 170, 690, "مجرى البول", "#6d6a64") +
  lab(320, 240, 470, 110, "الوريد الظهري", C.BLUE) + lab(95, 420, 80, 560, "الجلد", "#9a6a50"));
// 4 the tough sheath
panel("ملفوفين بغشا جامد… الغلالة البيضا", Z.crossSection(320, 390, 1.28, { hi: "tun" }) +
  lab(116, 372, 120, 150, "الغلالة البيضا", C.BLUE) + lab(320, 300, 470, 140, "الحاجز", "#6d6a64") + lab(540, 330, 540, 600, "الغلاف الليفي", C.OLIVE));
// 5 erection: blood fills the sponge, the sheath thins (2 mm → 0.25 mm)
panel("الغشا بيرق… من 2 ملّي لربع ملّي", chip(320, 46, "عادي", "#6d6a64") + Z.crossSection(320, 210, .68, { e: 0 }) +
  chip(320, 400, "وقت الانتصاب", C.ORANGE) + Z.crossSection(320, 590, .78, { e: 1 }) +
  lab(222, 205, 80, 150, "2 ملّي", C.BLUE) + lab(203, 586, 70, 700, "ربع ملّي", C.ORANGE));
// 6 balloon analogy
panel("زي البلونة… كل ما تنفخها جلدها يرق", Z.balloon(150, 300, .9, { k: .15, cut: 1 }) + Z.balloon(440, 230, 1.0, { k: 1, cut: 1 }) +
  chip(150, 740, "جلد تخين", "#6d6a64") + chip(440, 740, "جلد رفيع", C.ORANGE));
// 7 the sudden bend, pressure jumps
panel("لما يتثني فجأة… الضغط بيقفز ×10", Z.shaft(-10, 640, .9, { e: 1, a0: -58, bend: 62, at: 210, bw: 45 }) + Z.gauge(500, 140, 1, { k: .96 }) +
  chip(500, 250, "الضغط ×10", C.ORANGE) + arrowC("M520 420 C560 470 560 540 500 590"));
// 8 the tear
panel("الغشا الرفيع يتقطع… «طق»", Z.shaft(-10, 640, .9, { e: 1, a0: -58, bend: 62, at: 210, bw: 45, tear: 1 }) +
  '<circle cx="490" cy="160" r="128" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="k8"><circle cx="490" cy="160" r="125"/></clipPath><g clip-path="url(#k8)">' + Z.crossSection(560, 130, .78, { e: 1, tear: 1, hema: .6 }) + '</g>' +
  chip(150, 120, "طق!", C.ORANGE) + lab(190, 470, 170, 700, "تمزق الغلالة", "#a0302c"));
// 9 eggplant deformity
panel("يورم ويزرق… «شكل الباذنجانة»", Z.shaft(-40, 330, 1.0, { e: .35, swell: 1, bruise: 1, a0: 16, bend: -34, at: 240, bw: 90 }) +
  lab(260, 440, 300, 660, "دم تحت الجلد", C.BLUE) + chip(470, 110, "شكل الباذنجانة", "#5d3b72"));
// 10 hits the pubic bone
panel("يخبط في عضمة الحوض بكل التقل", Z.pubis(130, 360, 2.0, {}) + Z.shaft(680, 420, .82, { e: 1, a0: 180, bend: -46, at: 240, bw: 40 }) +
  '<path d="M250 360 l20 -34 l10 30 l26 -22 l-6 34 l30 4 l-30 16" fill="none" stroke="#bd552f" stroke-width="5" stroke-linejoin="round"/>' + lab(140, 270, 160, 90, "عضمة الحوض", C.OLIVE));
// 11 bending it by hand to make it go down (the main cause in our region)
var HP = PERSON.handTap([360, 418], 1.35, 1.0, { sleeve: "#7d8fa6" });
panel("يتني بالإيد عشان «يهدى» بسرعة", Z.shaft(-30, 470, .95, { e: 1, a0: -10, bend: 30, at: 300, bw: 70 }) + HP +
  arrowC("M470 300 C500 340 500 380 480 420") + cross(130, 650, 8) + chip(270, 650, "غلط", C.ORANGE));
// 12 rolling onto it in bed
panel("أو يتقلب عليه وهو نايم", Z.bed(330, 600, 1.1, { w: 560 }) +
  PERSON.side({ x: 340, y: 510, s: 1.05, rot: -90, dir: 1, face: { eyes: 0 } }).svg +
  '<path d="M200 300 C260 250 380 250 440 300" stroke="#bd552f" stroke-width="5" fill="none" marker-end="url(#pfarr)"/>');
// 13 emergency surgery within 24 hours: the tear stitched
panel("طوارئ… جراحة في خلال 24 ساعة", Z.crossSection(320, 360, 1.1, { e: .3, tear: .2, suture: 1 }) +
  lab(160, 380, 110, 620, "خياطة الغلالة", "#2c3e6b") + chip(470, 660, "خلال 24 ساعة", C.ORANGE));
// 14 the odd fact: the dog and the chimp have a bone, man lost it
panel("الكلب والشمبانزي عندهم عضمة… والإنسان لأ", Z.baculum(320, 240, 1.25, {}) + Z.baculum(250, 470, .16, {}) +
  lab(140, 240, 120, 120, "عضمة الكلب", C.OLIVE) + lab(250, 470, 250, 560, "عضمة الشمبانزي", C.OLIVE) +
  Z.crossSection(500, 650, .4, {}) + cross(500, 650, 7) + chip(330, 700, "الإنسان", "#2a2016"));
