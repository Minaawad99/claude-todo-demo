// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var C2 = { RED: "#c3203a", GREEN: "#4f8a3a", TEAL: "#4f8a7a", BLUE: "#4a6f8a", BROWN: "#7a5233", GOLD: "#a8761c" }, T0 = window.__t || 0;
var DAD = { base: "casual", colors: { shirt: "#4f6f8c", shirtD: "#35506a", pants: "#7a6a52", pantsD: "#574a37" } };
var KID = "baby";
function txt(x, y, s, t, col) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font:900 ' + s + 'px \'Noto Sans Arabic\'" fill="' + col + '" stroke="#fff" stroke-width="' + s * .12 + '" paint-order="stroke">' + t + '</text>'; }
function hand(x, y, a, kind, side, s, skin) { return PERSON.hand([x, y], a, kind, side, s, Object.assign({}, PERSON.colors, skin || {}), false); }
function thin(svg, k) { return svg.replace(/stroke-width="([\d.]+)"/g, function (_, w) { return 'stroke-width="' + (w * k).toFixed(2) + '"'; }); }   // people drawn big keep the drawings' thin line
// the hook scene: the father (pose measured from a real father putting a shoe on his son) and the baby on the sofa
function hookScene(t) {
  var m = MOCAP.pose("putShoe", .4 + t % 2.6, ["relaxed", "relaxed"]), kick = 5 * Math.sin(t * 3);
  var kid = PERSON.side({ x: 474, y: 556, s: 1.72, dir: -1, age: "baby", outfit: KID, legs: [{ hip: 88, knee: 42 + kick, noFoot: 1 }, { hip: 74, knee: 66 - kick }], arms: [{ sh: 12, el: 26 }, { sh: 64 + kick, el: 26 }], face: { mouth: "o", brows: "raised" } });
  var fo = kid.joints.foot0, fx = 0, fy = 0; fo.forEach(function (p) { fx += p[0] / fo.length; fy += p[1] / fo.length; });
  var D = { x: 0, y: 612, s: 1.72, lean: m.lean, arms: m.arms, legs: [{ hip: 96, knee: 100 }, { hip: 24, knee: 112 }], outfit: DAD, face: { mouth: "smile", look: [.4, .4] }, head: { tilt: 8 } };
  D.x = fx - 30 - PERSON.side(D).joints.wrist[0]; var dad = PERSON.side(D), w = dad.joints.wrist;
  return Z.room() + Z.rug(300, 726, 300, 50) + Z.sofa(400, 566, 260, 170) + Z.teddy(596, 516, .78) + Z.blocks(500, 724, .75) + thin(kid.svg, .75) + thin(dad.svg, .8) + Z.shoeSide(fx + 1, fy + 24, .3, { dir: -1, rot: 25, noShadow: 1 });
}
// 1
panel("أوعى تلبّس ابنك الرضيع جزمة!", hookScene(T0) + (Z.rect(150, 14, 340, 66, C2.RED, 14, 2.4)) + txt(320, 62, 42, "أوعى!", "#fff").replace('stroke="#fff"', 'stroke="none"'));
// 2 the shoe and the foot, close
panel("إنت كده ممكن تعرّضه لـ…", Z.blob(320, 420, 380, 300, "bssh", .25) + Z.footSide(300, 372, .92, { baby: 1, noShadow: 1 }) + Z.shoeSide(330, 730, 1.36, { bow: true }) + Z.arrow([560, 388], [560, 470], C2.RED, 18));
// 3 crooked toes, ingrown nails
panel("لصوابع معووجة، وضوافر بتغرز في اللحم…", Z.footTop(300, 556, 1.62, { squeeze: 1, wig: .4 }) + lab(254, 196, 130, 70, "ضفر غارز", C2.RED) + lab(330, 214, 480, 70, "صوابع راكبة", C2.BROWN));
// 4 flat foot
panel("وفلات فوت يكمّل معاه وهو كبير", Z.footSide(320, 360, .98, { arch: -.35, cut: 1 }) + lab(330, 362, 480, 420, "القوس نازل", C2.RED) + Z.print(180, 648, .6, 0) + Z.print(460, 648, .6, 1) + chip(180, 494, "فلات", C2.RED) + chip(460, 494, "طبيعي", C2.GREEN));
// 5
panel("حتة جزمة صغيرة هتعمل كل ده إزاي؟", Z.shoeSide(350, 470, 1.02, {}) + Z.shoeSide(290, 640, 1.18, {}) + Z.ruler(80, 690, 480, 12) + txt(530, 190, 170, "؟", "#bd552f"));
// 6 cartilage like the ear
panel("جزء كبير منها لسه غضروف طري، زي ودنك", Z.footSide(310, 440, 1.0, { baby: 1, age: 0, cut: 1 }) + lab(300, 316, 480, 90, "غضروف طري", "#3f7f9b") + lab(190, 378, 120, 520, "بداية عضم", C2.GOLD) + Z.lens(440, 632, 128, Z.ear(440, 634, .95)) + chip(200, 660, "نفس الطراوة", "#3f7f9b"));
// 7 until eighteen
panel("وبيتحول لعضم واحدة واحدة، لحد ١٨ سنة", [[0, 1, .5, 250, "مولود"], [.55, .4, .62, 480, "٦ سنين"], [1, 0, .76, 750, "١٨ سنة"]].map(function (q) { return '<clipPath id="ag' + q[3] + '"><rect x="0" y="' + (q[3] - 300 * q[2]) + '" width="640" height="' + (300 * q[2] + 20) + '"/></clipPath><g clip-path="url(#ag' + q[3] + ')">' + Z.footSide(380, q[3], q[2], { baby: q[1], age: q[0], cut: 1 }) + '</g>' + chip(100, q[3] - 40, q[4], q[0] === 1 ? C2.GOLD : "#3f7f9b"); }).join(""));
// 8 the stiff shoe presses
panel("الجزمة الضيقة أو الناشفة بتفضل ضاغطة عليه", Z.shoeSide(320, 560, 1.42, { stiff: 1, cut: 1, inside: Z.G("translate(205 172) scale(.74)", Z.footSide(8, 0, 1, { baby: 1, age: 0, cut: 1, squeeze: 1, noShadow: 1 })) }) + (function (k) { return Z.arrow([600, 350 - k], [560, 420 - k], C2.RED, 18) + Z.arrow([410, 270 - k], [390, 350 - k], C2.RED, 18) + Z.arrow([628, 520], [590, 512], C2.RED, 16) + Z.arrow([20, 420], [62 + k, 440], C2.RED, 18) + Z.arrow([440, 660 + k], [440, 584 + k], C2.RED, 18); })(5 * Math.sin(T0 * 4)) + chip(470, 160, "ضغط من كل ناحية", C2.RED));
// 9 inside from above, the nail
panel("الصوابع تتزنق… والضفر يتزق جوه الجلد", (function () { var S = [[150, 20], [98, 110], [84, 230], [96, 360], [110, 480], [160, 540], [230, 540], [276, 480], [292, 360], [312, 230], [292, 110], [236, 24], [192, 4]].map(function (p) { return [p[0] + 0, p[1] + 150]; }); return Z.solid(S, "#8a5330", 3) + Z.solid(S.map(function (p) { return [198 + (p[0] - 198) * .84, 420 + (p[1] - 420) * .92]; }), "#d9b98c", 2) + Z.footTop(198, 460, .98, { squeeze: 1 }); })() +
  Z.arrow([60, 250], [104, 270], C2.RED, 16) + Z.arrow([352, 250], [306, 272], C2.RED, 16) + Z.lens(470, 510, 150, Z.toe([470, 680], [470, 500], 92, 84, { hurt: 1, whole: 1 })) + lab(526, 500, 480, 320, "داخل في اللحم", C2.RED));
