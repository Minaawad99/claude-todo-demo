// ── «الدوالي بتيجي منين؟» — shots. Drawings in draw.js (VZ.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing for several lines, then flies (eased, ~1.8 s) onto
// the part being talked about and later back out. The life is in the drawing: blood cells run, the calf squeezes, she breathes.
var Z = VZ, FULL = [320, 393, 1];
var WCOL = Object.assign({}, PERSON.colors, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" });
function br(t) { return .5 + .5 * Math.sin(t * 1.7); }
function blink(t) { return Math.sin(t * 2.3) > .97 ? .08 : 1; }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.85) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .42, sz, "#fbf8f1", 800)); }
function ztag(x, y, s, col, side, dy, k) { k = clamp(k == null ? 1 : k); return k <= 0 ? "" : G("", Z.tag(x, y, s, col, side, dy), k); }
// the leg drawings at full panel
function legN(o) { return Z.legMedial(300, 30, 1.0, Object.assign({ vein: "normal", deep: true, valveTicks: true }, o || {})); }
function legV(o) { return Z.legMedial(330, 30, 1.0, Object.assign({ vein: "varicose" }, o || {})); }
// the vein cuts
function valves2(state, o) { return Z.veinCut(320, -10, 806, 150, Object.assign({ valves: [{ y: 220, state: state }, { y: 560, state: state }] }, o || {})); }
function leaky(b, o) { return Z.veinCut(250, -10, 806, 100, Object.assign({ valves: [{ y: 200, state: "leaky" }, { y: 640, state: o && o.lower || "open" }], bulge: b, bulgeY: 420, flow: "back", skin: true }, o || {})); }
// a heart that beats
function heart(x, y, s, t) { var b = 1 + .08 * Math.max(0, Math.sin(t * 7)); return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * b) + ')', '<path d="M0 30 C -40 0 -40 -34 -18 -38 C -6 -40 0 -30 0 -22 C 0 -30 6 -40 18 -38 C 40 -34 40 0 0 30 Z" fill="#c0503f" stroke="' + INK + '" stroke-width="2.4"/><path d="M-20 -26 q -10 6 -8 18" stroke="#e8907f" stroke-width="3" fill="none"/>'); }
// the woman (front), standing, her skirt showing the legs
function woman(x, y, s, t, face, arms, outfit) {
  return PERSON.front({ x: x, y: y, s: s, outfit: outfit || "womanSkirt", breath: br(t), head: { tilt: 6 + 2 * Math.sin(t * 1.1), nod: face.nod || 0 }, face: Object.assign({ eyes: blink(t) }, face),
    arms: arms || [{ rel: [-6, 126], hand: "relaxed" }, { rel: [8, 126], hand: "relaxed" }] });
}

