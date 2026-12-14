/* «عضة البطارية» — the episode's own drawings, in the «اسكتش» hand after «الولادة» and «مكبس الرموش»: solid fills with
   volume (light top-left, shade bottom-right, the «solid» rim filter), ink outline, hatching on the shade side, real shapes
   from reference photos (refs/SOURCES.md): the TV remote traced from a top-view photo, its battery compartment from a
   close-up of an open one, the AA cell and its ends from macro photos, the zinc-carbon cell's layers from cut-open cells
   and the standard cross-section, the mouth and teeth from close-ups of a man biting, the butane cylinder and burner,
   the metro car door, the oesophagus from an anatomy plate, the RC toy car.
   Each drawing works in its own local units and is placed with (x, y, s). Self-contained: own defs and helpers. */
var BB = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0", MUTE = "#6d6a64";
var C = {
  INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, MUTE: MUTE,
  PLAS: "#34363c", PLASD: "#1f2024", PLASL: "#565a63", RUB: "#4b4f57", RUBD: "#33363c", RUBL: "#6c717b", RED: "#b8422f", REDD: "#8a2c1e",
  STEEL: "#c9cfd4", STEELD: "#8d969d", STEELL: "#f2f4f5",
  LAB: "#3f6a8c", LABD: "#2b4d68", LABL: "#6f97b6", BAND: "#e9dcbc", BANDD: "#c9b78f",
  ZINC: "#a9b1b6", ZINCD: "#7e878d", ZINCL: "#d7dde0", SEP: "#d9c49a", SEPD: "#b49c6c", MIX: "#34302c", MIXD: "#1d1a17", MIXL: "#55504a",
  ROD: "#43464c", RODD: "#25272b", RODL: "#7b8088", BRASS: "#c9a24a", BRASSD: "#957326", BRASSL: "#ecd68e", PITCH: "#1b1815",
  SKIN: "#e0a98a", SKIND: "#c07f62", SKINL: "#efc3a8", LIP: "#c8796c", LIPD: "#9e5547", LIPL: "#e0a093", GUM: "#e3999a", GUMD: "#c26f72",
  TOOTH: "#f3ecdc", TOOTHD: "#d3c6a8", TOOTHL: "#fffdf6", EDGE: "#c4cdd2", MOUTH: "#3b1b18", TONGUE: "#b8605e",
  GAS: "#cfe3ee", ELEC: "#2f7fb8", ION: "#d9823f", CRUST: "#f4f2ec", CRUSTD: "#c9c6bc",
  CYL: "#8193a1", CYLD: "#5d6e7b", CYLL: "#b4c3ce", FLAME: "#4f8fd8", HOSE: "#c47a3c",
  CAR: "#dfe1da", CARD: "#b9bcb2", STRIPE: "#4a6f8a", GLASS: "#2b3440", FLOOR: "#b9ad93"
};
var DEFS = '<defs><pattern id="bbh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="bbhw" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#fff" stroke-width="1.1" opacity=".22"/></pattern>' +
  '<radialGradient id="bbv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="bbs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".24"/></radialGradient>' +
  '<radialGradient id="bbin" cx=".5" cy=".5" r=".62"><stop offset=".5" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".34"/></radialGradient>' +
  // a horizontal cylinder: light band high, dark underside (overlay on any body colour)
  '<linearGradient id="bbcyH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2016" stop-opacity=".25"/><stop offset=".12" stop-color="#fff" stop-opacity=".18"/><stop offset=".26" stop-color="#fff" stop-opacity=".5"/><stop offset=".4" stop-color="#fff" stop-opacity=".05"/><stop offset=".72" stop-color="#2a2016" stop-opacity=".18"/><stop offset="1" stop-color="#2a2016" stop-opacity=".5"/></linearGradient>' +
  // a vertical cylinder: light band left of centre, dark right side
  '<linearGradient id="bbcyV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2016" stop-opacity=".3"/><stop offset=".14" stop-color="#fff" stop-opacity=".2"/><stop offset=".28" stop-color="#fff" stop-opacity=".5"/><stop offset=".42" stop-color="#fff" stop-opacity=".06"/><stop offset=".75" stop-color="#2a2016" stop-opacity=".2"/><stop offset="1" stop-color="#2a2016" stop-opacity=".5"/></linearGradient>' +
  '<linearGradient id="bbmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".3" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="bbmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7f888f"/><stop offset=".25" stop-color="#e9ecee"/><stop offset=".45" stop-color="#b9c0c5"/><stop offset=".7" stop-color="#eef0f1"/><stop offset="1" stop-color="#8a939a"/></linearGradient>' +
  '<linearGradient id="bbbrass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#957326"/><stop offset=".3" stop-color="#ecd68e"/><stop offset=".55" stop-color="#c9a24a"/><stop offset="1" stop-color="#7d5f1c"/></linearGradient>' +
  '<linearGradient id="bbrod" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#25272b"/><stop offset=".3" stop-color="#7b8088"/><stop offset=".45" stop-color="#4a4d54"/><stop offset="1" stop-color="#1d1f22"/></linearGradient>' +
  '<radialGradient id="bbplas" cx=".5" cy=".5" r=".75" fx=".28" fy=".2"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>' +
  '<radialGradient id="bbbtn" cx=".5" cy=".5" r=".6" fx=".35" fy=".3"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>' +
  '<radialGradient id="bbglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3c8" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd27a" stop-opacity=".5"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="bbred" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd0c4" stop-opacity="1"/><stop offset=".35" stop-color="#e2553a" stop-opacity=".7"/><stop offset="1" stop-color="#e2553a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="bbskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f1cbb3"/><stop offset=".6" stop-color="#e0a98a"/><stop offset="1" stop-color="#c98d6f"/></radialGradient>' +
  '<radialGradient id="bbfade" cx=".5" cy=".5" r=".5"><stop offset=".7" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="bbtooth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9dcc0"/><stop offset=".25" stop-color="#f6f0e2"/><stop offset=".78" stop-color="#f3ede0"/><stop offset="1" stop-color="#c9d3d8"/></linearGradient>' +
  '<linearGradient id="bbtooth2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e9dcc0"/><stop offset=".25" stop-color="#f6f0e2"/><stop offset=".78" stop-color="#f3ede0"/><stop offset="1" stop-color="#c9d3d8"/></linearGradient>' +
  '<linearGradient id="bbtoothx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".25" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>' +
  '<linearGradient id="bblip" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d48a7c"/><stop offset=".55" stop-color="#c8796c"/><stop offset="1" stop-color="#a65d50"/></linearGradient>' +
  '<linearGradient id="bbflame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2b5fb0"/><stop offset=".55" stop-color="#6aa7ee" stop-opacity=".85"/><stop offset="1" stop-color="#bfe0ff" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="bbscreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#14171d"/><stop offset="1" stop-color="#262a32"/></linearGradient>' +
  '<linearGradient id="bbtv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd0ee"/><stop offset=".55" stop-color="#cfe8f3"/><stop offset=".56" stop-color="#7fb35e"/><stop offset="1" stop-color="#4f8a3c"/></linearGradient>' +
  '<filter id="bbsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<filter id="bbsoft"><feGaussianBlur stdDeviation="3"/></filter><filter id="bbsoft6"><feGaussianBlur stdDeviation="6"/></filter>' +
  '<filter id="bbblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
  '<filter id="bbgrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>' +
  '<filter id="bbspeck" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".35" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.4 -.55"/><feComposite in2="SourceGraphic" operator="in"/></filter>' +
  '</defs>';
