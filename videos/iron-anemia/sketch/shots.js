// ── «النفس الطويل والأنيميا» — shots. Drawings in draw3.js (KH.ia.*, traced from real photos, ../refs/SOURCES.md), on the
// «البروتين» helpers (draw.js + draw2.js). Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being
// talked about and back. Life: the woman breathes, air runs down the airways, cells flow in the vessel, wheels turn, the heart beats.
var Z = KH, IA = KH.ia, RED = "#c3203a", GREEN = "#4f8a3a", BROWN = "#7a5233", GOLD = "#9a7a1a", PURP = "#7d4b9a", DARK = "#2a2016";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
var WOM = { base: "woman", colors: { shirt: "#d8b43a", shirtD: "#b08e22", pants: "#3e4656", pantsD: "#2b3240", hair: "#6b3a22", hairL: "#a8653a" } };
function tt() { return window.__t || 0; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 32;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .45, sz, "#fbf8f1", 800)); }
function ring(cx, cy, r, inner, k, id) { k = k == null ? 1 : k; if (k <= 0) return "";
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(pop(k)) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#000" opacity=".12"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 3) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'); }
function face(cx, cy, s, fc) { return PERSON.front({ x: cx, y: cy + 166 * s, s: s, outfit: WOM, face: fc, breath: .5 + .5 * Math.sin(tt() * 1.6) }).svg; }
function meter(x, y, k, lab) { var w = 220; return '<rect x="' + (x - 60) + '" y="' + (y - 50) + '" width="340" height="90" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="22" rx="11" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><rect x="' + (x + 3) + '" y="' + (y + 3) + '" width="' + f((w - 6) * k) + '" height="16" rx="8" fill="' + (k < .5 ? RED : GREEN) + '"/>' + T(lab, x + w / 2, y - 12, 19, INK, 800); }
function smear(cx, cy, r, def, seed, n) { var out = '<rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + (2 * r) + '" height="' + (2 * r) + '" fill="#f6ead8"/>'; n = n || (def ? 13 : 24);
  for (var i = 0; i < n; i++) { var a = hash(i + seed) * 6.28, d = Math.sqrt(hash(i * 7 + seed)) * r * .85; out += IA.rbc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, (def ? 20 : 30) * (.9 + hash(i) * .2), { tilt: .05 + hash(i + 3) * .2, pale: def, rot: hash(i) * 90 + tt() * 6 }); } return out; }
function sinuses(cx, cy, s, blocked, k) { k = k == null ? 1 : k; var out = "", fill = blocked ? "#c9c35a" : "#dceef7", st = blocked ? "#7d7a2a" : "#4a6f8a";
  [-1, 1].forEach(function (sd) {
    out += '<path d="M' + (cx + sd * 2 * s) + ' ' + (cy - 22 * s) + ' q' + (sd * 7 * s) + ' ' + (-7 * s) + ' ' + (sd * 10 * s) + ' ' + (1 * s) + ' q' + (-sd * 4 * s) + ' ' + (3 * s) + ' ' + (-sd * 10 * s) + ' ' + (2 * s) + 'z" fill="' + fill + '" stroke="' + st + '" stroke-width="2.4" opacity=".88"/>';
    out += '<path d="M' + (cx + sd * 4 * s) + ' ' + (cy - 1 * s) + ' q' + (sd * 8 * s) + ' ' + (-2 * s) + ' ' + (sd * 9 * s) + ' ' + (4 * s) + ' q0 ' + (5 * s) + ' ' + (-sd * 6 * s) + ' ' + (6 * s) + ' q' + (-sd * 3 * s) + ' ' + (-2 * s) + ' ' + (-sd * 3 * s) + ' ' + (-9 * s) + 'z" fill="' + fill + '" stroke="' + st + '" stroke-width="2.4" opacity=".88"/>';
    if (blocked) for (var i = 0; i < 5; i++) out += '<circle cx="' + (cx + sd * (6 + hash(i) * 5) * s) + '" cy="' + (cy + (1 + hash(i + 4) * 5) * s + Math.sin(tt() * 2 + i) * 2) + '" r="' + (3 + hash(i) * 3) + '" fill="#fff" opacity=".5"/>'; });
  return G("", out, k); }
