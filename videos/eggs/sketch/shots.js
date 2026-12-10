// ── «إزاي كنت جوه جدتك؟» — the eggs episode. Drawings in draw.js (EG.*) and the birth episode's cut (BR.pregCut).
// Camera: the «طب إزاي؟» move — still on one drawing, then one eased fly onto the part being talked about.
var LABEL0 = label; label = function () { return LABEL0.apply(null, arguments).replace(/<text /g, '<text paint-order="stroke" stroke="' + PAPER + '" stroke-width="6" stroke-linejoin="round" '); };
var PAPER0 = paper; paper = function () { return PAPER0() + BR.DEFS; };
function holdFly(a, b, u0, dur) { return function (u) { var k = ease((u - u0) / (dur || 1.8)); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), a[2] * Math.pow(b[2] / a[2], k)]; }; }
function camPath(a, keys) { return function (u) { var c = a; for (var i = 0; i < keys.length; i++) { var kk = keys[i], k = ease((u - kk[0]) / kk[1]), b = kk[2]; if (k <= 0) break; c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; } return c; }; }
var GREEN = "#5e653a", WALLC = "#c8553d";
var WIDE = [320, 393, 1];
// the pregnant cut (grandmother carrying the mother), placed like the birth episode
function Q(x, y) { return [12 + .82 * x, 60 + .82 * y]; }
function body(o) { return G('translate(12 60) scale(.82)', BR.pregCut(o || {})); }
var BABYC = Q(300, 400), PELV = Q(214, 300);   // the baby's middle; its little pelvis (where her ovaries sit)
function ovary(o, x, y, s) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', EG.ovaryCut(o)); }
function zoomIn(cx, cy, r, inner, k) { return inset(cx, cy, r, inner, k); }
function youEgg(x, y, s, k) { return G('', EG.egg(x, y, s, { glow: 1 }), k); }
function spermBand(t, k) { return EG.spermSwarm(320, 330, 700, 420, 14, k, 3); }
// the 3-generation chain: grandmother's cut → the baby (mom) → her ovary → the egg (you)
function chain(u, t, kk) {
  var s = body();
  s += label(Q(60, 300)[0], Q(60, 300)[1], 110, 730, "جدتك", GREEN, kk[0], 26) + label(BABYC[0], BABYC[1], 330, 730, "مامتك", WALLC, kk[1], 26);
  s += zoomIn(480, 210, 135, G('scale(.46)', EG.ovaryCut({ dens: 1, graaf: 0 })) + youEgg(30, -20, .28, 1), kk[2]);
  if (kk[2] > 0) s += '<path d="M' + f(PELV[0]) + ' ' + f(PELV[1]) + ' L' + f(400) + ' ' + f(300) + '" stroke="' + INK + '" stroke-width="2" stroke-dasharray="6 5" opacity="' + f(kk[2]) + '"/>';
  s += tag("إنت", 510, 100, kk[3], 28, ORANGE);
  return s;
}

// ── opening card: the grandmother pregnant with your mom; inside the baby's tiny ovary, the egg you came from
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = "";
  if (li === 0) { var l = LN[0], k1 = ease((t - l.start) / .5), zk = ease((t - l.start - 1.2) / 2.0), zs = 1 + .3 * zk;
    s += G('translate(70 40) scale(.62) translate(300 400) scale(' + f(zs) + ') translate(-300 -400)', appear(k1, BR.pregCut({})));
    s += G('', T("مامتك", 470, 560, 30, WALLC, 800), ease((t - l.start - 1.6) / .4));
  } else { var l1 = LN[1], k2 = ease((t - l1.start) / .4);
    s += G('translate(70 40) scale(.62) translate(300 400) scale(1.3) translate(-300 -400)', BR.pregCut({}));
    s += inset(430, 330, 160, G('scale(.5)', EG.ovaryCut({ dens: 1, graaf: 0 })) + youEgg(30, -20, .32, 1), k2);
    s += G('', T("إنت", 460, 540, 34, ORANGE, 800), ease((t - l1.start - 1.0) / .3)) + G('', T("جدتك", 150, 620, 30, GREEN, 800), ease((t - l1.start - 1.6) / .3));
  }
  return s;
};
SCENE.bumper = function (u, t) { return '<clipPath id="bmc"><circle cx="90" cy="100" r="70"/></clipPath><g clip-path="url(#bmc)">' + BR.DEFS + EG.egg(90, 100, .42, {}) + '</g>'; };
SCENE.outro = function (svg, u, t) {
  return G('translate(10 6) scale(.32)', BR.pregCut({})) + inset(330, 140, 90, G('scale(.3)', EG.ovaryCut({ dens: 1, graaf: 0 })), 1) + EG.egg(510, 140, .45, { glow: 1 }) +
    N("1", 40, 40, 22, INK) + N("2", 120, 150, 22, WALLC) + N("3", 330, 40, 22, INK) + N("4", 560, 40, 22, ORANGE) +
    '<path d="M230 140 L240 140 M420 140 L440 140" stroke="' + INK + '" stroke-width="3"/>';
};

