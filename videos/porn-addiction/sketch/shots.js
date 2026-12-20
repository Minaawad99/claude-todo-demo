// ── «إدمان الإباحية… ليه صعب تبطّل؟» — shots. Drawings in draw.js … draw4.js (PA.*, traced from real photos, ../refs/SOURCES.md),
// approved on the review sheet (../review-drawings.jpg). The locked «البروتين» look (videos/_templates/DRAWING.md).
// Camera: dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about, a new shot on every caption
// chunk (1.5–3 s). Life: the man breathes and blinks, dopamine drifts in the cleft, the feed scrolls, the wave rolls.
var Z = PA, RED = "#c3203a", GREEN = "#4f8a3a", TEAL = "#4f8a7a", DARK = "#2a2016", GOLD = "#c9a24a";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
// keep the view inside the 640×786 drawing at any zoom
function cam(x, y, z) { var hw = 320 / z, hh = 393 / z; return [Math.min(640 - hw, Math.max(hw, x)), Math.min(786 - hh, Math.max(hh, y)), z]; }
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 24; var w = txt.length * sz * .58 + 34;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<g data-flat="1"><rect x="' + f(-w / 2 + 3) + '" y="' + f(-sz * .95 + 4) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="#000" opacity=".18"/><rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="9" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/></g>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 150, ORANGE, 800), clamp(k == null ? 1 : k)); }
function popAt(x, y, k, inner) { k = pop(k); if (k <= 0) return ""; return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ') translate(' + f(-x) + ' ' + f(-y) + ')', inner); }
// seq(line, cams, draw): one shot per caption chunk of the line, still on cams[0] then a fly from each camera to the next.
// draw(u, d, t, j) gets the chunk index j, so what appeared in an earlier chunk stays drawn.
function seq(line, cams, draw, tr) {
  cams.forEach(function (c, j) {
    var prev = j ? cams[j - 1] : null, same = prev && prev[0] === c[0] && prev[1] === c[1] && prev[2] === c[2];
    shot(j ? [line, j] : line, j && !same ? fly(prev, c, 1.8) : still(c[0], c[1], c[2]), function (u, d, t) { return pp() + draw(u, d, t, j); }, { tr: j ? "fade" : (tr || "fade") });
  });
}
function on(j, from, u, t0, dur) { return j > from ? 1 : j < from ? 0 : at(u, t0 || .1, dur || .4); }

// 4 · what happens in your brain while you watch: the lens on the man's head
seq(4, [W, cam(440, 250, 1.6)], function (u, d, t, j) { return Z.brainLens() + (j === 1 ? chip("مخك", 440, 440, ORANGE, at(u, .9, .3)) : ""); });
// 5 · dopamine in the reward centre, the same as eating when hungry
var B5 = [320, 380, .42], NAC = Z.brainAt(320, 380, .42, "NAC"), VTA = Z.brainAt(320, 380, .42, "VTA");
function brain5(u, j) { var g = j === 0 ? at(u, .1, 1.6) : 1;
  return Z.brainSag(B5[0], B5[1], B5[2], { path: g, glow: j >= 1 ? 1 : g * .6, flow: 1 }) +
    label(VTA[0], VTA[1], 470, 640, "الدوبامين", ORANGE, on(j, 0, u, .5, .6), 26) + label(NAC[0], NAC[1], 262, 600, "مركز المكافأة", ORANGE, on(j, 1, u, .6, .6), 26); }
seq(5, [W, cam(NAC[0] + 30, NAC[1] + 40, 1.7), W, W], function (u, d, t, j) {
  return brain5(u, j) + (j >= 2 ? popAt(520, 120, on(j, 2, u, .1, .5), Z.iconBoxG(420, 20, 200, 180, '<rect width="200" height="180" fill="#f4eee0"/>' + Z.koshary(100, 100, .6))) : "") +
    (j === 3 ? G("", Z.halo(520, 232, "لما تاكل وإنت جعان", 22, DARK), at(u, .1, .4)) : ""); });
// 6 · every click brings something new… and the brain releases dopamine again
seq(6, [W, cam(300, 380, 1.45), W], function (u, d, t, j) {
  if (j < 2) return Z.phoneFeed(300, 380, 1.05) + (j === 1 ? chip("حاجة جديدة", 300, 90, ORANGE, at(u, .9, .3)) : chip("ضغطة", 470, 700, DARK, at(u, .3, .3)));
  return Z.brainSag(B5[0], B5[1], B5[2], { path: 1, glow: .7 + .3 * Math.sin(t * 3), flow: 1, flood: at(u, 0, 1.2) * .7 }) + chip("دوبامين تاني", 320, 720, ORANGE, at(u, .3, .3)); }, "fade");
