// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
// the woman (shared person kit), ironing the hair on her right side; iron upright, plates clamped on the hair
function woman(o, iron) { o = o || {}; var r = PERSON.front(Object.assign({ x: 320, y: 880, s: 2.8, outfit: { base: "womanCasual", hairStyle: o.hs || "straight" }, legs: "stand",
  arms: [{ to: [222, 560], bend: -1, hand: "fist" }, { to: [425, 880], bend: 1, hand: "relaxed" }], face: { mouth: "smile", look: [-.35, .1] }, head: { tilt: 3 } }, o));
  return r.svg + (iron === false ? "" : rotI(Z.flatIron(222, 640, .38, { glow: 1, steam: o.steam }), -90, 222, 640)); }
function rotI(svg, a, x, y) { return '<g transform="rotate(' + a + ' ' + x + ' ' + y + ')">' + svg + '</g>'; }
function lens(cx, cy, r, inner, fromX, fromY) { var id = "ln" + (N * 100 + cx); return (fromX != null ? Z.line([[fromX, fromY], [cx, cy]], "#2a2016", 1.6) : "") + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 4) + '" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function boom(txt, x, y, sz, col) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font:900 ' + (sz || 54) + 'px \'Noto Sans Arabic\';fill:' + (col || "#bd552f") + ';paint-order:stroke;stroke:#fbf8f1;stroke-width:8px">' + txt + '</text>'; }

// 1 hook: she irons her hair
panel("لو بتفردي شعرك بالمكواة كل يوم…", woman({}));
// 2 smooth, straight, shiny: the tress through the plates, straight above, wavy below
panel("ناعم ومفرود ولامع…", Z.tress(320, -20, 1.15, { cut: 400, frizz: 1 }) + Z.flatIron(330, 440, .72, { glow: 1, steam: 1 }) + lab(250, 200, 120, 120, "مفرود", C.OLIVE) + lab(360, 560, 520, 690, "لسه مموّج", "#6d6a64"));
// 3 the ends split, hair like straw
panel("الأطراف بتتقصف… زي القش", woman({ hs: "damaged", face: { mouth: "o", brows: "worried", look: [-.5, .4] }, arms: [{ to: [205, 880], bend: -1, hand: "relaxed" }, { to: [435, 880], bend: 1, hand: "relaxed" }] }, false) +
  lens(500, 210, 140, Z.tress(500, 40, .9, { dry: 1, ends: 1, frizz: 1, cut: -1 }), 280, 560) + lab(470, 300, 560, 400, "أطراف متقصفة", C.ORANGE));
// 4 part two: the lash curler episode, now the hair iron
panel("فاكرة فيديو مكبس الرموش؟ ده الجزء التاني", lens(320, 190, 150, Z.eyeFront(320, 220, .75, { curl: 1 }) + Z.curlerFront(320, 186, .75, { k: .6 })) + chip(320, 360, "الجزء 1: المكبس", "#6d6a64") +
  Z.flatIron(320, 520, .7, { glow: 1 }) + chip(320, 660, "الجزء 2: المكواة", C.ORANGE));
// 5 keratin: the hair cut open, the twisted rope inside
panel("الشعرة معمولة من الكيراتين… زي حبل مجدول", Z.lashCut(290, 290, 1.1) + lens(330, 590, 137, Z.rope(330, 590, 1.0, 320)) + Z.line([[400, 330], [420, 456]], "#2a2016", 1.6) +
  lab(150, 230, 160, 110, "القشرة", C.OLIVE) + lab(395, 240, 420, 120, "الكيراتين", C.ORANGE) + lab(545, 290, 560, 420, "النخاع", "#6d6a64"));
// 6 bonds hold the strands — in curly hair the bundle sits bent
panel("ماسكة في بعض بروابط صغيرة", Z.keratin(320, 400, 1.0, { bend: .85 }) + lab(250, 343, 160, 600, "روابط صغيرة", C.BLUE) + chip(320, 90, "شعرة مموّجة", "#6d6a64"));
// 7 the iron: open, the plates heating, the hair laid in
panel("طب المكواة بتعمل إيه؟", Z.tress(170, -20, 1.0, { cut: -1, n: 34, w: 70 }) + Z.flatIron(320, 430, .82, { open: .8, glow: 1, temp: 200 }) +
  lab(240, 430, 230, 640, "ألواح سخنة", C.ORANGE) + lab(420, 455, 520, 600, "°200", "#bd552f") + lab(78, 440, 90, 200, "طرف عازل", "#6d6a64"));
