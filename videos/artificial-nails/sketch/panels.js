// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var C2 = { RED: "#c3203a", GREEN: "#4f8a3a", PURPLE: "#7a56a0", TEAL: "#4f8a7a", PINK: "#b25a5f", BONE: "#8a6a3a" };
// map a point of the finger section (local units) into the panel
function M(X, Y, S, lx, ly) { return [X + lx * S, Y + ly * S]; }
function L(X, Y, S, lx, ly, px, py, txt, col) { var p = M(X, Y, S, lx, ly); return lab(p[0], p[1], px, py, txt, col); }
var SX = 215, SY = 380, SS = 1.32;            // the nail close-up (no acrylic)
var AX = 150, AY = 400, AS = 1.1;             // with an acrylic tip
// 1 hook: a hand with long red acrylic nails
panel("لو بتركّبي ضوافر صناعي…", Z.handBack(320, 470, 1.6, { nails: "acrylic", ring: 1 }));
// 2 after removal: thin, peeling, ridged natural nails
panel("رقيقة زي الورقة… وبتتقصف", Z.handBack(190, 560, 1.15, { nails: "damaged", ring: 1 }) + '<circle cx="450" cy="250" r="165" fill="#eee5d0" stroke="#2a2016" stroke-width="3"/><clipPath id="p2"><circle cx="450" cy="250" r="162"/></clipPath><g clip-path="url(#p2)">' + Z.tipTop(450, 330, 1.25, { damage: 1 }) + '</g>' + Z.line([[300, 320], [236, 360]], "#2a2016", 1.6) + chip(450, 450, "بتتقشّر وبتتقصف", C2.RED));
// 3 the rule: the nail you see is dead keratin
panel("الضفر اللي إنتي شايفاه ده ميّت", Z.tipTop(320, 430, 1.75) + lab(330, 260, 470, 110, "خلايا ميتة", "#6d6a64") + lab(250, 470, 130, 620, "مبيصلّحش نفسه", C2.RED));
// 4 the nail in layers, cut lengthways
panel("طبقات رفيعة من الكيراتين", Z.fingerCut(SX, SY, SS, { layers: 6 }) + L(SX, SY, SS, 150, -18, 430, 150, "طبقات كيراتين", C.ORANGE) + L(SX, SY, SS, -80, 30, 110, 610, "منطقة النمو", "#c0394f") + L(SX, SY, SS, 200, 22, 520, 560, "سرير الضفر", C2.PINK) + L(SX, SY, SS, 60, 100, 330, 690, "العضمة", C2.BONE) + L(SX, SY, SS, 296, -10, 560, 250, "الضفر", C.OLIVE));
// 5 the ream of paper analogy
panel("زي رزمة ورق", Z.ream(300, 560, 1.35, { n: 22 }) + chip(320, 140, "طبقات لازقة في بعض", C.OLIVE));
// 6 filing: the buffer on the nail, dust
panel("بيبردوا وش ضفرك عشان يبقى خشن", Z.tipTop(320, 520, 1.5, { filed: 1 }) + Z.buffer(330 + 20 * Math.sin(window.__t * 6), 300, 1.25, -6) + (function () { var d = ""; for (var i = 0; i < 30; i++) d += '<circle cx="' + (230 + Z.rnd(i) * 200) + '" cy="' + (220 + Z.rnd(i * 3) * 120) + '" r="' + (1.5 + Z.rnd(i * 5) * 2.5) + '" fill="#f0d7cf" stroke="#b98580" stroke-width=".6"/>'; return d; })() + chip(500, 140, "برد السطح", C.ORANGE));
// 7 the section: top worn rough, a layer gone
panel("كل مرة بيتشال جزء من الرزمة", Z.fingerCut(SX, SY, SS, { layers: 6, filed: 1, thin: .35, dust: 1 }) + Z.buffer(420, 250, .9, -4) + chip(130, 130, "سطح خشن", C.ORANGE) + L(SX, SY, SS, 150, -28, 300, 620, "طبقة اتشالت", C2.RED));
// 8 repeated: thinner and weaker, with a crack
panel("الضفر يرفع، ويضعف، ويتقشّر", Z.fingerCut(SX, SY, SS, { layers: 6, thin: .85, filed: .6, crack: 1 }) + chip(130, 130, "×٣ تركيبات", "#6d6a64") + chip(430, 640, "أضعف وأسهل يتكسر", C2.RED) +
  '<g transform="translate(560 190)"><rect x="-14" y="-90" width="28" height="180" rx="14" fill="#fbf8f1" stroke="#2a2016" stroke-width="2.4"/><rect x="-8" y="40" width="16" height="44" rx="8" fill="' + C2.TEAL + '"/><text x="0" y="118" text-anchor="middle" style="font:800 18px \'Noto Sans Arabic\';fill:#2a2016">السُمك</text></g>');
