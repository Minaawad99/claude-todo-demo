/* The hook of «الرصاصة اللي بتفضل جواك»: a man smiling at a street wedding, a stray bullet reaches his thigh, the camera flies into
   the leg while the fibres tear in slow motion and blood fills the space, back out on the swollen, discoloured leg, then the man
   bent over it. HOOK.frame(t), t in seconds. The man's movement is the measured clips (legHit, holdThigh) through GK.man(). */
var HOOK = (function () {
var A = AK, G = AK.G, f = AK.f, cl = AK.clamp, L = AK.lerp, W0 = GK.P([57, 88]);
function ez(u) { u = cl(u); return u * u * u * (u * (6 * u - 15) + 10); }
function seg(t, a, b) { return cl((t - a) / (b - a)); }
function cam(cx, cy, z, inner, sx, sy) { return G('translate(' + f(sx == null ? 320 : sx) + ' ' + f(sy == null ? 393 : sy) + ') scale(' + z.toFixed(4) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', inner); }
function zl(a, b, k) { return Math.exp(L(Math.log(a), Math.log(b), k)); }
// H = the hit; IN = the skin opens; BL = blood; OUT = back outside; MAN = the man again
var T = { H: 1.15, FLY: 1.75, CLO: 2.35, HIT2: 3.0, IN: 3.25, OUT: 8.1, MAN: 10.3, END: 14 }, MS = 1.52, FL = 744;
// real seconds since the bullet reached him, for the first wide shot: time slows as the camera flies in
function k1(t) { return t < T.H ? t - T.H : t < 1.8 ? (t - T.H) * .75 : .49 + (t - 1.8) * .06; }
function streak(t, w) { var u = seg(t, T.H - .13, T.H), S = ""; if (t < T.H - .13 || t > T.H + .22) return ""; var x = L(-60, w[0] - 6, u), op = t > T.H ? 1 - (t - T.H) / .22 : 1;
  S += '<path d="M' + f(x) + ' ' + f(w[1] - 3) + ' L' + f(x - 330) + ' ' + f(w[1] - 15) + ' L' + f(x - 330) + ' ' + f(w[1] + 1) + ' L' + f(x) + ' ' + f(w[1] + 3) + ' Z" fill="#fff0c8" opacity="' + f(.85 * op) + '" filter="url(#gkb3)"/>'; if (t < T.H) S += GK.bullet(x, w[1], .34, 2, { shadow: 0 });
  else for (var i = 0; i < 16; i++) { var a = 3.14 + (A.rnd(i) - .5) * 2.4, d = (14 + 40 * A.rnd(i * 3)) * (1 - op * .6); S += A.line([[w[0] + Math.cos(a) * d * .5, w[1] + Math.sin(a) * d * .5], [w[0] + Math.cos(a) * d, w[1] + Math.sin(a) * d]], i % 3 ? "#8ea3cf" : "#fff", 2, ' opacity="' + f(op) + '"'); } return S; }
function wide(t) { var k = k1(t), m = GK.man({ k: k, s: MS, x: 320, floor: FL, stain: 0 }), e = ez(seg(t, T.FLY, T.CLO + .35)), z = zl(1, 7.5, e), w = m.wound;
  return cam(L(320, w[0] + 6, ez(e * 1.25)), L(393, w[1], ez(e * 1.25)), z, GK.wedding({ shock: ez(seg(t, T.H + .1, T.H + .6)) }) + m.svg + streak(t, w)); }
// close on the cloth: the blow again, slowly
function close(t) { var k = seg(t, T.CLO - .1, T.HIT2), h = seg(t, T.HIT2 - .04, T.HIT2 + .75), z = L(1.18, 1.6, ez(seg(t, T.CLO - .3, T.HIT2 + .3)));
  return GK.bokeh(1.7) + cam(L(140, 92, ez(seg(t, T.CLO - .3, T.HIT2))), 287, z, GK.trouser({ hit: h, hole: ez(seg(t, T.HIT2 - .02, T.HIT2 + .12)) }) + (t < T.HIT2 + .3 ? GK.blow(k) : "")); }
// inside: the bullet ploughs through, the muscle is pushed away behind it and springs back, blood fills the space
function inside(t) { var u = seg(t, T.IN + .1, T.IN + 2.35), hd = 1 - Math.pow(1 - u, 1.7), c = t - T.IN, cv = c < .7 ? 0 : c < 2.3 ? Math.sin(ez((c - .7) / 1.6) * 3.1416 * .62) : Math.sin(3.1416 * .62) * Math.exp(-(c - 2.3) * 2.6) * Math.cos((c - 2.3) * 5.5), bl = ez(seg(t, T.IN + 2.3, T.OUT + .1)), in2 = ez(seg(t, T.IN + 2.2, T.IN + 3.8));
  var b = GK.track(hd), fx = L(L(92, 168, ez(seg(t, T.IN, T.IN + 1.7))), b[0] + 6, in2), fy = L(L(287, 300, ez(seg(t, T.IN, T.IN + 1.7))), b[1] + 26, in2);
  return cam(fx, fy, L(L(1.6, 1.85, ez(seg(t, T.IN, T.IN + 1.7))), 2.5, in2), GK.thighInside({ head: hd, cav: Math.max(0, cv), blood: bl })); }
// outside: hours later, the leg fills up and changes colour while we watch
function out(t) { var c = t - T.OUT, k = ez(seg(c, 0, 1.2)), g = ez(seg(c, .3, 2.1)), W = GK.WND(); return GK.bokeh(.9) + cam(L(W[0], 278, k), L(W[1], 386, k), zl(2.3, .88, k), GK.legOut({ swell: g, bruise: ez(seg(c, .2, 2.2)) })); }
function man(t) { var c = t - T.MAN, m = GK.man({ k: .8 + c, s: 1.7, x: 320, floor: FL }), k = ez(seg(c, 0, 1.3)), w = m.wound; return cam(L(w[0] + 10, 320, k), L(w[1], 393, k), zl(2.1, 1, k), GK.wedding({ shock: 1 }) + m.svg); }
function mix(a, b, u) { return a + (u > 0 ? '<g opacity="' + f(cl(u) * 100) / 100 + '">' + b + '</g>' : ""); }
function frame(t) { var x = .3;
  if (t < T.CLO) return wide(t); if (t < T.CLO + x) return mix(wide(t), close(t), ez((t - T.CLO) / x));
  if (t < T.IN) return close(t);
  if (t < T.IN + .75) { var z = 1.6, r = ez(seg(t, T.IN, T.IN + .7)) * 640, cx = 320 + (W0[0] - 92) * z, cy = 393 + (W0[1] - 287) * z; return close(t) + '<clipPath id="hkc"><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '"/></clipPath><g clip-path="url(#hkc)">' + inside(t) + '</g><circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="none" stroke="#fff6dc" stroke-width="6" opacity="' + f(1 - r / 640) + '"/>'; }
  if (t < T.OUT) return inside(t); if (t < T.OUT + .5) return mix(inside(t), out(t), ez((t - T.OUT) / .5));
  if (t < T.MAN) return out(t); if (t < T.MAN + .4) return mix(out(t), man(t), ez((t - T.MAN) / .4)); return man(t); }
return { frame: frame, T: T, man: man, inside: inside, out: out };
})();
