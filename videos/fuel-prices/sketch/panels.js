// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var t0 = window.__t;
function mapAt(name, y, inner) { return '<g transform="translate(0 ' + y + ')">' + Z.mapView(name.n || name, name.o || {}) + (inner || "") + '</g>'; }
function pj(name, lon, lat) { return Z.proj(name, lon, lat); }
function mini(name, lon, lat, rot, s) { var p = pj(name, lon, lat); return Z.place(p[0], p[1], s || .075, Z.tanker(0, 0, 1, { calm: 1 }), rot || 0); }
// 1 hook: the nozzle and the price board
panel("امبارح البنزين والسولار غليوا تاني في مصر…",
  Z.priceBoard(430, 150, 1.0, [["سولار", "22.50", "كان 20.50"], ["بنزين 92", "24.50"], ["بنزين 80", "22.75"]], { title: "أسعار الوقود" }) +
  Z.nozzle(300, 580, .9, { drip: 1 }) + Z.upArrow(110, 210, 1.1));
// 2 one market: the globe with the tanker routes, the barrel
var H = Z.gproj(56.3, 26.5), routes = [[8, 52], [120, 32], [140, 37], [31, 31], [-74, 40]].map(function (q, i) { var e = Z.gproj(q[0], q[1]), mx = (H[0] + e[0]) / 2, my = (H[1] + e[1]) / 2 - 60;
  return '<path d="M' + H[0] + ' ' + H[1] + ' Q' + mx + ' ' + my + ' ' + e[0] + ' ' + e[1] + '" fill="none" stroke="#bd552f" stroke-width="3.5" stroke-dasharray="9 6"/>'; }).join("");
panel("البترول سوق واحد في العالم كله", Z.globe(320, 330, .95, { col: { IRN: "#e3cfa3", SAU: "#e3cfa3", EGY: "#e8c48a" } }) +
  '<g transform="translate(320 330) scale(.95)">' + routes + Z.dot(H[0], H[1], C.RED, 8) + '</g>' + Z.barrel(470, 640, .7) + Z.upArrow(580, 600, .75) +
  lab(330, 280, 140, 90, "الخليج", C.ORANGE));
// 3 the Strait of Hormuz, the real coast (Natural Earth 1:10m)
var HZ = "hormuz", ln = [[54.4, 26.25], [55.6, 26.42], [56.1, 26.58], [56.45, 26.55], [56.7, 26.2], [56.9, 25.75], [57.4, 25.3], [58.4, 24.95], [60.2, 24.7]];
panel("مضيق هرمز… بيعدّي منه حوالي خُمس بترول العالم", mapAt({ n: HZ, o: { col: { IRN: "#e6d3a6", OMN: "#ecdcb6", ARE: "#efe2c2" }, grat: 1 } }, 120,
  Z.lane(HZ, ln, C.ORANGE, 5, "12 7") + mini(HZ, 55.2, 26.36, 5) + mini(HZ, 56.75, 26.0, 70) + mini(HZ, 58.0, 25.05, 15) +
  Z.mapLabel(pj(HZ, 57.8, 27.5)[0], pj(HZ, 57.8, 27.5)[1], "إيران", 30) + Z.mapLabel(pj(HZ, 56.15, 25.95)[0] - 30, pj(HZ, 56.15, 25.95)[1], "عُمان", 20) +
  Z.mapLabel(pj(HZ, 55.0, 24.6)[0], pj(HZ, 55.0, 24.6)[1], "الإمارات", 24) + Z.seaLabel(pj(HZ, 54.6, 26.9)[0], pj(HZ, 54.6, 26.9)[1], "الخليج العربي", 20) +
  Z.seaLabel(pj(HZ, 58.6, 24.4)[0], pj(HZ, 58.6, 24.4)[1], "خليج عُمان", 20)) +
  lab(pj(HZ, 56.45, 26.5)[0], pj(HZ, 56.45, 26.5)[1] + 120, 470, 690, "مضيق هرمز", C.ORANGE) + chip(320, 64, "حوالي 20٪ من بترول العالم", C.ORANGE));
// 4 the tanker hit by a mine: hole, fire, smoke; insurance and freight go up
panel("ناقلات بتتضرب… فالتأمين والشحن يغلوا", Z.tanker(320, 520, .98, { hit: 1, fire: 1, list: -1.5 }) + Z.splash(300, 520, .6, t0) +
  chip(150, 640, "التأمين ↑", C.RED) + chip(450, 640, "الشحن ↑", C.RED) + lab(300, 505, 150, 720, "لغم بحري", "#6d6a64"));
// 5 the crude column cut open
panel("المصفاة بتحوّل الخام لبنزين وسولار", Z.column(340, 420, .86));
// 6 Ras Tanura on the real Gulf coast, the refinery skyline burning
var GF = "gulf", RT = pj(GF, 50.16, 26.64);
panel("الحوثيين أعلنوا إنهم ضربوا رأس تنورة", mapAt({ n: GF, o: { col: { SAU: "#e6d3a6", IRN: "#ecdcb6" }, hi: ["SAU"], grat: 2 } }, 0,
  Z.burst(RT[0], RT[1], 1, t0) + Z.mapLabel(pj(GF, 45.0 + 3.2, 24.2)[0], pj(GF, 48.2, 24.2)[1], "السعودية", 30) + Z.mapLabel(pj(GF, 52.5, 30.2)[0], pj(GF, 52.5, 30.2)[1], "إيران", 26) +
  Z.seaLabel(pj(GF, 51.9, 27.4)[0], pj(GF, 51.9, 27.4)[1], "الخليج العربي", 20, -25)) +
  lab(RT[0], RT[1], 170, 120, "رأس تنورة", C.RED) + Z.refinery(330, 770, .62, { hit: 1 }));
