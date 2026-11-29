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
const drip = (t, g) => a(t, 'drip', g || 0.14);              // water drops
const fill = (t, d, g) => a(t, 'fill', g || 0.08, d);        // swelling, filling
// 0–2 · hook card: she winces, the tight bra pops in, crossed out
a(L(0) + 0.5, 'bump', 0.18); pop(L(1) + 0.1, 0.35); a(L(1) + 0.4, 'creak', 0.08, 0.6); scribble(L(2) + 0.2);
// 4–5 · the cut opens, the parts are named; fly to the grapes, to the ducts, back out
paper(L(4) + 0.05); pop(L(4) + 0.4, 0.3); lab(5, 0.3); fly(C(5, 2)); pop(C(5, 3) + 0.3, 0.3); ding(C(5, 3) + 0.5);
fly(C(5, 4)); lab(5, C(5, 5) - L(5) + 0.1); fly(C(5, 6)); lab(5, C(5, 6) - L(5) + 0.2); lab(5, C(5, 6) - L(5) + 1.0);
// 6 · hormones float in
a(L(6) + 0.2, 'notify', 0.12); pop(L(6) + 0.15, 0.25);
// 7–9 · the month strip draws, estrogen rises, the fly into the ducts, ovulation, progesterone
a(L(7) + 0.1, 'whoosh', 0.1, 1.2); for (let k = 0; k < 6; k++) a(L(7) + 0.2 + k * 0.2, 'tick', 0.12);
pop(L(8) + 0.25, 0.3); a(L(8) + 0.3, 'charge', 0.06, 1.2); fly(C(8, 2) - 0.2);
fly(L(9) - 0.1); ding(L(9) + 0.3); pop(C(9, 1) + 0.1, 0.3); a(C(9, 1) + 0.2, 'charge', 0.06, 1.2);
// 10 · the message to the breast, «get ready», the baby
a(L(10) + 0.3, 'notify', 0.14); pop(C(10, 1) + 0.05, 0.3); pop(C(10, 2) + 0.05, 0.3); a(C(10, 2) + 0.2, 'bell', 0.08);
// 11 · glands grow, blood, water; fly in to the lobule
fill(L(11) + 0.1, 1.6); pop(L(11) + 0.15, 0.25); pop(C(11, 1) + 0.1, 0.25); fly(C(11, 2)); drip(C(11, 2) + 1.2); drip(C(11, 2) + 1.6); pop(C(11, 2) + 1.65, 0.25);
// 12 · the sponge soaks
rec(L(12) + 0.1, 'water-rush', 0.12, 3, 1.6, 1.0, 'fill', 0.08); drip(L(12) + 1.4); pop(C(12, 2) + 0.1, 0.25); a(C(12, 2) + 0.2, 'whoosh', 0.08, 0.6);
// 13 · why does it hurt?
pop(L(13) + 0.1, 0.3);
// 14 · the link: the phone, the tap
paper(L(14) + 0.05); a(C(14, 2) + 0.45, 'tick', 0.4); a(C(14, 2) + 0.5, 'pop', 0.2);
// 15 · ligaments and skin, ✗ they don't stretch
lab(15, 0.2); lab(15, 0.8); a(C(15, 2) + 0.1, 'creak', 0.1, 0.8); scribble(C(15, 2) + 0.2);
// 16 · fly to the nerves; they're pulled; the hand touches: «آه»
fly(L(16)); a(C(16, 1) + 0.1, 'zap', 0.1); pop(C(16, 1) + 0.1, 0.25); a(C(16, 2) + 0.4, 'bump', 0.2); a(C(16, 2) + 0.75, 'zap', 0.12);
// 17 · three cards in turn
paper(L(17) + 0.05); paper(C(17, 1) + 0.05); paper(C(17, 2) + 0.05);
// 18 · seven women light up, the number
for (let k = 0; k < 7; k++) pop(L(18) + 0.2 + k * 0.18, 0.18); ding(L(18) + 1.55);
// 19–20 · the strip again; no pregnancy; progesterone falls; the period
pop(L(19) + 0.15, 0.3); a(L(20) + 0.2, 'whoosh', 0.08, 1.4); pop(L(20) + 0.05, 0.25); a(C(20, 1) + 0.15, 'drop', 0.12); pop(C(20, 2) + 0.05, 0.3);
// 21 · water drains, back to size, she's fine ✓
rec(L(21) + 0.2, 'water-rush', 0.1, 3, 1.6, 1.0, 'drip', 0.12); pop(L(21) + 0.15, 0.25); pop(C(21, 1) + 0.15, 0.25); scribble(C(21, 2) + 0.25);
// 22–23 · the myth: worried «؟!», «لأ»; comes and goes, ✓
pop(L(22) + 0.25, 0.3); pop(C(22, 3) + 0.05, 0.4); pop(L(23) + 0.15, 0.25); scribble(L(23) + 0.85);
// 24 · the lump, after the period, the doctor
pop(L(24) + 0.25, 0.3); lab(24, 0.55); pop(C(24, 1) + 0.05, 0.25); a(C(24, 2) + 0.1, 'whoosh', 0.08, 0.8);
// 25 · recap 1–4
pop(L(25) + 0.35, 0.3); pop(C(25, 1) + 0.45, 0.3); pop(C(25, 2) + 0.15, 0.3); pop(C(25, 3) + 0.15, 0.3);
// 26 · the oddest: the test's second line, progesterone stays up, full
pop(L(26) + 0.15, 0.3); pop(C(26, 2) + 0.05, 0.3); a(C(26, 2) + 0.65, 'chime', 0.18); pop(C(26, 2) + 0.85, 0.25); a(C(26, 3) + 0.2, 'charge', 0.06, 1.2); pop(C(26, 3) + 0.65, 0.25); pop(C(26, 4) + 0.15, 0.25);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
