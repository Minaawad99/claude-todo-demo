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
// e.g. lab(5, 0.4); ding(L(6) + 1.6); scribble(L(9) + 1.2); sea(L(0), L(PROMISE) - L(0) + 0.6, 0.45);
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0].replace(/^window\.CHUNKS = /, '').replace(/;$/, ''));
const C = (i, j) => L(i) + (L(i + 1) - L(i)) * (CH[i][j] || 0);               // start of caption chunk j of line i (the shots follow them)
const pop = (t, g) => a(t, 'pop', g || 0.3), whoosh = (t, g, d) => a(t, 'whoosh', g || 0.15, d), hum = (t, d, g) => a(t, 'hum', g || 0.1, d);
// hook: the room, the replay, «first time»
whoosh(L(0) + 0.6, 0.12); hum(L(1), L(3) - L(1), 0.08); a(L(1) + 0.15, 'wipe', 0.2); a(L(1) + 0.4, 'bell', 0.12); pop(L(2) + 0.1, 0.3);
// 4 déjà vu: the word, then «شفته قبل كده» and the loop
pop(L(4) + 0.25, 0.3); paper(C(4, 2) + 0.05); a(C(4, 2) + 0.3, 'wipe', 0.2);
// 5 the rule, the skull opens
paper(C(5, 2)); a(C(5, 3) + 0.1, 'creak', 0.12);
// 6 the two ways: the «familiar» lamp, then the memory lamp
a(C(6, 2) + 0.05, 'ping', 0.25); lab(6, C(6, 2) - L(6) + 0.35); a(C(6, 3) + 0.05, 'beep', 0.18); lab(6, C(6, 3) - L(6) + 0.35);
// 7 the street: a face you know (✓), who is he? (؟)
pop(C(7, 2) + 0.02, 0.3); scribble(C(7, 2) + 0.5); pop(C(7, 3) + 0.2, 0.3);
pop(L(8) + 0.2, 0.3);
// 9 the feeling fires alone; no memory (✗)
a(L(9) + 0.05, 'ping', 0.25); lab(9, 0.25); scribble(C(9, 2) + 0.5);
// 10 fly in: the hippocampus, the temporal lobe, the ear
whoosh(L(10), 0.15, 1.6); lab(10, C(10, 1) - L(10) + 0.25); lab(10, C(10, 2) - L(10) + 0.35); pop(C(10, 3) + 0.05, 0.25);
whoosh(L(11), 0.13, 1.2); pop(L(11) + 0.9, 0.3);
// 12–14 the rooms: the old room in a thought, same layout, the dashes, the memory fades
pop(C(12, 1) + 0.1, 0.3); paper(C(12, 3) + 0.1);
whoosh(C(13, 2), 0.13, 1.6); for (let k = 0; k < 3; k++) lab(13, C(13, 2) - L(13) + k * (C(13, 3) - C(13, 2)) / 3 + 0.1); ding(C(13, 4));
whoosh(L(14), 0.12, 1.6); a(C(14, 2) + 0.1, 'wipe', 0.15); pop(C(14, 2) + 1.0, 0.3);
// 15–17 the tease, the bio line, back in: a low hum holds the suspense under the aside
hum(L(15), L(18) - L(15), 0.1); a(L(15) + 0.9, 'spark', 0.12); pop(L(16) + 0.25, 0.35); whoosh(L(17), 0.15, 0.9);
// 18 the spark, for no reason
a(C(18, 1) + 0.3, 'spark', 0.3); a(C(18, 1) + 0.35, 'zap', 0.15); lab(18, C(18, 2) - L(18) + 0.25); pop(C(18, 3) + 0.1, 0.3);
// 19 the probe, a gentle current, «I lived this before»
whoosh(L(19), 0.12, 1.6); a(C(19, 1) + 0.05, 'charge', 0.18); a(C(19, 1) + 0.3, 'zap', 0.2); pop(C(19, 3) + 0.02, 0.3);
pop(L(20) + 0.2, 0.3);
// 21 the front of the brain checks: «no»
whoosh(L(21), 0.14, 1.6); lab(21, 1.2); pop(C(21, 2) + 0.02, 0.35); pop(C(21, 2) + 0.5, 0.25);
// 22 the clash
whoosh(L(22), 0.12, 1.6); a(L(22) + 1.3, 'zap', 0.25); pop(C(22, 1) + 0.02, 0.25); pop(C(22, 1) + 0.32, 0.25); a(C(22, 2) + 0.05, 'bump', 0.25);
// 23 tired and stressed (↑), less with age (the curve draws)
pop(L(23) + 0.3, 0.25); pop(C(23, 2) + 0.1, 0.25); pop(C(23, 2) + 0.5, 0.25); a(C(23, 3), 'wipe', 0.15); for (let k = 0; k < 4; k++) a(C(23, 3) + 0.2 + k * 0.25, 'tick', 0.12);
// 24 the myth: two eyes, one late (a clock), no (✗)
whoosh(L(24) + 0.2, 0.12); rec(C(24, 1) + 0.3, 'clock-ticking', 0.25, 0.1, 1.6, 1.0, null); scribble(C(24, 3) + 0.02);
// 25 blind people too: the thought, the loop
pop(L(25) + 0.1, 0.3); a(L(25) + 0.35, 'wipe', 0.18);
// 26 bottom line: ① ② ✗ ③
pop(C(26, 1) + 0.2, 0.3); pop(C(26, 2) + 0.2, 0.3); scribble(C(26, 2) + 0.5); pop(C(26, 3) + 0.2, 0.3);
// 27 the reverse: the pencil writes «باب» over and over, 30, the word turns strange
pop(L(27) + 0.2, 0.25); for (let t = C(27, 1) + 0.1; t < C(27, 3) - 0.1; t += 0.75) scribble(t); ding(C(27, 2) + 0.4); a(C(27, 3) + 0.1, 'wipe', 0.2); a(C(27, 3) + 0.5, 'bell', 0.1);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
