// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var C2 = { RED: "#c3203a", GREEN: "#4f8a3a", TEAL: "#4f8a7a", PINK: "#b25a5f", BROWN: "#7a5233", GAS: "#6d6a64" };
var W1 = { base: "woman", colors: { shirt: "#26262b", shirtD: "#141417", hair: "#3b2416", hairL: "#7a5238" } };          // the client, in the black cape
var W2 = { base: "womanCasual", colors: { shirt: "#2c2c31", shirtD: "#18181c", pants: "#2a2d36", pantsD: "#1c1e24", hair: "#5b3a24", hairL: "#9a6c48" } };  // the stylist
function face(cx, cy, s, fc, of) { var hip = cy + 166 * s; return PERSON.front({ x: cx, y: hip, s: s, outfit: of || W1, face: fc, breath: .4 }).svg; }
function tears(cx, cy, s) { var t = window.__t || 0, out = ""; [-1, 1].forEach(function (sd, i) { var ex = cx + sd * 11 * s, ey = cy + 4 * s, k = (t * .5 + i * .4) % 1;
  out += '<path d="M' + ex + ' ' + ey + ' q' + (sd * 4) + ' ' + (30 * s * .1) + ' ' + (sd * 2) + ' ' + (60 * s * .1 + k * 40) + '" stroke="#bfe0f2" stroke-width="' + (1.4 * s) + '" fill="none" stroke-linecap="round" opacity=".85"/>' +
    '<path d="M' + (ex + sd * 2) + ' ' + (ey + 6 * s + k * 40) + ' c-6 10 -6 18 0 20 c6 -2 6 -10 0 -20 z" fill="#d8eefa" stroke="#4a6f8a" stroke-width="1.4"/>'; }); return out; }

// 1 hook: the salon, the client from behind, the iron gliding down a section, smoke curling up
panel("لو عملتي بروتين لشعرك…", Z.salonBack({ k: .45 }));

// 2 hook: straight, glossy hair down the back
panel("هتلاقيه ناعم ومفرود ولامع", (function () {
  var back = [[200, 130], [182, 230], [196, 330], [250, 380], [390, 380], [444, 330], [458, 230], [440, 130], [400, 76], [320, 60], [240, 76]];
  var head = [[220, 150], [232, 90], [272, 52], [320, 42], [368, 52], [408, 90], [420, 150], [412, 200], [370, 232], [320, 244], [270, 232], [228, 200]];
  return '<path d="' + Z.CR([[60, 800], [90, 650], [200, 600], [440, 600], [550, 650], [580, 800]], true) + '" fill="#e9d6c3" stroke="#2a2016" stroke-width="2.2"/>' + Z.vol([[60, 800], [90, 650], [200, 600], [440, 600], [550, 650], [580, 800]], 'khs') +
    Z.lock([[262, 120], [222, 300], [196, 560], [190, 820]], 110, 170, 150, { seed: 21, shine: [.2, .34], ragged: .03 }) +
    Z.lock([[378, 120], [418, 300], [444, 560], [450, 820]], 110, 170, 150, { seed: 22, shine: [.2, .34], ragged: .03 }) +
    Z.lock([[320, 140], [320, 420], [320, 830]], 200, 250, 260, { seed: 23, shine: [.12, .32], ragged: .02, sheen: .3 }) +
    Z.solid(head, "#3b2416", 2.2) + Z.clipTo(head, Z.lock([[320, 40], [320, 140], [320, 260]], 160, 240, 120, { seed: 24, shine: [.25, .6], ragged: 0, sheen: .4 })) +
    [[170, 250], [470, 420], [200, 560]].map(function (p, i) { var k = .6 + .4 * Math.sin((window.__t || 0) * 3 + i);
      return '<path d="M' + p[0] + ' ' + (p[1] - 18 * k) + ' L' + (p[0] + 5) + ' ' + (p[1] - 5) + ' L' + (p[0] + 18 * k) + ' ' + p[1] + ' L' + (p[0] + 5) + ' ' + (p[1] + 5) + ' L' + p[0] + ' ' + (p[1] + 18 * k) + ' L' + (p[0] - 5) + ' ' + (p[1] + 5) + ' L' + (p[0] - 18 * k) + ' ' + p[1] + ' L' + (p[0] - 5) + ' ' + (p[1] - 5) + ' Z" fill="#fff8e6" stroke="#c9a24a" stroke-width="1.2"/>'; }).join('');
})());

