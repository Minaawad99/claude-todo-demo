// ── «ليه ممنوع تغسلي المهبل من جوه؟» — shots. Drawings in draw.js (DC.*). People: the traced-people casts (RIG.draw,
// videos/_templates/people-traced): the woman in six poses, the woman doctor, the guards. One pose per shot; a new pose
// comes in with the shot's crossfade and plays its motion (lift, jolt, blink) from the shot's start.
// Camera: still frames and eased ~1.8 s flies (the user's rule: the frame never shakes); the life is in the drawing.
// a bit more life than the rig's own defaults (breath and a slow sway), so held shots never freeze
function alive(R, o) { var m = R.motion || {}; return Object.assign({ motion: { breath: Math.max(m.breath || 0, .012), sway: m.sway || 1.1 } }, o || {}); }
function woman(pose, u, x, y, h, o) { var R = CAST["woman-casual"][pose]; return RIG.draw(R, u, Object.assign({ x: x, y: y, h: h }, alive(R, o))); }
function doctor(u, x, y, h, o) { var R = CAST["doctor-f"].explains; return RIG.draw(R, u, Object.assign({ x: x, y: y, h: h }, alive(R, o))); }
function pelvis(o, sc) { return G("translate(320 300) scale(" + (sc || .9) + ")", DC.pelvis(Object.assign({ t: window.__t }, o))); }
function wall(o) { return DC.wall(Object.assign({ t: window.__t }, o)); }
function box(x, y, s, inner, k) { return iconBox(x, y, s, inner, k); }
function douche(x, y, sc, a) { return DC.douche(x, y, sc, a, { t: window.__t, spray: false }); }
var PV = [320, 393, 1], PVV = [320, 470, 1.5], WL = [320, 393, 1], WLZ = [330, 330, 1.6];

