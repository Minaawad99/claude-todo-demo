/* the review sheet: one panel for every picture in the script, in the script's order. The people are moved by real, measured clips (MOCAP). */
var C2 = { RED: "#a81f2b", GREEN: "#4f8a3a", TEAL: "#3f7a6d", PINK: "#b25a5f", BROWN: "#7a5233", GREY: "#6d6a64", BLUE: "#4a6f8a", ORANGE: "#bd552f", VIOLET: "#7a3f8c" };
var DOC = { base: "doctorHijab", steth: true },
    GIRL = { base: "womanHijab", colors: { shirt: "#7f9f8f", shirtD: "#5f7f70", hijab: "#e8d5c0", hijabD: "#c2a88c", hijabL: "#fbf0e2" } },
    RIDER = { base: "womanHijab", hat: "helmet", colors: { shirt: "#d98a5a", shirtD: "#b3683c", hijab: "#5f8a96", hijabD: "#466c77", hijabL: "#93b8c2" } },
    GYM = { base: "womanHijab", colors: { shirt: "#7a4f96", shirtD: "#5c3874", pants: "#7a4f96", pantsD: "#5c3874", hijab: "#7a4f96", hijabD: "#5c3874", hijabL: "#a582bd", shoes: "#f2eadb" } },
    MUM = { base: "womanHijab", colors: { shirt: "#8a5a6d", shirtD: "#6a4052", hijab: "#6d5f7f", hijabD: "#50445f", hijabL: "#9a8db0", pants: "#4a4048", pantsD: "#352d34" } };
function pose(clip, t, hands, fr) { var m = MOCAP.pose(clip, t, hands); if (fr) m.arms.forEach(function (a, i) { if (fr[i]) a.front = true; }); return m; }
function act(clip, t, x, y, s, outfit, face, hands, more, fr) { var m = pose(clip, t, hands, fr); return PERSON.front(Object.assign({ x: x, y: y, s: s, outfit: outfit, breath: .5, lean: m.lean, head: m.head, arms: m.arms, face: face }, more || {})); }
function floor(y, w) { return '<ellipse cx="320" cy="' + (y + 4) + '" rx="' + (w || 250) + '" ry="13" fill="#3a2a1c" opacity=".28" filter="url(#hyb4)"/>'; }
function onFloor(o, y) { return PERSON.frontHipY(o, y); }
function cutAt(x, y, s, o) { return Z.place(x, y, s, Z.sideCut(o)); }
function Pc(x, y, s, p) { return [x + p[0] * s, y + p[1] * s]; }
function ring(x, y, s, o) { return Z.place(x, y, s, Z.ringModel(o)); }
function faceIn(x, y, r, s, of, fc, dy) { return Z.lens(x, y, r, PERSON.front({ x: x, y: y + (dy == null ? 178 : dy) * s, s: s, outfit: of, face: fc, breath: .4 }).svg, null, "#eee5d0"); }

// 1 — the hook
panel("الهوك: قفل وسلسلة على باب قديم", function () { return Z.place(0, -20, 1.5275, Z.lockDoor({})); });
// 2 — if it were shut, where does the month's blood go?
panel("لو مقفول… دم الدورة بينزل منين؟", function () { var X = -157, Y = -22, s = 1.15, m = Pc(X, Y, s, [445, 503]);
  return cutAt(X, Y, s, { gate: true, held: .55, blood: 1 }) + Z.lens(128, 634, 112, Z.place(128 - 445 * 3.1, 634 - 500 * 3.1, 3.1, Z.sideCut({ gate: true, held: .55, blood: 1 })), m, C2.RED) + Z.place(452, 590, .56, Z.month({ days: [3, 4, 5, 6, 7], title: "الدورة" })) + Z.quest(326, 770, 190) + lab(Pc(X, Y, s, [470, 340])[0], Pc(X, Y, s, [470, 340])[1], 120, 250, "دم متحبس؟", C2.RED); });
