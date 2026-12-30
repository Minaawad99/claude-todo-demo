// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var C2 = { RED: "#c3203a", GREEN: "#2f7f6e", TEAL: "#1f8f80", BROWN: "#7a5233", BLUE: "#4a6f8a", INK: "#2a2016", GOLD: "#9a7a1a" };
var GRN = "surgeon", WHT = "surgeonWhite";
var UP = [{ rel: [-58, 4], bend: -1, hand: "open", rot: -98, palm: true }, { rel: [58, 4], bend: 1, hand: "open", rot: -82, palm: true }];
var CLASP = [{ rel: [38, 88], bend: 1, hand: "relaxed", rot: 24 }, { rel: [-36, 92], bend: -1, hand: "relaxed", rot: 156 }];
function man(x, headY, s, o) { return PERSON.front(Object.assign({ x: x, y: headY + 166 * s, s: s, outfit: GRN, face: { mask: "surgical" }, breath: .4 }, o)); }
// a raised arm: the gown's cloth carries on from the shoulder into the sleeve
function capped(p, s, col) { var q = p.joints.sh[0]; return p.svg + '<ellipse cx="' + (q[0] + 5 * s) + '" cy="' + (q[1] + 2 * s) + '" rx="' + 11 * s + '" ry="' + 9 * s + '" fill="' + col + '"/>' + Z.line([[q[0] - 6 * s, q[1] - 2 * s], [q[0] + 2 * s, q[1] + 6 * s], [q[0] + 12 * s, q[1] + 9 * s]], "#c3beb0", 1.4 * s); }
function circ(id, cx, cy, r, inner, bg) { return '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (bg || "#eee5d0") + '"/><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2a2016" stroke-width="3.4"/>'; }
function word(x, y, t, size, col) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font:800 ' + size + 'px \'Noto Sans Arabic\';fill:' + col + '">' + t + '</text>'; }
function beam(x0, w0, y0, x1, w1, y1) { return Z.poly([[x0 - w0, y0], [x0 + w0, y0], [x1 + w1, y1], [x1 - w1, y1]], "url(#gsBeam)", 0, ' filter="url(#gsB4)"'); }

// 1 hook: the surgeon in the theatre, gloved hands up, the big lamp over the shoulder
panel("الجرّاحين مابيلبسوش أخضر عشان الشياكة", Z.theatre({}) + Z.lamp(520, 130, .66) + man(300, 330, 2.55, { arms: UP, face: { mask: "surgical", eyes: 1.05, brows: "neutral" } }).svg);

// 2 hook: ghosts float round the surgeon, whose eyes follow one
panel("بيلبسوه عشان مايشوفوش أشباح", Z.theatre({ mist: .1 }) + '<rect width="640" height="786" fill="#0d2a26" opacity=".42"/>' + Z.ghost(118, 230, .27, { after: 1, rot: -8 }) + Z.ghost(520, 170, .22, { after: 1, rot: 9, op: .85 }) +
  man(320, 380, 2.5, { arms: UP, outfit: WHT, face: { mask: "surgical", eyes: 1.25, brows: "worried", look: [-.9, -.3] } }).svg + Z.ghost(556, 640, .27, { after: 1, rot: 6 }) + Z.ghost(84, 665, .2, { after: 1, rot: -5, op: .8 }));

// 3 the test: the red ghost, the white dot, the countdown (as approved on the phone)
panel("ثبّت عينك على النقطة البيضا، وماتحركهاش", '<rect width="640" height="786" fill="#000"/>' + Z.ghost(320, 350, .62, { col: "#ee0000", still: 1 }) + '<circle cx="320" cy="307" r="7" fill="#fff"/>' + word(390, 700, "٣", 48, "#fff") + word(320, 700, "٢", 48, "#fff") + word(250, 700, "١", 48, "#555"));

// 4 the white screen, with what the viewer sees (only in this sheet; the video shows plain white)
panel("بص هنا بقى. شايفه؟", '<rect width="640" height="786" fill="#fff"/>' + Z.ghost(320, 350, .62, { col: "#7fe0d4", still: 1, op: .4, eye: "#fff" }) + '<circle cx="320" cy="307" r="7" fill="#000"/>' + chip(320, 700, "في الفيديو: الشاشة بيضا بس", C2.INK));

