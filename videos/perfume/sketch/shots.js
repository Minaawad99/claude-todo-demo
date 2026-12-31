// ── «البرفان اللي إنت مش شامه»: shots. Drawings: hook.js, head.js, things.js, body.js, places.js, plants.js (PF.*, from real
// photos, ../refs/SOURCES.md), approved on ../review-drawings.jpg. Camera: dead still, then an eased fly onto the part being
// talked about. People: person kit + measured movements (sprayNeck, coverNose, waveSmoke, walk).
var W = [320, 393, 1], HP = PF.hookParts, Q = { RED: "#c3203a", TEAL: "#3f7d6e", BLUE: "#3f6f97", OR: "#bd552f", INK: "#2a2016", GOLD: "#a9780f", GR: "#3f7d3a", VI: "#7b3fa8" };
(function () {   // gradients and filters once, first in the page
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = KH.DEFS + PF.DEFS; document.body.insertBefore(s, document.body.firstChild);
})();
// the drawings carry their own shading (approved without the automatic edge filter) and have thousands of parts: skip them
autoShade = function () { };

function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
// camera: from a, then flies [line, chunk, delay, length, [x, y, zoom]]
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" text-anchor="middle" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", bx(0, 0, sz, txt, col, txt.length * sz * .62 + 32)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .64 + 28, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), ex = lerp(px, ax, a), ey = lerp(py, ly, a), d = "M" + f(px) + " " + f(py) + " L" + f(ex) + " " + f(ey);
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/><circle cx="' + f(px) + '" cy="' + f(py) + '" r="5" fill="#2a2016" stroke="#fff" stroke-width="1.6"/>' + op(b, bx(lx, ly, sz, txt, col, w)); }
function xmark(x, y, s, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G("translate(" + f(x) + " " + f(y) + ") scale(" + (s * k).toFixed(3) + ")", '<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#c3203a" stroke-width="10" stroke-linecap="round"/>'); }
function pgl(x, y, k, inner) { k = pop(k); return k <= 0 ? "" : G("translate(" + f(x) + " " + f(y) + ") scale(" + k.toFixed(3) + ") translate(" + f(-x) + " " + f(-y) + ")", inner); }
function badge(x, y, n, k) { return pgl(x, y, k, PF.badge(x, y, n)); }
function bg(a, b) { var g = PF.rad(300, 300, 640, [[0, a], [1, b]]); return g.def + PF.rect(-300, -300, 1240, 1390, g.url); }
function fl(x) { return Math.floor(x); }

// ── the head cut and the scent on its way in ──
var SPB = bg("#d8e6e1", "#5f8780");
var IN = [[572, 760], [500, 700], [418, 600], [420, 500], [464, 436], [520, 392], [600, 368], [660, 380]], WF = [[560, 800], [500, 700], [420, 590], [430, 490], [462, 440]];
function headScene(o) { return PF.g(PF.headCut(o) + (o.scent === 0 ? "" : PF.waft(WF, 60, {}) + PF.stream(IN, o.n || 8, { w: 16, s: .62, sp: o.sp || .14 })), "translate(-338 -76) scale(.889)"); }
var NOSE = [[338, 352], [272, 300], [246, 214], [286, 128], [348, 98], [386, 92], [401, 72]];
function neckNose(k) { return op(k, PF.waft(NOSE, 80, { op: .5, n: 8, into: true }) + PF.stream(NOSE, 7, { w: 22, s: .8, sp: .16, into: true })); }

