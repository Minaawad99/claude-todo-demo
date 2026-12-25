// node rest.js <rest.json>: the 3D hand laid open and flat, for make_skin.py
const { chromium } = require('playwright'), fs = require('fs'), D = __dirname;
(async () => { const b = await chromium.launch(), p = await b.newPage(); for (const f of ['../../lib/three.min.js', 'hand3d_data.js', 'hand3d.js']) await p.addScriptTag({ path: require('path').join(D, f) });
  fs.writeFileSync(process.argv[2], await p.evaluate(() => { var H=HAND3D.make(),z=[0,0,0];H.pose({thumb:z,index:z,middle:z,ring:z,little:z});var J={};["thumb","index","middle","ring","little"].forEach(f=>J[f]=[0,1,2,3].map(j=>H.joint(f,j).toArray()));
return JSON.stringify({J:J,wrist:H.bone["wrist.R"].h.toArray(),P:Array.from(H.geo.attributes.position.array).map(a=>+a.toFixed(4)),N:Array.from(H.geo.attributes.normal.array).map(a=>+a.toFixed(3)),idx:HAND3D_DATA.idx,z:[]}); })); await b.close(); })();
