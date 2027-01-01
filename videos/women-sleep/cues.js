// «نوم الستات» sound cues (from the «اسكتش» starter):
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
for (let i = PROMISE + 1; i < SUMMARY; i++) if (i !== 19) swipe(i);                                                   // one flip per shot change
a(L(SUMMARY) + 0.1, 'chime', 0.35); for (let k = 0; k < 5; k++) a(L(SUMMARY) + 0.3 + k * 0.15, 'tick', 0.16);   // summary card builds
paper(L(ASK) + 0.1); a(L(ASK) + 0.3, 'pop', 0.4);                                                       // ask box

// ── this episode: the sound of what moves on screen ──
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (.*?);\n/)[1]);
const S = (i, c) => T[i].start + (T[i].end - T[i].start) * CH[i][c || 0];   // when caption chunk c of line i starts
const clockT = (t, d, g) => rec(t, 'clock-ticking', g || 0.3, 0, d, 1.0, 'tick', 0.2);
const ring = (t, n, g) => { for (let k = 0; k < n; k++) c.push({ t: +(t + k * 0.075).toFixed(2), fx: 'bell', f: k % 2 ? 1180 : 1420, gain: g, dur: 0.16 }); };   // an alarm clock's two bells
a(L(0) + 0.35, 'breath', 0.3); clockT(L(0) + 0.5, 1.7, 0.2); a(L(0) + 1.15, 'pop', 0.26);                       // the sleeping couple, the bedside clock, «7 hours»
ring(L(1) - 0.02, 5, 0.1); a(L(1) + 0.2, 'chime', 0.2); a(L(1) + 1.1, 'beep', 0.22);                            // morning: his battery full, hers running down
[0.28, 0.63].forEach(k => a(L(2) + k, 'bump', 0.3)); scribble(L(2) + 0.5); scribble(L(2) + 0.84);               // two stamps, each crossed out
for (let k = 0; k < 7; k++) a(L(4) + 0.27 + k * 0.2, 'tick', 0.24); a(S(4, 2) + 0.05, 'fill', 0.26, 1.7); a(S(4, 3) + 0.27, 'pop', 0.22); a(S(4, 3) + 0.52, 'pop', 0.22);   // seven jars, then the water of deep sleep
rec(L(5) + 0.1, 'pencil-scribble', 0.3, 0.75, 0.7, 1.0, 'snip', 0.2); rec(S(5, 1) + 0.05, 'pencil-scribble', 0.34, 1.0, 0.8, 1.0, 'snip', 0.2); a(S(5, 2) + 0.3, 'hum', 0.1, 1.6); a(S(5, 3), 'breath', 0.34);   // the pens on paper; the brain resting
a(L(6) + 0.1, 'notify', 0.3); a(L(6) + 0.3, 'charge', 0.14, 1.1);                                                 // the phone takes its charge
a(L(7) + 0.27, 'pop', 0.26); a(L(7) + 0.52, 'pop', 0.24);                                                         // ؟ ؟
for (let k = 0; k < 12; k++) a(S(8, 1) - 0.35 + k * 0.09, 'tick', 0.12); ding(S(8, 1) + 0.72); for (let k = 0; k < 6; k++) a(S(8, 2) + 0.12 + k * 0.16, 'pop', 0.2);   // 70,000 counts up; each waking an eye
clockT(L(9) + 0.1, 1.6, 0.26); a(L(9) + 0.2, 'breath', 0.26); a(L(9) + 0.9, 'creak', 0.07, 0.8); paper(S(9, 1) - 0.05); for (let k = 0; k < 9; k++) a(S(9, 1) + 0.2 + k * 0.11, 'tick', 0.12); paper(S(9, 2) + 0.42); paper(S(9, 3) - 0.08); a(S(9, 3) + 0.15, 'sizzle', 0.2, 1.0);   // three in the morning, rocking him to sleep; the three cards; the heat
a(L(10) + 0.28, 'intake', 0.26); a(S(10, 1) + 0.3, 'clank', 0.2); a(S(10, 1) + 0.42, 'spark', 0.3); a(S(10, 1) + 0.9, 'beep', 0.16);   // eyes open; the plug comes out
a(S(10, 2) + 0.05, 'whoosh', 0.18); [.2, .4, .58, .76].forEach(k => a(S(10, 2) + 0.3 + 1.75 * k, 'spark', 0.15));    // down… and out again, four times
clockT(L(11), 1.8, 0.34); a(S(11, 1), 'pop', 0.24);                                                               // the clock goes round
[0, .62, 1.24].forEach(k => a(L(12) + 0.25 + k, 'heart', 0.3)); [0, .42, .84, 1.24, 1.62].forEach(k => a(S(12, 1) + 0.1 + k, 'heart', 0.44)); a(S(12, 1) + 0.15, 'servo', 0.14);   // the heart speeds up with the needle
clockT(L(13) + 0.1, 1.2, 0.22); a(S(13, 1) + 0.1, 'gear', 0.12); a(S(13, 1) + 0.72, 'pop', 0.26); for (let k = 0; k < 12; k++) a(S(13, 2) + 0.1 + k * 0.088, 'tick', 0.15); a(S(13, 3) + 0.1, 'fill', 0.2, 1.3); ding(S(13, 4) + 0.05);   // the hands go back; 42 days; the level rises; 15 %
a(L(14) + 0.15, 'whoosh', 0.14); a(L(14) + 0.95, 'clink', 0.3); a(L(14) + 1.2, 'clank', 0.18); for (let k = 0; k < 5; k++) a(S(14, 1) + 0.35 + k * 0.17, 'pop', 0.15);   // the key goes in and turns; sugar passes
[0, .22, .44, .66].forEach(k => a(S(14, 3) + k, 'clank', 0.16)); scribble(S(14, 3) + 0.1);                       // it sticks
clockT(L(15) + 0.1, 1.2, 0.22); a(L(15) + 0.7, 'pop', 0.28);                                                     // more sleep?
a(S(16, 1) + 0.1, 'fill', 0.26, 1.3); ding(S(16, 2) + 0.15);                                                      // the jars fill; double
a(S(17, 1) + 0.05, 'gear', 0.1); a(S(17, 1) + 0.25, 'pop', 0.24); scribble(S(17, 2)); a(S(17, 2) + 0.02, 'bump', 0.34); a(S(17, 3), 'whoosh', 0.16); ding(S(17, 4) - 0.02); scribble(S(17, 4) + 0.4);   // two hours ✗, a quarter ✓
a(L(18) + 0.3, 'whoosh', 0.22); [2.2, 3.3, 4.4].filter(k => k < L(19) - L(18)).forEach(k => a(L(18) + k, 'pop', 0.3)); a(L(19) + 0.05, 'whoosh', 0.18);   // the link hook; back to the bed
[0.05, 0.2, 0.35].forEach(k => a(L(20) + k, 'tick', 0.2)); paper(S(20, 1) - 0.12); a(S(20, 1) + 0.5, 'pop', 0.22); paper(S(20, 2) - 0.12); ring(S(20, 2) + 0.15, 16, 0.12); paper(S(20, 3) - 0.12); a(S(20, 3) + 0.2, 'breath', 0.24); a(S(20, 4) + 0.1, 'chime', 0.24);   // three cards; the alarm; the baby asleep
a(L(21) + 0.2, 'hum', 0.12, 3.2); rec(L(21) + 0.3, 'pencil-scribble', 0.3, 0.75, 0.75, 1.0, 'snip', 0.2); rec(S(21, 1) + 0.5, 'pencil-scribble', 0.24, 0.75, 0.75, 1.0, 'snip', 0.2); a(L(21) + 0.8, 'pop', 0.24); a(S(21, 3) + 0.5, 'bump', 0.28); a(S(21, 4), 'ping', 0.22);   // the old machine and its pens; «2 × ?»

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
