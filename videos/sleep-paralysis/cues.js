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
// caption-chunk start times (the shots change on them), read from the built scenes.js
const CHUNKS = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0].replace(/^window\.CHUNKS = /, '').replace(/;$/, ''));
const CT = (i, k) => T[i].start + (T[i].end - T[i].start) * (CHUNKS[i][k] || 0);
const pop = (t, g) => a(t, 'pop', g || 0.3);
// the hook (lines 0–2): the user's own Pixabay recordings (refs/SOURCES.md). The horror bed builds under the voice, the
// heartbeat starts when he can't move, knocks as the figure walks, the impact as it sits on his chest; at «إيه الحكاية؟»
// a record scratch cuts the scene and every scary sound stops at once.
const CUT = L(PROMISE), SIT = L(2) + 1.05;
rec(0, 'horror-bed', 0.36, 3.0, CUT + 0.1, 0.25);
rec(L(1) - 0.05, 'heartbeat', 0.26, 0, CUT - L(1) + 0.15, 0.3);
rec(L(2), 'footsteps', 0.5, 3.7, SIT - L(2) + 0.2, 0.4);
rec(SIT - 0.3, 'horror-hit', 0.42, 0, Math.min(1.3, CUT - SIT + 0.38), 0.3);
rec(CUT - 0.19, 'cut', 0.42, 0, 1.6, 0);
// the explanation
pop(CT(4, 0) + 0.15); lab(5, 0.2); pop(CT(5, 1) + 0.1); a(CT(5, 2) + 0.3, 'charge', 0.22); lab(5, CT(5, 3) - L(5) + 0.6);
pop(CT(6, 2) + 0.9, 0.25); scribble(CT(6, 2) + 1.3);
a(L(7) + 0.45, 'clank', 0.35); a(L(7) + 0.6, 'thud', 0.25); scribble(CT(7, 1) + 0.5);
lab(8, 0.5); lab(8, CT(8, 1) - L(8) + 0.6); pop(CT(8, 2) + 0.1);
lab(9, 0.1); lab(9, CT(9, 1) - L(9) + 0.1); pop(CT(9, 2) + 0.2); pop(CT(9, 3) + 0.1, 0.35);
// the link-in-bio hook
a(L(10) - 0.05, 'whoosh', 0.3); paper(L(10) + 0.5); for (let k = 0; k < 3; k++) pop(L(10) + 1.4 + k * 1.1, 0.25); a(L(11) - 0.05, 'whoosh', 0.3);
a(CT(11, 1) + 0.15, 'thud', 0.3); pop(CT(11, 2) + 0.1);
rec(L(12), 'heartbeat', 0.22, 0, L(14) - L(12), 0.4); lab(12, 0.4);
lab(13, 0.4); a(CT(13, 1) + 0.3, 'hum', 0.12, 2.5);
pop(CT(14, 0) + 0.3); a(CT(14, 1) + 0.05, 'thud', 0.3); pop(CT(14, 2) + 0.3);
pop(L(15) + 0.1);
pop(CT(16, 0) + 0.2); scribble(CT(16, 0) + 0.7); pop(CT(16, 1) + 0.3); lab(16, CT(16, 2) - L(16) + 0.2);
pop(CT(17, 0) + 0.2); lab(17, CT(17, 1) - L(17) + 0.6); for (let k = 0; k < 3; k++) a(CT(17, 2) + 0.15 + k * 1.1, 'tick', 0.25);
a(L(18) + 0.2, 'charge', 0.2); a(CT(18, 1) + 0.1, 'chime', 0.22); scribble(CT(18, 2) + 0.8);
for (let k = 0; k < 6; k++) a(L(19) + 0.1 + k * 0.55, 'tick', 0.16); pop(CT(19, 1) + 0.1); lab(19, CT(19, 2) - L(19) + 0.4); a(CT(19, 3) + 0.5, 'chime', 0.22);
pop(L(20) + 0.2); pop(CT(20, 1) + 0.2); a(CT(20, 3) + 0.1, 'whoosh', 0.18); pop(CT(20, 3) + 0.6);
pop(L(21) + 0.2); lab(21, CT(21, 1) - L(21) + 0.2); a(CT(21, 2) + 0.2, 'hum', 0.12, 1.8);
a(L(22) + 0.1, 'whoosh', 0.18); pop(CT(22, 1) + 0.3); scribble(CT(22, 2) + 0.6);
pop(CT(23, 1) + 0.1, 0.35); scribble(CT(23, 2)); ding(CT(23, 2) + 0.3);
lab(24, 0.3); lab(24, 0.7); rec(CT(24, 1), 'clock-ticking', 0.3, 0, L(25) - CT(24, 1)); ding(CT(24, 2) + 1.5);
pop(L(25) + 0.1); [1, 2, 3].forEach(k => pop(CT(25, k), 0.3)); pop(CT(25, 1) + 0.9, 0.3);
for (let k = 0; k < 5; k++) { pop(CT(26, k)); scribble(CT(26, k) + 0.2); }
paper(L(27) + 0.1); ding(CT(27, 1) + 0.1); a(CT(27, 2) + 0.2, 'hum', 0.1, 2.0); pop(CT(27, 3) + 0.3);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
