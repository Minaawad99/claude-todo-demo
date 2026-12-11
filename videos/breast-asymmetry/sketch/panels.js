// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var W1 = { outfit: "womanCasual" }, WD = { outfit: { base: "doctor", tie: false, hair: "long", fem: true } };
function woman(o) { var b = { x: 320, y: 470, s: 1.25, outfit: "womanCasual", breath: .5 }; for (var k in o) b[k] = o[k]; return PERSON.front(b).svg; }
function dash(x1, y1, x2, y2) { return '<path d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '" stroke="#2a2016" stroke-width="2.4" stroke-dasharray="10 8" opacity=".7"/>'; }
var S = 0.62; // the sagittal section at panel scale (896×1036 local → ~555×642)

// 1 hook: a woman in front of the mirror, her reflection
function mirrorScene() { var me = { x: 190, y: 480, s: 1.2, outfit: "womanCasual", breath: .5, face: { brows: "raised", mouth: "o", look: [.7, .1] }, head: { turn: .45, tilt: 4 },
    arms: [{ rel: [-26, 120], bend: 1, hand: "relaxed" }, { rel: [40, 100], bend: -1, hand: "relaxed" }] };
  var glass = '<rect x="372" y="96" width="236" height="600" rx="110" fill="#cfdde3"/>';
  var refl = '<clipPath id="mir1"><rect x="372" y="96" width="236" height="600" rx="110"/></clipPath><g clip-path="url(#mir1)" opacity=".78"><g transform="translate(680 60) scale(-1 .9)">' + PERSON.front(me).svg + '</g>' +
    '<path d="M400 120 L470 120 L380 300 Z" fill="#fff" opacity=".35"/><path d="M520 140 L560 140 L430 420 L410 420 Z" fill="#fff" opacity=".25"/></g>';
  var frame = '<rect x="364" y="88" width="252" height="616" rx="118" fill="none" stroke="#7a5a3a" stroke-width="16"/><rect x="364" y="88" width="252" height="616" rx="118" fill="none" stroke="#2a2016" stroke-width="2.4"/><rect x="356" y="80" width="268" height="632" rx="126" fill="none" stroke="#2a2016" stroke-width="2.4"/>';
  return '<ellipse cx="490" cy="740" rx="150" ry="14" fill="#2a2016" opacity=".15"/>' + glass + refl + frame + PERSON.front(me).svg; }
panel("لو وقفتي قدام المراية وبصيتي كويس", mirrorScene() + chip(150, 70, "كل ست تقريباً", "#2a2016"));
// 2 the breast cut open, labelled
panel("الصدر من جوه شكله إيه؟", Z.place(30, 40, S, Z.sagittal({ labels: true })));
// 3 the tree analogy: a real oak | one lobe of the breast as a tree
panel("قنوات اللبن هي الفروع، والفصوص هي الورق", Z.place(155, 650, .92, Z.tree()) + Z.place(480, 650, .9, Z.ductTree()) +
  '<path d="M320 120 V700" stroke="#2a2016" stroke-width="1.5" stroke-dasharray="6 6"/>' + chip(170, 720, "شجرة", C.OLIVE) + chip(470, 720, "الصدر من جوه", C.ROSE) +
  lab(470, 540, 520, 120, "فروع = قنوات", C.ORANGE) + lab(410, 330, 470, 60, "ورق = فصوص", C.ROSE));
// 4 a lobule close-up in its fat
panel("وكل ده ملفوف في طبقة دهون طرية", Z.place(80, 40, .7, Z.sagittal({})) + '<circle cx="330" cy="430" r="210" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="p4"><circle cx="330" cy="430" r="207"/></clipPath><g clip-path="url(#p4)"><rect x="100" y="200" width="460" height="460" fill="#f2c14e"/>' +
  (function () { var s = ""; for (var i = 0; i < 40; i++) { var x = 120 + (i % 7) * 70 + (Math.floor(i / 7) % 2) * 35, y = 220 + Math.floor(i / 7) * 75; s += '<ellipse cx="' + x + '" cy="' + y + '" rx="34" ry="32" fill="url(#bafat)" stroke="#b8761c" stroke-width="2"/><ellipse cx="' + (x - 12) + '" cy="' + (y - 12) + '" rx="8" ry="5" fill="#fff" opacity=".7"/>'; } return s; })() +
  Z.place(330, 430, 1.1, Z.lobule()) + '</g>' + lab(330, 380, 330, 160, "فص صغير", C.ROSE) + lab(190, 560, 120, 700, "دهون", "#a8761c"));
// 5 puberty: estrogen reaches both sides, each grows its own way
panel("الإستروجين بيقولهم: كبروا", Z.place(170, 660, .8, Z.ductTree({ grow: .6, lob: .6 })) + Z.place(470, 660, .8, Z.ductTree({ grow: 1, lob: 1 })) +
  Z.place(320, 150, .9, Z.estrogen()) + chip(320, 70, "إستروجين", C.ROSE) + Z.arrow(270, 230, 190, 330, C.ROSE, 5) + Z.arrow(370, 230, 450, 330, C.ROSE, 5) +
  chip(170, 720, "يمين", C.BLUE) + chip(470, 720, "شمال", C.ROSE));
// 6 twins: same food, one grows taller
panel("زي توأم بياكلوا نفس الأكل", woman({ x: 190, y: 500, s: 1.08, outfit: { base: "womanCasual", colors: { shirt: "#a9c3dc", shirtD: "#7f9bb6" } }, face: { mouth: "smile" },
    arms: [{ rel: [-20, 110], bend: 1, hand: "relaxed" }, { rel: [34, 60], bend: -1, hand: "open", palm: true }] }) +
  woman({ x: 450, y: 470, s: 1.2, face: { mouth: "grin" }, arms: [{ rel: [-34, 60], bend: 1, hand: "open", palm: true }, { rel: [20, 110], bend: -1, hand: "relaxed" }] }) +
  Z.bowl(232, 436, .7) + Z.bowl(408, 422, .7) + dash(80, 284, 600, 284) + dash(80, 230, 600, 230) + chip(560, 258, "أطول", C.ORANGE));
// 7 more lobules / more fat
panel("ناحية فصوص أكتر… وناحية دهون أكتر", Z.place(-4, 120, .36, Z.sagittal({ lob: 1.5 })) + Z.place(316, 120, .36, Z.sagittal({ fat: 1.6, lob: .7, grow: 1.06 })) +
  '<path d="M320 100 V700" stroke="#2a2016" stroke-width="1.5" stroke-dasharray="6 6"/>' + chip(165, 560, "فصوص أكتر", C.ROSE) + chip(470, 560, "دهون أكتر", "#a8761c"));
// 8 ribs and muscle not even
panel("الضلوع والعضلة مش متساويين بالظبط", Z.place(320, 430, 1.05, Z.ribcage({ tilt: .07, pec: true })) + chip(320, 70, "القفص الصدري من قدام", "#2a2016") +
  lab(500, 230, 520, 700, "العضلة", C.MUSD) + lab(170, 470, 130, 700, "الضلوع", C.OLIVE) + Z.arrow(500, 330, 590, 330, C.ORANGE, 6) + chip(540, 290, "بارزة أكتر", C.ORANGE));
// 9 breastfeeding: the side the baby prefers fills with milk and grows
panel("لو البيبي بيحب ناحية أكتر… بتكبر", Z.place(-4, 120, .36, Z.sagittal({ milk: .1 })) + Z.place(310, 110, .38, Z.sagittal({ milk: 1, grow: 1.1, lob: 1.3 })) +
  '<path d="M320 100 V700" stroke="#2a2016" stroke-width="1.5" stroke-dasharray="6 6"/>' + chip(165, 560, "رضاعة أقل", "#6d6a64") + chip(470, 560, "رضاعة أكتر", C.BLUE) + Z.drop(560, 80, .8, "#fbf6ea"));
// 10 the cycle: fluid in the gland, the month
panel("الهرمونات بتملا الصدر مية… مع الدورة", Z.place(20, 20, .48, Z.sagittal({ fluid: 1 })) + Z.place(430, 620, .62, Z.calendar({ title: "الدورة", hl: [20, 21, 22, 23, 24, 25, 26, 27] })) +
  lab(220, 250, 460, 120, "مية", C.BLUE));
// 11 when to worry: four signs
var B = 290;
panel("إمتى أقلق؟", iconBox(20, 20, B, B, Z.place(-10, -110, .5, Z.sagittal({ lump: 1 }))) + iconBox(330, 20, B, B, Z.place(145, 145, 1.1, Z.peel())) +
  iconBox(20, 350, B, B, Z.place(60, -380, .9, Z.sagittal({})) + '<circle cx="112" cy="138" r="78" fill="none" stroke="#2a2016" stroke-width="7"/><path d="M168 194 L230 256" stroke="#2a2016" stroke-width="14" stroke-linecap="round"/>') + iconBox(330, 350, B, B, Z.place(4, 90, .15, Z.sagittal({})) + Z.place(140, 70, .15, Z.sagittal({ grow: 1.22 })) + Z.arrow(150, 60, 250, 60, C.ORANGE, 6)) +
  chip(165, 300, "كتلة جديدة", C.ORANGE) + chip(475, 300, "زي قشر البرتقان", C.ORANGE) + chip(165, 630, "الحلمة اتغيرت", C.ORANGE) + chip(475, 630, "تغيير مفاجئ", C.ORANGE) +
  Z.place(570, 700, .28, Z.orange()));
// 12 the woman doctor
panel("روحي للدكتورة على طول", '<rect x="330" y="110" width="280" height="330" rx="8" fill="#fbf8f1" stroke="#2a2016" stroke-width="3"/>' + Z.place(345, 125, .3, Z.sagittal({})) +
  PERSON.front({ x: 210, y: 480, s: 1.25, outfit: WD.outfit, breath: .5, face: { mouth: "smile", look: [.6, -.1] }, head: { turn: .3 },
    arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { to: [372, 300], bend: -1, hand: "point" }] }).svg);
// 13 check yourself every month
panel("واكشفي على نفسك كل شهر", woman({ x: 230, y: 490, s: 1.2, outfit: "woman", face: { look: [-.2, .5], brows: "neutral" }, head: { nod: .2 },
    arms: [{ rel: [-26, 120], bend: 1, hand: "relaxed" }, { to: [214, 360], bend: -1, hand: "flat" }] }) +
  Z.place(500, 230, .5, Z.calendar({ title: "كل شهر", hl: [1] })) + chip(500, 400, "يوم ثابت كل شهر", C.ROSE));
// 14 the left side is usually bigger
panel("الناحية الشمال غالباً هي الأكبر", woman({ face: { mouth: "smile" }, arms: [{ rel: [-30, 120], bend: 1, hand: "relaxed" }, { rel: [30, 120], bend: -1, hand: "relaxed" }] }) +
  dash(320, 150, 320, 760) + lab(372, 300, 520, 220, "الشمال", C.ROSE) + chip(520, 290, "غالباً أكبر", C.ORANGE) + chip(130, 220, "اليمين", C.BLUE));
