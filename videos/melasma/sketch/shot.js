// node shot.js out.jpg [query, e.g. "&only=1,2"] [columns]   DSF=2 for a sheet people will see
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 3320, height: 2660 }, deviceScaleFactor: +(process.env.DSF || 1) });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && console.log('CON', m.text()));
  await p.goto('file://' + __dirname + '/review.html?cols=' + (process.argv[4] || 6) + (process.argv[3] || '')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.locator('#s').screenshot(/jpg$/.test(process.argv[2]) ? { path: process.argv[2], type: 'jpeg', quality: 88 } : { path: process.argv[2] }); await b.close(); })();
