// ── «التصبغات بترجع ليه؟» — shots. The drawings are the approved panels (panels.js) over ML.*; here they get the clock and the camera.
// Camera: dead still on a drawing, then one eased fly onto the part being named. Every move and label is tied to a caption chunk.
(function () {
var Z = KH, M = MS, Q = KO, O = "#bd552f", B = "#4a6f8a", OL = "#5e653a", RD = "#a3262a", VI = "#7a3fa0", INKC = "#2a2016", W0 = [320, 393, 1];
var FULL = { x0: -400, x1: 1500, y0: -600, y1: 1500 };
function pp(s) { return paper() + Z.DEFS + WX.DEFS + ML.DEFS + '<g data-flat="1">' + s + '</g>'; }   // the drawings carry their own shading
function sm(a, b, x) { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }
function S(l, c) { return window.__t - startOf([l, c || 0]); }                                       // seconds since a caption chunk
function KK(l, c, dl, du) { return sm(0, du || .45, S(l, c) - (dl || 0)); }
function cl(x, y, z) { return [Math.max(320 / z, Math.min(640 - 320 / z, x)), Math.max(393 / z, Math.min(786 - 393 / z, y)), z]; }   // never past the edge of the drawing
function cam(l, c, a, keys) { var s = startOf([l, c]); return camPath(a, keys.map(function (q) { return [startOf([q[0], q[1]]) + q[2] - s, q[4] || 1.8, q[3]]; })); }
function op(k, g) { return k <= 0 ? "" : k >= 1 ? g : '<g opacity="' + k.toFixed(3) + '">' + g + '</g>'; }
function lin(a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; }
function tilt(x, y, a, s, g) { return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ') scale(' + (+s).toFixed(4) + ')', g); }
function popAt(x, y, k, s) { k = pop(k); return k <= 0 ? "" : '<g transform="translate(' + x + ' ' + y + ') scale(' + k.toFixed(3) + ') translate(' + -x + ' ' + -y + ')">' + s + '</g>'; }
function chip(x, y, txt, col, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var w = txt.length * 14 + 30; return '<g transform="translate(' + x + ' ' + y + ') scale(' + (+k).toFixed(3) + ')"><rect x="' + (-w / 2) + '" y="-22" width="' + w + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 6, 22, "#fbf8f1", 800) + '</g>'; }
function lab(px, py, lx, ly, txt, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var w = txt.length * 13 + 26, ax = lx < px ? lx + w / 2 : lx - w / 2, k1 = clamp(k * 1.7), ex = lerp(px, ax, k1), ey = lerp(py, ly, k1), kp = pop((k - .5) * .8);
  return '<path d="M' + px + ' ' + py + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="M' + px + ' ' + py + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#2a2016" stroke-width="1.6"/><circle cx="' + px + '" cy="' + py + '" r="4.5" fill="#2a2016" stroke="#fff" stroke-width="1.5"/>' +
    (kp > 0 ? '<g transform="translate(' + lx + ' ' + ly + ') scale(' + kp.toFixed(3) + ')"><rect x="' + (-w / 2) + '" y="-19" width="' + w + '" height="36" rx="7" fill="' + col + '"/>' + T(txt, 0, 7, 20, "#fbf8f1", 800) + '</g>' : ""); }
function arr(P, col, w, k) { k = clamp(k == null ? 1 : k); if (k <= .04) return ""; var q = [], n = 14, i; for (i = 0; i <= n; i++) { var p = M.at(P, k * i / n); q.push([p.x, p.y]); }
  var b = q[n], a = q[n - 1], an = Math.atan2(b[1] - a[1], b[0] - a[0]), s = w * 2.6, d = Z.CR(q), H = [0, 2.2, -2.2].map(function (r) { return f(b[0] + Math.cos(an + r) * s) + " " + f(b[1] + Math.sin(an + r) * s); }).join(" L");
  return '<path d="' + d + '" stroke="#fff" stroke-width="' + (w + 6) + '" fill="none" stroke-linecap="round"/><path d="M' + H + ' Z" fill="' + col + '" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"/><path d="M' + H + ' Z" fill="' + col + '"/>'; }