// 4 · the vagina cleans itself, like the eye
shot(4, still(PV[0], PV[1], PV[2]), function (u, d, t) {
  return paper() + appear(at(u, 0, .6), pelvis({ hl: "vagina" })) + label(340, 560, 470, 640, "المهبل", ORANGE, at(u, .5, .5), 26) +
    label(340, 290, 470, 150, "الرحم", OLIVE, at(u, 1.0, .5), 22) + label(490, 245, 580, 90, "الأنابيب", OLIVE, at(u, 1.4, .5), 20);
});
shot([4, 2], still(PV[0], PV[1], PV[2]), function (u, d, t) {
  return paper() + pelvis({ hl: "vagina" }) + label(340, 560, 470, 640, "المهبل", ORANGE, 1, 26) + box(520, 110, 170, DC.eye(t, false), at(u, 0, .3));
});
// 5 · the eye washes itself with tears; the vagina sends discharge out with the old cells and germs
shot(5, still(PV[0], PV[1], PV[2]), function (u, d, t) { return paper() + pelvis({ hl: "vagina" }) + box(520, 110, 170, DC.eye(t, true), 1); });
shot([5, 2], fly(PV, PVV, 1.8), function (u, d, t) {
  return paper() + pelvis({ hl: "vagina", flow: at(u, .3, 1.2) }) + box(520, 110, 170, DC.eye(t, true), 1 - at(u, 0, .4));
});
shot([5, 3], still(PVV[0], PVV[1], PVV[2]), function (u, d, t) {
  return paper() + pelvis({ hl: "vagina", flow: 1 }) + label(330, 600, 200, 660, "إفرازات لبره", BLUE, at(u, .2, .5), 15) +
    label(300, 520, 180, 470, "خلايا قديمة", INK, at(u, 1.0, .5), 13);
});
// 6 · who protects it? an army of good bacteria: lactobacilli — fly into the wall
shot(6, fly(PVV, [320, 560, 2.6], 1.8), function (u, d, t) { return paper() + pelvis({ hl: "vagina", flow: 1 }); });
shot([6, 1], still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: at(u, .1, 1.4), eat: 0 }) + (u > 1.2 ? label(330, 300, 470, 140, "لاكتوباسيلس", OLIVE, at(u, 1.2, .5), 22) : "");
}, { tr: "in" });
// 7 · the same family as the bacteria that make yogurt
shot(7, still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: 1 }) + label(330, 300, 470, 140, "لاكتوباسيلس", OLIVE, 1, 22) + box(110, 110, 150, G("scale(1.1)", DC.yogurt()), at(u, .2, .3));
});
// 8 · they eat sugar stored in the wall and give out lactic acid
shot(8, fly(WL, WLZ, 1.8), function (u, d, t) { return paper() + wall({ rods: 1, eat: at(u, 1.2, 1.5) }) + label(372, 486, 480, 420, "سكر متخزن", "#9a7420", at(u, 1.6, .5), 16); });
shot([8, 3], still(WLZ[0], WLZ[1], WLZ[2]), function (u, d, t) {
  return paper() + wall({ rods: 1, eat: 1, acid: at(u, .1, 1.2) }) + label(372, 486, 480, 420, "سكر متخزن", "#9a7420", 1, 16) + tag("حمض اللاكتيك", 330, 205, at(u, .3, .3), 14, BLUE);
});
// 9 · so the place stays acidic all the time — the pH ruler
shot(9, still(320, 393, 1), function (u, d, t) {
  return paper() + DC.phScale(40, 420, 560, at(u, 0, 1.0), { marks: [{ v: 4.1, txt: "المهبل", col: ORANGE, k: at(u, 1.0, .4) }, { v: 7, txt: "متعادل", col: INK, k: at(u, 1.3, .4) }], band: at(u, 1.1, .4) }) +
    T("حمضي", 120, 560, 26, BLUE, 800) + T("قلوي", 520, 560, 26, "#535c92", 800) + G("", N("pH", 320, 300, 64, INK), at(u, .2, .4));
});
// 10 · the acidity is the wall: harmful germs can't live in it
shot(10, still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: 1, eat: 1, acid: 1, bad: 1, kill: at(u, .6, d) }) + tag("السور", 470, 90, at(u, 0, .3), 26, OLIVE);
});
// 11 · so what happens when you wash inside? — she asks; the douche bulb
shot(11, still(320, 393, 1), function (u, d, t) {
  return paper() + woman("asks", u, 230, 760, 700) + box(520, 150, 190, douche(-10, 30, .55, 60), at(u, .4, .3)) + G("", T("؟", 520, 330, 110, ORANGE, 800), at(u, 1.0, .3));
});
// 12 · water and soap sweep the good bacteria away, and the acidity drops
shot(12, still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: 1, acid: 1 - .5 * at(u, .3, d), wash: at(u, .3, d) }) + G("translate(70 380)", douche(60, 0, 1.0, 60));
});
shot([12, 1], still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: 1 - .8 * at(u, 0, d), acid: .5, wash: .6 + .4 * at(u, 0, d) }) + G("translate(70 380)", douche(60, 0, 1.0, 60)) + tag("الحموضة تقل", 430, 90, at(u, 1.0, .3), 20, ORANGE);
});
// 13 · like chasing the guards out of the house and leaving the door open
shot(13, still(320, 420, 1), function (u, d, t) { return paper() + DC.house({ t: t, out: 0, door: 0 }); });
shot([13, 1], still(320, 420, 1), function (u, d, t) { return paper() + DC.house({ t: t, out: at(u, .1, 2.0), door: 0 }); });
shot([13, 2], still(320, 420, 1), function (u, d, t) { return paper() + DC.house({ t: t, out: 1, door: at(u, .1, .8) }) + tag("الباب مفتوح", 320, 150, at(u, .5, .3), 22, ORANGE); });
// 14 · so the harmful ones come in and multiply; the smell and the strange discharge
shot(14, still(320, 420, 1), function (u, d, t) { return paper() + DC.house({ t: t, out: 1, door: 1, germs: at(u, 0, d + 1) }); });
shot([14, 2], still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: .1, bad: 1, grow: at(u, 0, d), wash: 1, calm: true }) + tag("ريحة وإفرازات غريبة", 320, 90, at(u, .2, .3), 22, ORANGE);
});
// 15 · and then? the douche itself pushes the germs up, to the uterus and the tubes
shot(15, still(PV[0], PV[1], PV[2]), function (u, d, t) { return paper() + pelvis({ germs: at(u, .3, 1.2) * .3, jet: at(u, .5, 1) }) + T("؟", 540, 140, 100, ORANGE, 800); });
shot([15, 2], still(PV[0], PV[1], PV[2]), function (u, d, t) {
  return paper() + pelvis({ germs: .3 + .7 * at(u, 0, d + 1), jet: 1 }) + arrow(320, 520, 320, 330, ORANGE, 5, at(u, .1, .6)) + label(340, 290, 470, 150, "الرحم", OLIVE, at(u, .8, .4), 22) + label(490, 245, 580, 90, "الأنابيب", OLIVE, at(u, 1.2, .4), 20);
});
// 16 · studies: with douching, the risk of pelvic infection goes up about 70% — she is shocked; the bars
shot(16, still(320, 393, 1), function (u, d, t) { return paper() + woman("shocked", u, 320, 760, 700); });
shot([16, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + G("translate(-20 30)", DC.bars(120, 600, at(u, 0, .6), at(u, .6, 1.4))) + G("", N("+70%", 400, 210, 92, ORANGE), at(u, 1.6, .4));
});
// 17 · the infection can close the tubes and make pregnancy hard later — her belly pain, then the tubes closing
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + woman("belly-pain", u, 320, 760, 700); });
shot([17, 1], still(PV[0], PV[1], PV[2]), function (u, d, t) {
  return paper() + pelvis({ germs: 1, infl: at(u, 0, .8), block: at(u, .6, .8), egg: at(u, 1.0, .6) }) + label(470, 240, 560, 120, "التهاب", ORANGE, at(u, .4, .4), 22) + label(440, 245, 380, 120, "انسداد", INK, at(u, 1.0, .4), 18);
});
// 18 · how do I clean then? outside only, lukewarm water, no perfumed soap
shot(18, still(320, 393, 1), function (u, d, t) {
  return paper() + woman("thumbs-up", u, 200, 760, 700) + box(500, 150, 200, DC.tap(t), at(u, .6, .3)) + G("", T("مية فاترة", 500, 290, 22, OLIVE, 800), at(u, 1.0, .3));
});
shot([18, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + woman("thumbs-up", u + 3, 200, 760, 700) + box(500, 150, 200, DC.tap(t), 1) + T("مية فاترة", 500, 290, 22, OLIVE, 800) +
    box(500, 430, 170, '<rect x="-36" y="-28" width="72" height="56" rx="14" fill="#e8c7d6" stroke="' + INK + '" stroke-width="2.2"/>' + T("معطر", 0, 8, 18, INK, 800), at(u, .1, .3)) + cross(500, 430, 1.1, at(u, .5, .5));
});
// 19 · cotton underwear, changed every day
shot(19, still(320, 393, 1), function (u, d, t) {
  return paper() + box(320, 330, 300, G("scale(1.5)", DC.pants(t)), at(u, 0, .3)) + G("", T("قطن", 320, 540, 34, OLIVE, 800), at(u, .5, .3)) + G("", T("كل يوم", 320, 600, 26, INK, 800), at(u, 1.4, .3)) + check(440, 210, 1, at(u, 1.6, .4), OLIVE);
});
// 20 · always dry from front to back, so bacteria from the back don't come forward
shot(20, still(320, 393, 1), function (u, d, t) {
  return paper() + box(320, 330, 320, T("قدام", 100, -70, 34, INK, 800) + T("ورا", -100, -70, 34, INK, 800) + arrow(80, 10, -80, 10, OLIVE, 8, at(u, .4, .8)) + check(0, 100, 1.2, at(u, 1.2, .4), OLIVE), at(u, 0, .3)) +
    G("translate(320 620)", G("scale(1.2)", DC.roll()), at(u, .3, .3));
});
shot([20, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + box(320, 330, 320, T("قدام", 100, -70, 34, INK, 800) + T("ورا", -100, -70, 34, INK, 800) + arrow(-80, 10, 80, 10, ORANGE, 8, at(u, .2, .8)) + cross(0, 100, 1.2, at(u, 1.0, .5)) +
    germClump(-110, 40, t), 1) + G("translate(320 620)", G("scale(1.2)", DC.roll()));
});
function germClump(x, y, t) { return DC.germClump(x, y, 4, .7, t, 3); }
// 21 · a bad smell, itching or discharge of a changed colour: go to a doctor
shot(21, still(320, 393, 1), function (u, d, t) {
  return paper() + tag("ريحة وحشة", 460, 150, at(u, .1, .3), 22, ORANGE) + tag("هرش", 460, 230, at(u, .7, .3), 22, ORANGE) + tag("لون متغير", 460, 310, at(u, 1.3, .3), 22, ORANGE) + woman("shy", u, 180, 760, 680);
});
shot([21, 3], still(320, 393, 1), function (u, d, t) { return paper() + doctor(u, 320, 760, 700); });
// 22 · many think any light smell means it isn't clean. No.
shot(22, still(320, 393, 1), function (u, d, t) {
  return paper() + woman("shy", u, 210, 760, 700) + box(500, 170, 190, DC.nose(t, false), at(u, .3, .3)) + G("", T("لأ.", 500, 380, 70, ORANGE, 800), at(u, Math.max(.5, d - 1.0), .3));
});
// 23 · it's a natural smell, not dirt
shot(23, still(320, 393, 1), function (u, d, t) {
  return paper() + woman("thumbs-up", u, 210, 760, 700) + box(500, 170, 190, DC.nose(t, true), 1) + check(500, 360, 1.2, at(u, .2, .4), OLIVE) + G("", T("طبيعي", 500, 450, 30, OLIVE, 800), at(u, .5, .3));
});
// 24 · bottom line: it cleans itself, the good bacteria guard it, washing inside chases them out — numbered on the wall
shot(24, still(WL[0], WL[1], WL[2]), function (u, d, t) { return paper() + wall({ rods: 1, acid: 1 }) + callout("1", 520, 120, at(u, .3, .3), 22); });
shot([24, 2], still(WL[0], WL[1], WL[2]), function (u, d, t) { return paper() + wall({ rods: 1, acid: 1 }) + callout("1", 520, 120, 1, 22) + tag("حراسه", 380, 200, at(u, 0, .4), 26, OLIVE) + callout("2", 520, 200, at(u, .2, .3), 22); });
shot([24, 3], still(WL[0], WL[1], WL[2]), function (u, d, t) {
  return paper() + wall({ rods: 1 - .8 * at(u, .4, d), acid: 1 - .5 * at(u, .4, d), wash: at(u, .4, d) }) + G("translate(70 380)", douche(60, 0, 1.0, 60)) + callout("1", 520, 120, 1, 22) + callout("2", 520, 200, 1, 22) + callout("3", 520, 280, at(u, .2, .3), 22);
});
// 25 · the oddest: it's more acidic than the cup of coffee you drink — and that is exactly what protects you
shot(25, still(320, 393, 1), function (u, d, t) {
  return paper() + box(170, 200, 220, G("scale(1.25)", DC.coffee(t)), at(u, 0, .3)) + DC.phScale(40, 470, 560, 1, { marks: [{ v: 4.1, txt: "المهبل", col: ORANGE, k: at(u, .6, .4) }, { v: 5, txt: "القهوة", col: INK, k: at(u, 1.2, .4), dy: 34 }] });
});
shot([25, 3], still(320, 393, 1), function (u, d, t) { return paper() + wall({ rods: 1, acid: 1, bad: 1, kill: at(u, .2, d) }) + check(520, 120, 1.2, at(u, .4, .4), OLIVE); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: she asks (the douche bulb crossed). line 1: shocked — a catastrophe. line 2: years later, the negative test
  var u = t - LN[li].start, s = "";
  if (li === 0) s += woman("asks", u + .9, 210, 655, 640) + box(470, 170, 200, douche(-10, 30, .6, 60), 1) + cross(470, 170, 1.3, ease((u - .4) / .5));
  if (li === 1) s += woman("shocked", u, 300, 655, 640);
  if (li === 2) s += woman("hook-test", u, 200, 655, 640) + box(470, 130, 170, DC.calendar("بعد سنين"), ease(u / .3)) +
    inset(470, 380, 92, G("translate(-40 0) scale(3.2)", DC.test(true)), ease((u - .7) / .3)) + G("", T("خط واحد", 470, 505, 24, ORANGE, 800), ease((u - 1.0) / .3));
  return s;
};
SCENE.bumper = function (u, t) { return G("translate(80 140) scale(.62)", DC.douche(0, 0, 1, 60, { t: t, spray: false })); };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(30 -40) scale(.48)">' + DC.wall({ t: t, rods: 1, acid: 1 }) + '</g>' + '<g transform="translate(330 0) scale(.48)">' + DC.wall({ t: t, rods: .2, wash: 1, bad: 1, grow: 1, calm: true }) + DC.douche(130, 380, 1, 60, { t: t, spray: false }) + '</g>' +
    callout("1", 190, 70, ease(u / .3)) + callout("2", 120, 170, ease(u / .3 - .5)) + callout("3", 480, 120, ease(u / .3 - 1)) + callout("4", 420, 220, ease(u / .3 - 1.5));
};
