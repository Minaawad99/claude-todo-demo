/* «تعمل مكنة خياطة إزاي؟» in the «لو» look (videos/_reference/law), on the shared kit (videos/_templates/law/kit.js).
   A tailor's shop cut open: the tailor sits behind an iron treadle table, facing us, his face above the machine's arm and
   his hands on the cloth under it. We see the machine from its back (the handwheel on our left, the needle on our right),
   and its bed is cut open in front so the hook and the bobbin show under the needle. The machine grows line by line; the
   close-ups push in on the needle, the hook and his hands (person kit hands, five fingers and nails, drawn big with thin
   outlines via o.line). World units: the 1080×1920 frame at zoom 1; the tailor is 4.4× the kit size (≈1760 units = 1.75 m). */
(function () {
  var K = window.LAW, clamp = K.clamp, ease = K.ease, lerp = K.lerp, hash = K.hash, f = K.f, R = K.R, P = K.P, F = K.F, C = K.C, T = K.T, INK = K.INK;
  var pill = K.pill, xmark = K.xmark, vmark = K.vmark, ring = K.ring, shot = K.shot, has = K.has, L = K.L;
  var FY = 1750, TY = 1190, TX = 640, TY0 = 559, MS = 0.5, LX = TX - 755 * MS;   // the machine is drawn in its own units, mirrored and halved into the room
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
    for (var sh = 0; sh < 3; sh++) { var y = 400 + sh * 150; s += R(330, y + 60, 300, 18, "#8a5a30", { sw: 3 });
      for (var r = 0; r < 5; r++) { var col = ROLLS[(sh * 5 + r) % ROLLS.length], cx = 362 + r * 54; s += C(cx, y + 34, 26, col, { st: INK, sw: 3 }) + C(cx, y + 34, 10, "#f4ead6", { st: INK, sw: 2 }) + '<path d="M' + (cx - 18) + ' ' + (y + 22) + ' a22 22 0 0 1 20 -8" stroke="#fff" stroke-width="4" fill="none" opacity=".45"/>'; } }
    // a tape measure and scissors hanging on a nail
    s += C(1010, 380, 6, "#5a4a3a") + P("M1010 380 q-30 80 -10 200 M1010 380 q30 70 14 190", "#e8c23a", 12) + P("M1010 380 q-30 80 -10 200 M1010 380 q30 70 14 190", INK, 1.5, ' stroke-dasharray="2 14"');
    // the hanging lamp over the machine
    s += P("M" + LX + " -1400 V520", INK, 4) + F("M" + (LX - 70) + " 600 Q" + LX + " 500 " + (LX + 70) + " 600 Z", "#2f6f5a", { sw: 3 }) + C(LX, 600, 18, "#fff6c0", { st: INK, sw: 2 });
    s += '<path d="M' + (LX - 70) + ' 600 L' + (LX - 260) + ' 1190 L' + (LX + 260) + ' 1190 L' + (LX + 70) + ' 600 Z" fill="url(#lampL)" opacity=".55"/>';
    // floor
    s += R(-900, FY, 2900, 900, "url(#floorW)", { sw: 3 });
    for (var b = 0; b < 30; b++) s += P("M" + (-900 + b * 100) + " " + FY + " V" + (FY + 900), "#7a4c26", 3, ' opacity=".4"');
    return s;
  }

  function wheel(x, y, r, a, fill, sp) { var s = C(x, y, r, fill, { st: INK, sw: 4 }) + C(x, y, r - 18, "url(#wallT)", { st: INK, sw: 3 }) + C(x, y, r * 0.22, fill, { st: INK, sw: 3 });
    for (var k = 0; k < (sp || 5); k++) { var q = (a + k * 360 / (sp || 5)) * Math.PI / 180; s += P("M" + f(x + Math.cos(q) * r * 0.2) + " " + f(y + Math.sin(q) * r * 0.2) + " L" + f(x + Math.cos(q) * (r - 16)) + " " + f(y + Math.sin(q) * (r - 16)), INK, 14) + P("M" + f(x + Math.cos(q) * r * 0.2) + " " + f(y + Math.sin(q) * r * 0.2) + " L" + f(x + Math.cos(q) * (r - 16)) + " " + f(y + Math.sin(q) * (r - 16)), "#555b62", 8); }
    return s; }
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
    s += R(470, AY0 - 6, 150, 26, "#2a2d31", { rx: 12, sw: 2 });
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

  // ── world helpers: a machine point → the room ──
  function WX_(x) { return TX - x * MS; } function WY_(y) { return TY0 + y * MS; }
  var NW = [WX_(NX), WY_(1118)], HW = [WX_(NX), WY_(HC[1])], WH = [WX_(WX), WY_(WY)];

  // ── the table: a wooden top on iron legs; the treadle drive under it (line 15 on) ──
  function table(t, o, clk) {
    var s = "", a = clk.cyc * 180;
    if (o.treadle) { var fx = 560, fy = 1470;
      s += P("M" + (fx - 110) + " " + fy + " L" + f(WH[0] - 38) + " " + f(WH[1]) + " M" + (fx + 110) + " " + fy + " L" + f(WH[0] + 30) + " " + f(WH[1] + 20), "#6a3a1a", 7);
      s += '<g filter="url(#sh)">' + wheel(fx, fy, 110, a, "url(#iron)", 6) + '</g>';
      var cr = [fx + 34 * Math.cos(a * Math.PI / 180), fy + 34 * Math.sin(a * Math.PI / 180)], pd = 10 * Math.sin(a * Math.PI / 180);
      s += P("M" + f(cr[0]) + " " + f(cr[1]) + " L740 " + f(FY - 34 + pd), INK, 12) + P("M" + f(cr[0]) + " " + f(cr[1]) + " L740 " + f(FY - 34 + pd), "#6c727a", 7);
      s += '<g transform="rotate(' + f(pd * 0.6) + ' 700 ' + (FY - 20) + ')">' + R(660, FY - 40, 150, 22, "url(#iron)", { rx: 5, sw: 3 }) + P("M672 " + (FY - 29) + " H798", "#8a9098", 2.4, ' stroke-dasharray="10 8"') + '</g>' + F("M690 " + FY + " L700 " + (FY - 22) + " L710 " + FY + " Z", "url(#iron)", { sw: 2 }); }
    s += '<g filter="url(#sh)">' + R(90, TY, 620, 30, "url(#tableTop)", { sw: 3 }) + '</g>' + R(110, TY + 30, 580, 22, "#8a5a30", { sw: 2.4 });
    [140, 660].forEach(function (x) { s += F("M" + (x - 26) + " " + (TY + 52) + " L" + (x + 26) + " " + (TY + 52) + " L" + (x + 14) + " " + (FY - 30) + " L" + (x + 46) + " " + FY + " L" + (x - 46) + " " + FY + " L" + (x - 14) + " " + (FY - 30) + " Z", "url(#iron)", { sw: 2.4 }); });
    s += R(140, FY - 110, 520, 12, "url(#iron)", { sw: 2 });
    if (o.motor) { var mk = clamp(o.motor); s += '<g opacity="' + f(mk) + '" filter="url(#sh)">' + R(440, TY + 64, 90, 64, "#3a4048", { rx: 12, sw: 2.4 }) + R(450, TY + 76, 44, 40, "#5a626c", { rx: 5, sw: 1.6 }) + C(515, TY + 96, 12, "url(#steelR)", { st: INK, sw: 1.6 }) + '</g>' +
      P("M515 " + (TY + 96) + " L" + f(WH[0]) + " " + f(WH[1] + 30), "#1e2226", 4, ' opacity="' + f(mk) + '"') + P("M440 " + (TY + 110) + " Q380 " + (TY + 260) + " 260 " + (TY + 380), "#1e2226", 5, ' opacity="' + f(mk) + '"'); }
    return s; }

  // ── the machine, in its own units, mirrored and halved onto the table ──
  function machine(t, b, clk, ph) {
    var off = feedOff(clk.fcyc), s = bed(t, b) + under(t, b, clk, ph) + clothCut(t, Object.assign({ off: off }, b), clk) + stitches(clk, b) + pillarArm(t, b, clk);
    if (b.air) s += air(t, b);
    var nd = { eyeY: 0 }, ns = needle(t, Object.assign(nd, b), clk, ph);
    s += threadUp(t, b, clk, ph, nd.eyeY == null ? 1080 : nd.eyeY) + ns + extras(t, b);
    return '<g transform="translate(' + TX + ' ' + TY0 + ') scale(' + (-MS) + ' ' + MS + ')">' + s + '</g>' + T("إيه الحكاية؟", WX_(545), WY_(AY0 + 12), 8, "#e8c23a"); }

  // ── the tailor: the person kit, standing to the right of the table, apart from the machine ──
  var MX = 840, MS_ = 3.25, MHIP = FY - 210 * MS_, MLW = 0.42;
  var OUT = { top: "shirt", feet: "shoes", colors: { shirt: "#5f8fb0", shirtD: "#46708f", pants: "#4b4f5c", pantsD: "#363a45" } };
  var MOOD = { n: {}, happy: { mouth: "smile" }, proud: { mouth: "grin" }, shock: { brows: "raised", mouth: "open", eyes: 1.25 }, worry: { brows: "worried", mouth: "frown" },
    tired: { brows: "worried", mouth: "frown", tired: true, eyes: 0.6 }, o: { brows: "raised", mouth: "o" } };
  // arms: [his right (our left), his left]; to = the wrist in the room; the hand follows the forearm (no forced wrist angles)
  var ARMS = {
    rest:   [{ to: [MX - 175, 1200], straight: true }, { to: [MX + 175, 1200], straight: true }],
    sew:    [{ to: [MX - 70, 905], hand: "pinch" }, { to: [MX + 60, 925], hand: "pinch" }],
    tired:  [{ to: [MX - 50, 985] }, { to: [MX + 50, 990] }],
    wheel:  [{ to: [WH[0] + 52, WH[1] - 6], hand: "grip" }, { to: [MX + 175, 1200], straight: true }],
    point:  [{ to: [665, 820], hand: "point" }, { to: [MX + 175, 1200], straight: true }],
    pointL: [{ to: [665, 930], hand: "point" }, { to: [MX + 175, 1200], straight: true }],
    shock:  [{ to: [MX - 250, 600], hand: "open", palm: true, bend: 1 }, { to: [MX + 250, 600], hand: "open", palm: true, bend: -1 }],
    thumbs: [{ to: [MX - 175, 1200], straight: true }, { to: [MX + 130, 830], hand: "thumb" }],
    shrug:  [{ to: [MX - 260, 900], hand: "open", palm: true, bend: 1 }, { to: [MX + 260, 900], hand: "open", palm: true, bend: -1 }],
    cheek:  [{ to: [MX - 175, 1200], straight: true }, { to: [MX + 60, 590], hand: "open", palm: true }],
    cheer:  [{ to: [MX - 170, 260], hand: "open", straight: true }, { to: [MX + 170, 260], hand: "open", straight: true }],
    hold:   [{ to: [MX - 90, 800], hand: "pinch" }, { to: [MX + 90, 800], hand: "pinch" }],
    wave:   [{ to: [MX - 175, 1200], straight: true }, { to: [MX + 330, 400], hand: "open", palm: true, straight: true }]
  };
  function mixArm(a, b, k) { var o = Object.assign({}, k < 0.5 ? a : b); o.to = [lerp(a.to[0], b.to[0], k), lerp(a.to[1], b.to[1], k)]; o.straight = k > 0.7 ? b.straight : a.straight; o.bend = (k < 0.5 ? a : b).bend; return o; }
  function man(u, keys, t, extra) {
    extra = extra || {};
    var i = 0; while (i < keys.length - 1 && keys[i + 1][0] <= u) i++;
    var a = keys[i][1], b = i + 1 < keys.length ? keys[i + 1][1] : a, ub = i + 1 < keys.length ? keys[i + 1][0] : u + 1, k = ease(clamp((u - (ub - 0.45)) / 0.45));
    var A = ARMS[a.a || "rest"], B = ARMS[b.a || a.a || "rest"], arms = [mixArm(A[0], B[0], k), mixArm(A[1], B[1], k)];
    if (extra.arms) arms = extra.arms(arms, u) || arms;
    var mood = (k > 0.5 ? b.mood : a.mood) || "n", face = Object.assign({}, MOOD[mood] || {});
    if (((t * 0.29) % 1) < 0.03) face.eyes = 0.05;
    face.look = [lerp(a.look == null ? -0.5 : a.look, b.look == null ? (a.look == null ? -0.5 : a.look) : b.look, k), 0.1];
    var head = { tilt: lerp(a.tilt || 0, b.tilt == null ? (a.tilt || 0) : b.tilt, k) + Math.sin(t * 1.1) * 2, turn: lerp(a.turn == null ? -0.35 : a.turn, b.turn == null ? (a.turn == null ? -0.35 : a.turn) : b.turn, k), nod: a.nod || 0 };
    var legs = "stand";
    if (extra.pedal != null) { var pd = extra.pedal; legs = { k: [[-10, 96], [1.5, 98]], a: [[-24, 186 + 3 * pd], [1, 196]] }; }
    return window.PERSON.front({ x: MX, y: MHIP, s: MS_, line: MLW, legs: legs, lean: Math.sin(t * 0.9) * 1 + (a.lean || 0), slump: lerp(a.slump || 0, b.slump == null ? (a.slump || 0) : b.slump, k), breath: (Math.sin(t * 1.6) + 1) / 2, arms: arms, head: head, face: face, outfit: OUT });
  }
  // the tape measure round his neck, down his chest
  function tape(J) { var a = J.sh[0], b = J.sh[1], x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2 - 30, d = "M" + f(x - 70) + " " + f(y + 250) + " Q" + f(x - 76) + " " + f(y + 50) + " " + f(x - 46) + " " + f(y) + " Q" + f(x) + " " + f(y - 16) + " " + f(x + 46) + " " + f(y) + " Q" + f(x + 76) + " " + f(y + 50) + " " + f(x + 64) + " " + f(y + 230);
    return P(d, INK, 16) + P(d, "#f2c230", 11) + P(d, INK, 1.6, ' stroke-dasharray="2 7"'); }

  // ── the whole frame ──
  function scene(t, u, o, keys, extra) {
    var b = has(o), clk = clock(t), ph = clk.cyc % 1, s = room(t);
    s += table(t, b, clk);
    if (b.machine) { var mk = b.mk == null ? 1 : b.mk; s += '<g transform="translate(0 ' + f((1 - ease(mk)) * -700) + ')" opacity="' + f(clamp(mk * 3)) + '">' + machine(t, b, clk, ph) + '</g>'; }
    var m = man(u, keys, t, extra); s += m.svg;
    // a tape measure goes over his shoulders; the arms are drawn by the kit in front of the body, so draw the tape only where the chest shows
    if (extra && extra.after) s += extra.after(m.joints, t);
    return s; }
  window.__sew = { scene: scene, ARMS: ARMS, NW: NW, HW: HW, WH: WH, MX: MX };

  // ── the build, line by line ──
  K.steps([[2, { machine: 1, eyeTop: 1 }], [4, { eyeTop: 0, loop: 1 }], [5, { looper: 1, kind: "chain", fc0: FC5 }], [7, { bobbin: 1, kind: "" }], [8, { rotary: 1, kind: "lock", fc0: FC8 }],
           [10, { feed: 1, foot: 1 }], [12, { tension: 1 }], [15, { treadle: 1, motor: 1 }], [19, { air: 1 }], [20, { cut: 1, zip: 1, cover: 1 }]]);
  var S = shot, nx = NW[0], ny = NW[1], hy = HW[1];
  function W(x, y) { return [WX_(x), WY_(y)]; }
  function pz(text, p, u, u0, sz, o) { return pill(text, p[0], p[1], u, u0, Object.assign({ sz: sz }, o || {})); }
  // the cloth he holds up by its top corners and the needle in his right hand's pinch (lines 0–1)
  function held(J, t, u, stitchesOn) { var w0 = J.wr[0], w1 = J.wr[1], y0 = Math.max(w0[1], w1[1]) + 52, s = "";
    s += F("M" + f(w0[0] - 20) + " " + f(w0[1] + 46) + " L" + f(w1[0] + 22) + " " + f(w1[1] + 46) + " L" + f(w1[0] + 34) + " " + f(y0 + 190) + " L" + f(w0[0] - 30) + " " + f(y0 + 200) + " Z", "url(#clothG)", { sw: 2.4 }) +
         F("M" + f(w0[0] - 10) + " " + f(w0[1] + 66) + " L" + f(w1[0] + 14) + " " + f(w1[1] + 66) + " L" + f(w1[0] + 24) + " " + f(y0 + 180) + " L" + f(w0[0] - 20) + " " + f(y0 + 188) + " Z", "url(#clothG2)", { sw: 1.8, op: 0.85 });
    var n = stitchesOn ? Math.min(7, Math.floor(1 + u * 1.4)) : 0; for (var k = 0; k < n; k++) { var x = lerp(w0[0] - 4, w1[0] + 10, k / 7); s += P("M" + f(x) + " " + f(y0 + 40) + " l12 0", "#e8402c", 4); }
    return s; }
  function needleHeld(J, t) { var w = J.wr[0], e = J.el[0], dx = w[0] - e[0], dy = w[1] - e[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l;
    var p = [w[0] + ux * 92 * 0.95, w[1] + uy * 92 * 0.95], a = [p[0] - 4, p[1] - 44], b = [p[0] + 4, p[1] + 40], s = "";
    s += P("M" + f(a[0]) + " " + f(a[1]) + " L" + f(b[0]) + " " + f(b[1]), INK, 5) + P("M" + f(a[0]) + " " + f(a[1]) + " L" + f(b[0]) + " " + f(b[1]), "#e9edf1", 2.6);
    s += P("M" + f(a[0]) + " " + f(a[1] + 4) + " Q" + f(a[0] - 70) + " " + f(a[1] - 40 + 14 * Math.sin(t * 3)) + " " + f(a[0] - 40) + " " + f(b[1] + 80), "#e8402c", 2.4);
    return s; }
  var REST = { a: "rest", mood: "n" };

  S(0, [MX - 10, 780, 2.0], [MX, 860, 2.5], function (u, d, t) { var s = scene(t, u, {}, [[0, { a: "sew", mood: "happy", look: 0.1, nod: 0.25, turn: 0 }]],
      { arms: function (a, uu) { var p = Math.sin(uu * 4.4); a = a.slice(); a[0] = Object.assign({}, a[0], { to: [a[0].to[0] + 10 * p, a[0].to[1] - 26 * Math.max(0, p)] }); return a; }, after: function (J, tt) { return held(J, tt, u, 1) + needleHeld(J, tt); } });
    return s + pill("أول مكنة خياطة: إيدك", MX, 640, u, d - 2.4, { sz: 22, col: "#ffd23a" }); });
  S(1, [MX, 860, 2.4], [MX - 40, 760, 1.7], function (u, d, t) { var s = scene(t, u, {}, [[0, { a: "sew", mood: "happy", turn: 0, nod: 0.25 }], [1.6, { a: "tired", mood: "tired", turn: 0, slump: 0.5 }]],
      { after: function (J, tt) { return held(J, tt, u + 6, 1) + (u < 1.6 ? needleHeld(J, tt) : ""); } });
    for (var k = 0; k < 6; k++) s += pill("غرزة", MX - 150 + (k % 3) * 150, 1150 + Math.floor(k / 3) * 60 - u * 12, u, 0.6 + k * 0.3, { sz: 18, bg: "#3a3f46" });
    return s + pill("آلاف الغرز!", MX, 420, u, 2.2, { sz: 30, bg: "#c0392b" }); });
  S(2, [560, 1020, 1.15], [640, 920, 1.3], function (u, d, t) { var s = scene(t, u, { mk: clamp(u / 1.4), machine: 1, eyeTop: 1 }, [[0, { a: "rest", mood: "o" }], [1.6, { a: "wheel", mood: "n", look: -0.8 }], [d - 0.6, { a: "wheel", mood: "happy" }]],
      { arms: function (a, uu) { if (uu < 1.9) return a; var c = Math.sin(t * 5) * 6; a = a.slice(); a[0] = Object.assign({}, a[0], { to: [a[0].to[0], a[0].to[1] + c] }); return a; } });
    return s + pz("دراع بينزل ويطلع", [nx, 860], u, 2.4, 22) + pz("العجلة", [WH[0], 960], u, 3.0, 20, { col: "#ffd23a" }) + ring(WH[0], WH[1], 46, u, 2.8, t); });
  S(3, [nx, 1105, 5.2], [620, 900, 1.25], function (u, d, t) { var s = scene(t, u, {}, [[0, REST], [d - 1.8, { a: "shock", mood: "shock", turn: -0.2 }]]);
    return s + pz("الخرم فوق", [nx - 34, 1072], u, 0.5, 8, { bg: "#c0392b" }) + xmark(nx + 34, 1110, u, 2.0, 0.18) + pz("مش هيعدّي!", [520, 770], u, d - 1.2, 24, { bg: "#c0392b" }); });
  S(4, [nx, 1110, 6.0], [nx, 1132, 5.0], function (u, d, t) { var k = clamp((u - 0.4) / 1.4), s = scene(t, u, { eyeK: k, eyeTop: k < 0.05 ? 1 : 0, loop: 1 }, [[0, REST], [d - 1.2, { a: "thumbs", mood: "happy" }]]);
    return s + ring(nx, lerp(1089, 1110, k), 6, u, 0.4, t) + pz("الخرم في الطرف", [nx + 50, 1082], u, 1.2, 7, { col: "#ffd23a" }) + pz("حلقة صغيرة", [nx - 50, 1172], u, d - 2.2, 7, { col: "#7cf2a0" }); });
  S(5, [620, 960, 1.5], [nx, 1150, 4.6], function (u, d, t) { var s = scene(t, u, { looper: 1, kind: "chain", fc0: FC5 }, [[0, { a: "pointL", mood: "happy" }], [1.6, REST]]);
    return s + ring(nx - 4, WY_(BY + 50), 14, u, 1.8, t) + pz("خطاف", [nx + 50, WY_(BY + 82)], u, 2.0, 8, { col: "#ffd23a" }) + pz("غرزة السلسلة", [nx + 70, 1120], u, d - 2.0, 8, { col: "#ffd23a" }); });
  S(6, [nx - 20, 1140, 4.6], [620, 900, 1.25], function (u, d, t) { var un = ease(clamp((u - 0.4) / 1.8)), s = scene(t, u, { unravel: un, kind: "chain" }, [[0, REST], [d - 1.4, { a: "shock", mood: "shock" }]]);
    var ex = WX_(NX + 120); s += P("M" + f(nx) + " " + f(WY_(BY + 2)) + " Q" + f(nx - 30) + " " + f(1180) + " " + f(nx - 60 - 40 * un) + " " + f(1170 - 30 * un), "#e8402c", 2) + K.arrowH(nx - 50, 1180, nx - 110, "#e8402c", 4, un);
    return s + xmark(nx - 20, 1100, u, 2.2, 0.3) + pz("الخياطة اتفكّت!", [520, 760], u, 2.6, 24, { bg: "#c0392b" }); });
  S(7, [nx, hy, 6.0], [nx, hy - 4, 5.0], function (u, d, t) { var s = scene(t, u, { bobbin: clamp(u / 1.6), kind: "" }, [[0, REST], [d - 1.2, { a: "thumbs", mood: "happy" }]]);
    return s + ring(nx, hy, 20, u, 1.6, t) + pz("البوبينة", [nx - 56, hy - 26], u, 1.8, 8, { col: "#ffd23a" }) + pz("خيط تاني", [nx + 56, hy + 30], u, 2.4, 7, { col: "#7cc8ff" }); });
  S(8, [nx, hy - 6, 5.0], [620, 900, 1.25], function (u, d, t) { var s = scene(t, u, { rotary: clamp(u / 0.8), kind: "lock", fc0: FC8 }, [[0, REST], [d - 1.2, { a: "point", mood: "proud" }]]);
    return s + ring(nx, hy, 28, u, 0.4, t) + pz("خطاف بيلف", [nx + 70, hy], u, 0.8, 8, { col: "#ffd23a" }) + pz("الخيطين اتقفلوا", [nx, 1080], u, d - 2.6, 10, { col: "#7cf2a0" }); });
  S(9, [nx, 1128, 5.5], [620, 900, 1.25], function (u, d, t) { var s = scene(t, u, { knot: clamp((u - 0.3) / 2.0) }, [[0, REST], [d - 1.4, { a: "cheek", mood: "worry" }]]);
    return s + xmark(nx - 40, 1100, u, 1.6, 0.2) + pz("نفس الخرم!", [520, 790], u, 1.8, 24, { bg: "#c0392b" }); });
  S(10, [nx, 1140, 5.2], [nx + 10, 1130, 4.2], function (u, d, t) { var s = scene(t, u, { feed: 1, feedIn: clamp(u / 1.2), foot: clamp((u - 2.6) / 1.0) }, [[0, REST], [d - 1.0, { a: "thumbs", mood: "happy" }]]);
    return s + ring(nx, WY_(BY + 14), 24, u, 0.6, t) + pz("أسنان", [nx - 60, WY_(BY + 30)], u, 0.9, 8, { col: "#ffd23a" }) + K.arrowH(nx - 20, WY_(CLOTHT - 30), nx + 30, "#ffd23a", 3, clamp((u - 1.2) / 0.6)) + pz("رِجل بتدوس", [nx + 60, 1090], u, 3.0, 8, { col: "#ffd23a" }); });
  S(11, [600, 960, 1.4], [nx + 20, 1100, 3.6], function (u, d, t) { var s = scene(t, u, { slack: 1, nest: clamp((u - 0.8) / 1.6) }, [[0, { a: "cheek", mood: "worry" }], [1.4, REST]]);
    return s + xmark(nx + 40, 1095, u, 1.8, 0.25) + pz("عُقد!", [nx + 80, 1070], u, 2.0, 12, { bg: "#c0392b" }); });
  S(12, [WX_(HX0 + 40), 1050, 5.0], [620, 900, 1.25], function (u, d, t) { var s = scene(t, u, { tension: 1 }, [[0, REST], [d - 1.4, { a: "point", mood: "proud" }]]);
    var dc = W(HX0 + 46, 990), tl = W(HX0 + 22, 950);
    return s + ring(dc[0], dc[1], 14, u, 0.4, t) + pz("قرصين", [dc[0] + 44, dc[1] + 4], u, 0.6, 8, { col: "#ffd23a" }) + ring(tl[0], tl[1], 10, u, 2.4, t) + pz("دراع الشد", [tl[0] - 50, tl[1] - 20], u, 2.6, 8, { col: "#ffd23a" }); });
  S(13, [600, 980, 1.3], [640, 920, 1.5], function (u, d, t) { var s = scene(t, u, {}, [[0, { a: "rest", mood: "n" }], [0.9, { a: "rest", mood: "worry", look: -0.9, turn: -0.6 }], [d - 1.2, { a: "shrug", mood: "worry", turn: 0 }]]);
    return s + ring(WH[0], WH[1], 50, u, 1.0, t) + xmark(WH[0], WH[1] - 80, u, 1.6, 0.45) + pz("مين يلف؟", [WH[0], 900], u, 1.8, 24, { bg: "#c0392b" }); });
  S(14, [600, 1000, 1.2], [600, 1000, 1.2], function (u, d, t) { var s = '<g filter="url(#blur12)">' + scene(t, u, {}, [[0, { a: "shrug", mood: "n" }]]) + '</g>' + R(-300, -200, 1800, 2600, "#000", { sw: 0, op: 0.35 });
    var k = clamp(u / 0.5), tap = Math.max(0, Math.sin(u * 5)) * 14;
    s += pill("اللينك في البايو ↑", 600, 600, u, 0.2, { sz: 40, bg: "#e8b43a", col: "#1e2226" });
    s += '<g opacity="' + f(k) + '" filter="url(#sh)">' + F("M556 " + f(1500 + tap) + " L562 " + f(800 + tap) + " L650 " + f(800 + tap) + " L662 " + f(1500 + tap) + " Z", "#5f8fb0", { sw: 3 }) + R(556, 786 + tap, 96, 28, "#46708f", { rx: 7, sw: 3 }) + window.PERSON.hand([606, 792 + tap], -Math.PI / 2, "point", -1, 4.6, null, false, 0.35) + '</g>';
    return s; });
  S(15, [600, 1400, 1.05], [580, 1250, 1.2], function (u, d, t) { var s = scene(t, u, { treadle: 1, motor: clamp((u - 2.6) / 0.6) }, [[0, { a: "rest", mood: "n", look: -0.4, nod: 0.2 }], [d - 1.4, { a: "thumbs", mood: "happy" }]], { pedal: u < 2.6 ? Math.sin(clock(t).cyc * Math.PI) : 0 });
    return s + pill("دوّاسة", 735, 1650, u, 0.8, { sz: 26, col: "#ffd23a" }) + ring(560, 1470, 120, u, 0.6, t) + pill("موتور", 485, TY + 30, u, 2.9, { sz: 26, col: "#ffd23a" }); });
  S(16, [720, 820, 1.6], [740, 780, 1.85], function (u, d, t) { var s = scene(t, u, {}, [[0, REST], [0.8, { a: "shrug", mood: "n", tilt: -6, turn: 0 }]]);
    return s + pill("بطيئة؟", MX, 380, u, 0.9, { sz: 32, bg: "#3a3f46" }); });
  S(17, [nx + 20, 1100, 3.6], [620, 900, 1.25], function (u, d, t) { var s = scene(t, u, { blur: 1 }, [[0, REST], [1.6, { a: "shock", mood: "shock" }]]);
    var n = Math.floor(clamp((u - 0.4) / 2.6) * 5500);
    return s + pill(n.toLocaleString("ar-EG") + " غرزة/دقيقة", 560, 560, u, 0.3, { sz: 30, col: "#ffd23a" }) + pill("+٩٠ في الثانية", 560, 650, u, d - 2.2, { sz: 26, col: "#7cf2a0" }); });
  S(18, [nx, 1105, 5.2], [620, 900, 1.25], function (u, d, t) { var h = clamp((u - 0.4) / 2.0), s = scene(t, u, { hot: h }, [[0, REST], [d - 1.6, { a: "shock", mood: "shock" }]]);
    for (var k = 0; k < 4; k++) { var p = (t * 0.9 + k / 4) % 1; s += P("M" + f(nx - 4 + k * 3) + " " + f(1105 - p * 45) + " q5 -7 0 -14 q-5 -7 0 -14", "#9a9a9a", 2.6, ' opacity="' + f((1 - p) * h * 0.8) + '"'); }
    return s + pz("٣٠٠ درجة", [nx - 50, 1078], u, 1.4, 9, { bg: "#c0392b" }) + xmark(nx + 40, 1090, u, 2.2, 0.2); });
  S(19, [nx - 20, 1095, 4.4], [620, 900, 1.25], function (u, d, t) { var s = scene(t, u, { air: clamp(u / 0.8), hot: clamp(1 - u / 2.2) }, [[0, REST], [d - 1.4, { a: "thumbs", mood: "happy" }]]);
    return s + pz("نفخة هوا", [nx - 70, 1050], u, 0.6, 9, { col: "#7cc8ff" }) + vmark(nx - 30, 1140, u, 2.4, 0.22); });
  S(20, [nx - 10, 1105, 3.6], [nx - 30, 1100, 3.0], function (u, d, t) { var s = scene(t, u, { cut: clamp(u / 0.6), zip: clamp((u - 1.5) / 0.6), cover: clamp((u - 3.0) / 0.6), air: 0 }, [[0, REST], [d - 1.0, { a: "point", mood: "happy" }]]);
    return s + pz("سكينة", [nx - 70, 1100], u, 0.4, 10, { col: "#ffd23a" }) + pz("رِجل السوستة", [nx - 90, 1040], u, 1.9, 10, { col: "#ffd23a" }) + pz("غطا شفاف", [nx + 40, 1085], u, 3.3, 10, { col: "#ffd23a" }); });
  S(21, [600, 1000, 1.15], [620, 960, 1.3], function (u, d, t) { var s = scene(t, u, { air: 0 }, [[0, { a: "hold", mood: "proud", turn: 0 }]], { after: function (J, tt) { return shirtHeld(J, tt); } });
    return s + K.confetti(t, 80, 1100, 200, 1300) + pill("مكنة خياطة ✓", 600, 420, u, 0.4, { sz: 34, col: "#7cf2a0" }); });
  S(22, [620, 980, 1.2], [700, 880, 1.5], function (u, d, t) { var s = scene(t, u, {}, [[0, { a: "wave", mood: "happy", tilt: 4, turn: 0 }]], { arms: function (a) { a = a.slice(); a[1] = Object.assign({}, a[1], { to: [a[1].to[0] + 30 * Math.sin(t * 6), a[1].to[1]] }); return a; } });
    return s + pill("الحكاية الجاية؟", MX, 360, u, 0.4, { sz: 30, col: "#ffd23a" }); });
  // the shirt he sewed, held up by its shoulders, hanging below his hands
  function shirtHeld(J, t) { var a = J.wr[0], b = J.wr[1], x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2 + 40, w = Math.abs(b[0] - a[0]) / 2 + 20;
    return '<g filter="url(#sh)">' + F("M" + f(x - w) + " " + f(y) + " L" + f(x - w - 70) + " " + f(y + 80) + " L" + f(x - w - 40) + " " + f(y + 124) + " L" + f(x - w + 6) + " " + f(y + 90) + " L" + f(x - w + 6) + " " + f(y + 300) + " L" + f(x + w - 6) + " " + f(y + 300) + " L" + f(x + w - 6) + " " + f(y + 90) + " L" + f(x + w + 40) + " " + f(y + 124) + " L" + f(x + w + 70) + " " + f(y + 80) + " L" + f(x + w) + " " + f(y) + " Q" + f(x) + " " + f(y + 40) + " " + f(x - w) + " " + f(y) + " Z", "url(#clothG)", { sw: 2.6 }) +
      P("M" + f(x - w + 10) + " " + f(y + 286) + " H" + f(x + w - 10), "#e8402c", 2.6, ' stroke-dasharray="8 6"') + P("M" + f(x) + " " + f(y + 34) + " V" + f(y + 296), INK, 1.8) + C(x + 10, y + 90, 4, "#fff", { st: INK, sw: 1.2 }) + C(x + 10, y + 150, 4, "#fff", { st: INK, sw: 1.2 }) + C(x + 10, y + 210, 4, "#fff", { st: INK, sw: 1.2 }) + '</g>'; }
})();
