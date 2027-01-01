// ── «شعر المناخير» — shots. Drawings: look.js, things.js, anatomy.js, objects.js, places.js (NH.*, from real photos, ../refs/SOURCES.md),
// approved on ../review-drawings.jpg. Camera: dead still, then one eased fly onto the part being talked about. Life: only what is being
// talked about moves (the pull, the tears, the signal, the cilia, the bacteria). People: person kit + measured movements.
window.SMOKE = "../../cairo-smog/sketch/smoke/";
var Z = KH, W = [320, 393, 1], Q = { RED: "#c3203a", GREEN: "#4f8a3a", TEAL: "#4f8a7a", BLUE: "#4a6f8a", OR: "#bd552f", BR: "#7a5233", GREY: "#6d6a64", GOLD: "#a87f1c", VIO: "#7a4f92", INK: "#2a2016" };
(function () {   // gradients once, first in the page (a url(#id) takes the first element with that id)
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS + SM.DEFS + NH.DEFS; document.body.insertBefore(s, document.body.firstChild);
  var keep = window.__smoke = []; for (var v = 0; v < 8; v++) { var im = new Image(); im.src = window.SMOKE + "D" + v + ".webp"; keep.push(im); }
  // the renderer waits until every smoke picture of the frame is decoded and painted
  window.addEventListener("load", function () { var r = window.renderAt; window.renderAt = function (t) { r(t); var I = document.querySelectorAll("image"); if (!I.length) return;
    return Promise.all([].map.call(I, function (e) { return e.decode ? e.decode().catch(function () { }) : 0; })).then(function () { return new Promise(function (ok) { requestAnimationFrame(function () { requestAnimationFrame(ok); }); }); }); }; });
})();
// the drawings carry their own shading (approved without the automatic edge filter)
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK(line, chunk, delay, length) = 0→1 from there
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1"' + (tr === "rtl" ? "" : ' direction="ltr"') + ">" + paper() + fn(u, t, d) + "</g>"; }); }   // ltr: the English on the drawings (the page itself is rtl); the phone wants rtl
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function blinkAt(t, a) { return 1 - sm(a, a + .2, t) + sm(a + .32, a + .52, t); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" text-anchor="middle" direction="rtl" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; return G("translate(" + f(x) + " " + f(y) + ") scale(" + k.toFixed(3) + ")", bx(0, 0, sz, txt, col, txt.length * sz * .62 + 32)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .64 + 28, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), ex = lerp(px, ax, a), ey = lerp(py, ly, a), d = "M" + f(px) + " " + f(py) + " L" + f(ex) + " " + f(ey);
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/>' + SM.E(px, py, 5, 5, "#2a2016", 0, ' stroke="#fff" stroke-width="1.6"') + op(b, bx(lx, ly, sz, txt, col, w)); }
function xm(x, y, r, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var d = "M" + -r + " " + -r + "L" + r + " " + r + "M" + r + " " + -r + "L" + -r + " " + r; return G("translate(" + f(x) + " " + f(y) + ") scale(" + k.toFixed(3) + ")", '<g stroke-linecap="round" fill="none"><path d="' + d + '" stroke="#fff" stroke-width="' + r * .85 + '"/><path d="' + d + '" stroke="' + Q.RED + '" stroke-width="' + r * .5 + '"/></g>'); }
function tk(x, y, r, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var d = "M" + -r + " 0L" + -r * .2 + " " + r * .8 + "L" + r * 1.1 + " " + -r * .9; return G("translate(" + f(x) + " " + f(y) + ") scale(" + k.toFixed(3) + ")", '<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="' + d + '" stroke="#fff" stroke-width="' + r * .85 + '"/><path d="' + d + '" stroke="' + Q.GREEN + '" stroke-width="' + r * .5 + '"/></g>'); }
function cl(x, y, w, h, s) { return NH.clipD("M" + x + " " + y + "h" + w + "v" + h + "h" + -w + "Z", s); }
function flat(s) { return '<g data-flat="1">' + s + "</g>"; }

// ── 4 · what about the eye? the eye from the hook, looking down at the nose, the tear still running ──
sc(4, flies([306, 392, 1.06], []), function (u, t) { return NH.eyeMacro(306, 392, 1.06, { fill: 1, drop: lerp(.5, 1, clamp(u / 1.1)), open: 1, look: [-.45 * ease((u - .12) / .35), .5 * ease((u - .12) / .35)] }); });
// ── 5 · one nerve for the nose and the eye; the brain opens the tears ──
sc(5, flies(W, [[5, 1, -.1, 1.3, [505, 262, 1.5]], [5, 2, -.1, 1.2, [350, 284, 1.1]]]), function (u, t) {
  return NH.headSide(30, 110, .74, { nerve: 1, sig: t > CS(5) + .6 ? 1 : 0, gland: 1, tear: sm(.15, 1.5, t - CS(5, 2)), touch: 1 }) +
    lab(481, 436, 560, 690, "عصب واحد", Q.GOLD, KK(5, 0, .45, .5)) + lab(505, 212, 548, 40, "غدة الدموع", Q.BLUE, KK(5, 1, .5, .5)) + lab(230, 150, 120, 44, "المخ", Q.BR, KK(5, 2, 0, .5)); });
// ── 6 · the fire bell: smoke in one flat, the whole block wakes ──
sc(6, flies([232, 318, 1.5], [[6, 1, .72, 1.2, W]]), function (u, t) { return NH.flats({ ring: sm(.1, .25, u) * (1 - sm(2.4, 2.7, u)), wake: clamp((t - CS(6, 2) + .22) / 1.05) }); });
// ── 7 · so what is the hair for? into the nostril ──
function noseLens(o) { return SM.lens(306, 330, 284, NH.noseC(160, 262, 1.02, Object.assign({ field: "full", n: 15 }, o)), { bg: "#e6b190" }); }
sc(7, flies([306, 340, 1.06], [[7, 0, .1, 1.1, [318, 292, 1.75]]]), function () { return noseLens({}); });
// ── 8 · ten tanks of air a day, with its dust and smoke ──
sc(8, flies(W, [[8, 2, -.15, 1.3, [394, 420, 1.28]]]), function (u, t) { return NH.roof({ dust: .25 + .75 * KK(8, 2, -.2, .8), n: 1 + Math.max(0, u - .35) * 7.5 }); });
hud([8, 1], 9, function () { return flat(chip(320, 92, "حوالي ١٠ آلاف لتر في اليوم", Q.BLUE, KK(8, 1, .68, .35), 28)); });
// ── 9 · a hundred and twenty hairs at the door, like the window screen ──
sc(9, flies([320, 262, 1.22], [[9, 2, -.15, 1.1, W], [9, 3, -.15, 1.0, [320, 606, 1.34]]]), function (u, t) { var k = KK(9, 2, -.05, .6), g = "";
  for (var i = 0; i < 14; i++) g += NH.speck(i % 2 ? "d" : "s", 90 + ((Z.rnd(i * 3) * 470 + u * 62) % 470), 496 + Z.rnd(i * 5) * 220, .42, i);
  // the air goes through: blue strokes crossing the mesh from left to right
  var air = op(KK(9, 3, -.1, .4), [0, 1, 2, 3].map(function (i) { var y = 520 + i * 58, d = "M84 " + y + "C200 " + (y - 22) + " 300 " + (y + 22) + " 420 " + y + "S540 " + (y - 12) + " 556 " + y; return '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="10" opacity=".5"/><path d="' + d + '" fill="none" stroke="#3f83ad" stroke-width="5.5" stroke-dasharray="26 18" stroke-dashoffset="' + f(-t * 150 - i * 20) + '" opacity=".95"/>'; }).join(""));
  return NH.noseC(320, 226, .78, { field: "shadow", catch: 1, catchK: clamp((t - CS(9, 2)) / 1.2), n: 16 }) + (k > 0 ? G("translate(0 " + f((1 - k) * 360) + ")", cl(50, 448, 540, 320, NH.screen(76, 474, 488, 270, { inner: g + air + NH.mosquito(330, 604 + 1.5 * Math.sin(t * 3), 1.1, 24 + 3 * Math.sin(t * 2.2)) }))) : ""); });
hud([9, 1], [9, 2], function () { return flat(chip(320, 690, "حوالي ١٢٠ شعرة في كل فتحة", Q.OR, KK(9, 1, .38, .35), 27)); });
// ── 9 end, 10 · inside: the big ones stop on the hairs, the small ones slip through ──
sc([9, 4], flies(W, [[10, 0, -.12, 1.1, [214, 548, 1.5]]]), function (u, t) { return SM.lens(320, 392, 296, Z.G("translate(24 29) scale(.925)", NH.inside({ come: clamp(u / .95) })), { bg: "#d58270" }) +
  op(1 - KK(10, 0, -.1, .4), lab(436, 306, 540, 62, "حبة لقاح", Q.OR, KK(9, 4, .62, .45))) + lab(189, 588, 130, 742, "دخان وتراب ناعم", Q.GREY, KK(10, 0, .15, .45)); });
// ── 11 · mucus on top, the cilia beating under it (slowed to about three beats a second so the stroke is seen) ──
sc(11, flies(W, [[11, 1, -.1, 1.4, [392, 268, 1.5]]]), function () { return NH.mucosa(320, 330, 1.02, { ps: 1.1, hz: 3, sp: 70 }) + op(1 - KK(11, 1, 0, .5), lab(200, 214, 130, 90, "المخاط", Q.GREEN, KK(11, 0, .5, .45))) + lab(420, 300, 520, 90, "الأهداب", Q.OR, KK(11, 1, .45, .45)); });
hud([11, 2], 12, function () { return flat(chip(320, 730, "أكتر من ١٠ ضربات في الثانية", Q.RED, KK(11, 2, .25, .35), 24)); });
// ── 12 · back to the throat, and a swallow ──
sc(12, flies(W, [[12, 1, -.5, 1.3, [396, 512, 1.42]]]), function (u, t) { return NH.headCut(30, 110, .74, { mucus: 1, lump: clamp((t - CS(12, 1) + .1) / 1.05) }) + lab(430, 341, 548, 600, "المخاط", Q.GREEN, KK(12, 0, .2, .45)) + lab(361, 520, 548, 680, "الزور", Q.OR, KK(12, 0, .75, .45)); });
// ── 13 · the pluck, close: the skin stands up with the hair, lets go, and a red point is left ──
var PD = [Math.sin(.42), Math.cos(.42)];
sc(13, flies([306, 360, 1], [[13, 1, -.1, 1.3, [396, 412, 1.9]]]), function (u, t) { var go = .6, v = u - go, pull = v < 0 ? .22 + .68 * sm(.02, go, u) : .9 * Math.max(.0001, Math.exp(-v * 16) * Math.cos(v * 46)), off = v < 0 ? 0 : 620 * Math.pow(Math.min(1, v / .75), 1.25), tp = v < 0 ? pull : .9, s = "";
  if (pull < .0001) pull = .0001; var A = [160 + 1.02 * (240 + PD[0] * (74 * tp + 20)), 262 + 1.02 * (146 + PD[1] * (74 * tp + 20))];
  s += noseLens({ pull: pull }); if (v > 0) { var k = sm(0, .12, v), th = 1 + .18 * Math.sin(t * 7); s += op(k, SM.E(405, 411, 26 * th, 24 * th, "#e0281e", 0, ' opacity=".4" filter="url(#nhb8)"') + SM.E(405, 411, 9.5, 8.5, "#7a1410", 2.4) + SM.E(402.5, 408.5, 3, 2.4, "#ff8d80", 0)); }
  if (off < 600) s += G("translate(" + f(PD[0] * off) + " " + f(PD[1] * off) + ")", NH.pullTools(160, 262, 1.02, tp) + (v > 0 ? G("translate(" + f(A[0]) + " " + f(A[1]) + ") rotate(-24)", '<path d="M-5 14 C-10 4 -11 -8 -5 -15 C0 -20 7 -17 9 -9 C11 0 8 9 5 14Z" fill="#f3e2c8" stroke="#2a2016" stroke-width="2.4"/><circle cx="0" cy="-10" r="4" fill="#d24a42"/>') : ""));
  return s; });
// ── 14 · in section: out with its root, an open hole left ──
sc(14, flies([320, 400, 1], [[14, 1, 0, 1.4, [286, 420, 1.42]]]), function (u, t) { var l = .02 + .1 * sm(.05, .35, u) + .62 * sm(.33, .72, u) + .9 * sm(1.0, 1.7, u); return NH.follicle(320, 330, .98, { lift: l, wound: .92 * sm(.7, 2.1, u), sig: 1 }) +
  op(1 - sm(1.0, 1.3, u), lab(230 + 120 * l, 653 - 421 * l, 500, 200, "الجدر", Q.BR, KK(14, 0, .5, .4))) + lab(268, 560, 130, 320, "الجرح", Q.RED, KK(14, 1, .7, .45)); });
// ── 15 · the bacteria that already live there go in; the boil ──
sc(15, flies([320, 250, 1.24], [[15, 1, -.25, 1.3, [300, 400, 1.34]]]), function (u, t) { return NH.follicle(320, 260, .98, { hair: false, wound: 1, staph: .02 + 1.13 * sm(-.15, 1.15, t - CS(15, 1)) }) + op(1 - KK(15, 1, -.1, .4), lab(398, 214, 500, 110, "بكتيريا", Q.VIO, KK(15, 0, .35, .45)) + lab(330, 246, 130, 110, "الفتحة", Q.RED, KK(15, 0, .95, .4))); });
sc([15, 2], flies(W, []), function (u, t) { var b = .12 + .88 * ease(u / .8), k = ease((u - .15) / .35), th = .78 + .22 * Math.sin(t * 8); return NH.noseC(320, 250, .84, { field: "shadow", n: 16, boil: b, red: b * th }) + op(k, KH.line([[478, 330], [318, 476]], "#2a2016", 3) + '<circle cx="488" cy="309" r="31" fill="none" stroke="#2a2016" stroke-width="3"/>' +
  SM.lens(206, 590, 164, NH.R(20, 400, 380, 380, "#eee5d0", 0) + NH.follicle(216, 502, .72, { hair: false, pus: .25 + .75 * ease((u - .1) / .9), staph: 1 }))) + lab(524, 352, 544, 540, "دمّل", Q.RED, clamp((u - .25) / .45)) + chip(500, 700, "بكتيريا جوه", Q.VIO, (u - .55) / .35); });
// ── 16 · the veins of the face have a way into the skull ──
sc(16, flies([486, 400, 1.3], [[16, 1, -.15, 1.3, [452, 290, 1.5]], [16, 2, 0, 1.3, W], [16, 3, -.25, 1.2, [360, 292, 1.5]]]), function (u, t) { return NH.headSide(30, 110, .74, { veins: 1, path: lerp(.02, .97, sm(CS(16, 1) - .1, CS(16, 3) + .2, t)) }) + lab(440, 432, 556, 660, "وريد الوش", Q.BLUE, KK(16, 0, 1.0, .5)) + lab(386, 250, 250, 470, "جنب المخ", Q.RED, KK(16, 3, .02, .5)); });
hud([16, 2], 17, function () { return flat(chip(526, 44, "نادر جدًا", Q.GREEN, KK(16, 2, .85, .35), 26)); });
// ── 17 · the filter before and after ──
sc(17, flies(W, []), function (u, t) { var k = KK(17, 1, -.25, .55), g = ""; for (var i = 0; i < 20; i++) { var v = (Z.rnd(i * 3) + u * .42) % 1, d = i % 2 ? 1 : -1; g += NH.speck("dspd"[i % 4], 320 + d * (112 + (Z.rnd(i * 7) - .5) * 120 * (1.15 - v)), 786 - v * 170, .85 * (1 - .4 * v), i * 3); }
  return cl(0, 0, 640, 392, NH.noseC(320, 206, .7, { field: "shadow", catch: 1, n: 16 })) + '<path d="M-400 393H1040" stroke="#2a2016" stroke-width="3"/>' + cl(0, 394, 640, 392, (k < 1 ? NH.noseC(320, 600, .7, { field: "shadow", n: 16 }) : "") + op(k, NH.noseC(320, 600, .7, { field: "shadow", n: 3, red: .4 })) + op(KK(17, 1, .1, .4), g)) + chip(92, 40, "قبل", Q.GREEN, u / .3) + chip(92, 434, "بعد", Q.RED, KK(17, 0, .35, .35)); });
// ── 18 · the study ──
function side(x, n, sore, pc, col, name, a, b) { return G("translate(" + x + " 150) scale(" + a.toFixed(3) + ") translate(" + -x + " -150)", NH.C(x, 150, 118, "#e6b190", 3) + NH.clipD("M" + (x - 117) + " 150a117 117 0 1 0 234 0a117 117 0 1 0 -234 0Z", NH.noseC(x, 158, .5, { field: "full", n: n, hk: 1.6 })) + '<circle cx="' + x + '" cy="150" r="118" fill="none" stroke="#2a2016" stroke-width="4"/>') + op(a, SM.lungs(x, 500, .56, { sore: sore })) +
  (b > 0 ? G("translate(" + x + " 662) scale(" + pop(b).toFixed(3) + ")", '<text y="22" text-anchor="middle" direction="rtl" style="font:800 62px \'Noto Sans Arabic\';fill:' + col + '">' + pc + "</text>") : ""); }
sc(18, flies(W, [[18, 2, -.35, 1.2, [320, 560, 1.2]], [18, 3, -.15, 1.2, W]]), function (u, t) { return side(170, 2, 1, "٤٤٫٧٪", Q.RED, "", pop(u / .4), KK(18, 2, -.35, .4)) + side(470, 22, 0, "١٦٫٧٪", Q.GREEN, "", pop((u - .18) / .4), KK(18, 2, .18, .4)) + chip(170, 300, "شعر قليل", Q.RED, KK(18, 1, .1, .35)) + chip(470, 300, "شعر كتير", Q.GREEN, KK(18, 1, .45, .35)) +
  chip(320, 740, "٢٣٣ مريض حساسية · مش دليل قاطع", Q.GREY, KK(18, 3, .15, .35)); });
// ── 19 · pluck or cut ──
function split(t) { var snip = CS(19, 3) + .44, o = t - snip, cut = o > 0, open = o < 0 ? .55 + .35 * sm(-.5, -.15, o) - .9 * sm(-.14, 0, o) : .55 * sm(.15, .5, o), dr = Math.max(0, o), sg = sm(-.2, 1.1, t - CS(19, 4));
  return cl(-360, -400, 678, 1586, NH.follicle(190, 330, .92, { hair: false, wound: 1, staph: .06 + .95 * sg, w: 330 }) + G("translate(0 " + f(-10 * sm(0, .8, t - CS(19, 4)) + 2 * Math.sin(t * 2)) + ")", NH.tweezers(236, 196, 2.6, 168, { gap: 0, len: 90 }) + NH.G2(236, 200))) +
    cl(322, -400, 678, 1586, NH.follicle(500, 330, .92, cut ? { cut: 1, w: 331 } : { lift: 0, w: 331 }) + (cut && dr < .8 ? G("translate(" + f(510 - 60 * dr) + " " + f(300 + 20 * dr + 620 * dr * dr) + ") rotate(" + f(-40 - 200 * dr) + ")", op(1 - sm(.5, .8, dr), KH.line([[0, 0], [10, -70], [34, -150]], "#2b1c14", 15) + KH.line([[-2, -4], [7, -70], [30, -140]], "#a07c60", 3))) : "") + NH.scissors(574, 297, 1.12, -86, open)) +
    '<path d="M320 -400V1186" stroke="#2a2016" stroke-width="4"/>'; }
sc(19, flies(W, [[19, 3, -.1, 1.2, [486, 446, 1.26]], [19, 4, -.2, 1.2, [182, 446, 1.26]]]), function (u, t) { return split(t) + chip(110, 740, "النتف", Q.RED, KK(19, 0, .3, .35)) + chip(530, 740, "القص", Q.GREEN, KK(19, 0, .6, .35)) + xm(262, 56, 26, KK(19, 2, 0, .35)) + tk(372, 56, 26, KK(19, 2, .25, .35)); });
// ── 20 · the link; 21 opens on the same man, then goes to his nose ──
sc(20, flies(W, []), function (u) { return LINKHOOK.frame(NH.hookScene({ tear: 1 }), u, { phase: "in" }); }, "rtl");
sc(21, flies(W, [[21, 0, .2, 1.0, [318, 352, 1.5]]]), function (u) { return LINKHOOK.frame(NH.hookScene({ tear: 1 }), u, { phase: "out" }); }, "rtl");
// ── 21 · only the tip that shows, with round-tipped scissors ──
sc([21, 1], flies([300, 330, 1.08], [[21, 1, .45, 1.0, W], [21, 3, -.25, 1.3, [366, 470, 1.42]]]), function (u, t) { var a = t - (CS(21) + 2.0), b = t - (CS(21) + 2.45), c = sm(.1, .8, u), o = function (v) { return v < 0 ? sm(-.4, -.16, v) * (1 - sm(-.14, 0, v)) : 0; }, open = t < CS(21, 2) ? .5 : Math.max(o(a), o(b), .6 * sm(.25, .7, b)), trim = .5 * sm(-.02, .04, a) + .5 * sm(-.02, .04, b), bits = "";
  [[a, 420], [b, 452]].forEach(function (q, i) { var v = q[0]; if (v > 0 && v < .9) for (var j = 0; j < 2; j++) bits += op(1 - sm(.55, .9, v), G("translate(" + f(q[1] + j * 24 + (j ? 70 : -50) * v) + " " + f(446 + j * 10 + (j ? 560 : 470) * v * v) + ") rotate(" + f((j ? 24 : 8) + (j ? 200 : -150) * v) + ")", KH.line([[0, -20], [6, 0], [0, 22]], "#1f1511", 7))); });
  return NH.noseC(300, 254, .86, { field: "shadow", n: 16, out: 1, trim: trim }) + bits + G("translate(" + f((1 - c) * 260) + " " + f((1 - c) * 190) + ")", NH.scissors(500, 566, 1.72, -14, open)) + op(1 - KK(21, 3, -.2, .4), lab(147, 432, 110, 570, "الطرف بس", Q.BR, KK(21, 2, .15, .45))) + lab(412, 414, 250, 640, "سنّ مدوّر", Q.GREEN, KK(21, 3, .2, .45)); });
// ── 22 · swollen? hands off, see a doctor ──
sc(22, flies([206, 356, 1.55], [[22, 1, -.12, 1.3, W]]), function (u, t) { return NH.clinic({ clip: "crossNo", t0: -CS(22) - .1, hand: "open" }) + xm(262, 300, 24, KK(22, 1, 0, .35)); });
// ── 23 · the recap ──
function row(y, inner, a, col, k, c) { return op(k, G("translate(" + f(-60 * (1 - k)) + " 0)", SM.magnifier(176, y, 116, inner))) + chip(462, y, a, col, c); }
sc(23, flies(W, []), function (u, t) { var k2 = KK(23, 2, -.15, .4), k3 = KK(23, 3, -.15, .4); return row(134, Z.G("translate(26 -30) scale(.47)", NH.inside({ come: clamp((t - CS(23, 1) + .5) / .9) })), "الشعر بيمسك الكبير", Q.OR, ease((u - .02) / .4), KK(23, 1, -.05, .35)) +
  (k2 > 0 ? row(392, NH.R(40, 260, 280, 280, "#eee5d0", 0) + NH.mucosa(176, 400, .6, { ps: 1.3, hz: 3, sp: 70 }), "المخاط بيمسك الصغير", Q.GREEN, k2, KK(23, 2, .1, .35)) : "") + (k3 > 0 ? row(650, NH.R(40, 520, 280, 280, "#eee5d0", 0) + NH.follicle(190, 600, .52, { hair: false, wound: 1, staph: .3 + .8 * KK(23, 3, 0, 1) }), "النتف بيفتح جرح", Q.RED, k3, KK(23, 3, .1, .35)) : ""); });
// ── 24 · counted one by one, and the prize ──
sc(24, flies(W, [[24, 1, -.25, 1.2, [378, 506, 1.34]], [24, 2, -.2, 1.1, [202, 238, 1.64]]]), function (u, t) { return NH.labScene({ live: 1 }) + SM.magnifier(222 + 5 * Math.sin(t * 1.3), 596 + 3 * Math.cos(t * 1.1), 92, cl(120, 490, 210, 210, NH.noseC(382, 572, 1.12, { field: "full", n: 16 }))) + NH.counter(548, 652, .95, Math.round(120 * clamp((t - CS(24) - .9) / 1.6))); });
sc([24, 3], flies(W, [[24, 3, .55, 1.3, [320, 380, 1.12]]]), function (u, t) { return NH.stage({ u: u + .2 }) + lab(190, 510, 150, 640, "علبة ورق", Q.BR, KK(24, 3, .75, .45)) + lab(214, 344, 232, 112, "١٠ تريليون دولار زيمبابوي", Q.GREEN, KK(24, 4, -.15, .45)); });

// ── the hook card: the pull, the eye, the sneeze, the eye nobody touched ──
function view(cx, cy, z, s) { return G("translate(304 330) scale(" + (.95 * z).toFixed(4) + ") translate(" + f(-cx) + " " + f(-cy) + ")", s); }
var HK = [
  function (t) { var z = ease((t - .15) / .8), tr = 1.6 * Math.sin(t * 40) * sm(.3, .8, t); return view(lerp(320, 322, z), lerp(368, 352, z), lerp(1, 1.5, z), NH.hookScene({ pull: lerp(.5, 1.15, sm(.25, .9, t)) + tr * .03, tear: lerp(.7, 1.05, sm(0, 1, t)) })); },
  function (t) { var p = .24 + .16 * sm(.85, 1.25, t) + .5 * sm(1.28, 1.5, t) + .012 * Math.sin(t * 44); return view(314, 348, 1.02, noseLens({ pull: p }) + NH.pullTools(160, 262, 1.02, p)); },
  function (t) { var T = t - 1.55; return view(306, 372, 1.02, NH.eyeMacro(306, 392, 1.06, { fill: sm(0, .5, T), drop: sm(.36, 1.45, T), open: blinkAt(T, .7) })); },
  function (t) { var T = t - 3.04, x = sm(.46, .54, T), k = clamp((T - .47) / .5), m = NH.hookMan({ y: lerp(312 - 10 * sm(0, .42, T), 318, x), face: x > .5 ? { eyes: 0, brows: "worried", mouth: "scream" } : { eyes: lerp(.9, .15, sm(.05, .42, T)), brows: "raised", mouth: "o", look: [0, -.4] }, head: { nod: lerp(-.3 * sm(0, .42, T), .35, x) } }), c = m.u(0, 14);
    return view(320, 368, 1, NH.bathC() + NH.towel(24, 128) + NH.shelf(464, 330) + m.svg + (k > 0 ? op((1 - sm(.85, 1, k)) * .25 + .75, NH.spray(c[0], c[1], .12 + .86 * (1 - Math.pow(1 - k, 2.4)), 54)) : "")); },
  function (t) { var T = t - CS(2), j = 3 * Math.sin(t * 9) * sm(.1, .4, T), z = ease((T - .25) / 1.0); return view(lerp(320, 352, z), lerp(368, 306, z), lerp(1, 1.14, z), paper() + NH.headSide(-850, -40, 1.62, { closed: 1, touch: 1 }) + NH.tweezers(372 + j * .5, 500 + j, 4.2, -34, { gap: 0, len: 110 }) + op(KK(2, 0, .2, .3), '<circle cx="246" cy="262" r="' + f(96 + 3 * Math.sin(t * 5)) + '" fill="none" stroke="#fff" stroke-width="8" opacity=".8"/><circle cx="246" cy="262" r="' + f(96 + 3 * Math.sin(t * 5)) + '" fill="none" stroke="' + Q.GREEN + '" stroke-width="4" stroke-dasharray="14 10"/>') + lab(320, 206, 520, 130, "محدش لمسها", Q.GREEN, KK(2, 0, .3, .45)) + lab(384, 452, 530, 380, "الشدّة هنا", Q.RED, KK(2, 0, .62, .45))); }];
SCENE.intro = function (svg, t) { window.__t = t; var A = [0, .84, CS(1) - .06, CS(1, 1) - .06, CS(2) - .08], i = 0, XK = .2; while (i < 4 && t >= A[i + 1]) i++; var k = i ? ease((t - A[i]) / XK) : 1;
  return '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">' + (k < 1 ? HK[i - 1](t) : "") + op(k, HK[i](t)) + "</g>"; };
// ── the bumper, the summary picture ──
SCENE.bumper = function (u, t) { window.__t = t; return NH.noseC(90, 108, .27, { field: "full", n: 13, hk: 1.5 }); };
SCENE.outro = function (svg, u, t) { window.__t = t; var bl = blinkAt(t % 2.6, 1.6);
  var man = NH.bathC() + NH.shelf(466, 300) + NH.hookMan({ s: 3.5, x: 336, y: 262, face: { eyes: bl, brows: "raised", mouth: "smile", look: [0, 0] }, arms: [{ to: [92 + 9 * Math.sin(t * 5), 500], hand: "open", palm: true, bend: -1, rot: -96 + 9 * Math.sin(t * 5) }, { rel: [8, 128], hand: "relaxed" }] }).svg;
  return SM.R(0, 0, 600, 280, "#efe4cb", 0) + cl(0, 0, 212, 280, G("translate(-16 -24) scale(.384)", man)) + '<path d="M212 0V280" stroke="#2a2016" stroke-width="2.4"/>' +
    SM.lens(314, 138, 88, Z.G("translate(206 30) scale(.33)", NH.inside({})), { bg: "#d58270" }) + SM.lens(506, 138, 88, NH.R(400, 30, 220, 220, "#eee5d0", 0) + NH.mucosa(506, 150, .44, { ps: 1.3, hz: 2.4, sp: 60 })) +
    callout("1", 250, 56, ease(u / .3)) + callout("2", 444, 56, ease(u / .3 - .5)) + callout("3", 568, 222, ease(u / .3 - 1)) + op(ease(u / .3 - 1.5), '<path d="M118 84L150 101" stroke="#2a2016" stroke-width="1.6"/><circle cx="117" cy="83.5" r="2.6" fill="#2a2016"/>') + callout("4", 162, 105, ease(u / .3 - 1.5)); };
