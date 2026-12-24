// The comment this video answers, on a small paper card over the empty top band, for the first two lines only. It shows just in the copy
// for Instagram, Facebook and YouTube (the page opened with #box); in TikTok the app's own «reply to comment» sticker sits there.
// Nobody's name or picture: the comment alone.
(function () {
  if (location.hash.indexOf("box") < 0) return;
  addEventListener("load", function () {
    document.head.insertAdjacentHTML("beforeend", '<style>#cbox{position:absolute;left:50%;top:47px;z-index:60;display:flex;align-items:center;gap:9px;direction:rtl;padding:6px 13px 8px 17px;border-radius:15px;background:linear-gradient(#fffefa,#f8f1e2);border:1.3px solid #2a2016;box-shadow:0 3px 9px rgba(30,18,8,.42);white-space:nowrap;transform-origin:50% 60%}' +
      '#cbox .av{width:31px;height:31px;flex:none}#cbox small{display:block;font:700 9.4px/1.25 "Noto Sans Arabic";color:#8a7a66}#cbox b{display:block;font:800 17.5px/1.4 "Noto Sans Arabic","Noto Color Emoji";color:#2a2016}#cbox .tail{position:absolute;right:24px;bottom:-9.6px;width:17px;height:11px}</style>');
    var d = document.createElement("div"); d.id = "cbox";
    d.innerHTML = '<svg class="av" viewBox="0 0 62 62"><defs><radialGradient id="cbg" cx=".38" cy=".3" r=".9"><stop offset="0" stop-color="#9db4c4"/><stop offset="1" stop-color="#5b7488"/></radialGradient><radialGradient id="cbp" cx=".4" cy=".28" r=".9"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#d9cdb6"/></radialGradient><clipPath id="cbc"><circle cx="31" cy="31" r="28.5"/></clipPath></defs>' +
      '<circle cx="31" cy="31" r="28.5" fill="url(#cbg)"/><g clip-path="url(#cbc)" fill="url(#cbp)" stroke="#2a2016" stroke-width="1.6"><path d="M8 66 C8 46 18 40 31 40 C44 40 54 46 54 66 Z"/><circle cx="31" cy="25" r="11.4"/></g><circle cx="31" cy="31" r="28.5" fill="none" stroke="#2a2016" stroke-width="2.4"/></svg>' +
      '<div><small>رد على تعليق</small><b>منورين يرجاله 😂</b></div><svg class="tail" viewBox="0 0 34 22"><path d="M3 0 L27 20 L31 0" fill="#f8f1e2" stroke="#2a2016" stroke-width="2.6" stroke-linejoin="round"/></svg>';
    document.querySelector(".canvas").appendChild(d);
    var end = window.TIMING.lines[2].start - .18, r = window.renderAt;
    window.renderAt = function (t) { var v = r.apply(this, arguments), k = Math.min(1, Math.max(0, (t - end + .32) / .32)), p = t < .5 ? .055 * Math.sin(Math.PI * t / .5) : 0; k = k * k * (3 - 2 * k);
      d.style.opacity = 1 - k; d.style.visibility = k >= 1 ? "hidden" : "visible";
      d.style.transform = "translateX(-50%) translateY(" + (.7 * Math.sin(t * 2.1) - 10 * k).toFixed(2) + "px) scale(" + (1 + p - .08 * k).toFixed(4) + ") rotate(" + (.35 * Math.sin(t * 1.5)).toFixed(3) + "deg)"; return v; };
  });
})();
