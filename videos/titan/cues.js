// Sound cues for «الغواصة تايتن»: node cues.js → cues.json. Effects only, no music (the user's rule).
// The three real clips (sfx/px-*.mp3: CBS 2022, two US Coast Guard / recovery briefings) play in the gaps clips.py opened.
global.window = {}; eval(require('fs').readFileSync(__dirname + '/timing.js', 'utf8'));
const T = window.TIMING.lines, END = window.TIMING.duration, L = i => i >= T.length ? END : T[i].start, D = i => L(i + 1) - L(i), c = [];
const a = (t, fx, gain, dur, o) => c.push(Object.assign({ t: +t.toFixed(2), fx, gain }, dur ? { dur: +dur.toFixed(2) } : {}, o || {}));
const r = (t, file, gain, from, dur, o) => c.push(Object.assign({ t: +t.toFixed(2), file, gain, from: from || 0 }, dur ? { dur: +dur.toFixed(2) } : {}, o || {}));
const K = '../_templates/sketch/sfx/';
const CLIP = new Set(window.TIMING.clips.map(q => q.line));
window.TIMING.clips.forEach(q => { r(q.t, 'sfx/px-' + q.file + '.mp3', 1.0, 0, null, { duck: false }); r(Math.max(0, q.t - 0.2), K + 'px-space-drone.mp3', 0.25, 0, D(q.line) + 0.4); });
for (let i = 1; i < T.length; i++) if (!CLIP.has(i) && i !== 38) a(L(i) - 0.1, 'whoosh', 0.08);
// Real recordings the user sent (Pixabay): sonar, creaks, underwater explosion, deep-sea ambience, plane flyby.
const sonar = (t, g) => r(t, 'sfx/px-sonar-ping.mp3', g * 3.2, 0, 1.5);
let ck = 0; const creak = (t, g, d) => { ck++; r(t, ck % 2 ? 'sfx/px-creak.mp3' : 'sfx/px-boat-creak.mp3', g * 1.1, 0, Math.min(d || 1.8, ck % 2 ? 3.3 : 1.6)); };
const boom = (t, g, d) => r(t, 'sfx/px-underwater-explosion.mp3', g, 0, d || 4);
const amb = (t0, t1, g) => { for (let t = t0; t < t1 - 0.5; t += 78) r(t, 'sfx/px-deep-ambience.mp3', g, 2, Math.min(78, t1 - t)); };
// 0–8 the hook, the dive, the price, the question
for (let k = 0; k < 3; k++) sonar(0.6 + k * 2.2, 0.12);
a(L(1), 'hum', 0.1, D(1)); a(L(2), 'waves', 0.2, D(2)); a(L(2) + 0.4, 'motor', 0.15, D(2) - 0.4);
r(L(3), K + 'px-space-drone.mp3', 0.3, 0, D(3)); sonar(L(3) + 0.6, 0.25); sonar(L(3) + 2.4, 0.18);
a(L(4) + D(4) * 0.55, 'clink', 0.3); a(L(4) + D(4) * 0.55 + 0.15, 'clink', 0.2, null, { f: 2100 });
creak(L(5), 0.3, 2.2); a(L(5) + D(5) * 0.5, 'bell', 0.25, 2, { f: 220 });
r(L(6), K + 'px-clock-ticking.mp3', 0.35, 0, D(6)); a(L(6) + D(6) * 0.55, 'pop', 0.25);
r(L(7), K + 'px-space-drone.mp3', 0.35, 0, D(7)); boom(L(7) + 0.3, 0.15, 2.5);
a(L(8), 'hum', 0.08, D(8));
// 9–23 Rush, the sub, the warnings
a(L(9) + 0.5, 'pop', 0.2); r(L(10), K + 'px-space-drone.mp3', 0.3, 0, D(10)); sonar(L(10) + 1, 0.2);
a(L(11) + 0.6, 'servo', 0.25); a(L(11) + D(11) * 0.55, 'pop', 0.2); a(L(11) + D(11) * 0.62, 'pop', 0.2);
a(L(12) + 0.5, 'pop', 0.25); a(L(12) + D(12) * 0.6, 'pop', 0.2);
for (let k = 0; k < 8; k++) a(L(13) + 0.4 + k * 0.25, 'clank', 0.18); a(L(13) + D(13) * 0.7, 'thud', 0.4);
a(L(14) + 0.6, 'snip', 0.3); a(L(14) + D(14) * 0.45, 'pop', 0.25); a(L(14) + 1.2, 'beep', 0.15); a(L(14) + 1.6, 'beep', 0.15);
r(L(15) + 0.2, K + 'px-paper.mp3', 0.4, 0, 0.6); a(L(15) + D(15) * 0.7, 'thud', 0.35);
a(L(16) + 0.3, 'notify', 0.3); a(L(16) + D(16) * 0.5, 'beep', 0.25);
creak(L(17), 0.25, 2); a(L(18) + 0.2, 'bell', 0.25, 2, { f: 330 });
a(L(19) + 0.6, 'thud', 0.3); a(L(20), 'hum', 0.1, D(20));
r(L(22), K + 'px-space-drone.mp3', 0.3, 0, D(22)); boom(L(22) + D(22) * 0.55, 0.35, 2.2); creak(L(22) + D(22) * 0.55 + 0.05, 0.5, 1.4);
a(L(23), 'beep', 0.2); a(L(23) + 1, 'beep', 0.2); creak(L(23) + D(23) * 0.5, 0.3, 1.6);
// 23–30 the morning, the five, the dive
a(L(24), 'waves', 0.2, D(24)); a(L(24) + 0.4, 'motor', 0.12, D(24)); a(L(24) + D(24) * 0.6, 'clank', 0.3);
a(L(25) + 0.3, 'pop', 0.2); a(L(25) + D(25) * 0.4, 'pop', 0.2); a(L(26) + 0.3, 'pop', 0.2); 
a(L(27) + 0.3, 'pop', 0.2); a(L(27) + D(27) * 0.55, 'pop', 0.2);
a(L(28), 'hum', 0.1, D(28)); a(L(28) + D(28) * 0.55, 'bell', 0.2, 2, { f: 440 });
for (let k = 0; k < 6; k++) a(L(29) + 0.6 + k * 0.28, 'snip', 0.15); a(L(29) + D(29) * 0.6, 'pop', 0.2);
a(L(30), 'waves', 0.2, D(30)); a(L(30) + D(30) * 0.6, 'bell', 0.2, 2, { f: 262 });
a(L(31), 'fill', 0.3, D(31)); a(L(31) + 0.5, 'splash', 0.4); r(L(31) + 0.6, K + 'px-space-drone.mp3', 0.3, 0, D(31)); sonar(L(31) + 1.8, 0.2);
// 31–35 the messages, the silence, the countdown
a(L(32) + 0.5, 'notify', 0.25); a(L(32) + D(32) * 0.5, 'notify', 0.25); sonar(L(32) + 1.2, 0.15);
a(L(33) + 0.4, 'beep', 0.3); a(L(33) + D(33) * 0.6, 'notify', 0.3); creak(L(33) + D(33) * 0.6 + 0.4, 0.25, 1.2);
a(L(34) + 0.4, 'beep', 0.3); a(L(34) + 1.0, 'zap', 0.25); r(L(34) + 1.0, K + 'px-space-drone.mp3', 0.4, 0, D(34));
a(L(35), 'waves', 0.15, D(35)); a(L(35), 'wind', 0.1, D(35)); sonar(L(35) + 1, 0.15); sonar(L(35) + 3, 0.1);
r(L(36), K + 'px-clock-ticking.mp3', 0.45, 0, D(36)); a(L(36) + 0.3, 'beep', 0.3);
// 36–37 the link hook (blur, the phone, the tap, back)
a(L(37), 'whoosh', 0.2); a(L(37) + D(37) * 0.55, 'pop', 0.4); a(L(37) + D(37) * 0.58, 'notify', 0.2); a(L(38), 'whoosh', 0.2);
// 38–46 the search, the noises, the debris
r(L(39), K + 'px-clock-ticking.mp3', 0.35, 0, D(39)); a(L(39), 'hum', 0.1, D(39));
r(L(40) - 0.3, 'sfx/px-plane-flyby.mp3', 0.45, 2, D(40) + 0.6); a(L(40), 'waves', 0.15, D(40));
r(L(41), K + 'px-space-drone.mp3', 0.3, 0, D(41)); for (let k = 0; k < 6; k++) a(L(41) + 0.6 + k * 0.45, 'thud', 0.25);
a(L(42), 'hum', 0.1, D(42)); a(L(42) + 0.3, 'snip', 0.2);
a(L(44), 'servo', 0.3, 2); r(L(44), K + 'px-space-drone.mp3', 0.35, 0, D(44)); a(L(44) + 0.8, 'beep', 0.2);
a(L(45) + 0.4, 'clank', 0.35); a(L(45) + D(45) * 0.5, 'thud', 0.3); a(L(45), 'fill', 0.15, D(45));
a(L(46), 'hum', 0.1, D(46));
// 47–50 the implosion, the five, the Navy, four days
creak(L(48) + 0.4, 0.6, 1.6); boom(L(48) + D(48) * 0.4, 0.8, 5); a(L(48) + D(48) * 0.4 + 0.1, 'thud', 0.6); a(L(48) + D(48) * 0.4 + 0.3, 'fill', 0.3, 2);
r(L(49), K + 'px-space-drone.mp3', 0.4, 0, D(49)); a(L(49) + 0.5, 'bell', 0.3, 2.5, { f: 220 });
a(L(50) + 0.3, 'beep', 0.2); boom(L(50) + D(50) * 0.45, 0.25, 3); a(L(50), 'hum', 0.1, D(50));
r(L(51), K + 'px-clock-ticking.mp3', 0.35, 0, D(51)); a(L(51), 'waves', 0.15, D(51));
// 51–55 the ending
creak(L(52), 0.3, 2.2); r(L(52), K + 'px-space-drone.mp3', 0.35, 0, D(52)); a(L(52) + D(52) * 0.5, 'bell', 0.25, 2.5, { f: 220 });
r(L(53) + 0.3, K + 'px-paper.mp3', 0.4, 0, 0.6); a(L(53) + D(53) * 0.4, 'thud', 0.4);
a(L(54), 'hum', 0.1, D(54)); a(L(54) + D(54) * 0.6, 'bell', 0.3, 2.5, { f: 196 });
r(L(55), K + 'px-space-drone.mp3', 0.35, 0, D(55)); c.push({ t: +(L(55) + 0.6).toFixed(2), fx: 'bell', gain: 0.3, dur: 2.5, f: 330 });
a(L(56), 'waves', 0.2, D(56)); a(L(56) + 0.4, 'pop', 0.3);
// deep-sea bed under the underwater stretches
amb(L(3), L(4), 0.1); amb(L(10), L(12), 0.09); amb(L(31), L(37), 0.09); amb(L(38), L(40), 0.09); amb(L(44), L(46), 0.1); amb(L(48), L(52), 0.1); amb(L(55), L(56), 0.08);
require('fs').writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: false, cues: c }, null, 1)); console.log(c.length, 'cues');
