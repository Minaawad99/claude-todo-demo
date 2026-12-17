// ── «قمل العانة» — shots. Drawings in draw.js (PL.*, traced from real photos, see ../refs/SOURCES.md), the eye from
// «مكبس الرموش» (LC.eyeFront), people from the shared person kit. Camera: the «طب إزاي؟» move — dead still on a drawing, then
// an eased ~1.8 s fly onto the part being talked about and back out. The life is in the drawing: legs and antennae twitch,
// the gut pulses, hairs sway, blood runs in the vessel, the drum turns.
var Z = PL, MUTE = "#6d6a64", RED = "#9c2a1e";
function pp() { return paper() + Z.DEFS + LC.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
function circ(id, cx, cy, r, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')',
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 3) + '" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="3"/><clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><g clip-path="url(#' + id + ')"><rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="' + PAPER + '"/>' + inner + '</g>'); }
function lerp2(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
function hairThrough(a, b, w, t, seed) { var dx = b[0] - a[0], dy = b[1] - a[1], k0 = (-80 - a[1]) / dy, k1 = (870 - a[1]) / dy, sw = 3 * Math.sin(t * .9 + (seed || 0));
  var p0 = [a[0] + dx * k0 + sw, -80], p1 = [a[0] + dx * k1, 870]; return Z.hair([p1, lerp2(p1, p0, .33), lerp2(p1, p0, .66), p0], w, {}); }
// the hero: the crab louse holding two coarse hairs, every detail
function hero(x, y, s, t, o) { var T4 = Z.tips(x, y, s); o = o || {}; return hairThrough(T4[2], T4[4], 24 * s / .56, t, 1) + hairThrough(T4[3], T4[5], 24 * s / .56, t, 2) + Z.louse(x, y, s, Object.assign({ blood: .5 }, o)); }
function skin(t, o) { return Z.skinBlock(320, 380, .95, Object.assign({ at: [-10, -40] }, o || {})) + Z.G("translate(310 330) scale(.2 .11)", Z.louse(0, 0, 1, { blood: (o && o.blood) || .9, detail: 0, shadow: false })); }
function ground() { return '<rect x="-200" y="640" width="1040" height="400" fill="#eec1a3"/><rect x="-200" y="640" width="1040" height="400" fill="url(#pls)"/><path d="M-200 640 H840" stroke="' + INK + '" stroke-width="2.4"/>'; }
function nitScene(t, h, extra) { return pp() + ground() + Z.hair([[300, 760], [310, 500], [300 + 3 * Math.sin(t), 250], [330 + 5 * Math.sin(t), -60]], 46, {}) + Z.nit(322, 560, 1.0, { hatch: h }) + (extra || ""); }
function couple(t, k) { var br = .5 + .5 * Math.sin(t * 1.4);
  var A = PERSON.front({ x: 250, y: 560, s: 1.0, outfit: "casual", legs: "stand", breath: br, arms: [{ rel: [-14, 70], hand: "relaxed" }, { to: [352, 470], bend: 1, hand: "relaxed" }], face: { mouth: "smile", look: [.4, 0] }, head: { turn: .3 } });
  var B = PERSON.front({ x: 400, y: 560, s: .95, outfit: "womanCasual", legs: "stand", breath: br, arms: [{ to: [300, 470], bend: -1, hand: "relaxed" }, { rel: [14, 70], hand: "relaxed" }], face: { mouth: "smile", look: [-.4, 0] }, head: { turn: -.3 } });
  return A.svg + B.svg; }
function man(t, o) { return PERSON.front(Object.assign({ x: 320, y: 470, s: 1.15, outfit: "casual", legs: "stand", breath: .5 + .5 * Math.sin(t * 1.4), arms: [{ rel: [-60, -95], hand: "open", straight: true }, { rel: [14, 72], hand: "relaxed" }], face: { stubble: true, brows: "worried" } }, o || {})); }
function blinkAt(t) { var p = (t % 3.7) / 3.7; return p > .955 ? Math.sin((p - .955) / .045 * Math.PI) : 0; }
function eyeLice(t) { return LC.eyeFront(320, 380, 1.45, { curl: 1, blink: blinkAt(t) * .4 }) + [[-128, -18, 20], [-52, -64, 5], [20, -70, -8], [98, -46, -20], [140, -22, -30]].map(function (q, i) { var x = 320 + q[0] * 1.45, y = 380 + q[1] * 1.45;
  return Z.nit(x + 6, y - 26, .075, { rot: q[2] - 8, embryo: false }) + (i % 2 ? '' : Z.louse(x, y + 2, .042, { detail: 0, shadow: false, rot: q[2] * 2, blood: 1 })); }).join(""); }

// ── scenes with people, the way the other account's episodes open and breathe (eyelash-mites, covered-face, smoking):
// a full coloured room behind a person-kit figure, and a magnifier circle that shows the hidden thing on them ──
var NB = CF;   // the night bedroom, the nightstand and the bed with a sleeper (night.js, from «البطانية على الوش»)
function classroom(t) { var o = '<defs><linearGradient id="clw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3d6ac"/><stop offset="1" stop-color="#cbbd8f"/></linearGradient>' +
    '<linearGradient id="clb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3d5a47"/><stop offset="1" stop-color="#253b2e"/></linearGradient></defs>';
  o += '<rect x="-40" y="-40" width="720" height="880" fill="url(#clw)"/>';
  for (var i = 0; i < 12; i++) o += '<path d="M' + (i * 60) + ' 0 V600" stroke="#fff" stroke-width="14" opacity=".04"/>';
  o += NB.box([[-40, 470], [680, 470], [680, 640], [-40, 640]], "#8d9b6c", 2) + '<path d="M-40 470 H680" stroke="#5f6c43" stroke-width="5"/>';   // painted dado
  // the chalkboard: wooden frame, chalk tray, faint sums and letters, an eraser smudge
  o += NB.box([[24, 58], [470, 58], [470, 330], [24, 330]], "#7a4f30", 2.4) + NB.box([[40, 74], [454, 74], [454, 314], [40, 314]], "url(#clb)", 2) +
    '<ellipse cx="300" cy="180" rx="120" ry="44" fill="#fff" opacity=".06"/>' +
    T("٢ + ٣ = ٥", 360, 150, 38, "#eef0e6", 700).replace('<text ', '<text opacity=".75" ') + T("أ  ب  ت  ث", 180, 150, 34, "#eef0e6", 700).replace('<text ', '<text opacity=".7" ') +
    '<path d="M70 230 Q140 210 200 236 T330 228" stroke="#eef0e6" stroke-width="3" fill="none" opacity=".5"/>' +
    NB.box([[30, 330], [464, 330], [470, 346], [24, 346]], "#a7774f", 2) + '<rect x="90" y="322" width="44" height="12" rx="3" fill="#f3efe4" stroke="' + INK + '" stroke-width="1.4"/><rect x="380" y="320" width="56" height="16" rx="3" fill="#6d5844" stroke="' + INK + '" stroke-width="1.4"/>';
  // the wall clock, ticking
  var a = t * 6 * Math.PI / 180;
  o += '<circle cx="560" cy="130" r="50" fill="#f6f1e2" stroke="' + INK + '" stroke-width="4"/><circle cx="560" cy="130" r="44" fill="none" stroke="#9c2a1e" stroke-width="3"/>';
  for (i = 0; i < 12; i++) { var b = i * Math.PI / 6; o += '<path d="M' + f(560 + Math.sin(b) * 36) + ' ' + f(130 - Math.cos(b) * 36) + ' L' + f(560 + Math.sin(b) * 41) + ' ' + f(130 - Math.cos(b) * 41) + '" stroke="' + INK + '" stroke-width="2.4"/>'; }
  o += '<path d="M560 130 L560 102" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/><path d="M560 130 L' + f(560 + Math.sin(a) * 34) + ' ' + f(130 - Math.cos(a) * 34) + '" stroke="#9c2a1e" stroke-width="2"/><circle cx="560" cy="130" r="4" fill="' + INK + '"/>';
  // the floor and a school desk with a bag
  o += '<rect x="-40" y="640" width="720" height="200" fill="#a27650"/>'; for (i = 0; i < 9; i++) o += '<path d="M' + (i * 90 - 80) + ' 840 L' + (i * 76 - 10) + ' 640" stroke="#6e4c31" stroke-width="2" opacity=".7"/>';
  o += '<path d="M-40 640 H680" stroke="' + INK + '" stroke-width="2.4"/>';
  o += NB.box([[460, 548], [660, 548], [640, 578], [440, 578]], "#c99a62", 2.2) + NB.box([[440, 578], [640, 578], [640, 592], [440, 592]], "#8f6638", 2) + '<path d="M458 592 V780 M624 592 V780" stroke="#5c5f66" stroke-width="9"/><path d="M458 592 V780 M624 592 V780" stroke="' + INK + '" stroke-width="1.5" opacity=".6"/>' +
    NB.box([[500, 500], [580, 494], [592, 548], [496, 548]], "#c45a3c", 2) + '<path d="M512 512 Q540 488 572 506" stroke="#8a3524" stroke-width="5" fill="none"/>';
  return o; }
// the schoolboy scratching his head (the review sheet's boy), breathing, the scratching hand moving
function boy(t) { var sc = 5 * Math.sin(t * 9);
  return PERSON.front({ x: 230, y: 600, s: 1.3, outfit: { base: "casual", colors: { shirt: "#6f9bb3", shirtD: "#527d96" } }, legs: "stand", breath: .5 + .5 * Math.sin(t * 1.4),
    arms: [{ to: [210 + sc, 318], bend: -1, hand: "relaxed" }, { rel: [12, 70], hand: "relaxed" }], face: { brows: "worried", mouth: "frown", look: [.3, -.3] }, head: { tilt: -6 } }); }
// a magnifier: a lens with a handle-free rim, a leader to the spot, and what it shows inside
function lens(id, cx, cy, r, inner, to, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var a = Math.atan2(to[1] - cy, to[0] - cx), ex = cx + Math.cos(a) * (r + 6), ey = cy + Math.sin(a) * (r + 6);
  return '<path d="M' + f(ex) + ' ' + f(ey) + ' L' + f(to[0]) + ' ' + f(to[1]) + '" stroke="#f4eee0" stroke-width="6" opacity="' + f(k) + '"/><path d="M' + f(ex) + ' ' + f(ey) + ' L' + f(to[0]) + ' ' + f(to[1]) + '" stroke="' + ORANGE + '" stroke-width="2.6" stroke-dasharray="7 5" opacity="' + f(k) + '"/><circle cx="' + f(to[0]) + '" cy="' + f(to[1]) + '" r="6" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="1.5" opacity="' + f(k) + '"/>' +
    circ(id, cx, cy, r, inner, k) + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 1) + '" fill="none" stroke="' + ORANGE + '" stroke-width="6" transform="translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(pop(k)) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')"/>'; }
