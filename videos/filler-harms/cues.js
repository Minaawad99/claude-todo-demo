// «أضرار الفيلر» sound cues (from the «اسكتش» starter):
//   node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/filler-harms-b.wav            (B: Instagram, Facebook, YouTube)
//   node cues.js A && python3 ../audio/sfx.py voice-a.wav cues-a.json <scratchpad>/filler-harms-a.wav      (A: TikTok, no link line)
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
const A = process.argv[2] === 'A', C3 = A ? 0 : 1;                                                     // the version, and which chunk of line 14 is «تالت ضرر»
global.window = {}; eval(fs.readFileSync(__dirname + (A ? '/timing-a.js' : '/timing.js'), 'utf8'));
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
const swipe = (t, g) => rec(t - 0.08, 'swipe', g || 0.3, 0.6, 0.42, 1.0, 'whoosh', 0.2);                      // shot change
const paper = t => rec(t, 'paper', 0.4, 0, 0.5, 1.0, 'paper', 0.3);
const scribble = t => rec(t, 'pencil-scribble', 0.45, 0.75, 0.7, 1.0, 'snip', 0.35);                  // ✗ / ✓
const ding = t => rec(t, 'ding', 0.3, 0.1, 1.4, 1.0, 'chime', 0.3);                                     // a number lands
const sea = (t, dur, g) => rec(t, 'ocean-waves', g || 0.35, 0.2, dur, 1.0, 'waves', 0.25);
const drone = (t, dur, from) => rec(t, 'space-drone', 0.12, from || 0.3, Math.min(29, dur), 1.2, 'hum', 0.1);

// ── fixed parts of every «اسكتش» episode (phase lines as build.py prints them) ──
const PROMISE = T.findIndex(l => l.text.includes('إيه الحكاية') && l.text.includes('هشرح'));
const SUMMARY = T.findIndex(l => l.text.startsWith('ودي كانت')), ASK = T.length - 1;
a(L(0) + 0.1, 'chime', 0.26);                                                                            // the hook card opens
a(L(PROMISE) + 0.15, 'ping', 0.3); for (let k = 0; k < 5; k++) a(L(PROMISE) + 0.4 + k * 0.32, 'tick', 0.14);   // bumper: the stopwatch
a(L(SUMMARY) + 0.1, 'chime', 0.35); for (let k = 0; k < 5; k++) a(L(SUMMARY) + 0.3 + k * 0.15, 'tick', 0.16);   // summary card builds
paper(L(ASK) + 0.1); a(L(ASK) + 0.3, 'pop', 0.4);                                                       // ask box

// ── this episode: the sound of what moves on screen ──
const CH = JSON.parse(fs.readFileSync(__dirname + (A ? '/sketch/scenes-a.js' : '/sketch/scenes.js'), 'utf8').match(/window\.CHUNKS = (.*?);\n/)[1]);
const S = (i, c) => T[i].start + (T[i].end - T[i].start) * CH[i][c || 0];   // when caption chunk c of line i starts
const each = (list, fx, g, d) => list.forEach(t => a(t, fx, g, d)), run = (t, n, step, fx, g) => { for (let k = 0; k < n; k++) a(t + k * step, fx, g * (0.8 + 0.4 * k / n)); };
const clockT = (t, d) => rec(t, 'clock-ticking', 0.3, 0, d, 1.0, 'tick', 0.2);
// the pulse of the drawn artery (harms.js: sin(7.4 t)), with a small knock on top so a phone's speaker plays it too
const beat = (t, g) => { a(t - 0.05, 'heart', g); a(t - 0.05, 'bump', g * 0.3); a(t + 0.11, 'bump', g * 0.18); };
const beats = (from, to, g) => { for (let k = 0; ; k++) { const t = (Math.PI / 2 + 2 * Math.PI * k) / 7.4; if (t > to) break; if (t >= from) beat(t, g); } };
const badge = t => { a(t, 'bump', 0.34); a(t + 0.04, 'ping', 0.18); };                                  // «الضرر ن»
const jammed = (t, g) => { a(t - 0.12, 'squeeze', 0.18, 0.5); a(t, 'bump', g); a(t + 0.03, 'thud', g * 0.5); };
const page = (t, g) => rec(t, 'paper', g || 0.26, 0, 0.3, 1.0, 'paper', 0.16);
// a flip at every change of picture: full at a line's start, softer inside a line
[4, 5, 6, 7, 9, 11, 12, 16, 17, 19, 20, 21, 22, 23].forEach(i => swipe(L(i)));
[S(5, 2), S(8, 1), S(11, 1) + 1.15, S(18, 2), S(20, 4), S(21, 2), S(22, 4), S(23, 1) + 1.15].forEach(t => swipe(t, 0.2)); if (A) swipe(S(14, 0));
// the hook: the artery beats, the fall into it, the filler jams and the beat stops; the skin dies; the four windows
{ const T1 = S(0, 1) + 0.55, b = S(1), b1 = S(1, 1), c = S(2), st = Math.max(0.2, (S(2, 1) - c) * 0.45);
  beats(0, T1 - 0.1, 0.6); a(0.42, 'whoosh', 0.28, 0.8); a(T1 - 0.9, 'slosh', 0.2, 0.8); jammed(T1, 0.42); lab(0, T1 + 0.05); beat(b + 0.1, 0.34); a(b + 0.2, 'tick', 0.2);
  a(b1 - 0.45, 'whoosh', 0.18, 0.8); a(b1 + 0.05, 'fizz', 0.12, 0.9); a(b1 + 0.35, 'tick', 0.22);
  a(c - 0.16, 'whoosh', 0.22, 0.6); [0, 1, 2].forEach(k => a(c + 0.34 + k * st, 'pop', 0.28)); a(c + 0.5, 'bump', 0.24); }
