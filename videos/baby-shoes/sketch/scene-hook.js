// the hook scene, for the reel cover (copy of hookScene in shots.js)
var Z = BS;
var DAD = { base: "casual", colors: { shirt: "#4f6f8c", shirtD: "#35506a", pants: "#7a6a52", pantsD: "#574a37" } }, KID = "baby";
function thin(svg, k) { return svg.replace(/stroke-width="([\d.]+)"/g, function (_, w) { return 'stroke-width="' + (w * k).toFixed(2) + '"'; }); }
// the father putting a shoe on the baby (his pose is measured from a real father doing it)
function hookScene(t) {
  var m = MOCAP.pose("putShoe", .4 + t % 2.6, ["relaxed", "relaxed"]), kick = 5 * Math.sin(t * 3);
  var kid = PERSON.side({ x: 474, y: 556, s: 1.72, dir: -1, age: "baby", outfit: KID, legs: [{ hip: 88, knee: 42 + kick, noFoot: 1 }, { hip: 74, knee: 66 - kick }], arms: [{ sh: 12, el: 26 }, { sh: 64 + kick, el: 26 }], face: { mouth: "o", brows: "raised" } });
  var fo = kid.joints.foot0, fx = 0, fy = 0; fo.forEach(function (p) { fx += p[0] / fo.length; fy += p[1] / fo.length; });
  var D = { x: 0, y: 612, s: 1.72, lean: m.lean, arms: m.arms, legs: [{ hip: 96, knee: 100 }, { hip: 24, knee: 112 }], outfit: DAD, face: { mouth: "smile", look: [.4, .4] }, head: { tilt: 8 } };
  D.x = fx - 30 - PERSON.side(D).joints.wrist[0]; var dad = PERSON.side(D);
  return Z.room() + Z.rug(300, 726, 300, 50) + Z.sofa(400, 566, 260, 170) + Z.teddy(596, 516, .78) + Z.blocks(500, 724, .75) + thin(kid.svg, .75) + thin(dad.svg, .8) + Z.shoeSide(fx + 1, fy + 24, .3, { dir: -1, rot: 25, noShadow: 1 });
}