function headLiceInside(t, cx, cy) { var sw = 3 * Math.sin(t * 1.1);
  return '<rect x="' + (cx - 200) + '" y="' + (cy - 200) + '" width="400" height="400" fill="#e9c6a6"/>' + Z.hair([[cx - 150, cy + 160], [cx - 90, cy + 20], [cx - 40 + sw, cy - 180]], 11, {}) + Z.hair([[cx - 60, cy + 170], [cx, cy + 10], [cx + 60 + sw, cy - 180]], 11, {}) + Z.hair([[cx + 40, cy + 170], [cx + 90, cy], [cx + 160 + sw, cy - 170]], 11, {}) +
    Z.nit(cx - 92, cy + 40, .12, { rot: 30, embryo: false }) + Z.headLouse(cx + 6, cy + 10, .3, { rot: 30 + 4 * Math.sin(t * 1.3) }); }
// the man in bed at night, awake and scratching under the duvet: scratch marks flicker over the groin
function scratchMarks(x, y, t, k) { var o = "", ph = (t * 3) % 1; for (var i = 0; i < 3; i++) { var a = -1.2 + i * .5, r = 34 + 8 * Math.sin(t * 9 + i);
  o += '<path d="M' + f(x + Math.cos(a) * r) + ' ' + f(y + Math.sin(a) * r) + ' q' + f(10 + 4 * Math.sin(t * 11 + i)) + ' -6 ' + f(18) + ' -16" stroke="' + RED + '" stroke-width="4" fill="none" stroke-linecap="round" opacity="' + f(k * (.55 + .45 * Math.sin(t * 13 + i * 2))) + '"/>'; } return o; }
