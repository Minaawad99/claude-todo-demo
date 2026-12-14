// ── «هقعد خمس دقايق بس» — shots. Drawings in draw.js (CT.*, traced from real photos, see ../refs/SOURCES.md), the woman
// from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the
// part being talked about and back out. The life is in the drawing: water runs, steam rises, she breathes and blinks,
// the clock ticks, the wheel spins, hormone drops run in the vein, adenosine settles.
var Z = CT;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.8"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 150, ORANGE, 800), clamp(k == null ? 1 : k)); }
function room(o) { return Z.livingRoom(o); }
function kit(o) { return Z.kitchen(o); }
function twoWheels(t, stopK, pushK) {
  var spin = t * 4.2, sp2 = pushK ? ease(pushK) * pushK * 2.4 : 0;
  return Z.wheel(200, 210, .78, { spin: spin, blur: .8 }) + Z.wheel(440, 570, .78, { spin: sp2, blur: pushK > .7 ? (pushK - .7) * 2 : 0 });
}
function bar(x, y, w, k, col, txt) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="34" rx="10" fill="#e8dfcb" stroke="' + INK + '" stroke-width="2"/><rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w * clamp(k)) + '" height="34" rx="10" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/>' + T(txt, x + w + 14, y + 25, 24, INK, 800, "end"); }
function brainBox(x, y, o, k) { return iconBox(x, y, 1, '<rect x="-90" y="-80" width="180" height="160" fill="#eee5d0"/>' + Z.brain(0, -6, .42, o), k == null ? 1 : k); }

