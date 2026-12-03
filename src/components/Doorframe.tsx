import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { fonts, theme } from "../theme";
import type { SceneProps } from "../types";
import { outFade, pop, prog } from "./anim";
import { Sfx } from "./Sfx";

// ILLUSTRATIVE heights (cm) for the pencil marks; the average is the WHO median for a 10-year-old boy.
const MARKS: Record<number, number> = { 6: 108, 7: 113, 8: 117, 9: 121, 10: 125 };
const AVG_10 = 138;

/** Head-and-shoulders silhouette of a boy whose head top sits at floor - h. */
const Kid: React.FC<{ x: number; floor: number; h: number; accent: string }> = ({ x, floor, h, accent }) => {
  const top = floor - h, r = 125;
  const cy = top + r * 1.12, y0 = top + r * 2.55; // head centre, shoulder line
  const bust = `M${x - r * 0.42},${cy + r * 0.8} L${x - r * 0.4},${y0} C${x - r * 1.4},${y0 + r * 0.1} ${x - r * 2.1},${y0 + r * 0.4} ${x - r * 2.2},${y0 + r * 1.4}
    L${x - r * 2.3},${top + h} L${x + r * 2.3},${top + h} L${x + r * 2.2},${y0 + r * 1.4} C${x + r * 2.1},${y0 + r * 0.4} ${x + r * 1.4},${y0 + r * 0.1} ${x + r * 0.4},${y0} L${x + r * 0.42},${cy + r * 0.8} Z`;
  const hair = `M${x - r * 0.95},${cy - r * 0.1} C${x - r},${top - r * 0.12} ${x + r * 0.7},${top - r * 0.25} ${x + r * 0.98},${cy - r * 0.2}
    C${x + r * 0.6},${cy - r * 0.75} ${x - r * 0.2},${cy - r * 0.55} ${x - r * 0.95},${cy - r * 0.1} Z`;
  return (
    <g fill="#05080c" stroke={accent} strokeWidth={3} strokeLinejoin="round">
      <path d={bust} />
      <ellipse cx={x} cy={cy} rx={r * 0.9} ry={r * 1.1} />
      <ellipse cx={x + r * 0.9} cy={cy + r * 0.1} rx={r * 0.16} ry={r * 0.26} />
      <path d={hair} fill="#0b1118" />
    </g>
  );
};

/**
 * Pencil marks climb a doorframe (age 6 → 10) while the boy barely grows.
 * On "diagnosed" the average-height line appears; on "deficiency" the gap is marked.
 */
export const Doorframe: React.FC<SceneProps<{ ages: number[]; cues: { diagnosed: string; gap: string } }>> = ({ props, accent, durationInFrames, cue }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  // close-up: the floor is far below the frame, so only heads and pencil marks are visible
  const pxcm = 16, floor = 170 + AVG_10 * pxcm;
  const y = (cm: number) => floor - cm * pxcm;
  const fx = width * 0.3; // doorframe left edge
  const tDiag = cue(props.cues.diagnosed, 0.45), tGap = cue(props.cues.gap, 0.7);
  const markEvery = (tDiag - 12) / props.ages.length;
  const shown = props.ages.map((a, i) => ({ a, cm: MARKS[a], at: 10 + i * markEvery }));
  let kidCm = shown[0].cm - 4;
  shown.forEach((m, i) => { kidCm += (m.cm - (i ? shown[i - 1].cm : shown[0].cm - 4)) * prog(f, m.at, 10); });
  const avgP = prog(f, tDiag, 18), gapP = pop(f, tGap);
  const cam = 1.08 - prog(f, 0, durationInFrames) * 0.08;
  return (
    <AbsoluteFill style={{ opacity: outFade(f, durationInFrames) }}>
      {shown.map((m, i) => <Sfx key={i} at={m.at} src="pen" volume={0.25} />)}
      <Sfx at={tGap} src="stamp" volume={0.8} />
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 45% 55%, #2a2118 0%, ${theme.bg} 65%)`, transform: `scale(${cam})`, transformOrigin: "45% 70%" }}>
        <svg width={width} height={height}>
          {/* wall + floor */}
          {/* doorframe */}
          <rect x={fx} y={0} width={70} height={floor} fill="#7a5a3a" />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${fx + 8 + i * 7},0 Q${fx + 14 + i * 7},${floor / 2} ${fx + 6 + i * 7},${floor}`} stroke="#5e4329" strokeWidth={1.2} fill="none" opacity={0.6} />
          ))}
          <rect x={fx + 70} y={0} width={10} height={floor} fill="#4a3522" />
          {/* pencil marks */}
          {shown.map((m) => {
            const p = prog(f, m.at, 10);
            return (
              <g key={m.a} opacity={p > 0 ? 1 : 0}>
                <line x1={fx + 4} x2={fx + 4 + 62 * p} y1={y(m.cm)} y2={y(m.cm)} stroke="#1a120a" strokeWidth={5} strokeLinecap="round" />
                <text x={fx - 16} y={y(m.cm) + 9} textAnchor="end" opacity={p}
                  style={{ fontFamily: fonts.hand, fontSize: 46, fill: theme.paper }}>Leo · {m.a}</text>
              </g>
            );
          })}
          {/* average line */}
          <g opacity={avgP}>
            <line x1={fx - 300} x2={fx - 300 + (width * 0.62) * avgP} y1={y(AVG_10)} y2={y(AVG_10)} stroke={accent} strokeWidth={3} strokeDasharray="14 10" />
            <text x={fx + 560} y={y(AVG_10) - 18} style={{ fontFamily: fonts.body, fontWeight: 600, fontSize: 28, fill: accent }}>Average 10-year-old boy · ~138 cm</text>
          </g>
          {/* gap bracket */}
          <g opacity={gapP} transform={`translate(${(1 - gapP) * 30},0)`}>
            <path d={`M${fx + 540},${y(AVG_10)} h18 V${y(MARKS[10])} h-18`} stroke={theme.stamp} strokeWidth={4} fill="none" />
            <text x={fx + 580} y={(y(AVG_10) + y(MARKS[10])) / 2 + 12} style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 44, fill: theme.text, textTransform: "uppercase" }}>
              Growth hormone deficiency
            </text>
          </g>
          <Kid x={fx + 300} floor={floor} h={kidCm * pxcm} accent={accent} />
        </svg>
      </AbsoluteFill>
      <div style={{ position: "absolute", right: 60, bottom: 24, fontFamily: fonts.body, fontSize: 18, color: theme.muted, letterSpacing: 2 }}>
        ILLUSTRATIVE HEIGHTS · AVERAGE: WHO GROWTH STANDARDS
      </div>
    </AbsoluteFill>
  );
};
