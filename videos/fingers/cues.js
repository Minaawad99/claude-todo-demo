// «صوابعك مش بتسمع كلامك» sound cues (from the «اسكتش» starter): copy to videos/<episode>/cues.js, fill in the per-line section, then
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
const CH = (() => { const m = fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (.*?);\n/); return JSON.parse(m[1]); })();
const has = n => !!where(n);
const a = (t, fx, gain, dur) => c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), fx, gain }, dur ? { dur: +dur.toFixed(2) } : {}));
const rec = (t, file, gain, from, dur, duck, alt, altGain) => has(file)
  ? c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), file: where(file), gain: +gain.toFixed(2), from: from || 0 }, dur ? { dur: +dur.toFixed(2) } : {}, duck != null ? { duck } : {}))
  : alt && a(t, alt, altGain == null ? gain : altGain, dur);
// the kit as one-liners
const lab = (i, dt) => a(L(i) + dt, 'tick', 0.2);                                                      // a label draws in
const swipe = i => rec(L(i) - 0.08, 'swipe', 0.3, 0.6, 0.42, 1.0, 'whoosh', 0.2);                      // shot change
const swipeAt = t => rec(t - 0.08, 'swipe', 0.26, 0.6, 0.42, 1.0, 'whoosh', 0.18);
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

