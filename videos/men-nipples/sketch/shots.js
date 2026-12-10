// ── «ليه الراجل عنده حلمات؟» — shots. Drawings in draw.js (MN.*, traced from real pictures, see ../refs/SOURCES.md),
// the man from the shared person kit (outfit "bare"). Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased
// ~1.8 s fly onto the part being talked about and back out. Life is in the drawings: the embryo breathes and its heart
// beats, the milk line glows, testosterone drifts out, the mouse's whiskers twitch, the man breathes.
var Z = MN, MC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
var PINKC = "#b5566a", MUTE = "#6d6a64";
function man(t, o) { return PERSON.front(Object.assign({ x: 290, y: 600, s: 2.35, outfit: "bare", breath: .5 + .5 * Math.sin(t * 1.4), head: { nod: .35, tilt: -6 },
  face: { look: [.1, 1], brows: "worried", mouth: "o", eyes: (t % 3.4) > 3.25 ? .1 : 1 }, arms: [{ rel: [10, 120] }, { to: [420, 470], hand: "point", rot: -140, bend: -1 }] }, o || {})).svg; }
function twins(t, k) { return Z.embryo(170, 400, .78, {}) + Z.embryo(470, 400, .78, {}); }
function e4(o) { return Z.embryo(330, 400, 1.45, Object.assign({ week: 4 }, o || {})); }
function e6(o) { return Z.embryo(330, 390, 1.35, Object.assign({ week: 6 }, o || {})); }
function e8(o) { return Z.embryo(300, 320, 1.12, Object.assign({ week: 8 }, o || {})); }
function chestC(o) { return Z.chest(320, 420, .9, o || {}); }
function chest3(o) { return Z.chest(320, 330, .78, Object.assign({ hair: .7 }, o || {})); }