// 7 western Russia: refineries hit again and again (Kirishi, Kstovo/NORSI, Ryazan, Volgograd, Tuapse)
var RU = "russia", refs = [[32.02, 59.45, "كيريشي"], [44.2, 56.15, "كستوفو"], [39.7, 54.6, ""], [44.45, 48.65, "فولجوجراد"], [39.07, 44.1, ""]];
panel("أوكرانيا بتضرب مصفاة روسية تقريبًا كل تلات أيام", mapAt({ n: RU, o: { col: { RUS: "#e6d3a6", UKR: "#efe2c2" }, hi: ["RUS"], grat: 5 } }, 70,
  refs.map(function (q, i) { var p = pj(RU, q[0], q[1]), u = pj(RU, 33.5, 49.5); return '<path d="M' + u[0] + ' ' + u[1] + ' Q' + ((u[0] + p[0]) / 2 - 40) + ' ' + ((u[1] + p[1]) / 2 - 40) + ' ' + p[0] + ' ' + p[1] + '" fill="none" stroke="#6d6a64" stroke-width="2" stroke-dasharray="6 5"/>' + Z.burst(p[0], p[1], .65, t0 + i) +
    (q[2] ? Z.mapLabel(p[0] + 8, p[1] - 22, q[2], 17, "#2a2016") : ""); }).join("") +
  Z.mapLabel(pj(RU, 50, 58.5)[0], pj(RU, 50, 58.5)[1], "روسيا", 34) + Z.mapLabel(pj(RU, 31.5, 49)[0], pj(RU, 31.5, 49)[1], "أوكرانيا", 24) +
  Z.seaLabel(pj(RU, 34.5, 43.6)[0], pj(RU, 34.5, 43.6)[1], "البحر الأسود", 17)) + chip(320, 40, "السولار بقى عملة نادرة", C.ORANGE));
// 8 the link-in-bio hook, over the Russia map
panel("ولو عايز تعمل فيديوهات زي دي… دوس على اللينك اللي في البايو.", '<g class="ltr">' + LINKHOOK.frame(mapAt({ n: RU, o: { col: { RUS: "#e6d3a6" } } }, 70), 2.2, { phase: "in" }) + '</g>');
// 9 Egypt: the real Nile and coast, the Suez canal, a tanker coming up the Red Sea, paid in dollars
var EG = "egypt", ps = pj(EG, 32.31, 31.26), sz = pj(EG, 32.55, 29.95), cai = pj(EG, 31.24, 30.04);
panel("مصر بتستورد جزء كبير من الوقود بالدولار", mapAt({ n: EG, o: { col: { EGY: "#e8c48a" }, hi: ["EGY"], grat: 2, riverW: 2.6 } }, 0,
  '<path d="M' + ps[0] + ' ' + ps[1] + ' L' + pj(EG, 32.33, 30.6)[0] + ' ' + pj(EG, 32.33, 30.6)[1] + ' L' + sz[0] + ' ' + sz[1] + '" stroke="#5f8fa8" stroke-width="3.2" fill="none"/>' +
  Z.lane(EG, [[37.3, 21.6], [36.1, 24.3], [34.6, 26.5], [33.6, 27.8], [32.7, 29.5]], C.ORANGE, 4, "10 6") + mini(EG, 35.5, 25.4, -56, .1) +
  Z.dot(cai[0], cai[1], "#2a2016", 6) + Z.mapLabel(cai[0] - 46, cai[1] + 6, "القاهرة", 18, "#2a2016") + Z.mapLabel(pj(EG, 28.6, 26.5)[0], pj(EG, 28.6, 26.5)[1], "مصر", 40) +
  Z.seaLabel(pj(EG, 28.5, 32.2)[0], pj(EG, 28.5, 32.2)[1], "البحر المتوسط", 20) + Z.seaLabel(pj(EG, 35.6, 25.6)[0], pj(EG, 35.6, 25.6)[1], "البحر الأحمر", 19, 58)) +
  lab(sz[0], sz[1], 520, 90, "قناة السويس", C.BLUE) + Z.dollars(320, 690, .8));
// 10 the reserves: silos, a fuel tank, sacks and oil, six months ticked
panel("خزّنت قمح وسكر وزيت ووقود… يكفوا حوالي ست شهور", Z.silos(220, 330, .62) + Z.storeTank(520, 330, .62, { label: "وقود" }) +
  Z.sack(110, 470, .7, "قمح", "#ead9b0") + Z.sack(230, 470, .7, "سكر") + Z.bottle(330, 470, .75) + Z.sack(440, 470, .7, "رز", "#f1ead6") +
  Z.months(320, 650, .78) + chip(320, 580, "حوالي 6 شهور", C.GREEN));
// 11 Russia: 50 litres a car
panel("حتى روسيا… محطاتها بقت تبيع خمسين لتر بس للعربية", Z.dispenser(240, 700, 1.25, { litres: "50.00" }) + Z.sign(470, 300, .95, "50 لتر بس", "لكل عربية") + chip(470, 120, "روسيا · ديسمبر 2026", "#6d6a64"));
// 12 diesel moves the microbus and the trucks: the fare and the vegetables go up
panel("السولار بيشغّل النقل والميكروباص… فالأجرة ممكن تعلى", Z.microbus(320, 360, .9) + Z.crate(250, 620, .95) + Z.upArrow(510, 600, .9) + chip(510, 480, "الأجرة والخضار", C.RED));
// 13 peace: the real globe, the strait open, an olive branch
panel("نتمنى السلام يرجع للعالم كله", Z.globe(320, 360, 1.0, { col: { EGY: "#e8c48a" } }) +
  Z.olive(330, 680, 1.25, -8));
