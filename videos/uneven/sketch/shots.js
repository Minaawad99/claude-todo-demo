// ── «ليه واحدة أوطى من التانية؟» — shots. Drawings in draw.js (UV.*, traced from Gray's Anatomy and real photos, see
// ../refs/SOURCES.md), people from the shared person kit. Camera: the «طب إزاي؟» move — still on a drawing, an eased ~1.8 s
// fly onto the part being talked about, and back out. Life: the testes breathe and sway, blood runs, steam rises, sperm swim.
var Z = UV, ZC = Z.C, MUTEC = "#6d6a64", PURP = "#6b5aa0";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function sw(t) { return [2.2 * Math.sin(t * 1.3), 2.2 * Math.sin(t * 1.3 + .7)]; }               // the pair sways a little
function pr(t, o, x, y, s) { return Z.pair(x || 320, y || 440, s || 1.15, Object.assign({ tags: 1, swing: sw(t) }, o || {})); }
function arrowV(x, y1, y2, col, k) { if (k != null && k <= 0) return ""; return G("", Z.line([[x, y1], [x, y2]], col, 4) + '<path d="M' + (x - 9) + ' ' + (y2 + (y2 > y1 ? -12 : 12)) + ' L' + x + ' ' + y2 + ' L' + (x + 9) + ' ' + (y2 + (y2 > y1 ? -12 : 12)) + '" stroke="' + col + '" stroke-width="4" fill="none"/>', k == null ? 1 : clamp(k)); }
function meas(x, y1, y2, txt, col, k, left) { k = clamp(k); if (k <= 0) return ""; var ym = lerp(y1, y2, k);
  return Z.line([[x, y1], [x, ym]], col, 2.6) + Z.line([[x - 10, y1], [x + 10, y1]], col, 2.6) + (k > .95 ? Z.line([[x - 10, y2], [x + 10, y2]], col, 2.6) + chip(txt, x + (left ? -62 : 62), (y1 + y2) / 2 + 6, col, at(k, .95, .05)) : ""); }
function air(x, y0, h, t, k) { var s = ""; for (var i = 0; i < 4; i++) { var u = (t * .45 + i / 4) % 1, yy = y0 + h - u * h; s += '<path d="' + Z.CR([[x - 10, yy + 30], [x + 8, yy + 15], [x - 8, yy], [x + 10, yy - 15]], false) + '" stroke="' + BLUE + '" stroke-width="3" fill="none" stroke-linecap="round" opacity="' + f(k * Math.sin(u * Math.PI)) + '"/>'; } return s; }
// the man, front and walking
function manF(t, o) { return PERSON.front(Object.assign({ x: 300, y: 400, s: 1.38, outfit: "casual", breath: (Math.sin(t * 2) + 1) / 2, face: { mouth: "neutral", look: [.2 * Math.sin(t * .4), 0], eyes: (t % 3.9) > 3.75 ? .1 : 1 } }, o || {})).svg; }
function manWalk(t, x, s, floor) { var ph = t * 5.2, o = Object.assign({ x: x, s: s, dir: 1, outfit: "casual", lean: 3, breath: .5, face: { mouth: "neutral" }, head: { tilt: 2 * Math.sin(ph * 2) } }, PERSON.walkPose(ph, 1)); o.y = PERSON.sideHipY(o, floor); return PERSON.side(o).svg; }
function ground(t, y) { var s = Z.line([[-100, y], [740, y]], INK, 2.4); for (var i = 0; i < 12; i++) { var x = ((i * 80 - t * 150) % 960 + 960) % 960 - 160; s += Z.line([[x, y + 14], [x + 40, y + 14]], "#b8ad96", 2); } return s; }
// a 10×10 dot chart: n of 100 in orange (flat, a chart)
function dots(x, y, n, k) { var s = '<g data-flat="1">'; for (var i = 0; i < 100; i++) { var c = i % 10, r = Math.floor(i / 10), on = i < n * clamp(k); s += '<circle cx="' + (x + c * 30) + '" cy="' + (y + r * 30) + '" r="11" fill="' + (on ? ORANGE : "#d8cdb6") + '" stroke="' + INK + '" stroke-width="1.2"/>'; } return s + '</g>'; }
// two marble ovals as a sculptor would carve them: the left lower AND bigger (the Greek mistake)
function marblePair(x, y, s, big) { var o = '<rect x="-120" y="-110" width="240" height="220" fill="#e9e4da"/>';
  o += Z.solid(Z.ell(-40, -14, 36, 50, -10, 28), "url(#uvmarb)", 2.4) + Z.solid(Z.ell(40, 16, 36 * big, 50 * big, 12, 28), "url(#uvmarb)", 2.4);
  o += Z.line([[-30, -60], [-10, -10]], "#b6ada0", .9) + Z.line([[50, -20], [30, 40]], "#b6ada0", .9); return Z.place(x, y, s, o); }

