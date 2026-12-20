// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var C2 = { RED: "#c3203a", GREEN: "#4f8a3a", TEAL: "#2f8a8a", PINK: "#b25a5f", BROWN: "#7a5233", GAS: "#6d6a64", BLUE: "#4a6f8a", OR: "#bd552f", OL: "#5e653a", VIO: "#7a3e72" };
var WOM = { base: "womanCasual", colors: { shirt: "#24303d", shirtD: "#141c26", hair: "#2a1a12", hairL: "#6a4430", lip: "#b14a55" } };
function ring(cx, cy, r, inner, col) { var id = "rg" + Math.round(cx * 7 + cy * 3 + r); return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#eee5d0" stroke="' + (col || "#2a2016") + '" stroke-width="4"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + (r - 3) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function woman(cx, cy, s, face, arms, head) { return PERSON.front({ x: cx, y: cy + 166 * s, s: s, outfit: WOM, face: face, arms: arms, head: head || {}, breath: .5 }); }

// 1 hook: she lights the cigarette
panel("لو بتشربي سيجارة واحدة في اليوم…", SW.hookScene({}).svg);

// 2 one cigarette does a third of the pack's harm to the heart
panel("…بتعمل في قلبك تلت ضرر العلبة كلها", SW.heart(320, 300, .7, {}) + SW.cigarette(40, 640, .62, -6, { L: 300 }) + SW.pack(440, 770, .85, { n: 19 }) +
  chip(150, 590, "سيجارة واحدة", C2.OR) + chip(520, 480, "= ⅓ ضرر العلبة", C2.RED) + lab(330, 260, 120, 90, "القلب", C2.RED));

// 3 not just the heart: skin, ovaries, bones
panel("ومش قلبك بس… بشرتك، ومبايضك، وعضمك", ring(170, 200, 140, SW.heart(170, 200, .4, {})) + ring(470, 200, 140, SW.skinBlock(345, 140, .62, {})) +
  ring(170, 540, 140, SW.uterus(170, 560, .55, {})) + ring(470, 540, 140, SW.femur(460, 560, .75, {})) +
  chip(170, 360, "القلب", C2.RED) + chip(470, 360, "البشرة", C2.PINK) + chip(170, 700, "المبايض", C2.VIO) + chip(470, 700, "العضم", C2.BROWN));

// 5 the moment she lights it: the ember catches
panel("طب إيه اللي بيحصل في جسمك أول ما تولّعيها؟", SW.cigarette(-60, 300, 2.1, 0, { L: 230, w: 22, ash: 4, puff: 1 }) + SW.lighter(456 - 18 * 1.5, 340 + 202 * 1.5, 1.5, 0, {}) +
  SW.smokeUp([[430, 290]], 280, { n: 6, op: .6 }) + lab(432, 300, 520, 110, "الجمرة", C2.OR) + lab(60, 300, 120, 160, "الفلتر", C2.BROWN) + lab(250, 300, 300, 160, "الورق", C2.GAS));

// 6 nicotine reaches the brain in 10 seconds, dopamine: relief
panel("في ١٠ ثواني النيكوتين بيوصل مخك… الدوبامين", SW.brain(320, 360, .95, { glow: 1, nic: 1 }) + chip(130, 90, "١٠ ثواني", C2.OR) + lab(320, 360, 500, 110, "الدوبامين", "#c9a24a") + lab(390, 560, 520, 660, "النيكوتين", C2.GAS));

// 7 the arteries narrow, the heart races
panel("الشرايين بتضيق، وقلبك يدق أسرع", SW.artery(320, 240, .95, { narrow: .8 }) + SW.heart(320, 560, .5, { fast: 1 }) + lab(320, 200, 470, 90, "الشريان بيضيق", C2.RED) + chip(140, 700, "دقات أسرع", C2.OR));

// 8 carbon monoxide grabs the blood 200 times harder than oxygen
panel("أول أكسيد الكربون… أقوى من الأكسجين ٢٠٠ مرة", SW.rbc(320, 330, 1.7, { co: 6, o2: 3 }) + SW.co(160, 630, 2.4) + SW.o2(470, 630, 2.4) +
  chip(160, 700, "أول أكسيد الكربون CO", "#2e2b2a") + chip(470, 700, "أكسجين O₂", C2.RED) + chip(320, 90, "× ٢٠٠", C2.OR) + lab(250, 300, 120, 160, "كرة دم حمرا", C2.RED));

// 9 like someone taking your seat on the bus
panel("زي حد قعد مكانك في الأتوبيس… والأكسجين واقف", SW.busSeat(260, 640, 1.05, {}));

// 10 short of breath on the stairs, dull skin, stained teeth
panel("بتنهجي على السلم، وبشرتك باهتة، وسنانك تتغير", SW.stairs(-20, 770, 1.05, 8) +
  woman(320, 230, 3.2, { eyes: .7, mouth: "open", brows: "worried" }, [{ to: [300, 420], bend: 1, hand: "flat" }, { to: [470, 560], bend: -1, hand: "relaxed" }], { tilt: 4 }).svg +
  ring(110, 120, 80, SW.lipsClose(110, 130, .5, { damage: .3 }) + '<rect x="70" y="128" width="80" height="12" fill="#e8d9a0" stroke="#2a2016" stroke-width="1.4" rx="3"/>' + [80, 96, 112, 128].map(function (x) { return '<path d="M' + (x + 8) + ' 128 v12" stroke="#b5a060" stroke-width="1.4"/>'; }).join(''), C2.BROWN) +
  chip(110, 225, "سنان صفرا", C2.BROWN) + chip(520, 120, "نَفَس قصير", C2.BLUE));

// 11 link in bio
panel("دوسي على اللينك اللي في البايو", LINKHOOK.frame(SW.lungs(320, 380, .95, {}), 2.6, { phase: "in" }));

// 13 smoke breaks the collagen: early wrinkles round the mouth
panel("الجلد السليم: كولاجين متماسك", SW.skinBlock(110, 250, 1.25, { damage: 0 }) + lab(230, 470, 140, 690, "الكولاجين", C2.VIO) + lab(210, 330, 120, 160, "البشرة", C2.PINK) + lab(450, 560, 520, 700, "الدهون", C2.BROWN) + lab(345, 395, 540, 150, "بصيلة الشعر", C2.BROWN));
panel("الدخان بيكسّر الكولاجين… والتجاعيد تظهر بدري", SW.skinBlock(110, 250, 1.25, { damage: 1 }) + lab(230, 470, 140, 690, "كولاجين مكسّر", C2.VIO) + lab(335, 245, 520, 120, "تجعيدة", C2.PINK));
panel("شفايف سليمة", SW.lipsClose(320, 420, 1.4, { damage: 0 }));
panel("حوالين البُق: خطوط المدخنين", SW.lipsClose(320, 420, 1.4, { damage: 1 }) + chip(320, 720, "حوالين البُق", C2.PINK));

// 14 the eggs: harder to get pregnant, menopause 1–2 years early
panel("بيأذي البويضات… والدورة تنقطع بدري", SW.uterus(320, 360, 1.0, { damage: 1 }) + lab(530, 360, 520, 600, "بويضات أقل", C2.VIO) + lab(315, 260, 140, 620, "الرحم", C2.PINK) + chip(320, 720, "سنة لسنتين بدري", C2.RED));

// 15 the bone thins: brittle after menopause
panel("العضم يبقى هش وسهل يتكسر", SW.femur(150, 360, 1.0, {}) + SW.femur(430, 360, 1.0, { porous: 1, crack: 1 }) + chip(200, 720, "عضم سليم", C2.OL) + chip(470, 720, "عضم هش", C2.RED));

// 16 lung cancer ×25, cervical cancer ×2
panel("سرطان الرئة ٢٥ ضعف… وعنق الرحم الضعف", SW.lungs(320, 330, 1.05, { tumor: 1, dark: .4 }) + ring(500, 640, 110, SW.uterus(500, 580, .55, {}), C2.VIO) +
  lab(242, 398, 100, 110, "ورم", C2.RED) + chip(150, 640, "× ٢٥", C2.RED) + chip(500, 770 - 12, "عنق الرحم × ٢", C2.VIO));

// 17 the pill after 35: clots
panel("حبوب منع الحمل بعد ٣٥… والجلطات", SW.pills(200, 200, 1.1, {}) + SW.clot(320, 520, .95, {}) + lab(320, 520, 480, 380, "جلطة", C2.RED) + chip(470, 120, "+ ٣٥ سنة", C2.OR));

// 18 slim cigarettes: same poisons
panel("السجاير الرفيعة أخف؟ لأ… نفس السموم", SW.slimVsRegular(330, 330, 1.18) + chip(150, 520, "نيكوتين", C2.GAS) + chip(320, 580, "قطران", "#3a2e2a") + chip(490, 520, "أول أكسيد الكربون", "#2e2b2a") +
  '<text x="320" y="200" text-anchor="middle" style="font:900 60px \'Noto Sans Arabic\';fill:#c3203a">=</text>');

// 19 shisha: an hour = the smoke of 100 cigarettes
panel("ساعة شيشة = دخان قد ١٠٠ سيجارة", SW.hookah(190, 400, 1.15, {}) + (function () { var o = ""; for (var i = 0; i < 100; i++) { var x = 372 + (i % 5) * 50, y = 110 + Math.floor(i / 5) * 28; o += '<rect x="' + x + '" y="' + y + '" width="44" height="12" rx="2" fill="url(#swPaper)" stroke="#2a2016" stroke-width="1.2"/><rect x="' + x + '" y="' + y + '" width="13" height="12" rx="2" fill="url(#swCork)" stroke="#2a2016" stroke-width="1.2"/>'; } return o; })() + chip(480, 740, "= ١٠٠ سيجارة", C2.RED) + chip(190, 740, "ساعة", C2.OR));

// 20 it calms the stress that nicotine itself made
panel("بتهدّي التوتر اللي النيكوتين نفسه عمله", SW.nicChart(60, 200, 1.0, {}) + chip(170, 620, "النيكوتين في الدم", C2.BLUE) + chip(460, 620, "التوتر", C2.RED));

// 22 pick a day, tell someone close
panel("حددي يوم… وقولي لحد قريب منك", SW.calendar(320, 400, 1.2, {}) + chip(320, 720, "يوم البطلان", C2.RED));

// 23 know the triggers: after food, with tea, when upset
panel("بعد الأكل، مع الشاي، وإنتي متضايقة", ring(160, 220, 130, SW.plate(160, 240, .8)) + ring(480, 220, 130, SW.teaGlass(480, 300, .8)) +
  ring(320, 560, 150, woman(320, 600, 2.4, { eyes: .8, brows: "angry", mouth: "frown" }, null, { tilt: -6 }).svg) + chip(160, 370, "بعد الأكل", C2.OR) + chip(480, 370, "مع الشاي", C2.BROWN) + chip(320, 735, "متضايقة", C2.RED));

// 24 the craving comes like a wave and passes in a few minutes
panel("الرغبة زي الموجة… وبتعدّي في كام دقيقة", SW.wave(60, 120, 1.0, {}) + SW.waterGlass(470, 700, 1.1) + chip(200, 440, "كام دقيقة", C2.BLUE) + chip(470, 470, "اشربي مية", C2.BLUE));

// 25 patches and gum, with a doctor
panel("لزقات أو لبان النيكوتين… مع دكتور", SW.patchArm(320, 280, .95) + SW.gum(320, 580, 1.2) + chip(320, 720, "مع دكتور", C2.BLUE));

// 27 12 hours: carbon monoxide back to normal
panel("بعد ١٢ ساعة… أول أكسيد الكربون يرجع طبيعي", SW.clock(170, 220, .9, 12, { sweep: 1 }) + SW.rbc(320, 560, 1.4, { o2: 9 }) + chip(470, 200, "١٢ ساعة", C2.OR) + chip(320, 740, "الأكسجين رجع", C2.RED));

// 28 after a year the heart risk halves
panel("بعد سنة… خطر أمراض القلب بيقل للنص", SW.heart(320, 330, .7, {}) + SW.bar(120, 640, 1, .5, "#c3203a") + chip(320, 720, "النص", C2.RED));