function crossK(x, y, r, k) { k = clamp(k); if (k <= 0) return ""; var a = clamp(k * 2), b = clamp(k * 2 - 1), d = 'M' + f(x - r) + ' ' + f(y - r) + ' L' + f(x - r + 2 * r * a) + ' ' + f(y - r + 2 * r * a) + (b > 0 ? ' M' + f(x + r) + ' ' + f(y - r) + ' L' + f(x + r - 2 * r * b) + ' ' + f(y - r + 2 * r * b) : ""); return '<path d="' + d + '" stroke="#fff" stroke-width="' + f(r * .48 + 8) + '" stroke-linecap="round"/><path d="' + d + '" stroke="#c0261f" stroke-width="' + f(r * .4) + '" stroke-linecap="round"/>'; }
function checkK(x, y, r, k) { k = clamp(k); if (k <= 0) return ""; var a = clamp(k * 3), b = clamp((k - .333) * 1.5), d = 'M' + f(x - r) + ' ' + f(y) + ' L' + f(x - r + r * .75 * a) + ' ' + f(y + r * .75 * a) + (b > 0 ? ' L' + f(x - r * .25 + r * 1.25 * b) + ' ' + f(y + r * .75 - r * 1.55 * b) : ""); return '<path d="' + d + '" stroke="#fff" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="' + d + '" stroke="#3f7a3a" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'; }
function table(y) { return '<path d="M-10 ' + y + ' H650 V800 H-10 Z" fill="#8f6238" stroke="#2a2016" stroke-width="2.4"/>' + Array.from({ length: 14 }, function (_, i) { return Z.line([[-10, y + 14 + i * 14], [240, y + 8 + i * 14 + M.rnd(i) * 6], [650, y + 10 + i * 14]], i % 2 ? "#6d4424" : "#b98a55", 2 + M.rnd(i) * 2, ' opacity=".6"'); }).join(""); }
function box(x, y, w, h, inner) { var id = "ib" + (++CLIPN); return '<g transform="translate(' + x + ' ' + y + ')"><clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="#2a2016" stroke-width="2.4"/></g>'; }
function sky() { return '<rect width="640" height="786" fill="url(#mlSky)"/>'; }
function fill(c) { return '<rect width="640" height="786" fill="' + c + '"/>'; }
// a ray that shoots from a to b, then keeps running
function ray(a, b, kind, w, k) { k = clamp(k); return k < .08 ? "" : ML.ray(a, lin(a, b, k), kind, w); }
// a quick blink every few seconds, each face on its own beat: 0 open … 1 shut
function wink(t, ph) { var x = (t + ph) % 3.3; return x < .1 ? sm(0, .1, x) : x < .15 ? 1 : x < .36 ? 1 - sm(.15, .36, x) : 0; }
function face(o) { o = Object.assign({}, o); var w = wink(window.__t, o.ph || 0), b = o.blink == null ? .16 : o.blink; o.blink = Math.max(b, lerp(b, .96, w)); return ML.face(o); }
// the people breathe and blink (the drawings themselves hold them still)
var F0 = PERSON.front; PERSON.front = function (o) { var t = window.__t, ph = (o.x || 0) * .013, fc = o.face || {}; o = Object.assign({}, o, { breath: .5 + .5 * Math.sin(t * 1.9 + ph * 3), face: Object.assign({}, fc, { eyes: (fc.eyes == null ? 1 : fc.eyes) * (1 - wink(t, ph)) }) }); return F0(o); };
function mark(x, y, sz, col, k) { k = pop(k); return k <= 0 ? "" : tilt(x, y, 0, k, ML.txt(0, 0, sz, "؟", col)); }

