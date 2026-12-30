// «الروج الأحمر معمول من إيه؟» sound cues: node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/red-lipstick-mix.wav
// Sound effects only, no music. px-swallow, px-pour, px-heartbeat come from videos/choking/sfx (credits in refs/SOURCES.md).
const fs = require('fs');
global.window = {}; eval(fs.readFileSync(__dirname + '/timing.js', 'utf8'));
const T = window.TIMING.lines, L = i => i >= T.length ? window.TIMING.duration : T[i].start, D = i => L(i + 1) - L(i), c = [];
// a clip lives in the episode's sfx/ (gitignored, one-off sounds) or in the shared «اسكتش» kit (committed)
const KIT = '../_templates/sketch/sfx/', where = n => fs.existsSync(__dirname + '/sfx/px-' + n + '.mp3') ? 'sfx/px-' + n + '.mp3' : fs.existsSync(__dirname + '/' + KIT + 'px-' + n + '.mp3') ? KIT + 'px-' + n + '.mp3' : null;
const has = n => !!where(n);
const a = (t, fx, gain, dur) => c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), fx, gain }, dur ? { dur: +dur.toFixed(2) } : {}));
const rec = (t, file, gain, from, dur, duck, alt, altGain) => has(file)
  ? c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), file: where(file), gain: +gain.toFixed(2), from: from || 0 }, dur ? { dur: +dur.toFixed(2) } : {}, duck != null ? { duck } : {}))
  : alt && a(t, alt, altGain == null ? gain : altGain, dur);
// the kit as one-liners
const lab = (i, dt) => a(L(i) + dt, 'tick', 0.2);                                                      // a label draws in
const swipe = i => rec(L(i) - 0.08, 'swipe', 0.3, 0.6, 0.42, 1.0, 'whoosh', 0.2);                      // shot change
const paper = t => rec(t, 'paper', 0.4, 0, 0.5, 1.0, 'paper', 0.3);
const scribble = t => rec(t, 'pencil-scribble', 0.45, 0.75, 0.7, 1.0, 'snip', 0.35);                  // ✗ / ✓
const ding = t => rec(t, 'ding', 0.3, 0.1, 1.4, 1.0, 'chime', 0.3);                                     // a number lands
const sea = (t, dur, g) => rec(t, 'ocean-waves', g || 0.35, 0.2, dur, 1.0, 'waves', 0.25);
const drone = (t, dur, from) => rec(t, 'space-drone', 0.12, from || 0.3, Math.min(29, dur), 1.2, 'hum', 0.1);

// ── fixed parts of every «اسكتش» episode (phase lines as build.py prints them) ──
const PROMISE = T.findIndex(l => l.text.includes('إيه الحكاية') && l.text.includes('هشرح'));
const SUMMARY = T.findIndex(l => l.text.startsWith('ودي كانت')), ASK = T.length - 1;
a(L(0) + 0.1, 'chime', 0.3);                                                                            // the hook card opens
a(L(PROMISE) + 0.15, 'ping', 0.3); for (let k = 0; k < 5; k++) a(L(PROMISE) + 0.4 + k * 0.32, 'tick', 0.14);   // bumper: the stopwatch
for (let i = PROMISE + 1; i < SUMMARY; i++) swipe(i);                                                   // one flip per shot change
a(L(SUMMARY) + 0.1, 'chime', 0.35); for (let k = 0; k < 5; k++) a(L(SUMMARY) + 0.3 + k * 0.15, 'tick', 0.16);   // summary card builds
paper(L(ASK) + 0.1); a(L(ASK) + 0.3, 'pop', 0.4);                                                       // ask box

// ── this episode: one or two sounds per line, matched to what moves (see videos/tides/cues.js) ──
// the start of caption chunk k of line i (window.CHUNKS, written by build.py): the shots change there
eval(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0]);
const Q = (i, k) => T[i].start + (T[i].end - T[i].start) * window.CHUNKS[i][k];
const cut = (i, ...ks) => ks.forEach(k => rec(Q(i, k) - 0.05, 'swipe', 0.2, 0.6, 0.42, 1.0, 'whoosh', 0.14));   // a softer flip where the picture changes inside a line

