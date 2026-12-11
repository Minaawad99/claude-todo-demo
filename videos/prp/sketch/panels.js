// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var WOMAN = { hair: "long", fem: true }, WCOL = Object.assign({}, PERSON.colors, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" });
var GCOL = Object.assign({}, PERSON.colors, { skin: C.GLOVE, skinD: C.GLOVED, skinL: "#8fb4e2" });
function face(cx, cy, s, fc, turn, extra) {   // the woman's head from the shared kit, big, with her shoulders in a top
  return '<path d="M' + (cx - 250) + ' 800 C' + (cx - 240) + ' ' + (cy + 250) + ' ' + (cx - 120) + ' ' + (cy + 200) + ' ' + cx + ' ' + (cy + 200) + ' C' + (cx + 120) + ' ' + (cy + 200) + ' ' + (cx + 240) + ' ' + (cy + 250) + ' ' + (cx + 250) + ' 800 Z" fill="#d79b8e" stroke="#2a2016" stroke-width="2.4"/>' +
    '<path d="M' + (cx - 48) + ' ' + (cy + 150) + ' L' + (cx - 46) + ' ' + (cy + 215) + ' Q' + cx + ' ' + (cy + 240) + ' ' + (cx + 46) + ' ' + (cy + 215) + ' L' + (cx + 48) + ' ' + (cy + 150) + ' Z" fill="#e0a98a" stroke="#2a2016" stroke-width="2.2"/>' +
    PERSON.head([cx, cy], s, 0, { face: fc, head: { turn: turn || 0 }, _of: WOMAN }, WCOL) + (extra || "");
}
function gArm(w, from, ang, s) {   // the doctor's forearm in a white coat sleeve coming in from off the panel, the gloved hand at w
  var dx = w[0] - from[0], dy = w[1] - from[1], d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d, a = 30, b = 22, c0 = [w[0] - dx / d * 26, w[1] - dy / d * 26];
  var arm = [[from[0] + nx * a, from[1] + ny * a], [c0[0] + nx * b, c0[1] + ny * b], [c0[0] - nx * b, c0[1] - ny * b], [from[0] - nx * a, from[1] - ny * a]];
  var cuff = [[c0[0] + nx * (b + 2), c0[1] + ny * (b + 2)], [w[0] + nx * 17, w[1] + ny * 17], [w[0] - nx * 17, w[1] - ny * 17], [c0[0] - nx * (b + 2), c0[1] - ny * (b + 2)]];
  return Z.solid(arm, "#f6f4ee", 2.2) + Z.line([[from[0] + nx * 8, from[1] + ny * 8], [c0[0] + nx * 6, c0[1] + ny * 6]], "#d8d4c8", 2) + Z.solid(cuff, C.GLOVE, 2) + PERSON.hand(w, ang, "relaxed", 1, s, GCOL);
}
function cal(x, y, n) {   // three months, a syringe on each session day (flat chart)
  var o = '<g data-flat="1">';
  for (var i = 0; i < 3; i++) { var px = x + i * 180; o += '<rect x="' + px + '" y="' + y + '" width="160" height="190" rx="10" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4"/><rect x="' + px + '" y="' + y + '" width="160" height="40" rx="10" fill="#bd552f"/>' +
    '<text x="' + (px + 80) + '" y="' + (y + 28) + '" text-anchor="middle" style="font:800 20px \'Noto Sans Arabic\';fill:#fff">شهر ' + ["١", "٢", "٣"][i] + '</text>';
    for (var d = 0; d < 20; d++) o += '<rect x="' + (px + 12 + (d % 5) * 28) + '" y="' + (y + 54 + Math.floor(d / 5) * 32) + '" width="22" height="24" rx="3" fill="' + (d == 7 && i < n ? "#f2cf63" : "#ece3cf") + '" stroke="#2a2016" stroke-width="1"/>'; }
  return o + '</g>';
}
// 1 hook: she hears «we'll draw blood and inject it in your face» — a syringe of blood coming to her cheek
panel("لو قالولك هنسحب شوية دم… ونحقنهولك في وشك", face(300, 340, 7.5, { eyes: 1.25, brows: "raised", mouth: "o", look: [.6, 0] }, .15) +
  Z.syringe(395, 420, .72, -24, { fill: .8, col: C.BLOOD }) + gArm([560, 350], [700, 250], 3.5, 2.6));
