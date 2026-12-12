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
// e.g. lab(5, 0.4); ding(L(6) + 1.6); scribble(L(9) + 1.2); sea(L(0), L(PROMISE) - L(0) + 0.6, 0.45);

const F = (i, f) => L(i) + D(i) * f;                                                                   // a point inside line i
const drip = (t, n, g) => { for (let k = 0; k < n; k++) a(t + k * 0.38, 'drip', g || 0.3); };
lab(4, 1.0);                                                                                            // «المهبل» label
lab(5, 0.6); ding(F(5, .62));                                                                           // the rugae, then their name
a(F(6, .5), 'wipe', 0.3); a(F(6, .55), 'whoosh', 0.18);                                                 // the pleated skirt pulled flat
a(F(7, .15), 'whoosh', 0.2); a(F(7, .3), 'pop', 0.3); a(F(7, .8), 'pop', 0.3);                          // rugae unfold, then fold back
a(F(8, .3), 'squeeze', 0.22); lab(8, D(8) * .55);                                                       // Kegels: the floor lifts
paper(L(9) + 0.15); a(F(9, .72), 'tick', 0.45); a(F(9, .74), 'pop', 0.3);                                 // link hook: phone in, finger taps
a(L(10) + 0.1, 'whoosh', 0.25); a(F(10, .6), 'pop', 0.3);                                               // back to the pelvis, «?»
a(F(11, .4), 'squeeze', 0.18); lab(11, D(11) * .55);                                                    // lengthens like a balloon
a(F(12, .2), 'squeeze', 0.15); lab(12, D(12) * .5);                                                     // the uterus lifts
a(F(13, .3), 'creak', 0.18); a(F(13, .45), 'whoosh', 0.15);                                             // the tent pole pulled up
a(F(14, .3), 'creak', 0.14);
a(L(15) + 0.25, 'spark', 0.3);                                                                          // rushing hurts
a(F(16, .3), 'pop', 0.3);                                                                               // «?»
lab(17, D(17) * .35); lab(17, D(17) * .7); drip(F(17, .5), 2, 0.22);                                   // soft and moist
a(F(18, .25), 'snip', 0.3); ding(F(18, .85));                                                           // a small tear, heals in weeks
a(L(19) + 0.3, 'pop', 0.4);                                                                             // «!»
a(L(20) + 0.4, 'spark', 0.3); a(F(20, .45), 'thud', 0.3); drip(F(20, .78), 3, 0.3);                    // pain, heaviness, leaking
a(F(21, .15), 'pop', 0.3); a(F(21, .65), 'pop', 0.3);                                                   // gynaecologist, physio
a(L(22) + 0.4, 'pop', 0.25); a(F(22, .3), 'pop', 0.25); scribble(F(22, .5)); paper(F(22, .75)); scribble(F(22, .88));
a(L(23) + 0.3, 'pop', 0.3); a(F(23, .4), 'pop', 0.3); a(F(23, .55), 'pop', 0.3); scribble(F(23, .8)); // recap, pain crossed out
a(L(24) + 0.3, 'fizz', 0.15); ding(F(24, .8));                                                          // the flora, pH 4

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = null;   // no music in this video
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
