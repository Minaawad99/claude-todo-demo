// ── «الديجا فو» — shots. Drawings in draw.js (DV.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move: the frame holds dead still on one drawing for several lines, then flies (eased, ~1.8 s) in
// onto the part being talked about and later back out. The life is in the drawing: glow breathing, sparks, blinks, breath.
// a fly never runs past its own shot: when the line is shorter than 1.8 s the move finishes in the time it has,
// so the next shot (which starts at the fly's end) never jumps
fly = function (a, b, dur) { return function (u, d) { var D = Math.min(dur || 1.8, Math.max(.6, d - .05)), k = ease(u / D); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), a[2] * Math.pow(b[2] / a[2], k)]; }; };
var HX = 262, HY = 372, HS = 8.5;                          // the big head with the opened skull
function H(o) { return DV.head(HX, HY, HS, o); }
function bp(x, y) { return DV.bpt(HX, HY, HS, x, y); }
var FULL = [320, 393, 1], TMP = [bp(28, 30)[0], bp(28, 30)[1] + 15, 2.1], FRT = [bp(58, -36)[0], bp(58, -36)[1] + 40, 1.9];
function cs(i, j) { return startOf([i, j]); }
function since(t, i, j) { return t - cs(i, j || 0); }
var SURPRISE = { eyes: 1.25, brows: "raised", mouth: "o" }, PUZZLED = { eyes: 1, brows: "worried", mouth: "frown" };
function q(x, y, sz, k) { return G("", T("؟", x, y, sz || 120, ORANGE, 800), k); }
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .9) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '"/>' + T(txt, 0, sz * .4, sz, "#fbf8f1", 800)); }
// arms hang naturally by default (wrists at the top of the thighs, as in videos/person-demo: never a short reach that bends the elbow out)
function armsDown(x, hipY, s) { return [{ to: [x - 50 * s, hipY + 60 * s], hand: "relaxed", bend: 1 }, { to: [x + 50 * s, hipY + 60 * s], hand: "relaxed", bend: -1 }]; }
function standing(x, floorY, s, o) { var y = floorY - 208 * s; return PERSON.front(Object.assign({ x: x, y: y, s: s, legs: "stand", breath: .5 + .5 * Math.sin(window.__t * 1.7), arms: armsDown(x, y, s) }, o)); }
function blink(fc) { var b = Math.sin(window.__t * 2.3 + 1) > .985 ? .05 : 1; return Object.assign({}, fc, { eyes: (fc.eyes || 1) * b }); }

// ── the two lamps (HUD): «مألوف» lights from the feeling, «فين؟» from the memory ──
function lampState(t) {
  var a = 0, b = 0;
  if (t < LN[7].start) { a = clamp((t - cs(6, 2)) / .3); b = clamp((t - cs(6, 3)) / .3); }
  else if (t < LN[8].start) { a = 1; b = 0; }
  else if (t < LN[9].start) { a = 0; b = 0; }
  else if (t < LN[15].start) { a = clamp((t - LN[9].start) / .3); b = t > cs(14, 2) && t < cs(14, 3) + .6 ? (Math.sin(t * 18) > .3 ? .5 : 0) : 0; }
  else { a = .5; b = 0; }
  return [a, b];
}
function lampsHud(t) { var s = lampState(t); return G("translate(522 108) scale(.88) translate(-320 -96)", DV.lamps(320, 96, s[0], s[1])); }
hud(6, 16, function (u, t) { return lampsHud(t); });
hud(17, 23, function (u, t) { return G("translate(522 108) scale(.88) translate(-320 -96)", DV.lamps(320, 96, 1, 0)); });

