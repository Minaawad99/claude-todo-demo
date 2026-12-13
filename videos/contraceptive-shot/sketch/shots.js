// ── «حقنة منع الحمل بتعمل إيه في جسمك؟» — shots. Drawings in draw.js (CS.*, traced from real photos, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» move — dead still, then an eased ~1.8 s fly onto the part being
// talked about. The life is in the drawings: the tube's fimbriae sway, the signal flows, crystals melt, the people breathe.
var Z = CS, CO = Z.C, PK = PERSON;
var PURPLE = "#7a5a9a", RED = "#b8434d";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chipK(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', Z.chip(x, y, txt, col, sz)); }
function crossK(x, y, r, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', Z.cross(x, y, r)); }
function checkK(x, y, r, k, col) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', Z.check(x, y, r, col)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function zz(x, y, k) { return G("", '<text x="' + f(x) + '" y="' + f(y + 4 * Math.sin(window.__t * 2)) + '" style="font:800 30px \'Noto Serif\';fill:#4a6f8a">z<tspan dy="-12" font-size="22">z</tspan><tspan dy="-10" font-size="16">z</tspan></text>', clamp(k == null ? 1 : k)); }

// the brain → ovary picture (pituitary at about (282, 241), right ovary at about (469, 602))
var BR = [320, 393, 1], PIT = [300, 270, 1.6], OV = [440, 560, 1.6];
function brainOv(o) { o = o || {};
  return Z.place(320, 210, .62, Z.brain({ hl: o.hl, signal: o.signal || 0, stop: o.stop })) +
    G("", Z.arrow([[282, 250], [300, 340], [470, 470]], o.stop ? "#b9b2a3" : BLUE, 4, "10 8"), o.arrow == null ? 1 : o.arrow) +
    Z.uterusAt(300, 600, .95, { egg: o.egg || 0, ovaryRing: o.ring, sleep: o.sleep }); }
// a vein with hormone molecules floating in it
function veinH(n, n2) { return Z.place(320, 430, 1.15, Z.vessel({ n: n, n2: n2 || 0 })); }
// the muscle under the skin, with the depot of crystals
var MB = [300, 420, 1.15];
function muscle(o) { return Z.place(MB[0], MB[1], MB[2], Z.muscleBlock(o)); }
// months strip: 12 boxes, w 42, from x 46
function strip(y, marks, n) { return Z.place(46, y, 1, Z.months({ n: 12, w: 42, marks: (marks || []).slice(0, n == null ? 12 : n) })); }
var IRREG = ["spot", "drop", "spot", "spot", "none", "spot", "none", "none", "spot", "none", "none", "none"], MONTHLY = Array(12).fill("drop");
// the mother feeding her baby (person kit)
function mother(o) { o = o || {}; var w = PK.front({ x: 320, y: 560, s: 1.3, outfit: "woman", legs: "stand", head: { tilt: 10 + 2 * Math.sin(window.__t * 1.1), turn: -.2, nod: .25 }, face: { eyes: .45, look: [-.4, .8], mouth: "smile", brows: "neutral" },
    arms: [{ to: [335, 468], bend: -1, hand: "fist" }, { to: [345, 470], bend: 1, hand: "relaxed" }] });
  return w.svg + Z.place(318, 478, .95, Z.baby({ suck: true })) + PK.hand([300, 506], -.3, "relaxed", 1, 1.3) + PK.hand([372, 466], -2.6, "relaxed", -1, 1.3); }
// fertility-return chart
function fertChart(kM, kQ) { var s = '<g data-flat="1"><path d="M60 560 H600" stroke="#2a2016" stroke-width="2"/>' +
    [0, 2, 4, 6, 8, 10, 12].map(function (m) { var x = 60 + m * 45; return '<path d="M' + x + ' 552 V568" stroke="#2a2016" stroke-width="2"/><text x="' + x + '" y="596" text-anchor="middle" style="font:700 20px \'Noto Sans\';fill:#2a2016">' + m + '</text>'; }).join("") +
    '<text x="330" y="630" text-anchor="middle" style="font:800 20px \'Noto Sans Arabic\';fill:#6d6a64">شهور بعد آخر حقنة</text>';
  if (kM > 0) s += '<rect x="60" y="250" width="' + f(70 * kM) + '" height="60" rx="8" fill="#8a63a8" stroke="#2a2016" stroke-width="2"/>';
  if (kQ > 0) s += '<rect x="60" y="400" width="' + f(450 * kQ) + '" height="60" rx="8" fill="#bd552f" stroke="#2a2016" stroke-width="2"/>';
  return s + '</g>'; }
// the self-injection at home
function selfShot(sq, inset) {
  return '<path d="M-20 300 Q320 210 660 290 L660 800 L-20 800 Z" fill="#eec1a3" stroke="#2a2016" stroke-width="2.4"/><path d="M-20 300 Q320 210 660 290 L660 800 L-20 800 Z" fill="url(#csv)"/>' +
    '<ellipse cx="200" cy="470" rx="13" ry="20" fill="#c98a72" stroke="#2a2016" stroke-width="2"/><path d="M193 460 q8 12 0 22" stroke="#a86a52" stroke-width="2" fill="none"/>' +
    Z.solid([[300, 420], [360, 376], [430, 370], [480, 400], [470, 440], [380, 446]], "#f1c7ab", 2.2) + Z.line([[330, 430], [400, 404], [460, 420]], "#d39c7e", 2) +
    Z.place(392, 382, 1.25, Z.bubbleInjector({ squeeze: sq }), 45) + G('translate(' + f(-3 * sq) + ' ' + f(4 * sq) + ')', PK.handTap([300, 292], .8, 1.0, { sleeve: "#e9d6c3", colors: { skin: "#e0a98a" } })) +
    (inset > 0 ? G('translate(150 650) scale(' + f(pop(inset)) + ') translate(-150 -650)', '<circle cx="150" cy="650" r="118" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="ins18"><circle cx="150" cy="650" r="115"/></clipPath><g clip-path="url(#ins18)">' + Z.place(150, 700, .62, Z.muscleBlock({ needle: "sc" })) + '</g>') + Z.line([[262, 610], [370, 440]], "#2a2016", 1.6) : ""); }
function pulse(t, a, s) { return (a || .25) * (.5 + .5 * Math.sin(t * (s || 3))); }


// ── helpers for the new scenes ──
// the side cut through the pelvis (traced, see draw.js pelvisSide); key points on the panel:
var PV = [320, 393, 1], CERV = [372, 410, 1.8], LINV = [300, 350, 1.7], OVV = [262, 275, 1.9];
function pel(o) { return Z.place(-5, -20, .92, Z.pelvisSide(o)); }
function pt(x, y) { return [x * .92 - 5, y * .92 - 20]; }
// the shot in the upper arm: gloved fingertip on the plunger (liquid: milky = 3-month, oil = monthly)
// the shot in her bare arm, the injection point at panel (ix, iy): the needle slides in and vanishes under the skin (ins),
// then the gloved thumb presses the plunger (pk)
function armAt(ix, iy, s, liq, ins, pk, ss, hs) { var X = ix - Z.ARM_IP[0] * s, Y = iy - Z.ARM_IP[1] * s, a = -6 * Math.PI / 180, d = (-18 + 40 * ins) * ss / .7, tx = ix + Math.cos(a) * d, ty = iy + Math.sin(a) * d;
  return Z.place(X, Y, s, Z.armShot({ depot: .5 * pk, ins: ins })) + Z.outsideArm(X, Y, s, Z.syringeAt(tx, ty, ss, -6, { liquid: liq, fill: .55, push: .35 * pk }) +
    PK.handTap([tx - 222 * ss / .7 + 14 * pk, ty + 30 * ss / .7], -.1, 1.15 * hs, { sleeve: "#9fc6dc", colors: { skin: "#d9e6ee", skinD: "#9fb8c6" } })); }
function armScene(liq, push) { var p = push || 0; return armAt(386, 333, 1.15, liq, clamp(p / .35), clamp((p - .35) / .65), .7, 1); }
// what the lens shows: skin, fat and muscle turned so the skin faces the needle, the needle in the muscle letting the liquid out
function inMuscle(cx, cy, s, liq, inj, pk) { return Z.place(cx, cy, s, Z.muscleBlock({ needle: true, inject: inj, push: pk, liquid: liq, depot: inj * .9 }), -90); }
// a magnifier on a point, showing what is inside
function lens(cx, cy, r, inner, k, from) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "ln" + Math.round(cx) + Math.round(cy) + Math.round(r);
  return (from ? G("", Z.line([from, [cx - r * .7, cy + r * .7]], INK, 1.8), k) : "") + G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')',
    '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r + 5) + '" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r + 3) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>'); }
function molecules(cx, cy, r, n, col, n2, t) { var s = '<rect x="' + f(cx - r) + '" y="' + f(cy - r) + '" width="' + f(2 * r) + '" height="' + f(2 * r) + '" fill="#f3e4b0"/>';
  for (var i = 0; i < n + (n2 || 0); i++) { var a = i * 2.39 + t * .25, rr = r * (.2 + .7 * ((i * .37) % 1)); s += Z.steroid(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, .9, i < n ? col : CO.ESTR, i * 40 + t * 20); } return s; }
// the wall calendar
function cal(x, y, s, o) { return Z.place(x, y, s, Z.calendar(o)); }
var DROPS = { 3: "drop", 4: "drop", 5: "drop", 6: "drop" };
function marksIrr(seed) { var m = {}; [2, 9, 10, 17, 23, 28].forEach(function (d, i) { if ((d + seed) % 3) m[(d + seed * 5) % 30 + 1] = i % 2 ? "spot" : "drop"; }); return m; }
// a group of women (person kit), two of them lit up
function women(kHalf, t) { var s = "", xs = [110, 250, 390, 530], outs = ["womanCasual", "woman", "womanCasual", "woman"];
  for (var i = 0; i < 4; i++) { if (i % 2 === 0 && kHalf > 0) s += '<ellipse cx="' + xs[i] + '" cy="430" rx="80" ry="200" fill="' + ORANGE + '" opacity="' + f(.22 * kHalf) + '" filter="url(#csglow)"/>';
    s += PK.front({ x: xs[i], y: 520, s: .95, outfit: outs[i], legs: "stand", head: { tilt: 3 * Math.sin(t * 1.1 + i) }, face: { mouth: "smile", look: [i < 2 ? .3 : -.3, 0] }, arms: [{ rel: [-10, 150], hand: "relaxed" }, { rel: [10, 150], hand: "relaxed" }] }).svg; }
  return s; }

// 4 · «طب الحمل بيحصل إزاي أصلاً؟» — the pelvis cut from the side: where it all happens
shot(4, still(PV[0], PV[1], PV[2]), function (u, d, t) { var o = pt(282, 298), c = pt(340, 400);
  return pp() + pel({ lining: 1, hl: "ovary" }) + label(o[0], o[1], 120, 120, "المبيض", OLIVE, at(u, .2, .4), 22) + label(c[0], c[1], 150, 690, "الرحم", ORANGE, at(u, .5, .4), 22); });
// 5 · every month the brain signals the ovary, and an egg comes out
shot(5, still(BR[0], BR[1], BR[2]), function (u, d, t) { return pp() + brainOv({ arrow: 0 }) + label(282, 241, 470, 110, "كل شهر", ORANGE, at(u, 0, .4), 22); }, { tr: "out" });
shot([5, 1], camPath(BR, [[.0, 1.4, PIT], [1.5, 1.4, BR]]), function (u, d, t) { return pp() + brainOv({ hl: true, signal: at(u, .2, .8), arrow: at(u, 1.3, .6) }) + label(282, 241, 290, 330, "الغدة النخامية", BLUE, at(u, .4, .4), 18) + label(390, 400, 520, 330, "إشارة", BLUE, at(u, 1.6, .4), 21); });
shot([5, 2], fly(BR, OV, 1.4), function (u, d, t) { return pp() + brainOv({ signal: 1, egg: .02 + .5 * at(u, .3, 1.6), ring: true }) + label(475, 590, 540, 720, "بويضة", ORANGE, at(u, .5, .4), 21); });
// 6 · the shot has a hormone like progesterone, the one that rises in pregnancy
shot(6, still(320, 393, 1), function (u, d, t) { return pp() + armScene(CO.MILKY, at(u, .2, 1.2)) + label(384, 330, 300, 120, "هرمون", ORANGE, at(u, .4, .4), 24); }, { tr: "in" });
shot([6, 1], still(320, 393, 1), function (u, d, t) { return pp() + armScene(CO.MILKY, 1) + lens(220, 170, 115, molecules(220, 170, 115, 7, CO.HORM, 0, t), at(u, 0, .5), [384, 330]) + label(250, 62, 360, 46, "شبه البروجسترون", ORANGE, at(u, .4, .4), 22); });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { var n = Math.round(3 + 9 * at(u, .1, 1.3));
  return pp() + veinH(n) + label(240, 470, 160, 640, "الدم", RED, at(u, .2, .4), 22) + label(400, 420, 470, 180, "بيعلى في الحمل", ORANGE, at(u, .3, .4), 22) + G("", '<path d="M520 300 V180 M500 205 L520 180 L540 205" stroke="' + ORANGE + '" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', at(u, .6, .3)); }, { tr: "out" });
// 7 · the brain sees it high in the blood, acts as if pregnant, stops the signal… no egg
shot(7, still(320, 330, 1.15), function (u, d, t) { var s = ""; for (var i = 0; i < 6; i++) { var a = i * 1.05 + t * .3; s += Z.steroid(320 + Math.cos(a) * 190, 250 + Math.sin(a) * 130, 1.1, CO.HORM); }
  return pp() + Z.place(320, 240, .85, Z.brain({ hl: true })) + G("", s, at(u, 0, .6)) + label(320 + 190 * Math.cos(t * .3), 250 + 130 * Math.sin(t * .3), 470, 600, "عالي في الدم", ORANGE, at(u, .3, .4), 22); });
shot([7, 1], still(320, 330, 1.15), function (u, d, t) { var s = ""; for (var i = 0; i < 6; i++) { var a = i * 1.05 + t * .3; s += Z.steroid(320 + Math.cos(a) * 190, 250 + Math.sin(a) * 130, 1.1, CO.HORM); }
  return pp() + Z.place(320, 240, .85, Z.brain({ hl: true })) + s + label(300, 200, 260, 600, "فاكر إن فيه حمل", PURPLE, at(u, 0, .4), 22); });
shot([7, 2], fly([320, 330, 1.15], BR, 1.2), function (u, d, t) { return pp() + brainOv({ signal: 1, stop: true, sleep: true }) + crossK(330, 360, 26, at(u, .6, .4)) + label(282, 241, 120, 140, "الإشارة وقفت", MUTE, at(u, .9, .4), 21); }, { tr: "out" });
shot([7, 3], fly(BR, OV, 1.2), function (u, d, t) { return pp() + brainOv({ signal: 1, stop: true, sleep: true }) + Z.cross(330, 360, 26) + zz(510, 540, at(u, .2, .4)) + crossK(470, 600, 18, at(u, .5, .4)) + label(470, 598, 540, 720, "مافيش بويضة", ORANGE, at(u, .7, .4), 21); });
// 8 · like an AC: once the room hits the temperature you set, it switches itself off
var ACV = [320, 280, 1.25];
function ac(on, temp) { return '<rect x="-300" y="-300" width="1240" height="820" fill="#efe7d6"/>' + Z.place(320, 200, 1.1, Z.acUnit({ on: on, temp: temp })); }
shot(8, still(ACV[0], ACV[1], ACV[2]), function (u, d, t) { return pp() + ac(1, "30°") + label(320, 250, 200, 420, "التكييف", BLUE, at(u, .1, .4), 22); }, { tr: "in" });
shot([8, 1], still(ACV[0], ACV[1], ACV[2]), function (u, d, t) { var tc = Math.round(30 - 4 * at(u, 0, 1.2)); return pp() + ac(1, tc + "°") + label(320, 280, 200, 420, "الأوضة بتبرد", BLUE, at(u, 0, .4), 22); });
shot([8, 2], fly(ACV, [500, 210, 1.9], 1.4), function (u, d, t) { var tc = Math.round(26 - 2 * at(u, 0, 1.0)); return pp() + ac(1, tc + "°") + label(517, 206, 540, 110, "٢٤°", ORANGE, at(u, 1.0, .4), 22); });
shot([8, 3], fly([500, 210, 1.9], W, 1.6), function (u, d, t) { return pp() + ac(0, "24°") + label(517, 206, 470, 380, "فصل لوحده", BLUE, at(u, .1, .4), 22) + Z.place(210, 600, .6, Z.brain({ signal: 1, stop: true })) + label(250, 600, 470, 640, "والمخ نفس الحكاية", ORANGE, at(u, .8, .4), 20); });
// 9 · thick cervical mucus blocks the way, and the lining gets thin (the side cut)
shot(9, still(PV[0], PV[1], PV[2]), function (u, d, t) { var v = pt(350, 690); return pp() + pel({ lining: 1, sperm: true, sleep: true }) + label(v[0], v[1] - 30, 140, 700, "الحيوانات المنوية", MUTE, at(u, .2, .4), 21); }, { tr: "out" });
shot([9, 1], fly(PV, CERV, 1.5), function (u, d, t) { var c = pt(410, 450); return pp() + pel({ lining: 1, sperm: true, sleep: true, mucus: at(u, .4, 1.2), hl: "cervix" }) + label(c[0], c[1], 390, 520, "إفرازات تقيلة", BLUE, at(u, 1.2, .4), 16); });
shot([9, 2], still(CERV[0], CERV[1], CERV[2]), function (u, d, t) { var c = pt(410, 450), x = pt(404, 500); return pp() + pel({ lining: 1, sperm: true, sleep: true, mucus: 1 }) + label(c[0], c[1], 390, 520, "إفرازات تقيلة", BLUE, 1, 16) + crossK(x[0], x[1], 14, at(u, .2, .4)); });
shot([9, 3], fly(CERV, LINV, 1.3), function (u, d, t) { var l = pt(330, 386); return pp() + pel({ lining: 1 - .75 * at(u, .3, 1.2), sleep: true, mucus: 1 }) + label(l[0], l[1], 200, 230, "بطانة رفيعة", ORANGE, at(u, 1.2, .4), 18); });
// 10 · the hook: blur, a phone in a hand, a finger taps the link in the bio (shared kit)
function hookScene() { return pel({ lining: .25, mucus: 1, sleep: true }); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(), u, { phase: "in" }); });
// 11 · back to the two shots: «so what's the difference?»
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(), u, { phase: "out" }); });
function twoShots(k) { return Z.vialAt(180, 330, 1.25, { liquid: CO.MILKY, settled: .25, text: "١٥٠ مجم", band: ORANGE }) + Z.syringeAt(500, 560, 1.0, 90, { liquid: CO.OIL, fill: .9, hub: "#9fc6dc" }) +
  label(180, 450, 120, 640, "الـ3 شهور", ORANGE, k, 24) + label(500, 380, 520, 120, "الشهر", PURPLE, k, 24); }
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + twoShots(at(u, 0, .4)) + q(340, 700, at(u, .3, .3), 110); }, { tr: "in" });
// 12 · the 3-month shot: progesterone only, in a big dose (drawn up from the vial)
shot(12, fly(W, [200, 360, 1.5], 1.4), function (u, d, t) { return pp() + twoShots(1); });
shot([12, 1], still(200, 360, 1.5), function (u, d, t) { return pp() + twoShots(1) + lens(250, 230, 70, molecules(250, 230, 70, 6, CO.HORM, 0, t), at(u, 0, .5), [180, 330]) + label(250, 300, 200, 470, "بروجسترون بس", ORANGE, at(u, .4, .4), 18); });
shot([12, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, d * .9);
  return pp() + Z.vialAt(320, 470, 1.2, { liquid: CO.MILKY, settled: .25 * (1 - k), text: "١٥٠ مجم", band: ORANGE, cap: false }) + Z.syringeAt(320, 300, 1.05, 90, { liquid: CO.MILKY, fill: .1 + .85 * k }) + label(380, 200, 520, 140, "جرعة كبيرة", ORANGE, at(u, .4, .4), 24); }, { tr: "out" });
