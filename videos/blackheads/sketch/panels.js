// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
function P(x, y, s, lx, ly) { return [x + s * lx, y + s * ly]; }
function L(x, y, s, lx, ly, tx, ty, txt, col) { var p = P(x, y, s, lx, ly); return lab(p[0], p[1], tx, ty, txt, col); }
var CXp = Z.CX, SF = Z.SURF;
function zoomCut(o, s, cy) { s = s || 1.75; cy = cy == null ? 230 : cy; var x = 320 - s * CXp, y = 400 - s * cy; return { svg: Z.skinCut(x, y, s, o), x: x, y: y, s: s }; }

// 1 hook: the strip peeled off the nose, its sticky side full of plugs, fingers pulling it
var nx = -60, ny = 40, ns = .9, ST = Z.stripOnNose(nx, ny, ns, { peel: .75 });
panel("لو بتشيلي لزقة المناخير وتتبسطي…", Z.noseSide(nx, ny, ns, { dots: "filament", zone: [440, 330, 760, 540], back: 0 }) + ST.svg + PERSON.handTap(ST.corner, 2.55, .85, { sleeve: "#d79b8e" }));
// 2 hook: the used strip close up, the plugs standing on it, a zoom on three plugs
panel("…من النقط السودا اللي طلعت عليها", Z.stripFlat(320, 330, .88) + '<circle cx="440" cy="640" r="112" fill="#f3f0e8" stroke="#2a2016" stroke-width="3"/><clipPath id="z2"><circle cx="440" cy="640" r="110"/></clipPath><g clip-path="url(#z2)"><rect x="320" y="520" width="240" height="240" fill="#f3f0e8"/>' +
  [[400, 700, 70, 18, -1.9], [450, 690, 95, 22, -2.1], [500, 705, 60, 16, -1.7]].map(function (q, i) { return plugBig(q[0], q[1], q[2], q[3], q[4]); }).join("") + '</g>' +
  Z.line([[380, 560], [300, 430]], "#2a2016", 1.6) + lab(450, 690, 560, 530, "طرف غامق", Z.C.INK) + lab(466, 640, 530, 760, "زيت ناشف", Z.C.ORANGE));
function plugBig(x, y, L, w, an) { var ex = x + Math.cos(an) * L, ey = y + Math.sin(an) * L, nx2 = -Math.sin(an), ny2 = Math.cos(an);
  var pts = [[x + nx2 * w * .55, y + ny2 * w * .55], [ex + nx2 * w * .3, ey + ny2 * w * .3], [ex + Math.cos(an) * w * .35, ey + Math.sin(an) * w * .35], [ex - nx2 * w * .3, ey - ny2 * w * .3], [x - nx2 * w * .55, y - ny2 * w * .55]];
  var d = "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L") + " Z";
  return '<path d="M' + x + ' ' + y + ' l' + (L * .8) + ' ' + (L * .3) + '" stroke="#2a2016" stroke-width="' + w + '" opacity=".12" stroke-linecap="round"/><path d="' + d + '" fill="#e8d9a8" stroke="#2a2016" stroke-width="1.6"/>' +
    '<path d="' + d + '" fill="url(#bhv)"/><path d="M' + (x + nx2 * w * .2 + Math.cos(an) * L * .3) + ' ' + (y + ny2 * w * .2 + Math.sin(an) * L * .3) + ' L' + (ex + nx2 * w * .1) + ' ' + (ey + ny2 * w * .1) + '" stroke="#fff" stroke-width="' + (w * .25) + '" opacity=".7" stroke-linecap="round"/>' +
    '<ellipse cx="' + x + '" cy="' + y + '" rx="' + (w * .7) + '" ry="' + (w * .5) + '" fill="#3a2a1e" stroke="#2a2016" stroke-width="1.4"/>' + '<path d="M' + (ex - nx2 * w * .2) + ' ' + (ey - ny2 * w * .2) + ' l' + (Math.cos(an) * 6) + ' ' + (Math.sin(an) * 6) + '" stroke="#8a7a55" stroke-width="2"/>'; }
