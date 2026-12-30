// «الشبورة على الطريق» sound cues (from the «اسكتش» starter):
//   node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/fog-driving-mix.wav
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
// the real recordings (refs/SOURCES.md); a crash is played whole so its first blow keeps its bite, and each car in the pile-up hits at its own pitch
const crash = (t, g, v) => { const n = 'car-crash' + (v ? '-' + v : ''); if (has(n)) rec(t, n, g * 2.1, 0, null, 0.6); else { a(t, 'crash', g); a(t, 'thud', g * 0.6); } };
const horn = (t, d, g) => rec(t, 'truck-horn', g * 1.7, 0, d, 0.6, 'horn', g * 0.5);
const skid = (t, d, g) => rec(t, 'tire-screech', g * 1.7, 0.12, d, 0.6, 'screech', g * 0.5);
const road = (t, d, g) => a(t, 'road', g || 0.13, d);
const blink = (t, n) => { for (let k = 0; k < n; k++) a(t + k * 0.349, 'tick', k % 2 ? 0.13 : 0.2); };      // the hazard relay, in step with the lamps
const push = t => { a(t, 'snip', 0.34); a(t + 0.02, 'tick', 0.3); };                                         // the stalk clicks over
// the hook: the road, the stalk, the white wall, his heartbeat, the lorry's horn, a siren far away
road(0, 2.9, 0.2); a(1.0, 'whoosh', 0.2, 0.35); push(1.72); a(2.0, 'whoosh', 0.3, 0.6); a(2.1, 'steam', 0.14, 0.8);
rec(L(1) + 0.02, 'heartbeat', 0.5, 0, 1.0, 1.0, 'thud', 0.3); a(3.98, 'whoosh', 0.2, 0.3); horn(4.02, 1.2, 0.55);
rec(L(2) + 0.1, 'siren', 0.13, 0.2, 3.4, 1.0); a(L(2) + 0.02, 'whoosh', 0.2, 0.4); a(8.04, 'bump', 0.34);
// what fog is; how it forms; the mirror; the drops
a(L(4) + 0.12, 'pop', 0.28); rec(S(4, 1) - 0.1, 'wind-gust', 0.26, 0.25, 1.4, 1.0, 'wind', 0.2);
a(L(5) + 0.1, 'steam', 0.12, 2.2); a(S(5, 2) - 0.12, 'whoosh', 0.18); a(S(5, 2) + 0.05, 'pop', 0.24); [-0.35, -0.08, 0.16, 0.34].forEach(k => a(S(5, 3) + k, 'drip', 0.28));
rec(L(6) + 0.28, 'exhale', 0.4, 0.36, 0.9, 1.0, 'intake', 0.2); a(S(6, 1) - 0.06, 'whoosh', 0.18); [0.1, 0.45, 0.9, 1.35].forEach(k => a(S(6, 1) + k, 'drip', 0.24));
// the high beam: the click, the drops, one drop, the white wall
push(L(7) + 0.76); a(L(8) + 0.2, 'whoosh', 0.22, 0.6); [0.35, 0.55, 0.75, 0.95].forEach(k => a(L(8) + k, 'tick', 0.16)); a(S(8, 1) + 0.1, 'laser', 0.12, 1.2); a(S(8, 2) - 0.04, 'whoosh', 0.3, 0.5); a(S(8, 2) + 0.05, 'steam', 0.14, 0.8);
rec(L(9) + 0.05, 'water-rush', 0.16, 3, 1.7, 1.0, 'steam', 0.14); a(L(9) + 0.3, 'snip', 0.26);
// the low beam: down on the road, less comes back
a(S(10, 1) - 0.08, 'whoosh', 0.2); a(S(10, 2) + 0.12, 'pop', 0.26); road(S(10, 3) - 0.1, 1.0, 0.16); ding(S(10, 3) + 0.05);
a(L(11) + 0.05, 'whoosh', 0.24); a(L(11) + 0.45, 'pop', 0.2); a(L(11) + 1.45, 'pop', 0.32); a(L(12) + 0.05, 'whoosh', 0.2);   // the link line; back
skid(S(12, 1) - 0.3, 0.62, 0.3); crash(S(12, 1) + 0.3, 0.36); crash(S(12, 2) + 0.25, 0.34, 'high'); crash(S(12, 2) + 0.55, 0.42, 'low');
// 80 metres to stop, 50 of sight, too late
a(L(13) - 0.1, 'rev', 0.2, 0.9); skid(S(13, 1) - 0.05, 1.3, 0.42); ding(S(13, 2) + 0.05);
a(L(14) + 0.15, 'whoosh', 0.18, 0.5); a(L(14) + 0.48, 'pop', 0.26); a(S(14, 1) - 0.1, 'whoosh', 0.2); rec(S(14, 1) + 0.1, 'heartbeat', 0.36, 0, 0.95, 1.0); skid(S(14, 2) + 0.02, 1.15, 0.45);
skid(L(15) + 0.1, 0.65, 0.28); crash(L(15) + 0.72, 0.38, 'high'); horn(S(15, 1) + 0.05, 0.85, 0.38); crash(S(15, 2) + 0.07, 0.5, 'low'); crash(S(15, 2) + 0.82, 0.24);
// glued to the red lamps
road(L(16) + 0.05, 4.2, 0.15); a(L(16) + 0.1, 'pop', 0.26); a(S(16, 1) - 0.08, 'whoosh', 0.18, 0.8); a(S(16, 3) + 0.27, 'pop', 0.3); skid(S(16, 3) + 0.62, 0.5, 0.28);
// stopping on the road: no
a(L(17) + 0.05, 'idle', 0.16, 1.6); blink(S(17, 1) + 0.05, 5); a(S(17, 2) + 0.05, 'bump', 0.52);
a(L(18) + 0.02, 'whoosh', 0.18); a(S(18, 1) + 0.05, 'bump', 0.3); a(S(18, 1) + 0.06, 'clank', 0.1); blink(S(18, 3) + 0.05, 4); a(S(18, 3) - 0.05, 'idle', 0.24, 1.6); horn(S(18, 4) - 0.12, 1.25, 0.55);
// the four rules
[0.05, 0.15, 0.25, 0.35].forEach(k => a(L(19) + k, 'tick', 0.18)); [1, 2, 3, 4].forEach(k => { a(S(19, k), 'pop', 0.32); paper(S(19, k) + 0.04); });
// off the road, wait for the sun
rec(L(20) + 0.02, 'wind-gust', 0.18, 0.25, 1.2, 1.0, 'wind', 0.14); road(S(20, 1), 1.7, 0.14); a(S(20, 2) + 0.35, 'tick', 0.2); a(S(20, 3) + 0.1, 'chime', 0.26);
// the glass; the simulator; clearing it
[0.25, 0.9].forEach(k => a(L(21) + k, 'drip', 0.22)); a(S(21, 1) - 0.1, 'whoosh', 0.18, 0.7); a(S(21, 1) + 0.6, 'bump', 0.24);
road(L(22) + 0.1, 7.2, 0.12); a(L(22) + 0.15, 'beep', 0.12); a(S(22, 1) - 0.1, 'whoosh', 0.2, 1.0); a(S(22, 3) - 0.05, 'whoosh', 0.16); a(S(22, 4) - 0.3, 'rev', 0.24, 1.7); ding(S(22, 4) + 0.82); rec(S(22, 5) + 0.0, 'heartbeat', 0.34, 0, 0.95, 1.0);
push(S(23, 1) + 0.16); a(S(23, 1) + 0.25, 'steam', 0.2, 1.6); ding(S(23, 2) + 0.35);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; real clips missing (stand-ins used): ' + (['alarm', 'fire', 'horse', 'cow', 'siren', 'dial', 'choke', 'cough', 'heartbeat', 'exhale', 'pour', 'pill', 'squelch', 'wind-gust'].filter(n => !has(n)).join(', ') || 'none'));