// 3 — open since the day she was born
panel("مفتوح… من يوم ما اتولدتي", function () { return Z.place(70, 292, .56, Z.newborn({})) + ring(176, 176, .78, { kind: "round" }) + Z.arrow([392, 120], [196, 168], -26, C2.GREEN) + chip(474, 116, "فتحة طبيعية", C2.GREEN, 25) + chip(498, 744, "أول يوم في الدنيا", C2.PINK, 22); });
// 4 — the bumper
panel("«إيه الحكاية؟ هشرحهالك في دقيقة»", function () { return Z.stopwatch(320, 444, 232, .22, txt(320, 424, "غشاء البكارة", 40) + txt(320, 478, "في دقيقة", 34, C2.ORANGE)) + chip(320, 66, "إيه الحكاية؟", "#2a2016", 38); });
// 5 — not a locked door: the door's frame
panel("مش باب مقفول… ده برواز الباب", function () { return Z.place(27, 244, .56, Z.carvedDoor({ shut: true, lock: true })) + Z.place(302, 144, .72, Z.carvedDoor({})) + Z.cross(143, 672, 36) + Z.tick(452, 672, 36) + chip(143, 200, "باب مقفول", C2.RED, 24) + chip(452, 96, "برواز الباب", C2.GREEN, 27); });
// 6 — where it is
panel("مكانها: على مدخل المهبل بالظبط", function () { var X = -157, Y = -22, s = 1.15, q = function (p) { return Pc(X, Y, s, p); }, m = q([445, 503]), L = function (p, lx, ly, t, c) { var a = q(p); return lab(a[0], a[1], lx, ly, t, c); };
  return cutAt(X, Y, s, { ring: true }) + L([448, 320], 92, 190, "الرحم", C2.PINK) + L([398, 402], 84, 330, "المثانة", C2.ORANGE) + L([365, 441], 84, 420, "عضم الحوض", C2.BROWN) + L([488, 448], 330, 742, "المهبل", C2.RED) + L([560, 420], 556, 700, "المستقيم", C2.GREY) + Z.lens(118, 620, 108, ring(118, 614, .62, { kind: "round", foot: false }), m, C2.VIOLET) + chip(118, 754, "الحلقة", C2.VIOLET, 23); });
// 7 — it stretches and comes back, like a scrunchie
panel("بتتمط وترجع… زي توكة الشعر القماش", function () { return ring(320, 170, .82, { kind: "round", pull: [1.2, .96] }) + Z.arrow([150, 176], [64, 176], 0, C2.VIOLET, 6) + Z.arrow([490, 176], [576, 176], 0, C2.VIOLET, 6) + Z.stretched(320, 560, .66, 1.42, .95); });
// 8 — a nose is not like a sister's nose
panel("زي ما مناخيرك غير مناخير أختك", function () { var A = { base: "womanHijab", colors: { hijab: "#7fa3a0", hijabD: "#5f827f", hijabL: "#aecac7" } }, B = { base: "womanHijab", colors: { hijab: "#d9a7a0", hijabD: "#b9837c", hijabL: "#f1cdc8" } }, na = { mouth: "smile", nose: { w: .86, l: .9 } }, nb = { mouth: "smile", nose: { w: 1.3, l: 1.16 }, look: [-.6, 0] };
  function N(x, of, fc, c) { return Z.lens(x, 566, 122, PERSON.front({ x: x, y: 566 + 159.5 * 9.4, s: 9.4, outfit: of, face: fc }).svg, [x, 214], c); }
  return faceIn(166, 206, 142, 4, A, na, 163) + faceIn(474, 206, 142, 4, B, nb, 163) + N(166, A, na, C2.TEAL) + N(474, B, nb, C2.PINK) + chip(166, 742, "إنتي", C2.TEAL, 27) + chip(474, 742, "أختك", C2.PINK, 27); });
// 9 — the shapes
panel("المدوّرة، والهلال، والمشرشرة", function () { return ring(170, 172, .72, { kind: "round" }) + ring(470, 172, .72, { kind: "crescent" }) + ring(320, 526, .82, { kind: "scallop" }) + chip(170, 358, "المدوّرة", C2.VIOLET, 24) + chip(470, 358, "الهلال", C2.TEAL, 24) + chip(320, 738, "المشرشرة", C2.ORANGE, 24) + Z.tick(556, 548, 40) + txt(556, 628, "كله طبيعي", 26, C2.GREEN); });
// 10 — the wedding night
panel("لازم ينزل دم ليلة الدخلة؟", function () { var s = 1.36, Y = 744, b = pose("fingerNo", 0, ["relaxed", "relaxed"]), g1 = PERSON.front({ x: 446, y: onFloor({ s: s, legs: "stand", outfit: "groom" }, Y), s: s, outfit: "groom", breath: .4, face: { look: [-.7, .1], brows: "raised" }, head: { turn: -.35 }, arms: [{ rel: [-20, 128], hand: "relaxed" }, { rel: [22, 128], hand: "relaxed" }] }).svg, b1 = PERSON.front({ x: 212, y: onFloor({ s: s * .96, legs: "stand", outfit: "bride" }, Y), s: s * .96, outfit: "bride", breath: .6, face: { look: [.7, .1], mouth: "neutral", brows: "raised" }, head: { turn: .35 }, arms: [{ rel: [18, 98], hand: "relaxed" }, { rel: [-14, 98], hand: "relaxed" }] }).svg;
  return floor(Y, 280) + g1 + b1 + Z.quest(326, 190, 230); });
