// «أول خطوة» sound cues (from the «اسكتش» starter):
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

// ── this episode: the sound of what moves on screen ──
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (.*?);\n/)[1]);
const S = (i, c) => T[i].start + (T[i].end - T[i].start) * CH[i][c || 0];   // when caption chunk c of line i starts
const gust = (t, g, d) => rec(t, 'wind-gust', g || 0.2, 0.25, d || 2.2, 1.0, 'wind', 0.18);
const clockT = (t, d) => rec(t, 'clock-ticking', 0.3, 0, d, 1.0, 'tick', 0.2);
const step = (t, g) => a(t, 'bump', g || 0.16), whoosh = (t, g) => a(t, 'whoosh', g || 0.2), pop = (t, g) => a(t, 'pop', g || 0.24);
whoosh(L(0) + 0.8, 0.16); [0.35, 1.0, 1.65].forEach(k => step(L(1) + k, 0.2)); whoosh(S(2, 1) - 0.1, 0.18); pop(S(2, 1) + 0.15, 0.3);            // the hook: onto the hands; little feet on the rug; the arrows go up
[0.1, 0.62, 1.12].forEach(k => step(S(4, 0) + k, 0.18)); a(S(4, 2), 'thud', 0.22); a(S(4, 2) + 0.18, 'tick', 0.2); a(S(4, 2) + 0.78, 'tick', 0.2);   // he walks in, all his weight on one leg
a(S(5, 0) + 0.3, 'creak', 0.1, 0.9);                                                 // the child wobbles
whoosh(S(6, 1) + 0.05, 0.26); pop(S(6, 1) + 0.12, 0.2);                              // the hands rise, the camera dives in
a(S(7, 0), 'hum', 0.1, 2.6); a(S(7, 1) + 0.1, 'creak', 0.18, 0.7); a(S(7, 1) + 0.15, 'tick', 0.2); a(S(7, 2) + 0.05, 'intake', 0.26); a(S(7, 2) + 0.3, 'tick', 0.2); a(S(7, 3) + 0.15, 'creak', 0.16, 0.8); a(S(7, 3) + 0.4, 'tick', 0.2);   // the blade turns, the ribs lift like a breath, the back arches
a(S(8, 0) + 0.05, 'charge', 0.12, 0.8); a(S(8, 0) + 0.2, 'tick', 0.2); a(S(8, 0) + 0.5, 'tick', 0.18); whoosh(S(8, 1), 0.16); a(S(8, 1) + 0.45, 'tick', 0.2); whoosh(S(8, 2) - 0.4, 0.22); a(S(8, 2) + 0.35, 'creak', 0.16, 0.7);   // the pull into the hands, the lean, down to the heel
[0.2, 0.7, 1.2, 1.7, 2.2].forEach(k => a(L(9) + k, 'clink', 0.07)); a(S(9, 2) + 0.42, 'fiber', 0.3); a(S(9, 2) + 0.76, 'clank', 0.14); a(S(9, 2) + 0.78, 'thud', 0.34);   // the wooden puppet walks; the strings go, it drops
a(S(10, 0) + 0.12, 'scrape', 0.26); whoosh(S(10, 1) + 0.1, 0.3); a(S(10, 1) + 0.3, 'fiber', 0.26); a(S(10, 1) + 0.85, 'fiber', 0.2); a(S(10, 2) + 0.4, 'tick', 0.2);   // he slips, the jerk, the band slides off the bone
pop(L(11) + 0.1, 0.24); pop(L(11) + 0.35, 0.22); paper(S(12, 0) + 0.25); ding(S(12, 1) + 0.2); a(S(12, 2) + 0.3, 'bump', 0.22);   // where? round the ribs ✓, the weight on his feet
whoosh(S(13, 0) + 0.3, 0.16); a(S(13, 1) + 0.05, 'tick', 0.22); ding(S(13, 1) + 0.45);                 // the hands come down to the shoulder line ✓
whoosh(S(14, 1), 0.14); a(S(14, 2) + 0.1, 'bump', 0.14);                            // the grip gets lighter, one hand
pop(S(15, 1) + 0.15, 0.26); a(L(16) + 0.1, 'creak', 0.2, 1.2); gust(L(16) + 0.4, 0.12, 2.4); whoosh(S(16, 3) - 0.05, 0.16); a(S(16, 3) + 0.3, 'tick', 0.18);   // «?»; the tightrope; the hands come down
pop(S(17, 1) + 0.05, 0.26); [0.2, 0.75].forEach(k => step(S(18, 0) + k, 0.16)); a(S(18, 1), 'tick', 0.2); whoosh(S(18, 2) - 0.1, 0.22); step(S(18, 2) + 0.45, 0.2); step(S(18, 3) + 0.2, 0.2);   // along the sofa; inside: leg to leg
[0.15, 0.6, 1.05, 1.5].forEach(k => step(L(19) + k, 0.14)); a(L(19) + 0.75, 'tick', 0.18); a(L(19) + 1.05, 'tick', 0.18); paper(S(19, 1) + 0.1); scribble(S(19, 1) + 0.55); ding(S(19, 2) + 0.05);   // crawling; crossed out; fine ✓
a(S(20, 0) + 0.2, 'windmill', 0.1, 1.6); a(S(20, 2), 'clank', 0.24); a(S(20, 2) + 0.02, 'bump', 0.34); whoosh(S(20, 3), 0.14); gust(S(20, 4), 0.14, 1.6); a(S(20, 4) + 0.32, 'clank', 0.22); ding(S(20, 4) + 0.95);   // the walker ✗, the flag, banned, 2004
whoosh(L(21) + 0.1, 0.22); pop(S(21, 1) + 0.15, 0.3); whoosh(L(22) + 0.1, 0.18); pop(S(22, 1) + 0.05, 0.3);        // the link hook; back; «when?»
paper(S(23, 0) + 0.1); pop(S(23, 0) + 0.15, 0.2); [0.2, 0.62, 1.05].forEach(k => a(S(23, 2) + k, 'tick', 0.18)); a(S(23, 3) + 0.1, 'bump', 0.22); a(S(23, 4) + 0.2, 'chime', 0.16);   // the calendar, tiptoes, sat down, the doctor
[1, 2, 3].forEach(k => { paper(S(24, k) - 0.1); scribble(S(24, k) + 0.12); });       // the three rows ✓
[0, 0.45, 0.9, 1.35, 1.8, 2.25, 2.7, 3.15, 3.6].forEach(k => step(L(25) + 0.2 + k, 0.13)); [0, .15, .3, .45, .6, .75, .9, 1.05, 1.2].forEach(k => a(S(25, 1) + 0.1 + k, 'tick', 0.12)); ding(S(25, 1) + 1.35); a(S(25, 3) + 0.32, 'thud', 0.34); pop(S(25, 3) + 0.38, 0.24);   // the steps, the counter, the fall

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
