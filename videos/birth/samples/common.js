// Shared timing + helpers for the two 20 s style samples (A: real anatomy full-screen, B: sketch card + real anatomy).
// Phrase times measured on voice.wav (silencedetect + Gemini check of each chunk).
var PH = [
  [0.05, 2.30, 'طب إيه اللي بيحصل جوه <k>جسمك</k> وإنتي بتولدي <k>طبيعي</k>؟'],
  [2.78, 3.28, 'قرب الميعاد،'],
  [3.59, 5.28, 'جسمك بيفرز هرمون اسمه <k>ريلاكسين</k>.'],
  [5.69, 8.71, 'الهرمون ده بيرخّي <k>أربطة الحوض</k>، فالحوض <k>يوسّع حبة</k>.'],
  [8.80, 11.89, 'وبعدين هرمون تاني اسمه <k>أوكسيتوسين</k>، يبدأ الطلق.'],
  [12.22, 13.90, 'الرحم <k>ينقبض</k> ويرتخي،'],
  [14.20, 15.21, 'ومع كل انقباضة،'],
  [15.41, 16.80, '<k>عنق الرحم</k> يفتح شوية…'],
  [17.18, 18.26, 'لحد <k>عشرة سنتي</k>.'],
];
window.VIDEO_END = 18.6;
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