// ── 4 · up from the neck to the nose ──
sc(4, still(345, 300, 1.4), function (u, t) { return PF.close(PF.drops(985, 360, 60, 60, 40, 5, 5)) + neckNose(u / .5); });
// ── 5 · what is in the bottle ──
var LENS = [[410, 380], [470, 350], [540, 370], [394, 450], [462, 424], [540, 432], [586, 416], [420, 520], [490, 526], [560, 510], [600, 476], [450, 566], [520, 566]];
sc(5, flies(W, [[5, 1, -.2, 1.5, [440, 510, 1.42]]]), function (u, t) { var k = ease((u - .15) / .5), kk = Math.max(.01, k), z = PF.lens(486, 450, 134, LENS.map(function (p, i) { return PF.mol("alc", p[0] + 5 * Math.sin(t * 1.4 + i), p[1] + 5 * Math.cos(t * 1.1 + i * 2), 1.05, i * 47 + t * 20); }).join("") + op(KK(5, 1, -.1, .35), PF.mol("oil", 500, 476, 1.3 * (1 + .06 * Math.sin(t * 4)), 20 + 8 * Math.sin(t))), { bg: "#ffe3a0" });
  return PF.bottle(214, 752, 1.62, { cut: true, press: .5 + .5 * Math.sin(t * 2.4) }) + op(k, PF.zoomTo(300, 640, 34, 486, 450, 138)) + G("translate(300 640) scale(" + kk.toFixed(3) + ") translate(-300 -640) translate(" + f(-186 * (1 - k)) + " " + f(190 * (1 - k)) + ")", z) + chip(486, 636, "كحول", Q.BLUE, (u - .7) / .3) + chip(486, 690, "زيوت الريحة", Q.GOLD, T_(5, 1) / .3); });
// ── 6–7 · on the skin: alcohol gone, oils one by one; warmer, faster ──
var BD = [[210, 44], [330, 62], [452, 40]];
function skinScene(t, a, o, h) { var i, s = PF.skin({ y: 440, beads: BD }), ph = t * .1 + .3 * Math.max(0, t - CS(7)) * h;
  if (h > 0) s = bg("#f6e3c4", "#eec9a0").replace("<rect", '<rect opacity="' + (.75 * h).toFixed(2) + '"') + s + PF.blur(PF.ell(320, 640, 330, 120, "#ff6a2a"), 34, +(.42 * h * (1 + .12 * Math.sin(t * 5))).toFixed(2)) + [90, 210, 330, 450, 560].map(function (x, j) { var u = (t * .7 + j * .23) % 1; return PF.path("M" + x + " " + f(560 - 90 * u) + "q-10 -14 0 -28t0 -28", null, "#e0461c", 5, .8 * h * Math.min(1, u * 5, (1 - u) * 4)); }).join("");
  if (a > 0) s += op(a, PF.each(15, function (i) { var x0 = 60 + 520 * PF.rnd(i + 3), u = (PF.rnd(i + 8) + t * (.5 + .3 * PF.rnd(i))) % 1, y = 428 - u * 420; return PF.path("M" + f(x0) + " " + f(y + 18) + "v" + f(16 + 22 * u), null, "#5f8fb5", 3, .5) + PF.mol("alc", x0 + 12 * Math.sin(u * 6 + i), y, .8, PF.rnd(i) * 360 + t * 90, Math.min(1, u * 8, (1 - u) * 4)); }));
  if (o > 0) s += op(o, PF.each(6, function (i) { var x0 = BD[i % 3][0] + 26 * (PF.rnd(i + 5) - .5), u = (i / 6 + ph) % 1, y = 406 - u * 350; return PF.mol("oil", x0 + 18 * Math.sin(u * 5 + i * 1.4 + t * .5), y, .92, PF.rnd(i) * 360 + t * 24, Math.min(1, u * 9, (1 - u) * 5)); }));
  return s; }
