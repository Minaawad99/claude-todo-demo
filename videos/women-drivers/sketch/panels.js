// the drawings for review, one panel per key moment of the script (caption = the line it goes with). Panel 640×786.
function road2(y, sp) { return Z.road(y, 640, { speed: sp || 0 }); }
function bubble(x, y, w, h, tx, size, tail) { // a speech bubble with a tail toward (tail[0], tail[1])
  return '<path d="M' + (x + 16) + ' ' + y + ' H' + (x + w - 16) + ' Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + 16) + ' V' + (y + h - 16) + ' Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - 16) + ' ' + (y + h) +
    ' H' + (tail[2] + 22) + ' L' + tail[0] + ' ' + tail[1] + ' L' + tail[2] + ' ' + (y + h) + ' H' + (x + 16) + ' Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - 16) + ' V' + (y + 16) + ' Q' + x + ' ' + y + ' ' + (x + 16) + ' ' + y + ' Z" fill="#fbf8f1" stroke="#2a2016" stroke-width="3"/>' +
    '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + size * .36) + '" text-anchor="middle" style="font:800 ' + size + 'px \'Noto Sans Arabic\';fill:#2a2016">' + tx + '</text>'; }
function num(x, y, n, unit, col, size) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font:800 ' + (size || 64) + 'px \'Noto Serif\';fill:' + (col || C.ORANGE) + '">' + n + '</text>' + (unit ? '<text x="' + x + '" y="' + (y + 34) + '" text-anchor="middle" style="font:800 22px \'Noto Sans Arabic\';fill:#2a2016">' + unit + '</text>' : ""); }
function cross(x, y, r) { return '<path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#c0392b" stroke-width="10" stroke-linecap="round"/>'; }
function check(x, y, r) { return '<path d="M' + (x - r) + ' ' + y + ' L' + (x - r * .3) + ' ' + (y + r * .7) + ' L' + (x + r) + ' ' + (y - r * .8) + '" stroke="#5e653a" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function inset(cx, cy, r, inner, from) { var id = "in" + (N * 10 + cx); return (from ? '<path d="M' + from[0] + ' ' + from[1] + ' L' + (cx - r * .7) + ' ' + (cy + r * .7) + '" stroke="#2a2016" stroke-width="1.6" stroke-dasharray="5 4"/><circle cx="' + from[0] + '" cy="' + from[1] + '" r="' + (from[2] || 30) + '" fill="none" stroke="' + C.ORANGE + '" stroke-width="3"/>' : "") +
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 4) + '" fill="#eee5d0" stroke="' + C.ORANGE + '" stroke-width="5"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')"><rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="#eee5d0"/>' + inner + '</g>'; }

// 1 HOOK (extra detail): the woman driving, cut-open door (seat, belt, pedals, far door), hands on the wheel, eyes on
//   the road; the man who says it, shouting from his box; the speedometer inset at a calm 60
panel("«الستات مابيعرفوش يسوقوا»…", road2(660, 120) + Z.sedan(250, 660, 1.95, { driver: "woman", cut: true, col: "#c9a24a", rot: 1.2, face: { mouth: "neutral", look: [1, 0] } }) +
  iconBox(20, 24, 180, 180, PERSON.front({ x: 90, y: 250, s: 1.25, outfit: "office", head: { tilt: -6 }, face: { mouth: "open", brows: "angry", eyes: 1.1 } }).svg) +
  bubble(222, 50, 400, 84, "الستات مابيعرفوش يسوقوا!", 26, [250, 150, 280]) +
  inset(530, 280, 86, Z.cluster(530, 330, .48, { speed: 60 }), [440, 420, 30]) + chip(530, 392, "60 كم/س", C.OLIVE) +
  lab(332, 470, 120, 330, "الحزام مربوط", C.OLIVE) + lab(453, 540, 330, 735, "رجلها على الفرامل", C.BLUE) + lab(400, 402, 300, 236, "إيديها على الدركسيون", "#2a2016"));

// 2 the turn: the numbers say something else — the 10 people, the bubble crossed
panel("بس الأرقام بتقول حاجة تانية خالص", bubble(110, 60, 420, 86, "الستات مابيعرفوش يسوقوا!", 27, [320, 190, 300]) + cross(320, 103, 70) +
  Z.people(20, 700, 600, 7, { lit: false, s: .36 }) + num(320, 330, "؟", null, C.ORANGE, 120));

// 3 the rule: the same distance for both — two cars on the road, the measure line over the same km
panel("نفس عدد الكيلومترات", road2(330, 60) + road2(680, 60) + Z.sedan(330, 330, 1.0, { driver: "man", col: "#7f97a6", rot: 2 }) + Z.sedan(330, 680, 1.0, { driver: "woman", col: "#c9a24a", rot: 3 }) +
  '<path d="M60 130 H580 M60 118 V142 M580 118 V142" stroke="#bd552f" stroke-width="3"/>' + chip(320, 102, "1000 كم", C.ORANGE) + '<path d="M60 482 H580 M60 470 V494 M580 470 V494" stroke="#bd552f" stroke-width="3"/>' + chip(320, 454, "1000 كم", C.ORANGE));

