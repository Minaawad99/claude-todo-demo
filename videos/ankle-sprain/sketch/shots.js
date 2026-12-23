// ── «ليه رجلك بتتلوي تاني؟» — shots. Drawings: draw.js, brain.js, draw2.js, sc.js (AK.*, SC.*, traced from real pictures,
// ../refs/SOURCES.md). Movement: motion-data.js + hook.js (measured from real video). Camera: dead still on a drawing, then an
// eased ~1.8 s fly onto the part being talked about and back. The drawings carry their own shading, so each panel is data-flat.
var W = [320, 393, 1], INKC = AK.C.INK, OR = AK.C.ORANGE, BL = AK.C.BLUE, OL = AK.C.OLIVE, RD = "#c0392b", PU = "#5a2560";
function own(s) { return paper() + AK.DEFS + '<g data-flat="1">' + s + '</g>'; }
function sh(start, cam, draw, tr) { shot(start, cam, function (u, d, t) { return own(draw(u, d, t)); }, { tr: tr || "fade" }); }
var HOLD = still(W[0], W[1], W[2]);
function up(k, s) { return G("", s, clamp(k)); }                                             // a label or a part comes in
function tagP(x, y, t, col, sz, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', SC.tag(x, y, t, col, sz)); }
function qm(x, y, k, sz) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<text x="0" y="' + f((sz || 150) * .34) + '" text-anchor="middle" style="font:900 ' + (sz || 150) + 'px \'Noto Sans Arabic\';fill:' + OR + ';paint-order:stroke;stroke:#f6efdc;stroke-width:14px;stroke-linejoin:round">؟</text>'); }
function on(a, b, cam) { var o = startOf(b) - startOf(a); return function (u) { return cam(u + o); }; }   // the camera move that began in shot a carries on in shot b
function lens(c, s) { return G('translate(' + f(c[0]) + ' ' + f(c[1]) + ') scale(' + (1 / c[2]).toFixed(4) + ') translate(-320 -393)', s); }   // panel coordinates while the camera sits at c
function crossAt(x, y, r, k) { k = pop(k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', SC.cross(x, y, r)); }
function okAt(x, y, r, k) { k = clamp(k); if (k <= 0) return ""; var d = 'M' + (x - r) + ' ' + (y + r * .1) + ' L' + (x - r * .25) + ' ' + (y + r * .8) + ' L' + (x + r) + ' ' + (y - r * .8); return draw(d, k, INKC, r * .5) + draw(d, k, "#5b8a3a", r * .32); }
function circ(x, y, r, col, k) { return draw('M' + (x + r) + ' ' + y + ' a' + r + ' ' + r + ' 0 1 1 -' + (2 * r) + ' 0 a' + r + ' ' + r + ' 0 1 1 ' + (2 * r) + ' 0', k, col || OR, 6); }

// ════ the side view of the ankle, wide and close (one drawing, the camera flies) ════
var SW = function (o) { return SC.side(120, 480, 1, Object.assign({ per: 0 }, o)); }, LIG = [140, 484.3, 3], MID = [215, 470, 1.7];
var ZS = function (o) { return SC.side(260, 380, 3, Object.assign({ per: 0 }, o)); };

// 4 · what holds the foot to the leg?
sh(4, HOLD, function (u) { return AK.bruisedScene({ swell: 0, bruise: 0, scrape: 0 }) + qm(500, 120, at(u, .15, .5), 170); });
sh([4, 1], HOLD, function (u) { return SW() + up(at(u, .1, .3), SC.lab(96, 200, 300, 150, "عضمة الساق الكبيرة", INKC)) + up(at(u, .25, .3), SC.lab(62, 590, 190, 700, "الكعب", INKC)) + up(at(u, .42, .3), SC.lab(330, 520, 430, 380, "عضم المشط", INKC)); });
// 5 · ligaments: strong bands that tie bone to bone
var C5 = fly(W, MID, 1.5);
sh(5, C5, function (u) { return SW(); });
sh([5, 1], on(5, [5, 1], C5), function (u) { return SW() + lens(MID, up(at(u, 0, .3), SC.lab(208, 432, 390, 160, "أربطة", OR, 40))); });
sh([5, 2], on(5, [5, 2], C5), function (u) { return SW() + lens(MID, SC.lab(208, 432, 390, 160, "أربطة", OR, 40) + up(at(u, .1, .3), SC.lab(140, 330, 470, 260, "عضمة", INKC, 30)) + up(at(u, .4, .3), SC.lab(250, 470, 500, 738, "عضمة", INKC, 30))); });
// 6 · the weakest: on the outer side, in front of the bony bump
var C6 = fly(MID, LIG, 1.7);
sh(6, C6, function (u) { return SW({ hot: .6 * at(u, .1, .55) }); });
sh([6, 1], on(6, [6, 1], C6), function (u, d, t) { return SW({ hot: .5 + .15 * Math.sin(t * 5) }) + lens(LIG, up(at(u, .15, .3), SC.lab(262, 386, 440, 640, "الرباط الأمامي", OR, 32))); });
sh([6, 2], still(LIG[0], LIG[1], LIG[2]), function (u, d, t) { return SW({ hot: .5 + .15 * Math.sin(t * 5) }) + lens(LIG, SC.lab(262, 386, 440, 640, "الرباط الأمامي", OR, 32) + up(at(u, .1, .3), SC.lab(200, 270, 170, 100, "العضمة البارزة", BL, 30))); });
// 7 · the foot rolls again and the camera goes in (the measured movement)
sh(7, HOLD, function (u) { return HOOK.roll(Math.min(2.05, .3 + u * 1.05)); });
// 8 · the sole rolls in, the whole weight lands on this ligament
function front(inv, hot, tr) { return G('translate(318 700) rotate(' + f(-.7 * inv) + ') translate(-318 -700)', G('translate(322 330) scale(1.25)', AK.footFront({ inv: inv, cut: 1, hot: hot, tear: tr || 0, ghost: 0 }))); }
var FL = [176, 350, 2.15];
sh(8, HOLD, function (u) { var k = at(u, .1, 1); return front(26 * k, .3 * k) + up(at(u, .1, .3), SC.arrow([[430, 690], [520, 660], [560, 580]], 14, BL)) + up(at(u, .3, .3), SC.txt(540, 745, "لجوه", BL, 34)); });
sh([8, 1], HOLD, function (u, d, t) { var y = 8 * Math.abs(Math.sin(t * 4)); return front(26, .5) + SC.arrow([[430, 690], [520, 660], [560, 580]], 14, BL) + up(at(u, 0, .25), G('translate(0 ' + f(y) + ')', SC.arrow([[470, 30], [452, 90], [430, 150]], 24, OR) + SC.txt(540, 64, "وزنك", OR, 38))); });
sh([8, 2], fly(W, FL, 1.4), function (u, d, t) { return front(26 + 1.2 * Math.sin(t * 7), .8 + .2 * Math.sin(t * 7), .05); });
// 9 · like an overloaded rope: the fibres snap one after another
var C9 = holdFly(W, [320, 330, 1.9], .8, 1.4);
sh(9, C9, function (u, d, t) { return AK.ropeWeight({ k: .1 + .16 * at(u, .4, d - .4) }); });
sh([9, 1], on(9, [9, 1], C9), function (u, d, t) { return AK.ropeWeight({ k: .26 + .36 * at(u, 0, .75) }); });
sh([9, 2], HOLD, function (u, d, t) { return SC.inside({ inv: 34, tear: .12 + .6 * clamp(u / Math.max(.8, d)), blood: .4 * at(u, .3, .9), hot: .6 }); });
// 10 · why can't you catch yourself? the same roll at its real speed
function rollReal(u, per) { var v = u % (per || 1.7), s = v < .45 ? -.44 + v * .98 : Math.min(.08, v - .45), p = HOOK.pose(s); return AK.street({ shadow: 0 }) + G('translate(' + f(p.x) + ' ' + f(p.y) + ') translate(318 640) rotate(' + f(-p.tilt) + ') translate(-318 -640) translate(338 345) scale(.95)', AK.footFront({ inv: p.inv, yaw: p.yaw })); }
sh(10, HOLD, function (u) { return rollReal(u) + tagP(320, 60, "السرعة الحقيقية", INKC, 30, at(u, .1, .4)); });
// 11 · 50 ms, faster than a blink
var U11 = startOf(11) - startOf(10);
sh(11, HOLD, function (u) { return rollReal(u + U11) + SC.tag(320, 60, "السرعة الحقيقية", INKC, 30); });
var U11b = startOf([11, 1]) - startOf(10);
sh([11, 1], HOLD, function (u) { return rollReal(u + U11b) + up(at(u, 0, .2), '<rect x="60" y="20" width="520" height="150" rx="12" fill="#f6efdc" stroke="' + INKC + '" stroke-width="3"/>') + up(at(u, .05, .2), '<text x="200" y="128" text-anchor="middle" style="font:800 104px \'Noto Serif\';fill:' + OR + '">' + Math.round(50 * at(u, .1, .5)) + '</text>' + '<text x="410" y="112" text-anchor="middle" style="font:800 42px \'Noto Sans Arabic\';fill:' + INKC + '">مللي ثانية</text>'); });
sh([11, 2], HOLD, function (u) { var v = clamp((u - .35) / .3), b = Math.sin(Math.PI * v); return (LC.DEFS || "") + LC.eyeFront(320, 300, 1.4, { curl: .1, blink: .06 + .94 * b, look: [0, .1] }) + tagP(320, 640, "اللوية: 50 مللي ثانية", OR, 30, at(u, .1, .4)) + tagP(320, 720, "الرمشة: 100 وأكتر", BL, 26, at(u, .45, .4)); });
// 12 · the muscle that should catch you needs 60 at least: it comes late
function mus(o) { return SC.side(150, 560, 1.15, o); }
function race(a, b, k) { function bar(y, w, col, n, x) { return '<rect x="330" y="' + y + '" width="280" height="40" rx="6" fill="#ded2b6" stroke="' + INKC + '" stroke-width="2"/><rect x="330" y="' + y + '" width="' + f(280 * w) + '" height="40" rx="6" fill="' + col + '" stroke="' + INKC + '" stroke-width="2"/>' + SC.txt(470, y - 10, n, col, 24) + (x || ""); } return up(k, bar(250, a, OR, "اللوية: 50") + bar(335, b, BL, "العضلة: 60 وأكتر")); }
sh(12, HOLD, function (u, d, t) { return mus({ pull: at(u, .1, .5) * (.75 + .25 * Math.sin(t * 5)) }) + up(at(u, .15, .3), SC.lab(100, 130, 380, 110, "العضلة اللي بتلحقك", RD, 28)); });
sh([12, 1], HOLD, function (u, d, t) { return mus({ pull: .75 + .25 * Math.sin(t * 5) }) + SC.lab(100, 130, 380, 110, "العضلة اللي بتلحقك", RD, 28) + race(clamp((u - .3) / .7), clamp((u - .3) / 1.25), at(u, 0, .25)); });
var U12 = startOf([12, 2]) - startOf([12, 1]);
sh([12, 2], HOLD, function (u, d, t) { return mus({ pull: .75 + .25 * Math.sin(t * 5) }) + SC.lab(100, 130, 380, 110, "العضلة اللي بتلحقك", RD, 28) + race(1, clamp((u + U12 - .3) / 1.25), 1) + tagP(470, 440, "وصلت متأخر", RD, 30, at(u, .3, .4)); });
// 13 · link in bio
function torn() { return ZS({ tear: .5 }); }
sh(13, HOLD, function (u) { return LINKHOOK.frame(torn(), u * 1.3, { phase: "in" }); });
// 14 · back to the foot: why does it swell and turn blue?
sh(14, HOLD, function (u) { return LINKHOOK.frame(torn(), u, { phase: "out" }); });
sh([14, 1], HOLD, function (u, d, t) { return AK.bruisedScene({ swell: 1.45 * at(u, 0, .9), bruise: .85 * at(u, .3, 1), throb: 1 }); });
var U14 = startOf([14, 2]) - startOf([14, 1]);
sh([14, 2], fly(W, [190, 430, 1.75], 1.25), function (u, d, t) { return AK.bruisedScene({ swell: 1.45 * at(u + U14, 0, .9), bruise: .85 * at(u + U14, .3, 1), throb: 1 }); });
// 15 · small vessels tear with the ligament, blood and fluid pool under the skin
sh(15, HOLD, function (u) { return AK.skinBlock({ bleed: .02, swell: .02 }) + up(at(u, .3, .3), SC.lab(238, 556, 120, 690, "عرق دم", RD, 30)); });
var S15 = startOf([15, 1]), P15 = [300, 520, 1.7], C15 = camPath(W, [[0, 1.2, P15], [startOf([15, 2]) - S15 + .1, 1.3, W]]);
function skin15(t, lab) { var v = t - S15, a = at(v, .2, 1), b = at(v, startOf([15, 2]) - S15, 1.4), c = at(v, startOf([15, 3]) - S15 + .2, 1); return AK.skinBlock({ bleed: .02 + .33 * a + .4 * b + .2 * c, swell: .02 + .14 * a + .5 * b + .28 * c }) + (lab > 0 ? up(lab, SC.lab(300, 460, 480, 690, "دم وسوايل", RD, 30)) : ""); }
sh([15, 1], C15, function (u, d, t) { return skin15(t, 0); });
sh([15, 2], on([15, 1], [15, 2], C15), function (u, d, t) { return skin15(t, at(u, .5, .3)); });
sh([15, 3], on([15, 1], [15, 3], C15), function (u, d, t) { return skin15(t, 1) + up(at(u, .2, .3), SC.lab(330, 170, 480, 70, "الورم", PU, 32)); });
// 16 · how do you know it isn't broken?
sh(16, HOLD, function (u, d, t) { return AK.bruisedScene({ swell: 1.45, bruise: 1, throb: 1 }) + qm(500, 120, at(u, .1, .4), 170); });
sh([16, 1], HOLD, function (u, d, t) { return G('translate(0 ' + f(-60 * (1 - at(u, 0, .5))) + ')', AK.xray(320, 360, 2.05, { toes: 0 })) + qm(470, 210, at(u, .3, .4), 170); });
// 17 · can't walk 4 steps, or the bone itself hurts when you press it: get an X-ray
function road() { return AK.pavement({ shadow: 0 }); }
// a real man's stride (MOCAP "walk"), with the limp of a sore near foot: he hurries off it and lingers on the good one, short steps, trunk tipping
function strideAt(q) { var w = Math.floor(q), k = q - w; return w + (k < .4 ? k / .4 * .5 : .5 + (k - .4) / .6 * .5); }
var LIMP = { amp: .5 }, LS = 1.62, L0 = .1;             // from just after a near heel lands, over four steps
function X17(u) { return 560 - LS * (MOCAP.travel("walk", strideAt(L0 + u / T17 * .5), LIMP) - MOCAP.travel("walk", strideAt(L0), LIMP)); }
function limp(u) { var q = L0 + u / T17 * .5, p = strideAt(q), k = p - Math.floor(p), W1 = MOCAP.walk("walk", p, LIMP), sore = Math.max(0, Math.sin(k * 2 * Math.PI)); // sore = the weight is on the near foot
  var o = Object.assign({}, W1, { x: X17(u), s: LS, dir: -1, outfit: SC.MAN, lean: 5 + W1.lean + 5 * sore, face: { eyes: .35 - .2 * sore, brows: "worried", mouth: sore > .4 ? "pain" : "frown" }, head: { tilt: 5 + 4 * sore } });
  o.y = PERSON.sideHipY(o, 692); return PERSON.side(o).svg; }
var FT = [.6, 1.8, 2.6, 3.8];                          // when each foot lands (in T17): short, long, short, long
function prints(v) { return FT.map(function (q, i) { var u = q * T17, x = X17(u) - 76; return v < u ? "" : G('translate(' + f(x) + ' 702) scale(1 1.9)', AK.print(0, 0, .98, i % 2, -90)) + tagP(x, 754, String(i + 1), OR, 30, at(v, u, .2)); }).join(""); }
var U17 = startOf([17, 1]) - startOf(17), T17 = (startOf([17, 2]) - startOf(17)) / 4.35; // four steps, one count each, the 4 on «خطوات»
sh(17, HOLD, function (u) { return road() + '<ellipse cx="' + f(X17(u)) + '" cy="698" rx="90" ry="12" fill="#1a120c" opacity=".4"/>' + prints(u) + limp(u); });
sh([17, 1], HOLD, function (u) { var v = u + U17; return road() + '<ellipse cx="' + f(X17(v)) + '" cy="698" rx="90" ry="12" fill="#1a120c" opacity=".4"/>' + prints(v) + limp(v); });
var C17 = holdFly(W, [230, 350, 1.55], .75, 1.4);
sh([17, 2], C17, function (u, d, t) { var k = at(u, .1, .7); return AK.bruisedScene({ swell: 1.2, bruise: .8 }) + G('translate(' + f(240 * (1 - k)) + ' ' + f(-160 * (1 - k)) + ')', PERSON.handTap([196, 352], 2.55, 1.15, { sleeve: "#8fa06a" })); });
sh([17, 3], on([17, 2], [17, 3], C17), function (u, d, t) { var p = 6 * Math.max(0, Math.sin(u * 5)); return AK.bruisedScene({ swell: 1.2, bruise: .8, pain: 1 }) + PERSON.handTap([196 + p, 352 - p], 2.55, 1.15, { sleeve: "#8fa06a" }); });
sh([17, 4], HOLD, function (u) { return G('translate(0 ' + f(-90 * (1 - at(u, 0, .45))) + ')', AK.xray(320, 360, 2.05, { toes: 0 })) + tagP(320, 710, "اعمل أشعة", RD, 40, at(u, .25, .4)); });
// 18 · "if the toes move it isn't broken"… no
function toes(t) { return 7 * Math.sin(t * 5); }
var TOE = [470, 400, 1.8];
var T18 = startOf(18), FR = [200, 340, 1.75], C18 = camPath(W, [[.15, 1.3, TOE], [startOf([18, 1]) - T18 + .85, 1.05, W], [startOf([18, 4]) - T18 + .15, 1.1, FR]]);
function xr(t, frac) { return AK.xray(320, 360, 2.05, { toes: toes(t), frac: frac ? 1 : 0 }); }
function hold18(t, s) { return lens(C18(t - T18), s); }   // tags stay put on the panel while the camera moves
function think18(t) { var a = startOf([18, 2]), b = startOf([18, 3]), o = 1 - at(t, b + .5, .2); return o <= 0 ? "" : '<g opacity="' + f(o) + '">' + hold18(t, tagP(320, 690, "يبقى مفيش كسر؟", OL, 38, at(t, a + .05, .35)) + crossAt(320, 676, 84, at(t, b, .3))) + '</g>'; }
sh(18, C18, function (u, d, t) { return xr(t); });
sh([18, 1], on(18, [18, 1], C18), function (u, d, t) { return xr(t); });
sh([18, 2], on(18, [18, 2], C18), function (u, d, t) { return xr(t) + think18(t); });
sh([18, 3], on(18, [18, 3], C18), function (u, d, t) { return xr(t) + think18(t); });
sh([18, 4], on(18, [18, 4], C18), function (u, d, t) { return xr(t, 1) + think18(t); });
sh([18, 5], on(18, [18, 5], C18), function (u, d, t) { return xr(t, 1) + circ(142, 330, 54, OR, at(u, .15, .45)) + hold18(t, tagP(440, 150, "كسر", RD, 50, at(u, .3, .35))); });
// 19 · does the ligament heal?
sh(19, HOLD, function (u, d, t) { return ZS({ tear: .5, blood: .5, hot: .3 + .2 * Math.sin(t * 5) }) + qm(520, 640, at(u, .3, .4), 170); });
// 20 · usually without surgery, but 6 weeks to 3 months, even if the pain goes early
function cal(top, n, k) { return AK.calendar(520, 150, .95 * (k == null ? 1 : pop(k)) + .0001, { top: top, days: n }); }
sh(20, HOLD, function (u, d, t) { return ZS({ tear: .5, blood: .45 }) + okAt(500, 640, 60, at(u, .2, .5)); });
sh([20, 1], HOLD, function (u, d, t) { return ZS({ tear: .5, blood: .4 }) + SC.tag(480, 730, "من غير عملية", OL, 32) + okAt(500, 640, 60, 1); });
sh([20, 2], HOLD, function (u, d, t) { return ZS({ tear: .5, blood: .38 - .18 * at(u, 0, .6) }) + cal("الأسبوع الأول", Math.floor(7 * clamp(u / .45)), at(u, 0, .3)); });
sh([20, 3], HOLD, function (u, d, t) { return ZS({ tear: .46, blood: .2 * (1 - at(u, 0, .6)), scar: .02 + .5 * at(u, 0, .75) }) + cal("6 أسابيع", 7 + Math.floor(14 * clamp(u / .6))); });
sh([20, 4], HOLD, function (u, d, t) { var k = at(u, 0, .7); return ZS({ tear: .42 * (1 - k), scar: .52 + .48 * k }) + cal("3 شهور", 21 + Math.floor(7 * clamp(u / .5))); });
sh([20, 5], HOLD, function (u, d, t) { return AK.bruisedScene({ swell: .2, bruise: .45, old: 1 }) + tagP(420, 660, "الوجع راح", OL, 34, at(u, .1, .4)) + tagP(420, 734, "والرباط لسه بيلمّ", RD, 32, at(u, .5, .4)); });
// 21 · why does it twist again? the second roll, on flat ground
sh(21, HOLD, function (u) { return HOOK.flat(u) + qm(540, 110, at(u, .5, .4), 160); });
// 22 · the ligament has sensors that tell the brain how the foot tilts
sh(22, holdFly(W, [235, 340, 1.5], .15, 1.25), function (u, d, t) { return AK.sensors({}) + up(at(u, .15, .3), SC.lab(196, 318, 150, 110, "حساس", OR, 34)) + up(at(u, .4, .3), SC.lab(414, 217, 335, 112, "عصب", "#8a6a10", 30)); });
sh([22, 1], HOLD, function (u, d, t) { return SC.nervePath(1); });
sh([22, 2], HOLD, function (u, d, t) { var v = 12 - 11 * Math.cos(u * 3.2); return front(v, 0) + tagP(490, 110, "مايلة كام؟", OR, 36, at(u, .1, .4)) + up(at(u, 0, .3), AK.line([[150, 750], [520, 750]], BL, 6, ' stroke-dasharray="14 10"') + AK.line([[170, 747], [170 + 320 * Math.cos(v * .0105), 747 - 320 * Math.sin(v * .0105)]], OR, 7)); });
// 23 · after the injury the sense weakens, and the late muscle comes even later
sh(23, HOLD, function (u, d, t) { return AK.sensors({ on: 1 - .4 * at(u, .1, .7) }); });
sh([23, 1], fly(W, [320, 330, 1.45], 1.6), function (u, d, t) { return AK.sensors({ dull: at(u, 0, .5), on: .5, stretch: .3 }); });
sh([23, 2], HOLD, function (u, d, t) { return mus({ pull: .3 + .15 * Math.sin(t * 3) }) + SC.lab(100, 130, 380, 110, "العضلة اللي بتلحقك", RD, 28) + race(clamp((u - .2) / .7), clamp((u - .2) / 1.9), at(u, 0, .25)); });
var U23 = startOf([23, 3]) - startOf([23, 2]);
sh([23, 3], HOLD, function (u, d, t) { return mus({ pull: .3 + .15 * Math.sin(t * 3) }) + SC.lab(100, 130, 380, 110, "العضلة اللي بتلحقك", RD, 28) + race(1, clamp((u + U23 - .2) / 1.9), 1) + tagP(470, 440, "متأخرة أكتر", RD, 32, at(u, .1, .4)); });
// 24 · stand on one leg every day: balance training cuts repeat sprains by about a third
function bal(t) { return '<ellipse cx="330" cy="742" rx="120" ry="14" fill="#1a120c" opacity=".28"/>' + SC.balance(t, 330, 735, 1.72); }
var B0 = startOf(24);
sh(24, HOLD, function (u, d, t) { return AK.bruisedScene({ swell: .2 * (1 - at(u, .2, 1)), bruise: .45 * (1 - at(u, .2, 1.2)), old: 1 }) + okAt(500, 660, 50, at(u, .7, .5)); });
sh([24, 1], HOLD, function (u, d, t) { return bal(t - B0); });
sh([24, 2], HOLD, function (u, d, t) { return bal(t - B0) + tagP(510, 90, "كل يوم", OL, 34, at(u, 0, .35)); });
sh([24, 3], HOLD, function (u, d, t) { return bal(t - B0) + SC.tag(510, 90, "كل يوم", OL, 34) + circ(330, 706, 56, OR, at(u, .05, .45)); });
function third(i, u) { var x = [120, 320, 520][i], id = "tb" + i; return '<rect x="' + (x - 90) + '" y="250" width="180" height="240" rx="10" fill="#120f0b" opacity=".18" transform="translate(6 8)"/><clipPath id="' + id + '"><rect x="' + (x - 90) + '" y="250" width="180" height="240" rx="10"/></clipPath><g clip-path="url(#' + id + ')">' + G('translate(' + (x - 98) + ' 218) scale(.36)', u) + '</g><rect x="' + (x - 90) + '" y="250" width="180" height="240" rx="10" fill="none" stroke="' + INKC + '" stroke-width="3"/>'; }
function thirds(k) { var s = SC.flat({ tilt: 20, inv: 26 }); return third(0, s) + third(1, s) + third(2, s) + SC.txt(320, 190, "اللوية التانية", OR, 44); }
sh([24, 4], HOLD, function (u) { return thirds(); });
sh([24, 5], HOLD, function (u) { return thirds() + crossAt(520, 370, 70, at(u, .1, .35)) + tagP(320, 590, "أقل حوالي التلت", OL, 42, at(u, .3, .4)); });
// 25 · bottom line: not broken, give it time, train the balance
function tile(i, k, art, name, col) { var x = [325, 325, 325][i], y = [140, 395, 650][i], id = "tl" + i; k = pop(k); if (k <= 0) return "";
  return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ') translate(' + -x + ' ' + -y + ')', '<rect x="46" y="' + (y - 108) + '" width="560" height="224" rx="12" fill="#120f0b" opacity=".16"/><rect x="40" y="' + (y - 114) + '" width="560" height="224" rx="12" fill="#f6efdc" stroke="' + INKC + '" stroke-width="3"/><clipPath id="' + id + '"><rect x="352" y="' + (y - 104) + '" width="238" height="204" rx="8"/></clipPath><g clip-path="url(#' + id + ')"><rect x="352" y="' + (y - 104) + '" width="238" height="204" fill="#eee5d0"/>' + art + '</g><rect x="352" y="' + (y - 104) + '" width="238" height="204" rx="8" fill="none" stroke="' + INKC + '" stroke-width="2"/>' + '<text x="196" y="' + (y + 14) + '" text-anchor="middle" direction="rtl" style="font:800 40px \'Noto Sans Arabic\';fill:' + col + '">' + name + '</text>'); }
function tiles(n, u, t) { var k = function (i) { return i < n - 1 ? 1 : i === n - 1 ? at(u, 0, .4) : 0; };
  return tile(0, k(0), k(0) > 0 ? AK.xray(471, 140, .86, { toes: toes(t) }) : "", "مش كسر", OR) + tile(1, k(1), k(1) > 0 ? G('translate(471 395) scale(.62) translate(-300 -400)', ZS({ tear: 0, scar: 1 })) : "", "اصبر عليه", BL) + tile(2, k(2), k(2) > 0 ? SC.balance(t - B0, 471, 742, .46) : "", "درّب توازنك", OL); }
sh(25, HOLD, function (u, d, t) { return HOOK.flat(u); });
sh([25, 1], HOLD, function (u, d, t) { return tiles(1, u, t); });
sh([25, 2], HOLD, function (u, d, t) { return tiles(2, u, t); });
sh([25, 3], HOLD, function (u, d, t) { return tiles(3, u, t); });
// 26 · the strangest: the outer bone reaches lower, so it blocks the way out and the foot rolls in
var MB = AK.bbox(AK.F.fibula)[3], MA = AK.bbox(AK.F.tibia)[3];
function mall(o) { o = o || {}; var s = 3.3, X = 318, Y = 330, yo = Y + MB * s, yi = Y + MA * s;
  return G('translate(' + X + ' ' + Y + ') scale(' + s + ')', AK.footFront({ inv: o.inv || 0, cut: 1, ghost: 0, bare: 1 })) +
    (o.a ? draw('M20 ' + yo + ' H330', o.a, OR, 5) + tagP(120, yo + 40, "بره: أوطى", OR, 28, o.a) : "") + (o.b ? draw('M310 ' + yi + ' H620', o.b, BL, 5) + tagP(530, yi - 40, "جوه: أعلى", BL, 28, o.b) : ""); }
sh(26, HOLD, function (u, d, t) { return AK.bruisedScene({ swell: 0, bruise: 0, scrape: 0 }) + qm(500, 120, at(u, .1, .4), 170); });
sh([26, 1], HOLD, function (u, d, t) { var k = at(u, 0, .7), p = 3 * Math.sin(t * 3); return AK.bruisedScene({ swell: 0, bruise: 0, scrape: 0 }) + G('translate(' + f(240 * (1 - k)) + ' ' + f(-160 * (1 - k)) + ')', PERSON.handTap([200 + p, 350 - p], 2.55, 1.15, { sleeve: "#8fa06a" })); });
sh([26, 2], HOLD, function (u, d, t) { return mall({ a: at(u, .3, .5) }); });
sh([26, 3], HOLD, function (u, d, t) { return mall({ a: 1, b: at(u, .1, .5) }); });
sh([26, 4], HOLD, function (u, d, t) { return mall({ a: 1, b: 1, inv: -2 * Math.max(0, Math.sin(u * 4)) }) + up(at(u, 0, .3), SC.arrow([[480, 742], [360, 738], [240, 700]], 16, BL)) + crossAt(130, 662, 48, at(u, .4, .35)); });
sh([26, 5], HOLD, function (u, d, t) { var k = at(u, .1, .8); return front(30 * k, .9 * k, .05) + up(at(u, .1, .3), SC.arrow([[430, 690], [520, 660], [560, 580]], 16, OR)) + up(at(u, .3, .3), SC.txt(540, 745, "لجوه", OR, 38)); });

// ════ opening card: the over-detailed hook, one continuous take ════
window.SCENE = window.SCENE || {};
var H1 = LN[1].start, H2 = LN[2].start, HH = H1 - 1.25;          // HH: back outside, he grips his ankle; H1 «وورمت»; H2 «ممكن بعد شهور»
var HB = lerp(LN[1].start, LN[1].end, .56), HF = lerp(LN[2].start, LN[2].end, .3);   // «وبعدين خفّت», «تتلوي تاني»
window.HOOKT = { hurt: HH, swell: H1, heal: HB, flat: HF, again: HF + 1.5, tear0: 0, tear1: 0, map: null };
function hookMap(t) { return t < 2 ? t : lerp(2, 4.25, clamp((t - 2) / Math.max(.6, HH + .3 - 2))); }   // the tearing fits the voice
function tHook(h) { return h < 2 ? h : 2 + (h - 2) / 2.25 * Math.max(.6, HH + .3 - 2); }               // hook time → video time (cues.js uses the same)
function xf(t, a, x, A, B) { return t < a ? A() : t >= a + x ? B() : A() + G("", B(), clamp((t - a) / x)); }
function gripped(u, z0) { var k = ease(u / 1.1), z = Math.pow(z0 || 1, 1 - k), a = [335, 552]; return G('translate(320 393) scale(' + z.toFixed(4) + ') translate(' + f(-lerp(a[0], 320, k)) + ' ' + f(-lerp(a[1], 393, k)) + ')', SC.hurt()); }
function swollen(u) { var k = ease(u / 1.1), z = Math.pow(2.2, 1 - k), g = ease((u - .1) / 1), b = ease((u - .3) / 1); return G('translate(' + f(lerp(330, 320, k)) + ' ' + f(lerp(390, 393, k)) + ') scale(' + z.toFixed(4) + ') translate(' + f(-lerp(190, 320, k)) + ' ' + f(-lerp(385, 393, k)) + ')', AK.bruisedScene({ swell: g * 1.45, bruise: b, throb: 1, pain: u > .8 ? 1 : 0 })); }
function healed(k) { return AK.bruisedScene({ swell: lerp(1.3, .12, k), bruise: lerp(.9, .4, k), old: 1 }); }
function hookScene(t) {
  if (t < HH + .35) return xf(t, HH, .35, function () { return HOOK.roll(hookMap(t)); }, function () { return gripped(t - HH, 2.6); });
  if (t < H1 + .3) return xf(t, H1 - .1, .3, function () { return gripped(t - HH, 2.6); }, function () { return swollen(t - H1 + .1); });
  if (t < HB + .4) return xf(t, HB, .4, function () { return swollen(t - H1 + .1); }, function () { return healed(0); });
  if (t < H2 + .3) return xf(t, H2 - .05, .3, function () { return healed(ease((t - HB) / 1)); }, function () { return HOOK.flat(0); });
  if (t < HF) return HOOK.flat(0) + G("", AK.calendar(520, 160, .95, { top: "بعد 3 شهور", days: Math.floor(28 * clamp((t - H2 - .2) / Math.max(.3, HF - H2 - .4))) }), ease((t - H2) / .25));
  return xf(t, HF + 1.5, .35, function () { return HOOK.flat(t - HF) + G("", AK.calendar(520, 160, .95, { top: "بعد 3 شهور", days: 28 }), 1 - ease((t - HF) / .25)); }, function () { return SC.hurt(); });
}
SCENE.intro = function (svg, t, li) { window.__t = t;
  return AK.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)"><rect width="608" height="660" fill="#eee5d0"/>' + G('translate(0 -44) scale(.95)', hookScene(t)) + '</g>'; };
SCENE.bumper = function (u, t) { window.__t = t; return AK.DEFS + '<rect width="180" height="200" fill="#eee5d0"/>' + G('translate(58 118) scale(.23)', AK.footSide({ per: 0, hot: .5 + .3 * Math.sin(t * 6) })); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  function box(i, art) { var x = 443 - i * 145, id = "ou" + i; return '<rect x="' + (x + 4) + '" y="16" width="137" height="256" rx="10" fill="#120f0b" opacity=".16"/><clipPath id="' + id + '"><rect x="' + x + '" y="10" width="137" height="256" rx="10"/></clipPath><g clip-path="url(#' + id + ')"><rect x="' + x + '" y="10" width="137" height="256" fill="#f3ead6"/>' + G('translate(' + x + ' 0)', art) + '</g><rect x="' + x + '" y="10" width="137" height="256" rx="10" fill="none" stroke="' + INKC + '" stroke-width="2.4"/>' + callout(String(i + 1), x + 115, 32, ease(u / .3 - i * .5)); }
  return AK.DEFS + '<g data-flat="1">' + box(0, G('translate(-48 6) scale(.36)', SC.flat({ tilt: 20, inv: 26 }))) + box(1, G('translate(68 140) scale(.42) translate(-300 -400)', ZS({ tear: .5, blood: .35 }))) + box(2, G('translate(-46 10) scale(.36)', AK.sensors({}))) + box(3, SC.balance(t, 72, 256, .56)) + '</g>'; };