// 13 · it sits in the muscle as tiny crystals that dissolve slowly
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + muscle({ needle: true, depot: at(u, .2, 1.2) }) + label(60, 255, 120, 110, "الجلد", "#a8655a", at(u, .1, .4), 21) + label(130, 520, 110, 690, "العضلة", "#8a3c32", at(u, .4, .4), 21); }, { tr: "in" });
shot([13, 1], fly(W, [310, 440, 1.7], 1.2), function (u, d, t) { return pp() + muscle({ needle: true, depot: 1 }) + label(310, 440, 520, 640, "بلورات الدوا", BLUE, at(u, .6, .4), 21); });
shot([13, 2], fly([310, 440, 1.7], W, 1.4), function (u, d, t) { return pp() + muscle({ depot: 1 - .2 * at(u, 0, d), release: .2 + .5 * at(u, 0, d) }) + label(300, 520, 470, 690, "شعيرة دموية", RED, at(u, .6, .4), 21) + label(300, 470, 520, 230, "بتدوب شوية بشوية", ORANGE, at(u, 1.0, .4), 21); });
// 14 · like an ice cube in a glass, it doesn't melt all at once
shot(14, still(320, 400, 1), function (u, d, t) { return pp() + Z.place(320, 400, 1.6, Z.glassIce({ melt: .05 + .1 * at(u, 0, d) })); }, { tr: "out" });
shot([14, 1], fly([320, 400, 1], [320, 330, 1.6], 1.4), function (u, d, t) { return pp() + Z.place(320, 400, 1.6, Z.glassIce({ melt: .15 + .1 * at(u, 0, d) })) + chipK("بالراحة", 320, 520, BLUE, at(u, .8, .3), 22); });
// 15 · the monthly shot: two hormones, progesterone and estrogen
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + armScene(CO.OIL, at(u, .2, 1.2)) + label(384, 330, 300, 120, "حقنة الشهر", PURPLE, at(u, .3, .4), 24); }, { tr: "in" });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + armScene(CO.OIL, 1) + lens(220, 170, 115, molecules(220, 170, 115, 4, CO.HORM, Math.round(4 * at(u, .3, .6)), t), at(u, 0, .5), [384, 330]) + label(250, 62, 360, 46, "هرمونين", ORANGE, at(u, .4, .4), 22); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + veinH(6, 6) + label(200, 420, 150, 200, "بروجسترون", ORANGE, at(u, 0, .4), 21) + label(420, 450, 500, 640, "إستروجين", PURPLE, at(u, .3, .4), 21); }, { tr: "out" });
// 16 · estrogen keeps the cycle regular: the lining builds and sheds, a period every month about on time
shot(16, still(LINV[0], LINV[1], 1.3), function (u, d, t) { var l = pt(330, 386); return pp() + pel({ lining: .6 + .4 * at(u, 0, d), bleed: at(u, d * .6, .4) }) + label(l[0], l[1], 240, 190, "الدورة", RED, at(u, .4, .4), 22); }, { tr: "in" });
shot([16, 1], still(320, 330, 1.25), function (u, d, t) { var n = Math.min(3, Math.floor(u / (d / 3))), fl = (u % (d / 3)) / (d / 3);
  return pp() + cal(320, 220, 1.3, { title: "شهر " + (n + 1), marks: DROPS, head: PURPLE, flip: n < 2 && fl > .75 ? (fl - .75) * 4 : 0, underTitle: "شهر " + (n + 2), underMarks: DROPS }); }, { tr: "out" });
