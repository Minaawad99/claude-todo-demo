"""English subtitles under the Arabic captions — fixed for every video in every style (the user's rule, chosen look «A»:
the English in slate blue #4a6f8a, Noto Sans 600, smaller than the Arabic, right under it, appearing and leaving with the
same caption chunk; the key words in the same colour as the Arabic key words).

Each episode keeps `videos/<slug>/en.txt` next to script.txt: one English line for each script line, in the same order.
Write it as a natural, simple English subtitle of what is said (not word for word). Mark key words with *stars*:
they take the colour of the Arabic key word in the same chunk. Put `|` where the line breaks into caption chunks when the
Arabic line is split into chunks (sketch SPLIT, cartoon captions); without `|` the words are shared out in proportion.

Builds import it:
    sys.path.insert(0, os.path.join(HERE, "<path to>/_templates")); import en_subs
    EN = en_subs.load(os.path.join(HERE, "../en.txt"), len(lines))      # [] if missing (prints a warning)
    en_subs.chunks(EN[i], fracs, key_class)  -> one HTML string per caption chunk
    en_subs.html_line(EN[i], key_class)       -> the whole line as HTML
    en_subs.CSS                                -> the shared style (add to the page's <style>)
"""
import html, os, re

CSS = (".en{direction:ltr;unicode-bidi:isolate;display:block;font-family:'Noto Sans',sans-serif;font-weight:600;color:#4a6f8a;"
       "line-height:1.35;letter-spacing:.1px;margin-top:.15em;font-size:.72em}"
       ".en b{font-weight:800}")
FONT_LINK = "family=Noto+Sans:wght@500;600;700;800"
KEY_COL = {"o": "#bd552f", "b": "#4a6f8a", "g": "#5e653a", "u": "#bd552f", "gr": "#8a8070"}


def load(path, n):
    if not os.path.exists(path):
        print("en_subs: no en.txt — write the English subtitles (one line per script line) at", path)
        return []
    ls = [l.strip() for l in open(path, encoding="utf-8") if l.strip()]
    if len(ls) != n:
        print("en_subs: en.txt has %d lines, script.txt has %d — they must match line for line" % (len(ls), n))
    return ls + [""] * max(0, n - len(ls))


def _keys(text, color):
    t = html.escape(text)
    return re.sub(r"\*(.+?)\*", lambda m: '<b style="color:%s">%s</b>' % (color, m.group(1)) if color else "<b>%s</b>" % m.group(1), t)


def color_of(key_class):
    """key_class: a sketch class list like 'o u', a hex colour, or None (orange)"""
    if not key_class: return KEY_COL["o"]
    if key_class.startswith("#"): return key_class
    for c in key_class.split():
        if c in KEY_COL: return KEY_COL[c]
    return KEY_COL["o"]


def html_line(en, key_class=None):
    if not en: return ""
    return '<span class="en">%s</span>' % _keys(en.replace("|", " ").replace("  ", " "), color_of(key_class))


def chunks(en, fracs, key_classes=None):
    """Split one English line over the Arabic caption chunks. fracs: each chunk's start (0..1) along the Arabic line.
    key_classes: per chunk, the class of its first Arabic key word (or None). Returns HTML strings (may be "")."""
    m = len(fracs)
    if not en: return [""] * m
    if "|" in en:
        parts = [p.strip() for p in en.split("|")]
        parts = (parts + [""] * m)[:m] if len(parts) <= m else parts[:m - 1] + [" ".join(parts[m - 1:])]
    else:
        ws = en.split(); parts = []
        bounds = list(fracs[1:]) + [1.0]
        total = sum(len(w) + 1 for w in ws); pos = 0; cur = []; j = 0
        for w in ws:
            cur.append(w); pos += len(w) + 1
            if j < m - 1 and pos / total >= bounds[j] - 1e-6: parts.append(" ".join(cur)); cur = []; j += 1
        parts.append(" ".join(cur)); parts += [""] * (m - len(parts))
    kc = key_classes or [None] * m
    return [html_line(p, kc[i] if i < len(kc) else None) if p else "" for i, p in enumerate(parts)]
