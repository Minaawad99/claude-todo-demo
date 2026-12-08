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
eval(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = [^;]*;/)[0]);
const CH = (i, k) => T[i].start + (T[i].end - T[i].start) * (window.CHUNKS[i][k] || 0);
// a flip on every chunk shot change (the shots in sketch/shots.js)
const CUTS = { 5: [1], 6: [1, 2, 3], 7: [1, 2], 9: [1, 2], 11: [1], 13: [1, 2], 14: [1], 15: [1, 2, 3], 16: [1], 17: [1, 2], 18: [1, 2], 19: [1], 20: [1, 2], 21: [1, 2], 22: [1, 2], 23: [1, 2, 3], 24: [1, 2, 3, 4, 5], 25: [1, 2, 3] };
for (const i in CUTS) CUTS[i].forEach(k => rec(CH(+i, k) - 0.08, 'swipe', 0.26, 0.6, 0.42, 1.0, 'whoosh', 0.18));
// hook card: a step tick under the walking man, a knock on line 2
for (let k = 0; k < 5; k++) a(L(0) + 0.4 + k * 0.6, 'tick', 0.08);
for (let k = 0; k < 4; k++) a(L(2) + 0.35 + k * 0.7, 'bump', 0.16);
// 4 «طب…؟» and every question mark
[4, 8, 12, 16, 22].forEach(i => a(L(i) + 0.25, 'pop', 0.3));
// 5 walking, then knocking together
for (let k = 0; k < 5; k++) a(L(5) + 0.3 + k * 0.6, 'tick', 0.08);
for (let t = CH(5, 1) + 0.35; t < L(6) - 0.2; t += 0.7) a(t, 'bump', 0.18);
// 6 one rises, they slide past, ✓
a(CH(6, 1) + 0.1, 'squeeze', 0.12, 1.1); scribble(CH(6, 3) + 0.6);
// 7 cars: jammed, one climbs the curb, ✓
a(L(7) + 0.2, 'bump', 0.2); a(CH(7, 1) + 1.4, 'thud', 0.22); lab(7, CH(7, 1) - L(7) + 1.4); scribble(CH(7, 2) + 0.3);
// 9 labels on the cord, then the two measures
[0.6, 1.2, 1.5].forEach(d => a(CH(9, 1) + d, 'tick', 0.18)); a(CH(9, 2) + 1.4, 'tick', 0.2); ding(CH(9, 2) + 1.9);
// 10–11 the link-in-bio hook: whoosh in, the phone lands, a pop per tap, whoosh out
a(L(10) + 0.05, 'whoosh', 0.25); paper(L(10) + 1.2); for (let t = L(10) + 1.4; t < L(11) - 0.1; t += 1.1) a(t, 'pop', 0.25); a(L(11) + 0.05, 'whoosh', 0.25);
paper(CH(11, 1) + 0.1);
// 13–14 sperm, thermometers, the numbers
a(L(13) + 0.3, 'fizz', 0.06, 1.2); lab(13, 0.3); ding(CH(13, 2) + 0.4); ding(L(14) + 0.1); lab(14, 0.3); ding(CH(14, 1) + 0.6);
// 15 air flows, hot plates steam, then cool
rec(CH(15, 1) + 0.2, 'wind-gust', 0.16, 0.25, 2.2, 1.0, 'wind', 0.1); a(CH(15, 2) + 0.1, 'steam', 0.12, 1.6); a(CH(15, 3) + 0.2, 'whoosh', 0.18); paper(CH(15, 3) + 1.2);
// 16–19 the veins: blood running (low water), labels, the 90° mark, the backed-up flow, the kinked hose
rec(L(16), 'water-rush', 0.08, 3, L(19) + 2.8 - L(16), 1.0, 'coolant', 0.06);
paper(CH(16, 1) + 0.4); lab(17, 0.8); a(CH(17, 1) + 0.6, 'tick', 0.18); scribble(CH(17, 2) + 0.5);
lab(18, 0.9); a(CH(18, 1) + 1.0, 'tick', 0.16); ding(CH(18, 2) + 0.15); a(L(19) + 0.2, 'squeeze', 0.14, 1.4); a(CH(19, 1) + 0.1, 'creak', 0.14, 1.0); a(CH(19, 1) + 0.6, 'drip', 0.2); a(CH(19, 1) + 1.3, 'drip', 0.18);
// 20 the dots count up to 90%, the swollen veins
rec(L(20) + 0.1, 'clock-ticking', 0.18, 0, 1.6, 1.0, 'tick', 0.12); ding(L(20) + 1.7); paper(CH(20, 1) + 0.3); lab(20, CH(20, 2) - L(20) + 0.8);
// 21 cold: a gust, the muscle pulls; heat: a soft hum
rec(L(21) + 0.1, 'wind-gust', 0.18, 0.25, 2.0, 1.0, 'wind', 0.1); a(CH(21, 1) + 0.1, 'squeeze', 0.12, 1.2); lab(21, CH(21, 1) - L(21) + 1.0); a(CH(21, 2) + 0.1, 'hum', 0.06, 1.6);
// 22 the myth crossed out, ✓ normal
paper(L(22) + 0.1); scribble(CH(22, 2) + 0.05); scribble(CH(22, 2) + 0.8);
// 23 recap: a chip and a tick each
[1, 2, 3].forEach(k => { paper(CH(23, k) + 0.02); scribble(CH(23, k) + 0.25); });
// 24 the statue: chisel taps, the label, the inset, 2000, the cross, the ✓
for (let k = 0; k < 4; k++) a(L(24) + 0.3 + k * 0.6, 'clink', 0.1); lab(24, CH(24, 1) - L(24) + 0.8); a(CH(24, 2) + 0.1, 'pop', 0.25); scribble(CH(24, 2) + 0.9);
ding(CH(24, 3) + 0.15); scribble(CH(24, 4) + 1.1); scribble(CH(24, 5) + 0.7);
// 25 the calendar, the three signs ticked, the doctor
paper(L(25) + 0.2); scribble(CH(25, 1) + 0.1); scribble(CH(25, 2) + 0.1); scribble(CH(25, 2) + 1.1); a(CH(25, 3) + 0.2, 'chime', 0.2);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