// 4 · the rule: we all start from the same blueprint — two identical embryos
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + twins(t) + chip("قاعدة صغيرة", 320, 110, INK, at(u, .3, .3)); }, { tr: "fade" });
shot([4, 2], fly(W, [320, 400, 1.12], 1.8), function (u, d, t) { return pp() + twins(t) + chip("ولد؟", 170, 120, BLUE, at(u, .2, .3)) + chip("بنت؟", 470, 120, PINKC, at(u, .5, .3)); });
shot([4, 3], still(320, 400, 1.12), function (u, d, t) { return pp() + twins(t) + chip("ولد؟", 170, 120, BLUE) + chip("بنت؟", 470, 120, PINKC) + chip("نفس الرسمة", 320, 690, ORANGE, at(u, .1, .3)); });
// 5 · boy or girl, the body is built from the exact same plan
shot(5, still(320, 400, 1.12), function (u, d, t) { return pp() + twins(t) + chip("ولد؟", 170, 120, BLUE) + chip("بنت؟", 470, 120, PINKC) + chip("نفس الرسمة", 320, 690, ORANGE); });
shot([5, 2], fly([320, 400, 1.12], [470, 400, 1.6], 1.8), function (u, d, t) { return pp() + twins(t) + chip("بنت؟", 470, 120, PINKC); });
shot([5, 3], fly([470, 400, 1.6], W, 1.8), function (u, d, t) { return pp() + twins(t) + chip("نفس الخطة بالظبط", 320, 690, MUTE, at(u, .6, .3)) + check(320, 610, .8, at(u, 1, .5), OLIVE); });
// 6 · «طب الحلمات بتظهر إمتى؟» — back to the chest
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chestC() + q(540, 230, at(u, .2, .3), 120); }, { tr: "fade" });
// 7 · week 4: the milk line grows from the arm bud to the leg bud
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e4() + chip("4 أسابيع", 530, 80, INK, at(u, .1, .3), 24); }, { tr: "fade" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e4() + chip("4 أسابيع", 530, 80, INK); });
shot([7, 2], fly(W, [300, 450, 1.5], 1.8), function (u, d, t) { return pp() + e4({ line: at(u, .2, 1.4) }) + chip("4 أسابيع", 530, 80, INK); });
shot([7, 3], still(300, 450, 1.5), function (u, d, t) { return pp() + e4({ line: 1 }) + label(290, 412, 150, 330, "برعم الدراع", OLIVE, at(u, .1, .5), 22); });
shot([7, 4], still(300, 450, 1.5), function (u, d, t) { return pp() + e4({ line: 1 }) + label(290, 412, 150, 330, "برعم الدراع", OLIVE, 1, 22) + label(312, 533, 460, 590, "برعم الرجل", OLIVE, at(u, .1, .5), 22); });
// 8 · these two lines are called the milk line
shot(8, fly([300, 450, 1.5], W, 1.8), function (u, d, t) { return pp() + e4({ line: 1 }); });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e4({ line: 1 }) + label(262, 460, 120, 640, "خط اللبن", ORANGE, at(u, .1, .5), 28); });
// 9 · week 6: two spots marked on it — the nipples
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({ line: .4 }) + chip("6 أسابيع", 530, 70, INK, at(u, .1, .3), 24); }, { tr: "fade" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({ line: .4, spots: at(u, .2, 1) }) + chip("6 أسابيع", 530, 70, INK); });
shot([9, 2], fly(W, [250, 420, 1.9], 1.8), function (u, d, t) { return pp() + e6({ line: .4, spots: 1 }); });
shot([9, 3], still(250, 420, 1.9), function (u, d, t) { return pp() + e6({ line: .4, spots: 1 }) + label(246, 422, 180, 520, "الحلمة", ORANGE, at(u, .1, .5), 20); });
// 10 · like an architect marking the windows before anyone lives there
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.blueprint(320, 400, 1.08, { k: 0 }); }, { tr: "fade" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.blueprint(320, 400, 1.08, { k: at(u, 0, d + .3) }); });
shot([10, 2], fly(W, [320, 440, 1.6], 1.8), function (u, d, t) { return pp() + Z.blueprint(320, 400, 1.08, { k: 1 }); });
shot([10, 3], still(320, 440, 1.6), function (u, d, t) { return pp() + Z.blueprint(320, 400, 1.08, { k: 1 }) + chip("مين؟", 430, 540, ORANGE, at(u, .1, .3), 20); });
// 11 · «طب والجنين بيعرف إمتى إنه ولد؟» — then the story flips: week 8
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({ spots: 1 }) + q(540, 250, at(u, .2, .3), 120); }, { tr: "fade" });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e8({ spots: 1 }) + chip("8 أسابيع", 530, 70, INK, at(u, .1, .3), 24); }, { tr: "fade" });
shot([11, 3], fly(W, [300, 360, 1.2], 1.8), function (u, d, t) { return pp() + e8({ spots: 1, testis: .3 + .3 * Math.sin(t * 4) }) + chip("8 أسابيع", 530, 70, INK); });
// 12 · the link in bio: the explanation blurs, the phone comes up, the finger taps; 13 · back to the embryo
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(e8({ spots: 1 }), u, { phase: "in" }); });
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(e8({ spots: 1 }), u, { phase: "out" }); });
// 14 · around week 8 the testis starts making testosterone
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e8({ spots: 1, testis: at(u, .3, 1) }) + chip("8 أسابيع", 530, 70, INK); });
shot([14, 1], fly(W, [300, 420, 1.8], 1.8), function (u, d, t) { return pp() + e8({ spots: 1, testis: 1 }) + label(300, 432, 170, 520, "الخصية", ORANGE, at(u, 1, .5), 20); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.testisCut(320, 330, 1.6, { glow: at(u, 0, .8) }) + label(246, 290, 330, 640, "خلايا بتفرز الهرمون", ORANGE, at(u, .4, .5), 20); }, { tr: "in" });
shot([14, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.testisCut(320, 330, 1.6) + G('translate(0 0)', Z.testo(320, 660, .8), at(u, 0, .4)) + chip("التستوستيرون", 320, 560, ORANGE, at(u, .2, .3)); });
// 15 · the hormone turns the blueprint into a boy's body
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e8({ spots: 1, testis: 1 }) + Z.testo(470, 660, .55); }, { tr: "out" });
shot([15, 1], fly(W, [320, 360, 1.15], 1.8), function (u, d, t) { return pp() + e8({ spots: 1, testis: 1 }) + Z.testo(470, 660, .55); });
shot([15, 2], still(320, 360, 1.15), function (u, d, t) { return pp() + e8({ spots: 1, testis: 1 }) + Z.testo(470, 660, .55) + chip("جسم ولد", 160, 120, BLUE, at(u, .1, .3), 24); });
// 16 · but by then the nipples are already there, and nothing erases them
shot(16, fly([320, 360, 1.15], [350, 350, 1.9], 1.8), function (u, d, t) { return pp() + e8({ spots: 1, testis: .6 }); });
shot([16, 1], still(350, 350, 1.9), function (u, d, t) { return pp() + e8({ spots: 1, testis: .6 }) + label(358, 358, 300, 290, "اتحطّت خلاص", OLIVE, at(u, .1, .5), 18); });
shot([16, 2], fly([350, 350, 1.9], W, 1.8), function (u, d, t) { return pp() + e8({ spots: 1, testis: .6 }) + check(470, 160, .9, at(u, .6, .5), OLIVE); });
// 17 · why not erase them? They do no harm, and removing them gains nothing
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chestC() + q(540, 230, at(u, .1, .3), 120); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chestC() + chip("مش مضرّة", 320, 640, OLIVE, at(u, .1, .3), 24) + check(450, 640, .6, at(u, .3, .5), "#fbf8f1"); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chestC() + chip("مش مضرّة", 320, 640, OLIVE) + chip("شيلها = صفر فايدة", 320, 710, MUTE, at(u, .1, .3), 22); });
// 18 · like an extra button on a shirt
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.shirt(320, 410, .9, { k: 0 }); }, { tr: "fade" });
shot([18, 1], fly(W, [480, 640, 1.8], 1.8), function (u, d, t) { return pp() + Z.shirt(320, 410, .9, { k: at(u, .9, .5) }); });
shot([18, 2], still(480, 640, 1.8), function (u, d, t) { return pp() + Z.shirt(320, 410, .9, { k: 1 }) + label(520, 680, 400, 580, "زرار زيادة", ORANGE, at(u, .1, .5), 18); });
// 19 · some people have a small third nipple on the same milk line, mistaken for a mole
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chest3(); }, { tr: "fade" });
shot([19, 1], fly(W, [250, 500, 1.6], 1.8), function (u, d, t) { return pp() + chest3({ third: at(u, .6, .8) }); });
shot([19, 2], fly([250, 500, 1.6], W, 1.8), function (u, d, t) { return pp() + chest3({ third: 1, milk: at(u, .2, 1.2) }) + label(232, 510, 330, 470, "حلمة تالتة", ORANGE, at(u, 1.4, .5), 22); });
shot([19, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chest3({ third: 1, milk: 1 }) + label(232, 510, 330, 470, "حلمة تالتة", ORANGE, 1, 22) +
  G("", Z.skinPatch(450, 640, 90, Z.mole(450, 640, 26)) + chip("شامة", 450, 755, MUTE, 1, 20), at(u, .1, .4)); });