sc(6, flies(W, [[6, 1, -.1, 1.4, [330, 428, 1.6]], [6, 2, .1, 1.4, W]]), function (u, t) { return skinScene(t, 1 - KK(6, 1, .1, .9), KK(6, 2, -.2, .5), 0) + chip(320, 66, "الكحول: طار", Q.BLUE, (u - .2) / .3); });
sc([6, 2], flies([330, 428, 1.6], [[6, 2, -.1, 1.4, W]]), function (u, t) { return skinScene(t, 0, KK(6, 2, -.2, .5), KK(7, 0, 0, .6)); });
hud([6, 2], [7, 1], function (u, t) { return chip(320, 60, KK(7, 0, 0, .1) > .5 ? "أدفى = أسرع" : "الزيت: على مهله", KK(7, 0, 0, .1) > .5 ? Q.OR : Q.GOLD, KK(7, 0, 0, .1) > .5 ? T_(7) / .3 : u / .3); });
sc([7, 1], still(312, 420, 1.14), function (u, t) { return bg("#5b3f2c", "#140b06") + PF.table(610) + PF.coffee(300, 690, 1.18, { h: 400 }) + PF.each(9, function (i) { var q = (i / 9 + t * .22) % 1; return PF.mol("oil", 300 + 90 * Math.sin(q * 5 + i * 2), 440 - q * 400, .7, i * 60 + t * 30, Math.min(1, q * 8, (1 - q) * 5)); }); });
// ── 8–9 · why did you stop? the neck is right under the nose, every breath brings it in ──
sc(8, flies([392, 214, 1.7], [[9, 0, -.15, 1.5, [330, 330, 1.12]]]), function (u, t) { return PF.close(PF.drops(985, 360, 60, 60, 40, 5, 5)) + neckNose(KK(9, 0, .2, .6)) + op(1 - KK(9, 0, -.05, .35), pgl(536, 180, (u - .35) / .35, N("؟", 540, 214, 118, "#ffd84a").replace('style="', 'paint-order="stroke" stroke="#2a2016" stroke-width="9" stroke-linejoin="round" style="'))); });
hud([9, 0], [9, 1], function () { return '<g data-flat="1">' + lab(420, 66, 520, 170, "مناخيرك", Q.OR, KK(9, 0, .9, .45), 24) + lab(352, 392, 150, 470, "رقبتك", Q.BLUE, KK(9, 0, .5, .45), 24) + "</g>"; });
sc([9, 1], still(262, 300, 1.55), function (u, t) { return headScene({ breath: .35 + .65 * Math.max(0, Math.sin((t - CS(9, 1)) * 3.2)), sp: .3 }); });
hud([9, 1], 10, function (u) { return '<g data-flat="1">' + lab(258, 316, 170, 130, "مستقبلات الشم", Q.GOLD, (u - .35) / .45, 24) + "</g>"; });
// ── 10 · the brain turns the volume down ──
sc(10, still(320, 393, 1), function (u, t) { var k = KK(10, 1, 0, 1); return PF.g(PF.headCut({ on: lerp(1, .12, k), breath: .8 }) + PF.waft(WF, 60, {}) + PF.stream(IN, 8, { w: 16, s: .62, sp: .2 }), "translate(-330 -80) scale(.9)") + G("translate(0 " + f(330 * (1 - ease((u - .3) / .6))) + ")", PF.knob(420, 610, .62, lerp(.86, .14, k) + .008 * Math.sin(t * 9)) + chip(420, 756, "صوت الريحة", Q.OR)); });
// ── 11 · like the fridge ──
sc(11, flies(W, [[11, 2, .1, 1.5, [430, 262, 1.52]]]), function (u, t) { return PF.kitchen({ k: 1 - KK(11, 2, .25, 1.1) }); });
// ── 12 · another spray, and the neighbour in the microbus pays ──
sc(12, still(270, 340, 1.22), function (u, t) { return PF.hook({ press: sm(.1, .25, u), mist: sm(.14, .4, u) }); });
function busAt(t) { return PF.bus({ k: KK(12, 1, .2, .7), ct: Math.min(3.2, .1 + Math.max(0, t - CS(12, 1) - .35) * 1.1) }).svg; }
sc([12, 1], flies(W, [[12, 2, -.35, 1.5, [430, 520, 1.6]]]), function (u, t) { return busAt(t); });
// ── 13–14 · the link in the bio, then back ──
sc(13, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(busAt(t), u, { phase: "in" }); });
sc(14, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(busAt(t), u, { phase: "out" }); });
sc([14, 1], still(320, 393, 1), function (u, t) { return SPB + PF.spots({ k: Math.min(4, Math.max(0, fl((u - .25) / .22) + 1)) }); });
// ── 15 · one: behind the neck ──
sc(15, still(320, 393, 1), function (u, t) { return HP.room(t) + PF.g(PF.nape({ wet: sm(.3, 1, u) }), "translate(-352 -92) scale(.87)") + PF.sprayer(120, 306, .62, 30, { press: sm(.15, .3, u) }) + HP.mist(t, sm(.2, .45, u), 126, 309, 250, 366); });
sc([15, 1], flies([334, 222, 1.8], [[15, 2, -.1, 1.5, W]]), function (u, t) { return PF.walkBy({ t: t - CS(15, 1) + .6 }); });
hud(15, [15, 1], function (u) { return badge(588, 60, 1, u / .35); });
// ── 16–17 · two: the shoulder of the shirt; cloth keeps it, silk stains ──
sc(16, still(286, 430, 1.18), function (u, t) { return PF.close("", { tr: "translate(-296 -8) scale(.8)" }) + PF.sprayer(150, 386, .74, 26, { press: sm(.15, .3, u) }) + HP.mist(t, sm(.2, .45, u), 156, 390, 344, 494); });
hud(16, [16, 1], function (u) { return badge(110, 62, 2, u / .35); });
var CLOTH = { p: 62, a: ["#7fa3c6", "#bcd3e8", "#46678a"], b: ["#dbe7f2", "#ffffff", "#8fa8c0"], s: ["#4f7aa6", "#7fa3c6", "#2c4d70"], check: 3, fuzz: 90, gap: "#24384c", fz: "#eef4f9" }, CB = [[96, 110, 17], [214, 76, 13], [330, 190, 21], [460, 120, 15], [556, 250, 18], [180, 280, 15], [400, 320, 13]];
sc([16, 1], still(320, 393, 1), function (u, t) { var go = sm(.9, 2.6, u);
  return '<clipPath id="skc"><rect x="-300" y="400" width="1240" height="700"/></clipPath><g clip-path="url(#skc)">' + PF.g(PF.skin({ y: 596, beads: [[210, 26 * (1 - .75 * go)], [420, 30 * (1 - .75 * go)]] }), "translate(0 40)") + PF.each(7, function (i) { var q = (i / 7 + t * .55) % 1, y = 610 - q * 250; return PF.mol("oil", (i % 2 ? 210 : 420) + 40 * (PF.rnd(i) - .5) + 16 * Math.sin(q * 6 + i), y, .8, i * 50 + t * 60, Math.min(1, q * 8, (1 - q) * 4) * (1 - .6 * go)); }) + "</g>" +
    PF.weave(-20, -20, 690, 420, CLOTH) + CB.map(function (b, i) { return PF.bead(b[0], b[1], b[2] * (1 + .04 * Math.sin(t * 2.6 + i)), { col: "#f5c04a", op: .85 }); }).join("") + PF.each(2, function (i) { var q = (i / 2 + t * .1) % 1; return PF.mol("oil", CB[i * 2][0] + 10 * Math.sin(t + i), CB[i * 2][1] - 60 * q, .7, i * 50 + t * 14, Math.min(1, q * 6, (1 - q) * 4)); }) + PF.rect(-300, 398, 1240, 7, "#2a2016") + chip(176, 366, "القماش", Q.BLUE, (u - .2) / .3) + chip(176, 440, "الجلد", Q.OR, (u - 1.1) / .3); });