// 5 the eye does it
panel("مش موجود على الشاشة… عينك هي اللي عملته", Z.eyeFront(320, 420, 1.7, { curl: .75 }) + Z.ghost(320, 396, .075, { after: 1, still: 1, op: .95 }));

// 6 the eye cut: the retina
panel("في شبكية عينك خلايا بتلقط الألوان", Z.eyeCut(320, 330, 1.72, { light: 1 }) + lab(452, 318, 540, 110, "الشبكية", "#9a6a1a") + lab(189, 330, 100, 560, "العدسة", C2.BLUE) + lab(600, 400, 545, 560, "العصب", C2.BROWN) + chip(104, 140, "النور داخل", C2.RED));

// 7 three kinds of cone cells
panel("نوع للأحمر، ونوع للأخضر، ونوع للأزرق", Z.cone(130, 130, 1.12, "red") + Z.cone(320, 130, 1.12, "green") + Z.cone(510, 130, 1.12, "blue") + chip(130, 90, "الأحمر", C2.RED) + chip(320, 90, "الأخضر", "#2f7a38") + chip(510, 90, "الأزرق", "#2f559c") + chip(320, 742, "إشارة للمخ", C2.INK));

// 8 the red one is worn out
panel("لما خلايا الأحمر تتعب، إشارتها بتضعف", Z.cone(130, 130, 1.12, "red", { tired: 1 }) + Z.cone(320, 130, 1.12, "green") + Z.cone(510, 130, 1.12, "blue") + chip(130, 90, "تعبانة", "#8a8378") + chip(415, 90, "مرتاحة", C2.GREEN) + chip(130, 742, "إشارة ضعيفة", "#8a8378") + chip(415, 742, "إشارة قوية", C2.GREEN));

// 9 the wedding loudspeaker and the ear
panel("زي ودنك لما تخرج من فرح صوته عالي", Z.speaker(150, 270, .92, { loud: 1 }) + Z.waves(236, 290, 1, 1, 4) + circ("p9", 470, 300, 150, Z.ear(470, 300, 1.12)) + chip(470, 490, "كل حاجة بقت واطية", C2.BROWN) + chip(400, 620, "صوت عادي", "#8a8378") + Z.waves(480, 616, .1, 1, 3));

// 10 white minus red
panel("أبيض ناقص أحمر… يبقى أخضر مزرق", '<g data-flat="1"><rect x="40" y="40" width="560" height="360" rx="14" fill="#14161a" stroke="#2a2016" stroke-width="3"/><g style="mix-blend-mode:screen"><circle cx="320" cy="160" r="98" fill="#ff2828" style="mix-blend-mode:screen"/><circle cx="262" cy="262" r="98" fill="#28eb3c" style="mix-blend-mode:screen"/><circle cx="378" cy="262" r="98" fill="#284dff" style="mix-blend-mode:screen"/></g></g>' + chip(158, 90, "التلاتة = أبيض", C2.INK) +
  '<g data-flat="1"><rect x="40" y="440" width="560" height="260" rx="14" fill="#14161a" stroke="#2a2016" stroke-width="3"/><circle cx="262" cy="570" r="98" fill="#28eb3c" style="mix-blend-mode:screen"/><circle cx="378" cy="570" r="98" fill="#284dff" style="mix-blend-mode:screen"/><circle cx="320" cy="500" r="50" fill="none" stroke="#ff6a60" stroke-width="3" stroke-dasharray="8 7"/></g>' + chip(150, 476, "من غير الأحمر", C2.RED) + chip(320, 742, "أخضر مزرق", C2.TEAL));

