// ── «رفع الرجلين بعد العلاقة» — shots. Drawings in draw.js (LU.*), the woman from the shared person kit.
// Camera: the «طب إزاي؟» move — the frame holds dead still on one drawing, then flies (eased, ~1.8 s) onto the part being
// talked about and later back out. The life is in the drawings: sperm tails beat, she breathes, curtains sway, stars twinkle.
var Z = LU, GREY = "#6d6a64";
function pp() { return paper() + Z.DEFS; }
var W = [320, 420, 1], VAG = [320, 660, 1.7], CERV = [320, 540, 1.9], TUB = [190, 300, 1.6], UTR = [320, 420, 1.35], ROOM = [320, 393, 1], LEGS = [450, 330, 1.5];
var X0 = 320, Y0 = 560, S0 = .6;
function rpX(ix, iy) { return Z.rp(X0, Y0, S0, [ix, iy]); }
function U(o) { return Z.repro(X0, Y0, S0, o); }
function lb(ix, iy, lx, ly, txt, col, k, sz) { var p = rpX(ix, iy); return label(p[0], p[1], lx, ly, txt, col, k, sz || 24); }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.75) + '" rx="9" fill="' + col + '"/>' + T(txt, 0, sz * .33, sz, "#fbf8f1", 800)); }
function bigQ(x, y, r, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * (1 + .03 * Math.sin(window.__t * 3))) + ')', '<circle r="' + r + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + T("؟", 0, r * .45, r * 1.3, ORANGE, 800)); }
function face(cx, cy, s, fc) { var hip = cy + 166 * s; return PERSON.front({ x: cx, y: hip, s: s, outfit: Z.PJ, face: fc, breath: (Math.sin(window.__t * 1.5) + 1) / 2, head: { tilt: 2 * Math.sin(window.__t * .9) } }).svg; }
function strands(cx, cy, s) { var t = window.__t || 0, g = "", i;
  for (i = 0; i < 260; i++) { var sd = i % 2 ? 1 : -1, u = Z.rnd(i * 1.7), x0 = cx + sd * (2 + u * 19) * s, y0 = cy - (25 - u * 6) * s, x1 = cx + sd * (19 + u * 9 + Z.rnd(i * 3.1) * 5) * s, y1 = cy + (58 + Z.rnd(i * 2.3) * 34) * s, sw = Math.sin(t * .9 + i) * 1.5;
    g += '<path d="M' + f(x0) + ' ' + f(y0) + ' C' + f(x0 + sd * 16 * s) + ' ' + f(cy - 12 * s) + ' ' + f(x1 + sw - sd * 2 * s) + ' ' + f(cy + 20 * s) + ' ' + f(x1 + sw) + ' ' + f(y1) + '" stroke="' + ["#2a1810", "#3b2519", "#4e3222", "#6a4530"][i % 4] + '" stroke-width="' + (0.9 + Z.rnd(i * 5) * 1.4).toFixed(2) + '" fill="none" opacity=".75"/>'; }
  for (i = 0; i < 46; i++) { var sd2 = i % 2 ? 1 : -1, v = Z.rnd(i * 9.1), xs = cx + sd2 * (12 + v * 12) * s, ys = cy - 8 * s + Z.rnd(i * 4) * 50 * s;
    g += '<path d="M' + f(xs) + ' ' + f(ys) + ' q' + f(sd2 * 3 * s) + ' ' + f(9 * s) + ' ' + f(sd2 * 4 * s) + ' ' + f(20 * s) + '" stroke="#b78a62" stroke-width="1.3" fill="none" opacity="' + (.25 + v * .35).toFixed(2) + '"/>'; }
  return g; }
