// Shot 3 overlay: graph paper under the render, «بيتمط / بيتكمش» arrows on the strip ends in slow motion,
// a «بالبطيء + مكبّرة» tag, and a counter that runs up to 58,000 a second as the strip blurs.
// node compose_strip.js <render_dir> <out_dir>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [, , RD, OD] = process.argv; fs.mkdirSync(OD, { recursive: true });
const an = JSON.parse(fs.readFileSync(path.join(RD, 'anchors.json')));
const st = JSON.parse(fs.readFileSync(path.join(RD, 'stretch.json')));
const files = fs.readdirSync(path.join(RD, 'frames')).filter(f => f.endsWith('.png')).sort();
const PAPER = '#eee5d0', INK = '#2a2016', KEY = '#bd552f', EN = '#4a6f8a';
const html = `<html><head><link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@700;800&family=Noto+Sans:wght@600;800&family=Lalezar&display=swap" rel="stylesheet">
<style>body{margin:0;width:1080px;height:1920px;position:relative;overflow:hidden;background:${PAPER}}
.l{position:absolute;font:800 46px/1.25 "Noto Sans Arabic";color:${INK};direction:rtl;text-shadow:0 0 6px ${PAPER},0 0 6px ${PAPER},0 0 12px ${PAPER}}
.l k{color:${KEY}}.l .en{display:block;direction:ltr;font:600 27px/1.3 "Noto Sans";color:${EN};margin-top:4px}.l .en b{font-weight:800;color:${KEY}}
#tag{position:absolute;left:600px;top:${process.env.TAG_Y || 110}px;width:400px;text-align:right;background:${PAPER};border:4px solid ${INK};border-radius:28px;padding:14px 22px;box-shadow:0 8px 0 ${INK};text-shadow:none}
#cnt{position:absolute;left:600px;top:${process.env.CNT_Y || 1500}px;width:440px;text-align:center;background:${PAPER};border:4px solid ${INK};border-radius:28px;padding:18px 0 14px;box-shadow:0 8px 0 ${INK}}
#num{font:64px/1 Lalezar;color:${KEY};direction:ltr}#unit{font:800 36px/1.3 "Noto Sans Arabic";color:${INK};direction:rtl}
#cnt .en{font:600 27px/1.3 "Noto Sans";color:${EN}}#cnt .en b{color:${KEY}}</style></head><body>
<svg width="1080" height="1920" style="position:absolute;inset:0"><defs><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" stroke="#e1d5ba" stroke-width="1.3" fill="none"/></pattern>
<marker id="ah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${KEY}"/></marker></defs>
<rect width="1080" height="1920" fill="url(#g)"/><image id="im" width="1080" height="1920"/><g id="ov"></g></svg>
<div class="l" id="tag" style="opacity:0">تصوير <k>بطيء</k> جدًا<br><span style="font-size:32px">والحركة <k>مكبّرة</k></span><span class="en">Very <b>slow motion</b>, movement <b>enlarged</b></span></div>
<div class="l" id="sl" style="left:740px;top:880px;width:max-content;text-align:left;opacity:0"><span id="slw">بيتمط</span><span class="en" id="sle">Stretches</span></div>
<div id="cnt" style="opacity:0"><div id="num">0</div><div id="unit">مرة في <span style="color:${KEY}">الثانية</span></div><div class="en">times a <b>second</b></div></div>
</body></html>`;
const fade = (n, a, b) => Math.max(0, Math.min(1, (n - a) / 8, b ? (b - n) / 8 : 1));
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: process.env.PANEL ? { width: 990, height: 1215 } : { width: 1080, height: 1920 } });
  await p.setContent(html, { waitUntil: 'networkidle' });
  if (process.env.PANEL) await p.evaluate((PT) => { window.__PT = PT;   // PANEL=1: lay the shot into the sketch template's panel (990×1215 at 3×), grid matched to it
    const w = document.createElement('div'); w.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:0 0;transform:' + (window.__PT != null ? `translate(0px,${-window.__PT * 990 / 1080}px) scale(${990 / 1080})` : 'translate(90px,-112.5px) scale(.75)');
    [...document.body.children].forEach(c => w.appendChild(c));
    w.querySelectorAll('rect').forEach(r => { if ((r.getAttribute('fill') || '').includes('#g')) r.remove(); });
    document.body.style.cssText = 'margin:0;width:990px;height:1215px;position:relative;overflow:hidden;background:#eee5d0';
    document.body.innerHTML = '<svg width="990" height="1215" viewBox="0 0 640 785.45" style="position:absolute;inset:0"><defs><pattern id="pg" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0 H0 V48" stroke="#e1d5ba" stroke-width="1.3" fill="none"/></pattern></defs><rect width="640" height="786" fill="url(#pg)"/></svg>';
    document.body.appendChild(w);
    if (window.__PT == null) {   // contain mode: feather the render's left/right edges so the shadow floor melts into the paper
      const sv = w.querySelector('svg'), d = sv.querySelector('defs');
      d.insertAdjacentHTML('beforeend', '<linearGradient id="fg"><stop offset="0" stop-color="#000"/><stop offset=".13" stop-color="#fff"/><stop offset=".87" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="fm" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><rect width="1080" height="1920" fill="url(#fg)"/></mask>');
      sv.querySelector('#im').setAttribute('mask', 'url(#fm)');
    }
  }, process.env.PANEL_TOP ? +process.env.PANEL_TOP : null);

  for (const f of files) {
    const n = parseInt(f), A = an[n], [d] = st[n];
    const img = 'data:image/png;base64,' + fs.readFileSync(path.join(RD, 'frames', f)).toString('base64');
    // counter: runs up with the speed-up (frames 150–215), eased so it lands on 58,000
    const u = Math.max(0, Math.min(1, (n - 150) / 65)), count = Math.round(58000 * u ** 2.2 / 100) * 100;
    await p.evaluate(({ img, A, d, n, count, o }) => {
      document.getElementById('im').setAttribute('href', img);
      const stretching = d > 0;
      // arrows at both strip ends: pointing out when it stretches, in when it shrinks; strength follows the motion
      const arr = ([x, y], [cx, cy]) => {
        const dx = x - cx, dy = y - cy, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, s = stretching ? 1 : -1;
        const x0 = x + ux * 18, y0 = y + uy * 18, x1 = x0 + ux * 70 * s, y1 = y0 + uy * 70 * s;
        const [a, c] = stretching ? [[x0, y0], [x1, y1]] : [[x1, y1], [x0, y0]];
        return `<path d="M${a[0]} ${a[1]}L${c[0]} ${c[1]}" stroke="${'#eee5d0'}" stroke-width="16" stroke-linecap="round"/><path d="M${a[0]} ${a[1]}L${c[0]} ${c[1]}" stroke="${'#bd552f'}" stroke-width="9" marker-end="url(#ah)"/>`;
      };
      const mid = [(A.left[0] + A.right[0]) / 2, (A.left[1] + A.right[1]) / 2];
      const show = o.arrows * Math.min(1, Math.abs(d) / .02);
      document.getElementById('ov').innerHTML =
        (show > 0 ? `<g opacity="${show}">${arr(A.left, mid)}${arr(A.right, mid)}</g>` : '') +
        (o.sl > 0 ? `<g opacity="${o.sl}"><path d="M728 915L${A.strip[0]} ${A.strip[1]}" stroke="#eee5d0" stroke-width="7"/><path d="M728 915L${A.strip[0]} ${A.strip[1]}" stroke="#2a2016" stroke-width="2.6"/><circle cx="${A.strip[0]}" cy="${A.strip[1]}" r="8" fill="#bd552f" stroke="#eee5d0" stroke-width="3"/></g>` : '');
      // at full speed: buzz marks across both ends
      if (n > 165) { const k = Math.min(1, (n - 165) / 15), buzz = ([x, y], [cx, cy]) => { const dx = x - cx, dy = y - cy, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
        return [-1, 0, 1].map(j => { const bx = x + ux * (40 + j * 16), by = y + uy * (40 + j * 16); return `<path d="M${bx - uy * 70} ${by + ux * 70}L${bx + uy * 70} ${by - ux * 70}" stroke="#bd552f" stroke-width="5" stroke-linecap="round" opacity="${(1 - Math.abs(j) * .45) * k}"/>`; }).join(''); };
        document.getElementById('ov').innerHTML += buzz(A.left, mid) + buzz(A.right, mid); }
      document.getElementById('slw').innerHTML = stretching ? 'بيت<k>مط</k>' : 'بيت<k>كمش</k>';
      document.getElementById('sle').innerHTML = stretching ? '<b>Stretches</b>' : '<b>Shrinks</b>';
      document.getElementById('sl').style.opacity = o.sl * Math.min(1, Math.abs(d) / .015 + .35);
      document.getElementById('tag').style.opacity = o.tag;
      document.getElementById('cnt').style.opacity = o.cnt;
      document.getElementById('num').textContent = count.toLocaleString('en-US');
    }, { img, A, d, n, count, o: { arrows: fade(n, 50, 160), sl: fade(n, 56, 158), tag: fade(n, 46, 160), cnt: fade(n, 148) } });
    await p.waitForFunction(() => document.getElementById('im').getBBox().width > 0);
    await p.screenshot({ path: path.join(OD, f) });
  }
  await b.close();
})();
