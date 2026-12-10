// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var BP = function (p) { return Z.brainPt(320, 360, 1.12, p); };
// 1 hook: drifting off in bed
var B1 = Z.bedScene(320, 600, 1.15, { k: .9 });
panel("لو لسه بتغفل على السرير…", B1.svg + Z.T(470, 200, "z", 40, C.BLUE) + Z.T(500, 160, "z", 30, C.BLUE) + Z.T(522, 128, "z", 22, C.BLUE));
// 2 the jerk
var B2 = Z.bedScene(320, 600, 1.15, { jerk: 1 });
panel("وفجأة جسمك كله يتنفض!", B2.svg + Z.heart(560, 150, .55, 1) + beat(560, 150));
// 3 the first step of the sleep staircase
panel("بتحصل على أول درجة في سلم النوم", Z.stairs(40, 300, 1.15) + PERSON.side({ x: 170, y: PERSON.sideHipY({ x: 0, s: .62, dir: 1, lean: -14, legs: [{ hip: 20, knee: 30, ankle: 0 }, { hip: -8, knee: 6 }], arms: [{ sh: 70, el: 20, hand: "open" }, { sh: -40, el: 10, hand: "open" }] }, 300), s: .62, dir: 1, lean: -14,
  legs: [{ hip: 20, knee: 30, ankle: 0 }, { hip: -8, knee: 6 }], arms: [{ sh: 70, el: 20, hand: "open" }, { sh: -40, el: 10, hand: "open" }], face: { eyes: 1.3, brows: "raised", mouth: "o" } }).svg + Z.motion(250, 230, -.6, 3, 24));
// 4 the brain cut, the sleep/wake switch
var lb = BP([238, 306]), ls = BP([300, 340]);
panel("جوه المخ فيه زي مفتاح بين الصحيان والنوم", Z.brain(320, 360, 1.12, { hi: ["switch", "stem"] }) + Z.rocker(540, 150, .85, .7) +
  lab(lb[0], lb[1], 140, 640, "تحت المهاد: مفتاح النوم", C.BLUE) + lab(ls[0], ls[1], 470, 690, "جذع المخ: الصحيان", C.ORANGE) + lab(BP([270, 120])[0], BP([270, 120])[1], 150, 70, "قشرة المخ", C.OLIVE) + lab(BP([440, 400])[0], BP([440, 400])[1], 520, 610, "المخيخ", "#6d6a64"));
// 5 muscles let go
panel("عضلاتك بترتخي مرة واحدة", Z.legCut(330, 300, 1.0, { relax: 1 }) + Z.emg(60, 560, 520, 120, 1) + Z.T(320, 520, "شد العضلات", 22, C.ORANGE) +
  lab(180, 262, 140, 130, "عضلة الفخد", C.ORANGE) + lab(420, 340, 470, 450, "عضلة السمانة", C.ORANGE) + lab(240, 318, 210, 450, "العصب", "#b08a1e"));
// 6 part of the brain still awake reads it as a fall
panel("جزء لسه صاحي… فيفتكر إنك بتقع", Z.brain(320, 380, 1.12, { awake: 1 }) + bubbleS(470, 110, "بقع!!") + lab(BP([300, 330])[0], BP([300, 330])[1], 140, 690, "جزء لسه صاحي", C.ORANGE));
// 7 emergency signal down the cord into the leg
panel("إشارة طوارئ لكل العضلات: امسك نفسك!", Z.brain(200, 180, .62, { hi: ["motor"], signal: .9 }) + '<path d="M200 352 C200 440 90 470 60 560" stroke="#c79e2a" stroke-width="6" fill="none"/><path d="M200 352 C200 440 90 470 60 560" stroke="#bd552f" stroke-width="3" fill="none" stroke-dasharray="6 6"/>' + Z.legCut(330, 560, .95, { tense: 1, signal: .55 }) + chip(470, 70, "امسك نفسك!", C.ORANGE) +
  lab(315, 590, 520, 700, "العضلات بتنقبض", C.ORANGE));
// 8 the chair slides out from under him: he drops, arms fly out, his whole body tenses
var SIT = { s: .9, dir: -1, lean: -6, legs: [{ hip: 84, knee: 70, ankle: 0 }, { hip: 92, knee: 80, ankle: 6 }], arms: [{ sh: 70, el: 14, hand: "open" }, { sh: 40, el: 20, hand: "open" }], face: { eyes: 1.3, brows: "raised", mouth: "o" } };
panel("زي لما الكرسي يتزحلق من تحتك", '<path d="M40 690 H610" stroke="#2a2016" stroke-width="2.4"/>' + Z.chair(410, 690, 1.3, 0) + '<path d="M372 600 h-40 M372 620 h-56 M372 640 h-40" stroke="#2a2016" stroke-width="3" stroke-linecap="round"/>' +
  PERSON.side(Object.assign({ x: 290, y: 560 }, SIT)).svg + Z.motion(240, 330, -2.2, 3, 30) + Z.motion(330, 330, -.9, 3, 30));
