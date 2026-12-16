// ── «تكميم ولا تحويل مسار؟» — shots. Drawings in draw.js (SB.*, traced from real plates and photos, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto
// the part being talked about and back out. The life is in the drawing: the stomach breathes, food and juice run, acid climbs.
var Z = SB, SC = Z.C;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function box(x, y, w, h, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "bx" + (++CLIPN);
  return G('translate(' + f(x + w / 2) + ' ' + f(y + h / 2) + ') scale(' + f(k) + ') translate(' + f(-w / 2) + ' ' + f(-h / 2) + ')', '<clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>'); }
// the drawings used across several lines
function full(o) { return Z.stomach(330, 380, 1, o || {}); }
function sleeve(o) { return Z.stomach(300, 380, 1, Object.assign({ mode: "sleeve" }, o || {})); }
function byp(o) { return Z.bypass(320, 390, .78, o || {}); }
function reflux(u) { return Z.stomach(300, 420, 1, { mode: "sleeve", cut: true, cutOes: true, acid: .45, reflux: .85, burn: 1, pressure: 1, les: "weak" }); }
function bars(k1, k2, hi) { var g = '<path d="M90 640 H560" stroke="#2a2016" stroke-width="3"/>', v = [[200, 55, SC.BLUE, "تكميم", k1], [440, 62, SC.ORANGE, "تحويل", k2]];
  v.forEach(function (b, i) { var h = b[1] * 7 * ease(b[4]); g += '<rect x="' + (b[0] - 60) + '" y="' + f(640 - h) + '" width="120" height="' + f(h) + '" fill="' + b[2] + '" stroke="#2a2016" stroke-width="2.4"' + (hi === i ? ' style="filter:drop-shadow(0 0 10px #f2c230)"' : '') + '/>' +
    (b[4] > .05 ? '<text x="' + b[0] + '" y="' + f(620 - h) + '" text-anchor="middle" style="font:800 40px \'Noto Serif\';fill:#2a2016">~' + Math.round(b[1] * ease(b[4])) + '٪</text>' : '') + '<text x="' + b[0] + '" y="690" text-anchor="middle" style="font:800 28px \'Noto Sans Arabic\';fill:#2a2016">' + b[3] + '</text>'; });
  return '<g data-flat="1">' + g + '<text x="320" y="120" text-anchor="middle" style="font:800 26px \'Noto Sans Arabic\';fill:#2a2016">من الوزن الزيادة بعد ٥ سنين</text></g>'; }
function sweatDrops(t, x, y) { var s = ""; for (var i = 0; i < 4; i++) { var p = (t * .5 + i / 4) % 1; s += G("", '<path d="M' + f(x + i * 26) + ' ' + f(y + p * 60) + ' q6 10 0 16 q-6 -6 0 -16z" fill="#9fd0ff" stroke="' + INK + '" stroke-width="1.2"/>', p > .8 ? (1 - p) * 5 : 1); } return s; }
function stars(t, x, y) { var s = ""; for (var i = 0; i < 3; i++) { var a = t * 2.4 + i * 2.1; s += T("✦", x + 60 * Math.cos(a), y + 18 * Math.sin(a), 26, "#f2c230", 800); } return s; }