// 10 link in bio
panel("ولو عايز تعمل فيديوهات زي دي… دوس على اللينك", LINKHOOK.frame(Z.footSide(320, 420, 1, { baby: 1 }), 2.6, { phase: "in", sleeve: "#4f6f8c" }));
// 11 his size?
panel("طب ما أجيبله مقاسه وخلاص؟", Z.footSide(330, 330, .74, { baby: 1 }) + Z.ruler(110, 338, 440, 12) + Z.shoeSide(326, 716, .98, {}) + '<path d="M150 392 V412 H508 V392" stroke="#bd552f" stroke-width="4" fill="none"/>' + chip(326, 414, "مقاسه بالظبط؟", "#bd552f"));
// 12 two sizes a year
panel("رجله بتكبر حوالي مقاسين في السنة", [[130, .62, "النهارده"], [310, .74, "٦ شهور"], [510, .88, "سنة"]].map(function (q, i) { return Z.footTop(q[0], 560 - 196 * q[1] , q[1], { sole: 1 }) + chip(q[0], 610, q[2], [C2.BLUE, C2.GOLD, C2.RED][i]); }).join("") + Z.line([[30, 562], [610, 562]], "#2a2016", 2.4) + Z.arrow([80, 180], [560, 96], "#bd552f", 16) + chip(320, 690, "الجزمة ثابتة… والرجل بتكبر", "#2a2016"));
// 13 cannot say it hurts
panel("وهو لسه مش بيعرف يقولك: دي بتوجعني", (function () { var o = { x: 320, s: 2.3, age: "baby", outfit: KID, breath: Math.sin(T0 * 3), face: { eyes: .3, brows: "worried", mouth: "cry", tears: 1 }, arms: [{ rel: [-30, 62] }, { rel: [30, 62] }] }; o.y = PERSON.frontHipY(o, 690); var b = PERSON.front(o);
  return Z.shadow(320, 716, 190, 18) + thin(b.svg, .62) + b.joints.ankle.map(function (p, i) { return Z.shoeSide(p[0] + (i ? 24 : -24), p[1] + 48, .34, { dir: i ? 1 : -1, noShadow: 1 }) + Z.blob(p[0] + (i ? 24 : -24), p[1] + 14, 80, 60, "bshot", .5 + .3 * Math.sin(T0 * 5)); }).join(""); })() + txt(110, 170, 90, "؟", "#bd552f"));
