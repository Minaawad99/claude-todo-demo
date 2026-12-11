# caps.txt (one line per script line: "ar || en | ar || en", key words in *stars*) → caps.js for shots.js
import json, re, html, os
d = os.path.dirname(os.path.abspath(__file__))
rows = [l.rstrip('\n') for l in open(os.path.join(d, '..', 'caps.txt'), encoding='utf-8') if l.strip()]
def mk(s, cls): return re.sub(r'\*(.+?)\*', lambda m: '<b class="%s">%s</b>' % (cls, m.group(1)), html.escape(s.strip(), quote=False))
out = []
for r in rows:
    ch = []
    for part in r.split(' | '):
        ar, en = part.split(' || ')
        ch.append({'ar': mk(ar, 'y'), 'en': mk(en, 'ey'), 'n': len(ar.replace('*', '').strip())})
    out.append(ch)
open(os.path.join(d, 'caps.js'), 'w', encoding='utf-8').write('window.CAPS = ' + json.dumps(out, ensure_ascii=False) + ';\n')
print(len(out), 'lines')
