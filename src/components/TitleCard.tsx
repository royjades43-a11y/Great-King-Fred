import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fonts, theme } from "../theme";
import type { SceneProps } from "../types";
import { outFade, pop, prog } from "./anim";

export const TitleCard: React.FC<SceneProps<{ kicker: string; title: string; subtitle: string }>> = ({ props, accent, durationInFrames, vertical }) => {
  const f = useCurrentFrame();
  const stamp = pop(f, 30);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: outFade(f, durationInFrames) }}>
      <div style={{ position: "relative", textAlign: "center", padding: "60px 90px", border: `2px solid ${theme.line}`, background: `${theme.panel}cc` }}>
        <div style={{ fontFamily: fonts.body, letterSpacing: 8, color: accent, fontSize: 26, opacity: prog(f, 0, 15) }}>{props.kicker}</div>
        <div style={{
          fontFamily: fonts.display, fontWeight: 700, fontSize: vertical ? 110 : 140, color: theme.text, textTransform: "uppercase",
          lineHeight: 1, marginTop: 18, clipPath: `inset(0 ${100 - prog(f, 5, 25) * 100}% 0 0)`,
        }}>{props.title}</div>
        <div style={{ height: 4, background: accent, width: `${prog(f, 20, 20) * 100}%`, margin: "26px auto 18px" }} />
        <div style={{ fontFamily: fonts.serif, fontSize: 40, color: theme.muted, opacity: prog(f, 28, 15) }}>{props.subtitle}</div>
        <div style={{
          position: "absolute", right: -40, top: -40, transform: `rotate(-12deg) scale(${2 - stamp})`, opacity: stamp,
          border: `5px solid ${theme.stamp}`, color: theme.stamp, fontFamily: fonts.display, fontWeight: 700,
          fontSize: 34, padding: "6px 18px", letterSpacing: 4,
        }}>CASE FILE</div>
      </div>
    </AbsoluteFill>
  );
};
