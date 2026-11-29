// Print guide.html to an A4 PDF and report the space left above each footer: node pdf.js <abs guide.html> <out.pdf>
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[2], { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const over = await p.evaluate(() => [...document.querySelectorAll('.page')].map((pg, i) => { const f = pg.querySelector('.foot'); const lim = f ? f.getBoundingClientRect().top : pg.getBoundingClientRect().bottom; let m = 0; pg.querySelectorAll('p,li,pre,table,.box,.stage,.shots,.tabs').forEach(e => { if (e.closest('.foot')) return; m = Math.max(m, e.getBoundingClientRect().bottom); }); return [i + 1, Math.round(lim - m)]; }));
  console.log('space left above footer (px) per page:', JSON.stringify(over));
  await p.pdf({ path: process.argv[3], format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close(); })();
