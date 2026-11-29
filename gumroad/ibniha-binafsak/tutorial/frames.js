// Capture a starter-episode clip as JPG frames for the phone mock-ups: node frames.js <abs starter index.html> <out dir> <line> <seconds> <fps>  (clipA: line 1, 9 s; clipB: line 19, 7 s; 20 fps)
const { chromium } = require('playwright');
(async () => { const [, , html, out, line, secs, fps] = process.argv; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 1.5 });
  await p.goto('file://' + html); await p.waitForTimeout(1500);
  const t0 = await p.evaluate(i => TIMING.lines[i].start, +line); const n = Math.round(secs * fps);
  for (let k = 0; k < n; k++) { await p.evaluate(t => renderAt(t), t0 + k / fps); await p.screenshot({ path: out + '/' + String(k).padStart(3, '0') + '.jpg', type: 'jpeg', quality: 78 }); }
  await b.close(); })();
