// the acted scenes, each a function of its own clock t (seconds): people move from measured clips (MOCAP), ghosts float, light and paint work.
// Used by motion.html (the motion test) and by the episode's shots. Panels are 640 × 786.
var SC = (function () {
  var L = function (a, b, k) { return a + (b - a) * k; }, cl = function (v) { return Math.max(0, Math.min(1, v)); }, E = function (a, b, t) { var k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
  // a blink about every three seconds, .16 s long
  function blink(t, sd) { var p = ((t + (sd || 0)) % 2.9) - 1.5; return Math.abs(p) < .1 ? Math.abs(p) / .1 : 1; }
  function br(t, sd) { return .5 + .5 * Math.sin(t * 1.7 + (sd || 0)); }
  function still(t, sd) { return { tilt: 1.6 * Math.sin(t * .9 + (sd || 0)), nod: .04 * Math.sin(t * 1.3 + (sd || 0)) }; }
  // keyed values: [[t, v…], …], eased between keys
  function key(K, t) { if (t <= K[0][0]) return K[0].slice(1); for (var i = 1; i < K.length; i++) if (t < K[i][0]) { var k = E(K[i - 1][0], K[i][0], t); return K[i].slice(1).map(function (v, j) { return L(K[i - 1][j + 1], v, k); }); } return K[K.length - 1].slice(1); }
  function handsUp(t) { var p = MOCAP.pose("surgeonHandsUp", MOCAP.sway("surgeonHandsUp", t + .4), ["open", "open"]); p.arms.forEach(function (a) { a.palm = true; a.rel[0] *= .84; a.elRel[0] *= .9; }); return p; }   // drawn in a little, to stay in the frame

  // 1 the surgeon, gloved hands up (clip surgeonHandsUp)
  function hook1(t) { var p = handsUp(t); return Z.theatre({}) + Z.lamp(520, 130, .66) + man(310, 330, 2.4, { arms: p.arms, lean: p.lean * .6, head: p.head, breath: br(t), face: { mask: "surgical", eyes: blink(t, .2) * 1.05 } }).svg; }

  // 2 ghosts come out round him and he jumps (clip frightRecoil), then his eyes follow them
  function hook2(t) {
    var u = t < .5 ? .2 : t < 1.75 ? .2 + (t - .5) * 1.3 : 1.62 + .2 * Math.sin((t - 1.75) * 2.2) , p = MOCAP.pose("frightRecoil", u, ["open", "open"]), seen = E(.45, .8, t), G = [[118, 230, .27, -8, 1, .1], [520, 170, .22, 9, .85, .35], [556, 640, .27, 6, 1, .6], [84, 665, .2, -5, .8, .8]];
    var gh = function (i) { var g = G[i], k = E(g[5], g[5] + .7, t); return k < .01 ? "" : Z.ghost(g[0] + 14 * Math.sin(t * 1.1 + i * 2), g[1] + (1 - k) * 60, g[2] * (.6 + .4 * k), { after: 1, rot: g[3] + 4 * Math.sin(t * 1.3 + i), op: g[4] * k }); }, lk = key([[.4, 0, 0], [.75, -.9, -.4], [1.7, -.9, -.3], [1.95, .9, -.5], [2.7, .9, -.4], [2.9, .8, .5]], t);
    return Z.theatre({ mist: .1 }) + '<rect width="640" height="786" fill="#0d2a26" opacity="' + (.42 * E(0, .6, t)).toFixed(3) + '"/>' + gh(0) + gh(1) +
      man(320, 380, 2.4, { outfit: WHT, arms: p.arms, lean: p.lean, head: Object.assign({}, p.head, { turn: lk[0] * .5 }), breath: br(t * 1.8), face: { mask: "surgical", eyes: L(1, 1.25, seen) * (t < 2.2 ? 1 : blink(t, .7)), brows: seen > .5 ? "worried" : "neutral", look: lk } }).svg + gh(2) + gh(3); }

  // 5 the eye looks, blinks, and the ghost is in the pupil
  function eye(t) { var lk = key([[.5, 0, 0], [.7, -.45, 0], [1.3, -.45, 0], [1.5, .4, .1], [2.1, .4, .1], [2.3, 0, 0]], t), bl = t > .85 && t < 1.15 ? 1 - Math.abs(t - 1) / .15 : 0, k = E(.1, .8, t);
    return Z.eyeFront(320, 420, 1.7, { curl: .75, look: lk, blink: bl }) + Z.ghost(320 + lk[0] * 68, 396 + lk[1] * 24 + bl * 34, .075 * (.7 + .3 * k), { after: 1, still: 1, op: .95 * k * (bl > .45 ? 0 : 1) }); }

  // 8 the red cone tires and its signal fades
  function cones(t, o) { o = o || {}; var T = o.T == null ? E(.5, 2.1, t) : o.T; return Z.cone(130, 130, 1.12, "red", { tired: T }) + Z.cone(320, 130, 1.12, "green") + Z.cone(510, 130, 1.12, "blue") + (o.bare ? "" : (T > .6 ? chip(130, 90, "تعبانة", "#8a8378") + chip(130, 742, "إشارة ضعيفة", "#8a8378") : chip(130, 90, "الأحمر", C2.RED)) + chip(415, 90, "مرتاحة", C2.GREEN) + chip(415, 742, "إشارة قوية", C2.GREEN)); }

  // 11 he sews: both wrists follow a real surgeon's (Magnific footage 1471186; path from the shoulders, trunk lengths, five a second): the stitch hand goes up with the thread twice in eight seconds
  var SR = [[.69,.91],[.68,.91],[.67,.88],[.69,.79],[.76,.67],[.81,.62],[.85,.66],[.82,.73],[.76,.76],[.73,.79],[.77,.84],[.79,.88],[.77,.89],[.74,.89],[.74,.89],[.76,.93],[.76,.94],[.74,.93],[.73,.92],[.74,.9],[.72,.9],[.71,.87],[.72,.89],[.72,.89]], SL = [[.13,.61],[.13,.59],[.11,.57],[.09,.5],[.15,.42],[.24,.39],[.32,.39],[.34,.44],[.34,.44],[.32,.43],[.26,.41],[.14,.38],[.05,.44],[.02,.54],[.04,.6],[.04,.63],[.04,.66],[.06,.68],[.09,.68],[.09,.69],[.08,.7],[.08,.7],[.08,.71],[.07,.72]];
  function path(P, t) { var x = cl(t * 5 / (P.length - 1)) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(x)), k = x - i, g = function (j) { return P[Math.max(0, Math.min(P.length - 1, j))]; }; return [0, 1].map(function (q) { var a = g(i - 1)[q], b = g(i)[q], c = g(i + 1)[q], d = g(i + 2)[q]; return .5 * (2 * b + (c - a) * k + (2 * a - 5 * b + 4 * c - d) * k * k + (3 * b - a - 3 * c + d) * k * k * k); }); }
  function operate(t) { var a = path(SR, t), b = path(SL, t), R = [420 + (a[0] - .72) * 190, 590 + (a[1] - .87) * 230], Lw = [222 + (b[0] - .1) * 70, 590 + (b[1] - .62) * 60], up = cl((590 - R[1]) / 60);
    var p = man(320, 292, 2, { split: true, breath: br(t), arms: [{ to: Lw, bend: 1, hand: "relaxed", rot: 34 }, { to: R, bend: -1, hand: up > .1 ? "pinch" : "relaxed", rot: 146 + 24 * up }], head: { nod: .55 - .12 * up, tilt: 2 * Math.sin(t * .8) }, face: { mask: "surgical", look: [.3 * up, 1], eyes: .72 * blink(t, .6) } });
    var tip = [R[0] + Math.cos((146 + 24 * up) * Math.PI / 180) * 46, R[1] + Math.sin((146 + 24 * up) * Math.PI / 180) * 46];
    return '<rect width="640" height="786" fill="#24453d"/>' + Z.tiles(0, 0, 640, 480, 40, ["#2f5a50", "#33604f", "#2b544a"], "#22443c", 2) + p.svg + '<path d="' + Z.CR([[-40, 520], [60, 492], [200, 486], [440, 486], [580, 492], [690, 520], [700, 860], [-50, 860]], true) + '" fill="#3f9a86" stroke="#2a2016" stroke-width="2.6"/>' + [[40, 500, 70, 560, 50, 640], [600, 500, 560, 580, 590, 660], [110, 495, 128, 540, 118, 590], [520, 495, 505, 540, 520, 600], [20, 700, 80, 730, 90, 780], [620, 700, 570, 730, 556, 780]].map(function (q) { return Z.line([[q[0], q[1]], [q[2], q[3]], [q[4], q[5]]], "#256b5d", 8, ' opacity=".35"') + Z.line([[q[0], q[1]], [q[2], q[3]], [q[4], q[5]]], "#256b5d", 2.2); }).join("") +
      Z.field(320, 652, .95, { nodrape: 1 }) + (up > .08 ? Z.line([[344, 640], [(344 + tip[0]) / 2 + 4, (640 + tip[1]) / 2 + 10 * (1 - up)], tip], "#1f2a4a", 2) : "") + p.arms.join("") + Z.G("", beam(320, 150, 150, 320, 250, 700), .5) + Z.lampTilt(320, 92, .47); }

  // 12 → 13 ghosts slide over the white gowns together, as his eyes move; the gowns turn green and the ghosts melt
  function team(t, at, o) { o = o || {}; at = at == null ? 2 : at; var k = E(at, at + .9, t), gz = key([[.3, 0, 0], [.42, 26, -14], [1.1, 26, -14], [1.22, -22, 10], [1.8, -22, 10], [1.92, 8, -6], [3.1, 8, -6], [3.22, -16, 8], [3.9, -16, 8], [4.02, 24, 6], [4.7, 24, 6], [4.82, -10, -14], [5.5, -10, -14], [5.62, 14, 2], [6.3, 14, 2], [6.42, 0, 0]], t - (o.g0 || 0)), gk = o.gk == null ? 1 : o.gk;
    var M = function (of) { return [[150, 250, 1.75, 0, 0], [490, 240, 1.8, -.4, 1.4], [320, 330, 2.1, 0, 2.7]].map(function (m) { return man(m[0], m[1], m[2], { outfit: of, arms: CLASP, breath: br(t, m[4]), head: still(t, m[4]), face: { mask: "surgical", look: [m[3], 0], eyes: blink(t, m[4]) } }).svg; }).join(""); };
    var col = "#" + [[0x54, 0x3f], [0xcd, 0x9a], [0xbb, 0x86]].map(function (c) { return Math.round(L(c[0], c[1], k)).toString(16); }).join(""), eyec = "#" + [[0x0f, 0x35], [0x4d, 0x87], [0x45, 0x73]].map(function (c) { return ("0" + Math.round(L(c[0], c[1], k)).toString(16)).slice(-2); }).join("");
    return Z.theatre({ mist: .35 }) + (k > 0 ? M(GRN) : "") + (k < 1 ? '<g opacity="' + (1 - k).toFixed(3) + '">' + M(WHT) + '</g>' : "") + [[318, 560, .25, 0], [136, 460, .18, -6], [512, 455, .18, 7]].map(function (g) { return Z.ghost(g[0] + gz[0], g[1] + gz[1], g[2], { col: col, eye: eyec, after: 1, op: L(.85, .26, k) * gk, rot: g[3] }); }).join("") + (o.bare ? "" : k < .5 ? chip(320, 60, "على الأبيض: باينة", C2.RED) : chip(320, 60, "على الأخضر: مش باينة", C2.GREEN)); }

  // 15 the glare: his hand goes up over his eyes (clip foreheadHand, the fingers set on the brow)
  function glare(t, o) { o = o || {}; var b = o.b == null ? t : o.b, s = 2.05, u = Math.min(5.3, .35 + t * 1.15), p = MOCAP.pose("foreheadHand", u, ["relaxed", "flat"]), k = E(.55, 1.35, t), a = p.arms[1], pul = .9 + .1 * Math.sin(t * 5), PIN = [16, -50];
    var arm = { rel: [L(a.rel[0], PIN[0], k), L(a.rel[1], PIN[1], k)], elRel: [L(a.elRel[0], 58, k), L(a.elRel[1], -14, k)], rot: L(a.rot, 192, k), hand: "flat", front: k > .2 };
    return Z.G("", Z.oldRoom({ tx: 470, ty: 700, glare: 1 }), 1) + '<rect width="640" height="786" fill="#fff" opacity="' + (.16 * pul * (1 - .4 * k)).toFixed(3) + '"/>' + man(230, 380, s, { outfit: WHT, arms: [Object.assign(p.arms[0], {}), arm], lean: p.lean, head: { tilt: L(0, 5, k) }, breath: br(b), face: { eyes: L(.8 * blink(b, .2), .12, E(.1, .5, t)), brows: t > .1 ? "worried" : "neutral", mouth: k > .3 ? "pain" : "neutral", moustache: true } }).svg + (o.bare ? "" : chip(500, 60, "النور بيزغلل", C2.RED)); }

  // 16 the wall goes green behind the brush (clip paintWall: strokes up and down with a turn of the wrist)
  function paint(t, o) { o = o || {}; var p = MOCAP.pose("paintWall", MOCAP.sway("paintWall", t * 1.25), ["relaxed", "fist"]), a = p.arms[1]; p.arms[0] = { rel: [-14 + 2 * Math.sin(t), 122], bend: 1, hand: "relaxed" };
    var m = man(L(140, 262, E(0, 3.8, t)), 400, 2.05, { outfit: WHT, arms: p.arms, lean: p.lean * .6, head: { turn: .45, tilt: 3, nod: -.1 }, breath: br(t), face: { mask: "gauze", look: [.8, a.rel[1] < 0 ? -.4 : .2], eyes: blink(t, .3) } }), w = m.joints.wr[1], r = a.rot * Math.PI / 180, gx = w[0] + Math.cos(r) * 22, gy = w[1] + Math.sin(r) * 22;
    return Z.oldRoom({ green: L(.66, .85, E(0, 3.9, t)), noWin: 1, noLamp: 1, table: 0 }) + Z.brush(gx, gy, .62, 200 + a.rot, "#4f8a3a") + m.svg + (o.bare ? "" : circ("p16", 552, 664, 72, Z.leaf(552, 666, .29, 14 + 3 * Math.sin(t * 1.4)), "#f7f3e8") + chip(536, 760, "لون السبانخ", "#3f7a2f") + chip(120, 60, "سنة ١٩١٤", C2.INK)); }

  // 17 steam
  function steam(t, o) { return Z.autoclave(330, 380, .86, { steam: 1 }) + (o && o.bare ? "" : chip(320, 660, "بخار سخن تحت ضغط", C2.GREEN) + (t > .9 ? chip(320, 722, "الأخضر = معقّم؟ لأ", C2.RED) : "")); }

  // 20 the old surgeon pulls his coat straight, proud of it (clip holdLapels)
  function frock(t, o) { var p = MOCAP.pose("holdLapels", .8 - .8 * Math.cos(t * 1.9), ["fist", "fist"]), up = o && o.up != null ? o.up : E(.6, 1.3, t); p.arms.forEach(function (a, i) { var sg = i ? -1 : 1, m = a.rel[0] * sg; a.front = true; a.elRel = null; a.bend = i ? -1 : 1; a.rel = [sg * (-1 + (m - 14) * .35), a.rel[1] - 46]; a.rot = i ? 236 : -56; });   // the two fists higher, on the lapels
    return Z.hall() + PERSON.front({ x: 320, y: 230 + 166 * 2.45, s: 2.45, age: "old", outfit: { base: "frock", stains: true }, lean: p.lean, breath: br(t), head: { tilt: 2 * Math.sin(t * .8), nod: -.18 * up }, face: { moustache: true, beard: true, brows: up > .5 ? "raised" : "neutral", mouth: "neutral", eyes: blink(t, .9) * L(1, .8, up) }, arms: p.arms }).svg; }

  // 21 goodbye (clip waveHello)
  function bye(t) { var p = MOCAP.pose("waveHello", t, ["open", "relaxed"]), g = function (x, y, s, r, i, o) { return Z.ghost(x + 10 * Math.sin(t * 1.1 + i), y, s, { after: 1, rot: r + 4 * Math.sin(t * 1.5 + i), op: o }); }; p.arms[0].palm = true; p.arms[0].rel[0] -= 9 * E(.5, 1, t);
    return g(120, 520, .24, -7, 0, 1) + g(530, 300, .22, 8, 2, .85) + man(320, 230, 1.95, { arms: p.arms, lean: p.lean, head: { tilt: p.head.tilt * .4 }, breath: br(t), face: { mask: "surgical", eyes: blink(t, .1) } }).svg; }

  return { hook1: hook1, hook2: hook2, eye: eye, cones: cones, operate: operate, team: team, glare: glare, paint: paint, steam: steam, frock: frock, bye: bye, key: key, E: E, blink: blink, br: br };
})();
