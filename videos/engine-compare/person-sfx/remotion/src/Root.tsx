import React from "react";
import { Composition } from "remotion";
import { PersonSfx } from "./PersonSfx";
export const Root: React.FC = () => (
  <Composition id="PersonSfx" component={PersonSfx} durationInFrames={360} fps={30} width={1080} height={1920} />
);
