// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var Q = { RED: "#c3203a", TEAL: "#4f8a7a", BLUE: "#4a6f8a", OR: "#bd552f", VIO: "#5a4be0", BR: "#7a5233", INK: "#2a2016", GOLD: "#9a7a1a" }, T0 = window.__t;
// the motion test (?anim=1): the movements play with the clock instead of holding one pose
var AN = /anim=1/.test(location.search); function tm(name, hold) { return AN ? T0 % (MOCAP.clip(name).dur + .3) : hold; } function an(d, hold, fn) { return AN ? fn(T0 % d) : hold; }
var sm = LZ.sm, lerp = LZ.lerp, f = LZ.f, G = LZ.G, E = LZ.E, L = LZ.L, R = LZ.R, P = LZ.P;
function xmark(x, y, s) { return G("translate(" + x + " " + y + ") scale(" + s + ")", '<path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#c3203a" stroke-width="10" stroke-linecap="round"/>'); }
function okmark(x, y, s) { return G("translate(" + x + " " + y + ") scale(" + s + ")", '<path d="M-22 2 L-6 20 L24 -18" stroke="#fff" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-22 2 L-6 20 L24 -18" stroke="#4b8a4f" stroke-width="10.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'); }
function lens(cx, cy, r, inner) { return SM.lens(cx, cy, r, inner); }
// the real movements, with the hands brought onto the face
function rub(x, y, s, t, o) { var p = MOCAP.pose("rubEyes", t, ["fist", "fist"]), k = sm(.5, 1.3, t), q = Object.assign({ x: x, y: y, s: s, outfit: "casual", face: { eyes: 1 - k, brows: "worried", mouth: "neutral" } }, o || {}, p); q.arms = MOCAP.onHead(q, p, k, [-2, -37 * k]); return PERSON.front(q); }
function specs(x, y, s, rot) { return G("translate(" + f(x) + " " + f(y) + ") rotate(" + (rot || 0) + ") scale(" + s + ")", '<path d="M-24 0 h18 q3 0 3 4 v6 q0 7 -8 7 h-7 q-8 0 -8 -8 v-5 q0 -4 2 -4 M24 0 h-18 q-3 0 -3 4 v6 q0 7 8 7 h7 q8 0 8 -8 v-5 q0 -4 -2 -4" fill="#dff0f6" fill-opacity=".6" stroke="#2a2016" stroke-width="3.4"/><path d="M-4 4 q4 -3 8 0" stroke="#2a2016" stroke-width="3" fill="none"/>'); }
var OLD = { base: "home", colors: { hair: "#c9c5be" } };
function reader(x, y, s, t) { var p = MOCAP.pose("glassesOn", t, ["pinch", "relaxed"]), on = t > 2, k = sm(.5, 1.5, t), q = Object.assign({ x: x, y: y, s: s, outfit: OLD, age: "old", face: { eyes: on ? 1 : .6, brows: on ? "neutral" : "worried", glasses: on, look: [.3, .5] } }, p); q.arms = MOCAP.onHead(q, p, [k * .95, 0], [-4, 2]); var r = PERSON.front(q), w = r.joints.wr, a = q.arms[1].rot * Math.PI / 180, hx = w[1][0] + Math.cos(a) * 22 * s, hy = w[1][1] + Math.sin(a) * 22 * s;
  return { svg: r.svg + G("translate(" + f(hx) + " " + f(hy) + ") rotate(-14) scale(" + s + ")", R(-15, -30, 30, 58, "#23282c", 1.6, 5) + R(-12.4, -26, 25, 49, "#cfe6f2", .8, 2) + [0, 1, 2, 3, 4].map(function (i) { return R(-9, -20 + i * 8, i % 2 ? 12 : 18, 2.6, "#4a6f8a", 0, 1); }).join("") + E(-14, 4, 4.4, 5, "#e0a581", 1) + E(-14, 12, 4.2, 4.6, "#e0a581", 1)) + (on ? "" : (function () { var g = sm(1.35, 2, t), h = r.joints.head; return specs(lerp(w[0][0] + 6 * s, h[0], g), lerp(w[0][1] - 32 * s, h[1] - 5.5 * s, g), s * lerp(.68, .585, g), lerp(-20, p.head.tilt || 0, g)); })()), joints: r.joints }; }