function f(n) { return (+n).toFixed(1); }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function lerp(a, b, k) { return a + (b - a) * k; }
function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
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
function poly(pts) { return "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; }
function shape(pts, fill, sw, ex) { return '<path d="' + CR(pts, true) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"' + (ex || "") + '/>'; }
function line(pts, col, w, ex) { return '<path d="' + CR(pts, false) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"' + (ex || "") + '/>'; }
function seg(a, b, col, w, ex) { return '<path d="M' + f(a[0]) + ' ' + f(a[1]) + ' L' + f(b[0]) + ' ' + f(b[1]) + '" stroke="' + col + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (ex || "") + '/>'; }
var CID = 0;
function clipTo(pts, inner) { var id = "bbc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "bbc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#bbh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function volD(d, id) { return '<path d="' + d + '" fill="url(#' + (id || 'bbv') + ')" stroke="none"/>' + (id === 'bbin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#bbsol)"/>'); }
function vol(pts, id) { return volD(CR(pts, true), id); }
function solidD(d, fill, sw, id) { return '<path d="' + d + '" fill="' + fill + '"/>' + volD(d, id) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function solid(pts, fill, sw, id) { return solidD(CR(pts, true), fill, sw, id); }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + Math.max(0, op).toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
function rr(x, y, w, h, r, fill, sw, ex) { return '<rect x="' + f(x) + '" y="' + f(y) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + f(r) + '" fill="' + fill + '" stroke="' + (sw === 0 ? "none" : INK) + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function rrD(x, y, w, h, r) { return "M" + f(x + r) + " " + f(y) + " H" + f(x + w - r) + " Q" + f(x + w) + " " + f(y) + " " + f(x + w) + " " + f(y + r) + " V" + f(y + h - r) + " Q" + f(x + w) + " " + f(y + h) + " " + f(x + w - r) + " " + f(y + h) + " H" + f(x + r) + " Q" + f(x) + " " + f(y + h) + " " + f(x) + " " + f(y + h - r) + " V" + f(y + r) + " Q" + f(x) + " " + f(y) + " " + f(x + r) + " " + f(y) + " Z"; }
function ell(cx, cy, rx, ry, fill, sw, ex) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + fill + '" stroke="' + (sw === 0 ? "none" : INK) + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (ex || "") + '/>'; }
function circ(cx, cy, r, fill, sw, ex) { return ell(cx, cy, r, r, fill, sw, ex); }
function T(txt, x, y, sz, col, wt, ex) { return '<text x="' + f(x) + '" y="' + f(y) + '" text-anchor="middle" style="font:' + (wt || 800) + ' ' + sz + 'px \'Noto Sans Arabic\',\'Noto Sans\',sans-serif;fill:' + (col || INK) + '"' + (ex || "") + '>' + txt + '</text>'; }
function shadow(cx, cy, rx, ry, op) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="#2a2016" opacity="' + (op || .22) + '" filter="url(#bbsoft6)"/>'; }

// ── the AA cell, side view, lying along x: − end at the left (x −150), + end at the right (nipple to x +158), Ø 86.
//    Real proportions of an AA (50.5 × 14.5 mm, nipple Ø 5.5 mm). The label: slate blue with a cream band at the + end.
//    o.dent 0..1: tooth marks pressed in (two upper incisors on top, two lower on the bottom) with the label scuffed off.
//    o.leak 0..1: the white crust (potassium carbonate) round the + end and a drop of caustic fluid.
//    o.shine (default 1), o.flat (no shadow), o.label false (bare can). ──
function aa(o) {
  o = o || {}; var dt = clamp(o.dent || 0), lk = clamp(o.leak || 0), out = "", R = 43;
  // body outline: top and bottom edges carry the dents as small dips where the teeth pressed
  function edge(sgn, xs) { var pts = []; for (var x = -146; x <= 140; x += 6) { var d = 0; xs.forEach(function (c) { var u = (x - c) / 16; d += Math.exp(-u * u) * 6 * dt; }); pts.push([x, sgn * (R - d)]); } return pts; }
  var DX = o.dx || [-4, 44], DXB = o.dxb || [2, 40], top = edge(-1, DX), bot = edge(1, DXB);
  var body = top.concat([[143, -R + 2], [143, R - 2]]).concat(bot.slice().reverse()).concat([[-149, R - 3], [-149, -R + 3]]);
  out += o.flat ? "" : shadow(4, R + 10, 160, 9, .25);
  // − end: the flat steel bottom with its dark insulating ring
  out += rr(-153, -R + 4, 10, 2 * R - 8, 3, "url(#bbmetx)", 1.8) + seg([-147, -R + 6], [-147, R - 6], "#2a2a2a", 2.2, ' opacity=".7"');
  // + end: the crimped shoulder, the top cap and the nipple
  out += rr(138, -R + 3, 10, 2 * R - 6, 4, "url(#bbmet)", 1.8) + rr(146, -R + 12, 6, 2 * R - 24, 2, "url(#bbmet)", 1.6);
  out += '<path d="M150 -17 Q150 -19 152 -19 L156 -19 Q160 -19 160 -14 L160 14 Q160 19 156 19 L152 19 Q150 19 150 17 Z" fill="url(#bbmet)" stroke="' + INK + '" stroke-width="1.8"/>' + seg([157, -12], [157, 12], "#fff", 1.6, ' opacity=".7"');
  // the label
  var lab = o.label === false ? C.STEEL : C.LAB;
  out += '<path d="' + poly(body) + '" fill="' + lab + '"/>';
  if (o.label !== false) {
    out += clipD(poly(body), rr(70, -R - 2, 74, 2 * R + 4, 0, C.BAND, 0) + rr(64, -R - 2, 6, 2 * R + 4, 0, ORANGE, 0) +
      T("+", 112, 12, 34, BLUE, 900) + T("−", -126, 10, 28, "#dfe9f1", 900) +
      '<text x="-30" y="9" text-anchor="middle" style="font:900 27px \'Noto Sans\',sans-serif;fill:#e9f1f6;letter-spacing:1px">AA 1.5V</text>' +
      seg([-110, -26], [40, -26], "#e9f1f6", 1.4, ' opacity=".35"') + seg([-110, 24], [40, 24], "#0f2333", 1.4, ' opacity=".25"'));
  }
  // cylinder shading, hatching on the underside, the long shine
  out += '<path d="' + poly(body) + '" fill="url(#bbcyH)"/>' + clipD(poly(body), rr(-150, 22, 300, 30, 0, "url(#bbh)", 0) + seg([-134, -24], [132, -24], "#fff", 5, ' opacity="' + (.5 * (o.shine == null ? 1 : o.shine)) + '"') + seg([-120, -30], [60, -30], "#fff", 1.6, ' opacity=".6"'));
  // tooth marks: a shaded pit with a bright lip, the label torn so the steel shows
  if (dt > 0) {
    DX.map(function (x) { return [x, -1]; }).concat(DXB.map(function (x) { return [x, 1]; })).forEach(function (m, i) { var x = m[0], sg = m[1], y = sg * (R - 6 * dt);
      // the pit: a dark crescent just inside the dipped edge, the steel can showing where the label tore, a bright far lip
      var pit = '<path d="M' + f(x - 17) + ' ' + f(y) + ' Q' + f(x) + ' ' + f(y - sg * 17) + ' ' + f(x + 17) + ' ' + f(y) + ' Q' + f(x) + ' ' + f(y - sg * 6) + ' ' + f(x - 17) + ' ' + f(y) + ' Z"';
      out += G("", pit + ' fill="#c9cfd4" stroke="' + INK + '" stroke-width="1.3"/>' + pit + ' fill="url(#bbmet)" opacity=".8"/>' +
        '<path d="M' + f(x - 15) + ' ' + f(y - sg * 1) + ' Q' + f(x) + ' ' + f(y - sg * 9) + ' ' + f(x + 15) + ' ' + f(y - sg * 1) + '" stroke="#1d2a36" stroke-width="3" fill="none" opacity=".55"/>' +
        line([[x - 16, y - sg * 2], [x, y - sg * 16], [x + 16, y - sg * 2]], "#fff", 1.5, ' opacity=".85"') +
        '<path d="M' + f(x - 12) + ' ' + f(y - sg * 12) + ' l5 ' + f(-sg * 4) + ' l5 ' + f(sg * 3) + ' l6 ' + f(-sg * 3) + ' l6 ' + f(sg * 4) + '" stroke="' + INK + '" stroke-width="1.1" fill="none" opacity=".6"/>', dt);
      // scuffs: short pale scratches where the enamel slid on the label
      for (var j = 0; j < 4; j++) out += seg([x - 18 + j * 11 + rnd(i * 7 + j) * 4, y - sg * (18 + rnd(i + j) * 5)], [x - 14 + j * 11, y - sg * (24 + rnd(j * 3 + i) * 6)], "#e9f1f6", 1.1, ' opacity="' + f(.55 * dt) + '"');
    });
  }
  out += '<path d="' + poly(body) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  // the leak: crystals of white crust round the + end, a stain on the label, a hanging drop
  if (lk > 0) {
    var cr = "";
    out += G("", ell(120, 0, 34, 40, "#8a6a3a", 0, ' opacity=".35" filter="url(#bbsoft)"'), lk);
    for (var i = 0; i < 70; i++) { var a = rnd(i) * 6.28, rr0 = 6 + rnd(i + 40) * 42, cx = 146 + Math.cos(a) * rr0 * .45, cy = Math.sin(a) * rr0, r = 2.4 + rnd(i + 9) * 4.5;
      if (cx < 128) cx = 128 + rnd(i + 3) * 12;
      var pts = []; for (var k = 0; k < 6; k++) { var aa2 = k / 6 * 6.28 + rnd(i * 6 + k), rk = r * (.7 + rnd(i * 13 + k) * .5); pts.push([cx + Math.cos(aa2) * rk, cy + Math.sin(aa2) * rk]); }
      cr += solid(pts, C.CRUST, 1.2, "bbs") + circ(cx - r * .3, cy - r * .3, r * .25, "#fff", 0, ' opacity=".8"'); }
    out += G("", cr, lk);
    var dy = 48 + 26 * ((now() * .35) % 1) * lk;
    out += G("", '<path d="M150 40 Q154 ' + f(dy - 10) + ' 150 ' + f(dy) + ' Q146 ' + f(dy - 10) + ' 150 40 Z" fill="#dfeaf0" stroke="' + INK + '" stroke-width="1.4"/>' + circ(149, dy - 6, 2.2, "#fff", 0), lk);
  }
  return out;
}

// ── the TV remote from the top, traced from a top-view photo (refs): a long rounded body slightly wider at the bottom,
//    the IR window on the top edge, a red indicator LED, the red power key, two keys, the silver ring of the arrow pad
//    with OK, four keys round it, the 3×4 number pad, an embossed logo. Local: x −90..90, y −264..257 (IR window up).
//    o.press: "power" | "ok" | a digit, o.led 0..1 (indicator lit), o.ir 0..1 (the invisible beam drawn as arcs),
//    o.back: true draws the back with the battery compartment instead (see remoteBack). ──
var RMT = [[0, -264], [40, -263], [64, -258], [79, -242], [83, -214], [84, -120], [85, 0], [87, 120], [89, 196], [88, 226], [76, 245], [50, 254], [0, 257],
  [-50, 254], [-76, 245], [-88, 226], [-89, 196], [-87, 120], [-85, 0], [-84, -120], [-83, -214], [-79, -242], [-64, -258], [-40, -263]];
function remoteBody() {
  var out = shadow(10, 10, 100, 270, .28).replace('ry="270"', 'ry="270"');
  out += '<path d="' + CR(RMT, true) + '" fill="' + C.PLAS + '"/>' + '<path d="' + CR(RMT, true) + '" fill="url(#bbplas)"/>';
  // the top face, a little lighter, inside the rounded rim; the rim lit on the left, dark on the right
  var inner = RMT.map(function (p) { return [p[0] * .9, p[1] * .965 - 2]; });
  out += '<path d="' + CR(inner, true) + '" fill="#3b3e45" opacity=".9"/>' + '<path d="' + CR(inner, true) + '" fill="url(#bbplas)" opacity=".7"/>';
  out += line([[-80, -230], [-82, -100], [-84, 60], [-86, 200]], "#8a8f99", 2.2, ' opacity=".7"') + line([[82, -220], [84, -40], [86, 120], [86, 215]], "#000", 4, ' opacity=".35"');
  out += clipD(CR(RMT, true), rr(40, -270, 60, 540, 0, "url(#bbh)", 0, ' opacity=".55"'));
  out += '<path d="' + CR(RMT, true) + '" fill="#000" filter="url(#bbsol)"/>' + '<path d="' + CR(RMT, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>';
  return out;
}
function key(x, y, w, h, r, fill, pressed, label, lc) {
  var k = pressed ? .92 : 1, out = "";
  out += rr(x - w / 2 + 1, y - h / 2 + 3, w, h, r, "#000", 0, ' opacity=".45"');
  out += G('translate(' + f(x) + ' ' + f(y + (pressed ? 2 : 0)) + ') scale(' + k + ')', rr(-w / 2, -h / 2, w, h, r, pressed ? C.RUBD : fill, 1.4) + rr(-w / 2, -h / 2, w, h, r, "url(#bbbtn)", 0) +
    (label ? '<text x="0" y="' + f(h * .22) + '" text-anchor="middle" style="font:700 ' + f(h * .62) + 'px \'Noto Sans\',sans-serif;fill:' + (lc || "#e7e9ee") + '">' + label + '</text>' : ""));
  return out;
}
function remote(o) {
  o = o || {}; var t = now(), out = "", pr = o.press;
  out += remoteBody();
  // IR window on the top edge and the indicator LED
  out += rr(-24, -266, 48, 12, 5, "#5a1d1a", 1.6) + rr(-20, -265, 40, 5, 3, "#a3423a", 0, ' opacity=".7"');
  var led = clamp(o.led || 0);
  out += circ(0, -238, 4.5, led > 0 ? "#ff6a4a" : "#6a2a24", 1.2) + (led > 0 ? circ(0, -238, 16, "url(#bbred)", 0, ' opacity="' + f(led) + '"') : "");
  // power key: red rubber with the power symbol
  var pk = pr === "power";
  out += circ(1, -202, 19, "#000", 0, ' opacity=".45"') + G('translate(0 ' + (pk ? -203 : -205) + ') scale(' + (pk ? .93 : 1) + ')', circ(0, 0, 18, pk ? C.REDD : C.RED, 1.6) + circ(0, 0, 18, "url(#bbbtn)", 0) +
    '<path d="M-6.5 -5 A9 9 0 1 0 6.5 -5" transform="translate(0 2)" stroke="#f6e3dc" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + seg([0, -9], [0, 1], "#f6e3dc", 2.6));
  out += key(-40, -168, 34, 16, 8, C.RUB) + key(40, -168, 34, 16, 8, C.RUB);
  out += '<path d="M-48 -171 h4 l5 -4 v12 l-5 -4 h-4 Z M-34 -172 l6 6 M-28 -172 l-6 6" stroke="#cfd3da" stroke-width="1.3" fill="#cfd3da"/>' +
    '<path d="M33 -172 h14 M33 -168 h14 M33 -164 h14" stroke="#cfd3da" stroke-width="1.6"/>';
  // arrow pad: the silver ring with four arrow marks and OK in the middle, four small keys round it
  out += circ(1, -92, 52, "#000", 0, ' opacity=".4"') + circ(0, -95, 50, "url(#bbmetx)", 1.8) + circ(0, -95, 50, "url(#bbbtn)", 0, ' opacity=".6"') + circ(0, -95, 25, C.PLASD, 1.4);
  [[0, -136, 0], [0, -54, 180], [-41, -95, -90], [41, -95, 90]].forEach(function (a) { out += G('translate(' + a[0] + ' ' + a[1] + ') rotate(' + a[2] + ')', '<path d="M-6 3 L0 -4 L6 3" stroke="#3a3d44" stroke-width="2.4" fill="none" stroke-linecap="round"/>'); });
  var ok = pr === "ok";
  out += G('translate(0 ' + (ok ? -93.5 : -95) + ') scale(' + (ok ? .94 : 1) + ')', circ(0, 0, 21, ok ? C.RUBD : C.RUB, 1.5) + circ(0, 0, 21, "url(#bbbtn)", 0) + '<text x="0" y="6" text-anchor="middle" style="font:800 15px \'Noto Sans\',sans-serif;fill:#e7e9ee">OK</text>');
  out += key(-64, -142, 28, 15, 7, C.RUB) + key(64, -142, 28, 15, 7, C.RUB) + key(-64, -46, 28, 15, 7, C.RUB) + key(64, -46, 28, 15, 7, C.RUB);
  out += '<path d="M-58 -142 h-10 M-64 -146 l-5 4 l5 4" stroke="#cfd3da" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M58 -140 l6 -6 l6 6 M60 -141 v4 h8 v-4" stroke="#cfd3da" stroke-width="1.4" fill="none"/>' +
    '<text x="-64" y="-42" text-anchor="middle" style="font:800 9px \'Noto Sans\',sans-serif;fill:#cfd3da">VOL</text><text x="64" y="-42" text-anchor="middle" style="font:800 9px \'Noto Sans\',sans-serif;fill:#cfd3da">CH</text>';
  // number pad 3 × 4
  var lab = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];
  for (var i = 0; i < 12; i++) { var cx = -46 + (i % 3) * 46, cy = 10 + Math.floor(i / 3) * 44; out += key(cx, cy, 36, 26, 9, C.RUB, pr === lab[i], lab[i]); }
  // embossed logo and the grip texture lines near the bottom
  out += ell(0, 212, 24, 7, "none", 1.4, ' stroke="#5b5f68"') + seg([-30, 232], [30, 232], "#555a63", 1.4) + seg([-24, 238], [24, 238], "#1a1b1e", 1.4);
  // the beam: invisible light, drawn as three arcs running up from the window
  var ir = clamp(o.ir || 0);
  if (ir > 0) for (var j = 0; j < 3; j++) { var p = ((t * 1.6 + j / 3) % 1), r = 30 + p * 120;
    out += '<path d="M' + f(-r * .7) + ' ' + f(-270 - r * .55) + ' Q0 ' + f(-270 - r * 1.05) + ' ' + f(r * .7) + ' ' + f(-270 - r * .55) + '" stroke="' + ORANGE + '" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 9" opacity="' + f(ir * (1 - p)) + '"/>'; }
  return out;
}
// the back of the remote with the battery door off: the recess (two AA cells in opposite ways, the spring on each − end,
// the flat plate on each + end, the bridge strap), embossed + / − marks, the latch slot; the door lies beside (drawn by
// remoteDoor). o.lift 0..1 lifts the left cell out and turns it; o.oxide 0..1 dulls the contacts with green-brown film.
function remoteBack(o) {
  o = o || {}; var out = "", lift = clamp(o.lift || 0), ox = clamp(o.oxide || 0);
  out += remoteBody();
  out += rr(-6, -250, 12, 6, 3, "#1a1b1e", 1.2) + T("REMOTE", 0, -150, 16, "#5b5f68", 700) + seg([-40, -140], [40, -140], "#5b5f68", 1.2);
  // the recess
  var X0 = -56, X1 = 56, Y0 = 16, Y1 = 236;
  out += rr(X0, Y0, X1 - X0, Y1 - Y0, 12, "#16171a", 2.2) + rr(X0, Y0, X1 - X0, Y1 - Y0, 12, "url(#bbin)", 0) + rr(X0 + 3, Y0 + 3, X1 - X0 - 6, 8, 4, "#4a4d55", 0, ' opacity=".7"');
  out += rr(X0 - 7, Y0 + 30, 5, 120, 2, "#111", 0) + rr(X1 + 2, Y0 + 30, 5, 120, 2, "#111", 0) + rr(-14, Y1 - 2, 28, 10, 3, "#111", 1.2);
  out += T("+", -27, Y0 + 30, 16, "#6b6f78", 900) + T("−", 27, Y0 + 30, 18, "#6b6f78", 900) + T("−", -27, Y1 - 12, 18, "#6b6f78", 900) + T("+", 27, Y1 - 12, 16, "#6b6f78", 900);
  // contacts: spring coils (− ends) and flat plates (+ ends)
  function spring(x, y, dir) { var s = rr(x - 16, y - (dir > 0 ? 2 : 4), 32, 6, 2, "url(#bbmetx)", 1.2); for (var i = 0; i < 5; i++) { var yy = y + dir * (5 + i * 4.5), rx = 13 - i * 1.6; s += ell(x, yy, rx, 3.4, "none", 4.2) + ell(x, yy, rx, 3.4, "none", 2.4, ' stroke="#d9dee2"') + '<path d="M' + f(x - rx * .7) + ' ' + f(yy - 2.4) + ' Q' + f(x) + ' ' + f(yy - 3.6) + ' ' + f(x + rx * .3) + ' ' + f(yy - 3.2) + '" stroke="#fff" stroke-width="1.2" fill="none"/>'; } return s; }
  function plate(x, y) { return rr(x - 15, y - 3, 30, 6, 2, "url(#bbmetx)", 1.2); }
  var oxc = ox > 0 ? function (x, y) { var s = ""; for (var i = 0; i < 9; i++) s += circ(x - 12 + rnd(i * 3 + x) * 24, y - 3 + rnd(i * 5 + y) * 6, 1.5 + rnd(i) * 2.2, i % 2 ? "#5e7a3a" : "#7a5a2e", 0, ' opacity="' + f(ox * .85) + '"'); return s; } : function () { return ""; };
  out += plate(-27, Y0 + 9) + oxc(-27, Y0 + 9) + spring(27, Y0 + 6, 1) + spring(-27, Y1 - 6, -1) + plate(27, Y1 - 9) + oxc(27, Y1 - 9);
  // the two cells (the left one + end up, the right one + end down), local AA is 300 long → scale .5 → 150, Ø 43
  var cellR = place(27, (Y0 + Y1) / 2, .5, aa({ flat: true }), 90);
  var lx = -27 + lift * 120, ly = (Y0 + Y1) / 2 - lift * 210, la = -90 + lift * 60;
  out += cellR;
  if (lift < 1) out += lift > 0 ? "" : "";
  out += G("", (lift > .02 ? shadow(lx + 10, ly + 20, 44, 80, .25 * (1 - lift * .5)) : "") + place(lx, ly, .5 + lift * .08, aa({ flat: true }), la));
  return out;
}
function remoteDoor() {
  var out = shadow(6, 8, 66, 118, .25), d = rrD(-56, -106, 112, 212, 14);
  out += solidD(d, C.PLAS, 2.2, "bbs") + rr(-48, -98, 96, 196, 10, "none", 1.2, ' stroke="#55585f"');
  for (var i = 0; i < 6; i++) out += seg([-26, -86 + i * 7], [26, -86 + i * 7], i % 2 ? "#1b1c20" : "#5b5f68", 1.6);
  out += rr(-14, 92, 28, 12, 3, C.PLASL, 1.4);
  return out;
}

// ── the bite (hook): the lower face from the front, close, a man biting an AA cell held across his front teeth.
//    From close-ups of a man biting (refs): nose base and nostrils at the top, the philtrum, the nasolabial folds, stubble,
//    the upper lip pulled up off the gums, upper teeth one by one (centrals 52 wide, laterals, pointed canines, premolars
//    going dark toward the corners), the lower teeth smaller, the cell between them with the incisors pressed into it and
//    sticking out of the right corner of the mouth, the lips wrapping it there. Local: x ±340, y −420..335, bite plane y 0.
//    o.bite 0..1 (jaw closes, the dents deepen), o.crunch 0..1 (strain marks where enamel meets the can). ──
function mouthBite(o) {
  o = o || {}; var t = now(), b = clamp(o.bite == null ? 1 : o.bite), cr = clamp(o.crunch || 0), out = "";
  var jaw = (1 - b) * 30 + Math.sin(t * 2.3) * 1.2 * b, dent = b * (o.dent == null ? 1 : o.dent);
  function J(p) { return [p[0], p[1] + (p[1] > 4 ? jaw : 0)]; }   // lower half follows the jaw
  // the face: skin from under the eyes to the chin, the jaw's curve, a soft neck shadow under the chin
  var FACE = [[-350, -430], [350, -430], [352, -120], [330, 70], [262, 226], [150, 312], [0, 338], [-150, 312], [-262, 226], [-330, 70], [-352, -120]].map(J);
  out += shadow(0, 360 + jaw, 260, 40, .3);
  out += solid(FACE, "url(#bbskin)", 2.6, "bbs");
  // stubble: a darker beard tone, then the dots, densest on the moustache and the chin
  var st = "";
  st += ell(0, 210 + jaw, 250, 140, "#5b3a2a", 0, ' opacity=".14" filter="url(#bbsoft6)"') + ell(0, -190, 170, 50, "#5b3a2a", 0, ' opacity=".16" filter="url(#bbsoft6)"');
  for (var i = 0; i < 620; i++) { var x = (rnd(i * 3.1) - .5) * 660, y = -230 + rnd(i * 7.7) * 560, inMou = Math.abs(x) < 215 && y > -175 && y < 190;
    if (inMou) continue; if (y < -150 && Math.abs(x) > 150) continue; if (y > -150 && y < 30 && Math.abs(x) > 300) continue;
    var p = J([x, y]); st += circ(p[0], p[1], .8 + rnd(i) * .9, "#3a2418", 0, ' opacity="' + f(.25 + rnd(i * 2) * .35) + '"'); }
  out += clipTo(FACE, st);
  // nasolabial folds from the nose wings down past the mouth corners, shaded on the cheek side
  [-1, 1].forEach(function (sd) {
    var fold = [[sd * 96, -268], [sd * 150, -200], [sd * 206, -110], [sd * 236, -10], [sd * 246, 70]].map(J);
    out += line(fold.map(function (p) { return [p[0] + sd * 12, p[1]]; }), C.SKIND, 20, ' opacity=".45" filter="url(#bbsoft6)"') + line(fold, C.SKIND, 2.6, ' opacity=".75"') + line(fold.map(function (p) { return [p[0] - sd * 6, p[1] + 4]; }), "#fff", 2, ' opacity=".35"');
  });
  // the nose's base: tip, wings and nostrils (dark skin tone, no heavy ink), the columella, the shadow under it
  var NOSE = [[-46, -430], [46, -430], [62, -350], [92, -306], [96, -272], [80, -248], [44, -244], [0, -232], [-44, -244], [-80, -248], [-96, -272], [-92, -306], [-62, -350]];
  out += ell(0, -226, 110, 16, C.SKIND, 0, ' opacity=".5" filter="url(#bbsoft)"') + '<path d="' + CR(NOSE, true) + '" fill="' + C.SKIN + '"/>' + vol(NOSE, "bbs") +
    line([[-60, -420], [-66, -350]], C.SKIND, 10, ' opacity=".35" filter="url(#bbsoft)"') + line([[60, -420], [66, -350]], C.SKIND, 10, ' opacity=".45" filter="url(#bbsoft)"') +
    line([[-64, -340], [-92, -306], [-96, -272], [-80, -248], [-44, -244], [0, -232], [44, -244], [80, -248], [96, -272], [92, -306], [64, -340]], C.SKIND, 2.4);
  out += ell(-6, -318, 40, 26, "#fff", 0, ' opacity=".28" filter="url(#bbsoft)"');
  [-1, 1].forEach(function (sd) {
    out += line([[sd * 66, -306], [sd * 88, -290], [sd * 92, -268], [sd * 76, -252]], C.SKIND, 2.4) +
      '<path d="' + CR([[sd * 18, -250], [sd * 40, -262], [sd * 62, -258], [sd * 64, -248], [sd * 40, -242], [sd * 20, -242]], true) + '" fill="#5a2c22" stroke="' + C.SKIND + '" stroke-width="1.4"/>' +
      line([[sd * 24, -252], [sd * 44, -258]], "#000", 2, ' opacity=".35"');
  });
  // philtrum: two soft ridges with the groove between, down to the cupid's bow
  out += '<path d="M-14 -232 Q-22 -190 -26 -160 L26 -160 Q22 -190 14 -232 Z" fill="' + C.SKIND + '" opacity=".28"/>' + line([[-15, -232], [-20, -196], [-25, -162]], C.SKIND, 2.2) + line([[15, -232], [20, -196], [25, -162]], C.SKIND, 2.2) +
    line([[-21, -228], [-27, -168]], "#fff", 2, ' opacity=".35"') + line([[21, -228], [27, -168]], "#fff", 2, ' opacity=".35"');
  // the opening between the lips: dark inside, the tongue low down
  var OPEN = [[-172, 2], [-150, -38], [-112, -92], [-60, -120], [0, -126], [60, -120], [112, -92], [142, -64], [168, -54], [206, -50], [206, 50], [172, 56], [136, 72], [100, 100], [50, 118], [0, 122], [-60, 116], [-110, 92], [-150, 44]].map(J);
  var inside = '<path d="' + CR(OPEN, true) + '" fill="' + C.MOUTH + '"/>' + ell(-70, 90 + jaw, 120, 40, C.TONGUE, 0, ' opacity=".8"') + ell(-90, 78 + jaw, 60, 12, "#fff", 0, ' opacity=".12"') +
    rr(-200, -130, 400, 260, 0, "url(#bbin)", 0);
  // the cell across the teeth: centred at x 40, its + end out of the right corner, dents under the incisors
  var cell = place(40, 0, 1.12, aa({ flat: true, dent: dent, dx: [-60, -11.6], dxb: [-51, -20.5] }));
  // teeth: one tooth (root side, crown, edge), enamel gradient, the translucent edge, a highlight, growth lines, shade to the back
  function tooth(cx, w, root, edge, pointed, dark, upper, central) {
    var dir = upper ? 1 : -1, h = edge - root, pts = [[cx - w * .43, root + dir * 8], [cx - w * .5, root + h * .42], [cx - w * .47, edge - dir * 9], [cx - w * .36, edge - dir * 1.5],
      [cx, edge + dir * (pointed ? 9 : 1.5)], [cx + w * .36, edge - dir * 1.5], [cx + w * .47, edge - dir * 9], [cx + w * .5, root + h * .42], [cx + w * .43, root + dir * 8], [cx, root - dir * 3]];
    var d = CR(pts, true), s = '<path d="' + d + '" fill="url(#' + (upper ? 'bbtooth' : 'bbtooth2') + ')"/>' + '<path d="' + d + '" fill="url(#bbtoothx)"/>';
    s += clipD(d, rr(cx - w, upper ? edge - 12 : edge - 6, 2 * w, 18, 0, C.EDGE, 0, ' opacity=".55"') + rr(cx - w, upper ? root - 4 : root - 18, 2 * w, 22, 0, "#d9c89f", 0, ' opacity=".35"') +
      [.35, .55, .72].map(function (k) { var y = root + h * k; return line([[cx - w * .4, y], [cx, y + dir * 2], [cx + w * .4, y]], "#b9ab8c", 1, ' opacity=".35"'); }).join("") +
      (central ? line([[cx - w * .3, edge - dir * 4], [cx - w * .15, edge - dir * 2], [cx, edge - dir * 4], [cx + w * .15, edge - dir * 2], [cx + w * .3, edge - dir * 4]], "#9fb0b9", 1.1, ' opacity=".7"') : "") +
      line([[cx - w * .16, root + h * .22], [cx - w * .2, root + h * .62]], "#fff", Math.max(2, w * .12), ' opacity=".85"') +
      (dark ? '<path d="' + d + '" fill="#2a1410" opacity="' + f(dark) + '"/>' : ""));
    return s + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="1.7" stroke-linejoin="round"/>';
  }
  var UP = [[27, 52, -116, -44, 0, 0, 1], [72, 40, -108, -50, 0, .06, 0], [108, 34, -114, -47, 1, .16, 0], [136, 25, -100, -50, 0, .34, 0], [156, 17, -90, -50, 0, .55, 0]];
  var LO = [[17, 34, 100, 46, 0, 0, 1], [52, 36, 98, 48, 0, .06, 0], [88, 36, 104, 46, 1, .18, 0], [118, 28, 92, 50, 0, .36, 0], [142, 22, 82, 52, 0, .56, 0]];
  var teethU = "", teethL = "", gumU = [], gumL = [];
  [-1, 1].forEach(function (sd) {
    UP.forEach(function (q) { teethU += tooth(sd * q[0], q[1], q[2], q[3] + 6 * dent * (q[6] ? 1 : .4), q[4], q[5], true, q[6]); });
    LO.forEach(function (q) { teethL += tooth(sd * q[0], q[1], q[2] + jaw, q[3] + jaw - 5 * dent * (q[6] ? 1 : .4), q[4], q[5], false, q[6]); });
  });
  // gums: the upper band with its scalloped line and papillae between the teeth, stippled, the lower band the same upside down
  function gum(T, upper) {
    var xs = [], pts = []; T.forEach(function (q) { xs.push([q[0], q[1], q[2]]); xs.push([-q[0], q[1], q[2]]); }); xs.sort(function (a, b) { return a[0] - b[0]; });
    var dir = upper ? 1 : -1, y0 = upper ? -160 : 170 + jaw;
    pts.push([-200, y0]);
    xs.forEach(function (q, i) { var x = q[0], w = q[1], r = q[2] + (upper ? 0 : jaw);
      pts.push([x - w * .5, r + dir * 20]); pts.push([x - w * .3, r + dir * 3]); pts.push([x, r - dir * 2]); pts.push([x + w * .3, r + dir * 3]); });
    pts.push([xs[xs.length - 1][0] + 12, xs[xs.length - 1][2] + (upper ? 0 : jaw) + dir * 20]); pts.push([200, y0]);
    var d = CR(pts, true, .6), s = '<path d="' + d + '" fill="' + C.GUM + '"/>' + '<path d="' + d + '" fill="url(#bbs)"/>';
    for (var i = 0; i < 90; i++) { var x = -180 + rnd(i * 5 + (upper ? 0 : 99)) * 360, y = upper ? -150 + rnd(i * 3) * 30 : 112 + jaw + rnd(i * 3 + 7) * 30; s += circ(x, y, 1.1, "#fff", 0, ' opacity=".35"'); }
    return clipD(d, s) + '<path d="' + d + '" fill="none" stroke="' + C.GUMD + '" stroke-width="1.8" stroke-linejoin="round"/>';
  }
  var mouth = inside + cell + teethL + gum(LO, false) + teethU + gum(UP, true);
  // strain where the incisors press: short ink ticks and a sparkle on the steel
  if (cr > 0) [[27, -44], [-27, -44], [17, 46], [-17, 46]].forEach(function (p, i) { var sg = p[1] < 0 ? -1 : 1;
    var j = 2 * Math.sin(t * 14 + i); [-1, 1].forEach(function (sx) { mouth += G("", seg([p[0] + sx * (30 + j), p[1] - sg * 8], [p[0] + sx * (42 + j), p[1] - sg * 12], "#fff", 2.4) + seg([p[0] + sx * (30 + j), p[1] - sg * 14], [p[0] + sx * (40 + j), p[1] - sg * 22], "#fff", 2), cr * .9); }); });
  out += clipD(CR(OPEN, true), mouth);
  // the part of the cell outside the mouth (right of the corner) lies over the lips and cheek
  out += clipD("M206 -60 H420 V60 H206 Z", cell);
  // lips: the upper lip lifted (vermilion with the white roll above it), the fuller lower lip with a wet highlight; both wrap
  // the cell at the right corner; fine vertical lines; the corner creases
  var UL = [[-178, 0], [-152, -54], [-112, -110], [-64, -146], [-24, -158], [0, -148], [24, -158], [64, -146], [112, -110], [150, -70], [184, -60], [216, -56], [216, -48], [168, -54], [142, -64], [112, -92], [60, -120], [0, -126], [-60, -120], [-112, -92], [-150, -38], [-172, 2]];
  var LL = [[-178, 4], [-172, 2], [-150, 44], [-110, 92], [-60, 116], [0, 122], [50, 118], [100, 100], [136, 72], [172, 56], [216, 48], [216, 58], [170, 96], [110, 146], [44, 178], [0, 184], [-44, 178], [-104, 150], [-152, 86]].map(J);
  out += line([[-150, -60], [-110, -116], [-62, -152], [-24, -165], [0, -155], [24, -165], [62, -152], [110, -116], [150, -76]], "#fff", 3, ' opacity=".45"');
  out += solid(UL, "url(#bblip)", 2.2, "bbs") + solid(LL, "url(#bblip)", 2.2, "bbs");
  out += clipTo(UL, [-130, -100, -70, -40, -10, 20, 50, 80, 110, 140].map(function (x, i) { return line([[x, -150], [x + 3, -128], [x + 1, -106]], C.LIPD, 1, ' opacity=".45"'); }).join("") + ell(-20, -144, 60, 7, "#fff", 0, ' opacity=".2"'));
  out += clipTo(LL, [-130, -95, -60, -25, 10, 45, 80, 115, 150].map(function (x) { return line([[x, 120 + jaw], [x + 2, 150 + jaw], [x - 1, 176 + jaw]], C.LIPD, 1, ' opacity=".45"'); }).join("") +
    ell(-30, 150 + jaw, 70, 12, "#fff", 0, ' opacity=".5" filter="url(#bbsoft)"') + ell(-44, 146 + jaw, 22, 4, "#fff", 0, ' opacity=".7"'));
  out += line([[-178, 0], [-196, 8], [-206, 22]].map(J), C.SKIND, 2.4) + line([[216, -56], [232, -66]], C.SKIND, 2.2) + line([[216, 58], [232, 70]].map(J), C.SKIND, 2.2);
  // under the lower lip: the chin's crease in shadow, the lit chin below it
  out += hatchBand([[-110, 204], [-40, 222], [40, 222], [110, 204]].map(J), 14, .6) + line([[-100, 202], [0, 216], [100, 202]].map(J), C.SKIND, 3, ' opacity=".8"') + ell(0, 276 + jaw, 90, 30, "#fff", 0, ' opacity=".18" filter="url(#bbsoft6)"');
  return out;
}

// ── the zinc-carbon («regular») cell opened in steps, lying along x, + end (brass cap) to the right: the label, then the
//    zinc can, the paper separator soaked in paste, the black mix (manganese dioxide and carbon powder), and the carbon rod
//    in the middle. From cut-open cells (refs: the disassembled cell, the standard section). Each step shows its cut face.
//    Local: x −300..318, R 80. o.peel 0..1 opens the steps one after another (1 = all open). ──
function cyl(x0, x1, R, fill, faceFill, inner, rk) {
  var k = rk || .3, rx = R * k, d = "M" + f(x0) + " " + f(-R) + " L" + f(x1) + " " + f(-R) + " A" + f(rx) + " " + f(R) + " 0 0 1 " + f(x1) + " " + f(R) + " L" + f(x0) + " " + f(R) + " A" + f(rx) + " " + f(R) + " 0 0 1 " + f(x0) + " " + f(-R) + " Z";
  var s = '<path d="' + d + '" fill="' + fill + '"/>' + clipD(d, (inner || "") + '<path d="' + d + '" fill="url(#bbcyH)"/>' + rr(x0 - rx, R * .45, x1 - x0 + 2 * rx, R * .6, 0, "url(#bbh)", 0)) + '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  if (faceFill) s += ell(x1, 0, rx, R, faceFill, 2) + ell(x1 + rx * .15, 0, rx * .85, R * .9, "url(#bbs)", 0);
  return s;
}
function grains(x0, x1, R, n, seed, cols) { var s = ""; for (var i = 0; i < n; i++) { var x = x0 + rnd(i * 3 + seed) * (x1 - x0), y = (rnd(i * 7 + seed) * 2 - 1) * R, r = 1.2 + rnd(i + seed) * 2.6; s += circ(x, y, r, cols[i % cols.length], 0, ' opacity=".85"'); } return s; }
function cellLayers(o) {
  o = o || {}; var pk = o.peel == null ? 1 : o.peel, out = "", ST = [-70, 30, 100, 190];
  function open(i) { return ease(clamp(pk * 4 - i)); }
  // where each step's face sits (closed steps slide right, all the way to the end)
  var X = ST.map(function (x, i) { return lerp(292, x, open(i)); });
  out += shadow(10, 92, 330, 12, .28);
  // the rod and its brass cap (inner first; outer layers cover it)
  out += cyl(X[3], 292, 15, C.ROD, null, seg([X[3], -8], [288, -8], "#9aa0a8", 2, ' opacity=".6"'));
  out += cyl(292, 304, 21, "url(#bbbrass)", null) + '<path d="M304 -16 Q320 -14 320 0 Q320 14 304 16 Z" fill="url(#bbbrass)" stroke="' + INK + '" stroke-width="2"/>' + seg([309, -9], [314, -3], "#fff", 2, ' opacity=".8"');
  // the black mix with its grains
  out += cyl(X[2], X[3], 63, C.MIX, C.MIXD, grains(X[2] - 40, X[3] + 20, 63, 120, 3, [C.MIXL, C.MIXD, "#4a4038", "#6b6258"]));
  // the paper separator: fibres along the cell, a wavy cut edge
  var fib = ""; for (var i = 0; i < 40; i++) { var y = (rnd(i * 4) * 2 - 1) * 66, x = X[1] - 20 + rnd(i * 9) * (X[2] - X[1] + 30); fib += seg([x, y], [x + 10 + rnd(i) * 14, y + (rnd(i * 2) - .5) * 3], C.SEPD, 1, ' opacity=".7"'); }
  out += cyl(X[1], X[2], 69, C.SEP, "#efe1bd", fib);
  // the zinc can: dull grey metal, mottled, with scratches
  var zt = ""; for (var j = 0; j < 22; j++) zt += ell(X[0] - 10 + rnd(j * 5) * (X[1] - X[0] + 10), (rnd(j * 3) * 2 - 1) * 60, 6 + rnd(j) * 12, 3 + rnd(j + 4) * 5, C.ZINCD, 0, ' opacity=".28"');
  for (var m = 0; m < 8; m++) zt += seg([X[0] + rnd(m * 11) * (X[1] - X[0]), -50 + rnd(m * 13) * 100], [X[0] + rnd(m * 11) * (X[1] - X[0]) + 18, -48 + rnd(m * 13) * 100], "#fff", 1, ' opacity=".5"');
  out += cyl(X[0], X[1], 75, C.ZINC, C.ZINCL, zt + rr(X[0] - 20, -75, X[1] - X[0] + 40, 150, 0, "url(#bbmet)", 0, ' opacity=".35"'));
  // the label on the rest, with the steel bottom (− end) at the left
  var lb = rr(-300, -82, 200, 164, 0, C.LAB, 0) + rr(-190, -82, 10, 164, 0, ORANGE, 0) + T("1.5V", -232, 12, 34, "#e9f1f6", 900);
  out += cyl(-292, X[0], 80, C.LAB, "#9aa5ad", lb);
  out += '<path d="M-292 -80 A24 80 0 0 0 -292 80 L-300 78 A23 78 0 0 1 -300 -78 Z" fill="url(#bbmet)" stroke="' + INK + '" stroke-width="2"/>';
  out += T("+", 336, -26, 34, ORANGE, 900) + T("−", -330, 14, 40, BLUE, 900);
  return out;
}

// ── the same cell cut down its length (section), + up: brass cap on the carbon rod, the steel top, the pitch seal, an air
//    space, a paper washer, the black mix round the rod, the paper separator, the zinc can, the bottom washer and the steel
//    bottom (− terminal). Cut faces hatched. Local: x ±86, y −300..288.
//    o.flow 0..1: electrons round a wire from the zinc (−) through a small board with the IR LED back to the rod (+);
//    o.gas 0..1: gas bubbles and a grey film stuck on the rod (polarization), the flow slows;
//    o.rest 0..1: the bubbles drift up and away, fresh mix moves in to the rod; o.ions 0..1: zinc ions leaving the wall. ──
function cellSection(o) {
  o = o || {}; var t = now(), fl = clamp(o.flow || 0), gas = clamp(o.gas || 0), rest = clamp(o.rest || 0), ions = clamp(o.ions == null ? fl : o.ions), out = "";
  out += shadow(8, 300, 110, 12, .25);
  // jacket and zinc can (walls and bottom), hatched as cut metal
  out += rr(-86, -266, 172, 554, 8, C.LAB, 2.4) + rr(-86, -266, 172, 554, 8, "url(#bbh)", 0);
  out += '<path d="M-81 -250 H-72 V262 H72 V-250 H81 V272 H-81 Z" fill="' + C.ZINC + '" stroke="' + INK + '" stroke-width="2"/>' + '<path d="M-81 -250 H-72 V262 H72 V-250 H81 V272 H-81 Z" fill="url(#bbh)"/>';
  // inside the can: separator, mix, rod
  out += rr(-72, -213, 144, 461, 0, C.SEP, 1.6) + rr(-66, -205, 132, 453, 0, C.MIX, 1.6);
  out += clipD(rrD(-66, -205, 132, 453, 0), grains(-66, 66, 230, 520, 5, [C.MIXL, C.MIXD, "#4a4038", "#6b6258", "#2a2622"]).replace(/cy="([-\d.]+)"/g, function (m, v) { return 'cy="' + f(+v + 20) + '"'; }));
  out += rr(-11, -262, 22, 498, 4, "url(#bbrod)", 1.8) + seg([-5, -250], [-5, 226], "#9aa0a8", 1.6, ' opacity=".6"');
  // top: paper washer, air space, pitch seal, steel top cover, brass cap
  out += rr(-72, -221, 144, 8, 1, "#cdb385", 1.4) + rr(-72, -242, 144, 21, 0, "#efe6d2", 1.4) + T("هوا", -40, -227, 13, MUTE, 700) +
    rr(-81, -262, 162, 20, 2, C.PITCH, 1.8) + seg([-70, -256], [60, -256], "#5a524a", 2, ' opacity=".7"') + rr(-86, -272, 172, 10, 4, "url(#bbmet)", 1.8);
  out += rr(-11, -262, 22, 40, 2, "url(#bbrod)", 1.6) + '<path d="M-22 -270 L-22 -286 Q-22 -302 0 -302 Q22 -302 22 -286 L22 -270 Z" fill="url(#bbbrass)" stroke="' + INK + '" stroke-width="2"/>' + seg([-12, -292], [-4, -297], "#fff", 2, ' opacity=".8"');
  // bottom: insulating washer, steel bottom cover
  out += rr(-72, 248, 144, 14, 2, "#cdb385", 1.4) + '<path d="M-84 272 H84 V282 Q84 288 76 288 H-76 Q-84 288 -84 282 Z" fill="url(#bbmet)" stroke="' + INK + '" stroke-width="1.8"/>';
  // the + and − marks
  out += T("+", 46, -284, 30, ORANGE, 900) + T("−", 46, 318, 34, BLUE, 900);
  // the external circuit: wire, the board with a chip and the IR LED, electrons riding it from − to +
  if (fl > 0 || o.wire) {
    var W = [[0, 288], [0, 330], [190, 330], [190, 70], [190, -70], [190, -330], [0, -330], [0, -302]], Ls = [], tot = 0;
    for (var i = 1; i < W.length; i++) { var l = Math.hypot(W[i][0] - W[i - 1][0], W[i][1] - W[i - 1][1]); Ls.push(l); tot += l; }
    out += '<path d="M' + W.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + '" stroke="' + INK + '" stroke-width="7" fill="none" stroke-linejoin="round"/>' +
      '<path d="M' + W.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + '" stroke="#c46a3a" stroke-width="3.4" fill="none" stroke-linejoin="round"/>';
    // the board: green PCB with copper traces, a black chip and the clear IR LED dome
    out += rr(150, -70, 80, 140, 6, "#2f6b45", 2) + rr(150, -70, 80, 140, 6, "url(#bbs)", 0);
    for (var q = 0; q < 5; q++) out += line([[160, -50 + q * 22], [176, -50 + q * 22], [182, -44 + q * 22], [212, -44 + q * 22]], "#c9a24a", 1.6, ' opacity=".8"');
    out += rr(166, -16, 30, 30, 2, "#1d1d20", 1.4) + [0, 1, 2, 3].map(function (k) { return seg([170 + k * 7, -16], [170 + k * 7, -22], "#c9cfd4", 1.6) + seg([170 + k * 7, 14], [170 + k * 7, 20], "#c9cfd4", 1.6); }).join("");
    var ledOn = fl * (1 - gas * .85) * (.6 + .4 * Math.sin(t * 22));
    out += rr(204, -62, 14, 8, 1, "#888", 1) + '<path d="M201 -62 L201 -78 Q211 -92 221 -78 L221 -62 Z" fill="#d9e6ee" stroke="' + INK + '" stroke-width="1.6" opacity=".95"/>' + circ(211, -80, 22, "url(#bbred)", 0, ' opacity="' + f(ledOn * .9) + '"');
    // electrons: blue dots with a minus, spaced along the wire; slower and fewer when the rod is choked with gas
    var sp = (o.speed == null ? 1 : o.speed) * (1 - gas * .8), n = 14;
    for (var e = 0; e < n; e++) { var u = ((e / n + t * .07 * sp) % 1) * tot, a = 0, si = 0; while (si < Ls.length - 1 && a + Ls[si] < u) { a += Ls[si]; si++; }
      var kk = (u - a) / Ls[si], px = lerp(W[si][0], W[si + 1][0], kk), py = lerp(W[si][1], W[si + 1][1], kk);
      out += G("", circ(px, py, 9, C.ELEC, 1.4) + seg([px - 4, py], [px + 4, py], "#fff", 2), fl * (e % (gas > .5 ? 3 : 1) === 0 ? 1 : .25)); }
  }
  // zinc ions leaving the inner wall of the can into the paste
  if (ions > 0) for (var z = 0; z < 10; z++) { var side = z % 2 ? 1 : -1, ph = (t * .25 + rnd(z)) % 1, y = -170 + rnd(z * 3) * 380, x = side * (64 - ph * 30);
    out += G("", circ(x, y, 7, C.ION, 1.2) + T("+", x, y + 4, 11, "#fff", 900), ions * (1 - ph)); }
  // polarization: bubbles stuck to the rod and a grey film on it; at rest the bubbles rise away and fresh grains come in
  if (gas > 0 || rest > 0) {
    var film = gas * (1 - rest * .85);
    out += rr(-18, -205, 36, 440, 6, "#b8bcbf", 0, ' opacity="' + f(.75 * film) + '"') + rr(-18, -205, 36, 440, 6, "url(#bbh)", 0, ' opacity="' + f(.6 * film) + '"');
    for (var bb = 0; bb < 34; bb++) { var by = -196 + rnd(bb * 5) * 420, sd = bb % 2 ? 1 : -1, r = 5 + rnd(bb * 3) * 7, rise = rest * (60 + rnd(bb) * 200) + rest * ((t * 30 + bb * 13) % 60);
      rise = Math.min(rise, by + 190); var bx = sd * (13 + r + rest * (10 + rnd(bb + 7) * 34)), op = gas * (1 - rest * .9);
      out += G("", circ(bx, by - rise, r, C.GAS, 1.2) + circ(bx - r * .35, by - rise - r * .35, r * .3, "#fff", 0), op); }
    if (rest > 0) for (var g = 0; g < 14; g++) { var sd2 = g % 2 ? 1 : -1, gy = -180 + rnd(g * 9) * 380, gx = sd2 * lerp(58, 22, rest * (.6 + .4 * rnd(g)));
      out += G("", circ(gx, gy, 6, "#5a4a3a", 1.2) + circ(gx - 2, gy - 2, 2, "#8a7a6a", 0) + '<path d="M' + f(gx + sd2 * 12) + ' ' + f(gy) + ' l' + f(sd2 * 10) + ' 0" stroke="' + OLIVE + '" stroke-width="2.4" stroke-linecap="round"/>', rest); }
  }
  return out;
}

// ── a magnified look at the rod's surface (for the gas lines): graphite on the left, grains of the black mix on the right,
//    gas bubbles and a grey film between them. o.clear 0..1: the bubbles float off, the film thins, fresh grains reach
//    the rod and react (small sparks). Local: a circle of radius 200 at (0,0). ──
function rodZoom(o) {
  o = o || {}; var t = now(), cl = clamp(o.clear || 0), out = "", id = "bbrz" + (++CID);
  var inner = rr(-210, -210, 420, 420, 0, "#3a342e", 0);
  // the grains of mix: chunky dark crystals (manganese dioxide) and soft black carbon
  for (var i = 0; i < 60; i++) { var gx = -40 + rnd(i * 3) * 260, gy = -200 + rnd(i * 7) * 400, r = 10 + rnd(i) * 18;
    if (i < 12) gx = lerp(40 + rnd(i * 5) * 60, -40 + rnd(i * 2) * 14, cl);
    var pts = []; for (var k = 0; k < 7; k++) { var a = k / 7 * 6.283 + rnd(i * 9 + k), rk = r * (.7 + rnd(i * 11 + k) * .45); pts.push([gx + Math.cos(a) * rk, gy + Math.sin(a) * rk]); }
    inner += solid(pts, i % 3 ? "#4a3f36" : "#2b2622", 1.4, "bbs"); }
  // the graphite rod: layered, a bit glossy
  inner += rr(-210, -210, 160, 420, 0, C.ROD, 0) + rr(-210, -210, 160, 420, 0, "url(#bbcyV)", 0, ' opacity=".6"');
  for (var s2 = 0; s2 < 18; s2++) inner += seg([-205, -200 + s2 * 24], [-56, -204 + s2 * 24 + rnd(s2) * 6], "#5b6068", 1.4, ' opacity=".7"');
  inner += seg([-50, -210], [-50, 210], INK, 2.4);
  // the film on the rod
  inner += rr(-50, -210, 26, 420, 0, "#c9cdd0", 0, ' opacity="' + f(.85 * (1 - cl)) + '"') + rr(-50, -210, 26, 420, 0, "url(#bbh)", 0, ' opacity="' + f(.8 * (1 - cl)) + '"');
  // bubbles crowding the surface
  for (var b = 0; b < 16; b++) { var r = 12 + rnd(b * 3) * 16, by = -190 + rnd(b * 5) * 380 - cl * (120 + rnd(b) * 220 + (t * 40 + b * 20) % 80), bx = -24 + r + rnd(b + 2) * 20 + cl * rnd(b * 7) * 60;
    inner += G("", circ(bx, by, r, C.GAS, 1.6) + circ(bx, by, r, "url(#bbs)", 0) + circ(bx - r * .35, by - r * .35, r * .28, "#fff", 0), 1 - cl * .95); }
  // sparks where fresh grains touch the clean rod
  if (cl > .5) for (var p = 0; p < 6; p++) { var py = -170 + p * 66 + 8 * Math.sin(t * 5 + p), k2 = (cl - .5) * 2 * (.5 + .5 * Math.sin(t * 11 + p * 2));
    inner += G("", '<path d="M-44 ' + f(py) + ' l8 -6 l-2 8 l10 -4" stroke="#ffd27a" stroke-width="2.6" fill="none" stroke-linecap="round"/>' + circ(-44, py, 10, "url(#bbglow)", 0), k2); }
  out += '<clipPath id="' + id + '"><circle r="200"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '<circle r="200" fill="url(#bbin)"/></g>' + circ(0, 0, 200, "none", 5) + circ(0, 0, 208, "none", 2, ' stroke="' + MUTE + '"');
  return out;
}

// ── a flat TV on a low wooden unit: thin bezel, the IR receiver window and the standby LED under the screen, a pedestal.
//    o.on 0..1: off = a dark glossy screen with the room's reflection; on = a football match (stands, striped pitch,
//    lines, players, the score), the light spilling round it. Local: screen ±220 × ±128, unit y 170..300. ──
function tv(o) {
  o = o || {}; var t = now(), on = clamp(o.on || 0), out = "";
  if (on > 0) out += ell(0, 0, 330, 220, "url(#bbglow)", 0, ' opacity="' + f(on * .55) + '"');
  // the unit: wood, two drawers with handles, legs, its shadow
  out += shadow(0, 306, 300, 12, .3) + rr(-290, 170, 580, 120, 8, "#a8774a", 2.4) + rr(-290, 170, 580, 120, 8, "url(#bbs)", 0);
  for (var w = 0; w < 8; w++) out += line([[-280, 186 + w * 13], [-150, 184 + w * 13 + rnd(w) * 3], [0, 187 + w * 13], [280, 185 + w * 13]], "#7a5230", 1, ' opacity=".35"');
  out += rr(-270, 196, 250, 76, 5, "none", 1.8) + rr(20, 196, 250, 76, 5, "none", 1.8) + rr(-170, 228, 50, 9, 4, "url(#bbmet)", 1.4) + rr(120, 228, 50, 9, 4, "url(#bbmet)", 1.4);
  out += rr(-276, 290, 14, 14, 2, "#5a3a22", 1.6) + rr(262, 290, 14, 14, 2, "#5a3a22", 1.6);
  // pedestal and the set
  out += '<path d="M-20 128 L-26 162 L26 162 L20 128 Z" fill="#2b2d33" stroke="' + INK + '" stroke-width="2"/>' + ell(0, 166, 96, 8, "#2b2d33", 2) + ell(-20, 164, 40, 3, "#fff", 0, ' opacity=".25"');
  out += rr(-228, -138, 456, 268, 10, "#1b1c20", 2.6) + rr(-228, -138, 456, 268, 10, "url(#bbplas)", 0);
  var scr = rrD(-218, -128, 436, 240, 4);
  out += '<path d="' + scr + '" fill="url(#bbscreen)"/>';
  // off: the reflection of a window and a lamp, a long diagonal sheen
  out += clipD(scr, G("", rr(-180, -110, 90, 120, 4, "#fff", 0, ' opacity=".07"') + seg([-170, -50], [-100, -50], "#fff", 2, ' opacity=".07"') + '<path d="M-60 -128 L60 -128 L-60 112 L-180 112 Z" fill="#fff" opacity=".06"/>' + circ(150, -70, 30, "#fff", 0, ' opacity=".05"'), 1 - on * .8));
  if (on > 0) {
    var pic = "";
    // stands with the crowd, a roof edge, floodlight haze
    pic += rr(-220, -130, 440, 70, 0, "#3b4552", 0) + rr(-220, -130, 440, 14, 0, "#1f2530", 0);
    for (var i = 0; i < 260; i++) pic += circ(-218 + rnd(i * 3) * 436, -112 + rnd(i * 5) * 50, 2.2, ["#c84a3a", "#f0e6d0", "#e2b04a", "#4a6f8a", "#2a2016"][i % 5], 0, ' opacity=".85"');
    pic += rr(-220, -62, 440, 8, 0, "#c9cfd4", 0) + rr(-220, -54, 440, 6, 0, "#c0392b", 0);
    // the pitch: mowing stripes, the halfway line and centre circle in perspective, a goal box at the left
    for (var s = 0; s < 8; s++) pic += '<path d="M' + f(-220 + s * 60) + ' -48 L' + f(-220 + (s + 1) * 60) + ' -48 L' + f(-260 + (s + 1) * 72) + ' 112 L' + f(-260 + s * 72) + ' 112 Z" fill="' + (s % 2 ? "#4f9a46" : "#5aa850") + '"/>';
    pic += seg([10, -48], [24, 112], "#f4f4ea", 2.6) + ell(16, 20, 74, 26, "none", 2.4, ' stroke="#f4f4ea"') + '<path d="M-220 -20 L-150 -20 L-170 60 L-220 60" stroke="#f4f4ea" stroke-width="2.4" fill="none"/>';
    // players and the ball, moving a little
    [[-90, 0, 1], [-40, 40, 1], [60, -10, 1], [120, 50, 1], [-130, 70, 1], [150, -20, 0], [80, 30, 0], [-10, -20, 0], [-60, 80, 0], [180, 70, 0]].forEach(function (p, k) {
      var x = p[0] + 10 * Math.sin(t * 1.3 + k), y = p[1] + 4 * Math.cos(t + k), col = p[2] ? "#c0392b" : "#f4f2ec";
      pic += ell(x, y + 10, 7, 2.5, "#000", 0, ' opacity=".3"') + rr(x - 4, y - 8, 8, 12, 2, col, 1) + circ(x, y - 11, 3.2, "#c98d6f", 1) + seg([x - 2, y + 4], [x - 3, y + 10], INK, 2) + seg([x + 2, y + 4], [x + 3, y + 10], INK, 2); });
    var bx = 30 + 40 * Math.sin(t * 1.3); pic += circ(bx, 34, 4, "#fff", 1.2);
    // the score box
    pic += rr(-206, -120, 118, 30, 4, "#14171d", 0, ' opacity=".9"') + T("١ - ٠", -147, -98, 18, "#fff", 800) + rr(-88, -120, 52, 30, 4, "#e2b04a", 0) + T("٤٥", -62, -98, 16, INK, 800);
    pic += '<path d="' + scr + '" fill="url(#bbin)" opacity=".5"/>';
    // switching on: a white flash that settles into the picture
    out += G("", clipD(scr, pic), on) + (on < 1 ? '<path d="' + scr + '" fill="#fff" opacity="' + f(Math.max(0, .9 - Math.abs(on - .3) * 3)) + '"/>' : "");
  }
  out += '<path d="' + scr + '" fill="none" stroke="#000" stroke-width="2"/>';
  // under the screen: logo plate, IR receiver window, the standby LED (red when off, a faint white when on)
  out += rr(-24, 117, 48, 8, 3, "#2b2d33", 0) + rr(150, 116, 26, 10, 3, "#3a1414", 1.2) + rr(152, 117, 10, 4, 2, "#a3423a", 0, ' opacity=".6"');
  out += circ(190, 121, 3.4, on > .5 ? "#e8f2ff" : "#ff5a3a", 0) + circ(190, 121, 10, on > .5 ? "url(#bbglow)" : "url(#bbred)", 0, ' opacity="' + (on > .5 ? .5 : .9) + '"');
  return out;
}

// ── the gas cylinder (أنبوبة البوتاجاز) from photos: domed steel body with the welded seam round its middle, the foot ring
//    with its holes, the collar (two posts with hand holes) round the brass valve, the regulator clipped on top and its
//    hose. o.window 0..1 cuts a window to show the liquid gas and the vapour above it; o.open 0..1 turns the regulator
//    on (the vapour rises to the valve). Local: x ±122, y −300..240; the hose ends at (230, −40). ──
function butane(o) {
  o = o || {}; var t = now(), win = clamp(o.window || 0), op = clamp(o.open || 0), out = "";
  out += shadow(6, 244, 140, 12, .3);
  // the foot ring
  var foot = "M-98 196 L98 196 L104 236 Q104 242 96 242 L-96 242 Q-104 242 -104 236 Z";
  out += solidD(foot, C.CYLD, 2.2, "bbs") + rr(-74, 212, 36, 18, 8, "#1e252b", 1.4) + rr(38, 212, 36, 18, 8, "#1e252b", 1.4);
  // the body
  var body = "M-122 -92 C-122 -150 -82 -184 -40 -188 L40 -188 C82 -184 122 -150 122 -92 L122 168 C122 196 100 206 70 208 L-70 208 C-100 206 -122 196 -122 168 Z";
  out += '<path d="' + body + '" fill="' + C.CYL + '"/>' + clipD(body, rr(-130, -200, 260, 420, 0, "url(#bbcyV)", 0) + rr(60, -200, 70, 420, 0, "url(#bbh)", 0, ' opacity=".7"') +
    // the seam: a raised weld bead round the middle, the shoulder's ring, a few scuffs and the stencilled marks
    '<path d="M-122 18 Q0 34 122 18" stroke="' + C.CYLD + '" stroke-width="8" fill="none"/>' + '<path d="M-122 14 Q0 30 122 14" stroke="' + C.CYLL + '" stroke-width="2.4" fill="none"/>' + '<path d="M-122 22 Q0 38 122 22" stroke="' + INK + '" stroke-width="1.4" fill="none" opacity=".6"/>' +
    '<path d="M-100 -150 Q0 -126 100 -150" stroke="' + C.CYLD + '" stroke-width="2" fill="none" opacity=".7"/>' +
    [[-80, 80], [40, 130], [-30, -60], [70, -20]].map(function (p, i) { return seg(p, [p[0] + 16, p[1] + 3], "#fff", 1.4, ' opacity=".5"'); }).join("") +
    '<text x="-4" y="-96" text-anchor="middle" style="font:900 22px \'Noto Sans\',sans-serif;fill:' + C.CYLD + ';letter-spacing:3px">12.5 KG</text>') +
    '<path d="' + body + '" fill="#000" filter="url(#bbsol)"/>' + '<path d="' + body + '" fill="none" stroke="' + INK + '" stroke-width="2.6"/>';
  // the window: torn edge, the dark inside wall, the liquid with its surface, the vapour above
  if (win > 0) {
    var W0 = [[-84, -70], [-40, -84], [10, -76], [58, -86], [80, -40], [74, 20], [84, 80], [70, 150], [20, 170], [-30, 160], [-82, 168], [-90, 100], [-80, 40], [-92, -10]];
    var Wp = W0.map(function (p) { return [p[0] * win, (p[1] - 40) * win + 40]; }), lvl = 52 + 3 * Math.sin(t * 1.5);
    var inside = rr(-130, -120, 260, 320, 0, "#3a4650", 0) + rr(-130, -120, 260, 320, 0, "url(#bbin)", 0) +
      '<path d="M-130 ' + f(lvl) + ' Q-60 ' + f(lvl - 6) + ' 0 ' + f(lvl) + ' T130 ' + f(lvl) + ' V220 H-130 Z" fill="#7fb4d6" opacity=".92"/>' +
      '<path d="M-130 ' + f(lvl) + ' Q-60 ' + f(lvl - 6) + ' 0 ' + f(lvl) + ' T130 ' + f(lvl) + '" stroke="#e8f4fb" stroke-width="3" fill="none"/>' +
      rr(-130, lvl + 10, 260, 160, 0, "url(#bbh)", 0, ' opacity=".25"');
    for (var v = 0; v < 22; v++) { var ph = (t * (.15 + op * .5) + rnd(v)) % 1, vx = -70 + rnd(v * 3) * 140, vy = lvl - 8 - ph * 120;
      inside += circ(vx, vy, 3 + rnd(v) * 3, "#cfe3ee", 0, ' opacity="' + f((1 - ph) * .8) + '"'); }
    out += clipTo(Wp, inside) + '<path d="' + CR(Wp, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>' + line(Wp.slice(0, 5).map(function (p) { return [p[0], p[1] - 5]; }), "#fff", 2, ' opacity=".6"');
  }
  // the collar: the back band, the valve, then the two posts with hand holes
  out += rr(-64, -286, 128, 104, 6, C.CYLD, 2.2) + rr(-64, -286, 128, 104, 6, "url(#bbin)", 0);
  out += rr(-15, -254, 30, 64, 3, "url(#bbbrass)", 1.8) + '<path d="M15 -238 L38 -238 L38 -226 L15 -226 Z" fill="url(#bbbrass)" stroke="' + INK + '" stroke-width="1.6"/>' +
    seg([-15, -232], [15, -232], C.BRASSD, 1.4) + seg([-15, -214], [15, -214], C.BRASSD, 1.4);
  [-1, 1].forEach(function (sd) { var x0 = sd < 0 ? -66 : 36, pp = "M" + x0 + " -186 L" + x0 + " -292 Q" + (x0 + 15) + " -302 " + (x0 + 30) + " -292 L" + (x0 + 30) + " -186 Z";
    out += solidD(pp, C.CYL, 2.2, "bbs") + rr(x0 + 8, -280, 14, 40, 7, "#1e252b", 1.4); });
  out += rr(-66, -200, 132, 18, 4, C.CYL, 2.2) + rr(-66, -200, 132, 18, 4, "url(#bbcyH)", 0);
  // the regulator: a round grey body on the valve with its lever, the outlet and the orange hose
  var lev = -30 + op * 60;
  out += rr(-30, -290, 60, 34, 8, "#6d737a", 2) + rr(-30, -290, 60, 34, 8, "url(#bbcyH)", 0) + ell(0, -290, 30, 8, "#8b9299", 2) +
    G('translate(0 -300) rotate(' + f(lev) + ')', rr(-4, -30, 8, 32, 3, "#c0392b", 1.6)) + circ(0, -300, 6, "url(#bbmet)", 1.4) + rr(28, -282, 22, 14, 3, "url(#bbbrass)", 1.6);
  out += '<path d="M50 -275 C120 -280 170 -200 230 -40" stroke="' + INK + '" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M50 -275 C120 -280 170 -200 230 -40" stroke="' + C.HOSE + '" stroke-width="10" fill="none" stroke-linecap="round"/>' +
    '<path d="M52 -279 C120 -284 168 -206 226 -46" stroke="#f0b27a" stroke-width="2.6" fill="none" opacity=".7"/>';
  // gas flowing to the valve when open
  if (op > 0 && win > 0) for (var g = 0; g < 6; g++) { var ph2 = (t * .9 + g / 6) % 1; out += circ(lerp(-20, 0, ph2), lerp(-60, -200, ph2), 4, "#cfe3ee", 1, ' opacity="' + f(op * (1 - ph2)) + '"'); }
  return out;
}
// a gas burner on a stove: the black cast-iron grate, the burner's steel base and slotted cap seen from above-front, the
// ring of flames. o.on 0..1 (flame height), local: centre of the cap at (0,0), ±170 wide.
function burner(o) {
  o = o || {}; var t = now(), on = clamp(o.on || 0), out = "";
  out += ell(0, 40, 180, 50, "#1f2024", 2.2) + ell(0, 40, 180, 50, "url(#bbplas)", 0);
  // the base and the cap
  out += '<path d="M-70 6 L-70 30 A70 18 0 0 0 70 30 L70 6 Z" fill="url(#bbmetx)" stroke="' + INK + '" stroke-width="2"/>' + ell(0, 6, 70, 18, "#9aa1a7", 2);
  for (var k = 0; k < 28; k++) { var a = k / 28 * 6.283; if (Math.sin(a) < -.1) continue; out += rr(Math.cos(a) * 66 - 2, 8 + Math.sin(a) * 16, 4, 9, 1, "#2a2016", 0, ' opacity=".7"'); }
  out += ell(0, 0, 58, 14, "url(#bbmet)", 2) + ell(0, -2, 30, 7, "#c9cfd4", 1.4);
  // the flames: blue tongues round the rim, the back half first
  if (on > 0) {
    var fl = "";
    for (var j = 0; j < 30; j++) { var b = j / 30 * 6.283, cx = Math.cos(b) * 70, cy = 10 + Math.sin(b) * 18, h = on * (34 + 8 * Math.sin(t * 13 + j * 2.1)), lean = Math.cos(b) * 10;
      var d = 'M' + f(cx - 6) + ' ' + f(cy) + ' Q' + f(cx - 6 + lean * .3) + ' ' + f(cy - h * .5) + ' ' + f(cx + lean) + ' ' + f(cy - h) + ' Q' + f(cx + 6 + lean * .3) + ' ' + f(cy - h * .5) + ' ' + f(cx + 6) + ' ' + f(cy) + ' Z';
      fl += '<path d="' + d + '" fill="url(#bbflame)"/>' + '<path d="' + d + '" fill="none" stroke="#2b5fb0" stroke-width=".8" opacity=".6"/>'; }
    out += fl + ell(0, 6, 90, 26, "#6aa7ee", 0, ' opacity="' + f(on * .25) + '" filter="url(#bbsoft6)"');
  }
  // the grate's four fingers over it
  [-1, 1].forEach(function (sd) { out += rr(sd > 0 ? 80 : -170, 20, 90, 14, 5, "#2b2c30", 2) + rr(sd > 0 ? 80 : -170, 20, 90, 5, 3, "#5a5c63", 0); });
  out += rr(-8, 54, 16, 40, 5, "#2b2c30", 2) + rr(-8, -60, 16, 30, 5, "#2b2c30", 2, ' opacity=".9"');
  return out;
}

// ── a metro car at the platform (Cairo metro: a light car with a blue band): the double door open, windows with the lit
//    inside, the door leaves slid back, rubber seals. People crowd the doorway coming out (shared person kit, front view)
//    and a man on the platform can't get in (profile). o.clear 0..1: the crowd steps out to the sides and he walks in.
//    Local: x ±330, car y −330..210, platform to y 330. ──
function metroDoor(o) {
  o = o || {}; var t = now(), cl = clamp(o.clear || 0), out = "";
  // the car
  out += rr(-360, -330, 720, 540, 0, C.CAR, 2.4) + rr(-360, -330, 720, 34, 0, "#8d939a", 2) + rr(-360, -330, 720, 540, 0, "url(#bbcyH)", 0, ' opacity=".35"');
  out += rr(-360, -40, 720, 30, 0, C.STRIPE, 1.8) + rr(-360, -6, 720, 6, 0, "#c0392b", 0) + rr(-360, 180, 720, 30, 0, "#6d737a", 2);
  // windows with the lit inside: seat backs, poles, a hanging strap, people's shapes, the reflection
  [-1, 1].forEach(function (sd) { var x0 = sd < 0 ? -340 : 150;
    var win = rr(x0, -260, 190, 170, 14, "#f3e3b8", 0) + rr(x0, -140, 190, 50, 0, "#9a7a52", 0) + seg([x0 + 60, -260], [x0 + 60, -90], "#c9cfd4", 5) + circ(x0 + 120, -200, 9, "none", 2) +
      ell(x0 + 140, -150, 20, 24, "#6a5a4a", 0, ' opacity=".55"') + circ(x0 + 140, -186, 14, "#6a5a4a", 0, ' opacity=".55"') + '<path d="M' + (x0 + 20) + ' -260 L' + (x0 + 70) + ' -260 L' + (x0 + 10) + ' -90 L' + (x0 - 20) + ' -90 Z" fill="#fff" opacity=".25"/>';
    out += clipD(rrD(x0, -260, 190, 170, 14), win) + rr(x0, -260, 190, 170, 14, "none", 3) + rr(x0 + 4, -256, 182, 162, 12, "none", 1.4, ' stroke="#5a5f66"'); });
  // the doorway: inside floor and back wall, a pole, the ceiling light
  var DO = rrD(-118, -280, 236, 460, 8);
  out += clipD(DO, rr(-130, -290, 260, 480, 0, "#e9dcbc", 0) + rr(-130, -290, 260, 40, 0, "#fff6d8", 0) + rr(-80, -200, 160, 120, 8, "#2b3440", 2) + rr(-130, 90, 260, 100, 0, "#a8a39a", 0) +
    '<path d="M-130 90 L130 90 L118 180 L-118 180 Z" fill="#8f8a82"/>' + seg([0, -250], [0, 180], "#c9cfd4", 7) + seg([-2, -250], [-2, 180], "#fff", 2, ' opacity=".7"') + rr(-130, -290, 260, 480, 0, "url(#bbin)", 0));
  out += '<path d="' + DO + '" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  // the door leaves slid back over the body, black rubber edges, small windows
  [-1, 1].forEach(function (sd) { var x0 = sd < 0 ? -238 : 118; out += rr(x0, -282, 120, 464, 6, "#d7d9d2", 2.2) + rr(x0, -282, 120, 464, 6, "url(#bbcyV)", 0, ' opacity=".4"') + rr(x0 + 18, -250, 84, 130, 8, "#2b3440", 2) +
    rr(sd < 0 ? x0 + 112 : x0, -282, 8, 464, 3, "#1d1f22", 1.2) + rr(x0, 40, 120, 26, 0, C.STRIPE, 1.4); });
  // the platform: concrete, the yellow safety strip with its studs, the gap
  out += rr(-360, 210, 720, 14, 0, "#2a2016", 0) + rr(-360, 224, 720, 120, 0, "#c9c0ad", 2) + rr(-360, 236, 720, 26, 0, "#e2b23a", 1.6);
  for (var d2 = 0; d2 < 36; d2++) out += circ(-350 + d2 * 20, 249, 3, "#b98a1e", 0);
  // the crowd in the doorway, coming out toward us; they spread out to the sides as it clears
  var P = typeof PERSON !== "undefined" ? PERSON : null;
  if (P) {
    var crowd = [[-56, .98, "casual", -1], [58, .96, "office", 1], [0, 1.02, "home", 0]];
    crowd.forEach(function (c, i) {
      var k = ease(clamp(cl * 1.4 - i * .15)), x = c[0] + c[3] * k * 260 + (c[3] === 0 ? -k * 300 : 0), fy = 196 + k * 110, sc = c[1] * (1 + k * .12);
      var oo = { x: x, s: sc, legs: "stand", outfit: c[2], breath: (Math.sin(t * 1.7 + i) + 1) / 2, head: { tilt: 3 * Math.sin(t + i), turn: c[3] * .2 },
        face: { eyes: 1, brows: i === 2 ? "worried" : "neutral", mouth: "neutral" } };
      oo.y = P.frontHipY(oo, fy);
      out += G("", P.front(oo).svg, 1 - k * .15);
    });
    // the man waiting on the platform, in profile, facing the door; he walks in when it clears
    var wk = ease(clamp((cl - .45) / .55)), mx = lerp(250, 40, wk), ph = t * 5.5;
    var mo = Object.assign({ x: mx, s: 1.08, dir: -1, lean: 2, outfit: "worker", breath: (Math.sin(t * 1.6) + 1) / 2,
      face: { eyes: 1, brows: cl > .6 ? "raised" : "worried", mouth: cl > .6 ? "smile" : "frown" } }, P.walkPose(ph, wk > 0 && wk < 1 ? 1 : 0));
    mo.outfit = { top: "shirt", feet: "shoes", colors: { shirt: "#c9a77c", shirtD: "#a5845c", pants: "#3b3f4a", pantsD: "#2a2d36" } };
    mo.y = P.sideHipY(mo, 316);
    out += P.side(mo).svg;
  }
  return out;
}

// ── the contacts, close: the remote's spring (− side) pressed on the flat bottom of the cell, both dulled by a thin
//    brown-green film of oxide and grime. o.wipe 0..1: taking the cell out and back scrapes the film off; the metal shines,
//    a spark crosses. Local: x −260..330, y ±150. ──
function contacts(o) {
  o = o || {}; var t = now(), wp = clamp(o.wipe || 0), film = 1 - ease(wp), out = "";
  out += shadow(40, 150, 300, 12, .25);
  // the compartment's wall and the spring's base tab
  out += rr(-300, -160, 70, 320, 6, C.PLAS, 2.4) + rr(-300, -160, 70, 320, 6, "url(#bbplas)", 0) + rr(-236, -84, 16, 168, 3, "url(#bbmetx)", 1.8);
  // the battery: label body going off to the right, its flat − end facing the spring
  var rot = wp * 26;
  out += rr(-86, -118, 460, 236, 0, C.LAB, 0) + clipD("M-86 -118 H380 V118 H-86 Z", rr(40 + rot, -130, 12, 260, 0, ORANGE, 0) + T("AA", 150, 12 + rot * .3, 60, "#e9f1f6", 900) + rr(-86, -118, 460, 236, 0, "url(#bbcyH)", 0) + rr(-86, 60, 460, 60, 0, "url(#bbh)", 0)) +
    seg([-86, -118], [380, -118], INK, 2.4) + seg([-86, 118], [380, 118], INK, 2.4);
  out += ell(-86, 0, 38, 118, "url(#bbmetx)", 2.4) + ell(-86, 0, 31, 96, "#2a2a2a", 0, ' opacity=".85"') + ell(-86, 0, 26, 82, "url(#bbmet)", 1.6) + ell(-92, -20, 8, 24, "#fff", 0, ' opacity="' + f(.3 + .5 * wp) + '"');
  // the film on the battery end
  var fm = ""; for (var i = 0; i < 40; i++) { var a = rnd(i) * 6.283, r = Math.sqrt(rnd(i * 3)) * .9; fm += circ(-86 + Math.cos(a) * 24 * r, Math.sin(a) * 78 * r, 2 + rnd(i * 5) * 4, i % 3 ? "#6b5a32" : "#5e7a3a", 0, ' opacity=".75"'); }
  out += G("", ell(-86, 0, 26, 82, "#7a6a48", 0, ' opacity=".45"') + fm, film);
  // the spring: a cone of coils from the tab to the battery, back halves first (darker), then front halves (bright steel)
  var N = 7, back = "", front = "";
  for (var c = 0; c < N; c++) { var x = lerp(-224, -128, c / (N - 1)), r = lerp(64, 34, c / (N - 1)), rx = r * .3;
    back += '<path d="M' + f(x) + ' ' + f(-r) + ' A' + f(rx) + ' ' + f(r) + ' 0 0 0 ' + f(x) + ' ' + f(r) + '" stroke="#6b7278" stroke-width="7" fill="none"/>';
    front += '<path d="M' + f(x) + ' ' + f(-r) + ' A' + f(rx) + ' ' + f(r) + ' 0 0 1 ' + f(x + 14) + ' ' + f(r) + '" stroke="' + INK + '" stroke-width="11" fill="none" stroke-linecap="round"/>' +
      '<path d="M' + f(x) + ' ' + f(-r) + ' A' + f(rx) + ' ' + f(r) + ' 0 0 1 ' + f(x + 14) + ' ' + f(r) + '" stroke="#c9cfd4" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<path d="M' + f(x + 2) + ' ' + f(-r + 6) + ' A' + f(rx) + ' ' + f(r) + ' 0 0 1 ' + f(x + rx + 4) + ' ' + f(-r * .2) + '" stroke="#fff" stroke-width="2.4" fill="none" opacity=".85"/>'; }
  out += back + front + '<path d="M-112 -28 Q-96 -20 -96 0 Q-96 20 -112 28" stroke="' + INK + '" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-112 -28 Q-96 -20 -96 0 Q-96 20 -112 28" stroke="#c9cfd4" stroke-width="7" fill="none" stroke-linecap="round"/>';
  // film on the spring's coils
  var sf = ""; for (var j = 0; j < 30; j++) { var cc = Math.floor(rnd(j * 2) * N), xx = lerp(-224, -128, cc / (N - 1)) + 4, rr0 = lerp(64, 34, cc / (N - 1)), yy = (rnd(j * 7) * 2 - 1) * rr0;
    sf += circ(xx + Math.sqrt(1 - (yy / rr0) * (yy / rr0)) * rr0 * .3, yy, 2.4 + rnd(j) * 2.4, j % 2 ? "#6b5a32" : "#5e7a3a", 0, ' opacity=".85"'); }
  out += G("", sf, film);
  // scraping: bright scratch arcs while it turns; then the shine and a spark at the contact
  if (wp > .15 && wp < .9) for (var s = 0; s < 5; s++) out += '<path d="M' + f(-96 + s * 2) + ' ' + f(-60 + s * 26) + ' q-8 10 0 20" stroke="#fff" stroke-width="2" fill="none" opacity="' + f(.8 * Math.sin((wp - .15) / .75 * Math.PI)) + '"/>';
  if (wp > .8) { var k = (wp - .8) / .2;
    [[-110, -40], [-80, 30], [-200, -50]].forEach(function (p, i) { var sz = 10 * k * (.7 + .3 * Math.sin(t * 6 + i));
      out += '<path d="M' + f(p[0]) + ' ' + f(p[1] - sz) + ' L' + f(p[0] + sz * .25) + ' ' + f(p[1]) + ' L' + f(p[0]) + ' ' + f(p[1] + sz) + ' L' + f(p[0] - sz * .25) + ' ' + f(p[1]) + ' Z M' + f(p[0] - sz) + ' ' + f(p[1]) + ' L' + f(p[0]) + ' ' + f(p[1] - sz * .25) + ' L' + f(p[0] + sz) + ' ' + f(p[1]) + ' L' + f(p[0]) + ' ' + f(p[1] + sz * .25) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width=".8"/>'; });
    out += circ(-98, 0, 30, "url(#bbglow)", 0, ' opacity="' + f(k * (.6 + .4 * Math.sin(t * 20))) + '"'); }
  return out;
}

// ── a drain cleaner bottle: heavy plastic, a ribbed child-safe cap, the label with the corrosive pictogram (two tubes
//    dripping on a bar and on a hand) and the word for it. Local: x ±90, y −290..230. ──
function corrosive(x, y, s) {
  var g = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + '<path d="M0 -50 L50 0 L0 50 L-50 0 Z" fill="#fff" stroke="#c8202a" stroke-width="7" stroke-linejoin="round"/>';
  g += '<path d="M-26 -30 L-14 -34 L-6 -16 L-18 -12 Z M8 -34 L20 -30 L14 -12 L2 -16 Z" fill="' + INK + '"/>' + circ(-12, -6, 2.2, INK, 0) + circ(-11, 2, 2.2, INK, 0) + circ(8, -6, 2.2, INK, 0) + circ(9, 2, 2.2, INK, 0);
  g += '<path d="M-30 18 L-6 18 L-6 24 L-12 24 L-14 21 L-18 24 L-30 24 Z" fill="' + INK + '"/>' + '<path d="M4 24 L4 16 Q4 10 10 12 L30 18 L30 24 L18 22 L14 26 Z" fill="' + INK + '"/>' + seg([-34, 28], [34, 28], INK, 2.4);
  return g + '</g>';
}
function drainer(o) {
  o = o || {}; var out = shadow(0, 234, 110, 12, .3);
  var B = "M-84 210 Q-90 220 -70 226 L70 226 Q90 220 84 210 L86 -120 Q86 -168 40 -186 L40 -214 L-40 -214 L-40 -186 Q-86 -168 -86 -120 Z";
  out += solidD(B, "#e8e4da", 2.6, "bbs") + clipD(B, rr(40, -220, 60, 460, 0, "url(#bbh)", 0, ' opacity=".6"') + rr(-60, -170, 14, 360, 7, "#fff", 0, ' opacity=".55"'));
  out += rr(-80, -110, 160, 240, 6, "#c8202a", 2) + rr(-80, -110, 160, 240, 6, "url(#bbcyV)", 0, ' opacity=".5"') + rr(-70, -100, 140, 52, 4, "#fff", 0) +
    T("مُسلِّك", 0, -64, 28, "#c8202a", 900) + corrosive(0, 20, .92) + T("خطر", 0, 112, 22, "#fff", 900);
  // the cap with its grip ribs
  out += rr(-50, -270, 100, 60, 8, "#f2efe8", 2.4) + rr(-50, -270, 100, 60, 8, "url(#bbcyV)", 0, ' opacity=".6"');
  for (var i = 0; i < 9; i++) out += seg([-42 + i * 10.5, -262], [-42 + i * 10.5, -218], "#b9b3a6", 2);
  return out;
}

// ── the oesophagus in a body outline (front view, after anatomy plates): the throat, the tube with its long folds behind
//    the breastbone, through the diaphragm into the stomach. o.burn 0..1 reddens a stretch of it with dark burnt patches;
//    o.drop 0..1 sends a drop of the fluid down it. Local: x ±220, y −320..330. ──
function throat(o) {
  o = o || {}; var t = now(), bn = clamp(o.burn || 0), out = "";
  var BODY = [[-46, -330], [46, -330], [52, -250], [120, -214], [200, -186], [222, -120], [214, 40], [180, 200], [170, 330], [-170, 330], [-180, 200], [-214, 40], [-222, -120], [-200, -186], [-120, -214], [-52, -250]];
  out += '<path d="' + CR(BODY, true) + '" fill="#f1dccd"/>' + vol(BODY, "bbs") + '<path d="' + CR(BODY, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-dasharray="10 6"/>';
  // ribs faintly, the diaphragm's dome
  for (var r = 0; r < 6; r++) [-1, 1].forEach(function (sd) { out += line([[sd * 20, -150 + r * 40], [sd * 110, -160 + r * 44], [sd * 180, -120 + r * 46]], "#c9a892", 6, ' opacity=".35"'); });
  out += line([[-190, 130], [-90, 70], [0, 86], [90, 70], [190, 130]], "#b4826a", 5, ' opacity=".55"');
  [-1, 1].forEach(function (sd) { var LU = [[sd * 40, -190], [sd * 110, -200], [sd * 170, -120], [sd * 180, 20], [sd * 160, 100], [sd * 90, 80], [sd * 40, 60], [sd * 34, -60]];
    out += '<path d="' + CR(LU, true) + '" fill="#d9a6a0" opacity=".45"/>' + '<path d="' + CR(LU, true) + '" fill="none" stroke="#a86e68" stroke-width="1.6" opacity=".7"/>' + line([[sd * 34, -150], [sd * 90, -120], [sd * 130, -60]], "#a86e68", 1.4, ' opacity=".5"'); });
  out += ell(30, 30, 56, 50, "#c97d76", 0, ' opacity=".35"');
  out += rr(-4, -300, 30, 170, 12, "#efe2d6", 1.6, ' opacity=".9"');
  for (var tr = 0; tr < 10; tr++) out += seg([-2, -292 + tr * 16], [24, -292 + tr * 16], "#b9a493", 2.4, ' opacity=".8"');
  out += line([[10, -130], [-24, -100], [-60, -70]], "#efe2d6", 14, ' opacity=".9"') + line([[10, -130], [44, -100], [80, -70]], "#efe2d6", 14, ' opacity=".9"');
  // stomach (on the viewer's right), with its folds
  var ST = [[18, 118], [70, 80], [130, 82], [168, 130], [170, 210], [130, 270], [60, 290], [-10, 262], [-36, 232], [-18, 214], [30, 226], [80, 214], [96, 170], [70, 140], [28, 150]];
  out += solid(ST, "#e0928a", 2.2, "bbs");
  for (var k = 0; k < 5; k++) out += line([[60 + k * 16, 110 + k * 4], [80 + k * 14, 170 + k * 8], [70 + k * 10, 240 - k * 4]], "#b8605e", 1.6, ' opacity=".6"');
  // the oesophagus: a tube from the throat to the stomach, long folds inside
  var ES = [[-6, -300], [-10, -180], [-12, -60], [-8, 40], [4, 100], [24, 128]], wd = 17;
  var Lf = ES.map(function (p) { return [p[0] - wd, p[1]]; }), Rt = ES.map(function (p) { return [p[0] + wd, p[1]]; }).reverse(), tube = Lf.concat([[34, 142], [14, 140]]).concat(Rt.slice(1));
  out += solid(Lf.concat(Rt), "#e7a59c", 2.2, "bbs");
  for (var q = -1; q <= 1; q++) out += line(ES.map(function (p) { return [p[0] + q * 7, p[1]]; }), "#c27c74", 1.6, ' opacity=".7"');
  // the throat at the top: the pharynx widening up
  out += '<path d="M-34 -330 Q-30 -300 -23 -290 L11 -290 Q18 -300 22 -330 Z" fill="#e7a59c" stroke="' + INK + '" stroke-width="2"/>';
  // the burn: a red stretch, dark patches and white sloughing
  if (bn > 0) {
    var burn = ell(-10, -80, 26, 90, "#c0392b", 0, ' opacity=".85" filter="url(#bbsoft)"');
    [[-14, -130, 9, 14], [-4, -90, 8, 18], [-18, -50, 7, 12], [-6, -20, 6, 10], [-12, -150, 5, 7]].forEach(function (p, i) { burn += ell(p[0], p[1], p[2], p[3], "#4a120c", 1, ' opacity=".9"') + ell(p[0] + 3, p[1] - p[3] * .4, p[2] * .4, p[3] * .25, "#f4e6dc", 0, ' opacity=".8"'); });
    out += G("", clipTo(Lf.concat(Rt), burn), bn) + G("", ell(-10, -80, 60, 120, "#c0392b", 0, ' opacity=".18" filter="url(#bbsoft6)"'), bn * (.7 + .3 * Math.sin(t * 3)));
  }
  if (o.drop) { var dy = lerp(-290, 40, (t * .35) % 1); out += '<path d="M-10 ' + f(dy - 14) + ' Q-2 ' + f(dy) + ' -10 ' + f(dy + 6) + ' Q-18 ' + f(dy) + ' -10 ' + f(dy - 14) + ' Z" fill="#dfeaf0" stroke="' + INK + '" stroke-width="1.4"/>'; }
  return out;
}
// the oesophagus lining up close: pink folds, the burnt ulcer (dark crater, raw red rim, white edge). Circle r 150.
function burnZoom(o) {
  var id = "bbbz" + (++CID), g = rr(-160, -160, 320, 320, 0, "#e7a59c", 0);
  for (var i = 0; i < 8; i++) g += line([[-160 + i * 44, -160], [-150 + i * 44 + 10 * Math.sin(i), 0], [-160 + i * 44, 160]], "#c27c74", 10, ' opacity=".5"') + line([[-152 + i * 44, -160], [-142 + i * 44 + 10 * Math.sin(i), 0], [-152 + i * 44, 160]], "#f6cdc4", 3, ' opacity=".7"');
  var U = [[-70, -40], [-20, -76], [50, -60], [80, -6], [60, 50], [0, 70], [-60, 50], [-90, 10]];
  g += solid(U.map(function (p) { return [p[0] * 1.25, p[1] * 1.25]; }), "#c0392b", 2, "bbs") + solid(U, "#4a120c", 2, "bbin");
  for (var k = 0; k < 10; k++) g += circ(-60 + rnd(k) * 120, -50 + rnd(k * 3) * 100, 3 + rnd(k * 5) * 5, "#f4e6dc", 0, ' opacity=".8"');
  return '<clipPath id="' + id + '"><circle r="150"/></clipPath><g clip-path="url(#' + id + ')">' + g + '<circle r="150" fill="url(#bbin)"/></g>' + circ(0, 0, 150, "none", 5) + circ(0, 0, 157, "none", 2, ' stroke="' + MUTE + '"');
}
// a published case report, as a card: the journal's header bar, title lines, the patient's age big, the finding.
function caseCard(o) {
  o = o || {}; var out = shadow(8, 172, 170, 12, .3);
  out += '<path d="M-170 -170 H130 L170 -130 V170 H-170 Z" fill="#fbf8f1" stroke="' + INK + '" stroke-width="2.4"/>' + '<path d="M130 -170 V-130 H170" fill="#e9e2d0" stroke="' + INK + '" stroke-width="2"/>';
  out += rr(-170, -170, 300, 40, 0, BLUE, 0) + T("JPGN Reports", -60, -143, 18, "#fff", 800) + T("حالة منشورة", -24, -96, 26, INK, 900);
  for (var i = 0; i < 3; i++) out += rr(-140, -78 + i * 16, 260 - i * 50, 6, 3, "#c9c1ae", 0);
  out += T("١١ شهر", -20, 40, 66, ORANGE, 900) + T("حرق في المريء", -10, 110, 30, INK, 900) + seg([-130, 132], [110, 132], INK, 1.4, ' opacity=".4"');
  return out;
}

// ── an RC toy car (after a photo of one): low sporty shell, black glass, side vents, a rear wing, big treaded wheels with
//    spoked rims, the aerial; o.stop: wheels still and a «–» face of dead battery; o.spin: wheels turning. Local ±240. ──
function toyCar(o) {
  o = o || {}; var t = now(), out = shadow(0, 96, 230, 12, .3), spin = o.spin ? t * 9 : 0;
  var SH = [[-226, 30], [-222, -10], [-180, -30], [-110, -44], [-60, -92], [40, -98], [110, -60], [190, -50], [228, -30], [232, 20], [200, 40], [-200, 44]];
  out += seg([-170, -36], [-196, -150], INK, 3) + circ(-196, -152, 5, C.RED, 1.4);
  out += solid(SH, "#c0442e", 2.6, "bbs") + clipTo(SH, rr(-240, 10, 480, 40, 0, "url(#bbh)", 0) + line([[-210, -6], [-110, -26], [110, -40], [214, -22]], "#f0a080", 3, ' opacity=".7"'));
  out += solid([[-56, -84], [34, -90], [96, -58], [-96, -52]], "#1d2128", 2, "bbs") + seg([-12, -88], [-6, -54], "#c0442e", 6) + '<path d="M-44 -80 L-20 -82 L-60 -56 L-80 -56 Z" fill="#fff" opacity=".25"/>';
  out += rr(150, -76, 90, 12, 4, "#1d2128", 2) + seg([170, -64], [180, -48], INK, 4) + seg([220, -64], [214, -46], INK, 4);
  out += rr(-30, -20, 70, 14, 5, "#1d2128", 1.6) + rr(-20, -16, 50, 3, 1, "#555", 0) + rr(-20, -10, 50, 3, 1, "#555", 0);
  out += rr(-226, -4, 18, 12, 3, "#f3e3b8", 1.4) + rr(212, -18, 18, 10, 3, "#c0392b", 1.4);
  [-140, 150].forEach(function (wx) {
    out += circ(wx, 44, 54, "#1d1f22", 2.4);
    for (var k = 0; k < 16; k++) { var a = k / 16 * 6.283 + spin; out += seg([wx + Math.cos(a) * 46, 44 + Math.sin(a) * 46], [wx + Math.cos(a) * 54, 44 + Math.sin(a) * 54], "#4a4d54", 5); }
    out += circ(wx, 44, 32, "url(#bbmetx)", 2) + circ(wx, 44, 32, "url(#bbs)", 0);
    for (var s = 0; s < 5; s++) { var b = s / 5 * 6.283 + spin; out += seg([wx, 44], [wx + Math.cos(b) * 28, 44 + Math.sin(b) * 28], "#6d737a", 6) + seg([wx, 44], [wx + Math.cos(b) * 28, 44 + Math.sin(b) * 28], "#c9cfd4", 3); }
    out += circ(wx, 44, 8, "#2b2d33", 1.4); });
  return out;
}
// a stopwatch: steel case, the crown and side button, the dial with minute ticks, the red sweep hand and the elapsed arc.
function stopwatch(o) {
  o = o || {}; var k = clamp(o.k || 0), out = shadow(6, 176, 140, 12, .25);
  out += rr(-22, -200, 44, 30, 6, "url(#bbmetx)", 2) + rr(-12, -176, 24, 20, 4, "url(#bbmetx)", 2) + G("rotate(40)", rr(-10, -190, 20, 26, 4, "url(#bbmetx)", 2));
  out += circ(0, 0, 160, "url(#bbmetx)", 2.6) + circ(0, 0, 160, "url(#bbs)", 0) + circ(0, 0, 138, "#fbf8f1", 2);
  for (var i = 0; i < 60; i++) { var a = i / 60 * 6.283 - Math.PI / 2, L = i % 5 ? 8 : 18; out += seg([Math.cos(a) * 130, Math.sin(a) * 130], [Math.cos(a) * (130 - L), Math.sin(a) * (130 - L)], INK, i % 5 ? 1.4 : 3); }
  if (k > 0) { var e = k * 6.283 - Math.PI / 2, la = k > .5 ? 1 : 0; out += '<path d="M0 0 L0 -112 A112 112 0 ' + la + ' 1 ' + f(Math.cos(e) * 112) + ' ' + f(Math.sin(e) * 112) + ' Z" fill="' + ORANGE + '" opacity=".25"/>'; }
  var h = k * 6.283 - Math.PI / 2; out += seg([-Math.cos(h) * 20, -Math.sin(h) * 20], [Math.cos(h) * 118, Math.sin(h) * 118], "#c0392b", 4) + circ(0, 0, 9, "#c0392b", 2);
  return out;
}

// ── the living room, in a 640 × 786 panel: the TV high on the left, the man on the sofa (shared person kit, home clothes)
//    holding the remote out toward it. o.on 0..1 (TV), o.ir 0..1 (beam arcs from the remote to the TV),
//    o.mood: "frown" (it won't work) | "grin" (it works) | "worried", o.press (the remote's key under his thumb). ──
function couch(o) {
  o = o || {}; var t = now(), on = clamp(o.on || 0), ir = clamp(o.ir || 0), out = "", P = PERSON, s = 1.12, cx = 430, fl = 790;
  // wall and floor: a skirting line, the floor's planks
  out += rr(-10, 600, 660, 200, 0, "#d9c9a8", 0) + seg([-10, 600], [650, 600], INK, 2) + rr(-10, 588, 660, 12, 0, "#c9b48f", 1.4);
  for (var i = 0; i < 6; i++) out += seg([-10 + i * 140, 600], [-60 + i * 160, 800], "#b39d76", 1.4, ' opacity=".6"');
  // a framed picture above the sofa, a standing lamp at its side (lit)
  out += rr(340, 150, 170, 110, 4, "#7a5230", 2.4) + rr(352, 162, 146, 86, 2, "#9fc4d8", 1.6) + '<path d="M352 248 L400 196 L432 226 L460 200 L498 248 Z" fill="#6f8f5a" stroke="' + INK + '" stroke-width="1.4"/>' + circ(470, 186, 10, "#f2d27a", 1.2) + rr(340, 150, 170, 110, 4, "url(#bbs)", 0);
  out += seg([612, 330], [612, 600], "#3a3d44", 5) + ell(612, 600, 26, 6, "#3a3d44", 2) + '<path d="M584 330 L640 330 L628 282 L596 282 Z" fill="#f3e3b8" stroke="' + INK + '" stroke-width="2"/>' + ell(612, 350, 60, 40, "url(#bbglow)", 0, ' opacity=".5"');
  out += place(150, 210, .56, tv({ on: on }));
  // the sofa and the man
  out += P.sofaFront(cx, fl, 420 * s, s);
  var y = fl - 114 * s, mood = o.mood || "frown", grin = mood === "grin";
  var po = { x: cx, y: y, s: s, legs: "sit", outfit: "home", breath: (Math.sin(t * 1.7) + 1) / 2, lean: grin ? -3 : 0,
    head: { tilt: grin ? -6 : 6 + 2 * Math.sin(t), turn: -.45 },
    face: { eyes: grin ? 1.2 : .9, look: [-.8, -.3], brows: grin ? "raised" : mood === "worried" ? "worried" : "angry", mouth: grin ? "grin" : "frown" },
    arms: [{ to: [cx - 200 * s, y - 210 * s], straight: true, hand: "fist" }, { to: [cx + 40 * s, y + 10 * s], hand: "relaxed", bend: -1, rot: 70 }] };
  var M = P.front(po); out += M.svg;
  // the remote in his fist, its IR end toward the TV
  var w = M.joints.wr[0], el = M.joints.el[0], a = Math.atan2(w[1] - el[1], w[0] - el[0]), rx = w[0] + Math.cos(a) * 16, ry = w[1] + Math.sin(a) * 16;
  out += place(rx, ry, .17, remote({ press: o.press, led: ir }), a * 180 / Math.PI + 90);
  // the beam: arcs running from the remote's tip toward the TV
  if (ir > 0) { var tx = rx + Math.cos(a) * 50, ty = ry + Math.sin(a) * 50, gx = 150, gy = 210, d = Math.hypot(gx - tx, gy - ty), b = Math.atan2(gy - ty, gx - tx);
    for (var j = 0; j < 4; j++) { var p = ((t * 1.4 + j / 4) % 1), px = tx + Math.cos(b) * d * p, py = ty + Math.sin(b) * d * p, r = 14 + p * 30;
      out += '<path d="M' + f(px + Math.cos(b + 1.2) * r) + ' ' + f(py + Math.sin(b + 1.2) * r) + ' A' + f(r) + ' ' + f(r) + ' 0 0 1 ' + f(px + Math.cos(b - 1.2) * r) + ' ' + f(py + Math.sin(b - 1.2) * r) + '" stroke="' + ORANGE + '" stroke-width="5" fill="none" stroke-linecap="round" opacity="' + f(ir * (1 - p * .6)) + '"/>'; } }
  // the TV's light on him
  if (on > 0) out += ell(cx - 60, 420, 260, 300, "#bfe0ff", 0, ' opacity="' + f(on * .12) + '" filter="url(#bbsoft6)"');
  return out;
}

return { DEFS: DEFS, C: C, aa: aa, remote: remote, remoteBack: remoteBack, remoteDoor: remoteDoor, mouthBite: mouthBite, cellLayers: cellLayers, cellSection: cellSection, rodZoom: rodZoom, cyl: cyl, grains: grains, tv: tv, butane: butane, burner: burner, metroDoor: metroDoor, contacts: contacts, drainer: drainer, corrosive: corrosive, throat: throat, burnZoom: burnZoom, caseCard: caseCard, toyCar: toyCar, stopwatch: stopwatch, couch: couch,
  // helpers the episode's other drawings and shots reuse
  f: f, clamp: clamp, lerp: lerp, ease: ease, rnd: rnd, now: now, CR: CR, poly: poly, shape: shape, line: line, seg: seg, clipTo: clipTo, clipD: clipD,
  hatchBand: hatchBand, vol: vol, volD: volD, solid: solid, solidD: solidD, G: G, place: place, rr: rr, rrD: rrD, ell: ell, circ: circ, T: T, shadow: shadow };
})();
