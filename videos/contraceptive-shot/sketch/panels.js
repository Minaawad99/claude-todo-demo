// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var L = Z.label, CH = Z.chip, P = PERSON;
// 1 hook: the shot in the upper arm (deltoid), a thumb pushing the plunger
panel("لو أخدتي حقنة منع الحمل في العضل…", Z.place(430, 420, 1.45, Z.armShot({ depot: .4 })) +
  Z.syringeAt(405, 333, .7, -6, { fill: .55, push: .3 }) + P.handTap([183, 363], -.1, 1.15, { sleeve: "#f6f4ee", colors: { skin: "#d9a07f", skinD: "#b5785a" } }) +
  L(400, 340, 540, 640, "العضل", C.OLIVE) + CH(180, 600, "حقنة منع الحمل", C.ORANGE, 26));
// 2 the ovaries asleep for three months
panel("جسمك هيبطّل يبيّض تلات شهور كاملة", Z.uterusAt(320, 300, 1.18, { sleep: true }) +
  '<text x="470" y="210" style="font:800 30px \'Noto Serif\';fill:#4a6f8a">z<tspan dy="-12" font-size="22">z</tspan><tspan dy="-10" font-size="16">z</tspan></text><text x="110" y="210" style="font:800 30px \'Noto Serif\';fill:#4a6f8a">z<tspan dy="-12" font-size="22">z</tspan></text>' +
  L(530, 305, 520, 430, "المبيض", C.OLIVE) + Z.place(180, 560, 1, Z.months({ n: 3, w: 80 })) + Z.cross(222, 610, 14) + Z.cross(306, 610, 14) + Z.cross(390, 610, 14) + CH(320, 715, "٣ شهور من غير بويضة", C.ORANGE, 24));
// 3 the two shots side by side, and the monthly period that keeps coming
panel("وحقنة تانية مفعولها شهر… والدورة بتنزل في ميعادها", Z.vialAt(170, 300, 1.0, { liquid: C.MILKY, settled: .25, text: "١٥٠ مجم", band: C.ORANGE }) +
  Z.syringeAt(470, 470, .78, 90, { liquid: C.OIL, fill: .9, hub: "#9fc6dc" }) + CH(170, 545, "٣ شهور", C.ORANGE) + CH(420, 545, "شهر", "#7a5a9a") +
  Z.place(46, 660, 1, Z.months({ n: 12, w: 42, marks: Array(12).fill("drop") })));
// 4 how pregnancy starts: the pituitary signals the ovary, an egg comes out
panel("المخ بيبعت إشارة للمبيض، فيطلّع بويضة", Z.place(320, 210, .62, Z.brain({ hl: true, signal: 1 })) +
  Z.arrow([[282, 250], [300, 340], [470, 470]], C.BLUE, 4, "10 8") + Z.uterusAt(300, 600, .95, { egg: .12, ovaryRing: true }) +
  L(282, 241, 120, 140, "الغدة النخامية", C.BLUE) + L(390, 400, 520, 330, "إشارة", C.BLUE) + L(475, 590, 540, 720, "بويضة", C.ORANGE));
// 5 the hormone in the shot, in the blood
panel("الحقنة فيها هرمون شبه البروجسترون", Z.place(320, 420, 1.15, Z.vessel({ n: 12 })) +
  '<rect x="200" y="90" width="240" height="150" fill="#eee5d0" stroke="#2a2016" stroke-width="2.4"/>' + Z.steroid(310, 175, 3.2, C.HORM) +
  CH(320, 300, "بروجسترون صناعي", C.ORANGE) + L(240, 470, 160, 640, "الدم", "#b8434d"));
// 6 the brain sees it high and stops the signal: no egg
panel("المخ يوقف الإشارة… ومافيش بويضة", Z.place(320, 210, .62, Z.brain({ signal: 1, stop: true })) +
  Z.arrow([[282, 250], [300, 340], [470, 470]], "#b9b2a3", 4, "10 8") + Z.cross(330, 360, 26) + Z.uterusAt(300, 600, .95, { sleep: true }) + Z.cross(470, 600, 18) +
  L(282, 241, 120, 140, "الإشارة وقفت", "#6d6a64") + L(470, 598, 540, 720, "مافيش بويضة", C.ORANGE));
