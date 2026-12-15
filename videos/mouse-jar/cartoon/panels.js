// key moments of the script, for the user's review before the shots (one panel each, the 640×360 cartoon panel)
var t = window.__t, M = MJ, f = M.f;
function cam(x, y, z, inner) { return '<g transform="translate(320 180) scale(' + z + ') translate(' + (-x) + ' ' + (-y) + ')">' + inner + '</g>'; }
function lab(px, py, lx, ly, txt) { var w = txt.length * 10 + 22; return '<path d="M' + px + ' ' + py + ' L' + lx + ' ' + ly + '" stroke="#fff8e6" stroke-width="4" opacity=".6"/><path d="M' + px + ' ' + py + ' L' + lx + ' ' + ly + '" stroke="#2a1a10" stroke-width="1.5"/><circle cx="' + px + '" cy="' + py + '" r="3.5" fill="#ffcf4a" stroke="#2a1a10" stroke-width="1.2"/><rect x="' + (lx - w / 2) + '" y="' + (ly - 15) + '" width="' + w + '" height="28" rx="8" fill="#ffcf4a" stroke="#2a1a10" stroke-width="1.5"/><text x="' + lx + '" y="' + (ly + 5) + '" text-anchor="middle" style="font:800 15px \'Noto Sans Arabic\';fill:#2a1a10">' + txt + '</text>'; }
var JX = 320, JY = 314, JW = 112, JH = 232;
function jarScene(level, mouseFn, o) {
  o = o || {}; var s = M.room(t, { table: JY, coneW: 170 });
  var J = M.jar({ x: JX, y: JY, w: JW, h: JH, level: level, t: t, light: true, fullTop: level > 1, inside: mouseFn });
  s += J.svg + M.spill(JX - 150, JX - 70, JY + 4, 2, 9) + M.spill(JX + 70, JX + 120, JY + 6, 5, 6) + (o.lid ? M.lid(JX + 150, JY + 10, 1.1) : "") + M.dust(t, JX, JY, 30);
  return { svg: s, J: J };
}
// 1 — the hook: the jar full to the brim, the mouse on top eating, the lid lying on the table, nobody needs it
var a = jarScene(1.2, function (sy, J) { return M.mouse({ pose: "sit", x: JX - 6, y: J.top - 14, s: .95, dir: 1, chew: 1, grain: 1, t: t }); }, { lid: 1 });
panel("١ الهوك: برطمان مليان لحد بُقّه، والغطا مرمي جنبه", a.svg + falling(JX, JY - JH - 4) + lab(JX + 150, JY + 8, JX + 220, JY - 60, "الغطا") + lab(JX - 40, JY - 150, JX - 180, JY - 190, "قمح لحد البُق") + lab(JX - 30, JY - JH - 40, JX - 170, JY - JH - 20, "الفار"));
function falling(x, y) { var s = ""; for (var i = 0; i < 9; i++) { var p = (t * .7 + i / 9) % 1, side = i % 2 ? 1 : -1; s += M.kernel(x + side * (JW * .25 + p * 30 + i * 2), y + p * p * 300, i * 40 + t * 200, .5); } return s; }
// 2 — close-up of the mouse eating (the details: fur, ear, eye, whiskers, paws holding a kernel)
var b = jarScene(1.2, function (sy, J) { return M.mouse({ pose: "sit", x: JX - 6, y: J.top - 14, s: .95, dir: 1, chew: 1, grain: 1, t: t }); }, { lid: 1 });
panel("٢ كلوز: الفار بياكل حبة القمح", cam(JX - 6, JY - JH - 30, 5.2, b.svg));
// 3 — eats, sleeps: curled up asleep on the grain
var c = jarScene(.86, function (sy) { return M.mouse({ pose: "sleep", x: JX + 4, y: sy + 4, s: .95, dir: 1, t: t }); });
panel("٣ ياكل وينام… والفتحة فوق راسه", cam(JX, JY - JH * .8, 3.2, c.svg));
// 4 — the level goes down and the mouse with it (walking on the grain)
var d = jarScene(.55, function (sy) { return M.mouse({ pose: "side", x: JX + 6, y: sy + 3, s: .95, dir: 1, t: t }); });
panel("٤ الأكل بينزل… وهو بينزل معاه", cam(JX, JY - JH * .55, 2.4, d.svg));
// 5 — at the bottom, up on its hind legs, looking up: the opening is far
var e = jarScene(.1, function (sy) { return M.mouse({ pose: "up", x: JX - 4, y: sy + 3, s: 1, dir: -1, t: t, look: [0, -1] }); });
panel("٥ يرفع راسه… الفتحة بقت بعيدة أوي", e.svg + lab(JX, JY - JH + 4, JX + 170, JY - JH + 30, "الفتحة"));
// 6 — jumping, and not reaching
var g = jarScene(.1, function (sy) { return M.mouse({ pose: "jump", x: JX - 4, y: sy + 3, lift: 44, stretch: 1, s: 1, dir: -1, t: t, rot: -6 }); });
panel("٦ ينط مرة واتنين وعشرة… ومش طايلها", cam(JX, JY - 70, 2.2, g.svg));
// 7 — the link-in-bio hook over the jar scene
panel("٧ هوك اللينك اللي في البايو", LINKHOOK.frame(e.svg, 3.0, { w: 640, h: 360, dark: true }));
// 8 — and you? on the sofa with the phone, the «من بكرة» notes stuck all round
function man(o) { var S = .62, FL = 340, cx = o.x || 230; var sofa = PERSON.sofaFront(cx, FL, 300, S), SY = FL - 114 * S;
  var P0 = { x: cx, y: SY, s: S, legs: "sit", slump: .55, outfit: "home", breath: (Math.sin(t * 1.6) + 1) / 2, head: { tilt: 8, turn: .2, nod: .15 }, face: { eyes: .55, brows: "neutral", mouth: "neutral", tired: true, look: [0, .6] } };
  var hd = PERSON.front(P0).joints.head; P0.arms = [{ to: [cx - 6 * S, SY - 56 * S], hand: "fist", bend: 1, front: true }, { to: [cx + 40 * S, SY + 2 * S], hand: "relaxed", bend: -1, rot: 110 }];
  var p = PERSON.front(P0); return sofa + p.svg + M.phoneSmall(cx - 4 * S, SY - 82 * S, .9, 1, t); }
