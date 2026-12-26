// «حقنة البرد» sound cues (from the «اسكتش» starter):
//   node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/cold-injection-mix.wav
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
const KIT = '../_templates/sketch/sfx/', where = n => fs.existsSync(__dirname + '/sfx/px-' + n + '.mp3') ? 'sfx/px-' + n + '.mp3' : fs.existsSync(__dirname + '/sfx/mk-' + n + '.mp3') ? 'sfx/mk-' + n + '.mp3' : fs.existsSync(__dirname + '/../choking/sfx/px-' + n + '.mp3') ? '../choking/sfx/px-' + n + '.mp3' : fs.existsSync(__dirname + '/../period/sfx/px-' + n + '.mp3') ? '../period/sfx/px-' + n + '.mp3' : fs.existsSync(__dirname + '/../period/sfx/mk-' + n + '.mp3') ? '../period/sfx/mk-' + n + '.mp3' : fs.existsSync(__dirname + '/' + KIT + 'px-' + n + '.mp3') ? KIT + 'px-' + n + '.mp3' : null;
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

// ── this episode: the sound of what moves on screen (real clips: sfx/, sources in refs/SOURCES.md) ──
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (.*?);\n/)[1]);
const S = (i, c) => T[i].start + (T[i].end - T[i].start) * CH[i][c || 0];   // when caption chunk c of line i starts
const beat = (t, d, g) => rec(t, 'heartbeat', g || 0.3, 0, d, 1.0, 'thump', 0.25);
const clockT = (t, d) => rec(t, 'clock-ticking', 0.3, 0, d, 1.0, 'tick', 0.2);
const fire = (t, d, g) => rec(t, 'fire', g || 0.22, 0, d, 1.0, 'fire', g || 0.22), bell = (t, d, g) => rec(t, 'alarm', g || 0.26, 0, d, 1.0, 'alarm', g || 0.26);
// the hook: the drop, the plunger, the warning; up like a horse; the one who did not get up
a(L(0) + 0.3, 'drip', 0.4); a(L(0) + 0.45, 'whoosh', 0.18, 1.0); a(L(0) + 0.95, 'pop', 0.34); a(L(0) + 1.0, 'bump', 0.24);
a(L(1) + 0.1, 'squeeze', 0.2); a(L(1) + 1.33, 'whoosh', 0.28); rec(L(1) + 1.9, 'horse', 0.3, 0, 1.3, 1.0);
[0, 0.42, 0.84].forEach(k => a(L(2) + 0.1 + k, 'monitor', 0.2)); a(L(2) + 1.42, 'flatline', 0.24, 1.15);
a(L(4) + 0.35, 'whoosh', 0.18); a(L(4) + 0.75, 'pop', 0.26);                                                // the lens onto the layers; «?»
[0.05, 0.3, 0.55].forEach(k => a(L(5) + k, 'clink', 0.3)); a(S(5, 1) + 0.0, 'whoosh', 0.16); a(S(5, 1) + 0.3, 'fill', 0.2, 0.8); a(S(5, 2) - 0.1, 'whoosh', 0.18); a(S(5, 3) - 0.1, 'whoosh', 0.18);   // three drugs into one syringe
rec(L(6) + 0.7, 'squelch', 0.32, 0, 0.9, 1.0, 'squeeze', 0.3); a(L(6) + 1.1, 'pop', 0.28); a(S(6, 1) - 0.15, 'whoosh', 0.18); [0.35, 0.55, 0.75].forEach(k => a(S(6, 1) + k, 'tick', 0.16)); scribble(S(6, 2) + 0.05);   // bacteria burst; the drug bounces off the virus
a(L(7) + 0.2, 'pop', 0.3);
rec(L(8) + 0.15, 'cough', 0.24, 0.85, 0.75, 1.0); a(S(8, 1) - 0.1, 'whoosh', 0.18); rec(S(8, 2) + 0.2, 'squelch', 0.26, 0, 1.0, 1.0);   // the shiver, the lens, the white cell reaching
bell(L(9) + 0.02, 1.95, 0.24); fire(S(9, 1) - 0.1, S(10, 1) - S(9, 1) + 0.1, 0.2); bell(L(10), 0.98, 0.17);   // the bell, the burning house
paper(S(10, 1) - 0.1); a(S(10, 1) + 0.05, 'bump', 0.34); fire(S(10, 1) + 0.0, L(11) - S(10, 1) + 0.2, 0.3);   // gagged; the fire goes on
a(L(11) + 0.05, 'whoosh', 0.24); a(L(11) + 0.45, 'pop', 0.2); a(L(11) + 1.45, 'pop', 0.32); a(L(12) + 0.05, 'whoosh', 0.2);   // the link line; back
rec(S(12, 1) + 0.25, 'squelch', 0.26, 0, 0.7, 1.0); a(S(12, 1) + 0.85, 'squeeze', 0.24);                      // through the skin, into the muscle
beat(L(13) + 0.1, 1.2, 0.2); [0.55, 0.8, 1.05].forEach(k => a(S(13, 1) + k, 'tick', 0.2)); a(S(13, 3) - 0.1, 'bump', 0.4); [0.1, 0.2, 0.32, 0.46, 0.62].forEach(k => a(S(13, 3) + k, 'pop', 0.2));   // the drug docks; the cell goes off
a(L(14) + 0.12, 'spool', 0.12, 0.7); a(S(14, 1) + 0.1, 'squeeze', 0.36); rec(S(14, 2) - 0.05, 'choke', 0.42, 0.2, 0.95, 1.0); clockT(S(14, 3) + 0.35, 1.3);   // the needle falls, the throat, the breath, minutes
a(L(15) + 0.3, 'clink', 0.22); a(S(15, 1) + 0.05, 'pop', 0.24); scribble(S(15, 2) + 0.15);
a(L(16) + 0.3, 'pop', 0.2); [0, 0.14, 0.28, 0.42].forEach(k => a(S(16, 1) + k, 'tick', 0.18)); a(S(16, 2) - 0.05, 'intake', 0.12, 0.6); a(S(16, 3) + 0.6, 'bump', 0.28); a(S(16, 4) + 0.05, 'sizzle', 0.2, 0.7);
[[0, 0.25], [1, 0], [2, 0], [2, 0.5]].forEach(k => a(S(17, k[0]) + k[1], 'pop', 0.26)); a(S(17, 3) + 0.05, 'bump', 0.4); beat(S(17, 3) + 0.05, 1.0, 0.26);
[0.05, 0.39, 0.73, 1.07].forEach(k => a(L(18) + k, 'paper', 0.28, 0.35)); a(S(18, 2) + 0.12, 'bump', 0.5);   // year after year; «no»
rec(L(19) + 0.2, 'pencil-scribble', 0.3, 0.75, 0.75, 1.0); a(S(19, 1) - 0.05, 'pop', 0.22); a(S(19, 2) + 0.12, 'pop', 0.2); a(S(19, 2) + 0.5, 'chime', 0.18);
a(S(20, 1) - 0.05, 'whoosh', 0.18); a(S(20, 1) + 0.1, 'pop', 0.24); a(S(20, 2) + 0.05, 'snip', 0.22); a(S(20, 3) + 0.05, 'pop', 0.24);
rec(S(21, 1) + 0.05, 'exhale', 0.34, 0.36, 0.95, 1.0); rec(S(21, 2) - 0.02, 'pour', 0.3, 0.2, 0.9, 1.0, 'fill', 0.2); rec(S(21, 3) + 0.0, 'pill', 0.42, 0, 1.0, 1.0, 'snip', 0.3); scribble(S(21, 4) + 0.45); scribble(S(21, 4) + 1.15); paper(S(21, 5) - 0.1);
rec(L(22) + 0.1, 'choke', 0.44, 1.6, 1.05, 1.0); beat(S(22, 1), 1.4, 0.26); rec(S(22, 2) - 0.1, 'siren', 0.2, 1.0, L(23) - S(22, 2) + 0.3, 1.0); [0.0, 0.17, 0.34].forEach(k => rec(S(22, 3) + k, 'dial', 0.24, 0.0 + k, 0.13, 1.0));   // 123
a(L(23) + 0.05, 'clink', 0.3); [0, 0.15].forEach(k => a(S(23, 1) + k, 'clink', 0.2)); a(S(23, 2) - 0.1, 'whoosh', 0.18); ding(S(23, 2) + 0.05); rec(S(23, 3) + 0.45, 'cow', 0.34, 0, 1.6, 1.0);
rec(L(24) + 0.02, 'wind-gust', 0.22, 0.25, 2.2, 1.0, 'wind', 0.16); beat(S(24, 2) - 0.5, 0.9, 0.22); a(S(24, 2) + 0.25, 'bump', 0.42); for (let k = 0; k < 9; k++) a(S(24, 3) + 0.45 + k * 0.2, 'tick', 0.15); a(S(24, 4) + 0.02, 'bump', 0.5);
a(S(25, 1) + 0.25, 'pop', 0.24); a(S(25, 1) + 0.42, 'bump', 0.22); paper(S(25, 2) + 0.0); a(S(25, 3) + 0.1, 'chime', 0.18);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; real clips missing (stand-ins used): ' + (['alarm', 'fire', 'horse', 'cow', 'siren', 'dial', 'choke', 'cough', 'heartbeat', 'exhale', 'pour', 'pill', 'squelch', 'wind-gust'].filter(n => !has(n)).join(', ') || 'none'));
