// node motion.js FRAMESDIR part parts  → jpg frames at 30 fps
const { chromium } = require('playwright');
(async () => { const [, , d, k, n] = process.argv; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  p.on('pageerror', e => console.log('ERR', e.message)); await p.goto('file://' + __dirname + '/motion.html'); await p.waitForTimeout(800); const N = Math.round(23.7 * 30);
  for (let i = +k; i < N; i += +n) { await p.evaluate(t => frame(t), i / 30); await p.screenshot({ path: `${d}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 93 }); } await b.close(); })();