// ── the hook: she rubs the cream in → hides from the sun → the patch comes back in the same place → under it the cells are still at work ──
function hookCam(c, s) { return '<g transform="translate(304 330) scale(' + c[2].toFixed(4) + ') translate(' + f(-c[0]) + ' ' + f(-c[1]) + ')">' + s + '</g>'; }
function camK(a, b, k) { return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), a[2] * Math.pow(b[2] / a[2], k)]; }
var H0 = [320, 400, .95];
SCENE.intro = function (svg, t) { window.__t = t; CLIPN = 0; var s = Z.DEFS + WX.DEFS + ML.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">', a1 = LN[1].start, a2 = LN[2].start, b2 = 4.45, c2 = 5.0, r, u;
  if (t < a1 + .25) { r = ML.rub(t, .5); s += hookCam(camK(H0, [404, 420, 1.42], sm(.3, 1.6, t)), ML.face({ mood: .1, brow: .2, mel: .75, blink: .16, look: [r[0] * .1, 0], cream: ML.creamOn(502 + r[0] * .35, 446 + r[1] * .35, 0, 1 - sm(.2, 1.8, t) * .6), over: ML.hand(516 + r[0], 470 + r[1]) + ML.tube(104, 640, .62, { rot: -14 }) })); }
  if (t >= a1 - .08 && t < a2 + .25) { u = t - a1; s += op(sm(-.08, .18, u), hookCam(camK(H0, [330, 330, 1.25], sm(.1, 1.3, u)), ML.walkOut())); }
  if (t >= a2 - .08 && t < c2 + .3) { u = t - a2; var ring = sm(0, .4, t - b2), z = sm(.75, 1.75, u), bk = sm(.15, 1.5, u);   // the patch darkens back while she looks
    s += op(sm(-.08, .18, u), hookCam(camK(H0, [486, 440, 2.3], z), ML.face({ mood: lerp(-.2, -1, bk), brow: lerp(.3, 1, bk), blink: .2, look: [0, 24], mel: lerp(.12, 1, bk) }) + (ring > 0 ? '<g transform="translate(508 446) scale(' + lerp(1.5, 1, ring).toFixed(3) + ')" opacity="' + ring.toFixed(3) + '"><circle r="84" fill="none" stroke="#fff" stroke-width="9"/><circle r="84" fill="none" stroke="#a3262a" stroke-width="5" stroke-dasharray="17 9" stroke-dashoffset="' + f(-t * 22) + '"/></g>' : ""))); }
  if (t >= c2) { u = t - c2; s += op(sm(0, .28, u), hookCam(camK([320, 430, 1.75], [320, 430, .98], sm(0, 1, u)), ML.tissue({ act: 1, dark: .85 }))); }
  return s + '</g>'; };
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + WX.DEFS + ML.DEFS + '<g transform="translate(-24 4) scale(.3)">' + ML.face({ mood: -.3, brow: .7, blink: Math.max(.16, wink(t, 1.6)) }) + '</g>'; };

