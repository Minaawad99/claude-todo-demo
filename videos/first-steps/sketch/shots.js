// ── «أول خطوة» — shots. The drawings are the approved panels (art.js, built from panels.js and inside-panels.js; sources in
// ../refs/SOURCES.md). Camera: dead still, then an eased fly onto the part being talked about. When a body moves, the camera goes
// inside it (lines 7–9, 11, 14, 19, 20). People: the shared person kit + toddler.js + grownup.js, moved by measured clips.
var A = ART, AK = A.K, W = [320, 393, 1];
(function () {   // gradients once, first in the page (a url(#id) takes the first element with that id)
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = KH.DEFS + TODDLER.DEFS + FS.DEFS; document.body.insertBefore(s, document.body.firstChild);
  window.addEventListener("load", function () { var r = window.renderAt, P0 = window.DATA.promise; window.renderAt = function (t) { r(t);
    if (t > LN[P0].start + .5) document.getElementById("introArt").innerHTML = "";              // ids of a hidden card would win over the panel's
    if (t > LN[P0 + 1].start + .5) document.getElementById("bumperArt").innerHTML = "";
    var im = document.querySelectorAll("image"); if (!im.length) return;
    return Promise.all([].map.call(im, function (e) { return e.decode ? e.decode().catch(function () { }) : 0; })); }; });
})();
autoShade = function () { };   // the drawings carry their own shading, approved on the review sheets
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function PP(l, c, dl, len) { return pop((window.__t - CS(l, c) - (dl || 0)) / (len || .55)); }          // the same with a small bounce
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function bump(x, y, k, s) { return k <= 0 ? "" : '<g transform="translate(' + f(x) + " " + f(y) + ") scale(" + Math.max(.01, k).toFixed(3) + ") translate(" + f(-x) + " " + f(-y) + ')">' + s + "</g>"; }

// 5 · the rule: he walks in, stops with everything on one leg
sc(4, flies(W, [[4, 2, .35, 1.3, [350, 452, 1.2]]]), function (u) { var m = CS(4, 2) - CS(4), k = Math.min(1, u / (m - .05)), v = 2 * k - k * k, ph = .24 - 1.15 * (1 - v), q = MOCAP.travel("walk", .24, { amp: .95 }) - MOCAP.travel("walk", ph, { amp: .95 });
  return A.p(4, u, { ph: ph + (k >= 1 ? .006 * Math.sin((u - m) * 3) : 0), dx: -q * 1.74, mk: KK(4, 2, -.05, .3), l1: KK(4, 2, .15, .3), l2: KK(4, 2, .75, .3) }); });
// 6 · and your child wobbles
sc(5, flies(W, [[5, 1, -.35, 1.2, [320, 330, 1.35]]]), function (u) { return A.p(5, u + .4); });

// 7–8 · the hands go up, the camera goes in after them: the blade turns, the ribs lift, the muscles are pulled
sc(6, still(320, 393, 1), function (u, t) { var c0 = CS(6), tau = u < .15 ? 0 : u < .7 ? (u - .15) / .55 * .42 : u < 2.1 ? .42 + (u - .7) / 1.4 * .1 : .52 + Math.min(1, (u - 2.1) / 2.1) * .98, up = A.raised(tau), k = KK(6, 1, .1, .85),
    C = [[1, 320, 393], [2.6, 322, 446], [2.75, 322, 420]], a = KK(6, 1, -.1, 1.35), b = KK(7, 1, .1, 1.8), m = function (p, q, x) { return [p[0] * Math.pow(q[0] / p[0], x), lerp(p[1], q[1], x), lerp(p[2], q[2], x)]; }, c = m(m(C[0], C[1], a), C[2], b);
  A.at(t); var L = A.lift(up, k, c, { muscles: KK(7, 2, -.15, .4), hi: { scap: .95 * KK(7, 1, .05, .35), clav: .8 * KK(7, 1, .3, .35) } }), J = L.J, y = L.at(J.T(0, -34))[1], rb = KK(7, 2, .05, .3), dy = 6 * Math.sin(t * 5);
  return L.svg + FS.vignette(1 - k * .7) + A.pin(L, J.tip[1], 536, 610, "لوح الكتف بيلف", A.GOLD2, KK(7, 1, .12, .3)) + A.pin(L, J.T(-12, -74), 112, 610, "العضلات اتشدت", AK.RED, KK(7, 2, .3, .3)) +
    op(rb, A.arrow(236, y + 84 - dy, 236, y + 14 - dy, 18, AK.TEAL) + A.arrow(404, y + 84 - dy, 404, y + 14 - dy, 18, AK.TEAL) + A.chip(320, Math.min(742, y + 122), "الضلوع اترفعت", AK.TEAL)); });
