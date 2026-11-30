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
// recorded clips reused from «لو حد شرق قدامك» (videos/choking/sfx, credited in refs/SOURCES.md)
const CH = (t, i, c0) => T[i].start + (T[i].end - T[i].start) * c0;   // a time inside a line
// 0–2 · hook: a heartbeat under the warning, the crossed-out «برد؟ إرهاق؟», the stopwatch
rec(L(0) + 0.3, 'heartbeat', 0.32, 0, D(0) + D(1) + 0.2, 1.0, 'bump', 0.2);
a(L(1) + 0.2, 'pop', 0.3); scribble(L(1) + 1.3);
rec(L(2) + 0.1, 'clock-ticking', 0.28, 0.1, D(2) + 0.2, 1.0, null);
// 4–9 · inside: the heart, the arteries, the clot, the hose, half an hour
a(L(4) + 0.2, 'pop', 0.25); lab(5, 0.7); lab(5, 1.6);
a(L(6) + 0.4, 'thud', 0.25); lab(6, 2.3);
rec(L(7) + 0.2, 'water-rush', 0.16, 3, 1.4, 1.0, 'fill', 0.15); a(L(7) + 0.9, 'thud', 0.3); a(L(7) + 2.4, 'whoosh', 0.12);
rec(L(8) + 0.1, 'clock-ticking', 0.25, 0.1, D(8), 1.0, null); ding(L(8) + 0.4);
a(L(9) + 0.2, 'pop', 0.3);
// 10–11 · the signs: a pop per chip; her breathlessness
for (let k = 0; k < 5; k++) a(L(10) + (T[10].end - T[10].start) * [0, .27, .5, .7, .82][k] + 0.1, 'pop', 0.22);
rec(CH(0, 11, .55), 'exhale', 0.3, 0.36, 1.0, 1.0, 'whoosh', 0.15); a(L(11) + 0.3, 'pop', 0.2);
// 12–13 · step 1: dial 123, the siren; the balance tips
a(L(12) + 0.1, 'ping', 0.25); for (let k = 0; k < 3; k++) rec(CH(0, 12, .25) + 0.15 + k * 0.5, 'dial', 0.2, 1 + k, 0.16, 1.0, 'tick', 0.3);
rec(CH(0, 12, .55), 'siren', 0.14, 1.0, 1.6, 1.0, null); scribble(CH(0, 12, .8) + 0.2);
a(L(13) + 0.5, 'clank', 0.18); scribble(L(13) + 2.6);
// 14–15 · the cliffhanger (the cabinet opens) and the bio line (the yellow pill pops)
a(L(14) + 0.4, 'creak', 0.1); rec(L(14) + 1.0, 'heartbeat', 0.2, 0, D(14), 1.0, 'bump', 0.15); a(L(15) + 0.35, 'pop', 0.35);
// 16–18 · step 2: the bottle, the ticks, chewing, the clot stops
a(L(16) + 0.1, 'ping', 0.25); scribble(CH(0, 16, .45) + 0.4); scribble(CH(0, 16, .85) + 0.4);
for (let k = 0; k < 4; k++) a(L(17) + 0.8 + k * 0.35, 'snip', 0.18); ding(L(17) + 1.3); scribble(CH(0, 17, .7) + 0.2);
rec(L(18) + 0.1, 'water-rush', 0.12, 3, D(18), 1.0, 'fill', 0.1); a(CH(0, 18, .3) + 0.3, 'whoosh', 0.2); lab(18, 3.0);
// 17–19 · step 3: sit down, the labels, the door opens, a slow breath
a(L(19) + 0.1, 'ping', 0.25); a(L(19) + 0.4, 'thud', 0.2); lab(19, 1.8); lab(19, 2.8);
scribble(L(20) + 0.8); lab(20, 1.2); lab(20, 1.6); a(CH(0, 20, .6) + 0.7, 'creak', 0.12);
rec(L(21) + 0.6, 'exhale', 0.22, 0.36, 1.0, 1.0, 'whoosh', 0.12); scribble(L(21) + 0.7); rec(CH(0, 21, .4), 'heartbeat', 0.22, 0, 1.6, 1.0, 'bump', 0.15);
// 20–21 · the myth: coughing, «لأ», the chain message crossed out
rec(L(22) + 0.2, 'cough', 0.32, 0.85, 1.8, 1.0, 'pop', 0.25); scribble(CH(0, 22, .9)); paper(L(23) + 0.05); scribble(L(23) + 0.4); rec(CH(0, 23, .6), 'clock-ticking', 0.2, 0.1, 1.4, 1.0, null);
// 22–23 · the recap boxes, one in five
for (let k = 0; k < 4; k++) a(CH(0, 24, [.18, .45, .72, .9][k]) + 0.05, 'pop', 0.25);
for (let k = 0; k < 5; k++) a(L(25) + 0.15 + k * 0.15, 'tick', 0.14); ding(CH(0, 25, .25) + 0.5); paper(CH(0, 25, .7) + 0.2);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
