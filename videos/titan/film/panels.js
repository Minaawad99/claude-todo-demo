// «الغواصة تايتن» — review panels: one for each key moment of the script, drawn with draw.js and the person kit.
var t = window.__t, F = Z;
var RUSH = { outfit: { top: "shirt", feet: "shoes", colors: { shirt: "#22324a", shirtD: "#16223a", pants: "#2a2d36", pantsD: "#1c1e24", hair: "#a8a39a", hairL: "#d0ccc4" } }, face: { stubble: true } };
function who(o) { return PERSON.front(o).svg; }

// 1 — HOOK (the real voice): Titan in the black water, lamps on, the Titanic's bow below; over-detailed on purpose
panel("«في لحظة معيّنة… الأمان بيبقى مجرد إهدار»",
  F.deep(t, { n: 160, op: .85 }) + F.rays(t, 180, -40, 5, 360, .07) + F.titanicBow(120, 610, 1.0, t) + F.beam(40, 330, 62, 330, 80, .55) + F.snow(t, 80, 77, .95) +
  F.titan(200, 300, .86, { t: t, lights: 1, rot: 10 }) + rec("CBS · 2022") +
  lab(48, 268, 60, 196, "قبة تيتانيوم", "#4a6f8a") + lab(40, 290, 70, 410, "شباك واحد", "#4a6f8a") + lab(262, 360, 300, 420, "زلاجات وأتقال", "#5e653a") + lab(240, 520, 280, 600, "حطام تيتانيك", "#8e4421"));

// 2 — the voice is real: Stockton Rush in the TV interview
panel("الصوت ده حقيقي… صاحب الغواصة، قبل رحلتها بسنة",
  F.R(0, 0, 360, 640, "#1c2a3a", { s: 0 }) + F.rays(t, 260, -80, 4, 500, .08) + F.R(30, 120, 300, 180, "#2a4a62", { s: 0, op: .5 }) +
  who({ x: 180, y: 690, s: 2.25, outfit: RUSH.outfit, face: { mouth: "open", brows: "raised", stubble: true, look: [-.2, 0] }, head: { turn: -.25 }, arms: [{ rel: [30, 150], hand: "relaxed" }, { to: [280, 470], hand: "open" }] }) +
  '<rect x="0" y="500" width="360" height="54" fill="#0b0f18" opacity=".85"/><rect x="0" y="500" width="8" height="54" fill="#e23a2a"/>' + F.T("STOCKTON RUSH · OceanGate CEO", 20, 522, 13, "#fff", { font: "'Noto Serif'", a: "start", ltr: 1 }) + F.T("CBS Sunday Morning · 2022", 20, 542, 11, "#c9d3dc", { font: "'Noto Serif'", a: "start", ltr: 1 }));

// 3 — June 18, 2023, mid-Atlantic: the Polar Prince on top, a depth line down to the Titanic
panel("صباح 18 يونيو 2023… فوق حطام تيتانيك بالظبط",
  F.surface(t, 210) + F.polarPrince(150, 212, .62, t, { lars: true }) + F.R(-10, 250, 380, 400, "url(#ttDeep)", { s: 0, op: .85 }) + F.snow(t, 40, 5, .5) +
  F.titanicBow(190, 650, .55, t) + '<path d="M300 220 V560" stroke="#f2c230" stroke-width="2" stroke-dasharray="6 5"/><path d="M292 556 L300 570 L308 556Z" fill="#f2c230"/>' + big("3,800 م", 300, 600, 26) +
  F.T("١٨ يونيو ٢٠٢٣", 180, 70, 30, "#fff", { st: "rgba(0,0,0,.6)", sw: 5 }) + F.T("المحيط الأطلنطي", 180, 104, 17, "#f2c230", { st: "rgba(0,0,0,.6)", sw: 4 }) + lab(110, 196, 70, 150, "السفينة الأم", "#b52a22"));

