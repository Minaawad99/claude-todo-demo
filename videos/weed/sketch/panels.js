// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
function HD(o) { return PERSON.front(o).joints.head; }
var P = PERSON, O = Z.C.ORANGE, OL = Z.C.OLIVE, BL = Z.C.BLUE;
var YOUNG = { base: "casual", colors: { shirt: "#5f7d8c", shirtD: "#46606d", pants: "#3e4a5a", pantsD: "#2c3542" } };
// 1 hook: a young man offered «مرة واحدة بس», and the months going by
var hk = P.front({ x: 230, y: 470, s: 1.35, legs: "stand", outfit: YOUNG, head: { turn: .3, tilt: 4 }, face: { look: [.6, 0], brows: "raised", mouth: "neutral" },
  arms: [{ rel: [-10, 100], hand: "relaxed" }, { to: [330, 330], bend: 1, hand: "relaxed" }] });
panel("يجرّب «مرة واحدة بس»…", hk.svg + Z.line([[330, 318], [376, 300]], "#f4efe3", 8) + Z.line([[372, 302], [384, 297]], O, 8) +
  [0, 1, 2].map(function (i) { return '<path d="M' + (386 + i * 6) + ' ' + (292 - i * 30) + ' q14 -14 0 -28 q-14 -14 0 -28" fill="none" stroke="#8d969d" stroke-width="3" opacity="' + (.6 - i * .15) + '"/>'; }).join("") +
  Z.calendar(520, 150, .75, 3) + chip(500, 640, "مرة واحدة بس؟", O));
// 2 hashish, bango, the plant: banned
panel("الحشيش والبانجو… من نبات القنّب", Z.leaf(320, 330, .95, 0) + Z.hashish(60, 600, .85) + Z.bango(480, 620, .9) + lab(320, 130, 480, 70, "القنّب", OL) + lab(170, 610, 120, 720, "حشيش", "#6b4a33") + lab(470, 600, 520, 720, "بانجو", OL) + Z.stamp(470, 470, .7, "ممنوع"));
// 3 the brain cut open: mood, memory, fear
panel("بيظبط المزاج والذاكرة والخوف", Z.place(10, 70, 1, Z.brain({ hi: "fear" })) + lab(10 + 360, 70 + 384, 120, 640, "الذاكرة", BL) + lab(435, 456, 560, 640, "الخوف", O) + lab(330, 260, 470, 110, "المزاج", OL) + Z.thc(60, 720, .55));
// 4 the synapse: the brain's own key in the lock
panel("مفتاح صغير بيفتح أقفال على الأعصاب", Z.place(20, 40, 1, Z.synapse({ mode: "natural" })) + lab(20 + 300, 40 + 386, 520, 360, "القفل", BL) + lab(20 + 213, 40 + 470, 110, 560, "المفتاح", OL) + lab(190, 290, 110, 140, "العصب", "#a44c40"));
// 5 THC: the fake key, stuck in the locks
panel("نسخة مضروبة… بتفضل في القفل", Z.place(20, 40, 1, Z.synapse({ mode: "thc", k: 1 })) + lab(20 + 385, 40 + 432, 520, 600, "تي إتش سي", O) + Z.thc(380, 180, .6));
// 6 the door: a copy of your apartment key
panel("زي حد معاه نسخة من مفتاح شقتك", Z.place(0, 0, 1, Z.door(300, 420, .95, { key: "copy", open: .25 })) + lab(400, 478, 520, 640, "نسخة مضروبة", O));
// 7 anxiety: eyes everywhere
var axo = { x: 320, y: 560, s: 1.3, legs: "stand", outfit: YOUNG, head: { turn: -.2, tilt: -6 }, face: { eyes: 1.25, look: [-.8, -.1], brows: "worried", mouth: "o" } }, ah = HD(axo);
axo.arms = [{ to: [ah[0] - 58, ah[1] + 14], bend: -1, hand: "open" }, { to: [ah[0] + 58, ah[1] + 14], bend: 1, hand: "open" }]; var ax = P.front(axo);
panel("قلق ورعب… كل الناس بتراقبه", '<rect width="640" height="786" fill="#2a2016" opacity=".18"/>' + [[90, 120, [.8, .3]], [540, 110, [-.8, .3]], [80, 420, [.9, -.2]], [560, 430, [-.9, -.2]], [320, 70, [0, .8]]].map(function (e) { return Z.eye(e[0], e[1], .9, e[2]); }).join("") + ax.svg);
// 8 tolerance: locks pulled in
panel("المخ… يقفل جزء من الأقفال", Z.place(20, 40, 1, Z.synapse({ mode: "thc", k: 1, off: 3 })) + lab(20 + 130, 40 + 250, 120, 120, "أقفال اتقفلت", "#6d6a64") + chip(470, 720, "يحتاج أكتر", O));
// 9 the railway: after a month he doesn't hear the train
var sl = P.side({ x: 330, y: 318, s: .55, rot: -90, outfit: { base: "home" }, face: { eyes: 0 } });
panel("بعد شهر مابقاش يسمع القطر", '<rect x="30" y="80" width="580" height="330" fill="#f3ead6" stroke="' + Z.C.INK + '" stroke-width="3"/>' + '<rect x="380" y="130" width="160" height="120" fill="#cfe2ea" stroke="' + Z.C.INK + '" stroke-width="3"/>' +
  Z.solidP([[60, 330], [420, 330], [420, 372], [60, 372]], "#b98a5a", 2) + Z.solidP([[60, 310], [420, 310], [420, 334], [60, 334]], "#e9e2d2", 2) + Z.solid([[62, 292], [128, 290], [132, 312], [64, 314]], "#f7f3ec", 2) + sl.svg + Z.rails(-20, 700, 640) + Z.train(-40, 630, .95) + chip(320, 740, "اتعوّد", OL));
