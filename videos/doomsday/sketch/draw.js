/* «أفنجرز دومزداي» — the episode's own drawings, in the «اسكتش» hand after «الولادة»: solid fills with volume (light top-left,
   shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side, real shapes from reference
   photos (refs/SOURCES.md): the Infinity Gauntlet traced from a photo of a real replica (img/gauntlet1.jpg), Iron Man's
   helmet from a real figure (img/ironman_figures.jpg), Doom's forged mask from a real hammered metal mask
   (img/metal_face_mask.jpg) and a green hooded cloak (img/green_cloak.jpg), plate armour (img/armor_plates.jpg), Captain
   America's shield (img/capshield_cosplay.jpg), a cinema hall (img/cinema.jpg, img/cinema_seats.jpg), a wooden crib
   (img/crib.jpg), a convention hall crowd (img/hall_audience.jpg).
   Characters are our own drawings in the channel's hand, not copies of film frames or of the source video.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var DS = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var RED = "#c2281f", REDD = "#7a1410", REDL = "#ec5a45", GOLD = "#d9a83c", GOLDD = "#94661c", GOLDL = "#f7dc8a",
    STEEL = "#9aa3a4", STEELD = "#5d6566", STEELL = "#dfe4e2", DGREEN = "#2f6b3a", DGREEND = "#173d20", DGREENL = "#5f9b5e",
    GLOW = "#bff4ff", GLOWG = "#7dff8a", SKIN = "#eec1a3";
var DEFS = '<defs><pattern id="dsh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="dshf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="dsv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="dss" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="dsin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  // metals: candy red, gold, Doom's forged steel, chrome
  '<linearGradient id="dsred" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f06a52"/><stop offset=".28" stop-color="#cf2c20"/><stop offset=".62" stop-color="#9a1a12"/><stop offset=".8" stop-color="#5e0d0a"/><stop offset="1" stop-color="#a3241a"/></linearGradient>' +
  '<linearGradient id="dsgold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe7a6"/><stop offset=".3" stop-color="#e2b14a"/><stop offset=".55" stop-color="#b07d26"/><stop offset=".78" stop-color="#7c5414"/><stop offset="1" stop-color="#c79a3c"/></linearGradient>' +
  '<linearGradient id="dsgoldv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8de94"/><stop offset=".45" stop-color="#d29f3e"/><stop offset=".7" stop-color="#8e6219"/><stop offset="1" stop-color="#c39338"/></linearGradient>' +
  '<linearGradient id="dssteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9eeea"/><stop offset=".3" stop-color="#a9b2b0"/><stop offset=".6" stop-color="#6e7776"/><stop offset=".82" stop-color="#454c4c"/><stop offset="1" stop-color="#7f8988"/></linearGradient>' +
  '<linearGradient id="dssteelv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe5e2"/><stop offset=".4" stop-color="#9aa3a1"/><stop offset=".75" stop-color="#5a6262"/><stop offset="1" stop-color="#8b9493"/></linearGradient>' +
  '<linearGradient id="dsbronze" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d488"/><stop offset=".35" stop-color="#d09a45"/><stop offset=".65" stop-color="#99652a"/><stop offset="1" stop-color="#5f3a17"/></linearGradient>' +
  '<linearGradient id="dscloak" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4d8a52"/><stop offset=".35" stop-color="#2f6b3a"/><stop offset=".7" stop-color="#1d4826"/><stop offset="1" stop-color="#11301a"/></linearGradient>' +
  '<linearGradient id="dscloakv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7d45"/><stop offset="1" stop-color="#173d20"/></linearGradient>' +
  '<radialGradient id="dshood" cx=".5" cy=".55" r=".55"><stop offset=".55" stop-color="#050805"/><stop offset=".85" stop-color="#0f2414"/><stop offset="1" stop-color="#1d4826"/></radialGradient>' +
  '<radialGradient id="dsglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#d8fbff"/><stop offset=".65" stop-color="#7fdcf2" stop-opacity=".55"/><stop offset="1" stop-color="#7fdcf2" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="dsglowg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f4fff2"/><stop offset=".3" stop-color="#a8ff9e"/><stop offset=".65" stop-color="#3fd45a" stop-opacity=".5"/><stop offset="1" stop-color="#3fd45a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="dsglowo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe8"/><stop offset=".3" stop-color="#ffd76a"/><stop offset=".65" stop-color="#ff9a2a" stop-opacity=".5"/><stop offset="1" stop-color="#ff9a2a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="dsglowb" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f2fbff"/><stop offset=".28" stop-color="#8fd2ff"/><stop offset=".6" stop-color="#2f7fe0" stop-opacity=".5"/><stop offset="1" stop-color="#2f7fe0" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="dssoot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#1a120c" stop-opacity=".65"/><stop offset="1" stop-color="#1a120c" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="dsgem" cx=".38" cy=".32" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".18" stop-color="#fff" stop-opacity=".25"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>' +
  '<linearGradient id="dsscreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdf6e0"/><stop offset="1" stop-color="#e8d9b0"/></linearGradient>' +
  '<linearGradient id="dsseat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9584a"/><stop offset=".55" stop-color="#a7302a"/><stop offset="1" stop-color="#5c1612"/></linearGradient>' +
  '<linearGradient id="dsbeam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff6d6" stop-opacity=".0"/><stop offset=".3" stop-color="#fff6d6" stop-opacity=".35"/><stop offset="1" stop-color="#fff6d6" stop-opacity=".05"/></linearGradient>' +
  '<linearGradient id="dswood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0cf9c"/><stop offset=".5" stop-color="#d7a868"/><stop offset="1" stop-color="#a77840"/></linearGradient>' +
  '<linearGradient id="dsglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<radialGradient id="dsspace" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#3a2a5c"/><stop offset=".6" stop-color="#1d1733"/><stop offset="1" stop-color="#0c0a16"/></radialGradient>' +
  '<filter id="dssol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="dssoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="dsbl6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>' +
  '<filter id="dsbl14" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="14"/></filter>' +
  '<filter id="dsblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function P(pts, closed) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + (closed ? " Z" : ""); }
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function poly(pts, fill, sw, ex) { return '<path d="' + P(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function seg(pts, col, w, ex) { return '<path d="' + P(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner, straight) { var id = "dsc" + (++CID); return '<clipPath id="' + id + '"><path d="' + (straight ? P(pts, true) : CR(pts, true)) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "dsc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#dsh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id, straight) { var d = straight ? P(pts, true) : CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'dsv') + ')" stroke="none"/>' + (id === 'dsin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#dssol)"/>'); }
function solid(pts, fill, sw, id, straight) { var d = straight ? P(pts, true) : CR(pts, true); return '<path d="' + d + '" fill="' + fill + '"/>' + vol(pts, id, straight) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function mirrorX(pts) { return pts.map(function (p) { return [-p[0], p[1]]; }).reverse(); }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function glowDot(x, y, r, id, op) { return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#' + (id || 'dsglow') + ')"' + (op != null ? ' opacity="' + op + '"' : '') + '/>'; }
function rivet(x, y, r) { r = r || 4; return '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="url(#dssteel)" stroke="' + INK + '" stroke-width="1.1"/><circle cx="' + f(x - r * .3) + '" cy="' + f(y - r * .35) + '" r="' + f(r * .3) + '" fill="#fff" opacity=".8"/>'; }
function scratches(seed, n, box, col, op) { var o = ""; for (var i = 0; i < n; i++) { var x = lerp(box[0], box[2], rnd(seed + i)), y = lerp(box[1], box[3], rnd(seed + i * 3.1)), a = (rnd(seed + i * 7.7) - .5) * 1.4, L = 6 + rnd(seed + i * 2.3) * 22;
  o += '<path d="M' + f(x) + ' ' + f(y) + ' l' + f(Math.cos(a) * L) + ' ' + f(Math.sin(a) * L) + '" stroke="' + (col || '#fff') + '" stroke-width="' + f(.7 + rnd(seed + i) * .9) + '" opacity="' + f((op || .7) * (.5 + rnd(seed + i * 5) * .5)) + '" stroke-linecap="round"/>'; } return o; }
function sparks(cx, cy, n, R, seed, t) { var o = ""; for (var i = 0; i < n; i++) { var a = rnd(seed + i) * 6.283, u = (t * (.6 + rnd(seed + i * 3) * .8) + rnd(seed + i * 9)) % 1, r = R * u, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r + u * u * R * .5;
  o += '<path d="M' + f(x) + ' ' + f(y) + ' l' + f(Math.cos(a) * 6) + ' ' + f(Math.sin(a) * 6 + 3) + '" stroke="#ffd36a" stroke-width="2.2" stroke-linecap="round" opacity="' + f(1 - u) + '"/>'; } return o; }
function txt(x, y, s, size, col, weight, anchor, fam, ex) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || 'middle') + '" style="font:' + (weight || 800) + ' ' + size + 'px ' + (fam || "'Noto Sans Arabic'") + ';fill:' + col + '"' + (ex || '') + '>' + s + '</text>'; }

/* ══ Iron Man's helmet, front, from the real figure (img/ironman_figures.jpg): red shell over a gold faceplate whose
   forehead stripe runs up to the crown; slanted eye slits, cheek seams, the mouth line and the split chin; ear discs on the
   shell; collar plates under it. o.damage 0..1: scratches, soot, dents and a crack across the plate (the end of Endgame);
   o.glow: eye light; o.smoke: rising smoke. Local units: about 330 wide, 420 tall, centre at the nose. ══ */
