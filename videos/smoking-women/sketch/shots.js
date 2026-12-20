// ── «السيجارة بتعمل إيه في جسم الست؟» — shots. Drawings in draw.js + draw2.js (SW.*, traced from real pictures, ../refs/SOURCES.md),
// on the shared helpers of KH (videos/keratin-hair/sketch/draw*.js). The locked «البروتين» look (videos/_templates/DRAWING.md).
// Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back. Life: smoke curls,
// the heart beats, the lungs breathe, blood runs, she breathes and blinks.
var Z = KH, S = SW, RED = "#c3203a", GREEN = "#4f8a3a", PINKL = "#b25a5f", BROWN = "#7a5233", GAS = "#6d6a64", GOLD = "#c9a24a", DARK = "#2a2016", VIO = "#7a3e72";
function pp() { return paper() + Z.DEFS + S.DEFS; }
var W = [320, 393, 1];
var WOM = { base: "womanCasual", colors: { shirt: "#24303d", shirtD: "#141c26", hair: "#2a1a12", hairL: "#6a4430", lip: "#b14a55" } };
var FRIEND = { base: "woman", colors: { shirt: "#c98a7e", shirtD: "#a86c62", hair: "#4a2c1a", hairL: "#8a5a3a" } };
var DOC = { base: "doctor", hair: "long", fem: true, colors: { hair: "#3a2416", hairL: "#7a5238" } };
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 26; var w = txt.length * sz * .6 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<g data-flat="1"><rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .38, sz, "#fff", 800) + '</g>'); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 150, ORANGE, 800), clamp(k == null ? 1 : k)); }
function ring(cx, cy, r, inner, k, col) { k = k == null ? 1 : k; if (k <= 0) return ""; var id = "rg" + (++CLIPN);
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(pop(k)) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#000" opacity=".12"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + PAPER + '" stroke="' + (col || INK) + '" stroke-width="4"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 3) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'); }
function woman(cx, cy, s, face, arms, head, of) { return PERSON.front({ x: cx, y: cy + 166 * s, s: s, outfit: of || WOM, face: face, arms: arms, head: head || {}, breath: .5 + .5 * Math.sin((window.__t || 0) * 1.6) }); }
function grow(k, cx, cy, inner) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', inner); }

// the drawings of the review sheet, as functions (same places, so the sheet and the video match)
function lightUp(lit) { return S.cigarette(-60, 300, 2.1, 0, { L: 230, w: 22, ash: lit > .8 ? 4 : 0, lit: lit > .3, puff: 1 }) + S.lighter(456 - 18 * 1.5, 340 + 202 * 1.5, 1.5, 0, { flame: lit > .05 }) + (lit > .3 ? S.smokeUp([[430, 290]], 280, { n: 6, op: .6 * clamp((lit - .3) / .5) }) : ""); }
function brainV(o) { return S.brain(320, 360, .95, o || { glow: 1, nic: 1 }); }
function staircase(face) { return S.stairs(-20, 770, 1.05, 8) + woman(320, 230, 3.2, face || { eyes: .7, mouth: "open", brows: "worried" }, [{ to: [300, 420], bend: 1, hand: "flat" }, { to: [470, 560], bend: -1, hand: "relaxed" }], { tilt: 4 }).svg; }
function teeth(cx, cy) { return S.lipsClose(cx, cy + 10, .5, { damage: .3 }) + '<rect x="' + (cx - 40) + '" y="' + (cy + 8) + '" width="80" height="12" fill="#e8d9a0" stroke="#2a2016" stroke-width="1.4" rx="3"/>' + [-30, -14, 2, 18].map(function (x) { return '<path d="M' + (cx + x + 8) + ' ' + (cy + 8) + ' v12" stroke="#b5a060" stroke-width="1.4"/>'; }).join(''); }
function cigGrid(n) { var o = ""; for (var i = 0; i < n; i++) { var x = 372 + (i % 5) * 50, y = 110 + Math.floor(i / 5) * 28; o += '<g data-flat="1"><rect x="' + x + '" y="' + y + '" width="44" height="12" rx="2" fill="url(#swPaper)" stroke="#2a2016" stroke-width="1.2"/><rect x="' + x + '" y="' + y + '" width="13" height="12" rx="2" fill="url(#swCork)" stroke="#2a2016" stroke-width="1.2"/></g>'; } return o; }
function four(k) { k = k == null ? [1, 1, 1, 1] : k; return ring(170, 200, 140, S.heart(170, 200, .4, {}), k[0]) + ring(470, 200, 140, S.skinBlock(360, 100, .62, {}), k[1]) + ring(170, 540, 140, S.uterus(170, 560, .55, {}), k[2]) + ring(470, 540, 140, S.femur(460, 560, .75, {}), k[3]); }

// 4 · «طب إيه اللي بيحصل في جسمك أول ما تولّعيها؟»
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { var lit = at(u, .6, .5); return pp() + lightUp(lit) + q(500, 680, at(u, .2, .3)); }, { tr: "fade" });
shot([4, 1], fly(W, [400, 300, 1.7], 1.8), function (u, d, t) { return pp() + lightUp(1) + label(432, 300, 520, 110, "الجمرة", ORANGE, at(u, .9, .5), 26) + label(60, 300, 120, 160, "الفلتر", BROWN, at(u, 1.2, .5), 24); });
// 5 · in 10 seconds nicotine reaches the brain, dopamine… relief
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + brainV({ glow: 0, nic: at(u, .2, 1.2) }) + chip(Math.round(10 * at(u, .1, 1)) + " ثواني", 140, 90, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + brainV({ glow: 0, nic: 1 }) + chip("10 ثواني", 140, 90, ORANGE) + label(390, 560, 520, 660, "النيكوتين", GAS, at(u, .1, .5), 24); });
shot([5, 2], fly(W, [330, 330, 1.6], 1.8), function (u, d, t) { return pp() + brainV({ glow: at(u, .3, 1.2), nic: 1 }) + label(320, 360, 500, 160, "الدوبامين", GOLD, at(u, 1.0, .5), 26); });
shot([5, 3], fly([330, 330, 1.6], W, 1.8), function (u, d, t) { return pp() + brainV({ glow: 1, nic: 1 }) + ring(500, 640, 110, woman(500, 600, 1.9, { eyes: .15, mouth: "smile", brows: "neutral" }, null, { tilt: 6 }).svg, at(u, .6, .4), "#c9a24a") + chip("راحة", 330, 720, BLUE, at(u, 1.0, .3)); });
// 6 · at the same moment the arteries narrow and the heart races
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.artery(320, 330, 1.05, { narrow: 0 }) + chip("نفس اللحظة", 320, 110, DARK, at(u, .1, .3)); }, { tr: "fade" });
shot([6, 1], fly(W, [320, 330, 1.4], 1.8), function (u, d, t) { return pp() + S.artery(320, 330, 1.05, { narrow: .85 * at(u, .2, 1.6) }) + label(320, 290, 470, 160, "الشريان بيضيق", RED, at(u, 1.2, .5), 24); });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.artery(320, 200, .8, { narrow: .85 }) + S.heart(320, 540, .55, { fast: 1 }) + chip("دقات أسرع", 140, 720, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
// 7 · carbon monoxide grabs the blood 200 times harder than oxygen
function coSmoke(n) { var t = window.__t || 0, o = S.smokeUp([[320, 760], [200, 780], [440, 780]], 640, { n: 7, op: .5 }); for (var i = 0; i < n; i++) { var x = 120 + hash(i) * 400, y = 680 - ((t * 40 + hash(i + 9) * 600) % 600); o += S.co(x, y, 1.4, t * 30 + i * 50); } return o; }
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + coSmoke(Math.round(8 * at(u, .2, 1.2))) + chip("غاز", 320, 90, GAS, at(u, .1, .3)); }, { tr: "fade" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + coSmoke(8) + grow(at(u, .1, .4), 320, 360, S.co(320, 360, 5)) + chip("أول أكسيد الكربون CO", 320, 520, DARK, at(u, .3, .3)); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.rbc(320, 330, 1.7, { co: Math.round(6 * at(u, .1, 1.6)), o2: 3 }) + S.o2(470, 640, 2.4) + label(250, 300, 120, 160, "كرة دم حمرا", RED, at(u, .2, .5), 24) + chip("أكسجين O₂", 470, 710, RED, at(u, .4, .3)); }, { tr: "fade" });
shot([7, 3], fly(W, [320, 360, 1.3], 1.8), function (u, d, t) { return pp() + S.rbc(320, 330, 1.7, { co: 6, o2: 3 }) + S.o2(470, 640, 2.4) + chip("× " + Math.round(200 * at(u, .1, 1.2)), 320, 120, ORANGE, at(u, .1, .3), 34); });
// 8 · like someone took your seat on the bus… and oxygen is left standing
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.busSeat(260, 640, 1.05, {}); }, { tr: "fade" });
shot([8, 1], fly(W, [300, 480, 1.5], 1.8), function (u, d, t) { return pp() + S.busSeat(260, 640, 1.05, {}) + label(300, 560, 160, 420, "أول أكسيد الكربون قاعد", DARK, at(u, 1.0, .5), 22); });
shot([8, 2], fly([300, 480, 1.5], [500, 420, 1.5], 1.8), function (u, d, t) { return pp() + S.busSeat(260, 640, 1.05, {}) + chip("الأكسجين واقف", 520, 230, RED, at(u, 1.0, .3)); });
// 9 · out of breath on the stairs, dull skin, breath and teeth change
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + staircase() + chip("نَفَس قصير", 520, 120, BLUE, at(u, .3, .3)); }, { tr: "fade" });
shot([9, 1], fly(W, [320, 260, 1.8], 1.8), function (u, d, t) { return pp() + staircase({ eyes: .6, mouth: "open", brows: "worried" }) + chip("بشرة باهتة", 470, 140, GAS, at(u, 1.0, .3), 20); });
shot([9, 2], fly([320, 260, 1.8], W, 1.8), function (u, d, t) { return pp() + staircase() + ring(110, 120, 80, teeth(110, 120), at(u, .6, .4), BROWN) + chip("سنان صفرا", 110, 225, BROWN, at(u, .9, .3), 22); });
// 10 · link in bio (blur, the phone in a hand, the tap)
function cliff() { return S.lungs(320, 380, .95, { short: 1 }); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "in" }); }, { tr: "fade" });
// 11 · back to the cigarette: and in the long run?
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "out" }); });
shot([11, 1], fly([320, 300, 1.4], W, 1.8), function (u, d, t) { return pp() + S.hookScene({}).svg + chip("بعد سنين", 470, 110, DARK, at(u, .6, .3)) + q(540, 720, at(u, .9, .3), 120); }, { tr: "fade" });
// 12 · smoke breaks the collagen that holds the skin tight: early wrinkles, round the mouth
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.skinBlock(120, 200, 1.0, { damage: at(u, .3, 1.6) }) + label(240, 320, 230, 140, "الكولاجين", VIO, at(u, .2, .5), 24); }, { tr: "fade" });
shot([12, 1], fly(W, [300, 330, 1.5], 1.8), function (u, d, t) { return pp() + S.skinBlock(120, 200, 1.0, { damage: 1 }) + label(240, 320, 230, 180, "كولاجين مكسّر", VIO, 1, 24); });
shot([12, 2], fly([300, 330, 1.5], W, 1.8), function (u, d, t) { return pp() + S.skinBlock(120, 200, 1.0, { damage: 1 }) + label(300, 202, 520, 120, "تجعيدة", PINKL, at(u, 1.0, .5), 24); });
shot([12, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ring(320, 390, 230, S.lipsClose(320, 390, .95, { damage: at(u, .1, 1.2) }), 1, PINKL) + chip("حوالين البُق", 320, 700, PINKL, at(u, .5, .3)); }, { tr: "fade" });
// 13 · it harms the eggs: pregnancy harder, menopause 1–2 years early
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.uterus(320, 360, 1.0, { damage: 0 }) + label(530, 360, 520, 600, "البويضات", VIO, at(u, .2, .5), 24); }, { tr: "fade" });
shot([13, 1], fly(W, [480, 360, 1.7], 1.8), function (u, d, t) { return pp() + S.uterus(320, 360, 1.0, { damage: at(u, .8, 1.2) }) + label(530, 360, 520, 600, "بويضات أقل", VIO, at(u, 1.2, .5), 24); });
shot([13, 2], fly([480, 360, 1.7], W, 1.8), function (u, d, t) { return pp() + S.uterus(320, 360, 1.0, { damage: 1 }) + label(315, 260, 140, 620, "الرحم", PINKL, at(u, .9, .5), 24) + chip("الحمل أصعب", 320, 110, ORANGE, at(u, 1.2, .3)); });
shot([13, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.uterus(320, 360, 1.0, { damage: 1 }) + S.calendar(500, 140, .45, {}) + chip("سنة لسنتين بدري", 320, 720, RED, at(u, .2, .3)); });
// 14 · it drains the bones: brittle after menopause
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.femur(320, 360, 1.25, {}) + chip("العضم", 320, 720, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.femur(150, 360, 1.0, {}) + grow(at(u, .1, .4), 430, 360, S.femur(430, 360, 1.0, { porous: 1 })) + chip("عضم سليم", 200, 720, OLIVE, 1) + chip("عضم هش", 470, 720, RED, at(u, .4, .3)); }, { tr: "fade" });
shot([14, 2], fly(W, [440, 260, 1.8], 1.8), function (u, d, t) { return pp() + S.femur(150, 360, 1.0, {}) + S.femur(430, 360, 1.0, { porous: 1, crack: at(u, .9, .5) > .5 ? 1 : 0 }) + label(450, 230, 560, 100, "شرخ", RED, at(u, 1.2, .5), 24); });
// 15 · lung cancer ×25, cervical cancer ×2
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.lungs(320, 330, 1.05, {}) + chip("والأخطر", 320, 720, RED, at(u, .1, .3)); }, { tr: "fade" });
shot([15, 1], fly(W, [270, 380, 1.6], 1.8), function (u, d, t) { var k = at(u, .3, 1.2); return pp() + S.lungs(320, 330, 1.05, { tumor: k, dark: .4 * k }) + label(242, 398, 100, 160, "ورم", RED, at(u, 1.0, .5), 26) + chip("× " + Math.round(25 * at(u, 1.0, 1)), 170, 470, RED, at(u, 1.0, .3), 32); });
shot([15, 2], fly([270, 380, 1.6], W, 1.8), function (u, d, t) { return pp() + S.lungs(320, 330, 1.05, { tumor: 1, dark: .4 }) + chip("× 25", 150, 640, RED, 1, 32) + ring(500, 640, 110, S.uterus(500, 580, .55, {}), at(u, .5, .4), VIO) + chip("عنق الرحم × 2", 500, 758, VIO, at(u, .9, .3), 22); });
// 16 · on the pill and past 35, cigarettes raise the risk of clots sharply
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.pills(320, 360, 1.6, {}) + chip("حبوب منع الحمل", 320, 640, BLUE, at(u, .3, .3)); }, { tr: "fade" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.pills(320, 360, 1.6, {}) + chip("+ 35 سنة", 320, 640, ORANGE, at(u, .1, .3), 32); });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.pills(200, 200, 1.1, {}) + S.cigarette(120, 520, 1.0, -8, { L: 300 }) + T("+", 470, 260, 90, RED, 900); }, { tr: "fade" });
shot([16, 3], fly(W, [320, 520, 1.4], 1.8), function (u, d, t) { return pp() + S.pills(200, 200, 1.1, {}) + S.clot(320, 520, .95, { grow: at(u, .2, 1.4) }) + label(320, 520, 480, 380, "جلطة", RED, at(u, 1.1, .5), 26); });
// 17 · many women think slim cigarettes are lighter. No. Same poisons, in a chic shape
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + grow(at(u, .1, .4), 330, 330, S.slimVsRegular(330, 330, 1.18)); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.slimVsRegular(330, 330, 1.18) + chip("أخف؟", 320, 560, OLIVE, at(u, .1, .3), 32); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.slimVsRegular(330, 330, 1.18) + cross(320, 560, 1.8, at(u, .05, .4)); });
shot([17, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.slimVsRegular(330, 330, 1.18) + '<text x="320" y="200" text-anchor="middle" style="font:900 70px \'Noto Sans Arabic\';fill:#c3203a">=</text>' +
  chip("نيكوتين", 150, 520, GAS, at(u, .1, .3)) + chip("قطران", 320, 590, "#3a2e2a", at(u, .3, .3)) + chip("أول أكسيد الكربون", 470, 520, DARK, at(u, .5, .3), 22); });
