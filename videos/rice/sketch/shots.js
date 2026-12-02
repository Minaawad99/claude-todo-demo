// ── «الرز البايت» — shots. Drawings in draw.js (RZ.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds dead still while parts appear and live (flames, bubbles, steam, bacteria),
// then flies (eased ~1.8 s) onto the part being talked about and back. No drift, no sway.
var Z = RZ, D = function () { return Z.defs(); }, MID = [320, 393, 1];
function kitchen(o) { o = o || {}; return Z.wall(o.wy || 560) + (o.win != null ? Z.nightWin(400, 60, 180, 140, o.win) : "") + Z.counter(o.wy || 560, o.hob ? 160 : null, o.hob ? 480 : null); }
function potT(Tc, Te) { return function (x, y) { var d = Math.min(1, Math.hypot((x - 320) / 150, (y - 470) / 90)); return Tc + (Te - Tc) * d * d; }; }
function stage(inner) { return paper() + D() + inner; }
// the boiling pot on the flame (line 7) and cooling off it (line 8)
function boilPot(t, o) { o = o || {}; var fl = o.flame == null ? 1.3 : o.flame;
  return kitchen({ hob: true }) + Z.flame(320, 556, 240, fl) + Z.pot(320, 528, { w: 320, h: 230, lid: 0, lvl: .55, T: o.T || function () { return 100; }, steam: o.steam == null ? 1 : o.steam, boil: o.boil == null ? 1 : o.boil }); }
// the inset over the pot: what happens to the microbes
function micro(k, inner) { return G("translate(500 170) scale(.8)", '<clipPath id="mic"><circle r="120"/></clipPath><circle r="120" fill="#e9f0f4"/><g clip-path="url(#mic)">' + inner + '</g><circle r="120" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>', k); }
// the closed pot at night (lines 12–17)
function nightPot(t, o) { o = o || {};
  return kitchen({ hob: true, win: o.win == null ? 1 : o.win }) + Z.pot(320, 552, { w: 340, h: 250, lid: 1, T: potT(o.Tc || 55, o.Te || 30), trap: o.trap || 0, grain: o.grain, steam: o.steam == null ? .9 : Math.max(.6, o.steam) }); }
// a bacterium cloud in the rice (line 17): count n olive rods scattered in the pot
function bugsIn(n, t) { var s = ""; for (var i = 0; i < n; i++) s += Z.bac(190 + (hash(i) * 260), 380 + hash(i + 40) * 140, .28, hash(i + 9) * 180); return s; }
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 13 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-20" width="' + w + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 8, 21, "#fbf8f1", 800)); }