function worried(t) { return face(320, 300, 5, { brows: "worried", mouth: "frown", look: [.15 * Math.sin(t * .7), .1], eyes: Math.sin(t * 2.1) > .97 ? .05 : 1 }) + strands(320, 300, 5); }
function bars(x, y, a, b, la, lb2, title, k, hide) { k = k == null ? 1 : k; var H = 300, out = '<g data-flat="1"><rect x="' + x + '" y="' + y + '" width="440" height="430" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + T(title, x + 220, y + 52, 30, INK, 800) + '<path d="M' + (x + 40) + ' ' + (y + 380) + ' H' + (x + 400) + '" stroke="' + INK + '" stroke-width="2.4"/>';
  [[a, la, OLIVE, 130], [b, lb2, "#8d8577", 310]].forEach(function (c) { var h = c[0] / 30 * H * ease(k); out += '<rect x="' + (x + c[3] - 55) + '" y="' + f(y + 380 - h) + '" width="110" height="' + f(h) + '" fill="' + c[2] + '" stroke="' + INK + '" stroke-width="2"/>' +
    (hide || k < .2 ? "" : N(Math.round(c[0] * ease(k)) + "%", x + c[3], y + 368 - h, 30, INK)) + T(c[1], x + c[3], y + 412, 20, INK, 800); });
  return out + '</g>'; }
function sitIcon(x, y, sz, k) { return iconBox(x, y, sz, G('translate(' + f(-sz / 2) + ' ' + f(-sz / 2) + ') scale(' + f(sz / 786) + ') translate(73 0)', Z.bedroom({ pose: "sit" })), k); }
function room(o) { return Z.DEFS + Z.bedroom(o); }

