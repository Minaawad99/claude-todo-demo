// ── «ليه البيبي بيصرّخ في البانيو؟» — shots. Drawings in draw.js (BB.*, traced from real photos, see ../refs/SOURCES.md);
// the baby (PERSON.baby) and the mother come from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a
// drawing, then an eased ~1.8 s fly onto the part being talked about and back out. Life: the baby breathes, cries and
// kicks, the water ripples, vapour and heat rise, the water pours.
var Z = BB, BC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function box(x, y, w, h, inner) { var id = "bx" + x + "_" + y; return '<g transform="translate(' + f(x) + ' ' + f(y) + ')"><clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="#2a2016" stroke-width="2.4"/></g>'; }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function numBox(x, y, txt, sub, col, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; col = col || ORANGE;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="-76" y="-56" width="152" height="112" rx="10" fill="#fbf8f1" stroke="' + col + '" stroke-width="3"/>' + N(txt, 0, 14, 54, col) + (sub ? T(sub, 0, 44, 17, INK, 700) : "")); }
function measure(x, y0, y1, txt, k) { k = clamp(k); if (k <= 0) return ""; var ym = lerp(y1, y0, k);
  return Z.line([[x, y1], [x, ym]], ORANGE, 2.6) + Z.line([[x - 12, y1], [x + 12, y1]], ORANGE, 2.6) + (k > .95 ? Z.line([[x - 12, y0], [x + 12, y0]], ORANGE, 2.6) : "") + chip(txt, x + 70, (y0 + y1) / 2, ORANGE, at(k, .8, .2)); }
// the baby lying in the tub: o.baby goes to PERSON.baby; o.cloth k crossfades the washcloth in
function bath(t, o) { o = o || {}; var b = Object.assign({ face: "cry", arms: .2, kick: .6 }, o.baby || {});
  if (o.clothK != null && o.clothK < 1) { var A = Z.babyInTub(o.x || 300, o.y || 540, o.s || .9, Object.assign({}, o, { baby: Object.assign({}, b, { cloth: 0 }) })), B = Z.babyInTub(o.x || 300, o.y || 540, o.s || .9, Object.assign({}, o, { baby: Object.assign({}, b, { cloth: 1 }) }));
    return { svg: G("", A.svg, 1 - o.clothK) + G("", B.svg, o.clothK), T: B.T, b: B.b }; }
  return Z.babyInTub(o.x || 300, o.y || 540, o.s || .9, Object.assign({}, o, { baby: b })); }
// the mother lowering the crying baby into the tub (the hook); dip 0..1 how far he is down
function lowering(t, dip, face, arms) { var T1 = Z.tub(270, 580, .78, {}), y = T1.wy - 70 + 40 * dip, B1 = PERSON.baby({ x: 190, y: y, s: .33, face: face || "cry", arms: arms == null ? .45 : arms, kick: 1, rot: 8 });
  return T1.back + T1.water + Z.motherAt([B1.joints.back[0] + 10, B1.joints.back[1] + 6], 1.25).svg + B1.svg + T1.front; }
function feetFirst(t, k) { var T12 = Z.tub(250, 600, .8, {}), B12 = PERSON.baby({ x: 190, y: T12.wy - 40 + 30 * k, s: .34, face: "calm", rot: 38, kick: .4 });
  return { svg: T12.back + Z.motherAt([B12.joints.nape[0] + 6, B12.joints.nape[1] + 4], 1.2, { arms: [{ sh: -24, el: 22, hand: "flat" }, { sh: -40, el: 20, hand: "open" }] }).svg + B12.svg + T12.water + T12.front, b: B12 }; }

// 4 · «طب لو المية دافية، هو بيبرد منين؟»
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { var B = bath(t); return pp() + B.svg + label(170, B.T.wy + 30, 130, 700, "دافية", OLIVE, at(u, .2, .5), 24) + q(540, 200, at(u, .6, .3)); });
// 5 · five centimetres of water, for safety
shot(5, camPath([320, 393, 1], [[.2, 1.8, [300, 500, 1.35]]]), function (u, d, t) { var B = bath(t); return pp() + B.svg; }, { tr: "in" });
shot([5, 1], still(300, 500, 1.35), function (u, d, t) { var B = bath(t); return pp() + B.svg + measure(110, B.T.wy, B.T.floor, "5 سم", at(u, 0, .8)); });
shot([5, 2], fly([300, 500, 1.35], W, 1.8), function (u, d, t) { var B = bath(t); return pp() + B.svg + measure(110, B.T.wy, B.T.floor, "5 سم", 1) + chip("عشان الأمان", 320, 160, OLIVE, at(u, .3, .3)) + check(470, 160, .7, at(u, .6, .5), OLIVE); });
// 6 · the upper half stays wet, out in the air
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { var B = bath(t); return pp() + B.svg + G("", '<rect x="60" y="' + f(B.T.wy - 150) + '" width="520" height="150" fill="#7fb0cf" opacity=".12"/>', at(u, .2, .6)) + label(B.b.joints.chest[0], B.b.joints.chest[1] - 10, 440, 180, "فوق المية", BLUE, at(u, .4, .5), 24); });
shot([6, 1], fly(W, [380, 470, 1.6], 1.8), function (u, d, t) { var B = bath(t, { baby: { face: "cry", arms: .2, wet: 1 } }); return pp() + B.svg + label(B.b.joints.belly[0], B.b.joints.belly[1] - 6, 330, 330, "مبلول", BLUE, at(u, 1.2, .5), 24); });
shot([6, 2], fly([380, 470, 1.6], W, 1.8), function (u, d, t) { var B = bath(t, { baby: { face: "cry", arms: .2, wet: 1 } }); return pp() + B.svg + Z.coldAir(40, 250, 600, 420, at(u, .2, .8)) + chip("الهوا", 520, 200, BLUE, at(u, .6, .3)); });
// 7 · the skin in section: the water film evaporates and takes heat with it
shot(7, still(320, 430, 1.05), function (u, d, t) { return pp() + Z.skinCut(320, 470, 1.05, { evap: at(u, .3, 1) }) + label(140, 412, 120, 660, "مية على الجلد", BLUE, at(u, .2, .5), 22) + label(560, 560, 520, 720, "الجلد", OLIVE, at(u, .6, .5), 22) + label(260, 330, 170, 150, "بخار", MUTE, at(u, 1.2, .5), 22); }, { tr: "in" });
shot([7, 1], fly([320, 430, 1.05], [360, 330, 1.5], 1.8), function (u, d, t) { return pp() + Z.skinCut(320, 470, 1.05, { evap: 1 }) + label(470, 300, 500, 170, "حرارة", ORANGE, at(u, .6, .5), 24); });
// 8 · like stepping out of the shower wet and shivering before the towel
var W8 = function (t, sh) { return PERSON.front({ x: 270, y: 430, s: 1.45, breath: .5 + .5 * Math.sin(t * 2), outfit: { base: "womanCasual", colors: { shirt: "#e9d6c3", shirtD: "#c9b29c" } }, arms: sh ? [{ rel: [46, 52], bend: -1, hand: "fist" }, { rel: [-46, 52], bend: 1, hand: "fist" }] : [{ rel: [20, 130], bend: -1, hand: "relaxed" }, { rel: [-20, 130], bend: 1, hand: "relaxed" }], face: { eyes: 1, brows: sh ? "worried" : "neutral", mouth: sh ? "frown" : "neutral" }, legs: "stand" }).svg; };
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.shower(60, 70, 1.3, { on: 1 }) + G('translate(' + f(Math.sin(t * 40) * .0) + ' 0)', W8(t, 0)) + Z.drops(200, 150, 340, 420, 14) + Z.towelRail(520, 260, 1.0); }, { tr: "out" });
shot([8, 1], fly(W, [280, 300, 1.5], 1.8), function (u, d, t) { var j = Math.sin(t * 46) * 1.6; return pp() + Z.shower(60, 70, 1.3, { on: 0 }) + G('translate(' + f(j) + ' 0)', W8(t, 1)) + Z.drops(200, 150, 340, 420, 14) + Z.shiver(270, 230, 120) + Z.towelRail(520, 260, 1.0); });
shot([8, 2], fly([280, 300, 1.5], W, 1.8), function (u, d, t) { var j = Math.sin(t * 46) * 1.6; return pp() + Z.shower(60, 70, 1.3, { on: 0 }) + G('translate(' + f(j) + ' 0)', W8(t, 1)) + Z.drops(200, 150, 340, 420, 14) + Z.shiver(270, 230, 120) + Z.towelRail(520, 260, 1.0) + label(520, 360, 520, 600, "الفوطة", OLIVE, at(u, .8, .5), 24); });
// 9 · «طب وليه هو بيبرد أسرع مننا؟»
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.baby({ x: 220, y: 470, s: .42, face: "calm", wet: 1, kick: .5 }).svg + q(540, 220, at(u, .4, .3)); }, { tr: "fade" });
// 10 · his skin, for his weight, is three times ours: heat escapes faster
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.baby({ x: 220, y: 470, s: .42, face: "calm", wet: 1, kick: .5 }).svg + label(300, 380, 180, 200, "الجلد", OLIVE, at(u, .3, .5), 24); });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.baby({ x: 220, y: 470, s: .42, face: "calm", wet: 1, kick: .5 }).svg + numBox(480, 170, "×3", "جلد لكل كيلو", ORANGE, at(u, 0, 1)); });
shot([10, 2], fly(W, [330, 420, 1.3], 1.8), function (u, d, t) { return pp() + PERSON.baby({ x: 220, y: 470, s: .42, face: "cry", wet: 1, kick: .8 }).svg + numBox(480, 170, "×3", "جلد لكل كيلو", ORANGE, 1) + Z.heatOut(330, 420, 150, 9, 60); });
// 11 · the link-in-bio hook over the bath; 12 · back to the bath
function hookScene(t) { return bath(t, { baby: { face: "calm", arms: .1 } }).svg; }
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(t), u, { phase: "in" }); });
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(t), u, { phase: "out" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hookScene(t) + q(540, 200, at(u, .2, .3)); });
// 13 · soak a washcloth and lay it on his chest and belly
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bath(t, { baby: { face: "cry", arms: .2 } }).svg + G('translate(' + f(lerp(500, 0, at(u, .2, 1))) + ' ' + f(lerp(-300, 0, at(u, .2, 1))) + ')', "") + chip("فوطة", 470, 180, OLIVE, at(u, .3, .3)); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { var B = bath(t, { clothK: at(u, 0, .8), baby: { face: "cry", arms: .1 } }); return pp() + B.svg + label(B.b.joints.belly[0], B.b.joints.belly[1] - 10, 200, 170, "على صدره وبطنه", ORANGE, at(u, .8, .5), 22); });
// 14 · pour warm water over it, away from his face
shot(14, fly(W, [330, 400, 1.2], 1.8), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1 } }); return pp() + B.svg + Z.jug(400, 210, 1.0, -48 * at(u, .1, .6), { pour: at(u, .6, .4), to: [B.b.joints.chest[0] - 40, B.b.joints.chest[1] - 10] }); });
shot([14, 1], still(330, 400, 1.2), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1 } }); return pp() + B.svg + Z.jug(400, 210, 1.0, -48, { pour: 1, to: [B.b.joints.chest[0] - 40, B.b.joints.chest[1] - 10] }) + Z.cross(B.b.joints.head[0], B.b.joints.head[1] - 120, .7, at(u, .2, .5)) + chip("بعيد عن وشه", 470, 150, ORANGE, at(u, .4, .3), 20); });
// 15 · the cloth cuts the evaporation and he feels covered
shot(15, fly([330, 400, 1.2], W, 1.8), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1 } }); return pp() + B.svg + label(B.b.joints.belly[0], B.b.joints.belly[1] - 10, 200, 170, "فوطة دافية", ORANGE, at(u, .4, .5), 24) + Z.cross(470, 200, .6, at(u, 1.0, .5)) + T("بخر", 470, 270, 26, BLUE, 800); });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1 } }); return pp() + B.svg + chip("متغطي", 470, 200, OLIVE, at(u, .2, .3)) + check(470, 270, .8, at(u, .4, .5), OLIVE); });
// 16 · just like a blanket; many babies calm down
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1, arms: 0, kick: .2 } }); return pp() + B.svg + G("", box(400, 40, 210, 150, Z.blanket(105, 75, .62)), at(u, .1, .4)); });
shot([16, 1], fly(W, [400, 450, 1.5], 1.8), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1, arms: 0, kick: .1 } }); return pp() + B.svg + box(400, 40, 210, 150, Z.blanket(105, 75, .62)) + chip("بيسكت", 470, 300, OLIVE, at(u, 1.4, .3)); });
shot([16, 2], fly([400, 450, 1.5], W, 1.8), function (u, d, t) { var B = bath(t, { baby: { face: "calm", cloth: 1, arms: 0, kick: .1 } }); return pp() + B.svg + box(400, 40, 210, 150, Z.blanket(105, 75, .62)) + check(140, 160, .9, at(u, .3, .5), OLIVE); });
// 17 · «طب ليه دراعاته بتطير أول ما تنزّليه؟»
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + lowering(t, at(u, .1, 1.4), "cry", .2 + .6 * at(u, .8, .4)) + q(110, 180, at(u, .5, .3)); }, { tr: "fade" });
// 18 · the Moro reflex: the head tips back suddenly, he feels he is falling, flings his arms out and screams
function moro(t, k, tilt) { return PERSON.baby({ x: 200, y: 520, s: .44, face: "cry", arms: k, tilt: tilt, kick: .8 }); }
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + moro(t, .2, 0).svg + chip("رد فعل مورو", 320, 150, ORANGE, at(u, .2, .3), 26); }, { tr: "fade" });
shot([18, 1], fly(W, [480, 520, 1.5], 1.8), function (u, d, t) { var k = at(u, .3, .6); return pp() + moro(t, .2, 16 * k).svg + G("", '<path d="M560 470 A70 70 0 0 1 600 570" fill="none" stroke="' + BLUE + '" stroke-width="4"/>' + Z.arrow([596, 556], [600, 574], BLUE, 4, 14), k) + label(560, 600, 480, 700, "مالت لورا", BLUE, at(u, 1.0, .5), 22); });
shot([18, 2], fly([480, 520, 1.5], W, 1.8), function (u, d, t) { return pp() + moro(t, .2 + .5 * at(u, .2, .6), 16).svg + chip("بيحس إنه بيقع", 320, 150, BLUE, at(u, .3, .3)); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { var B = moro(t, at(u, 0, .4), 16); return pp() + B.svg + label(B.joints.chest[0] + 40, B.joints.chest[1] - 160, 300, 110, "دراعاته بتطير", ORANGE, at(u, .3, .5), 24); });
// 19 · lower him slowly, feet first, a hand under the head and neck
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + feetFirst(t, at(u, 0, d + 2)).svg + chip("بالراحة", 470, 150, OLIVE, at(u, .3, .3)); }, { tr: "fade" });
shot([19, 1], fly(W, [200, 560, 1.5], 1.8), function (u, d, t) { var F = feetFirst(t, .5 + .2 * at(u, 0, 2)); return pp() + F.svg + label(F.b.joints.toe[0], F.b.joints.toe[1], 140, 720, "رجليه الأول", OLIVE, at(u, 1.0, .5), 24); });
shot([19, 2], fly([200, 560, 1.5], [400, 440, 1.4], 1.8), function (u, d, t) { var F = feetFirst(t, .75); return pp() + F.svg + label(F.b.joints.nape[0], F.b.joints.nape[1], 420, 160, "سانده راسه", ORANGE, at(u, 1.0, .5), 24); });
// 20 · keep a hand on him the whole bath, never leave him, not for a second
shot(20, fly([400, 440, 1.4], W, 1.8), function (u, d, t) { return pp() + feetFirst(t, .85).svg; });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + feetFirst(t, .85).svg + chip("ولا ثانية", 320, 150, ORANGE, at(u, .2, .3), 26) + check(460, 150, .8, at(u, .5, .5), ORANGE); });
// 21 · the myth: hotter water. No: it can burn his skin
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.thermo(320, 420, 1.0, lerp(37, 46, at(u, .3, d)), {}) + Z.steam(320, 170, 140, 4); }, { tr: "fade" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.thermo(320, 420, 1.0, 46, { mark: 46, markC: ORANGE }) + Z.steam(320, 170, 140, 4) + cross(320, 140, 1.3, at(u, 0, .4)); });
shot([21, 3], fly(W, [300, 450, 1.2], 1.8), function (u, d, t) { return pp() + Z.thermo(320, 420, 1.0, 46, { mark: 46, markC: ORANGE }) + Z.steam(320, 170, 140, 4) + cross(320, 140, 1.3, 1) + chip("تلسع جلده", 470, 520, ORANGE, at(u, .5, .3)); });
// 22 · about 37 degrees, tested with the elbow, not the hand
function elbowBox() { var T13 = Z.tub(0, 0, .5, {}), M13 = Z.mother(0, 0, .9, { arms: [{ sh: -10, el: 110, hand: "relaxed" }, { sh: -50, el: 40 }] }), E13 = M13.joints.elbow;
  return T13.back + '<g transform="translate(' + f(-E13[0]) + ' ' + f(-E13[1] + T13.wy + 4) + ')">' + M13.svg + '</g>' + T13.water + T13.front; }
