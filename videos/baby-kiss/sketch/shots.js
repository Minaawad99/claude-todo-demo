// ── «بوسة البيبي» — shots. Drawings in draw.js (BK.*, traced from real photos, see ../refs/SOURCES.md), people from the
// shared person kit, the nursing mother a free Pixabay vector with the mask drawn on. Camera: the «طب إزاي؟» move — dead
// still on a drawing, then an eased ~1.8 s fly onto the part being talked about and back out. Life: the baby breathes,
// the virions turn, the nerve glows, the tap drips, the fire flickers.
var Z = BK;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function box(x, y, w, h, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "bx" + (++CLIPN);
  return G('translate(' + f(x + w / 2) + ' ' + f(y + h / 2) + ') scale(' + f(k) + ') translate(' + f(-w / 2) + ' ' + f(-h / 2) + ')', '<clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>'); }
var RED = "#c0392b";

// the kiss: grandma with a cold sore kissing the sleeping newborn (drawn for the hook, panel 1)
function kiss(sore) { return Z.grandma(-60, 30, .8, { sore: sore, part: "back" }) + Z.babyHead(512, 432, 1.05, {}) + Z.grandma(-60, 30, .8, { sore: sore, part: "front" }); }
function kissInset(k) {
  var t = window.__t, v = "";
  [[170, 548, 20], [212, 600, 18], [132, 622, 16], [232, 660, 15], [80, 680, 14]].forEach(function (p, i) { v += Z.virion(p[0] + 6 * Math.sin(t + i), p[1] + 6 * Math.cos(t * .8 + i), p[2], { rot: t * 20 + i * 40 }); });
  var g = '<circle cx="150" cy="610" r="128" fill="#f3c9ad" stroke="#2a2016" stroke-width="3"/><clipPath id="hk1"><circle cx="150" cy="610" r="125"/></clipPath><g clip-path="url(#hk1)">' +
    '<rect x="0" y="470" width="300" height="120" fill="url(#bklip)"/><path d="M20 590 C80 580 200 600 290 586" stroke="#2a2016" stroke-width="2" fill="none"/>' +
    '<rect x="0" y="592" width="300" height="160" fill="#f3c9ad"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<path d="M' + (20 + i * 38) + ' 600 q10 20 0 50" stroke="#d9a184" stroke-width="2" fill="none"/>'; }).join("") +
    Z.vesicle(110, 560, 22) + v + '</g>';
  return G('translate(150 610) scale(' + f(pop(k)) + ') translate(-150 -610)', g);
}
// three women lean over the crib to kiss (panel 4)
function family(t) {
  var P = function (x, hair, shirt, turn, mouth, lean) { return PERSON.front({ x: x, y: 560, s: 1.35, lean: lean, outfit: { base: "woman", colors: { hair: hair, hairL: hair === "#b9b4ad" ? "#e6e2db" : "#7a5238", shirt: shirt, shirtD: shirt } }, head: { turn: turn, tilt: 14 + 3 * Math.sin(t + x) }, face: { eyes: .55, mouth: mouth, brows: "raised" }, arms: [{ to: [x - 40, 600], hand: "open", straight: true }, { to: [x + 40, 600], hand: "open", straight: true }] }).svg; };
  var crib = '<rect x="40" y="640" width="560" height="150" fill="#e9dcc4" stroke="#2a2016" stroke-width="2.4"/>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return '<rect x="' + (52 + i * 52) + '" y="640" width="12" height="150" fill="#d4b98f" stroke="#2a2016" stroke-width="1.6"/>'; }).join("") + '<rect x="30" y="628" width="580" height="22" rx="8" fill="#c9a77c" stroke="#2a2016" stroke-width="2.4"/>';
  return P(130, "#b9b4ad", "#7d5a78", .5, "o", 12) + P(320, "#3b2519", "#4a6f8a", 0, "o", 0) + P(510, "#5a3a24", "#d79b8e", -.5, "o", -12) + crib + Z.babyHead(330, 640, .42, {});
}
function heart(x, y, k) { k = pop(k); if (k <= 0) return ""; return '<path transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(1.6 * k) + ')" d="M0 8 C-14 -6 -10 -18 0 -10 C10 -18 14 -6 0 8 Z" fill="#c0392b" stroke="#2a2016" stroke-width="1.4"/>'; }
// three adults, two carrying the virus (panel 6)
function adults(t, k1, k2) {
  var A = function (x, o) { return PERSON.front(Object.assign({ x: x, y: 640, s: 1.3, head: { turn: .15 * Math.sin(t * .7 + x) }, face: { eyes: 1, mouth: "smile" } }, o)).svg; };
  var mark = function (x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ')', '<circle r="34" fill="#f3e3d6" stroke="#c0392b" stroke-width="3"/>' + Z.virion(0, 0, 20, { rot: t * 30 })); };
  return A(115, { outfit: "office" }) + A(320, { outfit: "woman" }) + A(525, { outfit: "casual", face: { eyes: 1, mouth: "neutral" } }) + mark(115, 140, k1) + mark(320, 140, k2) + chip("سليم", 525, 140, OLIVE, k2);
}
function nerve(o) { return Z.headNerve(320, 400, 1.22, o); }
function zzz(k) { return G("", '<text x="410" y="340" style="font:800 30px \'Noto Serif\';fill:#4a6f8a">z<tspan dy="-12" font-size="24">z</tspan><tspan dy="-10" font-size="18">z</tspan></text>', clamp(k)); }
function sunIcon(t) { return '<circle cx="55" cy="55" r="22" fill="#f6b632" stroke="#2a2016" stroke-width="2"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i * Math.PI / 4 + t * .5; return '<path d="M' + f(55 + Math.cos(a) * 30) + ' ' + f(55 + Math.sin(a) * 30) + ' L' + f(55 + Math.cos(a) * 44) + ' ' + f(55 + Math.sin(a) * 44) + '" stroke="#e08a2a" stroke-width="4" stroke-linecap="round"/>'; }).join(""); }
function defence(t) {
  return Z.wcell(220 + 6 * Math.sin(t), 300, 90) + Z.wcell(450, 420 + 6 * Math.sin(t * .8), 80) + Z.wcell(260, 560, 70) + Z.virion(360, 290, 22, { dim: 1, rot: t * 10 }) + Z.virion(340, 520, 20, { dim: 1, rot: -t * 10 }) +
    [[380, 250, -30], [400, 300, 40], [330, 250, 10], [320, 330, -60], [370, 480, 30], [300, 500, -20], [380, 560, 70]].map(function (p, i) { return Z.antibody(p[0] + 4 * Math.sin(t * 1.3 + i), p[1], 1, p[2] + 8 * Math.sin(t + i)); }).join("");
}
function weak(t) {
  return Z.wcell(160, 220, 45, {}) + [[300, 200], [360, 260], [420, 210], [330, 330], [460, 320], [390, 400], [270, 420], [480, 450], [350, 480], [420, 520]].map(function (p, i) { return Z.virion(p[0] + 8 * Math.sin(t * .9 + i), p[1] + 8 * Math.cos(t * .7 + i), 22, { rot: i * 20 + t * 25 }); }).join("");
}
function icons(n8) { var g = ""; for (var i = 0; i < 10; i++) g += Z.babyIcon(95 + (i % 5) * 112, 260 + Math.floor(i / 5) * 230, .26, i < n8); return g; }
function noKiss(k) { k = pop(k); if (k <= 0) return ""; return G('translate(455 300) scale(' + f(k) + ') translate(-455 -300)', '<circle cx="455" cy="300" r="92" fill="#eee5d0" stroke="#c0392b" stroke-width="12"/>' + Z.lips(455, 300, .17, { bare: 1 }) + '<circle cx="455" cy="300" r="92" fill="none" stroke="#c0392b" stroke-width="12"/><path d="M390 235 L520 365" stroke="#c0392b" stroke-width="12"/>'); }
function washHands(t) {
  var bub = [0, 1, 2, 3, 4].map(function (i) { var p = (t * .4 + i / 5) % 1; return '<circle cx="' + f(90 + i * 18 + 6 * Math.sin(t * 2 + i)) + '" cy="' + f(190 - p * 60) + '" r="' + (8 + i % 3 * 3) + '" fill="#fff" stroke="#8fb3c9" stroke-width="1.5" opacity="' + f(1 - p) + '"/>'; }).join("");
  var rub = 6 * Math.sin(t * 6);
  return Z.faucet(230, 70, .42, {}) + PERSON.hand([70 + rub, 230], -1.35, "open", 1, 2.6) + PERSON.hand([150 - rub, 236], -1.8, "open", -1, 2.6) + bub;
}
var MUM = { S: .56, X: 4, Y: 64 };
function mum(t, maskK) {
  var b = 2 * Math.sin(t * 1.4), mx = MUM.X + 800 * MUM.S, my = MUM.Y + 384 * MUM.S;
  return '<ellipse cx="330" cy="770" rx="260" ry="18" fill="#2a2016" opacity=".12"/>' + G('translate(0 ' + f(b) + ')', '<image href="../img/bf-hijab-pixabay.png" x="' + MUM.X + '" y="' + MUM.Y + '" width="' + f(1139 * MUM.S) + '" height="' + f(1280 * MUM.S) + '"/>' +
    G('rotate(-12 ' + f(mx) + ' ' + f(my) + ')', Z.mask(mx, my - (1 - clamp(maskK)) * 30, 94), clamp(maskK)));
}
var MX = MUM.X + 800 * MUM.S, MY = MUM.Y + 384 * MUM.S;

// 4 · «طب إيه اللي ممكن يكون في بوسة؟» — the kiss, a question mark
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kiss(0) + q(560, 200, at(u, .3, .3)); });
// 5 · the herpes virus, cut open; the same one that makes the cold sore
shot(5, fly([320, 393, 1.0], [320, 390, 1.15], 1.8), function (u, d, t) {
  return pp() + Z.virion(320, 390, 210, { cut: 1, rot: 8 + t * 4 }) + label(320, 182, 470, 90, "الغلاف", OLIVE, at(u, .3, .5), 24) + label(232, 168, 120, 130, "بروتينات بارزة", ORANGE, at(u, .6, .5), 22) + label(330, 330, 520, 640, "الكبسولة", ORANGE, at(u, .9, .5), 24) + label(300, 400, 140, 680, "المادة الوراثية", BLUE, at(u, 1.2, .5), 22);
}, { tr: "in" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.lips(320, 400, .78, { sore: at(u, .1, 1) }) + label(330, 300, 480, 120, "الشفايف", OLIVE, at(u, .2, .5), 24); }, { tr: "out" });
shot([5, 2], fly(W, [200, 440, 1.7], 1.8), function (u, d, t) { return pp() + Z.lips(320, 400, .78, { sore: 1 }) + label(160, 400, 140, 560, "فقاقيع مية", RED, at(u, 1.2, .5), 22); });
// 6 · two in three adults carry it, and most don't know
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + adults(t, at(u, .3, .4), at(u, .8, .4)) + chip("2 من كل 3", 320, 50, RED, at(u, 1.2, .3), 26); }, { tr: "out" });
shot([6, 1], fly(W, [220, 300, 1.35], 1.8), function (u, d, t) { return pp() + adults(t, 1, 1) + chip("2 من كل 3", 320, 50, RED, 1, 26) + q(220, 260, at(u, 1.0, .3), 90); });
// 7 · «طب هو مستخبي فين؟» — an adult head
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nerve({}) + q(130, 210, at(u, .2, .3)); });
// 8 · inside a nerve in the face, next to the ear… asleep
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nerve({ sleep: 1, glow: at(u, .1, .8) }) + label(548, 330, 520, 100, "العصب الخامس", OLIVE, at(u, .4, .5), 24); });
shot([8, 1], fly(W, [370, 390, 1.6], 1.8), function (u, d, t) { return pp() + nerve({ sleep: 1, glow: 1 }) + label(369, 393, 395, 245, "العقدة العصبية", ORANGE, at(u, 1.0, .5), 22); });
shot([8, 2], still(370, 390, 1.6), function (u, d, t) { return pp() + nerve({ sleep: 1, glow: 1 }) + label(369, 393, 395, 245, "العقدة العصبية", ORANGE, 1, 22) + zzz(at(u, .1, .5)); });
// 9 · now and then — tiredness, fever or sun — it wakes and runs down to the lips
shot(9, fly([370, 390, 1.6], W, 1.8), function (u, d, t) { return pp() + nerve({ sleep: 1, glow: 1 }) + box(20, 600, 120, 150, Z.thermo(60, 75, .45, 20), at(u, .3, .4)); });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nerve({ sleep: 1, glow: 1 }) + box(20, 600, 120, 150, Z.thermo(60, 75, .45, 20), 1) + box(150, 640, 110, 110, sunIcon(t), at(u, .4, .4)); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + nerve({ travel: .5 * at(u, 0, d) }) + box(20, 600, 120, 150, Z.thermo(60, 75, .45, 20), 1) + box(150, 640, 110, 110, sunIcon(t), 1); });
shot([9, 3], camPath(W, [[.2, 1.8, [470, 520, 1.5]]]), function (u, d, t) { return pp() + nerve({ travel: .5 + .4 * at(u, 0, 1.2), sore: at(u, 1.0, .8) }) + label(565, 556, 500, 680, "حباية", RED, at(u, 1.4, .5), 24); });
// 10 · sometimes with no sore at all… like a closed tap that still drips
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.lips(320, 380, .78, { shed: at(u, .2, 1) }); }, { tr: "fade" });
shot([10, 1], fly(W, [320, 360, 1.2], 1.8), function (u, d, t) { return pp() + Z.lips(320, 380, .78, { shed: 1 }) + label(240, 360, 330, 620, "فيروس من غير حباية", ORANGE, at(u, .4, .5), 22) + cross(470, 200, .9, at(u, .8, .6)); });
shot([10, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.faucet(430, 300, 1.1, {}); }, { tr: "fade" });
shot([10, 3], fly(W, [260, 440, 1.5], 1.8), function (u, d, t) { return pp() + Z.faucet(430, 300, 1.1, {}) + chip("بتنقط", 300, 600, BLUE, at(u, .6, .3)); });
// 11 · the link-in-bio hook: the drawing blurs, a phone comes up, a finger taps the link
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(Z.faucet(430, 300, 1.1, {}), u, { phase: "in" }); });
// 12 · back to the baby: the phone drops away. «So why the baby?»
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(Z.babyHead(330, 400, 1.0, {}), u, { phase: "out" }); });
shot([12, 1], fly(W, [330, 380, 1.15], 1.8), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, {}) + q(560, 640, at(u, .2, .3)); });
// 13 · your body has an army that knows the virus and puts it out
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.front({ x: 320, y: 610, s: 2.0, outfit: "womanCasual", face: { eyes: 1, mouth: "smile" }, head: { turn: .1 * Math.sin(t * .6) } }).svg + chip("جسمك", 320, 70, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + defence(t) + label(220, 300, 190, 130, "كرات بيضا", BLUE, at(u, .2, .5), 24) + label(400, 300, 470, 150, "أجسام مضادة", BLUE, at(u, .6, .5), 22); }, { tr: "in" });
shot([13, 2], fly(W, [360, 420, 1.4], 1.8), function (u, d, t) { return pp() + defence(t) + chip("اتطفى", 340, 700, OLIVE, at(u, .8, .3)) + check(470, 700, .6, at(u, 1.1, .5), OLIVE); });
// 14 · like a spark falling on a wet floor
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.wetFloor(-160, 30, 1.5, { out: .05 }); }, { tr: "fade" });
shot([14, 1], fly(W, [335, 360, 1.5], 1.8), function (u, d, t) { return pp() + Z.wetFloor(-160, 30, 1.5, { out: at(u, .2, 1.4) }) + chip("أرض مبلولة", 335, 560, BLUE, at(u, .4, .3)); });
// 15 · but the baby's immunity is still new, still learning
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, {}) + chip("مناعة جديدة", 320, 80, ORANGE, at(u, .3, .3)); }, { tr: "fade" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + weak(t) + label(160, 220, 230, 100, "كرات بيضا قليلة", BLUE, at(u, .2, .5), 22); }, { tr: "in" });
// 16 · so that spark falls on dry paper… and catches fire
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.paperFire(-110, 80, 1.35, { fire: 0 }); }, { tr: "fade" });
shot([16, 1], fly(W, [320, 430, 1.25], 1.8), function (u, d, t) { return pp() + Z.paperFire(-110, 80, 1.35, { fire: .15 * at(u, .3, 1) }) + chip("ورق ناشف", 320, 680, ORANGE, at(u, .3, .3)); });
shot([16, 2], still(320, 430, 1.25), function (u, d, t) { return pp() + Z.paperFire(-110, 80, 1.35, { fire: .15 + .85 * at(u, 0, .8) }); });
// 17 · the virus can reach the liver and the brain within days
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyBody(330, 430, .62, { spread: .4 * at(u, .1, d) }); }, { tr: "fade" });
shot([17, 1], camPath(W, [[.1, 1.8, [340, 470, 1.25]]]), function (u, d, t) { return pp() + Z.babyBody(330, 430, .62, { spread: .4 + .6 * at(u, 0, 1.6) }) + label(330, 600, 520, 700, "الكبد", RED, at(u, .6, .5), 24) + label(345, 330, 450, 270, "المخ", RED, at(u, 1.1, .5), 24); });
// 18 · untreated, more than 8 in 10 babies die
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + icons(0) + chip("لو اتنشر ومتعالجش", 320, 80, RED, at(u, .2, .3)); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + icons(Math.min(8, Math.floor(at(u, .1, 1.6) * 8.99))) + chip("لو اتنشر ومتعالجش", 320, 80, RED, 1) + bigNum("8/10", "", 320, 740, at(u, 1.2, .4), RED, 60); });
shot([18, 2], fly(W, [320, 420, 1.12], 1.8), function (u, d, t) { return pp() + icons(8) + chip("لو اتنشر ومتعالجش", 320, 80, RED, 1) + bigNum("8/10", "", 320, 740, 1, RED, 60); });
// 19 · rare cases… but the risk is highest in the first 6 weeks
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, {}) + chip("نادرة", 320, 90, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.calendar(320, 420, 1.12, { fill: at(u, .1, d) }); }, { tr: "fade" });
shot([19, 2], fly(W, [320, 460, 1.2], 1.8), function (u, d, t) { return pp() + Z.calendar(320, 420, 1.12, { fill: 1 }) + chip("أول 6 أسابيع = 42 يوم", 320, 735, RED, at(u, .3, .3)); });
// 20 · «طب أعمل إيه؟»
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, {}) + q(560, 640, at(u, .1, .3)); }, { tr: "fade" });
// 21 · no kisses on the face for anyone; whoever holds him washes their hands first
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(280, 400, .9, {}) + noKiss(at(u, .3, .4)) + chip("لأي حد", 455, 450, RED, at(u, 1.0, .3)); });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + PERSON.front({ x: 320, y: 610, s: 2.0, outfit: "casual", face: { eyes: 1, mouth: "smile" }, arms: [{ to: [280, 470], hand: "open" }, { to: [360, 470], hand: "open" }] }).svg + chip("اللي يشيله", 320, 70, OLIVE, at(u, .2, .3)); }, { tr: "fade" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + box(70, 160, 500, 380, G('scale(1.55)', washHands(t)), 1) + chip("يغسل إيده الأول", 320, 640, BLUE, at(u, .3, .3)); }, { tr: "fade" });
// 22 · the myth: a kiss on the hand is fine… no, the baby puts his hand in his mouth and eyes
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyFist(320, 420, 1.6, {}) + chip("بوسة على الإيد", 320, 120, INK, at(u, .2, .3)); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyFist(320, 420, 1.6, { virus: at(u, .3, .6) }) + chip("بوسة على الإيد", 320, 120, INK, 1) + check(500, 120, .7, at(u, .6, .5), OLIVE); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyFist(320, 420, 1.6, { virus: 1 }) + chip("بوسة على الإيد", 320, 120, INK, 1) + cross(500, 120, .8, at(u, 0, .5)); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(380, 390, 1.0, { mouth: .3 }) + Z.babyFist(186 + 10 * at(u, 0, 1), 470 - 20 * at(u, 0, 1), 1.1, { virus: 1 }); }, { tr: "fade" });
shot([22, 4], fly(W, [300, 440, 1.4], 1.8), function (u, d, t) { return pp() + Z.babyHead(380, 390, 1.0, { mouth: .3 }) + Z.babyFist(196, 450, 1.1, { virus: 1 }) + label(230, 500, 120, 660, "فيروس على إيده", ORANGE, at(u, .6, .5), 22); });
// 23 · if you get a sore: cover it, wear a mask, wash your hands… and keep breastfeeding
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.lips(320, 400, .78, { sore: 1 }) + G("", '<rect x="120" y="470" width="150" height="70" rx="14" fill="#e9c9a8" stroke="' + INK + '" stroke-width="2"/>' + [0, 1, 2, 3, 4].map(function (i) { return '<circle cx="' + (150 + i * 22) + '" cy="505" r="3" fill="#b98f6a"/>'; }).join(""), at(u, .4, .4)) + chip("غطيها", 320, 90, OLIVE, at(u, .5, .3)); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mum(t, at(u, .2, .6)) + label(MX + 30, MY + 4, 540, 420, "ماسك", BLUE, at(u, .7, .5), 24); }, { tr: "fade" });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + box(70, 160, 500, 380, G('scale(1.55)', washHands(t)), 1) + chip("اغسلي إيدك", 320, 640, BLUE, at(u, .3, .3)); }, { tr: "fade" });
shot([23, 3], fly([320, 393, 1.0], [360, 420, 1.15], 1.8), function (u, d, t) { return pp() + mum(t, 1) + label(MX + 30, MY + 4, 540, 420, "ماسك", BLUE, 1, 24) + chip("كملي رضاعة عادي", 160, 56, OLIVE, at(u, .3, .3)); }, { tr: "fade" });
// 24 · fever, stops feeding, blisters → the ER now
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, { flush: at(u, 0, 1) }) + Z.thermo(560, 300, .8, 25, "38.5°"); }, { tr: "fade" });
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, { flush: 1 }) + Z.thermo(560, 300, .8, 25, "38.5°") + chip("بطل يرضع", 160, 120, ORANGE, at(u, .2, .3)); });
shot([24, 2], fly(W, [330, 400, 1.3], 1.8), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, { flush: 1, blisters: at(u, .2, .6) }) + Z.thermo(560, 300, .8, 25, "38.5°") + chip("بطل يرضع", 160, 120, ORANGE, 1) + label(330, 380, 430, 650, "حبوب مية", RED, at(u, 1.0, .5), 22); });
shot([24, 3], fly([330, 400, 1.3], W, 1.8), function (u, d, t) { return pp() + Z.babyHead(330, 400, 1.0, { flush: 1, blisters: 1 }) + Z.thermo(560, 300, .8, 25, "38.5°") + chip("طوارئ فورًا", 320, 720, RED, at(u, .2, .3), 28); });
// 25 · bottom line: the virus hides, it doesn't have to show, the baby has no immunity yet… so no kisses
var RECAP = [["الفيروس مستخبي", BLUE], ["مش لازم يبان", BLUE], ["البيبي ملوش مناعة", ORANGE], ["بلاش بوس", RED]];
function recap(i, u0) { var s = ""; for (var k = 0; k <= i && k < RECAP.length; k++) s += chip(RECAP[k][0], 320, 470 + k * 74, RECAP[k][1], k === i ? at(u0, 0, .3) : 1, 26) + check(110, 470 + k * 74, .5, k === i ? at(u0, .2, .5) : 1, INK); return s; }
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 230, .62, {}); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 230, .62, {}) + recap(0, u); });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 230, .62, {}) + recap(1, u); });
shot([25, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 230, .62, {}) + recap(2, u); });
shot([25, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.babyHead(330, 230, .62, {}) + recap(3, u); });
// 26 · the strangest: most of us caught it as kids… from the kiss of someone who loved us
shot(26, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + family(t); }, { tr: "fade" });
shot([26, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kiss(0) + heart(470, 120, at(u, .3, .4)); }, { tr: "fade" });
shot([26, 2], fly(W, [330, 360, 1.2], 1.8), function (u, d, t) { return pp() + kiss(0) + heart(470, 120, 1) + heart(540, 190, at(u, .2, .4)) + heart(400, 80, at(u, .5, .4)); });

