/* «أفنجرز دومزداي» — the rest of the drawings (people, the multiverse, the phone call, the crib, the teams, the convention
   stage). Same hand and helpers as draw.js; real references in refs/SOURCES.md. */
(function (D) {
var f = D.f, rnd = D.rnd, solid = D.solid, shape = D.shape, poly = D.poly, line = D.line, seg = D.seg, place = D.place, clipTo = D.clipTo,
    glowDot = D.glowDot, ell = D.ell, txt = D.txt, hatchBand = D.hatchBand, rivet = D.rivet, CR = D.CR, P = D.P, G = D.G;
var INK = "#2a2016", RED = "#c2281f", REDD = "#7a1410", GOLD = "#d9a83c", GOLDD = "#94661c";
function now() { return (typeof window !== 'undefined' && window.__t) || 0; }
function lerp(a, b, k) { return a + (b - a) * k; }
function breath(k) { return .5 + .5 * Math.sin(now() * 2 + (k || 0)); }

/* a crowd of ordinary people (shared person kit, everyday clothes), some of them turning to dust from the head down */
var CLOTHES = [["#7f97a6", "#61798a"], ["#d79b8e", "#b57a6e"], ["#c9a77c", "#a5845c"], ["#8a9a5b", "#6c7b44"], ["#e2c290", "#c4a26e"], ["#6f9bb3", "#527d96"], ["#b06a6a", "#8e4f4f"]];
function crowd(floor, s, o) {
  o = o || {}; var out = "", n = o.n || 7, gone = o.gone || [], k = o.k == null ? 1 : o.k;
  for (var i = 0; i < n; i++) {
    var x = 60 + i * (520 / (n - 1)) + (i % 2 ? 14 : -10), cl = CLOTHES[i % CLOTHES.length], fem = i % 3 === 1;
    var p = PERSON.front({ x: x, y: PERSON.frontHipY({ s: s }, floor + (i % 2) * 18), s: s * (i % 2 ? 1.04 : .96), outfit: { base: fem ? "womanCasual" : "casual", colors: { shirt: cl[0], shirtD: cl[1] } },
      breath: breath(i), head: { turn: (rnd(i) - .5) * .6 }, face: { eyes: 1.25, brows: "raised", mouth: gone.indexOf(i) >= 0 ? "o" : "open" },
      arms: [{ rel: [-22, 124], bend: 1, hand: "relaxed" }, { rel: [22, 124], bend: -1, hand: "relaxed" }] });
    if (gone.indexOf(i) >= 0) {
      // dust from the top down: the body fades out above a ragged line, flakes blow away to the right
      var cut = floor - 420 * s + (1 - k) * 420 * s, id = "dust" + i + Math.round(k * 100), edge = [];
      for (var e = 0; e <= 12; e++) edge.push([x - 70 * s + e * 140 * s / 12, cut + (rnd(i * 13 + e) - .5) * 30 * s]);
      out += '<clipPath id="' + id + '"><path d="' + P([[x - 200, floor + 60]].concat(edge).concat([[x + 200, cut], [x + 200, floor + 60]]), true) + '"/></clipPath><g clip-path="url(#' + id + ')">' + p.svg + '</g>';
      out += '<g opacity=".55" clip-path="url(#' + id + 'b)">' + '</g>';
      for (var q = 0; q < 70; q++) { var u = (rnd(i * 31 + q) + now() * .25) % 1, fx = x - 50 * s + rnd(i * 7 + q) * 100 * s + u * 170 * s, fy = cut - rnd(i * 5 + q) * 260 * s * k - u * 60 * s;
        out += '<rect x="' + f(fx) + '" y="' + f(fy) + '" width="' + f(2 + rnd(q) * 4) + '" height="' + f(2 + rnd(q * 3) * 3) + '" fill="' + (q % 3 ? "#6b5640" : cl[0]) + '" opacity="' + f(.8 * (1 - u)) + '" transform="rotate(' + f(rnd(q) * 90) + ' ' + f(fx) + ' ' + f(fy) + ')"/>'; }
    } else out += p.svg;
  }
  return out;
}

/* Thanos's arm: purple skin, the gauntlet snapping (draw.js gauntlet) */
function snapArm(x, y, s) { return place(x, y, s, solid([[-110, 1500], [-96, 360], [100, 360], [130, 1500]], "#8a6aa8", 2.4) + hatchBand([[96, 400], [120, 1400]], 40, .8) + line([[-60, 420], [-56, 1300]], "#c4a8dc", 6, ' opacity=".6"') + line([[10, 500], [20, 900], [0, 1300]], "#6d4f8c", 3, ' opacity=".7"')) + D.gauntlet(x, y + 10 * s, s * .9, { lit: 1, snap: .8 + .2 * Math.sin(now() * 6) }); }

/* ══ The Tesseract (Space stone's cube) in Loki's hand: a glass cube with blue light in it, the inner cube and its
   bright core, light leaking from the edges; Loki on the kit's body in green and black leather with the gold horned
   helmet (img/loki.jpg when it arrives; the horned helmet shape from the Pexels cosplay photo). ══ */
function tesseract(cx, cy, r, t) {
  var a = t * .6, out = glowDot(cx, cy, r * 3.2, 'dsglowb', .85), pts = [];
  // a cube in three-quarter view, slowly turning
  function V(x, y, z) { var ca = Math.cos(a), sa = Math.sin(a), X = x * ca - z * sa, Z = x * sa + z * ca, Y = y * .94 - Z * .32; return [cx + X * r, cy + Y * r]; }
  var c = [V(-1, -1, -1), V(1, -1, -1), V(1, 1, -1), V(-1, 1, -1), V(-1, -1, 1), V(1, -1, 1), V(1, 1, 1), V(-1, 1, 1)];
  var faces = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]];
  faces.forEach(function (fc, i) { out += '<path d="' + P(fc.map(function (k) { return c[k]; }), true) + '" fill="' + (i < 2 ? "#3aa0ff" : "#1f6fd1") + '" opacity=".28" stroke="#dff4ff" stroke-width="2"/>'; });
  var ci = [V(-.45, -.45, -.45), V(.45, -.45, -.45), V(.45, .45, -.45), V(-.45, .45, -.45), V(-.45, -.45, .45), V(.45, -.45, .45), V(.45, .45, .45), V(-.45, .45, .45)];
  [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(function (e) { out += seg([ci[e[0]], ci[e[1]]], "#bfe6ff", 1.6, ' opacity=".9"'); });
  out += glowDot(cx, cy, r * .9, 'dsglow', 1);
  [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(function (e) { out += seg([c[e[0]], c[e[1]]], "#0b2a55", 2.4) + seg([c[e[0]], c[e[1]]], "#f2fbff", 1, ' opacity=".8"'); });
  return out;
}
function lokiHelmet(cx, cy, s) { // gold band over the brow, two long horns curving back and up
  var horn = [[-30, -6], [-60, -40], [-74, -100], [-62, -170], [-44, -200], [-50, -150], [-48, -90], [-28, -40], [-14, -14]];
  var hornR = horn.map(function (p) { return [-p[0], p[1]]; }).reverse();
  var band = [[-64, 4], [-40, -30], [0, -40], [40, -30], [64, 4], [50, 22], [0, 6], [-50, 22]];
  return place(cx, cy, s, solid(horn, "url(#dsgoldv)", 2.2) + solid(hornR, "url(#dsgoldv)", 2.2) + line([[-56, -60], [-66, -120]], "#fff3c4", 3, ' opacity=".7"') + line([[56, -60], [66, -120]], "#fff3c4", 3, ' opacity=".7"') +
    solid(band, "url(#dsgold)", 2.2) + seg([[0, -40], [0, 6]], GOLDD, 1.4) + seg([[-36, -24], [-14, -6]], GOLDD, 1.2) + seg([[36, -24], [14, -6]], GOLDD, 1.2));
}
function loki(x, floor, s, o) {
  o = o || {}; var t = now();
  var p = PERSON.front({ x: x, y: PERSON.frontHipY({ s: s }, floor), s: s, outfit: { top: "shirt", feet: "boots", colors: { shirt: "#2e5a36", shirtD: "#1c3a22", pants: "#1b1d1f", pantsD: "#0c0d0e", hair: "#16100c" } },
    breath: breath(), head: { tilt: -4, turn: .2 }, face: { brows: "angry", mouth: "smile", look: [.6, -.2] },
    arms: [{ rel: [-30, 70], bend: 1, hand: "relaxed" }, { rel: [70, -60], bend: -1, hand: "open", palm: true }] });
  var J = p.joints, out = "";
  // long black-green coat flaps behind the legs
  out += solid([[x - 44 * s, floor - 210 * s], [x - 8 * s, floor - 200 * s], [x - 30 * s, floor - 40 * s], [x - 70 * s, floor - 50 * s]], "#1c3a22", 2) + solid([[x + 44 * s, floor - 210 * s], [x + 8 * s, floor - 200 * s], [x + 30 * s, floor - 40 * s], [x + 70 * s, floor - 50 * s]], "#1c3a22", 2);
  out += p.svg + lokiHelmet(J.head[0], J.head[1] - 24 * s, .42 * s);
  // gold chest plates over the shirt
  out += solid([[J.sh[0][0] + 8 * s, J.sh[0][1] + 6 * s], [J.sh[1][0] - 8 * s, J.sh[1][1] + 6 * s], [J.sh[1][0] - 20 * s, J.sh[1][1] + 34 * s], [J.sh[0][0] + 20 * s, J.sh[0][1] + 34 * s]], "url(#dsgold)", 1.6, null, true);
  out += tesseract(J.wr[1][0] + 4 * s, J.wr[1][1] - 34 * s, 22 * s, t);
  return out;
}

/* ══ The Sacred Timeline cracking into branches: one golden line of light that splits and splits again, each branch tip a
   small bubble world. ══ */
function timelineTree(cx, base, t, k) {
  var out = "", tips = [];
  function br(x, y, a, L, d) { if (d > 5 || L < 10) { tips.push([x, y, d]); return; }
    var x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L, w = 9 - d * 1.3;
    out += seg([[x, y], [x2, y2]], "#ffcf6a", w + 8, ' opacity=".25" filter="url(#dssoft)"') + seg([[x, y], [x2, y2]], "#ffe9a8", w) + seg([[x, y], [x2, y2]], "#fff", Math.max(1, w * .3));
    if (d < 1) { br(x2, y2, a, L * .8, d + 1); return; }
    var sp = .42 + rnd(d * 7 + x) * .2; br(x2, y2, a - sp, L * .78, d + 1); br(x2, y2, a + sp, L * .78, d + 1); }
  br(cx, base, -Math.PI / 2, 150, 0);
  tips.forEach(function (p, i) { var hue = ["#5aa7ff", "#ff7a59", "#8ce06a", "#c48aff", "#ffd15a", "#5fe0d0"][i % 6]; out += glowDot(p[0], p[1], 30, 'dsglowb', .5) + ell(p[0], p[1], 12, 12, hue, 1.6) + ell(p[0], p[1], 12, 12, "url(#dsgem)", 0); });
  out += glowDot(cx, base - 150, 60, 'dsglowo', .7) + seg([[cx - 14, base - 170], [cx + 6, base - 150], [cx - 8, base - 128], [cx + 10, base - 110]], "#fff", 2.4);
  return out;
}

/* ══ The mirror: a gilt oval mirror (real carved frame), the glass cracked from one blow, each shard showing a different
   world (a planet lit from another side, another sky). ══ */
function mirror(cx, cy, s) {
  var out = "", R = [150, 210];
  out += ell(cx, cy, R[0] + 36, R[1] + 36, "url(#dsbronze)", 2.6) + ell(cx, cy, R[0] + 20, R[1] + 20, "none", 1.6);
  for (var i = 0; i < 28; i++) { var a = i / 28 * 6.283; out += ell(cx + Math.cos(a) * (R[0] + 28), cy + Math.sin(a) * (R[1] + 28), 7, 7, "url(#dsgold)", 1.2); }
  out += hatchBand([[cx + 150, cy - 160], [cx + 186, cy], [cx + 150, cy + 170]], 18, .8);
  var hit = [cx + 20, cy - 30], spokes = [];
  for (var j = 0; j < 9; j++) spokes.push(j / 9 * 6.283 + rnd(j) * .4);
  var glass = "";
  spokes.forEach(function (a, j) { var b = spokes[(j + 1) % 9] + (j === 8 ? 6.283 : 0), pts = [hit];
    for (var u = 0; u <= 6; u++) { var aa = lerp(a, b, u / 6); pts.push([cx + Math.cos(aa) * R[0] * 1.3, cy + Math.sin(aa) * R[1] * 1.3]); }
    var sky = ["#2b4f8a", "#7a3b5a", "#2f6b5a", "#6b4a2a", "#3a2a6a", "#1f5a7a", "#7a5a2a", "#4a6a2a", "#5a2a3a"][j], pl = ["#5aa7ff", "#ff9a59", "#8ce06a", "#e0b070", "#c48aff", "#5fe0d0", "#ffd15a", "#a0d070", "#ff6a8a"][j];
    var mx = lerp(hit[0], cx + Math.cos((a + b) / 2) * R[0], .62), my = lerp(hit[1], cy + Math.sin((a + b) / 2) * R[1], .62);
    glass += clipTo(pts, '<rect x="' + (cx - 300) + '" y="' + (cy - 300) + '" width="600" height="600" fill="' + sky + '"/>' + ell(mx, my, 34, 34, pl, 1.6) + ell(mx, my, 34, 34, "url(#dsgem)", 0) + ell(mx, my, 54, 12, "none", 1.4, ' stroke="#fff" opacity=".5"'), true);
    glass += seg([hit, pts[1]], "#fff", 2.2) + seg([hit, pts[1]], INK, .8);
  });
  out += '<clipPath id="mirclip"><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + R[0] + '" ry="' + R[1] + '"/></clipPath><g clip-path="url(#mirclip)">' + glass +
    [0, 1, 2].map(function (i) { return '<ellipse cx="' + f(hit[0]) + '" cy="' + f(hit[1]) + '" rx="' + (20 + i * 26) + '" ry="' + (18 + i * 24) + '" fill="none" stroke="#fff" stroke-width="1.4" opacity=".7" stroke-dasharray="' + (9 + i * 4) + ' ' + (6 + i * 3) + '"/>'; }).join("") +
    '<path d="M' + (cx - 120) + ' ' + (cy - 160) + ' L' + (cx - 60) + ' ' + (cy - 200) + ' L' + (cx - 150) + ' ' + (cy + 40) + ' Z" fill="#fff" opacity=".12"/></g>';
  out += ell(cx, cy, R[0], R[1], "none", 2.4);
  return place(0, 0, 1, out);
}

/* ══ A universe: a bubble of space with a spiral galaxy, its arms of stars and the bright bulge; two of them crashing. ══ */
function universe(cx, cy, r, hue, t, o) {
  o = o || {}; var out = "", id = "u" + Math.round(cx) + "_" + Math.round(cy);
  out += '<defs><radialGradient id="' + id + '" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="' + hue[0] + '"/><stop offset=".6" stop-color="' + hue[1] + '"/><stop offset="1" stop-color="#0a0818"/></radialGradient></defs>';
  out += glowDot(cx, cy, r * 1.5, o.glow || 'dsglowb', .45) + ell(cx, cy, r, r, "url(#" + id + ")", 2.4);
  var st = "";
  for (var arm = 0; arm < 2; arm++) for (var i = 0; i < 60; i++) { var u = i / 60, a = arm * Math.PI + u * 5 + t * .3, rr = u * r * .8, x = cx + Math.cos(a) * rr + (rnd(i + arm * 70) - .5) * 10, y = cy + Math.sin(a) * rr * .55 + (rnd(i * 3 + arm) - .5) * 8;
    st += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(.8 + rnd(i) * 1.8) + '" fill="#fff" opacity="' + f(.4 + rnd(i * 7) * .6) + '"/>'; }
  out += clipTo([[cx - r, cy - r], [cx + r, cy - r], [cx + r, cy + r], [cx - r, cy + r]], st, true) + glowDot(cx, cy, r * .35, 'dsglow', .9);
  out += ell(cx, cy, r, r, "url(#dsgem)", 0) + '<path d="' + CR([[cx - r * .7, cy - r * .5], [cx - r * .2, cy - r * .85], [cx + r * .3, cy - r * .8]], false) + '" stroke="#fff" stroke-width="3" fill="none" opacity=".55"/>';
  if (o.crack) for (var c = 0; c < 6; c++) { var a0 = (o.crack + c) * 1.05, pts = [[cx + Math.cos(o.side) * r * .9, cy + Math.sin(o.side) * r * .2]]; for (var q = 1; q < 5; q++) pts.push([pts[0][0] - Math.cos(o.side) * q * r * .22 + Math.cos(a0) * q * 12, pts[0][1] + Math.sin(a0) * q * r * .2]); out += seg(pts, "#fff", 2.2, ' opacity=".85"'); }
  return out;
}
function collide(cx, cy, k, t) { var gap = lerp(260, 168, k), out = "";
  out += universe(cx - gap / 2 - 10, cy, 120, ["#9ad0ff", "#2f62c8"], t, { crack: k > .8 ? 1 : 0, side: 0 }) + universe(cx + gap / 2 + 10, cy, 120, ["#ffd09a", "#d0662f"], t, { glow: 'dsglowo', crack: k > .8 ? 2 : 0, side: Math.PI });
  if (k > .7) { out += glowDot(cx, cy, 190, 'dsglow', .9) + glowDot(cx, cy, 120, 'dsglowo', .7); for (var i = 0; i < 24; i++) { var a = rnd(i) * 6.283, r = 60 + rnd(i * 3) * 200, s = 6 + rnd(i * 5) * 16;
    out += '<rect x="' + f(cx + Math.cos(a) * r) + '" y="' + f(cy + Math.sin(a) * r) + '" width="' + f(s) + '" height="' + f(s) + '" fill="' + (i % 2 ? "#5aa7ff" : "#ff9a59") + '" stroke="' + INK + '" stroke-width="1.2" transform="rotate(' + f(a * 57) + ' ' + f(cx + Math.cos(a) * r) + ' ' + f(cy + Math.sin(a) * r) + ')"/>'; } }
  return out; }
function stars(n, seed) { var o = ""; for (var i = 0; i < n; i++) o += '<circle cx="' + f(rnd(seed + i) * 640) + '" cy="' + f(rnd(seed + i * 3.3) * 786) + '" r="' + f(.6 + rnd(seed + i * 7) * 1.6) + '" fill="#fff" opacity="' + f(.3 + rnd(seed + i * 9) * .6) + '"/>'; return o; }

/* ══ The clapperboard (a real slate: striped hinged clapper, the chalk fields PROD / SCENE / TAKE) with the old title,
   a red rubber stamp across it, and the empty director's chair with the name back. ══ */
function clapper(cx, cy, s, o) {
  o = o || {}; var k = o.stamp == null ? 1 : o.stamp, out = "";
  var body = [[-190, -40], [190, -40], [190, 190], [-190, 190]];
  out += solid(body, "#1f2124", 2.6, null, true) + hatchBand([[180, -30], [180, 180]], 20, .8);
  // the clapper arm, raised, with its stripes
  var arm = [[-196, -52], [186, -120], [196, -92], [-186, -24]];
  out += solid(arm, "#f2f0ea", 2.4, null, true) + clipTo(arm, [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var x = -190 + i * 56; return '<path d="M' + x + ' -140 l40 0 l-40 140 l-40 0 Z" fill="#1f2124"/>'; }).join(""), true);
  var bar = [[-190, -40], [190, -40], [190, -6], [-190, -6]];
  out += solid(bar, "#f2f0ea", 2.2, null, true) + clipTo(bar, [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var x = -170 + i * 56; return '<path d="M' + x + ' -40 l40 0 l-30 34 l-40 0 Z" fill="#1f2124"/>'; }).join(""), true);
  out += rivet(-182, -30, 6);
  // chalk fields
  out += seg([[-180, 40], [180, 40]], "#cfcfcf", 1.4) + seg([[-180, 110], [180, 110]], "#cfcfcf", 1.4) + seg([[-60, 110], [-60, 180]], "#cfcfcf", 1.4) + seg([[60, 110], [60, 180]], "#cfcfcf", 1.4);
  out += txt(-170, 30, "PROD.", 13, "#cfcfcf", 700, "start", "'Noto Sans'") + txt(-170, 128, "SCENE", 12, "#cfcfcf", 700, "start", "'Noto Sans'") + txt(-50, 128, "TAKE", 12, "#cfcfcf", 700, "start", "'Noto Sans'") + txt(70, 128, "DATE", 12, "#cfcfcf", 700, "start", "'Noto Sans'");
  out += txt(0, 84, "THE KANG DYNASTY", 30, "#f4f2ea", 800, "middle", "'Noto Sans'") + txt(-120, 166, "1", 30, "#f4f2ea", 700, "middle", "'Noto Sans'") + txt(0, 166, "3", 30, "#f4f2ea", 700) + txt(120, 166, "2023", 24, "#f4f2ea", 700, "middle", "'Noto Sans'");
  if (k > 0) out += G('translate(70 150) rotate(-12) scale(' + f(lerp(1.6, 1, k)) + ')', '<rect x="-150" y="-44" width="300" height="88" rx="10" fill="none" stroke="#d7262c" stroke-width="8"/><rect x="-138" y="-32" width="276" height="64" rx="6" fill="none" stroke="#d7262c" stroke-width="2.4"/>' + txt(0, 20, "اترفد", 52, "#d7262c", 900), k);
  return place(cx, cy, s, out, o.rot || 0);
}
function directorChair(cx, floor, s, o) { o = o || {}; var out = "";
  out += seg([[-70, 0], [60, -190]], "#7a4b26", 8) + seg([[70, 0], [-60, -190]], "#7a4b26", 8) + seg([[-70, -190], [-70, -330]], "#7a4b26", 8) + seg([[70, -190], [70, -330]], "#7a4b26", 8);
  out += solid([[-74, -200], [74, -200], [74, -176], [-74, -176]], "#2a2c30", 2, null, true);
  out += solid([[-76, -330], [76, -330], [76, -268], [-76, -268]], "#2a2c30", 2.2, null, true) + txt(0, -290, o.name || "KANG", 26, "#f4f2ea", 800, "middle", "'Noto Sans'");
  out += seg([[-84, -200], [-84, -240], [84, -240], [84, -200]], "#7a4b26", 7);
  if (o.torn) out += poly([[20, -330], [76, -330], [76, -270], [46, -300]], "#eee5d0", 1.4);
  return place(cx, floor, s, out); }

/* ══ The phone ringing in a hand (kit's handHold): incoming call screen, caller's initials, name, green and red buttons,
   the green one pulsing; ripples of the ring around the phone. ══ */
function callPhone(cx, cy, s, o) { o = o || {}; var t = now(), out = "";
  var w = 260, h = 520, x0 = cx - w / 2, y0 = cy - h / 2;
  for (var i = 0; i < 3; i++) { var u = (t * .7 + i / 3) % 1; out += '<rect x="' + f(x0 - 20 - u * 60) + '" y="' + f(y0 - 20 - u * 60) + '" width="' + f(w + 40 + u * 120) + '" height="' + f(h + 40 + u * 120) + '" rx="' + f(50 + u * 40) + '" fill="none" stroke="#5fd17a" stroke-width="3" opacity="' + f(.6 * (1 - u)) + '"/>'; }
  out += '<rect x="' + f(x0) + '" y="' + f(y0) + '" width="' + w + '" height="' + h + '" rx="38" fill="#1b1d22" stroke="' + INK + '" stroke-width="2.6"/>';
  out += '<rect x="' + f(x0 + 10) + '" y="' + f(y0 + 10) + '" width="' + (w - 20) + '" height="' + (h - 20) + '" rx="30" fill="url(#dsglass)"/>';
  out += '<rect x="' + f(cx - 40) + '" y="' + f(y0 + 20) + '" width="80" height="22" rx="11" fill="#000"/>';
  out += txt(cx, y0 + 100, "مكالمة واردة…", 20, "#c9ced6", 700);
  out += ell(cx, y0 + 190, 58, 58, "#b3261e", 2) + ell(cx, y0 + 190, 58, 58, "url(#dsgem)", 0) + txt(cx, y0 + 204, "RDJ", 32, "#fff", 900, "middle", "'Noto Sans'");
  out += txt(cx, y0 + 290, "Robert", 26, "#fff", 800, "middle", "'Noto Sans'") + txt(cx, y0 + 324, "Downey Jr.", 26, "#fff", 800, "middle", "'Noto Sans'") + txt(cx, y0 + 356, "روبرت داوني جونيور", 18, "#c9ced6", 700);
  var pk = .5 + .5 * Math.sin(t * 6);
  out += ell(cx - 66, y0 + 440, 32, 32, "#e0453a", 2) + seg([[cx - 80, y0 + 444], [cx - 52, y0 + 444]], "#fff", 5);
  out += glowDot(cx + 66, y0 + 440, 60 + 14 * pk, 'dsglowg', .7) + ell(cx + 66, y0 + 440, 32, 32, "#3fbf5a", 2) + '<path d="M' + f(cx + 52) + ' ' + f(y0 + 430) + ' q4 18 22 26 l8 -6 l8 8 q-10 12 -26 2 q-20 -14 -22 -34 z" fill="#fff"/>';
  out += '<path d="M' + f(x0 + 20) + ' ' + f(y0 + 30) + ' L' + f(x0 + 90) + ' ' + f(y0 + 30) + ' L' + f(x0 + 20) + ' ' + f(y0 + 300) + ' Z" fill="#fff" opacity=".06"/>';
  return out; }

/* ══ Doom, full figure on the kit's body: plate armour (img/armor_plates.jpg: pauldrons, the gorget, banded cuisses and
   greaves, steel gauntlets), the green tunic and the long green hooded cloak (img/green_cloak.jpg), the mask in the hood.
   His castle behind, green lightning. ══ */
function doomFull(x, floor, s, o) {
  o = o || {}; var t = now();
  var p = PERSON.front({ x: x, y: PERSON.frontHipY({ s: s }, floor), s: s, outfit: { base: "steel", colors: { skin: "#9aa3a4", skinD: "#5d6566" } },
    breath: breath(), head: { tilt: 0 }, face: { eyes: .4, brows: "angry", mouth: "neutral" }, arms: o.arms || [{ rel: [-46, 120], bend: 1, hand: "fist" }, { rel: [46, 120], bend: -1, hand: "fist" }] });
  var J = p.joints, hx = J.head[0], hy = J.head[1], out = "";
  // cloak behind the body: from the shoulders to the floor, folds
  var cl = [[hx - 70 * s, hy + 10 * s], [hx + 70 * s, hy + 10 * s], [x + 150 * s, floor - 10 * s], [x + 60 * s, floor + 6 * s], [x - 60 * s, floor + 6 * s], [x - 150 * s, floor - 10 * s]];
  out += solid(cl, "url(#dscloak)", 2.6) + hatchBand([[x + 80 * s, hy + 60 * s], [x + 140 * s, floor - 20 * s]], 26 * s, .8);
  for (var i = -2; i <= 2; i++) out += line([[x + i * 24 * s, hy + 80 * s], [x + i * 44 * s, floor - 10 * s]], i % 2 ? "#5f9b5e" : "#173d20", 2.2 * s, ' opacity=".7"');
  out += p.svg;
  // the green tunic over the armour, belt with its buckle
  var hip = [lerp(J.hip[0][0], J.hip[1][0], .5), J.hip[0][1]];
  out += solid([[J.sh[0][0] + 6 * s, J.sh[0][1] + 10 * s], [J.sh[1][0] - 6 * s, J.sh[1][1] + 10 * s], [hip[0] + 46 * s, hip[1] + 70 * s], [hip[0] - 46 * s, hip[1] + 70 * s]], "url(#dscloakv)", 2, null, true);
  out += solid([[hip[0] - 44 * s, hip[1] - 14 * s], [hip[0] + 44 * s, hip[1] - 14 * s], [hip[0] + 44 * s, hip[1] - 2 * s], [hip[0] - 44 * s, hip[1] - 2 * s]], "#3a2a1c", 1.4, null, true) + rivet(hip[0], hip[1] - 8 * s, 6 * s);
  // pauldrons, banded
  [0, 1].forEach(function (i) { var sh = J.sh[i], sd = i ? 1 : -1; var pd = [[sh[0] - 26 * s, sh[1] - 12 * s], [sh[0] + 26 * s, sh[1] - 12 * s], [sh[0] + 30 * s * 1, sh[1] + 20 * s], [sh[0] - 30 * s, sh[1] + 20 * s]];
    out += place(sh[0], sh[1], s, solid([[-34, -16], [0, -28], [34, -16], [40, 18], [0, 10], [-40, 18]], "url(#dssteel)", 2) + line([[-34, 0], [0, -10], [34, 0]], "#2a2f30", 1.4) + rivet(sd * 22, -10, 3.6)); });
  // gorget around the neck
  out += place(hx, hy + 56 * s, s, solid([[-40, -8], [40, -8], [46, 14], [-46, 14]], "url(#dssteel)", 1.8, null, true) + seg([[-40, 3], [40, 3]], "#2a2f30", 1.2));
  // hood and mask over the head
  out += D.doomMask(hx, hy + 4 * s, .17 * s, { glow: 1 });
  if (o.lightning) out += place(hx, hy, 1, D.bolts(t, 21, 320 * s));
  return out;
}
function castle(base, col) { // Latveria: stone keep and towers with crenellations, small lit windows
  col = col || "#22301f"; var out = "";
  [[60, 170, 300], [170, 120, 380], [300, 200, 420], [470, 130, 360], [580, 150, 280]].forEach(function (q, i) { var x = q[0], w = q[1] * .5, h = q[2];
    out += '<rect x="' + (x - w / 2) + '" y="' + (base - h) + '" width="' + w + '" height="' + h + '" fill="' + col + '" stroke="#0b120a" stroke-width="2"/>';
    for (var c = 0; c < 5; c++) out += '<rect x="' + f(x - w / 2 + c * w / 4.5) + '" y="' + (base - h - 14) + '" width="' + f(w / 9) + '" height="14" fill="' + col + '" stroke="#0b120a" stroke-width="1.5"/>';
    for (var r = 0; r < 3; r++) out += '<rect x="' + f(x - 5) + '" y="' + (base - h + 40 + r * 70) + '" width="10" height="20" rx="5" fill="#b8f5a0" opacity="' + (.5 + rnd(i + r) * .4) + '"/>'; });
  return out; }

/* ══ A wooden crib (img/crib.jpg): rails and spindles, the corner posts with turned tops, a blanket with the «4» on it;
   Doom's steel gauntlet on the rail and his hooded shadow up the wall. ══ */
function crib(cx, floor, s, o) { o = o || {}; var out = "", W = 260, H = 200;
  out += ell(0, 6, W + 30, 16, INK, 0, ' opacity=".2" filter="url(#dssoft)"');
  // back rail and spindles
  out += solid([[-W, -H], [W, -H], [W, -H + 16], [-W, -H + 16]], "url(#dswood)", 2, null, true);
  for (var i = -11; i <= 11; i++) out += solid([[i * 21 - 4, -H + 16], [i * 21 + 4, -H + 16], [i * 21 + 4, -40], [i * 21 - 4, -40]], "url(#dswood)", 1.4, null, true);
  // mattress and blanket with the 4
  out += solid([[-W + 10, -70], [W - 10, -70], [W - 10, -30], [-W + 10, -30]], "#f4f2ea", 2, null, true);
  out += shape([[-120, -96], [60, -104], [150, -80], [140, -50], [-130, -44]], "#4a78c4", 2.2) + hatchBand([[100, -90], [140, -56]], 14, .7) + ell(10, -74, 22, 18, "#f4f2ea", 1.6) + txt(10, -64, "4", 26, "#4a78c4", 900, "middle", "'Noto Sans'");
  // front rail, posts with turned tops
  out += solid([[-W, -60], [W, -60], [W, -40], [-W, -40]], "url(#dswood)", 2, null, true) + solid([[-W, -10], [W, -10], [W, 6], [-W, 6]], "url(#dswood)", 2, null, true);
  [-1, 1].forEach(function (sd) { out += solid([[sd * W - 12, -H - 20], [sd * W + 12, -H - 20], [sd * W + 12, 10], [sd * W - 12, 10]], "url(#dswood)", 2, null, true) + ell(sd * W, -H - 30, 16, 14, "url(#dswood)", 2); });
  out = place(cx, floor, s, out);
  return out; }
function steelHand(x, y, s, rot) { // an armoured hand gripping a rail: back plate, banded fingers, knuckle studs
  var out = solid([[-40, -50], [40, -50], [50, 10], [-46, 14]], "url(#dssteel)", 2) + seg([[-36, -30], [42, -30]], "#2a2f30", 1.4);
  for (var i = 0; i < 4; i++) out += solid([[-44 + i * 24, 6], [-24 + i * 24, 6], [-22 + i * 24, 46], [-42 + i * 24, 46]], "url(#dssteelv)", 1.6, null, true) + seg([[-42 + i * 24, 24], [-24 + i * 24, 24]], "#2a2f30", 1.2) + rivet(-34 + i * 24, 10, 3);
  out += solid([[-60, -40], [-40, -50], [-36, 10], [-62, 20]], "url(#dssteelv)", 1.8);
  out += solid([[-50, -90], [50, -90], [40, -50], [-40, -50]], "url(#dscloakv)", 2, null, true);
  return place(x, y, s, out, rot || 0); }

/* ══ Emblems of the teams, on real objects: Captain America's round shield (concentric red-white-blue rings and the star,
   dents and scratches from img/capshield_cosplay.jpg), the Fantastic Four's «4» in its ring, the X-Men's X in its circle,
   the Avengers' A. ══ */
function capShield(cx, cy, r, t) { var out = glowDot(cx, cy, r * 1.5, 'dsglow', .25);
  [[1, "#c2281f"], [.8, "#f2f0ea"], [.6, "#c2281f"], [.4, "#2a55a8"]].forEach(function (q) { out += ell(cx, cy, r * q[0], r * q[0], q[1], 2.2); });
  var st = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = (i % 2 ? .16 : .38) * r; st.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
  out += poly(st, "#f2f0ea", 1.8) + ell(cx, cy, r, r, "url(#dsgem)", 0) + ell(cx, cy, r, r, "url(#dsv)", 0) + D.scratches(51, 30, [cx - r, cy - r, cx + r, cy + r], "#fff", .5);
  out += '<path d="' + CR([[cx - r * .8, cy - r * .4], [cx - r * .5, cy - r * .8], [cx, cy - r * .95]], false) + '" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/>';
  return out; }
function badge(cx, cy, r, kind) { var out = ell(cx, cy, r, r, kind === "x" ? "#1d1f24" : kind === "4" ? "#f2f0ea" : "#f2f0ea", 2.4) + ell(cx, cy, r * .86, r * .86, "none", 1.6);
  if (kind === "4") out += ell(cx, cy, r * .78, r * .78, "#2a55a8", 0) + txt(cx, cy + r * .36, "4", r * 1.1, "#f2f0ea", 900, "middle", "'Noto Sans'");
  if (kind === "x") out += ell(cx, cy, r * .78, r * .78, "#e3b72a", 0) + seg([[cx - r * .5, cy - r * .62], [cx + r * .5, cy + r * .62]], "#1d1f24", r * .26) + seg([[cx + r * .5, cy - r * .62], [cx - r * .5, cy + r * .62]], "#1d1f24", r * .26);
  if (kind === "a") out += seg([[cx - r * .42, cy + r * .58], [cx, cy - r * .62], [cx + r * .3, cy + r * .2]], "#1d1f24", r * .18) + seg([[cx - r * .26, cy + r * .14], [cx + r * .56, cy + r * .14]], "#1d1f24", r * .14) + ell(cx, cy, r * .86, r * .86, "none", 0, ' stroke="#1d1f24" stroke-width="' + f(r * .1) + '"');
  return out + ell(cx, cy, r, r, "url(#dsgem)", 0) + ell(cx, cy, r, r, "url(#dsv)", 0); }

/* ══ The convention stage (Hall H, July 2024): the dark hall full of heads from behind with phones up (img/hall_audience.jpg),
   the stage with its spotlights, robed figures in Doom masks, the one in the middle lifting his mask off, back to us. ══ */
function stage(o) { o = o || {}; var t = now(), lift = o.lift == null ? 1 : o.lift, out = '<rect data-flat="1" width="640" height="786" fill="#0e0d12"/>';
  out += '<rect x="0" y="80" width="640" height="300" fill="#1b1a24"/><rect x="40" y="96" width="560" height="200" fill="#26324a"/>' + txt(320, 210, "HALL H", 40, "#3d4d6e", 900, "middle", "'Noto Sans'");
  [[120, 0], [320, 0], [520, 0]].forEach(function (q) { out += '<path d="M' + q[0] + ' 0 L' + (q[0] - 70) + ' 420 L' + (q[0] + 70) + ' 420 Z" fill="#fff3d0" opacity=".08"/>' + glowDot(q[0], 6, 40, 'dsglowo', .8); });
  out += '<rect x="0" y="380" width="640" height="30" fill="#2a2630" stroke="' + INK + '" stroke-width="2"/>';
  // robed figures in Doom masks on the stage: kit men in the «robe» outfit, the robe skirt to the floor, the hood and mask
  function robed(x, floor, sc, o) { o = o || {}; var p = PERSON.front({ x: x, y: PERSON.frontHipY({ s: sc }, floor), s: sc, outfit: "robe", breath: .5 + .5 * Math.sin(t * 1.7 + x), head: { tilt: o.tilt || 0 },
      face: { brows: "neutral" }, arms: o.arms || [{ rel: [-30, 122], bend: 1, hand: "relaxed" }, { rel: [30, 122], bend: -1, hand: "relaxed" }] }), J = p.joints, h = J.hip, s2 = "";
    var cape = [[J.sh[0][0] - 14 * sc, J.sh[0][1]], [J.sh[1][0] + 14 * sc, J.sh[1][1]], [x + 70 * sc, floor + 4], [x - 70 * sc, floor + 4]];
    s2 += solid(cape, "url(#dscloak)", 2, null, true) + p.svg;
    s2 += solid([[h[0][0] - 16 * sc, h[0][1] - 18 * sc], [h[1][0] + 16 * sc, h[1][1] - 18 * sc], [x + 52 * sc, floor + 2], [x - 52 * sc, floor + 2]], "url(#dscloakv)", 1.8, null, true);
    for (var i = -1; i <= 1; i++) s2 += line([[x + i * 14 * sc, h[0][1]], [x + i * 30 * sc, floor - 4]], "#173d20", 1.6 * sc);
    s2 += solid([[h[0][0] - 12 * sc, h[0][1] - 22 * sc], [h[1][0] + 12 * sc, h[1][1] - 22 * sc], [h[1][0] + 12 * sc, h[1][1] - 12 * sc], [h[0][0] - 12 * sc, h[0][1] - 12 * sc]], "#3a2a1c", 1.2, null, true);
    if (o.mask !== false) s2 += D.doomMask(J.head[0], J.head[1] + 4 * sc, .17 * sc, { glow: .6 });
    return { svg: s2, J: J }; }
  [110, 210, 430, 530].forEach(function (x) { out += robed(x, 392, .5).svg; });
  // the one in the middle, facing the crowd, his own face out, lifting Doom's mask high in his right hand
  var bx = 320, by = 392, mid = robed(bx, by, .62, { mask: false, arms: [{ rel: [-30, 122], bend: 1, hand: "relaxed" }, { rel: [64, -96 - 20 * lift], bend: -1, hand: "fist" }] });
  out += mid.svg + '<path d="M' + f(mid.J.head[0] - 40) + ' ' + f(mid.J.head[1] + 20) + ' Q' + f(mid.J.head[0]) + ' ' + f(mid.J.head[1] - 70) + ' ' + f(mid.J.head[0] + 40) + ' ' + f(mid.J.head[1] + 20) + '" fill="none" stroke="#173d20" stroke-width="10" opacity=".9"/>';
  var mw = mid.J.wr[1];
  out += D.doomMask(mw[0] + 4, mw[1] - 46, .16, { hood: false, glow: 0 });
  out += glowDot(bx, 240, 160, 'dsglowo', .35);
  // the audience: rows of heads from behind, phones held up and lit
  for (var row = 0; row < 5; row++) for (var c = 0; c < 9 + row; c++) { var x = (c + (row % 2) * .5) * 640 / (8 + row), y = 470 + row * 70, r = 24 + row * 6;
    out += ell(x, y + r * 1.6, r * 1.6, r * 1.2, "#121016", 1.4) + ell(x, y, r * .9, r, ["#1d1611", "#2a2018", "#3b2a1c", "#16120e"][(c + row) % 4], 1.4);
    if (rnd(row * 17 + c) > .62) { var px = x + (rnd(c) - .5) * 30, py = y - r * 1.4; out += '<rect x="' + f(px - 10) + '" y="' + f(py - 18) + '" width="20" height="34" rx="4" fill="#0d0d10" stroke="#000" stroke-width="1.2"/><rect x="' + f(px - 8) + '" y="' + f(py - 16) + '" width="16" height="30" rx="3" fill="#9fc3ff" opacity=".85"/>' + glowDot(px, py, 26, 'dsglow', .35); } }
  return out; }

/* the bumper: a tower of 38 film cases next to the stopwatch */
function filmStack(cx, base, n) { var out = "";
  for (var i = 0; i < n; i++) { var y = base - i * 14, w = 150 + (rnd(i) - .5) * 30, off = (rnd(i * 3) - .5) * 26, col = ["#c2281f", "#2a55a8", "#5e653a", "#d9a83c", "#6a3fa0", "#1f2124", "#bd552f"][i % 7];
    out += solid([[cx - w / 2 + off, y - 12], [cx + w / 2 + off, y - 12], [cx + w / 2 + off, y], [cx - w / 2 + off, y]], col, 1.4, null, true) + seg([[cx - w / 2 + off + 8, y - 6], [cx + w / 2 + off - 30, y - 6]], "#fff", 1, ' opacity=".5"'); }
  return out + txt(cx, base - n * 14 - 24, "38", 64, "#2a2016", 900, "middle", "'Noto Serif'") + txt(cx, base - n * 14 + 2, "فيلم", 26, "#2a2016", 800); }

Object.assign(D, { crowd: crowd, snapArm: snapArm, tesseract: tesseract, loki: loki, lokiHelmet: lokiHelmet, timelineTree: timelineTree, mirror: mirror, universe: universe, collide: collide, stars: stars,
  clapper: clapper, directorChair: directorChair, callPhone: callPhone, doomFull: doomFull, castle: castle, crib: crib, steelHand: steelHand, capShield: capShield, badge: badge, stage: stage, filmStack: filmStack });
})(DS);
