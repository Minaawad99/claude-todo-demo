// ── «أطول ليلة في السنة» — shots. Drawings in draw.js + draw2.js + draw3.js (LN.*), approved on review-drawings.jpg.
// Real Earth from the NASA Blue Marble + city lights, the Sun from a NASA SDO photo, space cards for every Earth–Sun shot.
// Camera: dead still, then an eased ~1.8 s fly onto the part being talked about and back. Life: the Earth turns slowly,
// the Sun's surface turns, city lights and stars shimmer, the clock's second hand runs, the Nile and the boat move.
var Z = window.LNK, W = [320, 393, 1], SUB = [-23.44, -132.6], CAIRO = [30.04, 31.24];
var RED = "#c3203a", GOLDD = "#9a7a1a", NAVY = "#1b2547", DARK = "#2a2016";
Z.loadTex();
function tt() { return window.__t || 0; }
var ANC = 0;   // the line whose start the Earth's turn counts from (set by each drawing)
function sl(b) { return b + Math.round(Math.max(0, tt() - ANC) * 6) / 4; }          // the Earth turns about 1.5° a second (steps of 0.25°)
function A(l) { ANC = startOf(l); return ""; }
function pp() { return paper() + Z.DEFS; }
function sp(x) { return Z.DEFS + '<g data-flat="1">' + x + '</g>'; }   // space cards: no paper, no auto edge shading
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .58 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '" stroke="#fbf8f1" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz, col) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', T("؟", 0, 0, sz || 150, col || ORANGE, 800)); }
function lab(px, py, lx, ly, txt, col, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; var w = txt.length * 13 + 26, ax = lx < px ? lx + w / 2 : lx - w / 2, e = clamp(k * 1.6);
  var ex = px + (ax - px) * e, ey = py + (ly - py) * e;
  return '<path d="M' + px + ' ' + py + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#fff" stroke-width="5" opacity=".7"/><path d="M' + px + ' ' + py + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#2a2016" stroke-width="1.6"/><circle cx="' + px + '" cy="' + py + '" r="4.5" fill="#2a2016" stroke="#fff" stroke-width="1.5"/>' +
    (k > .55 ? G("", '<rect x="' + (lx - w / 2) + '" y="' + (ly - 19) + '" width="' + w + '" height="36" rx="7" fill="' + (col || DARK) + '"/>' + T(txt, lx, ly + 7, 20, "#fbf8f1", 800), clamp((k - .55) / .3)) : ""); }
function bigX(x, y, s, k) { k = clamp(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + s + ')', draw("M-26 -26 L26 26", k * 2, RED, 9) + draw("M26 -26 L-26 26", k * 2 - 1, RED, 9)); }

// the drawings of the review sheet, as functions of time
function card(o) { var c = {}; for (var k in o) c[k] = o[k]; c.lon = sl(o.lon || 25); return Z.seasonCard(c); }
function axisTop(tilt, ex, ey, er) { var a = tilt * Math.PI / 180; return [(ex || 385) + (er || 200) * 1.36 * Math.sin(a), (ey || 390) - (er || 200) * 1.36 * Math.cos(a)]; }
var HE = function () { return { lon: sl(5), pitch: 14, sub: SUB, dots: [CAIRO] }; };
function hookEarth() { return Z.space(640, 786, 11) + Z.earthSpace(330, 330, 250, HE()); }
function cairoLab(k) { var p = Z.earthProj(330, 330, 250, HE())(CAIRO[0], CAIRO[1]); return lab(f(p[0]), f(p[1]), 520, 120, "القاهرة", ORANGE, k); }
var AU = function () { return { lon: sl(135), tilt: 23.44, pitch: -18, sunCam: [-.55, .1, 1], axis: 1.3 }; };
function auLab(k) { var p = Z.earthProj(400, 400, 230, AU())(-25, 134); return lab(f(p[0]), f(p[1]), 540, 680, "أستراليا", ORANGE, k); }
function clock(x, y, r) { return Z.wallClock(x, y, r, 10, 50, tt() * 6 % 60); }
function torches() {
  var s = '<rect y="560" width="640" height="226" fill="#d9c9a6"/>'; for (var i = 0; i < 12; i++) s += '<path d="M' + (i * 56) + ' 560 L' + (i * 56 - 60) + ' 786" stroke="#b9a886" stroke-width="1.4"/>';
  s += '<path d="M0 600 H640 M0 650 H640 M0 712 H640" stroke="#b9a886" stroke-width="1.4"/>';
  var b1 = Z.beam(530, 380, 90, 10, 620, { squash: .3, bright: 1 }), b2 = Z.beam(90, 380, 50, 10, 620, { squash: .22, bright: .55 }), a2 = 50 * Math.PI / 180, L = 170;
  return s + b1.cone + b2.cone + b1.spot + b2.spot + Z.flashlight(530, 380 - L, L, 90, { on: 1 }) + Z.flashlight(90 - L * Math.cos(a2), 380 - L * Math.sin(a2), L, 50, { on: 1 }) + Z.sunDisc(530, 70, 30) + Z.sunDisc(60, 90, 30);
}
function aussie() { return Z.space(640, 786, 15) + Z.realSun(-130, 393, 240) + Z.sunlight(70, 393, 640, 560) +
  Z.earthSpace(400, 400, 230, AU()); }