shot([16, 2], still(320, 330, 1.25), function (u, d, t) { return pp() + cal(320, 220, 1.3, { title: "شهر 3", marks: DROPS, head: PURPLE }) + checkK(450, 160, 26, at(u, .1, .4)) + label(220, 340, 160, 120, "في ميعادها", OLIVE, at(u, .3, .4), 22); });
// 17 · the 3-month shot: irregular at first, then after a year about half stop bleeding
shot(17, still(LINV[0], LINV[1], 1.3), function (u, d, t) { var l = pt(330, 386); return pp() + pel({ lining: .45, bleed: .4 * at(u, .3, .5), sleep: true }) + label(l[0], l[1], 240, 190, "الـ3 شهور", ORANGE, at(u, .2, .4), 22); }, { tr: "in" });
shot([17, 1], still(320, 330, 1.25), function (u, d, t) { var n = Math.min(2, Math.floor(u / (d / 2))), fl = (u % (d / 2)) / (d / 2);
  return pp() + cal(320, 220, 1.3, { title: "شهر " + (n + 1), marks: marksIrr(n), head: ORANGE, flip: n < 1 && fl > .7 ? (fl - .7) / .3 : 0, underTitle: "شهر " + (n + 2), underMarks: marksIrr(n + 1) }) + label(170, 300, 140, 110, "بتتلخبط", ORANGE, at(u, .2, .4), 22); }, { tr: "out" });