// 18 · shisha is gentler? No. One hour can give you the smoke of 100 cigarettes
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.hookah(320, 400, 1.15, {}) + chip("أرحم؟", 520, 140, OLIVE, at(u, .4, .3), 30); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.hookah(320, 400, 1.15, {}) + cross(520, 140, 1.3, at(u, .05, .4)); });
shot([18, 2], fly(W, [320, 180, 1.9], 1.8), function (u, d, t) { return pp() + S.hookah(320, 400, 1.15, {}) + chip("ساعة", 450, 120, ORANGE, at(u, 1.0, .3)); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.round(100 * at(u, .1, 2.0)); return pp() + S.hookah(190, 400, 1.15, {}) + cigGrid(n) + chip("= " + n + " سيجارة", 480, 740, RED, at(u, .1, .3)) + chip("ساعة", 190, 740, ORANGE, 1); }, { tr: "fade" });
// 19 · it calms your nerves? No. It calms the stress nicotine itself caused when it dropped in your blood
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.hookScene({}).svg + chip("بتهدّي أعصابك؟", 320, 100, OLIVE, at(u, .3, .3)); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.hookScene({}).svg + cross(320, 120, 1.6, at(u, .05, .4)); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sweep(40, 150, 560, 400, at(u, .1, 2.0), "r", S.nicChart(60, 200, 1.0, {})) + chip("التوتر", 460, 620, RED, at(u, .6, .3)); }, { tr: "fade" });
shot([19, 3], fly(W, [330, 330, 1.4], 1.8), function (u, d, t) { return pp() + S.nicChart(60, 200, 1.0, {}) + chip("التوتر", 460, 620, RED, 1) + chip("النيكوتين في الدم", 170, 620, BLUE, at(u, .9, .3)); });
shot([19, 4], fly([330, 330, 1.4], W, 1.8), function (u, d, t) { return pp() + S.nicChart(60, 200, 1.0, {}) + chip("التوتر", 460, 620, RED, 1) + chip("النيكوتين في الدم", 170, 620, BLUE, 1) + chip("لما ينزل… تتوتري", 320, 120, DARK, at(u, .9, .3)); });
// 20 · «طب إزاي تبطّلي؟»
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.pack(320, 600, 1.4, { n: 12, open: 1 }) + q(500, 260, at(u, .2, .3), 200); }, { tr: "fade" });
// 21 · pick a day, and tell someone close to cheer you on
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.calendar(320, 400, 1.2, {}) + chip("يوم البطلان", 320, 720, RED, at(u, .4, .3)); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { var w = (window.__t || 0) * 2.2;
  return pp() + woman(210, 220, 2.6, { eyes: .9, mouth: "smile", brows: "neutral", look: [.4, 0] }, null, { turn: .3 }).svg + woman(440, 230, 2.5, { eyes: 1, mouth: "open", brows: "raised", look: [-.4, 0] }, [{ rel: [10, 150], hand: "relaxed" }, { rel: [-10 + 4 * Math.sin(w), 150], hand: "relaxed" }], { turn: -.3 }, FRIEND).svg + chip("يشجعك", 320, 90, GREEN, at(u, .5, .3)); }, { tr: "fade" });