// 4 · «طب الفرق في إيه؟» — the normal stomach, then the sleeve's cut line, ¾ removed, the banana-sized tube left
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + full() + q(130, 190, at(u, .2, .3)) + label(500, 140, 540, 70, "المعدة", OLIVE, at(u, .4, .5), 24); }, { tr: "fade" });
shot([4, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .8); return pp() + G("", full(), 1) + G("", full({ dash: 1 }), k) + chip("تكميم", 140, 120, BLUE, at(u, 0, .3), 26); });
shot([4, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + (k < 1 ? G("", full({ dash: 1 }), 1 - k) : "") + G("", sleeve({ ghost: .4 + .6 * k }), k) + chip("¾ بيتشال", 470, 90, ORANGE, at(u, .3, .3), 26); });
shot([4, 3], fly([320, 393, 1], [300, 380, 1.3], 1.8), function (u, d, t) { return pp() + sleeve({ ghost: 1 }) + label(330, 380, 210, 640, "خط الدبابيس", ORANGE, at(u, .9, .5), 22); }, { tr: "in" });
shot([4, 4], still(300, 380, 1.3), function (u, d, t) { return pp() + sleeve({ ghost: 1 }) + label(330, 380, 210, 640, "خط الدبابيس", ORANGE, 1, 22) + box(420, 520, 190, 150, Z.banana(95, 80, .58, -30), at(u, .1, .3)); });
// 5 · the bypass removes nothing: a small pouch the size of an egg, joined straight to the bowel
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + full() + chip("مش بيشيل حاجة", 320, 90, ORANGE, at(u, .2, .3), 24) + check(470, 260, 1.2, at(u, .5, .5), OLIVE); }, { tr: "out" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp() + label(250, 250, 90, 160, "الجيب", ORANGE, at(u, .3, .5), 24) + label(430, 310, 560, 120, "باقي المعدة", "#6d6a64", at(u, .7, .5), 22); }, { tr: "fade" });
shot([5, 2], fly(W, [270, 250, 1.7], 1.8), function (u, d, t) { return pp() + byp() + label(250, 250, 90, 160, "الجيب", ORANGE, 1, 24); });
shot([5, 3], fly([270, 250, 1.7], W, 1.8), function (u, d, t) { return pp() + byp({ food: at(u, .2, 1.5) }) + label(350, 520, 510, 600, "المصران", OLIVE, at(u, .8, .5), 24) + box(30, 560, 170, 180, Z.egg(85, 90, .95, 0), 1); });
shot([5, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + label(350, 520, 510, 600, "المصران", OLIVE, 1, 24) + box(30, 560, 170, 180, Z.egg(85, 90, .95, 0), 1); });
// 6 · the sleeve shrinks the plate; the bypass shrinks the plate and changes the road too
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .3, 1); return pp() + chip("تكميم", 320, 90, BLUE, at(u, 0, .3)) + Z.plateTop(320 - 150 * k, 240, 1, 130, 1) + G("", Z.plateTop(480, 240, 1, 70, .5) + Z.line([[300, 240], [380, 240]], ORANGE, 5) + '<path d="M380 226 L405 240 L380 254 Z" fill="#bd552f"/>', k); }, { tr: "fade" });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chip("تكميم", 320, 90, BLUE, 1) + Z.plateTop(170, 240, 1, 130, 1) + Z.plateTop(480, 240, 1, 70, .5) + Z.line([[300, 240], [380, 240]], ORANGE, 5) + '<path d="M380 226 L405 240 L380 254 Z" fill="#bd552f"/>' + check(480, 330, .7, at(u, .2, .5), OLIVE); });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chip("تكميم", 320, 90, BLUE, 1) + Z.plateTop(170, 240, 1, 130, 1) + Z.plateTop(480, 240, 1, 70, .5) + Z.line([[60, 380], [580, 380]], "#b9a98a", 2, ' stroke-dasharray="8 8"') + chip("تحويل", 320, 440, ORANGE, at(u, 0, .3)) + G("", Z.plateTop(130, 590, 1, 70, .5), at(u, .3, .5)); });
shot([6, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1); return pp() + chip("تكميم", 320, 90, BLUE, 1) + Z.plateTop(170, 240, 1, 130, 1) + Z.plateTop(480, 240, 1, 70, .5) + Z.line([[60, 380], [580, 380]], "#b9a98a", 2, ' stroke-dasharray="8 8"') + chip("تحويل", 320, 440, ORANGE, 1) + Z.plateTop(130, 590, 1, 70, .5) + G("", Z.roadSign(420, 580, .75), k) +
  (k > .5 ? Z.circ(420 + 90 * Math.cos(Math.PI + (t * 1.2 % 1) * Math.PI) * .75, 625 - 90 * Math.sin((t * 1.2 % 1) * Math.PI) * .75 * 1.1 - 40, 9, "#c9a27a", 1.4) : ""); });
