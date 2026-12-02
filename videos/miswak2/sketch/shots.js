// ── «الفرشاة ولا المسواك؟» — shots. Helpers copied from ../../miswak/sketch/shots.js (drawings MW.* from its draw.js, the host
// puppet from gemini/rig.js, the partner's clips from ../../miswak/clips). The host is framed from the waist up when he holds the brush.
var Z = MW, FULL = [320, 393, 1], LOGO = "../../miswak/refs/product/logo.png", CLIPN2 = 0;
var CLIPS = { green: 81, bend: 87, pouch: 69, pocket: 84, bag: 72, box: 90, finger: 60, clear: 90 };

// ── the host as a puppet (gemini/rig.js): poses tween, he blinks, and his mouth follows the narrator ──
function voiceAt(t) { var i = Math.floor(t * 30); return (window.VENV && window.VENV[i]) || 0; }
var MISWAK_P = Z.heldMiswak({ dry: .6 });
var BRUSH_P = Z.heldBrush();
function pose(name, extra) { var p = PERSON.rigPose(name); for (var k in (extra || {})) p[k] = extra[k]; return p; }
function withProp(p, prop) { p = JSON.parse(JSON.stringify(p)); p.armN = p.armN.slice(0, 4); while (p.armN.length < 4) p.armN.push(0); if (prop) p.armN[2] = prop === BRUSH_P ? "holdbrush" : "holdmiswak"; return p; }   // held props go through the empty gripping fist
// keys: [[u, pose], …] in seconds into the shot; each key eases in over 0.45 s. o.talk: lip-sync to the voice
function puppetPose(keys, u, t, o) {
  o = o || {}; var p = keys[0][1];
  for (var i = 1; i < keys.length; i++) if (u >= keys[i][0]) p = PERSON.rigMix(p, keys[i][1], ease((u - keys[i][0]) / .45));
  p = JSON.parse(JSON.stringify(p, function (k, v) { return typeof v === "string" && v.charAt(0) === "<" ? v : v; }));
  var sw = Math.sin(t * 1.3) * 2.5; p.armN[0] += sw; p.armF[0] -= sw * .7; p.head = (p.head || 0) + Math.sin(t * .9) * 1.5;
  if (o.talk) { var v = voiceAt(t); p.talk = v; p.mouthRest = p.mouth; }
  return p;
}
function puppet(keys, u, t, x, fy, h, o) { return PERSON.rig(puppetPose(keys, u, t, o), x, fy, h, t); }
function host(name, x, fy, h, t, o) { return PERSON.sprite(name, x, fy, h, Object.assign({ t: t }, o || {})); }
function brand(k) { return G("", Z.logo(LOGO, 510, 62, 220), k == null ? 1 : clamp(k)); }   // the brand corner, top right (the user's rule for the ad part)
// a real clip in a taped frame: plays from the shot's start, holds its last frame
function vid(name, u, x, y, w, h, rot, k) {
  k = pop(k == null ? 1 : k); if (k <= 0) return ""; var n = CLIPS[name], i = Math.min(n, 1 + Math.floor(Math.max(0, u) * 30)), id = "vd" + (++CLIPN2);
  var src = "../../miswak/clips/" + name + "/" + ("00" + i).slice(-3) + ".jpg";
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(k) + ')',
    '<rect x="' + f(-w / 2 - 10) + '" y="' + f(-h / 2 - 10) + '" width="' + f(w + 20) + '" height="' + f(h + 20) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' +
    '<clipPath id="' + id + '"><rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '"/></clipPath><g clip-path="url(#' + id + ')"><image href="' + src + '" x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid slice"/></g>' +
    '<rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="1.5"/><rect x="-34" y="' + f(-h / 2 - 22) + '" width="68" height="22" fill="#e9dcae" opacity=".85" transform="rotate(-4)"/>');
}
function ground() { return '<rect x="-400" y="560" width="1440" height="600" fill="#e2cf9f"/>' + Z.line([[-400, 560], [1040, 560]], INK, 2) + [[90, 610], [260, 660], [470, 620], [560, 700]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="18" ry="5" fill="#cdb682"/>'; }).join(""); }
function magFibres(k) {   // the inside of the stick, magnified: fibres with silica grains
  var g = ""; for (var i = 0; i < 14; i++) g += Z.line([[-150, -120 + i * 18], [150, -120 + i * 18 + 6 * Math.sin(i + window.__t * .8)]], i % 2 ? Z.C.FIB : "#d8c497", 9);
  for (i = 0; i < 40; i++) g += '<circle cx="' + f(-140 + 280 * Z.rnd(i)) + '" cy="' + f(-120 + 250 * Z.rnd(i + 40)) + '" r="' + f((2.5 + 3 * Z.rnd(i + 7)) * clamp(k * 1.5 - Z.rnd(i) * .5)) + '" fill="#fff" stroke="' + BLUE + '" stroke-width="1.4"/>';
  return '<clipPath id="mgc"><circle cx="400" cy="250" r="170"/></clipPath><circle cx="400" cy="250" r="170" fill="#f3e8cc"/><g clip-path="url(#mgc)"><g transform="translate(400 250) scale(1.25)">' + g + '</g></g><circle cx="400" cy="250" r="170" fill="none" stroke="' + ORANGE + '" stroke-width="5"/>';
}
function jaw(stainK) { return Z.jawCut(-20, 660, 520, [150, 470], { w: 230, h: 210, r: 230, stain: 1, stainK: stainK }); }
function rub(t) { var x = 150 + 22 * Math.sin(t * 5), y = 300 + 8 * Math.cos(t * 5); return Z.stick(x, y, x - 210, y - 130, 34, { fray: 1 }); }   // the miswak rubbing the crown
function two(t, k, cut) { return Z.stick(110, 230, 470, 230, 30, { fray: 1 }) + Z.chip(560, 230, "النهاردة", OLIVE) + G("", Z.stick(110, 480, 470, 480, 30, { fray: 1, dry: 1, cut: cut || 0 }) + Z.chip(560, 480, "بعد يومين", ORANGE), k); }
var A11 = null; function arch11() { return A11 || (A11 = Z.arch(320, 170, 210, 330, { hot: 5 })); }
function bass(t) { var j = Math.sin(t * 6) * 4; return Z.jawCut(-20, 660, 520, [360], { w: 190, h: 230, r: 240 }) + Z.brushEnd(150 + j * .5, 330 + j, 262 + j * .3, 506, { miswak: true, taper: true }); }
function myth(t, kH, kS) {
  var j = Math.sin(t * 6) * 3;
  return Z.jawCut(-20, 660, 540, [190, 500], { w: 150, h: 190, r: 200 }) +
    G("", Z.brushEnd(40 + j, 380, 112 + j, 530, { hard: true, col: "#c9cdd1" }) + [0, 1, 2].map(function (q) { return Z.line([[96 + q * 8, 532 + q * 6], [110 + q * 8, 540 + q * 6]], "#a8322a", 4); }).join(""), kH) +
    G("", Z.brushEnd(350 + j, 380, 422 + j, 530, { taper: true, miswak: true, bend: .6 + .3 * Math.sin(t * 6) }), kS);
}
function cals(k) { return [0, 1, 2].map(function (q) { return G("", Z.calendar(160 + q * 160, 230, 1.4, ["شهر 1", "شهر 2", "شهر 3"][q]), clamp(k * 3 - q)); }).join(""); }
var PR = "../../miswak/refs/product/";
// the host from the waist up (feet off the bottom of the panel): x, scale 1 = his head near the top third
function hostUp(keys, u, t, x, o) { return puppet(keys, u, t, x, 1290, 1180, Object.assign({ talk: true }, o || {})); }
function hold(name, extra) { return withProp(pose(name, extra), BRUSH_P); }
function tube(x, y, s, k) {   // a toothpaste tube with a fluoride chip
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(-18) scale(' + f(s) + ')', Z.poly([[-90, -26], [70, -30], [92, -14], [92, 14], [70, 30], [-90, 26], [-98, 0]], "#f6f3ee", 2.4) + '<rect x="92" y="-12" width="26" height="24" rx="4" fill="#4a6f8a" stroke="' + INK + '" stroke-width="2.4"/>' + Z.line([[-60, -24], [-60, 24]], "#4a6f8a", 6) + T("معجون", 0, 8, 22, INK, 800)) + G("", Z.chip(x, y + 74, "فلورايد", BLUE), k == null ? 1 : k);
}
function brushBig(x, y, s, hard) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', hard ? Z.brushSide(-160, 0, 330, { hard: true, h: 64, col: "#7fb2d6" }) : Z.heldBrush()); }
function glass(x, y, k) { return G('translate(' + f(x) + ' ' + f(y) + ')', Z.poly([[-48, -70], [48, -70], [38, 70], [-38, 70]], "#e9f1f5", 2.4) + Z.poly([[-42, -20], [42, -20], [38, 66], [-38, 66]], "#a8cbe0", 0) + Z.line([[-30, -50], [-24, 50]], "#ffffff", 4)); }
function shield(x, y, k) { return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<path d="M0 -60 L50 -40 L44 20 Q30 50 0 64 Q-30 50 -44 20 L-50 -40 Z" fill="#cfe3d2" stroke="' + INK + '" stroke-width="2.6"/>' + T("F", 0, 18, 46, OLIVE, 800)); }
function bubble(x, y, w, txt, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-36" width="' + w + '" height="72" rx="30" fill="#3f8cff" stroke="' + INK + '" stroke-width="2.4"/><path d="M' + f(w / 2 - 40) + ' 30 L' + f(w / 2 - 8) + ' 58 L' + f(w / 2 - 70) + ' 34 Z" fill="#3f8cff" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>' + T(txt, 0, 14, 34, "#ffffff", 800)); }

// 4 · the brush: it reaches every tooth, and comes with paste that has fluoride (the host shows it, an arch all ✓)
var A4 = null; function arch4() { return A4 || (A4 = Z.arch(480, 380, 140, 220, {})); }
shot(4, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + hostUp([[0, hold("show")]], u, t, 165) + G("", arch4().svg, at(u, .3, .4)) + G("", Z.chip(470, 330, "بتوصل لكل السنان", OLIVE), at(u, .9, .3)); });
shot([4, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var a = arch4(); return paper() + hostUp([[0, hold("show")]], u, t, 165) + G("", a.svg, .35) + tube(450, 520, .9, at(u, .4, .3)) + check(a.back[1][0], a.back[1][1], .7, at(u, 0, .4), OLIVE); });
// 5-6 · its drawback: nylon bristles; hard ones with a heavy hand can hurt the gum
shot(5, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + hostUp([[0, hold("show", { brows: "worried", mouth: "neutral" })]], u, t, 190) + G("", T("؟", 470, 330, 160, ORANGE, 800), at(u, .1, .3)); });
shot(6, fly(FULL, [320, 470, 1.15], 1.8), function (u, d, t) { return paper() + myth(t, 1, 0) + label(90, 410, 220, 330, "نايلون", INK, at(u, .6, .5), 22); });
shot([6, 2], still(320, 470, 1.15), function (u, d, t) { return paper() + myth(t, 1, 0) + label(90, 410, 220, 330, "نايلون", INK, 1, 22) + G("", Z.chip(130, 700, "إيد تقيلة", ORANGE), at(u, 0, .3)) + label(110, 535, 250, 620, "اللثة", "#b5544a", at(u, .5, .5), 22); });
// 7 · the miswak: a root or a twig of a tree called Arak (the shrub, its root under the ground, a stick cut from each)
shot(7, fly([320, 470, 1.15], FULL, 1.8), function (u, d, t) {
  var root = Z.line([[320, 560], [300, 640], [250, 700], [200, 730]], "#b3804f", 12) + Z.line([[300, 640], [360, 710], [420, 740]], "#b3804f", 9);
  return paper() + ground() + Z.shrub(320, 560, 1.05) + G("", root, at(u, .5, .5)) + label(470, 330, 540, 260, "الأراك", OLIVE, at(u, 1.2, .5), 22) + label(250, 700, 120, 760, "جدر", BROWN, at(u, d * .55, .4), 20) + label(150, 380, 70, 300, "فرع", BROWN, at(u, d * .7, .4), 20);
});
// 8 · natural substances like silica, polishing the tooth gently
shot(8, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + Z.stick(80, 640, 470, 520, 44, { fray: 1 }) + G("", magFibres(at(u, .2, d)), at(u, 0, .4)) + label(330, 300, 220, 360, "سيليكا", BLUE, at(u, .8, .5), 22); });
// 9 · and the WHO itself encouraged its use
shot(9, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + appear(at(u, 0, .5), '<rect x="150" y="150" width="340" height="440" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (q) { return Z.line([[190, 300 + q * 34], [450 - (q % 3) * 40, 300 + q * 34]], "#cfc6b4", 6); }).join("") + T("منظمة الصحة العالمية", 320, 230, 26, BLUE, 800) + Z.stick(210, 540, 420, 520, 18, { fray: .6 })) + check(470, 560, 1.3, at(u, d * .5, .5), OLIVE);
});
// 10-11 · its drawback: the fibres harden after two days and you keep cutting the end
shot(10, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + Z.stick(110, 330, 470, 330, 30, { fray: 1, dry: at(u, 0, d) }) + G("", T("؟", 540, 300, 120, ORANGE, 800), at(u, .1, .3)); });
shot(11, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + two(t, at(u, 0, .5), at(u, d * .45, .5)) + G("", Z.scissors(150, 620, .9, .5 + .5 * Math.abs(Math.sin(t * 5)), -70), at(u, d * .45, .3)); });
// 12 · hard to reach the back teeth and the inside
shot(12, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var a = arch11(), w = 6 * Math.sin(t * 3); return paper() + a.svg + Z.stick(300 + w, 160, 160 + w, 60, 24, { fray: .9 }) + cross(a.back[-1][0], a.back[-1][1], .85, at(u, .3, .5)) + cross(a.back[1][0], a.back[1][1], .85, at(u, .6, .5)) + label(320, 380, 400, 460, "جوه", BLUE, at(u, 1, .5), 22); });
// 13 · the brush reaches, the miswak is natural… why choose? (the two side by side, then arrows meet in a «؟»)
shot(13, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + G("", brushBig(170, 300, 1.1) + Z.chip(170, 420, "بتوصل", BLUE), at(u, 0, .4)) + G("", Z.stick(380, 300, 600, 300, 26, { fray: 1 }) + Z.chip(490, 420, "طبيعي", OLIVE), at(u, .6, .4)) +
    arrow(170, 470, 300, 580, ORANGE, 5, at(u, d * .55, .5)) + arrow(490, 470, 340, 580, ORANGE, 5, at(u, d * .55, .5)) + G("", T("؟", 320, 700, 120, ORANGE, 800), at(u, d * .75, .3));
});
// 14 · in Japan they joined the two: the miswak made into a brush (the brush and the stick slide together and become one)
shot(14, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, d * .45, 1.1);
  return paper() + G("", Z.chip(320, 150, "اليابان", OLIVE) + '<circle cx="230" cy="150" r="16" fill="#fff" stroke="' + INK + '" stroke-width="2"/><circle cx="230" cy="150" r="7" fill="#bc002d"/>', at(u, .1, .3)) +
    G("", brushBig(170 + 120 * k, 330, 1.1) + Z.stick(380 - 110 * k, 330, 600 - 110 * k, 330, 26, { fray: 1 }), 1 - k) +
    G("", G("translate(120 520)", Z.brushSide(0, 0, 400, { miswak: true, dark: true, taper: true, h: 70, col: "#7fc08a" })) + Z.chip(320, 680, "المسواك على هيئة فرشاة", ORANGE), k);
});
// 15 · bristles kneaded with miswak powder and silica, now in Egypt at Smart Miswak (the product photo, the real brush clip)
shot(15, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + brand() + G("", Z.chip(320, 720, "متوفرة في مصر", ORANGE), at(u, d * .6, .3)) + G("", Z.photo(PR + "mizuha-powder.jpg", 250, 400, 360, 360, -2), at(u, 0, .4)) + vid("green", u - .8, 500, 520, 170, 302, 4, at(u, .8, .4)) + G("", Z.tag(250, 300, "بودرة المسواك", ORANGE, 1, -90), at(u, d * .55, .3)); });
// 15 · fine at the tip like a pencil point, into the gaps and down to the gum line
shot(16, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var s = Math.sin(t * 2) * 2; return paper() + brand() + G("", Z.bristle(200, 640, 420, 70, false) + Z.chip(200, 700, "عادية", "#6d6a64"), at(u, 0, .4)) + G('translate(' + f(s) + ' 0)', G("", Z.bristle(440, 640, 420, 70, true) + Z.chip(440, 700, "مدبّبة", ORANGE), at(u, .4, .4))) + iconBox(110, 110, 170, Z.pencil(0, 0, .9, -30), at(u, .9, .4)); });
shot([16, 2], fly(FULL, [300, 470, 1.25], 1.8), function (u, d, t) { return paper() + bass(t) + label(262, 512, 120, 600, "خط اللثة", OLIVE, at(u, 1, .5), 22) + iconBox(150, 260, 190, G("scale(.6)", Z.frontTeeth(0, 70, 110, 190, true)) + T("بين السنان", 0, 82, 17, ORANGE), at(u, 1.4, .4)); });
// 16 · soft, so you don't have to press (the real brush bending under a finger)
shot(17, fly([300, 470, 1.25], FULL, 1.8), function (u, d, t) { return paper() + brand() + vid("bend", u, 320, 400, 330, 586, -2, at(u, .2, .4)) + G("", Z.chip(320, 740, "ناعمة", OLIVE), at(u, .8, .3)); });
// 18 · a small one with a cap for your pocket or your bag, and a kids' size (the partner's clips, one per caption chunk)
shot(18, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + brand() + vid("pocket", u, 320, 410, 330, 586, -2, at(u, 0, .4)) + G("", Z.chip(320, 740, "بغطا للجيب", ORANGE), at(u, .3, .3)); });
shot([18, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + brand() + vid("bag", u, 320, 410, 330, 586, 2, at(u, 0, .4)) + G("", Z.chip(320, 740, "في الشنطة", ORANGE), at(u, .3, .3)); });
shot([18, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + brand() + G("translate(230 470) rotate(-90) scale(2)", Z.heldBrush()) + G("", G("translate(430 520) rotate(-90) scale(1.35)", Z.heldBrush({ col: "#f2a7b6" })), at(u, .2, .4)) + T("الكبار", 230, 680, 26, INK, 800) + G("", Z.chip(430, 680, "مقاس للأطفال", OLIVE), at(u, .4, .3)); });   // no kids clip in the partner's video: drawn, the adult brush beside the smaller kids one
// 19 · many think pressing hard cleans better. No.
shot(19, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + myth(t, 1, 0) + G("", Z.chip(120, 730, "ضغط جامد", "#6d6a64"), at(u, .3, .3)) + cross(110, 260, 1, at(u, d * .7, .5)); });
// 18 · dentists advise a light hand and a soft brush, changed every three months (the host explains; calendars)
shot(20, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + hostUp([[0, pose("explain")], [d * .5, pose("thumbs", { armN: [70, -60, "thumbs", -40] })]], u, t, 200) + G("", Z.chip(500, 250, "حركة خفيفة", OLIVE), at(u, .3, .3)) + G("", Z.chip(500, 310, "فرشاة ناعمة", OLIVE), at(u, d * .3, .3)) + G("", Z.calendar(520, 470, 1.4, "3 شهور"), at(u, d * .6, .3)); });
// 19 · bottom line: the brush reaches, the miswak is natural, here both in one thing
shot(21, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, d * .55, .8);
  return paper() + brand() + G("", brushBig(170 + 100 * k, 300, 1.1) + Z.stick(380 - 100 * k, 300, 600 - 100 * k, 300, 26, { fray: 1 }), 1 - k) + G("", Z.photo(PR + "mizuha-powder.jpg", 320, 380, 330, 330, -2), k) + G("", Z.chip(320, 620, "الاتنين في حاجة واحدة", ORANGE), at(u, d * .8, .3));
});
// 20 · the oddest: rinsing with water after the paste washes off the fluoride that protects your teeth; just spit
shot(22, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + tube(230, 250, .95, 1) + shield(470, 260, at(u, .3, .4)) + G("", glass(200, 560) + cross(200, 560, 1.1, at(u, d * .35, .5)), at(u, d * .25, .3)) + G("", Z.chip(460, 600, "تِفّ بس", OLIVE) + check(460, 520, 1, at(u, d * .8, .4), OLIVE), at(u, d * .7, .3)); });
// 21 · that was the story of the brush and the miswak (the host, thumbs up, with the brush)
shot(23, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + brand() + hostUp([[0, hold("show", { mouth: "smile" })]], u, t, 260); });
// 22-23 · the offer: send the word «مسواك» in a message and get 10% off, for a limited time
shot(24, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + brand() + G("", '<rect x="70" y="150" width="500" height="560" rx="24" fill="#fbf8f1" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="14 10"/>' + T("عرض خاص", 320, 230, 46, ORANGE, 800) + T("لمتابعين الفيديو", 320, 280, 28, INK, 800), at(u, 0, .4)) + vid("pocket", u - .6, 320, 480, 230, 300, 0, at(u, .6, .4));
});
shot(25, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + brand() + '<rect x="70" y="150" width="500" height="560" rx="24" fill="#fbf8f1" stroke="' + ORANGE + '" stroke-width="5" stroke-dasharray="14 10"/>' + T("عرض خاص", 320, 230, 46, ORANGE, 800) + T("لمتابعين الفيديو", 320, 280, 28, INK, 800) +
    bubble(320, 380, 260, "مسواك", at(u, .2, .4)) + G("", N("10%", 320, 540, 110, ORANGE) + T("خصم", 320, 600, 30, INK, 800), at(u, d * .4, .4)) + G("", Z.chip(320, 670, "لفترة محدودة", INK), at(u, d * .75, .3));
});

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: the brush against the miswak, «ولا؟». line 1: a comment bubble. line 2: the host, thinking, with the brush
  var s = "";
  if (li === 0) { var k = ease((t - LN[0].start) / .5); s += G("", G("translate(150 330) scale(1.9)", Z.heldBrush()), k) + G("", Z.stick(420, 450, 600, 330, 30, { fray: 1 }), ease((t - LN[0].start - .9) / .5)) + G("", T("ولا", 300, 470, 60, ORANGE, 800), ease((t - LN[0].start - 1.5) / .3)); }
  if (li === 1) s += bubble(300, 300, 380, "الفرشاة؟ المسواك؟", ease((t - LN[1].start) / .4)) ;
  if (li >= 2) { var u2 = t - LN[2].start; s += G("", puppet([[0, pose("think")], [1.2, hold("show", { brows: "raised" })]], u2, t, 300, 1100, 1140, { talk: true }), ease(u2 / .4)); }
  return s;
};
SCENE.bumper = function (u, t) { return G("translate(20 120) scale(.55)", Z.heldBrush()) + Z.stick(100, 60, 170, 20, 12, { fray: 1 }); };
SCENE.outro = function (svg, u, t) {
  return G("translate(40 150) scale(.9)", Z.heldBrush()) + Z.stick(330, 120, 560, 120, 22, { fray: 1 }) + callout("1", 120, 90, ease(u / .3)) + callout("2", 450, 80, ease(u / .3 - .5)) + callout("3", 300, 220, ease(u / .3 - 1));
};
