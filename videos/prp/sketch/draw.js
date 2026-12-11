/* «حقن البلازما» (PRP) — the episode's own drawings, in the «اسكتش» hand after «الولادة» / «مكبس الرموش»: solid fills with
   volume (light top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side, real
   shapes from reference photos (refs/SOURCES.md):
   - the vacuum blood tube and its layers after spinning (photos of PRP tubes held in a glove);
   - the benchtop centrifuge seen from above the open lid: white body, black rubber gasket, the dark bowl, the rotor with
     eight angled blue buckets, the blue control panel with its screen and buttons (photo of a clinic centrifuge);
   - the inner elbow with the tourniquet and the needle holder (photo of a blood draw);
   - red cells (biconcave), platelets resting (lens discs with granules) and activated (spiky), a white cell;
   - the skin block (stratum corneum, epidermis with its ridges, dermis with collagen bundles and fibroblasts, capillary
     loops, fat), the micro-needle channels; the scalp section with a follicle (shaft, sheaths, sebaceous gland, arrector
     muscle, bulb, dermal papilla and its capillary loop), thinning and dead states;
   - the woman's head from above with the widened parting (female pattern thinning);
   - the syringe, the micro-needling pen, the washing machine, the megakaryocyte in the bone marrow.
   Each drawing works in its own local units and is placed with (x, y, s). People and hands come from the shared person kit. */
var PR = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0",
    BLOOD = "#8e1b22", BLOODD = "#5a0c12", BLOODL = "#c2363b", PLAS = "#f2cf63", PLASL = "#f9e6a4", PLASD = "#d9a93a", BUFFY = "#f4efe4",
    RBC = "#c43a3a", RBCD = "#8c1f24", RBCL = "#e97a72", PLT = "#b99ac7", PLTD = "#7d5b93", PLTL = "#e3d3ea", WBC = "#e9e4f2", WBCN = "#6e4f9a",
    WHITE = "#f4f2ec", WHITED = "#cfccc3", STEEL = "#c9cfd4", STEELD = "#8d969d", GLOVE = "#5b8fd0", GLOVED = "#3d6aa3",
    EPI = "#e9a7a0", EPID = "#c97f78", DERM = "#f4c9b4", DERMD = "#dca58c", FAT = "#f3dc8e", FATD = "#d8b860", CORN = "#f6e4cf",
    COL = "#f7efe4", COLD = "#d8c2a8", FIB = "#c58d74", HAIR = "#3b2519", HAIRL = "#7a5238", VES = "#c0392b", VEIN = "#4f74a8";
var DEFS = '<defs><pattern id="prh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<radialGradient id="prv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="prs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="prin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="prglass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".16" stop-color="#fff" stop-opacity=".75"/><stop offset=".26" stop-color="#fff" stop-opacity=".1"/><stop offset=".78" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".35"/></linearGradient>' +
  '<linearGradient id="prmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#f3f5f6"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="prmety" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<radialGradient id="prbowl" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="#4a4d52"/><stop offset=".7" stop-color="#1f2124"/><stop offset="1" stop-color="#0e0f11"/></radialGradient>' +
  '<radialGradient id="prlid" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e6f2f8" stop-opacity=".95"/><stop offset=".6" stop-color="#a9cfe2" stop-opacity=".9"/><stop offset="1" stop-color="#7aa9c2" stop-opacity=".95"/></radialGradient>' +
  '<linearGradient id="prpanel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fc0da"/><stop offset="1" stop-color="#4f88a8"/></linearGradient>' +
  '<radialGradient id="prskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="prrbc" cx=".42" cy=".38" r=".6"><stop offset="0" stop-color="#e98a80"/><stop offset=".55" stop-color="#c43a3a"/><stop offset="1" stop-color="#7d1820"/></radialGradient>' +
  '<radialGradient id="prfield" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#fbedb9"/><stop offset=".85" stop-color="#f2d98a"/><stop offset="1" stop-color="#d9b75a"/></radialGradient>' +
  '<radialGradient id="prbruise" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#6b4a7a" stop-opacity=".6"/><stop offset=".5" stop-color="#8d5a6e" stop-opacity=".35"/><stop offset="1" stop-color="#c48a6f" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="prred" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e05a50" stop-opacity=".5"/><stop offset="1" stop-color="#e05a50" stop-opacity="0"/></radialGradient>' +
  '<filter id="prsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="prsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="prsoft8"><feGaussianBlur stdDeviation="8"/></filter>' +
  '<filter id="prblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "prc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "prc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#prh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'prv') + ')" stroke="none"/>' + (id === 'prin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#prsol)"/>'); }
function volD(d, id) { return '<path d="' + d + '" fill="url(#' + (id || 'prv') + ')" stroke="none"/><path d="' + d + '" fill="#000" filter="url(#prsol)"/>'; }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function solidD(d, fill, sw, id) { return '<path d="' + d + '" fill="' + fill + '"/>' + volD(d, id) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (sw || 2) + '"') + (ex || '') + '/>'; }
function rr(x, y, w, h, r, fill, sw, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + f(r) + '" fill="' + fill + '"' + (sw === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (sw || 2) + '"') + (ex || '') + '/>'; }
function rrPts(x, y, w, h, r) { // a rounded rectangle as points for vol()
  var p = [], k, a; for (k = 0; k < 4; k++) { var cx = k == 0 || k == 3 ? x + r : x + w - r, cy = k < 2 ? y + r : y + h - r, a0 = [180, 270, 0, 90][k];
    for (a = 0; a <= 90; a += 30) { var aa = (a0 + a) * Math.PI / 180; p.push([cx + Math.cos(aa) * r, cy + Math.sin(aa) * r]); } } return p; }
