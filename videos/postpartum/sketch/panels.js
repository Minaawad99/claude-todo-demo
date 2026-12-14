// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var P = PERSON, O = C.ORANGE, B = C.BLUE, OL = C.OLIVE;
function mom(x, fy, s, ex) { var hy = fy - 208 * s; return P.front(Object.assign({ x: x, y: hy, s: s, outfit: { base: "woman", hair: "long", fem: true, colors: { shirt: "#b9a3cf", shirtD: "#937cae", pants: "#d98aa0", pantsD: "#b86b82" } },
  face: { eyes: .8, tired: true, mouth: "neutral", brows: "worried" }, arms: [{ rel: [10, 70], bend: 1, hand: "relaxed" }, { rel: [-10, 70], bend: -1, hand: "relaxed" }] }, ex || {})); }
// 1 hook: the pump she wore before the pregnancy
panel("الجزمة اللي كنتي بتلبسيها قبل الحمل…", Z.ruler(80, 652, 480, 24, { every: 2 }) + Z.pump(380, 420, 1.2, { size: "38", col: "url(#ppredH)" }) + Z.pump(310, 470, 1.5, { size: "38" }) + Z.chip(320, 120, "قبل الحمل: مقاس 38", OL));
// 2 hook: after the birth the foot doesn't go in
panel("بعد الولادة ممكن ماتدخلش في رجلك تاني", Z.pump(287, 600, .9, { size: "38" }) + Z.foot(300, 250, .92, { flat: 1 }) +
  Z.measure(127, 471, 455, "") + Z.measure(127, 440, 728, "") + Z.chip(545, 455, "+1 سم", O) + Z.T(300, 444, "طول الرجل", 20, C.INK, 800) + Z.T(284, 716, "طول الجزمة", 20, C.INK, 800));
// 3 hook: one of fourteen — the mother with the baby, numbered marks round her
var m3 = mom(320, 770, 1.62, { arms: [{ to: [300, 395], bend: 1, hand: "relaxed" }, { to: [372, 420], bend: -1, hand: "relaxed" }] }), ring = "";
for (var i = 0; i < 14; i++) { var a = -Math.PI / 2 + i / 14 * Math.PI * 2, rx = 320 + Math.cos(a) * 255, ry = 420 + Math.sin(a) * 330; ring += '<circle cx="' + rx.toFixed(1) + '" cy="' + ry.toFixed(1) + '" r="22" fill="' + ["#bd552f", "#4a6f8a", "#5e653a"][i % 3] + '" stroke="#2a2016" stroke-width="2"/>' + Z.T(rx, ry + 8, String(i + 1), 22, "#fff"); }
panel("دي واحدة من أربعتاشر حاجة بتتغير فيكي", m3.svg + Z.baby(336, 418, .56) + ring);
// 4 relaxin loosens the ligaments of the foot (bones + ligaments, x-ray)
panel("بيرخّي أربطة رجلك كمان", Z.foot(300, 330, 1.02, { flat: .5, bones: true, lig: 1 }) + Z.chip(470, 90, "ريلاكسين", B) + Z.lab(300, 523, 140, 690, "أربطة قوس الرجل", O) + Z.lab(205, 462, 90, 330, "كعب", OL) + Z.lab(480, 548, 520, 420, "عضم المشط", OL));
// 5 the arch drops: the wet footprint test, before and after
panel("قوس الرجل يهبط، وتطول لحد سنتي", Z.footprint(190, 380, 1.25, { flat: 0 }) + Z.footprint(450, 380, 1.32, { flat: 1 }) + Z.chip(190, 660, "قبل", OL) + Z.chip(450, 660, "بعد", O) +
  '<path d="M260 380 h80" stroke="#bd552f" stroke-width="4"/><path d="M330 370 l12 10 l-12 10" stroke="#bd552f" stroke-width="4" fill="none"/>' + Z.lab(175, 390, 90, 520, "القوس", B));
// 6 the link in bio
var PH = { x0: 173, y0: 103, x1: 467, y1: 677 }, HH = PERSON.handHold(PH, 1.1, { sleeve: "#b9a3cf" });
panel("دوسي على اللينك اللي في البايو", '<g filter="url(#lcblur)" opacity=".75">' + Z.foot(300, 330, 1.0, { flat: 1 }) + '</g><rect width="640" height="786" fill="#2a2016" opacity=".12"/>' +
  HH.back + LC.phone(320, 390, 1.15, { tap: .45 }) + HH.front + PERSON.handTap([240, 394], -2.1, .95, { sleeve: "#b9a3cf" }));
