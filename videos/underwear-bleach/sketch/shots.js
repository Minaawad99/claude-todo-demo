// ── «البقعة البرتقالي» — shots. Drawings in draw.js (UB.*, traced/read from real pictures, see ../refs/SOURCES.md), people
// from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the part
// being talked about and back out. The life is in the drawing: she breathes and blinks, bacteria sway, acid drops rise,
// ions rain, the patch glows, the needle swings.
var Z = UB, UC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var VIO = UC.VIO, ACIDC = "#b77a14", GLYC = "#a63f78", MUTE = "#6d6a64";
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function blinkAt(t) { var p = (t % 3.9) / 3.9; return p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; }
function woman(t, o) { return PERSON.front(Object.assign({ x: 320, y: 448, s: 1.5, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.6) }, o, { face: Object.assign({ eyes: 1 - blinkAt(t) }, o.face || {}) })).svg; }
function ring(cx, cy, r, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "rg" + (++CLIPN);
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 3) + '" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>'); }
function glow(x, y, r, t, col) { var g = .5 + .5 * Math.sin(t * 3); return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(r * (1 + .08 * g)) + '" ry="' + f(r * 1.6 * (1 + .08 * g)) + '" fill="none" stroke="' + (col || ORANGE) + '" stroke-width="4" opacity="' + f(.35 + .35 * g) + '"/>'; }

// the hook pose: she holds the brief up by the waistband and looks at it
function holding(t, o, face) {
  o = o || {}; var bob = 2 * Math.sin(t * 1.6);
  return woman(t, { arms: [{ to: [226, 318 + bob], hand: "fist", bend: 1 }, { to: [414, 318 + bob], hand: "fist", bend: -1 }], face: face || { look: [0, .8], brows: "raised", mouth: "o" }, head: { nod: .15 } }) +
    Z.brief(320, 400 + bob, .5, { patch: o.patch == null ? .8 : o.patch }) + PERSON.hand([226, 318 + bob], 1.75, "fist", -1, 1.5) + PERSON.hand([414, 318 + bob], 1.4, "fist", 1, 1.5);
}
var BI = [320, 393, 1.18];                                         // the brief spread open, inside up
function spread(o) { return Z.briefIn(BI[0], BI[1], BI[2], o); }
var PATCH = [320, 420, 2.0];                                       // camera close on the patch