// 4 · the rule: a thermometer, 8 to 63 degrees is the danger zone
shot(4, still(320, 393, 1), function (u, d, t) { return stage(Z.thermo(250, 110, 520, 100 - 60 * at(u, .3, 2.5), { band: 0 }) + G("", T("قاعدة", 470, 200, 40, INK, 800), at(u, .2, .4)) + numBox("1", 470, 270, at(u, .5, .3), 30)); });
shot([4, 4], fly(MID, [300, 400, 1.35], 1.8), function (u, d, t) {
  var k = at(u, 0, 1.4); return stage(Z.thermo(250, 110, 520, 36 + 14 * Math.sin(t * 1.6), { band: k, bw: 60 }) + G("", T("8°", 450, 600, 34, ORANGE, 800), at(u, .1, .3)) + G("", T("63°", 450, 240, 34, ORANGE, 800), at(u, 1.1, .3)) + arrow(420 + 8 * Math.sin(t * 3), 600 - 10, 330, 590, ORANGE, 3, at(u, .2, .3)));
});
shot([4, 6], fly([300, 400, 1.35], MID, 1.8), function (u, d, t) {
  var p = .5 + .5 * Math.sin(t * 4);
  return stage(Z.thermo(250, 110, 520, 36 + 14 * Math.sin(t * 1.6), { band: 1, bw: 60 }) + G("", T("منطقة", 460, 380, 40, ORANGE) + T("الخطر", 460, 430, 40, ORANGE), at(u, 0, .3)) + Z.warn(460, 270 + 8 * Math.sin(t * 3), .7 + .08 * p) +
    T("سخن", 470, 150, 26, INK, 700) + T("تلاجة", 470, 680, 26, BLUE, 700) + arrow(400 + 10 * Math.sin(t * 3), 300, 330 + 10 * Math.sin(t * 3), 300, ORANGE, 4, 1) + arrow(400 + 10 * Math.sin(t * 3), 560, 330 + 10 * Math.sin(t * 3), 560, ORANGE, 4, 1));
});
// 5 · why rice? — grains, close, and a big «؟»
var GR = [[170, 300, 260, -18], [430, 250, 250, 12], [300, 470, 280, 4], [140, 620, 240, 22], [470, 600, 260, -10]];
function grains(t, k) { var s = ""; GR.forEach(function (q, i) { s += G("", Z.grain(q[0], q[1] + 3 * Math.sin(t * 1.2 + i), q[2], q[3]), clamp(k * 5 - i)); }); return s; }
shot(5, still(320, 393, 1), function (u, d, t) { return stage(grains(t, at(u, 0, .6)) + G("", T("؟", 520, 150, 140, ORANGE, 800), at(u, .3, .3))); });
// 6 · from the soil… bacteria on it, «Bacillus cereus», asleep in a hard shell: the spore
function field(k) { var s = '<rect x="-55" y="10" width="110" height="45" fill="#8f6a46"/>'; for (var i = 0; i < 6; i++) { var x = -45 + i * 18; s += '<path d="M' + x + ' 12 q-4 -30 6 -52 M' + x + ' 12 q6 -26 -4 -46" stroke="#7f9a4a" stroke-width="3" fill="none"/><ellipse cx="' + (x + 4) + '" cy="-42" rx="4" ry="9" fill="#d8c27a" stroke="' + INK + '" stroke-width="1"/>'; } return iconBox(530, 110, 140, s, k); }
var SPORES = [[230, 296, 1, -18], [470, 244, .9, 12], [340, 470, 1, 4], [150, 616, .9, 22]];
function spores(k) { var s = ""; SPORES.forEach(function (q, i) { s += G("", Z.spore(q[0], q[1], q[2], q[3]), clamp(k * 4 - i)); }); return s; }
function smallBugs(k, t) { var s = ""; SPORES.forEach(function (q, i) { s += G("", Z.bac(q[0] + 50, q[1] - 30, .45, q[3] + 30 + 8 * Math.sin(t * 2 + i)), clamp(k * 4 - i)); }); return s; }
shot(6, still(320, 393, 1), function (u, d, t) { return stage(grains(t, 1) + field(at(u, .1, .3))); });
shot([6, 1], still(320, 393, 1), function (u, d, t) { return stage(grains(t, 1) + smallBugs(at(u, 0, 1), t)); });
shot([6, 2], still(320, 393, 1), function (u, d, t) { return stage(grains(t, 1) + smallBugs(1, t) + tag("Bacillus cereus", 320, 110, at(u, 0, .3), 26, OLIVE)); });
shot([6, 3], fly(MID, [330, 470, 2.2], 1.8), function (u, d, t) { return stage(grains(t, 1) + G("", smallBugs(1, t), 1 - at(u, 0, .5)) + spores(at(u, .3, 1)) + tag("Bacillus cereus", 320, 110, 1, 26, OLIVE)); });
shot([6, 4], still(330, 470, 2.2), function (u, d, t) { return stage(grains(t, 1) + spores(1) + label(340, 470, 420, 420, "جرثومة", BLUE, at(u, 0, .5), 15) + label(350, 462, 410, 520, "قشرة جامدة", INK, at(u, .4, .5), 12)); });
// 7 · boiling kills the ordinary bacteria… but the spore comes out whole
shot(7, still(320, 393, 1), function (u, d, t) { return stage(boilPot(t, { flame: 1.3 * at(u, 0, .5) }) + Z.thermo(70, 230, 280, 20 + 80 * at(u, .2, 1.6), {}) + N(Math.round(20 + 80 * at(u, .2, 1.6)) + "°", 70, 205, 26, INK)); });
shot([7, 1], still(320, 393, 1), function (u, d, t) {
  var k = at(u, .3, 1); return stage(boilPot(t) + Z.thermo(70, 230, 280, 100, {}) + N("100°", 70, 205, 26, INK) +
    micro(at(u, 0, .3), Z.bac(-40, -40, .9, 20, { dead: k }) + Z.bac(50, 50, .8, -30, { dead: k }) + Z.spore(30, -30, 1.5, 0)) + cross(430, 60, .5, at(u, .8, .4)));
});
shot([7, 2], still(320, 393, 1), function (u, d, t) {
  return stage(boilPot(t) + Z.thermo(70, 230, 280, 100, {}) + N("100°", 70, 205, 26, INK) + micro(1, Z.bac(-40, -40, .9, 20, { dead: 1 }) + Z.bac(50, 50, .8, -30, { dead: 1 }) + Z.spore(30, -30, 1.5 * (1 + .06 * Math.sin(t * 5)), 0)) + cross(430, 60, .5, 1) + check(570, 60, .7, at(u, .3, .4), OLIVE));
});
// 8 · when does it wake? as soon as the rice cools into the danger zone (the pot off the flame, the thermometer falls)
shot(8, still(320, 393, 1), function (u, d, t) {
  var c = at(u, .4, d + 1.4), Tn = 100 - 45 * c;
  return stage(boilPot(t, { flame: 1.3 * (1 - at(u, .2, .4)), boil: 1 - at(u, .2, 1), steam: 1 - .6 * c, T: function () { return Tn; } }) + Z.thermo(70, 230, 280, Tn, { band: at(u, .9, .6) }) + N(Math.round(Tn) + "°", 70, 205, 26, Tn < 63 ? ORANGE : INK) +
    micro(1, Z.spore(0, 0, 2 + .18 * Math.sin(t * 5), 6 * Math.sin(t * 2), { crack: 0 })) + G("", T("؟", 160, 120, 90, ORANGE, 800), 1 - at(u, .8, .4)));
});
// 9 · it wakes… multiplies… doubling about every half hour
function colony(n, t, k) { var s = "", P = [[0, 0], [0, 40], [70, -20], [70, 20], [-70, -20], [-70, 20], [0, -40], [130, 0]]; for (var i = 0; i < n; i++) s += G("", Z.bac(-40 + P[i][0] * 1.2, 380 + P[i][1] * 3, .8, (i * 47) % 70 - 35), i === n - 1 ? k : 1); return s; }
shot(9, still(320, 393, 1), function (u, d, t) {
  var c = at(u, 0, .8); return stage(Z.spore(240, 300, 2.2, 0, { crack: c, op: 1 - .5 * at(u, .6, .4) }) + G("", Z.bac(330 + 60 * at(u, .5, .6), 300, 1.1, 0), at(u, .4, .3)) + chip("تصحى", 320, 120, OLIVE, at(u, .2, .3)));
});
shot([9, 1], still(320, 393, 1), function (u, d, t) {
  var n = Math.min(8, Math.pow(2, Math.floor(u / .55))), k = ((u / .55) % 1); return stage('<g transform="translate(360 0)">' + colony(n, t, pop(k * 1.6)) + '</g>' + N(String(n), 320, 690, 60, OLIVE) + Z.clock(530, 130, 60, 6 + u, { arc: Math.min(1, u / 2) * .5 }));
});
shot([9, 2], fly(MID, [360, 420, 1.4], 1.8), function (u, d, t) {
  return stage('<g transform="translate(360 0)">' + colony(8, t, 1) + '</g>' + G("", N("1 → 2 → 4 → 8", 320, 690, 44, INK), at(u, 0, .4)) + Z.clock(530, 130, 60, 6.5, { arc: .5 }) + G("", T("30 دقيقة", 530, 228, 24, ORANGE, 800), at(u, .5, .3)));
});
// 10 · and makes a poison… which fire doesn't touch
function toxins(n, t) { var s = ""; for (var i = 0; i < n; i++) s += Z.toxin(110 + hash(i) * 420, 420 + hash(i + 20) * 200 + 6 * Math.sin(t * 2 + i), 1.4, 1); return s; }
shot(10, still(320, 393, 1), function (u, d, t) {
  return stage(Z.bac(220, 280, 1.4, -10, { toxin: at(u, .2, .6) }) + Z.bac(430, 330, 1.2, 25, { toxin: at(u, .4, .6) }) + toxins(Math.floor(12 * at(u, .5, d)), t) + chip("سم", 320, 110, ORANGE, at(u, .3, .3)));
});
shot([10, 1], still(320, 393, 1), function (u, d, t) {
  return stage(Z.bac(220, 280, 1.4, -10, { toxin: 1 }) + Z.bac(430, 330, 1.2, 25, { toxin: 1 }) + toxins(12, t) + Z.flame(320, 760, 520, 1.8 * at(u, .2, .6)) + label(170, 560, 90, 470, "السم", ORANGE, at(u, .1, .5), 18));
});
// 11 · heat it till it boils: the bacteria die, the poison stays as it is
shot(11, still(320, 393, 1), function (u, d, t) {
  return stage(Z.bac(220, 280, 1.4, -10, { toxin: 1 }) + Z.bac(430, 330, 1.2, 25, { toxin: 1 }) + toxins(12, t) + Z.flame(320, 760, 520, 1.8 + .6 * at(u, .2, 1)) + Z.thermo(560, 120, 230, 60 + 40 * at(u, .2, 1.4), {}));
});
shot([11, 2], still(320, 393, 1), function (u, d, t) {
  var k = at(u, 0, .8); return stage(Z.bac(220, 280, 1.4, -10, { dead: k }) + Z.bac(430, 330, 1.2, 25, { dead: k }) + cross(220, 200, .7, at(u, .5, .4)) + cross(430, 250, .7, at(u, .7, .4)) + toxins(12, t) + Z.flame(320, 760, 520, 2.4) + Z.thermo(560, 120, 230, 100, {}));
});
shot([11, 3], still(320, 393, 1), function (u, d, t) {
  return stage(Z.bac(220, 280, 1.4, -10, { dead: 1 }) + Z.bac(430, 330, 1.2, 25, { dead: 1 }) + cross(220, 200, .7, 1) + cross(430, 250, .7, 1) + toxins(12, t) + Z.flame(320, 760, 520, 2.4) +
    G("", '<ellipse cx="320" cy="520" rx="240" ry="120" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="12 8"/>', at(u, .2, .4)) + check(540, 430, .9, at(u, .6, .4), ORANGE));
});
// 12 · so do we throw the leftover rice away? no… it all comes down to one thing you do at night
function bin(k) { return G("", '<path d="M-40 -50 H40 L32 50 H-32 Z" fill="#a8a399" stroke="' + INK + '" stroke-width="2.4"/><rect x="-46" y="-62" width="92" height="12" rx="3" fill="#8f8a80" stroke="' + INK + '" stroke-width="2.4"/><path d="M-16 -36 V36 M0 -36 V36 M16 -36 V36" stroke="' + INK + '" stroke-width="2"/>', k); }
shot(12, still(320, 393, 1), function (u, d, t) { return stage(kitchen() + Z.pot(240, 552, { w: 260, h: 190, cut: false, lid: 1 }) + G("translate(500 470)", bin(1), at(u, .2, .4)) + arrow(330, 400, 450, 420, INK, 4, at(u, .5, .5))); });
shot([12, 2], still(320, 393, 1), function (u, d, t) { return stage(kitchen() + Z.pot(240, 552, { w: 260, h: 190, cut: false, lid: 1 }) + G("translate(500 470)", bin(1)) + cross(500, 470, 1.4, at(u, 0, .4))); });
shot([12, 3], still(320, 393, 1), function (u, d, t) { return stage(nightPot(t, { win: at(u, .3, 1.5), steam: .5 }) + G("", T("؟", 120, 130, 110, ORANGE, 800), at(u, 1, .3))); });
// 13 · the bio line: the kitchen blurs behind, a phone comes up and a hand taps the link; 14 · back to the pot, the blur goes
function blurred(inner, k) { return inner + (k > 0 ? G("", '<rect x="-100" y="-100" width="840" height="1000" fill="' + PAPER + '"/><g filter="url(#rzBlur)">' + inner + '</g><rect x="-100" y="-100" width="840" height="1000" fill="' + PAPER + '" opacity=".35"/>', k) : ""); }
function bioHand(u, tap) {   // the sleeve from the bottom edge and a pointing hand; tap 0..1 presses the finger down onto the link
  var wy = 560 - 40 * (1 - ease(clamp(u / .5))) * 0 + 240 * (1 - ease(clamp(u / .5))) + 26 * tap, wx = 352;
  return '<path d="M' + (wx - 46) + ' 900 L' + (wx - 26) + ' ' + f(wy + 16) + ' L' + (wx + 26) + ' ' + f(wy + 22) + ' L' + (wx + 46) + ' 900 Z" fill="' + PERSON.colors.shirt + '" stroke="' + INK + '" stroke-width="2.4"/>' +
    PERSON.hand([wx, wy], -1.62, "point", 1, 3.0, PERSON.colors);
}
shot(13, still(320, 393, 1), function (u, d, t) {
  var b = at(u, 0, .5), ph = ease(clamp((u - .15) / .6));
  return stage(blurred(nightPot(t, { win: 1, steam: .5 }), b) + G("translate(0 " + f(500 * (1 - ph)) + ")", Z.phone(320, 380, 1.4, { tap: 0 })) + G("", '<rect x="200" y="40" width="240" height="44" rx="22" fill="#e9b949" stroke="' + INK + '" stroke-width="2"/>' + T("اللينك في البايو ↑", 320, 70, 22, INK, 900), at(u, .6, .3)));
});
shot([13, 2], still(320, 393, 1), function (u, d, t) {
  var tap = u < .7 ? at(u, .35, .3) : 1 - at(u, .9, .3) * .0;
  return stage(blurred(nightPot(t, { win: 1, steam: .5 }), 1) + Z.phone(320, 380, 1.4, { tap: tap }) + bioHand(u, tap) + '<rect x="200" y="40" width="240" height="44" rx="22" fill="#e9b949" stroke="' + INK + '" stroke-width="2"/>' + T("اللينك في البايو ↑", 320, 70, 22, INK, 900));
});
shot(14, still(320, 393, 1), function (u, d, t) {
  var b = 1 - at(u, 0, .6), go = at(u, 0, .5);
  return stage(blurred(nightPot(t, { win: 1, steam: .5 }), b) + G("translate(0 " + f(700 * go) + ")", Z.phone(320, 380, 1.4, { tap: 1 }) + bioHand(9, 1)));
});
// 15 · the big closed pot traps the heat in the rice… like a blanket
shot(15, still(320, 393, 1), function (u, d, t) { return stage(nightPot(t, { trap: at(u, .4, .8), steam: .5 }) + label(320, 310, 470, 250, "مقفولة", OLIVE, at(u, .1, .5), 20)); });
shot([15, 3], fly(MID, [300, 330, 1.35], 1.8), function (u, d, t) { return stage(nightPot(t, { trap: 1, steam: .5 }) + iconBox(130, 120, 130, Z.blanket(.9), at(u, 0, .3))); });
// 16 · the rice in the middle cools slowly… and sits for hours in the danger zone
var GC = [320, 470, 2.1];
shot(16, fly(MID, GC, 1.8), function (u, d, t) { return stage(nightPot(t, { trap: 1, grain: true, steam: .5 })); });
shot([16, 1], still(GC[0], GC[1], GC[2]), function (u, d, t) {
  var Tn = 70 - 15 * at(u, 0, d + 2); return stage(nightPot(t, { trap: 1, grain: true, Tc: Tn, steam: .5 }) + G("translate(240 430) scale(.4)", Z.thermo(0, 0, 260, Tn, { band: 1, read: true })) + label(320, 485, 240, 540, "اللي في النص", INK, at(u, .2, .4), 9));
});
shot([16, 2], fly(GC, MID, 1.8), function (u, d, t) { return stage(nightPot(t, { trap: 1, grain: true, Tc: 52, steam: .5 }) + Z.thermo(80, 230, 270, 52 - 2 * at(u, 0, d), { band: 1 }) + Z.clock(130, 110, 50, 9 + u * 1.5, { arc: Math.min(.99, u / 4) })); });
// 17 · leave it on the hob till you sleep… the bacteria get the whole night
shot(17, still(320, 393, 1), function (u, d, t) { return stage(nightPot(t, { trap: .6, Tc: 45, steam: .3 }) + Z.thermo(80, 230, 270, 45, { band: 1 }) + Z.clock(130, 110, 50, 11 + u * 2.4, { arc: .9 })); });
shot([17, 2], fly(MID, [320, 470, 1.6], 1.8), function (u, d, t) { return stage(nightPot(t, { trap: .4, Tc: 40, steam: .2 }) + G("", bugsIn(Math.floor(4 + 40 * at(u, .3, d)), t), 1)); });
// 18 · spread it on a wide tray: the heat leaves fast and it passes the danger zone in no time
function trayT(T) { return function () { return T; }; }
shot(18, fly([320, 470, 1.6], MID, 1.8), function (u, d, t) { return stage(kitchen() + Z.tray(320, 548, 440 * at(u, .3, .6) + 1, { T: trayT(90), steam: at(u, .5, .4) }) + G("", Z.pot(320, 400, { w: 220, h: 160, cut: false, lid: 0 }), 1 - at(u, .2, .5))); });
shot([18, 2], still(320, 393, 1), function (u, d, t) {
  var Tn = 90 - 68 * at(u, .2, d + 2.5); return stage(kitchen() + Z.tray(320, 548, 440, { T: trayT(Tn), steam: 1 - at(u, 1, 2), out: 1 }) + Z.thermo(80, 230, 270, Tn, { band: 1, read: true }) + tag("صينية واسعة", 320, 640, at(u, 0, .3), 24, OLIVE));
});
var potC = function (h) { return 8 + 87 * Math.exp(-h / 4.2); }, trayC = function (h) { return h < 1 ? 95 - 60 * h : Math.max(4, 31 * Math.exp(-(h - 1) * 2.2) + 4); };
shot([18, 3], still(320, 393, 1), function (u, d, t) {
  return stage(Z.graph(110, 170, 470, 420, 10, [{ fn: potC, col: ORANGE, k: at(u, 0, 1.6) }, { fn: trayC, col: BLUE, k: at(u, .6, 1.2) }], { step: 2, xlab: "ساعات" }) +
    G("", T("الحلّة", 470, 330, 26, ORANGE), at(u, 1.2, .3)) + G("", T("الصينية", 230, 560, 26, BLUE), at(u, 1.6, .3)));
});
// 19 · many think food must cool fully before the fridge… no, don't wait more than an hour
shot(19, still(320, 393, 1), function (u, d, t) {   // waiting on the counter for it to cool right down: the clock runs, the thermometer creeps
  var Tn = 60 - 30 * at(u, 0, d + 3); return stage(kitchen() + Z.tray(340, 548, 380, { T: trayT(Tn), steam: .4 }) + Z.thermo(80, 230, 270, Tn, { band: 1, read: true }) + Z.clock(520, 150, 70, 1 + u * 1.2, { arc: Math.min(.99, u / 6) }) + G("", T("…", 520, 270, 50, INK, 800), at(u, .5, .3)));
});
shot([19, 3], still(320, 393, 1), function (u, d, t) { return stage(kitchen() + Z.tray(340, 548, 380, { T: trayT(30), steam: .4 }) + Z.thermo(80, 230, 270, 30, { band: 1, read: true }) + Z.clock(520, 150, 70, 4, { arc: .99 }) + cross(520, 150, 1.4, at(u, 0, .4))); });
shot([19, 4], still(320, 393, 1), function (u, d, t) { return stage(kitchen({ wy: 700 }) + Z.fridge(230, 740, 1.2, { item: at(u, .1, .8), ring: u > .9, cold: 1 }) + Z.clock(560, 90, 52, 1, { arc: .999, arcCol: BLUE }) + G("", T("ساعة", 470, 100, 28, BLUE), at(u, .3, .3))); });
// 20 · the recap: cool it fast… the fridge… eat it within a day… reheat once till it steams
function rbox(i, k, inner) { var x = i % 2 ? 470 : 170, y = i < 2 ? 220 : 540; return G("", '<g transform="translate(' + x + ' ' + y + ')"><rect x="-120" y="-120" width="240" height="240" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="1.8"/>' + inner + '</g>' + callout(String(i + 1), x - 104, y - 104, 1, 16), k); }
function recap(u, t, n) {
  var b = [Z.tray(0, 50, 190, { steam: 1, out: 1 }), Z.fridge(-34, 100, .42, { item: 1 }), '<rect x="-60" y="-56" width="120" height="110" rx="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="-60" y="-56" width="120" height="28" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>' + T("يوم", 0, 34, 34, INK) + T("1", 0, -34, 18, "#fbf8f1"), G("translate(0 70) scale(.62)", Z.microwave(0, 0, 1, { on: true, steam: 1, time: "2:00" }))];
  var s = ""; for (var i = 0; i < 4; i++) if (i < n) s += rbox(i, i === n - 1 ? at(u, 0, .35) : 1, b[i]); return stage(s);
}
shot([20, 1], still(320, 393, 1), function (u, d, t) { return recap(u, t, 1); });
shot([20, 2], still(320, 393, 1), function (u, d, t) { return recap(u, t, 2); });
shot([20, 3], still(320, 393, 1), function (u, d, t) { return recap(u, t, 3); });
shot([20, 4], still(320, 393, 1), function (u, d, t) { return recap(u, t, 4); });
shot([20, 5], fly(MID, [470, 540, 1.8], 1.8), function (u, d, t) { return recap(9, t, 4); });
// 21 · the oddest: this poisoning has a name in medical books: «fried rice syndrome»
function book(k) { return G("", '<path d="M-150 -90 Q-75 -110 0 -86 Q75 -110 150 -90 V100 Q75 80 0 104 Q-75 80 -150 100 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/><path d="M0 -86 V104" stroke="' + INK + '" stroke-width="2"/>' +
  [0, 1, 2, 3, 4].map(function (i) { return '<path d="M-130 ' + (-56 + i * 26) + ' H-24 M24 ' + (-56 + i * 26) + ' H130" stroke="#c6c6c0" stroke-width="5"/>'; }).join(""), k); }