// 2 the blood draw at the elbow
panel("بتسحب أنبوبة أو اتنين", Z.armDraw({ fill: .7 }) + lab(300, 470, 470, 600, "الوريد", C.BLUE));
// 3 the doctor holding up the tube
var DOC = PERSON.front({ x: 300, y: 480, s: 1.45, outfit: { base: "doctor", tie: false, hair: "long", fem: true }, face: { mouth: "smile", look: [.6, -.2] }, head: { turn: .25 },
  arms: [{ rel: [-6, 76], bend: 1, hand: "relaxed" }, { rel: [40, -20], bend: 1, hand: "fist" }] });
panel("طب الدكتورة بتعمل إيه بالدم ده؟", Z.tube(DOC.joints.wr[1][0] + 2, DOC.joints.wr[1][1] - 36, .55, { state: "whole", rot: 6 }) + DOC.svg);
// 4 the centrifuge, open, the tubes going in
panel("جهاز بيلف بسرعة رهيبة… الطرد المركزي", Z.centrifuge(320, 470, 1.15, { lid: 1, tubes: 2, screen: "10:00" }) + lab(150, 470, 120, 690, "الأنابيب", C.ORANGE) + lab(560, 440, 520, 120, "الشاشة", C.BLUE));
// 5 spinning, and the washing machine
panel("زي الغسالة وهي بتعصر", Z.centrifuge(320, 560, 1.0, { lid: 0, spin: 30, blur: 1, tubes: 2, screen: "4000" }) + iconBox(170, 30, 300, 330, Z.washer(150, 170, .78, { spin: 40 })));
// 6 before / after the spin
panel("الدم بيتقسم طبقات", Z.tube(200, 420, 1.6, { state: "whole" }) + Z.tube(430, 420, 1.6, { state: "spun", glow: 1 }) + chip(200, 70, "قبل", "#6d6a64") + chip(430, 70, "بعد ١٠ دقايق", C.ORANGE) +
  lab(452, 320, 560, 200, "البلازما", "#b8902c") + lab(452, 418, 570, 470, "الصفايح", "#7d5b93") + lab(452, 560, 570, 640, "الكرات الحمرا", "#8e1b22"));
// 7 inside the plasma: platelets among the cells
panel("الصفايح الدموية", Z.field(320, 400, 280, { rbc: 12, plt: 12, wbc: 1 }) + lab(280, 300, 120, 80, "صفيحة", "#7d5b93") + lab(420, 520, 540, 720, "كرة بيضا", "#6e4f9a") + lab(250, 470, 110, 700, "كرة حمرا", "#8e1b22"));
// 8 they seal the cut
panel("بتقفل الجرح لما تتعوري", Z.wound({ plug: 1 }) + lab(320, 360, 520, 110, "الصفايح بتسد الجرح", "#7d5b93") + lab(120, 540, 110, 640, "وعاء دموي", "#8e1b22"));
// 9 growth factors: the activated platelet sends messages to a fibroblast
panel("رسايل اسمها عوامل نمو: اشتغلي، صلّحي", Z.platelet(200, 230, 90, { act: 1, seed: 4, release: 1 }) + Z.fibroblast(380, 560, 1.0, { work: .6 }) +
  lab(330, 300, 500, 120, "عوامل نمو", C.ORANGE) + lab(330, 560, 500, 720, "خلية بتصنع كولاجين", C.OLIVE));
// 10 the platelet-rich part, many times more platelets
panel("صفايح أضعاف دمك العادي", Z.field(170, 230, 130, { rbc: 10, plt: 3 }) + Z.field(470, 230, 130, { rbc: 0, plt: 30 }) + chip(170, 400, "دم عادي", "#6d6a64") + chip(470, 400, "البلازما الغنية", C.ORANGE) +
  Z.tube(170, 610, 1.0, { state: "prp", left: .4, rot: 0 }) + Z.syringe(176, 468, .7, 28, { fill: .55 }));
