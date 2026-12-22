const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 3320, height: 2660 }, deviceScaleFactor: +(process.env.DSF || 1) }); p.on('console', m => console.log(m.text().slice(0,900))); p.on('pageerror', e => console.log('ERR', e.message, (e.stack||'').split('\n')[1]));
  const q = process.argv[3] || ''; await p.goto('file://' + process.cwd() + '/review.html?cols=' + (process.argv[4] || 6) + q); await p.waitForTimeout(1500);
  await p.locator('#s').screenshot({ path: process.argv[2] }); await b.close(); })();
