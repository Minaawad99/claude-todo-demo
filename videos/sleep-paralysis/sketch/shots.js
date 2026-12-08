// ── «الجاثوم» (sleep paralysis) — shots. Drawings in draw.js (SP.*: the brain traced from a real midsagittal specimen, the
// foot, chest, breaker, the room; see ../refs/SOURCES.md), people from the shared person kit, the eye from the lash-curler
// episode (LC.eyeFront, traced from real photos). Camera: the «طب إزاي؟» move — dead still, then an eased fly in or out.
var Z = SP, LCO = Z.C;
var W = [320, 393, 1];
function pp() { return paper() + Z.DEFS + LC.DEFS; }                      // paper card + draw.js gradients
function dk() { return Z.DEFS + LC.DEFS + Z.room({ corner: 1 }); }          // the dark bedroom (it paints its own night)
function q(x, y, k, sz, col) { return G("", T("؟", x, y, sz || 140, col || ORANGE, 800), clamp(k == null ? 1 : k)); }
// a pill label with a leader line (reads on the dark room and on paper alike)
function pill(px, py, lx, ly, txt, col, k) {
  k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var w = txt.length * 13 + 30, ax = lx < px ? lx + w / 2 : lx - w / 2, ex = lerp(px, ax, clamp(k * 1.6)), ey = lerp(py, ly, clamp(k * 1.6));
  return '<path d="M' + f(px) + ' ' + f(py) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#fff" stroke-width="5" opacity=".6"/><path d="M' + f(px) + ' ' + f(py) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="' + INK + '" stroke-width="1.8"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="5" fill="' + INK + '" stroke="#fff" stroke-width="1.5"/>' +
    (k > .55 ? G("", '<rect x="' + f(lx - w / 2) + '" y="' + f(ly - 20) + '" width="' + w + '" height="38" rx="8" fill="' + (col || INK) + '"/>' + T(txt, lx, ly + 8, 21, "#fbf8f1", 800), clamp((k - .55) / .3)) : "");
}
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .6 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function box(x, y, w, h, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "bx" + (++CLIPN);
  return G('translate(' + f(x + w / 2) + ' ' + f(y + h / 2) + ') scale(' + f(k) + ') translate(' + f(-w / 2) + ' ' + f(-h / 2) + ')', '<clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>'); }
