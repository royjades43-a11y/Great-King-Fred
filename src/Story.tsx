import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { FPS, theme } from "./theme";
import type { Segment, StoryData } from "./types";
import { Background } from "./components/Background";
import { Captions } from "./components/Captions";
import { Hook } from "./components/Hook";
import { TitleCard } from "./components/TitleCard";
import { ChapterCard } from "./components/ChapterCard";
import { StatCards } from "./components/StatCards";
import { FlightMap } from "./components/FlightMap";
import { NapkinCard } from "./components/NapkinCard";
import { GoalsChart } from "./components/GoalsChart";
import { Outro } from "./components/Outro";

const SCENES: Record<string, React.FC<any>> = {
  hook: Hook, title: TitleCard, chapter: ChapterCard, stats: StatCards,
  map: FlightMap, napkin: NapkinCard, chart: GoalsChart, outro: Outro,
};
const NO_CAPTIONS = new Set(["hook", "title", "chapter"]);

const LEAD = 0.35; // seconds of visual before the voice starts
const TAIL: Record<string, number> = { title: 1.0, chapter: 0.8, chart: 1.6, outro: 1.5 };

export const segFrames = (s: Segment) => Math.round((LEAD + s.duration + (TAIL[s.scene] ?? 0.6)) * FPS);
export const storyDuration = (st: StoryData) => st.segments.reduce((a, s) => a + segFrames(s), 0);

export const Story: React.FC<{ story: StoryData; vertical?: boolean }> = ({ story, vertical }) => {
  let from = 0;
  return (
    <AbsoluteFill style={{ background: theme.bg }}>
      <Background accent={story.accent} />
      {story.segments.map((s) => {
        const dur = segFrames(s);
        const Scene = SCENES[s.scene];
        const el = (
          <Sequence key={s.id} from={from} durationInFrames={dur} name={s.id}>
            <Scene props={s.props} accent={story.accent} durationInFrames={dur} vertical={vertical} />
            <Sequence from={Math.round(LEAD * FPS)}>
              <Audio src={staticFile(s.audio)} />
              {!NO_CAPTIONS.has(s.scene) && <Captions text={s.text} seconds={s.duration} vertical={vertical} />}
            </Sequence>
          </Sequence>
        );
        from += dur;
        return el;
      })}
    </AbsoluteFill>
  );
};
