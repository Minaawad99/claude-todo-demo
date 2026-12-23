"""The channel's watermark — on every video, in every style and every skill (the user's rule, December 22 2026, matched to a
«طب إزاي؟» reference): «إيه الحكاية؟ | @eh.elhekaya99», the name on the right, a thin upright line, the Instagram handle on
the left. Small, half-transparent, just above the caption, drifting slowly right and left (one round trip in 38 s), from
the first frame to the last.

Builds import it like en_subs and pass the finished page through it:
    import watermark
    html = watermark.apply(html, top=445, theme="light")     # before writing index.html
top    the watermark's middle, in the page's own pixels (every template is a 360×640 .canvas): the free strip above the caption
theme  "light": dark ink, for a light ground · "dark": cream with a soft shadow, for a dark ground · "scene": cream with a dark
       edge, for a full-screen picture that is sometimes light and sometimes dark
cards  {element id: top}: while that full-page card shows (the sketch hook and summary), the watermark sits there instead
under  {element id: gap}: the watermark is pushed down so it stays this far below that element while it shows (the ask box, which
       grows with the summary card's slow push-in)
text / handle: change only when the user asks. It never covers a face, a logo or a caption: move `top` instead.
Pages with another clock than window.renderAt(t) call WATERMARK.at(seconds) on every frame.
"""
import json

NAME, HANDLE = "إيه الحكاية؟", "@eh.elhekaya99"
INK = {"light": ("#2a2016", .48, "none"), "dark": ("#f6f0e0", .6, "0 1px 3px rgba(0,0,0,.55)"),
       "scene": ("#fffaf0", .85, "0 0 2px #1b1710,0 0 2px #1b1710,0 0 4px rgba(27,23,16,.8)")}
JS = """<script>
/* channel watermark (videos/_templates/watermark.py) */
window.WATERMARK = (function () {
  var o = %s, box = document.querySelector(".canvas") || document.body, W = box.clientWidth || 360, u = W / 360;
  var d = document.createElement("div"); d.id = "channelWm"; d.dir = "rtl";
  d.style.cssText = "position:absolute;left:50%%;top:" + o.top + "px;z-index:9999;pointer-events:none;white-space:nowrap;display:flex;align-items:center;gap:" + 6 * u +
    "px;font:700 " + 12 * u + "px/1 'Noto Sans Arabic','Noto Sans',sans-serif;color:" + o.color + ";opacity:" + o.op + ";text-shadow:" + o.shadow;
  d.innerHTML = '<span></span><i style="width:' + 1.1 * u + 'px;height:' + 13 * u + 'px;background:currentColor"></i><span dir="ltr"></span>';
  d.firstChild.textContent = o.name; d.lastChild.textContent = o.handle; box.appendChild(d);
  function top() { for (var id in o.cards) { var e = document.getElementById(id); if (!e) continue; var c = getComputedStyle(e);
      if (c.display !== "none" && c.visibility !== "hidden" && +c.opacity > .5) return o.cards[id]; } return o.top; }
  function under(y) { var b = box.getBoundingClientRect(), k = W / b.width; for (var id in o.under) { var e = document.getElementById(id); if (!e || getComputedStyle(e).display === "none") continue;
      var q = e.getBoundingClientRect(); if (q.height) y = Math.max(y, (q.bottom - b.top) * k + o.under[id]); } return y; }
  function at(t) { d.style.top = under(top()) + "px"; d.style.transform = "translate(calc(-50%% + " + (40 * u * Math.sin(2 * Math.PI * t / 38)).toFixed(3) + "px), -50%%)"; }
  at(0);
  var r = window.renderAt; if (r) window.renderAt = function (t) { var v = r.apply(this, arguments); at(t); return v; };
  return { at: at, el: d };
})();
</script>
"""


def apply(html, top, theme="light", cards=None, under=None, name=NAME, handle=HANDLE):
    c, op, sh = INK[theme]
    js = JS % json.dumps({"top": top, "cards": cards or {}, "under": under or {}, "color": c, "op": op, "shadow": sh, "name": name, "handle": handle}, ensure_ascii=False)
    i = html.rfind("</body>")
    return html[:i] + js + html[i:] if i >= 0 else html + js
