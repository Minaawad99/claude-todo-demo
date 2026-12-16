// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
// a hair through two claw tips, extended across the panel
function hairThrough(a, b, w, bend) { var dx = b[0] - a[0], dy = b[1] - a[1], k0 = (-40 - a[1]) / dy, k1 = (830 - a[1]) / dy;
  var p0 = [a[0] + dx * k0, -40], p1 = [a[0] + dx * k1, 830]; return Z.hair([p1, [lerp2(p1, p0, .33)[0] + (bend || 0), lerp2(p1, p0, .33)[1]], [lerp2(p1, p0, .66)[0] - (bend || 0), lerp2(p1, p0, .66)[1]], p0], w, {}); }
function lerp2(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
// 1 HOOK: the crab louse, huge, gripping two coarse hairs, every detail
(function () { var X = 300, Y = 380, S = .56, T = Z.tips(X, Y, S);
panel("قمل العانة… شكله كابوريا صغيرة", hairThrough(T[2], T[4], 24) + hairThrough(T[3], T[5], 24) +
  Z.louse(X, Y, S, { blood: .5 }) + lab(T[2][0] + 10, T[2][1] - 14, 120, 100, "مخلب", C.ORANGE) + lab(296, 360, 470, 80, "بطن مليانة دم", "#9c2a1e") + lab(250, 600, 140, 700, "شعيرات حساسة", C.OLIVE) + lab(310, 180, 120, 200, "راس", "#6d6a64")); })();
// 2 head lice in kids: a schoolboy scratching his head, inset of the head louse on his hair
(function () { var P = PERSON.front({ x: 300, y: 560, s: 1.25, outfit: { base: "casual", colors: { shirt: "#6f9bb3", shirtD: "#527d96" } }, legs: "stand",
  arms: [{ to: [282, 318], bend: -1, hand: "relaxed" }, { rel: [12, 70], hand: "relaxed" }], face: { brows: "worried", mouth: "frown", look: [.3, -.3] }, head: { tilt: -6 } });
  panel("قمل الراس اللي بيمسك العيال في المدرسة", P.svg + '<circle cx="505" cy="150" r="118" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/>' + clip("cp2", 505, 150, 115,
    Z.hair([[380, 300], [440, 160], [520, 40]], 12, {}) + Z.hair([[430, 300], [500, 150], [600, 30]], 12, {}) + Z.headLouse(505, 160, .28, { rot: 35 })) + Z.line([[400, 222], [340, 170]], "#2a2016", 1.6) + chip(505, 300, "قملة الراس", C.ORANGE)); })();
function clip(id, cx, cy, r, inner) { return '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// 3 two different lice: head louse long, crab louse wide, real sizes
panel("بس فيه نوع تاني… مبيعرفش يعيش في الراس", Z.headLouse(175, 340, .62) + Z.louse(470, 360, .26, { blood: .4 }) +
  chip(175, 650, "قملة الراس ≈ ٣ مم", "#6d6a64") + chip(470, 650, "قمل العانة ≈ ١.٥ مم", C.ORANGE) + Z.tick(470, 560, .8, true) + Z.tick(175, 590, .8, false) +
  '<path d="M60 720 H290 M60 712 V728 M290 712 V728" stroke="#2a2016" stroke-width="2.4"/><path d="M410 720 H530 M410 712 V728 M530 712 V728" stroke="#2a2016" stroke-width="2.4"/>');
// 4 the claw shut round a thick hair, key-in-lock inset
panel("المخلب مقاسه مظبوط على الشعرة التخينة", Z.clawZoom(330, 330, 1.0, { hair: "thick" }) + lab(440, 290, 520, 520, "شعرة تخينة", C.OLIVE) + lab(300, 250, 320, 120, "المخلب", C.ORANGE) + lab(340, 420, 170, 560, "الإبهام", "#6d6a64") + Z.tick(560, 180, 1, true) +
  iconBox(40, 620, 200, 140, '<g transform="translate(100 70)"><rect x="-60" y="-40" width="70" height="80" rx="8" fill="#c9a24a" stroke="#2a2016" stroke-width="2"/><circle cx="-25" cy="0" r="16" fill="#2a2016"/><path d="M-22 -2 H70 v14 h-8 v-8 h-8 v10 h-8 v-10 h-8 v8 h-8 v-8 H-22 Z" fill="#d9b860" stroke="#2a2016" stroke-width="1.6"/></g>') + chip(140, 600, "زي المفتاح في الكالون", "#6d6a64"));
// 5 the same claw slips on a thin head hair
panel("مبيمسكش في شعر الراس الرفيع", Z.clawZoom(330, 330, 1.0, { hair: "thin" }) + lab(440, 290, 520, 520, "شعرة رفيعة", "#6d6a64") + Z.tick(560, 180, 1, false) + chip(320, 640, "المخلب بيفلت", C.ORANGE));
// 6 feeding: louse on the skin, stylets down into a capillary, blood up into its gut
panel("بيغرز بقه في الجلد… ويشرب دم", Z.skinBlock(320, 380, .95, { feed: 1, at: [-10, -40] }) + Z.G("translate(310 330) scale(.2 .11)", Z.louse(0, 0, 1, { blood: .9, detail: 0, shadow: false })) +
  lab(316, 412, 520, 560, "الوعاء الدموي", "#9c2a1e") + lab(120, 470, 120, 640, "البشرة", C.OLIVE) + lab(400, 600, 520, 700, "الأدمة", "#6d6a64") + chip(320, 70, "كذا مرة في اليوم", C.ORANGE));
// 7 the itch: saliva spreads, red halo, worse at night
panel("ولعابه هو اللي بيعمل الهرش", Z.skinBlock(320, 380, .95, { feed: 1, itch: 1, at: [-10, -40] }) + Z.G("translate(310 330) scale(.2 .11)", Z.louse(0, 0, 1, { blood: .9, detail: 0, shadow: false })) +
  lab(312, 452, 120, 600, "لعاب", "#5e7d24") + '<g transform="translate(540 90)"><path d="M0 -40 A40 40 0 1 0 30 30 A32 32 0 1 1 0 -40 Z" fill="#4a6f8a" stroke="#2a2016" stroke-width="2"/></g>' + chip(470, 160, "بيزيد بالليل", C.BLUE));
// 8 bluish spots on the skin
panel("بقع صغيرة لونها أزرق رمادي", Z.bluePatch(320, 393, 1.0) + lab(200, 245, 160, 80, "بقعة زرقا", C.BLUE) + lab(320, 323, 460, 100, "مكان القرصة", "#9c2a1e"));
// 9 the nit glued at the base of a hair
panel("بتلزق بيضها في جذر الشعرة… بغرا", '<rect x="0" y="640" width="640" height="160" fill="#eec1a3"/><path d="M0 640 H640" stroke="#2a2016" stroke-width="2.4"/>' +
  Z.hair([[300, 760], [310, 500], [300, 250], [330, 0]], 46, {}) + Z.nit(322, 560, 1.0, {}) + lab(306, 470, 120, 300, "الغرا", "#6d6a64") + lab(395, 300, 520, 160, "الغطا", C.OLIVE) + lab(370, 400, 520, 470, "البيضة", C.ORANGE) + lab(340, 690, 500, 720, "الجلد", "#9c5a52"));
// 10 a week later it hatches
panel("وفي حوالي أسبوع… بيفقس", '<rect x="0" y="640" width="640" height="160" fill="#eec1a3"/><path d="M0 640 H640" stroke="#2a2016" stroke-width="2.4"/>' +
  Z.hair([[300, 760], [310, 500], [300, 250], [330, 0]], 46, {}) + Z.nit(322, 560, 1.0, { hatch: 1 }) + Z.louse(470, 250, .16, { blood: .1, detail: 1 }) + chip(140, 120, "٧ أيام", C.ORANGE));
// 11 the link-in-bio hook over the skin drawing
panel("ولو عايز تعمل فيديوهات زي دي… دوس على اللينك", LINKHOOK.frame(Z.skinBlock(320, 380, .95, { feed: 1, at: [-10, -40] }), 2.2, { phase: "in" }));
// 12 where they can live: the body map
(function () { var P = PERSON.front({ x: 320, y: 470, s: 1.15, outfit: "casual", legs: "stand", arms: [{ rel: [-60, -95], hand: "open", straight: true }, { rel: [14, 72], hand: "relaxed" }], face: { stubble: true, brows: "worried", mouth: "neutral" } });
  var J = P.joints || {};
  panel("الباط، والدقن، والحواجب، وحتى الرموش", P.svg + lab(J.head[0] - 12, J.head[1] - 12, 130, 140, "الحواجب", C.OLIVE) + lab(J.head[0] + 11, J.head[1] - 5, 520, 160, "الرموش", C.ORANGE) + lab(J.head[0], J.head[1] + 30, 520, 250, "الدقن", C.BLUE) + lab(J.sh[0][0] + 6, J.sh[0][1] + 22, 110, 330, "الباط", "#6d6a64") + lab(J.hip[0][0] + 23, J.hip[0][1] + 8, 520, 520, "تحت", "#9c2a1e")); })();
// 13 lice and nits on the eyelashes
panel("وحتى الرموش", LC.eyeFront(320, 380, 1.45, { curl: 1 }) + [[-128, -18, 20], [-52, -64, 5], [20, -70, -8], [98, -46, -20], [140, -22, -30]].map(function (q, i) { var x = 320 + q[0] * 1.45, y = 380 + q[1] * 1.45;
  return Z.nit(x + 6, y - 26, .075, { rot: q[2] - 8, embryo: false }) + (i % 2 ? '' : Z.louse(x, y + 2, .042, { detail: 0, shadow: false, rot: q[2] * 2, blood: 1 })); }).join("") +
  '<circle cx="490" cy="600" r="120" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/>' + clip("cp13", 490, 600, 117, Z.hair([[380, 760], [470, 560], [560, 470]], 14, {}) + Z.louse(490, 600, .17, { detail: 1, shadow: false, rot: 30 })) + Z.line([[150, 360], [400, 520]], "#2a2016", 1.6) + chip(160, 640, "قمل وبيض على الرموش", C.ORANGE));
// 14 the myth: no wings, no jumping; off the body it dies in a day or two
panel("مبتطيرش ولا بتنط… وبره الجسم بتموت", Z.louse(320, 330, .34, { blood: .2 }) + '<path d="M120 300 Q60 150 160 90" stroke="#4a6f8a" stroke-width="4" stroke-dasharray="10 8" fill="none"/>' + Z.tick(110, 170, .9, false) +
  '<path d="M520 300 q30 -80 70 -20" stroke="#4a6f8a" stroke-width="4" stroke-dasharray="10 8" fill="none"/>' + Z.tick(560, 200, .9, false) + chip(150, 60, "مبتطيرش", "#6d6a64") + chip(500, 60, "مبتنطّش", "#6d6a64") +
  '<g transform="translate(320 620)"><circle r="80" fill="#fbf8f1" stroke="#2a2016" stroke-width="3"/><path d="M0 0 V-58 M0 0 L42 18" stroke="#2a2016" stroke-width="6" stroke-linecap="round"/></g>' + chip(320, 735, "يوم أو اتنين", C.ORANGE));
// 15 the shower doesn't wash it off
panel("والدُش العادي مبيشيلهاش", Z.shower(320, 160, .9) + Z.hair([[180, 800], [220, 560], [200, 380]], 26, {}) + Z.hair([[460, 800], [420, 560], [450, 380]], 26, {}) +
  (function () { var T = Z.tips(320, 560, .3); return Z.louse(320, 560, .3, { blood: .3 }); })() + chip(320, 740, "ماسكة بمخالبها", C.ORANGE));
// 16 treatment: lotion, comb, repeat after a week to ten days
panel("لوشن مخصوص… وتكرره بعد أسبوع لعشر أيام", Z.bottle(170, 300, .95) + Z.comb(170, 600, .7, { rot: -10 }) + Z.calendar(470, 320, .75, [1, 9]) + chip(470, 470, "بعد ٩–١٠ أيام", C.ORANGE));
// 17 hot wash and the partner treated too
(function () { var A = PERSON.front({ x: 445, y: 640, s: .62, outfit: "casual", legs: "stand", face: { mouth: "smile" } }), B = PERSON.front({ x: 555, y: 640, s: .6, outfit: "womanCasual", legs: "stand", face: { mouth: "smile" } });
  panel("الملايات بمية سخنة… وشريكك يتعالج معاك", Z.washer(190, 400, .9, { hot: 1 }) + chip(190, 90, "٦٠ درجة", C.ORANGE) + A.svg + B.svg + Z.tick(500, 330, 1, true) + chip(500, 720, "الاتنين يتعالجوا", C.OLIVE)); })();
// 18 the odd fact: from the gorilla, ~3.3 million years ago
panel("الإنسان خد القملة دي من الغوريلا", Z.gorilla(320, 330, .78) + '<circle cx="500" cy="620" r="110" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/>' + clip("cp18", 500, 620, 107, Z.louse(500, 620, .2, { blood: .3 })) + chip(170, 690, "من ٣ مليون سنة", C.ORANGE));