// 4 · «they're called varicose veins, about 1 in 4 adults, more women»
shot(4, still(330, 393, 1), function (u, d, t) { return paper() + legV() + ztag(360, 500, "الدوالي", BLUE, 1, -60, at(u, .3, .4)); });
shot([4, 2], still(330, 393, 1), function (u, d, t) {
  var heads = ""; for (var i = 0; i < 4; i++) { var on = i === 0; heads += G("", PERSON.head([90 + i * 150, 140], 1.3, 0, { face: { mouth: on ? "frown" : "smile", brows: on ? "worried" : "neutral", eyes: blink(t + i) }, _of: { hair: "long", fem: true } }, WCOL), on ? 1 : .45 + .55 * (1 - at(u, .2, .5))); }
  return paper() + dim(.75, legV()) + G("", heads, at(u, 0, .3)) + G("", '<rect x="25" y="50" width="130" height="190" rx="14" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>', at(u, .4, .3)) + G("", '<text x="320" y="420" text-anchor="middle" direction="rtl" style="font:900 86px \'Noto Sans Arabic\';fill:' + ORANGE + '">1 من 4</text>' + T("من الكبار", 320, 470, 28, INK, 800), at(u, .5, .4));
});
shot([4, 3], still(320, 393, 1), function (u, d, t) {
  return paper() + woman(200, 450, 1.45, t, { mouth: "neutral", look: [.3, .2] }) + woman(470, 450, 1.45, t + 1, { mouth: "smile", look: [-.3, .2] }, null, "casual") + chip("الستات أكتر", 200, 90, ORANGE, at(u, .2, .4));
});
// 5 · «before we explain, a small rule… remember it» — the leg, a rule chip
shot(5, still(300, 393, 1), function (u, d, t) { return paper() + legN() + chip("قاعدة صغيرة", 470, 120, INK, at(u, .2, .4)); });
// 6 · down with gravity is easy; up to the heart is against it
shot(6, still(300, 393, 1), function (u, d, t) { var k = at(u, .1, 1.2); return paper() + legN() + G("", Z.arrowDown(510, 160 + 260 * k, 260 * k + 1, ORANGE, 18), k) + G("", T("الجاذبية", 510, 470, 26, ORANGE, 800), at(u, .9, .4)); });
shot([6, 2], still(300, 393, 1), function (u, d, t) {
  var k = at(u, .1, 1.4); return paper() + legN() + Z.arrowDown(510, 420, 260, ORANGE, 18) + T("الجاذبية", 510, 470, 26, ORANGE, 800) + G("", Z.arrowUp(310, 470, 300 * k + 1, BLUE, 16), k) + heart(150, 110, .9, t) + G("", T("للقلب", 150, 180, 26, BLUE, 800), at(u, .6, .4));
});
shot([6, 3], still(300, 393, 1), function (u, d, t) {
  return paper() + legN() + Z.arrowDown(510, 420, 260, ORANGE, 18) + Z.arrowUp(310, 470, 300, BLUE, 16) + heart(150, 110, .9, t) + T("للقلب", 150, 180, 26, BLUE, 800) + chip("ضد الجاذبية", 470, 560, ORANGE, at(u, .1, .4)) + ztag(300 + Z.GSV[3][0], 30 + Z.GSV[3][1], "الوريد الصافن", BLUE, -1, 40, at(u, .5, .4));
});
// 7 · «how does it go up? the calf muscle» — fly into the calf, then cut open
var CALF = [300, 470, 1.9];
shot(7, fly([300, 393, 1], CALF, 1.8), function (u, d, t) { return paper() + legN(); });
shot([7, 1], still(300, 393, 1), function (u, d, t) { return paper() + Z.calfPump(250, 120, 1.1, 0) + ztag(354, 380, "السمانة", ORANGE, 1, 30, at(u, .2, .4)); }, { tr: "in" });
// 8 · every step squeezes the veins inside and pushes the blood up, like a toothpaste tube
function squeeze(t) { return .5 - .5 * Math.cos(t * 3.4); }   // a step every ~1.8 s
function tube(sq) { return Z.shape([[20, 70], [60, 54 + sq * 10], [100, 50 + sq * 16], [140, 56], [170, 64], [178, 76], [170, 88], [140, 96], [100, 102 - sq * 16], [60, 98 - sq * 10], [20, 84]], "#f6f2ea", 2) + '<rect x="176" y="68" width="16" height="16" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="1.6"/>' + Z.line([[192, 76], [192 + 34 * sq, 70], [192 + 44 * sq, 80]], "#fbf8f1", 8) + Z.line([[192, 76], [192 + 34 * sq, 70], [192 + 44 * sq, 80]], "#b9d3e0", 5); }
shot(8, still(300, 393, 1), function (u, d, t) { var k = squeeze(t); return paper() + Z.calfPump(250, 120, 1.1, k) + ztag(354, 380, "السمانة", ORANGE, 1, 30); });
shot([8, 2], fly([300, 393, 1], [260, 300, 1.5], 1.8), function (u, d, t) { var k = squeeze(t); return paper() + Z.calfPump(250, 120, 1.1, k) + G("", Z.arrowUp(244, 330, 200, "#fbf8f1", 14), .4 + .6 * k) + ztag(244, 560, "الوريد العميق", BLUE, -1, 40, at(u, .4, .4)); });
shot([8, 3], still(300, 393, 1), function (u, d, t) {
  var k = squeeze(t), fist = '<g transform="translate(118 72)">' + PERSON.hand([0, 0], 0, "fist", 1, 1.3, PERSON.colors) + '</g>';
  return paper() + Z.calfPump(250, 120, 1.1, k) + Z.arrowUp(244, 330, 200, "#fbf8f1", 14) + G("", Z.iconBox(390, 24, 236, 170, '<g transform="translate(-6 6) scale(1.1)">' + tube(k) + '</g>' + fist, "زي المعجون"), pop(at(u, .1, .5)));
}, { tr: "out" });
// 9 · that's why they call it the second heart
shot(9, still(320, 393, 1), function (u, d, t) {
  var k = squeeze(t); return paper() + G('translate(-120 0)', Z.calfPump(250, 120, 1.1, k)) + heart(470, 260, 2.4 * pop(at(u, .1, .5)) + .01, t) + G("", T("القلب التاني", 470, 420, 40, ORANGE, 900), at(u, .5, .4));
});
// 10 · «what stops the blood falling back?» — inside the vein, the cells going up
shot(10, still(320, 393, 1), function (u, d, t) { return paper() + Z.veinCut(320, -10, 806, 150, {}) + G("", T("؟", 500, 300, 150, ORANGE, 800), at(u, .3, .4)); });
// 11 · small valves inside that only open upward, like a one-way door
shot(11, still(320, 393, 1), function (u, d, t) { return paper() + valves2("open") + ztag(395, 220, "صمام", OLIVE, 1, -60, at(u, .4, .5)); });
shot([11, 2], still(320, 393, 1), function (u, d, t) { return paper() + valves2("open") + ztag(395, 220, "صمام", OLIVE, 1, -60) + G("", Z.arrowUp(320, 470, 160, "#fbf8f1", 16), at(u, .2, .4)); });
function door(t) { var a = .5 + .5 * Math.sin(t * 2); return '<rect x="70" y="20" width="80" height="100" fill="#efe6cf" stroke="' + INK + '" stroke-width="1.5"/>' + '<path d="M70 20 L' + f(150 - 50 * a) + ' ' + f(20 - 14 * a) + ' L' + f(150 - 50 * a) + ' ' + f(120 + 14 * a) + ' L70 120 Z" fill="#d9b878" stroke="' + INK + '" stroke-width="2"/>' + Z.line([[70, 20], [70, 120]], INK, 4) + '<path d="M150 70 A 70 50 0 0 0 110 20" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>'; }
shot([11, 3], still(320, 393, 1), function (u, d, t) { return paper() + valves2("open") + ztag(395, 220, "صمام", OLIVE, 1, -60) + G("", Z.iconBox(420, 560, 190, 170, door(t), "باب لناحية واحدة"), pop(at(u, .1, .5))); });
shot([11, 4], still(320, 393, 1), function (u, d, t) { var k = at(u, .1, .8); return paper() + valves2(k > .5 ? "closed" : "open", { flow: k > .5 ? "none" : "up" }) + Z.iconBox(420, 560, 190, 170, door(t), "باب لناحية واحدة") + G("", Z.arrowDown(320, 160, 90, ORANGE, 14) + Z.cross(320, 190, 18), at(u, .7, .4)); });
// 12 · «and if that door breaks… what happens?» — fly onto the upper valve, it starts to flutter
var VAL = [320, 220, 2.0];
shot(12, fly([320, 393, 1], VAL, 1.8), function (u, d, t) { return paper() + Z.veinCut(320, -10, 806, 150, { valves: [{ y: 220, state: u > 1.6 ? "leaky" : "closed" }, { y: 560, state: "closed" }], flow: "none" }) + G("", T("؟", 430, 170, 70, ORANGE, 800), at(u, 1.6, .3)); });
// 13 · the bio line: the drawing blurs (in 0.4 s, out 0.4 s), she taps the link on her phone, the yellow pill
shot(13, still(VAL[0], VAL[1], VAL[2]), function (u, d, t) {
  var k = Math.min(at(u, 0, .4), 1 - at(u, d - .45, .4)), id = "bl" + (++CLIPN);
  var back = '<defs><filter id="' + id + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="' + f(.01 + 4.5 * k) + '"/></filter></defs><g filter="url(#' + id + ')">' + Z.veinCut(320, -10, 806, 150, { valves: [{ y: 220, state: "leaky" }, { y: 560, state: "closed" }], flow: "none" }) + '</g>';
  var tap = at(u, 1.2, .3) * (1 - at(u, 1.6, .3)), cx = VAL[0], cy = VAL[1], s = 1 / VAL[2];
  var front = G("", '<rect x="-400" y="-400" width="1400" height="1600" fill="' + PAPER + '" opacity=".45"/>' + G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(s) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')',
    PERSON.front({ x: cx, y: cy + 160, s: 1.45, outfit: "womanCasual", breath: br(t), head: { tilt: 4, nod: .15 }, face: { mouth: "smile", eyes: blink(t), look: [-.2, .6] },
      arms: [{ to: [cx - 8 + 4 * tap, cy + 12 + 3 * tap], hand: "point", rot: -50 }, { to: [cx + 46, cy + 64], hand: "relaxed", rot: -110 }] }).svg + Z.phone(cx + 32, cy + 56, .78, tap > .2 || u > 1.5) +
    (tap > 0 ? '<circle cx="' + f(cx + 32) + '" cy="' + f(cy + 70) + '" r="' + f(10 + 26 * tap) + '" fill="none" stroke="#f2c230" stroke-width="4" opacity="' + f(1 - tap * .6) + '"/>' : "")), k);
  return paper() + back + front;
});
hud(13, 14, function (u, t) { var k = pop(at(u, .3, .4)); return k <= 0 ? "" : G('translate(320 80) scale(' + f(k) + ')', '<rect x="-120" y="-26" width="240" height="52" rx="26" fill="#f2c230" stroke="' + INK + '" stroke-width="2"/>' + T("اللينك في البايو ↑", 0, 9, 24, "#1a1a1a", 900)); });
// 14 · «back to the valve…»
shot(14, still(VAL[0], VAL[1], VAL[2]), function (u, d, t) { return paper() + Z.veinCut(320, -10, 806, 150, { valves: [{ y: 220, state: "leaky" }, { y: 560, state: "closed" }], flow: "back" }); });
// 15 · when it weakens and doesn't shut, the blood slips down and pools
shot(15, fly(VAL, FULL, 1.8), function (u, d, t) { return paper() + Z.veinCut(320, -10, 806, 150, { valves: [{ y: 220, state: "leaky" }, { y: 560, state: "closed" }], flow: "back" }) + ztag(320, 200, "صمام بايظ", ORANGE, -1, -40, at(u, 1.6, .4)); });
shot([15, 2], still(320, 393, 1), function (u, d, t) { return paper() + leaky(.6 * at(u, 0, d)) + ztag(250, 200, "صمام بايظ", ORANGE, -1, -40); });
shot([15, 3], still(320, 393, 1), function (u, d, t) { return paper() + leaky(.6 + .15 * at(u, 0, d)) + ztag(250, 200, "صمام بايظ", ORANGE, -1, -40) + chip("بيتجمع", 260, 470, BLUE, at(u, .1, .4)); });
// 16 · the pressure stretches it, it twists and shows under the skin
var SKIN_PT = 250 + 50 + 22 + 100 * .9 * .75 + 100;
shot(16, still(320, 393, 1), function (u, d, t) { return paper() + leaky(.75 + .15 * at(u, 0, 1.2)) + ztag(310, 470, "العرق اتمط", BLUE, -1, 150, at(u, .3, .4)); });
shot([16, 2], still(320, 393, 1), function (u, d, t) { return paper() + leaky(.9) + ztag(310, 470, "العرق اتمط", BLUE, -1, 150) + ztag(SKIN_PT, 420, "الجلد بيبان", OLIVE, -1, 230, at(u, .2, .4)); });
shot([16, 2], fly([320, 393, 1], [360, 430, 1.25], 1.8), function (u, d, t) { return paper() + legV() + ztag(360, 500, "الدوالي", BLUE, 1, -60, at(u, 1.2, .4)); });
// 17 · the valve below takes the extra load, gives way too, and so on
shot(17, still(320, 393, 1), function (u, d, t) { return paper() + leaky(.9, { lower: at(u, .6, .6) > .5 ? "leaky" : "open" }) + ztag(250, 640, "اللي تحته", ORANGE, 1, 40, at(u, .2, .4)); });
shot([17, 2], still(320, 393, 1), function (u, d, t) { return paper() + leaky(.9, { lower: "leaky" }) + ztag(250, 640, "فيبوظ هو كمان", ORANGE, 1, 40); });
shot([17, 3], fly([320, 393, 1], [330, 520, 1.6], 1.8), function (u, d, t) { return paper() + legV(); });
// 18–20 · who's most at risk? the causes come in one by one
function causes(t, k) {
  var stand = PERSON.front({ x: 530, y: 230, s: .58, outfit: "womanCasual", breath: br(t), face: { brows: "worried", mouth: "frown", eyes: blink(t) }, arms: [{ rel: [-4, 120], hand: "relaxed" }, { rel: [4, 120], hand: "relaxed" }] }).svg;
  var feet = '<ellipse cx="128" cy="452" rx="15" ry="26" fill="' + Z.C.SKIN + '" stroke="' + INK + '" stroke-width="2"/><ellipse cx="172" cy="452" rx="15" ry="26" fill="' + Z.C.SKIN + '" stroke="' + INK + '" stroke-width="2"/>';
  var old = PERSON.head([320, 450], 1.0, 0, { face: { mouth: "smile", tired: true, eyes: blink(t + 2) }, _of: { hair: "long", fem: true } }, Object.assign({}, PERSON.colors, { hair: "#c9c4bd", hairL: "#e4e0da", lip: "#b8545c" }));
  return G("", Z.iconFamily(170, 170, 1.05) + T("العيلة", 170, 340, 26, ORANGE, 800) + '<rect x="40" y="80" width="260" height="280" rx="14" fill="none" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="10 8"/>', k[0]) +
    G("", T("أقوى سبب", 170, 70, 22, ORANGE, 800), k[1]) +
    G("", '<rect x="440" y="205" width="180" height="14" fill="#b58d5c" stroke="' + INK + '" stroke-width="2"/>' + stand + Z.iconClock(400, 110, 44) + T("الوقفة الطويلة", 380, 260, 24, INK, 800), k[2]) +
    G("", Z.iconScale(150, 470, 170) + feet + T("الوزن الزيادة", 150, 560, 24, INK, 800), k[3]) +
    G("", old + Z.iconHourglass(392, 470, 56) + T("السن", 330, 560, 24, INK, 800), k[4]) +
    G("", Z.pregnant(490, 740, .62) + T("الهرمونات والحمل", 300, 740, 24, INK, 800), k[5]);
}
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + G("", T("؟", 320, 440, 200, ORANGE, 800), at(u, .1, .4)); });
shot(19, fly([320, 393, 1], [170, 220, 1.7], 1.8), function (u, d, t) { return paper() + causes(t, [1, at(u, 1.6, .4), 0, 0, 0, 0]); });
shot([19, 2], still(170, 220, 1.7), function (u, d, t) { return paper() + causes(t, [1, 1, 0, 0, 0, 0]) + G("", '<rect x="30" y="40" width="280" height="330" rx="18" fill="none" stroke="' + ORANGE + '" stroke-width="' + f(3 + 2 * Math.sin(t * 5)) + '"/>', at(u, .1, .3)); });
shot(20, fly([170, 220, 1.7], FULL, 1.8), function (u, d, t) { return paper() + causes(t, [1, 1, at(u, .4, .4), 0, 0, 0]); });
shot([20, 1], still(320, 393, 1), function (u, d, t) { return paper() + causes(t, [1, 1, 1, at(u, 0, .4), 0, 0]); });
shot([20, 2], still(320, 393, 1), function (u, d, t) { return paper() + causes(t, [1, 1, 1, 1, at(u, 0, .4), 0]); });
shot([20, 3], still(320, 393, 1), function (u, d, t) { return paper() + causes(t, [1, 1, 1, 1, 1, at(u, 0, .4)]); });
// 21 · the treatment: walk, raise your legs when you sit, wear the compression stocking
shot(21, still(320, 393, 1), function (u, d, t) { return paper() + legV() + G("", T("العلاج؟", 160, 120, 44, BLUE, 900), at(u, .1, .4)); });
shot([21, 1], still(320, 393, 1), function (u, d, t) {
  var ph = t * 4.2, floor = 700, s = 1.35, pose = PERSON.walkPose(ph, 1), hip = PERSON.sideHipY({ s: s, legs: pose.legs }, floor);
  return paper() + '<path d="M0 ' + floor + ' H640" stroke="' + INK + '" stroke-width="2"/>' + PERSON.side(Object.assign({ x: 320, y: hip, s: s, dir: -1, outfit: "womanCasual", face: { mouth: "smile", eyes: blink(t) } }, pose)).svg + chip("امشي", 320, 90, BLUE, at(u, .1, .4));
});
// sitting back in an armchair, the legs up on cushions over an ottoman (higher than the hip): the blood runs back
// along the legs to the heart — a vein seen through, red cells moving in it, chevrons running along the arrow
var LU = { FL: 700, S: 1.25 }; LU.SEAT = LU.FL - 104 * LU.S;
function armchair(x) { var SE = LU.SEAT, FL = LU.FL; return '<path d="M' + (x - 70) + ' ' + (SE - 250) + ' q -16 0 -18 18 L' + (x - 100) + ' ' + (SE + 70) + ' L' + (x - 44) + ' ' + (SE + 70) + ' L' + (x - 30) + ' ' + (SE - 226) + ' q 0 -24 -40 -24 Z" fill="#8d9256" stroke="' + INK + '" stroke-width="2.4"/>' + seatFront(x) +
  '<rect x="' + (x - 76) + '" y="' + (FL - 24) + '" width="14" height="24" fill="#6a4a32"/><rect x="' + (x + 90) + '" y="' + (FL - 24) + '" width="14" height="24" fill="#6a4a32"/>'; }
