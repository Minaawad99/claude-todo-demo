import React from "react";
import { AbsoluteFill, Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// the «اسكتش» palette, same in all three engines
const C = { paper: "#eee5d0", ink: "#2a2016", orange: "#bd552f", blue: "#4a6f8a", olive: "#5e653a", tan: "#ddd2b8", gum: "#e2b9a6" };

const fontCss = `
@font-face { font-family: "Noto Sans Arabic"; font-weight: 700; src: url("${staticFile("fonts/NotoSansArabic-700.ttf")}"); }
@font-face { font-family: "Noto Sans Arabic"; font-weight: 900; src: url("${staticFile("fonts/NotoSansArabic-900.ttf")}"); }`;

// Remotion: every value is a pure function of the frame number
export const Braces: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ramp = (a: number, d: number, ease = Easing.out(Easing.cubic)) =>
    interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const rise = (a: number, d = 0.5) => ({ opacity: ramp(a, d), transform: `translateY(${(1 - ramp(a, d)) * 30}px)` });

  const up = ramp(3.0, 0.8, Easing.inOut(Easing.quad)); // hook moves up
  const dia = ramp(3.2, 0.8);
  const pull = ramp(4.6, 4.4, Easing.inOut(Easing.sin)); // the tooth walks 70 px
  const dx = 70 * pull;
  const pop = (i: number) => ramp(4.8 + i * 0.25, 0.4, Easing.out(Easing.back(2)));
  const factPop = ramp(9.0, 0.5, Easing.out(Easing.back(2)));
  const lab = { font: "700 40px 'Noto Sans Arabic'" };

  return (
    <AbsoluteFill style={{ background: C.paper, fontFamily: "Noto Sans Arabic", color: C.ink, direction: "rtl" }}>
      <style>{fontCss}</style>
      <div style={{ position: "absolute", inset: 42, border: `3px solid ${C.ink}` }} />
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <pattern id="hatch" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="16" height="16" fill="#e7e3c6" />
            <line x1="0" y1="0" x2="0" y2="16" stroke={C.olive} strokeWidth="5" />
          </pattern>
        </defs>
        <g transform={`translate(0,${-180 + (1 - dia) * 60})`} opacity={dia}>
          <rect x="190" y="900" width="700" height="600" rx="40" fill={C.tan} stroke={C.ink} strokeWidth="5" />
          <path d="M190 900 Q350 850 430 880 L650 880 Q730 850 890 900 L890 940 L190 940 Z" fill={C.gum} stroke={C.ink} strokeWidth="4" />
          <rect x="430" y="930" width={dx} height="430" fill="url(#hatch)" />
          <g transform={`translate(${dx},0)`}>
            <path d="M432 900 L474 1368 Q540 1440 606 1368 L648 900" fill="none" stroke={C.blue} strokeWidth="16" />
            <path d="M430 700 Q430 640 490 640 L590 640 Q650 640 650 700 L640 900 L600 1360 Q540 1420 480 1360 L440 900 Z" fill="#fbf7ee" stroke={C.ink} strokeWidth="6" />
            <rect x="505" y="730" width="70" height="60" rx="8" fill={C.orange} stroke={C.ink} strokeWidth="4" />
          </g>
          <line x1="120" y1="760" x2="960" y2="760" stroke={C.ink} strokeWidth="7" />
          {[[676, 1000], [668, 1110], [652, 1220], [636, 1320]].map(([x, y], i) => (
            <circle key={i} cx={x + dx} cy={y} r={15 * pop(i)} fill={C.orange} />
          ))}
          <g opacity={ramp(4.2, 0.5)} transform={`translate(${(1 - ramp(4.2, 0.5)) * -40},0)`}>
            <path d="M680 720 L850 720" stroke={C.orange} strokeWidth="10" fill="none" strokeLinecap="round" />
            <path d="M830 690 L870 720 L830 750" stroke={C.orange} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x="770" y="680" textAnchor="middle" style={lab} fill={C.orange}>السلك بيشدّ</text>
          </g>
          <g opacity={ramp(5.6, 0.4)}>
            <line x1="700" y1="1200" x2="760" y2="1540" stroke={C.ink} strokeWidth="3" />
            <text x="760" y="1590" textAnchor="middle" style={lab} fill={C.orange}>عضم بيتشال</text>
          </g>
          <g opacity={ramp(6.8, 0.4)}>
            <line x1="450" y1="1200" x2="330" y2="1540" stroke={C.ink} strokeWidth="3" />
            <text x="330" y="1590" textAnchor="middle" style={lab} fill={C.olive}>عضم جديد</text>
          </g>
        </g>
      </svg>
      <div style={{ position: "absolute", left: 60, right: 60, top: 340, textAlign: "center", fontWeight: 900, fontSize: 70, lineHeight: 1.5,
        transform: `translateY(${-190 * up}px) scale(${1 - 0.32 * up})` }}>
        <div style={rise(0.2)}>لو شلت التقويم…</div>
        <div style={rise(1.0)}>إيه اللي يمنع سنانك</div>
        <div style={{ ...rise(1.8), color: C.orange }}>ترجع مكانها؟</div>
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 1470, textAlign: "center", fontWeight: 700, fontSize: 46, ...rise(9.0) }}>
        السنة بتمشي حوالي{" "}
        <b style={{ color: C.orange, fontWeight: 900, fontSize: 76, display: "inline-block", transform: `scale(${1.6 - 0.6 * factPop})` }}>1 مم</b>{" "}
        في الشهر
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", font: "700 30px 'Noto Sans Arabic'", color: "#6f6556", direction: "ltr" }}>
        Remotion
      </div>
    </AbsoluteFill>
  );
};
