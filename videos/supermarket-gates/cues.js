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
// the hook is the Gemini clip (hook/hook-split.mp4): its own footsteps and the gate's alarm play under the narrator
c.push({ t: 0, file: 'hook/hook-split.mp4', gain: 0.5, from: 0, dur: 7.7, duck: 1.0 });
a(L(PROMISE) + 0.15, 'ping', 0.3); for (let k = 0; k < 5; k++) a(L(PROMISE) + 0.4 + k * 0.32, 'tick', 0.14);   // bumper: the stopwatch
for (let i = PROMISE + 1; i < SUMMARY; i++) swipe(i);                                                   // one flip per shot change
a(L(SUMMARY) + 0.1, 'chime', 0.35); for (let k = 0; k < 5; k++) a(L(SUMMARY) + 0.3 + k * 0.15, 'tick', 0.16);   // summary card builds
paper(L(ASK) + 0.1); a(L(ASK) + 0.3, 'pop', 0.4);                                                       // ask box

// ── this episode: one or two sounds per line, matched to what moves (see videos/tides/cues.js) ──
// e.g. lab(5, 0.4); ding(L(6) + 1.6); scribble(L(9) + 1.2); sea(L(0), L(PROMISE) - L(0) + 0.6, 0.45);
const bell = (t, f, g, d) => c.push({ t: +t.toFixed(2), fx: 'bell', gain: g, dur: d || 0.9, f });
const tick = t => a(t, 'tick', 0.2);
// Blender shot 1: the gate comes apart (labels tick in as they land)
a(L(4) + 0.2, 'whoosh', 0.25); a(13.0, 'clank', 0.18); tick(14.6); tick(21.6); tick(25.5); tick(26.3);
// line 6: the coil fires a pulse every 1.3 s, then listens
for (let k = 0; k < 3; k++) { a(L(6) + k * 1.3, 'charge', 0.12, 0.35); bell(L(6) + k * 1.3 + 0.42, 1760, 0.05, 0.6); }
// Blender shot 2: the sticker opens
tick(31.0); a(33.8, 'paper', 0.3); a(35.4, 'pop', 0.3); tick(38.7);
// Blender shot 3 and the ruler: the strip stretches and shrinks, the counter runs to 58,000
a(41.0, 'charge', 0.12, 0.9); tick(47.4); a(50.0, 'spin', 0.1, 2.0); ding(52.2);
// line 15: the magnet tunes it
tick(L(15) + 0.5); tick(L(15) + 0.9); ding(L(15) + 1.45);
// line 16: walking through
a(L(16), 'whoosh', 0.2);
// Blender shot 4: pulse out, ring back, alarm
[59.7, 63.0, 66.2, 72.0, 74.5, 76.2, 77.4].forEach(t => a(t, 'charge', 0.1, 0.3));
[61.2, 64.4, 67.6, 73.2, 75.7].forEach(t => bell(t, 1760, 0.05, 0.7));
a(78.7, 'beep', 0.35); a(79.2, 'beep', 0.3);
// line 19: the tuning fork is struck and rings
a(L(19) + 0.45, 'clank', 0.12); bell(L(19) + 0.45, 440, 0.35, 2.2);
// Blender shot 5: the pad wipes the magnet, the strip rings low
a(81.9, 'pop', 0.25); a(83.0, 'zap', 0.25); bell(86.4, 330, 0.18, 1.2);
// Blender shot 6: missed the pad, still ringing, alarm
a(89.4, 'beep', 0.3); tick(91.2); bell(92.8, 1760, 0.08, 0.9);
// line 26: the receipt myth, crossed out
scribble(L(27) - 0.75);
// line 27: the four steps land
[96.77, 97.72, 98.91, 99.81].forEach(t => a(t, 'pop', 0.3));
// line 28: what the ear hears, and the strip far above it
tick(L(28) + 0.8); ding(105.1); a(106.5, 'pop', 0.3);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
