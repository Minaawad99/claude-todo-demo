// ── «الشبورة على الطريق» — shots. Drawings: base.js, cabin.js, cars.js, side.js, close.js, places.js, hook.js, cards.js, more.js (FD.*, from real photos, ../refs/SOURCES.md),
// approved on ../review-drawings.jpg. Camera: dead still, then an eased fly onto the part being talked about.
// People: person kit + measured movements (mocap clips shieldEyes, raiseTorch, driveSide). The stalk's push and the fading red lamps: measured on real clips.
var Z = KH, W = [320, 393, 1], Q = { RED: "#b3231c", TEAL: "#2f7a45", BLUE: "#2f5a99", OR: "#bd552f", SKY: "#4a6f8a", INK: "#2a2016" };
(function () { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS + PR.DEFS + (window.BR && BR.DEFS || "") + (window.SM && SM.DEFS || ""); document.body.insertBefore(s, document.body.firstChild); })();   // gradients once, first in the page
// the drawings carry their own shading (approved without the automatic edge filter)
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK(line, chunk, delay, length) = 0→1 from there, eased; LK the same, straight
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function LK(l, c, dl, len) { return clamp((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
// camera: from a, then flies [line, chunk, delay, length, [x, y, zoom]]
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return inside(c, 320, 393, 640, 786); }; }
// the drawings are 640 × 786 with a few units to spare: the camera never looks past their edge
function inside(c, hw, hh, w, h) { var z = Math.max(c[2], 1), a = hw / z - 7, b = hh / z - 7; return [Math.max(a, Math.min(w - a, c[0])), Math.max(b, Math.min(h - b, c[1])), c[2]]; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1"' + (start === 11 ? "" : ' direction="ltr"') + ">" + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function sm(a, b, t) { t = clamp((t - a) / (b - a)); return t * t * (3 - 2 * t); }
function bx(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || Q.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" direction="rtl" text-anchor="middle" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", bx(0, 0, sz, txt, col, txt.length * sz * .62 + 32)); }
function pin(x, y, k, s) { k = pop(k); return k <= 0 ? "" : k === 1 ? s : G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 1000) / 1000 + ") translate(" + f(-x) + " " + f(-y) + ")", s); }   // s grows out of (x, y)
function q_(x, y, s, k) { return pin(x, y, k, '<text x="' + x + '" y="' + f(y + s * .33) + '" text-anchor="middle" style="font:800 ' + s + 'px \'Noto Sans Arabic\';fill:#bd552f;paint-order:stroke;stroke:#fbf3e0;stroke-width:12px;stroke-linejoin:round">؟</text>'); }
function big(txt, x, y, k, col, fs) { k = clamp(k); return k <= 0 ? "" : op(k * 3, G("translate(" + x + " " + y + ") rotate(-5) scale(" + f(lerp(1.7, 1, ease(k)) * 100) / 100 + ")", '<rect x="' + -(fs || 118) * 1.1 + '" y="' + -(fs || 118) * .74 + '" width="' + (fs || 118) * 2.2 + '" height="' + (fs || 118) * 1.3 + '" rx="16" fill="#fffdf6" stroke="' + col + '" stroke-width="12"/><text x="0" y="' + (fs || 118) * .32 + '" text-anchor="middle" direction="rtl" style="font:400 ' + (fs || 118) + 'px Lalezar;fill:' + col + '">' + txt + "</text>")); }
var at_ = PR.at, HB = "#7db8ff";
function cab(o) { return at_(0, 0, .5, FD.cabin(o)); }
// the blue high-beam lamp of the dashboard, lit by k
function blue(x, y, r, k) { return CI.el(x, y, r, r, "#10161b", 5) + CI.el(x, y, r - 7, r - 7, "none", 0, ' stroke="url(#fcChr)" stroke-width="5"') + (k > .05 ? FD.bl(16, CI.el(x, y, r * .7, r * .6, "#3a8bff", 0, ' opacity="' + .75 * k + '"')) : "") + FD.beam(x + r * .16, y, r / 37, "hi", k > .5 ? HB : "#3a4650"); }
function stalkOn(p) { return at_(-60, 262, .95, FD.stalk({ p: p })) + blue(320, 118, 96, p > .85 ? 1 : 0); }
var LO = { k: 0, v: 30, speed: 30 };   // the calm drive on low beam

