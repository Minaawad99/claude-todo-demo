// ── «الشنطة على كتف واحد» — shots. Drawings in draw.js (BP.*), people from the shared person kit (seen from behind with
// the anatomy through the shirt, after Gray's plates 409 / 389). Camera: the «طب إزاي؟» move — the frame holds still on
// one drawing, then flies (eased, ~1.8 s) onto the part being talked about and back out. Life is in the drawing: he
// breathes, the bag swings a little, the loaded muscle glows, pain marks throb.
var FL = 727, RELAX = "#d9b3a6", CO = BP.C;
var W = [320, 393, 1], CM = [320, 340, 1.3], MID = [330, 330, 1.22], NECK = [355, 262, 2.0], SHL = [395, 250, 1.9], LOW = [320, 345, 1.75];
function glow(t) { var q = .5 + .5 * Math.sin(t * 4), A = [189, 85, 47], B = [226, 128, 84]; return "rgb(" + A.map(function (v, i) { return Math.round(v + (B[i] - v) * q); }).join(",") + ")"; }   // the loaded muscle breathes
// the man from behind; k 0..1 = how far the bag has gone onto one shoulder (lean, shrug, curve all follow)
function man(o, k) {
  k = k == null ? 0 : clamp(k);
  var p = Object.assign({ x: 330, y: 420, s: 1.45, lean: -5 * k, shrug: [0, 9 * k], spine: { bend: 7 * k } }, o);
  if (k > 0 && p.bag === undefined) p.bag = "one";
  return BP.back(p);
}
function scene(h) { return paper() + BP.floor(FL, 60, 600) + h.svg; }
function tagK(h, a, b, s, col, side, dy, k) { var q = h.T(a, b); return appear(k, BP.tag(q[0], q[1], s, col, side, dy)); }
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 14 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-22" width="' + w + '" height="44" rx="10" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>' + T(txt, 0, 9, 24, "#fbf8f1", 800)); }
function qmark(x, y, k, sz) { return appear(k, T("؟", x, y, sz || 120, ORANGE, 800)); }
function ouchK(x, y, r, k) { return k > 0 ? G("", BP.ouch(x, y, r * (.6 + .4 * k) * (1 + .14 * Math.sin((window.__t || 0) * 5 + x))), clamp(k)) : ""; }   // pain marks throb
function clock(x, y, t, k) { var a = t * 1.4; return iconBox(x, y, 120, '<circle r="40" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + BP.line([[0, 0], [Math.sin(a) * 30, -Math.cos(a) * 30]], INK, 3) + BP.line([[0, 0], [Math.sin(a / 12) * 20, -Math.cos(a / 12) * 20]], INK, 4), k); }

// 4 · «قبل ما نشرح… قاعدة صغيرة… جسمك عايز مركز تقله فوق رجليه»
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { var h = man({ spine: { bend: 0 } }, 0), c = h.T(40, 6); return scene(h) + appear(at(u, .2, .4), '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f(14 + 5 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/><circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="6" fill="' + ORANGE + '"/>'); });
shot([4, 2], fly(W, CM, 1.8), function (u, d, t) { var h = man({ spine: { bend: 0 } }, 0), c = h.T(40, 6); return scene(h) + '<circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="' + f(14 + 5 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/><circle cx="' + f(c[0]) + '" cy="' + f(c[1]) + '" r="6" fill="' + ORANGE + '"/>'; });
shot([4, 3], fly(CM, W, 1.8), function (u, d, t) { var h = man({}, 0); return scene(h) + appear(at(u, .1, .5), BP.plumb(h.T, FL)) + tagK(h, 40, 6, "مركز التقل", ORANGE, 1, 40, at(u, .5, .4)); });
hud([4, 1], 6, function (u, t) { return chip("القاعدة: التقل فوق رجليك", 320, 70, INK, ease(u / .4)); });
// 5 · without a bag both sides work the same, the column straight
shot(5, fly(W, LOW, 1.8), function (u, d, t) { return scene(man({ erector: [OLIVE, OLIVE] }, 0)); });
shot([5, 2], still(LOW[0], LOW[1], LOW[2]), function (u, d, t) { var h = man({ erector: [OLIVE, OLIVE] }, 0); return scene(h) + chip("بالتساوي", 320, 455, OLIVE, at(u, .1, .4)); });
shot([5, 3], fly(LOW, W, 1.6), function (u, d, t) { var h = man({}, 0); return scene(h) + check(540, 120, 1.2, at(u, .6, .5), OLIVE); });
// 6 · «طب إيه اللي بيحصل لما الوزن كله ييجي على كتف واحد؟» — the bag in the air over his right shoulder
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({}, 0)) + appear(at(u, .1, .4), BP.icon(470, 130 + 4 * Math.sin(t * 2), 1.2)) + qmark(580, 140, at(u, .4, .4)); });
shot([6, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, 1.2); return scene(man({}, 0)) + BP.icon(lerp(470, 425, k), lerp(130, 215, k), lerp(1.2, .9, k)) + BP.arrow([520, 210], [470, 250], ORANGE, 4) + qmark(580, 140, 1); });
// 7 · the back leans away to balance it — like a bucket of water in one hand
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, 0, 1.4), h = man({}, k); return scene(h) + appear(at(u, 1.2, .4), BP.arrow(h.T(150, -12), [h.T(150, -12)[0] - 80, h.T(150, -12)[1] - 4], BLUE, 5)); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { var h = man({}, 1), q = h.T(40, 40); return scene(h) + BP.plumb(h.T, FL) + appear(at(u, 0, .4), BP.arrow([q[0] + 50, q[1]], [q[0] + 50, q[1] + 100], ORANGE, 5) + T("الوزن", q[0] + 60, q[1] + 140, 24, ORANGE, 800)); });
function bucketMan(u, t, k) {
  var o = { x: 300, y: 430, s: 1.35, outfit: BP.OUT, lean: 7 * k, head: { tilt: -4 * k }, face: { mouth: "frown", brows: "worried", eyes: Math.sin(t * 2.3) > .96 ? .05 : .9 }, breath: .5 + .5 * Math.sin(t * 2.2),
    arms: [{ to: [300 - 62 * 1.35, 430 + 18 * 1.35], hand: "fist", straight: true }, { rel: [lerp(20, 110, k), lerp(128, 30, k)], hand: "open", straight: k > .5 }] };
  var p = PERSON.front(o), wr = p.joints.wr[0];
  return paper() + BP.floor(FL + 4, 60, 600) + p.svg + BP.bucket(wr[0], wr[1] + 6, 1.35);
}
shot([7, 3], still(W[0], W[1], W[2]), function (u, d, t) { return bucketMan(u, t, at(u, .2, 1)) + iconBox(540, 110, 120, BP.icon(0, 0, .7), at(u, 0, .3)); });
shot([7, 4], still(W[0], W[1], W[2]), function (u, d, t) { return bucketMan(u, t, 1) + iconBox(540, 110, 120, BP.icon(0, 0, .7), 1) + appear(at(u, 0, .4), BP.arrow([200, 230], [320, 230], BLUE, 5) + T("بيميل", 260, 210, 24, BLUE, 800)); });
// 8 · and the loaded shoulder rises so the strap doesn't slip
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({}, 1)); });
shot([8, 1], fly(W, SHL, 1.8), function (u, d, t) {
  var h = man({}, 1), a = h.J.sh[0], b = h.J.sh[1], k = at(u, .6, .8), m = (a[1] - b[1]) / (b[0] - a[0]);
  return scene(h) + G("", '<path d="M' + f(a[0] - 40) + ' ' + f(b[1]) + ' H' + f(b[0] + 70) + '" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="6 6"/>' + BP.line([[a[0] - 40, a[1] + m * 40], [b[0] + 70, b[1] - m * 70]], ORANGE, 3), k);
});
shot([8, 2], still(SHL[0], SHL[1], SHL[2]), function (u, d, t) {
  var h = man({}, 1), a = h.J.sh[0], b = h.J.sh[1], m = (a[1] - b[1]) / (b[0] - a[0]);
  return scene(h) + '<path d="M' + f(a[0] - 40) + ' ' + f(b[1]) + ' H' + f(b[0] + 70) + '" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="6 6"/>' + BP.line([[a[0] - 40, a[1] + m * 40], [b[0] + 70, b[1] - m * 70]], ORANGE, 3) +
    BP.arrow([b[0] + 30, b[1] + 30], [b[0] + 30, b[1] - 10 - 4 * Math.sin(t * 5)], ORANGE, 4) + tagK(h, 120, 40, "بيترفع", ORANGE, 1, -50, at(u, .2, .4));
});
// 9 · «طب مين اللي بيدفع التمن؟» — a magnifier over the neck
shot(9, fly(SHL, W, 1.2), function (u, d, t) {
  var h = man({ trap: [RELAX, RELAX] }, 1); return scene(h) + appear(at(u, .2, .4), '<circle cx="390" cy="235" r="70" fill="#fbf8f1" fill-opacity=".15" stroke="' + INK + '" stroke-width="6"/>' + BP.line([[440, 285], [510, 355]], INK, 14)) + qmark(570, 150, at(u, .3, .3), 100);
});
// 10 · the trapezius, behind the neck, stays tight the whole time the bag is on
shot(10, fly(W, NECK, 1.8), function (u, d, t) { var k = at(u, .8, 1); return scene(man({ trap: [RELAX, k > .5 ? glow(t) : RELAX] }, 1)); });
shot([10, 1], still(NECK[0], NECK[1], NECK[2]), function (u, d, t) { var h = man({ trap: [RELAX, glow(t)] }, 1); return scene(h) + tagK(h, 134, 8, "الترابيزيوس", ORANGE, 1, -40, at(u, .1, .4)); });
shot([10, 2], still(NECK[0], NECK[1], NECK[2]), function (u, d, t) { var h = man({ trap: [RELAX, glow(t)] }, 1); return scene(h) + tagK(h, 124, 22, "مشدودة", ORANGE, 1, -50, at(u, 0, .3)) + appear(at(u, .4, .3), T("مرتاحة", 285, 300, 18, MUTE, 800)); });
shot([10, 3], still(NECK[0], NECK[1], NECK[2]), function (u, d, t) { var h = man({ trap: [RELAX, glow(t)] }, 1); return scene(h) + tagK(h, 124, 22, "مشدودة", ORANGE, 1, -50, 1) + clock(250, 170, t, at(u, .1, .3)); });
// 11 · the odd part isn't here… it's where the pain shows up (the cliffhanger)
shot(11, fly(NECK, W, 1.8), function (u, d, t) { return scene(man({ erector: [RELAX, RELAX] }, 1)); });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var h = man({ erector: [RELAX, RELAX] }, 1), p = .35 + .25 * Math.sin(t * 5);
  return scene(h) + G("", BP.ouch(h.T(40, -30)[0], h.T(40, -30)[1], 40) + BP.ouch(h.T(40, 30)[0], h.T(40, 30)[1], 40), p) + appear(at(u, .2, .3), '<circle cx="320" cy="120" r="62" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' + T("؟", 320, 158, 96, "#fbf8f1", 800));
});
// 12–13 · the bio line: the drawing blurs, a hand taps the link; «نرجع للشنطة» and the blur clears
function cliff(t) { var h = man({ erector: [RELAX, RELAX] }, 1); return BP.floor(FL, 60, 600) + h.svg + '<circle cx="320" cy="120" r="62" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="3"/>' + T("؟", 320, 158, 96, "#fbf8f1", 800); }
function blurred(b, inner) { return '<defs><filter id="bl' + (++CLIPN) + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="' + f(b) + '"/></filter></defs><g filter="url(#bl' + CLIPN + ')" opacity="' + f(1 - .03 * b) + '">' + inner + '</g>'; }
shot(12, still(W[0], W[1], W[2]), function (u, d, t) {
  var b = 10 * at(u, 0, .6), tap = u > 1.8 ? clamp(((u - 1.8) % 1.2) / .6) : 0;
  return paper() + blurred(b, cliff(t)) + appear(at(u, .3, .4), BP.phone(320, 440, tap)) + chip("اللينك في البايو ↑", 320, 140, "#c99a2a", at(u, .5, .3));
});
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { var b = 10 * (1 - at(u, 0, .5)); return paper() + blurred(b, cliff(t)); });
// 14 · the bag is on the right… but the muscles on the LEFT of the spine do the most work, to keep him from tipping
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { var h = man({ erector: [RELAX, RELAX] }, 1); return scene(h) + tagK(h, 60, 62, "الشنطة هنا", BLUE, 1, 150, at(u, .1, .4)); });
shot([14, 1], fly(W, LOW, 1.8), function (u, d, t) { var k = at(u, .8, .6); return scene(man({ erector: [k > .5 ? glow(t) : RELAX, RELAX] }, 1)); });
shot([14, 2], still(LOW[0], LOW[1], LOW[2]), function (u, d, t) { var h = man({ erector: [glow(t), RELAX] }, 1); return scene(h) + tagK(h, 50, -16, "شغالة أكتر", ORANGE, 1, 110, at(u, .1, .4)); });
shot([14, 3], still(LOW[0], LOW[1], LOW[2]), function (u, d, t) {
  var h = man({ erector: [glow(t), RELAX] }, 1), a = h.T(80, -16); return scene(h) + tagK(h, 50, -16, "شغالة أكتر", ORANGE, 1, 110, 1) + appear(at(u, 0, .4), BP.arrow([a[0], a[1]], [a[0] - 4, a[1] + 60 + 6 * Math.sin(t * 5)], ORANGE, 5));
});
// 15 · the heavier and longer, the more they tire; by evening: a tight neck, a sore back, a headache
shot(15, fly(LOW, W, 1.8), function (u, d, t) { return scene(man({ erector: [glow(t), RELAX], trap: [RELAX, glow(t)] }, 1)) + chip("تقيلة", 520, 470, ORANGE, at(u, .4, .3)); });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({ erector: [glow(t), RELAX], trap: [RELAX, glow(t)] }, 1)) + chip("تقيلة", 520, 470, ORANGE, 1) + clock(495, 150, t * 3, at(u, 0, .3)); });
function tired(u, t, li) {
  var o = { x: 320, y: 430, s: 1.35, outfit: BP.OUT, slump: .4, head: { tilt: 8 }, breath: .5 + .5 * Math.sin(t * 1.6), face: { mouth: "frown", brows: "worried", eyes: Math.sin(t * 2.3) > .95 ? .05 : .55, tired: true } };
  var p = PERSON.front(o), hd = p.joints.head;
  return { svg: paper() + BP.floor(FL + 4, 60, 600) + p.svg, hd: hd, hip: p.joints.hip[0] };
}
shot([15, 3], fly(W, MID, 1.8), function (u, d, t) { var m = tired(u, t); return m.svg + clock(495, 150, t * 3, 1); });
shot([15, 4], still(MID[0], MID[1], MID[2]), function (u, d, t) { var m = tired(u, t); return m.svg + clock(495, 150, t * 3, 1) + ouchK(m.hd[0] + 36, m.hd[1] + 66, 40, at(u, 0, .3)); });
shot([15, 5], still(MID[0], MID[1], MID[2]), function (u, d, t) { var m = tired(u, t); return m.svg + clock(495, 150, t * 3, 1) + ouchK(m.hd[0] + 36, m.hd[1] + 66, 40, 1) + ouchK(m.hip[0] - 40, m.hip[1] - 40, 40, at(u, 0, .3)); });
shot([15, 6], still(MID[0], MID[1], MID[2]), function (u, d, t) { var m = tired(u, t); return m.svg + clock(495, 150, t * 3, 1) + ouchK(m.hd[0] + 36, m.hd[1] + 66, 40, 1) + ouchK(m.hip[0] - 40, m.hip[1] - 40, 40, 1) + ouchK(m.hd[0] - 10, m.hd[1] - 60, 40, at(u, 0, .3)); });
// 16 · the fix: both shoulders, the load split in half, the back straight again
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({ erector: [RELAX, RELAX] }, 1)) + qmark(540, 160, at(u, .1, .3)); });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = 1 - at(u, 0, 1); return scene(man({ bag: "two", lean: -5 * k, shrug: [0, 9 * k], spine: { bend: 7 * k } }, 0)); });
shot([16, 2], fly(W, MID, 1.8), function (u, d, t) {
  var h = man({ bag: "two" }, 0); return scene(h) + [0, 1].map(function (i) { var sh = h.J.sh[i]; return appear(at(u, i * .3, .4), BP.arrow([sh[0], sh[1] - 110 + 6 * Math.sin(t * 3)], [sh[0], sh[1] - 30 + 6 * Math.sin(t * 3)], OLIVE, 5) + T("½", sh[0], sh[1] - 124, 34, OLIVE, 800)); }).join("");
});
shot([16, 3], still(MID[0], MID[1], MID[2]), function (u, d, t) {
  var h = man({ bag: "two" }, 0); return scene(h) + [0, 1].map(function (i) { var sh = h.J.sh[i]; return BP.arrow([sh[0], sh[1] - 110 + 6 * Math.sin(t * 3)], [sh[0], sh[1] - 30 + 6 * Math.sin(t * 3)], OLIVE, 5) + T("½", sh[0], sh[1] - 124, 34, OLIVE, 800); }).join("") + appear(at(u, .1, .4), BP.plumb(h.T, FL, OLIVE)) + check(530, 130, 1.2, at(u, .5, .5), OLIVE);
});
// 17 · like two supermarket bags, one in each hand
function bags(u, t, kx) {
  var br = .5 + .5 * Math.sin(t * 2.2), bl = Math.sin(t * 2.3) > .96 ? .05 : 1;
  var a = PERSON.front({ x: 190, y: 440, s: 1.1, outfit: BP.OUT, breath: br, face: { mouth: "smile", eyes: bl }, arms: [{ to: [190 - 52 * 1.1, 446], hand: "fist", straight: true }, { to: [190 + 52 * 1.1, 446], hand: "fist", straight: true }] });
  var b = PERSON.front({ x: 460, y: 440, s: 1.1, outfit: BP.OUT, breath: br, lean: 8, face: { mouth: "frown", brows: "worried", eyes: bl }, arms: [{}, { to: [460 + 66 * 1.1, 446], hand: "fist", straight: true }] });
  var wa = a.joints.wr, wb = b.joints.wr[1];
  return paper() + BP.floor(FL - 50, 40, 620) + a.svg + BP.shopBag(wa[0][0], wa[0][1] + 8, 1.1) + BP.shopBag(wa[1][0], wa[1][1] + 8, 1.1, "#e8dcc4") +
    G("", b.svg + BP.shopBag(wb[0] - 8, wb[1] + 8, 1.1) + BP.shopBag(wb[0] + 10, wb[1] + 12, 1.1, "#e8dcc4"), kx);
}
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return bags(u, t, at(u, .6, .4)) + check(190, 100, 1.2, at(u, .2, .5), OLIVE); });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return bags(u, t, 1) + check(190, 100, 1.2, 1, OLIVE) + cross(460, 100, 1, at(u, 0, .5)); });
// 18 · tighten the straps so it sits against the back; no more than a tenth of your weight
var TW = [320, 330, 1.35];
shot(18, still(W[0], W[1], W[2]), function (u, d, t) {
  var h = man({ x: 250, bag: "two" }, 0), sh = h.J.sh, k = Math.sin(t * 5) * 6;
  return scene(h) + appear(at(u, .1, .3), BP.arrow([sh[0][0] - 50, sh[0][1] + 80 + k], [sh[0][0] - 20, sh[0][1] + 30 + k], ORANGE, 4) + BP.arrow([sh[1][0] + 50, sh[1][1] + 80 + k], [sh[1][0] + 20, sh[1][1] + 30 + k], ORANGE, 4));
});
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { var h = man({ x: 250, bag: "two" }, 0); return scene(h) + tagK(h, 70, 0, "لازقة", OLIVE, 1, -30, at(u, .1, .4)); });
function scale(u, t, k) {
  return appear(k, '<rect x="430" y="470" width="150" height="34" rx="6" fill="#d6d2c6" stroke="' + INK + '" stroke-width="2.4"/><rect x="455" y="500" width="100" height="16" fill="' + INK + '"/>' + BP.icon(505, 430, .55) +
    '<rect x="445" y="545" width="120" height="58" rx="8" fill="' + INK + '"/>' + T("7 كجم", 505, 586, 28, "#e9b949", 800) + '<rect x="430" y="150" width="160" height="110" rx="10" fill="#f6f0e2" stroke="' + INK + '" stroke-width="2.6"/>' +
    T("وزنك 70", 510, 200, 30, INK, 800) + T("الشنطة 7", 510, 242, 28, ORANGE, 800));
}
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({ x: 250, bag: "two" }, 0)) + scale(u, t, at(u, 0, .4)); });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({ x: 250, bag: "two" }, 0)) + scale(u, t, 1) + bigNum("10%", "من وزنك", 505, 680, at(u, 0, .3), ORANGE, 52); });
// 19 · many think the catastrophe is a spine bent for good. No.
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return scene(man({}, 1)); });
shot([19, 1], fly(W, [330, 330, 1.5], 1.6), function (u, d, t) { return scene(man({}, 1)) + chip("تعوّج دائم؟", 330, 120, CO.RED, at(u, .3, .3)); });
shot([19, 3], still(330, 330, 1.5), function (u, d, t) { return scene(man({}, 1)) + chip("تعوّج دائم؟", 330, 120, CO.RED, 1) + cross(330, 120, 1.3, at(u, 0, .4)); });
// 20 · the lean goes the moment the bag comes off… the catastrophe is the pain that comes back every day, and grows
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { var k = 1 - at(u, .3, 1.2); return scene(man({ bag: k > .5 ? "one" : null }, k)) + appear(at(u, 1.2, .4), T("اقلعها", 320, 120, 30, OLIVE, 800)) + check(540, 120, 1.1, at(u, 1.6, .5), OLIVE); });
var DAYS = ["سبت", "حد", "اتنين", "تلات", "أربع", "خميس"];
function week(u, t, n, grow) {
  var s = paper(); DAYS.forEach(function (dname, i) { var x = 60 + (i % 3) * 180, y = 150 + Math.floor(i / 3) * 260, k = clamp(n - i);
    if (k <= 0) return; s += appear(k, '<rect x="' + x + '" y="' + y + '" width="160" height="210" rx="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/><rect x="' + x + '" y="' + y + '" width="160" height="50" rx="8" fill="' + CO.RED + '" stroke="' + INK + '" stroke-width="2.6"/>' + T(dname, x + 80, y + 36, 24, "#fbf8f1", 800) + BP.ouch(x + 80, y + 160, 26 + i * 6 * grow)); });
  return s;
}
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return week(u, t, u * 3, 0); });
shot([20, 4], still(W[0], W[1], W[2]), function (u, d, t) { return week(u, t, 6, at(u, 0, 1.2)); });
// 21 · the recap: weight on one side → the back leans → muscles tighten → pain at the end of the day
var STEPS = [["وزن على ناحية", function () { return BP.icon(0, 0, .7); }], ["ضهر بيميل", function () { return BP.line([[0, 60], [10, 20], [6, -20], [-10, -60]], INK, 10) + BP.line([[0, 60], [10, 20], [6, -20], [-10, -60]], "#efe6d2", 6); }],
  ["عضلات بتتشد", function (t) { return '<path d="' + BP.P([[-50, 0], [-20, -24], [20, -24], [50, 0], [20, 24], [-20, 24]], true) + '" fill="' + glow(t) + '" stroke="' + INK + '" stroke-width="3"/>' + BP.line([[-40, -6], [40, -6]], "rgba(0,0,0,.3)", 2) + BP.line([[-40, 8], [40, 8]], "rgba(0,0,0,.3)", 2); }],
  ["وجع آخر اليوم", function () { return BP.ouch(0, 20, 60); }]];
