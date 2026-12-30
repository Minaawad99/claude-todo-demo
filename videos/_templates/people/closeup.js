/* closeup.js — close-up parts of the shared person: the lower face with a mouth that talks, chews and fills out, and gloved
   hands (pushing a syringe, holding a chin). Load skin-tile.js first, then this one (person.js is not needed, but when it is
   there these parts are also PERSON.closeup). Shapes were read off real photos and the talking off a real film
   (videos/lip-filler/refs/SOURCES.md). Units: the mouth is 400 wide, its middle at 0,0, y down (8 units are about 1 mm).
     CLOSEUP.DEFS                  gradients, blurs and the skin relief: put them once in the page's <svg>
     CLOSEUP.face(o).svg           o.plump 0..1 | o.talk: 53 x,y moves (MOVES.talk[i]) | o.jaw: extra chin drop in units |
                                   o.bump {x,a,w,up}: a swelling, a on the lower lip and up on the upper | o.shelf 0..1:
                                   filler sitting above the lip | o.prick {x,y,a}: the needle's dent | o.pale {x,y,a}: skin gone
                                   white over the gel | o.gloss 0..1 | o.lw line weight | o.neck, o.nose false to leave out
                                   | o.eyes true: closed eyes, brows and lashes, for a wide shot; "open": open eyes looking a little down, that blink | o.hair true or [dark, base,
                                   light]: long straight hair, strand by strand (draw eyes and hair only when they are in the picture)
     CLOSEUP.lips(o)               only the lips, same options
     CLOSEUP.handSyringe(o)        {under, mid, over}: draw under, then the barrel, then mid, then the flange and rod, then over.
                                   o.push 0..1 brings the thumb in. Its own axes: the finger flange at 0,0, the needle toward -x
     CLOSEUP.handChin(o)           in the face's own units, holding the jaw from the viewer's left
     CLOSEUP.handSqueeze(o)        {under, over, bite}: a hand pinching a tube; draw under, the tube, then over. o.squeeze 0..1; bare
                                   skin, or o.glove
   o.glove (hands): {base, dark, light, line}; nitrile blue when left out. */