shot([17, 2], still(320, 330, 1.25), function (u, d, t) { var fl = clamp(u / d * 1.2); return pp() + cal(320, 220, 1.3, { title: "شهر 12", head: ORANGE, flip: fl < 1 ? fl : 0, underTitle: "بعد سنة" }); });
shot([17, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + women(at(u, .2, .6), t) + label(110, 330, 250, 130, "حوالي النص", RED, at(u, .5, .4), 24) + Z.line([[250, 140], [390, 330]], INK, 1.6); }, { tr: "in" });
shot([17, 4], still(LINV[0], LINV[1], 1.3), function (u, d, t) { var l = pt(330, 386); return pp() + pel({ lining: .25, sleep: true }) + label(l[0], l[1], 240, 190, "الدورة وقفت", RED, at(u, .3, .4), 22); }, { tr: "out" });
// 18 · which one? breastfeeding → the 3-month shot; estrogen can reduce milk
var MOM = [330, 470, 1.55];
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + twoShots(1) + q(340, 700, at(u, .1, .3), 110); }, { tr: "out" });
shot([18, 1], still(MOM[0], MOM[1], MOM[2]), function (u, d, t) { return pp() + mother(); }, { tr: "in" });
shot([18, 2], still(MOM[0], MOM[1], MOM[2]), function (u, d, t) { return pp() + mother() + label(300, 470, 250, 380, "الـ3 شهور", ORANGE, at(u, 0, .4), 18) + checkK(210, 405, 12, at(u, .3, .4)); });
shot([18, 3], fly(MOM, [400, 360, 1.3], 1.2), function (u, d, t) { return pp() + mother() + Z.steroid(520, 260, 1.5 * pop(at(u, .3, .5)), CO.ESTR) + label(520, 290, 520, 380, "الإستروجين", PURPLE, at(u, .6, .4), 20); });
shot([18, 4], still(400, 360, 1.3), function (u, d, t) { var s = ""; for (var i = 0; i < 3; i++) { var p = ((t * .5 + i / 3) % 1); s += G("", Z.drop(360 - p * 10, 470 + p * 40, 5, "#fbf8f1"), (1 - p) * (1 - at(u, .2, .8))); }
  return pp() + mother() + s + Z.steroid(520, 260, 1.5, CO.ESTR) + crossK(520, 262, 30, at(u, .1, .4)) + label(345, 480, 520, 420, "اللبن يقل", BLUE, at(u, .5, .4), 20); });
