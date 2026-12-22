// the motion test: every gesture played from a real person's measured movement (MOCAP clips), on the episode's own scenes
var RTL = "\u200F", BATH = { damask: 0, col: ["#8fb4b8", "#86acb1", "#97babd", "#7fa5ab"], tw: 150, th: 120, beads: 110 };
function ease(k) { k = k < 0 ? 0 : k > 1 ? 1 : k; return k * k * (3 - 2 * k); }
function curve(t, K) { for (var i = 1; i < K.length; i++) if (t <= K[i][0]) return K[i - 1][1] + (K[i][1] - K[i - 1][1]) * ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return t < K[0][0] ? K[0][1] : K[K.length - 1][1]; }
function loopT(t, a, b) { var L = b - a, u = (t % (2 * L)); return a + (u < L ? u : 2 * L - u); }   // there and back, no jump
function near(p, i, dx, dy, ex) { var a = p.arms[i]; a.rel = [a.rel[0] + dx, a.rel[1] + dy]; a.elRel = [a.elRel[0] + (ex || 0), a.elRel[1]]; }   // the contact, corrected by hand: the kit is a little wider than the filmed person
var SC = [
  // the hand: reaches in .5 s, lands on the lever, the wrist settles, then a slow turn (timed on a real hand on a real bath mixer)
  { d: 3.2, cap: "إيد بتفتح الخلاط على السخن", draw: function (t) { var turn = curve(t, [[0, -15], [1.35, -15], [2.5, 0]]), hot = ease((t - 1.5) / 1.1);
    return H.wall({ damask: 200, tw: 170, th: 128, beads: 110 }) + '<path d="M-4 560 Q320 540 644 566 V790 H-4 Z" fill="url(#hsTub)" stroke="#2a2016" stroke-width="2.6"/><path d="M-4 574 Q320 554 644 580" stroke="#fff" stroke-width="9" fill="none"/>' + H.pump(588, 560, .98, "#3f9a98") + H.plant(520, 556, .95) +
      H.hose([[412, 520], [420, 600], [360, 690], [220, 720], [80, 650], [20, 480], [14, 250], [30, -20]], 25) +
      H.mixer(424, 372, 3.05, { hand: 1, spout: t > 1.5, turn: turn, hx: curve(t, [[0, -120], [.5, -6], [.8, 0]]), hy: curve(t, [[0, 190], [.36, 20], [.5, -12], [.85, 0]]), hr: curve(t, [[0, 14], [.5, -5], [.85, 3], [1.35, 0]]) }) +
      (hot > 0 ? '<g opacity="' + hot + '">' + Z.smoke([[400, 700], [450, 690], [480, 720]], 560, { n: 9, drift: 20, op: .6 }) + '</g>' : ""); } },
  { d: 3.8, cap: "غسيل الشعر بالإيدين", draw: function (t) { var p = MOCAP.pose("washHair", loopT(t, .3, 2.1), ["relaxed", "relaxed"]);
    p.h = p.h.map(function (q) { return [Math.max(-39, Math.min(39, q[0])), -9 + (q[1] + 2) * .55]; }); p.arms.forEach(function (a, i) { a.rot += i ? 14 : -14; });   // the hands stay in the hair, off the face
    return H.wall(BATH) + H.shower(140, -40, .98, { jetsOnly: 1, L: 760, fan: 240 }) + '<g transform="rotate(' + (p.head.tilt * .5 - 1).toFixed(2) + ' 320 780)">' + showerWoman(320, 440, 4, { pose: p, nudge: [1, 1] }) + '</g>' + H.shower(140, -62, .98, { L: 150, fan: 40 }) + H.bubbles([[70, 300, 22], [590, 300, 24], [560, 200, 13]]); } },
  { d: 3.8, cap: "الراجل لما المية المولعة تنزل عليه", draw: function (t) { var u = Math.max(0, t - .35) * 1.35 + .35, p = MOCAP.pose("scaldShock", u, [u > 1 ? "open" : "relaxed", u > 1 ? "open" : "relaxed"]), k = ease((t - .55) / .5), sh = k * 2.2 * Math.sin(t * 34) * Math.exp(-(t - .9) * .6);
    return H.wall(BATH) + H.shower(-10, -40, .8, { hot: 1, L: 900, fan: 60 }) +
      (function () { var M = { x: 300 + 66 * k + sh, y: 690 + 10 * Math.sin(Math.PI * ease((t - .55) / .4)) * -2.4, s: 2.2, lean: p.lean + 7 * k, outfit: HIM, breath: .5 + .4 * Math.sin(t * 5), face: { eyes: k > .1 ? 1.25 : .9, brows: k > .1 ? "raised" : "neutral", mouth: k > .3 ? "scream" : k > .05 ? "o" : "smile", look: [-.7 * k, -.1] }, head: { tilt: p.head.tilt + 5 * k, turn: p.head.turn - .2 * k, nod: p.head.nod }, arms: p.arms }; M.arms = MOCAP.onHead(M, p, ease((u - 1.0) / .6), [-3, -5]); M.arms.forEach(function (a, i) { a.rot += ((i ? 246 : -66) - a.rot) * ease((u - 1.1) / .5); }); return PERSON.front(M).svg; })() +
      Z.smoke([[60, 780], [160, 760], [260, 780]], 700, { n: 8, drift: 10, op: .6 }); } },
  { d: 3.6, cap: "بردانة وبتدفي نفسها", draw: function (t) { var p = MOCAP.pose("rubArmsCold", 1 + t * 1.15, ["flat", "flat"]); near(p, 0, -2, -4, 0); near(p, 1, 9, -4, 0);
    return H.glow(320, 400, 330, 400, 1, .5) + PERSON.front({ x: 320, y: 640, s: 2.7, lean: p.lean, outfit: HER, breath: .5 + .4 * Math.sin(t * 3), face: { eyes: t > 1.7 && t < 1.85 ? 0 : .85, brows: "worried", mouth: "neutral" }, head: p.head, arms: p.arms }).svg; } },
  { d: 3.0, cap: "بتهرش في دراعها", draw: function (t) { var p = MOCAP.pose("scratchForearm", loopT(t, .3, 1.15), ["relaxed", "relaxed"]); near(p, 0, 24, 18, 8); p.arms[0].front = true;
    return PERSON.front({ x: 320, y: 640, s: 2.7, lean: p.lean, outfit: { base: "womanCasual" }, breath: .5 + .3 * Math.sin(t * 3), face: { eyes: .75, brows: "worried", mouth: "frown", look: [.5, .7] }, head: p.head, arms: p.arms }).svg; } }];
