// ── «ليه جسمك بيتنفض وإنت بتنام؟» — shots. Drawings in draw.js (HJ.*, traced from real pictures, see ../refs/SOURCES.md),
// people from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then an eased ~1.8 s fly onto the
// part being talked about and back out. The life is in the drawing: the sleeper breathes, the glow pulses, pulses run down
// the nerve, steam rises.
var Z = HJ;
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
// every shot sets the drawing clock so draw.js keeps its life (breath, glow, steam)
function S(n, cam, fn, o) { shot(n, cam, function (u, d, t) { window.__t = t; return fn(u, d, t); }, o); }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function bubble(x, y, txt, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<path d="M-110 -50 h220 a20 20 0 0 1 20 20 v60 a20 20 0 0 1 -20 20 h-150 l-40 40 l10 -40 h-40 a20 20 0 0 1 -20 -20 v-60 a20 20 0 0 1 20 -20z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + T(txt, 0, 18, 40, ORANGE, 800)); }
function zzz(x, y, t) { var s = ""; for (var i = 0; i < 3; i++) { var p = (t * .4 + i / 3) % 1; s += G("", T("z", x + p * 40 + i * 4, y - p * 90, 24 * (.6 + .6 * p), BLUE, 800), Math.sin(p * Math.PI)); } return s; }
function beat(x, y, t) { var g = "", c = (t * 2.2) % 1; [1, -1].forEach(function (d) { for (var i = 0; i < 2; i++) { var r = 62 + i * 16 + c * 8; g += '<path d="M' + f(x + d * r * .7) + ' ' + f(y - r * .7) + ' Q' + f(x + d * r * 1.05) + ' ' + f(y) + ' ' + f(x + d * r * .7) + ' ' + f(y + r * .7) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + f(1 - c * .6) + '"/>'; } }); return g; }
function hb(t) { var c = (t * 2.2) % 1; return c < .15 ? Math.sin(c / .15 * Math.PI) : 0; }
// the bed scenes: drifting off / the jerk (with a quick settle back)
var BED = [320, 600, 1.15];
function bed(t, o) { return Z.bedScene(BED[0], BED[1], BED[2], o).svg; }
function jerkK(u, u0) { var x = u - u0; return x < 0 ? 0 : x < .12 ? x / .12 : x < .6 ? 1 : Math.max(.7, 1 - (x - .6) * .5); }
// the brain cut, the switch, the leg
var BR = [320, 380, 1.12];
function brain(o) { return Z.brain(BR[0], BR[1], BR[2], o); }
function bp(p) { return Z.brainPt(BR[0], BR[1], BR[2], p); }
function legR(t, o) { return Z.legCut(330, 300, 1.0, o); }
// the staircase and a man on its first step
function stairMan(t, wob) {
  var o = { s: .62, dir: 1, lean: -14 * wob, breath: (Math.sin(t * 1.5) + 1) / 2, legs: [{ hip: 20 * wob, knee: 30 * wob, ankle: 0 }, { hip: -8 * wob, knee: 6 }], arms: [{ sh: 70 * wob + 4, el: 20, hand: wob > .3 ? "open" : "relaxed" }, { sh: -40 * wob - 4, el: 10 + 10 * (1 - wob), hand: wob > .3 ? "open" : "relaxed" }],
    face: { eyes: wob > .3 ? 1.3 : .35, brows: wob > .3 ? "raised" : "neutral", mouth: wob > .3 ? "o" : "neutral" } };
  o.x = 170; o.y = PERSON.sideHipY(o, 300); return PERSON.side(o).svg + (wob > .3 ? Z.motion(250, 230, -.6, 3, 24) : "");
}
function stairsAll(t, wob) { return Z.stairs(40, 300, 1.15) + stairMan(t, wob); }
// the chair: he sits, then the chair slides out and he drops, arms out, every muscle tight
function chairScene(t, k) {
  var cx = lerp(210, 410, ease(k)), sitY = 560 + 40 * ease(clamp((k - .35) / .65)), J = ease(clamp(k * 2));
  var o = { x: 290, y: sitY, s: .9, dir: -1, lean: lerp(4, -14, J), breath: (Math.sin(t * 1.5) + 1) / 2, legs: [{ hip: lerp(84, 108, J), knee: lerp(84, 70, J), ankle: 0 }, { hip: lerp(92, 116, J), knee: lerp(90, 80, J), ankle: 6 }],
    arms: [{ sh: lerp(10, 70, J), el: lerp(50, 14, J), hand: J > .3 ? "open" : "relaxed" }, { sh: lerp(6, 40, J), el: lerp(40, 20, J), hand: J > .3 ? "open" : "relaxed" }],
    face: { eyes: J > .3 ? 1.3 : 1, brows: J > .3 ? "raised" : "neutral", mouth: J > .3 ? "o" : "neutral" } };
  return '<path d="M40 690 H610" stroke="' + INK + '" stroke-width="2.4"/>' + Z.chair(cx, 690, 1.3, 0) + (k > .05 && k < 1 ? '<path d="M' + f(cx - 38) + ' 600 h-40 M' + f(cx - 38) + ' 620 h-56 M' + f(cx - 38) + ' 640 h-40" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' : "") +
    PERSON.side(o).svg + (J > .3 ? Z.motion(240, 330, -2.2, 3, 30) + Z.motion(330, 330, -.9, 3, 30) : "");
}
// the dream bubble over the sleeper: a curb, a man walking off it
function dream(t, k, step) {
  var w = PERSON.walkPose(t * 5, 1), wo = { x: lerp(200, 372, step), y: 300 - 86 + 30 * clamp((step - .8) * 5), s: .5, dir: 1, lean: step > .8 ? 16 : 0, legs: step > .8 ? [{ hip: 30, knee: 10, ankle: -10 }, { hip: -20, knee: 40 }] : w.legs, arms: step > .8 ? [{ sh: 90, el: 10, hand: "open" }, { sh: 60, el: 20, hand: "open" }] : w.arms,
    face: { eyes: step > .8 ? 1.3 : 1, brows: step > .8 ? "raised" : "neutral", mouth: step > .8 ? "o" : "neutral" } };
  if (step <= .8) wo.y = PERSON.sideHipY(wo, 300);
  var inner = '<ellipse cx="320" cy="230" rx="290" ry="200" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><clipPath id="drb"><ellipse cx="320" cy="230" rx="286" ry="196"/></clipPath><g clip-path="url(#drb)">' + Z.curb(40, 300, 1.0, 560) + PERSON.side(wo).svg + '</g>';
  return '<circle cx="210" cy="470" r="14" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2" opacity="' + f(clamp(k * 3)) + '"/><circle cx="180" cy="505" r="8" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2" opacity="' + f(clamp(k * 3)) + '"/>' +
    G('translate(320 330) scale(' + f(pop(k)) + ') translate(-320 -330)', inner);
}
function bedLow(t, o) { return Z.bedScene(320, 730, .9, o).svg; }
// the triggers, 2×2 with the worried face in the middle
function triggers(t, n) {
  var s = "";
  if (n > 0) s += Z.coffeeCup(130, 230, 1.1) + Z.teaGlass(510, 240, 1.2) + T("قهوة", 130, 290, 22, INK, 800) + T("شاي", 510, 290, 22, INK, 800);
  if (n > 1) s += PERSON.head([320, 390], 1.8, 3 * Math.sin(t * 1.3), { face: { eyes: 1.15, brows: "worried", mouth: "frown", look: [.3 * Math.sin(t), -.3] } }, PERSON.colors) + T("قلق", 320, 515, 22, INK, 800);
  if (n > 2) s += Z.nightPhone(130, 560, .85, "2:47") + T("سهر", 130, 730, 22, INK, 800);
  if (n > 3) s += Z.dumbbell(510, 580 - 20 * Math.abs(Math.sin(t * 2.2)), 1.2, -20) + T("تمرين تقيل", 510, 730, 22, INK, 800);
  return s;
}
function clock(x, y, r, hr, mn) {
  var s = '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r + 8) + '" fill="#8a6a4a" stroke="' + INK + '" stroke-width="2.4"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; s += '<path d="M' + f(x + Math.sin(a) * r * .82) + ' ' + f(y - Math.cos(a) * r * .82) + ' L' + f(x + Math.sin(a) * r * .94) + ' ' + f(y - Math.cos(a) * r * .94) + '" stroke="' + INK + '" stroke-width="' + (i % 3 ? 2 : 4) + '"/>'; }
  var ah = (hr % 12 + mn / 60) / 12 * Math.PI * 2, am = mn / 60 * Math.PI * 2;
  return s + '<path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + Math.sin(ah) * r * .5) + ' ' + f(y - Math.cos(ah) * r * .5) + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><path d="M' + f(x) + ' ' + f(y) + ' L' + f(x + Math.sin(am) * r * .78) + ' ' + f(y - Math.cos(am) * r * .78) + '" stroke="' + INK + '" stroke-width="3.5" stroke-linecap="round"/><circle cx="' + f(x) + '" cy="' + f(y) + '" r="5" fill="' + ORANGE + '"/>';
}
function calendar(x, y, n) { var g = '<rect x="' + (x - 110) + '" y="' + (y - 120) + '" width="220" height="240" rx="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/><rect x="' + (x - 110) + '" y="' + (y - 120) + '" width="220" height="50" rx="10" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.4"/>' + T("كل ليلة", x, y - 84, 24, "#fbf8f1", 800);
  for (var i = 0; i < 20; i++) { var cx = x - 84 + (i % 5) * 42, cy = y - 40 + Math.floor(i / 5) * 40; g += '<rect x="' + (cx - 16) + '" y="' + (cy - 16) + '" width="32" height="32" fill="none" stroke="#c9bfa8" stroke-width="1.4"/>' + (i < n ? '<path d="M' + (cx - 10) + ' ' + (cy - 10) + ' L' + (cx + 10) + ' ' + (cy + 10) + ' M' + (cx + 10) + ' ' + (cy - 10) + ' L' + (cx - 10) + ' ' + (cy + 10) + '" stroke="' + ORANGE + '" stroke-width="3"/>' : ""); } return g; }
function doctor(t) { return PERSON.front({ x: 420, y: 520, s: .95, outfit: "doctor", legs: "stand", breath: (Math.sin(t * 1.4) + 1) / 2, arms: [{ rel: [-150, -40], hand: "point", straight: true }, { rel: [26, 150], hand: "relaxed" }], head: { turn: -.35 }, face: { eyes: 1, mouth: "smile", look: [-.6, 0] } }).svg; }
function people(k, t) { var s = ""; for (var i = 0; i < 10; i++) { var x = 70 + (i % 5) * 125, y = 400 + Math.floor(i / 5) * 200, on = i < 7 && k > i / 10;
  s += G("", PERSON.front({ x: x, y: y, s: .32, vol: false, outfit: { base: "home", colors: on ? { shirt: "#e08a5f", shirtD: "#bd552f" } : { shirt: "#c9c1b0", shirtD: "#a89f8c" } }, breath: (Math.sin(t * 1.5 + i) + 1) / 2, face: { eyes: on ? 1.25 : .9, brows: on ? "raised" : "neutral", mouth: on ? "o" : "neutral" } }).svg, on ? 1 : .55); } return s; }

// 4 · «فاكر سلم النوم؟ النفضة بتحصل على أول درجة» — the staircase from «القيلولة», a man on its first step
S(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + stairsAll(t, 0) + label(330, 600, 330, 690, "سلم النوم", OLIVE, at(u, .3, .5), 24); }, { tr: "fade" });
S([4, 1], fly(W, [200, 300, 1.5], 1.8), function (u, d, t) { return pp() + stairsAll(t, 0) + label(130, 340, 90, 130, "أول درجة", ORANGE, at(u, .8, .5), 24); });
S([4, 2], still(200, 300, 1.5), function (u, d, t) { return pp() + stairsAll(t, at(u, .1, .25) * (1 - .3 * at(u, 1, .8))) + label(130, 340, 90, 130, "أول درجة", ORANGE, 1, 24); });
// 5 · «طب إيه اللي بيحصل في الثواني دي؟» — the brain cut fades in, a question mark
S(5, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + brain({}) + q(560, 180, at(u, .4, .3)); }, { tr: "fade" });
// 6 · a switch inside the brain, between awake and asleep
S(6, still(W[0], W[1], W[2]), function (u, d, t) { var a = bp([238, 306]), b = bp([300, 340]);
  return pp() + brain({ hi: ["stem"] }) + Z.rocker(540, 150, .85, 0) + label(b[0], b[1], 470, 690, "جذع المخ: الصحيان", ORANGE, at(u, .3, .5), 22) + label(a[0], a[1], 150, 640, "تحت المهاد: النوم", BLUE, at(u, 1.0, .5), 22); });
