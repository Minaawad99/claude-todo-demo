// ── «السيجارة بتسرقك قبل ما تموّتك» — shots. Drawings in draw.js (SM.*, traced from real photos, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto
// the part being talked about and back. Life: smoke curls, the ember breathes, sperm swim, the heart beats, people breathe.
var Z = SM, ZC = Z.C, Hp = Z.helpers;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
// a leader label kept inside the panel: the name never runs off the edge
function lab(px, py, lx, ly, text, col, k, sz) { sz = sz || 20; var w = text.length * sz * .58 + 14; if (lx > px) lx = Math.min(lx, 628 - w); else lx = Math.max(lx, 12 + w); return label(px, py, lx, ly, text, col, k, sz); }
function mm(x1, x2, y, k, txt) { return measure(x1, y, x2, y, k, "", 22) + G("", T(txt, (x1 + x2) / 2, y + 40, 24, INK, 800), clamp(k * 2 - 1)); }
function man(o) { return PERSON.side(Object.assign({ dir: 1, outfit: { base: "home", colors: { shirt: "#7d8794", shirtD: "#5f6874" } } }, o)); }
function manF(o) { return PERSON.front(Object.assign({ outfit: { base: "home", colors: { shirt: "#7d8794", shirtD: "#5f6874" } } }, o)); }
function breathe(t, a) { return (a || 1) * Math.sin(t * 1.6); }
function lerpC(a, b, k) { var p = function (c, i) { return parseInt(c.substr(1 + i * 2, 2), 16); }; return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round(p(a, i) + (p(b, i) - p(a, i)) * k).toString(16)).slice(-2); }).join(""); }

