// ── «الفرخة اللي على الرخامة» — shots. Drawings in draw.js (CK.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing while parts change, then flies (~1.8 s) in or out.
// The simulation view (the chicken cut in half, three numbers over it) carries most of the episode; the clock runs inside it.
var W = [320, 393, 1], CUT = [320, 470, 1.9], ICEZ = [300, 470, 1.6];
function hm(h) { var H = Math.floor(h), M = Math.floor((h - H) * 60 + 1e-6); return (H < 10 ? "0" : "") + H + ":" + (M < 10 ? "0" : "") + M; }
function chickenOnCounter(o) { o = o || {}; var s = o.s || .62; return CK.plate(330, 452, 230, { drip: o.drip }) + CK.chicken(330, 452 - 56 * s + 2, s, { ice: o.ice == null ? 1 : o.ice, heat: o.heat }); }
function kit(h, o) { o = o || {}; return paper() + CK.kitchen({ h: h, night: o.night }) + chickenOnCounter(o); }
function cut(h, o) { o = o || {}; h = h + (window.__t % 40) * .004; var st = o.st || CK.sim(h); return paper() + CK.readout(320, 160, st, o.time || hm(h), o.labels) + CK.cutChicken(320, 470, 1.9, st, { arrows: o.arrows, probe: 1 }) + (o.noLegend ? "" : CK.legend(320, 735)); }
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 15 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-21" width="' + w + '" height="42" rx="8" fill="' + col + '"/>' + T(txt, 0, 9, 22, "#fbf8f1", 800)); }
function mom(face, arms, x, y, s) { return PERSON.front({ x: x || 250, y: y || 548, s: s || 1.45, breath: .5 + .5 * Math.sin(window.__t * 1.6), outfit: { base: "woman", over: "apron", colors: { apron: "#f4f2ec" } }, face: face, arms: arms }).svg; }
var MOM_HOLD = [{ to: [240, 456], hand: "relaxed", bend: -1 }, { to: [420, 456], hand: "relaxed", bend: 1 }];