// 4 · 40 to 300 million each time — the cut, then down to the vagina
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 90, k: .1, pool: 1 }) + lb(1020, 470, 540, 150, "المبيض", OLIVE, at(u, .3, .4)) + lb(420, 220, 140, 110, "قناة فالوب", ORANGE, at(u, .6, .4)) + lb(800, 520, 560, 420, "الرحم", OLIVE, at(u, .9, .4)); }, { tr: "fade" });
shot([4, 1], fly(W, VAG, 1.8), function (u, d, t) { return pp() + U({ sperm: 90, k: .1, pool: 1 }) + lb(760, 900, 470, 740, "المهبل", BLUE, at(u, .3, .4)); });
shot([4, 2], still(VAG[0], VAG[1], VAG[2]), function (u, d, t) { return pp() + U({ sperm: 90, k: .1, pool: 1 }) + lb(760, 900, 470, 740, "المهبل", BLUE, 1) + tag("40–300 مليون", 320, 560, at(u, 0, .4), 24, ORANGE); });
// 5 · when do they get there? the fastest in the tube within minutes
shot(5, fly(VAG, W, 1.8), function (u, d, t) { return pp() + U({ sperm: 90, k: .1 + .3 * at(u, 0, d + 1.5), pool: 1 }) + bigQ(520, 140, 50, at(u, .2, .4)); }, { tr: "fade" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 90, k: .4 + .6 * at(u, 0, d + .8), pool: .95, flag: 1 }) + lb(420, 220, 140, 110, "قناة فالوب", ORANGE, at(u, .2, .4)); });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 90, k: 1, pool: .95, flag: 1 }) + lb(420, 220, 140, 110, "قناة فالوب", ORANGE, 1) + chip("دقايق", 320, 90, ORANGE, at(u, 0, .4), 30); });
// 6 · the race is over before you think of getting up
shot(6, fly(W, TUB, 1.8), function (u, d, t) { return pp() + U({ sperm: 90, k: 1, pool: .95, flag: 1 }); });
shot([6, 1], still(TUB[0], TUB[1], TUB[2]), function (u, d, t) { return pp() + U({ sperm: 90, k: 1, pool: .95, flag: 1 }) + G('translate(190 300) scale(.625) translate(-190 -300)', sitIcon(340, 180, 220, at(u, .1, .4))); });
shot([6, 2], fly(TUB, W, 1.8), function (u, d, t) { return pp() + U({ sperm: 90, k: 1, pool: .95, flag: 1 }) + sitIcon(500, 130, 220, 1); });
// 7 · how so fast? the sperm doesn't swim there alone
shot(7, still(320, 393, 1), function (u, d, t) { return pp() + '<circle cx="320" cy="393" r="290" fill="#efe7d4" stroke="' + INK + '" stroke-width="3"/>' + clipCirc(320, 393, 287, Z.spermBig(370, 393, 2.6, t * .6)) + bigQ(520, 120, 46, at(u, .2, .4)); }, { tr: "fade" });
shot([7, 1], still(320, 393, 1), function (u, d, t) { return pp() + '<circle cx="320" cy="393" r="290" fill="#efe7d4" stroke="' + INK + '" stroke-width="3"/>' + clipCirc(320, 393, 287, Z.spermBig(370, 393, 2.6, t * .6)) + chip("مش لوحده", 320, 720, ORANGE, at(u, .1, .4), 26) + cross(470, 140, 1.2, at(u, .3, .5)); });
function clipCirc(cx, cy, r, inner) { var id = "cc" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// 8 · the uterus muscles squeeze and pull it up, whatever your position — like a straw
function sq(t) { return .5 + .5 * Math.sin(t * 2.6); }
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 80, k: .3 + .25 * at(u, 0, d), squeeze: sq(t) }) + lb(612, 560, 110, 620, "عضلات الرحم", OLIVE, at(u, .3, .4)); }, { tr: "fade" });
shot([8, 1], fly(W, UTR, 1.8), function (u, d, t) { return pp() + U({ sperm: 80, k: .55 + .2 * at(u, 0, d), squeeze: sq(t) }); });
shot([8, 2], still(UTR[0], UTR[1], UTR[2]), function (u, d, t) { return pp() + U({ sperm: 80, k: .75, squeeze: sq(t) }) + G('translate(320 420) scale(.74) translate(-320 -420)', iconBox(500, 190, 230, G('translate(-75 -100) scale(.68)', Z.juice(0, 0, 1, .3 + .6 * at(u, 0, d))), at(u, 0, .35))); });
// 9 · the link in bio: blur, a phone in a hand, a finger taps the link
function hookScene() { return U({ sperm: 80, k: .75 }); }
shot(9, still(320, 393, 1), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(), u, { phase: "in" }); }, { tr: "fade" });
// 10 · back to the race… what does the road inside look like?
shot(10, still(320, 393, 1), function (u, d, t) { return pp() + LINKHOOK.frame(hookScene(), u, { phase: "out" }); });
shot([10, 1], fly(W, CERV, 1.8), function (u, d, t) { return pp() + U({ sperm: 60, k: .2, mucus: 1 }) + lb(730, 690, 110, 420, "عنق الرحم", BLUE, at(u, .9, .4), 22); });
// 11 · around ovulation the cervical mucus turns thin and stretchy, like egg white
shot(11, still(320, 393, 1), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1) + label(260, 160, 520, 110, "إفرازات", BLUE, at(u, .3, .4), 24); }, { tr: "in" });
shot([11, 1], still(320, 393, 1), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1) + label(260, 160, 520, 110, "إفرازات", BLUE, 1, 24) + chip("رفيعة ومطاطة", 320, 740, BLUE, at(u, .1, .4), 24); });
shot([11, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1) + iconBox(470, 560, 260, G('translate(-110 -110) scale(.55)', Z.eggWhite(0, 0, 1)), at(u, 0, .4)); });
shot([11, 3], still(320, 393, 1), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1) + iconBox(470, 560, 260, G('translate(-110 -110) scale(.55)', Z.eggWhite(0, 0, 1)), 1) + chip("زي بياض البيض", 470, 400, INK, at(u, 0, .35), 22); });
// 12 · it makes tiny channels that guide the sperm inward
shot(12, fly([320, 393, 1], [320, 393, 1.8], 1.8), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1); });
shot([12, 1], still(320, 393, 1.8), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1) + label(330, 330, 430, 270, "قنوات", BLUE, at(u, .1, .4), 16); });
// 13 · and what comes out? fluid whose job is to protect them at first
shot(13, still(VAG[0], VAG[1], VAG[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .45, pool: 1 }) + bigQ(470, 520, 32, at(u, .2, .4)); }, { tr: "fade" });
shot([13, 1], still(VAG[0], VAG[1], VAG[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .5, pool: 1 }) + lb(740, 930, 440, 740, "سائل بيحميهم", GREY, at(u, .1, .4), 18); });
shot([13, 2], still(VAG[0], VAG[1], VAG[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .55, pool: 1 }) + lb(740, 930, 440, 740, "سائل بيحميهم", GREY, 1, 18) + tag("بيحمي", 410, 600, at(u, 0, .4), 16, OLIVE); });
// 14 · after 15–30 minutes it melts and flows out… those that got in are in
shot(14, still(VAG[0], VAG[1], VAG[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .6, pool: 1 - .5 * at(u, 0, d + 2) }) + Z.hourglass(430, 560, .34, at(u, 0, d + 2)); });
shot([14, 1], fly(VAG, W, 1.8), function (u, d, t) { return pp() + U({ sperm: 70, k: .6 + .3 * at(u, 0, d), pool: .5 }); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .95, pool: .45 }) + lb(500, 230, 150, 110, "دخلوا خلاص", OLIVE, at(u, .1, .4)) + chip("15–30 دقيقة", 470, 720, INK, 1, 22); });
// 15 · completely normal; it doesn't mean the chance is gone
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .95, pool: .4 }) + check(520, 150, 1.2, at(u, .1, .5), OLIVE) + chip("طبيعي جدًا", 520, 250, OLIVE, at(u, .3, .4), 24); });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: .95, pool: .4 }) + check(520, 150, 1.2, 1, OLIVE) + chip("طبيعي جدًا", 520, 250, OLIVE, 1, 24) + chip("الفرصة ماراحتش", 320, 740, INK, at(u, .1, .4), 22); });
// 16 · what does science say? the Netherlands, 2009, women having IUI
function iuiBob(t) { return Z.iui(330, 140 + 4 * Math.sin(t * 1.4), .9, -8 + Math.sin(t * .9)); }
shot(16, still(320, 393, 1), function (u, d, t) { return pp() + iuiBob(t) + bigQ(320, 420, 90, at(u, .1, .4)) + T("العلم", 320, 580, 40, INK, 800); }, { tr: "fade" });
shot([16, 1], still(320, 393, 1), function (u, d, t) { return pp() + iuiBob(t) + tag("هولندا 2009", 320, 360, at(u, 0, .4), 34, INK) + chip("تلقيح صناعي", 320, 470, BLUE, at(u, .4, .4), 26); });
shot([16, 2], still(320, 393, 1), function (u, d, t) { return pp() + iuiBob(t) + bars(100, 240, 27, 18, "نايمة ربع ساعة", "قامت على طول", "تلقيح صناعي", 0) + chip("391 ست", 320, 720, GREY, at(u, .1, .4), 22); });
// 17 · those who lay a quarter of an hour got pregnant more: 27% vs 18%
shot(17, still(320, 393, 1), function (u, d, t) { return pp() + iuiBob(t) + bars(100, 240, 27, 18, "نايمة ربع ساعة", "قامت على طول", "تلقيح صناعي", at(u, .2, 2.2)) + chip("391 ست", 320, 720, GREY, 1, 22); });
shot([17, 2], fly([320, 393, 1], [240, 450, 1.35], 1.8), function (u, d, t) { return pp() + iuiBob(t) + bars(100, 240, 27, 18, "نايمة ربع ساعة", "قامت على طول", "تلقيح صناعي", 1); });
// 18 · but a bigger 2017 study ran the same test… and found no difference
shot(18, still(320, 393, 1), function (u, d, t) { return pp() + tag("2017", 320, 120, at(u, 0, .4), 40, ORANGE) + chip("دراسة أكبر", 320, 200, INK, at(u, .3, .4), 24) + bars(100, 260, 14, 14, "نايمة ربع ساعة", "قامت على طول", "نفس التجربة", .02, 1); }, { tr: "out" });
shot([18, 1], still(320, 393, 1), function (u, d, t) { return pp() + tag("2017", 320, 120, 1, 40, ORANGE) + bars(100, 260, 14, 14, "نايمة ربع ساعة", "قامت على طول", "نفس التجربة", at(u, 0, 1.4), 1); });
shot([18, 2], still(320, 393, 1), function (u, d, t) { return pp() + tag("2017", 320, 120, 1, 40, ORANGE) + bars(100, 260, 14, 14, "نايمة ربع ساعة", "قامت على طول", "نفس التجربة", 1, 1) + T("=", 320, 470, 70, ORANGE, 800) + chip("مفيش فرق", 320, 740, "#c3203a", at(u, 0, .4), 28); });
// 19 · many think legs up the wall raises the chance. No — no evidence to this day
shot(19, still(ROOM[0], ROOM[1], ROOM[2]), function (u, d, t) { return room({ pose: "wall" }); }, { tr: "fade" });
shot([19, 1], fly(ROOM, LEGS, 1.8), function (u, d, t) { return room({ pose: "wall" }); });
shot([19, 2], still(LEGS[0], LEGS[1], LEGS[2]), function (u, d, t) { return room({ pose: "wall", brows: "neutral" }) + cross(520, 280, 1.4, at(u, 0, .5)); });
shot([19, 3], fly(LEGS, ROOM, 1.8), function (u, d, t) { return room({ pose: "wall", brows: "neutral" }) + cross(520, 280, 1.4, 1) + chip("مفيش دليل", 460, 160, "#c3203a", at(u, .2, .4), 26); });
// 20 · resting a quarter hour does no harm… but it isn't the secret
shot(20, still(ROOM[0], ROOM[1], ROOM[2]), function (u, d, t) { return room({ pose: "flat", eyesClosed: 1 }) + Z.hourglass(570, 330, .5, at(u, 0, d + 2)) + chip("ربع ساعة", 555, 440, INK, at(u, .2, .4), 22); }, { tr: "fade" });
shot([20, 1], still(ROOM[0], ROOM[1], ROOM[2]), function (u, d, t) { return room({ pose: "flat", eyesClosed: 1 }) + Z.hourglass(570, 330, .5, .5 + .2 * u / d) + chip("ربع ساعة", 555, 440, INK, 1, 22) + check(470, 250, 1.1, at(u, .1, .5), OLIVE) + chip("مفيش ضرر", 470, 160, OLIVE, at(u, .3, .4), 24); });
shot([20, 2], still(ROOM[0], ROOM[1], ROOM[2]), function (u, d, t) { return room({ pose: "flat", eyesClosed: 1 }) + Z.hourglass(570, 330, .5, .75) + check(470, 250, 1.1, 1, OLIVE) + chip("بس مش هو السر", 320, 720, INK, at(u, .1, .4), 24); });
// 21 · the real secret is timing: the six days that end on ovulation day
function cal(u, n) { return Z.calendar(110, 170, 1, { ov: 14 }); }
shot(21, still(320, 393, 1), function (u, d, t) { return pp() + Z.calendar(110, 170, 1, { ov: 14 }) + chip("التوقيت", 320, 100, INK, at(u, .1, .4), 30); }, { tr: "fade" });
shot([21, 1], fly([320, 393, 1], [300, 360, 1.4], 1.8), function (u, d, t) { return pp() + Z.calendar(110, 170, 1, { ov: 14 }) + G("", '<rect x="137" y="331" width="331" height="60" rx="10" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 6" stroke-dashoffset="' + f(-t * 20) + '"/>', at(u, .8, .4)) + chip("6 أيام", 300, 440, "#9a7a1a", at(u, 1.2, .4), 22); });
shot([21, 2], still(300, 360, 1.4), function (u, d, t) { return pp() + Z.calendar(110, 170, 1, { ov: 14 }) + '<rect x="137" y="331" width="331" height="60" rx="10" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="10 6" stroke-dashoffset="' + f(-t * 20) + '"/>' + chip("6 أيام", 300, 440, "#9a7a1a", 1, 22) + label(165, 361, 210, 270, "يوم التبويض", ORANGE, at(u, .1, .4), 18); });
// 22 · sperm live up to 5 days hiding in the cervix's folds… the egg just one day
shot(22, still(320, 393, 1), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1, { reservoir: 1 }) + chip("5 أيام", 540, 120, OLIVE, at(u, .3, .4), 26); }, { tr: "fade" });
shot([22, 1], fly([320, 393, 1], [220, 300, 1.7], 1.8), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1, { reservoir: 1 }) + chip("5 أيام", 540, 120, OLIVE, 1, 26); });
shot([22, 2], still(220, 300, 1.7), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1, { reservoir: 1 }) + label(150, 200, 170, 140, "ثنايا عنق الرحم", OLIVE, at(u, .1, .4), 15); });
shot([22, 3], fly([220, 300, 1.7], [320, 393, 1], 1.8), function (u, d, t) { return pp() + Z.cervixCut(100, 73, 1, { reservoir: 1 }) + chip("5 أيام", 540, 120, OLIVE, 1, 26) + iconBox(470, 600, 230, Z.egg(0, 0, .8, { dying: .3 * at(u, 0, d) }), at(u, .6, .4)) + chip("يوم واحد", 470, 455, ORANGE, at(u, .9, .4), 22); });
// 23 · bottom line: minutes · the uterus pulls · what comes out is normal · timing
var RECAP = [["في دقايق", ORANGE], ["الرحم بيشد", OLIVE], ["اللي بينزل طبيعي", BLUE], ["المهم التوقيت", ORANGE]];
function recap(i, u0) { var s = ""; for (var k = 0; k < RECAP.length; k++) if (k <= i) s += chip(RECAP[k][0], 340, 300 + k * 92, RECAP[k][1], k === i ? at(u0, 0, .3) : 1, 28) + check(110, 300 + k * 92, .6, k === i ? at(u0, .2, .5) : 1, INK); return s; }
shot(23, still(320, 393, 1), function (u, d, t) { return pp() + dim(.7, U({ sperm: 60, k: 1, squeeze: sq(t) })) + T("يعني من الآخر", 320, 160, 40, INK, 800); }, { tr: "out" });
shot([23, 1], still(320, 393, 1), function (u, d, t) { return pp() + dim(.7, U({ sperm: 60, k: 1, squeeze: sq(t) })) + recap(0, u); });
shot([23, 2], still(320, 393, 1), function (u, d, t) { return pp() + dim(.7, U({ sperm: 60, k: 1, squeeze: sq(t) })) + recap(1, u); });
shot([23, 3], still(320, 393, 1), function (u, d, t) { return pp() + dim(.7, U({ sperm: 60, k: 1, squeeze: sq(t) })) + recap(2, u); });
shot([23, 4], still(320, 393, 1), function (u, d, t) { return pp() + dim(.7, U({ sperm: 60, k: 1, squeeze: sq(t) })) + recap(3, u); });
// 24 · the oddest: the first to arrive usually aren't the ones that fertilize
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: 1, flag: 1 }); }, { tr: "fade" });
shot([24, 1], fly(W, TUB, 1.8), function (u, d, t) { return pp() + U({ sperm: 70, k: 1, fade: .9 * at(u, .6, 1), flag: 1 }) + lb(400, 210, 150, 110, "الأوائل", GREY, at(u, 1, .4)); });
shot([24, 2], fly(TUB, W, 1.8), function (u, d, t) { return pp() + U({ sperm: 70, k: 1, fade: .9, reservoir: 1 }) + cross(170, 160, 1, at(u, 0, .5)); });
shot([24, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + U({ sperm: 70, k: 1, fade: .9, reservoir: 1 }) + lb(740, 650, 520, 740, "اللي بيلقّح", OLIVE, at(u, .1, .4)) + cross(170, 160, 1, 1); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {   // 608 × 660: line 0 legs up the wall, line 1 sitting up worried, line 2 her face
  var s = Z.DEFS, id = "ic" + (++CLIPN);
  var inner = li === 0 ? Z.bedroom({ pose: "wall" }) : li === 1 ? Z.bedroom({ pose: "sit" }) : '<rect width="640" height="786" fill="#eee5d0"/>' + worried(t);
  return s + '<clipPath id="' + id + '"><rect width="608" height="660"/></clipPath><g clip-path="url(#' + id + ')"><g transform="translate(-16 -' + (li === 2 ? 40 : 80) + ')">' + inner + '</g></g>';
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.egg(90, 100, .38) + Z.sperm(40, 150, .55, -.6, t) + Z.sperm(30, 70, .5, .3, t + 1) + Z.sperm(150, 160, .5, -2.4, t + 2); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.repro(300, 250, .3, { sperm: 30, k: 1, pool: .4 }) +
    callout("1", 336, 236, ease(u / .3)) + callout("2", 336, 200, ease(u / .3 - .5)) + callout("3", 360, 140, ease(u / .3 - 1)) + callout("4", 210, 110, ease(u / .3 - 1.5));
};
