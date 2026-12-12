// ── «الحباية الزرقا بتطلّع شعر؟» — shots. Drawings in draw.js (VH.*, traced from real photos, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» move — still on a drawing, then an eased ~1.8 s fly onto the
// part being talked about. The life is inside the drawings: blood flows, the hair sways, the man breathes and blinks.
var Z = VH, ZC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var GREEN = "#4f8a7a", RED = "#a33a30";
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
// the man (shared person kit), thinning hair; breathing and a small head turn keep him alive
function manJ(o, t) { t = t || 0; o = Object.assign({ x: 320, y: 560, s: 2.15, outfit: { base: "casual", thin: .85 }, breath: .5 }, o);
  o.head = Object.assign({ tilt: 2 * Math.sin(t * .9), turn: .06 * Math.sin(t * .6) }, o.head || {}); return PERSON.front(o); }
function man(o, t) { return manJ(o, t).svg; }
function armHair(el, wr, n) { var g = ""; for (var i = 0; i < n; i++) { var k = .1 + .8 * ((i * .618) % 1), px = el[0] + (wr[0] - el[0]) * k + (((i * .37) % 1) - .5) * 22, py = el[1] + (wr[1] - el[1]) * k; g += Z.line([[px, py], [px + 4, py + 9]], "#2b1c14", 1.6, ' opacity=".85"'); } return g; }
function backHair(x, y, n) { var g = ""; for (var i = 0; i < n; i++) { var px = x + ((i * 47) % 150) - 75, py = y + ((i * 83) % 220) - 110; g += Z.line([[px, py], [px + 3, py + 8]], "#2b1c14", 1.5, ' opacity=".8"'); } return g; }
function pillHand(t, o) { return man(Object.assign({ face: { mouth: "smile", brows: "raised", look: [.5, -.2] }, arms: [{ rel: [-10, 150], hand: "relaxed" }, { to: [470, 470], bend: -1, hand: "point", rot: -80 }] }, o || {}), t) + Z.pill(528, 352 + 4 * Math.sin(t * 1.4), .62, -20, { glow: 1 }); }

