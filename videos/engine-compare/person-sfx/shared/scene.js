/* One 12 s scene shared by the Remotion and the Motion Canvas versions, so any difference comes from the engine:
   a doctor from the shared person kit (videos/_templates/people/person.js) stands, points at a tooth, is surprised,
   gives a thumbs up, then walks off in profile. Everything is a pure function of t (seconds).
   Needs window.PERSON loaded first. Exposes window.SCENE = {W, H, DUR, frame(t), caption(t), cues}. */
(function () {
  var P = window.PERSON;
  var PAPER = "#eee5d0", INK = "#2a2016", ORANGE = "#bd552f", BLUE = "#4a6f8a";
  var W = 1080, H = 1920, DUR = 12;
  var FL = 1480, S = 2.2, HX = 430, STAND_Y = FL - 210 * S, WALK0 = 9.9;
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function ease(x) { x = clamp(x); return x * x * (3 - 2 * x); }
  function f(n) { return (+n).toFixed(1); }
  function G(inner, op, tr) { return '<g' + (tr ? ' transform="' + tr + '"' : '') + (op < 1 ? ' opacity="' + op.toFixed(3) + '"' : '') + '>' + inner + '</g>'; }

  var OUTFIT = "doctor";
  function base(o) { return Object.assign({ x: HX, y: STAND_Y, s: S, legs: "stand", outfit: OUTFIT }, o); }
  var down = [{ to: [HX - 50 * S, STAND_Y + 60 * S], hand: "relaxed", bend: 1 }, { to: [HX + 50 * S, STAND_Y + 60 * S], hand: "relaxed", bend: -1 }];
  var KEYS = [];
  function key(t, o, dur) { KEYS.push({ t: t, o: base(o), dur: dur || 0.5 }); }
  key(0, { head: { tilt: 0 }, face: { eyes: 1, brows: "neutral", mouth: "smile" }, arms: down });
  // points at the tooth: a reaching arm is one straight line, shoulder to fingertip
  key(1.6, { head: { tilt: -4, turn: 0.35 }, face: { eyes: 1, brows: "neutral", mouth: "smile", look: [0.8, -0.4] },
    arms: [down[0], { to: [HX + 330, 610], straight: true, hand: "point" }] }, 0.55);
  // surprised by the question
  key(4.2, { lean: -3, head: { tilt: 5, turn: 0 }, face: { eyes: 1.25, brows: "raised", mouth: "o" },
    arms: [{ to: [HX - 175, 840], hand: "open", bend: -1, palm: true }, { to: [HX + 175, 840], hand: "open", bend: 1, palm: true }] }, 0.35);
  // thumbs up
  key(7.0, { lean: 2, head: { tilt: -3, turn: 0.15 }, face: { eyes: 1, brows: "raised", mouth: "grin" },
    arms: [{ to: [HX - 160, STAND_Y - 160], bend: -1, hand: "thumb", rot: 0, side: 1, front: true }, down[1]] }, 0.45);   // as in person-demo/test.html

  function frontPose(t) {
    var i = 0; while (i < KEYS.length - 1 && KEYS[i + 1].t <= t) i++;
    var cur = KEYS[i], prev = i ? KEYS[i - 1] : cur, k = ease((t - cur.t) / cur.dur);
    var p = Object.assign({}, P.mix(prev.o, cur.o, k));
    p.breath = (Math.sin(t * 1.7) + 1) / 2;   // alive in every frame: breath, a small head sway, blinks
    p.head = Object.assign({}, p.head || {}); p.head.tilt = (p.head.tilt || 0) + 1.6 * Math.sin(t * 0.9);
    p.face = Object.assign({}, p.face || {});
    if (p.face.eyes > 0.3 && (t * 1000) % 3300 < 130) p.face.eyes = 0.05;
    return p;
  }
  var SW = 2.0, SPEED = 330, CAD = 0.9;
  function walkState(t) {
    var u = Math.max(0, t - WALK0), ph = u * Math.PI * 2 * CAD, amp = clamp(u / 0.5);
    var o = Object.assign({ x: 170 + u * SPEED, s: SW, dir: 1, lean: 3, outfit: OUTFIT, breath: (Math.sin(t * 2) + 1) / 2,
      head: { tilt: 2 * Math.sin(ph * 2) }, face: { eyes: 1, mouth: "smile", brows: "neutral" } }, P.walkPose(ph, amp));
    if ((t * 1000) % 3100 < 120) o.face.eyes = 0.05;
    o.y = P.sideHipY(o, FL); return o;
  }
  // a molar drawn in, with its roots in the gum, at the spot the doctor points to
  function tooth(t) {
    var k = ease((t - 1.8) / 0.8); if (k <= 0) return "";
    var d = "M720 560 Q712 470 780 470 Q815 470 830 490 Q845 470 880 470 Q948 470 940 560 Q934 610 918 660 Q905 720 885 720 Q862 720 858 660 Q852 625 830 625 Q808 625 802 660 Q798 720 775 720 Q755 720 742 660 Q726 610 720 560 Z";
    var L = 900;
    return '<path d="' + d + '" fill="#fbf7ee" fill-opacity="' + k.toFixed(3) + '" stroke="' + INK + '" stroke-width="6" stroke-linejoin="round" stroke-dasharray="' + L + '" stroke-dashoffset="' + f(L * (1 - k)) + '"/>' +
      G('<rect x="805" y="525" width="52" height="40" rx="6" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4"/><path d="M700 545 H960" stroke="' + INK + '" stroke-width="5"/>', ease((t - 2.4) / 0.4));
  }
  function qmark(t) {   // the question mark pops over his head
    var k = ease((t - 4.2) / 0.25) * (1 - ease((t - 6.8) / 0.25)); if (k <= 0) return "";
    var sc = 0.6 + 0.4 * k + 0.05 * Math.sin(t * 9);
    return G('<text x="0" y="0" text-anchor="middle" font-family="Noto Sans Arabic" font-weight="900" font-size="150" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4">؟</text>', k,
      'translate(' + (HX + 170) + ' 520) scale(' + sc.toFixed(3) + ')');
  }
  function floor() { return '<path d="M42 ' + FL + ' H1038" stroke="' + INK + '" stroke-width="4"/><rect x="42" y="' + (FL + 2) + '" width="996" height="' + (1878 - FL - 2) + '" fill="#e3d7bd"/>'; }

  function frame(t) {
    var s = '<rect width="' + W + '" height="' + H + '" fill="' + PAPER + '"/>' + floor();
    var wk = clamp((t - WALK0) / 0.25);
    if (wk < 1) s += G(tooth(t) + P.front(frontPose(t)).svg + qmark(t), 1 - wk);
    if (wk > 0) s += G(P.side(walkState(t)).svg, wk);
    return s + '<rect x="42" y="42" width="996" height="1836" fill="none" stroke="' + INK + '" stroke-width="3"/>';
  }
  var CAPS = [[0, "ده الدكتور من الـ person kit"], [1.6, "بيشاور: الدراع خط مستقيم"], [4.2, "بيتفاجئ: الوش بيمثّل"], [7.0, "وبيعمل لايك"], [9.9, "وماشي من الجنب"]];
  function caption(t) { var i = 0; while (i < CAPS.length - 1 && CAPS[i + 1][0] <= t) i++; return { text: CAPS[i][1], age: t - CAPS[i][0] }; }

  // sound effects only (no music): slices from the «اسكتش» kit, the same list feeds both engines
  var cues = [
    { t: 0.05, file: "px-paper.mp3", from: 0, dur: 0.5, gain: 0.5 },
    { t: 1.8, file: "px-pencil-scribble.mp3", from: 0.75, dur: 0.75, gain: 0.6 },
    { t: 4.2, file: "px-ding.mp3", from: 0.1, dur: 1.4, gain: 0.55 },
    { t: 7.0, file: "px-paper.mp3", from: 0, dur: 0.5, gain: 0.5 },
    { t: 9.82, file: "px-swipe.mp3", from: 0.6, dur: 0.42, gain: 0.45 }];
  // a soft step each time a foot lands (two steps per walk cycle)
  for (var st = WALK0 + 0.3; st < DUR - 0.1; st += 1 / (2 * CAD)) cues.push({ t: +st.toFixed(2), file: "step.wav", from: 0, dur: 0.12, gain: 0.9 });

  window.SCENE = { W: W, H: H, DUR: DUR, frame: frame, caption: caption, caps: CAPS, cues: cues };
})();
