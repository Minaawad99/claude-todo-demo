// The hook lines (0–2) over the full-screen Gemini clip: one caption per line, no card behind it, the words coming in one by one with the
// voice, the English line under it. Writes <out>/L<line>_<k>.png (k words shown), 1080×460, transparent, and words.json
// with each word's start time (its place in the line, as build.py times the hook card).  node hook_caps.js <out_dir>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const OD = process.argv[2]; fs.mkdirSync(OD, { recursive: true });
global.window = {}; eval(fs.readFileSync(path.join(__dirname, '../timing.js'), 'utf8'));
const LN = window.TIMING.lines, script = fs.readFileSync(path.join(__dirname, '../script.txt'), 'utf8').split('\n').filter(l => l.trim());
const en = fs.readFileSync(path.join(__dirname, '../en.txt'), 'utf8').split('\n');
const KEY = { 0: { 'مادفعتش؟': '#ffb057' }, 1: { 'مابتعرفش.': '#ffb057' }, 2: { 'بتسمع.': '#7cc4f5' } };
const html = `<html><head><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@700;800&family=Noto+Sans:wght@600;800&display=swap" rel="stylesheet">
<style>body{margin:0;width:1080px;height:460px;background:transparent;display:flex;align-items:flex-end;justify-content:center}
#c{margin:0 40px 30px;text-align:center;max-width:1000px}   /* no card: the user's rule, nothing may cover the hook's picture */
#a{font:800 58px/1.4 "Noto Sans Arabic";color:#fff;direction:rtl;-webkit-text-stroke:12px #14110d;paint-order:stroke fill;text-shadow:0 5px 14px #000c}#a span{opacity:0}#a span.on{opacity:1}
#e{font:700 34px/1.35 "Noto Sans";color:#cfe3f2;margin-top:8px;-webkit-text-stroke:8px #14110d;paint-order:stroke fill;text-shadow:0 4px 10px #000c}#e b{color:#ffb057;font-weight:800}</style></head>
<body><div id="c"><div id="a"></div><div id="e"></div></div></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 460 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  const words = {};
  for (let i = 0; i < 3; i++) {
    const ws = script[i].trim().split(/\s+/), total = script[i].trim().length, l = LN[i]; let pos = 0;
    words[i] = ws.map(w => { const t = l.start + (l.end - l.start) * pos / total; pos += w.length + 1; return +t.toFixed(3); });
    const e = en[i].replace(/\*([^*]+)\*/g, '<b>$1</b>');
    for (let k = 0; k <= ws.length; k++) {
      await p.evaluate(({ ws, k, key, e }) => {
        document.getElementById('a').innerHTML = ws.map((w, j) => `<span class="${j < k ? 'on' : ''}" style="${key[w] ? 'color:' + key[w] : ''}">${w}</span>`).join(' ');
        document.getElementById('e').innerHTML = e; document.getElementById('e').style.opacity = k ? 1 : 0;
      }, { ws, k, key: KEY[i] || {}, e });
      await p.screenshot({ path: path.join(OD, `L${i}_${k}.png`), omitBackground: true });
    }
  }
  fs.writeFileSync(path.join(OD, 'words.json'), JSON.stringify(words));
  await b.close();
})();