// ── 4 · what fog is: a cloud that has come down to the ground ──
sc(4, flies([320, 330, 1.12], [[4, 1, -.1, 1.0, [320, 500, 1.22]]]), function (u, t) { var d = sm(0, 1.05, t - CS(4, 1) + .15); return FD.cloud({ d: d }) + op(1 - LK(4, 1, -.15, .25), q_(320, 330, 170, (u - .1) / .4)) + op(LK(4, 1, 0, .25) * (1 - LK(4, 1, 1.0, .25)), CI.arrow(516, 330, 516, 470, "#bd552f", 18)); });
// ── 5 · at night the ground cools, the air on it cools, its vapour gathers into drops ──
sc(5, flies([330, 420, 1.0], [[5, 0, .35, .85, [420, 520, 1.42]], [5, 2, -.1, .8, [180, 250, 1.75]]]), function (u, t) { return FD.night({ k: lerp(.02, 1, sm(0, 2.3, u)) }) + pin(170, 244, LK(5, 2, -.15, .4), FD.condense(170, 244, 128, .06 + .94 * sm(-.65, .4, t - CS(5, 3)))); });
// ── 6 · like breath on a mirror, only here the drops hang in the air ──
sc(6, flies([320, 390, 1.0], [[6, 0, .3, .8, [320, 430, 1.3]]]), function (u, t) { return FD.mirror({ k: sm(.3, 1.05, u) }); });
sc([6, 1], flies([330, 400, 1.0], [[6, 2, -.05, .8, [330, 376, 1.5]]]), function (u, t) { return FD.hang(); });
// ── 7 · and the high beam? ──
sc(7, flies([320, 372, 1.03], []), function (u, t) { return stalkOn(FD.push(u - .42)); });
// ── 8 · it hits the drops, each sends a bit back, a white wall ──
sc(8, flies([400, 420, 1.12], [[8, 0, .2, .85, [190, 370, 1.5]]]), function (u, t) { return FD.beams({ k: 1 }); });
sc([8, 1], flies([320, 370, 1.0], [[8, 1, .9, .8, [300, 380, 1.22]]]), function (u, t) { return FD.optics({ u: sm(.1, 1.35, u) }); }, "in");
sc([8, 2], flies([320, 330, 1.12], []), function (u, t) { return cab({ k: sm(-.1, .35, u), v: 100, speed: 60, id: 2 }); });
// ── 9 · a torch in a bathroom full of steam (raising it: measured on a real man) ──
sc(9, flies([340, 400, 1.0], [[9, 1, -.1, .8, [300, 370, 1.18]]]), function (u, t) { return FD.bath({ t: Math.min(2.9, .55 + u) }); });
// ── 10 · the low beam points down at the asphalt: less comes back, the road shows ──
sc(10, flies([420, 440, 1.35], [[10, 1, -.1, .8, [210, 480, 1.5]], [10, 2, -.1, .85, W]]), function (u, t) { var k = LK(10, 2, .1, .4); return FD.beams({ k: 0 }) + pin(410, 680, k, FD.view(200, 606, 420, 160, { k: 0, vis: 60 })) + chip(108, 690, "اللي بتشوفه", Q.SKY, LK(10, 2, .35, .35), 20); });
sc([10, 3], flies([320, 330, 1.12], []), function (u, t) { return cab(Object.assign({ scene: FD.rear(640, 520, .17, { red: .9 }), id: 3 }, LO)); });
// ── 11–12 · the link line, then back to the road ──
sc(11, still(320, 393, 1), function (u, t) { var back = t >= CS(12); return LINKHOOK.frame(cab(Object.assign({ scene: FD.rear(640, 520, .17, { red: .9 }), id: 3 }, LO)), back ? t - CS(12) : u, { phase: back ? "out" : "in" }); });   // one shot, so the phone is never seen twice in a crossfade
sc([12, 1], flies([130, 480, 1.75], [[12, 2, -.15, .7, [320, 400, 1.0]]]), function (u, t) { var v = t - CS(12, 1); return FD.chain(sm(-.25, .3, v) >= 1 ? 1 : (v + .25) / .55, (t - CS(12, 2) + .35) / .6, (t - CS(12, 2) + .2) / .75) + q_(470, 210, 150, (t - CS(12, 2) - .15) / .35); });
// ── 13 · at 100 km/h a car needs about 80 m to stop ──
sc(13, flies([320, 190, 1.75], [[13, 1, -.1, .8, W]]), function (u, t) { var k = sm(-.05, 1.65, t - CS(13, 1)); return FD.braking({ k: k }) + FD.dial(320, 150, 116, { n: 8, u: 20, v: (t < CS(13, 1) ? 100 * sm(-.3, .45, u) : 100 * (1 - k)) / 160, minor: 4, txt: "km/h", red: 5 }) + chip(320, 748, "80 متر", Q.OR, LK(13, 2, 0, .35), 34); });
// ── 14 · you see only 50: the car standing ahead shows too late ──
sc(14, flies([440, 520, 1.35], [[14, 1, -.15, .85, [150, 510, 1.55]]]), function (u, t) { var k = clamp((u - .15) / .5); return FD.fifty({}) + (k > 0 ? CI.arrow(628, 678, lerp(600, 246, ease(k)), 678, "#4a6f8a", 20) : "") + chip(440, 734, "شايف 50 متر بس", Q.SKY, (u - .45) / .35, 22); });
sc([14, 2], flies([320, 330, 1.08], []), function (u, t, d) { return FD.late(clamp(u / 1.15)); });
// ── 15 · the one behind you, and the one behind them: crash after crash ──
sc(15, flies([200, 470, 1.4], [[15, 1, -.15, .8, [320, 440, 1.12]]]), function (u, t) { var b = CS(15, 2); return FD.chain(1, (u - .1) / .62, (t - b + .55) / .62); });
// ── 16 · glued to the red lamps ahead, thinking it is safe ──
sc(16, flies([320, 400, 1.0], [[16, 1, -.1, .9, [320, 420, 1.2]], [16, 3, -.05, .85, [320, 400, 1.0]]]), function (u, t) { var h = 1 - sm(-.1, .9, t - CS(16, 1)), b = sm(.62, .72, t - CS(16, 3)); return FD.glued({ haze: h, brake: b }) + op(h, q_(320, 250, 150, (u - .1) / .4)) + chip(320, 120, "في أمان؟", Q.RED, LK(16, 3, .25, .35), 32); });
// ── 17 · stopping where you are is not the answer ──
sc(17, flies([235, 520, 1.6], [[17, 1, -.4, .85, [235, 560, 1.95]]]), function (u, t) { return cab({ k: 0, v: 42 * (1 - sm(.1, 1.5, u)), speed: 42 * (1 - sm(.1, 1.5, u)), id: 4 }); });
sc([17, 1], flies([180, 480, 1.5], [[17, 1, .35, .85, [300, 420, 1.05]]]), function (u, t) { return FD.stopped({ u: -.6 }) + big("لأ", 320, 270, LK(17, 2, -.03, .22), "#d2322a", 150); });
// ── 18 · the traffic police: never stop on the road, for any reason; the one behind sees you only when it is too late ──
sc(18, flies([420, 330, 1.28], [[18, 1, -.05, .85, [420, 280, 1.6]]]), function (u, t) { return FD.nostop(); });
sc([18, 3], flies([300, 440, 1.0], [[18, 4, -.25, .7, [330, 490, 1.5]]]), function (u, t) { return FD.stopped({ u: lerp(-.35, 1.1, sm(.1, 1.45, u)) }); });
// ── 19 · in short: four rules ──
sc(19, still(320, 393, 1), function (u, t) { var s = "", i, B = [[164, 200], [476, 200], [164, 582], [476, 582]], n = 0; for (i = 1; i <= 4; i++) if (t >= CS(19, i) - .05) n = i; s = FD.rules({ n: Math.max(0, n - 1) });
  for (i = n; i < 4; i++) s += '<rect x="' + (B[i][0] - 146) + '" y="' + (B[i][1] - 176) + '" width="292" height="354" rx="12" fill="#e9e1cd" stroke="#8d8264" stroke-width="3" stroke-dasharray="16 11" stroke-dashoffset="' + f(-t * 22) + '"/>' + pin(B[i][0], B[i][1], (u - .05 - i * .1) / .35, '<text x="' + B[i][0] + '" y="' + (B[i][1] + 40) + '" text-anchor="middle" style="font:800 120px \'Noto Serif\';fill:#b9ab87">' + (i + 1) + "</text>");
  if (n > 0) { var k = clamp((t - CS(19, n) + .05) / .35), full = FD.rules({ n: n }), b = B[n - 1]; s += '<clipPath id="ruc"><rect x="' + (b[0] - 156) + '" y="' + (b[1] - 186) + '" width="312" height="380"/></clipPath>' + pin(b[0], b[1], k, '<g clip-path="url(#ruc)">' + full + "</g>"); } return s; });
