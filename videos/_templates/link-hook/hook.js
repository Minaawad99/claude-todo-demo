/* «إيه الحكاية؟» — the link-in-bio hook, fixed for every video in every skill (the user's rule after «مكبس الرموش»,
   videos/lash-curler/, December 2026). After second 60 of the video (the user's rule, 30 December 2026) one line says
     «ولو عايز تعمل فيديوهات زي دي… دوس على اللينك اللي في البايو.»   (feminine when the script speaks to a woman:
     «ولو عايزة تعملي فيديوهات زي دي… دوسي على اللينك اللي في البايو.»)
   and the picture does exactly this: the explanation behind blurs and dims, a phone comes up in a hand showing the
   channel's profile, a finger comes in and taps «اللينك في البايو» (a ripple on every tap), then on the next line
   («نرجع لـ…») the phone drops away, the blur clears and the explanation carries on from where it stopped.

   Load it after the shared person kit (it uses PERSON.handHold and PERSON.handTap):
     <script src="../../_templates/people/person.js"></script>
     <script src="../../_templates/link-hook/hook.js"></script>
   Then, in the frame for the hook line and the line after it:
     LINKHOOK.frame(sceneSvg, u, { phase: "in" })    // hook line: u = seconds since the hook line started
     LINKHOOK.frame(sceneSvg, u, { phase: "out" })   // the line after: u = seconds since it started
   sceneSvg is the SVG of the drawing that was on screen (redraw it as usual; it keeps its own life under the blur).
   Options: w, h (canvas size, default 640×786, the sketch panel; 1080×1920 for «لو», 360×640 for story-2d),
   sleeve (cuff colour; default the narrator's pink-beige), dark (true on a dark story frame: a lighter screen glow),
   name (the account name on the phone, default «إيه الحكاية؟»).
   It returns SVG: put it in place of the scene for those two lines. Its own gradients and the blur filter come with it.
   Sound (cues.js): a whoosh at the hook line, a paper/pop as the phone lands, a soft pop on each tap (every 1.1 s from
   about 1.4 s), a whoosh at the line after. Reference build: videos/lash-curler/sketch/shots.js (lines 13–14). */