// 4 · «قبل ما نشرح… قاعدة صغيرة»: a ruler-like pH strip lays down
shot(4, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.phScale(40, 380, 1, { k: at(u, .1, 1.4) }) + tag("قاعدة", 320, 220, at(u, .2, .4), 34, ORANGE);
});
// 5 · pH: water is 7, lower is more acidic
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.phScale(40, 380, 1) + Z.drop(320, 200 + 4 * Math.sin(t * 2), 26, "#bcd6e6", 2) + bigNum("pH", "", 320, 300, at(u, .2, .4), BLUE, 50); });
shot([5, 1], fly(W, [380, 380, 1.5], 1.8), function (u, d, t) { return pp() + Z.phScale(40, 380, 1, { marks: [{ v: 7, txt: "المية", col: BLUE, up: true, k: at(u, .3, .4) }] }) + Z.drop(320, 200 + 4 * Math.sin(t * 2), 26, "#bcd6e6", 2); });
shot([5, 2], fly([380, 380, 1.5], [200, 380, 1.5], 1.8), function (u, d, t) {
  var x = lerp(7, 2, at(u, .2, 1.4)), xx = 40 + x / 14 * 560;
  return pp() + Z.phScale(40, 380, 1, { marks: [{ v: 7, txt: "المية", col: BLUE, up: true }] }) + '<path d="M' + f(xx) + ' 470 l-14 22 h28 z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>' + Z.drop(320, 200 + 4 * Math.sin(t * 2), 26, "#bcd6e6", 2);
});
shot([5, 3], still(200, 380, 1.5), function (u, d, t) { return pp() + Z.phScale(40, 380, 1, { marks: [{ v: 7, txt: "المية", col: BLUE, up: true }, { v: 2, txt: "ليمون", col: "#c8382f", sz: 20, k: at(u, .1, .4) }] }) + chip("أحمض", 150, 280, ORANGE, at(u, .4, .3)) + '<path d="M' + f(260 - 30 * Math.sin(t * 3)) + ' 300 h-60" stroke="' + ORANGE + '" stroke-width="6" stroke-linecap="round"/>'; });
// 6 · «طب مين الحمضي هنا؟»
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + spread({ patch: 1 }) + q(520, 220, at(u, .1, .3)) + glow(320, 428, 60, t); }, { tr: "fade" });
// 7 · the vagina itself: 3.8–4.5
var RP = [320, 300, 1.02];
function rep(o) { return Z.repro(RP[0], RP[1], RP[2], o); }
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + rep({ hl: "vagina" }) + label(372, 520, 520, 640, "المهبل", ORANGE, at(u, .3, .5), 26) + label(320, 230, 520, 120, "الرحم", OLIVE, at(u, .7, .5), 22); });
shot([7, 1], fly(W, [320, 560, 1.35], 1.8), function (u, d, t) { return pp() + rep({ hl: "vagina" }) + label(372, 520, 520, 640, "المهبل", ORANGE, 1, 26) + Z.phScale(70, 690, .9, { marks: [{ v: 4.15, txt: "", col: ORANGE, up: true, range: [3.8, 4.5], k: at(u, 1.2, .5) }] }) + tag("3.8 – 4.5", 180, 610, at(u, 1.6, .4), 26, ORANGE); });
// 8 · «طب الحموضة دي جاية منين؟»
shot(8, fly([320, 560, 1.35], W, 1.8), function (u, d, t) { return pp() + rep({ hl: "vagina" }) + q(540, 600, at(u, .3, .3)); });
// 9 · estrogen from the ovaries → the wall cells store glycogen
var RP2 = [320, 230, .78];
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.repro(RP2[0], RP2[1], RP2[2], { hl: "ovary", est: at(u, .3, .8) }) + label(140, 190, 100, 70, "المبيض", OLIVE, at(u, .1, .5), 22) + tag("إستروجين", 470, 420, at(u, .6, .4), 26, "#b04f8e"); });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.repro(RP2[0], RP2[1], RP2[2], { hl: "ovary", est: 1 }) + ring(320, 600, 150, Z.wallCut(320, 600, .55, { gly: at(u, .2, 1.2) }), at(u, 0, .5)); });
shot([9, 2], fly(W, [320, 600, 2.1], 1.8), function (u, d, t) { return pp() + Z.repro(RP2[0], RP2[1], RP2[2], { hl: "ovary", est: 1 }) + ring(320, 600, 150, Z.wallCut(320, 600, .55, { gly: 1 })) + label(330, 600, 400, 520, "جلايكوجين", GLYC, at(u, 1.5, .5), 14); });
// 10 · lactobacilli eat the sugar and give off lactic acid
var WC = [320, 393, 1.0];
function wall(o) { return Z.wallCut(WC[0], WC[1], WC[2], o); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + wall({ gly: .9, bact: at(u, .1, 1.5) }) + label(250, 120, 140, 70, "لاكتوباسيلس", VIO, at(u, .8, .5), 22) + label(300, 560, 150, 690, "جدار المهبل", GLYC, at(u, .3, .5), 22); }, { tr: "in" });
shot([10, 1], camPath(W, [[.1, 1.8, [330, 300, 1.4]]]), function (u, d, t) { return pp() + wall({ gly: .9 - .3 * at(u, 0, 2), shed: .7 * at(u, 0, 1.5), bact: 1, acid: at(u, .4, 1) }) + label(420, 220, 520, 130, "حمض اللاكتيك", ACIDC, at(u, 1.4, .5), 20); });
// 11 · like yogurt: the same kind of bacteria
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.yogurt(230, 450, 1.25) + tag("زي", 120, 150, at(u, .1, .3), 34, BLUE); }, { tr: "fade" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.yogurt(230, 450, 1.25) + ring(470, 230, 130, '<rect x="300" y="60" width="340" height="340" fill="#f4ece0"/>' + Z.lacto(470, 230, .62), at(u, 0, .5)) + label(470, 230, 520, 420, "نفس البكتيريا", VIO, at(u, .6, .5), 22); });
shot([11, 2], fly(W, [470, 240, 1.7], 1.8), function (u, d, t) { return pp() + Z.yogurt(230, 450, 1.25) + ring(470, 230, 130, '<rect x="300" y="60" width="340" height="340" fill="#f4ece0"/>' + Z.lacto(470, 230, .62)) + chip("لبن ← حمض", 470, 395, ORANGE, at(u, 1.2, .3), 18); });
// 12 · the acid is a shield: bad bacteria and fungi are pushed back
function shield(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * 1.4) + ')', '<path d="M0 -40 L32 -28 L30 8 Q26 34 0 48 Q-26 34 -30 8 L-32 -28 Z" fill="' + OLIVE + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M-12 4 L-2 14 L14 -8" stroke="#fbf8f1" stroke-width="5" fill="none"/>'); }
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + wall({ gly: .8, bact: .8, acid: 1 }) + shield(540, 640, at(u, .2, .9)); }, { tr: "fade" });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + wall({ gly: .8, bact: .8, acid: 1, bad: .5 + .3 * at(u, 0, 1) }) + label(320, 60, 470, 110, "فطريات", "#8a7a3a", at(u, .3, .5), 22) + label(120, 60, 130, 170, "بكتيريا وحشة", "#5f644a", at(u, .7, .5), 22); });
shot([12, 2], camPath(W, [[0, 1.8, [320, 200, 1.4]]]), function (u, d, t) { return pp() + wall({ gly: .8, bact: .8, acid: 1, bad: .8 + .2 * at(u, .3, 1) }) + cross(320, 80, 1, at(u, 1.2, .6)); });
// 13–14 · the link in the bio (shared hook): the wall section blurs, a phone comes up, a finger taps the link; then back
function hookScene(t) { return pp() + wall({ gly: .8, bact: .8, acid: 1 }); }
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(hookScene(t), u, { phase: "in" }); });
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .6, .6); return u < 1.2 ? LINKHOOK.frame(hookScene(t), u, { phase: "out" }) : pp() + spread({ patch: 1 }) + glow(320, 428, 60, t); });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + spread({ patch: 1 }) + glow(320, 428, 60, t) + q(520, 220, at(u, .1, .3)); });
// 15 · normal discharge is acidic and lands on the same spot every day
shot(15, fly(W, [320, 420, 1.5], 1.8), function (u, d, t) { return pp() + spread({ patch: .35, wet: at(u, .3, 1) }) + label(330, 400, 520, 250, "إفرازات حمضية", ACIDC, at(u, 1.2, .5), 22); }, { tr: "fade" });
shot([15, 1], still(320, 420, 1.5), function (u, d, t) {
  var n = Math.min(7, 1 + Math.floor(u / .35)), cal = ""; for (var i = 0; i < 7; i++) cal += chip(i < n ? "✓" : "", 140 + i * 60, 640, i < n ? ORANGE : "#b8ad96", 1, 16);
  return pp() + spread({ patch: .35 + .1 * at(u, 0, 2), wet: 1 }) + label(330, 400, 520, 250, "إفرازات حمضية", ACIDC, 1, 22) + chip("كل يوم", 320, 580, INK, at(u, 0, .3)) + cal;
});
// 16 · acid + air break the black dye in the cotton, bit by bit — the knit close up
var KN = [320, 393, 1.0];
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.knit(KN[0], KN[1], KN[2], { bleach: .05 }) + label(120, 140, 160, 60, "خيط قطن إسود", INK, at(u, .3, .5), 20); }, { tr: "in" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.knit(KN[0], KN[1], KN[2], { bleach: .05 + .35 * at(u, 0, d + .5), at: [0, 30] }) + chip("حمض + هوا", 320, 110, ACIDC, at(u, .1, .3)); });
shot([16, 2], fly(W, [320, 420, 1.4], 1.8), function (u, d, t) { return pp() + Z.knit(KN[0], KN[1], KN[2], { bleach: .4 + .25 * at(u, 0, 2), at: [0, 30] }) + label(320, 420, 470, 600, "حبة حبة", ORANGE, at(u, 1.0, .5), 22); });
// 17 · black is a mix: navy + red + yellow; the navy breaks, orange is left
function mixRow(y, noB, k, kx) { return G("", Z.swatch(130, y, .7, { noBlue: noB }) + N("=", 210, y + 14, 44, INK) + Z.sphere(280, y, 30, "#2b3f8f", 2) + Z.sphere(360, y, 30, "#b2352f", 2) + Z.sphere(440, y, 30, "#e0a92a", 2) + (kx ? cross(280, y, .9, kx) : ""), k); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dyeFibre(320, 250, .95, { k: 0 }) + mixRow(560, 0, at(u, .3, .5)) + chip("خليط ألوان", 320, 420, INK, at(u, .1, .3)); }, { tr: "out" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.dyeFibre(320, 250, .95, { k: .1 + .7 * at(u, 0, d) }) + mixRow(560, 0, 1) + label(140, 200, 120, 90, "الأزرق بيتكسر", "#2b3f8f", at(u, .4, .5), 20); });
shot([17, 2], fly(W, [300, 620, 1.3], 1.8), function (u, d, t) { return pp() + Z.dyeFibre(320, 250, .95, { k: .8 }) + mixRow(560, 0, 1) + mixRow(690, at(u, .3, 1), at(u, 0, .4), at(u, .6, .5)); });
// 18 · it changes: lighter during the period — blood raises the pH
var DIAL = [320, 330, 1.3];
function dial(v) { return Z.phDial(DIAL[0], DIAL[1], DIAL[2], { v: v }); }
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(4.1 + .05 * Math.sin(t * 2)) + chip("طبيعي", 320, 620, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(lerp(4.1, 6.2, at(u, .2, 1.2)) + .04 * Math.sin(t * 3)) + Z.drop(110, 640 + 4 * Math.sin(t * 2), 30, "#b3262d", 2) + chip("البريود", 300, 620, "#b3262d", at(u, 0, .3)); });
shot([18, 2], fly(W, [180, 600, 1.6], 1.8), function (u, d, t) { return pp() + dial(6.2 + .04 * Math.sin(t * 3)) + Z.drop(110, 640 + 4 * Math.sin(t * 2), 30, "#b3262d", 2) + label(110, 620, 230, 520, "دم: 7.4", "#b3262d", at(u, 1.2, .5), 22); });
// 19 · after menopause: less estrogen, less acid
shot(19, fly([180, 600, 1.6], W, 1.8), function (u, d, t) { return pp() + dial(lerp(6.2, 4.1, at(u, 0, .8)) + .04 * Math.sin(t * 3)); });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(lerp(4.1, 5.6, at(u, .1, 1.2)) + .04 * Math.sin(t * 3)) + chip("سن اليأس", 320, 600, OLIVE, at(u, 0, .3)); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(5.6 + .04 * Math.sin(t * 3)) + chip("سن اليأس", 320, 600, OLIVE, 1) + chip("إستروجين ↓", 320, 680, MUTE, at(u, 0, .3)); });
// 20 · a bacterial infection: pH up, smell or itching → a doctor
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + wall({ gly: .5, bact: .3, bad: .5 + .1 * Math.sin(t) }) + chip("التهاب", 320, 700, "#5f644a", at(u, .1, .3)); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(lerp(4.1, 5.4, at(u, 0, 1)) + .04 * Math.sin(t * 3)) + tag("فوق 4.5", 320, 620, at(u, .6, .4), 28, ORANGE); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { brows: "worried", mouth: "frown" } }) + chip("ريحة أو هرش", 320, 120, MUTE, at(u, .1, .3)); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { brows: "worried", mouth: "neutral" } }) + chip("ريحة أو هرش", 320, 120, MUTE, 1) + PERSON.front({ x: 540, y: 520, s: 1.0, outfit: { base: "doctor", hair: "long", fem: true }, breath: .5 + .5 * Math.sin(t * 1.4), face: { mouth: "smile" } }).svg + chip("دكتورة", 540, 220, OLIVE, at(u, .2, .3)); });
// 21 · the myth: «poor hygiene». No.
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { x: 360, face: { brows: "worried", mouth: "frown", look: [-.6, 0] } }) + chip("قلة نضافة؟", 150, 150, MUTE, at(u, .2, .3)); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { x: 360, face: { brows: "raised", mouth: "o", look: [-.6, 0] } }) + chip("قلة نضافة؟", 150, 150, MUTE, 1) + cross(150, 150, 1.4, at(u, 0, .6)) + T("لأ", 150, 300, 90, ORANGE, 800); });
// 22 · quite the opposite: the shield is working; no douche needed
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { x: 360, arms: [{ rel: [-30, 120], hand: "relaxed" }, { to: [480, 260 + 4 * Math.sin(t * 2)], hand: "thumb", bend: 1 }], face: { mouth: "smile", brows: "raised" } }) + chip("بالعكس", 150, 150, OLIVE, at(u, .1, .3)); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { x: 360, arms: [{ rel: [-30, 120], hand: "relaxed" }, { to: [480, 260 + 4 * Math.sin(t * 2)], hand: "thumb", bend: 1 }], face: { mouth: "smile", brows: "raised" } }) + shield(150, 330, at(u, 0, .9)) + chip("الدرع شغال", 150, 450, OLIVE, at(u, .4, .3)); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { x: 360, arms: [{ rel: [-30, 120], hand: "relaxed" }, { to: [480, 260], hand: "thumb", bend: 1 }], face: { mouth: "smile" } }) + shield(150, 330, 1) + chip("الدرع شغال", 150, 450, OLIVE, 1) + chip("مش محتاجة دُش", 150, 560, MUTE, at(u, .1, .3)) + cross(150, 560, .9, at(u, .5, .6)); });
// 23 · bottom line: estrogen, sugar, bacteria, acid… and the dye fades
var CHAIN = [["إستروجين", "#b04f8e"], ["سكر", GLYC], ["بكتيريا", VIO], ["حمض", ACIDC]];
function chain(n, u0) { var s = ""; for (var i = 0; i < CHAIN.length; i++) if (i < n) s += chip(CHAIN[i][0], 320, 120 + i * 80, CHAIN[i][1], i === n - 1 ? at(u0, 0, .3) : 1, 24) + (i ? '<path d="M320 ' + (78 + i * 80) + ' v16" stroke="' + INK + '" stroke-width="3"/>' : ""); return s; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chain(1 + Math.min(3, Math.floor(u / .55)), (u % .55)); }, { tr: "fade" });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chain(4, 1) + '<path d="M320 420 v30" stroke="' + INK + '" stroke-width="3"/>' + G("", Z.brief(320, 580, .62, { patch: .6 + .4 * at(u, .1, 1) }), at(u, 0, .4)) + glow(320, 660, 22, t); });
// 24 · the oddest: almost the only mammal with this acidity; most animals near 7
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(t, { face: { mouth: "smile" } }) + tag("pH ≈ 4", 320, 120, at(u, .3, .4), 30, ORANGE); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.dog(200, 520 + Math.sin(t * 2), .95) + chip("pH ≈ 7", 180, 330, BLUE, at(u, .2, .3)) + PERSON.front({ x: 500, y: 520, s: 1.05, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "smile", eyes: 1 - blinkAt(t) } }).svg + chip("pH ≈ 4", 500, 190, ORANGE, 1);
});
shot([24, 2], fly(W, [200, 450, 1.4], 1.8), function (u, d, t) { return pp() + Z.dog(200, 520 + Math.sin(t * 2), .95) + chip("pH ≈ 7", 180, 330, BLUE, 1) + PERSON.front({ x: 500, y: 520, s: 1.05, outfit: "womanCasual", breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "smile", eyes: 1 - blinkAt(t) } }).svg + chip("pH ≈ 4", 500, 190, ORANGE, 1) + chip("معظم الحيوانات", 200, 680, MUTE, at(u, 1.0, .3)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: she holds up the black brief. line 1: the patch, spread open, glowing. line 2: bleach and wash crossed out
  var s = Z.DEFS;
  if (li === 0) s += G('translate(-16 -60) scale(1.0)', holding(t, { patch: 0 }, { look: [0, .8], brows: "neutral", mouth: "neutral" }));
  else if (li === 1) s += Z.briefIn(304, 330, 1.05, { patch: clamp(.5 + (t - LN[1].start) * .4) }) + glow(304, 362, 54, t);
  else { var u = t - LN[2].start; s += Z.bleachJug(180, 330, 1.2) + cross(180, 330, 2.2, at(u, .3, .5)) + Z.brief(450, 300, .4) + [0, 1, 2, 3, 4].map(function (i) { return Z.sphere(390 + i * 30, 420 + (i % 2) * 20 - 6 * Math.sin(t * 2 + i), 10 + i % 3 * 3, "#dbe8f0", 1); }).join("") + cross(450, 330, 1.6, at(u, .9, .5)); }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.brief(90, 110, .26, { patch: .6 + .4 * Math.sin(t * 3) }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.repro(110, 110, .36, { hl: "ovary", est: 1 }) + Z.wallCut(300, 150, .26, { gly: 1, bact: 1, acid: 1 }) + Z.briefIn(500, 145, .42, { patch: 1 }) +
    callout("1", 40, 40, ease(u / .3)) + callout("2", 230, 40, ease(u / .3 - .5)) + callout("3", 360, 40, ease(u / .3 - 1)) + callout("4", 440, 250, ease(u / .3 - 1.5));
};
