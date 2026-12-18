/* «الغواصة تايتن» — the shots, one or more per script line (line numbers from ../script.txt; 0, 41 and 45 are the real
   recordings). Drawings come from draw.js (TT) and the person kit (PERSON); the link-in-bio hook from LINKHOOK. */
(function () {
  var Z = TT, F = TT, LN = window.TIMING.lines;
  function L(i) { return i >= LN.length ? window.TIMING.duration + 1.5 : LN[i].start; }
  function D(i) { return L(i + 1) - L(i); }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function eout(x) { x = clamp(x); return 1 - Math.pow(1 - x, 3); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function f(n) { return (+n).toFixed(1); }
  function hash(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  var SH = [];
  function shot(i, cam, draw, o) { SH.push({ a: typeof i === "number" ? L(i) - .2 : i[1], cam: cam, draw: draw, hud: o && o.hud }); }
  function push(a, b, z0, z1) { return function (u, d) { var k = ease(u / d); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(z0, z1, k)]; }; }
  function at(u, u0, d) { return ease((u - u0) / (d || .45)); }
  // labels: appear on time, with a dark halo
  function lab(u, u0, px, py, lx, ly, txt, col) { var k = clamp((u - u0) / .5); if (k <= 0) return ""; var w = txt.length * 8.2 + 18, ex = lerp(px, lx, clamp(k * 1.6)), ey = lerp(py, ly, clamp(k * 1.6)), ax = lx < px ? lx + w / 2 : lx - w / 2;
    return '<g opacity="' + k.toFixed(3) + '"><path d="M' + px + ' ' + py + ' L' + f(lerp(px, ax, clamp(k * 1.6))) + ' ' + f(ey) + '" stroke="#000" stroke-width="3.4" opacity=".55"/><path d="M' + px + ' ' + py + ' L' + f(lerp(px, ax, clamp(k * 1.6))) + ' ' + f(ey) + '" stroke="#f4efe2" stroke-width="1.2"/><circle cx="' + px + '" cy="' + py + '" r="3.2" fill="#f4efe2" stroke="#121419" stroke-width="1.2"/>' +
      (k > .5 ? '<rect x="' + f(lx - w / 2) + '" y="' + (ly - 12) + '" width="' + f(w) + '" height="23" rx="5" fill="' + (col || "#121419") + '" stroke="#f4efe2" stroke-width=".8"/><text x="' + lx + '" y="' + (ly + 5) + '" text-anchor="middle" style="font:800 12.5px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text>' : '') + '</g>'; }
  function big(u, u0, txt, x, y, sz, col) { var k = clamp((u - u0) / .5); if (k <= 0) return ""; return '<g opacity="' + k.toFixed(3) + '" transform="translate(0 ' + f((1 - eout(k)) * 10) + ')">' + F.T(txt, x, y, sz, col || "#f2c230", { font: "'Noto Serif'", wt: 700, ltr: 1, st: "rgba(0,0,0,.75)", sw: 5 }) + '</g>'; }
  function word(u, u0, txt, x, y, sz, col) { var k = clamp((u - u0) / .5); if (k <= 0) return ""; return '<g opacity="' + k.toFixed(3) + '">' + F.T(txt, x, y, sz, col || "#fff", { st: "rgba(0,0,0,.7)", sw: 5 }) + '</g>'; }
  function chip(u, u0, x, y, txt, col, sz) { var k = clamp((u - u0) / .4); if (k <= 0) return ""; sz = sz || 14; var w = txt.length * sz * .62 + 22; return '<g opacity="' + k.toFixed(3) + '"><rect x="' + f(x - w / 2) + '" y="' + (y - sz) + '" width="' + f(w) + '" height="' + (sz * 1.75) + '" rx="7" fill="' + (col || "#121419") + '" stroke="#f4efe2" stroke-width=".8"/><text x="' + x + '" y="' + f(y + sz * .38) + '" text-anchor="middle" style="font:800 ' + sz + 'px \'Noto Sans Arabic\';fill:#fbf8f1">' + txt + '</text></g>'; }
  function rec(t, src, y) { y = y || 96; var b = ""; for (var i = 0; i < 24; i++) { var h = 4 + 20 * Math.abs(Math.sin(t * (5 + hash(i) * 6) + i)); b += '<rect x="' + (72 + i * 9) + '" y="' + f(y + 30 - h / 2) + '" width="5" height="' + f(h) + '" fill="#e0662f"/>'; }
    return '<rect x="40" y="' + (y - 18) + '" width="280" height="66" rx="8" fill="#0b0f18" opacity=".82"/><circle cx="300" cy="' + (y - 1) + '" r="5" fill="#e23a2a" opacity="' + (Math.sin(t * 6) > 0 ? 1 : .3) + '"/><text x="288" y="' + (y + 4) + '" text-anchor="start" style="direction:rtl;font:800 13px \'Noto Sans Arabic\';fill:#fff">تسجيل حقيقي · ' + src + '</text>' + b; }
  function card(u, u0, file, x, y, w, h, rot, cap) { var k = clamp((u - u0) / .5); if (k <= 0) return ""; return '<g opacity="' + k.toFixed(3) + '" transform="translate(' + x + ' ' + f(y + (1 - eout(k)) * 14) + ') rotate(' + rot + ')"><rect x="' + (-w / 2 - 5) + '" y="' + (-h / 2 - 5) + '" width="' + (w + 10) + '" height="' + (h + 26) + '" fill="#f6f1e4" stroke="#121419" stroke-width="1.4"/><image href="../photos/' + file + '" x="' + (-w / 2) + '" y="' + (-h / 2) + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid slice"/><text x="0" y="' + (h / 2 + 15) + '" text-anchor="middle" style="font:800 9.5px \'Noto Sans Arabic\';fill:#3a3428">' + (cap || "صورة حقيقية") + '</text></g>'; }

  // ── shared scenes ──
  var RUSH = { top: "shirt", feet: "shoes", colors: { shirt: "#22324a", shirtD: "#16223a", pants: "#2a2d36", pantsD: "#1c1e24", hair: "#a8a39a", hairL: "#d0ccc4" } };
  var SUL = { top: "tshirt", colors: { shirt: "#2a4a7a", shirtD: "#1a3050", hair: "#1a1410", skin: "#c98f66", skinD: "#9c6a48" } };
  function hook(t, u) { return F.deep(t, { n: 160, op: .85 }) + F.rays(t, 180, -40, 5, 360, .07) + F.titanicBow(110, 500, .95, t) + F.beam(40, 250, 62, 300, 80, .55) + F.snow(t, 80, 77, .95) + F.titan(205 - u * 2, 215 + u * 5, .8, { t: t, lights: 1, rot: 10 }) + '<circle cx="245" cy="345" r="64" fill="url(#ttGlow)" opacity=".22"/>' + F.controller(245, 345 + 4 * Math.sin(t * 1.5), .42, { rot: -14, stick: [Math.sin(t * 2), -.5] }); }
  function rush(t, face, arms) { return F.R(0, 0, 360, 640, "#1c2a3a", { s: 0 }) + F.rays(t, 260, -80, 4, 500, .08) + PERSON.front({ x: 180, y: 690, s: 2.25, outfit: RUSH, breath: .5, face: Object.assign({ stubble: true }, face || {}), head: { turn: -.25 + .05 * Math.sin(t * .6) }, arms: arms || [{ rel: [30, 150], hand: "relaxed" }, { to: [280, 470 + 8 * Math.sin(t * 2)], hand: "open" }] }).svg; }
  function lower(name, sub) { return '<rect x="0" y="390" width="360" height="54" fill="#0b0f18" opacity=".85"/><rect x="0" y="390" width="8" height="54" fill="#e23a2a"/>' + F.T(name, 20, 412, 13, "#fff", { font: "'Noto Serif'", a: "start", ltr: 1 }) + F.T(sub, 20, 432, 11, "#c9d3dc", { font: "'Noto Serif'", a: "start", ltr: 1 }); }
  function surfaceShip(t, o) { o = o || {}; return F.surface(t, 230) + F.polarPrince(o.x || 170, 232, o.s || .62, t, { lars: o.lars !== false }) + F.R(-60, 270, 480, 420, "url(#ttDeep)", { s: 0, op: .75 }) + F.snow(t, 30, 5, .4); }
  function bow(t, o) { o = o || {}; return F.deep(t, { n: 80 }) + F.rays(t, 200, -60, 5, 500, .07) + F.titanicBow(o.x || 150, o.y || 430, o.s || 1.2, t) + F.beam(-20, 200, 30, 420, 120, .5) + F.snow(t, 70, 31, .95); }
  function five(t) { var s = ""; [[-90, "#22324a"], [-58, "#3a2a2a"], [-26, "#2a3a2a"], [6, "#3a3a4a"], [38, "#2a2a3a"]].forEach(function (p, i) { s += PERSON.front({ x: p[0], y: 22, s: .14, legs: "sit", outfit: { top: "sweater", colors: { shirt: p[1], shirtD: "#0d0f12", pants: "#1a1c20", pantsD: "#0d0f12" } }, face: { mouth: i % 2 ? "smile" : "neutral" }, vol: .6 }).svg; }); return s; }
  function bust(x, s, outfit, face, extra, t) { var r = PERSON.front({ x: x, y: 560, s: s, outfit: outfit, face: face, breath: .4, head: { turn: .1 * Math.sin(t * .7 + x) }, arms: [{ rel: [16, 150], hand: "relaxed" }, { rel: [-16, 150], hand: "relaxed" }] }), h = r.joints.head, g = r.svg;
    if (extra === "mustache") g += '<path d="M' + f(h[0] - 8 * s) + ' ' + f(h[1] + 13 * s) + ' q' + f(8 * s) + ' ' + f(-5 * s) + ' ' + f(16 * s) + ' 0 q' + f(-8 * s) + ' ' + f(4 * s) + ' ' + f(-16 * s) + ' 0Z" fill="#f4f1ea" stroke="#121419" stroke-width="1"/>';
    if (extra === "glasses") g += '<g fill="rgba(200,230,255,.25)" stroke="#121419" stroke-width="1.6"><rect x="' + f(h[0] - 14 * s) + '" y="' + f(h[1] - 5 * s) + '" width="' + f(11 * s) + '" height="' + f(8 * s) + '" rx="2"/><rect x="' + f(h[0] + 3 * s) + '" y="' + f(h[1] - 5 * s) + '" width="' + f(11 * s) + '" height="' + f(8 * s) + '" rx="2"/></g>';
    return g; }
  function theFive(t) { return bust(52, .82, { top: "shirt", colors: { shirt: "#3a4a5a", shirtD: "#26323e", hair: "#f0ede6", hairL: "#fff", skin: "#e8b89a" } }, { mouth: "smile" }, "mustache", t) + bust(124, .86, RUSH, { stubble: true, mouth: "smile" }, "", t) +
    bust(196, .84, { top: "sweater", colors: { shirt: "#5a4a3a", shirtD: "#3a2e24", hair: "#9a9590", hairL: "#c0bcb6" } }, { mouth: "neutral" }, "glasses", t) + bust(262, .85, { top: "shirt", colors: { shirt: "#e8eef3", shirtD: "#bccbd6", hair: "#1e1814", skin: "#b98058", skinD: "#8e5a3c" } }, { mouth: "smile", stubble: true }, "", t) +
    bust(326, .8, SUL, { mouth: "neutral", brows: "worried" }, "", t); }
  function sul(t, face) { var r = PERSON.front({ x: 180, y: 730, s: 2.25, outfit: SUL, breath: .5, face: face || { mouth: "smile", brows: "worried", look: [0, .4] }, head: { nod: .15 }, arms: [{ to: [150, 545], hand: "relaxed" }, { to: [214, 545], hand: "relaxed" }] }); return F.R(0, 0, 360, 640, "#2a2f3a", { s: 0 }) + '<circle cx="180" cy="420" r="220" fill="url(#ttGlow)" opacity=".2"/>' + r.svg + F.rubik(182, 540, 1.1, { rot: -6 + 4 * Math.sin(t * 1.3) }); }
  function screenSc(t, msgs, dead) { return F.R(0, 0, 360, 640, "#0e1620", { s: 0 }) + '<circle cx="180" cy="300" r="200" fill="url(#ttGlow)" opacity=".1"/>' + F.screen(180, 300, 1.05, t, { msgs: msgs, dead: dead }); }
  function search(t, u) { return F.surface(t, 330) + F.aurora(lerp(120, 230, clamp(u / 5)), 150, .72, t) + F.polarPrince(90, 340, .35, t, { flip: true, lars: false }) + F.polarPrince(290, 350, .28, t, { lars: false }); }
  function podium(t) { return F.R(0, 0, 360, 640, "#1a2230", { s: 0 }) + F.R(0, 0, 360, 380, "#2a3a52", { s: 0 }) + F.T("U.S. COAST GUARD", 180, 220, 18, "#c9d3dc", { font: "'Noto Serif'", ltr: 1, op: .5 }) +
    PERSON.front({ x: 180, y: 560, s: 1.45, breath: .5, outfit: { top: "shirt", tie: true, epaulettes: true, colors: { shirt: "#1f2f52", shirtD: "#121c36", tie: "#0a0c10", pants: "#1a2a4a", pantsD: "#0f1a30", hair: "#5a4a3a" } }, face: { mouth: Math.sin(t * 9) > 0 ? "open" : "neutral" }, arms: [{ to: [112, 468], hand: "relaxed" }, { to: [248, 468], hand: "relaxed" }] }).svg + F.podium(180, 470, 1.05) +
    [0, 1, 2, 3].map(function (k) { var p = (t * .7 + k / 4) % 1; return '<circle cx="' + f(30 + k * 90) + '" cy="' + f(600 - p * 20) + '" r="' + f(10 + p * 20) + '" fill="#fff" opacity="' + (p < .08 ? .7 : 0) + '"/>'; }).join(""); }
  function debris(t, u) { return F.deep(t, { n: 50 }) + F.seabed(t, 380, { lit: [190, 470] }) + F.beam(-20, 300, 20 + 6 * Math.sin(t * .5), 400, 90, .8) + F.tailCone(230, 470, .9, t) + F.dome(90, 540, .7, { fibres: true, rot: 10 }); }

  // ═════════ the shots ═════════
  // 0 — the real voice of Stockton Rush over the hook frame: Titan's lamps in the black water above the Titanic
  shot(0, push([180, 320], [180, 330], 1.0, 1.14), function (u, d, t) { return hook(t, u); }, { hud: function (t) { return rec(t, "CBS · 2022", 392); } });
  // 1 — the voice is real: the owner of the sub, on TV a year before
  shot(1, push([180, 330], [180, 320], 1.12, 1.0), function (u, d, t) { return rush(t, { mouth: Math.sin(t * 8) > .2 ? "open" : "neutral", brows: "raised", look: [-.2, 0] }) + lower("STOCKTON RUSH · OceanGate CEO", "CBS Sunday Morning · 2022"); });
  // 2 — 18 June 2023, mid-Atlantic: the support ship at dawn
  shot(2, push([180, 300], [190, 310], 1.0, 1.08), function (u, d, t) { return surfaceShip(t) + word(u, .3, "١٨ يونيو ٢٠٢٣", 180, 80, 30) + word(u, .8, "المحيط الأطلنطي", 180, 112, 17, "#f2c230") + lab(u, 1.4, 110, 216, 70, 170, "السفينة الأم", "#b52a22"); });
  // 3 — right above the Titanic, nearly four kilometres down: the camera dives
  shot(3, push([180, 300], [180, 360], 1.0, 1.05), function (u, d, t) { var k = clamp(u / d); return surfaceShip(t) + F.titanicBow(170, 520, .55, t) + '<path d="M300 236 V' + f(lerp(240, 430, k)) + '" stroke="#f2c230" stroke-width="2" stroke-dasharray="6 5"/>' + big(u, 1.2, "3,800 م", 290, 400, 26); });
  // 4 — five people going down to see her, $250,000 a seat
  shot(4, push([180, 330], [180, 320], 1.0, 1.1), function (u, d, t) { return F.R(0, 0, 360, 640, "#1e2a36", { s: 0 }) + F.rays(t, 180, -60, 5, 500, .06) + theFive(t) + big(u, D(4) * .55, "$250,000", 180, 180, 38) + word(u, D(4) * .6, "الكرسي الواحد", 180, 214, 16); });
  // 5 — the irony: the place where a ship was once called unsinkable
  shot(5, push([180, 330], [200, 320], 1.0, 1.1), function (u, d, t) { return bow(t) + word(u, D(5) * .5, "«ما بتغرقش»", 180, 120, 40); });
  // 6 — how does a sub vanish after an hour and a half while the world searches four days?
  shot(6, push([180, 320], [180, 330], 1.0, 1.08), function (u, d, t) { return F.deep(t, { n: 120 }) + F.titan(180, 300, .6, { t: t, lights: .5 + .5 * Math.abs(Math.sin(t * 2)), op: lerp(1, .15, clamp(u / d)) }) + big(u, .4, "1:30", 100, 180, 34, "#fff") + big(u, D(6) * .55, "4 أيام", 260, 180, 30); });
  // 7 — and why did no one say the answer was known from day one?
  shot(7, push([180, 320], [180, 320], 1.1, 1.18), function (u, d, t) { var k = clamp(u / d); return F.deep(t, { n: 90 }) + F.rays(t, 180, -60, 4, 520, .07) + F.titan(lerp(-40, 400, k), 150, .35, { t: t, lights: .6, op: .6 }) + F.snow(t, 60, 17, .8) + F.G("translate(180 330) scale(" + (1 + .05 * Math.sin(t * 3)).toFixed(3) + ") rotate(" + (4 * Math.sin(t * 1.4)).toFixed(2) + ")", F.T("؟", 0, 30, 160, "#f2c230", { st: "rgba(0,0,0,.6)", sw: 8 })); });
  // 8 — hour by hour; it starts with the man who built the sub
  shot(8, push([180, 330], [180, 320], 1.0, 1.08), function (u, d, t) { return rush(t, { mouth: "neutral" }) + word(u, .4, "ساعة بساعة", 180, 120, 26); });
  // 9 — Stockton Rush, engineer, owner of OceanGate
  shot(9, push([180, 320], [180, 330], 1.05, 1.15), function (u, d, t) { return rush(t, { mouth: "smile" }, [{ rel: [30, 150], hand: "relaxed" }, { to: [250, 520], hand: "thumb" }]) + lower("STOCKTON RUSH", "OceanGate · Everett, Washington"); });
  // 10 — his dream: ordinary people down to the Titanic in a sub he built
  shot(10, push([180, 320], [180, 300], 1.0, 1.1), function (u, d, t) { return F.deep(t, { n: 90 }) + F.titanicBow(170, 650, .6, t) + F.titan(lerp(120, 200, clamp(u / d)), 280, .7, { t: t, lights: 1, rot: 8 }); });
  // 11 — a carbon-fibre tube with two titanium domes
  shot(11, push([180, 310], [190, 300], 1.0, 1.1), function (u, d, t) { return F.R(0, 0, 360, 640, "#0d1a26", { s: 0 }) + F.rays(t, 180, -40, 4, 400, .05) + F.titan(196, 300, .92, { t: t, cut: at(u, .5, .8), people: five(t), lights: .4 }) + lab(u, 1.0, 200, 270, 210, 150, "ألياف كربون", "#121419") + lab(u, D(11) * .55, 60, 300, 90, 170, "قبة تيتانيوم", "#4a6f8a") + lab(u, D(11) * .62, 268, 300, 300, 450, "قبة تانية", "#4a6f8a"); });
  // 12 — inside: no seats, five on the floor, one small window
  shot(12, push([170, 300], [165, 302], 1.3, 1.45), function (u, d, t) { return F.R(0, 0, 360, 640, "#0d1a26", { s: 0 }) + F.titan(196, 300, .92, { t: t, cut: 1, people: five(t), lights: .4 }) + lab(u, .5, 180, 330, 170, 400, "مفيش كراسي", "#e0662f") + lab(u, D(12) * .6, 25, 300, 60, 240, "شباك واحد", "#4a6f8a"); });
  // 13 — the hatch, bolted from outside
  shot(13, push([180, 310], [180, 320], 1.1, 1.0), function (u, d, t) { var bolts = "", n = Math.floor(clamp((u - .3) / 2) * 16); for (var b = 0; b < 16; b++) { var a = b / 16 * 6.283, bx = 180 + Math.cos(a) * 118, by = 320 + Math.sin(a) * 118; bolts += F.C(bx, by, 7, b < n ? "url(#ttTi)" : "#2a2f35", { w: 1.4 }); }
    return F.R(0, 0, 360, 640, "#1b2a36", { s: 0 }) + F.C(180, 320, 140, "url(#ttTi)", { w: 2.4 }) + F.C(180, 320, 104, "url(#ttDome)", { w: 2 }) + F.C(180, 320, 40, "url(#ttGlass)", { w: 2 }) + F.C(180, 320, 48, "none", { s: "#d9dde0", w: 3 }) + bolts +
      F.G('translate(318 228) rotate(' + f(40 + 25 * Math.sin(t * 4)) + ')', '<rect x="-6" y="0" width="12" height="120" rx="5" fill="url(#ttSilver)" stroke="#121419" stroke-width="1.6"/><path d="M-16 -6 h32 v14 h-10 v-8 h-12 v8 h-10Z" fill="url(#ttSilver)" stroke="#121419" stroke-width="1.6"/>') + lab(u, .6, 286, 232, 290, 130, "مسامير من برا", "#e0662f"); });
  // 14 — steered with a wireless game pad
  shot(14, push([180, 300], [180, 300], 1.0, 1.12), function (u, d, t) { return F.R(0, 0, 360, 640, "#141a22", { s: 0 }) + '<circle cx="180" cy="300" r="200" fill="url(#ttGlow)" opacity=".18"/>' + F.controller(180, 300, .92, { rot: -6, stick: [Math.sin(t * 2), -.6] }) + lab(u, .6, 134, 330, 80, 230, "عصاية التحكم", "#4a6f8a") + card(u, D(14) * .45, "controller.jpg", 250, 150, 140, 94, 4, "صورة حقيقية · نفس الموديل"); });
  // 15 — the experts warned him; his director of operations reported it unsafe… and was fired
  shot(15, push([180, 310], [180, 320], 1.0, 1.08), function (u, d, t) { var s = F.R(0, 0, 360, 640, "#1c2028", { s: 0 }) + F.G('translate(180 300) rotate(-3)', F.R(-120, -150, 240, 300, "#f6f4ee", { w: 2 }) + F.T("SAFETY REPORT · 2018", 0, -120, 13, "#333", { font: "'Noto Serif'", ltr: 1 }) + [0, 1, 2, 3, 4, 5, 6, 7].map(function (k) { return F.R(-96, -96 + k * 24, 150 + 40 * hash(k), 5, "#9aa1a8", { s: 0 }); }).join("") + F.T("NOT SAFE", 0, 120, 30, "#e23a2a", { font: "'Noto Serif'", ltr: 1 }));
    return s + (u > D(15) * .65 ? F.G('translate(180 300) rotate(-18)', '<rect x="-120" y="-30" width="240" height="60" fill="none" stroke="#e23a2a" stroke-width="6"/>' + F.T("FIRED", 0, 16, 40, "#e23a2a", { font: "'Noto Serif'", ltr: 1 }), clamp((u - D(15) * .65) / .3)) : ""); });
  // 16 — the Boeing engineer's chart with a skull at 4 km
  shot(16, push([180, 300], [200, 280], 1.0, 1.15), function (u, d, t) { return F.R(0, 0, 360, 640, "#1c2028", { s: 0 }) + F.email(180, 300, 1.05) + lab(u, D(16) * .5, 250, 250, 290, 150, "خطر", "#e23a2a"); });
  // 17 — a third expert: you are repeating what they said about the Titanic… "unsinkable"
  shot(17, push([180, 320], [180, 330], 1.0, 1.1), function (u, d, t) { return bow(t, { x: 150 }) + word(u, D(17) * .6, "«ما بتغرقش»", 180, 120, 40); });
  // 18 — remember those words
  shot(18, push([180, 300], [180, 300], 1.3, 1.4), function (u, d, t) { var r = (t * 1.2) % 1; return bow(t, { x: 150 }) + F.T("«ما بتغرقش»", 180, 120, 40, "#f2c230", { st: "rgba(0,0,0,.7)", sw: 6 }) + '<rect x="' + f(60 - r * 10) + '" y="' + f(80 - r * 6) + '" width="' + f(240 + r * 20) + '" height="' + f(56 + r * 12) + '" rx="10" fill="none" stroke="#f2c230" stroke-width="2" opacity="' + (1 - r).toFixed(2) + '"/>'; });
  // 19 — Rush: you are killing innovation in the name of safety
  shot(19, push([180, 320], [180, 320], 1.0, 1.12), function (u, d, t) { return rush(t, { mouth: "open", brows: "angry" }, [{ rel: [30, 150], hand: "relaxed" }, { to: [260, 480 + 10 * Math.sin(t * 3)], hand: "point" }]) + word(u, .6, "«الابتكار»", 180, 120, 30, "#f2c230"); });
  // 20 — a year before, a loud crack in the hull on the way up
  shot(20, push([180, 325], [180, 320], 1.0, 1.0), function (u, d, t) { return rush(t, { mouth: Math.sin(t * 7) > .1 ? "open" : "neutral", brows: "raised", look: [.15, 0] }, [{ rel: [30, 150], hand: "relaxed" }, { to: [250, 470], hand: "open" }]) + lower("STOCKTON RUSH", "CBS · 2022") + word(u, D(20) * .6, "لقاء تلفزيوني", 180, 120, 24, "#f2c230"); });

  shot(21, push([180, 320], [180, 312], 1.04, 1.12), function (u, d, t) { return rush(t, { mouth: Math.sin(t * 9) > 0 ? "open" : "neutral", brows: "raised", look: [-.1, 0] }, [{ rel: [30, 150], hand: "relaxed" }, { to: [255 + 8 * Math.sin(t * 2.5), 470], hand: "open" }]) + word(u, 1.2, "«الأمان مجرد إهدار»", 180, 178, 26, "#f2c230"); }, { hud: function (t) { return rec(t, "ستوكتون راش · ٢٠٢٢", 392); } });

  shot(22, push([180, 300], [180, 300], 1.1, 1.25), function (u, d, t) { var hit = clamp((u - D(22) * .55) / .25), sh = hit > 0 && hit < 1 ? 4 * Math.sin(u * 60) : 0; return F.deep(t, { n: 90 }) + F.G('translate(' + f(sh) + ' 0)', F.titan(180, lerp(360, 280, clamp(u / d)), .8, { t: t, lights: 1, crack: hit > 0 ? .6 : 0 })) + (hit > 0 ? [0, 1, 2].map(function (k) { var r = ((u - D(22) * .55) * 120 + k * 40) % 160; return '<circle cx="180" cy="300" r="' + f(r) + '" fill="none" stroke="#ffefc0" stroke-width="2" opacity="' + (1 - r / 160).toFixed(2) + '"/>'; }).join("") : "") + word(u, D(22) * .55, "طَقّة!", 180, 140, 34, "#f2c230"); });
  // 21 — the sensors showed the hull had changed… and the dives went on
  shot(23, push([180, 300], [180, 300], 1.0, 1.1), function (u, d, t) { return F.R(0, 0, 360, 640, "#0e1620", { s: 0 }) + F.G('translate(180 300)', F.R(-140, -90, 280, 180, "#1b2028", { rx: 8, w: 2 }) + '<path d="M-120 60 L-40 20 L0 -10 L20 40 L120 0" fill="none" stroke="#e23a2a" stroke-width="2.4"/><path d="M-120 60 L120 -40" fill="none" stroke="#6ed88a" stroke-width="1.6" stroke-dasharray="5 4"/>' + F.T("STRAIN · DIVE 80", 0, -64, 12, "#7fb3d0", { font: "'Noto Serif'", ltr: 1 }) + (function () { var x = -120 + ((t * 70) % 240); return '<path d="M' + f(x) + ' -80 V80" stroke="#7fb3d0" stroke-width="1.4" opacity=".7"/>' + F.C(x, -40 + 20 * Math.sin(t * 5), 4, "#e23a2a", { w: 1 }); })()) + F.rays(t, 180, -60, 3, 400, .05) + F.snow(t, 40, 23, .5) + lab(u, .8, 200, 290, 280, 450, "حاجة اتغيرت", "#e23a2a"); });
  // 22 — 8:30 a.m.: the five go in and the hatch is bolted
  shot(24, push([180, 360], [180, 300], 1.0, 1.1), function (u, d, t) { return surfaceShip(t, { s: .9, x: 200 }) + word(u, .3, "٨:٣٠ الصبح", 180, 90, 28); });
  // 23 — Rush at the controls; Nargeolet, the Titanic expert
  shot(25, push([90, 420], [120, 400], 1.6, 1.5), function (u, d, t) { return F.R(0, 0, 360, 640, "#1e2a36", { s: 0 }) + theFive(t) + chip(u, .3, 124, 340, "راش", "#121419", 11) + chip(u, D(25) * .4, 52, 340, "نارجوليه", "#4a6f8a", 11) + big(u, D(25) * .6, "35+", 60, 280, 30); });
  // 24 — Hamish Harding, who flew to space a year before
  shot(26, push([196, 420], [196, 410], 1.7, 1.6), function (u, d, t) { return F.R(0, 0, 360, 640, "#1e2a36", { s: 0 }) + theFive(t) + chip(u, .3, 196, 340, "هاردينج", "#4a6f8a", 11) + F.G('translate(250 330)', '<path d="M0 -40 L8 -20 L8 20 L-8 20 L-8 -20Z" fill="url(#ttSilver)" stroke="#121419" stroke-width="1.4"/><path d="M-4 20 q4 20 8 0" fill="#f08a2f"/>', clamp((u - .8) / .5)); });
  // 25 — Shahzada Dawood and his son Suleman, 19
  shot(27, push([290, 420], [295, 410], 1.7, 1.6), function (u, d, t) { return F.R(0, 0, 360, 640, "#1e2a36", { s: 0 }) + theFive(t) + chip(u, .3, 262, 340, "شاهزاده", "#5e653a", 11) + chip(u, D(27) * .55, 326, 340, "سليمان ١٩", "#e0662f", 11); });
  // 26 — he was scared… but it was Father's Day
  shot(28, push([180, 380], [180, 360], 1.0, 1.08), function (u, d, t) { return sul(t, { mouth: "neutral", brows: "worried", look: [.2, .1] }) + chip(u, D(28) * .55, 90, 120, "عيد الأب", "#5e653a", 16); });
  // 27 — he took a Rubik's cube to solve it by the Titanic
  shot(29, push([180, 420], [182, 480], 1.0, 1.4), function (u, d, t) { return sul(t) + lab(u, .6, 200, 520, 290, 420, "مكعب روبيك", "#e0662f") + chip(u, D(29) * .6, 180, 150, "رقم قياسي", "#4a6f8a", 15); });
  // 28 — his mother was meant to go… she gave her seat to her son
  shot(30, push([180, 320], [180, 320], 1.0, 1.08), function (u, d, t) { return surfaceShip(t, { s: .9, x: 190 }) + PERSON.front({ x: 90, y: 560, s: 1.1, outfit: "woman", breath: .5, face: { mouth: "smile", brows: "worried" }, head: { turn: .3 }, arms: [{ rel: [20, 150], hand: "relaxed" }, { rel: [-20, 150], hand: "relaxed" }] }).svg; });
  // 29 — 9:18: Titan begins to dive
  shot(31, push([180, 300], [180, 360], 1.0, 1.1), function (u, d, t) { var k = clamp(u / d); return F.surface(t, 120) + F.R(-60, 160, 480, 600, "url(#ttDeep)", { s: 0, op: .7 }) + F.titan(180, lerp(170, 360, k), .7, { t: t, lights: k, rot: 6 }) + F.snow(t, 50, 9, .6) + word(u, .2, "٩:١٨", 180, 80, 30); });
  // 30 — every 15 minutes: all good here
  shot(32, push([180, 300], [180, 300], 1.0, 1.08), function (u, d, t) { var n = 1 + Math.floor(clamp(u / (d * .7)) * 2); return screenSc(t, [["all good here", "#2a5a3a"], ["all good here", "#2a5a3a"]].slice(0, n)); });
  // 31 — 10:47, more than 3 km down, the last message: dropped two weights
  shot(33, push([180, 300], [180, 300], 1.0, 1.12), function (u, d, t) { var m = [["all good here", "#2a5a3a"], ["all good here", "#2a5a3a"]]; if (u > D(33) * .55) m.push(["dropped two wts", "#5a4a2a"]); return screenSc(t, m) + big(u, .3, "10:47", 180, 160, 40, "#fff") + lab(u, D(33) * .6, 130, 344, 90, 450, "آخر رسالة", "#e0662f"); });
  // 32 — six seconds later… the signal was gone
  shot(34, push([180, 300], [180, 300], 1.1, 1.2), function (u, d, t) { return screenSc(t, [["dropped two wts", "#5a4a2a"]], u > .6) + (u > .6 ? F.G("translate(180 100) scale(.75)", [0, 1, 2].map(function (k) { return '<path d="M' + (-18 - k * 16) + ' ' + (-10 - k * 10) + ' A' + (22 + k * 18) + ' ' + (22 + k * 18) + ' 0 0 1 ' + (18 + k * 16) + ' ' + (-10 - k * 10) + '" fill="none" stroke="#8a929c" stroke-width="5" stroke-linecap="round"/>'; }).join("") + F.C(0, 10, 7, "#8a929c", { w: 1.4 }) + '<path d="M-40 -60 L40 30 M40 -60 L-40 30" stroke="#e23a2a" stroke-width="7" stroke-linecap="round"/>') : "") + big(u, .6, "10:47:33", 180, 178, 24, "#fff"); });
  // 33 — imagine: on the ship above, eyes on the silent screen
  shot(35, push([200, 340], [190, 330], 1.0, 1.12), function (u, d, t) { return F.R(0, 0, 360, 640, "#141c26", { s: 0 }) + F.screen(240, 220, .7, t, { msgs: [["dropped two wts", "#5a4a2a"]], dead: true }) +
    PERSON.front({ x: 120, y: 700, s: 1.9, outfit: { top: "sweater", colors: { shirt: "#c23a2a", shirtD: "#8a2018", hair: "#3a2a20" } }, breath: .6, face: { brows: "worried", mouth: "neutral", look: [.6, -.5] }, head: { turn: .45 }, arms: [{ rel: [10, 150], hand: "relaxed" }, { to: [200, 520], hand: "fist" }] }).svg; });
  // 34 — and at that moment the countdown began
  shot(36, push([180, 320], [180, 320], 1.0, 1.08), function (u, d, t) { return F.deep(t, { n: 100 }) + F.rays(t, 180, -60, 4, 500, .06) + F.titan(180 + 30 * Math.sin(t * .5), 470 + 6 * Math.sin(t * 1.3), .45, { t: t, lights: .3 + .3 * Math.abs(Math.sin(t * 3)), rot: 4 * Math.sin(t * .7) }) + '<circle cx="180" cy="310" r="' + f(90 + 14 * Math.sin(t * 4)) + '" fill="url(#ttGlow)" opacity=".12"/>' + big(u, .3, "96:00:00", 180, 320, 44, "#e23a2a"); });
  // 35–36 — the link-in-bio hook over the deep scene, then back to the ocean
  shot(37, push([180, 320], [180, 320], 1.0, 1.0), function (u, d, t) { return LINKHOOK.frame(F.deep(t, { n: 80 }) + F.titan(180, 330, .7, { t: t, lights: .6 }), u, { phase: "in", w: 360, h: 640, dark: true }); });
  shot(38, push([180, 320], [180, 320], 1.0, 1.0), function (u, d, t) { return LINKHOOK.frame(F.deep(t, { n: 80 }) + F.titan(180, 330, .7, { t: t, lights: .6 }), u, { phase: "out", w: 360, h: 640, dark: true }); });
  // 37 — air for 96 hours
  shot(39, push([180, 320], [180, 330], 1.0, 1.1), function (u, d, t) { var hrs = Math.max(0, 96 - Math.floor(u * 6)); return F.deep(t, { n: 100 }) + big(u, 0, (hrs < 10 ? "0" : "") + hrs + ":00:00", 180, 300, 44, "#e23a2a") + word(u, .4, "ساعة هوا", 180, 340, 18); });
  // 38 — planes and ships from the US, Canada and France
  shot(40, push([180, 300], [180, 310], 1.0, 1.08), function (u, d, t) { return search(t, u) + chip(u, .6, 70, 250, "أمريكا", "#4a6f8a", 13) + chip(u, 1.4, 180, 250, "كندا", "#b52a22", 13) + chip(u, 2.2, 290, 250, "فرنسا", "#2a4a7a", 13); });
  // 39 — a plane heard banging under the water… hope
  shot(41, push([180, 300], [180, 320], 1.0, 1.1), function (u, d, t) { var s = search(t, 3); for (var k = 0; k < 3; k++) { var p = (t * .8 + k / 3) % 1; s += '<path d="M' + f(180 - p * 80) + ' ' + f(460 + p * 10) + ' q' + f(p * 80) + ' ' + f(-30 - p * 20) + ' ' + f(p * 160) + ' 0" fill="none" stroke="#f2c230" stroke-width="2.4" opacity="' + (1 - p).toFixed(2) + '"/>'; } return s + word(u, .5, "طَق… طَق…", 180, 260, 22, "#f2c230"); });
  // 40 — the US Coast Guard told the cameras:
  shot(42, push([180, 320], [180, 300], 1.0, 1.1), function (u, d, t) { return podium(t); });
  // 41 — the real clip: «a search and rescue mission, 100 percent»
  shot(43, push([180, 300], [180, 290], 1.1, 1.2), function (u, d, t) { return podium(t); }, { hud: function (t) { return rec(t, "خفر السواحل الأمريكي", 392); } });
  // 42 — Thursday: the air ran out on paper; a robot went down
  shot(44, push([180, 300], [180, 360], 1.0, 1.08), function (u, d, t) { var k = clamp(u / d); return F.deep(t, { n: 80 }) + big(u, .2, "00:00:00", 180, 140, 36, "#e23a2a") + F.G('translate(180 ' + f(lerp(240, 420, k)) + ')', F.R(-40, -24, 80, 48, "#e2b23a", { rx: 6, w: 1.6 }) + F.R(-46, 20, 92, 10, "url(#ttBlack)", { w: 1.2 }) + F.C(-24, 0, 6, "#fff6d8", { w: 1 }) + F.C(24, 0, 6, "#fff6d8", { w: 1 }) + '<path d="M0 -24 V-400" stroke="#9aa1a8" stroke-width="2"/>') + F.beam(150, lerp(240, 420, k), 80, 260, 60, .6); });
  // 43 — it found debris near the Titanic's bow
  shot(45, push([180, 420], [190, 440], 1.0, 1.1), function (u, d, t) { return debris(t, u) + lab(u, .5, 230, 420, 290, 330, "حطام", "#5e653a"); });
  // 44 — the same commander came out to say:
  shot(46, push([180, 320], [180, 300], 1.0, 1.08), function (u, d, t) { return podium(t); });
  // 45 — the real clip: «consistent with a catastrophic loss of the pressure chamber»
  shot(47, push([180, 300], [180, 290], 1.1, 1.2), function (u, d, t) { return podium(t); }, { hud: function (t) { return rec(t, "بيلاجيك · فريق الروبوت", 392); } });
  // 46 — Titan imploded, crushed by the water in a split second
  shot(48, push([180, 300], [180, 300], 1.0, 1.12), function (u, d, t) { var k = clamp(u / (d * .7)); return F.deep(t, { n: 60 }) + F.layers(180, 200, 1.12, k, t) + F.titan(180, 360, .5, { t: t, crack: k, crush: .5 * k }) + lab(u, .8, 60, 230, 80, 120, "طبقات الكربون اتفصلت", "#e0662f"); });
  // 47 — all five died instantly
  shot(49, push([180, 320], [180, 340], 1.0, 1.1), function (u, d, t) { return F.deep(t, { n: 120, op: .9 }) + F.rays(t, 180, -80, 4, 600, .08) + F.snow(t, 60, 41, .8) + big(u, .4, "5", 180, 330, 90, "#fff"); });
  // 48 — the Navy had heard the implosion on day one
  shot(50, push([180, 300], [180, 300], 1.0, 1.1), function (u, d, t) { var s = F.deep(t, { n: 40 }) + F.G('translate(180 300)', F.R(-140, -80, 280, 160, "#0b1a14", { rx: 6, w: 2 }) + (function () { var d2 = "M-130 0"; for (var x = -130; x <= 130; x += 2) d2 += " L" + x + " " + f(Math.abs(x - 10) < 6 ? -60 * Math.cos((x - 10) / 3) : 3 * Math.sin(x * .7 + t * 9)); return '<path d="' + d2 + '" fill="none" stroke="#6ed88a" stroke-width="1.6"/>'; })() + F.T("US NAVY · ACOUSTIC", 0, -60, 11, "#7fd09a", { font: "'Noto Serif'", ltr: 1 }));
    return s + lab(u, D(50) * .5, 190, 240, 270, 160, "أول يوم", "#e23a2a"); });
  // 49 — but it wasn't certain… the search went on four days
  shot(51, push([180, 300], [180, 310], 1.0, 1.08), function (u, d, t) { return search(t, 5) + big(u, .5, "4 أيام", 180, 250, 34); });
  // 50 — remember "unsinkable"? the Titanic sank… and the sub is buried beside her
  shot(52, push([160, 420], [180, 440], 1.0, 1.1), function (u, d, t) { return F.deep(t, { n: 60 }) + F.seabed(t, 430) + F.titanicBow(100, 470, .8, t) + F.tailCone(290, 500, .55, t) + word(u, .4, "«ما بتغرقش»", 180, 120, 34, "#f2c230"); });
  // 51 — the inquiry: preventable… a criminal referral had Rush lived
  shot(53, push([180, 300], [180, 310], 1.0, 1.1), function (u, d, t) { return F.R(0, 0, 360, 640, "#1c2028", { s: 0 }) + F.G('translate(180 300) rotate(-2)', F.R(-120, -160, 240, 320, "#f6f4ee", { w: 2 }) + F.T("U.S. COAST GUARD", 0, -128, 12, "#333", { font: "'Noto Serif'", ltr: 1 }) + F.T("Report of Investigation · 2025", 0, -110, 10, "#555", { font: "'Noto Serif'", ltr: 1 }) + [0, 1, 2, 3, 4, 5, 6].map(function (k) { return F.R(-96, -84 + k * 22, 150 + 40 * hash(k + 3), 5, "#9aa1a8", { s: 0 }); }).join("") + F.T("PREVENTABLE", 0, 110, 24, "#e23a2a", { font: "'Noto Serif'", ltr: 1, op: clamp((u - D(53) * .3) / .4) })) + word(u, D(53) * .7, "كان اتحوّل للنيابة", 180, 115, 20, "#f2c230"); });
  // 52 — remember his voice? "safety is just waste"… he was the first to pay
  shot(54, push([180, 330], [180, 320], 1.0, 1.1), function (u, d, t) { return rush(t, { mouth: "neutral" }) + '<rect width="360" height="640" fill="#0b0f18" opacity="' + (.2 + .35 * clamp(u / d)).toFixed(2) + '"/>' + word(u, .4, "«الأمان مجرد إهدار»", 180, 120, 26, "#f2c230"); });
  // 53 — and Suleman… never solved the cube
  shot(55, push([180, 320], [180, 320], 1.0, 1.15), function (u, d, t) { return F.deep(t, { n: 100, op: .8 }) + F.rays(t, 180, -80, 3, 520, .1) + F.titanicBow(120, 690, .5, t, { op: .5 }) + '<circle cx="180" cy="320" r="120" fill="url(#ttGlow)" opacity=".18"/>' + F.rubik(180, 320 + 6 * Math.sin(t), 1.7, { rot: 10 * Math.sin(t * .6) }); });
  // 54 — tell us
  shot(56, push([180, 320], [180, 320], 1.0, 1.06), function (u, d, t) { return surfaceShip(t, { s: .8 }) + word(u, .3, "قولولنا!", 180, 120, 34); });

  window.__chip = function (t) { var i = 0; while (i < LN.length - 1 && LN[i + 1].start - .05 <= t) i++; return (i >= 24 && i <= 36) ? .9 : 0; };
  function drawShot(sh, t, next) { var u = t - sh.a, d = Math.max(.6, next - sh.a), c = sh.cam(u, d), cx = c[0] + 8 * Math.sin(t * 1.1) + 3 * Math.sin(t * 2.3), cy = c[1] + 6 * Math.cos(t * .9), z = c[2] * (1 + .02 * Math.sin(t * .8)); return '<g transform="translate(180 320) rotate(' + f(.5 * Math.sin(t * .5)) + ') scale(' + z.toFixed(4) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')">' + sh.draw(u, d, t) + '</g>'; }
  SH.sort(function (p, q) { return p.a - q.a; });
  function at2(t) { var i = 0; while (i < SH.length - 1 && SH[i + 1].a <= t) i++; return i; }
  window.__panel = function (svg, t) {
    window.__t = t;
    var i = at2(t), sh = SH[i], next = i + 1 < SH.length ? SH[i + 1].a : L(LN.length), s = "", u = t - sh.a;
    if (i > 0 && u < .35) s += drawShot(SH[i - 1], t, sh.a) + '<g opacity="' + ease(u / .35).toFixed(3) + '">' + drawShot(sh, t, next) + '</g>';
    else s += drawShot(sh, t, next);
    if (sh.hud) s += sh.hud(t);
    var endK = clamp((t - window.TIMING.duration) / 1.2);
    svg.innerHTML = TT.DEFS + s + '<rect width="360" height="640" fill="url(#ttVig)"/><rect width="360" height="640" filter="url(#ttGrain)"/>' + (endK > 0 ? '<rect width="360" height="640" fill="#000" opacity="' + (endK * .5).toFixed(3) + '"/>' : "");
    return i;
  };
})();
