// ── «ليه ركبتك أغمق من باقي رجلك؟» — shots. Drawings in draw.js (DK.*, traced from real photos, see ../refs/SOURCES.md),
// people from the shared person kit, the link-in-bio hook from the shared hook.js. Camera: the «طب إزاي؟» move — dead
// still on a drawing, then an eased ~1.8 s fly onto the part being talked about. The life is in the drawing: the leg sways,
// pigment grains travel up the melanocytes' branches, the loofah scrubs, flakes lift, cells climb.
var Z = DK, KC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function box(x, y, w, h, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "bx" + (++CLIPN);
  return G('translate(' + f(x + w / 2) + ' ' + f(y + h / 2) + ') scale(' + f(k) + ') translate(' + f(-w / 2) + ' ' + f(-h / 2) + ')', '<clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>'); }

// the legs (knee of the near leg at local KN); the knee close-up; the skin section
var KN = [-30, -172], LG = [300, 410, 1.35];
function legsW(o) { return Z.legs(LG[0], LG[1], LG[2], o); }
var KZ = 3.0, KX = 320 - KN[0] * KZ, KY = 360 - KN[1] * KZ;
function kneeZ(o) { return Z.legs(KX, KY, KZ, o); }
function scrub(t, a) { return Z.loofah(300 + Math.sin(t * 6) * (a || 40), 300, 1.05, -18); }
function scrubArcs(k) { return G("", '<path d="M170 210 Q300 150 450 210" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="10 8"/><path d="M180 420 Q320 480 460 420" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-dasharray="10 8"/>', clamp(k)); }
var SK = [290, 450, .98];
function skin(o) { return Z.skinCut(SK[0], SK[1], SK[2], o); }
function skP(x, y) { return [SK[0] + x * SK[2], SK[1] + y * SK[2]]; }           // a point of the section in panel units
function jyS(xx) { return 90 + Math.sin(xx * .028 + .6) * 26; }
var MEL = skP(-120, jyS(-120) - 12);                                            // one melanocyte
var CAPP = skP(-30, -10);                                                        // the spiny layer, where the caps sit

