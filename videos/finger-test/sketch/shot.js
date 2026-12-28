// node shot.js out.jpg "&only=1,2&src=panels.js" cols [scale]
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] }); const p = await b.newPage({ viewport: { width: 3320, height: 2660 }, deviceScaleFactor: +(process.argv[5] || 1) });
  p.on('pageerror', e => console.log('ERR', e.message)); const q = process.argv[3] || ''; await p.goto('file://' + __dirname + '/review.html?cols=' + (process.argv[4] || 6) + q); await p.waitForFunction(() => window.__ready, null, { timeout: 90000 });
  await p.locator('#s').screenshot({ path: process.argv[2], type: process.argv[2].endsWith('png') ? 'png' : 'jpeg', ...(process.argv[2].endsWith('png') ? {} : { quality: 92 }) }); await b.close(); })();
