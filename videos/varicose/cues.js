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
const C = (i, k) => { const ch = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (\[.*?\]);\n/)[1])[i]; return T[i].start + (T[i].end - T[i].start) * (ch[k] || 0); };
const flow = (t, d, g) => rec(t, 'water-rush', g || 0.08, 3, d, 1.0, 'fill', 0.06);          // blood running in the vein, very low
const beat = t => { a(t, 'thud', 0.22); a(t + 0.22, 'thud', 0.16); };                          // a heartbeat: lub-dub
// hook: the inset on the veins, the clock
a(L(1) + 0.1, 'pop', 0.3); rec(L(2) + 0.1, 'clock-ticking', 0.18, 0, 2.2, 1.0, 'tick', 0.15);
// 4: 1 in 4, the women
lab(4, 0.4); ding(C(4, 2) + 0.4); a(C(4, 3) + 0.2, 'pop', 0.3);
// 5–6: the rule chip, gravity down, up to the heart
paper(L(5) + 0.2); a(L(6) + 0.2, 'whoosh', 0.25); beat(C(6, 2) + 0.4); beat(C(6, 2) + 1.3); a(C(6, 3) + 0.2, 'pop', 0.3);
// 7–9: into the calf, the squeeze, the toothpaste, the second heart
a(L(7) + 0.2, 'whoosh', 0.2); lab(7, 1.4); for (let k = 0; k < 5; k++) a(L(8) + 0.3 + k * 1.85, 'squeeze', 0.18); flow(L(8), L(10) - L(8), 0.07);
a(C(8, 3) + 0.2, 'pop', 0.3); beat(L(9) + 0.2); beat(L(9) + 1.0); ding(L(9) + 0.6);
// 10–12: inside the vein, the valves, the one-way door, the cliffhanger
flow(L(10), L(13) - L(10), 0.08); lab(11, 0.5); a(C(11, 3) + 0.2, 'pop', 0.3); a(C(11, 4) + 0.3, 'clank', 0.15); scribble(C(11, 4) + 0.8);
a(L(12) + 0.2, 'whoosh', 0.22); a(L(12) + 1.6, 'creak', 0.12);
// 13: the bio line: a soft whoosh as it blurs, the pill pops, the tap
a(L(13) + 0.05, 'whoosh', 0.18); a(L(13) + 0.35, 'pop', 0.35); a(L(13) + 1.25, 'tick', 0.3); a(L(14) - 0.35, 'whoosh', 0.15);
// 14–17: the leaky valve, the blood pooling, the vein stretching, the next valve going
flow(L(14), L(18) - L(14), 0.09); a(L(15) + 1.8, 'drip', 0.2); a(C(15, 3) + 0.2, 'pop', 0.25);
lab(16, 0.4); a(C(16, 2) + 0.2, 'creak', 0.15); lab(17, 0.3); a(C(17, 2) + 0.2, 'creak', 0.15);
// 18–20: the causes, one by one
a(L(18) + 0.2, 'pop', 0.3); a(L(19) + 0.3, 'whoosh', 0.2); ding(C(19, 2) + 0.2);
for (let k = 0; k < 4; k++) a(C(20, k) + 0.1, 'pop', 0.28); rec(C(20, 0) + 0.2, 'clock-ticking', 0.14, 0, 1.4, 1.0, 'tick', 0.12);
// 21–22: walk, legs up, the stocking, the doctor's options
for (let k = 0; k < 4; k++) a(C(21, 1) + 0.1 + k * 0.37, 'tick', 0.12); paper(C(21, 2) + 0.2); a(C(21, 3) + 0.2, 'squeeze', 0.2);
a(C(22, 2) + 0.3, 'snip', 0.2); a(C(22, 3) + 0.2, 'laser', 0.12); a(C(22, 3) + 0.4, 'hum', 0.06, 1.6); a(C(22, 4) + 0.2, 'pop', 0.25);
// 23: crossing the legs — no
a(L(23) + 0.7, 'pop', 0.3); scribble(C(23, 3) + 0.1); a(C(23, 4) + 0.1, 'pop', 0.25);
// 24: the recap, numbered
for (let k = 1; k <= 4; k++) a(C(24, k) + 0.05, 'pop', 0.25);
// 25: the odd fact, the count to 90 %
scribble(L(25) + 0.5); a(C(25, 2) + 0.3, 'whoosh', 0.2); ding(C(25, 2) + 1.6);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
