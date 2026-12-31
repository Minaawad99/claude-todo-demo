// «البرفان اللي إنت مش شامه» sound cues (from the «اسكتش» starter):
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
// the sound of what moves on screen (all synthesized in audio/sfx.py, except the kit clips)
const spritz = (t, g) => { a(t, 'tick', 0.2); a(t + 0.03, 'steam', g || 0.34, 0.5); };                 // the pump clicks, the mist hisses
const tapw = (t, d, g) => rec(t, 'water-rush', g || 0.26, 3, d, 1.0, 'fill', 0.2);
const rubs = (t, n) => { for (let k = 0; k < n; k++) a(t + k * 0.38, 'scrape', 0.14, 0.32); };           // two strokes a rub, 1.3 rubs a second as drawn
spritz(0.08, 0.42); a(0.8, 'whoosh', 0.14); spritz(L(1) + D(1) * 0.5); a(S(2, 1) - 0.1, 'breath', 0.24, 1.8); a(L(2) + 1.75, 'pop', 0.24);   // the hook; the second spray; a breath in, nothing smelled
a(L(4) + 0.4, 'breath', 0.2, 1.3);                                                                     // up from the neck to the nose
a(L(5) + 0.2, 'clink', 0.2); a(L(5) + 0.7, 'pop', 0.22); a(S(5, 1) + 0.05, 'pop', 0.26);                // the glass bottle, alcohol, oils
a(L(6) + 0.2, 'fizz', 0.2, 1.2); a(S(6, 1) + 0.1, 'whoosh', 0.16); [0.3, 0.8, 1.3].forEach(k => a(S(6, 2) + k, 'pop', 0.16));   // alcohol gone; oil by oil
a(L(7) + 0.2, 'sizzle', 0.16, 1.5); a(S(7, 1) + 0.05, 'clink', 0.16); a(S(7, 1) + 0.2, 'steam', 0.14, 1.0);   // heat; the hot coffee
a(L(8) + 0.35, 'pop', 0.28); lab(9, 0.5); lab(9, 0.9); a(S(9, 1) + 0.15, 'breath', 0.26, 1.7); a(S(9, 1) + 0.5, 'tick', 0.18);   // the question; the labels; each breath
a(L(10) + 0.3, 'bump', 0.22); [0, .14, .28, .42, .56, .7, .84].forEach((k, i) => a(S(10, 1) + 0.05 + k, 'tick', 0.24 - i * 0.022));   // the panel slides in; the knob clicks down
a(L(11) - 0.05, 'hum', 0.22, Math.max(1.2, S(11, 2) - L(11) + 0.9));                                     // the fridge, until you forget it
spritz(L(12) + 0.12); a(S(12, 1) - 0.05, 'idle', 0.24, 2.3); a(S(12, 2) + 0.2, 'snip', 0.12);              // one more spray; the microbus; the hand on the nose
a(L(13) + 0.1, 'whoosh', 0.22); a(L(13) + 1.4, 'pop', 0.3); a(L(14) + 0.1, 'whoosh', 0.18);                // the link hook and back
[0.25, 0.47].forEach(k => a(S(14, 1) + k, 'pop', 0.22));                                                // the places
spritz(L(15) + 0.18); for (let t = S(15, 1) + 0.15; t < L(16) - 0.15; t += 0.52) a(t, 'bump', 0.12);      // behind the neck; footsteps
spritz(L(16) + 0.18); paper(S(16, 1)); lab(16, S(16, 1) - L(16) + 0.2); lab(16, S(16, 1) - L(16) + 1.1);  // the shoulder; cloth against skin
[0.3, 0.48, 0.66].forEach(k => a(L(17) + k, 'drip', 0.22)); scribble(L(17) + 0.55); a(S(17, 1) + 0.02, 'drip', 0.34);   // drops on silk ✗, the stain
spritz(L(18) + 0.18); a(S(18, 1) + 0.05, 'sizzle', 0.13, 0.7); a(S(18, 2) + 0.2, 'whoosh', 0.16);          // inside the elbow, warm, the arm moves
spritz(L(19) + 0.33); rubs(S(19, 1) + 0.05, 7); scribble(S(19, 1) + 0.2);                                // the wrist; rubbing ✗
tapw(L(20) + 0.02, Math.max(1.2, S(20, 1) - L(20) + 0.15)); a(S(20, 1) + 0.2, 'pop', 0.22); a(S(20, 1) + 0.75, 'pop', 0.22);   // the tap; ✓ ✓
a(S(21, 1) + 0.1, 'sizzle', 0.13, 0.9); scribble(S(21, 2) - 0.02); a(S(21, 3) + 0.2, 'clink', 0.18); a(S(21, 3) + 0.4, 'pop', 0.22); a(S(21, 4) + 0.5, 'sizzle', 0.2, 1.4);   // sun; no; bergamot; the marks
[1, 2, 3].forEach(k => a(S(22, k) + 0.05, 'pop', 0.28)); a(S(22, 4) + 0.5, 'clank', 0.2); a(S(22, 4) + 0.52, 'clink', 0.2);   // the ticks; the lid closes
scribble(S(23, 1)); a(S(23, 2) + 0.1, 'whoosh', 0.16);                                                 // do not add more; the room
ding(L(24) + 1.0); paper(S(24, 1)); a(S(24, 2) - 0.35, 'whoosh', 0.18); a(S(24, 2) + 0.35, 'pop', 0.3);   // half; the map; Gharbia

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
