import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { fonts, theme } from "../theme";
import type { SceneProps } from "../types";
import { outFade, prog } from "./anim";
import { NewsCard, type News } from "./NewsCard";

type P = {
  cues?: { news: string; nth?: number }; title: string; source: string; highlight: string; data: [string, number][]; news?: News };

/** Single-series bar chart: bars grow season by season, record bar highlighted, running total. */
export const GoalsChart: React.FC<SceneProps<P>> = ({ props, durationInFrames, vertical, cue }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const d = props.data;
  const max = Math.max(...d.map((x) => x[1]));
  const L = 140, R = width - 140, T = vertical ? 520 : 260, B = vertical ? height - 640 : height - 230;
  const gap = 10, bw = (R - L - gap * (d.length - 1)) / d.length;
  const growEnd = durationInFrames * 0.55;
  const step = (growEnd - 10) / d.length;
  let running = 0;
  const bars = d.map(([season, goals], i) => {
    const p = prog(f, 10 + i * step, 14);
    running += goals * p;
    const h = ((B - T) * goals) / max * p;
    const x = L + i * (bw + gap);
    const hi = season === props.highlight;
    return { season, goals, x, h, hi, p, i };
  });
  const newsAt = props.cues ? cue(props.cues.news, 0.62, props.cues.nth ?? 1) : durationInFrames * 0.62;
  const chartDim = props.news ? 1 - 0.6 * prog(f, newsAt, 12) : 1;

  return (
    <AbsoluteFill style={{ opacity: outFade(f, durationInFrames) }}>
      <div style={{ opacity: chartDim }}>
        <div style={{ position: "absolute", left: L, top: T - 150, fontFamily: fonts.body, fontWeight: 600, fontSize: 32, color: theme.text, maxWidth: R - L - 380 }}>
          {props.title}
        </div>
        <div style={{ position: "absolute", right: 140, top: T - 175, textAlign: "right" }}>
          <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 110, color: theme.text, lineHeight: 1 }}>{Math.round(running)}</div>
          <div style={{ fontFamily: fonts.body, fontSize: 22, color: theme.muted, letterSpacing: 4 }}>TOTAL GOALS</div>
        </div>
        <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
          <line x1={L} x2={R} y1={B} y2={B} stroke={theme.muted} strokeWidth={1.5} />
          {bars.map((b) => (
            <g key={b.season}>
              {b.h > 0 && (
                <path fill={b.hi ? theme.chartHi : theme.chartBar}
                  d={`M${b.x},${B} V${B - b.h + 4} Q${b.x},${B - b.h} ${b.x + 4},${B - b.h} H${b.x + bw - 4} Q${b.x + bw},${B - b.h} ${b.x + bw},${B - b.h + 4} V${B} Z`} />
              )}
              {(b.i % 2 === 0 || b.hi) && (
                <text x={b.x + bw / 2} y={B + 40} textAnchor="middle"
                  style={{ fontFamily: fonts.body, fontSize: vertical ? 22 : 24, fill: b.hi ? theme.text : theme.muted, fontWeight: b.hi ? 600 : 400 }}>{b.season}</text>
              )}
              {b.hi && b.p > 0.9 && (
                <text x={b.x + bw / 2} y={B - b.h - 20} textAnchor="middle"
                  style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 64, fill: theme.text }}>{b.goals}</text>
              )}
            </g>
          ))}
        </svg>
        <div style={{ position: "absolute", left: L, top: B + 80, fontFamily: fonts.body, fontSize: 20, color: theme.muted }}>{props.source}</div>
      </div>
      {props.news && (
        <div style={{ position: "absolute", left: vertical ? 90 : L, top: vertical ? 620 : T + 10 }}>
          <NewsCard news={props.news} start={newsAt} width={vertical ? 900 : 660} />
        </div>
      )}
    </AbsoluteFill>
  );
};
