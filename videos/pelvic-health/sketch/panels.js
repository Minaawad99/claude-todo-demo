// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var MOM = { base: "womanCasual", hair: "long", fem: true, colors: { shirt: "#c98a7a", shirtD: "#a86e60" } };
function f1(n) { return (+n).toFixed(1); }
function pel(o, x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + Z.pelvisSide(o) + '</g>'; }
function P(px, py, x, y, s) { return [x + (px - 0) * s, y + (py - 0) * s]; }     // a point of the pelvis drawing → panel
var PX = -165 * 1.42 + 10, PY = 60, PS = 1.42;                                       // the whole pelvis section in a panel
function pp(px, py) { return [PX + px * PS, PY + py * PS]; }
function L(px, py, lx, ly, txt, col) { var p = pp(px, py); return lab(p[0], p[1], lx, ly, txt, col); }
function baby(x, y, s) {   // a newborn wrapped in a blanket, its face up (as in «الولادة»)
  var b = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') rotate(-18)">';
  b += Z.solid([[-64, 0], [-40, -30], [20, -34], [62, -12], [60, 16], [20, 34], [-40, 30]], "#f2e8cf", 2) + '<path d="M-40 -20 Q-10 6 30 -24 M-30 18 Q0 4 34 22" stroke="#d8c9a3" stroke-width="2" fill="none"/>';
  b += Z.solid([[-72, -6], [-66, -26], [-46, -32], [-26, -24], [-21, -4], [-28, 14], [-46, 20], [-66, 12]], "#e9b096", 2);
  b += '<path d="M-58 -8 q4 3 8 0 M-44 -10 q4 3 8 0" stroke="#2a2016" stroke-width="1.6" fill="none"/><path d="M-52 4 q4 3 8 0" stroke="#b5604a" stroke-width="1.6" fill="none"/><ellipse cx="-62" cy="0" rx="5" ry="3" fill="#e98f7c" opacity=".6"/>';
  return b + '</g>';
}
// 1 hook: a new mother, worried about her body after birth
(function () { var s = 1.6, x = 320, y = 840 - 208 * s;
  var W = PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: MOM, breath: .5, face: { mouth: "frown", brows: "worried", look: [0, .5] }, head: { tilt: -6, nod: .25 },
    arms: [{ to: [x + 30 * s, y - 92 * s], bend: -1, hand: "relaxed" }, { to: [x - 34 * s, y - 70 * s], bend: 1, hand: "relaxed" }] });
  panel("بعد الولادة، ستات كتير بتخاف…", W.svg + baby(x - 4, y - 92 * s, 1.3) + '<text x="470" y="150" style="font:800 90px \'Noto Serif\';fill:#bd552f">?</text><text x="140" y="210" style="font:800 60px \'Noto Serif\';fill:#bd552f;opacity:.6">?</text>');
})();
// 2 the whole section, the vagina lit
panel("المهبل", pel({ hl: "vagina", dim: .5 }, PX, PY, PS) + L(395, 300, 520, 700, "المهبل", C.ORANGE) + L(330, 150, 150, 70, "الرحم", C.OLIVE) + L(330, 258, 110, 560, "المثانة", C.BLUE) + L(462, 280, 560, 520, "المستقيم", "#6d6a64") + L(264, 283, 110, 430, "عظمة العانة", "#6d6a64"));
// 3 the wall opened: the transverse folds
var R0 = Z.rugae({ open: 0 });
panel("ثنيات صغيرة بالعرض… الثنيات المهبلية", '<g transform="translate(320 400) scale(1.15)">' + R0.svg + '</g>' + lab(320, 300, 500, 90, "ثنية", C.ORANGE) + lab(320 - 1.15 * (R0.W + 6), 500, 110, 690, "البطانة", C.OLIVE) + lab(320 + 1.15 * (R0.W + 26), 560, 540, 700, "العضلة", "#a8403b"));
// 4 the pleated skirt, hanging and pulled open
panel("زي جيبة البليسيه", '<g transform="translate(165 400) scale(.78)">' + Z.skirt({ pull: 0 }) + '</g><g transform="translate(475 400) scale(.78)">' + Z.skirt({ pull: 1 }) + '</g>' + chip(165, 640, "واقفة: مطبّقة", "#6d6a64") + chip(475, 640, "مشدودة: متفرّدة", C.ORANGE) +
  '<path d="M300 420 h40" stroke="#bd552f" stroke-width="5"/><path d="M336 408 l16 12 l-16 12Z" fill="#bd552f"/>');
