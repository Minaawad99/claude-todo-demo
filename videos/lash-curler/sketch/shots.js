// ── «مكبس الرموش بيعمل إيه في رموشك؟» — shots. Drawings in draw.js (LC.*, all traced from real photos, see ../refs/SOURCES.md),
// hands from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the
// part being talked about and back out. The life is in the drawing: the lashes sway, the eye blinks, bonds glow, steam rises.
var Z = LC, LCO = Z.C;
function pp() { return paper() + Z.DEFS; }                                  // the paper and draw.js's own gradients and filters
var W = [320, 393, 1];                                                      // the whole panel
function sway(t, a) { return (a || .04) * Math.sin(t * 1.3); }             // lashes breathe a little
function blinkAt(t) { var p = (t % 3.7) / 3.7; return p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; }   // a blink every 3.7 s
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function chunkT(i, c) { var l = LN[i], ch = window.CHUNKS[i]; return l.start + (l.end - l.start) * (ch[c] || 0); }
// the eye from the front, with an optional curler and falling lashes
var EF = [320, 380, 1.45];
function eyeF(t, o) { return Z.eyeFront(EF[0], EF[1], EF[2], Object.assign({ curl: 1, blink: blinkAt(t), look: [.15 * Math.sin(t * .5), .05] }, o || {})); }
// the eye in profile with the curler
var ES = [420, 330, 2.0];
function eyeS(t, o) { o = Object.assign({}, o || {}); if (o.curl != null && !o.clamp) o.curl = clamp(o.curl + sway(t)); return Z.eyeSide(ES[0], ES[1], ES[2], o); }
function curS(k) { return Z.curlerSide(ES[0], ES[1], ES[2], { k: k }); }
// falling lashes: each drifts down, turning
function falling(t, n, x0, y0, seed) { var s = ""; for (var i = 0; i < n; i++) { var p = ((t * .22 + i / n + (seed || 0)) % 1), x = x0 + (i * 97 % 300) - 150 + 30 * Math.sin(t + i), y = y0 + p * 340;
  s += G("", Z.lashSvg(x, y, .4 + i * 1.3 + t * (.6 + i * .1), 78 - i * 5, 6, .5, LCO.LASH, i % 2 === 0), p < .1 ? p * 10 : p > .85 ? (1 - p) / .15 : 1); } return s; }