// 7 the voice gets deeper: the larynx cut, the folds seen from above, a lower wave
panel("صوتك بيتقل، ويفضل كده حوالي سنة", Z.larynx(210, 380, .88, { thick: 1, vib: 1 }) + '<circle cx="470" cy="250" r="128" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/>' + Z.foldsTop(470, 250, .92, { thick: 1, vib: 1 }) +
  Z.wave(370, 520, 220, 5, 22, "#9aa1a8") + Z.wave(370, 610, 220, 3, 30, O) + Z.T(480, 486, "قبل", 18, "#6d6a64") + Z.T(480, 668, "بعد الحمل: أتقل", 18, O) + Z.lab(232, 395, 90, 650, "الأحبال الصوتية", O));
// 8 hair falls by the handful
panel("في الشهر التالت، شعرك يقع بالكوم", Z.brush(300, 380, 1.15, { hair: 1.4 }) + Z.chip(320, 120, "الشهر 3", O));
// 9 why: the hair the hormones held falls out together (scalp cut)
panel("كل اللي اتأجل يقع مرة واحدة", Z.scalp(320, 420, 1.06, { shed: .85 }) + Z.lab(235, 520, 120, 700, "شعرة بتكبر", OL) + Z.lab(158, 330, 120, 120, "شعرة نايمة", O) + Z.chip(470, 120, "الإستروجين ↓", B));
// 10 breasts change size, one bigger
panel("وواحد ممكن يبقى أكبر من التاني", Z.bra(320, 400, 1.35, { big: 1 }) + Z.lab(470, 400, 520, 640, "أكبر", O) + Z.lab(170, 400, 130, 640, "أصغر", OL));
// 11 the areola darkens (medical close-up, before / after)
panel("الحلمة تغمق، عشان البيبي نظره ضعيف", Z.areola(170, 300, .9, { dark: 0 }) + Z.areola(470, 300, .9, { dark: 1 }) + Z.chip(170, 470, "قبل", OL) + Z.chip(470, 470, "بعد", O) +
  '<circle cx="320" cy="640" r="110" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><g filter="url(#lcblur)">' + Z.areola(320, 640, .55, { dark: 1 }) + '</g>' + Z.chip(320, 540, "عين البيبي", B, 18));
// 12 a dark line down the belly (linea nigra)
panel("خط غامق ينزل في نص بطنك", Z.torso(320, 420, 1.35, { line: 1 }) + Z.lab(320, 300, 520, 200, "الخط الأسود", O));
// 13 as if the baby left the zipper open
panel("كأن البيبي ساب السوستة مفتوحة", Z.torso(320, 420, 1.35, { line: .6, zip: .8 }));
// 14 dark patches on the face: the mask of pregnancy
var f14 = P.front({ x: 320, y: 1400, s: 6.2, outfit: { base: "woman", hair: "long", fem: true }, face: { eyes: 1, mouth: "neutral", look: [0, 0] } }), hc = f14.joints.head;
var mel = ""; [[-10, 10, 5.5, 3.6], [10, 10, 5.5, 3.6], [0, -17, 8, 2.6], [0, 13.5, 4, 1.2], [-12, 5, 2.6, 2.2], [12, 13, 2.6, 1.8]].forEach(function (q, i) { mel += '<ellipse cx="' + (hc[0] + q[0] * 6.2) + '" cy="' + (hc[1] + q[1] * 6.2) + '" rx="' + (q[2] * 6.2) + '" ry="' + (q[3] * 6.2) + '" fill="#8a5a3a" opacity=".42" filter="url(#ppsoft6)"/>'; });
panel("بقع غامقة على وشك: «قناع الحمل»", f14.svg + mel + Z.lab(hc[0] - 62, hc[1] + 30, 110, 700, "كلف", O));
// 15 stretch marks: on the belly + the dermis tearing (inset)
panel("لحد 9 ستات من كل 10 بيطلعلهم تشققات", Z.torso(320, 330, 1.05, { striae: 1 }) + '<circle cx="430" cy="600" r="150" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="k15"><circle cx="430" cy="600" r="147"/></clipPath><g clip-path="url(#k15)">' + Z.skinCut(430, 590, .62, { tear: 1 }) + '</g>' + Z.lab(470, 560, 160, 700, "ألياف اتقطعت", O));
// 16 the abs part down the middle (diastasis)
panel("عضلات بطنك تتفتح من النص", Z.torso(320, 420, 1.35, { abs: 1, gap: 1, belly: .9 }) + Z.measure(274, 366, 300, "", O) + Z.chip(320, 250, "فتحة", O, 18) + Z.lab(400, 420, 540, 660, "عضلة البطن", OL));
// 17 the uterus: watermelon to pear in six weeks
panel("الرحم يصغر من حجم بطيخة لحجم كمتراية", Z.uterus(190, 300, .95, { size: 1 }) + Z.watermelon(190, 620, .62) + Z.uterus(470, 380, .95, { size: 0 }) + Z.pear(470, 620, .95) +
  '<path d="M330 330 h70" stroke="#bd552f" stroke-width="4"/><path d="M390 320 l12 10 l-12 10" stroke="#bd552f" stroke-width="4" fill="none"/>' + Z.chip(365, 270, "6 أسابيع", O, 18));