shot(21, still(320, 393, 1), function (u, d, t) { return stage(G("translate(320 430) rotate(" + f(1.5 * Math.sin(t * 1.4)) + ")", book(at(u, .3, .4))) + G("", T("؟!", 320, 200, 90, ORANGE, 800), at(u, 0, .3))); });
shot([21, 3], fly(MID, [320, 380, 1.3], 1.8), function (u, d, t) { return stage(G("translate(320 430)", book(1)) + tag("متلازمة الرز المقلي", 320, 230, at(u, 0, .3), 30, ORANGE) + G("translate(320 430) scale(.55)", Z.wok(0, 0, 1)) + Z.steamUp(320, 410, 160, 8, 1, 180, 14)); });
// 22 · restaurants boiled the rice in the morning, left it out all day, and fried it for customers at night
function sky(k) { return Z.sunIcon(130, 110, 32) + G("", '<path d="M190 110 H450" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="10 8"/>', k) + G("", Z.moonIcon(510, 110, 32), k); }
shot([22, 1], still(320, 393, 1), function (u, d, t) { return stage(kitchen({ hob: true }) + Z.sunIcon(130, 110, 32) + Z.flame(320, 556, 240, 1.3) + Z.pot(320, 528, { w: 300, h: 210, lid: 0, lvl: .55, T: function () { return 100; }, steam: 1, boil: 1 })); });
shot([22, 2], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, d); return stage(kitchen() + sky(k) + Z.pot(320, 552, { w: 300, h: 210, lid: 0, lvl: .55, T: potT(70 - 40 * k, 50 - 25 * k), steam: 1 - k }) + G("", bugsIn(Math.floor(30 * k), t), 1)); });
shot([22, 3], still(320, 393, 1), function (u, d, t) { return stage(kitchen({ hob: true }) + sky(1) + Z.flame(320, 556, 260, 1.4) + Z.wok(300, 500, 1.1) + Z.steamUp(300, 470, 220, 7, 1, 150, 14)); });
// 23 · it's not the microwave… it's the pot
shot(23, still(320, 393, 1), function (u, d, t) { return stage(kitchen() + Z.microwave(170, 540, .75, { on: true, steam: 1 }) + Z.steamUp(150, 420, 100, 5, 1, 120, 12) + Z.pot(470, 552, { w: 220, h: 160, cut: false, lid: 1 })); });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return stage(kitchen() + Z.microwave(170, 540, .75, { on: true, steam: 1 }) + Z.steamUp(150, 420, 100, 5, 1, 120, 12) + Z.pot(470, 552, { w: 220, h: 160, cut: false, lid: 1 }) + check(170, 330, 1.3, at(u, .1, .4), OLIVE)); });
shot([23, 2], fly(MID, [430, 440, 1.3], 1.8), function (u, d, t) { return stage(kitchen() + Z.microwave(170, 540, .75, { on: true, steam: 1 }) + Z.steamUp(150, 420, 100, 5, 1, 120, 12) + Z.pot(470, 552, { w: 220, h: 160, cut: false, lid: 1 }) + check(170, 330, 1.3, 1, OLIVE) + cross(470, 300, 1.5, at(u, .1, .4)) + G("", '<circle cx="470" cy="470" r="' + f(150 + 4 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>', at(u, .3, .3))); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
function hookMan(t, face, o) {
  var hx = 304, hy = 640, hs = 2.1, br = (Math.sin(t * 1.7) + 1) / 2;
  var man = PERSON.front({ x: hx, y: hy, s: hs, legs: "stand", outfit: "home", breath: br, lean: 2.2 * Math.sin(t * 1.3), head: { tilt: 4 * Math.sin(t * .9), turn: .15 * Math.sin(t * .7) }, face: Object.assign({ eyes: Math.sin(t * 2.3) > .97 ? .05 : 1 }, face),
    arms: [{ to: [hx - 30 * hs, hy - 50 * hs], hand: "relaxed", bend: 1, front: true }, { to: [hx + 30 * hs, hy - 50 * hs], hand: "relaxed", bend: -1, front: true }] });
  return Z.wall(600) + man.svg + '<path d="M' + (hx + 20) + ' ' + (hy - 140) + ' L' + (hx + 66) + ' ' + (hy - 200) + '" stroke="#a8a399" stroke-width="7" stroke-linecap="round"/>' + Z.plate(hx, hy - 110, 1.0, {}) + Z.steamUp(hx - 70, hy - 150, 90, 7, 1, 110, 18) + Z.counter(600, null);
}
SCENE.intro = function (svg, t, li) {
  window.__t = t;   // the drawings' own life (steam, flames) runs on the page time
  // line 0: he is about to eat yesterday's rice — ✗. line 1: the warning (poisoning). line 2: the microwave is crossed out
  var s = D(), l0 = LN[0], u0 = t - l0.start;
  if (li === 0) s += hookMan(t, { mouth: u0 < 1.2 ? "smile" : "o", eyes: u0 < 1.2 ? 1 : 1.2, brows: u0 < 1.2 ? "neutral" : "raised" }) + chip("بايت من امبارح", 150, 120, ORANGE, ease((u0 - .9) / .3)) + cross(500, 130, 1.4 * (1 + .1 * Math.sin(t * 5)), ease((u0 - 1.6) / .4));
  if (li === 1) { var u1 = t - LN[1].start; s += hookMan(t, { mouth: "frown", brows: "worried" }) + Z.warn(500, 130 + 6 * Math.sin(t * 4), .9 * pop(u1 / .4) * (1 + .1 * Math.sin(t * 5))) + chip("تسمم", 150, 120, ORANGE, ease(u1 / .3)); }
  if (li === 2) { var u2 = t - LN[2].start; s += Z.wall(600) + Z.counter(600, null) + Z.microwave(304, 590, 1.1, { on: true, steam: 1, time: "1:00" }) + Z.steamUp(304, 360, 240, 9, 1, 230, 26) + cross(304, 380, 1.8 * (1 + .1 * Math.sin(t * 5)), ease((u2 - 1.2) / .4)); }
  return s;
};
SCENE.bumper = function (u, t) { window.__t = t; return D() + '<rect x="0" y="150" width="180" height="60" fill="#d9d2c2"/>' + Z.flame(90, 152, 90, 1) + Z.pot(90, 140, { w: 110, h: 76, lid: 0, lvl: .6, T: function () { return 100; }, boil: 1, steam: .9 }); };
SCENE.outro = function (svg, u, t) {
  window.__t = t; return D() + G("translate(20 0) scale(.5)", Z.pot(240, 520, { w: 300, h: 210, lid: 1, T: potT(50, 30), trap: 1 })) + G("translate(250 140) scale(.42)", Z.thermo(0, 0, 260, 40, { band: 1 })) +
    G("translate(300 0) scale(.5)", Z.tray(200, 520, 300, { steam: 1, out: 1 })) + G("translate(470 4) scale(.4)", Z.fridge(140, 620, 1, { item: 1 })) +
    callout("1", 140, 130, ease(u / .3)) + callout("2", 300, 100, ease(u / .3 - .5)) + callout("3", 70, 70, ease(u / .3 - 1)) + callout("4", 520, 60, ease(u / .3 - 1.5));
};