// 4 — the irony: the Titanic's bow, called unsinkable; over-detailed
panel("نفس المكان اللي اتقال فيه على سفينة: ما بتغرقش",
  F.deep(t, { n: 80 }) + F.rays(t, 200, -60, 5, 500, .07) + F.titanicBow(150, 430, 1.2, t) + F.beam(-20, 200, 30, 420, 120, .5) + F.snow(t, 70, 31, .95) + F.T("«ما بتغرقش»", 180, 120, 40, "#fff", { st: "rgba(0,0,0,.7)", sw: 6 }) +
  lab(250, 260, 230, 190, "الدرابزين", "#8e4421") + lab(100, 380, 90, 560, "صدأ متدلي", "#8e4421") + lab(318, 248, 300, 330, "مقدمة السفينة", "#8e4421"));

// 5 — what Titan was: the carbon tube between two titanium domes, five people on the floor, no seats
var five = "";
[[-90, "#22324a"], [-58, "#3a2a2a"], [-26, "#2a3a2a"], [6, "#3a3a4a"], [38, "#2a2a3a"]].forEach(function (p, i) { five += PERSON.front({ x: p[0], y: 22, s: .14, legs: "sit", outfit: { top: "sweater", colors: { shirt: p[1], shirtD: "#0d0f12", pants: "#1a1c20", pantsD: "#0d0f12" } }, face: { mouth: i % 2 ? "smile" : "neutral" }, vol: .6 }).svg; });
panel("أنبوبة من ألياف الكربون، وفي طرفيها قبتين تيتانيوم",
  F.R(0, 0, 360, 640, "#0d1a26", { s: 0 }) + F.rays(t, 180, -40, 4, 400, .05) + F.titan(196, 300, .92, { t: t, cut: 1, people: five, lights: .4 }) +
  lab(60, 300, 90, 170, "قبة تيتانيوم", "#4a6f8a") + lab(200, 270, 210, 150, "ألياف كربون", "#121419") + lab(180, 330, 170, 450, "مفيش كراسي", "#e0662f") + lab(268, 300, 300, 450, "قبة تانية", "#4a6f8a") +
  F.G('translate(70 530)', '<rect x="-46" y="-30" width="92" height="60" fill="url(#ttWeave)" stroke="#f4efe2" stroke-width="1.2"/>') + F.T("الكربون", 70, 580, 12, "#f4efe2"));

// 6 — the hatch: bolted from outside, no handle inside
var bolts = ""; for (var b = 0; b < 16; b++) { var a = b / 16 * 6.283, bx = 180 + Math.cos(a) * 118, by = 320 + Math.sin(a) * 118; bolts += F.C(bx, by, 7, "url(#ttTi)", { w: 1.4 }) + '<path d="M' + (bx - 4) + ' ' + by + ' h8 M' + bx + ' ' + (by - 4) + ' v8" stroke="#2a2f35" stroke-width="1.4" transform="rotate(' + (b * 22) + ' ' + bx + ' ' + by + ')"/>'; }
panel("الباب بيتقفل بمسامير من برا… ومحدش يفتحه من جوه",
  F.R(0, 0, 360, 640, "#1b2a36", { s: 0 }) + F.C(180, 320, 140, "url(#ttTi)", { w: 2.4 }) + F.C(180, 320, 104, "url(#ttDome)", { w: 2 }) + F.C(180, 320, 40, "url(#ttGlass)", { w: 2 }) + F.C(180, 320, 48, "none", { s: "#d9dde0", w: 3 }) + bolts +
  F.G('translate(318 228) rotate(' + (40 + 12 * Math.sin(t * 3)) + ')', '<rect x="-6" y="0" width="12" height="120" rx="5" fill="url(#ttSilver)" stroke="#121419" stroke-width="1.6"/><path d="M-16 -6 h32 v14 h-10 v-8 h-12 v8 h-10Z" fill="url(#ttSilver)" stroke="#121419" stroke-width="1.6"/>') +
  lab(286, 232, 300, 120, "مسامير من برا", "#e0662f") + lab(150, 300, 90, 540, "الشباك الوحيد", "#4a6f8a"));