function arrows(p0, p1, col, n, stopAt) { var out = "", t = tt(); for (var i = 0; i < n; i++) { var k = (t * .6 + i / n) % 1; if (stopAt != null) k = Math.min(k, stopAt);
    var x = p0[0] + (p1[0] - p0[0]) * k, y = p0[1] + (p1[1] - p0[1]) * k, ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 57.3;
    out += '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang) + ')"><path d="M-16 -7 L4 0 L-16 7" stroke="' + col + '" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'; } return out; }
function room() { return IA.room({ live: 1 }).svg; }
function chestLungs() { return face(320, 190, 3.6, { eyes: .15, brows: "worried", mouth: "o", look: [0, .2] }) + IA.lungs(320, 560, .48, { air: 1 }); }
function vesselFew(y, h) { return IA.vessel(0, y, 640, h, { o2: 1, n: 3, pale: 1, small: 1 }); }

// 4 · where does the oxygen go after the lungs?
shot(4, still(W[0], W[1], W[2]), function (u) { return pp() + IA.lungs(320, 450, .95, { air: 1 }) + label(320, 120, 470, 90, "الهوا", BLUE, at(u, .2, .5), 24); }, { tr: "fade" });
shot([4, 1], fly(W, [200, 560, 1.9], 1.8), function (u) { return pp() + IA.lungs(320, 450, .95, { air: 1 }) + label(150, 560, 110, 690, "الأكياس الهوائية", "#b25a5f", at(u, 1.2, .5), 22); });
// 5 · millions of red cells, filled with haemoglobin
shot(5, still(W[0], W[1], W[2]), function (u) { return pp() + IA.alveoli(320, 430, 1.25, {}) + label(270, 520, 130, 700, "أوعية دم", RED, at(u, .2, .5), 24); }, { tr: "in" });
shot([5, 1], still(W[0], W[1], W[2]), function (u) { return pp() + IA.vessel(0, 220, 640, 200, { o2: 1, n: 7 }) + label(340, 160, 520, 70, "كرة دم حمرا", RED, at(u, .2, .5), 24) +
  ring(320, 560, 180, IA.rbc(320, 560, 120, { tilt: .2 }) + (function () { var r = ""; for (var i = 0; i < 26; i++) r += '<circle cx="' + f(250 + hash(i) * 140 + Math.sin(tt() + i) * 3) + '" cy="' + f(520 + hash(i + 9) * 80) + '" r="7" fill="' + PURP + '" stroke="' + INK + '" stroke-width="1"/>'; return r; })(), at(u, .3, .5), "r5") +
  label(330, 560, 500, 760, "هيموجلوبين", PURP, at(u, .8, .5), 24); }, { tr: "fade" });
// 6 · iron at its heart grabs the oxygen and carries it round the body
shot(6, still(W[0], W[1], W[2]), function (u) { return pp() + IA.hemoglobin(320, 400, 1.55, { o2: 0 }); }, { tr: "fade" });
shot([6, 1], fly(W, [210, 330, 1.7], 1.8), function (u) { return pp() + IA.hemoglobin(320, 400, 1.55, { o2: u < 1 ? 0 : 1 + Math.floor(Math.min(3, (u - 1) * 3)) }) + label(208, 338, 160, 250, "حديد", "#b5651d", at(u, .2, .5), 24) + label(228, 290, 330, 230, "أكسجين", RED, at(u, 1.2, .5), 24); });
shot([6, 2], fly([210, 330, 1.7], W, 1.8), function (u) { return pp() + IA.hemoglobin(320, 400, 1.55, { o2: 4 }) + chip("الحديد هو اللي بيمسك الأكسجين", 320, 700, DARK, at(u, .6, .4), 22); });
// 7 · like delivery: iron is the motorbike, oxygen the order
shot(7, still(W[0], W[1], W[2]), function (u) { return pp() + IA.scooter(340, 560, .82, { rider: 1, order: 0 }) + chip("الموتوسيكل = الحديد", 180, 110, BROWN, at(u, .6, .3)); }, { tr: "fade" });
shot([7, 1], fly(W, [220, 360, 1.5], 1.8), function (u) { return pp() + IA.scooter(340, 560, .82, { rider: 1, order: 1 }) + chip("الموتوسيكل = الحديد", 180, 110, BROWN, 1) + chip("الأوردر = الأكسجين", 220, 220, RED, at(u, .4, .3)); });
// 8 · what if iron is low?
shot(8, still(W[0], W[1], W[2]), function (u) { return pp() + IA.scooter(340, 560, .82, { rider: 1, speed: .2, lines: false }) + G("", T("؟", 520, 300, 170, ORANGE, 800), at(u, .1, .3)); }, { tr: "fade" });
// 9 · fewer, smaller red cells… fewer bikes
shot(9, still(W[0], W[1], W[2]), function (u) { return pp() + ring(170, 330, 140, smear(170, 330, 140, 0, 1), at(u, 0, .4), "r9a") + ring(470, 330, 140, smear(470, 330, 140, 1, 7), at(u, .5, .4), "r9b") +
  chip("حديد كفاية", 170, 510, GREEN, at(u, .2, .3)) + chip("حديد قليل", 470, 510, RED, at(u, .7, .3)); }, { tr: "fade" });
shot([9, 1], still(W[0], W[1], W[2]), function (u) { return pp() + ring(170, 330, 140, smear(170, 330, 140, 0, 1), 1, "r9c") + ring(470, 330, 140, smear(470, 330, 140, 1, 7), 1, "r9d") + chip("حديد كفاية", 170, 510, GREEN, 1) + chip("حديد قليل", 470, 510, RED, 1) +
  G("", IA.scooter(110, 640, .24, { rider: 1, lines: false, speed: .3 }) + IA.scooter(230, 640, .24, { rider: 1, lines: false, speed: .3 }) + IA.scooter(170, 730, .24, { rider: 1, lines: false, speed: .3 }), at(u, .1, .3)) +
  G("", IA.scooter(470, 690, .24, { rider: 1, lines: false, speed: .3 }), at(u, .5, .3)); });
// 10 · the food is ready, nobody to deliver it
shot(10, still(W[0], W[1], W[2]), function (u) { return pp() + IA.restaurant(320, 450, .95, { bell: 0 }); }, { tr: "fade" });
shot([10, 1], fly(W, [320, 560, 1.4], 1.8), function (u) { return pp() + IA.restaurant(320, 450, .95, { bell: 1 }) + '<path d="M120 720 L520 720" stroke="' + INK + '" stroke-width="3" stroke-dasharray="20 14"/>' + chip("مفيش دليفري!", 320, 650, RED, at(u, .5, .3)); });
// 11 · link in bio
shot(11, still(W[0], W[1], W[2]), function (u) { return pp() + LINKHOOK.frame(IA.restaurant(320, 450, .95, {}), u, { phase: "in" }); });
// 12 · back to breathing: why the long breaths?
shot(12, still(W[0], W[1], W[2]), function (u) { return pp() + LINKHOOK.frame(face(320, 300, 5.2, { eyes: .15, brows: "worried", mouth: "o", look: [0, .2] }), u, { phase: "out" }); });
shot([12, 1], still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 300, 5.2, { eyes: .15, brows: "worried", mouth: "o", look: [0, .2] }) + IA.breath(400, 420, 1.2, { dir: 1 }) + G("", T("؟", 540, 220, 150, ORANGE, 800), at(u, .2, .3)); }, { tr: "fade" });
// 13 · the body makes up: the heart races, you sigh
shot(13, still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 300, 5.2, { eyes: .5, brows: "worried", mouth: "neutral" }) + meter(210, 690, .25, "الأكسجين في العضلات والمخ"); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u) { return pp() + IA.heart(330, 420, 1.15, { rate: 1.2 }); }, { tr: "fade" });
shot([13, 2], fly(W, [330, 380, 1.35], 1.8), function (u) { return pp() + IA.heart(330, 420, 1.15, { rate: 2.2 }) + chip("القلب يدق أسرع", 330, 160, RED, at(u, .2, .3)) +
  draw("M60 690 L170 690 L190 650 L210 730 L230 600 L250 690 L330 690 L350 650 L370 730 L390 600 L410 690 L580 690", at(u, .1, 1.4), RED, 4); });