var HSHELL = [[0, -212], [70, -204], [128, -168], [160, -104], [170, -30], [166, 46], [150, 112], [118, 168], [72, 204], [0, 220], [-72, 204], [-118, 168], [-150, 112], [-166, 46], [-170, -30], [-160, -104], [-128, -168], [-70, -204]];
var HPLATE = [[-30, -206], [30, -206], [44, -150], [70, -112], [120, -84], [134, -30], [130, 34], [116, 98], [88, 150], [48, 188], [0, 200], [-48, 188], [-88, 150], [-116, 98], [-130, 34], [-134, -30], [-120, -84], [-70, -112], [-44, -150]];
var HEYE = [[-112, -40], [-40, -22], [-36, -6], [-46, -2], [-104, -16]];
function helmet(x, y, s, o) {
  o = o || {}; var t = now(), dmg = o.damage || 0, g = o.glow == null ? 1 : o.glow, out = "";
  // collar plates under the helmet
  var col = [[-150, 150], [-70, 222], [0, 236], [70, 222], [150, 150], [178, 236], [120, 290], [0, 310], [-120, 290], [-178, 236]];
  if (o.collar !== false) out += solid(col, "url(#dsred)", 2.4) + line([[-150, 196], [-60, 262], [0, 272], [60, 262], [150, 196]], REDD, 2) + line([[-120, 230], [-40, 286]], "#fff", 1.4, ' opacity=".35"') + line([[40, 286], [120, 230]], REDD, 1.4);
  if (o.collar !== false) for (var i = -2; i <= 2; i++) out += rivet(i * 52, 290 - Math.abs(i) * 14, 3.5);
  // the shell
  out += solid(HSHELL, "url(#dsred)", 2.6);
  out += line([[-150, -110], [-162, -20], [-156, 70], [-132, 140]], "#ffb3a6", 3, ' opacity=".45"');               // rim light, left
  out += hatchBand([[150, -90], [164, 0], [150, 110], [110, 170]], 16, .8);
  // ear discs with their rings
  [-1, 1].forEach(function (sd) { var ex = sd * 154, ey = 18; out += ell(ex, ey, 18, 40, "url(#dsred)", 2) + ell(ex, ey, 10, 28, "none", 1.4) + ell(ex - sd * 2, ey - 8, 4, 10, "#fff", 0, ' opacity=".45"'); });
  // shell panel seams following the plate
  out += line([[-44, -196], [-60, -150], [-86, -122], [-136, -96]], REDD, 1.6) + line([[44, -196], [60, -150], [86, -122], [136, -96]], REDD, 1.6);
  out += line([[-146, -60], [-150, 20], [-140, 92], [-112, 150]], REDD, 1.4) + line([[146, -60], [150, 20], [140, 92], [112, 150]], REDD, 1.4);
  out += '<path d="' + CR([[-30, -200], [-90, -190], [-128, -160]], false) + '" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>';
  // the gold faceplate
  out += solid(HPLATE, "url(#dsgold)", 2.6);
  out += clipTo(HPLATE, '<path d="' + CR([[-34, -200], [-40, -140], [-80, -100], [-122, -70], [-128, 20], [-110, 96], [-60, 160]], false) + '" stroke="#fff6cc" stroke-width="7" fill="none" opacity=".55" filter="url(#dssoft)"/>' + hatchBand([[110, -60], [124, 20], [110, 100], [70, 160]], 18, .7) + scratches(11, 18, [-120, -190, 120, 190], "#fff8dc", .5));
  // forehead stripe edges and the brow ridge
  out += line([[-30, -204], [-22, -120], [0, -100], [22, -120], [30, -204]], GOLDD, 1.6) + line([[-118, -74], [-70, -96], [-20, -86], [0, -76], [20, -86], [70, -96], [118, -74]], GOLDD, 2);
  // nose ridge and cheekbones
  out += line([[0, -76], [-4, -20], [0, 40]], GOLDD, 1.4) + line([[-6, -60], [-10, 30]], "#fff6cc", 2, ' opacity=".6"');
  out += line([[-128, 4], [-92, 40], [-70, 96], [-46, 150]], GOLDD, 1.8) + line([[128, 4], [92, 40], [70, 96], [46, 150]], GOLDD, 1.8);
  out += line([[-120, 20], [-86, 54]], "#fff6cc", 2.2, ' opacity=".55"');
  // mouth line and split chin
  out += line([[-54, 124], [-20, 116], [20, 116], [54, 124]], INK, 2.4) + line([[-40, 132], [40, 132]], GOLDD, 1.2);
  out += line([[0, 150], [0, 198]], GOLDD, 1.6) + line([[-40, 162], [0, 176], [40, 162]], GOLDD, 1.4);
  // eye slits, lit from inside
  [1, -1].forEach(function (sd) {
    var e = sd > 0 ? HEYE : mirrorX(HEYE);
    out += poly(e, "#1b1410", 2.2);
    if (g > 0) { var cx = sd * -74, cy = -20; out += G('', glowDot(cx, cy, 70, 'dsglow', (.55 * g).toFixed(2))) + poly(e, "#eafcff", 0, ' opacity="' + f(.95 * g) + '"') + line([[cx - 26, cy - 4], [cx + 22, cy + 4]], "#fff", 3, ' opacity="' + f(g) + '"'); }
  });
  // damage: dents, scorch, scratches, the crack
  if (dmg > 0) {
    out += clipTo(HSHELL, '<ellipse cx="86" cy="-128" rx="70" ry="54" fill="url(#dssoot)" opacity="' + f(dmg) + '"/><ellipse cx="-100" cy="120" rx="80" ry="60" fill="url(#dssoot)" opacity="' + f(.8 * dmg) + '"/>' +
      scratches(31, Math.round(60 * dmg), [-160, -200, 160, 200], "#fff", .65) + scratches(77, Math.round(30 * dmg), [-160, -200, 160, 200], "#2a0c08", .6));
    var crack = [[150, -150], [104, -118], [96, -86], [56, -60], [48, -28], [16, -10], [10, 30], [-24, 52], [-30, 86]];
    out += seg(crack, "#fff", 4.2, ' opacity=".55"') + seg(crack, INK, 2) + seg([[96, -86], [128, -64], [140, -40]], INK, 1.4) + seg([[16, -10], [-20, -30]], INK, 1.2) + seg([[48, -28], [70, 0]], INK, 1.2);
    out += ell(-96, -150, 26, 14, "url(#dsin)", 0) + line([[-118, -152], [-76, -146]], "#ffb3a6", 1.4, ' opacity=".7"');
  }
  if (o.smoke) for (var k = 0; k < 7; k++) { var u = (t * .18 + k / 7) % 1, sx = 120 + Math.sin(u * 6 + k) * 30 - k * 8, sy = -150 - u * 260;
    out += '<circle cx="' + f(sx) + '" cy="' + f(sy) + '" r="' + f(18 + u * 46) + '" fill="#8b8580" opacity="' + f(.32 * (1 - u)) + '" filter="url(#dsbl6)"/>'; }
  if (o.sparks) out += sparks(110, -100, 14, 90, 3, t);
  return place(x, y, s, out);
}