// 7 · who loses more? close, the bypass a little ahead
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.scale(320, 520, 1.6, "؟؟") + q(320, 300, at(u, .1, .3), 160); }, { tr: "fade" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bars(at(u, .1, 1.2), at(u, .3, 1.2)); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bars(1, 1, 1); });
shot([7, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bars(1, 1, 1) + measure(500, 206, 500, 255, at(u, .1, .5), "") + chip("فرق صغير", 470, 170, ORANGE, at(u, .3, .3), 20); });
// 8 · type 2 diabetes improves more with the bypass: food reaches the far bowel early, the meter drops
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.meter(320, 400, 1.8, "١٨٠", ORANGE) + chip("سكر", 320, 120, ORANGE, at(u, .1, .3), 26); }, { tr: "fade" });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bypass(250, 390, .66, { food: 1 }) + Z.meter(520, 520, .9, "١٨٠", ORANGE); }, { tr: "out" });
shot([8, 2], fly(W, [300, 520, 1.4], 1.8), function (u, d, t) { var gl = .5 + .5 * Math.sin(t * 4); return pp() + Z.bypass(250, 390, .66, { food: 1 }) + Z.meter(520, 520, .9, "١٨٠", ORANGE) + '<circle cx="292" cy="600" r="' + f(26 + 8 * gl) + '" fill="#f2c230" opacity="' + f(.25 + .2 * gl) + '"/>' + label(292, 600, 160, 700, "هرمونات الشبع", ORANGE, at(u, 1.0, .5), 22); });
shot([8, 3], fly([300, 520, 1.4], W, 1.8), function (u, d, t) { var k = at(u, .4, 1.2), v = Math.round(180 - 70 * k), ar = "٠١٢٣٤٥٦٧٨٩"; var vs = String(v).replace(/\d/g, function (c) { return ar[c]; });
  return pp() + Z.bypass(250, 390, .66, { food: 1 }) + Z.meter(520, 520, .9, vs, k > .9 ? OLIVE : ORANGE) + check(520, 380, .8, at(u, 1.6, .5), OLIVE); });
