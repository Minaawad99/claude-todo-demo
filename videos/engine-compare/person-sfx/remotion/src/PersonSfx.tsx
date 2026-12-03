import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
// the shared person kit, untouched, then the shared scene (both set globals on window)
import "../../../../_templates/people/person.js";
import "../../shared/scene.js";

const SCENE = (window as any).SCENE;
const fontCss = `
@font-face { font-family: "Noto Sans Arabic"; font-weight: 700; src: url("${staticFile("fonts/NotoSansArabic-700.ttf")}"); }
@font-face { font-family: "Noto Sans Arabic"; font-weight: 900; src: url("${staticFile("fonts/NotoSansArabic-900.ttf")}"); }`;

export const PersonSfx: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const cap = SCENE.caption(t);
  const k = Math.min(1, cap.age / 0.3);
  return (
    <AbsoluteFill style={{ background: "#eee5d0" }}>
      <style>{fontCss}</style>
      {/* the kit draws SVG, and Remotion is a browser page: the markup goes in as it is */}
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} dangerouslySetInnerHTML={{ __html: SCENE.frame(t) }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", font: "700 30px 'Noto Sans Arabic'", color: "#6f6556" }}>Remotion</div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 1600, textAlign: "center", direction: "rtl",
        font: "900 58px 'Noto Sans Arabic'", color: "#2a2016", opacity: k, transform: `translateY(${(1 - k) * 20}px)` }}>{cap.text}</div>
      {/* sound effects: each cue is its own <Audio>, placed and trimmed in frames */}
      {SCENE.cues.map((c: any, i: number) => (
        <Sequence key={i} from={Math.round(c.t * fps)} durationInFrames={Math.ceil(c.dur * fps)}>
          <Audio src={staticFile("sfx/" + c.file)} startFrom={Math.round(c.from * fps)} volume={c.gain} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