S([6, 1], fly(W, [400, 300, 1.45], 1.8), function (u, d, t) { var a = bp([238, 306]), b = bp([300, 340]);
  return pp() + brain({ hi: ["stem", "switch"] }) + Z.rocker(540, 150, .85, 0) + label(b[0], b[1], 470, 690, "جذع المخ: الصحيان", ORANGE, 1, 22) + label(a[0], a[1], 150, 640, "تحت المهاد: النوم", BLUE, 1, 22); });
// 7 · it flips to sleep, and the muscles let go at once
S(7, still(400, 300, 1.45), function (u, d, t) { var k = at(u, .3, .4), a = bp([238, 306]);
  return pp() + brain({ hi: k > .5 ? ["switch"] : ["stem", "switch"] }) + Z.rocker(540, 150, .85, k) + label(a[0], a[1], 150, 640, "تحت المهاد: النوم", BLUE, 1, 22); });
S([7, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = clamp(.55 + u / d * .45);
  return pp() + legR(t, { relax: at(u, .2, 1) }) + Z.emg(60, 560, 520, 120, k) + T("شد العضلات", 320, 520, 22, ORANGE, 800) + label(180, 262, 140, 130, "عضلة الفخد", ORANGE, at(u, .2, .5), 22) + label(420, 340, 470, 450, "عضلة السمانة", ORANGE, at(u, .5, .5), 22); }, { tr: "fade" });