// 7 — steered with a wireless game pad
panel("وبتتساق بدراع ألعاب لاسلكي… زي بتاع البلايستيشن",
  F.R(0, 0, 360, 640, "#141a22", { s: 0 }) + '<circle cx="180" cy="300" r="200" fill="url(#ttGlow)" opacity=".18"/>' + F.controller(180, 300, .92, { rot: -6, stick: [Math.sin(t * 2), -.6] }) +
  lab(134, 330, 80, 450, "عصاية التحكم", "#4a6f8a") + lab(280, 286, 290, 170, "زراير الألعاب", "#e0662f") + photoCard("controller.jpg", 110, 150, 140, 94, -4, "صورة حقيقية · نفس الموديل"));

// 8 — the warning: the Boeing engineer's chart with a skull at 4,000 m
panel("مهندس من بوينج بعتله رسمة جمجمة… عند عمق 4 كيلو",
  F.R(0, 0, 360, 640, "#1c2028", { s: 0 }) + '<circle cx="180" cy="300" r="190" fill="url(#ttGlow)" opacity=".12"/>' + F.email(180, 300, 1.05, t) + lab(250, 250, 290, 140, "خطر", "#e23a2a"));

// 9 — the five aboard
function bust(x, s, outfit, face, head, extra) { var r = PERSON.front({ x: x, y: 560, s: s, outfit: outfit, face: face, head: head || {}, arms: [{ rel: [16, 150], hand: "relaxed" }, { rel: [-16, 150], hand: "relaxed" }] }), h = r.joints.head, g = r.svg;
  if (extra === "mustache") g += '<path d="M' + (h[0] - 8 * s) + ' ' + (h[1] + 13 * s) + ' q' + (8 * s) + ' ' + (-5 * s) + ' ' + (16 * s) + ' 0 q' + (-8 * s) + ' ' + (4 * s) + ' ' + (-16 * s) + ' 0Z" fill="#f4f1ea" stroke="#121419" stroke-width="1"/>';
  if (extra === "glasses") g += '<g fill="rgba(200,230,255,.25)" stroke="#121419" stroke-width="1.6"><rect x="' + (h[0] - 14 * s) + '" y="' + (h[1] - 5 * s) + '" width="' + (11 * s) + '" height="' + (8 * s) + '" rx="2"/><rect x="' + (h[0] + 3 * s) + '" y="' + (h[1] - 5 * s) + '" width="' + (11 * s) + '" height="' + (8 * s) + '" rx="2"/><path d="M' + (h[0] - 3 * s) + ' ' + (h[1] - 2 * s) + ' h' + (6 * s) + '" fill="none"/></g>';
  return g; }
panel("الخمسة دخلوا تايتن… والباب اتقفل عليهم",
  F.R(0, 0, 360, 640, "#1e2a36", { s: 0 }) + F.rays(t, 180, -60, 5, 500, .06) + F.lars(180, 180, .62, t) + F.R(-10, 215, 380, 30, "url(#ttSea)", { s: 0, op: .8 }) +
  bust(52, .82, { top: "shirt", colors: { shirt: "#3a4a5a", shirtD: "#26323e", hair: "#f0ede6", hairL: "#fff", skin: "#e8b89a" } }, { brows: "neutral", mouth: "smile" }, {}, "mustache") +
  bust(124, .86, RUSH.outfit, { stubble: true, mouth: "smile" }) +
  bust(196, .84, { top: "sweater", colors: { shirt: "#5a4a3a", shirtD: "#3a2e24", hair: "#9a9590", hairL: "#c0bcb6" } }, { mouth: "neutral" }, {}, "glasses") +
  bust(262, .85, { top: "shirt", colors: { shirt: "#e8eef3", shirtD: "#bccbd6", hair: "#1e1814", skin: "#b98058", skinD: "#8e5a3c" } }, { mouth: "smile", stubble: true }) +
  bust(326, .8, { top: "tshirt", colors: { shirt: "#2a4a7a", shirtD: "#1a3050", hair: "#1a1410", skin: "#c98f66", skinD: "#9c6a48" } }, { mouth: "neutral", brows: "worried" }) +
  chip(52, 600, "نارجوليه", "#4a6f8a", 11) + chip(124, 600, "راش", "#121419", 11) + chip(196, 600, "هاردينج", "#4a6f8a", 11) + chip(262, 600, "شاهزاده", "#5e653a", 11) + chip(326, 600, "سليمان ١٩", "#e0662f", 11));

