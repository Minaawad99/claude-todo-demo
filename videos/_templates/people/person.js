/* «إيه الحكاية؟» — the detailed person (front / three-quarter view), after the look the channel picked from its Gemini
   cover (videos/person-demo; rules in videos/_templates/people/README.md): a face with eyes, brows, nose, mouth and expressions; hands with five fingers in poses;
   a sweater with ribbed collar, cuffs and hem; folds and soft shading. Joints keep the real body proportions used in every
   sketch episode (Drillis & Contini, H = 400 units at s = 1):
     hip joint 0.52H · shoulder 0.818H · chin 0.87H · top of head 1.0H
     thigh 0.245H · shank 0.246H · upper arm 0.186H · forearm 0.146H · hand 0.108H (palm 0.06H + middle finger 0.048H)
     shoulder joints 0.22H apart · hip joints 0.10H apart · head 0.13H tall, 0.093H wide · neck 0.065H wide
   Self-contained (own helpers inside); loads in any skill's page. API: window.PERSON = {front, side, walkPose, sideHipY, mix,
   sofaFront, hand, head, colors, setInk}; the same names are also plain globals (person, personSide…) where free.
   Everything is redrawn from the pose, so a pose can be tweened (PERSON.mix) and the render stays deterministic.

   person(o) — o.x, o.y: the point between the hip joints; o.s: scale.
     o.lean (deg, + leans to the viewer's right) · o.slump (0..1: shoulders drop, head sinks) · o.breath (0..1)
     o.legs: "stand" | "sit" | {k: [[dx,dy],[dx,dy]], a: [[dx,dy],[dx,dy]]} knee and ankle offsets from each hip joint (units); a knee above the hip,
             or legs.over: 0 | 1 (that leg laid across the other), is drawn in front of the trunk; legs.foot: [deg, deg] turns a foot on its ankle;
             legs.art: [svg, svg] draws the episode's own foot there (ankle at 0,0, kit units)
     o.arms: [viewer-left arm, viewer-right arm], each {to: [x, y] wrist target in world coords | rel: [dx, dy] from the
             shoulder in units, bend: ±1 (elbow side), hand: "open" | "relaxed" | "flat" | "fist" | "point" | "thumb",
             rot: hand angle in deg (default: along the forearm), palm: true to show the palm}
     o.head: {tilt (deg), turn (-1..1, three-quarter turn), nod (0..1, chin to chest)}
     o.face: {eyes (0 closed .. 1 open, 1.25 wide), look [dx, dy] (-1..1), brows: "neutral" | "raised" | "worried" | "angry",
             mouth: "neutral" | "smile" | "grin" | "laugh" | "talk" (jaw: 0 shut .. 1 open) | "open" | "o" | "frown" | "yawn" | "scream" | "pain" (clenched teeth; use with eyes: 0, brows: "worried"), tired: bool,
             moustache, beard: true, glasses: true or a frame colour}
     o.age: "old" (grey receding hair, lines round the eyes and mouth) | "child" (about six: a bigger head, shorter legs, big eyes, a small
             nose; draw it at about 0.62 of the grown-up's s) — front view; the body stays the kit's own
     o.colors: {shirt, shirtD, pants, pantsD, hair, skin, skinD, socks}
   returns {svg, joints}: joints has the shoulder, elbow, wrist, hip, knee, ankle points and the head centre. */
(function () {
// own small helpers, so the kit works in any skill (sketch, animation, story-2d, law…) without the sketch helpers loaded
var INK = (window.PERSON_INK || "#2a2016"), CLIPN = 0;
// the cartoon styles' line colours: flat vector and soft draw the body's lines faint; the face keeps a dark line (FACE_INK)
var FACE_INK = "#38221a", STYLE_INK = { flat: "rgba(74,44,30,.26)", soft: "rgba(78,46,32,.24)" };
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function R(x, y, w, h, fill, sw, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : "") + ' fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
// outfits: the body never changes, the clothes follow the topic. o.outfit = a preset name or {base, top, over, tie, epaulettes, hat, feet, colors}
//   egypt preset: over: "kilt" (shendyt) · collar: "wesekh" (beaded broad collar), front view
//   top: "sweater" (ribbed) | "tshirt" (short sleeves) | "shirt" (collar, buttons, cuffs) · vneck, pocket (scrubs) · over: "labcoat" | "jacket" (two buttons, no flower) | "vest" (hi-vis) | "apron" | "xray" (lead X-ray apron) | "robe" (terry bathrobe, with top: "robe")
//   over: "suit" (a groom's or office jacket, with bow: true) · gown, lace, veil (a bride) · steth: true (a stethoscope, front) · face.nose {w, l}
//   over: "galabeya" (scarf: true winds a scarf round the neck; hat: "turban") | "mozzetta" (the pope's short cape; hat: "camauro", face.beard: "full")
//   hat: "hardhat" | "cap" | "pilot" | "beanie" | "bowler" | "bobby" (a London policeman) | "crown" | "helmet" (bicycle) · feet: "socks" | "shoes" | "boots" · tie, epaulettes: true · hair: "long" · fem: true (lashes, lips)
var OUTFITS = {
  home:   { top: "sweater", feet: "socks" },
  casual: { top: "tshirt", feet: "shoes", colors: { shirt: "#c9a77c", shirtD: "#a5845c", pants: "#4b5a6e", pantsD: "#38445a" } },
  office: { top: "shirt", tie: true, feet: "shoes", colors: { shirt: "#e8eef3", shirtD: "#bccbd6", pants: "#3b3f4a", pantsD: "#2a2d36", tie: "#7a2e2e" } },
  doctor: { top: "shirt", tie: true, over: "labcoat", feet: "shoes", colors: { shirt: "#cfe0ee", shirtD: "#a6bfd3", tie: "#4a6f8a", pants: "#3d4656", pantsD: "#2b3240" } },
  worker: { top: "tshirt", over: "vest", hat: "hardhat", feet: "boots", colors: { shirt: "#7f97a6", shirtD: "#61798a", pants: "#4b5a6e", pantsD: "#38445a" } },
  pilot:  { top: "shirt", tie: true, epaulettes: true, hat: "pilot", feet: "shoes", colors: { shirt: "#f4f2ec", shirtD: "#d6d2c6", pants: "#262a36", pantsD: "#191c25", tie: "#262a36" } },
  egypt: { top: "tshirt", over: "kilt", collar: "wesekh", feet: "socks", colors: { shirt: "#f1ece0", shirtD: "#cdc3ad", pants: "#c98d66", pantsD: "#a06a48", socks: "#8a6440", hair: "#15100c", hairL: "#2c2219", skin: "#c98d66", skinD: "#9f6646", skinL: "#dcaa86" } },   // an ancient Egyptian physician: a short-sleeved linen tunic, the pleated shendyt kilt over it, a beaded broad collar, bare legs, sandals (front view)
  scrubs: { top: "tshirt", vneck: true, pocket: true, feet: "shoes", colors: { shirt: "#6f9bb3", shirtD: "#527d96", pants: "#6f9bb3", pantsD: "#527d96" } },   // a dentist's or nurse's scrubs: V neck, short sleeves, a chest pocket
  // London, 1952: the man in an overcoat and bowler; the policeman in a dark coat and helmet (the coat is the lab coat in wool colours)
  londoner: { top: "shirt", tie: true, over: "labcoat", hat: "bowler", feet: "shoes", colors: { coat: "#4a463f", coatD: "#2f2c27", shirt: "#e8e4d8", shirtD: "#c3bda8", tie: "#5a2e2e", pants: "#35332f", pantsD: "#22201d", hat: "#2b2926", hatD: "#171614" } },
  bobby:  { top: "shirt", tie: true, over: "labcoat", closed: true, hat: "bobby", feet: "boots", colors: { coat: "#262d3c", coatD: "#171c28", shirt: "#dfe3e6", shirtD: "#b9c0c6", tie: "#1c2230", pants: "#222836", pantsD: "#151a25", hat: "#222a3a", hatD: "#141925" } },
  // a wedding guest or a groom: a two-button jacket over a white shirt, tie or bow (bow: true), a pocket square (over: "jacket")
  suit:   { top: "shirt", tie: true, over: "jacket", feet: "shoes", colors: { shirt: "#f7f5ef", shirtD: "#cfccc2", coat: "#3f5273", coatD: "#2b3a56", tie: "#8c2f35", pants: "#3f5273", pantsD: "#2b3a56", shoes: "#2a211b" } },
  chef:   { top: "shirt", over: "apron", hat: "cap", feet: "shoes", colors: { shirt: "#f4f2ec", shirtD: "#d6d2c6", pants: "#3b3f4a", pantsD: "#2a2d36", hat: "#f4f2ec", hatD: "#d6d2c6" } },
  // a woman: the same joints; long hair over the shoulders, lashes, tinted lips, softer shoulders, a waist, the bust and wider hips and seat (front and side) (hair: "long", fem: true work with any outfit)
  woman:  { top: "sweater", feet: "shoes", hair: "long", fem: true, colors: { shirt: "#d79b8e", shirtD: "#b57a6e", pants: "#4b5a6e", pantsD: "#38445a", hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" } },
  // a woman in a hijab (hair: "hijab" works with any outfit: the scarf frames the face, covers the ears, neck and shoulders; colours hijab, hijabD, hijabL)
  doctorHijab: { top: "shirt", over: "labcoat", feet: "shoes", hair: "hijab", fem: true, colors: { shirt: "#e9eef2", shirtD: "#c3cdd6", pants: "#3d4656", pantsD: "#2b3240", lip: "#b8545c", hijab: "#7c93ab", hijabD: "#5c738c", hijabL: "#a9bccf" } },
  womanHijab: { top: "sweater", feet: "shoes", hair: "hijab", fem: true, colors: { shirt: "#c98f86", shirtD: "#a87068", pants: "#4b5a6e", pantsD: "#38445a", lip: "#b8545c", hijab: "#d8c3a5", hijabD: "#b39d7f", hijabL: "#efe2cc" } },
  // a wedding (added for «غشاء البكارة»): the groom in a black suit with a bow tie and a flower, the bride in a lace gown with long sleeves, a white scarf, a crown and a veil
  groom: { top: "shirt", bow: true, over: "suit", feet: "shoes", colors: { shirt: "#fbfaf5", shirtD: "#d9d6cc", pants: "#23262e", pantsD: "#14161c", coat: "#2b2f39", coatD: "#171a21", tie: "#1b1d23", shoes: "#17181c" } },
  bride: { top: "sweater", gown: true, lace: true, hat: "crown", veil: true, feet: "shoes", hair: "hijab", fem: true, colors: { shirt: "#f7f3ea", shirtD: "#d6cdbb", pants: "#f7f3ea", pantsD: "#d6cdbb", shoes: "#efe9dc", lip: "#b8545c", hijab: "#fbf8f1", hijabD: "#d8cfbf", hijabL: "#ffffff" } },
  // a family (added for «رد على الرجالة»): father of the bride, groom's friends, a couple grown old, a little girl in a party dress
  father: { top: "shirt", tie: true, over: "suit", feet: "shoes", colors: { shirt: "#fbfaf5", shirtD: "#d9d6cc", pants: "#2c3a4d", pantsD: "#1d2836", coat: "#3a4c64", coatD: "#26354a", tie: "#8d2f3b", shoes: "#17181c" } },
  friendSuit: { top: "shirt", bow: true, over: "suit", feet: "shoes", colors: { shirt: "#fbfaf5", shirtD: "#d9d6cc", pants: "#5d6168", pantsD: "#474b52", coat: "#747a83", coatD: "#565b64", tie: "#1b1d23", shoes: "#17181c" } },
  friendShirt: { top: "shirt", bow: true, over: "suspenders", feet: "shoes", colors: { shirt: "#fbf9f3", shirtD: "#cfcabd", pants: "#33373f", pantsD: "#23262d", tie: "#1b1d23", strap: "#24262c", shoes: "#17181c" } },
  grandpa: { top: "shirt", over: "knit", feet: "shoes", colors: { shirt: "#f4f1e8", shirtD: "#cfc9ba", pants: "#a58d68", pantsD: "#836d4c", coat: "#a9764a", coatD: "#7e5230", shoes: "#4a3424" } },
  grandma: { top: "sweater", over: "cardigan", feet: "shoes", hair: "hijab", fem: true, colors: { shirt: "#efe4d2", shirtD: "#cdbd9f", pants: "#6b5a64", pantsD: "#50424b", coat: "#8f6f86", coatD: "#6d5066", lip: "#b06a66", hijab: "#eadbc6", hijabD: "#c4b094", hijabL: "#fbf3e6", shoes: "#4a3a34" } },
  girl: { top: "tshirt", dress: 94, feet: "shoes", hair: "long", hat: "bow", fem: true, colors: { shirt: "#f3c9c6", shirtD: "#d69c9a", hat: "#d9606c", hatD: "#a83e4b", pants: "#e0a98a", pantsD: "#c07f62", hair: "#4a2e1e", hairL: "#8a5f41", lip: "#c4686c", shoes: "#f4efe6" } },
  // a baby (with age: "baby"): a short-sleeved romper with short legs, bare chubby legs and bare feet with toes
  baby:   { top: "tshirt", feet: "bare", shorts: true, colors: { shirt: "#f0d58a", shirtD: "#cfae5c", pants: "#f0d58a", pantsD: "#cfae5c", skin: "#edbb9c", skinD: "#cf8f70", skinL: "#f8d8c4", hair: "#5a3b27", hairL: "#8a6242" } },
  // Upper Egypt and Rome 1582 (added for «ليه العيد له تاريخين؟»): a Sa'idi man in a wide-sleeved galabeya, a wound turban and a scarf; Pope Gregory XIII after
  // Lavinia Fontana's portrait: a red velvet camauro and mozzetta edged in white over a pleated white rochet (with age: "old", face.beard: "full")
  saidi: { top: "sweater", over: "galabeya", hat: "turban", scarf: true, feet: "shoes", colors: { shirt: "#7d7a58", shirtD: "#56543a", pants: "#e9e4d6", pantsD: "#c4bda8", hat: "#eef1f6", hatD: "#a9b3c4", scarf: "#efe3c4", scarfD: "#b79c62", skin: "#a8734c", skinD: "#7f5233", skinL: "#c9926a", hair: "#1c1713", hairL: "#4a4038", shoes: "#5a3a22" } },
  pope: { top: "sweater", gown: true, over: "mozzetta", hat: "camauro", feet: "shoes", colors: { shirt: "#f3f1ec", shirtD: "#b9b8b4", pants: "#f3f1ec", pantsD: "#b9b8b4", coat: "#9a1f22", coatD: "#560d12", hat: "#a32427", hatD: "#5d0f14", shoes: "#8c1f22", hair: "#b9b2a6", hairL: "#f4f1ea" } },
  robe: { top: "robe", over: "robe", feet: "shoes", colors: { shirt: "#f7f4ec", shirtD: "#cfc8b8", pants: "#e0a98a", pantsD: "#c07f62", shoes: "#4a6f8a" } },   // a bathrobe, bare shins, slippers
  womanRobe: { top: "robe", over: "robe", feet: "shoes", hair: "long", fem: true, colors: { shirt: "#f4e3e0", shirtD: "#d3aeaa", pants: "#e0a98a", pantsD: "#c07f62", shoes: "#b8545c", hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" } },
  womanCasual: { top: "tshirt", feet: "shoes", hair: "long", fem: true, colors: { shirt: "#e9d6c3", shirtD: "#c9b29c", pants: "#5a6b80", pantsD: "#435266", hair: "#3b2519", hairL: "#7a5238", lip: "#b8545c" } }
};
function pOutfit(o, c) {
  var x = o.outfit, of = {}, k;
  if (typeof x === "string") x = { base: x };
  x = x || {};
  var b = OUTFITS[x.base || "home"] || OUTFITS.home;
  for (k in b) if (k !== "colors") of[k] = b[k];
  for (k in x) if (k !== "colors" && k !== "base") of[k] = x[k];
  var cols = Object.assign({}, b.colors || {}, x.colors || {});
  for (k in cols) c[k] = cols[k];
  if (o.colors) for (k in o.colors) c[k] = o.colors[k];
  of.top = of.top || "sweater"; of.feet = of.feet || "socks";
  return of;
}
var PSN = { skin: "#e0a98a", skinD: "#c07f62", skinL: "#efc3a8", lip: "#b56b5c", hair: "#2f2620", hairL: "#4d3f34",
  lipM: "#c4826f", shirt: "#a9c3dc", shirtD: "#7f9bb6", pants: "#3d3c3f", pantsD: "#2a292c", socks: "#56565c", white: "#fbf8f1", iris: "#4a3426",
  coat: "#f6f4ee", coatD: "#d8d4c8", vest: "#f08a24", vestD: "#c96a14", reflect: "#e9eef0", tie: "#7a2e2e", hat: "#f2c230", hatD: "#c99a20",
  shoes: "#2e2a26", apron: "#f4f2ec", apronD: "#d6d2c6", button: "#f4f2ec" };
function pPath(pts, close) { var d = "M" + f(pts[0][0]) + " " + f(pts[0][1]); for (var i = 1; i < pts.length; i++) { var m = [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]; d += " Q" + f(pts[i - 1][0]) + " " + f(pts[i - 1][1]) + " " + f(m[0]) + " " + f(m[1]); } var L = pts[pts.length - 1]; return d + (close ? " Q" + f(L[0]) + " " + f(L[1]) + " " + f(pts[0][0]) + " " + f(pts[0][1]) + " Z" : " L" + f(L[0]) + " " + f(L[1])); }
// the same curve as pPath as a list of points, and a test for being inside such a closed curve: used to end an outline exactly where it meets another
function pSamp(pts, close) { var o = [pts[0]], c = pts[0], n = pts.length; function q(k, e) { for (var j = 1; j <= 8; j++) { var u = j / 8, v = 1 - u; o.push([v * v * c[0] + 2 * u * v * k[0] + u * u * e[0], v * v * c[1] + 2 * u * v * k[1] + u * u * e[1]]); } c = e; }
  for (var i = 1; i < n; i++) q(pts[i - 1], [(pts[i - 1][0] + pts[i][0]) / 2, (pts[i - 1][1] + pts[i][1]) / 2]); if (close) q(pts[n - 1], pts[0]); else o.push(pts[n - 1]); return o; }
function pInside(P, x, y) { for (var r = false, i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) r = !r; return r; }
// the pieces of a line that lie outside every one of the closed curves PS, cut exactly at the crossings; and the first len units of a line
function pOutside(Q, PS) { var R = [], run = null, was = null; function ins(q) { return PS.some(function (P) { return P && pInside(P, q[0], q[1]); }); } function cut(a, b) { for (var i = 0; i < 8; i++) { var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (ins(m)) b = m; else a = m; } return a; }
  Q.forEach(function (q) { if (!ins(q)) { if (!run) { run = was ? [cut(q, was)] : []; R.push(run); } run.push(q); } else if (run) { run.push(cut(was, q)); run = null; } was = q; }); return R; }
function pHead1(Q, len) { var o = [Q[0]], d = 0; for (var i = 1; i < Q.length && d < len; i++) { d += Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]); o.push(Q[i]); } return o; }
function pLine(pts, col, w, ex) { return '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + '" stroke="' + col + '" stroke-width="' + f(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function L2p(a, b, k, off) { var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; return [a[0] + dx * k - dy / d * (off || 0), a[1] + dy * k + dx / d * (off || 0)]; }
function pIK(sh, tg, l1, l2, bend) { var dx = tg[0] - sh[0], dy = tg[1] - sh[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - .01), a = Math.atan2(dy, dx), c = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * Math.max(d, .01)))); return [sh[0] + Math.cos(a + bend * c) * l1, sh[1] + Math.sin(a + bend * c) * l1]; }
// a limb segment: ink outline, fill, and a shadow strip on the side away from the light (upper left)
function pTube(a, b, w1, w2, col, colD, s) {
  var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, sd = (nx * .7 + ny * -.7) > 0 ? 1 : -1;   // shade on the right/lower side
  var P = [[a[0] + nx * w1 / 2, a[1] + ny * w1 / 2], [b[0] + nx * w2 / 2, b[1] + ny * w2 / 2], [b[0] - nx * w2 / 2, b[1] - ny * w2 / 2], [a[0] - nx * w1 / 2, a[1] - ny * w1 / 2]];
  var poly = "M" + P.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z";
  var sh = [[a[0] - sd * nx * w1 * .3 + dx * .08, a[1] - sd * ny * w1 * .3 + dy * .08], [b[0] - sd * nx * w2 * .3 - dx * .08, b[1] - sd * ny * w2 * .3 - dy * .08]];
  return { ink: '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="' + f(w1 / 2 + 1.3 * s) + '" fill="' + INK + '"/><circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(w2 / 2 + 1.3 * s) + '" fill="' + INK + '"/><path d="' + poly + '" fill="' + INK + '" stroke="' + INK + '" stroke-width="' + f(2.6 * s) + '" stroke-linejoin="round"/>',
    fill: '<circle cx="' + f(a[0]) + '" cy="' + f(a[1]) + '" r="' + f(w1 / 2) + '" fill="' + col + '"/><circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(w2 / 2) + '" fill="' + col + '"/><path d="' + poly + '" fill="' + col + '"/>' +
      pLine(sh, colD, Math.min(w1, w2) * .32, ' opacity=".75"') };
}
// one continuous outline along a chain of points with a width at each point: no joint circles, the contour flows
// through elbows, knees and finger joints. Returns {fill (closed), line (open at the start, so it joins the body or palm
// without a seam)}. cap: round the far end (a fingertip, a knee seen from the front); otherwise the end is cut square.
function pLimb(pts, ws, cap) {
  var L = [], Rr = [], n = pts.length;
  for (var i = 0; i < n; i++) {
    var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, w = ws[i] / 2;
    L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); Rr.push([pts[i][0] - nx * w, pts[i][1] - ny * w]);
  }
  var e = pts[n - 1], q = pts[n - 2], ex = e[0] - q[0], ey = e[1] - q[1], el = Math.hypot(ex, ey) || 1; ex /= el; ey /= el;
  var we = ws[n - 1] / 2, tip = cap ? [[e[0] + (-ey * .72 + ex * .62) * we, e[1] + (ex * .72 + ey * .62) * we], [e[0] + ex * we, e[1] + ey * we], [e[0] + (ey * .72 + ex * .62) * we, e[1] + (-ex * .72 + ey * .62) * we]] : [];
  var ring = L.concat(tip, Rr.slice().reverse());
  return { fill: pPath(ring, true), line: pPath(ring, false), mid: pts, ring: ring };
}
function pLimbDraw(lb, col, s, colD, sw) {
  return '<path d="' + lb.fill + '" fill="' + col + '"/>' + (colD ? colD : "") + '<path d="' + lb.line + '" fill="none" stroke="' + INK + '" stroke-width="' + f((sw || 2.3) * s) + '" stroke-linejoin="round" stroke-linecap="round"/>';
}
// a soft shadow strip inside a limb, on the side away from the light (upper left)
function pShade(pts, ws, col, s, k) {
  var dx = pts[pts.length - 1][0] - pts[0][0], dy = pts[pts.length - 1][1] - pts[0][1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, sd = (nx - ny) > 0 ? -1 : 1, P = [], len = 0;
  for (var j = 1; j < pts.length; j++) len += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]);
  if (d < len * .5) return "";   // a folded arm (hand at the mouth): one strip along the chord would stick out past the elbow
  for (var i = 1; i < pts.length - 1; i++) P.push([pts[i][0] + sd * nx * ws[i] * .27, pts[i][1] + sd * ny * ws[i] * .27]);
  if (P.length < 2) return "";
  return '<path d="' + pPath(P, false) + '" stroke="' + col + '" stroke-width="' + f(Math.min.apply(null, ws) * .3) + '" fill="none" stroke-linecap="round" opacity="' + (k || .55) + '"/>';
}
// ── the hand: wrist point w, direction ang (radians, wrist → fingertips), side ±1 puts the thumb on one side ──
// palm 24 long, 16 wide at the wrist and 21 across the knuckles; fingers index 17 · middle 19 · ring 18 · little 14 in three
// tapering joints (45 / 30 / 25 %), each finger thinner at the tip with a nail; the thumb grows out of the palm's heel.
function pHand(w, ang, kind, side, s, colors, palm) {
  var c = colors || PSN, ca = Math.cos(ang), sa = Math.sin(ang);
  function P(x, y) { y *= side; return [w[0] + (x * ca - y * sa) * s, w[1] + (x * sa + y * ca) * s]; }
  // per finger: [spread angle (deg), curl 0..1]; then the thumb: [angle, curl]
  var F = { open: [[-15, 0], [-5, .02], [5, .04], [15, .06], [-60, 0]], relaxed: [[-7, .32], [-2, .38], [3, .44], [8, .52], [-36, .15]],
            flat: [[-3, .02], [-1, .02], [1, .03], [3, .05], [-22, .02]], fist: [[0, 1], [0, 1], [0, 1], [0, 1], [24, .35]],
            point: [[-3, 0], [0, 1], [0, 1], [0, 1], [18, .3]], thumb: [[0, 1], [0, 1], [0, 1], [0, 1], [-90, 0]] }[kind] || null;
  F = F || [[-7, .32], [-2, .38], [3, .44], [8, .52], [-36, .15]];
  var bases = [[22, -7.4], [23.6, -2.5], [23, 2.4], [21, 6.9]], lens = [17, 19, 18, 14], wds = [4.9, 5.1, 4.8, 4.2], out = "", fing = "", nails = "";
  function chain(bx, by, a0, len, wd, curl, nail) {
    var pts = [[bx - 2.5, by]], ws = [wd * 1.05], x = bx, y = by, a = a0 * Math.PI / 180, segs = [.45, .3, .25], bend = [.35, .5, .45];
    pts.push([x, y]); ws.push(wd);
    for (var j = 0; j < 3; j++) { a += curl * bend[j] * .45; var L = len * segs[j] * (1 - curl * [.28, .78, .96][j]); if (L < .4) L = .4; x += Math.cos(a) * L; y += Math.sin(a) * L; pts.push([x, y]); ws.push(wd * [.97, .9, .8][j]); }
    var lb = pLimb(pts.map(function (p) { return P(p[0], p[1]); }), ws.map(function (v) { return v * s; }), true);
    var r = pLimbDraw(lb, c.skin, s, "", 2.1);
    // joint creases across the finger, short and curved
    for (var k = 2; k <= 3; k++) { var p0 = pts[k], aa = Math.atan2(pts[k + 1][1] - pts[k - 1][1], pts[k + 1][0] - pts[k - 1][0]), hw = ws[k] * .32; r += '<path d="M' + f(P(p0[0] - Math.sin(aa) * hw, p0[1] + Math.cos(aa) * hw)[0]) + ' ' + f(P(p0[0] - Math.sin(aa) * hw, p0[1] + Math.cos(aa) * hw)[1]) + ' L' + f(P(p0[0] + Math.sin(aa) * hw, p0[1] - Math.cos(aa) * hw)[0]) + ' ' + f(P(p0[0] + Math.sin(aa) * hw, p0[1] - Math.cos(aa) * hw)[1]) + '" stroke="' + c.skinD + '" stroke-width="' + f(.8 * s) + '" opacity=".8"/>'; }
    if (nail && curl < .6) { var t = pts[4], u = pts[3], na = Math.atan2(t[1] - u[1], t[0] - u[0]), nc = [t[0] - Math.cos(na) * 2.6, t[1] - Math.sin(na) * 2.6], q = P(nc[0], nc[1]);
      r += '<ellipse cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" rx="' + f(2.3 * s) + '" ry="' + f(wd * .3 * s) + '" transform="rotate(' + f((ang + side * na) * 180 / Math.PI) + ' ' + f(q[0]) + ' ' + f(q[1]) + ')" fill="' + c.skinL + '" stroke="' + c.skinD + '" stroke-width="' + f(.7 * s) + '"/>'; }
    return r;
  }
  for (var i = 3; i >= 0; i--) fing += chain(bases[i][0], bases[i][1], F[i][0], lens[i], wds[i], F[i][1], !palm);
  // the palm: narrower at the wrist, the heel of the hand, outlined on its two sides only so the fingers flow out of it
  var pp = [[-1, -7.5], [6, -9.5], [14, -10.2], [22.5, -9.4], [25, -4], [25, 4], [22.5, 9.3], [14, 10.6], [5, 9.6], [-1, 7.5]].map(function (p) { return P(p[0], p[1]); });
  var thumbFront = kind === "fist" || kind === "point", thumbSvg = "";
  out += fing + '{THUMB_BACK}<path d="' + pPath(pp, true) + '" fill="' + c.skin + '"/>';
  out += '<path d="' + pPath(pp.slice(0, 4), false) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(2.2 * s) + '" stroke-linecap="round"/><path d="' + pPath(pp.slice(6), false) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(2.2 * s) + '" stroke-linecap="round"/>';
  if (F[0][1] > .9 || F[1][1] > .9) out += '<path d="' + pPath([P(21, -8), P(24.5, -3), P(24.5, 3), P(21, 8)], false) + '" stroke="' + INK + '" stroke-width="' + f(1.6 * s) + '" fill="none"/>';
  // back-of-hand tendons, or the palm's crease lines
  out += palm ? '<path d="' + pPath([P(5, -5), P(12, -1), P(19, 2)], false) + '" stroke="' + c.skinD + '" stroke-width="' + f(.9 * s) + '" fill="none"/><path d="' + pPath([P(8, 4), P(15, 5), P(21, 4)], false) + '" stroke="' + c.skinD + '" stroke-width="' + f(.9 * s) + '" fill="none"/>'
               : '<path d="M' + f(P(6, -2)[0]) + ' ' + f(P(6, -2)[1]) + ' L' + f(P(19, -3.5)[0]) + ' ' + f(P(19, -3.5)[1]) + ' M' + f(P(6, 2)[0]) + ' ' + f(P(6, 2)[1]) + ' L' + f(P(19, 2.5)[0]) + ' ' + f(P(19, 2.5)[1]) + '" stroke="' + c.skinD + '" stroke-width="' + f(.8 * s) + '" opacity=".55"/>';
  // the thumb: from inside the palm's heel, two joints, a nail
  var T0 = F[4], ta = T0[0] * Math.PI / 180, tx = 6, ty = -6, tp = [[tx - 3, ty + 1], [tx, ty]], tw = [6.6, 6.4];
  var tl = [8, 7], cx = tx, cy = ty, aa = ta;
  for (var j = 0; j < 2; j++) { aa += T0[1] * .6; cx += Math.cos(aa) * tl[j]; cy += Math.sin(aa) * tl[j]; tp.push([cx, cy]); tw.push([5.6, 4.9][j]); }
  var tlb = pLimb(tp.map(function (p) { return P(p[0], p[1]); }), tw.map(function (v) { return v * s; }), true);
  thumbSvg += thumbFront ? '<path d="' + tlb.fill + '" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="' + f(2.1 * s) + '" stroke-linejoin="round"/>' : pLimbDraw(tlb, c.skin, s, "", 2.1);
  if (!palm) { var nq = P(cx - Math.cos(aa) * 2.6, cy - Math.sin(aa) * 2.6); thumbSvg += '<ellipse cx="' + f(nq[0]) + '" cy="' + f(nq[1]) + '" rx="' + f(2.4 * s) + '" ry="' + f(1.7 * s) + '" transform="rotate(' + f((ang + side * aa) * 180 / Math.PI) + ' ' + f(nq[0]) + ' ' + f(nq[1]) + ')" fill="' + c.skinL + '" stroke="' + c.skinD + '" stroke-width="' + f(.7 * s) + '"/>'; }
  out = thumbFront ? out.replace('{THUMB_BACK}', '') + thumbSvg : out.replace('{THUMB_BACK}', thumbSvg);
  out += '<path d="' + pPath([P(4, -7.5), P(8, -4), P(9, 1)], false) + '" stroke="' + c.skinD + '" stroke-width="' + f(.9 * s) + '" fill="none" opacity=".7"/>';
  return out;
}
// ── the head: centre hc, local units (head 52 tall, 37 wide); turn shifts the features for a three-quarter view ──
// o.fineHair: long hair drawn strand by strand between two edge curves (the «البروتين» look), with a soft sheen across; for close shots
function pStrands(a, b, n, seed, X, tail) {
  var cr = function (P, u) { var k = u * (P.length - 1), i = Math.min(P.length - 2, Math.floor(k)), t = k - i, g = function (j) { return P[Math.max(0, Math.min(P.length - 1, j))]; }, h = function (z) { var p = g(i - 1)[z], q = g(i)[z], r = g(i + 1)[z], s = g(i + 2)[z]; return .5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * t * t + (3 * q - p - 3 * r + s) * t * t * t); }; return [h(0), h(1)]; };
  var R = function (i) { var x = Math.sin((i + seed) * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }, L = ["", "", "", ""], sh = "";
  for (var i = 0; i < n; i++) { var v = (i + R(i * 3.1)) / n, end = 1 - Math.pow(R(i * 5.3), 3) * tail, d = "", M = 14, w = (R(i * 7.7) - .5) * .05; for (var j = 0; j <= M; j++) { var u = end * j / M, p = cr(a, u), q = cr(b, u), k = v + Math.sin(u * 9 + i) * w; d += (j ? "L" : "M") + f(X(p[0] + (q[0] - p[0]) * k)) + " " + f(p[1] + (q[1] - p[1]) * k); if (j === 3 || j === 4) sh += (j === 3 ? "M" : "L") + f(X(p[0] + (q[0] - p[0]) * k)) + " " + f(p[1] + (q[1] - p[1]) * k); } L[Math.floor(R(i * 11.3) * 4)] += d; }
  return ["#22140c", "#4a2e1c", "#6b442b", "#8a5f3f"].map(function (c, i) { return '<path d="' + L[i] + '" stroke="' + c + '" stroke-width="' + [.75, .6, .5, .38][i] + '" fill="none" stroke-linecap="round"/>'; }).join("") + '<path d="' + sh + '" stroke="#d9b48c" stroke-width=".5" fill="none" stroke-linecap="round" opacity=".34"/>'; }
function pHead(hc, s, rot, o, c, drape) {
  var fc = o.face || {}, hd = o.head || {}, tr = hd.turn || 0, eo = fc.eyes == null ? 1 : fc.eyes, look = fc.look || [0, 0], mo = fc.mouth || "neutral", br = fc.brows || "neutral";
  if (pToonP(o).baby) return G("translate(" + f(hc[0]) + " " + f(hc[1]) + ") rotate(" + f(rot) + ") scale(" + f(s) + ")", pBabyFront(o.face || {}, c, (o.head || {}).turn || 0));
  var g = "", X = function (u) { return u + tr * 4.5; }, TOON = !!pToonP(o).on;
  var shape = (TOON ? [[0, -27.5], [13, -25.8], [19.6, -15], [20.2, 0], [18.4, 11], [13.6, 19.6], [6.4, 24.8], [0, 26.3], [-6.4, 24.8], [-13.6, 19.6], [-18.4, 11], [-20.2, 0], [-19.6, -15], [-13, -25.8]] : o._of && o._of.fem ? [[0, -27.5], [12, -26], [18.4, -15], [18.8, -2], [17, 9], [12.5, 18.5], [6, 24.5], [0, 26.2], [-6, 24.5], [-12.5, 18.5], [-17, 9], [-18.8, -2], [-18.4, -15], [-12, -26]]
    : [[0, -27.5], [12, -26], [18.4, -15], [18.8, -2], [17.7, 8], [15.2, 16.4], [10, 22.8], [4, 25.9], [0, 26.3], [-4, 25.9], [-10, 22.8], [-15.2, 16.4], [-17.7, 8], [-18.8, -2], [-18.4, -15], [-12, -26]]).map(function (p) { return [p[0] - tr * (p[0] > 0 ? 1.5 : -.5), p[1]]; });
  var ear = function (sd) { var ex = sd * (18.6 - tr * sd * 1.4), E = function (x, y) { return f(ex + sd * x * .8) + ' ' + f(y); };   // the ear: rim (helix), the inner fold (antihelix), the bowl's shadow, the lobe
    return '<path d="M' + E(0, -6.5) + ' C' + E(4.6, -10.4) + ' ' + E(7.6, -5.2) + ' ' + E(6.8, 1) + ' C' + E(6.2, 5.4) + ' ' + E(3.8, 6.8) + ' ' + E(2.8, 9.4) + ' C' + E(2, 11.6) + ' ' + E(.2, 10.8) + ' ' + E(0, 8) + ' Z" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M' + E(1.3, -5) + ' C' + E(4.5, -7.6) + ' ' + E(6.2, -3.2) + ' ' + E(5.2, 1.6) + ' C' + E(4.6, 4.4) + ' ' + E(3.2, 5) + ' ' + E(2.5, 7.4) + '" stroke="' + c.skinD + '" stroke-width="1.1" fill="none" stroke-linecap="round"/>' +
      '<path d="M' + E(1.6, -2.2) + ' C' + E(3.7, -3) + ' ' + E(4, .8) + ' ' + E(2.3, 3.4) + '" stroke="' + c.skinD + '" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
      '<path d="M' + E(.5, -1.2) + ' C' + E(2.5, -.6) + ' ' + E(2.6, 2.6) + ' ' + E(.7, 3.8) + ' Z" fill="' + c.skinD + '" opacity=".6"/>'; };
  var LH = o._of && o._of.hair === "long", FEM = o._of && o._of.fem && !(o.age === "child" && !TOON), HJ = o._of && o._of.hair === "hijab", OLD = o.age === "old" && !TOON, KID = o.age === "child" && !TOON;
  if (KID) shape = [[0, -27.5], [12.4, -26], [18.8, -15], [19.6, -1], [18.6, 9.6], [14, 18.2], [6.8, 23.4], [0, 24.6], [-6.8, 23.4], [-14, 18.2], [-18.6, 9.6], [-19.6, -1], [-18.8, -15], [-12.4, -26]].map(function (p) { return [p[0] - tr * (p[0] > 0 ? 1.5 : -.5), p[1]]; });
  if (mo === "laugh" || mo === "talk") { var jd = mo === "laugh" ? 2.6 : 1.6 * (fc.jaw || 0); shape = shape.map(function (p) { return p[1] > 8 ? [p[0], p[1] + jd * Math.min(1, (p[1] - 8) / 14)] : p; }); }   // the jaw drops
  var DR = drape || function (p) { return p; };
  var hjC = c.hijab || "#8a9bb0", hjD = c.hijabD || "#66788f", hjL = c.hijabL || "#b3c1d1";
  if (HJ) {   // hijab, back layer: the scarf falls from the head over the neck and both shoulders to the chest, in soft folds
    var dr = [[0, -35.5], [14, -34], [22.4, -25], [24.6, -8], [24.4, 10], [27, 26], [35, 38], [41, 52], [40, 68], [31, 79], [15, 84], [0, 85], [-15, 84], [-31, 79], [-40, 68], [-41, 52], [-35, 38], [-27, 26], [-24.4, 10], [-24.6, -8], [-22.4, -25], [-14, -34]].map(function (p) { return DR([X(p[0] * (p[0] > 0 ? 1 - tr * .12 : 1 + tr * .05)), p[1]]); });
    g += '<path d="' + pPath(dr, true) + '" fill="' + hjC + '" stroke="' + INK + '" stroke-width="1.9" stroke-linejoin="round"/>';
    g += '<path d="' + pPath([[X(4), 33], [X(20), 38], [X(32), 50], [X(36), 66], [X(28), 77], [X(14), 82], [X(4), 76]].map(DR), true) + '" fill="' + hjD + '" opacity=".55"/>';
    [[[X(-30), 40], [X(-36), 58], [X(-34), 76]], [[X(-20), 44], [X(-22), 64], [X(-18), 84]], [[X(-6), 46], [X(-6), 66], [X(-4), 86]], [[X(10), 46], [X(14), 64], [X(12), 84]], [[X(26), 44], [X(32), 60], [X(30), 78]]].forEach(function (q) { g += pLine(q.map(DR), hjD, 1.3, ' opacity=".9"'); });
    [[[X(-24), 36], [X(-29), 50]], [[X(-12), 40], [X(-14), 58]]].forEach(function (q) { g += pLine(q.map(DR), hjL, 1.4, ' opacity=".8"'); });
    g += '<path d="' + pPath([[X(-18), 28], [X(-8), 34], [X(8), 34], [X(18), 28], [X(14), 40], [X(0), 44], [X(-14), 40]].map(DR), true) + '" fill="' + hjD + '" opacity=".45"/>';
  }
  if (LH) {   // long hair, back layer: one full mass behind the head that falls past the shoulders in soft waves, spreading out
    // toward the ends, which split into tapered clumps; a gap in the middle lets the neck and the chest show
    [-1, 1].forEach(function (sd) {
      var k = sd > 0 ? 1 - tr * .3 : 1 + tr * .15, P2 = function (x, y) { return DR([sd * x * k * (KID && y > 20 ? .9 : 1), KID && y > 20 ? 20 + (y - 20) * .5 : y]); };
      var m = [P2(0, -36), P2(14, -35), P2(25, -26), P2(29.5, -10), P2(31, 8), P2(33.5, 26), P2(36.5, 44), P2(37, 60), P2(40, 74), P2(33, 72), P2(31, 84), P2(25, 76), P2(20, 86), P2(17, 72),
               P2(16.5, 56), P2(15.5, 40), P2(14.5, 26), P2(0, 22)];
      g += '<path d="' + pPath(m, true) + '" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.9" stroke-linejoin="round"/>';
      g += pLine([P2(26, -8), P2(28, 14), P2(31.5, 36), P2(33, 56), P2(35.5, 70)], c.hairL, 1.3) + pLine([P2(21, 24), P2(23.5, 44), P2(24.5, 62), P2(28, 76)], c.hairL, 1.1) + pLine([P2(19, 40), P2(19.5, 58), P2(21, 74)], c.hairL, .9) +
           pLine([P2(29, 30), P2(30.5, 50)], "#000", .8);
      if (o.fineHair) g += pStrands([[14, -33.6], [24, -25], [28.6, -10], [30, 8], [32.4, 26], [35.4, 44], [36, 60], [37, 72]], [[6, -30], [15, -20], [16, 0], [15.6, 26], [16.4, 40], [17.4, 56], [19, 78]], 92, sd * 40 + 50, function (x) { return sd * x * k; }, .16);
    });
  }
  var tEar = function (sd) { var ex = sd * (19.4 - tr * sd * 1.4);   // toon: a plain rounded ear with one inner curve
    return '<path d="M' + f(ex - sd * 1) + ' -6 C' + f(ex + sd * 6.5) + ' -9.5 ' + f(ex + sd * 7.5) + ' 6 ' + f(ex - sd * 1) + ' 6.5 Z" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M' + f(ex + sd * 1) + ' -3.2 C' + f(ex + sd * 4.6) + ' -4.4 ' + f(ex + sd * 4.8) + ' 2.6 ' + f(ex + sd * 1.2) + ' 3.4" stroke="' + c.skinD + '" stroke-width="1.3" fill="none" stroke-linecap="round"/>'; };
  if (!LH && !HJ) g += TOON ? tEar(-1) + tEar(1) : ear(-1) + ear(1);
  g += '<path d="' + pPath(shape, true) + '" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="2.2"/>';
  // shading: the far cheek and jaw, a soft shadow under the hair line
  g += '<path d="M' + f(X(9)) + ' -12 C' + f(X(17)) + ' -6 ' + f(X(16)) + ' 12 ' + f(X(6)) + ' 23 C' + f(X(13)) + ' 18 17 8 18.4 -2 C18.4 -9 16 -13 ' + f(X(9)) + ' -12 Z" fill="' + c.skinD + '" opacity=".45"/>';
  // hair: a full dark cap with a short fringe, a few lighter strands
  if (HJ) {   // hijab, front: the scarf frames the face (a band over the forehead and down both cheeks, under the chin), with folds
    var hin = [[0, -22.4], [10, -21], [15.6, -14], [16.8, -3], [15.8, 8], [12, 17.6], [6, 23.6], [0, 25.6], [-6, 23.6], [-12, 17.6], [-15.8, 8], [-16.8, -3], [-15.6, -14], [-10, -21]].map(function (p) { return [X(p[0] - tr * (p[0] > 0 ? 1.2 : -.4)), p[1]]; });
    var hout = [[0, -35], [13, -33.6], [21.4, -25], [23.4, -8], [23, 10], [19.6, 23], [11.5, 30.4], [0, 32.6], [-11.5, 30.4], [-19.6, 23], [-23, 10], [-23.4, -8], [-21.4, -25], [-13, -33.6]].map(function (p) { return [X(p[0] * (p[0] > 0 ? 1 - tr * .12 : 1 + tr * .05)), p[1]]; });
    g += '<path d="' + pPath(hout, true) + ' ' + pPath(hin.slice().reverse(), true) + '" fill="' + hjC + '" fill-rule="evenodd" stroke="' + INK + '" stroke-width="1.9" stroke-linejoin="round"/>';
    g += '<path d="' + pPath(hin, true) + '" fill="none" stroke="' + hjD + '" stroke-width="2.6" opacity=".7"/>';   // the fold where the scarf turns at the face
    g += '<path d="' + pPath([[X(9), -32], [X(18.6), -25], [X(21.4), -8], [X(20.6), 12], [X(16), 24], [X(14), 20], [X(18.6), 6], [X(19.6), -8], [X(16.4), -20]], true) + '" fill="' + hjD + '" opacity=".5"/>';
    g += '<path d="' + pPath([[X(-6), -33], [X(-15), -29], [X(-19.6), -19], [X(-16.4), -22.6], [X(-8), -28.6]], true) + '" fill="' + hjL + '" opacity=".7"/>';
    [[[X(-20.4), -14], [X(-21.4), 4], [X(-19.4), 17]], [[X(-4), -27.6], [X(6), -28.6], [X(13), -25.6]], [[X(-9), 27.6], [X(0), 29.6], [X(9), 27.6]], [[X(19), -15], [X(20.2), 2]]].forEach(function (q) { g += pLine(q, hjD, 1.1, ' opacity=".85"'); });
  } else if (LH) {   // long hair, front: a side parting, a soft fringe swept across the forehead, the sides covering the ears and the cheeks' edge
    // the crown with a side parting at X(-5); the big fringe sweeps from the parting across the forehead to the far side;
    // strands frame both cheeks down to the jaw
    var hl = [[-21, 22], [-22.5, 2], [-22, -16], [-16, -30], [-5, -35.5], [X(-5), -35], [8, -34], [18.5, -27], [22.5, -14], [22.5, 4], [21.5, 22], [18.8, 14], [18, 0], [17.5, -8],
              [14, -12], [X(8), -14.5], [X(2), -17], [X(-4), -21], [X(-9), -21.5], [-14, -17], [-16.8, -8], [-17.6, 4], [-18.2, 14]];
    g += '<path d="' + pPath(hl, true) + '" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.9" stroke-linejoin="round"/>';
    g += pLine([[X(-5), -34], [X(-2), -28], [X(5), -22], [14, -15], [17.5, -6]], c.hairL, 1.3) + pLine([[X(-1), -31], [10, -27], [18, -19], [20.5, -4], [20, 12]], c.hairL, 1.1) +
         pLine([[X(-7), -32], [-14, -26], [-19, -12], [-20, 6], [-19.5, 18]], c.hairL, 1.2);
    if (o.fineHair) { var I = function (x) { return x; }; g += pStrands([[X(-5), -34.4], [8, -33], [18, -26.4], [21.8, -14], [21.8, 4], [20.8, 19]], [[X(-5.4), -33], [X(-5), -22], [X(1), -17.8], [X(8), -15.2], [14, -12.6], [17.4, -8]], 84, 5, I, .06) + pStrands([[X(-5), -34.4], [-15.4, -29.2], [-21.2, -16], [-21.8, 2], [-20.4, 19]], [[X(-5.6), -33], [X(-9), -22], [-13.6, -17.4], [-16.6, -8], [-17.4, 8]], 60, 9, I, .06) +
      '<path d="M' + f(X(-5)) + ' -34.6Q' + f(X(-5.8)) + ' -28 ' + f(X(-6.6)) + ' -21.8" stroke="#1a0f09" stroke-width=".8" fill="none" opacity=".7"/>'; }
  } else if (OLD) {   // an old man's hair: grey, cut short, gone back at the temples, the skin showing through on top
    var oh = [[-19.8, -12], [-20.2, -20], [-17.2, -27.4], [-10.5, -32], [-1, -33.4], [9, -32.4], [16.8, -27.6], [20.3, -20], [19.9, -12], [18, -12.6], [17.2, -19.4], [X(13.8), -24.6], [X(9.4), -26.6], [X(5), -24.4], [X(0), -23.6], [X(-5), -24.4], [X(-9.4), -26.6], [X(-13.8), -24.6], [-17.2, -19.4], [-18, -12.6]];
    [-1, 1].forEach(function (sd) { var k = sd > 0 ? 1 - tr * .06 : 1 + tr * .06, P2 = function (x, y) { return [sd * x * k, y]; }; g += '<path d="' + pPath([P2(19.9, -14), P2(20.2, -7), P2(19.2, .6), P2(17.4, .8), P2(17.2, -7), P2(17.2, -13)], true) + '" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1"/>'; });
    g += '<path d="' + pPath(oh, true) + '" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/><path d="' + pPath([[X(-9), -28.6], [X(0), -31], [X(9), -28.6], [X(5), -25.8], [X(-5), -25.8]], true) + '" fill="' + c.skin + '" opacity=".38"/>';
    [[[-18.6, -14], [-17.6, -22], [-13, -28.4], [-6, -31.6]], [[X(-5), -25], [X(-6), -29], [X(-3), -32.4]], [[X(0), -24.4], [X(.6), -29], [X(3), -32.6]], [[X(5), -25], [X(7.4), -29], [X(10.6), -31]], [[X(11), -26], [14.4, -26.6], [18, -20], [18.8, -14]], [[X(-11), -26.4], [-14.8, -24], [-18.8, -16]]].forEach(function (p, i) { g += pLine(p, i % 2 ? c.hairL : "#7d776d", i % 2 ? 1.2 : .7, ' opacity=".9"'); });
    [-1, 1].forEach(function (sd) { g += pLine([[sd * 18.9, -10], [sd * 18.9, -2]], c.hairL, .9); });
  } else {   // short hair, a young man's cut: fuller on top and swept from a side parting, faded short at the sides (the skin
  // shows through), a soft hairline whose temple corners sit a little higher, thin sideburns, a sheen, strands along the sweep
  var hair = [[-19.6, -16], [-19.4, -22], [-15.8, -29.8], [-8, -34.4], [1.5, -35.6], [10.5, -34], [17.6, -28.6], [20.2, -21], [20, -15.5], [18.2, -15.4], [X(16), -18], [X(13), -19.6], [X(9), -20.2], [X(4.5), -20.9], [X(0), -20.5], [X(-4.5), -21], [X(-9), -20.4], [X(-13), -19.4], [X(-16), -17.6], [-18.4, -15.6]];
  g += '<path d="' + pPath([[-16.5, -16.5], [X(-8), -19.6], [X(3), -20.4], [X(12), -19.4], [17.4, -15.5], [16.8, -12], [X(4), -16], [-16, -13]], true) + '" fill="' + c.skinD + '" opacity=".2"/>';
  [-1, 1].forEach(function (sd) { var k = sd > 0 ? 1 - tr * .06 : 1 + tr * .06, P2 = function (x, y) { return [sd * x * k, y]; };
    var side = [P2(19.7, -17.5), P2(19.6, -9), P2(19, -1), P2(17.6, -.6), P2(17.4, -8), P2(17.3, -13.5), P2(16.2, -17.6)];
    g += '<path d="' + pPath(side, true) + '" fill="' + c.hair + '" opacity=".62"/>' + '<path d="' + pPath(side.slice(0, 3), false) + '" stroke="' + INK + '" stroke-width="1.2" fill="none" stroke-linecap="round"/>'; });
  g += '<path d="' + pPath(hair, true) + '" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
  g += '<path d="' + pPath([[-12, -29], [-3, -33], [8, -32], [14.5, -27.5], [8, -28.8], [-2, -30], [-10, -27]], true) + '" fill="' + c.hairL + '" opacity=".55"/>';
  if (!TOON) {
  g += pLine([[X(-6.5), -34.6], [X(-7.5), -29.5], [X(-8.6), -24.5]], "#120d0a", .7, ' opacity=".6"');
  [[[X(-6), -33.6], [X(1), -32], [X(8), -28.6], [14, -23.6], [17.6, -18]], [[X(-6.8), -30], [X(0), -28.2], [X(6), -25.2], [X(11), -21.8]], [[X(-8), -26], [X(-2), -24.2], [X(4), -22.6]], [[X(-7), -33.6], [-12, -31.6], [-16.6, -26.6], [-18.6, -20]], [[X(-8.4), -28.5], [-14, -25.6], [-17, -20]]].forEach(function (p) { g += pLine(p, c.hairL, .9, ' opacity=".9"'); });
  [[[X(-4), -31.6], [X(4), -29.2], [X(10), -25.6]], [[-13, -28.6], [-17.4, -22.6]], [[X(2), -26.2], [X(8), -23.8], [X(13), -20.2]]].forEach(function (p) { g += pLine(p, "#120d0a", .6, ' opacity=".45"'); });
  }
  }
  if (TOON) return G("translate(" + f(hc[0]) + " " + f(hc[1]) + ") rotate(" + f(rot) + ") scale(" + f(s) + ")", g + pToonFace(fc, X, c, tr, FEM, pToonP(o).style) + pHat(o._of && o._of.hat, c, false));
  // brows: a tapered mass of hair (thick at the inner end, an arch two thirds out, a thin tail) with a few hairs drawn on it
  var bv = { neutral: [0, 0], raised: [-3, 0], worried: [-1.5, -2.6], angry: [1, 2.4] }[br] || [0, 0];
  [-1, 1].forEach(function (sd) { var cx = X(sd * 7.6), y0 = (KID ? -6.9 : -7.7) + bv[0], ti = bv[1] + (br === "worried" ? -1 : 0), th = KID ? .3 : FEM ? .6 : 1;
    var B = function (x, y, inner) { return [cx + sd * x, y0 + y + (inner ? ti * .6 : -bv[1] * .25)]; };
    var pts = [B(-4.4, .9, 1), B(-4.6, -1.7 * th, 1), B(-1.5, -2.7 * th - .2), B(1.8, -3.1 * th - .3), B(4.3, -1.7), B(5.5, .3), B(3.4, -.7), B(1.2, -1.1), B(-1.6, -.1, 1)];
    g += '<path d="' + pPath(pts, true) + '" fill="' + c.hair + '" stroke="' + c.hair + '" stroke-width="' + (KID ? .1 : .5) + '" stroke-linejoin="round"' + (KID ? ' opacity=".72"' : "") + '/>';
    if (!FEM && !KID) g += pLine([B(-3.8, -.6, 1), B(-.6, -2), B(2.6, -2.2), B(4.6, -1)], c.hairL, .6, ' opacity=".8"');
  });
  // eyes: almond shape (inner corner low, outer corner a touch higher, the upper lid's peak toward the nose), the lid's shadow
  // on the white, iris with a dark rim, pupil and two catchlights, a lid crease above, the lower lid, a pink tear duct; a smile
  // pushes the lower lid up; closed = a curved lid line with lashes
  [-1, 1].forEach(function (sd) {
    var cx = X(sd * (KID ? 7.9 : 7.6)), cy = KID ? .2 : -1.5, w = (sd * tr > 0 ? 3.3 : 3.8) * (KID ? 1.14 : 1), hh = 2.9 * eo * (KID ? 1.42 : OLD ? .88 : 1), id = "ey" + (++CLIPN), sm = mo === "grin" || mo === "laugh" ? .55 : mo === "smile" ? .25 : 0;
    var E = function (x, y) { return f(cx + sd * x) + ' ' + f(cy + y); };
    if (eo < .12 && mo === "laugh") { g += '<path d="M' + E(-w - .2, 1.5) + ' Q' + E(-w * .1, -3.4) + ' ' + E(w + .4, 1) + '" stroke="' + INK + '" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M' + E(-w * .7, 3.6) + ' Q' + E(w * .1, 2.2) + ' ' + E(w * .9, 3.2) + '" stroke="' + c.skinD + '" stroke-width="1" fill="none" stroke-linecap="round"/>' + pLine([[cx + sd * (w + 1.2), cy + .2], [cx + sd * (w + 3.4), cy - 1.2]], c.skinD, .8) + pLine([[cx + sd * (w + 1.4), cy + 1.6], [cx + sd * (w + 3.8), cy + 1.8]], c.skinD, .8); }
    else if (eo < .12) { g += '<path d="M' + E(-w, .2) + ' Q' + E(0, 2.6) + ' ' + E(w, -.4) + '" stroke="' + INK + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>' + pLine([[cx + sd * w * .5, cy + 1.6], [cx + sd * w * .65, cy + 3]], INK, .9) + pLine([[cx + sd * w * .1, cy + 2], [cx + sd * w * .12, cy + 3.3]], INK, .9); }
    else {
      var lo = hh * (.95 - sm * .55), eye = 'M' + E(-w, .2) + ' Q' + E(-w * .25, -hh * 1.32) + ' ' + E(w, -.5) + ' Q' + E(w * .2, lo) + ' ' + E(-w, .2) + ' Z';
      var ix = cx + look[0] * 1.6 + tr * .8, iy = cy - hh * .12 + look[1];
      g += '<clipPath id="' + id + '"><path d="' + eye + '"/></clipPath><path d="' + eye + '" fill="' + PSN.white + '"/>';
      g += '<g clip-path="url(#' + id + ')"><circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="' + (KID ? 2.95 : 2.3) + '" fill="' + PSN.iris + '" stroke="#1d120b" stroke-width=".55"/>' +
           '<circle cx="' + f(ix + .35) + '" cy="' + f(iy + .55) + '" r="1.45" fill="#8a6442" opacity=".55"/><circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="' + (KID ? 1.35 : 1.02) + '" fill="#110a06"/>' +
           '<circle cx="' + f(ix - .75) + '" cy="' + f(iy - .8) + '" r="' + (KID ? .85 : .62) + '" fill="#fff"/><circle cx="' + f(ix + .8) + '" cy="' + f(iy + .75) + '" r=".28" fill="#fff" opacity=".8"/>' +
           '<path d="M' + E(-w - 1, -hh * 1.5) + ' L' + E(w + 1, -hh * 1.5) + ' L' + E(w + 1, -hh * .3) + ' Q' + E(0, -hh * .5) + ' ' + E(-w - 1, -hh * .2) + ' Z" fill="' + c.skinD + '" opacity=".28"/>' +
           (eo < .7 ? '<rect x="' + f(cx - w - 1) + '" y="' + f(cy - 4) + '" width="' + f(2 * w + 2) + '" height="' + f(3.6 * (1 - eo / .7) + .5) + '" fill="' + c.skinD + '"/>' : "") + '</g>';
      g += '<ellipse cx="' + f(cx - sd * (w - .45)) + '" cy="' + f(cy + .25) + '" rx=".75" ry=".55" fill="#d98a86"/>';
      g += '<path d="M' + E(-w - .5, .3) + ' Q' + E(-w * .25, -hh * 1.32 - .5) + ' ' + E(w + .4, -.5) + '" stroke="' + INK + '" stroke-width="' + (FEM ? 1.9 : KID ? 1.35 : 1.65) + '" fill="none" stroke-linecap="round"/>';
      if (!KID) g += '<path d="M' + E(w - .2, -.6) + ' l' + f(sd * 1.1) + ' -.75" stroke="' + INK + '" stroke-width="' + (FEM ? 1.4 : .9) + '" stroke-linecap="round"/>';
      g += '<path d="M' + E(-w * .55, -hh * 1.3 - 1.3) + ' Q' + E(w * .1, -hh * 1.78 - 1.4) + ' ' + E(w * 1.05, -hh * .6 - .9) + '" stroke="' + c.skinD + '" stroke-width=".8" fill="none" stroke-linecap="round" opacity="' + (KID ? .4 : .7) + '"/>';
      if (!KID) g += '<path d="M' + E(-w * .3, lo * .7 + .5) + ' Q' + E(w * .25, lo + .55) + ' ' + E(w * .85, .25) + '" stroke="' + c.skinD + '" stroke-width=".8" fill="none" opacity=".75"/>';
      if (sm > .4 && !KID) g += '<path d="M' + E(-w * .3, lo + 2.1) + ' Q' + E(w * .4, lo + 2.7) + ' ' + E(w * 1.2, lo + .7) + '" stroke="' + c.skinD + '" stroke-width=".7" fill="none" opacity=".45"/>';
      if (FEM) g += '<path d="M' + E(-w * .1, -hh * 1.05) + ' Q' + E(w - .6, -.5 - hh * .6) + ' ' + E(w + 1.8, -2.1) + '" stroke="' + INK + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
    }
    if (fc.tired) g += '<path d="M' + f(cx - w * .7) + ' ' + f(cy + 3.4) + ' Q' + f(cx) + ' ' + f(cy + 5.2) + ' ' + f(cx + w * .8) + ' ' + f(cy + 3.2) + '" stroke="' + c.skinD + '" stroke-width="1.1" fill="none"/>';
  });
  // nose: the bridge's shade on the far side, a rounded tip with a highlight, both wings (alae) in a dark skin tone, small
  // nostrils, the tip's lower edge, the shadow under it
  var nx = X(tr * 2), ND = "#93533f", gN = g; g = "";   // face.nose {w, l}: a wider or longer nose, so two people never share one
  g += '<path d="M' + f(nx + 2.1) + ' -5 C' + f(nx + 2.5) + ' -.5 ' + f(nx + 3.2) + ' 3 ' + f(nx + 3.7) + ' 5.8" stroke="' + c.skinD + '" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".32"/>';
  if (Math.abs(tr) > .15) g += '<path d="M' + f(nx + (tr > 0 ? 2.4 : -2.4)) + ' -3 C' + f(nx + (tr > 0 ? 2.8 : -2.8)) + ' 1 ' + f(nx + (tr > 0 ? 3.6 : -3.6)) + ' 4 ' + f(nx + (tr > 0 ? 3.8 : -3.8)) + ' 5.6" stroke="' + ND + '" stroke-width="1" fill="none" stroke-linecap="round"/>';
  g += '<ellipse cx="' + f(nx + .3) + '" cy="11.2" rx="4.4" ry="1.2" fill="' + c.skinD + '" opacity=".3"/><ellipse cx="' + f(nx - .5) + '" cy="5.9" rx="1.4" ry="1.1" fill="' + c.skinL + '" opacity=".8"/>';
  [-1, 1].forEach(function (sd) {
    g += '<path d="M' + f(nx + sd * 2.5) + ' 5.7 C' + f(nx + sd * 4.6) + ' 6 ' + f(nx + sd * 4.7) + ' 9 ' + f(nx + sd * 2.9) + ' 9.5" stroke="' + (sd > 0 ? ND : c.skinD) + '" stroke-width="' + (sd > 0 ? 1.05 : 1) + '" fill="none" stroke-linecap="round"/>' +
         '<path d="M' + f(nx + sd * .9) + ' 9.35 Q' + f(nx + sd * 1.85) + ' 8.55 ' + f(nx + sd * 2.6) + ' 9.5 Q' + f(nx + sd * 1.75) + ' 10 ' + f(nx + sd * .9) + ' 9.35 Z" fill="#7a3a2c" opacity=".8"/>';
  });
  g += '<path d="M' + f(nx - 1.3) + ' 9.5 Q' + f(nx) + ' 10.3 ' + f(nx + 1.3) + ' 9.5" stroke="' + ND + '" stroke-width=".9" fill="none"/>';
  var NZ = fc.nose || (KID ? { w: .76, l: .8 } : null);
  if (KID) { g = '<ellipse cx="' + f(nx - .4) + '" cy="6.4" rx="1.6" ry="1.3" fill="' + c.skinL + '" opacity=".8"/>' + [-1, 1].map(function (sd) { return '<path d="M' + f(nx + sd * 2.2) + ' 7 Q' + f(nx + sd * 3.6) + ' 8.4 ' + f(nx + sd * 2) + ' 9.4" stroke="' + c.skinD + '" stroke-width="1" fill="none" stroke-linecap="round"/><ellipse cx="' + f(nx + sd * 1.3) + '" cy="9.3" rx=".8" ry=".45" fill="#8a4636" opacity=".8"/>'; }).join("") + '<path d="M' + f(nx - 1.3) + ' 10 Q' + f(nx) + ' 10.8 ' + f(nx + 1.3) + ' 10" stroke="' + ND + '" stroke-width=".8" fill="none" opacity=".7"/>'; }
  g = gN + (NZ ? G("translate(" + f(nx) + " -4) scale(" + (NZ.w || 1) + " " + (NZ.l || 1) + ") translate(" + f(-nx) + " 4)", g) : g);
  // mouth: the philtrum, lips with a cupid's bow (tinted, a fuller lower lip with a shine), the shadow under the lower lip;
  // a smile lifts the corners and deepens the folds from the nose; a grin shows the upper teeth one by one
  // (face.braces: brackets and a wire on them; a colour string colours the ties)
  var mx = X(tr * 1.5), my = 15, LC = FEM || KID ? c.lip : PSN.lipM, gM = g; if (KID) g = "";
  if (fc.beard) {   // a short beard: from the sideburns along the jaw, a clear edge on the cheek, the moustache joined to it, hairs drawn on
    var bj = mo === "laugh" ? 2.6 : 0, bd = [[-18.4, -2], [-16.6, 3], [X(-12), 9.4], [X(-8.6), 11], [X(-4), 10.4], [X(0), 11.6], [X(4), 10.4], [X(8.6), 11], [X(12), 9.4], [16.6, 3], [18.4, -2], [18, 7], [15.6, 15.6 + bj * .5], [10.4, 22.8 + bj], [4, 26.4 + bj], [-4, 26.4 + bj], [-10.4, 22.8 + bj], [-15.6, 15.6 + bj * .5], [-18, 7]], hd2 = "", hq, BF = fc.beard === "full" ? 1 : 0;
    if (BF) bd.forEach(function (q) { if (q[1] > 13) q[1] += (q[1] - 13) * .95; });   // "full": a long beard down to the collar
    g += '<path d="' + pPath(bd, true) + '" fill="' + c.hair + '" opacity=".9"/><path d="M' + f(mx - 1.6) + ' 11.4 L' + f(mx) + ' 13 L' + f(mx + 1.6) + ' 11.4 Z" fill="' + c.skin + '"/>';
    for (hq = 0; hq < 46; hq++) { var hu = (hq % 23) / 22 * 2 - 1, row = hq < 23 ? 0 : 1, hy = (row ? 11 : 17.4) + (1 - hu * hu) * (row ? 7.4 : 5) + bj * .7, hx = X(hu * (row ? 14.6 : 11)); if (Math.abs(hx - mx) < 7.6 && hy < 18.6 + bj) continue; hd2 += 'M' + f(hx) + ' ' + f(hy) + ' l' + f(hu * 1.6) + ' 2.8 '; }
    if (BF) for (hq = 0; hq < 60; hq++) { var bu = Math.abs(Math.sin(hq * 12.99) * 43758.5) % 1 * 2 - 1, bv = Math.abs(Math.sin(hq * 78.2) * 12543.1) % 1, bx = X(bu * (13 - bv * 8)), by = 19 + bv * 15; hd2 += 'M' + f(bx) + ' ' + f(by) + ' q' + f(bu * 1.4) + ' 2.4 ' + f(-bu * .6) + ' 4.8 '; }
    g += '<path d="' + hd2 + '" stroke="' + c.hairL + '" stroke-width=".7" opacity=".8" fill="none"/>';
  }
  g += pLine([[mx - 1.2, 11.2], [mx - 1, my - 2.3]], c.skinD, .7, ' opacity=".55"') + pLine([[mx + 1.2, 11.2], [mx + 1, my - 2.3]], c.skinD, .7, ' opacity=".55"');
  if ((mo === "smile" || mo === "grin") && !KID) [-1, 1].forEach(function (sd) { g += '<path d="M' + f(nx + sd * 4.7) + ' 8.4 Q' + f(mx + sd * 8.6) + ' ' + f(my - 2.2) + ' ' + f(mx + sd * 7.8) + ' ' + f(my + 2.6) + '" stroke="' + c.skinD + '" stroke-width="1" fill="none" opacity=".75" stroke-linecap="round"/>'; });
  function lips(cl, cr, mid, upTop, loBot) {   // the corners, the mouth line's middle (y), the top of the upper lip, the bottom of the lower lip
    return '<path d="M' + f(cl[0]) + ' ' + f(cl[1]) + ' Q' + f(mx - 3.4) + ' ' + f(upTop + .5) + ' ' + f(mx - 1.4) + ' ' + f(upTop) + ' Q' + f(mx - .7) + ' ' + f(upTop - .1) + ' ' + f(mx) + ' ' + f(upTop + .6) + ' Q' + f(mx + .7) + ' ' + f(upTop - .1) + ' ' + f(mx + 1.4) + ' ' + f(upTop) + ' Q' + f(mx + 3.4) + ' ' + f(upTop + .5) + ' ' + f(cr[0]) + ' ' + f(cr[1]) + ' Q' + f(mx) + ' ' + f(mid) + ' ' + f(cl[0]) + ' ' + f(cl[1]) + ' Z" fill="' + LC + '"/>' +
      '<path d="M' + f(cl[0]) + ' ' + f(cl[1]) + ' Q' + f(mx) + ' ' + f(mid) + ' ' + f(cr[0]) + ' ' + f(cr[1]) + ' Q' + f(mx + 2.8) + ' ' + f(loBot) + ' ' + f(mx) + ' ' + f(loBot + .1) + ' Q' + f(mx - 2.8) + ' ' + f(loBot) + ' ' + f(cl[0]) + ' ' + f(cl[1]) + ' Z" fill="' + LC + '" opacity=".92"/>' +
      '<ellipse cx="' + f(mx + .4) + '" cy="' + f((mid + loBot) / 2 + .2) + '" rx="1.7" ry=".6" fill="#fff" opacity=".32"/>' +
      '<path d="M' + f(mx - 2.6) + ' ' + f(loBot + 1.3) + ' Q' + f(mx) + ' ' + f(loBot + 2.2) + ' ' + f(mx + 2.6) + ' ' + f(loBot + 1.3) + '" stroke="' + c.skinD + '" stroke-width="1.1" fill="none" opacity=".8"/>';
  }
  var teeth = function (top, bot, w) {   // the upper teeth: a white band, a line between each tooth, the gum's edge; braces if asked
    var t = '<path d="M' + f(mx - w) + ' ' + f(top) + ' Q' + f(mx) + ' ' + f(top - 1.2) + ' ' + f(mx + w) + ' ' + f(top) + ' L' + f(mx + w - .6) + ' ' + f(bot - 1) + ' Q' + f(mx) + ' ' + f(bot + .6) + ' ' + f(mx - w + .6) + ' ' + f(bot - 1) + ' Z" fill="#fbf8f1"/>';
    [-4.6, -3, -1.5, 0, 1.5, 3, 4.6].forEach(function (u) { if (Math.abs(u) < w - .6) { var yt = top - 1.2 * (1 - (u / w) * (u / w)) + .2, yb = bot + .6 * (1 - (u / w) * (u / w)) - .9; t += '<path d="M' + f(mx + u) + ' ' + f(yt) + ' L' + f(mx + u * 1.02) + ' ' + f(yb) + '" stroke="#bdb3a4" stroke-width=".45"/>'; } });
    if (fc.braces) { var bc = typeof fc.braces === "string" ? fc.braces : "#9fb3c2", yb2 = (top + bot) / 2 + .2;
      t += '<path d="M' + f(mx - w + .8) + ' ' + f(yb2 - .2) + ' Q' + f(mx) + ' ' + f(yb2 + .8) + ' ' + f(mx + w - .8) + ' ' + f(yb2 - .2) + '" stroke="#8d99a3" stroke-width=".45" fill="none"/>';
      [-3.8, -2.25, -.75, .75, 2.25, 3.8].forEach(function (u) { if (Math.abs(u) < w - 1) { var yy = yb2 + .5 * (1 - (u / w) * (u / w)) - .35; t += '<rect x="' + f(mx + u - .55) + '" y="' + f(yy - .5) + '" width="1.1" height="1" rx=".2" fill="#dfe5ea" stroke="' + bc + '" stroke-width=".35"/>'; } }); }
    return t;
  };
  var M = {
    neutral: lips([mx - 5.2, my + .1], [mx + 5.2, my - .1], my + .9, my - 2.1, my + 4) + '<path d="M' + f(mx - 5.2) + ' ' + f(my + .1) + ' Q' + f(mx - 2) + ' ' + f(my + .6) + ' ' + f(mx) + ' ' + f(my + .9) + ' Q' + f(mx + 2) + ' ' + f(my + .6) + ' ' + f(mx + 5.2) + ' ' + f(my - .1) + '" stroke="' + INK + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
    smile: lips([mx - 6, my - 1.3], [mx + 6, my - 1.5], my + 3, my - 2.5, my + 5.6) + '<path d="M' + f(mx - 6) + ' ' + f(my - 1.3) + ' Q' + f(mx) + ' ' + f(my + 3.6) + ' ' + f(mx + 6) + ' ' + f(my - 1.5) + '" stroke="' + INK + '" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M' + f(mx - 7.1) + ' ' + f(my - 2.4) + ' q.6 1 1.3 1.2 M' + f(mx + 7.1) + ' ' + f(my - 2.6) + ' q-.6 1 -1.3 1.2" stroke="' + INK + '" stroke-width="1" fill="none"/>',
    grin: '<path d="M' + f(mx - 7) + ' ' + f(my - 1.8) + ' Q' + f(mx - 3.5) + ' ' + f(my - 4.2) + ' ' + f(mx - 1.4) + ' ' + f(my - 3.8) + ' Q' + f(mx) + ' ' + f(my - 3.1) + ' ' + f(mx + 1.4) + ' ' + f(my - 3.8) + ' Q' + f(mx + 3.5) + ' ' + f(my - 4.2) + ' ' + f(mx + 7) + ' ' + f(my - 2) + ' Q' + f(mx) + ' ' + f(my - 1) + ' ' + f(mx - 7) + ' ' + f(my - 1.8) + ' Z" fill="' + LC + '"/>' +
      '<path d="M' + f(mx - 7) + ' ' + f(my - 1.8) + ' Q' + f(mx) + ' ' + f(my - 1) + ' ' + f(mx + 7) + ' ' + f(my - 2) + ' Q' + f(mx) + ' ' + f(my + 7.6) + ' ' + f(mx - 7) + ' ' + f(my - 1.8) + ' Z" fill="#4e2019"/>' +
      '<ellipse cx="' + f(mx) + '" cy="' + f(my + 4.6) + '" rx="3.6" ry="1.5" fill="#b8545c" opacity=".8"/>' + teeth(my - 1.2, my + 2.4, 6.4) +
      '<path d="M' + f(mx - 7) + ' ' + f(my - 1.8) + ' Q' + f(mx) + ' ' + f(my - 1) + ' ' + f(mx + 7) + ' ' + f(my - 2) + ' Q' + f(mx) + ' ' + f(my + 7.6) + ' ' + f(mx - 7) + ' ' + f(my - 1.8) + ' Z" fill="none" stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M' + f(mx - 6.6) + ' ' + f(my - .8) + ' Q' + f(mx) + ' ' + f(my + 8.4) + ' ' + f(mx + 6.6) + ' ' + f(my - 1) + ' Q' + f(mx + 3) + ' ' + f(my + 10.2) + ' ' + f(mx) + ' ' + f(my + 10.2) + ' Q' + f(mx - 3) + ' ' + f(my + 10.2) + ' ' + f(mx - 6.6) + ' ' + f(my - .8) + ' Z" fill="' + LC + '" opacity=".92"/>' +
      '<ellipse cx="' + f(mx + .4) + '" cy="' + f(my + 9) + '" rx="1.8" ry=".55" fill="#fff" opacity=".3"/><path d="M' + f(mx - 2.6) + ' ' + f(my + 11.5) + ' Q' + f(mx) + ' ' + f(my + 12.3) + ' ' + f(mx + 2.6) + ' ' + f(my + 11.5) + '" stroke="' + c.skinD + '" stroke-width="1.1" fill="none" opacity=".8"/>',
    // clenched teeth, the corners dragged down and out: real pain (with eyes 0 the lids squeeze and the brow knots)
    pain: '<path d="M' + f(mx - 7) + ' ' + f(my + 3.6) + ' Q' + f(mx - 6.6) + ' ' + f(my - 1.4) + ' ' + f(mx - 2) + ' ' + f(my - 2.4) + ' Q' + f(mx) + ' ' + f(my - 1.6) + ' ' + f(mx + 2) + ' ' + f(my - 2.4) + ' Q' + f(mx + 6.6) + ' ' + f(my - 1.4) + ' ' + f(mx + 7) + ' ' + f(my + 3.6) + ' Q' + f(mx + 4) + ' ' + f(my + 5.6) + ' ' + f(mx) + ' ' + f(my + 5.2) + ' Q' + f(mx - 4) + ' ' + f(my + 5.6) + ' ' + f(mx - 7) + ' ' + f(my + 3.6) + ' Z" fill="#4e2019" stroke="' + LC + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      teeth(my - .3, my + 2.2, 5.6) + '<path d="M' + f(mx - 5.4) + ' ' + f(my + 2.1) + ' Q' + f(mx) + ' ' + f(my + 2.9) + ' ' + f(mx + 5.4) + ' ' + f(my + 2.1) + ' L' + f(mx + 5) + ' ' + f(my + 3.8) + ' Q' + f(mx) + ' ' + f(my + 4.8) + ' ' + f(mx - 5) + ' ' + f(my + 3.8) + ' Z" fill="#f1ece0"/>' + [-3.4, -1.7, 0, 1.7, 3.4].map(function (u) { return '<path d="M' + f(mx + u) + ' ' + f(my + 2.4) + ' v1.8" stroke="#bdb3a4" stroke-width=".45"/>'; }).join("") +
      '<path d="M' + f(mx - 5.6) + ' ' + f(my + 2) + ' Q' + f(mx) + ' ' + f(my + 2.8) + ' ' + f(mx + 5.6) + ' ' + f(my + 2) + '" stroke="#5a2a22" stroke-width=".9" fill="none"/><path d="M' + f(mx - 7.8) + ' ' + f(my + 3.8) + ' Q' + f(mx - 7.4) + ' ' + f(my - 2.2) + ' ' + f(mx - 2) + ' ' + f(my - 3.6) + ' Q' + f(mx) + ' ' + f(my - 2.8) + ' ' + f(mx + 2) + ' ' + f(my - 3.6) + ' Q' + f(mx + 7.4) + ' ' + f(my - 2.2) + ' ' + f(mx + 7.8) + ' ' + f(my + 3.8) + ' Q' + f(mx) + ' ' + f(my + 8.4) + ' ' + f(mx - 7.8) + ' ' + f(my + 3.8) + ' Z" fill="none" stroke="' + INK + '" stroke-width="1"/>' +
      [-1, 1].map(function (sd) { return '<path d="M' + f(nx + sd * 4.6) + ' 6.8 Q' + f(mx + sd * 9.6) + ' ' + f(my - 4) + ' ' + f(mx + sd * 9.4) + ' ' + f(my + 4) + '" stroke="' + c.skinD + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>'; }).join("") +
      '<path d="M' + f(nx - 1.5) + ' -9.6 q.6 1.6 .2 3 M' + f(nx + 1.5) + ' -9.6 q-.6 1.6 -.2 3 M' + f(nx - 4) + ' -14.4 q4 -1.6 8 0" stroke="' + c.skinD + '" stroke-width="1.1" fill="none" stroke-linecap="round"/>' +
      [-1, 1].map(function (sd) { var ex = X(sd * 7.6) + sd * 4.6; return pLine([[ex, -1.8], [ex + sd * 3, -3.4]], c.skinD, .9) + pLine([[ex + sd * .2, -.9], [ex + sd * 3.2, -.9]], c.skinD, .9) + pLine([[ex, 0], [ex + sd * 2.8, 1.5]], c.skinD, .9) + pLine([[ex - sd * 7.6, 1.9], [ex - sd * 3.4, 3], [ex - sd * .4, 2]], c.skinD, .9); }).join(""),
    open: '<ellipse cx="' + f(mx) + '" cy="' + f(my + 1.5) + '" rx="4.2" ry="3.2" fill="#5a2a22" stroke="' + INK + '" stroke-width="1.6"/><path d="M' + f(mx - 2.6) + ' ' + f(my + 3.5) + ' q2.6 -1.6 5.2 0" fill="' + PSN.lip + '"/>',
    o: '<ellipse cx="' + f(mx) + '" cy="' + f(my + 1.6) + '" rx="2.6" ry="3.4" fill="#5a2a22" stroke="' + INK + '" stroke-width="1.6"/>',
    frown: '<path d="M' + f(mx - 5) + ' ' + f(my + 1.6) + ' Q' + f(mx) + ' ' + f(my - 2) + ' ' + f(mx + 5) + ' ' + f(my + 1.4) + '" stroke="' + INK + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
    scream: '<path d="M' + f(mx - 6.6) + ' ' + f(my - 3) + ' Q' + f(mx) + ' ' + f(my - 5.4) + ' ' + f(mx + 6.6) + ' ' + f(my - 3) + ' Q' + f(mx + 7) + ' ' + f(my + 8.4) + ' ' + f(mx) + ' ' + f(my + 9.6) + ' Q' + f(mx - 7) + ' ' + f(my + 8.4) + ' ' + f(mx - 6.6) + ' ' + f(my - 3) + ' Z" fill="#4a1a16" stroke="' + INK + '" stroke-width="1.5"/><path d="M' + f(mx - 5.6) + ' ' + f(my - 2.8) + ' Q' + f(mx) + ' ' + f(my - 4.6) + ' ' + f(mx + 5.6) + ' ' + f(my - 2.8) + ' L' + f(mx + 5) + ' ' + f(my - .4) + ' Q' + f(mx) + ' ' + f(my - 1.6) + ' ' + f(mx - 5) + ' ' + f(my - .4) + ' Z" fill="#fff"/><path d="M' + f(mx - 4.4) + ' ' + f(my + 6.4) + ' Q' + f(mx) + ' ' + f(my + 2.4) + ' ' + f(mx + 4.4) + ' ' + f(my + 6.4) + ' Q' + f(mx) + ' ' + f(my + 10) + ' ' + f(mx - 4.4) + ' ' + f(my + 6.4) + ' Z" fill="#c9605a"/>',
    yawn: '<ellipse cx="' + f(mx) + '" cy="' + f(my + 2.8) + '" rx="5" ry="6.2" fill="#5a2a22" stroke="' + INK + '" stroke-width="1.7"/><path d="M' + f(mx - 3) + ' ' + f(my + 6.6) + ' q3 -2.2 6 0" fill="' + PSN.lip + '"/><path d="M' + f(mx - 3.4) + ' ' + f(my - 2) + ' h6.8" stroke="#fff" stroke-width="1.4"/>'
  };
  if (mo === "laugh") M.laugh =   // a real laugh: the jaw dropped, the upper teeth, the tongue, the folds from the nose
      '<path d="M' + f(mx - 8.6) + ' ' + f(my - 3) + ' Q' + f(mx - 3.8) + ' ' + f(my - 5.8) + ' ' + f(mx - 1.4) + ' ' + f(my - 5.2) + ' Q' + f(mx) + ' ' + f(my - 4.6) + ' ' + f(mx + 1.4) + ' ' + f(my - 5.2) + ' Q' + f(mx + 3.8) + ' ' + f(my - 5.8) + ' ' + f(mx + 8.6) + ' ' + f(my - 3.2) + ' C' + f(mx + 8.8) + ' ' + f(my + 6) + ' ' + f(mx + 4.4) + ' ' + f(my + 11.4) + ' ' + f(mx) + ' ' + f(my + 11.4) + ' C' + f(mx - 4.4) + ' ' + f(my + 11.4) + ' ' + f(mx - 8.8) + ' ' + f(my + 6) + ' ' + f(mx - 8.6) + ' ' + f(my - 3) + ' Z" fill="' + LC + '"/>' +
      '<path d="M' + f(mx - 7.8) + ' ' + f(my - 2.8) + ' Q' + f(mx) + ' ' + f(my - 4.6) + ' ' + f(mx + 7.8) + ' ' + f(my - 3) + ' C' + f(mx + 7.6) + ' ' + f(my + 4.8) + ' ' + f(mx + 3.8) + ' ' + f(my + 9.2) + ' ' + f(mx) + ' ' + f(my + 9.2) + ' C' + f(mx - 3.8) + ' ' + f(my + 9.2) + ' ' + f(mx - 7.6) + ' ' + f(my + 4.8) + ' ' + f(mx - 7.8) + ' ' + f(my - 2.8) + ' Z" fill="#43160f" stroke="' + INK + '" stroke-width="1.1"/>' +
      '<path d="M' + f(mx - 5) + ' ' + f(my + 6.6) + ' Q' + f(mx - 2.6) + ' ' + f(my + 2.8) + ' ' + f(mx) + ' ' + f(my + 4) + ' Q' + f(mx + 2.6) + ' ' + f(my + 2.8) + ' ' + f(mx + 5) + ' ' + f(my + 6.6) + ' Q' + f(mx) + ' ' + f(my + 10.4) + ' ' + f(mx - 5) + ' ' + f(my + 6.6) + ' Z" fill="#c4626b"/><path d="M' + f(mx) + ' ' + f(my + 4.6) + ' V' + f(my + 7.6) + '" stroke="#9c414c" stroke-width=".7"/>' + teeth(my - 2.3, my + 1.2, 7.4) +
      [-1, 1].map(function (sd) { return '<path d="M' + f(nx + sd * 4.9) + ' 7.6 Q' + f(mx + sd * 10.2) + ' ' + f(my - 4) + ' ' + f(mx + sd * 10.4) + ' ' + f(my + 3.4) + '" stroke="' + c.skinD + '" stroke-width="1.2" fill="none" opacity=".85" stroke-linecap="round"/>'; }).join("") + '<ellipse cx="' + f(mx + .5) + '" cy="' + f(my + 10.4) + '" rx="2" ry=".5" fill="#fff" opacity=".3"/>';
  if (mo === "talk") { var tj = clamp(fc.jaw || 0), tw2 = 5.3 - tj * .7, tb = my + .9 + 5.4 * tj;   // speaking: the lips part as far as jaw says
    M.talk = tj < .08 ? M.neutral : '<path d="M' + f(mx - tw2) + ' ' + f(my + .2) + ' Q' + f(mx - 3) + ' ' + f(my - 2.2 - tj * .5) + ' ' + f(mx - 1.2) + ' ' + f(my - 2.3 - tj * .5) + ' Q' + f(mx) + ' ' + f(my - 1.7 - tj * .5) + ' ' + f(mx + 1.2) + ' ' + f(my - 2.3 - tj * .5) + ' Q' + f(mx + 3) + ' ' + f(my - 2.2 - tj * .5) + ' ' + f(mx + tw2) + ' ' + f(my) + ' Q' + f(mx + 3.4) + ' ' + f(tb + 3.2) + ' ' + f(mx) + ' ' + f(tb + 3.2) + ' Q' + f(mx - 3.4) + ' ' + f(tb + 3.2) + ' ' + f(mx - tw2) + ' ' + f(my + .2) + ' Z" fill="' + LC + '"/>' +
      '<path d="M' + f(mx - tw2) + ' ' + f(my + .2) + ' Q' + f(mx) + ' ' + f(my - 1.2 * tj) + ' ' + f(mx + tw2) + ' ' + f(my) + ' Q' + f(mx + 2.8) + ' ' + f(tb + .6) + ' ' + f(mx) + ' ' + f(tb + .6) + ' Q' + f(mx - 2.8) + ' ' + f(tb + .6) + ' ' + f(mx - tw2) + ' ' + f(my + .2) + ' Z" fill="#4e2019" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>' + (tj > .3 ? '<path d="M' + f(mx - 3.4) + ' ' + f(my + .1) + ' Q' + f(mx) + ' ' + f(my - .7) + ' ' + f(mx + 3.4) + ' ' + f(my) + ' L' + f(mx + 2.8) + ' ' + f(my + 1.6) + ' Q' + f(mx) + ' ' + f(my + 2) + ' ' + f(mx - 2.8) + ' ' + f(my + 1.6) + ' Z" fill="#fbf8f1"/>' : "") + '<path d="M' + f(mx - 2.4) + ' ' + f(tb + 4.6) + ' Q' + f(mx) + ' ' + f(tb + 5.4) + ' ' + f(mx + 2.4) + ' ' + f(tb + 4.6) + '" stroke="' + c.skinD + '" stroke-width="1.1" fill="none" opacity=".8"/>'; }
  g += M[mo] || M.neutral;
  if (KID) g = gM + G("translate(" + f(mx) + " " + (my + .6) + ") scale(.84) translate(" + f(-mx) + " " + (-my) + ")", g);
  if (fc.moustache) {   // a full moustache: two wings from under the nose, tapering past the corners of the mouth, combed down
    var ml = mo === "laugh" ? -2.4 : mo === "smile" || mo === "grin" ? -.9 : 0, MW = function (sd) { return [[mx, 11 + ml * .3], [mx + sd * 3.4, 10.2 + ml * .4], [mx + sd * 6.6, 11.6 + ml * .8], [mx + sd * 9.2, 14.8 + ml], [mx + sd * 6.4, 14.6 + ml * .8], [mx + sd * 3, 14 + ml * .6], [mx, 13.6 + ml * .4]]; };
    [-1, 1].forEach(function (sd) { g += '<path d="' + pPath(MW(sd), true) + '" fill="' + c.hair + '" stroke="' + INK + '" stroke-width=".8" stroke-linejoin="round"/>'; for (var q = 0; q < 6; q++) g += pLine([[mx + sd * (.8 + q * 1.3), 11 + ml * .4 + q * .12], [mx + sd * (1.6 + q * 1.45), 13.6 + ml * .6 + q * .14]], q % 2 ? c.hairL : INK, .55, ' opacity=".75"'); });
  }  if (FEM) g += '<ellipse cx="' + f(X(-10.5)) + '" cy="8" rx="3.6" ry="2" fill="' + c.lip + '" opacity=".16"/><ellipse cx="' + f(X(10.5)) + '" cy="8" rx="3.6" ry="2" fill="' + c.lip + '" opacity=".16"/>';
  // modelling: the cheekbones' shadow, light on the near cheek, a lit chin, the chin's crease; face.stubble darkens the beard area
  g += '<ellipse cx="' + f(X(13.2)) + '" cy="9" rx="2.8" ry="5.6" transform="rotate(-12 ' + f(X(13.2)) + ' 9)" fill="' + c.skinD + '" opacity=".2"/>';
  g += '<ellipse cx="' + f(X(-10)) + '" cy="3.5" rx="3.6" ry="2.4" fill="' + c.skinL + '" opacity=".35"/><ellipse cx="' + f(X(0)) + '" cy="22.4" rx="3.4" ry="1.3" fill="' + c.skinL + '" opacity=".35"/>';
  if (KID) g += [-1, 1].map(function (sd) { return '<ellipse cx="' + f(X(sd * 11)) + '" cy="8.6" rx="4.2" ry="2.7" fill="#e2706c" opacity=".3"/>'; }).join("");
  if (OLD) {   // the lines of age: across the forehead, between the brows, beside and under the eyes, down from the nose and the mouth, along the jaw
    var OA = FEM ? .62 : 1, WL = function (p, w, op) { g += pLine(p, c.skinD, w || .8, ' opacity="' + ((op || .7) * OA).toFixed(2) + '"'); };
    WL([[X(-9), -14.6], [X(-4), -15.8], [X(3), -15.2], [X(9), -15]], .8, .7); WL([[X(-7.4), -17.8], [X(-2), -18.8], [X(6.6), -18.2]], .75, .6); if (!FEM) WL([[X(-6), -21], [X(0), -21.8], [X(6), -21.2]], .7, .5); WL([[X(-1.7), -9.6], [X(-1.4), -5.8]], .8, .6); WL([[X(1.8), -9.4], [X(1.5), -6]], .8, .6);
    [-1, 1].forEach(function (sd) { var ex = X(sd * 7.6);
      WL([[ex + sd * 5.2, -2.6], [ex + sd * 8.2, -4.8]], .75, .75); WL([[ex + sd * 5.5, -1.2], [ex + sd * 8.8, -1.6]], .75, .75); WL([[ex + sd * 5.1, .2], [ex + sd * 8, 2]], .75, .7);
      g += '<path d="M' + f(ex - sd * 3.4) + ' 2.4 Q' + f(ex + sd * .4) + ' 5.4 ' + f(ex + sd * 4.6) + ' 2.2" stroke="' + c.skinD + '" stroke-width="1.05" fill="none" opacity="' + (.75 * OA).toFixed(2) + '" stroke-linecap="round"/><path d="M' + f(ex - sd * 2.2) + ' 4.6 Q' + f(ex + sd * .8) + ' 6.6 ' + f(ex + sd * 4) + ' 4.4" stroke="' + c.skinD + '" stroke-width=".7" fill="none" opacity="' + (.5 * OA).toFixed(2) + '" stroke-linecap="round"/>' +
        '<path d="M' + f(nx + sd * 4.9) + ' 7.6 Q' + f(mx + sd * 8.8) + ' ' + f(my - 3) + ' ' + f(mx + sd * 8.6) + ' ' + f(my + 2.4) + '" stroke="' + c.skinD + '" stroke-width="1.25" fill="none" opacity="' + (.85 * OA).toFixed(2) + '" stroke-linecap="round"/><path d="M' + f(mx + sd * 7) + ' ' + f(my + 3.2) + ' Q' + f(mx + sd * 8) + ' ' + f(my + 5.4) + ' ' + f(mx + sd * 6.8) + ' ' + f(my + 7.6) + '" stroke="' + c.skinD + '" stroke-width=".95" fill="none" opacity="' + (.7 * OA).toFixed(2) + '" stroke-linecap="round"/>' +
        '<path d="' + pPath([[X(sd * 13.4), 5], [X(sd * 14.6), 10], [X(sd * 11.6), 15.4], [X(sd * 10.6), 10]], true) + '" fill="' + c.skinD + '" opacity="' + (.22 * OA).toFixed(2) + '"/>'; });
  }
  if (fc.glasses) {   // spectacles: two rounded frames, the bridge, the arms back to the ears, a gleam on each glass
    var GC = typeof fc.glasses === "string" ? fc.glasses : "#2b2320";
    [-1, 1].forEach(function (sd) { var gx = X(sd * 7.7), gw = sd * tr > 0 ? 5.7 : 6.2, gd = 'M' + f(gx - gw) + ' -4.6 Q' + f(gx - gw) + ' -6.4 ' + f(gx - gw + 1.9) + ' -6.5 H' + f(gx + gw - 1.9) + ' Q' + f(gx + gw) + ' -6.4 ' + f(gx + gw) + ' -4.6 V.8 Q' + f(gx + gw - .4) + ' 4.2 ' + f(gx + gw - 3.2) + ' 4.3 H' + f(gx - gw + 3.2) + ' Q' + f(gx - gw + .4) + ' 4.2 ' + f(gx - gw) + ' .8 Z';
      g += '<path d="' + gd + '" fill="#eaf4f8" fill-opacity=".2" stroke="' + INK + '" stroke-width="2.1"/><path d="' + gd + '" fill="none" stroke="' + GC + '" stroke-width="1.5"/><path d="M' + f(gx - gw + 1.8) + ' 1.4 L' + f(gx - gw + 5.6) + ' -4.8 M' + f(gx - gw + 3.8) + ' 2 L' + f(gx - gw + 6.6) + ' -2.6" stroke="#fff" stroke-width=".9" opacity=".7" stroke-linecap="round"/>' + pLine([[gx + sd * gw, -4], [sd * 18.6, -5.2]], INK, 2) + pLine([[gx + sd * gw, -4], [sd * 18.6, -5.2]], GC, 1.2); });
    g += '<path d="M' + f(X(-1.6)) + ' -3.6 Q' + f(X(0)) + ' -5 ' + f(X(1.6)) + ' -3.6" stroke="' + INK + '" stroke-width="2.1" fill="none"/><path d="M' + f(X(-1.6)) + ' -3.6 Q' + f(X(0)) + ' -5 ' + f(X(1.6)) + ' -3.6" stroke="' + GC + '" stroke-width="1.3" fill="none"/>';
  }
  if (fc.stubble) g += '<path d="' + pPath([[-17.4, 3], [X(-9), 6.5], [X(-5.5), 11.8], [X(0), 11], [X(5.5), 11.8], [X(9), 6.5], [17.4, 3], [16.2, 11], [12.3, 18.6], [6, 24.3], [0, 26.1], [-6, 24.3], [-12.3, 18.6], [-16.2, 11]], true) + '" fill="#3c2c22" opacity=".14"/>';
  g += '<path d="M' + f(X(-3)) + ' 22.8 Q' + f(X(0)) + ' 24 ' + f(X(3)) + ' 22.8" stroke="' + c.skinD + '" stroke-width="1" fill="none"/>';
  if (fc.mask) g += pMask(fc.mask, X);
  g += pHat(o._of && o._of.hat, c, false);
  return G("translate(" + f(hc[0]) + " " + f(hc[1]) + ") rotate(" + f(rot) + ") scale(" + f(s) + ")", g);
}
// ── age: "baby": a real baby's head (a high round skull, full cheeks, big low-set eyes, a button nose, fine wispy hair), front and
//  profile, in head units (about 52 tall). Same o.face as the grown-ups: eyes, look, brows, mouth; mouth "cry" and tears: true added.
function pWisps(list, c) { return list.map(function (q, i) { return '<path d="' + pPath(q, false) + '" stroke="' + (i % 3 ? c.hair : c.hairL) + '" stroke-width="' + (i % 2 ? .8 : 1.2) + '" fill="none" stroke-linecap="round"/>'; }).join(""); }
function pBabyEye(cx, cy, w, eo, look, sd, c) {
  if (eo < .15) return '<path d="M' + f(cx - w) + ' ' + f(cy) + ' Q' + f(cx) + ' ' + f(cy + 2.4) + ' ' + f(cx + w) + ' ' + f(cy) + '" stroke="' + INK + '" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
  var h = 4.5 * eo, id = "be" + (++CLIPN), d = "M" + f(cx - w) + " " + f(cy + .5) + " Q" + f(cx - w * .3) + " " + f(cy - h * 1.35) + " " + f(cx + w) + " " + f(cy) + " Q" + f(cx) + " " + f(cy + h * 1.15) + " " + f(cx - w) + " " + f(cy + .5) + " Z", ix = cx + look[0] * 1.2, iy = cy - .2 + look[1] * 1;
  return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><path d="' + d + '" fill="#fffdf8"/><g clip-path="url(#' + id + ')"><circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="3.2" fill="#5b3a22" stroke="#2c180b" stroke-width=".7"/><circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="1.5" fill="#140c07"/><path d="M' + f(cx - 5) + ' ' + f(cy - h) + ' h10 v1.6 h-10 z" fill="#7a5a48" opacity=".35"/><circle cx="' + f(ix - 1) + '" cy="' + f(iy - 1.1) + '" r=".95" fill="#fff"/><circle cx="' + f(ix + 1) + '" cy="' + f(iy + 1) + '" r=".45" fill="#fff"/></g>' +
    '<path d="M' + f(cx - w) + ' ' + f(cy + .5) + ' Q' + f(cx - w * .3) + ' ' + f(cy - h * 1.35) + ' ' + f(cx + w) + ' ' + f(cy) + '" stroke="' + INK + '" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
    '<path d="M' + f(cx - w * .8) + ' ' + f(cy + h * .75) + ' Q' + f(cx) + ' ' + f(cy + h * 1.15) + ' ' + f(cx + w * .8) + ' ' + f(cy + h * .6) + '" stroke="' + c.skinD + '" stroke-width=".7" fill="none"/>';
}
function pTear(x, y) { return '<path d="M' + f(x) + ' ' + f(y) + ' c-2.4 4 -2.4 6.6 0 7 c2.4 -.4 2.4 -3 0 -7 z" fill="#cfe8f6" stroke="#4a6f8a" stroke-width=".7"/>'; }
function pBabyFront(fc, c, tr) {
  var X = function (u) { return u + tr * 4; }, eo = fc.eyes == null ? 1 : fc.eyes, lk = fc.look || [0, 0], mo = fc.mouth || "neutral", g = "";
  [-1, 1].forEach(function (sd) { g += '<path d="' + pPath([[sd * 20, -1], [sd * 25, -2.5], [sd * 26.4, 3], [sd * 23.6, 9], [sd * 19.6, 9.4]], true) + '" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="1.7"/>' + pLine([[sd * 21.4, 1.2], [sd * 24, 1.4], [sd * 23, 6]], c.skinD, 1); });
  g += '<path d="' + pPath([[0, -28.6], [13, -26.6], [20.6, -17], [21.4, -4], [21.6, 7], [18.6, 16.6], [10.6, 23.4], [0, 25.4], [-10.6, 23.4], [-18.6, 16.6], [-21.6, 7], [-21.4, -4], [-20.6, -17], [-13, -26.6]], true) + '" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="2.1"/>';
  g += '<path d="M12 -20 C20 -10 19 12 7 23 C16 20 21 12 20.6 2 C21 -8 19 -16 12 -20 Z" fill="' + c.skinD + '" opacity=".35"/><ellipse cx="' + f(X(-12)) + '" cy="10" rx="5.6" ry="4.4" fill="#e98f7e" opacity=".38"/><ellipse cx="' + f(X(12)) + '" cy="10" rx="5.6" ry="4.4" fill="#e98f7e" opacity=".38"/>';
  // fine hair: a thin cap over the crown and wisps combed from a whorl down on the forehead
  g += '<path d="' + pPath([[-20.8, -8], [-20.4, -18], [-13, -27.6], [0, -30.4], [13, -27.8], [20.4, -18], [20.8, -8], [17, -14.6], [X(8), -21.5], [X(0), -20.6], [X(-8), -22], [-17, -14.4]], true) + '" fill="' + c.hair + '" opacity=".78"/>';
  var ws = []; for (var i = 0; i < 26; i++) { var a = -1 + 2 * i / 25; ws.push([[a * 6 + 2, -29.6], [a * 15, -26 + Math.abs(a) * 3], [a * 19.6, -19.5 + Math.abs(a) * 9 + (i % 5) * 1.1]]); } g += pWisps(ws, c) + pWisps([[[-3, -29], [-5, -34], [-1, -36.4]], [[2, -29.6], [3, -35], [7, -36]], [[5, -29], [9, -33], [12, -32.4]]], c);
  var bv = { neutral: [0, 0], raised: [-2.4, 0], worried: [-1, -2], angry: [.8, 1.8] }[fc.brows || "neutral"] || [0, 0];
  [-1, 1].forEach(function (sd) { g += '<path d="' + pPath([[X(sd * 5.4), -5.4 + bv[0] + bv[1]], [X(sd * 9), -7.6 + bv[0]], [X(sd * 13.2), -5.6 + bv[0]]], false) + '" stroke="' + c.hairL + '" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".8"/>'; g += pBabyEye(X(sd * 9), 1.4, 4.3, eo, lk, sd, c); });
  g += '<path d="M' + f(X(-2.6)) + ' 9.4 Q' + f(X(-3.4)) + ' 11.8 ' + f(X(-1.2)) + ' 11.6 M' + f(X(2.6)) + ' 9.4 Q' + f(X(3.4)) + ' 11.8 ' + f(X(1.2)) + ' 11.6" stroke="' + c.skinD + '" stroke-width="1.2" fill="none" stroke-linecap="round"/><ellipse cx="' + f(X(-.4)) + '" cy="8.8" rx="1.8" ry="1.3" fill="#fff" opacity=".4"/>';
  var mx = X(0), my = 16.6;
  if (mo === "cry" || mo === "open" || mo === "yawn") g += '<path d="' + pPath([[mx - 6.4, my + 2.6], [mx - 3.6, my - 2.8], [mx, my - 2.2], [mx + 3.6, my - 2.8], [mx + 6.4, my + 2.6], [mx + 3, my + 5.2], [mx - 3, my + 5.2]], true) + '" fill="#6a2a26" stroke="' + INK + '" stroke-width="1.2"/><path d="' + pPath([[mx - 4, my + 4], [mx, my + 1.6], [mx + 4, my + 4], [mx, my + 5.2]], true) + '" fill="#d9777a"/>' + (mo === "cry" ? pLine([[mx - 9.4, my - 2], [mx - 10.4, my + 3]], c.skinD, 1.1) + pLine([[mx + 9.4, my - 2], [mx + 10.4, my + 3]], c.skinD, 1.1) : "");
  else if (mo === "smile" || mo === "grin") g += '<path d="M' + f(mx - 6) + ' ' + (my - 1) + ' Q' + f(mx) + ' ' + (my + 6.4) + ' ' + f(mx + 6) + ' ' + (my - 1) + ' Q' + f(mx) + ' ' + (my + 1) + ' ' + f(mx - 6) + ' ' + (my - 1) + ' Z" fill="#8a3a36" stroke="' + INK + '" stroke-width="1.2"/><path d="M' + f(mx - 2.2) + ' ' + (my + .1) + ' h4.4 v1.7 h-4.4 z" fill="#fff"/>';
  else g += '<path d="' + pPath([[mx - 4.4, my + (mo === "frown" ? 1.6 : 0)], [mx - 1.6, my - 1.5], [mx, my - .9], [mx + 1.6, my - 1.5], [mx + 4.4, my + (mo === "frown" ? 1.6 : 0)], [mx, my + 2.4]], true) + '" fill="#d98a80"/>' + '<path d="' + pPath([[mx - 4.4, my + (mo === "frown" ? 1.8 : 0)], [mx, my + (mo === "frown" ? -.4 : .7)], [mx + 4.4, my + (mo === "frown" ? 1.8 : 0)]], false) + '" stroke="#7a3a34" stroke-width="1" fill="none" stroke-linecap="round"/>';
  if (fc.tears) { var k = ((window.__t || 0) * .6) % 1; g += pTear(X(-11), 5.5 + k * 9) + pTear(X(11.4), 5.5 + ((k + .5) % 1) * 9); }
  return g;
}
function pBabySide(fc, c) {
  var eo = fc.eyes == null ? 1 : fc.eyes, lk = fc.look || [0, 0], mo = fc.mouth || "neutral", g = "";
  g += '<path d="' + pPath([[-25, -6], [-23, -19], [-11, -28.6], [4, -29.6], [15.6, -23.6], [20.4, -13], [20, -5], [19.4, -.6], [21, 4], [23.6, 7.8], [21, 9.8], [21.6, 12.6], [20.8, 14.8], [21.2, 17], [18.4, 21.6], [11, 24.8], [2, 23.6], [-4, 19], [-9, 14.6], [-17, 11.4], [-23, 4]], true) + '" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="2.1"/>';
  g += '<ellipse cx="9.6" cy="11.4" rx="6.4" ry="5.6" fill="#e98f7e" opacity=".36"/><path d="M-3 18 Q6 25 16 22" stroke="' + c.skinD + '" stroke-width="3.4" fill="none" opacity=".35"/>';
  g += '<path d="' + pPath([[-24.6, 2], [-25.4, -8], [-22.6, -20], [-11, -29.8], [4.6, -30.8], [14.6, -25.6], [16.8, -19.6], [9, -19.6], [2, -14], [-3, -7], [-8, -3], [-12, 6], [-19, 7]], true) + '" fill="' + c.hair + '" opacity=".78"/>';
  var ws = []; for (var i = 0; i < 24; i++) { var a = i / 23; ws.push([[-12 + (i % 3), -26 + (i % 2)], [-14 + a * 20, -26 + 14 * Math.pow(1 - a, 1.4)], [-22 + a * 38, 5 - a * 25 + (i % 4)]]); } g += pWisps(ws, c) + pWisps([[[-10, -29], [-14, -34], [-11, -36]], [[-4, -30], [-5, -35], [0, -36]], [[-20, 4], [-24, 9], [-22, 12]]], c);
  g += '<path d="' + pPath([[-3.4, -4], [-9.4, -5], [-10.4, 2.4], [-6.6, 8.6], [-3.4, 7]], true) + '" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="1.6"/>' + pLine([[-4.6, -2], [-8, -2], [-7.6, 3], [-5.4, 5.4]], c.skinD, 1.1);
  var bv = { raised: -2.2, worried: -1.4, angry: 1 }[fc.brows] || 0;
  g += '<path d="' + pPath([[10.6, -5 + bv], [14, -7.4 + bv * 1.2], [18, -6 + bv]], false) + '" stroke="' + c.hairL + '" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".85"/>' + pBabyEye(14.4, 1, 3.6, eo, lk, -1, c);
  g += '<path d="M19.4 8.8 Q18 7.4 18.4 9.8" stroke="' + c.skinD + '" stroke-width="1.2" fill="none" stroke-linecap="round"/>';
  if (mo === "cry" || mo === "open" || mo === "yawn" || mo === "o") g += '<path d="' + pPath([[21.6, 12.6], [16, 13.4], [14, 17], [17, 19.4], [21, 17.4]], true) + '" fill="#6a2a26" stroke="' + INK + '" stroke-width="1.1"/>';
  else g += '<path d="M' + (mo === "smile" || mo === "grin" ? '14.6 12.8 Q17 16.4 21 14.8' : mo === "frown" ? '15.6 16.4 Q18 14 21 14.8' : '16.4 14.8 Q18.6 15.2 21 14.8') + '" stroke="#7a3a34" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
  if (fc.tears) { var k = ((window.__t || 0) * .6) % 1; g += pTear(13.4, 4.6 + k * 10); }
  return g;
}
// ── o.toon: the cartoon face (asked for as «كارتوني أكتر»): big oval eyes with a dark iris and two catchlights,
// thick rounded brows, a button nose, a plain mouth line or an open D-shaped grin with a band of teeth, pink cheeks. Same
// head units as pHead (head 52 tall, eyes on y 0, mouth on y 15.5); X() shifts a feature for a three-quarter turn.
function pToonFace(fc, X, c, tr, FEM, st) {
  var EK = st === "line" || !st ? INK : FACE_INK, FL = st === "flat", g = "", eo = fc.eyes == null ? 1 : fc.eyes, look = fc.look || [0, 0], mo = fc.mouth || "neutral", br = fc.brows || "neutral";
  var sm = mo === "grin" ? 1 : mo === "smile" ? .55 : 0, IR = "#4a2e1e";
  var bv = { neutral: [0, 0], raised: [-2.8, 0], worried: [-1.2, -2.4], angry: [1.2, 2.6] }[br] || [0, 0];
  [-1, 1].forEach(function (sd) {   // brows: one thick rounded stroke each; worried lifts the inner end, angry drops it
    var cx = X(sd * 8), y = -9.6 + bv[0];
    g += '<path d="M' + f(cx - sd * 4.3) + ' ' + f(y + .9 + bv[1] * .7) + ' Q' + f(cx - sd * .4) + ' ' + f(y - 2.1) + ' ' + f(cx + sd * 4.4) + ' ' + f(y + .7 - bv[1] * .25) + '" stroke="' + c.hair + '" stroke-width="' + (FL ? (FEM ? 1.5 : 1.9) : FEM ? 2 : 2.7) + '" fill="none" stroke-linecap="round"/>';
  });
  [-1, 1].forEach(function (sd) {   // eyes
    var cx = X(sd * 7.8), cy = -.4, rx = sd * tr > 0 ? 3.1 : 3.6, ry = 4.4 * Math.min(eo, 1.2), bot = ry * (1 - sm * .38);
    if (eo < .15) { g += sm ? '<path d="M' + f(cx - rx) + ' ' + f(cy + 1) + ' Q' + f(cx) + ' ' + f(cy - 3.2) + ' ' + f(cx + rx) + ' ' + f(cy + 1) + '" stroke="' + EK + '" stroke-width="1.9" fill="none" stroke-linecap="round"/>'
                                : '<path d="M' + f(cx - rx) + ' ' + f(cy) + ' Q' + f(cx) + ' ' + f(cy + 2.6) + ' ' + f(cx + rx) + ' ' + f(cy) + '" stroke="' + EK + '" stroke-width="1.9" fill="none" stroke-linecap="round"/>'; return; }
    if (FL) {   // flat vector: a solid dark oval with one catchlight, the lid closing from the top
      var fx = cx + look[0] * .9 + tr * .5, fy = cy + .6 + look[1] * .8, frx = 2.15, fry = 2.75 * Math.min(eo, 1.15) * (1 - sm * .2);
      g += '<ellipse cx="' + f(fx) + '" cy="' + f(fy) + '" rx="' + f(frx) + '" ry="' + f(fry) + '" fill="#2a1a12"/><circle cx="' + f(fx - .7) + '" cy="' + f(fy - fry * .38) + '" r=".75" fill="#fff"/>';
      if (FEM) g += pLine([[fx + sd * frx * .8, fy - fry * .7], [fx + sd * (frx + 1.3), fy - fry * 1.05]], "#2a1a12", 1.1);
      return; }
    var d = 'M' + f(cx - rx) + ' ' + f(cy) + ' C' + f(cx - rx) + ' ' + f(cy - ry * 1.33) + ' ' + f(cx + rx) + ' ' + f(cy - ry * 1.33) + ' ' + f(cx + rx) + ' ' + f(cy) + ' C' + f(cx + rx) + ' ' + f(cy + bot * 1.33) + ' ' + f(cx - rx) + ' ' + f(cy + bot * 1.33) + ' ' + f(cx - rx) + ' ' + f(cy) + ' Z', id = "te" + (++CLIPN);
    var ix = cx + look[0] * 1.3 + tr * .8, iy = cy + .5 + look[1] * 1.2;
    g += '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><path d="' + d + '" fill="#fff"/><g clip-path="url(#' + id + ')">' +
      '<circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="3.2" fill="' + IR + '"/><circle cx="' + f(ix + .3) + '" cy="' + f(iy + .9) + '" r="2.1" fill="#7a5236" opacity=".6"/><circle cx="' + f(ix) + '" cy="' + f(iy) + '" r="1.7" fill="#120a06"/>' +
      '<circle cx="' + f(ix - 1.1) + '" cy="' + f(iy - 1.3) + '" r="1.25" fill="#fff"/><circle cx="' + f(ix + 1.2) + '" cy="' + f(iy + 1.1) + '" r=".5" fill="#fff"/>' +
      '<path d="M' + f(cx - rx - 1) + ' ' + f(cy - ry * 1.4) + ' H' + f(cx + rx + 1) + ' V' + f(cy - ry * .55) + ' Q' + f(cx) + ' ' + f(cy - ry * .75) + ' ' + f(cx - rx - 1) + ' ' + f(cy - ry * .5) + ' Z" fill="' + c.skinD + '" opacity=".18"/>' +
      (eo < .75 ? '<rect x="' + f(cx - rx - 1) + '" y="' + f(cy - ry * 1.5) + '" width="' + f(2 * rx + 2) + '" height="' + f(ry * 1.5 * (1 - eo / .75) + .3) + '" fill="' + c.skin + '"/>' : "") + '</g>' +
      '<path d="' + d + '" fill="none" stroke="' + EK + '" stroke-width="1.25"/>' +
      '<path d="M' + f(cx - rx - .3) + ' ' + f(cy + .2) + ' C' + f(cx - rx) + ' ' + f(cy - ry * 1.36) + ' ' + f(cx + rx) + ' ' + f(cy - ry * 1.36) + ' ' + f(cx + rx + .3) + ' ' + f(cy + .2) + '" stroke="' + EK + '" stroke-width="' + (FEM ? 2.4 : 2) + '" fill="none" stroke-linecap="round"/>';
    if (FEM) g += pLine([[cx + sd * rx * .95, cy - ry * .55], [cx + sd * (rx + 1.6), cy - ry * .95]], EK, 1.3) + pLine([[cx + sd * rx * .6, cy - ry * .95], [cx + sd * (rx * .6 + 1.1), cy - ry * 1.4]], EK, 1.2);
    if (sm > .3) g += '<path d="M' + f(cx - rx * .8) + ' ' + f(cy + bot + 1.3) + ' Q' + f(cx) + ' ' + f(cy + bot + .2) + ' ' + f(cx + rx * .8) + ' ' + f(cy + bot + 1.3) + '" stroke="' + c.skinD + '" stroke-width="1" fill="none" opacity=".7" stroke-linecap="round"/>';
  });
  var nx = X(tr * 2);   // a button nose: the lit tip and the curve under it (flat: one darker half-circle)
  if (FL) g += '<path d="M' + f(nx - 2.1) + ' 8.4 A2.1 1.9 0 0 0 ' + f(nx + 2.1) + ' 8.4 Z" fill="' + c.skinD + '" opacity=".75"/>'; else
  g += '<ellipse cx="' + f(nx + .3) + '" cy="8.4" rx="2.6" ry="1.9" fill="' + c.skinD + '" opacity=".25"/><ellipse cx="' + f(nx - .4) + '" cy="7.2" rx="1.2" ry=".85" fill="#fff" opacity=".5"/>' +
       '<path d="M' + f(nx - 2.2) + ' 9.6 Q' + f(nx) + ' 11.2 ' + f(nx + 2.2) + ' 9.6" stroke="' + c.skinD + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  var mx = X(tr * 1.5), my = 15.6, DK = "#6b2422", TG = "#e8747a";
  var dShape = function (w, top, dep) { return 'M' + f(mx - w) + ' ' + f(my + top) + ' Q' + f(mx) + ' ' + f(my + top + 1.6) + ' ' + f(mx + w) + ' ' + f(my + top) + ' Q' + f(mx + w * .8) + ' ' + f(my + dep) + ' ' + f(mx) + ' ' + f(my + dep) + ' Q' + f(mx - w * .8) + ' ' + f(my + dep) + ' ' + f(mx - w) + ' ' + f(my + top) + ' Z'; };
  var openM = function (w, top, dep, teeth) { var d = dShape(w, top, dep), id = "tm" + (++CLIPN), t = '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><path d="' + d + '" fill="' + DK + '"/><g clip-path="url(#' + id + ')">' +
      '<ellipse cx="' + f(mx) + '" cy="' + f(my + dep) + '" rx="' + f(w * .6) + '" ry="' + f((dep - top) * .42) + '" fill="' + TG + '"/>';
    if (teeth) { t += '<rect x="' + f(mx - w) + '" y="' + f(my + top - 2) + '" width="' + f(2 * w) + '" height="' + f(3.9) + '" fill="#fff"/>';
      for (var u = -w + 2.2; u < w - 1; u += 2.3) t += pLine([[mx + u, my + top], [mx + u, my + top + 1.9]], "#cfc6ba", .5);
      if (fc.braces) { var bc = typeof fc.braces === "string" ? fc.braces : "#7f93a3"; t += pLine([[mx - w + .6, my + top + .9], [mx + w - .6, my + top + .9]], "#7d8a94", .55);
        for (var v = -w + 1.6; v < w - 1; v += 2.3) t += '<rect x="' + f(mx + v - .6) + '" y="' + f(my + top + .3) + '" width="1.2" height="1.2" rx=".25" fill="#e4e9ee" stroke="' + bc + '" stroke-width=".4"/>'; } }
    return t + '</g><path d="' + d + '" fill="none" stroke="' + EK + '" stroke-width="1.6" stroke-linejoin="round"/>'; };
  var M = {
    neutral: '<path d="M' + f(mx - 3.6) + ' ' + f(my) + ' Q' + f(mx) + ' ' + f(my + 1.4) + ' ' + f(mx + 3.6) + ' ' + f(my) + '" stroke="' + EK + '" stroke-width="1.7" fill="none" stroke-linecap="round"/>',
    smile: '<path d="M' + f(mx - 6) + ' ' + f(my - 1.6) + ' Q' + f(mx) + ' ' + f(my + 4.6) + ' ' + f(mx + 6) + ' ' + f(my - 1.6) + '" stroke="' + EK + '" stroke-width="1.9" fill="none" stroke-linecap="round"/>' +
           pLine([[mx - 6.6, my - 2.4], [mx - 5.4, my - .9]], EK, 1.3) + pLine([[mx + 6.6, my - 2.4], [mx + 5.4, my - .9]], EK, 1.3),
    grin: openM(7, -2.2, 7.6, true), open: openM(3.8, -1.2, 5.2, false),
    o: '<ellipse cx="' + f(mx) + '" cy="' + f(my + 1.6) + '" rx="2.3" ry="2.9" fill="' + DK + '" stroke="' + EK + '" stroke-width="1.5"/>',
    frown: '<path d="M' + f(mx - 4.4) + ' ' + f(my + 1.8) + ' Q' + f(mx) + ' ' + f(my - 1.6) + ' ' + f(mx + 4.4) + ' ' + f(my + 1.8) + '" stroke="' + EK + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
    scream: openM(6.4, -3, 10, true),
    yawn: openM(4.6, -2.4, 9, false)
  };
  g += M[mo] || M.neutral;
  [-1, 1].forEach(function (sd) { g += '<ellipse cx="' + f(X(sd * 12)) + '" cy="8.6" rx="3.6" ry="2.2" fill="#f07c6c" opacity="' + (sm ? .34 : .22) + '"/>'; });
  return g;
}
function pHat(kind, c, side) {
  if (!kind) return "";
  var st = ' stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"';
  if (kind === "turban") {   // a Sa'idi turban: a long white cloth wound round and round, each turn crossing the last (front and side)
    var tb = side ? [[-24, -9], [-31, -20], [-29, -36], [-16, -47], [2, -49], [18, -43], [26, -31], [25, -19], [19, -13], [2, -13]] : [[-20, -12], [-28, -20], [-29, -33], [-20, -45], [0, -50], [20, -45], [29, -33], [28, -20], [20, -12], [0, -17]];
    var tf = side ? [[[-30, -18], [-8, -22], [22, -17]], [[-31, -26], [-6, -32], [25, -25]], [[-27, -36], [0, -41], [24, -34]], [[-28, -14], [-14, -30], [8, -47]], [[-18, -46], [4, -36], [25, -22]], [[-30, -30], [-16, -40], [-2, -48]]]
      : [[[-27, -17], [0, -26], [28, -21]], [[-29, -26], [2, -34], [28, -29]], [[-26, -38], [2, -42], [27, -37]], [[-27, -20], [-6, -34], [18, -46]], [[27, -19], [10, -33], [-14, -48]], [[-20, -44], [0, -38], [22, -43]]];
    var tid = "ktb" + (++CLIPN), tdd = pPath(tb, true);
    return '<path d="' + tdd + '" fill="' + c.hat + '"/><clipPath id="' + tid + '"><path d="' + tdd + '"/></clipPath><g clip-path="url(#' + tid + ')">' + tf.map(function (q, i) { return '<path d="' + pPath(q, false) + '" stroke="' + c.hatD + '" stroke-width="' + (i < 3 ? 2.6 : 1.4) + '" fill="none" stroke-linecap="round" opacity="' + (i < 3 ? .75 : .9) + '"/><path d="' + pPath(q.map(function (v) { return [v[0], v[1] - 2.6]; }), false) + '" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".9"/>'; }).join("") + '</g><path d="' + tdd + '" fill="none"' + st + '/>' +
      '<path d="' + pPath(side ? [[-22, -11], [-10, -14.5], [19, -14]] : [[-19, -13], [0, -18], [19, -13]], false) + '" stroke="' + c.hatD + '" stroke-width="2.6" fill="none" opacity=".8" stroke-linecap="round"/>'; }
  if (kind === "camauro") {   // the pope's red velvet cap, over the ears, a band of white fur along its edge
    var cf = side ? [[19, -22], [8, -19], [-1, -10], [-7, 4], [-10, 12], [-19, 11], [-25, -2], [-24, -20], [-14, -34], [2, -39], [15, -34]] : [[-20.5, 6], [-19, -6], [-14, -17], [0, -21], [14, -17], [19, -6], [20.5, 6], [23.5, -4], [22, -22], [13, -36], [0, -41], [-13, -36], [-22, -22], [-23.5, -4]];
    var ce = side ? [[19, -22], [8, -19], [-1, -10], [-7, 4], [-10, 12]] : [[-20.5, 6], [-19, -6], [-14, -17], [0, -21], [14, -17], [19, -6], [20.5, 6]];
    return '<path d="' + pPath(cf, true) + '" fill="' + c.hat + '"' + st + '/>' + (side ? [[[-20, 4], [-18, -16], [-6, -32]], [[-10, -2], [-6, -18], [6, -32]]] : [[[-20, -14], [-14, -28], [-5, -36]], [[19, -14], [15, -26], [9, -33]], [[2, -24], [3, -32], [1, -39]]]).map(function (q, i) { return '<path d="' + pPath(q, false) + '" stroke="' + (i % 2 ? c.hatD : "#d8605a") + '" stroke-width="' + (i % 2 ? 3 : 2) + '" fill="none" stroke-linecap="round" opacity=".7"/>'; }).join("") +
      '<path d="' + pPath(ce, false) + '" stroke="' + INK + '" stroke-width="6.4" fill="none" stroke-linecap="round"/><path d="' + pPath(ce, false) + '" stroke="#f4f1ea" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="' + pPath(ce, false) + '" stroke="#b9b2a6" stroke-width="3.4" stroke-dasharray=".8 1.7" fill="none"/>'; }
  if (kind === "bow") return side ? "" : '<path d="M-12 -32 C-20 -42 -31 -42 -30 -33 C-30 -25 -20 -26 -12 -32 Z M-12 -32 C-8 -44 3 -47 4 -38 C5 -30 -4 -28 -12 -32 Z" fill="' + c.hat + '"' + st + '/><path d="M-26 -36 C-22 -36 -18 -34 -14 -32 M0 -40 C-4 -38 -8 -35 -11 -32" stroke="' + c.hatD + '" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M-13 -31 L-20 -20 L-15 -21 Z M-11 -31 L-6 -20 L-4 -24 Z" fill="' + c.hat + '"' + st.replace('"2"', '"1.5"') + '/><circle cx="-12" cy="-32" r="3.1" fill="' + c.hatD + '"' + st.replace('"2"', '"1.5"') + '/>';   // a ribbon bow on a little girl's hair
  if (kind === "crown") return side   // a bride's crown on the scarf: a band, five leaves, stones
    ? '<path d="M-14 -30 Q2 -37 17 -27 L15 -34 L10 -33 L9 -41 L3 -35.5 L-1 -45 L-5 -36 L-11 -41 L-11 -34 L-16 -36 Z" fill="#e6c66a"' + st + '/><circle cx="-1" cy="-37" r="1.7" fill="#fff" stroke="#8f6a1e" stroke-width=".8"/><circle cx="9" cy="-34" r="1.3" fill="#bfe0f2" stroke="#8f6a1e" stroke-width=".7"/>'
    : '<path d="M-19 -27 Q0 -37 19 -27 L22 -37 L15 -34 L13 -42 L7 -36.5 L0 -48 L-7 -36.5 L-13 -42 L-15 -34 L-22 -37 Z" fill="#e6c66a"' + st + '/><path d="M-18 -28.6 Q0 -38 18 -28.6" stroke="#fff3c4" stroke-width="1.2" fill="none"/>' +
      [[0, -41, 2.2, "#bfe0f2"], [-12, -36.5, 1.5, "#fff"], [12, -36.5, 1.5, "#fff"], [-6, -34.4, 1.2, "#fff"], [6, -34.4, 1.2, "#fff"], [-19, -33, 1.2, "#bfe0f2"], [19, -33, 1.2, "#bfe0f2"]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + q[2] + '" fill="' + q[3] + '" stroke="#8f6a1e" stroke-width=".8"/>'; }).join("");
  if (kind === "helmet") return side   // a bicycle helmet: a ridged shell with vents, a chin strap
    ? '<path d="M-27 -17 C-30 -36 -12 -45 4 -44 C20 -43 29 -31 27 -19 C14 -23 -10 -23 -27 -17 Z" fill="' + c.hat + '"' + st + '/><path d="M-20 -27 C-8 -31 8 -31 22 -27 M-14 -36 C-4 -39 8 -39 17 -35" stroke="#2a2016" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M-23 -22 C-8 -27 12 -27 26 -22" stroke="' + c.hatD + '" stroke-width="1.6" fill="none"/><path d="M-6 -20 L-2 14 M8 -21 L0 14 M-2 14 Q6 22 13 22" stroke="#2a2016" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
    : '<path d="M-26 -17 C-27 -36 -14 -45 0 -45 C14 -45 27 -36 26 -17 C12 -23 -12 -23 -26 -17 Z" fill="' + c.hat + '"' + st + '/><path d="M-15 -26 L-12 -38 M-5 -27 L-4 -42 M5 -27 L4 -42 M15 -26 L12 -38" stroke="#2a2016" stroke-width="3.8" stroke-linecap="round"/><path d="M-24 -19 C-12 -25 12 -25 24 -19" stroke="' + c.hatD + '" stroke-width="1.6" fill="none"/><path d="M-22 -16 Q-21 14 -3 28 M22 -16 Q21 14 3 28" stroke="#2a2016" stroke-width="1.8" fill="none"/><rect x="-4" y="26" width="8" height="5" rx="1.6" fill="#2a2016"/>';
  if (kind === "hardhat") return side
    ? '<path d="M-24 -11 C-25 -30 -10 -39 2 -39 C16 -39 25 -28 23 -11 Z" fill="' + c.hat + '"' + st + '/><path d="M-27 -11 L30 -10" stroke="' + INK + '" stroke-width="4.2" stroke-linecap="round"/><path d="M-27 -11 L30 -10" stroke="' + c.hatD + '" stroke-width="2" stroke-linecap="round"/><path d="M-8 -37 C-2 -30 2 -20 3 -12" stroke="' + c.hatD + '" stroke-width="2.2" fill="none"/>'
    : '<path d="M-22 -13 C-23 -32 -12 -40 0 -40 C12 -40 23 -32 22 -13 Z" fill="' + c.hat + '"' + st + '/><ellipse cx="0" cy="-13" rx="27" ry="4.2" fill="' + c.hatD + '"' + st + '/><path d="M0 -40 V-15 M-9 -38 C-11 -30 -12 -22 -12 -15 M9 -38 C11 -30 12 -22 12 -15" stroke="' + c.hatD + '" stroke-width="1.8" fill="none"/>';
  if (kind === "cap") return side
    ? '<path d="M-22 -14 C-23 -30 -10 -36 2 -36 C14 -36 21 -28 20 -14 Z" fill="' + c.hat + '"' + st + '/><path d="M16 -15 Q28 -15 34 -11 Q26 -9 16 -11 Z" fill="' + c.hatD + '"' + st + '/>'
    : '<path d="M-20 -15 C-21 -31 -10 -37 0 -37 C10 -37 21 -31 20 -15 Z" fill="' + c.hat + '"' + st + '/><path d="M-19 -15 Q0 -9 19 -15 Q0 -12 -19 -15 Z" fill="' + c.hatD + '"' + st + '/><circle cx="0" cy="-36" r="1.8" fill="' + c.hatD + '"/>';
  if (kind === "pilot") return side
    ? '<path d="M-20 -18 L-24 -34 Q2 -42 24 -33 L20 -18 Z" fill="' + c.pants + '"' + st + '/><path d="M-20 -18 L20 -18 L20 -13 L-20 -13 Z" fill="#14161c"' + st + '/><path d="M14 -14 Q26 -14 31 -9 Q24 -8 14 -10 Z" fill="#14161c"' + st + '/><circle cx="12" cy="-27" r="2.6" fill="#d9a72e" stroke="' + INK + '" stroke-width="1"/>'
    : '<path d="M-19 -18 L-26 -35 Q0 -43 26 -35 L19 -18 Z" fill="' + c.pants + '"' + st + '/><path d="M-19 -18 L19 -18 L19 -12.5 L-19 -12.5 Z" fill="#14161c"' + st + '/><path d="M-17 -12.5 Q0 -6 17 -12.5 Z" fill="#14161c"' + st + '/><path d="M-4 -30 L0 -34 L4 -30 L0 -25 Z" fill="#d9a72e" stroke="' + INK + '" stroke-width="1"/><path d="M-12 -30 Q-6 -33 -4 -30 M12 -30 Q6 -33 4 -30" stroke="#d9a72e" stroke-width="1.6" fill="none"/>';
  if (kind === "bowler") return side
    ? '<path d="M-22 -15 C-24 -34 -11 -42 1 -42 C14 -42 23 -33 21 -15 Z" fill="' + c.hat + '"' + st + '/><path d="M-22.4 -20 Q0 -15 21.4 -20 L21 -14 Q0 -9 -22 -14 Z" fill="' + c.hatD + '"/><path d="M-30 -17 Q-26 -11 0 -11 Q26 -11 32 -16 Q30 -9 0 -8 Q-28 -8 -30 -17 Z" fill="' + c.hat + '"' + st + '/><path d="M-12 -37 C-16 -33 -18 -28 -18 -23" stroke="#fff" stroke-width="2" fill="none" opacity=".25" stroke-linecap="round"/>'
    : '<path d="M-21 -15 C-23 -35 -11 -43 0 -43 C11 -43 23 -35 21 -15 Z" fill="' + c.hat + '"' + st + '/><path d="M-21.6 -21 Q0 -14 21.6 -21 L21 -14 Q0 -8 -21 -14 Z" fill="' + c.hatD + '"/><path d="M-30 -18 Q-22 -11 0 -10 Q22 -11 30 -18 Q28 -8 0 -6 Q-28 -8 -30 -18 Z" fill="' + c.hat + '"' + st + '/><path d="M-12 -38 C-16 -33 -17 -28 -17 -23" stroke="#fff" stroke-width="2.2" fill="none" opacity=".25" stroke-linecap="round"/>';
  if (kind === "bobby") return side
    ? '<path d="M-22 -14 C-24 -34 -10 -50 1 -51 C13 -50 23 -34 21 -14 Z" fill="' + c.hat + '"' + st + '/><path d="M-25 -13 Q0 -8 30 -10 L30 -7 Q0 -4 -25 -10 Z" fill="' + c.hatD + '"' + st + '/><circle cx="1" cy="-52" r="2.6" fill="#cfd4d8" stroke="' + INK + '" stroke-width="1.2"/>'
    : '<path d="M-21 -14 C-23 -34 -11 -50 0 -51 C11 -50 23 -34 21 -14 Z" fill="' + c.hat + '"' + st + '/><path d="M-24 -14 Q0 -6 24 -14 L23 -9 Q0 -2 -23 -9 Z" fill="' + c.hatD + '"' + st + '/><path d="M0 -40 L2.4 -34 L8 -36 L5 -30.6 L9 -26 L2.8 -26 L0 -20 L-2.8 -26 L-9 -26 L-5 -30.6 L-8 -36 L-2.4 -34 Z" fill="#cfd4d8" stroke="' + INK + '" stroke-width="1"/><circle cx="0" cy="-52" r="2.8" fill="#cfd4d8" stroke="' + INK + '" stroke-width="1.2"/>';
  if (kind === "beanie") {   // a light knitted beanie: a soft dome to just above the brows, a folded ribbed cuff, knit ribs (added for «البطانية على الوش»)
    var rib = "", i;
    if (side) { for (i = -18; i <= 18; i += 4) rib += '<path d="M' + i + ' -12.5 L' + (i + .6) + ' -20.5" stroke="' + c.hatD + '" stroke-width="1.1"/>';
      for (i = -14; i <= 12; i += 5.5) rib += '<path d="M' + i + ' -21.5 Q' + (i + 1.5) + ' -31 ' + (i * .6 + 2) + ' -38" stroke="' + c.hatD + '" stroke-width=".9" fill="none" opacity=".8"/>';
      return '<path d="M-22 -13 C-25 -31 -10 -41 1 -41 C14 -41 22 -32 21 -13 Z" fill="' + c.hat + '"' + st + '/>' +
        '<path d="M-23 -12 L21.5 -12 L21 -21.5 L-22.6 -21.5 Z" fill="' + c.hatD + '"' + st + '/>' + rib + '<path d="M-20 -26 C-17 -35 -8 -39 2 -39" stroke="#fff" stroke-width="2.2" fill="none" opacity=".35" stroke-linecap="round"/>'; }
    for (i = -19; i <= 19; i += 3.8) rib += '<path d="M' + i + ' -11.6 L' + i + ' -20.4" stroke="' + c.hatD + '" stroke-width="1.1"/>';
    for (i = -15; i <= 15; i += 5) rib += '<path d="M' + i + ' -21.5 Q' + (i * 1.04) + ' -31 ' + (i * .55) + ' -38.5" stroke="' + c.hatD + '" stroke-width=".9" fill="none" opacity=".8"/>';
    return '<path d="M-21 -14 C-23 -33 -11 -42 0 -42 C11 -42 23 -33 21 -14 Z" fill="' + c.hat + '"' + st + '/>' +
      '<path d="M-21.6 -11 Q0 -8.4 21.6 -11 L21.2 -21.5 Q0 -18.8 -21.2 -21.5 Z" fill="' + c.hatD + '"' + st + '/>' + rib + '<path d="M-15 -27 C-12 -35 -6 -39 0 -40" stroke="#fff" stroke-width="2.2" fill="none" opacity=".35" stroke-linecap="round"/>';
  }
  return "";
}
// a mask on the face, front view (face.mask): "n95" a moulded cup with its nose clip, seam, texture and two straps; "surgical" three pleats and ear loops
function pMask(kind, X) {
  var st = ' stroke="' + INK + '" stroke-width="1.5" stroke-linejoin="round"', g = "";
  if (kind === "surgical") { var q = [[X(-14.5), 2.5], [X(0), -1.5], [X(14.5), 2.5], [X(15), 14], [X(9), 24.6], [X(0), 27.4], [X(-9), 24.6], [X(-15), 14]];
    g += '<path d="M' + f(X(-14)) + ' 4 Q-19 0 -18.6 -3 M' + f(X(14)) + ' 4 Q19 0 18.6 -3 M' + f(X(-14)) + ' 16 Q-19 10 -18.6 3 M' + f(X(14)) + ' 16 Q19 10 18.6 3" stroke="#f4f6f7" stroke-width="1.6" fill="none"/>';
    g += '<path d="' + pPath(q, true) + '" fill="#8fc0d6"' + st + '/>'; [6.5, 12, 17.5].forEach(function (y) { g += '<path d="M' + f(X(-14.4)) + ' ' + y + ' Q' + f(X(0)) + ' ' + (y + 2.4) + ' ' + f(X(14.4)) + ' ' + y + '" stroke="#5a90aa" stroke-width="1.1" fill="none"/><path d="M' + f(X(-14)) + ' ' + (y + 1.2) + ' Q' + f(X(0)) + ' ' + (y + 3.6) + ' ' + f(X(14)) + ' ' + (y + 1.2) + '" stroke="#fff" stroke-width=".8" fill="none" opacity=".6"/>'; });
    return g + '<path d="M' + f(X(-7)) + ' 2.4 Q' + f(X(0)) + ' -.6 ' + f(X(7)) + ' 2.4" stroke="#dfe9ee" stroke-width="1.6" fill="none"/>'; }
  var p = [[X(-14.6), 5], [X(-8), -.5], [X(-3), -4.5], [X(0), -5.6], [X(3), -4.5], [X(8), -.5], [X(14.6), 5], [X(16), 13], [X(11.6), 23], [X(0), 28.6], [X(-11.6), 23], [X(-16), 13]];
  g += '<path d="M' + f(X(-15)) + ' 6 Q-18.6 -2 -17.6 -16 M' + f(X(15)) + ' 6 Q18.6 -2 17.6 -16 M' + f(X(-15)) + ' 17 Q-18 17 -17.6 13 M' + f(X(15)) + ' 17 Q18 17 17.6 13" stroke="#e0b23c" stroke-width="2" fill="none"/>';
  g += '<path d="' + pPath(p, true) + '" fill="#f3f1ea"' + st + '/><path d="' + pPath([[X(4), 27.4], [X(11.6), 23], [X(16), 13], [X(14.6), 5], [X(11), 3], [X(11), 14]], true) + '" fill="#2a2016" opacity=".16"/>';
  for (var i = 0; i < 34; i++) { var a = i * 2.4, r = 12 * Math.sqrt(i / 34); g += '<circle cx="' + f(X(Math.cos(a) * r)) + '" cy="' + f(12 + Math.sin(a) * r * .95) + '" r=".5" fill="#b9b4a6"/>'; }
  g += '<path d="M' + f(X(-12)) + ' 9 Q' + f(X(0)) + ' 2 ' + f(X(12)) + ' 9 M' + f(X(-12)) + ' 17 Q' + f(X(0)) + ' 25 ' + f(X(12)) + ' 17" stroke="#b9b4a6" stroke-width="1" fill="none"/>';
  g += '<path d="M' + f(X(-7.4)) + ' .6 Q' + f(X(-3)) + ' -3.6 ' + f(X(0)) + ' -4 Q' + f(X(3)) + ' -3.6 ' + f(X(7.4)) + ' .6" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M' + f(X(-7.4)) + ' .6 Q' + f(X(-3)) + ' -3.6 ' + f(X(0)) + ' -4 Q' + f(X(3)) + ' -3.6 ' + f(X(7.4)) + ' .6" stroke="#b9c0c5" stroke-width="1.7" fill="none" stroke-linecap="round"/>';
  return g + '<ellipse cx="' + f(X(-5)) + '" cy="7" rx="4" ry="2.4" fill="#fff" opacity=".7"/>';
}
var PLEGS = { stand: { k: [[-1.5, 98], [1.5, 98]], a: [[-1, 196], [1, 196]] }, sit: { k: [[-10, 18], [10, 18]], a: [[-11, 102], [11, 102]] } };
// ── volume (the user's rule: every drawing is shaded so it looks solid): one filter over the whole figure. Light from the
// top-left, shade on the bottom-right edge of every limb, the head and the trunk, both fading in from the outline, so an
// arm, a leg or a cheek reads round. u = drawing units per body unit (s in front view, 1 in side view's local space).
// o.vol: false turns it off; a number scales its strength (default 1).
function pVol(svg, u, o) {
  if (o.vol === false) return svg;
  var k = o.vol == null ? 1 : +o.vol, id = "pvol" + Math.round(u * 100) + "_" + Math.round(k * 100), b = 5 * u, d = 4.5 * u;
  var tp = pToonP(o);
  if (tp.on && tp.style === "flat") { id = "pflat" + Math.round(u * 100) + "_" + Math.round(k * 100);   // flat vector: one hard-edged shadow tone, no light, no outline
    return '<defs><filter id="' + id + '" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">' +
      '<feColorMatrix in="SourceGraphic" type="saturate" values="1.18" result="sg"/><feGaussianBlur in="SourceAlpha" stdDeviation="' + f(b) + '" result="bl"/>' +
      '<feOffset in="bl" dx="' + f(-d) + '" dy="' + f(-d) + '" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out"/><feComponentTransfer><feFuncA type="discrete" tableValues="0 0 1 1"/></feComponentTransfer><feComposite in2="SourceAlpha" operator="in" result="sm"/>' +
      '<feFlood flood-color="#3a1e10" flood-opacity="' + f(.17 * k) + '"/><feComposite in2="sm" operator="in" result="shade"/>' +
      '<feMerge><feMergeNode in="sg"/><feMergeNode in="shade"/></feMerge></filter></defs><g filter="url(#' + id + ')">' + svg + '</g>';
  }
  if (tp.on && tp.style === "soft") { id = "psoft" + Math.round(u * 100) + "_" + Math.round(k * 100); b = 9 * u; d = 7.5 * u;   // soft, like a 3D cartoon: deep soft shading, a bright rim of light, no outline
    return '<defs><filter id="' + id + '" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">' +
      '<feColorMatrix in="SourceGraphic" type="saturate" values="1.22" result="sg"/><feGaussianBlur in="SourceAlpha" stdDeviation="' + f(b) + '" result="bl"/>' +
      '<feOffset in="bl" dx="' + f(-d) + '" dy="' + f(-d) + '" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/>' +
      '<feFlood flood-color="#3a1e10" flood-opacity="' + f(.8 * k) + '"/><feComposite in2="sm" operator="in" result="shade"/>' +
      '<feOffset in="bl" dx="' + f(d * .6) + '" dy="' + f(d * .6) + '" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/>' +
      '<feFlood flood-color="#fff6e8" flood-opacity="' + f(.7 * k) + '"/><feComposite in2="lm" operator="in" result="light"/>' +
      '<feMerge><feMergeNode in="sg"/><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter></defs><g filter="url(#' + id + ')">' + svg + '</g>';
  }
  if (tp.on) { id = "ptoon" + Math.round(u * 100) + "_" + Math.round(k * 100);
    var hard = '<feComponentTransfer><feFuncA type="discrete" tableValues="0 0 1 1"/></feComponentTransfer>';
    return '<defs><filter id="' + id + '" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">' +
      '<feColorMatrix in="SourceGraphic" type="saturate" values="1.22" result="sg"/>' +
      '<feGaussianBlur in="SourceAlpha" stdDeviation="' + f(b) + '" result="bl"/>' +
      '<feOffset in="bl" dx="' + f(-d) + '" dy="' + f(-d) + '" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out"/>' + hard + '<feComposite in2="SourceAlpha" operator="in" result="sm"/>' +
      '<feFlood flood-color="#2a2016" flood-opacity="' + f(.2 * k) + '"/><feComposite in2="sm" operator="in" result="shade"/>' +
      '<feOffset in="bl" dx="' + f(d) + '" dy="' + f(d) + '" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out"/>' + hard + '<feComposite in2="SourceAlpha" operator="in" result="lm"/>' +
      '<feFlood flood-color="#fff" flood-opacity="' + f(.26 * k) + '"/><feComposite in2="lm" operator="in" result="light"/>' +
      '<feMerge result="body"><feMergeNode in="sg"/><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge>' +
      '<feMorphology in="SourceAlpha" operator="dilate" radius="' + f(1.7 * u) + '" result="dil"/><feFlood flood-color="' + INK + '"/><feComposite in2="dil" operator="in" result="outl"/>' +
      '<feMerge><feMergeNode in="outl"/><feMergeNode in="body"/></feMerge></filter></defs><g filter="url(#' + id + ')">' + svg + '</g>';
  }
  return '<defs><filter id="' + id + '" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">' +
    '<feGaussianBlur in="SourceAlpha" stdDeviation="' + f(b) + '" result="bl"/>' +
    '<feOffset in="bl" dx="' + f(-d) + '" dy="' + f(-d) + '" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/>' +
    '<feFlood flood-color="#2a2016" flood-opacity="' + f(.42 * k) + '"/><feComposite in2="sm" operator="in" result="shade"/>' +
    '<feOffset in="bl" dx="' + f(d) + '" dy="' + f(d) + '" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/>' +
    '<feFlood flood-color="#fff" flood-opacity="' + f(.34 * k) + '"/><feComposite in2="lm" operator="in" result="light"/>' +
    '<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge>' +
    '<feComposite in2="SourceAlpha" operator="in"/></filter></defs><g filter="url(#' + id + ')">' + svg + '</g>';
}
// o.toon: a cartoon figure, for a video that wants one: true (or {head, leg, trunk, arm} to change a part, or a number for the
// head alone). The head grows 1.6 times from the chin, the legs are 0.78 as long, the trunk 0.9, the arms 0.86; widths, hands
// and feet keep their size, so the body reads chunkier and the hands and shoes bigger, like a cartoon. o.y is still the
// hip point: stand a front figure on a floor with PERSON.frontHipY(o, floorY) (sideHipY for the side view).
// window.PERSON_TOON = true before drawing turns every figure on the page into a cartoon (o.toon: false keeps one real).
function pToonP(o) { var t = o.toon != null ? o.toon : window.PERSON_TOON, d = { head: 1, leg: 1, trunk: 1, arm: 1 }; if (!t) return o.age === "baby" ? { head: 1.3, leg: .52, trunk: .74, arm: .6, baby: true } : o.age === "child" ? { head: 1.36, leg: .9, trunk: .95, arm: .9, wide: .7 } : d; d = { head: 1.6, leg: .78, trunk: .9, arm: .86, on: true, style: "line" };
  if (typeof t === "number") d.head = t; else if (typeof t === "object") for (var k in t) d[k] = t[k]; return d; }
function person0(o) {
  var s = o.s || 1, c = {}, k, TP = pToonP(o); for (k in PSN) c[k] = PSN[k];
  if (o.trunk) TP.trunk *= o.trunk;   // o.trunk < 1: the trunk bends toward us and looks shorter (a real movement's measured bend); head.drop 0..1 brings the head down with it
  var OF = pOutfit(o, c), WD = TP.wide || 1, sW = s * WD; o = Object.assign({}, o, { _of: OF });   // WD, sW: a child's body and limbs are narrower
  if (o.age === "child" && !TP.on) OF = Object.assign({}, OF, { fem: false });   // from the neck down a child is just a child
  if (o.age === "old" && !(o.colors && o.colors.hair)) { c.hair = "#a9a49b"; c.hairL = "#f1eee7"; }
  var lean = (o.lean || 0) * Math.PI / 180, sl = o.slump || 0, br = (o.breath || 0) * 1.6;
  var up = [Math.sin(lean), -Math.cos(lean)], rt = [Math.cos(lean), Math.sin(lean)], H = [o.x, o.y];
  function T(h, x) { h *= TP.trunk; x *= TP.baby ? .75 : WD; return [H[0] + (up[0] * h + rt[0] * x) * s, H[1] + (up[1] * h + rt[1] * x) * s]; }   // trunk frame: h up from the hips, x to the viewer's right
  var hSh = 114 - 10 * sl + br, hNeck = 120 - 10 * sl + br, hd = o.head || {}, nod = hd.nod || 0;
  var legs = typeof o.legs === "object" ? o.legs : PLEGS[o.legs || "stand"], svg = "", J = { hip: [], knee: [], ankle: [], sh: [], el: [], wr: [] };
  // ── legs: trousers to the ankle, socks and feet ──
  var legSvg = "", feet = "", femShade = "", LB = [], raised = "";   // raised: a knee lifted above the hip, or legs.over = the index of a leg laid across the other: drawn over the trunk, under the arms
  var seated = OF.fem && [0, 1].every(function (i) { return Math.hypot(legs.k[i][0], legs.k[i][1]) < 60; });   // seated: the hips end at the lap, the thighs come forward over them
  // each thigh's own angle, and how far the legs are spread (0 standing straight … 1): a woman's hips follow the thighs
  var hTh = [-1, 1].map(function (sd, i) { return Math.atan2(legs.k[i][0], legs.k[i][1]) - Math.atan2(sd * 1.5, 98); }), SPR = OF.fem && !seated ? Math.max(0, Math.min(1, (Math.abs(hTh[1] - hTh[0]) - .07) / .2)) : 0; SPR = SPR * SPR * (3 - 2 * SPR);
  function RA(p, a, x, y) { return [p[0] + (x * Math.cos(a) + y * Math.sin(a)) * s, p[1] + (y * Math.cos(a) - x * Math.sin(a)) * s]; }   // a point beside p in a limb's own frame: y down the limb, x across it
  [-1, 1].forEach(function (sd, i) {
    var hp = [H[0] + sd * (TP.baby ? 15.5 : 20) * sW, H[1] + 2 * s], kn = [hp[0] + legs.k[i][0] * s * TP.leg, H[1] + legs.k[i][1] * s * TP.leg], an = [hp[0] + legs.a[i][0] * s * TP.leg, H[1] + legs.a[i][1] * s * TP.leg];
    J.hip.push(hp); J.knee.push(kn); J.ankle.push(an);
    var sx = legs.a[i][0] - legs.k[i][0], sy = legs.a[i][1] - legs.k[i][1], shA = Math.atan2(sx, sy) * Math.min(1, Math.hypot(sx, sy) / 40), thA = Math.atan2(legs.k[i][0], legs.k[i][1]);   // the shin's and the thigh's angles from straight down
    var top = RA(hp, hTh[i] * SPR, -sd * 2, -10), hem = RA(an, shA, 0, -5), sitK = Math.hypot(kn[0] - hp[0], kn[1] - hp[1]) < 60 * s * TP.leg, g = "";
    if (sitK) {   // seated, the thigh comes toward us: the shin hangs behind, the thigh ends in a rounded knee in front
      var sh = [[kn[0], kn[1] - 4 * s], L2p(kn, hem, .35, sd * 1.5 * s), hem], sw = [29 * sW, 27 * sW, 22 * sW];
      g += pLimbDraw(pLimb(sh, sw, false), c.pants, s, pShade(sh, sw, c.pantsD, s), 2.3);
      var th = [top, L2p(top, kn, .5, 0), [kn[0], kn[1] + 4 * s]], tw = [40 * sW, 39 * sW, 33 * sW];
      g += pLimbDraw(pLimb(th, tw, true), c.pants, s, pShade(th, tw, c.pantsD, s), 2.3);
      g += '<path d="' + pPath([[kn[0] - 11 * s, kn[1] - 6 * s], [kn[0] - 3 * s, kn[1] - 9 * s], [kn[0] + 8 * s, kn[1] - 6 * s]], false) + '" stroke="' + c.pantsD + '" stroke-width="' + f(1.3 * s) + '" fill="none"/>' +
           '<path d="' + pPath([[top[0] + sd * 6 * s, top[1] + 16 * s], [kn[0] + sd * 10 * s, kn[1] - 18 * s]], false) + '" stroke="' + c.pantsD + '" stroke-width="' + f(1.2 * s) + '" fill="none" opacity=".8"/>';
    } else {      // standing: hip, thigh, knee, calf, ankle in one outline
      var pts = [top, L2p(top, kn, .45, sd * 1 * s), kn, L2p(kn, hem, .3, sd * 1.2 * s), hem], ws = [40 * sW, 35 * sW, 27 * sW, 27 * sW, 22 * sW], ka = (thA + shA) / 2;
      if (OF.shorts) { ws = [42 * s, 38 * s, 30 * s, 29 * s, 21 * s]; g += pLimbDraw(pLimb(pts, ws, false), c.skin, s, pShade(pts, ws, c.skinD, s), 2.3) + pLine([[hem[0] - 9 * s, hem[1] - 6 * s], [hem[0] + 9 * s, hem[1] - 6 * s]], c.skinD, 1.4 * s);
        var s1 = L2p(top, kn, .6, 0); g += pLimbDraw(pLimb([top, L2p(top, kn, .3, 0), s1], [44 * s, 43 * s, 42 * s], false), c.pants, s, "", 2.3) + pLine([[s1[0] - 20 * s, s1[1]], [s1[0] + 20 * s, s1[1]]], INK, 2 * s) + pLine([[s1[0] - 20 * s, s1[1] - 5 * s], [s1[0] + 20 * s, s1[1] - 5 * s]], c.pantsD, 1.3 * s); }
      else {
      var over1 = legs.over === i, lb = pLimb(pts, ws, false), str = pShade(pts, ws, c.pantsD, s); if (!over1) LB[i] = lb; if (OF.fem && !over1) { femShade += str; str = ""; }   // a woman's: over the hips' cloth, so the shadow runs on up the thigh
      g += pLimbDraw(lb, c.pants, s, str, 2.3);
      }
      g += '<path d="' + pPath([RA(kn, ka, -8, -4), RA(kn, ka, 0, -1), RA(kn, ka, 7, -3)], false) + '" stroke="' + (OF.shorts ? c.skinD : c.pantsD) + '" stroke-width="' + f(1.2 * s) + '" fill="none"/>' +
           '<path d="' + pPath([RA(hem, shA, -9, -10), RA(hem, shA, -2, -7), RA(hem, shA, 8, -9)], false) + '" stroke="' + (OF.shorts ? c.skinD : c.pantsD) + '" stroke-width="' + f(1.1 * s) + '" fill="none"/>';
    }
    var up = legs.over === i || (sitK && legs.k[i][1] < -20), nf = feet.length, ft = legs.foot ? legs.foot[i] || 0 : 0;   // legs.foot: [deg, deg] turns a foot on its ankle
    if (!up) legSvg += g;
    var fx = an[0] + sd * 3 * s, fy = an[1] + 14 * s;
    // a lifted foot points along its shin (the one on the floor stays flat)
    var lift = Math.max(0, Math.min(1, (Math.max(legs.a[0][1], legs.a[1][1]) - legs.a[i][1] - 6) / 34)), turn = legs.foot ? ft : sitK ? 0 : -shA * lift * lift * (3 - 2 * lift) * 180 / Math.PI, foot = '<path d="M' + f(an[0] - 10 * s) + ' ' + f(an[1] - 6 * s) + ' L' + f(an[0] + 10 * s) + ' ' + f(an[1] - 6 * s) + ' L' + f(fx + 13 * s + sd * 3 * s) + ' ' + f(fy - 3 * s) + ' Q' + f(fx + 14 * s + sd * 4 * s) + ' ' + f(fy + 2 * s) + ' ' + f(fx + 6 * s) + ' ' + f(fy + 2 * s) + ' L' + f(fx - 8 * s) + ' ' + f(fy + 2 * s) + ' Q' + f(fx - 15 * s + sd * 2 * s) + ' ' + f(fy + 1 * s) + ' ' + f(fx - 13 * s + sd * 2 * s) + ' ' + f(fy - 4 * s) + ' Z" fill="' + (OF.feet === "socks" ? c.socks : c.shoes) + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '" stroke-linejoin="round"/>' +
             pLine([[fx - 9 * s, fy - 2 * s], [fx + 8 * s, fy - 2 * s]], OF.feet === "socks" ? "#6e6e75" : "#5a534c", 1.2 * s) +
             (OF.feet === "boots" ? '<path d="M' + f(an[0] - 12 * s) + ' ' + f(an[1] - 6 * s) + ' L' + f(an[0] - 12 * s) + ' ' + f(an[1] - 24 * s) + ' L' + f(an[0] + 12 * s) + ' ' + f(an[1] - 24 * s) + ' L' + f(an[0] + 12 * s) + ' ' + f(an[1] - 6 * s) + ' Z" fill="' + c.shoes + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/>' + pLine([[an[0] - 12 * s, an[1] - 20 * s], [an[0] + 12 * s, an[1] - 20 * s]], "#5a534c", 1.2 * s) : "");
    if (OF.feet === "bare") {   // a baby's bare foot from the front: a round instep and five toes, the big toe inside
      foot = '<path d="' + pPath([[an[0] - 10 * s, an[1] - 8 * s], [an[0] + 10 * s, an[1] - 8 * s], [fx + 14 * s, fy - 6 * s], [fx + 15 * s, fy], [fx, fy + 3 * s], [fx - 15 * s, fy], [fx - 14 * s, fy - 6 * s]], true) + '" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/>';
      [[-10.5, 5.2], [-3, 3.9], [3, 3.6], [8.6, 3.4], [13.4, 3.1]].forEach(function (q) { var qx = fx + sd * q[0] * s, qy = fy + (4.4 - q[1]) * s - (q[0] > 5 ? 2 * s : 0); foot += '<ellipse cx="' + f(qx) + '" cy="' + f(qy) + '" rx="' + f(q[1] * s) + '" ry="' + f(q[1] * 1.1 * s) + '" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="' + f(1.5 * s) + '"/><ellipse cx="' + f(qx) + '" cy="' + f(qy - q[1] * .1 * s) + '" rx="' + f(q[1] * .5 * s) + '" ry="' + f(q[1] * .4 * s) + '" fill="' + c.skinL + '" stroke="' + c.skinD + '" stroke-width="' + f(.6 * s) + '"/>'; });
    }
    feet += Math.abs(turn) > .3 ? '<g transform="rotate(' + f(turn) + ' ' + f(an[0]) + ' ' + f(an[1]) + ')">' + foot + '</g>' : foot;
    if (legs.art && legs.art[i]) feet = feet.slice(0, nf) + G("translate(" + f(an[0]) + " " + f(an[1]) + ") rotate(" + f(ft) + ") scale(" + f(s) + ")", legs.art[i]);   // legs.art: [svg, svg] a foot drawn by the episode, its ankle at 0,0
    if (up) { raised += feet.slice(nf) + g; feet = feet.slice(0, nf); }
  });
  svg += OF.feet === "boots" || OF.feet === "bare" ? legSvg + feet : feet + legSvg;
  if (o.overLegs) svg += o.overLegs(J);   // o.overLegs: function (joints) → svg laid on the trousers, under the trunk and the hands (a stain, a tear, a bandage)
  // ── trunk: sweater with ribbed hem, crew collar, side folds; the trousers' waist under the hem ──
  var wy = 7 + br * .3;
  if (OF.fem) {   // a woman's hips: wider below a slimmer waist, flowing into the thighs (filled, outlined only on the outer curves)
    // the hip's cloth goes with the thigh: below the joint each side is drawn in its own thigh's frame, so a leg lifted to the side (or a trunk
    // that leans over a straight leg) keeps one flowing outline
    var LF = function (u, v) { var i = v < 0 ? 0 : 1, sd = i ? 1 : -1, a = hTh[i], al = (-u - 2) * TP.leg, la = v - sd * 20; return [H[0] + (sd * 20 + Math.sin(a) * al + Math.cos(a) * la) * s, H[1] + (2 + Math.cos(a) * al - Math.sin(a) * la) * s]; };
    var MP = function (a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }, HP = function (u, v) { var k = Math.max(0, Math.min(1, (-u - 6) / 34)); return MP(T(u, v), LF(u, v), k * k * (3 - 2 * k)); };
    var inL = MP(T(-40, -2), LF(-48, -2.8), SPR), inR = MP(T(-40, 2), LF(-48, 2.8), SPR), crot = MP(T(-40, 0), MP(T(-22, 0), MP(inL, inR, .5), .45), SPR);   // the web of cloth between spread legs
    var hipF = seated ? [T(12, -35), T(0, -40), T(-12, -42), T(-22, -34), T(-16, 0), T(-22, 34), T(-12, 42), T(0, 40), T(12, 35)] : [T(12, -35), T(-4, -43), HP(-22, -47.5), HP(-42, -46), HP(-60, -42), HP(-79, -36.6), HP(-99, -33.7), HP(-70, -14)].concat(SPR > .02 ? [inL, crot, inR] : [T(-40, -2), T(-40, 2)], [HP(-70, 14), HP(-99, 33.7), HP(-79, 36.6), HP(-60, 42), HP(-42, 46), HP(-22, 47.5), T(-4, 43), T(12, 35)]);
    svg += '<path d="' + pPath(hipF, true) + '" fill="' + c.pants + '"/>';
    // one outline for hips and legs: the hips' line is drawn only outside the thighs, and each thigh's line runs on from the point where the two meet
    var LP = LB.map(function (l) { return l && pSamp(l.ring, true); }), stroke = function (q, w) { return '<path d="M' + q.map(function (v) { return f(v[0]) + " " + f(v[1]); }).join(" L") + '" stroke="' + INK + '" stroke-width="' + f(w * s) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; };
    svg += femShade;
    [-1, 1].forEach(function (sd) { var q = pSamp(seated ? [T(12, sd * 35), T(0, sd * 40), T(-11, sd * 42)] : [T(12, sd * 35), T(-4, sd * 43), HP(-22, sd * 47.5), HP(-42, sd * 46), HP(-60, sd * 42), HP(-79, sd * 36.6), HP(-99, sd * 33.7), HP(-108, sd * 32)], false), r = seated ? [q] : pOutside(q, LP); if (r.length) svg += stroke(r[r.length - 1].length > 12 ? r[r.length - 1] : q, 2.3); });
    if (!seated) { var hq = [pSamp(hipF, true)]; LB.forEach(function (l) { if (l) pOutside(pSamp(l.ring, false), hq).forEach(function (r) { svg += stroke(pHead1(r, 16 * s), 2.3) + stroke(pHead1(r.slice().reverse(), 16 * s), 2.3); }); }); }
    svg += pLine([T(-10, 0), seated ? T(-15, 0) : crot], INK, 1.8 * s) + pLine([HP(-14, -26), HP(-30, -34)], c.pantsD, 1.2 * s) + pLine([HP(-14, 26), HP(-30, 34)], c.pantsD, 1.2 * s);
    if (!seated && SPR > .02) pOutside(pSamp([HP(-99, -33.7), HP(-70, -14), inL, crot, inR, HP(-70, 14), HP(-99, 33.7)], false), LP).forEach(function (r) { svg += stroke(r, 2.3 * Math.min(1, SPR * 1.6)); });
  } else if (!TP.baby)
  svg += '<path d="' + pPath([T(-8, -40), T(10, -38), T(10, 38), T(-8, 40), T(-16, 0)], true) + '" fill="' + c.pants + '" stroke="' + INK + '" stroke-width="' + f(2.2 * s) + '"/>';
  if (OF.gown) {   // a floor-length gown: from the waist over the hips to the floor, deep soft folds, a lace hem
    var gk = [T(16, -34), T(-6, -43), T(-40, -56), T(-100, -76), T(-160, -93), T(-207, -104), T(-214, -60), T(-211, -20), T(-215, 20), T(-211, 60), T(-207, 104), T(-160, 93), T(-100, 76), T(-40, 56), T(-6, 43), T(16, 34)];
    svg += '<path d="' + pPath(gk, true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="' + f(2.3 * s) + '" stroke-linejoin="round"/>';
    [[-26, -78], [-12, -36], [2, 6], [15, 44], [27, 84]].forEach(function (q, j) { svg += '<path d="' + pPath([T(4, q[0]), T(-70, lerp(q[0], q[1], .42)), T(-140, lerp(q[0], q[1], .78)), T(-205, q[1])], false) + '" stroke="' + c.shirtD + '" stroke-width="' + f((j % 2 ? 1.6 : 5) * s) + '" fill="none" stroke-linecap="round" opacity="' + (j % 2 ? .9 : .5) + '"/>'; });
    if (OF.over === "mozzetta") { for (var pl = -24; pl <= 24; pl++) { var pw = pl / 24; svg += pLine([T(30, pw * 30), T(-6, pw * 41), T(-70, pw * 64 + (pl % 3) * .8), T(-140, pw * 84 - (pl % 2) * 1.5), T(-207, pw * 100)], pl % 2 ? c.shirtD : "#fff", (pl % 4 ? .8 : 1.8) * s, ' opacity="' + (pl % 2 ? .75 : .9) + '"'); } }
    for (var gh = -96; gh <= 96; gh += 8) { var gp = T(-203 + Math.abs(gh) * .02, gh); svg += '<circle cx="' + f(gp[0]) + '" cy="' + f(gp[1]) + '" r="' + f(3.6 * s) + '" fill="#fff" stroke="' + c.shirtD + '" stroke-width="' + f(.9 * s) + '"/>'; }
  }
  if (OF.dress) {   // a little girl's party dress: three layers of soft tulle to the knee over bare legs, a sash with a bow at the waist
    [[OF.dress, 82, 0, .92], [OF.dress * .8, 76, 5, .8], [OF.dress * .56, 66, 11, .72]].forEach(function (L, li) {
      var top = [T(16, -33), T(-4, -43), T(-L[0] * .5, -L[1] * .8)], bot = [], q; for (q = -6; q <= 6; q++) bot.push(T(-L[0] + (q % 2 ? 0 : 5) + Math.abs(q) * .8, q / 6 * L[1]));
      var sk = top.concat(bot, [T(-L[0] * .5, L[1] * .8), T(-4, 43), T(16, 33)]);
      svg += '<path d="' + pPath(sk, true) + '" fill="' + (li ? "#fff" : c.shirt) + '"' + (li ? ' fill-opacity=".34"' : "") + ' stroke="' + (li ? c.shirtD : INK) + '" stroke-width="' + f((li ? 1.1 : 2.2) * s) + '" stroke-linejoin="round"/>';
      for (q = -5; q <= 5; q++) svg += '<path d="' + pPath([T(6 - li * 3, q * 5.6), T(-L[0] * .45, q * L[1] / 7.6), T(-L[0] + 6, q / 6 * L[1] + L[2] * .3)], false) + '" stroke="' + (q % 2 ? c.shirtD : "#fff") + '" stroke-width="' + f((q % 2 ? 1.1 : 1.8) * s) + '" fill="none" opacity="' + (q % 2 ? .75 : .6) + '" stroke-linecap="round"/>'; });
    for (var dq = 0; dq < 34; dq++) { var du = Math.abs(Math.sin(dq * 12.9898) * 43758.5453) % 1, dv = Math.abs(Math.sin(dq * 78.233) * 12543.123) % 1, dp = T(-8 - dv * (OF.dress - 14), (du * 2 - 1) * (40 + dv * 34)); svg += '<circle cx="' + f(dp[0]) + '" cy="' + f(dp[1]) + '" r="' + f((.8 + du) * s) + '" fill="#fff" opacity=".9"/>'; }
  }
  var tor = [T(wy, -37), T(30, -33 - br * .3), T(70, -38 - br * .4), T(96, -42), T(hSh - 2, -45 + 2 * sl), T(hSh + 5.5, -28), T(hNeck + 2, -13), T(hNeck + 2, 13), T(hSh + 5.5, 28), T(hSh - 2, 45 - 2 * sl), T(96, 42), T(70, 38 + br * .4), T(30, 33 + br * .3), T(wy, 37)];
  if (TP.baby) { tor[0] = T(-6, -49); tor[1] = T(30, -42); tor[tor.length - 2] = T(30, 42); tor[tor.length - 1] = T(-6, 49); tor.push(T(-12, 0)); }
  if (OF.fem) tor = [T(wy, -36), T(28, -31 - br * .3), T(60, -34 - br * .4), T(92, -41), T(hSh, -45 + 2 * sl), T(hSh + 6, -33), T(hNeck + 2, -12), T(hNeck + 2, 12), T(hSh + 6, 33), T(hSh, 45 - 2 * sl), T(92, 41), T(60, 34 + br * .4), T(28, 31 + br * .3), T(wy, 36)];   // the same joints; softer shoulders, a slight waist
  svg += '<path d="' + pPath(tor, true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="' + f(2.4 * s) + '"/>';
  svg += '<path d="' + pPath([T(hSh, 22), T(90, 36), T(50, 33), T(wy + 6, 34), T(wy + 6, 22), T(50, 24), T(86, 22)], true) + '" fill="' + c.shirtD + '" opacity=".55"/>';   // shaded far side
  if (OF.fem && !OF.loose) {   // (loose: true = a roomy top, no curve at all) the bust under the sweater: a soft shadow and the lower curve of each side, nothing more
    [-1, 1].forEach(function (sd) {
      svg += '<path d="' + pPath([T(94, sd * 31), T(82, sd * 29), T(75, sd * 18), T(77, sd * 7), T(84, sd * 3)], false) + '" stroke="' + c.shirtD + '" stroke-width="' + f(5 * s) + '" fill="none" opacity=".45" stroke-linecap="round"/>';
      svg += '<path d="' + pPath([T(88, sd * 30), T(79, sd * 26), T(75, sd * 17), T(77, sd * 9)], false) + '" stroke="' + c.shirtD + '" stroke-width="' + f(1.6 * s) + '" fill="none" stroke-linecap="round"/>';
    });
    svg += pLine([T(50, -20), T(42, -10)], c.shirtD, 1.3 * s) + pLine([T(40, 12), T(32, 20)], c.shirtD, 1.3 * s);
  } else
  svg += pLine([T(60, -20), T(52, -6), T(56, 6)], c.shirtD, 1.4 * s) + pLine([T(34, 8), T(26, 18)], c.shirtD, 1.3 * s) + pLine([T(40, -26), T(30, -16)], c.shirtD, 1.3 * s);
  if (!TP.baby) {
  var hem = [T(wy, -37), T(wy + 9, -36), T(wy + 9, 36), T(wy, 37)];
  svg += '<path d="M' + hem.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/>';
  if (OF.top === "sweater") for (var r = -32; r <= 32; r += 4) svg += pLine([T(wy + 1, r), T(wy + 8, r)], c.shirtD, .9 * s);
  else svg += pLine([T(wy + 2, -34), T(wy + 2, 34)], c.shirtD, 1.1 * s);
  } else svg += pLine([T(0, -46), T(-5, 0), T(0, 46)], c.shirtD, 1.4 * s);
  if (OF.top === "shirt") {   // button placket, buttons, a chest pocket
    svg += pLine([T(hNeck - 6, 1.5), T(wy + 9, 1.5)], c.shirtD, 1.2 * s);
    for (var bh = 96; bh > 14; bh -= 20) { var bp = T(bh, 4.5); svg += '<circle cx="' + f(bp[0]) + '" cy="' + f(bp[1]) + '" r="' + f(1.7 * s) + '" fill="' + c.button + '" stroke="' + INK + '" stroke-width="' + f(.8 * s) + '"/>'; }
    svg += '<path d="M' + [T(96, -30), T(96, -14), T(78, -14), T(78, -30)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="none" stroke="' + c.shirtD + '" stroke-width="' + f(1.2 * s) + '"/>';
  }
  // collar (crew neck, ribbed) and neck with the shadow under the chin
  var nb = [T(hNeck - 2, -14), T(hNeck + 4, -12), T(hNeck + 4, 12), T(hNeck - 2, 14)];
  // the head tilts on the neck: its middle swings over the neck's base (it never spins about its own middle)
  var hT = (hd.tilt || 0) * Math.PI / 180, hB = (TP.baby ? 114 : 126) - 10 * sl + br, hL = 40 - 26 * nod, dK = 1 - .8 * (hd.drop || 0);
  hB = 119 + (hB - 119) * dK; hL *= dK;   // head.drop: the head comes down with a trunk that bends toward us
  var hc0 = T(hB + hL * Math.cos(hT * .7), hL * Math.sin(hT * .7)), hcU = T(hB + hL, 0), tilt = (hd.tilt || 0) + (o.lean || 0), tR = tilt * Math.PI / 180;
  function HF(x, y) { return [hc0[0] + (x * Math.cos(tR) - y * Math.sin(tR)) * s, hc0[1] + (x * Math.sin(tR) + y * Math.cos(tR)) * s]; }   // a point of the head's own frame
  svg += '<path d="M' + f(T(hNeck - 4, -13.5)[0]) + ' ' + f(T(hNeck - 4, -13.5)[1]) + ' L' + f(HF(-12.5 * WD, 18)[0]) + ' ' + f(HF(-12.5 * WD, 18)[1]) + ' L' + f(HF(12.5 * WD, 18)[0]) + ' ' + f(HF(12.5 * WD, 18)[1]) + ' L' + f(T(hNeck - 4, 13.5)[0]) + ' ' + f(T(hNeck - 4, 13.5)[1]) + ' Z" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/>';
  [-1, 1].forEach(function (sd) { svg += '<path d="' + pPath([HF(sd * 10, 19), [lerp(HF(sd * 8, 19)[0], T(hNeck, sd * 3)[0], .5), lerp(HF(sd * 8, 19)[1], T(hNeck, sd * 3)[1], .5)], T(hNeck + 1, sd * 3.5)], false) + '" stroke="' + c.skinD + '" stroke-width="' + f(1.1 * s) + '" fill="none" opacity=".45"/>'; });
  if (!OF.fem) svg += '<path d="M' + f(lerp(HF(0, 26)[0], T(hNeck, 0)[0], .45) - 2 * s) + ' ' + f(lerp(HF(0, 26)[1], T(hNeck, 0)[1], .45)) + ' q' + f(2 * s) + ' ' + f(-1.6 * s) + ' ' + f(4 * s) + ' 0" stroke="' + c.skinD + '" stroke-width="' + f(1 * s) + '" fill="none" opacity=".6"/>';
  svg += '<ellipse cx="' + f(HF(1, 26)[0]) + '" cy="' + f(HF(1, 26)[1]) + '" rx="' + f(11 * s) + '" ry="' + f(3.4 * s) + '" fill="' + c.skinD + '" opacity=".45"/>';
  svg += '<path d="M' + f(T(hNeck - 1, -11)[0]) + ' ' + f(T(hNeck - 1, -11)[1]) + ' Q' + f(T(hNeck + 6, 0)[0]) + ' ' + f(T(hNeck + 6, 0)[1]) + ' ' + f(T(hNeck - 1, 11)[0]) + ' ' + f(T(hNeck - 1, 11)[1]) + '" stroke="' + c.skinD + '" stroke-width="' + f(4 * s) + '" fill="none" opacity=".6"/>';
  svg += '<path d="' + pPath([T(hNeck - 4, -17), T(hNeck + 2, -15), T(hNeck - 5, 0), T(hNeck + 2, 15), T(hNeck - 4, 17), T(hNeck - 9, 0)], true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/>';
  if (OF.top === "sweater") svg += pLine([T(hNeck - 4.5, -13), T(hNeck - 8, 0), T(hNeck - 4.5, 13)], c.shirtD, 1.1 * s);
  if (OF.vneck) {   // scrubs: a V of bare skin under the collar, a binding along its edge, a chest pocket with a pen
    svg += '<path d="M' + [T(hNeck - 3, -13), T(hNeck - 30, 0), T(hNeck - 3, 13)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="' + f(1.8 * s) + '" stroke-linejoin="round"/>' +
      pLine([T(hNeck - 1, -17), T(hNeck - 33, 0), T(hNeck - 1, 17)], c.shirtD, 2.4 * s) + pLine([T(hNeck - 8, -5), T(hNeck - 16, -3)], c.skinD, 1.2 * s);
    if (OF.pocket) svg += '<path d="M' + [T(98, -34), T(98, -16), T(78, -16), T(78, -34)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="none" stroke="' + c.shirtD + '" stroke-width="' + f(1.4 * s) + '"/>' +
      '<path d="M' + [T(104, -21), T(104, -18), T(90, -18), T(90, -21)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="#2c3e5a" stroke="' + INK + '" stroke-width="' + f(1 * s) + '"/>';
  }
  if (OF.top === "shirt") {
    if (OF.tie) svg += '<path d="' + pPath([T(hNeck - 5, -3), T(hNeck - 5, 3), T(hNeck - 10, 2.5), T(hNeck - 10, -2.5)], true) + '" fill="' + c.tie + '" stroke="' + INK + '" stroke-width="' + f(1.4 * s) + '"/>' +
                       '<path d="M' + [T(hNeck - 10, -2.5), T(hNeck - 10, 2.5), T(62, 6), T(56, 0), T(62, -6)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + c.tie + '" stroke="' + INK + '" stroke-width="' + f(1.4 * s) + '" stroke-linejoin="round"/>';
    var CU = OF.over === "jacket" ? 10 : 0;   // under a jacket the collar stands higher round the neck
    if (CU) svg += '<path d="' + pPath([T(hNeck + 12, -13.5), T(hNeck + 8, 0), T(hNeck + 12, 13.5), T(hNeck - 4, 16), T(hNeck - 8, 0), T(hNeck - 4, -16)], true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="' + f(1.6 * s) + '"/>';
    [-1, 1].forEach(function (sd) { svg += '<path d="M' + [T(hNeck + 3 + CU * .6, sd * 3), T(hNeck + 3 + CU, sd * 14.5), T(hNeck - 12, sd * 9), T(hNeck - 6, sd * 2)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="' + f(1.6 * s) + '" stroke-linejoin="round"/>'; });
  }
  if (OF.epaulettes) [-1, 1].forEach(function (sd) { svg += '<path d="M' + [T(hSh + 6, sd * 24), T(hSh + 4, sd * 44), T(hSh - 2, sd * 44), T(hSh, sd * 24)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="#262a36" stroke="' + INK + '" stroke-width="' + f(1.2 * s) + '"/>' + pLine([T(hSh + 3, sd * 31), T(hSh + 2, sd * 41)], "#d9a72e", 1.6 * s); });
  if (OF.over === "xray") {   // a lead X-ray apron: one padded bib from the shoulders over the chest to the hips, a bound edge, no opening
    var xa = [T(hSh + 5, -20), T(hSh + 1, -41), T(70, -43), T(10, -41), T(4, 0), T(10, 41), T(70, 43), T(hSh + 1, 41), T(hSh + 5, 20), T(hNeck - 3, 13), T(hNeck - 12, 0), T(hNeck - 3, -13)];
    svg += '<path d="' + pPath(xa, true) + '" fill="' + (c.xray || "#5fae9f") + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/>' + pLine([T(12, -38), T(7, 0), T(12, 38)], c.xrayD || "#3f8a7c", 3 * s) + pLine([T(hNeck - 6, -15), T(hNeck - 15, 0), T(hNeck - 6, 15)], c.xrayD || "#3f8a7c", 3 * s) + pLine([T(60, -20), T(40, -16)], c.xrayD || "#3f8a7c", 1.2 * s);
  }
  if (OF.over === "vest") [-1, 1].forEach(function (sd) {
    var v = [T(hSh + 4, sd * 20), T(hSh, sd * 38), T(84, sd * 40), T(14, sd * 38), T(12, sd * 4), T(70, sd * 6), T(hNeck - 6, sd * 12)];
    svg += '<path d="' + pPath(v, true) + '" fill="' + c.vest + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/>';
    [36, 66].forEach(function (h) { svg += '<path d="M' + [T(h + 4, sd * 5), T(h + 4, sd * 39), T(h - 4, sd * 39), T(h - 4, sd * 5)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + c.reflect + '" stroke="' + INK + '" stroke-width="' + f(1.1 * s) + '"/>'; });
  });
  if (OF.over === "apron") svg += '<path d="' + pPath([T(104, -20), T(104, 20), T(60, 28), T(-64, 36), T(-64, -36), T(60, -28)], true) + '" fill="' + c.apron + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/>' + pLine([T(104, -18), T(hNeck - 4, -12)], INK, 1.6 * s) + pLine([T(104, 18), T(hNeck - 4, 12)], INK, 1.6 * s) + pLine([T(20, -38), T(20, 38)], c.apronD, 3 * s);
  if (OF.over === "galabeya") {   // a Sa'idi galabeya: one wide fall of striped cloth from the shoulders to the ankles, a round neck, an embroidered slit, long folds
    var gz = [T(hNeck + 1, -15), T(hSh + 5, -30), T(hSh - 3, -44), T(88, -43), T(48, -42), T(8, -47), T(-60, -57), T(-130, -66), T(-190, -72), T(-196, -40), T(-192, -8), T(-196, 26), T(-191, 72), T(-130, 65), T(-60, 56), T(8, 46), T(48, 42), T(88, 43), T(hSh - 3, 44), T(hSh + 5, 30), T(hNeck + 1, 15), T(hNeck - 6, 0)], gzd = pPath(gz, true), gid = "kgz" + (++CLIPN);
    svg += '<path d="' + gzd + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="' + f(2.3 * s) + '" stroke-linejoin="round"/><clipPath id="' + gid + '"><path d="' + gzd + '"/></clipPath><g clip-path="url(#' + gid + ')">';
    for (var gl = -9; gl <= 9; gl++) svg += pLine([T(112, gl * 4.6), T(40, gl * 4.7), T(-60, gl * 6.4), T(-196, gl * 8.1)], gl % 2 ? c.shirtD : "#fff", .8 * s, ' opacity="' + (gl % 2 ? .5 : .16) + '"');
    [[-30, -44, 7, .45], [-15, -22, 4.5, .5], [4, 6, 6, .4], [18, 30, 8, .5], [30, 56, 9, .5]].forEach(function (q) { svg += pLine([T(26, q[0] * .6), T(-40, q[0]), T(-120, (q[0] + q[1]) / 2), T(-194, q[1])], c.shirtD, q[2] * s, ' opacity="' + q[3] + '" stroke-linecap="round"'); });
    [[-22, -34], [10, 16], [24, 42]].forEach(function (q) { svg += pLine([T(10, q[0]), T(-90, (q[0] + q[1]) / 2), T(-190, q[1])], "#fff", 3 * s, ' opacity=".18"'); });
    svg += pLine([T(74, -30), T(58, -14), T(54, 2)], c.shirtD, 2 * s) + pLine([T(60, 30), T(46, 16), T(40, 4)], c.shirtD, 2 * s) + '</g>';
    svg += pLine([T(-186, -68), T(-191, -8), T(-190, 26), T(-186, 68)], c.shirtD, 1.2 * s) + pLine([T(hNeck - 2, 0), T(66, 0)], INK, 3.6 * s) + pLine([T(hNeck - 2, 0), T(66, 0)], "#c9a24a", 1.8 * s) + pLine([T(hNeck - 4, -3.4), T(64, -3.4), T(61, 0), T(64, 3.4), T(hNeck - 4, 3.4)], c.shirtD, 1.1 * s);
    [100, 90, 80].forEach(function (h) { var b = T(h, 2.4); svg += '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(1.3 * s) + '" fill="#e9dcb8" stroke="' + INK + '" stroke-width="' + f(.6 * s) + '"/>'; });
  }
  if (OF.scarf) {   // a light scarf wound once round the neck, one end down the chest, a printed vine and a fringe
    var sf = c.scarf || "#efe3c4", sfD = c.scarfD || "#b79c62", sPath = function (q, w) { return '<path d="' + pPath(q, true) + '" fill="' + sf + '" stroke="' + INK + '" stroke-width="' + f((w || 1.9) * s) + '" stroke-linejoin="round"/>'; };
    svg += sPath([T(116, 6), T(116, 20), T(84, 25), T(52, 27), T(50, 14), T(84, 10)]) + [16, 18.5, 21, 23.5, 26].map(function (w) { return pLine([T(51, w), T(43, w + .8)], sfD, 1.1 * s); }).join("") + pLine([T(108, 13), T(80, 17), T(56, 20)], sfD, 1.4 * s) + pLine([T(100, 8), T(72, 13)], sfD, .9 * s);
    svg += sPath([T(hNeck + 9, -17), T(hNeck + 2, -23), T(hNeck - 9, -20), T(hNeck - 17, -6), T(hNeck - 18, 8), T(hNeck - 9, 21), T(hNeck + 2, 23), T(hNeck + 9, 17), T(hNeck + 1, 6), T(hNeck - 1, -5)]) + pLine([T(hNeck + 3, -18), T(hNeck - 8, -8), T(hNeck - 9, 8), T(hNeck + 3, 19)], sfD, 1.6 * s) + pLine([T(hNeck - 2, -20), T(hNeck - 13, -6), T(hNeck - 13, 8)], "#fff", 1.4 * s) + pLine([T(hNeck - 6, 19), T(hNeck - 12, 4)], sfD, 1 * s);
    [[-14, -4], [-5, -14], [7, -14], [15, -5]].forEach(function (q) { var p = T(hNeck + q[1], q[0]); svg += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(1.5 * s) + '" fill="none" stroke="' + sfD + '" stroke-width="' + f(.8 * s) + '"/>'; });
  }
  if (OF.over === "mozzetta") { svg += '<path d="' + pPath([T(60, -33), T(24, -35), T(-6, -42), T(-9, 0), T(-6, 42), T(24, 35), T(60, 33)], true) + '" fill="' + c.shirt + '"/>' + pLine([T(60, -33), T(24, -35), T(-6, -42.6)], INK, 2.3 * s) + pLine([T(60, 33), T(24, 35), T(-6, 42.6)], INK, 2.3 * s);
    for (var pk = -11; pk <= 11; pk++) svg += pLine([T(40, pk * 2.8), T(20, pk * 3), T(-10, pk * 3.7)], pk % 2 ? c.shirtD : "#fff", .9 * s, ' opacity=".8"'); }
  if (OF.over === "robe") {   // a terry bathrobe: wrapped front to mid-thigh, a V of bare chest, a wide shawl collar, a tied belt, looped pile
    var vB = OF.fem ? 92 : 70, rh = -74;
    svg += '<path d="' + pPath([T(34, -34), T(4, -42), T(-30, -48), T(rh, -52), T(rh - 3, 0), T(rh, 52), T(-30, 48), T(4, 42), T(34, 34)], true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="' + f(2.3 * s) + '"/>';
    svg += '<path d="' + pPath([T(30, 20), T(-20, 26), T(rh + 4, 30), T(rh + 4, 48), T(-30, 45), T(30, 32)], true) + '" fill="' + c.shirtD + '" opacity=".5"/>';
    for (var pi = 0; pi < 260; pi++) { var ph2 = Math.sin(pi * 127.1) * 43758.5453, px2 = (ph2 - Math.floor(ph2)) * 2 - 1, py2 = Math.sin(pi * 311.7) * 23421.631; py2 -= Math.floor(py2); var hh = lerp(rh + 5, 108, py2), q2 = T(hh, px2 * (hh > 30 ? 33 : 44));
      svg += '<path d="M' + f(q2[0]) + ' ' + f(q2[1]) + ' q' + f(1.2 * s) + ' ' + f(1.6 * s) + ' ' + f(2.4 * s) + ' 0" stroke="' + c.shirtD + '" stroke-width="' + f(.7 * s) + '" fill="none" opacity=".75"/>'; }
    svg += '<path d="M' + [T(hNeck + 3, -12), T(hNeck + 3, 12), T(vB, 1)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + c.skin + '"/><path d="' + pPath([T(hNeck - 3, -9), T(hNeck - 7, -2), T(hNeck - 7, 2), T(hNeck - 3, 9)], false) + '" stroke="' + c.skinD + '" stroke-width="' + f(1.4 * s) + '" fill="none"/>';
    svg += pLine([T(vB, 1), T(34, 9), T(rh, 16)], INK, 1.5 * s);
    [1, -1].forEach(function (sd) {
      svg += '<path d="' + pPath([T(hNeck + 8, sd * 11), T(hNeck + 6, sd * 19), T(100, sd * 21), T(vB + 2, sd * 13), T(36, -sd * 1 + 6), T(36, -sd * 6 + 6), T(vB, -sd * 1), T(104, sd * 9)], true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="' + f(1.9 * s) + '" stroke-linejoin="round"/>' +
        pLine([T(hNeck + 2, sd * 17), T(100, sd * 18), T(vB, sd * 10)], c.shirtD, 1.3 * s); });
    svg += '<path d="' + pPath([T(39, -35), T(40, 0), T(39, 35), T(28, 35), T(29, 0), T(28, -35)], true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/>' + pLine([T(33, -32), T(34, 0), T(33, 32)], c.shirtD, 1.2 * s);
    svg += '<path d="' + pPath([T(30, 2), T(4, -8), T(-20, -10), T(-20, -3), T(4, -1), T(30, 9)], true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="' + f(1.7 * s) + '"/><path d="' + pPath([T(30, 4), T(10, 12), T(-10, 15), T(-10, 22), T(10, 19), T(30, 11)], true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="' + f(1.7 * s) + '"/><path d="' + pPath([T(41, 0), T(41, 11), T(27, 11), T(27, 0)], true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="' + f(1.8 * s) + '"/>';
  }
  if (OF.over === "labcoat") [-1, 1].forEach(function (sd) {   // an open white coat to mid-thigh: panel, lapel, pocket
    var pan = [T(hSh, sd * 41), T(hSh + 5, sd * 30), T(hNeck + 2, sd * 15), T(86, sd * 9), T(-66, sd * 12), T(-68, sd * 48), T(40, sd * 46), T(96, sd * 46)];
    svg += '<path d="' + pPath(pan, true) + '" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="' + f(2.2 * s) + '"/>';
    svg += '<path d="M' + [T(hNeck + 2, sd * 15), T(92, sd * 26), T(86, sd * 9)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + '" fill="' + c.coatD + '" stroke="' + INK + '" stroke-width="' + f(1.6 * s) + '" stroke-linejoin="round"/>';
    svg += '<path d="M' + [T(-18, sd * 20), T(-18, sd * 40), T(-40, sd * 40), T(-40, sd * 20)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="none" stroke="' + c.coatD + '" stroke-width="' + f(1.4 * s) + '"/>' + pLine([T(60, sd * 40), T(-50, sd * 44)], c.coatD, 1.2 * s);
  });
  if (OF.over === "labcoat" && OF.closed) {   // the same coat buttoned up to a stand collar and down to the knee: a greatcoat (a London policeman of 1952)
    var gc = [T(hNeck + 3, -14), T(hSh + 4, -43), T(92, -45), T(38, -43), T(8, -42), T(-60, -49), T(-108, -54), T(-111, -20), T(-109, 6), T(-111, 24), T(-108, 54), T(-60, 49), T(8, 42), T(38, 43), T(92, 45), T(hSh + 4, 43), T(hNeck + 3, 14), T(hNeck - 1, 0)], gd = pPath(gc, true);
    svg += '<path d="' + gd + '" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="' + f(2.2 * s) + '"/><linearGradient id="khgc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".2" stop-color="#fff" stop-opacity=".06"/><stop offset=".36" stop-color="#fff" stop-opacity=".2"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient><path d="' + gd + '" fill="url(#khgc)"/>';
    svg += pLine([T(hNeck - 4, 11), T(70, 15), T(8, 14), T(-60, 17), T(-109, 19)], INK, 1.6 * s) + [[30, -38, 14, -22], [34, 37, 16, 24], [-14, -30, -100, -38], [-10, 32, -98, 42], [-20, -10, -100, -13], [96, -34, 74, -24], [96, 34, 74, 26]].map(function (q) { return pLine([T(q[0], q[1]), T(q[2], q[3])], c.coatD, 2 * s); }).join("");
    [88, 64, 40, 16].forEach(function (h) { [-9, 9].forEach(function (w) { var b = T(h, w); svg += '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(2.7 * s) + '" fill="#c9ced3" stroke="' + INK + '" stroke-width="' + f(.9 * s) + '"/><circle cx="' + f(b[0] - .8 * s) + '" cy="' + f(b[1] - .8 * s) + '" r="' + f(.9 * s) + '" fill="#fff"/>'; }); });
    [-1, 1].forEach(function (sd) { svg += '<path d="M' + [T(-22, sd * 20), T(-19, sd * 40), T(-27, sd * 41), T(-30, sd * 20)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + c.coatD + '" stroke="' + INK + '" stroke-width="' + f(1.2 * s) + '"/>'; });
    svg += '<path d="' + pPath([T(hNeck + 13, -12), T(hNeck + 12, 12), T(hNeck, 17), T(hNeck - 5, 2), T(hNeck, -17)], true) + '" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="' + f(1.8 * s) + '"/>' + pLine([T(hNeck + 11, 1), T(hNeck - 5, 2)], INK, 1.3 * s) + [-9, 10].map(function (w) { return pLine([T(hNeck + 4, w - 2), T(hNeck + 4, w + 2)], "#c9ced3", 2 * s); }).join("");
  }
  if (OF.over === "suit") {   // a buttoned suit jacket: two fronts crossing at the waist button, notched lapels, a flower, a pocket square, pocket flaps
    [1, -1].forEach(function (sd) {
      var pan = [T(hSh, sd * 41), T(hSh + 5, sd * 30), T(hNeck + 2, sd * 15), T(70, sd * 9), T(34, -sd * 2.5), T(-14, -sd * 1.5), T(-34, sd * 10), T(-34, sd * 45), T(20, sd * 41), T(60, sd * 41), T(96, sd * 45)];
      svg += '<path d="' + pPath(pan, true) + '" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="' + f(2.2 * s) + '" stroke-linejoin="round"/>';
      svg += '<path d="M' + [T(hNeck + 4, sd * 14), T(hNeck - 3, sd * 24), T(94, sd * 22), T(91, sd * 28), T(86, sd * 27), T(36, -sd * 1), T(70, sd * 8.6)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + c.coatD + '" stroke="' + INK + '" stroke-width="' + f(1.5 * s) + '" stroke-linejoin="round"/>' +
        pLine([T(94, sd * 22), T(97, sd * 14.5)], INK, 1.2 * s) + pLine([T(hNeck - 4, sd * 22), T(88, sd * 25), T(42, sd * 2)], "#4a505e", .9 * s);
      svg += '<path d="M' + [T(-2, sd * 17), T(-1, sd * 37), T(-7, sd * 37), T(-8, sd * 17)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + c.coatD + '" stroke="' + INK + '" stroke-width="' + f(1.1 * s) + '"/>' + pLine([T(52, sd * 36), T(24, sd * 33), T(-20, sd * 36)], c.coatD, 1.4 * s);
    });
    [28, 8].forEach(function (h) { var bp = T(h, 1); svg += '<circle cx="' + f(bp[0]) + '" cy="' + f(bp[1]) + '" r="' + f(2.3 * s) + '" fill="#0f1116" stroke="#5a606e" stroke-width="' + f(.8 * s) + '"/>'; });
    svg += '<path d="M' + [T(82, 24), T(88, 27), T(83, 30), T(89, 33), T(82, 36), T(78, 36), T(78, 24)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="' + f(1 * s) + '" stroke-linejoin="round"/>' + pLine([T(78, 23), T(78, 37)], "#0f1116", 1.8 * s);
    var fl0 = T(90, 21); [0, 1, 2, 3, 4].forEach(function (j) { var a5 = j * 1.2566 - 1.57; svg += '<ellipse cx="' + f(fl0[0] + Math.cos(a5) * 3.1 * s) + '" cy="' + f(fl0[1] + Math.sin(a5) * 3.1 * s) + '" rx="' + f(2.6 * s) + '" ry="' + f(2.2 * s) + '" fill="#fdf6ee" stroke="#b9a48c" stroke-width="' + f(.6 * s) + '"/>'; });
    svg += '<circle cx="' + f(fl0[0]) + '" cy="' + f(fl0[1]) + '" r="' + f(1.5 * s) + '" fill="#d9a72e"/>' + pLine([[fl0[0], fl0[1] + 4 * s], [fl0[0] - 1.5 * s, fl0[1] + 11 * s]], "#5e7a3a", 1.4 * s);
  }
  if (OF.over === "jacket") {   // a buttoned two-button jacket to the hip: panels, notched lapels, flap pockets, a pocket square, the front edges rounded away
    var PL = function (a) { return a.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L"); };
    [1, -1].forEach(function (sd) {
      var x0 = -sd * 1.5, pan = [T(hSh - 2, sd * 41), T(hSh + 4.5, sd * 29), T(hNeck + 5, sd * 14), T(84, sd * 11), T(46, x0), T(18, x0), T(-14, sd * 4), T(-29, sd * 14), T(-33, sd * 28), T(-32, sd * 42.5), T(6, sd * 39), T(46, sd * 36.5), T(80, sd * 40), T(100, sd * 42)];
      svg += '<path d="' + pPath(pan, true) + '" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="' + f(2.2 * s) + '" stroke-linejoin="round"/>';
      svg += '<path d="' + pPath([T(94, sd * 37), T(60, sd * 31), T(20, sd * 33), T(-28, sd * 37), T(-30, sd * 42), T(6, sd * 38), T(46, sd * 36), T(84, sd * 41)], true) + '" fill="' + c.coatD + '" opacity=".5"/>' + pLine([T(74, sd * 25), T(30, sd * 24), T(2, sd * 27)], c.coatD, 1.3 * s);   // the shaded side, the front dart
      svg += '<path d="M' + PL([T(hNeck + 11, sd * 11.5), T(hNeck + 9, sd * 14.5), T(hNeck + 1, sd * 19), T(103, sd * 28), T(98, sd * 22), T(94, sd * 31), T(66, sd * 17), T(45, x0), T(84, sd * 8)]) + ' Z" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="' + f(1.7 * s) + '" stroke-linejoin="round"/>' + pLine([T(hNeck - 1, sd * 14), T(84, sd * 11), T(50, sd * 1)], c.coatD, 2.4 * s);
      svg += '<path d="M' + PL([T(3, sd * 16), T(5, sd * 34), T(-3, sd * 34.5), T(-5, sd * 16.5)]) + ' Z" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="' + f(1.4 * s) + '" stroke-linejoin="round"/>';
    });
    svg += '<path d="M' + PL([T(82, 21), T(84, 33), T(88, 31), T(93, 27), T(88, 24), T(92, 21)]) + ' Z" fill="#f7f5ef" stroke="' + INK + '" stroke-width="' + f(1.2 * s) + '" stroke-linejoin="round"/>' + pLine([T(82, 20), T(84, 34)], INK, 1.5 * s);
    [40, 20].forEach(function (h) { var b = T(h, 1.5); svg += '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(2.3 * s) + '" fill="' + c.coatD + '" stroke="' + INK + '" stroke-width="' + f(1 * s) + '"/>'; });
  }
  if (OF.dress) { var sb = T(15, 0); svg += '<path d="' + pPath([T(22, -34), T(19, 0), T(22, 34), T(9, 36), T(6, 0), T(9, -36)], true) + '" fill="' + c.hat + '" stroke="' + INK + '" stroke-width="' + f(1.5 * s) + '"/>' +
    '<path d="M' + f(sb[0]) + ' ' + f(sb[1]) + ' q' + f(-9 * s) + ' ' + f(-11 * s) + ' ' + f(-15 * s) + ' ' + f(-3 * s) + ' q' + f(-1 * s) + ' ' + f(9 * s) + ' ' + f(15 * s) + ' ' + f(3 * s) + ' q' + f(9 * s) + ' ' + f(-11 * s) + ' ' + f(15 * s) + ' ' + f(-3 * s) + ' q' + f(1 * s) + ' ' + f(9 * s) + ' ' + f(-15 * s) + ' ' + f(3 * s) + ' Z M' + f(sb[0]) + ' ' + f(sb[1]) + ' l' + f(-7 * s) + ' ' + f(17 * s) + ' l' + f(5 * s) + ' ' + f(-1 * s) + ' Z M' + f(sb[0]) + ' ' + f(sb[1]) + ' l' + f(6 * s) + ' ' + f(18 * s) + ' l' + f(-5 * s) + ' ' + f(-2 * s) + ' Z" fill="' + c.hat + '" stroke="' + INK + '" stroke-width="' + f(1.3 * s) + '" stroke-linejoin="round"/><circle cx="' + f(sb[0]) + '" cy="' + f(sb[1]) + '" r="' + f(3 * s) + '" fill="' + c.hatD + '" stroke="' + INK + '" stroke-width="' + f(1 * s) + '"/>'; }
  if (OF.over === "knit") {   // a knitted waistcoat without sleeves over the shirt: a V neck, columns of stitches, ribbed edges
    var kv = [T(hSh + 5.5, -27), T(hSh - 1, -36), T(95, -35.5), T(74, -38.5), T(32, -35), T(-4, -41), T(-12, -30), T(-13, 0), T(-12, 30), T(-4, 41), T(32, 35), T(74, 38.5), T(95, 35.5), T(hSh - 1, 36), T(hSh + 5.5, 27), T(hNeck + 1, 16), T(hNeck - 6, 13), T(78, 0), T(78, 0), T(hNeck - 6, -13), T(hNeck + 1, -16)], kd = "", kc, kr;
    svg += '<path d="' + pPath(kv, true) + '" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="' + f(2.2 * s) + '" stroke-linejoin="round"/>';
    for (kc = -4; kc <= 4; kc++) for (kr = 0; kr < 20; kr++) { var kh = -2 + kr * 5.2, kx = kc * 7.6; if (kh > 72 && Math.abs(kx) < (kh - 72) * .42 + 4) continue; if (Math.abs(kx) > 33) continue; var k0 = T(kh + 3, kx - 2.6), k1 = T(kh, kx), k2 = T(kh + 3, kx + 2.6); kd += 'M' + f(k0[0]) + ' ' + f(k0[1]) + ' L' + f(k1[0]) + ' ' + f(k1[1]) + ' L' + f(k2[0]) + ' ' + f(k2[1]) + ' '; }
    svg += '<path d="' + kd + '" stroke="' + c.coatD + '" stroke-width="' + f(1.15 * s) + '" fill="none" stroke-linecap="round" opacity=".8"/>';
    [-1, 1].forEach(function (sd) { svg += pLine([T(hNeck - 1, sd * 15.5), T(hNeck - 9, sd * 12.4), T(74.5, sd * 1.4)], c.coatD, 3.4 * s) + pLine([T(hNeck - 1, sd * 16.4), T(hNeck - 9, sd * 13.4), T(74, sd * 2.2)], "#fff", .7 * s, ' opacity=".45"'); });
    for (kc = -36; kc <= 36; kc += 4) svg += pLine([T(-11 + Math.abs(kc) * .06, kc), T(-3.5 + Math.abs(kc) * .02, kc * .97)], c.coatD, 1.1 * s);
  }
  if (OF.over === "cardigan") [-1, 1].forEach(function (sd) {   // an open cardigan to the hips: a ribbed band down the front, a pocket, three buttons
    var cg = [T(hSh, sd * 41), T(hSh + 5, sd * 30), T(hNeck + 2, sd * 15), T(88, sd * 11), T(40, sd * 12), T(-38, sd * 14), T(-42, sd * 30), T(-38, sd * 47), T(4, sd * 44), T(50, sd * 41), T(94, sd * 44)];
    svg += '<path d="' + pPath(cg, true) + '" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="' + f(2.1 * s) + '" stroke-linejoin="round"/>' + pLine([T(hNeck + 1, sd * 16), T(88, sd * 14.5), T(40, sd * 15.5), T(-36, sd * 17.5)], c.coatD, 4.4 * s, ' opacity=".8"');
    for (var cq = 0; cq < 24; cq++) svg += pLine([T(108 - cq * 6, sd * 12.4), T(108 - cq * 6, sd * 17)], c.coat, 1 * s, ' opacity=".7"');
    [24, 30, 36].forEach(function (x) { svg += pLine([T(92, sd * x), T(40, sd * (x - 1)), T(-34, sd * (x + 2))], c.coatD, .8 * s, ' opacity=".55"'); });
    svg += '<path d="M' + [T(-6, sd * 21), T(-6, sd * 39), T(-28, sd * 40), T(-28, sd * 21)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="none" stroke="' + c.coatD + '" stroke-width="' + f(1.5 * s) + '"/>';
    if (sd > 0) [70, 42, 14].forEach(function (h) { var bp = T(h, 14.6); svg += '<circle cx="' + f(bp[0]) + '" cy="' + f(bp[1]) + '" r="' + f(2.3 * s) + '" fill="#e9dcc3" stroke="' + INK + '" stroke-width="' + f(.9 * s) + '"/>'; }); });
  if (OF.over === "suspenders") [-1, 1].forEach(function (sd) {   // braces over the shirt: two straps, a brass clip at each waist end
    svg += pLine([T(hSh + 3.6, sd * 24), T(84, sd * 23), T(40, sd * 21), T(12, sd * 20)], INK, 7.4 * s) + pLine([T(hSh + 3.6, sd * 24), T(84, sd * 23), T(40, sd * 21), T(12, sd * 20)], c.strap || "#24262c", 5.4 * s) + pLine([T(hSh + 2, sd * 22.6), T(84, sd * 21.6), T(40, sd * 19.6), T(20, sd * 18.8)], "#6a6f78", .8 * s) +
      '<path d="M' + [T(17, sd * 20 - 3.4), T(17, sd * 20 + 3.4), T(7, sd * 20 + 2.6), T(7, sd * 20 - 2.6)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="#c9a24b" stroke="' + INK + '" stroke-width="' + f(1.1 * s) + '"/>'; });
  if (OF.bow) { var bw0 = T(hNeck - 8, 0); svg += '<path d="M' + f(bw0[0]) + ' ' + f(bw0[1]) + ' l' + f(-10 * s) + ' ' + f(-5 * s) + ' q' + f(-2 * s) + ' ' + f(5 * s) + ' 0 ' + f(10 * s) + ' Z M' + f(bw0[0]) + ' ' + f(bw0[1]) + ' l' + f(10 * s) + ' ' + f(-5 * s) + ' q' + f(2 * s) + ' ' + f(5 * s) + ' 0 ' + f(10 * s) + ' Z" fill="' + c.tie + '" stroke="' + INK + '" stroke-width="' + f(1.4 * s) + '" stroke-linejoin="round"/><rect x="' + f(bw0[0] - 2.4 * s) + '" y="' + f(bw0[1] - 2.8 * s) + '" width="' + f(4.8 * s) + '" height="' + f(5.6 * s) + '" rx="' + f(1.4 * s) + '" fill="#2c3038" stroke="' + INK + '" stroke-width="' + f(1.1 * s) + '"/>'; }
  if (OF.lace) {   // lace over the bodice: rows of small flowers and scallops, a fine edge under the scarf, a satin sash at the waist
    for (var lr = 0; lr < 6; lr++) for (var lc = -3; lc <= 3; lc++) { var lp = T(88 - lr * 13, lc * 9.6 + (lr % 2 ? 4.8 : 0)); if (Math.abs(lc * 9.6 + (lr % 2 ? 4.8 : 0)) > 33 - lr * .5) continue;
      for (var lk = 0; lk < 5; lk++) { var la = lk * 1.2566 + lr; svg += '<ellipse cx="' + f(lp[0] + Math.cos(la) * 1.9 * s) + '" cy="' + f(lp[1] + Math.sin(la) * 1.9 * s) + '" rx="' + f(1.35 * s) + '" ry="' + f(1 * s) + '" fill="#fff" stroke="' + c.shirtD + '" stroke-width="' + f(.55 * s) + '"/>'; }
      svg += '<circle cx="' + f(lp[0]) + '" cy="' + f(lp[1]) + '" r="' + f(.9 * s) + '" fill="#e8dcc0"/>'; }
    svg += '<path d="' + pPath([T(18, -34), T(14, 0), T(18, 34), T(8, 35), T(4, 0), T(8, -35)], true) + '" fill="#efe6d4" stroke="' + c.shirtD + '" stroke-width="' + f(1.2 * s) + '"/>';
  }
  if (OF.steth) {   // a stethoscope round the neck: both tubes down the coat, joined at the chest piece
    var stA = [T(hNeck + 6, -13), T(92, -21), T(70, -17), T(54, -6)], stB = [T(hNeck + 6, 13), T(90, 20), T(66, 15), T(54, -6)], cp0 = T(30, -9);
    [[c.stethD || "#20262d", 5.2], [c.stethC || "#3f4d5a", 3.2], ["#8b9aa8", 1]].forEach(function (q) { svg += '<path d="' + pPath(stA, false) + '" stroke="' + q[0] + '" stroke-width="' + f(q[1] * s) + '" fill="none" stroke-linecap="round"/><path d="' + pPath(stB, false) + '" stroke="' + q[0] + '" stroke-width="' + f(q[1] * s) + '" fill="none" stroke-linecap="round"/>' + pLine([T(54, -6), cp0], q[0], q[1] * s); });
    svg += '<circle cx="' + f(cp0[0]) + '" cy="' + f(cp0[1]) + '" r="' + f(7.4 * s) + '" fill="#c9cfd4" stroke="' + INK + '" stroke-width="' + f(1.6 * s) + '"/><circle cx="' + f(cp0[0]) + '" cy="' + f(cp0[1]) + '" r="' + f(4.8 * s) + '" fill="#eef1f3" stroke="#7d8890" stroke-width="' + f(1 * s) + '"/><path d="M' + f(cp0[0] - 3 * s) + ' ' + f(cp0[1] - 1.4 * s) + ' q' + f(2 * s) + ' ' + f(-3 * s) + ' ' + f(5 * s) + ' ' + f(-1.6 * s) + '" stroke="#fff" stroke-width="' + f(1.2 * s) + '" fill="none" stroke-linecap="round"/>';
  }
  if (OF.over === "kilt") {   // an ancient Egyptian shendyt: pleated white linen from the waist to the knee, a belt, the front panel
    var kl = [T(wy + 12, -41), T(wy + 12, 41), T(-40, 50), T(-96, 54), T(-104, 30), T(-100, 0), T(-104, -30), T(-96, -54), T(-40, -50)];
    svg += '<path d="' + pPath(kl, true) + '" fill="' + (c.kilt || "#f3efe4") + '" stroke="' + INK + '" stroke-width="' + f(2.1 * s) + '"/>';
    for (var kp = -46; kp <= 46; kp += 6.5) svg += pLine([T(wy + 2, kp * .86), T(-60, kp * 1.06), T(-98 - Math.abs(kp) * .1, kp * 1.12)], c.kiltD || "#cfc6b0", 1 * s);
    svg += '<path d="' + pPath([T(wy + 4, -6), T(wy + 4, 16), T(-92, 26), T(-98, 8)], true) + '" fill="' + (c.kilt || "#f3efe4") + '" stroke="' + INK + '" stroke-width="' + f(1.4 * s) + '"/>';
    for (var kq = 0; kq < 5; kq++) svg += pLine([T(wy + 2, -4 + kq * 4.6), T(-94, 10 + kq * 3.8)], c.kiltD || "#cfc6b0", .9 * s);
    svg += '<path d="' + pPath([T(wy + 14, -42), T(wy + 14, 42), T(wy + 5, 42), T(wy + 5, -42)], true) + '" fill="' + (c.belt || "#c8a24a") + '" stroke="' + INK + '" stroke-width="' + f(1.6 * s) + '"/>' + pLine([T(wy + 9.5, -40), T(wy + 9.5, 40)], "#8a6a24", 1 * s);
  }
  if (OF.collar === "wesekh") {   // the beaded broad collar: rows of faience, gold and carnelian beads round the neck, drop pendants on the outer row
    var wc = [c.w1 || "#2f8f8a", c.w2 || "#d4a53a", c.w3 || "#2c4f8f", c.w4 || "#b8452e"], wr0 = 14;
    for (var wi = 3; wi >= 0; wi--) { var ro = wr0 + (wi + 1) * 7.5, ri = wr0 + wi * 7.5, pts = [];
      for (var wa = -70; wa <= 70; wa += 7) { var ar = wa * Math.PI / 180; pts.push(T(hNeck - 2 - ro * Math.cos(ar), ro * Math.sin(ar) * 1.18)); }
      for (wa = 70; wa >= -70; wa -= 7) { ar = wa * Math.PI / 180; pts.push(T(hNeck - 2 - ri * Math.cos(ar), ri * Math.sin(ar) * 1.18)); }
      svg += '<path d="M' + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + wc[wi] + '" stroke="' + INK + '" stroke-width="' + f(1.1 * s) + '" stroke-linejoin="round"/>';
      for (wa = -68; wa <= 68; wa += 5) { ar = wa * Math.PI / 180; svg += pLine([T(hNeck - 2 - ri * Math.cos(ar), ri * Math.sin(ar) * 1.18), T(hNeck - 2 - ro * Math.cos(ar), ro * Math.sin(ar) * 1.18)], "rgba(30,20,10,.35)", .7 * s); }
    }
    for (wa = -60; wa <= 60; wa += 10) { ar = wa * Math.PI / 180; var dp = T(hNeck - 2 - (wr0 + 31) * Math.cos(ar), (wr0 + 31) * Math.sin(ar) * 1.18), dq = T(hNeck - 2 - (wr0 + 38) * Math.cos(ar), (wr0 + 38) * Math.sin(ar) * 1.18);
      svg += '<path d="M' + f(dp[0]) + ' ' + f(dp[1]) + ' Q' + f(dq[0] - 3 * s) + ' ' + f(dq[1]) + ' ' + f(dq[0]) + ' ' + f(dq[1] + 2 * s) + ' Q' + f(dq[0] + 3 * s) + ' ' + f(dq[1]) + ' ' + f(dp[0]) + ' ' + f(dp[1]) + ' Z" fill="' + wc[1] + '" stroke="' + INK + '" stroke-width="' + f(.9 * s) + '"/>'; }
  }
  // o.toon: the head grows from the chin, so the figure reads as a cartoon
  var TS = TP.head, ta = tilt * Math.PI / 180, hcD = [hc0[0] + Math.sin(ta) * 24 * s * (TS - 1), hc0[1] - Math.cos(ta) * 24 * s * (TS - 1)];
  J.head = hcD;
  // what falls from the head onto the shoulders (a scarf, long hair) stays lying on them when the head tilts: below the chin its points move over
  // from the head's frame to the trunk's
  var hcV = [hcU[0] + Math.sin(lean) * 24 * s * (TS - 1), hcU[1] - Math.cos(lean) * 24 * s * (TS - 1)], drape = !hT ? null : function (p) { var w = Math.max(0, Math.min(1, (p[1] - 14) / 34)), k = s * TS; w = w * w * (3 - 2 * w); if (!w) return p;
    var wx = hcV[0] + (p[0] * Math.cos(lean) - p[1] * Math.sin(lean)) * k - hcD[0], wy = hcV[1] + (p[0] * Math.sin(lean) + p[1] * Math.cos(lean)) * k - hcD[1]; return [lerp(p[0], (wx * Math.cos(ta) + wy * Math.sin(ta)) / k, w), lerp(p[1], (wy * Math.cos(ta) - wx * Math.sin(ta)) / k, w)]; };
  var headSvg = pHead(hcD, s * TS, tilt, o, c, drape);
  svg += raised;
  // ── arms: sleeve to the wrist with a ribbed cuff, the hand ──
  var arms = o.arms || [{}, {}], armSvg = ["", ""], foreArm = ["", ""];
  [-1, 1].forEach(function (sd, i) {
    var A = arms[i] || {}, sp = T(hSh + 3, sd * 40);   // shoulder joint at 0.818H (119 units above the hip joints, less a slump)
    var tg = A.to || (A.hip ? [H[0] + A.hip[0] * s, H[1] + A.hip[1] * s] : A.rel ? [sp[0] + A.rel[0] * s, sp[1] + A.rel[1] * s] : [sp[0] + sd * 10 * s, sp[1] + 128 * s]);
    // straight: a reaching arm (a stretch overhead) is one straight line from the shoulder through the elbow to the wrist
    if (A.straight) { var rdx = tg[0] - sp[0], rdy = tg[1] - sp[1], rdl = Math.hypot(rdx, rdy) || 1; tg = [sp[0] + rdx / rdl * 132 * TP.arm * s, sp[1] + rdy / rdl * 132 * TP.arm * s]; }
    var el = A.straight ? [sp[0] + (tg[0] - sp[0]) * 74 / 132, sp[1] + (tg[1] - sp[1]) * 74 / 132] : pIK(sp, tg, 74 * TP.arm * s, 58 * TP.arm * s, A.bend == null ? -sd : A.bend), dx = tg[0] - el[0], dy = tg[1] - el[1], dl = Math.hypot(dx, dy) || 1, wr = [el[0] + dx / dl * Math.min(dl, 58 * TP.arm * s), el[1] + dy / dl * Math.min(dl, 58 * TP.arm * s)];
    // measured pose (motion capture): the elbow is given too, and both parts of the arm may look shorter, as an arm that comes toward
    // us or goes away from us really does
    var eg = A.elTo || (A.elHip ? [H[0] + A.elHip[0] * s, H[1] + A.elHip[1] * s] : A.elRel ? [sp[0] + A.elRel[0] * s, sp[1] + A.elRel[1] * s] : null);
    if (eg) { el = eg; dx = tg[0] - el[0]; dy = tg[1] - el[1]; dl = Math.hypot(dx, dy) || 1; wr = [tg[0], tg[1]]; }
    J.sh.push(sp); J.el.push(el); J.wr.push(wr);
    var cb = Math.min(8 * s, dl * .4), cuff = [wr[0] - dx / dl * cb, wr[1] - dy / dl * cb], sp0 = [sp[0] - sd * 3 * s, sp[1] - 4 * s];
    var ang1 = Math.atan2(el[1] - sp[1], el[0] - sp[0]), ang2 = Math.atan2(dy, dx), bendA = Math.abs(((ang2 - ang1 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
    var ux = el[0] - sp[0], uy = el[1] - sp[1], ul = Math.hypot(ux, uy) || 1; ux /= ul; uy /= ul;
    var RZ = Math.max(0, Math.min(1, (.3 - uy) / .8)), Z2 = function (x0, x1) { return x0 + (x1 - x0) * RZ; };   // RZ: how far the arm is raised (0 hanging, 1 up), the shoulder rises with it
    var nx0 = sd > 0 ? uy : -uy, ny0 = sd > 0 ? -ux : ux, N0 = T(hSh + 5.5 + 1.5 * RZ, sd * (28 + 2 * RZ));   // across the arm toward its outer (deltoid) side; N0 on the slope of the shoulder
    var FS = Math.min(1, ul / (62 * s));   // a foreshortened upper arm: the sleeve's cap shortens with it
    var Q = function (a, b) { b *= FS * (WD < 1 ? .8 : 1); a *= WD; return [sp[0] + (nx0 * a + ux * b) * s, sp[1] + (ny0 * a + uy * b) * s]; };
    var ap = [Q(0, 15), L2p(sp, el, .3, 0), L2p(sp, el, .75, 0), el, L2p(el, cuff, .35, 0), cuff], aw = [25.5 * sW, 24.5 * sW, 21.5 * sW, 20.5 * sW, 20 * sW, 16.5 * sW], GZ = OF.over === "galabeya";
    if (GZ) aw = [27 * sW, 27 * sW, 27 * sW, 28 * sW, 30 * sW, 31 * sW];   // the galabeya's wide sleeve, open at the wrist
    var coat = OF.over === "labcoat" || OF.over === "suit" || OF.over === "jacket" || OF.over === "cardigan", sc = coat ? c.coat : c.shirt, scD = coat ? c.coatD : c.shirtD, sleeve;
    if (OF.top === "tshirt" && !coat) {   // bare arm, the short sleeve over its top
      var bare = [Q(0, 9), L2p(sp, el, .3, 0), L2p(sp, el, .75, 0), el, L2p(el, wr, .35, 0), wr], bw = [21 * sW, 20 * sW, 18 * sW, 16.5 * sW, 17 * sW, 13 * sW];
      // the sleeve follows the shoulder: from the neck the top line slopes down to the shoulder point, then rounds over the deltoid
      // into the sleeve (no cap standing up above the shoulder line like a pad)
      var cap = [N0, Q(Z2(4, 8.5), Z2(1.5, -5.5)), Q(Z2(10.5, 13.6), Z2(7.5, 3)), Q(13.8, 17), Q(14.8, 26), Q(15.2, 36), Q(-12.8, 36.6), Q(-12.6, 22), Q(-11.4, 11)];
      sleeve = pLimbDraw(pLimb(bare, bw, false), c.skin, s, pShade(bare, bw, c.skinD, s, .45), 2.2) +
        '<path d="' + pPath(cap, true) + '" fill="' + sc + '"/><path d="' + pPath(cap, false) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(2.3 * s) + '" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<path d="' + pPath([Q(4.5, 3), Q(0, 7.5), Q(-6, 10.5), Q(-10.6, 12)], false) + '" stroke="' + scD + '" stroke-width="' + f(1.1 * s) + '" fill="none"/>' +   // the sleeve's seam round the armhole
        pLine([Q(-10.4, 17), Q(-3, 27)], scD, 1.2 * s) + pLine([Q(4, 34.4), Q(9, 27.5)], scD, 1.1 * s) + pLine([Q(-11, 34.6), Q(13.6, 34.2)], scD, .9 * s);   // folds, the hem's stitching
    } else {
      var cap2 = [N0, Q(Z2(4, 8.5), Z2(1.5, -5.5)), Q(Z2(10.5, 13.6), Z2(7.5, 3)), Q(13.4, 17), Q(13, 23), Q(12.1, 31), Q(-11.8, 30), Q(-12, 20), Q(-11.4, 11)];
      sleeve = pLimbDraw(pLimb(ap, aw, false), sc, s, pShade(ap, aw, scD, s), 2.3) + '<path d="' + pPath(cap2, true) + '" fill="' + sc + '"/>' +
        '<path d="' + pPath(cap2.slice(0, 6), false) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(2.3 * s) + '" stroke-linejoin="round" stroke-linecap="round"/><path d="' + pPath(cap2.slice(6), false) + '" fill="none" stroke="' + INK + '" stroke-width="' + f(2.3 * s) + '" stroke-linecap="round"/>' +
        '<path d="' + pPath([Q(4.5, 3), Q(0, 7.5), Q(-6, 10.5), Q(-10.6, 12)], false) + '" stroke="' + scD + '" stroke-width="' + f(1.1 * s) + '" fill="none"/>';
    }
    // fabric bunching at the elbow: more folds the more the arm is bent, on the inside of the bend
    // the inside of the bend points from the elbow toward the middle of shoulder and wrist; folds sit there, inside the sleeve
    var mx = (sp[0] + wr[0]) / 2 - el[0], my = (sp[1] + wr[1]) / 2 - el[1], ml = Math.hypot(mx, my) || 1, vi = [mx / ml, my / ml], folds = "", nf = bendA > .35 ? 3 : 1;
    for (var q = 0; q < nf; q++) { var o0 = (q - (nf - 1) / 2) * 5.5 * s + (bendA > 1.9 ? 9 * s : 0), bx = el[0] + vi[0] * 4 * s + Math.cos(ang2) * o0, by = el[1] + vi[1] * 4 * s + Math.sin(ang2) * o0;
      folds += '<path d="M' + f(bx + vi[0] * 5 * s) + ' ' + f(by + vi[1] * 5 * s) + ' Q' + f(bx - Math.cos(ang2) * 2.5 * s) + ' ' + f(by - Math.sin(ang2) * 2.5 * s) + ' ' + f(bx - vi[0] * 5 * s) + ' ' + f(by - vi[1] * 5 * s) + '" stroke="' + c.shirtD + '" stroke-width="' + f(1.3 * s) + '" fill="none" stroke-linecap="round"/>'; }
    folds += '<path d="' + pPath([L2p(sp, el, .2, 4 * s), L2p(sp, el, .5, 6 * s)], false) + '" stroke="' + c.shirtD + '" stroke-width="' + f(1.1 * s) + '" fill="none" opacity=".7"/>';
    // ribbed cuff, a little wider than the wrist, then the hand
    var cp = [cuff, [wr[0] + dx / dl * 1.5 * s, wr[1] + dy / dl * 1.5 * s]], cuffSvg = OF.top === "tshirt" && !coat ? "" : pLimbDraw(pLimb(cp, coat ? [14.8 * s, 15.4 * s] : [17.5 * s, 16.5 * s], false), coat ? c.shirt : sc, s, "", 2), rib = "";
    if (OF.top === "sweater" && !coat) for (var qq = -6; qq <= 6; qq += 3) { var nx2 = -dy / dl, ny2 = dx / dl; rib += pLine([[cuff[0] + nx2 * qq * s, cuff[1] + ny2 * qq * s], [cuff[0] + nx2 * qq * s + dx / dl * 8 * s, cuff[1] + ny2 * qq * s + dy / dl * 8 * s]], c.shirtD, .9 * s); }
    var ha = A.rot != null ? A.rot * Math.PI / 180 : Math.atan2(dy, dx), side = A.side || (sd * (Math.cos(ha) >= 0 ? -1 : 1));
    var hand = pHand([wr[0] - Math.cos(ha) * 1 * s, wr[1] - Math.sin(ha) * 1 * s], ha, A.hand || "relaxed", side, s * (TP.baby ? .68 : WD < 1 ? .78 : 1), c, A.palm);
    if (OF.top === "tshirt" && !coat) folds = "";
    if (GZ) { var gx = -dy / dl, gy = dx / dl; cuffSvg = ""; rib = ""; folds += pLine([[cuff[0] + gx * 14 * s - dx / dl * 3 * s, cuff[1] + gy * 14 * s - dy / dl * 3 * s], [cuff[0] - gx * 14 * s - dx / dl * 3 * s, cuff[1] - gy * 14 * s - dy / dl * 3 * s]], c.shirtD, 1.2 * s) + pLine([L2p(el, cuff, .1, 6 * s), L2p(el, cuff, .8, 8 * s)], c.shirtD, 1.6 * s) + pLine([L2p(el, cuff, .3, -5 * s), L2p(el, cuff, .9, -4 * s)], c.shirtD, 1.2 * s);
      armSvg[i] = pLimbDraw(pLimb([L2p(el, wr, .7, 0), wr], [15 * s, 13 * s], false), c.skin, s, "", 2) + hand + sleeve + folds; return; }
    if (OF.over === "mozzetta") foreArm[i] = pLimbDraw(pLimb([L2p(el, cuff, .12, 0), L2p(el, cuff, .5, 0), cuff], [21 * s, 21.5 * s, 18 * s], false), sc, s, pShade([el, L2p(el, cuff, .5, 0), cuff], [21 * s, 21 * s, 18 * s], scD, s), 2.2) + pLine([L2p(el, cuff, .3, -5 * s), L2p(el, cuff, .8, -4 * s)], scD, 1.1 * s) + pLine([L2p(el, cuff, .25, 4 * s), L2p(el, cuff, .7, 5 * s)], scD, 1.1 * s) + hand + cuffSvg;
    armSvg[i] = (coat ? hand + cuffSvg : "") + sleeve + folds.replace(new RegExp(c.shirtD, "g"), scD) + (coat ? "" : hand + cuffSvg) + rib;
  });
  if (OF.over === "mozzetta") {   // the pope's short velvet cape: over the shoulders and upper arms to the elbow, white fur down the front and round the hem; the forearms come out from under it
    var mzL = [], mzR = []; [0, 1].forEach(function (i) { var sd = i ? 1 : -1, S0 = J.sh[i], E0 = J.el[i], ex = E0[0] - S0[0], ey = E0[1] - S0[1], el0 = Math.hypot(ex, ey) || 1, ox = sd > 0 ? ey / el0 : -ey / el0, oy = sd > 0 ? -ex / el0 : ex / el0, P = function (k, d) { return [S0[0] + ex * k + ox * d * s, S0[1] + ey * k + oy * d * s]; };
      var q = [T(hNeck + 4, sd * 15), T(hSh + 9, sd * 30), P(.1, 17), P(.5, 19), P(.98, 21), P(1.06, 4), P(1.0, -13)]; if (i) mzR = q; else mzL = q; });
    var hemM = [T(20, -22), T(14, 0), T(20, 22)], mz = mzL.concat(hemM, mzR.slice().reverse(), [T(hNeck - 8, 0)]), mzd = pPath(mz, true), mid = "kmz" + (++CLIPN), edge = mzL.slice(4).concat(hemM, mzR.slice(4).reverse());
    var fur = function (q, w) { var d = pPath(q, false); return '<path d="' + d + '" stroke="' + INK + '" stroke-width="' + f((w + 2.4) * s) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#f4f1ea" stroke-width="' + f(w * s) + '" fill="none" stroke-linecap="round"/><path d="' + d + '" stroke="#b9b2a6" stroke-width="' + f(w * .8 * s) + '" stroke-dasharray="' + f(.9 * s) + ' ' + f(2 * s) + '" fill="none"/>'; };
    var cape = '<path d="' + mzd + '" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="' + f(2.3 * s) + '" stroke-linejoin="round"/><clipPath id="' + mid + '"><path d="' + mzd + '"/></clipPath><g clip-path="url(#' + mid + ')">';
    [[-34, -46, 9], [-20, -26, 6], [-10, -12, 5], [14, 18, 6], [26, 34, 9], [40, 52, 8]].forEach(function (q, j) { cape += pLine([T(112, q[0] * .6), T(70, q[0]), T(14, q[1])], c.coatD, q[2] * s, ' opacity=".55" stroke-linecap="round"') + pLine([T(104, q[0] * .6 + 5), T(66, q[0] + 5), T(26, q[1] + 5)], "#e0645a", 1.8 * s, ' opacity=".65" stroke-linecap="round"'); });
    cape += '</g>' + fur(edge, 4.4) + fur([T(hNeck - 8, 1), T(70, 2.5), T(16, 1)], 4) + [100, 84, 68, 52, 36].map(function (h) { var b = T(h, 8); return '<circle cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" r="' + f(1.9 * s) + '" fill="' + c.coat + '" stroke="#2a0608" stroke-width="' + f(.9 * s) + '"/>'; }).join("") +
      '<path d="' + pPath([T(hNeck + 9, -15), T(hNeck - 3, -17), T(hNeck - 12, -2), T(hNeck - 12, 3), T(hNeck - 3, 17), T(hNeck + 9, 15), T(hNeck - 1, 0)], true) + '" fill="#e9e6df" stroke="' + INK + '" stroke-width="' + f(1.7 * s) + '" stroke-linejoin="round"/>';
    armSvg[1] += cape; armSvg = [armSvg[0] + armSvg[1] + (arms[0] && arms[0].front ? "" : foreArm[0]) + (arms[1] && arms[1].front ? "" : foreArm[1]), ""];
    svg += armSvg[0]; armSvg = [arms[0] && arms[0].front ? foreArm[0] : "", arms[1] && arms[1].front ? foreArm[1] : ""];
  }
  // arms reaching up over the head (a stretch, a hand on the forehead) are drawn after the head
  var front = [arms[0] && arms[0].front, arms[1] && arms[1].front];
  [0, 1].forEach(function (i) { if (arms[i] && arms[i].behind) { svg = armSvg[i] + svg; armSvg[i] = ""; } });   // behind: true = a hand on the lower back, hidden by the trunk
  // split: the arms come back apart (arms: [left, right]), for hair, foam or a tool drawn between the body and the hands
  if (o.split) return { svg: pVol(svg + headSvg, s, o), arms: armSvg.map(function (a) { return pVol(a, s, o); }), joints: J };
  svg += (front[0] ? "" : armSvg[0]) + (front[1] ? "" : armSvg[1]) + headSvg + (front[0] ? armSvg[0] : "") + (front[1] ? armSvg[1] : "");
  if (OF.veil) {   // a sheer veil from the crown, falling behind the shoulders to the hips
    var vh = J.head, VP = function (x, y) { return [vh[0] + x * s, vh[1] + y * s]; }, vp = [VP(0, -39), VP(20, -36), VP(33, -14), VP(44, 30), VP(60, 90), VP(72, 160), VP(76, 214), VP(40, 222), VP(0, 218), VP(-40, 222), VP(-76, 214), VP(-72, 160), VP(-60, 90), VP(-44, 30), VP(-33, -14), VP(-20, -36)];
    svg = '<path d="' + pPath(vp, true) + '" fill="#ffffff" fill-opacity=".62" stroke="#b9b09c" stroke-width="' + f(1.4 * s) + '"/>' + [-1, 1].map(function (sd) { return pLine([VP(sd * 26, -20), VP(sd * 40, 40), VP(sd * 54, 110), VP(sd * 60, 214)], "#d8cfbf", 1.4 * s) + pLine([VP(sd * 36, 4), VP(sd * 54, 70), VP(sd * 70, 200)], "#fff", 1.8 * s); }).join("") + svg;
  }
  return { svg: pVol(svg, s, o), joints: J };
}
// tween two poses (numbers, points and arrays blend; strings switch at the midpoint)
function personMix(a, b, k) {
  if (k <= 0) return a; if (k >= 1) return b;
  function mix(x, y) {
    if (typeof x === "number" && typeof y === "number") return lerp(x, y, k);
    if (Array.isArray(x) && Array.isArray(y)) return x.map(function (v, i) { return mix(v, y[i]); });
    if (x && y && typeof x === "object" && typeof y === "object") { var o = {}, kk; for (kk in x) o[kk] = kk in y ? mix(x[kk], y[kk]) : x[kk]; for (kk in y) if (!(kk in o)) o[kk] = y[kk]; return o; }
    return k < .5 ? x : y;
  }
  var A = Object.assign({}, a, { legs: typeof a.legs === "object" ? a.legs : PLEGS[a.legs || "stand"] }), B = Object.assign({}, b, { legs: typeof b.legs === "object" ? b.legs : PLEGS[b.legs || "stand"] });
  return mix(A, B);
}
// a sofa from the front, at the person's scale: seat 0.26H, arms 0.37H, back 0.49H (olive fabric, seams, cushion folds)
function sofaFront(cx, fl, w, s) {
  var g = "", st = fl - 104 * s, x0 = cx - w / 2, x1 = cx + w / 2, OL = "#8d9256", OLD = "#6d7240", OLL = "#a3a86a";
  g += '<path d="M' + f(x0 + 30 * s) + ' ' + f(st - 8 * s) + ' L' + f(x0 + 38 * s) + ' ' + f(fl - 200 * s) + ' Q' + f(cx) + ' ' + f(fl - 212 * s) + ' ' + f(x1 - 38 * s) + ' ' + f(fl - 200 * s) + ' L' + f(x1 - 30 * s) + ' ' + f(st - 8 * s) + ' Z" fill="' + OLD + '" stroke="' + INK + '" stroke-width="' + f(2.2 * s) + '"/>';
  for (var i = 0; i < 2; i++) { var a = x0 + 44 * s + i * (w - 88 * s) / 2, b = a + (w - 88 * s) / 2 - 6 * s; g += '<path d="M' + f(a) + ' ' + f(st - 6 * s) + ' L' + f(a + 4 * s) + ' ' + f(fl - 190 * s) + ' Q' + f((a + b) / 2) + ' ' + f(fl - 200 * s) + ' ' + f(b - 4 * s) + ' ' + f(fl - 190 * s) + ' L' + f(b) + ' ' + f(st - 6 * s) + ' Z" fill="' + OL + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/>' + pLine([[a + 14 * s, fl - 170 * s], [a + 26 * s, fl - 150 * s]], OLD, 1.3 * s) + pLine([[b - 10 * s, st - 30 * s], [b - 22 * s, st - 16 * s]], OLD, 1.3 * s); }
  g += '<path d="M' + f(x0 + 26 * s) + ' ' + f(st - 10 * s) + ' L' + f(x1 - 26 * s) + ' ' + f(st - 10 * s) + ' L' + f(x1 - 20 * s) + ' ' + f(st + 14 * s) + ' L' + f(x0 + 20 * s) + ' ' + f(st + 14 * s) + ' Z" fill="' + OLL + '" stroke="' + INK + '" stroke-width="' + f(2 * s) + '"/>' + pLine([[cx, st - 10 * s], [cx, st + 14 * s]], OLD, 1.4 * s);
  g += R(x0 + 20 * s, st + 14 * s, w - 40 * s, 70 * s, OL, 2.2 * s) + pLine([[cx, st + 14 * s], [cx, st + 84 * s]], OLD, 1.4 * s) + R(x0 + 24 * s, st + 60 * s, w - 48 * s, 24 * s, OLD, 0, 0, ' opacity=".5"');
  [x0, x1 - 40 * s].forEach(function (ax) { g += '<path d="M' + f(ax) + ' ' + f(fl - 18 * s) + ' L' + f(ax) + ' ' + f(fl - 140 * s) + ' Q' + f(ax + 20 * s) + ' ' + f(fl - 156 * s) + ' ' + f(ax + 40 * s) + ' ' + f(fl - 140 * s) + ' L' + f(ax + 40 * s) + ' ' + f(fl - 18 * s) + ' Z" fill="' + OL + '" stroke="' + INK + '" stroke-width="' + f(2.2 * s) + '"/>' + pLine([[ax + 30 * s, fl - 132 * s], [ax + 30 * s, fl - 30 * s]], OLD, 2.4 * s, ' opacity=".6"'); });
  g += R(x0 + 6 * s, fl - 18 * s, 12 * s, 18 * s, "#6a4a32", 1.6 * s) + R(x1 - 18 * s, fl - 18 * s, 12 * s, 18 * s, "#6a4a32", 1.6 * s);
  return g;
}

/* ── the same person from the side (profile), for walking, bending and lying down ──
   personSide(o): o.x, o.y the hip joint, o.s scale, o.dir 1 = facing right, -1 = facing left, o.rot rotates the whole body
   about the hip (deg; -90 with dir 1 lays him on his back, head to the left).
     o.lean: trunk angle from upright (deg, + forward) · o.breath 0..1
     o.legs: [near, far], each {hip: thigh angle from straight down (+ forward), knee: flexion (+ bends the shin back), ankle: foot tilt}
     o.arms: [near, far], each {sh: upper-arm angle from straight down (+ forward), el: elbow flexion (+ brings the forearm forward/up), hand}
     o.head: {tilt (+ nods forward)} · o.face: {eyes, brows, mouth} as in person()
   Same segment lengths as person(): thigh 98, shank 98, foot 61, upper arm 74, forearm 58, hand 43; side depths chest 52,
   waist 46, seat 56, head 52 tall × 48 deep (H = 400). Drawn in local units facing right, then placed with one transform. */
function walkPose(ph, amp) {   // a walking cycle: ph in radians, both legs and arms; amp 0..1 (0 = standing)
  amp = amp == null ? 1 : amp;
  function leg(p) { var sw = Math.sin(p), k = Math.max(0, Math.sin(p + 2.07));   /* the knee bends most just after toe-off, straight while the foot is on the floor */ return { hip: 19 * sw * amp, knee: (6 + 58 * k * k) * amp, ankle: (sw > 0 ? -8 * sw : 14 * -sw) * amp }; }
  return { legs: [leg(ph), leg(ph + Math.PI)], arms: [{ sh: -20 * Math.sin(ph) * amp, el: (16 + 10 * Math.max(0, -Math.sin(ph))) * amp + 6, hand: "relaxed" }, { sh: 20 * Math.sin(ph) * amp, el: (16 + 10 * Math.max(0, Math.sin(ph))) * amp + 6, hand: "relaxed" }] };
}
function personSide0(o) {
  var c = {}, k, TP = pToonP(o); for (k in PSN) c[k] = PSN[k];
  var OF = pOutfit(o, c);
  var lean = (o.lean || 0) * Math.PI / 180, br = (o.breath || 0) * 1.4, fc = o.face || {}, hd = o.head || {};
  function T(h, x) { h *= TP.trunk; return [x * Math.cos(lean) + h * Math.sin(lean), -h * Math.cos(lean) + x * Math.sin(lean)]; }   // trunk frame: h up, x forward
  function V(a) { a = a * Math.PI / 180; return [Math.sin(a), Math.cos(a)]; }
  var legs = o.legs || [{ hip: 0, knee: 0 }, { hip: 0, knee: 0 }], arms = o.arms || [{ sh: 2, el: 12 }, { sh: -2, el: 12 }], part = { leg: ["", ""], arm: ["", ""] }, J = {};
  // ── legs: one trouser outline hip → thigh → knee → calf → hem, then the sock-foot in profile ──
  legs.forEach(function (L, i) {
    var hp = [0, 2], kn = [hp[0] + V(L.hip)[0] * 98 * TP.leg, hp[1] + V(L.hip)[1] * 98 * TP.leg], b = L.hip - (L.knee || 0), an = [kn[0] + V(b)[0] * 98 * TP.leg, kn[1] + V(b)[1] * 98 * TP.leg];
    var fw = [Math.cos((b - (L.ankle || 0)) * Math.PI / 180), -Math.sin((b - (L.ankle || 0)) * Math.PI / 180)], dn = [-fw[1], fw[0]];
    var hem = [an[0] - V(b)[0] * 6, an[1] - V(b)[1] * 6], top = [hp[0] + 4, hp[1] - 14];
    var pts = [top, L2p(top, kn, .45, 0), kn, L2p(kn, hem, .35, 0), hem], ws = TP.baby ? [48, 42, 32, 31, 22] : [46, 39, 30, 31, 23], SK = OF.shorts, lc = SK ? (i ? c.skinD : c.skin) : (i ? c.pantsD : c.pants);
    var g = pLimbDraw(pLimb(pts, ws, false), lc, 1, pShade(pts, ws, SK ? c.skinD : c.pantsD, 1, i ? .3 : .55), 2.3);
    if (SK) { var m1 = L2p(top, kn, .3, 0), m2 = L2p(top, kn, .62, 0); g += pLimbDraw(pLimb([top, m1, m2], [50, 47, 45], false), i ? c.pantsD : c.pants, 1, "", 2.3) + pLine([L2p(top, kn, .62, -21), L2p(top, kn, .62, 21)], INK, 2) + pLine([L2p(top, kn, .54, -21), L2p(top, kn, .54, 21)], c.pantsD, 1.4) + pLine([L2p(kn, hem, .86, -9), L2p(kn, hem, .88, 9)], c.skinD, 1.6); }
    g += '<path d="' + pPath([L2p(kn, top, .08, -10), L2p(kn, hem, .1, -8)], false) + '" stroke="' + (SK ? c.skinD : c.pantsD) + '" stroke-width="1.3" fill="none"/>';   // crease behind the knee
    // the foot: heel behind the ankle, sole along fw, toes 47 ahead (foot 61 = 0.152H)
    var P = function (u, v) { return [an[0] + fw[0] * u + dn[0] * v, an[1] + fw[1] * u + dn[1] * v]; };
    var foot = [P(-14, -4), P(-15, 8), P(-10, 14), P(30, 14), P(46, 12), P(48, 6), P(40, 0), P(22, -6), P(6, -10), P(-8, -10)];
    var fcol = OF.feet === "socks" ? (i ? "#46464b" : c.socks) : (i ? c.shoesFar || "#1e1b18" : c.shoes);
    var boot = OF.feet === "boots" ? '<path d="' + pPath([P(-15, 6), P(-15, -24), P(12, -24), P(14, 0)], false) + '" fill="' + fcol + '" stroke="' + INK + '" stroke-width="2"/>' : "";
    g = '<path d="' + pPath(foot, true) + '" fill="' + fcol + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' + pLine([P(-12, 12), P(44, 11)], OF.feet === "socks" ? "#6e6e75" : "#5a534c", 1.1) + g + boot;
    if (OF.feet === "bare") {   // a baby's bare foot from the side: a round heel, a high fat instep, no arch, five toes
      var bs = i ? c.skinD : c.skin, bf = [P(-13, -6), P(-15, 4), P(-11, 12), P(0, 14.5), P(18, 14.5), P(29, 13), P(31, 7), P(26, 0), P(14, -7), P(6, -12)], tz = "";
      [[24, .6, 2.9], [27, 2.4, 3.1], [29.6, 4.8, 3.3], [30.6, 9, 5.4]].forEach(function (q) { var tp0 = P(q[0], q[1]), n0 = P(q[0] + q[2] * .45, q[1] - q[2] * .35); tz += '<circle cx="' + f(tp0[0]) + '" cy="' + f(tp0[1]) + '" r="' + q[2] + '" fill="' + bs + '" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + f(n0[0]) + '" cy="' + f(n0[1]) + '" r="' + f(q[2] * .42) + '" fill="' + c.skinL + '" stroke="' + c.skinD + '" stroke-width=".6"/>'; });
      g = g.replace(/^<path[^>]*\/><path[^>]*\/>/, ""); if (!L.noFoot) g = '<path d="' + pPath(bf, true) + '" fill="' + bs + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' + g + tz + pLine([P(-9, -5), P(0, -3), P(9, -6)], c.skinD, 1.5);
    }
    part.leg[i] = g; if (!i) { J.knee = kn; J.ankle = an; J.toe = P(48, 6); J.heel = P(-14, 13); }
    J["foot" + i] = [P(-14, 14), P(48, 13)];
  });
  // ── trunk in profile: chest, back, the sweater's hem and collar ──
  var fr = [[-4, 27], [10, 28], [30, 25], [56, 27 + br], [80, 31 + br], [98, 30], [110, 23], [120, 13]], bk = [[121, -13], [110, -25], [88, -28], [62, -23], [38, -25], [16, -30], [-2, -29]];
  if (OF.fem) { fr = [[-4, 27], [10, 27], [30, 23], [52, 24 + br], [66, 28 + br], [74, 36 + br], [86, 38 + br], [98, 33], [110, 23], [120, 13]]; bk = [[121, -13], [110, -24], [88, -26], [62, -20], [40, -21], [18, -28], [-2, -31]]; }
  if (TP.baby) { fr[0] = [-12, 27]; fr[1] = [10, 31]; fr[2] = [30, 32]; fr[3] = [56, 33 + br]; bk[bk.length - 1] = [-14, -31]; }
  var torso = fr.concat(bk).map(function (q) { return T(q[0], q[1]); });
  var seat = OF.fem ? '<path d="' + pPath([T(18, -27), T(2, -33), T(-16, -38), T(-36, -36), T(-54, -27), T(-66, -14), T(-60, 6), T(-10, 10), T(14, 2)], true) + '" fill="' + c.pants + '"/>' +   // the seat: filled, outlined only along the back curve
      '<path d="' + pPath([T(2, -31), T(-16, -38), T(-36, -36), T(-54, -27), T(-66, -14)], false) + '" stroke="' + INK + '" stroke-width="2.3" fill="none" stroke-linecap="round"/>' + pLine([T(-24, -32), T(-46, -26)], c.pantsD, 1.2) : "";
  // the seat flows into the near thigh: a trouser-coloured patch hides the thigh's top edge, and its back curve swings with the hip
  var hipA = legs[0] ? legs[0].hip || 0 : 0, seatOn = OF.fem && hipA > -50, hipPatch = "";
  if (seatOn) {
    var HS = function (h, x) { var q = T(h, x), k2 = Math.max(0, Math.min(1, (-h - 8) / 52)), k1 = Math.min(1, k2 * 2); q = [q[0] + (x - q[0]) * k1, q[1] + (-h - q[1]) * k1]; var a2 = -hipA * k2 * Math.PI / 180, dy = q[1] - 2; return [q[0] * Math.cos(a2) - dy * Math.sin(a2), 2 + q[0] * Math.sin(a2) + dy * Math.cos(a2)]; };
    // a raised thigh (sitting, pedalling, a step up): the seat rounds under the hip joint, from the small of the back into the thigh's underside
    var kR = Math.max(0, Math.min(1, (hipA - 12) / 36)), uh = V(hipA), P1 = T(-6, -34), Pm, DU = function (t2, w2) { return [uh[0] * t2 - uh[1] * w2, 2 + uh[1] * t2 + uh[0] * w2]; }; kR = kR * kR * (3 - 2 * kR); Pm = DU(10, 36);
    var an2 = function (q) { return (Math.atan2(q[1] - 2, q[0]) + 2 * Math.PI) % (2 * Math.PI); }, aa1 = an2(P1), aa2 = an2(Pm), AR = function (u, r) { var a3 = aa1 + (aa2 - aa1) * u; return [Math.cos(a3) * r, 2 + Math.sin(a3) * r]; }, MX = function (A3, B3) { return A3.map(function (q, n) { return [q[0] + (B3[n][0] - q[0]) * kR, q[1] + (B3[n][1] - q[1]) * kR]; }); };
    var bkC = MX([HS(4, -30.5), HS(-10, -35), HS(-26, -36.5), HS(-42, -33), HS(-56, -26.5), HS(-70, -20.5), HS(-84, -15.8), HS(-92, -13)], [T(4, -30.5), P1, AR(.36, 37.5), AR(.7, 37.2), Pm, DU(38, 27.5), DU(64, 20.5), DU(86, 16)]);
    hipPatch = '<path d="' + pPath(bkC.concat(MX([HS(-92, -6), HS(-60, 8), HS(-30, 12), HS(6, 14)], [DU(86, -4), DU(54, -10), DU(26, -12), T(6, 14)])), true) + '" fill="' + c.pants + '"/><path d="' + pPath(bkC, false) + '" stroke="' + INK + '" stroke-width="2.3" fill="none" stroke-linecap="round"/>' +
      pLine([HS(-6, 14), HS(-20, 22)], c.pantsD, 1.2) + '<path d="' + pPath(MX([HS(-14, -27), HS(-34, -27), HS(-52, -21)], [AR(.4, 29), DU(12, 27), DU(40, 19)]), false) + '" stroke="' + c.pantsD + '" stroke-width="5" fill="none" opacity=".4" stroke-linecap="round"/>';
  }
  var trunk = '<path d="' + pPath(torso, true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="2.4"/>';
  trunk += '<path d="' + pPath([T(112, -16), T(86, -20), T(60, -15), T(30, -18), T(8, -22), T(8, -10), T(40, -8), T(80, -10)], true) + '" fill="' + c.shirtD + '" opacity=".45"/>';
  if (!TP.baby) trunk += '<path d="' + pPath([T(2, 27), T(10, 27.5), T(10, -28), T(1, -28)], false) + '" stroke="' + INK + '" stroke-width="1.8" fill="none"/>';
  if (OF.top === "sweater") for (var r = -24; r <= 24; r += 4) trunk += pLine([T(2.5, r), T(9, r)], c.shirtD, .9);
  if (OF.top === "shirt") { for (var bh = 96; bh > 14; bh -= 20) { var bp = T(bh, [26, 30, 28, 26, 27][Math.round((96 - bh) / 20)] - 3); trunk += '<circle cx="' + f(bp[0]) + '" cy="' + f(bp[1]) + '" r="1.6" fill="' + c.button + '" stroke="' + INK + '" stroke-width=".8"/>'; }
    if (OF.tie) trunk += '<path d="' + pPath([T(116, 12), T(110, 16), T(62, 31), T(58, 27), T(108, 11)], true) + '" fill="' + c.tie + '" stroke="' + INK + '" stroke-width="1.3"/>'; }
  if (OF.epaulettes) trunk += '<path d="M' + [T(121, -10), T(121, 10), T(116, 10), T(116, -10)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="#262a36" stroke="' + INK + '" stroke-width="1.1"/>';
  if (OF.over === "vest") { trunk += '<path d="' + pPath([T(116, -14), T(116, 6), T(98, 31), T(14, 30), T(12, -30), T(96, -28)], true) + '" fill="' + c.vest + '" stroke="' + INK + '" stroke-width="2"/>';
    [36, 66].forEach(function (h) { trunk += '<path d="M' + [T(h + 4, -30), T(h + 4, 31), T(h - 4, 31), T(h - 4, -30)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + c.reflect + '" stroke="' + INK + '" stroke-width="1"/>'; }); }
  if (OF.over === "xray") trunk += '<path d="' + pPath([T(119, -17), T(119, 9), T(100, 34), T(12, 33), T(8, -33), T(98, -32)], true) + '" fill="' + (c.xray || "#5fae9f") + '" stroke="' + INK + '" stroke-width="2"/>' + pLine([T(14, 31), T(10, -31)], c.xrayD || "#3f8a7c", 3) + pLine([T(80, 20), T(50, 24)], c.xrayD || "#3f8a7c", 1.2);
  if (OF.over === "apron") trunk += '<path d="' + pPath([T(104, 30), T(104, 34), T(-64, 40), T(-66, 34)], true) + '" fill="' + c.apron + '" stroke="' + INK + '" stroke-width="2"/>' + pLine([T(104, 30), T(120, 12)], INK, 1.6) + pLine([T(20, 32), T(22, -30)], c.apronD, 3);
  trunk += pLine([T(60, 6), T(52, 14), T(48, 22)], c.shirtD, 1.3) + pLine([T(30, 2), T(24, 12)], c.shirtD, 1.2);
  // ── neck and head in profile, facing +x ──
  var tilt = (hd.tilt || 0) + (o.lean || 0), hc = T((TP.baby ? 152 : 166) + br * .5, TP.baby ? 2 : 6);
  // the neck in profile leans forward from the shoulders to the head: the nape high at the back, the throat under the jaw at
  // the front, an Adam's apple on a man, the long neck muscle from behind the ear down to the collar's front
  var nk = [T(116, -13), T(136, -12.6), T(157, -12), T(152, -4), T(147, 2), T(142, 12.6), T(135, 13.8), T(OF.fem ? 131 : 131.6, OF.fem ? 14 : 15.6), T(128, 14.3), T(116, 15.5)];
  var neck = '<path d="' + pPath(nk, true) + '" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>' + pLine([T(151, -1), T(136, 5.5), T(120, 11)], c.skinD, 1, ' opacity=".5"') + '<path d="' + pPath([T(147, 3), T(143, 11), T(136, 12.6)], false) + '" stroke="' + c.skinD + '" stroke-width="3" fill="none" opacity=".4"/>' +
             '<path d="' + pPath([T(118, -11), T(124, 2), T(118, 15)], false) + '" stroke="' + INK + '" stroke-width="2" fill="' + c.shirt + '"/>' + pLine([T(119.5, -8), T(123, 2), T(119.5, 12)], c.shirtD, 1);
  var eo = fc.eyes == null ? 1 : fc.eyes, mo = fc.mouth || "neutral", h = "", FK = TP.on && TP.style !== "line" ? FACE_INK : INK;
  // the head in profile: the jaw's lower edge runs back to its angle under the ear, the skull's base behind it (the neck fills below)
  var shape = [[-23, -4], [-19, -20], [-6, -28], [8, -26], [17, -18], [20.5, -8], [20.5, -4], [22, 0], [27.5, 7.5], [23, 10], [22.5, 12.5], [23, 15], [22, 17.5], [21, 22], [16, 25.5], [8, 25.4], [0, 22.6], [-4.5, 19.4], [-5.6, 15], [-8, 11.6], [-13, 10.6], [-18, 9.6], [-22, 5]];
  h += '<path d="' + pPath(shape, true) + '" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="2.2"/>';
  h += '<path d="M10 8 C14 16 14 21 8 24 C14 24 19 21 20 14 Z" fill="' + c.skinD + '" opacity=".35"/>';   // jaw shade
  var LHs = OF.hair === "long", FEMs = OF.fem, HJs = OF.hair === "hijab", hjCs = c.hijab || "#8a9bb0", hjDs = c.hijabD || "#66788f";
  if (HJs) { h = '<path d="' + pPath([[-10, 30], [-30, 34], [-40, 52], [-38, 78], [-14, 86], [10, 80], [16, 60], [10, 44]], true) + '" fill="' + hjCs + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>' + pLine([[-30, 46], [-32, 66]], hjDs, 1.2) + pLine([[-14, 52], [-14, 76]], hjDs, 1.2) + h;
    h += '<path d="' + pPath([[16.5, -19], [11, -31], [-2, -37], [-18, -34], [-29, -21], [-32, 0], [-31, 22], [-26, 38], [-12, 46], [4, 45], [15, 38], [22.5, 28], [20, 23.5], [10, 26.5], [1, 23.6], [-5, 16], [-6.8, 3], [-3.6, -11], [6, -18.6]], true) + '" fill="' + hjCs + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="' + pPath([[-20, -26], [-29, -6], [-28, 18], [-20, 34], [-24, 14], [-24, -8]], true) + '" fill="' + hjDs + '" opacity=".5"/>' + pLine([[14.4, -19.6], [5, -18], [-2.8, -10.6], [-5.6, 3], [-3.8, 16], [2, 23.6], [11, 26.4]], hjDs, 2.2, ' opacity=".7"') + pLine([[-12, 30], [0, 36], [12, 33]], hjDs, 1.1); }
  if (LHs) h = '<path d="' + pPath([[-4, -33], [-20, -27], [-28, -10], [-31, 10], [-32, 32], [-30, 52], [-34, 70], [-25, 67], [-21, 80], [-15, 66], [-11, 72], [-9, 54], [-10, 36], [-9, 20], [-5, 8]], true) + '" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>' +
                pLine([[-24, -8], [-26.5, 16], [-25.5, 42], [-27, 62]], c.hairL, 1.3) + pLine([[-17, 12], [-18.5, 36], [-17, 58], [-19, 72]], c.hairL, 1.1) + h;
  if (!LHs && !HJs) h += '<path d="M-1.4 -6.4 C-7.6 -9.6 -10.6 1 -6.6 7.6 C-5 10.6 -2.4 11.6 -1 9.6 C-.2 6 -.4 -2 -1.4 -6.4 Z" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="1.7" stroke-linejoin="round"/>' +   // the ear: its rim (helix) at the back and top, the inner fold, the bowl's shadow, the tragus at the front
    '<path d="M-2.4 -5 C-7 -7.2 -8.8 .6 -6 6.6 C-5 8.4 -3.6 9 -2.6 8.4" stroke="' + c.skinD + '" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M-3 -3 C-5.6 -3.4 -6.4 1.6 -4.6 4.6" stroke="' + c.skinD + '" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
    '<path d="M-1.6 -1.4 C-3.8 -1 -4.2 2.6 -2.4 4.2 C-1.6 3 -1.2 .6 -1.6 -1.4 Z" fill="' + c.skinD + '" opacity=".6"/><path d="M-.9 1.2 q-1.4 .8 -.4 2.6" stroke="' + INK + '" stroke-width=".9" fill="none"/>';
  if (LHs) h += '<path d="' + pPath([[-25, 14], [-25.5, -8], [-18, -26], [-4, -32.5], [10, -30.5], [19.5, -21], [20, -12], [14, -16.5], [6, -17], [-1, -14], [-5, -8], [-6, 4], [-9, 14], [-17, 20]], true) + '" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>' + pLine([[-18, -20], [-6, -26], [6, -26]], c.hairL, 1.2) + pLine([[-21, -6], [-19, 8]], c.hairL, 1.1) + pLine([[-12, -18], [-9, -6], [-10, 8]], c.hairL, 1);
  else if (!HJs) {   // short hair in profile: fuller on top with the front lifted over the forehead, faded short above and behind the ear, a thin sideburn
    h += '<path d="' + pPath([[-1.4, -12.6], [-1.8, -6], [-2.4, 1.2], [-4.8, -.4], [-7.4, -6.6], [-12, -6.6], [-17, -1], [-20.6, 7], [-24.4, 4], [-24.6, -8], [-20, -14]], true) + '" fill="' + c.hair + '" opacity=".62"/>' + pLine([[-20.6, 7], [-23.8, 2], [-24.6, -8]], INK, 1.2);
    h += '<path d="' + pPath([[-24, -8], [-23.4, -19], [-15.4, -29.4], [-3, -34.8], [9.4, -33.6], [17.8, -27.8], [21.4, -20.6], [19.8, -17.6], [15, -18.6], [9, -18.4], [4, -16.6], [.4, -13], [-3, -11.6], [-10, -11.4], [-18, -9.6]], true) + '" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    h += '<path d="' + pPath([[-14, -27.4], [-3, -32.4], [8.4, -31.4], [15.6, -26.4], [8, -28.2], [-3, -29.6], [-12, -25.2]], true) + '" fill="' + c.hairL + '" opacity=".55"/>';
    if (!TP.on) { [[[-17, -24], [-6, -28.6], [6, -28.4], [15, -24.4], [19.6, -19.6]], [[-19.6, -17], [-9, -21.6], [3, -22], [12, -20.6]], [[-21, -10.6], [-14, -13.6], [-5, -15]]].forEach(function (p) { h += pLine(p, c.hairL, .9, ' opacity=".9"'); });
    [[[-12, -25.6], [0, -27.6], [10, -25.6]], [[-16, -18.6], [-6, -20.6]]].forEach(function (p) { h += pLine(p, "#120d0a", .6, ' opacity=".45"'); }); }
  }
  if (TP.on) {   // the cartoon face in profile: a thick brow, one big oval eye with a dark iris, a nostril, a pink cheek
    var bt = { neutral: 0, raised: -2.6, worried: -1.2, angry: 1.6 }[fc.brows || "neutral"] || 0, sm2 = mo === "grin" ? 1 : mo === "smile" ? .55 : 0;
    h += '<path d="M9.6 ' + f(-8.2 + bt) + ' Q14 ' + f(-11 + bt) + ' 19.2 ' + f(-8.6 + bt * .4) + '" stroke="' + c.hair + '" stroke-width="' + (TP.style === "flat" ? 1.9 : 2.6) + '" fill="none" stroke-linecap="round"/>';
    if (TP.style === "flat") { if (eo < .15) h += '<path d="M13 -.6 Q15.2 ' + (sm2 ? '-2.8 ' : '1.2 ') + '17.4 -.6" stroke="' + FK + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
      else { var fry2 = 2.75 * Math.min(eo, 1.15) * (1 - sm2 * .2); h += '<ellipse cx="15.6" cy="-.4" rx="1.9" ry="' + f(fry2) + '" fill="#2a1a12"/><circle cx="15" cy="' + f(-.4 - fry2 * .38) + '" r=".7" fill="#fff"/>' + (FEMs ? pLine([[17, -2.2], [18.6, -3.4]], "#2a1a12", 1.1) : ""); } }
    else if (eo < .15) h += '<path d="M11.4 -1 Q14.8 ' + (sm2 ? '-4 ' : '1.8 ') + '18.2 -1" stroke="' + FK + '" stroke-width="1.9" fill="none" stroke-linecap="round"/>';
    else { var ry2 = 4.2 * Math.min(eo, 1.2), rb = ry2 * (1 - sm2 * .38), ed = 'M11.8 -1 C11.8 ' + f(-1 - ry2 * 1.33) + ' 18.4 ' + f(-1 - ry2 * 1.33) + ' 18.4 -1 C18.4 ' + f(-1 + rb * 1.33) + ' 11.8 ' + f(-1 + rb * 1.33) + ' 11.8 -1 Z', eid = "tse" + (++CLIPN);
      h += '<clipPath id="' + eid + '"><path d="' + ed + '"/></clipPath><path d="' + ed + '" fill="#fff"/><g clip-path="url(#' + eid + ')"><ellipse cx="16.4" cy="-.4" rx="2.3" ry="3.1" fill="#4a2e1e"/><ellipse cx="16.8" cy="-.4" rx="1.2" ry="1.7" fill="#120a06"/>' +
        '<circle cx="16" cy="-1.8" r=".95" fill="#fff"/>' + (eo < .75 ? '<rect x="10" y="' + f(-1 - ry2 * 1.5) + '" width="10" height="' + f(ry2 * 1.5 * (1 - eo / .75) + .3) + '" fill="' + c.skin + '"/>' : "") + '</g>' +
        '<path d="' + ed + '" fill="none" stroke="' + FK + '" stroke-width="1.2"/><path d="M11.5 -.8 C11.6 ' + f(-1 - ry2 * 1.36) + ' 18.6 ' + f(-1 - ry2 * 1.36) + ' 18.7 -.8" stroke="' + FK + '" stroke-width="' + (FEMs ? 2.3 : 1.9) + '" fill="none" stroke-linecap="round"/>' +
        (FEMs ? pLine([[18.4, -2.6], [20.2, -3.8]], FK, 1.2) : ""); }
    h += '<path d="M23.2 8.6 q1.4 -.2 1.9 .8 q-1 .5 -1.9 -.8 Z" fill="#7a3a2c" opacity=".8"/><ellipse cx="12" cy="8.6" rx="3.6" ry="2.2" fill="#f07c6c" opacity="' + (sm2 ? .34 : .22) + '"/>';
  } else {
    var bv = { neutral: 0, raised: -2.6, worried: -1.2, angry: 1.6 }[fc.brows || "neutral"] || 0;
    h += '<path d="M8.8 ' + f(-6.6 + bv) + ' Q13.4 ' + f(-10.2 + bv) + ' 18.9 ' + f(-7.8 + bv * .4) + ' Q13.8 ' + f(-8.4 + bv) + ' 9.2 ' + f(-5.4 + bv) + ' Z" fill="' + c.hair + '" stroke="' + c.hair + '" stroke-width=".6" stroke-linejoin="round"/>';
    if (eo < .12) h += '<path d="M10.5 -2 Q14 0.6 17.5 -1.2" stroke="' + INK + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
    else { var eh = 2.8 * eo; h += '<path d="M10.5 -1.5 Q14.5 ' + f(-1.5 - eh) + ' 18 -2.6 Q17 ' + f(-1.5 + eh * .5) + ' 13 ' + f(-1 + eh * .45) + ' Z" fill="' + PSN.white + '"/><ellipse cx="16.4" cy="' + f(-2 + eh * .05) + '" rx="' + f(Math.min(1.25, eh * .45)) + '" ry="' + f(Math.min(2, eh * .7)) + '" fill="' + PSN.iris + '"/><ellipse cx="16.9" cy="' + f(-2 + eh * .05) + '" rx=".5" ry=".9" fill="#110a06"/><circle cx="16.2" cy="' + f(-2.7) + '" r=".45" fill="#fff"/>' +
      '<path d="M10.5 -1.5 Q14.5 ' + f(-1.5 - eh) + ' 18 -2.6 Q17 ' + f(-1.5 + eh * .5) + ' 13 ' + f(-1 + eh * .45) + ' Z" fill="none" stroke="' + INK + '" stroke-width=".9"/><path d="M10.5 -1.5 Q14.5 ' + f(-1.7 - eh) + ' 18.3 -2.6 l1.3 -.6" stroke="' + INK + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
      '<path d="M11.6 ' + f(-3.6 - eh) + ' Q15 ' + f(-5.2 - eh) + ' 18.2 ' + f(-3.6 - eh * .6) + '" stroke="' + c.skinD + '" stroke-width=".8" fill="none" opacity=".75"/><path d="M12.6 ' + f(-.4 + eh * .5) + ' Q15.6 ' + f(.4 + eh * .4) + ' 17.8 -1.4" stroke="' + c.skinD + '" stroke-width=".8" fill="none" opacity=".7"/>'; }
    h += '<path d="M21 -1 C22.5 3 25.5 6 27.4 7.6 C26 9.4 23.5 9.6 22.5 9" stroke="' + INK + '" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M21.4 5.6 C23.8 4.8 25.4 7.4 23.8 9.2" stroke="#93533f" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M23.2 8.6 q1.4 -.2 1.9 .8 q-1 .5 -1.9 -.8 Z" fill="#7a3a2c" opacity=".8"/>' +   // nose: the wing (ala) and the nostril
      '<path d="M22 -2 C23 2 24.6 4.6 25.6 6" stroke="' + c.skinL + '" stroke-width="1.4" fill="none" opacity=".7" stroke-linecap="round"/>' +
      (mo === "neutral" || mo === "smile" || mo === "frown" ? '<path d="M22.4 11.4 Q24 12.6 23.1 14.2 L18.4 14.6 Q20.2 12.6 22.4 11.4 Z" fill="' + (FEMs ? c.lip : PSN.lipM) + '"/><path d="M23.1 14.5 Q23.8 16.6 21.6 17.5 Q19.6 16.6 18.4 14.8 Z" fill="' + (FEMs ? c.lip : PSN.lipM) + '" opacity=".92"/>' : "") +   // lips
      '<path d="M-3 18.6 Q5 23 14 24.6" stroke="' + c.skinD + '" stroke-width="2" fill="none" opacity=".35" stroke-linecap="round"/><path d="M18.6 19.4 Q20.4 20 21.4 19.4" stroke="' + c.skinD + '" stroke-width=".9" fill="none"/>';   // under the jaw, the chin's crease
  }
  var M = { neutral: '<path d="M18 14.6 L22.6 14.4" stroke="' + FK + '" stroke-width="1.5" stroke-linecap="round"/>', smile: '<path d="M17 13.2 Q19.5 15.6 22.8 14.2" stroke="' + FK + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
    grin: '<path d="M16.8 13 Q19.5 17.4 22.9 14 Z" fill="#fff" stroke="' + FK + '" stroke-width="1.4"/>', open: '<path d="M18.5 13.6 Q22.8 13 22.8 14.6 Q22.4 17.6 19 17 Z" fill="#5a2a22" stroke="' + FK + '" stroke-width="1.4"/>',
    o: '<ellipse cx="21.6" cy="15" rx="1.6" ry="2.3" fill="#5a2a22" stroke="' + FK + '" stroke-width="1.3"/>', frown: '<path d="M17.5 15.6 Q20 13.6 22.6 14.6" stroke="' + FK + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
    scream: '<path d="M16.6 10.4 Q23.8 9.4 24.2 12.6 Q23.6 22.4 17.4 21 Z" fill="#4a1a16" stroke="' + FK + '" stroke-width="1.5"/><path d="M17.4 11.2 L23.4 10.8 L23.4 12.8 L17.6 13.2 Z" fill="#fff"/>',
    yawn: '<path d="M18 12.8 Q23.6 12 23.6 14.8 Q23 20.6 18.6 19.4 Z" fill="#5a2a22" stroke="' + FK + '" stroke-width="1.5"/>' };
  h += M[mo] || M.neutral;
  if (fc.beard) { var FB = fc.beard === "full" ? 1 : 0, bs = [[-3, -6], [.5, 4], [6, 10], [14, 10.5], [20, 10.8], [23.4, 11.6], [21, 13.4], [23.6, 18], [22.4, 25 + FB * 8], [15, 29 + FB * 14], [7, 27 + FB * 9], [0, 22 + FB * 2], [-4.4, 13]], bh = "";   // the beard in profile, from the sideburn to the chin
    for (var bi = 0; bi < 34; bi++) { var ba = Math.abs(Math.sin(bi * 12.99) * 43758.5) % 1, bb = Math.abs(Math.sin(bi * 78.2) * 12543.1) % 1; bh += "M" + f(2 + ba * 18) + " " + f(13 + bb * (11 + FB * 10)) + " q" + f(1.4) + " 2 .6 4.4 "; }
    h += '<path d="' + pPath(bs, true) + '" fill="' + c.hair + '" stroke="' + INK + '" stroke-width="1.2"/><path d="' + bh + '" stroke="' + c.hairL + '" stroke-width=".8" fill="none"/><path d="M18 14.4 L22.4 14.2" stroke="' + FK + '" stroke-width="1.5" stroke-linecap="round"/>'; }
  h += pHat(OF.hat, c, true);
  if (TP.baby) h = pBabySide(fc, c);
  var TS2 = TP.head, ax = -6, ay = 15, tr2 = tilt * Math.PI / 180;   // o.toon: the head grows from where the jaw meets the neck
  var head = G("translate(" + f(hc[0]) + " " + f(hc[1]) + ") rotate(" + f(tilt) + ")" + (TS2 !== 1 ? " translate(" + f(ax * (1 - TS2)) + " " + f(ay * (1 - TS2)) + ") scale(" + f(TS2) + ")" : ""), h);
  J.head = TS2 === 1 ? hc : [hc[0] + Math.cos(tr2) * ax * (1 - TS2) - Math.sin(tr2) * ay * (1 - TS2), hc[1] + Math.sin(tr2) * ax * (1 - TS2) + Math.cos(tr2) * ay * (1 - TS2)];
  // ── arms: sleeve from the shoulder joint (0.818H) through the elbow to the cuff, the hand turned to its side ──
  arms.forEach(function (A, i) {
    var sp = T(117, -2), ua = (A.sh || 0) + (o.lean || 0), el = [sp[0] + V(ua)[0] * 74 * TP.arm, sp[1] + V(ua)[1] * 74 * TP.arm], fa = ua + (A.el || 0), wr = [el[0] + V(fa)[0] * 58 * TP.arm, el[1] + V(fa)[1] * 58 * TP.arm];
    var su = [V(ua)[0], V(ua)[1]], Qs = function (a, b) { return [sp[0] - su[1] * a + su[0] * b, sp[1] + su[0] * a + su[1] * b]; };   // a across the arm, b along it
    var cuff = [el[0] + V(fa)[0] * 50 * TP.arm, el[1] + V(fa)[1] * 50 * TP.arm], ap = [Qs(0, 9), L2p(sp, el, .35, 0), el, L2p(el, cuff, .35, 0), cuff], aw = OF.over === "galabeya" ? [26, 26, 26, 28, 30] : [25, 23, 20, 20, 16.5];
    var scap = [Qs(-13.4, 37), Qs(-13, 8), Qs(-10, -1.5), Qs(-5, -5.6), Qs(0, -6.6), Qs(5, -5.6), Qs(10, -1.5), Qs(13, 8), Qs(13.4, 37)];
    var coat = OF.over === "labcoat" || OF.over === "suit" || OF.over === "jacket", sc = coat ? (i ? c.coatD : c.coat) : (i ? c.shirtD : c.shirt), g;
    if (OF.top === "tshirt" && !coat) {
      var bare = [Qs(0, 9), L2p(sp, el, .35, 0), el, L2p(el, wr, .35, 0), wr], bw = [22, 21, 17, 17, 13];
      g = pLimbDraw(pLimb(bare, bw, false), i ? c.skinD : c.skin, 1, pShade(bare, bw, c.skinD, 1, .4), 2.2) + '<path d="' + pPath(scap, true) + '" fill="' + sc + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' +
        pLine([Qs(-11.6, 34.6), Qs(11.6, 34.6)], i ? c.shirt : c.shirtD, .9) + pLine([Qs(-6, 30), Qs(-1, 20)], i ? c.shirt : c.shirtD, 1.1);
    } else {
      var scap2 = scap.map(function (q, j) { return j === 0 ? Qs(-12, 30) : j === 8 ? Qs(12, 30) : q; });
      g = pLimbDraw(pLimb(ap, aw, false), sc, 1, pShade(ap, aw, coat ? c.coatD : c.shirtD, 1, i ? .3 : .55), 2.3) + '<path d="' + pPath(scap2, true) + '" fill="' + sc + '"/><path d="' + pPath(scap2, false) + '" fill="none" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/>';
      g += pLimbDraw(pLimb([cuff, [el[0] + V(fa)[0] * 59, el[1] + V(fa)[1] * 59]], [17.5, 16.5], false), coat ? (i ? c.shirtD : c.shirt) : sc, 1, "", 2);
    }
    if ((A.el || 0) > 25) g += '<path d="' + pPath([L2p(el, sp, .12, 6), [el[0] + 4, el[1] + 2], L2p(el, wr, .12, -6)], false) + '" stroke="' + (OF.top === "tshirt" && !coat ? c.skinD : c.shirtD) + '" stroke-width="1.3" fill="none"/>';
    var ha = Math.atan2(V(fa + (A.wrist || 0))[1], V(fa + (A.wrist || 0))[0]);
    g = G("", pHand([wr[0] - Math.cos(ha) * 1, wr[1] - Math.sin(ha) * 1], ha, A.hand || "relaxed", -1, TP.baby ? .68 : 1, i ? Object.assign({}, c, { skin: c.skinD }) : c, false)) + g;
    part.arm[i] = g; if (!i) { J.wrist = wr; J.elbow = el; }
  });
  var suitS = OF.over === "suit" ? '<path d="' + pPath([T(121, -14), T(121, 15), T(96, 32), T(40, 30), T(-32, 35), T(-34, -34), T(30, -31), T(96, -30)], true) + '" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="2.2"/><path d="M' + [T(119, 14), T(100, 24), T(96, 32), T(42, 30), T(78, 20)].map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="' + c.coatD + '" stroke="' + INK + '" stroke-width="1.4" stroke-linejoin="round"/>' + pLine([T(-4, 4), T(-6, 24)], c.coatD, 3) + pLine([T(-32, -10), T(-8, -10)], c.coatD, 1.4) : "";
  var gownS = OF.gown ? '<path d="' + pPath([T(16, -27), T(-8, -38), T(-60, -52), T(-130, -72), T(-203, -98), T(-210, -40), T(-207, 10), T(-203, 62), T(-130, 48), T(-60, 40), T(-8, 34), T(16, 28)], true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' + pLine([T(4, -14), T(-90, -32), T(-198, -56)], c.shirtD, 4, ' opacity=".5"') + pLine([T(4, 6), T(-90, 6), T(-200, 4)], c.shirtD, 1.6) + pLine([T(4, 18), T(-90, 28), T(-198, 40)], c.shirtD, 1.6) : "";
  var coatSvg = OF.over === "robe" ? '<path d="' + pPath([T(118, -14), T(118, 14), T(96, 32), T(34, 30), T(-20, 36), T(-74, 42), T(-76, -38), T(-20, -40), T(30, -32), T(96, -30)], true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="2.2"/>' + '<path d="' + pPath([T(39, -33), T(39, 32), T(28, 32), T(28, -34)], true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="2"/>' + pLine([T(120, 6), T(104, 22), T(74, 31)], c.shirtD, 6) + pLine([T(-10, 28), T(-66, 34)], c.shirtD, 1.3) : OF.over === "jacket" ? '<path d="' + pPath([T(121, -14), T(121, 16), T(96, 34), T(30, 32), T(-32, 35), T(-34, -34), T(30, -32), T(96, -30)], true) + '" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="2"/>' + pLine([T(118, 14), T(84, 27), T(48, 33)], c.coatD, 2) : OF.over === "labcoat" ? '<path d="' + pPath([T(121, -14), T(121, 16), T(96, 34), T(30, 32), T(-66, 38), T(-68, -34), T(30, -32), T(96, -30)], true) + '" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="2.2"/>' + pLine([T(112, 18), T(70, 30), T(60, 33)], c.coatD, 2) + pLine([T(-10, 30), T(-60, 34)], c.coatD, 1.3) : "";
  var gzS = "", capeS = "";
  if (OF.over === "galabeya") {
    var ga = [T(122, -13), T(108, -20), T(60, -24), T(10, -34), T(-60, -44), T(-130, -52), T(-190, -58), T(-196, -20), T(-191, 14), T(-194, 54), T(-130, 44), T(-60, 34), T(0, 30), T(50, 28), T(90, 27), T(116, 14)];
    gzS = '<path d="' + pPath(ga, true) + '" fill="' + c.shirt + '" stroke="' + INK + '" stroke-width="2.3" stroke-linejoin="round"/>' + [-3, -2, -1, 0, 1, 2, 3].map(function (q) { return pLine([T(104, q * 5), T(20, q * 7), T(-80, q * 10), T(-190, q * 14)], q % 2 ? c.shirtD : "#fff", .8, ' opacity="' + (q % 2 ? .5 : .2) + '"'); }).join("") + [[-16, -36, 7], [2, -8, 5], [16, 24, 7]].map(function (q) { return pLine([T(20, q[0]), T(-80, (q[0] + q[1]) / 2), T(-190, q[1])], c.shirtD, q[2], ' opacity=".5"'); }).join("") + pLine([T(-184, -54), T(-188, 0), T(-186, 50)], c.shirtD, 1.2);
  }
  if (OF.over === "mozzetta") {
    var mc = [T(124, -13), T(112, -22), T(70, -27), T(20, -30), T(14, 0), T(20, 32), T(70, 30), T(104, 24), T(120, 14)];
    capeS = '<path d="' + pPath(mc, true) + '" fill="' + c.coat + '" stroke="' + INK + '" stroke-width="2.3"/>' + [-14, 0, 14].map(function (q) { return pLine([T(108, q * .6), T(60, q), T(20, q * 1.3)], c.coatD, 6, ' opacity=".5"'); }).join("") + '<path d="' + pPath([T(20, -30), T(14, 0), T(20, 32), T(70, 30), T(104, 24), T(120, 14)], false) + '" stroke="#f4f1ea" stroke-width="4.2" fill="none"/>';
  }
  if (OF.scarf) { var sq = c.scarf || "#efe3c4", sqD = c.scarfD || "#b79c62"; capeS += '<path d="' + pPath([T(112, 6), T(110, 22), T(60, 33), T(57, 22), T(84, 12)], true) + '" fill="' + sq + '" stroke="' + INK + '" stroke-width="1.8"/>' + pLine([T(100, 15), T(66, 27)], sqD, 1.3) + '<path d="' + pPath([T(134, -14), T(120, -20), T(112, -8), T(108, 10), T(118, 20), T(132, 14)], true) + '" fill="' + sq + '" stroke="' + INK + '" stroke-width="1.9"/>' + pLine([T(126, -14), T(117, 0), T(122, 14)], sqD, 1.5); }
  var body = part.arm[1] + part.leg[1] + (seatOn ? part.leg[0] + hipPatch + trunk : seat + trunk + part.leg[0]) + coatSvg + suitS + gownS + gzS + neck + (OF.over === "mozzetta" ? "" : capeS) + head + part.arm[0] + (OF.over === "mozzetta" ? capeS + head : "");
  var s = o.s || 1, dir = o.dir || 1;
  J.toLocal = function (p) { return p; };
  var tr = "translate(" + f(o.x) + " " + f(o.y) + ") rotate(" + f(o.rot || 0) + ") scale(" + f(s * dir) + " " + f(s) + ")";
  // world positions of the joints, for props and the floor contact
  function W(p) { var a = (o.rot || 0) * Math.PI / 180, x = p[0] * s * dir, y = p[1] * s; return [o.x + x * Math.cos(a) - y * Math.sin(a), o.y + x * Math.sin(a) + y * Math.cos(a)]; }
  var JW = {}; for (k in J) if (Array.isArray(J[k]) && typeof J[k][0] === "number") JW[k] = W(J[k]); JW.foot0 = J.foot0.map(W); JW.foot1 = J.foot1.map(W);
  return { svg: '<g transform="' + tr + '">' + pVol(body, 1, o) + '</g>', joints: JW };
}
// how high the hips must be so the lower foot stands on the floor (for walking: no sinking, no floating)
function sideHipY(o, floorY) { var p = personSide(Object.assign({}, o, { y: 0 })), lo = -1e9; ["foot0", "foot1"].forEach(function (k) { p.joints[k].forEach(function (q) { lo = Math.max(lo, q[1]); }); }); return floorY - lo; }

// export: window.PERSON for every skill; plain globals too where the name is free (the story kit has its own person())

// ── close-up hands (added for «مكبس الرموش»): a hand big in the frame, drawn with real proportions, knuckles, creases,
//  tendons, nails and soft volume; the outline stays thin at any scale (non-scaling stroke).
//  handTap(tip, ang, s, o): a pointing hand, back toward the viewer, the index fingertip on `tip`, pointing along `ang`
//    (radians), the other fingers curled, the thumb tucked; o.side 1 right hand (default) | -1 left; o.sleeve colour; o.colors.
//  handHold(r, s, o): a hand holding a phone r = {x0, y0, x1, y1}; returns {back, front}: draw back, then the phone, then front
//    (the thumb over the left edge, the fingertips over the right edge, the heel of the hand and wrist below). ──
var HCID = 0;
function hCR(pts, closed) { var n = pts.length, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
  for (var i = 0; i < (closed ? n : n - 1); i++) { var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i === n - 2) p3 = p2; }
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]); }
  return d + (closed ? " Z" : ""); }
function hDefs(c) { var id = "hv" + (++HCID);
  return { id: id, defs: '<defs><radialGradient id="' + id + '" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".78" stop-color="' + c.skinD + '" stop-opacity="0"/><stop offset="1" stop-color="' + c.skinD + '" stop-opacity=".75"/></radialGradient></defs>' }; }
function hPart(pts, fill, gid, sw) { var d = hCR(pts, true); return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#' + gid + ')"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw || 2.2) + '" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>'; }
function hLine(pts, col, w, op) { return '<path d="' + hCR(pts, false) + '" stroke="' + col + '" stroke-width="' + w + '" vector-effect="non-scaling-stroke" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function hNail(pts, c) { return '<path d="' + hCR(pts, true) + '" fill="#f4d3c4" stroke="' + c.skinD + '" stroke-width="1.3" vector-effect="non-scaling-stroke"/>' + hLine([pts[0], pts[Math.floor(pts.length / 2)]].map(function (p, i) { return [p[0] - (i ? 4 : -2), p[1] + (i ? 0 : 1)]; }), "#fff", 1.6, .7); }
function handTap(tip, ang, s, o) {
  o = o || {}; var c = Object.assign({}, PSN, o.colors || {}), side = o.side || 1, D = hDefs(c), g = D.id, out = "";
  function cuff(x0) { var r = '<path d="M' + x0 + ' -62 L' + (x0 - 140) + ' -70 L' + (x0 - 140) + ' 150 L' + x0 + ' 146 Z" fill="' + (o.sleeve || "#d79b8e") + '" stroke="' + INK + '" stroke-width="2.2" vector-effect="non-scaling-stroke"/>';
    for (var i = 0; i < 9; i++) r += hLine([[x0 - 6 - i * 4, -60 + i], [x0 - 6 - i * 4, 144 - i]], "#000", 1, .12); return r + '<path d="M' + x0 + ' -62 L' + (x0 - 140) + ' -70 L' + (x0 - 140) + ' 150 L' + x0 + ' 146 Z" fill="url(#' + g + ')" opacity=".6"/>'; }
  // forearm and wrist, then the sleeve's ribbed cuff
  out += hPart([[-150, -34], [-230, -46], [-330, -52], [-330, 132], [-230, 124], [-150, 120]], c.skin, g) + cuff(-280);
  // the thumb, tucked along the hand on the far side, its nail seen edge-on
  out += hPart([[-150, -30], [-96, -52], [-40, -60], [6, -58], [22, -48], [8, -36], [-40, -30], [-110, -14]], c.skin, g) + hNail([[-4, -58], [16, -55], [22, -48], [14, -44], [-2, -48]], c) + hLine([[-44, -58], [-40, -36]], c.skinD, 1.4, .8);
  // the back of the hand: from the knuckle row to the wrist, tendons fanning out, the knuckles lit
  out += hPart([[-4, -24], [-60, -32], [-120, -36], [-170, -30], [-176, 40], [-168, 118], [-120, 126], [-60, 132], [-30, 126], [-10, 90], [-2, 40]], c.skin, g);
  [[-4, -2], [-10, 42], [-20, 80], [-34, 110]].forEach(function (k, i) { out += hLine([[k[0] - 14, k[1]], [-90 - i * 8, k[1] * .55 + 6], [-168, 20 + i * 18]], c.skinD, 1.3, .45); });
  // the three curled fingers: proximal segments forward, bent at the middle knuckle, tucked under
  [[-34, 112, 24, 26], [-20, 80, 44, 31], [-10, 44, 56, 33]].forEach(function (q) { var x0 = q[0], y0 = q[1], x1 = q[2], w = q[3] / 2;
    out += hPart([[x0, y0 - w], [x1 - 8, y0 - w + 2], [x1 + 6, y0 - w + 8], [x1 + 10, y0], [x1 + 6, y0 + w - 6], [x1 - 8, y0 + w], [x0, y0 + w]], c.skin, g) + hLine([[x1 - 2, y0 - w + 6], [x1 - 6, y0], [x1 - 2, y0 + w - 6]], c.skinD, 1.4, .8) + '<ellipse cx="' + f(x0 + 6) + '" cy="' + f(y0) + '" rx="9" ry="7" fill="#fff" opacity=".28"/>'; });
  // the index finger, straight, with its knuckle wrinkles and the nail
  out += hPart([[-8, -21], [30, -20], [62, -18], [108, -16], [136, -14], [148, -9], [153, 0], [148, 9], [136, 14], [108, 15], [62, 17], [30, 19], [-8, 21]], c.skin, g);
  out += hLine([[58, -10], [62, 0], [58, 10]], c.skinD, 1.4, .8) + hLine([[66, -8], [70, 0], [66, 8]], c.skinD, 1.2, .6) + hLine([[106, -8], [109, 0], [106, 8]], c.skinD, 1.3, .7);
  out += hNail([[116, -10], [140, -10], [149, -4], [150, 2], [146, 8], [138, 10], [116, 9], [113, 0]], c) + '<ellipse cx="0" cy="0" rx="12" ry="9" fill="#fff" opacity=".3"/>';
  return D.defs + '<g transform="translate(' + f(tip[0]) + ' ' + f(tip[1]) + ') rotate(' + f(ang * 180 / Math.PI) + ') scale(' + f(s) + ' ' + f(s * side) + ') translate(-153 0)">' + out + '</g>';
}
function handHold(r, s, o) {
  o = o || {}; var c = Object.assign({}, PSN, o.colors || {}), D = hDefs(c), g = D.id, x0 = r.x0, x1 = r.x1, y0 = r.y0, y1 = r.y1, W = x1 - x0, H = y1 - y0, k = s || 1, back = "", front = "";
  // behind the phone: the whole hand, so its edges show around the phone (finger roots on the right, the thumb's ball on
  // the left, the heel and wrist below), then the sleeve
  back += hPart([[x1 + 26 * k, y0 + H * .46], [x1 + 34 * k, y0 + H * .62], [x1 + 24 * k, y0 + H * .74], [x1 - W * .1, y1 + 50 * k], [x1 - W * .2, y1 + 160 * k], [x0 + W * .2, y1 + 160 * k], [x0 - 4 * k, y1 + 40 * k], [x0 - 26 * k, y0 + H * .74], [x0 - 18 * k, y0 + H * .55]], c.skin, g);
  back += hLine([[x0 - 14 * k, y0 + H * .62], [x0 - 4 * k, y1 - 10 * k]], c.skinD, 1.3, .6) + hLine([[x1 + 18 * k, y0 + H * .6], [x1 + 8 * k, y1]], c.skinD, 1.3, .6);
  back += '<path d="' + hCR([[x0 + W * .12, y1 + 120 * k], [x1 - W * .1, y1 + 120 * k], [x1 - W * .06, y1 + 220 * k], [x0 + W * .1, y1 + 220 * k]], true) + '" fill="' + (o.sleeve || "#d79b8e") + '" stroke="' + INK + '" stroke-width="2.2" vector-effect="non-scaling-stroke"/>';
  // over the front: four fingertips curling over the right edge (nails toward the screen), the thumb over the left edge
  [[.5, 30, .8], [.6, 32, .8], [.7, 30, .8], [.79, 25, .7]].forEach(function (q) { var y = y0 + H * q[0], w = q[1] * k / 2, L = 46 * k * q[2];
    front += hPart([[x1 + 30 * k, y - w + 4 * k], [x1 - L * .5, y - w], [x1 - L + 4 * k, y - w * .6], [x1 - L, y], [x1 - L + 4 * k, y + w * .6], [x1 - L * .5, y + w], [x1 + 30 * k, y + w + 2 * k]], c.skin, g) +
      hNail([[x1 - L + 6 * k, y - w * .5], [x1 - L * .45, y - w * .55], [x1 - L * .4, y], [x1 - L * .45, y + w * .55], [x1 - L + 6 * k, y + w * .5], [x1 - L + 2 * k, y]], c) + hLine([[x1 + 4 * k, y - w + 2 * k], [x1 + 6 * k, y + w - 2 * k]], c.skinD, 1.3, .7); });
  var ty = y0 + H * .78;
  front += hPart([[x0 - 30 * k, ty + 46 * k], [x0 - 18 * k, ty + 6 * k], [x0 + 20 * k, ty - 14 * k], [x0 + 44 * k, ty - 14 * k], [x0 + 50 * k, ty - 2 * k], [x0 + 40 * k, ty + 12 * k], [x0 + 6 * k, ty + 24 * k], [x0 - 14 * k, ty + 58 * k]], c.skin, g) +
    hNail([[x0 + 26 * k, ty - 12 * k], [x0 + 44 * k, ty - 12 * k], [x0 + 49 * k, ty - 3 * k], [x0 + 42 * k, ty + 6 * k], [x0 + 26 * k, ty + 4 * k]], c) + hLine([[x0 + 4 * k, ty - 4 * k], [x0 + 8 * k, ty + 18 * k]], c.skinD, 1.3, .7);
  return { back: D.defs + back, front: front };
}
// a cartoon style draws the body's lines in its own colour (STYLE_INK), set while the figure is drawn and put back after
function withInk(o, fn) { var tp = pToonP(o), keep = INK; if (tp.on && STYLE_INK[tp.style]) INK = STYLE_INK[tp.style]; try { return fn(o); } finally { INK = keep; } }
// ── style "simple": the plain flat cartoon a client asked for from a sample (a round head under a bowl of hair, happy arc
// eyes, pink cheeks, a rounded sweater, straight legs, round hands, no lines on the body). The same pose API as front() and
// side(): limbs are thick round strokes, so a pose, a walk or a seat works as with the real figure; clothes come from the
// outfit (scrubs, lab coat with a stethoscope, vest and hard hat, pilot, chef, office, a woman's long hair) and o.age
// "child" makes a child. Units: the hip point at 0,0; an adult stands about 330 tall at s = 1, the head a third of it.
var SIMPLE = { skin: "#f6d3b1", skinD: "#dfae8a", line: "#3b2a22", mouth: "#7a2a22", tongue: "#e8747a", blush: "#f2957f" };
function pSimpleCol(o) { var c = {}, k; for (k in PSN) c[k] = PSN[k]; var OF = pOutfit(o, c);
  if (!(o.colors && o.colors.skin)) { c.skin = SIMPLE.skin; c.skinD = SIMPLE.skinD; } return { c: c, OF: OF }; }
function pSK(o) { return o.age === "child" ? { t: .7, l: .7, a: .7, h: .9, w: .82 } : { t: 1, l: 1, a: 1, h: 1, w: 1 }; }
function sTube(a, b, col, w, cap) { return '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' L' + f(b[0]) + ' ' + f(b[1]) + '" stroke="' + col + '" stroke-width="' + f(w) + '" stroke-linecap="' + (cap || "round") + '" fill="none"/>'; }
function sLimb(p, col, w, cap, edge) { var d = 'M' + p.map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join(' L');
  return (edge ? '<path d="' + d + '" stroke="' + edge + '" stroke-width="' + f(w + 3) + '" stroke-linecap="' + (cap || "round") + '" stroke-linejoin="round" fill="none"/>' : "") +
    '<path d="' + d + '" stroke="' + col + '" stroke-width="' + f(w) + '" stroke-linecap="' + (cap || "round") + '" stroke-linejoin="round" fill="none"/>'; }
// a round hand at the wrist w, the forearm pointing along ang (radians); kinds: relaxed, open, fist, point, thumb, wave
function sHand(w, ang, kind, c, r) {
  var L = SIMPLE.line, g = "", ca = Math.cos(ang), sa = Math.sin(ang), P = function (u, v) { return [w[0] + ca * u - sa * v, w[1] + sa * u + ca * v]; };
  if (kind === "point") { var t = P(r * 2.1, 0); g += sTube(P(r * .4, 0), t, c.skinD, r * .78) + sTube(P(r * .4, 0), t, c.skin, r * .52); }
  if (kind === "thumb") { var u = [w[0], w[1] - r * 1.9]; g += sTube([w[0], w[1] - r * .3], u, c.skinD, r * .82) + sTube([w[0], w[1] - r * .3], u, c.skin, r * .56); }
  g += '<circle cx="' + f(w[0] + ca * r * .35) + '" cy="' + f(w[1] + sa * r * .35) + '" r="' + f(r * (kind === "open" || kind === "wave" ? 1.12 : 1)) + '" fill="' + c.skin + '" stroke="' + c.skinD + '" stroke-width="' + f(r * .14) + '"/>';
  if (kind === "open" || kind === "wave") [-.5, 0, .5].forEach(function (k) { var a = P(r * .9, k * r * .9), b = P(r * 1.45, k * r * 1.05); g += sTube(a, b, c.skinD, r * .12); });
  return g;
}
// the face, centred on the head centre (0,0) in head units (head about 114 wide, 108 tall); tr turns it (-1..1)
function sFace(fc, c, tr, fem, nod) {
  var L = SIMPLE.line, g = "", eo = fc.eyes, mo = fc.mouth || "smile", look = fc.look || [0, 0], X = function (x) { return x + tr * 9; }, dy = (nod || 0) * 8;
  var happy = eo == null && (mo === "smile" || mo === "grin");
  [-1, 1].forEach(function (sd) { var x = X(sd * 21), y = 2 + dy;
    if (happy) g += '<path d="M' + f(x - 8) + ' ' + f(y + 3) + ' Q' + f(x) + ' ' + f(y - 8) + ' ' + f(x + 8) + ' ' + f(y + 3) + '" stroke="' + L + '" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
    else { var e = eo == null ? 1 : eo;
      if (e < .15) g += '<path d="M' + f(x - 7) + ' ' + f(y + 1) + ' Q' + f(x) + ' ' + f(y + 4) + ' ' + f(x + 7) + ' ' + f(y + 1) + '" stroke="' + L + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
      else { var ex = x + look[0] * 2.5, ey = y + look[1] * 2.5, ry = 6.2 * Math.min(e, 1.2);
        g += '<ellipse cx="' + f(ex) + '" cy="' + f(ey) + '" rx="5.2" ry="' + f(ry) + '" fill="' + L + '"/><circle cx="' + f(ex - 1.6) + '" cy="' + f(ey - ry * .4) + '" r="1.7" fill="#fff"/>'; } }
    if (fem) g += sTube([x + sd * 7.5, y - 1], [x + sd * 11, y - 5], L, 2.2);
    var br = fc.brows; if (br && br !== "neutral") { var by = y - 15 + (br === "raised" ? -4 : 0), ti = br === "worried" ? -4 : br === "angry" ? 4 : 0;
      g += '<path d="M' + f(x - sd * 8) + ' ' + f(by + ti) + ' Q' + f(x) + ' ' + f(by - 3) + ' ' + f(x + sd * 8) + ' ' + f(by - ti * .3) + '" stroke="' + c.hair + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>'; }
  });
  var mx = X(0) * .9 + tr * 2, my = 25 + dy, M = SIMPLE.mouth;
  var D = function (w, top, dep, teeth) { var d = 'M' + f(mx - w) + ' ' + f(my + top) + ' Q' + f(mx) + ' ' + f(my + top + 2.5) + ' ' + f(mx + w) + ' ' + f(my + top) + ' Q' + f(mx + w * .85) + ' ' + f(my + dep) + ' ' + f(mx) + ' ' + f(my + dep) + ' Q' + f(mx - w * .85) + ' ' + f(my + dep) + ' ' + f(mx - w) + ' ' + f(my + top) + ' Z', id = "sm" + (++CLIPN);
    var t = '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><path d="' + d + '" fill="' + M + '"/><g clip-path="url(#' + id + ')"><ellipse cx="' + f(mx) + '" cy="' + f(my + dep) + '" rx="' + f(w * .6) + '" ry="' + f((dep - top) * .45) + '" fill="' + SIMPLE.tongue + '"/>';
    if (teeth) { t += '<rect x="' + f(mx - w) + '" y="' + f(my + top - 3) + '" width="' + f(2 * w) + '" height="8" fill="#fff"/>';
      for (var u = -w + 4.5; u < w - 2; u += 4.5) t += sTube([mx + u, my + top], [mx + u, my + top + 4.6], "#d8cfc4", .9, "butt");
      if (fc.braces) { t += sTube([mx - w + 1, my + top + 2.4], [mx + w - 1, my + top + 2.4], "#7d8a94", 1, "butt");
        for (var v = -w + 2.5; v < w - 2; v += 4.5) t += '<rect x="' + f(mx + v - 1.3) + '" y="' + f(my + top + 1.1) + '" width="2.6" height="2.6" rx=".5" fill="#e4e9ee" stroke="' + (typeof fc.braces === "string" ? fc.braces : "#7f93a3") + '" stroke-width=".7"/>'; } }
    return t + '</g><path d="' + d + '" fill="none" stroke="' + L + '" stroke-width="2.6" stroke-linejoin="round"/>'; };
  g += ({
    smile: '<path d="M' + f(mx - 12) + ' ' + f(my - 1) + ' Q' + f(mx) + ' ' + f(my + 11) + ' ' + f(mx + 12) + ' ' + f(my - 1) + '" stroke="' + L + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>',
    grin: D(15, -3, 15, true), open: D(8, -2, 9, false), yawn: D(9, -4, 15, false), scream: D(12, -5, 17, true),
    o: '<ellipse cx="' + f(mx) + '" cy="' + f(my + 3) + '" rx="5" ry="6.4" fill="' + M + '" stroke="' + L + '" stroke-width="2.4"/>',
    neutral: sTube([mx - 8, my + 2], [mx + 8, my + 2], L, 3.2),
    frown: '<path d="M' + f(mx - 10) + ' ' + f(my + 6) + ' Q' + f(mx) + ' ' + f(my - 3) + ' ' + f(mx + 10) + ' ' + f(my + 6) + '" stroke="' + L + '" stroke-width="3.4" fill="none" stroke-linecap="round"/>'
  })[mo] || "";
  [-1, 1].forEach(function (sd) { g += '<ellipse cx="' + f(X(sd * 36)) + '" cy="' + f(19 + dy) + '" rx="8.5" ry="6" fill="' + SIMPLE.blush + '" opacity="' + (mo === "grin" || mo === "smile" ? .5 : .32) + '"/>'; });
  return g;
}
// hats in head units (head centre 0,0, top of the head at -54)
function sHat(kind, c) {
  var L = SIMPLE.line;
  if (kind === "hardhat") return '<path d="M-52 -26 C-54 -76 54 -76 52 -26 Z" fill="' + c.hat + '"/><path d="M-62 -26 Q0 -34 62 -26 Q0 -18 -62 -26 Z" fill="' + c.hatD + '"/><path d="M0 -70 V-30" stroke="' + c.hatD + '" stroke-width="6"/>';
  if (kind === "pilot") return '<path d="M-50 -34 L-58 -72 Q0 -88 58 -72 L50 -34 Z" fill="' + c.pants + '"/><path d="M-50 -34 H50 V-24 H-50 Z" fill="#14161c"/><path d="M-44 -24 Q0 -10 44 -24 Z" fill="#14161c"/><path d="M-6 -62 L0 -68 L6 -62 L0 -54 Z" fill="#d9a72e"/>';
  if (kind === "cap") return '<path d="M-46 -32 C-60 -60 -40 -92 -16 -84 C-8 -100 14 -100 20 -84 C44 -92 62 -60 46 -32 Z" fill="' + (c.hat || "#f4f2ec") + '"/><path d="M-48 -32 H48 V-20 H-48 Z" fill="' + (c.hatD || "#d6d2c6") + '"/>';
  if (kind === "surgical") return '<path d="M-54 -14 C-58 -70 58 -70 54 -14 Q0 -26 -54 -14 Z" fill="' + c.shirt + '"/><path d="M-54 -14 Q0 -26 54 -14" stroke="' + c.shirtD + '" stroke-width="3" fill="none"/>';
  return "";
}
function sHead(c, OF, o, s) {   // returns {back, front}: long hair behind the body, and the head itself (centre 0,0)
  var L = SIMPLE.line, fc = o.face || {}, hd = o.head || {}, tr = hd.turn || 0, rx = 57, ry = 54, back = "", g = "";
  var long = OF.hair === "long", fem = OF.fem;
  if (long) back = '<path d="M' + f(-rx - 7) + ' -6 C' + f(-rx - 9) + ' ' + f(-ry - 16) + ' ' + f(rx + 9) + ' ' + f(-ry - 16) + ' ' + f(rx + 7) + ' -6 L' + f(rx + 10) + ' ' + f(ry + 40) + ' Q' + f(rx + 4) + ' ' + f(ry + 48) + ' ' + f(rx - 10) + ' ' + f(ry + 44) + ' L' + f(-rx + 10) + ' ' + f(ry + 44) + ' Q' + f(-rx - 4) + ' ' + f(ry + 48) + ' ' + f(-rx - 10) + ' ' + f(ry + 40) + ' Z" fill="' + c.hair + '"/>';
  if (!long) [-1, 1].forEach(function (sd) { var ex = sd * (rx - 3) - tr * 4;
    g += '<circle cx="' + f(ex) + '" cy="6" r="11" fill="' + c.skin + '" stroke="' + L + '" stroke-width="2.4"/><path d="M' + f(ex + sd * -2) + ' 1 Q' + f(ex + sd * 5) + ' 5 ' + f(ex + sd * -1) + ' 11" stroke="' + c.skinD + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>'; });
  g += '<ellipse cx="0" cy="0" rx="' + rx + '" ry="' + ry + '" fill="' + c.skin + '" stroke="' + L + '" stroke-width="2.8"/>';
  var hx = tr * 6, fr = OF.hat === "hardhat" || OF.hat === "pilot" ? -30 : -24;
  if (long) g += '<path d="M' + f(-rx - 4) + ' 26 C' + f(-rx - 8) + ' -40 ' + f(-rx * .6) + ' ' + f(-ry - 8) + ' 0 ' + f(-ry - 7) + ' C' + f(rx * .6) + ' ' + f(-ry - 8) + ' ' + f(rx + 8) + ' -40 ' + f(rx + 4) + ' 26 L' + f(rx - 6) + ' 24 C' + f(rx - 4) + ' -2 ' + f(rx - 10) + ' -14 ' + f(rx - 18) + ' -20 Q' + f(hx) + ' ' + f(fr - 2) + ' ' + f(-rx + 18) + ' -20 C' + f(-rx + 10) + ' -14 ' + f(-rx + 4) + ' -2 ' + f(-rx + 6) + ' 24 Z" fill="' + c.hair + '"/>';
  else g += '<path d="M' + f(-rx - 3) + ' 2 C' + f(-rx - 5) + ' ' + f(-ry - 24) + ' ' + f(rx + 5) + ' ' + f(-ry - 24) + ' ' + f(rx + 3) + ' 2 L' + f(rx - 1) + ' -6 Q' + f(rx - 6) + ' ' + f(fr + 4) + ' ' + f(rx - 20) + ' ' + f(fr) + ' Q' + f(hx) + ' ' + f(fr - 3) + ' ' + f(-rx + 20) + ' ' + f(fr) + ' Q' + f(-rx + 6) + ' ' + f(fr + 4) + ' ' + f(-rx + 1) + ' -6 Z" fill="' + c.hair + '"/>';
  g += sFace(fc, c, tr, fem, hd.nod) + sHat(OF.hat, c);
  return { back: back, front: g };
}
function pSimpleFront(o) {
  var s = o.s || 1, K = pSK(o), cc = pSimpleCol(o), c = cc.c, OF = cc.OF, L = SIMPLE.line, br = (o.breath || 0) * 2.2, hd = o.head || {};
  var lean = (o.lean || 0) * Math.PI / 180, J = { hip: [], knee: [], ankle: [], sh: [], el: [], wr: [] };
  function W(p) { var x = p[0] * s, y = p[1] * s; return [o.x + x * Math.cos(lean) - y * Math.sin(lean), o.y + x * Math.sin(lean) + y * Math.cos(lean)]; }
  var top = -160 * K.t - br, wT = 60 * K.w, wB = 70 * K.w, rr = 34 * K.w, legs = typeof o.legs === "object" ? o.legs : PLEGS[o.legs || "stand"], LK = 82 / 196 * K.l;
  var coat = OF.over === "labcoat" || OF.over === "suit" || OF.over === "jacket", sc = coat ? c.coat : c.shirt, scD = coat ? c.coatD : c.shirtD, g = "", back = "";
  // legs: thigh and shin in one thick stroke, a rounded shoe
  [-1, 1].forEach(function (sd, i) { var hp = [sd * 19 * K.w, -2], kn = [hp[0] + legs.k[i][0] * LK, legs.k[i][1] * LK], an = [hp[0] + legs.a[i][0] * LK, legs.a[i][1] * LK];
    J.hip.push(W(hp)); J.knee.push(W(kn)); J.ankle.push(W(an));
    g += sLimb([hp, kn, an], c.pants, 27 * K.w, "butt") + '<rect x="' + f(an[0] - (sd > 0 ? 13 : 19) * K.w) + '" y="' + f(an[1] - 2) + '" width="' + f(32 * K.w) + '" height="' + f(OF.feet === "boots" ? 18 : 15) + '" rx="7" fill="' + (OF.feet === "socks" ? c.socks : c.shoes) + '"/>';
  });
  if (coat) g += '<path d="M' + f(-wB - 2) + ' ' + f(top + 40) + ' L' + f(-wB - 6) + ' 44 H' + f(-10) + ' L-8 ' + f(top + 50) + ' Z M' + f(wB + 2) + ' ' + f(top + 40) + ' L' + f(wB + 6) + ' 44 H10 L8 ' + f(top + 50) + ' Z" fill="' + c.coat + '"/>';
  // neck, the long hair's back, the torso (a rounded sweater) with its far side a shade darker
  var hc = [hd.turn ? hd.turn * 3 : 0, top - 66 * K.h], H = sHead(c, OF, o, s);
  back += H.back ? '<g transform="translate(' + f(hc[0]) + ' ' + f(hc[1]) + ') rotate(' + f(hd.tilt || 0) + ') scale(' + f(K.h) + ')">' + H.back + '</g>' : "";
  g = back + g + '<path d="M-11 ' + f(top - 18) + ' H11 V' + f(top + 8) + ' H-11 Z" fill="' + c.skin + '"/><path d="M-11 ' + f(top - 4) + ' Q0 ' + f(top + 2) + ' 11 ' + f(top - 4) + '" stroke="' + c.skinD + '" stroke-width="3" fill="none"/>';
  var tor = 'M' + f(-wT + rr) + ' ' + f(top) + ' H' + f(wT - rr) + ' Q' + f(wT + 2) + ' ' + f(top) + ' ' + f(wT + 4) + ' ' + f(top + rr) + ' L' + f(wB) + ' -6 Q' + f(wB) + ' 4 ' + f(wB - 10) + ' 4 H' + f(-wB + 10) + ' Q' + f(-wB) + ' 4 ' + f(-wB) + ' -6 L' + f(-wT - 4) + ' ' + f(top + rr) + ' Q' + f(-wT - 2) + ' ' + f(top) + ' ' + f(-wT + rr) + ' ' + f(top) + ' Z', tid = "st" + (++CLIPN);
  g += '<clipPath id="' + tid + '"><path d="' + tor + '"/></clipPath><path d="' + tor + '" fill="' + c.shirt + '"/><g clip-path="url(#' + tid + ')">' +
    '<path d="M' + f(wT * .5) + ' ' + f(top - 4) + ' Q' + f(wB * .62) + ' ' + f(top * .45) + ' ' + f(wB * .56) + ' 8 H' + f(wB + 8) + ' V' + f(top - 4) + ' Z" fill="' + c.shirtD + '" opacity=".38"/>';
  if (OF.top === "sweater") g += sTube([-wB, -4], [wB, -4], c.shirtD, 6, "butt");
  if (OF.vneck) g += '<path d="M-17 ' + f(top - 2) + ' L0 ' + f(top + 30) + ' L17 ' + f(top - 2) + ' Z" fill="' + c.skin + '"/><path d="M-19 ' + f(top - 2) + ' L0 ' + f(top + 33) + ' L19 ' + f(top - 2) + '" stroke="' + c.shirtD + '" stroke-width="4" fill="none" stroke-linejoin="round"/>';
  else if (OF.top === "shirt") { g += sTube([0, top + 16], [0, 0], c.shirtD, 2, "butt"); for (var by = top + 34; by < -8; by += 26) g += '<circle cx="4" cy="' + f(by) + '" r="2.4" fill="' + c.shirtD + '"/>';
    if (OF.tie) g += '<path d="M-6 ' + f(top + 6) + ' H6 L4 ' + f(top + 14) + ' H-4 Z M-4 ' + f(top + 14) + ' H4 L8 ' + f(top + 74) + ' L0 ' + f(top + 84) + ' L-8 ' + f(top + 74) + ' Z" fill="' + c.tie + '"/>';
    g += '<path d="M-13 ' + f(top - 2) + ' L-2 ' + f(top + 14) + ' L-20 ' + f(top + 12) + ' Z M13 ' + f(top - 2) + ' L2 ' + f(top + 14) + ' L20 ' + f(top + 12) + ' Z" fill="' + c.shirt + '" stroke="' + c.shirtD + '" stroke-width="2" stroke-linejoin="round"/>'; }
  else g += '<path d="M-17 ' + f(top - 1) + ' Q0 ' + f(top + 14) + ' 17 ' + f(top - 1) + '" stroke="' + c.shirtD + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
  if (OF.pocket) g += '<path d="M' + f(wT * .3) + ' ' + f(top + 44) + ' h22 v20 q-11 5 -22 0 Z" fill="' + c.shirtD + '" opacity=".55"/><path d="M' + f(wT * .3 + 6) + ' ' + f(top + 36) + ' v14" stroke="#2c3e5a" stroke-width="3" stroke-linecap="round"/>';
  if (OF.over === "vest") [-1, 1].forEach(function (sd) { g += '<path d="M' + f(sd * 20) + ' ' + f(top - 2) + ' L' + f(sd * (wT + 6)) + ' ' + f(top + 18) + ' L' + f(sd * (wB + 4)) + ' 6 H' + f(sd * 12) + ' Z" fill="' + c.vest + '"/>' + sTube([sd * 13, top + 70], [sd * (wB + 2), top + 70], c.reflect, 9, "butt") + sTube([sd * 13, top + 110], [sd * (wB + 2), top + 110], c.reflect, 9, "butt"); });
  if (OF.over === "apron") g += '<path d="M-30 ' + f(top + 24) + ' H30 V30 Q0 36 -30 30 Z" fill="' + c.apron + '"/>' + sTube([-28, top + 24], [-18, top - 2], c.apron, 4) + sTube([28, top + 24], [18, top - 2], c.apron, 4);
  if (coat) g += '<path d="M' + f(-wT - 6) + ' ' + f(top - 4) + ' H-12 L-9 8 H' + f(-wB - 6) + ' Z M' + f(wT + 6) + ' ' + f(top - 4) + ' H12 L9 8 H' + f(wB + 6) + ' Z" fill="' + c.coat + '"/>' +
    '<path d="M-14 ' + f(top - 2) + ' L-30 ' + f(top + 52) + ' L-12 ' + f(top + 60) + ' Z M14 ' + f(top - 2) + ' L30 ' + f(top + 52) + ' L12 ' + f(top + 60) + ' Z" fill="' + c.coatD + '"/>' +
    '<path d="M' + f(wT * .25 + 8) + ' ' + f(top + 104) + ' h26 v4 h-26 Z" fill="' + c.coatD + '"/>';
  if (OF.epaulettes) [-1, 1].forEach(function (sd) { g += sTube([sd * (wT - 30), top + 3], [sd * (wT - 6), top + 7], "#262a36", 8, "butt") + sTube([sd * (wT - 24), top + 4], [sd * (wT - 16), top + 6], "#d9a72e", 3, "butt"); });
  if (o.steth || coat) g += '<path d="M-20 ' + f(top - 3) + ' C-28 ' + f(top + 40) + ' -8 ' + f(top + 64) + ' 2 ' + f(top + 66) + ' M20 ' + f(top - 3) + ' C26 ' + f(top + 30) + ' 18 ' + f(top + 48) + ' 2 ' + f(top + 66) + ' L4 ' + f(top + 96) + '" stroke="#3d4650" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="4" cy="' + f(top + 102) + '" r="8" fill="#c9d2da" stroke="#3d4650" stroke-width="3"/>';
  g += '</g>';
  // arms: a sleeve (short over a bare forearm for a T-shirt or scrubs), a round hand; drawn over the sweater's sides
  var arms = o.arms || [{}, {}], armSvg = ["", ""], fr = [false, false];
  [-1, 1].forEach(function (sd, i) { var A = arms[i] || {}, sp = [sd * (wT - 8), top + 22], l1 = 56 * K.a, l2 = 50 * K.a;
    var Wl = function (p) { return p; }, toL = function (p) { var x = (p[0] - o.x) / s, y = (p[1] - o.y) / s; return [x * Math.cos(-lean) - y * Math.sin(-lean), x * Math.sin(-lean) + y * Math.cos(-lean)]; };
    var tg = A.to ? toL(A.to) : A.rel ? [sp[0] + A.rel[0] * .8 * K.a, sp[1] + A.rel[1] * .8 * K.a] : [sp[0] + sd * 12 * K.a, sp[1] + 100 * K.a];
    if (A.straight) { var dx0 = tg[0] - sp[0], dy0 = tg[1] - sp[1], dl0 = Math.hypot(dx0, dy0) || 1; tg = [sp[0] + dx0 / dl0 * (l1 + l2), sp[1] + dy0 / dl0 * (l1 + l2)]; }
    var el = pIK(sp, tg, l1, l2, A.bend == null ? -sd : A.bend), dx = tg[0] - el[0], dy = tg[1] - el[1], dl = Math.hypot(dx, dy) || 1, wr = [el[0] + dx / dl * Math.min(dl, l2), el[1] + dy / dl * Math.min(dl, l2)];
    J.sh.push(W(sp)); J.el.push(W(el)); J.wr.push(W(wr));
    var bare = OF.top === "tshirt" && !coat, a = "", ang = A.rot != null ? A.rot * Math.PI / 180 : Math.atan2(dy, dx);
    if (bare) { var mid = [sp[0] + (el[0] - sp[0]) * .62, sp[1] + (el[1] - sp[1]) * .62]; a += sLimb([sp, el, wr], c.skin, 20 * K.w, "round", c.skinD) + sLimb([[sp[0], sp[1] - 4], mid], sc, 28 * K.w, "round", scD); }
    else a += sLimb([sp, el, wr], sc, 25 * K.w, "round", scD) + sTube([wr[0] - dx / dl * 4, wr[1] - dy / dl * 4], [wr[0] - dx / dl * 7, wr[1] - dy / dl * 7], scD, 26 * K.w, "butt");
    a += sHand(wr, ang, A.hand || "relaxed", c, 12 * K.w);
    armSvg[i] = a; fr[i] = !!A.front;
  });
  g += armSvg[0] + armSvg[1];
  var head = '<g transform="translate(' + f(hc[0]) + ' ' + f(hc[1]) + ') rotate(' + f(hd.tilt || 0) + ' 0 ' + f(66 * K.h - 10) + ') scale(' + f(K.h) + ')">' + H.front + '</g>';
  g += head;
  J.head = W(hc);
  return { svg: '<g data-flat="1" transform="translate(' + f(o.x) + ' ' + f(o.y) + ') rotate(' + f(o.lean || 0) + ') scale(' + f(s) + ')">' + g + '</g>', joints: J };
}
function pSimpleSide(o) {
  var s = o.s || 1, dir = o.dir || 1, K = pSK(o), cc = pSimpleCol(o), c = cc.c, OF = cc.OF, L = SIMPLE.line, br = (o.breath || 0) * 2, hd = o.head || {}, fc = o.face || {};
  var V = function (a) { a = a * Math.PI / 180; return [Math.sin(a), Math.cos(a)]; }, J = {}, part = { leg: ["", ""], arm: ["", ""] };
  var legs = o.legs || [{ hip: 0, knee: 0 }, { hip: 0, knee: 0 }], arms = o.arms || [{ sh: 2, el: 12 }, { sh: -2, el: 12 }], coat = OF.over === "labcoat" || OF.over === "suit" || OF.over === "jacket", sc = coat ? c.coat : c.shirt, scD = coat ? c.coatD : c.shirtD;
  legs.forEach(function (Lg, i) { var hp = [0, -2], kn = [hp[0] + V(Lg.hip)[0] * 42 * K.l, hp[1] + V(Lg.hip)[1] * 42 * K.l], b = Lg.hip - (Lg.knee || 0), an = [kn[0] + V(b)[0] * 40 * K.l, kn[1] + V(b)[1] * 40 * K.l];
    var fa = (b - (Lg.ankle || 0)) * Math.PI / 180, fw = [Math.cos(fa), -Math.sin(fa)], dn = [-fw[1], fw[0]], P = function (u, v) { return [an[0] + fw[0] * u + dn[0] * v, an[1] + fw[1] * u + dn[1] * v]; };
    var shoe = '<path d="M' + [P(-12, -2), P(22, -2), P(26, 6), P(24, 14), P(-12, 14)].map(function (q) { return f(q[0]) + ' ' + f(q[1]); }).join(' L') + ' Z" fill="' + (i ? "#1e1b18" : c.shoes) + '" stroke="' + (i ? "#1e1b18" : c.shoes) + '" stroke-width="4" stroke-linejoin="round"/>';
    part.leg[i] = sLimb([hp, kn, an], i ? c.pantsD : c.pants, 27 * K.w, "butt") + shoe;
    if (!i) { J.knee = kn; J.ankle = an; J.toe = P(26, 6); J.heel = P(-12, 13); }
    J["foot" + i] = [P(-12, 16), P(26, 16)];
  });
  var lean = o.lean || 0, top = -160 * K.t - br, ww = 40 * K.w;
  var tor = 'M' + f(-ww + 16) + ' ' + f(top) + ' H' + f(ww - 22) + ' Q' + f(ww + 2) + ' ' + f(top) + ' ' + f(ww + 2) + ' ' + f(top + 30) + ' L' + f(ww + 4) + ' -6 Q' + f(ww + 4) + ' 4 ' + f(ww - 6) + ' 4 H' + f(-ww + 4) + ' Q' + f(-ww - 4) + ' 4 ' + f(-ww - 4) + ' -6 L' + f(-ww - 2) + ' ' + f(top + 22) + ' Q' + f(-ww - 2) + ' ' + f(top) + ' ' + f(-ww + 16) + ' ' + f(top) + ' Z';
  var trunk = '<path d="' + tor + '" fill="' + c.shirt + '"/><path d="M' + f(-ww - 4) + ' -6 L' + f(-ww - 2) + ' ' + f(top + 22) + ' Q' + f(-ww - 2) + ' ' + f(top) + ' ' + f(-ww + 16) + ' ' + f(top) + ' L' + f(-ww * .2) + ' ' + f(top) + ' Q' + f(-ww * .5) + ' ' + f(top * .5) + ' ' + f(-ww * .4) + ' 4 H' + f(-ww + 4) + ' Z" fill="' + c.shirtD + '" opacity=".38"/>';
  if (OF.vneck) trunk += '<path d="M' + f(ww - 26) + ' ' + f(top - 1) + ' L' + f(ww - 12) + ' ' + f(top + 26) + ' L' + f(ww) + ' ' + f(top + 2) + ' Z" fill="' + c.skin + '"/>';
  if (OF.over === "vest") trunk += '<path d="M' + f(-ww - 3) + ' ' + f(top + 8) + ' H' + f(ww + 3) + ' V2 H' + f(-ww - 3) + ' Z" fill="' + c.vest + '"/>' + sTube([-ww - 3, top + 70], [ww + 3, top + 70], c.reflect, 9, "butt") + sTube([-ww - 3, top + 110], [ww + 3, top + 110], c.reflect, 9, "butt");
  if (OF.over === "apron") trunk += '<path d="M' + f(ww - 8) + ' ' + f(top + 24) + ' L' + f(ww + 6) + ' ' + f(top + 26) + ' L' + f(ww + 8) + ' 30 L' + f(ww - 10) + ' 30 Z" fill="' + c.apron + '"/>';
  if (coat) trunk += '<path d="M' + f(-ww - 6) + ' ' + f(top + 2) + ' H' + f(ww + 6) + ' L' + f(ww + 10) + ' 44 H' + f(-ww - 8) + ' Z" fill="' + c.coat + '"/><path d="M' + f(ww - 20) + ' ' + f(top + 2) + ' L' + f(ww + 2) + ' ' + f(top + 56) + ' L' + f(ww + 8) + ' ' + f(top + 40) + ' Z" fill="' + c.coatD + '"/>';
  if (o.steth || coat) trunk += '<path d="M' + f(ww - 22) + ' ' + f(top - 2) + ' C' + f(ww - 10) + ' ' + f(top + 40) + ' ' + f(ww + 2) + ' ' + f(top + 60) + ' ' + f(ww + 4) + ' ' + f(top + 92) + '" stroke="#3d4650" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="' + f(ww + 4) + '" cy="' + f(top + 98) + '" r="7" fill="#c9d2da" stroke="#3d4650" stroke-width="3"/>';
  arms.forEach(function (A, i) { var sp = [2, top + 24], ua = A.sh || 0, el = [sp[0] + V(ua)[0] * 54 * K.a, sp[1] + V(ua)[1] * 54 * K.a], fa = ua + (A.el || 0), wr = [el[0] + V(fa)[0] * 48 * K.a, el[1] + V(fa)[1] * 48 * K.a];
    var bare = OF.top === "tshirt" && !coat, a = "", cs = i ? (bare ? c.skinD : scD) : (bare ? c.skin : sc);
    if (bare) { var mid = [sp[0] + (el[0] - sp[0]) * .62, sp[1] + (el[1] - sp[1]) * .62]; a += sLimb([sp, el, wr], i ? c.skinD : c.skin, 20 * K.w, "round", c.skinD) + sLimb([[sp[0], sp[1] - 4], mid], i ? scD : sc, 28 * K.w, "round", scD); }
    else a += sLimb([sp, el, wr], i ? scD : sc, 25 * K.w, "round", scD);
    a += sHand(wr, Math.atan2(wr[1] - el[1], wr[0] - el[0]), A.hand || "relaxed", i ? Object.assign({}, c, { skin: c.skinD }) : c, 12 * K.w);
    part.arm[i] = a; if (!i) { J.wrist = wr; J.elbow = el; }
  });
  // the head in profile: a round head facing +x, the hair over the top and the back, one ear, one eye, a little nose
  var hy = top - 66 * K.h, hx = 6, rx = 55, ry = 54, h = "", long = OF.hair === "long", mo = fc.mouth || "smile", eo = fc.eyes, happy = eo == null && (mo === "smile" || mo === "grin");
  var backH = long ? '<path d="M-48 -30 C-66 0 -66 60 -60 ' + f(ry + 44) + ' L8 ' + f(ry + 44) + ' L4 0 Z" fill="' + c.hair + '"/>' : "";
  h += '<path d="M44 30 Q' + f(rx + 10) + ' 14 ' + f(rx + 2) + ' 6 Z" fill="' + c.skin + '"/>';
  h += '<ellipse cx="0" cy="0" rx="' + rx + '" ry="' + ry + '" fill="' + c.skin + '" stroke="' + L + '" stroke-width="2.8"/>';
  h += '<path d="M' + f(rx - 2) + ' 2 q11 5 2 14" fill="' + c.skin + '" stroke="' + L + '" stroke-width="2.6" stroke-linecap="round"/>';   // the nose
  h += long ? '<path d="M-' + (rx + 6) + ' 30 C-' + (rx + 10) + ' -40 -10 -' + (ry + 10) + ' 20 -' + (ry + 6) + ' C' + (rx - 6) + ' -' + (ry + 2) + ' ' + (rx + 4) + ' -36 ' + (rx - 2) + ' -22 Q20 -30 -6 -18 C-14 -6 -16 14 -10 30 Z" fill="' + c.hair + '"/>'
            : '<path d="M' + (rx - 2) + ' -22 C' + (rx + 8) + ' -' + (ry + 14) + ' -6 -' + (ry + 24) + ' -' + (rx + 5) + ' -14 C-' + (rx + 8) + ' 10 -' + (rx - 2) + ' 28 -' + (rx - 12) + ' 34 L-20 30 C-26 12 -22 -6 -8 -14 Q20 -25 ' + (rx - 4) + ' -22 Z" fill="' + c.hair + '"/>';
  if (!long) h += '<ellipse cx="-12" cy="10" rx="9" ry="11" fill="' + c.skin + '" stroke="' + L + '" stroke-width="2.4"/><path d="M-14 4 Q-7 9 -13 15" stroke="' + c.skinD + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  var ex = 30, ey = 2 + (hd.nod || 0) * 6;
  if (happy) h += '<path d="M' + f(ex - 7) + ' ' + f(ey + 3) + ' Q' + f(ex) + ' ' + f(ey - 7) + ' ' + f(ex + 7) + ' ' + f(ey + 3) + '" stroke="' + L + '" stroke-width="3.6" fill="none" stroke-linecap="round"/>';
  else if ((eo == null ? 1 : eo) < .15) h += '<path d="M' + f(ex - 6) + ' ' + f(ey + 1) + ' Q' + f(ex) + ' ' + f(ey + 4) + ' ' + f(ex + 6) + ' ' + f(ey + 1) + '" stroke="' + L + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>';
  else h += '<ellipse cx="' + f(ex + 1) + '" cy="' + f(ey) + '" rx="4.6" ry="' + f(6 * Math.min(eo == null ? 1 : eo, 1.2)) + '" fill="' + L + '"/><circle cx="' + f(ex) + '" cy="' + f(ey - 2.4) + '" r="1.6" fill="#fff"/>';
  if (OF.fem) h += sTube([ex + 6, ey - 2], [ex + 10, ey - 6], L, 2.2);
  var my = 26 + (hd.nod || 0) * 6;
  h += ({ smile: '<path d="M32 ' + f(my) + ' Q41 ' + f(my + 7) + ' 49 ' + f(my - 2) + '" stroke="' + L + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>',
          grin: '<path d="M30 ' + f(my - 2) + ' Q41 ' + f(my) + ' 51 ' + f(my - 4) + ' Q48 ' + f(my + 12) + ' 36 ' + f(my + 10) + ' Z" fill="#fff" stroke="' + L + '" stroke-width="2.6" stroke-linejoin="round"/>',
          open: '<ellipse cx="44" cy="' + f(my + 2) + '" rx="5" ry="6" fill="' + SIMPLE.mouth + '" stroke="' + L + '" stroke-width="2.4"/>', o: '<ellipse cx="45" cy="' + f(my + 2) + '" rx="4" ry="5.5" fill="' + SIMPLE.mouth + '" stroke="' + L + '" stroke-width="2.4"/>',
          neutral: sTube([36, my + 1], [48, my], L, 3.2), frown: '<path d="M34 ' + f(my + 5) + ' Q41 ' + f(my - 2) + ' 48 ' + f(my + 4) + '" stroke="' + L + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>' })[mo] || "";
  h += '<ellipse cx="28" cy="20" rx="8" ry="5.5" fill="' + SIMPLE.blush + '" opacity=".45"/>' + sHat(OF.hat, c);
  var headG = '<g transform="translate(' + f(hx) + ' ' + f(hy) + ') rotate(' + f(hd.tilt || 0) + ' 0 50) scale(' + f(K.h) + ')">' + h + '</g>', backG = backH ? '<g transform="translate(' + f(hx) + ' ' + f(hy) + ') rotate(' + f(hd.tilt || 0) + ' 0 50) scale(' + f(K.h) + ')">' + backH + '</g>' : "";
  var neck = '<path d="M-6 ' + f(top - 16) + ' H14 V' + f(top + 8) + ' H-6 Z" fill="' + c.skin + '"/>';
  var upper = '<g transform="rotate(' + f(lean) + ')">' + part.arm[1] + backG + neck + trunk + headG + '</g>', upperFront = '<g transform="rotate(' + f(lean) + ')">' + part.arm[0] + '</g>';
  var body = part.leg[1] + part.leg[0] + upper + upperFront;
  var la = lean * Math.PI / 180, RL = function (p) { return [p[0] * Math.cos(la) - p[1] * Math.sin(la), p[0] * Math.sin(la) + p[1] * Math.cos(la)]; };
  var ta = (hd.tilt || 0) * Math.PI / 180, mx = 44 * K.h, mY = (my + 2) * K.h - 50;   // the mouth, turned with the head about its pivot (0, 50)
  J.mouth = RL([hx + mx * Math.cos(ta) - mY * Math.sin(ta), hy + 50 + mx * Math.sin(ta) + mY * Math.cos(ta)]);
  J.head = RL([hx, hy]); J.wrist = RL(J.wrist); J.elbow = RL(J.elbow); J.toLocal = function (p) { return p; };
  var tr = "translate(" + f(o.x) + " " + f(o.y) + ") rotate(" + f(o.rot || 0) + ") scale(" + f(s * dir) + " " + f(s) + ")";
  function Wd(p) { var a = (o.rot || 0) * Math.PI / 180, x = p[0] * s * dir, y = p[1] * s; return [o.x + x * Math.cos(a) - y * Math.sin(a), o.y + x * Math.sin(a) + y * Math.cos(a)]; }
  var JW = {}, k; for (k in J) if (Array.isArray(J[k]) && typeof J[k][0] === "number") JW[k] = Wd(J[k]); JW.foot0 = J.foot0.map(Wd); JW.foot1 = J.foot1.map(Wd);
  return { svg: '<g data-flat="1" transform="' + tr + '">' + body + '</g>', joints: JW };
}
function person(o) { var tp = pToonP(o); return tp.on && tp.style === "simple" ? pSimpleFront(o) : withInk(o, person0); }
function personSide(o) { var tp = pToonP(o); return tp.on && tp.style === "simple" ? pSimpleSide(o) : withInk(o, personSide0); }
// the hip point that stands a front-view figure (o.legs "stand" or a pose) with its soles on floorY, toon or not
function frontHipY(o, floorY) { var p = person(Object.assign({}, o, { y: 0 })), lo = -1e9; p.joints.ankle.forEach(function (q) { lo = Math.max(lo, q[1]); }); return floorY - lo - 16 * (o.s || 1); }

// ── PERSON.baby(o): an infant lying on its back, seen from above (added for «البطانية على الوش»). Proportions of a newborn
// to 3 months (head a quarter of the length, 12 cm tall at 5 units per cm): head centre (0,-70), shoulders at y -28, hips at
// y 60. The classic sleeping pose: arms up by the head, hands loosely curled, legs bent out like a frog. A footed sleepsuit
// (c.suit/c.suitD). o.x, o.y: the belly; o.s scale; o.rot degrees (0 = head up). o.face {eyes: 0 closed .. 1 open, mouth:
// "o" | "cry"}; o.flush 0..1 red hot cheeks; o.sweat; o.hat: a little knitted hat; o.breath 0..1 the chest rises.
// o.arms: "up" (default) | "down"; o.legs: "frog" (default) | "straight". Returns {svg, joints: {head, chest, hips, feet}}.
function pBaby(o) {
  o = o || {}; var s = o.s || 1, c = Object.assign({}, PSN, { suit: "#cfe0ee", suitD: "#9fbdd3", hair: "#5a4232", hatC: "#e6b8a8", hatD: "#c98f7e" }, o.colors || {});
  var fc = o.face || {}, eo = fc.eyes == null ? 0 : fc.eyes, br = o.breath == null ? .5 : o.breath, g = "", i;
  var chestW = 33 + br * 2.2, armUp = (o.arms || "up") === "up", frog = (o.legs || "frog") === "frog";
  // legs (behind the trunk): thigh, knee, shin, a padded foot of the suit
  [-1, 1].forEach(function (sd) {
    var hp = [sd * 17, 50], kn = frog ? [sd * 50, 80] : [sd * 22, 98], ft = frog ? [sd * 37, 113] : [sd * 21, 140];
    var lb = pLimb([hp, L2p(hp, kn, .5, 0), kn, L2p(kn, ft, .5, 0), ft], [42, 41, 36, 30, 28], true);
    g += pLimbDraw(lb, c.suit, 1, '<path d="' + pPath([L2p(hp, kn, .3, sd * 9), kn, L2p(kn, ft, .6, sd * 6)], false) + '" stroke="' + c.suitD + '" stroke-width="7" fill="none" opacity=".7" stroke-linecap="round"/>', 2.2);
    var fa = Math.atan2(ft[1] - kn[1], ft[0] - kn[0]);   // the suit's foot: a rounded bootee with a seam and a sole
    g += '<ellipse cx="' + f(ft[0] + Math.cos(fa) * 6) + '" cy="' + f(ft[1] + Math.sin(fa) * 6) + '" rx="17" ry="13" transform="rotate(' + f(fa * 57.3 + 90) + ' ' + f(ft[0] + Math.cos(fa) * 6) + ' ' + f(ft[1] + Math.sin(fa) * 6) + ')" fill="' + c.suit + '" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<ellipse cx="' + f(ft[0] + Math.cos(fa) * 9) + '" cy="' + f(ft[1] + Math.sin(fa) * 9) + '" rx="10" ry="7" transform="rotate(' + f(fa * 57.3 + 90) + ' ' + f(ft[0] + Math.cos(fa) * 9) + ' ' + f(ft[1] + Math.sin(fa) * 9) + ')" fill="' + c.suitD + '" opacity=".6"/>';
  });
  // the trunk: a soft barrel, the nappy's bulge at the hips, the poppers down the front, a neck band
  var T = [[-24, -40], [-chestW, -30], [-chestW - 3, -6], [-33, 22], [-31, 46], [-24, 62], [0, 68], [24, 62], [31, 46], [33, 22], [chestW + 3, -6], [chestW, -30], [24, -40], [0, -36]];
  g += '<path d="' + pPath(T, true) + '" fill="' + c.suit + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  g += '<path d="' + pPath([[-27, 40], [-18, 52], [0, 56], [18, 52], [27, 40]], false) + '" stroke="' + c.suitD + '" stroke-width="2" fill="none"/>' +
    '<path d="' + pPath([[22, -30], [30, 0], [28, 36], [18, 58]], false) + '" stroke="' + c.suitD + '" stroke-width="9" fill="none" opacity=".55" stroke-linecap="round"/>';
  for (i = 0; i < 5; i++) g += '<circle cx="0" cy="' + f(-24 + i * 16) + '" r="2.4" fill="#f4f2ec" stroke="' + INK + '" stroke-width="1"/>';
  g += pLine([[0, -30], [0, 50]], c.suitD, 1.2, ' stroke-dasharray="3 3" opacity=".8"');
  // a little pattern on the suit: small stars
  [[-18, -16], [16, 8], [-14, 30], [20, -22]].forEach(function (q) { g += '<path d="M' + f(q[0]) + ' ' + f(q[1] - 3.4) + ' L' + f(q[0] + 1) + ' ' + f(q[1] - 1) + ' L' + f(q[0] + 3.4) + ' ' + f(q[1] - .6) + ' L' + f(q[0] + 1.4) + ' ' + f(q[1] + 1) + ' L' + f(q[0] + 2) + ' ' + f(q[1] + 3.4) + ' L' + f(q[0]) + ' ' + f(q[1] + 2) + ' L' + f(q[0] - 2) + ' ' + f(q[1] + 3.4) + ' L' + f(q[0] - 1.4) + ' ' + f(q[1] + 1) + ' L' + f(q[0] - 3.4) + ' ' + f(q[1] - .6) + ' L' + f(q[0] - 1) + ' ' + f(q[1] - 1) + ' Z" fill="#f4f2ec" opacity=".85"/>'; });
  // arms: sleeves to the wrist, chubby hands loosely curled
  [-1, 1].forEach(function (sd) {
    var sh = [sd * 28, -28], el = armUp ? [sd * 60, -42] : [sd * 52, 2], wr = armUp ? [sd * 56, -80] : [sd * 44, 34];
    var lb = pLimb([sh, L2p(sh, el, .5, 0), el, L2p(el, wr, .5, 0), wr], [26, 24, 22, 20, 18], false);
    g += pLimbDraw(lb, c.suit, 1, '<path d="' + pPath([L2p(sh, el, .4, sd * 6), el, L2p(el, wr, .6, sd * 5)], false) + '" stroke="' + c.suitD + '" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>', 2.2);
    g += '<path d="' + pPath([L2p(el, wr, .9, -10), L2p(el, wr, .92, 10)], false) + '" stroke="' + c.suitD + '" stroke-width="2.4"/>';
    var ha = Math.atan2(wr[1] - el[1], wr[0] - el[0]);
    g += pHand([wr[0] - Math.cos(ha) * 4, wr[1] - Math.sin(ha) * 4], ha, "fist", -sd, .7, c, false);
  });
  // the head: a big round skull, chubby cheeks, small chin, ears low, soft wisps of hair; the face looks up at us
  var hy = -70, H = [[0, -101], [18, -97], [27, -84], [29, -68], [27, -54], [21, -44], [11, -38], [0, -36.5], [-11, -38], [-21, -44], [-27, -54], [-29, -68], [-27, -84], [-18, -97]];
  [-1, 1].forEach(function (sd) { g += '<path d="M' + f(sd * 26) + ' -74 Q' + f(sd * 36) + ' -76 ' + f(sd * 35) + ' -64 Q' + f(sd * 34) + ' -54 ' + f(sd * 26) + ' -56" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="1.8"/><path d="M' + f(sd * 28) + ' -70 Q' + f(sd * 33) + ' -68 ' + f(sd * 30) + ' -60" stroke="' + c.skinD + '" stroke-width="1.2" fill="none"/>'; });
  g += '<path d="' + pPath(H, true) + '" fill="' + c.skin + '" stroke="' + INK + '" stroke-width="2.3"/>';
  g += '<path d="' + pPath([[16, -94], [25, -80], [26, -62], [19, -47]], false) + '" stroke="' + c.skinD + '" stroke-width="6" fill="none" opacity=".45" stroke-linecap="round"/>';
  if (!o.hat) for (i = 0; i < 9; i++) { var hx0 = -14 + i * 3.6; g += '<path d="M' + f(hx0) + ' -99 Q' + f(hx0 + 3) + ' -92 ' + f(hx0 + 1 + (i % 2 ? 3 : -2)) + ' -87" stroke="' + c.hair + '" stroke-width="1.4" fill="none" opacity=".8" stroke-linecap="round"/>'; }
  // cheeks, flushed when hot
  [-1, 1].forEach(function (sd) { g += '<ellipse cx="' + f(sd * 15) + '" cy="-55" rx="' + f(7 + (o.flush || 0) * 3) + '" ry="' + f(4.6 + (o.flush || 0) * 2) + '" fill="#e8766a" opacity="' + f(.28 + (o.flush || 0) * .45) + '"/>'; });
  // brows (faint), eyes, nose, mouth
  [-1, 1].forEach(function (sd) {
    g += '<path d="M' + f(sd * 5) + ' -79 Q' + f(sd * 11) + ' -82 ' + f(sd * 17) + ' -79" stroke="' + c.hair + '" stroke-width="1.4" fill="none" opacity=".45" stroke-linecap="round"/>';
    if (eo < .2) g += '<path d="M' + f(sd * 5) + ' -69 Q' + f(sd * 11) + ' -64.6 ' + f(sd * 17) + ' -69" stroke="' + INK + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
      [6.5, 9.5, 12.5, 15.5].map(function (u) { return '<path d="M' + f(sd * u) + ' ' + f(-66.6 + Math.abs(u - 11) * .2) + ' l' + f(sd * .6) + ' 2.4" stroke="' + INK + '" stroke-width=".9"/>'; }).join("");
    else g += '<ellipse cx="' + f(sd * 11) + '" cy="-68" rx="5.2" ry="' + f(4.4 * eo) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="1.6"/><circle cx="' + f(sd * 11) + '" cy="-68" r="' + f(3.1 * Math.min(1, eo + .2)) + '" fill="#2a1a10"/><circle cx="' + f(sd * 11 - 1) + '" cy="-69.3" r=".9" fill="#fff"/>';
  });
  g += '<path d="M-3.4 -58 Q0 -55.4 3.4 -58" stroke="' + c.skinD + '" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-60" rx="3.2" ry="2.4" fill="' + c.skinL + '"/>';
  var mo = fc.mouth;
  g += mo === "cry" ? '<path d="M-6 -48 Q0 -52 6 -48 Q4 -42 0 -42 Q-4 -42 -6 -48 Z" fill="#7a2f2a" stroke="' + INK + '" stroke-width="1.4"/>'
     : mo === "o" ? '<ellipse cx="0" cy="-47.5" rx="3" ry="3.4" fill="#8c3a32" stroke="' + INK + '" stroke-width="1.2"/>'
     : '<path d="M-4.6 -48.4 Q0 -45.6 4.6 -48.4" stroke="#a85a52" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-3 -46.4 Q0 -44.8 3 -46.4" stroke="' + c.lip + '" stroke-width="1.4" fill="none" opacity=".6"/>';
  if (o.sweat) [[-22, -84], [24, -76], [-25, -62]].forEach(function (q, k) { g += '<path d="M' + f(q[0]) + ' ' + f(q[1] - 5) + ' Q' + f(q[0] + 3) + ' ' + f(q[1]) + ' ' + f(q[0]) + ' ' + f(q[1] + 2) + ' Q' + f(q[0] - 3) + ' ' + f(q[1]) + ' ' + f(q[0]) + ' ' + f(q[1] - 5) + ' Z" fill="#bfe0f2" stroke="' + INK + '" stroke-width="1"/>'; });
  if (o.hat) { g += '<path d="M-30 -74 C-32 -98 -16 -110 0 -110 C16 -110 32 -98 30 -74 Q0 -80 -30 -74 Z" fill="' + c.hatC + '" stroke="' + INK + '" stroke-width="2.2"/>' +
      '<path d="M-31 -72 Q0 -79 31 -72 L30 -82 Q0 -88 -30 -82 Z" fill="' + c.hatD + '" stroke="' + INK + '" stroke-width="2"/>';
    for (i = -26; i <= 26; i += 5) g += '<path d="M' + i + ' ' + f(-74 - 5 + Math.abs(i) * .1) + ' l0 -7" stroke="' + c.hatC + '" stroke-width="1.2" opacity=".8"/>';
    g += '<circle cx="0" cy="-112" r="8" fill="' + c.hatC + '" stroke="' + INK + '" stroke-width="2"/>'; }
  var tr = "translate(" + f(o.x || 0) + " " + f(o.y || 0) + ") rotate(" + f(o.rot || 0) + ") scale(" + f(s) + ")";
  var a = (o.rot || 0) * Math.PI / 180, W = function (p) { return [(o.x || 0) + (p[0] * Math.cos(a) - p[1] * Math.sin(a)) * s, (o.y || 0) + (p[0] * Math.sin(a) + p[1] * Math.cos(a)) * s]; };
  return { svg: '<g transform="' + tr + '">' + pVol(g, 1, o) + '</g>', joints: { head: W([0, hy]), mouth: W([0, -48]), chest: W([0, -10]), hips: W([0, 56]), feet: [W([-37, 113]), W([37, 113])] } };
}
var API = { baby: pBaby, mask: function (kind) { return pMask(kind, function (x) { return x; }); }, frontHipY: frontHipY, handTap: handTap, handHold: handHold, outfits: OUTFITS, front: person, side: personSide, walkPose: walkPose, sideHipY: sideHipY, mix: personMix, sofaFront: sofaFront, hand: pHand, head: pHead, colors: PSN,
  setInk: function (c) { INK = c; } };
window.PERSON = API;
[["person", person], ["personSide", personSide], ["walkPose", walkPose], ["sideHipY", sideHipY], ["personMix", personMix], ["sofaFront", sofaFront], ["pHand", pHand], ["pHead", pHead], ["PSN", PSN]].forEach(function (q) { if (!(q[0] in window)) window[q[0]] = q[1]; });
})();