shot([13, 3], still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 300, 5.2, { eyes: .1, brows: "worried", mouth: "o" }) + IA.breath(400, 420, 1.3, { dir: 1 }) + chip("تتنهد أكتر", 320, 700, BLUE, at(u, .3, .3)); }, { tr: "fade" });
// 14 · more air doesn't help: plenty of air, few carriers
shot(14, still(W[0], W[1], W[2]), function (u) { return pp() + IA.lungs(320, 330, .5, { air: 1 }) + label(320, 150, 500, 90, "هوا كتير", GREEN, at(u, .2, .5), 24); }, { tr: "fade" });
shot([14, 1], fly(W, [320, 560, 1.3], 1.8), function (u) { return pp() + IA.lungs(320, 330, .5, { air: 1 }) + label(320, 150, 500, 90, "هوا كتير", GREEN, 1, 24) + G("", vesselFew(640, 150), at(u, .1, .4)); });
shot([14, 2], still(320, 560, 1.3), function (u) { return pp() + IA.lungs(320, 330, .5, { air: 1 }) + vesselFew(640, 150) + label(300, 640, 140, 760, "كرات قليلة", RED, at(u, .1, .5), 24); });
// 15 · how do you tell it from sinuses?
shot(15, still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 330, 5.4, { eyes: .7, brows: "worried", mouth: "neutral" }) + sinuses(320, 330, 5.4, 0, at(u, .4, .4)) + label(285, 215, 120, 90, "الجيوب الأنفية", "#7d7a2a", at(u, .6, .5), 24); }, { tr: "fade" });
// 16 · sinuses block the road
shot(16, still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 330, 5.4, { eyes: .7, brows: "worried", mouth: "open" }) + sinuses(320, 330, 5.4, 1, at(u, 0, .6)) + label(285, 215, 120, 90, "الجيوب الأنفية", "#7d7a2a", 1, 24); });
shot([16, 1], fly(W, [380, 380, 1.5], 1.8), function (u) { return pp() + face(320, 330, 5.4, { eyes: .7, brows: "worried", mouth: "open" }) + sinuses(320, 330, 5.4, 1) + arrows([620, 420], [345, 362], BLUE, 3, .55) + cross(354, 358, .8, at(u, .6, .4)); });
// 17 · anaemia: the air goes in, the delivery fails
shot(17, still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 264, 4.3, { eyes: .5, brows: "worried", mouth: "o" }) + sinuses(320, 264, 4.3, 0) + arrows([620, 300], [345, 282], BLUE, 4) + chip("الهوا داخل ✓", 160, 520, GREEN, at(u, .4, .3)); }, { tr: "fade" });
shot([17, 1], fly(W, [320, 560, 1.25], 1.8), function (u) { return pp() + face(320, 264, 4.3, { eyes: .5, brows: "worried", mouth: "o" }) + sinuses(320, 264, 4.3, 0) + arrows([620, 300], [345, 282], BLUE, 4) + chip("الهوا داخل ✓", 160, 520, GREEN, 1) + vesselFew(640, 150) + chip("التوصيل واقع ✗", 470, 520, RED, at(u, .5, .3)); });
// 18 · what lowers iron
shot(18, still(W[0], W[1], W[2]), function (u) { return pp() + IA.blister(320, 400, .8, {}) + G("", T("؟", 520, 300, 170, ORANGE, 800), at(u, .1, .3)); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u) { return pp() + IA.calendar(320, 330, 1.5, {}) + chip("دورة تقيلة", 320, 620, RED, at(u, .3, .3)); }, { tr: "fade" });
shot([18, 2], still(W[0], W[1], W[2]), function (u) { return pp() + IA.plate(320, 420, 1.7) + chip("لحمة قليلة", 320, 620, BROWN, at(u, .3, .3)); }, { tr: "fade" });
shot([18, 3], still(W[0], W[1], W[2]), function (u) { return pp() + IA.plate(200, 520, .9, { noMeat: false }) + IA.teaGlass(440, 520, 2.2) + chip("شاي ورا الأكل على طول", 320, 690, BROWN, at(u, .3, .3)); }, { tr: "fade" });
// 19 · the myth: stopping the pills when breathing gets better… no
shot(19, still(W[0], W[1], W[2]), function (u) { return pp() + face(320, 260, 3.6, { eyes: 1, brows: "raised", mouth: "smile" }) + IA.blister(480, 600, .55, { gone: Math.min(4, Math.floor(u * 1.5)) }); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u) { return pp() + IA.blister(230, 420, .95, { gone: 4 }) + chip("يوقفوا الحباية؟", 470, 300, DARK, at(u, .1, .3)); }, { tr: "fade" });
shot([19, 2], still(W[0], W[1], W[2]), function (u) { var k = pop(at(u, 0, .5)); return pp() + IA.blister(230, 420, .95, { gone: 4 }) + G('translate(480 300) rotate(-12) scale(' + f(k) + ')', '<rect x="-90" y="-80" width="180" height="150" rx="16" fill="none" stroke="' + RED + '" stroke-width="8"/>' + T("لأ", 0, 35, 110, RED, 900)); });
// 20 · the blood mends first, the store needs about three months
shot(20, still(W[0], W[1], W[2]), function (u) { return pp() + IA.vessel(0, 330, 640, 200, { o2: 1, n: 3 + Math.min(5, Math.floor(u * 2.5)) }) + chip("الدم اتصلّح", 320, 150, GREEN, at(u, .6, .3)); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u) { return pp() + IA.storeJar(320, 430, 1.4, { k: .08 }) + chip("مخزون الحديد", 320, 120, BROWN, at(u, .2, .3)) + label(390, 560, 520, 700, "لسه فاضي", RED, at(u, .5, .5), 24); }, { tr: "fade" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d) { return pp() + IA.storeJar(220, 450, 1, { k: .08 + .8 * at(u, .3, d - .6) }) + IA.calendar(470, 330, .85, { red: [], title: "٣ شهور" }) + chip("مخزون الحديد", 220, 160, BROWN, 1); });
// 21 · bottom line
function chain(n, u) { var items = [["حديد قليل", RED], ["دليفري أقل", BROWN], ["أكسجين مبيوصلش", BLUE], ["والجسم ينهج", ORANGE]], s = "";
  for (var i = 0; i < n; i++) s += chip(items[i][0], 320, 200 + i * 130, items[i][1], i === n - 1 ? at(u, .05, .3) : 1, 26) + (i ? draw("M320 " + (200 + i * 130 - 100) + " L320 " + (200 + i * 130 - 40), i === n - 1 ? at(u, 0, .3) : 1, INK, 3) : ""); return s; }