// 11 on the face: fine needles, or the needling pen
panel("في الوش… إبر رفيعة أو جهاز إبر", face(300, 330, 7.2, { eyes: 0.05, mouth: "neutral" }, -.2,
  [[340, 400], [360, 420], [330, 430], [372, 395], [350, 380]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="#c0392b" opacity=".7"/>'; }).join("")) +
  Z.syringe(372, 410, 1.0, -28, { fill: .7 }) + gArm([540, 340], [700, 240], 3.4, 2.6) + Z.mpen(250, 236, .62, -40, { on: 1 }));
// 12 under the skin: micro-channels, plasma, more collagen
panel("فالخلايا تصنع كولاجين أكتر", Z.skin(300, 230, .78, { collagen: .25, needles: 1, plasma: 1, line: 1 }) + Z.skin(300, 590, .78, { collagen: 1, line: .2, work: .8 }) +
  chip(560, 60, "قبل", "#6d6a64") + chip(560, 420, "بعد", C.OLIVE) + lab(180, 210, 100, 340, "البلازما", "#b8902c") + lab(200, 600, 110, 750, "كولاجين", C.OLIVE));
// 13 the scalp from above, injection points along the parting
panel("بتحقن فروة الراس نُقط صغيرة جنب بعض", Z.scalpTop(300, 420, 1.45, { thin: .8, dots: 1 }) + Z.syringe(330, 240, .95, -30, { fill: .6 }) + lab(300, 300, 520, 100, "الحتة الخفيفة", C.ORANGE));
// 14 the follicle: weak, plasma reaches it, it grows stronger; the fertilizer
panel("البلازما بتوصل للبُصيلة… زي السماد", Z.follicle(170, 470, .78, { state: "weak", plasma: 1 }) + Z.follicle(470, 470, .78, { state: "weak", grow: 1 }) + chip(170, 230, "ضعيفة", "#6d6a64") + chip(470, 230, "اتقوّت", C.OLIVE) +
  lab(185, 520, 120, 700, "البُصيلة", C.ORANGE) + iconBox(220, 20, 200, 170, Z.seedling(100, 90, .55, {})));
// 15 three sessions, a month apart
panel("تلات جلسات، بينهم شهر", cal(50, 260, 3) + Z.syringe(200, 160, .9, 0, { fill: .7 }));
// 16 a dead follicle: no
panel("لو البُصيلة ماتت… مفيش حاجة تصحّيها", Z.follicle(320, 430, 1.25, { state: "dead" }) + lab(345, 400, 520, 250, "مكان البُصيلة", "#6d6a64") +
  '<path d="M250 640 L390 760 M390 640 L250 760" stroke="#bd552f" stroke-width="10" stroke-linecap="round"/>');
// 17 redness and bruising for a few days
panel("احمرار وزرقان كام يوم", face(300, 340, 7.5, { eyes: 1, brows: "worried", mouth: "frown" }, 0,
  '<ellipse cx="360" cy="400" rx="60" ry="44" fill="url(#prred)"/><ellipse cx="240" cy="410" rx="46" ry="36" fill="url(#prbruise)"/>') + lab(360, 400, 520, 560, "احمرار", "#c0392b") + lab(240, 410, 110, 560, "زرقان", "#6b4a7a"));
// 18 clean clinic: sealed sterile pack ✓, dirty reused tools ✗
panel("عيادة نضيفة… مش أماكن مش معقمة", Z.sterilePack(320, 200, 1.2, 0) + chip(320, 330, "معقمة ومقفولة", C.OLIVE) + Z.syringe(150, 560, 1.0, 0, { fill: .3, col: "#9a7b5c" }) + Z.germs(330, 560, 1.4) + chip(320, 700, "مستعملة", C.ORANGE));
// 19 blood problems or thinners: ask first
panel("بتاخدي دوا سيولة؟ اسألي دكتورتك", Z.blister(230, 300, 1.4) + chip(230, 470, "دوا سيولة", C.ORANGE) +
  '<path d="M470 210 C430 290 410 330 410 370 A60 60 0 0 0 530 370 C530 330 510 290 470 210 Z" fill="#8e1b22" stroke="#2a2016" stroke-width="2.4"/><ellipse cx="450" cy="350" rx="12" ry="20" fill="#fff" opacity=".4"/>');
// 20 the odd fact: platelets are pieces of a giant cell in the bone marrow
panel("حتت مكسورة من خلية عملاقة في نخاع العضم", Z.megakaryocyte() + lab(320, 470, 520, 660, "خلية عملاقة", "#6c3f93") + lab(470, 200, 520, 60, "صفيحة", "#7d5b93"));
// 21 the link in bio
panel("دوسي على اللينك اللي في البايو", LINKHOOK.frame(Z.scalpTop(300, 420, 1.45, { thin: .8 }), 2.6, { phase: "in" }));