// 8 · «طب وليه بتتنفض؟»
S(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + legR(t, { relax: 1 }) + Z.emg(60, 560, 520, 120, 1) + T("شد العضلات", 320, 520, 22, ORANGE, 800) + q(560, 200, at(u, .1, .3)); });
// 9 · part of the brain still awake feels the muscles let go and thinks you're falling
S(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + brain({}); }, { tr: "fade" });
S([9, 1], fly(W, [330, 420, 1.4], 1.8), function (u, d, t) { var a = bp([300, 330]); return pp() + brain({ awake: at(u, .2, .8) }) + label(a[0], a[1], 140, 690, "جزء لسه صاحي", ORANGE, at(u, .8, .5), 24); });
S([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + legR(t, { relax: 1 }) + Z.emg(60, 560, 520, 120, 1) + T("شد العضلات", 320, 520, 22, ORANGE, 800); }, { tr: "fade" });
S([9, 3], fly(W, [320, 560, 1.5], 1.8), function (u, d, t) { return pp() + legR(t, { relax: 1 }) + Z.emg(60, 560, 520, 120, 1) + T("شد العضلات", 320, 520, 22, ORANGE, 800) + chip("سابت فجأة", 470, 470, BLUE, at(u, .4, .3)); });
S([9, 4], still(W[0], W[1], W[2]), function (u, d, t) { var a = bp([300, 330]); return pp() + brain({ awake: 1 }) + label(a[0], a[1], 140, 690, "جزء لسه صاحي", ORANGE, 1, 24) + bubble(470, 110, "بقع!!", at(u, .1, .3)); }, { tr: "fade" });
// 10 · it fires an emergency signal to every muscle: hold on!
function sig(u, t, s0) { return Z.brain(200, 180, .62, { hi: ["motor"], signal: clamp(s0 + u * .5) }) + '<path d="M200 352 C200 440 90 470 60 560" stroke="#c79e2a" stroke-width="6" fill="none"/><path d="M200 352 C200 440 90 470 60 560" stroke="' + ORANGE + '" stroke-width="3" fill="none" stroke-dasharray="6 6" stroke-dashoffset="' + f(-t * 40) + '"/>'; }
S(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sig(u, t, .2) + Z.legCut(330, 560, .95, { relax: 1 }) + chip("إشارة طوارئ", 470, 70, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
S([10, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sig(u, t, .9) + Z.legCut(330, 560, .95, { signal: clamp(u / 1.2), tense: at(u, .8, .3) }) + chip("إشارة طوارئ", 470, 70, ORANGE, 1); });
S([10, 2], fly(W, [330, 540, 1.3], 1.8), function (u, d, t) { return pp() + sig(u, t, 1) + Z.legCut(330, 560, .95, { tense: 1, signal: .6 + .4 * ((u * .8) % 1) }) + chip("امسك نفسك!", 470, 400, ORANGE, at(u, .1, .3), 30) + label(315, 590, 520, 700, "العضلات بتنقبض", ORANGE, at(u, .5, .5), 22); });
// 11 · like when a chair slides out from under you
S(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chairScene(t, 0); }, { tr: "fade" });
S([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chairScene(t, at(u, .15, .6)); });
// 12 · it's called the hypnic jerk, up to 70% of people
S(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bed(t, { jerk: jerkK(u, .2) }) + chip("نفضة النوم", 320, 160, ORANGE, at(u, .4, .3), 30); }, { tr: "fade" });
S([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + people(at(u, .1, 1.2), t) + bigNumAt(u); }, { tr: "fade" });
S([12, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + people(1, t) + bigNumAt(9); });
function bigNumAt(u) { var n = Math.round(70 * at(u, .1, 1.2)); return '<text x="320" y="230" text-anchor="middle" dir="ltr" style="font:700 120px \'Noto Serif\';fill:' + ORANGE + '">' + n + '%</text>'; }
// 13 · the link-in-bio hook: the jerk scene blurs, the phone comes up, the finger taps the link
S(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(bed(t, { jerk: .7 }), u, { phase: "in" }); });
// 14 · back: the blur clears. «طب ليه ساعات بتحس إنك بتقع فعلاً؟»
S(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(bed(t, { k: 1 }), u, { phase: "out" }); });
S([14, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bed(t, { k: 1 }) + zzz(470, 200, t); });
S([14, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bed(t, { jerk: jerkK(u, .3) }) + q(520, 200, at(u, .4, .3)); });
// 15 · the brain starts dreaming early and dresses it up as a short dream: a step, a curb, a fall
S(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bedLow(t, { k: 1 }) + brainGlowSmall(t) + dream(t, at(u, .5, .6), 0); }, { tr: "fade" });
function brainGlowSmall(t) { return ""; }
S([15, 1], fly(W, [320, 250, 1.12], 1.8), function (u, d, t) { return pp() + bedLow(t, { k: 1 }) + dream(t, 1, clamp(u / 2.4) * .8); });
S([15, 2], still(320, 250, 1.12), function (u, d, t) { return pp() + bedLow(t, { k: 1 }) + dream(t, 1, .8) + chip("سلمة", 480, 110, OLIVE, at(u, 0, .3)); });
S([15, 3], still(320, 250, 1.12), function (u, d, t) { return pp() + bedLow(t, { k: 1 }) + dream(t, 1, .82) + chip("رصيف", 480, 110, OLIVE, at(u, 0, .3)); });
S([15, 4], fly([320, 250, 1.12], W, 1.4), function (u, d, t) { return pp() + bedLow(t, { jerk: jerkK(u, .2) }) + dream(t, 1 - at(u, .3, .4), 1) + chip("وقعة!", 480, 110, ORANGE, at(u, 0, .3)); });
// 16 · «طب إيه اللي بيزوّدها؟»
S(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bed(t, { k: 1 }) + zzz(470, 200, t) + q(320, 200, at(u, .1, .3)); }, { tr: "fade" });
// 17 · coffee and tea at night, stress, staying up, a hard workout
S(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + triggers(t, 1); }, { tr: "fade" });
S([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + triggers(t, 2); });
S([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + triggers(t, 3); });
S([17, 3], fly(W, [480, 560, 1.5], 1.8), function (u, d, t) { return pp() + triggers(t, 4); });
// 18 · all of them keep the brain on alert, not wanting to let go
S(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + brain({ hi: ["stem", "cortex"], awake: .8 }) + Z.rocker(540, 150, .85, .5 + .4 * Math.sin(t * 6)) + chip("متحفز", 150, 120, ORANGE, at(u, .3, .3)); }, { tr: "fade" });
S([18, 1], fly(W, [520, 170, 1.8], 1.8), function (u, d, t) { return pp() + brain({ hi: ["stem"], awake: .8 }) + Z.rocker(540, 150, .85, .5 + .4 * Math.sin(t * 6)) + chip("متحفز", 150, 120, ORANGE, 1); });
// 19 · people panic: a heart or nerve problem? No — it's completely normal
S(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bed(t, { jerk: jerkK(u, .1) }) + Z.heart(560, 150, .55, hb(t)) + beat(560, 150, t); }, { tr: "out" });
S([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.heart(180, 300, 1.6, hb(t)) + Z.neuron(420, 300, .9); }, { tr: "fade" });
S([19, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.heart(180, 300, 1.6, hb(t)) + Z.neuron(420, 300, .9) + cross(180, 300, 2.4, at(u, 0, .5)) + cross(450, 300, 2.4, at(u, .2, .5)); });
S([19, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.heart(180, 300, 1.6, hb(t)) + Z.neuron(420, 300, .9) + cross(180, 300, 2.4, 1) + cross(450, 300, 2.4, 1) + chip("دي حاجة طبيعية جداً", 320, 600, OLIVE, at(u, .1, .3), 26) + check(320, 690, 1.4, at(u, .4, .4), OLIVE); });
// 20 · unless it's every night and keeps waking you: then see a doctor
S(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calendar(320, 360, Math.floor(20 * at(u, .1, 1.4))); }, { tr: "fade" });
S([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bed(t, { jerk: jerkK(u, .1) }) + chip("بتصحّيك", 320, 160, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
S([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + calendar(150, 280, 20) + doctor(t); }, { tr: "fade" });
// 21 · bottom line: the brain flips to sleep, the muscles let go, an awake part reads it as a fall and pulls you back
S(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + brain({ hi: ["switch"] }) + Z.rocker(540, 150, .85, 0) + callout("1", 80, 80, at(u, .1, .3), 24); }, { tr: "fade" });
S([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + brain({ hi: ["switch"] }) + Z.rocker(540, 150, .85, at(u, .1, .4)) + callout("1", 80, 80, 1, 24); });
S([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + legR(t, { relax: 1 }) + Z.emg(60, 560, 520, 120, 1) + callout("2", 80, 80, at(u, .1, .3), 24); }, { tr: "fade" });
S([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { var a = bp([300, 330]); return pp() + brain({ awake: 1 }) + bubble(470, 110, "بقع!!", at(u, .2, .3)) + callout("3", 80, 80, at(u, .1, .3), 24) + label(a[0], a[1], 140, 690, "جزء لسه صاحي", ORANGE, 1, 24); }, { tr: "fade" });
S([21, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bed(t, { jerk: jerkK(u, .05) }) + callout("4", 80, 80, at(u, .1, .3), 24); }, { tr: "fade" });
// 22 · to cut it down: no coffee after the afternoon, sleep at a fixed time
S(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.coffeeCup(200, 400, 1.6) + clock(470, 330, 90, 4, 0); }, { tr: "fade" });
S([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.coffeeCup(200, 400, 1.6) + clock(470, 330, 90, 4, 0) + cross(200, 340, 2.6, at(u, .1, .5)) + chip("بعد العصر", 470, 480, ORANGE, at(u, .3, .3)); });
S([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bed(t, { k: 1 }) + zzz(470, 200, t) + clock(150, 160, 70, 11, 0) + chip("ميعاد ثابت", 380, 120, OLIVE, at(u, .2, .3)) + check(520, 200, 1.2, at(u, .5, .4), OLIVE); }, { tr: "fade" });
// 23 · the odd fact: the same family as hiccups — both a sudden twitch of a muscle
S(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + bed(t, { jerk: jerkK(u, .3) }); }, { tr: "fade" });
S([23, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.chestCut(320, 400, 1.35, 0) + label(170, 320, 110, 160, "الرئة", "#b0605c", at(u, .3, .5), 22) + label(250, 430, 500, 700, "الحجاب الحاجز", ORANGE, at(u, .6, .5), 22); }, { tr: "fade" });
function hic(u) { var c = (u % 1.2) / 1.2; return c < .1 ? c / .1 : c < .3 ? 1 - (c - .1) / .2 : 0; }
S([23, 2], fly(W, [320, 470, 1.4], 1.8), function (u, d, t) { var k = hic(u); return pp() + Z.chestCut(320, 400, 1.35, k) + label(250, 430 + 34 * k * 1.35, 500, 700, "الحجاب الحاجز", ORANGE, 1, 22) + (k > .5 ? chip("هِك!", 320, 100, ORANGE, 1, 30) : ""); });
S([23, 3], still(320, 470, 1.4), function (u, d, t) { var k = hic(u + .6); return pp() + Z.chestCut(320, 400, 1.35, k) + chip("انقباض مفاجئ", 320, 270, ORANGE, at(u, .1, .3), 26); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS, l1 = LN[1];
  if (li === 0) s += Z.bedScene(304, 560, 1.1, { k: clamp(.4 + t / 2.4) }).svg + zzz(440, 200, t);
  else if (li === 1) { var u = t - l1.start; s += Z.bedScene(304, 560, 1.1, { jerk: jerkK(u, .35) }).svg; }
  else s += Z.bedScene(304, 560, 1.1, { jerk: .75 }).svg + Z.heart(540, 150, .55, hb(t)) + beat(540, 150, t);
  return s;
};
SCENE.bumper = function (u, t) { window.__t = t; var c = (t % 1.6) / 1.6; return Z.DEFS + Z.bedScene(90, 205, .3, { jerk: c > .6 && c < .85 ? 1 : 0, k: 1 }).svg; };
SCENE.outro = function (svg, u, t) {
  window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.brain(130, 130, .42, { hi: ["switch"], awake: .6 }) + Z.legCut(420, 200, .5, { tense: .6 }) + Z.rocker(330, 70, .38, 1) +
    callout("1", 40, 40, ease(u / .3)) + callout("2", 470, 120, ease(u / .3 - .5)) + callout("3", 200, 250, ease(u / .3 - 1)) + callout("4", 560, 250, ease(u / .3 - 1.5));
};
