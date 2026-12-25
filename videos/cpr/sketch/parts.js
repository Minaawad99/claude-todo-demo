/* made from panels.js by episode_parts.py: do not edit */
var DR = {}; (function () { var N = 0, ONLY = [1], OUT = "";
function panel(cap, inner) { OUT = inner; }
function o_(s) { var k = DR.lb == null ? 1 : DR.lb; return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
function lab0(px, py, lx, ly, txt, col) { var w = txt.length * 13 + 26, ax = lx < px ? lx + w / 2 : lx - w / 2;
  return '<path d="M' + px + ' ' + py + ' L' + ax + ' ' + ly + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="M' + px + ' ' + py + ' L' + ax + ' ' + ly + '" stroke="#2a2016" stroke-width="1.6"/><circle cx="' + px + '" cy="' + py + '" r="4.5" fill="#2a2016" stroke="#fff" stroke-width="1.5"/>' +
  '<rect x="' + (lx - w / 2) + '" y="' + (ly - 19) + '" width="' + w + '" height="36" rx="7" fill="' + (col || "#2a2016") + '"/><text x="' + lx + '" y="' + (ly + 7) + '" text-anchor="middle" style="font:800 20px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text>'; }
function lab() { return o_(lab0.apply(0, arguments)); }
function iconBox(x, y, w, h, inner) { var id = "ib" + (N * 10 + x); return '<g transform="translate(' + x + ' ' + y + ')"><clipPath id="' + id + '"><rect width="' + w + '" height="' + h + '"/></clipPath><rect width="' + w + '" height="' + h + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><rect width="' + w + '" height="' + h + '" fill="none" stroke="#2a2016" stroke-width="2.4"/></g>'; }
function chip0(x, y, txt, col) { var w = txt.length * 14 + 30; return '<rect x="' + (x - w / 2) + '" y="' + (y - 22) + '" width="' + w + '" height="40" rx="8" fill="' + (col || "#2a2016") + '"/><text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" style="font:800 22px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text>'; }
function chip() { return o_(chip0.apply(0, arguments)); }
/* one drawing per key line of the script, for the review sheet (and the motion test: window.__t is the clock) */
var G = CP.G, L = CP.L, T0 = window.__t, X = window.DRX = window.DRX || {}, INKK = "#2a2016", BLUE = "#2f6db0", RED = "#b3261e", GRN = "#2e7d4f", OR = "#c96a1f";
// a window on the lying body: x,y = its top-left corner in body units, w = how many units fill the 640 px
function view(x, y, w, inner) { var k = 640 / w; return G("scale(" + k.toFixed(4) + ") translate(" + -x + " " + -y + ")", inner); }
function topY(c) { return CP.W2([948, -88], c)[1]; }
CP.W2 = function (p, c) { var q = CP.Q.c; CP.Q.c = c; var r = CP.W(p); CP.Q.c = q; return r; };
function press(t) { return CP.press(t); }
// the hands on the chest, behind the cut: they go down with the breastbone
function handsOn(c, o) { return G("translate(" + (948 - 75 * 2.15) + " " + (topY(c) - 99 * 2.15) + ") scale(2.15)", CP.hands(Object.assign({ shadow: false }, o || {}))); }
function bodyAt(t, o) { var p = press(t), c = o && o.c != null ? o.c : p.c; return CP.body(Object.assign({ t: t, c: c, ox: .8, face: .7, brain: .75, flow: p.flow, back: p.back, blood: 1, veins: 1, cloth: "#4f7f8f", heart: { sq: c, drops: 1, open: c > .15 && !p.up ? 1 : c * .4, vf: .12 } }, o || {})); }
function arrow(x0, y0, x1, y1, col, w) { var a = Math.atan2(y1 - y0, x1 - x0), h = w * 2.2, bx = x1 - Math.cos(a) * h, by = y1 - Math.sin(a) * h, d = "M" + x0 + " " + y0 + " L" + bx.toFixed(1) + " " + by.toFixed(1), hd = "M" + x1 + " " + y1 + " L" + (bx - Math.sin(a) * h * .8).toFixed(1) + " " + (by + Math.cos(a) * h * .8).toFixed(1) + " L" + (bx + Math.sin(a) * h * .8).toFixed(1) + " " + (by - Math.cos(a) * h * .8).toFixed(1) + "Z"; return '<path d="' + d + '" stroke="' + INKK + '" stroke-width="' + (w + 4) + '" stroke-linecap="round"/><path d="' + hd + '" fill="' + INKK + '" stroke="' + INKK + '" stroke-width="5" stroke-linejoin="round"/><path d="' + d + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/><path d="' + hd + '" fill="' + col + '"/>'; }
function big(x, y, txt, sz, col) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font:800 ' + sz + 'px \'Noto Sans Arabic\';fill:' + col + ';stroke:#f6efdf;stroke-width:8;paint-order:stroke;stroke-linejoin:round">' + txt + '</text>'; }
var dark = '<rect width="640" height="786" fill="url(#dk)"/><radialGradient id="dk" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#7a5a44"/><stop offset="1" stop-color="#2b1c14"/></radialGradient>';

DR[1] = function (T0) { OUT = ""; N = 1;
panel("لو حد وقع قدامك فجأة، ومش بيرد…", CP.scene({ t: T0 }));

return OUT; };
DR[2] = function (T0) { OUT = ""; N = 2;
(function () { var p = press(T0); panel("إيديك يقدروا يشتغلوا مكان قلبه", dark + view(660, -400, 600, handsOn(p.c, { sleeve: "#c98a3a" }) + bodyAt(T0, { shadow: false }))); })();

return OUT; };
DR[3] = function (T0) { OUT = ""; N = 3;
panel("القلب محشور بين عضمة الصدر والعمود الفقري", view(700, -240, 520, bodyAt(.03, { c: 0, cloth: null })) + lab(290, 236, 150, 90, "عضمة الصدر", OR) + lab(395, 380, 510, 110, "القلب", RED) + lab(330, 650, 200, 740, "العمود الفقري", BLUE));

return OUT; };
DR[4] = function (T0) { OUT = ""; N = 4;
panel("لما تضغط، بيتعصر بينهم، والدم يطلع", view(690, -330, 540, handsOn(1) + bodyAt(.26, { c: 1 })) + arrow(560, 60, 560, 170, RED, 15) + lab(76, 545, 135, 700, "الدم طالع للمخ", RED));

return OUT; };
DR[5] = function (T0) { OUT = ""; N = 5;
panel("ولما ترفع إيدك، القلب يتملي من تاني", view(690, -330, 540, handsOn(0) + bodyAt(.55, { c: 0 })) + arrow(560, 170, 560, 60, GRN, 15) + lab(598, 566, 470, 720, "دم راجع للقلب", BLUE));

return OUT; };
DR[6] = function (T0) { OUT = ""; N = 6;
(function () { var p = press(T0); panel("من إيديك… لمخه", view(20, -420, 1260, handsOn(p.c) + bodyAt(T0)) + iconBox(60, 420, 520, 340, G("scale(.98) translate(-20 60)", CP.body({ t: T0, shadow: false, c: p.c, ox: .8, blood: 1, flow: p.flow, brain: .4 + .6 * CP.cl(T0 / 2.5), art: .25 + .75 * CP.cl(T0 / 2.5), face: .8 }))) + lab(471, 172, 200, 60, "الضغطة هنا", OR) + chip(470, 730, "أكسجين للمخ", RED)); })();

return OUT; };
DR[7] = function (T0) { OUT = ""; N = 7;
panel("شرارة كهربا بتعدّي عليه بالترتيب", (function () { var k = (T0 * 1.2) % 1; return view(752, -78, 330, CP.heartWhole({ t: T0, ox: 1, flow: Math.floor(T0 * 1.2) + CP.ease((k - .55) / .3), beat: Math.max(0, Math.sin((k - .55) * 7)) * (k > .55 ? 1 : 0), open: k > .6 ? 1 : .1, drops: .8 }) + CP.wires(k)) + CP.monitor(40, 590, 560, 170, function () { return "n"; }, T0 + 1) + lab(251, 128, 250, 36, "الشرارة بتبدأ هنا", OR); })());

return OUT; };
DR[8] = function (T0) { OUT = ""; N = 8;
panel("الكهربا اتلخبطت: القلب بيترعش ومش بيضخ", view(752, -78, 330, CP.heartWhole({ t: T0, ox: .55, vf: 1, open: .3, drops: .8, flow: 0 }) + CP.storm(T0, 1)) + CP.monitor(40, 590, 560, 170, function () { return "vf"; }, T0 + 1, { col: "#ff6a5a" }));

return OUT; };
DR[9] = function (T0) { OUT = ""; N = 9;
panel("بعد حوالي أربع دقايق، المخ يبدأ يتأذي", view(36, -130, 640, CP.body({ t: T0, shadow: false, ox: .25, brain: X.br == null ? .06 : X.br, art: 0, art1: .1, face: .15, heart: { open: .2 } })) + (function () { var x = 520, y = 640, mn = X.mn == null ? 1.676 : X.mn, s = CP.el(x + 5, y + 8, 96, 96, 0, "#000", ' opacity=".3" filter="url(#cpB3)"') + CP.box(x - 12, y - 118, 24, 26, 5, "#8f999f", { f: "Sm" }) + '<circle cx="' + x + '" cy="' + (y - 132) + '" r="17" fill="none" stroke="#2a2016" stroke-width="10"/><circle cx="' + x + '" cy="' + (y - 132) + '" r="17" fill="none" stroke="#c3cacd" stroke-width="6"/>' + [-42, 42].map(function (a) { return CP.G("translate(" + x + " " + y + ") rotate(" + a + ")", CP.box(-7, -112, 14, 20, 3, "#a9b2b6", { f: "Sm" }) + CP.box(-11, -124, 22, 15, 4, "#d3d9db", { f: "Sm" })); }).join("") + CP.sh("M" + (x - 94) + " " + y + " a94 94 0 1 0 188 0 a94 94 0 1 0 -188 0Z", "#aeb6ba") + '<circle cx="' + x + '" cy="' + y + '" r="78" fill="#fbf6ea" stroke="#2a2016" stroke-width="2.4"/><path d="M' + x + " " + y + " V" + (y - 74) + " A74 74 0 0 1 " + (x + 74 * Math.sin(mn)).toFixed(1) + " " + (y - 74 * Math.cos(mn)).toFixed(1) + 'Z" fill="' + RED + '" opacity=".55"/>', i; for (i = 0; i < 60; i++) { var a = i * .10472, r = i % 4 ? 72 : 64; s += '<path d="M' + (x + 76 * Math.sin(a)).toFixed(1) + " " + (y - 76 * Math.cos(a)).toFixed(1) + " L" + (x + r * Math.sin(a)).toFixed(1) + " " + (y - r * Math.cos(a)).toFixed(1) + '" stroke="#2a2016" stroke-width="' + (i % 4 ? 1.2 : 2.6) + '"/>'; } return s + L([[x, y], [x + 60 * Math.sin(mn), y - 60 * Math.cos(mn)]], INKK, 5) + CP.el(x, y, 6, 6, 0, RED) + chip(x, y + 126, "4 دقايق", RED); })());

return OUT; };
DR[10] = function (T0) { OUT = ""; N = 10;
(function () { var p = press(T0 * .5), q = p.c, i, s = ""; s += '<path d="M0 520 Q160 510 320 520 T640 520 V786 H0Z" fill="#5aa6d8" opacity=".55"/><path d="M0 520 Q160 510 320 520 T640 520" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>';
  s += G("translate(10 " + (300 - 20 * q) + ") scale(.98)", CP.spongeHand(q, "back") + CP.sponge(q, 1 - q * .85, T0) + CP.spongeHand(q)); for (i = 0; i < 46; i++) { var u = (CP.rnd(i) + T0 * 1.3) % 1, x = 130 + 250 * CP.rnd(i + 40) + (CP.rnd(i + 60) - .5) * 60 * u, y = 560 + 170 * u; s += CP.el(x, y, 5 + 4 * CP.rnd(i), 7 + 5 * CP.rnd(i), 0, "#3f8fd0", ' stroke="#1d4f7c" stroke-width="1.4" opacity="' + (q * (1 - u * .5)).toFixed(2) + '"') + CP.el(x - 2, y - 3, 1.8, 2.4, 0, "#fff", ' opacity="' + q.toFixed(2) + '"'); }
  s += iconBox(24, 40, 270, 200, G("scale(1.0) translate(-800 45)", "") + G("translate(-10 -4) scale(1)", G("translate(-560 34) scale(.82)", CP.heartWhole({ t: T0, sq: q, beat: q * .6, open: q > .2 ? 1 : 0, drops: 1, flow: p.flow })))) + chip(160, 270, "قلبه", RED); panel("زي سفنجة: تعصرها تفضى، تسيبها تتملي", s); })();

return OUT; };
DR[11] = function (T0) { OUT = ""; N = 11;
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(CP.scene({ t: .27 }), 2.2, { phase: "in" }));

return OUT; };
DR[12] = function (T0) { OUT = ""; N = 12;
panel("اطلب الإسعاف على 123، وافتح السبيكر", (function () { var s = G("scale(1.9) translate(-300 -372)", CP.room()), i, k = Math.floor(T0) % 60, tap = Math.max(0, Math.sin(T0 * 4 - .4));
  var ph = '<rect x="-150" y="-272" width="312" height="566" rx="46" fill="#000" opacity=".5" filter="url(#cpSh)"/>' + CP.box(-154, -284, 308, 566, 44, "#2b3036", { sw: 3 }) + CP.box(-156, -150, 5, 60, 2, "#4a5157", { sw: 1.4, flat: true }) + CP.box(152, -120, 5, 84, 2, "#4a5157", { sw: 1.4, flat: true }) + '<rect x="-142" y="-272" width="284" height="542" rx="34" fill="#0f5f43"/><rect x="-142" y="-272" width="284" height="542" rx="34" fill="url(#cpV)"/><rect x="-142" y="-272" width="284" height="542" rx="34" fill="none" stroke="#0a0d10" stroke-width="5"/><rect x="-38" y="-258" width="76" height="20" rx="10" fill="#0a0d10"/>' +
    '<text y="-150" text-anchor="middle" style="font:800 78px \'Noto Sans Arabic\',sans-serif;fill:#fff">123</text><text y="-104" text-anchor="middle" style="font:800 30px \'Noto Sans Arabic\';fill:#d9f7e6">الإسعاف</text><text y="-66" text-anchor="middle" style="font:700 24px monospace;fill:#d9f7e6">00:' + ("0" + (k + 3)).slice(-2) + '</text>' +
    [[-86, "M-9 -13 a9 9 0 0 1 18 0 V0 a9 9 0 0 1 -18 0Z M-15 0 a15 15 0 0 0 30 0 M0 15 V22", "كتم"], [0, "", "أرقام"], [86, "M-14 -6 H-6 L4 -15 V15 L-6 6 H-14Z M10 -8 Q16 0 10 8 M16 -14 Q26 0 16 14", "سبيكر"]].map(function (q, n) { var on = n === 2; return '<circle cx="' + q[0] + '" cy="20" r="' + (34 + (on ? 3 * tap : 0)) + '" fill="' + (on ? "#fff" : "#2f8262") + '" stroke="#0a3b29" stroke-width="2"/><g transform="translate(' + q[0] + ' 20)">' + (q[1] ? '<path d="' + q[1] + '" fill="' + (on ? "#0f5f43" : "none") + '" stroke="' + (on ? "#0f5f43" : "#fff") + '" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>' : [-10, 0, 10].map(function (a) { return [-10, 0, 10].map(function (b) { return '<circle cx="' + a + '" cy="' + b + '" r="3" fill="#fff"/>'; }).join(""); }).join("")) + '</g><text x="' + q[0] + '" y="82" text-anchor="middle" style="font:700 19px \'Noto Sans Arabic\';fill:#fff">' + q[2] + '</text>'; }).join("") +
    '<circle cy="176" r="42" fill="#d8372f" stroke="#7a1712" stroke-width="2.4"/><circle cy="176" r="42" fill="url(#cpV)"/><path d="M-22 184 Q-24 168 0 167 Q24 168 22 184 L10 182 Q10 176 0 176 Q-10 176 -10 182Z" fill="#fff"/><path d="M-142 200 L60 -272 H-108 Q-142 -272 -142 -238Z" fill="#fff" opacity=".08"/>';
  s += G("translate(306 372) rotate(-9)", ph); for (i = 1; i < 4; i++) s += L([[486 + i * 26, 330 - i * 26], [506 + i * 30, 366], [492 + i * 26, 402 + i * 26]], INKK, 12, .8 - i * .15) + L([[486 + i * 26, 330 - i * 26], [506 + i * 30, 366], [492 + i * 26, 402 + i * 26]], "#ffd84a", 7, 1 - i * .18); return s; })());

return OUT; };
DR[13] = function (T0) { OUT = ""; N = 13;
panel("كعب إيدك في نص صدره", (function () { var sk = "#dba183", s = CP.R([[-60, 120], [40, 70], [150, 40], [220, -40], [440, -40], [500, 40], [600, 66], [700, 120], [700, 860], [-60, 860]], sk, { sw: 3 }) + CP.el(150, 400, 120, 90, 0, "#fff", ' opacity=".16" filter="url(#cpB5)"') + CP.el(500, 400, 110, 90, 0, "#b36d50", ' opacity=".25" filter="url(#cpB5)"'); s += '<g opacity=".96">' + G("translate(-84 40) scale(2.12)", CP.ribs()) + '</g>'; s += '<circle cx="346" cy="352" r="' + (52 + 4 * Math.sin(T0 * 6)) + '" fill="' + RED + '" opacity=".28"/><circle cx="346" cy="352" r="52" fill="none" stroke="' + RED + '" stroke-width="5" stroke-dasharray="12 8"/>'; return s + G("translate(" + (346 - 75 * 1.15) + " " + (348 - 96 * 1.15) + ") scale(1.15)", '<g opacity=".93">' + CP.hands({ shadow: true, sleeve: "#c98a3a" }) + '</g>') + '<circle cx="346" cy="330" r="' + (66 + 4 * Math.sin(T0 * 6)) + '" fill="none" stroke="#fff" stroke-width="9" opacity=".8"/><circle cx="346" cy="330" r="' + (66 + 4 * Math.sin(T0 * 6)) + '" fill="none" stroke="' + RED + '" stroke-width="5" stroke-dasharray="14 9"/>' + lab(405, 362, 520, 610, "نص الصدر", RED); })());

return OUT; };
DR[14] = function (T0) { OUT = ""; N = 14;
(function () { var p = press(T0); panel("افرد دراعاتك، واضغط من 5 لـ 6 سنتي", view(690, -390, 600, handsOn(p.c, { sleeve: "#c98a3a" }) + bodyAt(T0)) + (function () { var k = 640 / 600, y0 = (-88 + 390) * k, y1 = y0 + 110 * k, yy = y0 + 110 * p.c * k; return '<path d="M392 ' + y0 + ' H630" stroke="' + INKK + '" stroke-width="2.4" stroke-dasharray="9 7"/><path d="M430 ' + y1.toFixed(1) + ' H630" stroke="' + RED + '" stroke-width="3" stroke-dasharray="9 7"/>' + CP.box(570, y0 - 12, 40, 154, 4, "#f0c94a", { f: "Sm" }) + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var y = y0 + i * 20 * k; return '<path d="M570 ' + y + ' h16" stroke="' + INKK + '" stroke-width="2"/><text x="598" y="' + (y + 5) + '" text-anchor="middle" style="font:800 13px \'Noto Sans Arabic\';fill:#2a2016">' + "0123456"[i] + '</text>'; }).join("") + '<path d="M566 ' + yy + ' l-18 -9 v18Z" fill="' + RED + '" stroke="' + INKK + '" stroke-width="1.6"/>'; })() + chip(320, 742, "ضغطتين في الثانية", GRN)); })();

return OUT; };
DR[15] = function (T0) { OUT = ""; N = 15;
panel("حوالي ربع الدم الطبيعي، وده بيكسب وقت", (function () { var s = "", a = [[40, 230], [220, 215], [420, 245], [600, 230]], b = [[40, 520], [220, 505], [420, 535], [600, 520]]; function v(p, n, sp) { var z = CP.tube(p, 132, "#c93a34", { raw: true, sw: 3 }), d = CP.cr(CP.off(CP.dense(p, 40), 50), false, true) + CP.cr(CP.off(CP.dense(p, 40), -50).reverse(), false, true).replace("M", " L") + "Z"; z += '<path d="' + d + '" fill="#7d1015"/><path d="' + d + '" fill="#000" filter="url(#cpCav)"/>'; var c = ""; for (var i = 0; i < n; i++) { var u = (CP.rnd(i * 3 + 1) + T0 * sp) % 1, q = CP.dense(p, 100)[Math.floor(u * 100)], y = q[1] + (CP.rnd(i + 60) - .5) * 78; c += CP.sol([[q[0] - 15, y], [q[0] - 9, y - 9], [q[0] + 4, y - 10], [q[0] + 15, y - 2], [q[0] + 9, y + 9], [q[0] - 5, y + 10]], "#e8434a", { raw: true, sw: 1.6, f: "Sm" }) + CP.el(q[0], y, 6, 3.6, 10, "#9a1a20", ' opacity=".7"'); } return z + CP.clip(d, c); }
  return v(a, 48, .5) + v(b, 12, .3) + chip(320, 120, "قلب سليم", GRN) + chip(320, 410, "إيديك", OR) + big(320, 690, "¼", 90, RED); })());

return OUT; };
DR[16] = function (T0) { OUT = ""; N = 16;
panel("الضلع ممكن يتكسر… وبيلم", G("translate(120 6) scale(1.42)", CP.ribs({ brk: 1, heal: 0 })) + '<circle cx="249" cy="250" r="44" fill="none" stroke="#fff" stroke-width="9" opacity=".8"/><circle cx="249" cy="250" r="44" fill="none" stroke="' + RED + '" stroke-width="5"/>' + [["اتكسر", 0, RED, 446], ["بيلم", .5, OR, 562], ["لحم", 1, GRN, 678]].map(function (q, n) { if (X.heal != null && X.heal < n) return ""; return G("translate(24 " + q[3] + ") scale(.76 .72)", CP.ribHeal(q[1])) + chip(560, q[3] + 62, q[0], q[2]); }).join(""));

return OUT; };
DR[17] = function (T0) { OUT = ""; N = 17;
panel("لو فيه جهاز صدمات قريب، افتحه", CP.R([[-60, 120], [40, 60], [150, 20], [220, -60], [440, -60], [500, 20], [600, 56], [700, 120], [700, 480], [600, 520], [320, 540], [40, 520], [-60, 480]], "#dba183", { sw: 3 }) + CP.el(190, 240, 130, 70, 8, "#fff", ' opacity=".17" filter="url(#cpB5)"') + CP.el(450, 250, 120, 70, -8, "#b36d50", ' opacity=".22" filter="url(#cpB5)"') + L([[322, 90], [318, 200], [322, 330]], "#8d4f38", 7, .4, ' filter="url(#cpB3)"') + L([[90, 330], [180, 372], [290, 340]], "#8d4f38", 5, .4, ' filter="url(#cpB2)"') + L([[350, 340], [460, 372], [550, 330]], "#8d4f38", 5, .4, ' filter="url(#cpB2)"') + L([[60, 78], [180, 92], [290, 84]], "#8d4f38", 6, .4, ' filter="url(#cpB3)"') + L([[350, 84], [460, 92], [580, 78]], "#8d4f38", 6, .4, ' filter="url(#cpB3)"') + [[180, 300], [462, 300]].map(function (q) { return CP.el(q[0], q[1], 13, 10, 0, "#a65f47", ' stroke="#8d4f38" stroke-width="1.4"') + CP.el(q[0], q[1] - 1, 4.5, 3.6, 0, "#8d4f38"); }).join("") + CP.pad(200, 176, 14, 1.12, 0) + CP.pad(532, 392, -24, 1.12, 1) + L([[183, 250], [150, 380], [220, 520], [330, 600]], INKK, 9) + L([[183, 250], [150, 380], [220, 520], [330, 600]], "#fff", 5) + L([[566, 466], [560, 540], [470, 590], [420, 610]], INKK, 9) + L([[566, 466], [560, 540], [470, 590], [420, 610]], "#fff", 5) + G("translate(-265 220) scale(1.42)", CP.aed({ t: T0, lit: 1 })));

return OUT; };
DR[18] = function (T0) { OUT = ""; N = 18;
(function () { var a = (T0 + (ONLY.length ? 0 : .75)) % 3.2, fl = a < .9 ? 0 : a < 1.25 ? 1 - (a - .9) / .35 : 0, vf = a < .9 ? 1 : 0, st = a >= .9 && a < 1.9, bt = a >= 1.9 ? Math.max(0, Math.sin(((a - 1.9) * 1.2 % 1) * 6.3)) : 0; panel("الصدمة بتوقّف الرعشة لحظة، والإيقاع يرجع", view(752, -78, 330, CP.heartWhole({ t: T0, ox: vf ? .55 : .9, vf: vf, beat: bt, open: bt > .3 ? 1 : .2, drops: .8, flow: Math.max(0, a - 1.9) }) + (vf ? CP.storm(T0, 1) : "") + (a >= 1.9 ? CP.wires(((a - 1.9) * 1.2) % 1) : "")) + (fl ? '<rect width="640" height="786" fill="#fffbe0" opacity="' + (fl * .75).toFixed(2) + '"/>' + G("translate(320 270)", CP.spark(0, 0, 260, 5)) : "") + CP.monitor(40, 590, 560, 170, function (q) { return q < .9 ? "vf" : q < 1.9 ? "flat" : "n"; }, a, { col: vf ? "#ff6a5a" : st ? "#ffd84a" : "#5dff8f" })); })();

return OUT; };
DR[19] = function (T0) { OUT = ""; N = 19;
panel("الطفل والغريق محتاجين نفَس كمان", view(20, -330, 760, bodyAt(.03, { c: 0, blood: 0, veins: 0, ox: .6 })) + (function () { var s = "", i, p = CP.dense([[292, 30], [292, 150], [290, 250], [300, 306], [380, 326], [470, 338], [560, 360]], 60); s += L(p, "#fff", 13, .6) ; for (i = 0; i < 9; i++) { var u = (i / 9 + T0 * .5) % 1, k = Math.floor(u * 59), q = p[k], n = p[k + 1], a = Math.atan2(n[1] - q[1], n[0] - q[0]) * 57.3; s += '<path d="M-12 -10 L10 0 L-12 10 L-6 0Z" transform="translate(' + q[0].toFixed(1) + " " + q[1].toFixed(1) + ") rotate(" + a.toFixed(1) + ')" fill="#3f9fe0" stroke="#174a70" stroke-width="2"/>'; } return G("translate(8.4 0) scale(1.1317)", s); })() + lab(597, 396, 450, 690, "الهوا داخل للرئة", BLUE));

return OUT; };
DR[20] = function (T0) { OUT = ""; N = 20;
panel("وش عروسة التدريب، من قناع بنت مجهولة", G("matrix(0 .47 -.47 0 688 406)", CP.anne()) + G("translate(150 10) scale(.345)", CP.mask()) + lab(418, 190, 540, 130, "قناع البنت", OR) + lab(452, 540, 540, 452, "عروسة التدريب", BLUE));


return OUT; };
DR.view = view; DR.handsOn = handsOn; DR.bodyAt = bodyAt; DR.arrow = arrow; DR.big = big; DR.lab = lab; DR.chip = chip; DR.box = iconBox; DR.dark = dark; DR.topY = topY;
})();