// 20 · the myth: we all start as girls? No.
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({}) + chip("كلنا بنات؟", 320, 100, MUTE, at(u, .3, .3), 26); }, { tr: "fade" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({}) + chip("كلنا بنات؟", 320, 100, MUTE, 1, 26) + chip("وبعدين ولد", 320, 700, BLUE, at(u, .1, .3), 22); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({}) + chip("كلنا بنات؟", 320, 100, MUTE, 1, 26) + chip("وبعدين ولد", 320, 700, BLUE, 1, 22) + cross(320, 100, 1.4, at(u, 0, .4)); });
// 21 · neutral: neither boy nor girl
shot(21, fly(W, [320, 393, 1.1], 1.8), function (u, d, t) { return pp() + e6({}) + chip("رسمة محايدة", 320, 100, ORANGE, at(u, .1, .3), 26); });
shot([21, 1], still(320, 393, 1.1), function (u, d, t) { return pp() + e6({}) + chip("رسمة محايدة", 320, 100, ORANGE, 1, 26) + chip("لا ولد", 200, 690, BLUE, at(u, 0, .3), 22) + chip("ولا بنت", 440, 690, PINKC, at(u, .3, .3), 22); });
// 22 · the recap, one picture per clause
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chestC() + chip("من الآخر", 320, 100, INK, at(u, .1, .3), 26); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + twins(t) + chip("1", 70, 80, ORANGE, at(u, 0, .3), 26) + chip("نفس الرسمة", 320, 690, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e6({ line: .5, spots: 1 }) + chip("2", 70, 80, ORANGE, at(u, 0, .3), 26) + chip("بدري", 320, 745, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + e8({ spots: 1, testis: 1 }) + chip("3", 70, 80, ORANGE, at(u, 0, .3), 26) + chip("متأخر", 320, 700, BLUE, at(u, .1, .3)); }, { tr: "fade" });
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chestC() + chip("4", 70, 80, ORANGE, at(u, 0, .3), 26) + check(320, 690, .9, at(u, .2, .5), OLIVE); }, { tr: "fade" });
// 23 · the oddest: male mice are born with no nipples — their testosterone erases them before birth
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.mouse(320, 400, 1.2, { female: true }) + q(540, 200, at(u, .1, .3), 110); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.mouse(170, 330, .82, { female: true }) + Z.mouse(470, 600, .82, {}) + chip("أنثى", 150, 80, PINKC, at(u, 0, .3)) + chip("ذكر", 470, 380, BLUE, at(u, .3, .3)); }, { tr: "fade" });
shot([23, 2], fly(W, [440, 560, 1.5], 1.8), function (u, d, t) { return pp() + Z.mouse(170, 330, .82, { female: true }) + Z.mouse(470, 600, .82, {}) + chip("أنثى", 150, 80, PINKC) + chip("ذكر", 470, 380, BLUE) + chip("صفر حلمات", 470, 755, ORANGE, at(u, 1, .3)); });
shot([23, 3], fly([440, 560, 1.5], W, 1.8), function (u, d, t) { return pp() + Z.mouse(170, 330, .82, { female: true }) + Z.mouse(470, 600, .82, {}) + chip("أنثى", 150, 80, PINKC) + chip("ذكر", 470, 380, BLUE) + chip("صفر حلمات", 470, 755, ORANGE) + label(196, 438, 90, 560, "حلمات", ORANGE, at(u, .4, .5), 22); });
shot([23, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.mouse(170, 330, .82, { female: true }) + Z.mouse(470, 600, .82, {}) + chip("أنثى", 150, 80, PINKC) + chip("ذكر", 470, 380, BLUE) + chip("صفر حلمات", 470, 755, ORANGE) +
  Z.testo(470, 230, .55, {}) + chip("قبل ما يتولد", 470, 330, INK, at(u, .2, .3), 18); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the man looking down at his chest, a baby bottle crossed out. line 1: his chest close up. line 2: a question mark
  var s = Z.DEFS;
  if (li === 0) s += man(t, { x: 260, y: 520, s: 2.3 }) + Z.bottle(500, 470, .6, 12) + '<path d="M440 360 L560 580 M560 360 L440 580" stroke="' + ORANGE + '" stroke-width="9" stroke-linecap="round"/>';
  else if (li === 1) s += Z.chest(304, 330, .86);
  else s += Z.chest(304, 330, .86) + G("", T("؟", 500, 200, 130, ORANGE, 800), .9);
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.embryo(90, 112, .3, { week: 6, spots: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.embryo(110, 150, .55, { week: 6, line: .4, spots: 1 }) + Z.embryo(300, 140, .45, { week: 8, testis: 1, spots: 1 }) +
    '<g transform="translate(500 140)"><circle r="90" fill="#eee5d0"/></g>' + G("", Z.skinPatch(500, 140, 90, Z.areola(500, 140, 40, 1, 3)), 1) +
    callout("1", 50, 50, ease(u / .3)) + callout("2", 70, 220, ease(u / .3 - .5)) + callout("3", 300, 250, ease(u / .3 - 1)) + callout("4", 560, 50, ease(u / .3 - 1.5));
};