// 9 · «طب والحموضة؟» — the man with heartburn
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.heartburn({ t: t }) + q(540, 200, at(u, .1, .3)); }, { tr: "fade" });
shot([9, 1], fly(W, [320, 260, 1.6], 1.8), function (u, d, t) { return pp() + Z.heartburn({ t: t }) + chip("الفرق الكبير", 320, 120, ORANGE, at(u, .6, .3), 24); });
// 10 · the narrow sleeve: high pressure inside pushes acid up
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.stomach(300, 420, 1, { mode: "sleeve", cut: true, cutOes: true, acid: .45 }) + label(300, 420, 140, 650, "أنبوبة ضيقة", BLUE, at(u, .2, .5), 22); }, { tr: "fade" });
shot([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.stomach(300, 420, 1, { mode: "sleeve", cut: true, cutOes: true, acid: .45, pressure: 1 }) + label(320, 420, 500, 600, "ضغط عالي", ORANGE, at(u, .2, .5), 24); });
shot([10, 2], fly(W, [280, 200, 1.5], 1.8), function (u, d, t) { return pp() + Z.stomach(300, 420, 1, { mode: "sleeve", cut: true, cutOes: true, acid: .45, pressure: 1, reflux: .85 * at(u, .2, 1.4), burn: at(u, .8, 1), les: "weak" }); });
shot([10, 3], still(280, 200, 1.5), function (u, d, t) { return pp() + reflux() + label(300, 160, 140, 110, "الحامض طالع", OLIVE, at(u, .1, .5), 22); });
// 11 · the link-in-bio hook over the reflux drawing
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + reflux(), u, { phase: "in" }); });
// 12 · back to heartburn: the bypass pouch makes almost no acid; the acid stays shut in the old stomach
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(pp() + reflux(), u, { phase: "out" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bypass(320, 400, .78, { cut: true, acid: .5 }) + label(250, 250, 230, 120, "جيب من غير حامض", BLUE, at(u, .3, .5), 22); }, { tr: "fade" });
shot([12, 2], fly(W, [340, 320, 1.3], 1.8), function (u, d, t) { return pp() + Z.bypass(320, 400, .78, { cut: true, acid: .5 }) + label(250, 250, 230, 120, "جيب من غير حامض", BLUE, 1, 22) + label(440, 420, 500, 110, "الحامض محبوس هنا", OLIVE, at(u, 1.0, .5), 22); });
shot([12, 3], still(340, 320, 1.3), function (u, d, t) { return pp() + Z.bypass(320, 400, .78, { cut: true, acid: .5 }) + label(250, 250, 230, 120, "جيب من غير حامض", BLUE, 1, 22) + label(440, 420, 500, 110, "الحامض محبوس هنا", OLIVE, 1, 22) + check(170, 340, .9, at(u, .2, .5), OLIVE); });
// 13 · so with bad reflux the doctor usually picks the bypass
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.clinic({ t: t }); }, { tr: "out" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.clinic({ t: t }) + chip("ارتجاع جامد", 470, 470, ORANGE, at(u, .1, .3), 22); });
shot([13, 2], fly(W, [510, 210, 2.0], 1.8), function (u, d, t) { return pp() + Z.clinic({ t: t }) + chip("ارتجاع جامد", 470, 470, ORANGE, 1, 22); });
shot([13, 3], still(510, 210, 2.0), function (u, d, t) { return pp() + Z.clinic({ t: t }) + '<ellipse cx="510" cy="200" rx="' + f(80 + 4 * Math.sin(t * 4)) + '" ry="100" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>' + check(560, 300, .5, at(u, .2, .5), OLIVE); });
// 14 · is the bypass always better? no, it has a price
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + q(140, 220, at(u, .1, .3)); }, { tr: "in" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + q(140, 220, 1) + chip("أحسن على طول؟", 320, 90, INK, at(u, .1, .3), 22); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + cross(140, 180, 1.4, at(u, 0, .5)) + chip("ليه تمن", 320, 90, ORANGE, at(u, .3, .3), 26); });
// 15 · vitamins, iron and calcium for life; dizziness and sweating with sweets
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G("", Z.bottle(110, 300, 1, "#bd552f", "B12"), at(u, .1, .4)) + G("", Z.bottle(320, 300, 1, "#4a6f8a", "حديد"), at(u, .5, .4)) + G("", Z.bottle(530, 300, 1, "#5e653a", "كالسيوم"), at(u, .9, .4)); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(110, 300, 1, "#bd552f", "B12") + Z.bottle(320, 300, 1, "#4a6f8a", "حديد") + Z.bottle(530, 300, 1, "#5e653a", "كالسيوم") + chip("طول العمر", 320, 560, OLIVE, at(u, .1, .3), 26); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.sweets(320, 480, 1.3) + stars(t, 320, 230) + sweatDrops(t, 300, 140); }, { tr: "fade" });
shot([15, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.sweets(320, 480, 1.3) + stars(t, 320, 230) + sweatDrops(t, 300, 140) + chip("دوخة وعرق", 320, 680, ORANGE, at(u, .1, .3), 24); });
// 16 · painkillers and smoking: an ulcer at the join
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.blister(200, 400, 1.3, -8) + G("", Z.cigarette(440, 430, 1.2, -10, t), at(u, .6, .4)); }, { tr: "fade" });
shot([16, 1], fly([320, 330, 1], [330, 230, 1.7], 1.8), function (u, d, t) { return pp() + Z.bypass(330, 330, .7, { ulcer: at(u, .6, 1.4) }) + Z.blister(170, 650, .8, -8) + Z.cigarette(470, 670, .9, -10, t); });
shot([16, 2], still(330, 230, 1.7), function (u, d, t) { return pp() + Z.bypass(330, 330, .7, { ulcer: 1 + .1 * Math.sin(t * 4) }) + label(325, 268, 180, 160, "قرحة", ORANGE, at(u, .1, .5), 22); });
// 17 · so for daily painkillers or a smoker who won't quit, the sleeve usually fits better
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.blister(200, 360, 1.2, -8) + chip("كل يوم", 200, 520, ORANGE, at(u, .2, .3)); }, { tr: "out" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.blister(200, 360, 1.2, -8) + chip("كل يوم", 200, 520, ORANGE, 1) + Z.cigarette(430, 420, 1.2, -10, t); });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sleeve() + chip("التكميم أنسب", 470, 120, BLUE, at(u, .1, .3), 24) + check(470, 220, .9, at(u, .4, .5), OLIVE); }, { tr: "fade" });
// 18 · the sleeve is simpler and shorter, but there's no going back
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sleeve() + chip("أبسط وأقصر", 470, 120, BLUE, at(u, .1, .3), 24); });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tray(320, 260, 1.2) + Z.stomach(300, 590, .5, { mode: "sleeve", ghost: .5 }) + chip("مالوش رجوع", 520, 440, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
shot([18, 2], fly(W, [320, 260, 1.5], 1.8), function (u, d, t) { return pp() + Z.tray(320, 260, 1.2) + Z.stomach(300, 590, .5, { mode: "sleeve", ghost: .5 }) + label(330, 230, 140, 110, "الجزء اللي اتشال", "#6d6a64", at(u, .9, .5), 20); });
shot([18, 3], still(320, 260, 1.5), function (u, d, t) { return pp() + Z.tray(320, 260, 1.2) + Z.stomach(300, 590, .5, { mode: "sleeve", ghost: .5 }) + label(330, 230, 140, 110, "الجزء اللي اتشال", "#6d6a64", 1, 20) + cross(420, 330, .9, at(u, .2, .5)); });
// 19 · it can later become a bypass, if the weight comes back or heartburn gets worse
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, 1); return pp() + Z.stomach(150, 400, .52, { mode: "sleeve" }) + G("", Z.line([[260, 400], [340, 400]], ORANGE, 6) + '<path d="M336 386 L360 400 L336 414 Z" fill="#bd552f"/>', k) + G("", Z.bypass(480, 380, .4, { food: 1 }), at(u, .8, .6)); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.stomach(150, 400, .52, { mode: "sleeve" }) + Z.line([[260, 400], [340, 400]], ORANGE, 6) + '<path d="M336 386 L360 400 L336 414 Z" fill="#bd552f"/>' + Z.bypass(480, 380, .4, { food: 1 }) + chip("تحويل مسار", 480, 110, ORANGE, at(u, .1, .3), 22); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.stomach(150, 400, .52, { mode: "sleeve" }) + Z.line([[260, 400], [340, 400]], ORANGE, 6) + '<path d="M336 386 L360 400 L336 414 Z" fill="#bd552f"/>' + Z.bypass(480, 380, .4, { food: 1 }) + chip("تحويل مسار", 480, 110, ORANGE, 1, 22) + chip("الوزن رجع", 200, 680, INK, at(u, .1, .3), 20); });
shot([19, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.stomach(150, 400, .52, { mode: "sleeve" }) + Z.line([[260, 400], [340, 400]], ORANGE, 6) + '<path d="M336 386 L360 400 L336 414 Z" fill="#bd552f"/>' + Z.bypass(480, 380, .4, { food: 1 }) + chip("تحويل مسار", 480, 110, ORANGE, 1, 22) + chip("الوزن رجع", 200, 680, INK, 1, 20) + chip("الحموضة زادت", 450, 680, ORANGE, at(u, .1, .3), 20); });
// 20 · the myth: the bypass is far more dangerous. No.
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + chip("أخطر بكتير؟", 320, 90, INK, at(u, .1, .3), 26); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + chip("أخطر بكتير؟", 320, 90, INK, 1, 26); });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + byp({ food: 1 }) + chip("أخطر بكتير؟", 320, 90, INK, 1, 26) + cross(320, 90, 1.6, at(u, 0, .5)); });
// 21 · both by keyhole surgery; serious complications rare and similar
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.belly(320, 440, .95, { k: at(u, .1, 1.2) }) + label(320, 230, 470, 110, "الكاميرا", BLUE, at(u, 1.0, .5), 22); }, { tr: "fade" });
shot([21, 1], fly(W, [230, 420, 1.6], 1.8), function (u, d, t) { return pp() + Z.belly(320, 440, .95, {}) + label(205, 383, 110, 560, "فتحة صغيرة", ORANGE, at(u, .9, .5), 20); });
shot([21, 2], fly([230, 420, 1.6], W, 1.8), function (u, d, t) { return pp() + Z.belly(320, 440, .95, {}); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G("", Z.belly(320, 440, .95, {}), .2) + '<g data-flat="1">' + [[200, BLUE, "تكميم"], [440, ORANGE, "تحويل"]].map(function (b) { var h = 46 * at(u, .1, .8); return '<rect x="' + (b[0] - 60) + '" y="' + f(560 - h) + '" width="120" height="' + f(h) + '" fill="' + b[1] + '" stroke="#2a2016" stroke-width="2.4"/>' + T(b[2], b[0], 600, 26, INK, 800); }).join("") + '<path d="M100 560 H540" stroke="#2a2016" stroke-width="3"/></g>' + chip("قليلة وقريبة", 320, 380, OLIVE, at(u, .5, .3), 24); });
// 22 · bottom line
function both(t) { return Z.stomach(180, 380, .6, { mode: "sleeve" }) + Z.bypass(470, 360, .44, { food: 1 }); }
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + both(t) + chip("تكميم", 170, 70, BLUE, 1) + chip("تحويل", 470, 70, ORANGE, 1); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + both(t) + chip("تكميم", 170, 70, BLUE, 1) + chip("تحويل", 470, 70, ORANGE, 1) + chip("أبسط", 170, 680, BLUE, at(u, .1, .3), 22) + check(170, 610, .6, at(u, .3, .5), BLUE); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + both(t) + chip("تكميم", 170, 70, BLUE, 1) + chip("تحويل", 470, 70, ORANGE, 1) + chip("أبسط", 170, 680, BLUE, 1, 22) + check(170, 610, .6, 1, BLUE); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + both(t) + chip("تكميم", 170, 70, BLUE, 1) + chip("تحويل", 470, 70, ORANGE, 1) + chip("أبسط", 170, 680, BLUE, 1, 22) + check(170, 610, .6, 1, BLUE) + chip("حموضة + سكر", 470, 680, ORANGE, at(u, .1, .3), 22) + check(470, 610, .6, at(u, .3, .5), ORANGE); });
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.clinic({ t: t }); }, { tr: "fade" });
shot([22, 5], fly(W, [470, 560, 1.6], 1.8), function (u, d, t) { return pp() + Z.clinic({ t: t }) + chip("على حسب جسمك", 470, 420, OLIVE, at(u, 1.0, .3), 18); });
// 23 · the oddest: after both operations taste changes, and the sweets they loved become unbearable
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tongue(320, 380, 1.4); }, { tr: "fade" });
shot([23, 1], fly(W, [320, 300, 1.4], 1.8), function (u, d, t) { var gl = .5 + .5 * Math.sin(t * 3); return pp() + Z.tongue(320, 380, 1.4) + '<circle cx="320" cy="250" r="' + f(60 + 10 * gl) + '" fill="#f2c230" opacity="' + f(.15 + .15 * gl) + '"/>' + label(320, 250, 480, 130, "طعم الأكل", ORANGE, at(u, .9, .5), 22); });
shot([23, 2], fly([320, 300, 1.4], W, 1.8), function (u, d, t) { return pp() + Z.tongue(320, 380, 1.4) + chip("بيتغير", 470, 200, ORANGE, at(u, .3, .3), 26); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tongue(200, 330, 1.1) + Z.sweets(450, 560, .8); });
shot([23, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tongue(200, 330, 1.1) + Z.sweets(450, 560, .8) + cross(450, 560, 2.6, at(u, .1, .6)); });