// 8 heat opens the bonds → straight → cools and the new bonds lock
panel("السخونية بتفك الروابط… ولما تبرد تتقفل", chip(320, 52, "سخونية: الروابط بتتفك", C.ORANGE) + Z.keratin(320, 190, .85, { bend: .55, broken: .8 }) +
  Z.line([[320, 300], [320, 360]], "#bd552f", 5) + '<path d="M306 356 L320 380 L334 356 Z" fill="#bd552f"/>' +
  chip(320, 420, "تبرد: تتقفل مفرودة", C.BLUE) + Z.keratin(320, 590, .85, { broken: .55, reform: 1 }) + lab(300, 600, 470, 730, "رابطة جديدة", C.ORANGE));
// 9 like ironing a shirt
panel("زي ما بتكوي القميص بالظبط", Z.iron(320, 400, .86));
// 10 humidity: water opens the bonds, the frizz comes back
panel("أول ما الجو يرطب… يرجع يتكشكش", woman({ hs: "frizz", face: { mouth: "frown", brows: "worried", look: [.3, -.3] }, arms: [{ to: [205, 880], bend: -1, hand: "relaxed" }, { to: [435, 880], bend: 1, hand: "relaxed" }] }, false) +
  lens(500, 190, 120, Z.keratin(500, 190, .5, { broken: .8, water: 1 })) + chip(150, 120, "رطوبة", C.BLUE) + [0, 1, 2, 3, 4, 5].map(function (i) { return Z.drop(80 + i * 40, 200 + (i % 3) * 40, 7, "#8fbfdc"); }).join(""));
// 11 CTA
var PH = { x0: 173, y0: 103, x1: 467, y1: 677 }, HH = PERSON.handHold(PH, 1.1, { sleeve: "#e9d6c3" });
panel("دوسي على اللينك اللي في البايو", '<g filter="url(#lcblur)" opacity=".75">' + Z.flatIron(320, 400, .8, { glow: 1 }) + '</g><rect width="640" height="786" fill="#2a2016" opacity=".12"/>' +
  HH.back + Z.phone(320, 390, 1.15, { tap: .45 }) + HH.front + PERSON.handTap([240, 394], -2.1, .95, { sleeve: "#e9d6c3" }));
// 12 there's water inside the hair, even dry
panel("الشعرة جواها مية، حتى وهي ناشفة", Z.hairCut(320, 380, 1.0, { water: 1 }) + lab(200, 350, 140, 170, "مية", C.BLUE) + lab(330, 380 - 74, 460, 170, "القشرة", C.OLIVE) + lab(420, 380, 520, 600, "الكيراتين", C.ORANGE));
// 13 the iron 180–200, water boils at 100
panel("المكواة ١٨٠–٢٠٠ درجة… والمية بتغلي عند ١٠٠", Z.thermo(250, 480, .78, { t: 200 }) +
  '<rect x="300" y="' + (480 + .78 * (230 - 200 * 2.24)) + '" width="8" height="' + (.78 * 20 * 2.24) + '" fill="#bd552f"/>' + lab(310, 480 + .78 * (230 - 190 * 2.24), 480, 140, "المكواة: ١٨٠–٢٠٠ درجة", C.ORANGE) +
  lab(275, 480 + .78 * (230 - 100 * 2.24), 470, 420, "المية بتغلي: ١٠٠ درجة", C.BLUE) + Z.flatIron(490, 260, .3, { glow: 1 }));
