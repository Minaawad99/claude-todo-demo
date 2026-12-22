// ── «دخان البخور» — shots. Drawings in draw.js + draw2.js (IN.*, traced from real photos, ../refs/SOURCES.md). People from the shared kit,
// moved by measured clips (IN.act). Camera: dead still, then an eased ~1.8 s fly. A scene that runs over several chunks uses lt(line), the
// seconds since its line began, so nothing restarts at a chunk.
var Z = IN, FX = Z.FX, RED = "#b3261e", GREEN = "#4f8a3a", NAVY = "#1f4e79", DARK = "#2a2016", GREY = "#6d6a64", W = [320, 393, 1];
function S0() { return still(W[0], W[1], W[2]); }
function pp() { return paper() + Z.DEFS; }
function lt(i) { return (window.__t || 0) - LN[i].start; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 26; var w = txt.length * sz * .58 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/><text y="' + f(sz * .32) + '" text-anchor="middle" style="direction:rtl;font:800 ' + sz + 'px Noto Sans Arabic,Noto Sans;fill:#fbf8f1">' + txt + '</text>'); }
function q(x, y, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ')', '<text text-anchor="middle" y="' + (sz || 150) * .3 + '" style="font:900 ' + (sz || 150) + 'px Noto Sans Arabic;fill:' + ORANGE + ';stroke:#fbf8f1;stroke-width:10;paint-order:stroke">؟</text>'); }
function bang(x, y, k) { k = pop(k); if (k <= 0) return ""; return G('translate(' + x + ' ' + y + ') scale(' + f(k) + ')', '<circle r="40" fill="' + RED + '" stroke="#fbf8f1" stroke-width="5"/>' + T("!", 0, 19, 54, "#fff", 900)); }
function bad(m, e) { var t = window.__t || 0; return { eyes: (t % 3.1) < .13 ? .05 : e == null ? .55 : e, brows: "worried", mouth: m || "frown", tired: true }; }
function br() { return (Math.sin((window.__t || 0) * 1.7) + 1) / 2; }
// the burner without its built-in smoke, and a free plume over it
function mab(x, y, s, H, o) { o = o || {}; return Z.burner(x, y, s, { smoke: 0, hot: o.hot }) + (H ? Z.plume(x, y - 1530 * s, H, { n: o.n || 7, w: o.w || H * .42, base: 120 * s, drift: o.drift || 0, specks: o.specks == null ? 60 : o.specks, sr: o.sr || 4.4, op: o.op || .95, seed: 2 }) : ""); }
function sofaMan(clip, t, hands, fx, o) { o = o || {}; var s = o.s || 1.7, hx = o.x || 455, fl = o.fl || 660; return PERSON.sofaFront(hx, fl + 6, o.w || 560, s) + Z.act(clip, t, { x: hx, y: fl - 114 * s, s: s, legs: "sit", outfit: "home", breath: br(), face: o.face || bad() }, hands, fx).svg; }
function hookRoom(t, night) { return Z.room(570) + Z.win(60, 60, 170, 200, { night: night }) + sofaMan("waveSmoke", .7 + t, ["open", "relaxed"], FX.wave) + Z.table(195, 742, 185, 70) + mab(195, 752, .28, 360, { drift: 200, specks: 80, w: 190 }); }
function coughRoom(t) { var on = Math.sin(t * 7) > -.3; return Z.room(700) + Z.act("coughFist", .5 + t, { x: 330, y: 760, s: 2.9, legs: "stand", outfit: "home", breath: br(), face: { eyes: on ? .08 : .4, brows: "worried", mouth: on ? "open" : "frown", tired: true } }, ["fist", "relaxed"], FX.cough).svg + Z.haze(640, 790, .62); }
function versus(t) { return mab(185, 740, .25, 330, { specks: 130, sr: 5, w: 200 }) + Z.ashtray(478, 730, .6, Z.cig(-190, -176, .95, 19, {}) + Z.plume(62, -112, 430, { n: 3, w: 90, base: 5, drift: 40, specks: 14, sr: 6 })); }
function burnOud() { return Z.oud(330, 540, 1.75, 0, { burn: .42, oil: 1 }) + Z.plume(300, 480, 440, { n: 7, w: 300, base: 70, specks: 90, sr: 4.6 }); }
function chest(t, o) {   // the smoke goes in at the nose, down the windpipe and out into both lungs
  o = o || {}; var s = 3, y = 850, L = [[320, 330], [320, 420], [320, 560]], g = PERSON.front({ x: 320, y: y, s: s, legs: "stand", outfit: "casual", breath: br(), face: { eyes: (t % 3.3) < .13 ? .05 : 1, mouth: "neutral", brows: "worried" } }).svg + Z.lungs(320, y - 60 * s, .3, { soot: o.soot == null ? .6 : o.soot }), i;
  function P(u, k) { var sd = k % 2 ? 1 : -1; if (u < .3) { var a = u / .3; return [lerp(70, 316, a), lerp(520, 368, ease(a)) - 60 * Math.sin(a * 3.1)]; } if (u < .72) { return [320, lerp(368, 650, (u - .3) / .42)]; } var b = (u - .72) / .28; return [320 + sd * (18 + 70 * b), 650 + (20 + 50 * (k % 3)) * b]; }
  for (i = 0; i < 34; i++) { var u = (Z.rnd(i * 3) + t * .28) % 1, p = P(u, i); g += '<circle cx="' + f(p[0] + (Z.rnd(i * 7) - .5) * 16) + '" cy="' + f(p[1] + (Z.rnd(i * 5) - .5) * 12) + '" r="' + f(3 + 3 * Z.rnd(i)) + '" fill="url(#insoot)" stroke="#fff" stroke-width=".8" opacity="' + f(Math.min(1, u * 8, (1 - u) * 6)) + '"/>'; }
  return Z.plume(70, 640, 280, { n: 4, w: 80, base: 14, drift: 120, specks: 0, op: .8 }) + g; }