// ── 20 · if you see nothing at all: off the road, wait for the sun ──
sc(20, flies([320, 330, 1.12], []), function (u, t) { return cab({ k: 0, v: 20, speed: 20, id: 5, over: '<rect y="90" width="1280" height="780" fill="#eef3f5" opacity="' + f(.35 + .5 * sm(0, .7, u)) + '"/>' }); });
sc([20, 1], flies([320, 470, 1.0], [[20, 2, .1, .9, [330, 520, 1.25]], [20, 3, -.1, .9, [330, 440, 1.0]]]), function (u, t) { var k = sm(-.1, 1.7, u); return at_(-24, 256, .56, FD.station({ up: .05 + .95 * sm(-.2, 1.3, t - CS(20, 3)) })) + FD.sedan(lerp(560, 150, k), 716, 1.02, { col: "#d8483a", lit: 1 - k, brake: k > .7 ? 1 : 0 }); });
// ── 21 · the danger may be on your own glass ──
sc(21, flies([320, 420, 1.0], [[21, 1, -.15, .95, [330, 240, 1.45]]]), function (u, t) { return cab({ k: 0, v: 0, speed: 0, id: 7, glass: FD.mist(0) }); });
// ── 22 · the simulator: the picture fades, and they speed up without feeling it ──
sc(22, flies([300, 400, 1.0], [[22, 1, -.15, .9, [440, 300, 1.45]], [22, 3, -.1, .9, [470, 560, 1.7]], [22, 5, -.1, .8, [210, 340, 1.45]]]), function (u, t) { var a = sm(-.1, 1.4, t - CS(22, 1)), v = sm(-.35, 1.25, t - CS(22, 4)); return FD.sim({ v: lerp(85, 101, v), fade: a, t: .6 + .36 * Math.sin(u * 1.1) }) + op(1 - LK(22, 5, -.15, .25), chip(424, 742, "85 ← 101", Q.RED, LK(22, 4, .8, .35), 26)); });
// ── 23 · clear the glass before you move ──
sc(23, flies([250, 560, 1.3], [[23, 1, .28, .8, [320, 330, 1.02]]]), function (u, t) { var on = t > CS(23, 1) + .16, p = ease((u - .05) / .75), m = sm(.35, 1.75, t - CS(23, 1)), px = Math.max(0, 1 - Math.abs(t - CS(23, 1) - .18) / .14) * 7;
  return CI.R(-300, -300, 1240, 1400, "#23282d", 0, 0) + at_(-100, 330, .74, FD.climate({ on: on ? 1 : 0 })) + G("translate(" + f((1 - p) * -330 + (1 - p) * 0 + px * .6) + " " + f((1 - p) * 260 - px * .4) + ")", WM.pressHand(310, 530, 1, 0)) + FD.bl(4, CI.R(26, 28, 600, 300, "#1b1712", 10, 0, ' opacity=".45"')) + '<svg x="20" y="18" width="600" height="300" viewBox="0 110 1280 640" preserveAspectRatio="none">' + FD.cabin({ k: 0, v: 0, speed: 0, id: 8, glass: FD.mist(m) }) + '</svg><rect x="20" y="18" width="600" height="300" rx="8" fill="none" stroke="#f6f1e4" stroke-width="9"/><rect x="20" y="18" width="600" height="300" rx="8" fill="none" stroke="#2a2016" stroke-width="3"/>'; });