// 10 — Suleman and his Rubik's cube
var sul = PERSON.front({ x: 180, y: 730, s: 2.25, outfit: { top: "tshirt", colors: { shirt: "#2a4a7a", shirtD: "#1a3050", hair: "#1a1410", skin: "#c98f66", skinD: "#9c6a48" } }, face: { mouth: "smile", brows: "worried", look: [0, .4] }, head: { nod: .15 }, arms: [{ to: [150, 545], hand: "relaxed" }, { to: [214, 545], hand: "relaxed" }] });
panel("وأخد معاه مكعب روبيك… عشان يحلّه جنب تيتانيك",
  F.R(0, 0, 360, 640, "#2a2f3a", { s: 0 }) + '<circle cx="180" cy="420" r="220" fill="url(#ttGlow)" opacity=".2"/>' + sul.svg + F.rubik(182, 540, 1.1, { rot: -6 }) + lab(200, 520, 290, 600, "مكعب روبيك", "#e0662f") + chip(90, 120, "عيد الأب", "#5e653a", 16));

// 11 — the text link on the ship above: «all good here» … «dropped two wts»
panel("كل ربع ساعة… رسالة: كله تمام هنا",
  F.R(0, 0, 360, 640, "#0e1620", { s: 0 }) + '<circle cx="180" cy="300" r="200" fill="url(#ttGlow)" opacity=".1"/>' + F.screen(180, 300, 1.05, t, { msgs: [["all good here", "#2a5a3a"], ["all good here", "#2a5a3a"], ["dropped two wts", "#5a4a2a"]] }) +
  big("10:47", 180, 160, 40, "#fff") + lab(130, 344, 90, 480, "آخر رسالة", "#e0662f"));

// 12 — six seconds later: the signal is gone
panel("وبعدها بست ثواني… الإشارة اختفت",
  F.R(0, 0, 360, 640, "#0e1620", { s: 0 }) + F.screen(180, 300, 1.05, t, { msgs: [["dropped two wts", "#5a4a2a"]], dead: true }) + F.G("translate(180 150)", [0, 1, 2].map(function (k) { return '<path d="M' + (-18 - k * 16) + ' ' + (-10 - k * 10) + ' A' + (22 + k * 18) + ' ' + (22 + k * 18) + ' 0 0 1 ' + (18 + k * 16) + ' ' + (-10 - k * 10) + '" fill="none" stroke="#8a929c" stroke-width="5" stroke-linecap="round"/>'; }).join("") + F.C(0, 10, 7, "#8a929c", { w: 1.4 }) + '<path d="M-40 -60 L40 30 M40 -60 L-40 30" stroke="#e23a2a" stroke-width="7" stroke-linecap="round"/>') + big("10:47:33", 180, 470, 26, "#fff") + lab(250, 372, 290, 480, "مفيش إشارة", "#e23a2a"));

// 13 — the link-in-bio hook over the deep scene
panel("ولو عايز تعمل فيديوهات زي دي… دوس على اللينك اللي في البايو",
  LINKHOOK.frame(F.deep(t, { n: 80 }) + F.titan(180, 330, .7, { t: t, lights: .6 }), 2.2, { phase: "in", w: 360, h: 640, dark: true }));