// 4 · «طب الرمش أصلاً معمول من إيه؟» — the eye close up, one lash picked out
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .95 }) + label(300, 250, 200, 140, "رمشة", ORANGE, at(u, .2, .5), 26) + q(130, 190, at(u, .5, .3)); });
// 5 · keratin, wound like a twisted rope: the lash cut open, then the rope inside
shot(5, camPath([300, 330, 1.15], []), function (u, d, t) {
  return pp() + Z.lashCut(290, 290, 1.1) + label(150, 230, 250, 110, "القشرة", OLIVE, at(u, .3, .5), 24) + label(395, 240, 470, 150, "الكيراتين", ORANGE, at(u, .7, .5), 24) + label(545, 290, 470, 440, "النخاع", MUTE, at(u, 1.1, .5), 22);
}, { tr: "in" });
shot([5, 1], fly([300, 330, 1.15], [330, 560, 1.5], 1.8), function (u, d, t) {
  var k = at(u, 0, .6), rp = '<clipPath id="rp5"><circle cx="330" cy="590" r="137"/></clipPath><g clip-path="url(#rp5)"><rect x="180" y="440" width="300" height="300" fill="#eee5d0"/>' + G('translate(' + f(-30 * Math.sin(t * .6)) + ' 0)', Z.rope(330, 590, 1.0, 380)) + '</g>';
  return pp() + Z.lashCut(290, 290, 1.1) + G("", '<circle cx="330" cy="590" r="140" fill="#eee5d0" stroke="' + INK + '" stroke-width="3"/>' + rp + Z.line([[400, 330], [420, 456]], INK, 1.6), k) + label(250, 620, 170, 720, "حبل مجدول", ORANGE, at(u, 1.6, .5), 22);
});
// 6 · the strands hold each other with tiny bonds
shot(6, still(320, 393, 1.05), function (u, d, t) {
  return pp() + Z.keratin(320, 380, 1.15, { reform: 0 }) + label(250, 343, 200, 560, "روابط صغيرة", BLUE, at(u, .3, .5), 24) + label(150, 343, 120, 200, "رابطة ثابتة", OLIVE, at(u, 1.0, .5), 22);
}, { tr: "out" });
// 7 · «طب المكبس بيعمل إيه؟» — the curler open at the lid, in profile
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeS(t, { curl: .1 }) + curS(.1 * at(u, .2, 1)) + label(330, 380, 160, 560, "المكبس", ORANGE, at(u, .3, .5), 26) + q(560, 640, at(u, .6, .3)); });
// 8 · press: the bonds break, the hair bends and sets in the new shape
shot(8, camPath([320, 393, 1], [[.2, 1.6, [250, 360, 1.35]]]), function (u, d, t) { var k = at(u, 0, .9); return pp() + eyeS(t, k > .9 ? { clamp: 1 } : { curl: .1 }) + curS(k); });
shot([8, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.keratin(320, 380, 1.1, { broken: .55 * at(u, .1, .8) }) + chip("المكبس يضغط", 320, 120, ORANGE, at(u, 0, .3)) + label(232, 380, 330, 600, "رابطة اتفكت", MUTE, at(u, .7, .5), 22); }, { tr: "in" });
shot([8, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.keratin(320, 393, 1.0, { broken: .55, bend: .78 * at(u, 0, 1.2) }) + chip("بتتني", 320, 120, ORANGE, at(u, 0, .3)); });
shot([8, 3], still(320, 393, 1), function (u, d, t) {
  return pp() + Z.keratin(320, 393, 1.0, { broken: .55, bend: .78, reform: at(u, .1, .8) }) + chip("وتثبت", 320, 120, BLUE, at(u, 0, .3)) + label(300, 414, 470, 640, "رابطة جديدة", ORANGE, at(u, .7, .5), 24);
});
// 9 · like ironing a shirt: the crease stays… until it gets wet
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.iron(320, 400, .86); }, { tr: "out" });
shot([9, 1], fly(W, [430, 260, 1.6], 1.8), function (u, d, t) { return pp() + Z.iron(320, 400, .86) + label(470, 270, 400, 180, "الكسرة", ORANGE, at(u, 1.4, .5), 24); });
shot([9, 2], still(430, 260, 1.6), function (u, d, t) {
  var s = ""; for (var i = 0; i < 6; i++) { var p = (u * .9 + i / 6) % 1; s += G("", Z.drop(380 + i * 22, 140 + p * 120, 7), p > .85 ? (1 - p) / .15 : 1); }
  return pp() + Z.iron(320, 400, .86) + label(470, 270, 400, 180, "الكسرة", ORANGE, 1, 24) + s + chip("مية", 360, 330, BLUE, at(u, .2, .3), 20);
});
// 10 · humidity, tears, washing your face
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeS(t, { curl: .95, wet: at(u, .1, .5) > .5 ? 1 : 0 }) + chip("رطوبة", 150, 620, BLUE, at(u, .2, .3)); }, { tr: "out" });
shot([10, 1], fly(W, [330, 420, 1.5], 1.8), function (u, d, t) { return pp() + eyeS(t, { curl: .9, tear: 1 }) + chip("دموع", 150, 620, BLUE, 1); });
shot([10, 2], fly([330, 420, 1.5], W, 1.8), function (u, d, t) {
  var s = ""; for (var i = 0; i < 14; i++) { var p = (u * .8 + i / 14) % 1; s += Z.drop(80 + (i * 53) % 260, 60 + p * 560, 6 + (i % 3) * 2); }
  return pp() + eyeS(t, { curl: .85, wet: 1 }) + s + chip("غسيل الوش", 260, 620, BLUE, at(u, 0, .3));
});
// 11 · water breaks the bonds; the lash goes straight again
shot(11, still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + Z.keratin(320, 393, 1.0, { broken: .55 + .3 * k, bend: .78 * (1 - .8 * k), water: 1 }) + chip("المية", 320, 120, BLUE, at(u, 0, .3)); }, { tr: "in" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeS(t, { curl: .85 - .6 * at(u, .1, 1.2), wet: 1 }) + label(270, 330, 150, 560, "مستقيم تاني", ORANGE, at(u, 1.0, .5), 24); }, { tr: "out" });
// 12 · so you curl again… and again
shot(12, still(W[0], W[1], W[2]), function (u, d, t) {
  var c = (u % .8) / .8, k = c < .5 ? ease(c * 2) : ease((1 - c) * 2), n = Math.min(3, 2 + Math.floor(u / .8));
  return pp() + eyeS(t, k > .9 ? { clamp: 1 } : { curl: .3 }) + curS(k) + chip("×" + n, 540, 130, ORANGE, at(u, 0, .3), 30);
});
// 13 · the hook: the explanation blurs, a phone comes up in her hand and a finger taps the link in the bio
var PH = { x0: 173, y0: 103, x1: 467, y1: 677 }, HH = PERSON.handHold(PH, 1.1, { sleeve: "#d79b8e" });
function blurred(t, b) { return '<g filter="url(#lcblur)" opacity="' + f(1 - .25 * b) + '">' + eyeS(t, { curl: .3, wet: 1 }) + '</g>'; }
function phoneUp(k, tap, fing) {
  var dy = (1 - k) * 760, fx = (1 - fing) * 150, fy = (1 - fing) * 260;
  return G('translate(0 ' + f(dy) + ')', HH.back + Z.phone(320, 390, 1.15, { tap: tap }) + HH.front + G('translate(' + f(fx) + ' ' + f(fy) + ')', PERSON.handTap([240, 394], -2.1, .95, { sleeve: "#d79b8e" })));
}
shot(13, still(W[0], W[1], W[2]), function (u, d, t) {
  var b = at(u, 0, .6);
  return pp() + G("", eyeS(t, { curl: .3, wet: 1 }), 1 - b) + G("", blurred(t, 1), b) + '<rect x="-100" y="-100" width="840" height="986" fill="#2a2016" opacity="' + f(.12 * b) + '"/>' + phoneUp(at(u, .4, .9), 0, at(u, 1.3, .7));
});
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var tp = (u % 1.1) / 1.1, press = tp < .2 ? tp / .2 : tp < .35 ? 1 : 0;
  return pp() + blurred(t, 1) + '<rect x="-100" y="-100" width="840" height="986" fill="#2a2016" opacity=".12"/>' + G('translate(' + f(-4 * press) + ' ' + f(6 * press) + ')', "") + phoneUp(1, tp < .2 ? 0 : clamp((tp - .2) / .8), 1 - .06 * (1 - press));
});
// 14 · back to the lashes: the phone drops away, the blur clears. «So where's the problem?»
shot(14, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, 0, .8);
  return pp() + G("", blurred(t, 1), 1 - k) + G("", eyeS(t, { curl: .3 }), k) + '<rect x="-100" y="-100" width="840" height="986" fill="#2a2016" opacity="' + f(.12 * (1 - k)) + '"/>' + phoneUp(1 - k, 0, 1 - k);
});
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeS(t, { curl: .3 }) + q(150, 620, at(u, .1, .3)); });
// 15 · outside the lash: a layer of scales that protects it
shot(15, fly([300, 393, 1.0], [300, 400, 1.25], 1.8), function (u, d, t) { return pp() + Z.cuticle(300, 400, 1.0, { damage: 0 }) + label(250, 330, 140, 170, "القشور", OLIVE, at(u, .5, .5), 26); }, { tr: "in" });
shot([15, 1], still(300, 400, 1.25), function (u, d, t) {
  var sh = '<path d="M0 -40 L32 -28 L30 8 Q26 34 0 48 Q-26 34 -30 8 L-32 -28 Z" fill="' + OLIVE + '" stroke="' + INK + '" stroke-width="2.4"/><path d="M-12 4 L-2 14 L14 -8" stroke="#fbf8f1" stroke-width="5" fill="none"/>';
  return pp() + Z.cuticle(300, 400, 1.0, { damage: 0 }) + label(250, 330, 140, 170, "القشور", OLIVE, 1, 26) + G('translate(470 250) scale(' + f(pop(at(u, .1, 1))) + ')', sh);
});
// 16 · hard pressure on the same spot every day: the scales crack
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { var c = (u % .9) / .9, k = c < .5 ? ease(c * 2) : ease((1 - c) * 2); return pp() + eyeS(t, k > .9 ? { clamp: 1 } : { curl: .3 }) + curS(k); }, { tr: "out" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var c = (u % .9) / .9, k = c < .5 ? ease(c * 2) : ease((1 - c) * 2), n = Math.min(7, 1 + Math.floor(u / .25)), cal = "";
  for (var i = 0; i < 7; i++) cal += chip(i < n ? "✓" : "", 110 + i * 70, 680, i < n ? ORANGE : "#b8ad96", 1, 18);
  return pp() + eyeS(t, k > .9 ? { clamp: 1 } : { curl: .3 }) + curS(k) + chip("كل يوم", 320, 610, INK, at(u, 0, .3)) + cal;
});
shot([16, 2], still(300, 400, 1.25), function (u, d, t) { return pp() + Z.cuticle(300, 400, 1.0, { damage: .7 * at(u, .1, 1.4) }) + chip("متشرخة", 300, 560, ORANGE, at(u, 1.0, .3)); }, { tr: "in" });
// 17 · the lash gets dry and snaps, like a wire bent back and forth until it breaks
shot(17, still(300, 400, 1.25), function (u, d, t) { return pp() + Z.cuticle(300, 400, 1.0, { damage: .7 + .25 * at(u, 0, 1) }) + chip("ناشف", 300, 560, ORANGE, 1); });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8, broken: .2 + .15 * at(u, .1, .6), gap: .2 }) + falling(t, 2, 320, 520, .3); }, { tr: "out" });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.wire(300, 420, 1.0, { flex: 1 }); });
shot([17, 3], fly(W, [300, 420, 1.6], 1.8), function (u, d, t) { return pp() + Z.wire(300, 420, 1.0, { flex: 1 }) + chip("اتقطع", 300, 560, ORANGE, at(u, .3, .3)); });
// 18 · the worst: curling after mascara
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeS(t, { curl: .6, coat: 1 }) + Z.mascara(160 + 10 * Math.sin(t * 2), 640, .9, -20) + label(330, 330, 160, 520, "ماسكرا", INK, at(u, .4, .5), 24); }, { tr: "out" });
// 19 · mascara dries, sticks to the curler, and pulls the lash from its root
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeS(t, { curl: .6, coat: 1 }) + chip("بتنشف", 160, 620, ORANGE, at(u, .1, .3)); });
shot([19, 1], camPath([320, 393, 1], [[.1, 1.6, [270, 360, 1.5]]]), function (u, d, t) { var k = at(u, 0, .7); return pp() + eyeS(t, k > .9 ? { clamp: 1, coat: 1 } : { curl: .6, coat: 1 }) + curS(k) + label(230, 330, 130, 200, "بتلزق", ORANGE, at(u, 1.4, .5), 22); });
shot([19, 2], still(270, 360, 1.5), function (u, d, t) {
  var k = at(u, .2, 1.0), pull = 34 * k;
  return pp() + eyeS(t, { clamp: 1, coat: 1, n: 28 }) + G('translate(' + f(-pull * .6) + ' ' + f(pull) + ')', curS(1) + Z.lashSvg(214, 320, Math.PI * .62, 52, 5, .4, LCO.LASH, false, 1) + '<ellipse cx="214" cy="320" rx="4" ry="6" fill="#efe3d0" stroke="' + INK + '" stroke-width="1.2"/>') +
    label(214, 330, 120, 470, "من جذره", ORANGE, at(u, .9, .5), 22);
});
// 20 · «طب لو اتقصف، هيرجع؟»
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8, broken: .35, gap: .3 }) + q(540, 640, at(u, .2, .3)); }, { tr: "out" });
// 21 · the broken bit, no… but the lash grows from a bulb inside the lid
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8, broken: .35, gap: .3 }) + cross(340, 230, 1, at(u, .1, .6)); });
shot([21, 1], fly([320, 330, .9], [300, 380, 1.15], 1.8), function (u, d, t) { return pp() + Z.eyelidCut(330, 330, 1.0, { newHair: 0, grow: 1 }) + label(400, 230, 330, 120, "الجفن", OLIVE, at(u, .4, .5), 24); }, { tr: "in" });
shot([21, 2], fly([300, 380, 1.15], [240, 420, 1.7], 1.8), function (u, d, t) {
  var gl = .5 + .5 * Math.sin(t * 3);
  return pp() + Z.eyelidCut(330, 330, 1.0, { newHair: 0, grow: 1 }) + '<circle cx="245" cy="392" r="' + f(24 + 6 * gl) + '" fill="' + ORANGE + '" opacity="' + f(.15 + .15 * gl) + '"/>' + label(245, 392, 290, 300, "البصيلة", ORANGE, at(u, .6, .5), 24);
});
// 22 · a healthy bulb grows a new hair in its place
shot(22, still(240, 420, 1.7), function (u, d, t) { return pp() + Z.eyelidCut(330, 330, 1.0, { newHair: 1, grow: .05 + .2 * at(u, .2, d) }) + label(245, 392, 290, 300, "البصيلة", ORANGE, 1, 24) + check(330, 300, .7, at(u, .3, .6), OLIVE); });
shot([22, 1], fly([240, 420, 1.7], [300, 400, 1.1], 1.8), function (u, d, t) { return pp() + Z.eyelidCut(330, 330, 1.0, { newHair: 1, grow: .25 + .2 * at(u, 0, d) }) + label(262, 482, 120, 610, "شعرة جديدة", "#4f8a7a", at(u, .6, .5), 24); });
// 23 · the myth: not two days — about two months to full length
function calendar(x, y, txt, col, k) { k = pop(k); if (k <= 0) return "";
  var s = '<rect x="-62" y="-50" width="124" height="112" rx="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/><rect x="-62" y="-50" width="124" height="30" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-34 -60 V-40 M34 -60 V-40" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
  for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) s += '<rect x="' + (-50 + c * 21) + '" y="' + (-12 + r * 22) + '" width="15" height="14" rx="2" fill="#e8dfcb"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', s + T(txt, 0, 92, 26, col, 800)); }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8, gap: .3 }) + calendar(160, 140, "يومين", MUTE, at(u, .3, .3)); }, { tr: "out" });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8, gap: .3 }) + calendar(160, 140, "يومين", MUTE, 1) + cross(160, 150, 1.2, at(u, 0, .5)); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var g = at(u, .2, d + 1.5), bar = '<rect x="120" y="680" width="400" height="22" rx="11" fill="#e8dfcb" stroke="' + INK + '" stroke-width="2"/><rect x="120" y="680" width="' + f(400 * g) + '" height="22" rx="11" fill="#4f8a7a"/>';
  return pp() + eyeF(t, { curl: .8, gap: .3 * (1 - g) }) + calendar(160, 140, "يومين", MUTE, 1) + cross(160, 150, 1.2, 1) + calendar(480, 140, "شهرين", ORANGE, at(u, 0, .3)) + bar;
});
// 24 · bottom line: before mascara, gently, no pulling, a new pad every few months
var TIPS = [["قبل الماسكرا", OLIVE], ["بهدوء من غير شد", BLUE], ["غيري الجلدة", ORANGE]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 320, 560 + k * 62, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 21) + check(150, 560 + k * 62, .45, k === i ? at(u0, .2, .5) : 1, INK); return s; }
shot(24, still(320, 330, 1.05), function (u, d, t) { return pp() + eyeF(t, { curl: .3 }) + Z.curlerFront(320, 238, 1.25, { k: .6 + .2 * Math.sin(t * 2) }); }, { tr: "out" });
shot([24, 1], still(320, 330, 1.05), function (u, d, t) { return pp() + eyeF(t, { curl: .3 }) + Z.curlerFront(320, 238, 1.25, { k: .8 }) + tips(0, u); });
shot([24, 2], still(320, 330, 1.05), function (u, d, t) { return pp() + eyeF(t, { curl: .3 + .2 * Math.sin(t * 1.5) }) + Z.curlerFront(320, 238, 1.25, { k: .55 + .25 * Math.sin(t * 1.5) }) + tips(1, u); });
shot([24, 3], fly([320, 330, 1.05], [320, 250, 1.8], 1.8), function (u, d, t) { return pp() + eyeF(t, { curl: .3 }) + Z.curlerFront(320, 238, 1.25, { k: .8 }) + label(320, 262, 470, 140, "الجلدة", ORANGE, at(u, 1.2, .5), 22); });
shot([24, 4], fly([320, 250, 1.8], [320, 330, 1.05], 1.8), function (u, d, t) { return pp() + eyeF(t, { curl: .3 }) + Z.curlerFront(320, 238, 1.25, { k: .8 }) + tips(2, u); });
// 25 · the oddest: one to five lashes a day fall out, and you never notice
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8 }) + falling(t, 3, 320, 470); }, { tr: "out" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8 }) + falling(t, 5, 320, 470) + G('translate(320 140) scale(' + f(pop(at(u, .1, 1))) + ')', '<rect x="-120" y="-50" width="240" height="96" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/>' + N("1–5", 0, 22, 64, ORANGE) ); });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeF(t, { curl: .8 }) + falling(t, 5, 320, 470) + G('translate(320 140)', '<rect x="-120" y="-50" width="240" height="96" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/>' + N("1–5", 0, 22, 64, ORANGE)) + chip("عادي", 320, 700, OLIVE, at(u, .3, .3), 24) + check(420, 700, .5, at(u, .6, .5), OLIVE); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the curler closing on the lashes. line 1: lashes up and pretty. line 2: falling and broken
  var s = Z.DEFS, l2 = LN[2];
  if (li === 0) { var c = (t % 1.6) / 1.6, k = c < .5 ? ease(c * 2) : ease((1 - c) * 2); s += Z.eyeFront(304, 330, 1.3, { curl: .15 + .2 * k, blink: blinkAt(t) }) + Z.curlerFront(304, 260, 1.3, { k: .3 + .6 * k }); }
  else if (li === 1) s += Z.eyeFront(304, 360, 1.45, { curl: clamp(.9 + sway(t, .1)), blink: blinkAt(t) });
  else s += Z.eyeFront(304, 330, 1.45, { curl: .7, gap: .35, broken: .3, blink: blinkAt(t) }) + falling(t - l2.start, 3, 304, 420);
  return s;
};
SCENE.bumper = function (u, t) { var c = (t % 1.4) / 1.4, k = c < .5 ? ease(c * 2) : ease((1 - c) * 2); return Z.DEFS + Z.eyeFront(90, 150, .38, { curl: .3 + .5 * k }) + Z.curlerFront(90, 128, .38, { k: k }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.keratin(150, 150, .42, { bend: .78, broken: .55, reform: 1 }) + Z.eyeSide(470, 120, .7, { curl: clamp(.8 + sway(t, .1)) }) + Z.curlerSide(470, 120, .7, { k: 0 }) +
    callout("1", 70, 60, ease(u / .3)) + callout("2", 230, 60, ease(u / .3 - .5)) + callout("3", 330, 200, ease(u / .3 - 1)) + callout("4", 520, 230, ease(u / .3 - 1.5));
};