function seatFront(x) { var SE = LU.SEAT; return '<rect x="' + (x - 70) + '" y="' + (SE - 6) + '" width="170" height="40" rx="12" fill="#a3a86a" stroke="' + INK + '" stroke-width="2.4"/><rect x="' + (x - 80) + '" y="' + (SE + 30) + '" width="190" height="50" rx="8" fill="#8d9256" stroke="' + INK + '" stroke-width="2.4"/>'; }
function ottoman(x, h, w) { var FL = LU.FL; return '<rect x="' + (x - w / 2) + '" y="' + (FL - h) + '" width="' + w + '" height="' + (h - 18) + '" rx="14" fill="#b58d5c" stroke="' + INK + '" stroke-width="2.4"/><path d="M' + (x - w / 2 + 10) + ' ' + (FL - h + 16) + ' H' + (x + w / 2 - 10) + '" stroke="#8f6b40" stroke-width="2"/><rect x="' + (x - w / 2 + 12) + '" y="' + (FL - 18) + '" width="12" height="18" fill="#6a4a32"/><rect x="' + (x + w / 2 - 24) + '" y="' + (FL - 18) + '" width="12" height="18" fill="#6a4a32"/>'; }
function legsUp(u, t) {
  var FL = LU.FL, S = LU.S, SE = LU.SEAT, x = 170, hip = SE - 6 - 32 * S;
  var cush = '<rect x="400" y="' + (FL - 104 * S - 64) + '" width="150" height="40" rx="14" fill="#e6d2b8" stroke="' + INK + '" stroke-width="2"/><rect x="410" y="' + (FL - 104 * S - 100) + '" width="130" height="38" rx="14" fill="#d9c09c" stroke="' + INK + '" stroke-width="2"/>';
  var me = PERSON.side({ x: x, y: hip, s: S, dir: 1, lean: -12, outfit: "womanCasual", breath: br(t), legs: [{ hip: 104, knee: 14, ankle: -10 }, { hip: 102, knee: 16, ankle: -10 }], arms: [{ sh: 10, el: 30, hand: "relaxed" }, { sh: 8, el: 28, hand: "relaxed" }], face: { mouth: "smile", eyes: blink(t) } });
  var J = me.joints, hd = J.head, heartP = [hd[0] + 20, hd[1] + 100];
  // the vein through the leg and up the body: ankle → knee → hip → chest
  var path = [[J.ankle[0] - 6, J.ankle[1] + 4], [J.knee[0], J.knee[1] + 8], [x + 30, hip + 2], [x + 22, hip - 60], [heartP[0] - 4, heartP[1] + 30], heartP];
  var Ls = [], tot = 0; for (var i = 1; i < path.length; i++) { var l = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); Ls.push(l); tot += l; }
  function along(f) { var d = f * tot; for (var i = 0; i < Ls.length; i++) { if (d <= Ls[i]) { var k = d / Ls[i]; return [lerp(path[i][0], path[i + 1][0], k), lerp(path[i][1], path[i + 1][1], k)]; } d -= Ls[i]; } return path[path.length - 1]; }
  var vk = at(u, .1, .4), pd = "M" + path.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L");
  var vein = G("", '<path d="' + pd + '" stroke="#3c5482" stroke-width="11" fill="none" stroke-linejoin="round" stroke-linecap="round" opacity=".55"/><path d="' + pd + '" stroke="#7d96c4" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round" opacity=".75"/>', vk);
  var cells = ""; for (var c = 0; c < 9; c++) { var fr = (t * .32 + c / 9) % 1, p = along(fr), q = along(Math.min(1, fr + .01)), ang = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI; cells += '<g transform="translate(' + f(p[0]) + ' ' + f(p[1]) + ') rotate(' + f(ang) + ')"><ellipse rx="6.5" ry="4" fill="#9c3f52" stroke="#5e1f30" stroke-width="1"/><ellipse rx="2.8" ry="1.5" fill="#c86e7c"/></g>'; }
  // the arrow above the legs, from the feet toward the body, with chevrons running along it
  var a0 = [J.ankle[0] + 10, J.ankle[1] - 70], a1 = [J.knee[0] - 110, J.knee[1] - 66], ak = at(u, .25, .45), ang2 = Math.atan2(a1[1] - a0[1], a1[0] - a0[0]) * 180 / Math.PI + 90;
  var arrow = G('rotate(' + f(ang2) + ' ' + f(a0[0]) + ' ' + f(a0[1]) + ')', Z.arrowUp(a0[0], a0[1], Math.hypot(a1[0] - a0[0], a1[1] - a0[1]) * ak + 1, BLUE, 16), ak);
  var chev = ""; if (ak > .9) for (var h = 0; h < 4; h++) { var fr2 = ((t * .7 + h / 4) % 1) * .82, cx = lerp(a0[0], a1[0], fr2), cy = lerp(a0[1], a1[1], fr2); chev += G('translate(' + f(cx) + ' ' + f(cy) + ') rotate(' + f(ang2) + ')', '<path d="M-7 4 L0 -4 L7 4" stroke="#fbf8f1" stroke-width="3" fill="none" stroke-linecap="round"/>', Math.sin(fr2 / .82 * Math.PI)); }
  return '<path d="M0 ' + FL + ' H640" stroke="' + INK + '" stroke-width="2"/>' + armchair(x) + ottoman(470, 104 * S + 10, 170) + cush + me.svg +
    '<clipPath id="lsf' + (++CLIPN) + '"><rect x="' + (x - 90) + '" y="' + (SE + 2) + '" width="220" height="120"/></clipPath><g clip-path="url(#lsf' + CLIPN + ')">' + seatFront(x) + '</g>' +
    vein + G("", cells, vk) + heart(heartP[0], heartP[1], .5, t) + arrow + chev;
}
shot([21, 2], still(320, 393, 1), function (u, d, t) { return paper() + legsUp(u, t) + chip("ارفعي رجلك", 320, 90, BLUE, at(u, .1, .4)); });
shot([21, 3], still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1.6); return paper() + Z.legMedial(300, 30, 1.0, { vein: "varicose", stocking: .02 + .98 * k }) + chip("الشراب الضاغط", 470, 110, BLUE, at(u, 1.2, .4)) +
  [[430, 1], [520, 1.6], [610, 2.4]].map(function (q) { var yy = 30 + q[0], L = 14 * q[1]; return G("", Z.line([[200 - L, yy], [244, yy]], ORANGE, 2 + q[1] * 1.6) + Z.line([[234, yy - 8], [244, yy], [234, yy + 8]], ORANGE, 2 + q[1]), at(u, 1.6, .4)); }).join(""); });