// ── the hook cigarette (macro, cut open) with the magnifier on the ember ──
function cigMacro(t, o) {
  o = o || {}; var CX = 300, CY = 540, S = 1.08, R = -28, rr = R * Math.PI / 180;
  function cp(lx, ly) { return [CX + S * (lx * Math.cos(rr) - ly * Math.sin(rr)), CY + S * (lx * Math.sin(rr) + ly * Math.cos(rr))]; }
  var puffK = .6 + .3 * Math.max(0, Math.sin(t * 1.4)), s = Z.cigarette(CX, CY, S, { rot: R, ash: .8, puff: puffK, cut: 1, smokeH: 380 });
  var e = cp(232, 0), LX = 190, LY = 245, LR = 128, zoom = 3.1, lk = o.lens == null ? 1 : o.lens;
  if (lk > 0) {
    var inner = Z.cigarette(LX - zoom * 250, LY, zoom, { ash: .8, puff: puffK, smoke: false });
    var lens = '<clipPath id="lens1"><circle cx="' + LX + '" cy="' + LY + '" r="' + LR + '"/></clipPath><circle cx="' + LX + '" cy="' + LY + '" r="' + LR + '" fill="#f4ecdc"/><g clip-path="url(#lens1)">' + inner + '</g>' +
      '<circle cx="' + LX + '" cy="' + LY + '" r="' + LR + '" fill="none" stroke="' + INK + '" stroke-width="7"/><circle cx="' + LX + '" cy="' + LY + '" r="' + (LR - 5) + '" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>' +
      '<path d="M' + (LX - 70) + ' ' + (LY - 80) + ' q40 -30 90 -22" stroke="#fff" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round"/>';
    var tie = '<path d="M' + (LX + LR * .72) + ' ' + (LY + LR * .7) + ' L' + f(e[0] - 22) + ' ' + f(e[1] - 8) + ' M' + (LX + LR * .95) + ' ' + (LY + LR * .25) + ' L' + f(e[0] - 6) + ' ' + f(e[1] - 26) + '" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="6 5" opacity=".6"/>' + Hp.circ(e[0] - 4, e[1] - 6, 30, "none", 0, ' stroke="' + INK + '" stroke-width="2" stroke-dasharray="5 4" opacity=".7"');
    s += G('translate(' + f(LX) + ' ' + f(LY) + ') scale(' + f(pop(lk)) + ') translate(' + f(-LX) + ' ' + f(-LY) + ')', tie + lens);
  }
  return { svg: s, cp: cp, LX: LX, LY: LY };
}
// a man smoking, side view (pose after photos of a man smoking at a railing)
function smoker(x, y, s, t, o) {
  o = o || {}; var p = man(Object.assign({ x: x, y: y, s: s, lean: breathe(t, .8), arms: [o.arm || { sh: 12, el: 100, hand: "relaxed" }, { sh: -4, el: 14 }], face: o.face || { eyes: .55, mouth: "neutral" }, colors: o.colors }, o.extra || {}));
  var w = p.joints.wrist, h = p.joints.head, cig = Z.cigarette(w[0] + 34 * s, w[1] + 4 * s, s * .13, { rot: -16, ash: .5, puff: .3 + .3 * Math.max(0, Math.sin(t * 1.2)), smokeH: 260 / (s * .12) * .4 });
  return { svg: p.svg + cig, head: h, wrist: w };
}
function balcony(t, k) {
  var s2 = smoker(250, 560, 1.9, t, { face: { eyes: .5, mouth: "o" } }), ex = .6 + .4 * Math.sin(t * 1.1);
  return '<rect x="-200" y="-200" width="1040" height="1186" fill="#2e3440" opacity=".08"/>' + s2.svg + Z.puff(s2.head[0] + 58, s2.head[1] + 23, 60 + 14 * ex, { k: 1.3 }) +
    Z.ashtray(470, 650, .75, { n: 8 }) + '<rect x="330" y="676" width="420" height="16" fill="#8a5f36" stroke="' + INK + '" stroke-width="2"/>' + Z.pack(520, 520, .7, { open: true });
}
// three ages of one face (25, 40, 55)
function faces(t, kk) {
  var out = ""; [[25, "#2b211b", 0], [40, "#6b625a", .5], [55, "#b9b4ac", 1]].forEach(function (a, i) {
    var k = kk == null ? 1 : at(kk, i * .5, .4); if (k <= 0) return;
    var bx = 22 + i * 205, m = man({ x: 62, y: 150 + 166 * 2.9, s: 2.9, face: { eyes: .6 - a[2] * .1, mouth: "neutral", brows: a[2] ? "worried" : "neutral" }, colors: { hair: a[1] } }), h = m.joints.head, qq = 2.9, wr = "";
    if (a[2]) wr = Hp.line([[h[0] + 6 * qq, h[1] - 17 * qq], [h[0] + 18 * qq, h[1] - 18 * qq]], "#9a5a40", 2 * a[2]) + Hp.line([[h[0] + 7 * qq, h[1] - 14 * qq], [h[0] + 17 * qq, h[1] - 15 * qq]], "#9a5a40", 1.6 * a[2]) + Hp.line([[h[0] + 17 * qq, h[1] - 3 * qq], [h[0] + 21 * qq, h[1] - 6 * qq]], "#9a5a40", 1.6 * a[2]) + Hp.line([[h[0] + 17 * qq, h[1] - 1 * qq], [h[0] + 22 * qq, h[1] - 2 * qq]], "#9a5a40", 1.4 * a[2]) + Hp.line([[h[0] + 18 * qq, h[1] + 7 * qq], [h[0] + 21 * qq, h[1] + 13 * qq]], "#9a5a40", 1.8 * a[2]);
    var id = "fb" + i, box = '<clipPath id="' + id + '"><rect width="190" height="300"/></clipPath><rect width="190" height="300" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + m.svg + wr + '</g><rect width="190" height="300" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
    out += G('translate(' + bx + ' 90)', box, k) + chip(a[0] + " سنة", bx + 95, 420, i ? ORANGE : OLIVE, k);
  });
  return out;
}
// the mirror: his face in it, ageing with k (hair greys, wrinkles come)
function mirrorFace(t, k, o) {
  o = o || {}; var hair = lerpC("#2b211b", "#a9a49c", k), r = manF({ x: 0, y: 470, s: 2.5, face: { eyes: .6 + .05 * Math.sin(t), tired: k > .5, brows: k > .4 ? "worried" : "neutral" }, colors: { hair: hair } }), hh = r.joints.head, q2 = 2.5, wr = "";
  if (k > .05) wr = [[-11, -19, 11, -19], [-9, -16, 9, -16], [-7, -13.5, 7, -13.5]].map(function (w) { return Hp.line([[hh[0] + w[0] * q2, hh[1] + w[1] * q2], [hh[0], hh[1] + (w[1] - .8) * q2], [hh[0] + w[2] * q2, hh[1] + w[3] * q2]], "#9a5a40", 1.6 * k); }).join("") +
    [-1, 1].map(function (d) { return Hp.line([[hh[0] + d * 14 * q2, hh[1] - 4 * q2], [hh[0] + d * 17 * q2, hh[1] - 6 * q2]], "#9a5a40", 1.6 * k) + Hp.line([[hh[0] + d * 14 * q2, hh[1] - 2 * q2], [hh[0] + d * 17.5 * q2, hh[1] - 2 * q2]], "#9a5a40", 1.4 * k) + Hp.line([[hh[0] + d * 5 * q2, hh[1] + 5 * q2], [hh[0] + d * 8 * q2, hh[1] + 11 * q2]], "#9a5a40", 1.8 * k) + Hp.line([[hh[0] + d * 6 * q2, hh[1] + 1 * q2], [hh[0] + d * 10 * q2, hh[1] + 1.5 * q2]], "#8a6a5a", 1.4 * k); }).join("");
  return Z.mirror(320, 300, 1.1, {}, r.svg + wr) + Z.sink(320, 600, 1.0);
}
// the stairs at home: he climbs (ph 0..1 up the steps) panting, his kid runs ahead
function stairsScene(t, ph, pant) {
  var step = 1 + 1.5 * ph, o13 = { x: 80 + (step + .5) * 62, s: .95, lean: 18 + 8 * pant + 2 * Math.sin(t * 5) * pant, legs: [{ hip: 46, knee: 62 }, { hip: -4, knee: 14 }], arms: [{ sh: 24, el: 46, hand: "relaxed" }, { sh: -18, el: 30, hand: "relaxed" }], face: { eyes: .5, mouth: pant > .3 ? "open" : "smile", brows: pant > .3 ? "worried" : "neutral" }, colors: { hair: "#4a3a30" } };
  o13.y = PERSON.sideHipY(Object.assign({ dir: 1 }, o13), 700 - (Math.floor(step) + 1) * 40); var m = man(o13);
  var kph = t * 1.6, ks = 7.5 + .3 * Math.sin(t), ko = Object.assign({ x: 80 + ks * 62, s: .62, dir: 1, head: { tilt: -8 } }, PERSON.walkPose(kph, 1.1));
  var kid = PERSON.side(Object.assign({ y: PERSON.sideHipY(ko, 700 - 8 * 40) }, ko, { outfit: { base: "casual", colors: { shirt: "#e3b23c", shirtD: "#b88f22" } }, face: { mouth: "smile" } }));
  var h = m.joints.head, sw = pant > .3 ? Hp.circ(h[0] - 10, h[1] - 20 - 6 * ((t * .8) % 1), 4, "#7fb8d6", 1) + Hp.circ(h[0] + 6, h[1] - 30, 3, "#7fb8d6", 1) : "";
  return Z.stairs(80, 700, 1.0) + m.svg + kid.svg + (pant > .3 ? Z.puff(h[0] + 40, h[1] + 20, 18 + 8 * Math.abs(Math.sin(t * 5)), { k: .9 }) : "") + sw;
}
function heartPanel(t, o) { o = o || {}; return Z.heart(300, 290, 1.05, { hl: o.hl, narrow: o.narrow || 0 }); }
function rings(u, k) { return G("", Z.arteryRing(200, 620, 56) + Z.arteryRing(470, 620, 24), k); }
function hoses(t, mud) { return Z.hose(290, 230, .95, { r: 62, mud: mud }) + Z.hose(290, 540, .95, { r: 30, mud: mud * 2.4 }); }
function clockScene(t, k) { return Z.wallClock(170, 200, 120, { min: 20 * k, arc: 1 }); }
function ecg(t, calm) { var s = "", sp = lerp(9, 4, calm), off = (t * 120) % 140; s += '<clipPath id="ecgc"><rect x="320" y="120" width="300" height="160"/></clipPath><g clip-path="url(#ecgc)">';
  for (var i = -1; i < 4; i++) { var x0 = 320 - off + i * 140 * (calm > .5 ? 1.4 : 1); s += '<path d="M' + f(x0) + ' 200 h40 l12 -' + f(40 + sp * 3) + ' l14 ' + f(70 + sp * 2) + ' l12 -30 h' + f(50 + calm * 40) + '" stroke="#b8322a" stroke-width="4" fill="none"/>'; }
  return s + '</g>'; }