// 3 hook: her face in the smoke, eyes watering; the iron below
panel("الدخان اللي بيدمّع عينك… مش بخار مية", face(320, 290, 5.2, { eyes: .3, brows: "worried", mouth: "frown", look: [0, .1] }) + tears(320, 290, 5.2) +
  Z.G('translate(20 740) rotate(-12)', Z.flatIron(0, 0, .9, { hot: 1 })) + Z.smoke([[60, 700], [130, 690], [500, 640], [560, 630]], 560, { n: 10, drift: 10, op: .55 }) + Z.smoke([[250, 660], [380, 650]], 170, { n: 4, drift: 0, op: .45 }) + chip(500, 120, "مش مية!", C2.RED));

// 4 rule: above the skin the hair is dead
panel("الشعرة اللي برّه راسك ميّتة", Z.scalpCut(40, 60, 1, { dead: 1 }) + lab(330, 150, 470, 110, "ميّتة", C2.GAS) + lab(170, 520, 130, 720, "حيّة: البصيلة", C2.RED) + lab(320, 380, 520, 420, "فروة الراس", C2.PINK));

// 5 the hair inside: cuticle, cortex of keratin, medulla — and the rope
panel("سلاسل بروتين اسمه الكيراتين… زي الحبل", Z.lashCut(290, 230, 1.18) + lab(150, 200, 130, 90, "القشور", "#5e653a") + lab(400, 230, 470, 90, "الكيراتين", "#bd552f") +
  '<circle cx="320" cy="560" r="170" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="r5"><circle cx="320" cy="560" r="167"/></clipPath><g clip-path="url(#r5)">' + Z.rope(320, 560, 1.4, 420) + '</g>' + Z.line([[430, 260], [360, 400]], "#2a2016", 1.6));

// 6 the bonds decide straight or curly
panel("ماسكة في بعض بروابط… ناعم ولا كيرلي", Z.keratin(320, 260, 1.1) + lab(232, 222, 130, 90, "رابطة قوية", "#9a7a1a") + lab(150, 262, 520, 90, "روابط ضعيفة", "#4a6f8a") +
  Z.strand(60, 560, .5, { wave: 0, L: 480 }) + Z.strand(360, 560, .5, { wave: .9, L: 480 }) + chip(180, 660, "ناعم", "#2a2016") + chip(480, 660, "كيرلي", "#2a2016"));

// 7 the cuticle's scales — roof tiles
panel("قشور راكبة فوق بعض، زي قرميد السقف", Z.cuticle(320, 230, .78) + lab(330, 230, 500, 100, "القشور", "#5e653a") +
  '<circle cx="320" cy="570" r="175" fill="#bfe0f2" stroke="#2a2016" stroke-width="3"/><clipPath id="r7"><circle cx="320" cy="570" r="172"/></clipPath><g clip-path="url(#r7)">' + Z.roof(120, 410, 1) + '</g>');

// 8 the blow dryer opens the weak bonds and the hair lies straight
panel("السشوار… الحرارة بتفك الروابط الضعيفة", Z.blowDryer(350, 600, .72, -90, { air: 1 }) + Z.strand(10, 640, .5, { wave: .12, L: 520, R: 26 }) +
  '<circle cx="250" cy="230" r="160" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="r8"><circle cx="250" cy="230" r="157"/></clipPath><g clip-path="url(#r8)">' + Z.keratin(250, 230, .8, { broken: .8 }) + '</g>' + chip(250, 420, "الروابط الضعيفة اتفكّت", "#4a6f8a"));