// 11 — half of the women
panel("نص الستات بس", function () { var cs = [["#7fa3a0", "#5f827f", "#aecac7"], ["#d9a7a0", "#b9837c", "#f1cdc8"], ["#8a7bab", "#695b89", "#b6abd0"], ["#d8c3a5", "#b39d7f", "#efe2cc"], ["#7c93ab", "#5c738c", "#a9bccf"]], sh = ["#c98f86", "#7f9f8f", "#c9a566", "#8a5a6d", "#5f7f9a"], g = "";
  for (var i = 0; i < 10; i++) { var r = Math.floor(i / 5), c = i % 5, x = 78 + c * 121, y = r ? 762 : 396, on = r === 0, of = i % 3 === 2 ? { base: "woman", colors: { shirt: sh[i % 5] } } : { base: "womanHijab", colors: { hijab: cs[(i * 3) % 5][0], hijabD: cs[(i * 3) % 5][1], hijabL: cs[(i * 3) % 5][2], shirt: sh[(i * 2 + 1) % 5] } }, s = .56;
    g += '<ellipse cx="' + x + '" cy="' + (y + 2) + '" rx="42" ry="6" fill="#3a2a1c" opacity=".3" filter="url(#hyb2)"/>' + PERSON.front({ x: x, y: onFloor({ s: s, legs: "stand", outfit: of }, y), s: s, outfit: of, face: { mouth: i % 2 ? "smile" : "neutral" }, breath: .3 + .1 * (i % 4) }).svg + (on ? Z.drop(x, 118, 1.15) : Z.drop(x, 482, 1.15, "#d8cfbb", .75) + '<path d="M' + (x - 18) + ' 500 L' + (x + 18) + ' 466" stroke="#6d6a64" stroke-width="4" stroke-linecap="round"/>'); }
  return g + chip(320, 50, "5 من كل 10 نزل منهم دم", C2.RED, 25) + chip(320, 432, "و 5 مانزلش منهم", C2.GREY, 23); });