// 22 · if it gets worse, the doctor closes the bad vein: an injection, a laser from inside, or surgery
var EV = [330, 330, 1.35];
shot(22, still(320, 393, 1), function (u, d, t) { return paper() + legV() + PERSON.head([520, 140], 1.6, 0, { face: { mouth: "smile", eyes: blink(t) } }, PERSON.colors) + G("", T("الدكتور", 520, 240, 26, INK, 800), at(u, .2, .4)); });
shot([22, 2], still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1); return paper() + legV({ op: 1 - .5 * at(u, .8, 1) }) + Z.syringe(470 - 60 * k, 380 + 40 * k, .8, 40) + chip("حقنة", 160, 120, OLIVE, at(u, .3, .4)); });
shot([22, 3], still(EV[0], EV[1], EV[2]), function (u, d, t) { return paper() + legV({ cath: at(u, .2, d - .2) }) + ztag(330 + 16, 30 + 240, "ليزر", ORANGE, 1, -40, at(u, .4, .4)) + ztag(330 - 54, 30 + 150, "سونار", BLUE, -1, 70, at(u, .8, .4)); });
shot([22, 4], fly(EV, FULL, 1.8), function (u, d, t) { return paper() + legV({ vein: "closed" }) + chip("أو جراحة", 470, 120, OLIVE, at(u, .3, .4)); });
// 23 · many women think crossing the legs causes it. No — no evidence
function crossed(t) {   // seated in profile on a chair, one leg over the other
  var pose = { legs: [{ hip: 102, knee: 72, ankle: 18 }, { hip: 86, knee: 90, ankle: 0 }], arms: [{ sh: 20, el: 50, hand: "relaxed" }, { sh: 16, el: 46, hand: "relaxed" }] };
  return '<path d="M150 470 H360 V486 H150 Z M170 486 V700 M340 486 V700 M160 470 V250" stroke="' + INK + '" stroke-width="6" fill="#b58d5c"/>' +
    PERSON.side(Object.assign({ x: 200, y: 452, s: 1.35, dir: 1, outfit: "woman", breath: br(t), face: { mouth: "smile", eyes: blink(t) } }, pose)).svg;
}
shot(23, still(320, 393, 1), function (u, d, t) { return paper() + crossed(t) + chip("رجل على رجل", 450, 120, INK, at(u, .6, .4)); });
shot([23, 3], still(320, 393, 1), function (u, d, t) { return paper() + crossed(t) + chip("رجل على رجل", 450, 120, INK, 1) + cross(450, 120, 1.6, at(u, .1, .5)); });
shot([23, 4], still(320, 393, 1), function (u, d, t) { return paper() + crossed(t) + chip("رجل على رجل", 450, 120, INK, 1) + cross(450, 120, 1.6, 1) + chip("مفيش دليل", 450, 210, BLUE, at(u, .1, .4)); });
// 24 · bottom line, numbered: a valve weakens, the blood pools, the vein swells, walking is the first cure
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + leaky(.9); });
shot([24, 1], still(320, 393, 1), function (u, d, t) { return paper() + leaky(.9) + callout("1", 300, 200, at(u, 0, .3), 22); });
shot([24, 2], still(320, 393, 1), function (u, d, t) { return paper() + leaky(.9) + callout("1", 300, 200, 1, 22) + callout("2", 250, 430, at(u, 0, .3), 22); });
shot([24, 3], still(320, 393, 1), function (u, d, t) { return paper() + leaky(.9) + callout("1", 300, 200, 1, 22) + callout("2", 250, 430, 1, 22) + callout("3", 360, 470, at(u, 0, .3), 22); });
shot([24, 4], still(320, 393, 1), function (u, d, t) {
  var ph = t * 4.2, floor = 720, s = .9, pose = PERSON.walkPose(ph, 1), hip = PERSON.sideHipY({ s: s, legs: pose.legs }, floor);
  return paper() + dim(.7, leaky(.9)) + G("", '<rect x="330" y="300" width="290" height="460" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2"/><path d="M340 ' + floor + ' H610" stroke="' + INK + '" stroke-width="2"/>' + PERSON.side(Object.assign({ x: 475, y: hip, s: s, dir: -1, outfit: "womanCasual", face: { mouth: "smile", eyes: blink(t) } }, pose)).svg, pop(at(u, 0, .4))) + callout("4", 360, 330, at(u, .2, .3), 22);
});
// 25 · the oddest: closing that vein doesn't hurt, because about 90 % of your leg's blood comes back through deep veins
var th; function thigh() { th = Z.thighSection(330, 420, 230); return th.svg; }
shot(25, still(320, 393, 1), function (u, d, t) { return paper() + legV({ vein: "closed" }) + check(470, 140, 1.5, at(u, .5, .5)); });
shot([25, 2], still(320, 393, 1), function (u, d, t) { var s = thigh(); return paper() + s + ztag(th.sup[0], th.sup[1], "الصافن", OLIVE, 1, 260, at(u, .2, .4)) + ztag(th.deep[0], th.deep[1], "عرق عميق", BLUE, -1, -200, at(u, .6, .4)); });
shot([25, 3], fly(FULL, [300, 340, 1.35], 1.8), function (u, d, t) {
  var s = thigh(), k = at(u, .2, 1.4);
  return paper() + s + ztag(th.deep[0], th.deep[1], "عرق عميق", BLUE, -1, -200) + '<text x="470" y="200" text-anchor="middle" style="font:700 84px Georgia,serif;fill:' + ORANGE + '">' + count(90, k) + '%</text>';
});
shot([25, 4], still(300, 340, 1.35), function (u, d, t) {
  var s = thigh(); return paper() + s + ztag(th.deep[0], th.deep[1], "عرق عميق", BLUE, -1, -200) + ztag(th.sup[0], th.sup[1], "الصافن", OLIVE, 1, 260) + '<text x="470" y="200" text-anchor="middle" style="font:700 84px Georgia,serif;fill:' + ORANGE + '">90%</text>' +
    G("", '<text x="150" y="700" text-anchor="middle" style="font:700 44px Georgia,serif;fill:' + OLIVE + '">10%</text>', at(u, .2, .4));
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: she looks down at her leg. line 1: the inset on the twisted veins. line 2: the clock (standing) and the question
  var w = PERSON.front({ x: 200, y: 360, s: 1.2, outfit: "womanSkirt", breath: br(t), head: { tilt: 8, nod: .35 }, face: { brows: "worried", mouth: li >= 1 ? "o" : "neutral", look: [.2, 1], eyes: blink(t) },
    arms: [{ rel: [-6, 126], hand: "relaxed" }, { rel: [8, 126], hand: "relaxed" }] }), kn = w.joints.knee[0], an = w.joints.ankle[0], vv = [];
  for (var i = 0; i <= 12; i++) { var u2 = i / 12; vv.push([kn[0] + (an[0] - kn[0]) * u2 + 9 + 2.5 * Math.sin(i * 1.4), kn[1] + (an[1] - kn[1]) * u2 * .8 + 18]); }
  var s = w.svg + Z.veinStroke(vv, 2.6, { op: .85 });
  if (li >= 1) { var k = ease((t - LN[1].start) / .4), id = "hk" + (++CLIPN); s += G("", Z.line([[kn[0] + 12, kn[1] + 60], [420, 470]], ORANGE, 2, ' stroke-dasharray="6 6"') + '<clipPath id="' + id + '"><circle cx="460" cy="470" r="125"/></clipPath><circle cx="460" cy="470" r="125" fill="' + PAPER + '"/><g clip-path="url(#' + id + ')">' + Z.legMedial(430, -110, 1.25, { vein: "varicose" }) + '</g><circle cx="460" cy="470" r="125" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>', k); }
  if (li >= 2) { var k2 = ease((t - LN[2].start) / .4); s += G("", Z.iconClock(470, 140, 56), k2) + G("", T("؟", 560, 270, 90, ORANGE, 800), ease((t - LN[2].start - 1) / .3)); }
  return s;
};
SCENE.bumper = function (u, t) {
  return G('translate(70 -10) scale(.27)', Z.legMedial(80, 20, 1, { vein: "varicose" }));
};
SCENE.outro = function (svg, u, t) {
  return G('translate(20 -20) scale(.42)', Z.legMedial(330, 30, 1.0, { vein: "varicose" })) + G('translate(250 -30) scale(.4)', Z.veinCut(320, 0, 700, 120, { valves: [{ y: 200, state: "leaky" }, { y: 520, state: "open" }], bulge: .6, bulgeY: 380, flow: "back" })) +
    callout("1", 170, 200, ease(u / .3)) + callout("2", 380, 100, ease(u / .3 - .5)) + callout("3", 150, 120, ease(u / .3 - 1)) + callout("4", 460, 200, ease(u / .3 - 1.5));
};
