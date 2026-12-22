// node shot.js out.png [&only=1,2&t=1.3] [cols]
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 4000, height: 3600 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('ERR', e.message)); await p.goto('file://' + __dirname + '/review.html?cols=' + (process.argv[4] || 6) + (process.argv[3] || '')); await p.waitForTimeout(1200);
  await p.locator('#s').screenshot({ path: process.argv[2] }); await b.close(); })();