// 4 · «قبل ما نشرح… قاعدة صغيرة» — an empty thermometer
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + appear(at(u, 0, .6), CK.thermo(300, 110, 480, {})) + T("قاعدة", 470, 150, 40, OLIVE, 800); });
// 5 · bacteria asleep in the ice… they wake from 8 to 63: the danger zone
shot(5, still(320, 393, 1), function (u, d, t) { return paper() + CK.sleepers(320, 330, 1.6, false) + T("بتنام… مش بتموت", 320, 560, 34, BLUE, 800); });
shot([5, 2], still(320, 393, 1), function (u, d, t) { return paper() + CK.thermo(300, 110, 480, { danger: at(u, .1, 1) }) + G("translate(500 380)", CK.colony(0, 0, 3, 1, 4), at(u, .6, .4)); });
shot([5, 4], still(320, 393, 1), function (u, d, t) { return paper() + CK.thermo(300, 110, 480, { danger: 1 }) + G("translate(500 380)", CK.colony(0, 0, 3, 1, 4)) + tag("منطقة الخطر", 170, 330, at(u, .1, .3), 24, ORANGE); });
// 6 · what happens to it on the counter? cut it in two
shot(6, still(320, 393, 1), function (u, d, t) { return kit(8.0); });
shot([6, 2], fly(W, [330, 420, 2.2], 1.8), function (u, d, t) { return kit(8.0) + draw("M170 " + 414 + " H490", at(u, 1.2, .6), ORANGE, 4, ' stroke-dasharray="12 8"'); });
// 7 · 08:00 — the chicken −18, the kitchen 20
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return cut(8, { arrows: 1 }); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { return cut(8, { arrows: 1 }) + chip("المطبخ 20°", 320, 290, ORANGE, at(u, .1, .3)); });
// 8 · heat comes in from outside… like a plate of rice in the microwave
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { var h = lerp(8, 10, at(u, 0, d + 2)); return cut(h, { arrows: 1 }); });
shot([8, 2], still(W[0], W[1], W[2]), function (u, d, t) { var h = lerp(9.4, 10.2, at(u, 0, d + 1)); return cut(h, { arrows: 1 }) + iconBox(510, 300, 190, G("translate(0 20) scale(.8)", CK.ricePlate(0, 0, 1)), at(u, .1, .3)); });
// 9 · why does the middle lag? melting ice soaks the heat up and stays at 0 until it has all melted
shot(9, fly(W, ICEZ, 1.8), function (u, d, t) { return cut(10.6, { arrows: 1 }); });
shot([9, 2], still(ICEZ[0], ICEZ[1], ICEZ[2]), function (u, d, t) {
  return cut(10.6, { arrows: 1 }) + iconBox(470, 370, 170, CK.iceCube(-10, 40, .9, .25 * at(u, 0, d)) + arrow(-70, -40, -30, 0, ORANGE, 4, at(u, .1, .4)) + arrow(70, -50, 30, -10, ORANGE, 4, at(u, .3, .4)) + N("0°", 0, -46, 26, BLUE), at(u, 0, .3));
});
// 10 · while there's ice the middle stays below zero; the outside doesn't
shot(10, fly(ICEZ, W, 1.8), function (u, d, t) { return cut(lerp(10.6, 11.6, at(u, 0, d + 1)), { arrows: 1 }); });
shot([10, 2], still(W[0], W[1], W[2]), function (u, d, t) { return cut(11.65, { arrows: 1 }) + G("", '<rect x="420" y="108" width="140" height="70" rx="10" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>', at(u, 0, .3)); });
// 11 · 12:07 — the skin passes 8 °C: the danger zone. The middle is still −6
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return cut(lerp(11.7, 12.12, at(u, 0, d)), { arrows: 1 }); });
shot([11, 2], fly(W, [400, 440, 1.7], 1.8), function (u, d, t) { return cut(12.12, { arrows: 1 }) + chip("منطقة الخطر", 470, 300, ORANGE, at(u, 1.2, .3)); });
shot([11, 3], fly([400, 440, 1.7], W, 1.8), function (u, d, t) { return cut(12.2, { arrows: 1 }) + G("", '<rect x="60" y="108" width="140" height="70" rx="10" fill="none" stroke="' + BLUE + '" stroke-width="3"/>', at(u, 1, .3)); });
// 12 · here the bacteria start doubling, about every 20 minutes
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return cut(12.3, { arrows: 1 }) + inset(470, 360, 120, '<rect x="-130" y="-130" width="260" height="260" fill="' + CK.C.DANGER + '" opacity=".55"/>' + CK.colony(0, 0, 1, 1.4, 1), at(u, 0, .3)) + label(150, 500, 300, 430, "", ORANGE, 1, 1); });
shot([12, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var n = Math.pow(2, Math.min(4, Math.floor(at(u, 0, d) * 4.99))); return cut(12.3, { arrows: 1 }) + inset(470, 360, 120, '<rect x="-130" y="-130" width="260" height="260" fill="' + CK.C.DANGER + '" opacity=".55"/>' + CK.colony(0, 0, n, 1.1, 1), 1) + CK.timer(120, 615, 44, (t * .5) % 1, "20 دقيقة");
});
// 13 · the real surprise waits for you at four o'clock
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.clock(320, 360, 170, lerp(12.3, 15.6, at(u, 0, d + .5))) + T("؟", 540, 200, 120, ORANGE, 800); });
// 14 · bio: the drawing blurs, a hand taps the link
shot(14, still(W[0], W[1], W[2]), function (u, d, t) {
  var tap = (t * .9) % 1, hy = 380 - 18 * Math.max(0, Math.sin(tap * Math.PI));
  return '<g filter="url(#soft)" opacity=".75">' + cut(12.3) + '</g>' + CK.phone(320, 400, 1.3, pop(at(u, 0, .4)), tap < .5 ? tap * 2 : 0) +
    G("", PERSON.hand([360, hy + 120], -Math.PI / 2 - .25, "point", 1, 2.6, PERSON.colors), at(u, .3, .3));
});
// 15 · back to the chicken. 15:55 — the last of the ice melts
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return cut(lerp(14.8, 15.92, at(u, .3, d + 1)), { arrows: 1 }); });
shot([15, 2], fly(W, ICEZ, 1.8), function (u, d, t) { return cut(15.92, { arrows: 1 }) + chip("آخر تلج", 300, 600, BLUE, at(u, 1.2, .3)); });
// 16 · the skin sat in the danger zone for nearly five hours — the day as two curves
shot(16, fly(ICEZ, W, 1.8), function (u, d, t) { return paper() + CK.chart(110, 180, 460, 380, lerp(8, 16, at(u, 0, d + 1.5))); });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.chart(110, 180, 460, 380, 16, {}) + G("", '<circle cx="' + f(240 + 330 * ((t * .25) % 1)) + '" cy="196" r="7" fill="' + ORANGE + '"/>', .8) + measure(240, 160, 570, 160, at(u, 0, .8), "") + G("", T("قرب 5 ساعات", 405, 140, 30, ORANGE, 800), at(u, .6, .3)); });
// 17 · the fix? the fridge
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.fridgeOpen(320, 400, 1.15, { ice: 1 }); });
// 18 · the fridge never passes 4 °C, so the chicken never enters the danger zone; it takes about a day
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var hh = lerp(0, 20.6, at(u, 0, d + 2)) + (t % 40) * .004, st = CK.simF(hh); return paper() + CK.readout(320, 160, st, hm((22 + hh) % 24), { l2: hh < 2 ? "بالليل" : "تاني يوم" }) + CK.cutChicken(320, 470, 1.9, st, { probe: 1 }) + CK.legend(320, 735) + chip("التلاجة 4°", 320, 290, BLUE, at(u, .1, .3)); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { var st = CK.simF(20.6 + u * .02); return paper() + CK.readout(320, 160, st, hm((18.53 + u * .02) % 24), { l2: "تاني يوم" }) + CK.cutChicken(320, 470, 1.9, st, { probe: 1 }) + CK.legend(320, 735) + chip("حوالي 21 ساعة", 320, 290, INK, at(u, .1, .3)); });
// 19 · so from the freezer to the fridge the night before, cook it the next day
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .4, 1.4); return paper() + CK.kitchen({ h: 22, night: true }) + tag("فريزر", 600, 120, 1, 18, BLUE) + tag("تلاجة", 600, 560, 1, 18, BLUE) +
  '<path d="M560 200 Q480 330 560 440" stroke="' + BLUE + '" stroke-width="4" fill="none" stroke-dasharray="10 8"/>' + G("translate(" + f(lerp(560, 560, k)) + " " + f(lerp(200, 440, k)) + ") translate(" + f(-80 * Math.sin(k * Math.PI)) + " 0) scale(.42)", CK.chicken(0, 0, 1, { ice: 1 })); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.fridgeOpen(320, 400, 1.15, { ice: .2 }) + iconBox(520, 110, 150, CK.clock(0, 0, 55, 18.5), at(u, .1, .3)); });
