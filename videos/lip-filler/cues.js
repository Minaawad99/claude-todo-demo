// «فيلر الشفايف بيروح فين؟» sound cues (from the «اسكتش» starter):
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
const swipe = (t, g) => rec(t - 0.08, 'swipe', g || 0.3, 0.6, 0.42, 1.0, 'whoosh', 0.2);                      // shot change
const paper = t => rec(t, 'paper', 0.4, 0, 0.5, 1.0, 'paper', 0.3);
const scribble = t => rec(t, 'pencil-scribble', 0.45, 0.75, 0.7, 1.0, 'snip', 0.35);                  // ✗ / ✓
const ding = t => rec(t, 'ding', 0.3, 0.1, 1.4, 1.0, 'chime', 0.3);                                     // a number lands
const sea = (t, dur, g) => rec(t, 'ocean-waves', g || 0.35, 0.2, dur, 1.0, 'waves', 0.25);
const drone = (t, dur, from) => rec(t, 'space-drone', 0.12, from || 0.3, Math.min(29, dur), 1.2, 'hum', 0.1);

// ── fixed parts of every «اسكتش» episode (phase lines as build.py prints them) ──
const PROMISE = T.findIndex(l => l.text.includes('إيه الحكاية') && l.text.includes('هشرح'));
const SUMMARY = T.findIndex(l => l.text.startsWith('ودي كانت')), ASK = T.length - 1;
a(L(0) + 0.1, 'chime', 0.26);                                                                            // the hook card opens
a(L(PROMISE) + 0.15, 'ping', 0.3); for (let k = 0; k < 5; k++) a(L(PROMISE) + 0.4 + k * 0.32, 'tick', 0.14);   // bumper: the stopwatch
a(L(SUMMARY) + 0.1, 'chime', 0.35); for (let k = 0; k < 5; k++) a(L(SUMMARY) + 0.3 + k * 0.15, 'tick', 0.16);   // summary card builds
paper(L(ASK) + 0.1); a(L(ASK) + 0.3, 'pop', 0.4);                                                       // ask box