// ── opening card (the hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the kiss with the cold sore and the magnified virus crossing over. line 1: everyone who loves him. line 2: six weeks
  var s = Z.DEFS + '<rect width="608" height="660" fill="#eee5d0"/>';
  if (li === 0) s += G('translate(-16 -60) scale(.95)', kiss(1) + G("", '<circle cx="360" cy="322" r="16" fill="none" stroke="#c0392b" stroke-width="3"/>' + Z.line([[360, 330], [250, 520]], INK, 1.6), clamp(t / .6)) + kissInset(clamp((t - .4) / .6)));
  else if (li === 1) s += G('translate(-16 -80) scale(.95)', family(t) + heart(200, 140, 1) + heart(330, 110, 1) + heart(460, 140, 1));
  else s += G('translate(-16 -60) scale(.95)', Z.calendar(320, 400, 1.12, { fill: clamp((t - LN[2].start) / 2) }));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.babyHead(92, 112, .3, {}); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.virion(95, 140, 70, { rot: t * 10 }) + Z.headNerve(300, 150, .45, { glow: 1, sleep: 1 }) + Z.babyHead(500, 150, .55, {}) +
    callout("1", 40, 50, ease(u / .3)) + callout("2", 240, 40, ease(u / .3 - .5)) + callout("3", 440, 40, ease(u / .3 - 1));
};
