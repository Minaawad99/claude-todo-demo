const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 4000, height: 2700 }, deviceScaleFactor: 1 });
  p.on('console', m => console.log('console:', m.text())); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + process.cwd() + '/review.html?cols=' + (process.argv[4] || 6) + (process.argv[3] || '')); await p.waitForTimeout(2500);
  await p.locator('#s').screenshot({ path: process.argv[2] }); await b.close(); })();