// 4 · «طب ليه ميبقوش جنب بعض بالظبط؟»
shot(4, still(320, 400, 1.05), function (u, d, t) { return pp() + pr(t, { sac: 1 }) + q(560, 300, at(u, .2, .3)); }, { tr: "fade" });
// 5 · every step, run, sit: they'd knock together
shot(5, still(W[0], W[1], W[2]), function (u, d, t) {
  var step = Math.abs(Math.sin(t * 5.2)); return pp() + ground(t, 700) + manWalk(t, 210, 1.25, 700) + '<path d="M215 430 L400 330" stroke="' + ORANGE + '" stroke-width="2" stroke-dasharray="6 5"/>' +
    inset(470, 230, 150, Z.pair(0, 50, .62, { drop: 0, collide: step }), at(u, .2, .4));
});
shot([5, 1], fly([320, 420, 1.0], [320, 440, 1.35], 1.8), function (u, d, t) { var c = Math.pow(Math.abs(Math.sin(t * 4.5)), 3); return pp() + pr(t, { drop: 0, collide: c }) + chip("هيتخبطوا", 320, 120, ORANGE, at(u, .2, .3), 26); }, { tr: "in" });
// 6 · scientists think one sits higher, so they slide past
shot(6, still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { drop: 0 }) + chip("العلماء بيرجحوا", 320, 110, OLIVE, at(u, .1, .3)); }, { tr: "out" });
shot([6, 1], still(320, 420, 1.0), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + pr(t, { drop: 34 * k }) + arrowV(110, 430, 360, OLIVE, at(u, .2, .4)) + arrowV(530, 440, 510, ORANGE, at(u, .2, .4)); });
shot([6, 2], still(320, 420, 1.0), function (u, d, t) { var k = .5 + .5 * Math.sin(t * 3); return pp() + pr(t, { drop: 34, gap: lerp(112, 86, k) }) + '<path d="M120 300 L180 340 M520 300 L460 340" stroke="' + ORANGE + '" stroke-width="5"/>'; });
shot([6, 3], fly([320, 420, 1.0], [320, 450, 1.4], 1.8), function (u, d, t) { var k = .5 + .5 * Math.sin(t * 3); return pp() + pr(t, { drop: 34, gap: lerp(112, 86, k) }) + check(320, 640, .8, at(u, .6, .5), OLIVE); });
// 7 · two cars on a narrow street: one goes up on the curb
shot(7, still(320, 430, 1.0), function (u, d, t) { return pp() + Z.cars(320, 520, .95, { jam: 1 }); }, { tr: "fade" });
shot([7, 1], fly([320, 430, 1.0], [380, 560, 1.4], 1.8), function (u, d, t) { return pp() + Z.cars(320, 520, .95, { up: at(u, .2, 1.4) }) + label(470, 640, 520, 330, "الرصيف", BLUE, at(u, 1.4, .5), 24); });
shot([7, 2], fly([380, 560, 1.4], [320, 430, 1.0], 1.8), function (u, d, t) { return pp() + Z.cars(320, 520, .95, { up: 1 }) + check(320, 130, .9, at(u, .3, .5), OLIVE); });
// 8 · «طب ليه الشمال بالذات هي اللي تحت؟»
shot(8, fly([320, 400, 1.0], [400, 450, 1.35], 1.8), function (u, d, t) { var g = .5 + .5 * Math.sin(t * 4); return pp() + '<circle cx="388" cy="480" r="' + f(80 + 6 * g) + '" fill="' + ORANGE + '" opacity=".14"/>' + pr(t, { sac: 1 }) + q(560, 300, at(u, .2, .3)); }, { tr: "fade" });
// 9 · the spermatic cord is a bit longer on the left
shot(9, still(320, 393, 1.0), function (u, d, t) { return pp() + pr(t, { drop: 44 }, 320, 520, 1.05); }, { tr: "out" });
shot([9, 1], fly([320, 393, 1.0], [400, 300, 1.6], 1.8), function (u, d, t) { return pp() + pr(t, { drop: 44 }, 320, 520, 1.05) + label(404, 260, 520, 150, "الحبل المنوي", OLIVE, at(u, .6, .5), 22) + label(392, 300, 520, 360, "الوريد", BLUE, at(u, 1.2, .5), 20) + label(400, 320, 270, 400, "الشريان", ART2, at(u, 1.5, .5), 20); });
var ART2 = "#c0453a";
shot([9, 2], fly([400, 300, 1.6], [320, 393, 1.0], 1.8), function (u, d, t) { return pp() + pr(t, { drop: 44 }, 320, 520, 1.05) + meas(80, 170, 466, "أقصر", MUTEC, at(u, .4, 1)) + meas(560, 170, 512, "أطول", ORANGE, at(u, .9, 1), 1); });
// 10–11 · the link-in-bio hook over the pair, then back
function scene10(t) { return pp() + pr(t, { drop: 44 }, 320, 520, 1.05); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(scene10(t), u, { phase: "in" }); });
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(scene10(t), u, { phase: "out" }); });
shot([11, 1], still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { sac: 1 }) + chip("سبب تاني أهم", 320, 110, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
// 12 · «طب ليه أصلاً برّه الجسم؟»
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t) + q(540, 260, at(u, .2, .3)); }, { tr: "fade" });
// 13 · sperm need a temperature 3 degrees lower than the body
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + '<circle cx="320" cy="393" r="300" fill="#f3ecdc" stroke="' + INK + '" stroke-width="3"/>' + Z.sperm(330, 393, 2.2, { n: 7 }) + label(300, 380, 180, 150, "حيوانات منوية", OLIVE, at(u, .3, .5), 24); }, { tr: "fade" });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t) + Z.thermo(560, 393, .8, { v: lerp(30, 37, at(u, 0, 1.2)) }); }, { tr: "fade" });
shot([13, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t) + Z.thermo(560, 393, .8, { v: 37 - 3 * at(u, .1, 1), col: at(u, .1, 1) > .5 ? BLUE : ART2 }) + chip("−3°", 560, 120, BLUE, at(u, .4, .3), 30); });
// 14 · body 37, they need 34
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t) + Z.thermo(560, 250, .55, { v: 37 }) + chip("37°", 560, 80, ART2, at(u, .1, .3), 26) + label(300, 250, 440, 200, "الجسم", ART2, at(u, .3, .5), 22); });
shot([14, 1], fly(W, [380, 470, 1.4], 1.8), function (u, d, t) { var g = .5 + .5 * Math.sin(t * 3); return pp() + manF(t) + '<circle cx="300" cy="405" r="' + f(36 + 6 * g) + '" fill="' + BLUE + '" opacity=".22"/>' + Z.thermo(560, 250, .55, { v: 37 }) + chip("37°", 560, 80, ART2, 1, 26) + Z.thermo(560, 560, .55, { v: 34, col: BLUE }) + chip("34°", 470, 470, BLUE, at(u, .6, .3), 26) + Z.line([[330, 410], [530, 560]], BLUE, 2); });
// 15 · the gap lets air flow round each one; like two hot plates moved apart
shot(15, still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { gap: 112 + 20 * at(u, .1, 1) }); }, { tr: "out" });
shot([15, 1], fly([320, 420, 1.0], [320, 460, 1.35], 1.8), function (u, d, t) { return pp() + pr(t, { gap: 132 }) + air(320, 330, 220, t, 1) + air(170, 340, 200, t + .3, .7) + air(470, 360, 200, t + .6, .7) + chip("هوا", 320, 300, BLUE, at(u, .6, .3)); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.plates(320, 470, .9, { apart: 0 }); }, { tr: "fade" });
shot([15, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.plates(320, 470, .9, { apart: at(u, .1, 1.2) }) + chip("يبردوا أسرع", 320, 180, BLUE, at(u, 1.2, .3)); });
// 16 · «طب والسباكة؟» — the veins
shot(16, still(320, 393, .95), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1 }) + q(320, 760, at(u, .2, .3), 110); }, { tr: "fade" });
shot([16, 1], still(320, 393, .95), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1 }) + chip("يمين", 130, 740, MUTEC, at(u, .1, .3)) + chip("شمال", 500, 740, ORANGE, at(u, .2, .3)) + chip("الفرق الحقيقي", 320, 70, ORANGE, at(u, .4, .3)); });
// 17 · right vein: straight into the big vein, on a slant
shot(17, fly([320, 393, .95], [250, 560, 1.5], 1.8), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiR: at(u, .2, .6) }) + label(254, 560, 140, 660, "الوريد اليمين", OLIVE, at(u, .8, .5), 22); });
shot([17, 1], fly([250, 560, 1.5], [270, 470, 1.8], 1.8), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiR: 1 }) + label(290, 300, 180, 380, "الوريد الكبير", BLUE, at(u, .6, .5), 20); });
shot([17, 2], still(270, 470, 1.8), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiR: 1, slant: 1 }) + chip("سكة مايلة", 200, 560, OLIVE, at(u, .2, .3), 20) + check(220, 610, .5, at(u, .5, .5), OLIVE); });
// 18 · left vein: into the kidney vein at a right angle
shot(18, fly([270, 470, 1.8], [440, 560, 1.4], 1.8), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiL: at(u, .2, .6) }) + label(444, 600, 540, 680, "الوريد الشمال", ORANGE, at(u, .9, .5), 20); });
shot([18, 1], fly([440, 560, 1.4], [450, 360, 2.0], 1.8), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiL: 1 }) + label(480, 300, 520, 250, "الكلية", OLIVE, at(u, 1.0, .5), 18); });
shot([18, 2], still(450, 360, 2.0), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiL: 1, angle: at(u, .1, .3) > .5 }); });
// 19 · the blood struggles out, like a kinked hose
shot(19, still(450, 380, 2.0), function (u, d, t) { return pp() + Z.veins(320, 400, 1.05, { flow: 1, hiL: 1, angle: 1, back: at(u, .2, 1.5) }); });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.hose(340, 420, 1.0, { kink: at(u, .1, .8) }) + chip("متني", 380, 600, ORANGE, at(u, .8, .3)); }, { tr: "fade" });
// 20 · about 90% of varicoceles are on the left
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + dots(185, 260, 90, at(u, .1, 1.6)) + N(count(90, at(u, .1, 1.6)) + "%", 320, 200, 76, ORANGE); }, { tr: "fade" });
shot([20, 1], still(320, 470, 1.0), function (u, d, t) { return pp() + pr(t, { swell: at(u, .1, 1.2), flow: 1 }, 320, 520, 1.05) + chip("دوالي الخصية", 150, 330, PURP, at(u, .3, .3)); }, { tr: "fade" });
shot([20, 2], fly([320, 470, 1.0], [360, 440, 1.25], 1.8), function (u, d, t) { return pp() + pr(t, { swell: 1, flow: 1 }, 320, 520, 1.05) + chip("دوالي الخصية", 150, 330, PURP, 1) + label(420, 300, 540, 240, "منفوخة", PURP, at(u, .8, .5), 20); });
// 21 · cold pulls them up, heat lets them down
shot(21, still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { sac: 1 }) + Z.snow(110, 140, 1) + '<rect x="-100" y="-100" width="840" height="986" fill="url(#uvcold)" opacity=".5"/>'; }, { tr: "fade" });
shot([21, 1], still(320, 420, 1.0), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + pr(t, { sac: 1, crem: k }) + Z.snow(110, 140, 1) + arrowV(560, 520, 400, BLUE, at(u, .2, .4)) + label(330, 300, 500, 170, "عضلة صغيرة", ART2, at(u, 1.0, .5), 20); });
shot([21, 2], still(320, 420, 1.0), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + pr(t, { sac: 1, crem: 1 - k, relax: k }) + Z.sun(530, 140, 1) + arrowV(560, 420, 560, ORANGE, at(u, .2, .4)); });
// 22 · the myth: one lower means trouble? No, it's normal
shot(22, still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { sac: 1 }) + chip("مشكلة؟", 320, 110, MUTEC, at(u, .1, .3), 28); }, { tr: "fade" });
shot([22, 1], still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { sac: 1 }) + chip("مشكلة؟", 320, 110, MUTEC, 1, 28) + q(560, 330, at(u, .2, .3), 100); });
shot([22, 2], still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, { sac: 1 }) + chip("مشكلة؟", 320, 110, MUTEC, 1, 28) + cross(320, 110, 1.1, at(u, 0, .5)) + chip("ده الطبيعي", 320, 690, OLIVE, at(u, .6, .3), 26) + check(470, 690, .6, at(u, .8, .5), OLIVE); });
// 23 · recap
var RECAP = [["مش بيتخبطوا", OLIVE], ["الحبل أطول", ORANGE], ["برّه عشان يبرد", BLUE]];
function recap(i, u) { var s = ""; for (var k = 0; k <= i; k++) s += chip(RECAP[k][0], 320, 590 + k * 60, RECAP[k][1], k === i ? at(u, 0, .3) : 1, 22) + check(150, 590 + k * 60, .45, k === i ? at(u, .2, .5) : 1, INK); return s; }
shot(23, still(320, 393, 1.0), function (u, d, t) { return pp() + pr(t, {}, 320, 360, .9); }, { tr: "fade" });
shot([23, 1], still(320, 393, 1.0), function (u, d, t) { return pp() + pr(t, {}, 320, 360, .9) + recap(0, u); });
shot([23, 2], still(320, 393, 1.0), function (u, d, t) { return pp() + pr(t, {}, 320, 360, .9) + recap(1, u); });
shot([23, 3], still(320, 393, 1.0), function (u, d, t) { return pp() + pr(t, {}, 320, 360, .9) + recap(2, u); });
// 24 · the Greek sculptors noticed it 2,000 years ago, but made the left bigger; really the right is bigger
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.statue(300, 380, .95); }, { tr: "fade" });
shot([24, 1], fly(W, [300, 260, 1.4], 1.8), function (u, d, t) { return pp() + Z.statue(300, 380, .95) + label(300, 200, 170, 120, "نحت إغريقي", OLIVE, at(u, .8, .5), 22); });
shot([24, 2], still(320, 393, 1.0), function (u, d, t) { return pp() + Z.statue(200, 420, .7, { tools: false }) + inset(470, 300, 130, marblePair(0, 0, 1.0, 1), at(u, .1, .4)) + chip("الشمال أوطى", 470, 470, OLIVE, at(u, .6, .3)) + check(470, 530, .6, at(u, .9, .5), OLIVE); }, { tr: "fade" });
shot([24, 3], still(320, 393, 1.0), function (u, d, t) { return pp() + Z.statue(200, 420, .7, { tools: false }) + inset(470, 300, 130, marblePair(0, 0, 1.0, 1), 1) + chip("+2000 سنة", 320, 90, ORANGE, at(u, .1, .3), 28); });
shot([24, 4], still(320, 393, 1.0), function (u, d, t) { return pp() + Z.statue(200, 420, .7, { tools: false }) + inset(470, 300, 130, marblePair(0, 0, 1.0, lerp(1, 1.22, at(u, .1, 1))), 1) + chip("الشمال أكبر؟", 470, 470, ORANGE, at(u, .6, .3)) + cross(470, 300, 1.2, at(u, 1.1, .5)); });
shot([24, 5], still(320, 420, 1.0), function (u, d, t) { return pp() + pr(t, {}) + label(250, 440, 120, 640, "اليمين أكبر", OLIVE, at(u, .3, .5), 24) + check(130, 560, .6, at(u, .7, .5), OLIVE); }, { tr: "fade" });
// 25 · check yourself every month; a lump, heaviness or sudden swelling: see a doctor
function calendar(x, y, k) { k = pop(k); if (k <= 0) return ""; var s = '<rect x="-62" y="-50" width="124" height="112" rx="10" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.6"/><rect x="-62" y="-50" width="124" height="30" rx="8" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="2.6"/><path d="M-34 -60 V-40 M34 -60 V-40" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/>';
  for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) s += '<rect x="' + (-50 + c * 21) + '" y="' + (-12 + r * 22) + '" width="15" height="14" rx="2" fill="' + (r === 0 && c === 0 ? ORANGE : "#e8dfcb") + '"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', s + T("كل شهر", 0, 92, 24, ORANGE, 800)); }