shot(22, fly([300, 450, 1.2], W, 1.8), function (u, d, t) { return pp() + Z.thermo(200, 420, 1.0, lerp(46, 37, at(u, 0, 1.2)), { mark: 37 }) + chip("37°", 200, 720, OLIVE, at(u, 1.2, .3), 26) + check(200, 150, 1, at(u, 1.4, .5), OLIVE); });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.thermo(200, 420, 1.0, 37, { mark: 37 }) + chip("37°", 200, 720, OLIVE, 1, 26) + check(200, 150, 1, 1, OLIVE) + G("", box(360, 300, 240, 260, '<g transform="translate(120 140) scale(1.2)">' + elbowBox() + '</g>'), at(u, .1, .4)) + label(480, 440, 480, 620, "كوعك", OLIVE, at(u, .5, .5), 24); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.thermo(200, 420, 1.0, 37, { mark: 37 }) + chip("37°", 200, 720, OLIVE, 1, 26) + check(200, 150, 1, 1, OLIVE) + box(360, 300, 240, 260, '<g transform="translate(120 140) scale(1.2)">' + elbowBox() + '</g>') + label(480, 440, 480, 620, "كوعك", OLIVE, 1, 24) + chip("مش إيدك", 480, 220, ORANGE, at(u, .1, .3)); });
// 23 · bottom line, four points, ticked off over the calm baby in his tub
var TIPS = [["مية قليلة ودافية", BLUE], ["فوطة على صدره", OLIVE], ["نزول بالراحة", OLIVE], ["إيدك ماتسيبهوش", ORANGE]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 340, 80 + k * 58, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 21) + check(140, 80 + k * 58, .45, k === i ? at(u0, .2, .5) : 1, INK); return s; }
function calmBath(t) { return bath(t, { y: 600, baby: { face: "calm", cloth: 1, arms: 0, kick: .2 } }).svg; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calmBath(t); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calmBath(t) + tips(0, u); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calmBath(t) + tips(1, u); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calmBath(t) + tips(2, u); });
shot([23, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calmBath(t) + tips(3, u); });
// 24 · the oddest: a newborn can't shiver; he burns brown fat to make heat
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.baby({ x: 220, y: 480, s: .42, face: "calm", kick: .3 }).svg + chip("مابيترعشش", 320, 150, BLUE, at(u, .3, .3), 26); }, { tr: "fade" });
shot([24, 2], fly(W, [420, 520, 1.4], 1.8), function (u, d, t) { var B = PERSON.baby({ x: 220, y: 480, s: .42, face: "calm", kick: .3, fat: at(u, .2, 1) }); return pp() + B.svg; });
shot([24, 3], fly([420, 520, 1.4], W, 1.8), function (u, d, t) { var B = PERSON.baby({ x: 220, y: 480, s: .42, face: "calm", kick: .3, fat: 1 }); return pp() + B.svg + label(B.joints.back[0], B.joints.back[1] - 20, 420, 680, "الدهن البني", "#8a4f26", at(u, .3, .5), 26) + Z.heatOut(330, 430, 150, 7, 50); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // the hook card: line 0 the mother lowering the screaming baby; line 1 her hand in the water, ✓; line 2 the air above
  var s = Z.DEFS, l = LN[li], u = t - l.start, out;
  if (li === 0) out = lowering(t, ((t * .35) % 1), "cry", .45);
  else if (li === 1) { var T2 = Z.tub(250, 560, .86, {}); out = T2.back + Z.motherAt([250, T2.wy + 14], 1.45, { arms: [{ sh: -30, el: 8, hand: "flat" }, { sh: -60, el: 60, hand: "relaxed" }], face: { eyes: .9, mouth: "smile" } }).svg + T2.water + T2.front + check(110, 190, 1, at(u, .5, .5), OLIVE); }
  else { var B = bath(t, { baby: { face: "cry", arms: .3, kick: 1 } }); out = B.svg + Z.coldAir(40, 250, 600, 420, at(u, .2, .8)) + T("الهوا", 520, 200, 30, BLUE, 800); }
  return s + '<g transform="translate(-16 -60) scale(1)">' + out + '</g>';
};
SCENE.bumper = function (u, t) { return Z.DEFS + G('translate(90 120) scale(.26)', Z.tub(0, 0, 1, {}).back + Z.tub(0, 0, 1, {}).water + Z.tub(0, 0, 1, {}).front) + G('translate(90 108)', PERSON.baby({ x: -10, y: 0, s: .09, face: "cry", arms: .3 }).svg); };
SCENE.outro = function (svg, u, t) {
  var B = Z.babyInTub(300, 130, .4, { baby: { face: "calm", cloth: 1, kick: .2 } });
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + B.svg + Z.coldAir(150, 20, 450, 60, .7) +
    callout("1", 120, 40, ease(u / .3)) + callout("2", 300, 120, ease(u / .3 - .5)) + callout("3", 470, 120, ease(u / .3 - 1)) + callout("4", 300, 250, ease(u / .3 - 1.5));
};