hud([6, 1], 7, function (u) { return '<g data-flat="1">' + bump(548, 640, pop(u / .5), A.big(548, 700, "؟", 250, AK.RED, 10)) + "</g>"; });
// 8 end · from the side: the back arches
sc([7, 3], still(320, 393, 1), function (u, t) { return A.p(35, t, { ball: 250, lean: .12, arch: ease((u - .15) / .75), hi: 1, wl: 0, l1: at(u, .35, .3), l2: 0 }); });
// 9 · the weight goes up into your hands
sc([8, 0], still(320, 393, 1), function (u, t) { A.at(t); var L = A.lift(1, 1, [1.56, 322, 512], { legs: .4, flow: function (J, s) { return A.pullUp(J, s, at(u, .05, .3), 2.7); } }), J = L.J; return L.svg + A.pin(L, J.sh[1], 540, 470, "الشد هنا", A.PUL, at(u, .15, .3)) + A.pin(L, J.knee[0], 112, 720, "رجليه شايلة أقل", AK.INK, at(u, .45, .3)); });
//     the body leans forward, then the camera goes down to the foot
sc([8, 1], flies(W, [[8, 2, -.42, .7, [268, 612, 2.3]]]), function (u, t) { return A.p(35, t, { ball: 250, lean: lerp(.12, 1, ease((u - .1) / .6)), arch: 1, hi: .3, wl: at(u, .1, .3), l1: 0, l2: at(u, .4, .3) * (1 - KK(8, 2, -.42, .25)) }); });
//     and he goes up on his toes: the calf pulls the heel
sc([8, 2], still(320, 393, 1), function (u, t) { return A.p(36, .35 + u * 1.15); });

// 10 · the marionette: it walks, then you drop the strings
sc(9, flies(W, [[9, 1, -.1, 1.0, [326, 510, 1.42]], [9, 2, -.25, .6, W]]), function (u, t) { var dr = clamp((t - CS(9, 2) - .42) / .34); return FS.puppetScene(t, dr); });

// 11 · he slips, you jerk, and the elbow from inside
sc(10, flies(W, [[10, 1, .15, 1.0, [330, 400, 1.3]]]), function (u, t) { return A.p(11, t, { slip: KK(10, 0, .12, .42), jerk: KK(10, 1, .12, .2), lift: 1 }); });
sc([10, 1], still(320, 393, 1), function (u, t) { return ""; });
SH[SH.length - 1].a = CS(10, 1) + .72; SH[SH.length - 1].cam = flies(W, [[10, 2, .05, 1.2, [446, 584, 1.42]]]); SH[SH.length - 1].draw = function (u, d, t) { return '<g data-flat="1">' + paper() + A.p(37, u + .42) + "</g>"; };

