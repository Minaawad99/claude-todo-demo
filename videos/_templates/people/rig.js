/* «إيه الحكاية؟» — the vector puppet rig (side view). Asked for by the user after the shoes episode («زي فيكتور… وحركة
   المفاصل سليمة»): every body part is its own clean vector shape, a tapered capsule whose round ends have exactly the
   radius of the joint, so a part turning round its joint never shows a seam, a kink or a gap (the way Rive / Character
   Animator puppets are built). The parts hang on a skeleton and move by forward kinematics: hip → knee → ankle → toe,
   shoulder → elbow → wrist. Angles are in degrees, 0 = hanging straight down, + = swung forward (toward where he faces).
   A knee only folds backward, an elbow only forward; the rig clamps them.

   RIG.side(o) → {svg, joints}
     o.x, o.y   world point of the hip joint · o.s scale (s = 1: an adult 400 units tall) · o.dir 1 faces right, -1 left
     o.kind     "man" | "woman" | "toddler" (toddler: big head, short limbs, round belly)
     o.pose     { lean: trunk angle from vertical (+ forward), neck: head tilt (+ chin down),
                  hip: [near, far] thigh angles, knee: [near, far] knee folds (≥ 0), ankle: [near, far] foot angles (0 = flat),
                  sh: [near, far] upper-arm angles, el: [near, far] elbow folds (≥ 0), hand: [near, far] "open" | "fist" | "flat" }
     o.face     { eyes: 0..1 (0 shut), mouth: "smile" | "neutral" | "o" | "open" | "frown", brows: "neutral" | "raised" | "worried" }
     o.clothes  { shirt, shirtD, pants, pantsD, shoes, sleeve: "short" | "long", feet: "shoes" | "bare" | "socks" }
     o.breath   0..1 (the chest rises a little)
   RIG.walk(ph, amp)   pose for a walk cycle at phase ph (radians); RIG.crawl(ph) a toddler's crawl;
   RIG.hipOnFloor(o, floorY)  the hip y that puts the lowest point of the feet (or knees / hands, for a crawl) on the floor.
   Draws its own shading (a soft light on the upper-left edge of every part and a shade on the lower-right). */