// ── opening card (the hook, extra detail), bumper and summary art ──
window.SCENE = window.SCENE || {};
function heavyOnScale(t) {   // a heavy man stands on a bathroom scale, looking down at it, hand on his belly
  var x = 304, fl = 470, s = 1.5, g = Z.scale(x, fl + 60, 1.3, "١٢٠");
  var b = { x: x, y: fl - 104 * s, s: s, outfit: { base: "casual", colors: { shirt: "#7f97a6", shirtD: "#61798a" } }, legs: "stand", heavy: 1, breath: .5 + .5 * Math.sin(t * 1.4),
    head: { tilt: 10, nod: .3 }, face: { brows: "worried", mouth: "frown", look: [0, .9], eyes: 1 } };
  b.arms = [{ to: [x - 10 * s, fl - 150 * s], hand: "flat", bend: 1, front: true, rot: 10 }, { to: [x + 48 * s, fl - 104 * s + 14 * s], hand: "relaxed", bend: -1 }];
  return g + PERSON.front(b).svg + chip("١٢٠ كيلو", 500, 120, ORANGE, 1, 24);
}
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS;
  if (li === 0) s += heavyOnScale(t);
  else if (li === 1) s += G('translate(36 0) scale(.84)', Z.clinic({ t: t }));
  else s += G('translate(-20 -60) scale(.9)', Z.heartburn({ t: t })) + '<g transform="translate(400 30)"><rect width="190" height="250" fill="#eee5d0" stroke="' + INK + '" stroke-width="2.4"/><clipPath id="hbx"><rect width="190" height="250"/></clipPath><g clip-path="url(#hbx)">' + Z.stomach(108, 150, .34, { mode: "sleeve", cut: true, cutOes: true, acid: .55, reflux: .9, burn: 1, pressure: 1 }) + '</g></g>' + Z.line([[400, 270], [300, 330]], INK, 2) + chip("حموضة", 495, 310, ORANGE, 1, 22);
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.stomach(92, 108, .2, { mode: "sleeve", ghost: .7 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.stomach(150, 150, .3, { mode: "sleeve", ghost: .6 }) + Z.bypass(430, 140, .25, { food: 1 }) +
    callout("1", 70, 50, ease(u / .3)) + callout("2", 540, 50, ease(u / .3 - .5)) + callout("3", 360, 70, ease(u / .3 - 1)) + callout("4", 470, 250, ease(u / .3 - 1.5));
};
