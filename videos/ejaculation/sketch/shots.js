// ── «القذف بيحصل إزاي جوه جسمك؟» — shots. Drawings in draw.js (EJ.*, traced from real anatomy, ../refs/SOURCES.md),
// the man and the hands from the shared person kit, the link hook from the shared link-hook kit. Camera: the «طب إزاي؟»
// move — dead still on a drawing, then an eased ~1.8 s fly onto the part being talked about, and back out. The life is in
// the drawing: sperm travel, the nerve fires, glands glow, the neck clamps, the bulb muscle pulses every 0.8 s.
var Z = EJ, ZC = Z.C, SP = Z.SGPT, MUTE = "#6d6a64";
function pp() { return paper() + Z.DEFS; }
var W = [320, 393, 1];
function chip(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 22; var w = txt.length * sz * .62 + 30;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="' + f(-sz * .95) + '" width="' + f(w) + '" height="' + f(sz * 1.8) + '" rx="8" fill="' + col + '" stroke="' + INK + '" stroke-width="1.6"/>' + T(txt, 0, sz * .32, sz, "#fbf8f1", 800)); }
function q(x, y, k, sz) { return G("", T("؟", x, y, sz || 140, ORANGE, 800), clamp(k == null ? 1 : k)); }
// the master cut placed at (x, y, s); pt(name) gives where a part sits on the panel
var SG0 = [330, 400, .74];
function sag(o, at0) { var a = at0 || SG0; return Z.sagittal(a[0], a[1], a[2], o); }
function pt(n, at0) { var a = at0 || SG0; return [a[0] + SP[n][0] * a[2], a[1] + SP[n][1] * a[2]]; }
function L(n, lx, ly, txt, col, k, sz, at0) { var p = pt(n, at0); return label(p[0], p[1], lx, ly, txt, col, k, sz || 22); }
function lens(cx, cy, r, inner, k) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; var id = "ln" + (++CLIPN);
  return G('translate(' + f(cx) + ' ' + f(cy) + ') scale(' + f(k) + ') translate(' + f(-cx) + ' ' + f(-cy) + ')', '<clipPath id="' + id + '"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '"/></clipPath><circle cx="' + cx + '" cy="' + cy + '" r="' + (r + 6) + '" fill="#eee5d0" stroke="#2a2016" stroke-width="4"/><g clip-path="url(#' + id + ')"><rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="#eee5d0"/>' + inner + '</g><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#2a2016" stroke-width="3"/>'); }
function box(txt, x, y, col, k, sz) { k = pop(k == null ? 1 : k); if (k <= 0) return ""; sz = sz || 32; var w = txt.length * sz * .6 + 50;
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(k) + ')', '<rect x="' + f(-w / 2) + '" y="-40" width="' + f(w) + '" height="80" rx="12" fill="' + col + '"/>' + T(txt, 0, 12, sz, "#fbf8f1", 900)); }
function ring(x, y, r, v, k, txt) { k = clamp(k); var a = v * k * 6.283, ex = x + Math.sin(a) * r, ey = y - Math.cos(a) * r;
  return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbf8f1" stroke="#d8cdb4" stroke-width="18"/>' + (k > 0 ? '<path d="M' + x + ' ' + (y - r) + ' A' + r + ' ' + r + ' 0 ' + (a > Math.PI ? 1 : 0) + ' 1 ' + f(ex) + ' ' + f(ey) + '" stroke="' + OLIVE + '" stroke-width="18" fill="none" stroke-linecap="round"/>' : '') +
    '<circle cx="' + x + '" cy="' + y + '" r="' + (r + 10) + '" fill="none" stroke="' + INK + '" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="' + (r - 10) + '" fill="none" stroke="' + INK + '" stroke-width="2"/>' + N(txt || Math.floor(v * 100 * k) + "%", x, y + 16, 46, OLIVE); }
function brain(x, y, s) { var o = '<path d="M-60 10 C-80 -30 -50 -70 -10 -66 C10 -90 60 -80 66 -40 C96 -30 90 20 60 30 C50 56 -10 60 -30 40 C-60 50 -80 30 -60 10 Z" fill="#e9b9b0" stroke="' + INK + '" stroke-width="3"/>' +
  '<path d="M-40 -30 q20 -10 30 10 q10 -20 30 -10 M-50 10 q20 10 40 -6 q20 16 50 0 M0 -60 q-6 30 6 60" stroke="#b5776d" stroke-width="2.4" fill="none"/><path d="M10 40 q6 20 -6 40" stroke="' + INK + '" stroke-width="10" stroke-linecap="round" fill="none"/>';
  return G('translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')', o); }

// ── 4 · «طب الإشارة بتيجي منين؟ من أعصاب في أسفل ضهرك… المرحلة الأولى: الإطلاق» ──
shot(4, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.spine(250, 400, .95, { signal: 0 }) + q(520, 260, at(u, .2, .3)); });
shot([4, 1], fly(W, [330, 300, 1.45], 1.8), function (u, d, t) { return pp() + Z.spine(250, 400, .95, { signal: at(u, .2, .6) }) + label(410, 218, 520, 120, "الإشارة", ORANGE, at(u, 1.2, .5), 24) + chip("T12 – L2", 200, 120, MUTE, at(u, .6, .3), 20); });
shot([4, 2], still(SG0[0], SG0[1], 1), function (u, d, t) { return pp() + sag({ nerve: 1 }) + L("nerve", 470, 70, "العصب", ORANGE, at(u, .3, .5)) + box("١  الإطلاق", 170, 700, BLUE, at(u, .6, .3)); }, { tr: "fade" });
// ── 5 · sperm stored behind the testis, up two long tubes, ~30 cm each ──
shot(5, fly([330, 393, 1], [250, 600, 1.7], 1.8), function (u, d, t) { return pp() + sag({ sperm: .15 }) + L("testis", 150, 470, "الخصية", BLUE, at(u, 1.4, .5)) + L("epi", 390, 480, "البربخ", OLIVE, at(u, 1.7, .5)); });
shot([5, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.testisCut(250, 450, 1.05, { flow: 1 }) + label(560, 260, 520, 90, "القناة الناقلة", ORANGE, at(u, .3, .5), 22) + lens(140, 690, 80, Z.sperm(140, 690, 1.6, 0, t * 9), at(u, .8, .4)); }, { tr: "in" });
shot([5, 2], fly(W, [330, 393, .9], 1.8), function (u, d, t) { return pp() + sag({ sperm: at(u, 0, 2.2) }) + L("vas", 110, 170, "القناة الناقلة", ORANGE, at(u, .2, .5)) + chip("٣٠ سم", 520, 680, ORANGE, at(u, .9, .3), 26); }, { tr: "out" });
// ── 6 · on the way, glands add the fluid ──
shot(6, fly([330, 393, .9], [420, 300, 1.6], 1.8), function (u, d, t) { var k = at(u, .6, 1); return pp() + sag({ sperm: 1, sv: k, pr: k }) + L("sv", 560, 140, "غدد", OLIVE, at(u, 1.3, .5)) + L("prostate", 520, 300, "غدد", OLIVE, at(u, 1.5, .5)); });
// ── 7 · seminal vesicles: about two thirds, mostly sugar… fuel for the sperm, like petrol in the tank ──
shot(7, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.glandsBack(320, 380, 1.0, { sv: at(u, .1, .8), vas: 1 }) + label(430, 400, 545, 520, "الحويصلة المنوية", OLIVE, at(u, .4, .5), 22) + chip("⅔", 540, 120, ORANGE, at(u, 1.0, .3), 34); }, { tr: "fade" });
shot([7, 2], fly(W, [440, 420, 1.7], 1.8), function (u, d, t) { return pp() + Z.glandsBack(320, 380, 1.0, { sv: 1, vas: 1 }) + chip("سكر الفركتوز", 450, 300, ORANGE, at(u, 1.2, .3), 20); });
shot([7, 3], still(440, 420, 1.7), function (u, d, t) { return pp() + Z.glandsBack(320, 380, 1.0, { sv: 1, vas: 1 }) + chip("سكر الفركتوز", 450, 300, ORANGE, 1, 20) + lens(470, 520, 70, Z.sperm(470, 520, 1.5, Math.PI, t * 14, { col: "#fff6cf" }) + Z.glowAt(470, 520, 60, .6), at(u, 0, .4)); });
shot([7, 4], fly([440, 420, 1.7], W, 1.8), function (u, d, t) { return pp() + Z.glandsBack(320, 380, 1.0, { sv: 1, vas: 1 }) + chip("وقود", 150, 120, ORANGE, at(u, .2, .3), 26); });
// ── 8 · the prostate adds most of the rest ──
shot(8, fly(W, [320, 500, 1.35], 1.8), function (u, d, t) { return pp() + Z.glandsBack(320, 380, 1.0, { sv: 1, pr: at(u, .2, .8) }) + label(370, 600, 450, 720, "البروستاتا", ORANGE, at(u, .8, .5), 24); });
// ── 9 · so why doesn't the fluid go back to the bladder? ──
shot(9, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { close: 0 }) + label(320, 240, 320, 90, "المثانة", BLUE, at(u, .2, .5), 24) + arrow(320, 520, 320, 300, ORANGE, 5, at(u, .4, .6)) + q(520, 300, at(u, .6, .3)); }, { tr: "fade" });
// ── 10 · because at that moment, a muscle at the bladder neck clamps shut ──
shot(10, fly(W, [320, 470, 1.7], 1.8), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { close: 0 }) + label(390, 474, 420, 330, "عضلة رقبة المثانة", ORANGE, at(u, 1.2, .5), 20); });
shot([10, 1], still(320, 470, 1.7), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { close: at(u, .1, .8) }) + label(390, 474, 420, 330, "عضلة رقبة المثانة", ORANGE, 1, 20) + chip("بتتقفل", 230, 380, ORANGE, at(u, .6, .3), 22); });
shot([10, 2], still(320, 470, 1.7), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { close: 1 }) + label(390, 474, 420, 330, "عضلة رقبة المثانة", ORANGE, 1, 20) + chip("بتتقفل", 230, 380, ORANGE, 1, 22); });
// ── 11 · that's why you can't pee then ──
shot(11, fly([320, 470, 1.7], W, 1.8), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { close: 1 }) + arrow(320, 760, 320, 600, BLUE, 5, at(u, .4, .5)) + cross(320, 660, 1.1, at(u, 1.0, .5)) + chip("ماتقدرش تتبول", 470, 700, ORANGE, at(u, 1.2, .3), 20); });
// ── 12 · the fluid pools at the start of the urethra… the point of no return ──
var SGZ = [250, 250, 1.5];
shot(12, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ pool: at(u, .2, 1.2), neck: 1, sv: .4, pr: .4 }, SGZ) + label(pt("prostate", SGZ)[0] - 8, pt("prostate", SGZ)[1] + 30, 470, 560, "السايل اتجمع هنا", MUTE, at(u, .9, .5), 22); }, { tr: "in" });
shot([12, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ pool: 1, neck: 1, sv: .4, pr: .4 }, SGZ) + label(pt("prostate", SGZ)[0] - 8, pt("prostate", SGZ)[1] + 30, 470, 560, "السايل اتجمع هنا", MUTE, 1, 22) + box("نقطة اللاعودة", 460, 670, ORANGE, at(u, .2, .3)); });
// ── 13 · the link-in-bio hook, then 14 · back to stage two: expulsion ──
function pool(t) { return sag({ pool: 1, neck: 1 }, SGZ); }
shot(13, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(pool(t), u, { phase: "in" }); });
shot(14, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + LINKHOOK.frame(pool(t), u, { phase: "out" }) + box("٢  الدفع", 470, 700, ORANGE, at(u, .8, .3)); });
// ── 15 · muscles at the base contract in pulses, one every 0.8 s ──
shot(15, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.perineum(320, 390, .95, { squeeze: at(u, .3, .4) }) + label(320, 300, 520, 150, "العضلة البصلية", ORANGE, at(u, .5, .5), 22) + label(180, 300, 110, 140, "العضلة الوركية", OLIVE, at(u, 1.0, .5), 20); }, { tr: "fade" });
shot([15, 1], fly(W, [320, 300, 1.4], 1.8), function (u, d, t) { return pp() + Z.perineum(320, 390, .95, { squeeze: 1 }) + label(320, 300, 430, 120, "العضلة البصلية", ORANGE, 1, 22); });
shot([15, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ push: 1, neck: 1 }) + L("bulbo", 470, 600, "عضلة الدفع", ORANGE, at(u, .2, .5)) + Z.stopwatch(540, 130, .55, { k: (t % .8) / .8, label: "٠.٨ ث" }); }, { tr: "fade" });
// ── 16 · like squeezing a toothpaste tube… press after press ──
function squeeze(t) { return Math.max(0, Math.sin(((t % .8) / .8) * Math.PI)); }
shot(16, still(W[0], W[1], W[2]), function (u, d, t) { var k = squeeze(t); return pp() + Z.toothpaste(270, 430, .85, { sq: k, open: 1, ribbon: .3 + .6 * clamp(u / d) }) + G('translate(0 ' + f(14 * k) + ')', PERSON.handTap([270, 395], 1.57, 1.0, { sleeve: "#c9a77c" })); }, { tr: "fade" });
shot([16, 1], fly(W, [380, 420, 1.35], 1.8), function (u, d, t) { var k = squeeze(t); return pp() + Z.toothpaste(270, 430, .85, { sq: k, open: 1, ribbon: .9 }) + G('translate(0 ' + f(14 * k) + ')', PERSON.handTap([270, 395], 1.57, 1.0, { sleeve: "#c9a77c" })) + chip("ضغطة… ضغطة", 430, 560, ORANGE, at(u, .4, .3), 22); });
// ── 17 · many think it all comes from the testicles… no ──
shot(17, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.testisCut(250, 450, 1.05, { flow: 1 }) + q(560, 220, at(u, .3, .3)); }, { tr: "fade" });
shot([17, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.testisCut(250, 450, 1.05, { flow: 1 }) + cross(260, 430, 2.2, at(u, 0, .5)); });
// ── 18 · sperm are under 5 % of it, the rest comes from the glands ──
shot(18, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.cylinder(220, 420, 1.0, { k: at(u, .1, 1.2) }) + chip("أقل من ٥٪ حيوانات منوية", 450, 610, BLUE, at(u, .8, .3), 20); }, { tr: "fade" });
shot([18, 1], fly(W, [300, 420, 1.15], 1.8), function (u, d, t) { return pp() + Z.cylinder(220, 420, 1.0, { k: 1 }) + chip("أقل من ٥٪ حيوانات منوية", 450, 610, BLUE, 1, 20) + chip("٣٠٪ البروستاتا", 470, 520, ORANGE, at(u, .3, .3), 22) + chip("٦٥٪ الحويصلات", 470, 340, OLIVE, at(u, .8, .3), 22); });
// ── 19 · not a decision at all… a reflex run by the spinal cord by itself ──
shot(19, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + brain(320, 330, 1.6) + cross(320, 330, 1.8, at(u, .5, .5)) + chip("مش قرار", 320, 560, MUTE, at(u, .3, .3), 26); }, { tr: "fade" });
shot([19, 1], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.cordCut(300, 400, .82, { arc: at(u, .2, .6) }) + label(270, 340, 210, 620, "النخاع الشوكي", BLUE, at(u, .4, .5), 22) + chip("رد فعل", 320, 120, ORANGE, at(u, .7, .3), 26); }, { tr: "in" });
shot([19, 2], fly(W, [320, 360, 1.35], 1.8), function (u, d, t) { return pp() + Z.cordCut(300, 400, .82, { arc: 1 }) + chip("رد فعل", 320, 120, ORANGE, 1, 26); });
// ── 20 · can you control it? the good news: these muscles can be trained ──
shot(20, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.perineum(320, 390, .95, { squeeze: .4 }) + q(540, 160, at(u, .2, .3)); }, { tr: "out" });
shot([20, 1], fly(W, [320, 330, 1.3], 1.8), function (u, d, t) { return pp() + Z.perineum(320, 390, .95, { squeeze: 1 }) + chip("بتتمرن", 320, 600, OLIVE, at(u, .6, .3), 26) + check(430, 600, .6, at(u, 1.0, .5), OLIVE); });
// ── 21 · a study: pelvic floor exercises helped over 80 % in 3 months ──
shot(21, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pelvicFloor(320, 360, 1.0, { lift: at(u, .3, .6) }) + label(320, 260, 320, 90, "عضلات قاع الحوض", ORANGE, at(u, .5, .5), 22); }, { tr: "fade" });
shot([21, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pelvicFloor(320, 300, .7, { lift: 1 }) + ring(320, 610, 90, .825, at(u, .1, 1.2), null); });
shot([21, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.pelvicFloor(320, 300, .7, { lift: 1 }) + ring(320, 610, 90, .825, 1, "82%") + chip("١٢ أسبوع", 520, 520, OLIVE, at(u, .1, .3), 22); });
// ── 22 · bottom line: nerves signal, glands fill, the bladder shuts, the muscles push ──
var STEPS = [["الأعصاب", ORANGE], ["الغدد", OLIVE], ["المثانة", BLUE], ["العضلات", ORANGE]];
function steps(n, u0) { var s = ""; for (var k = 0; k < STEPS.length; k++) if (k < n) s += chip((k + 1) + ". " + STEPS[k][0], 110 + (k % 2) * 210 + (k > 1 ? 0 : 0), 640 + Math.floor(k / 2) * 64, STEPS[k][1], k === n - 1 ? at(u0, 0, .3) : 1, 20); return s; }
var SGS = [330, 340, .62];
shot(22, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ nerve: 1 }, SGS) + steps(1, u); }, { tr: "fade" });
shot([22, 2], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ nerve: 1, sv: 1, pr: 1 }, SGS) + steps(2, u); });
shot([22, 3], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ sv: 1, pr: 1, neck: 1, pool: 1 }, SGS) + steps(3, u); });
shot([22, 4], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + sag({ neck: 1, push: 1 }, SGS) + steps(4, u); });
// ── 23 · the oddest: if that muscle doesn't shut, the fluid goes back into the bladder — diabetes, some prostate drugs ──
shot(23, still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { close: 0 }) + label(390, 474, 520, 560, "مفتوحة", ORANGE, at(u, .4, .5), 22); }, { tr: "fade" });
shot([23, 2], fly(W, [320, 300, 1.3], 1.8), function (u, d, t) { return pp() + Z.neckCut(320, 380, .95, { retro: at(u, .2, 1.6), pool: 1 - at(u, .2, 1.6) }) + arrow(320, 440, 320, 260, ORANGE, 5, at(u, .3, .6)); });
shot([23, 4], fly([320, 300, 1.3], W, 1.8), function (u, d, t) { return pp() + G("", Z.neckCut(250, 330, .8, { retro: 1 }), 1) + Z.meter(520, 330, .8, 240) + chip("السكر", 520, 470, ORANGE, at(u, .3, .3), 22); });
shot([23, 6], still(W[0], W[1], W[2]), function (u, d, t) { return pp() + Z.neckCut(250, 330, .8, { retro: 1 }) + Z.meter(520, 330, .8, 240) + chip("السكر", 520, 470, ORANGE, 1, 22) + Z.pills(500, 620, .8) + chip("أدوية البروستاتا", 470, 730, ORANGE, at(u, .2, .3), 20); });