function jars(k1, k2) { var g = Z.jar(180, 730, 190, 480, Math.max(.02, .2 * k1)) + (k2 == null ? "" : Z.jar(460, 730, 190, 480, Math.max(.02, .9 * k2))); return g; }
function coals() { return Z.shadow(320, 680, 260, 30) + Z.coal(200, 610, 120, 4) + Z.coal(440, 610, 125, 9) + Z.coal(320, 530, 125, 6) + Z.oud(330, 450, .75, -6, { burn: .3, oil: 1 }) + Z.plume(320, 440, 420, { n: 6, w: 340, base: 120, op: .85, specks: 20 }); }
function crowd(k) { var g = "", O = ["casual", "womanHijab", "office", "woman", "worker", "womanCasual", "home", "doctor"], i = 0, tot = 26 * k; for (var r = 0; r < 4; r++) for (var c = 0; c < 7 - (r % 2); c++) { if (i >= tot) { i++; continue; } var s = .62 + r * .13, p = clamp(tot - i); g += G("translate(0 " + f((1 - ease(p)) * 40) + ")", PERSON.front({ x: 50 + c * 90 + (r % 2) * 45, y: 300 + r * 145, s: s, legs: "stand", outfit: O[(i * 5 + r + 5) % 8], face: { eyes: 1, mouth: "neutral" }, breath: (Math.sin((window.__t || 0) * 1.6 + i) + 1) / 2, head: { tilt: (i % 3 - 1) * 3 + 2 * Math.sin((window.__t || 0) * .9 + i * 2) } }).svg, p); i++; } return g; }
function bars(k) { var h = 250 * .5, H = 250 + 200 * k; return '<g data-flat="1"><path d="M80 690 H560" stroke="#2a2016" stroke-width="4"/><rect x="130" y="440" width="140" height="250" fill="#7f97a6" stroke="#2a2016" stroke-width="3"/><rect x="370" y="' + f(690 - H) + '" width="140" height="' + f(H) + '" fill="' + RED + '" stroke="#2a2016" stroke-width="3"/><path d="M120 440 H520" stroke="#2a2016" stroke-width="2.5" stroke-dasharray="9 8"/></g>' + T("من غير بخور", 200, 730, 24, INK, 800) + T("بخور لسنين طويلة", 440, 730, 24, INK, 800); }
function hazard(x, y, s) { return G('translate(' + x + ' ' + y + ') scale(' + s + ')', Z.shadow(6, 128, 150, 16) + Z.solidD("M-14 -130 Q0 -152 14 -130 L146 98 Q156 122 128 124 L-128 124 Q-156 122 -146 98 Z", "#1c1a17", 3) + Z.solidD("M-8 -104 Q0 -116 8 -104 L118 88 Q124 102 108 102 L-108 102 Q-124 102 -118 88 Z", "#f0b92c", 2.4) + Z.solidD("M-15 -44 Q0 -56 15 -44 L8 36 Q0 44 -8 36 Z", "#1c1a17", 0) + Z.solidD(Z.ellD(0, 66, 14, 14), "#1c1a17", 0)); }
function clock(x, y, r, t) { var g = Z.shadow(x + 6, y + r + 10, r * .8, 10) + Z.solidD(Z.ellD(x, y, r, r), "url(#ingold)", 3) + Z.solidD(Z.ellD(x, y, r * .86, r * .86), "#fbf6ea", 2, "invs"), i; for (i = 0; i < 12; i++) { var a = i * .5236; g += Z.line([[x + Math.sin(a) * r * .78, y - Math.cos(a) * r * .78], [x + Math.sin(a) * r * (i % 3 ? .7 : .62), y - Math.cos(a) * r * (i % 3 ? .7 : .62)]], INK, i % 3 ? 2 : 5); }
  var m = t * 1.6; g += '<path d="M' + x + ' ' + y + ' L' + x + ' ' + f(y - r * .8) + ' A' + f(r * .8) + ' ' + f(r * .8) + ' 0 0 1 ' + f(x + r * .8 * Math.sin(1.05)) + ' ' + f(y - r * .8 * Math.cos(1.05)) + ' Z" fill="' + GREEN + '" opacity=".45"/>'; return g + Z.line([[x, y], [x + Math.sin(.6) * r * .45, y - Math.cos(.6) * r * .45]], INK, 8) + Z.line([[x, y], [x + Math.sin(Math.min(1.05, m)) * r * .7, y - Math.cos(Math.min(1.05, m)) * r * .7]], INK, 5) + '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/>'; }