sc(17, flies(W, [[17, 1, -.2, 1.5, [330, 410, 1.5]]]), function (u, t) { var k = sm(-.1, 1.1, t - CS(17, 1)), sh = 14 * Math.sin(t * 1.1), S0 = [[330, 400, 108], [476, 238, 34], [196, 566, 28], [436, 590, 20]];
  return PF.silk({ st: k > .02 ? S0.map(function (p, i) { return [p[0], p[1], p[2] * Math.max(.05, Math.min(1, k * 1.25 - i * .08))]; }) : [] }) + PF.blur(PF.path("M" + f(120 + sh * 4) + " -20Q" + f(180 + sh * 5) + " 300 " + f(110 + sh * 4) + " 820", null, "#fff", 44), 24, .5) + PF.each(6, function (i) { var q = clamp((u - .1 - i * .09) / .55); return q > 0 && q < 1 ? PF.bead(lerp(560, 260 + 40 * i, q), lerp(60, 330 + 30 * PF.rnd(i) + 40, q), 7 + 5 * PF.rnd(i), { col: "#f5c04a", op: .85 }) : ""; }) ; });
hud(17, 18, function (u) { return xmark(560, 92, 2.1, (u - .55) / .3); });
// ── 18 · three: inside the elbow ──
sc(18, flies(W, [[18, 1, -.1, 1.5, [306, 292, 1.32]]]), function (u, t) { var h = KK(18, 1, 0, .4), m = KK(18, 2, .1, .5), a = 2.2 * m * Math.sin(T_(18, 2) * 3), gone = KK(18, 1, -.3, .5);
  return bg("#d6e2de", "#7f9b96") + G("rotate(" + a.toFixed(2) + " 300 330)", PF.g(PF.elbow({ wet: sm(.3, 1, u) }), "translate(-330 40) scale(.8)") + (h > 0 ? PF.blur(PF.ell(306, 330, 110, 74, "#ff5a1f"), 28, +(.5 * h * (1 + .16 * Math.sin(t * 5))).toFixed(2)) : "")) + op(.35 * h + .65 * m, PF.stream([[320, 300], [350, 200], [330, 110], [360, 10]], 8, { w: 60, s: .9, grow: true, sp: .3 }) + PF.waft([[312, 320], [340, 230], [326, 130], [356, 0]], 90, { op: .45, n: 6 })) +
    op(1 - gone, PF.sprayer(196, 470, .74, -38, { press: sm(.15, .3, u) }) + HP.mist(t, sm(.2, .45, u), 200, 466, 292, 336)); });
