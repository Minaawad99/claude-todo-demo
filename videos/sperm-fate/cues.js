// «الفرن اللي مابيقفلش» sound cues (from the «اسكتش» starter):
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

// ── this episode: the sound of what moves on screen ──
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (.*?);\n/)[1]);
const S = (i, c) => T[i].start + (T[i].end - T[i].start) * CH[i][c || 0];   // when caption chunk c of line i starts
const flip = t => rec(t - 0.08, 'swipe', 0.24, 0.6, 0.42, 1.0, 'whoosh', 0.16);   // a new picture inside a line
const clockT = (t, d) => rec(t, 'clock-ticking', 0.28, 0, d, 1.0, 'tick', 0.2);
const water = (t, d, g) => rec(t, 'water-rush', g || 0.14, 3, d, 1.0, 'coolant', 0.12);
rec(0.2, 'space-drone', 0.1, 0.3, 3.6, 1.2, 'hum', 0.08); a(0.5, 'whoosh', 0.2); for (let k = 0; k < 8; k++) a(2.4 + k * 0.12, 'tick', 0.15); ding(3.4);   // the hook: the camera pulls back, the counter runs to 1,000
a(L(1) - 0.05, 'whoosh', 0.18); for (let k = 0; k < 7; k++) a(L(1) + 0.15 + k * 0.14, 'tick', 0.15); ding(L(1) + 1.2);   // 80 million
a(L(2) - 0.05, 'whoosh', 0.18); a(L(2) + 0.4, 'pop', 0.3);                                       // «where?»
a(L(4) + 0.1, 'pop', 0.26); lab(4, 0.6); a(S(5, 0) + 0.3, 'whoosh', 0.2); a(S(5, 1) + 0.4, 'tick', 0.2); a(S(5, 1) + 1.0, 'pop', 0.22);   // into the cut; the thread reel
flip(S(5, 2)); [0.2, 0.42, 0.64].forEach(k => paper(S(5, 2) + k)); clockT(S(5, 2) + 0.5, 1.9); a(S(5, 4) + 0.1, 'chime', 0.18);   // three calendar pages, the days crossed off
lab(6, 0.15); lab(6, 0.4); a(S(6, 1), 'creak', 0.1, 0.8); a(S(6, 1) + 0.3, 'bump', 0.22);         // it tries, the tail stays still
a(L(7) + 0.1, 'whoosh', 0.18); lab(7, 0.3); a(S(7, 1) + 0.6, 'tick', 0.2); flip(S(7, 2) - 0.45); a(S(7, 2) - 0.05, 'servo', 0.2, 1.1); ding(S(7, 2) + 1.0);   // the coil pulled straight to six metres
a(L(8) + 0.7, 'whoosh', 0.16); lab(8, 1.1); lab(8, 1.5); a(S(8, 1), 'slosh', 0.16, 1.0); flip(S(8, 2)); a(S(8, 2) + 0.45, 'pop', 0.22);   // they start to swim; the queue
a(L(9), 'hum', 0.14, Math.max(2, S(9, 2) - L(9) + 0.6)); a(L(9) + 0.1, 'sizzle', 0.14, 1.4); a(S(9, 1) + 0.1, 'bell', 0.14); a(S(9, 1) + 0.8, 'ping', 0.12); a(S(9, 2), 'whoosh', 0.16); a(S(9, 2) + 0.7, 'clink', 0.18);   // the oven, night and day, the small rack
[0.2, 0.5].forEach(k => a(L(10) + k, 'clank', 0.2)); [1.12, 1.3, 1.48].forEach(k => a(L(10) + k - 0.05, 'thud', 0.26));   // the rack fills, loaves fall
a(L(11) + 0.1, 'whoosh', 0.2); a(L(11) + 0.4, 'pop', 0.28); a(L(11) + 0.62, 'pop', 0.28);          // two routes
lab(12, 0.3); a(S(12, 1) + 0.1, 'whoosh', 0.16); water(S(12, 1) + 0.2, 2.4); [0, .35, .7].forEach(k => a(S(12, 2) + k, 'drip', 0.26)); lab(12, 3.4);   // out with the urine, drop by drop
a(S(13, 1) + 0.15, 'plunk', 0.14, 0.8); flip(S(13, 2)); a(S(13, 2) + 0.5, 'slosh', 0.2, 1.0); a(S(13, 2) + 1.5, 'fizz', 0.2, 1.3); flip(S(13, 3)); [0.2, 0.42, 0.64, 0.86, 1.08].forEach((k, j) => a(S(13, 3) + k, 'pop', 0.18 - j * 0.015)); water(S(13, 3) + 0.6, 1.2, 0.12);   // it dies, swallowed, dissolved, the parts go to the blood
a(L(14) + 0.1, 'thud', 0.2); a(S(14, 1) - 0.2, 'gear', 0.2, 0.9); a(S(14, 1) + 0.5, 'toner', 0.22, 1.2);   // the hand mill and the crumbs
a(L(15) + 0.05, 'pop', 0.24); a(L(15) + 0.2, 'pop', 0.24); a(L(15) + 0.4, 'ping', 0.18); a(S(15, 1) - 0.3, 'whoosh', 0.16);   // which one? they shrug
a(L(16) + 0.2, 'breath', 0.24, 2.2); a(S(16, 2) + 0.1, 'chime', 0.18);                            // asleep; normal
a(S(17, 1) - 0.3, 'whoosh', 0.16); for (let k = 0; k < 6; k++) a(S(17, 1) + k * 0.13, 'tick', 0.14); a(S(17, 1) + 0.15, 'charge', 0.09, 0.6); a(S(17, 2) + 0.1, 'beep', 0.16);   // more of them; slower
lab(18, 0.3); a(S(18, 1), 'whoosh', 0.16); for (let k = 0; k < 6; k++) a(S(18, 2) + 0.1 + k * 0.12, 'tick', 0.2); ding(S(18, 2) + 0.95);   // the lab; days 2 to 7 ringed
for (let k = 0; k < 6; k++) a(L(19) + 0.35 + k * 0.32, 'plunk', 0.06, 0.4); a(S(19, 1) + 0.4, 'whoosh', 0.14); scribble(S(19, 2) - 0.05); a(S(19, 3) + 0.15, 'pop', 0.26);   // the pile, then ✗
a(L(20) + 0.4, 'charge', 0.1, 0.8); a(S(20, 1) + 0.05, 'pop', 0.24); a(S(20, 1) + 0.4, 'pop', 0.2); paper(S(20, 2)); rec(S(20, 2) + 0.5, 'pencil-scribble', 0.3, 0.75, 0.7, 1.0, 'snip', 0.2); a(S(20, 3) + 0.95, 'ping', 0.22); a(S(20, 4) + 0.32, 'thud', 0.5); a(S(20, 4) + 0.33, 'clank', 0.14);   // the molecule, the study, its one peak, the stamp
a(L(21) + 0.1, 'whoosh', 0.24); a(L(21) + 2.2, 'pop', 0.3); a(L(22) + 0.4, 'whoosh', 0.2);         // the link hook in, the tap, out
a(L(22) + 0.9, 'hum', 0.12, 2.8); a(S(23, 1), 'sizzle', 0.16, 1.4);                              // back at the oven
flip(S(23, 2)); a(S(23, 2) + 0.3, 'whoosh', 0.18); a(S(23, 2) + 0.75, 'clink', 0.16); flip(S(23, 3)); a(S(23, 3) + 0.5, 'drip', 0.24); a(S(23, 3) + 0.8, 'drip', 0.2); a(S(23, 4) + 0.1, 'slosh', 0.14, 0.8);   // the recap
flip(S(23, 5)); [0.15, 0.95].forEach(k => a(S(23, 5) + k, 'heart', 0.34)); a(S(23, 6) + 0.05, 'chime', 0.24);   // the pain; see a doctor
rec(L(24), 'space-drone', 0.1, 0.3, Math.min(9, L(26) - L(24)), 1.2, 'hum', 0.08); a(L(24) + 0.4, 'servo', 0.1, 0.6); a(S(24, 1) + 0.05, 'pop', 0.26); a(S(24, 3), 'bell', 0.2); [0, .22, .44, .66].forEach(k => paper(S(24, 4) + k));   // the guard, «?», puberty, the photos pinned up
[0.35, 1.55].forEach(k => a(L(25) + k, 'bump', 0.24)); [0.95, 1.1, 1.25].forEach(k => a(L(25) + k, 'clink', 0.12)); a(S(25, 2) - 0.1, 'whoosh', 0.14);   // it knocks on the barrier

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
