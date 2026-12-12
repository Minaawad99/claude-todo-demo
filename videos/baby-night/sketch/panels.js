// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var W = 640, H = 786;
function day(inner) { return Z.room() + Z.windowBox(90, 80, 200, 200, { open: 1 }) + inner; }
function night(inner, op) { return Z.room() + Z.windowBox(90, 80, 200, 200, { night: 1, open: op == null ? .35 : op }) + Z.nightShade(.5) + inner; }
function bigCot(x, bo) { return Z.cot(x, 338, 1.35, bo || {}); }
function hp(x, y, s, ix, iy) { return [x + ix * .5 * s, y + iy * .5 * s]; }   // a point of the head cut (image px of the traced diagram) on the panel
function labH(x, y, s, ix, iy, lx, ly, txt, col) { var q = hp(x, y, s, ix, iy); return lab(q[0], q[1], lx, ly, txt, col); }
function zzz(x, y) { var t = window.__t, s = ""; for (var i = 0; i < 3; i++) { var p = (t * .4 + i / 3) % 1; s += '<text x="' + (x + p * 40 + i * 6) + '" y="' + (y - p * 80) + '" style="font:800 ' + (20 + p * 16) + 'px Noto Serif;fill:#4a6f8a" opacity="' + Math.sin(p * Math.PI).toFixed(2) + '">z</text>'; } return s; }
function arcs(x, y, r0, n, col, dir) { var s = ""; for (var i = 0; i < n; i++) { var r = r0 + i * 18; s += '<path d="M' + x + ' ' + (y - r * .6) + ' A' + r + ' ' + r + ' 0 0 ' + (dir > 0 ? 1 : 0) + ' ' + x + ' ' + (y + r * .6) + '" transform="translate(' + (dir * r * .4) + ' 0)" stroke="' + col + '" stroke-width="3" fill="none" opacity="' + (1 - i / n * .6) + '" stroke-linecap="round"/>'; } return s; }
function xMark(x, y, r) { return '<path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#bd552f" stroke-width="9" stroke-linecap="round"/>'; }
function arrowR(x1, y, x2, col) { return '<path d="M' + x1 + ' ' + y + ' H' + (x2 - 14) + '" stroke="' + (col || "#2a2016") + '" stroke-width="4"/><path d="M' + (x2 - 18) + ' ' + (y - 10) + ' L' + x2 + ' ' + y + ' L' + (x2 - 18) + ' ' + (y + 10) + ' Z" fill="' + (col || "#2a2016") + '"/>'; }

// 1 hook: asleep all day — the sunny room, the cot, the clock at one in the afternoon
panel("ابنك بينام طول النهار زي الملاك", day(Z.wallClock(490, 150, 60, 1, 0) + bigCot(20, {}) + zzz(250, 400)));
// 2 hook: awake at 2 a.m. — night, the clock at 2, the baby kicking with his eyes open, the tired mother, the lamp
panel("ويصحى الساعة اتنين بالليل عايز يلعب", night(Z.lamp(590, 596, 1.1, .9) + Z.wallClock(490, 150, 60, 2, 0) +
  PERSON.front({ x: 500, y: 470, s: .95, outfit: "woman", face: { eyes: .35, tired: true, brows: "worried", mouth: "neutral" }, slump: .4, arms: [{ rel: [-10, 120], hand: "relaxed" }, { to: [518, 300], bend: 1, hand: "relaxed" }], head: { tilt: -6 } }).svg +
  bigCot(-150, { eyes: 1, mouth: "o", kick: 1, arm: "up" })));
// 3 the bumper icon: the body clock not set
panel("إيه الحكاية؟ (الفاصل)", Z.dial(320, 380, 190, { set: 0 }));
// 4 the rule: a clock in every brain, right behind the eyes, that sees light
var HX = 70, HY = 150, HS = .98;
panel("ساعة صغيرة ورا العينين، بتشوف النور", Z.headCut({ x: HX, y: HY, s: HS, light: 1, scn: 1 }) +
  labH(HX, HY, HS, 405, 402, 330, 90, "الساعة", C.ORANGE) + labH(HX, HY, HS, 100, 430, 110, 640, "العين", C.OLIVE) + labH(HX, HY, HS, 280, 440, 330, 700, "عصب العين", "#6d6a64"));
panel("وتعرّف الجسم إمتى النهار وإمتى الليل", '<rect width="640" height="786" fill="#2b3550" opacity=".18"/>' + Z.headCut({ x: HX, y: HY, s: HS, night: 1, path: 1, scn: 1 }) +
  labH(HX, HY, HS, 405, 402, 150, 90, "الساعة", C.ORANGE) + labH(HX, HY, HS, 640, 370, 470, 90, "الغدة الصنوبرية", C.OLIVE) + labH(HX, HY, HS, 700, 560, 500, 720, "هرمون النوم", C.BLUE));
