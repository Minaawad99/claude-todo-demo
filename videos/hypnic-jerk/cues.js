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
// thud = the jerk (a body hitting the mattress), whoosh = falling, spark/zap = the brain's emergency signal, heart = bump
const ch = (i, k) => L(i) + (CH[i][k] || 0) * D(i);
const CH = [[0.0, 0.641], [0.0, 0.5116], [0.0, 0.5417], [0.0, 0.4194], [0.0, 0.4521, 0.6712], [0.0, 0.5625], [0.0, 0.5366], [0.0, 0.5], [0.0], [0.0, 0.1687, 0.4699, 0.6747, 0.8072], [0.0, 0.439, 0.7561], [0.0, 0.4186], [0.0, 0.4783, 0.8043], [0.0, 0.5], [0.0, 0.2826, 0.5652], [0.0, 0.3662, 0.7606, 0.8451, 0.9296], [0.0], [0.0, 0.3438, 0.4688, 0.5938], [0.0, 0.6585], [0.0, 0.2105, 0.6842, 0.7368], [0.0, 0.3725, 0.6471], [0.0, 0.1829, 0.4512, 0.6341, 0.9146], [0.0, 0.2593, 0.6481], [0.0, 0.3, 0.5857, 0.8857], [0.0], [0.0, 0.6304]];
// hook: drifting off, then the jerk, then the heart
a(L(1) + 0.35, 'whoosh', 0.25); a(L(1) + 0.47, 'thud', 0.45); a(L(2) + 0.3, 'bump', 0.3); a(L(2) + 0.75, 'bump', 0.25);
// 4 staircase, the wobble on the first step
lab(4, 0.4); lab(4, ch(4, 1) - L(4) + 1.0); a(ch(4, 2) + 0.15, 'whoosh', 0.18);
// 5 ? · 6 the switch labels · 7 the flip and the muscles letting go
a(L(5) + 0.5, 'pop', 0.3); lab(6, 0.4); lab(6, 1.1); a(L(7) + 0.5, 'clank', 0.3); a(ch(7, 1) + 0.3, 'wipe', 0.2);
// 8 ? · 9 awake part, «بقع!!»
a(L(8) + 0.2, 'pop', 0.3); a(ch(9, 1) + 0.4, 'ping', 0.2); lab(9, ch(9, 1) - L(9) + 0.9); a(ch(9, 4) + 0.15, 'pop', 0.4); a(ch(9, 4) + 0.2, 'whoosh', 0.2);
// 10 the emergency signal runs down to the leg, the muscles clench
a(L(10) + 0.25, 'beep', 0.25); a(ch(10, 1) + 0.1, 'zap', 0.3); a(ch(10, 1) + 0.9, 'squeeze', 0.3); a(ch(10, 2) + 0.15, 'pop', 0.35);
// 11 the chair slides away
a(ch(11, 1) + 0.15, 'creak', 0.3); a(ch(11, 1) + 0.35, 'whoosh', 0.25);
// 12 the jerk, the 70% count
a(L(12) + 0.25, 'thud', 0.4); a(L(12) + 0.45, 'pop', 0.3); for (let k = 0; k < 7; k++) a(ch(12, 1) + 0.15 + k * 0.17, 'tick', 0.14); ding(ch(12, 1) + 1.35);
// 13 link hook: whoosh in, taps, whoosh out at 14
a(L(13), 'whoosh', 0.3); a(L(13) + 0.6, 'paper', 0.25); for (let k = 0; k < 3; k++) a(L(13) + 1.4 + k * 1.1, 'pop', 0.35); a(L(14), 'whoosh', 0.3);
a(ch(14, 2) + 0.3, 'thud', 0.35); a(ch(14, 2) + 0.45, 'pop', 0.3);
// 15 the dream: steps, curb, the fall and the jerk
a(L(15) + 0.6, 'pop', 0.25); paper(ch(15, 2)); paper(ch(15, 3)); a(ch(15, 4), 'whoosh', 0.3); a(ch(15, 4) + 0.2, 'thud', 0.45);
// 16 ? · 17 the triggers land one by one
a(L(16) + 0.2, 'pop', 0.3); a(L(17) + 0.2, 'clink', 0.3); a(ch(17, 1) + 0.1, 'pop', 0.25); a(ch(17, 2) + 0.1, 'notify', 0.25); a(ch(17, 3) + 0.2, 'clank', 0.3);
// 18 alert brain, the switch rattling
a(L(18) + 0.4, 'pop', 0.3); a(L(18) + 0.2, 'servo', 0.15, 1.5);
// 19 heart beats, then ✗ ✗ and ✓
a(L(19) + 0.2, 'thud', 0.35); for (let k = 0; k < 3; k++) a(L(19) + 0.8 + k * 0.45, 'bump', 0.22); scribble(ch(19, 2)); scribble(ch(19, 2) + 0.4); a(ch(19, 3) + 0.15, 'pop', 0.3); scribble(ch(19, 3) + 0.4);
// 20 the calendar fills, the doctor
for (let k = 0; k < 8; k++) a(L(20) + 0.3 + k * 0.17, 'tick', 0.12); a(ch(20, 1) + 0.2, 'thud', 0.35); paper(ch(20, 2));
// 21 recap 1–4
for (let k = 0; k < 5; k++) a(ch(21, k) + 0.15, 'pop', 0.22); a(ch(21, 1) + 0.3, 'clank', 0.25); a(ch(21, 4) + 0.15, 'thud', 0.35);
// 22 the tips
rec(L(22), 'clock-ticking', 0.25, 0, 2.2, 1.0, 'tick', 0.15); scribble(ch(22, 1) + 0.15); a(ch(22, 1) + 0.4, 'pop', 0.3); a(ch(22, 2) + 0.25, 'pop', 0.3); scribble(ch(22, 2) + 0.5);
// 23 hiccups: the diaphragm twitches
a(L(23) + 0.4, 'thud', 0.3); lab(23, ch(23, 1) - L(23) + 0.3); for (let k = 0; k < 3; k++) a(ch(23, 2) + 0.05 + k * 1.2, 'bump', 0.3); a(ch(23, 3) + 0.15, 'pop', 0.3);


// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = null;   // no music in this video
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