// ── desk scene (the woman leaning on her elbows) ──
function deskScene(t) {
  var b = .5 + .5 * Math.sin(t * 1.4);
  var P = PERSON.front({ x: 320, y: 700, s: 1.9, breath: b, legs: "sit", outfit: "womanCasual", arms: [{ to: [328, 590], bend: 1, hand: "relaxed" }, { to: [312, 601], bend: -1, hand: "relaxed" }], face: { mouth: "neutral", look: [0, .3], tired: true, eyes: (t % 3.3) > 3.15 ? .1 : 1 } });
  var e = P.joints.el, dy = Math.max(e[0][1], e[1][1]) + 6;
  return { svg: P.svg + R(20, dy, 600, 26, "#b98a5a", 2.4) + '<rect x="20" y="' + dy + '" width="600" height="26" fill="url(#dkv)"/>' + R(40, dy + 26, 560, 400, "#a7784a", 2.4) + '<rect x="40" y="' + (dy + 26) + '" width="560" height="400" fill="url(#dkh)" opacity=".5"/>' +
    '<g transform="translate(520 ' + (dy - 6) + ')"><rect x="-70" y="-14" width="140" height="14" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/><rect x="-62" y="-26" width="124" height="12" fill="#f0e6c8" stroke="#2a2016" stroke-width="2"/></g>', e: e, dy: dy };
}
// ── neck + doctor scene ──
function neckScene(t, k) {
  var base = { x: 190, y: 560, s: 1.3, breath: .5 + .5 * Math.sin(t * 1.3), outfit: "womanCasual", face: { brows: "worried", mouth: "neutral", look: [.4, 0] } };
  var hd = PERSON.front(base).joints.head, nk = [hd[0] + 4, hd[1] + 56];
  var W1 = PERSON.front(Object.assign({}, base, { arms: [{ rel: [-14, 150], hand: "relaxed" }, { to: [nk[0] + 18, nk[1] + 6], bend: 1, hand: "flat" }] }));
  var reach = clamp(k == null ? 1 : k), D = PERSON.front({ x: 480, y: 600, s: 1.15, breath: .5 + .5 * Math.sin(t * 1.1 + 1), outfit: { base: "doctor", tie: false, hair: "long", fem: true }, face: { mouth: "smile", look: [-.5, 0] },
    arms: [{ to: [lerp(430, 372, reach), lerp(560, 470, reach)], bend: -1, hand: reach > .5 ? "point" : "relaxed", straight: reach > .5 }, { rel: [10, 150], hand: "relaxed" }] });
  return { svg: W1.svg + '<ellipse cx="' + nk[0] + '" cy="' + nk[1] + '" rx="22" ry="11" fill="url(#dkdark)" opacity=".9"/>' + D.svg, nk: nk };
}
function neckSkin(cx, cy) { var o = '<rect x="' + (cx - 130) + '" y="' + (cy - 130) + '" width="260" height="260" fill="#e3ab86"/><ellipse cx="' + cx + '" cy="' + (cy + 10) + '" rx="150" ry="62" fill="url(#dkdark)" opacity=".95"/>';
  for (var i = 0; i < 9; i++) { var y = cy - 40 + i * 11; o += Z.line([[cx - 120, y + Math.sin(i) * 4], [cx - 40, y - 3], [cx + 40, y + 3], [cx + 120, y - Math.sin(i) * 4]], '#3a2216', 1.4, ' opacity=".45"'); }
  for (i = 0; i < 160; i++) o += '<circle cx="' + f(cx - 110 + hash(i) * 220) + '" cy="' + f(cy - 30 + hash(i + 500) * 80) + '" r="1.3" fill="#3a2216" opacity=".35"/>';
  return o; }
function zoomC(cx, cy, r, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "zc" + (++CLIPN);
  return G('translate(' + cx + ' ' + cy + ') scale(' + f(k) + ') translate(' + (-cx) + ' ' + (-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 4) + '" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'); }

