// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var CL = C, W0 = "womanCasual";
function woman(o) { return PERSON.front(Object.assign({ x: 320, y: 448, s: 1.5, outfit: W0, breath: .5 }, o)).svg; }
function xmark(x, y, r) { return '<path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#c0392b" stroke-width="12" stroke-linecap="round"/>'; }
function vmark(x, y, r) { return '<path d="M' + (x - r) + ' ' + y + ' L' + (x - r * .3) + ' ' + (y + r * .7) + ' L' + (x + r) + ' ' + (y - r * .8) + '" stroke="' + CL.OLIVE + '" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function ring(cx, cy, r, inner) { var id = "rg" + cx + cy; return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 3) + '" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + CL.ORANGE + '" stroke-width="3"/>'; }

// 1 hook: she holds the black brief up and looks at it
panel("لو عندك أندروير قطن إسود…", woman({ arms: [{ to: [226, 318], hand: "fist", bend: 1 }, { to: [414, 318], hand: "fist", bend: -1 }], face: { look: [0, .8], brows: "raised", mouth: "o" }, head: { nod: .15 } }) + Z.brief(320, 400, .5, { patch: .8 }) +
  PERSON.hand([226, 318], 1.75, "fist", -1, 1.5) + PERSON.hand([414, 318], 1.4, "fist", 1, 1.5));
// 2 the brief spread open, inside up: the bleached orange patch on the gusset liner
panel("في النص بالظبط بقعة برتقالي", Z.briefIn(300, 393, 1.18, { patch: 1 }) + lab(318, 400, 520, 250, "بقعة باهتة", CL.ORANGE) + lab(232, 300, 110, 150, "قطن إسود", "#2a2016") + lab(300, 500, 120, 640, "البطانة", CL.OLIVE));
// 3 not the wash, not bleach
panel("لا هي من الغسيل، ولا من الكلور", Z.bleachJug(200, 400, 1.2) + xmark(200, 400, 110) + Z.brief(470, 300, .4) + '<g opacity=".9">' + [0, 1, 2, 3, 4].map(function (i) { return Z.sphere(410 + i * 30, 420 + (i % 2) * 20, 10 + i % 3 * 3, "#dbe8f0", 1); }).join("") + '</g>' + xmark(470, 330, 80));
// 4 the pH scale: water is 7, lower is more acidic
panel("المية سبعة… وكل ما الرقم يقل، أحمض", Z.phScale(40, 360, 1, { marks: [{ v: 7, txt: "المية", col: CL.BLUE, up: true }, { v: 2, txt: "ليمون", col: "#c8382f", sz: 20 }] }) + Z.drop(320, 230, 26, "#bcd6e6", 2));
// 5 the vagina is the acidic one: 3.8–4.5
panel("المهبل نفسه: من 3.8 لـ 4.5", Z.repro(320, 300, 1.02, { hl: "vagina" }) + lab(372, 520, 520, 640, "المهبل", CL.ORANGE) + lab(320, 230, 520, 120, "الرحم", CL.OLIVE) + Z.phScale(70, 690, .9, { marks: [{ v: 4.15, txt: "", col: CL.ORANGE, up: true, range: [3.8, 4.5] }] }));
// 6 estrogen from the ovaries makes the wall cells store glycogen
panel("الإستروجين… والخلايا تخزّن سكر", Z.repro(320, 230, .78, { hl: "ovary", est: 1 }) + lab(140, 190, 100, 70, "المبيض", CL.OLIVE) + ring(320, 600, 150, Z.wallCut(320, 600, .55, { gly: 1 })) + lab(330, 600, 540, 470, "جلايكوجين", "#a63f78"));
// 7 the lactobacilli eat the glycogen and give off lactic acid
panel("اللاكتوباسيلس بتاكل السكر… وتطلّع حمض", Z.wallCut(320, 393, 1.0, { gly: .8, shed: .7, bact: 1, acid: 1 }) + lab(250, 120, 140, 70, "لاكتوباسيلس", CL.VIO) + lab(420, 220, 540, 120, "حمض اللاكتيك", "#b77a14") + lab(300, 560, 150, 690, "جدار المهبل", "#a63f78"));
// 8 like yogurt: the same kind of bacteria
panel("زي الزبادي بالظبط", Z.yogurt(230, 450, 1.25) + ring(470, 230, 130, '<rect x="300" y="60" width="340" height="340" fill="#f4ece0"/>' + Z.lacto(470, 230, .62)) + lab(470, 230, 520, 420, "نفس البكتيريا", CL.VIO));
// 9 the acid is a shield: bad bacteria and yeast are pushed back
panel("والحمض ده درع", Z.wallCut(320, 393, 1.0, { gly: .8, bact: .8, acid: 1, bad: .8 }) + lab(320, 60, 470, 110, "فطريات", "#8a7a3a") + lab(120, 60, 120, 160, "بكتيريا وحشة", "#5f644a"));
// 10 link in bio (shared hook)
panel("دوسي على اللينك اللي في البايو", LINKHOOK.frame(Z.wallCut(320, 393, 1.0, { gly: .8, bact: .8, acid: 1 }), 2.4, { phase: "in" }));
// 11 the acidic discharge lands on the same spot every day
panel("الإفرازات حمضية… على نفس الحتة كل يوم", Z.briefIn(320, 393, 1.18, { patch: .35, wet: 1 }) + lab(330, 380, 520, 230, "إفرازات حمضية", "#b77a14"));
// 12 the knit close up: the dye breaks bit by bit, the yarn turns orange from the middle
panel("بيكسر الصبغة السودا… حبة حبة", Z.knit(320, 393, 1.0, { bleach: .55, at: [0, 30] }) + lab(320, 420, 500, 600, "خيط بهتان", CL.ORANGE) + lab(120, 140, 160, 60, "خيط قطن إسود", "#2a2016"));
// 13 black is a mix: navy + red + yellow; the navy breaks first, orange is left
panel("الإسود خليط ألوان… الأزرق يتكسر، يفضل البرتقالي", Z.dyeFibre(320, 250, .95, { k: .7 }) +
  Z.swatch(130, 560, .7) + '<text x="210" y="572" style="font:800 40px Noto Sans">=</text>' + [["#2b3f8f", 280], ["#b2352f", 360], ["#e0a92a", 440]].map(function (c) { return Z.sphere(c[1], 560, 30, c[0], 2); }).join("") +
  Z.swatch(130, 690, .7, { noBlue: 1 }) + '<text x="210" y="702" style="font:800 40px Noto Sans">=</text>' + Z.sphere(280, 690, 30, "#2b3f8f", 2) + xmark(280, 690, 34) + Z.sphere(360, 690, 30, "#b2352f", 2) + Z.sphere(440, 690, 30, "#e0a92a", 2) +
  lab(140, 200, 120, 90, "صبغة زرقا بتتكسر", "#2b3f8f"));
// 14 period, menopause, infection: the pH goes up, the patch fades
panel("البريود… سن اليأس… الالتهاب: الحموضة بتقل", Z.phDial(320, 330, 1.3, { v: 6.2 }) + Z.drop(110, 640, 30, "#b3262d", 2) + lab(110, 620, 110, 520, "دم: 7.4", "#b3262d") + chip(330, 640, "أقل إستروجين", CL.MUTE) + chip(520, 700, "التهاب", "#5f644a"));
// 15 the myth: not dirt; the shield working
panel("مش قلة نضافة. لأ… الدرع شغال", woman({ x: 360, arms: [{ rel: [-30, 120], hand: "relaxed" }, { to: [480, 260], hand: "thumb", bend: 1 }], face: { mouth: "smile", brows: "raised" } }) + chip(140, 150, "قلة نضافة", "#6d6a64") + xmark(140, 150, 70) + chip(140, 330, "الدرع شغال", CL.OLIVE) + vmark(140, 420, 50));
// 16 the odd fact: almost the only mammal; most animals near 7
panel("معظم الحيوانات قريبة من سبعة", Z.dog(200, 520, .95) + chip(180, 330, "pH ≈ 7", CL.BLUE) + PERSON.front({ x: 500, y: 520, s: 1.05, outfit: W0, face: { mouth: "smile" } }).svg + chip(500, 190, "pH ≈ 4", CL.ORANGE));
