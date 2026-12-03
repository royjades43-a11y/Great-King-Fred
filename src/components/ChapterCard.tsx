import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fonts, theme } from "../theme";
import type { SceneProps } from "../types";
import { outFade, prog } from "./anim";

export const ChapterCard: React.FC<SceneProps<{ number: string; title: string }>> = ({ props, accent, durationInFrames, vertical }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ justifyContent: "center", paddingLeft: vertical ? 80 : 200, opacity: outFade(f, durationInFrames) }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 30 }}>
        <span style={{ fontFamily: fonts.display, fontSize: 220, fontWeight: 700, color: "transparent", WebkitTextStroke: `3px ${accent}`, opacity: prog(f, 0, 12) }}>
          {props.number}
        </span>
        <span style={{ fontFamily: fonts.body, letterSpacing: 10, color: theme.muted, fontSize: 30, opacity: prog(f, 6, 12) }}>CHAPTER</span>
      </div>
      <div style={{ width: `${prog(f, 8, 22) * (vertical ? 80 : 60)}%`, height: 3, background: theme.gold, margin: "10px 0 30px" }} />
      <div style={{
        fontFamily: fonts.serif, fontWeight: 700, fontSize: vertical ? 100 : 120, color: theme.text,
        transform: `translateX(${(1 - prog(f, 12, 20)) * -60}px)`, opacity: prog(f, 12, 20),
      }}>{props.title}</div>
    </AbsoluteFill>
  );
};