// 4 · «ديجا فو» — the man in the room again, the French words, «شُفته قبل كده» and the loop
var ROOM_A = { man: "" };
function manInRoom(x, y, s, fc, ghost) {
  var p = DV.roomPt(x, y, s, 150, 70), m = standing(p[0], p[1], .3 * s / 1.25, { outfit: "casual", face: blink(fc || {}) }).svg;
  return (ghost ? G("translate(" + f(ghost) + " " + f(-ghost * .4) + ")", m, .28) : "") + m;
}
shot(4, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + DV.room(320, 440, 1.5, { man: manInRoom(320, 440, 1.5, SURPRISE) }) + G("", N("déjà vu", 320, 150, 76, INK), at(u, .2, .5));
});
shot([4, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + DV.room(320, 440, 1.5, { man: manInRoom(320, 440, 1.5, SURPRISE, 46 * at(u, 0, .8)) }) + N("déjà vu", 320, 150, 76, INK) +
    tag("شُفته قبل كده", 320, 222, at(u, .1, .3), 26, BLUE) + DV.loop(528, 360, 46, at(u, .3, 1.0), ORANGE, 7);
});
// 5 · a small rule first — the head, whole, then the skull opens
shot(5, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ cut: 0, face: { mouth: "smile" } }) + tag("قاعدة صغيرة", 500, 130, at(u, cs(5, 2) - LN[5].start, .3), 24, ORANGE); });
shot([5, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ cut: at(u, .1, .8), face: {} }) + tag("قاعدة صغيرة", 500, 130, 1, 24, ORANGE); });
// 6 · the brain knows a thing two ways: a feeling it is familiar, and a memory of where
shot(6, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({}); });
shot([6, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var p = bp(52, 40); return paper() + H({ glow: at(u, 0, .5) }) + label(p[0], p[1], 470, 560, "مألوف", OLIVE, at(u, .3, .5), 22); });
shot([6, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var p = bp(52, 40), h = bp(-10, 34); return paper() + H({ glow: 1, hippo: at(u, 0, .5) }) + label(p[0], p[1], 470, 560, "مألوف", OLIVE, 1, 22) + label(h[0], h[1], 120, 620, "الذكرى", BLUE, at(u, .3, .5), 22);
});
// 7 · like meeting someone in the street: the face is familiar, but who is he?
function street(u, t, k) {
  var fl = 730, me = standing(190, fl, .9, { outfit: "casual", face: blink(k > 1 ? PUZZLED : { brows: "raised", mouth: "smile" }), head: { turn: .45 } }),
    him = standing(460, fl, .9, { outfit: { base: "office", colors: { shirt: "#e9dcc4", tie: "#4a6f8a" } }, face: blink({ mouth: "smile", look: [-.6, 0] }), head: { turn: -.5 } });
  var s = '<path d="M-400 ' + fl + ' H1040" stroke="' + INK + '" stroke-width="2.4"/>' + R(-400, fl, 1440, 300, "#d8ccb1", 0) + '<rect x="-400" y="' + fl + '" width="1440" height="300" fill="url(#hatch)" opacity=".3"/>';
  for (var i = 0; i < 8; i++) s += '<path d="M' + (i * 110 - 60) + ' ' + (fl + 30) + ' h70" stroke="' + INK + '" stroke-width="2" opacity=".35"/>';
  // a street lamp and a shop front behind them
  s += R(20, 200, 10, fl - 200, "#6d6a64", 2) + '<path d="M25 200 q30 -30 70 -10" stroke="' + INK + '" stroke-width="5" fill="none"/>' + R(80, 186, 40, 20, "#e9c47a", 2, 4);
  s += R(300, 330, 300, 310, "#d9c9a8", 2.2) + R(320, 360, 120, 120, "#cfe0e6", 2) + R(470, 380, 90, 260, "#a9784d", 2) + R(290, 316, 320, 30, ORANGE, 2.2);
  return s + me.svg + him.svg;
}
shot(7, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + street(u, t, 0); });
shot([7, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var face = '<g transform="translate(0 -12) scale(1.6)">' + PERSON.head([0, 0], 1, 0, { face: { mouth: "smile" } }, PERSON.colors) + '</g>';
  return paper() + street(u, t, 1) + DV.bubble(180, 120, 170, 170, face + check(58, 44, .7, at(u, .5, .4), OLIVE), at(u, 0, .3), [200, 210], true);
});
shot([7, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var face = '<g transform="translate(0 -12) scale(1.6)">' + PERSON.head([0, 0], 1, 0, { face: { mouth: "smile" } }, PERSON.colors) + '</g>';
  return paper() + street(u, t, 2) + DV.bubble(180, 120, 170, 170, face + check(58, 44, .7, 1, OLIVE) + T("مين؟", 0, 68, 26, BLUE, 800), 1, [200, 210], true) + q(300, 110, 70, at(u, .2, .3));
});
// 8 · so how does déjà vu happen? — back to the head
shot(8, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ face: PUZZLED }) + q(520, 300, 130, at(u, .2, .3)); });
// 9 · the «familiar» feeling fires on its own, with no memory behind it
shot(9, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var p = bp(52, 40); return paper() + H({ glow: at(u, 0, .4), face: SURPRISE }) + label(p[0], p[1], 470, 560, "مألوف", OLIVE, at(u, .2, .4), 22); });
shot([9, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var p = bp(52, 40), h = bp(-10, 34); return paper() + H({ glow: 1, hippo: .5, face: SURPRISE }) + label(p[0], p[1], 470, 560, "مألوف", OLIVE, 1, 22) + label(h[0], h[1], 120, 620, "الذكرى", "#6d6a64", at(u, 0, .4), 22) + cross(120, 610, .9, at(u, .5, .5));
});
// 10 · it comes from a spot beside the hippocampus, inside the temporal lobe, above your ear
shot(10, fly(FULL, TMP, 1.8), function (u, d, t) { return paper() + H({ glow: 1, face: SURPRISE }); });
shot([10, 1], still(TMP[0], TMP[1], TMP[2]), function (u, d, t) {
  var h = bp(-8, 36), p = bp(52, 40); return paper() + H({ glow: 1, hippo: at(u, 0, .5) }) + label(h[0], h[1], h[0] + 20, h[1] + 85, "الحُصين", OLIVE, at(u, .2, .5), 14) + label(p[0], p[1], p[0] + 40, p[1] + 60, "المألوف", ORANGE, at(u, .5, .5), 12);
});
shot([10, 2], still(TMP[0], TMP[1], TMP[2]), function (u, d, t) {
  var h = bp(-8, 36), m = bp(0, 20); return paper() + H({ glow: 1, hippo: 1, temporal: at(u, 0, .6) }) + label(h[0], h[1], h[0] + 20, h[1] + 85, "الحُصين", OLIVE, 1, 14) + label(m[0], m[1], m[0] - 20, m[1] - 70, "الفص الصدغي", OLIVE, at(u, .3, .5), 13);
});
shot([10, 3], still(TMP[0], TMP[1], TMP[2]), function (u, d, t) {
  var e = [HX, HY + 20], m = bp(0, 20); return paper() + H({ glow: 1, hippo: 1, temporal: 1 }) + label(m[0], m[1], m[0] - 20, m[1] - 70, "الفص الصدغي", OLIVE, 1, 13) + arrow(e[0] + 40, e[1] + 46, e[0] + 8, e[1] + 14, ORANGE, 3, at(u, 0, .4)) + G("", T("ودنك", e[0] + 58, e[1] + 70, 15, ORANGE, 800), at(u, .2, .3));
});
// 11 · why does it fire wrongly?
shot(11, fly(TMP, FULL, 1.8), function (u, d, t) { return paper() + H({ glow: 1, temporal: .4, face: PUZZLED }) + q(520, 300, 130, at(u, 1.2, .3)); });
// 12 · the new place looks like an old place you forgot — in its layout only
var NEWR = { wall: "#d8cdb7", wall2: "#b9c4c2", floor: "#d9c49b", sofa: "#8e9468", sofaD: "#6f7550", rug: "#bd7a5c", shade: "#e9c47a" },
    OLDR = { wall: "#e7d3ae", wall2: "#d6b98f", floor: "#c9a77c", sofa: "#a5674f", sofaD: "#7f4c38", rug: "#6f8a7a", frame: "#8a6a52", shade: "#f0dca0", door: "#7c5434" };