// 3 days later: the dots are back
panel("بعد كام يوم هتلاقيها رجعت", Z.noseSide(nx, ny, ns, { dots: "filament" }) + Z.calendar(130, 140, 1, "٣", "بعد") );
// 4 most of them aren't blackheads: the magnifier on the nose
panel("أغلبها مش رؤوس سودا أصلاً", Z.noseSide(nx, ny, ns, { dots: "filament" }) + Z.line([[P(nx, ny, ns, 640, 430)[0], P(nx, ny, ns, 640, 430)[1]], [330, 330]], "#2a2016", 1.6) + Z.poreMacro(260, 260, 170, { black: 2 }) + chip(150, 520, "رمادي: خيط دهني", "#6d6a64") + chip(420, 560, "أسود: رأس سودا", "#2a1c14"));
// 5 the gland, the oil, the canal
var c5 = { x: 20, y: 60, s: .95 };
panel("غدة صغيرة بتطلع زيت اسمه السيبم", Z.skinCut(c5.x, c5.y, c5.s, { fill: 1, flow: 1 }) + L(c5.x, c5.y, c5.s, CXp - 104, 372, 120, 300, "الغدة الدهنية", Z.C.ORANGE) + L(c5.x, c5.y, c5.s, CXp, 380, 500, 440, "السيبم", "#a07a20") + L(c5.x, c5.y, c5.s, CXp + 14, 200, 520, 220, "القناة", Z.C.BLUE) + L(c5.x, c5.y, c5.s, 60, 160, 90, 36, "الجلد", Z.C.OLIVE) + L(c5.x, c5.y, c5.s, 80, 610, 120, 740, "دهون", "#8a6a20"));
// 6 the filament: canal full, grey tip
var z6 = zoomCut({ fill: 1, flow: 1 }, 1.9, 220);
panel("ودي اسمها خيوط دهنية", z6.svg + L(z6.x, z6.y, z6.s, CXp - 30, SF + 8, 120, 70, "خيط دهني", "#6d6a64") + L(z6.x, z6.y, z6.s, CXp + 4, 260, 520, 400, "زيت", "#a07a20") + L(z6.x, z6.y, z6.s, CXp - 6, 214, 110, 560, "خلايا ميتة", Z.C.OLIVE));
// 7 candle wick
panel("زي فتيل الشمعة… لازم يفضل مليان", Z.candle(240, 440, .95, { cut: 1 }));
// 8 the strip takes the top only; the gland keeps working
var z8 = zoomCut({ fill: .85, strip: 1, flow: 1, tip: "filament" }, 1.25, 300);
panel("اللزقة بتشيل الطرف اللي فوق بس", z8.svg + L(z8.x, z8.y, z8.s, CXp + 15, SF - 60, 520, 70, "الطرف اتشال", "#6d6a64") + L(z8.x, z8.y, z8.s, CXp + 100, 380, 520, 690, "الغدة لسه شغالة", Z.C.ORANGE) + Z.arrow([P(z8.x, z8.y, z8.s, CXp + 40, 340), P(z8.x, z8.y, z8.s, CXp + 40, 200)], Z.C.ORANGE, 4));
// 9 glass under the tap
panel("زي الكوباية تحت الحنفية… تتملي تاني", Z.tapGlass(360, 330, .95, { k: .65, loop: 1 }));
// 10 the link-in-bio hook
panel("دوسي على اللينك اللي في البايو", LINKHOOK.frame(Z.skinCut(20, 60, .95, { fill: 1, flow: 1 }), 2.6, { phase: "in" }));
// 11 squeezing
var z11 = zoomCut({ fill: 1, squeeze: 1 }, 1.25, 260);
panel("الضغط بيمط جدار المسام ويهيّج الجلد", z11.svg + L(z11.x, z11.y, z11.s, CXp + 36, 190, 540, 470, "المسام بتوسع", Z.C.BLUE) + L(z11.x, z11.y, z11.s, CXp - 120, 260, 110, 560, "التهاب", "#b8433a"));
// 12 filament vs real blackhead
var a12 = Z.skinCut(-210, 250, .95, { fill: 1, tip: "filament" }), b12 = Z.skinCut(110, 250, .95, { fill: 1, tip: "blackhead" });
panel("طب والرؤوس السودا الحقيقية؟", '<clipPath id="h12a"><rect x="0" y="0" width="318" height="786"/></clipPath><clipPath id="h12b"><rect x="322" y="0" width="318" height="786"/></clipPath><g clip-path="url(#h12a)">' + a12 + '</g><g clip-path="url(#h12b)">' + b12 + '</g><path d="M320 0 V786" stroke="#2a2016" stroke-width="3"/>' +
  chip(160, 90, "خيط دهني", "#6d6a64") + chip(480, 90, "رأس سودا", "#2a1c14") + lab(P(110, 250, .95, CXp, SF - 16)[0], P(110, 250, .95, CXp, SF - 16)[1], 480, 190, "اتأكسد", Z.C.ORANGE));
// 13 the apple browning
panel("زي التفاحة لما تقطعيها وتسيبيها", Z.appleHalf(170, 420, .88, { brown: 0 }) + Z.appleHalf(470, 420, .88, { brown: 1 }) + chip(170, 150, "دلوقتي", Z.C.OLIVE) + chip(470, 150, "بعد ساعة", "#8a5a2a"));
// 14 the bottle turned to its label
panel("اقلبي العلبة ودوري على ساليسيليك أسيد", Z.bottle(320, 440, 1.05, { mark: 2 }));
// 15 salicylic acid dissolving into the oil, inside the pore
var z15 = zoomCut({ fill: 1, sal: 1, flow: 1 }, 1.6, 250);
panel("بيدوب في الزيت… فبيدخل جوه المسام", z15.svg + chip(470, 70, "ساليسيليك أسيد", Z.C.ORANGE) + Z.molecule(470, 140, 2.2, "sal", 0));
// 16 niacinamide calming the gland
var c16 = { x: -120, y: -220, s: 1.45 };
panel("ونياسيناميد، بيقلل الزيت", Z.skinCut(c16.x, c16.y, c16.s, { fill: .7, nia: 1, flow: 1 }) + chip(320, 60, "نياسيناميد", "#3f6f9c") + L(c16.x, c16.y, c16.s, CXp - 104, 372, 150, 720, "غدة أهدى", Z.C.ORANGE));
// 17 myth: pores have no muscles
var z17 = zoomCut({ fill: 1, nomuscle: 1 }, 1.7, 210);
panel("المسام مفيهاش عضلات أصلاً", z17.svg + chip(170, 70, "مية سخنة", "#b8433a") + chip(470, 70, "مية ساقعة", "#4a6f8a") + Z.drop(170, 215, 1.2, "#e98a6e", true) + Z.drop(450, 215, 1.2, "#8fc0e0", false) + chip(320, 740, "مفيش عضلة تفتح وتقفل", "#2a2016"));
// 18 melanin
var z18 = zoomCut({ fill: 1, tip: "blackhead", melanin: 1 }, 1.7, 190);
panel("الميلانين… نفس الصبغة اللي مدية بشرتك لونها", z18.svg + L(z18.x, z18.y, z18.s, 30 + 70 * 1, 178, 120, 620, "خلية ميلانين", "#6b3a20") + L(z18.x, z18.y, z18.s, CXp - 30, SF - 10, 520, 90, "صبغة غامقة", "#2a1c14"));
