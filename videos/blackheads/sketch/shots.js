// ── «النقط السودا اللي على مناخيرك» — shots. Drawings in draw.js (BH.*, traced from real photos, see ../refs/SOURCES.md),
// hands from the shared person kit. Camera: the «طب إزاي؟» move — dead still on one drawing, then an eased ~1.8 s fly onto
// the part being talked about and back out. The life is in the drawing: oil drops rise in the canal, the nostril breathes,
// the flame flickers, the tap runs, molecules dive.
var Z = BH, ZC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
// the nose (traced profile), as in the review panels
function nose(o) { return Z.noseSide(-60, 40, .9, Object.assign({ dots: "filament" }, o || {})); }
// the skin block, whole panel: local → world
var CW = [20, 60, .95];
function cut(o) { return Z.skinCut(CW[0], CW[1], CW[2], Object.assign({ fill: 1, flow: 1 }, o || {})); }
function cp(lx, ly) { return [CW[0] + CW[2] * lx, CW[1] + CW[2] * ly]; }
var CX0 = Z.CX, SF = Z.SURF, TOP = cp(CX0, SF), GLAND = cp(CX0 - 104, 372), CANAL = cp(CX0, 330);
function lab(p, lx, ly, txt, col, k, sz) { return label(p[0], p[1], lx, ly, txt, col, k, sz || 24); }
// camera targets on the block
var C_ALL = [320, 400, 1], C_TOP = [TOP[0], TOP[1] + 60, 2.2], C_UP = [TOP[0], TOP[1] + 130, 1.5], C_GL = [GLAND[0] + 40, GLAND[1], 1.6];