function nightBed(t, o) { o = o || {}; var bx = 20, by = 600, bs = 1.45, B = NB.bed(bx, by, bs, { cover: "chest", face: { eyes: o.eyes == null ? 1 : o.eyes, brows: "worried", mouth: "frown" }, breath: .5 + .5 * Math.sin(t * 1.6) });
  var gx = bx + 262 * bs, gy = by - 40 * bs;
  return { svg: NB.room({ stand: false }) + B.svg + scratchMarks(gx, gy, t, o.itch == null ? 1 : o.itch), head: B.head, groin: [gx, gy + 20] }; }
function crabInside(t, cx, cy) { return '<rect x="' + (cx - 200) + '" y="' + (cy - 200) + '" width="400" height="400" fill="#e7c3a2"/>' + G('translate(' + f(cx - 300) + ' ' + f(cy - 380) + ')', hero(300, 380, .34, t)); }

// the man standing, scratching down low and embarrassed: one hand at the groin over the trousers, the other rubbing the back
// of his neck, eyes sideways to check nobody sees. o.outfit, o.x, o.y, o.s
function itchMan(t, o) { o = o || {}; var x = o.x || 300, y = o.y || 470, sc = o.s || 1.15, rub = 6 * Math.sin(t * 9);
  var base = { x: x, y: y, s: sc, outfit: o.outfit || "office", legs: "stand", breath: .5 + .5 * Math.sin(t * 1.4),
    face: { brows: "worried", mouth: "frown", look: [o.look == null ? -.8 : o.look, .1], stubble: true }, head: { turn: -.25, tilt: 5 } };
  var H = PERSON.front(Object.assign({}, base, { arms: [{ rel: [-14, 70] }, { rel: [14, 70] }] })).joints.head;   // where the head sits, for the hand on the neck
  var P = PERSON.front(Object.assign({}, base, { arms: [{ to: [x - 2 + rub * .6, y + 34 * sc], bend: -1, hand: "relaxed" }, { rel: [16, 70], hand: "relaxed" }] }));
  return { svg: P.svg + scratchMarks(x + 4, y + 30 * sc, t, 1), groin: [x, y + 36 * sc], P: P }; }
