// the drawings for review, one panel per key moment of the script (caption = the line it goes with)
function pt(cx, cy, s, rot, x, y) { var a = (rot || 0) * Math.PI / 180; return [cx + (x * Math.cos(a) - y * Math.sin(a)) * s, cy + (x * Math.sin(a) + y * Math.cos(a)) * s]; }
function L(q, lx, ly, txt, col) { return lab(Math.round(q[0]), Math.round(q[1]), lx, ly, txt, col); }
function X(x, y, r) { return '<path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#fff" stroke-width="' + (r * .55 + 6) + '" stroke-linecap="round"/><path d="M' + (x - r) + ' ' + (y - r) + ' L' + (x + r) + ' ' + (y + r) + ' M' + (x + r) + ' ' + (y - r) + ' L' + (x - r) + ' ' + (y + r) + '" stroke="#c0392b" stroke-width="' + (r * .55) + '" stroke-linecap="round"/>'; }
function Q(x, y, sz, col) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" style="font:900 ' + sz + 'px \'Noto Sans Arabic\';fill:' + (col || "#bd552f") + ';paint-order:stroke;stroke:#eee5d0;stroke-width:8px">؟</text>'; }
function zoomLine(a, b, r) { return Z.line([a, b], "#6d6a64", 2, ' stroke-dasharray="6 5"'); }

// HOOK 1 — the remote won't work: a hand holds it up, a finger presses power hard, nothing: the TV stays dark
var RH = { x0: 232, y0: 190, x1: 408, y1: 700 }, HH = PERSON.handHold(RH, 1.05, { sleeve: "#8d9256" });
panel("الريموت فصل…", Z.place(110, 120, .36, Z.tv({ on: 0 })) + X(110, 112, 26) +
  HH.back + Z.place(320, 452, 1.0, Z.remote({ press: "power", led: 0 })) + HH.front + PERSON.handTap([322, 250], -2.25, .9, { sleeve: "#8d9256" }) +
  chip(500, 120, "مفيش إشارة", "#c0392b"));
// HOOK 2 — battery out: the back opened, the door aside, the cell lifting out
panel("طلّعت البطارية…", Z.place(250, 420, 1.15, Z.remoteBack({ lift: .55, oxide: .4 })) + Z.place(530, 600, .85, Z.remoteDoor(), 14) +
  Z.line([[352, 330], [372, 290], [366, 250]], "#2a2016", 2.4, ' opacity=".7"') + Z.line([[378, 352], [400, 310], [396, 268]], "#2a2016", 2.4, ' opacity=".7"') +
  PERSON.handTap([246, 512], -1.0, .75, { sleeve: "#8d9256" }) + chip(510, 120, "بطارية خلصانة", "#6d6a64"));
// HOOK 3 — the bite, extra close: teeth pressed into the can, the dents in a zoom
panel("عضّيتها…", Z.place(320, 330, .86, Z.mouthBite({ bite: 1, crunch: 1 })) +
  '<circle cx="470" cy="640" r="118" fill="#eee5d0" stroke="#2a2016" stroke-width="4"/><clipPath id="z3"><circle cx="470" cy="640" r="115"/></clipPath><g clip-path="url(#z3)">' + Z.place(430, 724, 2.1, Z.aa({ dent: 1, flat: true })) + '</g>' +
  zoomLine([350, 300], [400, 540]) + chip(160, 690, "علامات السنان", "#bd552f"));
// HOOK 4 — back in, and it works: the man on the sofa, the beam, the TV on
panel("واشتغل فعلاً!", Z.couch({ on: 1, ir: 1, mood: "grin", press: "power" }));
// HOOK 5 — the teeth have nothing to do with it; the answer is inside the cell
panel("سنانك ملهاش أي دعوة…", Z.place(170, 250, .5, Z.mouthBite({ bite: 1 })) + X(170, 250, 70) +
  Z.place(470, 420, .78, Z.cellSection({ flow: 0 })) + Q(340, 330, 120) + chip(170, 470, "مش العضة", "#c0392b") + chip(470, 760, "حاجة جوه", "#4a6f8a"));
// line 5 — where does the power come from?
panel("طب البطارية بتجيب الكهربا منين؟", Z.place(320, 380, 1.55, Z.aa({}), -14) + Q(320, 220, 150) + Z.place(320, 640, .35, Z.remote({}), 90));
// line 6 — the parts, opened in steps
var c6 = [330, 400, .9, -9];
panel("زنك، وعمود كربون، وعجينة سودا", Z.place(c6[0], c6[1], c6[2], Z.cellLayers({}), c6[3]) +
  L(pt(c6[0], c6[1], c6[2], c6[3], -20, -72), 140, 170, "غلاف الزنك", "#6d6a64") + L(pt(c6[0], c6[1], c6[2], c6[3], 68, -66), 250, 120, "ورق فاصل", "#5e653a") +
  L(pt(c6[0], c6[1], c6[2], c6[3], 140, 60), 300, 640, "العجينة السودا", "#2a2016") + L(pt(c6[0], c6[1], c6[2], c6[3], 240, 12), 520, 560, "عمود الكربون", "#bd552f") +
  L(pt(c6[0], c6[1], c6[2], c6[3], 312, -6), 540, 220, "الغطا (+)", "#4a6f8a"));
