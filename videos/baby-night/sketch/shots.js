// ── «عياط البيبي بالليل» — shots. Drawings in draw.js (BN.*), people from the shared person kit (PERSON.*).
// Camera: the «طب إزاي؟» move: the frame holds dead still on one drawing, then flies (eased ~1.8 s) onto the part being
// talked about. The life is inside the drawing: the baby breathes and kicks, the mother blinks, the stars twinkle,
// the stopwatch runs, the sound traces play.
var Z = BN;
var W = [320, 393, 1], MOM = [442, 456, 1.75], BAS = [150, 470, 2.05], CRK = [300, 470, 1.35];
var CRY = { arms: "wave", kick: 1, face: { eyes: .1, mouth: "cry", brows: "worried" } },
    STIR = { kick: .55, face: { eyes: 0, mouth: "o" } }, SLEEP = { face: { eyes: 0 } };
var SHOCK = { eyes: 1.25, brows: "raised", mouth: "o", look: [-.8, .2] }, WORRY = { eyes: 1.1, brows: "worried", mouth: "frown", look: [-.9, .3] },
    LISTEN = { eyes: 1, brows: "neutral", mouth: "neutral", look: [-.9, .1] }, THINK = { eyes: 1, brows: "neutral", look: [.2, -.9] },
    CALM = { eyes: .75, brows: "neutral", mouth: "smile", look: [-.6, .2] }, UP = { eyes: 1.15, brows: "raised", mouth: "open", look: [-.9, .3] };
function Lt(i) { return LN[i].start; }
function room(o) { return paper() + Z.bedroom(o); }
function bubble(x, y, txt, k, col) {   // a speech bubble from the baby
  k = pop(k); if (k <= 0) return ""; var w = txt.length * 13 + 44, wb = 1 + .06 * Math.sin(window.__t * 9);
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k * wb) + ')', '<path d="M' + f(-w / 2) + ' -44 H' + f(w / 2) + ' Q' + f(w / 2 + 8) + ' -44 ' + f(w / 2 + 8) + ' -36 V-8 Q' + f(w / 2 + 8) + ' 0 ' + f(w / 2) + ' 0 H10 L0 12 L-10 0 H' + f(-w / 2) + ' Q' + f(-w / 2 - 8) + ' 0 ' + f(-w / 2 - 8) + ' -8 V-36 Q' + f(-w / 2 - 8) + ' -44 ' + f(-w / 2) + ' -44 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + T(txt, 0, -14, 22, col || ORANGE, 800));
}
function chip(txt, x, y, col, k, sz) { k = pop(k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 34; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '"/>' + T(txt, 0, sz * .36, sz, "#fbf8f1", 800)); }
function zzz(x, y, t) { var r = ''; for (var i = 0; i < 3; i++) { var p = (t * .45 + i / 3) % 1; r += G('', T('z', x - p * 26, y - p * 80, 14 + p * 18, BLUE, 800), 1 - p); } return r; }
function cyc(t, a, b) { return clamp((t - a) / (b - a)); }                 // 0..1 over a time range of the voice
function babySide(o) { return Z.bassinet(30, 420, 230, 96, PERSON.baby(Object.assign({ x: 142, y: 498, s: .78, view: "side", t: window.__t }, o)).svg); }
function babyBig(o, sheet) {   // the baby from above, big, on its sheet
  return (sheet === false ? "" : '<ellipse cx="320" cy="430" rx="200" ry="260" fill="#f4f0e6" stroke="#b7c3c8" stroke-width="4"/>') + PERSON.baby(Object.assign({ x: 320, y: 470, s: 1.6, view: "top", t: window.__t }, o)).svg;
}
var cryMarks = function (x, y, t, k) {   // little cry lines around a baby's head
  if (k <= 0) return ""; var s = ""; for (var i = 0; i < 3; i++) { var a = -2.4 + i * .5, r = 26 + 4 * Math.sin(t * 9 + i); s += '<path d="M' + f(x + Math.cos(a) * r) + ' ' + f(y + Math.sin(a) * r) + ' L' + f(x + Math.cos(a) * (r + 14)) + ' ' + f(y + Math.sin(a) * (r + 14)) + '" stroke="' + ORANGE + '" stroke-width="3.4" stroke-linecap="round" opacity="' + f(k) + '"/>'; } return s;
};