(function () {
var INK = "#2a2016";
function f(n) { return (+n).toFixed(1); }
function V(a) { a = a * Math.PI / 180; return [Math.sin(a), Math.cos(a)]; }
function add(p, a, L) { var v = V(a); return [p[0] + v[0] * L, p[1] + v[1] * L]; }
function lerp(a, b, k) { return a + (b - a) * k; }
function mixC(a, b, k) { var p = function (c, i) { return parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); }, r = []; for (var i = 0; i < 3; i++) r.push(Math.round(lerp(p(a, i), p(b, i), k))); return "#" + r.map(function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }
var GID = 0;
// a tapered capsule from p1 (radius r1) to p2 (radius r2): the two round ends and their outer tangents
function capsulePts(p1, r1, p2, r2) {
  var dx = p2[0] - p1[0], dy = p2[1] - p1[1], d = Math.max(.01, Math.hypot(dx, dy)), ph = Math.atan2(dy, dx), al = Math.acos(Math.max(-1, Math.min(1, (r1 - r2) / d))), pts = [], i, a;
  for (i = 0; i <= 12; i++) { a = ph + al + (2 * Math.PI - 2 * al) * i / 12; pts.push([p1[0] + r1 * Math.cos(a), p1[1] + r1 * Math.sin(a)]); }
  for (i = 0; i <= 12; i++) { a = ph - al + 2 * al * i / 12; pts.push([p2[0] + r2 * Math.cos(a), p2[1] + r2 * Math.sin(a)]); }
  return pts;
}
function dPts(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; }
// a smooth closed path through points (Catmull-Rom)
function dSmooth(pts) {
  var n = pts.length, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
  for (var i = 0; i < n; i++) { var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); }
  return d + " Z";
}
// a filled part with its shading: the flat colour, a lit band on the upper-left and a shade on the lower-right (from the
// part's own gradient, so it turns with the part), and the ink outline
function part(d, col, sw, shade) {
  var id = "rg" + (++GID), sh = shade == null ? 1 : shade;
  return '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="' + f(.28 * sh) + '"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="' + f(.24 * sh) + '"/></linearGradient>' +
    '<path d="' + d + '" fill="' + col + '"/><path d="' + d + '" fill="url(#' + id + ')"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw || 2.2) + '" stroke-linejoin="round"/>';
}
// limb(segs, col, colD, sw): several capsules drawn as ONE shape: the outlines of all of them first, then all the fills on
// top, so only the outer silhouette keeps its ink line and the joints inside vanish; then a shade band along the lower-right
// side of each bone and a light one along the upper-left, clipped to the limb (it reads round, not flat)
function limb(segs, col, colD, sw) {
  sw = sw || 2.2; var ds = segs.map(function (q) { return dPts(capsulePts(q[0], q[1], q[2], q[3])); }), id = "rl" + (++GID), g = "";
  ds.forEach(function (d) { g += '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + f(sw * 2) + '" stroke-linejoin="round"/>'; });
  ds.forEach(function (d) { g += '<path d="' + d + '" fill="' + col + '"/>'; });
  var bands = "";
  segs.forEach(function (q) { var dx = q[2][0] - q[0][0], dy = q[2][1] - q[0][1], L = Math.max(.01, Math.hypot(dx, dy)), n = [-dy / L, dx / L]; if (n[0] + n[1] < 0) n = [-n[0], -n[1]];
    var r = (q[1] + q[3]) / 2;
    bands += '<path d="M' + f(q[0][0] + n[0] * r * .62) + ' ' + f(q[0][1] + n[1] * r * .62) + ' L' + f(q[2][0] + n[0] * r * .62) + ' ' + f(q[2][1] + n[1] * r * .62) + '" stroke="' + (colD || "#000") + '" stroke-width="' + f(r * .75) + '" stroke-linecap="round" opacity=".5"/>' +
             '<path d="M' + f(q[0][0] - n[0] * r * .5) + ' ' + f(q[0][1] - n[1] * r * .5) + ' L' + f(q[2][0] - n[0] * r * .5) + ' ' + f(q[2][1] - n[1] * r * .5) + '" stroke="#fff" stroke-width="' + f(r * .45) + '" stroke-linecap="round" opacity=".22"/>'; });
  g += '<clipPath id="' + id + '">' + ds.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + '</clipPath><g clip-path="url(#' + id + ')">' + bands + '</g>';
  return g;
}
function seg(p1, r1, p2, r2, col, sw) { return part(dPts(capsulePts(p1, r1, p2, r2)), col, sw); }
function line(a, b, col, w) { return '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' L' + f(b[0]) + ' ' + f(b[1]) + '" stroke="' + col + '" stroke-width="' + (w || 1.4) + '" stroke-linecap="round" fill="none"/>'; }

var SKIN = { skin: "#e3ad8c", skinD: "#c98d6c", hair: "#2f2620", lip: "#b56b5c" };
var CLOTHES = {
  man: { shirt: "#7d9bb5", shirtD: "#5f7d97", pants: "#4b4a52", pantsD: "#3a3940", shoes: "#5b636c", sole: "#ece6d8", sleeve: "short", feet: "shoes" },
  toddler: { shirt: "#e8c66a", shirtD: "#c9a64a", pants: "#8fb0c8", pantsD: "#7396ad", shoes: "#f1ece2", sole: "#f1ece2", sleeve: "short", feet: "socks", hair: "#6a4a33" }
};
// body measures, in units of a 400-unit adult (Drillis & Contini); the toddler is about 85 cm, drawn at the same scale
var BODY = {
  man: { thigh: 98, shin: 96, foot: 62, upper: 74, fore: 62, hand: 40, trunk: 122, neck: 20, head: 56,
         r: { hip: 24, knee: 16, ankle: 10.5, sh: 15, el: 11.5, wr: 8.5 }, chest: 34, back: 30, belly: 0 },
  toddler: { thigh: 46, shin: 40, foot: 30, upper: 38, fore: 32, hand: 20, trunk: 76, neck: 8, head: 58,
         r: { hip: 17, knee: 12.5, ankle: 8.5, sh: 11, el: 9.5, wr: 7 }, chest: 24, back: 22, belly: 8 }
};

function side(o) {
  o = o || {}; var kind = o.kind === "toddler" ? "toddler" : "man", B = BODY[kind], P = o.pose || {}, c = {}, k;
  for (k in SKIN) c[k] = SKIN[k]; for (k in CLOTHES[kind]) c[k] = CLOTHES[kind][k]; if (o.clothes) for (k in o.clothes) c[k] = o.clothes[k];
  var fc = o.face || {}, br = (o.breath || 0), lean = P.lean || 0, J = {};
  var hip = [0, 0], sh = add(hip, 180 - lean, B.trunk), neckTop = add(sh, 180 - lean - (P.neck || 0) * .3, B.neck + 6);
  J.hip = hip; J.shoulder = sh;
  // ── legs: thigh, shin, foot (near = 0, far = 1) ──
  var legs = [0, 1].map(function (i) {
    var ha = (P.hip || [0, 0])[i] || 0, kf = Math.max(0, (P.knee || [0, 0])[i] || 0), aa = (P.ankle || [0, 0])[i] || 0;
    var kn = add(hip, ha, B.thigh), an = add(kn, ha - kf, B.shin), fa = ha - kf + 90 - aa;   // the foot points forward, at a right angle to the shin when aa = 0
    var heel = add(an, fa + 180, B.foot * .22), toe = add(an, fa, B.foot * .78);
    return { kn: kn, an: an, fa: fa, heel: heel, toe: toe, far: i === 1 };
  });
  // ── arms ──
  var arms = [0, 1].map(function (i) {
    var sa = (P.sh || [0, 0])[i] || 0, ef = Math.max(0, (P.el || [0, 0])[i] || 0), elb = add(sh, sa, B.upper), wr = add(elb, sa + ef, B.fore), hd = (P.hand || [])[i] || "open";
    return { sa: sa, ef: ef, el: elb, wr: wr, ha: sa + ef + ((P.wrist || [0, 0])[i] || 0), hand: hd, far: i === 1 };
  });
  J.knee = legs[0].kn; J.ankle = legs[0].an; J.toe = legs[0].toe; J.heel = legs[0].heel; J.knee1 = legs[1].kn; J.toe1 = legs[1].toe; J.heel1 = legs[1].heel;
  J.elbow = arms[0].el; J.wrist = arms[0].wr; J.wrist1 = arms[1].wr;

  function legSvg(L) {
    var pc = L.far ? c.pantsD : c.pants, g = "", r = B.r;
    var footCol = c.feet === "bare" ? (L.far ? c.skinD : c.skin) : (L.far ? mixC(c.shoes, "#000000", .2) : c.shoes);
    // the foot / shoe: heel behind the ankle, sole along the foot direction, toe rounded
    var u = V(L.fa), n = [u[1], -u[0]];   // n: from the sole up toward the ankle (the foot's "up")
    function F(a, b) { return [L.an[0] + u[0] * a + n[0] * b, L.an[1] + u[1] * a + n[1] * b]; }
    var fl = B.foot, fpts = c.feet === "shoes" && kind === "man"
      ? [F(-fl * .26, r.ankle * .9), F(-fl * .3, -r.ankle * .7), F(-fl * .24, -r.ankle * 1.25), F(fl * .5, -r.ankle * 1.25), F(fl * .78, -r.ankle * 1.05), F(fl * .82, -r.ankle * .4), F(fl * .6, r.ankle * .25), F(fl * .25, r.ankle * .8), F(0, r.ankle * 1.25)]
      : [F(-fl * .2, r.ankle * .7), F(-fl * .24, -r.ankle * .4), F(-fl * .14, -r.ankle * .95), F(fl * .5, -r.ankle * .95), F(fl * .8, -r.ankle * .6), F(fl * .82, 0), F(fl * .55, r.ankle * .45), F(fl * .1, r.ankle * .85)];
    g += part(dSmooth(fpts), footCol, 2);
    if (c.feet === "shoes" && kind === "man") g += '<path d="M' + [F(-fl * .3, -r.ankle * .95), F(fl * .8, -r.ankle * .78)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + '" stroke="' + c.sole + '" stroke-width="' + f(r.ankle * .45) + '" stroke-linecap="round"/>' + line(F(fl * .05, r.ankle * .6), F(fl * .4, -r.ankle * .1), "#ffffff", 1.1);
    // shin and thigh: one trouser leg in two capsules (the knee hides inside both round ends)
    g += limb([[hip, r.hip, L.kn, r.knee], [L.kn, r.knee, L.an, r.ankle + 1]], pc, c.pantsD === pc ? mixC(pc, "#000000", .3) : c.pantsD, 2.2);
    g += line(add(L.kn, 0, 0), add(L.kn, (P.hip || [0, 0])[L.far ? 1 : 0] + 160, r.knee * .9), L.far ? c.pants : c.pantsD, 1.2);   // a crease in the fold
    return g;
  }
  function armSvg(A) {
    var sc = A.far ? c.shirtD : c.shirt, sk = A.far ? c.skinD : c.skin, r = B.r, g = "";
    // the hand
    var hl = B.hand, u = V(A.ha), n = [u[1], -u[0]];
    function H(a, b) { return [A.wr[0] + u[0] * a + n[0] * b, A.wr[1] + u[1] * a + n[1] * b]; }
    var hp = A.hand === "fist" ? [H(-2, -r.wr), H(hl * .3, -r.wr * 1.3), H(hl * .62, -r.wr * 1.05), H(hl * .66, r.wr * .2), H(hl * .5, r.wr * 1.05), H(hl * .15, r.wr * 1.1), H(0, r.wr * .9)]
      : A.hand === "flat" ? [H(-2, -r.wr), H(hl * .5, -r.wr * 1.05), H(hl * .95, -r.wr * .6), H(hl * 1.02, 0), H(hl * .85, r.wr * .55), H(hl * .45, r.wr * .9), H(0, r.wr * .9)]
      : [H(-2, -r.wr), H(hl * .45, -r.wr * 1.15), H(hl * .9, -r.wr * .55), H(hl * .98, r.wr * .1), H(hl * .7, r.wr * .65), H(hl * .4, r.wr * 1.2), H(hl * .1, r.wr * 1.0), H(0, r.wr * .9)];
    g += part(dSmooth(hp), sk, 1.8);
    if (A.hand !== "fist") g += line(H(hl * .5, -r.wr * .2), H(hl * .85, -r.wr * .25), c.skinD, 1) + line(H(hl * .45, r.wr * .25), H(hl * .8, r.wr * .15), c.skinD, 1);
    else g += line(H(hl * .3, -r.wr * .6), H(hl * .45, r.wr * .5), c.skinD, 1);
    g += part(dSmooth([H(hl * .12, r.wr * .7), H(hl * .42, r.wr * 1.45), H(hl * .55, r.wr * 1.25), H(hl * .3, r.wr * .5)]), sk, 1.4);   // the thumb
    // forearm and upper arm (short sleeve: bare from just above the elbow)
    if (c.sleeve === "long") g += limb([[sh, r.sh + 2, A.el, r.el + 2], [A.el, r.el + 2, A.wr, r.wr + 2]], sc, c.shirtD, 2.1);
    else { g += limb([[sh, r.sh, A.el, r.el], [A.el, r.el, A.wr, r.wr]], sk, c.skinD, 2.1);
      var sl = [sh[0] + (A.el[0] - sh[0]) * .55, sh[1] + (A.el[1] - sh[1]) * .55]; g += limb([[sh, r.sh + 3, sl, r.el + 3.5]], sc, c.shirtD, 2.1); }
    return g;
  }
  // ── trunk in the trunk's own frame: u up the spine, v forward ──
  function TF(u, v) { var a = lean * Math.PI / 180, up = [Math.sin(a), -Math.cos(a)], fx = [Math.cos(a), Math.sin(a)]; return [hip[0] + up[0] * u + fx[0] * v, hip[1] + up[1] * u + fx[1] * v]; }
  var T = B.trunk, ch = B.chest + br * 1.6, bk = B.back, be = B.belly;
  var torso = [TF(-B.r.hip * .6, -bk * .95), TF(-B.r.hip * .9, 0), TF(-B.r.hip * .6, bk * .95 + be * .5), TF(T * .22, ch * .95 + be), TF(T * .5, ch + be * .6), TF(T * .8, ch * 1.02), TF(T * .98, ch * .62), TF(T * 1.06, 0), TF(T * .98, -bk * .7), TF(T * .7, -bk * 1.02), TF(T * .35, -bk * .9), TF(T * .1, -bk * 1.0)];
  var trunk = part(dSmooth(torso), c.shirt, 2.4) + '<path d="M' + [TF(T * .18, ch * .5), TF(T * .5, ch * .62)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + '" stroke="' + c.shirtD + '" stroke-width="1.3" fill="none"/>';
  // the trousers' seat and waist over the hip
  trunk += part(dSmooth([TF(B.r.hip * .55, -bk * .97), TF(-B.r.hip * .25, -bk * .99), TF(-B.r.hip * .8, -bk * .55), TF(-B.r.hip * .95, 0), TF(-B.r.hip * .7, bk * .8 + be * .4), TF(-B.r.hip * .1, bk * .96 + be * .5), TF(B.r.hip * .55, bk * .97 + be * .7)]), c.pants, 2.2) +
           '<path d="M' + [TF(B.r.hip * .52, -bk * .98), TF(B.r.hip * .52, bk * .98 + be * .7)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + '" stroke="' + c.pantsD + '" stroke-width="2" fill="none"/>';
  // ── neck and head (profile, facing +x) ──
  var hs = B.head / 56, tilt = (P.neck || 0) + lean * .6, hc = add(neckTop, 180 - lean - (P.neck || 0) * .4, B.head * .42);
  var neck = seg(TF(T * .92, 0), B.r.sh * .7, neckTop, B.r.sh * .62, c.skin, 2.1);
  var h = "", eo = fc.eyes == null ? 1 : fc.eyes, mo = fc.mouth || "neutral", bv = { neutral: 0, raised: -2.4, worried: -1.2 }[fc.brows || "neutral"] || 0;
  var child = kind === "toddler";
  var face = child
    ? [[-22, -6], [-20, -20], [-9, -28], [5, -28], [16, -21], [21, -10], [22, -3], [24.5, 3], [22.5, 7], [22, 11], [21, 15.5], [18, 20], [11, 23], [2, 23], [-8, 20], [-16, 14], [-21, 6]]
    : [[-21, -4], [-19, -19], [-8, -27], [6, -26], [15, -19], [19.5, -9], [20, -4], [22, 0], [26.5, 7], [22.6, 9.5], [22.6, 12.4], [21.8, 14.4], [22.4, 16.4], [20.5, 22], [14, 25.5], [5, 25], [-2, 19], [-10, 14], [-17, 11], [-21, 5]];
  h += part(dSmooth(face), c.skin, 2.2, .8);
  h += '<path d="M' + (child ? "-6 16 Q4 22 12 20" : "-4 14 Q6 21 14 22") + '" stroke="' + c.skinD + '" stroke-width="1.2" fill="none" opacity=".7"/>';   // the jaw line
  h += '<ellipse cx="-4" cy="2" rx="' + (child ? 5.5 : 5) + '" ry="' + (child ? 6.5 : 7) + '" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="1.6"/><path d="M-5 -1 Q-1 1 -4 5" stroke="' + c.skinD + '" stroke-width="1.1" fill="none"/>';   // the ear
  // hair: a cap over the skull, sideburn in front of the ear
  var hairD = child ? dSmooth([[-21, 2], [-22, -12], [-15, -25], [-2, -31], [10, -29], [18, -21], [13, -19], [6, -22], [-2, -20], [-8, -16], [-12, -8], [-15, 0]])
                    : dSmooth([[-21, 4], [-22, -10], [-16, -24], [-3, -30], [10, -28], [18, -20], [14, -15], [7, -18], [-2, -17], [-8, -12], [-9, -2], [-13, 4]]);
  h += part(hairD, c.hair, 1.8, .6);
  // brow, eye, nose line, mouth
  h += '<path d="M8 ' + f(-9 + bv) + ' Q12.5 ' + f(-11 + bv) + ' 17 ' + f(-8.5 + bv * .4) + '" stroke="' + c.hair + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  if (eo < .15) h += '<path d="M10 -2 Q13.5 .5 17 -1.2" stroke="' + INK + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
  else { var eh = 2.7 * eo; h += '<path d="M10 -1.6 Q14 ' + f(-1.6 - eh) + ' 17.5 -2.4 Q16.5 ' + f(-1.4 + eh * .5) + ' 12.5 ' + f(-1 + eh * .45) + ' Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.2"/><circle cx="15.6" cy="-2" r="' + f(Math.min(1.9, eh * .7)) + '" fill="#3a2a20"/>'; }
  if (!child) h += '<path d="M20.5 -1 C22 3 25 6 26.6 7.4" stroke="' + INK + '" stroke-width="1.2" fill="none" opacity=".0"/>';
  else h += '<ellipse cx="9" cy="8.5" rx="6" ry="4.2" fill="#e88f7c" opacity=".35"/>';
  var M = { neutral: '<path d="M17 15 L21.6 14.6" stroke="' + INK + '" stroke-width="1.5" stroke-linecap="round"/>', smile: '<path d="M16 13.4 Q18.8 16.4 22 14.2" stroke="' + INK + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
    o: '<ellipse cx="20.6" cy="15" rx="1.8" ry="2.4" fill="#5a2a22" stroke="' + INK + '" stroke-width="1.2"/>', open: '<path d="M17.5 13.4 Q22 13 22 14.6 Q21.6 17.8 18 17 Z" fill="#5a2a22" stroke="' + INK + '" stroke-width="1.3"/>',
    frown: '<path d="M16.6 15.8 Q19 13.8 21.8 14.8" stroke="' + INK + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>' };
  h += M[mo] || M.neutral;
  var head = '<g transform="translate(' + f(hc[0]) + ' ' + f(hc[1]) + ') rotate(' + f(tilt) + ') scale(' + f(hs) + ')">' + h + '</g>';
  J.head = hc; J.mouth = [hc[0] + 20 * hs, hc[1] + 15 * hs];

  // ── order: far arm, far leg, trunk, near leg, neck, head, near arm ──
  var body = armSvg(arms[1]) + legSvg(legs[1]) + trunk + legSvg(legs[0]) + neck + head + armSvg(arms[0]);
  var s = o.s || 1, dir = o.dir || 1, X = o.x || 0, Y = o.y || 0;
  function W(p) { return [X + p[0] * s * dir, Y + p[1] * s]; }
  var JW = {}; for (k in J) JW[k] = W(J[k]);
  return { svg: '<g transform="translate(' + f(X) + ' ' + f(Y) + ') scale(' + f(s * dir) + ' ' + f(s) + ')">' + body + '</g>', joints: JW, local: J };
}

// the walk: thighs swing ±24°, the knee folds up to 62° just after toe-off and is straight in stance, the foot rolls
// heel → toe; the arms swing against the legs with a soft elbow. ph in radians; amp 0..1
function walk(ph, amp) {
  amp = amp == null ? 1 : amp;
  function leg(p) { var sw = Math.sin(p), kf = Math.max(0, Math.sin(p + 2.2)); return { hip: 24 * sw * amp, knee: (4 + 58 * kf * kf) * amp, ankle: (sw > .2 ? -14 * (sw - .2) : sw < -.5 ? 22 * (-sw - .5) : 0) * amp }; }
  var a = leg(ph), b = leg(ph + Math.PI);
  return { lean: 3 * amp, hip: [a.hip, b.hip], knee: [a.knee, b.knee], ankle: [a.ankle, b.ankle],
           sh: [-20 * Math.sin(ph) * amp, 20 * Math.sin(ph) * amp], el: [12 + 14 * Math.max(0, -Math.sin(ph)) * amp, 12 + 14 * Math.max(0, Math.sin(ph)) * amp], hand: ["open", "open"] };
}
// a toddler's crawl: trunk level, hands under the shoulders, knees under the hips, the diagonal pairs move together
function crawl(ph, amp) {
  amp = amp == null ? 1 : amp; var s0 = Math.sin(ph), s1 = Math.sin(ph + Math.PI);
  return { lean: 84, neck: -18, hip: [4 + 12 * s0 * amp, 4 + 12 * s1 * amp], knee: [94, 94], ankle: [88, 88],
           sh: [6 + 14 * s1 * amp, 6 + 14 * s0 * amp], el: [6 + 6 * Math.max(0, s1) * amp, 6 + 6 * Math.max(0, s0) * amp], wrist: [78, 78], hand: ["flat", "flat"] };
}
// the hip height that sets the lowest foot (or the knees and hands too, with all: true) on the floor
function hipOnFloor(o, floorY, all) {
  var r = side(Object.assign({}, o, { x: 0, y: 0, s: 1, dir: 1 })), L = r.local, B = BODY[o.kind === "toddler" ? "toddler" : "man"], lo = -1e9;
  [L.toe, L.heel, L.toe1, L.heel1].forEach(function (p) { lo = Math.max(lo, p[1] + B.r.ankle * 1.2); });
  if (all) { lo = Math.max(lo, L.knee[1] + B.r.knee, L.knee1[1] + B.r.knee, L.wrist[1] + B.r.wr * 1.2, L.wrist1[1] + B.r.wr * 1.2); }
  return floorY - lo * (o.s || 1);
}
window.RIG = { side: side, walk: walk, crawl: crawl, hipOnFloor: hipOnFloor, BODY: BODY, CLOTHES: CLOTHES, setInk: function (c) { INK = c; } };
})();