function peri() { return Z.periSpace(); }

// 3 · «طب ليه الليل بيطول أصلاً؟»
shot(3, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.cairoNight() + q(500, 330, at(u, .2, .3), 170, "#f2c45a"); }, { tr: "fade" });
// 4 · the Earth leans on its side… about 23.5°
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { A(4); var a = axisTop(23.44); return sp(card({ tilt: 23.44, grid: true })) + lab(f(a[0]), f(a[1]), 545, 60, "القطب الشمالي", GOLDD, at(u, .4, .6)); }, { tr: "fade" });
shot([4, 1], fly(W, [400, 250, 1.45], 1.8), function (u, d, t) { A(4); var a = axisTop(23.44); return sp(card({ tilt: 23.44, grid: true, angle: true })) + lab(f(a[0]), f(a[1]), 545, 60, "القطب الشمالي", GOLDD) + chip("23.5°", 330, 110, ORANGE, at(u, .8, .3)); });
// 5 · round the Sun all year, leaning the same way… like a spinning top
shot(5, fly([320, 400, 1.25], W, 1.8), function (u, d, t) { return sp(Z.orbitSpace({ cy: 400 })); }, { tr: "out" });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return sp(Z.orbitSpace({ cy: 400 })) + chip("نفس الميل طول السنة", 320, 720, ORANGE, at(u, .2, .3)); });
shot([5, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.spinTop(320, 700, 420, 18, { axis: 1 }) + lab(400, 230, 520, 120, "المحور مايل", ORANGE, at(u, .3, .6)); }, { tr: "fade" });
// 6 · summer: our north leans toward the Sun
shot(6, still(W[0], W[1], W[2]), function (u, d, t) { A(6); return sp(card({ tilt: -23.44, dots: [CAIRO], seed: 8 })) + chip("يونيو: الصيف", 470, 110, GOLDD, at(u, .2, .3)); }, { tr: "fade" });
shot([6, 1], fly(W, [330, 300, 1.5], 1.8), function (u, d, t) { A(6); return sp(card({ tilt: -23.44, dots: [CAIRO], seed: 8 })) + chip("يونيو: الصيف", 470, 110, GOLDD) + chip("ناحية الشمس", 250, 640, ORANGE, at(u, 1.2, .3)); });
// 7 · December: it leans far away
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { A(7); return sp(card({ tilt: 23.44, dots: [CAIRO], seed: 9 })) + chip("ديسمبر: الشتا", 470, 110, BLUE, at(u, .2, .3)); }, { tr: "fade" });
shot([7, 1], fly(W, [390, 290, 1.5], 1.8), function (u, d, t) { A(7); return sp(card({ tilt: 23.44, dots: [CAIRO], seed: 9 })) + chip("ديسمبر: الشتا", 470, 110, BLUE) + chip("بعيد عن الشمس", 300, 640, BLUE, at(u, 1.2, .3)); });
// 8 · «طب ده بيعمل إيه في يومك؟»
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.skyDome({ hy: 560 }) + q(470, 300, at(u, .2, .3), 150); }, { tr: "fade" });
// 9 · late sunrise, a low short arc, early sunset (Cairo today, NOAA)
shot(9, fly(W, [210, 520, 1.6], 1.8), function (u, d, t) { return pp() + Z.skyDome({ hy: 560 }); });
shot([9, 1], fly([210, 520, 1.6], W, 1.8), function (u, d, t) { return pp() + Z.skyDome({ hy: 560 }) + chip("قوس واطي وقصير", 320, 120, ORANGE, at(u, 1.2, .3)); });
shot([9, 2], fly(W, [440, 520, 1.6], 1.8), function (u, d, t) { return pp() + Z.skyDome({ hy: 560 }); });
// 10 · slanted light, like a torch pointed sideways: spread over more ground, warms less
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + torches() + chip("الصيف", 530, 132, ORANGE, at(u, .1, .3)) + chip("الشتا", 160, 120, BLUE, at(u, .4, .3)); }, { tr: "fade" });
shot([10, 1], fly(W, [200, 450, 1.5], 1.8), function (u, d, t) { return pp() + torches() + chip("الصيف", 530, 132, ORANGE) + chip("الشتا", 160, 120, BLUE); });
shot([10, 2], fly([200, 450, 1.5], [320, 600, 1.3], 1.8), function (u, d, t) { return pp() + torches() + chip("الصيف", 530, 132, ORANGE) + chip("الشتا", 160, 120, BLUE) + chip("متفرّش: أضعف", 300, 700, BLUE, at(u, 1.0, .3)); });
shot([10, 3], fly([320, 600, 1.3], W, 1.8), function (u, d, t) { return pp() + torches() + chip("الصيف", 530, 132, ORANGE) + chip("الشتا", 160, 120, BLUE) + chip("متفرّش: أضعف", 300, 700, BLUE) + chip("مركّز: يسخّن", 530, 700, ORANGE, at(u, .4, .3)); });
// 11 · the day in Cairo today: about 10¼ hours
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sweep(0, 0, 640, 786, at(u, 0, 1.4), "r", Z.dayDial(320, 390, 220)); }, { tr: "fade" });
shot([11, 1], fly(W, [320, 330, 1.5], 1.8), function (u, d, t) { return pp() + Z.dayDial(320, 390, 220) + chip("10 ساعات و12 دقيقة", 320, 120, ORANGE, at(u, .9, .3)); });
// 12 · link in bio (shared kit), over the dial
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(Z.dayDial(320, 390, 220), u, { phase: "in", w: 640, h: 786 }); });
// 13 · back to the night: what happens at 10:50?
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { A(13); return pp() + LINKHOOK.frame(Z.dayDial(320, 390, 220), u, { phase: "out", w: 640, h: 786 }); });
shot([13, 1], still(W[0], W[1], W[2]), function (u, d, t) { A(13); return sp(hookEarth()) + cairoLab(at(u, .2, .5)) + clock(150, 640, 105); }, { tr: "fade" });
shot([13, 2], fly(W, [200, 590, 1.7], 1.8), function (u, d, t) { A(13); return sp(hookEarth()) + cairoLab() + clock(150, 640, 105) + chip("10:50 م", 330, 700, NAVY, at(u, 1.0, .3)); });
// 14 · the moment our north reaches its farthest lean from the Sun
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { A(14); return sp(card({ tilt: 23.44, grid: true, dots: [CAIRO], seed: 12, ey: 350, er: 190 })) + clock(520, 660, 80); }, { tr: "fade" });
shot([14, 1], fly(W, [420, 250, 1.5], 1.8), function (u, d, t) { A(14); var a = axisTop(23.44, 385, 350, 190); return sp(card({ tilt: 23.44, grid: true, dots: [CAIRO], seed: 12, ey: 350, er: 190 })) + clock(520, 660, 80) + lab(f(a[0]), f(a[1]), 540, 70, "أبعد ميل", BLUE, at(u, 1.0, .6)); });
// 15 · the noon Sun stops sinking and climbs again: the winter solstice
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + chip("ارتفاع الشمس الضهر في القاهرة", 320, 110, DARK) + sweep(0, 0, 640, 786, at(u, 0, 2), "r", Z.noonChart()); }, { tr: "fade" });
shot([15, 1], fly(W, [324, 470, 1.6], 1.8), function (u, d, t) { return pp() + chip("ارتفاع الشمس الضهر في القاهرة", 320, 110, DARK) + Z.noonChart(); });
shot([15, 2], fly([324, 470, 1.6], W, 1.8), function (u, d, t) { return pp() + chip("ارتفاع الشمس الضهر في القاهرة", 320, 110, DARK) + Z.noonChart() + chip("الانقلاب الشتوي", 324, 650, RED, at(u, .9, .3)); });
// 16 · from tomorrow the day grows: seconds first, about two minutes a day by March
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sweep(0, 0, 640, 786, at(u, 0, .6), "u", Z.gainBars()); }, { tr: "fade" });
shot([16, 1], fly(W, [150, 520, 1.9], 1.8), function (u, d, t) { return pp() + Z.gainBars(); });
shot([16, 2], fly([150, 520, 1.9], W, 1.8), function (u, d, t) { return pp() + Z.gainBars(); });
shot([16, 3], fly(W, [480, 330, 1.5], 1.8), function (u, d, t) { return pp() + Z.gainBars() + chip("حوالي دقيقتين كل يوم", 460, 250, ORANGE, at(u, 1.0, .3)); });
// 17 · at the same moment Australia has its longest day
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { A(17); return sp(aussie()); }, { tr: "fade" });
shot([17, 1], fly(W, [400, 450, 1.35], 1.8), function (u, d, t) { A(17); return sp(aussie()) + auLab(at(u, .6, .6)) + chip("أطول نهار", 470, 110, ORANGE, at(u, 1.2, .3)); });
// 18 · its south leans toward the Sun, so Christmas is in midsummer
shot(18, fly([400, 450, 1.35], W, 1.8), function (u, d, t) { A(17); return sp(aussie()) + auLab() + chip("نصها الجنوبي", 470, 110, GOLDD, at(u, .3, .3)); });
shot([18, 1], still(W[0], W[1], W[2]), function (u, d, t) { A(17); return sp(aussie()) + auLab() + chip("ناحية الشمس", 470, 110, ORANGE, at(u, .1, .3)); });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { A(17); return pp() + Z.santaBeach(0, 0, 640, 786); }, { tr: "fade" });
shot([18, 3], still(W[0], W[1], W[2]), function (u, d, t) { A(17); return pp() + Z.santaBeach(0, 0, 640, 786) + chip("كريسماس في عز الصيف", 320, 120, RED, at(u, .1, .3)); });
// 19 · the myth: winter because the Earth moved away… no
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return sp(peri()); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return sp(peri()) + chip("الشتا؟", 320, 66, BLUE, at(u, .1, .3)); });
shot([19, 2], fly(W, [480, 400, 1.5], 1.8), function (u, d, t) { return sp(peri()) + chip("الشتا؟", 320, 66, BLUE); });
shot([19, 3], fly([480, 400, 1.5], W, 1.2), function (u, d, t) { return sp(peri()) + bigX(110, 92, 1, at(u, .1, .5)) + chip("الشتا مش عشان بعدنا", 360, 92, RED, at(u, .3, .3)); });
// 20 · the Earth is closest to the Sun in early January, in our winter
shot(20, fly(W, [180, 400, 1.6], 1.8), function (u, d, t) { return sp(peri()) + chip("الشتا مش عشان بعدنا", 360, 92, RED); });
shot([20, 1], still(180, 400, 1.6), function (u, d, t) { return sp(peri()) + chip("الشتا مش عشان بعدنا", 360, 92, RED) + chip("أول يناير", 160, 520, ORANGE, at(u, .1, .3)); });
shot([20, 2], fly([180, 400, 1.6], W, 1.8), function (u, d, t) { return sp(peri()) + chip("الشتا مش عشان بعدنا", 360, 92, RED) + Z.hs(320, 740, "(الشكل البيضاوي مكبّر عشان يبان: الفرق الحقيقي 3% بس)", 17, "#c9d6ee"); });
// 21 · bottom line: tilted, our north leans away, the day is short, today the shortest day and the longest night
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { A(21); return sp(card({ tilt: 23.44, seed: 21 })); }, { tr: "fade" });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { A(21); return sp(card({ tilt: 23.44, seed: 21, angle: true })) + chip("مايلة \u206623.5°\u2069", 330, 110, ORANGE, at(u, .1, .3)); });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { A(21); return sp(card({ tilt: 23.44, seed: 21, angle: true, dots: [CAIRO] })) + chip("مايلة \u206623.5°\u2069", 330, 110, ORANGE) + chip("نصنا الشمالي بعيد", 320, 700, BLUE, at(u, .1, .3)); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { A(21); return pp() + Z.dayDial(320, 390, 220) + chip("نهار قصير", 320, 110, ORANGE, at(u, .1, .3)); }, { tr: "fade" });
shot([21, 4], fly([320, 393, 1.25], W, 1.8), function (u, d, t) { A(21); return pp() + Z.cairoNight() + chip("أقصر نهار وأطول ليل", 400, 330, RED, at(u, .3, .3)); }, { tr: "out" });
// 22 · the earliest sunset was 4 December, the latest sunrise comes on 10 January
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sweep(0, 0, 640, 786, at(u, 0, 1.8), "r", Z.sunTimes()); }, { tr: "fade" });
shot([22, 1], fly(W, [210, 250, 1.7], 1.8), function (u, d, t) { return pp() + Z.sunTimes() + chip("4 ديسمبر", 200, 350, ORANGE, at(u, 1.0, .3)); });
shot([22, 2], fly([210, 250, 1.7], [440, 480, 1.7], 1.8), function (u, d, t) { return pp() + Z.sunTimes() + chip("4 ديسمبر", 200, 350, ORANGE); });
shot([22, 3], fly([440, 480, 1.7], W, 1.8), function (u, d, t) { return pp() + Z.sunTimes() + chip("4 ديسمبر", 200, 350, ORANGE) + chip("10 يناير", 465, 545, BLUE, at(u, .2, .3)); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; ANC = li ? LN[1].start : 0; var s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) s += G('translate(-16 -66)', Z.cairoNight() + chip("قرب 14 ساعة ضلمة", 450, 330, RED, ease(t / .5)));
  else s += G('translate(-16 -50)', '<g data-flat="1">' + hookEarth() + '</g>' + cairoLab() + clock(150, 600, 100) + chip("10:50 م", 470, 660, NAVY));
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; ANC = LN[2].start;
  return Z.DEFS + '<rect width="180" height="200" fill="#0b1026"/>' + Z.stars(0, 0, 180, 200, 30, 4) + Z.earth(90, 112, 58, { lon: sl(5), pitch: 14, sub: SUB, dots: [CAIRO] }); };
SCENE.outro = function (svg, u, t) { window.__t = t; ANC = LN[23].start;
  return Z.DEFS + '<g data-flat="1"><clipPath id="oC"><rect width="600" height="280" rx="10"/></clipPath><g clip-path="url(#oC)">' + Z.space(600, 280, 31) + Z.realSun(-40, 140, 120) + Z.sunlight(80, 140, 600, 240) +
    Z.earthSpace(360, 140, 100, { lon: sl(25), tilt: 23.44, sunCam: [-1, 0, .22], axis: 1.3, dots: [CAIRO] }) + '</g></g>' +
    callout("1", 60, 60, ease(u / .3)) + callout("2", 420, 18, ease(u / .3 - .5)) + callout("3", 330, 70, ease(u / .3 - 1)) + callout("4", 380, 215, ease(u / .3 - 1.5));
};

// every frame waits until the Earth pictures it just rendered are decoded, so no frame shows a blank globe
window.addEventListener("load", function () { var r0 = window.renderAt; window.renderAt = function (t) { r0(t); return Z.settle(); }; });
