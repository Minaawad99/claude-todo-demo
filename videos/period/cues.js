// «أيام الدورة» sound cues (from the «اسكتش» starter):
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
const KIT = '../_templates/sketch/sfx/', where = n => fs.existsSync(__dirname + '/sfx/px-' + n + '.mp3') ? 'sfx/px-' + n + '.mp3' : fs.existsSync(__dirname + '/sfx/mk-' + n + '.mp3') ? 'sfx/mk-' + n + '.mp3' : fs.existsSync(__dirname + '/../choking/sfx/px-' + n + '.mp3') ? '../choking/sfx/px-' + n + '.mp3' : fs.existsSync(__dirname + '/' + KIT + 'px-' + n + '.mp3') ? KIT + 'px-' + n + '.mp3' : null;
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

// ── this episode: the sound of what moves on screen (real clips: sfx/, sources in refs/SOURCES.md) ──
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (.*?);\n/)[1]);
const S = (i, c) => T[i].start + (T[i].end - T[i].start) * CH[i][c || 0];   // when caption chunk c of line i starts
const beat = (t, d, g) => rec(t, 'heartbeat', g || 0.3, 0, d, 1.0, 'thump', 0.25);
const clockT = (t, d) => rec(t, 'clock-ticking', 0.3, 0, d, 1.0, 'tick', 0.2);
rec(L(0) + 0.2, 'pain', 0.3, 0, 1.75, 1.0); beat(L(0) + 0.3, 2.3, 0.26); a(L(0) + 1.55, 'pop', 0.3);          // she folds over; the lens opens
a(L(1) - 0.45, 'whoosh', 0.26); rec(L(1) + 0.18, 'squelch', 0.34, 0, 1.05, 1.0, 'squeeze', 0.3); beat(L(1) + 0.9, 1.8, 0.24);   // in through the lens; the wound opens
[1.75, 2.2, 2.6].forEach(k => a(L(1) + k, 'drip', 0.3)); a(5.6, 'whoosh', 0.14); a(6.68, 'chime', 0.24);      // it bleeds; it closes; no scar
a(S(3) + 0.2, 'pop', 0.2); a(S(4, 0) - 0.1, 'whoosh', 0.2); a(S(4, 1) + 0.6, 'whoosh', 0.18); a(S(4, 1) + 1.0, 'bump', 0.26); lab(4, 2.75);   // the pelvis; in onto the womb; the fist; the lining
a(L(5) + 0.35, 'whoosh', 0.14, 1.6); beat(S(5, 1), 1.0, 0.24); a(S(5, 2) + 0.1, 'pop', 0.22); a(S(5, 2) + 0.8, 'pop', 0.26);   // it grows, fills with blood, the two sizes
rec(L(6) + 0.02, 'soil', 0.5, 2.5, 1.7, 1.0, 'drip', 0.3); a(S(6, 1) + 0.4, 'bump', 0.26); a(S(6, 2) + 1.1, 'pop', 0.3);   // water on the soil, the seed, the egg lands
a(L(7) + 0.3, 'chime', 0.14); a(S(7, 1) + 0.35, 'pop', 0.28);                                                // the hormone rains down; its name
a(L(8) + 0.35, 'snip', 0.2); a(L(8) + 0.7, 'snip', 0.16); a(S(9, 0) + 0.15, 'whoosh', 0.22); a(S(9, 0) + 0.55, 'bump', 0.22);   // the soil cracks; the hormone drops
beat(S(9, 1), 1.5, 0.3); a(S(9, 2) + 0.05, 'squeeze', 0.36); a(S(9, 2) + 0.42, 'clank', 0.18);                // the artery beats, then clamps shut
[0.15, 0.7, 1.2, 1.7].forEach((k, n) => a(S(10, 1) + k, n % 2 ? 'bump' : 'paper', 0.22, 0.5)); rec(S(10, 1) + 0.25, 'squelch', 0.24, 0, 1.0, 1.0); [0.5, 0.95, 1.3].forEach(k => a(S(10, 2) + k, 'drip', 0.3)); paper(S(10, 3) + 0.05);   // it falls piece by piece; blood; the calendar
a(L(11) + 0.05, 'whoosh', 0.24); a(L(11) + 0.45, 'pop', 0.2); a(L(11) + 1.45, 'pop', 0.32); a(L(12) + 0.05, 'whoosh', 0.2);   // the link line; back
rec(S(12, 1) + 0.1, 'pain', 0.26, 0, 1.7, 1.0);                                                              // on the sofa
[0.1, 0.3, 0.5, 0.7].forEach(k => a(L(13) + k, 'pop', 0.14)); a(S(13, 1) + 0.15, 'pop', 0.28); [0.15, 1.35].forEach(k => a(S(13, 2) + k, 'squeeze', 0.36)); rec(S(13, 3) + 0.05, 'squelch', 0.24, 0, 1.0, 1.0); a(S(13, 3) + 0.45, 'drip', 0.32); a(S(13, 3) + 0.8, 'drip', 0.28);   // the molecules spread, the muscle wrings twice, it comes down
rec(L(14) + 0.05, 'towel', 0.55, 0, 1.75, 1.0, 'squeeze', 0.4);                                               // the wet towel
a(L(15) + 0.1, 'squeeze', 0.34); beat(S(15, 1), 1.6, 0.34); a(S(15, 2), 'bump', 0.34);                        // it squeezes its own artery; it hurts
beat(S(16, 1) - 0.1, 1.2, 0.26); a(S(16, 1), 'bump', 0.2); a(S(16, 1) + 0.4, 'bump', 0.2); a(S(16, 2) + 0.0, 'pop', 0.24); a(S(16, 2) + 0.35, 'slosh', 0.26, 0.9);   // back, thighs, bowel
a(S(17, 1) - 0.2, 'whoosh', 0.18); rec(S(17, 1) + 0.5, 'exhale', 0.3, 0, 1.4, 1.0, 'steam', 0.16); a(S(17, 2) + 0.55, 'pop', 0.24);   // the hot bottle, a breath out, as good as a pill
rec(L(18) + 0.0, 'pill', 0.5, 0, 1.1, 1.0, 'snip', 0.3); [0.95, 1.1, 1.25, 1.4].forEach(k => a(L(18) + k, 'pop', 0.16)); a(S(18, 1) + 0.15, 'ping', 0.18);   // the pill leaves its blister, the molecules go
a(L(19) + 0.1, 'clink', 0.24); a(S(19, 1) + 0.05, 'whoosh', 0.16); a(S(19, 2), 'bump', 0.4); scribble(S(19, 2) + 0.02);   // the jar; «no»
a(S(19, 3) + 0.15, 'drip', 0.32); [0.5, 0.65, 0.8].forEach(k => a(S(19, 3) + k, 'drip', 0.2)); [0.1, 0.4, 0.7].forEach(k => a(S(19, 4) + k, 'clink', 0.26)); ding(S(19, 4) + 0.85);   // blood and lining; three spoons
a(S(20, 1) + 0.05, 'whoosh', 0.18); a(S(20, 2) + 0.5, 'whoosh', 0.18); a(S(20, 3) + 0.0, 'bump', 0.28); a(S(20, 4) + 0.1, 'chime', 0.2);   // the month in one wheel
paper(L(21) + 0.05); clockT(L(21) + 0.7, 1.7); rec(S(21, 1) + 0.1, 'pain', 0.24, 0, 1.4, 1.0); a(S(21, 2) + 0.05, 'bump', 0.36); a(S(21, 3), 'ping', 0.26);   // the pad, two hours, the pain, not normal
ding(L(22) + 0.75); rec(S(22, 1) - 0.15, 'horse', 0.22, 0, 1.1, 1.0); rec(S(22, 1) + 0.45, 'cat', 0.3, 0, 0.8, 1.0); rec(S(22, 2) + 0.35, 'cow', 0.26, 0, 1.6, 1.0);   // 98 %: horse, cat, cow

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'heartbeat', 'exhale', 'towel', 'pain', 'pill', 'squelch', 'soil', 'horse', 'cat', 'cow', 'music-soft'].filter(has).join(', ') || 'none'));
