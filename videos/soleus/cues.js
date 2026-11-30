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
const thump = (t0, t1, per, g) => { for (let t = t0 + per / 2; t < t1; t += per) a(t, 'bump', g || 0.1); };   // the heel coming down, one per push-up
const tickClock = (t, dur) => rec(t, 'clock-ticking', 0.25, 0.1, Math.min(8.6, dur), 1.0, null);
const blood = (t, dur, g) => a(t, 'coolant', g || 0.1, dur);                                             // blood running in the vessel
// 0–2 · hook: the heel goes up and down on the floor; on line 1 the calf opens and the blood runs; line 2 the gym is crossed out
thump(L(0), L(1) + 1.2, 1.3, 0.12); a(L(1) + 0.3, 'whoosh', 0.18, 1.2); blood(L(1) + 0.8, D(1) - 0.6, 0.12); lab(1, 1.8); ding(L(1) + 2.6);
paper(L(2) + 0.05); scribble(L(2) + 0.35); scribble(L(2) + 0.65); thump(L(2), L(3), 1.3, 0.08);
// 4 · the soleus revealed, 1% lands
a(L(4) + D(4) * 0.2, 'whoosh', 0.15, 1.2); lab(4, D(4) * 0.4); lab(4, D(4) * 0.55); ding(L(4) + D(4) * 0.7);
// 5–6 · the rule: the blood runs; the working muscle pulls the sugar in, the sleeping one is crossed out
blood(L(5), D(5) + D(6), 0.1); lab(5, 0.6); lab(5, 1.0); paper(L(5) + D(5) * 0.55); a(L(6) + 0.3, 'pop', 0.3); scribble(L(6) + D(6) * 0.8);
// 7 · 9–11 hours: the clock runs
tickClock(L(7) + 0.2, D(7)); ding(L(7) + D(7) * 0.55);
// 8 · the muscles go quiet: a low hum and the zzz
a(L(8) + 0.2, 'hum', 0.06, D(8) - 0.3);
// 9 · 15% fills the pie
a(L(9) + 0.3, 'whoosh', 0.12, 1.4); ding(L(9) + 1.6); paper(L(9) + D(9) * 0.75);
// 10 · sugar piles up in the blood, the queue at the closed window
blood(L(10), D(10), 0.1); paper(L(10) + D(10) * 0.5);
// 11 · the soleus lights up; the standing man
a(L(11) + 0.4, 'chime', 0.15); lab(11, D(11) * 0.45); paper(L(11) + D(11) * 0.65);
// 12 · sugar and fat from the blood; the store crossed out
blood(L(12) + 0.6, D(12) - 0.6, 0.1); lab(12, D(12) * 0.3); lab(12, D(12) * 0.4); scribble(L(12) + D(12) * 0.85);
// 13 · the lamp on the mains hums; the battery one runs down and beeps
a(L(13) + 0.2, 'hum', 0.07, D(13) - 0.3); a(L(13) + 1.6, 'beep', 0.12); scribble(L(13) + 0.8); scribble(L(13) + D(13) - 0.6);
// 14 · hours: the clock
tickClock(L(14) + 0.1, D(14)); paper(L(14) + 0.3);
// 15 · the push-up named
paper(L(15) + D(15) * 0.45); thump(L(15) + D(15) * 0.35, L(16), 1.6, 0.1);
// 16–17 · the ball of the foot stays; heel up, down by itself, repeat
lab(16, 0.5); a(L(17) + 0.2, 'whoosh', 0.12, 0.8); a(L(17) + D(17) * 0.42, 'bump', 0.14); paper(L(17) + D(17) * 0.5); thump(L(17) + D(17) * 0.7, L(18), 1.6, 0.1);
// 18 · the university, the sugary drink, 3 hours
paper(L(18) + 0.2); a(L(18) + D(18) * 0.4, 'fizz', 0.12, 1.2); thump(L(18) + D(18) * 0.6, L(19), 1.6, 0.08); tickClock(L(18) + D(18) * 0.6, D(18) * 0.4); ding(L(18) + D(18) * 0.8);
// 19 · the curves draw; 52%, then the insulin bars; 60%
a(L(19) + 0.2, 'whoosh', 0.12, 1.4); a(L(19) + D(19) * 0.3, 'whoosh', 0.12, 1.2); ding(L(19) + D(19) * 0.42); a(L(19) + D(19) * 0.6, 'pop', 0.3); ding(L(19) + D(19) * 0.85);
// 20 · «big?» crossed out
lab(20, 0.6); scribble(L(20) + D(20) * 0.8);
// 21 · 1%, the rings spread, ✓
ding(L(21) + 0.3); a(L(21) + D(21) * 0.45, 'whoosh', 0.12, 1.2); scribble(L(21) + D(21) * 0.7);
// 22 · careful: the 25 volunteers pop in, hours not minutes, the doctor
paper(L(22) + 0.1); for (let k = 0; k < 10; k++) a(L(22) + D(22) * 0.2 + k * 0.1, 'pop', 0.12); ding(L(22) + D(22) * 0.3);
tickClock(L(22) + D(22) * 0.45, 2.5); scribble(L(22) + D(22) * 0.62); paper(L(22) + D(22) * 0.8);
// 23 · recap: the numbered callouts, the push-up
for (const k of [0.1, 0.35, 0.55, 0.85]) a(L(23) + D(23) * k + 0.2, 'pop', 0.3); a(L(23) + D(23) * 0.3, 'whoosh', 0.12, 1.2); a(L(23) + D(23) * 0.8, 'whoosh', 0.12, 1.2);
// 24 · the second heart: heartbeats, blood pumped up
for (let t = L(24) + 0.3; t < L(25) - 0.3; t += 0.9) { a(t, 'thud', 0.16); a(t + 0.22, 'thud', 0.1); }
a(L(24) + D(24) * 0.3, 'pop', 0.3); blood(L(24) + D(24) * 0.5, D(24) * 0.5, 0.12);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