shot(21, still(W[0], W[1], W[2]), function (u) { return pp() + IA.scooter(330, 420, .6, { rider: 1, speed: .3, lines: false }); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u) { return pp() + chain(1, u); }, { tr: "fade" });
shot([21, 2], still(W[0], W[1], W[2]), function (u) { return pp() + chain(2, u); });
shot([21, 3], still(W[0], W[1], W[2]), function (u) { return pp() + chain(3, u); });
shot([21, 4], still(W[0], W[1], W[2]), function (u) { return pp() + chain(4, u) + G('translate(520 690)', IA.breath(0, 0, .8, { dir: 1 })); });
// 22 · the odd fact: the oximeter reads 98
shot(22, still(W[0], W[1], W[2]), function (u) { return pp() + IA.oximeter(380, 380, 1.25, { val: Math.round(60 + 38 * at(u, .3, 1.6)) }); }, { tr: "fade" });
shot([22, 1], fly(W, [300, 320, 1.6], 1.8), function (u) { return pp() + IA.oximeter(380, 380, 1.25, {}) + chip("طبيعي؟!", 320, 560, RED, at(u, .8, .3)); });
shot([22, 2], fly([300, 320, 1.6], W, 1.8), function (u) { return pp() + IA.oximeter(380, 380, 1.25, {}) + chip("طبيعي؟!", 320, 620, RED, 1) + chip("وإنت عندك أنيميا", 320, 710, DARK, at(u, .4, .3)); });
// 23 · it measures how full the bikes are, not how many
shot(23, still(W[0], W[1], W[2]), function (u) { return pp() + IA.scooter(200, 320, .5, { rider: 1, order: 1 }) + IA.scooter(450, 320, .5, { rider: 1, order: 1 }) + chip("الاتنين شايلين = 98٪", 320, 480, GREEN, at(u, .4, .3)); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u) { return pp() + IA.scooter(200, 320, .5, { rider: 1, order: 1 }) + IA.scooter(450, 320, .5, { rider: 1, order: 1 }) + chip("الاتنين شايلين = 98٪", 320, 480, GREEN, 1) + chip("بس هما اتنين بس!", 320, 580, RED, at(u, .1, .3)); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  var zk = ease((t - 1.8) / 1.8), zs = 1 + .35 * zk;
  if (li === 0) s += G('translate(-16 -60) scale(.95) translate(' + f(300 * (1 - zs)) + ' ' + f(400 * (1 - zs)) + ') scale(' + f(zs) + ')', room() + '<path d="M250 64 A46 46 0 0 1 273 70" stroke="' + RED + '" stroke-width="8" fill="none" opacity=".75"/>' + chip("كل ٥ دقايق!", 250, 196, RED, 1));
  else if (li === 1) s += G('translate(-16 -40) scale(.95)', chestLungs() + label(320, 420, 520, 380, "الهوا داخل", GREEN, 1, 24));
  else s += G('translate(-16 -80) scale(.95)', face(320, 300, 5.2, { eyes: .55, brows: "worried", mouth: "open", look: [.2, -.2] }) + meter(210, 690, .22 + .04 * Math.sin(t * 2), "الأكسجين اللي واصل لجسمك") + chip("؟!", 500, 110, RED, 1));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + IA.lungs(70, 150, .16, { air: 1 }); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + IA.lungs(80, 140, .26, { air: 1 }) + IA.rbc(220, 150, 46, { tilt: .3, o2: 4, spin: t }) + IA.hemoglobin(340, 140, .5, {}) + IA.oximeter(500, 150, .42, {}) +
    callout("1", 80, 40, ease(u / .3)) + callout("2", 220, 70, ease(u / .3 - .5)) + callout("3", 340, 40, ease(u / .3 - 1)) + callout("4", 520, 60, ease(u / .3 - 1.5));
};