// 5 at birth: the folds unfold, the head passes
var R1 = Z.rugae({ open: 1, head: .75 });
panel("الثنيات بتتفرد كلها، فراس البيبي تعدّي", '<g transform="translate(320 400) scale(1.15)">' + R1.svg + '</g>' + lab(320, 600, 520, 700, "اتفردت", C.ORANGE) + '<path d="M' + f1(320 - 1.15 * R1.W) + ' 90 H' + f1(320 + 1.15 * R1.W) + '" stroke="#2a2016" stroke-width="2"/><path d="M' + f1(320 - 1.15 * R1.W) + ' 80 v20 M' + f1(320 + 1.15 * R1.W) + ' 80 v20" stroke="#2a2016" stroke-width="2"/>' + chip(320, 60, "حوالي 10 سم", "#2a2016"));
// 6 Kegel: the pelvic-floor muscles lift
panel("وتمارين الكيجل بتسرّع ده", pel({ floor: 1, squeeze: 1, hl: "floor", dim: .45 }, PX, PY, PS) + L(500, 320, 470, 700, "عضلات قاع الحوض", C.ORANGE) + L(425, 352, 300, 720, "", C.ORANGE).replace(/<rect[^>]*>|<text[^>]*>[^<]*<\/text>/g, "") +
  [[330, 380], [440, 390], [520, 350]].map(function (q) { var p = pp(q[0], q[1]); return '<path d="M' + f1(p[0]) + ' ' + f1(p[1] + 30) + ' v-36" stroke="#bd552f" stroke-width="6"/><path d="M' + f1(p[0] - 11) + ' ' + f1(p[1] - 4) + ' l11 -16 l11 16Z" fill="#bd552f"/>'; }).join(""));
// 7 the link-in-bio hook over the skirt drawing
panel("دوسي على اللينك اللي في البايو", LINKHOOK.frame(pel({}, PX, PY, PS), 2.6, { phase: "in" }));
// 8 tenting: the uterus lifts, the top of the vagina lengthens and balloons
panel("بيغيّر شكله: بيطول ويوسع زي البالونة", pel({ tent: 1, hl: "vagina", dim: .35 }, PX, PY, PS) + L(410, 250, 560, 440, "بيوسع", C.ORANGE) + L(330, 120, 150, 60, "الرحم بيترفع", C.OLIVE) +
  (function () { var p = pp(330, 135); return '<path d="M' + f1(p[0] + 40) + ' ' + f1(p[1] + 40) + ' l26 -40" stroke="#5e653a" stroke-width="6"/><path d="M' + f1(p[0] + 60) + ' ' + f1(p[1] - 12) + ' l16 -4 l-2 16Z" fill="#5e653a"/>'; })());
