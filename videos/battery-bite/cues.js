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
// chunk starts, from the build (a shot starts on each caption chunk)
const CHK = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').match(/window\.CHUNKS = (\[.*?\]\]);/)[1]);
const CH = (i, k) => T[i].start + (T[i].end - T[i].start) * (CHK[i][k] || 0);
const at0 = w => { const l = T[0], j = l.text.indexOf(w); return l.start + (l.end - l.start) * (j < 0 ? 0 : j / l.text.length); };
// the hook: a key pressed again and again on a dead remote, the cell pushed out, the bite, the cell back in, the TV comes on
for (let k = 0; k < 3; k++) a(L(0) + 0.15 + k * 0.8, 'tick', 0.3);
a(at0('طلّعت'), 'bump', 0.35); a(at0('طلّعت') + 0.25, 'snip', 0.2);
a(at0('عضّيتها') + 0.1, 'clink', 0.4, 0.5); a(at0('عضّيتها') + 0.3, 'snip', 0.3);
a(at0('ورجّعتها') + 0.3, 'bump', 0.35);
a(L(1) + 0.05, 'tick', 0.3); a(L(1) + 0.2, 'zap', 0.35); a(L(1) + 0.3, 'notify', 0.3);
scribble(L(2) + 0.3); a(L(2) + 1.3, 'pop', 0.3);
// the cell, the cut, the current
a(CH(4, 0) + 0.3, 'pop', 0.3);
lab(5, 0.4); a(CH(5, 1), 'snip', 0.25); lab(5, (CH(5, 1) - L(5)) + 0.6); a(CH(5, 2), 'snip', 0.25); lab(5, (CH(5, 2) - L(5)) + 1.1); lab(5, (CH(5, 3) - L(5)) + 0.5);
a(CH(6, 0) + 0.1, 'tick', 0.3); a(CH(6, 0) + 0.9, 'tick', 0.3); a(CH(6, 1) + 0.2, 'charge', 0.18); lab(6, (CH(6, 1) - L(6)) + 1.2); lab(6, (CH(6, 2) - L(6)) + 1.0); lab(6, (CH(6, 3) - L(6)) + 1.0);
a(CH(7, 1) + 0.1, 'hum', 0.1, 2.0); scribble(CH(7, 2) + 0.4);
// the gas cylinder: hiss inside, then the burner lights
a(CH(8, 1) + 0.2, 'steam', 0.14, 1.4); scribble(CH(8, 2) + 1.0); a(CH(8, 3) + 0.2, 'intake', 0.25); a(CH(8, 3) + 0.45, 'spark', 0.3); a(CH(8, 3) + 0.6, 'steam', 0.12, 1.2);
// the link in the bio: whoosh in, a paper card, three taps, whoosh out
a(L(9), 'whoosh', 0.3); a(L(9) + 0.6, 'paper', 0.25); for (let k = 0; k < 3; k++) a(L(9) + 1.4 + k * 1.1, 'pop', 0.35);
a(L(10), 'whoosh', 0.3); a(CH(10, 1) + 0.3, 'pop', 0.3);
// bubbles crowd the rod, the reaction slows, the remote dies
a(CH(11, 0) + 0.3, 'fizz', 0.2, 2.0); lab(11, (CH(11, 1) - L(11)) + 0.5); lab(11, (CH(11, 1) - L(11)) + 0.9);
lab(12, 0.5); a(CH(12, 2) + 0.2, 'beep', 0.25); scribble(CH(12, 3) + 0.2);
// the metro door
a(CH(13, 0) + 0.2, 'servo', 0.2); a(CH(13, 1) + 0.8, 'pop', 0.25); a(CH(13, 2) + 0.1, 'pop', 0.25); scribble(CH(13, 4) + 0.2);
ding(L(14) + 0.3);
// the bite did nothing; the cell rests
a(CH(15, 0) + 0.3, 'pop', 0.3); scribble(CH(15, 1)); a(CH(15, 1) + 0.4, 'pop', 0.3);
a(L(16) + 0.3, 'bump', 0.3); rec(CH(16, 2), 'clock-ticking', 0.25, 0, Math.min(3, L(17) - CH(16, 2)), 1.0, 'tick', 0.1); a(CH(16, 2) + 0.3, 'pop', 0.25);
a(L(17) + 0.2, 'fizz', 0.14, 1.6); lab(17, (CH(17, 1) - L(17)) + 1.0); a(CH(17, 3) + 1.2, 'pop', 0.25);
// the contacts wiped clean
a(L(18) + 0.4, 'tick', 0.2); a(CH(18, 1) + 0.1, 'wipe', 0.3); a(CH(18, 1) + 0.6, 'wipe', 0.25); a(CH(18, 1) + 1.3, 'pop', 0.25);
// a little power is enough: the remote works, the TV comes on
a(L(19) + 0.2, 'tick', 0.3); a(L(19) + 0.4, 'pop', 0.25); a(CH(19, 1) + 0.2, 'pop', 0.25); a(CH(19, 2) + 0.1, 'zap', 0.3); a(CH(19, 2) + 0.2, 'notify', 0.3);
// try it: two minutes on the stopwatch, no biting
rec(L(20), 'clock-ticking', 0.25, 0, Math.min(4.5, CH(20, 2) - L(20)), 1.0, 'tick', 0.1); ding(CH(20, 1) + 0.1); scribble(CH(20, 2) + 0.4); a(CH(20, 3) + 0.2, 'zap', 0.3);
// the myth, and the danger
a(L(21) + 0.3, 'clink', 0.3, 0.4); a(CH(21, 1) + 0.1, 'charge', 0.2); scribble(CH(21, 2)); a(CH(21, 3) + 0.9, 'beep', 0.3);
a(L(22) + 0.2, 'drip', 0.3); a(L(22) + 0.9, 'fizz', 0.18, 1.2); lab(22, (CH(22, 1) - L(22)) + 0.7); a(CH(22, 2) + 0.9, 'sizzle', 0.2, 1.0); a(CH(22, 3) + 0.4, 'whoosh', 0.2); a(CH(22, 4) + 0.9, 'pop', 0.25);
// the published case
paper(L(23) + 0.1); ding(CH(23, 1) + 0.6); lab(23, (CH(23, 2) - L(23)) + 0.4); a(CH(23, 3) + 0.1, 'sizzle', 0.2, 1.2); a(CH(23, 4) + 0.2, 'pop', 0.3);
// bottom line: four boxes fill in
for (let k = 0; k < 4; k++) a(L(24) + k * 0.1, 'tick', 0.15); a(L(24) + 0.4, 'pop', 0.3);
for (let k = 1; k <= 3; k++) a(CH(24, k), 'pop', 0.3); scribble(CH(24, 3) + 0.2); a(CH(24, 4) + 0.1, 'pop', 0.25); a(CH(24, 5), 'pop', 0.35);
// the toy's "dead" battery runs the remote for months
a(L(25) + 0.4, 'pop', 0.25); a(CH(25, 2), 'motor', 0.15, 1.2); a(CH(25, 3) + 0.3, 'whoosh', 0.2); a(CH(25, 3) + 1.1, 'notify', 0.3); ding(CH(25, 3) + 1.3);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = null;   // this episode: no music (the user's rule)
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
