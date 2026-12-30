/* «البروتين» — the episode's new drawings, added to KH (draw.js keeps the hair shaft, keratin chains, cuticle, rope and
   clothes iron from «مكبس الرموش»). Real shapes from the pictures in refs/SOURCES.md: the wide-plate salon flat iron and
   the sectioned hair, clips, tail comb and black nitrile glove from keratin-treatment photos; the blow dryer traced from a
   flat-lay photo (img/dryer.json); the scalp section after a hair-structure diagram. Same hand as draw.js: solid fills with
   volume, the «solid» rim filter, ink outline, hatching on the shade side; hair drawn strand by strand. */
(function () {
var K = KH, f = K.f, rnd = K.rnd, line = K.line, shape = K.shape, solid = K.solid, vol = K.vol, place = K.place, G = K.G, CR = K.CR, clipTo = K.clipTo;
var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a", RED = "#c3203a";
var HAIR = ["#3b2416", "#4a2e1c", "#5b3a24", "#6a452b", "#2e1c12", "#7a5233"], HAIRL = "#b98a5e";
var PINKI = "#d12a62", PINKID = "#8e1238", PINKIL = "#f590b4";
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function lerp(a, b, k) { return a + (b - a) * k; }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
var UID = 0; function uid(p) { return p + (++UID); }
var DEFS2 = '<defs>' +
  '<linearGradient id="khPink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7a3c2"/><stop offset=".18" stop-color="#e0447c"/><stop offset=".55" stop-color="#c9205a"/><stop offset=".85" stop-color="#8e1238"/><stop offset="1" stop-color="#b8285a"/></linearGradient>' +
  '<linearGradient id="khBlack" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a3b41"/><stop offset=".3" stop-color="#1d1e22"/><stop offset=".62" stop-color="#2c2d33"/><stop offset=".8" stop-color="#55575f"/><stop offset="1" stop-color="#18191c"/></linearGradient>' +
  '<linearGradient id="khCape" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a40"/><stop offset="1" stop-color="#1c1c21"/></linearGradient>' +
  '<radialGradient id="khSmoke" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".6" stop-color="#f4f2ee" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="khBall" cx=".36" cy=".32" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".25" stop-color="#fff" stop-opacity=".1"/><stop offset=".8" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></radialGradient>' +
  '<linearGradient id="khGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".12" stop-color="#fff" stop-opacity=".1"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/><stop offset=".9" stop-color="#fff" stop-opacity=".4"/><stop offset="1" stop-color="#fff" stop-opacity=".05"/></linearGradient>' +
  '<linearGradient id="khFormalin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe6a8" stop-opacity=".75"/><stop offset="1" stop-color="#cdbb62" stop-opacity=".85"/></linearGradient>' +
  '<linearGradient id="khSkin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b49a"/><stop offset="1" stop-color="#d79a7e"/></linearGradient>' +
  '<linearGradient id="khDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1c3b4"/><stop offset="1" stop-color="#e4a596"/></linearGradient>' +
  '<linearGradient id="khTile" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a3d1f"/><stop offset=".3" stop-color="#d0743f"/><stop offset=".55" stop-color="#e9935a"/><stop offset="1" stop-color="#9b4524"/></linearGradient>' +
  '<filter id="khSm" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>' +
  '<filter id="khSm2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>' +
  '<filter id="khSm1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.4"/></filter>' +
  '</defs>';

// ── a smooth path through points, sampled: n points along a Catmull-Rom spine ──
function spine(pts, n) { var out = [], m = pts.length - 1;
  for (var k = 0; k <= n; k++) { var u = k / n * m, i = Math.min(m - 1, Math.floor(u)), t = u - i, p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(m, i + 2)];
    var t2 = t * t, t3 = t2 * t;
    out.push([.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
              .5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]); }
  return out; }
function pl(p) { var d = "M" + f(p[0][0]) + " " + f(p[0][1]); for (var i = 1; i < p.length; i++) d += " L" + f(p[i][0]) + " " + f(p[i][1]); return d; }

// ════════ HAIR, strand by strand: a lock that follows a spine (root → tip), width w0 at the root and w1 at the tip, n strands
//  of seeded colour, width and length. o.wave 0 (straight, ironed) .. 1 (wavy), o.frizz (loose flyaways), o.shine [u0, u1]
//  a glossy band, o.seed, o.wet (darker, clumped), o.tipFan (spread at the ends) ══
function lock(pts, w0, w1, n, o) {
  o = o || {}; var S = spine(pts, 40), m = S.length, seed = o.seed || 1, wave = o.wave || 0, t = now(), out = "", under = "";
  var nr = S.map(function (p, i) { var a = S[Math.max(0, i - 1)], b = S[Math.min(m - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [-dy / L, dx / L]; });
  function at(i, v, ph, amp) { var k = i / (m - 1), w = lerp(w0, w1, k), sw = Math.sin(k * (o.waves || 5) * Math.PI + ph) * amp * w * .35 * Math.min(1, k * 3);
    return [S[i][0] + nr[i][0] * (v * w / 2 + sw), S[i][1] + nr[i][1] * (v * w / 2 + sw)]; }
  // the dark body under the strands, so no paper shows through
  var bodyL = [], bodyR = []; for (var i = 0; i < m; i++) { bodyL.push(at(i, -.92, 0, wave)); bodyR.unshift(at(i, .92, 0, wave)); }
  under = '<path d="' + pl(bodyL.concat(bodyR)) + ' Z" fill="' + (o.base || "#3a2417") + '" opacity="' + (o.baseOp == null ? .92 : o.baseOp) + '"/>';
  var strands = "", hi = "";
  for (var s = 0; s < n; s++) { var r = rnd(seed * 97 + s), v = (rnd(seed * 31 + s * 7) * 2 - 1) * .96, len = 1 - Math.pow(rnd(seed * 13 + s * 3), 3) * (o.ragged == null ? .28 : o.ragged),
      ph = wave ? (rnd(seed + s) - .5) * .9 : 0, amp = wave * (.8 + rnd(s * 5 + seed) * .4), col = (o.cols || HAIR)[Math.floor(r * (o.cols || HAIR).length)], wd = .9 + rnd(seed * 3 + s) * 1.5;
    var P = [], last = Math.max(2, Math.round((m - 1) * len)); for (i = 0; i <= last; i++) { var q = at(i, v + Math.sin(i * .5 + s) * .015, ph, amp); P.push(q); }
    if (o.frizz && rnd(s * 11 + seed) < o.frizz) { var e = P[P.length - 1], k2 = P.length > 3 ? P[P.length - 3] : P[0], dx = e[0] - k2[0], dy = e[1] - k2[1];
      P.push([e[0] + dx * 1.5 + (rnd(s) - .5) * 30, e[1] + dy * 1.5 + (rnd(s * 2) - .5) * 30]); }
    strands += '<path d="' + pl(P) + '" stroke="' + col + '" stroke-width="' + f(wd) + '" fill="none" stroke-linecap="round" opacity="' + f(.75 + rnd(s * 9) * .25) + '"/>';
    if (o.shine && rnd(s * 17 + seed) < .7) { var jit = (o.shine[1] - o.shine[0]) * .6, a0 = Math.max(0, Math.floor((o.shine[0] + (rnd(s * 23 + seed) - .5) * jit) * last)), a1 = Math.floor((o.shine[1] + (rnd(s * 29 + seed) - .5) * jit) * last); if (a1 > a0 + 1) hi += '<path d="' + pl(P.slice(a0, Math.min(P.length, a1))) + '" stroke="' + HAIRL + '" stroke-width="' + f(wd * .8) + '" fill="none" stroke-linecap="round" opacity="' + f(.15 + rnd(s * 4) * .3) + '"/>'; }
  }
  if (o.shine) { var gid = uid("khsh"), sh0 = o.shine[0], sh1 = o.shine[1], ys = S.map(function (p) { return p[1]; }), ymin = Math.min.apply(null, ys), ymax = Math.max.apply(null, ys);
    var gy0 = lerp(S[0][1], S[m - 1][1], sh0), gy1 = lerp(S[0][1], S[m - 1][1], sh1);
    hi += '<linearGradient id="' + gid + '" gradientUnits="userSpaceOnUse" x1="0" y1="' + f(gy0) + '" x2="0" y2="' + f(gy1) + '"><stop offset="0" stop-color="#fff2d8" stop-opacity="0"/><stop offset=".5" stop-color="#fff2d8" stop-opacity="' + (o.sheen || .38) + '"/><stop offset="1" stop-color="#fff2d8" stop-opacity="0"/></linearGradient>' +
      '<path d="' + pl(bodyL.concat(bodyR)) + ' Z" fill="url(#' + gid + ')"/>'; }
  return under + strands + hi;
}

// ════════ THE SALON FLAT IRON, wide ceramic plates (as in the keratin-treatment photos): top view of the upper arm along
//  local x (tip at 0, swivel cord at 600), the lower arm showing under it, the ceramic plate edge, chrome hinge, LCD with
//  the temperature, glossy pink shell with long glare streaks. o.temp text, o.hot heat shimmer, o.side: side view with the
//  plates open by o.open (0..1) ══
function flatIron(x, y, s, o) {
  o = o || {}; var out = "", t = now();
  var arm = [[0, -50], [40, -56], [200, -60], [330, -60], [372, -55], [398, -44], [560, -40], [586, -34], [596, 0], [586, 34], [560, 40], [398, 44], [372, 55], [330, 60], [200, 60], [40, 56], [0, 50], [-12, 34], [-16, 0], [-12, -34]];
  if (o.side) {
    var op = clamp(o.open || 0) * 9, low = [[0, 6], [360, 10], [400, 14], [596, 14], [596, 36], [400, 34], [360, 30], [0, 24], [-10, 16]];
    var up = [[0, -6], [360, -10], [400, -14], [596, -14], [596, -36], [400, -34], [360, -30], [0, -24], [-10, -16]];
    out += place(0, 0, 1, '<g transform="rotate(' + f(op) + ' 470 0)">' + solid(up, PINKI, 2.2) + '<rect x="4" y="-8" width="352" height="7" rx="2" fill="#e9e4dc" stroke="' + INK + '" stroke-width="1.4"/>' + line([[20, -20], [330, -22]], "#fff", 3, ' opacity=".6"') + '</g>');
    out += '<g transform="rotate(' + f(-op) + ' 470 0)">' + solid(low, PINKID, 2.2) + '<rect x="4" y="1" width="352" height="7" rx="2" fill="#e9e4dc" stroke="' + INK + '" stroke-width="1.4"/></g>';
    out += '<circle cx="470" cy="0" r="9" fill="#d9dde0" stroke="' + INK + '" stroke-width="1.8"/><circle cx="467" cy="-3" r="3" fill="#fff" opacity=".8"/>';
    return place(x, y, s, out + cord(596, 0));
  }
  var lower = arm.map(function (p) { return [p[0] + 4, p[1] + 13]; });
  out += '<path d="' + CR(lower, true) + '" fill="#000" opacity=".22" transform="translate(10 22)" filter="url(#khSm)"/>';
  out += solid(lower, PINKID, 2.2);
  // the ceramic plate's edge between the arms, from the tip to the hinge
  out += '<path d="M8 49 L360 57 L360 66 L8 60 Z" fill="#ece6dc" stroke="' + INK + '" stroke-width="1.4"/>' + line([[12, 55], [356, 62]], "#b9b1a4", 1.2);
  out += '<path d="' + CR(arm, true) + '" fill="url(#khPink)" stroke="none"/>' + vol(arm, 'khs');
  // glare: long white streaks along the top and a hot spot near the tip (as the glossy shell in the photo)
  out += clipTo(arm, '<path d="M-10 -40 L380 -46 L380 -30 L-10 -24 Z" fill="#fff" opacity=".55" filter="url(#khSm2)"/>' +
    '<path d="M30 -18 L250 -22 L250 -14 L30 -10 Z" fill="#fff" opacity=".3" filter="url(#khSm2)"/>' +
    '<ellipse cx="70" cy="-30" rx="46" ry="10" fill="#fff" opacity=".85" filter="url(#khSm2)"/>' +
    '<path d="M-10 36 L400 40 L400 60 L-10 60 Z" fill="#5a0a22" opacity=".35" filter="url(#khSm2)"/>' +
    '<path d="M398 -44 Q410 0 398 44" stroke="#6b0c2a" stroke-width="6" fill="none" opacity=".35"/>');
  out += '<path d="' + CR(arm, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  // the hinge waist, a chrome band with the brand line, the LCD and the +/- buttons
  out += '<path d="M372 -55 Q386 0 372 55" stroke="' + INK + '" stroke-width="1.6" fill="none" opacity=".7"/>';
  out += '<rect x="250" y="-6" width="90" height="12" rx="6" fill="#e6e8ea" stroke="' + INK + '" stroke-width="1.3"/><rect x="254" y="-4" width="60" height="3" rx="1.5" fill="#fff" opacity=".9"/>';
  out += '<rect x="432" y="-21" width="98" height="42" rx="7" fill="#1b1c20" stroke="' + INK + '" stroke-width="1.8"/><rect x="436" y="-17" width="90" height="12" rx="4" fill="#fff" opacity=".1"/>' +
    '<text x="481" y="11" text-anchor="middle" style="font:700 25px \'Noto Sans\';fill:#ff5a5a;letter-spacing:1px">' + (o.temp || "230°") + '</text>';
  out += '<circle cx="548" cy="-14" r="6" fill="#f1f2f3" stroke="' + INK + '" stroke-width="1.3"/><circle cx="548" cy="14" r="6" fill="#f1f2f3" stroke="' + INK + '" stroke-width="1.3"/>' +
    '<text x="548" y="-10" text-anchor="middle" style="font:800 10px \'Noto Sans\';fill:' + INK + '">+</text><text x="548" y="18" text-anchor="middle" style="font:800 10px \'Noto Sans\';fill:' + INK + '">–</text>';
  if (o.hot) for (var i = 0; i < 6; i++) { var hx = 30 + i * 55, ph = t * 2 + i; out += line([[hx, -64], [hx + 6 * Math.sin(ph), -84], [hx - 5 * Math.sin(ph), -104], [hx + 4, -122]], "#e8743e", 2.2, ' opacity=".55"'); }
  return place(x, y, s, out + cord(596, 0));
}
function cord(cx, cy) { return '<rect x="' + (cx - 2) + '" y="' + (cy - 11) + '" width="34" height="22" rx="8" fill="#2b2c31" stroke="' + INK + '" stroke-width="1.8"/><rect x="' + cx + '" y="' + (cy - 8) + '" width="28" height="5" rx="2" fill="#fff" opacity=".25"/>' +
  line([[cx + 30, cy], [cx + 80, cy + 10], [cx + 120, cy + 50], [cx + 150, cy + 120]], "#202125", 9) + line([[cx + 30, cy - 2], [cx + 80, cy + 7], [cx + 118, cy + 46]], "#6a6c74", 2, ' opacity=".7"'); }

// ════════ SMOKE: soft white wisps that curl up from a line of sources (the iron's plates), drifting with time ══
function smoke(src, H, o) {
  o = o || {}; var t = now(), out = "", n = o.n || 7;
  for (var i = 0; i < n; i++) { var p = src[i % src.length], ph = t * (.8 + rnd(i) * .5) + i * 1.7, h = H * (.6 + rnd(i * 3) * .5), dx = (o.drift || 40), pts = [];
    for (var k = 0; k <= 8; k++) { var u = k / 8; pts.push([p[0] + Math.sin(u * 5 + ph) * (10 + u * 34) + u * dx, p[1] - u * h]); }
    out += '<path d="' + CR(pts, false) + '" stroke="#fff" stroke-width="' + f(16 + rnd(i) * 14) + '" fill="none" stroke-linecap="round" opacity="' + f((o.op || .55) * (.6 + rnd(i * 7) * .4)) + '" filter="url(#khSm)"/>' +
      '<path d="' + CR(pts, false) + '" stroke="#e9e6e0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55" filter="url(#khSm1)"/>'; }
  return out;
}

// ════════ THE HOOK SCENE (after the keratin-treatment photo): the client from behind in the salon chair, her hair twisted
//  up and held with a red duck-bill clip and a black claw clip, a black cape; one section pulled down to the left, the pink
//  wide-plate iron gliding down it, smoke curling off, a black-gloved hand holding a red tail comb below the iron, the
//  stylist's bare hand on the iron's handle. Panel units (640 × 786). o.k: iron position 0..1 down the section ══
function salonBack(o) {
  o = o || {}; var t = now(), out = "", k = o.k == null ? .3 : o.k;
  // the cape and the shoulders
  var cape = [[90, 786], [120, 640], [200, 590], [290, 570], [380, 566], [470, 580], [560, 630], [620, 786]];
  out += solid(cape, "#26262b", 2.4) + clipTo(cape, '<path d="M200 600 Q240 700 220 786" stroke="#4a4a52" stroke-width="6" fill="none" opacity=".6"/><path d="M470 600 Q450 700 490 786" stroke="#4a4a52" stroke-width="6" fill="none" opacity=".6"/><path d="M290 575 Q300 680 320 786" stroke="#111" stroke-width="5" fill="none" opacity=".5"/><ellipse cx="300" cy="610" rx="120" ry="20" fill="#fff" opacity=".08"/>');
  // the neck and the cape's ribbed collar
  var neck = [[300, 460], [400, 460], [410, 560], [386, 590], [316, 590], [292, 560]];
  out += solid(neck, "#e6b294", 2) + '<rect x="276" y="562" width="152" height="26" rx="12" fill="#1a1a1e" stroke="' + INK + '" stroke-width="2"/>' + Array.from({ length: 18 }, function (_, i) { return line([[282 + i * 8, 566], [282 + i * 8, 584]], "#3a3a40", 2); }).join('');
  // the head from behind: the hair falling straight down the back (already done) under the twisted-up top
  var back = [[262, 300], [250, 380], [262, 470], [300, 540], [350, 560], [410, 540], [448, 470], [458, 380], [446, 300]];
  out += '<path d="' + CR(back, true) + '" fill="#3a2417"/>' + clipTo(back, lock([[355, 300], [355, 420], [355, 560]], 220, 200, 200, { seed: 3, shine: [.1, .25], ragged: .05, sheen: .3 }));
  out += '<path d="' + CR(back, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.2"/>';
  // the twisted-up top (photo ker1): the top section twisted into a rope and wound into a loose bun — three rope wraps,
  //  each a lock of real strands with its own sheen, the twist shown by diagonal ridges
  var top = [[236, 250], [250, 170], [300, 120], [380, 112], [440, 140], [474, 200], [468, 280], [430, 320], [360, 334], [280, 318]];
  out += '<path d="' + CR(top, true) + '" fill="#000" opacity=".25" transform="translate(6 12)" filter="url(#khSm)"/>' + solid(top, "#3a2417", 2.4);
  var wraps = "", cx = 355, cy = 222;
  [[118, 96, 0, 58], [84, 66, 1.4, 48], [50, 38, 2.6, 38]].forEach(function (w, wi) {
    var pts = []; for (var j = 0; j <= 16; j++) { var a = w[2] + j / 16 * 5.4; pts.push([cx + Math.cos(a) * w[0], cy + Math.sin(a) * w[1]]); }
    wraps += lock(pts, w[3], w[3] * .8, 70, { seed: 11 + wi, shine: [.1, .35], base: "#3f2718", sheen: .35 });
    for (var r = 1; r < 16; r++) { var a = w[2] + r / 16 * 5.4, ca = Math.cos(a), sa = Math.sin(a), rx = w[0], ry = w[1], hw = w[3] * .45;
      var p0 = [cx + ca * (rx - hw), cy + sa * (ry - hw)], p1 = [cx + Math.cos(a + .16) * (rx + hw), cy + Math.sin(a + .16) * (ry + hw)];
      wraps += line([p0, p1], "#1e1009", 2.2, ' opacity=".6"') + line([[p0[0] + 3, p0[1] - 2], [p1[0] + 3, p1[1] - 2]], "#c99a6a", 1.2, ' opacity=".35"'); } });
  wraps += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="14" ry="10" fill="#2a170c" filter="url(#khSm1)"/>' + '<ellipse cx="320" cy="160" rx="80" ry="24" fill="#f2d2a8" opacity=".22" filter="url(#khSm)"/>';
  out += clipTo(top, wraps) + '<path d="' + CR(top, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4"/>';
  // fly-aways off the bun
  for (i = 0; i < 9; i++) { var fa = 3.6 + rnd(i * 7) * 2.4; out += line([[cx + Math.cos(fa) * 110, cy + Math.sin(fa) * 88], [cx + Math.cos(fa + .1) * 140, cy + Math.sin(fa + .1) * 112 - 8], [cx + Math.cos(fa + .25) * 150, cy + Math.sin(fa + .25) * 118]], "#5a3a22", 1, ' opacity=".7"'); }
  // a real claw clip (black, glossy): two curved jaws hinged in the middle, long interlocking teeth biting into the bun
  out += G('translate(288 176) rotate(-28)',
    '<path d="M-46 -4 Q-40 -30 0 -32 Q40 -30 46 -4 L40 2 Q0 -16 -40 2 Z" fill="#141417" stroke="' + INK + '" stroke-width="2"/>' +
    Array.from({ length: 7 }, function (_, i) { var x = -36 + i * 12; return '<path d="M' + x + ' 0 Q' + (x - 3) + ' 18 ' + (x + 2) + ' 34 L' + (x + 7) + ' 32 Q' + (x + 5) + ' 16 ' + (x + 8) + ' -2 Z" fill="#1c1c20" stroke="' + INK + '" stroke-width="1.4"/>'; }).join('') +
    '<path d="M-40 -6 Q0 -20 40 -6" stroke="#000" stroke-width="3" fill="none" opacity=".5"/>' +
    '<rect x="-10" y="-30" width="20" height="14" rx="4" fill="#2a2a30" stroke="' + INK + '" stroke-width="1.4"/>' + line([[-6, -23], [6, -23]], "#888", 1.6) +
    '<path d="M-36 -18 Q0 -30 30 -20" stroke="#fff" stroke-width="2.6" opacity=".45" fill="none" stroke-linecap="round"/>');
  // the long red duck-bill clip: two flat steel-backed bills, the lever end raised, a spring hinge
  out += G('translate(392 252) rotate(26)',
    '<path d="M-118 -2 L40 -9 L40 9 L-118 4 Q-124 1 -118 -2 Z" fill="#b51d3a" stroke="' + INK + '" stroke-width="1.6"/>' +
    '<path d="M-116 -8 L44 -14 Q92 -20 104 -8 L104 -2 Q88 -8 44 -4 L-116 -3 Q-122 -6 -116 -8 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/>' +
    line([[-110, -7], [40, -12]], "#ff9fb0", 2, ' opacity=".8"') + Array.from({ length: 9 }, function (_, i) { return line([[-100 + i * 16, -6], [-100 + i * 16, -3]], "#7d1024", 1.2); }).join('') +
    '<circle cx="36" cy="-2" r="7" fill="#c8ccd1" stroke="' + INK + '" stroke-width="1.4"/><path d="M31 -2 Q36 -9 41 -2 Q36 5 31 -2" fill="none" stroke="#666" stroke-width="1.4"/>');
  // the section pulled down-left, the iron on it, smoke, the comb in a gloved hand
  var sec = [[286, 470], [220, 560], [150, 650], [70, 760], [30, 820]];
  var S = spine(sec, 40), ip = S[Math.round(lerp(8, 26, k))], ia = Math.atan2(S[30][1] - S[10][1], S[30][0] - S[10][0]) * 180 / Math.PI;
  out += lock(sec, 70, 130, 220, { seed: 7, shine: [.05, .3], ragged: .12, base: "#3a2417", sheen: .5 });
  var hh = PERSON.handHold({ x0: -27, y0: 128, x1: 27, y1: 250 }, .62, { sleeve: "#e9e2d6" });
  out += G('translate(' + f(ip[0]) + ' ' + f(ip[1]) + ') rotate(' + f(ia - 90) + ')', '<g transform="rotate(-90)">' + hh.back + '</g>' + flatIron(-120, 0, .62, { hot: 1 }) + '<g transform="rotate(-90)">' + hh.front + '</g>');
  out += smoke([[ip[0] - 40, ip[1] - 10], [ip[0], ip[1] - 30], [ip[0] + 30, ip[1] - 50], [ip[0] - 10, ip[1]]], 300, { n: 9, drift: 60 });
  // the tail comb below the iron in a black nitrile glove
  var cp = S[3];
  var gl = PERSON.handHold({ x0: -26, y0: 150, x1: 8, y1: 250 }, .55, { sleeve: "#1d1d22", colors: { skin: "#232328", skinD: "#050506", skinL: "#55565e" } });
  out += G('translate(' + f(cp[0]) + ' ' + f(cp[1]) + ') rotate(' + f(ia - 90) + ') scale(-1 1)', '<g transform="rotate(-90)">' + gl.back + '</g>' + comb(-90, 0, 1) + '<g transform="rotate(-90)">' + gl.front + '</g>');
  return out;
}
// a red tail comb (fine teeth, as in the photos): spine along x, teeth hanging down
function comb(x, y, s) { var out = '<path d="M-40 -8 L190 -8 L190 8 L-40 8 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="2"/>' + line([[-36, -4], [186, -4]], "#ff8a9e", 2, ' opacity=".8"');
  for (var i = 0; i < 46; i++) out += '<path d="M' + (-36 + i * 4.8) + ' 8 L' + (-36 + i * 4.8) + ' 26" stroke="' + RED + '" stroke-width="2.4"/>';
  out += '<path d="M-36 26 L184 26" stroke="' + INK + '" stroke-width="1" opacity=".5"/>' + '<path d="M190 -6 L330 -2 L330 2 L190 6 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="1.6"/>';
  return place(x, y, s, out); }

// ════════ THE BLOW DRYER (outline traced from a flat-lay photo, img/dryer.json): nozzle concentrator on top, the barrel,
//  the rear grille below, the handle out to the right with its switch and cord loop. Matte black with soft highlights.
//  o.air: warm air streaming out of the nozzle ══
var DRY = [[68, 5], [49, 10], [32, 21], [25, 36], [32, 54], [34, 72], [31, 92], [28, 111], [28, 132], [27, 152], [25, 172], [22, 192], [17, 211], [12, 230], [7, 248], [3, 267], [0, 287], [0, 308], [2, 328], [6, 347], [11, 366], [19, 384], [29, 400], [45, 412], [64, 415], [82, 409], [96, 394], [104, 377], [111, 359], [122, 346], [134, 335], [151, 330], [172, 331], [190, 335], [210, 338], [230, 339], [250, 339], [270, 338], [290, 335], [308, 342], [328, 345], [319, 336], [315, 327], [330, 322], [330, 301], [311, 296], [292, 291], [274, 285], [255, 281], [235, 277], [216, 274], [196, 272], [175, 271], [154, 271], [134, 270], [128, 254], [114, 253], [109, 234], [104, 215], [99, 196], [96, 176], [94, 156], [92, 136], [92, 115], [90, 95], [88, 75], [85, 55], [91, 37], [97, 18], [88, 7]];
function blowDryer(x, y, s, rot, o) {
  o = o || {}; var t = now(), out = "";
  out += '<path d="' + CR(DRY, true) + '" fill="#000" opacity=".2" transform="translate(12 14)" filter="url(#khSm)"/>';
  out += '<path d="' + CR(DRY, true) + '" fill="url(#khBlack)"/>' + vol(DRY, 'khs');
  out += clipTo(DRY, '<ellipse cx="40" cy="300" rx="14" ry="80" fill="#fff" opacity=".22" filter="url(#khSm2)"/><rect x="40" y="80" width="10" height="130" rx="5" fill="#fff" opacity=".28" filter="url(#khSm1)"/>' +
    '<path d="M28 58 L92 58" stroke="#000" stroke-width="3" opacity=".6"/><path d="M0 330 Q55 342 112 330" stroke="#000" stroke-width="3" opacity=".55" fill="none"/>' +
    '<path d="M150 300 L310 306" stroke="#fff" stroke-width="5" opacity=".18"/>');
  // the rear grille: slots in the bottom dome; the switch on the handle; the cord loop
  for (var i = 0; i < 7; i++) out += '<path d="M' + (20 + i * 11) + ' 392 L' + (24 + i * 10) + ' 410" stroke="#08090a" stroke-width="4" stroke-linecap="round"/>';
  out += '<rect x="58" y="160" width="14" height="70" rx="7" fill="#2b2c31" stroke="#000" stroke-width="1.2"/><rect x="150" y="262" width="12" height="12" rx="3" fill="#2b2c31" stroke="#000"/>';
  out += '<path d="' + CR(DRY, true) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
  out += line([[330, 312], [370, 320], [400, 360], [420, 430]], "#1d1e22", 8);
  if (o.air) for (i = 0; i < 7; i++) { var ph = (t * 1.4 + i / 7) % 1, x0 = 30 + i * 9; out += line([[x0, -10 - ph * 60], [x0 + Math.sin(i + t * 4) * 8, -60 - ph * 80], [x0 - Math.sin(i + t * 3) * 6, -110 - ph * 100]], i % 2 ? "#e8743e" : "#f2b04a", 3, ' opacity="' + f(.8 * (1 - ph)) + '"'); }
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ') translate(-60 -60)">' + out + '</g>';
}

// ════════ ONE HAIR, big: a shaded fibre along a curve with cuticle scale edges. o.wave 0 straight .. 1 curly,
//  o.frizz: lifted scales and fly-aways, o.split: the tip split and frayed (o.split 0..1), o.coat: a glossy keratin coat,
//  o.dry: dull and cracked. Drawn from x 0 to L along local x. ══
function strand(x, y, s, o) {
  o = o || {}; var L = o.L || 520, R = o.R || 22, wv = o.wave || 0, n = 90, out = "", P = [];
  for (var i = 0; i <= n; i++) { var u = i / n; P.push([u * L, Math.sin(u * Math.PI * (o.turns || 4)) * wv * 46]); }
  var top = [], bot = []; for (i = 0; i <= n; i++) { var a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l, r = R * (o.split && i > n * .82 ? lerp(1, .7, (i - n * .82) / (n * .18)) : 1);
    top.push([P[i][0] + nx * r, P[i][1] + ny * r]); bot.unshift([P[i][0] - nx * r, P[i][1] - ny * r]); }
  var body = top.concat(bot), col = o.dry ? "#9b7a55" : "#6a4426";
  out += '<path d="' + pl(body) + ' Z" fill="#000" opacity=".15" transform="translate(6 10)" filter="url(#khSm)"/>';
  out += '<path d="' + pl(body) + ' Z" fill="' + col + '"/>';
  // cylinder shading: a light line along the top third, a dark line along the bottom
  out += '<path d="' + pl(P.map(function (p, i) { return [lerp(p[0], top[i][0], .45), lerp(p[1], top[i][1], .45)]; })) + '" stroke="' + (o.dry ? "#c9ad86" : "#c49564") + '" stroke-width="' + f(R * .5) + '" fill="none" opacity=".75" filter="url(#khSm2)"/>';
  out += '<path d="' + pl(P.map(function (p, i) { return [lerp(p[0], bot[n - i][0], .6), lerp(p[1], bot[n - i][1], .6)]; })) + '" stroke="#2b170b" stroke-width="' + f(R * .55) + '" fill="none" opacity=".55" filter="url(#khSm2)"/>';
  // the scale edges: little arcs across the fibre, pointing to the tip
  for (i = 2; i < n - (o.split ? 16 : 1); i += 3) { var p = P[i], q = top[i], w = bot[n - i], lift = o.frizz && rnd(i * 3) < o.frizz, d = lift ? 7 : 3;
    out += '<path d="M' + f(q[0]) + ' ' + f(q[1]) + ' Q' + f(p[0] + d) + ' ' + f(p[1]) + ' ' + f(w[0]) + ' ' + f(w[1]) + '" stroke="' + (lift ? INK : "#3b2314") + '" stroke-width="' + (lift ? 1.6 : 1) + '" fill="none" opacity="' + (lift ? .9 : .5) + '"/>';
    if (lift) out += line([[q[0], q[1]], [q[0] + 8, q[1] - 7]], INK, 1.4); }
  if (o.coat) out += '<path d="' + pl(body) + ' Z" fill="none" stroke="#fff4d6" stroke-width="7" opacity=".7"/>' + '<path d="' + pl(P.map(function (p, i) { return [lerp(p[0], top[i][0], .7), lerp(p[1], top[i][1], .7)]; })) + '" stroke="#fff" stroke-width="3" fill="none" opacity=".85"/>';
  if (o.dry) for (i = 6; i < n - 10; i += 9) { var p2 = P[i]; out += line([[p2[0], p2[1] - R * .6], [p2[0] + 6, p2[1] - R * .1], [p2[0] - 2, p2[1] + R * .4]], "#5a3a1e", 1.4, ' opacity=".8"'); }
  out += '<path d="' + pl(body) + ' Z" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  if (o.split) { var e = P[n], sp = o.split; // the frayed end: the fibre splits into 3–5 thinner fibres that fan out
    for (i = 0; i < 5; i++) { var a = (i - 2) * .22 * sp, len = 70 + rnd(i) * 50; var b0 = P[Math.round(n * .82)], vy = (i - 2) * R * .35;
      var fpts = [[b0[0], b0[1] + vy], [b0[0] + len * .5, b0[1] + vy + Math.sin(a) * len * .4], [b0[0] + len * 1.1, b0[1] + vy + Math.sin(a) * len * 1.1]];
      out += line(fpts, INK, 7.5) + line(fpts, i % 2 ? "#8a6a48" : "#a88760", 5); } }
  return place(x, y, s, out);
}

// ════════ CROSS-LINKS: the keratin chains of draw.js (bend 0) with formaldehyde bridges between them — little orange
//  "stitches", each a CH2 bead, locking the chains where they lie. o.fix 0..1 how many are tied ══
function keratinFix(x, y, s, o) {
  o = o || {}; var out = K.keratin(0, 0, 1, o), fx = o.fix == null ? 1 : o.fix, t = now(), st = "";
  for (var c = 0; c < 2; c++) for (var b = 0; b < 9; b++) { if (rnd(b * 7 + c * 31) > fx) continue; var xx = -200 + b * 50 + c * 18 + 12, y1 = (c - 1) * 70 + 14, y2 = c * 70 - 14, m = (y1 + y2) / 2, gl = .5 + .5 * Math.sin(t * 3 + b);
    st += '<circle cx="' + f(xx) + '" cy="' + f(m) + '" r="' + f(13 + gl * 3) + '" fill="#e8743e" opacity=".22"/>' + line([[xx - 7, y1], [xx + 7, y2]], INK, 6) + line([[xx + 7, y1], [xx - 7, y2]], INK, 6) + line([[xx - 7, y1], [xx + 7, y2]], "#e8743e", 3.6) + line([[xx + 7, y1], [xx - 7, y2]], "#e8743e", 3.6) +
      '<circle cx="' + f(xx) + '" cy="' + f(m) + '" r="6" fill="#3d3f46" stroke="' + INK + '" stroke-width="1.2"/><circle cx="' + f(xx - 2) + '" cy="' + f(m - 2) + '" r="2" fill="#fff" opacity=".7"/>'; }
  return place(x, y, s, out + st);
}

// ════════ FORMALDEHYDE, H2C=O, ball and stick: carbon dark grey, oxygen red (double bond), two white hydrogens ══
function molecule(x, y, s, rot) {
  function ball(cx, cy, r, col) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + col + '" stroke="' + INK + '" stroke-width="2"/><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#khBall)"/>'; }
  var out = line([[0, 0], [-34, -26]], "#cfcfcf", 6) + line([[0, 0], [-34, 26]], "#cfcfcf", 6) + line([[0, -6], [44, -6]], "#cfcfcf", 6) + line([[0, 6], [44, 6]], "#cfcfcf", 6);
  out = line([[0, 0], [-34, -26]], INK, 9) + line([[0, 0], [-34, 26]], INK, 9) + line([[0, -6], [44, -6]], INK, 9) + line([[0, 6], [44, 6]], INK, 9) + out;
  out += ball(-36, -27, 11, "#f4f4f2") + ball(-36, 27, 11, "#f4f4f2") + ball(48, 0, 19, "#d8323a") + ball(0, 0, 21, "#3d3f46");
  return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(rot || 0) + ') scale(' + f(s) + ')">' + out + '</g>';
}
// a cloud of formaldehyde gas: molecules drifting up in a haze
function gas(x, y, w, h, n, o) { o = o || {}; var t = now(), out = '<ellipse cx="' + f(x + w / 2) + '" cy="' + f(y + h / 2) + '" rx="' + f(w * .55) + '" ry="' + f(h * .55) + '" fill="url(#khSmoke)" opacity="' + (o.haze == null ? .7 : o.haze) + '"/>';
  for (var i = 0; i < n; i++) { var u = (rnd(i * 3) + t * .05 * (1 + rnd(i))) % 1; out += molecule(x + rnd(i * 7) * w + Math.sin(t + i) * 8, y + h - u * h, (o.s || .45) * (.8 + rnd(i * 5) * .4), rnd(i) * 360); }
  return out; }

// ════════ SCALP IN SECTION (after a hair-structure diagram): the epidermis, the dermis with blood vessels, the fat; three
//  slanting follicles, each with its bulb, papilla fed by a capillary loop and a sebaceous gland; the shafts come out of
//  the skin into the air. o.dead: the shafts above the skin grey-tinted «dead», the bulbs glowing «alive».
//  o.regrow 0..1: the shafts above the skin are straight (treated) with a wavy new part near the scalp ══
function scalpCut(x, y, s, o) {
  o = o || {}; var t = now(), out = "", W = 560;
  var epi = [[0, 300], [W, 300], [W, 330], [0, 330]], der = [[0, 330], [W, 330], [W, 560], [0, 560]], fat = [[0, 560], [W, 560], [W, 660], [0, 660]];
  out += '<rect x="0" y="300" width="' + W + '" height="360" fill="url(#khDerm)" stroke="' + INK + '" stroke-width="2"/>';
  out += '<rect x="0" y="560" width="' + W + '" height="100" fill="#f6dc8e"/>';
  for (var i = 0; i < 26; i++) out += '<circle cx="' + f(14 + (i % 13) * 43 + (i > 12 ? 20 : 0)) + '" cy="' + f(590 + (i > 12 ? 40 : 0)) + '" r="' + f(19 + rnd(i) * 4) + '" fill="#f9e7a8" stroke="#d6b45c" stroke-width="1.4"/>';
  out += '<rect x="0" y="300" width="' + W + '" height="26" fill="url(#khSkin)" stroke="' + INK + '" stroke-width="2"/>' + line([[0, 312], [W, 312]], "#c98a6c", 1.2, ' stroke-dasharray="3 5"');
  // vessels: an artery (red) and a vein (blue) winding through the dermis
  out += line([[0, 520], [120, 500], [260, 530], [400, 505], [W, 525]], "#c2363e", 7) + line([[0, 540], [140, 525], [280, 548], [420, 530], [W, 545]], "#4a6fa8", 7);
  var FOL = [[120, 300], [290, 300], [460, 300]];
  FOL.forEach(function (F, j) {
    var a = .38, bx = F[0] - Math.sin(a) * 210, by = F[1] + Math.cos(a) * 210, dir = [Math.sin(a), -Math.cos(a)];
    var sheath = [[F[0] - 13, F[1]], [bx - 16, by - 18], [bx - 24, by + 6], [bx, by + 28], [bx + 24, by + 6], [bx + 16, by - 18], [F[0] + 13, F[1]]];
    out += solid(sheath, "#e7b8a4", 1.8);
    out += '<ellipse cx="' + f(bx) + '" cy="' + f(by + 4) + '" rx="22" ry="20" fill="#c98a62" stroke="' + INK + '" stroke-width="1.8"/><ellipse cx="' + f(bx) + '" cy="' + f(by + 12) + '" rx="9" ry="9" fill="#d24a52" stroke="' + INK + '" stroke-width="1.3"/>';
    out += line([[bx - 6, by + 22], [bx - 10, by + 50], [bx - 30, by + 70]], "#c2363e", 3) + line([[bx + 6, by + 22], [bx + 12, by + 50], [bx + 30, by + 70]], "#4a6fa8", 3);
    if (o.dead) out += '<circle cx="' + f(bx) + '" cy="' + f(by + 6) + '" r="' + f(34 + 4 * Math.sin(t * 3 + j)) + '" fill="#e8743e" opacity=".22"/>';
    // the sebaceous gland on the follicle's upper side
    var gx = F[0] - Math.sin(a) * 70 + 22, gy = F[1] + Math.cos(a) * 70;
    out += solid([[gx - 6, gy - 14], [gx + 22, gy - 16], [gx + 30, gy], [gx + 20, gy + 16], [gx - 4, gy + 12]], "#f2d27a", 1.5);
    // the shaft inside the follicle
    out += line([[bx, by - 4], [F[0], F[1]]], "#4a2e1c", 10) + line([[bx - 2, by - 4], [F[0] - 2, F[1]]], "#8a6040", 2.4);
    // the shaft in the air: straight or curved; with regrow a wavy root part then the straight treated length
    var pts = [], rg = o.regrow || 0, Lh = 300;
    for (var k = 0; k <= 30; k++) { var u = k / 30, d = u * Lh, wv = (o.curly || (rg && u < rg)) ? Math.sin(d / 16) * 14 * (o.curly ? 1 : 1) : 0;
      pts.push([F[0] + dir[0] * d + Math.cos(a) * wv + u * u * 40, F[1] + dir[1] * d + Math.sin(a) * wv]); }
    var dead = o.dead ? "#6e5a4a" : "#4a2e1c";
    out += line(pts, INK, 12) + line(pts, dead, 9) + line(pts.map(function (p) { return [p[0] - 2, p[1] - 1]; }), "#a07a58", 2.2, ' opacity=".8"');
    if (rg) { var cut = Math.round(rg * 30); out += '<circle cx="' + f(pts[cut][0]) + '" cy="' + f(pts[cut][1]) + '" r="6" fill="#e8743e" stroke="' + INK + '" stroke-width="1.2"/>'; }
  });
  return place(x, y, s, out);
}

// ════════ ROOF TILES («زي قرميد السقف»): rows of curved clay tiles, each row overlapping the one below — the same lay as the
//  cuticle's scales ══
function roof(x, y, s, o) {
  o = o || {}; var out = "";
  out += '<rect x="-80" y="-40" width="620" height="420" fill="#7a3418"/>';
  for (var r = 5; r >= 0; r--) for (var c = -1; c < 7; c++) { var cx = c * 78 + (r % 2) * 39, cy = r * 58 - 20;
    var tile = [[cx - 44, cy], [cx - 40, cy + 70], [cx, cy + 82], [cx + 40, cy + 70], [cx + 44, cy]];
    out += '<path d="M' + f(cx - 44) + ' ' + f(cy) + ' L' + f(cx - 42) + ' ' + f(cy + 66) + ' Q' + f(cx) + ' ' + f(cy + 92) + ' ' + f(cx + 42) + ' ' + f(cy + 66) + ' L' + f(cx + 44) + ' ' + f(cy) + ' Z" fill="url(#khTile)" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M' + f(cx - 40) + ' ' + f(cy + 70) + ' Q' + f(cx) + ' ' + f(cy + 96) + ' ' + f(cx + 40) + ' ' + f(cy + 70) + '" stroke="#5a2410" stroke-width="5" fill="none" opacity=".45" transform="translate(0 6)" filter="url(#khSm2)"/>' +
      line([[cx - 14, cy + 6], [cx - 12, cy + 64]], "#ffd0a8", 3, ' opacity=".55"'); }
  // drawn bottom row last would cover; draw rows top-down so lower rows overlap upper (like scales pointing down)
  return place(x, y, s, out);
}

// ════════ A SALON BOWL OF KERATIN CREAM with the tint brush, and the product bottle. o.label, o.free: the bottle reads
//  «خالي من الفورمالدهيد» ══
function bowl(x, y, s) {
  var out = '<ellipse cx="0" cy="96" rx="150" ry="22" fill="#000" opacity=".18" filter="url(#khSm)"/>';
  var cup = [[-140, 0], [-120, 80], [-60, 104], [60, 104], [120, 80], [140, 0]];
  out += solid(cup, "#2a2b30", 2.4) + '<ellipse cx="0" cy="0" rx="140" ry="32" fill="#1c1d21" stroke="' + INK + '" stroke-width="2.4"/>';
  out += '<ellipse cx="0" cy="4" rx="122" ry="24" fill="#f5efe4" stroke="#c9bfae" stroke-width="1.4"/><path d="M-80 0 Q-30 -14 20 2 Q60 14 96 -2" stroke="#fff" stroke-width="5" fill="none" opacity=".9"/><path d="M-60 12 Q0 20 70 10" stroke="#d6ccba" stroke-width="3" fill="none"/>';
  out += '<path d="M-150 -6 L-196 -12 L-198 8 L-146 10" fill="#2a2b30" stroke="' + INK + '" stroke-width="2"/>';
  // the tint brush resting in the cream: black handle with a pointed tail, white bristles
  out += G('rotate(-24)', '<path d="M-30 -14 L170 -8 L320 -2 L170 6 L-30 12 Z" fill="#1c1d21" stroke="' + INK + '" stroke-width="2"/>' + line([[-20, -8], [200, -4]], "#fff", 2, ' opacity=".35"') +
    '<rect x="-76" y="-18" width="50" height="34" rx="4" fill="#d9dde0" stroke="' + INK + '" stroke-width="1.8"/>' + Array.from({ length: 12 }, function (_, i) { return line([[-76, -16 + i * 3], [-120 - rnd(i) * 8, -14 + i * 3.2]], "#f4f1ea", 2.6); }).join('') +
    '<path d="M-120 -16 L-128 18" stroke="' + INK + '" stroke-width="1" opacity=".4"/>');
  return place(x, y, s, out);
}
function bottle(x, y, s, o) {
  o = o || {}; var out = '<ellipse cx="0" cy="250" rx="90" ry="14" fill="#000" opacity=".18" filter="url(#khSm)"/>';
  var b = [[-62, 250], [-66, 40], [-50, 0], [-26, -16], [26, -16], [50, 0], [66, 40], [62, 250]];
  out += solid(b, o.free ? "#eef3f1" : "#f3ece0", 2.4);
  out += '<rect x="-30" y="-64" width="60" height="50" rx="6" fill="' + (o.free ? "#3f8a74" : "#c9a24a") + '" stroke="' + INK + '" stroke-width="2"/>' + '<rect x="-26" y="-60" width="12" height="42" fill="#fff" opacity=".35"/>' + Array.from({ length: 6 }, function (_, i) { return line([[-30, -56 + i * 7], [30, -56 + i * 7]], INK, .8, ' opacity=".35"'); }).join('');
  out += '<rect x="-56" y="70" width="112" height="150" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/>';
  out += '<text x="0" y="108" text-anchor="middle" style="font:800 22px \'Noto Sans\';fill:#6a3a1a">KERATIN</text><text x="0" y="132" text-anchor="middle" style="font:700 13px \'Noto Sans\';fill:#7a6a5a">SMOOTHING</text>';
  if (o.free) out += '<rect x="-50" y="146" width="100" height="56" rx="5" fill="#3f8a74"/><text x="0" y="168" text-anchor="middle" style="font:800 12px \'Noto Sans\';fill:#fff">FORMALDEHYDE</text><text x="0" y="186" text-anchor="middle" style="font:800 14px \'Noto Sans\';fill:#fff">FREE ✓</text>';
  else out += Array.from({ length: 5 }, function (_, i) { return line([[-44, 150 + i * 12], [44 - rnd(i) * 30, 150 + i * 12]], "#b9ad9c", 3); }).join('');
  out += '<path d="M-60 40 L-58 240" stroke="#fff" stroke-width="8" opacity=".55"/><path d="M52 40 L50 240" stroke="#000" stroke-width="6" opacity=".12"/>';
  return place(x, y, s, out);
}

// ════════ A FABRIC SEAM («زي غرز خياطة»): two pieces of cloth with a running stitch holding them flat ══
function fabric(x, y, s, o) {
  o = o || {}; var out = "", t = now();
  var A = [[0, 0], [520, 0], [520, 150], [0, 150]], B = [[0, 150], [520, 150], [520, 300], [0, 300]];
  out += '<path d="M0 6 L520 0 L524 150 L4 156 Z" fill="#7d9ac0" stroke="' + INK + '" stroke-width="2.2"/><path d="M4 150 L524 146 L520 300 L0 296 Z" fill="#6b88b0" stroke="' + INK + '" stroke-width="2.2"/>';
  var weave = ""; for (var i = 0; i < 52; i++) weave += line([[i * 10, 0], [i * 10 + 4, 300]], "#fff", .8, ' opacity=".18"'); for (i = 0; i < 30; i++) weave += line([[0, i * 10], [520, i * 10 - 4]], "#000", .8, ' opacity=".08"');
  out += clipTo([[0, 6], [520, 0], [524, 300], [0, 296]], weave + '<rect x="0" y="0" width="524" height="60" fill="#fff" opacity=".15"/>');
  out += line([[4, 152], [524, 148]], "#2f4a6e", 3);
  for (i = 0; i < 16; i++) { var xx = 20 + i * 31; out += line([[xx, 136], [xx + 18, 166]], "#f2c94c", 4.6) + line([[xx, 136], [xx + 18, 166]], INK, 1, ' opacity=".4"'); }
  return place(x, y, s, out);
}

// ════════ THE HEALTH-HAZARD PICTOGRAM (GHS08: a red diamond, a bust with a star burst on the chest) ══
function hazard(x, y, s) {
  var out = '<path d="M0 -120 L120 0 L0 120 L-120 0 Z" fill="#fff" stroke="#d01f2b" stroke-width="16" stroke-linejoin="round"/>';
  out += '<circle cx="0" cy="-46" r="20" fill="#111"/><path d="M-50 62 Q-52 -6 0 -18 Q52 -6 50 62 Z" fill="#111"/>';
  var st = []; for (var i = 0; i < 16; i++) { var a = i / 16 * Math.PI * 2, r = i % 2 ? 9 : 22; st.push([Math.cos(a) * r, 22 + Math.sin(a) * r]); }
  out += '<path d="M' + st.map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z" fill="#fff"/>';
  return place(x, y, s, out);
}

// ════════ A SPECIMEN JAR IN FORMALIN (the odd fact): a glass jar with a ground-glass lid, pale yellow liquid, a frog
//  specimen floating, a paper label ══
function jar(x, y, s, o) {
  o = o || {}; var t = now(), out = '<ellipse cx="0" cy="300" rx="150" ry="20" fill="#000" opacity=".2" filter="url(#khSm)"/>';
  var J = [[-130, 296], [-136, 40], [-120, 0], [120, 0], [136, 40], [130, 296]];
  out += '<path d="' + CR(J, true) + '" fill="#eef4f2" opacity=".5"/>';
  out += clipTo(J, '<rect x="-140" y="40" width="280" height="270" fill="url(#khFormalin)"/><path d="M-140 44 Q0 34 140 44" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>');
  // the frog: body, legs folded, eye — pale from the fixative
  var b = 6 * Math.sin(t * 1.2);
  out += G('translate(0 ' + f(170 + b) + ') rotate(-8)', solid([[-60, 0], [-40, -40], [10, -54], [56, -30], [70, 6], [40, 34], [-20, 40]], "#c9d1a2", 2) +
    solid([[30, 20], [90, 40], [110, 80], [70, 70], [40, 50]], "#bfc796", 1.8) + solid([[-40, 24], [-96, 50], [-112, 86], [-70, 72], [-30, 44]], "#bfc796", 1.8) +
    '<circle cx="40" cy="-30" r="10" fill="#f1efe2" stroke="' + INK + '" stroke-width="1.6"/><circle cx="42" cy="-30" r="4" fill="#3a3a30"/>' + line([[-30, -10], [20, -18]], "#a0a878", 2));
  for (var i = 0; i < 8; i++) out += '<circle cx="' + f(-90 + rnd(i) * 180) + '" cy="' + f(280 - ((t * 20 + rnd(i * 3) * 200) % 220)) + '" r="' + f(2 + rnd(i) * 3) + '" fill="#fff" opacity=".6"/>';
  out += '<path d="' + CR(J, true) + '" fill="url(#khGlass)" stroke="' + INK + '" stroke-width="2.4"/>';
  out += solid([[-140, -2], [-140, -40], [-110, -56], [110, -56], [140, -40], [140, -2]], "#dfe7e6", 2.2) + '<ellipse cx="0" cy="-56" rx="60" ry="14" fill="#eef3f2" stroke="' + INK + '" stroke-width="1.8"/>';
  out += '<rect x="-80" y="210" width="160" height="62" rx="4" fill="#f3ead2" stroke="' + INK + '" stroke-width="1.6"/><text x="0" y="238" text-anchor="middle" style="font:800 20px \'Noto Sans\';fill:#2a2016">FORMALIN</text><text x="0" y="260" text-anchor="middle" style="font:700 14px \'Noto Sans\';fill:#6a5a4a">10% formaldehyde</text>';
  return place(x, y, s, out);
}

// ════════ SMALL TIP ICONS for the recap: an open window with air coming in, the iron kept off the scalp (a gap marker),
//  a calendar of months ══
function tip(kind, x, y, s, label, col) {
  var out = '<circle cx="0" cy="0" r="92" fill="#f6efe0" stroke="' + INK + '" stroke-width="2.4"/>';
  if (kind === "window") { out += '<rect x="-56" y="-60" width="112" height="112" rx="4" fill="#bfe0f2" stroke="' + INK + '" stroke-width="2.4"/><path d="M0 -60 V52 M-56 -4 H56" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M-56 -60 L-86 -44 L-86 66 L-56 52 Z" fill="#e6f2f8" stroke="' + INK + '" stroke-width="2"/>' + [0, 1, 2].map(function (i) { return line([[-30 + i * 6, -30 + i * 26], [10 + i * 6, -38 + i * 26], [40 + i * 6, -28 + i * 26]], "#4a6f8a", 3.4); }).join(''); }
  if (kind === "gap") { out += '<path d="M-80 40 Q0 10 80 40 L80 70 L-80 70 Z" fill="#e6b294" stroke="' + INK + '" stroke-width="2"/>' + Array.from({ length: 8 }, function (_, i) { return line([[-60 + i * 17, 30 - (i > 3 ? 4 : 0)], [-64 + i * 17, -70]], "#4a2e1c", 4); }).join('') +
      '<rect x="-70" y="-50" width="140" height="22" rx="6" fill="' + PINKI + '" stroke="' + INK + '" stroke-width="2"/>' + line([[84, -28], [84, 24]], ORANGE, 3) + line([[76, -28], [92, -28]], ORANGE, 3) + line([[76, 24], [92, 24]], ORANGE, 3); }
  if (kind === "cal") { out += '<rect x="-60" y="-56" width="120" height="112" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="2.4"/><rect x="-60" y="-56" width="120" height="28" rx="8" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.4"/>' +
      Array.from({ length: 12 }, function (_, i) { return '<rect x="' + (-50 + (i % 4) * 26) + '" y="' + (-20 + Math.floor(i / 4) * 24) + '" width="20" height="18" rx="3" fill="' + (i < 3 ? "#f2c94c" : "#eee") + '" stroke="#b9ad9c"/>'; }).join(''); }
  out += '<rect x="-96" y="104" width="192" height="40" rx="9" fill="' + (col || INK) + '"/><text x="0" y="131" text-anchor="middle" style="font:800 20px \'Noto Sans Arabic\';fill:#fbf8f1">' + label + '</text>';
  return place(x, y, s, out);
}

function coatCut(x, y, s, o) { o = o || {}; var L = 760, R = 90, t = now();
  var band = [[-L / 2 - 8, -R - 16], [0, -R - 18], [L / 2 + 8, -R - 20], [L / 2 + 12, R + 10], [0, R + 14], [-L / 2 - 8, R + 16]];
  return place(x, y, s, K.cuticle(0, 0, 1, { damage: o.damage || .25 }) + G('', '<path d="' + CR(band, true) + '" fill="#f3d27a" opacity=".38" stroke="#c9a24a" stroke-width="3"/>' +
    '<path d="M' + (-L / 2) + ' ' + (-R - 6) + ' Q0 ' + (-R - 12) + ' ' + (L / 2) + ' ' + (-R - 10) + '" stroke="#fff" stroke-width="8" opacity=".85" fill="none" stroke-linecap="round"/>' +
    '<path d="M' + (-L / 2 + 40) + ' -40 Q0 -48 ' + (L / 2 - 40) + ' -46" stroke="#fff" stroke-width="5" opacity=".5" fill="none" stroke-linecap="round"/>', clampOp(o.k))); }
function clampOp(k) { return k == null ? 1 : clamp(k); }
Object.assign(KH, { coatCut: coatCut, DEFS: KH.DEFS + DEFS2, lock: lock, flatIron: flatIron, smoke: smoke, salonBack: salonBack, comb: comb, blowDryer: blowDryer, strand: strand, keratinFix: keratinFix,
  molecule: molecule, gas: gas, scalpCut: scalpCut, roof: roof, bowl: bowl, bottle: bottle, fabric: fabric, hazard: hazard, jar: jar, tip: tip, spine: spine });
})();