// 18 a sneeze: pressure down on a stretched pelvic floor, a drop escapes
panel("بتنقّط شوية لما تعطس… «هاتشو»", Z.pelvisCut(330, 400, 1.15, { press: 1, leak: 1 }) + Z.chip(150, 100, "هاتشو!", O) + Z.lab(380, 600, 520, 700, "عضلات قاع الحوض", OL) + Z.lab(210, 400, 100, 300, "المثانة", B));
// 19 hormones crash: she wakes up soaked in sweat
var sl = P.side({ x: 300, y: 470, s: 1.3, dir: 1, rot: -90, outfit: { base: "woman", hair: "long", fem: true, colors: { shirt: "#b9a3cf", shirtD: "#937cae", pants: "#d98aa0", pantsD: "#b86b82" } }, legs: [{ hip: 0, knee: 5, ankle: -12 }, { hip: 3, knee: 8, ankle: -8 }], arms: [{ sh: -4, el: 20 }, { sh: 4, el: 18 }], face: { eyes: 1.2, brows: "worried", mouth: "o" } });
var now9; var hj19 = sl.joints.head, dr = '<ellipse cx="' + (hj19[0] - 6) + '" cy="' + (hj19[1] + 24) + '" rx="70" ry="22" fill="#f6f1e6" stroke="#2a2016" stroke-width="2.4"/>'; for (var d = 0; d < 9; d++) dr += Z.drop(hj19[0] - 30 + (d % 5) * 22 + Math.floor(d / 5) * 60, hj19[1] - 40 - (d % 3) * 18 + (now9 = 0), 6);
panel("الهرمونات تقع فجأة، فتصحي غرقانة عرق", '<rect x="60" y="80" width="170" height="200" fill="#26324a" stroke="#2a2016" stroke-width="3"/><circle cx="170" cy="140" r="26" fill="#f3e6b0"/><path d="M145 80 v200 M60 180 h170" stroke="#eee5d0" stroke-width="6"/>' +
  '<rect x="40" y="480" width="580" height="160" rx="14" fill="#e3d4bc" stroke="#2a2016" stroke-width="2.4"/>' + dr.slice(0, dr.indexOf('/>') + 2) + sl.svg + '<path d="M180 470 Q400 440 600 480 L600 600 L180 600 Z" fill="#c9a7d6" stroke="#2a2016" stroke-width="2.4"/>' + dr.slice(dr.indexOf('/>') + 2) + Z.chip(470, 140, "الإستروجين ↓", B));
// 20 the brain rewires to read every cry
panel("مخك بيعيد ترتيب نفسه، عشان يفهم كل عياط", Z.brain(350, 330, .82, { glow: 1 }) + Z.baby(150, 640, .9) + Z.wave(230, 600, 120, 4, 14, O) + Z.lab(180, 290, 330, 100, "الجزء اللي بيفهم المشاعر", O));
// 21 desire on airplane mode
panel("بيحط الرغبة على وضع الطيران", Z.phoneSettings(320, 400, 1.2, { on: 1 }));
// 22 and the husband? still waiting at the gate
var man = P.front({ x: 400, y: 770 - 208 * 1.45, s: 1.45, outfit: "office", face: { eyes: 1, mouth: "neutral", brows: "worried", look: [-.4, -.4] }, arms: [{ to: [330, 520], bend: 1, hand: "fist" }, { rel: [-10, 70], bend: -1, hand: "relaxed" }] });
panel("والزوج؟ لسه مستني على البوابة", Z.board(320, 170, 1.05, { rows: [[{ t: "الرغبة" }, { t: "بوابة 14" }, { t: "متأخرة", c: "#ff6b5a" }], [{ t: "النوم" }, { t: "بوابة 3" }, { t: "ملغية", c: "#ff6b5a" }]] }) + man.svg + Z.bouquet(330, 500, .9, -10));
// 23 the myth: it all comes back after forty days. No.
panel("كل ده بيرجع بعد الأربعين يوم؟ لأ", Z.calendar(320, 400, 1.3, { title: "الأربعين", crossed: 40 }) + '<path d="M130 230 L510 610 M510 230 L130 610" stroke="#bd552f" stroke-width="14" stroke-linecap="round" opacity=".85"/>');
// 24 the odd fact: the baby's cells live on in the mother for years
var m24 = mom(320, 770, 1.62, { face: { eyes: 1, mouth: "smile" } }), hj = m24.joints.head;
panel("خلايا من البيبي بتفضل عايشة جوه جسم أمه", m24.svg + Z.cells(hj[0], hj[1] - 8, .5, 6, 1) + Z.cells(330, 370, .7, 8, 7) + Z.cells(290, 470, .6, 6, 3) +
  '<circle cx="520" cy="160" r="96" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/>' + Z.cells(520, 160, 1.1, 9, 11) + Z.chip(520, 290, "خلايا البيبي", B, 18));