// a bright office behind him: pale wall, a window with blinds and daylight, a desk with a screen, a plant, a coworker's door
function office(t) { var o = '<defs><linearGradient id="ofw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8e1cf"/><stop offset="1" stop-color="#d4cab2"/></linearGradient></defs>';
  o += '<rect x="-40" y="-40" width="720" height="880" fill="url(#ofw)"/>';
  o += NB.box([[40, 60], [300, 60], [300, 330], [40, 330]], "#bcd5e6", 2.4) + '<rect x="40" y="60" width="260" height="270" fill="#e9f3f8" opacity=".5"/>';
  for (var i = 0; i < 14; i++) o += '<rect x="44" y="' + (66 + i * 19) + '" width="252" height="11" rx="2" fill="#f4f1e8" stroke="#a9a08a" stroke-width="1.2"/>';
  o += '<path d="M290 64 V330" stroke="#8a8170" stroke-width="2"/><rect x="32" y="330" width="276" height="14" rx="3" fill="#cfc4aa" stroke="' + INK + '" stroke-width="2"/>';
  o += NB.box([[420, 120], [600, 120], [600, 560], [420, 560]], "#9a7553", 2.4) + '<circle cx="436" cy="350" r="6" fill="#d6b36a" stroke="' + INK + '" stroke-width="1.4"/>' + NB.box([[440, 150], [580, 150], [580, 300], [440, 300]], "#86634a", 1.6);
  o += '<rect x="-40" y="560" width="720" height="280" fill="#9aa1a5"/><path d="M-40 560 H680" stroke="' + INK + '" stroke-width="2.4"/>'; for (i = 0; i < 8; i++) o += '<path d="M' + (i * 100 - 60) + ' 840 L' + (i * 84) + ' 560" stroke="#7d8488" stroke-width="2"/>';
  // the desk on the left with a monitor and a mug, a plant in the corner
  o += NB.box([[-40, 430], [200, 430], [200, 452], [-40, 452]], "#b98a5c", 2.2) + '<path d="M180 452 V600" stroke="#5c5f66" stroke-width="10"/>' + NB.box([[20, 300], [170, 300], [170, 400], [20, 400]], "#2c3038", 2.2) + '<rect x="30" y="310" width="130" height="80" fill="#5b88a6"/><rect x="30" y="310" width="130" height="80" fill="#fff" opacity=".12"/><path d="M85 400 L105 400 L112 430 L78 430 Z" fill="#555a62" stroke="' + INK + '" stroke-width="2"/>' +
    NB.box([[150, 400], [178, 400], [176, 430], [152, 430]], "#d0573a", 1.8);
  var sw = 3 * Math.sin(t * .8); o += NB.box([[560, 520], [624, 520], [614, 580], [570, 580]], "#b86b45", 2.2);
  [[-60, -90], [-20, -120], [20, -100], [50, -70], [-40, -60]].forEach(function (q, k) { o += '<path d="M592 522 Q' + (592 + q[0] / 2 + sw) + ' ' + (522 + q[1] / 2) + ' ' + (592 + q[0] + sw) + ' ' + (522 + q[1]) + '" stroke="#4f7a4a" stroke-width="9" fill="none" stroke-linecap="round"/>'; });
  return o; }

// 4 · «اسمه قمل العانة… وطوله حوالي 1.5 ملّي بس» — the hero, then a fly onto it with the scale bar
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hero(300, 380, .56, t) + label(300, 360, 470, 90, "قمل العانة", OLIVE, at(u, .3, .5), 26); });
shot([4, 1], fly(W, [320, 400, 1.25], 1.8), function (u, d, t) { var k = at(u, .4, .8);
  return pp() + hero(300, 380, .56, t) + G("", '<path d="M170 650 H430 M170 638 V662 M430 638 V662" stroke="' + INK + '" stroke-width="3"/>', k) + chip("1.5 مم", 300, 610, ORANGE, at(u, .8, .4)); });
// 5 · «طب ليه شكله كابوريا؟» — the hero, a question mark; then the claws
shot(5, fly([320, 400, 1.25], W, 1.8), function (u, d, t) { return pp() + hero(300, 380, .56, t) + q(540, 700, at(u, .3, .3), 120); });
shot([5, 1], fly(W, [140, 380, 1.7], 1.8), function (u, d, t) { var T4 = Z.tips(300, 380, .56); return pp() + hero(300, 380, .56, t) + label(T4[2][0] + 8, T4[2][1] - 10, 200, 230, "مخلب", ORANGE, at(u, 1.4, .5), 24) + label(T4[4][0] + 6, T4[4][1] - 8, 230, 520, "مخلب", ORANGE, at(u, 1.6, .5), 24); });
shot([5, 2], still(320, 330, 1.0), function (u, d, t) { return pp() + Z.clawZoom(330, 330, 1.0, { hair: "thick" }) + label(300, 250, 320, 120, "زي الكلّابة", ORANGE, at(u, .3, .5), 26); }, { tr: "in" });
// 6 · the claw is sized for a thick hair, like a key in a lock
shot(6, still(320, 330, 1.0), function (u, d, t) { return pp() + Z.clawZoom(330, 330, 1.0, { hair: "thick" }) + label(440, 290, 520, 520, "شعرة تخينة", OLIVE, at(u, .3, .5), 24); });
shot([6, 1], fly([320, 330, 1.0], [400, 340, 1.5], 1.8), function (u, d, t) { var g = .5 + .5 * Math.sin(t * 3);
  return pp() + Z.clawZoom(330, 330, 1.0, { hair: "thick" }) + '<ellipse cx="440" cy="350" rx="' + f(100 + 8 * g) + '" ry="' + f(70 + 6 * g) + '" fill="none" stroke="' + OLIVE + '" stroke-width="4" opacity="' + f(.4 + .4 * g) + '"/>' + check(560, 220, .9, at(u, 1.2, .5), OLIVE); });