// ── opening card (the hook, extra detail), bumper and summary art ──
window.SCENE = window.SCENE || {};
SCENE.intro = function (svg, t, li) {
  var s = Z.DEFS, l = LN[li], u = t - l.start;
  if (li === 0) {
    // the whole system in median section, every part named one after another, a stopwatch running
    var A = [300, 360, .66], p = function (n) { return [A[0] + SP[n][0] * A[2], A[1] + SP[n][1] * A[2]]; }, lb = function (n, lx, ly, tx, col, k) { var q = p(n); return label(q[0], q[1], lx, ly, tx, col, k, 20); };
    s += Z.sagittal(A[0], A[1], A[2], { sperm: .7, nerve: 1, sv: .5, pr: .5 }) + Z.stopwatch(520, 560, .55, { k: (t % 3) / 3, label: "٣ ث" }) +
      lb("bladder", 280, 40, "المثانة", BLUE, at(u, .1, .3)) + lb("prostate", 460, 250, "البروستاتا", ORANGE, at(u, .35, .3)) + lb("sv", 520, 140, "الحويصلة", OLIVE, at(u, .6, .3)) +
      lb("vas", 100, 160, "القناة الناقلة", OLIVE, at(u, .85, .3)) + lb("testis", 110, 640, "الخصية", BLUE, at(u, 1.1, .3)) + lb("epi", 320, 640, "البربخ", OLIVE, at(u, 1.35, .3)) +
      lb("ur", 100, 440, "مجرى البول", BLUE, at(u, 1.6, .3)) + lb("bulbo", 470, 470, "عضلة الدفع", ORANGE, at(u, 1.85, .3)) + lb("nerve", 470, 30, "العصب", ORANGE, at(u, 2.1, .3));
  } else if (li === 1) {
    var man = PERSON.side({ x: 200, y: 420, s: 1.3, dir: -1, outfit: "casual", breath: .5 + .5 * Math.sin(t * 1.4), face: { brows: "raised" }, head: { tilt: -4 } });
    s += (man.svg || man) + '<path d="M212 434 L350 420" stroke="#2a2016" stroke-width="2.5"/>' + lens(440, 420, 150, Z.sagittal(440, 420, .34, { nerve: 1, sperm: .6 }), at(u, 0, .4)) + q(500, 170, at(u, .2, .3), 130);
  } else {
    s += lens(170, 200, 140, Z.glandsBack(170, 200, .4, { sv: 1, pr: 1 }), at(u, 0, .4)) + chip("١  الإطلاق", 170, 380, BLUE, at(u, .3, .3), 22) +
      lens(430, 470, 140, Z.perineum(430, 470, .42, { squeeze: 1 }), at(u, .7, .4)) + chip("٢  الدفع", 430, 640, ORANGE, at(u, 1.0, .3), 22) + box("مش في إيدك", 440, 120, INK, at(u, 1.9, .3), 30);
  }
  return s;
};
SCENE.bumper = function (u, t) { return Z.DEFS + Z.sagittal(90, 110, .17, { push: 1, neck: 1 }); };
SCENE.outro = function (svg, u, t) {
  return Z.DEFS + '<rect width="600" height="280" fill="#eee5d0"/>' + Z.sagittal(300, 150, .3, { nerve: 1, sv: 1, pr: 1, neck: 1, push: 1 }) +
    callout("1", 380, 40, ease(u / .3)) + callout("2", 400, 110, ease(u / .3 - .5)) + callout("3", 300, 90, ease(u / .3 - 1)) + callout("4", 380, 175, ease(u / .3 - 1.5));
};
