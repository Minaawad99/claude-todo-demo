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
// chunk start times, from the build (sketch/scenes.js carries window.CHUNKS)
eval(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n').filter(l => l.startsWith('window.CHUNKS')).join(''));
const CH = (i, k) => T[i].start + (T[i].end - T[i].start) * ((window.CHUNKS[i] || [])[k] || 0);
for (let i = PROMISE + 1; i < SUMMARY; i++) for (let k = 1; k < (window.CHUNKS[i] || []).length; k++) rec(CH(i, k) - 0.06, 'swipe', 0.18, 0.6, 0.42, 1.0, 'whoosh', 0.12);   // flips on chunk cuts, softer
// hook: the belly opens (whoosh), the pancreas glows (hum), the ×2 pops; the hourglass sand
a(L(0) + 0.4, 'whoosh', 0.25); a(L(0) + 0.9, 'hum', 0.12, 2.2); a(L(0) + 1.3, 'pop', 0.35); rec(L(0) + 0.2, 'clock-ticking', 0.22, 0, L(1) - L(0), 1.0, 'tick', 0.1);
lab(2, 0.5); a(CH(2, 1) + 0.2, 'wipe', 0.2); ding(CH(2, 2) + 1.2);
a(L(3) + 0.15, 'pop', 0.3); a(CH(3, 1) + 0.05, 'pop', 0.3); a(CH(3, 1) + 0.4, 'pop', 0.3);
a(L(4) + 0.3, 'slosh', 0.2, 1.6); lab(4, 1.0); a(CH(4, 2) + 0.2, 'fill', 0.25, 1.8);
a(CH(5, 1) + 0.3, 'spark', 0.18); lab(5, 2.0);
a(L(6) + 0.2, 'fizz', 0.15, 1.2); a(L(6) + 0.4, 'pop', 0.3);
a(L(7) + 0.2, 'clink', 0.3); a(CH(7, 1) + 0.2, 'slosh', 0.15, 1.2); a(CH(7, 2) + 0.9, 'clank', 0.25); a(CH(7, 3) + 0.4, 'creak', 0.22);
a(L(8) + 0.3, 'bell', 0.25); for (let k = 0; k < 3; k++) a(CH(8, 1) + 0.3 + k * 0.35, 'thud', 0.3); scribble(CH(8, 1) + 0.9);
a(L(9), 'whoosh', 0.3); paper(L(9) + 0.6); for (let k = 0; k < 4; k++) a(L(9) + 1.4 + k * 1.1, 'pop', 0.35);
a(L(10), 'whoosh', 0.3); a(CH(10, 1) + 0.15, 'pop', 0.3);
a(CH(11, 1) + 0.35, 'snip', 0.35); a(CH(11, 2) + 0.2, 'spark', 0.18);
rec(L(12), 'clock-ticking', 0.25, 0, L(13) - L(12), 1.0, 'tick', 0.12); for (let k = 0; k < 5; k++) a(L(12) + 0.25 + k * 0.3, 'plunk', 0.22);
ding(L(13) + 0.5); a(CH(13, 1) + 0.3, 'servo', 0.15); scribble(CH(13, 2) + 1.1);
a(L(14) + 0.2, 'spool', 0.18); a(CH(14, 1) + 0.1, 'motor', 0.25, 2.6); a(CH(14, 2) + 0.2, 'sizzle', 0.18, 1.4);
a(L(15) + 0.3, 'creak', 0.25); a(CH(15, 1) + 0.2, 'slosh', 0.18, 1.2); paper(CH(15, 2) + 0.2);
a(L(16) + 0.3, 'squeeze', 0.18); a(CH(16, 2) + 0.2, 'thud', 0.35); ding(CH(16, 3) + 0.7);
rec(L(17), 'clock-ticking', 0.25, 0, L(18) - L(17), 1.0, 'tick', 0.12);
a(L(18) + 0.2, 'paper', 0.25); for (let k = 0; k < 5; k++) a(CH(18, 1) + k * 0.12, 'tick', 0.15); ding(CH(18, 1) + 0.9);
a(L(19) + 0.2, 'plunk', 0.22); scribble(CH(19, 2)); a(CH(19, 3) + 0.3, 'bump', 0.25);
a(L(20) + 0.15, 'pop', 0.3);
for (let k = 0; k < 3; k++) a(L(21) + k * 0.6 + 0.1, 'clink', 0.25); a(CH(21, 1) + 0.2, 'wipe', 0.18); scribble(CH(21, 2) + 0.1);
a(L(22) + 0.2, 'clink', 0.25); a(CH(22, 1) + 0.1, 'chime', 0.18); ding(CH(22, 2) + 0.4);
for (let k = 0; k < 6; k++) a(L(23) + 0.2 + k * 0.38, 'bump', 0.14); a(CH(23, 1) + 0.6, 'fizz', 0.15, 1.2); scribble(CH(23, 2) + 0.8);
for (let k = 1; k < 5; k++) scribble(CH(24, k) + 0.15);
a(CH(25, 1) + 0.2, 'spark', 0.18); ding(CH(25, 2) + 0.15);


// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
