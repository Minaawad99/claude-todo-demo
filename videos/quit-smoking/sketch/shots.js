// ── «آخر سيجارة» — shots. Drawings in draw.js (QS.*, traced from real photos, ../refs/SOURCES.md); the approved sheet is ../review-drawings.jpg.
// Camera: dead still, then an eased ~1.8 s fly onto the part being talked about and back. Every acted gesture is a measured clip (MOCAP).
var Z = QS, RED = "#c0392b", GREEN = "#5e7a3a", DARK = "#2a2016", CO = "#3a3b42", W = [320, 393, 1];
var SHIRT = { top: "shirt", feet: "shoes", colors: { shirt: "#3f6f9f", shirtD: "#2b5078", pants: "#4a4a52", pantsD: "#33333a" } };
var OLD = { base: "home", colors: { shirt: "#8a6d4a", shirtD: "#6a5136", hair: "#c9c4bb", hairL: "#eeeae2" } };
function pp() { return paper() + Z.DEFS; }
// the drawings carry their own shading, so the template's autoShade is told to leave them (it also keeps the frame fast)
function sc(start, cam, fn, tr) { shot(start, cam || still(W[0], W[1], 1), function (u, d, t) { return pp() + '<g data-flat="1">' + fn(u, d, t) + '</g>'; }, tr ? { tr: tr } : null); }
function man(o) { return PERSON.front(Object.assign({ outfit: SHIRT, breath: .5 + .5 * Math.sin(window.__t * 1.6) }, o)); }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 25; var w = txt.length * sz * .56 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800).replace('style="', 'style="direction:rtl;')); }
function big(txt, x, y, sz, col, k) { return G("", T(txt, x, y, sz, col, 800).replace('<text ', '<text paint-order="stroke" stroke="' + PAPER + '" stroke-width="8" ').replace('style="', 'style="direction:rtl;'), clamp(k == null ? 1 : k)); }
function no(x, y, s, k) { k = clamp(k); return k <= 0 ? "" : draw("M" + (x - s) + " " + (y - s) + " L" + (x + s) + " " + (y + s), k * 2, RED, s * .3) + draw("M" + (x + s) + " " + (y - s) + " L" + (x - s) + " " + (y + s), k * 2 - 1, RED, s * .3); }
function yes(x, y, s, k) { return check(x, y, s, k, GREEN); }
function blinkEye(t, e) { var b = (t * .31) % 1; return b < .035 ? .05 : e; }
function mid(J) { return [(J.sh[0][0] + J.sh[1][0]) / 2, (J.sh[0][1] + J.sh[1][1]) / 2]; }
function chest(P, s, o) { o = o || {}; var m = mid(P.joints), w = 41 * s, h = 88 * s, y = m[1] - 3 * s;
  var B = [[m[0] - w * .55, y], [m[0], y - 4 * s], [m[0] + w * .55, y], [m[0] + w, y + h * .3], [m[0] + w * .98, y + h * .8], [m[0] + w * .6, y + h], [m[0], y + h * 1.03], [m[0] - w * .6, y + h], [m[0] - w * .98, y + h * .8], [m[0] - w, y + h * .3]];
  return Z.solid(B, "#6e2620", 3, "qsin") + Z.clipTo(B, Z.lungs(m[0], y + h * .43, s * .158, { tar: o.tar || 0, noLarynx: 1 }) + Z.heart(m[0] + 5 * s, y + h * .62, s * .068, { rate: o.rate || 1.4 })); }
