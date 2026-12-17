/* «السيجارة اللي بتسرقك قبل ما تموّتك» — the episode's own drawings, in the «اسكتش» hand after «الولادة» and «مكبس الرموش»:
   solid fills with volume (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade
   side, real shapes from the reference pictures in refs/SOURCES.md:
     the cigarette (macro photos: tipping paper, laid paper, burn line, ember cone, flaky ash, smoke), a pack, an ashtray;
     the artery wall in section (intima, wavy internal elastic lamina, smooth-muscle media, adventitia, vasa vasorum);
     red blood cells (SEM: the biconcave disc), haemoglobin with its four chains and haem seats, O2 and CO;
     spermatozoa (SEM micrographs: head with acrosome, nucleus, midpiece with the mitochondrial helix, tail) on the
     porous filter of the micrograph, and DNA (the double helix, broken);
     the heart (traced from an anterior photo: great vessels, auricles, fat in the grooves, coronary arteries and veins);
     skin in a cut block (epidermis, papillae, collagen bundles, elastin, fibroblasts, capillary loops, hair, glands, fat);
     a burlap seed sack and a car's tailpipe; two garden hoses; a staircase; a bathroom mirror; a wall clock; a calendar.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var SM = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", GREY = "#6d6a64";
var C = { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, GREY: GREY, RED: "#b8322a", TEAL: "#4f8a7a" };
var CIGW = "#f6f3ec", CIGWD = "#d9d3c6", TIP = "#d99a52", TIPD = "#b0702f", TIPL = "#f0c487", ASH = "#8e8a84", ASHD = "#55524e", ASHL = "#c9c5be",
    EMB = "#d9481f", EMBL = "#ffb23a", CHAR = "#3a2418", TOB = "#8a5a2b", TOBD = "#5e3a18", TOBL = "#b98446",
    BLOOD = "#a3261f", BLOODD = "#6e130f", RBC = "#c8392c", RBCD = "#8e1f17", RBCL = "#e9705c",
    MUS = "#c96a5c", MUSD = "#a24a3e", MUSL = "#e39486", ADV = "#ead7b4", ADVD = "#cdb487", INT = "#f3dccf",
    SPERM = "#e9e6df", SPERMD = "#a9a49b", SEM = "#5d5d5f", SEMD = "#3c3c3e",
    HRT = "#e3a679", HRTD = "#b86f4a", HRTL = "#f4cda6", FAT = "#f0d27a", AUR = "#e59a8c", AURD = "#bf6e62", VES = "#c2a1b4",
    SKIN = "#f0c2a6", SKIND = "#d39678", EPI = "#f2b9a0", DERM = "#f7e2d6", COLL = "#c47aa1", COLLD = "#8f4c74", ELA = "#3fa6a8", FATY = "#f2d56b", FATYD = "#d0ad3c",
    BURL = "#c9a46b", BURLD = "#9a7440", BURLL = "#e4c895", GRAIN = "#c7903f", GRAIND = "#8f5f22",
    CHROME = "#c9cfd4", CHROMED = "#7f888f", HOSEG = "#4f8a4a", HOSEGD = "#2f5f2c", MUD = "#7a5a37", MUDD = "#4f3820",
    WOOD = "#b98a58", WOODD = "#8a5f36", WOODL = "#d9b282";
var DEFS = '<defs><pattern id="smh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<radialGradient id="smv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="sms" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="smin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  // a cylinder lying along x: light band near the top, dark at the bottom
  '<linearGradient id="smcyl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2016" stop-opacity=".18"/><stop offset=".18" stop-color="#fff" stop-opacity=".55"/><stop offset=".34" stop-color="#fff" stop-opacity=".1"/><stop offset=".75" stop-color="#2a2016" stop-opacity=".12"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></linearGradient>' +
  '<linearGradient id="smcylx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2016" stop-opacity=".35"/><stop offset=".22" stop-color="#fff" stop-opacity=".45"/><stop offset=".4" stop-color="#fff" stop-opacity=".05"/><stop offset=".8" stop-color="#2a2016" stop-opacity=".15"/><stop offset="1" stop-color="#2a2016" stop-opacity=".45"/></linearGradient>' +
  '<linearGradient id="smchrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".3" stop-color="#cfd5d9"/><stop offset=".5" stop-color="#7d868d"/><stop offset=".62" stop-color="#e9ecee"/><stop offset=".85" stop-color="#9aa3a9"/><stop offset="1" stop-color="#5c646b"/></linearGradient>' +
  '<radialGradient id="smember" cx=".35" cy=".5" r=".7"><stop offset="0" stop-color="#fff3b0"/><stop offset=".25" stop-color="#ffb23a"/><stop offset=".55" stop-color="#e2541f"/><stop offset=".85" stop-color="#8e2412"/><stop offset="1" stop-color="#3a1208"/></radialGradient>' +
  '<radialGradient id="smglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff9a3a" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="smrbc" cx=".42" cy=".38" r=".62"><stop offset="0" stop-color="#ee8a74"/><stop offset=".5" stop-color="#c8392c"/><stop offset="1" stop-color="#7c1a12"/></radialGradient>' +
  '<radialGradient id="smdimple" cx=".55" cy=".6" r=".5"><stop offset="0" stop-color="#5e0f0a" stop-opacity=".55"/><stop offset=".7" stop-color="#8e1f17" stop-opacity=".25"/><stop offset="1" stop-color="#8e1f17" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="smsemfield" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#77777a"/><stop offset=".7" stop-color="#58585b"/><stop offset="1" stop-color="#3a3a3c"/></radialGradient>' +
  '<radialGradient id="smheart" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#f6d2ae"/><stop offset=".5" stop-color="#e3a679"/><stop offset="1" stop-color="#a95f3e"/></radialGradient>' +
  '<radialGradient id="smlumen" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#b8322a"/><stop offset=".8" stop-color="#8e1f17"/><stop offset="1" stop-color="#5e0f0a"/></radialGradient>' +
  '<linearGradient id="smglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfe9ec"/><stop offset=".45" stop-color="#c3d3d8"/><stop offset="1" stop-color="#9fb3ba"/></linearGradient>' +
  '<linearGradient id="smfadeB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>' +
  '<filter id="smsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="smsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="smsoft2"><feGaussianBlur stdDeviation="7"/></filter><filter id="smsoft1"><feGaussianBlur stdDeviation="1.2"/></filter>' +
  '<filter id="smblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  // smoke: soft turbulent wisps
  '<filter id="smsmoke" x="-30%" y="-30%" width="160%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="18" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation="2.2"/></filter>' +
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
function P(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; }
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner) { var id = "smc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "smc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#smh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'smv') + ')" stroke="none"/>' + (id === 'smin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#smsol)"/>'); }
function volD(d, id) { return '<path d="' + d + '" fill="url(#' + (id || 'smv') + ')" stroke="none"/><path d="' + d + '" fill="#000" filter="url(#smsol)"/>'; }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function solidD(d, fill, sw, id) { return '<path d="' + d + '" fill="' + fill + '"/>' + volD(d, id) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function circ(cx, cy, r, fill, sw, ex) { return '<circle cx="' + f(cx) + '" cy="' + f(cy) + '" r="' + f(r) + '" fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function rect(x, y, w, h, fill, sw, rx, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '"' + (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' + (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + (ex || '') + '/>'; }
function txt(x, y, s, size, col, w, anchor, fam) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="' + (anchor || "middle") + '" style="font:' + (w || 800) + ' ' + size + 'px ' + (fam || "'Noto Sans Arabic'") + ';fill:' + (col || INK) + '">' + s + '</text>'; }
function ring(cx, cy, r0, r1, fill, ex) { return '<path d="M' + f(cx + r1) + ' ' + f(cy) + ' A' + f(r1) + ' ' + f(r1) + ' 0 1 0 ' + f(cx - r1) + ' ' + f(cy) + ' A' + f(r1) + ' ' + f(r1) + ' 0 1 0 ' + f(cx + r1) + ' ' + f(cy) + ' Z M' + f(cx + r0) + ' ' + f(cy) + ' A' + f(r0) + ' ' + f(r0) + ' 0 1 1 ' + f(cx - r0) + ' ' + f(cy) + ' A' + f(r0) + ' ' + f(r0) + ' 0 1 1 ' + f(cx + r0) + ' ' + f(cy) + ' Z" fill="' + fill + '" fill-rule="evenodd"' + (ex || '') + '/>'; }
function circPts(cx, cy, r, n, jit, seed) { var o = []; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, rr = r * (1 + (jit || 0) * (rnd(i * 3.3 + (seed || 0)) - .5)); o.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); } return o; }

// ════════ SMOKE (after photos of cigarette smoke on black): thin rising ribbons that curl and split, wider and fainter as
//  they rise; a soft body behind and crisp thin strands in front. Rises from (x, y) up to height h; wind bends it right. ══
function smoke(x, y, h, o) {
  o = o || {}; var t = now(), out = "", n = o.n || 5, col = o.col || "#9aa4ad", w0 = o.w || 1, seed = o.seed || 0, wind = o.wind == null ? 30 : o.wind, op = o.op == null ? 1 : o.op;
  for (var k = 0; k < n; k++) {
    var pts = [], ph = rnd(k + seed) * 6.28, amp = 10 + rnd(k * 7 + seed) * 22;
    for (var i = 0; i <= 14; i++) { var u = i / 14, yy = y - u * h, sway = Math.sin(u * 7 + ph - t * 1.6) * amp * u + Math.sin(u * 15 + ph * 2 - t * 2.4) * 5 * u + wind * u * u + (k - n / 2) * 6 * u; pts.push([x + sway, yy]); }
    out += line(pts, col, (6 + k * 2) * w0, ' opacity="' + f(.14 * op) + '" filter="url(#smsoft)"');
    out += line(pts.slice(0, 12), col, 1.4 * w0, ' opacity="' + f(.55 * op) + '"');
    out += line(pts.slice(0, 9).map(function (p, i) { return [p[0] + 3 + i * .6, p[1]]; }), "#fff", .8 * w0, ' opacity="' + f(.5 * op) + '"');
  }
  return out;
}
// a puff of exhaled smoke: overlapping soft lobes drifting from (x, y) along dir
function puff(x, y, r, o) {
  o = o || {}; var t = now(), out = "", col = o.col || "#c9cfd4", seed = o.seed || 1, dx = o.dx == null ? 1 : o.dx, k = o.k == null ? 1 : o.k;
  for (var i = 0; i < 9; i++) { var u = i / 8, px = x + dx * u * r * 2.2 + Math.sin(t + i) * 4, py = y - u * r * .5 + (rnd(i + seed) - .5) * r * .7, rr = r * (.35 + .5 * u) * k;
    out += circ(px, py, rr, col, 0, ' opacity="' + f(.22 * (1 - u * .4)) + '" filter="url(#smsoft2)"'); }
  for (i = 0; i < 6; i++) { var a = rnd(i * 5 + seed) * 6.28, px2 = x + dx * (r * .6 + i * r * .3), py2 = y + Math.sin(a) * r * .3;
    out += '<path d="M' + f(px2) + ' ' + f(py2) + ' q' + f(dx * r * .3) + ' ' + f(-r * .25) + ' ' + f(dx * r * .55) + ' 0 t' + f(dx * r * .5) + ' ' + f(r * .1) + '" stroke="#fff" stroke-width="1.1" fill="none" opacity=".45"/>'; }
  return out;
}

// ════════ 1. THE CIGARETTE (after macro photos): mouth end with the filter's fibres, cork-pattern tipping paper with its
//  gold ring, the white laid paper with its seam, the charred burn line, the glowing ember cone and the flaky ash with its
//  rings and cracks. Lying along x, filter at -260, ember at +215. o.ash (0..1 length of ash), o.puff (0..1 ember brightness),
//  o.cut (0..1 cut-away window showing the tobacco), o.smoke (true), o.burn (0..1 how much has burnt away) ══
function cigarette(x, y, s, o) {
  o = o || {}; var t = now(), out = "", R = 25, puff = o.puff == null ? .3 : o.puff, burn = o.burn || 0, ashL = (o.ash == null ? .6 : o.ash) * 90;
  var x1 = 205 - burn * 260;   // the burn line
  // cast shadow under it
  out += ell(-20 + x1 / 4, R + 22, 260, 9, INK, 0, ' opacity=".14" filter="url(#smsoft)"');
  // ── the paper body ──
  var body = [[-120, -R], [x1, -R], [x1, R], [-120, R]];
  out += '<path d="' + P(body) + '" fill="' + CIGW + '"/>';
  // laid lines (the paper's fine ribs) and a few faint wrinkles
  for (var lx = -116; lx < x1; lx += 4.2) out += '<path d="M' + f(lx) + ' ' + f(-R + 1) + ' V' + f(R - 1) + '" stroke="#cfc8b8" stroke-width=".6" opacity="' + f(.35 + rnd(lx) * .25) + '"/>';
  out += line([[-110, -R + 7], [x1 - 6, -R + 7]], "#bfb7a6", 1, ' opacity=".7"');   // the glued seam
  out += line([[-110, -R + 9.5], [x1 - 6, -R + 9.5]], "#fff", 1, ' opacity=".8"');
  // the cut-away window: tobacco shreds inside
  if (o.cut) { var cw0 = -60, cw1 = lerp(-60, x1 - 30, o.cut), tob = "";
    tob += rect(cw0, -R + 3, cw1 - cw0, 2 * R - 6, TOBD);
    for (var i = 0; i < 260; i++) { var tx = cw0 + rnd(i * 1.7) * (cw1 - cw0), ty = -R + 4 + rnd(i * 2.9) * (2 * R - 8), a = (rnd(i * 4.1) - .5) * 2.4, L = 8 + rnd(i * 5.3) * 16, cu = (rnd(i * 6.7) - .5) * 9;
      var col = [TOB, TOBL, TOBD, "#a06b33", "#c79552"][i % 5];
      tob += '<path d="M' + f(tx) + ' ' + f(ty) + ' q' + f(Math.cos(a) * L / 2 - Math.sin(a) * cu) + ' ' + f(Math.sin(a) * L / 2 + Math.cos(a) * cu) + ' ' + f(Math.cos(a) * L) + ' ' + f(Math.sin(a) * L) + '" stroke="' + col + '" stroke-width="' + f(1.2 + rnd(i * 8.1) * 1.6) + '" fill="none" stroke-linecap="round"/>'; }
    tob += rect(cw0, -R + 3, cw1 - cw0, 2 * R - 6, "url(#smcyl)");
    out += tob + '<path d="M' + f(cw0) + ' ' + f(-R + 3) + ' L' + f(cw0 - 4) + ' 0 L' + f(cw0) + ' ' + f(R - 3) + '" stroke="' + INK + '" stroke-width="1.6" fill="' + CIGW + '"/>' +
      '<path d="M' + f(cw0) + ' ' + f(-R + 3) + ' H' + f(cw1) + ' M' + f(cw0) + ' ' + f(R - 3) + ' H' + f(cw1) + '" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<path d="M' + f(cw1) + ' ' + f(-R + 3) + ' q4 ' + f(R - 3) + ' 0 ' + f(2 * R - 6) + '" stroke="' + INK + '" stroke-width="1.4" fill="none"/>'; }
  out += '<path d="' + P(body) + '" fill="url(#smcyl)"/>';
  // brown nicotine stain creeping back from the burn line
  out += '<path d="M' + f(x1 - 34) + ' ' + f(-R) + ' H' + f(x1) + ' V' + f(R) + ' H' + f(x1 - 40) + ' q8 -' + f(R) + ' 6 -' + f(2 * R) + 'Z" fill="#c9a26a" opacity=".35" filter="url(#smsoft1)"/>';
  // ── the tipping paper (cork pattern) ──
  var tip = [[-260, -R], [-120, -R], [-120, R], [-260, R]];
  out += '<path d="' + P(tip) + '" fill="' + TIP + '"/>';
  for (i = 0; i < 520; i++) { var px = -258 + rnd(i * 3.7) * 136, py = -R + 1 + rnd(i * 9.1) * (2 * R - 2), rr = .6 + rnd(i * 1.3) * 1.8;
    out += ell(px, py, rr * 1.4, rr, i % 3 ? TIPD : TIPL, 0, ' opacity="' + f(.35 + rnd(i) * .4) + '"'); }
  out += '<path d="' + P(tip) + '" fill="url(#smcyl)"/>';
  out += rect(-124, -R, 4, 2 * R, "#d8b04a") + line([[-124, -R], [-124, R]], "#a7842a", .8) + line([[-120, -R], [-120, R]], "#f4dc8a", .8);   // the gold ring
  out += line([[-200, -R + 2], [-200, R - 2]], TIPD, .8, ' opacity=".5"');   // a faint ventilation-hole row
  for (i = 0; i < 9; i++) out += circ(-200, -R + 5 + i * 5, .9, "#6d4a20", 0, ' opacity=".6"');
  // outline of the whole stick
  out += '<path d="M' + f(x1) + ' ' + f(-R) + ' H-260 M' + f(x1) + ' ' + f(R) + ' H-260" stroke="' + INK + '" stroke-width="2.4"/>';
  // the mouth end: the filter's face, cellulose fibres, the paper rim
  out += ell(-260, 0, 9, R, "#f3efe4", 2.2);
  for (i = 0; i < 70; i++) { var fa = rnd(i * 2.2) * 6.28, fr = Math.sqrt(rnd(i * 4.4)) * .9; out += circ(-260 + Math.cos(fa) * 9 * fr, Math.sin(fa) * R * fr, .8, "#c8bfae", 0, ' opacity=".8"'); }
  out += ell(-258, 0, 6, R - 4, "none", 0, ' stroke="#bdb3a0" stroke-width="1"');
  // ── the burn line: a charred, ragged ring, glowing in its cracks ──
  var bl = []; for (i = 0; i <= 14; i++) bl.push([x1 + (rnd(i * 3.1) - .5) * 7, -R + i / 14 * 2 * R]);
  out += '<path d="M' + f(x1 - 9) + ' ' + f(-R) + ' ' + bl.map(function (p) { return 'L' + f(p[0] + 4) + ' ' + f(p[1]); }).join(" ") + ' L' + f(x1 - 9) + ' ' + f(R) + ' Z" fill="' + CHAR + '" opacity=".8"/>';
  out += line(bl.map(function (p) { return [p[0] - 8, p[1]]; }), "#6b4428", 2.2, ' opacity=".7"');
  out += line(bl.map(function (p) { return [p[0] + 3, p[1]]; }), EMBL, 1.4, ' opacity="' + f(.5 + puff * .5) + '"');
  // ── the ember cone ──
  var ex0 = x1 + 4, ex1 = x1 + 34;
  out += circ(ex1 - 6, 0, 60 + puff * 30, "url(#smglow)", 0, ' opacity="' + f(.4 + puff * .6) + '"');
  var cone = [[ex0, -R], [ex1 - 4, -R + 4], [ex1 + 6, -12], [ex1 + 9, 0], [ex1 + 6, 12], [ex1 - 4, R - 4], [ex0, R]];
  out += shape(cone, "url(#smember)", 2);
  // dark crust plates over the glow, with bright seams between them (they breathe with the puff)
  for (i = 0; i < 16; i++) { var cy = -R + 4 + rnd(i * 2.3) * (2 * R - 8), cx = ex0 + 3 + rnd(i * 5.9) * (ex1 - ex0 - 2) * (1 - Math.abs(cy) / R * .4), cr = 3 + rnd(i * 3.3) * 5;
    out += P([[cx - cr, cy - cr * .5], [cx + cr * .3, cy - cr], [cx + cr, cy - cr * .1], [cx + cr * .4, cy + cr * .8], [cx - cr * .6, cy + cr * .6]]).replace(/^/, '<path d="') + '" fill="' + (i % 3 ? "#3a1e14" : "#5a2a18") + '" opacity="' + f(.85 - puff * .4) + '"/>'; }
  for (i = 0; i < 8; i++) out += circ(ex0 + 8 + rnd(i * 7.1) * 22, (rnd(i * 2.7) - .5) * 30, 1.4 + puff * 1.4, "#fff1a6", 0, ' opacity="' + f(.3 + puff * .7 * (.5 + .5 * Math.sin(t * 6 + i))) + '"');
  // ── the ash: a grey cylinder, flaking, with growth rings and cracks ──
  if (ashL > 4) { var a0 = ex1 - 2, a1 = ex1 + ashL, ash = [], N = 26;
    // a ragged, lumpy outline (real ash is a column of loose, layered flakes, wider than the paper and torn at the tip)
    for (i = 0; i <= N; i++) { var u = i / N; ash.push([a0 + u * (ashL - 6) + (rnd(i * 2.3) - .5) * 3, -R - 1 - rnd(i * 4.7) * 3.2 - Math.sin(u * 9) * 1.2]); }
    for (i = 0; i <= 8; i++) { var v = i / 8; ash.push([a1 - 4 + Math.sin(v * 3.14) * 6 + (rnd(i * 7.7) - .5) * 7, -R + v * 2 * R]); }
    for (i = N; i >= 0; i--) { var u2 = i / N; ash.push([a0 + u2 * (ashL - 8) + (rnd(i * 5.1) - .5) * 3, R + 1 + rnd(i * 3.3) * 3 + Math.sin(u2 * 7) * 1.2]); }
    out += shape(ash, "#d9d5cd", 0) + vol(ash, 'sms');
    // mottled grey patches (where each puff burned hotter the ash is darker), soft-edged
    var mot = ""; for (i = 0; i < 46; i++) { var mx = a0 + rnd(i * 2.9) * ashL, my = -R + rnd(i * 7.3) * 2 * R, mr = 3 + rnd(i * 1.1) * 7;
      mot += P(circPts(mx, my, mr, 6, .7, i)).replace(/^/, '<path d="') + '" fill="' + ["#8f8a83", "#b3aea6", "#e9e6e0", "#76716b", "#c9c4bc"][i % 5] + '" opacity=".55"/>'; }
    out += clipD(CR(ash, true), '<g filter="url(#smsoft1)">' + mot + '</g>');
    // the scales: torn flakes, lit from above, each with a dark gap under its edge
    var sc = ""; for (i = 0; i < 34; i++) { var qx = a0 + 4 + rnd(i * 3.9) * (ashL - 10), qy = -R + 3 + rnd(i * 6.1) * (2 * R - 6), qr = 3 + rnd(i * 1.9) * 5;
      var fl = [[qx - qr, qy + qr * .2], [qx - qr * .3, qy - qr * .7], [qx + qr * .6, qy - qr * .5], [qx + qr, qy + qr * .1], [qx + qr * .2, qy + qr * .45]];
      sc += '<path d="' + P(fl.map(function (p) { return [p[0] + .8, p[1] + 1.8]; })) + '" fill="#4f4b47" opacity=".45"/>' + '<path d="' + P(fl) + '" fill="' + (qy < -4 ? "#eeebe5" : qy < 8 ? "#cdc8c0" : "#aaa59d") + '" opacity=".95"/>' +
        '<path d="M' + f(fl[1][0]) + ' ' + f(fl[1][1]) + ' L' + f(fl[2][0]) + ' ' + f(fl[2][1]) + '" stroke="#fff" stroke-width=".8" opacity=".8"/>'; }
    out += clipD(CR(ash, true), sc);
    // shading over it all so the column reads round, plus two faint burn rings
    out += clipD(CR(ash, true), rect(a0 - 4, -R - 6, ashL + 12, 2 * R + 12, "url(#smcyl)", 0, 0, ' opacity=".7"'));
    for (i = 0; i < 2; i++) { var rx2 = a0 + ashL * (.35 + i * .3); out += '<path d="M' + f(rx2) + ' ' + f(-R) + ' q7 ' + f(R) + ' 0 ' + f(2 * R) + '" stroke="#6a6560" stroke-width="1.3" fill="none" opacity=".55"/>'; }
    // cracks running round the column, and the black edge where it meets the ember
    for (i = 0; i < 5; i++) { var kx = a0 + 10 + rnd(i * 8.3) * (ashL - 20); out += line([[kx, -R + 1], [kx + 3, -8 + rnd(i) * 6], [kx - 1, 4], [kx + 2, R - 1]], "#4a4744", 1, ' opacity=".7"'); }
    out += line([[a0 + 1, -R + 1], [a0 - 2, 0], [a0 + 1, R - 1]], "#2b2522", 3, ' opacity=".7"');
    out += '<path d="' + CR(ash, true) + '" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round"/>';
    // a few flakes falling off
    for (i = 0; i < 5; i++) { var fu = (t * .35 + rnd(i * 9)) % 1, fx = a1 - 10 - i * 12 + Math.sin(t * 2 + i) * 6, fy = R + 8 + fu * 120, fr2 = 3 + rnd(i) * 3; out += '<path d="M' + f(fx) + ' ' + f(fy) + ' l' + f(fr2) + ' ' + f(-fr2 * .5) + ' l' + f(fr2 * .4) + ' ' + f(fr2) + ' l' + f(-fr2 * 1.2) + ' ' + f(fr2 * .3) + ' Z" fill="#cfcac2" stroke="' + ASHD + '" stroke-width=".6" opacity="' + f(1 - fu) + '"/>'; } }
  // ── smoke from the ember ──
  if (o.smoke !== false) out += smoke(ex1 + 4, -R - 4, o.smokeH || 330, { n: 5, w: 1.1, seed: 4, wind: -40 });
  return place(x, y, s, out, o.rot || 0);
}

// a cigarette pack in three-quarter view (after product photos): flip-top lid with its hinge line, the inner foil,
// three filters showing, the plain pack with a big warning band (Egyptian packs carry a picture warning); o.n = label
function pack(x, y, s, o) {
  o = o || {}; var out = "", W = 90, H = 140, D = 36;
  var fr = [[0, 0], [W, 0], [W, H], [0, H]], sd = [[W, 0], [W + D * .7, -D * .45], [W + D * .7, H - D * .45], [W, H]], tp = [[0, 0], [D * .7, -D * .45], [W + D * .7, -D * .45], [W, 0]];
  out += ell(W / 2 + 14, H + 4, W * .75, 8, INK, 0, ' opacity=".15" filter="url(#smsoft)"');
  out += solidD(P(sd), "#9b9a96", 2) + solidD(P(fr), "#e9e6df", 2);
  // the lid seam, the open lid tilted back, the foil and three filters
  out += line([[0, 34], [W, 34]], INK, 1.4) + line([[W, 34], [W + D * .7, 34 - D * .45]], INK, 1.2);
  if (o.open) { out += '<path d="' + P([[0, 0], [D * .7, -D * .45], [D * .7 - 4, -D * .45 - 40], [-6, -42]]) + '" fill="#d7d3ca" stroke="' + INK + '" stroke-width="2"/>';
    out += '<path d="' + P([[8, -2], [W - 6, -2], [W + 10, -14], [22, -14]]) + '" fill="#d9d9d6" stroke="' + INK + '" stroke-width="1.4"/>';
    [[22, -18], [42, -22], [62, -19]].forEach(function (q) { out += ell(q[0], q[1] - 8, 9, 5, TIP, 1.4) + rect(q[0] - 9, q[1] - 8, 18, 12, TIP, 0) + line([[q[0] - 9, q[1] - 8], [q[0] - 9, q[1] + 4]], INK, 1.4) + line([[q[0] + 9, q[1] - 8], [q[0] + 9, q[1] + 4]], INK, 1.4) + ell(q[0], q[1] - 8, 9, 5, "#f3efe4", 1.4); });
  } else out += solidD(P(tp), "#f7f5f0", 2);
  // the warning band: dark box with white Arabic text
  out += rect(8, 60, W - 16, 68, "#2b2b2b", 1.4, 3) + txt(W / 2, 88, "التدخين", 13, "#fff", 800) + txt(W / 2, 108, "يقتل", 16, "#fff", 800);
  out += rect(8, 42, W - 16, 12, "#b8322a", 0, 2);
  return place(x, y, s, out, o.rot || 0);
}

// an ashtray of thick glass (after photos): round bowl with three rests, butts bent in it, ash heap
function ashtray(x, y, s, o) {
  o = o || {}; var out = "", n = o.n == null ? 6 : o.n;
  out += ell(0, 34, 120, 22, INK, 0, ' opacity=".16" filter="url(#smsoft)"');
  out += '<path d="M-118 0 Q-112 34 -80 38 L80 38 Q112 34 118 0 Z" fill="#b9c9cf" stroke="' + INK + '" stroke-width="2.2"/>';
  out += '<path d="M-118 0 Q-112 34 -80 38 L80 38 Q112 34 118 0 Z" fill="url(#smcylx)" opacity=".7"/>';
  out += ell(0, 0, 118, 30, "#cfdde2", 2.2) + ell(0, 2, 96, 22, "#8f9a9c", 1.6) + ell(0, 4, 90, 18, "#7c7e7c", 0);
  // ash heap and butts
  for (var i = 0; i < 40; i++) out += circ((rnd(i) - .5) * 150, 4 + (rnd(i * 3) - .5) * 26, 3 + rnd(i * 5) * 5, i % 2 ? "#a19d97" : "#c9c5be", 0, ' opacity=".9"');
  for (i = 0; i < n; i++) { var bx = -70 + rnd(i * 7.3) * 140, by = -2 + rnd(i * 2.1) * 12, a = (rnd(i * 4.4) - .5) * 70, L = 34 + rnd(i * 5.5) * 18;
    out += G('translate(' + f(bx) + ' ' + f(by) + ') rotate(' + f(a) + ')', rect(-L / 2, -5, L * .55, 10, TIP, 1.4, 2) + rect(L * .05, -5, L * .45, 10, "#eeeae2", 1.4, 2) + ell(L / 2, 0, 3, 5, "#3a2418", 0) + line([[L * .05, -5], [L * .05, 5]], "#d8b04a", 1.4)); }
  out += '<path d="M-118 0 A118 30 0 0 0 118 0" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>';
  [-60, 70].forEach(function (rx) { out += ell(rx, -22, 12, 5, "#a9bcc3", 1.4); });
  return place(x, y, s, out);
}

// ════════ 2. THE ARTERY (after histology diagrams of an artery wall): a short segment cut across, seen at three quarters:
//  the outer adventitia (pale collagen with fibres and tiny vasa vasorum), the thick media of ring-shaped smooth-muscle
//  cells, the wavy internal elastic lamina, the thin intima, and blood with red cells in the lumen. o.narrow 0..1 (the
//  nicotine squeeze: the media thickens inward, the lumen shrinks), o.plaque 0..1 (a yellow fatty plaque on one side) ══
function arteryCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", R = 120, nar = o.narrow || 0, Lu = lerp(70, 34, nar), M = lerp(102, 96, nar), L = o.len == null ? 230 : o.len;
  // the tube running back to the right: its body with cylinder shading
  var body = [[0, -R], [L, -R * .92], [L, R * .92], [0, R]];
  out += ell(L * .5, R + 26, L * .7, 14, INK, 0, ' opacity=".14" filter="url(#smsoft)"');
  out += '<path d="' + P(body) + '" fill="' + ADV + '"/>' + ell(L, 0, 34, R * .92, ADV, 2.2) + '<path d="' + P(body) + '" fill="url(#smcyl)"/>';
  // adventitia fibres along the tube and small vessels
  for (var i = 0; i < 26; i++) { var yy = -R + 8 + i * (2 * R - 16) / 25; out += line([[6, yy], [L * .5, yy * .97 + Math.sin(i) * 4], [L - 4, yy * .92]], ADVD, .9, ' opacity=".55"'); }
  out += line([[20, -R + 26], [80, -R + 40], [150, -R + 30], [L - 10, -R + 44]], "#c23b33", 2.2) + line([[60, -R + 38], [90, -R + 60]], "#c23b33", 1.4) + line([[30, R - 30], [120, R - 40], [L - 20, R - 30]], "#4a6f8a", 2);
  out += '<path d="M0 ' + f(-R) + ' L' + f(L) + ' ' + f(-R * .92) + ' M0 ' + f(R) + ' L' + f(L) + ' ' + f(R * .92) + '" stroke="' + INK + '" stroke-width="2.4"/>';
  // the cut face, layer by layer (an ellipse foreshortened to show depth)
  var sx = .42;   // ellipse squash of the cut face
  function E(r) { return circPts(0, 0, r, 48).map(function (p) { return [p[0] * sx, p[1]]; }); }
  out += solid(E(R), ADV, 2.4, 'sms');
  for (i = 0; i < 70; i++) { var a = rnd(i * 2.2) * 6.28, rr = lerp(M + 3, R - 3, rnd(i * 3.3)); out += '<path d="M' + f(Math.cos(a) * rr * sx) + ' ' + f(Math.sin(a) * rr) + ' l' + f(-Math.sin(a) * 6 * sx) + ' ' + f(Math.cos(a) * 6) + '" stroke="' + ADVD + '" stroke-width="1" opacity=".7"/>'; }
  for (i = 0; i < 5; i++) { var va = i * 1.3 + .4; out += ell(Math.cos(va) * (R - 9) * sx, Math.sin(va) * (R - 9), 2.6, 4, "#c23b33", 1); }
  // the media: smooth-muscle cells as overlapping spindle arcs, in rings
  out += solid(E(M), MUS, 2, 'sms');
  var rings = 7; for (var k = 0; k < rings; k++) { var r = lerp(Lu + 12, M - 4, k / (rings - 1)), nn = Math.round(10 + r / 6);
    for (i = 0; i < nn; i++) { var a0 = i / nn * 6.28 + k * .37, a1 = a0 + 6.28 / nn * 1.15, am = (a0 + a1) / 2, w = 3.2;
      var p0 = [Math.cos(a0) * r * sx, Math.sin(a0) * r], p1 = [Math.cos(a1) * r * sx, Math.sin(a1) * r], pm = [Math.cos(am) * (r + w) * sx, Math.sin(am) * (r + w)], pn = [Math.cos(am) * (r - w) * sx, Math.sin(am) * (r - w)];
      out += '<path d="M' + f(p0[0]) + ' ' + f(p0[1]) + ' Q' + f(pm[0]) + ' ' + f(pm[1]) + ' ' + f(p1[0]) + ' ' + f(p1[1]) + ' Q' + f(pn[0]) + ' ' + f(pn[1]) + ' ' + f(p0[0]) + ' ' + f(p0[1]) + '" fill="' + (i % 2 ? MUSL : MUS) + '" stroke="' + MUSD + '" stroke-width=".7"/>';
      out += circ((p0[0] + p1[0]) / 2 * 1.0, (p0[1] + p1[1]) / 2, 1.1, "#6e2a22", 0, ' opacity=".7"'); } }
  // the external elastic lamina (wavy) and the internal one
  function wavy(r, amp, nw) { var p = []; for (i = 0; i <= 96; i++) { var a = i / 96 * 6.28, rr = r + Math.sin(a * nw) * amp; p.push([Math.cos(a) * rr * sx, Math.sin(a) * rr]); } return p; }
  out += line(wavy(M, 1.6, 40), "#f4e9c8", 2.2) + line(wavy(Lu + 8, 2.4, 34), "#f7efd6", 3) + line(wavy(Lu + 8, 2.4, 34), "#c9b98a", .8);
  // the intima: a thin pale lining, then the lumen with blood
  out += shape(E(Lu + 5), INT, 1.4);
  out += shape(E(Lu), "url(#smlumen)", 1.6);
  // a plaque bulging into the lumen
  if (o.plaque) { var pq = []; for (i = 0; i <= 20; i++) { var aa = 2.1 + i / 20 * 1.9, rr2 = Lu + 4 - Math.sin(i / 20 * Math.PI) * Lu * .55 * o.plaque; pq.push([Math.cos(aa) * rr2 * sx, Math.sin(aa) * rr2]); }
    pq.push([Math.cos(4.0) * (Lu + 5) * sx, Math.sin(4.0) * (Lu + 5)]); pq.push([Math.cos(2.1) * (Lu + 5) * sx, Math.sin(2.1) * (Lu + 5)]);
    out += solid(pq, "#f0cf6a", 1.6) ; for (i = 0; i < 12; i++) out += circ(-Lu * sx * .7 + rnd(i) * 10, -20 + rnd(i * 3) * 40, 2, "#d9a93a", 0, ' opacity=".8"'); }
  // red cells tumbling in the lumen (seen inside the cut)
  out += clipTo(E(Lu - 1), (function () { var g = ""; for (var j = 0; j < 9; j++) { var u = (j / 9 + t * .15) % 1, ry = (rnd(j * 3) - .5) * Lu * 1.5; g += rbc((rnd(j * 5) - .5) * Lu * sx * 1.4, ry, 13, rnd(j) * 180 + t * 40, .3 + rnd(j * 7) * .7); } return g; })());
  out += ell(-Lu * sx * .35, -Lu * .45, Lu * sx * .25, Lu * .18, "#fff", 0, ' opacity=".25"');
  return place(x, y, s, out);
}

// ════════ 3. A RED BLOOD CELL (after the SEM photo): the biconcave disc, a thick rim and a sunken middle. r radius, rot
//  degrees, tilt 0 (seen from the edge: a dumbbell) .. 1 (face on). o.co: a dull cherry tint (carbon monoxide) ══
function rbc(x, y, r, rot, tilt, o) {
  o = o || {}; tilt = tilt == null ? 1 : tilt; var ry = r * Math.max(.28, tilt), out = "";
  out += ell(0, 0, r, ry, o.co ? "#c2453d" : "url(#smrbc)", 1.6);
  if (tilt > .35) { out += ell(r * .06, ry * .08, r * .5, ry * .5, "url(#smdimple)", 0) + '<path d="M' + f(-r * .5) + ' ' + f(-ry * .1) + ' A' + f(r * .5) + ' ' + f(ry * .5) + ' 0 0 1 ' + f(r * .5) + ' ' + f(-ry * .1) + '" stroke="#6e130f" stroke-width="1" fill="none" opacity=".5"/>'; }
  else out += '<path d="M' + f(-r * .4) + ' 0 Q0 ' + f(ry * .35) + ' ' + f(r * .4) + ' 0" stroke="#6e130f" stroke-width="1" fill="none" opacity=".6"/>';
  out += ell(-r * .45, -ry * .5, r * .28, ry * .14, "#fff", 0, ' opacity=".45" transform="rotate(-20 ' + f(-r * .45) + ' ' + f(-ry * .5) + ')"');
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ')', out);
}

// ════════ 4. HAEMOGLOBIN (after protein-structure pictures): four folded chains (two α, two β) packed into a ball, each
//  holding one haem disc, its seat. o.load: per seat "o2" | "co" | "" (empty). O2 = two red oxygen balls; CO = a dark
//  carbon and a red oxygen. The CO sits tighter (a lock ring). ══
function oxy(x, y, r, ang) { var c = Math.cos(ang || 0), s2 = Math.sin(ang || 0); return circ(x - c * r * .55, y - s2 * r * .55, r * .62, "#d7453a", 1.4) + circ(x + c * r * .55, y + s2 * r * .55, r * .62, "#d7453a", 1.4) + circ(x - c * r * .7 - r * .15, y - s2 * r * .7 - r * .2, r * .18, "#fff", 0, ' opacity=".7"') + circ(x + c * r * .4 - r * .15, y + s2 * r * .4 - r * .2, r * .18, "#fff", 0, ' opacity=".7"'); }
function carbonMono(x, y, r, ang) { var c = Math.cos(ang || 0), s2 = Math.sin(ang || 0); return circ(x - c * r * .55, y - s2 * r * .55, r * .62, "#3d3d40", 1.4) + circ(x + c * r * .55, y + s2 * r * .55, r * .62, "#d7453a", 1.4) + circ(x - c * r * .7 - r * .15, y - s2 * r * .7 - r * .2, r * .16, "#fff", 0, ' opacity=".5"'); }
function hemoglobin(x, y, s, o) {
  o = o || {}; var t = now(), out = "", load = o.load || ["o2", "o2", "o2", "o2"], cols = [["#c9746b", "#a5544c"], ["#d99a5a", "#b3773a"], ["#c9746b", "#a5544c"], ["#d99a5a", "#b3773a"]];
  var q = [[-38, -34], [38, -34], [38, 36], [-38, 36]];
  out += circ(0, 4, 92, INK, 0, ' opacity=".12" filter="url(#smsoft)"');
  q.forEach(function (c, i) { // a chain: a lumpy lobe made of helices (ribbon coils drawn on it)
    var pts = circPts(c[0], c[1], 48, 22, .22, i * 7); out += solid(pts, cols[i][0], 2);
    for (var k = 0; k < 6; k++) { var a = rnd(i * 9 + k) * 6.28, cx = c[0] + Math.cos(a) * 22, cy = c[1] + Math.sin(a) * 22, ln = [];
      for (var j = 0; j <= 10; j++) ln.push([cx - 14 + j * 2.8, cy + Math.sin(j * 1.6) * 4]); out += G('rotate(' + f(a * 57) + ' ' + f(cx) + ' ' + f(cy) + ')', line(ln, cols[i][1], 2.2, ' opacity=".75"')); }
    // the haem: a flat disc with an iron at its centre, facing out
    var hx = c[0] * 1.25, hy = c[1] * 1.25; out += ell(hx, hy, 15, 9, "#7a2a1e", 1.6, ' transform="rotate(' + f(Math.atan2(c[1], c[0]) * 57 + 90) + ' ' + f(hx) + ' ' + f(hy) + ')"') + circ(hx, hy, 3.4, "#e0a33a", 1);
    var ox = c[0] * 1.62, oy = c[1] * 1.62, ang = Math.atan2(c[1], c[0]) + Math.PI / 2;
    if (load[i] === "o2") out += oxy(ox + Math.sin(t * 3 + i) * 1.5, oy, 9, ang);
    if (load[i] === "co") out += carbonMono(ox, oy, 9, ang) + circ(ox, oy, 17, "none", 0, ' stroke="#2a2016" stroke-width="1.6" stroke-dasharray="3 3"');
  });
  return place(x, y, s, out);
}

// ════════ 5. A SPERM CELL (after SEM micrographs and the cell diagram): the flattened oval head, the acrosome cap over its
//  front two thirds, the dense nucleus, the neck, the midpiece wound with the mitochondrial helix, the long tapering tail
//  beating in a wave. Head at (x, y) pointing along ang (deg). o.speed (beat), o.bad: "bent" | "big" | "two" | "coil",
//  o.dna: a red break mark in the nucleus, o.sem: grey SEM look ══
function sperm(x, y, s, ang, o) {
  o = o || {}; var t = now(), out = "", sem = o.sem, ph = (o.ph || 0) + t * (o.speed == null ? 6 : o.speed) , L = o.tail || 230, amp = o.amp == null ? 14 : o.amp;
  var cH = sem ? "#e8e6e0" : "#f1d9c4", cA = sem ? "#f7f6f2" : "#f9ead6", cN = sem ? "#bdbab3" : "#c99a7e", cM = sem ? "#cfccc4" : "#d8a07c", cT = sem ? "#d6d3cc" : "#e9c3a6";
  // the tail: a travelling wave, amplitude growing toward the end, width tapering
  var tl = []; for (var i = 0; i <= 40; i++) { var u = i / 40, xx = -22 - 26 - u * L, yy = Math.sin(u * 9 - ph) * amp * (.25 + u) * (o.bad === "coil" ? 0 : 1);
    if (o.bad === "coil") { var a2 = u * 10; xx = -48 - 18 - Math.cos(a2) * 18 * (1 - u * .5); yy = Math.sin(a2) * 18 * (1 - u * .5); }
    tl.push([xx, yy]); }
  out += line(tl, sem ? "#3a3a3c" : INK, 5.2, ' opacity=".9"') + line(tl, cT, 3.2) + line(tl.slice(0, 18), "#fff", 1, ' opacity=".5"');
  // the midpiece with the mitochondrial helix
  var mid = [[-22, -5], [-48, -4], [-50, 0], [-48, 4], [-22, 5]];
  out += shape(mid, cM, 1.6);
  for (i = 0; i < 9; i++) { var mx = -24 - i * 2.9; out += '<path d="M' + f(mx) + ' -4.6 l-2.6 9.2" stroke="' + (sem ? "#8f8c85" : "#9c5f3e") + '" stroke-width="1.3"/>'; }
  out += shape([[-16, -6], [-24, -5], [-24, 5], [-16, 6]], cM, 1.3);   // the neck
  // the head: a flattened pear (wider behind the acrosome), the cap, the nucleus
  var hd = o.bad === "big" ? 1.4 : 1, bend = o.bad === "bent" ? 18 : 0;
  var head = [[-17, 0], [-14, -11], [-4, -17], [10, -17], [22, -12], [28, -2], [26, 8], [14, 16], [0, 17], [-12, 12]].map(function (p) { return [p[0] * hd, p[1] * hd]; });
  if (o.bad === "two") head = [[-17, 0], [-10, -16], [8, -26], [26, -22], [30, -10], [22, 0], [30, 10], [26, 22], [8, 26], [-10, 16]];
  var hg = solid(head, cH, 2);
  hg += clipTo(head, ell(16 * hd, -1, 20 * hd, 20 * hd, cA, 0, ' opacity=".95"') + line([[-1 * hd, -17 * hd], [3 * hd, 0], [-1 * hd, 17 * hd]], sem ? "#b9b6ae" : "#d8b394", 1.4));
  hg += ell(2 * hd, 0, 10 * hd, 9 * hd, cN, 0, ' opacity=".5"');
  for (i = 0; i < 14; i++) hg += circ(-6 * hd + rnd(i * 3) * 14 * hd, (rnd(i * 5) - .5) * 14 * hd, .9, sem ? "#8a877f" : "#9c6a52", 0, ' opacity=".6"');
  hg += ell(10 * hd, -8 * hd, 8 * hd, 3 * hd, "#fff", 0, ' opacity=".6"');
  if (o.dna) hg += '<path d="M-2 -8 l5 5 l-4 3 l6 6" stroke="#d7261e" stroke-width="2.4" fill="none" stroke-linecap="round"/>' + circ(2, 0, 9, "none", 0, ' stroke="#d7261e" stroke-width="1.4" opacity=".7"');
  out += G(bend ? 'rotate(' + bend + ' -16 0)' : '', hg);
  return G('translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(ang || 0) + ') scale(' + f(s) + ')', out);
}
// the microscope field (after the SEM micrographs: sperm lying on a porous filter, dark round pores everywhere), with a
// 10 µm scale bar; o.n how many cells, o.bad fraction misshapen, o.slow (slower beat), o.dna fraction with DNA breaks
function spermField(x, y, r, o) {
  o = o || {}; var t = now(), out = "", n = o.n == null ? 14 : o.n, id = "smf" + (++CID);
  out += circ(0, 0, r + 8, INK, 0, ' opacity=".18" filter="url(#smsoft)"');
  out += '<clipPath id="' + id + '"><circle r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')"><circle r="' + r + '" fill="url(#smsemfield)"/>';
  for (var i = 0; i < 520; i++) { var px = (rnd(i * 1.9) - .5) * 2 * r, py = (rnd(i * 4.7) - .5) * 2 * r, pr = .8 + rnd(i * 2.3) * 2.6; out += ell(px, py, pr * 1.2, pr, "#232325", 0, ' opacity=".85"') + ell(px + .8, py + .8, pr * 1.2, pr * .6, "#8a8a8d", 0, ' opacity=".5"'); }
  var bads = ["bent", "big", "two", "coil"];
  for (i = 0; i < n; i++) { var u = (rnd(i * 3.1) + (o.slow ? .02 : .06) * t * (1 + rnd(i))) % 1, a = rnd(i * 5.7) * 360, R0 = r * 1.2;
    var cx = Math.cos(a * Math.PI / 180) * (-R0 + u * 2 * R0) + (rnd(i * 7.7) - .5) * r * .9, cy = Math.sin(a * Math.PI / 180) * (-R0 + u * 2 * R0) + (rnd(i * 8.3) - .5) * r * .9;
    var bad = rnd(i * 9.9) < (o.bad || 0) ? bads[i % 4] : null;
    out += sperm(cx, cy, o.cs || .55, a, { sem: true, bad: bad, speed: o.slow ? 2.2 : 7, ph: i, dna: rnd(i * 11.1) < (o.dna || 0), tail: 200, amp: o.slow ? 8 : 14 }); }
  out += '</g><circle r="' + r + '" fill="none" stroke="' + INK + '" stroke-width="4"/><circle r="' + (r - 4) + '" fill="none" stroke="#fff" stroke-width="1.4" opacity=".35"/>';
  out += '<path d="M' + f(r * .28) + ' ' + f(r * .7) + ' h' + f(r * .3) + ' M' + f(r * .28) + ' ' + f(r * .66) + ' v8 M' + f(r * .58) + ' ' + f(r * .66) + ' v8" stroke="#fff" stroke-width="2.4"/>' + txt(r * .43, r * .62, "10 µm", 13, "#fff", 700, "middle", "'Noto Sans'");
  return G('translate(' + f(x) + ' ' + f(y) + ')', out);
}

// ════════ 6. DNA (after the double-helix diagram): two sugar-phosphate backbones twisting round each other, the base pairs
//  as coloured rungs (A–T, G–C), the near strand over the far one. o.broken 0..1: a double-strand break opens in the middle,
//  ragged ends and loose bases, a red spark ══
function dna(x, y, s, o) {
  o = o || {}; var t = now(), out = "", L = o.len || 360, br = o.broken || 0, gap = br * 34, tw = (o.twist || 0) + t * .8;
  var bc = [["#d9534a", "#4a8fc9"], ["#e3b23c", "#5aa35a"]];
  function strand(phase, x0, x1) { var p = []; for (var xx = x0; xx <= x1; xx += 4) p.push([xx, Math.sin(xx / 34 + phase + tw) * 42]); return p; }
  function seg(x0, x1, shift) {
    var g = "", back = "", front = "";
    for (var xx = x0 + 6; xx < x1 - 4; xx += 13) { var y1 = Math.sin(xx / 34 + tw) * 42, y2 = Math.sin(xx / 34 + Math.PI + tw) * 42, k = ((Math.round(xx / 13) % 2) + 2) % 2, c = bc[k][0], c2 = bc[k][1], mid = (y1 + y2) / 2;
      g += '<path d="M' + f(xx) + ' ' + f(y1) + ' L' + f(xx) + ' ' + f(mid) + '" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>' + '<path d="M' + f(xx) + ' ' + f(mid) + ' L' + f(xx) + ' ' + f(y2) + '" stroke="' + c2 + '" stroke-width="6" stroke-linecap="round"/>' + circ(xx, mid, 1.6, "#fff", 0); }
    var s1 = strand(0, x0, x1), s2 = strand(Math.PI, x0, x1);
    // depth: the strand whose cos is negative is behind
    back = line(s2, "#7f8a96", 9) + line(s2, "#b7c2cc", 5);
    front = line(s1, "#2f5d84", 10) + line(s1, "#6f9ec4", 6) + line(s1, "#fff", 1.4, ' opacity=".45"');
    return back + g + front;
  }
  if (gap < 1) out += seg(-L / 2, L / 2);
  else { out += G('translate(' + f(-gap / 2) + ' ' + f(-gap * .15) + ') rotate(' + f(-br * 6) + ' 0 0)', seg(-L / 2, -2)) + G('translate(' + f(gap / 2) + ' ' + f(gap * .15) + ') rotate(' + f(br * 6) + ' 0 0)', seg(2, L / 2));
    for (var i = 0; i < 5; i++) { var fu = (t * .4 + rnd(i)) % 1; out += G('translate(' + f((rnd(i * 3) - .5) * gap) + ' ' + f(-20 + fu * 70) + ') rotate(' + f(rnd(i) * 180 + t * 60) + ')', '<path d="M-6 0 H6" stroke="' + bc[i % 2][i % 2] + '" stroke-width="6" stroke-linecap="round" opacity="' + f(1 - fu * .7) + '"/>'); }
    out += '<path d="M-10 -58 l6 14 l-10 4 l12 16" stroke="#d7261e" stroke-width="3" fill="none"/>' + circ(0, 0, 26 * br, "#ff5a3a", 0, ' opacity=".18"'); }
  return place(x, y, s, out, o.rot || 0);
}

// ════════ 7. THE HEART (traced from an anterior photo, trace/heart.json): the great vessels on top (superior vena cava,
//  aorta with its three branches, pulmonary trunk), the right auricle, the left auricle, fat along the grooves, the left
//  anterior descending artery with its diagonals, the circumflex and the right coronary, veins beside them.
//  o.narrow 0..1 (coronaries narrowed, drawn thinner and darker), o.hl: highlight the coronaries; o.beat ══
var HEART = [[-57.7,-175.0],[-69.8,-172.9],[-81.7,-171.8],[-94.6,-171.5],[-106.9,-169.7],[-109.3,-158.7],[-109.3,-145.7],[-110.1,-133.0],[-111.9,-120.7],[-114.5,-108.8],[-116.9,-96.7],[-118.3,-84.3],[-119.8,-71.9],[-121.3,-59.4],[-124.5,-47.7],[-133.4,-38.6],[-139.7,-28.1],[-144.0,-16.9],[-147.1,-5.1],[-149.1,7.1],[-150.0,19.7],[-149.4,32.5],[-146.5,44.4],[-144.1,56.4],[-139.6,67.6],[-132.7,77.7],[-124.3,87.3],[-114.2,94.4],[-107.5,103.7],[-102.5,114.6],[-101.6,127.3],[-98.0,138.5],[-86.7,142.8],[-74.4,144.5],[-63.1,148.7],[-51.9,153.0],[-40.5,157.1],[-28.6,159.8],[-16.5,162.1],[-4.6,164.7],[7.1,168.0],[18.3,172.4],[30.3,175.0],[42.6,173.8],[53.5,168.8],[62.0,160.0],[69.0,150.0],[73.4,138.8],[78.9,128.0],[83.3,116.8],[86.3,105.0],[88.3,92.8],[89.5,80.3],[89.2,67.8],[86.9,55.8],[83.3,44.2],[79.1,32.9],[71.3,23.5],[77.9,14.8],[88.3,10.1],[86.9,-2.1],[81.0,1.4],[81.9,-10.1],[83.3,-21.9],[77.7,-18.2],[74.6,-27.0],[70.1,-34.1],[69.9,-46.8],[66.0,-56.5],[64.6,-44.3],[64.5,-32.8],[60.0,-43.2],[59.3,-55.9],[58.2,-64.4],[46.1,-66.8],[34.3,-69.8],[21.5,-69.8],[9.8,-72.4],[13.3,-84.0],[15.0,-96.3],[13.6,-108.7],[10.0,-120.3],[3.3,-130.5],[-1.7,-141.5],[-3.4,-153.8],[-4.6,-166.4],[-15.2,-170.0],[-26.7,-171.8],[-39.0,-170.0],[-47.7,-171.4]];
function heart(x, y, s, o) {
  o = o || {}; var t = now(), out = "", beat = o.beat == null ? 1 : o.beat, k = 1 + Math.max(0, Math.sin(t * 7)) * .02 * beat, nar = o.narrow || 0;
  var H = HEART.map(function (p) { return [p[0] * k, p[1] * k]; });
  out += ell(-10, 182, 150, 16, INK, 0, ' opacity=".16" filter="url(#smsoft)"');
  var inner = "";
  inner += '<path d="' + CR(H, true) + '" fill="url(#smheart)"/>';
  // the great vessels on top (inside the traced outline): superior vena cava (bluish-violet), the aortic arch and its
  // branches (pale), the pulmonary trunk curving right under it
  inner += solid([[-112, -186], [-78, -186], [-76, -110], [-74, -50], [-112, -44]], VES, 2) + ell(-95, -180, 17, 5, "#8f6f83", 1.6);
  for (var i = 0; i < 8; i++) inner += line([[-108 + i * 4, -170], [-106 + i * 4, -60]], "#a88399", .8, ' opacity=".5"');
  inner += solid([[-80, -186], [-56, -186], [-50, -150], [-44, -186], [-4, -186], [4, -150], [18, -110], [16, -76], [-20, -80], [-46, -100], [-72, -96], [-80, -140]], "#e9b58e", 2);
  inner += ell(-68, -182, 12, 4, "#c98a66", 1.4) + ell(-24, -182, 20, 5, "#c98a66", 1.4);
  inner += solid([[-40, -96], [-14, -126], [14, -128], [30, -100], [26, -70], [-4, -56], [-30, -66]], "#dca07a", 2);
  for (i = 0; i < 6; i++) inner += line([[-64 + i * 10, -170], [-60 + i * 12, -110]], "#d29a74", .9, ' opacity=".6"');
  // muscle texture and two darker blotches like the photo's
  for (i = 0; i < 170; i++) { var px = -150 + rnd(i * 2.3) * 280, py = -60 + rnd(i * 4.1) * 240; inner += '<path d="M' + f(px) + ' ' + f(py) + ' q6 -4 12 0" stroke="#f8dcc0" stroke-width="1.4" fill="none" opacity=".55"/>' + '<path d="M' + f(px + 2) + ' ' + f(py + 3) + ' q6 -4 12 0" stroke="#b9714c" stroke-width=".9" fill="none" opacity=".35"/>'; }
  inner += ell(-10, 50, 70, 30, "#b4593c", 0, ' opacity=".28" filter="url(#smsoft2)" transform="rotate(-35 -10 50)"') + ell(40, 110, 40, 20, "#b4593c", 0, ' opacity=".22" filter="url(#smsoft2)"');
  var LAD = [[32, -4], [40, 30], [47, 65], [56, 100], [66, 139], [70, 160]], CX = [[30, -8], [50, -14], [70, -6], [92, 14]], RCA = [[-56, -44], [-74, -14], [-90, 22], [-104, 60], [-108, 92], [-100, 139]];
  // fat along the grooves
  [LAD, CX, RCA].forEach(function (p) { inner += line(p, FAT, 22, ' opacity=".7"'); for (var i = 0; i < p.length - 1; i++) for (var j = 0; j < 4; j++) { var q = [lerp(p[i][0], p[i + 1][0], j / 4), lerp(p[i][1], p[i + 1][1], j / 4)]; inner += circ(q[0] + (rnd(i * 9 + j) - .5) * 14, q[1] + (rnd(i * 5 + j) - .5) * 10, 4 + rnd(i + j) * 3, "#f6df8f", .6, ' opacity=".9"'); } });
  // the right auricle (pink, wrinkled) on the left, the left auricle on the right, pulmonary vein stubs
  var RA = [[-150, -40], [-120, -64], [-80, -66], [-56, -52], [-62, -30], [-86, -4], [-104, 30], [-118, 62], [-140, 80], [-152, 40], [-156, 0]];
  inner += solid(RA, AUR, 2); for (i = 0; i < 10; i++) inner += line([[-150 + i * 9, -30 + (i % 2) * 6 + i * 3], [-136 + i * 8, -50 + i * 4]], AURD, 1.2, ' opacity=".7"');
  var LAu = [[12, -50], [34, -60], [58, -52], [66, -30], [56, -6], [36, 0], [18, -14]];
  inner += solid(LAu, "#e8a88a", 1.8); for (i = 0; i < 5; i++) inner += line([[20 + i * 9, -50], [22 + i * 9, -8]], "#c48064", 1, ' opacity=".7"');
  [[70, -58], [78, -28], [80, 2]].forEach(function (q) { inner += solid([[q[0] - 8, q[1] - 8], [q[0] + 14, q[1] - 9], [q[0] + 14, q[1] + 6], [q[0] - 8, q[1] + 8]], "#d99a7a", 1.6) + ell(q[0] + 14, q[1] - 1, 4, 7, "#7a3a2a", 1.4); });
  // coronary arteries (red, with branches) and the veins beside them
  var aw = lerp(5.4, 2.4, nar), acol = o.hl ? "#d7261e" : "#b8322a";
  function art(p, w) { return line(p, "#5e130e", w + 2.2) + line(p, acol, w) + line(p, "#f4a091", Math.max(.8, w * .25), ' opacity=".7"'); }
  inner += line(LAD.map(function (p) { return [p[0] + 9, p[1] + 2]; }), "#6d5a8a", 3.2, ' opacity=".8"') + line(RCA.map(function (p) { return [p[0] + 7, p[1] + 4]; }), "#6d5a8a", 3, ' opacity=".8"');
  inner += art(LAD, aw) + art(CX, aw * .85) + art(RCA, aw * .9);
  [[[40, 30], [10, 60], [-8, 96]], [[47, 65], [20, 100], [10, 130]], [[56, 100], [84, 124], [96, 140]], [[40, 30], [70, 44], [96, 52]], [[70, -6], [90, 40], [96, 80]], [[-90, 22], [-66, 50], [-40, 60]], [[-104, 60], [-80, 96]]].forEach(function (b) { inner += art(b, aw * .55); });
  out += clipTo(H, inner) + vol(H, 'sms') + '<path d="' + CR(H, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  out += ell(-60, 0, 30, 14, "#fff", 0, ' opacity=".28" filter="url(#smsoft)"') + ell(20, 30, 40, 16, "#fff", 0, ' opacity=".18" filter="url(#smsoft)"');
  return place(x, y, s, out);
}
// an artery seen end-on as a ring at true scale (for the size comparison): wall, lumen, plaque. r = outer radius
function arteryRing(x, y, r, o) {
  o = o || {}; var out = "", lu = r * (o.lumen || .62), pl = o.plaque || 0;
  out += circ(2, 4, r + 2, INK, 0, ' opacity=".15" filter="url(#smsoft)"') + solid(circPts(0, 0, r, 40, .02, 3), MUS, 2);
  for (var i = 0; i < Math.max(12, r * .9); i++) { var a = i / Math.max(12, r * .9) * 6.28; out += '<path d="M' + f(Math.cos(a) * (lu + 2)) + ' ' + f(Math.sin(a) * (lu + 2)) + ' A' + f(lu + (r - lu) * .5) + ' ' + f(lu + (r - lu) * .5) + ' 0 0 1 ' + f(Math.cos(a + .35) * (lu + (r - lu) * .6)) + ' ' + f(Math.sin(a + .35) * (lu + (r - lu) * .6)) + '" stroke="' + MUSD + '" stroke-width=".8" fill="none" opacity=".7"/>'; }
  out += ring(0, 0, r - Math.max(2, r * .09), r, ADV, ' opacity=".9"') + circ(0, 0, lu + 1.5, INT, 1) + circ(0, 0, lu, "url(#smlumen)", 1.6);
  if (pl) { var pq = []; for (i = 0; i <= 16; i++) { var aa = 1.9 + i / 16 * 2.6, rr = lu + 1 - Math.sin(i / 16 * Math.PI) * lu * pl; pq.push([Math.cos(aa) * rr, Math.sin(aa) * rr]); } out += clipD('M' + f(lu) + ' 0 A' + f(lu) + ' ' + f(lu) + ' 0 1 0 ' + f(-lu) + ' 0 A' + f(lu) + ' ' + f(lu) + ' 0 1 0 ' + f(lu) + ' 0Z', shape(pq.concat([[Math.cos(4.5) * lu * 1.2, Math.sin(4.5) * lu * 1.2], [Math.cos(1.9) * lu * 1.2, Math.sin(1.9) * lu * 1.2]]), "#f0cf6a", 1.4)); }
  out += circ(-lu * .35, -lu * .4, lu * .22, "#fff", 0, ' opacity=".3"');
  return G('translate(' + f(x) + ' ' + f(y) + ')', out);
}

// ════════ 8. SKIN IN A CUT BLOCK (after skin-structure diagrams, young and aged): the top surface with its pores and fine
//  lines (deep folds when old), the epidermis in rows of cells over wavy dermal papillae, capillary loops rising into the
//  papillae, the dermis full of thick pink collagen bundles, thin curly elastin and spindle fibroblasts, a hair in its
//  follicle with a sebaceous gland, a coiled sweat gland, and yellow fat lobules below. o.age 0..1 (smoker's skin: broken,
//  sparse collagen, thin capillaries carrying less blood, flatter junction, a wrinkle fold) ══
function skinBlock(x, y, s, o) {
  o = o || {}; var t = now(), out = "", ag = o.age || 0, W = 360, D = 90, ty = 0, ep = 40, de = 230, fa = 90;   // width, depth (iso), layer heights
  var dx = D * .8, dy = -D * .5, Y1 = ep, Y2 = ep + de, Y3 = ep + de + fa;
  function surf(xx) { return Math.sin(xx / 22) * 2 + (ag ? -Math.max(0, 1 - Math.abs(xx - 180) / 40) * 22 * ag : 0); }
  // the front face, clipped
  var front = [[0, surf(0)]]; for (var xx = 0; xx <= W; xx += 6) front.push([xx, surf(xx)]); front = front.concat([[W, Y3], [0, Y3]]);
  var face = "";
  face += rect(0, -30, W, Y3 + 40, DERM);
  // fat lobules
  for (var i = 0; i < 26; i++) { var fx = (i % 9) * 42 + (Math.floor(i / 9) % 2) * 20 - 6, fy = Y2 + 14 + Math.floor(i / 9) * 30; face += solid(circPts(fx + 18, fy + 6, 20, 14, .15, i), FATY, 1.2, 'sms'); }
  face += line([[0, Y2], [W, Y2]], FATYD, 1.4, ' opacity=".6"');
  // the dermal-epidermal junction: papillae (flatter with age)
  var pap = []; for (xx = 0; xx <= W; xx += 4) pap.push([xx, surf(xx) + ep + Math.sin(xx / 15) * 9 * (1 - ag * .75)]);
  // collagen bundles: thick wavy pink ribbons, in layers; broken and fewer with age
  var nb = Math.round(lerp(34, 14, ag));
  for (i = 0; i < nb; i++) { var by = ep + 26 + rnd(i * 2.1) * (de - 50), bx = rnd(i * 3.7) * W * .6 - 40, bl = 90 + rnd(i * 5.3) * 140, pts = [];
    for (var j = 0; j <= 10; j++) pts.push([bx + j * bl / 10, by + Math.sin(j * .9 + i) * 7]);
    if (ag && rnd(i * 9) < ag * .8) { var cut = 3 + Math.floor(rnd(i) * 4); face += line(pts.slice(0, cut), COLL, 7, ' opacity=".85"') + line(pts.slice(cut + 2, cut + 5), COLL, 6, ' opacity=".7"'); }
    else face += line(pts, COLLD, 9, ' opacity=".55"') + line(pts, COLL, 6.5) + line(pts.map(function (p) { return [p[0], p[1] - 1.6]; }), "#e6b3cf", 1.4, ' opacity=".8"'); }
  // elastin: thin curly teal fibres
  for (i = 0; i < lerp(26, 10, ag); i++) { var ex = rnd(i * 6.1) * W, ey = ep + 20 + rnd(i * 4.2) * (de - 30), ep2 = []; for (j = 0; j <= 8; j++) ep2.push([ex + j * 6, ey + Math.sin(j * 1.7 + i) * 6]); face += line(ep2, ELA, 1.6); }
  // fibroblasts: spindle cells with nuclei
  for (i = 0; i < lerp(12, 4, ag); i++) { var cx = rnd(i * 8.3) * W, cy = ep + 30 + rnd(i * 2.9) * (de - 50); face += ell(cx, cy, 11, 4, "#e9a8c4", 1, ' transform="rotate(' + f((rnd(i) - .5) * 40) + ' ' + f(cx) + ' ' + f(cy) + ')"') + ell(cx, cy, 3.6, 2.6, "#7a3b62", 0); }
  // the hair: shaft, follicle sheath, bulb, sebaceous gland
  var hx = 70; face += solid([[hx - 12, Y1 - 6], [hx + 12, Y1 - 6], [hx + 14, Y2 - 30], [hx + 22, Y2 - 6], [hx - 22, Y2 - 6], [hx - 14, Y2 - 30]], "#f3cdb6", 1.6) + solid([[hx - 5, -60], [hx + 5, -60], [hx + 6, Y2 - 20], [hx - 6, Y2 - 20]], "#4a3426", 1.2) + ell(hx, Y2 - 14, 16, 10, "#b46a4a", 1.4) + solid(circPts(hx + 30, Y1 + 40, 16, 12, .2, 5), "#f4dc8e", 1.4);
  // the sweat gland: a duct and a coil
  var sx2 = 280, coil = []; for (i = 0; i <= 40; i++) { var aa = i * .7; coil.push([sx2 + Math.cos(aa) * 14 + i * .3, Y2 - 20 + Math.sin(aa) * 9]); }
  face += line([[sx2, Y1], [sx2 + 4, Y1 + 60], [sx2 - 2, Y2 - 60], [sx2 + 6, Y2 - 30]], "#d79b7a", 3) + line(coil, "#d79b7a", 4) + line(coil, "#f2c9b2", 1.6);
  // capillary loops into the papillae: red going up, blue coming down; thinner and paler with age (less blood)
  var cw = lerp(4.2, 1.8, ag), cop = lerp(1, .55, ag);
  for (xx = 15; xx < W; xx += 47) { var top = surf(xx) + ep - 4 + Math.sin(xx / 15) * 9 * (1 - ag * .75);
    face += line([[xx - 6, Y1 + 60], [xx - 5, top + 10], [xx, top], [xx + 5, top + 10], [xx + 6, Y1 + 60]], "#5e130e", cw + 2, ' opacity="' + f(cop) + '"') + line([[xx - 6, Y1 + 60], [xx - 5, top + 10], [xx, top]], "#d7261e", cw, ' opacity="' + f(cop) + '"') + line([[xx, top], [xx + 5, top + 10], [xx + 6, Y1 + 60]], "#4a6fb0", cw, ' opacity="' + f(cop) + '"');
    // red cells running up the loop
    var u = (t * .5 + xx * .01) % 1; face += circ(lerp(xx - 6, xx - 1, u), lerp(Y1 + 60, top + 4, u), cw * .6 + 1, "#ff7a6a", 0, ' opacity="' + f(cop) + '"'); }
  face += line([[0, Y1 + 62], [W, Y1 + 64]], "#b8322a", lerp(4, 2, ag), ' opacity="' + f(cop * .8) + '"') + line([[0, Y1 + 70], [W, Y1 + 72]], "#4a6fb0", lerp(4, 2, ag), ' opacity="' + f(cop * .8) + '"');
  // the epidermis: rows of cells, a dark basal row on the papillae, flat dead cells at the top
  var epi = [[0, surf(0) - 1]]; for (xx = 0; xx <= W; xx += 6) epi.push([xx, surf(xx) - 1]); epi = epi.concat(pap.slice().reverse());
  face += '<path d="' + P(epi) + '" fill="' + EPI + '"/>';
  face += clipD(P(epi), (function () { var g = ""; for (var r2 = 0; r2 < 5; r2++) for (var c2 = 0; c2 < 60; c2++) { var cx2 = c2 * 6.4 + (r2 % 2) * 3, cy2 = surf(cx2) + 6 + r2 * 7; g += ell(cx2, cy2, 3.6, 2.8 - r2 * .25, r2 === 0 ? "#f7d3c2" : "#eaa88d", 0, ' stroke="#c98468" stroke-width=".5"'); } return g; })());
  face += line(pap, "#9a4a36", 2.4) + line(pap.map(function (p) { return [p[0], p[1] - 3]; }), "#b8644c", 1.4, ' opacity=".8"');
  out += clipD(P(front), face) + '<path d="' + P(front) + '" fill="url(#smcylx)" opacity=".35"/>' + '<path d="' + P(front) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  // the top surface in perspective: skin colour with pores and fine lines (a deep fold with age)
  var topP = [[0, surf(0)], [dx, surf(0) + dy], [W + dx, surf(W) + dy], [W, surf(W)]];
  out += solidD(P(topP), SKIN, 2.2, 'sms');
  for (i = 0; i < 60; i++) { var u2 = rnd(i * 3.3), v2 = rnd(i * 6.6); out += circ(u2 * W + v2 * dx, surf(u2 * W) + v2 * dy, .9 + rnd(i) * .8, SKIND, 0, ' opacity=".7"'); }
  for (i = 0; i < 10; i++) { var u3 = rnd(i * 2.2) * .9; out += line([[u3 * W, surf(u3 * W) - 2], [u3 * W + dx * .9 + 14, surf(u3 * W) + dy * .9 - 1]], SKIND, .8, ' opacity=".5"'); }
  if (ag) out += line([[180 - 6, surf(180) - 2], [180 + dx, dy - 22 * ag]], "#8a4a34", 3 * ag) + line([[186, surf(186)], [186 + dx, dy - 20 * ag]], "#fff", 1.2, ' opacity=".5"');
  // the right side face (darker)
  var side = [[W, surf(W)], [W + dx, surf(W) + dy], [W + dx, Y3 + dy], [W, Y3]];
  out += solidD(P(side), "#e8c7b0", 2.2);
  out += line([[W, ep], [W + dx, ep + dy]], "#c98468", 1.6) + line([[W, Y2], [W + dx, Y2 + dy]], FATYD, 1.6);
  out += '<path d="' + P([[W, Y2], [W + dx, Y2 + dy], [W + dx, Y3 + dy], [W, Y3]]) + '" fill="' + FATY + '" opacity=".7"/>' + '<path d="' + P([[W, ep], [W + dx, ep + dy], [W + dx, Y2 + dy], [W, Y2]]) + '" fill="#f3d6c8" opacity=".6"/>';
  return place(x, y, s, out);
}

// ════════ 9. THE SEED SACK (traced from the burlap-sack photo) by a car's TAILPIPE (after the exhaust close-up): the
//  sack's coarse weave, the gathered neck with a frayed drawstring, wheat grains heaped in the mouth, soot settling on it;
//  the chrome tip with its rolled lip, the dark bore, soot round it, a clamp, and dark exhaust puffing out ══
function sack(x, y, s, o) {
  o = o || {}; var out = "", soot = o.soot || 0;
  var S = [[-62, -70], [-40, -80], [0, -84], [40, -80], [62, -70], [56, -52], [76, -20], [92, 40], [100, 110], [94, 150], [60, 166], [0, 170], [-60, 166], [-94, 150], [-100, 110], [-92, 40], [-76, -20], [-56, -52]];
  out += ell(0, 170, 120, 14, INK, 0, ' opacity=".18" filter="url(#smsoft)"');
  out += shape(S, BURL, 0);
  // weave: horizontal and vertical threads following the bulge
  var wv = ""; for (var yy = -84; yy < 172; yy += 4.5) { var bow = Math.sin((yy + 84) / 256 * Math.PI) * 10; wv += '<path d="M-110 ' + f(yy) + ' Q0 ' + f(yy + bow) + ' 110 ' + f(yy) + '" stroke="' + BURLD + '" stroke-width="1.1" fill="none" opacity=".45"/>'; }
  for (var xx = -110; xx < 110; xx += 4.5) wv += '<path d="M' + f(xx) + ' -90 Q' + f(xx * 1.12) + ' 40 ' + f(xx * .95) + ' 175" stroke="' + BURLL + '" stroke-width="1" fill="none" opacity=".5"/>';
  for (var i = 0; i < 90; i++) wv += circ(-100 + rnd(i * 2.2) * 200, -80 + rnd(i * 4.4) * 250, .9, BURLD, 0, ' opacity=".5"');
  out += clipTo(S, wv + '<path d="M-20 -50 Q-40 40 -30 160 M30 -40 Q50 60 40 160" stroke="' + BURLD + '" stroke-width="5" fill="none" opacity=".35" filter="url(#smsoft1)"/>' + (soot ? '<rect x="-110" y="-90" width="220" height="270" fill="#2a2522" opacity="' + f(soot * .35) + '"/>' + (function () { var g = ""; for (var k = 0; k < 120 * soot; k++) g += circ(-100 + rnd(k * 3.3) * 200, -80 + rnd(k * 5.1) * 250, .8 + rnd(k) * 1.6, "#1d1a18", 0, ' opacity=".55"'); return g; })() : ""));
  out += vol(S) + '<path d="' + CR(S, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  // the gathered neck folds and the drawstring with frayed tassels
  for (i = 0; i < 7; i++) out += line([[-50 + i * 16, -70], [-44 + i * 15, -50]], BURLD, 1.6, ' opacity=".8"');
  out += line([[-62, -56], [-20, -48], [30, -50], [64, -58]], "#e7d2a6", 4.5) + line([[-62, -56], [-20, -48], [30, -50], [64, -58]], INK, .8, ' opacity=".5"');
  out += line([[64, -58], [84, -40], [90, -10]], "#e7d2a6", 4) + line([[64, -58], [92, -48], [108, -30]], "#e7d2a6", 4);
  [[90, -10], [108, -30]].forEach(function (q) { for (var k = 0; k < 6; k++) out += line([[q[0], q[1]], [q[0] - 4 + k * 2, q[1] + 10 + rnd(k) * 6]], "#e7d2a6", 1.2); });
  // grain heaped in the mouth: wheat kernels with their crease
  var heap = ""; for (i = 0; i < 110; i++) { var gx = (rnd(i * 1.7) - .5) * 116, gy = -84 - Math.sqrt(Math.max(0, 1 - Math.pow(gx / 62, 2))) * 26 * rnd(i * 3.1) + 4, a = rnd(i * 5.5) * 180;
    heap += G('translate(' + f(gx) + ' ' + f(gy) + ') rotate(' + f(a) + ')', ell(0, 0, 5.6, 3.2, rnd(i) < soot * .6 ? "#5a4a3a" : GRAIN, .8) + line([[-4, 0], [4, 0]], GRAIND, .8) + ell(-1.6, -1.2, 2, .9, "#f0c27a", 0, ' opacity=".7"')); }
  out += ell(0, -78, 62, 12, "#6e4f26", 1.6) + heap;
  return place(x, y, s, out);
}
function tailpipe(x, y, s, o) {
  o = o || {}; var t = now(), out = "", R = 46;
  // the pipe coming from the left, then the tip (wider), seen at three quarters, pointing right
  out += '<path d="M-260 -22 L-90 -26 L-90 26 L-260 22 Z" fill="#6b6f73"/>' + '<path d="M-260 -22 L-90 -26 L-90 26 L-260 22 Z" fill="url(#smcyl)"/>' + '<path d="M-260 -22 L-90 -26 M-260 22 L-90 26" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 30; i++) out += circ(-250 + rnd(i * 3) * 150, (rnd(i * 7) - .5) * 40, 1.2 + rnd(i) * 2, i % 2 ? "#8a5a3a" : "#5a3a2a", 0, ' opacity=".6"');   // rust
  out += rect(-110, -32, 20, 64, "#9aa3a9", 1.8, 3) + rect(-110, -32, 20, 64, "url(#smcylx)") + circ(-100, -38, 4, "#7f888f", 1.2);   // the clamp and its bolt
  out += '<path d="M-90 ' + -R + ' L60 ' + -R + ' L60 ' + R + ' L-90 ' + R + ' Z" fill="url(#smchrome)" stroke="' + INK + '" stroke-width="2.2"/>';
  out += line([[-60, -R + 6], [56, -R + 6]], "#fff", 2.4, ' opacity=".8"') + line([[-80, 10], [56, 12]], "#fff", 1.4, ' opacity=".5"');
  out += '<path d="M-90 ' + -R + ' Q-96 0 -90 ' + R + '" stroke="#555" stroke-width="2" fill="none"/>';   // the weld seam
  out += ell(60, 0, 20, R, "url(#smchrome)", 2.4) + ell(62, 0, 16, R - 6, "#e3e7ea", 1.2) + ell(64, 0, 13, R - 11, "#141414", 1.6);
  out += ell(64, 0, 22, R + 4, "#1a1a1a", 0, ' opacity=".35" filter="url(#smsoft)"') + ell(62, -R + 14, 6, 10, "#2a2a2a", 0, ' opacity=".6"');
  out += ell(50, -R * .55, 6, 4, "#fff", 0, ' opacity=".8"');
  // dark exhaust puffs
  if (o.smoke !== false) for (i = 0; i < 7; i++) { var u = (t * .35 + i / 7) % 1, px = 80 + u * 240, py = -10 - u * 60 + Math.sin(u * 6 + i) * 14, rr = 18 + u * 46;
    out += circ(px, py, rr, "#3b3a3a", 0, ' opacity="' + f(.45 * (1 - u)) + '" filter="url(#smsoft2)"'); }
  return place(x, y, s, out, o.rot || 0);
}

// ════════ 10. TWO GARDEN HOSES (after hose photos): a thick and a thin hose, each cut open along its top so the bore and
//  wall show: rubber with ribs, a woven reinforcement layer at the cut edge, water running inside; mud (silt) settling in
//  the bore. o.mud 0..1: the same mud in both; it closes the thin one first ══
function hose(x, y, s, o) {
  o = o || {}; var t = now(), out = "", R = o.r || 40, L = o.len || 420, wall = R * .22, mud = o.mud || 0, bore = R - wall, mudH = Math.min(bore * 2, mud * 30), shut = mudH >= bore * 2 - 1;
  out += ell(0, R + 16, L * .55, 9, INK, 0, ' opacity=".15" filter="url(#smsoft)"');
  var x0 = -L / 2, x1 = L / 2;
  out += '<path d="' + P([[x0, -R], [x1, -R], [x1, R], [x0, R]]) + '" fill="' + HOSEG + '"/><path d="' + P([[x0, -R], [x1, -R], [x1, R], [x0, R]]) + '" fill="url(#smcyl)"/>';
  for (var xx = x0 + 6; xx < x1; xx += 9) out += line([[xx, -R + 2], [xx + 2, R - 2]], HOSEGD, 1, ' opacity=".35"');   // ribs
  out += line([[x0, -R * .55], [x1, -R * .55]], "#9fd09a", 2, ' opacity=".6"');
  // the cut window (middle part): wall thickness, the bore with water and mud
  var w0 = x0 + 40, w1 = x1 - 40, win = "";
  win += rect(w0, -bore, w1 - w0, bore * 2, "#bcd9e6");
  for (var i = 0; i < 9; i++) { var u = (t * .8 + i / 9) % 1, wy = -bore + 6 + rnd(i * 3) * (bore * 2 - mudH - 12); if (!shut) win += line([[w0 + u * (w1 - w0) - 30, wy], [w0 + u * (w1 - w0), wy]], "#fff", 2.4, ' opacity=".8"'); }
  if (mud) { var mp = [[w0, bore], [w0, bore - mudH * .8]]; for (xx = w0; xx <= w1; xx += 10) mp.push([xx, bore - mudH - Math.sin(xx / 30) * 3]); mp.push([w1, bore]);
    win += '<path d="' + P(mp) + '" fill="' + MUD + '"/>'; for (i = 0; i < 80 * mud; i++) win += circ(w0 + rnd(i * 2.3) * (w1 - w0), bore - rnd(i * 4.4) * mudH, 1 + rnd(i) * 1.8, i % 2 ? MUDD : "#9a7a52", 0); }
  win += rect(w0, -bore, w1 - w0, bore * 2, "url(#smcyl)");
  out += win;
  out += rect(w0, -R, w1 - w0, wall, "#2f5f2c") + rect(w0, R - wall, w1 - w0, wall, "#2f5f2c");
  for (xx = w0; xx < w1; xx += 6) { out += line([[xx, -R + 1], [xx + 5, -R + wall - 1]], "#e6e1c8", .9, ' opacity=".8"') + line([[xx, R - wall + 1], [xx + 5, R - 1]], "#e6e1c8", .9, ' opacity=".8"'); }   // woven reinforcement
  out += '<path d="M' + f(w0) + ' ' + -R + ' V' + R + ' M' + f(w1) + ' ' + -R + ' V' + R + '" stroke="' + INK + '" stroke-width="1.8"/>';
  out += '<path d="M' + f(x0) + ' ' + -R + ' H' + f(x1) + ' M' + f(x0) + ' ' + R + ' H' + f(x1) + '" stroke="' + INK + '" stroke-width="2.4"/>';
  // open end on the right: the bore seen end-on
  out += ell(x1, 0, R * .35, R, HOSEG, 2.2) + ell(x1, 0, bore * .35, bore, shut ? MUD : "#3a6f86", 1.6) + ell(x0, 0, R * .35, R, HOSEGD, 2.2);
  // the jet coming out (or a dribble when shut)
  if (!shut) { for (i = 0; i < 12; i++) { var u2 = (t * 1.2 + i / 12) % 1; out += circ(x1 + 10 + u2 * 120, -4 + u2 * u2 * 50 + (rnd(i) - .5) * 10, 3 * (1 - u2 * .4), "#7fb8d6", 0, ' opacity="' + f(1 - u2) + '"'); } out += line([[x1 + 6, 0], [x1 + 60, 6], [x1 + 120, 30]], "#9fd0e8", bore * .9, ' opacity=".5"'); }
  else for (i = 0; i < 2; i++) { var u3 = (t * .6 + i / 2) % 1; out += circ(x1 + 4, R * .3 + u3 * 60, 3.4, "#8a6a47", 0, ' opacity="' + f(1 - u3) + '"'); }
  return place(x, y, s, out);
}

// ════════ 11. PROPS: a staircase in side view (treads, risers, nosing, handrail with balusters, wood grain), a bathroom
//  mirror with its sink, a wall clock, a wall calendar ══
function stairs(x, y, s, o) {
  o = o || {}; var out = "", n = o.n || 9, tw = 62, rh = 40;
  // the wall behind and the stringer
  var prof = [[0, 0]]; for (var i = 0; i < n; i++) { prof.push([i * tw, -i * rh - rh]); prof.push([(i + 1) * tw, -i * rh - rh]); }
  prof.push([n * tw + 60, -n * rh]); prof.push([n * tw + 60, 40]); prof.push([0, 40]);
  out += '<path d="' + P(prof) + '" fill="' + WOOD + '"/>';
  for (i = 0; i < 40; i++) { var gy = -n * rh + i * (n * rh + 40) / 40; out += line([[0, gy], [n * tw + 60, gy + Math.sin(i) * 3]], WOODD, .8, ' opacity=".3"'); }
  for (i = 0; i < n; i++) { var sx = i * tw, sy = -i * rh - rh; out += rect(sx, sy, tw + 6, 7, WOODL, 1.6, 2) + rect(sx, sy + 7, tw, rh - 7, "#a4774a", 0) + line([[sx, sy + 7], [sx, sy + rh]], INK, 1.6) + rect(sx, sy + 7, tw, 4, "#6e4a2a", 0, 0, ' opacity=".5"'); }
  out += '<path d="' + P(prof) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  // balusters and the handrail
  for (i = 0; i < n; i++) { var bx = i * tw + 30, by = -i * rh - rh; out += rect(bx - 3, by - 120 - (rh / tw) * 30 + 30, 6, 120 - 30 + (rh / tw) * 30 - 30 + 30, "#e9e2d2", 1.2); }
  var hr = [[-30, -110], [n * tw + 40, -n * rh - 130]];
  out += line(hr, INK, 13) + line(hr, WOOD, 10) + line(hr.map(function (p) { return [p[0], p[1] - 2.5]; }), WOODL, 3) + rect(-36, -120, 14, 140, "#8a5f36", 1.8, 2) + rect(-40, -126, 22, 10, WOOD, 1.6, 3);
  return place(x, y, s, out);
}
function mirror(x, y, s, o, inner) {
  o = o || {}; var out = "", W = 300, H = 380, id = "smm" + (++CID);
  out += rect(-W / 2 - 18, -H / 2 - 18, W + 36, H + 36, "#c7b08a", 2.4, 10) + rect(-W / 2 - 18, -H / 2 - 18, W + 36, H + 36, "url(#sms)", 0, 10) + rect(-W / 2 - 4, -H / 2 - 4, W + 8, H + 8, "#8a7a5a", 1.4, 4);
  out += '<clipPath id="' + id + '"><rect x="' + (-W / 2) + '" y="' + (-H / 2) + '" width="' + W + '" height="' + H + '" rx="2"/></clipPath>';
  out += '<g clip-path="url(#' + id + ')"><rect x="' + (-W / 2) + '" y="' + (-H / 2) + '" width="' + W + '" height="' + H + '" fill="url(#smglass)"/>' + (inner || "") +
    '<path d="M' + (-W / 2 + 30) + ' ' + (-H / 2) + ' l-80 140 h30 l80 -140z M' + (-W / 2 + 90) + ' ' + (-H / 2) + ' l-120 210 h14 l120 -210z" fill="#fff" opacity=".22"/></g>';
  out += rect(-W / 2, -H / 2, W, H, "none", 2.2, 2);
  return place(x, y, s, out);
}
function sink(x, y, s) {
  var out = "";
  out += '<path d="M-170 0 H170 Q166 60 120 80 H-120 Q-166 60 -170 0Z" fill="#f4f3ef" stroke="' + INK + '" stroke-width="2.2"/>' + '<path d="M-170 0 H170 Q166 60 120 80 H-120 Q-166 60 -170 0Z" fill="url(#sms)"/>';
  out += ell(0, 4, 150, 14, "#dad8d0", 1.6) + ell(0, 8, 120, 9, "#c4c2ba", 0);
  out += rect(-10, -60, 20, 60, "url(#smchrome)", 1.8, 4) + '<path d="M-6 -56 Q-6 -80 30 -80 L46 -80 L46 -70 L30 -70 Q8 -70 8 -56Z" fill="#c9cfd4" stroke="' + INK + '" stroke-width="1.8"/>' + rect(-26, -40, 14, 10, "#c9cfd4", 1.4, 3) + rect(12, -40, 14, 10, "#c9cfd4", 1.4, 3);
  out += rect(-12, 80, 24, 120, "#e6e4dd", 1.8) + rect(-12, 80, 24, 120, "url(#smcylx)");
  return place(x, y, s, out);
}
function wallClock(x, y, r, o) {
  o = o || {}; var out = "", mins = o.min == null ? 20 : o.min, hrs = o.hr == null ? 10 : o.hr;
  out += circ(4, 6, r, INK, 0, ' opacity=".18" filter="url(#smsoft)"') + circ(0, 0, r, "#3b3f46", 2.4) + circ(0, 0, r * .9, "#fbf8f1", 1.6) + circ(0, 0, r * .9, "url(#sms)", 0);
  for (var i = 0; i < 60; i++) { var a = i / 60 * 6.28, r0 = i % 5 ? r * .84 : r * .76; out += line([[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a) * r * .88, Math.sin(a) * r * .88]], INK, i % 5 ? 1 : 2.6); }
  for (i = 1; i <= 12; i++) { var b = i / 12 * 6.28 - Math.PI / 2; out += txt(Math.cos(b) * r * .62, Math.sin(b) * r * .62 + r * .07, i, r * .17, INK, 700, "middle", "'Noto Serif'"); }
  if (o.arc) out += '<path d="M0 0 L0 ' + f(-r * .7) + ' A' + f(r * .7) + ' ' + f(r * .7) + ' 0 0 1 ' + f(Math.cos(mins / 60 * 6.28 - Math.PI / 2) * r * .7) + ' ' + f(Math.sin(mins / 60 * 6.28 - Math.PI / 2) * r * .7) + 'Z" fill="' + ORANGE + '" opacity=".25"/>';
  var ma = mins / 60 * 6.28 - Math.PI / 2, ha = (hrs + mins / 60) / 12 * 6.28 - Math.PI / 2;
  out += line([[0, 0], [Math.cos(ha) * r * .45, Math.sin(ha) * r * .45]], INK, 5) + line([[0, 0], [Math.cos(ma) * r * .7, Math.sin(ma) * r * .7]], INK, 3.4) + circ(0, 0, 5, ORANGE, 1.4);
  out += '<path d="M' + f(-r * .5) + ' ' + f(-r * .55) + ' A' + f(r * .8) + ' ' + f(r * .8) + ' 0 0 1 ' + f(r * .4) + ' ' + f(-r * .7) + '" stroke="#fff" stroke-width="4" fill="none" opacity=".5"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ')', out);
}
function calendar(x, y, s, o) {
  o = o || {}; var out = "", pages = o.pages || ["شهر ١", "شهر ٢", "شهر ٣"], flip = o.flip || 0;
  out += rect(-90, -110, 180, 220, "#fbf8f1", 2.2, 6) + rect(-90, -110, 180, 46, ORANGE, 2.2, 6) + rect(-90, -80, 180, 16, ORANGE);
  for (var i = 0; i < 6; i++) out += circ(-62 + i * 25, -110, 5, "#d6d0c2", 1.6) + rect(-64 + i * 25, -124, 4, 18, "#8f969c", 1, 2);
  out += txt(0, -78, pages[Math.min(pages.length - 1, Math.floor(flip))], 22, "#fff", 800);
  for (var r = 0; r < 5; r++) for (var c = 0; c < 7; c++) { var cx = -72 + c * 24, cy = -40 + r * 28; out += rect(cx - 9, cy - 9, 18, 18, (r * 7 + c) % 9 === 3 ? "#f1d9c4" : "none", .8); }
  out += rect(-90, -110, 180, 220, "url(#sms)", 0, 6);
  return place(x, y, s, out);
}

// the bumper's icon: a lit cigarette across the dial
function icon(x, y, s) { return cigarette(x, y, s * .36, { ash: .4, puff: .5, smokeH: 220, rot: -25 }); }

return { DEFS: DEFS, C: C, cigarette: cigarette, pack: pack, ashtray: ashtray, smoke: smoke, puff: puff, arteryCut: arteryCut, arteryRing: arteryRing, rbc: rbc,
  hemoglobin: hemoglobin, oxy: oxy, carbonMono: carbonMono, sperm: sperm, spermField: spermField, dna: dna, heart: heart, skinBlock: skinBlock, sack: sack, tailpipe: tailpipe,
  hose: hose, stairs: stairs, mirror: mirror, sink: sink, wallClock: wallClock, calendar: calendar, icon: icon,
  helpers: { CR: CR, P: P, shape: shape, line: line, solid: solid, vol: vol, place: place, G: G, ell: ell, circ: circ, rect: rect, txt: txt, rnd: rnd, clipTo: clipTo, clipD: clipD, lerp: lerp } };
})();
