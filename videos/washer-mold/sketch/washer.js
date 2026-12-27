/* «جلدة الغسالة» — the washing machine: front, door and rubber seal.
   Proportions, parts and colours are read off real photos and clips of front loaders (refs/SOURCES.md): the ribbed grey seal with its groove, the drum's
   three-lobed back, hub, paddles and rows of dimples, the latch slot with its two screws, the steel hinge, the glass bowl. Units: a 60 cm machine = 400. */
var WM = (function () {
var P = PR, f = KH.f, rnd = KH.rnd, CR = KH.CR, INK = P.INK, pth = P.pth, fil = P.fil, clip = P.clip, at = P.at, g = P.g, sm = P.sm, lerp = P.lerp, clamp = P.clamp, now = P.now, el = CI.el, R = CI.R, T = CI.T, lg = CI.lg, rg = CI.rg, D2 = Math.PI / 180;
P.DEFS += '<defs>' +
  lg("wmBody", .55, 1, [[0, "#ffffff"], [.45, "#f1f3f3"], [.8, "#d9dfe2"], [1, "#b9c3c9"]]) + lg("wmPan", 0, 1, [[0, "#fbfcfc"], [.7, "#e2e7e9"], [1, "#c3ccd1"]]) +
  lg("wmDoor", .8, 1, [[0, "#fdfefe"], [.3, "#d5dbdf"], [.55, "#a3adb4"], [.8, "#dfe4e7"], [1, "#7f8a92"]]) + lg("wmDoorI", .8, 1, [[0, "#dfe4e7"], [.5, "#aeb7bd"], [1, "#717c84"]]) +
  rg("wmGlass", .4, .35, .75, [[0, "#5b6670"], [.45, "#2b323a"], [1, "#0d1116"]]) + rg("wmDrum", .45, .4, .7, [[0, "#6f757a"], [.5, "#3c4146"], [1, "#15181b"]]) + rg("wmBack", .4, .35, .8, [[0, "#b7bdc1"], [.5, "#7d8489"], [1, "#3b4145"]]) +
  rg("wmHub", .35, .3, .8, [[0, "#fdfdfd"], [.5, "#c9ced1"], [1, "#82898e"]]) + rg("wmSeal", .42, .3, .75, [[0, "#b9c1c6"], [.7, "#8e979d"], [.86, "#a9b2b8"], [1, "#5d666d"]]) + rg("wmSealI", .5, .3, .72, [[0, "#6e777e"], [.85, "#8b949a"], [1, "#4c555b"]]) +
  lg("wmBowl", 1, .7, [[0, "#ffffff", .75], [.35, "#cfe3ec", .3], [.7, "#9fc0cf", .28], [1, "#ffffff", .6]]) + lg("wmSteel", 0, 1, [[0, "#f6f8f9"], [.4, "#a9b2b8"], [.6, "#6b757c"], [1, "#c6cdd1"]]) + lg("wmDrawer", 0, 1, [[0, "#ffffff"], [1, "#cfd6da"]]) + lg("wmLcd", 1, 1, [[0, "#1c2a30"], [1, "#0b1114"]]) +
  '<filter id="wmB2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2"/></filter><filter id="wmB6" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="6"/></filter><filter id="wmB16" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter></defs>';
var W = { G: { lg: lg, rg: rg } };
function pol(r, a) { return [r * Math.cos(a * D2), r * Math.sin(a * D2)]; }
function circ(r) { return "M" + -r + " 0A" + r + " " + r + " 0 1 1 " + r + " 0A" + r + " " + r + " 0 1 1 " + -r + " 0Z"; }
function ann(r1, r2) { return circ(r1) + circ(r2); }
function arc(r, a0, a1) { var p = pol(r, a0), q = pol(r, a1); return "M" + f(p[0]) + " " + f(p[1]) + "A" + r + " " + r + " 0 " + (a1 - a0 > 180 ? 1 : 0) + " 1 " + f(q[0]) + " " + f(q[1]); }
W.pol = pol; W.arc = arc;

// ── mould: colonies as on a real seal: dark dots of every size, thick in the damp middle and thinning out, soft grey bloom round the big ones ────────
W.spots = function (pts, o) { o = o || {}; var bl = "", dk = "", hi = ""; pts.forEach(function (p, i) { var r = p[2], n = 5 + (i % 4), q = [], k; for (k = 0; k < n; k++) { var a = k / n * 6.283 + rnd(i * 3 + k), rr = r * (.68 + rnd(i * 7 + k * 5) * .6); q.push([p[0] + rr * Math.cos(a), p[1] + rr * Math.sin(a) * (o.sq || 1)]); }
    if (r > (o.big || 2.6)) bl += el(p[0], p[1], r * 2.1, r * 2.1 * (o.sq || 1), i % 3 ? "#3d4638" : "#27251f", 0, ' opacity=".34"'); dk += CR(q, true); if (r > (o.big || 2.6)) hi += el(p[0] - r * .25, p[1] - r * .3, r * .34, r * .26, "#6f7a68", 0, ' opacity=".7"'); });
  return '<g data-flat="1">' + (bl ? '<g filter="url(#wmB2)">' + bl + '</g>' : "") + fil(dk, o.c || "#171814") + hi + '</g>'; };
W.dirtRing = function (r0, r1, k) { var a = [], i, n = Math.round(190 * k); for (i = 0; i < n; i++) { var u = (rnd(i * 5 + 1) + rnd(i * 3 + 2)) / 2, an = 90 + (u - .5) * 230 * (.55 + .45 * k), r = lerp(r0, r1, rnd(i * 11 + 4)), p = pol(r, an), near = 1 - Math.abs(an - 90) / 120; a.push([p[0], p[1], .5 + 2.3 * Math.pow(rnd(i * 13 + 9), 3) * near + .5 * near]); } return a; };

// ── inside: the drum seen from the door ───────────────────────────────────────────────────────────────────────────────────────────────────────
W.drum = function (o) { o = o || {}; var s = el(0, 0, 86, 86, "url(#wmDrum)", 0), i, j, rot = o.rot || 0, d = "", h = "", w = "";
  for (j = 0; j < 5; j++) for (i = 0; i < 44; i++) { var a = i * 360 / 44 + (j % 2) * 4 + rot, r = 58 + j * 5.8, p = pol(r, a), q = pol(r + 1.4, a + 1.3); d += "M" + f(p[0]) + " " + f(p[1]) + "h.01"; h += "M" + f(q[0]) + " " + f(q[1]) + "h.01"; }
  s += pth(h, "#e9eef1", 2.6, ' opacity=".5"') + pth(d, "#050607", 2.1);
  s += pth(arc(84, 200, 300), "#fff", 2, ' opacity=".55"') + pth(arc(82, 20, 70), "#cfd8dd", 1.6, ' opacity=".5"');
  s += el(0, 0, 54, 54, "url(#wmBack)", 1.6) + pth(arc(51.4, 190, 330), "#fff", 1.6, ' opacity=".8"');
  var pt = "M-38 -27Q-30 -50 0 -51Q30 -50 38 -27Q20 -15 0 -15Q-20 -15 -38 -27Z", ph = "", pl = ""; for (i = -5; i <= 5; i++) for (j = 0; j < 7; j++) { var hx = i * 6.4 + (j % 2) * 3.2, hy = -20 - j * 4.6; if (Math.abs(hx) > 31 - Math.max(0, -hy - 34) * 1.35 || hy > -19 - Math.abs(hx) * .16) continue; ph += "M" + f(hx) + " " + f(hy) + "h.01"; pl += "M" + f(hx + .7) + " " + f(hy + .9) + "h.01"; }
  for (i = 0; i < 3; i++) s += g("rotate(" + (rot + i * 120 + 30) + ")", fil(pt, "url(#wmDrum)", ' stroke="#1b2024" stroke-width="1.6"') + pth("M-37 -28Q-30 -49 0 -50Q30 -49 37 -28", "#f2f6f8", 1.5, ' opacity=".9"') + pth(pl, "#fff", 2.6, ' opacity=".55"') + pth(ph, "#060809", 2.3) + pth("M-36 -25Q-19 -13 0 -13Q19 -13 36 -25", "#eef3f5", 1.8, ' opacity=".75"'));
  for (i = 0; i < 3; i++) s += g("rotate(" + (rot + i * 120 + 90) + ")", '<g filter="url(#wmB2)">' + pth("M-4 -12L-6 -48", "#fff", 4, ' opacity=".6"') + pth("M5 -12L7 -46", "#1d2226", 5, ' opacity=".5"') + '</g>');
  for (i = 0; i < 3; i++) s += g("rotate(" + (rot + i * 120 + 90) + ")", '<path d="M-9 -54L-14 -84Q0 -90 14 -84L9 -54Q0 -58 -9 -54Z" fill="url(#wmPan)" stroke="' + INK + '" stroke-width="1.6"/>' + pth("M-4 -58L-7 -82", "#fff", 2) + pth("M6 -58L10 -82", "#8f9aa1", 1.8) + '<path d="M0 -62h.01M1 -68h.01M-1 -74h.01M1 -80h.01" stroke="#5d676e" stroke-width="2.4" stroke-linecap="round"/>');
  return s + el(0, 0, 13, 13, "url(#wmHub)", 1.6) + el(-3.4, -4, 4, 3, "#fff", 0, ' opacity=".9"'); };

// ── the rubber seal, seen from the front: outer band, groove, inner lobe, moulded nubs, drain holes; mould 0..1 grows from the bottom ──────────────────
W.seal = function (o) { o = o || {}; var k = o.mold == null ? 1 : o.mold, s = '<path fill-rule="evenodd" d="' + ann(106, 83) + '" fill="url(#wmSeal)" stroke="' + INK + '" stroke-width="1.8"/>', i;
  s += el(0, 0, 97, 97, "none", 0, ' stroke="#4a5359" stroke-width="3.4"') + el(0, 1.4, 97, 97, "none", 0, ' stroke="#d6dde1" stroke-width="1.1" opacity=".7"') + el(0, 0, 91.4, 91.4, "none", 0, ' stroke="#2c3236" stroke-width="4.6"') + el(0, 1.6, 90.4, 90.4, "none", 0, ' stroke="#8b949a" stroke-width="1.2"') + el(0, 0, 85.5, 85.5, "none", 0, ' stroke="#c4ccd1" stroke-width="2.6"');
  s += pth(arc(102, 195, 285), "#f4f8fa", 3, ' opacity=".85"') + pth(arc(86, 205, 262), "#fff", 2, ' opacity=".9"') + pth(arc(102, 20, 80), "#4b545a", 3, ' opacity=".5"');
  for (i = 0; i < 26; i++) { var p = pol(103, i * 360 / 26 + 5), q = pol(99, i * 360 / 26 + 5); s += pth("M" + f(p[0]) + " " + f(p[1]) + "L" + f(q[0]) + " " + f(q[1]), "#68727a", 1.1, ' opacity=".7"'); }
  [80, 90, 100].forEach(function (a) { var p = pol(91.4, a); s += el(p[0], p[1], 2.4, 1.6, "#07090a", .5); });
  if (k > 0) s += clip(ann(106, 83).replace(/Z(?=M)/, "Z"), '<g filter="url(#wmB2)">' + pth(arc(92, 90 - 70 * k, 90 + 70 * k), "#4f4a32", 13, ' opacity="' + f(.42 * k) + '"') + pth(arc(91, 90 - 48 * k, 90 + 48 * k), "#1f211b", 8, ' opacity="' + f(.6 * k) + '"') + '</g>' + W.spots(W.dirtRing(84, 105, k), { big: 1.9 }));
  return s; };

// ── the door as a solid: a ring with a glass bowl, hinged on the left. a = degrees open ──────────────────────────────────────────────────────────
var H = 128;
var OB = null;
function dm(a) { var c = Math.cos(a * D2), n = Math.sin(a * D2), ob = OB; return function (u, v, w) { var X = -H + (u + H) * c + w * n, Z = (u + H) * n - w * c, k = 1 / (1 - Z * .00075); return ob ? [X + ob.p * Z, v + ob.q * Z] : [X * k, v * k]; }; }
function loop(m, r, w, cx) { var q = [], i; for (i = 0; i < 40; i++) { var a = i * 9 * D2; q.push(m((cx || 0) + r * Math.cos(a), r * Math.sin(a), w)); } return CR(q, true); }
function lpA(m, r, w, a0, a1) { var q = [], i; for (i = 0; i <= 14; i++) { var a = lerp(a0, a1, i / 14) * D2; q.push(m(r * Math.cos(a), r * Math.sin(a), w)); } return CR(q, false); }
W.doorPt = function (a, u, v, w, ob) { OB = ob || null; var r = dm(a)(u, v, w || 0); OB = null; return r; };
W.door = function (o) { OB = o.ob || null; var a = o.a || 0, m = dm(a), fl = o.ob ? o.ob.flip : 88; OB = null; var s = "", gl = loop(m, 92, 0);
  function front() { return '<path fill-rule="evenodd" d="' + loop(m, H, -8) + loop(m, 92, -4) + '" fill="url(#wmDoor)" stroke="' + INK + '" stroke-width="2.4"/>' + pth(loop(m, 122, -9), "#fff", 1.6, ' opacity=".8"') + pth(loop(m, 97, -5), "#59636a", 2.2) + pth(loop(m, 94.6, -4), "#23292e", 4) +
      fil(lpA(m, 124, -9, -20, 20) + "L" + lpA(m, 99, -6, 20, -20).slice(1) + "Z", "#4f5960", ' stroke="' + INK + '" stroke-width="1.6"') + fil(lpA(m, 121, -8, -16, 16) + "L" + lpA(m, 104, -4, 16, -16).slice(1) + "Z", "#2a3136") + pth(lpA(m, 122, -9, -17, 17), "#e8eef1", 1.8, ' opacity=".8"'); }
  function glass() { return fil(loop(m, 92, -3), "url(#wmGlass)", ' opacity="' + (o.clear ? .42 : .9) + '" stroke="' + INK + '" stroke-width="1.6"') + clip(loop(m, 91, -3), pth(lpA(m, 74, -3, 195, 262), "#e8f3f8", 9, ' opacity=".5"') + pth(lpA(m, 60, -3, 200, 246), "#e8f3f8", 4, ' opacity=".4"') + pth(lpA(m, 80, -3, 30, 74), "#a9c4d0", 5, ' opacity=".34"') + pth(loop(m, 70, 10), "#8fa3ad", 1.4, ' opacity=".45"')); }
  function bowl() { var b = ""; [[90, 2], [86, 14], [80, 34], [70, 52], [56, 60]].forEach(function (q, i) { b += fil(loop(m, q[0], q[1]), i ? "url(#wmBowl)" : "#9db3bd", ' opacity="' + (i ? .5 : .32) + '"') + pth(loop(m, q[0], q[1]), i === 4 ? "#eef6f9" : "#5f747f", i === 4 ? 2 : 1.3, ' opacity=".8"'); });
    return b + pth(lpA(m, 84, 22, 190, 268), "#fff", 5, ' opacity=".85"') + pth(lpA(m, 74, 44, 200, 250), "#fff", 3, ' opacity=".8"') + pth(lpA(m, 82, 28, 20, 74), "#fff", 2.6, ' opacity=".6"') + (o.mold ? W.spots(W.dirtRing(80, 89, .5 * o.mold).map(function (p) { var q = m(p[0], p[1], 10); return [q[0], q[1], p[2] * .8]; }), {}) : ""); }
  function side() { return '<path d="' + loop(m, H, 8) + '" fill="#7c868d" stroke="' + INK + '" stroke-width="2.2"/><path d="' + loop(m, H, 0) + '" fill="#aeb7bd" stroke="none"/>'; }
  if (a < fl) s = side() + (a > 12 ? bowl() : "") + front() + glass();
  else s = '<path d="' + loop(m, H, -8) + '" fill="#aeb7bd" stroke="' + INK + '" stroke-width="2.2"/><path fill-rule="evenodd" d="' + loop(m, H, 6) + loop(m, 92, 6) + '" fill="url(#wmDoorI)" stroke="' + INK + '" stroke-width="2.2"/>' + pth(loop(m, 121, 7), "#fff", 1.4, ' opacity=".7"') + pth(loop(m, 98, 7), "#5d676e", 2) + [20, 70, 110, 160, 200, 250, 290, 340].map(function (q) { var p = m(109 * Math.cos(q * D2), 109 * Math.sin(q * D2), 7); return el(p[0], p[1], 2.6, 3.2, "#59636a", .8); }).join("") + bowl() + fil(lpA(m, 122, 7, -7, 7) + "L" + lpA(m, 112, 16, 7, -7).slice(1) + "Z", "url(#wmSteel)", ' stroke="' + INK + '" stroke-width="1.6"');
  return s; };

// ── the whole front. o: a (door angle), mold, inner (svg inside the drum), clear, panel text; drawn round the porthole's centre ─────────────────────────
W.front = function (o) { o = o || {}; var i, s = o.noshade ? "" : CI.shade(6, 314, 214, 16, .36);
  s += [-170, 140].map(function (x) { return R(x, 304, 30, 14, "#30363a", 3, 2); }).join("") + R(-200, -262, 400, 570, "url(#wmBody)", 10, 3.4) + R(-206, -274, 412, 20, "url(#wmPan)", 7, 3) + pth("M-196 -268H190", "#fff", 3);
  s += R(186, -250, 12, 550, "#9da9b0", 5, 0, ' opacity=".5"') + pth("M-190 -246V296", "#fff", 4, ' opacity=".9"');
  // the control panel: drawer, programme knob with its ticks, display, buttons
  s += R(-200, -254, 400, 82, "url(#wmPan)", 6, 2.6) + R(-190, -246, 118, 66, "url(#wmDrawer)", 7, 2.4) + '<path d="M-176 -212H-86Q-90 -190 -104 -190H-158Q-172 -190 -176 -212Z" fill="#aab4ba" stroke="' + INK + '" stroke-width="1.6"/>' + pth("M-172 -209H-90", "#57626a", 3) + pth("M-182 -240H-84", "#fff", 3) + T(-131, -222, 10, "I  II", "#7a858c");
  for (i = 0; i < 15; i++) { var p = pol(35, 130 + i * 20), q = pol(39.5, 130 + i * 20); s += pth("M" + f(p[0] - 14) + " " + f(p[1] - 213) + "L" + f(q[0] - 14) + " " + f(q[1] - 213), i === (o.prog == null ? 5 : o.prog) ? "#d2322a" : "#7a858c", i === (o.prog == null ? 5 : o.prog) ? 3 : 1.6); }
  s += el(-14, -211, 30, 30, "#5d676e", 0, ' opacity=".4"') + el(-14, -213, 29, 29, "url(#wmDoor)", 2.2) + el(-14, -213, 20, 20, "url(#wmHub)", 1.2) + g("translate(-14 -213) rotate(" + (130 + (o.prog == null ? 5 : o.prog) * 20) + ")", R(15, -1.6, 12, 3.2, "#d2322a", 1.4));
  s += R(48, -240, 92, 40, "url(#wmLcd)", 4, 2.2) + (o.lcd !== "" ? '<text x="94" y="-211" text-anchor="middle" style="font:700 26px \'Noto Sans Mono\',monospace;fill:' + (o.lcdc || "#8ff0d8") + '">' + (o.lcd || "0:00") + '</text>' : "") + pth("M52 -236L96 -236", "#fff", 1.6, ' opacity=".35"') + [52, 74, 96, 118].map(function (x) { return R(x, -192, 16, 9, "url(#wmDrawer)", 4, 1.3); }).join("") + el(166, -220, 13, 13, "url(#wmHub)", 1.8) + pth("M166 -226v7M161.6 -223.5a6 6 0 1 0 8.8 0", "#3c464c", 1.8);
  // kick plate and pump hatch
  s += pth("M-196 262H196", "#7d8990", 2) + pth("M-196 264.5H196", "#fff", 1.6) + R(112, 270, 62, 28, "url(#wmDrawer)", 4, 1.8) + pth("M136 290h14", "#5d676e", 2.4);
  // the pressed ring round the opening, hinge and latch
  s += el(0, 0, 152, 152, "none", 0, ' stroke="#c1cacf" stroke-width="9" opacity=".6"') + pth(arc(154, 190, 300), "#fff", 4) + pth(arc(152, 10, 110), "#95a1a8", 2.4, ' opacity=".8"') + el(0, 0, 130, 130, "#dfe4e7", 0) + el(0, 0, 130, 130, "none", 0, ' stroke="#a8b2b8" stroke-width="2"');
  s += R(-131, -30, 24, 60, "url(#wmSteel)", 3, 1.8) + [-22, 22].map(function (y) { return el(-119, y, 4, 4, "#dfe5e8", 1.2) + pth("M-121.6 " + (y - 1.6) + "l5 3", "#40494f", 1.3); }).join("");
  s += R(110, -17, 15, 34, "url(#wmPan)", 2.6, 1.7) + R(113.6, -11, 8, 22, "#0d1012", 1.6, 1) + pth("M115.6 -6v9", "#aab4ba", 1.8) + [-27, 27].map(function (y) { return el(117.4, y, 3.4, 3.4, "url(#wmHub)", 1.1) + pth("M115.8 " + (y - 1) + "l3.4 2", "#59636a", 1); }).join("") + el(118.6, 46, 2.2, 2.2, "#121517", 0);
  s += el(0, 0, 90, 90, "#0c0e10", 0) + (o.inner ? clip(circ(88), W.drum({ rot: o.rot || 0 }) + o.inner) : W.drum({ rot: o.rot || 0 })) + '<g filter="url(#wmB6)">' + el(0, -8, 84, 84, "none", 0, ' stroke="#000" stroke-width="12" opacity=".45"') + '</g>' + W.seal({ mold: o.mold == null ? 1 : o.mold });
  if (o.back) s += o.back;
  return s + (o.a == null ? "" : W.door({ a: o.a, clear: o.clear, mold: o.dm, ob: o.ob })) + (o.over || ""); };
return W;
})();
