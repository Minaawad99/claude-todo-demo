/* «لو حد فقد الوعي قدامك» — the edit. Gemini stills and clips full bleed, with every label, timer, counter and the
   airway cut drawn here in code. renderAt(t) / VIDEO_END for ../../render.js. Image coords are 0–1 of each image. */
(function () {
  var LN = TIMING.lines, DUR = TIMING.duration;
  var YEL = "#ffd23f", RED = "#ff5a4a", GRN = "#3ecf6e", ORG = "#ff9a2e", WHT = "#ffffff", INK = "#0b1114", BLU = "#7cc8ff";
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function eout(x) { x = clamp(x); return 1 - Math.pow(1 - x, 3); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function f(x) { return (+x).toFixed(1); }
  function T(i, fr) { if (i >= LN.length) return DUR + 0.4; var l = LN[i]; return l.start + (fr || 0) * (l.end - l.start); }
  function LD(i) { return LN[i].end - LN[i].start; }
  var FONT = "Noto Sans Arabic";

  // ───────────────── svg helpers (screen coords) ─────────────────
  function txt(s, x, y, size, col, o) {
    o = o || {};
    return '<text x="' + f(x) + '" y="' + f(y) + '" font-family="' + FONT + '" font-size="' + size + '" font-weight="' + (o.wt || 900) + '" fill="' + col + '" text-anchor="' + (o.anchor || "middle") + '"' +
      (o.st ? ' stroke="' + o.st + '" stroke-width="' + (o.sw || 3) + '" paint-order="stroke" stroke-linejoin="round"' : '') + (o.op != null ? ' opacity="' + o.op.toFixed(3) + '"' : '') + ' direction="rtl">' + s + '</text>';
  }
  function G(tr, s, op) { return '<g' + (tr ? ' transform="' + tr + '"' : '') + (op != null ? ' opacity="' + clamp(op).toFixed(3) + '"' : '') + '>' + s + '</g>'; }
  function pill(s, x, y, size, bg, fg, k, o) {
    k = eout(k); if (k <= 0) return ""; o = o || {};
    var w = s.length * size * .52 + size * 1.3, h = size * 1.75;
    return G('translate(' + f(x) + ' ' + f(y + (1 - k) * 8) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + f(h / 2) + '" fill="' + bg + '"' + (o.stroke ? ' stroke="' + o.stroke + '" stroke-width="1.5"' : '') + '/>' + txt(s, 0, size * .36, size, fg), k);
  }
  // a point on the picture, a leader line, and a label box
  function label(p, q, s, k, col, size) {
    k = clamp(k); if (k <= 0) return ""; col = col || YEL; size = size || 14;
    var kk = eout(k / .5), k2 = eout((k - .25) / .5), w = s.length * size * .5 + 16, h = size * 1.7;
    var mx = lerp(p[0], q[0], kk), my = lerp(p[1], q[1], kk);
    return '<line x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(mx) + '" y2="' + f(my) + '" stroke="' + col + '" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(4.5 * kk) + '" fill="' + col + '" stroke="' + INK + '" stroke-width="1.5"/>' +
      G('translate(' + f(q[0]) + ' ' + f(q[1]) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-h / 2) + '" width="' + f(w) + '" height="' + f(h) + '" rx="7" fill="rgba(8,12,14,.86)" stroke="' + col + '" stroke-width="1.6"/>' + txt(s, 0, size * .36, size, WHT), k2);
  }
  function ring(p, r, k, col, t) {
    k = eout(k); if (k <= 0) return ""; col = col || ORG; var pu = 1 + .08 * Math.sin((t || 0) * 6);
    return '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(r * pu * (1.6 - .6 * k)) + '" fill="none" stroke="' + col + '" stroke-width="3" opacity="' + k.toFixed(2) + '"/>' +
      '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(r * .25) + '" fill="' + col + '" opacity="' + (.9 * k).toFixed(2) + '"/>';
  }
  function cross(x, y, s, k) {
    k = clamp(k); if (k <= 0) return ""; var a = clamp(k / .5), b = clamp((k - .5) / .5);
    return G('translate(' + f(x) + ' ' + f(y) + ')', '<circle r="' + f(s * 1.15) + '" fill="rgba(160,20,20,.35)" stroke="' + RED + '" stroke-width="3" opacity="' + a.toFixed(2) + '"/>' +
      '<path d="M' + f(-s * .6) + ' ' + f(-s * .6) + ' L' + f(lerp(-s * .6, s * .6, a)) + ' ' + f(lerp(-s * .6, s * .6, a)) + '" stroke="' + RED + '" stroke-width="' + f(s * .28) + '" stroke-linecap="round"/>' +
      (b > 0 ? '<path d="M' + f(s * .6) + ' ' + f(-s * .6) + ' L' + f(lerp(s * .6, -s * .6, b)) + ' ' + f(lerp(-s * .6, s * .6, b)) + '" stroke="' + RED + '" stroke-width="' + f(s * .28) + '" stroke-linecap="round"/>' : ''));
  }
  function check(x, y, s, k) {
    k = clamp(k); if (k <= 0) return ""; var a = clamp(k / .4), b = clamp((k - .4) / .6);
    return G('translate(' + f(x) + ' ' + f(y) + ')', '<circle r="' + f(s * 1.15) + '" fill="rgba(20,120,60,.35)" stroke="' + GRN + '" stroke-width="3" opacity="' + a.toFixed(2) + '"/>' +
      '<path d="M' + f(-s * .55) + ' 0 L' + f(lerp(-s * .55, -s * .1, a)) + ' ' + f(lerp(0, s * .45, a)) + (b > 0 ? ' L' + f(lerp(-s * .1, s * .6, b)) + ' ' + f(lerp(s * .45, -s * .5, b)) : '') + '" fill="none" stroke="' + GRN + '" stroke-width="' + f(s * .26) + '" stroke-linecap="round" stroke-linejoin="round"/>');
  }
  function flow(pts, k, col, t, w) { // a dashed arrow that draws along pts and keeps flowing
    k = clamp(k); if (k <= 0) return ""; var d = "M" + pts.map(function (p) { return f(p[0]) + " " + f(p[1]); }).join(" L");
    var e = pts[pts.length - 1], p = pts[pts.length - 2], a = Math.atan2(e[1] - p[1], e[0] - p[0]) * 180 / Math.PI;
    return '<path d="' + d + '" pathLength="1" fill="none" stroke="' + col + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-dasharray="' + k.toFixed(3) + ' 1" opacity=".95"/>' +
      '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="' + ((w || 4) * .45) + '" stroke-dasharray="3 9" stroke-dashoffset="' + f(-t * 40) + '" opacity="' + (.8 * k).toFixed(2) + '"/>' +
      (k > .95 ? G('translate(' + f(e[0]) + ' ' + f(e[1]) + ') rotate(' + f(a) + ')', '<path d="M0 0 L-12 -7 L-12 7 Z" fill="' + col + '"/>') : '');
  }
  function heart(x, y, s, col, beat) { var b = 1 + (beat || 0); return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s * b / 20) + ')', '<path d="M0 8 C-14 -2 -12 -14 -5 -14 C-2 -14 0 -11 0 -9 C0 -11 2 -14 5 -14 C12 -14 14 -2 0 8 Z" transform="scale(1.4)" fill="' + col + '" stroke="' + INK + '" stroke-width="1"/>'); }
  function dim(a) { return '<rect x="-10" y="-10" width="380" height="660" fill="#05090b" opacity="' + clamp(a).toFixed(3) + '"/>'; }

  // ───────────────── the airway cut (lying face up, head on the right, feet off to the left) ─────────────────
  // tilt 0: the tongue's root falls back onto the back of the throat and seals it; tilt 1: chin up, the root lifts, air flows
  function airway(t, tilt, o) {
    o = o || {};
    var k = ease(tilt), SK = "#c99071", CUT = "#e8b2a4", MEAT = "#c96b62", BONE = "#efe3c4", TONG = "#d4505a", AIR = "#0d2433", rot = 9 * k;
    var neck = '<path d="M226 270 C200 278 120 284 20 288 L20 384 C120 386 200 392 264 398 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M226 276 C200 284 120 290 20 293 L20 378 C120 380 200 386 258 390 Z" fill="' + CUT + '"/>' +
      (function () { var r = ""; for (var i = 0; i < 9; i++) r += '<rect x="' + (24 + i * 26) + '" y="352" width="21" height="22" rx="4" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1"/>'; return r; })() +
      '<path d="M20 330 L236 330 L236 342 L20 342 Z" fill="' + MEAT + '" opacity=".9"/>' + txt("المريء", 70, 340, 9, "#fff", { wt: 700, op: .9 }) +
      // the throat: from the mouth down to the back wall, then the windpipe off to the left
      '<path d="M244 262 L266 262 C268 290 266 312 260 336 L236 340 C226 330 214 316 200 314 L20 314 L20 298 L200 298 C216 298 228 290 236 280 Z" fill="' + AIR + '" stroke="#2f5d74" stroke-width="1.5"/>' +
      (function () { var r = ""; for (var i = 0; i < 7; i++) r += '<path d="M' + (30 + i * 24) + ' 298 v16" stroke="#e8d7b8" stroke-width="3.5" stroke-linecap="round" opacity=".85"/>'; return r; })() +
      // back wall of the throat
      '<path d="M236 344 C250 344 262 340 268 330" stroke="' + MEAT + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
    var head = '<path d="M214 264 C226 254 236 252 242 252 L248 256 L254 251 C258 249 261 248 263 247 C266 240 268 233 270 228 C277 233 283 241 287 247 C293 245 297 244 301 245 C311 245 317 247 321 251 C345 263 357 291 353 321 C351 351 337 379 301 393 L262 396 L268 330 L266 262 L244 262 L226 272 Z" fill="' + SK + '" stroke="' + INK + '" stroke-width="2"/>' +
      '<path d="M296 258 C330 262 344 292 340 322 C338 348 326 368 300 378 L284 300 Z" fill="' + BONE + '" stroke="' + INK + '" stroke-width="1"/>' +
      '<path d="M300 266 C326 270 336 296 333 322 C331 344 322 360 302 368 L290 302 Z" fill="#e7bdb6"/>' +
      '<path d="M304 286 c8 -2 12 4 18 2 M298 310 c10 0 12 6 22 4 M302 334 c8 -2 12 4 18 0" stroke="#bb867f" stroke-width="1.3" fill="none"/>' +
      // palate and teeth
      '<path d="M262 252 C270 262 274 276 272 290" stroke="' + BONE + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<rect x="244" y="252" width="4" height="7" rx="1" fill="#fff"/><rect x="255" y="250" width="4" height="7" rx="1" fill="#fff"/>';
    var bx = lerp(250, 228, k), by = lerp(338, 300, k);
    var tongue = '<path d="M236 262 C250 256 264 266 266 284 C268 302 ' + f(bx + 14) + ' ' + f(by + 2) + ' ' + f(bx) + ' ' + f(by) + ' C' + f(bx - 12) + ' ' + f(by - 2) + ' 228 296 230 280 C231 270 232 265 236 262 Z" fill="' + TONG + '" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<path d="M240 266 C252 266 260 280 ' + f(bx + 6) + ' ' + f(by - 8) + '" stroke="#ee8a90" stroke-width="2" fill="none"/>' +
      (o.anchor ? '<path d="M232 282 L218 288" stroke="' + YEL + '" stroke-width="3.5" stroke-linecap="round"/><circle cx="216" cy="289" r="4.5" fill="' + YEL + '" stroke="' + INK + '"/>' : '');
    var air = "";
    if (k > .55) { var a = clamp((k - .55) / .45); for (var i = 0; i < 12; i++) { var u = (t * .55 + i / 12) % 1, x, y;
      if (u < .3) { x = 262; y = lerp(250, 328, u / .3); } else if (u < .4) { var w = (u - .3) / .1; x = lerp(262, 222, w); y = lerp(328, 306, w); } else { x = lerp(222, 20, (u - .4) / .6); y = 306; }
      air += '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="2.8" fill="' + BLU + '" opacity="' + (a * .95).toFixed(2) + '"/>'; } }
    var block = k < .5 ? '<circle cx="254" cy="334" r="' + f(12 + 2 * Math.sin(t * 6)) + '" fill="none" stroke="' + RED + '" stroke-width="3" opacity="' + (1 - k * 2).toFixed(2) + '"/>' : '';
    return G('translate(-205 -150) scale(1.5)', G('translate(0 -10)', neck + G('rotate(' + f(-rot) + ' 262 396)', head + tongue) + air + block));
  }

  // ───────────────── shots ─────────────────
  var CLIPN = { "V1-collapse": 240, "V2-tap": 240, "V4-breathing": 192, "V5-gasp": 192, "V6-cpr-wide": 192, "V7-cpr-close": 192, "V8-shaking-wrong": 192, "V9-water-wrong": 192 };
  var S = [];
  function shot(at, o) { o.t0 = T(at[0], at[1] || 0); S.push(o); return o; }
  function still(name) { return "../gen/" + name + ".jpg"; }

  // 0 — the hook: he collapses
  shot([0, 0], { clip: "V1-collapse", from: .6, rate: 1.65, cam: [[0, .5, .56, 1.0]] });
  // 1 — water on the face / an onion: both wrong
  shot([1, 0], { clip: "V9-water-wrong", from: .3, rate: 1.0, cam: [[0, .5, .5, 1.0]],
    ov: function (u, d, t, P) { return cross(285, 250, 24, (u - .9) / .5) + pill("غلط", 285, 296, 15, RED, WHT, (u - 1.2) / .3); } });
  shot([1, .52], { src: still("I3-onion-wrong"), cam: [[0, .7, .55, 1.25], [3, .72, .56, 1.32]],
    ov: function (u, d, t, P) { var p = P(.83, .55); return cross(p[0], p[1] - 70, 22, (u - .4) / .5) + pill("غلط", p[0], p[1] - 26, 15, RED, WHT, (u - .7) / .3); } });
  // 2 — both waste time
  shot([2, 0], { clip: "V1-collapse", from: 9.9, rate: 0, cam: [[0, .5, .6, 1.05], [3, .5, .6, 1.12]],
    ov: function (u, d, t, P) { var k = eout(u / .4), a = t * 4; return G('translate(180 250)', '<circle r="38" fill="rgba(8,12,14,.8)" stroke="' + RED + '" stroke-width="3"/><path d="M0 0 L' + f(26 * Math.sin(a)) + ' ' + f(-26 * Math.cos(a)) + '" stroke="' + WHT + '" stroke-width="3" stroke-linecap="round"/><circle r="3" fill="' + WHT + '"/>', k); } });
  // 3 — the promise (bumper)
  shot([3, 0], { src: still("P-on-back"), blur: 5, cam: [[0, .5, .58, 1.1]], nocap: 1, nohud: 1,
    ov: function (u, d, t, P) { var k = eout(u / .4), fill = clamp(u / d);
      return dim(.45) + G('translate(180 300)', '<circle r="86" fill="rgba(8,12,14,.75)" stroke="#33424a" stroke-width="8"/>' +
        '<circle r="86" fill="none" stroke="' + ORG + '" stroke-width="8" pathLength="1" stroke-dasharray="' + fill.toFixed(3) + ' 1" transform="rotate(-90)" stroke-linecap="round"/>' +
        txt("إيه الحكاية؟", 0, -4, 30, WHT) + txt("هشرحهالك في دقيقة", 0, 30, 15, YEL), k); } });
  // 4 — why he falls: the brain runs short of blood
  shot([4, 0], { src: still("I4-brain"), cam: [[0, .5, .48, 1.0], [5, .5, .46, 1.08]],
    ov: function (u, d, t, P) { var b = P(.45, .38), n = P(.48, .7), n2 = P(.47, .5), fade = 1 - .7 * clamp((u - d * .45) / 1.2);
      return label(b, [b[0] - 60, b[1] - 92], "المخ", (u - .3) / .6) + G('', flow([n, n2, b], (u - .9) / .9, "#e8433a", t, 5), fade) +
        label(n, [n[0] - 80, n[1] + 40], "الدم رايح للمخ", (u - 1.1) / .6, "#ff7a6e") + pill("دم أقل ← الجسم يفصل", 180, 560, 15, "rgba(8,12,14,.86)", YEL, (u - d * .6) / .4, { stroke: YEL }); } });
  // 5 — a simple faint, or the heart stopped
  shot([5, 0], { src: still("P-on-back"), blur: 6, cam: [[0, .5, .58, 1.1]],
    ov: function (u, d, t, P) {
      function card(x, img, title, col, k, hb) { k = eout(k); if (k <= 0) return ""; return G('translate(' + x + ' ' + f(330 + (1 - k) * 20) + ')',
        '<rect x="-78" y="-110" width="156" height="230" rx="14" fill="rgba(8,12,14,.9)" stroke="' + col + '" stroke-width="2.5"/>' +
        '<clipPath id="cc' + x + '"><rect x="-70" y="-102" width="140" height="160" rx="9"/></clipPath><image href="' + img + '" x="-70" y="-152" width="140" height="250" preserveAspectRatio="xMidYMid slice" clip-path="url(#cc' + x + ')"/>' +
        txt(title, 0, 88, 15, col) + (hb != null ? heart(0, 104 - 2, .55, col, hb) : ''), k); }
      return dim(.35) + card(270, still("s4-recovery"), "إغماءة بسيطة", GRN, (u - .1) / .5) + card(90, still("I13-gasp"), "القلب وقف", RED, (u - d * .48) / .5); } });
  // 6 — ten seconds tell them apart
  shot([6, 0], { src: still("P-on-back"), cam: [[0, .55, .6, 1.25], [3, .6, .6, 1.35]],
    ov: function (u, d, t, P) { var k = eout(u / .3), fill = clamp(u / d);
      return dim(.35) + G('translate(180 290)', '<circle r="64" fill="rgba(8,12,14,.85)" stroke="#33424a" stroke-width="7"/><circle r="64" fill="none" stroke="' + YEL + '" stroke-width="7" pathLength="1" stroke-dasharray="' + fill.toFixed(3) + ' 1" transform="rotate(-90)" stroke-linecap="round"/>' +
        txt("10", 0, 14, 46, WHT, { wt: 900 }) + txt("ثواني", 0, 40, 13, YEL), k); } });
  // 7 — step 1: is the place safe?
  shot([7, 0], { src: still("I5-safety"), cam: [[0, .55, .52, 1.15], [4, .58, .52, 1.22]],
    ov: function (u, d, t, P) { var car = '<path d="M-20 4 L-16 -6 Q-14 -10 -8 -10 L8 -10 Q14 -10 16 -6 L20 4 Z M-22 4 h44 v8 h-44 Z" fill="' + WHT + '"/><circle cx="-12" cy="13" r="4" fill="' + INK + '"/><circle cx="12" cy="13" r="4" fill="' + INK + '"/>',
        bolt = '<path d="M4 -16 L-10 2 L0 2 L-4 16 L10 -2 L0 -2 Z" fill="' + YEL + '"/>';
      function ic(x, y, g, s, k) { k = eout(k); return G('translate(' + x + ' ' + f(y + (1 - k) * 10) + ')', '<circle r="30" fill="rgba(8,12,14,.86)" stroke="' + ORG + '" stroke-width="2"/>' + g + txt(s, 0, 50, 13, WHT, { st: "rgba(0,0,0,.8)" }), k); }
      return ic(280, 250, car, "عربيات؟", (u - .9) / .4) + ic(80, 250, bolt, "كهربا؟", (u - d * .62) / .4) + check(180, 520, 18, (u - d * .85) / .5); } });
  // 8 — step 2: tap the shoulders and shout
  shot([8, 0], { clip: "V2-tap", from: 0, rate: 1.25, cam: [[0, .5, .52, 1.12]],
    ov: function (u, d, t, P) { var k = eout((u - .5) / .3), w = 8 * Math.sin(t * 9);
      return G('translate(' + f(110 + w * .2) + ' 245)', '<path d="M-60 -24 h120 a10 10 0 0 1 10 10 v26 a10 10 0 0 1 -10 10 h-70 l-14 16 l-2 -16 h-34 a10 10 0 0 1 -10 -10 v-26 a10 10 0 0 1 10 -10 Z" fill="' + WHT + '" stroke="' + INK + '" stroke-width="2"/>' + txt("إنت سامعني؟", 0, 6, 17, INK), k) +
        pill("مش بيرد", 250, 560, 15, "rgba(8,12,14,.86)", ORG, (u - d * .7) / .3, { stroke: ORG }); } });
  // 9 — step 3: call 123 on speaker
  shot([9, 0], { src: still("I6-tap-shoulders"), cam: [[0, .55, .55, 1.1], [.4, .55, .55, 1.1], [2.2, .82, .66, 2.1], [9, .82, .66, 2.2]],
    ov: function (u, d, t, P) { var p = P(.86, .685), k = eout((u - 2.1) / .4);
      var phone = G('translate(180 300)', '<rect x="-62" y="-104" width="124" height="208" rx="18" fill="#0e1519" stroke="#cfd8dc" stroke-width="3"/><rect x="-54" y="-92" width="108" height="184" rx="10" fill="#123d2a"/>' +
        txt("الإسعاف", 0, -52, 15, "#bfe8cf") + txt("123", 0, -10, 40, WHT, { wt: 900 }) +
        '<circle cx="0" cy="48" r="20" fill="' + GRN + '"/><path d="M-6 42 h5 l7 -6 v24 l-7 -6 h-5 Z" fill="' + WHT + '"/><path d="M10 40 q6 8 0 16" stroke="' + WHT + '" stroke-width="2" fill="none"/>' + txt("سبيكر", 0, 84, 12, "#bfe8cf"), k);
      return ring(p, 14, (u - 1.9) / .4, GRN, t) + phone; } });
  // 10 — step 4: palm on the forehead, two fingers under the chin, tilt the head back
  shot([10, 0], { src: still("I7-head-tilt"), cam: [[0, .62, .5, 1.05], [4, .62, .5, 1.12]],
    ov: function (u, d, t, P) { var fh = P(.8, .5), ch = P(.49, .5);
      return label(fh, [fh[0] - 40, fh[1] - 110], "كف إيدك على جبهته", (u - .2) / .6) + label(ch, [ch[0] + 20, ch[1] + 120], "صباعين تحت عضمة الدقن", (u - d * .35) / .6, ORG) +
        flow([[ch[0] + 10, ch[1] - 40], [ch[0] + 60, ch[1] - 78], [fh[0] - 20, fh[1] - 70]], (u - d * .7) / .5, GRN, t, 4) + pill("ارفع راسه لورا", 180, 172, 15, GRN, INK, (u - d * .75) / .3); } });
  // 11 — why: the tongue falls back and closes the throat; the tilt opens it
  shot([11, 0], { bg: "#0f171b", nohud: 0,
    ov: function (u, d, t, P) { var tilt = clamp((u - d * .6) / 1.2);
      return airway(t, tilt) + label([164, 255], [290, 190], "اللسان", (u - .2) / .6, "#ff8a92") +
        label(tilt < .5 ? [176, 321] : [60, 294], [100, 190], tilt < .5 ? "الزور اتقفل" : "مجرى النفس مفتوح", (u - .7) / .6, tilt < .5 ? RED : GRN) + (tilt > .7 ? pill("الهوا بيعدّي", 180, 480, 15, BLU, INK, (tilt - .7) / .3) : ""); } });
  // 12 — step 5: look at the chest for ten seconds
  shot([12, 0], { clip: "V4-breathing", from: 0, rate: 1.0, cam: [[0, .55, .55, 1.2]],
    ov: function (u, d, t, P) { var fill = clamp(u / d);
      return pill("ودنك عند بقه", 250, 230, 14, "rgba(8,12,14,.86)", YEL, (u - .1) / .4, { stroke: YEL }) + pill("عينك على صدره", 110, 230, 14, "rgba(8,12,14,.86)", YEL, (u - .6) / .4, { stroke: YEL }) +
        G('translate(180 540)', '<circle r="30" fill="rgba(8,12,14,.86)" stroke="#33424a" stroke-width="5"/><circle r="30" fill="none" stroke="' + YEL + '" stroke-width="5" pathLength="1" stroke-dasharray="' + fill.toFixed(3) + ' 1" transform="rotate(-90)"/>' + txt(String(Math.min(10, 1 + Math.floor(fill * 10))), 0, 8, 22, WHT), eout(u / .3)); } });
  // 13 — breathing: raise the legs about 30 cm, then loosen the collar
  shot([13, 0], { src: still("I11-legs-up"), cam: [[0, .4, .55, 1.1], [3, .36, .55, 1.18]],
    ov: function (u, d, t, P) { var a = P(.075, .615), b = P(.075, .535), k = eout((u - .5) / .6);
      return (k > 0 ? '<path d="M' + f(a[0] - 16) + ' ' + f(a[1]) + ' h28 M' + f(a[0] - 16) + ' ' + f(lerp(a[1], b[1], k)) + ' h28 M' + f(a[0] - 2) + ' ' + f(a[1]) + ' V' + f(lerp(a[1], b[1], k)) + '" stroke="' + YEL + '" stroke-width="2.5"/>' : '') +
        pill("30 سم", a[0] + 50, (a[1] + b[1]) / 2, 15, YEL, INK, (u - 1.0) / .3); } });
  shot([13, .62], { src: still("I12-collar"), cam: [[0, .5, .45, 1.0], [3, .48, .44, 1.08]],
    ov: function (u, d, t, P) { var p = P(.4, .42); return label(p, [p[0] + 70, p[1] + 150], "فك الزرار", (u - .2) / .5); } });
  // 14 — the blood flows back to the brain; most wake within a minute
  shot([14, 0], { src: still("I11-legs-up"), cam: [[0, .45, .56, 1.0], [4, .48, .56, 1.06]],
    ov: function (u, d, t, P) { return flow([P(.1, .54), P(.3, .58), P(.6, .6), P(.85, .6)], (u - .2) / 1.2, "#e8433a", t, 5) + label(P(.86, .6), [290, 230], "المخ", (u - 1.2) / .5) +
        check(180, 520, 16, (u - d * .55) / .5) + pill("أقل من دقيقة", 180, 566, 15, GRN, INK, (u - d * .62) / .3); } });
  // 15 — not awake: the recovery position in four steps
  shot([15, 0], { src: still("s1-arm-out"), cam: [[0, .5, .6, 1.1]], ov: function (u, d, t, P) { var p = P(.66, .73); return label(p, [p[0] - 40, p[1] + 90], "الإيد اللي ناحيتك لفوق", (u - .1) / .5); } });
  shot([15, .38], { src: still("s2-hand-cheek"), cam: [[0, .55, .6, 1.1]], ov: function (u, d, t, P) { var p = P(.86, .63); return label(p, [p[0] - 60, p[1] - 110], "الإيد التانية تحت خده", (u - .1) / .5); } });
  shot([15, .6], { src: still("s3-knee-up"), cam: [[0, .5, .6, 1.1]], ov: function (u, d, t, P) { var p = P(.38, .53); return label(p, [p[0] + 20, p[1] - 110], "الرجل اللي فوق متنية", (u - .1) / .5); } });
  shot([15, .8], { src: still("s4-recovery"), cam: [[0, .55, .6, 1.1]], ov: function (u, d, t, P) { var p = P(.85, .655); return label(p, [p[0] - 60, p[1] - 120], "نيّمه على جنبه · راسه لورا", (u - .1) / .5, GRN); } });
  // 16 — so vomit runs out, not into the lungs
  shot([16, 0], { src: still("s4-recovery"), cam: [[0, .55, .6, 1.1], [.2, .55, .6, 1.1], [2.0, .8, .64, 2.0], [9, .8, .64, 2.05]],
    ov: function (u, d, t, P) { var m = P(.845, .665); return flow([[m[0] - 6, m[1] + 4], [m[0] - 12, m[1] + 40], [m[0] - 14, m[1] + 80]], (u - 1.9) / .5, GRN, t, 4) + pill("بره ← مش في الرئة", 180, 560, 15, GRN, INK, (u - 2.2) / .3); } });
  // 17 — not breathing, or gasping: a different story
  shot([17, 0], { clip: "V5-gasp", from: 0, rate: 1.0, cam: [[0, .55, .45, 1.1], [5, .55, .45, 1.18]], red: function (u, d) { return .85 * clamp((u - d * .5) / .8); },
    ov: function (u, d, t, P) { return pill("مش نفس طبيعي", 180, 540, 16, RED, WHT, (u - d * .3) / .3); } });
  // 18 — the bio line: blur, a hand taps the link
  shot([18, 0], { clip: "V5-gasp", from: 6.5, rate: 0, blur: 8, cam: [[0, .55, .45, 1.15]], nohud: 1,
    ov: function (u, d, t, P) { var k = eout(u / .4), tap = Math.max(0, Math.sin(clamp((u - .9) / 2.4) * Math.PI * 3)), wy = 346 - tap * 12 + (1 - k) * 300, wx = 196;
      var C = PERSON.colors, ang = -Math.PI / 2 - .22, ex = 300, ey = 720;
      // forearm: tapered from the elbow (off screen) to the wrist, with the olive sleeve of the rescuer
      var nx = -(wy - ey), ny = (wx - ex), nl = Math.hypot(nx, ny); nx /= nl; ny /= nl;
      var arm = '<path d="M' + f(wx + nx * 9) + ' ' + f(wy + ny * 9) + ' L' + f(ex + nx * 24) + ' ' + f(ey + ny * 24) + ' L' + f(ex - nx * 24) + ' ' + f(ey - ny * 24) + ' L' + f(wx - nx * 9) + ' ' + f(wy - ny * 9) + ' Z" fill="' + C.skin + '" stroke="' + C.skinD + '" stroke-width="2"/>' +
        '<path d="M' + f(lerp(wx, ex, .62) + nx * 21) + ' ' + f(lerp(wy, ey, .62) + ny * 21) + ' L' + f(ex + nx * 30) + ' ' + f(ey + ny * 30) + ' L' + f(ex - nx * 30) + ' ' + f(ey - ny * 30) + ' L' + f(lerp(wx, ex, .62) - nx * 21) + ' ' + f(lerp(wy, ey, .62) - ny * 21) + ' Z" fill="#6f7a4a" stroke="#3c4226" stroke-width="2"/>';
      var hand = PERSON.hand([wx, wy], ang, "point", 1, 1.7);
      return dim(.35) + pill("اللينك في البايو ↑", 180, 250, 19, YEL, INK, u / .4) + G('', arm + hand, k) +
        (tap > .85 ? '<circle cx="180" cy="250" r="' + f(30 + 40 * (tap - .85)) + '" fill="none" stroke="' + YEL + '" stroke-width="2.5" opacity="' + f(1 - (tap - .85) / .15) + '"/>' : ''); } });
  // 19 — back to the gasp: not breath, the heart has stopped
  shot([19, 0], { src: still("I13-gasp"), cam: [[0, .5, .48, 1.05], [3, .5, .48, 1.12]], red: function () { return .6; },
    ov: function (u, d, t, P) { var m = P(.48, .49); return label(m, [m[0] + 30, m[1] - 140], "دي مش نفس", (u - .1) / .5, RED) +
        G('', heart(180, 545, .9, RED, 0) + txt("القلب وقف", 180, 590, 17, WHT, { st: "rgba(0,0,0,.8)" }), eout((u - d * .45) / .4)); } });
  // 20 — step 6: kneel, heel of the hand mid-chest, other hand on top, arms straight
  shot([20, 0], { src: still("A-cpr"), cam: [[0, .62, .52, 1.25], [5, .63, .53, 1.32]],
    ov: function (u, d, t, P) { var h = P(.665, .585), sh = P(.69, .4);
      return ring(h, 16, (u - .5) / .4, ORG, t) + label(h, [h[0] - 90, h[1] + 100], "كعب الإيد · نص الصدر", (u - .7) / .6, ORG) +
        label(P(.67, .55), [h[0] - 100, h[1] - 150], "الإيد التانية فوقها", (u - d * .45) / .6) +
        (u > d * .7 ? '<line x1="' + f(sh[0]) + '" y1="' + f(sh[1]) + '" x2="' + f(h[0]) + '" y2="' + f(h[1]) + '" stroke="' + GRN + '" stroke-width="2.5" stroke-dasharray="6 5" opacity="' + eout((u - d * .7) / .4).toFixed(2) + '"/>' : '') +
        pill("دراع مفرود · الكتف فوق الإيد", 180, 172, 14, GRN, INK, (u - d * .75) / .3); } });
  // 21–22 — the compressions: 5 cm, 100–120 a minute, don't stop
  var CPR0 = T(21, 0);
  function counter(t, y) { var bt = (t - CPR0) * 110 / 60, n = (Math.floor(bt) % 30) + 1, ph = bt % 1, pulse = ph < .25 ? 1 - ph / .25 : 0;
    return G('translate(180 ' + y + ')', '<rect x="-130" y="-34" width="260" height="68" rx="14" fill="rgba(8,12,14,.88)" stroke="' + ORG + '" stroke-width="2"/>' +
      '<circle cx="96" cy="0" r="' + f(10 + 8 * pulse) + '" fill="' + ORG + '" opacity="' + f(.4 + .6 * pulse) + '"/>' + txt(n + "/30", -70, 12, 30, WHT, { wt: 900 }) +
      txt("عمق 5 سم", 30, -6, 14, YEL) + txt("100 لـ 120 في الدقيقة", 30, 18, 12, WHT)); }
  shot([21, 0], { clip: "V6-cpr-wide", from: 0, rate: 1.0, cam: [[0, .55, .5, 1.1]], ov: function (u, d, t, P) { return G('', counter(t, 545), eout(u / .3)); } });
  shot([22, 0], { clip: "V7-cpr-close", from: .5, rate: 1.0, cam: [[0, .5, .74, 1.55]],
    ov: function (u, d, t, P) { var k = clamp((u - d * .45) / 1.5), w = lerp(180, 162, k);
      return counter(t, 545) + G('translate(180 190)', '<rect x="-100" y="-28" width="200" height="56" rx="12" fill="rgba(8,12,14,.88)" stroke="' + RED + '" stroke-width="2"/>' + txt("كل دقيقة من غير ضغط", 0, -6, 12, WHT) +
        '<rect x="-80" y="6" width="160" height="10" rx="5" fill="#33424a"/><rect x="-80" y="6" width="' + f(w - 20) + '" height="10" rx="5" fill="' + RED + '"/>' + txt("−10%", -92 + 0, 16, 12, RED, { anchor: "end" }), eout((u - d * .45) / .3)); } });
  // 23 — the defibrillator talks you through it
  shot([23, 0], { src: still("I15-aed"), cam: [[0, .65, .58, 1.4], [4, .66, .58, 1.48]],
    ov: function (u, d, t, P) { var a = P(.73, .6), b = P(.64, .64), m = P(.81, .54);
      return label(a, [a[0] + 10, a[1] - 130], "تحت الترقوة اليمين", (u - .3) / .5) + label(b, [b[0] - 30, b[1] + 110], "تحت الباط الشمال", (u - .9) / .5) +
        pill("هيقولك بصوته تعمل إيه", 180, 560, 15, GRN, INK, (u - d * .5) / .3); } });
  // 24 — the myth: swallowing the tongue; a spoon in the mouth
  shot([24, 0], { src: still("I16-spoon-wrong"), cam: [[0, .72, .55, 1.3], [5, .75, .56, 1.4]],
    ov: function (u, d, t, P) { var m = P(.83, .6); return cross(m[0], m[1] - 80, 22, (u - d * .75) / .4) + pill("لأ", m[0], m[1] - 34, 18, RED, WHT, (u - d * .85) / .3); } });
  // 25 — the tongue is fixed: it can't be swallowed; a finger gets bitten
  shot([25, 0], { bg: "#0f171b",
    ov: function (u, d, t, P) { return airway(t, 0, { anchor: 1 }) + label([119, 268], [110, 190], "اللسان متثبت من تحت", (u - .2) / .6, YEL) +
        pill("مستحيل يتبلع", 180, 470, 16, GRN, INK, (u - 1.0) / .3) + pill("وصباعك ممكن يتعض", 180, 515, 14, "rgba(8,12,14,.86)", RED, (u - d * .5) / .3, { stroke: RED }); } });
  // 26 — no water, don't sit him up, don't shake him
  shot([26, 0], { src: still("I17-water-mouth-wrong"), cam: [[0, .7, .58, 1.3]], ov: function (u, d, t, P) { return cross(285, 230, 20, (u - .3) / .4) + pill("مية؟ لأ", 285, 274, 15, RED, WHT, (u - .5) / .3); } });
  shot([26, .38], { src: still("I18-sitting-wrong"), cam: [[0, .6, .55, 1.25]], ov: function (u, d, t, P) { return cross(285, 230, 20, (u - .2) / .4) + pill("تقعّده؟ لأ", 285, 274, 15, RED, WHT, (u - .4) / .3); } });
  shot([26, .68], { clip: "V8-shaking-wrong", from: .4, rate: 1.0, cam: [[0, .5, .5, 1.1]], ov: function (u, d, t, P) { return cross(285, 230, 20, (u - .2) / .4) + pill("ترجّه؟ لأ", 285, 274, 15, RED, WHT, (u - .4) / .3); } });
  // 27 — the recap
  shot([27, 0], { src: still("P-on-back"), blur: 7, cam: [[0, .5, .58, 1.1]], nocap: 1, nohud: 1,
    ov: function (u, d, t, P) {
      var L = LD(27), st = [.0, .1, .2, .33, .55, .72, .85].map(function (x) { return x * L; });
      function chip(s, x, y, w, col, k, fg) { k = eout(k); if (k <= 0) return ""; return G('translate(' + x + ' ' + f(y + (1 - k) * 8) + ')', '<rect x="' + f(-w / 2) + '" y="-18" width="' + w + '" height="36" rx="18" fill="' + col + '"/>' + txt(s, 0, 6, 15, fg || INK), k); }
      function arr(x1, y1, x2, y2, k) { k = eout(k); if (k <= 0) return ""; return '<path d="M' + x1 + ' ' + y1 + ' L' + f(lerp(x1, x2, k)) + ' ' + f(lerp(y1, y2, k)) + '" stroke="#cfd8dc" stroke-width="2.5" marker-end="url(#ah)"/>'; }
      function thumb(img, x, y, col, k) { k = eout(k); if (k <= 0) return ""; return G('translate(' + x + ' ' + y + ')', '<clipPath id="th' + x + '"><rect x="-62" y="-46" width="124" height="92" rx="10"/></clipPath><image href="' + img + '" x="-62" y="-100" width="124" height="220" preserveAspectRatio="xMidYMid slice" clip-path="url(#th' + x + ')"/><rect x="-62" y="-46" width="124" height="92" rx="10" fill="none" stroke="' + col + '" stroke-width="2.5"/>', k); }
      return dim(.55) + '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#cfd8dc"/></marker></defs>' +
        txt("من الآخر", 180, 112, 22, YEL) +
        chip("نادي عليه", 180, 160, 150, WHT, (u - st[0]) / .3) + arr(180, 180, 180, 198, (u - st[1]) / .3) +
        chip("اطلب الإسعاف 123", 180, 218, 190, WHT, (u - st[1]) / .3) + arr(180, 238, 180, 256, (u - st[2]) / .3) +
        chip("شوف النفس", 180, 276, 150, YEL, (u - st[2]) / .3) + arr(150, 296, 92, 330, (u - st[3]) / .3) + arr(210, 296, 268, 330, (u - st[4]) / .3) +
        chip("بيتنفس؟", 90, 350, 120, GRN, (u - st[3]) / .3) + thumb(still("s4-recovery"), 90, 430, GRN, (u - st[3] - .2) / .3) + chip("على جنبه", 90, 500, 120, GRN, (u - st[3] - .4) / .3) +
        chip("مش بيتنفس؟", 270, 350, 130, RED, (u - st[4]) / .3, WHT) + thumb(still("A-cpr"), 270, 430, RED, (u - st[4] - .2) / .3) + chip("اضغط", 270, 500, 120, RED, (u - st[5]) / .3, WHT); } });
  // 28 — the odd fact: a rib may crack; it's normal, keep going
  shot([28, 0], { src: still("I14-cpr-hands"), cam: [[0, .55, .52, 1.1], [6, .55, .53, 1.22]],
    ov: function (u, d, t, P) { var h = P(.56, .55), k = clamp((u - d * .35) / .3);
      var crack = k > 0 ? '<path d="M' + f(h[0] - 30) + ' ' + f(h[1] + 30) + ' l10 -8 l6 10 l10 -12 l8 8" stroke="' + YEL + '" stroke-width="2.5" fill="none" opacity="' + k.toFixed(2) + '"/>' : '';
      return ring(h, 18, (u - .4) / .4, ORG, t) + crack + pill("طقطقة؟ عادي… كمّل", 180, 560, 16, YEL, INK, (u - d * .55) / .3); } });
  // 29 — sign-off
  shot([29, 0], { src: still("P-on-back"), cam: [[0, .5, .58, 1.0], [5, .5, .58, 1.06]], nohud: 1,
    ov: function (u, d, t, P) { return dim(.4) + G('translate(180 300)', txt("10 ثواني", 0, 0, 44, YEL) + txt("بتفرق بين إغماءة… وقلب واقف", 0, 38, 16, WHT), eout((u - .3) / .5)); } });
  // 30 — ask box
  shot([30, 0], { src: still("s4-recovery"), blur: 8, cam: [[0, .5, .6, 1.1]], nocap: 1, nohud: 1,
    ov: function (u, d, t, P) { var k = eout(u / .4), car = (Math.floor(t * 2) % 2) ? 1 : 0;
      return dim(.55) + G('translate(180 310)', '<rect x="-150" y="-70" width="300" height="140" rx="16" fill="rgba(8,12,14,.9)" stroke="' + YEL + '" stroke-width="2"/>' + txt("قولولنا…", 0, -30, 20, YEL) + txt("عايزين تعرفوا حكاية إيه", 0, 4, 17, WHT) + txt("المرة الجاية؟", 0, 32, 17, WHT) +
        '<rect x="-60" y="44" width="120" height="2" fill="#5b6a70"/><rect x="' + (-2) + '" y="38" width="2" height="16" fill="' + YEL + '" opacity="' + car + '"/>', k); } });

  for (var i = 0; i < S.length; i++) S[i].t1 = i + 1 < S.length ? S[i + 1].t0 : DUR + 3;
  var VIDEO_END = DUR + 0.2; window.VIDEO_END = VIDEO_END;

  // ───────────────── captions ─────────────────
  var REP = [["العشر ثواني", "الـ10 ثواني"], ["مية تلاتة وعشرين", "123"], ["عشر ثواني", "10 ثواني"], ["تلاتين سنتي", "30 سم"], ["خمسة سنتي", "5 سم"], ["مية لمية وعشرين", "100 لـ 120"], ["عشرة في المية", "10%"]];
  var KEY = /^(الإسعاف|اضغط\.?|جنبه|جنبه:|الشهقة|القلب|وقف\.?|مستحيل|غلط|السبيكر\.?|الأمان)$/;
  var CH = [];
  LN.forEach(function (l, li) {
    var s = l.text; REP.forEach(function (r) { s = s.split(r[0]).join(r[1].replace(/ /g, " ")); });
    var words = s.split(/\s+/).filter(Boolean), chunks = [], cur = [];
    words.forEach(function (w, wi) { cur.push(w); var end = /[،؟:.…!]$/.test(w);
      if ((end && cur.length >= 2) || cur.length >= 4 || wi === words.length - 1) { chunks.push(cur); cur = []; } });
    var tot = chunks.reduce(function (a, c) { return a + c.join(" ").length; }, 0), acc = 0;
    chunks.forEach(function (c) { var len = c.join(" ").length; CH.push({ li: li, t0: l.start + (l.end - l.start) * acc / tot, t1: l.start + (l.end - l.start) * (acc + len) / tot, w: c }); acc += len; });
  });
  CH.forEach(function (c, i) { if (CH[i + 1] && CH[i + 1].li === c.li) c.t1 = CH[i + 1].t0; else c.t1 = Math.min(c.t1 + .25, CH[i + 1] ? CH[i + 1].t0 : 1e9); });
  var capEl = document.getElementById("cap"), capCur = -1;
  function renderCap(t, hide) {
    var ci = -1; for (var i = 0; i < CH.length; i++) if (t >= CH[i].t0 - .05 && t < CH[i].t1) { ci = i; break; }
    if (hide || ci < 0) { capEl.style.display = "none"; capCur = -1; return; }
    capEl.style.display = "block"; var c = CH[ci];
    capEl.className = c.li <= 2 ? "hook" : "";
    if (ci !== capCur) { capEl.innerHTML = c.w.map(function (w) { var cls = /\d/.test(w) || KEY.test(w) ? "y" : (/^لأ/.test(w) ? "r" : ""); return '<span class="' + cls + '">' + w + '</span>'; }).join(" "); capCur = ci; }
    var sp = capEl.children, n = sp.length;
    for (var j = 0; j < n; j++) { var wt = c.t0 + (c.t1 - c.t0) * j / n * .85; sp[j].style.opacity = (t < wt ? .3 : .3 + .7 * eout((t - wt) / .18)).toFixed(3); }
  }

  // ───────────────── HUD: clock and steps ─────────────────
  var STEPS = [[7, "المكان أمان؟"], [8, "نادي عليه"], [9, "اطلب الإسعاف"], [10, "افتح الزور"], [12, "شوف النفس"], [13, "بيتنفس؟ على جنبه"], [17, "مش بيتنفس؟"], [20, "اضغط على الصدر"], [23, "جهاز الصدمات"]];
  var DOT = [0, 1, 2, 3, 4, 5, 5, 5, 6];
  var hud = document.getElementById("hud"), clock = document.getElementById("clock"), stepEl = document.getElementById("step"), stepK = document.getElementById("stepk"), stepS = document.getElementById("steps"), dots = document.getElementById("dots");
  dots.innerHTML = "<i></i><i></i><i></i><i></i><i></i><i></i><i></i>";
  var COLL = 2.5;
  function renderHud(t, sh) {
    var on = t >= T(2, 0) - .2 && t < T(27, 0) && !sh.nohud, a = on ? 1 : 0;
    hud.style.opacity = a; if (on) { var s = Math.max(0, t - COLL), m = Math.floor(s / 60), ss = Math.floor(s % 60); clock.textContent = (m < 10 ? "0" : "") + m + ":" + (ss < 10 ? "0" : "") + ss; }
    var si = -1; for (var i = 0; i < STEPS.length; i++) if (t >= T(STEPS[i][0], 0) - .1) si = i;
    var son = si >= 0 && t < T(24, 0) && !sh.nohud;
    stepEl.style.opacity = son ? 1 : 0;
    if (son) { stepK.textContent = "الخطوة " + (DOT[si] + 1) + " من 7"; stepS.textContent = STEPS[si][1];
      stepS.style.color = si === 6 ? RED : si === 5 ? GRN : WHT;
      for (var d = 0; d < 7; d++) dots.children[d].className = d < DOT[si] ? "d" : d === DOT[si] ? "c" : ""; }
  }

  // ───────────────── background layers ─────────────────
  var L = [document.getElementById("L0"), document.getElementById("L1")], IM = [document.getElementById("I0"), document.getElementById("I1")];
  function srcAt(sh, t) {
    if (sh.src) return sh.src; if (!sh.clip) return null;
    var n = CLIPN[sh.clip], fr = Math.floor((sh.from + Math.max(0, t - sh.t0) * sh.rate) * 24) + 1; fr = Math.max(1, Math.min(n, fr));
    return "fr/" + sh.clip + "/" + ("000" + fr).slice(-4) + ".jpg";
  }
  function camAt(sh, u) {
    var K = sh.cam || [[0, .5, .5, 1]]; if (K.length === 1 || u <= K[0][0]) return K[0].slice(1);
    for (var i = 0; i < K.length - 1; i++) if (u < K[i + 1][0]) { var k = ease((u - K[i][0]) / (K[i + 1][0] - K[i][0])); return [lerp(K[i][1], K[i + 1][1], k), lerp(K[i][2], K[i + 1][2], k), lerp(K[i][3], K[i + 1][3], k)]; }
    return K[K.length - 1].slice(1);
  }
  function place(img, sh, u) {
    var w = img.naturalWidth || 720, h = img.naturalHeight || 1280, c = camAt(sh, u), s0 = Math.max(360 / w, 640 / h), Sc = s0 * c[2];
    var tx = 180 - c[0] * w * Sc, ty = 320 - c[1] * h * Sc;
    tx = Math.min(0, Math.max(360 - w * Sc, tx)); ty = Math.min(0, Math.max(640 - h * Sc, ty));
    img.style.width = w + "px"; img.style.height = h + "px"; img.style.transform = "translate(" + tx.toFixed(2) + "px," + ty.toFixed(2) + "px) scale(" + Sc.toFixed(5) + ")";
    return function (nx, ny) { return [tx + nx * w * Sc, ty + ny * h * Sc]; };
  }
  function setSrc(img, src) { if (!src) { img.style.display = "none"; img._s = null; return Promise.resolve(); } img.style.display = "block"; if (img._s === src) return Promise.resolve(); img._s = src; img.src = src; return img.decode().catch(function () {}); }

  var XF = 0.28, ov = document.getElementById("ov"), red = document.getElementById("red");
  window.renderAt = function (t) {
    var i = 0; while (i < S.length - 1 && t >= S[i + 1].t0) i++;
    var cur = S[i], prev = i > 0 && t < cur.t0 + XF ? S[i - 1] : null, kx = prev ? ease((t - cur.t0) / XF) : 1;
    return Promise.all([setSrc(IM[0], prev ? srcAt(prev, t) : null), setSrc(IM[1], srcAt(cur, t))]).then(function () {
      document.body.style.background = cur.bg || "#0d1417";
      var Pc = place(IM[1], cur, t - cur.t0); L[1].style.opacity = kx.toFixed(3); L[1].style.filter = cur.blur ? "blur(" + cur.blur + "px) brightness(.8)" : "none";
      var out = "";
      if (prev) { var Pp = place(IM[0], prev, t - prev.t0); L[0].style.opacity = 1; L[0].style.filter = prev.blur ? "blur(" + prev.blur + "px) brightness(.8)" : "none";
        if (prev.ov) out += G('', prev.ov(t - prev.t0, prev.t1 - prev.t0, t, Pp), 1 - kx); }
      else L[0].style.opacity = 0;
      if (cur.ov) out += G('', cur.ov(t - cur.t0, cur.t1 - cur.t0, t, Pc), kx);
      ov.innerHTML = out;
      red.style.opacity = cur.red ? cur.red(t - cur.t0, cur.t1 - cur.t0).toFixed(3) : 0;
      renderCap(t, cur.nocap);
      renderHud(t, cur);
    });
  };
})();
