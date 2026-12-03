import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fonts, theme } from "../theme";
import type { SceneProps } from "../types";
import { outFade, pop, prog } from "./anim";

type Stat = { value: number; prefix: string; suffix: string; label: string; at?: number };

/** Big-number tiles that count up as the narration reaches them. */
export const StatCards: React.FC<SceneProps<{ stats: Stat[] }>> = ({ props, accent, durationInFrames, vertical }) => {
  const f = useCurrentFrame();
  const n = props.stats.length;
  return (
    <AbsoluteFill style={{
      flexDirection: vertical ? "column" : "row", justifyContent: "center", alignItems: "center",
      gap: 40, padding: "0 120px 120px", opacity: outFade(f, durationInFrames),
    }}>
      {props.stats.map((s, i) => {
        const start = 12 + (s.at ?? i / n) * durationInFrames * 0.9;
        const p = pop(f, start);
        const v = Math.round(s.value * prog(f, start, 28));
        return (
          <div key={i} style={{
            width: vertical ? 760 : 480, padding: "44px 40px", background: theme.panel, borderTop: `6px solid ${i === 1 ? theme.gold : accent}`,
            transform: `translateY(${(1 - p) * 60}px)`, opacity: p, boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
          }}>
            <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 150, lineHeight: 1, color: theme.text }}>
              {s.prefix}{v}{s.suffix}
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 30, lineHeight: 1.35, color: theme.muted, marginTop: 18 }}>{s.label}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
