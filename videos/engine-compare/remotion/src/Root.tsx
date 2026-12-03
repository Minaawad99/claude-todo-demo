import React from "react";
import { Composition } from "remotion";
import { Braces } from "./Braces";
export const Root: React.FC = () => (
  <Composition id="Braces" component={Braces} durationInFrames={360} fps={30} width={1080} height={1920} />
);