// ── measured gestures ──
function sm(k) { k = clamp(k); return k * k * (3 - 2 * k); }
function L2(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
// a cough into the fist (clip coughFist): time, head and trunk as filmed; the fist is pinned on the mouth while it is up
function cough(tc, x, y, s, face, outfit) { var q = MOCAP.pose("coughFist", tc, ["fist", "relaxed"]), base = { x: x, y: y, s: s, lean: q.lean, head: { tilt: q.head.tilt * .6, turn: q.head.turn * .45, nod: .25 }, face: face };
  var J = PERSON.front(Object.assign({ outfit: SHIRT, arms: q.arms }, base)).joints, k = sm((y - J.wr[0][1]) / s / 60 - .15), W0 = J.wr[0], E0 = J.el[0], H = J.head;
  var P = man(Object.assign(base, { arms: [{ elTo: L2(E0, [H[0] - 50 * s, H[1] + 86 * s], k), to: L2(W0, [H[0] - 15 * s, H[1] + 37 * s], k), rot: q.arms[0].rot + 14 * k, hand: "fist", front: k > .3 }, q.arms[1]] })); P.k = k; return P; }
// the hand to the forehead (clip foreheadHand): the fingertips land on the forehead
function forehead(tc, x, y, s, face) { var q = MOCAP.pose("foreheadHand", tc, ["relaxed", "flat"]), base = { x: x, y: y, s: s, lean: q.lean, head: { tilt: q.head.tilt * .45, turn: q.head.turn * .5, nod: .2 }, face: face };
  var J = PERSON.front(Object.assign({ outfit: SHIRT, arms: q.arms }, base)).joints, w = J.wr[1], H = J.head, k = sm(((y - w[1]) / s - 130) / 45), up = (y - w[1]) / s > 70;
  return man(Object.assign(base, { arms: [q.arms[0], { elTo: L2(J.el[1], [H[0] + 92 * s, H[1] + 14 * s], k), to: L2(w, [H[0] + 47 * s, H[1] - 8 * s], k), rot: q.arms[1].rot + (204 - q.arms[1].rot) * k, hand: "flat", front: up }] })); }
// the smoker in profile (clip smokeSide): hand at the lips, then down as he breathes out
function smoker(tc, x, y, s, cigOn) { var q = MOCAP.pose("smokeSide", tc, ["relaxed", "relaxed"]), a = q.arms[0], k = tc < 3 ? sm((tc - .5) / 1.1) : 1 - sm((tc - 5) / .75);
  var arms = [{ sh: a.sh + 22 * k, el: a.el + 37 * k, hand: "relaxed" }, { sh: 4, el: 12 + 2 * Math.sin(tc), hand: "relaxed" }];
  var o = { x: x, y: y, s: s, outfit: SHIRT, face: { eyes: .4 + .25 * (1 - k), mouth: k > .5 ? "neutral" : "open", stubble: true }, breath: .5 + .5 * Math.sin(tc * 1.4), arms: arms }, P = PERSON.side(o), J = P.joints;
  var ref = PERSON.side(Object.assign({}, o, { arms: [{ sh: 52, el: 140, hand: "relaxed" }, arms[1]] })).joints, mo = ref.mouth || [J.head[0] + 28 * s, J.head[1] + 16 * s], an = function (Q) { return Math.atan2(Q.wrist[1] - Q.elbow[1], Q.wrist[0] - Q.elbow[0]); };
  var da = an(J) - an(ref), dx = mo[0] - 8 - ref.wrist[0], dy = mo[1] - ref.wrist[1], cx = J.wrist[0] + dx * Math.cos(da) - dy * Math.sin(da), cy = J.wrist[1] + dx * Math.sin(da) + dy * Math.cos(da), rot = -6 + da * 57.3, L = 190 * .82, tip = [cx + Math.cos(rot / 57.3) * (L + 24), cy + Math.sin(rot / 57.3) * (L + 24)];
  var out = P.svg + Z.cig(cx, cy, rot, .82, { L: 190, lit: 1, ash: 30 }) + Z.smoke(tip[0], tip[1] - 12, 280, { w: 40, op: .22 });
  var e = clamp((tc - 5.3) / 1.6); if (e > 0 && tc > 5) out += G('translate(' + f(mo[0] + 40 + 170 * ease(e)) + ' ' + f(mo[1] - 6 - 24 * e) + ')', Z.puff(0, 0, .5 + 1.5 * ease(e), { n: 18 }), 1 - .5 * e);
  return out; }
function spray(x, y, dir, t, k) { if (k <= 0) return ""; var g = "", b = (t * 1.5) % 1, i; for (i = 0; i < 44; i++) { var a = dir + (Z.rnd(i) - .5) * .95, d = 24 + (Z.rnd(i * 3) * 60 + 120) * b * (.5 + .7 * Z.rnd(i * 9)); g += Z.E(x + Math.cos(a) * d, y + Math.sin(a) * d + 26 * b * b, 1.6 + Z.rnd(i * 5) * 4, 1.4 + Z.rnd(i * 7) * 3.2, i % 3 ? "#a9c7d3" : "#dbe9ee", .9); }
  for (i = 0; i < 5; i++) { a = dir + (i - 2) * .22; var r0 = 34 + 40 * b; g += Z.ln([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * (r0 + 44), y + Math.sin(a) * (r0 + 44)]], ORANGE, 4, 1); } return G("", g, k * (1 - b * b)); }
var HUSH = { eyes: .05, brows: "worried", mouth: "open", stubble: true };
function table1() { var spill = "", i; for (i = 0; i < 90; i++) { var a = Z.rnd(i * 3) * 6.28, r = .72 + Z.rnd(i * 7) * .7; spill += Z.E(330 + Math.cos(a) * r * 320, 640 + Math.sin(a) * r * 105, 1 + Z.rnd(i) * 3.4, .8 + Z.rnd(i * 2) * 1.8, ["#d8d2c8", "#8f8a84", "#3a3531"][i % 3], .5); }
  return Z.table(452, 640, 340) + Z.pack(556, 470, .95, 8) + Z.lighter(76, 500, .92, -12) + spill + Z.cig(28, 722, -7, .95, { L: 120, F: 66, stub: 1, seed: 31 }); }
function hookStub() { return table1() + Z.stubHook(28, 6, 1.14, { press: 1 }); }
function hook2(u, x, y, s) { var tc = .35 + u, P = cough(tc, x, y, s, u < .95 ? { eyes: .8, brows: "neutral", mouth: "smile", stubble: true } : HUSH), H = P.joints.head; return P.svg + spray(H[0] - 21 * s, H[1] + 10 * s, Math.PI * .97, u, sm((u - 1.3) / .3)) + chip("كح كح!", x - 262, 120, RED, at(u, 1.5, .3)); }