// 7 · like an open buffet where nobody says enough
seq(7, [W, cam(360, 430, 1.25)], function (u, d, t, j) { return Z.buffet() + (j === 1 ? chip("ماحدش بيقولك كفاية", 340, 680, RED, at(u, .9, .3)) : ""); });
// 8 · so why do you need more with time?  9 · flooded with dopamine every day, the brain cuts its receptors to protect itself
var SY = [320, 400, .95];
seq(8, [W, cam(320, 470, 1.35)], function (u, d, t, j) { return Z.synapse(SY[0], SY[1], SY[2], { flood: .2 }) + label(250, 488, 300, 650, "المستقبلات", OLIVE, on(j, 0, u, .3, .5), 26) + (j === 1 ? chip("أكتر", 480, 690, ORANGE, at(u, .2, .3)) + q(480, 640, at(u, .4, .3), 90) : ""); });
seq(9, [cam(320, 470, 1.35), W, cam(320, 580, 1.4), W], function (u, d, t, j) {
  var fl = j === 0 ? .2 + .5 * at(u, 0, 1.6) : j === 1 ? .7 + .3 * at(u, 0, 1) : 1, rec = j < 2 ? 9 : j === 2 ? 9 - Math.round(5 * at(u, .2, 1.6)) : 4, lost = j < 2 ? 0 : j === 2 ? Math.round(3 * at(u, .4, 1.4)) : 3;
  return Z.synapse(SY[0], SY[1], SY[2], { flood: fl, rec: rec, lost: lost }) + (j >= 1 ? chip("كل يوم", 120, 90, BLUE, on(j, 1, u, .2, .3)) : "") +
    (j >= 2 ? label(358, 600, 250, 700, "بتتسحب جوه", ORANGE, on(j, 2, u, 1, .5), 22) : "") + (j === 3 ? chip("مستقبلات أقل", 320, 740, RED, at(u, .1, .3)) + chip("بيحمي نفسه", 500, 90, BLUE, at(u, .5, .3)) : ""); });
// 10 · longer and stronger, to feel the same thing
seq(10, [cam(320, 190, 1.3), cam(320, 410, 1.3), cam(320, 610, 1.3)], function (u, d, t, j) { return Z.timeStronger(); });
// 11 · like a man who drinks a lot of coffee… the cup no longer wakes him
seq(11, [W, cam(267, 330, 1.2)], function (u, d, t, j) { return Z.coffeeMan() + (j === 0 ? chip("فنجان ورا فنجان", 320, 700, DARK, at(u, .4, .3)) : ""); });
// 12 · link in bio  13 · back to the topic: so where's the harm?
function cliff() { return Z.brainSag(320, 400, .42, { path: 1, glow: 1 }); }
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "in" }); }, { tr: "fade" });
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(cliff(), u, { phase: "out" }); });
shot([13, 1], fly(W, cam(320, 420, 1.2), 1.8), function (u, d, t) { var k = at(u, 0, 1.4); return pp() + Z.brainSag(320, 400, .42, { path: 1 - k, glow: 1 - k, dull: k }) + chip("الضرر فين", 320, 730, DARK, at(u, .6, .3)) + q(470, 700, at(u, .8, .3), 80); });
// 14 · normal things — studying, work, time with people — feel dull
seq(14, [W, cam(320, 210, 1.5), cam(320, 500, 1.5), W], function (u, d, t, j) { return Z.dullLife(); });
// 15 · masturbation becomes the button you press with any boredom or upset
seq(15, [W, cam(320, 430, 1.55), cam(250, 260, 1.35)], function (u, d, t, j) { return Z.redButton(); });
// 16 · then comes guilt, the guilt upsets you… so you go back
seq(16, [W, cam(320, 440, 1.5), W], function (u, d, t, j) { return Z.guiltLoop(); });
// 17 · doctors link it to problems in the real relationship: the body got used to the screen
seq(17, [W, cam(240, 520, 1.5), cam(394, 300, 1.3)], function (u, d, t, j) { return Z.ringsScreen(); });
// 18 · myths: blindness, hair loss, infertility… no. The real harm: when it's the only way out of any upset
var M18 = [cam(110, 170, 1.8), cam(318, 170, 1.8), cam(528, 170, 1.8), cam(320, 200, 1.25), cam(320, 560, 1.45), cam(320, 560, 1.45), W];
seq(18, [W].concat(M18.slice(0, 6)), function (u, d, t, j) {
  return Z.myths() + (j === 4 ? G('translate(320 200)', cross(0, 0, 2.6, at(u, .1, .5))) + chip("لأ", 320, 340, RED, at(u, .2, .3), 34) : ""); });