(function () {
  var INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a";
  function f(n) { return (+n).toFixed(1); }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function at(u, u0, d) { return ease((u - u0) / d); }
  function now() { return (typeof window !== "undefined" && window.__t) || 0; }
  var DEFS = '<defs><linearGradient id="lkglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2f38"/><stop offset=".5" stop-color="#151820"/><stop offset="1" stop-color="#2b2f38"/></linearGradient>' +
    '<radialGradient id="lkv" cx=".5" cy=".5" r=".72" fx=".3" fy=".26"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#2a2016" stop-opacity="0"/><stop offset="1" stop-color="#2a2016" stop-opacity=".42"/></radialGradient>' +
    '<filter id="lkblur" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="9"/></filter></defs>';

  // the phone (after photos of a current phone): glass body with its rim shade, side buttons, the screen with the
  // camera island, the channel's profile (avatar, counts, name), the glowing link button and a grid of video thumbnails.
  // Local box -128..128 × -250..250; the link button sits at local (0, -2). tap 0..1 = the ripple after a tap.
  function phone(x, y, s, o) {
    o = o || {}; var t = now(), k = o.tap || 0, out = "", name = o.name || "إيه الحكاية؟";
    out += '<rect x="-128" y="-250" width="256" height="500" rx="36" fill="url(#lkglass)" stroke="' + INK + '" stroke-width="3"/><rect x="-128" y="-250" width="256" height="500" rx="36" fill="url(#lkv)"/>';
    out += '<rect x="-131" y="-150" width="5" height="40" rx="2" fill="#3a3f4a"/><rect x="126" y="-170" width="5" height="70" rx="2" fill="#3a3f4a"/>';
    out += '<rect x="-114" y="-236" width="228" height="472" rx="26" fill="#fbf8f1"/>';
    out += '<rect x="-34" y="-226" width="68" height="18" rx="9" fill="#151820"/>';
    out += '<text x="96" y="-180" text-anchor="end" style="direction:ltr;font:700 12px \'Noto Sans\';fill:#2a2016">9:41</text>';
    out += '<circle cx="62" cy="-130" r="36" fill="#f6efe0" stroke="' + ORANGE + '" stroke-width="3"/><text x="62" y="-128" text-anchor="middle" style="font:800 16px \'Noto Sans Arabic\';fill:#2a2016">إيه</text><text x="62" y="-110" text-anchor="middle" style="font:800 12px \'Noto Sans Arabic\';fill:#bd552f">الحكاية؟</text>';
    [["٢٤٠", "فيديو"], ["١٢٠ك", "متابع"]].forEach(function (q, i) { out += '<text x="' + (-20 - i * 60) + '" y="-134" text-anchor="middle" style="font:800 18px \'Noto Sans Arabic\';fill:#2a2016">' + q[0] + '</text><text x="' + (-20 - i * 60) + '" y="-114" text-anchor="middle" style="font:600 12px \'Noto Sans Arabic\';fill:#6d6a64">' + q[1] + '</text>'; });
    out += '<text x="96" y="-70" text-anchor="start" style="direction:rtl;font:800 18px \'Noto Sans Arabic\';fill:#2a2016">' + name + '</text>';
    out += '<rect x="-60" y="-56" width="156" height="7" rx="3" fill="#d8d1c2"/><rect x="-20" y="-42" width="116" height="7" rx="3" fill="#d8d1c2"/>';
    var glow = .5 + .5 * Math.sin(t * 5);
    out += '<rect x="-98" y="-24" width="196" height="44" rx="22" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/><rect x="-98" y="-24" width="196" height="44" rx="22" fill="none" stroke="#8fc0e0" stroke-width="' + f(4 + glow * 5) + '" opacity="' + f(.3 + .4 * glow) + '"/>' +
      '<text x="8" y="5" text-anchor="middle" style="font:800 17px \'Noto Sans Arabic\';fill:#fff">اللينك في البايو</text><path d="M-74 -6 a6 6 0 0 1 8 -8 l6 6 a6 6 0 0 1 -8 8 M-62 6 a6 6 0 0 1 -8 8 l-6 -6 a6 6 0 0 1 8 -8" stroke="#fff" stroke-width="2.4" fill="none"/>';
    var th = ["#d9c9a8", "#c9b48d", "#e0cfae"]; for (var i = 0; i < 6; i++) { var tx = -106 + (i % 3) * 72, ty = 40 + Math.floor(i / 3) * 98; out += '<rect x="' + tx + '" y="' + ty + '" width="68" height="94" fill="' + th[i % 3] + '" stroke="' + INK + '" stroke-width="1"/><path d="M' + (tx + 28) + ' ' + (ty + 38) + ' l14 9 l-14 9 z" fill="#fff" opacity=".8"/>'; }
    if (k > 0) out += '<circle cx="0" cy="-2" r="' + f(14 + k * 50) + '" fill="none" stroke="' + BLUE + '" stroke-width="4" opacity="' + f(1 - k) + '"/><circle cx="0" cy="-2" r="14" fill="' + BLUE + '" opacity=".35"/>';
    return '<g transform="translate(' + f(x) + ' ' + f(y) + ') scale(' + f(s) + ')">' + out + '</g>';
  }

  // the phone in the hand with the tapping finger, in the 640×786 design box. up 0..1 slides it in from below,
  // fing 0..1 brings the finger in, tap 0..1 the ripple, press 0..1 the finger pushing down
  var NAME, PH = { x0: 173, y0: 103, x1: 467, y1: 677 }, HH = {};
  function hand(up, fing, tap, press, sleeve) {
    if (!HH[sleeve]) HH[sleeve] = PERSON.handHold(PH, 1.1, { sleeve: sleeve });
    var dy = (1 - up) * 760, fx = (1 - fing) * 150 - 4 * press, fy = (1 - fing) * 260 + 6 * press;
    return '<g transform="translate(0 ' + f(dy) + ')">' + HH[sleeve].back + phone(320, 390, 1.15, { tap: tap, name: NAME }) + HH[sleeve].front +
      '<g transform="translate(' + f(fx) + ' ' + f(fy) + ')">' + PERSON.handTap([240, 394], -2.1, .95, { sleeve: sleeve }) + '</g></g>';
  }

  function frame(scene, u, o) {
    o = o || {}; var w = o.w || 640, h = o.h || 786, sleeve = o.sleeve || "#d79b8e", s = Math.min(w / 640, h / 786) * (o.zoom || 1);
    NAME = o.name; var b, up, fing, tap = 0, press = 0;
    if (o.phase === "out") { b = 1 - at(u, 0, .8); up = b; fing = b; }
    else {
      b = at(u, 0, .6); up = at(u, .4, .9); fing = at(u, 1.3, .7);
      if (u > 2.0) { var tp = ((u - 2.0) % 1.1) / 1.1; press = tp < .2 ? tp / .2 : tp < .35 ? 1 : 0; tap = tp < .2 ? 0 : clamp((tp - .2) / .8); }
    }
    var blurSd = 9 * w / 640, sharp = '<g>' + scene + '</g>', soft = '<g filter="url(#lkblur)" opacity="' + (1 - .25 * b).toFixed(3) + '">' + scene + '</g>';
    var out = DEFS.replace('stdDeviation="9"', 'stdDeviation="' + f(blurSd) + '"');
    out += b < .02 ? sharp : b > .98 ? soft : '<g opacity="' + (1 - b).toFixed(3) + '">' + sharp + '</g><g opacity="' + b.toFixed(3) + '">' + soft + '</g>';
    out += '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#000" opacity="' + ((o.dark ? .25 : .12) * b).toFixed(3) + '"/>';
    if (up > .001) out += '<g transform="translate(' + f(w / 2) + ' ' + f(h / 2) + ') scale(' + f(s) + ') translate(-320 -393)" style="direction:ltr">' + hand(up, fing, tap, press, sleeve) + '</g>';
    return out;
  }
  window.LINKHOOK = { frame: frame, phone: phone, DEFS: DEFS, TEXT_M: "ولو عايز تعمل فيديوهات زي دي… دوس على اللينك اللي في البايو.", TEXT_F: "ولو عايزة تعملي فيديوهات زي دي… دوسي على اللينك اللي في البايو.",
    EN_M: "And if you want to make videos like this… tap the *link in the bio*.", EN_F: "And if you want to make videos like this… tap the *link in the bio*." };
})();