// 20 · in a hurry? a sealed bag in cold water, change the water every half hour
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.coldBowl(320, 480, 1.25, { ice: .6 }); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.coldBowl(320, 480, 1.25, { ice: .5 }) + CK.timer(500, 180, 64, at(u, 0, d + .5), "كل نص ساعة"); });
// 21 · many think cooking kills everything… no. Some bacteria leave toxins the heat can't touch
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.potFlame(320, 520, 1.3) + CK.colony(320, 300, 6, 1.4, 5); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.potFlame(320, 520, 1.3) + CK.colony(320, 300, 6, 1.4, 5, { dead: true }) + cross(320, 300, 1.6, at(u, .1, .4)) + G("", CK.toxin(220, 250, 2) + CK.toxin(420, 260, 2) + CK.toxin(330, 380, 2) + CK.toxin(250, 360, 2), at(u, .7, .4)); });
shot([21, 4], still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.potFlame(320, 520, 1.3) + G("", CK.toxin(220, 250, 2.4) + CK.toxin(420, 260, 2.4) + CK.toxin(330, 380, 2.4) + CK.toxin(250, 360, 2.4)) + label(420, 260, 520, 170, "سموم", CK.C.TOX, at(u, .1, .5), 22); });
// 22 · bottom line: warm outside, frozen inside, bacteria at work in between
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return cut(13, { arrows: 1, noLegend: true }) + callout("1", 140, 330, at(u, .1, .3), 22) + callout("2", 320, 650, at(u, .9, .3), 22) + callout("3", 470, 340, at(u, 1.7, .3), 22); });
// 23 · the oddest: rinsing raw chicken under the tap splashes bacteria over the sink and counter
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return paper() + CK.sinkSplash({ k: at(u, .3, 2.2) }); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: mom sets the frozen chicken on the counter at 8. line 1: cut open — ice inside, danger outside. line 2: on the table
  if (li === 0) { var k = ease((t - LN[0].start) / 1.2); return G("translate(-16 -80) scale(1)", CK.kitchen({ h: 8, front: false, clockX: 480 }) + mom({ mouth: "smile", look: [.4, .6] }, MOM_HOLD, 330, 485, 1.5) + CK.kitchenFront({}) + G("translate(0 " + f(-30 * (1 - k)) + ")", chickenOnCounter({ s: .5 }))); }
  if (li === 1) { var st = CK.sim(15.92); return CK.cutChicken(300, 380, 1.75, st, { arrows: 1 }) + tag("متلّجة", 300, 150, ease((t - LN[1].start) / .3), 28, BLUE) + tag("بايظة", 470, 560, ease((t - LN[1].start - 1) / .3), 28, ORANGE); }
  return '<ellipse cx="300" cy="470" rx="250" ry="56" fill="#f6f3ec" stroke="#2a2016" stroke-width="3"/>' + CK.chicken(300, 430, 1.25, { cooked: 1 }) + T("!", 520, 220, 120, ORANGE, 800);
};
SCENE.bumper = function (u, t) { return CK.plate(90, 150, 150) + CK.chicken(90, 128, .5, { ice: 1 }); };
SCENE.outro = function (svg, u, t) {
  return CK.cutChicken(300, 160, 1.05, CK.sim(13), { arrows: 1 }) + callout("1", 140, 60, ease(u / .3)) + callout("2", 200, 120, ease(u / .3 - .5)) + callout("3", 300, 150, ease(u / .3 - 1)) + callout("4", 440, 60, ease(u / .3 - 1.5));
};