// 7 the AC analogy
panel("زي التكييف… لما الأوضة توصل للدرجة بيفصل", '<rect x="0" y="0" width="640" height="420" fill="#efe7d6"/>' + Z.place(320, 200, 1.1, Z.acUnit({ on: 0, temp: "24°" })) +

  CH(330, 360, "الأوضة وصلت للدرجة ← فصل", C.BLUE, 24) + L(517, 206, 540, 110, "٢٤°", C.ORANGE) +
  Z.place(210, 600, .6, Z.brain({ signal: 1, stop: true })) + CH(470, 560, "والمخ بيعمل", C.ORANGE, 20) + CH(470, 610, "نفس الحكاية", C.ORANGE, 20));
// 8 thick mucus blocks the way, thin lining
panel("إفرازات عنق الرحم تقيلة… وبطانة الرحم رفيعة", Z.uterusAt(320, 330, 1.45, { lining: .25, mucus: 1, sperm: true, sleep: true }) +
  L(338, 440, 520, 520, "إفرازات تقيلة", C.BLUE) + L(330, 300, 520, 140, "بطانة رفيعة", C.ORANGE) + L(302, 615, 130, 690, "الحيوانات المنوية", "#6d6a64"));
// 9 the link-in-bio hook (shared)
panel("ولو عايزة تعملي فيديوهات زي دي… دوسي على اللينك", LINKHOOK.frame(Z.uterusAt(320, 330, 1.45, { lining: .25, mucus: 1 }), 2.4, { phase: "in" }));
// 10 the three-month shot: crystals in the muscle
panel("الدوا بيقعد في العضلة بلورات صغيرة", Z.place(300, 420, 1.15, Z.muscleBlock({ needle: true, depot: 1 })) +
  L(60, 255, 120, 110, "الجلد", "#a8655a") + L(90, 330, 120, 200, "الدهون", "#a88a2e") + L(130, 520, 110, 690, "العضلة", "#8a3c32") + L(310, 440, 520, 640, "بلورات الدوا", C.BLUE));
// 11 dissolving slowly into the blood
panel("بتدوب على مهلها… تلات شهور", Z.place(300, 420, 1.15, Z.muscleBlock({ depot: .8, release: .6 })) +
  L(300, 520, 470, 690, "شعيرة دموية", "#b8434d") + L(300, 470, 520, 230, "بتدوب شوية بشوية", C.ORANGE));
// 12 the ice-cube analogy
panel("زي حتة التلج في الكوباية، مابتسيحش مرة واحدة", Z.place(320, 400, 1.6, Z.glassIce({ melt: .25 })));
// 13 the monthly shot: two hormones
panel("حقنة الشهر فيها هرمونين: بروجسترون وإستروجين", Z.place(320, 470, 1.15, Z.vessel({ n: 6, n2: 6 })) + Z.syringeAt(610, 170, .85, 0, { liquid: C.OIL, fill: .9, hub: "#9fc6dc" }) +
  Z.steroid(170, 300, 1.6, C.HORM) + CH(170, 360, "بروجسترون", C.ORANGE) + Z.steroid(470, 300, 1.6, C.ESTR) + CH(470, 360, "إستروجين", "#7a5a9a"));
// 14 bleeding patterns over a year
panel("الشهر: الدورة في ميعادها… التلات شهور: تتلخبط وبعدين تقف", CH(320, 120, "حقنة الشهر", "#7a5a9a") + Z.place(46, 160, 1, Z.months({ n: 12, w: 42, marks: Array(12).fill("drop") })) +
  CH(320, 330, "حقنة التلات شهور", C.ORANGE) + Z.place(46, 370, 1, Z.months({ n: 12, w: 42, marks: ["spot", "drop", "spot", "spot", "none", "spot", "none", "none", "spot", "none", "none", "none"] })) +
  '<text x="590" y="470" text-anchor="end" style="font:800 22px \'Noto Sans Arabic\';fill:#2a2016">بعد سنة: نص الستات الدورة بتقف</text>' + Z.place(46, 540, 1, Z.months({ n: 12, w: 42 })));
// 15 breastfeeding: the mother (person kit) holding her baby
(function () { var w = P.front({ x: 320, y: 560, s: 1.3, outfit: "woman", legs: "stand", head: { tilt: 10, turn: -.2, nod: .25 }, face: { eyes: .45, look: [-.4, .8], mouth: "smile", brows: "neutral" },
    arms: [{ to: [335, 468], bend: -1, hand: "fist" }, { to: [345, 470], bend: 1, hand: "relaxed" }] });
  panel("لو بترضعي، التلات شهور أنسب", w.svg + Z.place(318, 478, .95, Z.baby({ suck: true })) + P.hand([300, 506], -.3, "relaxed", 1, 1.3) + P.hand([372, 466], -2.6, "relaxed", -1, 1.3) +
    CH(470, 120, "الإستروجين يقلّل اللبن", "#7a5a9a", 20) + Z.cross(470, 175, 14) + CH(160, 120, "التلات شهور", C.ORANGE) + Z.check(160, 175, 16)); })();