hud(18, 19, function (u) { return badge(588, 60, 3, u / .35); });
// ── 19 · four: where the watch sits, no rubbing (1.3 rubs a second, measured) ──
sc(19, still(330, 330, 1.12), function (u, t) { return bg("#e6d8bf", "#a98f6b") + PF.sprayer(520, 156, .6, -32, { press: sm(.3, .45, u), flip: 1 }) + PF.g(PF.forearm({ wet: sm(.45, 1.1, u) }), "translate(-120 -46) scale(.8)") + HP.mist(t, sm(.35, .6, u), 514, 160, 430, 316); });
function rub(t) { var k = 22 * Math.sin(t * 8.3); return PF.g(PF.forearm({ seed: 9, shadow: false }), "translate(" + f(-190 + k) + " -110) scale(.86)") + PF.g(PF.forearm({ seed: 5 }), "translate(" + f(806 - k) + " 730) scale(-.86)"); }
sc([19, 1], still(320, 370, 1.04), function (u, t) { var h = KK(19, 2, -.3, .5); return bg("#f3ead6", "#cbb58e") + rub(t) + PF.blur(PF.ell(320, 330, 130, 60, "#ff5a1f"), 24, +(.15 + .35 * h).toFixed(2)) + PF.each(14, function (i) { var q = (i / 14 + t * .8) % 1, x = 230 + 180 * PF.rnd(i); return PF.mol(i % 3 ? "alc" : "oil", x + (x - 320) * .9 * q + 12 * Math.sin(q * 7 + i), 300 - q * 330, .95, i * 50 + t * 120, h * Math.min(1, q * 8, (1 - q) * 4)); }); });
hud(19, [19, 1], function (u) { return badge(588, 60, 4, u / .35); });
hud([19, 1], 20, function (u) { return xmark(560, 92, 2.1, (u - .2) / .3); });
// ── 20 · washing takes it away ──
sc(20, still(320, 393, 1), function (u, t) { return PF.wash({}); });
sc([20, 1], still(362, 340, 1.1), function (u, t) { return SPB + PF.spots({ v: 1, k: u < .2 ? 0 : u < .75 ? 1 : 2 }); });
// ── 21 · the sun: some perfumes hold bergamot oil ──
function sunNeck(t, m, uv) { return PF.close(PF.drops(985, 360, 60, 60, 40, 5, 5) + (m > 0 ? op(m, PF.marks(1)) : ""), { bg: bg("#ffe9b0", "#e8a04a") }) + PF.sun(96, 110, 58) + op(uv, PF.uv(170, 190, 392, 300, 3, { gap: 44 })); }
sc(21, still(320, 393, 1), function (u, t) { return sunNeck(t, 0, KK(21, 1, .1, .5)); });
hud([21, 2], [21, 3], function (u) { return G("translate(0 0)", xmark(320, 380, 6.5, u / .25)); });
sc([21, 3], still(400, 470, 1.24), function (u, t) { return bg("#f3ead6", "#d9c08c") + PF.bottle(214, 752, 1.62, { cut: true, press: 0 }) + PF.zoomTo(300, 640, 34, 486, 450, 138) + PF.lens(486, 450, 134, LENS.map(function (p, i) { return PF.mol(i % 4 === 1 ? "oil" : "alc", p[0] + 5 * Math.sin(t * 1.4 + i), p[1] + 5 * Math.cos(t * 1.1 + i * 2), i % 4 === 1 ? .95 : .9, i * 47 + t * 20); }).join(""), { bg: "#ffe3a0" }) + chip(486, 636, "زيت برجموت", Q.GR, (u - .35) / .3, 26); });
sc([21, 4], flies(W, [[21, 4, .5, 1.6, [420, 330, 1.6]]]), function (u, t) { return sunNeck(t, sm(.5, 2, u), 1); });
// ── 22 · in short ──
sc(22, still(320, 393, 1), function (u, t) { var k = KK(22, 1, .05, .01) + KK(22, 2, .05, .01) + 2 * KK(22, 3, .05, .01); return SPB + PF.spots({ v: 1, k: fl(k + .01) }); });
sc([22, 4], still(320, 350, 1.08), function (u, t) { return bg("#d8e6e1", "#5f8780") + PF.blur(PF.ell(326, 742, 190, 26, "#1c2f2b"), 14, .55) + PF.bottle(320, 742, 1.42, { cap: ease((u - .1) / .55), press: 0 }) + PF.each(3, function (i) { var q = (t * .5 + i / 3) % 1; return PF.path("M" + f(230 + i * 90) + " " + f(560 - 8 * i) + "v" + f(-40 - 30 * q), null, "#fff", 5, .5 * (1 - q)); }); });
// ── 23 · do not add more: they can all smell it ──
function crowdAt(t) { var q = Math.max(0, t - CS(23, 1)); return PF.crowd({ ct: Math.min(3.2, .1 + q * 1.1), wt: q % 4.8 }); }
sc(23, flies([324, 440, 1.6], [[23, 1, .3, 1.5, W]]), function (u, t) { return crowdAt(t); });
hud([23, 1], 24, function (u) { return chip(320, 66, "ماتزوّدش", Q.RED, u / .3, 30); });
// ── 24 · Egypt's jasmine ──
sc(24, still(320, 393, 1), function (u, t) { return bg("#4d6f4a", "#13241a") + PF.each(16, function (i) { return PF.blur(PF.ell(640 * PF.rnd(i) + 10 * Math.sin(t * .6 + i), 786 * PF.rnd(i + 30), 40 + 50 * PF.rnd(i + 9), 30 + 30 * PF.rnd(i + 5), i % 3 ? "#7fa65c" : "#d9e7a8"), 16, .28); }) + PF.g(PF.jasmine({}), "translate(-150 -8) scale(.86)"); });
sc([24, 1], flies([320, 420, .98], [[24, 2, -.4, 1.15, [341, 215, 2.3]]]), function (u, t) { return bg("#a9d3e4", "#4f8fae") + PF.egypt(30, 130, 1.05); });
hud([24, 0], [24, 2], function (u, t) { var k = pop((u - .8) / .35); return k <= 0 ? "" : G("translate(520 690) scale(" + k.toFixed(3) + ")", '<rect x="-96" y="-54" width="192" height="104" rx="10" fill="#2a2016" opacity=".92"/>' + N(count(50, clamp((u - .8) / .8)) + "%", 0, 4, 54, "#ffd27a") + T("ياسمين عطور العالم", 0, 34, 17, "#fbf8f1", 700)); });
hud([24, 2], 25, function (u) { return '<g data-flat="1">' + lab(320, 316, 470, 180, "الغربية", Q.RED, (u - .3) / .35, 34) + "</g>"; });