// 3 · «طب الجلد أصلاً لونه جاي منين؟» — the leg, then the skin opens into a section
shot(3, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + legsW({ dark: .8 }) + label(LG[0] + KN[0] * LG[2], LG[1] + KN[1] * LG[2], 150, 120, "اللون؟", ORANGE, at(u, .2, .5), 24) + q(520, 640, at(u, .5, .3)); });
// 4 · small cells deep down make a pigment called melanin
shot(4, fly([320, 420, .95], [300, 430, 1.0], 1.8), function (u, d, t) { return pp() + skin({ mel: .6 * at(u, .5, 1.5) }) + label(165, 495, 230, 660, "الخلايا الصبغية", ORANGE, at(u, .6, .5), 24); }, { tr: "in" });
shot([4, 1], fly([300, 430, 1.0], [MEL[0] + 40, MEL[1] - 60, 1.9], 1.8), function (u, d, t) {
  return pp() + skin({ mel: .6, active: .4 }) + label(165, 495, 230, 660, "الخلايا الصبغية", ORANGE, 1, 24) + label(MEL[0] + 30, MEL[1] - 60, MEL[0] + 120, MEL[1] - 170, "الميلانين", "#5a3418", at(u, 1.2, .5), 22);
});
// 5 · the pigment is the skin's shield, like an umbrella over each cell
shot(5, fly([MEL[0] + 40, MEL[1] - 60, 1.9], [CAPP[0], CAPP[1], 2.3], 1.8), function (u, d, t) { return pp() + skin({ mel: .6 + .4 * at(u, .2, 1.5) }) + label(CAPP[0] - 4, CAPP[1] + 2, CAPP[0] - 80, CAPP[1] - 90, "درع", OLIVE, at(u, 1.4, .5), 18); });
shot([5, 1], still(CAPP[0], CAPP[1], 2.3), function (u, d, t) {
  return pp() + skin({ mel: 1 }) + label(CAPP[0] - 4, CAPP[1] + 2, CAPP[0] - 80, CAPP[1] - 90, "درع", OLIVE, 1, 18) + G('translate(' + f(CAPP[0] + 62) + ' ' + f(CAPP[1] - 48) + ') scale(' + f(pop(at(u, .1, 1)) / 2.3) + ')', box(-150, -140, 300, 280, Z.umbrella(150, 160, .68, { sun: 1 })));
});
// 6 · «طب إيه دخل ركبتك في الموضوع؟»
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + legsW({ dark: 1 }) + label(LG[0] + KN[0] * LG[2], LG[1] + KN[1] * LG[2], 150, 120, "الركبة", ORANGE, at(u, .2, .5), 24) + q(520, 640, at(u, .5, .3)); }, { tr: "out" });
// 7 · kneeling on the floor; leaning the elbows on a desk; the skin gets rubbed and pressed
shot(7, still(320, 430, 1), function (u, d, t) { return pp() + Z.kneel(330, 560, .95, { press: at(u, .3, .6) }) + label(160, 545, 120, 330, "ضغط واحتكاك", ORANGE, at(u, .7, .5), 22); });
shot([7, 1], still(320, 480, 1.05), function (u, d, t) { var S = deskScene(t); return pp() + S.svg + Z.ell(S.e[0][0], S.e[0][1] + 2, 24, 10, "url(#dkdark)", ' opacity="' + f(.9 * at(u, .4, .8)) + '"') + Z.ell(S.e[1][0], S.e[1][1] + 2, 24, 10, "url(#dkdark)", ' opacity="' + f(.9 * at(u, .4, .8)) + '"') + label(S.e[0][0], S.e[0][1] + 2, 110, S.dy - 170, "الكوع", ORANGE, at(u, .6, .5), 22); });
shot([7, 2], still(300, 430, 1.0), function (u, d, t) { return pp() + skin({ mel: .6, rub: at(u, 0, .4) }) + chip("حك", 320, 150, ORANGE, at(u, .2, .3)); }, { tr: "in" });
// 8 · the skin reads the rubbing as an attack… the cells work harder… and make more pigment
shot(8, still(300, 430, 1.0), function (u, d, t) { return pp() + skin({ mel: .6, rub: 1 }) + chip("هجوم!", 320, 150, ORANGE, at(u, .1, .3), 26); });
shot([8, 1], fly([300, 430, 1.0], [MEL[0] + 40, MEL[1] - 50, 1.8], 1.8), function (u, d, t) { return pp() + skin({ mel: .7, active: at(u, .3, .8) }) + label(MEL[0], MEL[1], MEL[0] + 130, MEL[1] + 90, "شغالة زيادة", ORANGE, at(u, 1.3, .5), 20); });
shot([8, 2], fly([MEL[0] + 40, MEL[1] - 50, 1.8], [300, 430, 1.0], 1.8), function (u, d, t) { return pp() + skin({ mel: .7 + .3 * at(u, .2, 1.2), active: 1 }) + chip("صبغة أكتر", 320, 150, ORANGE, at(u, .8, .3)); });
// 9 · day after day… the spot gets darker, little by little
var STEPS = ["الأول", "بعد شهور", "بعد سنين"];
function darkSteps(u, n0) { var s = ""; for (var i = 0; i < 3; i++) { var k = i < n0 ? 1 : at(u, (i - n0) * .9 + .1, .4); if (k <= 0) continue; var cx = 110 + i * 205;
  s += box(cx - 95, 180, 190, 360, Z.legs(95 - KN[0] * 2.4, 180 - KN[1] * 2.4, 2.4, { dark: [0, .5, 1][i] }), k) + chip(STEPS[i], cx, 590, MUTE, k); } return s; }
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + darkSteps(u, 0); }, { tr: "out" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + darkSteps(9, 3) + arrow(140, 660, 500, 660, ORANGE, 5, at(u, .1, 1)); });
// 10 · the skin defends itself another way: it gets thicker
shot(10, still(300, 440, 1.0), function (u, d, t) { return pp() + skin({ mel: .9, thick: .4 * at(u, .5, 2) }); }, { tr: "in" });
shot([10, 1], fly([300, 440, 1.0], [250, 300, 1.6], 1.8), function (u, d, t) { return pp() + skin({ mel: .9, thick: .4 + .6 * at(u, 0, 1.2) }) + chip("بيتخن", 230, 140, ORANGE, at(u, .6, .3), 26); });
// 11 · it piles up dead cells, like the callus on your foot
shot(11, still(250, 300, 1.6), function (u, d, t) { return pp() + skin({ mel: .9, thick: 1 }) + label(140, 240, 160, 150, "خلايا ميتة", MUTE, at(u, .2, .5), 18); });
shot([11, 1], fly([250, 300, 1.6], [320, 400, 1.0], 1.8), function (u, d, t) { return pp() + skin({ mel: .9, thick: 1, dry: .4 }) + box(400, 20, 220, 200, Z.heelCallus(37, -62, 1.0), at(u, .6, 1)) + label(400 + 37 + 108, 20 - 62 + 150, 380, 260, "الكالو", BLUE, at(u, 1.3, .5), 20); });
// 12 · that dry layer looks dull and darker than what's under it
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + box(30, 60, 580, 320, Z.skinCut(260, 380, .9, { thick: 0, light: 1, mel: .5 })) + chip("ناعمة: بتلمع", 520, 90, OLIVE, at(u, .2, .3), 20); }, { tr: "out" });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + box(30, 60, 580, 320, Z.skinCut(260, 380, .9, { thick: 0, light: 1, mel: .5 })) + chip("ناعمة: بتلمع", 520, 90, OLIVE, 1, 20) +
  box(30, 410, 580, 320, Z.skinCut(260, 380, .9, { thick: 1, light: 1, dry: 1, mel: .9 }), at(u, 0, .6)) + chip("ناشفة: باهتة", 510, 440, ORANGE, at(u, .5, .3), 20); });