/* ══ Doom's mask, from a real hand-hammered metal mask (img/metal_face_mask.jpg): a forged steel face, narrow eye cuts under
   heavy brows, a straight nose ridge, a slot of a mouth with the grille below, rivets along the edge, hammer dents all over;
   deep in a green hood (img/green_cloak.jpg) with the hood's folds and its dark inside. o.hood, o.glow (green eyes). ══ */
var MASK = [[0, -196], [70, -190], [118, -164], [132, -110], [134, -40], [126, 30], [110, 92], [84, 146], [46, 186], [0, 200], [-46, 186], [-84, 146], [-110, 92], [-126, 30], [-134, -40], [-132, -110], [-118, -164], [-70, -190]];
var MEYE = [[-104, -46], [-74, -60], [-34, -52], [-26, -38], [-60, -34], [-98, -36]];
var HOOD = [[0, -330], [110, -312], [196, -240], [236, -130], [250, 10], [262, 170], [300, 330], [-300, 330], [-262, 170], [-250, 10], [-236, -130], [-196, -240], [-110, -312]];
var HOODIN = [[0, -268], [90, -252], [156, -196], [186, -110], [192, 0], [184, 120], [150, 236], [0, 270], [-150, 236], [-184, 120], [-192, 0], [-186, -110], [-156, -196], [-90, -252]];
function doomMask(x, y, s, o) {
  o = o || {}; var t = now(), g = o.glow == null ? 1 : o.glow, out = "";
  if (o.hood !== false) {
    out += solid(HOOD, "url(#dscloak)", 2.6);
    // folds of the hood: long soft ridges with shade between them
    [[-210, -200, -260, 120, -250, 320], [-150, -280, -200, 40, -200, 320], [210, -200, 252, 120, 240, 320], [150, -280, 214, 40, 210, 320]].forEach(function (q, i) {
      out += line([[q[0], q[1]], [q[2], q[3]], [q[4], q[5]]], i % 2 ? "#6fae6c" : DGREEND, i % 2 ? 2.4 : 3, ' opacity=".8"'); });
    out += hatchBand([[200, -220], [242, -60], [256, 140], [290, 320]], 30, .8);
    out += line([[-120, -300], [-200, -230], [-236, -120]], "#9fd19a", 3, ' opacity=".5"');
    out += shape(HOODIN, "url(#dshood)", 2.2);
  }
  // the mask
  out += solid(MASK, "url(#dssteel)", 2.6);
  // hammer dents: small facets, light on their upper-left, shade on the lower-right
  var dents = "";
  for (var i = 0; i < 90; i++) { var dx = (rnd(i * 1.3) - .5) * 240, dy = (rnd(i * 2.9) - .5) * 360, r = 5 + rnd(i * 4.1) * 9, a = rnd(i * 5.5) * 180;
    dents += '<ellipse cx="' + f(dx) + '" cy="' + f(dy) + '" rx="' + f(r) + '" ry="' + f(r * .7) + '" transform="rotate(' + f(a) + ' ' + f(dx) + ' ' + f(dy) + ')" fill="#2a2f30" opacity=".16"/><ellipse cx="' + f(dx - r * .3) + '" cy="' + f(dy - r * .3) + '" rx="' + f(r * .55) + '" ry="' + f(r * .35) + '" fill="#fff" opacity=".22"/>'; }
  out += clipTo(MASK, dents + hatchBand([[112, -120], [124, 0], [100, 110], [60, 170]], 22, .8) + '<path d="' + CR([[-118, -150], [-128, -40], [-116, 60]], false) + '" stroke="#fff" stroke-width="8" fill="none" opacity=".45" filter="url(#dssoft)"/>');
  // brows: heavy forged ridges
  [1, -1].forEach(function (sd) { var b = [[-124 * sd, -80], [-70 * sd, -96], [-22 * sd, -82], [-14 * sd, -66], [-70 * sd, -74], [-120 * sd, -62]];
    out += solid(sd > 0 ? b : b.slice().reverse(), "url(#dssteelv)", 1.8, null); });
  out += line([[-120, -64], [-72, -76], [-18, -66]], "#2a2f30", 1.4, ' opacity=".6"') + line([[120, -64], [72, -76], [18, -66]], "#2a2f30", 1.4, ' opacity=".6"');
  // eye cuts
  [1, -1].forEach(function (sd) { var e = sd > 0 ? MEYE : mirrorX(MEYE); out += poly(e, "#070a07", 2); if (g > 0) { var cx = -66 * sd, cy = -46; out += glowDot(cx, cy, 46, 'dsglowg', (.7 * g).toFixed(2)) + ell(cx, cy, 13, 5, "#d6ffcf", 0, ' opacity="' + f(g) + '"'); } });
  // nose ridge, cheek ridges
  out += solid([[-10, -66], [10, -66], [18, 28], [12, 44], [-12, 44], [-18, 28]], "url(#dssteelv)", 1.6, null, true);
  out += line([[-6, -60], [-10, 30]], "#fff", 2, ' opacity=".7"');
  out += line([[-112, 0], [-70, 40], [-56, 100]], "#2a2f30", 1.6, ' opacity=".55"') + line([[112, 0], [70, 40], [56, 100]], "#2a2f30", 1.6, ' opacity=".55"');
  // mouth slot and the grille under it
  out += poly([[-58, 92], [58, 92], [54, 102], [-54, 102]], "#070a07", 1.8);
  for (var j = -4; j <= 4; j++) out += seg([[j * 11, 112], [j * 10, 158]], "#1f2424", 3.2) + seg([[j * 11 - 2, 112], [j * 10 - 2, 156]], "#e6ecea", 1, ' opacity=".55"');
  out += seg([[-52, 110], [52, 110]], INK, 1.6) + seg([[-46, 160], [46, 160]], INK, 1.6);
  // band rivets along the edge
  for (var k = 0; k < 16; k++) { var p = MASK[k % MASK.length], q = MASK[(k + 1) % MASK.length], rx = lerp(p[0], q[0], .5) * .9, ry = lerp(p[1], q[1], .5) * .92; out += rivet(rx, ry, 4.2); }
  out += line([[-118, -152], [-70, -178], [0, -184], [70, -178], [118, -152]], "#2a2f30", 1.4, ' opacity=".6"');
  if (o.lightning) out += bolts(t, 9, 300);
  return place(x, y, s, out);
}
function bolts(t, seed, R) { var o = ""; for (var b = 0; b < 4; b++) { var a0 = rnd(seed + b + Math.floor(t * 3)) * 6.283, pts = [], r = R * .55;
  for (var i = 0; i < 7; i++) { var a = a0 + (rnd(seed + b * 7 + i + Math.floor(t * 6)) - .5) * .35; pts.push([Math.cos(a) * r, Math.sin(a) * r]); r += R * .09; }
  o += seg(pts, "#9dff9a", 5, ' opacity=".45" filter="url(#dssoft)"') + seg(pts, "#e9ffe6", 1.8); } return o; }

