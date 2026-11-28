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
// chunk start times (the shots start on caption chunks), from the built page
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0].replace(/^window\.CHUNKS = /, '').replace(/;$/, ''));
const C = (i, j) => T[i].start + (T[i].end - T[i].start) * CH[i][j];
const fly = t => a(t, 'whoosh', 0.1, 1.6);                   // the camera flies in or out
const pop = (t, g) => a(t, 'pop', g || 0.3);
const drip = (t, g) => a(t, 'drip', g || 0.25);              // a water drop
const water = (t, dur, g) => rec(t, 'water-rush', g || 0.1, 3, dur, 1.0, 'waves', 0.08);
// 0–2 · hook: bath foam, the inset, the raisin, «smooth»
water(L(0), 2.5, 0.08); pop(L(1) + 0.1, 0.35); pop(L(1) + 1.0, 0.25); lab(2, 0.1);
// 4–5 · the question, the sponge drinking, crossed; 1935
pop(L(4) + 0.3, 0.3); paper(C(4, 1)); drip(C(4, 1) + 0.4); scribble(L(5) + Math.max(0.3, D(5) - 1.2)); ding(C(5, 2) + 0.1);
// 6 · the doctor points, fly to the hand, the cut nerve, the smooth finger
pop(L(6) + 0.3, 0.25); fly(C(6, 1)); lab(6, C(6, 2) - L(6) + 0.1); lab(6, C(6, 3) - L(6) + 0.1);
// 7 · same water, same skin, not one wrinkle
fly(L(7)); water(L(7) + 0.2, 2, 0.08); pop(L(7) + 0.4, 0.3); pop(C(7, 1), 0.3); pop(C(7, 2) + 0.2, 0.3);
// 8 · not the water (✗) … the nerves (✓)
drip(L(8) + 0.2); scribble(C(8, 1) + 0.1); pop(C(8, 2) + 0.3, 0.3); scribble(C(8, 2) + 0.6);
// 9 · the cut, the clock, warm water, fly to the pores
pop(L(9) + 0.2, 0.3); rec(C(9, 1), 'clock-ticking', 0.2, 0, 1.6, 1.0, 'tick', 0.15); water(C(9, 2), 1.6, 0.08); fly(C(9, 3)); lab(9, C(9, 4) - L(9) + 0.1); drip(C(9, 4) + 0.3, 0.2);
// 10 · the nerve fires; fly out to the vessels; «shut!»
fly(L(10)); a(L(10) + 0.5, 'charge', 0.08, 0.8); lab(10, 1.2); fly(C(10, 2)); lab(10, C(10, 2) - L(10) + 0.8); paper(C(10, 3)); pop(C(10, 3) + 0.05, 0.35);
// 11 · the vessels squeeze, the tip shrinks
a(L(11) + 0.1, 'whoosh', 0.08, 1.2); lab(11, C(11, 1) - L(11) + 0.1); a(C(11, 3) + 0.1, 'whoosh', 0.1, 1.0);
// 12 · tied down, fold: the wrinkles
lab(12, 0.2); lab(12, C(12, 1) - L(12) + 0.1); fly(C(12, 2)); lab(12, C(12, 3) - L(12) + 0.1);
// 13 · the balloon lets air out
a(C(13, 1), 'steam', 0.12, 1.6); lab(13, C(13, 2) - L(13) + 0.1);
// 14–17 · why? the tyre; the bio pill; back to the tyre; the tread's channels
pop(L(14) + 0.3, 0.3); a(C(14, 2) + 0.1, 'whoosh', 0.12, 1.0); pop(L(15) + 0.25, 0.35);
water(L(16), 2.0, 0.1); fly(L(17)); paper(C(17, 1)); water(C(17, 1) + 0.2, 2.2, 0.09); scribble(C(17, 2) + 0.2); pop(C(17, 3), 0.3);
// 18 · the wrinkles drain like the tread
paper(L(18)); fly(C(18, 2)); drip(C(18, 2) + 0.7, 0.2); pop(C(18, 3) + 0.2, 0.3);
// 19–20 · the marble tests
ding(L(19) + 0.1); pop(C(19, 1) + 0.1, 0.25); for (let k = 0; k < 5; k++) pop(C(19, 2) + 0.3 + k * 0.4, 0.18); pop(C(19, 3), 0.25); for (let k = 0; k < 5; k++) pop(C(19, 3) + 0.3 + k * 0.4, 0.15);
paper(L(20) + 0.05); scribble(C(20, 1) + 0.2); a(C(20, 2) + 0.2, 'whoosh', 0.08, 1.0);
// 21–24 · hands and feet; the doctor's water test; «damage»? no; it goes away
pop(L(21) + 0.5, 0.25); pop(C(21, 2), 0.3); pop(C(21, 2) + 0.4, 0.3); water(L(22), 2.5, 0.09); pop(C(22, 2) + 0.3, 0.3); scribble(C(22, 2) + 0.8);
pop(L(23) + 0.4, 0.3); scribble(C(23, 2)); pop(L(24) + 0.1, 0.3); rec(L(24) + 1.0, 'clock-ticking', 0.18, 0, 1.8, 1.0, 'tick', 0.15);
// 25 · recap 1–4
fly(L(25)); for (let j = 1; j <= 4; j++) pop(C(25, j), 0.3);
// 26 · same pattern every time
pop(L(26) + 0.1, 0.3); pop(L(26) + 0.9, 0.3); ding(C(26, 1) + 0.2); pop(C(26, 2) + 0.1, 0.3);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC && process.argv.includes('--music')) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: true, cues: c }, null, 1));
console.log(c.length + ' cues');
