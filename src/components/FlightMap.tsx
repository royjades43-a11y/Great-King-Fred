import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { geoDistance, geoInterpolate, geoNaturalEarth1, geoPath, geoGraticule10 } from "d3-geo";
import { feature } from "topojson-client";
import world from "world-atlas/countries-110m.json";
import { fonts, theme } from "../theme";
import type { SceneProps } from "../types";
import { outFade, pop, prog } from "./anim";

type Place = { name: string; lon: number; lat: number };
const countries = feature(world as any, (world as any).objects.countries) as any;
const HIGHLIGHT = new Set(["032", "724"]); // Argentina, Spain (ISO numeric)

/** Animated great-circle journey between two places with a distance counter. */
export const FlightMap: React.FC<SceneProps<{ from: Place; to: Place; year: string }>> = ({ props, accent, durationInFrames }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const A: [number, number] = [props.from.lon, props.from.lat];
  const B: [number, number] = [props.to.lon, props.to.lat];
  const proj = geoNaturalEarth1().fitExtent([[80, 60], [width - 80, height - 60]],
    { type: "MultiPoint", coordinates: [[-90, -50], [45, 58]] } as any);
  const path = geoPath(proj);
  const interp = geoInterpolate(A, B);
  const t = prog(f, durationInFrames * 0.3, durationInFrames * 0.45);
  const arc = { type: "LineString", coordinates: Array.from({ length: 80 }, (_, i) => interp((i / 79) * t)) };
  const km = Math.round(geoDistance(A, B) * 6371);
  const [ax, ay] = proj(A)!; const [bx, by] = proj(B)!;
  const [px, py] = proj(interp(t))!;
  const zoom = 1 + prog(f, 0, durationInFrames) * 0.08;

  const Pin = ({ x, y, label, s, align }: { x: number; y: number; label: string; s: number; align: "l" | "r" }) => (
    <g transform={`translate(${x},${y})`} opacity={s}>
      <circle r={30 * s} fill={accent} opacity={0.18} />
      <circle r={9} fill={theme.gold} stroke={theme.bg} strokeWidth={3} />
      <text x={align === "r" ? 22 : -22} y={10} textAnchor={align === "r" ? "start" : "end"}
        style={{ fontFamily: fonts.display, fontSize: 44, fontWeight: 700, fill: theme.text, textTransform: "uppercase" }}>{label}</text>
    </g>
  );

  return (
    <AbsoluteFill style={{ opacity: outFade(f, durationInFrames) }}>
      <svg width={width} height={height} style={{ transform: `scale(${zoom})`, transformOrigin: `${(ax + bx) / 2}px ${(ay + by) / 2}px` }}>
        <path d={path(geoGraticule10()) ?? ""} fill="none" stroke={theme.line} strokeWidth={1} opacity={0.5} />
        {countries.features.map((c: any, i: number) => (
          <path key={i} d={path(c) ?? ""} fill={HIGHLIGHT.has(c.id) ? `${accent}55` : "#18222e"}
            stroke={HIGHLIGHT.has(c.id) ? accent : "#26364a"} strokeWidth={HIGHLIGHT.has(c.id) ? 2 : 0.8} />
        ))}
        <path d={path(arc as any) ?? ""} fill="none" stroke={theme.gold} strokeWidth={5} strokeDasharray="14 10" strokeLinecap="round" />
        {t > 0 && t < 1 && <circle cx={px} cy={py} r={11} fill={theme.text} />}
        <Pin x={ax} y={ay} label={props.from.name} s={pop(f, 10)} align="r" />
        <Pin x={bx} y={by} label={props.to.name} s={pop(f, durationInFrames * 0.72)} align="l" />
      </svg>
      <div style={{ position: "absolute", left: 120, top: 100, fontFamily: fonts.body, color: theme.muted, fontSize: 28, letterSpacing: 6 }}>
        THE JOURNEY · {props.year}
        <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 96, color: theme.text, letterSpacing: 0 }}>
          {Math.round(km * t).toLocaleString("en-US")} <span style={{ fontSize: 48, color: theme.gold }}>KM</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
