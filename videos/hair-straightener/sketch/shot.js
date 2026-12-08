const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2660, height: 1800 } });
  const q = process.argv[2] || ''; await p.goto('file://' + __dirname + '/review.html' + q); await p.waitForTimeout(1500);
  const el = await p.$('#s'); await el.screenshot({ path: process.argv[3] || '/tmp/claude-0/s/076190773866/scratchpad/rev.png' }); await b.close(); })();
