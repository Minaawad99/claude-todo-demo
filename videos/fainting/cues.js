// «لو حد فقد الوعي قدامك» sound cues: sound effects only, no music.  node cues.js && python3 ../audio/sfx.py voice.wav cues.json <mix.wav>
const fs = require('fs');
global.window = {}; eval(fs.readFileSync(__dirname + '/timing.js', 'utf8'));
const T = window.TIMING.lines, DUR = window.TIMING.duration, c = [];
const L = (i, fr) => i >= T.length ? DUR : T[i].start + (fr || 0) * (T[i].end - T[i].start), LD = i => T[i].end - T[i].start;
const KIT = '../_templates/sketch/sfx/', where = n => fs.existsSync(__dirname + '/' + KIT + 'px-' + n + '.mp3') ? KIT + 'px-' + n + '.mp3' : null;
const a = (t, fx, gain, dur) => c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), fx, gain }, dur ? { dur: +dur.toFixed(2) } : {}));
const rec = (t, n, gain, from, dur, alt, altGain) => where(n) ? c.push(Object.assign({ t: +Math.max(0, t).toFixed(2), file: where(n), gain, from: from || 0 }, dur ? { dur: +dur.toFixed(2) } : {})) : a(t, alt, altGain || gain, dur);
const swipe = t => rec(t - 0.08, 'swipe', 0.26, 0.6, 0.42, 'whoosh', 0.18);
const scribble = t => rec(t, 'pencil-scribble', 0.4, 0.75, 0.7, 'snip', 0.3);
const ding = t => rec(t, 'ding', 0.28, 0.1, 1.4, 'chime', 0.28);
const pop = t => a(t, 'pop', 0.22), tick = t => a(t, 'tick', 0.18);

// every shot change (same list as build/shots.js)
[[1, 0], [1, .52], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 0], [10, 0], [11, 0], [12, 0], [13, 0], [13, .62], [14, 0],
 [15, 0], [15, .38], [15, .6], [15, .8], [16, 0], [17, 0], [18, 0], [19, 0], [20, 0], [21, 0], [22, 0], [23, 0], [24, 0], [25, 0],
 [26, 0], [26, .38], [26, .68], [27, 0], [28, 0], [29, 0], [30, 0]].forEach(s => swipe(L(s[0], s[1])));

// 0 — he goes down
a(0.05, 'whoosh', 0.2); a(2.3, 'thud', 0.42); a(3.0, 'thud', 0.3);
// 1 — water splash / onion: wrong
a(L(1) + 0.2, 'splash', 0.32); scribble(L(1) + 0.9); scribble(L(1, .52) + 0.4);
// 2 — the clock starts
rec(L(2), 'clock-ticking', 0.18, 0, LD(2) + 0.3, 'tick', 0.15);
// 3 — bumper
a(L(3) + 0.1, 'chime', 0.28);
// 4 — the brain short of blood
a(L(4) + 0.9, 'fill', 0.12, 1.4); pop(L(4) + 0.3);
// 5 — two cards
a(L(5) + 0.15, 'paper', 0.25); a(L(5, .48), 'paper', 0.25);
// 6 — ten seconds
ding(L(6) + 0.1); rec(L(6) + 0.2, 'clock-ticking', 0.16, 0, LD(6), 'tick', 0.15);
// 7 — safe place
pop(L(7) + 0.9); pop(L(7, .62)); a(L(7, .85), 'chime', 0.18);
// 8 — tap and shout
pop(L(8) + 0.5);
// 9 — 123 on speaker
a(L(9) + 2.1, 'notify', 0.28); ding(L(9) + 2.3);
// 10 — head tilt
tick(L(10) + 0.3); tick(L(10, .35)); a(L(10, .7), 'whoosh', 0.14, 0.5);
// 11 — the airway opens
a(L(11, .6), 'intake', 0.2, 1.2);
// 12 — ten seconds of looking
rec(L(12), 'clock-ticking', 0.15, 0, LD(12), 'tick', 0.15); tick(L(12) + 0.1); tick(L(12) + 0.6);
// 13 — legs up, collar
ding(L(13) + 1.0); tick(L(13, .62) + 0.2);
// 14 — blood back to the brain
a(L(14) + 0.2, 'fill', 0.12, 1.3); a(L(14, .55), 'chime', 0.2);
// 15 — recovery position labels
[0, .38, .6, .8].forEach(fr => tick(L(15, fr) + 0.1));
// 16 — out of the mouth
a(L(16) + 1.9, 'drip', 0.2);
// 17 — the gasp
a(L(17) + 0.2, 'whoosh', 0.2, 0.8); a(L(17, .5), 'hum', 0.08, 2.0);
// 18 — bio line
a(L(18) + 0.05, 'pop', 0.25); a(L(18) + 1.5, 'tick', 0.22); a(L(18) + 2.3, 'tick', 0.22);
// 19 — heart stopped
a(L(19, .45), 'thud', 0.25);
// 20 — hand placement
pop(L(20) + 0.5); tick(L(20) + 0.7); tick(L(20, .45)); a(L(20, .75), 'chime', 0.15);
// 21–22 — compressions: a soft thump on every push at 110 a minute
for (let t = L(21); t < L(23) - 0.2; t += 60 / 110) a(t, 'thud', 0.09, 0.25);
a(L(22, .45), 'beep', 0.16);
// 23 — the AED talks
tick(L(23) + 0.3); tick(L(23) + 0.9); a(L(23, .5), 'beep', 0.2);
// 24 — spoon: no
scribble(L(24, .75));
// 25 — the tongue can't be swallowed
pop(L(25) + 1.0); a(L(25, .5), 'snip', 0.2);
// 26 — three don'ts
scribble(L(26) + 0.3); scribble(L(26, .38) + 0.2); scribble(L(26, .68) + 0.2);
// 27 — summary chips
[0, .1, .2, .33, .55, .72].forEach(fr => a(L(27) + fr * LD(27), 'paper', 0.18));
// 28 — the rib
a(L(28, .35), 'snip', 0.2);
// 29 — sign-off
ding(L(29) + 0.3);
// 30 — ask box
a(L(30) + 0.1, 'chime', 0.25);

c.sort((x, y) => x.t - y.t);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: false, cues: c }, null, 1));
console.log(c.length + ' cues');