// ── the hook card, the bumper, the summary picture ──
SCENE.intro = function (svg, t) { window.__t = t; var c1 = CS(1), c2 = CS(2), n = ease((t - c1 + .1) / .45), m = ease((t - c2 + .1) / .45), k, c, s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  function cam(c, inner, o) { return op(o, G("translate(304 330) scale(" + (.96 * c[2]).toFixed(4) + ") translate(" + f(-c[0]) + " " + f(-c[1]) + ")", inner)); }
  if (n < 1) { k = ease((t - .75) / 1.3); s += cam([lerp(320, 384, k), lerp(345, 264, k), Math.pow(1.34, k)], PF.hook({ press: sm(.05, .18, t), mist: sm(.08, .32, t) }), 1); }
  if (n > 0 && m < 1) { s += cam([319, 338, 1.16], PF.mirror({ t: clamp((t - c1 - .1) / 2.65) * 2.65 }), n); }
  if (m > 0) { var dimK = KK(2, 0, 1.25, .9); k = ease((t - c2 - 1.15) / 1.5); s += cam([lerp(250, 320, k), lerp(330, 350, k), lerp(1.4, 1, k)], headScene({ breath: .9, on: lerp(1, .1, dimK), sp: .22 }) + chip(150, 110, "مش شامم حاجة", Q.RED, (t - c2 - 1.7) / .3, 26), m); }
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return PF.rect(18, 40, 146, 146, "#d6e2de") + G("translate(90 184) scale(.27)", PF.bottle(0, 0, 1, { press: Math.max(0, Math.sin(u * 5)) })); };
SCENE.outro = function (svg, u, t) { window.__t = t; function rnd4(i, x, inner) { var r = 66, id = "ou" + i, k = pop((u - .1 - i * .12) / .35); return k <= 0 ? "" : G("translate(" + x + " 128) scale(" + k.toFixed(3) + ")", '<clipPath id="' + id + '"><circle r="' + r + '"/></clipPath><circle r="' + r + '" fill="#efe4cb"/><g clip-path="url(#' + id + ')">' + inner + '</g><circle r="' + r + '" fill="none" stroke="#2a2016" stroke-width="3.4"/>') + callout(String(i + 1), x, 214, k, 17); }
  return '<g data-flat="1">' + PF.rect(0, 0, 600, 280, "#efe4cb") +
    rnd4(0, 76, G("scale(.36) translate(-300 -400)", HP.room(t) + PF.g(PF.nape({ wet: 1 }), "translate(-352 -92) scale(.87)"))) +
    rnd4(1, 226, G("scale(.42) translate(-360 -520)", PF.close("", { tr: "translate(-296 -8) scale(.8)" }))) +
    rnd4(2, 376, G("scale(.36) translate(-300 -330)", bg("#d6e2de", "#7f9b96") + PF.g(PF.elbow({ wet: 1 }), "translate(-330 40) scale(.8)"))) +
    rnd4(3, 526, bg("#d8e6e1", "#8fb0a8") + G("translate(0 56) scale(.24)", PF.bottle(0, 0, 1, { cap: ease((u - .8) / .5), press: 0 }))) + "</g>"; };
