// Shared timing + helpers for the two 20 s style samples (A: real anatomy full-screen, B: sketch card + real anatomy).
// Phrase times measured on voice.wav (silencedetect + Gemini check of each chunk).
var PH = [
  [0.27, 3.51, 'طب إيه اللي بيحصل جوه جسم <k>الأم</k> وهي بتولد <k>طبيعي</k>؟'],
  [3.80, 4.67, 'قرب الميعاد،'],
  [4.97, 7.88, 'الجسم بيفرز هرمون اسمه <k>«ريلاكسين»</k>،'],
  [8.17, 9.62, 'بيرخّي <k>أربطة الحوض</k>،'],
  [9.92, 11.58, 'فعضم الحوض <k>يوسّع حبة</k>.'],
  [11.90, 15.08, 'وبعدين هرمون <k>«الأوكسيتوسين»</k> يبدأ الطلق:'],
  [15.39, 16.97, 'الرحم <k>ينقبض</k> ويرتخي،'],
  [17.36, 18.49, 'ومع كل انقباضة،'],
  [18.80, 20.02, '<k>عنق الرحم</k> بيفتح…'],
  [20.34, 21.80, 'لحد <k>عشرة سنتي</k>.'],
];
window.VIDEO_END = 22.1;
function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
function ease(u) { u = clamp(u, 0, 1); return u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }
function at(t, s, d) { return ease((t - s) / d); }
function lerp(a, b, u) { return a + (b - a) * u; }
function capAt(t) { // current phrase (held through the gap to the next one)
  var i = -1; for (var n = 0; n < PH.length; n++) if (t >= PH[n][0] - 0.08) i = n; return i;
}
// words appear one by one inside the phrase
function capHTML(i, t, kcls) {
  if (i < 0) return '';
  var p = PH[i], words = p[2].split(' '), n = words.length, out = [], open = false;
  for (var w = 0; w < n; w++) {
    var ws = p[0] + (p[1] - p[0]) * w / n, on = t >= ws - 0.05;
    var s = words[w];
    if (s.indexOf('<k>') >= 0) open = true;
    var isK = open; if (s.indexOf('</k>') >= 0) open = false;
    s = s.replace('<k>', '').replace('</k>', '');
    out.push('<span class="' + (isK ? kcls : '') + '" style="opacity:' + (on ? 1 : 0.0) + '">' + s + '</span>');
  }
  return out.join(' ');
}
