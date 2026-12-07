// Lays the Arabic + English leader-line labels over a Blender render. node compose.js A|B
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const L = process.argv[2], dir = __dirname, A = L !== 'B';
const an = JSON.parse(fs.readFileSync(path.join(dir, `out/anchors_${L}.json`)));
const img = 'data:image/png;base64,' + fs.readFileSync(path.join(dir, `out/render_${L}.png`)).toString('base64');
// [anchor, text x, text y, side, arabic html, english html]
const labels = [
  ['speaker', 760, 205, 'r', 'سمّاعة', '<b>Speaker</b>'],
  ['led', 760, 330, 'r', 'لمبة <k>الإنذار</k>', '<b>Alarm</b> light'],
  ['front_shell', 680, 1490, 'r', 'الغطا <k>البلاستيك</k>', 'Plastic <b>shell</b>', [900, 1390], [960, 1488]],
  ['back_shell', 40, 360, 'l', 'ضهر البوابة', 'Back <b>cover</b>'],
  ['coil', 640, 1640, 'r', 'سلك <k>نحاس</k> ملفوف<br><small>الودن والبُق</small>', '<b>Copper coil</b>: the ear and the mouth'],
  ['pcb', 40, 1700, 'l', 'البوردة = <k>العقل</k>', 'Circuit <b>board</b>: the brain'],
];
const ink = A ? '#2a2016' : '#f4f1ea', halo = A ? '#eee5d0' : '#07080b', key = A ? '#bd552f' : '#ffcf3a', en = A ? '#4a6f8a' : '#9fc2e0';
const html = `<html><head><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@700;800&family=Noto+Sans:wght@600;800&display=swap" rel="stylesheet">
<style>body{margin:0;width:1080px;height:1920px;position:relative;overflow:hidden;background:${A ? '#eee5d0' : '#07080b'}}
.l{position:absolute;width:400px;font:800 44px/1.25 "Noto Sans Arabic";color:${ink};direction:rtl;
 text-shadow:0 0 6px ${halo},0 0 6px ${halo},0 0 12px ${halo}}
.l.r{text-align:left;width:max-content;max-width:330px}.l.r .en{text-align:left}.l.l .en{text-align:right}.l.l{text-align:right}
.l small{font-size:32px;font-weight:700;opacity:.8}.l k{color:${key}}
.l .en{display:block;direction:ltr;font:600 26px/1.3 "Noto Sans";color:${en};margin-top:4px}.l .en b{font-weight:800;color:${key}}
.tag{position:absolute;left:0;right:0;top:60px;text-align:center;font:800 40px "Noto Sans Arabic";color:${ink};direction:rtl}
.tag span{display:block;font:600 26px "Noto Sans";color:${en}}</style></head><body>
<svg width="1080" height="1920" style="position:absolute;inset:0">
${A ? '<defs><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" stroke="#e1d5ba" stroke-width="1.3" fill="none"/></pattern></defs><rect width="1080" height="1920" fill="url(#g)"/>' : ''}
<image href="${img}" width="1080" height="1920"/>
${labels.map(([k, x, y, s, , , aa, st]) => { const [ax, ay] = aa || an[k]; let tx = s === 'r' ? x - 10 : x + 380 + 10, ty = y + 28; if (st) [tx, ty] = st;
  return `<path d="M${tx} ${ty} L${ax} ${ay}" stroke="${halo}" stroke-width="7" fill="none"/><path d="M${tx} ${ty} L${ax} ${ay}" stroke="${ink}" stroke-width="2.6" fill="none"/><circle cx="${ax}" cy="${ay}" r="8" fill="${key}" stroke="${halo}" stroke-width="3"/>`; }).join('')}
</svg>
<div class="tag">${{A:'عينة أ: Blender بشكل الاسكتش',B:'عينة ب: Blender واقعي',C:'المختار: Blender واقعي على ورقنا'}[L]}<span>${{A:'Sample A: Blender, sketch look',B:'Sample B: Blender, realistic',C:'Chosen: realistic Blender on our paper'}[L]}</span></div>
${labels.map(([k, x, y, s, ar, e]) => `<div class="l ${s}" style="left:${x}px;top:${y}px">${ar}<span class="en">${e}</span></div>`).join('')}
</body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(dir, `sample-${L}.png`) }); await b.close(); })();