shot([6, 2], still(320, 393, 1), function (u, d, t) { var k = at(u, .1, 1.0), kx = lerp(560, 360, k);
  var lock = '<rect x="200" y="260" width="230" height="260" rx="22" fill="#c9a24a" stroke="' + INK + '" stroke-width="3"/><rect x="200" y="260" width="230" height="260" rx="22" fill="url(#plv)"/><circle cx="315" cy="390" r="44" fill="#a98234" stroke="' + INK + '" stroke-width="3"/><rect x="304" y="380" width="70" height="20" fill="#2a2016"/>';
  var key = G('translate(' + f(kx) + ' 390)', '<circle cx="150" cy="0" r="52" fill="#d9b860" stroke="' + INK + '" stroke-width="3"/><circle cx="150" cy="0" r="18" fill="' + PAPER + '" stroke="' + INK + '" stroke-width="2"/><path d="M98 -10 H-40 v12 h-10 v14 h-12 v-14 h-10 v18 h-12 v-18 h-10 v12 h-12 v-12 h-8 V10 H98 Z" fill="#e2c46e" stroke="' + INK + '" stroke-width="2.4"/>');
  return pp() + lock + key + chip("زي المفتاح في الكالون", 320, 640, MUTE, at(u, .2, .3)) + check(480, 220, .9, at(u, 1.1, .5), OLIVE); }, { tr: "out" });
// 7 · it can't grip a thin head hair; it looks for a coarse one
shot(7, still(320, 330, 1.0), function (u, d, t) { return pp() + Z.clawZoom(330, 330, 1.0, { hair: "thin" }) + label(440, 290, 520, 520, "شعرة رفيعة", MUTE, at(u, .3, .5), 24); }, { tr: "in" });
shot([7, 1], still(320, 330, 1.0), function (u, d, t) { return pp() + Z.clawZoom(330, 330, 1.0, { hair: "thin" }) + cross(560, 200, 1, at(u, .1, .5)) + chip("بيفلت", 320, 640, ORANGE, at(u, .3, .3)); });
shot([7, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hero(300, 380, .56, t) + chip("الشعر التخين", 320, 720, OLIVE, at(u, .2, .3)); }, { tr: "out" });
// 8 · «طب بياكل إيه؟» — on the skin; the stylets go down to the capillary; blood rises
shot(8, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + skin(t, { feed: 0, blood: .3 }) + q(560, 130, at(u, .2, .3), 110); }, { tr: "fade" });
shot([8, 1], fly(W, [320, 380, 1.45], 1.8), function (u, d, t) { return pp() + skin(t, { feed: at(u, .2, 1.6), blood: .4 }) + label(316, 412, 470, 540, "بيغرز بقه", ORANGE, at(u, 1.2, .5), 22); });
shot([8, 2], fly([320, 380, 1.45], W, 1.8), function (u, d, t) { return pp() + skin(t, { feed: 1, blood: .4 + .5 * at(u, 0, d) }) + label(316, 412, 450, 610, "الوعاء الدموي", RED, at(u, .3, .5), 22) + chip("كذا مرة في اليوم", 320, 150, ORANGE, at(u, .6, .3)); });
// 9 · its saliva makes the itch; worse at night
shot(9, fly(W, [330, 370, 1.4], 1.8), function (u, d, t) { return pp() + skin(t, { feed: 1, itch: at(u, .2, 1.4) }) + label(312, 452, 200, 610, "لعاب", "#5e7d24", at(u, 1.2, .5), 24); });
shot([9, 1], still(W[0], W[1], W[2]), function (u, d, t) { var M = itchMan(t, { x: 340, y: 430, s: 1.45, outfit: "home", look: .7 });   // up at night by the bed, the clock at 3:07
  return pp() + NB.DEFS + NB.room() + M.svg + chip("بيزيد بالليل", 160, 560, BLUE, at(u, .4, .3)); }, { tr: "fade" });
// 10 · small bluish-grey spots
shot(10, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bluePatch(320, 393, 1.0, { show: at(u, .1, 1.4) }); }, { tr: "in" });
shot([10, 1], fly(W, [230, 300, 1.5], 1.8), function (u, d, t) { return pp() + Z.bluePatch(320, 393, 1.0) + label(200, 245, 210, 120, "أزرق رمادي", BLUE, at(u, 1.0, .5), 24) + label(320, 323, 400, 420, "مكان القرصة", RED, at(u, 1.5, .5), 20); });
// 11 · «طب بيكتر إزاي؟» — the nit glued at the root with a glue water can't wash off
shot(11, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + hero(300, 380, .56, t) + q(540, 700, at(u, .2, .3), 120); }, { tr: "out" });
shot([11, 1], still(W[0], W[1], W[2]), function (u, d, t) { return nitScene(t, 0) + label(370, 400, 520, 470, "البيضة", ORANGE, at(u, .4, .5), 24) + label(340, 690, 500, 720, "جذر الشعرة", "#9c5a52", at(u, .8, .5), 22); }, { tr: "in" });
shot([11, 2], fly(W, [310, 560, 1.6], 1.8), function (u, d, t) { var s = ""; for (var i = 0; i < 6; i++) { var p = (u * .8 + i / 6) % 1; s += '<ellipse cx="' + f(230 + i * 30) + '" cy="' + f(420 + p * 200) + '" rx="6" ry="9" fill="#9cc6e4" stroke="' + BLUE + '" stroke-width="1.4" opacity="' + f(p > .85 ? (1 - p) / .15 : 1) + '"/>'; }
  return nitScene(t, 0, s) + label(306, 590, 190, 650, "الغرا", MUTE, at(u, 1.3, .5), 20); });
