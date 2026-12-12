// ── «ليه البيبي بيسهر بالليل؟» — shots. Drawings in draw.js (BN.*, traced from real photos, see ../refs/SOURCES.md), the
// pregnancy cut from «الولادة» (BR.pregCut), people from the shared person kit. Camera: the «طب إزاي؟» move — still on a
// drawing, then an eased ~1.8 s fly onto the part being talked about and back. The life is in the drawing: the baby breathes
// and kicks, the clock hand wanders, the curtains open, the hormone specks flow.
var Z = BN, BC = Z.C;
function pp() { return paper() + Z.DEFS + (window.BR && BR.DEFS ? BR.DEFS : ""); }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function day(inner, op) { return Z.room() + Z.windowBox(90, 80, 200, 200, { open: op == null ? 1 : op }) + inner; }
function night(inner, op, sh) { return Z.room() + Z.windowBox(90, 80, 200, 200, { night: 1, open: op == null ? .35 : op }) + Z.nightShade(sh == null ? .5 : sh) + inner; }
function bigCot(x, bo) { return Z.cot(x, 338, 1.35, bo || {}); }
function zzz(x, y, t) { var s = ""; for (var i = 0; i < 3; i++) { var p = (t * .4 + i / 3) % 1; s += '<text x="' + f(x + p * 40 + i * 6) + '" y="' + f(y - p * 80) + '" style="font:800 ' + f(20 + p * 16) + 'px Noto Serif;fill:' + BLUE + '" opacity="' + Math.sin(p * Math.PI).toFixed(2) + '">z</text>'; } return s; }
function arcs(x, y, r0, n, col, dir, t) { var s = ""; for (var i = 0; i < n; i++) { var r = r0 + i * 18, op = (1 - i / n * .6) * (.6 + .4 * Math.sin(t * 4 - i)); s += '<path d="M' + x + ' ' + f(y - r * .6) + ' A' + r + ' ' + r + ' 0 0 ' + (dir > 0 ? 1 : 0) + ' ' + x + ' ' + f(y + r * .6) + '" transform="translate(' + f(dir * r * .4) + ' 0)" stroke="' + col + '" stroke-width="3" fill="none" opacity="' + f(op) + '" stroke-linecap="round"/>'; } return s; }
function arrowR(x1, y, x2, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var xe = lerp(x1, x2, k); return '<path d="M' + x1 + ' ' + y + ' H' + f(xe - 14) + '" stroke="' + (col || INK) + '" stroke-width="4"/><path d="M' + f(xe - 18) + ' ' + (y - 10) + ' L' + f(xe) + ' ' + y + ' L' + f(xe - 18) + ' ' + (y + 10) + ' Z" fill="' + (col || INK) + '"/>'; }
// a point of the traced head cut (image px) on the panel
function hp(x, y, s, ix, iy) { return [x + ix * .5 * s, y + iy * .5 * s]; }
function labH(H, ix, iy, lx, ly, txt, col, k, sz) { var p = hp(H[0], H[1], H[2], ix, iy); return label(p[0], p[1], lx, ly, txt, col, k, sz || 24); }
var HD = [70, 150, .98];                                   // the adult head cut, as approved
function head(o) { return Z.headCut(Object.assign({ x: HD[0], y: HD[1], s: HD[2] }, o)); }
var SCNp = hp(HD[0], HD[1], HD[2], 405, 402), PINp = hp(HD[0], HD[1], HD[2], 640, 370);
// the baby head cut with the unset dial inset (approved panel 6)
var HB = [70, 190, .98];
function babyHead(t, k) { return Z.headCut({ x: HB[0], y: HB[1], s: HB[2], baby: 1, scn: 0 }) + G("", '<circle cx="510" cy="130" r="92" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/>' + Z.dial(510, 130, 74, { set: 0 }), k == null ? 1 : k); }
// the tired mother in the night room (approved panel 2)
function tiredMom(t) { return PERSON.front({ x: 500, y: 470, s: .95, outfit: "woman", breath: (Math.sin(t * 1.4) + 1) / 2, face: { eyes: .35 + .1 * Math.sin(t * .7), tired: true, brows: "worried", mouth: "neutral" }, slump: .4, arms: [{ rel: [-10, 120], hand: "relaxed" }, { to: [518, 300], bend: 1, hand: "relaxed" }], head: { tilt: -6 + 2 * Math.sin(t * .8) } }).svg; }