// 12 · so where do I hold?
sc(11, still(320, 393, 1), function (u, t) { return A.p(14, u + .3, { q1: at(u, .05, .3), q2: at(u, .3, .3) }); });
// 13 · round the ribs, his weight on his own feet
sc(12, flies(W, [[12, 1, -.25, 1.0, [300, 392, 1.62]], [12, 2, -.05, 1.1, [300, 470, 1.22]]]), function (u, t) { return A.p(15, u, { dn: KK(12, 2, .25, .4) * (.92 + .08 * Math.sin(t * 6)), ok: 0 }); });
hud([12, 1], 13, function (u) { return '<g data-flat="1">' + bump(588, 62, pop((u - .2) / .5), A.mark(588, 62, 1, 1)) + "</g>"; });
// 14 · then the hands come down, never above the shoulder: now the weight runs down his own bones
sc(13, still(320, 393, 1), function (u, t) { A.at(t); var up = lerp(1, .3, KK(13, 0, .25, 1.0)), k = KK(13, 1, .42, .5), z = KK(13, 0, .1, 1.3), n = KK(13, 1, .7, .35), L = A.lift(up, k, [lerp(1, 1.5, z), 322, lerp(393, 526, z)], { flow: function (J, s) { return A.goDown(J, n, 3); } }), J = L.J, y = L.at(J.sh[1])[1] - 8, ln = KK(13, 1, 0, .3);
  return L.svg + FS.vignette(1 - k * .8) + op(ln, A.dash([[320 - 300 * ln, y], [320 + 300 * ln, y]], AK.TEAL, 5) + A.chip(560, y - 34, "كتفه", AK.TEAL)) + op(n, A.lab(L.at(J.knee[0])[0], L.at(J.knee[0])[1], 104, 690, "ورجليه شايلة", AK.TEAL)); });
hud([13, 1], 14, function (u) { return '<g data-flat="1">' + bump(588, 62, pop((u - .45) / .5), A.mark(588, 62, 1, 1)) + "</g>"; });
// 15 · in front of him, a lighter and lighter grip, down to one hand
sc(14, flies(W, [[14, 1, -.05, 1.2, [300, 440, 1.6]]]), function (u, t) { A.at(t); return A.dadFront(0); });
sc([14, 2], flies([300, 440, 1.6], [[14, 2, .1, 1.1, W]]), function (u, t) { A.at(t); return A.dadFront(1); });

// 16 · but he lifts them when he walks alone?
sc(15, flies(W, [[15, 1, -.1, 1.0, [324, 340, 1.22]]]), function (u, t) { return A.p(19, u + .2, { hands: lerp(.25, 1, KK(15, 1, -.1, .5)), q: KK(15, 1, .15, .3) }); });
// 17 · like a tightrope walker
sc(16, flies(W, [[16, 1, .55, 1.2, [350, 512, 1.45]]]), function (u, t) { return A.p(20, t, { ct: Math.min(2.2, u * .76) }); });
//      a few weeks later the hands come down by themselves
sc([16, 2], still(320, 393, 1), function (u, t) { var k = KK(16, 3, -.1, .8), n = KK(16, 3, .05, .3) * (1 - KK(17, 0, -.25, .25)); return A.p(19, u + .2, { hands: 1 - .9 * k, q: 0, top: op(n, A.arrow(92, 330, 92, 330 + 110 * n, 24, AK.TEAL) + A.arrow(548, 330, 548, 330 + 110 * n, 24, AK.TEAL)) }); });

// 18–19 · without you: along the sofa, the weight going from leg to leg (seen from inside, from behind)
sc(17, flies(W, [[18, 1, .3, 1.3, [322, 486, 1.32]]]), function (u, t) { return A.p(21, u, { lr: KK(18, 1, -.05, .3) * (1 - KK(18, 2, -.1, .3)), "in": KK(18, 2, -.1, .5) }); });
hud([17, 1], 18, function (u) { return '<g data-flat="1">' + bump(320, 160, pop(u / .5), A.big(320, 200, "؟", 190, AK.OR, 8)) + "</g>"; });
// 20 · crawling builds the shoulders and the tummy…
sc(19, flies(W, [[19, 0, .15, 1.2, [330, 430, 1.22]]]), function (u, t) { return A.p(22, u + 1.6, { dx: -40 + 34 * u, m: at(u, .35, .4), l1: at(u, .75, .3), l2: at(u, 1.05, .3) }); });
//      …and walking without ever crawling is usually fine
function noCrawl(u, t) { return KH.G("translate(24 20)", '<g data-flat="1"><rect width="206" height="150" rx="6" fill="#f6efe0" stroke="#2a2016" stroke-width="3"/>' + (A.at(t), A.kid("side", "babyCrawl", 2.4 + (u % 2), 66, 126, .92, { bare: 1, head: { tilt: -46 }, face: { mouth: "smile" } }, ["flat", "flat"]).svg) + "</g>"); }
sc([19, 1], still(320, 393, 1), function (u, t) { return A.p(19, u + .4, { hands: .25, q: 0 }); });
hud([19, 1], 20, function (u, t) { return '<g data-flat="1">' + bump(127, 95, pop((u - .1) / .5), noCrawl(u, t)) + cross(127, 95, 1.7, (u - .55) / .4) + bump(560, 90, pop((t - CS(19, 2)) / .5), A.mark(560, 90, 1.4, 1)) + "</g>"; });

