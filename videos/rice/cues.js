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
// recordings the user is asked for (rice/sfx/px-<name>.mp3); until they arrive, each plays its synthesized stand-in
const C = (i, k) => { const l = T[i], ch = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0].replace('window.CHUNKS = ', '').replace(/;$/, ''))[i]; return l.start + (l.end - l.start) * (ch[k] || 0); };
const boil = (t, dur, g) => rec(t, 'boiling', g || 0.32, 2, dur, 1.0, 'boil', 0.3);
const steam = (t, dur, g) => a(t, 'steam', g || 0.12, dur);
// 0 «استنى!»: a record scratch stops the hook; the X writes itself; spoon on the bowl
rec(L(0) + 0.02, 'record-scratch', 0.5, 0.18, 1.2, 1.0, 'whoosh', 0.35); rec(L(0) + 0.9, 'spoon', 0.3, 0.33, 0.7, 1.0, 'clink', 0.18); scribble(L(0) + 1.6);
// 1 the warning sign, «تسمم»
a(L(1) + 0.05, 'pop', 0.35); a(L(1) + 0.3, 'beep', 0.18);
// 2 the microwave hums, then crossed out
a(L(2) + 0.05, 'hum', 0.12, 1.4); scribble(L(2) + 1.2);
// 4 the rule: the thermometer falls, the band fills, the warning
a(L(4) + 0.4, 'pop', 0.3); lab(4, 3.0); ding(C(4, 6) + 0.1);
// 5 «؟» over the grains
a(L(5) + 0.3, 'pop', 0.3);
// 6 the field, the bacteria appear, the tag, the fly in, «جرثومة»
lab(6, 0.15); for (let k = 0; k < 4; k++) rec(C(6, 1) + 0.1 + k * 0.25, 'bubble-pop', 0.25, 0, 0.3, 1.0, 'pop', 0.18);
paper(C(6, 2)); a(C(6, 3), 'whoosh', 0.22); a(C(6, 4) + 0.1, 'tick', 0.2);
// 7 the gas lights, the pot boils, the microbes: ✗ and ✓
rec(L(7) + 0.02, 'gas-ignite', 0.4, 0, 1.0, 1.0, 'spark', 0.25); boil(L(7) + 0.3, L(8) - L(7) + 0.6); steam(L(7) + 0.5, 3.0);
a(C(7, 1), 'pop', 0.3); scribble(C(7, 1) + 0.8); scribble(C(7, 2) + 0.3);
// 8 the flame goes off, the bubbling fades, the thermometer falls into the danger zone
a(L(8) + 0.2, 'whoosh', 0.18); a(L(8) + 1.0, 'tick', 0.2);
// 9 the spore cracks, then each split pops
a(L(9) + 0.05, 'snip', 0.3); for (let k = 0; k < 4; k++) rec(C(9, 1) + k * 0.55, 'bubble-pop', 0.3, 0, 0.3, 1.0, 'pop', 0.25);
rec(C(9, 1), 'clock-ticking', 0.22, 0, 3.0, 1.0, 'tick', 0.1); ding(C(9, 3) + 0.4);
// 10 the poison comes off; the flame under it
for (let k = 0; k < 6; k++) a(L(10) + 0.3 + k * 0.22, 'drip', 0.16); rec(C(10, 1) + 0.1, 'gas-ignite', 0.3, 4, 1.0, 1.0, 'sizzle', 0.2);
// 11 the heat climbs; the bacteria die (✗ ✗), the poison stays (✓)
a(L(11) + 0.2, 'sizzle', 0.16, 2.0); scribble(C(11, 2) + 0.5); scribble(C(11, 2) + 0.7); scribble(C(11, 3) + 0.6);
// 12 the bin… ✗; night falls: crickets
a(L(12) + 0.3, 'clank', 0.18); scribble(C(12, 2)); rec(C(12, 3) + 0.3, 'crickets', 0.22, 0, L(13) - C(12, 3) + 0.2, 1.0, 'crickets', 0.12);
// 13 the bio line: blur whoosh, the phone slides up, the tap; 14 back to the pot
a(L(13) + 0.02, 'whoosh', 0.3); rec(C(13, 2) + 0.5, 'phone-tap', 0.45, 0, 0.4, 1.0, 'notify', 0.25);
a(L(14) + 0.02, 'whoosh', 0.28); rec(L(14) + 0.1, 'pot-lid', 0.35, 1.15, 0.75, 1.0, 'clank', 0.15);
// 15–17 the closed pot at night: crickets, the trapped heat, the clock running through the night
rec(L(15), 'crickets', 0.18, 0, 8.8, 1.0, 'crickets', 0.1); rec(L(15) + 8.6, 'crickets', 0.18, 0.5, L(18) - L(15) - 8.6, 1.0, 'crickets', 0.1); steam(L(15) + 0.4, 2.0, 0.08); paper(C(15, 3));
a(L(16) + 0.1, 'whoosh', 0.2); lab(16, 1.4); rec(C(16, 2), 'clock-ticking', 0.25, 0, L(18) - C(16, 2), 1.0, 'tick', 0.1);
for (let k = 0; k < 6; k++) rec(C(17, 2) + k * 0.35, 'bubble-pop', 0.22, 0, 0.3, 1.0, 'pop', 0.16);
// 18 the rice poured onto the tray, the steam leaves, the graph draws
rec(L(18) + 0.4, 'pour-rice', 0.4, 0, 1.6, 1.0, 'toner', 0.2); steam(C(18, 2), 2.2, 0.14); a(C(18, 3) + 0.1, 'whoosh', 0.18); lab(18, (C(18, 3) - L(18)) + 1.3);
// 19 waiting: the clock; ✗; the fridge opens, the tray goes in
rec(L(19), 'clock-ticking', 0.25, 0, C(19, 3) - L(19), 1.0, 'tick', 0.1); scribble(C(19, 3) + 0.05);
rec(C(19, 4), 'fridge', 0.45, 2.2, 2.4, 1.0, 'thud', 0.2); ding(C(19, 4) + 0.9);
// 20 the recap: a pop per box, the microwave beeps at the end
for (let k = 1; k <= 4; k++) a(C(20, k) + 0.05, 'pop', 0.32); rec(C(20, 5) + 0.6, 'microwave', 0.35, 0, 0.75, 1.0, 'beep', 0.2);
// 21 the book, the name
paper(L(21) + 0.3); ding(C(21, 3) + 0.1); rec(C(21, 3) + 0.3, 'sizzle', 0.25, 30, 1.4, 1.0, 'sizzle', 0.14);
// 22 morning boil, the day passes, the night fry
boil(C(22, 1), 1.8, 0.26); rec(C(22, 2), 'clock-ticking', 0.2, 0, 1.8, 1.0, 'tick', 0.08); rec(C(22, 3), 'sizzle', 0.4, 60, L(23) - C(22, 3) + 0.3, 1.0, 'sizzle', 0.2);
// 23 ✓ the microwave, ✗ the pot
scribble(C(23, 1) + 0.1); scribble(C(23, 2) + 0.1); ding(C(23, 2) + 0.5);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