// 19 · planning a pregnancy soon → the monthly shot; fertility comes back fast
shot(19, fly(PV, OVV, 1.4), function (u, d, t) { var o = pt(282, 298); return pp() + pel({ lining: 1, egg: .1 + .6 * at(u, .4, d), hl: "ovary" }) + label(o[0], o[1], 215, 190, "حمل قريب", OLIVE, at(u, .3, .4), 16); }, { tr: "out" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + armScene(CO.OIL, 1) + label(384, 330, 300, 120, "الشهر أحسن", PURPLE, at(u, 0, .4), 24) + checkK(240, 200, 22, at(u, .3, .4)); }, { tr: "in" });
shot([19, 2], still(320, 330, 1.25), function (u, d, t) { return pp() + cal(320, 220, 1.3, { title: "آخر حقنة", marks: { 8: "shot" }, head: PURPLE }) + label(240, 270, 170, 120, "آخر حقنة", PURPLE, at(u, .2, .4), 20); }, { tr: "out" });
shot([19, 3], still(320, 330, 1.25), function (u, d, t) { var fl = clamp(u / .8); return pp() + cal(320, 220, 1.3, { title: "الشهر اللي بعده", marks: { 14: "egg" }, head: OLIVE, flip: fl < 1 ? fl : 0, underTitle: "الشهر اللي بعده" }) + label(320, 300, 470, 120, "الخصوبة رجعت", OLIVE, at(u, 1.0, .4), 20); });
// 20 · after the 3-month shot, pregnancy can be delayed about 10 months from the last shot
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + armScene(CO.MILKY, 1) + label(384, 330, 300, 120, "الـ3 شهور", ORANGE, at(u, 0, .4), 24); }, { tr: "in" });
shot([20, 1], still(320, 330, 1.25), function (u, d, t) { var m = Math.min(9, Math.floor(u / d * 10)), fl = (u / d * 10) % 1;
  return pp() + cal(320, 220, 1.3, { title: "شهر " + (m + 1), head: ORANGE, marks: m === 0 ? { 8: "shot" } : {}, flip: m < 9 ? fl : 0, underTitle: "شهر " + (m + 2) }); }, { tr: "out" });
