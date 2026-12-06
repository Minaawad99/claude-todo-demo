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
// e.g. lab(5, 0.4)
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0].replace(/^window\.CHUNKS = /, '').replace(/;$/, ''));
const C = (i, j) => T[i].start + (T[i].end - T[i].start) * CH[i][j];
const fly = t => a(t, 'whoosh', 0.1, 1.6);
const pop = (t, g) => a(t, 'pop', g || 0.3);
// hook: the colon shows in his belly, the polyp grows (soft squelch), #1 / #2 land
pop(L(0) + 0.3, 0.3); lab(0, 0.9); a(L(1) + 0.2, 'slosh', 0.08, 1.6); ding(C(2, 1)); ding(C(2, 2));
// 4–5: the polyp, 1 mm, the pencil; it grows to a blueberry over the years
lab(4, 0.5); fly(L(4) + 2.0); pop(C(4, 1) + 0.1, 0.3); paper(C(4, 2) + 0.1);
a(L(5) + 0.2, 'slosh', 0.07, 1.6); rec(L(5) + 0.1, 'clock-ticking', 0.18, 0, 1.4, 1.0, 'tick', 0.1); pop(C(5, 1) + 0.05, 0.3); fly(C(5, 2)); pop(C(5, 2) + 0.3, 0.25);
// 6: two calendars, the bars rise, ×2
paper(L(6) + 0.05); paper(L(6) + 0.35); a(L(6) + 0.5, 'fill', 0.08, 1.4); ding(L(6) + 1.8);
// 7: the seven things pop in one by one
for (let k = 0; k < 7; k++) pop(L(7) + 0.9 + k * 0.16, 0.22); ding(C(7, 2) + 0.1);
// 8: broccoli; the enzyme; sulforaphane
paper(L(8) + 0.1); lab(8, 0.4); fly(C(8, 1) + 0.1); pop(C(8, 1) + 1.3, 0.25); a(C(8, 2) + 0.1, 'fizz', 0.08, 0.8);
// 9: the gene switch clicks off
a(L(9) + 1.1, 'clink', 0.25); lab(9, 0.4);
// 10: the pot boils, ✗ on the enzyme; mustard seeds pour; ✓
a(L(10), 'steam', 0.1, C(10, 1) - L(10)); scribble(L(10) + 0.9); a(C(10, 1) + 0.2, 'spray', 0.1, 1.2); scribble(C(10, 2) + 0.4);
// 11: two bowls laid down; fly into the wall; bacteria munch
paper(L(11) + 0.05); paper(L(11) + 0.5); fly(C(11, 1)); a(C(11, 1) + 1.0, 'fizz', 0.06, 1.6); lab(11, C(11, 2) - L(11) + 0.2);
// 12: the scale counts up; −10%
a(L(12) + 0.3, 'tick', 0.15); a(L(12) + 0.7, 'tick', 0.15); a(L(12) + 1.1, 'tick', 0.15); ding(C(12, 2) + 0.05);
// 13: the capsule; the polyps fade
pop(L(13) + 0.1, 0.3); lab(13, 1.2); a(C(13, 1) + 0.4, 'fizz', 0.06, 1.2); lab(13, C(13, 1) - L(13) + 1.4);
// 14: the nut, Se flies to the DNA, the error is fixed
paper(L(14) + 0.1); pop(L(14) + 1.0, 0.25); fly(C(14, 1)); a(C(14, 1) + 0.5, 'whoosh', 0.08, 1.2); a(C(14, 2) + 0.9, 'clink', 0.25);
// 15: two ✓, more piles up ✗; the jar fills
scribble(L(15) + 0.3); for (let k = 0; k < 5; k++) a(L(15) + 0.9 + k * 0.28, 'plunk', 0.14); a(C(15, 1) + 0.1, 'fill', 0.1, 1.5);
// 16: frozen berries (crackle of frost); bacteria; inflammation calms
a(L(16) + 0.1, 'fizz', 0.1, 0.8); pop(L(16) + 0.8, 0.25); lab(16, C(16, 1) - L(16) + 0.6); a(C(16, 2) + 0.1, 'whoosh', 0.06, 1.4);
// 17: meats laid down, labels, the stamp
paper(L(17) + 0.05); paper(L(17) + 0.35); paper(L(17) + 0.65); a(L(17) + 0.9, 'clink', 0.2); for (let k = 0; k < 3; k++) lab(17, C(17, 1) - L(17) + 0.1 + k * 0.4); a(C(17, 2) + 0.1, 'thud', 0.35);
// 18: the scale counts to 50 g; +18%
for (let k = 0; k < 4; k++) a(L(18) + 0.3 + k * 0.3, 'tick', 0.14); lab(18, C(18, 1) - L(18) + 0.1); ding(C(18, 2) + 0.05);
// 19–20: the myth, the ✗; the evidence bars, the risk bars
pop(L(19) + 0.9, 0.25); pop(C(19, 1) + 0.1, 0.25); scribble(C(19, 2) + 0.05); a(L(20) + 0.2, 'fill', 0.07, 1.0); a(C(20, 1) + 0.2, 'fill', 0.07, 1.2);
// 21: edamame; the rat squeaks (synth ping, soft); people ✓
paper(L(21) + 0.1); lab(21, 0.6); a(C(21, 1) + 0.1, 'ping', 0.12); scribble(C(21, 2) + 0.2); scribble(C(21, 3) + 0.4);
// 22: recap, three items
pop(L(22) + 0.1, 0.25); pop(C(22, 1) + 0.1, 0.25); pop(C(22, 2) + 0.1, 0.25);
// 23: the life bars grow; +13, +3.5
pop(L(23) + 0.3, 0.25); a(C(23, 2) + 0.1, 'fill', 0.09, 1.4); ding(C(23, 2) + 1.3); fly(C(23, 3) + 0.2); a(C(23, 3) + 0.4, 'fill', 0.08, 1.2); ding(C(23, 3) + 1.4);
// 24: the scope slides in, the snare closes, the polyp is gone
a(L(24) + 0.2, 'servo', 0.1, 1.4); a(C(24, 1) + 0.4, 'snip', 0.3); a(C(24, 1) + 1.0, 'pop', 0.3); scribble(C(24, 1) + 1.2); ding(C(24, 2) + 0.1);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
