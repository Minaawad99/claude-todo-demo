// the cover's picture, drawn with the episode's own code: node cover_art.js <abs sketch/index.html> <out.jpg>   (1080x1920)
const { chromium } = require('playwright');
(async () => { const [, , html, out] = process.argv; const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 }); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + html); await p.waitForFunction('window.READY_3D', null, { timeout: 60000 });
  await p.evaluate(() => { document.body.innerHTML = '<svg id="cv" viewBox="0 0 640 1138" style="position:absolute;left:0;top:0;width:540px;height:960px"></svg>'; document.body.style.margin = 0;
    var h = H3({ p: "index", x: 44, y: 290, w: 660, h: 800, k: 2.2, cam: { az: -12, el: 2, d: 6.35, look: [.02, .5, -.1], roll: 3 }, glow: { index: .7, thumb: .5 } }), a = h.at("thumb", 3), i = h.at("index", 3), c = [(a[0] + i[0]) / 2, (a[1] + i[1]) / 2], s = "", k;
    for (k = 0; k < 26; k++) { var g = k * 2.4, r = 130 + 170 * HAND.rnd(k + 7); s += star4(c[0] + r * Math.cos(g), c[1] + r * Math.sin(g), 10 + 16 * HAND.rnd(k + 40), k % 3 ? "#ffd23e" : "#fff6cf"); }
    var N = [[108, 520], [84, 620], [120, 760], [190, 900], [300, 1080]], T = { index: h.at("index", 3), middle: h.at("middle", 3), ring: h.at("ring", 3), little: h.at("little", 3) };
    document.getElementById("cv").innerHTML = DF + '<rect width="640" height="1138" fill="#e9cf95"/>' + rays(c[0], c[1], 50, "#d98f35", .6, 34) + rays(c[0], c[1], 110, "#fff3cf", .4, 60) + glow(c[0], c[1], 400, 1) +
      [110, 170, 240].map(function (r, n) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + r + '" fill="none" stroke="#fff6cf" stroke-width="' + (12 - n * 3) + '" opacity="' + (.85 - n * .2) + '"/>'; }).join("") +
      '<g data-flat="1">' + nerve(N, 14) + '<g>' + pulse(smooth(N), .3, 12) + pulse(smooth(N), .62, 12) + '</g>' + inside(124, 416, 114, BB, TH.brain({ strip: 1 })) + TH.zap([[138, 348], [153, 372], [133, 390], [144, 416]], 8) + at0(112, 830, .48, T2.stopwatch(7.6, { zone: 10 }), -10) + s + h.svg + tick(c[0], c[1], 104, -96, 62, 11) +
      '<g transform="rotate(5 552 850)">' + box(462, 770, 176, 150, '<path d="M462 816h176M462 850h176M462 886h176" stroke="#a9c3d2" stroke-width="2.6"/><path d="M' + [0, 1, 2, 3].map(function (i) { return (482 + i * 14) + ' 832v44'; }).join("M") + 'M474 870L534 838M' + [0, 1, 2].map(function (i) { return (560 + i * 15) + ' 832v44'; }).join("M") + '" stroke="' + RED + '" stroke-width="6.5" stroke-linecap="round"/>' + T2.T(550, 808, 28, "كام لمسة؟"), { fill: "#fdfaf2" }) + '</g>' + '</g>';
    hydrate(); });
  await p.waitForTimeout(500); await p.screenshot({ path: out, type: 'jpeg', quality: 92 }); await b.close(); })();