function recap(u, t, n) {
  var s = paper(); STEPS.forEach(function (st, i) { var k = clamp(n - i), y = 130 + i * 165; if (k <= 0) return;
    s += appear(k, '<circle cx="90" cy="' + y + '" r="28" fill="' + INK + '"/>' + N(String(i + 1), 90, y + 10, 28, "#fbf8f1") + '<g transform="translate(220 ' + y + ')">' + st[1](t) + '</g>' + T(st[0], 585, y + 10, 32, i === 3 ? ORANGE : INK, 800, "start")) + (i < 3 && n > i + 1 ? BP.arrow([90, y + 34], [90, y + 128], MUTE, 3) : ""); });
  return s;
}
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return recap(u, t, 0); });
[1, 2, 3, 4].forEach(function (j) { shot([21, j], still(W[0], W[1], W[2]), function (u, d, t) { return recap(u, t, j - 1 + at(u, 0, .4)); }); });
// 22 · the oddest: a bag hanging down to the waist tires the back more than the same weight up high
function sideMan(x, low, t) {
  var o = { s: 1.05, dir: 1, lean: low ? 9 : 3, outfit: BP.OUT, breath: .5 + .5 * Math.sin(t * 2.2), arms: [{ sh: 6, el: 20, hand: "hang" }, { sh: -4, el: 16, hand: "hang" }], face: low ? { mouth: "frown", brows: "worried" } : {} };
  o.x = x; o.y = PERSON.sideHipY(o, FL);
  var bg = BP.bagSide({ x: o.x, y: o.y, s: o.s, dir: 1, lean: o.lean, low: low });
  return { svg: PERSON.side(o).svg + bg.svg, c: bg.c };
}
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { var m = sideMan(200, false, t); return paper() + BP.floor(FL, 40, 620) + m.svg + appear(at(u, .2, .3), T("لازقة فوق", 200, 160, 26, OLIVE, 800)) + check(200, 90, 1.1, at(u, .4, .5), OLIVE); });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { var m = sideMan(200, false, t), n = sideMan(470, true, t); return paper() + BP.floor(FL, 40, 620) + m.svg + T("لازقة فوق", 200, 160, 26, OLIVE, 800) + check(200, 90, 1.1, 1, OLIVE) + appear(at(u, 0, .4), n.svg + T("نازلة لحد الوسط", 470, 160, 26, ORANGE, 800)); });
shot([22, 2], fly(W, [400, 470, 1.6], 1.6), function (u, d, t) {
  var m = sideMan(200, false, t), n = sideMan(470, true, t); return paper() + BP.floor(FL, 40, 620) + m.svg + n.svg + T("لازقة فوق", 200, 160, 26, OLIVE, 800) + T("نازلة لحد الوسط", 470, 160, 26, ORANGE, 800) + check(200, 90, 1.1, 1, OLIVE) +
    appear(at(u, .6, .4), BP.arrow(n.c, [n.c[0] - 60 - 6 * Math.sin(t * 5), n.c[1] + 36], ORANGE, 6));
});
shot([22, 4], fly([400, 470, 1.6], W, 1.6), function (u, d, t) { var m = sideMan(200, false, t), n = sideMan(470, true, t); return paper() + BP.floor(FL, 40, 620) + m.svg + n.svg + T("لازقة فوق", 200, 160, 26, OLIVE, 800) + T("نازلة لحد الوسط", 470, 160, 26, ORANGE, 800) + check(200, 90, 1.1, 1, OLIVE) + cross(470, 90, 1, at(u, .2, .5)) + BP.arrow(n.c, [n.c[0] - 60, n.c[1] + 36], ORANGE, 6); });
// 23 · if the pain doesn't go, see an orthopaedic doctor
function xray() { var s = '<rect x="50" y="130" width="230" height="400" fill="#1e2226" stroke="' + INK + '" stroke-width="4"/>'; for (var v = 0; v < 17; v++) { var y = 170 + v * 20, w = v > 11 ? 14 : 10; s += '<rect x="' + (153 - w) + '" y="' + y + '" width="' + (2 * w + 4) + '" height="14" rx="4" fill="#e8eef0" opacity=".9"/>'; }
  for (var r = 0; r < 10; r++) { var yr = 180 + r * 22; s += BP.line([[150, yr], [110, yr + 10], [80, yr + 34]], "rgba(232,238,240,.55)", 4) + BP.line([[170, yr], [210, yr + 10], [240, yr + 34]], "rgba(232,238,240,.55)", 4); } return s; }
