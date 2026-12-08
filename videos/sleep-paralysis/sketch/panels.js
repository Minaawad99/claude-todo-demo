function labA(k, lx, ly, txt, col) { var a = Z.headAnchor(70, 120, 1.05, k); return lab(a[0], a[1], lx, ly, txt, col); }
// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
function bedAt(x, y, s, o, room) { var S = Z.sleeper(x, y, s, o); return { svg: (room === false ? "" : Z.room({ corner: 1 })) + S.svg, S: S }; }
// 1 hook: awake in bed at night, eyes open, the shadow in the corner
var A = bedAt(-10, 600, 1.25, { eyes: 1.2, brows: "worried", look: [.6, -.5], strain: 1 });
panel("لو صحيت بالليل، وعينك مفتوحة…", A.svg + Z.shadowMan(575, 650, .95, { k: .85 }));
// 2 can't move or speak: close-up on the face, the body greyed
var B = Z.sleeper(-60, 620, 2.0, { eyes: 1.2, brows: "worried", look: [.4, -.6], strain: 1 });
panel("بس جسمك كله مش راضي يتحرك", Z.room({}) + '<g style="filter:grayscale(.55)">' + B.svg + '</g>' + lab(460, 520, 470, 330, "مش بيتحرك", C.ORANGE) + lab(B.head[0] + 30, B.head[1] + 40, 230, 250, "ولا بينطق", C.BLUE));
// 3 the weight on the chest
var Cc = Z.sleeper(-60, 620, 2.0, { eyes: 1.2, brows: "worried", mouth: "o", chest: 1 });
panel("حاجة تقيلة قاعدة على صدرك", Z.room({}) + Cc.svg + Z.chestWeight(Cc.chest[0], Cc.chest[1] - 6, 1.2, 1));
// 4 the head cut: the pons sends the «off» signal down the cord
panel("المخ بيقفل عضلاتك كلها", Z.headCut(70, 120, 1.05, { stem: 1, eyes: 0 }) + labA("pons", 120, 560, "جذع المخ", C.ORANGE) + lab(70 + 1.05 * 165, 120 + 1.05 * 470, 130, 700, "النخاع الشوكي", C.BLUE));
// 5 the dream: running in the dream, the body stays still
panel("تحلم إنك بتجري… متقومش تعمل كده بجد", Z.room({}) + Z.sleeper(-10, 680, 1.25, { eyes: 0 }).svg + Z.dreamRun(330, 330, 1.05));
// 6 the analogy: the breaker panel, main switch off, the room dark
panel("زي ما بتفصل الكهربا عن الأوضة", Z.breaker(300, 330, 1.25, { off: 1 }) + Z.bulb(320, 640, 1.4, 0) + lab(152, 300, 120, 130, "السكينة", C.ORANGE));
// 7 mind awake, body asleep
panel("عقلك بيصحى قبل جسمك", Z.headCut(70, 120, 1.05, { awake: 1, stem: .6, eyes: 1 }) + labA("cc", 140, 70, "صاحي", C.ORANGE) + lab(70 + 1.05 * 165, 120 + 1.05 * 470, 130, 700, "لسه مقفول", "#6d6a64"));
// 8 link hook
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(Z.headCut(70, 120, 1.05, { awake: 1 }), 2.2, { phase: "in", w: 640, h: 786 }));
// 9 fear centre lit + dream still running
panel("مركز الخوف في المخ شغال جامد", Z.headCut(70, 120, 1.05, { fear: 1, dream: 1, eyes: 1 }) + labA("amyg", 520, 620, "مركز الخوف", C.ORANGE) + lab(70 + 1.05 * 220, 120 + 1.05 * 80, 130, 70, "الحلم", C.BLUE));
// 10 the shadow in the corner of the room
panel("خيال واقف في ركن الأوضة", Z.room({ corner: 1 }) + Z.sleeper(-120, 700, 1.25, { eyes: 1.2, brows: "worried", look: [1, -.5] }).svg + Z.shadowMan(500, 650, 1.35, { k: 1 }));
// 11 the big toe close-up, moving
panel("صباع رجلك الكبير الشمال", Z.foot(320, 540, 1.7, { toe: .4, arc: 1, glow: .7 }) + lab(395, 180, 520, 110, "الصباع الكبير", C.ORANGE));
// 12 the body wakes up behind the toe
panel("باقي الجسم بيصحى وراه حتة حتة", Z.room({}) + Z.sleeper(-10, 620, 1.25, { eyes: 0, wake: .55 }).svg);
// 13 the eye: open (the brain draws) vs closed
panel("بغمّض عيني خالص", iconBox(20, 30, 600, 340, LC.eyeFront(300, 190, .95, { curl: .6, look: [.2, 0] })) + iconBox(20, 400, 600, 340, LC.eyeFront(300, 170, .95, { curl: .6, blink: 1.5 })) + chip(540, 80, "مفتوحة", C.ORANGE) + chip(540, 450, "مقفولة", C.OLIVE));
// 14 the diaphragm keeps working
panel("الحجاب الحاجز مش بيقف", Z.chest(320, 400, 1.35, { mark: .8 }) + lab(430, 470, 520, 640, "الحجاب الحاجز", C.ORANGE) + lab(220, 330, 120, 170, "الرئة", C.BLUE));
// 15 the causes, four boxes
panel("قلة النوم، والسهر، والتوتر، والنوم على ضهرك", iconBox(20, 30, 290, 340, Z.clock(145, 160, 1.3, { h: 3 })) + iconBox(330, 30, 290, 340, Z.phoneNight(145, 170, 1.3)) +
  iconBox(20, 400, 290, 340, Z.worry(145, 330, 1.1)) + iconBox(330, 400, 290, 340, Z.sleeper(-10, 230, .62, { eyes: 0 }).svg) +
  chip(165, 330, "قلة النوم", C.ORANGE) + chip(475, 330, "السهر", C.BLUE) + chip(165, 700, "التوتر", C.ORANGE) + chip(475, 700, "على ضهرك", C.OLIVE));
// 16 the odd fact: «Mare» on the chest
var M = Z.sleeper(-60, 640, 2.0, { eyes: 0, mouth: "o", brows: "worried" });
panel("«مير»… بتقعد على صدر النايم", Z.room({}) + M.svg + Z.mare(M.chest[0], M.chest[1] + 4, 1.6, 1) + chip(320, 60, "Night + Mare", "#2a2016"));
