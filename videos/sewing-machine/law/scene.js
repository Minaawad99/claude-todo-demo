/* «تعمل مكنة خياطة إزاي؟» in the «لو» look (videos/_reference/law), on the shared kit (videos/_templates/law/kit.js).
   A tailor's shop cut open: the tailor sits behind an iron treadle table, facing us, his face above the machine's arm and
   his hands on the cloth under it. We see the machine from its back (the handwheel on our left, the needle on our right),
   and its bed is cut open in front so the hook and the bobbin show under the needle. The machine grows line by line; the
   close-ups push in on the needle, the hook and his hands (person kit hands, five fingers and nails, drawn big with thin
   outlines via o.line). World units: the 1080×1920 frame at zoom 1; the tailor is 4.4× the kit size (≈1760 units = 1.75 m). */
(function () {
  var K = window.LAW, clamp = K.clamp, ease = K.ease, lerp = K.lerp, hash = K.hash, f = K.f, R = K.R, P = K.P, F = K.F, C = K.C, T = K.T, INK = K.INK;
  var pill = K.pill, xmark = K.xmark, vmark = K.vmark, ring = K.ring, shot = K.shot, has = K.has, L = K.L;
  var PS = 4.4, LW = 0.32, FY = 2000, HIP = [540, FY - 116 * PS], TY = 1243;
  // the machine (back view): bed top (needle plate) at BY, arm, pillar on the left, head on the right, needle at NX
  var BY = 1150, NX = 755, HX0 = 690, HX1 = 800, AY0 = 930, AY1 = 1000, PX0 = 262, PX1 = 380, WX = 205, WY = 965, WR = 78;
  var HC = [NX, 1207], CLOTHT = 1128;   // hook centre; top of the two cloth layers (cross-section) — bottom is BY
  var SL = 26;                            // stitch length on screen (drawn big, as the references do)

  // ── time: needle cycles and cloth feed, integrated so speed changes never jump ──
  var RATE = { 2: 0.8, 3: 0.7, 4: 0.6, 5: 0.6, 7: 0.25, 8: 0.5, 9: 0.9, 10: 0.8, 11: 0.9, 12: 0.8, 15: 1.2, 16: 1.6, 17: 11, 18: 9, 19: 9, 20: 1, 21: 0.5 };
  var FEED = { 5: 1, 7: 1, 8: 1, 10: 1, 11: 1, 12: 1, 15: 1, 16: 1, 17: 1, 18: 1, 19: 1, 20: 1, 21: 1 };
  var LN = window.TIMING.lines;
  function lineAt(t) { var i = 0; while (i < LN.length - 1 && LN[i + 1].start <= t) i++; return i; }
  function rate(t) { var i = lineAt(t), r = RATE[i] || 0, u = t - LN[i].start;
    if (i === 2) r *= clamp((u - 1.6) / 0.8);              // the machine lands first, then he turns the wheel
    if (i === 15) r = u < 2.6 ? 1.1 : 2.2;                  // treadle, then the motor
    if (i === 7) r = u > 2.6 ? 0.25 : 0;
    return r; }
  // integrate once at load: needle cycles and fed cycles every 1/60 s
  var DT = 1 / 60, CYC = [0], FCYC = [0], DUR = window.TIMING.duration + 3;
  for (var it = 1; it * DT <= DUR; it++) { var tt = (it - 1) * DT, rr = rate(tt), li = lineAt(tt); CYC.push(CYC[it - 1] + rr * DT); FCYC.push(FCYC[it - 1] + (FEED[li] ? rr * DT : 0)); }
  function clock(t) { var x = Math.max(0, t / DT), i = Math.min(CYC.length - 2, Math.floor(x)), k = x - i; return { cyc: lerp(CYC[i], CYC[i + 1], k), fcyc: lerp(FCYC[i], FCYC[i + 1], k) }; }
  var FC8 = clock(LN[8].start).fcyc, FC5 = clock(LN[5].start).fcyc;
  function needleY(ph) { return 1104 + 92 * (1 - Math.cos(ph * 2 * Math.PI)) / 2 - 0; }   // tip: 1104 up … 1196 down (46 under the plate)
  // cloth moves only while the needle is up (phase 0.75 → 1 → 0.25): a step of SL per stitch
  function feedOff(fc) { var n = Math.floor(fc), fr = fc - n, k = fr < 0.7 ? 0 : ease((fr - 0.7) / 0.3); return (n + k) * SL; }

  // ── the room: a tailor's shop, warm wall, a window with a palm, shelves of fabric rolls, a hanging lamp ──
  var ROLLS = ["#c0392b", "#2f6f9f", "#e2b035", "#3aa05a", "#9a5fb0", "#e07a3a", "#5a6b80", "#d79b8e"];
  function room(t) {
    var s = '<rect x="-900" y="-1400" width="2900" height="' + (FY + 1400) + '" fill="url(#wallT)" stroke="none"/>';
    for (var i = 0; i < 26; i++) s += P("M" + (-880 + i * 110) + " -1400 V" + FY, "#cdb48e", 3, ' opacity=".35"');
    // window: sky, the sun glow, a palm and the far town
    s += '<g filter="url(#sh)">' + R(-40, 330, 330, 420, "#8a5a30", { rx: 6, sw: 4 }) + '</g>' + R(-22, 348, 294, 384, "url(#sky)", { sw: 3 });
    s += '<clipPath id="win"><rect x="-22" y="348" width="294" height="384"/></clipPath><g clip-path="url(#win)">' + C(230, 400, 120 + 6 * Math.sin(t), "url(#sun)") +
      R(-30, 610, 90, 130, "#d9cfc0", { sw: 0 }) + R(70, 580, 70, 160, "#cfc4b2", { sw: 0 }) + R(150, 630, 120, 110, "#d9cfc0", { sw: 0 }) +
      '<g transform="translate(60 0) scale(.55) translate(0 ' + (-(2000 - 1340)) + ')">' + K.palm(80, t, 1) + '</g>' +
      '<g transform="translate(' + f(((t * 10) % 400) - 120) + ' 420)"><path d="M-60 20 C-70 20 -70 0 -54 -2 C-52 -20 -24 -26 -14 -12 C-6 -28 26 -26 28 -6 C44 -9 52 4 46 16 Z" fill="#fff" stroke="#c9d6e2" stroke-width="3"/></g></g>';
    s += P("M125 348 V732 M-22 540 H272", "#8a5a30", 10) + R(-50, 740, 350, 22, "#a8743e", { sw: 3 });
    // shelves with fabric rolls (seen end-on)
    for (var sh = 0; sh < 3; sh++) { var y = 470 + sh * 150; s += R(790, y + 60, 300, 18, "#8a5a30", { sw: 3 });
      for (var r = 0; r < 5; r++) { var col = ROLLS[(sh * 5 + r) % ROLLS.length], cx = 822 + r * 54; s += C(cx, y + 34, 26, col, { st: INK, sw: 3 }) + C(cx, y + 34, 10, "#f4ead6", { st: INK, sw: 2 }) + '<path d="M' + (cx - 18) + ' ' + (y + 22) + ' a22 22 0 0 1 20 -8" stroke="#fff" stroke-width="4" fill="none" opacity=".45"/>'; } }
    // a tape measure and scissors hanging on a nail
    s += C(640, 380, 6, "#5a4a3a") + P("M640 380 q-30 80 -10 200 M640 380 q30 70 14 190", "#e8c23a", 12) + P("M640 380 q-30 80 -10 200 M640 380 q30 70 14 190", INK, 1.5, ' stroke-dasharray="2 14"');
    // the hanging lamp over the machine
    s += P("M" + NX + " -1400 V520", INK, 4) + F("M" + (NX - 70) + " 600 Q" + NX + " 500 " + (NX + 70) + " 600 Z", "#2f6f5a", { sw: 3 }) + C(NX, 600, 18, "#fff6c0", { st: INK, sw: 2 });
    s += '<path d="M' + (NX - 70) + ' 600 L' + (NX - 260) + ' 1150 L' + (NX + 260) + ' 1150 L' + (NX + 70) + ' 600 Z" fill="url(#lampL)" opacity=".55"/>';
    // floor
    s += R(-900, FY, 2900, 900, "url(#floorW)", { sw: 3 });
    for (var b = 0; b < 30; b++) s += P("M" + (-900 + b * 100) + " " + FY + " V" + (FY + 900), "#7a4c26", 3, ' opacity=".4"');
    return s;
  }

  // ── the iron treadle table: top, legs, the flywheel and treadle under it (o.tread: 0…1 shows the treadle drive) ──
  function tableBack(t, o, clk) {   // parts behind the tailor's legs
    var s = "";
    if (o.treadle) { var a = clk.cyc * 360 * 0.5;
      s += '<g filter="url(#sh)">' + wheel(170, 1610, 150, a, "url(#iron)", 6) + '</g>';
      // the pitman rod from the wheel's crank down to the treadle
      var cr = [170 + 46 * Math.cos(a * Math.PI / 180), 1610 + 46 * Math.sin(a * Math.PI / 180)];
      s += P("M" + f(cr[0]) + " " + f(cr[1]) + " L" + f(330) + " " + f(1960 + 12 * Math.sin(a * Math.PI / 180)), INK, 14) + P("M" + f(cr[0]) + " " + f(cr[1]) + " L" + f(330) + " " + f(1960 + 12 * Math.sin(a * Math.PI / 180)), "#6c727a", 8); }
    return s; }
  function wheel(x, y, r, a, fill, sp) { var s = C(x, y, r, fill, { st: INK, sw: 4 }) + C(x, y, r - 18, "url(#wallT)", { st: INK, sw: 3 }) + C(x, y, r * 0.22, fill, { st: INK, sw: 3 });
    for (var k = 0; k < (sp || 5); k++) { var q = (a + k * 360 / (sp || 5)) * Math.PI / 180; s += P("M" + f(x + Math.cos(q) * r * 0.2) + " " + f(y + Math.sin(q) * r * 0.2) + " L" + f(x + Math.cos(q) * (r - 16)) + " " + f(y + Math.sin(q) * (r - 16)), INK, 14) + P("M" + f(x + Math.cos(q) * r * 0.2) + " " + f(y + Math.sin(q) * r * 0.2) + " L" + f(x + Math.cos(q) * (r - 16)) + " " + f(y + Math.sin(q) * (r - 16)), "#555b62", 8); }
    return s; }
  function tableFront(t, o, clk) {
    var s = '<g filter="url(#sh)">' + R(40, TY, 1000, 34, "url(#tableTop)", { sw: 4 }) + '</g>' + R(70, TY + 34, 940, 30, "#8a5a30", { sw: 3 }) + R(300, TY + 64, 480, 54, "url(#wood)", { rx: 6, sw: 3 }) + C(540, TY + 91, 8, "#e2b035", { st: INK, sw: 2 });
    // ornate iron legs (an A-frame on each side) and the tie bar
    [110, 970].forEach(function (x) { s += F("M" + (x - 40) + " " + (TY + 64) + " L" + (x + 40) + " " + (TY + 64) + " L" + (x + 22) + " " + (FY - 40) + " L" + (x + 70) + " " + FY + " L" + (x - 70) + " " + FY + " L" + (x - 22) + " " + (FY - 40) + " Z", "url(#iron)", { sw: 3 }) +
      '<path d="M' + (x - 14) + ' ' + (TY + 200) + ' q14 60 0 120 q-14 60 0 120 q14 60 0 120" stroke="#8a9098" stroke-width="4" fill="none" opacity=".6"/>'; });
    s += R(110, FY - 120, 860, 16, "url(#iron)", { sw: 3 });
    if (o.treadle) { var a = clk.cyc * 360 * 0.5, tilt = 6 * Math.sin(a * Math.PI / 180);
      s += '<g transform="rotate(' + f(tilt) + ' 540 1975)">' + R(330, 1958, 420, 26, "url(#iron)", { rx: 6, sw: 3 }) + P("M350 1971 H730", "#8a9098", 3, ' stroke-dasharray="14 10"') + '</g>';
      // the belt from the flywheel up through the table to the handwheel (drawn in front of the table edge)
      s += P("M" + (170 - 150) + " 1610 L" + (WX - WR) + " " + WY + " M" + (170 + 150) + " 1610 L" + (WX + WR - 30) + " " + (WY + 30), "#6a3a1a", 9); }
    if (o.motor) { var mk = clamp(o.motor); s += '<g opacity="' + f(mk) + '" filter="url(#sh)">' + R(150, TY + 70, 120, 90, "#3a4048", { rx: 14, sw: 3 }) + R(162, TY + 86, 60, 58, "#5a626c", { rx: 6, sw: 2 }) + C(250, TY + 115, 18, "url(#steelR)", { st: INK, sw: 2 }) + '</g>' +
      P("M250 " + (TY + 115) + " L" + (WX + 40) + " " + (WY + 40), "#1e2226", 6, ' opacity="' + f(mk) + '"') + P("M150 " + (TY + 140) + " Q60 " + (TY + 300) + " -80 " + (TY + 420), "#1e2226", 7, ' opacity="' + f(mk) + '"'); }
    return s; }

  // ── the tailor (person kit, front view, sitting): a shirt with rolled sleeves, a tape measure round his neck ──
  var TAILOR = { top: "shirt", feet: "shoes", colors: { shirt: "#5f8fb0", shirtD: "#46708f", pants: "#4b4f5c", pantsD: "#363a45" } };
  var MOOD = { n: {}, happy: { mouth: "smile" }, proud: { mouth: "grin" }, shock: { brows: "raised", mouth: "open", eyes: 1.25 }, worry: { brows: "worried", mouth: "frown" },
    tired: { brows: "worried", mouth: "frown", tired: true, eyes: 0.6 }, focus: { brows: "neutral", mouth: "neutral", look: [0.5, 0.9] }, o: { brows: "raised", mouth: "o" } };
  // arm targets (viewer-left arm = his right): named hand placements, blended between keys
  var HANDS = {
    sew:    [{ to: [450, 1070], hand: "pinch", rot: -40 }, { to: [640, 1110], hand: "pinch", rot: 200 }],
    tired:  [{ to: [450, 1130], hand: "relaxed", rot: 60 }, { to: [630, 1130], hand: "relaxed", rot: 120 }],
    guide:  [{ to: [560, 1108], hand: "flat", rot: 172 }, { to: [640, 1108], hand: "flat", rot: 10 }],
    wheel:  [{ to: [236, 894], hand: "grip", rot: 168, bend: -1 }, { to: [640, 1108], hand: "flat", rot: 10 }],
    pull:   [{ to: [560, 1108], hand: "flat", rot: 172 }, { to: [880, 1100], hand: "pinch", rot: -10, bend: 1 }],
    shock:  [{ to: [410, 860], hand: "open", rot: -100, palm: true }, { to: [670, 860], hand: "open", rot: -80, palm: true }],
    cheek:  [{ to: [560, 1108], hand: "flat", rot: 172 }, { to: [640, 840], hand: "open", rot: -110, palm: true }],
    thumbs: [{ to: [560, 1108], hand: "flat", rot: 172 }, { to: [880, 1060], hand: "thumb", rot: -40, bend: 1 }],
    shrug:  [{ to: [330, 1010], hand: "open", rot: -150, palm: true }, { to: [750, 1010], hand: "open", rot: -30, palm: true }],
    point:  [{ to: [560, 1108], hand: "flat", rot: 172 }, { to: [760, 940], hand: "point", rot: -20 }],
    cheer:  [{ to: [380, 560], hand: "open", rot: -100, straight: true }, { to: [700, 560], hand: "open", rot: -80, straight: true }],
    hold:   [{ to: [400, 850], hand: "pinch", rot: -80 }, { to: [680, 850], hand: "pinch", rot: -100 }],
    wave:   [{ to: [560, 1108], hand: "flat", rot: 172 }, { to: [740, 640], hand: "open", rot: -80, palm: true }]
  };
  function mixArm(a, b, k) { var o = Object.assign({}, k < 0.5 ? a : b); o.to = [lerp(a.to[0], b.to[0], k), lerp(a.to[1], b.to[1], k)]; o.rot = lerp(a.rot, b.rot, k); o.straight = k > 0.7 ? b.straight : a.straight; o.bend = (k < 0.5 ? a : b).bend; return o; }
  // keys: [[u, {h: "guide", mood, tilt, nod, look, jx, jy}]…]; wobble keeps him alive; hands blend over 0.4 s
  function tailor(u, keys, t, extra) {
    var i = 0; while (i < keys.length - 1 && keys[i + 1][0] <= u) i++;
    var a = keys[i][1], b = i + 1 < keys.length ? keys[i + 1][1] : a, ub = i + 1 < keys.length ? keys[i + 1][0] : u + 1, k = ease(clamp((u - (ub - 0.4)) / 0.4));
    var HA = HANDS[a.h || "guide"], HB = HANDS[b.h || a.h || "guide"], arms = [mixArm(HA[0], HB[0], k), mixArm(HA[1], HB[1], k)];
    extra = extra || {};
    if (extra.arms) arms = extra.arms(arms, u) || arms;
    var mood = (k > 0.5 ? b.mood : a.mood) || "n", face = Object.assign({}, MOOD[mood] || {});
    if (((t * 0.29) % 1) < 0.03) face.eyes = 0.05;
    if (a.look || face.look) face.look = a.look || face.look;
    var head = { tilt: lerp(a.tilt || 0, b.tilt == null ? (a.tilt || 0) : b.tilt, k) + Math.sin(t * 1.1) * 2, nod: lerp(a.nod || 0, b.nod == null ? (a.nod || 0) : b.nod, k), turn: lerp(a.turn || 0, b.turn == null ? (a.turn || 0) : b.turn, k) };
    var legs = "sit";
    if (extra.pedal != null) { var pd = extra.pedal; legs = { k: [[-10, 18], [10, 18]], a: [[-11, 102 - 4 * pd], [11, 102 + 4 * pd]] }; }
    var o = { x: HIP[0], y: HIP[1], s: PS, line: LW, legs: legs, lean: Math.sin(t * 0.9) * 1.2 + (extra.lean || 0), breath: (Math.sin(t * 1.6) + 1) / 2, arms: arms, head: head, face: face, outfit: TAILOR };
    return window.PERSON.front(o);
  }
  // the tape measure draped over his neck (only the part above the machine's arm shows)
  function tape(J) { var a = J.sh[0], b = J.sh[1], x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2 - 40, d = "M" + f(x - 92) + " " + f(y + 330) + " Q" + f(x - 100) + " " + f(y + 60) + " " + f(x - 60) + " " + f(y) + " Q" + f(x) + " " + f(y - 20) + " " + f(x + 60) + " " + f(y) + " Q" + f(x + 100) + " " + f(y + 60) + " " + f(x + 86) + " " + f(y + 300);
    return P(d, INK, 22) + P(d, "#f2c230", 16) + P(d, INK, 2, ' stroke-dasharray="2 9"'); }
  // a clip that lets his forearms and hands come in front of the bed and the cloth (they rest on them)
  function armClip(J, id) { var d = "";
    for (var i = 0; i < 2; i++) { var e = J.el[i], w = J.wr[i], dx = w[0] - e[0], dy = w[1] - e[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = -uy, ny = ux, hw = 56, tip = [w[0] + ux * 230, w[1] + uy * 230], sx = e[0] + ux * l * 0.35, sy = e[1] + uy * l * 0.35;
      d += "M" + f(sx + nx * hw) + " " + f(sy + ny * hw) + " L" + f(w[0] + nx * hw) + " " + f(w[1] + ny * hw) + " L" + f(tip[0] + nx * 150) + " " + f(tip[1] + ny * 150) + " L" + f(tip[0] - nx * 150) + " " + f(tip[1] - ny * 150) + " L" + f(w[0] - nx * hw) + " " + f(w[1] - ny * hw) + " L" + f(sx - nx * hw) + " " + f(sy - ny * hw) + " Z "; }
    return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><clipPath id="' + id + 'y"><rect x="-500" y="-2000" width="2500" height="' + (2000 + CLOTHT + 4) + '"/></clipPath>'; }

  // ── the machine ──
  // bed: a box on the table, its top is the needle plate; its front is cut open under the needle (hook, bobbin, feed dogs)
  function bed(t, o) {
    var s = '<g filter="url(#sh)">' + R(150, BY - 8, 790, 120, "url(#mBody)", { rx: 10, sw: 4 }) + '</g>';
    s += F("M150 " + (BY - 8) + " L170 " + (BY - 22) + " L960 " + (BY - 22) + " L940 " + (BY - 8) + " Z", "#f7f0e0", { sw: 3 });   // the top seen a little from above
    s += R(NX - 60, BY - 14, 130, 10, "url(#steelH)", { rx: 3, sw: 2 });   // needle plate
    s += P("M170 " + (BY + 40) + " H930", "#c0392b", 5) ;
    // the cut-open window under the needle
    s += R(NX - 150, BY + 4, 300, 104, "url(#mIn)", { sw: 3 }) + P("M" + (NX - 150) + " " + (BY + 4) + " l12 10 M" + (NX + 150) + " " + (BY + 4) + " l-12 10", "#8a9098", 3);
    return s; }
  function pillarArm(t, o, clk) {
    var s = '<g filter="url(#sh)">';
    s += F("M" + PX0 + " " + (BY - 6) + " L" + (PX0 + 10) + " " + AY0 + " Q" + (PX0 + 10) + " " + (AY0 - 30) + " " + (PX0 + 50) + " " + (AY0 - 30) + " L" + (HX1 - 30) + " " + (AY0 - 30) + " Q" + HX1 + " " + (AY0 - 30) + " " + HX1 + " " + AY0 +
      " L" + HX1 + " " + 1078 + " L" + HX0 + " 1078 L" + HX0 + " " + AY1 + " L" + PX1 + " " + AY1 + " Q" + (PX1 - 10) + " " + AY1 + " " + (PX1 - 10) + " " + (AY1 + 30) + " L" + PX1 + " " + (BY - 6) + " Z", "url(#mBody)", { sw: 4 });
    s += '</g>' + P("M" + (PX0 + 30) + " " + (AY0 - 10) + " H" + (HX1 - 30), "#fff", 6, ' opacity=".6"') + P("M" + (PX0 + 20) + " " + (AY0 + 30) + " H" + (HX0 - 20), "#c0392b", 4);
    // gold decal and the brand-less name plate
    s += R(470, AY0 - 6, 150, 26, "#2a2d31", { rx: 12, sw: 2 }) + T("إيه الحكاية؟", 545, AY0 + 13, 16, "#e8c23a");
    // spool pin and spool on top of the arm
    s += R(336, AY0 - 70, 8, 44, "url(#steel)", { sw: 2 }) + '<g filter="url(#sh)">' + R(314, AY0 - 96, 52, 62, "#c0392b", { rx: 6, sw: 3 }) + '</g>' + R(310, AY0 - 102, 60, 10, "#f4ead6", { rx: 3, sw: 2 }) + R(310, AY0 - 40, 60, 10, "#f4ead6", { rx: 3, sw: 2 }) + P("M320 " + (AY0 - 84) + " h40 M320 " + (AY0 - 70) + " h40 M320 " + (AY0 - 56) + " h40", "#8a1a12", 2);
    // the handwheel on the left side of the pillar
    var a = clk.cyc * 360;
    s += '<g filter="url(#sh)">' + C(WX, WY, WR, "url(#steelR)", { st: INK, sw: 4 }) + C(WX, WY, WR - 16, "#cfd4da", { st: INK, sw: 2.4 }) + C(WX, WY, 16, "url(#steelR)", { st: INK, sw: 3 }) + '</g>';
    for (var k = 0; k < 3; k++) { var q = (a + k * 120) * Math.PI / 180; s += C(WX + Math.cos(q) * 40, WY + Math.sin(q) * 40, 13, "#9aa2ac", { st: INK, sw: 2 }); }
    s += R(WX + WR - 4, WY - 14, PX0 - WX - WR + 14, 28, "url(#steelH)", { sw: 2 });
    return s; }
  // the needle bar, the needle (eye at the top in line 3, at the tip after), the presser foot, the thread from the eye
  function needle(t, o, clk, ph) {
    var s = "", tip = o.tipY != null ? o.tipY : needleY(ph), top = tip - 74, hot = clamp(o.hot || 0), cool = clamp(o.cool || 0);
    if (o.blur) { s += R(NX - 9, 1078, 18, 1196 - 1078, "#cfd4da", { sw: 0, op: 0.55 }) + R(NX - 4, 1104, 8, 92, "#eef1f4", { sw: 0, op: 0.5 }); }
    else {
      s += R(NX - 9, 1060, 18, top - 1060 + 6, "url(#steel)", { sw: 2.4 }) + R(NX - 13, top - 10, 26, 18, "#5a626c", { rx: 3, sw: 2 }) + C(NX + 13, top, 5, "#8a9098", { st: INK, sw: 1.5 });
      var nc = hot > 0 ? "#ff7a2a" : "url(#steel)";
      s += F("M" + (NX - 4) + " " + f(top + 6) + " L" + (NX + 4) + " " + f(top + 6) + " L" + (NX + 3) + " " + f(tip - 12) + " L" + NX + " " + f(tip) + " L" + (NX - 3) + " " + f(tip - 12) + " Z", nc, { sw: 1.8 });
      var ey = o.eyeTop ? top + 16 : lerp(top + 16, tip - 10, o.eyeK == null ? 1 : o.eyeK);
      s += '<ellipse cx="' + NX + '" cy="' + f(ey) + '" rx="1.6" ry="4" fill="#2b2f35"/>';
      if (hot > 0) s += C(NX, tip - 30, 40 * hot, "url(#redHot)");
      o.eyeY = ey; }
    // presser foot
    if (o.foot) { var fk = clamp(o.foot), fy = lerp(1040, CLOTHT - 2, ease(fk));
      s += R(NX - 34, 1070, 10, fy - 1070 - 10, "url(#steel)", { sw: 2 }) + F("M" + (NX - 60) + " " + f(fy) + " L" + (NX + 44) + " " + f(fy) + " L" + (NX + 44) + " " + f(fy - 12) + " L" + (NX - 34) + " " + f(fy - 12) + " Q" + (NX - 56) + " " + f(fy - 12) + " " + (NX - 66) + " " + f(fy - 2) + " Z", "url(#steelH)", { sw: 2 }) + P("M" + (NX - 8) + " " + f(fy - 12) + " v12", INK, 1.5); }
    return s; }
  // the head's thread path: spool → guide → tension discs → take-up lever → down to the needle
  function threadUp(t, o, clk, ph, eyeY) {
    var tl = o.tension ? 960 - 34 * Math.sin(ph * 2 * Math.PI + 0.6) : 0, s = "";
    var pts = o.tension ? [[340, AY0 - 70], [420, AY0 - 40], [HX0 + 10, AY0 - 26], [HX0 + 46, 990], [HX0 + 22, tl], [NX + 4, 1060], [NX + 2, eyeY]]
                        : [[340, AY0 - 70], [420, AY0 - 40], [HX0 + 10, AY0 - 26], [NX + 4, 1000], [NX + 2, eyeY]];
    var d = "M" + pts.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L");
    var slack = o.slack ? 1 : 0;
    if (slack) d = "M340 " + (AY0 - 70) + " Q380 " + (AY0 - 120) + " 420 " + (AY0 - 40) + " L" + (HX0 + 10) + " " + (AY0 - 26) + " Q" + (NX + 60) + " " + f(1010 + 30 * Math.sin(t * 5)) + " " + (NX + 4) + " 1060 L" + (NX + 2) + " " + f(eyeY);
    s += P(d, "#7a1a12", 5) + P(d, "#e8402c", 3);
    if (o.tension) { var dx = HX0 + 46;
      s += '<g filter="url(#sh)">' + C(dx, 990, 22, "url(#steelR)", { st: INK, sw: 2.4 }) + C(dx, 990, 12, "#cfd4da", { st: INK, sw: 2 }) + C(dx, 990, 4, INK) + '</g>' + R(dx - 8, 966, 16, 8, "#5a626c", { sw: 1.5 });
      // take-up lever: a lever coming out of the head's slot, its eye moving up and down
      s += P("M" + (HX0 + 60) + " " + f(tl + 12) + " L" + (HX0 + 22) + " " + f(tl), INK, 12) + P("M" + (HX0 + 60) + " " + f(tl + 12) + " L" + (HX0 + 22) + " " + f(tl), "#9aa2ac", 7) + C(HX0 + 22, tl, 7, "#cfd4da", { st: INK, sw: 2 }) + R(HX0 + 56, 940, 10, 70, "#2b2f35", { rx: 4, sw: 1.5 }); }
    return s; }

  // ── cloth: the piece on the bed (seen a little from above) and its two layers in cross-section at the plate ──
  function clothTop(off, o) { var x0 = 220 - off * 0.25, x1 = 940;
    var s = F("M" + f(x0) + " " + (BY - 40) + " L" + f(x0 + 30) + " " + (BY - 64) + " L" + (x1 + 30) + " " + (BY - 64) + " L" + x1 + " " + (BY - 40) + " Z", "url(#clothG)", { sw: 2.4 });
    s += F("M" + f(x0 + 8) + " " + (BY - 40) + " L" + f(x0 + 30) + " " + (BY - 58) + " L" + (x1 + 22) + " " + (BY - 58) + " L" + x1 + " " + (BY - 40) + " Z", "url(#clothG2)", { sw: 2, op: 0.9 });
    return s; }
  function clothCut(t, o, clk) {   // the two layers through the needle hole, with the stitches along them
    var off = o.off || 0, x0 = 400, x1 = 1010, s = "";
    s += R(x0, CLOTHT, x1 - x0, 11, "url(#clothG)", { sw: 2 }) + R(x0, CLOTHT + 11, x1 - x0, 11, "url(#clothG2)", { sw: 2 });
    for (var q = x0 + ((-off) % 18 + 18) % 18; q < x1; q += 18) s += P("M" + f(q) + " " + (CLOTHT + 2) + " l6 7 M" + f(q + 9) + " " + (CLOTHT + 13) + " l6 7", "#ffffff", 1.4, ' opacity=".35"');
    return s; }
  // stitches: holes from where sewing started (the feed count fcyc) to the needle; kind "chain" or "lock"
  function stitches(clk, o) {
    var s = "", fc = clk.fcyc - (o.fc0 || 0), off = feedOff(fc), n = Math.floor(fc), top = CLOTHT - 1, bot = BY + 1, unr = o.unravel || 0;
    if (n < 1 && !o.knot) return "";
    var xs = []; for (var k = 0; k <= n; k++) { var x = NX - (off - k * SL); if (x > 400) xs.push(x); }
    var first = 0, last = xs.length - Math.floor(xs.length * unr);
    for (var j = 1; j < last; j++) { var a = xs[j - 1], b = xs[j];
      s += P("M" + f(a) + " " + top + " L" + f(b) + " " + top, "#7a1a12", 6) + P("M" + f(a) + " " + top + " L" + f(b) + " " + top, "#e8402c", 3.4);
      if (o.kind === "lock") s += P("M" + f(a) + " " + bot + " L" + f(b) + " " + bot, "#123a6a", 6) + P("M" + f(a) + " " + bot + " L" + f(b) + " " + bot, "#3a8ae0", 3.4) +
        P("M" + f(b) + " " + top + " V" + f(CLOTHT + 11), "#e8402c", 2.6) + P("M" + f(b) + " " + bot + " V" + f(CLOTHT + 11), "#3a8ae0", 2.6) + C(b, CLOTHT + 11, 3.2, "#9a3aa0", { st: INK, sw: 1 });
      else if (o.kind === "chain") s += '<ellipse cx="' + f((a + b) / 2) + '" cy="' + (bot + 8) + '" rx="' + f(SL * 0.62) + '" ry="7" fill="none" stroke="#7a1a12" stroke-width="5.4"/><ellipse cx="' + f((a + b) / 2) + '" cy="' + (bot + 8) + '" rx="' + f(SL * 0.62) + '" ry="7" fill="none" stroke="#e8402c" stroke-width="3"/>' + P("M" + f(b) + " " + top + " V" + (bot + 2), "#e8402c", 2.4); }
    // the stitch line on the cloth's top face too (seen from above)
    if (o.knot) { var kk = clamp(o.knot); s += '<g filter="url(#sh)">' + C(NX, top - 6 - 10 * kk, 8 + 24 * kk, "#e8402c", { st: "#7a1a12", sw: 3 }) + C(NX, bot + 6 + 8 * kk, 6 + 18 * kk, "#3a8ae0", { st: "#123a6a", sw: 3 }) + '</g>';
      for (var w = 0; w < 6; w++) { var ang = w * 1.1 + kk * 3; s += P("M" + f(NX + Math.cos(ang) * 10 * kk) + " " + f(top - 14 * kk + Math.sin(ang) * 10 * kk) + " q" + f(Math.cos(ang + 1) * 18 * kk) + " " + f(Math.sin(ang + 1) * 18 * kk) + " " + f(Math.cos(ang + 2) * 26 * kk) + " " + f(Math.sin(ang + 2) * 8 * kk), "#7a1a12", 2); } }
    if (o.nest) { var nk = clamp(o.nest); for (var z = 0; z < 7; z++) { var cx = NX - 20 - z * 24, r0 = 6 + (z % 3) * 4; s += '<ellipse cx="' + f(cx) + '" cy="' + f(top - 10 * nk - r0 * nk) + '" rx="' + f(10 * nk) + '" ry="' + f(r0 * nk) + '" fill="none" stroke="#e8402c" stroke-width="2.6"/>'; }
      s += P("M" + (NX - 200) + " " + (bot + 4) + " q20 14 40 0 q20 -14 40 0 q20 14 40 0 q20 -14 40 0 q20 14 40 0", "#3a8ae0", 3, ' opacity="' + f(nk) + '"'); }
    return s; }
  // under the plate: the chain-stitch looper, or the rotary hook round the bobbin; the needle thread's loop
  function under(t, o, clk, ph) {
    var s = "", cy = HC[1];
    if (o.feed) { var fp = ph * 2 * Math.PI, up = Math.max(0, Math.sin(fp + Math.PI / 2 + Math.PI)), dx = -12 * Math.cos(fp);   // the dogs rise while the needle is up and push the cloth left
      var fk = clamp(o.feedIn == null ? 1 : o.feedIn), fy = BY + 14 - 12 * up * fk + (1 - fk) * 30;
      s += '<g opacity="' + f(fk) + '">' + R(NX - 50 + dx, fy, 100, 16, "url(#steelH)", { sw: 2 });
      for (var k = 0; k < 6; k++) s += F("M" + f(NX - 46 + k * 16 + dx) + " " + f(fy) + " l8 -12 l6 12 Z", "#cfd4da", { sw: 1.5 });
      s += R(NX - 6 + dx, fy + 16, 12, 30, "#6c727a", { sw: 1.5 }) + '</g>'; }
    if (o.looper && !o.bobbin) {   // a hooked finger swinging under the needle, catching the loop
      var sw = Math.sin(ph * 2 * Math.PI - 1.2) * 34;
      s += '<g transform="translate(' + f(NX + sw) + ' ' + (BY + 50) + ')">' + F("M-60 10 L10 6 Q30 4 34 -8 Q36 -16 26 -14 Q22 -4 8 -4 L-60 -2 Z", "url(#steelH)", { sw: 2.4 }) + '</g>' + R(NX - 130 + sw, BY + 44, 80, 22, "#6c727a", { rx: 6, sw: 2 }); }
    if (o.bobbin) { var bk = clamp(o.bobbin), bx = lerp(NX + 260, NX, ease(bk));
      if (o.rotary) { var a = (ph * 360 + 90) * Math.PI / 180, rk = clamp(o.rotary);
        s += '<g opacity="' + f(rk) + '">' + C(NX, cy, 44, "none", { st: "#9aa2ac", sw: 10 }) + C(NX, cy, 39, "none", { st: INK, sw: 2 }) + C(NX, cy, 49, "none", { st: INK, sw: 2 });
        var hp = [NX + Math.cos(a) * 47, cy + Math.sin(a) * 47], hq = [NX + Math.cos(a - 0.5) * 47, cy + Math.sin(a - 0.5) * 47];
        s += F("M" + f(hq[0]) + " " + f(hq[1]) + " Q" + f(NX + Math.cos(a - 0.2) * 60) + " " + f(cy + Math.sin(a - 0.2) * 60) + " " + f(hp[0] + Math.cos(a + 1.57) * 14) + " " + f(hp[1] + Math.sin(a + 1.57) * 10) + " L" + f(hp[0]) + " " + f(hp[1]) + " Z", "#e9edf1", { sw: 2.4 }) + '</g>'; }
      s += '<g filter="url(#sh)">' + C(bx, cy, 35, "url(#steelR)", { st: INK, sw: 3 }) + '</g>' + C(bx, cy, 27, "url(#bobbin)", { st: INK, sw: 2.4 });
      for (var r = 0; r < 4; r++) s += C(bx, cy, 24 - r * 3.5, "none", { st: "#3a8ae0", sw: 3 });
      s += C(bx, cy, 8, "#cfd4da", { st: INK, sw: 2 }) + C(bx, cy, 4, INK);
      if (bk > 0.9) s += P("M" + f(bx + 24) + " " + f(cy - 10) + " Q" + (NX + 34) + " " + (BY + 20) + " " + (NX + 2) + " " + (BY + 2), "#3a8ae0", 3); }
    // the needle thread's loop: thrown when the needle starts back up (phase .55), caught and carried round
    if (o.loop && ph > 0.52 && ph < 0.98) { var lk = (ph - 0.52) / 0.46;
      if (o.bobbin && o.rotary) { var a0 = -Math.PI / 2, a1 = a0 + lk * 2 * Math.PI * 0.92, d = "M" + (NX - 3) + " " + BY, R0 = 41;
        for (var j = 0; j <= 16; j++) { var aa = a0 + (a1 - a0) * j / 16; d += " L" + f(NX + Math.cos(aa) * R0) + " " + f(HC[1] + Math.sin(aa) * R0); }
        d += " L" + (NX + 3) + " " + BY; s += P(d, "#7a1a12", 5.4) + P(d, "#e8402c", 3); }
      else { var w = 6 + 18 * Math.sin(lk * Math.PI), h = 16 + 40 * Math.sin(lk * Math.PI * 0.9);
        s += P("M" + (NX - 2) + " " + BY + " C" + f(NX - 2 + w * 0.4) + " " + f(BY + h) + " " + f(NX + w * 1.6) + " " + f(BY + h) + " " + f(NX + 3) + " " + BY, "#7a1a12", 5.4) + P("M" + (NX - 2) + " " + BY + " C" + f(NX - 2 + w * 0.4) + " " + f(BY + h) + " " + f(NX + w * 1.6) + " " + f(BY + h) + " " + f(NX + 3) + " " + BY, "#e8402c", 3); } }
    return s; }
  // an air nozzle aimed at the needle (industrial machines) and the cool blue puffs
  function air(t, o) { var k = clamp(o.air), s = '<g opacity="' + f(k) + '">' + P("M" + (HX1 + 60) + " 1010 Q" + (HX1 + 40) + " 1100 " + (NX + 34) + " 1110", INK, 12) + P("M" + (HX1 + 60) + " 1010 Q" + (HX1 + 40) + " 1100 " + (NX + 34) + " 1110", "#6c727a", 7) + R(NX + 22, 1100, 22, 16, "#9aa2ac", { rx: 4, sw: 2 });
    for (var i = 0; i < 4; i++) { var p = (t * 2.2 + i / 4) % 1; s += P("M" + f(NX + 20 - p * 30) + " " + f(1110 + p * 30) + " q-10 6 -6 16", "#7cc8ff", 5, ' opacity="' + f((1 - p) * k) + '"'); }
    return s + '</g>'; }
  // finishing touches: a thread cutter at the plate, a zipper foot beside, a clear bobbin cover
  function extras(t, o) { var s = "", k1 = clamp(o.cut || 0), k2 = clamp(o.zip || 0), k3 = clamp(o.cover || 0);
    if (k1 > 0) s += '<g opacity="' + f(k1) + '">' + F("M" + (NX + 70) + " " + (BY - 30) + " l40 -6 l-6 14 Z", "#e9edf1", { sw: 2 }) + '</g>';
    if (k2 > 0) s += '<g opacity="' + f(k2) + '" transform="translate(' + (NX + 150) + ' ' + (BY - 110) + ')">' + R(-6, -60, 12, 50, "url(#steel)", { sw: 2 }) + F("M-26 -10 L22 -10 L22 6 L-6 6 L-6 -2 L-26 -2 Z", "url(#steelH)", { sw: 2 }) + '</g>';
    if (k3 > 0) s += R(NX - 90, BY - 38, 70, 24, "#bfe6ff", { rx: 8, sw: 2, op: 0.6 * k3 }) + C(NX - 55, BY - 26, 8, "url(#bobbin)", { op: k3 });
    return s; }

  // ── the whole scene; o carries the per-line states ──
  function scene(t, u, o, keys, extra) {
    var b = has(o), clk = clock(t), ph = clk.cyc % 1, s = room(t);
    var off = feedOff(clk.fcyc), man = tailor(u, keys, t, extra), J = man.joints;
    s += tableBack(t, b, clk);
    s += man.svg + tape(J);
    s += tableFront(t, b, clk);
    if (b.machine) { var mk = b.mk == null ? 1 : b.mk;
      s += '<g transform="translate(0 ' + f((1 - ease(mk)) * -900) + ')" opacity="' + f(clamp(mk * 3)) + '">';
      s += bed(t, b) + under(t, b, clk, ph) + clothCut(t, Object.assign({ off: off }, b), clk) + stitches(clk, b);
      // his forearms and hands rest on the cloth: draw them again, clipped to the forearms, over the bed
      s += armClip(J, "ac") + '<g clip-path="url(#acy)"><g clip-path="url(#ac)">' + man.svg + '</g></g>';
      s += pillarArm(t, b, clk);
      if (extra && extra.front) extra.front.forEach(function (i) { s += armClip({ el: [J.wr[i].map(function (v, j) { return v - (J.wr[i][j] - J.el[i][j]) * 0.25; }), J.wr[i]], wr: [J.wr[i], J.wr[i]] }, "af" + i) + '<g clip-path="url(#af' + i + ')">' + man.svg + '</g>'; });
      if (b.air) s += air(t, b);
      var nd = { eyeY: 0 }; var ns = needle(t, Object.assign(nd, b), clk, ph);
      s += threadUp(t, b, clk, ph, nd.eyeY == null ? 1080 : nd.eyeY) + ns + extras(t, b);
      s += '</g>'; }
    else if (extra && extra.bare) { s += extra.bare(J) + handClip(J, "hb") + '<g clip-path="url(#hb)">' + man.svg + '</g>' + handFront(J, t); }
    return s;
  }
  window.__sew = { scene: scene, HANDS: HANDS };

  // ── the build, line by line ──
  K.steps([[2, { machine: 1, eyeTop: 1 }], [4, { eyeTop: 0, loop: 1 }], [5, { looper: 1, kind: "chain", fc0: FC5 }], [7, { bobbin: 1, kind: "" }], [8, { rotary: 1, kind: "lock", fc0: FC8 }],
           [10, { feed: 1, foot: 1 }], [12, { tension: 1 }], [15, { treadle: 1, motor: 1 }], [19, { air: 1 }], [20, { cut: 1, zip: 1, cover: 1 }]]);
  var GD = { h: "guide", mood: "focus", nod: 0.35 };
  function S(line, c0, c1, fn) { shot(line, c0, c1, fn); }
  // a hand-sewn seam on the loose cloth he holds (lines 0–1): the cloth, the needle in his pinch, the thread
  function handSew(u, t) { return function (J) { var w0 = J.wr[0], w1 = J.wr[1], s = "";
    s += F("M" + f(w0[0] - 10) + " " + f(w0[1] + 40) + " L" + f(w1[0] + 30) + " " + f(w1[1] - 40) + " L" + f(w1[0] + 80) + " " + f(w1[1] + 170) + " L" + f(w0[0] + 30) + " " + f(w0[1] + 250) + " Z", "url(#clothG)", { sw: 3 }) +
         F("M" + f(w0[0] + 6) + " " + f(w0[1] + 64) + " L" + f(w1[0] + 30) + " " + f(w1[1] - 14) + " L" + f(w1[0] + 70) + " " + f(w1[1] + 160) + " L" + f(w0[0] + 40) + " " + f(w0[1] + 236) + " Z", "url(#clothG2)", { sw: 2, op: 0.85 });
    var n = Math.min(7, Math.floor(1 + u * 1.3)); for (var k = 0; k < n; k++) { var q = k / 7, x = lerp(w1[0] - 30, w0[0] + 60, q), y = lerp(w1[1] + 40, w0[1] + 120, q); s += P("M" + f(x) + " " + f(y) + " l-14 6", "#e8402c", 5); }
    return s; }; }
  function handClip(J, id) { var d = ""; for (var i = 0; i < 2; i++) { var e = J.el[i], w = J.wr[i], dx = w[0] - e[0], dy = w[1] - e[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = -uy, ny = ux, a = [w[0] - ux * 30, w[1] - uy * 30], b = [w[0] + ux * 200, w[1] + uy * 200];
      d += "M" + f(a[0] + nx * 52) + " " + f(a[1] + ny * 52) + " L" + f(b[0] + nx * 80) + " " + f(b[1] + ny * 80) + " L" + f(b[0] - nx * 80) + " " + f(b[1] - ny * 80) + " L" + f(a[0] - nx * 52) + " " + f(a[1] - ny * 52) + " Z "; }
    return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>'; }
  function handFront(J, t) { var w0 = J.wr[0], el = J.el[0], dx = w0[0] - el[0], dy = w0[1] - el[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l;
    var p = [w0[0] + ux * 118 - uy * 30, w0[1] + uy * 118 + ux * 30], a = [p[0] - 20, p[1] - 60], b = [p[0] + 18, p[1] + 50];
    return P("M" + f(a[0]) + " " + f(a[1]) + " L" + f(b[0]) + " " + f(b[1]), INK, 7) + P("M" + f(a[0]) + " " + f(a[1]) + " L" + f(b[0]) + " " + f(b[1]), "#e9edf1", 4) +
      P("M" + f(a[0] + 2) + " " + f(a[1] + 6) + " Q" + f(a[0] - 60) + " " + f(a[1] - 80 + 20 * Math.sin(t * 3)) + " " + f(J.wr[1][0] - 40) + " " + f(J.wr[1][1] + 40), "#e8402c", 3); }
  function sewArm(arms, u) { var a = arms.slice(); var p = (u * 0.8) % 1, k = Math.sin(p * Math.PI * 2); a[0] = Object.assign({}, a[0], { to: [a[0].to[0] + 20 * k, a[0].to[1] - 90 * Math.max(0, k)] }); return a; }

  // 0 — hand sewing: his hands are the first sewing machine
  S(0, [550, 1000, 1.5], [540, 1130, 2.4], function (u, d, t) { var s = scene(t, u, {}, [[0, { h: "sew", mood: "focus", nod: 0.3, look: [-0.3, 0.8] }], [d - 1.4, { h: "sew", mood: "happy", nod: 0.05 }]], { bare: handSew(u, t), arms: sewArm });
    return s + pill("أول مكنة خياطة: إيدك", 540, 980, u, d - 2.4, { sz: 26, col: "#ffd23a" }); });
  // 1 — thousands of stitches, his fingers ache
  S(1, [540, 1150, 2.3], [560, 1000, 1.45], function (u, d, t) { var s = scene(t, u, {}, [[0, { h: "sew", mood: "focus", nod: 0.3 }], [1.6, { h: "tired", mood: "tired", nod: 0.2, tilt: 6 }]], { bare: handSew(u, t), arms: function (a, uu) { return uu < 1.6 ? sewArm(a, uu * 1.6) : a; } });
    for (var k = 0; k < 6; k++) s += pill("غرزة", 380 + (k % 3) * 150, 1080 + Math.floor(k / 3) * 70 - u * 20, u, 0.6 + k * 0.35, { sz: 26, bg: "#3a3f46" });
    return s + pill("آلاف الغرز!", 560, 600, u, 2.2, { sz: 40, bg: "#c0392b" }); });
  // 2 — the needle on an arm that goes up and down as you turn a wheel (the machine lands, he turns the wheel)
  S(2, [540, 1250, 1.05], [470, 1080, 1.35], function (u, d, t) { var st = { mk: clamp(u / 1.4), machine: 1, eyeTop: 1 };
    var s = scene(t, u, st, [[0, { h: "tired", mood: "o", nod: 0 }], [1.5, { h: "wheel", mood: "focus", nod: 0.15, look: [-0.6, 0.3], turn: -0.2 }], [d - 0.6, { h: "wheel", mood: "happy" }]],
      { front: [0], arms: function (a, uu) { if (uu < 1.9) return a; var c = Math.sin(t * 5) * 14; a = a.slice(); a[0] = Object.assign({}, a[0], { to: [a[0].to[0] + c, a[0].to[1] + Math.abs(c) * 0.4] }); return a; } });
    return s + pill("دراع بينزل ويطلع", NX, 820, u, 2.4, { sz: 30 }) + pill("العجلة", WX, 850, u, 3.0, { sz: 28, col: "#ffd23a" }) + ring(WX, WY, WR + 10, u, 2.8, t); });
  // 3 — a hand needle's eye is at the top: it would have to pass right through; on the arm it can't
  S(3, [NX, 1120, 3.0], [NX - 120, 1000, 1.7], function (u, d, t) { var s = scene(t, u, {}, [[0, GD], [d - 1.6, { h: "shock", mood: "shock", nod: 0 }]]);
    return s + pill("الخرم فوق", NX + 70, 1050, u, 0.5, { sz: 18, bg: "#c0392b" }) + xmark(NX + 70, 1140, u, 2.0, 0.45) + pill("مش هيعدّي!", NX - 160, 840, u, d - 1.2, { sz: 30, bg: "#c0392b" }); });
  // 4 — the eye moves down to the tip: in and back out, leaving a small loop under the cloth
  S(4, [NX, 1130, 3.4], [NX, 1180, 2.8], function (u, d, t) { var k = clamp((u - 0.4) / 1.4), s = scene(t, u, { eyeK: k, eyeTop: k < 0.05 ? 1 : 0, loop: 1 }, [[0, GD], [d - 1.2, { h: "thumbs", mood: "happy" }]]);
    return s + ring(NX, lerp(1050, 1120, k), 18, u, 0.4, t) + pill("الخرم في الطرف", NX - 110, 1060, u, 1.2, { sz: 16, col: "#ffd23a" }) + pill("حلقة صغيرة", NX + 100, BY + 90, u, d - 2.2, { sz: 16, col: "#7cf2a0" }); });
  // 5 — a hook under the plate catches the loop and pulls the next one through it: the chain stitch
  S(5, [NX - 20, 1200, 3.0], [NX - 120, 1160, 2.2], function (u, d, t) { var s = scene(t, u, { looper: 1, kind: "chain", fc0: FC5 }, [[0, GD], [d - 1.4, { h: "guide", mood: "happy", nod: 0.2 }]]);
    return s + ring(NX + 10, BY + 50, 40, u, 0.6, t) + pill("خطاف", NX - 150, BY + 80, u, 0.8, { sz: 18, col: "#ffd23a" }) + pill("غرزة السلسلة", NX - 200, BY + 110, u, d - 2.4, { sz: 20, col: "#ffd23a" }); });
  // 6 — pull the end of the thread and the whole seam comes undone
  S(6, [760, 1110, 1.75], [800, 1090, 1.95], function (u, d, t) { var un = ease(clamp((u - 0.9) / 1.8)), s = scene(t, u, { unravel: un, kind: "chain" }, [[0, { h: "pull", mood: "focus", nod: 0.3, look: [-0.7, 0.6] }], [d - 1.2, { h: "shock", mood: "shock", nod: 0 }]],
      { arms: function (a, uu) { a = a.slice(); a[0] = Object.assign({}, a[0], { to: [a[0].to[0], a[0].to[1]] }); a[1] = Object.assign({}, a[1], { to: [a[1].to[0] + 50 * un, a[1].to[1] - 10 * un] }); return a; } });
    if (u < d - 1.2) { var wq = s; }
    return s + xmark(600, 1210, u, 2.3, 0.6) + pill("الخياطة اتفكّت!", 560, 860, u, 2.6, { sz: 30, bg: "#c0392b" }); });
  // 7 — a second thread on a small spool under the cloth: the bobbin
  S(7, [NX, 1240, 3.4], [NX, 1220, 2.9], function (u, d, t) { var s = scene(t, u, { bobbin: clamp(u / 1.6), kind: "" }, [[0, GD], [d - 1.2, { h: "thumbs", mood: "happy" }]]);
    return s + ring(NX, HC[1], 40, u, 1.6, t) + pill("البوبينة", NX + 130, HC[1] - 50, u, 1.8, { sz: 20, col: "#ffd23a" }) + pill("خيط تاني", NX - 120, HC[1] + 60, u, 2.4, { sz: 16, col: "#7cc8ff" }); });
  // 8 — the rotary hook carries the loop round the bobbin: the two threads lock inside the cloth
  S(8, [NX, 1230, 2.9], [NX - 80, 1180, 2.2], function (u, d, t) { var s = scene(t, u, { rotary: clamp(u / 0.8), kind: "lock", fc0: FC8 }, [[0, GD], [d - 1.2, { h: "guide", mood: "proud", nod: 0.2 }]]);
    return s + ring(NX, HC[1], 56, u, 0.4, t) + pill("خطاف بيلف", NX - 150, HC[1] + 20, u, 0.8, { sz: 18, col: "#ffd23a" }) + pill("الخيطين اتقفلوا", NX - 170, CLOTHT - 50, u, d - 2.6, { sz: 20, col: "#7cf2a0" }); });
  // 9 — the cloth stays put: every stitch in the same hole, a knot grows
  S(9, [NX, 1150, 3.3], [NX - 140, 1020, 1.8], function (u, d, t) { var s = scene(t, u, { knot: clamp((u - 0.3) / 2.2) }, [[0, { h: "cheek", mood: "worry", nod: 0.1 }], [d - 1.0, { h: "shock", mood: "shock" }]]);
    return s + xmark(NX + 80, CLOTHT - 50, u, 1.6, 0.5) + pill("نفس الخرم!", NX - 180, 880, u, 1.8, { sz: 28, bg: "#c0392b" }); });
  // 10 — feed dogs under it push the cloth a step each stitch; a presser foot holds it down
  S(10, [NX, 1170, 3.0], [NX - 80, 1120, 2.1], function (u, d, t) { var s = scene(t, u, { feed: 1, feedIn: clamp(u / 1.2), foot: clamp((u - 2.6) / 1.0) }, [[0, GD], [d - 1.0, { h: "thumbs", mood: "happy" }]]);
    return s + ring(NX, BY + 14, 46, u, 0.6, t) + pill("أسنان", NX + 120, BY + 40, u, 0.9, { sz: 18, col: "#ffd23a" }) + K.arrowH(NX + 40, CLOTHT - 34, NX - 60, "#ffd23a", 6, clamp((u - 1.2) / 0.6)) + pill("رِجل بتدوس", NX - 150, 1060, u, 3.0, { sz: 18, col: "#ffd23a" }); });
  // 11 — the upper thread: sometimes slack, sometimes tight — knots and loops
  S(11, [NX - 60, 1100, 2.2], [NX - 120, 1020, 1.7], function (u, d, t) { var s = scene(t, u, { slack: 1, nest: clamp((u - 0.8) / 1.6) }, [[0, GD], [d - 1.0, { h: "cheek", mood: "worry" }]]);
    return s + xmark(NX - 80, CLOTHT - 70, u, 1.8, 0.5) + pill("عُقد!", NX - 200, CLOTHT - 110, u, 2.0, { sz: 26, bg: "#c0392b" }); });
  // 12 — two discs that press on the thread, and a small lever that pulls it up after every stitch
  S(12, [HX0 + 30, 990, 2.6], [NX - 60, 1020, 1.8], function (u, d, t) { var s = scene(t, u, { tension: 1 }, [[0, GD], [d - 1.2, { h: "point", mood: "proud" }]]);
    return s + ring(HX0 + 46, 990, 30, u, 0.4, t) + pill("قرصين", HX0 - 60, 960, u, 0.6, { sz: 18, col: "#ffd23a" }) + ring(HX0 + 22, 950, 22, u, 2.4, t) + pill("دراع الشد", HX0 + 40, 890, u, 2.6, { sz: 18, col: "#ffd23a" }); });
  // 13 — both his hands are on the cloth: who turns the wheel?
  S(13, [520, 1040, 1.45], [420, 1000, 1.6], function (u, d, t) { var s = scene(t, u, {}, [[0, { h: "guide", mood: "focus", nod: 0.3 }], [0.9, { h: "guide", mood: "worry", nod: 0, turn: -0.4, look: [-0.8, 0.2] }], [d - 1.0, { h: "shrug", mood: "worry", turn: 0 }]]);
    return s + ring(WX, WY, WR + 12, u, 1.0, t) + xmark(WX, WY - 120, u, 1.6, 0.7) + pill("مين يلف؟", WX + 40, 780, u, 1.8, { sz: 32, bg: "#c0392b" }); });
  // 14 — the bio line: the scene blurs, a hand taps the link
  S(14, [540, 1130, 1.2], [540, 1130, 1.2], function (u, d, t) { var s = '<g filter="url(#blur12)">' + scene(t, u, {}, [[0, { h: "shrug", mood: "n" }]]) + '</g>' + R(-200, 0, 1500, 2400, "#000", { sw: 0, op: 0.35 });
    var k = clamp(u / 0.5), tap = Math.max(0, Math.sin(u * 5)) * 18;
    s += pill("اللينك في البايو ↑", 540, 700, u, 0.2, { sz: 46, bg: "#e8b43a", col: "#1e2226" });
    s += '<g opacity="' + f(k) + '" filter="url(#sh)">' + F("M498 " + f(1500 + tap) + " L506 " + f(920 + tap) + " L616 " + f(920 + tap) + " L630 " + f(1500 + tap) + " Z", "#5f8fb0", { sw: 3 }) + R(500, 900 + tap, 120, 34, "#46708f", { rx: 8, sw: 3 }) + window.PERSON.hand([560, 910 + tap], -Math.PI / 2, "point", -1, 6, null, false, 0.3) + '</g>';
    return s; });
  // 15 — the wheel goes on a belt to a treadle under your feet, then a motor
  S(15, [420, 1550, 1.05], [400, 1350, 1.15], function (u, d, t) { var s = scene(t, u, { treadle: 1, motor: clamp((u - 2.6) / 0.6) }, [[0, { h: "guide", mood: "focus", nod: 0.3 }], [d - 1.4, { h: "thumbs", mood: "happy" }]], { pedal: Math.sin(clock(t).cyc * Math.PI) });
    return s + pill("دوّاسة", 540, 1880, u, 0.8, { sz: 34, col: "#ffd23a" }) + ring(170, 1610, 160, u, 0.6, t) + pill("موتور", 210, TY + 220, u, 2.9, { sz: 34, col: "#ffd23a" }); });
  // 16 — many people think a sewing machine is slow
  S(16, [560, 1000, 1.6], [560, 960, 1.8], function (u, d, t) { var s = scene(t, u, {}, [[0, GD], [0.8, { h: "shrug", mood: "n", tilt: -6 }]]);
    return s + pill("بطيئة؟", 560, 640, u, 0.9, { sz: 40, bg: "#3a3f46" }); });
  // 17 — an industrial machine: five thousand five hundred stitches a minute, over ninety a second
  S(17, [NX - 40, 1100, 2.0], [560, 1000, 1.45], function (u, d, t) { var s = scene(t, u, { blur: 1 }, [[0, GD], [1.4, { h: "shock", mood: "shock" }]]);
    var n = Math.floor(clamp((u - 0.4) / 2.6) * 5500);
    return s + pill(n.toLocaleString("ar-EG") + " غرزة/دقيقة", 560, 640, u, 0.3, { sz: 40, col: "#ffd23a" }) + pill("+٩٠ في الثانية", 560, 760, u, d - 2.2, { sz: 32, col: "#7cf2a0" }); });
  // 18 — the needle heats up to 300 °C and melts the synthetic thread
  S(18, [NX, 1120, 3.0], [NX - 120, 1020, 1.8], function (u, d, t) { var h = clamp((u - 0.4) / 2.0), s = scene(t, u, { hot: h }, [[0, GD], [d - 1.4, { h: "shock", mood: "shock" }]]);
    for (var k = 0; k < 4; k++) { var p = (t * 0.9 + k / 4) % 1; s += P("M" + f(NX - 10 + k * 7) + " " + f(1110 - p * 90) + " q10 -14 0 -28 q-10 -14 0 -28", "#9a9a9a", 5, ' opacity="' + f((1 - p) * h * 0.8) + '"'); }
    return s + pill("٣٠٠ درجة", NX + 110, 1060, u, 1.4, { sz: 22, bg: "#c0392b" }) + xmark(NX - 80, 1080, u, 2.2, 0.45); });
  // 19 — industrial machines blow air on the needle while it works
  S(19, [NX + 40, 1090, 2.6], [NX - 60, 1040, 1.9], function (u, d, t) { var s = scene(t, u, { air: clamp(u / 0.8), hot: clamp(1 - u / 2.2) }, [[0, GD], [d - 1.2, { h: "thumbs", mood: "happy" }]]);
    return s + pill("نفخة هوا", HX1 + 70, 980, u, 0.6, { sz: 22, col: "#7cc8ff" }) + vmark(NX + 60, 1180, u, 2.4, 0.5); });
  // 20 — finishing touches: a knife that cuts the thread, a zipper foot, a clear bobbin cover
  S(20, [NX - 30, 1110, 2.3], [NX - 60, 1110, 2.0], function (u, d, t) { var s = scene(t, u, { cut: clamp(u / 0.6), zip: clamp((u - 1.5) / 0.6), cover: clamp((u - 3.0) / 0.6), air: 0 }, [[0, GD], [d - 1.0, { h: "point", mood: "happy" }]]);
    return s + pill("سكينة", NX + 110, BY - 70, u, 0.4, { sz: 18, col: "#ffd23a" }) + pill("رِجل السوستة", NX + 150, BY - 200, u, 1.9, { sz: 18, col: "#ffd23a" }) + pill("غطا شفاف", NX - 60, BY - 90, u, 3.3, { sz: 18, col: "#ffd23a" }); });
  // 21 — congratulations: he holds up the shirt he sewed
  S(21, [540, 1180, 1.05], [540, 1150, 1.15], function (u, d, t) { var s = scene(t, u, { air: 0 }, [[0, { h: "hold", mood: "proud", nod: 0 }], [d - 0.6, { h: "hold", mood: "proud" }]],
      { arms: function (a) { return a; } });
    s += shirtHeld(t);
    return s + K.confetti(t, 60, 1020, 300, 1300) + pill("مكنة خياطة ✓", 540, 520, u, 0.4, { sz: 44, col: "#7cf2a0" }); });
  // 22 — what's next?
  S(22, [540, 1120, 1.15], [540, 1020, 1.4], function (u, d, t) { var s = scene(t, u, {}, [[0, { h: "wave", mood: "happy", tilt: 4 }]], { arms: function (a) { a = a.slice(); a[1] = Object.assign({}, a[1], { to: [a[1].to[0] + 40 * Math.sin(t * 6), a[1].to[1]] }); return a; } });
    return s + pill("الحكاية الجاية؟", 540, 520, u, 0.4, { sz: 40, col: "#ffd23a" }); });
  // the shirt he holds up by the shoulders (line 21), in front of the machine's arm
  function shirtHeld(t) { var x = 540, y = 860, sw = Math.sin(t * 2) * 4;
    return '<g filter="url(#sh)" transform="rotate(' + f(sw) + ' ' + x + ' ' + y + ')">' + F("M" + (x - 140) + " " + y + " L" + (x - 230) + " " + (y + 90) + " L" + (x - 190) + " " + (y + 150) + " L" + (x - 130) + " " + (y + 100) + " L" + (x - 130) + " " + (y + 360) + " L" + (x + 130) + " " + (y + 360) + " L" + (x + 130) + " " + (y + 100) + " L" + (x + 190) + " " + (y + 150) + " L" + (x + 230) + " " + (y + 90) + " L" + (x + 140) + " " + y + " Q" + x + " " + (y + 50) + " " + (x - 140) + " " + y + " Z", "url(#clothG)", { sw: 3 }) +
      P("M" + (x - 128) + " " + (y + 340) + " H" + (x + 128) + " M" + (x - 130) + " " + (y + 104) + " V" + (y + 340), "#e8402c", 3, ' stroke-dasharray="10 8"') + P("M" + x + " " + (y + 40) + " V" + (y + 350), INK, 2) + C(x + 14, y + 110, 5, "#fff", { st: INK, sw: 1.5 }) + C(x + 14, y + 180, 5, "#fff", { st: INK, sw: 1.5 }) + C(x + 14, y + 250, 5, "#fff", { st: INK, sw: 1.5 }) + '</g>'; }
})();
