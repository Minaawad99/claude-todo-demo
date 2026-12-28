// «المس صوابعك» sound cues (from the «اسكتش» starter):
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
for (let i = PROMISE + 1; i < SUMMARY; i++) if (i !== 23 && i !== 24) swipe(i);                                                   // one flip per shot change
a(L(SUMMARY) + 0.1, 'chime', 0.35); for (let k = 0; k < 5; k++) a(L(SUMMARY) + 0.3 + k * 0.15, 'tick', 0.16);   // summary card builds
paper(L(ASK) + 0.1); a(L(ASK) + 0.3, 'pop', 0.4);                                                       // ask box

// ── this episode: one or two sounds per line, matched to what moves (times follow sketch/shots.js) ──
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (.*?);\n/)[1]);
const ch = (i, k) => L(i) + (T[i].end - T[i].start) * (CH[i][k] || 0);                                  // a caption chunk inside a line
const taps = (t0, t1, rate, g, first) => { for (let t = t0 + (first == null ? .3 : first); t < t1 - .05; t += 1 / rate) { a(t, 'tick', g); a(t, 'bump', g * .7); } };   // one soft tap for every touch on screen (TAPS: first touch at .3 s)
taps(0, L(1), 3, .24); for (let k = 0; k < 10; k++) a(L(1) + .1 + k * .125, 'tick', .22); a(L(1) + .1, 'ping', .25); lab(1, .15); lab(1, .3);   // the hook: every touch; then the watch runs ten seconds
a(L(2) + .04, 'beep', .3, .5); a(L(2) + .1, 'whoosh', .22, .4); paper(L(2) + .12); swipeAt(ch(2, 1)); taps(ch(2, 1), L(3), 3, .12);              // «وقّف!», the card, the doctor
taps(L(4), ch(4, 1), 3, .16); a(ch(4, 1) - .1, 'pop', .3); a(ch(4, 1) + .1, 'pop', .3);                                                        // tap, then the brain and the question
a(L(5) + .5, 'charge', .2, .9); a(L(5) + .9, 'zap', .22); lab(5, ch(5, 1) - L(5) + .1); a(ch(5, 1) + .15, 'spark', .16);                       // the strip lights
a(L(6) + .1, 'sizzle', .2, 1.1); lab(6, .2); a(ch(6, 1) + .1, 'whoosh', .22, .6); lab(6, ch(6, 1) - L(6) + .15); lab(6, ch(6, 2) - L(6) + .1); a(ch(6, 3) + .05, 'creak', .16, .7); a(ch(6, 3) + .1, 'zap', .24);   // down, across, the cord, the muscle
taps(L(7), L(8), 3, .1); lab(7, .2); a(ch(7, 1), 'charge', .16, .7); a(ch(7, 1) + .05, 'pop', .28);                                              // right hand, left half
for (let k = 0; k < 9; k++) a(L(8) + .3 + k * .16, 'tick', .18); a(ch(8, 2) - .05, 'whoosh', .2, .5); ding(ch(8, 2) + .1);                     // a second cut in fifty
a(L(9) + .15, 'whoosh', .2, .4); a(L(9) + .68, 'whoosh', .2, .4); scribble(L(9) + .25);                                                         // it misses: ✗
lab(10, .55); a(L(10) + .3, 'whoosh', .16, .9); taps(ch(10, 1), ch(10, 2), 3, .16, 0); swipeAt(ch(10, 2));                                       // the rhythm on the paper
for (let t = Math.ceil(ch(10, 2) / .31) * .31, n = Math.round(t / .31); t < L(11); t += .31, n++) n % 2 ? (a(t, 'bump', .42), a(t, 'tick', .3)) : a(t, 'thud', .55, .4);   // the drummer: DRUM, one hand and then the other
a(L(11) + .2, 'whoosh', .18, 1.0); lab(11, .55); swipeAt(ch(11, 1)); taps(ch(11, 1), ch(11, 2), 3, .12); a(ch(11, 1) + .25, 'pop', .22); a(ch(11, 1) + .55, 'pop', .22); swipeAt(ch(11, 2)); for (let k = 0; k < 7; k++) a(ch(11, 2) + .1 + k * .11, 'tick', .2);   // the knob clicks round
[0, .22, .44].forEach(d => a(L(12) + .2 + d, 'pop', .26));                                                                                    // speed, rhythm, size
taps(L(13), ch(13, 1), 1.3, .2); taps(L(13), ch(13, 1), 4, .08); lab(13, .3); lab(13, .5); a(ch(13, 1) + .1, 'whoosh', .18, .9); scribble(ch(13, 1) + .5);   // slow hand, quick hand, the road
{ const U = [30, 74, 38, 100, 27, 62, 88, 34, 54, 110]; let t = 0; for (let i = 0; L(14) + t < L(15) - .05; i++) { a(L(14) + t, 'tick', .26); a(L(14) + t, 'bump', .18); t += U[i % 10] / 150; } }   // the uneven rhythm, as drawn (UNE)
lab(14, .4); a(ch(14, 1) - .05, 'pop', .3);
{ let t = 0; for (let i = 0; L(15) + t < ch(15, 1); i++) { a(L(15) + t, 'tick', .3 * Math.max(.2, 1 - i * .1)); a(L(15) + t, 'bump', .2 * Math.max(.2, 1 - i * .1)); t += (42 + i * 6) / 130; } }   // smaller and slower (fading)
lab(15, .55); lab(15, 1.05); swipeAt(ch(15, 1)); a(ch(15, 1) + .4, 'pop', .25); a(ch(15, 1) + .3, 'servo', .14, .9);
a(L(16) + .1, 'pop', .3); a(L(16) + .25, 'pop', .25); taps(L(17), L(18), 3, .1); a(ch(17, 1) - .05, 'whoosh', .16, .4); ding(ch(17, 1) + .55);     // your number; the ruler
rec(L(18) + .6, 'pencil-scribble', .3, .75, .7, 1.0, 'snip', .25); lab(18, ch(18, 1) - L(18) - .1); swipeAt(ch(18, 2)); rec(ch(18, 2) + .3, 'pencil-scribble', .4, .75, .75, 1.0, 'snip', .3); a(ch(18, 3) - .05, 'pop', .25); a(ch(18, 3) + .12, 'pop', .25);   // the curve; the writing hand
paper(L(19) + .1); a(ch(19, 1), 'pop', .28); a(T[19].end - .5, 'thud', .75); a(T[19].end - .46, 'chime', .16);                                    // the myth; the stamp «لأ»
a(L(20) + .1, 'wind', .1, .9); a(L(20) + .02, 'pop', .25); a(ch(20, 1) - .02, 'pop', .25); a(ch(20, 1) + .15, 'breath', .22, 1.0); a(ch(20, 2) - .02, 'pop', .25); taps(ch(20, 2), L(21), 1.6, .16, .2);   // cold, tired, first time
a(L(21) + .1, 'thud', .5); a(L(21) + .35, 'heart', .5); a(ch(21, 1) - .35, 'rev', .2, .9);                                                       // sudden weakness; the ambulance (two-tone siren)
[0, .32, .64, .96].forEach((d, k) => c.push({ t: +(ch(21, 1) - .2 + d).toFixed(2), fx: 'bell', gain: .3, f: k % 2 ? 622 : 831 })); a(ch(21, 1) + .35, 'pop', .3);
a(L(22) + .1, 'whoosh', .25); paper(L(22) + 1.0); a(L(22) + 1.75, 'pop', .4); a(L(22) + 2.35, 'pop', .35); a(L(23) + .1, 'whoosh', .2);            // the link: blur, phone, taps, and back
taps(L(23) + .55, ch(24, 0) + .3, 3, .12, 0); a(L(24) + .4, 'whoosh', .16, .7); lab(24, .75); a(L(24) + .8, 'zap', .16); a(ch(24, 1) - .2, 'whoosh', .16, .7); lab(24, ch(24, 1) - L(24) + .15); a(ch(24, 2) - .05, 'whoosh', .18, .8); taps(ch(24, 2) + .5, L(25), 3, .16, 0); a(ch(24, 2) + .45, 'pop', .28);
for (let k = 0; k < 10; k++) a(L(25) + .7 + k * .22, 'tick', .16); swipeAt(ch(25, 2)); taps(ch(25, 2), ch(25, 3), 4.2, .14); a(ch(25, 2) + .5, 'pop', .3); swipeAt(ch(25, 3)); a(ch(25, 3) + .5, 'charge', .2, 1.3); ding(ch(25, 3) + 1.6);   // the calendar fills; faster; the area grows

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
