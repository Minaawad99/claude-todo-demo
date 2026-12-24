/* The review sheet of «الرصاصة اللي بتفضل جواك»: one panel per key drawing, in the order of the script. */
var INK0 = C.INK, O = C.ORANGE, B = C.BLUE, OL = C.OLIVE, RD = "#a3121f", lab = SC.lab, tag = SC.tag, G0 = function (t, i) { return '<g transform="' + t + '">' + i + '</g>'; };
function cam(cx, cy, z, inner) { return G0("translate(320 393) scale(" + z + ") translate(" + (-cx) + " " + (-cy) + ")", inner); }
// ── the hook ──
panel("واقف مبسوط في الفرح", function () { return GK.wedding() + GK.man({ k: -1, s: 1.52, x: 320, floor: 744 }).svg; });
panel("الرصاصة الطايشة بتوصل لرجله", function () { return GK.bokeh() + cam(92, 285, 1.55, GK.trouser({ hit: .3, hole: 1 }) + GK.blow(1)); });
panel("جوه: الألياف بتتقطع", function () { return cam(165, 292, 1.95, GK.thighInside({ head: .66, cav: .62, blood: 0 })); });
panel("الرصاصة وقفت جنب العضمة", function () { return GK.thighInside({ head: 1, blood: .12 }) + lab(330, 120, 470, 60, "عضمة الفخد", INK0, 25, "middle") + lab(118, 200, 150, 60, "العضلة", RD, 25, "middle") + lab(172, 600, 100, 735, "الرباط الجانبي", B, 23, "middle") + lab(350, 604, 350, 735, "الرباط الصليبي", B, 23, "middle") + lab(480, 652, 545, 735, "الغضروف", OL, 23, "middle"); });
panel("الدم بيتجمع حوالين الرصاصة", function () { return cam(190, 330, 1.75, GK.thighInside({ head: 1, blood: 1 })); });
panel("برّه تاني: ورم ولون متغيّر", function () { return GK.bokeh(.7) + G0("translate(84 44) scale(.86)", GK.legOut({})); });
panel("ماسك رجله وبيتوجع", function () { return GK.wedding() + GK.man({ k: 1.9, s: 1.7, x: 320, floor: 744 }).svg; });
