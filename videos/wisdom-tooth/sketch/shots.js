// ── «ضرس العقل» — shots. Drawings in draw.js (WT.*), people from the shared person kit.
// Camera: the «طب إزاي؟» move (user's rule): the frame holds dead still on one drawing, then flies (eased, ~1.8 s) in onto
// the part being talked about and later back out. The life between moves is in the drawing: teeth rising, roots growing,
// the gum swelling, the brush going, blinks.
// The jaw sits at WT.jaw(330, 330): local x → world x − 50, local y → world y + 330. Slots: M3 150, M2 248, M1 350.
var FULL = [320, 350, 1.2], M3Z = [180, 470, 1.75], M3C = [190, 420, 1.35];
var ROOM = 190;                                    // today's jaw: the ramus leaves too little room behind the second molar
function J(o) { return WT.jaw(330, 330, 1, o); }
function chipC(txt, x, y, col, k) { k = pop(k); if (k <= 0) return ""; var w = txt.length * 14 + 30; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-20" width="' + w + '" height="40" rx="8" fill="' + col + '"/>' + T(txt, 0, 9, 22, "#fbf8f1", 800)); }
function bob(t, a) { return (a || 3) * Math.sin(t * 2.2); }                       // a small calm bob for a tooth that is moving
function blink(t, ph) { return Math.sin(t * 1.9 + (ph || 0)) > .965 ? .08 : 1; }
function face(x, y, sz, fc, k, t) {   // a face in a framed box
  return iconBox(x, y, sz, '<clipPath id="fc' + (++CLIPN) + '"><rect x="' + f(-sz / 2 + 3) + '" y="' + f(-sz / 2 + 3) + '" width="' + f(sz - 6) + '" height="' + f(sz - 6) + '"/></clipPath><g clip-path="url(#fc' + CLIPN + ')">' +
    PERSON.head([0, sz * .12 + 1.5 * Math.sin(t * 1.6)], sz / 78, 2 * Math.sin(t * 1.1), { face: Object.assign({ eyes: blink(t) }, fc) }, PERSON.colors) + '</g>', k);
}
function zzz(x, y, t) { var s = ""; for (var i = 0; i < 3; i++) { var u = (t * .45 + i / 3) % 1; s += G("", T("z", x + u * 30 + i * 4, y - u * 60, 18 + i * 6, BLUE, 800), Math.sin(u * Math.PI)); } return s; }

// 4 · «why so late?» — the row of teeth, an empty dashed place at the back and a big «؟»
shot(4, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, ghost: true }) + G("", T("؟", 150, 240, 110, ORANGE, 800), at(u, .3, .3)); });
shot([4, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, ghost: true }) + T("؟", 150, 240, 110, ORANGE, 800) + label(150, 345, 250, 220, "ضرس العقل", ORANGE, at(u, .1, .6), 20); });
shot([4, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {   // the last one: numbered from the front, 3 lands on the empty place
  return paper() + J({ room: ROOM, ghost: true }) + label(150, 345, 250, 220, "ضرس العقل", ORANGE, 1, 20) + callout("1", 350, 290, at(u, .05, .3), 17) + callout("2", 248, 290, at(u, .3, .3), 17) + G("", callout("3", 150, 290, at(u, .55, .3), 19), 1) +
    (u > .7 ? '<circle cx="150" cy="290" r="' + f(24 + 3 * Math.sin(t * 5)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3"/>' : "");
});
// 5 · the back teeth come in turn: the first at 6, the second at 12
shot(5, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m1: { rise: .35 }, m2: { rise: 0, crown: 1, root: .3 } }); });
shot([5, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, 0, 1.4); return paper() + J({ room: ROOM, m1: { rise: .35 + .65 * k }, m2: { rise: 0, crown: 1, root: .3 } }) + chipC("6 سنين", 350, 230, OLIVE, at(u, .6, .3)) + arrow(350, 300, 350, 250, OLIVE, 4, at(u, .1, .5) * (1 - at(u, 1.4, .3)));
});
shot([5, 4], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, 0, 1.3); return paper() + J({ room: ROOM, m2: { rise: k, root: .3 + .7 * k } }) + chipC("6 سنين", 350, 230, OLIVE, 1) + chipC("12 سنة", 248, 180, OLIVE, at(u, .5, .3));
});
// 6 · the wisdom tooth starts deep in the jaw bone at 9 — fly in to the bud
shot(6, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: .12 * at(u, .3, 1), root: 0, rise: 0 } }) + chipC("6 سنين", 350, 230, OLIVE, 1) + chipC("12 سنة", 248, 180, OLIVE, 1); });
shot([6, 2], fly(FULL, M3C, 1.8), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: .12 + .2 * at(u, 0, d), root: 0, rise: 0 } }) + label(150, 490, 70, 600, "عضمة الفك", OLIVE, at(u, .6, .5), 18); });
shot([6, 3], still(M3C[0], M3C[1], M3C[2]), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: .32 + .08 * at(u, 0, d), root: 0, rise: 0 } }) + label(150, 490, 70, 600, "عضمة الفك", OLIVE, 1, 18) + chipC("9 سنين", 150, 300, ORANGE, at(u, .1, .3)); });
// 7 · it grows for years inside the bone: the crown first, then the roots
shot(7, fly(M3C, M3Z, 1.8), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: .4 + .3 * at(u, 0, d), root: 0, rise: 0 } }); });
shot([7, 2], still(M3Z[0], M3Z[1], M3Z[2]), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: .7 + .3 * at(u, 0, .9), root: 0, rise: 0 } }) + label(160, 480, 240, 400, "الراس", OLIVE, at(u, .3, .5), 16); });
shot([7, 3], still(M3Z[0], M3Z[1], M3Z[2]), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: 1, root: .55 * at(u, 0, d + .3), rise: 0 } }) + label(160, 480, 240, 400, "الراس", OLIVE, 1, 16) + label(150, 575, 240, 610, "الجدور", BLUE, at(u, .4, .5), 16); });
// 8 · when the roots are long enough it pushes up — between 17 and 25
shot(8, still(M3Z[0], M3Z[1], M3Z[2]), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: 1, root: .55 + .25 * at(u, 0, d), rise: 0 } }) + label(150, 590, 240, 620, "الجدور", BLUE, 1, 16); });
shot([8, 1], fly(M3Z, FULL, 1.8), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .8, rise: .3 * at(u, .3, d) } }) + arrow(150, 400, 150, 300, ORANGE, 5, at(u, .5, .5)); });
shot([8, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .8 + .1 * at(u, 0, d), rise: .3 + .12 * at(u, 0, d) + .01 * bob(t) } }) + arrow(150, 400, 150, 300, ORANGE, 5, 1) + chipC("17–25 سنة", 150, 210, ORANGE, at(u, .2, .3)); });
// 9 · why not just come up like its brothers? — the problem is the room
shot(9, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 + .02 * Math.sin(t * 3) }, ghost: true }) + G("", T("؟", 150, 230, 100, ORANGE, 800), at(u, .2, .3)); });
shot([9, 2], fly(FULL, [190, 400, 1.6], 1.8), function (u, d, t) {
  return paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 + .02 * Math.sin(t * 3) }, ghost: true }) + measure(142, 300, 198, 300, at(u, .8, .6), "") + tag("المكان", 170, 250, at(u, 1.2, .3), 18, ORANGE);
});
// 10 · it arrives last and finds the row full
shot(10, still(190, 400, 1.6), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 + .02 * Math.sin(t * 3) }, ghost: true }) + measure(142, 300, 198, 300, 1, "") + tag("المكان", 170, 250, 1, 18, ORANGE); });
shot([10, 1], fly([190, 400, 1.6], FULL, 1.8), function (u, d, t) {
  var s = paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 + .02 * Math.sin(t * 3) } }); [506, 438, 350, 248].forEach(function (x, i) { s += callout(String(i + 1), x, 290, at(u, .4 + i * .22, .3), 16); }); return s;
});
shot([10, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var s = paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 + .02 * Math.sin(t * 3) } }); [506, 438, 350, 248].forEach(function (x, i) { s += callout(String(i + 1), x, 290, 1, 16); });
  return s + tag("مليان", 380, 210, at(u, .1, .3), 22, ORANGE) + cross(150, 290, .7, at(u, .4, .5));
});
// 11 · like the last man to get on the microbus: full, so he squeezes in or stays standing
shot(11, still(320, 400, 1), function (u, d, t) { return paper() + WT.microbus(40, 300, 1.08, 0, t); });
shot([11, 2], still(320, 400, 1), function (u, d, t) { return paper() + WT.microbus(40, 300, 1.08, 0, t) + tag("كامل", 320, 220, at(u, .1, .3), 24, ORANGE); });
shot([11, 3], still(320, 400, 1), function (u, d, t) { return paper() + WT.microbus(40, 300, 1.08, at(u, 0, 1.2), t) + tag("كامل", 320, 220, 1, 24, ORANGE) + chipC("مزنوق", 120, 620, INK, at(u, .6, .3)); });
shot([11, 4], still(320, 400, 1), function (u, d, t) { return paper() + WT.microbus(40, 300, 1.08, 1, t) + tag("كامل", 320, 220, 1, 24, ORANGE) + chipC("مزنوق", 120, 620, INK, 1) + chipC("واقف", 260, 620, ORANGE, at(u, .1, .3)); });
// 12 · it comes up tilted onto the tooth in front
shot(12, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var k = at(u, .1, 1.4); return paper() + J({ room: ROOM, m3: { crown: 1, root: .95, rise: .42 - .02 * k, tilt: 40 * k, dx: 22 * k } }); });
shot([12, 1], fly(FULL, [200, 420, 1.5], 1.8), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .95, rise: .4, tilt: 40 + 1.5 * Math.sin(t * 3), dx: 22 } }) + arrow(150, 370, 205, 345, ORANGE, 4, at(u, .4, .4)) + tag("مايل", 120, 270, at(u, .7, .3), 20, ORANGE); });
// 13 · or half of it stays hidden under the gum
shot(13, still(200, 420, 1.5), function (u, d, t) { var k = at(u, 0, 1.2); return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: .4 + .42 * k, tilt: 40 * (1 - k) + 10 * k, dx: 22 * (1 - k), half: k > .5 } }); });
shot([13, 1], still(200, 420, 1.5), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: .82, tilt: 10, half: true } }) + label(150, 372, 90, 280, "اللثة", OLIVE, at(u, .1, .5), 18) + tag("نصه مستخبي", 250, 250, at(u, .6, .3), 16, ORANGE); });
// 14 · or it lies asleep in the bone and never comes up
shot(14, fly([200, 420, 1.5], FULL, 1.8), function (u, d, t) { var k = at(u, 0, 1.4); return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: .82 * (1 - k), tilt: 10 + 78 * k, dx: 6 * k } }); });
shot([14, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: 0, tilt: 88, dx: 6 } }) + zzz(190, 430, t) + tag("نايم", 150, 300, at(u, .2, .3), 22, ORANGE); });
// 15 · why didn't the jaw plan for it? — the jaw with a question; then: it has to do with the food you ate as a child
shot(15, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: .4, tilt: 40, dx: 22 } }) + G("", T("؟", 520, 230, 120, ORANGE, 800), at(u, .3, .3)); });
shot([15, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: .4, tilt: 40, dx: 22 } }) + iconBox(390, 150, 130, '<g transform="scale(.9)">' + WT.hardFood() + '</g>', at(u, .1, .3)) + iconBox(520, 150, 120, '<g transform="scale(.8)">' + WT.softFood() + '</g>', at(u, .5, .3));
});
// 16 · the bio line: the drawing blurs behind, a hand taps the link. 17 · back to the jaw: the blur clears
function phone(x, y, t, k) {
  var tap = Math.max(0, Math.sin(t * 5)), s = '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(pop(k)) + ')">' +
    '<rect x="-110" y="-200" width="220" height="400" rx="28" fill="#2a2a2e" stroke="' + INK + '" stroke-width="3"/><rect x="-98" y="-180" width="196" height="356" rx="14" fill="#fbf8f1"/>' +
    '<circle cx="-56" cy="-120" r="30" fill="' + OLIVE + '" stroke="' + INK + '" stroke-width="2"/>' + T("إيه الحكاية؟", 28, -112, 18, INK, 800) +
    '<rect x="-80" y="-60" width="160" height="12" rx="6" fill="#d8ccae"/><rect x="-80" y="-38" width="120" height="12" rx="6" fill="#d8ccae"/>' +
    '<rect x="-86" y="-2" width="172" height="44" rx="22" fill="#f2c230" stroke="' + INK + '" stroke-width="2.4"/>' + T("اللينك في البايو ↑", 0, 28, 18, INK, 800) +
    (tap > .7 ? '<circle cx="20" cy="20" r="' + f(18 + 20 * (1 - tap)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="3" opacity="' + f(tap) + '"/>' : "") + '</g>';
  return s + PERSON.hand([x + 120, y + 150 - 14 * tap], -2.2, "point", 1, 3.2, PERSON.colors);
}
function blurred(inner, b) { var id = "bl" + (++CLIPN); return b > .05 ? '<filter id="' + id + '" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="' + f(b) + '"/></filter><g filter="url(#' + id + ')" opacity="' + f(1 - .35 * b / 8) + '">' + inner + '</g>' : inner; }
var BIOJAW = function () { return J({ room: ROOM, m3: { crown: 1, root: 1, rise: .4, tilt: 40, dx: 22 } }); };
shot(16, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + blurred(BIOJAW(), 8 * at(u, 0, .5)) + phone(320, 420, t, at(u, .3, .4)); }, { tr: "in" });
shot(17, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + blurred(BIOJAW(), 8 * (1 - at(u, 0, .5))); });
// 18 · long ago people ate hard food that needed a lot of chewing… and the chewing made the jaw grow while it was forming
function chew(t, k) { var s = ""; [[330, 700], [180, 690]].forEach(function (p, i) { var a = .5 + .5 * Math.sin(t * 5 + i); s += arrow(p[0], p[1] + 46, p[0], p[1] + 6 - 10 * a, ORANGE, 5, k); }); return s; }
shot(18, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: null }) + chipC("زمان", 90, 150, OLIVE, at(u, .1, .3)); });
shot([18, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: null }) + chipC("زمان", 90, 150, OLIVE, 1) + iconBox(490, 150, 150, WT.hardFood(), at(u, .1, .3)); });
shot([18, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: null }) + chipC("زمان", 90, 150, OLIVE, 1) + iconBox(490, 150, 150, WT.hardFood(), 1) + chew(t, at(u, 0, .4)); });
shot([18, 4], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, 0, 1.6), room = lerp(ROOM, 80, k); return paper() + J({ room: room, m3: { crown: 1, root: 1, rise: k } }) + chipC("زمان", 90, 150, OLIVE, 1) + iconBox(490, 150, 150, WT.hardFood(), 1) + chew(t, 1) + arrow(room - 40, 420, room - 80, 420, OLIVE, 5, at(u, .2, .5) * (1 - at(u, 1.8, .3)));
});
// 19 · we eat soft food… so the jaw comes out a little smaller, and the room behind the teeth shrinks
shot(19, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 80, m3: {} }) + chipC("دلوقتي", 100, 150, INK, at(u, .1, .3)) + iconBox(490, 150, 150, WT.softFood(), at(u, .3, .3)); });
shot([19, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) {
  var k = at(u, .2, 1.8), room = lerp(80, ROOM, k); return paper() + J({ room: room, m3: { crown: 1, root: 1, rise: 1 - .6 * k, tilt: 40 * k, dx: 22 * k } }) + chipC("دلوقتي", 100, 150, INK, 1) + iconBox(490, 150, 150, WT.softFood(), 1) + arrow(room - 90, 420, room - 40, 420, ORANGE, 5, at(u, .2, .5) * (1 - at(u, 2.2, .3)));
});
shot([19, 4], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: 1, rise: .4, tilt: 40 + 1.5 * Math.sin(t * 3), dx: 22 } }) + chipC("دلوقتي", 100, 150, INK, 1) + iconBox(490, 150, 150, WT.softFood(), 1) + measure(142, 300, 198, 300, at(u, .1, .5), "") + tag("بيضيق", 230, 240, at(u, .5, .3), 18, ORANGE); });
// 20 · many think it must always come out… no
shot(20, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 90, m3: {} }) + face(490, 160, 150, { mouth: "neutral", brows: "raised", look: [-.5, .3] }, at(u, 0, .3), t); });
shot([20, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 90, m3: {} }) + face(490, 160, 150, { mouth: "neutral", brows: "raised", look: [-.5, .3] }, 1, t) + tag("لازم يتخلع؟", 160, 230, at(u, 0, .3), 22, INK); });
shot([20, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 90, m3: {} }) + face(490, 160, 150, { mouth: "smile", look: [-.5, .3] }, 1, t) + tag("لازم يتخلع؟", 160, 230, 1, 22, INK) + cross(160, 230, 1.1, at(u, 0, .4)); });
// 21 · if it came up straight and you can clean it with the brush, leave it alone
shot(21, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 90, m3: {} }) + label(150, 335, 90, 220, "مظبوط", OLIVE, at(u, .2, .5), 20); });
shot([21, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 90, m3: {} }) + WT.brush(170 + 24 * Math.sin(t * 6), 262, -6, 1); });
shot([21, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: 90, m3: {} }) + WT.brush(170 + 24 * Math.sin(t * 6), 262, -6, 1) + check(490, 170, 1.4, at(u, .1, .5), "#4f8a7a"); });
// 22 · it comes out when it hurts, gets inflamed, or ruins the tooth next to it
var BAD = function (o) { return J(Object.assign({ room: ROOM, m3: { crown: 1, root: 1, rise: .5, tilt: 40, dx: 22 } }, o)); };
shot(22, fly(FULL, [220, 400, 1.4], 1.8), function (u, d, t) { return paper() + BAD({ inflame: .5 * at(u, .2, d) }); });
shot([22, 1], still(220, 400, 1.4), function (u, d, t) { return paper() + BAD({ inflame: .5 + .5 * at(u, 0, .6) }) + tag("التهاب", 140, 250, at(u, .1, .3), 18, RED_TAG); });
shot([22, 2], still(220, 400, 1.4), function (u, d, t) { return paper() + BAD({ inflame: 1, m2: { decay: at(u, .1, .8) } }) + tag("التهاب", 140, 250, 1, 18, RED_TAG) + label(208, 360, 300, 260, "تسوس", "#6b4a2e", at(u, .7, .5), 18); });
var RED_TAG = "#c8453c";
// 23 · bottom line: the last tooth made → comes late → finds it full → stuck (numbered on the one jaw)
shot(23, fly([220, 400, 1.4], FULL, 1.8), function (u, d, t) { return paper() + J({ room: ROOM, sac: true, m3: { crown: 1, root: .3, rise: 0 } }) + callout("1", 150, 470, at(u, .6, .3), 18); });
shot([23, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 * at(u, 0, 1) } }) + callout("1", 150, 470, 1, 18) + callout("2", 100, 400, at(u, .3, .3), 18) + arrow(150, 420, 150, 330, ORANGE, 4, at(u, .1, .5)); });
shot([23, 3], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + J({ room: ROOM, m3: { crown: 1, root: .9, rise: .42 }, ghost: true }) + callout("1", 150, 470, 1, 18) + callout("2", 100, 400, 1, 18) + measure(142, 300, 198, 300, at(u, 0, .5), "") + callout("3", 170, 250, at(u, .4, .3), 18); });
shot([23, 4], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { var k = at(u, 0, .9); return paper() + J({ room: ROOM, m3: { crown: 1, root: .95, rise: .42 - .02 * k, tilt: 40 * k, dx: 22 * k } }) + callout("1", 150, 470, 1, 18) + callout("2", 100, 400, 1, 18) + callout("3", 170, 250, 1, 18) + callout("4", 250, 380, at(u, .5, .3), 18); });
// 24 · the oddest: about one in five has a wisdom tooth missing — not pulled, never made
function heads(t, hi, k) {
  var s = "", hues = ["#3b2519", "#1f1a16", "#4a3426", "#2a211b", "#3b2519"];
  for (var i = 0; i < 5; i++) s += G("", PERSON.head([80 + i * 120, 190 + 1.5 * Math.sin(t * 1.6 + i)], 1.5, 2 * Math.sin(t * 1.1 + i * 2), { face: { eyes: blink(t, i * 1.7), mouth: i === 3 && hi > .5 ? "o" : "smile", brows: i === 3 && hi > .5 ? "raised" : "neutral" } }, Object.assign({}, PERSON.colors, { hair: hues[i] })), at(k, i * .12, .3));
  return s + (hi > 0 ? '<circle cx="440" cy="190" r="' + f(62 + 2 * Math.sin(t * 4)) + '" fill="none" stroke="' + ORANGE + '" stroke-width="4" stroke-dasharray="9 7" opacity="' + f(hi) + '"/>' : "");
}
function xray(k, lab) {
  if (k <= 0) return ""; return G("", '<rect x="40" y="300" width="560" height="420" rx="6" fill="#26282c" stroke="' + INK + '" stroke-width="3"/><clipPath id="xr' + (++CLIPN) + '"><rect x="40" y="300" width="560" height="420"/></clipPath><g clip-path="url(#xr' + CLIPN + ')"><g transform="translate(60 -30) scale(1.35)">' + WT.jaw(300, 300, 1, { room: 120, xray: true, ghost: true, pm: false }) + '</g></g>', k) +
    label(150, 420, 300, 340, "ما اتعملش", ORANGE, lab, 22);
}
shot(24, still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + heads(t, 0, u); });
shot([24, 1], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + heads(t, at(u, .1, .4), 9); });
shot([24, 2], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + heads(t, 1, 9) + xray(at(u, 0, .5), 0); });
shot([24, 4], still(FULL[0], FULL[1], FULL[2]), function (u, d, t) { return paper() + heads(t, 1, 9) + xray(1, at(u, .1, .6)) + cross(470, 160, .5, 0); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // line 0: a young man, mouth open, his arch of teeth beside him. line 1: the four at the back glow. line 2: «؟» they may never come
  var s = PERSON.head([190 + 4 * Math.sin(t * .9), 330 + 6 * Math.sin(t * 1.6)], 4.6, -3 + 5 * Math.sin(t * 1.2), { face: { mouth: li >= 2 ? "o" : "open", eyes: blink(t), brows: li >= 1 ? "raised" : "neutral", look: [.5, -.1] } }, PERSON.colors);
  s += '<g transform="translate(460 300)">' + '<rect x="-130" y="-170" width="260" height="300" fill="#f6f0e2" stroke="' + INK + '" stroke-width="2.4"/>' + WT.arch(0, 10, .62, { hi: li >= 1 ? clamp((t - LN[1].start) / .4) : .5 + .5 * Math.sin(t * 3), m3: li >= 2 ? .25 + .2 * Math.sin(t * 3) : 1 }) + '</g>';
  if (li >= 1) s += T("4", 460, 520, 60, ORANGE, 800);
  return s;
};
SCENE.bumper = function (u, t) { return '<g transform="translate(90 56) scale(.95)">' + WT.molar(96, { crown: 1, root: 1 }).replace(/^/, '<g transform="translate(0 ' + f(2 * Math.sin(t * 3)) + ')">') + '</g></g>'; };
SCENE.outro = function (svg, u, t) {
  return '<g transform="translate(20 -150) scale(.62)">' + WT.jaw(330, 330, 1, { room: ROOM, m3: { crown: 1, root: 1, rise: .4, tilt: 40, dx: 22 } }) + '</g>' +
    callout("1", 112, 120, ease(u / .3)) + callout("2", 82, 80, ease(u / .3 - .5)) + callout("3", 125, 30, ease(u / .3 - 1)) + callout("4", 170, 110, ease(u / .3 - 1.5));
};
