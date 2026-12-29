/* the review sheet of «الشبورة على الطريق»: one drawing per key line. anim=1 + motion.js plays the acted ones */
var IK = "#2a2016", T0 = window.__t, AN = /anim=1/.test(location.search) || window.__anim, L_ = PR.lerp, S_ = PR.sm, A_ = PR.at; function tm(name, hold) { return AN ? T0 % (MOCAP.clip(name).dur + .3) : hold; }
function blue(x, y, r, k) { return CI.el(x, y, r, r, "#10161b", 5) + CI.el(x, y, r - 7, r - 7, "none", 0, ' stroke="url(#fcChr)" stroke-width="5"') + (k > .05 ? FD.bl(16, CI.el(x, y, r * .7, r * .6, "#3a8bff", 0, ' opacity="' + .75 * k + '"')) : "") + FD.beam(x + r * .16, y, r / 37, "hi", k > .5 ? "#7db8ff" : "#3a4650"); }
// 1 · the hook: the driver's own view, the beams, the lorry nobody sees
panel("لو سايق في الشبورة…", (function () { var k = AN ? S_(1.3, 1.6, T0) : 1; return A_(0, 0, .5, FD.cabin({ k: k, v: 100, speed: 60, over: '<g opacity="' + L_(.95, .5, k) + '">' + FD.truck(262, 800, L_(.3, .42, AN ? T0 / 3 : .7), { lit: 1 }) + '</g>' })); })());
// 2 · the fingers push the stalk (the push is measured on a real one)
panel("وفتحت النور العالي عشان تشوف…", (function () { var p = AN ? FD.push(T0 - 1) : 1, k = p > .85 ? 1 : 0; return A_(-60, 262, .95, FD.stalk({ p: p })) + blue(320, 118, 96, k); })());
// 3 · your own eyes
panel("إنت كده عميت نفسك…", FD.eyes({ sq: AN ? S_(.6, 1, T0) - .35 * S_(2.2, 2.6, T0) : .85 }));
// 4 · the other driver
panel("وعميت اللي جاي قدامك!", FD.blinded({ t: AN ? Math.max(0, T0 - .5) % 2.6 : .95, k: AN ? S_(.3, .9, T0) : 1 }));
// 5 · the real crash, December 2026
panel("حادثة الصحراوي", FD.desert({}) + chip(120, 250, "12 مصاب", "#a3261c"));
// 6 · what it is
panel("سحابة نازلة على الأرض", FD.cloud({ d: AN ? S_(.4, 2.6, T0) : 1 }) + CI.arrow(560, 130, 560, 330, "#bd552f", 18));
// 7 · how it forms
panel("الأرض بتبرد… والبخار يبقى نقط مية", (function () { var k = AN ? S_(.3, 3, T0) : .82; return FD.night({ k: k }) + FD.condense(170, 244, 128, k * .8); })());
// 8 · the breath on the mirror
panel("زي لما تنفخ في المراية", FD.mirror({ k: AN ? S_(.2, 1.4, T0) : 1 }));
// 9 · the high beam
panel("النور العالي بيخبط في النقط ويرجع في عينك", FD.beams({ k: 1 }) + FD.view(200, 606, 420, 160, { k: 1, over: '<rect width="1280" height="600" fill="#fff" opacity=".6"/>' }) + chip(108, 690, "اللي بتشوفه", "#4a6f8a"));
// 10 · inside one drop
panel("كل نقطة بترجّع حتة من النور", FD.optics({ u: AN ? S_(.2, 2, T0) : 1 }));
// 11 · the torch in the steam
panel("زي كشاف في حمام مليان بخار", FD.bath({ t: tm("raiseTorch", 2.4) }));
// 12 · the low beam
panel("النور الواطي نازل على الأسفلت", FD.beams({ k: 0 }) + FD.view(200, 606, 420, 160, { k: 0, vis: 60 }) + chip(108, 690, "اللي بتشوفه", "#4a6f8a"));
// 13 · and the road shows
panel("والطريق يبان", A_(0, 0, .5, FD.cabin({ k: 0, v: 30, speed: 30, scene: FD.rear(640, 520, .17, { red: .9 }) })));
// 14 · the link
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(A_(0, 0, .5, FD.cabin({ k: 0, v: 30, speed: 30, id: 2 })), AN ? T0 : 2.2, { phase: "in" }));
// 15 · 80 metres to stop
panel("على سرعة 100… محتاج حوالي 80 متر تقف", FD.braking({ k: AN ? S_(.2, 2.4, T0) : 1 }) + FD.dial(320, 150, 116, { n: 8, u: 20, v: 100 / 160, minor: 4, txt: "km/h", red: 5 }));
// 16 · 50 m of sight
panel("وإنت شايف 50 بس!", FD.fifty({}) + CI.arrow(628, 678, 246, 678, "#4a6f8a", 20) + chip(440, 728, "آخر اللي شايفه", "#4a6f8a") + CI.no(128, 700, 42));
// 17 · one after the other
panel("خبطة ورا خبطة", FD.pile({ u: AN ? S_(.2, .7, T0) : 1 }));
// 18 · following the red lamps
panel("بيلزق في النور الأحمر… وفاكر إنه في أمان", FD.glued({ brake: AN ? S_(1.6, 1.7, T0) : .8 }));
// 19 · do not stop on the road
panel("تقف مكانك؟ لأ!", FD.stopped({ u: AN ? S_(.2, 3, T0) : .85 }) + CI.no(166, 330, 62));
// 20 · the rules
panel("يعني من الآخر", FD.rules({}));
// 21 · out of the road
panel("اطلع بره الطريق واستنى الشمس", A_(-24, 256, .56, FD.station({ up: AN ? S_(0, 3.6, T0) : .6 })) + FD.sedan(150, 716, 1.02, { col: "#d8483a" }));
// 22 · the glass
panel("والخطر ممكن يكون في إزازك إنت", A_(0, 0, .5, FD.cabin({ k: 0, v: 0, speed: 0, id: 3, glass: FD.mist(0) })));
// 23 · the simulator experiment
panel("الصورة بهتت… فزوّدوا السرعة من غير ما يحسوا", (function () { var k = AN ? S_(.6, 3, T0) : 1; return FD.sim({ v: L_(85, 101, k), fade: k, t: AN ? T0 : 3 }) + chip(150, 60, "85 ← 101", "#a3261c"); })());
// 24 · clear it before you move
panel("شغّل التكييف على الإزاز لحد ما ينضف", (function () { var m = AN ? S_(.8, 3.4, T0) : .55, cl = '<svg x="20" y="18" width="600" height="300" viewBox="0 110 1280 640" preserveAspectRatio="none">' + FD.cabin({ k: 0, v: 0, speed: 0, id: 4, glass: FD.mist(m) }) + '</svg>'; return A_(-100, 330, .74, FD.climate({ on: 1 })) + WM.pressHand(310, 530, 1, 0) + FD.bl(4, CI.R(26, 28, 600, 300, "#1b1712", 10, 0, ' opacity=".45"')) + cl + '<rect x="20" y="18" width="600" height="300" rx="8" fill="none" stroke="#f6f1e4" stroke-width="9"/><rect x="20" y="18" width="600" height="300" rx="8" fill="none" stroke="#2a2016" stroke-width="3"/>'; })());
// 25 · the end
panel("ودي كانت حكاية الشبورة", FD.cloud({ d: AN ? 1 - S_(.2, 2.4, T0) : 0 }));