// 9 the tent: pole down, pole up
var T0 = Z.tent({ pole: 0 }), T1 = Z.tent({ pole: 1 });
panel("زي الخيمة لما تشدّي عمودها لفوق", '<g transform="translate(320 215) scale(.95)">' + T0.svg + '</g><g transform="translate(320 625) scale(.75)">' + T1.svg + '</g>' + chip(560, 110, "قبل", "#6d6a64") + chip(560, 420, "بعد", C.ORANGE) + '<path d="M320 650 v-60" stroke="#bd552f" stroke-width="6" opacity=".0"/>');
// 10 the lining: soft, wet, full of blood
var LN = Z.lining({});
panel("بطانته طرية ومبلولة، وفيها دم كتير", '<g transform="translate(330 420) scale(1.18)">' + LN.svg + '</g>' + lab(250, 420 + 1.18 * LN.y.surf + 8, 130, 140, "مبلولة", C.BLUE) + lab(200, 420 + 1.18 * (LN.y.lp + 12), 110, 690, "شعيرات دموية", "#b8262b") + lab(470, 420 + 1.18 * LN.y.mus, 540, 700, "عضلة", "#a8403b") + lab(420, 420 + 1.18 * LN.y.epi, 540, 150, "بطانة طرية", C.OLIVE));
// 11 the mouth: a bite on the cheek heals in days
panel("زي جوه بقك بالظبط", '<g transform="translate(320 390) scale(1.35)">' + Z.mouth({ heal: .2 }) + '</g>' + lab(320 + 1.35 * 104, 390 + 1.35 * 12, 520, 680, "عضّة في الخد", C.ORANGE));
// 12 a small tear in the lining closing
var LW = Z.lining({ wound: 1, heal: .45 });
panel("الجروح الصغيرة بتلم غالباً في كام أسبوع", '<g transform="translate(330 420) scale(1.18)">' + LW.svg + '</g>' + lab(330 - 1.18 * 20, 420 + 1.18 * (LN.y.surf + 30), 160, 140, "جرح بيلم", C.ORANGE) + chip(500, 140, "كام أسبوع", "#2a2016"));
// 13 sign 1: pain during sex
(function () { var s = 1.22, x = 330, y = 770 - 208 * s;
  var W = PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: MOM, face: { mouth: "frown", brows: "worried", eyes: .8 }, head: { tilt: 8 },
    arms: [{ to: [x - 22 * s, y - 6 * s], bend: 1, hand: "flat" }, { to: [x + 22 * s, y - 10 * s], bend: -1, hand: "flat" }] });
  panel("لو فيه وجع وقت العلاقة", W.svg + '<g transform="translate(130 200) scale(1)">' + Z.bolt() + '</g>' + '<path d="M' + f1(x - 70) + ' ' + f1(y - 20) + ' l-30 -10 m30 30 l-34 6 m100 -26 l30 -12 m-30 32 l34 4" stroke="#bd552f" stroke-width="5" fill="none" stroke-linecap="round"/>');
})();
// 14 sign 2: the heavy, dragging feeling (prolapse)
panel("أو تقل كإن حاجة نازلة لتحت", pel({ prolapse: 1, hl: "uterus", dim: .4 }, PX, PY, PS) + '<g transform="translate(560 120) scale(.8)">' + Z.weight() + '</g>' + L(380, 250, 560, 470, "الرحم نازل", C.ORANGE) +
  (function () { var p = pp(380, 205); return '<path d="M' + f1(p[0]) + ' ' + f1(p[1] - 60) + ' v50" stroke="#bd552f" stroke-width="6"/><path d="M' + f1(p[0] - 12) + ' ' + f1(p[1] - 12) + ' l12 18 l12 -18Z" fill="#bd552f"/>'; })());
// 15 sign 3: leaking with a laugh or a cough
(function () { var s = .95, x = 505, y = 775 - 208 * s, ps = 1.08, px = -165 * ps - 4, py = 30;
  var W = PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: MOM, face: { mouth: "grin", eyes: .25 }, head: { tilt: -10 }, arms: [{ to: [x - 30 * s, y - 128 * s], bend: -1, hand: "relaxed" }, { to: [x + 24 * s, y - 8 * s], bend: 1, hand: "relaxed" }] });
  var bp = [px + 330 * ps, py + 258 * ps];
  panel("أو بتنقطي لما تضحكي أو تكحي", pel({ leak: 1, hl: "bladder", dim: .45 }, px, py, ps) + lab(bp[0], bp[1], 120, 560, "المثانة", C.BLUE) + W.svg + chip(430, 300, "هاهاها", C.ORANGE));
})();
// 16 see a gynaecologist or a pelvic-floor physio
(function () { var s = 1.0, y = 770 - 208 * s;
  var M = PERSON.front({ x: 190, y: y, s: s, legs: "stand", outfit: MOM, face: { mouth: "neutral", look: [.6, 0] }, head: { turn: .4 } });
  var D = PERSON.front({ x: 450, y: y, s: s * 1.04, legs: "stand", outfit: { base: "doctor", hair: "long", fem: true }, face: { mouth: "smile", look: [-.6, 0] }, head: { turn: -.4 } });
  panel("روحي لدكتورة نسا، أو أخصائية علاج طبيعي", M.svg + D.svg + chip(450, 120, "دكتورة نسا", C.OLIVE) + chip(450, 168, "علاج طبيعي لقاع الحوض", C.BLUE));
})();
// 17 the flora: lactobacilli keep it acidic like tomato juice
panel("بكتيريا نافعة بتخليه حمضي زي عصير الطماطم", '<g transform="translate(250 290) scale(.95)">' + Z.flora() + '</g>' + '<g transform="translate(480 330) scale(.8)">' + Z.tomatoJuice() + '</g>' + '<g transform="translate(70 640)">' + Z.phScale(500, [[4, "المهبل", "#bd552f"], [4.4, "", "#c8322a"]]) + '</g>' + lab(250, 250, 120, 520, "لاكتوباسيلس", "#7b2f8f"));
