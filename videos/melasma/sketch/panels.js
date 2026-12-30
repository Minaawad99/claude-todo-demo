// the clock: the sheet shows the finished state (st), the motion test plays from a to b
var AN = !!window.__anim, TT = window.__t || 0;
function an(a, b, st) { if (!AN) return st == null ? 1 : st; var u = Math.max(0, Math.min(1, (TT - a) / (b - a))); return u * u * (3 - 2 * u); }
function grow(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
function ray2(a, b, kind, w, t0, t1) { var k = an(t0, t1); return k < .08 ? "" : ML.ray(a, grow(a, b, k), kind, w); }
function op(k, g) { return '<g opacity="' + k + '">' + g + '</g>'; }
var SK = "#8fb8c6", HB = P.bg("#f4dfd3", "#b87a5e");
function faceZoom(x, y, k, o) { return G('translate(' + (320 - x * k) + ' ' + (393 - y * k) + ') scale(' + k + ')', ML.face(o)); }
function no(x, y, r) { return cross(x, y, r * 30); } function yes(x, y, r) { return check(x, y, r * 30); }
function sky(h) { return '<rect width="640" height="786" fill="url(#mlSky)"/>'; }
function beams(list, kind, w) { return list.map(function (b) { return ML.ray(b[0], b[1], kind, w); }).join(""); }
// ── the hook ──
var RB = AN ? ML.rub(TT, .5) : [0, 0];
panel("حاطة صن بلوك كل يوم…", ML.face({ mood: .1, brow: .2, blink: AN ? Math.max(0, 1 - Math.abs(TT - 1.9) / .11) : 0, look: [AN ? RB[0] * .1 : 0, 0], cream: ML.creamOn(502 + RB[0] * .35, 446 + RB[1] * .35, 0, AN ? 1 - an(.4, 3.2) * .6 : 1), over: ML.hand(516 + RB[0], 470 + RB[1]) + ML.tube(104, 640, .62, { rot: -14 }) }));
panel("وبتهربي من الشمس…", ML.walkOut());
panel("والتصبغات برضه راجعالك", ML.face({ mood: -1, brow: 1, blink: .22, look: [0, 30] }));
panel("في نفس المكان بالظبط", faceZoom(512, 440, 2.5, { mood: -1, brow: 1 }) + '<circle cx="330" cy="430" r="226" fill="none" stroke="#fff" stroke-width="13"/><circle cx="330" cy="430" r="226" fill="none" stroke="#a3262a" stroke-width="7" stroke-dasharray="26 14"/>' + chip(320, 730, "نفس المكان", RD));
panel("إيه الحكاية؟ هشرحهالك في دقيقة", ML.face({ mood: -.3, brow: .7 }) + M.clock(112, 676, 74, 12, 5, { arc: [0, 12] }) + chip(330, 720, "في دقيقة", O));
// ── where it comes from ──
panel("طب التصبغات دي بتيجي منين أصلًا؟", ML.face({ mood: -.6, brow: .8 }) + M.lens(430, 560, 196, G('translate(228 300) scale(.72)', ML.block({ patch: 1 })), "#efe4cf"));
panel("مقطع في جلدك", sky() + ML.block({ patch: 0, top: 260 }) + lab(300, 336, 200, 150, "خلية اللون", O) + lab(520, 285, 520, 200, "الطبقة اللي فوق", B) + lab(150, 520, 150, 610, "الأدمة", B));
panel("خلية شغلتها تطلّع اللون", P.bg("#f3d9c4", "#c07a5a") + ML.mela(320, 520, 1.42, { act: .45 }) + lab(400, 510, 520, 660, "مصنع اللون", O));
panel("الميلانين: حبيبات اللون", '<rect width="640" height="786" fill="#8a4a24"/>' + M.lens(320, 380, 300, P.bg("#e8a860", "#8e4417") + Array.from({ length: 46 }, function (_, i) { return ML.grain(60 + M.rnd(i * 3) * 520, 110 + M.rnd(i * 7) * 540, 17 + M.rnd(i) * 17, i * 41); }).join(""), "#e39a52") + chip(320, 734, "الميلانين", O));
panel("دراعاتها بتوزّع اللون على الخلايا", ML.tissue({ act: .3, dark: .25, out: 1 }) + lab(236, 330, 110, 70, "دراع", O) + lab(500, 380, 520, 90, "خلية جلد", B));
panel("الحبيبات بتغطي قلب الخلية", P.bg("#f8dcc4", "#d08f70") + tilt(320, 400, 0, 1, ML.kera(0, 0, 268, 236, 7, .5, { cap: 1, extra: 14 })) + lab(320, 300, 170, 90, "شمسية من الميلانين", O) + lab(330, 440, 480, 680, "قلب الخلية", RD));
panel("زي واحدة بتفرّق شماسي على جيرانها", ML.neighbours(an(.25, .95)));
panel("في التصبغات: شغالة زيادة عن اللزوم", ML.tissue({ act: .3 + .7 * an(.2, 1.4), dark: .1 + .7 * an(.6, 2.6, 1) }) + op(an(1, 1.3), chip(320, 60, "زيادة عن اللزوم", RD)));
panel("فالحتة تغمق", '<rect width="640" height="786" fill="#dfe9ea"/>' + G('translate(20 -160) scale(.92)', ML.block({ patch: 0, bot: 620, top: 250 })) + G('translate(20 220) scale(.92)', ML.block({ patch: 1, bot: 620, top: 250 })) + chip(100, 44, "عادي", OL) + chip(110, 424, "تصبغات", RD));
// ── who woke it ──
panel("طب مين اللي صحّاها؟", '<rect width="640" height="786" fill="#4a2430"/>' + alarm(320, 400, 380) + ML.mela(320, 560, 1.3, { act: 1 }) + ML.txt(520, 210, 200, "؟", "#ffe9a8"));
panel("الهرمونات… مع الحمل", P.bg("#efe0cf", "#b98f6c") + ML.pregnant());
panel("أو مع حبوب منع الحمل", P.bg("#f3dfe0", "#c78a96") + ML.pills(320, 392, 1.12, 9));
panel("الهرمون بيوصلها من الدم", ML.tissue({ act: .8, dark: .5, horm: 1 }) + lab(320, 720, 150, 640, "هرمونات", "#7a3fa0"));
panel("والشمس بتدوس على الزرار كل يوم", P.bg("#fbe7b2", "#e09a3a") + ML.button(320, 610, 1.35, .7) + PERSON.handTap([322, 606], 1.15, 1.15, { side: 1, sleeve: "#f79a24", colors: { skin: "#ffb347", skinD: "#b8610f", skinL: "#ffe08a" } }).replace(/#f4d3c4/g, "#fff0b0") + ML.sun(340, 120, 118));
// ── the secret ──
panel("طب ما إنتي حاطة صن بلوك؟", ML.face({ mood: -.7, brow: .9, look: [-90, 60] }) + ML.tube(120, 560, .92, { rot: -10 }) + ML.txt(560, 160, 150, "؟", RD));
panel("أشعة مش شايفاها، وضوء شايفاه", sky() + ML.sun(320, 96, 74) + ML.block({ top: 610, bot: 800, patch: .5 }) + beams([[[250, 190], [170, 590]], [[200, 160], [80, 580]]], "uv", 9) + beams([[[390, 190], [470, 590]], [[440, 160], [560, 580]]], "vis", 14) + chip(130, 330, "أشعة مستخبية", "#7a3fa0") + chip(510, 330, "ضوء عادي", O));
panel("الشفاف: يوقف أغلب الأشعة، والضوء يعدّي", sky() + ML.block({ top: 400, film: "clear", bot: 770 }) + ray2([120, 60], [180, 330], "uv", 9, .1, .7) + ray2([230, 60], [280, 330], "uv", 9, .2, .8) + op(an(.8, 1.1), arr([[190, 350], [130, 300], [60, 330]], "#7a3fa0", 8)) + ray2([400, 60], [400, 480], "vis", 13, 1.1, 2) + ray2([500, 60], [490, 470], "vis", 13, 1.2, 2.1) + lab(320, 378, 150, 250, "صن بلوك شفاف", B));
panel("زي ما بيعدّي من إزاز الشباك", ML.windowLight());
panel("والضوء لوحده يقدر يصحّيها", ML.tissue({ act: 1, dark: .6, sky: "#f7edd0", over: beams([[[200, -30], [290, 480]], [[430, -30], [350, 480]]], "vis", 13) }) + chip(320, 740, "صحيت", RD));
panel("وخصوصًا في البشرة القمحي والسمرا", '<rect width="640" height="786" fill="#e6dcc8"/>' + [["#fff6ee", 1, "فاتحة", .15, OL], ["#efc79c", 0, "قمحي", .9, RD], ["#c08a5c", 2, "سمرا", .95, RD]].map(function (q, i) { return iconBox(16 + i * 206, 60, 196, 560, G('translate(' + (-172) + ' 0) scale(.72)', ML.face({ tone: q[0], mel: q[3], mood: -.3 }))) + chip(114 + i * 206, 664, q[2], q[4]); }).join(""));
// ── what protects ──
panel("تحمي نفسك إزاي؟ صن بلوك ملوّن", P.bg("#f3e4cf", "#c49a6c") + tilt(250, 372, 0, 1, ML.tube(0, 0, 1.34, { tint: 1, rot: -8 })) + ML.smear(470, 640, .95, -30, "#dcae80") + ML.smear(520, 480, .7, -34, "#b9814f") + yes(530, 130, 1.7));
panel("لونه من أكاسيد الحديد", ML.powders() + chip(320, 730, "أكاسيد الحديد", O));
panel("نفس عيلة لون الصدا", ML.nails() + chip(330, 730, "صدا", RD));
panel("بتوقف جزء من الضوء كمان", sky() + ML.block({ top: 400, film: "tint", bot: 770 }) + ray2([90, 60], [150, 330], "uv", 9, .1, .7) + ray2([200, 60], [250, 330], "uv", 9, .2, .8) + ray2([350, 60], [350, 330], "vis", 13, .9, 1.5) + ray2([440, 60], [435, 330], "vis", 13, 1, 1.6) + op(an(1.6, 1.9), arr([[350, 350], [400, 300], [470, 306]], O, 8)) + ray2([540, 60], [530, 460], "vis", 6, 1.3, 2.2) + lab(330, 376, 320, 250, "صن بلوك ملوّن", O));
panel("تحت الميكروسكوب: حبيبات بتصدّ الضوء", '<rect width="640" height="786" fill="#5a2f16"/>' + M.lens(320, 380, 304, '<rect width="640" height="786" fill="#dcae80"/>' + Array.from({ length: 120 }, function (_, i) { var r = 6 + M.rnd(i) * 17; return M.el(30 + M.rnd(i * 3) * 580, 90 + M.rnd(i * 7) * 580, r, r * .82, ["#a63a1e", "#cf9a2e", "#3b322e", "#b5622a"][i % 4], 1) + M.el(28 + M.rnd(i * 3) * 580, 86 + M.rnd(i * 7) * 580, r * .4, r * .25, "#fff", .6); }).join("") + ML.ray([90, 130], [260, 330], "vis", 11) + ML.ray([290, 330], [470, 170], "vis", 7), "#dcae80") + chip(320, 734, "أكاسيد الحديد", O));
panel("جدديه كل ساعتين وإنتي بره", ML.face({ mood: .5, mel: .7, cream: ML.creamOn(502, 446, 1, 1), over: ML.hand(516, 470) }) + M.clock(118, 640, 86, 2, 0, { arc: [0, 10] }) + chip(140, 756, "كل ساعتين", O));
panel("ومعاه كاب أو شمسية", ML.shade());
// ── the wrong way ──
panel("«الخلطات القوية بتشيل التصبغات»؟ لأ", P.bg("#ecd8cf", "#a5665c") + table(560) + ML.jarMix(320, 480, 1.2) + no(500, 200, 2.6));
panel("مع الوقت: غمقان صعب أوي يروح", faceZoom(500, 440, 1.7, { mel: 1, mood: -1, brow: 1, cream: MS.soft(ML.ragged(ML.PATCH.cheekR, 9, 16), "#4a4348", .36, 5) + ML.speck(516, 456, 58, 70, 90, 4, .55, "#3a3338") }) + chip(320, 730, "غمقان مايل للرمادي", RD));
// ── the right way ──
panel("العلاج الصح مع دكتورة", ML.clinic());
panel("بيبان بعد تلات شهور لسنة", P.bg("#e3e9e4", "#8fa79a") + [["٣", "شهور", .75], ["٦", "شهور", .45], ["١٢", "شهر", .2]].map(function (q, i) { return tilt(14 + i * 208, 90, 0, 1, M.cal(0, 0, 186, q[0], q[1])) + M.lens(108 + i * 208, 500, 96, G('translate(' + (108 + i * 208 - 516 * 1.25) + ' ' + (500 - 456 * 1.25) + ') scale(1.25)', ML.face({ mel: q[2] })), "#eab594"); }).join("") + arr([[80, 660], [320, 690], [560, 660]], OL, 11));
panel("وممكن ترجع لو بطّلتي حماية", '<rect width="640" height="786" fill="#e6dcc8"/>' + iconBox(14, 40, 300, 620, G('translate(-165 -4) scale(.84)', ML.face({ mel: .12, mood: .8 }))) + iconBox(326, 40, 300, 620, G('translate(-165 -4) scale(.84)', ML.face({ mel: 1, mood: -.8, brow: .8 }))) + chip(164, 716, "مع الحماية", OL) + chip(476, 716, "بطّلت", RD));
// ── the link ──
panel("دوسي على اللينك اللي في البايو", LINKHOOK.frame(ML.face({ mel: .2, mood: .8 }), 2.6, { phase: "in" }));
// ── the bottom line ──
panel("نرجع للتصبغات. يعني من الآخر…", ML.face({ mel: .25, mood: .6 }));
panel("ملوّن، وتجديد، وضل، ودكتورة", P.bg("#efe4cf", "#b99a70") + M.lens(168, 180, 146, P.bg("#f3e4cf", "#c49a6c") + ML.tube(168, 180, .62, { tint: 1 })) + M.lens(472, 180, 146, P.bg("#dfe8e6", "#8fa7a2") + M.clock(472, 176, 96, 2, 0, { arc: [0, 10] })) + M.lens(168, 530, 146, G('translate(18 396) scale(.5)', ML.walkOut())) + M.lens(472, 530, 146, G('translate(330 366) scale(.88)', ML.clinic())) + chip(168, 352, "ملوّن", O) + chip(472, 352, "كل ساعتين", O) + chip(168, 704, "ضل", B) + chip(472, 704, "دكتورة", OL));
// ── the strange end ──
panel("الخلايا دي فيها حسّاس للضوء", P.bg("#dfe8f3", "#7f98c2") + tilt(-20, -190, 0, 1.75, ML.wall(300, -10, 146) + ML.wall(300, 254, 420) + ML.sensor(196, 300, 1, 1)) + ML.ray([330, -20], [324, 230], "vis", 14) + chip(320, 700, "حسّاس الضوء", "#4d2b78"));
panel("من نفس عيلة اللي في عينك", ML.rods({ lit: 1 }) + M.lens(320, 610, 158, G('translate(168 470) scale(.48)', eye(316, 290, .56, { coat: .3, wet: .7 }))) + chip(320, 60, "حساسات العين", B));
panel("كأن جلدك شايف النور", ML.face({ mel: .5, mood: .3, blink: .92 * an(.2, .7), over: ray2([640, 60], [566, 330], "vis", 14, .8, 1.5) + [[238, 452], [520, 452]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="74" fill="url(#mlGlow)"/>' + G('translate(' + (p[0] - 316 * .16) + ' ' + (p[1] - 390 * .16) + ') scale(.16)', ''); }).join("") + M.lens(238, 456, 60, ML.mela(238, 484, .28, { act: 1 }), "#f3c9a4") + M.lens(522, 456, 60, ML.mela(522, 484, .28, { act: 1 }), "#f3c9a4") }));
panel("ودي كانت حكاية التصبغات", ML.face({ mel: .3, mood: 1, bg: ML.street() }));
panel("عايزين تعرفوا حكاية إيه المرة الجاية؟", ML.street() + ML.woman({ x: 196, y: 800, s: 2.7, outfit: ML.OUT.teal, breath: .5, face: { eyes: 1, brows: "raised", mouth: "smile", look: [.3, 0] }, arms: [{ rel: [-6, 128], hand: "relaxed" }, { rel: [8, 128], hand: "relaxed" }] }, 0) + ML.woman({ x: 466, y: 800, s: 2.7, outfit: ML.OUT.her, breath: .4, face: { eyes: 1, brows: "neutral", mouth: "grin", look: [-.4, 0] }, arms: [{ rel: [-6, 128], hand: "relaxed" }, { rel: [8, 128], hand: "relaxed" }] }, .35));