// 3 · «قبل ما نشرح… قاعدة صغيرة»: the baby asleep, big, a rule card
shot(3, still(320, 420, 1), function (u, d, t) { return paper() + babyBig(SLEEP) + chip("قاعدة صغيرة", 320, 120, ORANGE, at(u, .6, .3), 30); });
// 4 · cycles: the night drawn as a hypnogram, cycle by cycle
var HY = function (t, o) { return Z.hypnogram(150, 250, 440, 250, cyc(t, Lt(4) + .2, Lt(5) - .3), o); };
var HBOX = function (k) { return iconBox(110, 110, 150, PERSON.baby({ x: 0, y: 14, s: .5, view: "top", t: window.__t, face: { eyes: 0 } }).svg, k); };
shot(4, still(345, 390, 1), function (u, d, t) { return paper() + HY(t) + HBOX(at(u, .1, .3)); });
shot([4, 3], fly([345, 390, 1], [375, 520, 1.2], 1.8), function (u, d, t) { return paper() + HY(t, { bracket: 1, bracketK: at(u, .3, .8) }) + HBOX(1); });
// 5 · about half of it is light «active» sleep (the orange stretches light up)
shot(5, fly([375, 520, 1.2], [350, 350, 1.15], 1.8), function (u, d, t) {
  return paper() + Z.hypnogram(150, 250, 440, 250, 1, { bracket: 1 }) + HBOX(1) + G('', '<rect x="150" y="320" width="440" height="36" fill="' + ORANGE + '" opacity="' + f(.12 + .08 * Math.sin(t * 3)) + '"/>', at(u, 1.2, .5));
});
shot([5, 2], still(350, 350, 1.15), function (u, d, t) {
  return paper() + Z.hypnogram(150, 250, 440, 250, 1, { bracket: 1 }) + HBOX(1) + '<rect x="150" y="320" width="440" height="36" fill="' + ORANGE + '" opacity="' + f(.14 + .08 * Math.sin(t * 3)) + '"/>' + chip("النوم النشط", 380, 220, ORANGE, at(u, .1, .3), 24);
});
// 6 · «طب يعني إيه نوم نشط؟» — the baby asleep in the bassinet, a question mark
shot(6, still(BAS[0], BAS[1] - 30, 1.7), function (u, d, t) { return paper() + babySide(SLEEP) + G('', T("؟", 300, 330 + 8 * Math.sin(t * 3), 110, ORANGE, 800), at(u, .2, .3)); });
// 7 · body asleep, brain busy; he moves, grunts, even cries in his sleep
shot(7, still(BAS[0], BAS[1], BAS[2]), function (u, d, t) { return paper() + babySide(SLEEP) + label(170, 488, 200, 560, "جسمه نايم", OLIVE, at(u, .4, .6), 15); });
shot([7, 1], still(BAS[0], BAS[1], BAS[2]), function (u, d, t) {
  return paper() + babySide(SLEEP) + label(170, 488, 200, 560, "جسمه نايم", OLIVE, 1, 15) + inset(210, 375, 58, Z.brain(0, -4, .62, at(u, .2, .8)), at(u, 0, .3)) + '<path d="M168 410 L90 466" stroke="' + ORANGE + '" stroke-width="1.6" stroke-dasharray="4 4"/>';
});
shot([7, 2], still(BAS[0], BAS[1], BAS[2]), function (u, d, t) {
  return paper() + babySide(STIR) + inset(210, 375, 58, Z.brain(0, -4, .62, 1), 1) + bubble(110, 418, "همم", at(u, .3, .3), INK);
});
shot([7, 3], still(BAS[0], BAS[1], BAS[2]), function (u, d, t) {
  return paper() + babySide({ kick: .8, arms: "wave", face: { eyes: 0, mouth: "cry", brows: "worried" } }) + inset(210, 375, 58, Z.brain(0, -4, .62, 1), 1) + bubble(110, 418, "واا", at(u, .1, .3)) + chip("عينه مقفولة", 150, 560, OLIVE, at(u, .8, .3), 15);
});
// 8 · like someone talking in his dream
shot(8, still(320, 400, 1), function (u, d, t) { return paper() + G('', Z.sleepTalker(320, 430, 2), at(u, 0, .4)); });
shot([8, 2], still(320, 400, 1), function (u, d, t) { return paper() + Z.sleepTalker(320, 430, 2) + chip("مش صاحي", 320, 640, OLIVE, at(u, .1, .3), 24); });
// 9 · «طب أعمل إيه؟» — back in the room; the 30-second test
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: THINK, baby: STIR }) + G('', T("؟", 560, 290 + 8 * Math.sin(t * 3), 90, ORANGE, 800), at(u, .2, .3)); });
// the stopwatch stays up in the corner from «اختبار الـ30 ثانية» to the monitor
function secs(t) { return 30 * cyc(t, Lt(10) + .1, Lt(12) - .2); }
hud([9, 1], 12, function (u, t) { return G('', Z.stopwatch(104, 120, 66, Math.max(0, secs(t)), {}), pop(u / .5)); });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: THINK, baby: STIR }); });
// 10 · lie still and count in your head
shot(10, fly(W, MOM, 1.8), function (u, d, t) { return room({ mom: LISTEN, baby: STIR, hands: true }); });
shot([10, 1], still(MOM[0], MOM[1], MOM[2]), function (u, d, t) {
  var n = Math.max(1, Math.ceil(secs(t)));
  return room({ mom: THINK, baby: STIR, hands: true }) + Z.thought(500, 330, 46, N(String(n), 0, 16, 44, ORANGE), at(u, 0, .3), 465, 405);
});
shot([10, 3], still(MOM[0], MOM[1], MOM[2]), function (u, d, t) {
  var n = Math.max(1, Math.ceil(secs(t)));
  return room({ mom: LISTEN, baby: STIR, hands: true }) + Z.thought(500, 330, 46, N(String(n), 0, 16, 44, ORANGE), 1, 465, 405);
});
// 11 · half a minute can save the rest of your night
shot(11, fly(MOM, W, 1.8), function (u, d, t) { var n = Math.max(1, Math.ceil(secs(t))); return room({ mom: LISTEN, baby: SLEEP }) + Z.thought(500, 330, 46, N(String(n), 0, 16, 44, ORANGE), 1, 465, 405); });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: CALM, baby: SLEEP }) + chip("ليلتك كلها", 130, 360, BLUE, at(u, .1, .3), 22); });
// 12 · in his own room: the monitor instead of running in
shot(12, still(320, 420, 1), function (u, d, t) { return paper() + Z.monitor(320, 380, 1.4, .25 + .2 * Math.abs(Math.sin(t * 2)), SLEEP); });
shot([12, 2], fly([320, 420, 1], [320, 330, 1.5], 1.8), function (u, d, t) { return paper() + Z.monitor(320, 380, 1.4, .25 + .2 * Math.abs(Math.sin(t * 2)), STIR) + label(380, 330, 520, 200, "المونيتور", BLUE, at(u, 1.6, .5), 16); });
// 13 · «طب أسمع إيه بالظبط؟ هنا بقى السر كله»
shot(13, still(320, 400, 1), function (u, d, t) { return paper() + Z.ear(380, 400, 2.4, at(u, .2, 1.5) * (.85 + .15 * Math.sin(t * 3))) + G('', T("؟", 520, 260 + 8 * Math.sin(t * 3), 110, ORANGE, 800), at(u, .2, .3)); });
shot([13, 1], still(320, 400, 1), function (u, d, t) { return paper() + Z.ear(380, 400, 2.4, .85 + .15 * Math.sin(t * 3)) + chip("السر كله", 320, 660, ORANGE, at(u, .1, .3), 28); });
// 14 · the bio line, an aside: the drawing waits, dimmed, a pill points to the bio
shot(14, still(320, 400, 1), function (u, d, t) {
  return paper() + dim(at(u, 0, .4), Z.ear(380, 400, 2.4, .85 + .15 * Math.sin(t * 3))) + G('translate(320 230) scale(' + f(pop(at(u, .3, .4))) + ')', '<rect x="-150" y="-34" width="300" height="64" rx="32" fill="#e9b949" stroke="' + INK + '" stroke-width="2.4"/>' + T("اللينك في البايو ↑", 0, 10, 28, INK, 800));
});
// 15 · asleep: a sound, a pause, a longer pause — the blue trace plays over 30 s
var TA = [110, 250, 470], TB = [110, 470, 470];
function playA(t) { return cyc(t, startOf([15, 1]), startOf([16, 2])); }
function playB(t) { return cyc(t, Lt(18) + .2, startOf([19, 3])); }
function traces(t, pa, pb) {
  return Z.trace(TA[0], TA[1], TA[2], Z.ASLEEP.ts, Z.ASLEEP.as, pa, BLUE) + Z.trace(TB[0], TB[1], TB[2], Z.AWAKE.ts, Z.AWAKE.as, pb, ORANGE) + Z.timeAxis(110, 590, 470, 1) +
    iconBox(60, 250, 84, PERSON.baby({ x: 0, y: 6, s: .3, view: "top", t: t, face: { eyes: 0 } }).svg, 1) + T("نايم", 140, 180, 26, BLUE, 800) +
    (pb > 0 ? iconBox(60, 470, 84, PERSON.baby({ x: 0, y: 6, s: .3, view: "top", arms: "wave", kick: 1, t: t, face: { eyes: .1, mouth: "cry", brows: "worried" } }).svg, 1) + T("صاحي", 140, 400, 26, ORANGE, 800) : "") + T("ثانية", 580, 660, 16, GREY, 800, "end");
}
shot(15, still(345, 330, 1.25), function (u, d, t) { return paper() + traces(t, playA(t), 0); });
// 16 · the sounds get quieter and further apart… like a car slowing down to a stop
shot([16, 2], still(320, 420, 1), function (u, d, t) { return paper() + Z.slowingCar(70, 450, 470, at(u, .1, 2.4)) + G('', T("بتهدّي…", 320, 260, 34, BLUE, 800), at(u, .3, .4)); });
// 17 · so leave him: he's passing from one cycle to the next on his own
shot(17, still(BAS[0], BAS[1], BAS[2]), function (u, d, t) { return paper() + babySide(SLEEP) + check(220, 380, 1, at(u, .3, .6), OLIVE) + zzz(70, 410, t); });
shot([17, 1], still(345, 390, 1), function (u, d, t) { return paper() + Z.hypnogram(150, 250, 440, 250, 1, { bracket: 1 }) + G('', '<circle cx="' + f(150 + 440 / 3 * 1.98) + '" cy="276" r="22" fill="none" stroke="' + OLIVE + '" stroke-width="4"/>', at(u, 1.6, .4)); });
// 18 · awake: louder and closer together — the orange trace plays
shot(18, fly([345, 390, 1], [345, 400, 1.1], 1.8), function (u, d, t) { return paper() + traces(t, 1, playB(t)); });
// 19 · at 30 he's crying harder than at the start: go to him
shot([19, 1], still(335, 460, 1.2), function (u, d, t) { return paper() + traces(t, 1, playB(t)) + '<circle cx="580" cy="470" r="' + f(30 + 4 * Math.sin(t * 8)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4"/>'; });
shot([19, 3], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: UP, baby: CRY }) + bubble(150, 400, "وااا", at(u, 0, .3)) + chip("قومي له", 440, 250, ORANGE, at(u, .3, .3), 26); });
// 20 · still not sure? listen a little longer
shot(20, fly(W, MOM, 1.8), function (u, d, t) { return room({ mom: LISTEN, baby: STIR, hands: true }); });
shot([20, 1], still(MOM[0], MOM[1], MOM[2]), function (u, d, t) { return room({ mom: LISTEN, baby: STIR, hands: true }) + Z.thought(500, 330, 46, T("+ شوية", 0, 10, 20, BLUE, 800), at(u, 0, .3), 465, 405); });
// 21 · the myth: any sound means he's up and needs you right now… no
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: UP, baby: STIR }) + bubble(150, 410, "آه", at(u, .3, .3), INK); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: UP, baby: STIR }) + Z.thought(500, 300, 60, T("صحي!", 0, 10, 26, ORANGE, 800), at(u, 0, .3), 465, 405); });
shot([21, 4], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: UP, baby: STIR }) + Z.thought(500, 300, 60, T("صحي!", 0, 10, 26, ORANGE, 800), 1, 465, 405) + cross(500, 300, 1.4, at(u, 0, .4)); });
// 22 · going in is sometimes what really wakes him: the door, the hall light, his eyes open
function door(u, k, open) {
  return paper() + Z.doorway(420, 150, k) + '<g transform="translate(-10 20)">' + Z.bassinet(30, 420, 230, 96, PERSON.baby({ x: 142, y: 498, s: .78, view: "side", t: window.__t, face: open ? { eyes: 1, mouth: "cry", brows: "worried" } : { eyes: 0 }, arms: open ? "wave" : "up", kick: open ? 1 : 0 }).svg) + '</g>' +
    G('', PERSON.front({ x: 492, y: 382, s: .95, outfit: "womanCasual", breath: .5 + .5 * Math.sin(window.__t * 2), face: { eyes: 1, mouth: "frown", brows: "worried", look: [-.8, .3] }, head: { turn: -.4 }, arms: [{ to: [430, 330], straight: true, hand: "open" }, { rel: [8, 92], hand: "relaxed" }] }).svg, k);
}
shot(22, still(320, 420, 1), function (u, d, t) { return door(u, at(u, 0, 1.2), u > 1.3); });
shot([22, 1], still(320, 420, 1), function (u, d, t) { return door(u, 1, true) + bubble(140, 400, "وااا", at(u, 0, .3)) + cross(560, 130, 1, at(u, .4, .4)); });
// 23 · it's hard to lie still while he cries… but your stillness helps him finish his sleep
shot(23, still(MOM[0], MOM[1], MOM[2]), function (u, d, t) { return room({ mom: WORRY, baby: STIR, hands: true }); });
shot([23, 3], fly(MOM, W, 1.8), function (u, d, t) { return room({ mom: CALM, baby: SLEEP, hands: true }) + chip("ثباتك", 440, 250, OLIVE, at(u, 1.4, .3), 26); });
shot([23, 5], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: CALM, baby: SLEEP, hands: true }) + chip("ثباتك", 440, 250, OLIVE, 1, 26) + zzz(120, 410, t); });
// 24 · but if the cry is suddenly loud, or he's hot or unwell: don't wait
shot(24, still(320, 420, 1), function (u, d, t) { return paper() + babyBig(CRY) + cryMarks(320, 360, t, 1); });
shot([24, 2], still(320, 420, 1), function (u, d, t) { return paper() + babyBig(Object.assign({}, CRY, { colors: { skin: "#f2b39a" } })) + cryMarks(320, 360, t, 1) + Z.thermometer(540, 300, 1.2, .3 + .55 * at(u, 0, 1.2)); });
shot([24, 3], still(320, 420, 1), function (u, d, t) { return paper() + babyBig(Object.assign({}, CRY, { colors: { skin: "#f2b39a" } })) + cryMarks(320, 360, t, 1) + Z.thermometer(540, 300, 1.2, .85) + chip("متستنيش!", 320, 718, ORANGE, at(u, 0, .3), 30); });
// 25 · in short: lie still · count to 30 · listen whether the sound is going or coming
function recap(u, n) {
  var s = paper() + '<circle cx="320" cy="' + [150, 390, 630][Math.min(n, 3) - 1] + '" r="' + f(118 + 6 * Math.sin(window.__t * 3)) + '" fill="#e9b949" opacity=".18"/>';
  s += iconBox(320, 150, 200, '<g transform="translate(0 30) scale(.5)">' + Z.momInBed(0, -20, 1, LISTEN) + '</g>', at(u, 0, .3)) + callout("1", 220, 60, at(u, .1, .3), 20);
  if (n >= 2) s += iconBox(320, 390, 200, Z.stopwatch(0, 10, 70, (window.__t * 6) % 30, {}), at(u, 0, .3)) + callout("2", 220, 300, 1, 20);
  if (n >= 3) s += iconBox(320, 630, 200, '<g transform="scale(.9)">' + Z.ear(30, 0, 1.2, .9) + '</g>', at(u, 0, .3)) + callout("3", 220, 540, 1, 20);
  return s;
}
shot([25, 1], still(320, 400, 1), function (u, d, t) { return recap(u, 1); });
shot([25, 2], still(320, 400, 1), function (u, d, t) { return recap(9, 1) + iconBox(320, 390, 200, Z.stopwatch(0, 10, 70, Math.min(30, 30 * at(u, 0, 1.4)), {}), at(u, 0, .3)) + callout("2", 220, 300, at(u, .1, .3), 20); });
shot([25, 3], still(320, 400, 1), function (u, d, t) { return recap(9, 2) + iconBox(320, 630, 200, '<g transform="scale(.9)">' + Z.ear(30, 0, 1.2, at(u, 0, 1.2)) + '</g>', at(u, 0, .3)) + callout("3", 220, 540, at(u, .1, .3), 20); });
// 26 · the oddest: half of a baby's sleep is active sleep; grown-ups about a quarter
shot(26, still(320, 420, 1), function (u, d, t) {
  return paper() + Z.pie(170, 470, 120, .5, at(u, .8, 1.2)) + iconBox(170, 220, 130, PERSON.baby({ x: 0, y: 10, s: .45, view: "top", t: t, face: { eyes: 0 } }).svg, at(u, 0, .3)) + G('', N("50%", 170, 650, 52, ORANGE), at(u, 1.6, .3));
});
shot([26, 3], still(320, 420, 1), function (u, d, t) {
  return paper() + Z.pie(170, 470, 120 + 4 * Math.sin(t * 3), .5, 1) + iconBox(170, 220, 130, PERSON.baby({ x: 0, y: 10, s: .45, view: "top", t: t, face: { eyes: 0 } }).svg, 1) + N("50%", 170, 650, 52, ORANGE) +
    Z.pie(470, 470, 120, .25, at(u, .3, 1)) + iconBox(470, 220, 130, PERSON.head([0, 6], 1.7, 0, { face: { eyes: 0 } }, PERSON.colors), at(u, 0, .3)) + G('', N("25%", 470, 650, 52, ORANGE), at(u, 1.2, .3));
});
// 27 · and if he really is awake… what do you do? a story of its own (next time)
shot(27, still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: UP, baby: { arms: "wave", kick: .6, face: { eyes: 1, mouth: "neutral" } } }); });
shot([27, 1], still(W[0], W[1], W[2]), function (u, d, t) { return room({ mom: THINK, baby: { arms: "wave", kick: .6, face: { eyes: 1, mouth: "neutral" } } }) + G('', T("؟", 560, 290 + 8 * Math.sin(t * 3), 100, ORANGE, 800), at(u, .1, .3)) + chip("حكاية جاية", 440, 250, BLUE, at(u, 2.2, .3), 24); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t;
  // line 0: 3 a.m., he cries, she freezes. line 1: even the bed's creak could wake him
  var crk = li >= 1 ? clamp((t - LN[1].start) / .4) : 0;
  return '<g transform="translate(-8 -70) scale(.97)">' + Z.bedroom({ mom: li >= 1 ? WORRY : SHOCK, baby: li >= 1 ? STIR : CRY, hands: true, creak: crk, clockGlow: .5 + .5 * Math.sin(t * 4) }) +
    (li < 1 ? bubble(150, 404, "وااا", clamp((t - .3) / .3)) : "") + '</g>';
};
SCENE.bumper = function (u, t) {
  window.__t = t;
  return '<rect x="0" y="0" width="180" height="200" fill="' + Z.C.NIGHT + '"/><circle cx="130" cy="50" r="18" fill="#f1e3b0"/><circle cx="138" cy="44" r="16" fill="' + Z.C.NIGHT + '"/>' +
    '<g transform="translate(-6 -60) scale(.82)">' + Z.bassinet(30, 140, 200, 70, PERSON.baby({ x: 128, y: 200, s: .62, view: "side", t: t, face: { eyes: 0 } }).svg) + '</g>';
};
SCENE.outro = function (svg, u, t) {
  window.__t = t;
  return '<g transform="translate(10 -20) scale(.62)">' + Z.bassinet(30, 120, 300, 110, PERSON.baby({ x: 180, y: 212, s: 1, view: "side", t: t, face: { eyes: 0 } }).svg) + '</g>' +
    '<g transform="translate(370 40) scale(.46)">' + Z.stopwatch(120, 160, 110, 30, {}) + '</g>' + '<g transform="translate(470 120) scale(.9)">' + Z.ear(30, 30, .9, 1) + '</g>' +
    callout("1", 100, 60, ease(u / .3)) + callout("2", 400, 40, ease(u / .3 - .5)) + callout("3", 530, 60, ease(u / .3 - 1)) + callout("4", 230, 250, ease(u / .3 - 1.5));
};

// ── calm life everywhere: a warm glow that breathes slowly over the subject (the frame itself never moves) ──
function breathe(cx, cy, r, t) {
  var id = "bg" + (++CLIPN), k = .5 + .5 * Math.sin(t * 2.1);
  return '<radialGradient id="' + id + '"><stop offset="0" stop-color="#ffd27a" stop-opacity="' + f(.10 + .22 * k) + '"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>' +
    '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * (.9 + .12 * k)) + '" fill="url(#' + id + ')" style="mix-blend-mode:multiply"/>';
}
SH.forEach(function (sh) { var d0 = sh.draw, c0 = sh.cam; sh.draw = function (u, d, t) { var c = c0(u, d); return d0(u, d, t) + breathe(c[0], c[1], 300 / c[2], t); }; });
(function () { var i0 = SCENE.intro; SCENE.intro = function (svg, t, li) { return i0(svg, t, li) + breathe(304, 360, 300, t); }; })();
