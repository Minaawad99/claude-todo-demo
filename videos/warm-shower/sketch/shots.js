// ── «ليه الدُّش الدافي بينيّمك أسرع؟» — shots. Drawings in draw.js (WS.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds dead still on one drawing for several lines, then flies (eased ~1.8 s) in
// onto the part being talked about and later back out. The life is inside the drawing: water, steam, blood cells, heat.
var SKC = Object.assign({}, PERSON.colors);
var BARE = { base: "casual", colors: { socks: "#e0a98a" } };                       // after the shower: T-shirt, bare forearms and feet
var SHOWERED = { base: "casual", colors: { shirt: "#e0a98a", shirtD: "#c07f62", pants: "#e0a98a", pantsD: "#c07f62", socks: "#e0a98a" } };   // in the shower, behind the frosted glass
function br(t) { return (Math.sin(t * 1.7) + 1) / 2; }
function blink(t, ph) { return ((t + (ph || 0)) % 3.3) < .13 ? .05 : 1; }
var LASTJ = null;
// a man standing, front view. fl = floor line; o.face, o.arms, o.outfit, o.towel
function man(x, fl, s, t, o) {
  o = o || {}; var y = fl - 212 * s;
  var P = PERSON.front({ x: x, y: y, s: s, legs: "stand", outfit: o.outfit || BARE, breath: br(t), head: { tilt: (o.tilt || 0) + 1.5 * Math.sin(t * .9), turn: o.turn || 0 },
    face: Object.assign({ eyes: blink(t), brows: "neutral", mouth: "neutral" }, o.face || {}), arms: o.arms });
  LASTJ = P.joints; var s2 = P.svg;
  if (o.towel) { var a = P.joints.sh[0], b = P.joints.sh[1], hx = P.joints.head[0];   // a towel round the neck, both ends down the chest
    s2 += '<path d="M' + f(a[0] + 4 * s) + ' ' + f(a[1] - 6 * s) + ' Q' + f(hx) + ' ' + f(a[1] - 26 * s) + ' ' + f(b[0] - 4 * s) + ' ' + f(b[1] - 6 * s) + ' L' + f(b[0] - 14 * s) + ' ' + f(b[1] + 70 * s) + ' L' + f(b[0] - 34 * s) + ' ' + f(b[1] + 70 * s) + ' L' + f(hx + 10 * s) + ' ' + f(a[1] + 4 * s) + ' L' + f(hx - 10 * s) + ' ' + f(a[1] + 4 * s) + ' L' + f(a[0] + 34 * s) + ' ' + f(a[1] + 70 * s) + ' L' + f(a[0] + 14 * s) + ' ' + f(a[1] + 70 * s) + ' Z" fill="#f6f4ee" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M' + f(a[0] + 14 * s) + ' ' + f(a[1] + 60 * s) + ' h' + f(20 * s) + ' M' + f(b[0] - 34 * s) + ' ' + f(b[1] + 60 * s) + ' h' + f(20 * s) + '" stroke="' + BLUE + '" stroke-width="' + f(4 * s) + '"/>'; }
  return s2;
}
// the man in bed, flat on his back, head to the right (as «القيلولة»). o.eyes, o.brows, o.mouth
function sleeper(x, fl, t, o) {
  o = o || {}; var st = fl - 104;
  var P = PERSON.side({ x: x, y: st - 29, s: 1, dir: -1, rot: 90, outfit: BARE, breath: br(t * .8), head: { tilt: 0 },
    legs: [{ hip: 0, knee: 5, ankle: -12 }, { hip: 3, knee: 8, ankle: -8 }], arms: [{ sh: -4, el: 135, wrist: 55 }, { sh: 4, el: 18 }],
    face: { eyes: o.eyes == null ? 0 : o.eyes, brows: o.brows || "neutral", mouth: o.mouth || "neutral" } });
  LASTJ = P.joints;
  return '<ellipse cx="' + f(P.joints.head[0] + 4) + '" cy="' + f(st - 8) + '" rx="46" ry="15" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + P.svg;
}
function bedScene(t, o) {   // the bed across the panel, the man in it; o.awake, o.blanket, o.hot (glow on the body)
  o = o || {}; var fl = 560, s = WS.bedSide(60, fl, 520) + sleeper(300, fl, t, { eyes: o.awake ? blink(t) : 0, brows: o.awake ? "worried" : "neutral", mouth: o.awake ? "frown" : "neutral" });
  if (o.blanket !== false) s += cover(fl, t);
  return s + '<path d="M-400 ' + fl + ' H1040" stroke="' + INK + '" stroke-width="2.4"/>';
}
// the blanket over the whole body up to the shoulders (arms under it), tented over the toes, a folded cuff at the chest; it rises with the breath
function cover(fl, t) {
  var b = 3 * br(t * .8), y0 = fl - 104;
  var top = [[64, y0 + 10], [78, y0 - 78], [100, y0 - 86], [122, y0 - 70], [170, y0 - 62], [240, y0 - 76], [300, y0 - 90 - b], [370, y0 - 96 - b], [430, y0 - 92 - b]];
  var d = "M" + top.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L");
  var sm = WS.line(top, "none", 0).match(/d="([^"]+)"/)[1];
  var body = '<path d="' + sm + ' L436 ' + f(y0 - 60) + ' L440 ' + f(y0 + 36) + ' Q250 ' + f(y0 + 44) + ' 60 ' + f(y0 + 36) + ' Z" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  var cuff = '<path d="M408 ' + f(y0 - 94 - b) + ' L432 ' + f(y0 - 92 - b) + ' L440 ' + f(y0 + 36) + ' L418 ' + f(y0 + 38) + ' Z" fill="#dbe4ea" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  var folds = WS.line([[150, y0 - 56], [160, y0 + 34]], "#3b5a70", 2) + WS.line([[260, y0 - 58], [268, y0 + 36]], "#3b5a70", 2) + WS.line([[350, y0 - 70 - b], [356, y0 + 36]], "#3b5a70", 2) + WS.line([[96, y0 - 80], [104, y0 + 30]], "#3b5a70", 2);
  return body + folds + cuff;
}
function zzz(x, y, t, sz) { sz = sz || 30; var s = ""; for (var i = 0; i < 3; i++) { var p = (t * .45 + i / 3) % 1; s += G("", N("z", x + p * 40 + i * 4, y - p * 90, sz * (.6 + .5 * p), BLUE), Math.sin(p * Math.PI)); } return s; }
// the body's inside heat: an orange core over the trunk; o.core 0..1, o.limbs 0..1 (blood running to the hands and feet), o.out 0..1 (heat leaving)
function bodyHeat(J, s, t, o) {
  o = o || {}; var g = "", cx = (J.sh[0][0] + J.sh[1][0]) / 2, cy = lerp(J.sh[0][1], J.hip[0][1], .55);
  if (o.limbs) g += '<path d="M' + f(cx + 8 * s) + ' ' + f(cy - 38 * s) + ' c-10 -10 -22 -2 -14 10 l14 14 l14 -14 c8 -12 -4 -20 -14 -10 z" fill="' + WS.RED + '" stroke="' + INK + '" stroke-width="2" transform="translate(' + f(-cx * (s - 1) * 0) + ' 0)"/>';
  if (o.core) g += '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(58 * s) + '" ry="' + f(120 * s) + '" fill="' + ORANGE + '" opacity="' + f(.32 * o.core * (.85 + .15 * Math.sin(t * 2.4))) + '" stroke="' + ORANGE + '" stroke-width="2.4" stroke-dasharray="8 6"/>';
  if (o.limbs) {
    var k = clamp(o.limbs), hc = [cx + 8 * s, cy - 50 * s], pv = [cx, J.hip[0][1] - 10 * s], wd = function (a, b, d) { return [lerp(a[0], b[0], .5) + d * s, lerp(a[1], b[1], .5)]; };
    var paths = [[hc, [J.sh[0][0] + 10 * s, J.sh[0][1] + 6 * s], wd(J.sh[0], J.el[0], 2), J.el[0], J.wr[0]], [hc, [J.sh[1][0] - 10 * s, J.sh[1][1] + 6 * s], wd(J.sh[1], J.el[1], -2), J.el[1], J.wr[1]],
      [hc, pv, [J.hip[0][0] + 4 * s, J.hip[0][1] + 10 * s], J.knee[0], J.ankle[0]], [hc, pv, [J.hip[1][0] - 4 * s, J.hip[1][1] + 10 * s], J.knee[1], J.ankle[1]]];
    paths.forEach(function (p, i) { var d = "M" + p.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L");
      g += '<path d="' + d + '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - k) + '" stroke="' + WS.RED + '" stroke-width="' + f(4.5 * s) + '" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>';
      if (k > .9) g += WS.cells(p, 5, .6, 3.6 * s, "#ef8b7a", i * .2);
      var e = p[p.length - 1]; g += '<circle cx="' + f(e[0]) + '" cy="' + f(e[1] + (i > 1 ? 14 * s : 26 * s)) + '" r="' + f(30 * s) + '" fill="' + ORANGE + '" opacity="' + f(.38 * clamp(k * 2 - 1) * (.85 + .15 * Math.sin(t * 3 + i))) + '"/>'; });
  }
  if (o.out) [J.wr[0], J.wr[1], J.ankle[0], J.ankle[1]].forEach(function (e, i) { g += WS.heatRise(e[0] + (i % 2 ? 24 : -24) * s, e[1] + (i > 1 ? 10 : 30) * s, 36 * s, o.out, 2, i % 2 ? 50 : -50); });
  return g;
}
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .38, sz, "#fbf8f1", 800)); }
function ring(x, y, r, col, t, sp) { var p = (t * (sp || .8)) % 1; return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r * (1 + .9 * p)) + '" fill="none" stroke="' + col + '" stroke-width="4" opacity="' + f(.8 * (1 - p)) + '"/>'; }
function qmark(x, y, k, sz) { return G("", T("؟", x, y, sz || 130, ORANGE, 800), clamp(k)); }

