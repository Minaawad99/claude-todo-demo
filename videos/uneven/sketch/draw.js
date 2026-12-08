/* «ليه واحدة أوطى؟» — the episode's own drawings, in the «اسكتش» hand after «الولادة»: solid fills with volume (light
   top-left, shade bottom-right, the «solid» rim filter), thin ink outline, hatching on the shade side, real shapes from
   reference pictures (refs/SOURCES.md): the testis in its tunica with the epididymis and the spermatic cord (vas deferens,
   testicular artery, pampiniform plexus, cremaster) after Gray's Anatomy figs. 1144 and 1148; the kidneys, the vena cava,
   the aorta, the renal veins and the two testicular veins after Gray fig. 1120 (the left one meets the left renal vein at a
   right angle, the right one joins the vena cava on a slant). Anatomical front view: the man's LEFT is the viewer's RIGHT,
   always tagged «يمين / شمال». Each drawing works in its own units and is placed with (x, y, s). */
var UV = (function () {
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", OLIVE = "#5e653a", PAPER = "#eee5d0";
var SKIN = "#eec1a3", SKIND = "#d39c7e", SKINL = "#f6d6c0", LID = "#dca68a", LIDD = "#c48a6f", PINK = "#e7a3a0", PINKD = "#cf7f7c",
    SCL = "#f7f3ec", SCLD = "#e3d9cc", IRIS = "#8a5530", IRISD = "#4a2a15", IRISL = "#c08a4e", LASH = "#1e1712", LASHL = "#4a3a2e",
    STEEL = "#c9cfd4", STEELD = "#8d969d", STEELL = "#f2f4f5", PAD = "#d9767a", PADD = "#b65459", BROW = "#3a2a20",
    KER = "#b98a52", KERD = "#8c6234", KERL = "#dcb57d", CUT = "#e9c99a", CUTD = "#c79f6a", MED = "#f0dfc0",
    MUS = "#c7685a", MUSD = "#a44c40", TARS = "#f1e6d0", TARSD = "#d8c6a2", GLAND = "#eccd7a", GLANDD = "#c9a64e", CONJ = "#e99a95";
var DEFS = '<defs><pattern id="uvh" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V6" stroke="#2a2016" stroke-width="1.1" opacity=".32"/></pattern>' +
  '<pattern id="uvhf" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0 V4" stroke="#2a2016" stroke-width=".8" opacity=".28"/></pattern>' +
  '<radialGradient id="uvv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
  '<radialGradient id="uvs" cx=".5" cy=".5" r=".7" fx=".32" fy=".28"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".22"/></radialGradient>' +
  '<radialGradient id="uvin" cx=".5" cy=".5" r=".62"><stop offset=".55" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".3"/></radialGradient>' +
  '<linearGradient id="uvmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfc"/><stop offset=".35" stop-color="#d5dadd"/><stop offset=".55" stop-color="#8f989f"/><stop offset=".8" stop-color="#c6ccd0"/><stop offset="1" stop-color="#eef0f1"/></linearGradient>' +
  '<linearGradient id="uvmetx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#eef0f1"/><stop offset=".3" stop-color="#9aa3a9"/><stop offset=".5" stop-color="#e9ecee"/><stop offset=".75" stop-color="#b9c0c5"/><stop offset="1" stop-color="#7f888f"/></linearGradient>' +
  '<linearGradient id="uvpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0a4a6"/><stop offset=".5" stop-color="#d9767a"/><stop offset="1" stop-color="#a94b50"/></linearGradient>' +
  '<linearGradient id="uvcu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c79a"/><stop offset=".45" stop-color="#d0864f"/><stop offset=".6" stop-color="#9c5a2c"/><stop offset="1" stop-color="#e0a16a"/></linearGradient>' +
  '<radialGradient id="uviris" cx=".5" cy=".5" r=".5"><stop offset=".25" stop-color="#c9924f"/><stop offset=".55" stop-color="#8a5530"/><stop offset=".88" stop-color="#5a3219"/><stop offset="1" stop-color="#2c180b"/></radialGradient>' +
  '<radialGradient id="uvscl" cx=".55" cy=".45" r=".6"><stop offset=".4" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#7b5a46" stop-opacity=".38"/></radialGradient>' +
  '<radialGradient id="uvskin" cx=".5" cy=".42" r=".62"><stop offset="0" stop-color="#f7d9c5"/><stop offset=".6" stop-color="#eec1a3"/><stop offset="1" stop-color="#d9a283"/></radialGradient>' +
  '<radialGradient id="uvfade" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>' +
  '<linearGradient id="uvlidsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2418" stop-opacity=".55"/><stop offset="1" stop-color="#3a2418" stop-opacity="0"/></linearGradient>' +
  '<linearGradient id="uvglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
  '<filter id="uvsol" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="6" result="bl"/>' +
  '<feOffset in="bl" dx="-5" dy="-5" result="up"/><feComposite in="SourceAlpha" in2="up" operator="out" result="sm"/><feFlood flood-color="#2a2016" flood-opacity=".45"/><feComposite in2="sm" operator="in" result="shade"/>' +
  '<feOffset in="bl" dx="5" dy="5" result="dn"/><feComposite in="SourceAlpha" in2="dn" operator="out" result="lm"/><feFlood flood-color="#fff" flood-opacity=".42"/><feComposite in2="lm" operator="in" result="light"/>' +
  '<feMerge><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge><feComposite in2="SourceAlpha" operator="in"/></filter>' +
  '<linearGradient id="uvfadeR" x1="0" y1="0" x2="1" y2="0"><stop offset=".55" stop-color="#eec1a3" stop-opacity="0"/><stop offset="1" stop-color="#eec1a3" stop-opacity="1"/></linearGradient>' +
  '<filter id="uvsoft"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="uvblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter>' +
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
function clipTo(pts, inner) { var id = "uvc" + (++CID); return '<clipPath id="' + id + '"><path d="' + CR(pts, true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function clipD(d, inner) { var id = "uvc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
function hatchBand(pts, w, op) { return '<path d="' + CR(pts, false) + '" stroke="url(#uvh)" stroke-width="' + w + '" fill="none" stroke-linecap="round" opacity="' + (op || 1) + '"/>'; }
function vol(pts, id) { var d = CR(pts, true); return '<path d="' + d + '" fill="url(#' + (id || 'uvv') + ')" stroke="none"/>' + (id === 'uvin' ? '' : '<path d="' + d + '" fill="#000" filter="url(#uvsol)"/>'); }
function solid(pts, fill, sw, id) { return shape(pts, fill, 0) + vol(pts, id) + '<path d="' + CR(pts, true) + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function G(tr, inner, op) { return '<g' + (tr ? ' transform="' + tr + '"' : "") + (op != null && op < 1 ? ' opacity="' + op.toFixed(3) + '"' : "") + '>' + inner + '</g>'; }
function place(x, y, s, inner, rot) { return G('translate(' + f(x) + ' ' + f(y) + ')' + (rot ? ' rotate(' + f(rot) + ')' : '') + ' scale(' + f(s) + ')', inner); }
// a point along a Catmull-Rom polyline (approx: linear between samples)
function along(pts, t) { var n = pts.length - 1, u = clamp(t) * n, i = Math.min(n - 1, Math.floor(u)), k = u - i; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; }
function alongDir(pts, t) { var a = along(pts, Math.max(0, t - .01)), b = along(pts, Math.min(1, t + .01)); return Math.atan2(b[1] - a[1], b[0] - a[0]); }
function sample(pts, n) { var d = CR(pts, false), out = []; // sample a smooth curve by re-evaluating the bezier segments
  var segs = d.split(" C").slice(1).map(function (s) { return s.trim().split(" ").map(Number); }), p = pts[0], i, j;
  out.push([p[0], p[1]]);
  for (i = 0; i < segs.length; i++) { var s = segs[i]; for (j = 1; j <= n; j++) { var t = j / n, mt = 1 - t; out.push([mt * mt * mt * p[0] + 3 * mt * mt * t * s[0] + 3 * mt * t * t * s[2] + t * t * t * s[4], mt * mt * mt * p[1] + 3 * mt * mt * t * s[1] + 3 * mt * t * t * s[3] + t * t * t * s[5]]); } p = [s[4], s[5]]; }
  return out; }

var TES = "#ece6ee", TESD = "#b9aec3", TESL = "#ffffff", EPI = "#d99a86", EPID = "#b06e5c", SHEATH = "#e9bca8", SHEATHD = "#c98f7a",
    VEIN = "#4f6fa8", VEIND = "#2f4a7c", VEINL = "#8fa9d6", ART = "#c0453a", ARTD = "#8e2a22", VAS = "#efe2c6", VASD = "#c9b48c",
    CREM = "#c7685a", CREMD = "#9b4537", SCR = "#d59a7e", SCRD = "#b2765b", SCRL = "#ecc0a6", KID = "#a8584a", KIDD = "#7b3a2f", KIDL = "#cf8574",
    URE = "#efdcb8", BONE = "#efe4cc", BONED = "#cdbb98", MARB = "#f1eee8", MARBD = "#c9c3b8", HOSE = "#4f8a4a", HOSED = "#2f5e2c";
DEFS = DEFS.replace('</defs>', '<linearGradient id="uvmarb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfaf7"/><stop offset=".6" stop-color="#e6e1d8"/><stop offset="1" stop-color="#bdb5a8"/></linearGradient>' +
  '<radialGradient id="uvtes" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e9e3ec"/><stop offset=".85" stop-color="#bdb2c8"/><stop offset="1" stop-color="#9e92ad"/></radialGradient>' +
  '<linearGradient id="uvcar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e98f5c"/><stop offset=".5" stop-color="#bd552f"/><stop offset="1" stop-color="#8c3a1d"/></linearGradient>' +
  '<linearGradient id="uvcar2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fbad0"/><stop offset=".5" stop-color="#4a6f8a"/><stop offset="1" stop-color="#2e4a60"/></linearGradient>' +
  '<linearGradient id="uvwin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe0ea"/><stop offset=".5" stop-color="#7d97a8"/><stop offset="1" stop-color="#3f5463"/></linearGradient>' +
  '<linearGradient id="uvhose" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc47f"/><stop offset=".45" stop-color="#4f8a4a"/><stop offset="1" stop-color="#244a22"/></linearGradient>' +
  '<radialGradient id="uvhot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f2c35a" stop-opacity=".55"/><stop offset="1" stop-color="#f2c35a" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="uvcold" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9fc4e0" stop-opacity=".55"/><stop offset="1" stop-color="#9fc4e0" stop-opacity="0"/></radialGradient>' +
  '</defs>');
function ell(cx, cy, rx, ry, rot, n) { var p = [], a = (rot || 0) * Math.PI / 180; n = n || 28; for (var i = 0; i < n; i++) { var u = i / n * Math.PI * 2, x = Math.cos(u) * rx, y = Math.sin(u) * ry; p.push([cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]); } return p; }
// a tube along a centreline (each point [x,y]) with width w: closed outline points
function tubePts(c, w, w2) { var L = [], Rr = [], n = c.length; for (var i = 0; i < n; i++) { var p = c[i], q = c[Math.min(n - 1, i + 1)], r = c[Math.max(0, i - 1)], a = Math.atan2(q[1] - r[1], q[0] - r[0]), ww = (w2 == null ? w : lerp(w, w2, i / (n - 1))) / 2;
  L.push([p[0] - Math.sin(a) * ww, p[1] + Math.cos(a) * ww]); Rr.push([p[0] + Math.sin(a) * ww, p[1] - Math.cos(a) * ww]); } return L.concat(Rr.reverse()); }
function vessel(c, w, col, colD, colL) { return line(c, INK, w + 2.6) + line(c, colD || col, w) + line(c.map(function (p) { return [p[0] - w * .14, p[1] - w * .14]; }), col, w * .62) + line(c.map(function (p) { return [p[0] - w * .22, p[1] - w * .22]; }), colL || "#fff", Math.max(.8, w * .16), ' opacity=".55"'); }
function wig(x0, y0, x1, y1, amp, waves, ph, n) { var p = [], N = n || 30; for (var i = 0; i <= N; i++) { var u = i / N, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, s = Math.sin(u * waves * Math.PI * 2 + (ph || 0)) * amp;
  p.push([x0 + dx * u - dy / L * s, y0 + dy * u + dx / L * s]); } return p; }
function tag(x, y, txt, col, fs) { fs = fs || 20; var w = txt.length * fs * .62 + 24; return '<rect x="' + f(x - w / 2) + '" y="' + f(y - fs * .95) + '" width="' + f(w) + '" height="' + f(fs * 1.75) + '" rx="7" fill="' + (col || INK) + '" stroke="' + INK + '" stroke-width="1.5"/><text x="' + f(x) + '" y="' + f(y + fs * .32) + '" text-anchor="middle" style="font:800 ' + fs + 'px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text>'; }
function poly(pts, fill, sw, id) { var d = "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L") + " Z"; return '<path d="' + d + '" fill="' + fill + '"/><path d="' + d + '" fill="url(#' + (id || 'uvs') + ')"/><path d="' + d + '" fill="#000" filter="url(#uvsol)"/><path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (sw == null ? 2 : sw) + '" stroke-linejoin="round"/>'; }
function shadow(cx, cy, rx, ry) { return '<ellipse cx="' + f(cx) + '" cy="' + f(cy) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="#2a2016" opacity=".16" filter="url(#uvsoft)"/>'; }

// ════════ 1. ONE TESTIS with its cord (front view, after Gray 1144/1148). Local units: the testis is ~84 wide, ~124 tall,
//  centred at (0,0); the cord runs up to (cx, -top). o.top: cord length above the testis (default 230), o.lean: cord top x,
//  o.tilt (deg, the upper pole leans out), o.side 1 = man's left (viewer's right, epididymis on the outer side),
//  o.swell 0..1 varicocele (the plexus swells into a bag of tortuous veins), o.crem 0..1 cremaster pull (fibres tighten),
//  o.flow: draw blood moving in the veins, o.open: show the cord's contents (default 1) ══
function testis(x, y, s, o) {
  o = o || {}; var t = now(), out = "", side = o.side || 1, top = o.top == null ? 230 : o.top, lx = o.lean || 0, sw = o.swell || 0, crem = o.crem || 0;
  var tilt = (o.tilt == null ? 14 : o.tilt) * side, br = alive(t, 3 + side, 1, 1);
  var T = ell(0, 0, 42 + br * .4, 62, tilt, 36), cordTop = [lx, -top], cordBot = [side * 6, -50];
  var C = [cordBot, [lerp(cordBot[0], lx, .3) + side * 3, -50 - (top - 50) * .3], [lerp(cordBot[0], lx, .7), -50 - (top - 50) * .7], cordTop].reverse();
  var cw = 26 + sw * 34;
  // the cord: sheath (internal spermatic fascia, translucent), cremaster loops on it
  var sh = tubePts(C, cw, cw + 6 + sw * 20);
  out += shape(sh, SHEATH, 0, ' opacity=".55"') + vol(sh, 'uvs');
  // inside the cord: vas deferens (firm cream tube at the back), the artery (thin red, winding), the pampiniform plexus
  var vx = -side * 9, plex = "";
  out += vessel(C.map(function (p, i) { return [p[0] + vx, p[1]]; }), 7, VAS, VASD);
  var nV = 4 + Math.round(sw * 4);
  for (var k = 0; k < nV; k++) { var off = (k / (nV - 1) - .5) * (cw - 10), amp = 1.6 + sw * 8 + rnd(k) * 1.5, wv = 2 + rnd(k + 5) * 1.5 + sw * 4, ph = k * 1.7;
    var pts = []; for (var i = 0; i <= 40; i++) { var u = i / 40, p = along(C, u), s2 = Math.sin(u * wv * Math.PI * 2 + ph) * amp; pts.push([p[0] + off * (1 + u * sw * .4) + s2, p[1]]); }
    plex += vessel(pts, 3 + sw * 5 + (k % 2) * .6, sw > .3 ? "#6b5aa0" : VEIN, VEIND, VEINL);
    if (o.flow) for (var d = 0; d < 4; d++) { var uu = ((t * (o.flowRate || .25) + d / 4 + k * .13) % 1), q = pts[Math.round((1 - uu) * 40)]; plex += '<circle cx="' + f(q[0]) + '" cy="' + f(q[1]) + '" r="' + f(1.6 + sw) + '" fill="#d8e3f5" opacity=".9"/>'; } }
  out += plex;
  out += vessel(C.map(function (p, i) { return [p[0] + Math.sin(i * 2.1 + 1) * 4 + side * 2, p[1]]; }), 3, ART, ARTD, "#f0a39a");
  // cremaster: loops of muscle fibre spiralling down the cord and spreading over the upper pole
  var cr = ""; for (k = 0; k < 9; k++) { var u0 = k / 9 + .02, pa = along(C, u0), pb = along(C, Math.min(1, u0 + .07 - crem * .02)), ww = cw / 2 + 3;
    cr += line([[pa[0] - ww, pa[1]], [(pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2 + 6 - crem * 3], [pb[0] + ww, pb[1]]], CREM, 2.4 + crem * 1.6, ' opacity="' + f(.55 + crem * .35) + '"'); }
  out += cr + line(tubePts(C, cw, cw + 6 + sw * 20).slice(0, 4), INK, 1.6, ' opacity=".6"') + '<path d="' + CR(sh, true) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>';
  // the testis: tunica albuginea, pearly; the tunica vaginalis round it (a thin sac), the epididymis cap and tail on the outer-back side
  var TV = ell(side * 2, -1, 46, 66, tilt, 36);
  out += shadow(side * 6, 74, 46, 9) + shape(TV, "#f7eeea", 1.2, ' opacity=".55"');
  out += solid(T, "url(#uvtes)", 2.4);
  // fine lobule striations (septula) fanning from the mediastinum on the back edge
  var mx = side * 30, my = -6, str = ""; for (k = 0; k < 16; k++) { var a = Math.PI + side * (-1.2 + k * .15) * -1 + (side < 0 ? Math.PI : 0); str += line([[mx, my], [mx + Math.cos(a) * 58, my + Math.sin(a) * 70]], TESD, .8, ' opacity=".45"'); }
  out += clipTo(T, str + hatchBand(ell(6 * side, 8, 36, 56, tilt, 20).slice(side > 0 ? 0 : 14, side > 0 ? 14 : 28), 10, .55));
  out += '<ellipse cx="' + f(-12 * side) + '" cy="-28" rx="14" ry="9" fill="#fff" opacity=".75" transform="rotate(' + f(tilt) + ' 0 0)" filter="url(#uvsoft)"/>';
  // epididymis: head over the upper pole, body down the outer side, tail at the lower pole (from Gray 1148)
  var EP = [[side * -14, -66], [side * 6, -74], [side * 30, -66], [side * 44, -46], [side * 49, -14], [side * 47, 22], [side * 40, 52], [side * 30, 64], [side * 31, 50], [side * 39, 22], [side * 41, -12], [side * 34, -40], [side * 18, -56], [side * -6, -58]]
    .map(function (p) { var a2 = tilt * Math.PI / 180; return [p[0] * Math.cos(a2) - p[1] * Math.sin(a2), p[0] * Math.sin(a2) + p[1] * Math.cos(a2)]; });
  out += solid(EP, EPI, 2, 'uvv');
  for (k = 0; k < 7; k++) { var pe = EP[k + 1]; out += line([[pe[0] - 4, pe[1] - 3], [pe[0] + 3, pe[1] + 4]], EPID, 1.2, ' opacity=".7"'); }
  return place(x, y, s, out); }

// ════════ 2. THE PAIR in the scrotum (front view). o.drop: how much lower the man's left one hangs (units, default 34),
//  o.gap: centre distance (default 112), o.sac 0..1 (scrotal skin round them, cut open in front), o.crem 0..1 (both pulled up,
//  skin tight and wrinkled), o.relax 0..1 (both let down, skin smooth), o.swell (left varicocele), o.flow, o.tags,
//  o.collide 0..1 (both at the same height, squeezed together: a red spark), o.swing [dxL, dxR] (sideways sway) ══
function pair(x, y, s, o) {
  o = o || {}; var t = now(), out = "", drop = o.drop == null ? 34 : o.drop, gap = o.gap == null ? 112 : o.gap, crem = o.crem || 0, rel = o.relax || 0;
  var lift = -crem * 46 + rel * 30, sq = o.collide || 0, sw = o.swing || [0, 0];
  var R = { x: -gap / 2 + sq * 14 + sw[0], y: lift - drop / 2 * (1 - sq) }, L = { x: gap / 2 - sq * 14 + sw[1], y: lift + drop / 2 * (1 - sq) };
  var ringY = -520;
  var sacSvg = "";
  if (o.sac) { // the scrotum drawn OVER the testes as translucent skin (the textbook cut-away look): wide at the top where it
    // joins the body, a pouch round each testis, the median raphe, rugae (more and tighter in the cold)
    var bot = Math.max(R.y, L.y) + 84, top = Math.min(R.y, L.y) - 135 + crem * 30, pu = 1 - crem * .18 + rel * .08;
    var SC = [[-46, top - 6], [R.x - 34 * pu, top + 40], [R.x - 62 * pu, R.y - 44], [R.x - 70 * pu, R.y + 6], [R.x - 52 * pu, R.y + 62], [R.x - 4, R.y + 84], [-4, (R.y + L.y) / 2 + 64], [L.x + 4, L.y + 86], [L.x + 54 * pu, L.y + 62], [L.x + 70 * pu, L.y + 6], [L.x + 62 * pu, L.y - 44], [L.x + 34 * pu, top + 40], [46, top - 6], [0, top]];
    var rug = ""; for (var k = 0; k < 46 + crem * 60; k++) { var rx = (rnd(k) - .5) * (gap + 130), ry = top + rnd(k + 9) * (bot - top); rug += line([[rx - 7, ry], [rx, ry + 3 + rnd(k) * 4], [rx + 8, ry - 1]], SCRD, .9 + crem * .9, ' opacity="' + f(.35 + crem * .45) + '"'); }
    out += shadow(0, bot + 14, gap + 30, 11);
    sacSvg = shape(SC, SCR, 0, ' opacity="' + f(.42 + crem * .12) + '"') + vol(SC, 'uvs') + clipTo(SC, rug + hatchBand(SC.slice(7, 11), 20, .45) + '<ellipse cx="' + f(R.x - 24) + '" cy="' + f(R.y - 6) + '" rx="20" ry="42" fill="#fff" opacity=".3" filter="url(#uvsoft)"/>') +
      line([[0, top + 8], [-4, (top + bot) / 2], [-4, (R.y + L.y) / 2 + 62]], SCRD, 2.2, ' opacity=".8"') + '<path d="' + CR(SC, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  }
  var cords = { R: o.cordR == null ? 200 : o.cordR, L: (o.cordR == null ? 200 : o.cordR) + drop * (1 - sq) };
  out += testis(R.x, R.y, 1, { side: -1, top: (R.y - ringY) * (o.short || 1), lean: -10 + sq * 8, crem: crem, tilt: 12 });
  out += testis(L.x, L.y, 1, { side: 1, top: (L.y - ringY) * (o.short || 1), lean: 10 - sq * 8, crem: crem, swell: o.swell || 0, flow: o.flow, tilt: 14 });
  out += sacSvg;
  if (sq > 0) { var hx = 0, hy = (R.y + L.y) / 2; for (k = 0; k < 8; k++) { var a = k / 8 * Math.PI * 2 + t * 2; out += line([[hx + Math.cos(a) * 10, hy + Math.sin(a) * 10], [hx + Math.cos(a) * (22 + 14 * sq), hy + Math.sin(a) * (22 + 14 * sq)]], ORANGE, 3, ' opacity="' + f(sq) + '"'); } }
  if (o.tags) out += tag(R.x - 6, R.y + 104, "يمين", "#6d6a64", 18) + tag(L.x + 6, L.y + 104, "شمال", ORANGE, 18);
  return place(x, y, s, out); }

// ════════ 3. THE VEINS (front view, after Gray 1120): spine behind, kidneys, aorta, vena cava, the renal veins, and the two
//  testicular veins running down; the right one joins the cava on a slant, the left one meets the left renal vein at 90°.
//  o.flow: blood dots (right quick, left slow and piling), o.hiR / o.hiL 0..1 highlight a side, o.angle: the 90° mark,
//  o.back 0..1 the left vein backed up and swollen ══
function veins(x, y, s, o) {
  o = o || {}; var t = now(), out = "", back = o.back || 0;
  // lumbar spine behind (faint): vertebral bodies and discs
  for (var k = 0; k < 6; k++) { var vy = -250 + k * 92; out += solid([[-38, vy], [38, vy - 2], [42, vy + 34], [36, vy + 70], [-36, vy + 72], [-42, vy + 36]], BONE, 1.4, 'uvs') + '<rect x="-36" y="' + (vy + 74) + '" width="72" height="14" rx="5" fill="#d8cdb6" stroke="' + INK + '" stroke-width="1"/>'; }
  out += '<rect x="-60" y="-270" width="120" height="580" fill="' + PAPER + '" opacity=".45"/>';
  // kidneys: bean shape with the hilum facing in, cortex, pyramids, pelvis and ureter (viewer-left = man's right, sits a bit lower)
  function kidney(cx, cy, side) {
    var K = [[0, -86], [34, -78], [56, -46], [62, 0], [54, 48], [30, 82], [-4, 88], [-26, 70], [-30, 36], [-20, 14], [-22, -10], [-32, -36], [-30, -66]].map(function (p) { return [cx + p[0] * side, cy + p[1]]; });
    var r = solid(K, KID, 2.4, 'uvv'), py = "";
    for (var i = 0; i < 6; i++) { var a = (-.9 + i * .36), px = cx + side * (18 + Math.cos(a) * 26), pyy = cy + Math.sin(a) * 52; py += shape([[px, pyy - 9], [px + side * 18, pyy - 4], [px + side * 18, pyy + 4], [px, pyy + 9]], KIDD, 1, ' opacity=".55"'); }
    r += clipTo(K, py + hatchBand(K.slice(3, 7), 14, .5)) + '<ellipse cx="' + f(cx + side * 16) + '" cy="' + f(cy - 44) + '" rx="12" ry="20" fill="#fff" opacity=".35" filter="url(#uvsoft)"/>';
    r += solid([[cx - side * 4, cy - 26], [cx - side * 22, cy - 10], [cx - side * 22, cy + 14], [cx - side * 4, cy + 30], [cx + side * 6, cy + 2]], URE, 1.6);
    // adrenal cap
    r += solid([[cx - side * 16, cy - 84], [cx + side * 10, cy - 110], [cx + side * 34, cy - 96], [cx + side * 20, cy - 78]], "#d9a85a", 1.6);
    return r; }
  var KR = [-150, -30], KL = [150, -50];
  // ureters down
  out += vessel([[KR[0] + 22, KR[1] + 14], [-112, 120], [-96, 320]], 6, URE, VASD);
  out += vessel([[KL[0] - 22, KL[1] + 14], [140, 120], [130, 320]], 6, URE, VASD);
  out += kidney(KR[0], KR[1], -1) + kidney(KL[0], KL[1], 1);
  // aorta (man's left of midline = viewer right) and vena cava (viewer left), big, with branches
  var AO = [[14, -300], [16, -100], [18, 120], [20, 320]], CV = [[-30, -300], [-30, -100], [-32, 120], [-34, 320]];
  out += vessel(AO, 30, ART, ARTD, "#f2a49a") + line([[18, -42], [120, -56]], INK, 12) + line([[18, -42], [120, -56]], ART, 9) + line([[18, -30], [-120, -18]], INK, 12) + line([[18, -30], [-120, -18]], ART, 9);
  out += vessel(CV, 36, VEIN, VEIND, VEINL);
  // right renal vein: short into the cava; right testicular vein: from below, joins the cava ON A SLANT
  out += vessel([[KR[0] + 26, KR[1] + 2], [-80, -24], [-46, -30]], 15, VEIN, VEIND, VEINL);
  var RT = [[-70, 320], [-64, 200], [-54, 120], [-44, 70]], LT = [[118, 320], [118, 200], [118, 100], [118, -26]];
  out += vessel(RT, 9, VEIN, VEIND, VEINL);
  // left renal vein: long, crosses IN FRONT of the aorta to the cava
  var LRV = [[KL[0] - 26, KL[1] + 4], [118, -40], [60, -40], [14, -38], [-36, -34]];
  var lw = 7 + back * 5; out += vessel(LT.map(function (p, i) { return [p[0] + (i < 3 ? Math.sin(i * 1.7 + t) * back * 3 : 0), p[1]]; }), lw, back > .3 ? "#6b5aa0" : VEIN, VEIND, VEINL);
  out += vessel(LRV, 16, VEIN, VEIND, VEINL);
  // flow: dots up the right vein quickly and on into the cava; up the left slowly, piling at the corner
  if (o.flow) { var dots = "";
    for (k = 0; k < 7; k++) { var u = (t * .55 + k / 7) % 1, p = along(RT, u); dots += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="3" fill="#e15b4e" stroke="#fff" stroke-width=".8"/>'; }
    for (k = 0; k < 7; k++) { var u2 = Math.pow(((t * .18 + k / 7) % 1), .55), p2 = along(LT, u2 * .96); dots += '<circle cx="' + f(p2[0] + (rnd(k) - .5) * 4 * back) + '" cy="' + f(p2[1]) + '" r="3" fill="#e15b4e" stroke="#fff" stroke-width=".8"/>'; }
    for (k = 0; k < 5; k++) { var u3 = (t * .5 + k / 5) % 1, p3 = along([[-30, -60], [-30, -300]], u3); dots += '<circle cx="' + f(p3[0]) + '" cy="' + f(p3[1]) + '" r="3.4" fill="#e15b4e" stroke="#fff" stroke-width=".8"/>'; }
    out += dots; }
  if (o.angle) { out += '<path d="M118 -2 H140 V-26" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' + tag(176, 20, "90°", ORANGE, 20); }
  if (o.slant) { out += '<path d="M-56 86 Q-40 92 -36 74" fill="none" stroke="' + OLIVE + '" stroke-width="3"/>'; }
  if (o.hiL) out += '<path d="' + CR(LT, false) + '" stroke="' + ORANGE + '" stroke-width="' + f(18 * o.hiL) + '" fill="none" opacity=".22"/>';
  if (o.hiR) out += '<path d="' + CR(RT, false) + '" stroke="' + OLIVE + '" stroke-width="' + f(18 * o.hiR) + '" fill="none" opacity=".25"/>';
  return place(x, y, s, out); }
function alive(t, seed, amp, speed) { return (Math.sin(t * (speed || 1) * 1.7 + seed * 2.3) * .6 + Math.sin(t * (speed || 1) * 2.9 + seed) * .4) * (amp || 1); }

// ════════ 4. GARDEN HOSE kinked to 90° (the kinked-hose analogy): the tap on the left, the hose ribbed and shaded, bulging
//  before the kink, a thin dribble out of the end. o.kink 0..1 (0 straight and flowing, 1 a sharp right angle) ══
function hose(x, y, s, o) {
  o = o || {}; var t = now(), k = o.kink == null ? 1 : o.kink, out = "";
  // the tap on a wall: wall tiles, the brass tap with its handle
  out += '<rect x="-300" y="-260" width="90" height="380" fill="#ddd3bd" stroke="' + INK + '" stroke-width="2"/>';
  for (var i = 0; i < 6; i++) out += line([[-300, -260 + i * 64], [-210, -260 + i * 64]], "#b9ad93", 1.4);
  out += solid([[-212, -150], [-160, -156], [-150, -140], [-150, -112], [-160, -100], [-212, -104]], "#c9a24a", 2) + solid([[-176, -176], [-160, -196], [-150, -186], [-166, -158]], "#c9a24a", 2) + solid([[-160, -112], [-120, -112], [-118, -94], [-158, -92]], "#b18a35", 2);
  // the hose path: from the tap down, along, then the kink up to 90°
  var kx = 40, ky = 60, A = [[-130, -100], [-110, -20], [-60, 40], [kx - 40, ky]], ang = lerp(0, -Math.PI / 2, k);
  var B = [[kx, ky], [kx + Math.cos(ang) * 90, ky + Math.sin(ang) * 90], [kx + Math.cos(ang) * 170, ky + Math.sin(ang) * 170], [kx + Math.cos(ang) * 230 + 10, ky + Math.sin(ang) * 230 - 6]];
  var pre = A.concat([[kx - 12, ky]]), w1 = 30 + k * 10;
  out += shadow(-20, 100, 180, 12);
  var P1 = tubePts(pre, 28, w1), P2 = tubePts(B, 28 - k * 6, 26);
  out += shape(P1, "url(#uvhose)", 2.2) + shape(P2, "url(#uvhose)", 2.2);
  for (i = 1; i < 14; i++) { var p = along(pre, i / 14); out += line([[p[0] - 8, p[1] - 12], [p[0] + 3, p[1] + 13]], HOSED, 1.2, ' opacity=".55"'); }
  // the kink: a squashed fold with creases
  out += solid([[kx - 22, ky - 18], [kx + 14, ky - 22], [kx + 22, ky + 4], [kx + 8, ky + 22], [kx - 20, ky + 18]], "#3f7a3a", 2) + line([[kx - 12, ky - 14], [kx + 2, ky], [kx - 10, ky + 14]], INK, 1.6) + line([[kx + 6, ky - 16], [kx + 12, ky + 10]], INK, 1.4);
  // the nozzle end and the water: a strong jet when straight, a dribble when kinked
  var e = B[3], ea = Math.atan2(B[3][1] - B[2][1], B[3][0] - B[2][0]);
  out += place(e[0], e[1], 1, solid([[0, -15], [26, -11], [26, 11], [0, 15]], "#c9a24a", 2), ea * 180 / Math.PI);
  var nx = e[0] + Math.cos(ea) * 28, ny = e[1] + Math.sin(ea) * 28;
  for (i = 0; i < 8; i++) { var u = (t * 1.2 + i / 8) % 1, d = (1 - k) * 160 * u + 14 * u, gy = k * 140 * u * u + (1 - k) * 40 * u * u;
    out += '<ellipse cx="' + f(nx + Math.cos(ea) * d) + '" cy="' + f(ny + Math.sin(ea) * d + gy) + '" rx="' + f(3 + (1 - k) * 3) + '" ry="' + f(4 + (1 - k) * 2) + '" fill="#8fc0e0" stroke="' + BLUE + '" stroke-width="1" opacity="' + f(1 - u * .7) + '"/>'; }
  // pressure arrows piling before the kink
  if (k > .5) for (i = 0; i < 3; i++) { var ax = -40 + i * 18 + (t * 30 % 18); out += '<path d="M' + f(ax - 8) + ' ' + f(ky - 46) + ' l10 6 l-10 6" stroke="' + ORANGE + '" stroke-width="3" fill="none"/>'; }
  return place(x, y, s, out); }

// ════════ 5. TWO HOT PLATES, three-quarter view, steam rising; o.apart 0..1 moves them apart (air between, steam thins) ══
function plates(x, y, s, o) {
  o = o || {}; var t = now(), ap = o.apart || 0, out = "", d = lerp(126, 170, ap);
  [-1, 1].forEach(function (sd) { var cx = sd * d;
    out += shadow(cx + 6, 40, 120, 18);
    out += solid(ell(cx, 18, 118, 40, 0, 40), "#f6f2ea", 2.4, 'uvs') + shape(ell(cx, 14, 78, 25, 0, 32), "#e8e1d3", 1.4) + vol(ell(cx, 14, 78, 25, 0, 32), 'uvin');
    out += line(ell(cx, 18, 106, 34, 0, 40).slice(2, 16), "#4a6f8a", 1.6, ' opacity=".5"');
    // food: a mound of rice and stew
    out += solid([[cx - 50, 14], [cx - 36, -6], [cx - 6, -14], [cx + 28, -10], [cx + 50, 6], [cx + 24, 24], [cx - 26, 24]], "#efe3c2", 1.6) + solid([[cx + 6, 6], [cx + 22, -8], [cx + 46, -2], [cx + 48, 12], [cx + 26, 22]], "#b5552e", 1.6);
    for (var g = 0; g < 12; g++) out += '<ellipse cx="' + f(cx - 40 + rnd(g + sd * 9) * 60) + '" cy="' + f(-4 + rnd(g * 3 + sd) * 22) + '" rx="3" ry="1.6" fill="#fff" stroke="#cbbf9f" stroke-width=".6"/>';
    // steam: fewer and fainter when apart
    var n = 4 - Math.round(ap * 2); for (var i = 0; i < n; i++) { var u = (t * .35 + i / n) % 1, sx = cx - 30 + i * 22, sy = -24 - u * 120, op = (1 - u) * (1 - ap * .45);
      out += '<path d="' + CR([[sx, sy + 30], [sx - 10, sy + 10], [sx + 6, sy - 10], [sx - 8, sy - 30]], false) + '" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity="' + f(op * .9) + '"/><path d="' + CR([[sx, sy + 30], [sx - 10, sy + 10], [sx + 6, sy - 10], [sx - 8, sy - 30]], false) + '" stroke="#a9b7c0" stroke-width="1.6" fill="none" opacity="' + f(op) + '"/>'; }
  });
  // air running between them when apart
  if (ap > .2) for (var i = 0; i < 3; i++) { var u = (t * .7 + i / 3) % 1, yy = -60 + i * 40; out += '<path d="' + CR([[-30, yy + 70 - u * 140], [-8, yy + 40 - u * 140], [10, yy + 70 - u * 140], [30, yy + 40 - u * 140]], false) + '" stroke="' + BLUE + '" stroke-width="2.6" fill="none" opacity="' + f(ap * (1 - Math.abs(u - .5) * 2)) + '"/>'; }
  return place(x, y, s, out); }

// ════════ 6. TWO CARS in a narrow street, front view: walls either side, the curb on the right; o.up 0..1 puts the right car's
//  near wheels up on the curb (tilts it) so both fit; o.jam: no room (both level, touching, a ✗) ══
function carFront(cx, by, w, grad, tilt) {
  var h = w * .78, out = "";
  // tyres
  out += solid([[-w * .46, h * .62], [-w * .3, h * .62], [-w * .3, h * .98], [-w * .46, h * .98]], "#26221e", 2) + solid([[w * .3, h * .62], [w * .46, h * .62], [w * .46, h * .98], [w * .3, h * .98]], "#26221e", 2);
  // body: roof, pillars, bonnet, bumper (traced from a hatchback's front photo)
  var BODY = [[-w * .34, h * .02], [w * .34, h * .02], [w * .42, h * .3], [w * .5, h * .38], [w * .52, h * .62], [w * .5, h * .82], [-w * .5, h * .82], [-w * .52, h * .62], [-w * .5, h * .38], [-w * .42, h * .3]];
  out += solid(BODY, "url(#" + grad + ")", 2.4, 'uvs');
  out += solid([[-w * .3, h * .07], [w * .3, h * .07], [w * .38, h * .32], [-w * .38, h * .32]], "url(#uvwin)", 2) + line([[-w * .1, h * .1], [-w * .24, h * .3]], "#fff", 3, ' opacity=".5"');
  out += solid([[-w * .52, h * .3], [-w * .6, h * .26], [-w * .6, h * .36], [-w * .5, h * .38]], "url(#" + grad + ")", 1.6) + solid([[w * .52, h * .3], [w * .6, h * .26], [w * .6, h * .36], [w * .5, h * .38]], "url(#" + grad + ")", 1.6);
  out += solid([[-w * .44, h * .44], [-w * .22, h * .46], [-w * .24, h * .56], [-w * .44, h * .54]], "#fbf3d6", 1.6) + solid([[w * .44, h * .44], [w * .22, h * .46], [w * .24, h * .56], [w * .44, h * .54]], "#fbf3d6", 1.6);
  out += solid([[-w * .18, h * .5], [w * .18, h * .5], [w * .16, h * .62], [-w * .16, h * .62]], "#2a2623", 1.6) + line([[-w * .14, h * .54], [w * .14, h * .54]], "#6d6a64", 1.2) + line([[-w * .14, h * .58], [w * .14, h * .58]], "#6d6a64", 1.2);
  out += solid([[-w * .5, h * .7], [w * .5, h * .7], [w * .48, h * .82], [-w * .48, h * .82]], "#3a3633", 1.6) + '<rect x="' + f(-w * .12) + '" y="' + f(h * .71) + '" width="' + f(w * .24) + '" height="' + f(h * .08) + '" fill="#f4f1e8" stroke="' + INK + '" stroke-width="1.2"/>';
  return place(cx, by - h * .98, 1, out, tilt || 0); }
function cars(x, y, s, o) {
  o = o || {}; var t = now(), up = o.up || 0, out = "";
  // the street: building walls with windows, the road, the curb and pavement on the right
  out += '<rect x="-320" y="-380" width="640" height="560" fill="#e6dcc4"/>' + poly([[-320, -380], [-250, -380], [-250, 160], [-320, 160]], "#cdb894", 2) + poly([[250, -380], [320, -380], [320, 160], [250, 160]], "#cdb894", 2);
  for (var i = 0; i < 4; i++) out += '<rect x="-306" y="' + (-350 + i * 120) + '" width="40" height="60" fill="#7d97a8" stroke="' + INK + '" stroke-width="1.6"/><rect x="266" y="' + (-350 + i * 120) + '" width="40" height="60" fill="#7d97a8" stroke="' + INK + '" stroke-width="1.6"/>';
  out += '<path d="M-250 160 L-120 -60 L120 -60 L250 160 Z" fill="#8c8a84" stroke="' + INK + '" stroke-width="2"/>' + line([[0, -50], [0, 150]], "#f4f1e8", 4, ' stroke-dasharray="20 18"');
  out += poly([[150, 160], [112, -60], [124, -60], [150, 130], [250, 130], [250, 160]], "#cfc5b0", 1.8) + poly([[150, 130], [124, -60], [160, -60], [250, 120], [250, 130]], "#e2dccd", 1.8);
  // the cars: left one on the road, right one tilting up onto the curb
  var tilt = -up * 7, shiftR = up * 30, jam = o.jam ? 1 : 0;
  out += shadow(-90 + jam * 18, 160, 110, 10) + carFront(-96 + jam * 22, 160, 190, "uvcar2", 0);
  out += shadow(96 + shiftR - jam * 22, 160 - up * 26, 110, 10) + carFront(100 + shiftR - jam * 22, 160 - up * 16, 190, "uvcar", tilt);
  if (jam) out += line([[-16, 20], [16, 52]], ORANGE, 6) + line([[16, 20], [-16, 52]], ORANGE, 6);
  return place(x, y, s, out); }

// ════════ 7. A GLASS THERMOMETER: bulb, capillary, scale; o.v the reading (30..40), o.col ══
function thermo(x, y, s, o) {
  o = o || {}; var v = o.v == null ? 37 : o.v, col = o.col || ART, out = "", hgt = 300, lvl = (v - 30) / 10;
  out += '<rect x="-18" y="' + f(-hgt / 2 - 18) + '" width="36" height="' + f(hgt + 8) + '" rx="18" fill="#eef3f6" stroke="#2a2016" stroke-width="2"/>';
  for (var i = 0; i <= 10; i++) { var yy = hgt / 2 - 30 - i * (hgt - 60) / 10; out += line([[6, yy], [i % 5 ? 13 : 16, yy]], INK, 1.2); if (i % 5 == 0) out += '<text x="-26" y="' + f(yy + 5) + '" text-anchor="end" style="font:700 14px \'Noto Serif\';fill:#2a2016">' + (30 + i) + '</text>'; }
  out += '<rect x="-4" y="' + f(hgt / 2 - 30 - lvl * (hgt - 60)) + '" width="8" height="' + f(lvl * (hgt - 60) + 30) + '" fill="' + col + '"/>';
  out += solid(ell(0, hgt / 2 + 8, 26, 26, 0, 24), col, 2.2) + '<ellipse cx="-8" cy="' + f(hgt / 2) + '" rx="6" ry="8" fill="#fff" opacity=".6"/>' + line([[-10, -hgt / 2 + 10], [-10, hgt / 2 - 20]], "#fff", 3, ' opacity=".7"');
  return place(x, y, s, out); }

// ════════ 8. SPERM CELLS swimming (head with acrosome cap, midpiece, a whipping tail), in a round inset ══
function sperm(x, y, s, o) { o = o || {}; var t = now(), out = "", n = o.n || 6, slow = o.slow || 0;
  for (var i = 0; i < n; i++) { var a = rnd(i) * 6.28, sp = (1 - slow * .8) * (18 + rnd(i + 3) * 10), cx = -90 + ((rnd(i + 7) * 180 + t * sp) % 200), cy = -70 + rnd(i * 5) * 140, ph = t * (8 - slow * 6) + i;
    var tail = []; for (var j = 0; j <= 20; j++) { var u = j / 20; tail.push([cx - 14 - u * 70, cy + Math.sin(ph - u * 7) * (2 + u * 9)]); }
    out += line(tail, INK, 2.6) + line(tail, "#f4efe4", 1.2) + line([[cx - 8, cy], [cx - 18, cy + Math.sin(ph) * 1.5]], "#c9b48c", 4) +
      solid(ell(cx, cy, 11, 7.5, 0, 16), "#f4efe4", 1.6) + '<path d="M' + (cx + 1) + ' ' + (cy - 7) + ' A11 7.5 0 0 1 ' + (cx + 1) + ' ' + (cy + 7) + '" fill="#cfd9e6" stroke="' + INK + '" stroke-width=".8"/>'; }
  return place(x, y, s, out); }

// ════════ 9. A GREEK MARBLE STATUE, head to chest (a classical bust after the Riace and Doryphoros bronzes/marble copies):
//  curls, straight brow-nose line, blank eyes, the neck muscles, the chest; a chisel and mallet beside ══
function statue(x, y, s, o) {
  o = o || {}; var t = now(), out = "";
  out += shadow(0, 360, 200, 16);
  // the plinth
  out += poly([[-150, 280], [150, 280], [160, 360], [-160, 360]], "url(#uvmarb)", 2.2) + line([[-150, 300], [150, 300]], MARBD, 2);
  // chest and shoulders (traced from a photo of the Doryphoros copy)
  var CH = [[-180, 130], [-176, 50], [-140, 6], [-80, -14], [-50, -30], [50, -30], [80, -14], [140, 6], [176, 50], [180, 130], [150, 230], [100, 280], [-100, 280], [-150, 230]];
  out += solid(CH, "url(#uvmarb)", 2.4, 'uvs');
  out += line([[-120, 70], [-60, 100], [-10, 90]], MARBD, 2.4) + line([[120, 70], [60, 100], [10, 90]], MARBD, 2.4) + line([[0, 40], [0, 250]], MARBD, 2) + line([[-70, 20], [-30, 0]], MARBD, 1.8) + line([[70, 20], [30, 0]], MARBD, 1.8);
  out += clipTo(CH, hatchBand([[150, 0], [196, 80], [170, 220], [100, 280]], 30, .5) + line([[-150, 140], [-110, 200], [-60, 230]], MARBD, 1.4, ' opacity=".6"') + line([[60, 160], [130, 120], [170, 140]], "#a89f90", 1, ' opacity=".5"'));
  var hd = '';
  // neck with the two sternomastoids
  var NK = [[-46, -30], [-38, -112], [38, -112], [46, -30]]; hd += poly(NK, "url(#uvmarb)", 2.2) + line([[-34, -100], [-8, -36]], MARBD, 2) + line([[34, -100], [8, -36]], MARBD, 2);
  // head: skull, jaw, ear, the straight Greek profile seen three-quarter, blank almond eyes, lips, chin; curls as rows of small scrolls
  var HDs = 1; hd += "";
  var HD = [[-70, -150], [-76, -210], [-60, -262], [-10, -290], [44, -282], [72, -240], [74, -190], [62, -140], [36, -108], [0, -98], [-36, -106], [-60, -124]];
  hd += solid(HD, "url(#uvmarb)", 2.4, 'uvs');
  hd += line([[-4, -222], [-2, -170], [-12, -160], [2, -156]], INK, 2) + line([[-48, -214], [-14, -220]], INK, 2) + line([[10, -222], [44, -216]], INK, 2);
  hd += '<path d="M-44 -204 Q-30 -212 -16 -204 Q-30 -198 -44 -204 Z" fill="#e4dfd6" stroke="' + INK + '" stroke-width="1.6"/><path d="M14 -204 Q28 -212 42 -204 Q28 -198 14 -204 Z" fill="#e4dfd6" stroke="' + INK + '" stroke-width="1.6"/>';
  hd += '<path d="M-20 -138 Q-6 -144 10 -138 Q-6 -132 -20 -138" fill="#ddd6cb" stroke="' + INK + '" stroke-width="1.6"/>' + line([[-14, -118], [0, -112], [12, -118]], MARBD, 1.6) + solid([[62, -214], [76, -206], [74, -176], [62, -172]], "url(#uvmarb)", 1.6);
  for (var i = 0; i < 60; i++) { var row = Math.floor(i / 20), a = Math.PI * (1.02 + (i % 20) / 20 * .98), r = 72 - row * 16 + (i % 2) * 6, hx = Math.cos(a) * r + 2, hy = -196 + Math.sin(a) * (r + 10); hd += '<path d="M' + f(hx - 9) + ' ' + f(hy) + ' a9 9 0 1 1 9 9" fill="#ece8e0" stroke="' + INK + '" stroke-width="1.5"/>'; }
  hd += clipTo(HD, hatchBand([[60, -260], [76, -200], [60, -140], [30, -108]], 22, .45));
  out += '<g transform="translate(0 -40) scale(1.32) translate(0 40)">' + hd + '</g>';
  // marble veins
  out += line([[-160, 60], [-100, 130], [-120, 200]], "#b6ada0", .9, ' opacity=".6"') + line([[40, -270], [20, -240], [30, -200]], "#b6ada0", .9, ' opacity=".5"');
  // chisel and mallet (o.tools)
  if (o.tools !== false) { var sw = Math.sin(t * 5) * 4;
    out += place(250, 90 + sw, 1, solid([[-8, -90], [8, -90], [8, 20], [-8, 20]], "#a5703f", 1.8) + solid([[-6, 20], [6, 20], [4, 80], [0, 92], [-4, 80]], "url(#uvmetx)", 1.8), -30);
    out += place(300, -20, 1, solid([[-40, -24], [40, -24], [40, 24], [-40, 24]], "#b98a52", 2) + solid([[-6, 24], [6, 24], [6, 150], [-6, 150]], "#8a5a30", 1.8), 20 + sw * 2); }
  return place(x, y, s, out); }

// ════════ 10. SNOWFLAKE and SUN badges for cold / heat ══
function snow(x, y, s) { var out = solid(ell(0, 0, 46, 46, 0, 24), "#e3eef6", 2.2, 'uvs'); for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3, c = Math.cos(a), sn = Math.sin(a); out += line([[0, 0], [c * 32, sn * 32]], BLUE, 4) + line([[c * 18 - sn * 8, sn * 18 + c * 8], [c * 24, sn * 24], [c * 18 + sn * 8, sn * 18 - c * 8]], BLUE, 3); } return place(x, y, s, out); }
function sun(x, y, s) { var t = now(), out = ""; for (var i = 0; i < 12; i++) { var a = i * Math.PI / 6 + t * .4; out += line([[Math.cos(a) * 34, Math.sin(a) * 34], [Math.cos(a) * 50, Math.sin(a) * 50]], "#d9902a", 5); } return place(x, y, s, out + solid(ell(0, 0, 28, 28, 0, 24), "#f2c35a", 2.2, 'uvv')); }

return { DEFS: DEFS, testis: testis, pair: pair, veins: veins, hose: hose, plates: plates, cars: cars, thermo: thermo, sperm: sperm, statue: statue, snow: snow, sun: sun, tag: tag,
  solid: solid, shape: shape, line: line, vol: vol, place: place, G: G, CR: CR, clipTo: clipTo, ell: ell, f: f, rnd: rnd, alive: alive,
  C: { INK: INK, ORANGE: ORANGE, BLUE: BLUE, OLIVE: OLIVE, PAPER: PAPER, ART: ART, VEIN: VEIN } };
})();