// 14 the water boils into steam, trapped: bubbles swell the hair
panel("المية بتغلي وتتحول بخار… محبوس جوه", Z.hairCut(320, 380, 1.0, { water: 1, boil: .85 }) + Z.steamPuff(320, 260, 1.3, 4, .7) + lab(420, 390, 520, 600, "فقاعة بخار", C.ORANGE) + chip(320, 120, "١٠٠ درجة = بخار", C.BLUE));
// 15 like a popcorn kernel: water inside → steam → it bursts
panel("زي حباية الفشار", Z.kernel(170, 260, 1.05, { cut: 1, heat: 1 }) + lab(140, 252, 80, 440, "نقطة مية", C.BLUE) + Z.line([[270, 260], [360, 260]], "#bd552f", 5) + '<path d="M356 246 L380 260 L356 274 Z" fill="#bd552f"/>' +
  Z.kernel(490, 270, .95, { pop: 1 }) + boom("طَقّ!", 490, 120, 50) + Z.kernel(320, 650, .6, { cut: 1, heat: 1, pop: .3 }) + chip(320, 540, "البخار بيزق القشرة", "#6d6a64"));
// 16 full of holes like a sponge, snaps with a small pull
panel("مليانة خروم زي الإسفنجة… وتتكسر", Z.hairEnd(190, 220, .8, { holes: 1 }) + chip(190, 410, "تحت الميكروسكوب", "#6d6a64") + Z.hairCut(320, 600, .62, { boil: 1, snap: .7 }) + boom("طَق!", 470, 470, 48));
// 17 much worse when the hair is still wet
panel("أسوأ بكتير لو الشعر لسه مبلول", Z.tress(320, -20, 1.1, { wet: 1, cut: -1 }) + Z.flatIron(330, 380, .72, { glow: 1, steam: 1 }) + Z.steamPuff(250, 330, 1.7, 5, 1.2) + chip(150, 640, "شعر مبلول", C.BLUE));
// 18 the outer scales crack: dull and frizzy
panel("القشور بتتشرخ… والشعر يبهت ويتنفش", Z.cuticle(300, 250, .95, { damage: 0 }) + Z.cuticle(300, 560, .95, { damage: .7 }) + chip(560, 140, "سليمة", C.OLIVE) + chip(560, 450, "متشرخة", C.ORANGE));
// 19 the myth: the sizzle is water boiling inside your hair
panel("صوت التشششش = المية بتغلي جوه شعرك", Z.tress(320, -20, 1.0, { wet: 1, cut: -1 }) + Z.flatIron(320, 380, .85, { glow: 1, steam: 1 }) +
  Z.steamPuff(200, 330, .4, 6, 1.4) + Z.steamPuff(380, 330, 2.1, 6, 1.4) + boom("تشششش!", 320, 160, 70));
// 20 dead hair can't repair: cut the burnt part
panel("الحل الوحيد إنك تقصي الحتة دي", Z.tress(250, -20, 1.0, { cut: 900 }) + '<rect x="150" y="500" width="200" height="100" fill="#eee5d0" opacity="0"/>' + Z.tress(250, 470, .7, { dry: 1, ends: 1, frizz: 1, n: 30, L: 260 }).replace('<g', '<g opacity=".95"') +
  Z.scissors(390, 470, .85, { open: .35 }) + '<path d="M120 470 H560" stroke="#bd552f" stroke-width="3" stroke-dasharray="10 8"/>' + lab(300, 600, 460, 690, "الجزء المحروق", C.ORANGE));
// 21 recap: dry first, protectant, the lowest heat that works
panel("نشفي الأول، واقي حرارة، وأقل درجة", Z.spray(170, 430, .95, { spray: 1 }) + Z.flatIron(440, 620, .45, { temp: 150, glow: .5 }) + chip(440, 520, "أقل درجة", C.OLIVE) + chip(440, 150, "١ نشفي", C.BLUE) + chip(440, 240, "٢ واقي", C.BLUE) + chip(440, 330, "٣ حرارة أقل", C.BLUE));
// 22 the odd fact: hair soaks up to a third of its weight in water
panel("الشعرة تشرب مية لحد تلت وزنها", Z.scale(320, 230, .8, { wet: 0 }) + chip(320, 70, "ناشف", "#6d6a64") + Z.scale(320, 610, .8, { wet: 1 }) + chip(320, 450, "مبلول: +⅓", C.BLUE));