// 11 hours of red under a strong lamp
panel("بيبص على الأحمر بالساعات، وفوقه كشاف قوي", '<rect width="640" height="786" fill="#24453d"/>' + Z.tiles(0, 0, 640, 480, 40, ["#2f5a50", "#33604f", "#2b544a"], "#22443c", 2) + (function () {
  var p = man(320, 292, 2, { split: true, arms: [{ to: [222, 590], bend: 1, hand: "relaxed", rot: 34 }, { to: [420, 590], bend: -1, hand: "relaxed", rot: 146 }], head: { nod: .55 }, face: { mask: "surgical", look: [0, 1], eyes: .72 } });
  return p.svg + '<path d="' + Z.CR([[-40, 520], [60, 492], [200, 486], [440, 486], [580, 492], [690, 520], [700, 860], [-50, 860]], true) + '" fill="#3f9a86" stroke="#2a2016" stroke-width="2.6"/>' + [[40, 500, 70, 560, 50, 640], [600, 500, 560, 580, 590, 660], [110, 495, 128, 540, 118, 590], [520, 495, 505, 540, 520, 600], [20, 700, 80, 730, 90, 780], [620, 700, 570, 730, 556, 780]].map(function (q) { return Z.line([[q[0], q[1]], [q[2], q[3]], [q[4], q[5]]], "#256b5d", 8, ' opacity=".35"') + Z.line([[q[0], q[1]], [q[2], q[3]], [q[4], q[5]]], "#256b5d", 2.2); }).join("") +
    Z.field(320, 652, .95, { nodrape: 1 }) + p.arms.join("") + Z.G("", beam(320, 150, 150, 320, 250, 700), .5); })() + Z.lampTilt(320, 92, .47));

// 12 looking up at white gowns: ghosts on everybody's clothes
panel("يرفع عينه على بدلة بيضا… يلاقي الأشباح", Z.theatre({ mist: .35 }) + man(150, 250, 1.75, { outfit: WHT, arms: CLASP }).svg + man(490, 240, 1.8, { outfit: WHT, arms: CLASP, face: { mask: "surgical", look: [-.4, 0] } }).svg + man(320, 330, 2.1, { outfit: WHT, arms: CLASP }).svg +
  Z.ghost(318, 560, .25, { col: "#54cdbb", after: 1, op: .85 }) + Z.ghost(136, 460, .18, { col: "#54cdbb", after: 1, op: .85, rot: -6 }) + Z.ghost(512, 455, .18, { col: "#54cdbb", after: 1, op: .85, rot: 7 }) + chip(320, 60, "على الأبيض: باينة", C2.RED));

// 13 the same three in green: the ghosts melt in
panel("ولو البدلة خضرا؟ الشبح بيدوب في لونها", Z.theatre({ mist: .35 }) + man(150, 250, 1.75, { arms: CLASP }).svg + man(490, 240, 1.8, { arms: CLASP, face: { mask: "surgical", look: [-.4, 0] } }).svg + man(320, 330, 2.1, { arms: CLASP }).svg +
  Z.ghost(318, 560, .25, { col: "#3f9a86", after: 1, op: .3, eye: "#358773" }) + Z.ghost(136, 460, .18, { col: "#3f9a86", after: 1, op: .28, rot: -6, eye: "#358773" }) + Z.ghost(512, 455, .18, { col: "#3f9a86", after: 1, op: .28, rot: 7, eye: "#358773" }) + chip(320, 60, "على الأخضر: مش باينة", C2.GREEN));

// 14 the eye rests on green and tells the reds apart again
panel("ويرجع يفرّق بين درجات الأحمر", circ("p14a", 320, 205, 170, Z.field(320, 205, 1.5, { bare: 1, shades: .12 }), "#a32a28") + chip(128, 56, "عين تعبانة", "#8a8378") + circ("p14b", 320, 560, 170, Z.field(320, 560, 1.5, { bare: 1, shades: 1 }), "#d99a62") + chip(532, 392, "عين مرتاحة", C2.GREEN) + Z.shades(180, 742, 286, 26, ["#5e0f12", "#8f1d1f", "#b5332f", "#d8483f", "#f07a68"]));