// what it is: the lens, the threads, the factory's knots
a(L(4) + 0.05, 'pop', 0.24); a(L(4) + 0.55, 'whoosh', 0.18, 0.8); a(S(4, 1) - 0.2, 'whoosh', 0.16); a(S(4, 1) + 0.1, 'tick', 0.2); run(S(4, 2) + 0.05, 7, 0.13, 'fiber', 0.18); a(S(4, 3) + 0.2, 'pop', 0.3);
// the enzyme and the scissors close together (cutter() in shots.js: one cut every 1.02 s); then it knocks on the net and cannot get in; then it eats the edge
each([S(5) + 0.56, S(5) + 1.58, S(5) + 2.6].filter(t => t < S(5, 2) - 0.25), 'snip', 0.34); each([S(5, 2) + 0.6, S(5, 2) + 1.62].filter(t => t < S(5, 3) - 0.1), 'bump', 0.32); a(S(5, 2) + 0.3, 'tick', 0.2); each([0, 0.12, 0.26, 0.4, 0.58, 0.76].map(k => S(5, 3) + k), 'fiber', 0.2); a(S(5, 3), 'fizz', 0.14, 0.9);
// 1: it builds up: two pages of a year each, three layers of gel
{ const D6 = Math.max(1.2, S(6, 1) - S(6) + 0.7); badge(L(6) + 0.1); [0.66, 1.66].forEach(v => page(S(6) + 0.15 + D6 * v / 2.6)); [0, 1, 2].forEach(n => a(S(6) + 0.18 + D6 * n / 3.4, 'drop', 0.24)); a(S(6, 1) + 0.4, 'whoosh', 0.12, 0.8); }
// the scanner: the table slides in, two years to fifteen, all 33 light up; the new gel on the old
a(L(7) + 0.25, 'servo', 0.16, Math.max(0.8, Math.min(2.2, S(7, 1) - L(7) - 0.3))); a(L(7) + 0.3, 'hum', 0.13, Math.max(0.8, S(7, 1) - L(7) - 0.2)); a(S(7, 1) - 0.15, 'whoosh', 0.16); run(S(7, 2) + 0.05, 7, 0.14, 'tick', 0.16); ding(S(7, 2) + 0.85);
a(L(8) - 0.05, 'charge', 0.12, 0.7); ding(L(8) + 0.5); a(S(8, 1) + 0.1, 'tick', 0.2); a(S(8, 1) + 0.2, 'slosh', 0.24, 1.0); a(S(8, 1) + 0.62, 'pop', 0.22);
// 2: it moves
badge(L(9) + 0.1); a(S(9, 1) - 0.05, 'slosh', 0.28, 1.3); a(S(9, 1), 'whoosh', 0.12, 1.0); a(S(9, 1) + 0.55, 'pop', 0.26);
// the skin lifts, the ring muscle; every bite squeezes it (when the measured jaw closes); inside the muscle; the toothpaste
a(L(10) - 0.05, 'whoosh', 0.2); a(L(10), 'slosh', 0.16, 0.8); a(L(10) + 0.65, 'tick', 0.22); a(S(10, 1) - 0.2, 'whoosh', 0.12, 0.8);
[[S(10, 1) + 0.84, S(10, 2) - 0.3], [S(10, 1) + 1.62, S(10, 2) - 0.3], [S(10, 2) + 0.02, S(10, 3) - 0.2], [S(10, 2) + 0.8, S(10, 3) - 0.2]].forEach(q => { if (q[0] < q[1]) { a(q[0], 'slosh', 0.28, 0.5); a(q[0] + 0.03, 'squeeze', 0.1, 0.45); } });
a(S(10, 2) - 0.25, 'whoosh', 0.16); a(S(10, 2) + 0.12, 'tick', 0.2); a(S(10, 3) - 0.1, 'whoosh', 0.14); a(S(10, 3) + 0.1, 'squeeze', 0.16, 1.4); a(S(10, 3) + 0.3, 'slosh', 0.18, 1.2); a(S(10, 3) + 0.56, 'pop', 0.22);
// the ultrasound: three pings, 52 people, 27 of them turn
a(S(11, 1) - 0.1, 'whoosh', 0.16); each([0.08, 0.5, 0.92].map(k => S(11, 1) + k), 'ping', 0.24); run(S(11, 1) + 1.2, 7, 0.09, 'tick', 0.12); run(S(11, 2) - 0.05, 9, 0.1, 'tick', 0.16); ding(S(11, 2) + 0.86);
a(L(12) + 0.02, 'pop', 0.22); a(L(12) + 0.2, 'slosh', 0.2, 0.9); a(S(12, 1) - 0.35, 'whoosh', 0.14, 0.8); a(S(12, 1) + 0.2, 'tick', 0.22);
// the link in the bio, and back to the filler (version B)
if (!A) { a(L(13) + 0.1, 'whoosh', 0.22); a(L(13) + 1.4, 'pop', 0.3); a(L(13) + 2.5, 'pop', 0.26); a(L(14) + 0.1, 'whoosh', 0.18); }
// 3: lumps come up under the skin; inside, the guards gather and wrap it; outside it swells; months later
{ const k = S(14, C3 + 1), c1 = S(15, 1), c3 = S(15, 3), c4 = S(15, 4); badge(S(14, C3) + (A ? 0.1 : 0.25)); [[-0.08, 0.34], [0.14, 0.3], [0.34, 0.26]].forEach(q => a(k + q[0], 'bump', q[1])); a(k, 'slosh', 0.14, 0.7); a(k + 0.2, 'tick', 0.22);
  a(L(15) - 0.15, 'whoosh', 0.22); a(L(15) + 0.3, 'tick', 0.2); { const n = Math.max(6, Math.round((c3 - c1) / 0.2)); for (let i = 0; i < n; i++) a(c1 + i * (c3 - c1) / n, i % 2 ? 'drip' : 'tick', 0.1 + 0.05 * i / n); } a(S(15, 2) - 0.15, 'slosh', 0.16, 0.8); a(S(15, 2) + 0.3, 'pop', 0.22);
  run(c3 + 0.05, 6, 0.14, 'fiber', 0.22); a(c3 + 0.14, 'pop', 0.22); a(c4 - 0.15, 'whoosh', 0.18); a(c4, 'slosh', 0.22, 0.8); a(c4 + 0.12, 'pop', 0.24); a(c4 + 0.3, 'squeeze', 0.1, 0.6);
  [0.66, 1.66, 2.66].forEach(v => page(L(16) + 1.15 * v / 3.62)); a(L(16) + 0.85, 'bump', 0.28); a(L(16) + 1.1, 'bump', 0.24); }