// 21 · the baby walker: no
sc(20, flies(W, [[20, 1, .5, 1.3, [320, 420, 1.12]], [20, 3, -.1, 1.0, [320, 552, 1.7]]]), function (u, t) { return A.p(23, t, { no: 0 }); });
hud([20, 2], [20, 3], function (u) { return '<g data-flat="1">' + bump(320, 330, pop((u - .02) / .4), A.mark(320, 330, 3.4, 0)) + "</g>"; });
sc([20, 4], still(320, 393, 1), function (u, t) { return A.p(24, t, { ban: at(u, .3, .3), yr: at(u, .95, .3) }); });

// 22–23 · the link in the bio (after second 60 in this episode), and back to the child
function askKid(t, k) { return A.p(14, t, { q1: 0, q2: 0 }) + bump(540, 200, k, A.big(540, 250, "؟", 200, AK.RED, 10)); }
sc(21, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(askKid(t, 0), u * 1.2, { phase: "in" }); });
sc(22, still(320, 393, 1), function (u, t) { return LINKHOOK.frame(askKid(t, PP(22, 1, 0, .5)), u, { phase: "out" }); });
SH[SH.length - 1].seam = true;

// 24 · when to worry
sc(23, flies([420, 300, 1.35], [[23, 1, -.2, 1.0, W]]), function (u, t) { var k = pop(u / .5); return A.p(25, t, { cal: clamp(u / .15), calS: k }); });
sc([23, 2], holdFly([336, 440, 1.1], [336, 474, 1.3], .15, 1.2), function (u, t) { A.at(t); return A.hookFeet(t, 1) + op(at(u, .3, .3), A.lab(266, 584, 206, 700, "الكعب في الهوا", AK.INK)) + op(at(u, .65, .3), '<ellipse cx="372" cy="672" rx="86" ry="14" fill="none" stroke="#c3203a" stroke-width="6"/>'); });
sc([23, 3], flies(W, [[23, 3, .3, 1.1, [350, 502, 1.4]]]), function (u, t) { return A.p(28, t, { fall: 1, hit: 0, face: "neutral", n1: 0, n2: 0 }); });
sc([23, 4], flies([320, 330, 1.3], [[23, 4, .1, 1.0, W]]), function (u, t) { return FS.clinic(t); });

// 25 · the summary board
sc(24, still(320, 393, 1), function (u, t) { return A.p(27, t, { r1: KK(24, 1, -.1, .3), r2: KK(24, 2, -.1, .3), r3: KK(24, 3, -.1, .3), ndl: lerp(.1, .8, KK(24, 2, .2, .7)) }); });
// 26 · the steps and the falls of one hour
sc(25, flies([370, 482, 1.3], [[25, 1, -.25, 1.2, W]]), function (u, t) { var k = clamp((t - CS(25, 1)) / 1.5), fl = clamp((t - CS(25, 3) - .02) / .3); fl = fl * fl; return A.p(28, u, { walk: 1, fall: fl, hit: KK(25, 3, .3, .15), n: 2 + Math.floor(8 * clamp((u - .2) / 3)), n1: KK(25, 1, .05, .25), cnt: Math.round(2000 * ease(k) / 10) * 10, n2: KK(25, 3, .25, .25) }); });