// 15 the old theatre, white all over
panel("زمان أوضة العمليات كانت بيضا كلها", Z.oldRoom({ tx: 470, ty: 700, glare: 1 }) + capped(man(230, 380, 2.05, { outfit: WHT, arms: [{ rel: [8, -52], bend: -1, hand: "flat", rot: -12, front: true }, { rel: [14, 122], bend: 1, hand: "relaxed" }], head: { tilt: -5 }, face: { eyes: .18, brows: "worried", mouth: "pain", moustache: true } }), 2.05, "#f6f4ee") + chip(500, 60, "النور بيزغلل", C2.RED));

// 16 Sherman paints it spinach green (seen masked: no real portrait of him to draw from)
panel("هاري شيرمان دهن الأوضة أخضر زي السبانخ", Z.oldRoom({ green: .8, noWin: 1, noLamp: 1, table: 0 }) + (function () { var p = man(250, 400, 2.05, { outfit: WHT, arms: [{ rel: [-12, 122], bend: 1, hand: "relaxed" }, { rel: [66, -62], bend: 1, hand: "fist", rot: -50 }], face: { mask: "gauze", look: [.8, -.3] } }), w = p.joints.wr ? p.joints.wr[1] : [440, 300]; return Z.brush(w[0] + 14, w[1] - 26, .62, 152, "#4f8a3a") + p.svg; })() +
  circ("p16", 520, 610, 105, Z.leaf(520, 612, .42, 14), "#f7f3e8") + chip(520, 742, "لون السبانخ", "#3f7a2f") + chip(120, 60, "سنة ١٩١٤", C2.INK));

// 17 green does not mean sterile: steam does it
panel("التعقيم بيتعمل بالبخار، مش باللون", Z.autoclave(330, 380, .86, { steam: 1 }) + chip(320, 660, "بخار سخن تحت ضغط", C2.GREEN) + chip(320, 722, "الأخضر = معقّم؟ لأ", C2.RED));

// 18 link in bio
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(Z.theatre({}) + man(320, 330, 2.4, { arms: CLASP }).svg, 2.6, { phase: "in" }));

// 19 the short of it: red tires the eye → a ghost on white → green hides it
panel("يعني من الآخر…", circ("p19a", 320, 160, 126, Z.field(320, 160, 1.12, { bare: 1 }), "#d99a62") + circ("p19b", 165, 530, 140, '<rect x="20" y="380" width="300" height="300" fill="#dfe9e4"/>' + man(165, 452, 1.3, { outfit: WHT, arms: CLASP }).svg + Z.ghost(165, 610, .12, { col: "#54cdbb", after: 1 }), "#dfe9e4") + circ("p19c", 475, 530, 140, man(475, 452, 1.3, { arms: CLASP }).svg, "#dfe9e4") +
  chip(320, 318, "الأحمر بيتعب عينك", C2.RED) + chip(165, 706, "شبح على الأبيض", C2.TEAL) + chip(475, 706, "الأخضر بيخبّيه", C2.GREEN) + Z.line([[250, 350], [214, 372], [196, 390]], C2.INK, 3) + Z.line([[390, 350], [426, 372], [444, 390]], C2.INK, 3));

// 20 before white: the dark coat with the old blood on it
panel("قبل الأبيض… بالطو غامق عليه دم قديم", Z.hall() + PERSON.front({ x: 320, y: 230 + 166 * 2.45, s: 2.45, age: "old", outfit: { base: "frock", stains: true }, face: { moustache: true, beard: true, brows: "angry", mouth: "neutral" }, arms: [{ rel: [-14, 124], bend: 1, hand: "relaxed" }, { rel: [44, 34], bend: 1, hand: "fist", rot: -70 }] }).svg);

// 21 the end card
panel("ودي كانت حكاية لبس الجرّاحين الأخضر", Z.ghost(130, 330, .26, { after: 1, rot: -7 }) + Z.ghost(520, 300, .2, { after: 1, rot: 8, op: .8 }) + man(320, 230, 1.95, { arms: [{ rel: [-14, 122], bend: 1 }, { rel: [38, -30], bend: 1, hand: "open", rot: -80, palm: true }], face: { mask: "surgical", eyes: 1 } }).svg);
