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

// ── this episode: one or two sounds per line, matched to what moves ──
// chunk start times (the shots start on caption chunks), from the built page
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0].replace(/^window\.CHUNKS = /, '').replace(/;$/, ''));
const C = (i, j) => T[i].start + (T[i].end - T[i].start) * CH[i][j];
const fly = t => a(t, 'whoosh', 0.1, 1.6);                   // the camera flies in or out
const pop = (t, g) => a(t, 'pop', g || 0.3);
const MUSIC = null;   // no music in this episode (the user's rule)
const sw = (t, g) => a(t, 'whoosh', g || 0.1, 0.7);          // a photo laid down / dissolving into the drawing
const drip = (t, g) => a(t, 'drip', g || 0.18);              // hormone drops, the egg
const fizz = (t, d, g) => a(t, 'fizz', g || 0.06, d);        // the hormone seeping out
// 0–2 · hook card: the finger presses the arm, the match, the calendar
pop(L(0) + 0.6, 0.25); a(L(1) + 0.3, 'tick', 0.2); paper(L(1) + 0.4); paper(L(2) + 0.05); ding(L(2) + 0.5);
// 4–6 · the real implant photo, it turns into the drawing, measured, cut open
paper(L(4) + 0.05); pop(L(4) + 0.6, 0.3); sw(L(5) + 0.9); lab(5, C(5, 1) - L(5) + 0.2); ding(C(5, 1) + 0.6); fly(C(5, 2)); lab(5, C(5, 2) - L(5) + 1.6);
fly(L(6)); fizz(L(6) + 0.6, 1.4); lab(6, C(6, 1) - L(6) + 0.1); pop(C(6, 3) + 0.3, 0.3);
// 7–9 · her question; the numbing shot; the applicator photo → drawing; the needle under the skin; no cut, no stitch, a minute
pop(L(7) + 0.2, 0.3); a(L(8) + 0.6, 'tick', 0.2); pop(C(8, 1) + 0.1, 0.25); scribble(C(8, 2) + 0.6); paper(C(8, 3) + 0.05); sw(C(8, 3) + 1.0);
paper(C(8, 4) + 0.05); sw(C(8, 4) + 1.0); a(C(8, 4) + 1.0, 'wipe', 0.14); a(C(8, 5) + 0.1, 'wipe', 0.12);
scribble(L(9) + 0.4); scribble(C(9, 1) + 0.4); a(C(9, 2) + 0.1, 'tick', 0.18); a(C(9, 2) + 0.4, 'tick', 0.18); ding(C(9, 2) + 0.5);
// 10–12 · the hormone seeps out into the blood; the air freshener; the months
pop(L(10) + 0.3, 0.3); fizz(L(11) + 0.2, 2.0); fly(C(11, 1)); drip(C(11, 3) + 0.4); drip(C(11, 3) + 0.9, 0.12);
pop(L(12) + 0.15, 0.3); a(L(12) + 0.4, 'steam', 0.05, 1.4); for (let k = 0; k < 3; k++) pop(C(12, 2) + k * 0.18, 0.2);
// 13–15 · the brain photo → drawing, the signal stops; the ovary; the womb, the mucus, the sperm stuck
paper(L(13) + 0.05); sw(L(13) + 1.0); lab(13, C(13, 1) - L(13) + 0.4); fly(C(13, 2)); scribble(C(13, 3) + 0.5);
paper(L(14) + 0.05); sw(L(14) + 1.0); scribble(L(14) + 1.5);
paper(L(15) + 0.05); sw(L(15) + 1.0); fly(C(15, 1)); a(C(15, 2) + 0.1, 'slosh', 0.06, 1.0); pop(C(15, 2) + 0.4, 0.25); scribble(C(15, 4) + 0.2);
// 16–19 · the pill vs the implant; the bio pill; the forgotten pill; 2,000 women and the one
pop(L(16) + 0.3, 0.3); pop(L(17) + 0.2, 0.35); pop(C(18, 1) + 0.3, 0.3); scribble(C(18, 2) + 0.5); pop(C(18, 3) + 0.1, 0.2);
for (let k = 0; k < 8; k++) a(L(19) + k * 0.2, 'tick', 0.12); ding(C(19, 2) + 0.1); fly(C(19, 3));
// 20–22 · the medicine bottle dims the implant; the doctor; the calendar; the worried face and «لأ»
pop(L(20) + 0.2, 0.3); a(C(20, 1) + 0.1, 'whoosh', 0.08, 0.9); pop(C(20, 2) + 0.05, 0.2); pop(C(20, 3) + 0.3, 0.25);
paper(L(21) + 0.05); pop(C(21, 1) + 0.2, 0.25); pop(C(21, 2) + 0.05, 0.2); pop(C(21, 3) + 0.05, 0.2); drip(C(21, 4) + 0.1, 0.12); drip(C(21, 4) + 0.4, 0.1);
pop(L(22) + 0.05, 0.25); pop(C(22, 1) + 0.15, 0.25); scribble(C(22, 3) + 0.05);
// 23–25 · the real removal photo; the hormone line falls; the egg comes back; the recap; the bars
paper(L(23) + 0.05); a(C(23, 1) + 0.2, 'whoosh', 0.08, 1.2); pop(C(23, 2) + 0.2, 0.25); drip(C(23, 3) + 1.0); scribble(C(23, 4) + 0.4);
for (let k = 1; k < 5; k++) pop(C(24, k) + 0.05, 0.25);
pop(L(25) + 0.3, 0.25); a(C(25, 1) + 0.05, 'charge', 0.06, 1.2); ding(C(25, 1) + 1.2); scribble(C(25, 2) + 0.3);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
