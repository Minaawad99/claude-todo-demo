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
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0].replace(/^window\.CHUNKS = /, '').replace(/;$/, ''));
const C = (i, j) => T[i].start + (T[i].end - T[i].start) * CH[i][j];
const fly = t => a(t, 'whoosh', 0.1, 1.6), pop = (t, g) => a(t, 'pop', g || 0.3), thud = (t, g) => a(t, 'thud', g || 0.3);
const tight = (t, g) => a(t, 'creak', g || 0.07, 1.2);                                     // a muscle pulled tight (low, under the voice)
const tick = (t, d) => rec(t, 'clock-ticking', 0.22, 0, d, 1.0, 'tick', 0.14);
// 0–2 · hook: «اوعى!» pops, the bag lands on one shoulder, the column bends, three pains
pop(L(0) + 0.12, 0.35); thud(L(0) + 1.4); tight(L(1) + 0.2); pop(L(1) + 1.0, 0.3); [0.6, 1.4, 2.6].forEach(d => pop(L(2) + d, 0.25)); paper(L(2) + 0.1);
// 4–5 · the rule chip, the plumb line; both sides work the same ✓
paper(C(4, 1)); a(C(4, 3) + 0.15, 'drop', 0.25); fly(L(5)); ding(C(5, 2) + 0.1); fly(C(5, 3)); scribble(C(5, 3) + 0.6);
// 6–7 · the bag in the air, it comes down; the back leans; the bucket
pop(L(6) + 0.1); a(C(6, 2), 'whoosh', 0.14, 1.0); thud(L(7) + 1.3, 0.35); lab(7, C(7, 2) - L(7) + 0.1); a(C(7, 3) + 0.2, 'slosh', 0.2); a(C(7, 4), 'whoosh', 0.12, 0.6);
// 8–9 · fly to the shoulder, it rises; the magnifier
fly(C(8, 1)); pop(C(8, 2) + 0.2); pop(L(9) + 0.2, 0.3);
// 10–11 · onto the trapezius: tight, named, all day (a clock); back out, the question mark
fly(L(10)); tight(C(10, 1)); lab(10, C(10, 1) - L(10) + 0.2); tick(C(10, 3), Math.min(2.5, L(11) - C(10, 3))); fly(L(11)); pop(C(11, 1) + 0.2, 0.35);
// 12–13 · the bio line: blur, the phone, the taps; back to the bag
paper(L(12) + 0.3); for (let k = 0; L(12) + 1.8 + k * 1.2 < L(13); k++) a(L(12) + 1.8 + k * 1.2, 'tick', 0.25); a(L(13), 'whoosh', 0.12, 0.6);
// 14 · the LEFT muscles do the work
lab(14, 0.2); fly(C(14, 1)); tight(C(14, 2)); ding(C(14, 2) + 0.2);
// 15 · heavier, longer: the clock; the three pains by evening
fly(L(15)); pop(L(15) + 0.4); tick(C(15, 1), 2.2); [4, 5, 6].forEach(j => pop(C(15, j) + 0.05, 0.28));
// 16–18 · the fix: two straps, ½ + ½, straight ✓; the shopping bags; tight straps, the scale, 10%
pop(L(16) + 0.1); thud(C(16, 1) + 0.6, 0.25); pop(C(16, 2) + 0.05); pop(C(16, 2) + 0.35); scribble(C(16, 3) + 0.5);
scribble(L(17) + 0.2); a(L(17) + 0.6, 'whoosh', 0.08, 0.6); scribble(C(17, 1));
a(L(18) + 0.2, 'snip', 0.2); a(L(18) + 0.5, 'snip', 0.2); lab(18, C(18, 1) - L(18) + 0.1); thud(C(18, 2) + 0.1, 0.2); ding(C(18, 3) + 0.1);
// 19–20 · the myth ✗; the bag off, straight ✓; a week of pain
fly(C(19, 1)); pop(C(19, 1) + 0.3); scribble(C(19, 3)); thud(L(20) + 0.9, 0.2); scribble(L(20) + 1.6);
for (let k = 0; k < 6; k++) paper(C(20, 2) + k * 0.33); a(C(20, 4) + 0.1, 'creak', 0.06, 1.2);
// 21 · the recap, one step per chunk
[1, 2, 3, 4].forEach(j => pop(C(21, j) + 0.05, 0.3));
// 22 · high and tight ✓, hanging low ✗, the pull
scribble(L(22) + 0.4); a(C(22, 1), 'whoosh', 0.1, 0.6); fly(C(22, 2)); a(C(22, 2) + 0.6, 'creak', 0.07, 1.0); scribble(C(22, 4) + 0.2);
// 23 · the doctor at the X-ray
paper(L(23) + 0.05); a(L(23) + 0.4, 'hum', 0.06, 1.4);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