var SIGNS = ["كتلة", "تقل", "ورم مفاجئ"];
function signs(n, u) { var s = '<rect x="70" y="40" width="500" height="120" rx="12" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>'; for (var i = 0; i < 3; i++) { var x = 470 - i * 150, on = i < n ? (i === n - 1 ? at(u, .1, .5) : 1) : 0;
  s += '<rect x="' + x + '" y="85" width="30" height="30" rx="5" fill="#fff" stroke="' + INK + '" stroke-width="2"/>' + (on > 0 ? '<path d="M' + (x + 6) + ' 101 l7 8 l14 -18" stroke="' + ORANGE + '" stroke-width="4" fill="none" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="' + f(1 - on) + '"/>' : "") + T(SIGNS[i], x - 46, 110, 22, INK, 800); } return s; }
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t, { x: 260 }) + calendar(520, 300, at(u, .2, .3)); }, { tr: "fade" });
shot([25, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t, { x: 260, face: { mouth: "neutral", brows: "worried" } }) + signs(1, u); });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + manF(t, { x: 260, face: { mouth: "neutral", brows: "worried" } }) + signs(u > 1 ? 3 : 2, u > 1 ? u - 1 : u); });
shot([25, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + PERSON.front({ x: 180, y: 420, s: 1.15, outfit: "casual", breath: (Math.sin(t * 2) + 1) / 2, face: { mouth: "neutral", brows: "worried", look: [.5, 0] }, head: { turn: .3 } }).svg +
    G("", PERSON.front({ x: 440, y: 420, s: 1.15, outfit: "doctor", breath: (Math.sin(t * 2 + 1) + 1) / 2, face: { mouth: "smile", look: [-.5, 0] }, head: { turn: -.3 } }).svg, at(u, 0, .6)) + signs(3, 9);
}, { tr: "fade" });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // the hook card art (608×660): line 0 a man walking + the pair in an inset, line 1 the pair with the left lower, line 2 knocking
  var s = Z.DEFS;
  if (li === 0) s += ground(t, 640) + manWalk(t, 200, 1.15, 640) + '<path d="M205 400 L380 300" stroke="' + ORANGE + '" stroke-width="2" stroke-dasharray="6 5"/>' + inset(440, 220, 150, Z.pair(0, 50, .62, { sac: 1, tags: 1, swing: sw(t) }), 1);
  else if (li === 1) s += Z.pair(304, 400, 1.15, { sac: 1, tags: 1, swing: sw(t) }) + meas(540, 384, 424, "أوطى", ORANGE, 1, 1);
  else s += Z.pair(304, 400, 1.15, { drop: 0, tags: 1, collide: Math.pow(Math.abs(Math.sin(t * 4.5)), 3) });
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.pair(90, 120, .34, { sac: 1, swing: sw(t) }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.pair(150, 170, .5, { tags: 0, swing: sw(t) }) + Z.veins(450, 150, .4, { flow: 1, angle: 1 }) +
    callout("1", 60, 60, ease(u / .3)) + callout("2", 240, 60, ease(u / .3 - .5)) + callout("3", 150, 260, ease(u / .3 - 1)) + callout("4", 540, 60, ease(u / .3 - 1.5));
};