shot([20, 2], still(320, 330, 1.25), function (u, d, t) { return pp() + cal(320, 220, 1.3, { title: "شهر 10", head: ORANGE, marks: { 16: "egg" } }) + label(320, 300, 470, 120, "حوالي 10 شهور", ORANGE, at(u, .1, .4), 22); });
shot([20, 3], still(320, 330, 1.25), function (u, d, t) { var fl = clamp(1 - u / .8); return pp() + cal(320, 220, 1.3, { title: "شهر 1", head: ORANGE, marks: { 8: "shot" }, flip: fl > 0 ? fl : 0, underTitle: "شهر 1", underMarks: { 8: "shot" } }) + label(240, 270, 170, 120, "من آخر حقنة", ORANGE, at(u, .8, .4), 20); });
// 21 · the myth: blood building up inside when periods stop. No: the lining is thin, nothing builds up
function thinker() { return PK.front({ x: 170, y: 600, s: 1.15, outfit: "womanCasual", legs: "stand", head: { tilt: -6 + 2 * Math.sin(window.__t), turn: .25 }, face: { mouth: "frown", look: [.5, -.5], brows: "worried" },
    arms: [{ rel: [-10, 150], hand: "relaxed" }, { to: [215, 380], bend: 1, hand: "point" }] }).svg; }