a(L(0) + 0.2, 'wipe', 0.16, 0.5); a(L(0) + 0.95, 'wipe', 0.13, 0.5);                                 // hook: the lipstick slides on her lips
a(L(1) + D(1) * 0.3, 'pop', 0.3); a(L(1) + D(1) * 0.7 + 0.15, 'plunk', 0.2, 0.7); rec(L(1) + D(1) * 0.86, 'swallow', 0.35, 0.9, 1.4);   // the lens, the crush, «بتبلعي»
paper(L(2) + 0.1); a(L(2) + 1.0, 'ping', 0.22);                                                      // the box, the lens on the word
a(L(4) + 0.3, 'pop', 0.25);
lab(5, 0.15); lab(5, 0.55); lab(5, 1.0); cut(5, 2); a(Q(5, 2) + 0.4, 'tick', 0.2); a(Q(5, 3), 'pop', 0.3);   // wax, oil, colour; the insect and its name
lab(6, 0.2); cut(6, 1, 2); a(Q(6, 2) + 0.65, 'plunk', 0.3, 0.8); a(Q(6, 3) + 0.1, 'drip', 0.3); a(Q(6, 3) + 0.6, 'pop', 0.25);   // the cactus, the colony, crushed
a(L(7) + 0.4, 'pop', 0.25);
cut(8, 1, 2, 3); a(L(8) + 0.25, 'wind', 0.1, 0.8); a(Q(8, 1), 'scrape', 0.3, 0.6); a(Q(8, 1) + 0.5, 'scrape', 0.25, 0.5); a(Q(8, 2), 'bubbles', 0.35, 1.1); rec(Q(8, 3), 'pour', 0.25, 0.4, 1.2);   // dried, ground, boiled, strained
for (let k = 0; k < 9; k++) a(Q(8, 4) + 0.15 + k * 0.14, 'tick', 0.12); ding(Q(8, 5) + 0.8);         // the insects pile up; 70,000
for (let k = 0; k < 3; k++) a(L(9) + 0.45 + k * 0.3, 'pop', 0.22); cut(9, 1); paper(Q(9, 1) + 0.1); a(Q(9, 2) + 0.2, 'ping', 0.2); a(Q(9, 3) + 1.2, 'pop', 0.25);   // three names; the box
a(L(10) + 0.25, 'pop', 0.25);
scribble(L(11) + 0.5); cut(11, 1); a(Q(11, 1) + 0.2, 'squeeze', 0.18, 1.4); lab(11, Q(11, 2) - L(11) + 0.4); lab(11, Q(11, 2) - L(11) + 0.7); a(Q(11, 3) + 0.1, 'bump', 0.35);   // most people fine; the lips swell
a(L(12) + 0.2, 'pop', 0.25); cut(12, 1); scribble(Q(12, 1) + 0.4);                                    // when? the fake
a(L(13) + 0.1, 'bubbles', 0.2, 1.2); a(Q(13, 1) + 0.3, 'clink', 0.25); a(Q(13, 2) + 0.2, 'pop', 0.3); for (let k = 0; k < 10; k++) a(Q(13, 3) + 0.1 + k * 0.14, 'tick', 0.14); ding(Q(13, 3) + 1.55);   // the lab; ×370
lab(14, 0.6); cut(14, 2); lab(14, Q(14, 2) - L(14) + 0.6); a(Q(14, 3) + 0.2, 'whoosh', 0.16); a(Q(14, 3) + 0.9, 'clink', 0.2); scribble(Q(14, 3) + 1.1); a(Q(14, 4) + 0.5, 'pop', 0.25);   // lead in the mineral; the stone taken out
rec(L(15) + 1.4, 'swallow', 0.45, 0.9, 1.4); cut(15, 1, 2); a(Q(15, 1) + 0.6, 'clink', 0.15); a(Q(15, 3) + 0.05, 'tick', 0.2); a(Q(15, 3) + 0.5, 'tick', 0.2); a(Q(15, 2) + 0.1, 'bump', 0.25);   // a bite; bone; kidneys and brain
rec(L(16) + 0.2, 'heartbeat', 0.35, 0, Math.min(5, D(16)));                                           // the baby
a(L(17) + 0.2, 'wipe', 0.2, 0.5); a(L(17) + 0.9, 'wipe', 0.18, 0.5); a(Q(17, 1) + 0.6, 'wipe', 0.18, 0.5); lab(17, Q(17, 1) - L(17) + 1.5); a(Q(17, 2) + 0.1, 'pop', 0.25); scribble(Q(17, 3) + 0.1); cut(17, 4); scribble(Q(17, 4) + 0.35);   // the ring; no!; the lab
a(L(18) + 0.1, 'whoosh', 0.25); a(L(18) + 0.7, 'paper', 0.2); for (let t = 1.4; t < D(18) - 0.2; t += 1.1) a(L(18) + t, 'pop', 0.32); a(L(19) + 0.1, 'whoosh', 0.2);   // the link hook
cut(19, 1, 2); a(Q(19, 2) + 0.5, 'clink', 0.2); for (let k = 0; k < 6; k++) a(Q(19, 3) + 0.1 + k * 0.14, 'tick', 0.13); ding(Q(19, 3) + 0.95); scribble(Q(19, 4) + 0.2);   // 400 of 400
cut(20, 1, 2, 3, 4); scribble(Q(20, 1) + 0.5); paper(Q(20, 2) + 0.15); paper(Q(20, 4) + 0.1); a(Q(20, 4) + 0.8, 'ping', 0.2);   // in short
a(L(21) + 0.2, 'chime', 0.2); cut(21, 1, 2, 3); a(Q(21, 2) + 0.2, 'clink', 0.22); a(Q(21, 2) + 0.6, 'pop', 0.25); a(Q(21, 3) + 0.3, 'pop', 0.3);   // yogurt and sweets

fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: false, cues: c }, null, 1));
console.log(c.length + ' cues');