// 9 humidity: the bonds close again and the hair frizzes back
panel("أول ما الشعر يشم رطوبة… يتكرمش تاني", Z.strand(40, 520, .95, { wave: .9, L: 600, R: 20, frizz: .3 }) +
  [[120, 380], [260, 330], [430, 360], [540, 430], [90, 650], [330, 690], [520, 650]].map(function (p, i) { return KH.drop ? KH.drop(p[0], p[1] + 8 * Math.sin((window.__t || 0) * 2 + i), 11, "#8fc4e6") : ""; }).join('') +
  '<circle cx="320" cy="180" r="140" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="r9"><circle cx="320" cy="180" r="137"/></clipPath><g clip-path="url(#r9)">' + Z.keratin(320, 180, .7, { broken: .6, water: 1 }) + '</g>' + chip(320, 350, "رطوبة", "#4a6f8a"));

// 10 the cliffhanger: how does keratin lock it?
panel("طب بيقفلها إزاي؟ هنا بقى السر…", Z.keratin(320, 330, 1.1, { bend: 0 }) + '<text x="320" y="640" text-anchor="middle" style="font:900 200px \'Noto Serif\';fill:#bd552f;opacity:.9">?</text>');

// 11 link in bio
panel("دوسي على اللينك اللي في البايو", LINKHOOK.frame(Z.keratin(320, 330, 1.1), 2.6, { phase: "in" }));

// 12 the cream: formaldehyde (or a formaldehyde-releaser)
panel("فيها مادة اسمها الفورمالدهيد", Z.bowl(220, 560, 1) + Z.bottle(500, 470, .9) + Z.molecule(250, 230, 2.2, -10) +
  lab(250, 230, 120, 90, "كربون", "#3d3f46") + lab(355, 230, 500, 100, "أكسجين", C2.RED) + chip(250, 380, "فورمالدهيد", C2.RED));

// 13 the iron at 230 degrees on a section
panel("المكواة بتسخّن الشعرة لميتين وتلاتين درجة", Z.lock([[320, -20], [320, 400], [320, 820]], 160, 200, 170, { seed: 5, shine: [.6, .8], ragged: .03, sheen: .3 }) +
  Z.G('translate(70 420) rotate(-4)', Z.flatIron(0, 0, .95, { hot: 1, temp: "230°" })) + Z.smoke([[160, 370], [260, 360], [360, 360], [450, 370]], 360, { n: 10, drift: 20 }) + chip(520, 120, "٢٣٠ درجة", C2.RED));

// 14 formaldehyde ties the chains while they are straight
panel("الفورمالدهيد يربط سلاسل الكيراتين وهي مفرودة", Z.keratinFix(320, 330, 1.1, { fix: 1 }) + lab(320 - 200 * 1.1 + 12, 330 - 35 * 1.1, 150, 120, "غُرزة", "#bd552f") + chip(320, 600, "اتقفلت على الشكل المفرود", "#2a2016"));

// 15 like stitches holding an ironed cloth
panel("زي غُرز خياطة بتثبّت القماشة وهي مكويّة", Z.fabric(60, 220, 1) + lab(206, 371, 150, 640, "غرز", "#bd552f") + chip(320, 140, "مكويّة… والغرز ماسكاها", "#2a2016"));

// 16 the keratin in the cream: only a coat on the scales
panel("الكيراتين اللي في الكريم؟ مجرد طبقة بتغلّف القشور", Z.coatCut(320, 360, .76) + lab(320, 280, 460, 140, "طبقة كيراتين بتلمّع", "#c9a24a") + lab(200, 400, 170, 620, "القشور زي ما هي", C2.BROWN));

// 17 heat lifts formaldehyde into the air
panel("الحرارة بتطيّر الفورمالدهيد في الهوا", Z.lock([[320, 500], [320, 650], [320, 820]], 160, 190, 140, { seed: 9, ragged: .03 }) + Z.G('translate(70 560) rotate(-4)', Z.flatIron(0, 0, .95, { hot: 1 })) +
  Z.gas(110, 90, 420, 400, 14, { s: .5 }) + chip(320, 70, "غاز", C2.GAS));