/* the split face for the hook: Iron Man's plate on the left half, Doom's mask on the right, a jagged break between them */
function splitFace(x, y, s, o) {
  o = o || {}; var k = o.k == null ? 1 : o.k, jag = [[6, -330], [-8, -220], [14, -150], [-10, -80], [12, -10], [-12, 60], [10, 140], [-8, 220], [8, 330]];
  var L = [[-400, -400]].concat(jag.map(function (p) { return [p[0] - (1 - k) * 0, p[1]]; })).concat([[-400, 400]]), Rr = [[400, -400]].concat(jag).concat([[400, 400]]);
  var out = clipTo(L, helmet(-6, -6, 1.12, { damage: .45, glow: 1, collar: false }), true) + clipTo(Rr, doomMask(6, 4, 1.05, { glow: 1 }), true);
  out += seg(jag, "#e9ffe6", 7, ' opacity=".5" filter="url(#dssoft)"') + seg(jag, INK, 2.6);
  out += sparks(0, 0, 16, 160, 5, now());
  return place(x, y, s, out);
}

/* ══ The Infinity Gauntlet, traced from a photo of a real replica (img/gauntlet1.jpg, refs/trace/gauntlet_grid.png):
   four fingers with three knuckle bands each and engraved plates, the thumb out to the right, the six stones in their
   rings (four on the knuckles, one on the thumb, the big one on the back of the hand), the flared cuff with its long
   engraved panels and beaded rims. Local units = photo pixels; origin at the back of the hand. o.lit: stone glow. ══ */
