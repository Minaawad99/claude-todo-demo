/* The review sheet of «الرصاصة اللي بتفضل جواك»: one panel per key drawing, in the order of the script. */
var INK0 = C.INK, O = C.ORANGE, B = C.BLUE, OL = C.OLIVE, RD = "#a3121f", lab = SC.lab, tag = SC.tag, G0 = function (t, i) { return '<g transform="' + t + '">' + i + '</g>'; };
function cam(cx, cy, z, inner) { return G0("translate(320 393) scale(" + z + ") translate(" + (-cx) + " " + (-cy) + ")", inner); }
// ── the hook ──
panel("واقف مبسوط في الفرح", function () { return GK.wedding() + GK.man({ k: -1, s: 1.52, x: 320, floor: 744 }).svg; });
panel("الرصاصة الطايشة بتوصل لرجله", function () { return GK.bokeh(1.7) + cam(92, 285, 1.55, GK.trouser({ hit: .3, hole: 1 }) + GK.blow(1)); });
panel("جوه: الألياف بتتقطع", function () { return cam(165, 292, 1.95, GK.thighInside({ head: .66, cav: .62, blood: 0 })); });
panel("الرصاصة وقفت جنب العضمة", function () { return GK.thighInside({ head: 1, blood: .12 }) + lab(330, 120, 470, 60, "عضمة الفخد", INK0, 25, "middle") + lab(118, 200, 150, 60, "العضلة", RD, 25, "middle") + lab(172, 600, 100, 735, "الرباط الجانبي", B, 23, "middle") + lab(350, 604, 350, 735, "الرباط الصليبي", B, 23, "middle") + lab(480, 652, 545, 735, "الغضروف", OL, 23, "middle"); });
panel("الدم بيتجمع حوالين الرصاصة", function () { return cam(190, 330, 1.75, GK.thighInside({ head: 1, blood: 1 })); });
panel("برّه تاني: ورم ولون متغيّر", function () { return GK.bokeh(.7) + G0("translate(84 44) scale(.86)", GK.legOut({})); });
panel("ماسك رجله وبيتوجع", function () { return GK.wedding() + GK.man({ k: 1.9, s: 1.7, x: 320, floor: 744 }).svg; });
// ── the explanation ──
panel("ساب الرصاصة وقاله روّح!", function () { return GK.clinic() + tag(520, 200, "روّح!", O, 40); });
panel("النفق: جلد، دهون، عضلة", function () { return cam(168, 300, 1.8, GK.thighInside({ head: 1, blood: .1 })) + lab(126, 520, 60, 640, "الجلد", B, 28, "middle") + lab(176, 590, 96, 742, "الدهون", "#8a5c14", 28, "middle") + lab(420, 180, 480, 90, "العضلة", RD, 28, "middle") + lab(250, 364, 420, 640, "النفق", INK0, 30, "middle"); });
panel("العضلة بتتزق لبرّه وترجع", function () { return cam(150, 292, 1.5, GK.thighInside({ head: .95, cav: 1, blood: 0 })) + SC.arrow([[270, 250], [270, 120]], 12, O) + SC.arrow([[270, 520], [270, 660]], 12, O); });
panel("زي طوبة في المية", function () { return GK.brick(.55); });
panel("الشريان الكبير: 5 دقايق", function () { return GK.artery({ bleed: 1 }) + lab(378, 118, 200, 52, "شريان الفخد", RD, 28, "middle") + tag(500, 716, "5 دقايق", RD, 40); });
panel("اضغط بإيديك الاتنين", function () { return GK.press({}); });
panel("كلّم الإسعاف 123", function () { return G0("", '<rect x="0" y="560" width="640" height="230" fill="#6f6a60"/><rect x="0" y="556" width="640" height="8" fill="#2a2016"/><path d="M20 690 h110 M200 690 h110 M380 690 h110 M560 690 h110" stroke="#f3ead2" stroke-width="10"/>') + GK.phone(320, 176, 1.02, -6) + GK.ambulance(320, 640, .98, { go: 1 }); });
panel("اللينك في البايو", function () { return LINKHOOK.frame(GK.thighInside({ head: 1, blood: .8 }), 1.6, { phase: "in" }); });
panel("التدوير عليها ممكن يأذي", function () { return cam(212, 290, 1.7, GK.search({})) + lab(338, 92, 180, 52, "عصب", "#9a7212", 30, "middle") + lab(420, 118, 530, 60, "شريان", RD, 30, "middle"); });
panel("كيس من الألياف بيعزلها", function () { return GK.capsule(1) + lab(480, 268, 520, 90, "كيس ألياف", B, 30, "middle"); });
panel("لازم تطلع: مفصل، عصب، شريان", function () { return GK.ring(180, 170, 146, GK.jointB(180, 170, 1.35), O) + GK.ring(462, 390, 146, GK.nerveB(462, 390, .62), O) + GK.ring(180, 612, 146, GK.arteryB(180, 612, .62), O) + tag(440, 170, "  في مفصل  ", O, 32) + tag(200, 392, "  على عصب  ", O, 32) + tag(456, 612, "  جوه شريان  ", O, 32); });
panel("مش بتعقّم: ميكروبات وخيوط", function () { return GK.dirty() + tag(320, 90, "بتعقّم الجرح؟", INK0, 34) + SC.cross(150, 88, 26) + lab(546, 312, 520, 196, "ميكروبات", OL, 30, "middle") + lab(180, 470, 150, 716, "خيوط من البنطلون", B, 30, "middle"); });
panel("الجرح بيتغسل كويس", function () { return GK.wash({}); });
panel("وبيتساب مفتوح من غير خياطة", function () { return GK.wash({ pack: 1 }) + lab(262, 420, 470, 250, "شاش", B, 32, "middle"); });
panel("الصفايح بتسد الفتحة", function () { return GK.clot({ plug: 1 }) + lab(330, 440, 500, 640, "صفايح دموية", "#8a4a14", 30, "middle"); });
panel("الفيبرين زي شبكة الصيد", function () { return GK.clot({ plug: 1, fibrin: 1 }) + GK.ring(148, 640, 122, GK.net(148, 640, 122), O) + lab(430, 440, 500, 680, "خيوط الفيبرين", "#8a4a14", 30, "middle"); });
panel("خلايا بتاكل الميكروبات", function () { return GK.cleanup(); });
panel("نسيج جديد من تحت لفوق", function () { return GK.fill(.55) + SC.arrow([[560, 640], [560, 420]], 14, O) + lab(330, 560, 130, 740, "نسيج جديد", RD, 30, "middle"); });
panel("بعد 3 شهور: 80%", function () { return GK.scar3(1) + tag(552, 76, "80%", O, 40) + tag(200, 690, "بعد 3 شهور", INK0, 34); });
panel("الرصاصة بترجع تنزل", function () { return GK.fall({}) + GK.dial(126, 150, 92, .76) + tag(126, 290, "+200 كم/س", RD, 28); });
panel("وده يكفي يخرم جمجمة", function () { return GK.skull() + lab(470, 392, 540, 250, "عضم الجمجمة", INK0, 28, "middle"); });