// 3 · «قاعدة صغيرة»: the rule card — men keep making, women are born with all
shot(3, still(320, 393, 1), function (u, d, t) {
  return paper() + spermBand(t, at(u, 0, 1.2)) + tag("قاعدة صغيرة", 320, 690, at(u, .3, .3), 30, INK);
});
// 4 · men: millions of sperm a day… / women: born with every egg… / not one new one
shot(4, still(320, 393, 1), function (u, d, t) {
  return paper() + spermBand(t, 1) + tag("ملايين كل يوم", 320, 690, at(u, .2, .3), 30, BLUE) + label(330, 300, 520, 110, "حيوان منوي", BLUE, at(u, .6, .4), 24);
});
shot([4, 1], holdFly([320, 393, 1], [320, 420, 1.12], 1.2, 1.8), function (u, d, t) {
  return paper() + ovary({ dens: 1 }, 320, 400, 1.05) + label(320 - 260, 400 - 10, 110, 130, "المبيض", GREEN, at(u, .2, .4), 26) + tag("كل البويضات من الأول", 320, 690, at(u, .5, .3), 26, GREEN);
});
shot([4, 2], still(320, 420, 1.12), function (u, d, t) {
  return paper() + ovary({ dens: 1 }, 320, 400, 1.05) + tag("ولا واحدة جديدة", 320, 690, 1, 28, ORANGE) +
    G('translate(320 200)', '<circle r="44" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2.4"/>' + T("+1", 0, 14, 40, INK, 800)) + cross(320, 200, 1.4, at(u, .2, .4));
});
// 5 · «طب البويضات دي بتتعمل إمتى؟» — the mother pregnant with a girl, the question mark over the baby
shot(5, still(320, 393, 1), function (u, d, t) {
  return paper() + appear(at(u, 0, .5), body()) + G('', T("؟", BABYC[0] + 30, BABYC[1] - 170, 90, ORANGE, 800), at(u, .2, .3));
});
// 6 · while the girl is a fetus in the 5th month… her ovary holds about 7 million eggs… the most in her life
shot(6, holdFly(WIDE, [BABYC[0] - 30, BABYC[1] - 40, 1.5], .2, 1.8), function (u, d, t) {
  return paper() + body() + label(BABYC[0], BABYC[1], 160, 700, "جنين في الشهر الـ5", WALLC, at(u, .3, .4), 26);
});
shot([6, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + ovary({ dens: 1 }, 320, 420, 1.08) + numBox(count(7000000, at(u, .1, 2.2)), 320, 120, at(u, 0, .3), 40) + label(320 - 250, 410, 120, 700, "بويضات نايمة", GREEN, at(u, .8, .4), 24);
});
shot([6, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + ovary({ dens: 1 }, 320, 420, 1.08) + numBox("7,000,000", 320, 120, 1, 40) + tag("أكبر رقم في حياتها", 320, 700, at(u, .1, .3), 28, ORANGE);
});
// 7 · birth: 1–2 million… first period: about 300,000 (the real curve)
var CHC = [320, 400], CHS = 1.05;
function chart(k, marks) { return G('translate(' + CHC[0] + ' ' + CHC[1] + ') scale(' + CHS + ')', EG.eggChart(k, { marks: marks })); }
function MK(u, which) { var all = [[-.35, 7, "7 مليون", 1, 70, 10], [0, 1.6, "1–2 مليون", 1, 80, 0], [12.5, .32, "300 ألف", 1, 20, -22], [51, .001, "~1000", 1, -20, -24]]; return all.filter(function (m, i) { return which.indexOf(i) >= 0; }).map(function (m, i) { var c = m.slice(); c[3] = typeof u === "number" ? u : 1; return c; }); }
shot(7, still(320, 393, 1), function (u, d, t) {
  var k = .02 + .18 * at(u, .2, d - .4);
  return paper() + chart(k, MK(1, [0]).concat(MK(at(u, d - .8, .4), [1])));
});
shot([7, 1], holdFly(WIDE, [300, 440, 1.25], .2, 1.8), function (u, d, t) {
  return paper() + chart(.2 + .17 * at(u, 0, 1.6), MK(1, [0, 1]).concat(MK(at(u, 1.4, .4), [2])));
});
// 8 · a piggy bank filled once… after that only withdrawals, never a deposit
shot(8, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(300 380) scale(1.15)', EG.piggy({ fill: 1 - .2 * at(u, .3, d) })) + tag("اتملت مرة واحدة", 320, 120, at(u, .2, .3), 28, GREEN);
});
shot([8, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(300 380) scale(1.15)', EG.piggy({ fill: .8 - .4 * at(u, 0, d), coins: 1 })) + tag("سحب بس", 200, 120, 1, 28, ORANGE) +
    G('translate(470 120)', '<rect x="-70" y="-30" width="140" height="56" fill="#f4ecdb" stroke="' + INK + '" stroke-width="2"/>' + T("إيداع", 0, 8, 26, INK, 800)) + cross(470, 116, 1.2, at(u, .5, .4));
});
// 9 · 300,000… how many will she use? (the cliffhanger before the bio line)
shot(9, still(320, 393, 1), function (u, d, t) {
  return paper() + ovary({ dens: .25, graaf: 0 }, 320, 420, 1.08) + numBox("300,000", 320, 120, at(u, 0, .3), 40);
});
shot([9, 1], holdFly(WIDE, [320, 420, 1.25], .1, 1.6), function (u, d, t) {
  return paper() + ovary({ dens: .25, graaf: 0 }, 320, 420, 1.08) + numBox("300,000", 320, 120, 1, 40) + G('', T("؟", 320, 700, 110, ORANGE, 800), at(u, .2, .3));
});
// 10–11 · the link-in-bio line: blur, phone, tap; then «نرجع للبويضات» back to the ovary
shot(10, still(320, 393, 1), function (u, d, t) { return LINKHOOK.frame(paper() + ovary({ dens: .25, graaf: 0 }, 320, 420, 1.08), u, { phase: "in" }); });
shot(11, still(320, 393, 1), function (u, d, t) { return LINKHOOK.frame(paper() + ovary({ dens: .25, graaf: 0 }, 320, 420, 1.08), u, { phase: "out" }); });
// 12 · every month about 1000 eggs wake up and grow together
shot(12, still(320, 393, 1), function (u, d, t) {
  return paper() + ovary({ dens: .25, wake: at(u, .1, d - .2), graaf: 0 }, 320, 420, 1.08) + tag("~1000 كل شهر", 320, 120, at(u, .3, .3), 30, ORANGE);
});
// 13 · only one wins and is released… the rest die
shot(13, holdFly(WIDE, [380, 330, 1.3], 1.2, 1.8), function (u, d, t) {
  return paper() + ovary({ dens: .25, wake: 1, win: at(u, .1, 1.4) }, 320, 420, 1.08) + tag("واحدة بس", 320, 120, at(u, .4, .3), 30, ORANGE);
});
shot([13, 1], still(380, 330, 1.3), function (u, d, t) {
  return paper() + ovary({ dens: .25, wake: 1, win: 1, burst: at(u, .1, d - .1) }, 320, 420, 1.08) + label(320 - 110, 420 - 120, 140, 640, "الباقي بيموت", INK, at(u, .3, .4), 24);
});
// 14 · like 1000 runners in a race… only one makes it
shot(14, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 420) scale(.95)', EG.race(at(u, 0, 2.4))) + tag("1000 عدّاء", 320, 150, at(u, .2, .3), 30, INK);
});
shot([14, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 420) scale(.95)', EG.race(.85 + .15 * at(u, 0, 1.2))) + tag("واحد بس", 320, 150, 1, 30, ORANGE) + check(540, 250, 1.2, at(u, .6, .4), GREEN);
});
// 15 · in her whole life… only 400 to 500 released… out of 7 million
shot(15, still(320, 393, 1), function (u, d, t) {
  return paper() + chart(1, MK(1, [0, 1, 2, 3])) + T("طول العمر", 320, 110, 30, INK, 800);
});
shot([15, 1], still(320, 393, 1), function (u, d, t) {
  var s = paper(); for (var i = 0; i < 40; i++) { var x = 90 + (i % 8) * 66, y = 230 + Math.floor(i / 8) * 66; s += G('', EG.egg(x, y, .17, {}), at(u, i * .03, .2)); }
  return s + bigNum("400–500", "بويضة بس", 320, 640, at(u, .6, .3), ORANGE, 70);
});
shot([15, 2], holdFly(WIDE, [320, 393, .82], .1, 1.6), function (u, d, t) {
  var s = paper(); for (var i = 0; i < 40; i++) { var x = 90 + (i % 8) * 66, y = 230 + Math.floor(i / 8) * 66; s += EG.egg(x, y, .17, {}); }
  return s + bigNum("400–500", "بويضة بس", 320, 640, 1, ORANGE, 70) + numBox("من 7,000,000", 320, 110, at(u, .2, .3), 34);
});
// 16 · why does fertility drop with age? — a woman of 35 (person kit), worried
function woman(face, x) { return PERSON.front({ x: x || 200, y: 470, s: 1.05, outfit: "womanCasual", face: face, breath: .5 + .5 * Math.sin(window.__t * 1.6) }).svg; }
shot(16, still(320, 393, 1), function (u, d, t) {
  return paper() + appear(at(u, 0, .4), woman({ mouth: "neutral", brows: "worried" }, 320)) + G('', T("؟", 450, 170, 90, ORANGE, 800), at(u, .3, .3));
});
// 17 · eggs age with her: 35 years old… her eggs are 35 too
shot(17, still(320, 393, 1), function (u, d, t) {
  return paper() + woman({ mouth: "neutral", brows: "raised" }) + EG.egg(470, 330, .75, { age: .3 * at(u, 0, d) });
});
shot([17, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + woman({ mouth: "neutral", brows: "raised" }) + EG.egg(470, 330, .75, { age: .3 }) + numBox("35 سنة", 200, 100, at(u, 0, .3), 32);
});
shot([17, 2], holdFly(WIDE, [460, 360, 1.3], .3, 1.8), function (u, d, t) {
  return paper() + woman({ mouth: "neutral", brows: "raised" }) + EG.egg(470, 330, .75, { age: .3 + .4 * at(u, 0, d) }) + numBox("35 سنة", 200, 100, 1, 32) + numBox("35 سنة", 470, 520, at(u, .1, .3), 32);
});
// 18 · when the stock is almost gone… periods stop… that's menopause
shot(18, still(320, 393, 1), function (u, d, t) {
  return paper() + ovary({ dens: .25 * (1 - .9 * at(u, 0, d)), graaf: 0, age: at(u, 0, d) }, 320, 420, 1.08) + tag("المخزون", 320, 120, at(u, .1, .3), 30, GREEN);
});
shot([18, 1], holdFly(WIDE, [480, 560, 1.4], .1, 1.8), function (u, d, t) {
  return paper() + chart(1, MK(1, [0, 1, 2]).concat(MK(at(u, .6, .4), [3])));
});
shot([18, 2], still(480, 560, 1.4), function (u, d, t) {
  var p = EG.eggChart.XY(51, .001);
  return paper() + chart(1, MK(1, [0, 1, 2, 3])) + tag("سن اليأس", CHC[0] + p[0] * CHS - 40, CHC[1] + p[1] * CHS - 70, at(u, 0, .3), 24, BLUE);
});
// 19 · many think the pill saves eggs… no, each month's 1000 still die
shot(19, still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 380) scale(1.4)', EG.pillPack({ taken: Math.round(9 * at(u, 0, d)) })) + tag("بتحوّش البويضات؟", 320, 650, at(u, .3, .3), 28, BLUE);
});
shot([19, 1], still(320, 393, 1), function (u, d, t) {
  return paper() + G('translate(320 230) scale(.8)', EG.pillPack({ taken: 9 })) + cross(320, 230, 2.2, at(u, 0, .35)) +
    ovary({ dens: .25, wake: 1, win: .6 * at(u, .4, d - .6), graaf: 0 }, 320, 560, .72) + tag("بيموتوا برضه", 320, 730, at(u, .8, .3), 26, ORANGE);
});
// 20 · «طب وإيه حكاية جدتك؟» — back to the grandmother, carrying your mom
shot(20, still(320, 393, 1), function (u, d, t) {
  return paper() + appear(at(u, 0, .4), body()) + label(Q(60, 300)[0], Q(60, 300)[1], 110, 730, "جدتك", GREEN, at(u, .2, .4), 26);
});
// 21 · your mom as a fetus inside your grandmother… her ovary was making eggs… among them the egg you came from
shot(21, holdFly(WIDE, [BABYC[0] - 20, BABYC[1] - 30, 1.35], .1, 1.8), function (u, d, t) {
  return paper() + body() + label(Q(60, 300)[0], Q(60, 300)[1], 110, 730, "جدتك", GREEN, 1, 26) + label(BABYC[0], BABYC[1], 330, 730, "مامتك", WALLC, at(u, .3, .4), 26);
});
shot([21, 1], still(320, 393, 1), function (u, d, t) { return paper() + chain(u, t, [1, 1, at(u, .1, .5), 0]); });
shot([21, 2], holdFly(WIDE, [490, 220, 1.7], .1, 1.8), function (u, d, t) { return paper() + chain(u, t, [1, 1, 1, at(u, 1.0, .3)]); });
// 22 · grandma carried mom… mom carried a piece of you… three generations in one body
shot(22, holdFly([490, 220, 1.7], WIDE, .1, 1.8), function (u, d, t) { return paper() + chain(u, t, [1, 1, 1, 1]); });
shot([22, 1], still(320, 393, 1), function (u, d, t) { return paper() + chain(u, t, [1, 1, 1, 1]) + '<circle cx="510" cy="190" r="' + f(40 + 6 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>'; });
shot([22, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + chain(u, t, [1, 1, 1, 1]) + numBox("3 أجيال", 320, 90, at(u, 0, .3), 38);
});
// 23 · bottom line: made once… fewer every month… when they run out, periods stop (a 3-step strip)
function recap(k) {
  return G('translate(330 150) scale(.5)', EG.ovaryCut({ dens: 1, graaf: 0 })) + G('', N("1", 40, 120, 40, ORANGE), k[0]) +
    G('translate(330 390) scale(.5)', EG.eggChart(1, {})) + G('', N("2", 40, 380, 40, ORANGE), k[1]) +
    G('translate(330 630) scale(.5)', EG.ovaryCut({ dens: .02, graaf: 0, age: 1 })) + G('', N("3", 40, 620, 40, ORANGE), k[2]);
}
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + appear(1, recap([1, 0, 0])) + tag("مرة واحدة", 520, 60, at(u, .2, .3), 26, ORANGE); });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return paper() + recap([1, 1, 0]) + tag("مرة واحدة", 520, 60, 1, 26, ORANGE) + tag("بتقل كل شهر", 520, 300, at(u, .1, .3), 26, ORANGE); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return paper() + recap([1, 1, 1]) + tag("مرة واحدة", 520, 60, 1, 26, ORANGE) + tag("بتقل كل شهر", 520, 300, 1, 26, ORANGE) + tag("الدورة بتقف", 520, 540, at(u, .1, .3), 26, ORANGE); });
// 24 · stranger still: the egg stays paused mid-division from before the girl is born… until it's released, maybe 40 years later
shot(24, holdFly(WIDE, [340, 380, 1.5], .8, 1.8), function (u, d, t) {
  return paper() + EG.egg(320, 380, 1.55, { chrom: at(u, .1, .6), pause: at(u, 1.0, .3) }) + label(340, 380, 520, 700, "واقفة في نص الانقسام", BLUE, at(u, 1.3, .4), 22);
});
shot([24, 1], still(340, 380, 1.5), function (u, d, t) {
  return paper() + EG.egg(320, 380, 1.55, { chrom: 1, pause: 1 }) + numBox(count(40, at(u, 0, 1.4)) + " سنة", 330, 140, at(u, 0, .3), 40);
});