// 4 per mile, men have about 1.5x the fatal crashes: a flat bar chart with the two drivers' faces
panel("مرة ونص قد الست", '<g data-flat="1"><path d="M70 680 H590" stroke="#2a2016" stroke-width="3"/>' + Z.rect(140, 260, 140, 420, C.ORANGE, 2.4) + Z.rect(380, 400, 140, 280, "#8c97a3", 2.4) + '</g>' +
  num(210, 240, "×1.5", null, C.ORANGE, 58) + num(450, 380, "×1", null, "#5e5a54", 58) + chip(210, 730, "الرجالة", C.ORANGE) + chip(450, 730, "الستات", "#6d6a64") + chip(320, 80, "حوادث قاتلة لنفس المسافة", "#2a2016"));
// 5 seven of ten killed were men
panel("من كل عشرة… سبعة رجالة", Z.people(20, 560, 600, 7, { lit: true, s: .36, sad: true }) + '<path d="M28 590 H436" stroke="#bd552f" stroke-width="4"/>' + chip(232, 620, "7 رجالة", C.ORANGE) + chip(530, 620, "3 ستات", "#6d6a64") +
  num(170, 140, "28,000", "راجل", C.ORANGE, 62) + num(470, 140, "10,000", "ست", "#5e5a54", 62));
// 6 link in bio: the drawing blurs, the phone in the hand, the tap
window.__t = 2.2;
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(Z.people(20, 560, 600, 7, { lit: true, s: .36 }), 2.2, { phase: "in", w: 640, h: 786 }));
window.__t = 1.3;
// 7 speeding: the speedometer past the limit, 20% vs 12%
panel("عشرين في المية كانوا مسرعين", Z.cluster(320, 400, 1.02, { speed: 165, warn: true }) + chip(150, 70, "رجالة 20%", C.ORANGE) + chip(470, 70, "ستات 12%", "#6d6a64"));
// 8 drink: the bottle and the glass, a third vs a quarter
panel("تلت الرجالة كانوا شاربين", Z.bottle(220, 430, 1.55, -8) + Z.glass(450, 500, 1.35) + chip(170, 70, "رجالة: التلت", C.ORANGE) + chip(470, 70, "ستات: الربع", "#6d6a64"));
// 9 the belt not fastened: the latch plate hanging away from the buckle, ✗
panel("ماكانوش رابطين الحزام", Z.buckle(330, 430, 1.05, { k: .15 }) + cross(530, 470, 44) + chip(320, 60, "أكتر من النص", C.ORANGE) +
  lab(320, 368, 520, 330, "المشبك", C.BLUE) + lab(298, 252, 120, 190, "اللسان", C.OLIVE));

// 10 the analogy: running down the stairs with a tray, the juice flying off
var po = Object.assign({ x: 270, s: .95, dir: 1, outfit: "casual", face: { mouth: "o", brows: "raised", eyes: 1.2 } }, PERSON.walkPose(1.2, 1.1));
po.arms = [{ sh: 40, el: 70, hand: "flat" }, { sh: 36, el: 74, hand: "flat" }]; po.lean = 10; po.y = PERSON.sideHipY(po, 525);
var pj = PERSON.side(po);
panel("زي اللي بيجري على السلم وهو شايل صينية", Z.stairs(0, 300, 6, 110, 75) + pj.svg + Z.tray(pj.joints.wrist[0] + 30, pj.joints.wrist[1] - 4, 1.1, 6, 1));

// 11 crashes with a man at the wheel are worse: crushed car into the barrier, airbag
panel("الحادثة بتبقى أعنف", road2(600, 0) + Z.barrier(500, 600, 220) + Z.sedan(250, 600, 1.0, { driver: "man", crush: 1, airbag: 1, col: "#7f97a6" }) + lab(336, 474, 300, 300, "الوسادة الهوائية", C.BLUE) + lab(456, 500, 470, 320, "مقدمة اتطبقت", C.ORANGE));
// 12 the woman in a frontal crash: seriously hurt up to 73% more
panel("احتمال إصابتها الخطيرة أعلى لحد 73%", road2(640, 0) + Z.barrier(540, 640, 230) + Z.sedan(210, 640, 1.62, { driver: "woman", cut: true, crush: .85, airbag: 1, col: "#c9a24a", face: { mouth: "o", brows: "worried", eyes: 1.2 } }) +
  num(170, 120, "73%", null, C.ORANGE, 84) + lab(355, 545, 160, 730, "الرجلين", C.ORANGE) + lab(272, 460, 130, 260, "الصدر", C.ORANGE));
// 13 the crash-test dummies: the 50th male and the "female" = the same body ×0.81
panel("دمية «الست»… دمية راجل متصغّرة", Z.dummy(190, 700, 1.15) + Z.dummy(470, 700, 1.15, { small: true }) +
  '<path d="M600 148 V700 M588 148 H612 M588 700 H612" stroke="#2a2016" stroke-width="2"/>' + chip(190, 84, "راجل متوسط", "#2a2016") + chip(470, 214, "«الست» = ×0.81", C.ORANGE));
// 14 next time a woman passes you: her car overtaking in the near lane, his car behind in the far lane, his calm face
panel("السرعة مش شطارة", Z.road(470, 640, { speed: 40 }) + Z.sedan(170, 500, .62, { driver: "man", col: "#7f97a6", rot: 1 }) + road2(620, 160) + Z.sedan(400, 660, 1.05, { driver: "woman", col: "#c9a24a", rot: 2, speed: .8 }) +
  iconBox(24, 30, 220, 220, PERSON.front({ x: 110, y: 330, s: 1.5, outfit: "office", face: { mouth: "smile" } }).svg) + chip(430, 120, "ماتتعصبش", C.OLIVE));