// 4 · the rule: what moves keeps moving, what stops is hard to start
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + twoWheels(t, 0, 0); });
shot([4, 2], fly(W, [230, 230, 1.5], 1.8), function (u, d, t) { return pp() + twoWheels(t, 0, 0) + chip("بتكمّل", 470, 220, ORANGE, at(u, .9, .3)); });
shot([4, 3], fly([230, 230, 1.5], [420, 560, 1.4], 1.8), function (u, d, t) { return pp() + twoWheels(t, 0, 0) + chip("بتكمّل", 470, 220, ORANGE, 1) + chip("صعب تتحرك", 200, 600, BLUE, at(u, 1.1, .3)); });
// 5 · «at work, what kept you going?» — the kitchen, her energy, a question mark
shot(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kit({ done: .4 + .1 * at(u, 0, d) }) + q(560, 150, at(u, .3, .3), 120); });
shot([5, 1], fly(W, [330, 330, 1.6], 1.8), function (u, d, t) { return pp() + kit({ done: .5 }) + chip("بإيه؟", 470, 180, ORANGE, at(u, .6, .3)); });
// 6 · emergency mode: the adrenal gland on the kidney, adrenaline and cortisol into the blood
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.adrenal(270, 470, 1.55, { flow: 0 }) + label(250, 205, 160, 90, "الغدة الكظرية", ORANGE, at(u, .3, .5), 24) + label(180, 560, 120, 690, "الكلية", OLIVE, at(u, .8, .5), 24); }, { tr: "fade" });
shot([6, 1], fly(W, [290, 230, 1.7], 1.8), function (u, d, t) { return pp() + Z.adrenal(270, 470, 1.55, { flow: at(u, .4, 1.4) }) + chip("وضع الطوارئ", 320, 80, ORANGE, at(u, .2, .3)) + label(300, 210, 450, 150, "اللب", "#9c4a3a", at(u, 1, .5), 22); });
shot([6, 2], fly([290, 230, 1.7], W, 1.8), function (u, d, t) { return pp() + Z.adrenal(270, 470, 1.55, { flow: 1 }) + label(430, 120, 520, 300, "أدرينالين", ORANGE, at(u, .6, .5), 26) + label(500, 320, 540, 440, "كورتيزول", OLIVE, at(u, 1.1, .5), 26) + chip("في الدم", 430, 620, BLUE, at(u, 1.5, .3)); });
// 7 · faster heart, alert brain, tiredness hidden underneath
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.watch(320, 380, 1.3, { bpm: 104 }) + label(370, 300, 480, 150, "النبض", "#c8373c", at(u, .3, .5), 26); }, { tr: "fade" });
shot([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.brain(320, 360, 1.45, { glow: true }) + chip("صاحي", 320, 620, ORANGE, at(u, .2, .3)); });
shot([7, 2], fly(W, [320, 330, 1.35], 1.8), function (u, d, t) { var k = at(u, .3, 1); return pp() + Z.brain(320, 360, 1.45, { glow: true, aden: .45 }) + '<rect x="0" y="0" width="640" height="786" fill="#eee5d0" opacity="0"/>' + chip("التعب مستخبي", 320, 620, BLUE, at(u, .8, .3)); });
// 8 · like a spinning wheel: while it spins it needs no effort
shot(8, still(320, 380, 1), function (u, d, t) { return pp() + Z.wheel(320, 380, 1.2, { spin: t * 4.2, blur: .85 }); }, { tr: "fade" });
shot([8, 1], fly([320, 380, 1], [320, 380, 1.3], 1.8), function (u, d, t) { return pp() + Z.wheel(320, 380, 1.2, { spin: t * 4.2, blur: .85 }); });
shot([8, 2], still(320, 380, 1.3), function (u, d, t) { return pp() + Z.wheel(320, 380, 1.2, { spin: t * 4.2, blur: .85 }) + chip("من غير مجهود", 320, 170, ORANGE, at(u, .1, .3), 26); });
// 9 · «so what happens the moment you sit on the couch?»
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + room({ slump: .1 + .3 * at(u, 0, d), min: 341 }); }, { tr: "fade" });
shot([9, 1], fly(W, [260, 300, 1.4], 1.8), function (u, d, t) { return pp() + room({ slump: .4, min: 341 }) + q(450, 260, at(u, .3, .3), 120); });
// 10 · the brain: «danger's over» — the dial swings from emergency to rest
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.brain(320, 260, 1.4, { glow: at(u, 0, 1) < 1 }) + Z.modeDial(320, 640, .95, { k: .05 }) + chip("الخطر خلص", 320, 470, OLIVE, at(u, .5, .3)); });
shot([10, 1], fly(W, [320, 560, 1.5], 1.8), function (u, d, t) { return pp() + Z.brain(320, 260, 1.4, {}) + Z.modeDial(320, 640, .95, { k: .05 + .9 * at(u, .4, 1.6) }); });
// 11 · pulse slows, adrenaline drops, the hidden tiredness hits all at once
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.watch(320, 380, 1.3, { bpm: lerp(104, 64, at(u, 0, d)) }) + chip("يهدى", 320, 640, BLUE, at(u, .2, .3)); }, { tr: "fade" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.adrenal(270, 470, 1.55, { flow: 1 - at(u, 0, d) }) + chip("الأدرينالين ينزل", 320, 80, BLUE, at(u, .2, .3)); });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + room({ slump: .5 + .4 * at(u, 0, d), min: 343 }); }, { tr: "fade" });
shot([11, 3], fly(W, [250, 270, 1.8], 1.8), function (u, d, t) { return pp() + room({ slump: .95, min: 344 }) + chip("مرة واحدة!", 450, 200, ORANGE, at(u, .9, .3)); });
// 12 · the link-in-bio hook over the blurred couch, 13 · back to the couch
function couchScene() { return pp() + room({ slump: .95, min: 345 }); }
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(couchScene(), u, { phase: "in", w: 640, h: 786 }); });
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(couchScene(), u, { phase: "out", w: 640, h: 786 }); });
// 14 · adenosine builds up in the brain all day; it's what says «sleep»
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.brain(320, 320, 1.45, { aden: .1 + .6 * at(u, 0, d) }) + label(470, 500, 520, 640, "أدينوزين", BLUE, at(u, .6, .5), 26); }, { tr: "fade" });
shot([14, 1], fly(W, [320, 300, 1.4], 1.8), function (u, d, t) { return pp() + Z.brain(320, 320, 1.45, { aden: .7 + .2 * at(u, 0, d) }) + chip("بيتجمع", 320, 110, BLUE, at(u, .3, .3)); });
shot([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.adenosine(300, 360, 3.2 + .05 * Math.sin(t * 2)) + chip("«نامي»", 320, 620, BLUE, at(u, .3, .3), 34); }, { tr: "in" });
// 15 · moving masks it; the moment you sit you feel all of it
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kit({ done: .6 }) + brainBox(520, 110, { aden: .8 }, at(u, .1, .4)); }, { tr: "fade" });
shot([15, 1], fly(W, [400, 250, 1.3], 1.8), function (u, d, t) { return pp() + kit({ done: .65 }) + brainBox(520, 110, { aden: .8, glow: true }, 1) + chip("بتغطي عليه", 470, 260, ORANGE, at(u, .9, .3)); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.synapse(320, 400, 1.35, { aden: .2 + .8 * at(u, .1, d) }) + label(130, 470, 160, 620, "مستقبِل", OLIVE, at(u, .4, .5), 24); }, { tr: "fade" });
shot([15, 3], fly(W, [320, 440, 1.5], 1.8), function (u, d, t) { return pp() + Z.synapse(320, 400, 1.35, { aden: 1 }) + chip("كله مرة واحدة", 320, 650, ORANGE, at(u, .9, .3)); });
// 16 · doze five minutes: wake up heavy and foggy — sleep inertia
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + room({ slump: 1, nap: true, min: Math.round(lerp(345, 350, at(u, 0, d))), hand: "lap" }) + chip("5 دقايق", 330, 100, ORANGE, at(u, .3, .3)); }, { tr: "fade" });
shot([16, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + room({ slump: .9, eyes: .2, min: 351 }) + chip("تقيلة", 450, 120, ORANGE, at(u, .3, .3)); }, { tr: "fade" });
shot([16, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.brain(320, 330, 1.45, { fog: .5 + .4 * at(u, 0, 1), aden: .4 }) + chip("خمول ما بعد النوم", 320, 620, BLUE, at(u, .4, .3), 28); }, { tr: "in" });
// 17 · the brain rates getting up from zero as harder than the work itself
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + room({ slump: .9, eyes: .4, min: 352 }) + '<rect x="40" y="40" width="560" height="160" rx="16" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4" opacity="' + f(at(u, .2, .4)) + '"/>' + G("", bar(150, 70, 300, .55 * at(u, .4, .8), OLIVE, "الشغل"), at(u, .3, .3)); }, { tr: "fade" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + room({ slump: .9, eyes: .4, min: 352 }) + '<rect x="40" y="40" width="560" height="160" rx="16" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + bar(150, 70, 300, .55, OLIVE, "الشغل") + bar(150, 130, 300, 1.0 * at(u, .2, 1), ORANGE, "القومة"); });
shot([17, 2], fly(W, [320, 150, 1.5], 1.8), function (u, d, t) { return pp() + room({ slump: .9, eyes: .4, min: 352 }) + '<rect x="40" y="40" width="560" height="160" rx="16" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + bar(150, 70, 300, .55, OLIVE, "الشغل") + bar(150, 130, 300, 1, ORANGE, "القومة") + chip("أكبر!", 540, 150, ORANGE, at(u, 1, .3)); });
// 18 · like a stopped wheel: the first push is the hardest, then it rolls on its own
function pushWheel(u, t, k) { var sp = k * k * 3 + (k >= 1 ? (u * 4) : 0); return Z.wheel(320, 400, 1.2, { spin: sp, blur: clamp((k - .6) * 2) }); }
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.wheel(320, 400, 1.2, { spin: 0 }) + chip("واقفة", 320, 120, BLUE, at(u, .2, .3)); }, { tr: "fade" });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, 1.4), hx = 600 - 30 * k; return pp() + Z.wheel(320, 400, 1.2, { spin: k * .5 }) + PERSON.handTap([hx, 400], Math.PI * 1.04, 1.1, {}) + chip("أول دفعة", 320, 120, ORANGE, at(u, .4, .3)); });
shot([18, 2], fly(W, [320, 400, 1.25], 1.8), function (u, d, t) { return pp() + Z.wheel(320, 400, 1.2, { spin: t * 4.2, blur: .8 }) + chip("بتلف لوحدها", 320, 120, OLIVE, at(u, .4, .3)); });
// 19 · many think it's laziness… no
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + room({ slump: .95, min: 353 }) + chip("كسل؟", 470, 140, "#6d6a64", at(u, .2, .3), 34); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + room({ slump: .95, min: 353 }) + chip("كسل؟", 470, 140, "#6d6a64", 1, 34) + cross(470, 140, 1.3, at(u, 0, .5)); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.adrenal(170, 470, .9, { flow: .3 }) + Z.brain(450, 330, .7, { aden: .6 }) + Z.modeDial(450, 640, .6, { k: .95 }) + check(320, 140, 1.1, at(u, .3, .6), OLIVE); }, { tr: "fade" });
shot([19, 3], fly(W, [450, 450, 1.4], 1.8), function (u, d, t) { return pp() + Z.adrenal(170, 470, .9, { flow: .3 }) + Z.brain(450, 330, .7, { aden: .6 }) + Z.modeDial(450, 640, .6, { k: .95 }) + check(320, 140, 1.1, 1, OLIVE); });
// 20 · the fix: do the important stuff first, while still in work mode; rest after
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kit({ done: .1 }) + chip("الحل؟", 470, 160, OLIVE, at(u, .2, .3), 34); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + kit({ done: .1 + .5 * at(u, 0, d) }) + chip("المهم الأول", 470, 160, ORANGE, at(u, .2, .3)); });
shot([20, 2], fly(W, [330, 420, 1.35], 1.8), function (u, d, t) { return pp() + kit({ done: .6 + .4 * at(u, 0, d) }); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + room({ slump: .5, eyes: 1, min: 400 }) + check(470, 150, 1, at(u, .2, .6), OLIVE) + chip("وارتاحي بعده", 300, 120, BLUE, at(u, .3, .3)); }, { tr: "fade" });
// 21 · if you must rest: a chair, not a bed, and an alarm in ten minutes
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.chair(320, 460, 1.3) + chip("لو لازم", 320, 110, INK, at(u, .2, .3)); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.chair(320, 460, 1.3) + check(320, 110, 1.1, at(u, .2, .6), OLIVE) + chip("مش سرير", 320, 720, ORANGE, at(u, .5, .3)); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { var r = at(u, 1.0, .2); return pp() + Z.chair(190, 470, 1.05) + Z.alarmClock(450, 380, .9, { min: 345 + Math.min(10, u * 6), alarm: 355, ring: u > 1.6 ? 1 : 0 }) + chip("10 دقايق", 450, 640, ORANGE, at(u, .3, .3)); }, { tr: "fade" });
// 22 · bottom line: work switched emergency on, sitting switched it off, the tiredness showed up, getting up got harder
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.modeDial(320, 420, 1.3, { k: .05 }) + chip("يعني من الآخر", 320, 120, INK, at(u, .2, .3)); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.modeDial(320, 420, 1.3, { k: .05 }) + chip("الشغل ← طوارئ", 320, 600, ORANGE, at(u, .1, .3)); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.modeDial(320, 420, 1.3, { k: .05 + .9 * at(u, 0, 1.2) }) + chip("القعدة ← راحة", 320, 600, BLUE, at(u, .1, .3)); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + room({ slump: .95, min: 355 }) + chip("التعب ظهر", 450, 140, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([22, 4], fly(W, [250, 300, 1.5], 1.8), function (u, d, t) { return pp() + room({ slump: 1, min: 356 }) + chip("والقومة أصعب", 400, 160, ORANGE, at(u, .6, .3)); });
// 23 · the oddest: first three minutes after waking, the brain is slower than someone awake a whole day
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.alarmClock(320, 400, 1.2, { min: 420, ring: 1 }) + chip("والأغرب…", 320, 110, ORANGE, at(u, .1, .3), 30); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.brain(320, 330, 1.3, { fog: .9 }) + chip("أول 3 دقايق", 320, 620, BLUE, at(u, .2, .3), 30); }, { tr: "fade" });
shot([23, 2], fly(W, [320, 360, 1.25], 1.8), function (u, d, t) { return pp() + Z.brain(320, 330, 1.3, { fog: .9 }) + chip("أبطأ", 320, 110, ORANGE, at(u, .6, .3), 34); });
shot([23, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.brain(170, 330, .75, { fog: .9 }) + Z.brain(470, 330, .75, { aden: 1 }) + T("&lt;", 320, 360, 90, INK, 800) + T("3 دقايق", 170, 160, 34, BLUE, 800) + T("سهران يوم كامل", 470, 160, 30, ORANGE, 800) + Z.alarmClock(170, 600, .55, { min: 423 }); }, { tr: "fade" });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // hook card (608 × 660): line 0 the kitchen in full swing, line 1 she sinks into the sofa, line 2 asleep and the clock has run on
  var s = Z.DEFS, l = LN[li], u = t - l.start;
  if (li === 0) s += G('translate(-16 -40) scale(.95)', Z.kitchen({ done: clamp(.1 + u * .08), mood: "go" }));
  else if (li === 1) s += G('translate(-16 -10) scale(.95)', Z.livingRoom({ slump: clamp(.1 + u * .3), min: 341 }));
  else s += G('translate(-16 -10) scale(.95)', Z.livingRoom({ slump: 1, nap: true, hand: "lap", min: Math.round(lerp(345, 432, clamp(u / 2))) }));
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.place(0, 0, 1, Z.wheel(90, 104, .3, { spin: t * 4, blur: .6 })); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.adrenal(80, 180, .55, { flow: 1 }) + Z.modeDial(230, 170, .5, { k: .5 + .45 * Math.sin(t) }) + Z.brain(390, 120, .38, { aden: .6 }) + Z.brain(520, 140, .3, { fog: .8 }) +
    callout("1", 60, 40, ease(u / .3)) + callout("2", 230, 60, ease(u / .3 - .5)) + callout("3", 390, 40, ease(u / .3 - 1)) + callout("4", 540, 60, ease(u / .3 - 1.5));
};
