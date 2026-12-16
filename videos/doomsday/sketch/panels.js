// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
var D = DS, X = D.C;
function dark(inner, bg) { return '<rect width="640" height="786" fill="' + (bg || "#1b1512") + '"/>' + inner; }
function rays(cx, cy, col, n, op) { var o = ""; for (var i = 0; i < n; i++) { var a = i / n * 6.283; o += '<path d="M' + cx + ' ' + cy + ' L' + D.f(cx + Math.cos(a) * 900) + ' ' + D.f(cy + Math.sin(a) * 900) + ' L' + D.f(cx + Math.cos(a + 3.14 / n) * 900) + ' ' + D.f(cy + Math.sin(a + 3.14 / n) * 900) + 'Z" fill="' + col + '" opacity="' + (op || .08) + '"/>'; } return o; }
// 1 hook: the helmet, battle-worn, smoking, eyes still lit
panel("الراجل اللي ضحّى بنفسه وأنقذ الكون كله…", dark(rays(320, 360, "#ffcf8a", 18, .06) + D.helmet(320, 360, 1.32, { damage: 1, glow: .8, smoke: 1, sparks: 1 }), "#241a14"));
// 2 hook: back in the cinema, the helmet on the screen, a ticket
panel("راجع السينما…", D.cinema({ screen: '<rect x="110" y="88" width="420" height="214" fill="#2a1d18"/>' + rays(320, 195, "#ffd58a", 16, .1) + D.helmet(320, 200, .42, { glow: 1 }) }) + D.ticket(330, 690, 1, {}));
// 3 hook: the split face, Iron Man and Doom
panel("بس المرة دي… هو الشرير.", dark(rays(320, 393, "#7dff8a", 16, .07) + D.splitFace(320, 380, .95, {}), "#0f1a12"));
// 4 the gauntlet with the six stones
panel("ست أحجار… اتجمعوا في قفاز واحد", dark('<rect width="640" height="786" fill="url(#dsspace)"/>' + D.gauntlet(320, 380, 1.05, { lit: 1 }), "#120e1e"));
// 5 Doom's mask in the hood
panel("أخطر عدو… بماسك حديد على وشه", dark(D.doomMask(320, 400, 1.05, { lightning: 1 }), "#0d150f"));
var SPACE = '<rect width="640" height="786" fill="url(#dsspace)"/>' + D.stars(140, 3);
// 6 bumper: 38 films
panel("تمانية وتلاتين فيلم… أو دقيقة", D.filmStack(220, 640, 34) + '<circle cx="470" cy="420" r="110" fill="#f4f2ea" stroke="#2a2016" stroke-width="4"/><circle cx="470" cy="420" r="94" fill="none" stroke="#bd552f" stroke-width="10" stroke-dasharray="420 600" transform="rotate(-90 470 420)"/><rect x="455" y="292" width="30" height="20" rx="4" fill="#2a2016"/><path d="M470 420 L470 340" stroke="#2a2016" stroke-width="5" stroke-linecap="round"/>' + D.txt(470, 470, "1:00", 34, "#2a2016", 900, "middle", "'Noto Serif'"));
// 7 the snap: Thanos's arm, half the crowd turns to dust
panel("طرقع صوابعه… ونص الكائنات اختفت", '<rect width="640" height="786" fill="#e9d7b8"/>' + D.crowd(770, .82, { n: 5, gone: [1, 3], k: .65 }) + '<g transform="translate(500 170) rotate(-40) translate(-500 -170)">' + D.snapArm(500, 170, .4) + '</g>');
// 8 Tony's snap
panel("توني ستارك طرقع هو كمان… ومات", dark('<rect width="640" height="786" fill="#2a2420"/>' + (function(){ var m = D.suitMan(300, 740, 1.2, { damage: .6, arms: [{ rel: [-26, 124], bend: 1, hand: "relaxed" }, { rel: [70, -110], bend: -1, hand: "fist" }] }); var w = m.joints.wr[1]; return '<path d="M0 700 Q160 660 320 690 T640 680 L640 786 L0 786 Z" fill="#3a302a" stroke="#2a2016" stroke-width="2"/>' + m.svg + D.glowDot(w[0], w[1] - 20, 150, 'dsglowo', .8) + D.gauntlet(w[0], w[1] - 30, .17, { lit: 1, snap: 1 }); })()));
// 9 Loki escapes with the Tesseract
panel("لوكي هرب بحجر منهم…", dark('<rect width="640" height="786" fill="#14202a"/>' + D.glowDot(420, 300, 260, 'dsglowb', .3) + D.loki(300, 740, 1.15)));
// 10 time cracks into branches
panel("والزمن اتشرخ لأكوان مالهاش آخر", SPACE + D.timelineTree(320, 760, 0, 1));
// 11 the mirror
panel("زي مراية اتكسرت… كل حتة دنيا لوحدها", '<rect width="640" height="786" fill="#e9dcc2"/>' + D.mirror(320, 390, 1));
// 12 two universes crash
panel("كونين يخبطوا في بعض… الاتنين بيتمسحوا", SPACE + D.collide(320, 390, .9, 0));
// 13 Kang fired
panel("مارفل رفدت الممثل اللي بيلعبه", '<rect width="640" height="786" fill="#e9dcc2"/>' + D.directorChair(500, 740, .9, { name: "KANG", torn: 1 }) + D.clapper(270, 330, .95, { stamp: 1, rot: -6 }));
// 14 link in bio (the shared hook over the last scene)
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame('<rect width="640" height="786" fill="#e9dcc2"/>' + D.clapper(270, 380, 1, { stamp: 1, rot: -6 }), 3.2, { phase: "in" }));
// 15 the phone call
var PH = { x0: 190, y0: 130, x1: 450, y1: 650 }, HH = PERSON.handHold(PH, 1.05, { sleeve: "#d79b8e" });
panel("كلموا روبرت داوني جونيور…", '<rect width="640" height="786" fill="#e9dcc2"/>' + HH.back + D.callPhone(320, 390, 1) + HH.front);
// 16 Doom full figure before his castle
panel("دكتور دوم… بماسك حديد على وشه", dark('<rect width="640" height="786" fill="#132016"/>' + D.castle(560) + '<rect y="560" width="640" height="226" fill="#0e160f"/>' + D.doomFull(320, 760, 1.25, { lightning: 1 }), "#132016"));
// 17 the crib and the steel hand
panel("كان واقف جنب بيبي الفانتاستك فور", '<rect width="640" height="786" fill="#e9dcc2"/><path d="M380 0 L640 0 L640 560 L470 560 Q430 300 380 0 Z" fill="#2a2016" opacity=".25"/>' + D.crib(300, 640, 1) + D.steelHand(460, 430, 1.25, -6));
// 18 the teams assembling
panel("الأفنجرز، والفانتاستك فور، والإكس مِن…", '<rect width="640" height="786" fill="#e9dcc2"/>' + D.capShield(320, 260, 150, 0) + D.badge(140, 560, 80, "a") + D.badge(320, 600, 80, "4") + D.badge(500, 560, 80, "x"));
// 19 the multiverse with the masked man in the middle
panel("وفي النص راجل واحد بماسك حديد", SPACE + D.universe(120, 170, 90, ["#9ad0ff", "#2f62c8"], 0) + D.universe(540, 220, 80, ["#ffd09a", "#d0662f"], 0, { glow: 'dsglowo' }) + D.universe(110, 640, 80, ["#b6ffb0", "#2f9a4a"], 0, { glow: 'dsglowg' }) + D.universe(540, 640, 90, ["#e0b6ff", "#7a3fc8"], 0) + D.doomFull(320, 740, 1.05, { lightning: 1, arms: [{ rel: [-110, -40], bend: 1, hand: "open" }, { rel: [110, -40], bend: -1, hand: "open" }] }));
// 20 Comic-Con: the mask comes off
panel("قلع ماسك دوم قدام آلاف الناس", D.stage({ lift: 1 }));