panel("البيبي بيتولد وساعته لسه مش مظبوطة", Z.headCut({ x: HX, y: HY + 40, s: HS, baby: 1, scn: 0 }) +
  '<circle cx="510" cy="130" r="92" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/>' + Z.dial(510, 130, 74, { set: 0 }) + labH(HX, HY + 40, HS, 405, 402, 200, 90, "الساعة: لسه مش مظبوطة", "#6d6a64"));
// 7 like a new clock nobody has set
panel("زي ساعة جديدة محدش ظبطها", Z.clockBox(300, 500, 1.3) + '<text x="300" y="608" text-anchor="middle" style="font:800 30px Noto Sans Arabic;fill:#2a2016">جديدة</text>');
// 8 day and night feel the same
panel("فالنهار والليل عنده زي بعض", Z.dial(320, 360, 200, { set: 0 }) + chip(200, 640, "نهار", "#6d6a64") + '<text x="320" y="652" text-anchor="middle" style="font:800 40px Noto Serif;fill:#2a2016">=</text>' + chip(440, 640, "ليل", "#6d6a64"));
// 9 in the womb your sleep hormone passed to him (through the placenta and the cord)
var cordP = [[420, 70], [372, 120], [362, 160], [352, 190], [318, 208], [306, 236], [262, 255], [224, 270]];
panel("وهو في بطنك كان هرمون النوم بتاعك بيعدّي له", '<g transform="translate(-60 -10) scale(.92)">' + BR.pregCut({}) + cordP.map(function (q, i) { var p = (window.__t * .5 + i / cordP.length) % 1, k = Math.floor(p * (cordP.length - 1)), u = p * (cordP.length - 1) - k, a = cordP[k], b = cordP[k + 1]; return Z.mel(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 9, 1); }).join("") + '</g>' +
  lab(300, 120, 200, 40, "هرمون النوم بتاعك", C.BLUE) + lab(262, 112, 470, 260, "المشيمة", C.OLIVE));
// 10 now his tiny stomach runs the clock: every two to three hours
panel("على حسب معدته الصغيرة، كل ساعتين تلاتة", Z.babySide({ x: 40, y: 600, s: 2.3, eyes: 1, mouth: "o" }) +
  Z.stomachInset(470, 190, 110) + Z.line([[390, 266], [290, 520]], "#2a2016", 1.6) + lab(480, 214, 560, 360, "المعدة", C.ORANGE) +
  '<g>' + Z.wallClock(130, 170, 80, 0, 0) + '<path d="M130 170 L130 90 A80 80 0 0 1 199 130 Z" fill="#bd552f" opacity=".35"/></g>' + chip(130, 300, "٢-٣ ساعات", C.ORANGE));
// 11 bright days: open the curtains, take him out a little, play with him
panel("الصبح افتحي الستاير، والعبي معاه", day(Z.momHold({ x: 420, y: 860, s: 1.7, babyEyes: 1, babyMouth: "o", kick: .5, face: { eyes: 1, look: [-.3, .7], mouth: "grin" } }) + Z.windowBox(-1000, 0, 1, 1)) );
// 12 naps by day: leave the house noise as it is
panel("ولما ينام بالنهار سيبي صوت البيت زي ما هو", day(Z.door(470, 600, 300, .55) + bigCot(-170, {}) + arcs(455, 380, 26, 4, C.ORANGE, -1) + chip(520, 230, "صوت البيت", C.ORANGE) + zzz(160, 400)));
// 13 at night: dim light, a soft voice, a feed in the dark
panel("وبالليل خلّي النور خفيف، وكلّميه بصوت واطي", night(Z.lamp(120, 596, 1.1, .7) + Z.momHold({ x: 380, y: 860, s: 1.7, bottle: 1, babyEyes: 1, face: { eyes: .55, look: [-.3, .8], mouth: "neutral" } }) + arcs(320, 270, 12, 2, "#c9d6e0", -1)));
// 14 feed, change, straight back to bed
panel("يرضع، تغيّري له، ويرجع سريره على طول", Z.milkBottle(110, 470, .8, {}) + arrowR(170, 380, 230) + Z.diaper(320, 380, .9) + arrowR(420, 380, 470) +
  Z.place(470, 300, .35, Z.cotBack() + Z.babySide({ x: 120, y: 140, s: .95 }) + Z.cotFront()) + '<text x="110" y="540" text-anchor="middle" style="font:800 26px Noto Sans Arabic;fill:#2a2016">يرضع</text><text x="320" y="540" text-anchor="middle" style="font:800 26px Noto Sans Arabic;fill:#2a2016">يتغيّر</text><text x="550" y="540" text-anchor="middle" style="font:800 26px Noto Sans Arabic;fill:#2a2016">سريره</text>');