// 13 · if the loofah removes that layer… why does the knee get darker?
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kneeZ({ dark: 1, dry: .6 }) + scrub(t) + scrubArcs(at(u, .2, .4)); }, { tr: "out" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kneeZ({ dark: 1 + .1 * Math.sin(t * 3), dry: .3 }) + scrub(t, 20) + chip("أغمق؟", 470, 620, ORANGE, at(u, .1, .3), 28) + q(150, 680, at(u, .3, .3)); });
// 14 · the link-in-bio hook: the knee blurs, the phone comes up, the finger taps the link; 15 · back to the loofah
function hookScene(t) { return kneeZ({ dark: 1, dry: .3 }) + scrub(t, 20); }
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(t), u, { phase: "in" }); });
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(t), u, { phase: "out" }); });
// 15 · hard scrubbing is more rubbing… which means more pigment
shot([15, 1], still(300, 430, 1.0), function (u, d, t) { return pp() + skin({ mel: .7, rub: 1, thick: .5 }) + Z.loofah(300 + Math.sin(t * 6) * 26, 150, .8, 0); }, { tr: "in" });
shot([15, 2], still(300, 430, 1.0), function (u, d, t) { return pp() + skin({ mel: .7 + .3 * at(u, .1, 1), active: 1, rub: 1, thick: .5 }) + Z.loofah(300 + Math.sin(t * 6) * 26, 150, .8, 0) + cross(560, 110, 1, at(u, .5, .6)); });
// 16 · lemon doesn't lighten: it irritates, and with the sun it darkens more
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.lemon(320, 400, 1.05) + chip("بيفتّح؟", 320, 150, BLUE, at(u, .2, .3), 26); }, { tr: "out" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.lemon(320, 400, 1.05) + cross(160, 150, 1.4, at(u, 0, .6)) + chip("بيهيّج الجلد", 330, 680, ORANGE, at(u, .4, .3), 24); });
shot([16, 2], fly(W, [380, 300, 1.25], 1.8), function (u, d, t) { return pp() + Z.lemon(320, 400, 1.05) + cross(160, 150, 1.4, 1) + Z.sun(510, 130, at(u, .1, .8)) + chip("+ الشمس = أغمق", 380, 520, ORANGE, at(u, 1.0, .3), 22); });
// 17 · «طب أعمل إيه؟»
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + legsW({ dark: .8 }) + q(520, 640, at(u, .1, .3)); }, { tr: "out" });
// 18 · exfoliate gently, only twice a week… patch test first
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var a = t * 1.2; return pp() + kneeZ({ dark: .8 }) + Z.loofah(300 + Math.cos(a) * 40, 300 + Math.sin(a) * 26, 1.05, -18) + chip("بهدوء", 470, 640, OLIVE, at(u, .3, .3), 26); });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 300, 1.1, { on: u > 1 ? [1, 4] : u > .5 ? [1] : [] }) + chip("مرتين بس", 320, 520, ORANGE, at(u, .8, .3), 26); }, { tr: "in" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 300, 1.1, { on: [1, 4] }) + chip("جربي على حتة صغيرة الأول", 320, 560, OLIVE, at(u, .2, .3), 22) + check(320, 650, .8, at(u, .8, .6), OLIVE); });
// 19 · moisturise every night on damp skin, with urea or lactic acid
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { var s = ""; for (var i = 0; i < 7; i++) { var p = (t * .5 + i / 7) % 1; s += G("", Z.drop(140 + (i * 67) % 380, 90 + p * 600, 9), p > .85 ? (1 - p) / .15 : 1); }
  return pp() + kneeZ({ dark: .8, shine: at(u, .2, 1.2) }) + s + chip("مبلول", 470, 640, BLUE, at(u, .3, .3), 26); }, { tr: "out" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kneeZ({ dark: .75, shine: 1 }) + '<rect x="-100" y="-100" width="840" height="986" fill="#eee5d0" opacity="' + f(.75 * at(u, 0, .4)) + '"/>' + G('translate(320 380) scale(' + f(pop(at(u, .1, 1))) + ')', Z.jar(0, 0, 1.6)); });