// 4 · «طب الحباية دي اتعملت لإيه أصلاً؟» — the pill close, turning a little
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pill(320, 400, 3.0, -18 + 6 * Math.sin(t * .8), { glow: 1 }) + q(520, 250, at(u, .3, .3)); });
// 5 · the nineties: they tried it for chest pain — the heart
function heartS(t, w) { return Z.heart(73, 30, .72, { wide: w || 0 }); }
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + heartS(t, 0) + chip("التسعينات", 500, 720, INK, at(u, .1, .3)); }, { tr: "in" });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + heartS(t, 0) + chip("التسعينات", 500, 720, INK, 1) + chip("وجع القلب", 150, 720, ORANGE, at(u, 0, .3)); });
// 6 · widen the arteries that feed the heart: fly onto the coronary, it opens
shot(6, fly(W, [200, 470, 1.7], 1.8), function (u, d, t) { return pp() + heartS(t, 0) + label(136, 496, 250, 610, "شريان القلب", ORANGE, at(u, 1.4, .5), 15); });
shot([6, 1], still(200, 470, 1.7), function (u, d, t) { return pp() + heartS(t, at(u, .1, 1.4)) + label(136, 496, 250, 610, "شريان القلب", ORANGE, 1, 15) + chip("بيوسع", 300, 340, GREEN, at(u, .6, .3)); });
shot([6, 2], fly([200, 470, 1.7], W, 1.8), function (u, d, t) { return pp() + heartS(t, 1) + chip("الدم يعدّي أسهل", 320, 730, GREEN, at(u, .2, .3)); });
// 7 · the men in the trial noticed another effect… — a raised brow
shot(7, still(320, 330, 1.15), function (u, d, t) { return pp() + man({ face: { mouth: "flat", brows: "raised", look: [-.4, 0] }, arms: [{ rel: [-30, 150], hand: "relaxed" }, { rel: [30, 150], hand: "relaxed" }] }, t) + chip("تجربة", 130, 140, INK, at(u, .2, .3)); }, { tr: "out" });
shot([7, 1], still(320, 330, 1.15), function (u, d, t) { return pp() + man({ face: { mouth: "o", brows: "raised", look: [.3, .4] }, head: { tilt: -6 }, arms: [{ rel: [-30, 150], hand: "relaxed" }, { rel: [30, 150], hand: "relaxed" }] }, t) + chip("أثر تاني", 130, 140, ORANGE, at(u, .1, .3)) + q(520, 200, at(u, .4, .3), 110); });
shot([7, 2], still(320, 330, 1.15), function (u, d, t) { return pp() + man({ face: { mouth: "grin", brows: "raised", look: [.7, -.2] }, head: { tilt: 5 }, arms: [{ rel: [-30, 150], hand: "relaxed" }, { rel: [30, 150], hand: "relaxed" }] }, t) + chip("أثر تاني", 130, 140, ORANGE, 1); });
// 8 · «طب إيه علاقة ده بالشعر؟» — the thinning head, close
shot(8, still(320, 300, 1.5), function (u, d, t) { return pp() + man({ face: { mouth: "flat", brows: "worried", look: [0, -.6] }, arms: [{ rel: [-30, 150], hand: "relaxed" }, { rel: [30, 150], hand: "relaxed" }] }, t) + label(300, 186, 430, 190, "الشعر", ORANGE, at(u, .1, .4), 22) + q(170, 250, at(u, .4, .3), 90); }, { tr: "out" });
// 9 · every hair comes from a follicle under the skin, wrapped in a net of fine vessels
var FOL = [{ x: .2 }, { x: .52 }, { x: .84 }];
function block(o) { return Z.scalpBlock(60, 200, 470, FOL, Object.assign({ vessels: 1, flow: true }, o || {})).svg; }
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + block({ vessels: 0 }) + label(300, 210, 470, 110, "فروة الراس", OLIVE, at(u, .3, .5), 22); }, { tr: "in" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + block({ vessels: 0 }) + label(232, 520, 140, 700, "البُصيلة", ORANGE, at(u, .1, .5), 24); });
shot([9, 2], fly(W, [300, 470, 1.45], 1.8), function (u, d, t) { return pp() + block({ vessels: at(u, .2, 1.4) }) + label(232, 520, 140, 700, "البُصيلة", ORANGE, 1, 24); });
shot([9, 3], still(300, 470, 1.45), function (u, d, t) { return pp() + block() + label(232, 520, 140, 700, "البُصيلة", ORANGE, 1, 24) + label(330, 470, 470, 330, "أوعية دموية", RED, at(u, .1, .5), 22); });
// 10 · the vessels bring the follicle oxygen and food: one follicle close, blood flowing into the papilla
function fol10() { return Z.place(330, 70, 1.45, Z.follicle({ vessels: 1.3, flow: true, depth: 400, out: 40 }), 0); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + fol10() + label(330, 610, 140, 720, "الحليمة", ORANGE, at(u, .3, .5), 22) + label(388, 560, 490, 470, "شعيرات دموية", RED, at(u, .7, .5), 22); }, { tr: "in" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + fol10() + label(330, 610, 140, 720, "الحليمة", ORANGE, 1, 22) + label(388, 560, 490, 470, "شعيرات دموية", RED, 1, 22) + chip("أكسجين", 150, 300, BLUE, at(u, .1, .3)) + chip("أكل", 150, 380, GREEN, at(u, .5, .3)); });
// 11 · like the hose that waters a plant: less water, the plant wilts
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.plantHose(250, 450, 1.1); }, { tr: "out" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.plantHose(250, 450, 1.1, { dry: at(u, .1, 1.2) * .5 }) + chip("المية قلّت", 320, 120, ORANGE, at(u, 0, .3)); });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.plantHose(250, 450, 1.1, { dry: .5 + .5 * at(u, 0, 1.2) }) + chip("المية قلّت", 320, 120, ORANGE, 1) + cross(560, 170, .8, at(u, .5, .5)); });
// 12 · the link-in-bio line: the hose blurs, a phone comes up, a finger taps the link
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + Z.plantHose(250, 450, 1.1, { dry: 1 }), u, { phase: "in" }); });
// 13 · back to the hair: the phone drops away. «who said blood matters that much?»
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + Z.plantHose(250, 450, 1.1, { dry: 1 }), u, { phase: "out" }); });
shot([13, 1], still(320, 300, 1.5), function (u, d, t) { return pp() + man({ face: { mouth: "flat", brows: "raised", look: [-.4, -.4] }, arms: [{ rel: [-30, 150], hand: "relaxed" }, { rel: [30, 150], hand: "relaxed" }] }, t) + chip("الدم؟", 170, 250, RED, at(u, .1, .3)); }, { tr: "in" });
shot([13, 2], still(320, 300, 1.5), function (u, d, t) { return pp() + man({ face: { mouth: "o", brows: "raised", look: [-.4, -.4] }, arms: [{ rel: [-30, 150], hand: "relaxed" }, { rel: [30, 150], hand: "relaxed" }] }, t) + chip("الدم؟", 170, 250, RED, 1) + q(480, 260, at(u, .1, .3), 100); });
// 14 · at Harvard they added vessels round the follicles of mice
function mouseS(t, o) { return Z.mouse(30, 230, .95, Object.assign({ shaved: true, regrow: .05 }, o || {})); }
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mouseS(t) + chip("هارفارد", 150, 110, RED, at(u, .1, .3)); }, { tr: "out" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mouseS(t) + chip("هارفارد", 150, 110, RED, 1) + chip("أوعية أكتر", 470, 110, GREEN, at(u, .1, .3)); });
shot([14, 2], fly(W, [330, 380, 1.35], 1.8), function (u, d, t) { return pp() + mouseS(t) + chip("هارفارد", 150, 110, RED, 1) + chip("أوعية أكتر", 470, 110, GREEN, 1) + label(300, 340, 170, 650, "فار", INK, at(u, 1.2, .5), 22); });
// 15 · the hair came back faster, and thicker
shot(15, still(330, 380, 1.35), function (u, d, t) { return pp() + mouseS(t, { regrow: .05 + .95 * at(u, .1, 1.8), thick: true }) + chip("أسرع", 200, 610, GREEN, at(u, .4, .3)); });
shot([15, 1], still(330, 380, 1.35), function (u, d, t) { return pp() + mouseS(t, { regrow: 1, thick: true }) + chip("أسرع", 200, 610, GREEN, 1) + chip("أتخن", 440, 610, GREEN, at(u, .1, .3)) + check(320, 240, .7, at(u, .3, .5), GREEN); });
// 16 · when they blocked those vessels, the follicles shrank and bald patches stayed
var BALD = [[250, 150, 26], [340, 120, 22], [360, 180, 18]];
shot(16, fly([330, 380, 1.35], W, 1.8), function (u, d, t) { return pp() + mouseS(t, { regrow: .7 }) + chip("أوعية مقفولة", 320, 110, ORANGE, at(u, .3, .3)); }, { tr: "out" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.place(330, 90, 1.3, Z.follicle({ vessels: .2, mini: at(u, .1, 1.4), depth: 400, out: 40 }), 0) + chip("صغرت", 160, 400, ORANGE, at(u, .4, .3)); }, { tr: "in" });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1); return pp() + mouseS(t, { regrow: .7, bald: BALD.map(function (b) { return [b[0], b[1], b[2] * k]; }) }) + chip("أوعية مقفولة", 320, 110, ORANGE, 1) + label(267, 372, 150, 680, "حتت صلعة", ORANGE, at(u, .6, .5), 22); }, { tr: "out" });
// 17 · the blue pill relaxes the vessel wall: it opens and more blood goes through
function art(k) { return Z.arteryCut(-40, 400, 1.5, { open: k }).svg; }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + art(0) + Z.pill(540, 150, .7, 10 + 4 * Math.sin(t)) + label(415, 290, 220, 150, "جدار الوعاء", ORANGE, at(u, .3, .5), 22); }, { tr: "in" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + art(at(u, .1, 2.2)) + Z.pill(540, 150, .7, 10 + 4 * Math.sin(t)) + label(415, 290, 220, 150, "جدار الوعاء", ORANGE, 1, 22) + chip("بيرتخي", 480, 700, GREEN, at(u, .2, .3)); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + art(1) + Z.pill(540, 150, .7, 10 + 4 * Math.sin(t)) + chip("دم أكتر", 320, 700, RED, at(u, .1, .3)); });
// 18 · minoxidil, today's best-known lotion for baldness, began as a blood-pressure pill
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(320, 400, 1.3, "مينوكسيديل") + chip("مش أول مرة", 320, 110, INK, at(u, .1, .3)); }, { tr: "out" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(320, 400, 1.3, "مينوكسيديل") + chip("لوشن للصلع", 320, 110, GREEN, at(u, .1, .3)); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(320, 400, 1.3, "مينوكسيديل") + label(320, 420, 470, 700, "المينوكسيديل", ORANGE, at(u, .1, .5), 24); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, .9); return pp() + G('translate(' + f(-130 * k) + ' 0)', Z.bottle(320, 400, 1.3 - .3 * k, "مينوكسيديل")) + G("", Z.tablet(470, 400, 1.4) + Z.bpDial(470, 620, .6, .7), at(u, .3, .5)) + chip("حباية للضغط", 470, 110, RED, at(u, .4, .3)); });
// 19 · the patients who took it grew hair on their faces, arms and backs
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + man({ y: 600, s: 2.0, outfit: { base: "casual", thin: 0 }, face: { mouth: "flat", brows: "neutral" }, arms: [{ rel: [-40, 140], hand: "relaxed" }, { rel: [40, 140], hand: "relaxed" }] }, t) + Z.tablet(520, 620, .9); }, { tr: "out" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var g = at(u, .1, 2.4), m = manJ({ y: 600, s: 2.0, outfit: { base: "casual", thin: 0 }, face: { mouth: "o", brows: "raised", stubble: g > .3 }, arms: [{ rel: [-40, 140], hand: "relaxed" }, { rel: [40, 140], hand: "relaxed" }] }, t);
  return pp() + m.svg + armHair(m.joints.el[0], m.joints.wr[0], Math.round(34 * g)) + armHair(m.joints.el[1], m.joints.wr[1], Math.round(34 * g)) + label(m.joints.el[1][0] + 6, m.joints.el[1][1] + 40, 520, 330, "شعر في الدراع", ORANGE, at(u, 1.6, .5), 22) + Z.tablet(520, 620, .9);
});
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var m = manJ({ y: 600, s: 2.0, outfit: { base: "casual", thin: 0 }, face: { mouth: "o", brows: "raised", stubble: true }, arms: [{ rel: [-40, 140], hand: "relaxed" }, { rel: [40, 140], hand: "relaxed" }] }, t);
  return pp() + m.svg + armHair(m.joints.el[0], m.joints.wr[0], 34) + armHair(m.joints.el[1], m.joints.wr[1], 34) + chip("وش · دراع · ضهر", 320, 110, ORANGE, at(u, .1, .3)) + Z.tablet(520, 620, .9);
});
// 20 · many think the blue pill is now an approved baldness treatment. No.
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pillHand(t) + chip("ناس كتير فاكرة", 320, 110, INK, at(u, .1, .3)); }, { tr: "out" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pillHand(t) + chip("علاج معتمد للصلع؟", 320, 110, BLUE, at(u, .1, .3)); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pillHand(t, { face: { mouth: "flat", brows: "worried", look: [.5, -.2] } }) + chip("علاج معتمد للصلع؟", 320, 110, BLUE, 1) + cross(320, 112, 1.3, at(u, 0, .5)) + T("لأ", 320, 260, 110, ORANGE, 800); });
// 21 · small studies, only dozens of people — and minoxidil beat it on hair thickness
function scope(n, mk) { return Z.trichoscope(320, 380, 190, n, { mark: mk }); }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scope(22, true) + chip("دراسات صغيرة", 320, 110, ORANGE, at(u, .1, .3)); }, { tr: "in" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + scope(22, true) + chip("دراسات صغيرة", 320, 110, ORANGE, 1) + chip("عشرات بس", 320, 680, INK, at(u, .1, .3)); });
function vs(kk) { var a = Z.place(170, 380, 1, Z.pill(0, 0, .9, -15)), b = Z.bottle(470, 400, .95, "مينوكسيديل");
  var bar = function (x, h, col) { return '<rect x="' + f(x - 34) + '" y="' + f(700 - h) + '" width="68" height="' + f(h) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>'; };
  return a + b + bar(170, 70 * kk, BLUE) + bar(470, 130 * kk, GREEN) + '<path d="M90 700 H550" stroke="' + INK + '" stroke-width="2.4"/>'; }
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + vs(at(u, .2, 1.2)) + chip("تُخن الشعرة", 320, 110, INK, at(u, .1, .3)); }, { tr: "out" });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + vs(1) + chip("تُخن الشعرة", 320, 110, INK, 1) + check(470, 180, .8, at(u, .1, .5), GREEN); });
// 22 · don't crush a pill on your head, don't take it without a doctor — it drops the blood pressure
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .8); return pp() + Z.pill(320, 380, 1.6, 0, { crushed: k }) + cross(320, 380, 1.5, at(u, 1.0, .5)); }, { tr: "in" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pill(320, 380, 1.6, 0) + chip("من غير دكتور", 320, 140, RED, at(u, .1, .3)) + cross(320, 380, 1.3, at(u, .4, .5)); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bpDial(320, 400, 1.6, .75 - .55 * at(u, .1, 1.6)) + chip("الضغط بينزل", 320, 110, ORANGE, at(u, .3, .3)); }, { tr: "out" });
// 23 · what you can do today: massage the scalp every day, quit smoking — it narrows the vessels
function rub(t) { var r = 8 * Math.sin(t * 5); return man({ y: 620, s: 2.0, outfit: { base: "casual", thin: .6 }, face: { mouth: "smile", eyes: .3 }, arms: [{ to: [266 + r, 172], bend: -1, hand: "open", rot: 62 }, { to: [374 - r, 172], bend: 1, hand: "open", rot: 118 }] }, t); }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + man({ y: 620, s: 2.0, outfit: { base: "casual", thin: .6 }, face: { mouth: "smile" }, arms: [{ rel: [-40, 140], hand: "relaxed" }, { rel: [40, 140], hand: "relaxed" }] }, t) + chip("النهارده", 320, 110, GREEN, at(u, .1, .3)); }, { tr: "out" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rub(t) + chip("دلّك كل يوم", 320, 110, GREEN, at(u, .1, .3)) + check(150, 110, .5, at(u, .3, .5), GREEN); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rub(t) + chip("دلّك كل يوم", 320, 110, GREEN, 1) + Z.cigarette(470, 620, .9, -8) + cross(500, 610, .9, at(u, .3, .5)); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.6); return pp() + Z.arteryCut(-40, 400, 1.5, { open: 1 - k }).svg + Z.cigarette(520, 130, .7, -8) + chip("بتضيّق", 320, 700, ORANGE, at(u, .4, .3)); }, { tr: "in" });
// 24 · bottom line: the hair lives on blood, and blood needs open vessels
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + fol10(); }, { tr: "out" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + fol10() + chip("الشعرة عايشة على الدم", 320, 110, RED, at(u, .1, .3)); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + art(1) + chip("أوعية مفتوحة", 320, 700, GREEN, at(u, .1, .3)) + check(320, 120, .8, at(u, .3, .5), GREEN); }, { tr: "in" });
// 25 · the oddest: the vessels round a hair grow while it grows, and vanish when it rests
function pair(v1, v2, rest) { return Z.place(180, 140, 1.0, Z.follicle({ vessels: v1, flow: true, depth: 420, out: 90, seed: 2 })) + Z.place(470, 140, 1.0, Z.follicle({ rest: rest, vessels: v2, depth: 420, out: 70, seed: 3 })); }
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + pair(1.4, 1.4, false); }, { tr: "out" });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.5); return pp() + pair(.6 + .8 * k, 1.4, false) + chip("بتطول", 180, 70, GREEN, at(u, .1, .3)) + chip("أوعية أكتر", 180, 700, RED, at(u, .6, .3)); });
shot([25, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.6); return pp() + pair(1.4, 1.4 - 1.15 * k, k > .5) + chip("بتطول", 180, 70, GREEN, 1) + chip("نايمة", 470, 70, MUTE, at(u, .3, .3)) + chip("بتختفي", 470, 700, ORANGE, at(u, .9, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the man laughs, the blue pill in his hand. line 1: Egyptian doctors test it. line 2: they counted the hair: more
  var s = Z.DEFS;
  if (li === 0) s += G('translate(-6 -150) scale(.97)', man({ y: 830, s: 3.0, face: { mouth: "grin", brows: "raised", look: [.6, -.3] }, head: { tilt: -5 + 3 * Math.sin(t * 2.2) },
      arms: [{ rel: [-10, 150], hand: "relaxed" }, { to: [470, 590], bend: -1, hand: "point", rot: -80 }] }, t) + Z.pill(528, 468 + 4 * Math.sin(t * 1.6), .72, -20, { glow: 1 }));
  else if (li === 1) s += Z.bottle(170, 360, 1.0, "سيلدينافيل") + Z.trichoscope(430, 330, 140, 14) + chip("مصر", 304, 600, ORANGE, 1, 26);
  else { var g = clamp((t - LN[2].start) / 1.6); s += Z.trichoscope(304, 320, 200, Math.round(14 + 16 * g), { mark: g > .4 }) + chip("زاد", 304, 600, GREEN, g > .6 ? 1 : 0, 28); }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.pill(90, 110, .55, -20 + 12 * Math.sin(t * 2), { glow: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.place(110, 10, .42, Z.follicle({ vessels: 1.3, flow: true, depth: 400, out: 40 }), 0) + Z.pill(300, 150, .6, -20) + Z.bottle(500, 150, .55, "") +
    callout("1", 50, 60, ease(u / .3)) + callout("2", 170, 230, ease(u / .3 - .5)) + callout("3", 300, 70, ease(u / .3 - 1)) + callout("4", 560, 60, ease(u / .3 - 1.5));
};