// 18 into her eyes, nose and chest — and the stylist's too
panel("فيدخل عينك ومناخيرك وصدرك، إنتي واللي بتعملك", (function () {
  var cl = PERSON.front({ x: 210, y: 900, s: 2.1, outfit: W1, face: { eyes: .35, brows: "worried", mouth: "frown" }, head: { turn: .2 }, arms: [{ rel: [10, 140], hand: "relaxed" }, { rel: [-10, 140], hand: "relaxed" }] });
  var st = PERSON.front({ x: 470, y: 800, s: 1.9, outfit: W2, face: { eyes: .4, brows: "worried", mouth: "frown" }, head: { turn: -.5 }, arms: [{ to: [330, 470], hand: "fist" }, { rel: [0, 150], hand: "relaxed" }] });
  var h1 = cl.joints.head, h2 = st.joints.head;
  return st.svg + cl.svg + Z.G('translate(318 470) rotate(-70)', Z.flatIron(-40, 0, .42, { hot: 1 })) + Z.gas(150, 150, 380, 300, 12, { s: .34, haze: .75 }) +
    lab(h1[0] - 20, h1[1] + 2, 80, 150, "عين", "#4a6f8a") + lab(h1[0], h1[1] + 22, 80, 360, "مناخير", "#4a6f8a") + lab(h1[0] + 10, h1[1] + 170, 90, 560, "صدر", "#4a6f8a") + chip(h2[0] + 40, h2[1] - 90, "والكوافيرة", "#2a2016");
})());

// 19 classed as a carcinogen
panel("متصنّف مادة مسرطنة، لو اتعرّضله كتير", Z.hazard(320, 300, 1.3) + Z.molecule(320, 560, 1.6, 0) + chip(320, 700, "مسرطن مع التعرّض الكتير", C2.RED));

// 20 "formaldehyde free": the iron's heat still lets it out
panel("«خالي من الفورمالدهيد»… لأ", Z.bottle(200, 300, 1, { free: 1 }) + '<path d="M120 380 L280 520 M280 380 L120 520" stroke="#c3203a" stroke-width="14" stroke-linecap="round" opacity=".85"/>' +
  Z.G('translate(330 640) rotate(-90)', Z.flatIron(0, 0, .55, { hot: 1 })) + Z.gas(360, 120, 240, 360, 8, { s: .45 }) + chip(480, 560, "بيطلّعه مع السخونية", C2.RED));

// 21 months later: the new hair grows out with its own wave
panel("والشعر الجديد يطلع على طبيعته", Z.scalpCut(40, 120, 1, { regrow: .35 }) + lab(160, 340, 120, 110, "جديد على طبيعته", C2.BROWN) + lab(330, 220, 500, 120, "المفرود", "#bd552f"));

// 22 heat after heat: dry, cracked, split ends
panel("الشعرة تنشف وتبقى أسهل تتقصّف", Z.strand(30, 300, .95, { L: 520, R: 26, dry: 1, frizz: .5, split: 1 }) + lab(520, 300, 500, 140, "طرف متقصّف", C2.RED) + lab(200, 300, 160, 500, "ناشفة ومشرّخة", C2.BROWN));

// 23 the recap: open air, away from the scalp, months between sessions
panel("مكان مفتوح، بعيد عن فروة راسك، وشهور بين الجلسات", Z.tip("window", 160, 200, 1, "مكان مفتوح", C2.TEAL) + Z.tip("gap", 480, 200, 1, "بعيد عن فروة الراس", "#bd552f") + Z.tip("cal", 320, 520, 1, "شهور بين الجلسات", C2.RED));

// 24 the odd fact: formalin preserves specimens
panel("هو اللي بيحفظوا بيه الجثث في المعامل", Z.jar(320, 330, 1.25) + Z.molecule(520, 120, 1, 20));
