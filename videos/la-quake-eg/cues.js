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
const CLIP = new Set((window.TIMING.clips || []).map(q => q.line));
a(L(PROMISE) + 0.15, 'ping', 0.3); for (let k = 0; k < 5; k++) a(L(PROMISE) + 0.4 + k * 0.32, 'tick', 0.14);   // bumper: the stopwatch
for (let i = PROMISE + 1; i < SUMMARY; i++) if (!CLIP.has(i)) swipe(i);                                                   // one flip per shot change
a(L(SUMMARY) + 0.1, 'chime', 0.35); for (let k = 0; k < 5; k++) a(L(SUMMARY) + 0.3 + k * 0.15, 'tick', 0.16);   // summary card builds
paper(L(ASK) + 0.1); a(L(ASK) + 0.3, 'pop', 0.4);                                                       // ask box

// ── this episode (Egyptian cut): the real LAX tower clips, then one or two sounds per line ──
window.TIMING.clips.forEach(q => { rec(q.t, q.file, 1.7, 0, null, false); });
const CH = JSON.parse(fs.readFileSync(__dirname + '/sketch/scenes.js', 'utf8').split('\n')[0].split('=')[1].trim().replace(/;$/, ''));
const C = (i, k) => L(i) + (T[i].end - L(i)) * CH[i][k];
a(L(1) + 0.1, 'chime', 0.25);                                     // «الصوت ده حقيقي»
a(L(2) + 0.6, 'boom', 0.35); a(L(2) + 0.7, 'thud', 0.3);           // the seafloor jumped
a(L(4) + 0.2, 'boom', 0.3); ding(L(4) + 0.6); a(C(4, 2), 'tick', 0.2);
lab(5, 1.4); ding(C(5, 1) + 0.7); paper(C(5, 3));
a(L(6) + 0.2, 'pop', 0.3);
drone(L(7), L(12) - L(7), 2); lab(7, 0.5); lab(7, 1.0); lab(7, 1.4);   // the Earth cut open, the labels
lab(8, 0.6); paper(C(8, 2) + 0.1); paper(C(8, 3) + 0.2);
a(L(9) + 0.3, 'squeeze', 0.2); ding(C(9, 1) + 0.2); paper(C(9, 2));
lab(10, 0.4); a(C(10, 2), 'tick', 0.25); ding(C(10, 2) + 0.8);
paper(L(11) + 0.2); a(C(11, 2), 'creak', 0.25); ding(C(11, 4) + 1.6);
a(L(12) + 0.3, 'pop', 0.3); a(C(12, 2) + 0.3, 'pop', 0.25);
a(L(13) + 0.3, 'squeeze', 0.3); paper(C(13, 2));
lab(14, 2.0); scribble(C(14, 2) + 0.1);
a(L(15) + 0.3, 'pop', 0.3);
a(L(16) + 0.6, 'creak', 0.35); a(C(16, 2), 'squeeze', 0.25);
a(L(19) + 0.05, 'boom', 0.55); a(L(19) + 0.1, 'thud', 0.45); paper(C(19, 2) + 1.2);
a(L(20) + 0.2, 'creak', 0.25); a(L(20) + 1.5, 'snip', 0.4);
lab(21, 0.7); lab(21, 2.4);
a(L(22) + 0.3, 'boom', 0.25); paper(C(22, 1)); a(C(22, 2), 'rumble' in {} ? 'rumble' : 'boom', 0.2); paper(C(22, 2) + 0.1);
a(L(23) + 0.5, 'clink', 0.35); a(L(23) + 0.8, 'thud', 0.3); a(L(23) + 1.3, 'clink', 0.3); a(C(23, 2) + 0.7, 'zap', 0.3);
a(L(25) + 0.2, 'idle', 0.18, 1.6); lab(25, 1.6); a(C(25, 3) - 0.2, 'jet', 0.35, 2.4);
a(L(26) + 0.2, 'tick', 0.2); ding(L(26) + 0.5);
paper(L(27) + 0.1); paper(C(27, 2)); ding(C(27, 2) + 0.9);
paper(L(28) + 0.2); ding(C(28, 3) + 0.3);
a(L(29) + 0.2, 'creak', 0.25); scribble(C(29, 3));
lab(30, 0.3); a(C(30, 2) + 1.4, 'boom', 0.2);
a(L(31) + 0.5, 'boom', 0.3); ding(L(31) + 1.1);
a(L(17) + 0.25, 'pop', 0.35);   // the bio pill
const tS = C(31, 1);   // the store footage: the shelves rattle, bottles smash
a(tS + 0.2, 'creak', 0.3); a(tS + 0.5, 'clink', 0.45); a(tS + 0.9, 'clink', 0.4); a(tS + 1.4, 'thud', 0.35); a(tS + 3.4, 'clink', 0.45); a(tS + 3.7, 'clink', 0.4); a(tS + 4.0, 'thud', 0.3); a(tS + 5.1, 'clink', 0.35);
a(L(32) + 0.5, 'pop', 0.3); a(C(32, 2) + 0.1, 'pop', 0.3); a(C(32, 3) + 0.1, 'pop', 0.3); a(C(32, 4) + 0.1, 'pop', 0.3);
a(C(33, 1), 'tick', 0.2); ding(C(33, 2) + 0.3);
ding(L(35) + 1.4);

// music plays only when sfx.py is run with --music, and that only when the user asked for music in this video
const MUSIC = has('music-soft') ? 'music-soft' : null;
if (MUSIC) rec(0, MUSIC, 0.42, 0, window.TIMING.duration + 2.5, 0.6);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: !MUSIC, cues: c }, null, 1));
console.log(c.length + ' cues; kit clips here: ' + (['swipe', 'paper', 'pencil-scribble', 'ding', 'clock-ticking', 'space-drone', 'ocean-waves', 'water-rush', 'wind-gust', 'music-soft'].filter(has).join(', ') || 'none'));