// 19 · how to quit: first know when it comes — alone? at night? bored?
seq(19, [W, cam(322, 430, 1.5), cam(320, 150, 1.2)], function (u, d, t, j) { return Z.triggers() + (j === 0 ? chip("إزاي تبطّل", 320, 720, ORANGE, at(u, .3, .3)) : ""); });
// 20 · make it harder: the phone out of the bedroom at night, and a filter
seq(20, [W, cam(260, 560, 1.4), cam(500, 250, 1.6)], function (u, d, t, j) { return Z.doorFilter() + (j === 0 ? chip("صعّب الطريق", 320, 80, ORANGE, at(u, .2, .3)) : ""); });
// 21 · when the urge comes don't sit there, get up: shower, walk, workout, call
seq(21, [W, cam(260, 470, 1.4), cam(320, 130, 1.15)], function (u, d, t, j) { return Z.moveOut(); });
// 22 · an urge is like a wave… it rises, then breaks on its own
seq(22, [cam(320, 220, 1.35), cam(300, 520, 1.5), cam(420, 600, 1.3)], function (u, d, t, j) { return Z.waveUrge(); });
// 23 · if you slip don't say «it's all ruined»… start again right away; the brain recovers with time
seq(23, [cam(318, 320, 1.6), cam(318, 320, 1.6), cam(290, 480, 1.25), cam(460, 640, 1.6)], function (u, d, t, j) {
  return Z.streak() + (j === 1 ? G('translate(318 220)', Z.stamp(0, 0, 1, "خلاص باظت", -10), at(u, .1, .3)) + G('translate(318 220)', cross(0, 0, 1.7, at(u, .9, .5))) : ""); });
// 24 · if you can't do it alone, see a psychiatrist… there's no shame in that
seq(24, [W, cam(420, 500, 1.6), W], function (u, d, t, j) { return Z.doctor(); });
// 25 · bottom line: quick dopamine, the brain adapts and wants more… the fix: know the trigger, make it harder, move
function tips(n, u) { var L = [["triggers", 20, 30, "اعرف السبب"], ["doorFilter", 340, 30, "صعّب الطريق"], ["moveOut", 180, 410, "واتحرك"]], s = "";
  for (var i = 0; i < n; i++) { var k = i === n - 1 ? at(u, 0, .45) : 1, p = L[i], cx = p[1] + 140, cy = p[2] + 170, box = Z.iconBoxG(p[1], p[2], 280, 340, G('scale(.4375)', Z[p[0]]()));
    s += popAt(cx, cy, k, box + chip(p[3], cx, p[2] + 305, GREEN, 1, 24) + check(p[1] + 248, p[2] + 34, .9, i === n - 1 ? at(u, .4, .5) : 1, GREEN)); } return s; }
seq(25, [W, W, cam(320, 560, 1.45), cam(170, 215, 1.55), cam(330, 250, 1.15), W], function (u, d, t, j) {
  if (j === 0) return Z.brainSag(320, 400, .42, { path: 1, glow: 1, flow: 1 }) + chip("دوبامين سريع", 320, 730, ORANGE, at(u, .1, .3));
  if (j === 1) return Z.brainSag(320, 400, .42, { path: 1, glow: 1, flow: 1, flood: 1 }) + chip("دوبامين سريع", 320, 730, ORANGE, 1);
  if (j === 2) return Z.synapse(SY[0], SY[1], SY[2], { flood: 1, rec: 4, lost: 3 }) + chip("ويطلب أكتر", 320, 740, RED, at(u, .9, .3));
  return tips(j - 2, u); });
// 26 · the weirdest: dopamine isn't the pleasure chemical, it's the «want» chemical… an hour of scrolling
seq(26, [W, cam(440, 230, 1.5), cam(200, 230, 1.5), cam(360, 600, 1.3), cam(360, 600, 1.3)], function (u, d, t, j) { return Z.wantLike(); });

// ── opening card (the over-detailed hook), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  window.__t = t; var s = Z.DEFS + '<clipPath id="inC"><rect width="608" height="660" rx="6"/></clipPath><g clip-path="url(#inC)">';
  if (li === 0) s += G('translate(-16 -50) scale(.95)', Z.bedroom({ night: 0, pose: "put" }));
  else if (li === 1) s += G('translate(-16 -50) scale(.95)', Z.bedroom({ night: 1 }));
  else s += G('translate(-16 -60) scale(.95)', Z.faceGlow());
  return s + '</g>';
};
SCENE.bumper = function (u, t) { window.__t = t; return Z.DEFS + '<rect width="180" height="200" fill="#1e2433"/>' + Z.phoneBack(90, 112, 1.05, -8, 1); };
SCENE.outro = function (svg, u, t) { window.__t = t;
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.brainSag(100, 140, .14, { path: 1, glow: 1, flow: 1 }) +
    Z.iconBoxG(205, 40, 170, 200, '<rect width="170" height="200" fill="#f6f1e6"/>' + Z.synapse(85, 70, .26, { flood: 1, rec: 4, lost: 2 })) +
    Z.iconBoxG(390, 40, 100, 200, '<rect width="100" height="200" fill="#f6f1e6"/>' + G('translate(-20 -30) scale(.3)', Z.waveUrge())) +
    G('translate(500 50)', Z.G('scale(.2)', Z.streak())) +
    callout("1", 60, 50, ease(u / .3)) + callout("2", 220, 55, ease(u / .3 - .5)) + callout("3", 405, 55, ease(u / .3 - 1)) + callout("4", 515, 60, ease(u / .3 - 1.5));
};