shot(23, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, .2, .8), doc = PERSON.front({ x: 420, y: 440, s: 1.25, outfit: "doctor", breath: .5 + .5 * Math.sin(t * 2.2), face: { mouth: "smile", eyes: Math.sin(t * 2.3) > .96 ? .05 : 1 }, head: { turn: -.4 }, arms: [{ rel: [lerp(-10, -120, k), lerp(128, -40, k)], hand: "point", straight: k > .5 }, {}] });
  return paper() + BP.floor(FL, 60, 600) + appear(at(u, 0, .4), xray()) + doc.svg;
});

// ── the hook card, the bumper and the summary art ──
SCENE.intro = function (svg, t, li) {
  // 0: «اوعى!» — the bag goes onto one shoulder; 1: the catastrophe — the column bends, the trapezius glows; 2: the pains
  var k = li === 0 ? clamp((t - LN[0].start - .3) / 1.2) : 1, o = { x: 300, y: 382, s: 1.25 };
  if (li >= 1) { o.spine = { bend: 7 }; o.trap = [RELAX, glow(t)]; }
  var h = man(o, k), s = BP.floor(382 + 266, 40, 570) + h.svg;
  if (li === 0) s += G('translate(470 90) rotate(-8) scale(' + f(pop((t - LN[0].start) / .5)) + ')', '<rect x="-70" y="-32" width="140" height="64" rx="10" fill="' + CO.RED + '" stroke="' + INK + '" stroke-width="2.4"/>' + T("اوعى!", 0, 14, 36, "#fbf8f1", 800));
  if (li === 1) s += G("", BP.tag(h.T(132, 10)[0], h.T(132, 10)[1], "كارثة", ORANGE, 1, -60), ease((t - LN[1].start - 1) / .4));
  if (li >= 2) { var l2 = LN[2], a = function (dt) { return ease((t - l2.start - dt) / .3); };
    s += ouchK(h.T(140, 14)[0], h.T(140, 14)[1], 36, a(.6)) + ouchK(h.T(40, -26)[0], h.T(40, -26)[1], 36, a(1.4)) + ouchK(h.J.head[0], h.J.head[1] - 70, 36, a(2.6));
    s += iconBox(90, 100, 150, '<clipPath id="fc9"><rect x="-72" y="-72" width="144" height="144"/></clipPath><g clip-path="url(#fc9)">' + PERSON.head([0, 10], 1.9, -6, { face: { mouth: "frown", eyes: Math.sin(t * 2.3) > .96 ? .05 : .8, brows: "worried", look: [.4, .2] } }, PERSON.colors) + '</g>', a(0)); }
  if (li >= 2) { var z = 1 + .22 * ease((t - LN[2].start - 2.9) / 1.8), c = h.T(120, 0); if (z > 1) s = '<g transform="translate(' + f(c[0]) + ' ' + f(c[1]) + ') scale(' + f(z) + ') translate(' + f(-c[0]) + ' ' + f(-c[1]) + ')">' + s + '</g>'; }
  return s;
};
SCENE.bumper = function (u, t) { return BP.icon(90, 105 + 3 * Math.sin(t * 2), 1.15); };
SCENE.outro = function (svg, u, t) {
  var a = man({ x: 180, y: 150, s: .42, trap: [RELAX, glow(t)] }, 1), b = man({ x: 420, y: 150, s: .42, bag: "two" }, 0);
  return BP.floor(150 + 92, 60, 540) + a.svg + b.svg + cross(180, 30, .7, ease(u / .4)) + check(420, 30, .8, ease(u / .4 - .5), OLIVE);
};
