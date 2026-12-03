import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fonts, theme } from "../theme";
import type { SceneProps } from "../types";
import { outFade, pop } from "./anim";

type Line = { text: string; highlight: string[] };
import { Sfx } from "./Sfx";

/** Kinetic typography cold open: lines slam in word by word. */
export const Hook: React.FC<SceneProps<{ lines: Line[]; cues?: string[] }>> = ({ props, accent, durationInFrames, vertical, cue }) => {
  const f = useCurrentFrame();
  const per = (durationInFrames - 30) / props.lines.length;
  let k = 0;
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: vertical ? 80 : 160, opacity: outFade(f, durationInFrames) }}>
      {props.lines.map((line, li) => {
        const start = props.cues ? cue(props.cues[li], 0) : 8 + li * per;
        const words = line.text.split(" ");
        const big = line.highlight.length > 0;
        return (
          <div key={li}>{big && <Sfx at={start} src="boom" volume={0.45} />}<div style={{ display: "flex", flexWrap: "wrap", gap: "0 32px", lineHeight: 1.05 }}>
            {words.map((w, wi) => {
              const p = pop(f, start + wi * 4); k++;
              const hi = line.highlight.includes(w);
              return (
                <span key={wi} style={{
                  fontFamily: fonts.display, fontWeight: 700, textTransform: "uppercase",
                  fontSize: (big ? 150 : 90) * (vertical ? 0.8 : 1),
                  color: hi ? theme.gold : big ? theme.text : theme.muted,
                  transform: `translateY(${(1 - p) * 40}px) scale(${0.9 + 0.1 * p})`, opacity: p,
                  textShadow: hi ? `0 0 40px ${theme.gold}55` : undefined,
                  borderBottom: hi ? `8px solid ${accent}` : undefined,
                }}>{w}</span>
              );
            })}
          </div></div>
        );
      })}
    </AbsoluteFill>
  );
};