// 9 acrylic bonded on top
panel("المادة تلزق في الضفر", Z.fingerCut(AX, AY, AS, { layers: 6, thin: .3, filed: .6, acr: 1 }) + L(AX, AY, AS, 380, -10, 470, 200, "الضفر الصناعي", C2.RED) + L(AX, AY, AS, 150, -20, 220, 640, "ضفرك الحقيقي", C2.PINK));
// 10 cliffhanger: it starts lifting
panel("الأخطر… لما الصناعي يفك", Z.fingerCut(AX, AY, AS, { layers: 6, thin: .3, acr: 1, lift: .55 }) + '<circle cx="470" cy="200" r="34" fill="' + C2.RED + '"/><text x="470" y="218" text-anchor="middle" style="font:900 44px \'Noto Serif\';fill:#fff">!</text>' + chip(470, 640, "بيفك", C2.RED));
// 11 the link-in-bio hook (shared stage)
panel("دوسي على اللينك اللي في البايو", LINKHOOK.frame(Z.fingerCut(AX, AY, AS, { acr: 1, lift: .55 }), 2.6, { phase: "in" }));
// 12 the gap traps water
panel("الفراغ ده بيحبس الرطوبة", Z.fingerCut(60, 430, 1.45, { layers: 6, thin: .3, acr: 1, lift: .7, water: 1 }) + L(60, 430, 1.45, 260, -50, 470, 150, "رطوبة", C.BLUE) + L(60, 430, 1.45, 200, -44, 200, 150, "فراغ", "#6d6a64"));
// 13 bacteria and fungi
panel("بيئة حلوة للبكتيريا والفطريات", Z.fingerCut(60, 500, 1.45, { layers: 6, thin: .3, acr: 1, lift: .7, water: 1, germs: 1, fungi: 1 }) + Z.colony(430, 200, 140, { fungi: 1 }) + Z.line([M(60, 500, 1.45, 240, -48), [400, 336]], "#2a2016", 1.6) + chip(160, 120, "بكتيريا", C2.GREEN) + chip(160, 180, "فطريات", C2.PURPLE));
// 14 acetone soak
panel("الأسيتون…", Z.soak(300, 500, 1.35));
// 15 dry nail and skin after acetone
panel("بينشّف الضفر والجلد اللي حواليه", Z.tipTop(320, 470, 1.65, { dry: 1 }) + chip(470, 150, "جفاف مؤقت", C2.BONE));
// 16 forced removal tears the top layers
panel("لو شدّيتيه بالعافية…", Z.fingerCut(AX, 480, AS, { layers: 6, thin: .2, acr: 1, peel: .8 }) + Z.tweezers(470 + 61 * 1.4, 356 - 18 * 1.4, 1.4, 165, { k: 1 }) + L(AX, 480, AS, 150, -60, 200, 170, "طبقات اتقلعت", C2.RED) + L(AX, 480, AS, 150, -22, 260, 680, "سطح مجروح", C2.PINK));
// 17 the sticker analogy
panel("زي لزقة تشيليها من على الحيطة", Z.sticker(300, 470, 1.05) + chip(470, 690, "بتاخد الدهان معاها", C.BLUE));
// 18 regrowth from the matrix
panel("الضفر الجديد بيطلع من تحت الجلد", Z.fingerCut(SX, SY, SS, { layers: 6, grow: 1 }) + Z.arrow([M(SX, SY, SS, 0, -60), M(SX, SY, SS, 140, -82), M(SX, SY, SS, 260, -80)], "#c0394f", 6) + L(SX, SY, SS, -80, 30, 110, 610, "منطقة النمو", "#c0394f") + chip(470, 150, "٤–٦ شهور", C.OLIVE));
// 19 myth: the nail gets what it needs from the blood
panel("الضفر مبيتنفّسش… غذاه من الدم", Z.fingerCut(SX, SY, SS, { layers: 6, blood: 1 }) + L(SX, SY, SS, 60, 32, 300, 650, "أوعية دموية", "#c0394f") +
  '<g transform="translate(470 160)"><circle r="56" fill="#dbe9f2" stroke="#2a2016" stroke-width="2.4"/><text x="0" y="14" text-anchor="middle" style="font:800 40px \'Noto Sans\';fill:#4a6f8a">O<tspan font-size="22" dy="8">2</tspan></text><path d="M-46 -46 L46 46" stroke="#c0392b" stroke-width="8" stroke-linecap="round"/></g>' + chip(470, 250, "مش من الهوا", "#6d6a64"));
// 20 tips
panel("سيبي راحة… متبرديش زيادة… متشيليهوش بالعافية", Z.handBack(320, 590, 1.05, { nails: "natural", ring: 1 }) + Z.G("translate(320 120) scale(.82) translate(-320 -120)", Z.tipIcon(120, 120, "cal", "راحة بين التركيب", C2.TEAL) + Z.tipIcon(320, 120, "file", "متبرديش زيادة", "#c97a86") + Z.tipIcon(520, 120, "force", "متشيليهوش بالعافية", C2.RED)) + chip(470, 300, "ضفر سليم ✓", C2.GREEN));
// 21 odd fact: green spot under the acrylic
panel("بقعة خضرا تحت الصناعي… بكتيريا", Z.tipTop(210, 590, 1.2, { acr: 1, len: 140, green: 1, acrCol: "rgba(236,170,175,.55)" }) + Z.colony(470, 220, 130) + Z.line([[226, 540], [380, 320]], "#2a2016", 1.6) + chip(470, 400, "مش صبغة", C2.GREEN));
