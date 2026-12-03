import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fonts, theme } from "../theme";
import type { SceneProps } from "../types";
import { pop, prog } from "./anim";

/** End screen: next-episode tease + subscribe, leaving space for YouTube end-screen elements. */
export const Outro: React.FC<SceneProps<{ next: string }>> = ({ props, accent, durationInFrames, vertical }) => {
  const f = useCurrentFrame();
  const sub = pop(f, durationInFrames * 0.55);
  const clicked = f > durationInFrames * 0.7;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: vertical ? "center" : "flex-start", padding: vertical ? 80 : 160 }}>
      <div style={{ fontFamily: fonts.body, letterSpacing: 8, color: accent, fontSize: 28, opacity: prog(f, 0, 15) }}>NEXT FILE</div>
      <div style={{ fontFamily: fonts.serif, fontWeight: 700, fontSize: vertical ? 90 : 96, maxWidth: vertical ? undefined : 900, color: theme.text, opacity: prog(f, 6, 20), marginTop: 10 }}>
        {props.next}
      </div>
      <div style={{
        marginTop: 60, transform: `scale(${sub * (clicked ? 0.96 : 1)})`, opacity: sub,
        background: clicked ? "#2a2a2a" : "#E62117", color: "white", fontFamily: fonts.body, fontWeight: 600,
        fontSize: 40, padding: "20px 46px", borderRadius: 50, letterSpacing: 1,
      }}>{clicked ? "✓ SUBSCRIBED" : "SUBSCRIBE"}</div>
      {!vertical && (
        <div style={{ position: "absolute", right: 140, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 40 }}>
          {[0, 1].map((i) => (
            <div key={i} style={{ width: 560, height: 315, border: `2px dashed ${theme.line}`, opacity: prog(f, 20 + i * 8, 15) * 0.8,
              display: "flex", alignItems: "center", justifyContent: "center", color: theme.muted, fontFamily: fonts.body, fontSize: 22 }}>
              YouTube end-screen video slot
            </div>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};