// 12 — after puberty it stretches more
panel("بعد البلوغ بتتمط من غير ولا شرخ", function () { return ring(190, 184, .9, { kind: "round" }) + ring(448, 512, .9, { kind: "round", stretch: .85 }) + Z.arrow([340, 238], [424, 336], -24, C2.GREEN, 9) + chip(190, 408, "وهي مرتاحة", C2.VIOLET, 24) + chip(448, 738, "وهي مشدودة", C2.GREEN, 24) + Z.tick(166, 556, 42) + txt(166, 640, "ولا شرخ", 32, C2.GREEN); });
// 13 — the blood is usually from the wall
panel("جرح صغير في جدار المهبل", function () { var X = 22, Y = 186, s = .94; return Z.place(X, Y, s, Z.wallBlock({ scratch: 1 })) + lab(X + 256 * s, Y + 118 * s, 132, 84, "جرح صغير", C2.RED) + lab(X + 470 * s, Y + 42 * s, 492, 112, "رطوبة طبيعية", C2.BLUE) + lab(X + 60 * s, Y + 320 * s, 70, 640, "عضل", C2.BROWN) + chip(556, 720, "السبب:", "#2a2016", 25) + chip(420, 720, "عنف", C2.RED, 28) + txt(338, 729, "أو", 26) + chip(250, 720, "جفاف", C2.ORANGE, 28); });
// 14 — the groom has to know it first
panel("العريس محتاج يعرفها قبل العروسة", function () { return Z.cloud(196, 176, 150, 104, [352, 330], Z.place(52, 62, .52, Z.wallBlock({ scratch: 1 }))) + act("shockChest", 7.4, 420, 752, 2.15, "groom", { brows: "raised", mouth: "o", eyes: 1.2, look: [-.6, -.5] }, ["relaxed", "open"], { head: Object.assign(pose("shockChest", 7.4).head, { nod: .22 }) }).svg + PERSON.front({ x: 136, y: 760, s: 1.72, outfit: "bride", breath: .5, face: { look: [.8, -.2], mouth: "smile" }, head: { turn: .4 }, arms: [{ rel: [18, 100], hand: "relaxed" }, { rel: [-14, 100], hand: "relaxed" }] }).svg; });
// 15 — can the doctor tell?
panel("الدكتورة تقدر تعرف بالكشف؟", function () { var m = pose("fingerNo", .4, ["fist", "relaxed"]), s = 2.45, p = PERSON.front({ x: 408, y: 800, s: s, outfit: DOC, breath: .5, face: { brows: "raised", mouth: "neutral", look: [-.8, 0] }, head: { turn: -.25 }, arms: [{ to: [176, 640], bend: -1, rot: -84, hand: "fist" }, m.arms[1]] }), w = p.joints.wr[0]; return Z.magnifier(w[0], w[1] - 268, 118, Z.quest(w[0], w[1] - 196, 230), 90) + p.svg; });
// 16 — the link in the bio
panel("سطر «اللينك اللي في البايو»", function () { return LINKHOOK.frame(ring(320, 330, 1.2, { kind: "round" }), 3.05, { phase: "in" }); });
// 17 — she cannot either
panel("الدكتورة برضه ماتقدرش", function () { return act("shrugDoc", 1.6, 286, 800, 2.4, DOC, { brows: "raised", mouth: "frown", eyes: 1 }, ["open", "open"]).svg + chip(320, 138, "ماتقدرش", C2.RED, 48); });
// 18 — a small tear heals fast, like a bite inside the cheek
panel("بيلم بسرعة… زي عضة الخد", function () { return ring(164, 160, .66, { kind: "tear" }) + ring(476, 160, .66, { kind: "heal", heal: .92 }) + Z.arrow([276, 160], [362, 160], -18, C2.GREEN, 8) + chip(164, 330, "النهارده", C2.RED, 23) + chip(476, 330, "بعد كام يوم", C2.GREEN, 23) + Z.place(104, 374, .83, Z.cheek({ heal: .1, lens: 1 })); });
// 19 — born with a cleft
panel("شق طبيعي… شكله زي الشرخ", function () { return ring(400, 184, .92, { kind: "cleft" }) + ring(400, 554, .92, { kind: "tear" }) + chip(120, 170, "مولودة بيه", C2.GREEN, 28) + chip(120, 566, "شرخ", C2.RED, 30) + Z.arrow([84, 372], [84, 222], 0, C2.ORANGE, 7) + Z.arrow([84, 372], [84, 520], 0, C2.ORANGE, 7) + chip(124, 372, "شبه بعض!", C2.ORANGE, 27); });
// 20 — the World Health Organization
panel("منظمة الصحة العالمية", function () { return Z.place(92, 118, 1.04, Z.page({ head: "منظمة الصحة العالمية", sub: "ملخص بيان مشترك · أكتوبر 2018", big: ["كشف العذرية", "مالوش أي أساس علمي"], cols: [null, C2.RED], stamp: "يتمنع", sx: 150, sy: 452 })); });
// 21 — the Egyptian fatwa house
panel("دار الإفتاء المصرية", function () { return Z.place(92, 118, 1.04, Z.page({ col: "#1f6b4a", head: "دار الإفتاء المصرية", sub: "ملخص فتوى · ديسمبر 2022", big: ["وجوده أو غيابه", "مش دليل على عفة واحدة", "الدليل: أخلاقها وسلوكها"], cols: [null, C2.RED, "#1f6b4a"], px: 31 })); });
// 22 — really shut
panel("طب ولو مقفول بجد؟", function () { return ring(320, 372, 1.5, { kind: "closed", bulge: .35 }) + chip(320, 74, "حالة نادرة", C2.VIOLET, 32) + chip(320, 744, "مفيش فتحة خالص", C2.RED, 26); });
// 23 — the blood is held back
panel("الدم بيتحبس جوه", function () { var X = -157, Y = -22, s = 1.15, q = function (p) { return Pc(X, Y, s, p); }, a = q([478, 458]), b = q([468, 345]), m = q([447, 512]); return cutAt(X, Y, s, { closed: true, held: 1, blood: 1 }) + lab(b[0], b[1], 104, 226, "الرحم اتملى", C2.PINK) + lab(a[0], a[1], 100, 460, "دم متحبس", C2.RED) + lab(m[0], m[1], 150, 640, "الحلقة مقفولة", C2.VIOLET); });
// 24 — the signs and the small operation
panel("بطنها توجعها كل شهر… وعلاجها بسيط", function () { var X = 200, Y = 786, s = 2.35; return act("bellyHand", 3.2, X, Y, s, GIRL, { brows: "worried", mouth: "frown", eyes: .6 }).svg + Z.pain(X + 8, Y - 26 * s, 1.02) + Z.place(414, 64, .66, Z.month({ title: "شهر 1", x: [3, 4, 5, 6, 7] })) + Z.place(414, 304, .66, Z.month({ title: "شهر 2", x: [3, 4, 5, 6, 7] })) + Z.scalpel(476, 632, .62, -20) + chip(508, 722, "عملية بسيطة", C2.GREEN, 25); });
// 25 — the bicycle
panel("مامتها بتمنعها من العجلة", function () { var mum = act("crossNo", 4, 128, 742, 1.72, MUM, { brows: "angry", mouth: "open", look: [.8, 0] }, ["open", "open"], null, [1, 1]).svg; return Z.bubble(60, 128, 420, 138, [176, 392]) + txt(270, 214, "لأ! بلاش عجلة", 48, C2.RED) + Z.place(222, 330, .66, Z.rider({ ang: 2.2, outfit: RIDER, face: { mouth: "smile" } })) + mum; });
// 26 — gymnastics
panel("ولا الجمباز… الرياضة مابتأذيش", function () { var m = pose("balanceBeam", 3.4, ["flat", "flat"]), s = 1.12, F = 470, o = { x: 300, s: s, outfit: GYM, breath: .5, lean: m.lean * .5, head: { tilt: m.head.tilt * .4 }, arms: m.arms, face: { mouth: "smile" }, legs: { k: [[-1, 97], [27, 93]], a: [[-3, 194], [58, 184]] } }; o.y = F - 194 * s - 16 * s; return Z.place(36, F, .89, Z.beam({})) + PERSON.front(o).svg + Z.tick(572, 214, 40) + txt(572, 292, "آمنة", 28, C2.GREEN); });
// 27 — the summary
panel("من الآخر", function () { function card(x, y, inner, t, c) { return Z.rect(x + 5, y + 7, 286, 340, "#3a2a1c", 0, 12, ' opacity=".25" filter="url(#hyb4)"') + Z.rect(x, y, 286, 340, "#fbf6e8", 2.4, 12) + inner + chip(x + 143, y + 306, t, c, t.length > 17 ? 20 : 24); } return card(26, 34, ring(169, 160, .66, { kind: "round", pull: [1.14, .94], foot: false }), "حلقة مرنة", C2.VIOLET) + card(328, 34, Z.place(384, 48, .42, Z.carvedDoor({})), "مفتوحة من الأول", C2.GREEN) + card(26, 398, ring(104, 496, .4, { kind: "round", foot: false }) + ring(234, 496, .4, { kind: "crescent", foot: false }) + ring(169, 614, .4, { kind: "scallop", foot: false }), "شكلها بيفرق", C2.ORANGE) + card(328, 398, Z.magnifier(448, 506, 66, ring(448, 502, .4, { kind: "round", foot: false }), 48) + Z.cross(552, 440, 30), "مفيش كشف يحكم عليكي", C2.RED); });
// 28 — science does not know a use for it
panel("العلم لسه مايعرفلهاش وظيفة", function () { return Z.place(40, 34, 1, Z.museum({ item: Z.place(280, 300, .66, Z.ringModel({ kind: "round" })) })); });
// 29 — the end: through the open frame, into the light
panel("النهاية: باب مفتوح ونور", function () { var o = { x: 208, y: 0, s: 1.02, outfit: GIRL, breath: .5, face: { mouth: "smile" }, legs: { k: [[-3, 96], [4, 92]], a: [[-5, 194], [6, 182]] }, arms: [{ rel: [-26, 124], hand: "relaxed" }, { rel: [24, 122], hand: "relaxed" }] }; o.y = 566 - 194 * 1.02 - 16; return Z.place(76, 52, 1.16, Z.carvedDoor({})) + Z.place(76, 52, 1.16, PERSON.front(o).svg); });