// ── this episode: one or two sounds per line, matched to what moves (times follow shots.js) ──
const ch = (i, k) => L(i) + (T[i].end - T[i].start) * (CH[i][k] || 0);                                  // a caption chunk inside a line
a(L(0) + 0.05, 'whoosh', 0.3, 0.5); a(L(0) + 0.6, 'thud', 0.6); a(L(0) + 1.5, 'paper', 0.3, 0.7); lab(0, 2.0); a(L(0) + 2.5, 'whoosh', 0.28, 1.0);   // the palm lands on the table, the middle finger slides under it, the camera swings round
a(L(1) + 0.3, 'pop', 0.3); a(L(1) + 0.6, 'creak', 0.2, 0.9); a(L(1) + 1.45, 'charge', 0.3, 0.8); a(L(1) + 1.6, 'spark', 0.35); a(L(1) + 1.75, 'sizzle', 0.3, 1.4); a(L(1) + 2.0, 'spark', 0.25);   // the ring finger tries; on «أتحداك» it glows and the wood cracks
a(L(2) + 0.25, 'creak', 0.24, 1.2); a(L(2) + 0.2, 'sizzle', 0.2, 1.6); scribble(L(2) + 0.5);               // one more try: ✗
lab(4, 0.45); lab(5, 0.1); lab(5, 0.35); scribble(L(5) + 0.75);                                            // lens on the bones; no muscle: ✗
lab(6, 0.5); a(L(6) + 1.7, 'creak', 0.2, 0.9); lab(6, 2.4); lab(6, 2.8);                                   // the tendons pull
a(L(7) + 0.25, 'creak', 0.28, 0.5); lab(7, 0.9); a(L(7) + 1.9, 'servo', 0.22, 0.6); a(L(7) + 2.1, 'bump', 0.25);   // lever, cable, pads on the wheel
paper(L(8) + 0.9); a(L(8) + 1.75, 'pop', 0.3); lab(8, 2.1);                                                 // he takes hold of the arm; the lens
a(L(9) + 0.05, 'whoosh', 0.2, 0.5); a(L(9) + 0.3, 'pop', 0.25); a(L(9) + 0.45, 'creak', 0.2, 1.0);          // the table again: the ring finger strains
lab(10, 0.1); a(L(10) + 0.6, 'pop', 0.3); lab(10, 1.0); a(L(10) + 1.0, 'whoosh', 0.16, 0.8);                // in to the tendons; tied here
swipeAt(ch(10, 2)); a(ch(10, 2) + 0.3, 'paper', 0.3, 0.7); a(ch(10, 2) + 1.0, 'whoosh', 0.24, 1.0);         // the middle finger folds, the camera swings round
a(ch(10, 3) + 0.2, 'pop', 0.3); a(ch(10, 3) + 0.3, 'creak', 0.24, 0.9); a(ch(10, 4), 'sizzle', 0.22, 1.1); scribble(ch(10, 4) + 0.3);   // the band pulls; the ring finger is held: ✗
a(L(11) + 0.1, 'whoosh', 0.25); paper(L(11) + 1.0); a(L(11) + 2.2, 'pop', 0.4);                   // link hook: blur, phone, taps
a(L(12) + 0.1, 'whoosh', 0.2); swipeAt(ch(12, 1)); lab(12, ch(12, 1) - L(12) + 0.25);                       // back to the hand on the table
a(ch(12, 3) - 0.25, 'whoosh', 0.24, 0.5); a(ch(12, 3) + 0.15, 'chime', 0.28); scribble(ch(12, 3) + 0.1);    // the index lifts easily: ✓
swipeAt(ch(12, 4)); lab(12, ch(12, 4) - L(12) + 0.35); a(ch(12, 4) + 1.1, 'pop', 0.28);                      // its own extra muscle
a(L(13) + 0.05, 'pop', 0.25); a(L(13) + 0.25, 'pop', 0.2); a(L(13) + 0.45, 'pop', 0.2);
swipeAt(ch(13, 1)); a(ch(13, 1) + 0.5, 'whoosh', 0.18, 0.6); a(ch(13, 1) + 0.9, 'charge', 0.14, 0.7);       // up to the brain, in on the strip
scribble(L(14) + 0.75); for (let k = 0; k < 4; k++) a(ch(14, 1) + 0.1 + k * 0.14, 'pop', 0.2);              // no buttons ✗; the zones
a(L(15) + 0.98, 'tick', 0.6); a(L(15) + 1.0, 'bump', 0.35); a(L(15) + 1.05, 'chime', 0.2); lab(15, 1.2); lab(15, 2.1);                    // the switch, both bulbs
a(L(16) + 0.2, 'steam', 0.12, 1.0); swipeAt(ch(16, 1)); a(ch(16, 1) + 0.5, 'tick', 0.2); a(ch(16, 2) + 0.2, 'whoosh', 0.18, 0.5);
a(L(17) + 1.75, 'charge', 0.22, 0.6); a(L(17) + 2.35, 'pop', 0.3); a(L(17) + 3.5, 'clank', 0.25); a(L(17) + 3.7, 'pop', 0.25);   // go, brake
a(L(18) + 0.1, 'whoosh', 0.18, 0.5); a(L(18) + 0.4, 'pop', 0.25);                                          // practice: it opens past the old marks
[[0.58, 523], [1.47, 659], [2.40, 784], [3.23, 659]].forEach(q => c.push({ t: +(L(19) + q[0]).toFixed(2), fx: 'bell', gain: 0.4, f: q[1] }));   // a note each time the key goes down
a(L(20) + 1.9, 'charge', 0.18, 0.7); scribble(ch(20, 3) + 0.05); a(ch(20, 3) + 0.95, 'chime', 0.25);         // a nerve problem? no
a(L(21) + 0.75, 'pop', 0.25); a(L(21) + 1.9, 'pop', 0.25); a(L(21) + 2.8, 'pop', 0.3); a(ch(21, 3) + 0.05, 'charge', 0.18, 0.7);
a(L(22) + 0.1, 'pop', 0.3); a(ch(22, 1) + 0.25, 'whoosh', 0.25, 0.5); a(ch(22, 1) + 0.6, 'pop', 0.35); lab(22, ch(22, 1) - L(22) + 1.2); lab(22, ch(22, 1) - L(22) + 1.5);   // the hand closes into the «٧»
a(ch(22, 3) + 0.15, 'whoosh', 0.2, 0.5); lab(22, ch(22, 3) - L(22) + 0.25); a(ch(22, 3) + 1.0, 'zap', 0.3); a(ch(22, 3) + 1.35, 'zap', 0.2);   // the index leaves, the ring and little split
scribble(L(23) + 0.1); a(L(23) + 0.55, 'pop', 0.4); a(L(23) + 1.0, 'tick', 0.22);                           // ✓, the comment

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