function room(o) { o = o || {}; var S = 1.2, hx = 180, hy = 600, ex = hx + 193, b = AN ? Math.sin(T0 * 1.6) : 0, pt = PERSON.side({ x: hx, y: hy, s: S, dir: -1, rot: 90, outfit: "patient", face: { eyes: 1.15 }, breath: .5 + .5 * b }), sg = PERSON.side({ x: 596, y: 478, s: S, dir: -1, lean: 6, breath: .5 - .4 * b, outfit: "surgeon", face: { mask: "surgical", eyes: 1 }, legs: [{ hip: 78, knee: 100, ankle: -6 }, { hip: 66, knee: 92, ankle: -6 }], arms: [{ sh: 24 + b, el: 36, hand: "relaxed" }, { sh: 40 - b, el: 26, hand: "relaxed" }] });
  return LZ.room() + LZ.machine(ex, hy - 100, .9, { on: o.on }) + LZ.stool(608, 506) + (o.on ? P("M" + (ex - 12) + " " + (hy - 104) + " H" + (ex + 12) + " L" + (ex + 9) + " " + (hy - 18) + " H" + (ex - 9) + " Z", "url(#lzBeamV)", 0, ' opacity="' + f(.5 + .4 * Math.sin(T0 * 26)) + '"') : "") + LZ.bedSide(-20, hy + 32, 470) + pt.svg + sg.svg; }

// 1–3 the hook
panel("بتبقى صاحي… وعينك مفتوحة", LZ.eye(320, 440, 1.02, { flap: an(5, .5, function (t) { return .18 + .5 * sm(.2, 3.6, t); }), light: "ring", spots: AN ? sm(3.4, 4, T0 % 5) : .001, pupil: 40 }) + LZ.spatula(an(5, 372, function (t) { return 392 - 26 * sm(.2, 3.6, t); }), an(5, 422, function (t) { return 474 - 116 * sm(.2, 3.6, t); }), 1.02, 150) + SM.billow(3, [[330, 440], [392, 340], [372, 230], [440, 120], [420, -40]], 9, 46, 11, "W", { sp: .1, op: .6, spread: .35 }) + lab(200, 632, 130, 742, "ماسك الجفون", Q.BLUE) + lab(258, 414, 118, 70, "القشرة مرفوعة", Q.RED));
panel("وبتشم ريحة زي شعر محروق… طالعة من عينك", SM.billow(5, [[330, 660], [240, 560], [180, 400], [230, 220], [150, 20]], 20, 80, 14, "N", { sp: .08, op: .6, spread: .5 }) + SM.billow(6, [[400, 660], [480, 540], [470, 400], [540, 220], [500, 20]], 18, 76, 13, "N", { sp: .08, op: .55, spread: .5 }) + LZ.burntHair(330, 420, 1) + lab(330, 668, 510, 735, "بيكور ويسود", Q.INK));
panel("والغريب إن مفيش حاجة بتتحرق", room({ on: 1 }) + lab(373, 510, 180, 440, "الليزر", Q.VIO) + lab(478, 296, 560, 170, "الميكروسكوب", Q.INK));

// 4–6 why sight blurs
panel("القرنية بتجمّع الضوء على الشبكية", LZ.eyeCut(300, 390, 1.12, { focus: 1 }) + lab(96, 340, 100, 150, "القرنية", Q.BLUE) + lab(184, 420, 160, 680, "عدسة العين", Q.INK) + lab(474, 360, 520, 130, "الشبكية", Q.OR) + chip(320, 742, "نظر سليم: صورة واضحة", Q.TEAL));
panel("في قصر النظر الضوء بيتجمّع قبلها", LZ.eyeCut(284, 390, 1.12, { focus: .76, long: 1.13 }) + lab(433, 384, 330, 130, "اتجمّع هنا", Q.RED) + lab(482, 372, 510, 690, "الشبكية ورا", Q.OR) + chip(230, 742, "البعيد مزغلل", Q.RED));
panel("زي بروجيكتور صورته مش مظبوطة", R(-10, -10, 660, 600, "#d9cdb2", 0) + R(-10, 590, 660, 220, "#8a6a4a", 0) + L("M-10 590 H650", Q.INK, 2.4) + (function () { var k = AN ? sm(1, 3, T0 % 4.5) : 0, bl = k < .9; return P("M296 600 L60 60 H580 L312 600 Z", "url(#lzThrow)", 0, ' opacity=".55"') + LZ.wallPic(60, 60, 520, 330, R(0, 0, 520, 330, "#bfe0ee", 0) + SM.strip(0, 210, 520, { s: .4, seed: 23 }) + R(0, 210, 520, 120, "#6a655d", 1.6) + SM.microbus(36, 300, .92, {}), bl); })() + LZ.projector(250, 640, .92));

