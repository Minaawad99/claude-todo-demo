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
const fly = t => a(t, 'whoosh', 0.1, 1.6);                  // the camera flies in or out
const pop = (t, g) => a(t, 'pop', g || 0.3);
const uv = (t, d) => a(t, 'charge', 0.07, d || 1.0);         // the rays fall
const snap = t => a(t, 'snip', 0.22);                        // a collagen spring snaps
// 0–1 · hook card: the two friends, «45», the fine lines come in, the question mark
pop(L(0) + 0.45, 0.25); pop(L(0) + 0.65, 0.25); a(L(0) + 1.3, 'wipe', 0.08, 1.2); pop(L(1) + 0.1, 0.35);
// 3 · the rule: tag, sun rays, the 80 % ring fills, sun / years labelled
paper(L(3) + 0.25); uv(C(3, 2) + 0.2); a(C(3, 3) + 0.1, 'fill', 0.08, 1.5); ding(C(3, 3) + 1.6); lab(3, C(3, 5) - L(3) + 0.2); lab(3, C(3, 6) - L(3) + 0.1);
// 4 · the sun on her face, fly to the cheek
uv(L(4) + 0.1); pop(L(4) + 0.3, 0.25); fly(C(4, 1));
// 5 · into the skin: the layers, «الأدمة», «كولاجين», the mattress
lab(5, 0.3); a(C(5, 1) + 0.05, 'wipe', 0.08, 0.7); lab(5, C(5, 1) - L(5) + 0.4); lab(5, C(5, 2) - L(5) + 0.3); paper(C(5, 3) + 0.05); a(C(5, 3) + 0.3, 'creak', 0.08, 0.6);
// 6 · the UV falls, fly in, springs snap one by one
uv(L(6), 1.4); pop(L(6) + 0.4, 0.25); fly(C(6, 2)); for (let k = 0; k < 9; k++) if (k % 3 !== 1) snap(C(6, 2) + 0.3 + k * 0.35 + 0.15);
// 7–8 · two blocks, the question; fly to the dark one, melanin glows and drinks the rays, ✓
pop(L(7) + 0.3, 0.3); fly(C(8, 1)); lab(8, C(8, 1) - L(8) + 1.3); uv(C(8, 2), 0.9); a(C(8, 2) + 0.9, 'fizz', 0.06, 0.8); fly(C(8, 3)); scribble(C(8, 3) + 1.0);
// 9 · the curtains drawn
a(L(9) + 0.1, 'wipe', 0.12, 0.8); a(C(9, 2) + 0.05, 'wipe', 0.1, 0.8);
// 10 · many rays through the fair block; the bars, ×3
uv(L(10), 1.2); a(C(10, 2), 'fill', 0.08, 0.9); ding(C(10, 2) + 0.95);
// 11–12 · the question; the dermis grows (measure), the fat swells, the pillow
pop(L(11) + 0.1, 0.3); a(L(12) + 0.1, 'fill', 0.07, 1.0); lab(12, 0.55); a(C(12, 2) + 0.05, 'fill', 0.06, 1.0); lab(12, C(12, 2) - L(12) + 0.35); paper(C(12, 4) + 0.05);
// 13 · the fine lines, «+ سنين»
a(L(13) + 0.2, 'wipe', 0.07, 1.2); pop(C(13, 1) + 0.05, 0.3);
// 14 · «but wait»: the question mark
pop(C(14, 1) + 0.35, 0.3);
// 15–16 · the bio line: blur, the phone slides up, the tap; the phone drops away
a(L(15), 'whoosh', 0.12, 0.8); paper(L(15) + 0.35); a(C(15, 2) + 0.4, 'beep', 0.12); a(C(15, 2) + 0.45, 'tick', 0.25); a(L(16), 'whoosh', 0.12, 0.8);
// 17 · sun, heat, a pimple → a dark spot, melasma
pop(L(17) + 0.05, 0.25); pop(C(17, 1) + 0.05, 0.25); pop(C(17, 2) + 0.1, 0.25); fly(C(17, 3)); a(C(17, 3) + 0.4, 'wipe', 0.06, 1.0); fly(C(17, 4)); lab(17, C(17, 4) - L(17) + 1.3);
// 18 · lines come in; the red mark fades
a(L(18) + 0.3, 'wipe', 0.07, 1.2); paper(C(18, 2) + 0.05);
// 19 · the two friends, «=»
pop(C(19, 2) + 0.05, 0.3);
// 20 · «no sunscreen?» ✗ «لأ», the cloud, the rays still pass, 80 %
pop(L(20) + 0.3, 0.25); scribble(C(20, 3)); a(C(20, 4) + 0.1, 'wind', 0.06, 1.0); uv(C(20, 4) + 0.5, 1.0); ding(C(20, 5) + 0.3);
// 21 · morning: the tube, the serum, 1–2
pop(L(21) + 0.1, 0.3); pop(C(21, 1) + 0.05, 0.3); pop(C(21, 3) + 0.05, 0.3); a(C(21, 3) + 0.35, 'drip', 0.12);
// 22 · night: retinol, the calendar, the doctor, steam ✗
pop(L(22) + 0.1, 0.3); paper(C(22, 1) + 0.05); for (let k = 0; k < 3; k++) pop(C(22, 1) + 0.7 + k * 0.12, 0.2); paper(C(22, 2) + 0.2); a(C(22, 4) + 0.05, 'steam', 0.08, 1.2); scribble(C(22, 4) + 0.5);
// 23 · recap 1–4
uv(L(23), 1.0); pop(C(23, 1), 0.3); pop(C(23, 2), 0.3); pop(C(23, 3) + 0.3, 0.3); pop(C(23, 5) + 0.6, 0.3);
// 24 · the collagen graph falls, −1 %
pop(L(24) + 0.1, 0.3); a(C(24, 1) + 0.05, 'wipe', 0.07, 1.6); ding(C(24, 3) + 0.1);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
