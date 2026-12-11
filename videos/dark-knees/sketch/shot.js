const { chromium } = require('playwright');
(async () => { const [,, page, out, q] = process.argv; const b = await chromium.launch(); const p = await b.newPage({ deviceScaleFactor: 1 });
  await p.goto('file://' + require('path').resolve(page) + (q || '')); await p.waitForTimeout(1500);
  const el = await p.$('svg'); await el.screenshot({ path: out }); await b.close(); })();
