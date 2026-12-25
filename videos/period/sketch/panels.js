// «أيام الدورة»: the drawings for the user to approve before the render, one panel per key moment of the script (caption = its line)
var Q = { RED: "#c22521", TEAL: "#4f8a7a", BLUE: "#4a6f8a", OR: "#bd552f", GOLD: "#a8740f", PUR: "#7a3f96", BR: "#7a5233", INK: "#2a2016", PINK: "#b25a5f" }, T0 = window.__t, AN = /anim=1/.test(location.search);
var L_ = PR.lerp, S_ = PR.sm; function tm(name, hold) { return AN ? T0 % (MOCAP.clip(name).dur + .3) : hold; } function ph(hold, d, rest) { return AN ? S_(rest || .4, (rest || .4) + d, T0) : hold; }
function mols(kind, n, x0, y0, x1, y1, s, sd, cols) { var o = "", c = cols || 1, r = Math.ceil(n / c); for (var i = 0; i < n; i++) { var x = c > 1 ? x0 + ((i % c + .5) / c + (KH.rnd(i * 3.7 + sd) - .5) * .12) * (x1 - x0) : x0 + KH.rnd(i * 3.7 + sd) * (x1 - x0), y = y0 + ((Math.floor(i / c) + .5) / r + (i % c % 2) * .08) * (y1 - y0); o += PR.mol(x + Math.sin(T0 * 1.1 + i * 2) * 9, y + Math.cos(T0 * 1.3 + i) * 8, s * (.85 + KH.rnd(i) * .3), kind, i * 47 + T0 * 9); } return o; }
function arrow(a, b, col, w, bend) { var mx = (a[0] + b[0]) / 2 + (bend || 0), my = (a[1] + b[1]) / 2 - Math.abs(bend || 0) * .4, an = Math.atan2(b[1] - my, b[0] - mx) * 57.3; w = w || 9; return '<path d="M' + a[0] + ' ' + a[1] + 'Q' + mx + ' ' + my + ' ' + b[0] + ' ' + b[1] + '" stroke="#2a2016" stroke-width="' + (w + 4) + '" fill="none" stroke-linecap="round"/><path d="M' + a[0] + ' ' + a[1] + 'Q' + mx + ' ' + my + ' ' + b[0] + ' ' + b[1] + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"/><path d="M-4 ' + (-w * 1.7) + 'L' + (w * 2.4) + ' 0L-4 ' + (w * 1.7) + 'Z" fill="' + col + '" stroke="#2a2016" stroke-width="2" transform="translate(' + b[0] + ' ' + b[1] + ') rotate(' + an + ')"/>'; }
var PAIN = { eyes: .12, brows: "worried", mouth: "frown", look: [0, .6] }, SOFT = { eyes: .5, brows: "neutral", mouth: "smile", look: [0, .3] };

// 1 the hook: she folds over, and the lens opens onto the wound inside
panel("هي ليه الدورة بتوجع كده كل شهر؟", (function () { var t = tm("crampFold", 4.1), k = .55 + .45 * Math.sin(T0 * 5), w = PR.woman("crampFold", t, { x: 212, y: 560, s: 2.6, fine: true, face: PAIN }), hp = w.pose; return w.svg + PR.sweat(w.joints.head, 2.6) + PR.throb(212, hp.y - 42, 62) + PR.lens({ x: 438, y: 566, r: 196, fx: 212, fy: hp.y - 42, fr: 20, bg: "#f3d6c4" }, PR.womb({ x: 438, y: 574, s: .84, lin: 20, raw: 1, sq: .5 + .5 * Math.sin(T0 * 1.6), wave: (T0 * .4) % 1.4 - .2 }) + '<circle cx="438" cy="530" r="110" fill="url(#prGlow)" opacity="' + (.45 * k).toFixed(2) + '"/>'); })());
// 2 the wound itself
panel("جسمك بيفتح جرح جواه، وينزف كام يوم…", PR.wound({ x: 320, y: 330 }));
// 3 closed again, no scar
panel("وبعدها يقفله من غير ولا ندبة", PR.wound({ x: 320, y: 330, open: ph(0, 1.6), heal: 1 }) + chip(320, 700, "ولا ندبة!", Q.TEAL));
// 4 where: in the pelvis
panel("طب الجرح ده بيحصل فين؟", PR.bones({ x: 320, y: 412, s: 1.03 }) + PR.womb({ x: 320, y: 424, s: .56, lin: 20 }) + lab(334, 380, 520, 90, "الرحم", Q.RED) + lab(110, 280, 110, 90, "الحوض", Q.BR));
// 5 the womb cut open, beside a fist
panel("عضلة مجوّفة قد قبضة إيدك", PR.womb({ x: 320, y: 270, s: .8, lin: 20 }) + PR.fist({ x: 320, y: 610, s: .82 }) + lab(394, 210, 520, 60, "عضلة", Q.PINK) + lab(268, 236, 110, 60, "بطانة", Q.RED) + chip(500, 640, "نفس الحجم", Q.BR));
// 6 the lining grows
panel("من كام مللي لحد سنتي ونص", PR.block({ x: 172, y: 520, s: .56, W: 480, th: 0 }) + PR.block({ x: 458, y: 520, s: .56, W: 480, th: ph(1, 2.4) }) + arrow([130, 380], [330, 300], Q.TEAL, 9, 10) + chip(172, 700, "أول الشهر", Q.BR) + chip(458, 700, "قبل الدورة", Q.RED) + lab(476, 400, 470, 210, "عروق دم", Q.RED));
// 7 the soil and the seed
panel("زي أرض بتتجهّز لبذرة", PR.soil({ x: 320, y: 520, seed: ph(1, .8), grow: ph(.9, 2, 1.2), rain: 1 }));
// 8 the same block, the fertilised egg
panel("والبذرة هي البويضة المتلقّحة", PR.block({ x: 320, y: 500, th: 1, pro: .5 }) + PR.egg(300, 168 + Math.sin(T0 * 1.4) * 8, 1.7) + lab(330, 150, 500, 70, "البويضة", Q.BR));
// 9 the hormone and where it comes from
panel("هرمون اسمه بروجسترون", PR.ovaryCut({ x: 320, y: 270, s: 1.22, k: 1 }) + mols("prog", 6, 40, 480, 600, 750, 1.05, 3, 3) + lab(300, 190, 130, 60, "الجسم الأصفر", Q.GOLD) + chip(480, 60, "المبيض", Q.BR));
// 10 no seed: the soil stays empty, the yellow body shrinks
panel("طب ولو البذرة ماجتش؟", PR.soil({ x: 320, y: 590, s: .78, dry: ph(1, 1) }) + PR.ovaryCut({ x: 200, y: 190, s: .78, k: ph(0, 1.6) }) + PR.mol(430, 130, 1.1, "prog", 20) + PR.mol(520, 210, .8, "prog", 80) + arrow([590, 90], [590, 250], Q.GOLD, 12) + chip(440, 310, "الهرمون بينزل", Q.GOLD));
// 11 the arteries clamp
panel("الشرايين تنقبض وتقطع عنها الدم", PR.block({ x: 320, y: 610, s: .74, th: 1, pinch: ph(1, 1.6), pale: ph(.9, 2) }) + PR.vessel({ x: 170, y: 160, s: .92, k: 0 }) + PR.vessel({ x: 470, y: 160, s: .92, k: ph(1, 1.6) }) + arrow([285, 160], [350, 160], Q.RED, 9) + lab(470, 160, 480, 330, "مقفول", Q.RED));
// 12 it falls, piece by piece
panel("فالطبقة اللي فوق تموت وتقع", PR.block({ x: 320, y: 400, s: 1.05, th: 1, pinch: 1, pale: 1, shed: ph(.55, 3.4), fall: 420 }));
// 13 that is the period
panel("وهي دي الدورة", PR.womb({ x: 320, y: 270, s: .92, lin: 7, raw: 1, sq: .4, wave: (T0 * .4) % 1.4 }) + PR.calendar({ x: 320, y: 620, s: .72, red: ph(5, 2.5) }));
// 14 the link line
panel("دوسي على اللينك اللي في البايو", LINKHOOK.frame(PR.womb({ x: 320, y: 393, s: .9, lin: 20 }), AN ? T0 : 2, { phase: "in" }));
// 15 where does the pain come from: on the sofa
panel("طب والوجع ده جاي منين؟", (function () { var t = tm("crampSofa", 5), s = 2.1, sy = 520; return PR.sofa({ x: 320, y: sy, s: 1.12, w: 500, pillow: true }) + PR.woman("crampSofa", t, { x: 296, y: sy - 38, s: s, fine: true, legs: "sit", face: PAIN }).svg + PR.throb(296, sy - 86, 50); })());
// 16 prostaglandin makes the womb wring itself
panel("بروستاجلاندين بتخلّي العضلة تعصر نفسها", PR.womb({ x: 320, y: 400, s: 1.05, lin: 12, sq: .5 + .5 * Math.sin(T0 * 2), wave: (T0 * .55) % 1.4 - .1, adn: false }) + mols("pg", 5, 60, 120, 140, 720, .95, 5) + mols("pg", 5, 520, 120, 590, 720, .95, 9) + [[150, 260, 205, 280], [490, 260, 435, 280], [170, 430, 225, 420], [470, 430, 415, 420]].map(function (a) { return arrow([a[0], a[1]], [a[2], a[3]], Q.RED, 9); }).join("") + chip(320, 60, "بروستاجلاندين", Q.PUR));
// 17 the wet towel
panel("زي ما بتعصري فوطة مبلولة", PR.wring({ x: 330, y: 330, s: .56, k: AN ? S_(.6, 3.4, T0) : 1 }));
// 18 the squeezed vessel
panel("لما تعصر جامد، الدم يقل عنها", PR.fibres({ x: 320, y: 390, s: 1.12, k: AN ? .5 - .5 * Math.cos(Math.min(T0, 2.6) * 1.2) : 1 }) + lab(372, 376, 470, 90, "شريان مخنوق", Q.RED));
// 19 it spreads
panel("يسمّع في ضهرك وفخادك، وبطنك تمشي", (function () { var t = tm("backPain", 3), w = PR.woman("backPain", t, { x: 225, y: 440, s: 1.75, fine: true, face: PAIN, pose: function (p) { p.arms[1].behind = true; p.arms[1].rel = [p.arms[1].rel[0] - 22, p.arms[1].rel[1] + 6]; } }); return w.svg + PR.throb(225, 400, 40) + PR.throb(262, 380, 30) + PR.throb(186, 580, 34) + PR.throb(266, 580, 34) + '<circle cx="486" cy="520" r="122" fill="#f6e2d2" stroke="#2a2016" stroke-width="4"/>' + PR.bowel({ x: 484, y: 520, s: .82, k: 1 }) + chip(486, 670, "الأمعاء كمان", Q.OR); })());
// 20 warmth
panel("الدفا على بطنك", (function () { var t = tm("holdBottle", 2.6), s = 2.35, y = 640, w = PR.woman("holdBottle", t, { x: 320, y: y, s: s, fit: "h", fine: true, face: SOFT, nod: .15 }), wr = w.joints.wr, b = [(wr[0][0] + wr[1][0]) / 2, (wr[0][1] + wr[1][1]) / 2]; return w.svg + PR.hotBottle({ x: 320, y: b[1] - 14, s: .7, heat: 1 }) + PR.hold(w, b[1] + 16); })());
// 21 ibuprofen
panel("والإيبوبروفين بيقلّل المادة دي", PR.blister({ x: 320, y: 150, s: 1.15, open: 1 }) + PR.pill(320, 330, 1.7) + '<path d="M320 400V760" stroke="#2a2016" stroke-width="2" stroke-dasharray="7 7"/>' + mols("pg", 10, 24, 400, 306, 720, .78, 2, 2) + mols("pg", 2, 400, 440, 560, 680, .85, 6) + chip(170, 740, "قبل", Q.PUR) + chip(480, 740, "بعد", Q.TEAL));
// 22 the wrong idea, and how much it really is
panel("دم فاسد؟ لأ… تلات معالق كبار", PR.jar({ x: 320, y: 200, s: 1.25 }) + PR.cross(320, 210, 1.35) + [0, 1, 2].map(function (i) { return PR.spoon({ x: 210, y: 470 + i * 100, s: 1.1, fill: AN ? S_(.5 + i * .6, 1 + i * .6, T0) : 1 }); }).join(""));
// 23 the month in one wheel
panel("تتبني… تقع… وتتبني من جديد", PR.wheel({ x: 320, y: 393, r: 215, k: AN ? T0 / 3 : 1 }, [function (x, y) { return PR.block({ x: x, y: y + 30, s: .34, th: 0 }); }, function (x, y) { return PR.block({ x: x - 26, y: y + 62, s: .34, th: 1 }); }, function (x, y) { return PR.mol(x, y - 6, 1.35, "prog", 0) + arrow([x + 88, y - 40], [x + 88, y + 36], Q.GOLD, 9); }, function (x, y) { return PR.block({ x: x + 26, y: y + 40, s: .34, th: 1, shed: .42, pinch: 1, pale: 1, fall: 240 }); }]) + chip(320, 372, "٢٨ يوم", Q.INK) + chip(320, 420, "تقريبًا", Q.BR));
// 24 when it is not normal
panel("فوطة كل ساعة أو ساعتين؟ مش عادي", PR.pad({ x: 320, y: 190, s: 1.12, wet: 1 }) + PR.clock({ x: 190, y: 500, s: 1.35, h: AN ? 12 + T0 * .5 : 1, arc: [0, 2] }) + (function () { return PERSON.front({ x: 460, y: 640, s: 1.55, outfit: "doctorHijab", breath: .5 + .5 * Math.sin(T0 * 2), face: { eyes: .9, brows: "neutral", mouth: "smile", look: [-.6, 0] }, arms: [{}, {}] }).svg; })() + chip(190, 690, "اكشفي", Q.RED));
// 25 the closing fact
panel("٩٨٪ من الثدييات مابتجيلهاش الدورة", PR.horse({ x: 190, y: 210, s: .33 }) + PR.cat({ x: 480, y: 120, s: .54 }) + PR.cow({ x: 455, y: 340, s: .35 }) + chip(150, 418, "مفيش دورة", Q.TEAL) + '<path d="M30 462H610" stroke="#2a2016" stroke-width="2" stroke-dasharray="9 8"/>' + PR.woman("rubBelly", 0, { x: 120, y: 660, s: .92, fit: "a", fine: true, face: { eyes: 1, brows: "neutral", mouth: "smile" } }).svg + PR.monkey({ x: 318, y: 640, s: .56 }) + PR.bat({ x: 510, y: 630, s: .62 }) + chip(505, 492, "عندهم دورة", Q.RED));
