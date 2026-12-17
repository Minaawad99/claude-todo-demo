const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 3500, height: 3200 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.goto('file://' + process.cwd() + '/review.html?cols=' + (process.argv[3] || 6) + (process.argv[4] || '')); await p.waitForTimeout(2500);
  await p.locator('#s').screenshot({ path: process.argv[2] }); await b.close(); })();
