// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
function man(o) { return PERSON.front(o).svg; }
function eyeBox(x, y, w, h, eo, cap, col) { return iconBox(x, y, w, h, Z.eyeFront(w / 2, h * .42, w / 380, eo)) + (cap ? chip(x + w / 2, y + h - 26, cap, col) : ""); }
var EYE = { curl: .55, look: [0, .05] };
function E(o) { return Object.assign({}, EYE, o); }

// 1 hook: a friend points at him: «مالك؟ شكلك تعبان»; he slept eight hours and looks puzzled
var A = { x: 210, y: 560, s: 1.05, outfit: "home", face: { eyes: .8, tired: true, brows: "worried", mouth: "neutral" }, head: { tilt: -4 }, arms: [{ rel: [-12, 128], hand: "relaxed" }, { rel: [12, 128], hand: "relaxed" }] };
var B = { x: 470, y: 560, s: 1.05, outfit: "casual", face: { eyes: 1.1, brows: "raised", mouth: "open", look: [-.6, 0] }, head: { turn: -.4 }, arms: [{ to: [292, 372], hand: "point", straight: true }, { rel: [12, 128], hand: "relaxed" }] };
panel("حد بصلك وقال: مالك؟ شكلك تعبان", man(A) + man(B) + chip(470, 250, "مالك؟ شكلك تعبان", C.ORANGE) + chip(190, 250, "نايم ٨ ساعات", C.BLUE));
// 2 the mirror: the eye with the dark circle
panel("تلاقي السواد لسه تحت عينك", Z.eyeFront(320, 330, 1.45, E({ circle: 1, kind: "blood" })) + lab(300, 470, 320, 650, "الهالة", "#5d3a66"));
// 3 «ده دمك، باين من ورا جلدك»: the skin opens a little
panel("ده دمك، باين من ورا جلدك", Z.eyeFront(320, 330, 1.45, E({ circle: .7, kind: "blood", cut: .55, layer: "veins" })) + lab(320, 455, 440, 640, "دم", "#5b4a8c"));
// 4 the thinnest skin: under-eye block vs cheek block
panel("أرفع جلد في جسمك: حوالي نص مللي", Z.skinBlock(60, 150, .82, { thin: true }) + Z.bracket(318, 150, 196, "٠٫٥ مم", C.ORANGE) + chip(180, 70, "تحت العين", "#5d3a66") +
  Z.skinBlock(60, 430, .82, { thin: false }) + Z.bracket(318, 430, 598, "~٢ مم", C.OLIVE) + chip(180, 352, "الخد", C.OLIVE) +
  lab(120, 470, 110, 740, "جلد", "#bd552f") + lab(200, 566, 230, 740, "دهن", "#9a7a2a") + lab(270, 576, 350, 740, "عرق", "#5b4a8c") + lab(90, 612, 470, 740, "عضلة", "#a44c40"));
// 5 blanket vs tissue (and the blue pen under each)
panel("جلد خدك بطانية… وجلد عينك منديل", Z.cover(320, 220, .95, { kind: "blanket" }) + chip(320, 60, "بطانية", C.BLUE) + Z.cover(320, 560, .95, { kind: "tissue" }) + chip(320, 410, "منديل", C.ORANGE));
// 6 the vein web under the skin
panel("شبكة عروق صغيرة", Z.eyeFront(320, 300, 1.45, E({ circle: .5, kind: "blood", cut: 1, layer: "veins" })) + lab(280, 410, 150, 640, "عروق", "#5b4a8c"));
// 7 the blood gave up some oxygen: bright vs dark, O2 leaving
panel("ساب جزء من الأكسجين… فلونه أغمق", Z.bloodZoom(320, 210, .95, { ox: 1 }) + chip(320, 60, "دم فيه أكسجين", "#c0392b") + Z.bloodZoom(320, 560, .95, { ox: 0, release: 1 }) + chip(320, 400, "راجع: لونه أغمق", "#5b4a8c"));
// 8 the link hook, over the vein web
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(Z.eyeFront(320, 300, 1.45, E({ circle: .5, kind: "blood", cut: 1 })), 2.0, { phase: "in", w: 640, h: 786 }));
// 9 under the veins: the muscle
panel("تحت العروق فيه عضلة دايرية", Z.eyeFront(320, 300, 1.45, E({ circle: .5, kind: "blood", cut: 1, layer: "both" })) + lab(400, 460, 500, 650, "عضلة", "#a44c40") + lab(240, 395, 120, 620, "عروق", "#5b4a8c"));
// 10 the whole ring that closes the eye on each blink
panel("هي اللي بتقفل عينك كل ما ترمش", Z.eyeFront(320, 340, 1.0, E({ blink: .85 })) + Z.muscleRing(320, 340, 1.0, { k: .9, squeeze: 1 }) + lab(560, 250, 520, 90, "العضلة الدايرية", "#a44c40"));
// 11 why only some people: four eyes
panel("ليه بتبان عند ناس وناس لأ؟", eyeBox(14, 14, 300, 370, E({}), "عادي", "#6d6a64") + eyeBox(326, 14, 300, 370, E({ circle: 1, kind: "blood" }), "جلد أرفع", "#5d3a66") +
  eyeBox(14, 398, 300, 370, E({ circle: 1, kind: "hollow" }), "دهن أقل", "#5a4a48") + eyeBox(326, 398, 300, 370, E({ circle: 1, kind: "pig", tone: "#a8714c" }), "صبغة زيادة", "#6e4228"));
// 12 staying up: a paler face, wider veins
panel("السهر بيزوّد اللي موجود", Z.eyeFront(320, 330, 1.45, E({ circle: 1, kind: "blood", tone: "#f3e6de", curl: .4 })) + chip(130, 80, "٣ الفجر", "#2a2016") + chip(500, 80, "وش باهت", "#6d6a64"));
// 13 what helps: cold compress, peach concealer, the colour wheel
panel("كمادة باردة… وكونسيلر خوخي", Z.coldPack(320, 230, .95) + Z.concealer(160, 560, .8, { swipe: 1 }) + Z.wheel(470, 560, 1.0) + chip(470, 690, "الخوخي يلغي الأزرق", C.ORANGE));
// 14 the odd fact: 15,000 blinks a day
panel("حوالي ١٥ ألف رمشة في اليوم", Z.eyeFront(320, 330, 1.45, E({ blink: .45 })) + chip(320, 640, "١٥٬٠٠٠ مرة / يوم", C.ORANGE));
// 15 the punchline: «أنا بس شفاف حبتين» — the whole window open: veins and muscle under thin skin
panel("لأ، أنا بس شفاف حبتين", Z.eyeFront(320, 330, 1.45, E({ circle: .4, kind: "blood", cut: 1, layer: "both", curl: .7 })) + chip(320, 640, "شفاف حبتين", "#5d3a66"));
