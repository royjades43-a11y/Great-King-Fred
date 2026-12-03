import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fonts, theme } from "../theme";
import type { SceneProps } from "../types";
import { outFade, prog } from "./anim";
import { Sfx } from "./Sfx";

/**
 * Silent chapter beat: the voice drops out, music swells, "CHAPTER" types on,
 * the number draws itself, the title lands on an impact. Then a held breath.
 */
export const ChapterCard: React.FC<SceneProps<{ number: string; title: string }>> = ({ props, accent, durationInFrames, vertical }) => {
  const f = useCurrentFrame();
  const word = "CHAPTER";
  const typeStart = 10, perKey = 4;
  const typed = Math.max(0, Math.min(word.length, Math.floor((f - typeStart) / perKey) + 1));
  const numDraw = prog(f, 14, 34);
  const hit = typeStart + word.length * perKey + 10; // title impact frame
  const titleP = prog(f, hit, 14);
  const shake = f >= hit && f < hit + 8 ? Math.sin(f * 3) * (hit + 8 - f) * 0.8 : 0;
  // the slow zoom keeps the held silence alive
  const zoom = 1 + prog(f, 0, durationInFrames) * 0.05;
  return (
    <AbsoluteFill style={{ opacity: outFade(f, durationInFrames, 14), transform: `scale(${zoom}) translateX(${shake}px)` }}>
      <Sfx at={0} src="whoosh" volume={0.7} />
      {word.split("").map((_, i) => <Sfx key={i} at={typeStart + i * perKey} src="key" volume={0.8} />)}
      <Sfx at={hit} src="boom" volume={0.9} />
      <AbsoluteFill style={{ background: "black", opacity: 0.35 * (1 - prog(f, 0, 20)) }} />
      <AbsoluteFill style={{ justifyContent: "center", paddingLeft: vertical ? 80 : 200 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 30 }}>
          <svg width={vertical ? 300 : 340} height={260} style={{ overflow: "visible" }}>
            <text x={0} y={220} style={{ fontFamily: fonts.display, fontSize: 260, fontWeight: 700 }}
              fill={`${accent}${Math.round(numDraw * 40).toString(16).padStart(2, "0")}`} stroke={accent} strokeWidth={3}
              strokeDasharray={1400} strokeDashoffset={1400 * (1 - numDraw)}>{props.number}</text>
          </svg>
          <span style={{ fontFamily: fonts.body, letterSpacing: 12, color: theme.muted, fontSize: 32 }}>
            {word.slice(0, typed)}<span style={{ opacity: f % 16 < 8 ? 1 : 0, color: theme.gold }}>▍</span>
          </span>
        </div>
        <div style={{ width: `${prog(f, hit - 4, 18) * (vertical ? 80 : 60)}%`, height: 3, background: theme.gold, margin: "10px 0 30px" }} />
        <div style={{
          fontFamily: fonts.serif, fontWeight: 700, fontSize: vertical ? 100 : 124, color: theme.text,
          transform: `scale(${1.25 - 0.25 * titleP})`, transformOrigin: "left center", opacity: titleP,
          filter: `blur(${(1 - titleP) * 10}px)`, letterSpacing: (1 - titleP) * 20,
        }}>{props.title}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
