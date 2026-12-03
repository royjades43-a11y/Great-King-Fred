import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fonts, theme } from "../theme";
import type { SceneProps } from "../types";
import { outFade, pop, prog } from "./anim";
import { Sfx } from "./Sfx";

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** Calendar pages flip in one by one, each stamped with the monthly cost; the yearly total counts up. */
export const Calendar: React.FC<SceneProps<{ amount: number; cues: { start: string; total: string } }>> = ({ props, accent, durationInFrames, vertical, cue }) => {
  const f = useCurrentFrame();
  const t0 = cue(props.cues.start, 0.25), t1 = cue(props.cues.total, 0.65);
  const per = (t1 - t0) / 12;
  const paid = MONTHS.filter((_, i) => f >= t0 + i * per + 8).length;
  const totalPulse = pop(f, t1);
  const cols = vertical ? 3 : 6;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: outFade(f, durationInFrames), paddingBottom: 100 }}>
      {MONTHS.map((_, i) => <Sfx key={i} at={t0 + i * per + 8} src="stamp" volume={0.35} />)}
      <div style={{ display: "flex", alignItems: "baseline", gap: 24, marginBottom: 40 }}>
        <div style={{ fontFamily: fonts.body, fontSize: 30, letterSpacing: 6, color: theme.muted }}>TREATMENT COST</div>
        <div style={{
          fontFamily: fonts.display, fontWeight: 700, fontSize: 120, color: totalPulse > 0.05 ? theme.gold : theme.text,
          transform: `scale(${1 + 0.12 * Math.sin(Math.PI * Math.min(1, totalPulse))})`,
        }}>${(paid * props.amount).toLocaleString("en-US")}</div>
        <div style={{ fontFamily: fonts.body, fontSize: 30, color: theme.muted, opacity: totalPulse }}>PER YEAR</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 220px)`, gap: 22, perspective: 1200 }}>
        {MONTHS.map((m, i) => {
          const at = t0 + i * per;
          const flip = prog(f, at, 10), stamp = pop(f, at + 8);
          return (
            <div key={m} style={{
              height: 190, background: theme.paper, position: "relative", transformOrigin: "top center",
              transform: `rotateX(${(1 - flip) * -95}deg)`, opacity: flip > 0 ? 1 : 0.08, boxShadow: "0 18px 30px rgba(0,0,0,.45)",
            }}>
              <div style={{ background: i % 2 ? accent : theme.stamp, height: 44, color: "white", fontFamily: fonts.display, fontWeight: 700,
                fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center", letterSpacing: 4 }}>{m}</div>
              <div style={{
                position: "absolute", left: "50%", top: 100, transform: `translate(-50%,-50%) rotate(-12deg) scale(${2 - stamp})`, opacity: stamp,
                border: `4px solid ${theme.stamp}`, color: theme.stamp, fontFamily: fonts.display, fontWeight: 700, fontSize: 46, padding: "0 14px",
              }}>${props.amount}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