// line 7 — press the key: zinc gives electrons, they go round the remote and back to the rod
panel("الزنك يطلّع إلكترونات… تلف وترجع للعمود", Z.place(200, 400, 1.04, Z.cellSection({ flow: 1 })) +
  L([126, 520], 80, 690, "الزنك", "#6d6a64") + L([200, 300], 90, 110, "العمود", "#bd552f") + L([398, 560], 540, 640, "إلكترونات", "#2f7fb8") + L([420, 380], 545, 300, "الريموت", "#5e653a"));
// line 9 — the gas cylinder: gas inside, the flame only when you open it
panel("زي أنبوبة البوتاجاز", Z.place(210, 430, .98, Z.butane({ window: 1, open: 1 })) + Z.place(500, 420, .72, Z.burner({ on: 1 })) +
  L([210, 520], 70, 700, "غاز جوه", "#4a6f8a") + chip(500, 540, "النار لما تفتح", "#bd552f"));
// link hook — mid-script, over the blurred explanation
panel("دوس على اللينك اللي في البايو", LINKHOOK.frame(Z.place(200, 400, 1.04, Z.cellSection({ flow: 1 })), 2.7, { phase: "in" }));
// lines 12–13 — gas and leftovers coat the rod, the reaction slows
panel("فقاعات غاز وبواقي حوالين العمود", Z.place(170, 400, 1.04, Z.cellSection({ flow: 1, gas: 1 })) +
  Z.place(470, 250, .72, Z.rodZoom({})) + zoomLine([186, 300], [330, 250]) + L([440, 260], 520, 470, "فقاعات", "#4a6f8a") + L([400, 190], 520, 80, "بواقي", "#6d6a64"));
// line 14 — the metro door: the crowd coming out blocks the way in
panel("زي باب المترو", Z.place(320, 380, .92, Z.metroDoor({ clear: 0 })) + chip(320, 700, "الزحمة سادّة الباب", "#c0392b"));
// line 15 — the name of it
panel("وده اسمه الاستقطاب", Z.place(320, 380, 1.45, Z.rodZoom({})) + chip(320, 700, "الاستقطاب", "#bd552f"));
// lines 17–18 — rest: the cell out of the remote, the bubbles leave, fresh paste comes in
panel("البطارية ارتاحت… والزحمة تخف", Z.place(170, 400, 1.04, Z.cellSection({ gas: 1, rest: .85 })) + Z.place(470, 250, .72, Z.rodZoom({ clear: 1 })) +
  zoomLine([186, 300], [330, 250]) + Z.place(470, 600, .62, Z.stopwatch({ k: .5 })));
// line 19 — the contacts: the film on the spring and the cell end, wiped by taking it out
panel("مسحت الوسخ اللي على أطرافها", Z.place(300, 220, .82, Z.contacts({ wipe: 0 })) + Z.place(300, 560, .82, Z.contacts({ wipe: 1 })) +
  chip(470, 90, "قبل", "#6d6a64") + chip(470, 430, "بعد", "#5e653a") + L([140, 230], 120, 380, "وسخ وصدا", "#6d6a64"));
// line 21 — try it: two minutes, no bite
panel("سيبها دقيقتين من غير عض", Z.place(320, 330, 1.25, Z.stopwatch({ k: .67 })) + Z.place(320, 640, 1.0, Z.aa({})) + chip(320, 740, "دقيقتين", "#bd552f"));
// lines 22–23 — biting is dangerous: a leak, the caustic fluid, the same family as drain cleaner
panel("السائل اللي جوه كاوي", Z.place(200, 300, 1.3, Z.aa({ leak: 1, dent: 1 }), -20) + Z.place(470, 520, .95, Z.drainer({})) + chip(200, 470, "سائل كاوي", "#c0392b"));
// line 24 — the published case
panel("طفل عنده ١١ شهر… حرق في المريء", Z.place(210, 410, 1.02, Z.throat({ burn: 1, drop: 1 })) + Z.place(500, 210, .72, Z.burnZoom({})) + zoomLine([200, 330], [395, 230]) +
  Z.place(500, 600, .66, Z.caseCard({})));
// line 26 — the toy's "dead" battery runs the remote for months
panel("اللي خلصت في اللعبة تشغّل الريموت شهور", Z.place(320, 210, 1.05, Z.toyCar({})) + chip(320, 380, "خلصت في اللعبة", "#6d6a64") +
  Z.place(200, 520, .9, Z.aa({}), 0) + Z.line([[340, 520], [420, 520]], "#bd552f", 5) + '<path d="M420 506 L446 520 L420 534 Z" fill="#bd552f"/>' +
  Z.place(520, 560, .5, Z.remote({ ir: 1, led: 1 })) + chip(200, 680, "شهور", "#5e653a"));
