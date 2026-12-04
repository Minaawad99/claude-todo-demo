// Sound cues from the line timings: node cues.js → cues.json. Sound effects only (no music): an engine/road bed in the
// driving shots, the indicator relay ticking in step with the blinking lamps (shots.js blink(): 1.5 Hz, on 52 %),
// whooshes for cars passing, pops for tags. No recorded clips: everything is synthesized by audio/sfx.py.
global.window = {}; eval(require('fs').readFileSync(__dirname + '/timing.js', 'utf8'));
const T = window.TIMING.lines, L = i => i >= T.length ? window.TIMING.duration : T[i].start, D = i => L(i + 1) - L(i), c = [];
const a = (t, fx, gain, dur) => c.push(Object.assign({ t: +t.toFixed(2), fx, gain }, dur ? { dur: +dur.toFixed(2) } : {}));
// the relay clicks when a lamp turns on and when it turns off (same clock as blink(t, ph) in shots.js)
const ticks = (t0, t1, g, ph) => { ph = ph || 0; for (let n = Math.ceil(t0 * 1.5 + ph); n / 1.5 - ph / 1.5 < t1; n++) { const on = (n - ph) / 1.5, off = on + 0.52 / 1.5; if (on >= t0 && on < t1) a(on, 'tick', g); if (off >= t0 && off < t1) a(off, 'tick', g * 0.7); } };
const road = (i, g) => a(L(i), 'idle', g || 0.22, D(i) + 0.1);
const pop = (i, u, g) => a(L(i) + u, 'pop', g || 0.55);
for (let i = 1; i < T.length; i++) a(L(i) - 0.08, 'whoosh', 0.25);
road(0); ticks(L(0), L(1), 0.35); pop(0, 0.6); a(L(0) + 1.0, 'whoosh', 0.4);
road(1); { const d = D(1) / 3; a(L(1) + 0.3, 'ping', 0.35); a(L(1) + 0.8, 'ping', 0.35); ticks(L(1) + d, L(1) + 3 * d, 0.45); pop(1, 0.3); pop(1, d + 0.3); pop(1, 2 * d + 0.3); }
a(L(2), 'hum', 0.15, D(2)); pop(2, 0.8);
road(3, 0.18); pop(3, 0.2, 0.8); a(L(3) + 0.25, 'chime', 0.5); ticks(L(3), L(4), 0.25);
pop(4, 0.4); a(L(4) + 0.9, 'thud', 0.4); pop(4, 1.8);
road(5); a(L(5) + 1.2, 'ping', 0.4); a(L(5) + 1.75, 'ping', 0.4); pop(5, 1.3);
road(6, 0.16); { const d = D(6) / 3; ticks(L(6), L(6) + d, 0.35); pop(6, 0.3); a(L(6) + d, 'beep', 0.15); pop(6, d + 0.3); pop(6, 2 * d + 0.3); }
a(L(7), 'idle', 0.25, D(7)); a(L(7) + 0.2, 'creak', 0.3); pop(7, 0.2);
a(L(8), 'hum', 0.15, D(8)); pop(8, 0.4); pop(8, 1.8); a(L(8) + 1.4, 'bump', 0.3);
road(9, 0.18); a(L(9) + 0.3, 'whoosh', 0.45); pop(9, 0.5); pop(9, 1.5);
a(L(10), 'hum', 0.12, D(10)); a(L(10) + 0.1, 'zap', 0.2); for (let k = 0; k < 5; k++) a(L(10) + 0.7 + k * (D(10) - 0.8) / 5, 'tick', 0.5); pop(10, 1.0);
road(11, 0.24); pop(11, Math.max(0.8, D(11) - 2.2), 0.7);
a(L(12) + 0.3, 'beep', 0.15); a(L(12) + D(12) * 0.55, 'clank', 0.35); a(L(12) + D(12) * 0.55 + 0.4, 'chime', 0.35); pop(12, 1.2); pop(12, 0.6);
road(13); for (let k = 0; k < 6; k++) { const b = L(13) + k * 1.4; if (b < L(14)) { a(b + 0.2, 'ping', 0.3); a(b + 0.62, 'ping', 0.3); } } pop(13, 0.5); pop(13, 1.4);
road(14); ticks(L(14), L(14) + 2.2, 0.4); a(L(14) + 1.4, 'whoosh', 0.55); pop(14, 0.4); pop(14, 1.2);
a(L(15), 'idle', 0.18, D(15)); ticks(L(15), L(16), 0.45); pop(15, 0.4); pop(15, 1.8);
road(16, 0.24); a(L(16) + 0.3, 'rev', 0.25); pop(16, 0.4, 0.8);
a(L(17) + 0.05, 'wipe', 0.35); a(L(17) + 1.25, 'pop', 0.7); a(L(17) + 1.45, 'notify', 0.35);
road(18, 0.24); a(L(18) + 0.4, 'whoosh', 0.3); pop(18, 0.4); pop(18, 1.4); a(L(18) + 0.6, 'beep', 0.12);
road(19); ticks(L(19), L(20), 0.45); a(L(19) + 0.5, 'chime', 0.35); a(L(19) + 1.6, 'whoosh', 0.45); pop(19, 0.4);
road(20); ticks(L(20), L(21), 0.45); a(L(20) + 0.5, 'beep', 0.2); a(L(20) + D(20) - 0.6, 'whoosh', 0.5); pop(20, 0.4);
road(21); ticks(L(21), L(22), 0.3); pop(21, 0.4); pop(21, 1.6);
road(22, 0.26); for (let k = 0; k < Math.floor(D(22) / 0.5); k++) a(L(22) + 0.05 + k * 0.5, 'ping', 0.3); a(L(22) + 1.4, 'whoosh', 0.5); pop(22, 0.6, 0.8);
road(23); ticks(L(23) + 0.6, L(23) + 3.0, 0.45); a(L(23) + D(23) * 0.62, 'ping', 0.45); pop(23, 0.8); pop(23, D(23) * 0.62 + 0.1);
road(24, 0.2); ticks(L(24), L(24) + D(24) * 0.45, 0.25); pop(24, 0.3); pop(24, D(24) * 0.5); a(L(24) + D(24) * 0.5, 'chime', 0.35);
road(25); ticks(L(25), L(25) + D(25) + 1.2, 0.35); pop(25, 0.4, 0.7);
c.sort((x, y) => x.t - y.t);
require('fs').writeFileSync(__dirname + '/cues.json', JSON.stringify({ bed: false, cues: c }, null, 1));
console.log(c.length, 'cues');
