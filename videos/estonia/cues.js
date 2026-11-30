// Sound cues for «العبّارة إستونيا»: node cues.js → cues.json. Effects only, no music (the user's rule).
// The real radio and survivor clips (sfx/px-*.mp3) play in the gaps clips.py opened, over radio static; the storm, engine,
// metal and water recordings are the Pixabay effects from Salem Express (../salem/sfx/real-*.wav). If sfx/real-crowd.wav
// (people screaming in panic, Pixabay) exists it is used on the tilt and in the water; sfx/real-chatter.wav (a busy crowd
// talking) on Tallinn, the boarding and the passengers.
global.window = {}; eval(require('fs').readFileSync(__dirname + '/timing.js', 'utf8'));
const fs = require('fs');
const T = window.TIMING.lines, END = window.TIMING.duration, L = i => i >= T.length ? END : T[i].start, D = i => L(i + 1) - L(i), c = [];
const a = (t, fx, gain, dur, o) => c.push(Object.assign({ t: +t.toFixed(2), fx, gain }, dur ? { dur: +dur.toFixed(2) } : {}, o || {}));
const r = (t, file, gain, from, dur, o) => c.push(Object.assign({ t: +t.toFixed(2), file, gain, from: from || 0 }, dur ? { dur: +dur.toFixed(2) } : {}, o || {}));
const K = '../_templates/sketch/sfx/', S = '../salem/sfx/', E = 'sfx/';
const CROWD = fs.existsSync(__dirname + '/sfx/real-crowd.wav'), CHAT = fs.existsSync(__dirname + '/sfx/real-chatter.wav');
const loop = (t0, t1, file, gain, len) => { for (let t = t0; t < t1 - .3; t += len - 1) r(t, file, gain, 0, Math.min(len, t1 - t)); };
const CLIP = new Set(window.TIMING.clips.map(q => q.line));
window.TIMING.clips.forEach(q => { r(q.t, 'sfx/px-' + q.file + '.mp3', 1.0, 0, null, { duck: false }); if (q.file !== 'sleep') r(Math.max(0, q.t - .4), E + 'real-static.wav', 0.35, 0, D(q.line) + .8, { duck: false }); });
for (let i = 1; i < T.length; i++) if (!CLIP.has(i)) a(L(i) - 0.1, 'whoosh', 0.05);
// 0–8 the storm under the Mayday, the cold open
loop(0, L(2), S + 'real-storm.wav', 0.36, 30); a(L(1) + 1, 'creak', 0.3, 1.5);
a(L(2), 'waves', 0.2, D(2)); loop(L(2), L(3), S + 'real-engine.wav', 0.22, 20);
r(L(3) + .3, K + 'px-paper.mp3', 0.3, 0, .6); a(L(3) + D(3) * .45, 'pop', 0.3);
r(L(4), K + 'px-clock-ticking.mp3', 0.45, 0, D(4)); a(L(4) + D(4) - .6, 'thud', 0.4);
a(L(5) + .4, 'servo', 0.4, 1.4); r(L(6), S + 'real-groan.wav', 0.35, 0, D(6)); r(L(7), S + 'real-under.wav', 0.3, 0, D(7)); r(L(8), K + 'px-clock-ticking.mp3', 0.3, 0, D(8));
// 9–16 the ship, the door, the locks, the departure, the storm, the map
r(L(9) + .3, K + 'px-paper.mp3', 0.35, 0, .6); a(L(9), 'waves', 0.15, D(9)); a(L(10) + .6, 'servo', 0.45, 1.6); a(L(10) + 2.2, 'clank', 0.3);
for (let k = 0; k < 3; k++) a(L(11) + .4 + k * .5, 'clink', 0.45); r(L(12), S + 'real-harbor.wav', 0.35, 0, D(12)); loop(L(12), L(14), S + 'real-engine.wav', 0.3, 20);
if (CHAT) { r(L(8), E + 'real-chatter.wav', 0.3, 0, D(8)); r(L(12), E + 'real-chatter.wav', 0.4, 2, D(12) + D(13)); r(L(13) + D(13) - 1, E + 'real-chatter.wav', 0.15, 8, 2); }
loop(L(14), L(15), S + 'real-storm.wav', 0.4, 30); r(L(15), K + 'px-paper.mp3', 0.3, 0, .6); a(L(15), 'hum', 0.08, D(15) + D(16));
// 17–25 the bangs, the locks breaking, the visor, the water, the tilt
loop(L(17), L(23), S + 'real-storm.wav', 0.34, 30);
for (let k = 0; k < 4; k++) a(L(17) + .8 + k * D(17) / 4, 'thud', 0.55);
for (let k = 0; k < 5; k++) { a(L(18) + .6 + k * 1.1, 'clank', 0.7); a(L(18) + .62 + k * 1.1, 'thud', 0.6); }
a(L(19) + .5, 'tick', 0.3); r(L(19), S + 'real-engine.wav', 0.3, 0, D(19));
r(L(20) + D(20) * .35, S + 'real-crash.wav', 0.95, 0, 7); a(L(20) + D(20) * .4, 'boom', 0.6);
r(L(21), S + 'real-groan.wav', 0.75, 0, D(21)); r(L(21) + D(21) * .5, S + 'real-crash.wav', 0.5, 2, 4);
r(L(22), S + 'real-flood.wav', 0.7, 0, D(22) + 2);
r(L(23), S + 'real-groan.wav', 0.45, 0, D(23)); r(L(23) + 1, S + 'real-flood.wav', 0.3, 4, D(23) - 1); for (let k = 0; k < 4; k++) a(L(23) + 1.6 + k * .7, 'bump', 0.4);
r(L(24), S + 'real-groan.wav', 0.6, 0, D(24)); loop(L(24), L(26), S + 'real-storm.wav', 0.3, 30); for (let k = 0; k < 3; k++) a(L(24) + 1 + k * 1.6, 'creak', 0.35, 1.2);
if (CROWD) { r(L(23) + 2, E + 'real-crowd.wav', 0.28, 0, D(23) - 2); r(L(24), E + 'real-crowd.wav', 0.4, 2, D(24) + D(25)); }
for (let k = 0; k < 5; k++) a(L(25) + .3 + k * .6, 'bump', 0.3);
// 26–32 the radio, the blackout, the cliffhanger, the bio line kept quiet
loop(L(26), L(31), S + 'real-storm.wav', 0.3, 30); r(L(26), E + 'real-static.wav', 0.3, 0, D(26));
a(L(29) + .9, 'clank', 0.5); a(L(29) + .95, 'hum', 0.0); r(L(30), K + 'px-space-drone.mp3', 0.35, 0, D(30) + D(31) + D(32)); r(L(30), S + 'real-groan.wav', 0.5, 0, D(30));
if (CROWD) r(L(30), E + 'real-crowd.wav', 0.3, 6, D(30));
// 33–39 the capsize, the cold water, the rafts, the rescue, the survivor
loop(L(32), L(34), S + 'real-storm.wav', 0.42, 30); r(L(33), S + 'real-groan.wav', 0.75, 0, 6); r(L(33) + D(33) * .3, S + 'real-flood.wav', 0.6, 0, D(33) * .7); a(L(33) + D(33) - 1.2, 'splash', 0.6, 1.2); a(L(33) + 1, 'ping', 0.2);
r(L(34), S + 'real-under.wav', 0.45, 0, D(34)); r(L(34), K + 'px-clock-ticking.mp3', 0.3, 0, D(34));
loop(L(35), L(38), S + 'real-storm.wav', 0.4, 30); for (let k = 0; k < 5; k++) a(L(35) + .5 + k * 1.2, 'slosh', 0.3);
if (CROWD) { r(L(35), E + 'real-crowd.wav', 0.3, 10, D(35)); r(L(36), E + 'real-crowd.wav', 0.22, 14, D(36)); }
a(L(36) + .6, 'splash', 0.45, 1); a(L(37), 'rotor', 0.35, D(37)); r(L(37), S + 'real-gulls.wav', 0.15, 0, D(37));
r(L(38) - .3, S + 'real-storm.wav', 0.15, 0, D(38) + .6); r(L(39), S + 'real-under.wav', 0.2, 0, D(39));
// 40–49 the numbers, the map, the visor, the grave, the investigation, Al-Salam 98, the end
a(L(40), 'waves', 0.15, D(40) + D(41)); a(L(40) + .5, 'pop', 0.25); r(L(41) + .2, K + 'px-space-drone.mp3', 0.25, 0, D(41));
r(L(42), K + 'px-paper.mp3', 0.3, 0, .6); a(L(42) + .6, 'thud', 0.3); r(L(42) + D(42) * .5, K + 'px-pencil-scribble.mp3', 0.25, 0, 1.5);
r(L(43), S + 'real-under.wav', 0.4, 0, D(43)); r(L(44), S + 'real-groan.wav', 0.25, 0, D(44)); loop(L(45), L(46), S + 'real-under.wav', 0.42, 30);
r(L(46) + .5, K + 'px-paper.mp3', 0.3, 0, .7); a(L(46) + D(46) * .6, 'thud', 0.3); a(L(47) + D(47) * .5, 'ding', 0); r(L(47) + D(47) * .5, K + 'px-ding.mp3', 0.25, 0, 1);
a(L(48), 'waves', 0.2, D(48)); r(L(48), S + 'real-engine.wav', 0.2, 0, D(48)); r(L(49), S + 'real-gulls.wav', 0.25, 0, D(49) + 1.5); a(L(49), 'waves', 0.2, D(49) + 1.5);
fs.writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: false, cues: c.filter(q => q.gain > 0) }, null, 0));
console.log(c.length, 'cues', CROWD ? '(with screams)' : '(no screams yet)', CHAT ? '(with chatter)' : '(no chatter yet)');