// ── this episode: the sound of what moves on screen ──
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (.*?);\n/)[1]);
const S = (i, c) => T[i].start + (T[i].end - T[i].start) * CH[i][c || 0];   // when caption chunk c of line i starts
const each = (list, fx, g, d) => list.forEach(t => a(t, fx, g, d)), run = (t, n, step, fx, g) => { for (let k = 0; k < n; k++) a(t + k * step, fx, g * (0.8 + 0.4 * k / n)); };
const clockT = (t, d) => rec(t, 'clock-ticking', 0.3, 0, d, 1.0, 'tick', 0.2);
// a flip at every change of picture: full at a line's start, softer inside a line
[4, 5, 6, 7, 8, 9, 10, 13, 15, 17, 19, 20, 21, 22, 23, 24, 25].forEach(i => swipe(L(i)));
[S(5, 2), S(6, 2), S(13, 1), S(18, 1), S(19, 1) + 1.42, S(21, 4), S(22, 3), S(24, 2), S(24, 3), S(25, 1)].forEach(t => swipe(t, 0.2));
// the hook: the needle goes in, the fall through the skin, the gel swells and pushes; months on the wall; years later it has climbed
a(0.45, 'snip', 0.16); a(0.95, 'whoosh', 0.3, 0.8); a(1.6, 'pop', 0.26); a(1.8, 'slosh', 0.26, 0.9); a(1.95, 'squeeze', 0.12, 0.9); each([2.2, 2.36, 2.52], 'tick', 0.18);
a(S(1, 1) - 0.1, 'whoosh', 0.2); [0.3, 0.52, 0.74].forEach(k => paper(S(1, 1) + k)); a(S(1, 1) + 0.5, 'fizz', 0.14, 0.9);
a(L(2) - 0.1, 'whoosh', 0.2); [0.55, 0.9, 1.25, 1.6, 1.95].forEach(k => rec(L(2) + k, 'paper', 0.2, 0, 0.3, 1.0, 'paper', 0.14)); a(S(2, 2) - 0.45, 'slosh', 0.26, 0.9); a(S(2, 2) + 0.35, 'bump', 0.24);
// what it is: the drop, the lens, its name, the water
a(L(4) + 0.12, 'drop', 0.26); a(L(4) + 0.3, 'clink', 0.14); lab(5, 0.2); a(S(5, 1) + 0.25, 'pop', 0.3); [0.1, 0.4, 0.7].forEach(k => lab(5, S(5, 2) - L(5) + k)); each([S(5, 3) + 0.05, S(5, 3) + 0.28, S(5, 3) + 0.5], 'drip', 0.22);
// the enzyme and the scissors close together (cutter() in shots.js: one cut every 1.02 s), then the third row breaks up
each([L(6) + 0.56, L(6) + 1.58], 'snip', 0.36); each([0.4, 0.52, 0.66, 0.8].map(k => S(6, 2) + k), 'fiber', 0.26); a(S(6, 2) + 0.55, 'pop', 0.2);
clockT(L(7) + 0.05, 1.2); a(L(7) + 1.2, 'pop', 0.26);
run(L(8) + 0.25, 12, 0.13, 'tick', 0.16); a(S(8, 1) + 0.15, 'clink', 0.18);
each([L(9) + 0.61, L(9) + 1.62], 'bump', 0.34); a(L(9) + 0.9, 'pop', 0.22); each([0.1, 0.3, 0.46, 0.7, 0.86].map(k => S(9, 1) + k), 'fiber', 0.2);
each([0.1, 0.28, 0.5, 0.74, 0.92, 1.2].map(k => L(10) + k), 'fiber', 0.16);
// the link in the bio, and back to the question
a(L(11) + 0.1, 'whoosh', 0.22); a(L(11) + 1.4, 'pop', 0.3); a(L(11) + 2.5, 'pop', 0.26); a(L(12) + 0.1, 'whoosh', 0.18); [0.05, 0.32, 0.58].forEach(k => rec(S(12, 1) - 0.1 + k, 'paper', 0.26, 0, 0.3, 1.0, 'paper', 0.16)); a(S(12, 1) + 0.66, 'pop', 0.3);
// the scanner: the table slides in, two years to fifteen, all 33 light up
a(L(13) + 0.25, 'servo', 0.16, 2.2); a(L(13) + 0.3, 'hum', 0.13, S(13, 1) - L(13)); run(S(13, 2) + 0.05, 7, 0.14, 'tick', 0.16); ding(S(13, 2) + 0.85); a(L(14) - 0.05, 'charge', 0.12, 0.7); ding(L(14) + 0.5);
// the muscle: the skin opens, the ring, the bite; the thin layer; the gel goes down into it
a(L(16) - 0.05, 'whoosh', 0.2); a(L(16) + 0.1, 'slosh', 0.14, 0.7); lab(16, 0.75); a(L(16) + 0.85, 'whoosh', 0.13, 0.7); a(S(16, 2) - 0.25, 'whoosh', 0.18); a(S(16, 2) + 0.25, 'pop', 0.18);
each([L(17) + 0.3, L(17) + 0.45], 'tick', 0.2); a(L(17) + 0.55, 'pop', 0.2); a(S(17, 1) + 0.15, 'slosh', 0.26, 1.0); a(S(17, 1) + 0.9, 'pop', 0.2);
// every chew squeezes it (at the moments the measured jaw closes), then the tube
a(L(18) - 0.3, 'whoosh', 0.16); each([L(18) + 0.02, L(18) + 0.8], 'slosh', 0.3, 0.55); each([L(18) + 0.05, L(18) + 0.83], 'squeeze', 0.1, 0.5); a(S(18, 1) + 0.12, 'squeeze', 0.14, 1.4); a(S(18, 1) + 0.3, 'slosh', 0.16, 1.1);
// the ultrasound: three pings, 52 people, 27 of them turn
a(S(19, 1) - 0.4, 'whoosh', 0.16); each([0.08, 0.5, 0.92].map(k => S(19, 1) + k), 'ping', 0.24); run(S(19, 1) + 1.5, 7, 0.09, 'tick', 0.12); run(S(19, 2) - 0.05, 9, 0.1, 'tick', 0.16); ding(S(19, 2) + 0.88);
a(L(20) + 0.3, 'pop', 0.2); a(S(20, 1) - 0.25, 'clink', 0.16); a(S(20, 1) + 0.1, 'slosh', 0.2, 0.9); a(S(20, 1) + 0.95, 'whoosh', 0.14); a(S(20, 2), 'pop', 0.2);
// the upright needle: four stabs, 0.46 s apart; then the flat one
a(L(21) + 0.3, 'whoosh', 0.14); [0, 1, 2, 3].forEach(k => { a(S(21, 1) + k * 0.46 + 0.14, 'snip', 0.2); a(S(21, 1) + k * 0.46 + 0.26, 'drip', 0.14); }); paper(S(21, 3)); each([0.45, 0.65, 0.85].map(k => S(21, 3) + k), 'pop', 0.26); a(S(21, 3) + 0.55, 'whoosh', 0.12, 0.6); a(S(21, 4) + 0.1, 'slosh', 0.14, 0.7); a(S(21, 4) + 0.3, 'pop', 0.26);
// the mirror; «it's gone?» ✗; the old one is under, the new one goes on top
a(L(22) + 0.15, 'clink', 0.14); a(S(22, 1) - 0.2, 'whoosh', 0.14); a(S(22, 1) + 1.75, 'pop', 0.3); scribble(S(22, 2) + 0.02); a(S(22, 3) + 0.25, 'bump', 0.2); a(S(22, 4) + 0.05, 'snip', 0.16); a(S(22, 4) + 0.3, 'slosh', 0.22, 1.0); a(S(22, 4) + 0.8, 'pop', 0.2);
// the enzyme: the glass vial, the net fizzes away, one visit after another
a(L(23) + 0.1, 'clink', 0.26); a(S(23, 1) - 0.1, 'snip', 0.16); a(S(23, 1) + 0.15, 'fizz', 0.2, 1.6); each([0.3, 0.55, 0.8, 1.05].map(k => S(23, 1) + k), 'fiber', 0.16); a(S(23, 1) + 0.32, 'pop', 0.24); a(S(23, 2) + 0.12, 'pop', 0.26); a(S(23, 2) + 0.67, 'pop', 0.28); a(S(23, 2) + 0.1, 'fizz', 0.16, 0.9);
// so: years go by, it climbs; not yet ✗; the doctor looks first
[0.3, 0.72, 1.14, 1.56].forEach(k => rec(S(24, 1) + k, 'paper', 0.22, 0, 0.3, 1.0, 'paper', 0.14)); a(S(24, 1) + 0.7, 'slosh', 0.18, 1.2); scribble(S(24, 2) + 0.4); each([S(24, 3) + 0.35, S(24, 3) + 0.95], 'ping', 0.18); a(S(24, 4) - 0.4, 'whoosh', 0.16); a(S(24, 4) + 0.15, 'pop', 0.22);
// the cow's eye, the gel inside it, the rooster's comb
a(L(25) + 1.05, 'whoosh', 0.22); a(L(25) + 1.6, 'slosh', 0.2, 0.9); a(L(25) + 1.85, 'pop', 0.2); lab(25, S(25, 1) - L(25) + 0.35); a(S(25, 2) - 0.5, 'whoosh', 0.16); a(S(25, 2) - 0.08, 'clink', 0.18);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
