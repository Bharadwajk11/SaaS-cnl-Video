import React from "react";
import { Composition } from "remotion";
import { CLERPVideo } from "./compositions/CLERPVideo";
import { SCENE_DURATIONS } from "./components/shared/theme";

const TOTAL_DURATION =
  Object.values(SCENE_DURATIONS).reduce((a, b) => a + b, 0) - 130;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CLERPVideo"
        component={CLERPVideo}
        durationInFrames={TOTAL_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
</>
  );
};