// 14 — the search: planes and ships, 96 hours of air
panel("طيارات وسفن من أمريكا وكندا وفرنسا… والعالم بيعدّ الساعات",
  F.surface(t, 330, { sky: "url(#ttSkyDawn)" }) + F.aurora(170, 150, .72, t) + F.polarPrince(90, 340, .35, t, { flip: true }) + F.polarPrince(290, 350, .28, t) +
  '<g opacity=".9">' + [0, 1, 2].map(function (k) { var y = 210 + ((t * 30 + k * 40) % 120); return F.R(100 + k * 30, y, 6, 14, "#e2b23a", { w: 1 }); }).join("") + '</g>' + big("96", 290, 470, 54) + F.T("ساعة هوا", 290, 500, 16, "#fff", { st: "rgba(0,0,0,.6)", sw: 4 }) + lab(150, 160, 70, 250, "طيارة بتسمع تحت المية", "#4a6f8a"));

// 15 — the Coast Guard at the podium (real clip)
panel("«دي مهمة بحث وإنقاذ… مية في المية»",
  F.R(0, 0, 360, 640, "#1a2230", { s: 0 }) + F.R(0, 0, 360, 380, "#2a3a52", { s: 0 }) + F.T("U.S. COAST GUARD", 180, 220, 18, "#c9d3dc", { font: "'Noto Serif'", ltr: 1, op: .5 }) +
  PERSON.front({ x: 180, y: 560, s: 1.45, outfit: { top: "shirt", tie: true, epaulettes: true, colors: { shirt: "#1f2f52", shirtD: "#121c36", tie: "#0a0c10", pants: "#1a2a4a", pantsD: "#0f1a30", hair: "#5a4a3a" } }, face: { mouth: "open", brows: "neutral" }, arms: [{ to: [112, 468], hand: "relaxed" }, { to: [248, 468], hand: "relaxed" }] }).svg +
  F.podium(180, 470, 1.05) + rec("خفر السواحل الأمريكي"));

// 16 — the implosion: the carbon layers peel apart under the water's weight
panel("الغواصة اتهرست على نفسها… في جزء من الثانية",
  F.deep(t, { n: 60 }) + F.layers(180, 250, 1.12, .9, t) + F.titan(180, 470, .6, { t: t, crack: 1, crush: .35 }) + lab(60, 230, 80, 120, "طبقات الكربون اتفصلت", "#e0662f") + lab(300, 130, 300, 60, "ضغط المية", "#4a6f8a"));

// 17 — the debris near the Titanic's bow (the real ROV photo as a card)
panel("روبوت نزل للقاع… ولقى حطام",
  F.deep(t, { n: 50 }) + F.seabed(t, 380, { lit: [190, 470] }) + F.beam(-20, 300, 20, 400, 90, .8) + F.tailCone(230, 470, .9, t) + F.dome(90, 540, .7, { fibres: true, rot: 10 }) +
  lab(230, 420, 300, 330, "ديل الغواصة", "#5e653a") + lab(90, 530, 70, 610, "القبة", "#4a6f8a") + photoCard("titan-seafloor.jpg", 120, 150, 170, 96, -3, "صورة حقيقية · الروبوت · 22 يونيو"));

// 18 — the end: «and Suleman… never solved the cube»
panel("وسليمان… ملحقش يحل المكعب",
  F.deep(t, { n: 100, op: .8 }) + F.rays(t, 180, -80, 3, 520, .1) + F.titanicBow(120, 690, .5, t, { op: .5 }) + '<circle cx="180" cy="320" r="120" fill="url(#ttGlow)" opacity=".18"/>' + F.rubik(180, 320, 1.7, { rot: 10 * Math.sin(t * .6) }));
