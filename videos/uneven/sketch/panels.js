// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
function inset(cx, cy, r, inner, id) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 4) + '" fill="#fff" opacity=".6"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#eee5d0"/><g clip-path="url(#' + id + ')">' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#bd552f" stroke-width="4"/>'; }
function arrowV(x, y1, y2, col) { return Z.line([[x, y1], [x, y2]], col, 4) + '<path d="M' + (x - 9) + ' ' + (y2 + (y2 > y1 ? -12 : 12)) + ' L' + x + ' ' + y2 + ' L' + (x + 9) + ' ' + (y2 + (y2 > y1 ? -12 : 12)) + '" stroke="' + col + '" stroke-width="4" fill="none"/>'; }
function measure(x, y1, y2, txt, col, left) { return Z.line([[x, y1], [x, y2]], col, 2.4) + Z.line([[x - 10, y1], [x + 10, y1]], col, 2.4) + Z.line([[x - 10, y2], [x + 10, y2]], col, 2.4) + chip(x + (left ? -64 : 64), (y1 + y2) / 2 + 6, txt, col); }
var walk = PERSON.walkPose(1.1, 1), mo = Object.assign({ x: 250, s: 1.35, outfit: "casual", lean: 3, face: { mouth: "neutral" } }, walk); mo.y = PERSON.sideHipY(mo, 740);
// 1 hook: a man walking; inset: the pair inside, one higher
panel("لو إنت راجل… فيه حاجة مش متساوية", PERSON.side(mo).svg + '<path d="M250 450 L430 330" stroke="#bd552f" stroke-width="2" stroke-dasharray="6 5"/>' + inset(470, 230, 150, Z.pair(470, 290, .62, { sac: 1, tags: 1 }), "i1"));
// 2 the pair in the scrotum, the left lower
panel("واحدة نازلة أوطى… وغالبًا الشمال", Z.pair(330, 420, 1.15, { sac: 1, tags: 1 }) + measure(560, 384, 424, "أوطى", "#bd552f", 1));
// 3 if level: they knock together
panel("لو على نفس المستوى… هيتخبطوا", Z.pair(320, 430, 1.2, { collide: 1, drop: 0, tags: 1 }) + chip(320, 90, "مع كل خطوة", "#bd552f"));
// 4 offset: they slide past
panel("بدل ما يتصادموا… يعدّوا جنب بعض", Z.pair(320, 430, 1.2, { gap: 96, tags: 1 }) + arrowV(150, 380, 470, "#5e653a") + arrowV(490, 520, 430, "#5e653a"));
// 5 cars analogy
panel("زي عربيتين في شارع ضيق", Z.cars(320, 520, .95, { up: 1 }));
// 6 the cords: the left one longer
panel("الحبل المنوي أطول في الشمال", Z.pair(320, 520, 1.05, { tags: 1, drop: 44 }) + measure(80, 170, 466, "أقصر", "#6d6a64").replace(/x="[\d.]+" y="[\d.]+" width/, function (m) { return m; }) + measure(560, 170, 512, "أطول", "#bd552f", 1));
// 7 the body is 37, they need 34
var man = PERSON.front({ x: 300, y: 400, s: 1.38, outfit: "casual", face: { mouth: "neutral", look: [.3, 0] } });
panel("جسمك ٣٧… وهما محتاجين ٣٤", man.svg + '<circle cx="300" cy="400" r="40" fill="url(#uvcold)"/>' + Z.thermo(560, 250, .55, { v: 37 }) + chip(560, 80, "٣٧°", "#c0453a") + Z.thermo(560, 560, .55, { v: 34, col: "#4a6f8a" }) + chip(470, 470, "٣٤°", "#4a6f8a") + Z.line([[330, 410], [530, 560]], "#4a6f8a", 2) + inset(120, 600, 100, Z.sperm(130, 600, .8, { n: 5 }), "i7"));
// 8 two hot plates apart cool faster
panel("طبقين سخنين… لو بعدتهم يبردوا أسرع", Z.plates(320, 470, 1.08, { apart: 1 }));
// 9 the veins: right on a slant, left at 90°
panel("الشمال بيدخل وريد الكلية بزاوية قايمة", Z.veins(320, 400, 1.05, { flow: 1, angle: 1, slant: 1 }) + chip(130, 740, "يمين", "#6d6a64") + chip(500, 740, "شمال", "#bd552f") + lab(290, 560, 160, 620, "الوريد الكبير", "#4a6f8a") + lab(444, 600, 520, 620, "وريد الخصية", "#bd552f") + lab(500, 330, 520, 160, "الكلية", "#5e653a"));
// 10 kinked hose
panel("زي خرطوم متني", Z.hose(340, 420, 1.0, { kink: 1 }));
// 11 varicocele on the left, 90%
panel("٩٠٪ من الدوالي في الشمال", Z.pair(320, 520, 1.05, { tags: 1, swell: 1, flow: 1 }) + chip(150, 330, "دوالي الخصية", "#6b5aa0") + '<text x="150" y="250" text-anchor="middle" style="font:800 64px \'Noto Serif\';fill:#bd552f">90%</text>');
// 12 cold pulls up, heat lets down
panel("البرد بيشدّهم لفوق… والحر بيرخيهم", Z.pair(170, 470, .66, { sac: 1, crem: 1 }) + Z.pair(470, 470, .66, { sac: 1, relax: 1 }) + Z.snow(70, 360, .9) + Z.sun(575, 360, .9) + arrowV(170, 700, 640, "#4a6f8a") + arrowV(470, 640, 700, "#bd552f"));
// 13 the Greek statue
panel("النحاتين الإغريق لاحظوا ده", Z.statue(300, 380, .95) + chip(320, 60, "من أكتر من ٢٠٠٠ سنة", "#5e653a"));
// 14 check yourself, see a doctor
var doc = PERSON.front({ x: 440, y: 420, s: 1.15, outfit: "doctor", face: { mouth: "smile", look: [-.5, 0] }, head: { turn: -.3 } });
var pt = PERSON.front({ x: 180, y: 420, s: 1.15, outfit: "casual", face: { mouth: "neutral", brows: "worried", look: [.5, 0] }, head: { turn: .3 } });
panel("افحص نفسك… وروح لدكتور", pt.svg + doc.svg + '<rect x="70" y="20" width="500" height="150" rx="12" fill="#fbf8f1" stroke="#2a2016" stroke-width="2"/>' + ["كتلة", "تقل", "ورم مفاجئ"].map(function (s, i) { return '<rect x="' + (470 - i * 150) + '" y="70" width="30" height="30" rx="5" fill="#fff" stroke="#2a2016" stroke-width="2"/><path d="M' + (476 - i * 150) + ' 86 l7 8 l14 -18" stroke="#bd552f" stroke-width="4" fill="none"/><text x="' + (462 - i * 150) + '" y="95" text-anchor="end" style="font:800 22px \'Noto Sans Arabic\';fill:#2a2016">' + s + '</text>'; }).join(""));