var CLOSEUP = (function () {
var INK = "#2a2016";
var TONE = { sh: "#a9623f", deep: "#5d2c1a", li: "#fff1e2", bl: "#e0705f", wh: "#ffffff", bk: "#120806", rose: "#a43c48", wine: "#4d1019",
  gd: "#0c4f7c", gl: "#e6f8ff", gm: "#2b8fc4", gel: "#8fe0ee", geld: "#2a9db8", mus: "#7d211e", yel: "#ffe9a6", grey: "#5b6670" };
var SIG = [1.2, 2, 3.2, 5, 7.5, 11, 16, 23, 33, 48];
var DEFS = "<defs>" + Object.keys(TONE).map(function (k) { return '<radialGradient id="cu_' + k + '"><stop offset="0" stop-color="' + TONE[k] + '" stop-opacity="1"/><stop offset=".3" stop-color="' + TONE[k] +
  '" stop-opacity=".78"/><stop offset=".55" stop-color="' + TONE[k] + '" stop-opacity=".4"/><stop offset=".8" stop-color="' + TONE[k] + '" stop-opacity=".1"/><stop offset="1" stop-color="' + TONE[k] + '" stop-opacity="0"/></radialGradient>'; }).join("") +
  SIG.map(function (s, i) { return '<filter id="cu_b' + i + '" filterUnits="userSpaceOnUse" x="-3000" y="-3000" width="6000" height="6000" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="' + s + '"/></filter>'; }).join("") +
  '<linearGradient id="cu_teeth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a692"/><stop offset=".3" stop-color="#f4ecdf"/><stop offset=".8" stop-color="#fffaf1"/><stop offset="1" stop-color="#dcd0c0"/></linearGradient>' +
  '<linearGradient id="cu_skin" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#f0c3a3"/><stop offset=".45" stop-color="#edbb98"/><stop offset="1" stop-color="#d29a75"/></linearGradient>' +
  '<linearGradient id="cu_neck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a86a49"/><stop offset=".4" stop-color="#d59d79"/><stop offset="1" stop-color="#e2ac88"/></linearGradient>' +
  (typeof SKIN_TILE !== "undefined" ? '<pattern id="cu_tile" patternUnits="userSpaceOnUse" width="160" height="160"><image href="' + SKIN_TILE + '" width="160" height="160"/></pattern><pattern id="cu_tile2" patternUnits="userSpaceOnUse" width="84" height="84"><image href="' + SKIN_TILE + '" width="84" height="84"/></pattern>' : "") + "</defs>";
function f(n) { return (Math.round(n * 100) / 100).toString(); }
function f1(n) { return (Math.round(n * 10) / 10).toString(); }
function lerp(a, b, k) { return a + (b - a) * k; }
function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
function rnd(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function CR(p, closed) { var n = p.length, d = "M" + f(p[0][0]) + " " + f(p[0][1]);
  for (var i = 0; i < (closed ? n : n - 1); i++) { var a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n]; if (!closed) { if (!i) a = b; if (i === n - 2) e = c; }
    d += "C" + f(b[0] + (c[0] - a[0]) / 6) + " " + f(b[1] + (c[1] - a[1]) / 6) + " " + f(c[0] - (e[0] - b[0]) / 6) + " " + f(c[1] - (e[1] - b[1]) / 6) + " " + f(c[0]) + " " + f(c[1]); }
  return d + (closed ? "Z" : ""); }
function PL(p, closed) { return "M" + p.map(function (q) { return f(q[0]) + " " + f(q[1]); }).join("L") + (closed ? "Z" : ""); }
// points along a smooth curve, and a stroke drawn as a shape that thins out at its ends
function samp(p, m) { var out = [], n = p.length; for (var i = 0; i < n - 1; i++) { var a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(n - 1, i + 2)]; for (var j = 0; j < m; j++) { var t = j / m, t2 = t * t, t3 = t2 * t;
    out.push([.5 * (2 * b[0] + (c[0] - a[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - e[0]) * t2 + (3 * b[0] - a[0] - 3 * c[0] + e[0]) * t3), .5 * (2 * b[1] + (c[1] - a[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - e[1]) * t2 + (3 * b[1] - a[1] - 3 * c[1] + e[1]) * t3)]); } } out.push(p[n - 1]); return out; }
function tap(p, w, o) { o = o || {}; var q = samp(p, o.m || Math.max(2, Math.ceil(9 / (p.length - 1)))), n = q.length, L = [], R = [], pw = o.pw || .7; for (var i = 0; i < n; i++) { var a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, k = i / (n - 1), s = o.from != null && k < .5 ? lerp(o.from, 1, Math.sin(Math.PI * k)) : o.to != null && k > .5 ? lerp(o.to, 1, Math.sin(Math.PI * k)) : Math.pow(Math.sin(Math.PI * k), pw), h = w / 2 * s;
    L.push(f1(q[i][0] - dy / l * h) + " " + f1(q[i][1] + dx / l * h)); R.push(f1(q[i][0] + dy / l * h) + " " + f1(q[i][1] - dx / l * h)); } return "M" + L.join("L") + "L" + R.reverse().join("L") + "Z"; }
var CID = 0;
function clip(d, inner) { var id = "cuc" + (++CID); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><g clip-path="url(#' + id + ')">' + inner + "</g>"; }
function path(d, fill, stroke, w, op, ex) { return '<path d="' + d + '" fill="' + (fill || "none") + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + f(w) + '" stroke-linecap="round" stroke-linejoin="round"' : "") + (op != null && op < 1 ? ' opacity="' + f(op) + '"' : "") + (ex || "") + "/>"; }
function spot(x, y, rx, ry, tone, op, rot) { return '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="url(#cu_' + tone + ')" opacity="' + f(op == null ? 1 : op) + '"' + (rot ? ' transform="rotate(' + f(rot) + " " + f(x) + " " + f(y) + ')"' : "") + "/>"; }
// airbrush: strokes given as points thin out at the ends, strokes given as a path keep their width; all strokes of one softness share one blur
function Air() { this.b = {}; }
Air.prototype.add = function (d, col, w, op, tr) { var s = w * .2, i = 0; while (i < SIG.length - 1 && Math.abs(SIG[i + 1] - s) < Math.abs(SIG[i] - s)) i++; var arr = typeof d !== "string";
  this.b[i] = (this.b[i] || "") + "<path d=\"" + (arr ? tap(d, w * 1.05) : d) + '"' + (arr ? ' fill="' + col + '"' : ' fill="none" stroke="' + col + '" stroke-width="' + f(w * .62) + '" stroke-linecap="round" stroke-linejoin="round"') + ' opacity="' + f(Math.min(1, op * 1.12)) + '"' + (tr ? ' transform="' + tr + '"' : "") + "/>"; return this; };
Air.prototype.out = function () { var s = ""; for (var i = SIG.length - 1; i >= 0; i--) if (this.b[i]) s += '<g filter="url(#cu_b' + i + ')">' + this.b[i] + "</g>"; return s; };
function soft(d, col, w, op, tr) { return new Air().add(d, col, w, op, tr).out(); }
// a solid part: fill, shade on the side away from the light, light on the other, creases with a lit lip, then ink
function part(P, o) { o = o || {}; var d = typeof P === "string" ? P : CR(P, true), k = o.rim || 12, A = new Air(), F = "", Lt = "";
  A.add(d, o.dark || TONE.deep, k * 3, o.dk == null ? .62 : o.dk, "translate(" + f(-k * .7) + " " + f(-k * .8) + ")").add(d, o.light || "#fff", k * 1.7, o.lt == null ? .5 : o.lt, "translate(" + f(k * .6) + " " + f(k * .65) + ")");
  (o.ao || []).forEach(function (a) { A.add(a[0], a[3] || o.dark || TONE.deep, a[1], a[2]); }); (o.hi || []).forEach(function (a) { A.add(a[0], a[3] || o.light || "#fff", a[1], a[2]); });
  (o.fo || []).forEach(function (a) { var w = a[1] || 4, op = a[2] == null ? .6 : a[2]; F += '<path d="' + tap(a[0], w) + '" opacity="' + f(op) + '"/>'; Lt += '<path d="' + tap(a[0].map(function (q) { return [q[0] - w * .62, q[1] - w * .5]; }), w * .8) + '" opacity="' + f(op * .75) + '"/>'; });
  return clip(d, path(d, o.fill || "#ccc") + (o.under || "") + A.out() + (F ? '<g fill="' + (o.light || "#fff") + '">' + Lt + '</g><g fill="' + (o.line || o.dark) + '">' + F + "</g>" : "") + (o.over || "")) + (o.sw === 0 ? "" : path(d, null, o.ink || INK, o.sw || 2.6)); }
function at(p, u) { var n = p.length - 1, x = clamp(u) * n, i = Math.min(n - 1, Math.floor(x)), k = x - i; return [lerp(p[i][0], p[i + 1][0], k), lerp(p[i][1], p[i + 1][1], k)]; }
function mirror(half) { var r = half.slice(0, -1).map(function (q) { return [-q[0], q[1]]; }).reverse(); return half.concat(r); }

// ── the lips ── outlines at rest, left corner to right corner
var UO = mirror([[-200, 3], [-188, -7], [-172, -17], [-150, -29], [-124, -41], [-96, -52], [-70, -61], [-48, -66], [-31, -65.5], [-17, -59.5], [-7, -54.5], [0, -53]]),
    LO = mirror([[-200, 3], [-188, 15], [-172, 28], [-150, 43], [-124, 57], [-96, 67], [-70, 74], [-48, 78], [-31, 80], [-17, 81], [-7, 81.5], [0, 81.5]]),
    ML = mirror([[-200, 3], [-188, 5], [-172, 6], [-150, 5.5], [-124, 3], [-96, 0], [-70, -2], [-48, -2.5], [-31, -1], [-17, 2.5], [-7, 5.5], [0, 6.5]]);
// where the 11 measured points of each outline sit along the mouth, 0..1
var LMX = [0, .047, .119, .222, .368, .512, .655, .797, .901, .972, 1];
function lmMove(talk, row, u) { if (!talk) return [0, 0]; var i = 0; while (i < 9 && LMX[i + 1] < u) i++; var k = clamp((u - LMX[i]) / (LMX[i + 1] - LMX[i])), b = (row * 11 + i) * 2;
  k = k * k * (3 - 2 * k) * .35 + k * .65; return [lerp(talk[b], talk[b + 2], k) * .4, lerp(talk[b + 1], talk[b + 3], k) * .4]; }
function geom(o) {
  var P = clamp(o.plump == null ? .25 : o.plump), t = o.talk, B = o.bump, S = o.shelf || 0;
  function mk(base, row, gy, puff) { return base.map(function (q) { var u = (q[0] + 200) / 400, m = lmMove(t, row, u), arch = Math.sin(Math.PI * u), x = q[0], y = q[1];
      if (gy) { y = y * (1 + gy * P); y += puff * P * Math.pow(arch, .6) * (q[1] < 0 ? -1 : 1); }
      if (B && row === 1 && B.a) y += B.a * Math.exp(-Math.pow((x - B.x) / B.w, 2)); if (B && row === 0 && B.up) y -= B.up * Math.exp(-Math.pow((x - B.x) / B.w, 2));
      return [x + m[0], y + m[1]]; }); }
  var g = { uo: mk(UO, 0, .42, 5), lo: mk(LO, 1, .36, 6), ui: mk(ML, 2, 0, 0), li: mk(ML, 3, 0, 0) };
  g.open = 0; g.ui.forEach(function (q, i) { var d = g.li[i][1] - q[1]; if (d < 0) { var m = (g.li[i][1] + q[1]) / 2; g.li[i] = [g.li[i][0], m]; g.ui[i] = [q[0], m]; } g.open = Math.max(g.open, d); });
  g.chin = (t ? t[45 * 2 + 1] * .4 : 0) + (o.jaw || 0); g.shelf = S; g.P = P; return g;
}
function ramp(R, v) { for (var i = 0; i < R.length - 1; i++) if (v <= R[i + 1][0]) break; i = Math.min(i, R.length - 2); var k = clamp((v - R[i][0]) / (R[i + 1][0] - R[i][0])), a = R[i][1], b = R[i + 1][1], o = "#";
  for (var j = 1; j < 7; j += 2) o += ("0" + Math.round(lerp(parseInt(a.substr(j, 2), 16), parseInt(b.substr(j, 2), 16), k)).toString(16)).slice(-2); return o; }
var RU = [[0, "#d98a84"], [.12, "#dc8c88"], [.40, "#c76967"], [.75, "#a94a4f"], [.93, "#83303a"], [1, "#5e1823"]],
    RL = [[0, "#a94f54"], [.14, "#c56a6a"], [.40, "#dc8583"], [.64, "#e79a96"], [.84, "#cf7472"], [.95, "#93383f"], [1, "#5e1823"]];
function lips(o) {
  o = o || {}; var g = o.g || geom(o), q = o.lw || 1, gl = o.gloss == null ? 1 : o.gloss, out = "", n = 44, i, j;
  function patch(A, B, R, up) {
    function P(u, v) { var s = u + (u - .5) * .12 * (v - .3), a = at(A, s), b = at(B, s); return [lerp(a[0], b[0], v), lerp(a[1], b[1], v)]; }
    var nb = 26, d = PL(A.concat(B.slice().reverse()), true), body = "", N = 62, C = [], air = new Air(), F = ["", "", ""], ridge = "", dusk = "", cross = "";
    for (j = 0; j < nb; j++) { var a = [], b = [], v0 = j / nb, v1 = Math.min(1, (j + 1.6) / nb); for (i = 0; i <= n; i++) { a.push(P(i / n, v0)); b.push(P(i / n, v1)); } body += path(PL(a.concat(b.reverse()), true), ramp(R, (j + .5) / nb)); }
    // the corners turn away from the light, the middle comes forward
    [-1, 1].forEach(function (sd) { var c = P(sd < 0 ? .02 : .98, .5); body += spot(c[0], c[1], 78, 60, "wine", .62) + spot(c[0] - sd * 56, c[1], 86, 62, "rose", .32); });
    var m = P(.5, up ? .3 : .45); body += spot(m[0] - 20, m[1], 130, up ? 28 : 38, "li", up ? .2 : .32);
    if (up) { var c1 = P(.5, .5); body += spot(c1[0], c1[1], 27, 30, "li", .26); air.add([P(.42, .05), P(.455, .5), P(.475, .95)], TONE.wine, 22, .15).add([P(.58, .05), P(.545, .5), P(.525, .95)], TONE.wine, 22, .17); }
    else { air.add([P(.5, .08), P(.5, .5), P(.5, .95)], TONE.wine, 26, .3); body += spot(P(.36, .5)[0], P(.36, .5)[1], 66, 34, "li", .24) + spot(P(.64, .5)[0], P(.64, .5)[1], 66, 34, "li", .2); }
    // creases: across the lip, fanning to the corners; deep ones at uneven steps, finer ones between, the flesh between them rounded and lit from the left
    for (i = 0; i <= N; i++) { var r = rnd(i * 3 + (up ? 0 : 500)), r2 = rnd(i * 7 + 90 + (up ? 0 : 300)); C.push({ u: (i + (r - .5) * .55) / N, k: r2 > .68 ? 2 : r2 > .3 ? 1 : 0, r: r, r2: r2 }); }
    C.forEach(function (c, i) { if (!i || i === N) return; var r = c.r, v = .01 + .10 * c.r2, V = (up ? .80 : .84) + .19 * r, sw = (rnd(i * 11 + 5) - .5) * .012, pt = [], w = [1.5, 2.5, 3.8][c.k] * Math.sqrt(q); if (c.k === 0) { if (r < .5) V = lerp(v, V, .62); else v = lerp(v, V, .3); }
      for (j = 0; j <= 4; j++) { var k = j / 4; pt.push(P(c.u + sw * Math.sin(k * 3.4 + r * 6), lerp(v, V, k))); } F[c.k] += tap(pt, w, { m: 2 }); c.pt = pt;
      if (r > .74) { var b0 = pt[2], b1 = P(c.u + (c.r2 > .5 ? .5 : -.5) / N, lerp(v, V, .93)); F[0] += tap([b0, [(b0[0] + b1[0]) / 2 + (c.r2 > .5 ? -1.6 : 1.6), (b0[1] + b1[1]) / 2], b1], 1.6 * Math.sqrt(q), { m: 3 }); }
      var e = C[i + 1]; if (!e) return; var mu = (c.u + e.u) / 2, rp = [], rq = []; for (j = 0; j <= 3; j++) { var kk = .07 + .82 * j / 3; rp.push(P(mu - .13 / N, kk)); rq.push(P(lerp(c.u, e.u, .84), kk)); } ridge += tap(rp, 4.6 * (e.u - c.u) * N, { m: 2 }); dusk += tap(rq, 3 * (e.u - c.u) * N, { m: 2 });
      if (rnd(i * 13 + 2) > .4) { for (var z = 0; z < 2; z++) { var y1 = lerp(.18, .82, rnd(i * 17 + z * 31)), z0 = P(c.u + .1 / N, y1), z1 = P(e.u - .1 / N, y1 + .05 * (rnd(i + z) - .3)); cross += "M" + f(z0[0]) + " " + f(z0[1]) + "Q" + f((z0[0] + z1[0]) / 2) + " " + f((z0[1] + z1[1]) / 2 + 1.3) + " " + f(z1[0]) + " " + f(z1[1]); } } });
    var dp = 1 - .38 * g.P; body += air.out() + '<g fill="#ffd9d0" opacity="' + (up ? .24 : .30) + '"><path d="' + ridge + '"/></g><path d="' + dusk + '" fill="#6f1f2b" opacity=".16"/>' + path(cross, null, "#7c2a33", 1 * q, .30) + '<path d="' + F[0] + '" fill="#7c2a33" opacity="' + f(.45 * dp) + '"/><path d="' + F[1] + '" fill="#6b1f2a" opacity="' + f(.55 * dp) + '"/><path d="' + F[2] + '" fill="#4f121c" opacity="' + f(.62 * dp) + '"/>';
    if (typeof SKIN_TILE !== "undefined") body += '<path d="' + d + '" fill="url(#cu_tile2)" opacity=".34"/>';
    // wet shine: patches with crisp, bitten edges, pinched where a crease cuts through
    if (gl) { var sh = up ? [[.335, .455, .17, .085, 1], [.565, .665, .16, .06, .85], [.20, .27, .30, .05, .4]] : [[.315, .485, .53, .165, 1], [.52, .60, .60, .10, .8], [.62, .725, .53, .12, .85], [.20, .275, .50, .09, .45], [.77, .82, .48, .07, .35]];
      sh.forEach(function (s, si) { var T = [], Bt = [], hz = []; C.forEach(function (c, i) { var e = C[i + 1]; if (!e || c.u < s[0] || e.u > s[1]) return; var k = (((c.u + e.u) / 2) - s[0]) / (s[1] - s[0]), h = s[3] * Math.pow(Math.sin(Math.PI * clamp(k)), .55) * (.62 + .62 * rnd(i * 5 + si)), vv = s[2] + .05 * Math.sin(k * 7 + si), pin = c.k === 2 ? .12 : c.k === 1 ? .5 : .82;
          T.push(P(c.u + .06 / N, vv - h * pin), P(lerp(c.u, e.u, .3), vv - h), P(lerp(c.u, e.u, .72), vv - h * .86)); Bt.push(P(c.u + .06 / N, vv + h * pin * .7), P(lerp(c.u, e.u, .3), vv + h * (.55 + .5 * rnd(i + 70))), P(lerp(c.u, e.u, .72), vv + h * .7)); if (rnd(i + 33 * si) > .55) hz.push(P(lerp(c.u, e.u, .4), vv + h + .07)); });
        if (T.length < 4) return; var dd = CR(T.concat(Bt.reverse()), true); body += '<g filter="url(#cu_b3)"><path d="' + dd + '" fill="#fff" opacity="' + f(.42 * s[4] * gl) + '"/></g>' + path(dd, "#fff", null, 0, .9 * s[4] * gl);
        hz.forEach(function (p) { body += '<ellipse cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" rx="1.7" ry="3.4" fill="#fff" opacity="' + f(.6 * s[4] * gl) + '"/>'; }); }); }
    body += up ? soft(CR(A), "#fff0e4", 8, .4, "translate(0 4)") : soft(CR(A), TONE.wine, 26, .5, "translate(0 -2)");
    return { d: d, body: clip(d, body), P: P }; }
  var U = patch(g.uo, g.ui, RU, true), L = patch(g.lo, g.li, RL, false);
  // the open mouth: dark inside, the upper teeth, the edge of the lower ones, the tongue
  if (g.open > 1.2) { var hole = g.ui.concat(g.li.slice().reverse()), dh = PL(hole, true), mid = at(g.ui, .5), low = at(g.li, .5), T = "", W = [31, 26, 29, 25, 22], op = clamp(g.open / 130), hang = 12 + 20 * op, ty = mid[1];
    T += '<rect x="-240" y="' + f(mid[1] - 60) + '" width="480" height="' + f(g.open + 130) + '" fill="#22060a"/>';
    var tt = lerp(low[1] + 6, lerp(mid[1], low[1], .56), ease(op * 1.4)), tg = [[-134, low[1] + 44], [-124, tt + 26], [-84, tt + 6], [-40, tt], [0, tt + 3], [42, tt], [86, tt + 7], [124, tt + 28], [134, low[1] + 44]];
    T += part(tg, { fill: "#c96a70", dark: "#5e1823", light: "#ffd3cc", rim: 12, sw: 0, ao: [[[[0, tt + 6], [1, tt + 30], [0, tt + 60]], 16, .5]], hi: [[[[-84, tt + 16], [-46, tt + 11], [-16, tt + 15]], 13, .6], [[[22, tt + 15], [50, tt + 11], [82, tt + 18]], 11, .4]] });
    for (i = 0; i < 46; i++) T += '<circle cx="' + f(-100 + 200 * rnd(i + 11)) + '" cy="' + f(tt + 14 + 34 * rnd(i + 77)) + '" r="1.2" fill="' + (i % 2 ? "#e9a39c" : "#8d3440") + '" opacity=".45"/>';
    var x = 0, th = ""; if (g.open > 26) { [19, 20, 22, 23].forEach(function (w, k) { [1, -1].forEach(function (sd) { var xa = sd * x, xb = sd * (x + w), y0 = low[1] - 13 * op - 2 + k * 1.2; T += path(CR([[xa + sd, y0 + 2], [(xa + xb) / 2, y0 - .6], [xb - sd, y0 + 2], [xb - sd * 2, y0 + 40], [xa + sd * 2, y0 + 40]], true), "url(#cu_teeth)", "#8d7967", .9 * q); }); x += w; }); }
    x = 0; W.forEach(function (w, k) { [1, -1].forEach(function (sd) { var xa = sd * x, xb = sd * (x + w), dr = hang - [0, 5.5, 2.5, 7, 11][k], y0 = ty - 34, y1 = ty + dr, dd = CR([[xa + sd * .6, y0], [xb - sd * .6, y0], [xb - sd * .8, lerp(y0, y1, .7)], [xb - sd * (k === 2 ? 7 : 4), y1 - (k === 2 ? 2.4 : 2)], [(xa + xb) / 2, y1 + (k === 2 ? 1.6 : .4)], [xa + sd * 3, y1 - 1], [xa + sd * .8, lerp(y0, y1, .7)]], true);
        th += path(dd, "url(#cu_teeth)", "#8d7967", 1 * q) + path(tap([[xa + sd * w * .34, ty - 6], [xa + sd * w * .36, lerp(ty, y1, .8)]], 5.5), "#fff", null, 0, .85) + path(tap([[xa + sd * w * .74, ty - 8], [xa + sd * w * .74, lerp(ty, y1, .85)]], 5), "#a08a76", null, 0, .28); }); x += w; });
    T += th + soft(CR(g.ui), "#1c0407", 24, .85, "translate(0 -2)") + spot(at(g.ui, .04)[0], at(g.ui, .04)[1] + 10, 74, 60, "bk", .9) + spot(at(g.ui, .96)[0], at(g.ui, .96)[1] + 10, 74, 60, "bk", .9);
    out += clip(dh, T); }
  out += U.body + L.body;
  out += clip(L.d, soft(CR(g.li), TONE.wine, 26, .62, "translate(0 1)"));
  var mw = g.open < 2 ? 1 : .35, band = g.ui.map(function (p, k) { var u = k / (g.ui.length - 1), h = (3.4 + 1.6 * Math.sin(u * 19)) * Math.pow(Math.sin(Math.PI * clamp(u * .96 + .02)), .3) * mw; return [p[0], p[1] - h * .5]; }).concat(g.li.map(function (p, k) { var u = k / (g.li.length - 1); return [p[0], p[1] + 1.7 * mw * Math.pow(Math.sin(Math.PI * clamp(u * .96 + .02)), .3)]; }).reverse());
  if (g.open < 6) out += path(PL(band, true), "#3a0a12");
  [0, 1].forEach(function (k) { var c = at(g.ui, k), sd = k ? 1 : -1; out += spot(c[0] + sd * 2, c[1] + 1, 19, 14, "wine", .85) + path(tap([[c[0] - sd * 16, c[1] + 1], c, [c[0] + sd * 13, c[1] - 4]], 4.4), "#4a1a18", null, 0, .85); });
  if (g.open < 3 && gl) for (i = 0; i < 9; i++) { var e2 = at(g.li, .2 + i * .07 + rnd(i) * .03); out += '<ellipse cx="' + f(e2[0]) + '" cy="' + f(e2[1] + 3.6) + '" rx="' + f(2 + 4 * rnd(i + 9)) + '" ry="1.2" fill="#fff" opacity=".6"/>'; }
  if (o.pale) out += clip(U.d, soft([[o.pale.x - 44, o.pale.y + 8], [o.pale.x, o.pale.y], [o.pale.x + 44, o.pale.y + 9]], "#ffe9e2", 46, .5 * o.pale.a));
  return out + path(CR(g.uo), null, "#7d3231", 1.7 * q, .7) + path(CR(g.lo), null, "#7d3231", 1.9 * q, .75);
}

// ── the lower face ──
var JAW = [[-440, -1100], [-450, -760], [-453, -420], [-446, -300], [-432, -190], [-414, -92], [-394, -40], [-352, 34], [-302, 92], [-246, 150], [-190, 206], [-120, 256], [-60, 281], [-6, 288], [52, 282], [112, 258], [186, 210], [250, 152], [304, 92], [350, 30], [388, -44], [410, -96], [428, -190], [442, -300], [449, -420], [446, -760], [436, -1100]];
// ── open eyes ── almond with a lid fold, wet inner corner, a striped iris with a dark rim, two catchlights, both rows of lashes; a blink every 4 s
function openEyes(t) {
  var s = "", i, bl = Math.max(0, 1 - Math.abs((t % 4.1) - 3.7) / .11), dn = 1 - bl;
  [-1, 1].forEach(function (z) {
    function S(P) { return P.map(function (p) { return [p[0] * z + (z < 0 ? -2 : 0), p[1] + (z < 0 ? 3 : 0)]; }); } function v(y) { return lerp(-529, y, dn); }
    var U = S([[106, -528], [138, v(-562)], [184, v(-589)], [234, v(-596)], [288, v(-584)], [330, v(-560)], [350, -546]]), D = S([[106, -528], [146, -516], [196, -504], [246, -502], [298, -514], [334, -532], [350, -546]]), eye = CR(U) + "L" + CR(D.slice().reverse()).slice(1) + "Z", cx = 226 * z + 5, cy = -546, ir = "", la = "";
    s += path(tap(S([[112, -560], [150, -596], [214, -622], [284, -616], [338, -586], [362, -560]]), 6.4), "#7a3d26", null, 0, .85) + path(tap(S([[132, -500], [196, -482], [262, -480], [318, -498]]), 4), "#8d5034", null, 0, .5);
    for (i = 0; i < 90; i++) { var a = i / 90 * 6.283, r0 = 17 + 4 * rnd(i), r1 = 36 + 6 * rnd(i + 7); ir += tap([[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]], 2.2); }
    if (dn > .06) s += path(eye, "#f3e9e2") + clip(eye, soft(S([[110, -528], [140, -528]]), "#c9685c", 26, .6) + soft(S([[320, -550], [350, -546]]), "#b98274", 22, .5) + '<circle cx="' + cx + '" cy="' + cy + '" r="45" fill="#3b2012"/><circle cx="' + cx + '" cy="' + cy + '" r="41" fill="#7a4a26"/>' + path(ir, "#c98f54", null, 0, .75) + spot(cx + 8, cy + 24, 26, 14, "li", .4) + '<circle cx="' + cx + '" cy="' + cy + '" r="19" fill="#0d0706"/><ellipse cx="' + (cx - 14) + '" cy="' + (cy - 17) + '" rx="10" ry="8" fill="#fff"/><circle cx="' + (cx + 15) + '" cy="' + (cy + 15) + '" r="4" fill="#fff" opacity=".75"/>' + soft(CR(U), "#24110b", 26, .6, "translate(0 5)")) + path(CR(D), null, "#a8604a", 3.4, .8) + path(CR(D), null, "#ffd9cc", 1.6, .7, ' transform="translate(0 3)"');
    s += path(tap(U, 11, { from: .3, to: .8 }), "#160b09");
    for (i = 0; i < 40; i++) { var u = (i + .5) / 40, q = at(U, u), an = lerp(-1.95, -.5, Math.pow(u, .9)) + .14 * (rnd(i + 3) - .5), l = lerp(24, 62, Math.pow(u, .7)) * (.8 + .34 * rnd(i + 21)), dy = Math.sin(an) * lerp(-.6, 1, dn); la += tap([q, [q[0] + Math.cos(an) * z * l * .4, q[1] + dy * l * .62], [q[0] + Math.cos(an) * z * l, q[1] + dy * l]], 4, { m: 4, from: 1, to: .06 }); }
    for (i = 0; i < 26; i++) { u = .12 + .85 * (i + .5) / 26; q = at(D, u); l = 14 + 12 * rnd(i + 40); la += tap([q, [q[0] + z * l * lerp(-.2, .6, u), q[1] + l]], 2.2, { m: 3, from: 1, to: .1 }); }
    s += path(la, "#120908");
  }); return s; }
// ── closed eyes with their lashes, and the brows ── read off a frame of a real injection; o.eyes: true. Drawn inside the face, both sides
function shutEyes(t, open) {
  var A = new Air(), L = "", la = "", ll = "", b0 = "", b1 = "", b2 = "", i; [-1, 1].forEach(function (s) {
    function S(P) { return P.map(function (p) { return [p[0] * s + (s < 0 ? -2 : 0), p[1] + (s < 0 ? 3 : 0)]; }); } var tw = .8 * Math.sin(t * 2.3 + s);
    A.add(S([[74, -668], [96, -620], [104, -566], [86, -490]]), TONE.sh, 66, .62).add(S([[60, -640], [84, -596], [92, -556]]), TONE.deep, 30, .3).add(S([[120, -634], [210, -656], [300, -640], [352, -596]]), TONE.sh, 46, .42).add(S([[150, -676], [240, -690], [330, -668]]), "#fff0e2", 38, .4).add(S([[150, -566], [220, -574], [290, -562]]), "#fff0e2", 34, .62)
      .add(S([[118, -528], [200, -496], [300, -506], [346, -534]]), TONE.deep, 30, .42).add(S([[104, -508], [160, -458], [240, -428], [320, -430]]), TONE.sh, 34, .42).add(S([[130, -480], [210, -462], [300, -470]]), "#fff0e2", 24, .34).add(S([[330, -520], [372, -500], [410, -470]]), TONE.sh, 40, .3);
    L += path(tap(S([[108, -552], [146, -582], [214, -598], [282, -590], [330, -562], [350, -540]]), 6.4), "#7a3d26", null, 0, .85) + path(tap(S([[150, -604], [216, -618], [286, -610]]), 3), "#8d5034", null, 0, .4) + path(tap(S([[112, -546], [170, -532], [230, -522], [290, -523], [338, -540]]), 9.5, { from: .3, to: .5 }), "#160b09") + path(tap(S([[126, -520], [186, -500], [250, -497], [312, -510]]), 3), "#8d5034", null, 0, .5) + spot(110 * s, -544, 13, 8, "bl", .7);
    var LL = S([[112, -546], [170, -532], [230, -522], [290, -523], [338, -540]]); for (i = 0; i < 30; i++) { var u = (i + .5) / 30, q = at(LL, u), an = lerp(1.98, .50, Math.pow(u, .9)) + .12 * (rnd(i + 3) - .5), l = lerp(26, 74, Math.pow(u, .7)) * (.80 + .32 * rnd(i + 21)), dx = Math.cos(an) * s, dy = Math.sin(an), tp = [q[0] + dx * l + .12 * l * s, q[1] + dy * l * .78 + tw]; for (var j = -1; j <= 1; j++) { var r = at(LL, u + j * .0125), e = 1 - .14 * Math.abs(j) - .08 * rnd(i * 3 + j + 9); la += tap([r, [lerp(r[0], tp[0], .48) - .11 * l * s, lerp(r[1], tp[1], .48) + .10 * l], [lerp(r[0], tp[0], e) + j * 1.6, lerp(r[1], tp[1], e)]], 3.5, { m: 4, from: 1, to: .06 }); } }
    var B = S([[84, -694], [150, -722], [226, -744], [300, -738], [376, -690]]); A.add(B, "#4a2a18", 44, .5); for (i = 0; i < 210; i++) { var v = rnd(i * 3 + 7), w = (rnd(i * 5 + 1) - .5) * lerp(52, 16, v), q2 = at(B, v), a2 = lerp(-1.35, .42, Math.pow(v, .62)) + .28 * (rnd(i + 11) - .5) + (w > 0 ? -.3 : .16), l2 = lerp(40, 30, v) * (.7 + .5 * rnd(i + 5)), d2 = [Math.cos(a2) * s, Math.sin(a2)], h = tap([[q2[0], q2[1] + w], [q2[0] + d2[0] * l2 * .5, q2[1] + w + d2[1] * l2 * .5 - 1.5], [q2[0] + d2[0] * l2, q2[1] + w + d2[1] * l2]], 4.2, { m: 3, from: .6, to: .08 }); if (i % 5 === 0) b2 += h; else if (i % 2) b1 += h; else b0 += h; }
  });
  if (open) return A.out() + openEyes(t) + path(b0, "#24140d") + path(b1, "#3d2417") + path(b2, "#6e4a33", null, 0, .8);
  return A.out() + L + path(b0, "#24140d") + path(b1, "#3d2417") + path(b2, "#6e4a33", null, 0, .8) + path(la, "#120908"); }
// ── long hair hanging at both sides of the face ── broad locks, hundreds of fine strands over them, and the light caught strand by strand;
// o.hair: true or [dark, base, light]. Called twice a frame: behind the neck and shoulders, then (front) the locks beside the face, which reuse the same strands
var HID = 0;
function sideHair(t, C, front) {
  var out = "", LT = mix2(C[2], "#e8b27c"), MD = mix2(C[1], C[2]), DK = mix2(C[0], C[1]); if (!front) HID++; [-1, 1].forEach(function (s) { var I = [[250, -1120], [400, -930], [430, -780], [441, -600], [438, -430], [426, -270], [416, -130], [424, 10], [444, 150], [462, 300], [480, 450], [506, 600], [548, 770]], O = [[520, -1120], [590, -930], [618, -780], [636, -600], [648, -430], [656, -270], [664, -130], [668, 10], [674, 150], [682, 300], [690, 450], [690, 600], [664, 770]], M = function (p) { return [p[0] * s, p[1]]; }, sd = CR(I.concat(O.slice().reverse()).map(M), true), id = "cu_hair" + HID + (s < 0 ? "l" : "r");
    function on(k, v) { var i = Math.min(11, Math.floor(k)), q = k - i; return M([lerp(lerp(I[i][0], I[i + 1][0], q), lerp(O[i][0], O[i + 1][0], q), v), lerp(I[i][1], I[i + 1][1], q)]); }
    if (!front) { var g = ["", "", "", "", ""], li = "", fly = "", i, j, P, v, k0, k1;
      for (i = 0; i < 620; i++) { var wide = i < 150; v = rnd(i * 7 + 3 + s); k0 = rnd(i + 5) * (wide ? 4 : 8); k1 = Math.min(12, k0 + 3 + rnd(i + 9) * 7); P = []; for (j = 0; j <= 5; j++) { var k = lerp(k0, k1, j / 5); P.push(on(k, clamp(v + .05 * Math.sin(k * .7 + i) + .012 * Math.sin(t * 1.1 + i * .3 + k * .4) * k / 12))); } g[wide ? i % 2 : rnd(i + 77) < .22 ? 4 : i % 2 ? 2 : 3] += tap(P, wide ? 9 + 13 * rnd(i + 31) : 2.2 + 3.6 * rnd(i + 31), { m: 3, from: .5, to: .1 }); }
      [[4.0, 1.9, 230, .60], [8.9, 1.2, 130, .40]].forEach(function (B, n) { var z = ""; for (i = 0; i < B[2]; i++) { v = rnd(i * 3 + 11 + n * 40 + s); var c0 = B[0] + .55 * Math.sin(v * 5 + s) + (rnd(i + 8) - .5) * .7, hf = B[1] * (.35 + .65 * rnd(i + 61)) * .62; P = []; for (j = 0; j <= 3; j++) P.push(on(Math.max(0, Math.min(12, c0 - hf + 2 * hf * j / 3)), clamp(v + .012 * Math.sin(t * 1.1 + i * .3)))); z += tap(P, 1.6 + 2.8 * rnd(i + 19), { m: 3 }); } li += path(z, LT, null, 0, B[3]); });
      for (i = 0; i < 12; i++) { var f0 = 2 + 8 * rnd(i + 3 * s + 40), of = 1.03 + .10 * rnd(i + 9); P = []; for (j = 0; j <= 4; j++) P.push(on(Math.min(12, f0 + j * .55), lerp(.96, of + .02 * Math.sin(t * 1.4 + i + j), Math.sin(j / 4 * 2.6)))); fly += CR(P); }
      out += path(sd, "#2a2016", null, 0, .25, ' transform="translate(' + 8 * s + ' 10)"') + path(fly, null, C[1], 1.7, .85) + clip(sd, '<g id="' + id + '">' + path(sd, C[0]) + path(g[0], DK) + path(g[1], C[1]) + soft([[430, -560], [540, -520], [660, -560]].map(M), C[2], 130, .34) + soft([[430, 180], [560, 230], [690, 180]].map(M), C[2], 90, .22) + path(g[2], C[1]) + path(g[3], MD) + path(g[4], C[0]) + li + soft(CR(I.map(M)), "#000", 44, .55) + soft(CR(O.map(M)), "#000", 30, .35) + "</g>") + path(sd, null, INK, 2.6); }
    else out += clip(CR(I.slice(0, 8).concat([[446, 60], [500, 92], [560, 100], [626, 84]], O.slice(0, 8).reverse()).map(M), true), '<use href="#' + id + '"/>') + path(CR(I.slice(0, 8).map(M)), null, INK, 2.6); });
  return out; }
function mix2(a, b) { function h(c, i) { return parseInt(c.substr(1 + i * 2, 2), 16); } return "#" + [0, 1, 2].map(function (i) { return ("0" + Math.round((h(a, i) + h(b, i)) / 2).toString(16)).slice(-2); }).join(""); }
function face(o) {
  o = o || {}; var g = geom(o), q = o.lw || 1, out = "", i, t = o.t || 0, br = Math.sin(t * 1.5) * 1.2, tile = typeof SKIN_TILE !== "undefined";
  function low(p) { return [p[0], p[1] + g.chin * ease((p[1] + 60) / 260)]; }
  var J = JAW.map(low), dj = CR(J) + "Z", chin = low([0, 288])[1];
  var HC = o.hair ? (o.hair === true ? ["#1c120d", "#4a2f20", "#9a6f4e"] : o.hair) : null; if (HC) out += sideHair(t, HC);
  if (o.neck !== false) {
    var nk = [[-268, 60], [-262, 220], [-258, 350], [-276, 470], [-330, 560], [-470, 640], [-690, 700], [-980, 790], [-1180, 960], [-1200, 1400], [1200, 1400], [1180, 960], [980, 790], [690, 700], [470, 640], [322, 556], [272, 470], [256, 350], [260, 220], [268, 60]].map(function (p) { return [p[0], p[1] + br * clamp((p[1] - 300) / 300)]; }), A = new Air();
    A.add(CR(J), TONE.deep, 170, .8, "translate(0 30)").add([[-196, 300], [-140, 470], [-56, 612]], TONE.sh, 70, .5).add([[196, 300], [146, 470], [62, 612]], TONE.sh, 76, .6).add([[-150, 360], [-100, 480], [-34, 600]], "#fff0e2", 46, .26).add([[150, 370], [104, 490], [40, 602]], "#fff0e2", 36, .18)
      .add([[-520, 676], [-260, 640], [-60, 630]], "#fff0e2", 44, .6).add([[520, 676], [260, 640], [60, 630]], "#fff0e2", 40, .5).add([[-500, 712], [-250, 680], [-50, 664]], TONE.sh, 44, .6).add([[500, 712], [250, 680], [50, 664]], TONE.sh, 44, .64).add([[-46, 640], [0, 664], [46, 640]], TONE.sh, 50, .7);
    out += part(nk, { fill: "url(#cu_neck)", rim: 30, dk: .6, lt: .2, sw: 2.4 * q, over: A.out() + path(tap([[-160, 402], [0, 426], [160, 400]], 4), "#8d5538", null, 0, .5) + path(tap([[-170, 512], [0, 538], [166, 508]], 4), "#8d5538", null, 0, .42) + (tile ? '<rect x="-1200" y="60" width="2400" height="1340" fill="url(#cu_tile)" opacity=".36"/>' : "") }); }
  // the face: skin tones brushed on in soft layers
  var L = "", NS = "", A = new Air(), uo = g.uo, lo = g.lo, um = at(uo, .5), lm = at(lo, .5), cl = at(g.ui, 0), cr = at(g.ui, 1);
  L += spot(-330, -190, 230, 210, "bl", .22) + spot(326, -190, 220, 210, "bl", .26) + spot(-250, -300, 230, 200, "li", .5) + spot(230, -310, 160, 160, "li", .26);
  A.add(CR(J.slice(13)), TONE.sh, 200, .72, "translate(20 6)").add(CR(J.slice(0, 14)), TONE.sh, 90, .5, "translate(-14 4)").add(CR(J.slice(7, 20)), TONE.deep, 60, .5, "translate(0 12)");
  // folds from the nose to the mouth's corners and below them
  A.add([[-122, -196], [-178, -124], [-222, -44], [-238, 44]], TONE.sh, 64, .5).add([[126, -196], [182, -124], [226, -44], [242, 48]], TONE.sh, 68, .58).add([[-156, -176], [-214, -100], [-258, -6]], "#fff0e2", 50, .22).add([[cl[0] - 12, cl[1] + 4], [-222, 62], [-206, 122]], TONE.sh, 44, .5).add([[cr[0] + 12, cr[1] + 4], [226, 64], [210, 126]], TONE.sh, 46, .56);
  L += spot(cl[0] - 8, cl[1], 38, 28, "deep", .5) + spot(cr[0] + 8, cr[1], 38, 28, "deep", .56);
  // the groove under the nose
  A.add([[0, -156], [0, -104], [um[0], um[1] + 2]], TONE.sh, 46, .72).add([[-30, -156], [-37, -108], [uo[8][0], uo[8][1] + 2]], "#ffeedd", 27, .62).add([[30, -156], [37, -108], [uo[14][0], uo[14][1] + 2]], "#ffeedd", 23, .5).add([[50, -150], [68, -104], [92, -62]], TONE.sh, 32, .4).add([[-52, -150], [-72, -104], [-96, -62]], TONE.sh, 28, .26);
  // under the lower lip: the crease, then the chin catching the light
  var c0 = lm[1] + 36; A.add([[-156, c0 - 40], [-80, c0 - 8], [0, c0 + 4], [84, c0 - 8], [160, c0 - 40]], TONE.sh, 74, .85).add([[-86, c0 - 10], [0, c0 + 1], [88, c0 - 10]], TONE.deep, 34, .5);
  L += spot(-16, lerp(c0, chin, .55), 132, 76, "li", .72) + spot(-36, lerp(c0, chin, .5), 48, 25, "wh", .34) + spot(4, lerp(c0, chin, .8), 30, 26, "sh", .26) + spot(-186, 122, 88, 78, "li", .26);
  // the nose from the front
  if (o.nose !== false) {
    A.add([[-74, -1000], [-52, -700], [-54, -460], [-64, -340], [-90, -240]], TONE.sh, 72, .42).add([[80, -1000], [58, -700], [58, -460], [70, -340], [98, -240]], TONE.sh, 86, .6).add([[-120, -224], [-128, -188], [-112, -156], [-80, -144]], TONE.deep, 34, .62).add([[124, -224], [132, -188], [116, -154], [84, -142]], TONE.deep, 38, .72).add([[-72, -140], [0, -130], [74, -140]], TONE.sh, 48, .7);
    L += spot(-6, -460, 46, 380, "li", .5) + spot(-12, -232, 52, 42, "li", .85) + spot(-20, -240, 24, 16, "wh", .7) + spot(-92, -206, 36, 36, "li", .4) + spot(92, -210, 32, 32, "li", .22) + spot(0, -160, 28, 24, "li", .4);
  }
  // the pale ridge round the lips, and the filler that has crept above it
  A.add(CR(uo.map(function (p, k) { var u = k / 22; return [p[0], p[1] - 7 * Math.pow(Math.sin(Math.PI * u), .5)]; })), "#fff2e6", 17, .95 * (1 - .8 * g.shelf)).add(CR(lo.map(function (p, k) { var u = k / 22; return [p[0], p[1] + 7 * Math.pow(Math.sin(Math.PI * u), .5)]; })), "#fff2e6", 13, .4);
  var sh = "";
  if (g.shelf) { var H = 50 * g.shelf, top = uo.map(function (p, k) { var u = k / 22, a = Math.pow(Math.sin(Math.PI * u), .55); return [p[0] * (1 + .03 * a), p[1] - H * a * (k === 11 ? .92 : 1)]; }), sd = PL(uo.concat(top.slice().reverse()), true), B = new Air();
    B.add(CR(top.map(function (p, k) { return [p[0], lerp(p[1], uo[k][1], .30)]; })), "#fff0e2", 24, .8 * g.shelf).add(CR(top.map(function (p, k) { return [p[0], lerp(p[1], uo[k][1], .72)]; })), TONE.sh, 26, .5 * g.shelf).add(CR(uo), TONE.sh, 30, .85 * g.shelf).add(CR(uo), TONE.bl, 22, .35 * g.shelf);
    A.add(CR(top), TONE.sh, 40 * g.shelf + 8, .95 * g.shelf, "translate(0 -9)").add(CR(top), TONE.deep, 16, .4 * g.shelf, "translate(0 -5)"); sh = clip(sd, path(sd, "#f0c0a0", null, 0, .75 * g.shelf) + B.out()); }
  L += A.out() + sh;
  if (o.nose !== false) { L += path(tap([[-108, -240], [-124, -210], [-127, -184], [-116, -160], [-98, -146], [-76, -147]], 6 * q), "#7c4028", null, 0, .8) + path(tap([[112, -240], [128, -210], [131, -184], [120, -158], [102, -144], [80, -145]], 6.6 * q), "#6f3722", null, 0, .86) + path(tap([[-28, -143], [-12, -136], [0, -138.5], [12, -136], [30, -143]], 4 * q), "#8a4a30", null, 0, .7);
    [-1, 1].forEach(function (s) { var N = CR([[s * 24, -150], [s * 33, -162], [s * 48, -170], [s * 64, -167], [s * 77, -155], [s * 78, -147], [s * 60, -146], [s * 42, -143], [s * 29, -144]], true); L += soft(N, TONE.deep, 18, .6); NS += path(N, "#210b08") + clip(N, spot(s * 56, -145, 30, 9, "bl", .55) + soft([[s * 34, -160], [s * 52, -167], [s * 70, -160]], "#000", 9, .8)) + path(tap([[s * 20, -148], [s * 34, -169], [s * 58, -176], [s * 80, -162]], 4 * q), "#8a4a30", null, 0, .7); }); }
  L += path(tap([[-134, -170], [-184, -110], [-222, -38]], 3.6 * q), "#8d5034", null, 0, .42) + path(tap([[138, -170], [188, -110], [226, -36]], 4 * q), "#84482d", null, 0, .5);
  if (o.eyes) L += shutEyes(t, o.eyes === "open");
  // relief of the skin: it stretches and travels with the jaw
  if (tile) { var hol = clip(dj, ""), sc = (260 + g.chin) / 260; L += '<g opacity=".52"><rect x="-460" y="-1100" width="920" height="1040" fill="url(#cu_tile)"/><rect x="-460" y="-60" width="920" height="260" fill="url(#cu_tile)" transform="translate(0 -60) scale(1 ' + (Math.round(sc * 1e4) / 1e4) + ') translate(0 60)"/><rect x="-460" y="200" width="920" height="200" fill="url(#cu_tile)" transform="translate(0 ' + f(g.chin) + ')"/></g>'; }
  L += NS;
  // fine down: almost invisible, it only catches the light
  var h1 = "", h2 = ""; for (i = 0; i < 260; i++) { var u = rnd(i + 50), hx, hy, a; if (i < 120) { hx = (u - .5) * 330; hy = -78 - g.P * 30 - 50 * g.shelf - rnd(i + 90) * 50; if (Math.abs(hx) < 16) continue; a = Math.PI / 2 + hx * .004 + (rnd(i) - .5) * .5; } else { var e = at(J, rnd(i + 7) * .8 + .1); hx = e[0] * (.84 + .15 * u); hy = lerp(-60, e[1], .82 + .17 * u); a = Math.atan2(1, e[0] / 300); } var l = 6 + 6 * rnd(i + 200), hs = "M" + f(hx) + " " + f(hy) + "q" + f(Math.cos(a) * l * .5 + 1.2) + " " + f(Math.sin(a) * l * .5) + " " + f(Math.cos(a) * l) + " " + f(Math.sin(a) * l); if (i % 2) h1 += hs; else h2 += hs; }
  L += path(h1, null, "#fff3e4", .8 * q, .5) + path(h2, null, "#94603f", .7 * q, .26);
  var mk = low([122, 150]); L += spot(mk[0], mk[1], 11, 11, "deep", .4) + '<ellipse cx="' + f(mk[0]) + '" cy="' + f(mk[1]) + '" rx="4.8" ry="4.2" fill="#6b3622"/><ellipse cx="' + f(mk[0] - 1.4) + '" cy="' + f(mk[1] - 1.4) + '" rx="1.6" ry="1.1" fill="#c08a6a"/>';
  if (o.pale) L += spot(o.pale.x, o.pale.y - 14, 62, 34, "li", .8 * o.pale.a);
  if (o.prick) L += spot(o.prick.x, o.prick.y, 34, 26, "deep", .4 * (o.prick.a == null ? 1 : o.prick.a));
  out += clip(dj, path(dj, "url(#cu_skin)") + L);
  var fz = ""; for (i = 0; i < 90; i++) { var e3 = at(J, .16 + .7 * rnd(i + 400)), nx = e3[0] / 420, ny = clamp((e3[1] + 60) / 300), ln = Math.hypot(nx, ny) || 1, hl = 7 + 6 * rnd(i + 21); fz += "M" + f(e3[0]) + " " + f(e3[1]) + "q" + f(nx / ln * hl * .5 + 1) + " " + f(ny / ln * hl * .5 + 2) + " " + f(nx / ln * hl) + " " + f(ny / ln * hl + 3); }
  out += path(fz, null, "#c99a78", .9 * q, .6) + path(CR(J), null, INK, 2.6 * q);
  if (HC) out += sideHair(t, HC, true);
  out += lips(Object.assign({}, o, { g: g }));
  if (o.prick) { var K2 = o.prick, A2 = K2.a == null ? 1 : K2.a, rr = ""; for (i = 0; i < 9; i++) { var an = i / 9 * 6.283 + rnd(i) * .5, r0 = 6 + 2 * rnd(i + 3), r1 = r0 + 7 + 13 * rnd(i + 5), am = an + .2; rr += tap([[K2.x + Math.cos(an) * r0, K2.y + Math.sin(an) * r0 * .8], [K2.x + Math.cos(am) * (r0 + r1) / 2, K2.y + Math.sin(am) * (r0 + r1) * .4], [K2.x + Math.cos(an) * r1, K2.y + Math.sin(an) * r1 * .8]], 1.7 * Math.sqrt(q), { m: 2 }); }
    out += spot(K2.x, K2.y + 2, 24, 18, "wine", .5 * A2) + '<path d="' + rr + '" fill="#6b2a2a" opacity="' + f(.42 * A2) + '"/><ellipse cx="' + f(K2.x) + '" cy="' + f(K2.y) + '" rx="4.6" ry="3.6" fill="#3a0a12" opacity="' + f(.8 * A2) + '"/>' + path(tap([[K2.x - 12, K2.y + 7], [K2.x, K2.y + 10], [K2.x + 12, K2.y + 6]], 3.4), "#ffe9de", null, 0, .6 * A2); }
  return { svg: out, g: g, chin: chin };
}

// ── gloved hands ── outlines read off two photos of real injections, in the photo's own pixels, then turned and scaled
var NIT = { base: "#7fc3e4", dark: "#0b4a77", light: "#eefaff", line: "#0f5a8a", mid: "#4aa3cf" };
function tf(ox, oy, k, rot) { var c = Math.cos(rot * Math.PI / 180), s = Math.sin(rot * Math.PI / 180); return function (p) { var x = (p[0] - ox) * k, y = (p[1] - oy) * k; return [x * c - y * s, x * s + y * c]; }; }
function handSyringe(o) {
  o = o || {}; var C = o.glove || NIT, T = tf(527, 309, 3.25, -27), M = function (p) { return p.map(T); }, q = o.lw || 1, push = (o.push || 0) * 21, i;
  function g(pts, x) { x = x || {}; function S(a, k) { return (a || []).map(function (e) { return [M(e[0]), e[1], e[2], e[3]]; }); } return part(M(pts), Object.assign({ fill: C.base, dark: C.dark, light: C.light, line: C.line, rim: 15, sw: 2.8 * q }, x, { hi: S(x.hi), ao: S(x.ao), fo: S(x.fo) })); }
  // sleeve, back of the hand with the wrist, the dark hollow of the palm
  var under = part(M([[668, 92], [742, 56], [880, 0], [960, 190], [800, 232], [700, 262], [682, 180]]), { fill: "#f3f5f4", dark: "#6c7a86", light: "#fff", line: "#8896a2", rim: 22, sw: 2.8 * q, fo: [[M([[690, 120], [716, 170], [712, 236]]), 7, .5], [M([[740, 90], [770, 150], [764, 224]]), 6, .4]] });
  under += g([[474, 161], [490, 155], [502, 148], [511, 145], [522, 144], [536, 143.6], [546, 142], [556, 142.4], [566, 145], [577, 149.5], [584, 141], [589, 130], [595, 121], [603, 117], [616, 115], [640, 111], [668, 103], [690, 98], [712, 236], [690, 250], [664, 262], [640, 278], [604, 290], [592, 280], [560, 262], [520, 250], [480, 215], [466, 200]],
    { hi: [[[[506, 156], [534, 152], [562, 154], [588, 166]], 34, .75], [[[600, 128], [628, 124], [662, 116]], 30, .7], [[[590, 160], [608, 178], [616, 206]], 26, .5]], ao: [[[[566, 158], [584, 152], [598, 134]], 30, .5], [[[640, 280], [664, 240], [668, 196]], 60, .5], [[[600, 226], [604, 256], [602, 288]], 40, .6]],
      fo: [[[[590, 146], [612, 150], [640, 152], [668, 148]], 8, .5], [[[594, 134], [618, 136], [650, 132], [680, 124]], 6, .4], [[[580, 156], [600, 170], [611, 192], [615, 216]], 7, .55], [[[570, 164], [592, 178], [604, 200], [608, 222]], 6, .5], [[[562, 172], [584, 186], [598, 206]], 5, .45], [[[602, 150], [622, 168], [632, 194], [634, 224]], 6, .4], [[[616, 160], [640, 178], [650, 208]], 5, .35], [[[536, 150], [545, 158], [548, 168]], 4, .3], [[[506, 152], [512, 164], [508, 178]], 5, .35]] });
  under += g([[554, 258], [562, 248], [572, 240], [588, 225], [598, 219], [604, 226], [608, 246], [606, 272], [601, 290], [592, 281], [586, 270], [578, 265], [566, 262]], { fill: "#0d4467", lt: .1, fo: [[[[566, 250], [582, 244], [598, 236]], 5, .5], [[[576, 258], [590, 254], [602, 252]], 5, .4]] });
  // first finger, lying along the barrel, its pad beside the lip
  under += g([[337, 183], [340, 178.5], [347, 176], [358, 175], [370, 175], [380, 176.6], [388, 178.6], [396, 178.6], [406, 177.4], [420, 175], [438, 171.4], [460, 166], [482, 158], [500, 160], [498, 178], [486, 194], [474, 203], [462, 204.4], [454, 205], [438, 207], [418, 209.6], [402, 211.6], [386, 213], [374, 213.4], [364, 211.6], [354, 206], [346, 197.5], [340, 190]],
    { hi: [[[[348, 183], [366, 181], [384, 184]], 24, .95], [[[402, 184], [430, 180], [462, 173]], 24, .85], [[[344, 188], [350, 196], [358, 202]], 10, .5]], ao: [[[[392, 178], [396, 192], [393, 212]], 22, .4], [[[470, 176], [478, 190], [470, 204]], 34, .5]],
      fo: [[[[390, 180], [396, 188], [395, 199]], 6, .6], [[[384, 180], [389, 189], [387, 202]], 4.5, .45], [[[398, 180], [404, 189], [402, 202]], 4.5, .5], [[[366, 209], [392, 205], [424, 199], [452, 190]], 5, .55], [[[374, 204], [400, 199], [430, 192]], 4, .4], [[[412, 206], [436, 201], [458, 193], [474, 180]], 6, .55], [[[446, 204], [462, 197], [476, 184], [486, 170]], 7, .6], [[[424, 178], [450, 176], [474, 168]], 4, .35], [[[352, 178], [356, 186], [353, 196]], 3.5, .3], [[[456, 172], [466, 180], [468, 192]], 5, .45]] });
  // second finger, behind the barrel
  under += g([[500, 172], [488, 176], [480, 184], [472, 196], [465, 208], [458, 220], [453, 230], [451, 240], [451, 252], [453, 264], [456, 276], [460, 292], [466, 308], [474, 319], [482, 329], [500, 330], [512, 290], [516, 240], [524, 200], [520, 178]],
    { hi: [[[[484, 190], [468, 214], [459, 238], [458, 258]], 26, .9]], ao: [[[[462, 262], [472, 296], [490, 326]], 60, .85], [[[498, 200], [484, 226], [478, 250]], 26, .5]], fo: [[[[476, 192], [482, 204], [494, 208]], 5, .4], [[[455, 236], [466, 240], [478, 238]], 5, .5], [[[453, 246], [464, 251], [478, 250]], 4.5, .45], [[[466, 208], [474, 214], [484, 214]], 4, .35], [[[470, 214], [463, 232], [462, 250]], 4, .35]] });
  // third finger, its tip under the barrel
  under += g([[530, 170], [520, 176], [510, 184], [500, 200], [490, 216], [482, 232], [478, 248], [477, 264], [480, 282], [486, 292], [516, 300], [536, 250], [556, 200], [548, 178]], { hi: [[[[514, 192], [498, 214], [488, 238], [486, 258]], 25, .9]], ao: [[[[480, 262], [486, 278], [500, 290]], 34, .7], [[[540, 196], [518, 222], [500, 250]], 28, .55]], fo: [[[[482, 236], [493, 240], [504, 238]], 5, .5], [[[479, 246], [491, 251], [503, 249]], 4.5, .45], [[[504, 198], [512, 206], [522, 206]], 4, .35], [[[528, 176], [512, 194], [500, 214]], 5, .45]] });
  // the finger in front of the barrel, hooked over the flange
  var mid = g([[596, 190], [580, 182], [566, 182], [552, 188], [540, 200], [526, 214], [510, 232], [500, 250], [493, 266], [488, 278], [485, 292], [481, 308], [478, 322], [481, 332], [490, 339], [500, 343.6], [510, 347], [518, 345], [524, 336], [531, 316], [535, 294], [539, 276], [544, 266], [552, 260], [557, 252], [563, 249], [570, 242], [577, 239], [580, 232], [588, 226], [598, 220], [603, 206]],
    { hi: [[[[556, 196], [534, 216], [516, 238], [504, 262]], 34, .95], [[[500, 270], [494, 296], [490, 320]], 22, .8], [[[570, 190], [584, 198], [590, 208]], 22, .5]], ao: [[[[536, 286], [528, 316], [516, 342]], 26, .6], [[[566, 236], [554, 250], [544, 262]], 24, .5]],
      fo: [[[[554, 222], [564, 230], [566, 242]], 6, .7], [[[548, 228], [558, 238], [560, 250]], 5.5, .6], [[[562, 216], [573, 224], [576, 236]], 5.5, .6], [[[540, 232], [549, 244], [551, 256]], 5, .5], [[[572, 210], [582, 218], [585, 228]], 5, .5], [[[496, 266], [510, 272], [524, 270]], 5, .45], [[[492, 276], [508, 282], [524, 280]], 4.5, .4], [[[578, 188], [590, 198], [596, 212]], 5, .4], [[[566, 188], [580, 200], [588, 216]], 4.5, .4], [[[528, 220], [520, 240], [518, 262]], 4.5, .35], [[[512, 300], [506, 318], [504, 336]], 4.5, .35], [[[556, 192], [545, 206], [530, 218]], 4, .3]] });
  // the thumb on the plunger: it travels with the push, its root stays
  var ux = Math.cos(27 * Math.PI / 180), uy = Math.sin(27 * Math.PI / 180); function th(p) { var k = ease((p[1] - 236) / 90) * push; return [p[0] - ux * k, p[1] - uy * k]; }
  function mv(a) { return a.map(function (e) { return [e[0].map(th), e[1], e[2], e[3]]; }); }
  var over = g([[602, 226], [606, 250], [604, 272], [601, 287], [598, 300], [592, 314], [588, 330], [583, 344], [578, 355], [575, 363], [575.4, 371], [580, 378.5], [588, 383], [597, 382], [605, 375.6], [612, 364], [620, 354], [634, 338], [650, 314], [662, 288], [668, 258], [662, 230], [646, 206], [624, 200], [608, 208]].map(th),
    { hi: mv([[[[620, 226], [618, 262], [610, 300], [596, 338]], 34, .95], [[[588, 356], [583, 366], [586, 375]], 13, .85], [[[640, 226], [648, 254], [642, 282]], 24, .4]]), ao: mv([[[[650, 312], [628, 342], [606, 372]], 34, .5], [[[606, 230], [608, 260], [603, 288]], 18, .45]]),
      fo: mv([[[[600, 300], [612, 306], [626, 304]], 6, .55], [[[597, 309], [610, 316], [624, 315]], 5.5, .5], [[[594, 318], [606, 325], [618, 325]], 5, .45], [[[610, 214], [622, 236], [622, 262]], 6, .45], [[[624, 206], [640, 230], [642, 262]], 6, .45], [[[640, 208], [656, 234], [656, 266]], 5, .4], [[[604, 252], [616, 268], [632, 276]], 5, .4], [[[632, 336], [616, 344], [604, 356]], 4, .35]]) });
  return { under: under, mid: mid, over: over, rest: 175 - (o.push || 0) * 68 };
}
function handChin(o) {
  o = o || {}; var C = o.glove || NIT, T = tf(223.5, 117, 2.454, 0), q = o.lw || 1, dy = o.dy || 0, M = function (p) { return p.map(function (e) { var r = T(e); return [r[0], r[1] + dy]; }); };
  function g(pts, x) { x = x || {}; function S(a) { return (a || []).map(function (e) { return [M(e[0]), e[1], e[2], e[3]]; }); } return part(M(pts), Object.assign({ fill: C.base, dark: C.dark, light: C.light, line: C.line, rim: 13, sw: 2.8 * q }, x, { hi: S(x.hi), ao: S(x.ao), fo: S(x.fo) })); }
  var out = "";
  // little finger, ring finger, middle and first finger under the chin, the palm, then the thumb on the jaw
  out += g([[96, 288], [112, 290], [134, 291], [148, 296], [160, 305], [168, 318], [170, 330], [166, 342], [156, 348], [140, 345], [122, 332], [104, 316], [90, 302]], { hi: [[[[118, 296], [140, 302], [156, 316]], 20, .85]], ao: [[[[108, 290], [134, 292], [156, 300]], 16, .6]], fo: [[[[128, 294], [130, 306], [124, 320]], 4.5, .45], [[[138, 298], [141, 311], [136, 326]], 4, .4]] });
  out += g([[60, 250], [96, 258], [120, 268], [140, 271.6], [165, 271], [200, 269.6], [220, 266], [236, 262], [241, 265], [244, 272], [243, 280], [237, 286], [222, 289], [200, 290], [160, 291], [135, 291.6], [110, 293], [86, 295], [66, 288], [50, 272]], { hi: [[[[120, 277], [160, 277], [204, 276], [234, 271]], 20, .9]], ao: [[[[104, 268], [150, 273], [210, 270], [238, 264]], 16, .55]], fo: [[[[168, 272], [172, 280], [169, 290]], 5, .5], [[[177, 272], [181, 280], [178, 290]], 4.5, .45], [[[212, 269], [215, 277], [213, 287]], 4, .4], [[[118, 270], [130, 278], [132, 290]], 5, .4], [[[80, 270], [104, 280], [130, 283]], 5, .4]] });
  out += g([[-60, 156], [0, 158], [12, 160], [28, 167], [44, 176], [58, 184], [68, 197], [77, 206], [86, 215], [98, 225], [112, 231.4], [130, 232], [146, 229.6], [165, 232], [186, 236], [212, 238], [240, 236], [256, 232], [263, 236], [265.4, 243], [262, 251], [254, 256], [240, 259], [228, 263.6], [206, 268], [180, 270], [150, 271], [128, 272], [116, 280], [106, 293], [86, 296], [66, 289], [46, 272], [26, 260], [12, 252], [2, 232], [-10, 224], [-60, 230]],
    { hi: [[[[-20, 176], [20, 186], [50, 212], [72, 244]], 44, .8], [[[8, 236], [34, 254], [70, 279]], 22, .6], [[[136, 243], [168, 243], [206, 247], [232, 246]], 24, .9], [[[244, 240], [256, 240], [260, 246]], 11, .8]], ao: [[[[24, 168], [48, 182], [74, 208], [100, 228]], 30, .85], [[[140, 230], [190, 236], [244, 234]], 20, .7], [[[92, 226], [106, 240], [108, 258]], 30, .35]],
      fo: [[[[84, 214], [80, 232], [88, 250]], 6, .6], [[[94, 222], [89, 238], [95, 256]], 6, .6], [[[104, 228], [99, 242], [104, 262]], 5.5, .55], [[[114, 232], [110, 246], [114, 266]], 5.5, .5], [[[125, 233], [121, 246], [124, 266]], 5, .5], [[[136, 232], [133, 246], [137, 266]], 5, .45], [[[148, 232], [146, 246], [150, 266]], 4.5, .4], [[[210, 239], [214, 248], [211, 262]], 5, .5], [[[218, 239], [223, 247], [221, 261]], 4.5, .5], [[[204, 240], [206, 250], [202, 264]], 4, .4], [[[240, 237], [244, 246], [241, 257]], 4, .4], [[[160, 252], [186, 246], [212, 250]], 4.5, .4],
        [[[2, 168], [18, 168], [30, 178]], 5, .45], [[[0, 178], [22, 184], [40, 200]], 5, .4], [[[20, 214], [44, 234], [66, 262]], 5, .4], [[[60, 202], [62, 226], [76, 250]], 6, .45], [[[34, 206], [52, 228], [72, 258]], 4.5, .4], [[[76, 256], [92, 268], [104, 286]], 5, .4]] });
  out += g([[-60, 40], [0, 48], [20, 58], [35, 69], [46, 80], [58, 95], [70, 112], [77, 122], [76, 130], [82, 136.6], [96, 146], [110, 158], [125, 175], [135, 192], [142, 208], [143.4, 218], [138.6, 226], [128, 231], [115, 231], [105, 226.6], [95, 218], [80, 204], [70, 193], [57, 180], [42, 173], [28, 166], [12, 160], [-60, 152]],
    { hi: [[[[-20, 70], [20, 86], [54, 118], [84, 152], [108, 180]], 46, .85], [[[104, 176], [120, 194], [128, 212]], 24, .9], [[[126, 214], [132, 220], [128, 226]], 9, .8]], ao: [[[[0, 154], [34, 164], [66, 186], [98, 218]], 34, .7], [[[74, 118], [82, 134], [98, 148]], 16, .5]], fo: [[[[74, 128], [66, 138], [52, 142]], 7, .65], [[[80, 136], [74, 150], [60, 158]], 6, .55], [[[88, 142], [84, 158], [72, 170]], 5, .5], [[[66, 112], [56, 122], [40, 126]], 5.5, .5], [[[4, 110], [30, 120], [52, 142], [62, 166]], 6, .45], [[[-10, 128], [20, 140], [42, 162]], 6, .5], [[[-10, 84], [20, 96], [44, 114]], 5, .35], [[[100, 152], [98, 168], [88, 184]], 4.5, .4], [[[112, 164], [112, 180], [102, 198]], 4, .35], [[[20, 62], [28, 76], [26, 92]], 4.5, .35]] });
  return out;
}

// ── a bare fist squeezing a tube ── seen from the side of the first finger, traced from a photo; photo pixels, the tube runs off to the left at about -21 degrees through (385,165).
// o.squeeze 0..1 closes the fingers; returns {under: the thumb behind the tube, over: the fingers in front of it, bite: how far the tube's walls come in}
var SKINHAND = { base: "#e3a988", dark: "#7a3a22", light: "#fff0e2", line: "#7c3f28" };
function handSqueeze(o) {
  o = o || {}; var gl = o.glove, C = gl || o.skin || SKINHAND, q = o.lw || 1, k = o.squeeze || 0, id = "cu_tile2";
  // the first finger's tip and the thumb come toward each other as it squeezes
  function mv(dir) { return function (p) { var w = ease((560 - p[0]) / 170), v = ease((p[1] - 20) / 150); return [p[0] - 5 * k * w * v, p[1] + dir * 9 * k * w * v]; }; }
  function g(pts, x, dir) { var M = mv(dir == null ? 1 : dir); x = x || {}; function S(a) { return (a || []).map(function (e) { return [e[0].map(M), e[1], e[2], e[3]]; }); } var P = pts.map(M), d = CR(P, true); return part(P, Object.assign({ fill: C.base, dark: C.dark, light: C.light, line: C.line, rim: 13, sw: 2.6 * q, under: gl ? "" : path(d, "url(#" + id + ")", null, 0, .5) }, x, { hi: S(x.hi), ao: S(x.ao), fo: S(x.fo) })); }
  // the thumb, underneath, its print to us
  var pr = ""; for (var i = 0; i < 8; i++) pr += CR([[398 + i * 1.5, 226 + i * 3.1], [410 + i * 2, 218 + i * 3.0], [426 + i * 2, 219 + i * 3.1], [438 + i * 1.2, 226 + i * 2.4]].map(mv(-1)));
  var under = g([[395, 208], [390, 218], [389, 230], [393, 241], [401, 249], [413, 253], [428, 251], [444, 244], [464, 236], [486, 228], [512, 220], [520, 190], [470, 180], [430, 184], [406, 196]], { hi: [[[[398, 222], [402, 238], [416, 246]], 12, .75]], ao: [[[[402, 206], [440, 206], [490, 214]], 26, .85]], fo: [[[[450, 214], [456, 226], [454, 240]], 3, .5], [[[458, 212], [464, 224], [462, 237]], 2.6, .4]], over: gl ? "" : path(pr, null, "#a9623f", 1, .55) }, -1);
  // the back of the hand, then little, ring and second finger one behind the other, then the first finger curled over the tube
  var rest = g([[470, -110], [500, -146], [548, -184], [620, -236], [700, -300], [760, -352], [900, -250], [866, -190], [836, -120], [830, -60], [800, 20], [600, 20], [480, -20]], { rim: 26, hi: [[[[540, -150], [620, -210], [720, -280]], 60, .6], [[[640, -120], [720, -190], [800, -250]], 40, .35]], ao: [[[[840, -60], [850, -140], [890, -220]], 60, .6], [[[520, -90], [560, -120], [590, -90]], 26, .4], [[[610, -100], [650, -128], [684, -100]], 26, .45], [[[706, -100], [742, -118], [772, -84]], 26, .45]], fo: [[[[566, -112], [620, -160], [690, -214]], 6, .18], [[[660, -118], [716, -168], [776, -220]], 6, .18]] });
  var ML0 = [[506, -96], [494, -40], [476, 6], [470, 18], [480, 40], [488, 64], [494, 90], [500, 108], [512, 128], [526, 144], [542, 160], [556, 172], [566, 182], [582, 191], [602, 197], [622, 197], [640, 190], [650, 176], [652, 158], [646, 140], [632, 120], [619, 98], [614, 70], [604, 38], [594, 8], [592, -30], [598, -70], [600, -104], [582, -132], [548, -138], [522, -124]];
  function finger(dx, dy, k2) { var c = [560, 100], T = function (p) { return [c[0] + dx + (p[0] - c[0]) * k2, c[1] + dy + (p[1] - c[1]) * k2]; }, X = function (l) { return l.map(function (e) { return [e[0].map(T), e[1] * k2, e[2], e[3]]; }); };
    return g(ML0.map(T), { hi: X([[[[522, -90], [508, -20], [520, 40]], 34, .5], [[[516, 60], [540, 104], [568, 128]], 34, .5]]), ao: X([[[[494, 60], [508, 116], [546, 158], [580, 184]], 24, .6], [[[566, 176], [610, 184], [644, 168]], 30, .75], [[[600, -60], [598, 10], [616, 74], [636, 122]], 22, .6]]),
      fo: X([[[[530, 136], [562, 122], [606, 118]], 4.4, .5], [[[540, 146], [572, 132], [618, 126]], 3.8, .42], [[[524, 124], [552, 112], [592, 108]], 3.4, .34], [[[556, 160], [588, 150], [634, 142]], 2.8, .3], [[[498, 34], [516, 44], [536, 46]], 2.8, .24], [[[514, 80], [532, 88], [552, 88]], 2.4, .2], [[[534, -104], [560, -112], [586, -100]], 4, .32], [[[540, -92], [562, -98], [584, -88]], 3, .26]]) }); }
  rest += finger(196, -44, .86) + finger(102, -20, .97) + finger(0, 0, 1);
  var over = rest + g([[492, -108], [464, -100], [446, -76], [437, -48], [430, -20], [425, 6], [423, 22], [421, 36], [418, 50], [410, 60], [400, 74], [392, 88], [388, 104], [387.6, 120], [391, 136], [398, 149], [409, 162], [421, 175], [436, 189], [452, 202], [470, 214], [490, 221], [508, 223], [526, 219], [544, 209], [558, 196], [566, 184], [554, 174], [540, 160], [524, 144], [511, 128], [500, 110], [492, 92], [487, 66], [480, 40], [471, 18], [480, 0], [494, -34], [508, -70], [512, -90]],
    { hi: [[[[462, -78], [444, -20], [432, 36], [412, 88]], 30, .6], [[[402, 98], [404, 126], [424, 154], [458, 182]], 24, .8], [[[470, 196], [500, 208], [530, 204]], 14, .5]], ao: [[[[500, -60], [474, 20], [488, 80], [508, 124], [548, 170]], 20, .7], [[[396, 146], [430, 184], [474, 216], [520, 222]], 20, .6], [[[470, 88], [486, 98], [498, 108]], 18, .5]],
      fo: [[[[474, 92], [486, 96], [500, 107]], 5, .85], [[[404, 126], [418, 118], [438, 116]], 3.8, .55], [[[408, 134], [424, 126], [446, 126]], 3.6, .52], [[[416, 144], [432, 136], [452, 138]], 3, .42], [[[402, 112], [416, 106], [432, 106]], 2.8, .36], [[[520, 219], [528, 206], [544, 196]], 3.2, .5], [[[508, 222], [518, 208], [536, 196]], 2.6, .36], [[[424, 34], [436, 42], [450, 44]], 3, .36], [[[418, 50], [432, 56], [448, 58]], 3, .34], [[[440, 170], [462, 164], [486, 170]], 2.4, .25], [[[474, -78], [488, -86], [502, -80]], 3.6, .34]] });
  // light hairs on the back of the finger
  var hr = ""; for (i = 0; i < 70; i++) { var fi = i % 3, hx = 512 + 66 * rnd(i + 3) + fi * 98, hy = -40 + 110 * rnd(i + 70) - fi * 20; hr += "M" + f(hx) + " " + f(hy) + "q" + f(3 + 3 * rnd(i)) + " " + f(4 + 3 * rnd(i + 9)) + " " + f(3 + 2 * rnd(i + 4)) + " " + f(11 + 7 * rnd(i + 5)); } if (gl) { var wr = "", wl = ""; for (i = 0; i < 44; i++) { var F = i % 4, gx = 424 + F * 104 + 40 * rnd(i + 3) + (F ? 20 : 0), gy = (F ? 20 : 60) + 130 * rnd(i + 40) - F * 14, L2 = 16 + 20 * rnd(i + 8), P2 = [[gx, gy], [gx + L2 * .5, gy - 4 - 5 * rnd(i)], [gx + L2, gy - 2 + 5 * rnd(i + 5)]]; wr += tap(P2, 2.4); wl += tap(P2.map(function (e) { return [e[0] - .8, e[1] - 2.2]; }), 1.8); } over += path(wl, C.light, null, 0, .55) + path(wr, C.line, null, 0, .4); } else over += path(hr, null, "#8a5236", .9, .3);
  return { under: under, over: over, bite: k };
}

return { DEFS: DEFS, TONE: TONE, NITRILE: NIT, face: face, lips: lips, geom: geom, handSyringe: handSyringe, handChin: handChin, handSqueeze: handSqueeze, Air: Air, part: part, tap: tap, samp: samp, tf: tf, spot: spot, soft: soft, clip: clip, path: path, CR: CR, PL: PL, at: at, ramp: ramp, rnd: rnd, lerp: lerp, clamp: clamp, ease: ease, f: f, INK: INK };
})();
if (typeof PERSON !== "undefined") { PERSON.closeup = CLOSEUP; }