function gauntlet(x, y, s, o) {
  o = o || {}; var t = now(), lit = o.lit == null ? 1 : o.lit, out = "";
  // finger outlines (from the grid, half-scale display units), each as its own tapered solid
  var F = [
    [[-92, -120], [-86, -190], [-72, -258], [-56, -278], [-40, -270], [-36, -220], [-40, -140]],          // index
    [[-48, -128], [-40, -224], [-26, -300], [-8, -312], [12, -300], [14, -220], [6, -120]],              // middle
    [[4, -120], [16, -220], [30, -296], [48, -306], [64, -294], [64, -210], [52, -112]],                 // ring
    [[50, -104], [62, -200], [80, -262], [96, -268], [110, -256], [108, -190], [92, -96]]                 // pinky
  ];
  var THUMB = [[84, 10], [118, -26], [160, -60], [190, -80], [208, -74], [204, -52], [172, -20], [140, 22], [118, 66], [92, 90]];
  var HAND = [[-96, -136], [-48, -124], [6, -120], [52, -110], [96, -98], [104, -40], [90, 20], [92, 90], [78, 150], [-92, 150], [-104, 80], [-104, -20]];
  var CUFF = [[-92, 140], [-126, 200], [-150, 290], [-160, 350], [-120, 380], [-30, 398], [60, 398], [140, 378], [164, 346], [158, 260], [132, 190], [84, 140]];
  out += ell(0, 392, 180, 20, "#2a2016", 0, ' opacity=".18" filter="url(#dssoft)"');
  out += solid(CUFF, "url(#dsgold)", 2.6);
  // cuff panels: long engraved plates, beaded rim and the zigzag band (from the replica)
  out += clipTo(CUFF, [-110, -66, -22, 22, 66, 110].map(function (px, i) { return '<path d="M' + f(px * .78) + ' 186 L' + f(px * 1.05) + ' 372" stroke="' + GOLDD + '" stroke-width="2"/><path d="M' + f(px * .78 + 3) + ' 186 L' + f(px * 1.05 + 3) + ' 372" stroke="#fff3c4" stroke-width="1.2" opacity=".6"/>'; }).join("") +
    hatchBand([[130, 200], [150, 290], [150, 370]], 30, .8) + scratches(41, 26, [-150, 180, 150, 390], "#fff3c4", .4));
  var zz = []; for (var i = 0; i <= 16; i++) zz.push([-118 + i * 15, 236 + (i % 2 ? 14 : 0)]); out += seg(zz, GOLDD, 2.4);
  for (var b = 0; b < 22; b++) out += '<circle cx="' + f(-150 + b * 14.3) + '" cy="' + f(366 + Math.sin(b / 21 * 3.14) * 16) + '" r="3.2" fill="url(#dsgold)" stroke="' + INK + '" stroke-width=".8"/>';
  // cuff top band
  out += solid([[-96, 132], [88, 132], [104, 176], [-114, 176]], "url(#dsgoldv)", 2, null, true);
  for (var r = 0; r < 9; r++) out += rivet(-96 + r * 24, 154, 3.4);
  // thumb under the hand
  out += solid(THUMB, "url(#dsgold)", 2.4) + line([[110, 0], [124, 30]], GOLDD, 1.6) + line([[150, -40], [164, -16]], GOLDD, 1.6) + line([[178, -64], [190, -50]], GOLDD, 1.4);
  // fingers
  F.forEach(function (fp, i) { out += solid(fp, "url(#dsgold)", 2.4);
    var top = fp[3], bx = (fp[0][0] + fp[6][0]) / 2, by = (fp[0][1] + fp[6][1]) / 2;
    [.28, .55, .78].forEach(function (u, j) { var cx = lerp(bx, top[0], u), cy = lerp(by, top[1], u), w = 20 - j * 2;
      out += line([[cx - w, cy + 4], [cx, cy - 2], [cx + w, cy + 4]], GOLDD, 3) + line([[cx - w, cy + 1], [cx, cy - 5], [cx + w, cy + 1]], "#fff3c4", 1.4, ' opacity=".7"'); });
    var mx = lerp(bx, top[0], .42), my = lerp(by, top[1], .42);
    out += poly([[mx - 6, my - 16], [mx + 6, my - 16], [mx + 3, my + 12], [mx - 3, my + 12]], "none", 1.2) + line([[top[0] - 8, top[1] + 12], [top[0] - 4, top[1] + 30]], "#fff3c4", 3, ' opacity=".6"');
  });
  // the back of the hand
  out += solid(HAND, "url(#dsgold)", 2.6);
  out += clipTo(HAND, hatchBand([[96, -90], [100, 0], [90, 140]], 26, .8) + '<path d="' + CR([[-90, -120], [-98, -20], [-90, 120]], false) + '" stroke="#fff6cc" stroke-width="8" fill="none" opacity=".5" filter="url(#dssoft)"/>' +
    // engraved scrollwork round the centre stone
    [[-60, 30, -84, 90], [60, 30, 84, 90], [-40, 108, 40, 108]].map(function (q) { return line([[q[0], q[1]], [(q[0] + q[2]) / 2 + 6, (q[1] + q[3]) / 2 + 10], [q[2], q[3]]], GOLDD, 2.4); }).join("") +
    seg([[-80, 120], [-50, 98], [-30, 120], [0, 98], [30, 120], [50, 98], [80, 120]], GOLDD, 2));
  // stones: four on the knuckles, the big one on the back of the hand, one on the thumb (MCU colours)
  var ST = [[-66, -86, 18, 22, "#2f7fe0", "dsglowb"], [-18, -96, 18, 22, "#d6262c", "dsglowo"], [32, -92, 18, 22, "#8a3fd1", "dsglowb"], [78, -76, 16, 22, "#26b34a", "dsglowg"], [0, 20, 36, 40, "#f2c21b", "dsglowo"], [152, -28, 13, 15, "#ff8a1c", "dsglowo"]];
  ST.forEach(function (q, i) { var cx = q[0], cy = q[1], rx = q[2], ry = q[3], pulse = .75 + .25 * Math.sin(t * 3 + i);
    if (lit) out += '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(ry * 2.6) + '" fill="url(#' + q[5] + ')" opacity="' + f(.6 * lit * pulse) + '"/>';
    out += ell(cx, cy, rx + 7, ry + 7, "url(#dsgoldv)", 2) + ell(cx, cy, rx + 3, ry + 3, "none", 1.2);
    out += ell(cx, cy, rx, ry, q[4], 2);
    // facets
    out += seg([[cx - rx * .55, cy - ry * .2], [cx, cy - ry * .65], [cx + rx * .55, cy - ry * .2], [cx + rx * .4, cy + ry * .5], [cx - rx * .4, cy + ry * .5], [cx - rx * .55, cy - ry * .2]], "#fff", 1, ' opacity=".55"') + seg([[cx, cy - ry * .65], [cx, cy + ry * .5]], "#000", .8, ' opacity=".3"');
    out += ell(cx, cy, rx, ry, "url(#dsgem)", 0) + ell(cx - rx * .35, cy - ry * .4, rx * .25, ry * .16, "#fff", 0, ' opacity=".95"');
  });
  if (o.snap) { var k = o.snap; out += glowDot(40, -150, 160 * k, 'dsglowo', .9) + '<g opacity="' + f(k) + '">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var a = i / 8 * 6.283; return seg([[40 + Math.cos(a) * 60, -150 + Math.sin(a) * 60], [40 + Math.cos(a) * 190 * k, -150 + Math.sin(a) * 190 * k]], "#fff6cc", 4); }).join("") + '</g>'; }
  return place(x, y, s, out);
}

/* ══ A cinema hall from the back rows (img/cinema.jpg, img/cinema_seats.jpg): the lit screen in its black masking, the
   projector beam with dust, rows of red seats in perspective with their armrests and cup holders, the aisle steps' lights,
   and a ticket in the front. o.screen: SVG drawn on the screen (screen box 120..520 × 90..300). ══ */
function cinema(o) {
  o = o || {}; var t = now(), out = '<rect data-flat="1" width="640" height="786" fill="#16100d"/>';
  out += '<rect x="90" y="70" width="460" height="250" fill="#050403"/><rect x="110" y="88" width="420" height="214" fill="url(#dsscreen)" stroke="#000" stroke-width="2"/>';
  if (o.screen) out += clipTo([[110, 88], [530, 88], [530, 302], [110, 302]], o.screen, true);
  out += '<rect x="110" y="88" width="420" height="214" fill="#fff" opacity=".08"/>';
  out += '<path d="M300 -10 L340 -10 L530 302 L110 302 Z" fill="#fff6d6" opacity=".07"/><path d="M314 -10 L326 -10 L420 200 L220 200 Z" fill="#fff6d6" opacity=".06"/>';
  for (var i = 0; i < 26; i++) { var u = (t * .05 + rnd(i)) % 1; out += '<circle cx="' + f(lerp(320, 120 + rnd(i * 3) * 400, u)) + '" cy="' + f(lerp(0, 90, u) + rnd(i * 5) * 40) + '" r="1.3" fill="#fff6d6" opacity="' + f(.6 * (1 - u)) + '"/>'; }
  // seat rows, back to front
  for (var row = 0; row < 7; row++) { var yy = 350 + row * row * 9 + row * 30, sc = .45 + row * .17, n = Math.ceil(640 / (60 * sc)) + 2, off = (row % 2) * 30 * sc;
    for (var c = 0; c < n; c++) { var cx = -30 + c * 62 * sc + off; if (Math.abs(cx - 320) < 26 * sc) continue; out += seat(cx, yy, sc); } }
  // aisle step lights
  for (var k = 0; k < 6; k++) out += ell(320, 380 + k * 70, 4 + k, 2 + k * .4, "#ffd98a", 0, ' opacity=".9"') + glowDot(320, 380 + k * 70, 12 + k * 3, 'dsglowo', .6);
  return out;
}
function seat(x, y, s) { var b = [[-26, -46], [26, -46], [30, -10], [26, 18], [-26, 18], [-30, -10]], seatp = [[-28, 10], [28, 10], [32, 26], [-32, 26]];
  return place(x, y, s, solid(b, "url(#dsseat)", 2.2) + line([[-18, -38], [-20, 6]], "#f08a7a", 2, ' opacity=".6"') + poly(seatp, "#7a1f19", 1.8) + '<rect x="-36" y="-6" width="8" height="34" rx="3" fill="#2a1d18" stroke="' + INK + '" stroke-width="1.4"/><rect x="28" y="-6" width="8" height="34" rx="3" fill="#2a1d18" stroke="' + INK + '" stroke-width="1.4"/>' + ell(32, -6, 5, 2.4, "#111", 1)); }
function ticket(x, y, s, o) { o = o || {}; var out = "";
  var T = [[-150, -60], [150, -60], [150, -18], [138, 0], [150, 18], [150, 60], [-150, 60], [-150, 18], [-138, 0], [-150, -18]];
  out += solid(T, "#f6e6b8", 2.4, null, true) + seg([[80, -56], [80, 56]], INK, 1.6, ' stroke-dasharray="5 5"');
  out += txt(-36, -22, "AVENGERS", 26, "#7a1410", 900, "middle", "'Noto Serif'") + txt(-36, 8, "DOOMSDAY", 30, INK, 900, "middle", "'Noto Serif'") + txt(-36, 40, o.date || "الأسبوع ده", 22, ORANGE, 800);
  out += txt(116, -8, "ROW", 14, INK, 800, "middle", "'Noto Serif'") + txt(116, 22, "H7", 24, INK, 900, "middle", "'Noto Serif'");
  return place(x, y, s, out, o.rot || -6); }

/* ══ People with the shared person kit, dressed by the topic: armour, cloak, hood and helmet go over the kit's body. ══ */
function limbPlate(a, b, w0, w1, fill, k0, k1, bands, bandCol) { // an armour plate wrapped on a limb from a to b (fractions k0..k1), tapering w0→w1, with bands
  var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, P0 = [a[0] + dx * k0, a[1] + dy * k0], P1 = [a[0] + dx * k1, a[1] + dy * k1];
  var q = [[P0[0] + nx * w0, P0[1] + ny * w0], [P1[0] + nx * w1, P1[1] + ny * w1], [P1[0] - nx * w1, P1[1] - ny * w1], [P0[0] - nx * w0, P0[1] - ny * w0]], out = solid(q, fill, 1.8, null, true);
  for (var i = 1; i <= (bands || 0); i++) { var k = i / (bands + 1), c = [lerp(P0[0], P1[0], k), lerp(P0[1], P1[1], k)], w = lerp(w0, w1, k) * .92;
    out += seg([[c[0] + nx * w, c[1] + ny * w], [c[0] + dx / L * 4, c[1] + dy / L * 4], [c[0] - nx * w, c[1] - ny * w]], bandCol || INK, 1.3); }
  // a highlight line down the lit side
  out += seg([[P0[0] - nx * w0 * .55, P0[1] - ny * w0 * .55], [P1[0] - nx * w1 * .55, P1[1] - ny * w1 * .55]], "#fff", 1.4, ' opacity=".45"');
  return out; }
function suitMan(x, floor, s, o) { // Iron Man's Mark III suit (img/ironman2.png) over the kit's body: red shell, gold upper arms, thighs and
  // knees, big shoulder shells, pec plates around the arc reactor, segmented abs, gold hip cup, red forearm and shin shells, the helmet
  o = o || {}; var P = PERSON.front({ x: x, y: PERSON.frontHipY({ s: s }, floor), s: s, outfit: { base: "ironsuit", colors: { skin: RED, skinD: REDD } }, arms: o.arms, legs: o.legs || "stand", breath: .5 + .5 * Math.sin(now() * 2), head: o.head, face: o.face || { brows: "angry" } });
  var J = P.joints, out = P.svg, hc = J.head, sw = s;
  [0, 1].forEach(function (i) { // limbs: gold thigh and knee, red shin; gold upper arm in bands, red forearm shell
    out += limbPlate(J.hip[i], J.knee[i], 21 * s, 15 * s, "url(#dsgold)", .2, .9, 2, GOLDD) + ell(J.knee[i][0], J.knee[i][1], 13 * s, 11 * s, "url(#dsgold)", 1.6 * sw);
    out += limbPlate(J.knee[i], J.ankle[i], 15 * s, 12 * s, "url(#dsred)", .14, .9, 1, REDD);
    out += limbPlate(J.sh[i], J.el[i], 15 * s, 12 * s, "url(#dsgold)", .3, .95, 3, GOLDD);
    out += limbPlate(J.el[i], J.wr[i], 14 * s, 11 * s, "url(#dsred)", .06, .92, 1, REDD) + ell(J.wr[i][0], J.wr[i][1] - 2 * s, 14 * s, 6 * s, "url(#dsred)", 1.4 * sw); });
  var mx = (J.sh[0][0] + J.sh[1][0]) / 2, sy = (J.sh[0][1] + J.sh[1][1]) / 2, hy = (J.hip[0][1] + J.hip[1][1]) / 2, sh = J.sh[1][0] - mx, H = hy - sy;
  // torso: chest shell, the pec plates and the abs in rows, the gold cup at the hips
  out += solid([[mx - sh * 1.02, sy + 4 * s], [mx + sh * 1.02, sy + 4 * s], [mx + sh * .9, sy + H * .5], [mx + sh * .7, hy - 4 * s], [mx - sh * .7, hy - 4 * s], [mx - sh * .9, sy + H * .5]], "url(#dsred)", 2 * sw, null, true);
  [-1, 1].forEach(function (d) { out += solid([[mx + d * 6 * s, sy + 18 * s], [mx + d * sh * .9, sy + 10 * s], [mx + d * sh * .86, sy + H * .36], [mx + d * 8 * s, sy + H * .42]], "url(#dsred)", 1.6 * sw) + seg([[mx + d * sh * .3, sy + 14 * s], [mx + d * sh * .78, sy + H * .3]], "#fff", 1.3, ' opacity=".45"'); });
  for (var r = 0; r < 3; r++) for (var c = -1; c <= 1; c += 2) { var y0 = sy + H * (.48 + r * .15), w = sh * (.5 - r * .06);
    out += solid([[mx + c * 3 * s, y0], [mx + c * w, y0 - 3 * s], [mx + c * w * .94, y0 + H * .12], [mx + c * 3 * s, y0 + H * .13]], "url(#dsred)", 1.3 * sw, null, true); }
  out += solid([[mx - sh * .6, hy - 6 * s], [mx + sh * .6, hy - 6 * s], [mx + 8 * s, hy + 18 * s], [mx - 8 * s, hy + 18 * s]], "url(#dsgold)", 1.6 * sw, null, true);
  [0, 1].forEach(function (i) { var p = J.sh[i], d = i ? 1 : -1; // shoulder shells, layered
    out += solid([[p[0] - d * 18 * s, p[1] - 16 * s], [p[0] + d * 22 * s, p[1] - 14 * s], [p[0] + d * 30 * s, p[1] + 16 * s], [p[0] + d * 20 * s, p[1] + 36 * s], [p[0] - d * 6 * s, p[1] + 24 * s]], "url(#dsred)", 1.8 * sw) +
      seg([[p[0] - d * 8 * s, p[1] + 2 * s], [p[0] + d * 22 * s, p[1] + 4 * s]], REDD, 1.4) + rivet(p[0] + d * 6 * s, p[1] - 6 * s, 2.6 * s); });
  // the arc reactor, round and glowing, and the two small lights above it
  var ch = [mx, sy + H * .26];
  out += glowDot(ch[0], ch[1], 46 * s, 'dsglow', .9) + '<circle cx="' + f(ch[0]) + '" cy="' + f(ch[1]) + '" r="' + f(13 * s) + '" fill="#3b4850" stroke="' + INK + '" stroke-width="' + f(1.8 * s) + '"/><circle cx="' + f(ch[0]) + '" cy="' + f(ch[1]) + '" r="' + f(10 * s) + '" fill="#eafcff"/><circle cx="' + f(ch[0]) + '" cy="' + f(ch[1]) + '" r="' + f(6 * s) + '" fill="none" stroke="#7fd7ea" stroke-width="' + f(2 * s) + '"/>';
  [-1, 1].forEach(function (d) { out += ell(mx + d * sh * .55, sy + 14 * s, 4 * s, 3 * s, "#dfe8ea", 1 * sw); });
  if (o.helmet !== false) out += helmet(hc[0], hc[1] + 4 * s, .19 * s, { glow: 1, damage: o.damage || 0 });
  return { svg: out, joints: J };
}

return { C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, RED: RED, GOLD: GOLD, DGREEN: DGREEN }, DEFS: DEFS,
  helmet: helmet, doomMask: doomMask, splitFace: splitFace, gauntlet: gauntlet, cinema: cinema, ticket: ticket, seat: seat,
  suitMan: suitMan, bolts: bolts, sparks: sparks, rivet: rivet, solid: solid, shape: shape, poly: poly, line: line, seg: seg, place: place, clipTo: clipTo,
  glowDot: glowDot, ell: ell, txt: txt, rnd: rnd, hatchBand: hatchBand, scratches: scratches, CR: CR, P: P, G: G, f: f };
})();