// 7–8 what the operation does; the drop
panel("الليزك بينحت القرنية لحد ما الصورة تتظبط", LZ.eyeCut(300, 390, 1.12, { focus: 1, flat: 1, old: 1 }) + lab(76, 372, 170, 660, "كانت محدّبة أكتر", Q.RED) + lab(96, 330, 130, 130, "اتنحتت سنة", Q.VIO) + lab(474, 380, 470, 70, "اتظبطت على الشبكية", Q.TEAL));
panel("الأول قطرة بنج", LZ.eye(320, 450, 1.02, { spec: false }) + LZ.bottle(330, 262, .84, 8) + LZ.drop(332, an(1.6, 320, function (t) { return 290 + 130 * Math.min(1, t * t * 1.1); }), .9, 1.05) + lab(366, 180, 510, 120, "مخدّر موضعي", Q.BLUE));

// 9–11 the ring, the bubbles, the flap
panel("وحلقة بتشفط على عينك وتثبّتها", LZ.eye(320, 420, 1, { ring: { press: 1, tube: true }, light: "ring" }) + lab(480, 100, 520, 200, "خرطوم الشفط", Q.BLUE) + lab(190, 520, 140, 720, "حلقة معدن", Q.INK));
panel("أول ليزر بيعمل فقاقيع جوه القرنية", LZ.corneaCut(320, 440, 1, { bub: an(4, .62, function (t) { return .02 + .97 * t / 4; }) }) + SM.lens(150, 150, 128, G("translate(150 146) scale(.98)", LZ.eye(0, 0, 1, { bubbles: an(4, .62, function (t) { return .02 + .97 * t / 4; }), light: "ring" }))) + lab(420, 520, 530, 660, "فقاقيع", Q.BLUE) + chip(150, 300, "من فوق", Q.INK));
panel("القشرة: بسُمك ورقة، وطرفها لسه ماسك", LZ.corneaCut(320, 440, 1, { lift: an(4, .55, function (t) { return .04 + .8 * sm(.2, 3, t); }) }) + lab(495, 462, 520, 640, "الطرف الماسك", Q.RED) + lab(362, 210, 180, 150, "القشرة", Q.OR) + (AN ? "" : L("M250 310 H354 M344 303 L356 310 L344 317 M500 310 H440 M450 303 L438 310 L450 317", Q.INK, 3.4)) + chip(176, 312, "سُمك ورقة", Q.INK));
panel("زي غلاف الكتاب", LZ.book(470, 640, 1.18, an(4, .5, function (t) { return .02 + .8 * sm(.2, 3, t); })) + lab(470, 600, 540, 740, "الكعب ماسك", Q.RED));

// 12–14 the second laser
panel("الليزر التاني: أشعة فوق بنفسجية بتنحت تحت القشرة", LZ.corneaCut(320, 440, 1, { lift: 1, abl: an(4, .8, function (t) { return sm(0, 3.6, t); }), uv: true }) + lab(330, 160, 130, 90, "فوق بنفسجي", Q.VIO) + lab(290, 330, 120, 300, "حبيبات بتطير", Q.OR));
panel("مابتحرقش… بتفك روابط النسيج", LZ.bonds(320, 400, 1, AN ? {} : { k: .62 }) + lab(200, 402, 170, 700, "روابط اتفكت", Q.VIO) + lab(352, 318, 500, 110, "ده اللي بتشمه", Q.OR));
panel("بيشيل حتة أرفع من الشعرة خمس مرات", LZ.hairScale(320, 390, 1, {}) + chip(320, 100, "شعرة", Q.BR) + lab(140, 506, 208, 436, "اللي بيتشال لدرجة واحدة", Q.RED) + chip(320, 720, "خمسة منهم = شعرة", Q.INK));