// 14 learning to walk (steps measured from a real baby's walk)
panel("وهو بيتعلم المشي… مش محتاج جزمة تسنده؟", (function () { var m = MOCAP.pose("babySteps", T0 % 2.6, ["open", "open"]), o = Object.assign({}, m, { x: 290, s: 2.3, age: "baby", outfit: KID, face: { mouth: "smile", brows: "raised" } }); o.y = PERSON.frontHipY(o, 716); return Z.shadow(290, 716, 170, 18) + thin(PERSON.front(o).svg, .62); })() + Z.shoeSide(536, 716, .42, { stiff: 1 }) + txt(546, 560, 90, "؟", "#bd552f"));
// 15 grip and muscles
panel("وهو حافي، صوابعه بتمسك في الأرض وعضلاته بتقوى", Z.rect(0, 392, 640, 60, "url(#bswood)", 0, 2) + Z.footSide(320, 392, 1, { baby: 1, age: .1, cut: 1, muscle: 1, toe: 5 + 5 * Math.sin(T0 * 3) }) + lab(330, 366, 160, 520, "عضلات بتشتغل", "#a4392f") + lab(556, 380, 500, 520, "صوابع ماسكة", C2.GREEN) + chip(320, 660, "كل خطوة = تمرين", C2.GREEN));
// 16 sole to the brain
panel("جلد رجله بيحس بالأرض، ويبعت للمخ", Z.footTop(190, 500, 1.12, { sole: 1, nerves: 1 }) + (function () { var p = [[230, 640], [380, 690], [520, 560], [548, 400], [506, 300]], o = Z.line(p, "#2a2016", 9) + Z.line(p, "#f2c84a", 6); for (var i = 0; i < 6; i++) { var u = (T0 * .4 + i / 6) % 1 * 4, k = Math.min(3, Math.floor(u)), q = u - k; o += '<circle cx="' + Z.lerp(p[k][0], p[k + 1][0], q) + '" cy="' + Z.lerp(p[k][1], p[k + 1][1], q) + '" r="9" fill="#fff3b8" stroke="#c98a12" stroke-width="2"/>'; } return o; })() + Z.brain(460, 200, 1.35) + chip(450, 50, "المخ", "#a4544c") + lab(152, 590, 130, 750, "نهايات أعصاب", C2.GOLD));
// 17 gloves
panel("زي ما تزرّر قميصك وإنت لابس جوانتي تخين", (function () { var g = Z.rect(0, 0, 640, 786, "#dfe8ee"), i; for (i = 0; i < 22; i++) g += Z.rect(i * 30, 0, 9, 786, "#a9c3d6"); g += Z.rect(0, 0, 640, 786, "url(#bsfab)"); g += '<path d="M0 0 H640 V120 Q520 60 420 180 L330 60 L240 180 Q140 60 0 120 Z" fill="#cfdde6" stroke="#2a2016" stroke-width="2.4"/><path d="M330 60 L240 180 L150 40 Z M330 60 L420 180 L500 40 Z" fill="#eef4f7" stroke="#2a2016" stroke-width="2.4"/>'; g += Z.rect(292, 100, 76, 690, "#e8f0f4", 0, 2.2) + Z.line([[300, 110], [300, 780]], "#7c98ab", 1.6, ' stroke-dasharray="7 5"') + Z.line([[360, 110], [360, 780]], "#7c98ab", 1.6, ' stroke-dasharray="7 5"');
  [170, 330, 700].forEach(function (y) { g += Z.rect(327, y - 20, 6, 40, "#6d8494", 3) + '<circle cx="332" cy="' + (y + 3) + '" r="17" fill="#2a2016" opacity=".25"/><circle cx="330" cy="' + y + '" r="16" fill="#fbf6ea" stroke="#2a2016" stroke-width="2"/><circle cx="330" cy="' + y + '" r="11" fill="none" stroke="#b9ae98" stroke-width="2"/>' + [[-4, -4], [4, -4], [-4, 4], [4, 4]].map(function (p) { return '<circle cx="' + (330 + p[0]) + '" cy="' + (y + p[1]) + '" r="1.9" fill="#2a2016"/>'; }).join(""); });
  var w = 5 * Math.sin(T0 * 6); return g + Z.rect(327, 490, 6, 44, "#6d8494", 3) + '<g transform="translate(' + (322 + w) + ' ' + (512) + ') rotate(' + (20 + w) + ')"><ellipse rx="10" ry="17" fill="#fbf6ea" stroke="#2a2016" stroke-width="2"/></g>' + Z.glove(306 + w, 512, .95, 1) + Z.glove(362 - w * .6, 520, .95, -1); })());
