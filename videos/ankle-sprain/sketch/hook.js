/* The hook of «الرجل اللي بتتلوي»: a foot comes down on the kerb, rolls over, the camera flies into the ankle while the ligament
   snaps and blood pools round it, then back out on the swollen, bruised foot. HOOK.frame(t), t in seconds. The movement is AKMOVE. */
var HOOK = (function () {
var G = AK.G, f = AK.f, cl = AK.clamp, L = AK.lerp, M = AKMOVE, SW = 195; // SW = the drawn shoe's width
function ez(u) { u = cl(u); return u * u * u * (u * (6 * u - 15) + 10); }
function seg(t, a, b) { return cl((t - a) / (b - a)); }
// film time -> seconds from the moment the foot lands (slow motion once it touches)
var W = [[0, -.44], [.72, -.03], [.84, 0], [1.3, .056], [1.7, .068], [3.9, .08]];
function real(t) { for (var i = 0; i < W.length - 2 && t > W[i + 1][0]; i++); var a = W[i], b = W[i + 1]; return L(a[1], b[1], cl((t - a[0]) / (b[0] - a[0]))); }
// the foot's pose at real time s: the joint (inv), the whole foot over the edge (tilt), where it is
function pose(s) { var inv = M.at(M.SPRAIN, "inv", s), lean = M.at(M.STEP, "lean", s), g = s < 0 ? ez(1 + s / .3) : 1;
  return { inv: inv, tilt: (inv + lean) * (s < 0 ? .55 : L(.55, 1, ez(s / .05))), yaw: Math.max(0, M.at(M.SPRAIN, "rot", s)), x: -M.at(M.STEP, "dx", s) * SW * -1, y: M.at(M.STEP, "dy", s) * SW, g: g }; }
function world(p, o) { return 'translate(' + f(p.x) + ' ' + f(p.y) + ') translate(318 640) rotate(' + f(-p.tilt) + ') translate(-318 -640) translate(338 345) scale(.95)'; }
function pt(p, q) { var a = -p.tilt * Math.PI / 180, x = 338 + q[0] * .95 - 318, y = 345 + q[1] * .95 - 640; return [318 + x * Math.cos(a) - y * Math.sin(a) + p.x, 640 + x * Math.sin(a) + y * Math.cos(a) + p.y]; }
function smax(a, b, k) { return (a + b + Math.sqrt((a - b) * (a - b) + k * k)) / 2; } // a soft «not less than»
var ST = null;
function street() { return ST || (ST = AK.street({ shadow: 0 })); }
function roll(t) {
  var s = real(t), p = pose(s), k = ez(seg(t, 1.12, 2.0)), foc = pt(p, [-26, 14]), z = Math.exp(Math.log(3.5) * k), pan = ez(seg(t, .84, 1.75)), cx = L(320, foc[0], pan), cy = L(393, foc[1], k), sx = L(320, 296, pan), sy = L(393, 400, k);
  cx = smax(cx, sx / z - 14, 10 * (1 - ez(seg(t, 1.7, 2)))); // the camera never passes the left edge of the street
  var tear = .92 * Math.pow(seg(t, 1.95, 3.9), 1.15), blood = ez(seg(t, 2.7, 4.6)), open = ez(seg(t, 1.3, 2.05)), S = "", h = cl(-p.y / 420), sh = 1 - h * .75;
  S += street() + '<g filter="url(#aksoft2)" opacity="' + f(.55 * sh) + '"><ellipse cx="' + f(338 + p.x * .5) + '" cy="646" rx="' + f(L(150, 112, sh)) + '" ry="' + f(L(12, 23, sh)) + '" fill="#120f0b"/></g>';
  if (k > 0) S += '<rect x="-300" y="-300" width="1300" height="1500" fill="#1c1410" opacity="' + f(.5 * k) + '"/>';
  // crumbs of the kerb break off under the sole and fall to the road
  if (t > .84 && t < 2) for (var i = 0; i < 26; i++) { var u = (t - .84) * (1 + AK.rnd(i * 3) * .7), vx = -30 - AK.rnd(i * 7) * 150 + (i % 5 ? 0 : 120), r = 2 + AK.rnd(i * 11) * 5, x = 318 - AK.rnd(i) * 26 + vx * u, y = 648 + AK.rnd(i * 5) * 14 - 90 * AK.rnd(i * 13) * u + 210 * u * u, an = i * 40 + 260 * u; if (y > 790) continue;
    S += '<path transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(an) + ')" d="M' + f(-r) + ' ' + f(r * .4) + ' L' + f(-r * .3) + ' ' + f(-r * .8) + ' L' + f(r) + ' ' + f(-r * .3) + ' L' + f(r * .5) + ' ' + f(r * .8) + ' Z" fill="' + (i % 3 ? "#a29a8a" : "#efeade") + '" stroke="#2a2016" stroke-width="1.2" opacity="' + f(cl((2 - t) * 3)) + '"/>'; }
  if (open < 1) S += (open > 0 ? '<mask id="hkm"><rect x="-400" y="-400" width="1500" height="1700" fill="#fff"/><circle cx="' + f(foc[0]) + '" cy="' + f(foc[1]) + '" r="' + f(open * 560 / z * 1.6) + '" fill="#000"/></mask><g mask="url(#hkm)">' : '<g>') + G(world(p), AK.footFront({ inv: p.inv, yaw: p.yaw, flap: Math.sin(t * 9) * .4 * (s < 0 ? 1 : 0) })) + '</g>';
  if (open > 0) { var R = open * 560; // the skin opens in a circle that grows from the ligament
    S += '<clipPath id="hkc"><circle cx="' + f(foc[0]) + '" cy="' + f(foc[1]) + '" r="' + f(R / z * 1.6) + '"/></clipPath>' + '<g' + (open < 1 ? ' clip-path="url(#hkc)"' : '') + '>' + G(world(p), AK.footFront({ inv: p.inv, cut: 1, ghost: 0, tear: tear, blood: blood, hot: ez(seg(t, 1.3, 2.1)) * (1 - tear * .5), cfl: .5 })) + '</g>' + (open < 1 ? '<circle cx="' + f(foc[0]) + '" cy="' + f(foc[1]) + '" r="' + f(R / z * 1.6) + '" fill="none" stroke="#fff6dc" stroke-width="' + f(5 / z) + '" opacity="' + f(1 - open) + '"/>' : ''); }
  return G('translate(' + f(sx) + ' ' + f(sy) + ') scale(' + f(z) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', S);
}
function out(t) { // t from the moment the camera starts back: the foot fills up and changes colour while we watch
  var k = ez(seg(t, 0, 1.1)), z = Math.exp(Math.log(2.6) * (1 - k)), g = ez(seg(t, .35, 2.3)), b = ez(seg(t, .8, 2.7));
  return G('translate(' + f(L(330, 320, k)) + ' ' + f(L(390, 393, k)) + ') scale(' + f(z) + ') translate(' + f(-L(190, 320, k)) + ' ' + f(-L(385, 393, k)) + ')', AK.bruisedScene({ swell: g * 1.45, bruise: b, throb: 1, pain: t > 1.6 ? 1 : 0 })); }
var T1 = 4.7, X = .5;
function frame(t) { if (t < T1) return roll(t); if (t < T1 + X) return roll(t) + G('', out(t - T1), ez((t - T1) / X)); return out(t - T1); }
// the second roll, on flat ground, months later: the same measured curve with its way back
function flat(t) { var s = t < .25 ? L(-.05, 0, t / .25) : t < .7 ? L(0, .08, (t - .25) / .45) : L(.08, .2, cl((t - .7) / .8)), inv = M.at(M.SPRAIN, "inv", s) * .72; return SC.flat({ tilt: inv * .8, inv: inv, yaw: Math.max(0, M.at(M.SPRAIN, "rot", s)) * .7 }); }
return { frame: frame, roll: roll, out: out, flat: flat, pose: pose, real: real, T1: T1 };
})();