// 4 · «طب إيه أول حاجة بتحصل بعد آخر سيجارة؟»
var s5 = 2.5; function body(o) { var P = man({ x: 320, y: 680, s: s5, legs: "stand", face: { eyes: blinkEye(window.__t, 1), mouth: "neutral", stubble: true }, arms: [{ rel: [-22, 128], hand: "relaxed" }, { rel: [22, 128], hand: "relaxed" }] }); return P.svg + (o.k > 0 ? G("", chest(P, s5, { tar: .45, rate: 1.7 }), o.k) : ""); }
sc(4, still(320, 393, 1), function (u) { return body({ k: at(u, .15, .5) }); }, "in");
sc([4, 1], fly(W, [320, 500, 1.55], 1.5), function (u) { return body({ k: 1 }) + label(268, 470, 150, 330, "الرئة", "#b5503f", at(u, .5, .4), 20) + label(338, 520, 490, 330, "القلب", RED, at(u, .8, .4), 20); });
// 5 · nicotine narrowed the arteries and made the heart race
function squeeze(k, u) { return arrow(320, 30, 320, lerp(60, 104, k), ORANGE, 12, k) + arrow(320, 432, 320, lerp(400, 364, k), ORANGE, 12, k); }
sc(5, still(W[0], W[1], 1), function (u) { var k = at(u, .25, 1); return Z.artery(320, 230, 1.12, { w: lerp(76, 22, k), nic: 1, speed: 110 }) + Z.heart(320, 610, .52, { rate: 2.1 }) + squeeze(k) + chip("نيكوتين", 120, 480, "#a5701c", at(u, .1, .3)); });
sc([5, 1], fly(W, [320, 590, 1.6], 1.3), function (u) { return Z.artery(320, 230, 1.12, { w: 22, nic: 1, speed: 110 }) + Z.heart(320, 610, .52, { rate: 2.1 }) + squeeze(1) + chip("نيكوتين", 120, 480, "#a5701c") + chip("بيجري", 490, 560, RED, at(u, .5, .3)); });
// 6 · after 20 minutes
function calm(u, a, b) { return Z.artery(320, 560, 1.12, { w: lerp(24, 76, a), speed: 45 }) + Z.heart(190, 195, .5, { rate: 1 }) + Z.clock(470, 190, 112, 12, 20 * b, .0001 + .333 * b); }
sc(6, still(W[0], W[1], 1), function (u) { return calm(u, 0, at(u, .1, .9)) + chip("20 دقيقة", 470, 348, ORANGE, at(u, .8, .3)); });
sc([6, 1], still(W[0], W[1], 1), function (u) { return calm(u, at(u, .05, 1), 1) + chip("20 دقيقة", 470, 348, ORANGE) + yes(190, 372, 1, at(u, .5, .5)); });
// 7–8 · carbon monoxide takes oxygen's seats
var SEAT = [[-.56, -.28], [.5, -.36], [-.48, .36], [.56, .3]].map(function (p) { return [320 + p[0] * 256, 420 + p[1] * 256]; }), OUT = [[90, 110], [560, 110], [70, 700], [575, 700]];
function cellBase(load) { return Z.rbcSeats(320, 420, 256, load); }
function drift(i) { var t = window.__t; return [8 * Math.sin(t * 1.3 + i * 2), 7 * Math.cos(t * 1.1 + i)]; }
sc(7, still(320, 393, 1), function (u, d, t) { var g = "", i; for (i = 0; i < 20; i++) g += Z.rbc((Z.rnd(i * 3) * 800 + t * (50 + 50 * Z.rnd(i))) % 800 - 80, 60 + Z.rnd(i * 7) * 680, 50 + 34 * Z.rnd(i * 5), .45 + .45 * Z.rnd(i * 2), Z.rnd(i) * 80 - 40 + t * 14); return '<rect x="-60" y="-60" width="760" height="900" fill="#8e1f1c"/><rect x="-60" y="-60" width="760" height="900" fill="url(#qsin)"/>' + g; }, "in");
sc(8, still(W[0], W[1], 1), function (u) { return Z.cig(60, 640, -14, 1.7, { L: 200, lit: 1, ash: 30 }) + Z.smoke(425, 540, 480, { w: 66, n: 6, op: .22 }) + [0, 1, 2, 3, 4].map(function (i) { var q = drift(i); return G("", Z.molCO(330 + (i % 3) * 90 + q[0], 440 - i * 85 + q[1], 1.1, i * 40), at(u, .1 + i * .12, .3)); }).join(""); });
sc([8, 1], still(W[0], W[1], 1), function (u) { var q = drift(1); return G('translate(' + f(q[0]) + ' ' + f(q[1]) + ')', Z.molCO(320, 340, 6.2, -10)) + label(240, 350, 130, 170, "كربون", CO, at(u, .15, .4), 30) + label(410, 330, 510, 170, "أكسجين", RED, at(u, .35, .4), 30) + chip("أول أكسيد الكربون", 320, 570, CO, at(u, .5, .3), 32); });
function swap(k, u) { var g = cellBase(["", "", "", ""]), i; for (i = 0; i < 4; i++) { var a = clamp(k * 1.7 - i * .22), e = ease(a), q = drift(i), p = L2(SEAT[i], [OUT[i][0] + q[0], OUT[i][1] + q[1]], e), from = [OUT[i][0] < 320 ? -80 : 720, SEAT[i][1] - 160], c = L2(from, SEAT[i], e); g += Z.molO2(p[0], p[1], 1.45, 12 - i * 9 + 50 * e) + Z.molCO(c[0], c[1] - 2, 1.46, -14 + i * 9 + 90 * (1 - e)); } return g; }
sc([8, 2], still(W[0], W[1], 1), function (u) { return swap(clamp(u / 1.5), u); });
sc([8, 3], still(W[0], W[1], 1), function (u) { return swap(1, u) + chip("أكسجين مش لاقي مكان", 320, 40, BLUE, at(u, .1, .3)); });
// 9 · like someone parked in your spot
function road() { var g = '<rect x="-80" y="330" width="800" height="560" fill="#75736f"/>', i; for (i = 0; i < 500; i++) g += Z.E(Z.rnd(i * 3) * 640, 332 + Z.rnd(i * 7) * 450, .8 + Z.rnd(i) * 2, .7 + Z.rnd(i) * 1.2, i % 2 ? "#5b5955" : "#94918b"); g += '<path d="M36 372 L4 612 M604 372 L636 612 M36 372 H604" stroke="#f7f3e8" stroke-width="13" fill="none"/><rect x="-80" y="312" width="800" height="26" fill="#c9c1b0" stroke="#2a2016" stroke-width="2.2"/>'; for (i = -1; i < 11; i++) g += '<path d="M' + (i * 70) + ' 312 l-6 26" stroke="#2a2016" stroke-width="1.4"/>';
  return g + '<path d="M96 316 V150" stroke="#2a2016" stroke-width="9"/><path d="M96 316 V150" stroke="#b9c0c5" stroke-width="5"/><rect x="46" y="70" width="100" height="100" rx="9" fill="#4a6f8a" stroke="#2a2016" stroke-width="2.2"/><rect x="46" y="70" width="100" height="100" rx="9" fill="url(#qsv)"/>' + '<text x="96" y="146" text-anchor="middle" style="font:800 72px Noto Sans;fill:#fff">P</text>'; }
