// The reel cover picture, drawn with the episode's own drawings: the man with the colon seen through his belly (a polyp),
// broccoli, fava beans, berries and a crossed-out sausage round him. 540×967, subject inside y 230–800.
window.__t = 1.2;
var s = paper();
s += '<g transform="translate(270 560) scale(1.02) translate(-270 -560)">' + PERSON.front({ x: 270, y: 700, s: 1.75, outfit: "casual", breath: .6, face: { mouth: "o", brows: "raised", eyes: 1.2 }, head: { tilt: 3 } }).svg + '</g>';
s += '<ellipse cx="270" cy="590" rx="96" ry="106" fill="#cfe0e4" opacity=".92" stroke="' + BLUE + '" stroke-width="3" stroke-dasharray="9 6"/>' + G('translate(270 592) scale(.64) translate(-265 -205)', CC.colon({ polyp: { u: .78, r: 9 } }));
var pp = CC.colonAt(.78); s += '<circle cx="' + f(270 + (pp[0] - 265) * .64) + '" cy="' + f(592 + (pp[1] - 205) * .64) + '" r="16" fill="none" stroke="#f2c230" stroke-width="4"/>';
s += CC.broccoli(80, 470, .78) + G('translate(462 420)', CC.bowl(0, 0, 130, CC.heap(0, 8, 104, 18, function (x, y, i) { return CC.favaBean(x, y, hash(i) * 360, .95, i); }, 2)), 1);
s += G('translate(70 720)', CC.bowl(0, 0, 120, CC.berries(0, 0, 104, true), "#9fb7c3", "#c9d6dc"), 1) + G('translate(468 730)', CC.sausage(0, 0, 120, -10) + cross(0, 0, 1.1, 1), 1);
document.getElementById("s").innerHTML = s; autoShade(document.getElementById("s"));