// ── 4 · the rule: «قبل ما نشرح… قاعدة صغيرة» — a thermometer on a card, the rule tag
var CARD = [320, 393, 1];
shot(4, still(320, 393, 1), function (u, d, t) {
  return paper() + tag("قاعدة", 320, 170, at(u, .1, .4), 40, ORANGE) + WS.thermo(320, 250, 300, .62 + .03 * Math.sin(t * 2), ORANGE, 1.1) + ring(320, 591, 30, ORANGE, t) + G("", T("خليك فاكرها", 320, 720, 30, INK, 800), at(u, 1.4, .4));
});
// ── 5 · the inside of your body isn't the same temperature all day: the man, his core glowing
var MAN = { x: 320, fl: 712, s: 1.3 };
shot(5, still(320, 420, 1), function (u, d, t) {
  var s = paper() + man(MAN.x, MAN.fl, MAN.s, t, { face: { brows: "neutral", mouth: "neutral" } }) + bodyHeat(LASTJ, MAN.s, t, { core: at(u, .2, .6) });
  return s + label(340, 330, 520, 250, "من جوه", OLIVE, at(u, .6, .5), 24) + G("", WS.thermo(80, 180, 160, .55 + .2 * Math.sin(t * 1.4), ORANGE, .8), at(u, .9, .4));
});
// ── 6 · from an hour or two before bedtime it falls, about a degree — the night curve
var GR = [70, 230, 520, 380];
function graph(o) { return WS.coreTemp(GR[0], GR[1], GR[2], GR[3], o); }
shot(6, still(330, 420, 1), function (u, d, t) { return paper() + T("حرارة جسمك من جوه", 330, 150, 26, INK, 800) + graph({ k: at(u, .1, 1.6), bed: at(u, .6, .4) }); });
shot([6, 2], still(330, 420, 1), function (u, d, t) { var k = .38 + .62 * at(u, 0, d + .3); return paper() + T("حرارة جسمك من جوه", 330, 150, 26, INK, 800) + graph({ k: k, bed: 1, dot: k, fill: 1 }); });
shot([6, 3], fly([330, 420, 1], [490, 470, 1.45], 1.8), function (u, d, t) { return paper() + T("حرارة جسمك من جوه", 330, 150, 26, INK, 800) + graph({ k: 1, bed: 1, fill: 1, drop: at(u, .4, 1) }); });
// ── 7 · the fall is the signal to your brain: let's sleep — brain, moon, the man in bed
shot(7, fly([490, 470, 1.45], [330, 420, 1], 1.8), function (u, d, t) { return paper() + T("حرارة جسمك من جوه", 330, 150, 26, INK, 800) + graph({ k: 1, bed: 1, fill: 1, drop: 1 }); });
shot([7, 1], still(320, 393, 1), function (u, d, t) {
  var k = at(u, .1, .5), p = (t * .9) % 1;
  return paper() + bedScene(t, { awake: false }) + zzz(430, 330, t, 34) + WS.brain(170, 210, 1.5, WS.mixc("#e3b6a8", "#a9bfd0", k)) + WS.moonIcon(500, 140, 40) +
    G("", '<circle cx="170" cy="210" r="' + f(70 + 60 * p) + '" fill="none" stroke="' + BLUE + '" stroke-width="3"/>', (1 - p) * k) + chip("يلا ننام", 170, 320, BLUE, at(u, .4, .3));
});
// ── 8 · so what does the warm shower do? — the bathroom, the shower running, steam
var BATH = { x: 40, fl: 720 };
function showerScene(u, t, o) {
  o = o || {}; var fl = BATH.fl, s = paper() + WS.bathroom(BATH.x, fl, 560);
  var body = man(330, fl, 1.25, t, { outfit: SHOWERED, face: { eyes: o.eyes == null ? .1 : o.eyes, mouth: "smile", brows: "raised" }, tilt: -4,
    arms: [{ to: [270, 420], hand: "relaxed", bend: 1 }, { to: [390, 420], hand: "relaxed", bend: -1 }] });
  var J = LASTJ, gy = J.sh[0][1] - 6;
  s += body + WS.showerHead(360, 120, t, o.on == null ? 1 : o.on, gy - 120);
  // the frosted glass door from the shoulders down: the body is only a soft shape behind it
  s += '<rect x="150" y="' + f(gy) + '" width="360" height="' + f(fl - gy) + '" fill="#e6eef0" opacity=".9" stroke="' + INK + '" stroke-width="2.6"/>' +
    '<path d="M180 ' + f(gy + 40) + ' l60 -30 M190 ' + f(gy + 90) + ' l110 -60 M420 ' + f(gy + 260) + ' l70 -40" stroke="#fbfdfd" stroke-width="5" stroke-linecap="round" opacity=".9"/>' + R(500, gy + 120, 10, 90, "#c9cdd0", 2, 4);
  for (var i = 0; i < 12; i++) { var q = (t * .25 + i / 12) % 1, xx = 170 + (i * 53) % 320, yy = gy + 30 + q * (fl - gy - 60); s += '<ellipse cx="' + f(xx) + '" cy="' + f(yy) + '" rx="3" ry="5" fill="' + WS.WATER + '" opacity=".75"/>'; }   // drops running down the glass
  return s + WS.steam(330, gy - 40, 300, o.steam == null ? 1 : o.steam, t);
}
shot(8, still(320, 393, 1), function (u, d, t) { return showerScene(u, t, { steam: at(u, .2, 1) }) + qmark(560, 250, at(u, .2, .3), 110); }, { tr: "fade" });
// ── 9 · the water, 40 to 42 degrees, warms your skin — the thermometer, then into the skin
shot(9, still(320, 393, 1), function (u, d, t) { return showerScene(u, t) + iconBox(130, 150, 170, WS.thermo(0, -62, 90, .4 + .45 * at(u, .3, 1.2), ORANGE, 1) + '', at(u, 0, .3)) + numBox("40–42°", 130, 285, at(u, .6, .3), 24); });
var SK = { x: 70, y: 320, w: 470 }, SKV = [330, 430, 1];
shot([9, 2], still(SKV[0], SKV[1], SKV[2]), function (u, d, t) { return paper() + WS.skinCut(SK.x, SK.y, SK.w, { water: 1, warm: at(u, .2, d), labels: at(u, .3, .6) }); });
// ── 10 · the body widens the vessels under the skin… especially in the hands and feet, and sends them a lot of blood
shot(10, fly(SKV, [330, 560, 1.7], 1.8), function (u, d, t) { return paper() + WS.skinCut(SK.x, SK.y, SK.w, { water: 1, warm: 1, flow: 1, dil: at(u, .6, 2) }); });
shot([10, 2], still(320, 420, 1), function (u, d, t) {   // the whole man: blood running out to the hands and feet
  return paper() + man(MAN.x, MAN.fl, MAN.s, t, {  }) + bodyHeat(LASTJ, MAN.s, t, { core: 1, limbs: at(u, .1, 1.6) });
});
var HAND = [320, 520, 1.15];
shot([10, 4], still(320, 393, 1), function (u, d, t) { return paper() + WS.handArt(HAND[0], HAND[1], HAND[2], { k: at(u, .1, 1.4), flow: 1 }) + label(254, 465, 120, 640, "شرايين الإيد", OLIVE, at(u, .5, .5), 26); });
shot([10, 5], still(320, 393, 1), function (u, d, t) { return paper() + WS.handArt(HAND[0], HAND[1], HAND[2], { k: 1, flow: 1, glow: .3 * at(u, 0, 1) }) + label(254, 465, 120, 640, "شرايين الإيد", OLIVE, 1, 26) + arrow(320, 760, 320, 690, WS.RED, 6, at(u, .1, .5)); });
// ── 11 · so what difference does that make? — the hand held, a question mark
shot(11, fly([320, 393, 1], [320, 360, .82], 1.8), function (u, d, t) { return paper() + WS.handArt(HAND[0], HAND[1], HAND[2], { k: 1, flow: 1, glow: .3 }) + qmark(560, 220, at(u, .1, .3), 140); });
// ── 12 · out of the shower, that blood gives its heat away, out of the hands and feet
shot(12, still(320, 420, 1), function (u, d, t) {
  return paper() + man(MAN.x, MAN.fl, MAN.s, t, { face: { mouth: "smile", eyes: blink(t) } }) + bodyHeat(LASTJ, MAN.s, t, { core: 1, limbs: 1 }) + G("", WS.showerIcon(560, 150, 1.1), 1 - at(u, .3, .6));
});
shot([12, 2], still(320, 420, 1), function (u, d, t) { return paper() + man(MAN.x, MAN.fl, MAN.s, t, { face: { mouth: "smile", eyes: blink(t) } }) + bodyHeat(LASTJ, MAN.s, t, { core: 1 - .4 * at(u, .5, d), limbs: 1, out: at(u, 0, .8) }); });
shot([12, 3], fly([320, 420, 1], [380, 520, 1.6], 1.8), function (u, d, t) { return paper() + man(MAN.x, MAN.fl, MAN.s, t, { face: { mouth: "smile", eyes: blink(t) } }) + bodyHeat(LASTJ, MAN.s, t, { core: .6, limbs: 1, out: 1 }); });
// ── 13 · like a car's radiator: hot water runs through it, the air takes its heat
var RAD = [330, 420];
shot(13, still(320, 400, 1), function (u, d, t) { return paper() + WS.radiator(RAD[0], RAD[1], 1, t, { flow: 0 }) + label(180, 300, 120, 150, "الردياتير", OLIVE, at(u, .3, .5), 24) + iconBox(520, 130, 150, G("scale(.36)", carFront()), at(u, .1, .3)); });
shot([13, 2], still(320, 400, 1), function (u, d, t) { return paper() + WS.radiator(RAD[0], RAD[1], 1, t, { flow: 1 }) + label(180, 300, 120, 150, "الردياتير", OLIVE, 1, 24) + chip("مية سخنة", 110, 150, ORANGE, at(u, .1, .3)); });
shot([13, 4], still(320, 400, 1), function (u, d, t) { return paper() + WS.radiator(RAD[0], RAD[1], 1, t, { flow: 1, air: at(u, 0, .6), heat: at(u, .6, .8) }) + chip("مية سخنة", 110, 150, ORANGE, 1) + chip("هوا", 70, 460, BLUE, at(u, .1, .3)) + chip("أبرد", 540, 690, BLUE, at(u, .9, .3)); });
function carFront() {   // a small car from the front, the radiator grille lit
  return R(-150, -60, 300, 110, "#c9cdd0", 3, 26) + '<path d="M-110 -60 L-80 -130 H80 L110 -60 Z" fill="#dfe3e5" stroke="' + INK + '" stroke-width="3"/>' + R(-60, -20, 120, 50, ORANGE, 3, 6) +
    '<path d="M-50 -10 h100 M-50 0 h100 M-50 10 h100 M-50 20 h100" stroke="' + INK + '" stroke-width="2"/>' + C(-110, -10, 20, "#f6efe0", 3) + C(110, -10, 20, "#f6efe0", 3) + R(-140, 50, 50, 40, INK, 0, 6) + R(90, 50, 50, 40, INK, 0, 6);
}
// ── 14 · so the inside cools faster, and the brain gets the sleep signal early — the two curves
shot(14, still(330, 420, 1), function (u, d, t) { return paper() + T("حرارة جسمك من جوه", 330, 150, 26, INK, 800) + graph({ k: 1, bed: 1, fast: at(u, .2, 1.8), shower: at(u, 0, .4) }) + ring(WS.TX(21.5, GR[0], GR[2]), GR[1] - 34, 22, BLUE, t); });
shot([14, 2], fly([330, 420, 1], [270, 470, 1.45], 1.8), function (u, d, t) {
  var X = function (h) { return WS.TX(h, GR[0], GR[2]); };
  return paper() + T("حرارة جسمك من جوه", 330, 150, 26, INK, 800) + graph({ k: 1, bed: 1, fast: 1, shower: 1, dot: .27 + .2 * ((t * .25) % 1) }) + G("", WS.brain(X(22.6), 520, .7, "#a9bfd0") + chip("بدري", X(22.6), 600, BLUE, at(u, .6, .3), 18), at(u, .1, .4)) + arrow(X(23.6), 300, X(22.9), 300, BLUE, 5, at(u, .3, .4));
});
// ── 15 · why an hour and a half exactly, not right before bed? — the clock
shot(15, still(320, 393, 1), function (u, d, t) { return paper() + WS.clockFace(320, 380, 170, 90, at(u, .1, 1.6)) + numBox("90", 320, 640, at(u, 1.2, .3), 40) + T("دقيقة", 320, 700, 24, INK, 700) + qmark(560, 200, at(u, .3, .3), 120); });
// ── 16 · the bio line: the drawing blurs, a hand taps the link (the user's rule)
shot(16, still(320, 393, 1), function (u, d, t) {
  var tap = (u % 1.1) < .18 ? 1 : 0, k = at(u, .1, .4);
  var bg = '<filter id="wsBlur"><feGaussianBlur stdDeviation="' + f(7 * k) + '"/></filter><g filter="url(#wsBlur)" opacity="' + f(1 - .35 * k) + '">' + WS.clockFace(320, 380, 170, 90, 1) + numBox("90", 320, 640, 1, 40) + '</g>';
  var phone = R(190, 220, 260, 470, "#2f2a28", 3, 30) + R(204, 250, 232, 410, "#f4ecdb", 0, 10) + T("@إيه_الحكاية", 320, 320, 20, INK, 800) + R(240, 380, 160, 44, "#e9c440", 2, 22) + T("اللينك ↑", 320, 409, 20, INK, 800) +
    G("", '<circle cx="320" cy="402" r="' + f(30 + 30 * ((u % 1.1) / 1.1)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>', 1 - (u % 1.1) / 1.1);
  var hand = PERSON.hand([360, 500 + 10 * tap], -Math.PI / 2 - .3, "point", 1, 3.4, SKC);
  return paper() + bg + G("translate(0 " + f(60 * (1 - k)) + ")", phone + hand, k) + chip("اللينك في البايو ↑", 320, 150, "#e9c440", at(u, .3, .3), 26).replace(/fill="#fbf8f1"/, 'fill="' + INK + '"');
});
// ── 17 · back to the hour and a half
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + WS.clockFace(320, 380, 170, 90, 1) + numBox("90", 320, 640, 1, 40) + T("دقيقة", 320, 700, 24, INK, 700); });
// ── 18 · the cooling takes time: sleep straight out of the shower and you're still warm
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + WS.clockFace(320, 380, 170, 90, 1) + numBox("90", 320, 640, 1, 40) + T("دقيقة", 320, 700, 24, INK, 700) + WS.heatRise(320, 180, 200, .3 + .2 * Math.sin(t), 3) + chip("التبريد بياخد وقت", 320, 150, BLUE, at(u, .1, .3)); });
shot([18, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + bedScene(t, { awake: true }) + WS.thermo(530, 120, 190, .85 + .03 * Math.sin(t * 3), ORANGE, .9) + ring(530, 300, 22, ORANGE, t) + WS.heatRise(300, 400, 240, 1, 5) + G("", WS.showerIcon(110, 150, 1.2), at(u, 0, .3)) + arrow(170, 160, 240, 230, INK, 4, at(u, .2, .4));
});
shot([18, 4], fly([320, 393, 1], [410, 360, 1.35], 1.8), function (u, d, t) { return paper() + bedScene(t, { awake: true }) + WS.thermo(530, 120, 190, .85 + .03 * Math.sin(t * 3), ORANGE, .9) + ring(530, 300, 22, ORANGE, t) + WS.heatRise(300, 400, 240, 1, 5) + chip("لسه دافي", 300, 230, ORANGE, at(u, 0, .3)) + cross(120, 200, 1.1, at(u, .4, .5)); });
// ── 19 · 2019, the University of Texas: more than 5,000 studies in, only 17 through
shot(19, still(320, 393, 1), function (u, d, t) { return paper() + numBox("2019", 320, 200, at(u, 0, .3), 50) + G("", T("جامعة تكساس", 320, 300, 34, INK, 800) + T("أوستن", 320, 345, 22, MUTE, 700), at(u, 1, .4)); });
var FUN = [320, 400];
shot([19, 2], still(320, 430, .95), function (u, d, t) { return paper() + WS.funnel(FUN[0], FUN[1], at(u, 0, 1.8), 0, t) + numBox(count(5322, at(u, .2, 1.4)), 320, 110, at(u, 0, .3), 36); });
shot([19, 4], fly([320, 430, .95], [320, 600, 1.3], 1.8), function (u, d, t) { return paper() + WS.funnel(FUN[0], FUN[1], 1, at(u, .4, d), t) + numBox("5,322", 320, 110, 1, 36) + ring(320, 380, 60, ORANGE, t, .6) + (at(u, .4, d) > .05 ? numBox(String(Math.max(1, Math.round(17 * at(u, .4, d)))), 320, 760, 1, 40) : ""); });
// ── 20 · a warm shower 1–2 hours before bed: asleep about 10 minutes sooner, best at an hour and a half
var TL = { x: 60, y: 330, w: 520 };
function timeline(u, o) {   // hours before bedtime, right to left: the bed at the right end (RTL reading: now ← bed)
  o = o || {}; var X = function (h) { return TL.x + TL.w - h / 3 * TL.w; }, s = "";
  s += line2([[TL.x, TL.y], [TL.x + TL.w, TL.y]], INK, 4) + WS.bedIcon(X(0), TL.y - 40, 1);
  [0, 1, 2, 3].forEach(function (h) { s += line2([[X(h), TL.y - 10], [X(h), TL.y + 10]], INK, 3) + T(h ? h + " س" : "النوم", X(h), TL.y + 40, 20, INK, 800); });
  if (o.win) s += '<rect x="' + f(X(2)) + '" y="' + f(TL.y - 26) + '" width="' + f((X(1) - X(2)) * clamp(o.win)) + '" height="52" fill="' + ORANGE + '" opacity=".3" stroke="' + ORANGE + '" stroke-width="2"/>';
  if (o.best) s += G("", WS.showerIcon(X(1.5), TL.y - 70, 1) + line2([[X(1.5), TL.y - 40], [X(1.5), TL.y + 24]], BLUE, 4) + chip("ساعة ونص", X(1.5), TL.y + 85, BLUE, o.best) + ring(X(1.5), TL.y, 24, BLUE, window.__t), clamp(o.best));
  return s;
}
function line2(p, c, w) { return WS.line(p, c, w); }
shot(20, still(320, 393, 1), function (u, d, t) { return paper() + timeline(u, { win: at(u, .8, 1.2) }) + G("", WS.showerIcon(170, 220, 1.1), at(u, .1, .3)); });
shot([20, 3], still(320, 393, 1), function (u, d, t) {   // two clocks: falling asleep, without and with the shower
  var k = at(u, .2, 1.4);
  return paper() + timeline(u, { win: 1 }) + WS.clockFace(180, 600, 80, 30, .2 + .8 * k, MUTE) + WS.clockFace(460, 600, 80, 20, .2 + .8 * k, BLUE) + T("من غير", 180, 725, 20, MUTE, 800) + T("بالدُّش", 460, 725, 20, BLUE, 800) + T("وقت ما تنام", 320, 500, 24, INK, 800) + chip("10 دقايق أسرع", 460, 770, BLUE, at(u, 1.4, .3));
});
shot([20, 5], fly([320, 393, 1], [320, 400, 1.5], 1.8), function (u, d, t) { return paper() + timeline(u, { win: 1, best: at(u, .2, .4) }) + WS.clockFace(180, 600, 80, 30, 1, MUTE) + WS.clockFace(460, 600, 80, 20, 1, BLUE) + T("من غير", 180, 725, 20, MUTE, 800) + T("بالدُّش", 460, 725, 20, BLUE, 800) + T("وقت ما تنام", 320, 500, 24, INK, 800) + chip("10 دقايق أسرع", 460, 770, BLUE, 1); });
// ── 21 · many think the secret is that the shower warms you. No.
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + showerScene(u, t, { eyes: .1 }) + G("", R(130, 30, 300, 96, PAPER, 2.4, 10) + T("السر إنه بيدفّيك؟", 280, 92, 30, INK, 800), at(u, .2, .3)) + cross(510, 80, 1.2, at(u, Math.max(.6, LN[21].end - LN[21].start - 1), .5)); });
// ── 22 · the secret is that it lets you cool afterwards
shot(22, still(320, 393, 1), function (u, d, t) {
  return paper() + WS.thermo(220, 200, 300, .85 - .45 * at(u, .1, d), WS.mixc(ORANGE, BLUE, at(u, .1, d)), 1.1) + arrow(380, 260, 380, 520, BLUE, 8, at(u, .2, .6)) + chip("بيبرّدك بعده", 430, 640, BLUE, at(u, .6, .3)) + check(500, 200, 1.4, at(u, .9, .4));
});
// ── 23 · bottom line: warm shower → blood to the hands and feet → the heat goes out → the body cools and sleeps
shot(23, still(320, 393, 1), function (u, d, t) { return showerScene(u, t) + callout("1", 560, 150, at(u, 1.0, .3), 26); });
shot([23, 2], still(320, 420, 1), function (u, d, t) { return paper() + man(MAN.x, MAN.fl, MAN.s, t, { face: { mouth: "smile", eyes: blink(t) } }) + bodyHeat(LASTJ, MAN.s, t, { core: 1, limbs: at(u, 0, 1) }) + callout("1", 560, 150, 1, 26) + callout("2", 560, 220, at(u, .3, .3), 26); });
shot([23, 4], still(320, 420, 1), function (u, d, t) { return paper() + man(MAN.x, MAN.fl, MAN.s, t, { face: { mouth: "smile", eyes: blink(t) } }) + bodyHeat(LASTJ, MAN.s, t, { core: .6, limbs: 1, out: 1 }) + callout("1", 560, 150, 1, 26) + callout("2", 560, 220, 1, 26) + callout("3", 560, 290, at(u, .1, .3), 26); });
shot([23, 5], still(320, 393, 1), function (u, d, t) { return paper() + bedScene(t) + zzz(430, 330, t, 34) + WS.thermo(530, 120, 190, .35, BLUE, .9) + callout("4", 120, 150, at(u, .3, .3), 26); });
// ── 24 · the oddest: the strongest sign that you'll fall asleep soon is warm hands and feet
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + bedScene(t) + T("والأغرب…", 320, 150, 34, ORANGE, 800); });
shot([24, 2], still(320, 393, 1), function (u, d, t) {
  var s = paper() + bedScene(t), J = LASTJ, k = at(u, .2, 1);
  [J.wrist, [J.wrist[0] - 34, J.wrist[1] + 4], [(J.ankle[0] + J.toe[0]) / 2, (J.ankle[1] + J.toe[1]) / 2], [(J.ankle[0] + J.toe[0]) / 2 + 10, (J.ankle[1] + J.toe[1]) / 2 + 16]].forEach(function (e, i) { s += '<circle cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" r="' + f(28 + 9 * Math.sin(t * 3 + i)) + '" fill="' + ORANGE + '" opacity="' + f(.45 * k) + '"/>'; });
  return s + chip("إيد ورجل دافية", 320, 200, ORANGE, at(u, .6, .3));
});
shot([24, 4], fly([320, 393, 1], [320, 470, 1.3], 1.8), function (u, d, t) {
  var s = paper() + bedScene(t), J = LASTJ;
  [J.wrist, [J.wrist[0] - 34, J.wrist[1] + 4], [(J.ankle[0] + J.toe[0]) / 2, (J.ankle[1] + J.toe[1]) / 2], [(J.ankle[0] + J.toe[0]) / 2 + 10, (J.ankle[1] + J.toe[1]) / 2 + 16]].forEach(function (e, i) { s += '<circle cx="' + f(e[0]) + '" cy="' + f(e[1]) + '" r="' + f(28 + 9 * Math.sin(t * 3 + i)) + '" fill="' + ORANGE + '" opacity=".45"/>'; });
  return s + zzz(430, 340, t, 30) + chip("نوم قريب", 320, 280, BLUE, at(u, .4, .3));
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the man in the shower → asleep. line 1: the clock, 90 minutes. line 2: the shower warms (thermometer up) but the body must cool (arrow down)
  var s = "";
  if (li === 0) s += iconBox(304, 170, 250, G("translate(-150 -120)", WS.showerHead(170, 60, t, 1, 180) + WS.steam(150, 200, 200, 1, t)), 1) + arrow(304, 310, 304, 380, ORANGE, 6, clamp((t - .4) / .6)) + G("translate(-6 150) scale(.92)", bedScene(t)) + zzz(430, 500, t, 40);
  if (li === 1) s += WS.showerIcon(150, 200, 2) + WS.clockFace(380, 360, 170, 90, clamp((t - LN[1].start) / 1.8)) + N("90", 380, 610, 50, ORANGE) + T("دقيقة", 380, 650, 22, INK, 700) + WS.bedIcon(140, 520, 2);
  if (li >= 2) { var k = clamp((t - LN[2].start) / 2.2);
    s += WS.thermo(170, 130, 320, .55 + .35 * clamp(k * 2), ORANGE, 1.1) + arrow(170, 120, 170, 60, ORANGE, 6, clamp(k * 2)) + T("الدُّش", 170, 560, 28, ORANGE, 800) + WS.heatRise(170, 110, 90, 1, 3) + ring(170, 503, 26, ORANGE, t);
    s += G("", WS.thermo(440, 130, 320, .7 - .3 * clamp(k * 2 - 1), BLUE, 1.1) + arrow(440, 60, 440, 120, BLUE, 6, clamp(k * 2 - 1)) + T("النوم", 440, 560, 28, BLUE, 800) + ring(440, 503, 26, BLUE, t, .6), clamp(k * 2 - .6)); }
  return s;
};
SCENE.bumper = function (u, t) { return WS.showerHead(100, 60, t, 1, 120); };
SCENE.outro = function (svg, u, t) {
  var X = function (h) { return WS.TX(h, 30, 540); };
  return WS.coreTemp(30, 30, 540, 210, { k: 1, bed: 1, fast: 1, shower: 1 }) + callout("1", X(21.5) - 30, 70, ease(u / .3)) + callout("2", X(22.2), 110, ease(u / .3 - .5)) + callout("3", X(23.2) + 6, 170, ease(u / .3 - 1)) + callout("4", X(26), 215, ease(u / .3 - 1.5));
};