function bubble(inner, k) { k = pop(k); if (k <= 0) return ""; return G('translate(420 300) scale(' + f(k) + ') translate(-420 -300)', '<circle cx="270" cy="470" r="10" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/><circle cx="300" cy="430" r="15" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/><ellipse cx="420" cy="300" rx="200" ry="170" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.6"/>' + inner); }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + thinker() + bubble(Z.uterusAt(420, 300, .75, { lining: .25 }), at(u, .2, .4)); }, { tr: "out" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + thinker() + bubble(Z.uterusAt(420, 300, .75, { lining: .25 }), 1) + label(420, 330, 470, 520, "الدورة وقفت", RED, at(u, 0, .4), 18); });
shot([21, 2], fly(W, [420, 300, 1.6], 1.2), function (u, d, t) { return pp() + thinker() + bubble(Z.uterusAt(420, 300, .75, { lining: .25, pool: at(u, .2, .4) > .5 }), 1) + G("", '<circle cx="420" cy="290" r="' + f(30 + 6 * Math.sin(t * 4)) + '" fill="' + RED + '" opacity=".2"/>', at(u, .3, .4)); });
shot([21, 3], still(420, 300, 1.6), function (u, d, t) { return pp() + thinker() + bubble(Z.uterusAt(420, 300, .75, { lining: .25, pool: true }), 1) + crossK(420, 295, 40, at(u, 0, .4)); });
shot([21, 4], still(LINV[0], LINV[1], 1.5), function (u, d, t) { var l = pt(330, 386); return pp() + pel({ lining: .25, sleep: true }) + label(l[0], l[1], 240, 190, "بطانة رفيعة", ORANGE, at(u, .1, .4), 20); }, { tr: "in" });
shot([21, 5], fly([LINV[0], LINV[1], 1.5], PV, 1.3), function (u, d, t) { var l = pt(330, 386); return pp() + pel({ lining: .25, sleep: true }) + label(l[0], l[1], 240, 190, "بطانة رفيعة", ORANGE, 1, 20) + checkK(l[0] + 40, l[1] - 30, 18, at(u, .4, .4), OLIVE); });
// 22 · bottom line, one picture per idea: the hormone → the brain stops the signal → no egg → estrogen and time
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + armScene(CO.MILKY, at(u, .1, .8)); }, { tr: "out" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + veinH(Math.round(4 + 8 * at(u, 0, d))) + label(240, 470, 160, 640, "هرمون", ORANGE, at(u, .1, .4), 24); }, { tr: "in" });
shot([22, 2], still(BR[0], BR[1], BR[2]), function (u, d, t) { return pp() + brainOv({ signal: 1, stop: true, sleep: true }) + crossK(330, 360, 26, at(u, .2, .4)); }, { tr: "out" });
shot([22, 3], fly(BR, OV, 1.0), function (u, d, t) { return pp() + brainOv({ signal: 1, stop: true, sleep: true }) + Z.cross(330, 360, 26) + crossK(470, 600, 18, at(u, .3, .4)); });
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + twoShots(1) + label(180, 260, 330, 160, "المدة", OLIVE, at(u, .3, .4), 22) + label(500, 470, 300, 600, "الإستروجين", PURPLE, at(u, .6, .4), 22); }, { tr: "in" });
// 23 · the oddest: a version of the 3-month shot women give themselves at home, under the skin of the belly
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + selfShot(0, 0) + label(392, 382, 300, 160, "نسخة تانية", ORANGE, at(u, .2, .4), 22); }, { tr: "in" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + selfShot(0, 0) + label(392, 382, 300, 160, "نسخة تانية", ORANGE, 1, 22) + label(420, 400, 330, 620, "من الـ3 شهور", ORANGE, at(u, 0, .4), 20); });
shot([23, 2], fly(W, [380, 360, 1.4], 1.3), function (u, d, t) { return pp() + selfShot(.35 * at(u, .3, .8), 0) + label(318, 312, 330, 170, "بتضغطي الفقاعة", ORANGE, at(u, .4, .4), 21); });
shot([23, 3], still(380, 360, 1.4), function (u, d, t) { return pp() + selfShot(.35, 0) + label(318, 312, 330, 170, "في البيت", OLIVE, at(u, 0, .4), 22); });
shot([23, 4], fly([380, 360, 1.4], W, 1.2), function (u, d, t) { return pp() + selfShot(.35, at(u, .2, .5)) + label(428, 420, 470, 560, "تحت الجلد", BLUE, at(u, .4, .4), 21) + label(145, 645, 330, 600, "في الدهون", "#a88a2e", at(u, .7, .4), 21); });
// 24 · decide with your doctor, based on your own case
function docScene(o) { o = o || {}; var b = Math.sin(window.__t * 1.3);
  var d = PK.front({ x: 190, y: 560, s: 1.2, outfit: { base: "doctor", hair: "long", fem: true, tie: false }, legs: "stand", head: { tilt: 2 * b }, face: { mouth: o.talk ? (Math.sin(window.__t * 9) > 0 ? "open" : "smile") : "smile", look: [.4, 0] }, arms: [{ rel: [-10, 150], hand: "relaxed" }, { to: [285, 545 - 6 * b], bend: 1, hand: "open", palm: true }] });
  var w = PK.front({ x: 470, y: 560, s: 1.2, outfit: "womanCasual", legs: "stand", head: { nod: o.nod ? .2 * Math.max(0, Math.sin(window.__t * 4)) : 0 }, face: { mouth: o.nod ? "smile" : "neutral", look: [-.4, 0], brows: "raised" }, arms: [{ rel: [-10, 150], hand: "relaxed" }, { rel: [10, 150], hand: "relaxed" }] });
  return d.svg + w.svg; }
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + docScene({ talk: true }); }, { tr: "out" });
shot([24, 1], fly(W, [200, 330, 1.4], 1.3), function (u, d, t) { return pp() + docScene({ talk: true }) + chipK("دكتورك", 200, 140, OLIVE, at(u, .5, .3), 24); });
shot([24, 2], fly([200, 330, 1.4], W, 1.3), function (u, d, t) { return pp() + docScene({ nod: true }) + chipK("على حسب حالتك", 320, 120, OLIVE, at(u, .4, .3), 26); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) { return introArt(svg, t, li).replace(/id="cs/g, 'id="ci').replace(/url\(#cs/g, 'url(#ci'); };
function introArt(svg, t, li) {
  // line 0: the shot in the arm. line 1: the ovaries asleep for 3 months. line 2: the monthly shot and the period on time
  var s = Z.DEFS, l = LN[li], u = t - l.start;
  if (li === 0) { var ins = at(u, .1, .45), pk = at(u, .75, 1.1), lk = at(u, .55, .35);
    s += '<rect width="608" height="660" fill="#f4efe4"/>' + armAt(318, 310, .92, CO.MILKY, ins, pk, .56, .86) +
      lens(160, 150, 130, inMuscle(200, 150, .5, CO.MILKY, pk, pk), lk, [318, 310]) + label(232, 95, 300, 40, "العضلة", ORANGE, at(u, .9, .3), 22) + label(206, 152, 300, 128, "الدوا", PURPLE, at(u, 1.1, .3), 22); }
  else if (li === 1) s += Z.place(-8, -48, .9, Z.pelvisSide({ sleep: true, lining: .4 })) + zz(250, 190, 1) + crossK(248, 230, 14, at(u, .4, .3));
  else s += Z.syringeAt(420, 110, .8, 0, { liquid: CO.OIL, fill: .9, hub: "#9fc6dc" }) + Z.place(304, 230, 1.25, Z.calendar({ title: "كل شهر", head: PURPLE, marks: u > .6 ? DROPS : {} }));
  return s;
};
SCENE.bumper = function (u, t) { var k = .5 + .5 * Math.sin(t * 2.4); return Z.DEFS + Z.syringeAt(150, 100, .32, 0, { liquid: CO.OIL, fill: .9, push: .5 * k, hub: "#9fc6dc" }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.steroid(60, 150, 1.1, CO.HORM) + Z.place(200, 130, .28, Z.brain({ signal: 1, stop: true })) + Z.uterusAt(355, 150, .38, { sleep: true }) + Z.place(525, 150, .36, Z.muscleBlock({ depot: 1 })) +
    callout("1", 70, 60, ease(u / .3)) + callout("2", 180, 40, ease(u / .3 - .5)) + callout("3", 440, 70, ease(u / .3 - 1)) + callout("4", 560, 240, ease(u / .3 - 1.5));
};
