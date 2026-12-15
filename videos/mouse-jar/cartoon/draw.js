/* «الفار والبرطمان» — the episode's own drawings (one module, states as options), cartoon-panel world 640×360.
   Every shape comes from a real photo (refs/SOURCES.md): the mouse's three poses are outlines traced from studio photos of
   a wood mouse / house mouse (side on a cork block, sitting up eating, standing on its hind legs looking up), with the eye,
   ear, nose, whisker pads, paws, feet and tail placed where the photos have them; the jar is a tall canning jar (threaded
   neck, rounded shoulder, straight body, rope-embossed base); the grain is wheat (kernels with their crease).
   Shading after «الولادة»: gradient volume (light top-left, shade bottom-right), the «solid» rim filter, ink outline,
   hundreds of fur strokes, shine on glass and eye, soft cast shadows. Living things keep moving (breath, whiskers, blink, tail). */
var MJ = (function () {
var INK = "#2a1a10";
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function CR(pts, closed, tens) {
  var n = pts.length, t = tens == null ? 1 : tens, d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
  for (var i = 0; i < (closed ? n : n - 1); i++) {
    var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (!closed) { if (i === 0) p0 = p1; if (i === n - 2) p3 = p2; }
    d += " C" + f(p1[0] + (p2[0] - p0[0]) / 6 * t) + " " + f(p1[1] + (p2[1] - p0[1]) / 6 * t) + " " + f(p2[0] - (p3[0] - p1[0]) / 6 * t) + " " + f(p2[1] - (p3[1] - p1[1]) / 6 * t) + " " + f(p2[0]) + " " + f(p2[1]);
  }
  return d + (closed ? " Z" : "");
}
var NS = ' vector-effect="non-scaling-stroke"';
function P(d, fill, sw, ex) { return '<path d="' + d + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"' + NS : '') + (ex || '') + '/>'; }
function Ln(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"' + (ex || '') + '/>'; }
var CID = 0;
function clip(d, inner) { var id = "mjc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : '') + (op != null && op < 1 ? ' opacity="' + f(op) + '"' : '') + '>' + inner + '</g>'; }
function now() { return (typeof window !== "undefined" && window.__t) || 0; }

// ── defs: volume, rim light filter, glass, grain, wood, fur gradients ──
var DEFS = '<defs>' +
  '<radialGradient id="mjv" cx=".5" cy=".5" r=".72" fx=".32" fy=".25"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#1a0d05" stop-opacity="0"/><stop offset="1" stop-color="#1a0d05" stop-opacity=".5"/></radialGradient>' +
  '<filter id="mjsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="5" result="bl"/>' +
  '<feOffset in="bl" dx="-4" dy="-4" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#1a0d05" flood-opacity=".5"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="4" dy="4" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff3dc" flood-opacity=".45"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="mjsoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>' +
  '<filter id="mjsoft2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4"/></filter>' +
  '<filter id="mjblur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter>' +
  // fur: dark back → agouti flank → orange band → cream belly (house/wood mouse colouring from the photos)
  '<linearGradient id="mjfur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f3b29"/><stop offset=".35" stop-color="#7a5c3e"/><stop offset=".68" stop-color="#a67a4c"/><stop offset=".84" stop-color="#c99a63"/><stop offset="1" stop-color="#ead9bf"/></linearGradient>' +
  '<linearGradient id="mjfurUp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f3e2e"/><stop offset=".55" stop-color="#7d6650"/><stop offset=".85" stop-color="#9f8a72"/><stop offset="1" stop-color="#c7b49b"/></linearGradient>' +
  '<radialGradient id="mjear" cx=".45" cy=".42" r=".6"><stop offset="0" stop-color="#f3b9ae"/><stop offset=".55" stop-color="#d98f86"/><stop offset="1" stop-color="#9c6255"/></radialGradient>' +
  '<radialGradient id="mjearO" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#b48b77"/><stop offset="1" stop-color="#6e4f3d"/></radialGradient>' +
  '<radialGradient id="mjeye" cx=".4" cy=".35" r=".65"><stop offset="0" stop-color="#3b302c"/><stop offset=".5" stop-color="#120c0a"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<radialGradient id="mjpink" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffd9d0"/><stop offset=".6" stop-color="#eaa79d"/><stop offset="1" stop-color="#bf7a70"/></radialGradient>' +
  '<linearGradient id="mjtail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a7564"/><stop offset=".5" stop-color="#c29a88"/><stop offset="1" stop-color="#6d4c3e"/></linearGradient>' +
  // wheat kernel
  '<radialGradient id="mjk" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#f6d08e"/><stop offset=".45" stop-color="#dda155"/><stop offset="1" stop-color="#9c5f24"/></radialGradient>' +
  '<pattern id="mjgrain" width="46" height="34" patternUnits="userSpaceOnUse" patternTransform="scale(.48)"><rect width="46" height="34" fill="#c48740"/>' + (function () { var s = ""; for (var i = 0; i < 34; i++) { var x = rnd(i * 3.1) * 46, y = rnd(i * 5.7 + 1) * 34, a = rnd(i * 2.3) * 180; [0, -46, 46].forEach(function (ox) { [0, -34, 34].forEach(function (oy) { var X = x + ox, Y = y + oy; if (X < -6 || X > 52 || Y < -6 || Y > 40) return; s += '<g transform="translate(' + f(X) + ' ' + f(Y) + ') rotate(' + f(a) + ')"><ellipse rx="4.6" ry="2.6" fill="url(#mjk)" stroke="#6b3d14" stroke-width=".5"/><path d="M-3.4 0 Q0 .6 3.4 0" stroke="#7a4518" stroke-width=".6" fill="none"/><ellipse cx="-1.2" cy="-1" rx="1.6" ry=".6" fill="#fff6dc" opacity=".55"/></g>'; }); }); } return s; })() + '</pattern>' +
  '<linearGradient id="mjgrainSh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a1405" stop-opacity=".55"/><stop offset=".18" stop-color="#2a1405" stop-opacity="0"/><stop offset=".3" stop-color="#fff0c8" stop-opacity=".18"/><stop offset=".45" stop-color="#fff0c8" stop-opacity="0"/><stop offset=".8" stop-color="#2a1405" stop-opacity=".1"/><stop offset="1" stop-color="#2a1405" stop-opacity=".65"/></linearGradient>' +
  // glass
  '<linearGradient id="mjglass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe3e6" stop-opacity=".55"/><stop offset=".07" stop-color="#e9f5f5" stop-opacity=".18"/><stop offset=".12" stop-color="#fff" stop-opacity=".55"/><stop offset=".17" stop-color="#fff" stop-opacity=".05"/><stop offset=".75" stop-color="#cfe3e6" stop-opacity=".05"/><stop offset=".86" stop-color="#fff" stop-opacity=".22"/><stop offset=".92" stop-color="#9fbcc2" stop-opacity=".25"/><stop offset="1" stop-color="#5d7c84" stop-opacity=".6"/></linearGradient>' +
  '<linearGradient id="mjglassB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd8d6" stop-opacity=".25"/><stop offset="1" stop-color="#6f9a95" stop-opacity=".6"/></linearGradient>' +
  // room
  '<linearGradient id="mjwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b120c"/><stop offset=".7" stop-color="#2e2016"/><stop offset="1" stop-color="#3a2a1d"/></linearGradient>' +
  '<radialGradient id="mjspot" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".55"/><stop offset=".5" stop-color="#d89a55" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="mjcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1d0" stop-opacity=".34"/><stop offset="1" stop-color="#ffd9a0" stop-opacity=".02"/></linearGradient>' +
  '<linearGradient id="mjwood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4f2e"/><stop offset=".25" stop-color="#5e3a20"/><stop offset="1" stop-color="#2c190c"/></linearGradient>' +
  '<linearGradient id="mjwoodF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2c16"/><stop offset="1" stop-color="#1b0e05"/></linearGradient>' +
  '<linearGradient id="mjlid" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a5a22"/><stop offset=".25" stop-color="#f3d98e"/><stop offset=".45" stop-color="#c79a3e"/><stop offset=".7" stop-color="#e8c66e"/><stop offset="1" stop-color="#5e4213"/></linearGradient>' +
  '<linearGradient id="mjnote" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3a0"/><stop offset=".7" stop-color="#f6dc5c"/><stop offset="1" stop-color="#d9b83a"/></linearGradient>' +
  '<linearGradient id="mjtape" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f4efe2" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#e6dfcf" stop-opacity=".7"/></linearGradient>' +
  '<linearGradient id="mjpage" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdfaf2"/><stop offset="1" stop-color="#e5dccb"/></linearGradient>' +
  '<linearGradient id="mjscreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd0ff"/><stop offset="1" stop-color="#3e6fb0"/></linearGradient>' +
  '</defs>';

// ═════════════════ the mouse ═════════════════
// Traced outlines (photo pixels). Each pose: body outline, anchor (ground point), scale to the side pose's units,
// landmarks: eye, ear (centre, rx, ry, tilt), nose, whisker root, paws, feet, tail start + path, fur slant (deg).
var POSE = {
  side: { k: 1, a: [548, 371], fur: 168,
    body: [[552,179],[538,183],[523,184],[509,186],[496,188],[482,190],[467,192],[453,190],[440,184],[427,188],[416,198],[407,209],[402,223],[399,236],[386,242],[378,253],[368,261],[360,271],[354,282],[343,289],[334,296],[338,308],[336,320],[334,335],[336,349],[340,358],[352,366],[370,369],[401,370],[432,370],[462,370],[474,367],[502,369],[529,367],[560,366],[606,366],[651,365],[696,362],[726,360],[738,350],[739,341],[728,333],[721,323],[719,308],[715,294],[708,283],[703,270],[696,259],[687,249],[679,240],[671,230],[661,221],[651,212],[642,204],[632,196],[619,193],[607,188],[594,183],[582,179],[567,180]],
    eye: [394, 286, 13, 11], ear: [436, 206, 33, 43, -14], footS: 2.2, pawS: 1.7, nose: [337, 345], whisk: [352, 334], mouth: [350, 360],
    belly: [[352,352],[420,336],[520,330],[620,334],[700,330],[732,352],[700,364],[560,366],[430,368],[360,366]],
    paws: [[462, 366, 0], [478, 368, 0]], feet: [[548, 366, 1], [590, 366, 1]],
    tail: [[734, 352], [800, 366], [880, 370], [960, 362], [1050, 352]] },
  sit: { k: .86, a: [420, 419], fur: 120,
    body: [[369,70],[354,76],[337,80],[322,86],[307,88],[290,90],[274,95],[258,101],[244,108],[231,115],[218,124],[207,133],[194,140],[182,148],[176,162],[170,176],[170,192],[182,200],[191,210],[200,222],[210,236],[233,242],[242,254],[250,267],[261,278],[273,288],[284,300],[294,313],[306,323],[321,328],[332,338],[338,352],[344,367],[351,381],[362,392],[368,404],[380,412],[403,411],[417,406],[434,406],[448,410],[466,410],[470,397],[460,385],[465,370],[471,354],[479,343],[487,328],[494,314],[499,300],[505,286],[510,272],[512,254],[512,236],[511,219],[508,202],[503,186],[496,172],[488,158],[478,146],[469,135],[457,125],[442,120],[428,115],[410,113],[400,95],[388,80]],
    eye: [238, 158, 14, 13], ear: [358, 116, 52, 58, 22], footS: 1.9, pawS: 1.6, nose: [172, 182], whisk: [190, 186], mouth: [196, 206],
    belly: [[226,236],[260,262],[300,300],[332,320],[352,360],[364,398],[340,392],[300,352],[262,300],[230,262]],
    paws: [[214, 228, -60], [226, 232, -40]], feet: [[392, 414, -1], [420, 416, -1]],
    tail: [[466, 404], [560, 408], [660, 404], [760, 396], [840, 400]] },
  up: { k: .73, a: [496, 598], fur: 75,
    body: [[492,108],[470,118],[462,136],[470,156],[488,172],[485,188],[474,204],[468,222],[455,237],[448,256],[441,275],[433,294],[427,314],[418,333],[412,352],[405,372],[396,391],[390,411],[387,432],[386,455],[392,475],[396,496],[404,512],[418,524],[427,530],[436,546],[444,564],[452,584],[462,596],[500,593],[530,594],[519,577],[502,564],[490,548],[500,531],[511,517],[530,507],[542,491],[548,471],[549,448],[550,426],[552,404],[558,385],[564,365],[576,347],[587,330],[594,311],[604,292],[618,278],[625,261],[612,247],[611,225],[625,211],[636,196],[646,179],[662,166],[673,152],[674,131],[670,112],[649,111],[630,105],[613,104],[596,110],[576,115],[557,121],[536,116],[516,121]],
    eye: [592, 133, 11, 10], ear: [486, 140, 46, 40, -10], footS: 1.7, pawS: 1.9, nose: [671, 124], whisk: [655, 138], mouth: [652, 152],
    belly: [[560,240],[600,262],[590,330],[562,390],[548,470],[530,500],[520,430],[530,350],[548,280]],
    paws: [[548, 268, -70], [616, 266, -100]], feet: [[468, 594, 1], [514, 594, 1]],
    tail: [[404, 508], [350, 528], [280, 532], [190, 518], [90, 496]] }
};
// a pose's points mapped to the mouse's local frame: origin on the ground under the body, units of the side pose
function mp(po, p) { return [(p[0] - po.a[0]) * po.k, (p[1] - po.a[1]) * po.k]; }
function mps(po, arr) { return arr.map(function (p) { return mp(po, p); }); }

function tailSvg(pts, w0, t, sway) {
  // a tapered tube along the path, with the scale rings of a real mouse tail
  var n = 24, cen = [], i, s = "";
  for (i = 0; i <= n; i++) { var u = i / n, seg = u * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(seg)), k = seg - j;
    var p = [lerp(pts[j][0], pts[j + 1][0], k), lerp(pts[j][1], pts[j + 1][1], k)];
    p[0] += Math.sin(t * 1.6 + u * 3) * sway * u * u; p[1] += Math.cos(t * 1.3 + u * 2.4) * sway * .6 * u * u; cen.push(p); }
  var L = [], R = [];
  for (i = 0; i <= n; i++) { var a = cen[Math.max(0, i - 1)], b = cen[Math.min(n, i + 1)], ang = Math.atan2(b[1] - a[1], b[0] - a[0]), w = w0 * (1 - .82 * i / n) / 2;
    L.push([cen[i][0] - Math.sin(ang) * w, cen[i][1] + Math.cos(ang) * w]); R.push([cen[i][0] + Math.sin(ang) * w, cen[i][1] - Math.cos(ang) * w]); }
  var d = CR(L.concat(R.reverse()), true, .7);
  s += P(d, "url(#mjtail)", 1.4);
  var rings = ""; for (i = 2; i < n; i++) { var a2 = cen[i - 1], b2 = cen[i + 1], an = Math.atan2(b2[1] - a2[1], b2[0] - a2[0]), w2 = w0 * (1 - .82 * i / n) / 2;
    rings += '<path d="M' + f(cen[i][0] - Math.sin(an) * w2) + ' ' + f(cen[i][1] + Math.cos(an) * w2) + ' L' + f(cen[i][0] + Math.sin(an) * w2) + ' ' + f(cen[i][1] - Math.cos(an) * w2) + '" stroke="#5a3a2c" stroke-width=".7" opacity=".55"/>'; }
  return s + clip(d, rings + Ln(cen.map(function (p) { return [p[0] - 1, p[1] - w0 * .18]; }), "#fff", 1.2, ' opacity=".35"'));
}
function pinkHand(x, y, rot, sz) {
  // a mouse forepaw: palm and four slim fingers with tiny claws (the thumb is a nub)
  var s = '<ellipse cx="0" cy="0" rx="5" ry="4" fill="url(#mjpink)" stroke="' + INK + '" stroke-width="1"' + NS + '/>';
  [-36, -12, 12, 36].forEach(function (a, i) { var r = a * Math.PI / 180, L = 7 + (i === 1 || i === 2 ? 1.5 : 0), ex = Math.sin(r) * L, ey = -Math.cos(r) * L;
    s += '<path d="M' + f(ex * .3) + ' ' + f(ey * .3) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#c98278" stroke-width="2.8" stroke-linecap="round"/><path d="M' + f(ex * .3) + ' ' + f(ey * .3) + ' L' + f(ex) + ' ' + f(ey) + '" stroke="#f6c4ba" stroke-width="1.6" stroke-linecap="round"/><circle cx="' + f(ex * 1.08) + '" cy="' + f(ey * 1.08) + '" r=".8" fill="#5a3a2c"/>'; });
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + f(sz) + ')', s);
}
function pinkFoot(x, y, dir, sz) {
  // the long hind foot: heel, sole pads and five toes splayed forward (as in the side photo)
  var s = P(CR([[-14, 0], [-10, -4], [4, -5], [14, -3], [18, 0], [14, 2], [-12, 2]], true), "url(#mjpink)", 1);
  for (var i = 0; i < 5; i++) { var a = (-30 + i * 15) * Math.PI / 180, bx = 15, by = -1 + i * .2; s += '<path d="M' + f(bx) + ' ' + f(by) + ' l' + f(Math.cos(a) * 6) + ' ' + f(Math.sin(a) * 5) + '" stroke="#c98278" stroke-width="2.4" stroke-linecap="round"/><path d="M' + f(bx) + ' ' + f(by) + ' l' + f(Math.cos(a) * 6) + ' ' + f(Math.sin(a) * 5) + '" stroke="#f6c4ba" stroke-width="1.2" stroke-linecap="round"/>'; }
  s += '<circle cx="-2" cy="0" r="1.3" fill="#c98278"/><circle cx="6" cy="-.5" r="1.1" fill="#c98278"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(sz * dir) + ' ' + f(sz) + ')', s);
}
function ear(cx, cy, rx, ry, tilt, t, flick) {
  // the big rounded ear: furred outer rim, translucent pink bowl, inner fold (antihelix), a few veins, back-lit rim
  var w = Math.sin(t * 2.3) * 2 + flick * 10;
  var outer = [], inner = [], i; for (i = 0; i < 24; i++) { var a = i / 24 * Math.PI * 2, r = 1 + .08 * Math.sin(a * 2 + 1); outer.push([Math.cos(a) * rx * r, Math.sin(a) * ry * r]); inner.push([Math.cos(a) * rx * .72 + 2, Math.sin(a) * ry * .74 + 3]); }
  var s = P(CR(outer, true), "url(#mjearO)", 1.6) + P(CR(inner, true), "url(#mjear)", 0);
  s += Ln([[-rx * .1, ry * .6], [-rx * .35, ry * .1], [-rx * .2, -ry * .4], [rx * .15, -ry * .55]], "#b66b61", 2.2, ' opacity=".75"');
  s += Ln([[rx * .1, ry * .5], [rx * .3, 0], [rx * .25, -ry * .3]], "#a35a50", .8, ' opacity=".7"') + Ln([[-rx * .05, ry * .3], [rx * .05, -ry * .15], [-rx * .1, -ry * .45]], "#a35a50", .7, ' opacity=".6"');
  s += '<path d="' + CR(outer.slice(14, 23), false) + '" stroke="#ffd2b8" stroke-width="2" fill="none" opacity=".6"/>';
  s += '<ellipse cx="' + f(-rx * .25) + '" cy="' + f(-ry * .25) + '" rx="' + f(rx * .25) + '" ry="' + f(ry * .14) + '" fill="#fff" opacity=".25" transform="rotate(-30)"/>';
  return G('translate(' + f(cx) + ' ' + f(cy) + ') rotate(' + f(tilt + w) + ')', s);
}
function eye(cx, cy, rx, ry, open, look) {
  // the mouse eye: big, black and glossy, a thin dark lid ring, a soft brown iris glow and two catch-lights
  look = look || [0, 0];
  if (open < .12) return '<path d="M' + f(cx - rx) + ' ' + f(cy) + ' Q' + f(cx) + ' ' + f(cy + ry * .7) + ' ' + f(cx + rx) + ' ' + f(cy) + '" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M' + f(cx - rx * .7) + ' ' + f(cy + 2) + ' l-2 3 M' + f(cx) + ' ' + f(cy + ry * .35) + ' l0 3.5 M' + f(cx + rx * .7) + ' ' + f(cy + 2) + ' l2 3" stroke="' + INK + '" stroke-width="1"/>';
  var s = '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx + 2.5) + '" ry="' + f(ry * open + 2.5) + '" fill="#3a2618"/>' +
    '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry * open) + '" fill="url(#mjeye)"/>' +
    '<ellipse cx="' + f(cx + 2 + look[0] * 2) + '" cy="' + f(cy + 2) + '" rx="' + f(rx * .6) + '" ry="' + f(ry * open * .5) + '" fill="#5a3a26" opacity=".35"/>' +
    '<ellipse cx="' + f(cx - rx * .32 + look[0] * 1.5) + '" cy="' + f(cy - ry * open * .35 + look[1] * 1.5) + '" rx="' + f(rx * .3) + '" ry="' + f(ry * open * .22) + '" fill="#fff" transform="rotate(-25 ' + f(cx) + ' ' + f(cy) + ')"/>' +
    '<circle cx="' + f(cx + rx * .35) + '" cy="' + f(cy + ry * open * .38) + '" r="' + f(rx * .1) + '" fill="#fff" opacity=".8"/>';
  return s;
}
function furStrokes(po, bbox, seed, n, slant, t) {
  // hundreds of short hairs: agouti (dark tip, buff band), longer guard hairs on the back; slanted the way the fur lies
  var s = "", a = slant * Math.PI / 180;
  for (var i = 0; i < n; i++) { var x = lerp(bbox[0], bbox[2], rnd(i * 1.37 + seed)), y = lerp(bbox[1], bbox[3], rnd(i * 2.91 + seed + 7)), L = 6 + rnd(i * 4.1 + seed) * 9, aa = a + (rnd(i * 6.7) - .5) * .5;
    var r = rnd(i * 9.3 + seed), col = r < .45 ? "#3a2819" : r < .75 ? "#c39a66" : r < .9 ? "#8a6744" : "#e9d3ae", w = r < .45 ? .9 : .7;
    s += '<path d="M' + f(x) + ' ' + f(y) + ' q' + f(Math.cos(aa) * L * .5 + 1) + ' ' + f(Math.sin(aa) * L * .5 - 1) + ' ' + f(Math.cos(aa) * L) + ' ' + f(Math.sin(aa) * L) + '" stroke="' + col + '" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity=".8"/>'; }
  return s;
}
function furLeg(a, b, w) {
  // a hind leg stretched in a jump: furred thigh tapering to a thin pink ankle
  var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, m = [a[0] + dx * .45 + nx * 6, a[1] + dy * .45 + ny * 6];
  var pts = [[a[0] + nx * w / 2, a[1] + ny * w / 2], [m[0] + nx * w * .32, m[1] + ny * w * .32], [b[0] + nx * 4, b[1] + ny * 4], [b[0] - nx * 4, b[1] - ny * 4], [m[0] - nx * w * .3, m[1] - ny * w * .3], [a[0] - nx * w / 2, a[1] - ny * w / 2]];
  var d = CR(pts, true, .8);
  return P(d, "#7d6650", 0) + clip(d, '<rect x="' + f(Math.min(a[0], b[0]) - 30) + '" y="' + f(Math.min(a[1], b[1]) - 30) + '" width="' + f(Math.abs(dx) + 60) + '" height="' + f(Math.abs(dy) + 60) + '" fill="url(#mjv)"/>' + furStrokes(null, [Math.min(a[0], b[0]) - 20, Math.min(a[1], b[1]), Math.max(a[0], b[0]) + 20, Math.max(a[1], b[1])], 77, 90, 80, 0) + '<path d="' + CR([[b[0], b[1]], [m[0], m[1]]], false) + '" stroke="#e8a79c" stroke-width="7" opacity=".0"/>') + P(d, "none", 1.6);
}
// o: {pose: side|sit|up|sleep|jump, x, y (ground), s (size: 1 ≈ 60 world px long), dir (1 faces left as traced, -1 right),
//     eyes 0..1, look, chew 0..1, breath, t, rot, stretch (jump), tailSway}
function mouse(o) {
  var t = o.t != null ? o.t : now(), name = o.pose === "sleep" ? "side" : o.pose === "jump" ? "up" : o.pose || "side", po = POSE[name];
  var body = mps(po, po.body), bb = [1e9, 1e9, -1e9, -1e9]; body.forEach(function (p) { bb[0] = Math.min(bb[0], p[0]); bb[1] = Math.min(bb[1], p[1]); bb[2] = Math.max(bb[2], p[0]); bb[3] = Math.max(bb[3], p[1]); });
  var br = 1 + .025 * Math.sin(t * 5.2) * (o.pose === "sleep" ? 1.6 : 1), blink = (t * 1.1 + (o.seed || 0)) % 3.7 < .12 ? .05 : 1, eo = (o.eyes == null ? 1 : o.eyes) * blink;
  if (o.pose === "sleep") eo = 0;
  var s = "", d = CR(body, true, .85);
  // tail first (behind)
  var tail = mps(po, po.tail); if (o.pose === "sleep") tail = [mp(po, [734, 352]), mp(po, [760, 372]), mp(po, [680, 384]), mp(po, [540, 386]), mp(po, [420, 382])];
  if (o.pose === "jump") tail = tail.map(function (p, i) { return [p[0] + i * 6, p[1] + i * 14 * (o.stretch || 1)]; });
  s += tailSvg(tail, 10, t, o.tailSway == null ? 6 : o.tailSway);
  // far-side feet & paws behind the body
  var feet = po.feet.map(function (q) { var p = mp(po, q); return [p[0], p[1], q[2]]; });
  if (o.pose === "jump") feet = feet.map(function (p, i) { return [p[0] - 10 + i * 16, p[1] + 70 * (o.stretch || 1), p[2]]; });
  if (o.pose !== "sleep") s += pinkFoot(feet[0][0] + 4, feet[0][1] - 1, -1, po.footS * .92);
  if (o.pose === "jump") { var hipL = mp(po, [440, 520]), hipR = mp(po, [500, 520]); s += furLeg(hipL, [feet[0][0], feet[0][1] - 4], 40) + furLeg(hipR, [feet[1][0], feet[1][1] - 4], 46); }
  // the body: fur gradient, belly, hair strokes, volume and rim light
  var furG = name === "up" ? "url(#mjfurUp)" : "url(#mjfur)";
  var inner = '<rect x="' + f(bb[0] - 5) + '" y="' + f(bb[1] - 5) + '" width="' + f(bb[2] - bb[0] + 10) + '" height="' + f(bb[3] - bb[1] + 10) + '" fill="' + furG + '"/>';
  inner += P(CR(mps(po, po.belly), true), name === "up" ? "#c9b59c" : "#e8d6b8", 0, ' filter="url(#mjsoft)" opacity=".9"');
  inner += furStrokes(po, bb, name.length * 13, 1300, po.fur, t);
  // the dark dorsal stripe and the muzzle's lighter fur
  if (name !== "up") inner += '<path d="' + CR(body.slice(0, Math.floor(body.length * .1)).concat(body.slice(Math.floor(body.length * .8))), false) + '" stroke="#2e2015" stroke-width="26" fill="none" opacity=".35" filter="url(#mjsoft)"/>';
  inner += '<path d="M' + f(bb[0]) + ' ' + f(bb[3] - 4) + ' H' + f(bb[2]) + '" stroke="#1a0d05" stroke-width="22" opacity=".3" filter="url(#mjsoft)"/>';
  var eyeP = mp(po, po.eye), noseP = mp(po, po.nose);
  inner += '<ellipse cx="' + f(lerp(eyeP[0], noseP[0], .55)) + '" cy="' + f(lerp(eyeP[1], noseP[1], .55) + 4) + '" rx="12" ry="8" fill="#c9a27a" opacity=".55" filter="url(#mjsoft2)"/>';
  inner += '<rect x="' + f(bb[0] - 5) + '" y="' + f(bb[1] - 5) + '" width="' + f(bb[2] - bb[0] + 10) + '" height="' + f(bb[3] - bb[1] + 10) + '" fill="url(#mjv)"/>';
  var HA = { side: [[700, 300], [655, 270], [600, 300], [590, 350]], sit: [[505, 300], [455, 300], [415, 350], [420, 400]], up: [[548, 440], [500, 455], [470, 505], [480, 560]] }[name];
  if (HA) { var ha = mps(po, HA); inner += Ln(ha, "#2a1a10", 2.2, ' opacity=".45"') + Ln(ha.map(function (p) { return [p[0] + 6, p[1] + 4]; }), "#f0d2a6", 3, ' opacity=".35"') + '<path d="' + CR(ha, false) + '" stroke="#1a0d05" stroke-width="30" fill="none" opacity=".16" filter="url(#mjsoft)" transform="translate(-12 6)"/>'; }
  s += clip(d, inner) + '<path d="' + d + '" fill="#000" filter="url(#mjsol)" opacity=".8"/>' + P(d, "none", 1.8);
  // fuzzy edge: little hairs breaking the outline
  var fz = ""; for (var i = 0; i < body.length; i += 1) { var p0 = body[i], p1 = body[(i + 1) % body.length], nx = p1[1] - p0[1], ny = -(p1[0] - p0[0]), nl = Math.hypot(nx, ny) || 1; if (p0[1] > -6) continue; fz += '<path d="M' + f(p0[0]) + ' ' + f(p0[1]) + ' l' + f(-nx / nl * 3 + (rnd(i) - .5) * 2) + ' ' + f(-ny / nl * 3) + '" stroke="#5a4330" stroke-width=".8"/>'; }
  s += fz;
  // near feet and paws
  var paws = po.paws.map(function (q) { var p = mp(po, q); return [p[0], p[1], q[2]]; });
  if (o.pose !== "sleep") s += pinkFoot(feet[1][0], feet[1][1], -1, po.footS);
  var chew = o.chew || 0, cj = chew ? Math.abs(Math.sin(t * 14)) * 1.6 : 0;
  if (o.grain) s += kernel(paws[0][0] - 8, paws[0][1] - 10 - cj, 28, 3.2);
  if (o.pose !== "sleep") paws.forEach(function (p, i) { s += pinkHand(p[0], p[1] - (i ? cj : 0), p[2] + (o.pawRot || 0), po.pawS); });
  // head details
  var ea = po.ear, ec = mp(po, [ea[0], ea[1]]);
  s += ear(ec[0] + (o.pose === "sleep" ? 14 : 0), ec[1] + (o.pose === "sleep" ? 16 : 0), ea[2] * po.k * (o.pose === "sleep" ? .9 : 1), ea[3] * po.k * (o.pose === "sleep" ? .75 : 1), ea[4] + (o.pose === "sleep" ? 35 : 0), t, o.flick || 0);
  s += eye(eyeP[0], eyeP[1], po.eye[2], po.eye[3], eo, o.look);
  // nose, philtrum, mouth, incisors when chewing
  s += '<ellipse cx="' + f(noseP[0]) + '" cy="' + f(noseP[1]) + '" rx="8" ry="6.5" fill="url(#mjpink)" stroke="' + INK + '" stroke-width="1"' + NS + '/><ellipse cx="' + f(noseP[0] + 2) + '" cy="' + f(noseP[1] + 2) + '" rx="2.4" ry="1.6" fill="#6b3a33"/><ellipse cx="' + f(noseP[0] - 1.5) + '" cy="' + f(noseP[1] - 1.5) + '" rx="1.5" ry=".8" fill="#fff" opacity=".7"/>';
  var mo = mp(po, po.mouth);
  s += '<path d="M' + f(noseP[0] + 2) + ' ' + f(noseP[1] + 4) + ' Q' + f(mo[0] - 2) + ' ' + f(mo[1] - 2) + ' ' + f(mo[0] + 3) + ' ' + f(mo[1] + cj) + '" stroke="' + INK + '" stroke-width="1.1" fill="none"/>';
  if (chew) s += '<rect x="' + f(mo[0] - 3) + '" y="' + f(mo[1] - 1 + cj) + '" width="2.6" height="3.6" rx=".6" fill="#f2c46a" stroke="' + INK + '" stroke-width=".5"/>';
  // whisker pads (dots) and whiskers that tremble
  var wr = mp(po, po.whisk), ws = "", fwd = name === "up" ? 1 : -1;
  for (i = 0; i < 4; i++) ws += '<circle cx="' + f(wr[0] + (i % 2) * 3) + '" cy="' + f(wr[1] - 3 + i * 2.2) + '" r=".9" fill="#4a3022"/>';
  for (i = 0; i < 16; i++) { var aw = (-.6 + i * .08) + Math.sin(t * 9 + i) * .04, L = 70 + rnd(i * 3) * 50, cx = wr[0] + fwd * Math.cos(aw) * L * .5, cy = wr[1] + Math.sin(aw) * L * .5 - 5;
    ws += '<path d="M' + f(wr[0]) + ' ' + f(wr[1] - 2 + i * .7) + ' Q' + f(cx) + ' ' + f(cy) + ' ' + f(wr[0] + fwd * Math.cos(aw) * L) + ' ' + f(wr[1] + Math.sin(aw) * L * .8) + '" stroke="' + (i % 3 ? "#f2e8dc" : "#2a1a10") + '" stroke-width="1.1" fill="none" opacity=".85"/>'; }
  s += ws;
  // place it: scale so the side pose's body is ~60 world units long at s = 1 (photo 425 px)
  var sc = (o.s || 1) * 60 / 425, rot = (o.rot || 0) + 0, sy = br * (o.pose === "sleep" ? .86 : 1);
  if (o.pose === "jump") sy *= 1 + .08 * (o.stretch || 0);
  var shadow = o.noShadow ? "" : '<ellipse cx="' + f(o.x) + '" cy="' + f(o.y + 1) + '" rx="' + f(36 * (o.s || 1) * (name === "side" ? 1 : .7) * (o.lift ? Math.max(.4, 1 - o.lift / 60) : 1)) + '" ry="' + f(5 * (o.s || 1)) + '" fill="#000" opacity=".4" filter="url(#mjsoft)"/>';
  return shadow + G('translate(' + f(o.x) + ' ' + f(o.y - (o.lift || 0)) + ') rotate(' + f(rot) + ') scale(' + f(sc * (o.dir || 1)) + ' ' + f(sc * sy) + ')', s) + (o.pose === "sleep" ? zzz(o.x - 16 * (o.s || 1), o.y - 16 * (o.s || 1), t, Math.min(2, o.s || 1)) : "");
}
function zzz(x, y, t, k) { var s = ""; for (var i = 0; i < 3; i++) { var p = (t * .5 + i / 3) % 1; s += '<text x="' + f(x + p * 18 * k) + '" y="' + f(y - p * 34 * k) + '" style="font:800 ' + f(9 * k * (.6 + .6 * p)) + 'px \'Noto Sans\';fill:#fff3d6" opacity="' + f(Math.sin(p * Math.PI)) + '">z</text>'; } return s; }

// ═════════════════ grain ═════════════════
function kernel(x, y, rot, k) {
  // one wheat kernel: plump oval, the crease down the middle, the germ at one end, the brush hairs at the other
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot) + ') scale(' + f(k || 1) + ')',
    '<ellipse rx="5" ry="2.9" fill="url(#mjk)" stroke="#5e3410" stroke-width=".6"/><path d="M-4 .1 Q0 .9 4 .1" stroke="#7a4518" stroke-width=".7" fill="none"/>' +
    '<ellipse cx="-3.8" cy=".5" rx="1.2" ry="1" fill="#9c6a32" opacity=".8"/><path d="M4.6 -.6 l1.6 -.6 M4.7 .3 l1.8 .1 M4.6 1 l1.5 .7" stroke="#e8c486" stroke-width=".4"/><ellipse cx="-1.2" cy="-1.1" rx="2" ry=".7" fill="#fff8e0" opacity=".6"/>');
}
function grainSurface(x0, x1, y, seed, n, t) {
  // the top of the heap: separate kernels piled on the surface (bigger near the front), a few rolling
  var s = ""; for (var i = 0; i < n; i++) { var u = rnd(i * 1.7 + seed), x = lerp(x0 + 2, x1 - 2, u), yy = y - Math.sin(u * Math.PI) * 3 + rnd(i * 3.3 + seed) * 5 - 2; s += kernel(x, yy, rnd(i * 5.1 + seed) * 360, .45 + rnd(i * 2.2) * .12); }
  return s;
}

// ═════════════════ the jar ═════════════════
// o: {x (centre), y (bottom), w, h, level 0..1 (grain height as a share of the body), t, mouse: svg drawn inside, front: true}
function jarShape(x, y, w, h) {
  // the tall canning jar from the photo: rope-embossed base, straight wall, short rounded shoulder, threaded neck, rolled lip
  var hw = w / 2, nw = w * .43, top = y - h, sh = top + h * .1, nk = top + h * .03;
  var out = [[x - hw + 4, y], [x - hw, y - 6], [x - hw, sh + 14], [x - hw + 3, sh + 4], [x - nw - 2, sh - 4], [x - nw, nk], [x - nw - 2, top + 3], [x - nw, top],
    [x + nw, top], [x + nw + 2, top + 3], [x + nw, nk], [x + nw + 2, sh - 4], [x + hw - 3, sh + 4], [x + hw, sh + 14], [x + hw, y - 6], [x + hw - 4, y]];
  return { out: out, d: 'M' + f(x - hw + 4) + ' ' + f(y) + ' Q' + f(x - hw) + ' ' + f(y) + ' ' + f(x - hw) + ' ' + f(y - 8) + ' L' + f(x - hw) + ' ' + f(sh + 16) + ' Q' + f(x - hw) + ' ' + f(sh) + ' ' + f(x - nw - 2) + ' ' + f(sh - 5) + ' L' + f(x - nw) + ' ' + f(top + 4) + ' Q' + f(x - nw) + ' ' + f(top) + ' ' + f(x - nw + 4) + ' ' + f(top) + ' L' + f(x + nw - 4) + ' ' + f(top) + ' Q' + f(x + nw) + ' ' + f(top) + ' ' + f(x + nw) + ' ' + f(top + 4) + ' L' + f(x + nw + 2) + ' ' + f(sh - 5) + ' Q' + f(x + hw) + ' ' + f(sh) + ' ' + f(x + hw) + ' ' + f(sh + 16) + ' L' + f(x + hw) + ' ' + f(y - 8) + ' Q' + f(x + hw) + ' ' + f(y) + ' ' + f(x + hw - 4) + ' ' + f(y) + ' Z',
    inner: 'M' + f(x - hw + 5) + ' ' + f(y - 9) + ' L' + f(x - hw + 5) + ' ' + f(sh + 17) + ' Q' + f(x - hw + 5) + ' ' + f(sh + 5) + ' ' + f(x - nw + 3) + ' ' + f(sh - 1) + ' L' + f(x - nw + 4) + ' ' + f(top - 40) + ' L' + f(x + nw - 4) + ' ' + f(top - 40) + ' L' + f(x + nw - 3) + ' ' + f(sh - 1) + ' Q' + f(x + hw - 5) + ' ' + f(sh + 5) + ' ' + f(x + hw - 5) + ' ' + f(sh + 17) + ' L' + f(x + hw - 5) + ' ' + f(y - 9) + ' Z',
    hw: hw, nw: nw, top: top, sh: sh, base: y - h * .12 };
}
function jarBack(o) {
  // the back half: the far wall's tint and reflections, drawn before the contents
  var J = jarShape(o.x, o.y, o.w, o.h);
  return '<ellipse cx="' + f(o.x + 10) + '" cy="' + f(o.y + 2) + '" rx="' + f(o.w * .75) + '" ry="' + f(o.w * .09) + '" fill="#000" opacity=".55" filter="url(#mjsoft)"/>' +
    P(J.d, "#9ab9b8", 0, ' opacity=".12"') + '<path d="M' + f(o.x - J.hw + 8) + ' ' + f(J.base) + ' Q' + f(o.x) + ' ' + f(J.base - 10) + ' ' + f(o.x + J.hw - 8) + ' ' + f(J.base) + '" stroke="#cfe5e3" stroke-width="1" fill="none" opacity=".35"/>';
}
function jarContents(o) {
  // the grain inside, filled up to level: the kernel pattern, round shading of a cylinder, the heap's top surface
  var J = jarShape(o.x, o.y, o.w, o.h), bodyTop = J.sh + 8, bot = o.y - 7, full = o.level > 1 ? o.level : null;
  var lvY = full ? J.top - (o.level - 1) * 30 : lerp(bot, bodyTop, clamp(o.level));
  var s = '<rect x="' + f(o.x - J.hw) + '" y="' + f(lvY) + '" width="' + f(o.w) + '" height="' + f(bot - lvY + 2) + '" fill="url(#mjgrain)"/>' +
    '<rect x="' + f(o.x - J.hw) + '" y="' + f(lvY) + '" width="' + f(o.w) + '" height="' + f(bot - lvY + 2) + '" fill="url(#mjgrainSh)"/>';
  var top = clip(J.inner, s + grainSurface(o.x - J.hw + 4, o.x + J.hw - 4, lvY + 2, 3, Math.round(o.w * 2.2), o.t));
  if (full) top += '<path d="M' + f(o.x - J.nw - 8) + ' ' + f(J.top + 1) + ' Q' + f(o.x) + ' ' + f(J.top - 26) + ' ' + f(o.x + J.nw + 8) + ' ' + f(J.top + 1) + ' Z" fill="url(#mjgrain)"/>' + grainSurface(o.x - J.nw - 6, o.x + J.nw + 6, J.top - 6, 9, 120, o.t);
  return { svg: top, surface: lvY };
}
function jarFront(o) {
  // the glass in front: the wall's edge thickness, the long highlights, threads, the embossed rope band and base
  var J = jarShape(o.x, o.y, o.w, o.h), x = o.x, t = o.t || 0, s = "";
  s += P(J.d, "url(#mjglass)", 0);
  // the base: thick glass, a darker green-grey edge and a rope pattern of slanted ridges (as on the photo's jar)
  s += clip(J.d, '<rect x="' + f(x - J.hw) + '" y="' + f(J.base) + '" width="' + f(o.w) + '" height="' + f(o.y - J.base) + '" fill="url(#mjglassB)" opacity=".55"/>' +
    (function () { var r = ""; for (var i = 0; i < 22; i++) { var xx = x - J.hw + 4 + i * (o.w - 8) / 21; r += '<path d="M' + f(xx - 3) + ' ' + f(J.base + 6) + ' q3 2 6 0" stroke="#eaf6f5" stroke-width="1.4" fill="none" opacity=".55"/><path d="M' + f(xx - 3) + ' ' + f(J.base + 8) + ' q3 2 6 0" stroke="#45645f" stroke-width=".8" fill="none" opacity=".45"/>'; } return r; })() +
    '<path d="M' + f(x - J.hw) + ' ' + f(J.base) + ' H' + f(x + J.hw) + '" stroke="#e8f4f3" stroke-width="1.2" opacity=".6"/><path d="M' + f(x - J.hw) + ' ' + f(J.base + 13) + ' H' + f(x + J.hw) + '" stroke="#e8f4f3" stroke-width="1" opacity=".45"/>' +
    '<path d="M' + f(x - J.hw + 6) + ' ' + f(o.y - 5) + ' Q' + f(x) + ' ' + f(o.y - 12) + ' ' + f(x + J.hw - 6) + ' ' + f(o.y - 5) + '" stroke="#e8f4f3" stroke-width="1.2" fill="none" opacity=".6"/>');
  // neck threads: two slanted ridges and the lip ring
  for (var k = 0; k < 2; k++) { var ty = J.top + 6 + k * 6; s += '<path d="M' + f(x - J.nw) + ' ' + f(ty + 2) + ' Q' + f(x) + ' ' + f(ty - 2) + ' ' + f(x + J.nw) + ' ' + f(ty + 3) + '" stroke="#e8f6f5" stroke-width="1.8" fill="none" opacity=".7"/><path d="M' + f(x - J.nw) + ' ' + f(ty + 3.5) + ' Q' + f(x) + ' ' + f(ty - .5) + ' ' + f(x + J.nw) + ' ' + f(ty + 4.5) + '" stroke="#486b66" stroke-width=".8" fill="none" opacity=".6"/>'; }
  s += '<ellipse cx="' + f(x) + '" cy="' + f(J.top) + '" rx="' + f(J.nw) + '" ry="3" fill="none" stroke="#e8f6f5" stroke-width="2" opacity=".8"/><ellipse cx="' + f(x) + '" cy="' + f(J.top + .6) + '" rx="' + f(J.nw - 2) + '" ry="2" fill="none" stroke="#4e6e69" stroke-width="1" opacity=".7"/>';
  // the long vertical highlights and the right-side dark refraction
  s += '<path d="M' + f(x - J.hw + 9) + ' ' + f(J.sh + 22) + ' V' + f(J.base - 6) + '" stroke="#fff" stroke-width="5" opacity=".42" stroke-linecap="round"/><path d="M' + f(x - J.hw + 17) + ' ' + f(J.sh + 30) + ' V' + f(J.base - 30) + '" stroke="#fff" stroke-width="1.6" opacity=".35" stroke-linecap="round"/>';
  s += '<path d="M' + f(x + J.hw - 12) + ' ' + f(J.sh + 28) + ' V' + f(J.base - 10) + '" stroke="#fff" stroke-width="2.2" opacity=".28" stroke-linecap="round"/>';
  s += '<path d="M' + f(x - J.nw + 5) + ' ' + f(J.top + 16) + ' Q' + f(x - J.hw + 10) + ' ' + f(J.sh + 2) + ' ' + f(x - J.hw + 9) + ' ' + f(J.sh + 18) + '" stroke="#fff" stroke-width="3" fill="none" opacity=".4"/>';
  // a slow glint that slides down the glass
  var gy = J.sh + ((t * 40) % (o.h * 1.4)); if (gy < J.base) s += '<ellipse cx="' + f(x - J.hw + 9) + '" cy="' + f(gy) + '" rx="3" ry="14" fill="#fff" opacity=".55" filter="url(#mjsoft2)"/>';
  s += P(J.d, "none", 2.2) + P(J.d, "none", 0, ' stroke="#d9efec" stroke-width="1" opacity=".5" transform="translate(1.4 0)"');
  return s;
}
function jar(o) {
  // the whole jar with what's inside; o.inside(surfaceY) returns the svg to put on the grain (the mouse, the steps)
  var c = jarContents(o), J = jarShape(o.x, o.y, o.w, o.h), inside = o.inside ? o.inside(c.surface, J) : "";
  var light = o.light ? '<ellipse cx="' + f(o.x) + '" cy="' + f(c.surface) + '" rx="' + f(o.w * .55) + '" ry="16" fill="url(#mjspot)" opacity=".8"/>' : "";
  return { svg: jarBack(o) + c.svg + light + (o.fullTop ? inside : clip(J.inner, inside)) + jarFront(o), surface: c.surface, J: J };
}

// ═════════════════ the room (dark, one warm spotlight from above) ═════════════════
function room(t, o) {
  o = o || {}; var cx = o.cx || 320, ty = o.table || 300, s = "";
  s += '<rect x="-400" y="-600" width="1440" height="1400" fill="url(#mjwall)"/>';
  // a faint plaster texture on the wall
  for (var i = 0; i < 70; i++) s += '<circle cx="' + f(-300 + rnd(i * 2.1) * 1240) + '" cy="' + f(-500 + rnd(i * 3.7) * 800) + '" r="' + f(1 + rnd(i) * 2) + '" fill="#4a3424" opacity=".25"/>';
  s += '<path d="M' + f(cx - 40) + ' -600 L' + f(cx + 40) + ' -600 L' + f(cx + (o.coneW || 190)) + ' ' + ty + ' L' + f(cx - (o.coneW || 190)) + ' ' + ty + ' Z" fill="url(#mjcone)"/>';
  // the table: plank top with grain lines, a front edge going dark
  s += '<rect x="-400" y="' + ty + '" width="1440" height="40" fill="url(#mjwood)"/><rect x="-400" y="' + (ty + 40) + '" width="1440" height="400" fill="url(#mjwoodF)"/>';
  for (i = 0; i < 26; i++) { var yy = ty + 3 + rnd(i * 4.3) * 34; s += '<path d="M' + f(-400 + rnd(i) * 300) + ' ' + f(yy) + ' Q' + f(300) + ' ' + f(yy + (rnd(i * 2) - .5) * 6) + ' ' + f(1040) + ' ' + f(yy + 2) + '" stroke="#3a220f" stroke-width=".8" fill="none" opacity=".5"/>'; }
  s += '<path d="M-400 ' + (ty + 40) + ' H1040" stroke="#b07a48" stroke-width="1.4" opacity=".6"/>';
  s += '<ellipse cx="' + f(cx) + '" cy="' + f(ty + 18) + '" rx="' + f((o.coneW || 190) * 1.05) + '" ry="26" fill="url(#mjspot)"/>';
  return s;
}
function dust(t, cx, ty, n) { var s = ""; for (var i = 0; i < (n || 26); i++) { var p = (t * (.03 + rnd(i) * .04) + rnd(i * 3)) % 1, x = cx + (rnd(i * 5) - .5) * 260 * (.3 + p) + Math.sin(t * .7 + i) * 8, y = -40 + p * (ty + 40); s += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(.6 + rnd(i * 7) * 1.3) + '" fill="#fff4d8" opacity="' + f(.25 + .5 * Math.sin(p * Math.PI)) + '"/>'; } return s; }
function lid(x, y, k) {
  // the gold screw-cap lying on its side on the table: ribbed skirt, the top face, a highlight
  var s = '<ellipse cx="2" cy="10" rx="30" ry="5" fill="#000" opacity=".5" filter="url(#mjsoft)"/>' +
    '<path d="M-28 -4 L-28 6 Q0 14 28 6 L28 -4 Z" fill="url(#mjlid)" stroke="' + INK + '" stroke-width="1.4"/>';
  for (var i = 0; i < 18; i++) { var xx = -26 + i * 3.06; s += '<path d="M' + f(xx) + ' ' + f(-2 + Math.abs(xx) * .03) + ' V' + f(6 + 3 * (1 - Math.abs(xx) / 28)) + '" stroke="#6e5019" stroke-width=".7" opacity=".6"/>'; }
  s += '<ellipse cx="0" cy="-4" rx="28" ry="7" fill="#e9c871" stroke="' + INK + '" stroke-width="1.4"/><ellipse cx="0" cy="-4" rx="22" ry="5" fill="none" stroke="#a7802e" stroke-width="1"/><ellipse cx="-8" cy="-6" rx="10" ry="2" fill="#fff" opacity=".5"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k || 1) + ')', s);
}
// a few kernels spilt on the table round the jar
function spill(x0, x1, y, seed, n) { var s = ""; for (var i = 0; i < n; i++) s += kernel(lerp(x0, x1, rnd(i * 3.3 + seed)), y + rnd(i * 1.9 + seed) * 10, rnd(i * 7.7) * 360, .5); return s; }

// ═════════════════ the human side ═════════════════
function note(x, y, rot, lines, t, o) {
  // a sticky note: square paper with a soft gradient, a strip of tape, the curled lower corner and its shadow, handwriting
  o = o || {}; var w = o.w || 92, h = o.h || 70, sw = Math.sin(t * 2.4 + x) * 4;
  var s = '<path d="M' + f(-w / 2 + 3) + ' ' + f(-h / 2 + 5) + ' H' + f(w / 2 + 3) + ' V' + f(h / 2 - 6) + ' Q' + f(w / 2) + ' ' + f(h / 2 + 4) + ' ' + f(w / 2 - 14) + ' ' + f(h / 2 + 5) + ' H' + f(-w / 2 + 3) + ' Z" fill="#000" opacity=".35" filter="url(#mjsoft)"/>' +
    '<path d="M' + f(-w / 2) + ' ' + f(-h / 2) + ' H' + f(w / 2) + ' V' + f(h / 2 - 12) + ' Q' + f(w / 2 - 4) + ' ' + f(h / 2 - 2) + ' ' + f(w / 2 - 16) + ' ' + f(h / 2) + ' H' + f(-w / 2) + ' Z" fill="url(#mjnote)" stroke="#8a7420" stroke-width="1"/>' +
    '<path d="M' + f(w / 2) + ' ' + f(h / 2 - 12) + ' Q' + f(w / 2 - 9) + ' ' + f(h / 2 - 10) + ' ' + f(w / 2 - 16) + ' ' + f(h / 2) + '" fill="#e2c54a" stroke="#8a7420" stroke-width=".8"/>' +
    '<rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + w + '" height="8" fill="#e8cf4e" opacity=".55"/>' +
    '<rect x="-17" y="' + f(-h / 2 - 7) + '" width="34" height="12" fill="url(#mjtape)" transform="rotate(-4)"/>';
  lines.forEach(function (L, i) { s += '<text x="0" y="' + f(-h / 2 + 30 + i * 22) + '" text-anchor="middle" style="font:800 ' + (o.fs || 15) + 'px \'Noto Sans Arabic\';fill:' + (i ? "#7a3a1e" : "#2a1a10") + '">' + L + '</text>'; });
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot + sw) + ')', s);
}
function calendar(x, y, k, label, num, flip, t) {
  // a tear-off wall calendar: the dark board, two rings, the red month band, the big number; flip 0..1 tears the page
  var s = '<rect x="-46" y="-56" width="96" height="124" rx="4" fill="#000" opacity=".4" filter="url(#mjsoft)"/>' +
    '<rect x="-48" y="-60" width="96" height="120" rx="5" fill="#3b2a1e" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<rect x="-42" y="-50" width="84" height="104" fill="url(#mjpage)" stroke="' + INK + '" stroke-width="1"/>' +
    '<rect x="-42" y="-50" width="84" height="24" fill="#c0392b"/><rect x="-42" y="-50" width="84" height="5" fill="#e25b4c"/>' +
    '<text x="0" y="-33" text-anchor="middle" style="font:800 13px \'Noto Sans Arabic\';fill:#fff">' + label + '</text>' +
    '<text x="0" y="34" text-anchor="middle" style="font:900 50px \'Noto Sans Arabic\';fill:#2a1a10">' + num + '</text>';
  for (var i = 0; i < 4; i++) s += '<path d="M-36 ' + (44 + i * 0) + ' H36" stroke="#cfc3ad" stroke-width=".8"/>';
  if (flip > 0) { var a = flip * 110, op = 1 - clamp((flip - .7) / .3);
    s += G('translate(0 -50) rotate(' + f(-a * .2) + ') scale(1 ' + f(Math.cos(a * Math.PI / 180)) + ')', '<rect x="-42" y="0" width="84" height="104" fill="#f6f0e2" stroke="' + INK + '" stroke-width="1"/><rect x="-42" y="0" width="84" height="104" fill="#000" opacity="' + f(flip * .25) + '"/>', op); }
  s += '<rect x="-24" y="-66" width="6" height="16" rx="3" fill="#c9cfd4" stroke="' + INK + '" stroke-width="1"/><rect x="18" y="-66" width="6" height="16" rx="3" fill="#c9cfd4" stroke="' + INK + '" stroke-width="1"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k || 1) + ')', s);
}
function phoneSmall(x, y, k, glow, t) {
  // a phone in landscape-less portrait seen from the front: black rim, lit screen with a scrolling feed
  var s = '<rect x="-14" y="-26" width="28" height="52" rx="5" fill="#15171d" stroke="' + INK + '" stroke-width="1.2"/><rect x="-12" y="-23" width="24" height="46" rx="3" fill="url(#mjscreen)"/>';
  var off = (t * 18) % 16; for (var i = 0; i < 4; i++) s += '<rect x="-10" y="' + f(-21 + i * 16 - off) + '" width="20" height="12" rx="2" fill="#fff" opacity=".55"/>';
  s += '<rect x="-4" y="-22" width="8" height="2" rx="1" fill="#15171d"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k || 1) + ')', '<ellipse cx="0" cy="0" rx="40" ry="50" fill="#9fd0ff" opacity="' + f(.18 * (glow || 1)) + '" filter="url(#mjsoft)"/>' + clip('M-12 -23 h24 v46 h-24 Z', '') + s);
}
function book(x, y, w, h, col, colD, t) {
  // a hardcover book lying flat: the cover's top face, the spine with its bands, the block of page edges
  var s = '<rect x="' + f(x - w / 2 + 3) + '" y="' + f(y + 2) + '" width="' + w + '" height="5" fill="#000" opacity=".4" filter="url(#mjsoft2)"/>' +
    '<rect x="' + f(x - w / 2) + '" y="' + f(y - h) + '" width="' + w + '" height="' + h + '" rx="1.5" fill="' + col + '" stroke="' + INK + '" stroke-width="1.3"/>' +
    '<rect x="' + f(x - w / 2 + 3) + '" y="' + f(y - h + 2) + '" width="' + f(w - 6) + '" height="' + f(h - 4) + '" fill="#f3ead6"/>';
  for (var i = 0; i < 4; i++) s += '<path d="M' + f(x - w / 2 + 3) + ' ' + f(y - h + 3 + i * (h - 6) / 3) + ' H' + f(x + w / 2 - 3) + '" stroke="#cbbf9f" stroke-width=".5"/>';
  s += '<rect x="' + f(x - w / 2) + '" y="' + f(y - h) + '" width="' + f(w * .2) + '" height="' + h + '" fill="' + colD + '" stroke="' + INK + '" stroke-width="1"/><path d="M' + f(x - w / 2 + 2) + ' ' + f(y - h + 2) + ' V' + f(y - 2) + '" stroke="#fff" stroke-width="1" opacity=".3"/>';
  s += '<rect x="' + f(x - w / 2) + '" y="' + f(y - h) + '" width="' + w + '" height="' + h + '" fill="url(#mjv)" opacity=".7"/>';
  return s;
}
function steps(xL, y0, n, k, t) {
  // the small steps: books, a dumbbell plate, a notebook, stacked as a stair inside the jar
  var cols = [["#2f6f8f", "#1f4b62"], ["#a8432c", "#74291a"], ["#567a3a", "#3a5426"], ["#c08a2e", "#8a5f17"], ["#6a4a8a", "#47305e"]], s = "";
  for (var i = 0; i < n; i++) { var kk = clamp(k * n - i), yy = y0 - i * 14; if (kk <= 0) break; var c = cols[i % cols.length], ph = i % 8, zx = ph < 4 ? ph : 8 - ph; s += G('translate(0 ' + f((1 - ease(kk)) * -40) + ')', book(xL + 26 + zx * 18, yy, 46, 13, c[0], c[1], t), ease(kk)); }
  return s;
}
function stepTop(xL, y0, i) { var ph = i % 8, zx = ph < 4 ? ph : 8 - ph; return [xL + 26 + zx * 18, y0 - i * 14 - 13]; }

window.MJ = { DEFS: DEFS, mouse: mouse, jar: jar, jarShape: jarShape, room: room, dust: dust, lid: lid, spill: spill, kernel: kernel, note: note,
  calendar: calendar, phoneSmall: phoneSmall, book: book, steps: steps, stepTop: stepTop, zzz: zzz, f: f, clamp: clamp, lerp: lerp, ease: ease, rnd: rnd, CR: CR, G: G };
return window.MJ;
})();
