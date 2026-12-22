// the scenes with people, shared by the review sheet, the shots and the cover (LF.* from draw.js, people from the person kit)
var HE = { top: "tshirt", feet: "socks", colors: { shirt: "#f2efe6", shirtD: "#cfc9b8", pants: "#4b5a6e", pantsD: "#38445a" } };
(function () {
  var now = function () { return window.__t || 0; };
  // washing his arm with the pouf: arms, trunk and head from the real clip (washArm), the pouf in the rubbing hand
  LF.wash = function (o) { o = o || {}; var t = o.t == null ? now() : o.t, T = 1.2, u = (t * .85) % (2 * T), e = u < T ? u : 2 * T - u, m = MOCAP.pose("washArm", 2.4 + e, ["fist", "relaxed"]), S = o.s || 3.1, y = o.y || 1010;
    var p = PERSON.front(Object.assign({ x: o.x || 320, y: y, s: S, outfit: HE, breath: .5, face: o.face || { eyes: .9, brows: "neutral", mouth: "smile", look: [.2, .5] } }, m)), w = p.joints.wr[0], l = p.joints.el[0], n = Math.hypot(w[0] - l[0], w[1] - l[1]) || 1;
    p.hand = [w[0] + (w[0] - l[0]) / n * 13 * S, w[1] + (w[1] - l[1]) / n * 13 * S];
    p.svg += LF.pouf(p.hand[0], p.hand[1], .21 * S, { rope: false, rot: 8 * Math.sin(t * 4) }) + LF.foam(p.hand[0], p.hand[1] + 14 * S, 11, 20 * S, 4); return p; };
  LF.shock = function (o) { o = o || {}; return PERSON.front(Object.assign({ x: 320, y: 1000, s: 3.1, outfit: HE, breath: .6, face: { eyes: 1.25, brows: "worried", mouth: "o", look: [0, .4] } }, o)); };
})();