// 15 like dimming the living-room light: the guests understand the party is over
panel("زي لما توطّي نور الصالة والضيوف يفهموا", Z.room() + Z.nightShade(.25) + Z.ceilLamp(300, 200, 1, .35) + Z.door(470, 600, 330, .7) +
  PERSON.sofaFront(170, 600, 260, .9) + PERSON.side({ x: 400, y: PERSON.sideHipY({ s: .9 }, 600), s: .9, outfit: "office", face: { eyes: .6, mouth: "smile" }, legs: PERSON.walkPose(1, .7).legs, arms: PERSON.walkPose(1, .7).arms }).svg +
  PERSON.side({ x: 330, y: PERSON.sideHipY({ s: .86 }, 600), s: .86, outfit: "womanCasual", face: { eyes: .7, mouth: "smile" }, legs: PERSON.walkPose(2.6, .7).legs, arms: PERSON.walkPose(2.6, .7).arms }).svg);
// 16 start his day at the same time, with the room bright
panel("وابدئي يومه كل يوم في نفس الميعاد", day(Z.wallClock(490, 150, 60, 7, 0, { col: C.ORANGE }) + bigCot(20, { eyes: 1 }) + chip(490, 255, "٧ الصبح", C.ORANGE)));
// 17 daylight wakes the clock; night's dark teaches his body to make the sleep hormone
panel("نور النهار بيصحّي الساعة، والضلمة بتعلّم جسمه", '<rect x="0" y="393" width="640" height="393" fill="#2b3550" opacity=".22"/>' + Z.headCut({ x: 150, y: 20, s: .62, baby: 1, light: 1, scn: 1 }) + Z.headCut({ x: 150, y: 412, s: .62, baby: 1, night: 1, path: 1, scn: .8 }) +
  chip(80, 50, "نهار", "#c9922f") + chip(80, 440, "ليل", C.BLUE) + Z.line([[0, 393], [640, 393]], "#2a2016", 2));
// 18 the myth: keeping him awake all day makes him wake more (overtired)
panel("التعب الزيادة بيخليه يصحى أكتر", night(bigCot(20, { eyes: 0, mouth: "cry", kick: 1, arm: "up" })) +
  '<rect x="380" y="70" width="230" height="120" rx="10" fill="#f4efe4" stroke="#2a2016" stroke-width="2.4"/><text x="470" y="120" text-anchor="middle" style="font:800 24px Noto Sans Arabic;fill:#2a2016">صاحي طول</text><text x="470" y="156" text-anchor="middle" style="font:800 24px Noto Sans Arabic;fill:#2a2016">النهار</text>' + xMark(572, 100, 20));
// 19 around the third month his clock starts to set: a sleep diary, newborn vs 3 months
panel("وحوالي الشهر التالت ساعته بتبدأ تظبط", Z.sleepChart(70, 110, 500, 240, { k: 0, rows: 8 }) + Z.sleepChart(70, 440, 500, 240, { k: 1, rows: 8 }) +
  chip(320, 80, "أول أسبوع", "#6d6a64") + chip(320, 410, "الشهر التالت", C.ORANGE) + '<text x="70" y="378" style="font:700 18px Noto Sans Arabic;fill:#2a2016">٦ م</text><text x="320" y="378" text-anchor="middle" style="font:700 18px Noto Sans Arabic;fill:#2a2016">٦ ص</text><text x="570" y="378" text-anchor="end" style="font:700 18px Noto Sans Arabic;fill:#2a2016">٦ م</text>');
// 20 the odd fact: night milk carries the sleep hormone, day milk almost none
panel("لبنك بالليل فيه هرمون النوم، ولبن النهار لأ", '<rect x="320" y="0" width="320" height="786" fill="#2b3550" opacity=".2"/>' + Z.milkBottle(170, 640, 1.35, {}) + Z.milkBottle(470, 640, 1.35, { night: 1 }) +
  Z.dial(170, 120, 50, { set: 1, ang: -1.9 }) + Z.dial(470, 120, 50, { set: 1, ang: 1.3 }) + lab(470, 470, 470, 250, "هرمون النوم", C.BLUE));
