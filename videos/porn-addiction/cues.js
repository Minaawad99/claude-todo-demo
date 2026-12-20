// «إدمان الإباحية» sound cues (from the «اسكتش» starter): copy to videos/<episode>/cues.js, fill in the per-line section, then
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

// caption-chunk starts (the shots change on them), read from the built page
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0].replace('window.CHUNKS = ', '').replace(/;$/, ''));
const K = (i, j) => T[i].start + (T[i].end - T[i].start) * CH[i][j];
for (let i = PROMISE + 1; i < SUMMARY; i++) for (let j = 1; j < CH[i].length; j++) if (i !== 12) rec(K(i, j) - 0.06, 'swipe', 0.18, 0.6, 0.42, 1.0, 'whoosh', 0.12);   // softer flip on each chunk shot

// ── this episode: one or two sounds per line, matched to what moves ──
a(L(1) + 0.5, 'notify', 0.25);                                              // the phone lights up at night
a(L(2) + 0.1, 'whoosh', 0.14);                                              // his flat face in the glow
a(K(4, 1) + 0.2, 'whoosh', 0.2); a(K(4, 1) + 0.9, 'pop', 0.3);              // into the lens: «مخك»
a(L(5) + 0.3, 'chime', 0.2); lab(5, 0.6); a(K(5, 1) + 0.7, 'tick', 0.2); a(K(5, 2) + 0.1, 'pop', 0.3);   // dopamine path; labels; the koshary
for (let k = 0; k < 3; k++) a(L(6) + 0.3 + k * 1.1, 'wipe', 0.22); a(K(6, 2) + 0.2, 'chime', 0.22);   // thumb swipes; dopamine again
a(L(7) + 0.3, 'clink', 0.22); a(L(7) + 1.0, 'clink', 0.18, null); a(K(7, 1) + 0.9, 'pop', 0.3);   // the buffet lids; «كفاية»
lab(8, 0.4); a(K(8, 1) + 0.3, 'pop', 0.3);                                  // receptors; «أكتر؟»
a(L(9) + 0.2, 'fizz', 0.22, 2.4); for (let k = 0; k < 3; k++) a(K(9, 2) + 0.5 + k * 0.5, 'drop', 0.25); a(K(9, 3) + 0.1, 'pop', 0.3);   // flood; receptors pulled in
rec(L(10), 'clock-ticking', 0.25, 0, 1.6, 1.0, 'tick', 0.15); a(K(10, 1) + 0.6, 'servo', 0.2); a(K(10, 2) + 0.4, 'tick', 0.2);   // longer, stronger, same feeling
a(L(11) + 0.3, 'clink', 0.2); a(L(11) + 0.8, 'clink', 0.16); a(K(11, 1) + 0.5, 'thud', 0.18);   // cup after cup; no effect
a(L(12) + 0.1, 'whoosh', 0.25); a(L(12) + 1.4, 'pop', 0.35); a(L(12) + 2.5, 'pop', 0.3);   // link hook: blur, phone, tap
a(L(13) + 0.1, 'whoosh', 0.22); a(K(13, 1) + 0.6, 'pop', 0.28);             // back; «الضرر فين»
a(L(14) + 0.2, 'paper', 0.25); a(K(14, 3) + 0.2, 'pop', 0.28);              // study, work, people; «باهتة»
for (let n = Math.ceil(L(15) * 0.7); n / 0.7 < L(16); n++) a(n / 0.7 + 0.12, 'bump', 0.3);   // the finger presses the button
a(L(16) + 0.2, 'whoosh', 0.18); a(K(16, 2) + 0.2, 'whoosh', 0.2);           // round the loop again
a(K(17, 1) + 0.6, 'clink', 0.2); a(K(17, 2) + 0.6, 'notify', 0.2);          // the rings; the phone
for (let j = 1; j <= 3; j++) a(K(18, j) + 0.3, 'tick', 0.22); scribble(K(18, 4) + 0.05); a(K(18, 5) + 0.6, 'bump', 0.25);   // three myths, «لأ», the real harm
a(K(19, 1) + 0.3, 'whoosh', 0.18); for (let k = 0; k < 3; k++) a(K(19, 2) + 0.3 + k * 0.45, 'pop', 0.26);   // the magnifier; alone? night? bored?
a(K(20, 1) + 0.4, 'thud', 0.28); a(K(20, 2) + 0.7, 'bump', 0.25);           // the door shuts; the filter locks
for (let k = 0; k < 4; k++) a(K(21, 1) + 0.2 + k * 0.42, 'thud', 0.12); for (let k = 0; k < 4; k++) a(K(21, 2) + 0.2 + k * 0.38, 'pop', 0.22);   // he gets up and walks; four ways
sea(L(22), D(22) + 0.3, 0.3);                                               // the wave rises and breaks
scribble(K(23, 1) + 0.9); paper(K(23, 2) + 0.3); a(K(23, 3) + 0.4, 'chime', 0.22);   // «خلاص باظت» crossed; start again; the brain recovers
a(K(24, 1) + 0.4, 'paper', 0.22);                                           // the doctor's clipboard
a(L(25) + 0.2, 'chime', 0.18); for (let j = 3; j <= 5; j++) { paper(K(25, j) + 0.05); scribble(K(25, j) + 0.5); }   // recap; three tips ticked
ding(K(26, 2) + 0.2); rec(K(26, 3), 'clock-ticking', 0.22, 0, L(27) - K(26, 3), 1.0, 'tick', 0.15);   // «عايز»; an hour of scrolling

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC && process.argv.includes('--music')) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: true, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust'].filter(has).join(', ') || 'none'));