// 4 · so where do they come from?
shot(4, still(320, 393, 1), function () { return pp(face({ mood: -.6, brow: .8, ph: 1 }) + popAt(430, 560, (S(4) - .25) / .9, M.lens(430, 560, 196, G('translate(228 300) scale(.72)', ML.block({ patch: 1 })), "#efe4cf"))); });
// 5 · inside the skin, cells whose job is colour… melanin
shot(5, cam(5, 0, W0, [[5, 0, .55, cl(320, 350, 1.7), 1.3]]), function () { return pp(sky() + ML.block({ patch: 0, act: .25, top: 260 }) + lab(300, 336, 232, 196, "خلية اللون", O, S(5) * 1.6 - .1)); });
shot([5, 1], still(320, 393, 1), function () { return pp(Q.bg("#f3d9c4", "#c07a5a") + ML.mela(320, 520, 1.42, { act: .25 + .35 * sm(0, 1, S(5, 1)) }) + lab(400, 510, 520, 660, "مصنع اللون", O, (S(5, 1) - .2) / .5)); });
shot([5, 2], still(320, 393, 1), function (u) { return pp(fill("#8a4a24") + M.lens(320, 380, 300, Q.bg("#e8a860", "#8e4417") + Array.from({ length: 46 }, function (_, i) { return ML.grain(60 + M.rnd(i * 3) * 520 + 5 * Math.sin(u * 2 + i * 2.1), 110 + M.rnd(i * 7) * 540 + 5 * Math.cos(u * 1.7 + i), (17 + M.rnd(i) * 17) * sm(0, .35, u - i * .008 + .1), i * 41); }).join(""), "#e39a52") + chip(320, 734, "الميلانين", O, (u - .5) / .5)); });
// 6 · long arms that hand the colour out to the cells round it… like parasols to the neighbours
shot(6, cam(6, 0, W0, [[6, 1, -.35, cl(200, 380, 1.45), 1.4]]), function () { return pp(ML.tissue({ act: .3, dark: .25 * sm(0, 1.6, S(6, 1)), out: 1 }) + lab(236, 330, 200, 210, "دراع", O, (S(6) - .5) / .5)); });
shot([6, 2], still(320, 393, 1), function () { var k = sm(-.1, .9, S(6, 2)); return pp(Q.bg("#f8dcc4", "#d08f70") + tilt(320, 400, 0, 1, ML.kera(0, 0, 268, 236, 7, .15 + .35 * k, { cap: k, extra: Math.round(14 * k) })) + lab(330, 440, 480, 680, "قلب الخلية", RD, (S(6, 2) - .15) / .4) + lab(320, 300, 170, 90, "شمسية من الميلانين", O, (S(6, 2) - .55) / .45)); });
shot([6, 3], cam(6, 3, W0, [[6, 3, .75, cl(320, 300, 1.22), 1.4]]), function () { return pp(ML.neighbours(sm(.15, .95, S(6, 3)))); });
// 7 · in dark patches the cells overwork, so the spot darkens
shot(7, cam(7, 0, W0, [[7, 1, .1, cl(320, 520, 1.3), 1.3]]), function () { return pp(ML.tissue({ act: .3 + .7 * sm(.7, 1.9, S(7)), dark: .1 + .7 * sm(.9, 3, S(7)) })); });
hud([7, 1], [7, 2], function (u) { return chip(320, 60, "زيادة عن اللزوم", RD, u / .5); });
shot([7, 2], still(320, 393, 1), function () { var k = sm(.05, .85, S(7, 2)); return pp(fill("#dfe9ea") + G('translate(20 -160) scale(.92)', ML.block({ patch: 0, bot: 620, top: 250 })) + G('translate(20 220) scale(.92)', ML.block({ patch: k, bot: 620, top: 250 })) + chip(100, 44, "عادي", OL) + chip(120, 424, "تصبغات", RD, S(7, 2) / .4)); });
// 8 · who woke them up?
shot(8, still(320, 393, 1), function (u) { return pp(fill("#4a2430") + '<circle cx="320" cy="400" r="380" fill="url(#koAlarm)" opacity="' + f(.7 + .25 * Math.sin(u * 7)) + '"/>' + ML.mela(320, 560, 1.3, { act: 1 }) + mark(520, 210, 200, "#ffe9a8", (u - .2) / .5)); });
// 9 · hormones, coming up from the blood… pregnancy, or the pill
shot(9, cam(9, 0, W0, [[9, 1, -.3, cl(320, 560, 1.4), 1.4]]), function () { return pp(ML.tissue({ act: .5 + .5 * sm(.2, 1.8, S(9)), dark: .5, horm: 1 })); });
hud(9, [9, 2], function (u) { return chip(320, 60, "الهرمونات", VI, (u - .15) / .5); });
shot([9, 2], still(320, 393, 1), function () { return pp(Q.bg("#efe0cf", "#b98f6c") + ML.pregnant()); });
shot([9, 3], holdFly(W0, cl(320, 440, 1.2), .1, 1.2), function (u) { return pp(Q.bg("#f3dfe0", "#c78a96") + ML.pills(320, 392, 1.12, 9 - 2 * sm(0, .6, u))); });
// 10 · and the sun presses the button every day
shot(10, still(320, 393, 1), function (u) { var p = Math.pow(Math.max(0, Math.sin(u * 5.2 - .7)), .7); return pp(Q.bg("#fbe7b2", "#e09a3a") + ML.button(320, 610, 1.35, p) + G('translate(0 ' + f(-34 * (1 - p) - 6) + ')', PERSON.handTap([322, 582 + 30], 1.15, 1.15, { side: 1, sleeve: "#f79a24", colors: { skin: "#ffb347", skinD: "#b8610f", skinL: "#ffe08a" } }).replace(/#f4d3c4/g, "#fff0b0")) + ML.sun(340, 120, 118 + 5 * p)); });
// 11 · but you are wearing sunscreen? here is the secret
shot(11, cam(11, 0, W0, [[11, 0, .75, cl(190, 540, 1.5), 1.5]]), function () { return pp(face({ mood: -.7, brow: .9, look: [-90, 60], ph: 2.4 }) + ML.tube(120, 560, .92, { rot: -10 }) + mark(560, 160, 150, "#ffe9a8", (S(11) - .4) / .5)); });
// 12 · rays you cannot see… and ordinary light you can
shot(12, cam(12, 0, cl(320, 200, 1.6), [[12, 0, .35, W0, 1.3]]), function () { var a = S(12, 1), b = S(12, 2); return pp(sky() + ML.sun(320, 96, 74) + ML.block({ top: 610, bot: 800, patch: .5 }) + ray([250, 190], [170, 590], "uv", 9, a / .7) + ray([200, 160], [80, 580], "uv", 9, (a - .15) / .7) + ray([390, 190], [470, 590], "vis", 14, b / .7) + ray([440, 160], [560, 580], "vis", 14, (b - .15) / .7) + chip(130, 330, "أشعة مستخبية", VI, (a - .3) / .5) + chip(510, 330, "ضوء عادي", O, (b - .3) / .5)); });
// 13 · the clear film stops most rays, the light goes through… like a window
shot(13, cam(13, 0, W0, [[13, 2, -.2, cl(440, 430, 1.4), 1.3]]), function () { var a = S(13, 1), b = S(13, 2); return pp(sky() + ML.block({ top: 400, film: "clear", bot: 770 }) + ray([120, 60], [180, 330], "uv", 9, (a + .1) / .6) + ray([230, 60], [280, 330], "uv", 9, a / .6) + arr([[190, 350], [130, 300], [60, 330]], VI, 8, (a - .55) / .4) + arr([[290, 350], [330, 290], [376, 300]], VI, 8, (a - .7) / .4) + ray([430, 60], [430, 480], "vis", 13, b / .8) + ray([520, 60], [510, 470], "vis", 13, (b - .12) / .8) + lab(320, 378, 150, 250, "صن بلوك شفاف", B, (S(13) - .2) / .5 * (1 - sm(-.35, 0, a)))); });
shot([13, 3], still(320, 393, 1), function () { return pp(ML.windowLight()); });
// 14 · that light alone can wake the colour cells… most of all in medium and dark skin
shot(14, cam(14, 0, W0, [[14, 1, -.2, cl(320, 520, 1.3), 1.4]]), function () { var u = S(14), k = sm(.6, 1.5, u); return pp(ML.tissue({ act: .15 + .85 * k, dark: .15 + .5 * sm(.8, 2.2, u), sky: "#f7edd0", over: ray([200, -30], [290, 480], "vis", 13, (u - .05) / .7) + ray([430, -30], [350, 480], "vis", 13, (u - .2) / .7) })); });
hud([14, 1], [14, 2], function (u) { return chip(320, 60, "صحيت", RD, (u - .3) / .5); });
shot([14, 2], still(320, 393, 1), function () { var u = S(14, 2); return pp(fill("#e6dcc8") + [["#fff6ee", 1, "فاتحة", .15, OL, 0], ["#efc79c", 0, "قمحي", .9, RD, 1.22], ["#c08a5c", 2, "سمرا", .95, RD, 1.6]].map(function (q, i) { return popAt(114 + i * 206, 340, (u + .3 - i * .12) / .5, box(16 + i * 206, 60, 196, 560, G('translate(' + (-172) + ' 0) scale(.72)', face({ tone: q[0], mel: lerp(.12, q[3], i ? sm(.3, 1.6, u) : 1), mood: -.3, ph: i })))) + chip(114 + i * 206, 664, q[2], q[4], (u - q[5] + (i ? 0 : -.3)) / .4); }).join("")); });
// 15 · so how do you protect yourself? with a tinted one
shot(15, still(320, 393, 1), function (u) { return pp(face({ mood: -.35, brow: .9, look: [40, -40], ph: .4 }) + mark(560, 160, 150, "#ffe9a8", (u - .1) / .5)); });
shot([15, 1], still(320, 393, 1), function (u) { return pp(Q.bg("#f3e4cf", "#c49a6c") + popAt(250, 372, (u + .1) / .6, tilt(250, 372, 0, 1, ML.tube(0, 0, 1.34, { tint: 1, rot: -8 }))) + op(sm(.3, .7, u), ML.smear(470, 640, .95, -30, "#dcae80")) + op(sm(.5, .9, u), ML.smear(520, 480, .7, -34, "#b9814f")) + checkK(530, 130, 51, (u - .75) / .5)); });
// 16 · its colour is iron oxides, the family of rust… and they block part of the light too
shot(16, holdFly(W0, cl(320, 430, 1.25), .3, 1.5), function (u) { return pp(ML.powders()); });
hud(16, [16, 1], function (u) { return chip(320, 730, "أكاسيد الحديد", O, (u - .6) / .5); });
shot([16, 1], holdFly(W0, cl(330, 420, 1.2), .1, 1.2), function (u) { return pp(ML.nails()); });
hud([16, 1], [16, 2], function (u) { return chip(320, 730, "صدا", RD, (u - .4) / .5); });
shot([16, 2], still(320, 393, 1), function () { var u = S(16, 2); return pp(sky() + ML.block({ top: 400, film: "tint", bot: 770 }) + ray([90, 60], [150, 330], "uv", 9, 1) + ray([200, 60], [250, 330], "uv", 9, 1) + ray([350, 60], [350, 330], "vis", 13, (u + .1) / .55) + ray([440, 60], [435, 330], "vis", 13, u / .55) + arr([[350, 350], [400, 300], [470, 306]], O, 8, (u - .5) / .35) + ray([540, 60], [530, 460], "vis", 6, (u - .15) / .8)); });
shot([16, 3], still(320, 393, 1), function (u) { var k = clamp((u + .15) / .45); return pp(fill("#5a2f16") + M.lens(320, 380, 304, '<rect width="640" height="786" fill="#dcae80"/>' + Array.from({ length: 120 }, function (_, i) { var r = 6 + M.rnd(i) * 17; return M.el(30 + M.rnd(i * 3) * 580, 90 + M.rnd(i * 7) * 580, r, r * .82, ["#a63a1e", "#cf9a2e", "#3b322e", "#b5622a"][i % 4], 1) + M.el(28 + M.rnd(i * 3) * 580, 86 + M.rnd(i * 7) * 580, r * .4, r * .25, "#fff", .6); }).join("") + ray([90, 130], [260, 330], "vis", 11, k) + ray([290, 330], [470, 170], "vis", 7, (u - .3) / .35), "#dcae80")); });
// 17 · again every two hours outdoors, with a cap or a parasol
shot(17, still(320, 393, 1), function () { var u = S(17), r = ML.rub(u + 1, .5), h = 2 * sm(.1, 1.3, u); return pp(face({ mood: .5, mel: .7, ph: 1.3, look: [r[0] * .1, 0], cream: ML.creamOn(502 + r[0] * .35, 446 + r[1] * .35, 1, 1), over: ML.hand(516 + r[0], 470 + r[1]) }) + M.clock(118, 640, 86, h, h * 60 % 60, { arc: [0, h * 5] }) + chip(140, 756, "كل ساعتين", O, (u - .5) / .5)); });
shot([17, 1], cam(17, 1, W0, [[17, 2, -.1, cl(320, 300, 1.2), 1.2]]), function () { return pp(ML.shade()); });
// 18 · «strong mixtures remove them»? No.
shot(18, cam(18, 0, W0, [[18, 0, .7, cl(320, 470, 1.35), 1.5], [18, 3, -.75, W0, .7]]), function () { return pp(Q.bg("#ecd8cf", "#a5665c") + table(560) + ML.jarMix(320, 480, 1.2) + crossK(500, 200, 78, (S(18, 3) + .05) / .3)); });
// 19 · a strong lightener without a doctor can leave marks that are very hard to remove
shot(19, still(320, 393, 1), function () { var u = S(19), r = ML.rub(u, .5); return pp(face({ mood: 0, brow: .2, ph: 2, look: [r[0] * .1, 0], cream: ML.creamOn(502 + r[0] * .35, 446 + r[1] * .35, 0, 1), over: ML.hand(516 + r[0], 470 + r[1]) }) + G('translate(118 610) scale(.52)', ML.jarMix(0, 0, 1))); });
shot([19, 2], cam(19, 2, W0, [[19, 2, .05, cl(500, 440, 1.7), 1.5]]), function () { var k = sm(.5, 2, S(19, 2)); return pp(face({ mel: 1, mood: lerp(-.2, -1, k), brow: 1, ph: .6, cream: op(k, M.soft(ML.ragged(ML.PATCH.cheekR, 9, 16), "#4a4348", .36, 5) + ML.speck(516, 456, 58, 70, 90, 4, .55, "#3a3338")) })); });
hud([19, 3], 20, function (u) { return chip(320, 730, "غمقان مايل للرمادي", RD, u / .5); });
// 20 · the right treatment takes 3 to 12 months, and they can return
shot(20, still(320, 393, 1), function () { return pp(ML.clinic()); });
shot([20, 1], still(320, 393, 1), function () { var u = S(20, 1); return pp(Q.bg("#e3e9e4", "#8fa79a") + [["٣", "شهور", .75], ["٦", "شهور", .45], ["١٢", "شهر", .2]].map(function (q, i) { var x = 108 + i * 208, k = (u + .2 - i * .28) / .5; return popAt(x, 220, k, tilt(14 + i * 208, 90, 0, 1, M.cal(0, 0, 186, q[0], q[1]))) + popAt(x, 500, k - .1, M.lens(x, 500, 96, G('translate(' + (x - 516 * 1.25) + ' ' + (500 - 456 * 1.25) + ') scale(1.25)', ML.face({ mel: q[2] })), "#eab594")); }).join("") + arr([[80, 660], [320, 690], [560, 660]], OL, 11, (u - .1) / 1.1)); });
shot([20, 2], still(320, 393, 1), function () { var u = S(20, 2), k = sm(.4, 1.7, u); return pp(fill("#e6dcc8") + box(14, 40, 300, 620, G('translate(-165 -4) scale(.84)', face({ mel: .12, mood: .8, ph: .2 }))) + box(326, 40, 300, 620, G('translate(-165 -4) scale(.84)', face({ mel: lerp(.12, 1, k), mood: lerp(.8, -.8, k), brow: .8 * k, ph: 1.9 }))) + chip(164, 716, "مع الحماية", OL, u / .4) + chip(476, 716, "بطّلت", RD, (S(20, 3) + .1) / .4)); });
// 21 · link in bio, 22 · back
function still21() { return '<g data-flat="1">' + Z.DEFS + WX.DEFS + ML.DEFS + face({ mel: .2, mood: .8 }) + '</g>'; }
shot(21, still(320, 393, 1), function (u) { return paper() + LINKHOOK.frame(still21(), u, { phase: "in" }); });
shot(22, still(320, 393, 1), function (u) { return paper() + LINKHOOK.frame(still21(), u, { phase: "out" }); });
// 22 · the bottom line: tinted, again, shade, doctor
shot([22, 2], still(320, 393, 1), function () { function p(i, x, y, c, dl, inner, txt, col) { var k = (S(22, c) - dl + .12) / .5; return popAt(x, y, k, M.lens(x, y, 146, inner, "#efe4cf")) + chip(x, y + 172, txt, col, k - .5); }
  var h = 2 * sm(0, 1.2, S(22, 3));
  return pp(Q.bg("#efe4cf", "#b99a70") + p(0, 168, 180, 2, 0, Q.bg("#f3e4cf", "#c49a6c") + ML.tube(168, 180, .62, { tint: 1 }), "ملوّن", O) + p(1, 472, 180, 3, 0, Q.bg("#dfe8e6", "#8fa7a2") + M.clock(472, 176, 96, h, h * 60 % 60, { arc: [0, h * 5] }), "كل ساعتين", O) + p(2, 168, 530, 3, .84, G('translate(18 396) scale(.5)', ML.walkOut()), "ضل", B) + p(3, 472, 530, 4, 0, G('translate(330 366) scale(.88)', ML.clinic()), "دكتورة", OL)); });
// 23 · the strange end: the colour cells carry a light sensor, the family of the ones in your eyes
shot(23, holdFly(W0, cl(320, 540, 1.9), .25, 1.5), function (u) { return pp(ML.tissue({ act: .6, dark: .4 })); });
shot([23, 1], cam(23, 1, cl(320, 380, 1.9), [[23, 1, .1, W0, 1.1]]), function () { var u = S(23, 1), k = sm(.35, .8, u); return pp(Q.bg("#dfe8f3", "#7f98c2") + tilt(-20, -190, 0, 1.75, ML.wall(300, -10, 146) + ML.wall(300, 254, 420) + ML.sensor(196, 300, 1, k)) + ray([330, -20], [324, 230], "vis", 14, (u - .05) / .4) + chip(320, 700, "حسّاس الضوء", "#4d2b78", (u - .2) / .5)); });
shot([23, 2], still(320, 393, 1), function () { return pp(ML.rods({ lit: 1 }) + popAt(320, 610, (S(23, 3) + .25) / .5, M.lens(320, 610, 158, G('translate(168 470) scale(.48)', M.eyeAt(316, 290, .56, Object.assign({}, FULL, { coat: .3, wet: .7, blink: wink(S(23, 3), 2.7) }))))) + chip(320, 60, "حساسات العين", B, S(23, 2) / .5)); });
shot([23, 4], still(320, 393, 1), function (u) { return pp(ML.face({ mel: .5, mood: .3, blink: .16 + .76 * sm(0, .45, u), over: ray([640, 60], [566, 330], "vis", 14, (u - .15) / .45) + [[238, 452], [520, 452]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + f(74 + 5 * Math.sin(u * 6)) + '" fill="url(#mlGlow)"/>'; }).join("") + popAt(238, 456, (u - .25) / .5, M.lens(238, 456, 60, ML.mela(238, 484, .28, { act: 1 }), "#f3c9a4")) + popAt(522, 456, (u - .35) / .5, M.lens(522, 456, 60, ML.mela(522, 484, .28, { act: 1 }), "#f3c9a4")) })); });
// the summary card: the colour cell with its arms, and the skin under a tinted film with the dark patch on it
SCENE.outro = function (svg, u, t) { window.__t = t; CLIPN = 0; var c = function (i) { return clamp((u - .3 - i * .3) / .4); };
  return Z.DEFS + WX.DEFS + ML.DEFS + '<rect width="600" height="280" fill="#eee5d0"/><svg x="0" y="0" width="298" height="280" viewBox="70 270 500 470" preserveAspectRatio="xMidYMid slice">' + ML.tissue({ act: .8, dark: .5, out: 1 }) + '</svg><svg x="302" y="0" width="298" height="280" viewBox="0 180 640 600" preserveAspectRatio="xMidYMid slice">' + sky() + G('translate(0 -70)', ML.block({ top: 400, bot: 860, patch: 1, film: "tint", x1: 540 })) + '</svg><path d="M300 0 V280" stroke="#2a2016" stroke-width="2"/>' +
    callout("1", 128, 172, c(0), 13) + callout("2", 84, 92, c(1), 13) + callout("3", 352, 58, c(2), 13) + callout("4", 440, 88, c(3), 13); };
})();
// the drawings hold a few small pictures: the renderer waits for them (renderAt returns a promise)
window.addEventListener("load", function () { var r = window.renderAt, seen = {}; window.renderAt = function (t) { r(t); var l = []; document.querySelectorAll("image").forEach(function (q) { var h = q.getAttribute("href"); if (h && !seen[h]) { seen[h] = new Image(); seen[h].src = h; l.push(seen[h].decode().catch(function () {})); } }); return l.length ? Promise.all(l) : null; }; });
