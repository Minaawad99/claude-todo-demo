/* the review sheet of «جلدة الغسالة»: one drawing per key line. anim=1 + motion.js plays the acted ones */
var IK = "#2a2016", T0 = window.__t, AN = /anim=1/.test(location.search) || window.__anim; function tm(name, hold) { return AN ? T0 % (MOCAP.clip(name).dur + .3) : hold; }
var L_ = PR.lerp, S_ = PR.sm, el_ = CI.el, G_ = PR.g;
// 1 · the hook: the usual way of closing it (the door's speed is measured: it moves at 2.0 s, is shut at 3.3 s, the thumb presses until 5 s)
panel("لو بتستعمل غسالتك بالطريقة دي…", (function () { var t = AN ? T0 : .62, a = t < .3 ? 74 : 74 * (1 - S_(.3, 1.6, t)), W = [322, 380, 1.5], h = WM.doorPt(a, 118, 20, -8), p = 5 * S_(1.6, 1.8, t) * (1 - S_(2.9, 3.2, t)); return G_("translate(" + W[0] + " " + W[1] + ") scale(" + W[2] + ")", WM.front({ a: a, mold: 1, lcd: "END" })) + G_("translate(" + (W[0] + W[2] * h[0] + 8 - p) + " " + (W[1] + W[2] * h[1]) + ") scale(-.56 .56)", WM.pressHand(0, 0, 1, 0)); })());
// 2 · what is under the lip
panel("شوف جوه الجلدة فيها إيه!", G_("translate(-140 0) scale(.945)", WM.pull({ k: AN ? S_(.3, 1.5, T0) : 1 })));
// 3 · it goes home with the clothes
panel("بتنقل بكتيريا ليك ولولادك… وإنت مش حاسس", (function () { var m = WM.family(), GR = [[196, 330], [236, 372], [184, 402], [262, 318], [214, 446], [420, 548], [446, 580], [414, 596], [180, 560], [262, 600]]; return m.dad.svg + m.kid.svg + WM.germs(GR, .62) + PR.lens({ fx: 440, fy: 566, x: 490, y: 170, r: 124, fr: 26 }, G_("translate(490 170)", (function () { var i, q = '<rect x="-130" y="-130" width="260" height="260" fill="#eab02f"/>'; for (i = -9; i < 10; i++) q += PR.pth("M" + (i * 16) + " -130Q" + (i * 16 + 9) + " 0 " + (i * 16) + " 130", "#a8740f", 5) + PR.pth("M" + (i * 16 + 4) + " -130Q" + (i * 16 + 13) + " 0 " + (i * 16 + 4) + " 130", "#ffe28a", 2.4) + PR.pth("M-130 " + (i * 16) + "Q0 " + (i * 16 + 8) + " 130 " + (i * 16), "#c98f1d", 4, ' stroke-dasharray="11 9"'); return q + WM.germs([[-50, -44], [22, -62], [66, -10], [-18, 4], [-70, 30], [30, 44], [-24, 76], [82, 58], [-92, -20]], 1.5); })())); })());
// 4 · the German hospital
panel("مستشفى ألماني: 13 مولود", WM.incubator(20, 60, .462, { germs: 1 }) + PR.at(150, 628, .4, WM.front({ a: 0, lcd: "65°", noshade: true })) + CI.arrow(252, 560, 330, 470, "#d8382b", 20) + chip(440, 526, "13 مولود", "#a3261c") + chip(440, 590, "بكتيريا مقاومة للمضادات", "#4a6f8a") + chip(440, 654, "غسالة بيت عادية", "#5e653a"));
// 5 · the mistake
panel("بتقفل الباب أول ما الغسيل يخلص", WM.closer({ t: AN ? Math.min(T0, 2.9) : 1.9, x: 244, y: 452, s: .86, px: 506, ps: 1.72, fy: 742 }));
// 6–7 · what the seal does
panel("جوه الباب فيه جلدة", G_("translate(20 40)", WM.cut({ water: 1, hl: 1 })) + lab(142, 508, 62, 640, "الجلدة", "#bd552f") + lab(142, 300, 62, 200, "الجلدة", "#bd552f"));
panel("من غيرها المية تنزل على الأرض", G_("translate(20 40)", WM.cut({ seal: false, water: 1, leak: 1 })) + CI.no(56, 420, 40));
// 8 · folds, like an accordion
panel("تنيات زي الأكورديون… عشان الحلة بتتهز", (function () { var k = AN ? .5 + .5 * Math.sin(T0 * 2.6 + 1) : .92, sh = 7 * Math.sin(T0 * 22); return '<g>' + PR.clip("M0 0H640V360H0Z", G_("translate(" + (-10 + sh) + " -735) scale(1.95)", WM.cut({ water: 1, hl: 1, fold: 1 }))) + PR.pth("M0 360H640", IK, 3) + '</g>' + CI.arrow(470, 56, 390, 56, "#bd552f", 16) + CI.arrow(510, 56, 590, 56, "#bd552f", 16) + WM.accordion(L_(158, 112, k), 400, .82, { open: k }); })());
// 9 · the bottom fold keeps water
panel("التنية اللي تحت بتفضل فيها مية ووبر وصابون", WM.fold({ door: 1, water: 1, dirt: 1 }) + lab(268, 552, 96, 640, "مية واقفة", "#2f7fa8") + lab(300, 616, 420, 740, "وبر وصابون", "#7a5a3a"));
// 10 · shut in
panel("تقفل الباب… المية تتبخر وماتلاقيش تخرج", WM.fold({ door: 0, water: 1, dirt: 1, vap: 1, mold: .5 }));
panel("زي علبة أكل اتنست في شنطة المدرسة", WM.bag(174, 760, .86, { inside: 1 }) + WM.lunch(446, 300, .3, { fur: 1 }) + WM.stink(446, 150, 1));
// 11 · mould
panel("البقع السودا هي الفطر نفسه", WM.fold({ door: 0, water: 1, dirt: 1, vap: 1, mold: 1 }) + PR.lens({ fx: 330, fy: 560, x: 440, y: 210, r: 170, fr: 40 }, G_("translate(440 210)", WM.spores(360, 360, 1))) + chip(170, 60, "تحت الميكروسكوب", "#4a6f8a"));
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(PR.at(320, 400, 1.35, WM.front({ a: null, mold: 1 })), AN ? T0 : 2.2, { phase: "in" }));
// 12 · the count
panel("من فوق 100… ومن تحت 31,000", PR.at(320, 236, .98, WM.front({ a: null, mold: 1, clear: 1, noshade: true })) + '<rect x="0" y="452" width="640" height="340" fill="#eee5d0"/>' + PR.pth("M0 452H640", IK, 3) + lab(302, 128, 86, 60, "من فوق", "#5e653a") + lab(322, 332, 560, 404, "من تحت", "#a3261c") + WM.petri(166, 590, 116, { n: 9, sd: 3 }) + WM.petri(474, 590, 116, { n: 420, sd: 7 }) + chip(166, 748, "فوق: 100", "#5e653a") + chip(474, 748, "تحت: 31,000", "#a3261c"));
panel("50 غسالة بيوت: 82٪ فيهم فطر", WM.fifty(88, 78, 1, AN ? S_(.2, 2.2, T0) : 1) + chip(150, 744, "82٪", "#a3261c") + chip(450, 744, "41 من 50", "#2a2016"));
// 13 · your clothes, your chest
panel("ريحة كمكمة في هدوم لسه مغسولة", (function () { var t = tm("smellCloth", 3.2), m = WM.smell({ t: t, x: 236, fy: 756, s: 1.8 }); return m.svg + m.tow + m.over + WM.stink(m.hand[0] + 50, m.hand[1] + 30, .9); })());
panel("اللي عنده ربو أو حساسية ممكن يتعب", (function () { var m = WM.cough(236, 850, 3, tm("coughFist", 1.5)); return m.svg + SM.inhaler(506, 590, .92, 0, {}) + WM.air([[470, 130], [540, 210], [430, 230], [580, 110], [390, 120], [500, 300], [330, 170], [590, 300], [440, 60]], 1.25); })());
// 14 · what feeds it
panel("الصابون الزيادة والمنعّم بيسيبوا طبقة تلزق", WM.deterg(176, 476, .43, {}) + WM.soft(452, 476, .43, {}) + '<g transform="translate(320 640)"><clipPath id="flm"><rect x="-290" y="-120" width="580" height="250" rx="14"/></clipPath><g clip-path="url(#flm)">' + WM.film(600, 270, { gs: 1.1 }) + '</g><rect x="-290" y="-120" width="580" height="250" rx="14" fill="none" stroke="#2a2016" stroke-width="4"/></g>');
// 15 · never these two together
panel("الكلور مع الخل = غاز سام", WM.bleach(170, 762, .5, {}) + WM.vinegar(478, 762, .52, {}) + WM.gas(330, 400, 1.2) + WM.skull(320, 86, 1.05) + CI.no(326, 640, 50));
// 16 · what to do
panel("امسح جوه التنية ونشّفها", (function () { var w = WM.wipePt(AN ? T0 : .5), x = 330 + w[0] * 1.25, y = 520 - Math.pow(w[0] / 90, 2) * 26 + w[1] * .16; return G_("translate(320 230) scale(2.6)", WM.front({ a: null, mold: .15, noshade: true })) + WM.wipeHand(x, y, .95, 0); })());
panel("وسيب الباب موارب", (function () { return PR.at(320, 400, 1.24, WM.front({ a: 46 + 3 * Math.sin(T0 * 1.4), mold: 0, lcd: "END" })) + WM.breeze(610, 440, 390, 420) + CI.yes(72, 712, 46); })());
panel("مرة في الشهر فاضية على أسخن برنامج", PR.at(320, 400, 1.2, WM.front({ a: 0, rot: T0 * 160, lcd: "90°", lcdc: "#ff6a3c", prog: 1 })) + WM.month(104, 690, .78, "كل شهر"));
// 17 · a small child
panel("لو عندك طفل صغير: نشّفها واقفلها", WM.obl(250, 440, .84, { a: 0 }) + WM.toddler({ x: 440, s: 1.5, fy: 722, to: [340, 470], to2: [330, 440] }).svg + WM.lock(150, 96, 1.1));
// 18 · the odd fact
panel("الغسلة على 65… بس الجلدة ماسخنتش كده", G_("translate(20 40)", WM.cut({ water: 1, heat: 1, hlc: "#4fa3d6" })) + chip(350, 330, "المية 65°", "#d8382b") + lab(142, 508, 92, 655, "الجلدة أبرد", "#2f7fa8"));
panel("ولا مولود فيهم عيي", WM.incubator(-78, 130, .62, { germs: 0 }) + CI.yes(320, 690, 60));