// 15–16 the tracker, the flap goes back
panel("كاميرا بتتابع عينك مئات المرات في الثانية", (function () { var k = AN ? T0 : 1.9, lk = [44 * Math.sin(k * 1.7), 14 * Math.sin(k * 2.3)]; return LZ.eye(320, 420, 1.02, { flap: 1, ablate: .6, spots: 1, tracker: true, look: lk, light: "ring" }); })() + chip(320, 742, "العين تتحرك… الليزر يتحرك معاها", Q.RED));
panel("القشرة ترجع وتلزق من غير ولا غرزة", (function () { var u = an(5, .5, function (t) { return t / 5; }), a = Math.sin(u * 18) * .5; return LZ.eye(320, 420, 1.02, { flap: 0, light: "ring" }) + LZ.sponge(330 + 72 * Math.cos(a), 430 + 70 * Math.sin(a) + 14, .95, 38, true); })() + lab(250, 480, 130, 700, "حرف القشرة", Q.BLUE) + lab(440, 412, 520, 110, "سفنجة بتنشّف", Q.INK));

// 17–18 not every eye
panel("واحد من كل ستة قرنيته مخروطية", [["casual", {}], ["woman", { hair: "long", fem: true }], ["office", {}], [{ base: "casual", colors: { shirt: "#c98a3a", shirtD: "#9a6522" } }, {}], ["womanHijab", {}], ["home", {}]].map(function (q, i) { var hot = i === 3, x = 118 + (i % 3) * 202, y = 196 + Math.floor(i / 3) * 372; return (hot ? E(x, y + 4, 98, 184, "#c3203a", 0, ' opacity=".2"') + E(x, y + 4, 98, 184, "none", 0, ' stroke="#c3203a" stroke-width="5" stroke-dasharray="14 9"') : "") + PERSON.front(Object.assign({ x: x, y: y, s: .8, outfit: q[0], breath: .5 + .5 * Math.sin(T0 * 1.6 + i), face: { eyes: 1, brows: hot ? "worried" : "neutral", mouth: hot ? "neutral" : "smile" } }, q[1])).svg; }).join(""));
panel("القرنية المخروطية… الليزك خطر عليها", LZ.eyeCut(220, 220, .62, { cone: 1 }) + lab(84, 226, 250, 52, "بارزة ورفيّعة", Q.RED) + LZ.topo(170, 570, 136) + LZ.topo(470, 570, 136, true) + chip(170, 742, "سليمة", Q.TEAL) + chip(470, 742, "مخروطية", Q.RED));

// 19 after forty
panel("بعد الأربعين عدسة العين بتنشف", LZ.lens(170, 390, 1.12, false, an(3, .7, function (t) { return .5 + .5 * Math.sin(t * 2.09); })) + LZ.lens(470, 390, 1.12, true) + chip(170, 742, "طرية: بتتني وتقرا", Q.TEAL) + chip(470, 742, "ناشفة", Q.RED));
panel("وممكن تحتاج نضارة قراية", reader(330, 800, 2.75, tm("glassesOn", 2.6)).svg);

// 20 link, 21 the end
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(LZ.eye(320, 400, 1.02, { light: "ring" }), 2.2, { phase: "in" }));
panel("ومتدعكش عينك بعدها", rub(320, 800, 2.75, tm("rubEyes", 2.6)).svg + xmark(560, 100, 1.7));
panel("بدأت سنة ٨١… من بواقي ديك رومي", LZ.turkey(320, 380, .52) + chip(320, 700, "بواقي عزومة سنة ١٩٨١", Q.BR));
panel("ليزر أخضر حرق… والفوق بنفسجي قطع نضيف", LZ.slice(320, 500, 1.02) + chip(320, 742, "غضروف من رجل الديك", Q.BR) + chip(200, 160, "فوق بنفسجي", Q.VIO) + chip(436, 160, "ليزر أخضر", "#2f8a45") + okmark(200, 676, 1.2) + xmark(436, 676, 1.1));