// 20 · stop leaning on your elbow and kneeling on the tiles… use a cushion
shot(20, still(320, 430, 1), function (u, d, t) { return pp() + Z.kneel(330, 560, .95, { press: 1, dark: .5 }) + cross(520, 150, 1.2, at(u, .8, .6)); }, { tr: "out" });
shot([20, 1], still(320, 430, 1), function (u, d, t) { return pp() + Z.kneel(330, 560, .95, { cushion: at(u, 0, .9), dark: .5 }) + check(520, 150, 1.2, at(u, .8, .6), OLIVE) + label(190, 525, 140, 330, "مخدة", OLIVE, at(u, 1.0, .5), 24); });
// 21 · the skin renews itself about every month… give it a few weeks, and the colour comes back closer
shot(21, still(300, 440, 1), function (u, d, t) { return pp() + skin({ mel: .6, renew: 1 }) + chip("حوالي شهر", 320, 150, OLIVE, at(u, .3, .3), 26); }, { tr: "in" });
shot([21, 1], still(300, 440, 1), function (u, d, t) { return pp() + skin({ mel: .6 - .2 * at(u, .2, 1.5), renew: 1 }) + chip("كام أسبوع", 320, 150, OLIVE, at(u, .1, .3), 26); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + legsW({ dark: 1 - .7 * at(u, .2, 2.2), darkFar: .7 }) + chip("بيقرّب من باقي الرجل", 320, 720, OLIVE, at(u, .8, .3), 22); }, { tr: "out" });
// 22 · dark neck or armpits → see the (woman) doctor: it can be a sign of insulin resistance
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { var S = neckScene(t, 0); return pp() + S.svg + zoomC(470, 180, 120, neckSkin(470, 180), at(u, .3, 1)) + label(S.nk[0] - 14, S.nk[1], 70, 470, "الرقبة", ORANGE, at(u, .8, .5), 22); });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { var S = neckScene(t, at(u, .1, 1)); return pp() + S.svg + zoomC(470, 180, 120, neckSkin(470, 180)) + chip("الدكتورة", 480, 650, BLUE, at(u, .3, .3), 22); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { var S = neckScene(t, 1); return pp() + S.svg + zoomC(470, 180, 120, neckSkin(470, 180)) + chip("مقاومة الإنسولين؟", 480, 720, BLUE, at(u, .1, .3), 22); });
// 23 · bottom line: less rubbing, gentle exfoliation, moisture every day, patience
var TIPS = [["حك أقل", ORANGE], ["تقشير بهدوء", OLIVE], ["ترطيب كل يوم", BLUE], ["وصبر", INK]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 340, 470 + k * 66, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 22) + check(160, 470 + k * 66, .45, k === i ? at(u0, .2, .5) : 1, INK); return s; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.legs(300, 300, .85, { dark: .4 }); }, { tr: "out" });
for (var c23 = 1; c23 <= 4; c23++) (function (c) { shot([23, c], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.legs(300, 300, .85, { dark: .4 }) + '<rect x="90" y="420" width="460" height="300" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2" opacity=".92"/>' + tips(c - 1, u); }); })(c23);
// 24 · odd fact: about the same number of pigment cells in everyone… only the amount of pigment differs
function tones(n, u) { var s = "", L = ["فاتحة", "قمحي", "سمرا"]; for (var i = 0; i < 3; i++) { var k = i < n ? 1 : at(u, (i - n) * .5, .4); if (k <= 0) continue; var y = 30 + i * 245;
  s += box(30, y, 580, 225, Z.skinCut(240, 125, .43, { tone: [.05, .5, 1][i], mel: .9 }), k) + chip(L[i], 540, y + 40, MUTE, k, 20); } return s; }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + tones(0, u); }, { tr: "out" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { var s = pp() + tones(3, 0); for (var i = 0; i < 3; i++) s += chip("٦ خلايا صبغية", 530, 30 + i * 245 + 190, ORANGE, at(u, .1 + i * .2, .3), 18); return s; });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { var s = pp() + tones(3, 0); for (var i = 0; i < 3; i++) s += chip("٦ خلايا صبغية", 530, 30 + i * 245 + 190, ORANGE, 1, 18); return s + arrow(600, 60, 600, 700, ORANGE, 5, at(u, .1, 1)) + chip("صبغة أكتر", 560, 745, ORANGE, at(u, .8, .3), 18); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the legs, the knee darker. line 1: the loofah scrubbing the knee, and the dark stays
  var s = Z.DEFS;
  if (li === 0) s += Z.legs(304, 360, 1.05, { dark: 1, darkFar: .7 }) + label(304 + KN[0] * 1.05, 360 + KN[1] * 1.05, 140, 100, "أغمق", ORANGE, 1, 22);
  else s += Z.legs(304 - KN[0] * 2.4, 330 - KN[1] * 2.4, 2.4, { dark: 1, dry: .5 }) + Z.loofah(290 + Math.sin(t * 6) * 36, 290, .9, -18);
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.legs(90, 150, .26, { dark: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.legs(120, 150, .5, { dark: 1 }) + Z.skinCut(400, 150, .45, { mel: .9, thick: .6, active: 1 }) +
    callout("1", 60, 60, ease(u / .3)) + callout("2", 330, 200, ease(u / .3 - .5)) + callout("3", 300, 50, ease(u / .3 - 1)) + callout("4", 200, 240, ease(u / .3 - 1.5));
};
