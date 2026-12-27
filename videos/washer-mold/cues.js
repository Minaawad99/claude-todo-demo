// «جلدة الغسالة» sound cues (from the «اسكتش» starter):
//   node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/washer-mold-mix.wav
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

// ── this episode: the sound of what moves on screen (recorded clips from the shared kits, the rest synthesized: refs/SOURCES.md) ──
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (.*?);\n/)[1]);
const S = (i, c) => T[i].start + (T[i].end - T[i].start) * CH[i][c || 0];   // when caption chunk c of line i starts
const wet = (t, d, g) => rec(t, 'squelch', g || 0.28, 0, d || 0.8, 1.0, 'squeeze', 0.24);
const shut = (t, g) => { a(t, 'clank', (g || 0.34)); a(t + 0.02, 'thud', (g || 0.34) * 0.9); a(t + 0.09, 'snip', 0.2); };   // a washer door: the hollow knock, then the latch
const spin = (t, d, g) => { a(t, 'motor', g || 0.14, d); a(t + 0.1, 'slosh', (g || 0.14) * 1.5, Math.min(1.2, d)); };
const wipes = (t, n) => { for (let k = 0; k < n; k++) a(t + k * 0.46, 'wipe', 0.26); };
// the hook: the door swings to and latches; the lip is pulled open; germs on their clothes; the ward
a(L(0) + 0.12, 'whoosh', 0.24, 0.9); shut(L(0) + 1.02, 0.42);
wet(L(1) + 0.02, 0.9, 0.36); a(L(1) + 0.3, 'squeeze', 0.2); a(L(1) + 1.42, 'whoosh', 0.2); [1.6, 1.72, 1.84, 1.96, 2.08].forEach(k => a(L(1) + k, 'tick', 0.18)); a(L(1) + 1.9, 'whoosh', 0.18); a(L(1) + 2.3, 'pop', 0.26);
[0.08, 0.62].forEach(k => a(L(2) + k, 'monitor', 0.2)); a(L(2) + 1.05, 'pop', 0.28); a(L(2) + 1.95, 'whoosh', 0.22); a(L(2) + 2.4, 'pop', 0.24); [2.9, 3.44].forEach(k => a(L(2) + k, 'monitor', 0.2)); a(L(2) + 3.72, 'bump', 0.44);
a(L(4) + 0.75, 'whoosh', 0.22, 1.2); shut(L(4) + 2.28, 0.38);                                                  // she shuts it
a(L(5) + 0.35, 'tick', 0.2); a(L(5) + 0.45, 'tick', 0.2); rec(S(5, 1) + 0.05, 'pour', 0.34, 0.2, 1.05, 1.0, 'fill', 0.26); scribble(S(5, 1) + 0.4);   // the seal; without it, a flood
a(S(6, 1) - 0.22, 'whoosh', 0.2); a(S(6, 1) + 0.1, 'creak', 0.12, 0.8); a(S(6, 2) - 0.02, 'motor', 0.26, L(7) - S(6, 2)); [0.05, 0.4, 0.75, 1.1].forEach(k => a(S(6, 2) + k, 'bump', 0.18));   // the bellows; the drum shakes
a(S(7, 1) - 0.02, 'fill', 0.26, 1.0); a(S(7, 1) + 0.6, 'tick', 0.2); [0.15, 0.55].forEach(k => a(S(7, 2) + k, 'drip', 0.3)); wet(S(7, 3) - 0.02, 0.8, 0.3); a(S(7, 3) + 0.6, 'tick', 0.2);
a(L(8) + 0.15, 'whoosh', 0.22, 0.8); shut(L(8) + 0.93, 0.4);
a(L(9) + 0.05, 'steam', 0.16, 1.5); a(S(9, 1) + 0.2, 'drip', 0.26); a(S(9, 2) + 0.02, 'pop', 0.3); a(S(9, 3) - 0.12, 'whoosh', 0.18); a(S(9, 3) + 0.25, 'bump', 0.26);   // vapour; the lunch box; the bag
[0.2, 0.9].forEach(k => a(L(10) + k, 'drip', 0.26)); wet(S(10, 1) + 0.0, 0.9, 0.24); wet(S(10, 2) + 0.02, 0.9, 0.34); a(S(10, 4) - 0.08, 'whoosh', 0.2); a(S(10, 4) + 0.35, 'pop', 0.26);
a(L(11) + 0.05, 'whoosh', 0.24); a(L(11) + 0.45, 'pop', 0.2); a(L(11) + 1.45, 'pop', 0.32); a(L(12) + 0.05, 'whoosh', 0.2);   // the link line; back
a(S(12, 1) + 0.2, 'pop', 0.3);
[0.1, 0.24].forEach(k => a(L(13) + k, 'clink', 0.24)); a(S(13, 1) + 0.1, 'tick', 0.22); [0, 0.14, 0.28, 0.42, 0.56].forEach(k => a(S(13, 2) + k, 'tick', 0.16)); ding(S(13, 2) + 0.36);   // the two plates: a few colonies
a(L(14) + 0.1, 'tick', 0.22); a(S(14, 1) + 0.1, 'drip', 0.28); for (let k = 0; k < 12; k++) a(S(14, 2) - 0.05 + k * 0.07, 'tick', 0.12 + k * 0.012); a(S(14, 2) + 0.82, 'bump', 0.5); ding(S(14, 2) + 0.8);
a(S(15, 1) - 0.2, 'whoosh', 0.2); a(S(15, 1) + 0.05, 'pop', 0.24); for (let k = 0; k < 10; k++) a(S(15, 2) + 0.1 + k * 0.13, 'tick', 0.15); a(S(15, 3) + 0.0, 'bump', 0.4);
a(L(16) + 0.62, 'intake', 0.18, 0.5); a(S(16, 1) + 0.05, 'pop', 0.24); a(L(16) + 2.5, 'intake', 0.2, 0.6); rec(L(16) + 3.4, 'exhale', 0.22, 0.36, 0.7, 1.0);   // he smells the towel, twice, and pulls back
rec(L(17) + 0.62, 'cough', 0.34, 0.85, 0.75, 1.0); a(L(17) + 0.27, 'pop', 0.2);
a(L(18) + 0.05, 'pop', 0.24); a(L(18) + 0.2, 'clink', 0.26); a(L(18) + 0.5, 'clink', 0.26); wet(S(18, 2) - 0.05, 0.9, 0.3); spin(S(18, 3) + 0.0, 0.9, 0.16); a(S(18, 4) - 0.1, 'whoosh', 0.18); scribble(S(18, 4) + 0.25);
a(L(19) + 0.18, 'clink', 0.3); a(S(19, 1) + 0.13, 'clink', 0.3); a(S(19, 3) + 0.1, 'bump', 0.52); a(S(19, 4) - 0.02, 'fizz', 0.26, 1.4); a(S(19, 5) + 0.0, 'bump', 0.4); a(S(19, 5) + 0.05, 'beep', 0.2);   // no; the gas; the warning
wipes(L(20) + 0.6, 4); a(S(20, 2) + 0.05, 'creak', 0.1, 0.6); rec(S(20, 2) + 0.3, 'wind-gust', 0.16, 0.25, 0.9, 1.0, 'wind', 0.12); a(S(20, 2) + 0.55, 'pop', 0.24); paper(S(20, 3) + 0.02); spin(S(20, 4), 1.4, 0.16); ding(S(20, 5) + 0.05);
[0.2, 0.42].forEach(k => a(L(21) + k, 'bump', 0.16)); a(S(21, 1) + 0.12, 'clank', 0.3); a(S(21, 1) + 0.2, 'snip', 0.26); a(S(21, 2) + 0.3, 'pop', 0.26); a(S(21, 3) - 0.05, 'whoosh', 0.2, 0.5); shut(S(21, 3) + 0.48, 0.46);
spin(L(22) + 0.05, 2.4, 0.15); ding(S(22, 1) + 0.05); a(S(22, 2) - 0.05, 'whoosh', 0.18); a(S(22, 3) + 0.0, 'tick', 0.24);
wipes(L(23) + 0.1, 3); [0.05, 0.6].forEach(k => a(S(23, 2) + k, 'monitor', 0.16)); a(S(23, 3) + 0.2, 'chime', 0.24);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; real clips missing (stand-ins used): ' + (['alarm', 'fire', 'horse', 'cow', 'siren', 'dial', 'choke', 'cough', 'heartbeat', 'exhale', 'pour', 'pill', 'squelch', 'wind-gust'].filter(n => !has(n)).join(', ') || 'none'));
