// «الفار والبرطمان» sound cues: effects only, no music (the user's rule).
//   node cues.js && python3 ../audio/sfx.py voice.wav cues.json <scratchpad>/mouse-jar-mix.wav
// Kit clips from videos/_templates/sketch/sfx/ (swipe, paper, ding, clock-ticking); the rest synthesized by audio/sfx.py.
const fs = require('fs');
global.window = {}; eval(fs.readFileSync(__dirname + '/timing.js', 'utf8'));
const T = window.TIMING.lines, L = i => i >= T.length ? window.TIMING.duration : T[i].start, c = [];
const KIT = '../_templates/sketch/sfx/', where = n => fs.existsSync(__dirname + '/sfx/px-' + n + '.mp3') ? 'sfx/px-' + n + '.mp3' : fs.existsSync(__dirname + '/' + KIT + 'px-' + n + '.mp3') ? KIT + 'px-' + n + '.mp3' : null;
const a = (t, fx, gain, dur) => c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), fx, gain }, dur ? { dur: +dur.toFixed(2) } : {}));
const rec = (t, n, gain, from, dur, alt, altGain) => where(n) ? c.push({ t: +Math.max(0, t).toFixed(2), file: where(n), gain, from, dur, duck: 1.0 }) : a(t, alt, altGain, dur);
const swipe = i => rec(L(i) - 0.08, 'swipe', 0.28, 0.6, 0.42, 'whoosh', 0.2);
const paper = t => rec(t, 'paper', 0.4, 0, 0.5, 'paper', 0.3);
const ding = t => rec(t, 'ding', 0.28, 0.1, 1.4, 'chime', 0.3);
for (let i = 1; i < T.length; i++) if (i !== 8) swipe(i);
// 0 hook: grains trickle, the lid clinks down, crunching
a(L(0) + 0.1, 'chime', 0.22); for (let k = 0; k < 8; k++) a(L(0) + 0.3 + k * 0.45, 'tick', 0.07);
a(L(0) + 0.8, 'clink', 0.3); a(L(0) + 2.2, 'whoosh', 0.18);
for (let k = 0; k < 6; k++) a(L(0) + 2.8 + k * 0.32, 'snip', 0.12);
// 1 eats, sleeps (soft hum), eats again
for (let k = 0; k < 5; k++) a(L(1) + 0.2 + k * 0.3, 'snip', 0.11);
a(L(1) + 2.0, 'hum', 0.06, 2.0); for (let k = 0; k < 4; k++) a(L(1) + 4.3 + k * 0.3, 'snip', 0.11); a(L(1) + 4.8, 'pop', 0.2);
// 2 the grain sinks: a slow pour-like slosh
a(L(2) + 0.3, 'fill', 0.12, 3.0); a(L(2) + 0.9, 'pop', 0.15);
// 3 days tick by
rec(L(3) + 0.1, 'clock-ticking', 0.22, 0, 3.2, 'tick', 0.1);
// 4 looks up: a rising whoosh, the distance draws
a(L(4) + 0.5, 'whoosh', 0.22); a(L(4) + 1.6, 'pop', 0.2); a(L(4) + 2.2, 'ping', 0.18);
// 5 jumps: a hop and a thud on each landing
for (let k = 0; k < 6; k++) { a(L(5) + k * 0.62 + 0.05, 'bump', 0.16); a(L(5) + k * 0.62 + 0.58, 'thud', 0.18); }
// 6 quiet, heavy
a(L(6) + 0.2, 'hum', 0.07, 2.5); a(L(6) + 1.3, 'pop', 0.15);
// 7 link hook: whoosh in, phone lands, taps
a(L(7), 'whoosh', 0.25); paper(L(7) + 0.5); for (let k = 0; k < 3; k++) a(L(7) + 2.0 + k * 1.1, 'pop', 0.2);
// 8 out of the hook into the living room
a(L(8), 'whoosh', 0.25); a(L(8) + 0.9, 'pop', 0.2);
// 9 three notes slap on
[0.2, 1.9, 3.6].forEach(dt => paper(L(9) + dt));
// 10 calendar pages tear
[0.35, 0.9, 1.45].forEach(dt => a(L(10) + dt, 'paper', 0.3));
// 11 the yawn: a low hum, the label pops
a(L(11) + 0.1, 'ping', 0.15); a(L(11) + 1.2, 'pop', 0.18);
// 12 the giant jar drops over him
a(L(12) + 0.9, 'whoosh', 0.25); a(L(12) + 1.85, 'clank', 0.35); a(L(12) + 1.9, 'thud', 0.3);
// 13 one small book drops in
a(L(13) + 0.6, 'whoosh', 0.15); a(L(13) + 1.15, 'thud', 0.22); ding(L(13) + 1.1);
// 14 books stack, labels pop
for (let k = 1; k < 6; k++) a(L(14) + k / 1.3, 'thud', 0.15); [1.4, 2.4, 3.3].forEach(dt => a(L(14) + dt, 'pop', 0.2));
// 15 more steps, out into the light
for (let k = 0; k < 10; k++) a(L(15) + k / 3.2, 'tick', 0.12); a(L(15) + 3.2, 'chime', 0.3);
// 16 the comment bubble
a(L(16) + 0.5, 'notify', 0.25);
c.sort((x, y) => x.t - y.t);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: false, cues: c }, null, 1));
console.log(c.length, 'cues');
