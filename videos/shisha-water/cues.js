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
// a caption chunk's start, the way the sketch build times it (CHUNKS from sketch/scenes.js): the shots change on these
eval(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0]);
const C = (i, k) => T[i].start + (T[i].end - T[i].start) * (window.CHUNKS[i][k] || 0);
// a clip lives in the episode's sfx/ (gitignored, one-off sounds) or in the shared «اسكتش» kit (committed)
const KIT = '../_templates/sketch/sfx/', where = n => fs.existsSync(__dirname + '/sfx/px-' + n + '.mp3') ? 'sfx/px-' + n + '.mp3' : fs.existsSync(__dirname + '/' + KIT + 'px-' + n + '.mp3') ? KIT + 'px-' + n + '.mp3' : null;
const has = n => !!where(n);
const a = (t, fx, gain, dur) => c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), fx, gain }, dur ? { dur: +dur.toFixed(2) } : {}));
const rec = (t, file, gain, from, dur, duck, alt, altGain) => has(file)
  ? c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), file: where(file), gain: +gain.toFixed(2), from: from || 0 }, dur ? { dur: +dur.toFixed(2) } : {}, duck != null ? { duck } : {}))
  : alt && a(t, alt, altGain == null ? gain : altGain, dur);
// the kit as one-liners
const lab = (i, dt) => a(L(i) + dt, 'tick', 0.2);                                                      // a label draws in
const swipe = i => rec((typeof i === 'number' ? L(i) : C(i[0], i[1])) - 0.08, 'swipe', 0.3, 0.6, 0.42, 1.0, 'whoosh', 0.2);                      // shot change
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
const tk = (t, g) => a(t, 'tick', g || 0.2), pp = (t, g) => a(t, 'pop', g || 0.28);
const gurgle = (t, dur, g) => a(t, 'gurgle', g || 0.3, dur);                               // the base bubbling (synthesized, audio/sfx.py)
// hook card: the man at the cafe draws on the shisha and breathes out; the yellow water under the magnifier; his chest
gurgle(L(0) + 0.3, 2.0, 0.32); a(L(0) + 1.8, 'steam', 0.14, 1.3);
gurgle(L(1) + 0.2, 1.2, 0.22); pp(L(1) + 0.4); tk(L(1) + 1.4); tk(L(1) + 2.2);
a(L(2) + 0.2, 'steam', 0.13, 1.6); tk(L(2) + 1.4);
// 4 the shisha, its parts named one by one
pp(L(4) + 0.05); [0, 2, 4, 6].forEach(k => tk(L(4) + 0.1 + 0.13 * k, 0.16));
// 5 the bowl cut open: ma'assel, molasses, glycerin
pp(L(5) + 0.2); [0.05, 0.5, 0.95].forEach(d => tk(C(5, 1) + d));
// 6 the coal glows and heats it until it smokes
tk(L(6) + 0.2); a(L(6) + 0.3, 'sizzle', 0.16, 1.8); tk(C(6, 1) + 1.0); a(C(6, 1) + 0.6, 'steam', 0.12, 1.2);
// 7 you draw: the smoke runs down the stem and dives into the water
gurgle(L(7) + 0.2, 2.6, 0.3); tk(C(7, 1) + 0.1); a(C(7, 2) + 0.5, 'drop', 0.25); tk(C(7, 2) + 0.7);
// 8–9 «طب المية بتعمل فيه إيه؟», the smoke goes through as bubbles
pp(L(8) + 0.3); gurgle(L(8) + 0.4, 1.6, 0.22); tk(L(9) + 0.2); gurgle(L(9) + 0.3, 1.5, 0.25);
// 10 the water only touches the bubble's skin
tk(C(10, 1) + 0.9); tk(C(10, 3) + 0.1); a(C(10, 1) + 0.2, 'drip', 0.18);
// 11 the closed bag pushed under the water in the sink
a(L(11) + 0.3, 'slosh', 0.28, 1.2); tk(C(11, 2) + 0.1); tk(C(11, 3) + 0.5);
// 12–13 link in bio: blur and the phone in, a tap, out again; then the yellow base after an hour
a(L(12) + 0.05, 'whoosh', 0.25); paper(L(12) + 1.2); pp(L(12) + 2.22, 0.35);
a(L(13) + 0.05, 'whoosh', 0.22); swipe([13, 1]); pp(C(13, 1) + 0.2);
// 14 a few heavy things dissolve in the water and colour it
pp(L(14) + 0.1); pp(C(14, 1) + 0.1); tk(C(14, 1) + 0.4); a(C(14, 1) + 0.4, 'fizz', 0.14, 1.3);
// 15 tar, cancer-causing chemicals and nicotine get through
a(L(15) + 0.05, 'drop', 0.2); tk(L(15) + 0.2); tk(C(15, 1) + 0.1); tk(C(15, 2) + 0.2);
// 16 carbon monoxide from the coal: it hardly dissolves
a(L(16) + 0.05, 'sizzle', 0.14, 1.4); pp(L(16) + 0.3); tk(C(16, 2) + 0.8);
// 17 the headache and the dizziness
tk(C(17, 1) + 0.1); tk(C(17, 1) + 0.5);
// 18 «طب أمال المية لازمتها إيه؟»
pp(L(18) + 0.2); gurgle(L(18) + 0.1, 1.2, 0.2);
// 19 it cools the smoke: smooth, no cough
pp(L(19) + 0.1); pp(L(19) + 0.6); a(C(19, 1) + 0.2, 'steam', 0.1, 1.4);
// 20 it doesn't choke you: a deep breath into the lungs, then «أعمق» and «وأطول»
a(L(20) + 0.3, 'intake', 0.14, 1.2); swipe([20, 2]); pp(C(20, 2) + 0.1); pp(C(20, 3) + 0.1);
// 21 safer than cigarettes? ✗
pp(C(21, 1) + 0.1); scribble(C(21, 2) + 0.05);
// 22 five minutes against an hour, puff after puff
rec(L(22), 'clock-ticking', 0.22, 0, Math.min(8.6, L(23) - L(22) - 0.1), 1.0, 'tick', 0.12);
// 23 in short: cools ✓, doesn't clean ✗
tk(C(23, 1) + 0.1); tk(C(23, 2) + 0.1);
// 24 the WHO: 100 to 200 times
ding(C(24, 5) + 0.1);


// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
