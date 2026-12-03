// «اسكتش» starter sound cues: copy to videos/<episode>/cues.js, fill in the per-line section, then
//   node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/<episode>-mix.wav
// The kit (Pixabay clips the channel sent for «المد والجزر») is committed in videos/_templates/sketch/sfx/ and found from there;
// a one-off clip for one episode goes in <episode>/sfx/ (gitignored) and wins over the kit. The slices below are
// the clean parts measured with silencedetect. A missing clip falls back to its synthesized stand-in from audio/sfx.py.
//   swipe           «Paper Flipping» (koiroylers 351981)            one page flip 0.60–1.02 s   → every shot change
//   paper           «Paper Slide Short» (oxidvideos 478835)         0–0.5 s                     → a card or note laid down
//   pencil-scribble «Pencil on Paper Scribble 2» (68772)            0.75–1.5 s                  → ✗ and ✓ being written
//   ding            «Minimal Ding SFX» (virtual_vibes 383725)       0.1–1.5 s                   → a key number lands
//   clock-ticking   «Clock Ticking Down» (Dragon Studio 376897)     up to 8.6 s                 → time, clocks
//   space-drone     «Industrial Pulse Drone» (27456)                0.3–29.9 s, very low        → globes, space
//   ocean-waves     «Ocean Waves» (Dragon Studio 376898)            0.2–22 s                    → sea, beach
//   water-rush      «Above Rushing Water» (61158)                   from 3 s                    → water moving
//   wind-gust       «Wind Gust» (Dragon Studio 386158)              0.25–4.76 s                 → wind
// NO MUSIC: the user removed the background music for good (after «لو حد شرق قدامك»). Sound effects only; ask the user
// for any real recording a moment needs (Pixabay search terms) and put it in <episode>/sfx/px-<name>.mp3.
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
// e.g. lab(5, 0.4); ding(L(6) + 1.6); scribble(L(9) + 1.2); sea(L(0), L(PROMISE) - L(0) + 0.6, 0.45);
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0].replace(/^window\.CHUNKS = /, '').replace(/;$/, ''));
const C = (i, j) => T[i].start + (T[i].end - T[i].start) * CH[i][j];
const fly = t => a(t, 'whoosh', 0.1, 1.6);
const pop = (t, g) => a(t, 'pop', g || 0.3);
const drip = (t, g) => a(t, 'drip', g || 0.2);
// 0–2 · hook: the mirror shines, the spots pop on the chin, the calendar, the jar crossed
a(L(0) + 0.6, 'notify', 0.18); paper(L(1) + 0.1); for (let k = 0; k < 4; k++) pop(L(1) + 1.3 + k * 0.35, 0.18); pop(L(2) + 0.1, 0.3); scribble(L(2) + 0.85);
// 4 · the rule: the marker runs the 28 days, the 4 quarters, the curves draw
lab(4, 0.3); a(C(4, 3), 'tick', 0.16); ding(C(4, 3) + 1.6); for (let k = 0; k < 4; k++) pop(C(4, 4) + k * 0.25, 0.22); a(C(4, 5), 'whoosh', 0.08, 1.4);
// 5 · week one lifts out
pop(L(5) + 0.15, 0.3);
// 6 · low hormones: the arrow down; the skin cracks; dull; red
a(L(6) + 0.4, 'whoosh', 0.08, 0.7); fly(C(6, 1)); a(C(6, 1) + 0.6, 'snip', 0.14); lab(6, C(6, 1) - L(6) + 0.9); pop(C(6, 2) + 0.2, 0.25); pop(C(6, 3) + 0.2, 0.25);
// 7 · the plant droops; 8 · the products pop, the scrub crossed
a(L(7) + 0.3, 'whoosh', 0.06, 1.6); pop(C(8, 1) + 0.05, 0.3); pop(C(8, 2) + 0.05, 0.3); scribble(C(8, 3) + 0.25);
// 9 · week two; estrogen climbs
pop(L(9) + 0.15, 0.3); a(C(9, 1) + 0.2, 'fill', 0.08, 1.4);
// 10 · water drops, collagen, the glow
for (let k = 0; k < 4; k++) drip(C(10, 1) + 0.15 + k * 0.22, 0.16); fly(C(10, 2)); lab(10, C(10, 2) - L(10) + 1.0); a(C(10, 3) + 0.2, 'notify', 0.2); pop(C(10, 4) + 0.15, 0.25);
// 11 · scrub ✓, the camera flashes
pop(L(11) + 0.15, 0.25); scribble(L(11) + 0.55); a(C(11, 1) + 0.1, 'zap', 0.25); a(C(11, 1) + 1.2, 'zap', 0.2);
// 12 · week three; the egg; progesterone
pop(L(12) + 0.15, 0.3); pop(C(12, 1) + 0.15, 0.3); a(C(12, 2) + 0.2, 'fill', 0.08, 1.4);
// 13 · the gland grows, oil creeps up, the camera flies to the pore
lab(13, 0.3); fly(C(13, 1)); a(C(13, 1) + 0.5, 'fizz', 0.12, 1.2); fly(C(13, 2)); lab(13, C(13, 3) - L(13) + 0.1); fly(C(13, 4));
// 14 · salicylic, a lighter gel
pop(L(14) + 0.05, 0.3); pop(C(14, 1) + 0.05, 0.3);
// 15 · week four: the alarm ring
pop(L(15) + 0.15, 0.3); a(L(15) + 0.6, 'whoosh', 0.1, 1.0);
// 16 · the bio line: the blur, the phone, the taps
a(L(16) + 0.05, 'whoosh', 0.12, 0.8); paper(L(16) + 0.2); for (let k = 0; k < 4; k++) a(L(16) + 1.2 + k * 1.25, 'bump', 0.3);
// 18 · both curves fall
a(C(18, 2) + 0.1, 'whoosh', 0.12, 1.2);
// 19 · the bars change, the androgens on top
a(L(19) + 0.2, 'whoosh', 0.08, 1.0); pop(C(19, 1) + 0.15, 0.25); ding(C(19, 3) + 0.2);
// 20 · oil fills, the plug, the pimple, spots on the jaw
a(L(20) + 0.3, 'fizz', 0.12, 1.4); fly(C(20, 1)); a(C(20, 1) + 0.8, 'thud', 0.18); fly(C(20, 2)); a(C(20, 2) + 0.6, 'squeeze', 0.12, 1.2); for (let k = 0; k < 6; k++) pop(C(20, 3) + k * 0.13, 0.16);
// 21 · the tube comes in, the spot circled, the patches
a(C(21, 1) + 0.1, 'whoosh', 0.08, 0.8); pop(C(21, 2) + 0.1, 0.25); for (let k = 0; k < 3; k++) pop(C(21, 3) + 0.15 + k * 0.33, 0.25);
// 22 · bottles swap in and out, ✗ and «لأ»
for (let k = 0; k < 6; k++) pop(L(22) + 0.1 + k * 0.17, 0.16); scribble(C(22, 3) + 0.05);
// 23 · the basics, ✓ ✓ ✓, +1
pop(L(23) + 0.15, 0.3); scribble(C(23, 1) + 0.05); scribble(C(23, 1) + 0.45); scribble(C(23, 2) + 0.35); pop(C(23, 3) + 0.15, 0.3);
// 24 · three months, the doctor, the options
for (let k = 0; k < 3; k++) paper(L(24) + k * 0.3); pop(C(24, 2) + 0.1, 0.25); pop(C(24, 3) + 0.4, 0.25);
// 25 · recap: each quarter lifts
for (let j = 1; j < 5; j++) pop(C(25, j) + 0.05, 0.28);
// 26 · the thermometer rises, +0.5
a(C(26, 1) + 0.1, 'fill', 0.1, 1.6); ding(C(26, 2) + 0.15); pop(C(26, 3) + 0.1, 0.25);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