function blinkAt(t, per) { var p = (t % (per || 3.7)) / (per || 3.7); return p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; }
function bedS(t, o, x, y, s) { return Z.sleeper(x == null ? -10 : x, y == null ? 600 : y, s || 1.25, o || {}); }
function arrowH(x1, x2, y, k, col) { var d = x2 > x1 ? 1 : -1; return '<g opacity="' + f(k) + '"><path d="M' + x1 + ' ' + y + ' H' + x2 + '" stroke="' + col + '" stroke-width="8" stroke-linecap="round"/><path d="M' + (x2 - d * 22) + ' ' + (y - 16) + ' L' + x2 + ' ' + y + ' L' + (x2 - d * 22) + ' ' + (y + 16) + '" fill="none" stroke="' + col + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>'; }
function gaze(t) { var period = .55, ph = (t % (period * 2)) / period, k = ph < 1 ? ease(ph / .35) : 1 - ease((ph - 1) / .35); return lerp(-1, 1, k); }
var HC = [70, 120, 1.05];                                                   // the head cut, filling the panel
function head(o) { return Z.headCut(HC[0], HC[1], HC[2], o); }
function hA(k) { return Z.headAnchor(HC[0], HC[1], HC[2], k); }
function cordPt() { return [HC[0] + HC[2] * 165, HC[1] + HC[2] * 470]; }
var PONS = hA("pons"), AMY = hA("amyg"), CC = hA("cc");

// 4 · «طب إحنا بنتشل كده ليه أصلاً؟» — him frozen in bed, the question
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return dk() + '<g style="filter:grayscale(.6)">' + bedS(t, { eyes: 1.2, brows: "worried", look: [.5 * Math.sin(t * 2.5), -.5], strain: 1 }).svg + '</g>' + q(470, 300, at(u, .1, .3), 150, "#f0d9a8"); });
shot([4, 1], fly(W, [180, 520, 1.8], 1.8), function (u, d, t) { return dk() + '<g style="filter:grayscale(.6)">' + bedS(t, { eyes: 1.2, brows: "worried", look: [.5 * Math.sin(t * 2.5), -.5], strain: 1 }).svg + '</g>' + q(470, 300, 1, 150, "#f0d9a8"); });
// 5 · dream sleep, then the brain switches the muscles off (the pons sends «off» down the cord)
shot(5, still(W[0], W[1], W[2]), function (u, d, t) {
  var z = ""; for (var i = 0; i < 3; i++) { var p = (t * .35 + i / 3) % 1; z += G("", T("z", 150 + p * 60 + i * 8, 450 - p * 140, 26 + p * 22, "#cfd9ea", 800), p < .15 ? p / .15 : 1 - p); }
  return dk() + bedS(t, { eyes: 0 }).svg + z;
}, { tr: "out" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 0 }).svg + Z.dreamRun(330, 300, .9 * pop(at(u, 0, .6))) + chip("نوم الأحلام", 470, 520, BLUE, at(u, .3, .3)); });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ stem: at(u, .2, .8), eyes: 0 }) + pill(PONS[0], PONS[1], 120, 560, "جذع المخ", ORANGE, at(u, .4, .5)); }, { tr: "in" });
shot([5, 3], fly(W, [PONS[0] - 20, PONS[1] + 120, 1.6], 1.8), function (u, d, t) { var c = cordPt(); return pp() + head({ stem: 1, eyes: 0 }) + pill(PONS[0], PONS[1], 120, 560, "جذع المخ", ORANGE, 1) + pill(c[0], c[1], 130, 700, "النخاع الشوكي", BLUE, at(u, .6, .5)); });
// 6 · dreaming of running or fighting — but the body stays still
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 0 }).svg + Z.dreamRun(330, 300, .95); }, { tr: "out" });
shot([6, 1], fly(W, [330, 300, 1.45], 1.8), function (u, d, t) { return dk() + bedS(t, { eyes: 0 }).svg + Z.dreamRun(330, 300, .95); });
shot([6, 2], fly([330, 300, 1.45], W, 1.6), function (u, d, t) { var B = bedS(t, { eyes: 0 }); return dk() + B.svg + Z.dreamRun(330, 300, .95) + pill(B.chest[0] + 40, B.chest[1] + 10, 470, 470, "مش بيتحرك", OLIVE, at(u, .9, .5)) + check(560, 400, .9, at(u, 1.3, .5), "#e9e2cf"); });
// 7 · like cutting the power to a room before you fix it
shot(7, still(320, 430, 1.05), function (u, d, t) { var off = at(u, .4, .6); return pp() + Z.breaker(300, 330, 1.25, { off: off }) + Z.bulb(320, 640, 1.4, 1 - off) + pill(152, 300, 120, 130, "السكينة", ORANGE, at(u, .2, .5)); });
shot([7, 1], still(320, 430, 1.05), function (u, d, t) {
  var tl = ""; [[540, 600], [580, 660]].forEach(function (p, i) { tl += G('translate(' + p[0] + ' ' + p[1] + ') rotate(' + f(-30 + 8 * Math.sin(t * 3 + i)) + ')', '<rect x="-6" y="-46" width="12" height="70" rx="5" fill="#8a8f96" stroke="' + INK + '" stroke-width="2"/><rect x="-10" y="20" width="20" height="40" rx="6" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2"/>'); });
  return pp() + Z.breaker(300, 330, 1.25, { off: 1 }) + Z.bulb(320, 640, 1.4, 0) + pill(152, 300, 120, 130, "السكينة", ORANGE, 1) + G("", tl, at(u, .1, .5)) + check(130, 640, .9, at(u, .5, .5), OLIVE);
});
// 8 · the mind wakes before the body… and the switch is still off
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ awake: at(u, .1, 1), stem: .6, eyes: 1 }) + pill(CC[0], CC[1], 140, 70, "صاحي", ORANGE, at(u, .5, .5)); }, { tr: "in" });
shot([8, 1], fly(W, [PONS[0], PONS[1] + 140, 1.5], 1.8), function (u, d, t) { var c = cordPt(); return pp() + head({ awake: 1, stem: .6, eyes: 1 }) + pill(CC[0], CC[1], 140, 70, "صاحي", ORANGE, 1) + pill(c[0], c[1], 130, 700, "لسه مقفول", "#6d6a64", at(u, .6, .5)); });
shot([8, 2], still(PONS[0], PONS[1] + 140, 1.5), function (u, d, t) { var c = cordPt(); return pp() + head({ awake: 1, stem: .6 + .3 * Math.sin(t * 4), eyes: 1 }) + pill(c[0], c[1], 130, 700, "لسه مقفول", "#6d6a64", 1); });
hud([8, 2], 9, function (u, t) { return box(420, 40, 200, 200, Z.breaker(100, 90, .55, { off: 1 }), at(u, .1, .5)); });
// 9 · awake, the body still asleep — that's sleep paralysis, the «jathoom»
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", look: [.6 * Math.sin(t * 2), -.4], wake: 0, keepHead: 1 }); return dk() + B.svg + pill(B.head[0] + 6, B.head[1] - 20, 200, 270, "صاحي", ORANGE, at(u, .1, .5)); }, { tr: "out" });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", look: [.6 * Math.sin(t * 2), -.4], wake: 0, keepHead: 1 }); return dk() + B.svg + pill(B.head[0] + 6, B.head[1] - 20, 200, 270, "صاحي", ORANGE, 1) + pill(B.chest[0] + 60, B.chest[1] + 10, 470, 420, "نايم", "#6d6a64", at(u, .1, .5)); });
shot([9, 2], fly(W, [200, 520, 1.5], 1.8), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", look: [.6 * Math.sin(t * 2), -.4], wake: 0, keepHead: 1, strain: 1 }); return dk() + B.svg + Z.shadowMan(560, 650, 1.1, { k: .6 * at(u, .4, 1.2) }) + chip("شلل النوم", 200, 330, ORANGE, at(u, .2, .3), 26); });
shot([9, 3], still(200, 520, 1.5), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", look: [.8, -.4], wake: 0, keepHead: 1, strain: 1 }); return dk() + B.svg + Z.shadowMan(560, 650, 1.1, { k: .6 }) + chip("شلل النوم", 200, 330, ORANGE, 1, 26) + chip("الجاثوم", 200, 410, INK, at(u, .1, .3), 28); });
// 10 · the link-in-bio hook: the brain blurs, a phone comes up, a finger taps the link; 11 · back to the jathoom
function linkScene(t) { return pp() + head({ awake: 1, eyes: 1 }); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(linkScene(t), u, { phase: "in", w: 640, h: 786 }); });
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(linkScene(t), u, { phase: "out", w: 640, h: 786 }); });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", chest: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, at(u, .1, .6)); }, { tr: "fade" });
shot([11, 2], still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", chest: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, 1) + q(540, 260, at(u, .1, .3), 150, "#f0d9a8"); });
// 12 · the brain's fear centre is working hard
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ fear: at(u, .2, .6) * (.75 + .25 * Math.sin(t * 6)), eyes: 1 }) + pill(AMY[0], AMY[1], 520, 620, "مركز الخوف", ORANGE, at(u, .4, .5)); }, { tr: "in" });
shot([12, 1], fly(W, [AMY[0], AMY[1], 2.0], 1.8), function (u, d, t) { return pp() + head({ fear: .75 + .25 * Math.sin(t * 9), eyes: 1 }) + pill(AMY[0], AMY[1], 520, 620, "مركز الخوف", ORANGE, 1); });
shot([12, 2], fly([AMY[0], AMY[1], 2.0], W, 1.6), function (u, d, t) { return pp() + head({ fear: .75 + .25 * Math.sin(t * 9), eyes: 1 }) + pill(AMY[0], AMY[1], 520, 620, "مركز الخوف", ORANGE, 1) + chip("شغال جامد", 470, 110, ORANGE, at(u, .3, .3)); });
// 13 · the dream still running, so the brain draws a shadow standing in the corner
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ fear: .7, dream: at(u, .1, .8), eyes: 1 }) + pill(HC[0] + HC[2] * 220, HC[1] + HC[2] * 80, 130, 70, "الحلم", BLUE, at(u, .4, .5)); });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried", look: [1, -.5] }, -120, 700).svg + Z.shadowMan(500, 650, 1.35, { k: at(u, .2, 1.2) }); }, { tr: "out" });
shot([13, 2], fly(W, [500, 420, 1.5], 1.8), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried", look: [1, -.5] }, -120, 700).svg + Z.shadowMan(500, 650, 1.35, { k: 1 }) + pill(500, 330, 420, 140, "خيال", ORANGE, at(u, 1.2, .5)); });
// 14 · the chest muscles asleep: heavy, as if someone were choking you
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.chest(320, 400, 1.35, { k: .5 + .5 * Math.sin(t * 1.4) }) + G("", '<rect x="120" y="180" width="400" height="420" fill="#8e8a82" opacity=".35"/>', at(u, .2, .8)) + chip("نايمة", 320, 120, "#6d6a64", at(u, .3, .3)); }, { tr: "fade" });
shot([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", chest: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, at(u, 0, .4)); });
shot([14, 2], fly(W, [200, 500, 1.4], 1.8), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "open", chest: 1, strain: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, 1) + chip("مش عارف يتنفس؟", 250, 260, ORANGE, at(u, .3, .3), 22); });
// 15 · «طب أفلت منه إزاي؟»
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried", look: [.6 * Math.sin(t * 3), -.6], strain: 1 }).svg + Z.croucher(330, 520, .75, .7) + q(500, 260, at(u, .1, .3), 150, "#f0d9a8"); }, { tr: "out" });
// 16 · don't try to jump up at once… the harder you pull, the more scared you get
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", strain: 1.6, look: [0, -.8] }).svg + chip("تقوم مرة واحدة", 320, 230, ORANGE, at(u, .2, .3)) + cross(320, 330, 1.2, at(u, .7, .6)); });
shot([16, 1], fly(W, [200, 500, 1.5], 1.6), function (u, d, t) { var tg = .5 + .5 * Math.sin(t * 22); return dk() + bedS(t, { eyes: 1.25, brows: "worried", mouth: "open", strain: 2 + tg }).svg + chip("تشد جامد", 280, 320, ORANGE, at(u, .3, .3)); });
shot([16, 2], still(200, 500, 1.5), function (u, d, t) { return pp() + head({ fear: .8 + .2 * Math.sin(t * 12), eyes: 1 }) + pill(AMY[0], AMY[1], 520, 620, "خوف أكتر", ORANGE, at(u, .2, .5)); }, { tr: "in" });
// 17 · focus on one thing: the left big toe, and try to move it for a few seconds
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried" }).svg + chip("حاجة واحدة بس", 320, 220, OLIVE, at(u, .2, .3)); });
shot([17, 1], fly([320, 420, 1], [380, 300, 1.25], 1.8), function (u, d, t) { return pp() + Z.foot(320, 540, 1.7, { toe: 0 }) + pill(395, 180, 520, 110, "الصباع الكبير", ORANGE, at(u, .6, .5)); }, { tr: "in" });
shot([17, 2], still(380, 300, 1.25), function (u, d, t) { var c = (u % 1.1) / 1.1, k = c < .4 ? ease(c / .4) : 1 - ease((c - .4) / .6); return pp() + Z.foot(320, 540, 1.7, { toe: .5 * k, arc: 1, glow: .4 + .4 * k }) + pill(395, 180, 520, 110, "الصباع الكبير", ORANGE, 1) + chip("كام ثانية", 200, 640, BLUE, at(u, .4, .3)); });
// 18 · once the toe moves, the rest of the body wakes up behind it, bit by bit
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var c = (u % 1) / 1, k = c < .4 ? ease(c / .4) : 1 - ease((c - .4) / .6); return pp() + Z.foot(320, 540, 1.7, { toe: .5 * k, arc: 1, glow: 1 }) + G("", '<path d="M320 560 V760" stroke="' + OLIVE + '" stroke-width="10" stroke-dasharray="18 14" stroke-dashoffset="' + f(-t * 60) + '"/>', at(u, .2, .5)); });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: .6 + .5 * at(u, 1.6, .5), wake: at(u, 0, 2.4) }).svg; }, { tr: "out" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 1.1, brows: "neutral", wake: .6 + .4 * at(u, 0, 1.4) }).svg + check(500, 300, 1, at(u, .8, .5), "#e9e2cf"); });
// 19 · move your eyes left and right, fast: the eyes are among the few muscles still working
var EYE = [320, 360, 1.4];
function eyeClose(t, u, o) { var g = gaze(t), bl = t % 2.1 > 2.0 ? Math.sin((t % 2.1 - 2.0) / .1 * Math.PI) : 0; return LC.eyeFront(EYE[0], EYE[1], EYE[2], Object.assign({ curl: .6, look: [g * 2.2, 0], blink: bl }, o || {})) + arrowH(250, 90, 640, g < 0 ? 1 : .35, ORANGE) + arrowH(390, 550, 640, g > 0 ? 1 : .35, ORANGE); }
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeClose(t, u); }, { tr: "in" });
shot([19, 1], fly(W, [320, 360, 1.3], 1.8), function (u, d, t) { return pp() + eyeClose(t, u) + chip("يمين وشمال", 320, 120, ORANGE, at(u, .1, .3)); });
shot([19, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  var g = gaze(t), B = bedS(t, { eyes: 1.15, look: [g, -.3], brows: "worried", wake: 0, keepHead: 1 }, -30, 600, 1.4);
  return dk() + B.svg + arrowH(B.head[0] - 30, B.head[0] - 110, B.head[1] - 120, g < 0 ? 1 : .35, ORANGE) + arrowH(B.head[0] + 30, B.head[0] + 110, B.head[1] - 120, g > 0 ? 1 : .35, ORANGE) +
    pill(B.head[0] + 6, B.head[1] - 18, 230, 220, "العين شغالة", OLIVE, at(u, .4, .5)) + pill(460, 560, 470, 380, "الجسم مقفول", "#6d6a64", at(u, .9, .5));
}, { tr: "out" });
shot([19, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var g = gaze(t), w = at(u, .4, 1.6), B = bedS(t, { eyes: 1.15, look: [g * (1 - w), -.3], brows: w > .6 ? "neutral" : "worried", wake: w, keepHead: 1 }, -30, 600, 1.4);
  return dk() + B.svg + pill(B.head[0] + 6, B.head[1] - 18, 230, 220, "العين شغالة", OLIVE, 1) + chip("تفوق", 470, 300, OLIVE, at(u, 1.6, .3));
});
// 20 · still stuck? something I tried myself: I close my eyes completely
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried", strain: 1 }).svg + chip("لسه متكتف", 320, 230, "#6d6a64", at(u, .2, .3)); }, { tr: "out" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  var P = PERSON.front({ x: 320, y: 640, s: 1.9, outfit: "casual", face: { eyes: 1, mouth: "smile", brows: "neutral", look: [0, 0], blink: blinkAt(t, 3) }, breath: (Math.sin(t * 1.6) + 1) / 2, head: { tilt: 3 * Math.sin(t * .8) },
    arms: [{ rel: [-10, 150], hand: "relaxed", bend: 1 }, { rel: [10, 150], hand: "relaxed", bend: -1 }] });
  return pp() + P.svg + chip("جربتها بنفسي", 320, 110, ORANGE, at(u, .2, .3));
}, { tr: "fade" });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .7); return pp() + LC.eyeFront(EYE[0], EYE[1], EYE[2], { curl: .6, blink: 1.5 * k }) + chip("بغمّض عيني", 320, 640, OLIVE, at(u, .6, .3)); }, { tr: "in" });
// 21 · while they're open, the brain mixes the dream with the room and draws scary things
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LC.eyeFront(EYE[0], EYE[1], EYE[2], { curl: .6, look: [.3 * Math.sin(t * 1.5), 0], blink: blinkAt(t) }) + chip("مفتوحة", 320, 640, ORANGE, at(u, .2, .3)); }, { tr: "out" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ dream: 1, fear: .5 + .2 * Math.sin(t * 5), eyes: 1 }) + pill(HC[0] + HC[2] * 220, HC[1] + HC[2] * 80, 130, 70, "الحلم", BLUE, at(u, .2, .5)) + pill(HC[0] + HC[2] * 420, HC[1] + HC[2] * 222, 520, 520, "الأوضة", OLIVE, at(u, .6, .5)); }, { tr: "in" });
shot([21, 2], fly(W, [480, 430, 1.3], 1.8), function (u, d, t) { return dk() + bedS(t, { eyes: 1.2, brows: "worried", look: [1, -.4] }, -120, 700).svg + Z.shadowMan(500, 650, 1.35, { k: .3 + .7 * at(u, 0, 1.2) }); }, { tr: "out" });
// 22 · close them? you see nothing… and you wake up right away
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .5); return dk() + bedS(t, { eyes: 1.2 * (1 - k), brows: "neutral" }, -120, 700).svg + Z.shadowMan(500, 650, 1.35, { k: 1 - k }); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LC.eyeFront(EYE[0], EYE[1], EYE[2], { curl: .6, blink: 1.5 }) + G("", '<rect x="0" y="0" width="640" height="786" fill="#0d1220"/>', .55 * at(u, .1, .6)) + chip("ولا حاجة", 320, 640, OLIVE, at(u, .3, .3)); });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, .6); return dk() + bedS(t, { eyes: 1.1 * k, brows: "neutral", mouth: k > .7 ? "smile" : "neutral", wake: .3 + .7 * at(u, 0, 1) }).svg + check(500, 300, 1, at(u, .6, .5), "#e9e2cf"); }, { tr: "out" });
// 23 · many think you can suffocate and die in it. No.
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", chest: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, 1); }, { tr: "fade" });
shot([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", chest: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, 1) + chip("تتخنق وتموت؟", 320, 200, ORANGE, at(u, .1, .3), 26); });
shot([23, 2], still(W[0], W[1], W[2]), function (u, d, t) { var B = bedS(t, { eyes: 1.2, brows: "worried", mouth: "o", chest: 1 }, -60, 620, 2.0); return dk() + B.svg + Z.chestWeight(B.chest[0], B.chest[1] - 6, 1.2, 1) + chip("تتخنق وتموت؟", 320, 200, ORANGE, 1, 26) + cross(320, 200, 1.6, at(u, 0, .5)) + chip("لأ", 320, 330, OLIVE, at(u, .3, .3), 40); });
// 24 · the diaphragm never stops; an episode ends in seconds, two minutes at most
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.chest(320, 400, 1.35, { k: (Math.sin(t * 2.2) + 1) / 2, mark: .6 + .3 * Math.sin(t * 2.2) }) + pill(430, 470, 520, 660, "الحجاب الحاجز", BLUE, at(u, .3, .5)) + pill(220, 330, 120, 170, "الرئة", BLUE, at(u, .7, .5)); }, { tr: "fade" });
function dial(k, t) {   // a stopwatch: the hand sweeps two minutes
  var a = k * Math.PI * 2 - Math.PI / 2, s = '<circle cx="320" cy="400" r="190" fill="#f7f1e3" stroke="' + INK + '" stroke-width="5"/><rect x="300" y="182" width="40" height="22" rx="5" fill="' + INK + '"/>';
  for (var i = 0; i < 60; i++) { var b = i / 60 * Math.PI * 2, r1 = i % 5 ? 172 : 160; s += '<path d="M' + f(320 + Math.cos(b) * r1) + ' ' + f(400 + Math.sin(b) * r1) + ' L' + f(320 + Math.cos(b) * 182) + ' ' + f(400 + Math.sin(b) * 182) + '" stroke="' + INK + '" stroke-width="' + (i % 5 ? 1.5 : 3) + '"/>'; }
  s += '<path d="M320 400 L320 230 A170 170 0 ' + (k > .5 ? 1 : 0) + ' 1 ' + f(320 + Math.cos(a) * 170) + ' ' + f(400 + Math.sin(a) * 170) + ' Z" fill="' + OLIVE + '" opacity=".25"/>';
  return s + '<path d="M320 400 L' + f(320 + Math.cos(a) * 160) + ' ' + f(400 + Math.sin(a) * 160) + '" stroke="' + ORANGE + '" stroke-width="7" stroke-linecap="round"/><circle cx="320" cy="400" r="12" fill="' + ORANGE + '"/>';
}
shot([24, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(.12 * at(u, 0, 1.5), t) + chip("ثواني", 320, 680, ORANGE, at(u, .2, .3)); });
shot([24, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dial(.12 + .88 * at(u, 0, 1.6), t) + chip("دقيقتين بالكتير", 320, 680, ORANGE, at(u, .3, .3)); });
// 25 · what brings it on? too little sleep, late nights, stress, sleeping on your back
function causes(n, u) {
  var s = box(20, 30, 290, 340, Z.clock(145, 160, 1.3, { h: 3 }), n > 0 ? 1 : 0) + box(330, 30, 290, 340, Z.phoneNight(145, 170, 1.3), n > 1 ? (n === 2 ? at(u, 0, .4) : 1) : 0) +
    box(20, 400, 290, 340, Z.worry(145, 330, 1.1), n > 2 ? (n === 3 ? at(u, 0, .4) : 1) : 0) + box(330, 400, 290, 340, Z.sleeper(-10, 230, .62, { eyes: 0 }).svg, n > 3 ? at(u, 0, .4) : 0);
  if (n > 0) s += chip("قلة النوم", 165, 330, ORANGE, 1); if (n > 1) s += chip("السهر", 475, 330, BLUE, 1); if (n > 2) s += chip("التوتر", 165, 700, ORANGE, 1); if (n > 3) s += chip("على ضهرك", 475, 700, OLIVE, at(u, .2, .3));
  return s;
}
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + head({ eyes: 1 }) + q(520, 220, at(u, .1, .3), 150); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + causes(u < .9 ? 1 : 2, u < .9 ? u : u - .9); }, { tr: "fade" });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + causes(3, u); });
shot([25, 3], camPath(W, [[.3, 1.6, [475, 570, 1.6]]]), function (u, d, t) { return pp() + causes(4, u); });
// 26 · bottom line: stay calm, move your toe, move your eyes, then close them, and sleep enough
var TIPS = [["متتخضش", OLIVE], ["حرك صباعك", ORANGE], ["حرك عينك", ORANGE], ["غمّضها", OLIVE], ["نام كفاية", BLUE]];
function tips(i, u0) { var s = ""; for (var k = 0; k < TIPS.length; k++) if (k <= i) s += chip(TIPS[k][0], 350, 482 + k * 62, TIPS[k][1], k === i ? at(u0, 0, .3) : 1, 22) + check(170, 482 + k * 62, .45, k === i ? at(u0, .2, .5) : 1, INK); return s; }
function tipArt(i, t) {
  if (i === 1) { var c = (t % 1.1) / 1.1, k = c < .4 ? ease(c / .4) : 1 - ease((c - .4) / .6); return Z.foot(320, 410, 1.05, { toe: .5 * k, arc: 1, glow: .6 }); }
  if (i === 2) return LC.eyeFront(320, 230, .9, { curl: .6, look: [gaze(t) * 2.2, 0] });
  if (i === 3) return LC.eyeFront(320, 230, .9, { curl: .6, blink: 1.5 });
  if (i === 4) return Z.sleeper(30, 360, .8, { eyes: 0 }).svg;
  var P = PERSON.front({ x: 320, y: 330, s: 1.25, outfit: "casual", face: { eyes: 1, mouth: "smile", blink: blinkAt(t, 3) }, breath: (Math.sin(t * 1.2) + 1) / 2 }); return P.svg;
}
for (var ti = 0; ti < 5; ti++) (function (i) { shot([26, i], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + box(80, 30, 480, 400, G('translate(-80 -30)', tipArt(i, t))) + tips(i, u); }, { tr: "fade" }); })(ti);
// 27 · the oddest: «nightmare» comes from «mare», a spirit believed to sit on sleepers' chests
shot(27, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(320 330) scale(' + f(pop(at(u, .1, .6))) + ')', '<rect x="-230" y="-70" width="460" height="130" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + Z.Tl("Night", -70, 22, 64, INK) + Z.Tl("mare", 110, 22, 64, ORANGE)); });
shot([27, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + G('translate(320 330)', '<rect x="-230" y="-70" width="460" height="130" rx="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/>' + Z.Tl("Night", -70, 22, 64, MUTE) + Z.Tl("mare", 110, 22, 64 * (1 + .12 * at(u, 0, .4)), ORANGE)) + chip("مير", 430, 470, ORANGE, at(u, .3, .3), 28); });
shot([27, 2], still(W[0], W[1], W[2]), function (u, d, t) { var M = bedS(t, { eyes: 0, mouth: "o", brows: "worried" }, -60, 640, 2.0); return dk() + M.svg + Z.mare(M.chest[0], M.chest[1] + 4, 1.6, at(u, .1, .8)); }, { tr: "fade" });
shot([27, 3], fly(W, [260, 470, 1.35], 1.8), function (u, d, t) { var M = bedS(t, { eyes: 0, mouth: "o", brows: "worried" }, -60, 640, 2.0); return dk() + M.svg + Z.mare(M.chest[0], M.chest[1] + 4, 1.6, 1) + chip("Night + Mare", 320, 120, INK, at(u, .3, .3)); });

