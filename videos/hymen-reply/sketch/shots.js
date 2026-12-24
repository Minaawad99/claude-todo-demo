// ── «منورين يا رجالة» — shots. Drawings: ../../hymen/sketch/draw*.js (HY) and draw-reply.js (RP), traced from real photos (../refs/SOURCES.md);
// people from the shared kit, every acted gesture a measured clip (MOCAP). Camera: still on a drawing, then an eased fly onto the part being
// talked about. The top 190 units of the panel stay free of faces and words: TikTok's «reply to comment» sticker sits there.
(function () {
document.head.insertAdjacentHTML("beforeend", "<style>#intro{visibility:hidden!important;opacity:0!important}</style>");   // no hook card: the first scene is the hook
var Z = HY, W = [320, 393, 1], C2 = { RED: "#a81f2b", GREEN: "#4f8a3a", TEAL: "#3f7a6d", PINK: "#b25a5f", GREY: "#6d6a64", BLUE: "#4a6f8a", ORANGE: "#bd552f", INK: "#2a2016" };

// ── small tools (the same as the first video's) ──
function ss(a, b, x) { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }
function blink(t, k) { var u = (t + (k || 0)) % 3.1; return u < .16 ? Math.abs(u - .08) / .08 : 1; }
function br(t, k) { return .5 + .5 * Math.sin(t * 1.7 + (k || 0)); }
function ct(i, c) { var l = LN[i], ch = window.CHUNKS[i]; return (l.end - l.start) * (ch[c] || 0); }            // chunk c of line i, in seconds after the line starts
function S(start, cam, fn, opt) {   // start: a line, [line, chunk] or [line, null, seconds]; everything is shaded by hand already, so autoShade keeps off
  var a = Array.isArray(start) && start[2] != null ? LN[start[0]].start + start[2] : startOf(start);
  SH.push({ a: a, cam: cam, tr: (opt && opt.tr) || "fade", draw: function (u, d, t) { return '<g data-flat="1">' + paper() + Z.DEFS + RP.DEFS + fn(u, d, t) + '</g>'; } }); SH.sort(function (p, q) { return p.a - q.a; }); }
var CTX = document.createElement("canvas").getContext("2d");
function RT(s) { return "\u2067" + s + "\u2069"; }
function tw(s, px) { CTX.font = "800 " + px + "px 'Noto Sans Arabic'"; return CTX.measureText(s).width; }
function popIn(x, y, u, inner) { var k = pop(u); return k <= 0 ? "" : k === 1 ? inner : '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + k.toFixed(3) + ') translate(' + f(-x) + ' ' + f(-y) + ')">' + inner + '</g>'; }
function chip(x, y, s, col, px, u) { px = px || 23; var w = tw(s, px) + 30; return popIn(x, y - px * .1, u == null ? 9 : u, '<rect x="' + f(x - w / 2 + 3) + '" y="' + f(y - px + 5) + '" width="' + f(w) + '" height="' + f(px * 1.82) + '" rx="8" fill="#3a2a1c" opacity=".25" filter="url(#hyb2)"/><rect x="' + f(x - w / 2) + '" y="' + f(y - px) + '" width="' + f(w) + '" height="' + f(px * 1.82) + '" rx="8" fill="' + (col || INK) + '"/><rect x="' + f(x - w / 2) + '" y="' + f(y - px) + '" width="' + f(w) + '" height="' + f(px * 1.82) + '" rx="8" fill="#000" filter="url(#hysol2)" opacity=".6"/><text x="' + f(x) + '" y="' + f(y + px * .28) + '" text-anchor="middle" style="font:800 ' + px + 'px \'Noto Sans Arabic\';fill:#fbf8f1">' + RT(s) + '</text>'); }
function quest(x, y, px, u, col) { return popIn(x, y - px * .3, u, G('rotate(' + f(3 * Math.sin(window.__t * 2.4)) + ' ' + f(x) + ' ' + f(y - px * .3) + ')', Z.quest(x, y, px, col))); }
function floor(y, w, x) { return '<ellipse cx="' + (x || 320) + '" cy="' + (y + 4) + '" rx="' + (w || 250) + '" ry="13" fill="#3a2a1c" opacity=".28" filter="url(#hyb4)"/>'; }
function act(clip, ck, t, x, y, s, outfit, face, hands, more, fr) { var m = MOCAP.pose(clip, ck, hands); if (fr) m.arms.forEach(function (a, i) { if (fr[i]) a.front = true; }); return PERSON.front(Object.assign({ x: x, y: y, s: s, outfit: outfit, breath: br(t), lean: m.lean, head: m.head, arms: m.arms, face: face }, more || {})); }
function flip(x, inner) { return '<g transform="translate(' + f(2 * x) + ' 0) scale(-1 1)">' + inner + '</g>'; }
function win(p, k, pts, inner) { var id = "rpw" + (++CLIPN); return '<clipPath id="' + id + '"><path d="M' + pts.map(function (q) { return f(p[0] + q[0] * k) + ' ' + f(p[1] + q[1] * k); }).join(' L') + ' Z"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }   // a window round a point, its corners in the person's own units
function disc(p, r, inner) { var id = "rps" + (++CLIPN); return '<clipPath id="' + id + '"><circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="' + f(r) + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + '</g>'; }
// a drop that never came: grey, struck out
function noDrop(x, y, s, u) { return popIn(x, y, u, Z.drop(x, y, s, "#d8cfbb", .92) + '<path d="M' + f(x - 17 * s) + ' ' + f(y + 17 * s) + ' L' + f(x + 17 * s) + ' ' + f(y - 17 * s) + '" stroke="' + INK + '" stroke-width="' + f(6.4 * s) + '" stroke-linecap="round"/><path d="M' + f(x - 17 * s) + ' ' + f(y + 17 * s) + ' L' + f(x + 17 * s) + ' ' + f(y - 17 * s) + '" stroke="#b3222e" stroke-width="' + f(4 * s) + '" stroke-linecap="round"/>'); }

// 0 · «welcome, men»: the groom among his laughing friends; «but tell me…»: they fade, the lights go down, the camera goes to him alone
var FR1 = { hair: "#1d1511", hairL: "#57433a" }, FR2 = { hair: "#4a3020", hairL: "#8a6244" }, FR3 = { hair: "#241a15", hairL: "#5f4a3e" };
var ROSES = [[34, 246, 46, 20], [604, 262, 48, 160, 1], [22, 430, 40, 40, 1], [622, 452, 40, 200], [122, 206, 34, 80, 1], [536, 196, 34, 100], [20, 612, 46, 330], [624, 640, 48, 210, 1], [330, 182, 32, 20, 1], [226, 214, 28, 60], [440, 224, 28, 10]];
S(0, holdFly([320, 402, 1.02], [318, 366, 1.92], 1.12, 1.1), function (u, d, t) {
  var c = ct(0, 1), k = ss(c - .28, c + .3, u), lau = Math.min(2.75, .72 + u * 1.05), e0 = function (q) { return .12 * (1 - ss(0, .5, Math.sin(u * 3 + q))) ; };
  var back = RP.leafWall(-90, -90, 730, 880, 3, 50) + RP.garland(ROSES, t) + RP.festoon({ t: t, y: 26, sag: 34, n: 7, s: .3, seed: 2 }) ;
  var pals = act("laughClasp", Math.min(2.7, .5 + u * 1.02), t, 424, 492, 1.5, { base: "father", colors: { coat: "#5a4a3c", coatD: "#41352a", pants: "#4a3d31", pantsD: "#352b22", tie: "#c9a24b" } }, { mouth: "laugh", eyes: 0, brows: "raised", stubble: true, nose: { w: 1.16, l: 1.05 } }, ["relaxed", "relaxed"], { colors: FR3 }).svg +
    act("laughClasp", lau, t, 128, 560, 1.72, "friendSuit", { mouth: "laugh", eyes: 0, brows: "raised", beard: true }, ["relaxed", "relaxed"], { colors: FR1 }).svg +
    flip(520, act("laughClasp", Math.min(2.7, .95 + u * .95), t + .8, 520, 566, 1.74, "friendShirt", { mouth: "laugh", eyes: 0, brows: "raised", nose: { w: .92, l: 1.1 } }, ["relaxed", "relaxed"], { colors: FR2 }).svg);
  var bl = u > c - .06 && u < c + .16 ? Math.abs(u - c - .05) / .11 : blink(t, 2.2);
  return back + (k < 1 ? G("", pals, 1 - k) : "") + '<rect x="-100" y="-100" width="860" height="1000" fill="#140c06" opacity="' + f(.62 * k) + '"/>' +
    act("handHeart", Math.min(3.1, .42 + u * .95), t, 312, 668, 2.04, "groom", { mouth: u < c + .04 ? "grin" : "neutral", brows: k > .5 ? "raised" : "neutral", eyes: clamp(bl) * (1 + .08 * k), look: [0, .1] }, ["relaxed", "relaxed"], { lean: 1.5 * (1 - k), head: { tilt: 5 * Math.sin(u * 3.2) * (1 - k) - 3 * k, turn: .16 * (1 - k), nod: 0 } }).svg +
    (k < 1 ? RP.confetti(t + 2, 60, 640, 800, 1 - k, [[126, 244, 58], [418, 214, 52], [520, 246, 58], [312, 318, 74], [330, 470, 50]]) : "") + RP.festoon({ t: t, y: -26, sag: 46, n: 5, s: .6 }) + '<rect x="-100" y="-100" width="860" height="1000" fill="url(#rpvig)"/>'; });

// 1 · your wedding night, no blood came: what will you do?
S(1, still(W[0], W[1], W[2]), function (u, d, t) { var s = 1.36, Y = 758, a = ct(1, 1), b = ct(1, 2), k = ss(.05, .7, u), q = ss(b - .1, b + .25, u);
  var gone = at(u, b - .14, .25);
  return RP.festoon({ t: t, y: -20, sag: 40, n: 5, s: .5 }) + floor(Y, 280) +
    PERSON.front({ x: 476, y: PERSON.frontHipY({ s: s, legs: "stand", outfit: "groom" }, Y), s: s, outfit: "groom", breath: br(t), face: { look: [-.75 * k * (1 - q), .1 * (1 - q)], brows: k > .5 ? "raised" : "neutral", eyes: blink(t, .9) * (1 + .1 * q), mouth: "neutral" }, head: { turn: -.38 * k * (1 - q), tilt: -4 * q }, arms: [{ rel: [-20, 128], hand: "relaxed" }, { rel: [22, 128], hand: "relaxed" }] }).svg +
    PERSON.front({ x: 168, y: PERSON.frontHipY({ s: s * .96, legs: "stand", outfit: "bride" }, Y), s: s * .96, outfit: "bride", breath: br(t, 1.5), face: { look: [.6 * k, .5 * k], mouth: "neutral", brows: k > .5 ? "worried" : "neutral", eyes: blink(t, 2.2) }, head: { turn: .3 * k, tilt: 3 * k, nod: .25 * k }, arms: [{ rel: [18, 98], hand: "relaxed" }, { rel: [-14, 98], hand: "relaxed" }] }).svg +
    (gone < 1 ? G("", noDrop(324, 380, 2.7, u - a + .08) + chip(324, 482, "مانزلش دم", C2.RED, 30, u - a - .1), 1 - gone) : "") + quest(326, 505, 330, u - b + .08); });

// 2 · before you get angry (arms crossed, brows down: a measured clip, let go again when he starts to listen) · then: about half of women do not bleed
S(2, still(W[0], W[1], W[2]), function (u, d, t) { var b = ct(2, 1), k = ss(b - .22, b + .5, u), ck = lerp(2.95, .75, k), cr = ss(1.6, 2.4, ck);
  return act("crossNo", ck, t, 320, 770, 2.42, "groom", { brows: k < .45 ? "angry" : "neutral", mouth: k < .5 ? "frown" : "neutral", eyes: (k < .5 ? .8 : 1) * blink(t, 1.1), look: [0, .05] }, [cr > .3 ? "open" : "relaxed", cr > .3 ? "open" : "relaxed"], { head: { tilt: 5 * k, turn: 0, nod: .2 * (1 - k) } }, [cr > .35 ? 1 : 0, cr > .35 ? 1 : 0]).svg +
    (k < 1 ? G("", G("rotate(-14 214 330)", Z.pain(214, 330, 1.05 + .08 * Math.sin(t * 9))) + flip(426, G("rotate(-14 426 330)", Z.pain(426, 330, 1.05 + .08 * Math.sin(t * 9 + 1)))), 1 - k) : ""); });
S([2, 2], still(W[0], W[1], W[2]), function (u, d, t) { var g = "", i, c = ct(2, 3) - ct(2, 2), h = ss(c - .1, c + .35, u);
  for (i = 0; i < 10; i++) { var r = Math.floor(i / 5), q = i % 5, x = 78 + q * 121, y = r ? 780 : 474, s = .455, w = u - .02 - (r * 5 + q) * .04;
    var P = PERSON.front({ x: x, y: PERSON.frontHipY({ s: s, legs: "stand", outfit: "bride" }, y), s: s, outfit: "bride", face: { mouth: r && h > .5 ? "smile" : "neutral", eyes: blink(t, i * .7) }, breath: br(t, i), arms: [{ rel: [18, 98], hand: "relaxed" }, { rel: [-14, 98], hand: "relaxed" }] }).svg;
    g += popIn(x, y - 60, w, '<ellipse cx="' + x + '" cy="' + (y + 2) + '" rx="42" ry="6" fill="#3a2a1c" opacity=".3" filter="url(#hyb2)"/>' + (r ? P : G("", P, 1 - .5 * h)));
    var v = u - (r ? c : .42) - q * .07, by = 1.8 * Math.sin(t * 3 + i); g += r ? noDrop(x, 561 + by, .98, v) : G("", popIn(x, 254 + by, v, Z.drop(x, 254 + by, .98)), 1 - .35 * h); }
  return g + chip(320, 206, "النص نزل منهم دم", C2.GREY, 23, u - .3) + chip(320, 510, "والنص مانزلش… وده طبيعي", C2.GREEN, 25, u - c + .02); });

// 3 · her body and her morals: two frames on one chain, and the chain snaps
S(3, still(W[0], W[1] + 4, W[2] * .95), function (u, d, t) { var c = ct(3, 1) + .12, v = u - c, sw = v > 0 ? 3.2 * Math.exp(-2.4 * v) * Math.sin(9 * v) : 0, A = [234, 440], B = [406, 440], y = 430;
  function hang(x, inner, rot) { return G("rotate(" + f(rot) + " " + x + " 246)", Z.line([[x - 66, 296], [x, 246], [x + 66, 296]], "#3a2a1c", 4.4) + Z.line([[x - 66, 295], [x - 1, 245]], "#c9a878", 1.6) + inner + Z.circ(x + 2, 249, 9, "#1a120a", 0, ' opacity=".35" filter="url(#hyb2)"') + Z.circ(x, 246, 8.4, "url(#hybrass)", 2) + Z.circ(x - 2.4, 243.4, 2.4, "#fff3d6", 0)); }
  return hang(121, RP.frame(121, y, 150, 220, 32, G("", '<rect x="-80" y="-115" width="160" height="230" fill="#f3e7cf"/>' + noDrop(0, 0, 3.1, u - .12)), {}), -sw) + hang(519, RP.frame(519, y, 150, 220, 32, '<rect x="-80" y="-115" width="160" height="230" fill="#f3e7cf"/>' + RP.heart(0, 4, 1.42, null, 1 + .045 * Math.sin(t * 5.4)), {}), sw) +
    [A, B].map(function (p) { return Z.circ(p[0], p[1], 9, "none", 7, "") + '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="9" fill="none" stroke="#c79a3c" stroke-width="3.6"/>'; }).join("") + RP.chain(A, B, 30, v, 7) +
    chip(121, 634, "جسمها", C2.TEAL, 34, u - .15) + chip(519, 634, "أخلاقها", C2.RED, 34, u - .35) + (v > .35 ? popIn(320, 640, v - .35, '<text x="320" y="672" text-anchor="middle" paint-order="stroke" stroke="' + PAPER + '" stroke-width="9" style="font:800 96px \'Noto Sans Arabic\';fill:' + C2.ORANGE + '">≠</text>') : ""); });

// 4 · the Egyptian fatwa house
S(4, holdFly(W, [320, 356, 1.2], ct(4, 1) - .25, 1.5), function (u, d, t) { var a = ct(4, 1), b = ct(4, 2), k = 1 - at(u, 0, .55), Y = 206;
  return G('translate(' + f(100 - 620 * k) + ' ' + f(Y + 60 * k) + ') rotate(' + f(-9 * k) + ')', Z.page({ col: "#1f6b4a", head: "دار الإفتاء المصرية", sub: "ملخص فتوى · ديسمبر 2022", cols: [null, C2.RED], px: 34, big: [u > a - .05 ? "الغشاء" : "", u > b - .05 ? "مش دليل على عفة واحدة" : ""] })) +
    draw("M126 " + f(Y + 212) + " H" + f(514), at(u, b + .4, .5), C2.ORANGE, 6); });

// 5, 6 · she is scared, waiting for one thing from you; «it's okay… don't be afraid» — one scene, so nothing jumps between the two lines
S(5, function (u) { var c = ct(5, 2), l6 = LN[6].start - LN[5].start; return camPath([214, 462, 1.72], [[c - .3, 1.25, W], [l6 + .25, 1.35, [316, 436, 1.14]]])(u); }, function (u, d, t) {
  var c1 = ct(5, 1), c2 = ct(5, 2), l6 = LN[6].start - LN[5].start, a = l6 + ct(6, 1), b = l6 + ct(6, 2), g = ss(c2 - .35, c2 + .15, u), calm = ss(a + .1, b + .4, u), hug = ss(l6 - .3, l6 + .45, u), up = ss(c2 - .2, c2 + .35, u), s = 1.76, y = 716, bx = 212, gx = 428;
  // her measured rubbing slows to a stop under his hand: the clip's clock runs out as he touches her
  var ck = u < l6 ? u * .9 : l6 * .9 + .9 * (.6 * (1 - Math.exp(-(u - l6) / .6))), wm = MOCAP.sway("worryHands", ck + .4);
  var w = act("worryHands", wm, t, bx, y + 6, s * .97, "bride", { brows: calm < .4 ? "worried" : "neutral", mouth: calm > .55 ? "smile" : calm > .2 ? "neutral" : "frown", eyes: blink(t, 1.25) * (u < c1 ? .8 : 1), look: [lerp(.05, .8, up), lerp(.75, -.15, up)] }, ["relaxed", "relaxed"], { head: { turn: lerp(.05, .36, up), tilt: lerp(4, 7 * calm + 1, up), nod: .3 * (1 - up) } });
  var hand = [(w.joints.wr[0][0] + w.joints.wr[1][0]) / 2 + 40, (w.joints.wr[0][1] + w.joints.wr[1][1]) / 2 - 12], sh = [gx - 40 * s, y - 121 * s], r0 = [-18, 126], r1 = [(hand[0] - sh[0]) / s, (hand[1] - sh[1]) / s];
  var talk = u > a - .06 && u < a + .5 ? .55 * Math.abs(Math.sin((u - a) * 9)) : u > b - .04 && u < b + .55 ? .6 * Math.abs(Math.sin((u - b) * 10)) : 0;
  var gr = g <= 0 ? "" : PERSON.front({ x: gx, y: y, s: s, outfit: "groom", breath: br(t), lean: -2.5 * hug, face: { look: [-.8, .15], mouth: talk > .06 ? "talk" : hug > .5 ? "smile" : "neutral", jaw: talk, brows: "raised", eyes: blink(t, .5) }, head: { turn: -.42, tilt: -4 * hug, nod: .1 * hug }, arms: [hug > 0 ? { rel: [lerp(r0[0], r1[0], hug), lerp(r0[1], r1[1], hug) - 10 * Math.sin(hug * Math.PI)], bend: -1, hand: "relaxed" } : { rel: r0, hand: "relaxed" }, { rel: [20, 126], hand: "relaxed" }] }).svg;
  var bub = u > c2 + .28 ? popIn(380, 426, u - c2 - .28, (function () { var k = ss(l6 - .1, l6 + .25, u), full = "عادي… متخافيش", bw = lerp(150, tw(full, 40) + 52, k), bh = lerp(78, 88, k), X = lerp(222, 414 - bw, k), Y = lerp(240, 222, k); return Z.bubble(X, Y, bw, bh, [lerp(388, 368, k), lerp(424, 432, k)]) + (k < .5 ? RP.dots(X + bw / 2, Y + bh / 2, t) : '<text x="' + f(X + bw - 26) + '" y="' + f(Y + 57) + '" style="font:800 40px \'Noto Sans Arabic\';fill:' + C2.GREEN + '" direction="rtl">' + (u > a - .05 ? "عادي…" : "") + (u > b - .05 ? " متخافيش" : "") + '</text>'); })()) : "";
  return RP.festoon({ t: t, y: -20, sag: 40, n: 5, s: .5 }) + w.svg + (g > 0 ? G("", gr, g) : "") + bub; });

// 7 · she will remember it all her life: the wedding picture in its frame, then the same two under it, grown old
function wedding(t) { return '<rect x="-120" y="-140" width="240" height="280" fill="url(#rpstudio)"/>' + PERSON.front({ x: 34, y: 128, s: .92, outfit: "groom", breath: .4, face: { mouth: "smile", look: [-.2, 0] }, head: { turn: -.15, tilt: -5 }, arms: [{ rel: [-20, 128], hand: "relaxed" }, { rel: [22, 128], hand: "relaxed" }] }).svg + PERSON.front({ x: -36, y: 134, s: .88, outfit: "bride", breath: .4, face: { mouth: "smile", look: [.2, 0] }, head: { turn: .15, tilt: 6 }, arms: [{ rel: [18, 98], hand: "relaxed" }, { rel: [-14, 98], hand: "relaxed" }] }).svg; }
S(7, holdFly([320, 158, 2.5], W, .42, 1.2), function (u, d, t) { var s = 1.42, fl = 756, y = fl - 118 * s, k = Math.min(5.2, 1 + u * .8), m = MOCAP.pose("comfortHer", k, ["relaxed", "relaxed"]);
  var wif = PERSON.front({ x: 252, y: y + 4, s: s * .95, outfit: "grandma", age: "old", legs: "sit", breath: br(t, 1.4), lean: 3, head: { turn: .26, tilt: 9 }, arms: [{ rel: [14, 104], hand: "relaxed" }, { rel: [-20, 104], hand: "relaxed" }], face: { mouth: "smile", eyes: blink(t, .4), look: [.5, 0] } });
  // her upper arm: a point .6 of the way down it, `o` units out from its middle line (minus = the outer side)
  var fs = wif.joints.sh[0], fe = wif.joints.el[0], fl2 = Math.hypot(fe[0] - fs[0], fe[1] - fs[1]), ux = (fe[0] - fs[0]) / fl2, uy = (fe[1] - fs[1]) / fl2, grip = function (o, k) { k = k == null ? .6 : k; return [fs[0] + ux * fl2 * k + uy * o * s, fs[1] + uy * fl2 * k - ux * o * s]; };
  // his arm goes down behind her back (`him`), and a second drawing gives only the fingers that come round her far arm
  function him(arm) { return PERSON.front({ x: 396, y: y, s: s, outfit: "grandpa", age: "old", legs: "sit", breath: br(t), lean: -2, head: { turn: -.34, tilt: -6, nod: 0 }, arms: [arm, m.arms[1]], face: { mouth: "smile", glasses: true, eyes: blink(t, 1.7), look: [-.6, .1] } }); }
  var hus = him({ to: [262, y - 78 * s], bend: -1, hand: "relaxed" }), fin = him({ to: grip(-21.5, .6), bend: 1, rot: 20, hand: "relaxed" }).svg;
  return RP.room(t, 690) + RP.plant(58, 706, 1.75, t) + RP.frame(320, 158, 150, 178, 30, wedding(t)) + RP.sofa(320, fl, 600, s) + RP.pillow(112, fl - 172 * s, 92, -14) + hus.svg + wif.svg + '<clipPath id="rphs"><path d="M' + [grip(-14.2, .47), grip(-14.2, 1.1), grip(28, 1.1), grip(28, .53), grip(4, .5)].map(function (p) { return f(p[0]) + ' ' + f(p[1]); }).join(' L') + ' Z"/></clipPath><g clip-path="url(#rphs)">' + fin + '</g>' + win(hus.joints.wr[1], s, [[-44, -18], [-27, -16], [-21, -13.8], [-7, -10.4], [6, -10.6], [13, -12], [13, 20], [-44, 20]], fin); });

// 8 · now think of your own daughter in her place: the girl holding her father's hand becomes a bride, and he turns grey, in the same spot
S(8, still(W[0], W[1], W[2]), function (u, d, t) {
  var c = ct(8, 1), q = ct(8, 2), k = ss(c - .55, c - .05, u), Y = 768, s1 = 1.32, sg = .9, sb = 1.24, fx = lerp(214, 118, ss(q - .75, q - .05, u)), dx = fx - 214, H = [298 + dx, 500];
  var young = k < 1 ? floor(Y, 170, 300) + PERSON.front({ x: fx, y: PERSON.frontHipY({ s: s1, legs: "stand" }, Y), s: s1, outfit: { base: "casual", top: "shirt", colors: { shirt: "#8fb0c9", shirtD: "#6a8ca6" } }, breath: br(t), face: { mouth: "smile", moustache: true, look: [.6, .8], eyes: blink(t, 1.3) }, head: { turn: .32, tilt: 6, nod: .1 }, arms: [{ rel: [-18, 126], hand: "relaxed" }, { to: H, rot: 82, hand: "relaxed" }] }).svg +
    PERSON.front({ x: 404, y: PERSON.frontHipY({ s: sg, legs: "stand", age: "child", outfit: "girl" }, Y), s: sg, outfit: "girl", age: "child", breath: br(t, 2), face: { mouth: "smile", look: [-.5, -.7], eyes: blink(t, .2) }, head: { turn: -.26, tilt: -6 + 2 * Math.sin(t * 2) }, arms: [{ to: [H[0] + 31, H[1] + 41], rot: 192, hand: "relaxed", bend: -1 }, { rel: [12, 112], hand: "relaxed" }] }).svg : "";
  var hk = MOCAP.pose("handHeart", Math.min(3, .5 + Math.max(0, u - q + .3) * .85), ["relaxed", "relaxed"]), bx = 404 + dx * 1.18;
  var old = k > 0 ? floor(Y, 200, 300 + dx) + PERSON.front({ x: fx, y: PERSON.frontHipY({ s: s1, legs: "stand" }, Y), s: s1, outfit: "father", age: "old", breath: br(t), face: { mouth: u > q + .3 ? "neutral" : "smile", moustache: true, brows: u > q + .3 ? "worried" : "neutral", look: [u > q + .7 ? 0 : .6, .05], eyes: blink(t, 1.3) }, head: { turn: .32 - .27 * ss(q + .5, q + .95, u), tilt: 5 }, arms: [hk.arms[0], { to: [H[0], H[1]], rot: 80, hand: "relaxed" }] }).svg +
    PERSON.front({ x: bx, y: PERSON.frontHipY({ s: sb, legs: "stand", outfit: "bride" }, Y), s: sb, outfit: "bride", breath: br(t, 2), face: { mouth: "smile", look: [ss(q, q + .5, u) * .7, -.1], eyes: blink(t, .2) }, head: { turn: .3 * ss(q, q + .5, u), tilt: 2 }, arms: [{ to: [H[0] + 11, H[1] + 7], rot: 104, hand: "relaxed" }, { rel: [-14, 98], hand: "relaxed" }] }).svg : "";
  var hs = ss(q - .55, q + .1, u), hx = 536 + 90 * (1 - hs), him = hs > 0 ? G("", '<g style="filter:brightness(0) opacity(.46)">' + PERSON.front({ x: hx, y: PERSON.frontHipY({ s: s1, legs: "stand", outfit: "groom" }, Y), s: s1, outfit: "groom", breath: br(t), head: { turn: -.35 }, arms: [{ rel: [-20, 128], hand: "relaxed" }, { rel: [22, 128], hand: "relaxed" }] }).svg + '</g>' + quest(hx - 2, 318, 86, u - q + .05, "#fbf3e2"), hs) : "";
  var bub = popIn(500, 344, u - q + .04, Z.bubble(306, 452, 304, 98, [506, 348]) + '<path d="M336 526 H548" stroke="#c9bda3" stroke-width="3.4" stroke-dasharray="3 10" stroke-linecap="round"/>' + RP.caret(572, 530, 54, t));
  return RP.festoon({ t: t, y: -20, sag: 40, n: 5, s: .5 }) + (k > 0 ? RP.confetti(t, 44, 640, 800, k * (1 - ss(q + .3, q + 1.1, u)), [[214, 280, 60], [404, 296, 70], [118, 280, 60], [300, 296, 60]]) : "") + (young ? G("", young, 1 - k) : "") + him + (old ? G("", old, k) : "") + bub; });
})();