// 4: six thousand marks, one of them red; the fall into it
badge(L(17) + 0.1); run(L(17) + 0.05, 9, 0.07, 'tick', 0.1); a(L(17) + 0.16, 'ping', 0.26); a(S(17, 1) - 0.15, 'whoosh', 0.26, 1.0); beat(S(17, 1) + 0.4, 0.5); beat(S(17, 1) + 1.1, 0.5);
// the artery: it beats, the filler rides in and jams, the beat stops; the skin goes white, blue, then dies
{ const T1 = S(18, 1) - 0.12; a(L(18) - 0.15, 'whoosh', 0.2); beats(L(18), T1 - 0.1, 0.6); a(T1 - 0.9, 'slosh', 0.22, 0.8); jammed(T1, 0.42); each([0.12, 0.38, 0.68].map(k => S(18, 1) + k), 'tick', 0.2);
  a(S(18, 2) + 0.04, 'pop', 0.26); a(S(18, 3) - 0.05, 'fizz', 0.1, 0.8); a(S(18, 3) + 0.04, 'pop', 0.26); a(S(18, 4) + 0.05, 'fizz', 0.12, 1.0); a(S(18, 4) + 0.34, 'bump', 0.34); }
// up to the eye; it jams there; the sight goes
{ const b = S(19, 1), c = S(19, 2), tj = b - 0.1 + Math.max(0.9, c - b - 0.35); beats(L(19), b - 0.1, 0.5); a(L(19) + 0.05, 'slosh', 0.18, Math.max(0.8, b - L(19) - 0.1)); a(b - 0.05, 'whoosh', 0.22); a(b + 0.14, 'tick', 0.22); jammed(Math.min(tj, c), 0.4); a(c - 0.05, 'whoosh', 0.14); beat(c + 0.35, 0.42); a(c + 0.05, 'hum', 0.12, Math.max(0.6, L(20) - c - 0.05)); }
// the three signs, then the emergency door
a(S(20, 1) + 0.35, 'pop', 0.3); a(S(20, 2), 'pop', 0.3); beat(S(20, 2) + 0.25, 0.5); beat(S(20, 2) + 0.68, 0.45); a(S(20, 3), 'pop', 0.3); a(S(20, 3) + 0.15, 'whoosh', 0.14, 0.6);
a(S(20, 4) - 0.04, 'siren', 0.2, Math.max(1.4, L(21) - S(20, 4) + 0.2)); a(S(20, 4) + 0.18, 'servo', 0.12, 0.9);
// the enzyme eats the net; the plug melts and the beat comes back; the clock
a(L(21) - 0.05, 'clink', 0.26); each([0.45, 0.7, 0.95, 1.2].map(k => L(21) + k), 'snip', 0.14); a(L(21) + 0.35, 'fizz', 0.2, Math.max(0.8, S(21, 1) - L(21) - 0.4)); each([0.55, 0.8, 1.05].map(k => L(21) + k), 'fiber', 0.16);
a(S(21, 1) - 0.36, 'whoosh', 0.16); a(S(21, 1) - 0.3, 'fizz', 0.18, 0.8); a(S(21, 1) + 0.05, 'slosh', 0.22, 0.7); beats(S(21, 1) + 0.12, S(21, 2) - 0.05, 0.6); ding(S(21, 1) + 0.24); clockT(S(21, 2), Math.max(0.8, L(22) - S(21, 2) - 0.05)); a(S(21, 2) + 0.3, 'pop', 0.28);
// all four again, then the doctor with the enzyme at hand
[0, 0.1, 0.2, 0.3].forEach(k => a(L(22) + 0.08 + k, 'pop', 0.18)); each([S(22, 1) + 0.04, S(22, 1) + 0.59, S(22, 2) + 0.09, S(22, 3) + 0.14], 'tick', 0.26); each([S(22, 4) + 0.35, S(22, 4) + 0.95].filter(t => t < S(22, 5) - 0.2), 'ping', 0.16); a(S(22, 5) - 0.05, 'clink', 0.26); a(S(22, 5) + 0.3, 'pop', 0.22);
// a cold: three coughs (when her head drops, coughW() in shots.js); the guards wake; it swells; the months
each([0.46, 0.94, 1.43].map(k => L(23) + k).filter(t => t < S(23, 1) - 0.2), 'cough', 0.34); a(S(23, 1) - 0.15, 'whoosh', 0.18); a(S(23, 1), 'fizz', 0.14, 0.9); run(S(23, 1) + 0.1, 8, 0.1, 'tick', 0.12); a(S(23, 1) + 0.22, 'pop', 0.24); a(S(23, 1) + 1.2, 'slosh', 0.24, 1.0); a(S(23, 1) + 1.25, 'squeeze', 0.1, 0.8); a(S(23, 1) + 1.7, 'tick', 0.22); [0.66, 1.66, 2.66, 3.66].forEach(v => page(S(23, 2) - 0.1 + 1.2 * v / 4.62, 0.22));

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + (A ? '/cues-a.json' : '/cues.json'), JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
