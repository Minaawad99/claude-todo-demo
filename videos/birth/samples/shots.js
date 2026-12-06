// Shots shared by both samples. cam(u) gives the image region {x,y,w} (image px) that fills the frame width.
// Overlays are drawn in frame coordinates through toScr(); colours switch with MODE (A dark/yellow, B paper/ink/orange).
var IMGS = {
  preg:   { w: 1, h: 1, credit: '' },
  pelvis: { w: 1, h: 1, credit: '' },
};
var PILLS = [
  { t0: 5.6, t1: 11.7, txt: 'هرمون الريلاكسين' },
  { t0: 12.6, t1: 17.2, txt: 'هرمون الأوكسيتوسين' },
];
function C() { return MODE === 'A' ? { ln: '#ffd166', tx: '#fff', ac: '#ffd166', cls: 'lab' } : { ln: '#2a2016', tx: '#2a2016', ac: '#bd552f', cls: 'lab' }; }
// leader-line label: dot at p (image px), line drawn to q (frame px), text appears
function label(t, t0, p, q, txt, toScr, anchor) {
  var c = C(), a = toScr(p), u = at(t, t0, .45), v = at(t, t0 + .3, .3);
  if (u <= 0) return '';
  var x = lerp(a[0], q[0], u), y = lerp(a[1], q[1], u);
  return '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="2.6" fill="' + c.ac + '"/>' +
    '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + x + '" y2="' + y + '" stroke="' + c.ln + '" stroke-width="1"/>' +
    '<text class="' + c.cls + '" x="' + (q[0] + (anchor === 'start' ? 4 : -4)) + '" y="' + (q[1] + 4) + '" text-anchor="' + (anchor || 'end') + '" opacity="' + v + '">' + txt + '</text>';
}
function arrow(x1, y1, x2, y2, col, w) {
  var ang = Math.atan2(y2 - y1, x2 - x1), h = 7;
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + (w || 2.4) + '" stroke-linecap="round"/>' +
    '<path d="M' + x2 + ' ' + y2 + ' L' + (x2 - h * Math.cos(ang - .5)) + ' ' + (y2 - h * Math.sin(ang - .5)) + ' L' + (x2 - h * Math.cos(ang + .5)) + ' ' + (y2 - h * Math.sin(ang + .5)) + 'Z" fill="' + col + '"/>';
}
var F = {}; // focal points, image px — filled in after looking at the images
var SHOTS = [];
