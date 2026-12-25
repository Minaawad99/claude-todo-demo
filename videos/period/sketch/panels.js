var T = window.__t;
panel("كل شهر، جسمك بيفتح جرح جواه…", (function () { var w = PR.woman("crampFold", 4.1, { x: 215, y: 640, s: 2.35, fine: true }); return w.svg + PR.sweat(w.joints.head, 2.35) + PR.lens({ x: 440, y: 560, r: 190, fx: 215, fy: 612, bg: "#f3dccb" }, PR.womb({ x: 440, y: 566, s: .78, lin: 20, raw: 1 })); })());
panel("b", PR.woman("rubBelly", 2, { x: 320, y: 640, s: 2.2, fit: "b", fine: true }).svg);
panel("c", PR.woman("backPain", 3, { x: 320, y: 640, s: 2.2, fine: true }).svg);
panel("d", PR.woman("holdBottle", 3, { x: 320, y: 640, s: 2.2, fit: "h", fine: true, face: { eyes: .5, brows: "neutral", mouth: "smile" } }).svg);