// 12 · in about a week it hatches
shot(12, fly([310, 560, 1.6], W, 1.8), function (u, d, t) { return nitScene(t, 0) + chip("7 أيام", 140, 120, ORANGE, at(u, .2, .3)); });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { var h = at(u, 0, 1.4); return nitScene(t, h) + chip("7 أيام", 140, 120, ORANGE, 1) + G('translate(' + f(lerp(380, 470, at(u, .8, 1))) + ' ' + f(lerp(330, 250, at(u, .8, 1))) + ')', Z.louse(0, 0, .16, { blood: .1 }), at(u, .8, .4)); });
// 13 · «طب ده كله بيوصلك إزاي أصلًا؟» — a cliffhanger over the hero
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { var P = PERSON.front({ x: 300, y: 470, s: 1.15, outfit: "casual", legs: "stand", breath: .5 + .5 * Math.sin(t * 1.4),
    arms: [{ to: [285 + 4 * Math.sin(t * 2.2), 232], bend: -1, hand: "relaxed" }, { rel: [14, 72], hand: "relaxed" }], face: { stubble: true, brows: "worried", mouth: "o", look: [.4, -.4] }, head: { tilt: -8 } });
  return pp() + P.svg + q(470, 230, at(u, .2, .3), 120) + q(540, 330, at(u, .5, .3), 80) + G("", Z.louse(520, 520, .12, { blood: .5, shadow: false }), at(u, .8, .3)) + '<path d="M500 500 Q440 420 400 380" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 6" fill="none" opacity="' + f(at(u, .9, .4)) + '"/>'; }, { tr: "out" });
// 14–15 · the link-in-bio hook over the hero, then back to the louse
function heroScene(t) { return Z.DEFS + LC.DEFS + hero(300, 380, .56, t); }
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(heroScene(t), u, { phase: "in" }); });
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(heroScene(t), u, { phase: "out" }); });
shot([15, 1], still(W[0], W[1], W[2]), function (u, d, t) { var k = at(u, .2, 1.2), lx = lerp(258, 382, k), ly = 330 - 60 * Math.sin(Math.PI * k);
  return pp() + couple(t) + G('translate(' + f(lx) + ' ' + f(ly) + ')', Z.louse(0, 0, .06, { detail: 0, shadow: false, blood: .5 })) + '<path d="M258 330 Q320 250 382 330" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 7" fill="none" opacity=".8"/>' + chip("تلامس قريب", 320, 120, ORANGE, at(u, .3, .3)); }, { tr: "fade" });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + couple(t) + '<path d="M258 330 Q320 250 382 330" stroke="' + ORANGE + '" stroke-width="3" stroke-dasharray="8 7" fill="none" opacity=".8"/>' + chip("تلامس قريب", 320, 120, ORANGE, 1) + chip("العلاقة الحميمة", 320, 720, RED, at(u, .2, .3)); });
// 16 · a condom doesn't protect: the louse holds the hair around it
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + skin(t, { feed: 0 }) + chip("الواقي", 320, 70, MUTE, at(u, .1, .3)) + cross(470, 70, .8, at(u, .5, .5)); }, { tr: "fade" });
shot([16, 1], fly(W, [320, 260, 1.5], 1.8), function (u, d, t) { return pp() + skin(t, { feed: 0 }) + chip("الواقي", 320, 70, MUTE, 1) + cross(470, 70, .8, 1); });
shot([16, 2], still(320, 260, 1.5), function (u, d, t) { return pp() + skin(t, { feed: 0 }) + label(318, 320, 470, 200, "ماسكة في الشعر", ORANGE, at(u, .2, .5), 18); });
// 17 · not only down there: armpits, beard, eyebrows, even the eyelashes
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { var P = man(t), J = P.joints; return pp() + P.svg + label(J.hip[0][0] + 23, J.hip[0][1] + 8, 520, 520, "تحت", RED, at(u, .2, .5), 24); }, { tr: "out" });
shot([17, 1], still(W[0], W[1], W[2]), function (u, d, t) { var P = man(t), J = P.joints;
  return pp() + P.svg + label(J.hip[0][0] + 23, J.hip[0][1] + 8, 520, 520, "تحت", RED, 1, 24) + label(J.sh[0][0] + 6, J.sh[0][1] + 22, 110, 330, "الباط", MUTE, at(u, .1, .5), 24) + label(J.head[0] + 4, J.head[1] + 19, 520, 250, "الدقن", BLUE, at(u, .6, .5), 24); });
shot([17, 2], fly(W, [320, 300, 1.9], 1.8), function (u, d, t) { var P = man(t), J = P.joints;
  return pp() + P.svg + label(J.head[0] - 12, J.head[1] - 12, 200, 250, "الحواجب", OLIVE, at(u, .3, .5), 16) + label(J.head[0] + 11, J.head[1] - 5, 440, 250, "الرموش", ORANGE, at(u, .8, .5), 16); });