function ellPts(cx, cy, rx, ry, n) { var p = []; for (var i = 0; i < (n || 24); i++) { var a = i / (n || 24) * Math.PI * 2; p.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return p; }

// ── the vacuum blood tube (13×100 mm, after the PRP tubes in the photos): clear tube with a round bottom, the ribbed
//  rubber stopper under its plastic cap, a paper label half round it, the glass shine. Local box: x -22..22, y -175..160.
//  o.state: "empty" | "whole" (dark red blood) | "spun" (red cells below, the thin white buffy coat, the yellow plasma) |
//  "prp" (only plasma left, rich in platelets); o.fill 0..1 how full (blood flowing in); o.glow on the plasma layer;
//  o.dots shows the platelets as specks in the plasma; o.cap colour.
function tube(x, y, s, o) {
  o = o || {}; var st = o.state || "spun", t = now(), out = "", W = 20, top = -128, bot = 152, fill = o.fill == null ? 1 : o.fill;
  var body = [[-W, top], [W, top], [W, bot - W], [W * .7, bot - 5], [0, bot], [-W * .7, bot - 5], [-W, bot - W]];
  var bodyD = "M" + (-W) + " " + top + " H" + W + " V" + (bot - W) + " A" + W + " " + W + " 0 0 1 " + (-W) + " " + (bot - W) + " Z";
  out += '<path d="' + bodyD + '" fill="#f7f5f0" opacity=".55"/>';
  // contents
  var lvl = lerp(bot, top + 34, fill), inner = "";
  var meniscus = function (yy, col) { return '<path d="M' + (-W) + ' ' + f(yy) + ' Q0 ' + f(yy + 6) + ' ' + W + ' ' + f(yy) + ' V' + bot + ' H' + (-W) + ' Z" fill="' + col + '"/>'; };
  if (st === "whole") {
    inner += meniscus(lvl, BLOOD) + '<rect x="' + (-W) + '" y="' + f(lvl) + '" width="' + (2 * W) + '" height="' + (bot - lvl) + '" fill="url(#prv)" opacity=".5"/>';
  } else if (st === "spun" || st === "prp") {
    var rbcTop = lerp(bot, top + 34, .46), buf = rbcTop - 7;
    if (st === "spun") inner += meniscus(top + 34, PLAS) + '<rect x="' + (-W) + '" y="' + f(top + 40) + '" width="' + (2 * W) + '" height="' + f(buf - top - 40) + '" fill="' + PLASL + '" opacity=".45"/>' +
      '<rect x="' + (-W) + '" y="' + f(buf) + '" width="' + (2 * W) + '" height="8" fill="' + BUFFY + '"/>' + '<rect x="' + (-W) + '" y="' + f(rbcTop) + '" width="' + (2 * W) + '" height="' + f(bot - rbcTop) + '" fill="' + BLOOD + '"/>' +
      '<rect x="' + (-W) + '" y="' + f(rbcTop) + '" width="' + (2 * W) + '" height="' + f(bot - rbcTop) + '" fill="url(#prv)" opacity=".45"/>';
    else inner += meniscus(lerp(buf, top + 34, o.left == null ? .45 : o.left), PLAS) + meniscus(buf - 2, PLASD);
    if (o.glow) inner += '<rect x="' + (-W) + '" y="' + f(top + 34) + '" width="' + (2 * W) + '" height="' + f(buf - top - 30) + '" fill="#fff6c8" opacity="' + f(.25 + .2 * Math.sin(t * 3)) + '"/>';
    if (o.dots !== false) for (var i = 0; i < 38; i++) { var yy = lerp(buf - 2, top + 42, Math.pow(rnd(i * 3.1), 1.8)); if (st === "prp" && yy < lerp(buf, top + 34, o.left == null ? .45 : o.left)) continue;
      inner += '<circle cx="' + f(-W + 3 + rnd(i * 7.7) * (2 * W - 6)) + '" cy="' + f(yy + Math.sin(t * 1.3 + i) * .8) + '" r="' + f(.9 + rnd(i) * .8) + '" fill="' + PLTD + '" opacity=".55"/>'; }
  }
  out += clipD(bodyD, inner);
  // glass shine, rim shade, label
  out += '<path d="' + bodyD + '" fill="url(#prglass)"/>';
  if (o.label !== false) out += clipD(bodyD, '<rect x="' + (-W - 2) + '" y="' + (top + 52) + '" width="' + (W + 6) + '" height="96" fill="#fbf8f1" opacity=".92"/><path d="M' + (-W + 4) + ' ' + (top + 64) + ' h' + (W - 4) + ' M' + (-W + 4) + ' ' + (top + 74) + ' h' + (W - 10) + ' M' + (-W + 4) + ' ' + (top + 84) + ' h' + (W - 6) + '" stroke="#9a948a" stroke-width="2"/><path d="M' + (-W + 4) + ' ' + (top + 104) + ' v30 M' + (-W + 8) + ' ' + (top + 104) + ' v30 M' + (-W + 10) + ' ' + (top + 104) + ' v30 M' + (-W + 14) + ' ' + (top + 104) + ' v30 M' + (-W + 17) + ' ' + (top + 104) + ' v30" stroke="#2a2016" stroke-width="1.3"/><rect x="' + (-W - 2) + '" y="' + (top + 52) + '" width="' + (W + 6) + '" height="96" fill="none" stroke="#9a948a" stroke-width="1"/>');
  out += '<path d="' + bodyD + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  // the stopper: grey rubber with ribs going into the tube, then the plastic cap with its ribbed sides
  var cap = o.cap || "#c8363e", capD = o.capD || "#8d1f27";
  out += solid([[-W - 1, top - 10], [W + 1, top - 10], [W + 1, top + 8], [-W - 1, top + 8]], "#7d7a76", 1.8);
  out += solid([[-W - 5, top - 46], [W + 5, top - 46], [W + 6, top - 10], [-W - 6, top - 10]], cap, 2.2);
  for (var r = 0; r < 7; r++) out += line([[-W + 1 + r * 6.5, top - 42], [-W + 1 + r * 6.5, top - 13]], capD, 1.4, ' opacity=".7"');
  out += ell(0, top - 46, W + 5, 6, cap, 2) + ell(0, top - 47, W - 4, 3.4, capD, 1.2) + line([[-W - 3, top - 40], [-W - 3, top - 16]], "#fff", 2.5, ' opacity=".55"');
  return place(x, y, s, out, o.rot);
}

// ── a syringe (after a 3 ml Luer-lock syringe): clear barrel with the scale, the finger flange, the plunger rod with its
//  cross-ribs and thumb press, the black rubber stopper, the hub and a thin 30G needle. Local: the needle tip at (0,0),
//  the syringe lies along +x (to the right of the tip). o.fill 0..1, o.col (plasma yellow / blood red), o.push 0..1 (the
//  plunger goes in as it empties).
function syringe(x, y, s, rot, o) {
  o = o || {}; var out = "", col = o.col || PLAS, fill = o.fill == null ? .8 : o.fill, push = o.push || 0;
  var bx0 = 70, bx1 = 270, R = 15, stop = lerp(bx1 - 10, bx0 + 14, push);
  out += line([[0, 0], [62, 0]], "url(#prmetx)", 2.6) + line([[0, 0], [62, 0]], INK, .8, ' opacity=".6"');
  out += solid([[56, -6], [70, -8], [70, 8], [56, 6]], "#e9e3d6", 1.6) + solid([[46, -4], [58, -5], [58, 5], [46, 4]], "#5b8fd0", 1.4);
  // barrel contents
  var liq = Math.min(stop, bx0 + (bx1 - bx0) * fill);
  out += '<rect x="' + bx0 + '" y="' + (-R) + '" width="' + f(Math.max(0, liq - bx0)) + '" height="' + (2 * R) + '" fill="' + col + '"/>';
  out += '<rect x="' + bx0 + '" y="' + (-R) + '" width="' + (bx1 - bx0) + '" height="' + (2 * R) + '" fill="url(#prmety)" opacity=".28"/>';
  for (var i = 0; i <= 10; i++) { var gx = bx0 + 12 + i * 17; out += line([[gx, -R], [gx, -R + (i % 5 == 0 ? 10 : 6)]], INK, 1.1); }
  // stopper and rod
  out += solid([[stop - 8, -R + 1], [stop + 10, -R + 1], [stop + 10, R - 1], [stop - 8, R - 1]], "#3a3a3e", 1.5);
  out += line([[stop - 6, -R + 2], [stop - 6, R - 2]], "#6c6c72", 1.6) + line([[stop + 2, -R + 2], [stop + 2, R - 2]], "#6c6c72", 1.6);
  var rodEnd = stop + 150;
  out += solid([[stop + 10, -8], [rodEnd, -8], [rodEnd, 8], [stop + 10, 8]], "#f3f1ea", 1.6) + line([[stop + 14, 0], [rodEnd - 4, 0]], "#c9c3b4", 2.2);
  out += solid([[rodEnd, -22], [rodEnd + 9, -22], [rodEnd + 9, 22], [rodEnd, 22]], "#f3f1ea", 1.8);
  out += '<path d="M' + bx0 + ' ' + (-R) + ' H' + bx1 + ' V' + R + ' H' + bx0 + ' Z" fill="url(#prglass)" transform="rotate(90 ' + ((bx0 + bx1) / 2) + ' 0)" opacity="0"/>';
  out += line([[bx0 + 4, -R + 4], [bx1 - 6, -R + 4]], "#fff", 3, ' opacity=".7"');
  out += '<path d="M' + bx0 + ' ' + (-R) + ' H' + bx1 + ' V' + R + ' H' + bx0 + ' Z" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  out += solid([[bx1, -30], [bx1 + 9, -30], [bx1 + 9, 30], [bx1, 30]], "#f3f1ea", 1.8);
  out += '<path d="M' + bx0 + ' ' + (-R) + ' Q' + (bx0 - 10) + ' ' + (-R) + ' ' + (bx0 - 12) + ' -6 V6 Q' + (bx0 - 10) + ' ' + R + ' ' + bx0 + ' ' + R + '" fill="#f3f1ea" stroke="' + INK + '" stroke-width="1.8"/>';
  return place(x, y, s, out, rot);
}

// ── the benchtop centrifuge (after the clinic photo): seen from the front and above, lid open. Local box ~ -260..260 ×
//  -230..200. o.spin: rotor angle (deg); o.blur 0..1 motion blur of the buckets; o.lid 0..1 (1 open, 0 closed);
//  o.tubes: number of tubes in the buckets; o.screen: text on the display.
function centrifuge(x, y, s, o) {
  o = o || {}; var out = "", ang = o.spin || 0, lidK = o.lid == null ? 1 : o.lid, blur = o.blur || 0;
  // soft cast shadow
  out += ell(10, 190, 270, 26, "#2a2016", 0, ' opacity=".18" filter="url(#prsoft8)"');
  // the body: a rounded block, its top face (seen from above) and its front face
  var frontD = "M-250 30 H250 V160 Q250 185 225 185 H-225 Q-250 185 -250 160 Z";
  out += solidD(frontD, "#dedbd2", 2.2, "prs") + line([[-250, 60], [250, 60]], "#c4c0b6", 1.6) + solid([[-60, 120], [60, 120], [60, 150], [-60, 150]], "#c9c5bb", 1.4);
  out += hatchBand([[-235, 172], [235, 172]], 14, .6);
  var topD = "M-250 30 L-246 -120 Q-244 -178 -186 -178 H186 Q244 -178 246 -120 L250 30 Z";
  out += solidD(topD, WHITE, 2.4, "prs");
  out += line([[-244, 34], [244, 34]], "#fff", 3, ' opacity=".8"');
  // the round opening: the black rubber gasket, the dark bowl, the rotor
  var cx = -30, cy = -55, RX = 190, RY = 112;
  out += ell(cx, cy, RX + 18, RY + 14, "#cfcac0", 1.6) + ell(cx, cy, RX + 8, RY + 6, "#1c1d20", 2.2) + ell(cx, cy, RX - 6, RY - 6, "url(#prbowl)", 1.4);
  out += '<path d="M' + (cx - RX + 10) + ' ' + cy + ' A' + (RX - 10) + ' ' + (RY - 10) + ' 0 0 1 ' + (cx + RX - 10) + ' ' + cy + '" stroke="#5c6066" stroke-width="2" fill="none" opacity=".7"/>';
  // rotor disc
  var rcx = cx, rcy = cy + 18, rrx = 112, rry = 62;
  out += ell(rcx, rcy + 10, rrx + 6, rry + 6, "#0b0c0d", 0, ' opacity=".6"') + ell(rcx, rcy, rrx, rry, "#2b2d31", 1.6) + ell(rcx - 20, rcy - 12, rrx * .6, rry * .5, "#45484e", 0, ' opacity=".6"');
  // buckets: 8 angled blue cups around the rotor (back ones first), each a tilted cylinder seen from above
  var cups = [];
  for (var i = 0; i < 8; i++) { var a = (i * 45 + ang) * Math.PI / 180; cups.push({ a: a, x: rcx + Math.cos(a) * rrx * .78, y: rcy + Math.sin(a) * rry * .78, i: i }); }
  cups.sort(function (p, q) { return p.y - q.y; });
  cups.forEach(function (c) {
    var dx = Math.cos(c.a), dy = Math.sin(c.a), bx = c.x + dx * 6, by = c.y + dy * 4 + 8;
    var cup = [[c.x - 20, c.y - 8], [c.x + 20, c.y - 8], [c.x + 18, c.y + 18], [c.x - 18, c.y + 18]];
    out += solid(cup, "#4a9cc0", 1.6) + ell(c.x, c.y - 8, 21, 11, "#6fb7d6", 1.6) + ell(c.x + dx * 2, c.y - 8 + dy, 13, 7, "#14324a", 1.2);
    if (o.tubes && c.i < o.tubes && (c.i == 0 || c.i == 4)) out += ell(c.x + dx * 2, c.y - 10 + dy, 11, 6, "#c8363e", 1.4) + ell(c.x + dx * 2, c.y - 11 + dy, 7, 3.5, "#8d1f27", 1);
    out += line([[c.x - 14, c.y - 12], [c.x - 6, c.y - 16]], "#fff", 2, ' opacity=".6"');
  });
  if (blur > 0) out += ell(rcx, rcy - 4, rrx * .8, rry * .8, "none", 0, ' stroke="#9fd0e8" stroke-width="22" opacity="' + f(.45 * blur) + '" filter="url(#prsoft)"') +
    [0, 1, 2].map(function (k) { var a0 = ang * Math.PI / 180 + k * 2.1; return '<path d="M' + f(rcx + Math.cos(a0) * rrx * 1.02) + ' ' + f(rcy + Math.sin(a0) * rry * 1.02) + ' A' + f(rrx * 1.02) + ' ' + f(rry * 1.02) + ' 0 0 1 ' + f(rcx + Math.cos(a0 + .9) * rrx * 1.02) + ' ' + f(rcy + Math.sin(a0 + .9) * rry * 1.02) + '" stroke="#fff" stroke-width="3" fill="none" opacity="' + f(.7 * blur) + '"/>'; }).join("");
  // the centre nut
  out += ell(rcx, rcy - 4, 18, 11, "url(#prmety)", 1.6) + ell(rcx, rcy - 6, 7, 4, "#5b6166", 1);
  // the control panel on the front-right of the top (blue, tilted), screen and three buttons
  var P = [[150, -40], [238, -36], [244, 22], [150, 24]];
  out += solid(P, "#6fa8c6", 2, "prs");
  out += solid([[162, -28], [228, -26], [230, -4], [162, -6]], "#1e2a30", 1.6) + '<text x="196" y="-10" text-anchor="middle" style="font:700 17px \'Noto Sans\';fill:#8ef0b0">' + (o.screen || "10:00") + '</text>';
  [[172, 12], [196, 12], [220, 12]].forEach(function (b) { out += ell(b[0], b[1], 9, 5.5, "#dceef6", 1.4); });
  // the hinge at the back and the open lid: a translucent blue dome standing up behind
  if (lidK > 0) {
    var lh = lidK; out += '<g opacity="' + f(.35 + .65 * lh) + '">' + solid([[-200, -165], [140, -165], [150, -165 - 200 * lh], [80, -170 - 260 * lh], [-140, -170 - 260 * lh], [-210, -165 - 200 * lh]], "url(#prlid)", 2.2) +
      line([[-150, -175 - 230 * lh], [60, -175 - 230 * lh]], "#fff", 4, ' opacity=".7"') + '</g>' + solid([[-60, -182], [0, -182], [0, -166], [-60, -166]], "#b9b5ab", 1.6);
  }
  out += line([[-240, 110], [-206, 108]], "#9a958b", 2) + line([[200, 110], [236, 110]], "#9a958b", 2);
  return place(x, y, s, out);
}

// ── the inner elbow at the blood draw (after the photo): the arm comes from the top right (upper arm, sleeve rolled up),
//  bends at the elbow crease and goes to the bottom left (forearm); the green tourniquet with its white clip above the
//  crease; the vein under the skin; the needle in the vein with the holder, a tube on the holder filling with blood.
//  Local box ~ 0..640 × 0..786 (made for the panel). o.fill 0..1 the tube filling.
function armDraw(o) {
  o = o || {}; var out = "", t = now(), k = .4 + .15 * Math.sin(t * 1.5);
  // the arm outline (traced): upper arm from the top right, the elbow crease around (360,420), the forearm to the bottom left
  var arm = [[430, -20], [640, -20], [640, 170], [600, 300], [540, 420], [470, 540], [380, 650], [300, 760], [260, 820], [-20, 820], [-20, 690], [70, 600], [170, 500], [250, 410], [310, 300], [360, 170], [395, 60]];
  out += solid(arm, SKIN, 2.6, "prs");
  out += clipTo(arm, '<ellipse cx="560" cy="380" rx="140" ry="420" fill="' + SKIND + '" opacity=".45" filter="url(#prsoft8)" transform="rotate(32 560 380)"/>' +
    '<ellipse cx="300" cy="420" rx="90" ry="260" fill="' + SKINL + '" opacity=".6" filter="url(#prsoft8)" transform="rotate(34 300 420)"/>' +
    // the veins: the median cubital vein across the crease, the cephalic and basilic going up
    line([[120, 760], [230, 600], [330, 470], [420, 380], [520, 300]], VEIN, 9, ' opacity=".28"') + line([[30, 700], [150, 560], [270, 420], [360, 250], [420, 60]], VEIN, 7, ' opacity=".22"') +
    // elbow crease folds
    line([[330, 380], [380, 400], [430, 395]], SKIND, 2.4) + line([[350, 405], [400, 420], [446, 416]], SKIND, 1.6, ' opacity=".7"') +
    // fine hairs on the forearm
    Array.apply(null, Array(60)).map(function (_, i) { var u = rnd(i * 2.3), v = rnd(i * 5.1), px = lerp(40, 400, u) + v * 120, py = lerp(780, 470, u) + v * 60; return line([[px, py], [px + 6, py - 4]], "#8a5a40", .8, ' opacity=".35"'); }).join(""));
  // sleeve rolled up at the top right
  out += solid([[400, -20], [640, -20], [640, 120], [560, 150], [470, 140], [410, 110]], "#dfe3e8", 2.2) + line([[420, 100], [500, 128], [620, 110]], "#b6bcc4", 2) + line([[440, 60], [560, 80]], "#b6bcc4", 1.6);
  // the tourniquet: a green elastic band round the upper arm, the white plastic clip
  var band = [[380, 170], [640, 120], [640, 175], [372, 230]];
  out += solid(band, "#2fae55", 2.2) + line([[384, 190], [636, 140]], "#7fd49a", 3, ' opacity=".7"');
  out += solid([[470, 165], [560, 148], [575, 230], [485, 250]], "#f3f1ec", 2.2) + solid([[492, 192], [546, 182], [552, 222], [500, 232]], "#d7d4cc", 1.4);
  // the needle in the vein at the crease, the holder, the tube
  var nx = 300, ny = 470;
  out += '<path d="M' + nx + ' ' + ny + ' L' + (nx - 70) + ' ' + (ny + 50) + '" stroke="url(#prmetx)" stroke-width="3"/>';
  out += solid([[nx - 150, ny + 70], [nx - 66, ny + 44], [nx - 56, ny + 70], [nx - 140, ny + 98]], "#f3f1ec", 2) + solid([[nx - 76, ny + 40], [nx - 62, ny + 36], [nx - 50, ny + 76], [nx - 64, ny + 80]], "#e3ded2", 1.6);
  out += tube(nx - 236, ny + 150, .62, { state: "whole", fill: o.fill == null ? .7 : o.fill, rot: 70, label: false, cap: "#7b4fa3", capD: "#563377" });
  // a small drop of blood at the puncture and a cotton pad
  out += ell(nx + 4, ny - 2, 4, 3, BLOOD, 1);
  // the doctor's gloved hand steadying the holder (person kit hand, gloved)
  out += PERSON.hand([nx - 190, ny + 150], -0.35, "relaxed", 1, 3.2, Object.assign({}, PERSON.colors, { skin: GLOVE, skinD: GLOVED, skinL: "#8fb4e2" }));
  return out;
}

// ── a front-loading washing machine (the home analogy for the centrifuge): white body, control panel with dial and
//  display, the round door with its chrome ring and glass, the drum with holes, the clothes pressed to the drum wall
//  by the spin. Local box -150..150 × -190..190. o.spin angle (deg).
function washer(x, y, s, o) {
  o = o || {}; var out = "", a = (o.spin || 0) * Math.PI / 180;
  out += ell(0, 192, 150, 10, INK, 0, ' opacity=".15" filter="url(#prsoft)"');
  out += solid(rrPts(-140, -185, 280, 372, 16), WHITE, 2.4, "prs");
  out += line([[-140, -120], [140, -120]], INK, 1.8) + solid([[-120, -170], [-40, -170], [-40, -136], [-120, -136]], "#e6e3da", 1.6);
  out += ell(80, -152, 20, 20, "url(#prmety)", 1.8) + line([[80, -152], [80, -168]], INK, 2) + solid([[10, -162], [52, -162], [52, -142], [10, -142]], "#1e2a30", 1.4) + '<text x="31" y="-147" text-anchor="middle" style="font:700 11px \'Noto Sans\';fill:#8ef0b0">1400</text>';
  out += ell(0, 40, 112, 112, "url(#prmety)", 2.4) + ell(0, 40, 92, 92, "#2b3138", 2);
  // drum holes and clothes turning
  var inner = ""; for (var i = 0; i < 60; i++) { var r = 20 + (i % 5) * 16, aa = i * 2.4 + a * .2; inner += '<circle cx="' + f(Math.cos(aa) * r) + '" cy="' + f(40 + Math.sin(aa) * r) + '" r="2" fill="#5c656e"/>'; }
  var cl = ["#c84f4f", "#4f7fc8", "#e0b84a", "#6aa36a"];
  for (i = 0; i < 4; i++) { var b = a + i * 1.57, px = Math.cos(b) * 66, py = 40 + Math.sin(b) * 66; inner += '<g transform="translate(' + f(px) + ' ' + f(py) + ') rotate(' + f(b * 57.3 + 90) + ')">' + shape([[-34, -10], [-10, -18], [20, -14], [36, -4], [24, 10], [-6, 14], [-30, 8]], cl[i], 1.6) + '</g>'; }
  out += clipD('M-92 40 A92 92 0 1 0 92 40 A92 92 0 1 0 -92 40', inner);
  out += '<path d="M-70 -10 A92 92 0 0 1 20 -48" stroke="#fff" stroke-width="10" fill="none" opacity=".35" stroke-linecap="round"/>';
  out += solid([[-140, 152], [140, 152], [140, 186], [-140, 186]], "#e6e3da", 1.6);
  return place(x, y, s, out);
}

// ── blood cells. A red cell: the biconcave disc, a thick rim and the pale dimple, seen at angle a (0 face-on, 1 edge-on).
function rbc(x, y, r, tilt, rot) {
  var ry = r * (1 - .75 * (tilt || 0)), out = "";
  out += ell(0, 0, r, ry, "url(#prrbc)", 1.6) + ell(0, 0, r * .52, ry * .52, RBCL, 0, ' opacity=".55" filter="url(#prsoft)"') + ell(r * .1, ry * .12, r * .48, ry * .46, "none", 0, ' stroke="#7d1820" stroke-width="' + f(r * .12) + '" opacity=".25"');
  out += '<path d="M' + f(-r * .7) + ' ' + f(-ry * .55) + ' A' + f(r) + ' ' + f(ry) + ' 0 0 1 ' + f(r * .2) + ' ' + f(-ry * .95) + '" stroke="#fff" stroke-width="' + f(r * .1) + '" fill="none" opacity=".5" stroke-linecap="round"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ')', out);
}
// a platelet: resting = a small lens with its ring of microtubules and granules; act 0..1 = it rounds up and throws out
// spiky arms (pseudopods), granules move out and growth-factor specks leave it (o.release).
function platelet(x, y, r, o) {
  o = o || {}; var act = o.act || 0, t = now(), out = "", n = 9, seed = o.seed || 1, pts = [];
  if (act < .05) { for (var i = 0; i < 20; i++) { var a = i / 20 * Math.PI * 2; pts.push([Math.cos(a) * r, Math.sin(a) * r * .62]); } }
  else for (i = 0; i < n * 2; i++) { var a = i / (n * 2) * Math.PI * 2 + seed, L = i % 2 ? r * (1 + 1.3 * act * (.7 + .6 * rnd(seed * 9 + i))) : r * .82; pts.push([Math.cos(a) * L, Math.sin(a) * L * (1 - .3 * (1 - act))]); }
  out += solid(pts, act > .05 ? "#c7a8d6" : PLT, Math.max(1, r * .09), "prs");
  out += ell(0, 0, r * .72, r * .44 * (1 + act * .4), "none", 0, ' stroke="' + PLTD + '" stroke-width="' + f(r * .06) + '" opacity=".5"');
  for (i = 0; i < 9; i++) { var gx = (rnd(seed * 3 + i) - .5) * r * 1.1 * (1 - act * .4), gy = (rnd(seed * 5 + i * 1.7) - .5) * r * .7; out += '<circle cx="' + f(gx) + '" cy="' + f(gy) + '" r="' + f(r * (i % 3 ? .09 : .13)) + '" fill="' + (i % 4 ? "#7a3f8c" : "#2a2016") + '"/>'; }
  if (o.release) for (i = 0; i < 14; i++) { var aa = i * 2.4 + seed, d = r * (1.4 + ((t * .6 + rnd(i)) % 1) * 2.4 * o.release), col = ["#d9822b", "#3e8e6a", "#4a6f8a"][i % 3];
    out += '<g transform="translate(' + f(Math.cos(aa) * d) + ' ' + f(Math.sin(aa) * d) + ') rotate(' + f(aa * 57) + ')"><path d="M0 0 L' + f(r * .18) + ' ' + f(-r * .18) + ' M0 0 L' + f(-r * .18) + ' ' + f(-r * .18) + ' M0 0 V' + f(r * .22) + '" stroke="' + col + '" stroke-width="' + f(r * .08) + '" stroke-linecap="round"/></g>'; }
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(o.rot || 0) + ')', out);
}
// a white cell (neutrophil): pale round cell, granular, a lobed purple nucleus
function wbc(x, y, r) {
  var out = solid(ellPts(0, 0, r, r * .96, 26).map(function (p, i) { return [p[0] * (1 + .04 * Math.sin(i * 3)), p[1] * (1 + .04 * Math.cos(i * 2))]; }), WBC, 1.6, "prs");
  for (var i = 0; i < 30; i++) out += '<circle cx="' + f((rnd(i) - .5) * r * 1.5) + '" cy="' + f((rnd(i * 2.3) - .5) * r * 1.5) + '" r="' + f(r * .03) + '" fill="#b7a6c9"/>';
  out += shape([[-r * .5, -r * .2], [-r * .25, -r * .45], [0, -r * .2], [r * .25, -r * .45], [r * .5, -r * .15], [r * .3, r * .15], [r * .1, r * .4], [-r * .2, r * .3], [-r * .45, r * .15]], WBCN, 1.2);
  return G('translate(' + f(x) + ' ' + f(y) + ')', out);
}
// a round magnified field of blood (as through the microscope): red cells, platelets, a white cell in the yellow plasma.
// o.plt: how many platelets; o.rbc: how many red cells; o.act activation; o.ring colour.
function field(cx, cy, R, o) {
  o = o || {}; var t = now(), inner = '<rect x="' + (cx - R) + '" y="' + (cy - R) + '" width="' + (2 * R) + '" height="' + (2 * R) + '" fill="url(#prfield)"/>', i;
  var nR = o.rbc == null ? 14 : o.rbc, nP = o.plt == null ? 8 : o.plt;
  for (i = 0; i < nR; i++) { var a = rnd(i * 3.3) * 6.28, d = Math.sqrt(rnd(i * 7.1)) * R * .95; inner += rbc(cx + Math.cos(a) * d + Math.sin(t * .5 + i) * 2, cy + Math.sin(a) * d, R * .17, rnd(i * 1.9) * .8, rnd(i) * 180); }
  if (o.wbc) inner += wbc(cx + R * .35, cy + R * .4, R * .22);
  for (i = 0; i < nP; i++) { var a2 = rnd(i * 4.7 + 9) * 6.28, d2 = Math.sqrt(rnd(i * 2.9 + 3)) * R * .9; inner += platelet(cx + Math.cos(a2) * d2 + Math.sin(t + i) * 3, cy + Math.sin(a2) * d2 + Math.cos(t * .8 + i) * 2, R * .065, { act: o.act || 0, seed: i + 1, rot: i * 37, release: o.release }); }
  var out = '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 7) + '" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2"/>' + clipD('M' + (cx - R) + ' ' + cy + ' A' + R + ' ' + R + ' 0 1 0 ' + (cx + R) + ' ' + cy + ' A' + R + ' ' + R + ' 0 1 0 ' + (cx - R) + ' ' + cy, inner + '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="url(#prin)"/>');
  return out + '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + (o.ring || INK) + '" stroke-width="3.5"/>';
}