// ── the hook card, the bumper, the summary picture ──
SCENE.intro = function (svg, t, li) { window.__t = t; var c1 = CS(1), c2 = CS(2), z0 = ease((t - .75) / 1.6), n = ease((t - c1 + .12) / .35), m = ease((t - c2 + .12) / .35), z2 = ease((t - c2 - .75) / 1.1), s = '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  function view(z, x, y, a) { return G("translate(304 330) scale(" + (.95 * z).toFixed(4) + ") translate(" + f(-x) + " " + f(-y) + ")", a); }
  if (n < 1) s += view(lerp(1, 1.5, z0), lerp(320, 312, z0), lerp(350, 268, z0), A.p(1, t + .1));
  if (n > 0 && m < 1) s += op(n, view(1.02, 326, 440, (A.at(t), A.hookFeet(t))));
  if (m > 0) s += op(m, view(lerp(1, 1.3, z2), lerp(320, 400, z2), lerp(350, 330, z2), A.p(3, t - c2 + .8, { up: ease((t - c2 - 1.3) / .3) })));
  return s + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; A.at(t); var b = A.kid("front", "babySolo", (u + .2) % 3.4, 320, 0, 2, { face: { mouth: "grin" } }, ["open", "open"]); return R(18, 40, 146, 146, "#d5c6a4", 0) + R(18, 146, 146, 40, "#b98a56", 0) + '<ellipse cx="90" cy="170" rx="60" ry="13" fill="#8fa36a" stroke="#2a2016" stroke-width=".8"/>' + G("translate(18.8 170) scale(.222)", b.svg); };
SCENE.outro = function (svg, u, t) { window.__t = t; A.at(t); CLIPN = 7000; var up = A.kid("front", null, 0, 170, 604, 1.42, { arms: [{ elRel: [-30, -44], rel: [-34, -98], hand: "none" }, { elRel: [30, -44], rel: [34, -98], hand: "none" }], legs: { k: [[-1, 98], [1, 98]], a: [[-2, 170], [2, 170]], tip: [.9, .9] } }), dn = A.kid("front", null, 0, 476, 604, 1.42, { arms: [{ elRel: [-22, 62], rel: [-28, 112 + 2 * Math.sin(t * 3)], hand: "open" }, { elRel: [22, 62], rel: [28, 112 - 2 * Math.sin(t * 3)], hand: "open" }], legs: { k: [[-6, 98], [6, 98]], a: [[-10, 170], [10, 170]] }, face: { mouth: "smile" } }), w = up.joints.wr;
  function hand(i) { var sd = i ? 1 : -1; return GROWNUP.gripFront(w[i][0], w[i][1] - 3, 1.5, sd, { rot: 58 }); }
  var r = A.sideIn(t, 1, {}), g = [0, 1].map(function (i) { return GROWNUP.gripSide(r.joints.wr[i][0], r.joints.wr[i][1], 2.34, i ? 14 : 8, {}); });
  return R(0, 0, 600, 280, "#efe4cb", 0) + R(0, 258, 600, 22, "#cbb891", 0) +
    G("translate(438 -14) scale(.41)", FS.scaleTop(170, 640, 1.12, .12) + up.svg + hand(0) + hand(1)) + G("translate(178 -14) scale(.41)", FS.scaleTop(476, 640, 1.12, .8 + .01 * Math.sin(t * 4)) + dn.svg) +
    G("translate(180 -4) scale(.36)", g[1] + A.see(r, 1) + g[0]) + G("translate(76 262) scale(.42)", FS.sofa(300, { n: 2 })) +
    callout("1", 560, 60, ease(u / .3)) + callout("2", 418, 60, ease(u / .3 - .5)) + callout("3", 206, 60, ease(u / .3 - 1)) + callout("4", 76, 128, ease(u / .3 - 1.5)); };