function gauge(k) { return Hp.rect(470, 170, 70, 420, "#e9e2d2", 2.4, 12) + Hp.rect(478, 178 + 404 * (1 - k), 54, 404 * k, "#9fb98a", 0, 8) + Hp.rect(478, 178 + 404 * (1 - k), 54, 404 * k, "url(#sms)", 0, 8) + N(Math.round(100 * k) + "%", 505, 150, 40, OLIVE); }

// 4 · the rule: one small rule, keep it in mind
shot(4, still(330, 420, 1.15), function (u, d, t) { return pp() + cigMacro(t, { lens: 0 }).svg + chip("قاعدة صغيرة", 330, 230, ORANGE, at(u, .3, .4), 26); });
// 5 · with every puff: nicotine narrows the artery, CO takes oxygen's seat
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { var sm = smoker(250, 560, 1.9, t, {}); return pp() + sm.svg + Z.puff(sm.head[0] + 58, sm.head[1] + 23, 40 + 40 * at(u, .2, 1), { k: 1.2 }); }, { tr: "fade" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, .1, 1.6);
  return pp() + chip("قبل السيجارة", 170, 60, OLIVE, 1) + Z.arteryCut(130, 230, .95, { narrow: 0 }) + chip("بعدها بدقايق", 170, 420, ORANGE, at(u, .1, .3)) + Z.arteryCut(130, 600, .95, { narrow: k }) +
    lab(124, 300, 420, 330, "عضلة الشريان", "#a24a3e", at(u, .6, .5), 22) + lab(130, 600, 430, 700, "الدم بيعدّي أقل", ORANGE, at(u, 1.4, .5), 22);
}, { tr: "fade" });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.rbc(140, 140, 70, -12 + 6 * Math.sin(t), .9) + Z.rbc(250, 110, 52, 30, .35) + Hp.line([[180, 190], [250, 290]], INK, 1.6) + '<circle cx="330" cy="470" r="205" fill="#f6e4dc" stroke="' + INK + '" stroke-width="3"/>' +
    Z.hemoglobin(330, 470, 1.25, { load: ["o2", "o2", "o2", "o2"] }) + lab(130, 160, 470, 70, "كرة دم حمرا", "#a3261f", at(u, .2, .5), 22) + lab(420, 360, 520, 200, "أكسجين", "#d7453a", at(u, .6, .5), 22);
}, { tr: "fade" });
shot([5, 3], fly(W, [330, 470, 1.35], 1.8), function (u, d, t) {
  var co = at(u, .2, .8) > .5;
  return pp() + Z.rbc(140, 140, 70, -12 + 6 * Math.sin(t), .9) + Z.rbc(250, 110, 52, 30, .35) + Hp.line([[180, 190], [250, 290]], INK, 1.6) + '<circle cx="330" cy="470" r="205" fill="#f6e4dc" stroke="' + INK + '" stroke-width="3"/>' +
    Z.hemoglobin(330, 470, 1.25, { load: co ? ["o2", "co", "o2", "co"] : ["o2", "o2", "o2", "o2"] }) + lab(220, 360, 120, 330, "CO قعد مكانه", "#3d3d40", at(u, .9, .5), 22) + lab(330, 480, 330, 720, "الهيموجلوبين", OLIVE, at(u, 1.3, .5), 22);
});
// 6 · «طب أول حاجة بتتسرق منك إيه؟» — the kids you haven't had yet
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { var sm = smoker(250, 560, 1.9, t, { face: { eyes: .6, mouth: "neutral", brows: "worried" } }); return pp() + sm.svg + q(520, 300, at(u, .2, .3)); }, { tr: "out" });
shot([6, 1], still(320, 360, 1), function (u, d, t) { return pp() + Z.spermField(320, 330, 230, { n: 22, bad: .05 }) + chip("تحت الميكروسكوب", 470, 50, MUTE, 1) + chip("عيالك", 320, 640, OLIVE, at(u, .2, .3), 28); }, { tr: "fade" });
// 7 · fewer, slower, DNA broken
shot(7, still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.spermField(320, 210, 175, { n: 16, bad: .1 }) + chip("غير المدخن", 320, 400, OLIVE, 1) + G("", Z.spermField(320, 590, 160, { n: 7, bad: .6, slow: 0 }), at(u, .1, .5)) + chip("المدخن", 560, 760, ORANGE, at(u, .3, .3));
}, { tr: "out" });
shot([7, 1], fly(W, [320, 590, 1.6], 1.8), function (u, d, t) {
  return pp() + Z.spermField(320, 210, 175, { n: 16, bad: .1 }) + chip("غير المدخن", 320, 400, OLIVE, 1) + Z.spermField(320, 590, 160, { n: 7, bad: .6, slow: 1 }) + chip("بتبطّأ", 440, 720, ORANGE, at(u, 1.2, .3));
});
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.sperm(470, 220, 2.6, 0, { dna: true, speed: 4, tail: 120, amp: 10 }) + lab(478, 190, 380, 70, "الراس فيها الـDNA", OLIVE, at(u, .2, .5), 22) +
    G("", Z.dna(330, 560, 1.15, { broken: at(u, .6, .8) }), at(u, .3, .4)) + lab(330, 520, 520, 420, "كسر", "#d7261e", at(u, 1.3, .5), 24);
}, { tr: "in" });
// 8 · like a sack of seeds left by an exhaust pipe
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tailpipe(250, 300, 1.0) + Z.sack(330, 560, 1.15, { soot: .1 }) + lab(320, 470, 120, 480, "بذور", "#8f5f22", at(u, .3, .5), 24); }, { tr: "fade" });
shot([8, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.tailpipe(250, 300, 1.0) + Z.sack(330, 560, 1.15, { soot: .1 + .5 * at(u, 0, 1.6) }) + lab(320, 470, 120, 480, "بذور", "#8f5f22", 1, 24) + lab(395, 590, 540, 420, "سخام", "#3b3a3a", at(u, .8, .5), 24); });
shot([8, 2], fly(W, [330, 520, 1.5], 1.8), function (u, d, t) { return pp() + Z.tailpipe(250, 300, 1.0) + Z.sack(330, 560, 1.15, { soot: .6 }) + chip("نصه ميطلعش", 330, 380, ORANGE, at(u, 1.0, .3), 24); });
// 9 · «طب وبعدها؟» erections — years before the heart
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { var sm = smoker(250, 560, 1.9, t, { face: { eyes: .6, mouth: "neutral", brows: "worried" } }); return pp() + sm.svg + q(520, 300, at(u, .1, .3)); }, { tr: "out" });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + heartPanel(t, {}) + chip("القلب", 470, 90, "#b8322a", at(u, .1, .3)) + chip("بسنين قبله", 320, 680, ORANGE, at(u, .5, .3), 26); }, { tr: "fade" });
// 10 · heart artery 3–4 mm, penile artery about 1.5 mm
shot(10, fly(W, [330, 330, 1.35], 1.8), function (u, d, t) { return pp() + heartPanel(t, { hl: 1 }) + lab(355, 330, 540, 470, "شريان القلب", "#d7261e", at(u, .8, .5), 24); });
shot([10, 1], fly([330, 330, 1.35], W, 1.8), function (u, d, t) { return pp() + heartPanel(t, { hl: 1 }) + lab(355, 330, 540, 470, "شريان القلب", "#d7261e", 1, 24) + G("", Z.arteryRing(200, 620, 56), at(u, .8, .5)) + mm(144, 256, 700, at(u, 1.2, .6), "٣.٥ ملي"); });
shot([10, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + heartPanel(t, { hl: 1 }) + Z.arteryRing(200, 620, 56) + mm(144, 256, 700, 1, "٣.٥ ملي") + G("", Z.arteryRing(470, 620, 24), at(u, .2, .4)); });
shot([10, 3], fly(W, [330, 640, 1.7], 1.8), function (u, d, t) { return pp() + heartPanel(t, { hl: 1 }) + Z.arteryRing(200, 620, 56) + mm(144, 256, 700, 1, "٣.٥ ملي") + Z.arteryRing(470, 620, 24) + mm(446, 494, 700, at(u, .6, .6), "١.٥ ملي"); });
// 11 · thick hose, thin hose: the mud clogs the thin one first
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hoses(t, .25) + chip("خرطوم تخين", 200, 90, OLIVE, at(u, .1, .3)); }, { tr: "fade" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hoses(t, .25) + chip("خرطوم تخين", 200, 90, OLIVE, 1) + chip("خرطوم رفيع", 200, 430, ORANGE, at(u, .1, .3)); });
shot([11, 2], fly(W, [300, 520, 1.5], 1.8), function (u, d, t) { return pp() + hoses(t, .25 + .65 * at(u, 0, 2.2)) + chip("خرطوم تخين", 200, 90, OLIVE, 1) + chip("خرطوم رفيع", 200, 430, ORANGE, 1) + lab(300, 560, 470, 680, "اتسد", ORANGE, at(u, 1.8, .5), 24); });
// 12 · the next theft you see every day… in the mirror
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + mirrorFace(t, 0); }, { tr: "fade" });
shot([12, 2], fly(W, [320, 250, 1.45], 1.8), function (u, d, t) { return pp() + mirrorFace(t, 0) + chip("المراية", 320, 130, BLUE, at(u, .2, .3)); });
// 13 · the link-in-bio hook: the mirror blurs, a phone comes up, a finger taps the link
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(mirrorFace(t, 0), u, { phase: "in", w: 640, h: 786 }); });
// 14 · back to the mirror: less blood to the skin, the smoke breaks the collagen
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(mirrorFace(t, 0), u, { phase: "out", w: 640, h: 786 }); });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinBlock(70, 110, .85, { age: 0 }) + chip("جلد سليم", 140, 60, OLIVE, 1) + lab(260, 160, 540, 300, "شعيرات دموية", "#b8322a", at(u, .3, .5), 22) + lab(200, 220, 520, 70, "كولاجين", "#8f4c74", at(u, .8, .5), 22); }, { tr: "fade" });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.skinBlock(70, 110, .85, { age: 0 }) + chip("جلد سليم", 140, 60, OLIVE, 1) + lab(200, 220, 520, 70, "كولاجين", "#8f4c74", 1, 22) +
    G("", Z.skinBlock(70, 470, .85, { age: at(u, .2, 1.4) }), at(u, 0, .4)) + chip("جلد المدخن", 140, 420, ORANGE, at(u, .1, .3));
});
shot([14, 3], fly(W, [250, 600, 1.5], 1.8), function (u, d, t) { return pp() + Z.skinBlock(70, 110, .85, { age: 0 }) + Z.skinBlock(70, 470, .85, { age: 1 }) + chip("جلد المدخن", 140, 420, ORANGE, 1) + lab(222, 560, 450, 700, "كولاجين مكسّر", "#8f4c74", at(u, 1.2, .5), 22); });
// 15 · wrinkles early, hair thins and greys, the face ages before you
shot(15, fly([250, 600, 1.5], W, 1.8), function (u, d, t) { return pp() + Z.skinBlock(70, 110, .85, { age: 0 }) + Z.skinBlock(70, 470, .85, { age: 1 }) + lab(180, 520, 450, 420, "تجعيدة", "#8a4a34", at(u, .5, .5), 22); });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = .2 + .5 * at(u, .1, d); return pp() + mirrorFace(t, k) + lab(320, 150, 540, 60, "شيب بدري", MUTE, at(u, .5, .5), 22); }, { tr: "fade" });
shot([15, 2], fly(W, [320, 260, 1.5], 1.8), function (u, d, t) { var k = .7 + .3 * at(u, 0, d); return pp() + mirrorFace(t, k) + lab(320, 150, 540, 60, "شيب بدري", MUTE, 1, 22) + lab(355, 230, 520, 380, "تجاعيد", "#9a5a40", at(u, .9, .5), 22); });
// 16 · in your forties, with the money and the house…
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + faces(t) + chip("الأربعينات", 320, 600, ORANGE, at(u, .2, .3), 30); }, { tr: "fade" });
shot([16, 1], still(330, 470, 1.05), function (u, d, t) { return pp() + stairsScene(t, 0, 0) + chip("البيت", 150, 120, OLIVE, at(u, .3, .3), 26); }, { tr: "fade" });
// 17 · out of breath on the stairs, chasing your kid
shot(17, still(330, 470, 1.05), function (u, d, t) { return pp() + stairsScene(t, at(u, 0, 1.6), at(u, .5, .6)) + chip("نَفَسك", 150, 120, BLUE, at(u, .4, .3), 26); });
shot([17, 1], fly([330, 470, 1.05], [290, 450, 1.35], 1.8), function (u, d, t) { return pp() + stairsScene(t, 1, 1) + chip("بتنهج", 150, 260, ORANGE, at(u, 1.0, .3), 24); });
shot([17, 2], fly([290, 450, 1.35], [360, 420, 1.0], 1.8), function (u, d, t) { return pp() + stairsScene(t, 1, 1) + lab(560, 330, 560, 180, "ابنك", BLUE, at(u, .9, .5), 24); });
// 18 · the myth: the damage is done, no point quitting. No.
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var sm = smoker(250, 560, 1.9, t, { face: { eyes: .55, mouth: "neutral" } }); return pp() + sm.svg + chip("الضرر حصل خلاص", 430, 140, MUTE, at(u, .3, .3), 24); }, { tr: "fade" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { var sm = smoker(250, 560, 1.9, t, { face: { eyes: .55, mouth: "neutral" } }); return pp() + sm.svg + chip("الضرر حصل خلاص", 430, 140, MUTE, 1, 24) + chip("مفيش فايدة", 430, 220, MUTE, at(u, .1, .3), 24); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { var sm = smoker(250, 560, 1.9, t, { face: { eyes: .55, mouth: "neutral" } }); return pp() + sm.svg + chip("الضرر حصل خلاص", 430, 140, MUTE, 1, 24) + chip("مفيش فايدة", 430, 220, MUTE, 1, 24) + cross(430, 180, 1.6, at(u, 0, .4)); });
// 19 · after 20 minutes your pulse calms; in about 3 months new sperm
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + clockScene(t, at(u, 0, 1.4)) + ecg(t, 0) + chip("آخر سيجارة", 170, 380, MUTE, at(u, .1, .3)); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + clockScene(t, 1) + ecg(t, at(u, 0, 1)) + chip("النبض بيهدى", 470, 300, ORANGE, at(u, .2, .3)); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + clockScene(t, 1) + ecg(t, 1) + chip("النبض بيهدى", 470, 300, ORANGE, 1) + Z.calendar(170, 560, 1.15, { flip: 2 * at(u, .2, 1.4) }); });
shot([19, 3], fly(W, [330, 520, 1.2], 1.8), function (u, d, t) { return pp() + clockScene(t, 1) + ecg(t, 1) + Z.calendar(170, 560, 1.15, { flip: 2 }) + G("", Z.sperm(540 + 10 * Math.sin(t * 2), 500, 1.4, -20, { tail: 140 }), at(u, .5, .4)) + chip("حيوانات منوية جديدة", 470, 690, OLIVE, at(u, 1.1, .3)); });
// 20 · the recap: it narrows the blood, so it steals your kids, manhood, face and breath… before it kills you
var RECAP = [["خلفتك", ORANGE], ["رجولتك", ORANGE], ["وشك", ORANGE], ["نَفَسك", BLUE]];
function recap(i, u0) { var s = ""; for (var k = 0; k < RECAP.length; k++) if (k <= i) s += chip(RECAP[k][0], 400, 480 + k * 72, RECAP[k][1], k === i ? at(u0, 0, .3) : 1, 28) + cross(250, 480 + k * 72, .55, k === i ? at(u0, .2, .4) : 1); return s; }
function recapBase(t) { return Z.cigarette(320, 230, .62, { ash: .6, puff: .5 + .3 * Math.sin(t * 1.3), smokeH: 260, rot: -12 }) + Z.arteryRing(130, 380, 50, { plaque: 1 }); }
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recapBase(t) + chip("الدم بيضيق", 320, 400, ORANGE, at(u, .6, .3), 22); }, { tr: "fade" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recapBase(t) + recap(0, u); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recapBase(t) + recap(1, u); });
shot([20, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + recapBase(t) + recap(3, u); });
shot([20, 5], fly(W, [320, 300, 1.4], 1.8), function (u, d, t) { return pp() + recapBase(t) + recap(3, 9) + chip("قبل ما تموّتك", 320, 120, INK, at(u, .2, .3), 26); });
// 21 · the oddest: quit before 40, win back about 90%
function bar(k) { return '<g data-flat="1">' + Hp.rect(60, 330, 520, 54, "#e9e2d2", 2) + Hp.rect(60, 330, 430, 54, "#9fb98a", 0) + Hp.rect(490, 330, 90, 54, "#bd552f", 0, 0, ' opacity=".55"') +
  Hp.rect(490, 330, 90 * k, 54, "#9fb98a", 0) + Hp.rect(60, 330, 520, 54, "none", 2) + T("عمرك", 275, 365, 24, INK, 800) + Hp.line([[300, 300], [300, 420]], INK, 2) + T("40", 300, 290, 22, INK, 800) + '</g>'; }
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bar(0) + Z.cigarette(320, 620, .55, { burn: .2, ash: .1, puff: .4, smoke: true, smokeH: 180, rot: 0 }); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bar(0) + Z.cigarette(320, 620, .55, { burn: .2, ash: .1, puff: 0, smoke: false, rot: 0 }) + '<path d="M210 560 L430 680 M430 560 L210 680" stroke="#bd552f" stroke-width="10" stroke-linecap="round" opacity="' + f(.85 * at(u, .1, .4)) + '"/>'; });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + bar(.9 * k) + bigNum(count(90, k) + "%", "", 320, 200, 1, OLIVE, 110) + Z.cigarette(320, 620, .55, { burn: .2, ash: .1, puff: 0, smoke: false, rot: 0 }) + '<path d="M210 560 L430 680 M430 560 L210 680" stroke="#bd552f" stroke-width="10" stroke-linecap="round" opacity=".85"/>'; });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bar(.9) + bigNum("90%", "", 320, 200, 1, OLIVE, 110) + T("من السنين اللي كانت هتضيع", 320, 250, 26, INK, 800) + Z.cigarette(320, 620, .55, { burn: .2, ash: .1, puff: 0, smoke: false, rot: 0 }) + '<path d="M210 560 L430 680 M430 560 L210 680" stroke="#bd552f" stroke-width="10" stroke-linecap="round" opacity=".85"/>'; });
// 22 · one body… why not keep it at 100%?
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { var b = manF({ x: 260, y: 470, s: 1.2, face: { mouth: "smile", eyes: 1 } }); return pp() + b.svg + gauge(.55 + .45 * at(u, .3, 2.2)); }, { tr: "fade" });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS, l = LN[li], u = t - l.start, fit = function (inner) { return G('translate(35 0) scale(.84)', inner); };
  if (li === 0) { var cm = cigMacro(t, { lens: at(u, .4, .5) }), e = cm.cp(-10, 8), fl = cm.cp(-235, 6);
    s += fit(cm.svg + lab(cm.LX - 70, cm.LY - 20, 420, 120, "الجمرة 900°", ORANGE, at(u, .8, .4), 24) + lab(cm.LX + 95, cm.LY - 10, 470, 230, "رماد", MUTE, at(u, 1.0, .4), 22) +
      lab(e[0], e[1], 420, 700, "تبغ", "#7a4a1e", at(u, 1.2, .4), 22) + lab(fl[0], fl[1], 110, 740, "الفلتر", OLIVE, at(u, 1.3, .4), 22) + chip("+7000 مادة كيماوية", 470, 50, ORANGE, at(u, .2, .3), 22)); }
  else if (li === 1) s += fit(balcony(t));
  else s += fit(faces(t, u) + G("", Z.pack(60, 520, .62) + Z.pack(130, 540, .62) + Z.pack(95, 470, .62), at(u, 1.2, .3)) + bigNum(count(219000, at(u, 1.4, 1.2)), "", 430, 600, at(u, 1.3, .2), ORANGE, 64) + G("", T("سيجارة في 30 سنة", 430, 650, 26, INK, 800) + T("(علبة في اليوم)", 430, 690, 20, MUTE, 700), at(u, 1.6, .3)));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.cigarette(95, 120, .3, { ash: .5, puff: .5 + .4 * Math.sin(t * 2), smokeH: 280, rot: -25 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.arteryRing(80, 140, 46, { plaque: 1 }) + Z.sperm(250, 130, .9, -10, { tail: 90 }) + Z.skinBlock(330, 40, .36, { age: 1 }) + Z.puff(530, 140, 40 + 10 * Math.sin(t * 3), { k: 1 }) +
    callout("1", 40, 60, ease(u / .3)) + callout("2", 200, 60, ease(u / .3 - .5)) + callout("3", 330, 40, ease(u / .3 - 1)) + callout("4", 560, 40, ease(u / .3 - 1.5));
};
