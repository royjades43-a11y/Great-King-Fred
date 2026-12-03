import { Composition } from "remotion";
import { Story, storyDuration } from "./Story";
import { Thumbnail } from "./components/Thumbnail";
import messi from "./generated/messi-pilot.json";
import { FPS } from "./theme";
import type { StoryData } from "./types";

const messiPilot = messi as unknown as StoryData;

export const RemotionRoot = () => (
  <>
    <Composition id="MessiPilot" component={Story} defaultProps={{ story: messiPilot }}
      durationInFrames={storyDuration(messiPilot)} fps={FPS} width={1920} height={1080} />
    <Composition id="MessiPilotShort" component={Story} defaultProps={{ story: messiPilot, vertical: true }}
      durationInFrames={storyDuration(messiPilot)} fps={FPS} width={1080} height={1920} />
    <Composition id="Thumbnail" component={Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
  </>
);