// 9 the dream: missing the curb
var B9 = Z.bedScene(320, 730, .9, { k: 1 });
panel("المخ يلبّسها حلم: رصيف… وقعة", B9.svg + '<ellipse cx="320" cy="230" rx="290" ry="200" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4"/><circle cx="210" cy="470" r="14" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/><circle cx="180" cy="505" r="8" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/>' +
  '<clipPath id="dr9"><ellipse cx="320" cy="230" rx="286" ry="196"/></clipPath><g clip-path="url(#dr9)">' + Z.curb(40, 300, 1.0, 560) +
  PERSON.side(Object.assign({ x: 372, y: 300 - 86, s: .5, dir: 1, lean: 16, legs: [{ hip: 30, knee: 10, ankle: -10 }, { hip: -20, knee: 40 }], arms: [{ sh: 90, el: 10, hand: "open" }, { sh: 60, el: 20, hand: "open" }], face: { eyes: 1.3, brows: "raised", mouth: "o" } })).svg + '</g>');
// 10 what makes it worse
panel("القهوة والشاي بالليل، والقلق، والسهر، والتمرين", Z.coffeeCup(130, 230, 1.1) + Z.teaGlass(510, 240, 1.2) + Z.nightPhone(130, 560, .85, "2:47") + Z.dumbbell(510, 580, 1.2, -20) +
  PERSON.head([320, 390], 1.8, 0, { face: { eyes: 1.15, brows: "worried", mouth: "frown", look: [.3, -.3] } }, PERSON.colors) + Z.T(320, 515, "قلق", 22) +
  Z.T(130, 290, "قهوة", 22) + Z.T(510, 290, "شاي", 22) + Z.T(130, 730, "سهر", 22) + Z.T(510, 730, "تمرين تقيل", 22));
// 11 the myth: heart or nerves? no, normal
panel("مش مشكلة في القلب ولا الأعصاب", Z.heart(180, 300, 1.6, 0) + Z.neuron(430, 300, 1.1) + crossX(180, 300) + crossX(450, 300) + chip(320, 600, "دي حاجة طبيعية جداً ✓", C.OLIVE));
// 12 the doctor, if it's every night
panel("إلا لو كل ليلة… كلّم دكتور", PERSON.front({ x: 420, y: 520, s: .95, outfit: "doctor", legs: "stand", arms: [{ rel: [-150, -40], hand: "point", straight: true }, { rel: [26, 150], hand: "relaxed" }], head: { turn: -.35 }, face: { eyes: 1, mouth: "smile", look: [-.6, 0] } }).svg + calendar(150, 280));
// 13 hiccups: the same family
panel("من نفس عيلة الزغطة", Z.chestCut(320, 400, 1.35, 1) + chip(320, 80, "هِك!", C.ORANGE) + lab(250, 455, 500, 700, "الحجاب الحاجز", C.ORANGE) + lab(170, 320, 110, 160, "الرئة", "#b0605c"));
// 14 the link-in-bio hook over the blurred bed
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(B2.svg, 2.2, { phase: "in" }));

function bubbleS(x, y, txt) { return '<path d="M' + (x - 110) + ' ' + (y - 50) + ' h220 a20 20 0 0 1 20 20 v60 a20 20 0 0 1 -20 20 h-150 l-40 40 l10 -40 h-40 a20 20 0 0 1 -20 -20 v-60 a20 20 0 0 1 20 -20z" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4"/>' + Z.T(x, y + 18, txt, 40, C.ORANGE); }
function crossX(x, y) { return '<path d="M' + (x - 70) + ' ' + (y - 70) + ' L' + (x + 70) + ' ' + (y + 70) + ' M' + (x + 70) + ' ' + (y - 70) + ' L' + (x - 70) + ' ' + (y + 70) + '" stroke="#bd552f" stroke-width="12" stroke-linecap="round" opacity=".9"/>'; }
function calendar(x, y) { var g = '<rect x="' + (x - 110) + '" y="' + (y - 120) + '" width="220" height="240" rx="10" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4"/><rect x="' + (x - 110) + '" y="' + (y - 120) + '" width="220" height="50" rx="10" fill="#bd552f" stroke="#2a2016" stroke-width="2.4"/>' + Z.T(x, y - 84, "كل ليلة", 24, "#fbf8f1");
  for (var i = 0; i < 20; i++) { var cx = x - 84 + (i % 5) * 42, cy = y - 40 + Math.floor(i / 5) * 40; g += '<rect x="' + (cx - 16) + '" y="' + (cy - 16) + '" width="32" height="32" fill="none" stroke="#c9bfa8" stroke-width="1.4"/><path d="M' + (cx - 10) + ' ' + (cy - 10) + ' L' + (cx + 10) + ' ' + (cy + 10) + ' M' + (cx + 10) + ' ' + (cy - 10) + ' L' + (cx - 10) + ' ' + (cy + 10) + '" stroke="#bd552f" stroke-width="3"/>'; } return g; }
function beat(x, y) { var g = ""; [1, -1].forEach(function (d) { for (var i = 0; i < 2; i++) { var r = 62 + i * 16; g += '<path d="M' + (x + d * r * .7) + ' ' + (y - r * .7) + ' Q' + (x + d * r * 1.05) + ' ' + y + ' ' + (x + d * r * .7) + ' ' + (y + r * .7) + '" stroke="#bd552f" stroke-width="4" fill="none" stroke-linecap="round"/>'; } }); return g; }