// 4 · «طب النقط دي إيه؟» — the nose, its dots, a question
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nose() + q(150, 230, at(u, .1, .3)); });
// 5 · inside every pore, a gland making oil called sebum
shot(5, still(C_ALL[0], C_ALL[1], C_ALL[2]), function (u, d, t) { return pp() + cut({ flow: 0 }) + lab(TOP, 470, 110, "مسام", ORANGE, at(u, .3, .5)); }, { tr: "in" });
shot([5, 1], fly(C_ALL, C_GL, 1.8), function (u, d, t) { return pp() + cut() + lab(TOP, 470, 110, "مسام", ORANGE, 1) + lab(GLAND, 250, 600, "غدة دهنية", OLIVE, at(u, .8, .5)); });
shot([5, 2], still(C_GL[0], C_GL[1], C_GL[2]), function (u, d, t) { return pp() + cut() + lab(GLAND, 250, 600, "غدة دهنية", OLIVE, 1) + lab(CANAL, 330, 260, "السيبم", BLUE, at(u, .2, .5)); });
// 6 · the oil travels up a thin channel to the surface
shot(6, fly(C_GL, C_UP, 1.8), function (u, d, t) { return pp() + cut() + lab(cp(CX0 + 12, 230), 400, 200, "قناة", OLIVE, at(u, 1.2, .5)) + draw("M" + f(TOP[0] + 40) + " " + f(CANAL[1]) + " L" + f(TOP[0] + 40) + " " + f(TOP[1] + 20), at(u, .4, 1.2), ORANGE, 4); });
// 7 · the channel fills with oil and dead cells; its tip is a small grey dot
shot(7, still(C_UP[0], C_UP[1], C_UP[2]), function (u, d, t) { return pp() + cut({ fill: .45 + .55 * at(u, 0, d) }) + lab(cp(CX0 - 4, 300), 350, 420, "خلايا ميتة", ORANGE, at(u, .8, .5)); });
shot([7, 1], fly(C_UP, C_TOP, 1.8), function (u, d, t) { return pp() + cut() + lab(cp(CX0 - 24, SF + 6), 300, 90, "نقطة رمادي", "#6d6a64", at(u, 1.1, .5), 20); });
// 8 · these are sebaceous filaments: everyone has them, not a disease
shot(8, still(C_TOP[0], C_TOP[1], C_TOP[2]), function (u, d, t) { return pp() + cut() + lab(cp(CX0 - 24, SF + 6), 300, 90, "خيط دهني", BLUE, at(u, .1, .5), 22); });
shot([8, 1], fly(C_TOP, C_ALL, 1.8), function (u, d, t) { return pp() + cut() + lab(TOP, 330, 110, "خيط دهني", BLUE, 1) + chip("عند كل الناس", 460, 700, OLIVE, at(u, 1.2, .3)) + check(360, 700, .5, at(u, 1.5, .5), OLIVE); });
// 9 · like a candle wick: it must stay full so the oil can reach the surface
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.candle(240, 440, .95, { cut: 0 }); });
shot([9, 1], fly(W, [380, 470, 1.5], 1.8), function (u, d, t) { return pp() + Z.candle(240, 440, .95, { cut: 1 }) + chip("مليان", 420, 640, ORANGE, at(u, 1.0, .3)); });
// 10 · «طب ليه بترجع بسرعة كده؟» — the dots back, a calendar
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nose() + Z.calendar(130, 140, pop(at(u, 0, .5)), "٣", "بعد") + q(520, 230, at(u, .3, .3)); }, { tr: "fade" });
// 11 · the strip takes the top only; the gland keeps working
shot(11, still(TOP[0], TOP[1] + 100, 1.35), function (u, d, t) { return pp() + cut({ fill: 1, strip: at(u, .2, 1.4), tip: "filament" }) + lab(cp(CX0 + 12, SF - 60), 360, 90, "الطرف بس", ORANGE, at(u, 1.6, .5)); });
shot([11, 1], fly([TOP[0], TOP[1] + 100, 1.35], [GLAND[0] + 60, GLAND[1] - 30, 1.3], 1.8), function (u, d, t) { var gl = .5 + .5 * Math.sin(t * 4); return pp() + cut({ fill: .85, strip: 1 }) + '<circle cx="' + f(GLAND[0]) + '" cy="' + f(GLAND[1]) + '" r="' + f(60 + 8 * gl) + '" fill="' + ORANGE + '" opacity="' + f(.1 + .1 * gl) + '"/>' + lab(GLAND, 120, 560, "شغالة", ORANGE, at(u, 1.2, .5)); });
// 12 · the channel refills, like a glass under a tap
shot(12, still(TOP[0], TOP[1] + 130, 1.35), function (u, d, t) { return pp() + cut({ fill: .55 + .45 * at(u, 0, d), strip: 0 }) + arrow2(TOP[0] + 50, CANAL[1], TOP[1] + 40, at(u, .2, 1)) + chip("تاني", 470, 150, ORANGE, at(u, .4, .3)); });
function arrow2(x, y0, y1, k) { if (k <= 0) return ""; var y = lerp(y0, y1, k); return '<path d="M' + f(x) + ' ' + f(y0) + ' L' + f(x) + ' ' + f(y) + '" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/><path d="M' + f(x - 10) + ' ' + f(y + 12) + ' L' + f(x) + ' ' + f(y - 6) + ' L' + f(x + 10) + ' ' + f(y + 12) + '" fill="' + ORANGE + '"/>'; }
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { var c = (u % 2.2) / 2.2, k = c < .8 ? c / .8 : 1 - (c - .8) / .2; return pp() + Z.tapGlass(360, 330, .95, { k: .1 + .75 * k, loop: 1 }); });
// 13 · the link-in-bio hook: the block blurs, a phone comes up, a finger taps the link
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + cut(), u, { phase: "in" }); });
// 14 · back to the pores; «طب العصر بيعمل إيه؟»
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + cut(), u, { phase: "out" }); });
shot([14, 1], still(TOP[0], TOP[1] + 170, 1.2), function (u, d, t) { return pp() + cut({ squeeze: .12 * at(u, 0, .8) }) + q(520, 160, at(u, .2, .3), 110); });
// 15 · pressure stretches the pore wall, irritates the skin: wider and red
shot(15, still(TOP[0], TOP[1] + 170, 1.2), function (u, d, t) { return pp() + cut({ squeeze: .12 + .88 * at(u, 0, 1.2) }); });
shot([15, 1], fly([TOP[0], TOP[1] + 170, 1.2], [TOP[0] + 30, TOP[1] + 120, 1.6], 1.8), function (u, d, t) { return pp() + cut({ squeeze: 1 }) + lab(cp(CX0 + 34, 180), 380, 400, "جدار بيتمط", BLUE, at(u, .9, .5), 22); });
shot([15, 2], still(TOP[0] + 30, TOP[1] + 120, 1.6), function (u, d, t) { return pp() + cut({ squeeze: 1 }) + lab(cp(CX0 + 34, 180), 380, 400, "جدار بيتمط", BLUE, 1, 22) + lab(cp(CX0 - 110, 240), 200, 470, "التهاب", "#b8433a", at(u, .3, .5), 22); });
// 16 · «طب والرؤوس السودا الحقيقية؟» — a real blackhead
shot(16, still(C_ALL[0], C_ALL[1], C_ALL[2]), function (u, d, t) { return pp() + cut({ tip: "blackhead", flow: 0 }) + q(520, 220, at(u, .2, .3), 110); });
// 17 · clogged pores opened to the air: the oil goes dark from oxidation, not dirt
shot(17, fly(C_ALL, [TOP[0], TOP[1] + 60, 2.0], 1.8), function (u, d, t) { return pp() + cut({ tip: "blackhead" }) + lab(cp(CX0 + 30, SF - 18), 330, 110, "على الهوا", BLUE, at(u, 1.1, .5), 20); });
shot([17, 1], still(TOP[0], TOP[1] + 60, 2.0), function (u, d, t) { var gl = .5 + .5 * Math.sin(t * 3); return pp() + cut({ tip: "blackhead" }) + '<circle cx="' + f(TOP[0]) + '" cy="' + f(TOP[1] - 8) + '" r="' + f(40 + 5 * gl) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(.5 + .4 * gl) + '"/>' + chip("أكسدة", TOP[0] + 100, TOP[1] + 40, ORANGE, at(u, .1, .3), 20); });
shot([17, 2], still(TOP[0], TOP[1] + 60, 2.0), function (u, d, t) { return pp() + cut({ tip: "blackhead" }) + chip("أكسدة", TOP[0] + 100, TOP[1] + 40, ORANGE, 1, 20) + chip("وسخ", TOP[0] - 100, TOP[1] + 40, "#6d6a64", at(u, 0, .3), 20) + cross(TOP[0] - 100, TOP[1] + 40, .7, at(u, .3, .5)); });
// 18 · like a cut apple left out: it browns on its own
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var b = at(u, .4, d - .4); return pp() + Z.appleHalf(170, 420, .88, { brown: 0 }) + Z.appleHalf(470, 420, .88, { brown: b }) + chip("دلوقتي", 170, 150, OLIVE, at(u, 0, .3)) + chip("بعد ساعة", 470, 150, "#8a5a2a", at(u, .3, .3)); });
// 19 · «طب الحل إيه؟»
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(320, 440, 1.05, { mark: 0 }) + q(530, 220, at(u, 0, .25), 110); });
// 20 · turn the bottle: salicylic acid; it dissolves in oil, so it gets inside the pore
shot(20, fly(W, [320, 400, 1.35], 1.8), function (u, d, t) { return pp() + Z.bottle(320, 440, 1.05, { mark: at(u, 1.2, .3) > .5 ? 1 : 0 }); });
shot([20, 1], still(TOP[0], TOP[1] + 150, 1.45), function (u, d, t) { return pp() + cut({ sal: at(u, 0, 1.5) }) + chip("ساليسيليك أسيد", TOP[0] + 60, TOP[1] - 20, ORANGE, at(u, .1, .3), 20); }, { tr: "fade" });
shot([20, 2], still(TOP[0], TOP[1] + 150, 1.45), function (u, d, t) { return pp() + cut({ sal: 1 }) + chip("ساليسيليك أسيد", TOP[0] + 60, TOP[1] - 20, ORANGE, 1, 20) + lab(cp(CX0, 260), 340, 440, "بيدوب الزيت", ORANGE, at(u, .3, .5), 20); });
// 21 · niacinamide: the gland makes less oil
shot(21, fly([TOP[0], TOP[1] + 150, 1.45], [GLAND[0] + 70, GLAND[1] - 10, 1.25], 1.8), function (u, d, t) { return pp() + cut({ nia: at(u, .2, 1.6), fill: 1 - .3 * at(u, .2, 1.6) }) + chip("نياسيناميد", 330, GLAND[1] - 170, "#3f6f9c", at(u, .2, .3), 20) + lab(GLAND, 330, GLAND[1] + 200, "زيت أقل", OLIVE, at(u, 1.4, .5), 20); });
// 22 · the myth: hot water opens pores, cold closes them… no: no muscles
function drops(u) { return Z.drop(TOP[0] - 120, TOP[1] - 70 + 6 * Math.sin(u * 3), 1.1, "#e98a6e", true) + Z.drop(TOP[0] + 120, TOP[1] - 70 + 6 * Math.sin(u * 3 + 1), 1.1, "#8fc0e0", false); }
shot(22, still(TOP[0], TOP[1] + 110, 1.4), function (u, d, t) { return pp() + cut() + drops(u) + chip("بتفتح؟", TOP[0] - 120, TOP[1] - 150, "#b8433a", at(u, .5, .3), 20); }, { tr: "fade" });
shot([22, 1], still(TOP[0], TOP[1] + 110, 1.4), function (u, d, t) { return pp() + cut() + drops(u) + chip("بتفتح؟", TOP[0] - 120, TOP[1] - 150, "#b8433a", 1, 20) + chip("بتقفل؟", TOP[0] + 120, TOP[1] - 150, BLUE, at(u, 0, .3), 20); });
shot([22, 2], still(TOP[0], TOP[1] + 110, 1.4), function (u, d, t) { return pp() + cut({ nomuscle: at(u, .1, .3) > .5 }) + drops(u) + chip("مفيش عضلات", TOP[0], TOP[1] + 250, INK, at(u, .6, .3), 22); });
// 23 · bottom line: normal · squeezing widens · salicylic lightens · not gone forever
var TIPS = [["طبيعية", OLIVE, 1], ["العصر بيوسّع", ORANGE, 0], ["ساليسيليك بيخففها", BLUE, 1], ["مش هتختفي للأبد", INK, 2]];
function tips(i, u0) { var s = ""; for (var k = 0; k <= i; k++) { var y = 470 + k * 74, kk = k === i ? u0 : 9;
  s += chip(TIPS[k][0], 340, y, TIPS[k][1], at(kk, 0, .3), 22) + (TIPS[k][2] === 1 ? check(110, y, .5, at(kk, .2, .5), INK) : TIPS[k][2] === 0 ? cross(110, y, .5, at(kk, .2, .5)) : ""); } return '<rect x="40" y="420" width="560" height="320" rx="14" fill="' + PAPER + '" opacity=".9" stroke="' + INK + '" stroke-width="2"/>' + s; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nose() + tips(0, u); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nose() + tips(1, u); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nose() + tips(2, u); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nose() + tips(3, u); });