// 22 · know when you light up: after food, with tea, when upset… and put something else in its place
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(320, 230, 3.4, { eyes: .9, mouth: "neutral", brows: "raised", look: [.5, -.6] }, null, { tilt: -5 }).svg + q(520, 180, at(u, .3, .3), 120); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ring(160, 300, 140, S.plate(160, 320, .85), at(u, .05, .4)) + ring(480, 300, 140, S.teaGlass(480, 380, .85), at(u, .5, .4)) + chip("بعد الأكل", 160, 470, ORANGE, at(u, .3, .3)) + chip("مع الشاي", 480, 470, BROWN, at(u, .8, .3)); }, { tr: "fade" });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + ring(320, 360, 220, woman(320, 380, 3.4, { eyes: .8, brows: "angry", mouth: "frown" }, null, { tilt: -6 }).svg, 1) + chip("متضايقة", 320, 650, RED, at(u, .2, .3)); }, { tr: "fade" });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.cigarette(40, 260, .9, 0, { L: 300, lit: false }) + cross(190, 260, 1.4, at(u, .1, .4)) + arrow(320, 330, 320, 430, ORANGE, 5, at(u, .4, .4)) + grow(at(u, .6, .4), 200, 640, S.waterGlass(200, 690, 1.0)) + grow(at(u, .8, .4), 450, 600, S.gum(450, 600, .9)); }, { tr: "fade" });
// 23 · the craving comes like a wave and passes in a few minutes; drink water, walk, wait
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sweep(40, 60, 560, 420, at(u, .1, 2.0), "r", S.wave(60, 120, 1.0, {})) + chip("الموجة", 320, 520, BLUE, at(u, .3, .3)); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.wave(60, 120, 1.0, {}) + chip("كام دقيقة… وتعدّي", 320, 520, BLUE, at(u, .1, .3)); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { var ph = (window.__t || 0) * 4;
  var o = Object.assign({ x: 430, s: 2.3, dir: 1, lean: 3, outfit: WOM, breath: .5, face: { eyes: 1, brows: "neutral", mouth: "smile" } }, PERSON.walkPose(ph, 1)); o.y = PERSON.sideHipY(o, 740);
  return pp() + S.waterGlass(170, 720, 1.1) + PERSON.side(o).svg + '<path d="M40 742 H620" stroke="' + INK + '" stroke-width="2.4"/>' + chip("اشربي مية", 170, 200, BLUE, at(u, .1, .3)) + chip("اتمشي", 430, 120, GREEN, at(u, .5, .3)) + chip("واستني", 320, 300, DARK, at(u, 1.0, .3)); }, { tr: "fade" });
