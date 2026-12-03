import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fonts, theme } from "../theme";
import type { SceneProps } from "../types";
import { outFade, pop, prog } from "./anim";

/**
 * Stylised RECREATION of a document (never pass it off as the original).
 * Handwriting reveals line by line, then a date stamp lands.
 */
export const NapkinCard: React.FC<SceneProps<{ date: string; place: string; who: string }>> = ({ props, durationInFrames, vertical }) => {
  const f = useCurrentFrame();
  const enter = pop(f, 0);
  const lines = [`${props.place}, ${props.date}`, "A promise to sign", "Lionel Messi.", "— on a napkin."];
  const stamp = pop(f, durationInFrames * 0.62);
  const size = vertical ? 820 : 760;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 110, opacity: outFade(f, durationInFrames) }}>
      <div style={{
        width: size, height: size, position: "relative", background: theme.paper,
        transform: `rotate(${-4 + (1 - enter) * 10}deg) translateY(${(1 - enter) * 300}px) scale(${1 + prog(f, 0, durationInFrames) * 0.05})`,
        boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
        backgroundImage: `repeating-linear-gradient(45deg, rgba(0,0,0,0.025) 0 2px, transparent 2px 9px),
                          repeating-linear-gradient(-45deg, rgba(0,0,0,0.025) 0 2px, transparent 2px 9px)`,
      }}>
        <div style={{ position: "absolute", inset: 26, border: "3px dotted rgba(0,0,0,0.18)" }} />
        <div style={{ position: "absolute", left: 80, right: 60, top: 110 }}>
          {lines.map((l, i) => {
            const p = prog(f, 15 + i * durationInFrames * 0.12, 22);
            return (
              <div key={i} style={{
                fontFamily: fonts.hand, fontWeight: 600, fontSize: i === 2 ? 110 : 66, color: theme.ink, lineHeight: 1.25,
                clipPath: `inset(-20px ${100 - p * 100}% -20px 0)`,
              }}>{l}</div>
            );
          })}
        </div>
        <div style={{
          position: "absolute", right: 50, bottom: 70, transform: `rotate(-10deg) scale(${2.2 - 1.2 * stamp})`, opacity: stamp,
          border: `6px solid ${theme.stamp}`, color: theme.stamp, fontFamily: fonts.display, fontWeight: 700, fontSize: 52, padding: "4px 22px",
        }}>{props.date}</div>
        <div style={{ position: "absolute", left: 0, top: -50, fontFamily: fonts.body, fontSize: 22, color: theme.muted, letterSpacing: 3 }}>
          RECREATION · NOT THE ORIGINAL DOCUMENT
        </div>
      </div>
    </AbsoluteFill>
  );
};