// ── the hook (lines 0–2): the dark bedroom, full bleed over the intro card (the approved hook preview). He wakes, only
// his eyes move, he strains; the figure walks out of the corner with its shadow on the wall and crouches on his chest,
// facing him. At «إيه الحكاية؟» the frame jerks and freezes and the bumper cuts in (with the record scratch in cues.js).
var HW = 640, HH = 1137, HBX = -20, HBY = 760, HBS = 1.3;
function hseg(t, keys) { for (var i = 1; i < keys.length; i++) if (t <= keys[i][0]) { var a = keys[i - 1], b = keys[i], k = ease((t - a[0]) / (b[0] - a[0])); return a[1].map(function (v, j) { return lerp(v, b[1][j], k); }); } return keys[keys.length - 1][1]; }
function hpulse(t, a, d) { var u = (t - a) / d; return u < 0 || u > 1 ? 0 : Math.sin(u * Math.PI); }
function hookSvg(t, tCut) {
  window.__t = t;
  var L1 = LN[1].start, L2 = LN[2].start, sitAt = L2 + 1.05;
  var eyes = t < .35 ? 0 : t < .6 ? 1.25 * ease((t - .35) / .25) : 1.2;
  var look = hseg(t, [[0, [0, -.3]], [.8, [0, -.4]], [1.2, [-.8, -.3]], [1.7, [-.8, -.2]], [2.0, [.8, -.5]], [2.8, [.8, -.5]], [3.1, [0, -.8]], [3.5, [-.6, -.6]], [3.9, [.4, -.7]], [4.2, [1, -.4]], [9, [1, -.3]]]);
  var strain = t > L1 + .1 ? 1 : 0, sit = ease((t - sitAt) / .4);
  var tw = Math.max(hpulse(t, L1 + .4, .35), hpulse(t, L1 + 1.0, .3), hpulse(t, L1 + 1.6, .35), hpulse(t, L2 + .6, .3));
  var mouth = t > L1 + 1.2 && t < L1 + 2.1 ? "o" : t > sitAt + .25 ? "open" : "neutral";
  var o = { eyes: eyes + (sit > .5 ? .05 : 0), look: look, brows: t > L1 + .1 ? "worried" : "neutral", mouth: mouth, strain: strain + sit, chest: sit,
    breath: sit > 0 ? (Math.sin(t * 7) + 1) / 2 * .4 : undefined, blanketX: 300,
    arms: [{ sh: -3, el: 8, wrist: -30 * tw, hand: tw > .4 ? "open" : "relaxed" }, { sh: 3, el: 10 }] };
  var S = Z.sleeper(HBX + Math.sin(t * 41) * .5 * (strain + sit), HBY, HBS, o);
  var fx = hseg(t, [[0, [600]], [L2, [600]], [sitAt, [400]], [99, [400]]])[0], fk = clamp((t - (L2 - 1.3)) / 1.0) * (1 - sit);
  var walking = t > L2 && t < sitAt, ph = walking ? (t - L2) * 6.5 : 0;
  var fig = Z.walker(fx, 830, 1.55, ph, fk, -1), crouch = Z.croucher(S.chest[0] + 45, S.chest[1] + 8, .95, sit);
  var wall = Z.wallShadow(Z.walker(fx + 80, 790, 2.2, ph, fk, -1) + Z.croucher(S.chest[0] + 175, S.chest[1] - 20, 1.7, sit), 1);
  var room = '<g transform="translate(0 190)">' + Z.room({ corner: 1 }) + '</g>';
  var scene = room + '<g clip-path="url(#hwallclip)">' + wall + '</g>' + S.svg + fig + crouch;
  var hd = S.head, cam;
  if (t < L1) cam = [lerp(280, 250, ease(t / L1)), lerp(700, 690, ease(t / L1)), lerp(1.3, 1.42, ease(t / L1))];
  else if (t < L2) cam = [hd[0] + 70, hd[1] + 10, lerp(2.5, 2.7, ease((t - L1) / (L2 - L1)))];
  else cam = hseg(t, [[L2, [330, 640, 1.2]], [sitAt, [320, 640, 1.2]], [sitAt + .95, [S.chest[0], S.chest[1] - 60, 1.7]], [99, [S.chest[0], S.chest[1] - 60, 1.75]]]);
  var jit = t > tCut - .16 ? Math.sin((t - tCut) * 160) * 6 : 0;
  var tr = 'translate(' + f(HW / 2 + jit) + ' ' + HH / 2 + ') scale(' + cam[2] + ') translate(' + (-cam[0]) + ' ' + (-cam[1]) + ')';
  var dip = Math.max(hpulse(t, L1 - .15, .3), hpulse(t, L2 - .15, .3)), dark = .4 + .15 * clamp((t - sitAt) / 1.0);
  return Z.DEFS + '<defs><clipPath id="hwallclip"><rect x="-400" y="-400" width="1600" height="1230"/></clipPath><radialGradient id="hvig" cx=".5" cy=".5" r=".75"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient>' +
    '<linearGradient id="htop" x1="0" y1="0" x2="0" y2="1"><stop offset=".62" stop-color="#03060f" stop-opacity="0"/><stop offset=".74" stop-color="#03060f" stop-opacity=".8"/><stop offset="1" stop-color="#03060f" stop-opacity=".92"/></linearGradient></defs>' +
    '<g transform="' + tr + '">' + scene + '</g>' +
    '<rect width="640" height="1137" fill="#050a18" opacity="' + dark.toFixed(3) + '"/><rect width="640" height="1137" fill="url(#hvig)"/><rect width="640" height="1137" fill="url(#htop)"/>' +
    '<rect width="640" height="1137" fill="#000" opacity="' + (dip * .85).toFixed(3) + '"/>';
}
var HK = null;
function hookLayer() {
  if (HK) return HK; var intro = document.getElementById("intro");
  HK = document.createElementNS("http://www.w3.org/2000/svg", "svg"); HK.setAttribute("viewBox", "0 0 640 1137");
  HK.style.cssText = "position:absolute;left:0;top:0;width:360px;height:640px"; intro.insertBefore(HK, intro.firstChild);
  var st = document.createElement("style");
  st.textContent = "#intro{background:#050a18}#intro .cat,#intro .r,#introChrome,#introArt{display:none}#intro .logo{color:#cfc6b4}" +
    "#intro .hook{color:#fbf6ea;text-shadow:0 1px 8px #000,0 0 2px #000;top:455px}#intro .hook .k-o{color:#ff9a6c}#intro .hook .k-b{color:#9cc3e6}#intro .hook .en{color:#b9cde0}";
  document.head.appendChild(st); return HK;
}
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) { if (t < LN[4].start - .5) { document.getElementById("panelA").innerHTML = ""; document.getElementById("panelB").innerHTML = ""; } var cut = LN[3].start; hookLayer().innerHTML = hookSvg(Math.min(t, cut), cut); return ""; };
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + '<rect width="180" height="200" fill="#eee5d0"/>' + Z.place(88, 151, .21, Z.headCut(-230, -420, 1, { eyes: 1, awake: .5 + .5 * Math.sin(t * 3) })); };
SCENE.outro = function (svg, u, t) {
  window.__t = t;
  return Z.DEFS + LC.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.place(10, 0, .4, Z.headCut(0, 20, 1, { stem: 1, fear: .7, eyes: 1 })) +
    Z.foot(370, 270, .75, { toe: .25 + .25 * Math.sin(t * 4), arc: 1 }) + LC.eyeFront(510, 130, .5, { curl: .6, look: [gaze(t) * 2.2, 0] }) +
    callout("1", 115, 190, ease(u / .3)) + callout("2", 200, 140, ease(u / .3 - .5)) + callout("3", 400, 40, ease(u / .3 - 1)) + callout("4", 560, 60, ease(u / .3 - 1.5));
};