// ── the hook card (608×660): his view, the finger on the stalk, the white wall, his eyes, the lorry driver's hands, the crash ──
SCENE.intro = function (svg, t, li) { window.__t = t; var L1 = CS(1), L2 = CS(2), TB = 1.0, TC = 1.98, TE = 4.0, s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g direction="ltr" clip-path="url(#inC)"><rect width="608" height="660" fill="#59646c"/>';
  function C3(c, z, inner) { c = inside([c[0], c[1], z], 304, 330, 640, 786); return G("translate(304 330) scale(" + z.toFixed(4) + ") translate(" + f(-c[0]) + " " + f(-c[1]) + ")", inner); }
  function kk(a, d) { return ease((t - a) / (d || .26)); }
  var b = kk(TB), c = kk(TC), d = kk(L1 - .06), e = kk(TE), g = kk(L2 - .06, .34);
  function drive(k, z) { return FD.cabin({ k: k, v: 100, speed: 60, id: 9, over: op(lerp(.95, .15, k), FD.truck(lerp(300, 236, clamp(t / 2.9)), lerp(800, 850, clamp(t / 2.9)), z, { lit: 1 })) }); }
  if (b < 1) { var z0 = ease(t / 1.2); s += C3([320, lerp(392, 372, z0)], lerp(.96, 1.06, z0), at_(0, 0, .5, drive(0, lerp(.36, .44, t / 1.2)))); }
  if (b > 0 && c < 1) s += op(b, C3([320, 348], 1.0, stalkOn(FD.push(t - TB - .36))));
  if (c > 0 && d < 1) { var q = t - TC; s += op(c, C3([lerp(320, 300, ease(q / .9)), lerp(372, 300, ease(q / .9))], lerp(1.06, 1.3, ease(q / .9)), at_(0, 0, .5, drive(sm(.02, .34, q), lerp(.46, .58, q))))); }
  if (d > 0 && e < 1) { var w = t - L1; s += op(d, C3([320, lerp(400, 370, ease(w / .9))], lerp(1.0, 1.16, ease(w / .9)), FD.eyes({ sq: sm(.1, .45, w) - .3 * sm(.75, .95, w) + .3 * sm(1.0, 1.15, w) }))); }
  if (e > 0 && g < 1) { var v = t - TE; s += op(e, C3([lerp(320, 340, ease(v / 1.1)), lerp(392, 330, ease(v / 1.1))], lerp(1.0, 1.22, ease(v / 1.1)), FD.blinded({ t: .1 + v, k: sm(0, .35, v) }))); }
  if (g > 0) { var y = t - L2, h1 = ease((y - .55) / .75), h2 = ease((y - 2.1) / .75); s += op(g, C3([lerp(lerp(320, 268, h1), 320, h2), lerp(lerp(250, 590, h1), 393, h2)], lerp(lerp(1.12, 1.32, h1), .93, h2), FD.desert({}) + chip(140, 256, "12 مصاب", "#a3261c", (t - 8.02) / .35, 34))); }
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return '<rect x="0" y="20" width="180" height="180" fill="#aeb9c0"/>' + at_(14, 26, .24, FD.glued({ brake: .5 + .5 * Math.sin(t * 6) })); };
SCENE.outro = function (svg, u, t) { window.__t = t; function box(i, inner, bg) { var x = 6 + i * 200; return '<clipPath id="ou' + i + '"><rect x="' + x + '" y="8" width="188" height="264" rx="10"/></clipPath><g clip-path="url(#ou' + i + ')"><rect x="' + x + '" y="8" width="188" height="264" fill="' + bg + '"/>' + G("translate(" + x + " 8)", inner) + '</g><rect x="' + x + '" y="8" width="188" height="264" rx="10" fill="none" stroke="#2a2016" stroke-width="3"/>'; }
  return '<g direction="ltr"><rect width="600" height="280" fill="#e9dfc8"/>' + box(0, FD.bl(16, CI.el(94, 136, 72, 60, "#39e07a", 0, ' opacity="' + f(.42 + .1 * Math.sin(t * 2)) + '"')) + FD.beam(112, 140, 2.5, "lo", "#57f094"), "#12181c") + box(1, FD.dial(94, 128, 80, { n: 6, u: 40, v: (30 + .8 * Math.sin(t * 3)) / 240, minor: 4, txt: "", red: 5 }) + '<text x="94" y="248" text-anchor="middle" style="font:800 40px \'Noto Sans\';fill:#fff">30</text>', "#262c31") + box(2, G("scale(.2) translate(-90 0)", FD.road({ vx: 560, vy: 330, yb: 1560, K: 1000, H: 1.5, zn: 1.2, k: 0, v: 30, vis: 26, id: "fdOu" }) + FD.fog(9, -100, 1380, 100, 400, 160, 260, 12, .7)), "#8d99a3") + callout("1", 32, 36, ease(u / .3)) + callout("2", 232, 36, ease(u / .3 - .5)) + callout("3", 432, 36, ease(u / .3 - 1)) + "</g>"; };