// 24 · nicotine patches or gum, with a doctor, raise your chance of staying quit
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.patchArm(320, 280, .95) + grow(at(u, .5, .4), 320, 580, S.gum(320, 580, 1.2)); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + woman(320, 240, 2.8, { eyes: 1, mouth: "smile", brows: "neutral" }, [{ rel: [10, 150], hand: "relaxed" }, { rel: [-10, 150], hand: "relaxed" }], {}, DOC).svg + chip("مع دكتور", 320, 90, BLUE, at(u, .2, .3)); }, { tr: "fade" });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.patchArm(320, 280, .95) + S.gum(320, 580, 1.2) + check(520, 140, 1.4, at(u, .2, .5), GREEN) + chip("فرصة أكبر", 320, 740, GREEN, at(u, .5, .3)); }, { tr: "fade" });
// 25 · bottom line: shorter breath, narrower arteries, skin, bones and ovaries that age early
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.lungs(320, 360, .95, { short: 1 }) + chip("من الآخر", 320, 90, DARK, at(u, .1, .3)); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.lungs(320, 230, .55, { short: 1 }) + chip("نفس أقصر", 320, 420, BLUE, 1) + S.artery(320, 590, .7, { narrow: .8 }) + chip("شرايين بتضيق", 320, 720, RED, at(u, .4, .3)); });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + four([0, at(u, .05, .4), at(u, .3, .4), at(u, .55, .4)]); }, { tr: "fade" });
shot([25, 3], fly(W, [320, 393, 1.15], 1.8), function (u, d, t) { return pp() + four() + chip("بتكبر قبل وقتها", 320, 370, ORANGE, at(u, .3, .3), 30); });
// 26 · the strangest: 12 hours after the last cigarette, carbon monoxide is back to normal
shot(26, still(W[0], W[1], W[2]), function (u, d, t) { var h = 12 * at(u, .2, 2.0); return pp() + S.clock(320, 330, 1.5, h, { sweep: 1 }) + chip(Math.round(h) + " ساعة", 320, 640, ORANGE, at(u, .1, .3), 30); }, { tr: "fade" });
shot([26, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.clock(320, 330, 1.5, 12, { sweep: 1 }) + chip("من آخر سيجارة", 320, 640, DARK, at(u, .1, .3)); });
shot([26, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, 1.6); return pp() + S.rbc(320, 380, 1.6, { co: Math.round(6 * (1 - k)), o2: Math.round(3 + 6 * k) }) + chip("أول أكسيد الكربون بيخرج", 320, 110, DARK, at(u, .1, .3), 22); }, { tr: "fade" });
shot([26, 3], fly(W, [320, 400, 1.3], 1.8), function (u, d, t) { return pp() + S.rbc(320, 380, 1.6, { o2: 9 }) + chip("طبيعي", 320, 700, GREEN, at(u, .9, .3), 30) + check(500, 180, 1.2, at(u, 1.1, .5), GREEN); });
// 27 · after a year, heart disease risk halves
shot(27, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.heart(320, 330, .75, {}) + chip("بعد سنة", 320, 90, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([27, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + S.heart(320, 300, .62, {}) + S.bar(120, 640, 1, 1 - .5 * at(u, .2, 1.4), RED) + chip("النص", 320, 730, RED, at(u, 1.2, .3)); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + S.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) s += G('translate(-16 -50) scale(.95)', S.hookScene({ light: clamp(t / 1.2) }).svg);
  else if (li === 1) s += G('translate(-16 -40) scale(.95)', '<rect x="0" y="0" width="640" height="786" fill="#eee5d0"/>' + S.heart(320, 300, .7, { fast: 1 }) + S.cigarette(40, 640, .62, -6, { L: 300 }) + S.pack(440, 770, .85, { n: 19 }) + chip("= ⅓ ضرر العلبة", 470, 480, RED, 1, 24));
  else s += G('translate(-16 -40) scale(.95)', '<rect x="0" y="0" width="640" height="786" fill="#eee5d0"/>' + four() + chip("القلب", 170, 360, RED, 1, 20) + chip("البشرة", 470, 360, PINKL, 1, 20) + chip("المبايض", 170, 700, VIO, 1, 20) + chip("العضم", 470, 700, BROWN, 1, 20));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + S.DEFS + S.cigarette(10, 120, .32, -20, { L: 300 }) + S.smokeUp([[100, 90]], 90, { n: 3, op: .5 }); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + S.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + S.heart(90, 140, .28, {}) + S.rbc(230, 140, .55, { co: 3, o2: 2 }) + S.uterus(380, 150, .3, {}) + S.femur(520, 150, .38, {}) +
    callout("1", 40, 40, ease(u / .3)) + callout("2", 190, 40, ease(u / .3 - .5)) + callout("3", 330, 40, ease(u / .3 - 1)) + callout("4", 480, 40, ease(u / .3 - 1.5));
};