// 24 · the oddest: the black comes from melanin, the pigment that colours your skin
var MEL = cp(100, 172);
shot(24, still(C_ALL[0], C_ALL[1], C_ALL[2]), function (u, d, t) { return pp() + cut({ tip: "blackhead", melanin: at(u, .3, 1) }); }, { tr: "fade" });
shot([24, 1], fly(C_ALL, [MEL[0] + 80, MEL[1] + 30, 2.0], 1.8), function (u, d, t) { return pp() + cut({ tip: "blackhead", melanin: 1 }) + lab(MEL, MEL[0] + 40, MEL[1] + 120, "صبغة", ORANGE, at(u, 1.2, .5), 18); });
shot([24, 2], fly([MEL[0] + 80, MEL[1] + 30, 2.0], [TOP[0], TOP[1] + 40, 1.6], 1.8), function (u, d, t) { return pp() + cut({ tip: "blackhead", melanin: 1 }) + lab(cp(CX0 - 20, SF - 14), 340, TOP[1] - 80, "الميلانين", ORANGE, at(u, 1.0, .5), 24); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the strip peeling off the nose, a hand pulling it. line 1: the dots back, three days later. line 2: under the magnifier
  var s = Z.DEFS, x = -64, y = 10, sc = .84;
  if (li === 0) { var k = .1 + .65 * ease(clamp(t / 3)), S = Z.stripOnNose(x, y, sc, { peel: k }); s += Z.noseSide(x, y, sc, { dots: "filament", zone: [440, 330, 760, 540], back: 0 }) + S.svg + PERSON.handTap(S.corner, 2.55, .8, { sleeve: "#d79b8e" }); }
  else if (li === 1) s += Z.noseSide(x, y, sc, { dots: "filament" }) + Z.calendar(120, 130, pop(clamp((t - LN[1].start) / .4)), "٣", "بعد");
  else s += Z.noseSide(x, y, sc, { dots: "filament" }) + Z.poreMacro(250, 250, 165, { black: 2 });
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.stripFlat(90, 110, .22 + .01 * Math.sin(t * 3)); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + '<clipPath id="oa"><rect x="0" y="0" width="296" height="280"/></clipPath><clipPath id="ob"><rect x="304" y="0" width="296" height="280"/></clipPath>' +
    '<g clip-path="url(#oa)">' + Z.skinCut(20, -6, .44, { fill: 1, flow: 1 }) + '</g><g clip-path="url(#ob)">' + Z.skinCut(320, -6, .44, { fill: 1, tip: "blackhead", melanin: 1 }) + '</g>' +
    callout("1", 40, 160, ease(u / .3)) + callout("2", 190, 40, ease(u / .3 - .5)) + callout("3", 490, 40, ease(u / .3 - 1)) + callout("4", 360, 120, ease(u / .3 - 1.5));
};