// ── the cut in the skin (a scratch, side view): the skin layers torn in a V down into a small vessel; blood comes out and
//  the platelets stick to the torn edge, turn spiky and pile into a plug with fibrin threads. plug 0..1.
//  Local box 0..640 × 0..786 (panel).
function wound(o) {
  o = o || {}; var out = "", t = now(), plug = o.plug == null ? 1 : o.plug;
  var surf = 200, cutL = 270, cutR = 370, deep = 470;
  var L = [[-10, surf], [cutL - 20, surf - 4], [cutL, surf + 6], [305, deep - 30], [312, 820], [-10, 820]], Rr = [[650, surf], [cutR + 20, surf - 4], [cutR, surf + 6], [335, deep - 30], [328, 820], [650, 820]];
  [L, Rr].forEach(function (S) { out += solid(S, DERM, 2.4, "prs") + clipTo(S, '<rect x="-20" y="' + (surf - 10) + '" width="680" height="40" fill="' + EPI + '"/><rect x="-20" y="' + (surf - 10) + '" width="680" height="10" fill="' + CORN + '"/>' +
    Array.apply(null, Array(40)).map(function (_, i) { var x0 = rnd(i * 3) * 640, y0 = 280 + rnd(i * 5) * 480; return line([[x0, y0], [x0 + 30, y0 + 8], [x0 + 60, y0 - 4]], COLD, 4, ' opacity=".7"'); }).join("") +
    '<rect x="-20" y="690" width="680" height="140" fill="' + FAT + '"/>' + Array.apply(null, Array(12)).map(function (_, i) { return ell(20 + i * 56, 750, 26, 22, FAT, 1.2, ' opacity=".9"'); }).join("")); });
  // the vessel crossing under the cut, torn open at the bottom of the V
  out += solid([[-10, 520], [300, 500], [300, 560], [-10, 580]], "#c0453d", 2) + solid([[340, 500], [650, 520], [650, 580], [340, 560]], "#c0453d", 2);
  out += line([[-10, 528], [296, 508]], "#e58a80", 3, ' opacity=".7"') + line([[344, 508], [650, 528]], "#e58a80", 3, ' opacity=".7"');
  // blood filling the cut, rising as it bleeds (less when plugged)
  var lvl = lerp(surf + 30, 420, plug);
  out += clipD('M' + cutL + ' ' + (surf + 6) + ' L305 ' + (deep - 30) + ' L312 600 L328 600 L335 ' + (deep - 30) + ' L' + cutR + ' ' + (surf + 6) + ' Z', '<rect x="250" y="' + f(lvl) + '" width="140" height="420" fill="' + BLOOD + '"/>');
  for (var i = 0; i < 10; i++) { var px = 300 + (rnd(i) - .5) * 40 + Math.sin(t + i) * 3, py = lerp(560, 470, rnd(i * 3)) - plug * 20; out += rbc(px, py, 9, rnd(i), i * 30); }
  // platelets sticking to the walls and to each other, spiky, with fibrin threads
  for (i = 0; i < 22; i++) { var side = i % 2 ? 1 : -1, yy = lerp(500, 300, rnd(i * 2.2)), xx = 320 + side * (lerp(14, 40, (500 - yy) / 200) - rnd(i) * 10) * plug + (1 - plug) * side * 60;
    out += platelet(xx, yy, 9, { act: plug, seed: i + 2, rot: i * 41 }); }
  if (plug > .3) for (i = 0; i < 14; i++) { var y0 = lerp(480, 310, rnd(i * 4.4)); out += line([[290, y0], [320, y0 + (rnd(i) - .5) * 30], [350, y0 + 10]], "#f4e9c9", 1.6, ' opacity="' + f(plug) + '"'); }
  return out;
}