// 16 when fertility comes back
panel("بعد التلات شهور، الحمل ممكن يتأخر حوالي ١٠ شهور", '<g data-flat="1">' + '<path d="M60 560 H600" stroke="#2a2016" stroke-width="2"/>' +
  [0, 2, 4, 6, 8, 10, 12].map(function (m) { var x = 60 + m * 45; return '<path d="M' + x + ' 552 V568" stroke="#2a2016" stroke-width="2"/><text x="' + x + '" y="596" text-anchor="middle" style="font:700 20px \'Noto Sans\';fill:#2a2016">' + m + '</text>'; }).join("") +
  '<text x="330" y="630" text-anchor="middle" style="font:800 20px \'Noto Sans Arabic\';fill:#6d6a64">شهور بعد آخر حقنة</text>' +
  '<rect x="60" y="250" width="70" height="60" rx="8" fill="#8a63a8" stroke="#2a2016" stroke-width="2"/><rect x="60" y="400" width="450" height="60" rx="8" fill="#bd552f" stroke="#2a2016" stroke-width="2"/></g>' +
  CH(330, 220, "حقنة الشهر: بترجع بسرعة", "#7a5a9a", 22) + CH(330, 370, "التلات شهور: حوالي ١٠ شهور", C.ORANGE, 22) + Z.egg(160, 280, 9) + Z.egg(540, 430, 9));
// 17 the myth: no blood collecting inside
panel("الدم لما يقف بيتجمع جوه؟ لأ", Z.uterusAt(320, 330, 1.5, { lining: .25, pool: true }) + Z.cross(320, 320, 34) +
  L(300, 290, 120, 150, "بطانة رفيعة", C.ORANGE) + CH(320, 690, "مافيش حاجة بتتجمع", C.OLIVE, 26));
// 18 the self-injected version, under the skin of the belly
panel("نسخة الست بتديها لنفسها… تحت جلد بطنها", '<path d="M-20 300 Q320 210 660 290 L660 800 L-20 800 Z" fill="#eec1a3" stroke="#2a2016" stroke-width="2.4"/><path d="M-20 300 Q320 210 660 290 L660 800 L-20 800 Z" fill="url(#csv)"/>' +
  '<ellipse cx="200" cy="470" rx="13" ry="20" fill="#c98a72" stroke="#2a2016" stroke-width="2"/><path d="M193 460 q8 12 0 22" stroke="#a86a52" stroke-width="2" fill="none"/>' +
  Z.solid([[300, 420], [360, 376], [430, 370], [480, 400], [470, 440], [380, 446]], "#f1c7ab", 2.2) + Z.line([[330, 430], [400, 404], [460, 420]], "#d39c7e", 2) +
  Z.place(392, 382, 1.25, Z.bubbleInjector({ squeeze: .35 }), 45) + P.handTap([300, 292], .8, 1.0, { sleeve: "#e9d6c3", colors: { skin: "#e0a98a" } }) +
  '<circle cx="150" cy="650" r="118" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/>' + '<clipPath id="ins18"><circle cx="150" cy="650" r="115"/></clipPath><g clip-path="url(#ins18)">' + Z.place(150, 700, .62, Z.muscleBlock({ needle: "sc" })) + '</g>' + Z.line([[262, 610], [370, 440]], "#2a2016", 1.6) +
  L(428, 420, 540, 560, "تحت الجلد", C.BLUE) + L(318, 312, 470, 170, "بتضغطي الفقاعة", C.ORANGE) + L(145, 645, 330, 600, "في الدهون", "#a88a2e"));
// 19 decide with the doctor
(function () { var d = P.front({ x: 190, y: 560, s: 1.2, outfit: { base: "doctor", hair: "long", fem: true, tie: false }, legs: "stand", face: { mouth: "smile", look: [.4, 0] }, arms: [{ rel: [-10, 150], hand: "relaxed" }, { to: [285, 545], bend: 1, hand: "open", palm: true }] });
  var w = P.front({ x: 470, y: 560, s: 1.2, outfit: "womanCasual", legs: "stand", face: { mouth: "neutral", look: [-.4, 0], brows: "raised" }, arms: [{ rel: [-10, 150], hand: "relaxed" }, { rel: [10, 150], hand: "relaxed" }] });
  panel("والقرار في الآخر بتاخديه مع دكتورك", d.svg + w.svg + CH(320, 120, "على حسب حالتك", C.OLIVE, 26)); })();