// 3 · «قبل ما نشرح… قاعدة صغيرة… خليكي فاكراها» — a clock that is set, the idea we need first
shot(3, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dial(320, 360, 200, { set: 1, ang: -1.2 + .05 * Math.sin(t) }) + chip("قاعدة صغيرة", 320, 640, ORANGE, at(u, .6, .3), 28); });
shot([3, 2], fly(W, [320, 360, 1.25], 1.8), function (u, d, t) { return pp() + Z.dial(320, 360, 200, { set: 1, ang: -1.2 + .05 * Math.sin(t) }) + chip("قاعدة صغيرة", 320, 640, ORANGE, 1, 28); });
// 4 · a small clock in every brain, behind the eyes, that sees the light and tells the body day from night
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ light: at(u, .2, 1), scn: 1 }); }, { tr: "in" });
shot([4, 1], fly(W, [SCNp[0] - 60, SCNp[1] + 20, 1.35], 1.8), function (u, d, t) {
  return pp() + head({ light: 1, scn: 1 }) + labH(HD, 405, 402, 330, 90, "الساعة", ORANGE, at(u, .4, .5), 26);
});
shot([4, 2], fly([SCNp[0] - 60, SCNp[1] + 20, 1.35], W, 1.8), function (u, d, t) {
  return pp() + head({ light: 1, scn: 1 }) + labH(HD, 405, 402, 330, 90, "الساعة", ORANGE, 1) + labH(HD, 100, 430, 110, 640, "العين", OLIVE, at(u, .3, .5)) + labH(HD, 280, 440, 330, 700, "عصب العين", MUTE, at(u, .8, .5));
});
shot([4, 4], still(W[0], W[1], W[2]), function (u, d, t) {
  var n = at(u, 0, 1.2);
  return pp() + '<rect width="640" height="786" fill="#2b3550" opacity="' + f(.18 * n) + '"/>' + head({ light: 1 - n, night: n, path: n, scn: 1 }) +
    labH(HD, 405, 402, 150, 90, "الساعة", ORANGE, 1) + labH(HD, 640, 370, 470, 90, "الغدة الصنوبرية", OLIVE, at(u, .6, .5), 22) + labH(HD, 700, 560, 500, 720, "هرمون النوم", BLUE, at(u, 1.1, .5));
});
// 5 · «طب ساعة البيبي فين؟»
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + babyHead(t, at(u, .2, .5)) + q(150, 700, at(u, .3, .3), 110); }, { tr: "out" });
// 6 · the baby is born with the clock not set yet… like a new clock nobody has set
shot(6, fly(W, [420, 280, 1.2], 1.8), function (u, d, t) { return pp() + babyHead(t, 1) + chip("لسه مش مظبوطة", 510, 255, MUTE, at(u, .5, .3), 20); });
shot([6, 2], still(320, 430, 1.05), function (u, d, t) { return pp() + G("", Z.clockBox(300, 500, 1.3), at(u, 0, .4)) + chip("جديدة", 300, 640, ORANGE, at(u, .5, .3), 28); });
// 7 · so day and night feel the same to him
shot(7, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.dial(320, 360, 200, { set: 0 }) + chip("نهار", 200, 650, MUTE, at(u, .2, .3)) + N("=", 320, 666, 48, INK) + chip("ليل", 440, 650, MUTE, at(u, .6, .3));
}, { tr: "out" });
// 8 · in your belly your sleep hormone passed to him through the cord, so he knew night from you
var cordP = [[420, 70], [372, 120], [362, 160], [352, 190], [318, 208], [306, 236], [262, 255], [224, 270]];
function preg(t, flow) { return '<g transform="translate(-60 -10) scale(.92)">' + BR.pregCut({}) + (flow > 0 ? cordP.map(function (p, i) { var pr = (t * .5 + i / cordP.length) % 1, k = Math.floor(pr * (cordP.length - 1)), w = pr * (cordP.length - 1) - k, a = cordP[k], b = cordP[k + 1]; return Z.mel(a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w, 9, flow); }).join("") : "") + '</g>'; }
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + preg(t, 0); });
shot([8, 1], fly(W, [270, 230, 1.35], 1.8), function (u, d, t) { return pp() + preg(t, at(u, .1, .6)) + label(300, 120, 330, 330, "هرمون النوم بتاعك", BLUE, at(u, .5, .5), 22) + label(262, 112, 470, 260, "المشيمة", OLIVE, at(u, 1.0, .5), 22); });
shot([8, 3], fly([270, 230, 1.35], W, 1.8), function (u, d, t) { return pp() + preg(t, 1) + label(300, 120, 330, 330, "هرمون النوم بتاعك", BLUE, 1, 22) + chip("الليل", 480, 680, BLUE, at(u, .4, .3)); });
// 9 · at birth that signal stopped; now his tiny stomach runs the clock, every 2–3 hours
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + preg(t, 1 - at(u, .2, .6)) + cross(300, 180, 1.2, at(u, .5, .5)); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babySide({ x: 40, y: 600, s: 2.3, eyes: 1, mouth: "o", kick: .4 }) + G("", Z.wallClock(130, 170, 80, 0, 0), at(u, .3, .5)); }, { tr: "out" });
shot([9, 3], fly(W, [400, 330, 1.2], 1.8), function (u, d, t) {
  return pp() + Z.babySide({ x: 40, y: 600, s: 2.3, eyes: 1, mouth: "o", kick: .4 }) + Z.wallClock(130, 170, 80, 0, 0) + G("", Z.stomachInset(470, 190, 110) + Z.line([[390, 266], [290, 520]], INK, 1.6), at(u, 0, .5)) + label(480, 214, 560, 360, "المعدة", ORANGE, at(u, .6, .5));
});
function sector(k) { var a = k * Math.PI * 2 / 12 * 3, x = 130 + 80 * Math.sin(a), y = 170 - 80 * Math.cos(a); return k <= 0 ? "" : '<path d="M130 170 L130 90 A80 80 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + f(x) + ' ' + f(y) + ' Z" fill="' + ORANGE + '" opacity=".35"/>'; }
shot([9, 4], fly([400, 330, 1.2], W, 1.8), function (u, d, t) {
  return pp() + Z.babySide({ x: 40, y: 600, s: 2.3, eyes: 1, mouth: "o", kick: .4 }) + Z.stomachInset(470, 190, 110) + Z.line([[390, 266], [290, 520]], INK, 1.6) + Z.wallClock(130, 170, 80, 0, 0) + sector(at(u, .2, 1.2)) + chip("2–3 ساعات", 130, 300, ORANGE, at(u, .8, .3));
});
// 10–11 · the link hook over the stomach drawing, then back to the baby
function stomachScene(t) { return paper() + Z.DEFS + Z.babySide({ x: 40, y: 600, s: 2.3, eyes: 1, mouth: "o", kick: .4 }) + Z.stomachInset(470, 190, 110) + Z.line([[390, 266], [290, 520]], INK, 1.6) + Z.wallClock(130, 170, 80, 0, 0) + sector(1); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(stomachScene(t), u, { phase: "in" }); });
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(stomachScene(t), u, { phase: "out" }); });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dial(320, 360, 200, { set: at(u, .6, .8) > .5 ? 1 : 0, ang: -1.2 }) + q(530, 660, at(u, .1, .3), 110); });
// 12 · bright days, boring nights: the room by day, then by night
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + day(bigCot(20, { eyes: 1 }) + chip("منوّر", 490, 200, ORANGE, at(u, .3, .3), 28)); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(bigCot(20, {}) + chip("ممل", 490, 200, BLUE, at(u, .3, .3), 28) + zzz(250, 400, t), .35, .5 * at(u, 0, .8)); });
// 13 · morning: open the curtains, take him out a little, play with him
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + day(bigCot(20, { eyes: 1, kick: .3 }), at(u, .1, 1.4)) + chip("افتحي الستاير", 420, 380, ORANGE, at(u, .9, .3)); });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + day(Z.momHold({ x: 420, y: 860, s: 1.7, babyEyes: 1, babyMouth: "o", kick: .5 + .3 * Math.sin(t * 2), face: { eyes: 1, look: [-.3, .7], mouth: "grin" } })); }, { tr: "out" });
shot([13, 2], fly(W, [300, 420, 1.3], 1.8), function (u, d, t) { return pp() + day(Z.momHold({ x: 420, y: 860, s: 1.7, babyEyes: 1, babyMouth: "o", kick: .6 + .4 * Math.sin(t * 3), face: { eyes: 1, look: [-.3, .7], mouth: "grin" } })) + chip("العبي معاه", 180, 300, ORANGE, at(u, .8, .3)); });
// 14 · day naps: leave the house noise as it is
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + day(Z.door(470, 600, 300, .55) + bigCot(-170, {}) + zzz(160, 400, t)); }, { tr: "out" });
shot([14, 1], fly(W, [400, 360, 1.25], 1.8), function (u, d, t) { return pp() + day(Z.door(470, 600, 300, .55) + bigCot(-170, {}) + arcs(455, 380, 26, 4, ORANGE, -1, t) + chip("صوت البيت", 520, 230, ORANGE, at(u, .4, .3)) + zzz(160, 400, t)); });
shot([14, 2], fly([400, 360, 1.25], W, 1.8), function (u, d, t) { return pp() + day(Z.door(470, 600, 300, .55) + bigCot(-170, {}) + arcs(455, 380, 26, 4, ORANGE, -1, t) + chip("صوت البيت", 520, 230, ORANGE, 1) + zzz(160, 400, t) + check(160, 250, .9, at(u, .5, .6), OLIVE)); });
// 15 · at night: dim light, a soft voice
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(Z.lamp(120, 596, 1.1, .7) + Z.momHold({ x: 380, y: 860, s: 1.7, babyEyes: 1, face: { eyes: .55, look: [-.3, .8], mouth: "neutral" } })) + chip("نور خفيف", 140, 330, BLUE, at(u, .5, .3)); }, { tr: "out" });
shot([15, 1], fly(W, [300, 330, 1.3], 1.8), function (u, d, t) { return pp() + night(Z.lamp(120, 596, 1.1, .7) + Z.momHold({ x: 380, y: 860, s: 1.7, babyEyes: .6, face: { eyes: .55, look: [-.3, .8], mouth: "neutral" } }) + arcs(320, 270, 12, 2, "#c9d6e0", -1, t)) + chip("صوت واطي", 470, 160, BLUE, at(u, .6, .3)); });
// 16 · feed, change, straight back to bed, no play
shot(16, still(W[0], W[1], W[2]), function (u, d, t) {
  var k1 = at(chunkU(16, 1, u), 0, .4), k2 = at(chunkU(16, 2, u), 0, .4);
  return pp() + Z.milkBottle(110, 470, .8, {}) + T("يرضع", 110, 540, 26, INK, 800) +
    arrowR(170, 380, 230, INK, k1) + G("", Z.diaper(320, 380, .9) + T("يتغيّر", 320, 540, 26, INK, 800), k1) +
    arrowR(420, 380, 470, INK, k2) + G("", Z.place(470, 300, .35, Z.cotBack() + Z.babySide({ x: 120, y: 140, s: .95 }) + Z.cotFront()) + T("سريره", 550, 540, 26, INK, 800), k2);
}, { tr: "out" });
shot([16, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(bigCot(20, {}) + zzz(250, 400, t) + chip("من غير لعب", 440, 200, ORANGE, at(u, .2, .3)) + cross(560, 200, .5, at(u, .5, .5)), .35, .5); });
function chunkU(i, c, u) { return u - (chunkT(i, c) - chunkT(i, 0)); }
function chunkT(i, c) { var l = LN[i], ch = window.CHUNKS[i]; return l.start + (l.end - l.start) * (ch[c] || 0); }
// 17 · like dimming the living-room light: the guests understand the party is over
function salon(u, t, walk) {
  var dim = at(u, .2, 1.2);
  return Z.room() + Z.nightShade(.05 + .3 * dim) + Z.ceilLamp(300, 200, 1, 1 - .65 * dim) + Z.door(470, 600, 330, .7) + PERSON.sofaFront(170, 600, 260, .9) +
    PERSON.side({ x: 400 + walk * 30, y: PERSON.sideHipY({ s: .9 }, 600), s: .9, outfit: "office", face: { eyes: .6, mouth: "smile" }, legs: PERSON.walkPose(t * 2 * walk + 1, .7 * walk).legs, arms: PERSON.walkPose(t * 2 * walk + 1, .7 * walk).arms }).svg +
    PERSON.side({ x: 330 + walk * 30, y: PERSON.sideHipY({ s: .86 }, 600), s: .86, outfit: "womanCasual", face: { eyes: .7, mouth: "smile" }, legs: PERSON.walkPose(t * 2 * walk + 2.6, .7 * walk).legs, arms: PERSON.walkPose(t * 2 * walk + 2.6, .7 * walk).arms }).svg;
}
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + salon(u, t, 0) + label(300, 230, 150, 110, "نور الصالة", ORANGE, at(u, .4, .5)); });
shot([17, 1], fly(W, [420, 470, 1.25], 1.8), function (u, d, t) { return pp() + salon(9, t, at(u, 0, .6)) + chip("السهرة خلصت", 470, 220, ORANGE, at(u, 1.4, .3)); });
// 18 · start his day at the same time, with the room bright
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + day(Z.wallClock(490, 150, 60, 7, 0, { col: ORANGE }) + bigCot(20, { eyes: at(u, .4, .6), kick: .3 })) + chip("7 الصبح", 490, 255, ORANGE, at(u, .5, .3)); }, { tr: "out" });
shot([18, 1], fly(W, [470, 200, 1.6], 1.8), function (u, d, t) { return pp() + day(Z.wallClock(490, 150, 60, 7, 0, { col: ORANGE }) + bigCot(20, { eyes: 1, kick: .3 })) + chip("7 الصبح", 490, 255, ORANGE, 1) + chip("كل يوم", 490, 320, INK, at(u, .6, .3), 20); });
shot([18, 2], fly([470, 200, 1.6], W, 1.8), function (u, d, t) { return pp() + day(Z.wallClock(490, 150, 60, 7, 0, { col: ORANGE }) + bigCot(20, { eyes: 1, kick: .5 })) + chip("7 الصبح", 490, 255, ORANGE, 1); });
// 19 · «طب ده بيعمل إيه جوه دماغه؟»
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.headCut({ x: HB[0], y: HB[1], s: HB[2], baby: 1, scn: 1 }) + q(530, 680, at(u, .2, .3), 110); }, { tr: "in" });
// 20 · daylight wakes the clock; the dark teaches his body to make the sleep hormone on its own
function split20(u, t, kn) { return '<rect x="0" y="393" width="640" height="393" fill="#2b3550" opacity=".22"/>' + Z.headCut({ x: 150, y: 20, s: .62, baby: 1, light: 1, scn: 1 }) + G("", Z.headCut({ x: 150, y: 412, s: .62, baby: 1, night: 1, path: 1, scn: .8 }), kn) + chip("نهار", 80, 50, "#c9922f", 1) + chip("ليل", 80, 440, BLUE, kn) + Z.line([[0, 393], [640, 393]], INK, 2); }
shot(20, camPath([320, 393, 1], [[.2, 1.8, [330, 200, 1.45]]]), function (u, d, t) { return pp() + split20(u, t, 0) + label(150 + 405 * .31, 20 + 402 * .31, 480, 90, "الساعة صحيت", ORANGE, at(u, 1.6, .5), 22); });
shot([20, 1], fly([330, 200, 1.45], [330, 590, 1.45], 1.8), function (u, d, t) { return pp() + split20(u, t, at(u, 0, .6)); });
shot([20, 2], fly([330, 590, 1.45], W, 1.8), function (u, d, t) { return pp() + split20(u, t, 1) + label(150 + 700 * .31, 412 + 560 * .31, 420, 740, "هرمون النوم", BLUE, at(u, .4, .5), 22); });
// 21 · the myth: keep him awake all day so he sleeps better at night… no: overtired, he wakes more
function awakeDay(t) { return day(bigCot(20, { eyes: 1, kick: .6 + .3 * Math.sin(t * 2.5), arm: "up", mouth: "o" })); }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + awakeDay(t) + chip("صاحي طول النهار", 450, 330, MUTE, at(u, .5, .3), 22); }, { tr: "out" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + awakeDay(t) + chip("صاحي طول النهار", 450, 330, MUTE, 1, 22) + chip("= نوم أحسن؟", 450, 400, MUTE, at(u, .2, .3), 22); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + awakeDay(t) + chip("صاحي طول النهار", 450, 330, MUTE, 1, 22) + chip("= نوم أحسن؟", 450, 400, MUTE, 1, 22) + cross(450, 365, 1.6, at(u, 0, .5)); });
shot([21, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(tiredMom(t) + bigCot(-150, { eyes: 0, mouth: "cry", kick: .8 + .2 * Math.sin(t * 4), arm: "up" })) + chip("تعبان زيادة", 200, 200, ORANGE, at(u, .3, .3)); }, { tr: "out" });
// 22 · he will still wake to feed at night, that's normal — but a boring night puts him back to sleep faster
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(Z.lamp(120, 596, 1.1, .7) + Z.momHold({ x: 380, y: 860, s: 1.7, bottle: 1, babyEyes: 1, face: { eyes: .55, look: [-.3, .8], mouth: "neutral" } })); }, { tr: "out" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(Z.lamp(120, 596, 1.1, .7) + Z.momHold({ x: 380, y: 860, s: 1.7, bottle: 1, babyEyes: .7, face: { eyes: .55, look: [-.3, .8], mouth: "smile" } })) + chip("طبيعي", 170, 230, OLIVE, at(u, .2, .3)) + check(280, 230, .6, at(u, .5, .5), OLIVE); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + night(bigCot(20, { eyes: 1 - at(u, .3, 1.5) }) + zzz(250, 400, t), .35, .5); });
shot([22, 3], fly(W, [250, 420, 1.35], 1.8), function (u, d, t) { return pp() + night(bigCot(20, {}) + zzz(250, 400, t), .35, .5) + chip("أسرع", 470, 200, BLUE, at(u, .4, .3)); });
// 23 · bottom line: light and play by day, dark and calm by night, the same start time, and around month 3 the clock sets
var TIPS = [["نور ولعب بالنهار", "#c9922f"], ["ضلمة وهدوء بالليل", BLUE], ["نفس ميعاد الصحيان", ORANGE]];
function tips(i, u0) { var s = ""; for (var k = 0; k <= i; k++) s += chip(TIPS[k][0], 340, 540 + k * 70, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 24) + check(120, 540 + k * 70, .5, k === i ? at(u0, .2, .5) : 1, INK); return s; }
function dialDN(t) { return Z.dial(320, 260, 170, { set: 1, ang: -1.2 + .6 * Math.sin(t * .4) }); }
shot(23, still(320, 393, 1), function (u, d, t) { return pp() + dialDN(t); }, { tr: "out" });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return pp() + dialDN(t) + tips(0, u); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return pp() + dialDN(t) + tips(1, u); });
shot([23, 3], still(320, 393, 1), function (u, d, t) { return pp() + dialDN(t) + tips(2, u); });
function charts(k) { return Z.sleepChart(70, 110, 500, 240, { k: 0, rows: 8 }) + G("", Z.sleepChart(70, 440, 500, 240, { k: 1, rows: 8 }), k) + chip("أول أسبوع", 320, 80, MUTE, 1) + chip("الشهر التالت", 320, 410, ORANGE, k) +
  T("6 م", 70, 378, 18, INK, 700, "start") + T("6 ص", 320, 378, 18, INK, 700) + T("6 م", 570, 378, 18, INK, 700, "end"); }
