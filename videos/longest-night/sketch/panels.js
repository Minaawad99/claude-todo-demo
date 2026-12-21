// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var SUB = [-23.44, -132.6];   // subsolar point at the solstice moment, 21 Dec 2026 20:50 UTC (22:50 Cairo)
var CAIRO = [30.04, 31.24], ORANGE = "#bd552f", BLUE = "#4a6f8a", RED = "#c3203a", GOLDD = "#9a7a1a", NAVY = "#1b2547";
function rays(x0, y0, y1, n, len) { var s = "", t = window.__t || 0; for (var i = 0; i < n; i++) { var y = y0 + (y1 - y0) * i / (n - 1), d = (t * 40 + i * 13) % 30;
  s += '<path d="M' + (x0 + d) + ' ' + y + ' h' + len + '" stroke="#e8a23a" stroke-width="3" stroke-dasharray="14 8" opacity=".8"/><path d="M' + (x0 + d + len) + ' ' + (y - 6) + ' l10 6 l-10 6" fill="none" stroke="#e8a23a" stroke-width="3"/>'; } return s; }
function angleMark(cx, cy, r, deg) { var a = deg * Math.PI / 180, x = cx + r * Math.sin(a), y = cy - r * Math.cos(a);
  return '<path d="M' + cx + ' ' + (cy - r * 1.45) + ' V' + (cy + r * 1.45) + '" stroke="#2a2016" stroke-width="1.6" stroke-dasharray="4 6" opacity=".7"/>' +
    '<path d="M' + cx + ' ' + (cy - r * .55) + ' A' + (r * .55) + ' ' + (r * .55) + ' 0 0 1 ' + (cx + r * .55 * Math.sin(a)) + ' ' + (cy - r * .55 * Math.cos(a)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>'; }

// 1 hook: Cairo tonight — the tower lit, the Nile, a boat, the moon; the night is the longest of the year
panel("الليلة دي أطول ليلة في السنة كلها", Z.cairoNight() + chip(450, 330, "قرب ١٤ ساعة ضلمة", RED));

// 2 hook: the real Earth at 22:50 Cairo time, the night side with its city lights, Cairo marked; the clock at 10:50
panel("والساعة ١٠:٥٠ بالليل بالظبط… الأرض هتقلب الحكاية", Z.space(640, 786, 11) +
  Z.earthSpace(330, 330, 250, { lon: 5, pitch: 14, sub: SUB, dots: [CAIRO] }) + lab(416, 262, 520, 120, "القاهرة", ORANGE) + Z.wallClock(150, 640, 105, 10, 50, (window.__t || 0) * 6 % 60) +
  chip(470, 700, "١٠:٥٠ م", NAVY));

// 3 the reason: the Earth leans 23.5°, the Sun's light from the left (in space)
panel("لأن الأرض مايلة على جنبها حوالي ٢٣.٥ درجة", Z.seasonCard({ tilt: 23.44, grid: true, angle: true }) + chip(330, 110, "٢٣.٥°", ORANGE) + lab(385 + 200 * 1.36 * .398, 390 - 200 * 1.36 * .917, 545, 60, "القطب الشمالي", GOLDD));

// 4 round the Sun all year, the axis leaning the same way in space; each Earth lit from where the Sun is
panel("وبتلف حوالين الشمس وهي مايلة على نفس الناحية", Z.orbitSpace({ cy: 400 }));

// 5 the spinning top close up (the analogy): it spins, the axis keeps its lean
panel("زي النحلة وهي بتلف", Z.spinTop(320, 700, 420, 18, { axis: 1 }) + lab(400, 230, 520, 120, "المحور مايل", ORANGE));

// 6 summer: the north leans toward the Sun
panel("في الصيف، نصنا الشمالي مايل ناحية الشمس", Z.seasonCard({ tilt: -23.44, dots: [CAIRO], seed: 8 }) + chip(470, 110, "يونيو: الصيف", GOLDD));

// 7 December: the north leans away
panel("وفي ديسمبر مايل بعيد عنها خالص", Z.seasonCard({ tilt: 23.44, dots: [CAIRO], seed: 9 }) + chip(470, 110, "ديسمبر: الشتا", BLUE));

// 8 the day in Cairo: low short arc, late sunrise, early sunset
panel("بتطلع متأخر، تمشي قوس واطي وقصير، وتغيب بدري", Z.skyDome({ hy: 560 }));

// 9 the flashlight: straight down = a small hot spot; slanted = spread thin
panel("زي كشاف موجّه بالعرض… بيفرش ويدفّي أقل", (function () {
  var s = '<rect y="560" width="640" height="226" fill="#d9c9a6"/>'; for (var i = 0; i < 12; i++) s += '<path d="M' + (i * 56) + ' 560 L' + (i * 56 - 60) + ' 786" stroke="#b9a886" stroke-width="1.4"/>';
  s += '<path d="M0 600 H640 M0 650 H640 M0 712 H640" stroke="#b9a886" stroke-width="1.4"/>';
  var b1 = Z.beam(530, 380, 90, 10, 620, { squash: .3, bright: 1 }), b2 = Z.beam(90, 380, 50, 10, 620, { squash: .22, bright: .55 }), a2 = 50 * Math.PI / 180, L = 170;
  s += b1.cone + b2.cone + b1.spot + b2.spot + Z.flashlight(530, 380 - L, L, 90, { on: 1 }) + Z.flashlight(90 - L * Math.cos(a2), 380 - L * Math.sin(a2), L, 50, { on: 1 });
  s += chip(530, 700, "مركّز: يسخّن", ORANGE) + chip(300, 700, "متفرّش: أضعف", BLUE) + Z.sunDisc(530, 70, 30) + Z.sunDisc(60, 90, 30) + chip(530, 132, "الصيف", ORANGE) + chip(160, 120, "الشتا", BLUE);
  return s; })());

// 10 today in Cairo: 10 h 12 min of day, 13 h 48 min of night
panel("النهار في القاهرة النهارده حوالي عشر ساعات وربع بس", Z.dayDial(320, 390, 220));

// 11 the link in bio (shared kit), over the dial
panel("ولو عايز تعمل فيديوهات زي دي… دوس على اللينك اللي في البايو", LINKHOOK.frame(Z.dayDial(320, 390, 220), 2.6, { phase: "in", w: 640, h: 786 }));

// 12 the moment: the north at its farthest lean from the Sun; 22:50; «الانقلاب الشتوي»
panel("دي اللحظة اللي نصنا الشمالي بيوصل فيها لأبعد ميل", Z.seasonCard({ tilt: 23.44, grid: true, dots: [CAIRO], seed: 12, ey: 350, er: 190 }) + Z.wallClock(520, 660, 80, 10, 50, 0) + chip(250, 690, "الانقلاب الشتوي", RED));

// 13 the Sun stops going down at noon and turns back up
panel("الشمس بتبطّل تنزل في السما وتبتدي تعلى تاني", Z.noonChart() + chip(320, 110, "ارتفاع الشمس الضهر في القاهرة", "#2a2016"));

// 14 from tomorrow the day grows: seconds first, nearly two minutes a day by March
panel("الأول بثواني، ولحد مارس بحوالي دقيقتين كل يوم", Z.gainBars());

// 15 the same moment, Australia: the south leans toward the Sun — the longest day, Christmas on the beach
panel("أستراليا عايشة أطول نهار… والكريسماس في عز الصيف", Z.space(640, 470, 15) + Z.realSun(-120, 240, 190) + Z.sunlight(60, 240, 640, 380) +
  Z.earthSpace(395, 245, 175, { lon: 135, tilt: 23.44, pitch: -18, sunCam: [-.55, .1, 1], axis: 1.3 }) + lab(400, 330, 560, 80, "أستراليا", ORANGE) +
  '<rect x="0" y="470" width="640" height="320" fill="#eee5d0"/><rect x="40" y="480" width="560" height="280" fill="#eee5d0" stroke="#2a2016" stroke-width="2.6"/>' + Z.clipD("M42 482 H598 V758 H42 Z", Z.santaBeach(42, 482, 556, 276)));

// 16 the myth: winter is not distance — the Earth is closest to the Sun in early January
panel("الأرض بتبقى في أقرب نقطة من الشمس في أول يناير", Z.periSpace() + '<g transform="translate(110 92)"><path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke="' + RED + '" stroke-width="9" stroke-linecap="round"/></g>' + chip(360, 92, "الشتا مش عشان بعدنا", RED) + Z.hs(320, 740, "(الشكل البيضاوي مكبّر عشان يبان: الفرق الحقيقي ٣٪ بس)", 17, "#c9d6ee"));

// 17 the odd fact: the earliest sunset was on 4 December, the latest sunrise is on 10 January
panel("أبدر غروب فات من أسبوعين، وأتأخر شروق لسه جاي في يناير", Z.sunTimes());