function parked(u, cx, tc) { var t = window.__t, q = MOCAP.pose("complain", tc, ["relaxed", "open"]), me = PERSON.front({ x: 450, y: 172, s: .72, outfit: SHIRT, legs: "stand", lean: q.lean, head: { tilt: q.head.tilt * .5, turn: q.head.turn * .5 }, arms: q.arms, face: { brows: "angry", mouth: Math.sin(t * 9) > 0 ? "open" : "neutral", stubble: true } });
  return road() + G('translate(' + f(cx) + ' 0)', Z.car(330, 575 + .8 * Math.sin(t * 22), 1.12, "#4b4d55") + Z.molCO(330, 440, 1.9, -8)) + me.svg + Z.molO2(570, 60 + 4 * Math.sin(t * 2), 1.4, -12); }
sc(9, still(W[0], W[1], 1), function (u) { return parked(u, 700 * (1 - at(u, -.35, 1.1)), 1.1 - Math.min(.9, u * .8)); });
sc([9, 1], fly(W, [360, 330, 1.25], 1.0), function (u) { return parked(u, 0, .25 + .16 * Math.sin(u * 5)) + chip("ده مكاني!", 290, 150, RED, at(u, .1, .3)); });
// 10 · the gas leaves, oxygen comes back
function back(k) { var g = cellBase(["", "", "", ""]), i; for (i = 0; i < 4; i++) { var a = clamp(k * 1.7 - i * .22), e = ease(a), b = ease(clamp(k * 3.4 - 1.7 - i * .22)), q = drift(i), c = L2(SEAT[i], [OUT[i][0] < 320 ? -110 : 750, SEAT[i][1] - 260], e), p = L2([OUT[i][0] + q[0], OUT[i][1] + q[1]], SEAT[i], b); g += Z.molCO(c[0], c[1] - 2, 1.46, -14 + i * 9 + 90 * e) + Z.molO2(p[0], p[1], 1.45, 12 - i * 9 + 50 * (1 - b)); } return g; }
sc(10, still(W[0], W[1], 1), function (u) { return back(0) + G("", Z.calendar(320, 110, .95, "3", "أيام", OLIVE), at(u, .1, .3)); });
sc([10, 1], still(W[0], W[1], 1), function (u) { return back(.5 * clamp(u / 1)) + Z.calendar(320, 110, .95, "3", "أيام", OLIVE); });
sc([10, 2], still(W[0], W[1], 1), function (u) { return back(.5 + .5 * clamp(u / 1)) + Z.calendar(320, 110, .95, "3", "أيام", OLIVE) + yes(320, 420, 2, at(u, .8, .4)); });
// 11–12 · the link in the bio, then back
shot(11, still(W[0], W[1], 1), function (u) { return pp() + '<g data-flat="1">' + LINKHOOK.frame(back(1), u, { phase: "in" }) + '</g>'; });
shot(12, still(W[0], W[1], 1), function (u) { return pp() + '<g data-flat="1">' + LINKHOOK.frame(back(1), u, { phase: "out" }) + '</g>'; });
function hard(tc, k2) { return forehead(tc, 300, 760, 2.7, { eyes: .5, brows: "worried", mouth: "frown", tired: true, stubble: true }).svg + Z.calendar(110, 130, .9, "2", "يوم"); }
sc([12, 1], still(W[0], W[1], 1), function (u) { return hard(.9 + u * 1.1); });
sc([12, 2], still(W[0], W[1], 1), function (u) { return hard(2.1 + u * 1.1); });
// 13 · the brain grew more receptors
function brain(k) { return Z.headCut(300, 393, 1.08, { glow: k }); }
sc(13, holdFly(W, [345, 350, 1.35], .3, 1.2), function (u) { return brain(at(u, .2, .5)) + chip("مركز المكافأة", 330, 560, "#a5701c", at(u, .5, .3), 22); });
function lensR(k, full) { return Z.headCut(248, 330, .93, { glow: 1 }) + G('translate(476 610) scale(' + f(pop(k)) + ')', Z.lens(0, 0, 158, Z.receptors(0, -30, .95, { n: 7, full: full }), ORANGE)); }
sc([13, 1], still(W[0], W[1], 1), function (u) { return lensR(at(u, .05, .4), 0) + chip("مستقبلات أكتر", 460, 420, BLUE, at(u, .4, .3)); });
sc([13, 2], fly(W, [476, 590, 1.9], 1.0), function (u) { return lensR(1, Math.round(7 * clamp(u / .8))) + G("", chip("مستقبلات أكتر", 460, 420, BLUE), 1 - at(u, 0, .3)); });
// 14 · then nicotine disappears
function crave(full, face, u, h) { var p = h || man({ x: 320, y: 690, s: 2.75, face: face, head: { tilt: 3 * Math.sin(window.__t * 1.7), turn: .25 * Math.sin(window.__t * 1.1) }, arms: [{ rel: [-14, 116] }, { rel: [14, 116] }] }); return Z.receptors(320, 520, 1.12, { n: 7, full: full }) + '<clipPath id="qp1"><rect x="-60" y="-60" width="760" height="485"/></clipPath><g clip-path="url(#qp1)">' + p.svg + '</g><path d="M-60 425 H700" stroke="#2a2016" stroke-width="2"/>'; }
var MAD = { eyes: .7, brows: "angry", mouth: "frown", stubble: true };
sc(14, still(W[0], W[1], 1), function (u) { return crave(7 - Math.round(7 * clamp(u / .9)), { eyes: 1, brows: "neutral", mouth: "neutral", stubble: true }); });
sc([14, 1], fly(W, [320, 560, 1.5], 1.2), function (u) { return crave(0, MAD) + chip("فاضية", 320, 690, ORANGE, at(u, .6, .3), 26); });
sc([14, 2], fly([320, 560, 1.5], W, .9), function (u) { return crave(0, MAD); });
sc([14, 3], still(W[0], W[1], 1), function (u) { return crave(0, u < .55 ? MAD : { eyes: .3, brows: "worried", mouth: "frown", stubble: true }, u, forehead(1.2 + u * 1.3, 320, 690, 2.75, u < .55 ? MAD : { eyes: .3, brows: "worried", mouth: "frown", stubble: true })) + chip("عصبية", 90, 70, RED, at(u, .05, .3)) + chip("صداع", 90, 150, BLUE, at(u, .75, .3)) + chip("جوع", 90, 230, OLIVE, at(u, 1.4, .3)); });
// 15 · the craving is a wave
sc(15, still(W[0], W[1], 1), function (u) { return G('translate(' + f(420 * (1 - at(u, -.2, 1.5))) + ' ' + f(60 * (1 - at(u, -.2, 1.5))) + ')', Z.wave(300, 520, 1.02)) + '<rect x="-60" y="690" width="760" height="200" fill="#1d4a66" opacity=".0"/>'; });
sc([15, 1], still(W[0], W[1], 1), function (u) { return Z.wave(300, 520, 1.02) + Z.clock(140, 150, 90, 12, 5 * at(u, .1, .9), .0001 + .083 * at(u, .1, .9)) + chip("كام دقيقة", 350, 130, ORANGE, at(u, .3, .3)); });
sc([15, 2], still(W[0], W[1], 1), function (u) { var k = at(u, 0, 1); return G('translate(' + f(-120 * k) + ' ' + f(230 * k) + ') scale(1 ' + f(1 - .35 * k) + ')', Z.wave(300, 520, 1.02)) + Z.clock(140, 150, 90, 12, 5, .083) + chip("كام دقيقة", 350, 130, ORANGE) + yes(520, 260, 1.6, at(u, .3, .4)); });
// 16 · the extra receptors go
function fewer(k, full) { return Z.receptors(320, 330, 1.12, { n: 7, full: full || 0, ghost: k }); }
sc(16, still(W[0], W[1], 1), function (u) { return fewer(0) + [1, 3, 5].map(function (i) { return G("", '<circle cx="' + f(-5 + 650 / 7 * (i + .5)) + '" cy="365" r="66" fill="none" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="12 8" stroke-dashoffset="' + f(-window.__t * 24) + '"/>', at(u, .15 * i, .3)); }).join("") + chip("زيادة", 320, 150, ORANGE, at(u, .3, .3)); });
sc([16, 1], still(W[0], W[1], 1), function (u) { return fewer(at(u, .05, .9)); });
sc([16, 2], still(W[0], W[1], 1), function (u) { return fewer(1) + Z.calendar(200, 130, .9, "1", "شهر", OLIVE) + G("", arrow(300, 130, 350, 130, OLIVE, 9), at(u, .3, .3)) + G("", Z.calendar(450, 130, .9, "3", "شهور", OLIVE), at(u, .5, .3)); });
// 17 · and the cough?
sc(17, still(W[0], W[1], 1), function (u) { var P = cough(1.7 + u, 372, 900, 3.7, HUSH), H = P.joints.head; return P.svg + spray(H[0] - 78, H[1] + 37, Math.PI * .97, u + .1, 1) + chip("كح كح!", 110, 120, RED, at(u, .1, .3)); }, "in");
sc([17, 1], fly(W, [320, 230, 1.5], 1.1), function (u) { return Z.lungs(320, 390, 1.12, { tar: .35 }) + '<circle cx="320" cy="222" r="' + f(24 + 3 * Math.sin(window.__t * 5)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>'; });
// 18 · the cilia
sc(18, fly([320, 230, 1.5], W, 1.2), function (u) { return Z.lungs(320, 320, .92, {}) + '<path d="M320 226 L320 450" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 6"/><circle cx="320" cy="222" r="19" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>' + G('translate(320 610) scale(' + f(pop(at(u, .3, .4))) + ')', Z.lens(0, 0, 160, Z.cilia(-250, -10, .78, { dust: 14 }), ORANGE)); });
function sweepUp() { return Z.cilia(0, 330, 1, { dust: 30 }); }
sc([18, 1], fly(W, [320, 330, 1.7], 1.1), function (u) { return sweepUp() + label(290, 306, 180, 220, "الأهداب", "#8a3f38", at(u, .4, .4), 22); }, "in");
sc([18, 2], fly([320, 330, 1.7], W, 1.1), function (u) { return sweepUp() + arrow(170, 170, lerp(200, 430, at(u, .5, .7)), 170, OLIVE, 14, at(u, .3, .3)) + chip("لفوق… وبرّه", 290, 110, OLIVE, at(u, .6, .3)) + label(400, 262, 470, 215, "بلغم وتراب", "#6d7230", at(u, .8, .4), 23) + iconBox(555, 105, 134, Z.lungs(0, 14, .2, {}) + arrow(0, -20, 0, -62, OLIVE, 6), at(u, .5, .3)); });
// 19 · smoke had stalled them
function stalled(m, b) { return Z.cilia(0, 400, 1, { beat: b == null ? 0 : b, tar: 1, muc: m, dust: 95, flow: 0 }) + Z.puff(180 + 10 * Math.sin(window.__t), 100, 1.5) + Z.puff(430 - 9 * Math.sin(window.__t * .8), 80, 1.7, { n: 20 }) + Z.puff(320, 140, 1.4) + Z.cig(610, 60, 172, .9, { L: 170, lit: 1, ash: 22 }); }
sc(19, still(W[0], W[1], 1), function (u) { return stalled(60 + 14 * u, 1 - at(u, .1, .7)) + chip("أهداب واقفة", 170, 215, "#4a322c", at(u, .5, .3), 25); });
sc([19, 1], fly(W, [320, 310, 1.35], 1.2), function (u) { return stalled(80 + 90 * at(u, 0, 1.2)) + arrow(320, 300, 320, 214, ORANGE, 11, at(u, .3, .5)); });
// 20 · the brooms start again and bring up the old stuff
function wake(b, m, fl, tar) { return Z.cilia(0, 470, 1, { beat: b, muc: m, dust: 60, tar: tar || 0, flow: fl }); }
sc(20, still(W[0], W[1], 1), function (u) { return table1() + Z.stubHook(28, 6, 1.14, { press: 1 }); }, "in");
sc([20, 1], still(W[0], W[1], 1), function (u) { return wake(at(u, .1, .7), 120, 60 * u * u) + G("", Z.broom(410 + 34 * Math.sin(u * 5), 250, .98, 16 + 12 * Math.sin(u * 5)), at(u, .2, .3)); }, "in");
sc([20, 2], still(W[0], W[1], 1), function (u) { return wake(1, 120 - 50 * at(u, 0, 1.1), 90 + 130 * u) + Z.broom(410 + 34 * Math.sin(u * 5 + 7), 250, .98, 16 + 12 * Math.sin(u * 5 + 7)) + arrow(90, 100, lerp(120, 330, at(u, .1, .6)), 100, OLIVE, 14, 1); });
sc([20, 3], still(W[0], W[1], 1), function (u) { var P = cough(1.9 + u, 372, 900, 3.7, HUSH), H = P.joints.head; return P.svg + spray(H[0] - 78, H[1] + 37, Math.PI * .97, u, 1); });
sc([20, 4], still(W[0], W[1], 1), function (u) { var P = man({ x: 320, y: 760, s: 2.9, face: { eyes: blinkEye(u, 1), brows: "raised", mouth: "smile", stubble: true }, arms: [{ rel: [-22, 128] }, { rel: [22, 128] }] }); return P.svg + chest(P, 2.9, { tar: .45 * (1 - at(u, .1, .9)), rate: 1 }) + yes(530, 200, 2, at(u, .4, .4)); });
// 21 · but see a doctor
function tissue(x, y, k, b) { var P = [[-92, -40], [-40, -62], [10, -46], [66, -66], [98, -30], [84, 16], [96, 52], [36, 60], [-14, 50], [-70, 66], [-96, 30], [-84, -6]], g = Z.shadow(4, 66, 84, 10, .35) + Z.solid(P, "#fbf8f1", 2.2, "qss"), i, h = ""; for (i = 0; i < 9; i++) h += Z.ln([[-80 + i * 20, -56 + 8 * Math.sin(i)], [-70 + i * 19, 0], [-82 + i * 20, 58]], i % 2 ? "#cfc6b4" : "#e6dfd0", 2, .8); for (i = 0; i < 26; i++) h += Z.E(6 + (Z.rnd(i * 3) - .5) * 84, 2 + (Z.rnd(i * 7) - .5) * 56, (2 + Z.rnd(i) * 9) * b, (2 + Z.rnd(i * 2) * 7) * b, i % 3 ? "#b3201c" : "#d8463c", 0, ' opacity=".9"'); return Z.place(x, y, k, g + Z.clipTo(P, h)); }
sc(21, still(W[0], W[1], 1), function (u) { var P = cough(3.3 + u, 372, 900, 3.7, HUSH), H = P.joints.head; return P.svg + spray(H[0] - 78, H[1] + 37, Math.PI * .97, u, 1) + Z.calendar(110, 140, .85, "؟", "ومش بتخف", "#b5312c"); });
sc([21, 1], still(W[0], W[1], 1), function (u) { return tissue(320, 380, 2.7, ease(clamp(u / .5))) + chip("دم في الكحة", 320, 640, RED, at(u, .2, .3), 32); });
sc([21, 2], still(W[0], W[1], 1), function (u, d, t) { var q = MOCAP.pose("coughChest", 2.1 + u * .8, ["flat", "relaxed"]), pq = q.arms[0]; pq.hand = "flat";
  var doc = PERSON.front({ x: 140, y: 690, s: 2, outfit: "doctor", hair: "short", breath: .5 + .5 * Math.sin(t * 1.5), face: { eyes: blinkEye(t + 1, 1), mouth: Math.sin(t * 8) > .2 ? "open" : "neutral", brows: "neutral" }, head: { turn: .6, tilt: 2 * Math.sin(t * 2) }, arms: [{ rel: [-12, 122] }, { rel: [12, 122] }] });
  var p = man({ x: 500, y: 700, s: 2, lean: q.lean, head: { turn: -.6, tilt: q.head.tilt * .5 }, face: { eyes: blinkEye(t, 1), brows: "worried", mouth: "neutral", stubble: true }, arms: q.arms }); return p.svg + doc.svg + chip("روح للدكتور", 320, 130, GREEN, at(u, .1, .3), 32); });
// 22 · «no use after all these years»… no
function oldMan(u, o) { var t = window.__t; return PERSON.front({ x: 320, y: 900, s: 2.9, outfit: OLD, breath: .5 + .5 * Math.sin(t * 1.4), face: { eyes: blinkEye(t, o.e || .6), brows: o.b || "worried", mouth: o.m || "frown", tired: !o.m, stubble: true }, head: { tilt: o.m ? 2 * Math.sin(t * 2) : 5 + 2 * Math.sin(t * 1.3), turn: .2 * Math.sin(t * 1.1) }, arms: [{ rel: [-12, 116] }, { rel: [12, 116] }] }).svg; }
function bubble(k) { return G('translate(320 130) scale(' + f(pop(k)) + ') translate(-320 -130)', '<path d="M150 60 H490 q22 0 22 22 V170 q0 22 -22 22 H372 L336 236 L322 192 H150 q-22 0 -22 -22 V82 q0 -22 22 -22 Z" fill="#fbf8f1" stroke="#2a2016" stroke-width="3"/>' + T("مفيش فايدة", 320, 144, 44, INK, 800)); }
sc(22, still(W[0], W[1], 1), function (u) { return oldMan(u, {}); });
sc([22, 1], fly(W, [320, 430, 1.35], 1.2), function (u) { return oldMan(u, {}); });
sc([22, 2], fly([320, 430, 1.35], W, .7), function (u) { return oldMan(u, {}) + bubble(at(u, .1, .3)); });
sc([22, 3], still(W[0], W[1], 1), function (u) { return oldMan(u, { m: "smile", b: "raised", e: 1 }) + bubble(1) + no(320, 126, 60, at(u, 0, .4)); });
// 23 · 34,439 British doctors, 50 years
var TIE = ["#5a2e2a", "#2f3f55", "#4a4a2c", "#6b5a3a", "#33333a"], HR = ["#2f2620", "#5a4030", "#8c8378", "#3b2a20", "#6e5a42"];
function docs(n, age) { var g = "", r, k, t = window.__t; for (r = 0; r < 3; r++) for (k = 0; k < 5; k++) { var i = r * 5 + k; if (i >= n) continue; g += PERSON.front({ x: 80 + k * 120, y: 372 + r * 150, s: 1.02, outfit: { base: "doctor", colors: { tie: TIE[(r * 2 + k) % 5], hair: HR[(k * 3 + r) % 5], hairL: "#8a7660" } }, breath: .5 + .5 * Math.sin(t * 1.5 + i), face: { eyes: blinkEye(t + i * .7, 1), mouth: k % 2 ? "smile" : "neutral" }, head: { tilt: 2 * Math.sin(t * 1.3 + i * 2), turn: .15 * Math.sin(t + i) }, arms: [{ rel: [-10, 116] }, { rel: [10, 116] }] }).svg; } return g + '<rect x="-60" y="720" width="760" height="160" fill="' + PAPER + '"/>'; }
function num(k) { return N(count(34439, k), 320, 112, 78, ORANGE) + big("دكتور بريطاني", 320, 160, 28, INK, k); }
sc(23, still(W[0], W[1], 1), function (u) { return docs(Math.ceil(15 * clamp((u + .2) / .9))); });
sc([23, 1], still(W[0], W[1], 1), function (u) { return docs(15) + num(clamp(u / 1.5)); });
sc([23, 2], still(W[0], W[1], 1), function (u) { return docs(15) + num(1) + chip("1951", 130, 752, DARK) + arrow(200, 752, 440, 752, ORANGE, 8, at(u, .1, .8)) + chip("2001", 510, 752, DARK, at(u, .8, .3)) + chip("50 سنة", 320, 706, ORANGE, at(u, .4, .3)); });
// 24 · ten years, three years
function pair(a, b, na, nb) { var t = window.__t, g = ""; if (a > 0) g += G("", man({ x: 170, y: 485, s: 1.3, legs: "stand", face: { eyes: blinkEye(t, 1), mouth: na > 0 ? "smile" : "neutral", stubble: true }, head: { tilt: 2 * Math.sin(t * 1.5) }, arms: [{ rel: [-14, 122] }, { rel: [14, 122] }] }).svg + chip("بطّل في سن 30", 170, 60, DARK), a);
  if (b > 0) g += G("", PERSON.front({ x: 470, y: 485, s: 1.3, legs: "stand", outfit: OLD, breath: .5 + .5 * Math.sin(t * 1.4), face: { eyes: blinkEye(t + 1, 1), mouth: nb > 0 ? "smile" : "neutral", tired: true }, head: { tilt: 2 * Math.sin(t * 1.3 + 1) }, arms: [{ rel: [-14, 122] }, { rel: [14, 122] }] }).svg + chip("بطّل في سن 60", 470, 60, DARK), b);
  function yr(x, n, k) { return k > 0 ? N("+" + Math.round(n * ease(k)), x - 20, 172, 76, GREEN) + big("سنين", x + 86, 168, 30, GREEN, k) : ""; } return g + yr(150, 10, na) + yr(450, 3, nb); }
sc(24, still(320, 393, 1), function (u) { return pair(at(u, 0, .3), 0, 0, 0); });
sc([24, 1], fly(W, [200, 300, 1.35], 1.1), function (u) { return pair(1, 0, clamp(u / .8), 0); });
sc([24, 2], fly([200, 300, 1.35], W, 1.0), function (u) { return pair(1, at(u, .1, .4), 1, 0); });
sc([24, 3], still(W[0], W[1], 1), function (u) { return pair(1, 1, 1, clamp(u / .4)); });
// 25 · the recap
function recap(a, b, c) { return G("", Z.heart(130, 160, .42, { rate: 1 }), .25 + .75 * a) + chip("دقايق: نبضك يهدى", 420, 160, RED, a, 27) + G("", Z.rbcSeats(130, 410, 88, ["o2", "o2", "o2", "o2"]), .25 + .75 * b) + chip("أيام: دمك ينضف", 420, 410, BLUE, b, 27) + G("", Z.lungs(130, 640, .4, {}), .25 + .75 * c) + chip("شهور: صدرك ينضف", 420, 640, OLIVE, c, 27); }
sc(25, still(W[0], W[1], 1), function (u) { return recap(0, 0, 0); });
sc([25, 1], still(W[0], W[1], 1), function (u) { return recap(at(u, .05, .35), 0, 0); });
sc([25, 2], still(W[0], W[1], 1), function (u) { return recap(1, at(u, .05, .35), 0); });
sc([25, 3], still(W[0], W[1], 1), function (u) { return recap(1, 1, at(u, .05, .35)); });
// 26 · the odd fact: healthy-looking cells
function cells(g) { return Z.mosaic(320, 380, 268, g); }
sc(26, still(W[0], W[1], 1), function (u) { return Z.lungs(320, 390, 1.12, { tar: .5 }) + '<circle cx="255" cy="290" r="' + f(34 + 3 * Math.sin(u * 5)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>'; });
sc([26, 1], still(W[0], W[1], 1), function (u) { return cells(.1) + label(200, 500, 215, 725, "خلية متضررة", "#4a3431", at(u, .3, .4), 25); }, "in");
sc([26, 2], fly(W, [352, 365, 1.8], 1.2), function (u) { return cells(lerp(.1, .55, at(u, .1, .9))); });
sc([26, 3], fly([352, 365, 1.8], W, 1.1), function (u) { return cells(.55) + label(352, 365, 480, 730, "خلية سليمة", "#b0564a", at(u, .5, .4), 25); });
sc([26, 4], still(W[0], W[1], 1), function (u) { return cells(.55) + label(352, 365, 480, 730, "خلية سليمة", "#b0564a", 1, 25) + chip("4 أضعاف", 320, 70, ORANGE, at(u, .05, .3), 40); });

// ── the hook card, the bumper, the summary art ──
SCENE.intro = function (svg, t, li) { window.__t = t; var u = t - LN[li].start, s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)"><g transform="translate(-16 -10) scale(1)" data-flat="1">';
  if (li === 0) s += G('translate(320 ' + f(330) + ') scale(' + f(1 + .1 * ease(u / 2.4)) + ') translate(-320 -350)', hookStub());
  else if (li === 1) s += hook2(u, 372, 830, 3.6);
  else s += smoker(4.35 + u * 1.15, 135, 840, 3.5);
  return s + '</g></g>'; };
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + Z.cig(38, 128, -12, .56, { L: 170, lit: 1, ash: 26 }) + Z.smoke(146, 98, 70, { w: 14, n: 4, op: .24 }); };
SCENE.outro = function (svg, u, t) { window.__t = t; return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/><g data-flat="1">' + Z.heart(105, 140, .4, { rate: 1 }) + Z.rbcSeats(300, 135, 92, ["o2", "o2", "o2", "o2"]) + Z.lungs(490, 145, .43, {}) + '</g>' + callout("1", 30, 60, ease(u / .3)) + callout("2", 215, 60, ease(u / .3 - .5)) + callout("3", 400, 60, ease(u / .3 - 1)); };