var DUR = SC.reduce(function (a, q) { return a + q.d; }, 0);
var svg = document.getElementById("s"); svg.setAttribute("width", 1080); svg.setAttribute("height", 1420); svg.setAttribute("viewBox", "0 0 640 841");
window.frame = function (T) { var i = 0, t = T; while (i < SC.length - 1 && t >= SC[i].d) t -= SC[i++].d; window.__t = T + 1; N = i + 1;
  var g = ""; for (var x = 0; x <= 640; x += 32) g += '<path d="M' + x + ' 0 V786" stroke="#ddd1b6"/>'; for (var y = 0; y <= 786; y += 32) g += '<path d="M0 ' + y + ' H640" stroke="#ddd1b6"/>';
  svg.innerHTML = Z.DEFS + HS.DEFS + '<rect width="640" height="841" fill="#eee5d0"/><clipPath id="mc"><rect width="640" height="786"/></clipPath><g clip-path="url(#mc)">' + g + SC[i].draw(t) + '</g><path d="M0 786 H640" stroke="#2a2016" stroke-width="2"/><text x="320" y="824" text-anchor="middle" style="font:800 27px \'Noto Sans Arabic\';fill:#2a2016">' + RTL + SC[i].cap + RTL + '</text>'; };
window.DUR = DUR; frame(+(new URLSearchParams(location.search).get("T") || 0));