// 18 the study (flat chart)
panel("دراسة على ٢٣٠٠ طفل: حوالي تلات مرات أكتر", '<g data-flat="1">' + chip(320, 70, "نسبة الفلات فوت", "#2a2016") + Z.line([[70, 600], [570, 600]], "#2a2016", 3) + Z.rect(130, 600 - 2.8 * 48, 130, 2.8 * 48, "#4f8a7a", 0, 2.4) + Z.rect(380, 600 - 8.6 * 48, 130, 8.6 * 48, "#c3203a", 0, 2.4) + txt(195, 440, 44, "٢٫٨٪", "#2f6355") + txt(445, 166, 44, "٨٫٦٪", "#c3203a") + '</g>' + Z.footTop(195, 676, .24, {}) + Z.shoeSide(445, 700, .4, {}) + chip(195, 760, "حافيين", "#4f8a7a") + chip(445, 760, "بجزم", C2.RED));
// 19 the sock
panel("الجو برد؟ شراب قطن واسع، نعله مبيزحلقش", Z.sock(320, 480, 1.36) + lab(330, 474, 420, 620, "نقط بتمنع الزحلقة", "#bd552f") + lab(180, 200, 420, 150, "قطن وواسع", C2.TEAL));
// 20 a soft sole, a finger's width
panel("في الشارع: نعل طري، ومسافة عرض صباعك", Z.shoeSide(290, 330, .98, { bend: .85, noShadow: 1 }) + PERSON.handTap([430, 216], -2.9, .8, { sleeve: "#4f6f8c" }) + chip(330, 400, "بيتني في إيدك", C2.GREEN) + '<clipPath id="p20"><rect y="432" width="640" height="360"/></clipPath><g clip-path="url(#p20)">' + Z.shoeSide(300, 730, 1.1, { cut: 1, inside: Z.G("translate(190 174) scale(.62)", Z.footSide(0, 0, 1, { baby: 1, noShadow: 1 })) }) + '</g>' + Z.line([[455, 560], [455, 670]], "#bd552f", 3) + Z.line([[509, 560], [509, 690]], "#bd552f", 3) + chip(482, 540, "عرض صباع", "#bd552f"));
// 21 summary
panel("في البيت حافي، في البرد شراب، والجزمة للشارع", Z.lens(170, 200, 130, Z.footSide(165, 270, .4, { baby: 1 })) + Z.lens(470, 200, 130, Z.sock(470, 262, .56)) + Z.lens(320, 540, 140, Z.shoeSide(320, 600, .58, {})) + chip(170, 365, "البيت", C2.GREEN) + chip(470, 365, "البرد", C2.BLUE) + chip(320, 722, "الشارع بس", "#bd552f"));
// 22 all babies are flat
panel("رجل البيبيهات كلها مفلطحة، والقوس على ٦ سنين", '<clipPath id="u1"><rect y="70" width="640" height="290"/></clipPath><g clip-path="url(#u1)">' + Z.footSide(270, 340, .78, { baby: 1, age: 0, cut: 1 }) + '</g>' + '<clipPath id="u2"><rect y="420" width="640" height="320"/></clipPath><g clip-path="url(#u2)">' + Z.footSide(270, 710, .84, { baby: .1, age: .6, cut: 1, arch: 1.05 }) + '</g>' + Z.print(565, 270, .42, 0) + Z.print(565, 630, .46, 1) + lab(265, 322, 420, 90, "مخدة دهن", C2.GOLD) + lab(260, 676, 440, 440, "القوس", C2.GREEN));
