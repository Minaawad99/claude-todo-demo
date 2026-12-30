// «ليه الجرّاحين بيلبسوا أخضر؟» — shots. Drawings: base.js, draw.js (GS.*, traced from real photos, ../refs/SOURCES.md), approved on
// ../review-drawings.jpg; the acted scenes: acts.js (SC.*, movements measured from real people), approved in the motion test.
// Lines 3–7 are the ghost test, full screen, exactly as the user approved it on a phone: red on black, then plain white.
// The ghost the viewer sees on the white is never drawn.
var Z = GS, W = [320, 393, 1];
(function () {   // gradients once, first in the page (a url(#id) takes the first element with that id)
  var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("width", 0); s.setAttribute("height", 0); s.style.position = "absolute"; s.innerHTML = Z.DEFS; document.body.insertBefore(s, document.body.firstChild);
})();
var autoShade0 = autoShade; autoShade = function (root) { var c = root && root.querySelector("g[data-shade]"); if (c) autoShade0(c); };   // the drawings carry their own shading

// time inside the script: CS(line, chunk) = when a caption chunk starts; KK(line, chunk, delay, length) = 0→1 from there
function CS(l, c) { return startOf(c == null ? l : [l, c]); }
function KK(l, c, dl, len) { return ease((window.__t - CS(l, c) - (dl || 0)) / (len || .4)); }
function T_(l, c) { return Math.max(0, window.__t - CS(l, c)); }
function flies(a, ks) { return function () { var c = a; ks.forEach(function (q) { var k = KK(q[0], q[1], q[2], q[3]), b = q[4]; if (k > 0) c = [lerp(c[0], b[0], k), lerp(c[1], b[1], k), c[2] * Math.pow(b[2] / c[2], k)]; }); return c; }; }
function sc(start, cam, fn, tr) { shot(start, cam, function (u, d, t) { return '<g data-flat="1">' + paper() + fn(u, t, d) + "</g>"; }, { tr: tr || "fade" }); }
function op(k, s) { k = clamp(k); return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function box(x, y, sz, txt, col, w) { return '<rect x="' + f(x - w / 2) + '" y="' + f(y - sz) + '" width="' + f(w) + '" height="' + f(sz * 1.82) + '" rx="8" fill="' + (col || C2.INK) + '" stroke="#2a2016" stroke-width="1.4"/><text x="' + f(x) + '" y="' + f(y + sz * .3) + '" text-anchor="middle" style="font:800 ' + sz + "px 'Noto Sans Arabic';fill:#fbf8f1\">" + txt + "</text>"; }
function chip(x, y, txt, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 25; return G("translate(" + f(x) + " " + f(y) + ") scale(" + f(k * 100) / 100 + ")", box(0, 0, sz, txt, col, txt.length * sz * .6 + 32)); }
function lab(px, py, lx, ly, txt, col, k, sz) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .62 + 30, ax = Math.abs(px - lx) < w / 2 - 14 ? px : lx < px ? lx + w / 2 - 12 : lx - w / 2 + 12, a = clamp(k * 1.6), b = clamp((k - .5) / .4), d = "M" + f(px) + " " + f(py) + " L" + f(lerp(px, ax, a)) + " " + f(lerp(py, ly, a));
  return '<path d="' + d + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="' + d + '" stroke="#2a2016" stroke-width="1.8"/><circle cx="' + px + '" cy="' + py + '" r="5" fill="#2a2016" stroke="#fff" stroke-width="1.6"/>' + op(b, box(lx, ly, sz, txt, col, w)); }
function xmark(x, y, s, k) { k = pop(k); if (k <= 0) return ""; return G("translate(" + f(x) + " " + f(y) + ") scale(" + (s * k).toFixed(3) + ")", '<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#c3203a" stroke-width="10" stroke-linecap="round"/>'); }
function s4(k) { return f(k * 100) / 100; }

// ── 9–13 · where did the ghost come from? the eye, the three kinds of cone, the tired red one, white minus red ──
sc(9, flies([320, 410, 1], [[9, 0, .15, 1.1, [320, 400, 1.5]]]), function (u) { return SC.eye(u + .15); });
sc(10, flies([330, 393, 1], [[10, 0, .55, 1.3, [440, 340, 1.75]]]), function (u) { return Z.eyeCut(320, 330, 1.72, { light: 1 }) + lab(452, 318, 520, 190, "الشبكية", "#9a6a1a", (u - .35) / .5, 21); }, "in");
sc([10, 1], still(320, 393, 1), function (u, t) { var kr = KK(10, 1, -.1, .35), kg = KK(10, 2, -.1, .35), kb = KK(10, 3, -.1, .35), T = ease((t - CS(11, 0) - .3) / 1.5), q = function (k, x, c) { return '<g opacity="' + (.16 + .84 * k).toFixed(3) + '">' + Z.cone(x, 130, 1.12, c, c === "red" ? { tired: T } : {}) + "</g>"; }, e = KK(11, 0, 0, .4), w = KK(11, 1, -.05, .35);
  return q(kr, 130, "red") + q(kg, 320, "green") + q(kb, 510, "blue") + (e < .5 ? chip(130, 78, "الأحمر", C2.RED, T_(10, 1) / .35) : chip(130, 78, "تعبانة", "#8a8378", T_(11, 0) / .4)) + chip(320, 78, "الأخضر", "#2f7a38", T_(10, 2) / .35) + chip(510, 78, "الأزرق", "#2f559c", T_(10, 3) / .35) + (t >= CS(11, 1) ? chip(130, 742, "إشارة ضعيفة", "#8a8378", T_(11, 1) / .35, 22) + chip(415, 742, "إشارة قوية", C2.GREEN, T_(11, 1) / .35 - .5, 22) : ""); }, "in");
sc(12, flies([170, 300, 1.55], [[12, 1, .35, 1.5, [440, 330, 1.4]]]), function (u, t) { var q = KK(12, 2, -.15, .5); return '<g opacity="' + (1 - .72 * q).toFixed(3) + '">' + Z.speaker(150, 270, .92, { loud: q < .5 ? 1 : 0 }) + (q < 1 ? op(1 - q, Z.waves(236, 290, 1, 1, 4)) : "") + "</g>" + circ("p12", 470, 300, 150, Z.ear(470, 300, 1.12)) + chip(470, 498, "كل حاجة بقت واطية", C2.BROWN, q > 0 ? T_(12, 2) / .35 + .1 : 0, 23); });
sc(13, flies([320, 393, 1], [[13, 2, .1, 1.2, [320, 420, 1.16]]]), function (u, t) { var k = KK(13, 1, -.05, .6), m = KK(13, 2, -.1, .4), c = function (x, y, col, o) { return '<circle cx="' + x + '" cy="' + y + '" r="150" fill="' + col + '" opacity="' + o.toFixed(3) + '" style="mix-blend-mode:screen"/>'; }, b = 1 + .012 * Math.sin(t * 2.4);
  return '<rect x="34" y="34" width="572" height="650" rx="16" fill="#14161a" stroke="#2a2016" stroke-width="3"/><g style="isolation:isolate" transform="translate(320 360) scale(' + b.toFixed(4) + ') translate(-320 -360)">' + c(320, 270, "#ff2828", 1 - k) + c(236, 416, "#28eb3c", 1) + c(404, 416, "#284dff", 1) + "</g>" + op(k, '<circle cx="320" cy="270" r="148" fill="none" stroke="#ff6a60" stroke-width="3.4" stroke-dasharray="10 9"/>') +
    (m < 1 ? op(1 - m, k < .5 ? chip(320, 632, "التلاتة مع بعض = أبيض", C2.INK, (u - .25) / .35) : chip(320, 632, "الأحمر ناقص", C2.RED, T_(13, 1) / .35)) : "") + chip(320, 632, "أخضر مزرق", C2.TEAL, m > 0 ? T_(13, 2) / .35 + .1 : 0, 30); });

// ── 14–18 · in the operating room ──
sc(14, flies(W, [[14, 0, .1, 1.3, [310, 320, 1.35]]]), function (u) { return SC.hook1(u + .6); });
sc(15, flies([330, 610, 1.6], [[15, 1, -.75, 1.1, [320, 353, 1.12]]]), function (u, t) { return SC.operate(u * 1.05) + lab(320, 92, 500, 230, "كشاف قوي", C2.INK, KK(15, 1, .05, .4)); });
sc(16, flies(W, [[16, 2, -.2, 1.3, [320, 440, 1.18]], [17, 0, -.2, 1.0, W], [17, 1, -.1, 1.6, [320, 520, 1.6]]]), function (u, t) { return SC.team(u, CS(17, 0) - CS(16) + .35, { bare: 1, g0: CS(16, 1) - CS(16) - .2, gk: KK(16, 1, -.15, .5) }); });
hud([16, 1], [17, 0], function (u) { return '<g data-flat="1">' + chip(320, 62, "على الأبيض: باينة", C2.RED, u / .35) + "</g>"; });
hud([17, 1], 18, function (u) { return '<g data-flat="1">' + chip(320, 62, "على الأخضر: بتستخبّى", C2.GREEN, u / .35) + "</g>"; });
sc(18, still(320, 393, 1), function (u, t) { var T = 1 - KK(18, 1, -.1, .9); return '<rect x="-20" y="-20" width="680" height="830" fill="#3f9a86" opacity="' + (.42 * ease(u / .5)).toFixed(3) + '"/>' + SC.cones(0, { T: T, bare: 1 }) + (T > .5 ? chip(130, 78, "تعبانة", "#8a8378") : chip(130, 78, "ارتاحت", C2.RED, T_(18, 1) / .35 - .4)); });
sc([18, 2], still(320, 393, 1), function (u, t) { var k = ease((u - .25) / .9), mix = function (a, b) { return "#" + [1, 3, 5].map(function (i) { return ("0" + Math.round(lerp(parseInt(a.substr(i, 2), 16), parseInt(b.substr(i, 2), 16), k)).toString(16)).slice(-2); }).join(""); };
  return circ("p18", 320, 330, 268, Z.field(320, 330, 2.3, { bare: 1, shades: lerp(.1, 1, k) }), mix("#a32a28", "#d99a62")) + Z.shades(166, 640, 314, 34, ["#5e0f12", "#8f1d1f", "#b5332f", "#d8483f", "#f07a68"].map(function (c) { return mix("#a32a28", c); })) + (k < .5 ? chip(320, 716, "عين تعبانة", "#8a8378") : chip(320, 716, "عين مرتاحة", C2.GREEN, (u - .7) / .35)); });

// ── 19–22 · who noticed first, the white room, Sherman's green, steam not colour ──
sc(19, flies(W, [[19, 0, .1, 1.2, [320, 330, 1.25]]]), function (u) { var b = SC.br(u); return Z.oldRoom({ tx: 520, ty: 700 }) + '<g style="filter:brightness(0)" opacity=".86">' + man(300, 330, 2.2, { outfit: WHT, arms: CLASP, breath: b, face: { mask: "gauze" } }).svg + "</g>" + G("translate(300 600) scale(" + s4(pop((u - .15) / .4)) + ")", word(0, 40, "؟", 170, "#fbf8f1")); });
sc(20, flies(W, [[20, 2, -.1, 1.2, [250, 360, 1.3]]]), function (u, t) { return SC.glare(Math.max(0, t - CS(20, 2) + .25), { b: u, bare: 1 }); });
hud([20, 2], 21, function (u) { return '<g data-flat="1">' + chip(490, 62, "النور بيزغلل", C2.RED, (u - .15) / .35) + "</g>"; });
sc(21, still(320, 393, 1), function (u, t) { var sp = CS(21, 2) + .75, kp = pop((t - sp) / .4), ky = pop(T_(21, 3) / .4 + (t < CS(21, 3) ? -1 : 0));
  return SC.paint(u * .78, { bare: 1 }) + chip(150, 62, "هاري شيرمان", C2.BLUE, t < CS(21, 1) ? 0 : T_(21, 1) / .35) + (kp > 0 ? G("translate(530 640) scale(" + s4(kp) + ") translate(-530 -640)", circ("p21", 530, 640, 86, Z.leaf(530, 642, .34, 14 + 3 * Math.sin(t * 1.4)), "#f7f3e8") + box(530, 752, 23, "لون السبانخ", "#3f7a2f", 196)) : "") +
    (ky > 0 ? G("translate(132 214) rotate(-5) scale(" + s4(ky) + ")", journal()) : ""); });
// the printed page he wrote about it: columns of text, the year on top (no made-up title)
function journal() { var g = '<path d="M-88 -112 H84 L90 116 H-84Z" fill="#2a2016" opacity=".28" transform="translate(7 9)"/><path d="M-88 -112 H84 L90 116 H-84Z" fill="#f4ecd8" stroke="#2a2016" stroke-width="2.4"/><path d="M-88 -112 H84 L90 116 H-84Z" fill="url(#volSoft)"/>' + N("1914", 0, -56, 46, "#c3203a") + '<path d="M-68 -38 H66" stroke="#2a2016" stroke-width="2"/>', i, c; for (c = 0; c < 2; c++) for (i = 0; i < 12; i++) g += '<path d="M' + (-68 + c * 72) + " " + (-22 + i * 11) + " h" + (i % 5 === 4 ? 34 : 60) + '" stroke="#6f6556" stroke-width="2.6"/>'; return g; }
sc(22, flies([320, 408, 1.05], [[22, 1, 0, 1.3, [320, 440, 1.3]]]), function (u, t) { var b = SC.br(u); return Z.theatre({ mist: .35 }) + man(320, 250, 2.2, { arms: CLASP, breath: b, face: { mask: "surgical", eyes: SC.blink(u, .3) } }).svg + (t > CS(22, 2) ? G("", chip(320, 452, "معقّمة؟", C2.INK, T_(22, 2) / .35, 40)) : "") + (t > CS(22, 3) ? xmark(320, 456, 3, T_(22, 3) / .32) : ""); });
sc([22, 4], flies(W, [[22, 4, .2, 1.3, [320, 380, 1.12]]]), function (u, t) { return SC.steam(u, { bare: 1 }) + chip(320, 660, "بخار سخن تحت ضغط", C2.GREEN, (u - .2) / .35); });

// ── 23–25 · the link in the bio (episode 1 of the after-60-seconds test), back to the room, the short of it ──
sc(23, flies([320, 380, 1.12], [[23, 0, 0, .5, W]]), function (u, t) { return LINKHOOK.frame(SC.steam(u + 2, { bare: 1 }), u, { phase: "in" }); });
sc(24, still(320, 393, 1), function (u) { return LINKHOOK.frame(SC.team(u, -2, { bare: 1, gk: 0 }), u, { phase: "out" }); });
sc(25, flies([320, 200, 1.75], [[25, 2, -.25, 1.1, W]]), function (u, t) { var a = pop((u + .05) / .4), b = pop((t - CS(25, 2) + .1) / .4), c = pop((t - CS(25, 3) + .1) / .4), P1 = function (k, x, y, s) { return k <= 0 ? "" : G("translate(" + x + " " + y + ") scale(" + s4(k) + ") translate(" + -x + " " + -y + ")", s); }, gx = 5 * Math.sin(t * 1.3), gy = 4 * Math.cos(t * 1.1), br = SC.br(t);
  return P1(a, 320, 180, circ("p25a", 320, 180, 132, Z.field(320, 180, 1.16, { bare: 1 }), "#d99a62")) + P1(b, 165, 542, circ("p25b", 165, 542, 142, '<rect x="20" y="392" width="300" height="300" fill="#dfe9e4"/>' + man(165, 462, 1.3, { outfit: WHT, arms: CLASP, breath: br, face: { mask: "surgical", eyes: SC.blink(t, 0) } }).svg + Z.ghost(165 + gx, 622 + gy, .13, { col: "#54cdbb", after: 1 }), "#dfe9e4")) + P1(c, 475, 542, circ("p25c", 475, 542, 142, man(475, 462, 1.3, { arms: CLASP, breath: br, face: { mask: "surgical", eyes: SC.blink(t, 1) } }).svg, "#dfe9e4")) +
    chip(320, 338, "الأحمر بيتعب عينك", C2.RED, t < CS(25, 1) ? 0 : T_(25, 1) / .35, 22) + (b > 0 ? chip(165, 722, "شبح على الأبيض", C2.TEAL, (t - CS(25, 2)) / .35, 21) + draw("M240 366 Q212 374 200 396", KK(25, 2, 0, .4), C2.INK, 3.4) : "") + (c > 0 ? chip(475, 722, "الأخضر بيخبّيه", C2.GREEN, (t - CS(25, 3)) / .35, 21) + draw("M400 366 Q428 374 440 396", KK(25, 3, 0, .4), C2.INK, 3.4) : ""); });

// ── 26 · before white: the dark coat with the old blood on it ──
sc(26, flies([320, 280, 1.45], [[26, 1, -.1, 1.5, W], [26, 3, -.35, 1.1, [320, 528, 1.55]], [26, 5, -.5, 1.2, [320, 346, 1.15]]]), function (u, t) { return SC.frock(u, { up: KK(26, 5, -.2, .6) }); });

// ── the hook card, the bumper, the summary picture ──
SCENE.intro = function (svg, t, li) { window.__t = t; if (t > 5.95) return ""; var c1 = CS(1) - .1, n = clamp((t - c1) / .3), z = lerp(1, 1.12, ease((t - .5) / 1.6)), z2 = lerp(1, 1.12, ease((t - 4.2) / 1.2));
  function v(z, s) { return G("translate(304 330) scale(" + (.96 * z).toFixed(4) + ") translate(-320 -345)", s); }
  return '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">' + (n < 1 ? v(z, SC.hook1(t + .3)) : "") + op(n, v(z2, SC.hook2(Math.max(0, t - c1)))) + "</g>"; };
SCENE.bumper = function (u, t) { window.__t = t; return '<rect x="10" y="30" width="160" height="160" fill="#dfe9e4"/>' + G("translate(90 128) scale(.245) translate(-320 -430)", man(320, 330, 2.3, { breath: SC.br(t), arms: CLASP, face: { mask: "surgical", eyes: 1.1, look: [Math.sin(u * 3) * .8, -.2] } }).svg) + Z.ghost(90 + 44 * Math.sin(u * 3), 74 + 4 * Math.cos(u * 4), .06, { after: 1 }); };
SCENE.outro = function (svg, u, t) { window.__t = t; var gx = 4 * Math.sin(t * 1.3), e = function (id, x, s, bg) { return circ(id, x, 134, 86, s, bg); }, b = SC.br(t);
  return e("o1", 104, Z.field(104, 134, .78, { bare: 1 }), "#d99a62") + e("o2", 300, man(300, 86, .82, { outfit: WHT, arms: CLASP, breath: b, face: { mask: "surgical", eyes: SC.blink(t, 0) } }).svg + Z.ghost(300 + gx, 180, .08, { col: "#54cdbb", after: 1 }), "#dfe9e4") + e("o3", 496, man(496, 86, .82, { arms: CLASP, breath: b, face: { mask: "surgical", eyes: SC.blink(t, 1) } }).svg, "#dfe9e4") + arrow(194, 134, 210, 134, INK, 4) + arrow(390, 134, 406, 134, INK, 4) + callout("1", 104, 244, ease(u / .3), 18) + callout("2", 300, 244, ease(u / .3 - .5), 18) + callout("3", 466, 244, ease(u / .3 - 1), 18) + callout("4", 526, 244, ease(u / .3 - 1.5), 18); };

// ── the ghost test (lines 3–7): a layer over the whole page, its own captions above the ghost, the watermark in cream on the black ──
(function () {
  var box = document.querySelector(".canvas"), d = document.createElement("div"), st = document.createElement("style"), T0 = 5.46, RED = 5.70, OFF = CS(5, 4) + .33, END = LN[8].start, cur = "", capI = "";
  st.textContent = "#outro .art,#outro .art svg{background:none;overflow:visible}#test{position:absolute;inset:0;z-index:50;visibility:hidden}#test svg{position:absolute;inset:0;width:360px;height:640px;display:block}#testCap{position:absolute;left:34px;right:34px;top:92px;text-align:center;font:700 16px/1.6 'Noto Sans Arabic',sans-serif}#testCap .en{font-size:11px;margin-top:3px}#test.k #testCap{color:#d8d2c4}#test.k .en{color:#9db6c8}#test.k .k-o,#test.k .en b{color:#ff8a5c}#test.k .k-b{color:#fff}#test.w #testCap{color:#2a2016}";
  document.head.appendChild(st); d.id = "test"; d.innerHTML = '<svg viewBox="0 0 1080 1920"></svg><div id="testCap"></div>'; box.appendChild(d); var svg = d.firstChild, cap = d.lastChild;
  var BODY = "M540 560C690 560 760 720 772 920C782 1080 784 1230 792 1330C760 1362 728 1330 700 1340C668 1352 650 1378 612 1364C580 1352 566 1330 536 1340C500 1352 480 1382 440 1366C408 1352 392 1326 356 1340C330 1350 306 1352 288 1330C296 1230 298 1080 308 920C320 720 390 560 540 560Z";
  function pic(k) { return '<rect width="1080" height="1920" fill="#000"/>' + (k < 0 ? "" : '<path d="' + BODY + '" fill="#ee0000"/><ellipse cx="468" cy="760" rx="34" ry="48" fill="#000"/><ellipse cx="612" cy="760" rx="34" ry="48" fill="#000"/><circle cx="540" cy="880" r="11" fill="#fff"/>' + ["٣", "٢", "١"].map(function (n, i) { return '<text x="' + (640 - i * 100) + '" y="1500" text-anchor="middle" style="font:700 64px \'Noto Sans Arabic\';fill:' + (i < k ? "#fff" : "#444") + '">' + n + "</text>"; }).join("")); }
  function layer(t) {
    var on = t >= T0 && t < END + .4, white = t >= OFF, wm = window.WATERMARK && WATERMARK.el; d.style.visibility = on ? "visible" : "hidden"; if (wm) wm.style.color = on && !white && t > 5.6 ? "#f6f0e0" : "#2a2016"; if (!on) return;
    d.style.opacity = t < RED ? clamp((t - T0) / .2).toFixed(3) : t > END ? (1 - clamp((t - END) / .4)).toFixed(3) : 1; d.className = white ? "w" : "k";
    var k = t < RED ? -1 : [CS(5, 2), CS(5, 3), CS(5, 4)].filter(function (x) { return t >= x; }).length, key = white ? "w" : "k" + k; if (key !== cur) { svg.innerHTML = white ? '<rect width="1080" height="1920" fill="#fff"/><circle cx="540" cy="880" r="11" fill="#000"/>' : pic(k); cur = key; }
    var li = 3, ci = 0; while (li < 7 && LN[li + 1].start <= t) li++; while (ci < CHUNKS[li].length - 1 && CS(li, ci + 1) <= t) ci++; key = li + "," + ci; if (key !== capI) { cap.innerHTML = DATA.caps[li][ci].h; capI = key; } cap.style.opacity = t < LN[3].start ? 0 : ease((t - CS(li, ci)) / .15).toFixed(3); }
  window.addEventListener("load", function () { var r = window.renderAt; window.renderAt = function (t) { var v = r(t); layer(t); return v; }; });
})();