function livingRoom() { return '<rect x="0" y="0" width="640" height="360" fill="#3a2c22"/><rect x="0" y="0" width="640" height="300" fill="#4a382b"/>' + (function () { var s = ""; for (var i = 0; i < 16; i++) s += '<rect x="' + (i * 42) + '" y="0" width="2" height="300" fill="#3d2e23" opacity=".6"/>'; return s; })() +
  '<rect x="0" y="300" width="640" height="60" fill="#2a1d14"/><ellipse cx="230" cy="100" rx="200" ry="140" fill="#ffb867" opacity=".12" filter="url(#mjsoft)"/>' +
  '<rect x="470" y="40" width="110" height="90" fill="#1a2738" stroke="#2a1a10" stroke-width="3"/><path d="M525 40 V130 M470 85 H580" stroke="#2a1a10" stroke-width="3"/><circle cx="555" cy="62" r="9" fill="#f4efd8" opacity=".8"/>'; }
panel("٨ طب وانت؟ كام مرة قلت «من بكرة»؟", livingRoom() + man({}) + M.note(470, 200, -6, ["من بكرة", "هتمرّن"], t) + M.note(575, 235, 7, ["من بكرة", "هذاكر"], t) + M.note(420, 290, 4, ["من بكرة", "هبطّل الموبايل"], t, { w: 112 }));
// 9 — a day, a week, a month
panel("٩ ويعدّي يوم… وبعده أسبوع… وبعده شهر", livingRoom() + man({ x: 170 }) + M.calendar(340, 150, 1, "يوم", "١", 0, t) + M.calendar(440, 150, 1, "أسبوع", "٧", 0, t) + M.calendar(540, 150, 1, "شهر", "٣٠", 0, t));
// 10 — the jar you live in: the same man on the sofa, inside a huge glass jar
var bigJ = M.jar({ x: 250, y: 348, w: 330, h: 380, level: 0, t: t });
panel("١٠ الغلط إنها تبقى البرطمان اللي انت عايش جواه", livingRoom() + man({ x: 250 }) + bigJ.svg.replace(/<ellipse[^>]*opacity=".55"[^>]*\/>/, ""));
// 11 — the small steps: books stacked as a stair, the mouse climbing
var k = jarScene(.1, function (sy, J) { var st = M.stepTop(JX - JW / 2 + 2, sy + 2, 6); return M.steps(JX - JW / 2 + 2, sy + 2, 7, 1, t) + M.mouse({ pose: "side", x: st[0] + 4, y: st[1] + 1, s: .9, dir: -1, t: t, rot: -10 }); });
panel("١١ ابدأ بخطوة صغيرة… وبكرة خطوة كمان", cam(JX, JY - 90, 2, k.svg));
// 12 — at the opening again
var m = jarScene(.1, function (sy, J) { return M.steps(JX - JW / 2 + 2, sy + 2, 15, 1, t) + M.mouse({ pose: "up", x: JX + 6, y: J.top + 4, s: 1, dir: -1, t: t, look: [0, -1] }); }, {});
panel("١٢ لحد ما توصل للفتحة تاني", cam(JX, JY - JH + 60, 1.6, m.svg));
