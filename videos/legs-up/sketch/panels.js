// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var RED = "#c3203a", GREEN = "#4f8a3a", OLV = "#5e653a", BLU = "#4a6f8a", ORG = "#bd552f", GRY = "#6d6a64";
function face(cx, cy, s, fc) { var hip = cy + 166 * s; return PERSON.front({ x: cx, y: hip, s: s, outfit: Z.PJ, face: fc, breath: .4, arms: [{ rel: [60, -40], hand: "flat" }, {}] }).svg; }
function strands(cx, cy, s) { // strand-by-strand long hair over the kit's hair mass: seeded strands, a soft sheen, fly-aways
  var t = window.__t || 0, g = "", i; for (i = 0; i < 260; i++) { var sd = i % 2 ? 1 : -1, u = Z.rnd(i * 1.7), x0 = cx + sd * (2 + u * 19) * s, y0 = cy - (25 - u * 6) * s,
    x1 = cx + sd * (19 + u * 9 + Z.rnd(i * 3.1) * 5) * s, y1 = cy + (58 + Z.rnd(i * 2.3) * 34) * s, sw = Math.sin(t * .9 + i) * 1.5;
    var col = ["#2a1810", "#3b2519", "#4e3222", "#6a4530"][i % 4];
    g += '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' C' + (x0 + sd * 16 * s).toFixed(1) + ' ' + (cy - 12 * s).toFixed(1) + ' ' + (x1 + sw - sd * 2 * s).toFixed(1) + ' ' + (cy + 20 * s).toFixed(1) + ' ' + (x1 + sw).toFixed(1) + ' ' + y1.toFixed(1) + '" stroke="' + col + '" stroke-width="' + (0.9 + Z.rnd(i * 5) * 1.4).toFixed(2) + '" fill="none" opacity=".75"/>'; }
  for (i = 0; i < 46; i++) { var sd2 = i % 2 ? 1 : -1, v = Z.rnd(i * 9.1), xs = cx + sd2 * (12 + v * 12) * s, ys = cy - 8 * s + Z.rnd(i * 4) * 50 * s;
    g += '<path d="M' + xs.toFixed(1) + ' ' + ys.toFixed(1) + ' q' + (sd2 * 3 * s).toFixed(1) + ' ' + (9 * s).toFixed(1) + ' ' + (sd2 * 4 * s).toFixed(1) + ' ' + (20 * s).toFixed(1) + '" stroke="#b78a62" stroke-width="1.3" fill="none" opacity="' + (.25 + v * .35).toFixed(2) + '"/>'; }
  return g; }
function bigQ(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbf8f1" stroke="#2a2016" stroke-width="3"/><text x="' + x + '" y="' + (y + r * .45) + '" text-anchor="middle" style="font:800 ' + (r * 1.3) + 'px \'Noto Sans Arabic\';fill:#bd552f">؟</text>'; }
function cross(x, y, r) { return '<path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#c3203a" stroke-width="' + r / 4 + '" stroke-linecap="round"/>'; }
function check(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#4f8a3a" stroke="#2a2016" stroke-width="2.4"/><path d="M' + (x - r * .45) + ' ' + y + ' L' + (x - r * .1) + ' ' + (y + r * .35) + ' L' + (x + r * .5) + ' ' + (y - r * .35) + '" stroke="#fff" stroke-width="' + r / 4 + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
function bars(x, y, a, b, la, lb, title, hide) { // a flat chart (kept flat on purpose)
  var H = 300, out = '<g data-flat="1"><rect x="' + x + '" y="' + y + '" width="440" height="430" rx="12" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4"/>' +
    '<text x="' + (x + 220) + '" y="' + (y + 52) + '" text-anchor="middle" style="font:800 30px \'Noto Sans Arabic\';fill:#2a2016">' + title + '</text>' + '<path d="M' + (x + 40) + ' ' + (y + 380) + ' H' + (x + 400) + '" stroke="#2a2016" stroke-width="2.4"/>';
  [[a, la, "#5e653a", 130], [b, lb, "#8d8577", 310]].forEach(function (c) { var h = c[0] / 30 * H; out += '<rect x="' + (x + c[3] - 55) + '" y="' + (y + 380 - h) + '" width="110" height="' + h + '" fill="' + c[2] + '" stroke="#2a2016" stroke-width="2"/>' +
    (hide ? '' : '<text x="' + (x + c[3]) + '" y="' + (y + 368 - h) + '" text-anchor="middle" style="font:800 30px \'Noto Serif\';fill:#2a2016">' + c[0] + '%</text>') + '<text x="' + (x + c[3]) + '" y="' + (y + 412) + '" text-anchor="middle" style="font:800 20px \'Noto Sans Arabic\';fill:#2a2016">' + c[1] + '</text>'; });
  return out + '</g>'; }
var S0 = .6, X0 = 320, Y0 = 560;   // where the uterus sits in a panel
function L(ix, iy) { return Z.rp(X0, Y0, S0, [ix, iy]); }
function labAt(ix, iy, lx, ly, txt, col) { var p = L(ix, iy); return lab(p[0], p[1], lx, ly, txt, col); }

// 1 hook: the bedroom at night, legs up the wall
panel("بعد العلاقة… نامي على ضهرك وارفعي رجليكي على الحيطة", Z.bedroom({ pose: "wall" }) + bigQ(380, 250, 40));

// 2 hook: she got up straight away
panel("طب ولو قومتي على طول… كده الفرصة ضاعت؟", Z.bedroom({ pose: "sit" }) + bigQ(470, 230, 44));

// 3 hook: the worry, close up
panel("وليه بتحسي إن جزء بينزل منك… وتقلقي؟", face(320, 300, 5, { brows: "worried", mouth: "frown", look: [.15, .1] }) + strands(320, 300, 5) + chip(500, 110, "قلقانة", RED));

// 4 the cut: uterus, tubes, ovaries; millions in the vagina
panel("من أربعين لتلتمية مليون حيوان منوي", Z.repro(X0, Y0, S0, { sperm: 90, k: .12, pool: 1 }) +
  labAt(420, 220, 120, 90, "قناة فالوب", ORG) + labAt(1020, 470, 540, 140, "المبيض", OLV) + labAt(800, 520, 560, 420, "الرحم", OLV) +
  labAt(730, 690, 110, 520, "عنق الرحم", BLU) + labAt(760, 900, 540, 740, "المهبل", BLU) + chip(170, 740, "40–300 مليون", "#2a2016"));

// 5 one sperm, close up
panel("حيوان منوي واحد… تحت الميكروسكوب", '<circle cx="320" cy="390" r="290" fill="#efe7d4" stroke="#2a2016" stroke-width="3"/><clipPath id="cl5"><circle cx="320" cy="390" r="287"/></clipPath><g clip-path="url(#cl5)">' +
  Z.spermBig(370, 390, 2.6, 1.3) + '</g>' + lab(420, 400, 470, 150, "الراس", BLU) + lab(545, 360, 520, 650, "الإنزيمات", ORG) + lab(250, 385, 230, 150, "المحرّك", OLV) + lab(110, 420, 160, 650, "الديل", "#2a2016"));

// 6 the race is over in minutes
panel("أسرعهم بيكون في قناة فالوب خلال دقايق", Z.repro(X0, Y0, S0, { sperm: 70, k: 1, flag: 1, pool: .9 }) + chip(320, 90, "دقايق", ORG));

// 7 the uterus pulls them up, like a straw
panel("عضلات الرحم بتتقبض وبتسحبه لفوق", Z.repro(X0, Y0 + 40, S0, { sperm: 60, k: .55, squeeze: 1 }) + labAt(612, 560, 110, 600, "عضلات الرحم", OLV) +
  iconBox(410, 20, 210, 250, Z.juice(50, 50, .62, .75)));

// 8 the link in bio
panel("ولو عايزة تعملي فيديوهات زي دي…", LINKHOOK.frame(Z.repro(X0, Y0, S0, { sperm: 60, k: .55 }), 2.6, { phase: "in" }));

// 9 fertile mucus: channels; like egg white
panel("إفرازات عنق الرحم… رفيعة ومطاطة زي بياض البيض", Z.cervixCut(40, 40, 1.0) + lab(230, 300, 470, 90, "قنوات", BLU) + lab(260, 160, 470, 200, "إفرازات", BLU) +
  iconBox(395, 470, 230, 290, Z.eggWhite(10, 70, .52)) + chip(510, 445, "زي بياض البيض", "#2a2016"));

// 10 what comes out: the fluid, after 15–30 min it melts; those that got in are in
panel("بعد ربع لنص ساعة بيسيح وينزل… واللي دخلوا دخلوا", Z.repro(X0, Y0, S0, { sperm: 70, k: .7, pool: .45 }) + labAt(740, 930, 520, 720, "سائل بيحميهم", GRY) +
  Z.hourglass(575, 120, .5, .6) + chip(520, 230, "15–30 دقيقة", "#2a2016"));

// 11 the 2009 study (IUI)
panel("هولندا ٢٠٠٩: نامت ربع ساعة 27% قصاد 18%", Z.iui(330, 110, .9, -8) + bars(100, 220, 27, 18, "نايمة ربع ساعة", "قامت على طول", "تلقيح صناعي") + chip(320, 700, "391 ست", GRY));

// 12 the bigger 2017 study
panel("دراسة أكبر ٢٠١٧… وملقتش أي فرق", bars(100, 160, 14, 14, "نايمة ربع ساعة", "قامت على طول", "نفس التجربة", 1) +
  '<g data-flat="1"><rect x="230" y="320" width="180" height="70" rx="10" fill="#fbf8f1"/><text x="320" y="372" text-anchor="middle" style="font:800 52px \'Noto Serif\';fill:#bd552f">=</text></g>' + chip(320, 660, "مفيش فرق", RED));

// 13 the myth: legs up the wall
panel("رفع الرجلين على الحيطة؟ لأ… مفيش دليل", Z.bedroom({ pose: "wall", brows: "neutral" }) + cross(500, 330, 60) + chip(470, 200, "مفيش دليل", RED));

// 14 resting a quarter hour is fine
panel("ولو حابة تريّحي ربع ساعة… مفيش ضرر", Z.bedroom({ pose: "flat", eyesClosed: 1 }) + check(470, 300, 40) + Z.hourglass(575, 330, .5, .5) + chip(560, 440, "ربع ساعة", "#2a2016"));

// 15 the real secret: timing
panel("السر الحقيقي: الست أيام اللي بتنتهي بيوم التبويض", Z.calendar(110, 150, 1, { ov: 14 }) + Z.egg(510, 620, .55) + lab(508, 620, 430, 720, "البويضة", ORG) +
  chip(250, 620, "6 أيام", "#9a7a1a") + chip(320, 92, "التوقيت", "#2a2016"));

// 16 sperm wait in the crypts up to 5 days; the egg lives a day
panel("الحيوان المنوي يستنى لحد 5 أيام… والبويضة يوم", Z.cervixCut(40, 40, 1, { reservoir: 1 }) + lab(140, 250, 110, 90, "ثنايا عنق الرحم", OLV) +
  chip(520, 250, "5 أيام", OLV) + iconBox(420, 520, 200, 200, Z.egg(100, 100, .7)) + chip(520, 500, "يوم واحد", ORG));

// 17 the odd fact: the first arrivals usually aren't the ones
panel("والأغرب: اللي بيوصلوا الأول… غالبًا مش هما", Z.repro(X0, Y0, S0, { sperm: 70, k: 1, fade: .9, reservoir: 1 }) +
  labAt(400, 210, 130, 90, "الأوائل", GRY) + labAt(740, 650, 540, 720, "اللي بيلقّح", OLV));
