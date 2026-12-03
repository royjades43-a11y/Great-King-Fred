import { Audio, Sequence, staticFile } from "remotion";

/** Drop a sound effect at a scene-local frame. */
export const Sfx: React.FC<{ at: number; src: "whoosh" | "boom" | "key" | "pen" | "stamp" | "tick"; volume?: number }> = ({ at, src, volume = 1 }) => (
  <Sequence from={Math.max(0, Math.round(at))} layout="none">
    <Audio src={staticFile(`audio/${src}.wav`)} volume={volume} />
  </Sequence>
);
