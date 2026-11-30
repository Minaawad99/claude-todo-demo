// ── «الدورة الشهرية» — shots. Drawings in draw.js (MC.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds still on one drawing while parts change, then flies (~1.8 s) in onto the
// part being talked about and later back out. Life comes from the drawing: the lining sheds, hormone dots run, the sac breathes.
var UX = 320, UY = 452, US = 1.05;                              // the uterus scene
var U = [320, 430, 1], UC = [320, 480, 1.75], UO = [520, 455, 2.1], UT = [470, 360, 1.7];
var OV = [320, 420, 1], OW = [410, 390, 1.55];                   // the ovary close-up
var WOMAN = { base: "womanCasual" }, DOC = { base: "doctor", hair: "long", fem: true, colors: { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" } };
function ut(o) { return MC.uterus(UX, UY, US, o); }
function ov(o) { return MC.ovary(320, 420, o); }
function blink(t, k) { return Math.sin(t * 2.3 + (k || 0)) > .97 ? .08 : 1; }
function chip(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 14 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-20" width="' + w + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 9, 21, "#fbf8f1", 800)); }
function chunkAt(li, t) { var c = window.CHUNKS[li], l = LN[li], i = 0; for (var j = 0; j < c.length; j++) if (t >= l.start + (l.end - l.start) * c[j]) i = j; return i; }
function face(x, y, sz, fc, k, outfit) {   // a woman's face in a framed box
  return iconBox(x, y, sz, '<clipPath id="fc' + (++CLIPN) + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#fc' + CLIPN + ')">' +
    PERSON.head([0, sz * .1 + 2 * Math.sin(window.__t * 1.6)], sz / 80, 3 * Math.sin(window.__t * 1.1), { face: Object.assign({ eyes: blink(window.__t) }, fc), _of: { hair: "long", fem: true } },
      Object.assign({}, PERSON.colors, { hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" })) + '</g>', k);
}
function woman(x, y, s, o) { return PERSON.front(Object.assign({ x: x, y: y, s: s, outfit: WOMAN, breath: .5 + .5 * Math.sin(window.__t * 1.7) }, o)).svg; }
function bigStrip(o) { return MC.strip(60, 360, 520, 70, o); }
function phaseLabels(st, k, only) { var s = "", names = ["الدورة", "الكيس بيكبر", "التبويض", "الغدة"], cols = MC.C.PH, n = 28 + (st || 0);
  for (var p = 0; p < 4; p++) { if (only != null && only !== p) continue; var r = MC.phaseX(60, 520, n, p, st), cx = (r[0] + r[1]) / 2; s += callout(String(p + 1), cx, 330, at(k, p * .25, .3), 16) + (p !== 2 ? G("", T(names[p], cx, 470, 18, cols[p], 800), at(k, p * .25 + .1, .3)) : G("", T(names[p], cx, 300, 18, cols[p], 800), at(k, p * .25 + .1, .3))); }
  return s; }

// ── HUD: the 28-day strip at the top, the phase being talked about lit ──
function phaseOf(t) { var l = 0; while (l < LN.length - 1 && LN[l + 1].start <= t) l++; return l <= 6 ? 0 : l <= 15 ? 1 : l <= 18 ? 2 : 3; }
function stripHud(u, t) { var p = phaseOf(t); return '<rect x="34" y="16" width="572" height="54" rx="8" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="1.6" opacity=".95"/>' + MC.strip(48, 26, 544, 34, { on: p }) +
  G("", T(["الدورة", "الكيس بيكبر", "التبويض", "الغدة"][p], 320, 96, 17, MC.C.PH[p], 800), 1); }
hud(5, 14, stripHud);
hud(15, 22, stripHud);

// 4 · it isn't just the bleeding days: a journey in four phases — the 28-day strip builds, then the four parts are numbered
shot(4, still(320, 393, 1), function (u, d, t) { return paper() + bigStrip({ k: at(u, .2, 2.5), on: 0 }) + T("28 يوم", 320, 560, 30, INK, 800); });
shot([4, 4], fly([320, 400, 1.35], [320, 393, 1], 1.8), function (u, d, t) { return paper() + bigStrip({ on: -1 }) + phaseLabels(0, u) + measure(60, 520, 580, 520, at(u, 0, .6), "28 يوم"); });
// 5 · the first phase? the period itself — the uterus, lining thick from last month
shot(5, fly([320, 430, 1.2], U, 1.8), function (u, d, t) { return paper() + appear(at(u, 0, .6), ut({ lin: 1 })) + G("", T("؟", 540, 250, 110, ORANGE, 800), at(u, .2, .3) * (1 - at(u, 1.2, .3))) + label(UX + 30, UY - 20, 520, 220, "بطانة الرحم", OLIVE, at(u, 1.1, .5), 16); });
// 6 · the lining that was built last month comes away and flows out, 3 to 7 days
shot(6, fly(U, UC, 1.8), function (u, d, t) { return paper() + ut({ lin: 1 - .75 * at(u, .4, d + 2), shed: at(u, .3, .5) }); });
shot([6, 3], still(UC[0], UC[1], UC[2]), function (u, d, t) { return paper() + ut({ lin: .25, shed: 1 }) + chip("3–7 أيام", 470, 330, MC.C.PH[0], at(u, .5, .3)); });
// 7 · then the brain sends the ovary a message: wake the eggs
shot(7, fly(UC, U, 1.8), function (u, d, t) { return paper() + ut({ lin: .2, shed: 1 - at(u, 0, 1) }); });
shot([7, 1], still(320, 393, 1), function (u, d, t) {
  var k = at(u, 0, .5), sig = at(u, .8, 1.4);
  var s = paper() + G("", woman(170, 760, 1.32, { face: { eyes: blink(t), look: [.6, -.2], mouth: "neutral" }, head: { turn: .2 } }), k);
  s += inset(470, 200, 120, '<rect x="-200" y="-200" width="400" height="400" fill="#f4ead6"/>' + MC.brain(0, -10, 100, sig > 0), at(u, .3, .3)) + label(454, 258, 560, 360, "الغدة النخامية", ORANGE, at(u, .9, .5), 14);
  s += inset(470, 600, 110, '<rect x="-200" y="-200" width="400" height="400" fill="#f4ead6"/>' + MC.uterus(-40, -10, .5, { lin: .2, hl: "ovary" }), at(u, .5, .3));
  if (sig > 0) for (var i = 0; i < 5; i++) { var w = (t * .7 + i / 5) % 1; s += circ(454 + Math.sin(w * 6) * 18, 270 + w * 260, 6, ORANGE, 1.2, ' opacity="' + f(sig * Math.min(1, (1 - w) * 4, w * 6)) + '"'); }
  return s;
});
function circ(x, y, r, fill, sw, ex) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + sw + '"' + (ex || "") + '/>'; }
shot([7, 3], still(320, 393, 1), function (u, d, t) {
  var s = paper() + woman(170, 760, 1.32, { face: { eyes: blink(t), look: [.6, .3], mouth: "smile" }, head: { turn: .2 } });
  s += inset(470, 200, 120, '<rect x="-200" y="-200" width="400" height="400" fill="#f4ead6"/>' + MC.brain(0, -10, 100, true), 1) + inset(470, 600, 110, '<rect x="-200" y="-200" width="400" height="400" fill="#f4ead6"/>' + MC.uterus(-40, -10, .5, { lin: .2, hl: "ovary", rov: { dom: .3 } }), 1);
  for (var i = 0; i < 5; i++) { var w = (t * .7 + i / 5) % 1; s += circ(454 + Math.sin(w * 6) * 18, 270 + w * 260, 6, ORANGE, 1.2, ' opacity="' + f(Math.min(1, (1 - w) * 4, w * 6)) + '"'); }
  return s + tag("صحّي البويضات!", 470, 410, at(u, .2, .3), 18, ORANGE);
});
// 8 · small sacs wake, each with an egg, and grow together — the ovary cut open
shot(8, still(OV[0], OV[1], OV[2]), function (u, d, t) { return paper() + ov({ grow: at(u, .2, d + 1.5) }) + label(170, 380, 120, 180, "أكياس صغيرة", OLIVE, at(u, .3, .5), 16); }, { tr: "in" });
shot([8, 1], still(OV[0], OV[1], OV[2]), function (u, d, t) { return paper() + ov({ grow: .5 + .3 * at(u, 0, d) }) + label(160, 380, 120, 180, "أكياس صغيرة", OLIVE, 1, 16) + label(430, 395, 520, 640, "بويضة", ORANGE, at(u, .2, .5), 16); });
shot([8, 2], fly(OV, [260, 420, 1.3], 1.3), function (u, d, t) { return paper() + ov({ grow: .8 + .2 * at(u, 0, d) }) + label(160, 380, 120, 180, "أكياس صغيرة", OLIVE, 1, 16); });
// 9 · in the end only one sac wins
shot(9, fly([260, 420, 1.3], OW, 1.8), function (u, d, t) { return paper() + ov({ grow: 1, win: at(u, .2, d) }); });
shot([9, 1], still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1 }) + tag("واحد بس", 410, 260, at(u, .1, .3), 20, ORANGE); });
// 10 · that sac makes estrogen, which builds the lining again
shot(10, fly(OW, OV, 1.8), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, dots: { k: at(u, .4, .6) } }) + label(470, 300, 540, 170, "الإستروجين", ORANGE, at(u, 1.2, .5), 16); });
shot([10, 2], still(U[0], U[1], U[2]), function (u, d, t) { return paper() + ut({ lin: .2 + .8 * at(u, .3, d + .5), rov: { dom: 1 }, dots: { k: 1 } }) + label(UX + 130, UY - 10, 520, 240, "الإستروجين", ORANGE, 1, 16); });
shot([10, 3], fly(U, UC, 1.8), function (u, d, t) { return paper() + ut({ lin: 1, rov: { dom: 1 }, dots: { k: 1 - at(u, 0, 1) } }); });
// 11 · like making the bed before the guest arrives
shot(11, still(320, 393, 1), function (u, d, t) {
  var k = at(u, .2, d - .3);
  return paper() + MC.bed(320, 380, k, t) + G("", T("البطانة = السرير", 320, 220, 30, OLIVE, 800), at(u, .1, .3)) + iconBox(510, 610, 140, MC.egg(0, -6, 26) + T("الضيف", 0, 56, 16, INK, 800), at(u, .9, .3)) +
    arrow(430, 610, 300, 500, ORANGE, 4, at(u, 1.2, .5));
});
// 12 · this is phase two… and it's the one that can stretch — the strip, phase 2 breathing longer
shot(12, still(320, 393, 1), function (u, d, t) { var st = 2.5 + 2.5 * Math.sin(t * 2.2); return paper() + MC.strip(60, 360, 520, 70, { on: 1, st: at(u, .8, .4) * st }) + phaseLabels(at(u, .8, .4) * st, 9, 1) + G("", T("↔", MC.phaseX(60, 520, 28, 1)[0] + 90, 300, 54, ORANGE, 800), at(u, 1.2, .3)); });
// 13 · so when does the egg come out? — the winner sac, big, bulging
shot(13, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1.05 + .05 * Math.sin(t * 3) }) + G("", T("؟", 520, 300, 110, ORANGE, 800), at(u, .2, .3)); });
// 14 · THE BIO LINE (the user's rule): the explanation blurs, a phone slides up, a hand taps the link in the bio for real,
//      then the phone and hand leave and the blur lifts; 15 «نرجع للبويضة…» carries on from the same frame, sharp
shot(14, still(OW[0], OW[1], OW[2]), function (u, d, t) {
  var b = Math.min(at(u, 0, .45), 1 - at(u, d - .75, .55)), id = "bb" + (++CLIPN);
  var s = '<filter id="' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="' + f(9 * b) + '"/></filter>';
  s += '<g filter="url(#' + id + ')" opacity="' + f(1 - .35 * b) + '">' + paper() + ov({ grow: 1, win: 1.05 + .05 * Math.sin(t * 3) }) + T("؟", 520, 300, 110, ORANGE, 800) + '</g>';
  // drawn in the camera's frame: undo the zoom so the phone sits in panel units
  var inv = 'translate(' + f(OW[0]) + ' ' + f(OW[1]) + ') scale(' + f(1 / OW[2]) + ') translate(-320 -393)';
  var py = 400 + 720 * (1 - at(u, .15, .5)) + 760 * at(u, d - 1.25, .5);
  var tap = u - 1.25, press = tap > 0 && tap < .5 ? Math.sin(tap / .5 * Math.PI) : 0, rip = tap > .1 && tap < .9 ? (tap - .1) / .8 : 0;
  var hin = at(u, .55, .55) * (1 - at(u, d - 1.35, .45)), hx = 60 * (1 - hin), hy = 260 * (1 - hin);
  var inner = MC.phone(320, py, 1.4, { press: tap > .15 ? 1 : 0, ripple: rip, rx: 40 }) + (hin > 0 ? G('translate(' + f(hx) + ' ' + f(hy) + ')', MC.tapHand(380, py + 88 + 4 * press, 2.3, press)) : "");
  inner += chip("اللينك في البايو ↑", 320, 70, "#e9b949", at(u, .4, .3) * (1 - at(u, d - .6, .3))).replace(/fill="#fbf8f1">/, 'fill="' + INK + '">');
  return s + G(inv, inner);
});
// 15 · back to the egg…
shot(15, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1.05 + .05 * Math.sin(t * 3) }) + T("؟", 520, 300, 110, ORANGE, 800); }, { tr: "fade" });
// 16 · when estrogen peaks, the brain sends a surge… the sac bursts and the egg comes out
shot(16, fly([320, 393, 1], [250, 330, 1.5], 1.8), function (u, d, t) { return paper() + MC.graph(70, 220, 500, 320, { e: at(u, .1, 1.4) * .5 }) + T("الإستروجين", 200, 190, 20, ORANGE, 800) + tag("القمة", 254, 230, at(u, 1.3, .3), 18, ORANGE); });
shot([16, 2], fly([250, 330, 1.5], [320, 393, 1], 1.4), function (u, d, t) { return paper() + MC.graph(70, 220, 500, 320, { e: .5, lh: .45 * at(u, .1, .6) + .02 }) + T("الإستروجين", 200, 190, 20, ORANGE, 800) + tag("القمة", 254, 230, 1, 18, ORANGE) + G("", T("دفعة هرمون", 420, 230, 20, OLIVE, 800), at(u, .4, .3)); });
shot([16, 4], still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: at(u, .1, 1.2) }) + G("", T("!", 600, 230, 120, ORANGE, 800), at(u, .2, .2)); });
shot([16, 5], fly(OW, OV, 1.8), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1 }) + label(520, 300, 560, 470, "البويضة", ORANGE, at(u, .3, .5), 16); });
// 17 · that's ovulation, phase three — the egg is caught by the tube
shot(17, fly(U, UT, 1.8), function (u, d, t) { return paper() + ut({ lin: 1, rov: { burst: true, cl: .4 }, egg: .15 + .5 * at(u, .2, d + 2) }); }, { tr: "fade" });
shot([17, 1], still(UT[0], UT[1], UT[2]), function (u, d, t) { return paper() + ut({ lin: 1, rov: { burst: true, cl: .5 }, egg: .4 + .25 * at(u, 0, d + 1) }) + tag("التبويض", 470, 250, at(u, .1, .3), 22, ORANGE); });
// 18 · the egg lives one day, but sperm can wait for it up to 5 days
shot(18, still(320, 393, 1), function (u, d, t) { return paper() + MC.egg(180, 330, 60) + iconBox(180, 560, 150, T("24", 0, 6, 54, ORANGE, 800) + T("ساعة", 0, 46, 18, INK, 800), at(u, .6, .3)); });
shot([18, 2], still(320, 393, 1), function (u, d, t) {
  var s = paper() + MC.egg(180, 330, 60) + iconBox(180, 560, 150, T("24", 0, 6, 54, ORANGE, 800) + T("ساعة", 0, 46, 18, INK, 800), 1);
  for (var i = 0; i < 3; i++) s += MC.sperm(470 + 30 * Math.sin(t * .8 + i * 2), 260 + i * 70, 1.3, 180 + 10 * Math.sin(t + i), t + i);
  var k = at(u, .4, d * .8); s += iconBox(470, 560, 150, '', at(u, .3, .3));
  if (u > .3) for (var c = 0; c < 5; c++) s += '<rect x="' + f(470 - 62 + c * 25) + '" y="530" width="20" height="26" rx="3" fill="' + (k * 5 > c ? BLUE : "#e3d9c4") + '" stroke="' + INK + '" stroke-width="1.4"/>';
  return s + G("", T("5 أيام", 470, 606, 22, BLUE, 800), at(u, .4, .3));
});
// 19 · the empty sac? it turns into a gland that makes progesterone
shot(19, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1, cl: at(u, .2, d + 1) }); }, { tr: "fade" });
shot([19, 1], still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1, cl: .6 + .4 * at(u, 0, d) }) + label(400, 400, 520, 560, "غدة صفرا", "#a9821f", at(u, .2, .5), 16); });
shot([19, 3], fly(OW, OV, 1.8), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1, cl: 1, dots: { k: at(u, 0, .5), col: BLUE } }) + label(470, 300, 540, 170, "البروجستيرون", BLUE, at(u, .5, .5), 16); });
// 20 · progesterone holds the lining, and raises your temperature 0.2–0.5 °C
shot(20, still(U[0], U[1], U[2]), function (u, d, t) { return paper() + ut({ lin: 1, blue: at(u, .3, 1), rov: { burst: true, cl: 1 }, dots: { k: 1, col: BLUE } }); });
shot([20, 2], still(U[0], U[1], U[2]), function (u, d, t) { return paper() + ut({ lin: 1, blue: 1, rov: { burst: true, cl: 1 }, dots: { k: 1, col: BLUE } }) + iconBox(520, 210, 170, MC.thermo(-40, 34, .5 + .2 * at(u, .3, 1), .75) + T("+¼–½", 28, -6, 24, ORANGE, 800) + T("درجة", 28, 22, 16, INK, 800), at(u, .1, .3)); });
// 21 · phase four… no pregnancy: the gland dies after about two weeks, and the lining comes down
shot(21, still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1, cl: 1 }) + chip("الغدة", 410, 250, BLUE, at(u, .2, .3)); });
shot([21, 1], still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1, cl: 1, dead: at(u, .3, d + 1.6) }) + chip("مفيش حمل", 410, 250, INK, at(u, .1, .3)); });
shot([21, 3], still(OW[0], OW[1], OW[2]), function (u, d, t) { return paper() + ov({ grow: 1, win: 1, burst: 1, cl: 1, dead: 1 }) + chip("≈ أسبوعين", 410, 250, BLUE, at(u, .1, .3)); });
shot([21, 4], still(UC[0], UC[1], UC[2]), function (u, d, t) { return paper() + ut({ lin: 1 - .6 * at(u, .3, d), shed: at(u, .2, .4), rov: { burst: true, cl: 1, dead: true } }); });
// 22 · so the last phase is about the same length every time — locked
shot(22, fly([320, 393, 1], [470, 480, 1.45], 2.2), function (u, d, t) {
  var r = MC.phaseX(60, 520, 28, 3); return paper() + bigStrip({ on: 3 }) + phaseLabels(0, 9, 3) + measure(r[0], 520, r[1], 520, at(u, .3, .7), "") + G("", T("12–14 يوم تقريبًا", (r[0] + r[1]) / 2, 680, 24, BLUE, 800), at(u, .8, .3)) +
    G('translate(' + f((r[0] + r[1]) / 2) + ' 600)', '<rect x="-22" y="-6" width="44" height="36" rx="5" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/><path d="M-13 -6 V-18 A13 13 0 0 1 13 -18 V-6" fill="none" stroke="' + INK + '" stroke-width="4"/>', at(u, 1, .3));
});
// 23 · but phase two stretches: stress, travel, little sleep… the egg is late, and the period with it
shot(23, still(320, 393, 1), function (u, d, t) { var st = 7 * at(u, .3, d); return paper() + MC.strip(60, 360, 520, 70, { on: 1, st: st }) + phaseLabels(st, 9, 1) + G("", T("بتمطّ", 230, 560, 30, ORANGE, 800), at(u, .5, .3)) + arrow(140, 600, 330, 600, ORANGE, 4, at(u, .6, .5)); });
shot([23, 2], still(320, 393, 1), function (u, d, t) {
  var s = paper() + MC.strip(60, 360, 520, 70, { on: 1, st: 7 }) + phaseLabels(7, 9, 1);
  s += face(140, 610, 130, { brows: "worried", mouth: "frown", look: [0, .2] }, at(u, 0, .3)) + iconBox(320, 610, 130, MC.suitcase(0, 4, 1.1), at(u, .35, .3)) + iconBox(500, 610, 130, MC.moonZ(-10, 10, 1, t), at(u, .7, .3));
  return s;
});
shot([23, 3], still(320, 393, 1), function (u, d, t) {
  var s = paper() + MC.strip(60, 360, 520, 70, { on: -1, st: 7 }), r = MC.phaseX(60, 520, 35, 2, 7);
  s += G("", MC.egg(r[0], 250, 22), at(u, 0, .3)) + chip("اتأخرت", r[0], 180, ORANGE, at(u, .4, .3)) + arrow(r[0] - 160, 520, r[0] + 120, 520, ORANGE, 4, at(u, .8, .6));
  return s + G("", T("والدورة معاها", 320, 600, 26, MC.C.PH[0], 800), at(u, 1.4, .3));
});
// 24 · if the delay grows: a pregnancy test, or a doctor
shot(24, still(320, 393, 1), function (u, d, t) { return paper() + MC.testStick(190, 400, 1.3, 0) + G("", T("؟", 330, 360, 90, BLUE, 800), at(u, .9, .3)) + G("", T("اختبار حمل", 190, 640, 24, BLUE, 800), at(u, .4, .3)); });
shot([24, 2], still(320, 393, 1), function (u, d, t) {
  return paper() + MC.testStick(150, 400, 1.1, 0) + PERSON.front({ x: 440, y: 790, s: 1.25, outfit: DOC, breath: .5 + .5 * Math.sin(t * 1.7), face: { eyes: blink(t), mouth: "smile", look: [-.4, 0] }, arms: [{ rel: [-20, 120], hand: "relaxed" }, { rel: [24, 120], hand: "relaxed" }] }).svg;
});
// 25 · many women think a normal cycle is exactly 28 days. No.
shot(25, fly([320, 393, 1], [200, 520, 1.5], 2.0), function (u, d, t) { return paper() + MC.calendar(70, 150, 500, { mark: { 1: "fill", 2: "fill", 3: "fill", 29: at(u, .5, .1) > 0 ? "ring" : null } }) + bigNum("28", "يوم", 320, 660, at(u, .8, .4), ORANGE, 70); });
shot([25, 3], fly([200, 520, 1.5], [320, 393, 1], 1.4), function (u, d, t) { return paper() + MC.calendar(70, 150, 500, { mark: { 1: "fill", 2: "fill", 3: "fill", 29: "ring" } }) + bigNum("28", "يوم", 320, 660, 1, ORANGE, 70) + cross(320, 620, 1.3, at(u, 0, .4)); });
// 26 · a study of 600,000 cycles: only 13% were 28 days; normal is 24 to 38
function hist(k, hl, range) {
  var s = line2(60, 600, 600, 600), xs = function (dd) { return 70 + (dd - 20) / 26 * 520; };
  if (range) s += '<rect x="' + f(xs(23.5)) + '" y="200" width="' + f(xs(38.5) - xs(23.5)) + '" height="400" fill="' + OLIVE + '" opacity="' + f((.15 + .06 * Math.sin(window.__t * 2.6)) * range) + '"/>';
  for (var dd = 21; dd <= 45; dd++) { var v = Math.exp(-Math.pow((dd - 29) / 3.4, 2)) * (dd < 29 ? 1 : 1) + .04, h = 340 * v * ease(clamp(k * 1.4 - (dd - 21) / 40));
    s += '<rect x="' + f(xs(dd) - 8) + '" y="' + f(600 - h) + '" width="16" height="' + f(h) + '" fill="' + (dd === 28 && hl ? ORANGE : "#cbbfa6") + '"' + (dd === 28 && hl ? ' opacity="' + f(.75 + .25 * Math.sin(window.__t * 3.4)) + '"' : '') + ' stroke="' + INK + '" stroke-width="1.2"/>'; }
  for (var q = 21; q <= 45; q += 4) s += T(String(q), xs(q), 628, 15, INK, 700);
  return s;
}
function tracer(t, x, y, w, h) { var dd = 1 + ((t * 4) % 27), E = .12 + .78 * Math.exp(-Math.pow((dd - 13) / 3.2, 2)) + .3 * Math.exp(-Math.pow((dd - 21) / 3.5, 2)); return '<circle cx="' + f(x + (dd - 1) / 27 * w) + '" cy="' + f(y + h - E * h) + '" r="7" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.6"/>'; }
function line2(x1, y1, x2, y2) { return '<path d="M' + x1 + ' ' + y1 + ' H' + x2 + '" stroke="' + INK + '" stroke-width="2.4"/>'; }
shot(26, still(320, 393, 1), function (u, d, t) { return paper() + hist(at(u, .2, 1.6), false) + numBox(count(600000, at(u, .3, 1.5)), 320, 150, at(u, 0, .3), 34) + T("دورة", 320, 210, 20, INK, 800); });
shot([26, 2], fly([320, 393, 1], [230, 420, 1.6], 1.8), function (u, d, t) { return paper() + hist(1, true) + label(70 + 8 / 26 * 520, 340, 170, 190, "13% بس", ORANGE, at(u, .1, .5), 20); });
shot([26, 4], fly([230, 420, 1.6], [320, 430, 1], 1.8), function (u, d, t) { return paper() + hist(1, true, at(u, .1, .6)) + label(70 + 8 / 26 * 520, 340, 170, 190, "13% بس", ORANGE, 1, 20) + measure(70 + 3.5 / 26 * 520, 680, 70 + 18.5 / 26 * 520, 680, at(u, .3, .8), "") + G("", T("الطبيعي: 24–38 يوم", 330, 730, 24, OLIVE, 800), at(u, .8, .3)); });
// 27 · bottom line: the lining comes down, the egg grows and leaves, the body waits… no pregnancy? again
shot(27, still(U[0], U[1], U[2]), function (u, d, t) { return paper() + ut({ lin: .3, shed: 1 }) + callout("1", UX, UY + 20, at(u, .1, .3), 18); });
shot([27, 2], fly(U, [470, 420, 1.5], 1.3), function (u, d, t) { return paper() + ut({ lin: .7, rov: { dom: 1 }, egg: at(u, .5, 1) * .5 }) + callout("1", UX, UY + 20, 1, 18) + callout("2", UX + 214 * US, UY - 30, at(u, 0, .3), 18) + callout("3", UX + 230 * US, UY - 120 * US, at(u, .6, .3), 18); });
shot([27, 3], fly([470, 420, 1.5], U, 1.8), function (u, d, t) { return paper() + ut({ lin: 1, blue: 1, rov: { burst: true, cl: 1 }, dots: { k: 1, col: BLUE } }) + callout("1", UX, UY + 20, 1, 18) + callout("2", UX + 214 * US, UY - 30, 1, 18) + callout("3", UX + 230 * US, UY - 120 * US, 1, 18) + callout("4", UX + 150 * US, UY + 70, at(u, 0, .3), 18); });
shot([27, 4], still(U[0], U[1], U[2]), function (u, d, t) {
  var a = t * 1.5, r = 90, cx = 520, cy = 640, s = paper() + ut({ lin: 1 - .5 * at(u, 0, d), shed: at(u, 0, .4) });
  return s + G("", '<path d="M' + f(cx + r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 1 1 ' + f(cx + r * Math.cos(1.2)) + ' ' + f(cy - r * Math.sin(1.2)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>', at(u, .2, .3)) +
    G("", T("نعيد", cx, cy + 10, 26, ORANGE, 800), at(u, .3, .3));
});
// 28 · the oddest: born with about a million eggs… only about 400 ever come out
function dots(k, hl) { var s = ""; for (var i = 0; i < 400; i++) { var x = 60 + (i % 20) * 27, y = 220 + Math.floor(i / 20) * 22; if (i / 400 > k) break; var wv = Math.max(0, Math.sin(window.__t * 2.5 - (i % 20) * .35 - Math.floor(i / 20) * .2)); s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(6.5 + 1.2 * wv) + '" fill="#e6c6b6" stroke="' + INK + '" stroke-width=".8"/>'; } return s; }
shot(28, fly([320, 393, 1], [320, 420, 1.3], 2.4), function (u, d, t) { return paper() + dots(at(u, .1, 1.6)) + numBox(count(1000000, at(u, .2, 1.4)), 320, 150, at(u, 0, .3), 34) + T("بويضة وإنتي بتتولدي", 320, 200, 22, INK, 800) + G("", T("كل نقطة = 2500 بويضة", 320, 700, 20, "#7d7466", 800), at(u, 1.4, .3)); });
shot([28, 2], fly([320, 420, 1.3], [320, 393, 1], 1.8), function (u, d, t) {
  var s = paper(), k = at(u, .2, 1.2); for (var i = 0; i < 400; i++) { var x = 60 + (i % 20) * 27, y = 220 + Math.floor(i / 20) * 22; s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="7" fill="#e6c6b6" stroke="' + INK + '" stroke-width=".8" opacity="' + f(1 - .75 * k) + '"/>'; }
  s += '<circle cx="' + f(60 + 7 * 27) + '" cy="' + f(220 + 9 * 22) + '" r="' + f(7 + 5 * k) + '" fill="#e6c6b6" stroke="' + ORANGE + '" stroke-width="3"/><path d="M' + f(60 + 7 * 27) + ' ' + f(220 + 9 * 22) + ' v' + f(-(7 + 5 * k)) + ' A' + f(7 + 5 * k) + ' ' + f(7 + 5 * k) + ' 0 0 1 ' + f(60 + 7 * 27 + (7 + 5 * k) * Math.sin(1)) + ' ' + f(220 + 9 * 22 - (7 + 5 * k) * Math.cos(1)) + ' Z" fill="' + ORANGE + '"/>' + label(60 + 7 * 27 + 10, 220 + 9 * 22, 420, 560, "400 = أقل من نقطة!", ORANGE, at(u, 1.2, .5), 17);
  return s + bigNum("400", "بس، طول العمر", 320, 160, at(u, .6, .4), ORANGE, 64) + T("كل نقطة = 2500 بويضة", 320, 700, 20, "#7d7466", 800);
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var marks = { 3: "fill", 4: "fill", 5: "fill", 6: "fill", 23: "ring" }, l0 = LN[0];
  for (var dd = 24; dd <= 30; dd++) if (t > l0.start + .5 + (dd - 24) * .25) marks[dd] = "x";
  if (li >= 1) for (var e = 18; e <= 22; e++) marks[e] = "hl";
  if (li >= 2) { for (var e2 = 18; e2 <= 22; e2++) delete marks[e2]; marks[9] = "hl"; }
  var s = MC.calendar(290, 90, 300, { mark: marks });
  var fc = li === 0 ? { brows: "worried", mouth: "frown", look: [.8, -.3] } : li === 1 ? { brows: "neutral", mouth: "neutral", look: [.8, 0] } : { brows: "raised", mouth: "o", eyes: 1.2, look: [.8, -.4] };
  s += PERSON.front({ x: 150, y: 610, s: 1.3, outfit: WOMAN, breath: .5 + .5 * Math.sin(t * 1.7), face: Object.assign({ eyes: blink(t) * (fc.eyes || 1) }, fc), head: { turn: .25, tilt: li === 1 ? -6 : 0 },
    arms: [{ rel: [-22, 120], hand: "relaxed" }, li === 2 ? { to: [292, 250], straight: true, hand: "point" } : { rel: [30, 118], hand: "relaxed" }] }).svg;
  if (li >= 2) { var p9 = MC.dayXY(290, 90, 300, 9), p23 = MC.dayXY(290, 90, 300, 23), k = ease((t - LN[2].start - .3) / 1.2);
    s += '<path d="M' + f(p23[0]) + ' ' + f(p23[1] - 22) + ' Q' + f((p9[0] + p23[0]) / 2 + 60) + ' ' + f(p9[1] - 70) + ' ' + f(p9[0] + 12) + ' ' + f(p9[1] - 18) + '" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - k) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none"/>';
    if (k > .9) s += tag("هنا!", p9[0], p9[1] + 70, ease((t - LN[2].start - 1.5) / .3), 20, OLIVE); }
  return s;
};
SCENE.bumper = function (u, t) { return MC.uterus(90, 92, .34, { lin: .8, shed: .6 }); };
SCENE.outro = function (svg, u, t) {
  var cx = 300, cy = 118, s = .5;
  return MC.uterus(cx, cy, s, { lin: .8, rov: { cl: 1 }, egg: .5 }) + callout("1", cx, cy + 10, ease(u / .3)) + callout("2", cx - 107, cy + 50, ease(u / .3 - .5)) + callout("3", cx + 112, cy - 80, ease(u / .3 - 1)) + callout("4", cx + 107, cy + 50, ease(u / .3 - 1.5));
};
