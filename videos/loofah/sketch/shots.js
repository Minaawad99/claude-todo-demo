// ── «ليفة الاستحمام» — shots. Drawings in draw.js + scenes-parts.js (LF.*, traced from real photos, ../refs/SOURCES.md).
// Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back.
var Z = LF, RED = "#c3203a", GREEN = "#4f8a3a", TEAL = "#4f8a7a", BROWN = "#7a5233", DARK = "#2a2016", PURP = "#7a3a92";
function pp() { return paper() + KH.DEFS + Z.DEFS; }
var W = [320, 393, 1], SW = still(W[0], W[1], W[2]);
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 150, ORANGE, 800), clamp(k == null ? 1 : k)); }
function bang(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<circle r="34" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/>' + T("!", 0, 16, 46, "#fff", 900)); }
function ring(cx, cy, r, inner, k, id) { k = k == null ? 1 : k; if (k <= 0) return "";
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(pop(k)) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#000" opacity=".12"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 3) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'); }
function pin(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', s); }
function wall() { return Z.tiles(-64, -64, 704, 850); }
function squeezed(u) { return Z.pouf(320, 330, 2, { rope: "side", dirty: 0 }) + u; }
// the germs in the patient's skin and in his loofah, side by side: the same chains
function same(k) { var c = function (x, y) { return Z.chain(x - 105, y - 36, 2.3, 12, 6, 3) + Z.chain(x - 70, y + 50, 2.1, -14, 5, 8); };
  return Z.lens(320, 205, 180, G('translate(-60 -480) scale(1.7)', Z.arm({ red: 1, pim: 1 })) + c(320, 205), false) +
    G("", Z.lens(320, 590, 180, G('translate(120 380) scale(.62)', Z.mesh({ wet: 1 })) + c(320, 590), false) + chip("=", 320, 398, DARK, k, 40), clamp(k * 3)); }
function hook19(u) { return Z.windowOpen(60, 60, 220, 270) + Z.breeze(250, 330, 120, 4) + Z.hook(460, 220, 1.2) + Z.pouf(460, 410, 1.2, { sway: 5 }); }
function soak(k) { return Z.basin(290, 560, 1.15) + Z.clock(160, 180, 84, k, ""); }

shot(4, SW, function (u, d, t) { return pp() + Z.pouf(320, 380, 2.1, { rope: "side" }) + q(520, 700, at(u, .2, .3)); }, { tr: "in" });
shot(5, SW, function (u, d, t) { return pp() + Z.pouf(320, 380, 2.1, { rope: "side" }) + label(250, 300, 200, 80, "خيوط ملفوفة", PURP, at(u, .4, .5), 24); });
shot([5, 1], fly([320, 393, 1.25], W, 1.6), function (u, d, t) { return pp() + Z.mesh({}) + chip("فتحات", 320, 120, DARK, at(u, .3, .3), 28); }, { tr: "fade" });
shot(6, SW, function (u, d, t) { return pp() + wall() + Z.wash({ t: t, x: 320, y: 900, s: 3.3 }).svg; }, { tr: "fade" });
shot([6, 1], SW, function (u, d, t) { return pp() + Z.mesh({ flakes: at(u, 0, 1.2) }) + chip("خلايا جلد ميّتة", 320, 110, BROWN, at(u, .5, .3), 28); }, { tr: "fade" });
shot(7, SW, function (u, d, t) { return pp() + Z.buffet({ k: at(u, 0, .8) }); }, { tr: "fade" });
shot([7, 1], SW, function (u, d, t) { return pp() + Z.buffet({ k: 1, eat: at(u, 0, d) }) + chip("بوفيه مفتوح", 320, 90, OR(), at(u, .1, .3), 30); });
function OR() { return "#bd552f"; }
shot(8, SW, function (u, d, t) { return pp() + Z.hangWet({ on: 1, shower: 1 }) + q(330, 640, at(u, .1, .3), 190); }, { tr: "fade" });
shot(9, fly(W, [230, 410, 1.5], 1.8), function (u, d, t) { return pp() + Z.hangWet({ dirty: .3 }) + chip("رطوبة", 130, 300, "#3f7ba8", at(u, .3, .3), 20) + chip("دفا", 330, 300, OR(), at(u, .7, .3), 20); });
shot([9, 1], SW, function (u, d, t) { return pp() + Z.mesh({ flakes: .5, wet: at(u, 0, .8), bac: .1 }) + chip("لسه مبلولة من جوه", 320, 110, "#3f7ba8", at(u, .3, .3)); }, { tr: "fade" });
shot([9, 2], SW, function (u, d, t) { return pp() + Z.mesh({ flakes: .5, wet: 1, bac: .1 + .9 * at(u, 0, 1.6) }); });
function cliff() { return Z.mesh({ flakes: .5, wet: 1, bac: 1 }); }
shot(10, SW, function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "in" }); });
shot(11, SW, function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "out" }); });
shot([11, 1], SW, function (u, d, t) { return pp() + Z.petri(320, 400, 1.35, { grow: .12 }) + label(320, 370, 480, 130, "بكتيريا", GREEN, at(u, .5, .5), 26); }, { tr: "fade" });
shot([11, 2], SW, function (u, d, t) { return pp() + Z.petri(320, 400, 1.35, { grow: .12 }) + chip("ليف معقّم", 320, 660, "#3f7ba8", at(u, .1, .3), 26); });
shot([11, 3], fly(W, [320, 390, 1.35], 1.8), function (u, d, t) { return pp() + Z.petri(320, 400, 1.35, { grow: .12 + .7 * at(u, 0, 1.6) }); });
shot(12, SW, function (u, d, t) { return pp() + Z.skin({}) + q(500, 180, at(u, .1, .3)); }, { tr: "fade" });
shot(13, SW, function (u, d, t) { var x = 230 + 70 * Math.sin(u * 5); return pp() + Z.arm({ scr: at(u, .3, 1.6) }) + Z.pouf(x, 330, .9, { rope: false }) + Z.foam(x, 410, 22, 110, 3); }, { tr: "fade" });
shot([13, 1], fly(W, [250, 300, 1.45], 1.8), function (u, d, t) { return pp() + Z.skin({ scratch: 1, bac: .45 * at(u, .4, 1.4) }) + chip("باب مفتوح", 260, 165, RED, at(u, .5, .3), 22); }, { tr: "fade" });
shot(14, SW, function (u, d, t) { return u < .85 ? pp() + Z.arm({ pim: at(u, 0, .6) }) : pp() + Z.skin({ pus: at(u, .85, .5) }) + label(452, 290, 250, 130, "صديد", OR(), at(u, 1, .4), 28); }, { tr: "fade" });
shot(15, SW, function (u, d, t) { return pp() + Z.skin({ scratch: .6, bac: at(u, 0, 1), cell: .15 }); }, { tr: "fade" });
shot([15, 1], SW, function (u, d, t) { return pp() + Z.skin({ scratch: .6, bac: 1, cell: .15 + .85 * at(u, 0, 1.4) }); });
shot([15, 2], SW, function (u, d, t) { return pp() + Z.skin({ scratch: .6, bac: 1, cell: 1 }) + chip("التهاب خلوي", 320, 130, RED, at(u, .4, .3), 32); });
shot(16, fly(W, [320, 560, 1.5], 1.8), function (u, d, t) { return pp() + Z.skin({ scratch: .6, bac: 1, cell: 1 }); });
shot([16, 1], SW, function (u, d, t) { return pp() + Z.vessel({ bac: at(u, .2, 1) }) + chip("جوه الدم", 320, 110, RED, at(u, .3, .3), 28); }, { tr: "fade" });
shot([16, 2], SW, function (u, d, t) { return pp() + Z.siren(320, 380, 1.9) + chip("طوارئ: على المستشفى", 320, 650, RED, at(u, .1, .3), 28); }, { tr: "fade" });
shot(17, SW, function (u, d, t) { return pp() + Z.shield(320, 370, 2.1) + chip("نادر", 320, 680, GREEN, at(u, .05, .3), 32); }, { tr: "fade" });
shot([17, 1], SW, function (u, d, t) { return pp() + pin(180, 330, at(u, 0, .4), Z.glucometer(180, 330, 1.5)) + chip("سكر", 180, 560, OR(), at(u, .4, .3), 28) + pin(460, 330, at(u, .9, .4), Z.shield(460, 330, 1.25)) + G("", '<path d="M452 200 l-26 70 l34 26 l-30 60 l22 70" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linejoin="round"/>', at(u, 1.2, .4)) + chip("مناعة ضعيفة", 460, 560, RED, at(u, 1.3, .3), 26); }, { tr: "fade" });
shot(18, SW, function (u, d, t) { return pp() + Z.pouf(320, 370, 1.9, { rope: "side" }) + Z.foam(320, 420, 46, 220, 9) + check(500, 620, 1.3, at(u, 1.2, .5), GREEN); }, { tr: "fade" });
shot([18, 1], SW, function (u, d, t) { return pp() + Z.pouf(320, 370, 1.9, { rope: "side", dirty: 1 }) + Z.foam(320, 420, 46, 220, 9) + cross(320, 380, 2.6, at(u, .05, .4)) + chip("تعقيم", 190, 680, "#3f7ba8", at(u, .7, .3), 28) + chip("تنشيف", 450, 680, GREEN, at(u, 1.1, .3), 28); });
shot(19, SW, function (u, d, t) { return pp() + Z.pouf(320, 360, 1.7, { rope: "side" }); }, { tr: "fade" });
shot([19, 1], SW, function (u, d, t) { var k = .5 + .5 * Math.sin(u * 5), s = "", i; for (i = 0; i < 9; i++) { var p = (t * .9 + i / 9) % 1; s += Z.drop(210 + i * 27, 500 + p * p * 250, 8 + i % 3 * 3); } return pp() + G('translate(320 360) scale(' + f(1 - .2 * k) + ' ' + f(1 + .05 * k) + ') translate(-320 -360)', Z.pouf(320, 360, 1.7, { rope: false })) + s + arrowIn(90, 360, 1, k) + arrowIn(550, 360, -1, k); });
function arrowIn(x, y, dir, k) { var o = 16 * k * dir; return '<path transform="translate(' + f(x + o) + ' ' + y + ') scale(' + dir + ' 1)" d="M-50 -16 L4 -16 L4 -38 L46 0 L4 38 L4 16 L-50 16 Z" fill="' + OR() + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>'; }
shot([19, 2], SW, function (u, d, t) { return pp() + hook19(u) + chip("برّه الدش", 320, 690, GREEN, at(u, .4, .3), 30); }, { tr: "fade" });
shot(20, SW, function (u, d, t) { return pp() + Z.calendar(320, 370, 2, [7, 14, 21, 28], "مرة في الأسبوع"); }, { tr: "fade" });
shot([20, 1], SW, function (u, d, t) { return pp() + soak(at(u, 0, d)) + chip("5 دقايق", 400, 185, OR(), at(u, .3, .3), 34); }, { tr: "fade" });
shot([20, 2], SW, function (u, d, t) { return pp() + soak(1) + Z.bleach(510, 250, 1.1, -30) + label(500, 260, 370, 90, "شوية كلور", "#3f7ba8", at(u, .1, .4), 26) + chip("متخلطوش بأي منظّف", 330, 745, RED, at(u, .5, .3), 26); });
shot([20, 3], SW, function (u, d, t) { return pp() + wall() + Z.shower(430, 90, 1, { on: 1 }) + Z.pouf(320, 500, 1.4, { rope: false }) + chip("اشطفها كويس", 150, 180, "#3f7ba8", at(u, .1, .3), 28); }, { tr: "fade" });
function swap(k1, k2, u) { return pin(170, 330, 1, Z.luffa(170, 330, 1.9)) + Z.pouf(462, 350, 1.15, { rope: "side" }) + chip("3 – 4 أسابيع", 170, 660, OR(), k1, 28) + chip("شهرين", 470, 660, PURP, k2, 28); }
shot(21, SW, function (u, d, t) { return pp() + swap(0, 0, u); }, { tr: "fade" });
shot([21, 1], SW, function (u, d, t) { return pp() + swap(at(u, .3, .3), 0, u) + label(170, 230, 290, 80, "طبيعي", OLIVE, at(u, 0, .4), 26); });
shot([21, 2], SW, function (u, d, t) { return pp() + swap(1, at(u, .3, .3), u) + label(170, 230, 290, 80, "طبيعي", OLIVE, 1, 26) + label(470, 250, 490, 110, "بلاستيك", PURP, at(u, 0, .4), 26); });
shot(22, SW, function (u, d, t) { return pp() + PERSON.front({ x: 320, y: 1090, s: 4.3, outfit: HE, breath: .5, face: { eyes: 1, brows: "worried", mouth: "flat", look: [.7, .2] } }).svg + Z.pouf(520, 330, .85, { rope: false }) + cross(520, 330, 1.5, at(u, .5, .4)); }, { tr: "fade" });
shot([22, 1], SW, function (u, d, t) { return pp() + Z.arm({ scr: .4 }) + Z.razor(300, 180, 1.3, 35) + cross(480, 200, 1.4, at(u, .9, .4)); }, { tr: "fade" });
function garden(c) { return Z.vine() + Z.leaf(130, 250, 1.1, -20) + Z.leaf(520, 210, 1, 24) + Z.gourd(250, 430, 2, c); }
shot(23, SW, function (u, d, t) { return pp() + garden(.5 * at(u, 1, 1.2)) + label(250, 470, 470, 640, "الليف جوه الثمرة", OLIVE, at(u, 2, .4), 26); }, { tr: "fade" });
shot([23, 1], SW, function (u, d, t) { return pp() + garden(.5) + pin(490, 420, at(u, 0, .4), Z.cucumber(490, 420, 1.5)) + chip("خيار", 490, 660, GREEN, at(u, .4, .3), 30); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) { window.__t = t; var L = window.TIMING.lines[li], u = t - L.start, s = KH.DEFS + Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) s += G('translate(-6 -20) scale(.96)', Z.hangWet({ dirty: 0 }));
  else if (li === 1) s += G('translate(-6 -40) scale(.96)', u < 2.55 ? Z.skin({ scratch: 1, bac: ease(u / 2), cell: .5 * ease(u / 2.4) }) : Z.vessel({ bac: ease((u - 2.55) / .8) }));
  else s += G('translate(0 0) scale(.84)', G('translate(42 0)', same(clamp((u - 2.5) / .4)))) + chip("جلد المريض", 480, 60, RED, 1, 22) + chip("ليفته", 500, 620, PURP, clamp((u - 2.5) / .4), 24);
  return s + '</g>'; };
SCENE.bumper = function (u, t) { window.__t = t; return KH.DEFS + Z.DEFS + Z.pouf(150, 110, .75, { rope: "up", sway: 4 }); };
SCENE.outro = function (svg, u, t) { window.__t = t; var box = function (id, x, s) { return '<clipPath id="' + id + '"><rect x="' + x + '" y="20" width="170" height="240" rx="12"/></clipPath><g clip-path="url(#' + id + ')">' + s + '</g><rect x="' + x + '" y="20" width="170" height="240" rx="12" fill="none" stroke="' + INK + '" stroke-width="2.4"/>'; };
  return KH.DEFS + Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.pouf(100, 150, .75, { rope: "up", sway: 3 }) + box("o1", 215, G('translate(170 0) scale(.4)', Z.skin({ scratch: 1, bac: 1, cell: .5 }))) + box("o2", 405, G('translate(370 0) scale(.4)', Z.vessel({ bac: 1 }))) +
    callout("1", 30, 60, ease(u / .3)) + callout("2", 300, 160, ease(u / .3 - .5)) + callout("3", 330, 95, ease(u / .3 - 1)) + callout("4", 490, 140, ease(u / .3 - 1.5)); };
