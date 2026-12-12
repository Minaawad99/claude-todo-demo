// ── «الهالات السودا» — shots. Drawings in draw.js (DC.*, traced from real photos, see ../refs/SOURCES.md), people from the
// shared person kit, the link-in-bio hook from the shared hook.js. Camera: the «طب إزاي؟» move — dead still on a drawing, then
// an eased ~1.8 s fly onto the part being talked about and back out. Life in the drawing: blinks, a pupil that breathes,
// red cells drifting in the vein, mist off the ice.
var Z = DC, DCO = Z.C;
// draw.js's gradients and filters, once, in an always-rendered SVG: the intro, bumper and panels then all find them
// (a gradient whose first copy sits in a hidden card would paint nothing)
(function () { var g = document.createElementNS("http://www.w3.org/2000/svg", "svg"); g.setAttribute("width", "0"); g.setAttribute("height", "0"); g.setAttribute("style", "position:absolute;left:0;top:0");
  g.innerHTML = Z.DEFS; document.body.insertBefore(g, document.body.firstChild); })();
function pp() { return paper(); }
var W = [320, 393, 1];                                                      // the whole panel
var UE = [320, 452, 1.9];                                                   // the camera on the under-eye
function blinkAt(t) { var p = (t % 3.9) / 3.9; return p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; }   // a blink every 3.9 s
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
var PURP = "#5d3a66", VEINC = "#5b4a8c", MUSC = "#a44c40";
// the eye, at the panel's standard place
var EF = [320, 330, 1.45];
function eye(t, o) { return Z.eyeFront(EF[0], EF[1], EF[2], Object.assign({ curl: .55, blink: blinkAt(t), look: [.12 * Math.sin(t * .45), .05] }, o || {})); }
function eyeBox(x, y, w, h, t, eo, cap, col, k) { k = k == null ? 1 : k; if (k <= 0) return "";
  var id = "eb" + Math.round(x) + "_" + Math.round(y);
  return G("", '<g transform="translate(' + x + ' ' + y + ')"><clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><g clip-path="url(#' + id + ')">' +
    Z.eyeFront(w / 2, h * .42, w / 380, Object.assign({ curl: .55, blink: blinkAt(t + x * .01) }, eo)) + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/></g>' + (cap ? chip(cap, x + w / 2, y + h - 30, col, 1, 20) : ""), k); }
function grid4(t, k) { return eyeBox(14, 24, 300, 370, t, {}, "عادي", MUTE, k[0]) + eyeBox(326, 24, 300, 370, t, { circle: 1, kind: "blood" }, "جلد أرفع", PURP, k[1]) +
  eyeBox(14, 406, 300, 370, t, { circle: 1, kind: "hollow" }, "دهن أقل", "#5a4a48", k[2]) + eyeBox(326, 406, 300, 370, t, { circle: 1, kind: "pig", tone: "#a8714c" }, "صبغة زيادة", "#6e4228", k[3]); }
// the two friends from the hook
function friends(t, pointK, talk) {
  var A = { x: 210, y: 600, s: 1.15, outfit: "home", breath: .5 + .5 * Math.sin(t * 1.6), face: { eyes: blinkAt(t) > .5 ? .1 : .8, tired: true, brows: "worried", mouth: "neutral" }, head: { tilt: -4 }, arms: [{ rel: [-12, 128], hand: "relaxed" }, { rel: [12, 128], hand: "relaxed" }] };
  var pk = ease(pointK), B = { x: 470, y: 600, s: 1.15, outfit: "casual", breath: .5 + .5 * Math.sin(t * 1.4 + 1), face: { eyes: 1.1, brows: "raised", mouth: talk && Math.sin(t * 14) > 0 ? "open" : "o", look: [-.6, 0] }, head: { turn: -.4 },
    arms: [pk > .05 ? { to: [lerp(430, 290, pk), lerp(560, 400, pk)], hand: "point", straight: pk > .6 } : { rel: [-12, 128], hand: "relaxed" }, { rel: [12, 128], hand: "relaxed" }] };
  return PERSON.front(A).svg + PERSON.front(B).svg;
}

// 4 · «طب ليه الحتة دي بالذات؟» — the eye with its dark circle; the spot under it gets ringed
shot(4, still(W[0], W[1], W[2]), function (u, d, t) {
  var k = at(u, .1, .6);
  return pp() + eye(t, { circle: 1, kind: "blood" }) + '<ellipse cx="320" cy="455" rx="' + f(240 * k) + '" ry="' + f(80 * k) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="14 10" opacity="' + f(k) + '"/>' + q(560, 680, at(u, .5, .3));
});
// 5 · the thinnest skin on the body: about 0.5 mm. Fly in, then the skin in a block, then the cheek's for scale
shot(5, fly(W, UE, 1.8), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood" }) + label(320, 470, 470, 600, "الجلد", ORANGE, at(u, 1.2, .5), 22); });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.skinBlock(40, 150, 1.15, { thin: true }) + chip("تحت العين", 230, 66, PURP, at(u, .1, .3)) + label(160, 156, 260, 360, "جلد رفيع", ORANGE, at(u, .5, .5), 24);
}, { tr: "in" });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + Z.skinBlock(40, 150, 1.15, { thin: true }) + chip("تحت العين", 230, 66, PURP, 1) + Z.bracket(470, 150, 192, "٠٫٥ مم", ORANGE) +
    G("", Z.skinBlock(40, 420, 1.15, { thin: false }) + Z.bracket(470, 420, 547, "~٢ مم", OLIVE) + chip("الخد", 230, 330, OLIVE, 1), at(u, .4, .5));
});
// 6 · if your cheek skin is a blanket… the skin under your eye is a tissue
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.cover(320, 300, 1.0, { kind: "blanket" }) + chip("بطانية", 320, 130, BLUE, at(u, .1, .3)) + chip("جلد الخد", 320, 520, OLIVE, at(u, .5, .3), 20); }, { tr: "fade" });
shot([6, 1], still(W[0], W[1], W[2]), function (u, d, t) {
  return pp() + G("", Z.cover(320, 300, 1.0, { kind: "blanket" }), 1 - at(u, 0, .4)) + G("", Z.cover(320, 300, 1.0, { kind: "tissue" }), at(u, 0, .4)) + chip("منديل", 320, 130, ORANGE, at(u, .2, .3)) + chip("جلد العين", 320, 520, PURP, at(u, .5, .3), 20);
});
// 7 · what's under the tissue? a web of tiny veins: the skin opens under the eye
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: .8, kind: "blood" }) + q(320, 640, at(u, .1, .3), 120); }, { tr: "fade" });
shot([7, 1], fly(W, [320, 440, 1.5], 1.8), function (u, d, t) { return pp() + eye(t, { circle: .5, kind: "blood", cut: at(u, 0, 1.2), layer: "veins" }) + label(300, 460, 160, 620, "عروق", VEINC, at(u, 1.2, .5), 24); });
// 8 · the blood coming back has given up some oxygen… so it's darker
shot(8, still(320, 393, 1), function (u, d, t) { return pp() + Z.bloodZoom(320, 330, 1.25, { ox: 1 }) + chip("دم فيه أكسجين", 320, 110, "#c0392b", at(u, .1, .3)); }, { tr: "in" });
shot([8, 1], still(320, 393, 1), function (u, d, t) { var k = at(u, 0, 1.4); return pp() + Z.bloodZoom(320, 330, 1.25, { ox: 1 - k, release: 1 }) + chip("O₂", 520, 140, BLUE, at(u, .2, .3)); });
shot([8, 2], still(320, 393, 1), function (u, d, t) { return pp() + Z.bloodZoom(320, 330, 1.25, { ox: 0 }) + chip("أغمق", 320, 600, VEINC, at(u, .1, .3), 26); });
// 9 · through thin skin it looks blue-purple, like a blue pen under thin paper
shot(9, still(320, 440, 1.5), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood", cut: 1, layer: "veins" }) + chip("أزرق بنفسجي", 320, 640, VEINC, at(u, .3, .3), 22); }, { tr: "out" });
shot([9, 1], fly([320, 440, 1.5], W, 1.8), function (u, d, t) { var k = at(u, 0, 1.2); return pp() + eye(t, { circle: 1, kind: "blood", cut: 1 - k, layer: "veins" }) + label(300, 460, 160, 640, "من ورا الجلد", PURP, at(u, 1.2, .5), 22); });
shot([9, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.cover(320, 380, 1.05, { kind: "tissue" }) + chip("قلم أزرق", 320, 200, BLUE, at(u, .1, .3)); }, { tr: "fade" });
shot([9, 3], fly(W, [320, 380, 1.5], 1.8), function (u, d, t) { return pp() + Z.cover(320, 380, 1.05, { kind: "tissue" }) + label(330, 372, 420, 530, "ورقة خفيفة", ORANGE, at(u, 1.0, .5), 22); });
// 10 · the link-in-bio hook over the veins; 11 · «نرجع لعينك» the phone drops and the eye comes back
function veinsScene(t) { return paper() + eye(t, { circle: .5, kind: "blood", cut: 1, layer: "veins" }); }
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(veinsScene(t), u, { phase: "in", w: 640, h: 786 }); }, { tr: "fade" });
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return LINKHOOK.frame(veinsScene(t), u, { phase: "out", w: 640, h: 786 }); });
// under the veins: a ring of muscle round the eye
shot([11, 1], fly(W, [320, 440, 1.5], 1.8), function (u, d, t) { var k = at(u, .2, 1); return pp() + eye(t, { circle: .4, kind: "blood", cut: 1, layer: k > .5 ? "both" : "veins" }) + label(400, 470, 520, 640, "عضلة", MUSC, at(u, 1.1, .5), 24); });
shot([11, 2], fly([320, 440, 1.5], [320, 360, .95], 1.8), function (u, d, t) { return pp() + eye(t, { circle: .3, kind: "blood" }) + Z.muscleRing(320, 330, 1.45 * .95 / .95, { k: at(u, .2, 1.2) }) + label(560, 300, 520, 110, "العضلة الدايرية", MUSC, at(u, 1.3, .5), 22); });
// 12 · it closes your eye every blink… like you just did
shot(12, still(320, 360, .95), function (u, d, t) {
  var c = (u % 1.3) / 1.3, b = c < .25 ? Math.sin(c / .25 * Math.PI) : 0;
  return pp() + eye(t, { blink: b }) + Z.muscleRing(320, 330, 1.45, { k: 1, squeeze: b }) + label(560, 300, 520, 110, "العضلة الدايرية", MUSC, 1, 22);
});
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { var c = (u % 1.0) / 1.0, b = c < .3 ? Math.sin(c / .3 * Math.PI) : 0; return pp() + eye(t, { blink: b }) + chip("رمشة", 320, 650, ORANGE, at(u, .1, .3)); }, { tr: "out" });
shot([12, 2], still(W[0], W[1], W[2]), function (u, d, t) { var b = Math.sin(clamp((u - .2) / .35) * Math.PI); return pp() + eye(t, { blink: b }) + chip("زي ما عملت دلوقتي", 320, 650, ORANGE, 1, 22); });
// 13 · dark red, and it shows through the skin too
shot(13, fly(W, [320, 440, 1.5], 1.8), function (u, d, t) { return pp() + eye(t, { circle: .5, kind: "blood", cut: 1, layer: "muscle" }) + chip("أحمر غامق", 320, 640, MUSC, at(u, .6, .3), 22); });
shot([13, 1], still(320, 440, 1.5), function (u, d, t) { return pp() + eye(t, { circle: .5, kind: "blood", cut: 1, layer: "both" }) + label(250, 470, 160, 640, "عروق", VEINC, at(u, .1, .5), 22) + label(400, 485, 480, 640, "عضلة", MUSC, at(u, .4, .5), 22); });
shot([13, 2], fly([320, 440, 1.5], W, 1.8), function (u, d, t) { var k = at(u, 0, 1.4); return pp() + eye(t, { circle: .5 + .5 * k, kind: "blood", cut: 1 - k, layer: "both" }); });
// 14 · everyone has them… so why only some people? four eyes
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + grid4(t, [at(u, 0, .3), at(u, .4, .3), at(u, .8, .3), at(u, 1.2, .3)]).replace(/صبغة زيادة|دهن أقل|جلد أرفع/g, "؟"); }, { tr: "fade" });
shot([14, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + grid4(t, [1, 1, 1, 1]).replace(/صبغة زيادة|دهن أقل|جلد أرفع/g, "؟") + q(320, 470, at(u, .1, .3), 160); });
// 15 · thinner skin by inheritance, or less fat under the eye
shot(15, fly(W, [476, 209, 1.9], 1.8), function (u, d, t) { return pp() + grid4(t, [1, 1, 1, 1]); });
shot([15, 1], fly([476, 209, 1.9], [164, 591, 1.9], 1.8), function (u, d, t) { return pp() + grid4(t, [1, 1, 1, 1]); });
// 16 · extra pigment, more common in darker skin
shot(16, fly([164, 591, 1.9], [476, 591, 1.9], 1.8), function (u, d, t) { return pp() + grid4(t, [1, 1, 1, 1]); });
shot([16, 2], fly([476, 591, 1.9], W, 1.8), function (u, d, t) { return pp() + grid4(t, [1, 1, 1, 1]); });
// 17 · staying up? not the cause, it makes what's there worse: 3 a.m.
function clock(x, y, s, h, m) { var a = (h % 12 + m / 60) / 12 * 360, b = m / 60 * 360;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', solid([[0, -60], [42, -42], [60, 0], [42, 42], [0, 60], [-42, 42], [-60, 0], [-42, -42]], "#fbf8f1", 3) +
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) { var r = i * 30 * Math.PI / 180; return '<path d="M' + f(Math.sin(r) * 46) + ' ' + f(-Math.cos(r) * 46) + ' L' + f(Math.sin(r) * 52) + ' ' + f(-Math.cos(r) * 52) + '" stroke="' + INK + '" stroke-width="' + (i % 3 ? 2 : 4) + '"/>'; }).join("") +
    '<path d="M0 0 L' + f(Math.sin(a * Math.PI / 180) * 28) + ' ' + f(-Math.cos(a * Math.PI / 180) * 28) + '" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><path d="M0 0 L' + f(Math.sin(b * Math.PI / 180) * 42) + ' ' + f(-Math.cos(b * Math.PI / 180) * 42) + '" stroke="' + ORANGE + '" stroke-width="3.5" stroke-linecap="round"/><circle r="5" fill="' + INK + '"/>'); }
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + '<rect width="640" height="786" fill="#2a3550" opacity="' + f(.18 * at(u, 0, .6)) + '"/>' + eye(t, { circle: 1, kind: "blood", curl: .4 }) + clock(110, 120, .9, 3, (u * 40) % 60) + chip("٣ الفجر", 250, 120, INK, at(u, .2, .3), 20); }, { tr: "fade" });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + '<rect width="640" height="786" fill="#2a3550" opacity=".18"/>' + eye(t, { circle: 1, kind: "blood", curl: .4 }) + clock(110, 120, .9, 3, 20 + u * 10) + chip("بيزوّد", 320, 660, ORANGE, at(u, .1, .3), 24); });
// 18 · a pale face, wider veins, so they show more
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1); return pp() + eye(t, { circle: 1, kind: "blood", tone: k > 0 ? "#f3e6de" : null, curl: .4 }) + '<rect width="640" height="786" fill="#f3e6de" opacity="' + f(.15 * k) + '"/>' + chip("وش باهت", 320, 660, MUTE, at(u, .3, .3), 22); });
shot([18, 1], fly(W, [320, 440, 1.5], 1.8), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood", tone: "#f3e6de", cut: at(u, 0, 1), layer: "veins" }) + chip("العروق بتوسع", 320, 640, VEINC, at(u, 1.0, .3), 22); });
// 19 · rubbing, allergies, and age thins the skin
shot(19, fly([320, 440, 1.5], W, 1.8), function (u, d, t) {
  var hx = 300 + 50 * Math.sin(t * 9) * at(u, .3, .3);
  return pp() + eye(t, { circle: 1, kind: "blood", blink: .7 }) + G("", PERSON.handTap([hx, 470], -2.3, .9, { sleeve: "#c9a77c" }), at(u, .2, .4)) + chip("فرك", 120, 120, ORANGE, at(u, .3, .3)) + chip("حساسية", 300, 120, ORANGE, at(u, 1.0, .3));
});
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skinBlock(40, 330, 1.25, { thin: true }) + chip("مع السن", 180, 170, OLIVE, at(u, .1, .3)) + chip("بيرق أكتر", 320, 520, ORANGE, at(u, .4, .3), 22); }, { tr: "fade" });
// 20 · what helps: a cold compress in the morning, sunscreen, stop rubbing
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood" }) + q(560, 680, at(u, .1, .3)); }, { tr: "fade" });
shot([20, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.coldPack(320, 380, 1.15) + chip("كمادة باردة", 320, 140, BLUE, at(u, .1, .3)) + chip("الصبح", 320, 620, OLIVE, at(u, .4, .3), 20); }, { tr: "fade" });
shot([20, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.coldPack(320, 380, 1.15) + chip("بتضيّق العروق", 320, 140, BLUE, at(u, 0, .3)) + check(320, 600, .8, at(u, .2, .6), OLIVE); });
shot([20, 3], still(W[0], W[1], W[2]), function (u, d, t) {
  var s = '<g transform="translate(320 360)">' + solid([[-46, -130], [46, -130], [54, 120], [-54, 120]], "#f4f2ec", 3) + solid([[-30, -170], [30, -170], [30, -130], [-30, -130]], "#f2b84a", 3) + '<rect x="-40" y="-40" width="80" height="80" rx="40" fill="#f2b84a" stroke="' + INK + '" stroke-width="2"/>' + T("SPF", 0, 10, 26, INK, 800) + T("50", 0, 80, 30, ORANGE, 800) + '</g>';
  return pp() + s + chip("واقي شمس", 320, 140, OLIVE, at(u, .1, .3));
}, { tr: "fade" });
shot([20, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: .8, kind: "blood" }) + G("", PERSON.handTap([300, 470], -2.3, .9, { sleeve: "#c9a77c" }), .9) + cross(320, 470, 1.6, at(u, .2, .5)) + chip("بطّل تفرك", 320, 660, ORANGE, at(u, .4, .3)); }, { tr: "fade" });
// 21 · to hide them, a peach concealer cancels the blue
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.concealer(230, 300, 1.15, { swipe: at(u, .3, .3) > .5 }) + chip("كونسيلر خوخي", 320, 110, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.wheel(320, 330, 1.9) + chip("الخوخي", 470, 130, ORANGE, at(u, .3, .3)) + chip("الأزرق", 170, 560, BLUE, at(u, .6, .3)) + chip("يلغي بعض", 320, 650, INK, at(u, 1.0, .3)); }, { tr: "fade" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .1, 1.2); return pp() + eye(t, { circle: 1 - .75 * k, kind: "blood" }) + check(540, 640, .8, at(u, 1.0, .5), OLIVE); }, { tr: "fade" });
// 22 · the myth: dark circles mean you didn't sleep… no: ten hours and they stay
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood", blink: .6 }) + chip("منمتش؟", 320, 120, MUTE, at(u, .1, .3), 24); }, { tr: "fade" });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood", blink: .6 }) + chip("منمتش؟", 320, 120, MUTE, 1, 24) + cross(320, 120, 1.4, at(u, 0, .4)); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { var h = Math.min(10, Math.floor(u * 6)); return pp() + eye(t, { circle: 1, kind: "blood" }) + clock(120, 120, .8, (12 + h) % 12, 0) + bigNum(h + "", "ساعات", 400, 130, at(u, 0, .3), ORANGE, 70); });
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: 1, kind: "blood" }) + clock(120, 120, .8, 10, 0) + bigNum("10", "ساعات", 400, 130, 1, ORANGE, 70) + label(300, 470, 320, 660, "لسه مكانها", PURP, at(u, .2, .5), 24); });
// 23 · in short: thin skin, dark blood and muscle under it, and light passes through
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eye(t, { circle: .6, kind: "blood", cut: at(u, 0, .8), layer: "both" }); }, { tr: "fade" });
shot([23, 1], fly(W, [320, 440, 1.5], 1.8), function (u, d, t) { return pp() + eye(t, { circle: .6, kind: "blood", cut: 1, layer: "both" }) + chip("جلد رفيع", 320, 600, OLIVE, at(u, .3, .3)); });
shot([23, 2], still(320, 440, 1.5), function (u, d, t) { return pp() + eye(t, { circle: .6, kind: "blood", cut: 1, layer: "both" }) + label(250, 470, 160, 640, "دم غامق", VEINC, at(u, .1, .5), 22) + label(400, 485, 480, 640, "عضلة", MUSC, at(u, .5, .5), 22); });
shot([23, 3], fly([320, 440, 1.5], W, 1.8), function (u, d, t) {
  var rays = ""; for (var i = 0; i < 5; i++) { var p = (t * .6 + i / 5) % 1; rays += '<path d="M' + (150 + i * 80) + ' 0 L' + (230 + i * 60) + ' 440" stroke="#f6d56a" stroke-width="10" opacity="' + f(.35 * (1 - p)) + '" stroke-linecap="round"/>'; }
  return pp() + eye(t, { circle: .6, kind: "blood", cut: 1, layer: "both" }) + rays + chip("النور بيعدي", 320, 120, "#c89a1e", at(u, .6, .3));
});
// 24 · the oddest: that muscle closes your eye about 15,000 times a day
shot(24, still(320, 360, .95), function (u, d, t) { var c = (u % .7) / .7, b = c < .3 ? Math.sin(c / .3 * Math.PI) : 0; return pp() + eye(t, { blink: b }) + Z.muscleRing(320, 330, 1.45, { k: .9, squeeze: b }); }, { tr: "fade" });
shot([24, 2], still(320, 360, .95), function (u, d, t) {
  var c = (u % .7) / .7, b = c < .3 ? Math.sin(c / .3 * Math.PI) : 0, n = Math.round(15000 * at(u, 0, d * .8));
  return pp() + eye(t, { blink: b }) + Z.muscleRing(320, 330, 1.45, { k: .9, squeeze: b }) + numBox(n.toLocaleString("en-US"), 320, 690, at(u, 0, .3), 50);
});
shot([24, 3], still(320, 360, .95), function (u, d, t) { return pp() + eye(t, {}) + Z.muscleRing(320, 330, 1.45, { k: .9 - .5 * at(u, 0, 1) }) + numBox("15,000", 320, 690, 1, 50) + chip("في اليوم", 320, 600, ORANGE, at(u, .1, .3)); });
// 25 · next time someone says you look tired… «no, I'm just a little see-through»
shot(25, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + friends(t, at(u, .1, .6), true) + chip("شكلك تعبان", 470, 250, ORANGE, at(u, .4, .3)); }, { tr: "fade" });
shot([25, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + friends(t, 1, false) + chip("شكلك تعبان", 470, 250, ORANGE, 1) + chip("قوله…", 190, 250, BLUE, at(u, .2, .3)); });
shot([25, 3], fly(W, [320, 440, 1.3], 1.8), function (u, d, t) { return pp() + eye(t, { circle: .4, kind: "blood", cut: at(u, .1, 1), layer: "both", curl: .7 }) + chip("أنا بس شفاف حبتين", 320, 650, PURP, at(u, .9, .3), 24); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: «مالك؟ شكلك تعبان». line 1: the mirror, the dark circle. line 2: the skin opens: it's your blood
  var s = "", l1 = LN[1], l2 = LN[2];
  if (li === 0) s += G('translate(-16 0) scale(.95)', '<rect x="-100" y="-100" width="900" height="900" fill="#eee5d0"/>' + friends(t, clamp((t - .6) / .7), t > 2.4)) + chip("مالك؟", 470, 130, ORANGE, clamp((t - 2.4) / .3));
  else if (li === 1) s += Z.eyeFront(304, 300, 1.45, { circle: clamp((t - l1.start) / 1.2), kind: "blood", curl: .55, blink: blinkAt(t) });
  else s += Z.eyeFront(304, 300, 1.45, { circle: 1, kind: "blood", curl: .55, blink: blinkAt(t), cut: clamp((t - l2.start - .8) / 1.4), layer: "veins" });
  return s;
};
SCENE.bumper = function (u, t) { return Z.eyeFront(90, 110, .4, { circle: 1, kind: "blood", blink: blinkAt(t * 1.4) }); };
SCENE.outro = function (svg, u, t) {
  return '<rect width="600" height="280" fill="#eee5d0"/>' + Z.eyeFront(170, 110, .62, { circle: .6, kind: "blood", cut: 1, layer: "both", blink: blinkAt(t) }) + Z.skinBlock(380, 70, .5, { thin: true }) +
    callout("1", 450, 40, ease(u / .3)) + callout("2", 120, 200, ease(u / .3 - .5)) + callout("3", 230, 200, ease(u / .3 - 1)) + callout("4", 560, 200, ease(u / .3 - 1.5));
};
