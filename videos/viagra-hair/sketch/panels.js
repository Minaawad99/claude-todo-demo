// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var MAN = { outfit: "casual" };
function manJ(o) { return PERSON.front(Object.assign({ x: 320, y: 560, s: 2.15, outfit: { base: "casual", thin: .85 }, breath: .5 }, o)); }
function man(o) { return manJ(o).svg; }
// body hair on a bare forearm (elbow → wrist), for the minoxidil panel
function armHair(el, wr, n) { var g = ""; for (var i = 0; i < n; i++) { var t = .1 + .8 * ((i * .618) % 1), px = el[0] + (wr[0] - el[0]) * t + (((i * .37) % 1) - .5) * 22, py = el[1] + (wr[1] - el[1]) * t; g += Z.line([[px, py], [px + 4, py + 9]], "#2b1c14", 1.6, ' opacity=".85"'); } return g; }
// 1 hook: a man with thinning hair holds up the blue pill, laughing
panel("الحباية الزرقا تطلّع شعر في الصلعة؟… هتضحك", man({ y: 830, s: 3.0, face: { mouth: "grin", brows: "raised", look: [.6, -.3] }, head: { tilt: -5 },
  arms: [{ rel: [-10, 150], hand: "relaxed" }, { to: [470, 590], bend: -1, hand: "point", rot: -80 }] }) + Z.pill(528, 468, .72, -20, { glow: 1 }) +
  lab(300, 226, 140, 120, "الشعر بيخفّ", C.ORANGE));
// 2 doctors counted the hairs: the dermatoscope field before and after
panel("وعدّوا الشعر بعدها… ولقوه زاد", Z.trichoscope(320, 215, 150, 14) + Z.trichoscope(320, 570, 150, 30, { mark: true }) +
  chip(110, 70, "قبل", "#6d6a64") + chip(110, 425, "بعد", C.ORANGE) + Z.arrow([[320, 380], [320, 410]], C.ORANGE, 6));
// 3 the heart and its coronary arteries: the pill was meant to widen them
panel("توسّع الشرايين اللي بتغذي القلب", Z.heart(90, 40, .68, { wide: 1 }) + Z.pill(540, 640, .8, 15) +
  lab(150, 480, 120, 690, "شريان القلب", C.ORANGE));
// 4 the scalp cut open: follicles each wrapped in a net of fine vessels
var b4 = Z.scalpBlock(60, 200, 470, [{ x: .2 }, { x: .52 }, { x: .84 }], { vessels: 1, flow: true });
panel("كل شعرة طالعة من بُصيلة… وحواليها أوعية", b4.svg + lab(232, 520, 140, 700, "البُصيلة", C.ORANGE) + lab(310, 470, 520, 120, "أوعية دموية", "#a33a30"));
// 5 one follicle, close: the capillary loop into the papilla brings oxygen and food
panel("بتجيب للبُصيلة الأكسجين والأكل", Z.place(330, 70, 1.45, Z.follicle({ vessels: 1.3, flow: true, depth: 400, out: 40 }), 0) +
  lab(330, 610, 140, 720, "الحليمة", C.ORANGE) + lab(388, 560, 540, 470, "شعيرات دموية", "#a33a30") + lab(395, 450, 540, 300, "غدة دهنية", C.OLIVE));
// 6 the hose analogy: water vs no water
panel("زي الخرطوم اللي بيسقي زرعة", Z.plantHose(170, 230, .78) + Z.plantHose(170, 580, .78, { dry: 1 }) + Z.check(560, 140, 22) + Z.cross(560, 500, 22));
// 7 Harvard mice: more vessels → hair back faster and thicker; vessels blocked → bald spots
panel("زوّدوا الأوعية… الشعر رجع أسرع وأتخن", Z.mouse(90, 40, .78, { shaved: true, regrow: 1, thick: true }) + Z.mouse(90, 400, .78, { shaved: true, regrow: .7, bald: [[250, 150, 26], [340, 120, 22], [360, 180, 18]] }) +
  chip(520, 70, "أوعية أكتر", "#4f8a7a") + chip(520, 430, "أوعية مقفولة", C.ORANGE) + lab(310, 520, 120, 740, "حتت صلعة", C.ORANGE));
// 8 the pill relaxes the vessel wall: the artery opens
var a1 = Z.arteryCut(40, 210, .95, { open: 0 }), a2 = Z.arteryCut(40, 560, .95, { open: 1 });
panel("بترخّي جدار الوعاء… فيوسع", a1.svg + a2.svg + chip(560, 90, "قبل", "#6d6a64") + chip(560, 440, "بعد", "#4f8a7a") + Z.pill(160, 386, .6, 10) +
  lab(360, 175, 220, 60, "عضلة الجدار", C.ORANGE));
// 9 minoxidil: a blood-pressure pill that grew hair on the face, arms and back
var m9 = manJ({ y: 600, s: 2.0, outfit: { base: "casual", thin: 0 }, face: { mouth: "o", brows: "raised", stubble: true }, arms: [{ rel: [-40, 140], hand: "relaxed" }, { rel: [40, 140], hand: "relaxed" }] });
panel("بدأ حباية للضغط… فطلع شعر", m9.svg + armHair(m9.joints.el[0], m9.joints.wr[0], 34) + armHair(m9.joints.el[1], m9.joints.wr[1], 34) + lab(m9.joints.el[1][0] + 6, m9.joints.el[1][1] + 40, 520, 330, "شعر في الدراع", C.ORANGE) +
  Z.bottle(540, 520, .75) + Z.tablet(90, 690, .9));
// 10 don't crush it on your head / it drops the blood pressure
panel("ماتطحنش حباية على راسك… بتنزّل الضغط", Z.pill(180, 230, 1.2, 0, { crushed: 1 }) + Z.cross(180, 230, 60) + Z.bpDial(300, 560, 1.0, .25) + Z.arrow([[340, 460], [260, 470], [226, 520]], C.ORANGE, 6) + lab(262, 545, 470, 760, "الضغط بينزل", C.ORANGE));
// 11 massage the scalp, stop smoking
panel("دلّك فروة راسك… وبطّل السجاير", man({ y: 620, s: 2.0, outfit: { base: "casual", thin: .6 }, face: { mouth: "smile", eyes: .3 }, arms: [{ to: [266, 172], bend: -1, hand: "open", rot: 62 }, { to: [374, 172], bend: 1, hand: "open", rot: 118 }] }) +
  iconBox(420, 560, 200, 150, Z.cigarette(90, 90, .55, -8) + Z.cross(100, 75, 34)));
// 12 the odd fact: the vessels round a hair grow while it grows and fade when it rests
panel("الأوعية بتكبر وهي بتطول… وبتختفي وهي نايمة", Z.place(180, 140, 1.0, Z.follicle({ vessels: 1.4, flow: true, depth: 420, out: 90, seed: 2 })) + Z.place(470, 140, 1.0, Z.follicle({ rest: true, vessels: .25, depth: 420, out: 70, seed: 3 })) +
  chip(180, 70, "بتطول", "#4f8a7a") + chip(470, 70, "نايمة", "#6d6a64"));
