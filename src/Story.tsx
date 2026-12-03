import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from "remotion";
import { FPS, theme } from "./theme";
import type { Cue, Segment, StoryData } from "./types";
import { Background } from "./components/Background";
import { Captions } from "./components/Captions";
import { Hook } from "./components/Hook";
import { TitleCard } from "./components/TitleCard";
import { ChapterCard } from "./components/ChapterCard";
import { StatCards } from "./components/StatCards";
import { Doorframe } from "./components/Doorframe";
import { Calendar } from "./components/Calendar";
import { FlightMap } from "./components/FlightMap";
import { NapkinCard } from "./components/NapkinCard";
import { GoalsChart } from "./components/GoalsChart";
import { Outro } from "./components/Outro";

const SCENES: Record<string, React.FC<any>> = {
  hook: Hook, title: TitleCard, chapter: ChapterCard, stats: StatCards, doorframe: Doorframe,
  calendar: Calendar, map: FlightMap, napkin: NapkinCard, chart: GoalsChart, outro: Outro,
};
const NO_CAPTIONS = new Set(["hook", "title", "chapter"]);

const LEAD = 0.35; // seconds of visual before the voice starts
const TAIL: Record<string, number> = { title: 1.0, chart: 1.6, outro: 1.5 };
const leadFrames = (s: Segment) => (s.silent ? 0 : Math.round(LEAD * FPS));

export const segFrames = (s: Segment) =>
  s.silent ? Math.round(s.duration * FPS) : Math.round((LEAD + s.duration + (TAIL[s.scene] ?? 0.6)) * FPS);
export const storyDuration = (st: StoryData) => st.segments.reduce((a, s) => a + segFrames(s), 0);

const norm = (t: string) => t.toLowerCase().replace(/[^a-z0-9]/g, "");
const makeCue = (s: Segment, dur: number): Cue => (word, fallbackFrac = 0.5, nth = 1) => {
  const hits = s.words.filter((w) => norm(w.w) === norm(word));
  const h = hits[nth - 1];
  return h ? leadFrames(s) + Math.round(h.s * FPS) : Math.round(dur * fallbackFrac);
};

export const Story: React.FC<{ story: StoryData; vertical?: boolean }> = ({ story, vertical }) => {
  // timeline
  let acc = 0;
  const placed = story.segments.map((s) => { const from = acc; const dur = segFrames(s); acc += dur; return { s, from, dur }; });
  const total = acc;
  // music bed: quiet under the voice, swells into the silent chapter beats, fades out at the end
  const musicVolume = (f: number) => {
    let v = 0.1;
    for (const { s, from, dur } of placed) {
      if (!s.silent) continue;
      v += 0.42 * interpolate(f, [from - 8, from + 6, from + dur - 12, from + dur + 6], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    }
    return v * interpolate(f, [0, 20, total - 45, total], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  };

  return (
    <AbsoluteFill style={{ background: theme.bg }}>
      <Background accent={story.accent} />
      <Audio src={staticFile("audio/bed.mp3")} volume={musicVolume} loop />
      {placed.map(({ s, from, dur }) => {
        const Scene = SCENES[s.scene];
        return (
          <Sequence key={s.id} from={from} durationInFrames={dur} name={s.id}>
            <Scene props={s.props} accent={story.accent} durationInFrames={dur} vertical={vertical} cue={makeCue(s, dur)} />
            {s.audio && (
              <Sequence from={leadFrames(s)}>
                <Audio src={staticFile(s.audio)} />
                {!NO_CAPTIONS.has(s.scene) && <Captions words={s.words} vertical={vertical} />}
              </Sequence>
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