function winMan(t) { var s = 1.6; return Z.room(660) + Z.win(330, 130, 250, 330, { open: clamp((t - .8) / 1.1) }) + PERSON.side(Object.assign({ x: 215, y: 716 - 210 * s, s: s, dir: 1, outfit: "casual", breath: br(), face: { eyes: 1 } }, MOCAP.pose("openCurtain", t, ["open", "open"]))).svg; }
function sleepRoom(t) { var s = .95, x = 330, fl = 700, st = fl - 104 * s; return Z.room(620) + Z.win(80, 90, 170, 200, { night: 1 }) + PERSON.sofaFront(x, fl, 580, s) + PERSON.side({ x: x + 20, y: st - 29 * s, s: s, dir: 1, rot: -90, outfit: "home", breath: (Math.sin(t * 1.5) + 1) / 2, head: { tilt: -4 }, legs: [{ hip: 0, knee: 5, ankle: -12 }, { hip: 3, knee: 8, ankle: -8 }], arms: [{ sh: -4, el: 135, wrist: 55 }, { sh: 4, el: 18 }], face: { eyes: 0, brows: "neutral", mouth: "neutral" } }).svg + mab(500, 770, .19, 330, { drift: -90 }); }
function smoker(t) { var s = 2.7, R = Z.act("smokeCig", t, { x: 320, y: 760, s: s, legs: "stand", outfit: "casual", breath: br(), face: { eyes: (t % 3.1) < .13 ? .05 : .75, mouth: "neutral" } }, ["relaxed", "relaxed"], FX.smoke), p = Z.cigTip(R, s); return R.svg + Z.inHand(R, s) + Z.plume(p[0], p[1], 260, { n: 3, w: 80, base: 4, drift: -40 }); }
function labScene(t) { return Z.dish(320, 250, 1.35, .7) + Z.dish(320, 560, 1.35, .25); }

