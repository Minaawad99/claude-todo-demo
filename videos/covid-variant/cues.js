// «متحور كورونا الجديد» sound cues (from the «اسكتش» starter):
//   node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/covid-variant-mix.wav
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
// real recordings from the shared kits (refs/SOURCES.md); a nose-blow has no recording yet, so breath through the nose stands in
const cough = (t, g, n) => rec(t, 'cough', g, n === 2 ? 3.02 : 0.88, n === 2 ? 0.95 : n === 3 ? 1.32 : 0.66, 0.9, 'bump', 0.2);
const blow = (t, g) => has('nose-blow') ? rec(t, 'nose-blow', g, 0, 1.2, 0.8) : (a(t, 'intake', g * 0.45, 0.35), a(t + 0.32, 'steam', g * 0.5, 0.75));
const breath = (t, g) => rec(t, 'exhale', g, 0.36, 0.9, 1.0, 'intake', 0.2);
const heart = (t, g) => rec(t, 'heartbeat', g, 0, 1.0, 1.0, 'thud', 0.3);
const whoosh = (t, g, d) => a(t, 'whoosh', g || 0.18, d), pop = (t, g) => a(t, 'pop', g || 0.28), knock = (t, g) => { a(t, 'bump', g); a(t + 0.01, 'thud', g * 0.5); };
// the hook: the virus over the world, a cough into the tissue, the runny nose, the ache, the doctor
rec(0.02, 'space-drone', 0.2, 0.3, 2.4, 1.0, 'hum', 0.14); whoosh(0.5, 0.26, 0.9); [1.15, 1.4, 1.62, 1.82, 2.0].forEach(k => a(k, 'tick', 0.16));
whoosh(L(1) - 0.05, 0.22, 0.3); cough(L(1) + 0.3, 0.62); cough(L(1) + 0.98, 0.3, 2); a(3.62, 'drip', 0.3);
whoosh(4.2, 0.2, 0.3); blow(4.42, 0.4); heart(4.5, 0.36); pop(5.42, 0.34); pop(5.28, 0.2);
whoosh(L(2) - 0.05, 0.22, 0.3); pop(L(2) + 0.5, 0.3); pop(L(2) + 0.72, 0.22); a(L(2) + 1.1, 'thud', 0.18);
// not seen in Egypt; no evidence it is worse
pop(S(4, 1) + 0.05, 0.22); whoosh(S(4, 2) - 0.2, 0.18, 0.8); ding(S(4, 2) + 0.1); whoosh(S(4, 3) - 0.05, 0.18); a(S(4, 3) + 0.42, 'thud', 0.4); scribble(S(4, 3) + 0.45); pop(S(4, 4) + 0.1, 0.24);
// a ball with spikes; the key and the lock; the spike finds the cell
pop(L(5) + 0.3, 0.3); pop(L(6) + 0.35, 0.24); pop(L(6) + 0.85, 0.24);
a(S(6, 1) + 0.12, 'clank', 0.16); a(S(6, 1) + 0.3, 'snip', 0.26); a(S(6, 1) + 0.55, 'gear', 0.16, 0.4); whoosh(S(6, 1) + 0.42, 0.16, 0.7); pop(S(6, 1) + 0.8); pop(S(6, 2) - 0.1, 0.2);
whoosh(S(6, 2) + 0.25, 0.18, 0.9); if (has('squelch')) rec(S(6, 2) + 1.0, 'squelch', 0.34, 0, 0.5, 1.0); a(S(6, 2) + 1.15, 'snip', 0.3);
// copying; a tooth of the key changes; twenty-four changes; a tighter grip
pop(L(7) + 0.12, 0.26); pop(L(7) + 0.3, 0.26); whoosh(S(7, 1) - 0.2, 0.18, 0.8); a(S(7, 1) + 0.6, 'zap', 0.16, 0.3); a(S(7, 1) + 0.75, 'snip', 0.34); pop(S(7, 1) + 1.0, 0.26);
for (let k = 0; k < 24; k++) a(S(8, 1) - 0.16 + 1.25 * Math.pow(k / 23, 0.85), 'tick', 0.1 + k * 0.004); ding(S(8, 1) + 1.15);
whoosh(S(8, 2) + 0.15, 0.2, 0.9); if (has('squelch')) rec(S(8, 2) + 0.72, 'squelch', 0.36, 0, 0.6, 1.0); a(S(8, 2) + 0.75, 'bump', 0.34); a(S(8, 2) + 1.3, 'creak', 0.12, 0.5);
// the guard: an antibody; the blood tube; they close in
a(L(9) + 0.12, 'chime', 0.22); pop(S(9, 0) + 0.65, 0.24); a(S(9, 1) + 0.1, 'clink', 0.22); a(S(9, 1) + 0.4, 'slosh', 0.16, 0.5); whoosh(S(9, 2) - 0.1, 0.2, 1.0); for (let k = 0; k < 7; k++) a(S(9, 2) + 0.45 + k * 0.1, 'pop', 0.13); a(S(9, 3) + 0.02, 'thud', 0.34); ding(S(9, 3) + 0.12);
// the link line; back to the cough
whoosh(L(10) + 0.05, 0.24); pop(L(10) + 0.45, 0.2); pop(L(10) + 1.45, 0.32); whoosh(L(11) + 0.05, 0.2); cough(L(11) + 0.24, 0.42); cough(S(11, 1) + 0.38, 0.32, 2); pop(S(11, 2) - 0.02, 0.32);
// a hundred samples: the caps flip colour in rows
for (let k = 0; k < 6; k++) a(L(12) + 0.1 + k * 0.09, 'clink', 0.1); [2, 3].forEach(c => { for (let k = 0; k < 14; k++) a(S(12, c) + k * 0.066, 'tick', 0.17); pop(S(12, c) + 0.05, 0.24); }); whoosh(S(12, 4) - 0.1, 0.18, 0.8); a(S(12, 4) + 0.12, 'pop', 0.34); a(S(12, 4) + 0.28, 'pop', 0.34); ding(S(12, 4) + 0.4);
// the doctor listens; what makes the cough and the fever
heart(L(13) + 0.12, 0.42); [0.1, 0.28, 0.46].forEach(k => pop(L(13) + k, 0.18)); pop(S(13, 1) + 0.12, 0.3);
cough(L(14) + 0.32, 0.3); for (let k = 0; k < 6; k++) a(L(14) + 0.5 + k * 0.1, 'tick', 0.12); whoosh(S(14, 1) - 0.1, 0.16, 0.8); a(S(14, 1) + 0.2, 'steam', 0.12, 1.0); a(S(14, 2) + 0.05, 'bump', 0.32); a(S(14, 2) + 0.42, 'slosh', 0.18, 0.5); a(S(14, 2) + 0.7, 'thud', 0.26);
// the fight behind the door; he listens; the test opens it
[0.15, 0.42, 0.62, 0.98].forEach((k, i) => knock(L(15) + k, [0.42, 0.34, 0.46, 0.4][i])); knock(S(15, 1) + 0.12, 0.3); knock(S(15, 1) + 0.38, 0.24); breath(S(15, 2) - 0.1, 0.16); knock(S(15, 2) + 0.3, 0.22); pop(S(15, 2) + 0.42, 0.28);
a(L(16) + 0.08, 'snip', 0.3); a(L(16) + 0.12, 'creak', 0.3, 0.7); whoosh(L(16) + 0.35, 0.18, 0.5);
whoosh(S(16, 1) + 0.1, 0.14, 0.8); pop(S(16, 1) + 0.15, 0.22); a(S(16, 2) - 0.1, 'snip', 0.14); a(S(16, 2) + 0.12, 'beep', 0.16); ding(S(16, 2) + 0.4);
// he smells his coffee: so it is not corona? no
breath(L(17) + 0.2, 0.34); pop(S(17, 1) + 0.08, 0.24); a(S(17, 3) + 0.0, 'thud', 0.42); scribble(S(17, 3) + 0.05);
pop(L(18) + 0.2, 0.22); pop(S(18, 1) + 0.05, 0.26); whoosh(S(18, 1) + 0.2, 0.16); for (let k = 0; k < 6; k++) a(S(18, 2) + 0.05 + k * 0.06, 'tick', 0.13); [0.5, 0.7, 0.9, 1.1].forEach(k => a(S(18, 2) + k, 'snip', 0.22)); ding(S(18, 2) + 1.2); whoosh(S(18, 3) - 0.1, 0.14, 0.8);
// round the world; before you feel a thing
rec(L(19) + 0.05, 'space-drone', 0.14, 0.3, 1.5, 1.0, 'hum', 0.1); whoosh(L(19) + 0.25, 0.2, 0.9); [0.5, 0.68, 0.86, 1.04].forEach(k => a(L(19) + k, 'tick', 0.15));
breath(S(19, 1) + 0.15, 0.24); whoosh(S(19, 1) + 0.35, 0.13, 0.9); pop(S(19, 2) + 0.05, 0.28);
// what to do: home, a mask, no antibiotic
blow(L(20) + 0.25, 0.36); heart(S(20, 1) - 0.1, 0.28); [2, 3, 4].forEach(k => { paper(S(20, k)); }); ding(S(20, 2) + 0.4); ding(S(20, 3) + 0.45); a(S(20, 4) + 0.38, 'thud', 0.34); scribble(S(20, 4) + 0.42);
paper(L(21)); paper(S(21, 1)); a(S(21, 1) + 0.25, 'beep', 0.16); heart(S(21, 1) + 0.75, 0.3); paper(S(21, 2)); a(S(21, 2) + 0.3, 'notify', 0.2); pop(S(21, 3) + 0.05, 0.28);
// danger signs: breath, chest, confusion; the ambulance
breath(L(22) + 0.02, 0.4); breath(L(22) + 0.52, 0.32); paper(S(22, 1)); heart(S(22, 1) + 0.15, 0.5); heart(S(22, 2) - 0.02, 0.42); paper(S(22, 3)); whoosh(S(22, 3) + 0.2, 0.16, 0.5); rec(S(22, 4) - 0.05, 'siren', 0.2, 0.7, 1.75, 0.8); a(S(22, 4) + 0.35, 'idle', 0.16, 0.9);
// the odd fact: an old photo, the four old ones, the cow
whoosh(L(23) + 0.05, 0.16); a(L(23) + 0.35, 'chime', 0.2); pop(S(23, 1) + 0.3, 0.24); whoosh(S(23, 2) - 0.1, 0.14, 0.8);
[0.12, 0.3, 0.48, 0.66].forEach(k => pop(L(24) + k, 0.26)); for (let k = 0; k < 9; k++) a(S(24, 2) + 0.12 + k * 0.1, 'tick', 0.14); ding(S(24, 2) + 1.08);
rec(L(25) + 0.1, 'cow', 0.42, 0, 1.6, 0.8); whoosh(S(25, 2) + 0.05, 0.24, 0.8); pop(S(25, 2) + 1.0, 0.3); paper(S(25, 3) - 0.1); a(S(25, 3) + 0.1, 'tick', 0.24);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; real clips missing (stand-ins used): ' + (['alarm', 'fire', 'horse', 'cow', 'siren', 'dial', 'choke', 'cough', 'heartbeat', 'exhale', 'pour', 'pill', 'squelch', 'wind-gust'].filter(n => !has(n)).join(', ') || 'none'));
