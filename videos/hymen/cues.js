// «غشاء البكارة» sound cues (from videos/_templates/sketch/cues.js); build: node cues.js, then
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
// at(i, c) = when chunk c of line i is said: the same measured times as AT in sketch/episode.py
const AT = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (\[.*?\]);\n/s)[1]);
const MY = c.length;   // everything from here on is this episode's own
const at = (i, c) => T[i].start + (T[i].end - T[i].start) * (AT[i][c] || 0);
const lock = (t, g) => rec(t, 'lock', g, 0, 0.95, 0.6, 'clank', g * 0.7);                                // a padlock pulled hard on its chain (our own sound, sfx/px-lock.mp3)
// hook: somebody pulls at the padlock three times; the held blood drips; the calendar's days; the open ring
[[.18, .95], [1.15, .75], [2.05, .7]].forEach(q => lock(q[0], q[1]));
a(.2, 'creak', .16, 1.4); a(L(1) - .05, 'whoosh', .2); for (let k = 0; k < 5; k++) a(L(1) + .3 + k * .13, 'drip', .2); a(L(1) + .8, 'pop', .34);
a(L(2) - .05, 'whoosh', .2); ding(L(2) + .3); a(L(2) + .85, 'pop', .24);
rec(L(PROMISE) + .1, 'clock-ticking', .3, 0, 1.75, 1.0, 'tick', .2);                                       // the stopwatch on the bumper
// 4 the door: the camera goes to the lock, ✗, the leaves open on the light, ✓
lock(L(4) + 1.5, .6);
const write = t => rec(t, 'pencil-scribble', 0.32, 0.75, 0.45, 1.0, 'snip', 0.2);                         // a line written on the paper
 scribble(at(4, 3) + .15); a(at(4, 4) - .15, 'creak', .3, 1.0); ding(at(4, 4) + .35);
a(L(5) + .15, 'pop', .34); lab(6, .1); lab(6, .55);
a(at(6, 1), 'whoosh', .18); for (let k = 0; k < 3; k++) a(at(6, 1) + .12 + k * .12, 'tick', .16);
a(at(6, 2) + .15, 'squeeze', .1, .7); a(at(6, 3) - .35, 'whoosh', .14); a(at(6, 3) + .3, 'squeeze', .1, .7);
a(L(7) + .1, 'pop', .24); a(L(7) + .35, 'pop', .24); a(L(7) + .65, 'tick', .22); a(at(7, 2) + .1, 'pop', .28); a(at(7, 3), 'pop', .28);
a(L(8) + .05, 'pop', .28); a(at(8, 1), 'pop', .28); a(at(8, 2), 'pop', .28); scribble(at(8, 3) - .02);
a(at(9, 1) - .2, 'pop', .36);
// 10 five drops, then five without; 11 it stretches and comes back; 12 one drop lands
for (let k = 0; k < 5; k++) { a(L(10) + .5 + k * .09, 'drip', .26); a(at(10, 1) + .2 + k * .09, 'tick', .16); }
a(L(11) + .1, 'pop', .24); a(at(11, 1), 'squeeze', .13, .9); a(at(11, 2) + .2, 'whoosh', .13); scribble(at(11, 3) + .02);
a(L(12) + .5, 'drop', .42); scribble(at(12, 1) + .08); a(at(12, 2) - .05, 'whoosh', .16); a(at(12, 2) + .4, 'tick', .22); a(at(12, 3) + .05, 'pop', .26); a(at(12, 4) - .05, 'pop', .3); a(at(12, 4) + .22, 'pop', .26);
a(L(13) + .2, 'pop', .22); a(L(13) + .95, 'thud', .22);                                                   // the hand lands on the chest
a(L(14) + .2, 'pop', .3); ding(at(14, 2) + .1);
// 15-16 the link in the bio: whoosh in, the phone lands, taps, whoosh out; she cannot tell
a(L(15), 'whoosh', .3); rec(L(15) + .6, 'paper', .25, 0, .5, 1, 'paper', .25); for (let k = 0; L(15) + 2.2 + k * 1.1 < L(16); k++) a(L(15) + 2.2 + k * 1.1, 'pop', .35);
a(L(16), 'whoosh', .3); a(at(16, 1) + .8, 'pop', .4);
// 17 the days pass and the tear closes; the cheek; 18 the two rings
[.1, .55, 1.05, 1.5].forEach(d => a(L(17) + d, 'tick', .24)); scribble(at(17, 1) + .1); a(at(17, 2) + .05, 'whoosh', .13); a(at(17, 2) + .12, 'snip', .22); a(at(17, 2) + 1.15, 'pop', .28);
a(L(18) + 1.15, 'pop', .24); a(at(18, 2) - .1, 'pop', .26); a(at(18, 2) + .15, 'tick', .2);
// 19-20 two papers: the words are written, the stamp comes down
paper(L(19) + .1); write(at(19, 2)); write(at(19, 3)); a(at(19, 3) + .7, 'thud', .5); a(at(19, 3) + .72, 'clank', .1, .25);
paper(L(20) + .1); write(at(20, 1)); write(at(20, 2)); write(at(20, 3)); scribble(at(20, 3) + .5); ding(at(20, 3) + .75);
// 21-22 the closed one: held blood, her pain, the months crossed out, the small operation
a(L(21) + .1, 'pop', .34); a(L(22) + .05, 'pop', .24); a(at(22, 1) - .1, 'fill', .26, 1.1); a(at(22, 1) + .1, 'tick', .18); a(at(22, 1) + .45, 'tick', .18);
a(at(22, 2) + .5, 'thud', .16); a(at(22, 2) + .8, 'pop', .24); a(at(22, 2) + 1.1, 'pop', .22); scribble(at(22, 3) + .05); scribble(at(22, 3) + .45); a(at(22, 4) - .02, 'clink', .2, .5); ding(at(22, 4) + .45);
// 23 the bicycle rolls by; «no!»; the beam; 24 the four cards; 25 the glass case
rec(L(23), 'clock-ticking', .1, 0, at(23, 3) - L(23), 1.0, 'gear', .08); a(L(23) + .85, 'pop', .34); a(at(23, 3) - .05, 'whoosh', .2); scribble(at(23, 3) + .55); a(at(23, 3) + 1.0, 'pop', .26);
for (let k = 0; k < 4; k++) rec(L(24) + .05 + k * .12, 'paper', .16, 0, .3, 1, 'paper', .14); [1, 2, 3, 4].forEach(k => a(at(24, k) - .12, 'pop', .32)); scribble(at(24, 4) + .4);
a(L(25) + .1, 'clink', .3, .7); a(L(25) + .75, 'whoosh', .2); a(at(25, 1) + .9, 'ping', .14); a(at(25, 2) + .15, 'whoosh', .2); a(at(25, 3) + .2, 'pop', .38);

for (let i = MY; i < c.length; i++) if (c[i].fx) c[i].gain = +(c[i].gain * 1.4).toFixed(3);              // small sounds, but heard under the voice

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
