/* «تعمل مكنة خياطة إزاي؟» in the «لو» look, on the shared kit (videos/_templates/law/kit.js). Version 2: the machine only.
   Two views, one world:
   • the machine, front view, big: needle head on the left, pillar and handwheel on the right, on a wooden table (world units,
     the 1080×1920 frame at zoom 1). The thread path is drawn on its face, with light dashes running along the thread toward
     the needle so the viewer sees the thread flow.
   • the stitch close-up: a cross-section cut through the needle hole, drawn in its own 1080×1920 frame and shrunk 5× onto the
     needle (camera zoom 5 = the close-up fills the frame). Two cloth layers on the needle plate, the needle, the red needle
     thread, and under the plate the chain looper or the rotary hook round the bobbin case with the blue bobbin thread. The
     stitch forms step by step: loop, hook, round the bobbin, pulled tight in the middle of the cloth. */
(function () {
  var K = window.LAW, clamp = K.clamp, ease = K.ease, lerp = K.lerp, f = K.f, R = K.R, P = K.P, F = K.F, C = K.C, T = K.T, INK = K.INK;
  var pill = K.pill, xmark = K.xmark, vmark = K.vmark, ring = K.ring, shot = K.shot, has = K.has, PI = Math.PI;
  var RED = ["#e8402c", "#7a1a12"], BLUE = ["#3a8ae0", "#123a6a"];
  function thr(d, c, w, x) { return P(d, c[1], w + 3.5, x) + P(d, c[0], w, x) + P(d, "#fff", Math.max(1, w * 0.28), ' opacity=".4"' + (x || "")); }
  function flow(d, w, off, gap) { return P(d, "#fff", Math.max(1.2, w * 0.5), ' stroke-dasharray="' + f(w * 0.9) + ' ' + f(gap || w * 7) + '" stroke-dashoffset="' + f(-off) + '" opacity=".9"'); }
  function pts(a) { return "M" + a.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join(" L"); }

  // ── time: needle cycles, and the cloth fed one stitch per cycle while the feed is on ──
  var LN = window.TIMING.lines;
  function lineAt(t) { var i = 0; while (i < LN.length - 1 && LN[i + 1].start <= t) i++; return i; }
  function rate(t) { var i = lineAt(t), u = t - LN[i].start;
    switch (i) { case 0: return 0.6; case 1: return u < 1.8 ? 0.8 : 0.32; case 2: return 0.8 * clamp((u - 1.4) / 0.6); case 3: return 0.4; case 4: return u < 1.8 ? 0 : 0.42;
      case 5: return 0.45; case 6: case 7: case 13: case 14: return 0; case 8: return 0.3; case 9: return 0.8; case 10: return 0.55; case 11: return 0.8; case 12: return 0.8;
      case 15: return u < 2.6 ? 1.1 : 2.2; case 16: return 1.4; case 17: return 11; case 18: case 19: return 9; case 20: return 1; case 21: return 0.6; default: return 0.5; } }
  function feedOn(t) { var i = lineAt(t), u = t - LN[i].start; return i <= 1 || i === 5 || i === 8 || (i === 10 && u > 1.2) || i === 11 || i === 12 || i >= 15; }
  var DT = 1 / 60, CYC = [0], FD = [0], FO = [1], DUR = window.TIMING.duration + 3;
  for (var it = 1; it * DT <= DUR; it++) { var tt = (it - 1) * DT, c0 = CYC[it - 1], c1 = c0 + rate(tt) * DT;
    CYC.push(c1); FD.push(FD[it - 1] + (Math.floor(c1) > Math.floor(c0) && feedOn(tt) ? 1 : 0)); FO.push(feedOn(tt) ? 1 : 0); }
  function clock(t) { var x = Math.max(0, t / DT), i = Math.min(CYC.length - 2, Math.floor(x)), cyc = lerp(CYC[i], CYC[i + 1], x - i), ph = cyc - Math.floor(cyc);
    var kf = FO[i] && ph > 0.7 ? ease((ph - 0.7) / 0.3) : 0; return { cyc: cyc, ph: ph, fed: FD[i] + kf, n: FD[i] }; }
  function fedAt(line) { return clock(LN[line].start + 0.001).n; }
  var F0 = { run: 0, chain: fedAt(5), lock: fedAt(8) };
  // the rotary hook turns twice per stitch, fast while it carries the loop (phase .58 → .86), slower the rest of the cycle
  function hookAng(cyc) { var n = Math.floor(cyc), ph = cyc - n, g = ph < 0.58 ? (ph + 0.14) / 0.72 : ph < 0.86 ? 1 + (ph - 0.58) / 0.28 : 2 + (ph - 0.86) / 0.72;
    return -90 + 360 * (2 * n + g - 1); }

  // ══════════ the stitch close-up (its own 1080×1920 frame) ══════════
  var HX = 540, CT = 650, MID = 715, CB = 780, PL1 = 830, HC = [540, 1240], RH = 172, RC = 122, RB = 90, SLm = 130;
  function tipM(ph) { return 440 + 650 * (1 - Math.cos(ph * 2 * PI)) / 2; }   // 440 (up) … 1090 (down, inside the hook)
  function holesM(clk, kind) { var n = Math.max(0, clk.n - F0[kind]), off = (clk.fed - F0[kind]) * SLm, xs = [];
    for (var k = 0; k <= n; k++) xs.push(HX + off - k * SLm); return { n: n, xs: xs }; }   // xs[k] = hole k; xs[n] = the hole the needle is in
  function clothM(off) { var s = R(-700, CT, 2480, MID - CT, "url(#clothT)", { sw: 3 }) + R(-700, MID, 2480, CB - MID, "url(#clothB)", { sw: 3 });
    var p = ((off % 34) + 34) % 34;
    for (var x = -700 + p; x < 1780; x += 34) s += P("M" + f(x) + " " + (CT + 8) + " l14 20 M" + f(x + 17) + " " + (CT + 36) + " l14 20 M" + f(x) + " " + (MID + 8) + " l14 20 M" + f(x + 17) + " " + (MID + 36) + " l14 20", "#fff", 2.4, ' opacity=".28"');
    return s; }
  function plateM(b, ph, fdOn) { var s = R(-700, CB, 2480, PL1 - CB, "url(#steelH)", { sw: 3 }) + R(HX - 22, CB, 44, PL1 - CB, "url(#mDeep)", { sw: 2 });
    s += P("M-700 " + (CB + 16) + " H" + (HX - 30) + " M" + (HX + 30) + " " + (CB + 16) + " H1780", "#fff", 3, ' opacity=".5"');
    if (b.feed) { var fk = clamp(b.feedIn == null ? 1 : b.feedIn), up = fdOn && ph > 0.66 ? Math.sin(clamp((ph - 0.66) / 0.34) * PI) : 0, dx = fdOn ? (ph > 0.7 ? ease((ph - 0.7) / 0.3) : 0) * SLm - (ph < 0.3 ? 0 : 0) : 0;
      [[330, 470], [610, 750]].forEach(function (r) { s += R(r[0] - 10, CB + 2, r[1] - r[0] + 60, PL1 - CB - 4, "#2b2f35", { sw: 2, op: fk });   // slots in the plate
        var y = PL1 - 6 - (PL1 - CB + 22) * up * fk + (1 - fk) * 80, x0 = r[0] + dx * 0.35;
        var d = "M" + f(x0) + " " + f(y + 60); for (var k = 0; k < 6; k++) d += " L" + f(x0 + k * 24) + " " + f(y) + " L" + f(x0 + k * 24 + 16) + " " + f(y + 8);
        d += " L" + f(x0 + 6 * 24 + 4) + " " + f(y + 60) + " Z"; s += F(d, "url(#steel)", { sw: 2.4, op: fk }); }); }
    return s; }
  function needleM(t, b, tip, o) {   // vertical; eye near the tip (or at the top: line 3); returns the eye's y in o.ey
    var top = tip - 560, hot = clamp(b.hot || 0), s = "";
    s += R(HX - 34, -900, 68, top - 60 + 900, "url(#steel)", { sw: 3 }) + R(HX - 44, top - 80, 88, 60, "#5a626c", { rx: 8, sw: 3 }) + C(HX + 30, top - 50, 10, "url(#steelR)", { st: INK, sw: 2 });  // needle bar and clamp
    s += R(HX - 22, top - 20, 44, 100, "url(#steel)", { rx: 6, sw: 3 });   // shank
    var col = "url(#steel)";
    s += F("M" + (HX - 15) + " " + f(top + 78) + " L" + (HX + 15) + " " + f(top + 78) + " L" + (HX + 13) + " " + f(tip - 60) + " L" + HX + " " + f(tip) + " L" + (HX - 13) + " " + f(tip - 60) + " Z", col, { sw: 3 });
    s += P("M" + (HX + 5) + " " + f(top + 90) + " L" + (HX + 5) + " " + f(tip - 70), "#6c727a", 2.4);   // the long groove the thread lies in
    if (hot > 0.02) s += '<g opacity="' + f(hot) + '">' + F("M" + (HX - 15) + " " + f(top + 78) + " L" + (HX + 15) + " " + f(top + 78) + " L" + (HX + 13) + " " + f(tip - 60) + " L" + HX + " " + f(tip) + " L" + (HX - 13) + " " + f(tip - 60) + " Z", "#ff6a2a", { sw: 3 }) + C(HX, tip - 120, 110, "url(#redHot)") + '</g>';
    var ey = b.eyeTop ? top + 110 : lerp(top + 110, tip - 46, b.eyeK == null ? 1 : b.eyeK);
    s += '<ellipse cx="' + HX + '" cy="' + f(ey) + '" rx="6" ry="20" fill="#1e2226" stroke="' + INK + '" stroke-width="2"/>';
    o.ey = ey; return s; }
  // the needle thread from above: down the left of the needle into the eye; out of the eye on the right and back to the cloth
  function needleThread(t, b, clk, tip, ey, xs, n, mode) {
    var s = "", flowOff = clk.cyc * 300, sup = [[HX - 24, -900], [HX - 24, ey - 6]];
    var d = pts(sup) + " L" + (HX + 2) + " " + f(ey);
    s += thr(d, RED, 13) + flow(pts(sup), 9, flowOff, 60);
    // the return leg to the last hole on the cloth's top
    var last = mode === "none" ? null : (n >= 1 ? xs[n - 1] : null), rl;
    if (mode === "none") rl = "M" + (HX + 2) + " " + f(ey) + " L" + (HX + 22) + " " + f(ey + 4) + " Q" + (HX + 70) + " " + f(Math.min(ey + 60, CT - 30)) + " " + (HX + 150) + " " + f(Math.min(ey + 80, CT - 6));
    else if (ey < CT - 4) rl = "M" + (HX + 2) + " " + f(ey) + " L" + (HX + 22) + " " + f(ey + 6) + " L" + f(last == null ? HX + 120 : last) + " " + (CT - 4);
    else rl = "M" + (HX + 2) + " " + f(ey) + " L" + (HX + 22) + " " + f(ey) + " L" + (HX + 22) + " " + (CT - 4) + " L" + f(last == null ? HX + 120 : last) + " " + (CT - 4);
    s += thr(rl, RED, 13);
    return s; }
  // finished stitches
  function lockStitches(xs, n, from) { var s = "";
    for (var k = Math.max(1, from || 1); k < n; k++) { var a = xs[k], b = xs[k - 1];
      if (a > 1700) continue;
      s += thr("M" + f(a) + " " + (CT - 4) + " L" + f(b) + " " + (CT - 4), RED, 13) + thr("M" + f(a) + " " + (CB + 4) + " L" + f(b) + " " + (CB + 4), BLUE, 13); }
    for (var j = 0; j < n; j++) { var x = xs[j]; if (x > 1700) continue;
      s += thr("M" + f(x) + " " + (CT - 4) + " L" + f(x) + " " + (MID - 4), RED, 11) + thr("M" + f(x) + " " + (CB + 4) + " L" + f(x) + " " + (MID + 4), BLUE, 11) + knotM(x, 1); }
    return s; }
  function knotM(x, k) { var r = 14 * k; return P("M" + f(x - r) + " " + f(MID - 6) + " C" + f(x - r) + " " + f(MID + 14) + " " + f(x + r) + " " + f(MID + 14) + " " + f(x + r) + " " + f(MID - 6), RED[1], 11) + P("M" + f(x - r) + " " + f(MID - 6) + " C" + f(x - r) + " " + f(MID + 14) + " " + f(x + r) + " " + f(MID + 14) + " " + f(x + r) + " " + f(MID - 6), RED[0], 7) +
    P("M" + f(x - r) + " " + f(MID + 6) + " C" + f(x - r) + " " + f(MID - 14) + " " + f(x + r) + " " + f(MID - 14) + " " + f(x + r) + " " + f(MID + 6), BLUE[1], 11) + P("M" + f(x - r) + " " + f(MID + 6) + " C" + f(x - r) + " " + f(MID - 14) + " " + f(x + r) + " " + f(MID - 14) + " " + f(x + r) + " " + f(MID + 6), BLUE[0], 7); }
  function chainStitches(xs, n, keep) { var s = "", top = Math.min(n, keep == null ? n : keep);
    for (var k = 1; k <= top; k++) { var a = xs[k], b = xs[k - 1]; if (b > 1800) continue;
      var cx = (a + b) / 2, rx = Math.abs(b - a) / 2 + 26;
      s += '<ellipse cx="' + f(cx) + '" cy="' + (CB + 38) + '" rx="' + f(rx) + '" ry="26" fill="none" stroke="' + RED[1] + '" stroke-width="16.5"/><ellipse cx="' + f(cx) + '" cy="' + (CB + 38) + '" rx="' + f(rx) + '" ry="26" fill="none" stroke="' + RED[0] + '" stroke-width="12"/>';
      s += thr("M" + f(a) + " " + (CT - 4) + " L" + f(b) + " " + (CT - 4), RED, 13); }
    for (var j = 0; j <= top; j++) if (xs[j] < 1800) s += thr("M" + f(xs[j]) + " " + (CT - 4) + " L" + f(xs[j]) + " " + (CB + 14), RED, 11);
    return s; }
  function runStitches(xs, n) { var s = "";
    for (var k = 1; k < n; k++) { var a = xs[k], b = xs[k - 1]; if (a > 1700) continue;
      var y = k % 2 ? CT - 4 : CB + 4; s += thr("M" + f(a + 4) + " " + y + " L" + f(b - 4) + " " + y, RED, 13); }
    for (var j = 0; j < n; j++) if (xs[j] < 1700) s += thr("M" + f(xs[j]) + " " + (CT - 4) + " L" + f(xs[j]) + " " + (CB + 4), RED, 10);
    return s; }
  // under the plate: bobbin case, bobbin, rotary hook, and the needle thread's loop
  function hookM(t, b, clk, ph, xs, n) {
    var s = "", bk = clamp(b.bobbin), bx = lerp(HC[0] + 760, HC[0], ease(bk)), cy = HC[1], rk = clamp(b.rotary || 0), ang = hookAng(clk.cyc) * PI / 180;
    if (rk > 0) s += '<g opacity="' + f(rk) + '">' + C(HC[0], cy, RH, "none", { st: "#2a2f35", sw: 34 }) + C(HC[0], cy, RH, "none", { st: "url(#steel)", sw: 26 }) + C(HC[0], cy, RH - 13, "none", { st: INK, sw: 2.4 }) + C(HC[0], cy, RH + 13, "none", { st: INK, sw: 2.4 }) + '</g>';
    // bobbin case and bobbin (slides in from the right in line 7)
    s += '<g filter="url(#sh)">' + C(bx, cy, RC, "url(#caseG)", { st: INK, sw: 3.5 }) + '</g>' + C(bx, cy, RB + 6, "#2b2f35", { st: INK, sw: 2 });
    s += C(bx, cy, RB, "url(#bobbin)", { st: INK, sw: 2.5 });
    for (var r = 0; r < 6; r++) s += C(bx, cy, RB - 8 - r * 8, "none", { st: r % 2 ? BLUE[1] : BLUE[0], sw: 7 });
    var rot = clk.cyc * 40; for (var h = 0; h < 3; h++) { var q = (rot + h * 120) * PI / 180; s += C(bx + Math.cos(q) * 22, cy + Math.sin(q) * 22, 8, "#cfd4da", { st: INK, sw: 2 }); }
    s += C(bx, cy, 14, "url(#steelR)", { st: INK, sw: 2.4 });
    s += R(bx + 70, cy - RC + 6, 34, 70, "url(#steelH)", { rx: 6, sw: 2.4 });   // the tension spring on the case
    // bobbin thread: from the bobbin, under the spring, up through the plate hole and along the cloth's underside to the last stitch
    if (bk > 0.95) { var last = n >= 1 ? xs[n - 1] : HX + 120, bt = pts([[bx + 58, cy - 64], [bx + 88, cy - RC + 20], [bx + 64, cy - RC - 20], [HX + 6, PL1 + 4], [HX + 8, CB + 4], [last, CB + 4]]);
      s += thr(bt, BLUE, 13) + flow(pts([[bx + 58, cy - 64], [bx + 88, cy - RC + 20], [bx + 64, cy - RC - 20], [HX + 6, PL1 + 4]]), 9, clk.cyc * 160, 40); }
    return s; }
  // the needle thread loop: thrown as the needle starts up, caught by the hook's point, carried round the case, pulled up tight
  function loopM(b, clk, ph, tip, ey, xs, n) {
    var s = "", x0 = HX - 4, x1 = HX + 22;
    if (ph < 0.5 || !(b.rotary && b.bobbin >= 1) && ey < PL1 + 30 && ph < 0.86) return "";
    if (b.rotary && b.bobbin >= 1) {
      var ang = hookAng(clk.cyc), cy = HC[1];
      if (ph < 0.58) { var lk = (ph - 0.5) / 0.08, w = 20 + 70 * lk, d = "M" + x1 + " " + f(ey + 6) + " C" + f(x1 + w) + " " + f(ey + 30) + " " + f(x1 + w) + " " + f(ey - 90) + " " + (x1 + 2) + " " + f(Math.max(PL1 + 4, ey - 120));
        return thr(d, RED, 13); }
      var R0 = RC + 22, cx = HC[0], ccy = cy, tight = 0;
      if (ph > 0.86) { tight = ease((ph - 0.86) / 0.14); }
      var a0 = -90, a1 = ph < 0.86 ? ang : -90 + 352;   // leading end follows the hook point
      var xn = n >= 0 ? xs[n] : HX, rr = lerp(R0, 16, tight), cxx = lerp(cx, xn, tight), cyy = lerp(ccy, MID, tight);
      if (ph <= 0.86) { a1 = -90 + 352 * clamp((ph - 0.58) / 0.28); }
      var path = [[x0, PL1 - 2]], N = 28; for (var j = 0; j <= N; j++) { var aa = (a0 + (a1 - a0) * j / N) * PI / 180; path.push([cxx + Math.cos(aa) * rr, cyy + Math.sin(aa) * rr]); }
      path.push([x1, PL1 - 2]);
      if (tight > 0) { path[0] = [xn - 4, lerp(PL1 - 2, MID, tight)]; path[path.length - 1] = [xn + 4, lerp(PL1 - 2, MID, tight)]; }
      s += thr(pts(path), RED, 13);
      if (tight > 0.9) s += knotM(xn, (tight - 0.9) * 10);
      return s; }
    if (b.kind === "chain") return "";
    var lk2 = Math.sin(clamp((ph - 0.5) / 0.45) * PI), w2 = 30 + 120 * lk2, top2 = Math.max(PL1 + 4, ey - 40 - 180 * lk2);
    return thr("M" + x1 + " " + f(ey + 6) + " C" + f(x1 + w2) + " " + f(ey + 40) + " " + f(x1 + w2) + " " + f(top2) + " " + (x1 + 2) + " " + f(top2), RED, 13); }
  function beakM(clk, b) { var a = hookAng(clk.cyc) * PI / 180, k = clamp(b.rotary), q = function (r, d) { return f(HC[0] + Math.cos(a + d) * r) + " " + f(HC[1] + Math.sin(a + d) * r); };
    return F("M" + q(RH - 14, -0.55) + " L" + q(RH + 26, -0.38) + " L" + q(RH + 8, 0.12) + " L" + q(RH - 6, -0.04) + " Z", "#eef1f4", { sw: 3, op: k }); }
  function handNeedle(tip, o) { var top = tip - 520, ey = top + 50;
    o.ey = ey; return F("M" + (HX - 11) + " " + f(top + 10) + " Q" + HX + " " + f(top - 8) + " " + (HX + 11) + " " + f(top + 10) + " L" + (HX + 9) + " " + f(tip - 60) + " L" + HX + " " + f(tip) + " L" + (HX - 9) + " " + f(tip - 60) + " Z", "url(#steel)", { sw: 3 }) +
      '<ellipse cx="' + HX + '" cy="' + f(ey) + '" rx="4.5" ry="18" fill="#1e2226"/>'; }
  // the chain-stitch looper: a hooked finger swinging under the plate; it takes each loop and holds it for the next needle
  function looperM(t, b, clk, ph, xs, n) { var s = "", lx = HX + 30 + 150 * Math.sin(2 * PI * (ph - 0.58)), ly = PL1 + 120;
    s += F("M-200 " + f(ly + 40) + " L" + f(lx - 60) + " " + f(ly + 10) + " Q" + f(lx + 10) + " " + f(ly) + " " + f(lx + 26) + " " + f(ly - 26) + " Q" + f(lx + 30) + " " + f(ly - 40) + " " + f(lx + 14) + " " + f(ly - 34) + " Q" + f(lx) + " " + f(ly - 14) + " " + f(lx - 60) + " " + f(ly - 14) + " L-200 " + f(ly + 6) + " Z", "url(#steelH)", { sw: 3 });
    if (n >= 0 && ph > 0.55 && !b.unravel) { var xn = xs[n], hx = Math.max(lx + 16, xn + 26);
      s += thr("M" + f(xn - 6) + " " + (CB + 14) + " C" + f(xn - 6) + " " + f(ly + 20) + " " + f(hx + 30) + " " + f(ly + 20) + " " + f(hx) + " " + f(ly - 24) + " C" + f(hx - 20) + " " + f(ly - 50) + " " + f(xn + 8) + " " + f(ly - 40) + " " + f(xn + 8) + " " + (CB + 14), RED, 13); }
    return s; }
  function footM(b) { var k = clamp(b.foot), y = lerp(330, CT - 2, ease(k));
    return '<g filter="url(#sh)">' + R(HX - 150, -900, 34, y - 60 + 900, "url(#steel)", { sw: 3 }) + F("M" + (HX - 300) + " " + f(y - 30) + " Q" + (HX - 330) + " " + f(y - 30) + " " + (HX - 340) + " " + f(y - 60) + " L" + (HX - 320) + " " + f(y - 66) + " Q" + (HX - 310) + " " + f(y - 50) + " " + (HX - 290) + " " + f(y - 50) + " L" + (HX - 40) + " " + f(y - 50) + " L" + (HX - 40) + " " + f(y) + " L" + (HX - 300) + " " + f(y) + " Z", "url(#steelH)", { sw: 3 }) +
      F("M" + (HX + 40) + " " + f(y - 50) + " L" + (HX + 230) + " " + f(y - 50) + " L" + (HX + 230) + " " + f(y) + " L" + (HX + 40) + " " + f(y) + " Z", "url(#steelH)", { sw: 3 }) + R(HX - 150, y - 80, 34, 34, "#5a626c", { sw: 2 }) + '</g>'; }

  // one whole close-up frame; mode: "run" (hand needle), "none", "chain", "lock", "knot"
  function macro(t, b, clk, o) {
    o = o || {}; var ph = clk.ph, mode = o.mode || "none", s = "";
    s += R(-800, -1000, 2680, CB + 1000, "url(#mUp)", { sw: 0 }) + (mode === "run" ? R(-800, CB, 2680, 2400, "url(#mUp)", { sw: 0 }) : R(-800, PL1, 2680, 2400, "url(#mDeep)", { sw: 0 }));
    for (var g = 0; g < 9; g++) s += P("M" + (-800 + g * 340) + " " + (PL1 + 60) + " v2200", "#fff", 2, ' opacity=".05"');
    var H = holesM(clk, mode === "knot" || mode === "nest" ? "lock" : (mode === "none" ? "lock" : mode)), xs = H.xs, n = H.n;
    if (mode === "knot") { xs = xs.map(function () { return HX; }); }
    var off = (clk.fed) * SLm;
    if (b.bobbin) s += hookM(t, b, clk, ph, xs, n);
    if (mode === "chain") s += looperM(t, b, clk, ph, xs, n);
    if (mode !== "run") s += plateM(b, ph, FO[Math.min(FO.length - 1, Math.floor(t / DT))]);
    s += clothM(off);
    // the needle
    var tip = o.tip != null ? o.tip : (mode === "run" ? 520 + 330 * (1 - Math.cos(ph * 2 * PI)) / 2 : tipM(ph)), nd = {};
    if (mode === "lock") s += lockStitches(xs, n);
    if (mode === "chain") s += chainStitches(xs, n, o.keep);
    if (mode === "run") s += runStitches(xs, n);
    if (mode === "knot") { var kk = clamp(o.knot || 0); s += lockStitches(holesM(clk, "lock").xs, holesM(clk, "lock").n);
      for (var z = 0; z < 9; z++) { var a = z * 0.9 + kk * 2; s += thr("M" + f(HX + 30 + Math.cos(a) * 40 * kk) + " " + f(CT - 10 - 40 * kk + Math.sin(a) * 30 * kk) + " q" + f(Math.cos(a + 1) * 60 * kk) + " " + f(Math.sin(a + 1) * 40 * kk) + " " + f(Math.cos(a + 2) * 80 * kk) + " " + f(Math.sin(a + 2) * 20 * kk), RED, 10);
        s += thr("M" + f(HX + 30 + Math.cos(a) * 40 * kk) + " " + f(CB + 20 + 30 * kk + Math.sin(a) * 26 * kk) + " q" + f(Math.cos(a + 1) * 50 * kk) + " " + f(Math.sin(a + 1) * 30 * kk) + " " + f(Math.cos(a + 2) * 70 * kk) + " " + f(Math.sin(a + 2) * 16 * kk), BLUE, 10); } }
    var ndl = "", rt = mode === "run" ? -22 : 0;
    ndl = mode === "run" ? handNeedle(tip, nd) : needleM(t, b, tip, nd);
    var thrd = needleThread(t, b, clk, tip, nd.ey, xs, n, mode === "knot" ? "lock" : (mode === "nest" ? "lock" : mode));
    if (mode === "run") { s += '<g transform="rotate(' + rt + ' ' + HX + ' ' + f(tip) + ')">' + ndl + '</g>'; }
    else { s += loopM(b, clk, ph, tip, nd.ey, xs, n) + (b.rotary ? beakM(clk, b) : "") + thrd + ndl; }
    if (mode === "run") {   // the hand needle: the thread runs from its eye up to the hand (off frame) and back down to the last stitch
      var ra = rt * PI / 180, ey = nd.ey, ex = HX + Math.sin(ra) * (tip - ey), eyy = tip - Math.cos(ra) * (tip - ey), last = n >= 1 ? xs[n - 1] : HX + 120;
      s += thr("M" + f(ex) + " " + f(eyy) + " Q" + f(ex - 260) + " " + f(eyy - 200) + " -300 -400", RED, 13) + flow("M-300 -400 Q" + f(ex - 260) + " " + f(eyy - 200) + " " + f(ex) + " " + f(eyy), 9, clk.cyc * 300, 60);
      s += thr("M" + f(ex) + " " + f(eyy) + " Q" + f((ex + last) / 2 + 40) + " " + f(Math.min(eyy, CT) - 40) + " " + f(last) + " " + (CT - 4), RED, 13); }
    if (b.foot) s += footM(b);
    if (o.nest) { var nk = clamp(o.nest); for (var w = 0; w < 8; w++) { var cx = HX + 70 + w * 70, r0 = 22 + (w % 3) * 14;
        s += '<g opacity="' + f(nk) + '">' + thr("M" + f(cx - 30) + " " + (CT - 4) + " C" + f(cx - 40) + " " + f(CT - 30 - r0 * 3 * nk) + " " + f(cx + 40) + " " + f(CT - 30 - r0 * 3 * nk) + " " + f(cx + 30) + " " + (CT - 4), RED, 10) + '</g>'; }
      s += '<g opacity="' + f(nk) + '">' + thr("M" + (HX - 40) + " " + (CB + 30) + " q35 40 70 0 q35 -40 70 0 q35 40 70 0 q35 -40 70 0 q35 40 70 0 q35 -40 70 0", BLUE, 10) + '</g>'; }
    if (b.air) s += airM(t, b);
    if (b.hot) { var hk = clamp(b.hot); for (var sm = 0; sm < 5; sm++) { var p = (t * 0.8 + sm / 5) % 1; s += P("M" + f(HX - 30 + sm * 16) + " " + f(tip - 140 - p * 260) + " q24 -30 0 -60 q-24 -30 0 -60", "#9a9a9a", 8, ' opacity="' + f((1 - p) * hk * 0.7) + '"'); } }
    return s; }
  function airM(t, b) { var k = clamp(b.air), s = '<g opacity="' + f(k) + '">';
    s += P("M1500 -200 Q1000 0 760 260", INK, 52) + P("M1500 -200 Q1000 0 760 260", "#6c727a", 40) + P("M1500 -200 Q1000 0 760 260", "#a9b0b8", 12) + F("M720 236 L790 296 L760 330 L690 270 Z", "url(#steel)", { sw: 3 });
    for (var i = 0; i < 7; i++) { var p = (t * 1.6 + i / 7) % 1, x = lerp(720, HX + 30, p), y = lerp(300, 560 + 120 * Math.sin(i), p);
      s += P("M" + f(x) + " " + f(y) + " q-30 18 -20 50", "#7cc8ff", 16, ' opacity="' + f((1 - p) * 0.9) + '"'); }
    return s + '</g>'; }

  // ══════════ the machine, front view, world units ══════════
  var NXW = 260, BED = 1150, SLW = 24;
  function tipW(ph) { return 1094 + 92 * (1 - Math.cos(ph * 2 * PI)) / 2; }
  var BODY = "M760 1150 L772 806 L340 806 L336 1040 L186 1040 L186 746 Q186 690 244 690 L836 690 Q892 690 892 746 L892 1150 Z";
  function handwheel(x, y, r, a, o) { var s = '<g filter="url(#sh)">' + C(x, y, r, "url(#steelR)", { st: INK, sw: 4 }) + C(x, y, r - 16, "#e4e8ec", { st: INK, sw: 2.4 }) + C(x, y, 20, "url(#steelR)", { st: INK, sw: 3 }) + '</g>';
    for (var k = 0; k < 3; k++) { var q = (a + k * 120) * PI / 180; s += C(x + Math.cos(q) * (r * 0.52), y + Math.sin(q) * (r * 0.52), r * 0.17, "#9aa2ac", { st: INK, sw: 2.4 }); }
    var q2 = a * PI / 180; s += C(x + Math.cos(q2) * (r - 8), y + Math.sin(q2) * (r - 8), 5, "#c0392b");
    return s; }
  function machineW(t, b, clk) {
    var ph = clk.ph, s = "", a = clk.cyc * 360, H = holesM(clk, b.kind === "chain" ? "chain" : "lock"), offW = (clk.fed) * SLW;
    // bed
    s += '<g filter="url(#sh)">' + R(110, 1148, 880, 104, "url(#mBody)", { rx: 14, sw: 4 }) + '</g>' + P("M126 1236 H974", "#c9b894", 5);
    s += F("M110 1150 L134 1126 L1006 1126 L990 1150 Z", "#f8f1e2", { sw: 3 });
    s += F("M176 1148 L188 1129 L356 1129 L348 1148 Z", "url(#steelH)", { sw: 2.4 }) + P("M214 1136 h28 M272 1136 h28 M214 1142 h28 M272 1142 h28", "#4a5058", 3);
    s += b.cover ? F("M356 1148 L362 1129 L454 1129 L450 1148 Z", "#bfe6ff", { sw: 2.4, op: 0.8 }) + C(404, 1139, 7, "url(#bobbin)", { st: INK, sw: 1.5 }) : F("M356 1148 L362 1129 L454 1129 L450 1148 Z", "#cfd4da", { sw: 2.4 });
    s += P("M470 1196 H960", "#c0392b", 5);
    // the bed's front cut open under the needle: the hook and the bobbin
    s += R(150, 1160, 250, 80, "url(#mDeep)", { rx: 8, sw: 3 }) + P("M150 1160 l14 12 M400 1160 l-14 12", "#8a9098", 3);
    var hc = [NXW, 1202];
    if (b.rotary) { var ha = hookAng(clk.cyc) * PI / 180; s += C(hc[0], hc[1], 32, "none", { st: "url(#steel)", sw: 8 }) + C(hc[0], hc[1], 36, "none", { st: INK, sw: 1.6 }) + C(hc[0], hc[1], 28, "none", { st: INK, sw: 1.6 });
      s += F("M" + f(hc[0] + Math.cos(ha) * 32) + " " + f(hc[1] + Math.sin(ha) * 32) + " L" + f(hc[0] + Math.cos(ha - 0.5) * 42) + " " + f(hc[1] + Math.sin(ha - 0.5) * 42) + " L" + f(hc[0] + Math.cos(ha - 0.6) * 33) + " " + f(hc[1] + Math.sin(ha - 0.6) * 33) + " Z", "#e9edf1", { sw: 1.6 }); }
    if (b.bobbin) { var bk = clamp(b.bobbin), bx = lerp(hc[0] + 120, hc[0], ease(bk)); s += C(bx, hc[1], 24, "url(#caseG)", { st: INK, sw: 2 }) + C(bx, hc[1], 16, "url(#bobbin)", { st: INK, sw: 1.5 }) + C(bx, hc[1], 12, "none", { st: BLUE[0], sw: 4 }) + C(bx, hc[1], 5, "#cfd4da", { st: INK, sw: 1.2 });
      if (bk > 0.95) s += P("M" + (hc[0] + 14) + " " + (hc[1] - 14) + " L" + (NXW + 3) + " 1162", BLUE[0], 3); }
    else if (b.kind === "chain") { var lx = NXW + 6 + 22 * Math.sin(2 * PI * (ph - 0.58)); s += F("M150 1214 L" + f(lx - 10) + " 1206 Q" + f(lx + 6) + " 1204 " + f(lx + 8) + " 1196 L" + f(lx - 4) + " 1198 L150 1204 Z", "url(#steelH)", { sw: 1.6 }); }
    // the cloth on the bed: two layers, moving right one stitch at a time; the seam on its top
    var cl = "M120 1146 L140 1122 L790 1122 L770 1146 Z";
    s += F("M118 1152 L138 1128 L788 1128 L768 1152 Z", "url(#clothG2)", { sw: 2.4 }) + F(cl, "url(#clothG)", { sw: 2.4 });
    var p = ((offW % 26) + 26) % 26; for (var x = 130 + p; x < 770; x += 26) s += P("M" + f(x) + " 1127 l8 16", "#fff", 2, ' opacity=".3"');
    // the seam: stitch k sits at NXW + (fed − F0 − k)·SL
    var kind = b.kind === "chain" ? "chain" : "lock", fe = clk.fed - F0[kind], nn = Math.max(0, clk.n - F0[kind]);
    if (b.kind) for (var k2 = Math.max(1, nn - 30); k2 < nn; k2++) { var xA = NXW + (fe - k2) * SLW, xB = NXW + (fe - k2 + 1) * SLW; if (xB > 775) continue; s += P("M" + f(xA + 3) + " 1135 L" + f(xB - 3) + " 1135", RED[1], 6) + P("M" + f(xA + 3) + " 1135 L" + f(xB - 3) + " 1135", RED[0], 3.6); }
    // arm, head and pillar
    s += '<g filter="url(#sh)">' + F(BODY, "url(#mBody)", { sw: 4 }) + '</g>';
    s += P("M250 702 H846", "#fff", 9, ' opacity=".6"') + P("M350 776 H760", "#c0392b", 6) + P("M200 760 V1020", "#fff", 7, ' opacity=".45"');
    s += F("M772 806 L760 1150 L790 1150 L800 806 Z", "#cdbd9c", { sw: 0, op: 0.6 });
    s += R(186, 712, 18, 320, "url(#steel)", { rx: 6, sw: 2.4 });   // the chrome face plate on the head's end
    s += '<g>' + R(470, 726, 220, 40, "#2a2d31", { rx: 18, sw: 2.4 }) + T("إيه الحكاية؟", 580, 756, 26, "#e8c23a") + '</g>';
    // stitch-length dial and reverse lever on the pillar
    s += C(830, 900, 32, "url(#steelR)", { st: INK, sw: 3 }) + C(830, 900, 22, "#f4f6f8", { st: INK, sw: 1.6 }) + P("M830 900 L846 884", INK, 4);
    for (var d = 0; d < 5; d++) { var dq = (-200 + d * 50) * PI / 180; s += P("M" + f(830 + Math.cos(dq) * 26) + " " + f(900 + Math.sin(dq) * 26) + " l" + f(Math.cos(dq) * 6) + " " + f(Math.sin(dq) * 6), INK, 2); }
    s += R(800, 974, 60, 16, "url(#steelH)", { rx: 6, sw: 2.4 });
    // bobbin winder, spool pin and spool on the arm
    s += R(796, 672, 30, 20, "url(#steelH)", { rx: 4, sw: 2 }) + C(840, 676, 12, "url(#steelR)", { st: INK, sw: 2 });
    s += R(696, 612, 8, 80, "url(#steel)", { sw: 2 }) + '<g filter="url(#sh)">' + R(672, 616, 56, 66, "#c0392b", { rx: 6, sw: 3 }) + '</g>' + R(666, 608, 68, 10, "#f4ead6", { rx: 3, sw: 2 }) + R(666, 680, 68, 10, "#f4ead6", { rx: 3, sw: 2 });
    for (var sp = 0; sp < 5; sp++) s += P("M676 " + (628 + sp * 11) + " h48", "#8a1a12", 2);
    s += C(520, 688, 7, "url(#steelR)", { st: INK, sw: 2 }) + C(330, 704, 7, "url(#steelR)", { st: INK, sw: 2 });   // thread guides
    // the needle bar, needle, presser bar and foot
    var tip = b.tipW != null ? b.tipW : tipW(ph), top = tip - 54, ey;
    if (b.blur) { s += R(NXW - 6, 1040, 12, 1188 - 1040, "#cfd4da", { sw: 0, op: 0.7 }) + R(NXW - 2, 1094, 4, 96, "#eef1f4", { sw: 0, op: 0.6 }); ey = 1140; }
    else { s += R(NXW - 6, 1036, 12, top - 1036 + 4, "url(#steel)", { sw: 2 }) + R(NXW - 9, top - 6, 18, 12, "#5a626c", { rx: 2, sw: 1.6 });
      s += F("M" + (NXW - 2.5) + " " + f(top + 6) + " L" + (NXW + 2.5) + " " + f(top + 6) + " L" + (NXW + 2) + " " + f(tip - 6) + " L" + NXW + " " + f(tip) + " L" + (NXW - 2) + " " + f(tip - 6) + " Z", b.hot ? "#ff7a2a" : "url(#steel)", { sw: 1.4 });
      ey = b.eyeTop ? top + 10 : tip - 8; }
    var fy = b.foot ? 1120 : 1112;
    s += R(232, 1036, 8, fy - 1036 - 8, "url(#steel)", { sw: 1.6 }) + (b.zip ? F("M232 " + (fy - 10) + " L246 " + (fy - 10) + " L246 " + fy + " L226 " + fy + " Z", "url(#steelH)", { sw: 1.6 }) : F("M214 " + (fy - 4) + " Q210 " + (fy - 12) + " 222 " + (fy - 12) + " L292 " + (fy - 12) + " L292 " + fy + " L214 " + fy + " Z", "url(#steelH)", { sw: 1.6 }));
    if (b.cut) s += F("M300 1168 l34 -6 l-6 12 Z", "#e9edf1", { sw: 1.6, op: clamp(b.cut) });
    // take-up lever and tension discs (from line 12), then the thread path with its flow
    var tl = 790 - 46 * Math.cos(2 * PI * (ph + 0.06)), path;
    if (b.tension) {
      s += R(208, 724, 14, 136, "#2b2f35", { rx: 6, sw: 2 });
      s += P("M234 " + f(tl + 18) + " L206 " + f(tl), INK, 12) + P("M234 " + f(tl + 18) + " L206 " + f(tl), "#9aa2ac", 7) + C(206, tl, 7, "#e4e8ec", { st: INK, sw: 2 });
      s += '<g filter="url(#sh)">' + '<ellipse cx="300" cy="772" rx="12" ry="24" fill="url(#steelR)" stroke="' + INK + '" stroke-width="2.4"/><ellipse cx="290" cy="772" rx="12" ry="24" fill="url(#steelR)" stroke="' + INK + '" stroke-width="2.4"/>' + R(306, 760, 22, 24, "#3a4048", { rx: 5, sw: 2 }) + '</g>' + C(316, 772, 4, "#e8c23a");
      path = [[700, 610], [520, 684], [330, 700], [296, 748], [294, 796], [264, 820], [206, f(tl)], [226, 1000], [250, 1040], [NXW - 3, ey]]; }
    else path = [[700, 610], [520, 684], [330, 700], [266, 760], [250, 1040], [NXW - 3, ey]];
    if (b.slack) { var sl = Math.sin(t * 5) * 20; path = [[700, 610], [600, 600 + sl], [520, 684], [330, 700], [230 + sl, 900], [250, 1040], [NXW - 3, ey]]; }
    var dp = "M" + path.map(function (q) { return f(+q[0]) + " " + f(+q[1]); }).join(" L");
    s += thr(dp, RED, 3) + flow(dp, 3.4, clk.cyc * 70, 18);
    if (!b.blur && ey < 1126) s += P("M" + (NXW + 1) + " " + f(ey) + " L" + (NXW + 8) + " 1128", RED[0], 2.4);
    // the handwheel, turning with the needle
    s += handwheel(950, 792, 80, a);
    return s; }

  // ── the room and the table ──
  function room(t) {
    var s = R(-1200, -1400, 3480, 3300, "url(#wallT)", { sw: 0 });
    for (var i = 0; i < 34; i++) s += P("M" + (-1180 + i * 110) + " -1400 V1900", "#cdb48e", 3, ' opacity=".35"');
    s += R(70, 420, 420, 18, "#8a5a30", { sw: 3 }) + R(70, 260, 420, 18, "#8a5a30", { sw: 3 });   // two shelves of spools
    var cols = ["#c0392b", "#2f6f9f", "#e2b035", "#3aa05a", "#9a5fb0", "#e07a3a", "#5a6b80", "#d79b8e"];
    for (var sh = 0; sh < 2; sh++) for (var r = 0; r < 6; r++) { var x = 100 + r * 66, y = 260 + sh * 160; s += R(x, y - 64, 40, 64, cols[(r + sh * 3) % 8], { rx: 5, sw: 2.4 }) + R(x - 4, y - 68, 48, 8, "#f4ead6", { rx: 2, sw: 1.6 }) + R(x - 4, y - 6, 48, 8, "#f4ead6", { rx: 2, sw: 1.6 }); }
    s += C(860, 300, 8, "#5a4a3a") + P("M860 300 q-34 90 -12 220 M860 300 q34 80 16 210", "#e8c23a", 14) + P("M860 300 q-34 90 -12 220 M860 300 q34 80 16 210", INK, 1.6, ' stroke-dasharray="2 14"');
    s += P("M300 -1400 V520", INK, 4) + F("M220 600 Q300 500 380 600 Z", "#2f6f5a", { sw: 3 }) + C(300, 600, 18, "#fff6c0", { st: INK, sw: 2 });
    s += '<path d="M220 600 L60 1130 L540 1130 L380 600 Z" fill="url(#lampL)" opacity=".5"/>';
    s += R(-1200, 1900, 3480, 1200, "url(#floorW)", { sw: 3 });
    return s; }
  function table(t, b, clk) { var s = "", a = clk.cyc * 220;
    [[120, 0], [960, 1]].forEach(function (l) { var x = l[0]; s += F("M" + (x - 30) + " 1300 L" + (x + 30) + " 1300 L" + (x + 16) + " 1840 L" + (x + 56) + " 1900 L" + (x - 56) + " 1900 L" + (x - 16) + " 1840 Z", "url(#iron)", { sw: 2.4 }); });
    s += R(120, 1800, 840, 14, "url(#iron)", { sw: 2 });
    if (b.treadle) { var fx = 810, fy = 1600, q = a * PI / 180, cr = [fx + 50 * Math.cos(q), fy + 50 * Math.sin(q)], pd = 14 * Math.sin(q);
      s += '<g filter="url(#sh)">' + C(fx, fy, 140, "url(#iron)", { st: INK, sw: 4 }) + C(fx, fy, 118, "url(#wallT)", { st: INK, sw: 3 }) + C(fx, fy, 26, "url(#iron)", { st: INK, sw: 3 });
      for (var k = 0; k < 6; k++) { var qq = q + k * PI / 3; s += P("M" + f(fx + Math.cos(qq) * 24) + " " + f(fy + Math.sin(qq) * 24) + " L" + f(fx + Math.cos(qq) * 120) + " " + f(fy + Math.sin(qq) * 120), INK, 13) + P("M" + f(fx + Math.cos(qq) * 24) + " " + f(fy + Math.sin(qq) * 24) + " L" + f(fx + Math.cos(qq) * 120) + " " + f(fy + Math.sin(qq) * 120), "#555b62", 7); }
      s += '</g>' + P("M" + f(cr[0]) + " " + f(cr[1]) + " L640 " + f(1856 + pd), INK, 13) + P("M" + f(cr[0]) + " " + f(cr[1]) + " L640 " + f(1856 + pd), "#6c727a", 7);
      s += '<g transform="rotate(' + f(pd * 0.5) + ' 470 1870)">' + R(300, 1846, 360, 26, "url(#iron)", { rx: 6, sw: 3 }) + P("M316 1859 H644", "#8a9098", 2.4, ' stroke-dasharray="10 8"') + '</g>';
      s += P("M670 1600 L870 800 M950 1600 L1030 800", "#5a3416", 6); }
    if (b.motor) { var mk = clamp(b.motor); s += '<g opacity="' + f(mk) + '">' + P("M690 1350 L870 800 M700 1410 L1030 800", "#1e2226", 5) + '<g filter="url(#sh)">' + R(540, 1320, 150, 100, "#3a4048", { rx: 14, sw: 3 }) + R(556, 1336, 80, 68, "#5a626c", { rx: 6, sw: 2 }) + C(694, 1380, 20, "url(#steelR)", { st: INK, sw: 2 }) + '</g>' + P("M540 1400 Q470 1560 380 1700", "#1e2226", 6) + '</g>'; }
    s += '<g filter="url(#sh)">' + R(30, 1250, 1020, 42, "url(#tableTop)", { sw: 3 }) + '</g>' + R(50, 1292, 980, 26, "#8a5a30", { sw: 2.4 });
    return s; }

  // ── a frame of the machine view, and a frame of the close-up laid on the needle ──
  var MZ = 0.2, MC = [NXW, BED + (960 - CB) * MZ];   // the close-up's centre in the world; camera [MC, 5] fills the frame with it
  function wide(t, o) { var b = has(o), clk = clock(t), s = room(t) + table(t, b, clk);
    if (b.machine) { var mk = b.mk == null ? 1 : b.mk; s += '<g transform="translate(0 ' + f((1 - ease(mk)) * -900) + ')" opacity="' + f(clamp(mk * 3)) + '">' + machineW(t, b, clk) + '</g>'; }
    return s; }
  function close(t, u, o, mo) { var b = has(o), clk = clock(t), k = clamp(u / 0.35);
    var s = wide(t, o) + '<g opacity="' + f(k) + '"><g transform="translate(' + NXW + ' ' + BED + ') scale(' + MZ + ') translate(' + (-HX) + ' ' + (-CB) + ')">' + macro(t, b, clk, mo) + '</g></g>';
    return s; }
  function lab(fn) { return '<g transform="translate(' + NXW + ' ' + BED + ') scale(' + MZ + ') translate(' + (-HX) + ' ' + (-CB) + ')">' + fn + '</g>'; }
  window.__sew = { wide: wide, close: close, macro: macro, clock: clock, has: has };

  // ── the build, line by line ──
  K.steps([[2, { machine: 1, eyeTop: 1 }], [4, { eyeTop: 0 }], [5, { kind: "chain" }], [7, { bobbin: 1, kind: "" }], [8, { rotary: 1, kind: "lock" }],
           [10, { feed: 1, foot: 1 }], [12, { tension: 1 }], [15, { treadle: 1, motor: 1 }], [19, { air: 1 }], [20, { cut: 1, zip: 1, cover: 1 }]]);
  var S = shot, CN = [NXW, 1154, 7], CN2 = [NXW, 1151, 7.4], CMH = [NXW, 1194, 6.6], CMH2 = [NXW, 1191, 6.9], WIDE = [540, 980, 1.15], WIDE2 = [560, 960, 1.22];
  function pm(text, x, y, u, u0, sz, o) { return pill(text, x, y, u, u0, Object.assign({ sz: sz }, o || {})); }

  S(0, CN, CN2, function (u, d, t) { return close(t, 1, {}, { mode: "run" }) + lab(pm("أول مكنة خياطة: إيدك", 540, 400, u, d - 2.6, 46, { col: "#ffd23a" }) + pm("الإبرة", 700, 520, u, 0.6, 40)); });
  S(1, CN2, CN, function (u, d, t) { var s = close(t, 1, {}, { mode: "run" }), clk = clock(t), n = Math.floor(clk.n * 37);
    return s + lab(pm(n.toLocaleString("ar-EG") + " غرزة…", 540, 400, u, 0.3, 44) + pm("آلاف الغرز!", 540, 520, u, 2.0, 52, { bg: "#c0392b" })); });
  S(2, [540, 940, 1.0], WIDE, function (u, d, t) { var s = wide(t, { mk: clamp(u / 1.4), machine: 1, eyeTop: 1 });
    return s + ring(950, 792, 70, u, 2.0, t) + pm("العجلة", 950, 660, u, 2.2, 30, { col: "#ffd23a" }) + pm("دراع بينزل ويطلع", 300, 620, u, 2.8, 30); });
  S(3, WIDE, CN, function (u, d, t) { return close(t, u - 1.4, {}, { mode: "none" }) + lab(pm("الخرم فوق!", 640, 400, u, 1.8, 44, { bg: "#c0392b" }) + xmark(780, 560, u, 2.6, 1.3)); });
  S(4, CN, CN2, function (u, d, t) { var k = clamp((u - 0.3) / 1.4);
    return close(t, 1, { eyeK: k, eyeTop: k < 0.02 ? 1 : 0, loop: 1 }, { mode: "none", tip: u < 1.8 ? 440 : null }) + lab(pm("الخرم في الطرف", 620, 400, u, 1.0, 40, { col: "#ffd23a" }) + pm("حلقة صغيرة", 700, 1050, u, 3.4, 40, { col: "#7cf2a0" })); });
  S(5, CN, CN2, function (u, d, t) { return close(t, 1, {}, { mode: "chain" }) + lab(pm("خطاف", 300, 1010, u, 1.0, 40, { col: "#ffd23a" }) + pm("غرزة السلسلة", 540, 1180, u, d - 2.2, 42, { col: "#ffd23a" })); });
  S(6, CN2, CN, function (u, d, t) { var un = ease(clamp((u - 0.5) / 1.8)), clk = clock(t), n = Math.max(0, clk.n - F0.chain), keep = Math.round(n * (1 - un));
    var s = close(t, 1, { unravel: un }, { mode: "chain", keep: keep });
    return s + lab(K.arrowH(700, 560, 900, "#ffd23a", 14, un) + pm("اتفكّت كلها!", 540, 400, u, 2.4, 50, { bg: "#c0392b" })); });
  S(7, CMH, CMH2, function (u, d, t) { return close(t, 1, { bobbin: clamp(u / 1.8), kind: "" }, { mode: "none", tip: 440 }) + lab(ring(540, 1240, 130, u, 1.8, t) + pm("البوبينة", 820, 1120, u, 2.0, 44, { col: "#ffd23a" }) + pm("خيط تاني", 720, 980, u, 2.8, 40, { col: "#7cc8ff" })); });
  S(8, CMH, CMH2, function (u, d, t) { return close(t, 1, { rotary: clamp(u / 0.8) }, { mode: "lock" }) + lab(pm("خطاف بيلف", 730, 1060, u, 0.6, 40, { col: "#ffd23a" }) + pm("الخيطين اتقفلوا في النص", 540, 400, u, d - 2.8, 42, { col: "#7cf2a0" })); });
  S(9, CMH2, CMH, function (u, d, t) { return close(t, 1, {}, { mode: "knot", knot: clamp((u - 0.3) / 2.2) }) + lab(pm("نفس الخرم!", 540, 400, u, 1.6, 50, { bg: "#c0392b" }) + xmark(780, 560, u, 2.2, 1.3)); });
  S(10, CMH, CMH2, function (u, d, t) { return close(t, 1, { feedIn: clamp(u / 1.2), foot: clamp((u - 3.0) / 1.0) }, { mode: "lock" }) + lab(pm("أسنان", 400, 980, u, 0.7, 42, { col: "#ffd23a" }) + K.arrowH(560, 600, 760, "#ffd23a", 12, clamp((u - 1.3) / 0.6)) + pm("رِجل بتدوس", 340, 420, u, 3.6, 40, { col: "#ffd23a" })); });
  S(11, CMH2, CMH, function (u, d, t) { return close(t, 1, { slack: 1 }, { mode: "lock", nest: clamp((u - 0.6) / 1.6) }) + lab(pm("عُقد!", 540, 400, u, 1.8, 52, { bg: "#c0392b" }) + xmark(780, 520, u, 2.2, 1.3)); });
  S(12, [400, 860, 1.6], [330, 870, 2.2], function (u, d, t) { var s = wide(t, {});
    return s + ring(295, 772, 40, u, 0.5, t) + pm("قرصين", 400, 700, u, 0.7, 24, { col: "#ffd23a" }) + ring(206, 790, 30, u, 2.6, t) + pm("دراع الشد", 180, 900, u, 2.8, 22, { col: "#ffd23a" }); });
  S(13, [330, 870, 2.2], WIDE2, function (u, d, t) { return wide(t, {}) + ring(950, 792, 80, u, 1.0, t) + pm("مين يلف العجلة؟", 760, 520, u, 1.6, 34, { bg: "#c0392b" }); });
  S(14, WIDE2, WIDE2, function (u, d, t) { var s = '<g filter="url(#blur12)">' + wide(t, {}) + '</g>' + R(-400, -400, 2000, 2800, "#000", { sw: 0, op: 0.35 });
    var k = clamp(u / 0.5), tap = Math.max(0, Math.sin(u * 5)) * 14;
    s += pill("اللينك في البايو ↑", 560, 560, u, 0.2, { sz: 40, bg: "#e8b43a", col: "#1e2226" });
    s += '<g opacity="' + f(k) + '" filter="url(#sh)">' + F("M516 " + f(1500 + tap) + " L522 " + f(760 + tap) + " L610 " + f(760 + tap) + " L622 " + f(1500 + tap) + " Z", "#5f8fb0", { sw: 3 }) + R(516, 746 + tap, 96, 28, "#46708f", { rx: 7, sw: 3 }) + window.PERSON.hand([566, 752 + tap], -PI / 2, "point", -1, 4.6, null, false, 0.35) + '</g>';
    return s; });
  S(15, [540, 1200, 0.9], [560, 1320, 0.8], function (u, d, t) { var s = wide(t, { treadle: 1, motor: clamp((u - 2.6) / 0.6) });
    return s + pm("دوّاسة", 480, 1780, u, 0.8, 36, { col: "#ffd23a" }) + ring(810, 1600, 150, u, 0.4, t) + pm("سير", 760, 1120, u, 1.4, 30, { col: "#ffd23a" }) + pm("موتور", 615, 1470, u, 2.9, 34, { col: "#ffd23a" }); });
  S(16, [560, 1300, 0.8], WIDE, function (u, d, t) { return wide(t, {}) + pm("بطيئة؟", 560, 480, u, 0.9, 44, { bg: "#3a3f46" }); });
  S(17, WIDE, [300, 1060, 2.0], function (u, d, t) { var s = wide(t, { blur: 1 }), n = Math.floor(clamp((u - 0.4) / 2.6) * 5500);
    return s + pm(n.toLocaleString("ar-EG") + " غرزة/دقيقة", 420, 890, u, 0.3, 26, { col: "#ffd23a" }) + pm("+٩٠ في الثانية", 420, 950, u, d - 2.4, 24, { col: "#7cf2a0" }); });
  S(18, [300, 1060, 2.0], CMH, function (u, d, t) { var h = clamp((u - 0.6) / 2.0);
    return close(t, u - 0.4, { hot: h }, { mode: "lock", tip: 760 + 40 * Math.sin(t * 40) }) + lab(pm("٣٠٠ درجة!", 620, 400, u, 1.6, 50, { bg: "#c0392b" }) + pm("الخيط بيسيح", 620, 500, u, 2.6, 36, { bg: "#c0392b" })); });
  S(19, CMH, CMH2, function (u, d, t) { return close(t, 1, { air: clamp(u / 0.8), hot: clamp(1 - u / 2.2) }, { mode: "lock", tip: 760 + 40 * Math.sin(t * 40) }) + lab(pm("نفخة هوا", 620, 380, u, 0.6, 44, { col: "#7cc8ff" }) + vmark(330, 560, u, 2.6, 1.2)); });
  S(20, [300, 1110, 2.6], [320, 1110, 2.3], function (u, d, t) { var s = wide(t, { cut: clamp(u / 0.6), zip: clamp((u - 1.5) / 0.6) > 0.5 ? 1 : 0, cover: clamp((u - 3.0) / 0.6) > 0.5 ? 1 : 0, air: 0 });
    return s + pm("سكينة", 330, 1205, u, 0.4, 16, { col: "#ffd23a" }) + pm("رِجل السوستة", 210, 1070, u, 1.9, 16, { col: "#ffd23a" }) + pm("غطا شفاف", 410, 1100, u, 3.3, 16, { col: "#ffd23a" }); });
  S(21, [320, 1110, 2.3], WIDE, function (u, d, t) { return wide(t, { air: 0 }) + K.confetti(t, 60, 1020, 250, 1300) + pm("مكنة خياطة ✓", 560, 480, u, 0.4, 44, { col: "#7cf2a0" }); });
  S(22, WIDE, WIDE2, function (u, d, t) { return wide(t, {}) + pm("الحكاية الجاية؟", 560, 480, u, 0.4, 40, { col: "#ffd23a" }); });
})();