// 10 trying to stop: irritable, no appetite, no sleep
var wdo = { x: 260, y: 560, s: .95, legs: "sit", outfit: YOUNG, face: { brows: "angry", mouth: "frown", tired: true }, head: { tilt: 5 } }, wh = HD(wdo);
wdo.arms = [{ to: [wh[0] - 6, wh[1] - 26], bend: -1, hand: "flat" }, { to: [330, 470], bend: 1, hand: "fist" }]; var wd = P.front(wdo);
panel("عصبية، ومالوش نفس للأكل، ومش عارف ينام", P.sofaFront(260, 640, 330, .95) + wd.svg + Z.clock(510, 150, 70, 3, 10) + Z.solidP([[420, 560], [600, 560], [600, 580], [420, 580]], "#8a5c34", 2) + '<ellipse cx="510" cy="550" rx="70" ry="16" fill="#f7f3ec" stroke="' + Z.C.INK + '" stroke-width="2.4"/><ellipse cx="510" cy="546" rx="40" ry="8" fill="#d9a27c" stroke="' + Z.C.INK + '" stroke-width="1.5"/>' + Z.cross(510, 520, 22, 7));
// 11 three in ten
var ten = ""; for (var i = 0; i < 10; i++) { var on = i < 3, px = 80 + (i % 5) * 120, py = 300 + Math.floor(i / 5) * 290;
  ten += P.front({ x: px, y: py, s: .55, legs: "stand", outfit: { base: "casual", colors: on ? { shirt: O, shirtD: "#8e3a1c" } : { shirt: "#cfc6b0", shirtD: "#a99f88" } }, face: { brows: on ? "worried" : "neutral", mouth: on ? "frown" : "neutral" }, head: { nod: on ? .4 : 0 } }).svg; }
panel("تلاتة من كل عشرة… بيوصلوا للإدمان", ten + '<text x="320" y="740" text-anchor="middle" style="font:800 64px \'Noto Serif\';fill:' + O + '">3 / 10</text>');
// 12 the brain keeps building until 25: the planning part thins
panel("لحد 25 سنة… الجزء بتاع التخطيط بيرِق", Z.place(30, 40, .95, Z.brain({ hi: "pfc", thin: 1 })) + lab(30 + 540 * .95, 40 + 230 * .95, 470, 660, "التفكير والتخطيط", O) + chip(140, 690, "لحد 25 سنة", OL));
// 13 psychosis ×5: the room he sees splits and doubles, hands on his head
var pso = { x: 360, y: 640, s: 1.25, legs: "stand", outfit: YOUNG, face: { eyes: 1.2, look: [.5, -.5], brows: "worried", mouth: "open" }, head: { tilt: 8 } }, ph = HD(pso);
pso.arms = [{ to: [ph[0] - 40, ph[1] - 30], bend: -1, hand: "open" }, { to: [ph[0] + 44, ph[1] - 26], bend: 1, hand: "open" }]; var ps = P.front(pso);
var room = '<rect x="60" y="70" width="170" height="130" fill="#cfe2ea" stroke="#2a2016" stroke-width="4"/><path d="M145 70 V200 M60 135 H230" stroke="#2a2016" stroke-width="3"/>' + Z.clock(470, 130, 60, 10, 10) + '<rect x="380" y="240" width="140" height="100" fill="#e8c99a" stroke="#2a2016" stroke-width="4"/>';
panel("خطر ذهان… حوالي 5 أضعاف", '<g opacity=".5" transform="translate(18 10) rotate(3)" style="mix-blend-mode:multiply">' + room.replace(/#cfe2ea/g, "#e7a3a0") + '</g>' + room +
  '<path d="M250 40 l-30 120 l40 40 l-40 150" fill="none" stroke="#2a2016" stroke-width="4"/>' + ps.svg + '<text x="130" y="560" text-anchor="middle" style="font:800 110px \'Noto Serif\';fill:' + O + '">×5</text>');
// 14 testosterone and sperm count down
panel("يقل التستوستيرون… وعدد الحيوانات المنوية", Z.testosterone(120, 230, .95) + Z.arrowDown(560, 120, 120) + chip(320, 70, "التستوستيرون", BL) + Z.scope(320, 560, 175, 7, true) + chip(320, 760, "أقل", O));
// 15 Al-Azhar: haram
panel("المخدرات حرام… الأزهر ودار الإفتاء", Z.azhar(320, 600, .95) + chip(320, 720, "حرام", "#b8322a"));
// 16 the law: prison and fine
panel("القانون بيعاقب… بالسجن والغرامة", Z.bars(0, 0, 640, 786, 6) + Z.gavel(320, 560, 1.15, .2) + Z.cuffs(320, 330, 1.2));
// 17 the helpline
var PH = { x0: 170, y0: 90, x1: 470, y1: 690 }, HH = P.handHold(PH, 1.1, { sleeve: "#5f7d8c" });
panel("الخط الساخن 16023… ببلاش وفي سرية", HH.back + Z.phoneCall(320, 390, 1.0, { ring: 1 }) + HH.front);