function newRoom(x, y, s, man) { return DV.room(x, y, s, Object.assign({}, NEWR, { man: man ? manInRoom(x, y, s, man) : "" })); }
function oldRoom(x, y, s, faded) { return DV.room(x, y, s, Object.assign({}, OLDR, { faded: faded })); }
shot(12, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + newRoom(320, 430, 1.45, { brows: "raised" }); });
shot([12, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, .1, .5); return paper() + newRoom(320, 430, 1.45, SURPRISE) + DV.bubble(160, 150, 250, 210, G("translate(0 -20)", oldRoom(0, 0, .62, .9)), k, [240, 300], true);
});
shot([12, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + newRoom(320, 430, 1.45, SURPRISE) + DV.bubble(160, 150, 250, 210, G("translate(0 -20)", oldRoom(0, 0, .62, .9)), 1, [240, 300], true) + tag("نفس الترتيب", 470, 150, at(u, .1, .3), 22, ORANGE);
});
// 13 · like a living room at strangers': the sofa, the window and the door where they are at grandma's
var OX = 250, OY = 200, NX = 250, NY = 505, RS = .86;
function pair(kk, fadeOld) {
  var s = oldRoom(OX, OY, RS, fadeOld || 0) + newRoom(NX, NY, RS, null) + T("عند جدتك", 115, 60, 22, BLUE, 800) + T("ناس غريبة", 520, 760, 22, INK, 800);
  var spots = [[75, 40, 30], [0, 145, 85], [168, 0, 50]];   // sofa, window, door (room units)
  spots.forEach(function (p, i) {
    var k = kk[i] || 0; if (k <= 0) return; var a = DV.roomPt(OX, OY, RS, p[0], p[1], p[2]), b = DV.roomPt(NX, NY, RS, p[0], p[1], p[2]);
    var e = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], off = -(window.__t * 30) % 16;   // the dashes run from grandma's room down to the new one
    s += '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' L' + f(e[0]) + ' ' + f(e[1]) + '" stroke="' + ORANGE + '" stroke-width="3.5" stroke-dasharray="9 7" stroke-dashoffset="' + f(off) + '"/>' + '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="' + f(7 * k) + '" fill="' + ORANGE + '"/><circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(7 * k) + '" fill="' + ORANGE + '"/>';
  });
  return s;
}
shot(13, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + G("", oldRoom(OX, OY, RS, 0), at(u, 0, .5)) + newRoom(NX, NY, RS, null) + G("", T("ناس غريبة", 520, 760, 22, INK, 800), at(u, .3, .3)); });
var PAIRZ = [250, 360, 1.3];
shot([13, 2], fly(FULL, PAIRZ, 1.8), function (u, d, t) { var w = d / 3; return paper() + pair([at(u, 0, .5), at(u, w, .5), at(u, 2 * w, .5)]); });
shot([13, 4], still(PAIRZ[0], PAIRZ[1], PAIRZ[2]), function (u, d, t) { return paper() + pair([1, 1, 1]) + G("", '<rect x="40" y="30" width="150" height="44" rx="8" fill="none" stroke="' + BLUE + '" stroke-width="3"/>', at(u, 0, .3)); });
// 14 · the brain catches the layout and says «familiar», but cannot find the memory itself
shot(14, fly(PAIRZ, FULL, 1.8), function (u, d, t) { var g = .6 + .4 * Math.sin(t * 5); return paper() + pair([g, g, g]); });
shot([14, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, 0, 1.2); return paper() + pair([1 - k, 1 - k, 1 - k], 1) + G("", oldRoom(OX, OY, RS, 0), 1 - k) + G("", T("؟", OX, OY + 10, 150, BLUE, 800), at(u, 1, .4));
});
// 15 · but there is another cause, much stranger… — back in the head, dark, one faint spark waiting
shot(15, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ dim: at(u, 0, .8), face: { brows: "raised" } }) + DV.spark(bp(48, 36)[0], bp(48, 36)[1], .35 * at(u, .8, .5), 1); });
// 16 · the bio line: the scene keeps living behind the yellow pill
shot(16, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ dim: 1, face: { brows: "raised" } }) + DV.spark(bp(48, 36)[0], bp(48, 36)[1], .35, 1); });
hud(16, 17, function (u, t) {
  var k = pop(at(u, .2, .4)); if (k <= 0) return "";
  return G("translate(320 96) scale(" + f(k * 1.6) + ")", '<rect x="-92" y="-20" width="184" height="40" rx="20" fill="#e9c22a" stroke="' + INK + '" stroke-width="1.6"/>' + T("اللينك في البايو ↑", 0, 6, 17, "#1a1a1a", 900));
});
// 17 · back to your brain — fly into the temporal lobe
shot(17, fly(FULL, TMP, 1.8), function (u, d, t) { return paper() + H({ dim: 1 - at(u, 0, 1), face: { brows: "raised" } }) + DV.spark(bp(48, 36)[0], bp(48, 36)[1], .35, 1); });
// 18 · sometimes it is a small spark in that same spot, for no reason at all
shot(18, still(TMP[0], TMP[1], TMP[2]), function (u, d, t) { return paper() + H({ hippo: .6, temporal: .3 }) + DV.spark(bp(48, 36)[0], bp(48, 36)[1], at(u, .3, .3), 1.6); });
shot([18, 2], still(TMP[0], TMP[1], TMP[2]), function (u, d, t) { var p = bp(48, 36); return paper() + H({ hippo: .6, temporal: .3, glow: at(u, 0, .5) }) + DV.spark(p[0], p[1], 1, 1.6) + label(p[0], p[1], p[0] + 40, p[1] + 70, "شرارة", ORANGE, at(u, .2, .4), 13); });
shot([18, 3], still(TMP[0], TMP[1], TMP[2]), function (u, d, t) { var p = bp(48, 36); return paper() + H({ hippo: .6, temporal: .3, glow: 1 }) + DV.spark(p[0], p[1], 1, 1.6) + chip("من غير سبب", p[0] - 40, p[1] - 80, INK, at(u, .1, .3), 13); });
// 19 · the proof: doctors put a gentle current there, and patients said: I lived this before
function probe(k, on) {
  var p = bp(46, 34), top = [p[0] + 120, 250], box = [565, 300];
  var s = draw("M" + f(top[0]) + " " + f(top[1]) + " L" + f(p[0]) + " " + f(p[1]), k, "#6d6a64", 4) + draw("M" + f(top[0]) + " " + f(top[1]) + " Q" + f(top[0] + 40) + " 230 " + box[0] + " " + box[1], k, INK, 2.4);
  s += G("", R(box[0] - 50, box[1] - 36, 100, 72, "#e9e1cf", 2.4, 8) + '<circle cx="' + (box[0] - 18) + '" cy="' + box[1] + '" r="16" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/><path d="M' + (box[0] - 18) + ' ' + box[1] + ' l9 -9" stroke="' + ORANGE + '" stroke-width="3"/>' + R(box[0] + 8, box[1] - 14, 28, 28, on ? "#e9b949" : "#c9c1ae", 2, 4) + N("mA", box[0] + 22, box[1] + 30, 12, INK), k);
  return s + (on ? DV.spark(p[0], p[1], 1, 1.3) : "");
}
shot(19, fly(TMP, FULL, 1.8), function (u, d, t) { return paper() + H({ temporal: .3 }) + probe(at(u, .8, 1), false); });
shot([19, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ temporal: .3, glow: at(u, .2, .4) }) + probe(1, true) + chip("كهربا خفيفة", 540, 380, ORANGE, at(u, .1, .3), 16); });
shot([19, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + H({ temporal: .3, glow: 1, face: SURPRISE }) + probe(1, true) + DV.bubble(440, 590, 310, 96, T("عشت ده قبل كده!", 0, 10, 28, INK, 800), at(u, 0, .3), [HX + 220, HY + 80]);
});
// 20 · so why does it feel so strange?
shot(20, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ glow: 1, face: PUZZLED }) + q(530, 300, 130, at(u, .2, .3)); });
// 21 · because the front of your brain checks it and says: no, you were never here
shot(21, fly(FULL, FRT, 1.8), function (u, d, t) { var p = bp(64, -30); return paper() + H({ glow: 1, frontal: at(u, .6, .8) }) + label(p[0], p[1], p[0] + 70, p[1] - 30, "مقدمة المخ", BLUE, at(u, 1.2, .5), 14); });
shot([21, 2], still(FRT[0], FRT[1], FRT[2]), function (u, d, t) {
  var p = bp(64, -30); return paper() + H({ glow: 1, frontal: 1 }) + label(p[0], p[1], p[0] + 70, p[1] - 30, "مقدمة المخ", BLUE, 1, 14) + chip("لأ", p[0] - 10, p[1] - 10, ORANGE, at(u, 0, .3), 22) + chip("أول مرة هنا", p[0] - 20, p[1] + 36, BLUE, at(u, .5, .3), 12);
});
// 22 · the clash between the feeling and the check is what startles you
function clash(k, t) {
  var a = bp(48, 30), b = bp(60, -30), m = [(a[0] + b[0]) / 2 + 60, (a[1] + b[1]) / 2], j = 3 * Math.sin(t * 30);
  return arrow(a[0] + 20, a[1], m[0] - 6, m[1] + 14, OLIVE, 5, k) + arrow(b[0] + 20, b[1], m[0] - 6, m[1] - 14, BLUE, 5, k) +
    G("translate(" + f(m[0] + 10 + j) + " " + f(m[1]) + ")", '<path d="M-6 -22 L8 -4 L-2 0 L10 22 L-10 2 L0 -2 Z" fill="#e9b949" stroke="' + INK + '" stroke-width="2"/>', at(k, .8, .2));
}
shot(22, fly(FRT, FULL, 1.8), function (u, d, t) { return paper() + H({ glow: 1, frontal: 1, temporal: .5 }) + clash(at(u, 1.2, .6), t); });
shot([22, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var a = bp(48, 30), b = bp(60, -30); return paper() + H({ glow: 1, frontal: 1, temporal: .5 }) + clash(1, t) + chip("مألوف ✓", 500, 520, OLIVE, at(u, 0, .3), 18) + chip("جديد ✗", 500, 280, BLUE, at(u, .3, .3), 18);
});
shot([22, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({ glow: 1, frontal: 1, temporal: .5, face: SURPRISE }) + clash(1, t) + chip("مألوف ✓", 500, 520, OLIVE, 1, 18) + chip("جديد ✗", 500, 280, BLUE, 1, 18); });
// 23 · so déjà vu comes more with tiredness and stress, and less as you get older
function tired(x, fl, s) {   // the hand on the forehead, elbow out to the side: the pose from videos/person-demo (key 6.4)
  var y = fl - 208 * s, o = { outfit: "casual", face: blink({ eyes: .45, tired: true, mouth: "frown", brows: "worried" }), head: { tilt: 8, turn: .2 } };
  var hc = standing(x, fl, s, o).joints.head;
  return standing(x, fl, s, Object.assign(o, { arms: [armsDown(x, y, s)[0], { to: [hc[0] + 23 * s, hc[1] - 13 * s], bend: 1, hand: "flat", front: true, rot: -168, palm: true }] })).svg;
}
function ageChart(x, y, w, h, k) {
  var s = '<path d="M' + x + ' ' + y + ' V' + (y - h) + ' M' + x + ' ' + y + ' H' + (x + w) + '" stroke="' + INK + '" stroke-width="2.4"/>', ages = [10, 20, 30, 40, 50, 60, 70];
  ages.forEach(function (a, i) { var xx = x + w * i / (ages.length - 1); s += '<path d="M' + f(xx) + ' ' + y + ' v6" stroke="' + INK + '" stroke-width="2"/>' + N(String(a), xx, y + 26, 15, INK); });
  s += T("السن", x + w / 2, y + 54, 16, "#6d6a64", 700) + T("كام مرة؟", x - 6, y - h - 12, 15, "#6d6a64", 700, "start");
  var pts = []; for (var i = 0; i <= 40; i++) { var a = 10 + 60 * i / 40, v = a < 20 ? .55 + .45 * (a - 10) / 10 : Math.exp(-(a - 20) / 22); pts.push([x + w * (a - 10) / 60, y - h * .9 * v]); }
  return s + draw("M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L"), k, ORANGE, 4.5);
}
shot(23, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + R(-400, 720, 1440, 2, INK, 0) + tired(210, 720, 1.05) + tag("ديجا فو", 470, 150, at(u, .3, .3), 24, ORANGE);
});
shot([23, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + R(-400, 720, 1440, 2, INK, 0) + tired(210, 720, 1.05) + tag("ديجا فو", 470, 150, 1, 24, ORANGE) + chip("تعب", 450, 250, ORANGE, at(u, .1, .3), 22) + arrow(530, 270, 530, 220, ORANGE, 5, at(u, .2, .3)) + chip("ضغط", 450, 330, ORANGE, at(u, .5, .3), 22) + arrow(530, 350, 530, 300, ORANGE, 5, at(u, .6, .3));
});
shot([23, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + tag("ديجا فو", 320, 170, 1, 24, ORANGE) + ageChart(90, 560, 470, 300, at(u, 0, d)) + chip("بيقل", 440, 330, BLUE, at(u, d * .6, .3), 20) + arrow(515, 305, 515, 355, BLUE, 5, at(u, d * .6 + .1, .3)); });
// 24 · many think one eye delivers the picture later than the other. No.
function eyesToBrain(k, delay, t) {
  var s = DV.eye(140, 260, 46) + DV.eye(140, 520, 46) + DV.brainIcon(470, 390, 1.05, { glow: .3 });
  s += arrow(200, 270, 380, 360, BLUE, 5, k);
  var k2 = delay ? clamp(k - .5) * 2 : k; s += arrow(200, 510, 380, 420, ORANGE, 5, k2);
  if (delay) s += G("translate(290 520)", '<circle r="26" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><path d="M0 0 V-16 M0 0 L' + f(12 * Math.cos(t * 3)) + ' ' + f(12 * Math.sin(t * 3)) + '" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' + T("متأخر", 0, 52, 18, ORANGE, 800), clamp(k * 2));
  return s;
}
shot(24, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + eyesToBrain(at(u, .2, 1.2), false, t); });
shot([24, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + eyesToBrain(at(u, 0, 1.6), true, t); });
shot([24, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + eyesToBrain(1, true, t) + cross(290, 400, 2.4, at(u, 0, .5)); });
// 25 · blind people get déjà vu too
shot(25, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var fl = 720, s = .95, m = standing(250, fl, s, { outfit: { base: "office", colors: { shirt: "#cfd6dc", tie: "#5e653a" } }, face: { eyes: .05, mouth: "smile" }, head: { turn: .2 }, arms: [armsDown(250, fl - 208 * s, s)[0], { to: [250 + 72 * s, fl - 208 * s + 40 * s], bend: -1, hand: "fist" }] });
  return paper() + R(-400, fl, 1440, 2, INK, 0) + m.svg + DV.cane([250 + 76 * s, fl - 208 * s + 46 * s], fl) + DV.glasses(m.joints.head, s * 1.0) +
    DV.bubble(470, 220, 190, 150, DV.loop(0, -6, 38, at(u, .3, 1), ORANGE, 7) + T("ديجا فو", 0, 60, 18, INK, 800), at(u, .1, .3), [380, 330], true);
});
// 26 · bottom line: the brain said «familiar», didn't say «from where», then checked itself
shot(26, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + H({}); });
shot([26, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var p = bp(52, 40); return paper() + H({ glow: at(u, 0, .4) }) + callout("1", p[0] + 30, p[1] + 40, at(u, .2, .3), 20); });
shot([26, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var p = bp(52, 40), h = bp(-10, 34); return paper() + H({ glow: 1, hippo: at(u, 0, .4) }) + callout("1", p[0] + 30, p[1] + 40, 1, 20) + callout("2", h[0] - 30, h[1] + 50, at(u, .2, .3), 20) + cross(h[0] - 30, h[1] + 50, .6, at(u, .5, .4));
});
shot([26, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var p = bp(52, 40), h = bp(-10, 34), fr = bp(66, -30); return paper() + H({ glow: 1, hippo: 1, frontal: at(u, 0, .5) }) + callout("1", p[0] + 30, p[1] + 40, 1, 20) + callout("2", h[0] - 30, h[1] + 50, 1, 20) + cross(h[0] - 30, h[1] + 50, .6, 1) + callout("3", fr[0] + 20, fr[1] - 40, at(u, .2, .3), 20);
});
// 27 · the oddest: the reverse also happens — write «باب» about 30 times and it turns into a strange word
function notebook(n, wob, t) {
  var s = R(70, 110, 500, 560, "#fbf8f1", 2.4, 6); for (var i = 0; i < 12; i++) s += '<path d="M90 ' + (160 + i * 42) + ' H550" stroke="#9fb5c4" stroke-width="1.2"/>';
  s += '<path d="M130 110 V670" stroke="#d98a7a" stroke-width="1.6"/>';
  for (var j = 0; j < n; j++) { var r = Math.floor(j / 5), c = j % 5, w = wob * Math.sin(t * 3 + j); s += G("translate(" + f(500 - c * 84 + w * 4) + " " + f(152 + r * 42) + ") rotate(" + f(w * 8) + ")", T("باب", 0, 0, 26, j < 25 ? "#3a3a52" : "#3a3a52", 700), 1 - .35 * wob * (j % 3 === 0 ? 1 : 0)); }
  return s;
}
shot(27, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + notebook(0, 0, t) + G("", T("العكس", 320, 80, 30, ORANGE, 800), at(u, .2, .3)); });
shot([27, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + notebook(Math.min(30, Math.floor(at(u, 0, d + LN[27].end - LN[27].start) * 34)), 0, t); });
shot([27, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var n = Math.min(30, 10 + Math.floor(at(u, 0, d) * 21)); return paper() + notebook(n, 0, t) + numBox(String(n), 540, 80, at(u, 0, .3), 26); });
shot([27, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + notebook(30, at(u, 0, 1), t) + numBox("30", 540, 80, 1, 26) + G("", R(200, 300, 240, 160, PAPER, 2.4, 10) + T("باب", 320 + 4 * Math.sin(t * 2), 410, 90, INK, 800) + q(450, 330, 60, 1), at(u, .4, .4)); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: you walk into a place for the first time. line 1: suddenly you lived this exact moment (the replay, the loop).
  // line 2: and you know you were never here (his puzzled face, the «first time» tag)
  var g = li >= 1 ? 40 * clamp((t - LN[1].start) / .8) : 0, fc = li === 0 ? { mouth: "smile" } : li === 1 ? SURPRISE : PUZZLED;
  var s = DV.room(304, 300, 1.25, { man: manInRoom(304, 300, 1.25, fc, li === 1 ? g : 0) });
  if (li === 0) s += arrow(560, 250, 470, 280, ORANGE, 4, clamp((t - LN[0].start - .6) / .5));
  if (li >= 1) s += DV.loop(520, 120, 44, clamp((t - LN[1].start) / 1), ORANGE, 7);
  if (li >= 2) s += tag("أول مرة", 110, 110, ease((t - LN[2].start) / .3), 26, BLUE);
  return s;
};
SCENE.bumper = function (u, t) { return DV.brainIcon(92, 118, .58, { glow: .6 + .4 * Math.sin(t * 3) }) + G("", DV.loop(92, 112, 60, 1, ORANGE, 5), .9); };
SCENE.outro = function (svg, u, t) {
  var x = 200, y = 160, s = 4.6, b = function (bx, by) { return DV.bpt(x, y, s, bx, by); }, p = b(52, 40), h = b(-10, 34), fr = b(66, -30);
  return DV.head(x, y, s, { glow: 1, hippo: 1, frontal: .8, clip: 62 }) + DV.lamps(480, 110, 1, 0) +
    callout("1", p[0] + 18, p[1] + 26, ease(u / .3)) + callout("2", h[0] - 20, h[1] + 30, ease(u / .3 - .5)) + callout("3", fr[0] + 14, fr[1] - 26, ease(u / .3 - 1)) + callout("4", x + 30, y + 40, ease(u / .3 - 1.5));
};
