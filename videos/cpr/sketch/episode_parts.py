"""parts.js from panels.js: every approved drawing of the review sheet becomes DR[n](t), drawn only when it is called (panels.js stays the one source)."""
import os, re
def make(here):
    s = open(os.path.join(here, "panels.js"), encoding="utf-8").read(); head, *rest = re.split(r"(?m)^// (?=\d+[ ,])", s); out = []
    for r in rest:
        n = int(re.match(r"\d+", r).group()); body = r[r.index("\n") + 1:]
        if n < 21: out.append("DR[%d] = function (T0) { OUT = \"\"; N = %d;\n%s\nreturn OUT; };" % (n, n, body))
    pre = """/* made from panels.js by episode_parts.py: do not edit */
var DR = {}; (function () { var N = 0, ONLY = [1], OUT = "";
function panel(cap, inner) { OUT = inner; }
function o_(s) { var k = DR.lb == null ? 1 : DR.lb; return k <= 0 ? "" : k >= 1 ? s : '<g opacity="' + k.toFixed(3) + '">' + s + "</g>"; }
"""
    rv = open(os.path.join(here, "review.html"), encoding="utf-8").read()
    fn = lambda a, b: rv[rv.index("function " + a + "("):rv.index("function " + b + "(")]
    pre += fn("lab", "iconBox").replace("function lab(", "function lab0(") + "function lab() { return o_(lab0.apply(0, arguments)); }\n"
    pre += fn("iconBox", "chip") + fn("chip", "panel").replace("function chip(", "function chip0(") + "function chip() { return o_(chip0.apply(0, arguments)); }\n"
    open(os.path.join(here, "parts.js"), "w", encoding="utf-8").write(pre + head + "\n".join(out) +
        "\nDR.view = view; DR.handsOn = handsOn; DR.bodyAt = bodyAt; DR.arrow = arrow; DR.big = big; DR.lab = lab; DR.chip = chip; DR.box = iconBox; DR.dark = dark; DR.topY = topY;\n})();\n")
