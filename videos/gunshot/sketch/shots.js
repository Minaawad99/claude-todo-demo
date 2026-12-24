// ── «ليه الدكتور بيسيب الرصاصة جواك؟» — shots. Drawings: draw.js … draw4.js (GK.*, traced from real pictures, ../refs/SOURCES.md).
// Movement: hook.js (measured from real video). Camera: dead still on a drawing, then an eased fly onto the part being talked
// about and back. The drawings carry their own shading, so each panel is data-flat.
var W = [320, 393, 1], INKC = AK.C.INK, OR = AK.C.ORANGE, BL = AK.C.BLUE, OL = AK.C.OLIVE, RD = "#a3121f", FAT = "#8a5c14", NV = "#9a7212";
var DEF = AK.DEFS + GK.DEFS;
function own(s) { return paper() + DEF + '<g data-flat="1">' + s + '</g>'; }
function sh(start, cam, draw, tr) { shot(start, cam, function (u, d, t) { return own(draw(u, d, t)); }, { tr: tr || "fade" }); }
var HOLD = still(W[0], W[1], W[2]);
function up(k, s) { return G("", s, clamp(k)); }                                             // a label or a part comes in
function tagP(x, y, t, col, sz, k) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', SC.tag(x, y, t, col, sz)); }
function qm(x, y, k, sz) { k = pop(k == null ? 1 : k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<text x="0" y="' + f((sz || 150) * .34) + '" text-anchor="middle" style="font:900 ' + (sz || 150) + 'px \'Noto Sans Arabic\';fill:' + OR + ';paint-order:stroke;stroke:#f6efdc;stroke-width:14px;stroke-linejoin:round">؟</text>'); }
function on(a, b, cam) { var o = startOf(b) - startOf(a); return function (u) { return cam(u + o); }; }   // the camera move that began in shot a carries on in shot b
function lens(c, s) { return G('translate(' + f(c[0]) + ' ' + f(c[1]) + ') scale(' + (1 / c[2]).toFixed(4) + ') translate(-320 -393)', s); }   // panel coordinates while the camera sits at c
function view(c, s) { return G('translate(320 393) scale(' + c[2] + ') translate(' + f(-c[0]) + ' ' + f(-c[1]) + ')', s); }                  // a drawing seen from camera c inside a still panel
function crossAt(x, y, r, k) { k = pop(k); return k <= 0 ? "" : G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', SC.cross(x, y, r)); }
function okAt(x, y, r, k) { k = clamp(k); if (k <= 0) return ""; var d = 'M' + (x - r) + ' ' + (y + r * .1) + ' L' + (x - r * .25) + ' ' + (y + r * .8) + ' L' + (x + r) + ' ' + (y - r * .8); return draw(d, k, INKC, r * .5) + draw(d, k, "#5b8a3a", r * .32); }
function since(a, t) { return t - startOf(a); }                                               // seconds since a shot began, for states that run over several shots
function len(a, b) { return startOf(b) - startOf(a); }

// ════ the hook, one continuous take, on the voice's clock ════
var HT = HOOK.T, E0 = LN[0].end, S1 = LN[1].start, S2 = LN[2].start, S3 = LN[3].start;
var VH = E0 * .47, VC = E0 + .3, VM = S1 - 1.55;                                               // the hit («ورصاصة طايشة»), the hit seen close («رجلك»), back on the man
function hookClock(t) { return t < VH ? HT.H + (t - VH) : t < VC ? lerp(HT.H, HT.HIT2, (t - VH) / (VC - VH)) : lerp(HT.HIT2, HT.OUT, clamp((t - VC) / (VM - VC))); }
function tHook(h) { return h < HT.H ? VH + h - HT.H : h < HT.HIT2 ? lerp(VH, VC, (h - HT.H) / (HT.HIT2 - HT.H)) : lerp(VC, VM, (h - HT.HIT2) / (HT.OUT - HT.HIT2)); }
var F1 = LN[1].start + (LN[1].end - LN[1].start) * .39, F2 = LN[1].start + (LN[1].end - LN[1].start) * .74;   // «وساب الرصاصة», «وقالك روّح»
window.HOOKT = { VH: VH, VC: VC, VM: VM, F1: F1, F2: F2, tHook: tHook };
var GLOVE = Object.assign({}, PERSON.colors, { skin: "#8fc0d6", skinD: "#5f95ae", skinL: "#c4e2ee" });
// at the doctor's: the swollen, discoloured thigh, a gloved hand wipes round the hole
function treated(u, t) { var W0 = GK.WND(), z = 1.08, a = u * 5.2, x = W0[0] + 34 + 34 * Math.cos(a), y = W0[1] + 8 + 26 * Math.sin(a), k = ease(u / .5), dx = 320 * (1 - k), dy = 120 * (1 - k);
  return '<rect x="-60" y="-60" width="780" height="920" fill="#cfdcd6"/><rect x="-60" y="430" width="780" height="430" fill="#b4c9c1"/>' + G('translate(320 393) scale(' + z + ') translate(-292 -372)', GK.legOut({ swell: ease((u + .3) / 1.1), bruise: ease((u + .2) / 1.1), flaps: 0 }) +
    G('translate(' + f(dx) + ' ' + f(dy) + ')', GK.gauze(x + 6, y + 8, 104, 84, 12 + 8 * Math.sin(a), { layers: 3, stain: .8 * ease(u / 1.2), sx: -14 }) + GK.bigHand([x + 86, y + 52], 200 * Math.PI / 180, "flat", 1, 3.5, GLOVE, false) + GK.forearm([640, 640], [x + 92, y + 62], 150, 86, "#f4f6f4", "#a9b6b2", "#8fc0d6"))); }
function filmClose(u) { var k = ease((u - .15) / 1), b = GK.track(.97); return '<rect x="-60" y="-60" width="780" height="920" fill="#e9edf0"/>' + view([lerp(320, b[0] + 60, k), lerp(393, b[1] + 40, k), 1 * Math.pow(2.05, k)], GK.film(0, 0, 1) + '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(46 + 3 * Math.sin(u * 7)) + '" fill="none" stroke="' + OR + '" stroke-width="5" opacity="' + f(ease((u - .35) / .3)) + '"/>'); }
function xf(t, a, x, A, B) { return t < a ? A() : t >= a + x ? B() : A() + G("", B(), clamp((t - a) / x)); }
// a pattern inside a hidden card paints nothing, so each card carries its own copies of the patterns
var PATS = (DEF.match(/<pattern id="[^"]+"/g) || []).map(function (m) { return m.slice(13, -1); });
function ownPats(s, tag) { PATS.forEach(function (id) { s = s.split('id="' + id + '"').join('id="' + id + tag + '"').split('url(#' + id + ')').join('url(#' + id + tag + ')'); }); return s; }
function hookScene(t) {
  if (t < VM + .35) return xf(t, VM, .35, function () { return HOOK.frame(Math.min(hookClock(t), HT.OUT - .001)); }, function () { return HOOK.man(HT.MAN + t - VM); });
  if (t < F1) return xf(t, S1 - .15, .3, function () { return HOOK.man(HT.MAN + t - VM); }, function () { return treated(t - S1 + .15, t); });
  if (t < F2) return xf(t, F1, .25, function () { return treated(t - S1 + .15, t); }, function () { return filmClose(t - F1); });
  return xf(t, F2, .3, function () { return filmClose(t - F1); }, function () { return GK.clinic() + tagP(530, 200, "روّح!", OR, 44, at(t, F2 + .1, .35)) + okAt(428, 205, 32, at(t, lerp(S2, LN[2].end, .45), .45)); });
}
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) { window.__t = t;
  return ownPats(DEF + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)"><rect width="608" height="660" fill="#eee5d0"/>' + G('translate(0 -44) scale(.95)', hookScene(t)) + '</g>', "I"); };
SCENE.bumper = function (u, t) { window.__t = t; return DEF + '<rect width="180" height="200" fill="#eee5d0"/>' + GK.bullet(90, 104, 2.1, -18 + 3 * Math.sin(t * 2), { mush: .5 }); };

// ════ 4 · what does the bullet do the moment it goes in? ════
var TI = GK.thighInside, CT = [168, 300, 1.8];
sh(4, HOLD, function (u, d) { var k = clamp(u / Math.max(.5, d - .15)); return GK.bokeh(1.7) + view([lerp(150, 92, ease(k)), 287, 1.5], GK.trouser({ hit: clamp((k - .97) * 5), hole: k > .97 ? 1 : 0 }) + GK.blow(k)) + qm(520, 130, at(u, .1, .4), 160); });
function plough(t) { var v = since([4, 1], t); return .04 + .96 * Math.pow(clamp(v / (len([4, 1], [5, 1]) * .92)), .9); }
sh([4, 1], HOLD, function (u, d, t) { return view([lerp(110, 168, at(u, 0, 1.2)), 295, 1.8], TI({ head: plough(t), blood: 0 })); });
sh(5, HOLD, function (u, d, t) { return view(CT, TI({ head: plough(t), blood: 0 })); });
sh([5, 1], HOLD, function (u) { return view(CT, TI({ head: 1, blood: .1 * at(u, .2, 1) })) + up(at(u, .1, .3), SC.lab(250, 364, 420, 640, "النفق", INKC, 34)); });
sh([5, 2], HOLD, function (u) { return view(CT, TI({ head: 1, blood: .1 })) + SC.lab(250, 364, 420, 640, "النفق", INKC, 34) + up(at(u, .1, .25), SC.lab(126, 520, 60, 640, "الجلد", BL, 32)) + up(at(u, .45, .25), SC.lab(176, 590, 96, 742, "الدهون", FAT, 32)) + up(at(u, .85, .25), SC.lab(420, 180, 480, 90, "العضلة", RD, 34)); });
// 6 · the muscle is pushed out and springs back, like water under a brick
var CV = [150, 292, 1.5];
sh(6, HOLD, function (u) { return view(CV, TI({ head: 1, blood: 0, cav: .06 * (1 + Math.sin(u * 8)) })) + up(at(u, .1, .3), SC.lab(430, 190, 480, 90, "العضلة", RD, 34)); });
sh([6, 1], HOLD, function (u) { var k = at(u, 0, .6), b = 6 * Math.sin(u * 9); return view(CV, TI({ head: 1, blood: 0, cav: k })) + up(k, SC.arrow([[270, 250], [270, 120 - b]], 13, OR) + SC.arrow([[270, 520], [270, 660 + b]], 13, OR)); });
sh([6, 2], HOLD, function (u) { var c = u < .12 ? 1 : Math.exp(-(u - .12) * 4) * Math.cos((u - .12) * 13); return view(CV, TI({ head: 1, blood: .05, cav: Math.max(0, c) })); });
sh([6, 3], HOLD, function (u, d) { return GK.brick(.04 + .93 * clamp(u / Math.max(.8, d))); });
// 7 · the most dangerous thing right now?
sh(7, HOLD, function (u) { return HOOK.man(HT.MAN + 1.6 + u) + qm(530, 150, at(u, .1, .4), 170); });
sh([7, 1], fly(W, [285, 545, 2.3], 1.1), function (u) { return HOOK.man(HT.MAN + 1.6 + u + len(7, [7, 1])); });
// 8 · bleeding: a big artery cut can kill in 5 minutes
sh(8, HOLD, function (u) { return GK.press({ c: 0, h: 0, b: .25 + .75 * at(u, 0, 1) }); });
var CA = [360, 215, 1.75], C8 = holdFly(W, CA, .5, 1.3);
sh([8, 1], C8, function (u) { return GK.artery({ bleed: clamp((u - .45) / 1.1) }) + up(at(u, .1, .3) * (1 - at(u, 1, .4)), SC.lab(378, 118, 200, 52, "شريان الفخد", RD, 34)); });
sh([8, 2], on([8, 1], [8, 2], C8), function () { return GK.artery({ bleed: 1 }); });
function clock5(k, t) { var S = "", i, x = 320, y = 400, r = 215, a = k * Math.PI / 6 * 1; S += '<circle cx="328" cy="412" r="' + (r + 14) + '" fill="#120f0b" opacity=".28" filter="url(#gkb8)"/><circle cx="320" cy="400" r="' + (r + 14) + '" fill="#3b4a5c" stroke="' + INKC + '" stroke-width="3"/><circle cx="320" cy="400" r="' + r + '" fill="#fbf6e8" stroke="' + INKC + '" stroke-width="3"/>';
  S += '<path d="M320 400 V' + (y - r + 6) + ' A' + (r - 6) + ' ' + (r - 6) + ' 0 0 1 ' + f(x + Math.sin(a) * (r - 6)) + ' ' + f(y - Math.cos(a) * (r - 6)) + ' Z" fill="#b5162a" opacity=".85"/>';
  for (i = 0; i < 60; i++) { var b = i * Math.PI / 30, l = i % 5 ? 10 : 24; S += '<path d="M' + f(x + Math.sin(b) * (r - 10)) + ' ' + f(y - Math.cos(b) * (r - 10)) + ' L' + f(x + Math.sin(b) * (r - 10 - l)) + ' ' + f(y - Math.cos(b) * (r - 10 - l)) + '" stroke="' + INKC + '" stroke-width="' + (i % 5 ? 2 : 5) + '"/>'; }
  S += AK.line([[x - Math.sin(a) * 34, y + Math.cos(a) * 34], [x + Math.sin(a) * (r - 40), y - Math.cos(a) * (r - 40)]], INKC, 9) + AK.line([[x, y], [x + Math.sin(t * 3) * (r - 60), y - Math.cos(t * 3) * (r - 60)]], RD, 3.4) + '<circle cx="320" cy="400" r="13" fill="' + INKC + '"/><path d="M140 250 A230 230 0 0 1 250 184" stroke="#fff" stroke-width="7" fill="none" opacity=".5" stroke-linecap="round"/>'; return S; }
sh([8, 3], HOLD, function (u, d, t) { return clock5(at(u, .05, .55), t) + tagP(320, 716, Math.round(5 * at(u, .05, .5)) + " دقايق", RD, 54, at(u, 0, .35)); });
// 9 · press with a clean cloth, both hands, all your strength, and don't let go until the ambulance comes
sh(9, HOLD, function (u, d, t) { return GK.press({ c: 0, h: 0, b: 1 }) + G('translate(0 ' + f(10 * Math.sin(t * 6)) + ')', up(at(u, .1, .3), SC.arrow([[276, 40], [276, 210]], 26, OR))) + tagP(500, 700, "\u00a0اضغط\u00a0", OR, 46, at(u, .1, .35)); });
sh([9, 1], HOLD, function (u) { return GK.press({ c: at(u, 0, .55), h: 0, b: 1, stain: .5 * at(u, .5, .6) }); });
sh([9, 2], HOLD, function (u) { return GK.press({ c: 1, h: at(u, 0, .6), b: 1, stain: .5 + .6 * at(u, 0, .8) }); });
sh([9, 3], fly(W, [270, 400, 1.3], 1), function (u, d, t) { return GK.press({ b: 1, p: at(u, .05, .4) + .5 * Math.sin(t * 9) * at(u, .1, .4) }); });
sh([9, 4], HOLD, function (u) { return GK.press({ b: 1, p: 1.2 }) + tagP(200, 700, "ماترفعش إيدك", RD, 40, at(u, .05, .35)); });
function road(t, go) { var o = -((t * 260 * go) % 180), s = '<rect x="0" y="560" width="640" height="230" fill="#6f6a60"/><rect x="0" y="556" width="640" height="8" fill="#2a2016"/>'; for (var i = -1; i < 5; i++) s += '<path d="M' + f(20 + i * 180 + o + 180) + ' 690 h110" stroke="#f3ead2" stroke-width="10"/>'; return s; }
function ambu(u, t) { var k = ease(u / 1.2); return road(t, 1 - k) + GK.phone(320, 176, 1.02, -6 + 2 * Math.sin(t * 22) * (1 - k)) + GK.ambulance(lerp(-330, 320, k), 640, .98, { go: 1 - k }); }
sh([9, 5], HOLD, function (u, d, t) { return ambu(u, t); });
// 10 · link in bio, 11 · back to the bullet
sh(10, HOLD, function (u, d, t) { return LINKHOOK.frame(ambu(9, t), u * 1.3, { phase: "in" }); });
sh(11, HOLD, function (u) { return LINKHOOK.frame(TI({ head: 1, blood: .7 }), u, { phase: "out" }); });
sh([11, 1], HOLD, function () { return GK.clinic(); });
sh([11, 2], HOLD, function (u) { return filmClose(u + .2) + qm(520, 640, at(u, .2, .4), 180); });
// 12 · digging for it can cut nerves and vessels
var CS = [212, 290, 1.7];
sh(12, HOLD, function () { return view(CS, GK.search({})); });
sh([12, 1], HOLD, function () { return view(CS, GK.search({})); });
sh([12, 2], HOLD, function (u) { return view(CS, GK.search({})) + up(at(u, .1, .3), SC.lab(338, 92, 180, 52, "عصب", NV, 36)) + up(at(u, .5, .3), SC.lab(420, 118, 530, 60, "شريان", RD, 36)); });
function harm(v, t) { var b = GK.P([136, 96]), n = GK.P([129, 98]); return view(CS, GK.search({}) + AK.blood(b[0] + 4, b[1] + 26, 34, { k: ease(v / 1.5), seed: 12, n: 26, drips: 4 }) + GK.bolt(n[0] - 10, n[1] - 44, 1.15, -12) + GK.bolt(n[0] - 46, n[1] + 40, .95, 14)); }
sh([12, 3], HOLD, function (u, d, t) { return harm(u, t); });
sh([12, 4], HOLD, function (u, d, t) { return harm(since([12, 3], t), t); });
// 13 · so he leaves it, and the body seals it off
sh(13, HOLD, function (u) { return GK.capsule(0) + okAt(530, 690, 50, at(u, .15, .45)); });
sh([13, 1], HOLD, function (u, d, t) { return GK.capsule(.02 + .98 * clamp(since([13, 1], t) / Math.max(1, len([13, 1], 14) * .72))); });
sh([13, 2], HOLD, function (u, d, t) { return GK.capsule(.02 + .98 * clamp(since([13, 1], t) / Math.max(1, len([13, 1], 14) * .72))) + up(at(u, .35, .3), SC.lab(480, 268, 520, 90, "كيس ألياف", BL, 38)); });
// 14 · unless it stops in a joint, on a nerve or inside an artery
function popR(x, y, k, s) { k = pop(k); return k <= 0 ? "" : G('translate(' + x + ' ' + y + ') scale(' + f(k) + ') translate(' + -x + ' ' + -y + ')', s); }
function three(n, u) { var k = function (i) { return i < n - 1 ? 1 : i === n - 1 ? at(u, 0, .4) : 0; };
  return (k(0) > 0 ? popR(180, 170, k(0), GK.ring(180, 170, 146, GK.jointB(180, 170, 1.35), OR)) + tagP(455, 170, "\u00a0في مفصل\u00a0", OR, 36, k(0)) : "") + (k(1) > 0 ? popR(462, 390, k(1), GK.ring(462, 390, 146, GK.nerveB(462, 390, .62), OR)) + tagP(190, 392, "\u00a0على عصب\u00a0", OR, 34, k(1)) : "") + (k(2) > 0 ? popR(180, 612, k(2), GK.ring(180, 612, 146, GK.arteryB(180, 612, .62), OR)) + tagP(462, 612, "\u00a0جوه شريان\u00a0", OR, 34, k(2)) : ""); }
sh(14, HOLD, function (u) { return three(1, u); });
sh([14, 1], HOLD, function (u) { return three(2, u); });
sh([14, 2], HOLD, function (u) { return three(3, u); });
sh([14, 3], HOLD, function (u) { return three(4, u) + tagP(470, 716, "لازم تطلع!", RD, 44, at(u, .05, .35)); });
// 15 · the myth: it doesn't sterilise anything
var HOT = [startOf([15, 1]), startOf([15, 3])];
sh(15, HOLD, function () { return GK.dirty({ hot: 0, germs: 0, wool: 0 }); });
sh([15, 1], HOLD, function (u) { return GK.dirty({ hot: at(u, 0, .6), germs: 0, wool: 0 }); });
sh([15, 2], HOLD, function (u) { return GK.dirty({ hot: 1, germs: 0, wool: 0 }) + tagP(320, 100, "بتعقّم الجرح؟", INKC, 44, at(u, .05, .35)); });
sh([15, 3], HOLD, function (u) { return GK.dirty({ hot: 1 - at(u, .05, .5), germs: 0, wool: 0 }) + SC.tag(320, 100, "بتعقّم الجرح؟", INKC, 44) + crossAt(320, 90, 62, at(u, .05, .3)); });
sh([15, 4], HOLD, function (u) { return GK.dirty({ germs: at(u, 0, .8), wool: 0 }) + up(at(u, .8, .3), SC.lab(546, 312, 510, 130, "ميكروبات", OL, 38)); });
sh([15, 5], HOLD, function (u) { return GK.dirty({ germs: 1, wool: at(u, 0, .7) }) + SC.lab(546, 312, 510, 130, "ميكروبات", OL, 38) + up(at(u, .55, .3), SC.lab(180, 470, 190, 726, "خيوط من البنطلون", BL, 36)); });
// 16 · so the wound is washed and usually left open
sh(16, HOLD, function (u) { return GK.wash({ dry: 1 }) + up(at(u, .1, .3), SC.lab(250, 420, 460, 180, "الجرح", RD, 36)); });
sh([16, 1], HOLD, function () { return GK.wash({}); });
sh([16, 2], HOLD, function (u) { return G("", GK.wash({ dry: 1 })) + up(at(u, .1, .5), GK.wash({ pack: 1 })) + up(at(u, .6, .3), SC.lab(262, 420, 470, 220, "شاش", BL, 38)); });
function stitched(x, y, k) { k = pop(k); if (k <= 0) return ""; var S = '<rect x="-120" y="-92" width="240" height="184" rx="14" fill="#120f0b" opacity=".25" transform="translate(6 9)"/><rect x="-120" y="-92" width="240" height="184" rx="14" fill="#e6ae89" stroke="' + INKC + '" stroke-width="3"/>' + AK.line([[-86, 6], [-30, -6], [30, 6], [86, -6]], "#7a1a20", 9) + AK.line([[-86, 4], [-30, -8], [30, 4], [86, -8]], "#d8636a", 3), i;
  for (i = 0; i < 6; i++) { var a = -70 + i * 28, b = -4 * Math.sin(i * 2); S += AK.line([[a - 4, b - 26], [a + 4, b], [a - 2, b + 26]], "#1c2430", 5) + '<circle cx="' + (a - 4) + '" cy="' + f(b - 27) + '" r="4" fill="#1c2430"/><circle cx="' + (a - 2) + '" cy="' + f(b + 27) + '" r="4" fill="#1c2430"/>'; } return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ')', S); }
sh([16, 3], HOLD, function (u) { return GK.wash({ pack: 1 }) + stitched(470, 640, at(u, 0, .35)) + crossAt(470, 640, 74, at(u, .35, .35)); });
// 17 · how does the tunnel close?
sh(17, HOLD, function (u) { return GK.fill(.01); });
sh([17, 1], fly(W, [324, 440, 1.25], 1.1), function (u) { return GK.fill(.01) + qm(324, 440, at(u, .1, .4), 190); });
// 18 · platelets plug the hole, fibrin weaves over them like a fishing net
function plug(t) { return .04 + .96 * clamp(since(18, t) / (len(18, [18, 2]) * .9)); }
function net18(t) { return clamp(since([18, 2], t) / (len([18, 2], [18, 4]) * .92)); }
sh(18, HOLD, function (u, d, t) { return GK.clot({ plug: plug(t) }) + up(at(u, .35, .3), SC.lab(330, 470, 500, 650, "صفايح دموية", "#8a4a14", 34)); });
sh([18, 1], HOLD, function (u, d, t) { return GK.clot({ plug: plug(t) }) + SC.lab(330, 470, 500, 650, "صفايح دموية", "#8a4a14", 34); });
sh([18, 2], HOLD, function (u, d, t) { return GK.clot({ plug: 1, fibrin: net18(t) }) + up(at(u, .3, .3), SC.lab(430, 440, 480, 680, "خيوط الفيبرين", "#8a4a14", 34)); });
sh([18, 3], HOLD, function (u, d, t) { return GK.clot({ plug: 1, fibrin: net18(t) }) + SC.lab(430, 440, 480, 680, "خيوط الفيبرين", "#8a4a14", 34); });
sh([18, 4], HOLD, function (u) { return GK.clot({ plug: 1, fibrin: 1 }) + SC.lab(430, 440, 480, 680, "خيوط الفيبرين", "#8a4a14", 34) + popR(160, 610, at(u, 0, .4), GK.ring(160, 610, 150, GK.net(160, 610, 150), OR)); });
// 19 · cells eat the germs, others build new tissue from the bottom up
sh(19, HOLD, function (u, d, t) { return GK.cleanup({ eat: clamp(since(19, t) / (len(19, [19, 2]) * .85)) }); });
sh([19, 1], HOLD, function (u, d, t) { return GK.cleanup({ eat: clamp(since(19, t) / (len(19, [19, 2]) * .85)) }) + up(at(u, .1, .3), SC.lab(548, 112, 436, 48, "ميكروبات", OL, 34)) + up(at(u, .55, .3), SC.lab(146, 48, 268, 48, "نسيج ميت", "#6d3a30", 32)); });
function grow(t) { return .1 + .9 * Math.pow(clamp(since([19, 2], t) / (len([19, 2], 20) * .95)), 1.1); }
sh([19, 2], HOLD, function (u, d, t) { return GK.fill(grow(t)); });
sh([19, 3], HOLD, function (u, d, t) { return GK.fill(grow(t)) + up(at(u, .1, .3), SC.lab(330, 610, 130, 745, "نسيج جديد", RD, 36)); });
sh([19, 4], HOLD, function (u, d, t) { return GK.fill(grow(t)) + SC.lab(330, 610, 130, 745, "نسيج جديد", RD, 36) + up(at(u, 0, .25), SC.arrow([[560, 640], [560, 420 - 12 * Math.sin(t * 6)]], 16, OR)); });
// 20 · three months later: 80 % and never 100
sh(20, HOLD, function (u) { return GK.scar3(0) + popR(180, 640, at(u, .05, .4), AK.calendar(180, 640, .95, { top: "3 شهور", days: Math.floor(28 * clamp((u - .3) / .9)) })); });
sh([20, 1], HOLD, function (u) { var k = at(u, .1, 1); return GK.scar3(k) + SC.tag(552, 76, Math.round(80 * k) + "%", OR, 44) + up(at(u, .1, .3), SC.lab(292, 400, 170, 600, "الندبة", "#9c5a48", 36)); });
sh([20, 2], HOLD, function () { return GK.scar3(1) + SC.tag(552, 76, "80%", OR, 44) + SC.lab(292, 400, 170, 600, "الندبة", "#9c5a48", 36); });
sh([20, 3], HOLD, function (u) { return GK.scar3(1) + SC.tag(552, 76, "80%", OR, 44) + tagP(300, 640, "100%", INKC, 64, at(u, .05, .35)) + crossAt(300, 625, 70, at(u, .4, .35)); });
// 21 · bottom line
function tile(i, k, art, name, col) { var x = 325, y = [140, 395, 650][i], id = "tl" + i; k = pop(k); if (k <= 0) return "";
  return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ') translate(' + -x + ' ' + -y + ')', '<rect x="46" y="' + (y - 108) + '" width="560" height="224" rx="12" fill="#120f0b" opacity=".16"/><rect x="40" y="' + (y - 114) + '" width="560" height="224" rx="12" fill="#f6efdc" stroke="' + INKC + '" stroke-width="3"/><clipPath id="' + id + '"><rect x="332" y="' + (y - 104) + '" width="258" height="204" rx="8"/></clipPath><g clip-path="url(#' + id + ')"><rect x="332" y="' + (y - 104) + '" width="258" height="204" fill="#eee5d0"/>' + art + '</g><rect x="332" y="' + (y - 104) + '" width="258" height="204" rx="8" fill="none" stroke="' + INKC + '" stroke-width="2"/><text x="186" y="' + (y + 14) + '" text-anchor="middle" direction="rtl" style="font:800 38px \'Noto Sans Arabic\';fill:' + col + '">' + name + '</text>'); }
function tiles(n, u, t) { var k = function (i) { return i < n - 1 ? 1 : i === n - 1 ? at(u, 0, .4) : 0; };
  return tile(0, k(0), k(0) > 0 ? G('translate(461 140) scale(.42) translate(-300 -400)', GK.press({ b: 1 })) : "", "اضغط", OR) + tile(1, k(1), k(1) > 0 ? '<rect x="332" y="455" width="258" height="50" fill="#6f6a60"/>' + GK.ambulance(461, 478, .4, {}) : "", "كلّم 123", BL) + tile(2, k(2), k(2) > 0 ? G('translate(461 650) scale(.46) translate(-270 -215)', GK.clinic()) : "", "سيبها للدكتور", OL); }
sh(21, HOLD, function (u, d, t) { return HOOK.man(HT.MAN + 2.2 + u); });
sh([21, 1], HOLD, function (u, d, t) { return tiles(1, u, t); });
sh([21, 2], HOLD, function (u, d, t) { return tiles(2, u, t); });
sh([21, 3], HOLD, function (u, d, t) { return tiles(3, u, t); });
// 22 · the strangest: a bullet shot into the sky comes back fast enough to pierce a skull
function sky(t) { var a = since([22, 1], t), b = len([22, 1], [22, 2]), c = len([22, 2], [22, 4]); return a < 0 ? 0 : a < b ? .04 + .44 * Math.pow(a / b, .8) : .48 + .46 * Math.pow(clamp((a - b) / c), 1.5); }
sh(22, HOLD, function (u, d, t) { return GK.fall({ k: .02 }) + qm(320, 330, at(u, .1, .4), 200); });
sh([22, 1], HOLD, function (u, d, t) { return GK.fall({ k: sky(t) }); });
sh([22, 2], HOLD, function (u, d, t) { return GK.fall({ k: sky(t) }); });
sh([22, 3], HOLD, function (u, d, t) { var k = at(u, .1, 1.1); return GK.fall({ k: sky(t) }) + popR(126, 150, at(u, 0, .35), GK.dial(126, 150, 92, .06 + .7 * k)) + tagP(136, 292, (k < 1 ? "" : "+") + Math.round(200 * k) + " كم/س", RD, 30, at(u, .1, .35)); });
sh([22, 4], HOLD, function (u, d) { return GK.skull({ k: clamp(u / 1.1) }) + up(at(u, .8, .25), SC.lab(470, 392, 500, 230, "عضم الجمجمة", INKC, 36)); });

// ════ the summary card's four pictures ════
SCENE.outro = function (svg, u, t) { window.__t = t;
  function box(i, art) { var x = 443 - i * 145, id = "ou" + i; return '<rect x="' + (x + 4) + '" y="16" width="137" height="256" rx="10" fill="#120f0b" opacity=".16"/><clipPath id="' + id + '"><rect x="' + x + '" y="10" width="137" height="256" rx="10"/></clipPath><g clip-path="url(#' + id + ')"><rect x="' + x + '" y="10" width="137" height="256" fill="#f3ead6"/>' + G('translate(' + x + ' 0)', art) + '</g><rect x="' + x + '" y="10" width="137" height="256" rx="10" fill="none" stroke="' + INKC + '" stroke-width="2.4"/>' + callout(String(i + 1), x + 115, 32, ease(u / .3 - i * .5)); }
  return ownPats(DEF + '<g data-flat="1">' + box(0, G('translate(68 138) scale(.5) translate(-150 -300)', TI({ head: 1, blood: .3 }))) + box(1, G('translate(68 138) scale(.36) translate(-290 -400)', GK.press({ b: 1 }))) + box(2, G('translate(68 138) scale(.33) translate(-320 -400)', GK.capsule(1))) + box(3, G('translate(68 138) scale(.5) translate(-292 -345)', GK.scar3(0))) + '</g>', "O"); };
