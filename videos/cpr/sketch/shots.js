// ── «إيديك مكان قلبه» (CPR) — shots. Drawings approved on ../review-drawings.jpg: panels.js → parts.js (DR[n](t)), scene.js (the room, CP.scene),
// body.js (the lying body cut open), seine.js. Rule of the episode: after every movement outside, the camera goes in and shows what it does inside.
// Camera: dead still, then an eased fly. Life: the pushes (measured, clip cprFront), the heart, the blood, the wave on the monitor.
var W = [320, 393, 1], RED = "#b3261e", GRN = "#2e7d4f", BLU = "#2f6db0", ORG = "#c96a1f";
(function () { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = CP.DEFS; document.body.insertBefore(s, document.body.firstChild); })();
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };   // the drawings carry their own shading
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function cam(x, y, z) { return [Math.max(320 / z, Math.min(640 - 320 / z, x)), Math.max(393 / z, Math.min(786 - 393 / z, y)), z]; }   // never past the edge of the drawing
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c[2] >= 1 ? cam(c[0], c[1], c[2]) : c; }; }
function sc(start, cm, fn, tr) { shot(start, cm, function (u, d, t) { window.DRX = window.DRX || {}; for (var k in DRX) delete DRX[k]; DR.lb = 1; return '<g data-flat="1">' + DR.dark + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function chp(x, y, txt, col, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", DR.chip(0, 0, txt, col)); }
function lb(px, py, lx, ly, txt, col, k) { return op(k == null ? 1 : k, DR.lab(px, py, lx, ly, txt, col)); }
function xm(x, y, s, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G("translate(" + f(x) + " " + f(y) + ") scale(" + (s * k).toFixed(3) + ")", '<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#c3203a" stroke-width="10" stroke-linecap="round"/>'); }
function room(t, o) { return CP.scene(Object.assign({ t: t }, o || {})); }
function siren(t, k) { var a = .5 + .5 * Math.sin(t * 9); return op(k, '<g style="mix-blend-mode:screen"><rect width="640" height="786" fill="url(#cpSr)" opacity="' + (.75 * a).toFixed(2) + '"/><rect width="640" height="786" fill="url(#cpSb)" opacity="' + (.75 * (1 - a)).toFixed(2) + '"/></g>'); }
(function () { var s = document.querySelector("svg"); s.insertAdjacentHTML("beforeend", '<defs><radialGradient id="cpSr" cx="0" cy=".2" r=".9"><stop offset="0" stop-color="#ff3020"/><stop offset="1" stop-color="#ff3020" stop-opacity="0"/></radialGradient><radialGradient id="cpSb" cx="1" cy=".2" r=".9"><stop offset="0" stop-color="#2060ff"/><stop offset="1" stop-color="#2060ff" stop-opacity="0"/></radialGradient></defs>'); })();

// one unbroken move: the room, through the shirt into the chest (at tin), then up the neck to the brain (at tup)
var b2 = .1715;
function dive(t, tin, tup) { var p = CP.press(t), h = CP.handAt(0), kz = Math.exp(Math.log(1.25) * ease(t / Math.max(.6, tin)) + Math.log(6.67 / 1.25) * ease((t - tin) / 1.5)), up = ease((t - tup) / 1.7), k = kz * (1 + .12 * up);
  function b2s(x, y) { return [h[0] + (x - 948) * b2, h[1] + (y + 88) * b2]; } var fa = b2s(980, 96), fb = b2s(400, 170), z = ease(t / (tin + 1.2)), fx = lerp(lerp(320, fa[0], z), fb[0], up), fy = lerp(lerp(393, fa[1], z), fb[1], up), gx = Math.max(320 / kz, Math.min(640 - 320 / kz, fx)), gy = Math.max(393 / kz, Math.min(786 - 393 / kz, fy)), q = t < tup ? clamp((kz - 3) / 3) : 1; fx = lerp(gx, fx, q); fy = lerp(gy, fy, q);
  var cm = "translate(320 393) scale(" + k.toFixed(4) + ") translate(" + (-fx).toFixed(2) + " " + (-fy).toFixed(2) + ")", inn = clamp((kz - 2.6) / 2.4), feed = clamp((t - tin - 1.6) / (tup + 1.6 - tin - 1.6));
  return DR.dark + (inn < 1 ? G(cm, room(t)) : "") + op(inn, inn > 0 ? DR.dark + G(cm, G("translate(" + h[0] + " " + h[1] + ") scale(" + b2 + ") translate(-948 88)", DR.handsOn(p.c, { sleeve: "#c98a3a" }) + DR.bodyAt(t, { shadow: false, brain: .15 + .85 * feed, art: .1 + .9 * feed, face: .35 + .5 * feed, ox: .55 + .4 * feed }))) : ""); }

// the chest cut, pushed to c by hand (slow, so the squeeze is seen)
function chest(t, c, n, o) { return DR.view(690, -330, 540, DR.handsOn(c, { sleeve: "#c98a3a" }) + DR.bodyAt(t, Object.assign({ c: c, flow: n, heart: { sq: c, drops: 1, open: c > .15 && !(o && o.fill) ? 1 : 0, vf: .1 } }, o || {}))); }

// ── 4–6 · what happened to his heart: into his chest, the spark, the storm ──
sc(4, flies(W, [[4, 0, .1, 1.3, cam(190, 580, 2.3)]]), function (u, t) { return room(t, { who: "none" }); });
sc(5, flies(cam(300, 160, 1.7), [[5, 1, .5, 1.5, W]]), function (u, t) { DR.lb = 1; return DR[7](u + .02); });
sc(6, flies(cam(330, 300, 1.55), [[6, 0, .55, 1.4, W], [6, 2, -.05, 1.1, cam(320, 640, 1.22)]]), function (u, t) { return DR[8](t) + chp(320, 556, "مفيش دم طالع", RED, KK(6, 2, .15)); });
// ── 7 · four minutes: the brain ──
sc(7, flies(W, [[7, 1, -.1, 1.5, cam(200, 290, 1.6)]]), function (u, t) { DRX.mn = 1.676 * KK(7, 0, .1, 1.5); DRX.br = lerp(.6, .04, KK(7, 1, 0, 1.8)); return DR[9](t); });
// ── 8–11 · what your hands do ──
sc(8, flies(W, [[8, 0, 0, 1.25, cam(190, 540, 2.2)]]), function (u, t) { return room(t); });
sc(9, flies(cam(350, 330, 1.35), [[9, 0, .5, 1.3, W]]), function (u, t) { DR.lb = 0; var s = DR[3](t); DR.lb = 1; return s + lb(395, 380, 510, 110, "القلب", RED, KK(9, 0, .1)) + lb(290, 236, 150, 90, "عضمة الصدر", ORG, KK(9, 1, .1)) + lb(330, 650, 200, 740, "العمود الفقري", BLU, KK(9, 1, .75)); });
sc(10, flies(W, [[10, 1, -.1, 1, cam(330, 420, 1.28)]]), function (u, t) { var c = KK(10, 0, .15, .55), rel = KK(10, 1, .35, .35), c2 = KK(10, 1, .72, .35), k = c * (1 - .85 * rel) + .85 * c2 * rel; return chest(t, k, .92 * c + .9 * c2) + DR.arrow(560, 60 + 26 * k, 560, 150 + 26 * k, RED, 15) + chp(330, 672, "بيتعصر", RED, KK(10, 1, .05)); });
sc([10, 2], flies(cam(330, 200, 1.45), [[10, 2, .2, 1.2, W]]), function (u, t) { return DR[6](u + .1); });
sc(11, flies(W, [[11, 2, -.1, 1.3, cam(330, 420, 1.35)]]), function (u, t) { var c = 1 - KK(11, 0, .35, .8); return chest(t, c, .92 + .08 * (1 - c), { fill: 1, back: 1 + .9 * KK(11, 1, .2, 2.4), heart: { sq: c * (1 - .1 * Math.sin(t * 2)), drops: 1, open: 0, vf: .08 } }) + op(1 - KK(11, 2, -.1, .3), DR.arrow(560, 170 - 30 * (1 - c), 560, 70 - 30 * (1 - c), GRN, 15)) + lb(598, 566, 470, 690, "دم راجع للقلب", BLU, KK(11, 1, .5) * (1 - KK(11, 2, -.1, .3))) + chp(330, 640, "بيتملي", BLU, KK(11, 2, .6)); });
// ── 12 · the sponge: squeezed on «تعصرها», let go on «تسيبها» ──
sc(12, still(320, 393, 1), function (u, t) { var a = KK(12, 1, -.05, .3), b = KK(12, 2, -.05, .4), P0 = CP.press; CP.press = function () { var c = a * (1 - b); return { c: c, n: 0, up: b > 0, flow: .92 * a + .08 * b, back: b }; }; var s = DR[10](t); CP.press = P0; return s; });
// ── 13–14 · the link, and back to him ──
sc(13, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(room(t), u, { phase: "in" }); });
sc(14, flies(W, [[14, 1, -.1, 1.4, cam(200, 560, 1.7)]]), function (u, t) { return LINKHOOK.frame(room(t, { who: "none" }), u, { phase: "out" }); });
// ── 15 · shake him, call him (measured clip shakeHim); inside, nobody answers; the gasp; the phone (measured clip callSpeaker) ──
function shout(t) { var s = "", i; for (i = 0; i < 3; i++) { var v = (t * 1.6 + i / 3) % 1; s += '<path d="M' + f(196 - 20 - 46 * v) + " " + f(372 + 34 * v) + " q-16 14 -10 " + f(26 + 22 * v) + '" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="' + (1 - v).toFixed(2) + '"/><path d="M' + f(196 - 20 - 46 * v) + " " + f(372 + 34 * v) + " q-16 14 -10 " + f(26 + 22 * v) + '" fill="none" stroke="#c96a1f" stroke-width="4" stroke-linecap="round" opacity="' + (1 - v).toFixed(2) + '"/>'; } return s; }
sc(15, function () { return cam(200, 480, 1.55); }, function (u, t) { return room(t, { who: "shake", u: u + .2 }) + shout(t); });
sc([15, 1], flies(cam(250, 330, 1.5), [[15, 1, .75, 1.3, W]]), function (u, t) { var j = Math.exp(-u * 1.6) * Math.sin(u * 17) * 9; return DR.view(20 + j, -330, 760, CP.body({ t: t, shadow: false, ox: .35, brain: .25, art: 0, art1: .15, face: .3, heart: { vf: 1, open: .2 }, cloth: "#4f7f8f" })) + chp(150, 300 - 40, "مش بيرد", RED, KK(15, 1, .1)) + chp(500, 700, "مفيش نفَس", RED, KK(15, 1, .85)); });
sc([15, 2], function () { return cam(150, 556, 3.5); }, function (u, t) { var g = Math.max(0, Math.sin((u - .25) * 4.2)) * (u < 1.05 ? 1 : 0); return room(t, { who: "none", mouth: g > .12 ? "open" : "neutral", gasp: g }) + (g > .15 ? [0, 1, 2].map(function (i) { var v = (u * 2.6 + i / 3) % 1; return G("translate(" + f(147) + " " + f(505 + 38 * v) + ") scale(.5)", '<path d="M-10 -12 L0 10 L10 -12 L0 -6Z" fill="#3f9fe0" stroke="#174a70" stroke-width="2" opacity="' + (g * (1 - v * .5)).toFixed(2) + '"/>'); }).join("") : ""); });
hud([15, 2], [15, 3], function (u) { return '<g data-flat="1">' + chp(470, 100, "شهقة، مش نفَس", RED, (u - .2) / .35) + "</g>"; });
sc([15, 3], function () { return cam(215, 430, 1.6); }, function (u, t) { return room(t, { who: "call", u: .55 + u }); });
sc([15, 4], flies(W, [[15, 4, 0, 1, cam(420, 420, 1.25)]]), function (u, t) { return DR[12](u); });
// ── 16 · where the hand goes ──
sc(16, flies(W, [[16, 0, .1, 1.3, cam(260, 590, 1.35)]]), function (u, t) { return room(t, { who: "none" }) + chp(330, 480, "على ضهره… على الأرض", GRN, KK(16, 0, .4)); });
sc([16, 1], flies(W, [[16, 1, .3, 1.3, cam(346, 340, 1.5)]]), function (u, t) { DR.lb = 0; var s = DR[13](t); DR.lb = 1; return s + lb(405, 362, 480, 520, "نص الصدر", RED, KK(16, 1, .3) * (1 - KK(16, 2, -.1, .25))) + lb(372, 300, 446, 190, "الإيد التانية فوق", GRN, KK(16, 2, .05)); });
// ── 17–18 · straight arms, how deep, how fast ──
sc(17, function () { return cam(200, 420, 1.5); }, function (u, t) { var h = CP.handAt(CP.press(t).c), k = KK(17, 0, .15, .5); return room(t) + op(k, [-1, 1].map(function (s) { return '<path d="M' + f(h[0] + 6 + s * 62) + " " + f(h[1] - 186) + " L" + f(h[0] + 6 + s * 12) + " " + f(h[1] - 14) + '" stroke="#fff" stroke-width="7" stroke-dasharray="12 9" opacity=".9"/><path d="M' + f(h[0] + 6 + s * 62) + " " + f(h[1] - 186) + " L" + f(h[0] + 6 + s * 12) + " " + f(h[1] - 14) + '" stroke="#2e7d4f" stroke-width="4" stroke-dasharray="12 9"/>'; }).join("")) + (window.__t > CS(17, 1) ? op(KK(17, 1, .05), DR.arrow(330, 330, 330, 430 + 14 * CP.press(t).c, RED, 12)) : ""); });
sc([17, 2], still(320, 393, 1), function (u, t) { DR.lb = 0; var s = DR[14](t); DR.lb = 1; return s + chp(320, 725, "من 5 لـ 6 سنتي", RED, KK(17, 2, .15)); });
sc(18, flies(W, [[18, 0, .2, 1.3, cam(320, 300, 1.3)]]), function (u, t) { var p = CP.press(t); return DR.dark + DR.view(660, -400, 600, DR.handsOn(p.c, { sleeve: "#c98a3a" }) + DR.bodyAt(t, { shadow: false })); });
hud(18, [18, 1], function (u, t) { var p = CP.press(t); return '<g data-flat="1">' + chp(320, 90, "ضغطتين في الثانية", GRN, u / .35) + [0, 1].map(function (i) { var on = (p.n % 2) === i ? 1 - Math.min(1, p.ph * 1.6) : 0; return '<circle cx="' + (296 + i * 48) + '" cy="142" r="' + f(12 + 6 * on) + '" fill="' + (on > .05 ? "#e8434a" : "#f6efdf") + '" stroke="#2a2016" stroke-width="2.4"/>'; }).join("") + "</g>"; });
sc([18, 1], still(320, 393, 1), function (u, t) { var p = CP.press(t); return DR.view(690, -330, 540, DR.handsOn(p.c, { sleeve: "#c98a3a" }) + DR.bodyAt(t)) + op(p.up ? 1 - p.c : .15, DR.arrow(560, 170, 560, 60, GRN, 15)) + chp(320, 725, "سيبه يرجع لآخره", GRN, KK(18, 1, .15)); });
// ── 19 · a quarter of the blood, and the brain it saves ──
sc(19, flies(cam(320, 230, 1.35), [[19, 1, -.1, 1.2, W]]), function (u, t) { return DR[15](t); });
sc([19, 2], flies(W, [[19, 2, .2, 1.2, cam(240, 330, 1.35)]]), function (u, t) { var p = CP.press(t); return DR.view(36, -130, 640, CP.body({ t: t, shadow: false, c: p.c, ox: .75, blood: 1, flow: p.flow, brain: lerp(.2, .85, KK(19, 2, .1, 1.4)), art: .9, face: .7, heart: { sq: p.c, open: .4 } })) + chp(250, 610, "المخ لسه عايش", GRN, KK(19, 2, .35)); });
// ── 20 · the rib; keep going until the ambulance ──
sc(20, flies(cam(249, 270, 1.9), [[20, 1, -.1, 1.2, W]]), function (u, t) { DRX.heal = u < CS(20, 1) - CS(20) + .1 ? -1 : (T_(20, 1) - .35) / .55; return DR[16](t); });
sc([20, 2], flies(W, [[20, 2, .1, 1.5, cam(210, 480, 1.35)]]), function (u, t) { return room(t) + siren(t, u / .5); });
// ── 21–23 · the defibrillator, and what the shock really does ──
sc(21, flies(cam(330, 600, 1.22), [[21, 1, -.1, 1.3, W]]), function (u, t) { return DR[17](t); });
hud([21, 2], 22, function (u) { return '<g data-flat="1">' + G("translate(496 700)", '<path d="M-124 -34 H124 Q134 -34 134 -24 V24 Q134 34 124 34 H-60 L-92 56 L-88 34 H-124 Q-134 34 -134 24 V-24 Q-134 -34 -124 -34Z" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4" opacity="' + ease(u / .3).toFixed(2) + '"/>' + op(u / .3, T("«الزق اللزقتين على صدره»", 0, 7, 20, "#2a2016", 800))) + "</g>"; });
sc(22, flies(W, [[22, 1, 0, 1.3, cam(320, 420, 1.12)]]), function (u, t) { var z = (t * 2.2) % 1; return DR.view(752, -78, 330, CP.heartWhole({ t: t, ox: .4, open: .2, drops: .5, flow: 0 })) + CP.monitor(40, 590, 560, 170, function () { return "flat"; }, t, { col: "#ffd84a" }) + op(KK(22, 1, .1) * (z < .5 ? 1 : .35), G("translate(320 230)", CP.spark(0, 0, 170, 5 + Math.floor(t * 2.2)))) + xm(320, 330, 4.2, (window.__t - CS(22, 2)) / .3); });
hud([22, 1], 23, function (u) { return '<g data-flat="1">' + chp(320, 64, "الصدمة بتشغّل قلب واقف؟", BLU, (u - .1) / .35) + "</g>"; });
sc(23, flies(W, [[23, 1, .5, 1.4, cam(320, 640, 1.22)]]), function (u, t) { return DR[18](Math.min(3.95, u * .88 + .1) % 3.2 + (u * .88 + .1 > 3.2 ? 1.9 + .001 : 0)) + chp(320, 556, u < .95 ? "رعشة" : u < 2 ? "لحظة سكون" : "إيقاع", u < .95 ? RED : u < 2 ? ORG : GRN, 1); });
// ── 24 · children and drowning: breaths too ──
sc(24, flies(cam(300, 260, 1.35), [[24, 1, 0, 1.4, W]]), function (u, t) { return DR[19](t); });
sc([24, 2], function () { return cam(200, 450, 1.45); }, function (u, t) { return room(t) + chp(250, 686, "اضغط وبس", GRN, KK(24, 3, -.05)); });
// ── 25 · in short ──
sc(25, flies(W, [[25, 1, -.2, 1.4, cam(140, 580, 2.3)]]), function (u, t) { return room(t, { who: "none" }); });
hud([25, 1], [25, 2], function (u) { return '<g data-flat="1">' + chp(320, 110, "1 · مش بيرد ومش بيتنفس", RED, u / .3) + "</g>"; });
sc([25, 2], function () { return cam(215, 430, 1.6); }, function (u, t) { return room(t, { who: "call", u: 1.7 + u }); });
hud([25, 2], [25, 3], function (u) { return '<g data-flat="1">' + chp(320, 110, "2 · اطلب الإسعاف", ORG, u / .3) + "</g>"; });
sc([25, 3], function () { return cam(346, 350, 1.35); }, function (u, t) { DR.lb = 0; var s = DR[13](t); DR.lb = 1; return s; });
hud([25, 3], [25, 4], function (u) { return '<g data-flat="1">' + chp(320, 110, "3 · نص الصدر", GRN, u / .3) + "</g>"; });
sc([25, 4], flies(W, [[25, 4, .3, 1.4, cam(330, 420, 1.2)]]), function (u, t) { var p = CP.press(t); return DR.dark + DR.view(660, -400, 600, DR.handsOn(p.c, { sleeve: "#c98a3a" }) + DR.bodyAt(t, { shadow: false })) + siren(t, .8 * ease(u / .6)); });
hud([25, 4], 26, function (u) { return '<g data-flat="1">' + chp(320, 80, "4 · جامد وبسرعة، ومتقفش", RED, u / .3) + "</g>"; });
// ── 26 · the face of the training doll ──
sc(26, flies(cam(419, 560, 1.45), [[26, 1, -.1, 1.5, cam(384, 281, 1.4)]]), function (u, t) { return '<rect width="640" height="786" fill="#e9dcc0"/><rect y="640" width="640" height="150" fill="#cbb891"/>' + DR[20](t); });
sc([26, 2], flies(W, [[26, 2, .7, 1.8, cam(330, 560, 1.35)]]), function (u, t) { return CP.seine(t, { mask: ease((u - .3) / 1.2) }); });
hud([26, 2], 27, function (u) { return '<g data-flat="1">' + chp(320, 70, "نهر السين، باريس", BLU, (u - .15) / .35) + chp(320, 126, "«بيتقال»… محدش متأكد", "#2a2016", KK(26, 3, .1)) + "</g>"; });

// ── the hook card: his hands outside, his heart inside, his brain fed, in one move ──
SCENE.intro = function (svg, t, li) { window.__t = t; DR.lb = 1; var c1 = CS(1), c2 = CS(2);
  return '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">' + G("translate(0 -43) scale(.95)", dive(t, c1 - 1.15, c2 - .1)) +
    op(ease((t - c1 - .55) / .3) * (1 - ease((t - c2 + .1) / .3)), G("translate(500 610)", CP.press(t).up ? DR.chip(0, 0, "بيتملي", BLU) : DR.chip(0, 0, "بيتعصر", RED))) + op(ease((t - c2 - 1.05) / .3), DR.chip(456, 610, "الدم وصل للمخ", RED)) + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; var p = CP.press(t); return '<rect x="10" y="30" width="160" height="160" fill="#e9b9a0"/>' + G("translate(90 106) scale(.24) translate(-320 -290)", DR.view(752, -78, 330, CP.heartWhole({ t: t, ox: 1, sq: p.c, beat: p.c * .7, open: p.c > .2 ? 1 : 0, drops: 1, flow: p.flow }))); };
SCENE.outro = function (svg, u, t) { window.__t = t; var c = CP.press(t).c; return '<rect width="600" height="280" fill="#efe4cb"/>' + G("scale(.4545) translate(0 0)", G("translate(-20 440) scale(1) ", DR.handsOn(c, { sleeve: "#c98a3a" }) + DR.bodyAt(t, { shadow: false }))) + callout("1", 398, 128, ease(u / .3)) + callout("2", 452, 226, ease(u / .3 - .5)) + callout("3", 520, 262, ease(u / .3 - 1)) + callout("4", 300, 232, ease(u / .3 - 1.5)); };