// ── a fibroblast in the dermis: a long spindle cell with thin arms, an oval nucleus with nucleoli, and new collagen
//  fibres (wavy bundles of fibrils) coming out of it. work 0..1 (how much new collagen).
function fibroblast(x, y, s, o) {
  o = o || {}; var out = "", t = now(), w = o.work || 0;
  var body = [[-150, 0], [-90, -18], [-40, -34], [10, -36], [60, -24], [120, -10], [170, -2], [120, 10], [60, 28], [10, 38], [-40, 34], [-90, 18]];
  out += solid(body, "#e6b49a", 2, "prs");
  out += line([[-150, 0], [-200, -16], [-240, -10]], INK, 2) + line([[170, -2], [210, 12], [250, 6]], INK, 2) + line([[40, -34], [60, -70], [56, -100]], INK, 2);
  out += solid(ellPts(0, 0, 44, 22, 20), "#9c6db0", 1.8) + '<circle cx="-12" cy="-4" r="5" fill="#5a3a75"/><circle cx="14" cy="6" r="4" fill="#5a3a75"/>';
  for (var i = 0; i < 26; i++) out += '<circle cx="' + f(-120 + rnd(i) * 260) + '" cy="' + f((rnd(i * 3) - .5) * 30) + '" r="1.6" fill="#a0584a" opacity=".6"/>';
  if (w > 0) for (var b = 0; b < 4; b++) { var y0 = 70 + b * 26, L = 360 * w; var pts = []; for (var k = 0; k <= 12; k++) pts.push([-180 + k / 12 * L, y0 + Math.sin(k * 1.3 + b + t * .8) * 6]);
    out += line(pts, COLD, 12) + line(pts, COL, 8) + line(pts.map(function (p) { return [p[0], p[1] - 2]; }), "#fff", 2, ' opacity=".7"'); }
  return place(x, y, s, out);
}

