// Shots shared by both samples. cam(u) gives the image region {x,y,w} (image px) that fills the frame width.
// Overlays are drawn in frame coordinates through toScr(); colours switch with MODE (A dark/yellow, B paper/ink/orange).
var IMGS = {
  preg:   { w: 750, h: 804, credit: 'Pregnant fetus anatomy diagram — Freepik' },
  pelvis: { w: 1707, h: 1800, credit: 'Anatomy human pelvis — Freepik' },
};
var PILLS = [
  { t0: 5.6, t1: 11.7, txt: 'هرمون الريلاكسين' },
  { t0: 12.6, t1: 17.2, txt: 'هرمون الأوكسيتوسين' },
];
function C() { return MODE === 'A' ? { ln: '#ffd166', tx: '#fff', ac: '#ffd166', cls: 'lab' } : { ln: '#2a2016', tx: '#2a2016', ac: '#bd552f', cls: 'lab' }; }
// leader-line label: dot at p (image px), line drawn to q (frame px), text appears
function label(t, t0, p, d, txt, toScr, anchor) {
  var c = C(), a = toScr(p), q = [a[0] + d[0], a[1] + d[1]], u = at(t, t0, .45), v = at(t, t0 + .3, .3);
  if (u <= 0) return '';
  var x = lerp(a[0], q[0], u), y = lerp(a[1], q[1], u);
  return '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="2.6" fill="' + c.ac + '"/>' +
    '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + x + '" y2="' + y + '" stroke="' + c.ln + '" stroke-width="1"/>' +
    '<g opacity="' + v + '"><rect x="' + (q[0] - txt.length * 4.6 - 8) + '" y="' + (q[1] - 11) + '" width="' + (txt.length * 9.2 + 16) + '" height="22" rx="' + (MODE === 'A' ? 11 : 0) + '" fill="' + (MODE === 'A' ? '#0b1220' : '#eee5d0') + '" stroke="' + c.ac + '" stroke-width="1.2"/>' +
    '<text x="' + q[0] + '" y="' + (q[1] + 5) + '" text-anchor="middle" style="font:800 13px Noto Sans Arabic;fill:' + (MODE === 'A' ? '#fff' : '#2a2016') + '">' + txt + '</text></g>';
}
function arrow(x1, y1, x2, y2, col, w) {
  var ang = Math.atan2(y2 - y1, x2 - x1), h = 7;
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + (w || 2.4) + '" stroke-linecap="round"/>' +
    '<path d="M' + x2 + ' ' + y2 + ' L' + (x2 - h * Math.cos(ang - .5)) + ' ' + (y2 - h * Math.sin(ang - .5)) + ' L' + (x2 - h * Math.cos(ang + .5)) + ' ' + (y2 - h * Math.sin(ang + .5)) + 'Z" fill="' + col + '"/>';
}
function cam(a, b, u) { return { x: lerp(a[0], b[0], ease(u)), y: lerp(a[1], b[1], ease(u)), w: lerp(a[2], b[2], ease(u)) }; }
function glow(p, r, t, t0, toScr) { var c = C(), a = toScr(p), u = at(t, t0, .4); if (u <= 0) return ''; var pu = .5 + .5 * Math.sin((t - t0) * 6);
  return '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="' + (r * (1 + .25 * pu)) + '" fill="' + c.ac + '" opacity="' + (.28 * u) + '"/><circle cx="' + a[0] + '" cy="' + a[1] + '" r="' + r + '" fill="none" stroke="' + c.ac + '" stroke-width="1.6" opacity="' + u + '"/>'; }
// contraction: the uterus squeezes in 3 waves from 15.4 s
function contraction(t) { if (t < 15.3) return 1; var x = (t - 15.3) / 0.95; return 1 - 0.035 * Math.pow(Math.sin(Math.PI * Math.min(x % 1, 1)), 2); }
var SHOTS = [
  { t0: 0, t1: 3.8, img: 'preg', cam: function (u) { return cam([380, 410, 780], [320, 380, 600], u); },
    over: function (t, P) { return label(t, 1.0, [70, 250], [45, -95], 'الرحم', P) + label(t, 1.7, [290, 410], [20, 105], 'البيبي', P); } },
  { t0: 3.8, t1: 11.9, img: 'pelvis', cam: function (u) { return cam([855, 640, 1700], [855, 600, 1480], u); },
    squeeze: function (t) { return 1 + 0.035 * at(t, 9.9, 1.2); }, sqo: [855, 700],
    over: function (t, P, k) { var c = C(), o = glow([690, 420], 22, t, 8.2, P) + glow([1015, 420], 22, t, 8.2, P) + glow([855, 875], 18, t, 8.35, P) +
        label(t, 8.4, [855, 875], [0, 60], 'أربطة الحوض', P, 'middle');
      var u = at(t, 9.95, .6); if (u > 0) { var L = P([380, 560]), R = P([1330, 560]), d = 34 * u;
        o += '<g opacity="' + u + '">' + arrow(L[0], L[1], L[0] - d, L[1], c.ac) + arrow(R[0], R[1], R[0] + d, R[1], c.ac) + '</g>'; }
      return o; } },
  { t0: 11.9, t1: 17.3, img: 'preg', cam: function (u) { return cam([250, 290, 600], [270, 320, 520], u); },
    squeeze: contraction, sqo: [230, 300],
    over: function (t, P) { var c = C(), o = label(t, 12.6, [60, 230], [55, -80], 'الرحم', P);
      if (t > 15.3) { var w = Math.sin(Math.PI * (((t - 15.3) / .95) % 1)), cc = P([230, 300]), r1 = 120, r0 = 98 - 16 * w;
        [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (v) { o += '<g opacity="' + (.35 + .65 * w) + '">' + arrow(cc[0] + v[0] * r1, cc[1] + v[1] * r1, cc[0] + v[0] * r0, cc[1] + v[1] * r0, c.ac, 3) + '</g>'; }); }
      return o; } },
  { t0: 17.3, t1: 22.1, img: 'preg', cam: function (u) { return cam([440, 470, 460], [490, 495, 270], u); },
    over: function (t, P, k) { var c = C(), a = P([497, 492]), o = '';
      var n = t < 18.8 ? 0 : Math.min(10, 1 + Math.floor((t - 18.8) / 0.29)), u = at(t, 18.8, .3);
      if (u > 0) { var r = 4 + n * 3.6;
        o += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="' + r + '" fill="none" stroke="' + c.ac + '" stroke-width="2.4" stroke-dasharray="4 3" opacity="' + u + '"/>';
        o += '<text x="' + a[0] + '" y="' + (a[1] - r - 10) + '" text-anchor="middle" style="font:900 22px Noto Sans Arabic;fill:' + c.ac + ';paint-order:stroke;stroke:' + (MODE === 'A' ? '#0b1220' : '#eee5d0') + ';stroke-width:4px" opacity="' + u + '">' + n + ' سم</text>'; }
      return o + label(t, 18.9, [497, 492], [-80, 120], 'عنق الرحم', P); } },
];
