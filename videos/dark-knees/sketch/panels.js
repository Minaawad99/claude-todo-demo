// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var K = Z.C;
function arrowTo(x1, y1, x2, y2, col) { var a = Math.atan2(y2 - y1, x2 - x1); return Z.line([[x1, y1], [x2, y2]], col || K.ORANGE, 5) +
  '<path d="M' + (x2 + Math.cos(a) * 4) + ' ' + (y2 + Math.sin(a) * 4) + ' L' + (x2 - Math.cos(a - .5) * 22) + ' ' + (y2 - Math.sin(a - .5) * 22) + ' L' + (x2 - Math.cos(a + .5) * 22) + ' ' + (y2 - Math.sin(a + .5) * 22) + ' Z" fill="' + (col || K.ORANGE) + '"/>'; }
function zoomCircle(cx, cy, r, inner, id) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 4) + '" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// knee point of the near leg in legs() local units
var KN = [-30, -172];
function legsAt(cx, cy, s, o) { return Z.legs(cx, cy, s, o); }

// 1 hook: the legs, near knee darker than the rest of the leg
panel("ليه ركبتك أغمق من باقي رجلك؟", legsAt(300, 410, 1.35, { dark: 1, darkFar: .7 }) + lab(300 + KN[0] * 1.35, 410 + KN[1] * 1.35, 150, 90, "أغمق", K.ORANGE) + lab(330, 560, 500, 640, "باقي الرجل", K.OLIVE));
// 2 scrubbing the knee with a loofah every day
var k2 = 3.0, x2 = 320 - KN[0] * k2, y2 = 360 - KN[1] * k2, t2 = 1.3;
panel("بتدعكيها كل يوم بالليفة… والسواد مش بيروح", legsAt(x2, y2, k2, { dark: 1, dry: .6 }) + Z.loofah(300 + Math.sin(t2 * 6) * 40, 300, 1.05, -18) +
  '<path d="M170 210 Q300 150 450 210" stroke="' + K.ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="10 8"/><path d="M180 420 Q320 480 460 420" stroke="' + K.ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="10 8"/>');
// 3 where skin colour comes from: the section
panel("الجلد لونه جاي منين؟ الميلانين", Z.skinCut(290, 440, .98, { mel: .6 }) + lab(160, 236, 120, 120, "الطبقة الميتة", "#6d6a64") + lab(165, 485, 110, 640, "الخلايا الصبغية", K.ORANGE) + lab(330, 380, 470, 120, "الميلانين", "#5a3418") + lab(300, 620, 480, 700, "الأدمة", K.OLIVE));
// 4 melanin caps = the umbrella over each nucleus
panel("زي شمسية بتحمي الخلايا", '<g transform="translate(320 470) scale(2.3) translate(30 -10)">' + Z.skinCut(0, 0, 1, { mel: 1 }) + '</g>' +
  iconBox(340, 24, 280, 260, Z.umbrella(150, 160, .7, { sun: 1 })) + lab(250, 470, 110, 640, "صبغة فوق النواة", "#5a3418"));
// 5 kneeling on the floor: pressure and friction on the knee
panel("كل ما تركعي على الأرض…", Z.kneel(330, 560, .95, { press: 1 }) + lab(160, 545, 120, 330, "ضغط واحتكاك", K.ORANGE));
// 6 leaning on the elbows at a desk (forearms folded on the desk top, the weight on both elbows)
(function () {
  var P = PERSON.front({ x: 320, y: 700, s: 1.9, legs: "sit", outfit: "womanCasual", arms: [{ to: [328, 590], bend: 1, hand: "relaxed" }, { to: [312, 601], bend: -1, hand: "relaxed" }], face: { mouth: "neutral", look: [0, .3], tired: true } });
  var e = P.joints.el, dy = Math.max(e[0][1], e[1][1]) + 6, desk = '<rect x="20" y="' + dy + '" width="600" height="26" fill="#b98a5a" stroke="#2a2016" stroke-width="2.4"/><rect x="20" y="' + dy + '" width="600" height="26" fill="url(#dkv)"/><rect x="40" y="' + (dy + 26) + '" width="560" height="400" fill="#a7784a" stroke="#2a2016" stroke-width="2.4"/><rect x="40" y="' + (dy + 26) + '" width="560" height="400" fill="url(#dkh)" opacity=".5"/>';
  var back = '<rect x="0" y="' + (dy - 330) + '" width="640" height="330" fill="#e6dcc6"/>';
  panel("…أو تسندي بكوعك على المكتب", desk.replace(/.*/, '') + P.svg + desk + Z.ell(e[0][0], e[0][1] + 2, 24, 10, "url(#dkdark)", ' opacity=".9"') + Z.ell(e[1][0], e[1][1] + 2, 24, 10, "url(#dkdark)", ' opacity=".9"') +
    '<g transform="translate(520 ' + (dy - 6) + ')"><rect x="-70" y="-14" width="140" height="14" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/><rect x="-62" y="-26" width="124" height="12" fill="#f0e6c8" stroke="#2a2016" stroke-width="2"/></g>' +
    lab(e[0][0], e[0][1] + 2, 110, dy + 120, "الكوع", K.ORANGE) + lab(e[1][0], e[1][1] + 2, 520, dy + 120, "ضغط", K.ORANGE));
})();
// 7 friction → the melanocytes work harder → more melanin
panel("الخلايا الصبغية تشتغل زيادة", Z.skinCut(290, 450, .98, { mel: .9, active: 1, rub: 1 }) + lab(165, 495, 110, 650, "شغالة زيادة", K.ORANGE) + chip(320, 150, "حك = هجوم", K.ORANGE));
// 8 slowly darker: three knees, week by week
panel("الحتة دي بتغمق شوية بشوية", [0, .5, 1].map(function (d, i) { var cx = 110 + i * 205; return iconBox(cx - 95, 180, 190, 360, Z.legs(95 - KN[0] * 2.4, 180 - KN[1] * 2.4, 2.4, { dark: d })) + chip(cx, 590, ["الأول", "بعد شهور", "بعد سنين"][i], "#6d6a64"); }).join("") + arrowTo(140, 660, 500, 660, K.ORANGE));
// 9 the skin thickens: a stack of dead cells, like a callus
panel("الجلد بيتخن… زي الكالو", Z.skinCut(290, 470, .98, { mel: .9, thick: 1, dry: .6 }) + lab(140, 240, 110, 130, "طبقة ميتة تخينة", "#6d6a64") + iconBox(400, 20, 220, 200, Z.heelCallus(37, -62, 1.0)));
// 10 a rough dry surface scatters the light and looks dull and darker
panel("بتبان باهتة وأغمق", iconBox(30, 60, 580, 320, Z.skinCut(260, 380, .9, { thick: 0, light: 1, mel: .5 })) + iconBox(30, 410, 580, 320, Z.skinCut(260, 380, .9, { thick: 1, light: 1, dry: 1, mel: .9 })) + chip(520, 90, "ناعمة: بتلمع", K.OLIVE) + chip(510, 440, "ناشفة: باهتة", K.ORANGE));
// 11 hard scrubbing = more friction = more pigment
panel("الدعك الجامد = حك زيادة = صبغة زيادة", Z.skinCut(290, 470, .98, { mel: 1, active: 1, rub: 1, thick: .5 }) + Z.loofah(300, 150, .8, 0) + Z.mark(560, 110, 1, false));
// 12 lemon: irritates, and in the sun darkens more
panel("الليمون بيهيّج الجلد… ومع الشمس يغمّقه", Z.lemon(320, 400, 1.05) + Z.sun(510, 130, 1) + Z.mark(130, 150, 1.1, false));
// 13 exfoliate gently, twice a week, patch test first
panel("قشّري بهدوء… مرتين بس في الأسبوع", Z.calendar(320, 200, 1.1, { on: [1, 4] }) + iconBox(60, 360, 520, 380, legsAt(260 - KN[0] * 2.6, 200 - KN[1] * 2.6, 2.6, { dark: .8 }) + '<path d="M180 160 a80 50 0 1 1 1 0" fill="none" stroke="' + K.OLIVE + '" stroke-width="4" stroke-dasharray="8 8"/>') + chip(470, 700, "بهدوء", K.OLIVE));
// 14 moisturise on damp skin every night
panel("رطّبي وجلدك لسه مبلول", iconBox(30, 330, 580, 420, legsAt(300 - KN[0] * 2.4, 220 - KN[1] * 2.4, 2.4, { dark: .7, shine: 1 }) + [[120, 140], [200, 260], [380, 200], [450, 300], [300, 120]].map(function (p) { return Z.drop(p[0], p[1], 10); }).join("")) + Z.jar(250, 180, 1.0));
// 15 a cushion under the knee
panel("حطي مخدة", Z.kneel(330, 560, .95, { cushion: 1, dark: .4 }) + Z.mark(540, 150, 1.1, true) + lab(190, 525, 140, 330, "مخدة", K.OLIVE));
// 16 the skin renews itself about every month
panel("الجلد بيجدد نفسه كل حوالي شهر", Z.skinCut(290, 470, .98, { mel: .6, renew: 1 }) + chip(320, 150, "حوالي ٢٨–٤٠ يوم", K.OLIVE));
function neckSkin(cx, cy) { var o = '<rect x="' + (cx - 130) + '" y="' + (cy - 130) + '" width="260" height="260" fill="#e3ab86"/>';
  o += '<ellipse cx="' + cx + '" cy="' + (cy + 10) + '" rx="150" ry="62" fill="url(#dkdark)" opacity=".95"/>';
  for (var i = 0; i < 9; i++) { var y = cy - 40 + i * 11; o += Z.line([[cx - 120, y + Math.sin(i) * 4], [cx - 40, y - 3], [cx + 40, y + 3], [cx + 120, y - Math.sin(i) * 4]], '#3a2216', 1.4, ' opacity=".45"'); }
  for (i = 0; i < 160; i++) { var a = (Math.sin(i * 12.9) * 43758.5) % 1, b = (Math.sin(i * 78.2) * 12345.6) % 1; o += '<circle cx="' + (cx - 110 + Math.abs(a) * 220) + '" cy="' + (cy - 30 + Math.abs(b) * 80) + '" r="1.3" fill="#3a2216" opacity=".35"/>'; }
  return o + '<path d="M' + (cx - 130) + ' ' + (cy - 70) + ' Q' + cx + ' ' + (cy - 96) + ' ' + (cx + 130) + ' ' + (cy - 70) + '" stroke="#c2855f" stroke-width="18" fill="none" opacity=".5"/>'; }
// 17 neck / armpit darkening → see the doctor (a woman doctor, women's topic)
(function () {
  var base = { x: 190, y: 560, s: 1.3, outfit: "womanCasual", face: { brows: "worried", mouth: "neutral", look: [.4, 0] } };
  var hd = PERSON.front(base).joints.head, nk = [hd[0] + 4, hd[1] + 56];
  var W1 = PERSON.front(Object.assign({}, base, { arms: [{ rel: [-14, 150], hand: "relaxed" }, { to: [nk[0] + 18, nk[1] + 6], bend: 1, hand: "flat" }] }));
  var D = PERSON.front({ x: 480, y: 600, s: 1.15, outfit: { base: "doctor", tie: false, hair: "long", fem: true }, face: { mouth: "smile", look: [-.5, 0] }, arms: [{ to: [372, 470], bend: -1, hand: "point", straight: true }, { rel: [10, 150], hand: "relaxed" }] });
  var neck = '<ellipse cx="' + nk[0] + '" cy="' + nk[1] + '" rx="22" ry="11" fill="url(#dkdark)" opacity=".9"/>';
  panel("لو السواد في رقبتك أو تحت باطك… روحي للدكتورة", W1.svg.replace(/(<\/g>)$/, '$1') + neck + D.svg + lab(nk[0] - 14, nk[1], 70, 470, "الرقبة", K.ORANGE) + zoomCircle(470, 180, 120, neckSkin(470, 180), "zc17") + Z.line([[nk[0] + 20, nk[1] - 10], [362, 220]], "#2a2016", 1.6) + chip(480, 720, "مقاومة الإنسولين؟", K.BLUE));
})();
// 18 odd fact: the same number of melanocytes in every skin tone, only the amount of melanin differs
panel("نفس عدد الخلايا… الفرق في كمية الصبغة", [.05, .5, 1].map(function (tn, i) { var y = 30 + i * 245; return iconBox(30, y, 580, 225, Z.skinCut(240, 125, .43, { tone: tn, mel: .9 })) + chip(540, y + 40, ["فاتحة", "قمحي", "سمرا"][i], "#6d6a64") + chip(530, y + 190, "٦ خلايا صبغية", K.ORANGE); }).join(""));
// 19 the link-in-bio hook
panel("دوسي على اللينك اللي في البايو", LINKHOOK.frame(Z.kneel(330, 560, .95, { press: .4 }), 2.6, { phase: "in" }));