// ── the block of facial skin (2.5D cut, after the skin-anatomy diagrams): stratum corneum, the epidermis with its wavy
//  ridges, the papillary and reticular dermis with collagen bundles, fibroblasts and capillary loops, the fat below.
//  Local box ~ -280..280 × -250..300. o.collagen 0..1 (how full the dermis is), o.needles 0..1 (micro-channels with
//  plasma going in), o.line 0..1 (a fine line on the surface; it fills in as collagen grows), o.plasma 0..1.
function skin(x, y, s, o) {
  o = o || {}; var out = "", t = now(), col = o.collagen == null ? .5 : o.collagen, nd = o.needles || 0, pl = o.plasma || 0, fl = o.line == null ? 0 : o.line;
  var depth = 70; // the top face recedes up-right
  var dip = function (x) { return fl * 28 * Math.exp(-Math.pow((x - 20) / 26, 2)); };
  var surfPts = []; for (var i = 0; i <= 28; i++) { var xx = -260 + i * 20; surfPts.push([xx, -150 + dip(xx)]); }
  // top face
  var topFace = [[-260, -150], [-260 + depth, -150 - depth * .6], [260 + depth, -150 - depth * .6], [260, -150]];
  out += solid(topFace, "#f2c3a9", 2.2, "prs");
  for (i = 0; i < 40; i++) { var u = rnd(i * 2.1), v = rnd(i * 4.3); out += '<circle cx="' + f(-250 + u * 500 + v * depth) + '" cy="' + f(-152 - v * depth * .6) + '" r="1.4" fill="#c98f76" opacity=".7"/>'; }
  if (fl > 0) out += line([[-10, -160], [20 + depth * .5, -150 - depth * .3 + 4], [60 + depth, -150 - depth * .6 + 2]], "#b5755d", 3 * fl);
  // side face of the block (right) to show it is solid
  out += solid([[260, -150], [260 + depth, -150 - depth * .6], [260 + depth, 230 - depth * .6], [260, 230]], "#d9a58c", 2);
  out += hatchBand([[268, -140], [268, 220]], 14, .6);
  // the front cut: layers
  var front = surfPts.concat([[260, 230], [-260, 230]]);
  var layers = '<rect x="-270" y="-170" width="560" height="420" fill="' + DERM + '"/>';
  // epidermis band with rete ridges
  var ep = []; for (i = 0; i <= 52; i++) { var xx2 = -260 + i * 10; ep.push([xx2, -110 + 9 * Math.sin(i * .9) + dip(xx2)]); }
  layers += '<path d="' + CR(surfPts, false) + ' L260 ' + f(-110 + 9 * Math.sin(52 * .9)) + ' ' + CR(ep.slice().reverse(), false).replace(/^M/, 'L') + ' Z" fill="' + EPI + '"/>';
  layers += line(surfPts.map(function (p) { return [p[0], p[1] + 6]; }), CORN, 10);
  layers += line(ep, EPID, 2);
  // fat lobules at the bottom
  layers += '<rect x="-270" y="150" width="560" height="100" fill="' + FAT + '"/>';
  for (i = 0; i < 11; i++) layers += solid(ellPts(-240 + i * 50, 190 + (i % 2) * 14, 26, 22, 14), FAT, 1.2);
  // collagen bundles in the dermis: wavy, many when col is high, thin and broken when low
  var nB = Math.round(10 + 34 * col);
  for (i = 0; i < nB; i++) { var y0 = -80 + rnd(i * 3.7) * 220, x0 = -270 + rnd(i * 1.3) * 200, L = 120 + rnd(i * 5) * 200, pts = [];
    for (var k = 0; k <= 8; k++) pts.push([x0 + k / 8 * L, y0 + Math.sin(k * 1.4 + i) * 7]);
    layers += line(pts, COLD, 9 * (.6 + .5 * col)) + line(pts, COL, 6 * (.6 + .5 * col)) + line(pts.map(function (p) { return [p[0], p[1] - 1.5]; }), "#fff", 1.4, ' opacity=".6"'); }
  // capillary loops under the epidermis
  for (i = 0; i < 6; i++) { var cx = -220 + i * 90; layers += line([[cx - 10, 20], [cx - 8, -80], [cx, -96], [cx + 8, -80], [cx + 10, 20]], VES, 3, ' opacity=".85"'); }
  layers += line([[-270, 22], [290, 18]], VES, 5, ' opacity=".7"') + line([[-270, 40], [290, 36]], VEIN, 5, ' opacity=".6"');
  // fibroblasts
  for (i = 0; i < 5; i++) layers += fibroblast(-200 + i * 110, -20 + (i % 2) * 90, .22, { work: o.work || 0 });
  // micro-needle channels with plasma
  if (nd > 0) for (i = 0; i < 8; i++) { var nx = -200 + i * 55, dd = 150 * nd; layers += '<path d="M' + (nx - 3) + ' ' + f(-150 + dip(nx)) + ' L' + nx + ' ' + f(-150 + dd + dip(nx)) + ' L' + (nx + 3) + ' ' + f(-150 + dip(nx)) + ' Z" fill="#7a2e2e" opacity=".75"/>';
    if (pl > 0) for (var q = 0; q < 6; q++) { var a = q * 1.05 + i, r = 8 + pl * 30 * ((t * .4 + q * .17) % 1); layers += '<circle cx="' + f(nx + Math.cos(a) * r) + '" cy="' + f(-150 + dd * .7 + Math.sin(a) * r * .6) + '" r="2.4" fill="' + PLASD + '" opacity="' + f(.9 - .6 * ((t * .4 + q * .17) % 1)) + '"/>'; } }
  out += clipTo(front, layers);
  out += '<path d="' + CR(front, true) + '" fill="#000" filter="url(#prsol)" opacity=".5"/><path d="' + CR(front, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  return place(x, y, s, out);
}

// ── the micro-needling pen (after the photos): a long white body with a grip band, the speed dial, the clear cartridge
//  at the tip with the needle plate. Local: the tip at (0,0), the pen lies along +x. o.on: the needles flicker.
function mpen(x, y, s, rot, o) {
  o = o || {}; var out = "", t = now(), k = o.on ? (Math.sin(t * 40) > 0 ? 1 : 0) : 0;
  out += solid([[0, -14], [26, -16], [44, -18], [44, 18], [26, 16], [0, 14]], "#e9f2f6", 1.8) + '<rect x="0" y="-14" width="44" height="28" fill="url(#prglass)" opacity=".8"/>';
  for (var i = 0; i < 6; i++) out += line([[-2 - k * 3, -10 + i * 4], [4, -10 + i * 4]], "url(#prmetx)", 1.6);
  out += solid([[44, -22], [300, -26], [340, -22], [350, 0], [340, 22], [300, 26], [44, 22]], WHITE, 2.2, "prs");
  out += solid([[110, -25], [190, -27], [190, 27], [110, 25]], "#8b949c", 1.8) + Array.apply(null, Array(9)).map(function (_, i) { return line([[116 + i * 9, -24], [116 + i * 9, 24]], "#5f676e", 1.4); }).join("");
  out += ell(250, -26, 14, 5, "#4a6f8a", 1.4) + line([[60, -14], [300, -18]], "#fff", 4, ' opacity=".7"');
  out += line([[350, 0], [420, 6], [480, 30]], "#3a3f4a", 4);
  return place(x, y, s, out, rot);
}

// ── the head from above (after the female-pattern thinning picture): the oval of the head, the parting down the middle
//  that widens toward the crown, hundreds of hairs combed out from it, the forehead and the nose tip at the bottom.
//  Local box -170..170 × -210..210. o.thin 0..1 (how wide the parting is), o.dots: injection points along the parting,
//  o.grow 0..1 (hair coming back thicker).
function scalpTop(x, y, s, o) {
  o = o || {}; var out = "", t = now(), th = o.thin == null ? .7 : o.thin, gr = o.grow || 0;
  var head = [[0, -205], [80, -190], [140, -140], [168, -60], [170, 30], [150, 110], [110, 170], [60, 200], [0, 208], [-60, 200], [-110, 170], [-150, 110], [-170, 30], [-168, -60], [-140, -140], [-80, -190]];
  out += ell(6, 10, 176, 214, INK, 0, ' opacity=".15" filter="url(#prsoft8)"');
  out += solid(head, HAIR, 2.6);
  // the scalp showing along the parting (a lens wider at the crown, top of the picture)
  var pw = function (yy) { return (4 + th * 46 * Math.pow(clamp((150 - yy) / 330), .8)) * (1 - .5 * gr); };
  var part = []; for (var yy = -190; yy <= 160; yy += 25) part.push([pw(yy), yy]); for (yy = 160; yy >= -190; yy -= 25) part.push([-pw(yy), yy]);
  out += clipTo(head, solid(part, "#e9b99c", 1.4) + '<path d="' + CR(part, true) + '" fill="url(#prv)" opacity=".6"/>');
  // hairs: strands combed out from the parting to the sides, thinner near the parting when thinning
  var strands = "";
  for (var i = 0; i < 700; i++) { var side = i % 2 ? 1 : -1, yy0 = -195 + rnd(i * 1.7) * 380, x0 = side * (pw(yy0) + rnd(i * 3.1) * 8), len = 80 + rnd(i * 5.3) * 120;
    var sparse = clamp((150 - yy0) / 330) * th * (1 - gr); if (rnd(i * 9.1) < sparse * .55 && Math.abs(x0) < 40) continue;
    var pts = [[x0, yy0], [x0 + side * len * .45, yy0 + len * .12], [x0 + side * len, yy0 + len * .32]];
    strands += line(pts, i % 3 ? HAIRL : "#5a3a28", 1 + rnd(i) * 1.2 + gr * .8, ' opacity=".9"'); }
  out += clipTo(head, strands);
  out += '<path d="' + CR(head, true) + '" fill="url(#prv)" opacity=".5"/>';
  // forehead and nose at the bottom (the face is toward the viewer's bottom)
  out += clipTo(head, '<ellipse cx="0" cy="205" rx="90" ry="36" fill="' + SKIN + '"/><ellipse cx="0" cy="205" rx="90" ry="36" fill="url(#prv)"/>') + line([[-88, 196], [-40, 176], [0, 172], [40, 176], [88, 196]], "#5a3a28", 3);
  if (o.dots) for (i = 0; i < 9; i++) { var dy = -170 + i * 36, k = clamp(o.dots * 9 - i); if (k <= 0) continue;
    [-1, 1].forEach(function (sd) { out += '<circle cx="' + f(sd * (pw(dy) * .6 + 6)) + '" cy="' + f(dy) + '" r="' + f(5 * k) + '" fill="' + PLAS + '" stroke="' + PLASD + '" stroke-width="1.4"/>' + '<circle cx="' + f(sd * (pw(dy) * .6 + 6)) + '" cy="' + f(dy) + '" r="' + f(2 * k) + '" fill="#c0392b"/>'; }); }
  return place(x, y, s, out);
}

// ── the scalp section with one hair follicle (after the hair-structure diagram): the stratum corneum and epidermis, the
//  dermis, the follicle (outer and inner root sheath around the shaft), the sebaceous gland, the arrector muscle, the bulb
//  wrapped round the dermal papilla with its capillary loop, the fat below.
//  Local box -200..200 × -260..260. o.state: "healthy" | "weak" (thin, short, shallow: miniaturised) | "dead" (no hair,
//  a fibrous streak, no papilla); o.plasma 0..1 yellow plasma round the bulb; o.grow 0..1 (weak → healthier).
function follicle(x, y, s, o) {
  o = o || {}; var out = "", t = now(), st = o.state || "healthy", gr = o.grow || 0, pl = o.plasma || 0;
  var W = 200, top = -180, epB = -130;
  var blk = [[-W, top], [W, top], [W, 260], [-W, 260]];
  var lay = '<rect x="' + (-W) + '" y="' + top + '" width="' + (2 * W) + '" height="460" fill="' + DERM + '"/>';
  var ep = []; for (var i = 0; i <= 40; i++) ep.push([-W + i * 10, epB + 8 * Math.sin(i * .8)]);
  lay += '<path d="M' + (-W) + ' ' + top + ' H' + W + ' V' + epB + ' ' + CR(ep.slice().reverse(), false).replace(/^M/, 'L') + ' Z" fill="' + EPI + '"/>' + '<rect x="' + (-W) + '" y="' + top + '" width="' + (2 * W) + '" height="9" fill="' + CORN + '"/>' + line(ep, EPID, 2);
  lay += '<rect x="' + (-W) + '" y="180" width="' + (2 * W) + '" height="90" fill="' + FAT + '"/>';
  for (i = 0; i < 9; i++) lay += solid(ellPts(-180 + i * 46, 215 + (i % 2) * 14, 24, 20, 14), FAT, 1.1);
  for (i = 0; i < 16; i++) { var y0 = -100 + rnd(i * 3.7) * 270, x0 = -W + rnd(i * 1.3) * 300, pts = []; for (var k = 0; k <= 6; k++) pts.push([x0 + k * 16, y0 + Math.sin(k * 1.4 + i) * 5]); lay += line(pts, COLD, 5, ' opacity=".8"'); }
  lay += line([[-W, 120], [-60, 110], [40, 130], [W, 116]], VES, 4, ' opacity=".7"') + line([[-W, 140], [-40, 134], [60, 150], [W, 140]], VEIN, 4, ' opacity=".6"');
  // the follicle geometry: depth and width by state
  var q = st === "healthy" ? 1 : st === "weak" ? lerp(.45, .85, gr) : 0, ang = -.18, bx = 20, by = lerp(-40, 150, q), hw = lerp(8, 22, q);
  var dir = [Math.sin(ang), -Math.cos(ang)];
  var P = function (d, side) { return [bx + dir[0] * d - dir[1] * side, by + dir[1] * d + dir[0] * side]; };
  var depthTop = by - top + 10;
  if (st !== "dead") {
    // outer root sheath
    var sh = [P(depthTop, -hw - 10), P(30, -hw - 10), P(0, -hw - 18), P(-28, -hw - 10), P(-36, 0), P(-28, hw + 10), P(0, hw + 18), P(30, hw + 10), P(depthTop, hw + 10)];
    lay += solid(sh, "#f0b8b0", 1.8);
    // sebaceous gland: a lobed sac off the sheath
    var sg = P(depthTop * .62, hw + 10); lay += solid([[sg[0], sg[1] - 14], [sg[0] + 26, sg[1] - 24], [sg[0] + 46, sg[1] - 10], [sg[0] + 50, sg[1] + 14], [sg[0] + 30, sg[1] + 26], [sg[0] + 8, sg[1] + 18]], "#f3d58e", 1.6) +
      '<circle cx="' + f(sg[0] + 24) + '" cy="' + f(sg[1]) + '" r="5" fill="#e3b85a"/><circle cx="' + f(sg[0] + 38) + '" cy="' + f(sg[1] + 8) + '" r="4" fill="#e3b85a"/>';
    // arrector pili muscle: from the sheath to the epidermis, a striped band
    var am0 = P(depthTop * .45, hw + 12), am1 = [am0[0] + 110, epB + 20]; lay += line([am0, [am0[0] + 60, am0[1] - 50], am1], "#c4675b", 9) + line([am0, [am0[0] + 60, am0[1] - 50], am1], "#e08a7d", 4);
    // bulb round the dermal papilla, with its capillary loop
    lay += solid([P(18, -hw - 6), P(-6, -hw - 8), P(-24, -hw * .6), P(-28, 0), P(-24, hw * .6), P(-6, hw + 8), P(18, hw + 6)], "#b06a3e", 1.8);
    lay += solid([P(8, -hw * .5), P(-10, -hw * .55), P(-26, 0), P(-10, hw * .55), P(8, hw * .5)], "#e7a08f", 1.4) + line([P(-26, -2), P(-4, -3), P(6, 0), P(-4, 3), P(-26, 2)], VES, 2.2);
    // the hair shaft from the bulb up and out of the skin, thick and dark when healthy, thin and pale when weak
    var hwid = lerp(3, 11, q), out1 = [P(14, -hwid), P(depthTop, -hwid), P(depthTop + 60 + 90 * q, -hwid * .7 + 10), P(depthTop + 64 + 90 * q, 10), P(depthTop + 60 + 90 * q, hwid * .7 + 10), P(depthTop, hwid), P(14, hwid)];
    lay += solid(out1, q > .7 ? HAIR : "#8a6a50", 1.6);
    lay += line([P(18, 0), P(depthTop + 50, 2)], "#9b7454", 1.5, ' opacity=".7"');
    if (pl > 0) for (i = 0; i < 26; i++) { var a = i * 2.39, r = 26 + 40 * ((t * .3 + rnd(i)) % 1), c = P(0, 0); lay += '<circle cx="' + f(c[0] + Math.cos(a) * r) + '" cy="' + f(c[1] + Math.sin(a) * r * .8) + '" r="3" fill="' + PLASD + '" opacity="' + f(pl * (.9 - .7 * ((t * .3 + rnd(i)) % 1))) + '"/>'; }
  } else {
    // dead: a pale fibrous streak where the follicle was, no papilla, closed at the top
    lay += line([[bx + 6, -30], [bx + 2, 40], [bx - 2, 110]], "#e8d6c8", 14) + [0, 1, 2, 3].map(function (k) { return line([[bx + 2 + k * 3, -24], [bx - 2 + k * 2, 100]], "#c9b2a0", 1.2); }).join("");
    lay += solid([[bx - 30, epB - 2], [bx + 30, epB - 2], [bx + 24, epB + 8], [bx - 24, epB + 8]], "#e9c2b7", 1.2);
  }
  out += clipTo(blk, lay);
  // the hair above the surface (outside the clip)
  if (st !== "dead") { var hs = P(depthTop - 4, 0), hl = 70 + 160 * q; out += line([hs, [hs[0] - 20, hs[1] - hl * .5], [hs[0] - 10 - 40 * q, hs[1] - hl]], q > .7 ? HAIR : "#8a6a50", lerp(3, 11, q)) + line([[hs[0] - 2, hs[1] - 6], [hs[0] - 18, hs[1] - hl * .5]], q > .7 ? HAIRL : "#c4a688", 1.6, ' opacity=".8"'); }
  out += '<path d="' + CR(blk, true) + '" fill="#000" filter="url(#prsol)" opacity=".45"/>' + rr(-W, top, 2 * W, 440, 0, "none", 2.4);
  return place(x, y, s, out);
}

// ── a seedling with its roots in a cut of soil and fertilizer pellets falling to the root (the analogy for the follicle)
function seedling(x, y, s, o) {
  o = o || {}; var out = "", t = now(), k = o.k == null ? 1 : o.k;
  out += solid([[-140, 0], [140, 0], [140, 150], [-140, 150]], "#8a6440", 2, "prs");
  for (var i = 0; i < 30; i++) out += '<circle cx="' + f(-130 + rnd(i) * 260) + '" cy="' + f(10 + rnd(i * 3) * 130) + '" r="' + f(2 + rnd(i * 2) * 3) + '" fill="#6b4c2f"/>';
  out += line([[0, 0], [-4, 40], [-20, 80], [-40, 110]], "#e9dcc0", 3) + line([[-4, 40], [20, 80], [34, 120]], "#e9dcc0", 3) + line([[-2, 20], [-30, 50]], "#e9dcc0", 2) + line([[-10, 70], [10, 130]], "#e9dcc0", 2);
  out += line([[0, 0], [2, -40], [0, -90]], "#4f8a3a", 5 + 2 * k);
  out += solid([[0, -60], [-30, -80], [-60, -76], [-40, -56]], "#6aa84f", 1.6) + solid([[2, -80], [34, -104], [66, -100], [40, -76]], "#6aa84f", 1.6) + solid([[0, -90], [-14, -120], [0, -140], [14, -120]], "#7cc05e", 1.6);
  for (i = 0; i < 8; i++) { var yy = 40 + ((t * 30 + i * 18) % 90); out += '<circle cx="' + f(-50 + i * 14) + '" cy="' + f(yy) + '" r="4" fill="#f2cf63" stroke="#a0782a" stroke-width="1"/>'; }
  return place(x, y, s, out);
}

// ── the megakaryocyte in the bone marrow (after a marrow smear and the marrow diagram): a giant cell with a many-lobed
//  nucleus and granular pink cytoplasm, sitting by a marrow blood channel; its long arms (proplatelets) reach through
//  the channel wall and pinch off platelets that drift away with the red cells. Local box 0..640 × 0..786.
function megakaryocyte(o) {
  o = o || {}; var out = "", t = now();
  // the marrow background: fat cells and small marrow cells
  out += '<rect width="640" height="786" fill="#f1d9d2"/>';
  for (var i = 0; i < 18; i++) out += solid(ellPts(rnd(i) * 640, 420 + rnd(i * 3) * 380, 34, 30, 14), "#fbf3df", 1.2);
  for (i = 0; i < 60; i++) out += '<circle cx="' + f(rnd(i * 2.1) * 640) + '" cy="' + f(400 + rnd(i * 4.3) * 380) + '" r="' + f(8 + rnd(i) * 5) + '" fill="#8e6aa6" stroke="#2a2016" stroke-width="1" opacity=".75"/>';
  // the marrow sinus (a blood channel) across the top, with flowing red cells
  out += solid([[-10, 120], [650, 100], [650, 300], [-10, 320]], "#f6d7cf", 2.4) + line([[-10, 120], [650, 100]], "#c97b6e", 4) + line([[-10, 320], [650, 300]], "#c97b6e", 4);
  for (i = 0; i < 14; i++) out += rbc(((rnd(i) * 640 + t * 40) % 700) - 30, 150 + rnd(i * 3) * 130, 18, rnd(i * 5) * .8, i * 30);
  // the giant cell
  var C = [320, 470], R = 150, cell = [];
  for (i = 0; i < 30; i++) { var a = i / 30 * 6.28; cell.push([C[0] + Math.cos(a) * R * (1 + .05 * Math.sin(i * 3)), C[1] + Math.sin(a) * R * .9 * (1 + .05 * Math.cos(i * 2))]); }
  out += solid(cell, "#d7b6e0", 2.6, "prs");
  for (i = 0; i < 160; i++) { var a3 = rnd(i) * 6.28, d3 = Math.sqrt(rnd(i * 3.3)) * R * .9; out += '<circle cx="' + f(C[0] + Math.cos(a3) * d3) + '" cy="' + f(C[1] + Math.sin(a3) * d3 * .9) + '" r="1.8" fill="#b26aa0" opacity=".7"/>'; }
  // the lobed nucleus
  var lobes = [[-40, -20, 40], [10, -40, 38], [50, -5, 36], [20, 35, 40], [-30, 30, 34]];
  lobes.forEach(function (l) { out += solid(ellPts(C[0] + l[0], C[1] + l[1], l[2], l[2] * .85, 16), "#6c3f93", 1.6); });
  out += '<circle cx="' + (C[0] + 10) + '" cy="' + (C[1] - 40) + '" r="6" fill="#3d1f5a"/><circle cx="' + (C[0] - 34) + '" cy="' + (C[1] + 26) + '" r="5" fill="#3d1f5a"/>';
  // proplatelet arms reaching up into the channel and beads pinching off as platelets
  [[250, 330, 220, 230], [330, 322, 340, 200], [410, 340, 460, 220]].forEach(function (p, j) {
    out += line([[p[0], p[1] + 10], [(p[0] + p[2]) / 2, (p[1] + p[3]) / 2 + 10], [p[2], p[3]]], "#d7b6e0", 12) + line([[p[0], p[1] + 10], [(p[0] + p[2]) / 2, (p[1] + p[3]) / 2 + 10], [p[2], p[3]]], INK, 1.4, ' opacity=".6"');
    for (var b = 0; b < 3; b++) { var u = b / 3, bx = lerp(p[0], p[2], u + .2), by = lerp(p[1], p[3], u + .2); out += ell(bx, by, 9, 7, "#cfa9db", 1.4); }
    var drift = (t * 25 + j * 60) % 200; out += platelet(p[2] + drift, p[3] - 20 - drift * .1, 12, { seed: j + 3, rot: j * 40 });
  });
  return out;
}

// ── a blister pack of tablets (blood thinners): foil back, clear domes over white tablets, scored. Local -110..110 × -70..70
function blister(x, y, s) {
  var out = solid(rrPts(-110, -70, 220, 140, 10), "url(#prmety)", 2.2);
  for (var r = 0; r < 2; r++) for (var c = 0; c < 5; c++) { var cx = -84 + c * 42, cy = -32 + r * 64; out += ell(cx, cy, 16, 16, "#f6f6f3", 1.6) + ell(cx, cy, 16, 16, "url(#prv)", 0) + line([[cx - 10, cy], [cx + 10, cy]], "#c9c6bd", 1.6) + '<path d="M' + (cx - 9) + ' ' + (cy - 9) + ' A13 13 0 0 1 ' + (cx + 4) + ' ' + (cy - 12) + '" stroke="#fff" stroke-width="2.5" fill="none"/>'; }
  return place(x, y, s, out);
}

// ── a sealed sterile pack (a syringe in its paper-and-plastic pouch), and an alcohol swab sachet
function sterilePack(x, y, s, rot) {
  var out = solid([[-170, -40], [170, -40], [170, 40], [-170, 40]], "#f3efe6", 2, "prs") + '<rect x="-160" y="-30" width="320" height="60" fill="#dfe9ee" opacity=".7"/>';
  out += syringe(-150, 0, .9, 0, { fill: 0, col: PLAS });
  out += '<path d="M-170 -40 L-150 -40 L-150 40 L-170 40 Z" fill="#cfd8de"/>' + Array.apply(null, Array(10)).map(function (_, i) { return line([[-168, -36 + i * 8], [-152, -34 + i * 8]], "#9aa6ae", 1); }).join("");
  return place(x, y, s, out, rot);
}

// ── a dirty, reused needle (for the ✗ side): a rusty-spotted needle on a stained tray with a germ cloud
function germs(x, y, s) {
  var out = "", t = now();
  for (var i = 0; i < 14; i++) { var a = i * 2.4, r = 20 + rnd(i) * 60, px = Math.cos(a) * r + Math.sin(t * 1.4 + i) * 4, py = Math.sin(a) * r * .7;
    out += '<g transform="translate(' + f(px) + ' ' + f(py) + ') rotate(' + f(i * 40) + ')">' + solid([[-10, -5], [10, -5], [12, 0], [10, 5], [-10, 5], [-12, 0]], i % 2 ? "#7fae52" : "#a9c25a", 1.2) + line([[12, 0], [18, -3]], INK, 1) + '</g>'; }
  return place(x, y, s, out);
}

return { DEFS: DEFS, C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PLAS: PLAS, PLASD: PLASD, BLOOD: BLOOD, GLOVE: GLOVE, GLOVED: GLOVED, SKIN: SKIN, SKIND: SKIND, HAIR: HAIR },
  tube: tube, syringe: syringe, centrifuge: centrifuge, armDraw: armDraw, washer: washer, rbc: rbc, platelet: platelet, wbc: wbc, field: field,
  wound: wound, fibroblast: fibroblast, skin: skin, mpen: mpen, scalpTop: scalpTop, follicle: follicle, seedling: seedling, megakaryocyte: megakaryocyte,
  blister: blister, sterilePack: sterilePack, germs: germs, line: line, shape: shape, solid: solid, place: place, ell: ell, rr: rr, clipTo: clipTo, rnd: rnd, now: now };
})();