shot([17, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + eyeLice(t) + circ("c17", 490, 600, 117, Z.hair([[380, 760], [470, 560], [560, 470]], 14, {}) + Z.louse(490, 600, .17, { detail: 1, shadow: false, rot: 30 }), at(u, .3, 1)); }, { tr: "in" });
// 18 · the myth: public toilets, poor hygiene… no
function toilet(x, y, s) { return G('translate(' + x + ' ' + y + ') scale(' + s + ')', '<path d="M-60 -120 H60 V-20 H-60 Z" fill="#f4f4f2" stroke="' + INK + '" stroke-width="3"/><path d="M-80 -20 H80 Q80 60 20 80 L30 130 H-30 L-20 80 Q-80 60 -80 -20 Z" fill="#f4f4f2" stroke="' + INK + '" stroke-width="3"/><ellipse cx="0" cy="-12" rx="70" ry="16" fill="#d9dcde" stroke="' + INK + '" stroke-width="2"/><rect x="30" y="-110" width="20" height="10" rx="3" fill="#b9bfc4"/>'); }
function soap(x, y, s) { return G('translate(' + x + ' ' + y + ') scale(' + s + ')', '<rect x="-70" y="-40" width="140" height="80" rx="30" fill="#e7a3a0" stroke="' + INK + '" stroke-width="3"/><circle cx="60" cy="-60" r="16" fill="#fff" stroke="#9aa8b4" stroke-width="2" opacity=".85"/><circle cx="90" cy="-90" r="10" fill="#fff" stroke="#9aa8b4" stroke-width="2" opacity=".85"/>'); }
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + toilet(190, 330, 1.2) + soap(450, 360, 1.2) + chip("الحمام العام", 190, 560, MUTE, at(u, .1, .3)) + chip("قلة النضافة", 450, 560, MUTE, at(u, .6, .3)); }, { tr: "fade" });
shot([18, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + toilet(190, 330, 1.2) + soap(450, 360, 1.2) + chip("الحمام العام", 190, 560, MUTE, 1) + chip("قلة النضافة", 450, 560, MUTE, 1) + cross(190, 330, 1.6, at(u, 0, .4)) + cross(450, 360, 1.6, at(u, .15, .4)) + G("", T("لأ", 320, 720, 110, ORANGE, 800), at(u, .1, .3)); });
// 19 · it can't fly or jump; off the body it dies in a day or two
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.louse(320, 330, .34, { blood: .2 }) + '<path d="M120 300 Q60 150 160 90" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="10 8" fill="none"/>' + cross(110, 170, .9, at(u, .3, .5)) + chip("مبتطيرش", 150, 60, MUTE, at(u, .2, .3)) +
  '<path d="M520 300 q30 -80 70 -20" stroke="' + BLUE + '" stroke-width="4" stroke-dasharray="10 8" fill="none"/>' + cross(560, 200, .9, at(u, .9, .5)) + chip("مبتنطّش", 500, 60, MUTE, at(u, .8, .3)); }, { tr: "out" });
shot([19, 2], fly(W, [320, 500, 1.3], 1.8), function (u, d, t) { var a = (t * .8) % (Math.PI * 2);
  return pp() + Z.louse(320, 330, .34, { blood: .2 * (1 - at(u, .5, 1.5)) }) + '<g transform="translate(320 600)"><circle r="80" fill="#fbf8f1" stroke="' + INK + '" stroke-width="3"/><path d="M0 0 V-58" stroke="' + INK + '" stroke-width="6" stroke-linecap="round" transform="rotate(' + f(a * 57.3) + ')"/><path d="M0 0 V-40" stroke="' + INK + '" stroke-width="8" stroke-linecap="round" transform="rotate(' + f(a * 4.8) + ')"/></g>' + chip("يوم أو اتنين", 320, 720, ORANGE, at(u, .6, .3)); });