shot([23, 4], still(320, 393, 1), function (u, d, t) { return pp() + charts(0); }, { tr: "in" });
shot([23, 5], fly(W, [320, 500, 1.1], 1.8), function (u, d, t) { return pp() + charts(at(u, 0, .8)); });
// 24 · the oddest: your night milk carries the sleep hormone; day milk almost none
function milk(t, kn) { return '<rect x="320" y="0" width="320" height="786" fill="#2b3550" opacity=".2"/>' + Z.milkBottle(170, 640, 1.35, {}) + G("", Z.milkBottle(470, 640, 1.35, { night: 1 }), kn) + Z.dial(170, 120, 50, { set: 1, ang: -1.9 }) + G("", Z.dial(470, 120, 50, { set: 1, ang: 1.3 }), kn); }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + milk(t, at(u, .2, .6)) + chip("لبن الليل", 470, 230, BLUE, at(u, .6, .3)); }, { tr: "out" });
shot([24, 1], fly(W, [470, 470, 1.4], 1.8), function (u, d, t) { return pp() + milk(t, 1) + chip("لبن الليل", 470, 230, BLUE, 1) + label(470, 470, 560, 360, "هرمون النوم", BLUE, at(u, .6, .5), 24); });
shot([24, 2], fly([470, 470, 1.4], [170, 470, 1.4], 1.8), function (u, d, t) { return pp() + milk(t, 1) + chip("لبن النهار", 170, 230, "#c9922f", at(u, .6, .3)); });
shot([24, 3], fly([170, 470, 1.4], W, 1.8), function (u, d, t) { return pp() + milk(t, 1) + chip("لبن النهار", 170, 230, "#c9922f", 1) + chip("لبن الليل", 470, 230, BLUE, 1) + chip("تقريبًا مفيش", 170, 300, MUTE, at(u, .3, .3), 20); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: asleep all day in the sunny room, clock at one. line 1: night, clock at two, the baby kicking, the tired mother
  var s = Z.DEFS + '<g transform="translate(-16 0) scale(1)">';
  if (li === 0) s += day(Z.wallClock(490, 150, 60, 1, 0) + bigCot(20, {}) + zzz(250, 400, t));
  else s += night(Z.lamp(590, 596, 1.1, .9) + Z.wallClock(490, 150, 60, 2, 0) + tiredMom(t) + bigCot(-150, { eyes: 1, mouth: "o", kick: .7 + .3 * Math.sin(t * 3), arm: "up" }));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.dial(90, 150, 70, { set: 0 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.place(0, 0, .72, Z.headCut({ x: 0, y: 0, s: .62, baby: 1, light: 1, scn: 1 })) +
    Z.place(270, 30, .5, Z.cotBack() + Z.babySide({ x: 120, y: 98, s: .95 }) + Z.cotFront()) + Z.milkBottle(560, 240, .45, { night: 1 }) +
    callout("1", 150, 70, ease(u / .3)) + callout("2", 30, 140, ease(u / .3 - .5)) + callout("3", 420, 40, ease(u / .3 - 1)) + callout("4", 560, 150, ease(u / .3 - 1.5));
};