// 4 · what does it give off
shot(4, fly([320, 420, 1.12], [320, 330, 1.45], 1.6), function (u, d, t) { return pp() + mab(320, 770, .34, 330, { specks: 40 }) + q(475, 165, at(u, .3, .4), 120); }, { tr: "in" });
// 5 · wood, oils, perfumes; slow, no flame
shot(5, S0(), function (u, d, t) { return pp() + Z.room(570) + sofaMan("waveSmoke", 0, ["relaxed", "relaxed"], null, { face: { eyes: .35, brows: "raised", mouth: "smile" } }) + Z.table(195, 742, 185, 70) + mab(195, 752, .28, 360, { drift: 200, specks: 0, w: 170 }); });
shot([5, 1], S0(), function (u, d, t) { return pp() + G("", Z.shadow(250, 350, 180, 20) + Z.oud(250, 270, 1.15, -8, { oil: 1 }), at(u, 0, .3)) + G("", Z.shadow(230, 600, 150, 16) + Z.oud(230, 540, .95, 12), at(u, .1, .3)) + G("translate(0 " + f(30 * (1 - at(u, .4, .4))) + ")", Z.attar(500, 640, 1.3), at(u, .4, .3)) + label(300, 240, 190, 110, "خشب عود", OLIVE, at(u, .25, .4), 28) + label(500, 420, 480, 130, "زيوت وعطور", ORANGE, at(u, .8, .4), 28); }, { tr: "fade" });
shot([5, 2], fly(W, [270, 520, 1.45], 1.8), function (u, d, t) { return pp() + burnOud() + label(262, 580, 272, 700, "جمر من غير لهب", ORANGE, at(u, .7, .4), 24); }, { tr: "fade" });
// 6 · incomplete burn, smoke, particles
shot(6, still(270, 520, 1.45), function (u, d, t) { return pp() + burnOud() + label(262, 580, 330, 700, "حرق ناقص", RED, at(u, .3, .4), 24); });
shot([6, 1], fly([270, 520, 1.45], W, 1.2), function (u, d, t) { return pp() + burnOud(); });
shot([6, 2], S0(), function (u, d, t) { return pp() + G("scale(" + f(1) + ")", Z.soot(320, 390, 250 * (.55 + .45 * at(u, 0, .9)), 3, { n: 36 })) + chip("جسيم دخان متكبّر آلاف المرات", 320, 720, DARK, at(u, .4, .3), 26); }, { tr: "fade" });
// 7 · several times cigarettes, how
shot(7, S0(), function (u, d, t) { return pp() + versus(t) + q(470, 190, at(u, .3, .4), 180); }, { tr: "fade" });
// 8 · one gram each: 10 mg against 45+
shot(8, S0(), function (u, d, t) { return pp() + Z.scale(320, 520, 1.35, "\u2066" + (at(u, .1, .5)).toFixed(2) + " g\u2069", Z.cig(-130, -188 - 60 * (1 - at(u, 0, .4)), .82, 6, { ash: 0, burn: 0 })) + chip("1 جرام سجاير", 320, 150, NAVY, at(u, .2, .3), 32); }, { tr: "fade" });
shot([8, 1], S0(), function (u, d, t) { return pp() + jars(at(u, .1, 1.1), 0) + chip("سجاير", 180, 90, NAVY, 1, 28) + chip("10 مللي", 180, 175, NAVY, at(u, .9, .3), 34); }, { tr: "fade" });
shot([8, 2], S0(), function (u, d, t) { return pp() + Z.scale(320, 520, 1.35, "\u2066" + (at(u, .1, .5)).toFixed(2) + " g\u2069", Z.oud(0, -196 - 60 * (1 - at(u, 0, .4)), .5, 0)) + chip("1 جرام بخور", 320, 150, RED, at(u, .2, .3), 32); }, { tr: "fade" });
shot([8, 3], S0(), function (u, d, t) { return pp() + jars(1, at(u, .1, 1.2)) + chip("سجاير", 180, 90, NAVY, 1, 28) + chip("10 مللي", 180, 175, NAVY, 1, 34) + chip("بخور", 460, 90, RED, 1, 28) + chip("\u2066+45\u2069 مللي", 460, 175, RED, at(u, 1.0, .3), 34); }, { tr: "fade" });
function ratio(k) { return jars(1, 1) + chip("سجاير", 180, 90, NAVY, 1, 28) + chip("بخور", 460, 90, RED, 1, 28) + G("translate(320 330) scale(" + f(pop(k)) + ")", '<circle r="78" fill="' + ORANGE + '" stroke="#fbf8f1" stroke-width="7"/>' + T("\u2066+4×\u2069", 0, 20, 58, "#fff", 900)); }
shot(9, S0(), function (u, d, t) { return pp() + ratio(at(u, .2, .8)); });
shot([9, 1], S0(), function (u, d, t) { return pp() + ratio(1) + chip("نفس الوزن", 320, 470, DARK, at(u, .1, .3), 26); });
// 10–11 · link in bio, and back
shot(10, S0(), function (u, d, t) { return pp() + LINKHOOK.frame(Z.DEFS + ratio(1), u, { phase: "in" }); });
shot(11, S0(), function (u, d, t) { return pp() + LINKHOOK.frame(Z.DEFS + ratio(1), u, { phase: "out" }); });
shot([11, 1], S0(), function (u, d, t) { return pp() + Z.room(570) + Z.win(60, 60, 170, 200, { night: 1 }) + sofaMan("coverNose", .7 + u, ["relaxed", "flat"], FX.cover) + Z.table(195, 742, 185, 70) + mab(195, 752, .28, 360, { drift: 230, specks: 80, w: 190 }) + q(560, 130, at(u, .2, .4), 150); }, { tr: "fade" });
// 12 · 30 times thinner than a hair; through the nose; to the end of the lungs
function hairS() { return Z.hair(-80, 480, 860, 210, -8) + Z.soot(470, 192, 7, 2, { n: 6 }); }
shot(12, S0(), function (u, d, t) { return pp() + hairS() + label(180, 480, 160, 740, "شعرتك", OLIVE, at(u, .2, .4), 30); }, { tr: "fade" });
shot([12, 1], fly(W, [450, 215, 2.6], 1.5), function (u, d, t) { return pp() + hairS() + label(180, 480, 160, 740, "شعرتك", OLIVE, 1, 30) + label(470, 190, 400, 110, "جسيم بخور", RED, at(u, .7, .3), 15); });
shot([12, 2], still(320, 510, 1.38), function (u, d, t) { return pp() + chest(lt(12), { soot: .3 }); }, { tr: "fade" });
shot([12, 3], fly(W, [410, 470, 1.5], 1.6), function (u, d, t) { return pp() + Z.alveoli(330, 420, 1, { soot: at(u, .1, .8) > .5 ? 1 : .4 }) + label(480, 520, 470, 660, "الحويصلات", RED, at(u, .5, .4), 24); }, { tr: "fade" });
// 13 · carrying benzene and formaldehyde, both carcinogens
function carried(k) { var s = Z.soot(320, 400, 190, 3, { n: 36 }), t = window.__t || 0, A = [["benzene", 130, 200, .5], ["formaldehyde", 500, 190, .62], ["benzene", 520, 590, .46], ["formaldehyde", 130, 610, .6]]; return s + A.map(function (a, i) { return G("", Z.mol(a[0], a[1] + (320 - a[1]) * .16 + 6 * Math.sin(t * 1.4 + i), a[2] + (400 - a[2]) * .16 + 6 * Math.cos(t * 1.2 + i), a[3], 12 * Math.sin(t * .7 + i)), at(k, i * .15, .3)); }).join(""); }
shot(13, S0(), function (u, d, t) { return pp() + carried(u); }, { tr: "fade" });
function twoMol(u) { var t = window.__t || 0; return Z.mol("benzene", 320, 240, 1.25, 5 * Math.sin(t)) + Z.mol("formaldehyde", 300, 610, 1.5, -10 + 5 * Math.cos(t)) + chip("بنزين", 320, 462, DARK, at(u, .1, .3), 30) + chip("فورمالدهيد", 320, 745, DARK, at(u, .7, .3), 30); }
shot([13, 1], S0(), function (u, d, t) { return pp() + twoMol(u); }, { tr: "fade" });
shot([13, 2], S0(), function (u, d, t) { return pp() + G("translate(320 330) scale(" + f(pop(at(u, 0, .8))) + ") translate(-320 -330)", hazard(320, 330, 1.7)) + Z.mol("benzene", 95, 610, .5, 5 * Math.sin(t)) + Z.mol("formaldehyde", 545, 610, .7, 6 * Math.cos(t)) + chip("مواد مسرطنة", 320, 715, RED, at(u, .5, .3), 32); }, { tr: "fade" });
// 14 · on charcoal: carbon monoxide too, no colour and no smell
function cos(op, kk) { var t = window.__t || 0; return G("", Z.mol("co", 190, 250 + 10 * Math.sin(t), .85, 14 + 8 * Math.sin(t * .8)) + Z.mol("co", 430, 160 + 10 * Math.cos(t), 1.05, -12) + Z.mol("co", 480, 350 + 8 * Math.sin(t + 2), .7, 30), op); }
shot(14, fly([320, 560, 1.7], W, 1.6), function (u, d, t) { return pp() + coals() + label(440, 600, 480, 735, "فحم", OLIVE, at(u, .5, .4), 28); }, { tr: "fade" });
shot([14, 1], S0(), function (u, d, t) { return pp() + coals() + cos(at(u, 0, .4)) + chip("أول أكسيد الكربون", 320, 60, RED, at(u, .4, .3), 30); });
shot([14, 2], S0(), function (u, d, t) { return pp() + coals() + cos(1 - .8 * at(u, .2, 1)) + chip("أول أكسيد الكربون", 320, 60, RED, 1, 30) + chip("مش باين", 150, 420, DARK, at(u, .5, .3), 26) + chip("مالوش ريحة", 500, 450, DARK, at(u, .9, .3), 26); });
// 15 · does it really
shot(15, S0(), function (u, d, t) { return pp() + Z.lungs(320, 410, .56, { soot: 1 }) + q(320, 600, at(u, .2, .4), 230); }, { tr: "fade" });
// 16 · Singapore, 60,000 people, for years
shot(16, fly(W, [320, 393, 1.5], 1.4), function (u, d, t) { return pp() + globe(320, 393, 250, 103.8 + 4 * (1 - at(u, 0, 1.2)), 6, { dot: [103.8, 1.35] }) + label(320, 414, 405, 290, "سنغافورة", RED, at(u, .4, .4), 21); }, { tr: "fade" });
shot([16, 1], S0(), function (u, d, t) { return pp() + crowd(at(u, 0, 1.2) + .02) + chip("\u2066+" + count(60000, clamp(u / 1.1)) + "\u2069 شخص", 320, 62, NAVY, 1, 36); }, { tr: "fade" });
shot([16, 2], S0(), function (u, d, t) { return pp() + crowd(1) + chip("\u2066+60,000\u2069 شخص", 320, 62, NAVY, 1, 36) + chip("متابعة لسنين", 320, 135, ORANGE, at(u, .1, .3), 28); });
// 17 · one type of respiratory cancer, about 80 % higher
shot(17, S0(), function (u, d, t) { return pp() + hookRoom(u + .4, 0) + chip("سنين ورا سنين", 320, 40, DARK, at(u, .5, .3), 26); }, { tr: "fade" });
shot([17, 1], fly(W, [320, 330, 1.35], 1.5), function (u, d, t) { var p = 1 + .08 * Math.sin(t * 4); return pp() + Z.lungs(320, 430, .56, { soot: .5 }) + G("translate(320 285) scale(" + f(pop(at(u, .3, .6)) * p) + ")", Z.solidD("M-20 -8 Q-24 -24 -6 -22 Q6 -32 16 -18 Q30 -12 22 4 Q24 20 6 20 Q-6 30 -16 16 Q-30 8 -20 -8 Z", "#8e2f6b", 2.4) + '<circle r="44" fill="none" stroke="' + RED + '" stroke-width="5"/>') + label(350, 290, 415, 180, "نوع واحد", RED, at(u, .7, .4), 24); }, { tr: "fade" });
shot([17, 2], S0(), function (u, d, t) { return pp() + bars(at(u, .2, 1.1)) + chip("سرطان الخلايا الحرشفية في الجهاز التنفسي", 320, 60, NAVY, at(u, 0, .3), 23) + G("translate(440 185) scale(" + f(pop(at(u, 1.0, .5)) * (1 + .03 * Math.sin(t * 4))) + ")", T("\u2066+80%\u2069", 0, 24, 84, RED, 900)); }, { tr: "fade" });
// 18 · a small closed room; the car in a closed garage
function closed(t, k) { return Z.room(620) + Z.win(350, 150, 190, 240, {}) + sofaMan("coverNose", t, ["relaxed", "flat"], FX.cover, { s: 1.15, x: 430, fl: 684, w: 380 }) + mab(140, 760, .19, 330, { drift: 60 }) + Z.haze(640, 790, k); }
shot(18, S0(), function (u, d, t) { return pp() + closed(lt(18), .12 + .2 * lt(18)); }, { tr: "fade" });
shot([18, 1], fly(W, [410, 400, 1.55], 1.6), function (u, d, t) { return pp() + closed(lt(18), Math.min(.95, .12 + .2 * lt(18))); });
function gar(k) { return Z.garage(600) + Z.car(330, 716, 1.1) + Z.plume(50, 690, 560, { n: 7, w: 320, drift: 190, specks: 50, sr: 4 }) + Z.haze(640, 790, k); }
shot([18, 2], S0(), function (u, d, t) { return pp() + gar(.12 + .3 * u); }, { tr: "fade" });
shot([18, 3], S0(), function (u, d, t) { return pp() + gar(Math.min(.85, .5 + .22 * u)) + chip("مقفول", 375, 330, RED, at(u, .2, .3), 34); });
// 19 · cigarettes are not kinder
function trayS() { return Z.ashtray(320, 640, 1.3, Z.cig(-190, -176, .95, 19, {}) + Z.plume(62, -112, 330, { n: 3, w: 90, base: 5, drift: 60, specks: 10 })); }
shot(19, S0(), function (u, d, t) { return pp() + trayS(); }, { tr: "fade" });
shot([19, 1], S0(), function (u, d, t) { return pp() + trayS() + chip("أرحم؟", 320, 110, GREEN, at(u, .1, .3), 40); });
shot([19, 2], S0(), function (u, d, t) { return pp() + trayS() + chip("أرحم؟", 320, 110, GREEN, 1, 40) + cross(320, 380, 5, at(u, 0, .35)); });
shot([19, 3], S0(), function (u, d, t) { return pp() + smoker(.4 + u); }, { tr: "fade" });
shot([19, 4], fly(W, [320, 520, 1.45], 1.6), function (u, d, t) { return pp() + chest(t * 1.8, { soot: 1 }); }, { tr: "fade" });
shot([19, 5], S0(), function (u, d, t) { return pp() + G("", versus(t)) + chip("بخور", 185, 60, DARK, 1, 28) + chip("سجاير", 478, 60, DARK, 1, 28) + G("translate(478 190)", hazard(0, 0, .55), at(u, .1, .3)) + chip("أخطر بكتير", 478, 305, RED, at(u, .3, .3), 32); }, { tr: "fade" });
// 20 · the bottom line
shot(20, S0(), function (u, d, t) { return pp() + winMan(lt(20) + .3); }, { tr: "fade" });
shot([20, 1], S0(), function (u, d, t) { return pp() + winMan(lt(20) + .3) + chip("هوا متجدّد", 460, 60, GREEN, at(u, .2, .3), 30); });
shot([20, 2], S0(), function (u, d, t) { return pp() + mab(190, 750, .27, 260, { specks: 30 }) + clock(470, 380, 125, u) + chip("دقايق مش ساعات", 455, 590, GREEN, at(u, .3, .3), 26); }, { tr: "fade" });
shot([20, 3], S0(), function (u, d, t) { return pp() + sleepRoom(t) + cross(330, 260, 4, at(u, .5, .4)); }, { tr: "fade" });
shot([20, 4], S0(), function (u, d, t) { return pp() + G("rotate(" + f(2 * Math.sin(t * 1.4)) + " 230 400)", Z.shadow(240, 700, 90, 12) + Z.inhaler(230, 390, 1.6, 0)) + mab(500, 740, .17, 200, { specks: 24, drift: 20 }) + cross(500, 560, 4, at(u, .9, .4)) + chip("الأطفال", 470, 130, ORANGE, at(u, .3, .3), 32) + chip("مرضى الربو", 470, 215, ORANGE, at(u, .8, .3), 32); }, { tr: "fade" });
// 21 · the odd fact
shot(21, S0(), function (u, d, t) { return pp() + labScene(t) + chip("تجربة على خلايا في المعمل", 320, 80, NAVY, at(u, .2, .3), 28); }, { tr: "fade" });
shot([21, 1], S0(), function (u, d, t) { return pp() + labScene(t) + chip("بخور", 320, 80, RED, at(u, .2, .3), 30) + chip("سجاير", 320, 410, NAVY, at(u, .7, .3), 30); });
shot([21, 2], fly(W, [320, 420, 1.12], 1.5), function (u, d, t) { return pp() + G("translate(310 730) scale(" + f(pop(at(u, 0, .7))) + ") translate(-310 -730)", Z.pack(300, 730, 1.45)); }, { tr: "fade" });
shot([21, 3], still(320, 420, 1.12), function (u, d, t) { return pp() + Z.pack(300, 730, 1.45) + bang(500, 170, at(u, .1, .4)) + G("rotate(-7 300 560)", chip("مشاركة في الدراسة", 300, 560, RED, at(u, .2, .3), 36)); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) { window.__t = t; var u = t - LN[li].start, s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) { var k = ease(u / 2.2); s += G("translate(" + f(-16 - 0 * k) + " " + f(-118 * 1) + ")", hookRoom(u, 1)); }
  else if (li === 1) s += G("translate(-16 -138)", coughRoom(u + .4) + cosIntro(u));
  else s += G("translate(-16 -112)", '<rect width="640" height="800" fill="#eee5d0"/>' + versus(t) + G("translate(330 420) scale(" + f(pop(at(u, 1.0, .7))) + ")", '<circle r="66" fill="' + RED + '" stroke="#fbf8f1" stroke-width="6"/>' + T("\u2066+4×\u2069", 0, 17, 48, "#fff", 900)));
  return s + "</g>"; };
function cosIntro(u) { var t = window.__t || 0; return G("", Z.mol("benzene", 110, 290 + 8 * Math.sin(t * 2), .55, 10 * Math.sin(t)), at(u, .1, .3)) + G("", Z.mol("formaldehyde", 520, 250 + 8 * Math.cos(t * 2), .7, -10), at(u, .4, .3)) + chip("مواد مسرطنة", 320, 740, RED, at(u, .9, .3), 34); }
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + mab(90, 180, .058, 60, { specks: 0 }); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + mab(90, 272, .1, 100, { specks: 20, sr: 2 }) + Z.soot(240, 160, 62, 3, { n: 30 }) + Z.lungs(395, 150, .2, { soot: 1 }) + Z.coal(535, 190, 52, 6) +
    callout("1", 40, 150, ease(u / .3)) + callout("2", 240, 60, ease(u / .3 - .5)) + callout("3", 320, 60, ease(u / .3 - 1)) + callout("4", 535, 110, ease(u / .3 - 1.5)); };