// 20 · a normal shower won't wash it off: it holds the hair with its claws
function showerScene(t) { var T4 = Z.tips(320, 560, .3); return pp() + Z.shower(320, 160, .9) + hairThrough(T4[2], T4[4], 26, t, 1) + hairThrough(T4[3], T4[5], 26, t, 2) + Z.louse(320, 560, .3, { blood: .3 }); }
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return showerScene(t) + chip("الدُش", 130, 80, BLUE, at(u, .2, .3)); }, { tr: "fade" });
shot([20, 1], fly(W, [300, 560, 1.7], 1.8), function (u, d, t) { var T4 = Z.tips(320, 560, .3); return showerScene(t) + label(T4[2][0], T4[2][1], 160, 470, "قافشة بمخالبها", ORANGE, at(u, 1.3, .5), 18); });
// 21 · «طب العلاج؟» — a lotion from the pharmacy, after asking a doctor; repeat after 7–10 days
shot(21, fly([300, 560, 1.7], W, 1.8), function (u, d, t) { return showerScene(t) + q(540, 720, at(u, .3, .3), 120); });
shot([21, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(320, 380, 1.3 + .01 * Math.sin(t * 2)) + chip("من الصيدلية", 320, 700, OLIVE, at(u, .3, .3)); }, { tr: "in" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { var P = PERSON.front({ x: 470, y: 560, s: .95, outfit: { base: "doctor", tie: false, hair: "long", fem: true }, legs: "stand", breath: .5 + .5 * Math.sin(t * 1.4), arms: [{ rel: [-40, 40], hand: "point" }, { rel: [14, 70], hand: "relaxed" }], face: { mouth: "smile" } });
  return pp() + Z.bottle(170, 400, .9) + P.svg + chip("اسأل الدكتور", 320, 720, BLUE, at(u, .2, .3)); });
shot([21, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.bottle(170, 300, .95) + Z.comb(170, 600, .7, { rot: -10 + 4 * Math.sin(t * 2) }) + Z.calendar(470, 320, .75, at(u, .3, .4) > .5 ? [1, 9] : [1]) + chip("بعد 7–10 أيام", 470, 470, ORANGE, at(u, .8, .3)); }, { tr: "out" });
shot([21, 4], still(W[0], W[1], W[2]), function (u, d, t) { return nitScene(t, 1) + chip("البيض اللي فقس", 320, 120, ORANGE, at(u, .2, .3)); }, { tr: "fade" });
// 22 · sheets and clothes in hot water; the partner treated at the same time
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.washer(320, 400, 1.05, { hot: 1 }) + chip("مية سخنة", 320, 60, ORANGE, at(u, .3, .3)); }, { tr: "fade" });
shot([22, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + couple(t) + check(320, 150, 1.1, at(u, .2, .5), OLIVE) + chip("الاتنين يتعالجوا", 320, 720, OLIVE, at(u, .5, .3)); }, { tr: "fade" });
// 23 · in short: claws that fit the hair, blood several times a day, eggs that hatch in a week
function recap(n, u) { var s = ""; var it = [["مخالب على مقاس الشعرة", OLIVE], ["دم كذا مرة في اليوم", RED], ["بيض بيفقس في أسبوع", ORANGE]];
  for (var k = 0; k < n; k++) s += chip(it[k][0], 320, 560 + k * 66, it[k][1], k === n - 1 ? at(u, 0, .3) : 1, 22); return s; }
shot(23, still(320, 330, 1.0), function (u, d, t) { return pp() + hero(300, 300, .44, t); }, { tr: "out" });
shot([23, 1], still(320, 330, 1.0), function (u, d, t) { return pp() + hero(300, 300, .44, t) + recap(1, u); });
shot([23, 2], still(320, 330, 1.0), function (u, d, t) { return pp() + hero(300, 300, .44, t, { blood: .9 }) + recap(2, u); });
shot([23, 3], still(320, 330, 1.0), function (u, d, t) { return pp() + hero(300, 300, .44, t, { blood: .9 }) + recap(3, u); });
// 24 · the oddest: humans got this louse from gorillas, about 3 million years ago
shot(24, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.gorilla(320, 330, .78, { blink: blinkAt(t) }) + q(540, 720, at(u, .2, .3), 110); }, { tr: "fade" });
shot([24, 2], fly(W, [380, 420, 1.2], 1.8), function (u, d, t) { return pp() + Z.gorilla(320, 330, .78, { blink: blinkAt(t) }) + circ("c24", 500, 620, 107, Z.louse(500, 620, .2, { blood: .3 }), at(u, .3, .8)); });
shot([24, 3], still(380, 420, 1.2), function (u, d, t) { return pp() + Z.gorilla(320, 330, .78, { blink: blinkAt(t) }) + circ("c24b", 500, 620, 107, Z.louse(500, 620, .2, { blood: .3 })) + chip("3 مليون سنة", 230, 660, ORANGE, at(u, .2, .3), 26); });

// ── opening card, bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  // like the other account's openings: a real moment with a person, in colour, and a lens on the hidden thing.
  // line 0: a schoolboy scratching his head in class, the lens shows a head louse on his hair. line 1: the same, the head
  // louse crossed out. line 2: a man at the office, scratching down low and embarrassed; the lens shows the crab louse.
  var s = Z.DEFS + LC.DEFS + NB.DEFS, l = LN[li], u = t - l.start;
  if (li < 2) { var P = boy(t);
    s += '<g transform="translate(-16 -40)">' + classroom(t) + P.svg + lens("hk" + li, 490, 430, 110, headLiceInside(t, 490, 430), [P.joints.head[0] + 18, P.joints.head[1] - 42], li === 0 ? at(u, .5, .4) : 1) +
      (li === 1 ? cross(490, 430, 2.4, at(u, .3, .6)) : chip("قملة الراس", 490, 570, ORANGE, at(u, .9, .3))) + '</g>'; }
  else { var M = itchMan(t, { x: 290, y: 400, s: 1.3 });
    s += '<g transform="translate(-16 -40)">' + office(t) + M.svg + lens("hk2", 500, 215, 100, crabInside(t, 500, 215), M.groin, at(u, .9, .45)) + chip("قمل العانة", 500, 350, ORANGE, at(u, 1.6, .3)) + '</g>'; }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.louse(90, 150, .14, { detail: 0, shadow: false, blood: .5 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.clawZoom(110, 150, .34, { hair: "thick" }) + Z.louse(300, 140, .26, { blood: .8 }) + Z.nit(450, 200, .45, {}) + Z.gorilla(545, 140, .22) +
    callout("1", 50, 50, ease(u / .3)) + callout("2", 300, 30, ease(u / .3 - .5)) + callout("3", 430, 60, ease(u / .3 - 1)) + callout("4", 560, 250, ease(u / .3 - 1.5));
};
