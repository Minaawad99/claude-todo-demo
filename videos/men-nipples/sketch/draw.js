/* «ليه الراجل عنده حلمات؟» — the episode's own drawings, in the «اسكتش» hand locked after «الولادة» and «مكبس الرموش»:
   solid fills with volume (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade
   side, real shapes from reference pictures (refs/SOURCES.md):
   - the 6-week embryo traced from a photo-real render (img/emb7p.jpg, trace/emb6.json): eye with its pigment ring, nasal
     pit, jaw, ear hillocks, hand plate with finger rays, foot plate, cord stump, heart showing through, somites down the back;
   - the 4-week embryo (Carnegie stage 13: C-shape, pharyngeal arches, optic and otic placodes, heart bulge, limb buds, tail)
     and the 8-week fetus (eyelid, ear, nose, lips, fingers, toes) after the same render set and the embryology atlases;
   - the milk line (mammary ridge) from the armpit bud to the groin bud, and the nipple spots it leaves at week 6;
   - a man's chest from a real photo (img/third.jpg): pecs, clavicles, sternum, areola with its Montgomery bumps, the nipple,
     hundreds of chest hairs, rib arch, abs, and a third nipple on the milk line next to a mole for comparison;
   - the white mouse traced from a photo (img/mouse1.jpg, trace/mouse.json): fur, see-through ears, red eyes, whiskers,
     pink paws, ringed tail, and on the female the nipples down the belly;
   - testosterone's real skeletal formula, the fetal testis in section (cords, Leydig cells), a dress shirt with its spare
     button on the inside label, an architect's blueprint, a baby bottle.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var MN = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var EMB = "#efbba3", EMBD = "#d48f76", EMBL = "#fbe1d3", EMBR = "#c9665a",
    SKIN = "#e7b394", SKIND = "#c98d6e", SKINL = "#f5d2bb", AREO = "#b97462", AREOD = "#8f4c3d", AREOL = "#d59a86", HAIR = "#35261c",
    FUR = "#f6f3ee", FURD = "#cfc8c0", FURS = "#a9a19a", PINK = "#eaa3a0", PINKD = "#c97a78", PINKL = "#f7cfcb",
    SHIRT = "#d6e4ef", SHIRTD = "#a9bfd0", SHIRTL = "#eef4f8", BPR = "#2d5d8c", BPRD = "#214872";
var DEFS = '<defs><pattern id="mnh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="mnweave" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><path d="M0 0 V5" stroke="#8fa8bb" stroke-width=".7" opacity=".35"/><path d="M0 2.5 H5" stroke="#ffffff" stroke-width=".6" opacity=".35"/></pattern>' +
  '<pattern id="mngrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0 V24 H0" stroke="#ffffff" stroke-width=".7" fill="none" opacity=".18"/></pattern>' +
  '<radialGradient id="mnv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="mns" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".24"/></radialGradient>' +
  '<radialGradient id="mnin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<radialGradient id="mnemb" cx=".55" cy=".45" r=".65"><stop offset="0" stop-color="#fde8dc"/><stop offset=".55" stop-color="#f3c3ab"/><stop offset="1" stop-color="#d9957b"/></radialGradient>' +
  '<radialGradient id="mnskin" cx=".5" cy=".38" r=".7"><stop offset="0" stop-color="#f6d6c1"/><stop offset=".55" stop-color="#e7b394"/><stop offset="1" stop-color="#c78a6b"/></radialGradient>' +
  '<radialGradient id="mnareo" cx=".42" cy=".38" r=".62"><stop offset="0" stop-color="#c7836f"/><stop offset=".7" stop-color="#b06a58"/><stop offset="1" stop-color="#c98d78" stop-opacity=".2"/></radialGradient>' +
  '<radialGradient id="mnfur" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f3efe9"/><stop offset="1" stop-color="#c9c1b8"/></radialGradient>' +
  '<radialGradient id="mnear" cx=".45" cy=".45" r=".6"><stop offset="0" stop-color="#f6c4c0"/><stop offset="1" stop-color="#e08f8b"/></radialGradient>' +
  '<radialGradient id="mnglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6c04a" stop-opacity=".9"/><stop offset="1" stop-color="#f6c04a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="mnheart" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#e98478"/><stop offset="1" stop-color="#b8473d"/></radialGradient>' +
  '<linearGradient id="mnpen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d25a"/><stop offset=".45" stop-color="#e9b52c"/><stop offset="1" stop-color="#b9861a"/></linearGradient>' +
  '<linearGradient id="mnmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".4" stop-color="#c9cfd4"/><stop offset=".7" stop-color="#8f989f"/><stop offset="1" stop-color="#dfe3e6"/></linearGradient>' +
  '<linearGradient id="mnbottle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#dfe9ef" stop-opacity=".9"/><stop offset=".3" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".7" stop-color="#e8f0f4" stop-opacity=".85"/><stop offset="1" stop-color="#b9c9d3" stop-opacity=".95"/></linearGradient>' +
  '<filter id="mnsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".42"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="mnsoft"><feGaussianBlur stdDeviation="4"/></filter><filter id="mnsoft2"><feGaussianBlur stdDeviation="1.4"/></filter>' +
  '<filter id="mnblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function CR(pts, closed, tens) {
  var n = pts.length, t = tens == null ? 1 : tens, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
  for (var i = 0; i < (closed ? n : n - 1); i++) {
    var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i === n - 2) p3 = p2; }
    var c1 = [p1[0] + (p2[0] - p0[0]) / 6 * t, p1[1] + (p2[1] - p0[1]) / 6 * t], c2 = [p2[0] - (p3[0] - p1[0]) / 6 * t, p2[1] - (p3[1] - p1[1]) / 6 * t];
    d += " C" + f(c1[0]) + " " + f(c1[1]) + " " + f(c2[0]) + " " + f(c2[1]) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner) { var id = "mnc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#mnh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'mnv') + ')" stroke="none"/>' + (id === 'mnin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#mnsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function circ(cx, cy, r, n) { var p = []; for (var i = 0; i < (n || 16); i++) { var a = i / (n || 16) * Math.PI * 2; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; }
function ellP(cx, cy, rx, ry, rot, n) { var p = [], c = Math.cos(rot || 0), s = Math.sin(rot || 0); for (var i = 0; i < (n || 18); i++) { var a = i / (n || 18) * Math.PI * 2, x = Math.cos(a) * rx, y = Math.sin(a) * ry; p.push([cx + x * c - y * s, cy + x * s + y * c]); } return p; }
function mv(pts, dx, dy, k) { return pts.map(function (p) { return [(p[0] + dx) * (k || 1), (p[1] + dy) * (k || 1)]; }); }
function centroid(pts) { var x = 0, y = 0; pts.forEach(function (p) { x += p[0]; y += p[1]; }); return [x / pts.length, y / pts.length]; }
function offIn(pts, i0, i1, d) {   // a line inside an outline, d units in from the points i0..i1, toward the shape's centre
  var c = centroid(pts), out = [];
  for (var i = i0; i <= i1; i++) { var p = pts[i], dx = c[0] - p[0], dy = c[1] - p[1], l = Math.hypot(dx, dy) || 1; out.push([p[0] + dx / l * d, p[1] + dy / l * d]); }
  return out;
}

// ─────────────────────────────── embryos ───────────────────────────────
// local units = pixels of the 626×467 reference render, centred on (310, 235); faces to the right
var E6 = [[336,60],[325,65],[312,70],[300,76],[289,83],[277,90],[264,95],[252,100],[240,106],[228,115],[218,125],[211,137],[206,149],[203,162],[200,176],[198,190],[196,204],[195,218],[195,233],[196,247],[198,261],[200,274],[204,288],[208,300],[213,313],[219,326],[226,337],[234,349],[243,360],[252,370],[263,379],[275,386],[287,392],[300,397],[314,399],[329,399],[342,397],[356,394],[368,388],[380,380],[390,370],[397,358],[402,346],[404,332],[402,318],[392,314],[379,320],[368,316],[366,306],[362,298],[358,290],[366,285],[378,280],[386,282],[388,274],[375,272],[362,278],[348,280],[338,272],[336,258],[336,250],[333,238],[337,231],[327,224],[317,214],[309,203],[320,202],[331,208],[343,212],[353,222],[366,226],[380,224],[392,218],[398,205],[403,193],[412,182],[420,170],[424,158],[427,144],[426,130],[423,116],[418,104],[409,93],[398,84],[386,77],[374,71],[361,65],[351,60]];
// week 4 (Carnegie stage 13, ~5 mm): a tight C, the head bent over a big heart bulge, a curled tail, small limb buds
var E4 = [[332,82],[292,90],[258,108],[232,138],[215,176],[207,220],[209,266],[220,308],[240,344],[268,372],[302,388],[336,388],[362,376],[380,356],[380,336],[366,326],[352,336],[340,350],[322,354],[306,348],[318,334],[332,318],[346,300],[362,280],[374,258],[376,236],[368,216],[356,204],[374,196],[392,178],[402,152],[398,122],[382,98],[358,84]];
// week 8 (Carnegie stage 23, ~30 mm): a curled fetus, big head, face to the right, knees up
var E8 = [[312,52],[360,56],[400,78],[424,112],[433,152],[427,186],[414,203],[420,220],[409,236],[396,242],[384,256],[374,272],[376,296],[386,314],[408,326],[428,346],[430,372],[414,390],[388,398],[360,396],[338,406],[304,413],[268,406],[238,386],[218,355],[210,320],[212,286],[220,256],[234,230],[230,204],[232,168],[244,124],[268,84]];
function L(P) { return P.map(function (p) { return [p[0] - 310, p[1] - 235]; }); }
function somites(P, i0, i1, d, n, col) {   // paired blocks down the back, read from the photo's ridged back
  var inner = offIn(P, i0, i1, d), out = "";
  for (var k = 0; k < n; k++) { var u = k / (n - 1), j = u * (inner.length - 1), a = Math.floor(j), b = Math.min(inner.length - 1, a + 1), q = j - a;
    var p = [lerp(inner[a][0], inner[b][0], q), lerp(inner[a][1], inner[b][1], q)], pa = inner[Math.max(0, a - 1)], pb = inner[Math.min(inner.length - 1, b + 1)], ang = Math.atan2(pb[1] - pa[1], pb[0] - pa[0]);
    var w = 9 - 4 * Math.abs(u - .4);
    out += '<path d="' + CR(ellP(p[0], p[1], w * .62, w, ang, 10), true) + '" fill="' + EMBD + '" opacity=".45" stroke="' + col + '" stroke-width=".9"/>'; }
  return out;
}
function limb(cl, ws) {   // a real tapering limb: one smooth outline round a centre line, wide at the root, narrow at the end
  var Lf = [], Rt = [];
  for (var i = 0; i < cl.length; i++) { var a = cl[Math.max(0, i - 1)], b = cl[Math.min(cl.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    Lf.push([cl[i][0] - dy / l * ws[i] / 2, cl[i][1] + dx / l * ws[i] / 2]); Rt.push([cl[i][0] + dy / l * ws[i] / 2, cl[i][1] - dx / l * ws[i] / 2]); }
  return Lf.concat(Rt.reverse());
}
function handPlate(cx, cy, r, ang, rays) {   // the paddle with finger rays (week 6) or fingers (week 8)
  var out = "", P = [];
  for (var i = 0; i <= 10; i++) { var a = ang - 1.1 + i / 10 * 2.2; P.push([cx + Math.cos(a) * r * (1 + .08 * Math.sin(i * 2.4)), cy + Math.sin(a) * r * (1 + .08 * Math.sin(i * 2.4))]); }
  P.push([cx - Math.cos(ang) * r * .4 + Math.sin(ang) * r * .5, cy - Math.sin(ang) * r * .4 - Math.cos(ang) * r * .5]); P.push([cx - Math.cos(ang) * r * .4 - Math.sin(ang) * r * .5, cy - Math.sin(ang) * r * .4 + Math.cos(ang) * r * .5]);
  out += solid(P, EMB, 1.6, "mns");
  for (var k = 0; k < (rays || 4); k++) { var a2 = ang - .7 + k / ((rays || 4) - 1) * 1.4; out += line([[cx + Math.cos(a2) * r * .15, cy + Math.sin(a2) * r * .15], [cx + Math.cos(a2) * r * .85, cy + Math.sin(a2) * r * .85]], EMBD, 2.2, ' opacity=".7"'); }
  return out;
}
function embryo(x, y, s, o) {
  o = o || {}; var t = now(), wk = o.week || 6, out = "", br = 1 + .012 * Math.sin(t * 2.2), P, i;
  var beat = .5 + .5 * Math.sin(t * 9);   // the heart beats (about 150 a minute at this age)
  if (wk === 4) {
    P = L(E4);
    out += '<ellipse cx="6" cy="170" rx="150" ry="16" fill="#2a2016" opacity=".12" filter="url(#mnsoft)"/>';
    out += solid(P, EMB, 2.2, "mnemb");
    out += hatchBand(offIn(P, 2, 12, 12), 14, .7);
    out += somites(P, 3, 13, 20, 26, EMBD);
    // heart bulge with the heart showing through, beating
    out += '<path d="' + CR(ellP(42, 18, 38 + 2 * beat, 44 + 2 * beat, .2, 16), true) + '" fill="url(#mnheart)" opacity=".55"/>' + line([[20, -10], [44, 2], [58, 30]], EMBR, 2, ' opacity=".6"');
    // pharyngeal arches under the head
    [0, 1, 2].forEach(function (k) { out += line([[40 - k * 6, -40 + k * 14], [58 - k * 4, -38 + k * 15], [70 - k * 6, -30 + k * 14]], EMBD, 3, ' opacity=".8"') + line([[40 - k * 6, -42 + k * 14], [58 - k * 4, -40 + k * 15]], "#fff", 1, ' opacity=".5"'); });
    // optic and otic placodes
    out += ell(64, -95, 15, 13, EMBD, 1.3, ' opacity=".8"') + ell(62, -97, 8, 7, "#f6d3c2") + ell(4, -78, 7, 6, EMBD, 1.1);
    // brain vesicle folds on the head
    out += line([[20, -145], [60, -140], [86, -118]], EMBD, 1.6, ' opacity=".7"') + line([[-40, -120], [-10, -140]], EMBD, 1.4, ' opacity=".6"');
    // limb buds (they stand out from the flank toward us)
    out += solid(ellP(-30, 8, 26, 17, .5, 14), EMB, 1.8, "mns") + solid(ellP(-14, 92, 22, 15, .9, 14), EMB, 1.8, "mns");
    // cord stalk
    out += solid([[44, 70], [70, 62], [78, 84], [56, 96]], EMBD, 1.6, "mns");
  } else if (wk === 6) {
    P = L(E6);
    out += '<ellipse cx="0" cy="175" rx="170" ry="18" fill="#2a2016" opacity=".12" filter="url(#mnsoft)"/>';
    out += solid(P, EMB, 2.2, "mnemb");
    out += hatchBand(offIn(P, 6, 26, 12), 14, .7);
    out += somites(P, 7, 32, 22, 30, EMBD);
    // brain: the midbrain bulge and the folds seen through the thin skin
    out += line([[-20, -150], [30, -165], [80, -150], [108, -112]], EMBD, 1.8, ' opacity=".55"') + line([[0, -118], [40, -128], [70, -110]], EMBD, 1.4, ' opacity=".45"') + line([[-70, -110], [-40, -132], [-6, -140]], EMBD, 1.3, ' opacity=".45"');
    // heart and liver bulge showing through, the heart beating
    out += '<path d="' + CR(ellP(-6, 40, 40 + 2 * beat, 34 + 2 * beat, .3, 16), true) + '" fill="url(#mnheart)" opacity=".42"/>' + '<path d="' + CR(ellP(18, 92, 46, 30, .1, 16), true) + '" fill="#a9584b" opacity=".18"/>';
    // jaw and mouth line, nasal pit, the eye with its dark pigment ring and lens
    out += line([[0, -26], [30, -24], [56, -14], [80, -14]], EMBD, 2.2) + ell(103, -50, 6, 4, EMBD, 1);
    out += ell(66, -70, 17, 13, "#f7d9c9", 1.6) + '<path d="' + CR(ellP(66, -70, 17, 13, 0, 18), true) + '" fill="none" stroke="#5a2f26" stroke-width="4" opacity=".75"/>' + ell(68, -71, 6, 5, "#fff3ea", 1);
    // ear hillocks
    [[-12, -40], [-4, -34], [-14, -30], [-6, -24]].forEach(function (q) { out += ell(q[0], q[1], 4.2, 3.6, EMBD, .9, ' opacity=".9"'); });
    // the cord stump with its vessels
    out += solid([[44, 52], [70, 42], [80, 48], [78, 62], [56, 70], [46, 64]], "#e7b29a", 1.6, "mns") + line([[50, 56], [74, 50]], "#a2574a", 1.6) + line([[52, 63], [74, 58]], "#5a6fa0", 1.4);
    // arm with the hand plate (finger rays), leg with the foot plate (toe rays)
    var arm = limb([[-56, -6], [-34, 4], [-12, 14], [6, 22], [18, 28]], [34, 29, 24, 20, 18]), leg = limb([[-24, 104], [12, 102], [46, 100], [74, 99], [90, 100]], [46, 40, 32, 26, 24]);
    out += solid(arm, EMB, 1.8, "mns") + hatchBand(arm.slice(5, 9), 6, .5) + handPlate(30, 32, 20, .55, 5);
    out += solid(leg, EMB, 1.8, "mns") + hatchBand(leg.slice(5, 9), 7, .5) + line([[0, 92], [30, 90]], "#fff", 2, ' opacity=".5"') + handPlate(104, 102, 22, .02, 5);
    // the tail tip still there at six weeks
    out += line([[60, 150], [80, 138], [86, 122]], EMBD, 1.6, ' opacity=".7"');
  } else {
    P = L(E8);
    out += '<ellipse cx="10" cy="182" rx="175" ry="18" fill="#2a2016" opacity=".12" filter="url(#mnsoft)"/>';
    out += solid(P, EMB, 2.2, "mnemb");
    out += hatchBand(offIn(P, 22, 32, 12), 14, .6);
    // spine showing faintly through the back
    out += somites(P, 23, 31, 22, 18, EMBD);
    // face: closed eyelid, brow, nose, lips; the ear
    out += line([[66, -92], [84, -84], [100, -86]], INK, 2) + line([[66, -96], [84, -102], [102, -96]], EMBD, 2.2, ' opacity=".8"') + ell(84, -90, 18, 10, "#f6cdb8") + line([[67, -91], [84, -83], [101, -88]], INK, 2);
    out += line([[115, -60], [118, -48], [110, -42]], INK, 1.6) + ell(112, -48, 3, 2, EMBD) + line([[104, -24], [112, -20], [106, -14]], INK, 1.6);
    out += '<path d="' + CR([[-8, -78], [6, -92], [20, -84], [22, -64], [10, -50], [-4, -54]], false) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>' + line([[2, -78], [12, -80], [12, -66]], EMBD, 1.6);
    // heart showing through the chest
    out += '<path d="' + CR(ellP(30, 34, 22 + beat, 18 + beat, .3, 14), true) + '" fill="url(#mnheart)" opacity=".32"/>';
    // arm: shoulder, elbow, hand by the face with five fingers
    var ua = limb([[-14, 10], [-6, 40], [4, 70], [10, 82]], [34, 30, 26, 24]), fa = limb([[8, 80], [36, 76], [64, 70], [80, 66]], [24, 21, 18, 16]);
    out += solid(ua, EMB, 1.8, "mns") + solid(fa, EMB, 1.8, "mns") + line([[0, 74], [10, 86]], EMBD, 1.4);
    [0, 1, 2, 3].forEach(function (k) { out += solid(ellP(92 + k * 1, 58 + k * 6, 11, 3.6, .2 + k * .1, 10), EMB, 1.2, "mns"); }); out += solid(ellP(84, 54, 8, 3.6, -.7, 10), EMB, 1.2, "mns");
    // leg: thigh to the knee, shin back down, the foot with toes
    out += solid([[-30, 110], [40, 98], [100, 104], [118, 124], [110, 146], [80, 150], [70, 166], [40, 160], [50, 140], [10, 140], [-30, 146]], EMB, 1.8, "mns");
    out += solid([[62, 158], [92, 150], [122, 152], [130, 162], [110, 170], [76, 172]], EMB, 1.6, "mns");
    [0, 1, 2, 3, 4].forEach(function (k) { out += ell(128 - k * 1, 154 + k * 3.6, 4.5 - k * .4, 3, EMB, 1); });
    // the cord leaving the belly, coiled
    out += line([[54, 92], [80, 80], [110, 86], [140, 74], [170, 84]], "#d99a83", 11) + line([[54, 92], [80, 80], [110, 86], [140, 74], [170, 84]], INK, 1.2, ' opacity=".6"');
    for (i = 0; i < 6; i++) out += line([[62 + i * 18, 84 + (i % 2) * 4], [70 + i * 18, 92 - (i % 2) * 6]], "#a2574a", 1.6);
  }
  // the milk line: a raised ridge from the armpit to the groin, one each side (the far one seen through, dashed)
  var ML = { 4: [[-36, 20], [-50, 44], [-48, 70], [-28, 86]], 6: [[-56, 0], [-66, 30], [-60, 64], [-30, 92]], 8: [[30, 10], [52, 34], [56, 92]] }[wk];
  if (o.line) {
    var k = clamp(o.line), len = ML.length - 1, pts = [];
    for (i = 0; i <= 20 * k; i++) { var u = i / 20 * len, a = Math.floor(Math.min(u, len - .001)), q = u - a; pts.push([lerp(ML[a][0], ML[a + 1][0], q), lerp(ML[a][1], ML[a + 1][1], q)]); }
    if (pts.length > 1) out += line(pts.map(function (p) { return [p[0] + 9, p[1] - 4]; }), ORANGE, 2.2, ' stroke-dasharray="6 5" opacity=".55"') +
      line(pts, "#fff", 9, ' opacity=".55"') + line(pts, ORANGE, 5.5) + line(pts.map(function (p) { return [p[0] - 1.5, p[1] - 1.5]; }), "#f6c9a8", 1.6);
  }
  // the nipple spots it leaves (week 6), and the nipple on the chest at week 8
  if (o.spots) {
    var sp = { 4: [-46, 40], 6: [-62, 24], 8: [52, 34] }[wk], g = clamp(o.spots) * (1 + .1 * Math.sin(t * 4));
    out += '<circle cx="' + f(sp[0]) + '" cy="' + f(sp[1]) + '" r="' + f(22 * g) + '" fill="url(#mnglow)"/>' + ell(sp[0], sp[1], 8 * clamp(o.spots), 7 * clamp(o.spots), AREO, 1.4) + ell(sp[0] - 2, sp[1] - 2, 2.4 * clamp(o.spots), 2 * clamp(o.spots), "#fff", 0, ' opacity=".6"');
    if (wk !== 8) out += ell(sp[0] + 9, sp[1] - 3, 6 * clamp(o.spots), 5 * clamp(o.spots), AREO, 1, ' opacity=".45" stroke-dasharray="3 2"');
  }
  // the testis glowing low in the belly, testosterone drifting out
  if (o.testis) {
    var tc = wk === 8 ? [0, 100] : [-20, 110], gk = clamp(o.testis);
    out += '<circle cx="' + f(tc[0]) + '" cy="' + f(tc[1]) + '" r="' + f(36 * gk * (1 + .12 * Math.sin(t * 3))) + '" fill="url(#mnglow)"/>' + solid(ellP(tc[0], tc[1], 11, 15, .3, 14), "#efd3a8", 1.5, "mns");
    for (i = 0; i < 7; i++) { var ph = (t * .45 + i / 7) % 1, a2 = i * 2.4; var px = tc[0] + Math.cos(a2) * (16 + ph * 150), py = tc[1] + Math.sin(a2) * (16 + ph * 120);
      out += G('translate(' + f(px) + ' ' + f(py) + ') scale(' + f(.32 * gk) + ')', testoMini(), (1 - ph) * gk); }
  }
  return place(x, y, s * br, out);
}
function testoMini() { return '<path d="' + CR(ellP(0, 0, 22, 22, 0, 6), true, 0) + '" fill="#f6d58a" stroke="' + INK + '" stroke-width="3"/><text x="0" y="8" text-anchor="middle" style="font:800 22px \'Noto Serif\';fill:' + INK + '">T</text>'; }

// ─────────────────────────────── testosterone, skeletal formula ───────────────────────────────
// three six-rings and a five-ring (the steroid skeleton), C3 ketone, C4=C5 double bond, the two angular methyls, the
// 17β-OH (wedge). Ring sides of a units.
function testo(x, y, s, o) {
  o = o || {}; var a = 40, r3 = Math.sqrt(3), out = "", k = o.k == null ? 1 : o.k;
  function hex(cx, cy) { var p = []; for (var i = 0; i < 6; i++) { var an = (-90 + i * 60) * Math.PI / 180; p.push([cx + a * Math.cos(an), cy + a * Math.sin(an)]); } return p; }
  var A = [0, 0], B = [r3 * a, 0], C = [r3 * a * 1.5, -1.5 * a];
  var hA = hex(A[0], A[1]), hB = hex(B[0], B[1]), hC = hex(C[0], C[1]);
  var p1 = hC[2], p2 = hC[1];   // C's right edge: lower (30°) and upper (-30°)
  var ex = [p2[0] - p1[0], p2[1] - p1[1]], el = Math.hypot(ex[0], ex[1]), nx = ex[1] / el, ny = -ex[0] / el;   // outward normal (to the right)
  var R = a / (2 * Math.sin(Math.PI / 5)), apo = a / (2 * Math.tan(Math.PI / 5)), mc = [(p1[0] + p2[0]) / 2 - nx * -apo, (p1[1] + p2[1]) / 2 - ny * -apo];
  var D = []; var a0 = Math.atan2(p1[1] - mc[1], p1[0] - mc[0]); for (var i = 0; i < 5; i++) { var an2 = a0 - i * 2 * Math.PI / 5; D.push([mc[0] + R * Math.cos(an2), mc[1] + R * Math.sin(an2)]); }
  function bonds(P, closed) { var s2 = ""; for (var i = 0; i < P.length - (closed ? 0 : 1); i++) { var q = P[(i + 1) % P.length]; s2 += '<path d="M' + f(P[i][0]) + ' ' + f(P[i][1]) + ' L' + f(q[0]) + ' ' + f(q[1]) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>'; } return s2; }
  var bg = '<path d="' + CR(hA, true, 0) + '" fill="#f7e6c4"/><path d="' + CR(hB, true, 0) + '" fill="#f7e6c4"/><path d="' + CR(hC, true, 0) + '" fill="#f7e6c4"/><path d="M' + D.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + ' Z" fill="#f7e6c4"/>';
  out += bg + bonds(hA, true) + bonds(hB, true) + bonds(hC, true) + bonds(D, true);
  // C4=C5: the second line inside ring A between its bottom (90°) and lower-right (30°) vertices
  var q1 = hA[3], q2 = hA[2]; out += '<path d="M' + f(lerp(q1[0], A[0], .2) + 3) + ' ' + f(lerp(q1[1], A[1], .2)) + ' L' + f(lerp(q2[0], A[0], .2)) + ' ' + f(lerp(q2[1], A[1], .2) + 2) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  // C3=O on ring A's lower-left vertex
  var c3 = hA[4], o3 = [c3[0] - 34, c3[1] + 20];
  out += '<path d="M' + f(c3[0]) + ' ' + f(c3[1] - 3) + ' L' + f(o3[0] + 4) + ' ' + f(o3[1] - 5) + ' M' + f(c3[0] + 2) + ' ' + f(c3[1] + 5) + ' L' + f(o3[0] + 6) + ' ' + f(o3[1] + 3) + '" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
         '<text x="' + f(o3[0] - 6) + '" y="' + f(o3[1] + 10) + '" text-anchor="middle" style="font:800 30px \'Noto Serif\';fill:' + ORANGE + '">O</text>';
  // angular methyls on C10 (ring A/B top) and C13 (ring C/D top)
  var c10 = hA[1], c13 = hC[1];
  out += '<path d="M' + f(c10[0]) + ' ' + f(c10[1]) + ' l0 -34 M' + f(c13[0]) + ' ' + f(c13[1]) + ' l0 -34" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>';
  // 17β-OH on the five-ring's far vertex, as a wedge
  var c17 = D.reduce(function (m, p) { return p[0] > m[0] ? p : m; }, D[0]), oh = [c17[0] + 44, c17[1] - 22];
  out += '<path d="M' + f(c17[0]) + ' ' + f(c17[1]) + ' L' + f(oh[0] - 6 + 5) + ' ' + f(oh[1] + 8 + 4) + ' L' + f(oh[0] - 6 - 4) + ' ' + f(oh[1] + 8 - 5) + ' Z" fill="' + INK + '"/>' +
         '<text x="' + f(oh[0] + 22) + '" y="' + f(oh[1] + 6) + '" text-anchor="middle" style="font:800 28px \'Noto Serif\';fill:' + BLUE + '">OH</text>';
  var cx0 = (A[0] + D[2][0]) / 2, cy0 = -a * .6;
  return place(x, y, s, G('translate(' + f(-cx0) + ' ' + f(-cy0) + ')', out), o.rot || 0);
}

// ─────────────────────────────── fetal testis in section ───────────────────────────────
function testisCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", glow = o.glow == null ? 1 : o.glow, i;
  var T = ellP(0, 0, 150, 108, .12, 28);
  out += '<ellipse cx="10" cy="118" rx="140" ry="16" fill="#2a2016" opacity=".12" filter="url(#mnsoft)"/>';
  out += solid(T, "#f1d9b8", 3, "mns");
  out += clipTo(T, (function () { var r = "";
    // seminiferous cords: coiled tubes cut across and along
    for (i = 0; i < 26; i++) { var cx = -120 + (i % 7) * 40 + (Math.floor(i / 7) % 2) * 20, cy = -80 + Math.floor(i / 7) * 48;
      r += solid(ellP(cx, cy, 17, 13, rnd(i) * 3, 14), "#e7a98c", 1.6, "mns") + ell(cx, cy, 6, 4.5, "#f6dccb", 1); }
    // Leydig cells between the cords, glowing as they make testosterone
    for (i = 0; i < 22; i++) { var lx = -110 + (i % 6) * 42 + 10 * rnd(i + 40), ly = -58 + Math.floor(i / 6) * 48 + 8 * rnd(i + 80), pul = glow * (.6 + .4 * Math.sin(t * 3 + i));
      r += '<circle cx="' + f(lx) + '" cy="' + f(ly) + '" r="' + f(14 * pul) + '" fill="url(#mnglow)"/>' + solid(ellP(lx, ly, 6, 5, rnd(i) * 3, 8), "#e5b34a", 1.1, "mns") + ell(lx, ly, 1.8, 1.8, "#7a4b17"); }
    return r; })());
  out += '<path d="' + CR(T, true) + '" fill="none" stroke="#f8eee0" stroke-width="7" opacity=".7"/><path d="' + CR(T, true) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  for (i = 0; i < 8; i++) { var ph = (t * .4 + i / 8) % 1, a = -1.2 + i * .35; out += G('translate(' + f(Math.cos(a) * (150 + ph * 120)) + ' ' + f(Math.sin(a) * (108 + ph * 90)) + ') scale(.5)', testoMini(), (1 - ph) * glow); }
  return place(x, y, s, out);
}

// ─────────────────────────────── the man's chest, close up ───────────────────────────────
// after a real photo of a man's chest (img/third.jpg): the frame is about 680 × 840 local units, centred.
function areola(cx, cy, r, k, seed) {
  var out = "", t = now();
  out += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * 1.25) + '" fill="' + SKIND + '" opacity=".25" filter="url(#mnsoft)"/>';
  out += '<path d="' + CR(ellP(cx, cy, r, r * .9, .2, 22).map(function (p, i) { return [p[0] + (rnd(seed + i) - .5) * r * .06, p[1] + (rnd(seed + i + 9) - .5) * r * .06]; }), true) + '" fill="url(#mnareo)" stroke="' + AREOD + '" stroke-width="1.2"/>';
  for (var i = 0; i < 11; i++) { var a = rnd(seed + i * 3) * Math.PI * 2, d = r * (.45 + .4 * rnd(seed + i * 5)), bx = cx + Math.cos(a) * d, by = cy + Math.sin(a) * d * .9;   // Montgomery bumps
    out += ell(bx, by, r * .07, r * .06, AREOL, 0, ' stroke="' + AREOD + '" stroke-width=".7"') + ell(bx - r * .02, by - r * .02, r * .025, r * .02, "#fff", 0, ' opacity=".6"'); }
  for (i = 0; i < 9; i++) { var a3 = i / 9 * Math.PI * 2; out += line([[cx + Math.cos(a3) * r * .3, cy + Math.sin(a3) * r * .27], [cx + Math.cos(a3 + .2) * r * .55, cy + Math.sin(a3 + .2) * r * .5]], AREOD, .9, ' opacity=".5"'); }
  var pr = r * .3 * (k == null ? 1 : k);   // the nipple itself
  out += '<circle cx="' + f(cx + pr * .3) + '" cy="' + f(cy + pr * .4) + '" r="' + f(pr * 1.1) + '" fill="' + AREOD + '" opacity=".4" filter="url(#mnsoft2)"/>' + solid(ellP(cx, cy, pr, pr * .92, 0, 14), "#a45d4c", 1.4, "mns") +
         line([[cx - pr * .3, cy + pr * .1], [cx + pr * .2, cy - pr * .05]], "#7d3e31", 1) + ell(cx - pr * .35, cy - pr * .35, pr * .28, pr * .2, "#fff", 0, ' opacity=".55"');
  return out;
}
function chestHair(n, cx, cy, sx, sy, seed, flow, w) {
  var out = "";
  for (var i = 0; i < n; i++) {
    var u = rnd(seed + i * 7) * 2 - 1, v = rnd(seed + i * 13) * 2 - 1; if (u * u + v * v > 1) continue;
    var x = cx + u * sx, y = cy + v * sy, a = flow(x, y) + (rnd(seed + i * 17) - .5) * .9, L = 11 + 15 * rnd(seed + i * 19), b = (rnd(seed + i * 23) - .5) * 1.4;
    var x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L, mx = (x + x2) / 2 - Math.sin(a) * L * b * .4, my = (y + y2) / 2 + Math.cos(a) * L * b * .4;
    out += '<path d="M' + f(x) + ' ' + f(y) + ' Q' + f(mx) + ' ' + f(my) + ' ' + f(x2) + ' ' + f(y2) + '" stroke="' + HAIR + '" stroke-width="' + f((w || 1.3) * (.7 + .6 * rnd(seed + i * 29))) + '" fill="none" stroke-linecap="round" opacity="' + f(.45 + .45 * rnd(seed + i * 31)) + '"/>';
  }
  return out;
}
function chest(x, y, s, o) {
  o = o || {}; var t = now(), out = "", br = .5 + .5 * Math.sin(t * 1.4), hair = o.hair == null ? 1 : o.hair;
  var field = [[-360, -440], [360, -440], [360, 440], [-360, 440]];
  out += '<rect x="-360" y="-440" width="720" height="880" fill="' + SKIN + '"/><rect x="-360" y="-440" width="720" height="880" fill="url(#mnskin)"/>';
  // neck and its two cords to the notch
  out += '<path d="M-82 -440 L-70 -352 Q0 -322 70 -352 L82 -440 Z" fill="' + SKIN + '"/><path d="M-82 -440 L-70 -352 Q0 -322 70 -352 L82 -440" fill="none" stroke="' + SKIND + '" stroke-width="3" opacity=".7"/>' +
         line([[-60, -430], [-38, -380], [-18, -330]], SKIND, 3, ' opacity=".6"') + line([[60, -430], [38, -380], [18, -330]], SKIND, 3, ' opacity=".6"') + ell(0, -318, 18, 9, SKIND, 0, ' opacity=".55" filter="url(#mnsoft2)"');
  [-1, 1].forEach(function (sd) {
    // clavicle: light on top, shadow under it
    out += line([[sd * 22, -318], [sd * 100, -330], [sd * 200, -340], [sd * 300, -360]], SKIND, 14, ' opacity=".35" filter="url(#mnsoft2)" transform="translate(0 12)"') +
           line([[sd * 22, -322], [sd * 100, -336], [sd * 200, -346], [sd * 300, -366]], SKINL, 9, ' opacity=".8"') + line([[sd * 24, -316], [sd * 100, -328], [sd * 200, -338], [sd * 300, -356]], INK, 1.4, ' opacity=".5"');
    // pec: one big muscle with its lower border, the shadow under it and the fold into the armpit
    var pec = [[sd * 14, -300], [sd * 120, -318], [sd * 250, -320], [sd * 330, -270], [sd * 345, -150], [sd * 300, -40], [sd * 230, 40], [sd * 140, 78 + 3 * br], [sd * 60, 70 + 3 * br], [sd * 14, 40]];
    out += clipTo(field, '<path d="' + CR(pec, true) + '" fill="url(#mns)"/>' + '<path d="' + CR(pec.slice(5).concat([[sd * 14, 120], [sd * 330, 120]]), true) + '" fill="none"/>');
    out += line([[sd * 300, -40], [sd * 230, 44], [sd * 140, 84 + 3 * br], [sd * 60, 76 + 3 * br], [sd * 16, 46]], SKIND, 26, ' opacity=".4" filter="url(#mnsoft)" transform="translate(0 16)"');
    out += hatchBand([[sd * 290, -20], [sd * 228, 56], [sd * 140, 96], [sd * 60, 90]], 16, .55);
    out += line([[sd * 300, -40], [sd * 230, 40], [sd * 140, 78 + 3 * br], [sd * 60, 70 + 3 * br], [sd * 14, 40]], INK, 2);
    out += line([[sd * 340, -150], [sd * 352, -40], [sd * 340, 60]], INK, 1.8, ' opacity=".7"') + line([[sd * 300, -240], [sd * 270, -150]], SKINL, 10, ' opacity=".35" filter="url(#mnsoft2)"');
    // serratus fingers and the rib arch below the pec
    [0, 1, 2].forEach(function (k) { out += line([[sd * (330 - k * 8), 90 + k * 48], [sd * (270 - k * 6), 104 + k * 50]], SKIND, 3, ' opacity=".5"'); });
    out += line([[sd * 40, 110], [sd * 150, 150], [sd * 260, 250], [sd * 320, 360]], SKIND, 4, ' opacity=".45"');
    // abs: the rectus edge and the two tendinous lines
    out += line([[sd * 120, 130], [sd * 128, 280], [sd * 122, 440]], SKIND, 3.5, ' opacity=".55"');
    out += line([[sd * 12, 215], [sd * 60, 205], [sd * 118, 215]], SKIND, 3, ' opacity=".5"') + line([[sd * 12, 335], [sd * 60, 328], [sd * 120, 336]], SKIND, 3, ' opacity=".5"');
  });
  out += line([[0, -300], [0, -100], [0, 40]], SKIND, 5, ' opacity=".35"') + line([[0, 110], [0, 440]], SKIND, 4, ' opacity=".5"');
  // milk line overlay: from the armpit through the nipple toward the groin
  if (o.milk) [-1, 1].forEach(function (sd) {
    var ml = [[sd * 300, -200], [sd * 150, 0], [sd * 108, 220], [sd * 80, 440]], k = clamp(o.milk);
    out += '<path d="' + CR(ml, false) + '" stroke="#fff" stroke-width="9" fill="none" opacity="' + f(.6 * k) + '" stroke-linecap="round"/><path d="' + CR(ml, false) + '" stroke="' + BLUE + '" stroke-width="4" fill="none" stroke-dasharray="14 10" opacity="' + f(k) + '" stroke-linecap="round"/>';
  });
  // hair: thick down the sternum and over the upper chest, around each areola, flowing out and down
  if (hair) {
    var flow = function (px, py) { return Math.atan2(1.4, px / 140 + (px > 0 ? .3 : -.3)); };
    out += chestHair(Math.round(520 * hair), 0, -120, 300, 210, 11, flow, 1.4) + chestHair(Math.round(160 * hair), 0, 120, 70, 300, 211, function () { return Math.PI / 2 + .1; }, 1.2) +
           chestHair(Math.round(90 * hair), -150, 0, 70, 60, 411, flow, 1.2) + chestHair(Math.round(90 * hair), 150, 0, 70, 60, 511, flow, 1.2);
  }
  // the areolas and nipples
  out += areola(-150, 2 + 3 * br, 36, 1, 3) + areola(150, 2 + 3 * br, 36, 1, 7);
  // a third nipple on the milk line, below the left pec
  if (o.third) { var k3 = clamp(o.third); out += '<g opacity="' + f(k3) + '">' + areola(-112, 230, 21, 1.1, 13) + chestHair(14, -112, 230, 34, 28, 611, function () { return 1.3; }, 1.1) + '</g>'; }
  // a few light spots on the shine side
  out += ell(-220, -200, 90, 60, "#fff", 0, ' opacity=".12" filter="url(#mnsoft)"') + ell(200, -210, 70, 50, "#fff", 0, ' opacity=".08" filter="url(#mnsoft)"');
  return place(x, y, s, out);
}
// a mole next to a small nipple, for the "people take it for a mole" moment
function mole(cx, cy, r) { return '<circle cx="' + f(cx + 2) + '" cy="' + f(cy + 2) + '" r="' + f(r * 1.2) + '" fill="#2a2016" opacity=".12" filter="url(#mnsoft2)"/>' + solid(ellP(cx, cy, r, r * .92, .3, 14).map(function (p, i) { return [p[0] + (rnd(i + 70) - .5) * r * .12, p[1] + (rnd(i + 90) - .5) * r * .12]; }), "#6b4632", 1.2, "mns") + ell(cx - r * .3, cy - r * .3, r * .25, r * .18, "#fff", 0, ' opacity=".35"'); }
function skinPatch(cx, cy, r, inner) { var P = circ(cx, cy, r, 24); return clipTo(P, '<rect x="' + f(cx - r) + '" y="' + f(cy - r) + '" width="' + f(2 * r) + '" height="' + f(2 * r) + '" fill="url(#mnskin)"/>' + inner) + '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="none" stroke="' + INK + '" stroke-width="3"/>'; }

// ─────────────────────────────── the white mouse ───────────────────────────────
// traced from a photo of a white lab mouse sitting up (img/mouse1.jpg); local = photo pixels - (340, 360); faces left.
var MS = [[339,165],[377,170],[409,186],[437,207],[464,232],[486,262],[503,296],[513,333],[517,372],[515,412],[506,447],[490,476],[458,496],[418,505],[364,507],[318,500],[282,486],[258,470],[240,452],[228,432],[218,414],[204,402],[190,388],[178,366],[171,340],[170,312],[173,286],[176,272],[168,256],[162,236],[164,212],[172,186],[178,172],[192,190],[206,204],[222,212],[240,210],[258,203],[276,192],[300,180],[320,171]];
function mouse(x, y, s, o) {
  o = o || {}; var t = now(), out = "", P = MS.map(function (p) { return [p[0] - 340, p[1] - 360]; }), br = 1 + .015 * Math.sin(t * 5), tw = Math.sin(t * 7) * .5 + .5, i;
  out += '<ellipse cx="20" cy="160" rx="200" ry="20" fill="#2a2016" opacity=".14" filter="url(#mnsoft)"/>';
  // tail: pink, ringed, curving away to the right
  var tail = [[150, 110], [200, 118], [250, 122], [300, 116 + 6 * Math.sin(t * 1.6)], [340, 104 + 10 * Math.sin(t * 1.6 + .6)]];
  out += line(tail, INK, 15) + line(tail, PINK, 12) + line(tail.map(function (p) { return [p[0], p[1] - 3]; }), PINKL, 3, ' opacity=".8"');
  for (i = 0; i < 18; i++) { var u = i / 17, a = Math.floor(u * 3.999), q = u * 4 - a, px = lerp(tail[a][0], tail[a + 1][0], q), py = lerp(tail[a][1], tail[a + 1][1], q); out += line([[px, py - 5], [px + 1, py + 5]], PINKD, 1, ' opacity=".7"'); }
  // the far ear behind the head
  var earR = [[-30, -150], [0, -196], [34, -192], [48, -160], [40, -112], [6, -88], [-22, -108]];
  out += solid(earR, "url(#mnear)", 2, "mns") + '<path d="' + CR([[-14, -140], [6, -180], [30, -174], [36, -140], [22, -110], [0, -108]], true) + '" fill="' + PINKD + '" opacity=".35"/>' + line([[2, -170], [12, -140], [6, -112]], "#c9605c", 1.2, ' opacity=".6"') + line([[20, -168], [22, -136]], "#c9605c", 1, ' opacity=".5"');
  // body and head
  out += G('translate(0 0) scale(1 ' + f(br) + ')', solid(P, "url(#mnfur)", 2.4, "mns"));
  out += hatchBand([[160, -100], [172, 0], [160, 80], [118, 132]], 18, .45);
  // fur: hundreds of short strokes following the body's curve
  out += clipTo(P, (function () { var r = "", c = [80, 20];
    for (i = 0; i < 650; i++) { var px = -175 + rnd(i * 3) * 360, py = -195 + rnd(i * 7) * 350, a = Math.atan2(py - c[1], px - c[0]) + Math.PI / 2 * .25, L = 6 + 6 * rnd(i * 11);
      r += line([[px, py], [px + Math.cos(a) * L, py + Math.sin(a) * L]], rnd(i * 13) > .5 ? FURD : "#ffffff", .9, ' opacity="' + f(.35 + .4 * rnd(i * 17)) + '"'); }
    return r; })());
  // the near ear: thin and see-through, its veins
  var earL = [[-168, -188], [-150, -170], [-140, -145], [-150, -100], [-174, -84], [-178, -120], [-176, -160]];
  out += solid(earL, "url(#mnear)", 2, "mns") + line([[-166, -170], [-160, -132], [-168, -100]], "#c9605c", 1.1, ' opacity=".6"');
  // face: cheek line, eyes, nose, whiskers
  out += line([[-150, -60], [-120, -20], [-96, 20]], FURS, 1.8, ' opacity=".6"');
  out += ell(-126, -35, 9, 11, "#8d1c25", 1.6) + ell(-129, -39, 3, 3.5, "#fff", 0, ' opacity=".85"') + ell(-50, -48, 12, 13, "#9a1f2b", 1.8) + ell(-54, -53, 4, 4, "#fff", 0, ' opacity=".9"');
  out += solid([[-90, 24], [-72, 22], [-64, 36], [-74, 48], [-90, 46]], "#e99d9a", 1.6, "mns") + ell(-82, 38, 2.4, 1.8, "#7c3e3c") + ell(-70, 38, 2.4, 1.8, "#7c3e3c");
  out += line([[-78, 52], [-80, 60], [-90, 66]], "#b9746f", 1.4) + line([[-80, 60], [-70, 66]], "#b9746f", 1.4);
  for (i = 0; i < 7; i++) { var wa = -2.6 + i * .16 + .05 * Math.sin(t * 6 + i); out += line([[-86, 30 + i], [-86 + Math.cos(wa) * 90, 30 + i + Math.sin(wa) * 90 * .6]], "#8a847d", .9, ' opacity=".7"'); }
  for (i = 0; i < 5; i++) { var wb = -.4 + i * .14 + .05 * Math.sin(t * 6 + i + 1); out += line([[-62, 32 + i], [-62 + Math.cos(wb) * 70, 32 + i + Math.sin(wb) * 50]], "#8a847d", .9, ' opacity=".6"'); }
  // the belly: on a female two rows of nipples (5 pairs in mice; the near row shows), none on a male
  if (o.female) {
    var NP = [[-46, 70], [-20, 96], [20, 118], [62, 132], [104, 138]];
    NP.forEach(function (p, k) { out += ell(p[0], p[1], 14, 11, "#f3c6c0", 0, ' opacity=".9"') + solid(ellP(p[0], p[1], 6, 5.2, 0, 10), "#d9827d", 1.3, "mns") + ell(p[0] - 1.5, p[1] - 1.5, 1.8, 1.5, "#fff"); });
    [[2, 64], [38, 84], [74, 98]].forEach(function (p) { out += ell(p[0], p[1], 3, 2.5, "#df8f8a", 0, ' opacity=".55"'); });
  }
  // forepaws together at the chest, five pink fingers each
  [[-100, 92], [-78, 100]].forEach(function (p, k) { out += solid([[p[0] - 12, p[1] - 14], [p[0] + 10, p[1] - 12], [p[0] + 12, p[1] + 8], [p[0] - 8, p[1] + 14]], PINK, 1.5, "mns");
    for (var j = 0; j < 4; j++) out += solid(ellP(p[0] - 10 + j * 6, p[1] + 16 + (j % 2) * 2, 2.6, 6, .1, 8), PINKL, 1, "mns"); });
  // hind feet: long and pink, toes forward
  [[-90, 148, 120], [-30, 152, 140]].forEach(function (p, k) { out += solid([[p[0], p[1] - 8], [p[0] + p[2] * .9, p[1] - 10], [p[0] + p[2], p[1] + 2], [p[0] + p[2] * .5, p[1] + 10], [p[0], p[1] + 8]], PINK, 1.6, "mns");
    for (var j = 0; j < 4; j++) out += solid(ellP(p[0] - 6, p[1] - 6 + j * 4.6, 9, 2.6, -.1, 8), PINKL, 1, "mns"); });
  return place(x, y, s, out);
}

// ─────────────────────────────── the dress shirt and its spare button ───────────────────────────────
function button(cx, cy, r, col, thread) {
  return '<circle cx="' + f(cx + 2) + '" cy="' + f(cy + 3) + '" r="' + f(r) + '" fill="#2a2016" opacity=".18" filter="url(#mnsoft2)"/>' + solid(circ(cx, cy, r, 18), col || "#f6f3ec", 1.6, "mns") + '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r * .72) + '" fill="none" stroke="#cfc6b6" stroke-width="1.4"/>' +
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(function (q) { return ell(cx + q[0] * r * .28, cy + q[1] * r * .28, r * .12, r * .12, "#8a8170"); }).join("") +
    line([[cx - r * .28, cy - r * .28], [cx + r * .28, cy + r * .28]], thread || "#7e95a8", 1.8) + line([[cx + r * .28, cy - r * .28], [cx - r * .28, cy + r * .28]], thread || "#7e95a8", 1.8);
}
function shirt(x, y, s, o) {
  o = o || {}; var t = now(), out = "", k = o.k == null ? 1 : o.k, i;
  var body = [[-300, -300], [-120, -340], [-50, -300], [50, -300], [120, -340], [300, -300], [320, 420], [-320, 420]];
  out += solid(body, SHIRT, 2.4, "mns") + clipTo(body, '<rect x="-330" y="-350" width="660" height="780" fill="url(#mnweave)"/>' +
    line([[-220, -200], [-200, 0], [-230, 300]], SHIRTD, 3, ' opacity=".5"') + line([[230, -180], [210, 60], [240, 380]], SHIRTD, 3, ' opacity=".5"') + line([[-120, 120], [-60, 160]], SHIRTD, 2, ' opacity=".6"'));
  // the collar band and the two collar points
  out += solid([[-120, -340], [-40, -296], [0, -300], [40, -296], [120, -340], [100, -360], [0, -330], [-100, -360]], SHIRTL, 2, "mns");
  out += solid([[-100, -360], [-30, -300], [-110, -210], [-180, -320]], SHIRTL, 2.2, "mns") + solid([[100, -360], [30, -300], [110, -210], [180, -320]], SHIRTL, 2.2, "mns");
  out += line([[-104, -350], [-42, -300], [-112, -220]], "#a9bfd0", 1.2, ' stroke-dasharray="4 3"') + line([[104, -350], [42, -300], [112, -220]], "#a9bfd0", 1.2, ' stroke-dasharray="4 3"');
  // placket with its two stitch lines, the buttons sewn on with crossed thread
  out += solid([[-26, -296], [26, -296], [30, 420], [-22, 420]], SHIRTL, 1.6, "mns") + line([[-18, -290], [-14, 420]], "#a9bfd0", 1.1, ' stroke-dasharray="4 3"') + line([[18, -290], [22, 420]], "#a9bfd0", 1.1, ' stroke-dasharray="4 3"');
  [-310, -180, -50, 80, 210, 340].forEach(function (by) { out += button(by === -310 ? 0 : 2, by, by === -310 ? 11 : 15); });
  // the shirt-tail corner turned up: the inside, the side seam and the care label with the spare button
  var flap = [[110, 250], [330, 230], [330, 430], [150, 430]];
  out += '<path d="M110 250 L330 230 L340 250 L150 270 Z" fill="#2a2016" opacity=".15" filter="url(#mnsoft2)"/>';
  out += solid(flap, "#c3d4e1", 2.2, "mns") + clipTo(flap, '<rect x="100" y="220" width="240" height="220" fill="url(#mnweave)"/>' + line([[300, 236], [306, 430]], "#93abbd", 3) + line([[294, 238], [300, 430]], "#a9bfd0", 1.1, ' stroke-dasharray="4 3"'));
  out += solid([[196, 290], [284, 286], [288, 384], [200, 388]], "#fbf8f1", 1.6, "mns") + line([[208, 372], [276, 370]], "#c9c1b2", 2) + line([[208, 362], [262, 360]], "#c9c1b2", 2);
  out += button(240, 318, 14) + button(244, 348, 9);
  if (k > 0) out += '<circle cx="242" cy="330" r="' + f(44 + 4 * Math.sin(t * 3)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" opacity="' + f(k) + '"/>';
  return place(x, y, s, out);
}

// ─────────────────────────────── the architect's blueprint ───────────────────────────────
function pencil(x, y, s, rot) {
  var out = '<ellipse cx="60" cy="14" rx="160" ry="8" fill="#2a2016" opacity=".15" filter="url(#mnsoft)"/>';
  out += '<path d="M0 0 L40 -12 L40 12 Z" fill="#e8c7a0" stroke="' + INK + '" stroke-width="1.6"/><path d="M0 0 L13 -4 L13 4 Z" fill="#3a3a3a"/>';
  out += '<rect x="40" y="-12" width="230" height="24" fill="url(#mnpen)" stroke="' + INK + '" stroke-width="1.8"/>' + line([[40, -4], [270, -4]], "#c79a28", 1) + line([[40, 4], [270, 4]], "#a97b14", 1);
  out += '<rect x="270" y="-13" width="34" height="26" fill="url(#mnmet)" stroke="' + INK + '" stroke-width="1.6"/>' + [278, 286, 294].map(function (q) { return line([[q, -13], [q, 13]], "#8f989f", 1.4); }).join("") +
         '<rect x="304" y="-12" width="30" height="24" rx="6" fill="#e48c8c" stroke="' + INK + '" stroke-width="1.6"/>';
  return place(x, y, s, out, rot);
}
function blueprint(x, y, s, o) {
  o = o || {}; var t = now(), k = o.k == null ? 1 : o.k, out = "", W = "#eef4fa";
  out += '<rect x="-268" y="-330" width="536" height="660" fill="#2a2016" opacity=".18" filter="url(#mnsoft)" transform="translate(8 10)"/>';
  out += '<rect x="-268" y="-330" width="536" height="660" fill="' + BPR + '" stroke="' + INK + '" stroke-width="2.4"/><rect x="-268" y="-330" width="536" height="660" fill="url(#mngrid)"/><rect x="-268" y="-330" width="536" height="660" fill="url(#mns)"/>';
  out += '<rect x="-248" y="-310" width="496" height="620" fill="none" stroke="' + W + '" stroke-width="1.6" opacity=".8"/>';
  function wl(d, w, ex) { return '<path d="' + d + '" stroke="' + W + '" stroke-width="' + (w || 2.4) + '" fill="none" stroke-linejoin="round" stroke-linecap="round"' + (ex || "") + '/>'; }
  // the house front: walls, gable roof with its overhang, chimney, door with its step, ground line, dimension lines
  out += wl("M-190 80 L-190 -110 L190 -110 L190 80") + wl("M-220 -104 L0 -250 L220 -104") + wl("M-206 -110 L0 -238 L206 -110", 1.2) + wl("M110 -196 L110 -250 L148 -250 L148 -172") + wl("M-240 80 L240 80", 3);
  out += wl("M-26 80 L-26 -10 Q0 -34 26 -10 L26 80") + wl("M-40 80 L-40 90 L40 90 L40 80", 1.6) + '<circle cx="16" cy="36" r="3" fill="' + W + '"/>';
  out += wl("M-190 130 L190 130", 1.2) + wl("M-190 122 L-190 138 M190 122 L190 138", 1.2) + '<text x="0" y="124" text-anchor="middle" style="font:700 16px \'Noto Serif\';fill:' + W + '">12.00</text>';
  out += wl("M226 80 L226 -110", 1.2) + wl("M218 80 L234 80 M218 -110 L234 -110", 1.2) + '<text x="246" y="-10" style="font:700 15px \'Noto Serif\';fill:' + W + '" transform="rotate(90 246 -10)">6.50</text>';
  // the windows, marked before anyone lives there: each appears as the pencil draws it
  var WIN = [[-150, -80], [-150, -2], [90, -80], [90, -2], [-30, -190]];
  WIN.forEach(function (w, i) { var a = clamp(k * WIN.length - i); if (a <= 0) return;
    var ww = i === 4 ? 60 : 64, hh = i === 4 ? 44 : 56;
    out += '<g opacity="' + f(a) + '">' + wl("M" + w[0] + " " + w[1] + " h" + ww + " v" + hh + " h-" + ww + " Z") + wl("M" + (w[0] + ww / 2) + " " + w[1] + " v" + hh + " M" + w[0] + " " + (w[1] + hh / 2) + " h" + ww, 1.3) + wl("M" + (w[0] - 6) + " " + (w[1] + hh + 4) + " h" + (ww + 12), 2) + '</g>'; });
  // the title block, and the question: who will live here?
  out += wl("M90 240 L248 240 L248 310 L90 310 Z", 1.4) + wl("M90 264 L248 264", 1.2) + '<text x="169" y="258" text-anchor="middle" style="font:700 15px \'Noto Sans Arabic\';fill:' + W + '">مخطط البيت</text><text x="169" y="296" text-anchor="middle" style="font:800 24px \'Noto Sans Arabic\';fill:#f6c04a">؟؟</text>';
  out += '<text x="0" y="58" text-anchor="middle" style="font:800 46px \'Noto Sans Arabic\';fill:#f6c04a" opacity="' + f(.6 + .4 * Math.sin(t * 3)) + '">؟</text>';
  var cur = WIN[Math.min(WIN.length - 1, Math.floor(clamp(k) * WIN.length * .999))];
  out += pencil(cur[0] + 64 + 6 * Math.sin(t * 9), cur[1] + 56 + 3 * Math.cos(t * 9), 1, -38);
  return place(x, y, s, out);
}

// ─────────────────────────────── a baby bottle (for «عمره ما هيرضّع») ───────────────────────────────
function bottle(x, y, s, rot) {
  var out = '<ellipse cx="0" cy="190" rx="70" ry="10" fill="#2a2016" opacity=".15" filter="url(#mnsoft)"/>';
  out += solid([[-18, -190], [-10, -214], [0, -220], [10, -214], [18, -190], [26, -150], [-26, -150]], "#e9c27a", 1.8, "mns");   // the silicone teat
  out += line([[-6, -206], [-2, -214]], "#fff", 2, ' opacity=".6"');
  out += '<rect x="-48" y="-152" width="96" height="40" rx="8" fill="#7fb2d0" stroke="' + INK + '" stroke-width="2"/><rect x="-48" y="-152" width="96" height="40" rx="8" fill="url(#mns)"/>' + [-30, -10, 10, 30].map(function (q) { return line([[q, -150], [q, -114]], "#5c90ae", 1.4); }).join("");
  out += '<path d="M-56 -112 L56 -112 L60 170 Q60 186 44 186 L-44 186 Q-60 186 -60 170 Z" fill="url(#mnbottle)" stroke="' + INK + '" stroke-width="2.2"/>';
  out += '<path d="M-54 40 L58 40 L60 170 Q60 186 44 186 L-44 186 Q-60 186 -60 170 Z" fill="#fbf6e8" opacity=".9"/>' + line([[-54, 40], [58, 40]], "#d8cfb8", 2);
  for (var i = 0; i < 8; i++) out += line([[30, -80 + i * 30], [50, -80 + i * 30]], "#5c90ae", 1.6) + (i % 2 ? "" : '<text x="26" y="' + (-75 + i * 30) + '" text-anchor="end" style="font:700 11px \'Noto Serif\';fill:#5c90ae">' + (240 - i * 30) + '</text>');
  out += line([[-38, -96], [-42, 150]], "#fff", 6, ' opacity=".7"');
  return place(x, y, s, out, rot);
}

return { DEFS: DEFS, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, AREO: AREO }, embryo: embryo, testo: testo, testisCut: testisCut,
  chest: chest, areola: areola, mole: mole, skinPatch: skinPatch, mouse: mouse, shirt: shirt, button: button, blueprint: blueprint, pencil: pencil, bottle: bottle,
  solid: solid, line: line, ell: ell, ellP: ellP, place: place, G: G, CR: CR };
})();
