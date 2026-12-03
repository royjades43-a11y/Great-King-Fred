import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { geoDistance, geoInterpolate, geoNaturalEarth1, geoPath, geoGraticule10 } from "d3-geo";
import { feature } from "topojson-client";
import world from "world-atlas/countries-110m.json";
import { fonts, theme } from "../theme";
import type { SceneProps } from "../types";
import { outFade, pop, prog } from "./anim";
import { Sfx } from "./Sfx";

type Place = { name: string; lon: number; lat: number };
type Reject = { label: string; reason: string; cue: string };
const countries = feature(world as any, (world as any).objects.countries) as any;
const HIGHLIGHT = new Set(["032", "724"]); // Argentina, Spain (ISO numeric)

/** Rejection cards over Argentina, then a plane flies the great-circle route to the destination. */
export const FlightMap: React.FC<SceneProps<{ from: Place; to: Place; year: string; rejects?: Reject[]; cues?: { depart: string; arrive: string } }>> =
({ props, accent, durationInFrames, cue }) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const A: [number, number] = [props.from.lon, props.from.lat];
  const B: [number, number] = [props.to.lon, props.to.lat];
  const tDep = props.cues ? cue(props.cues.depart, 0.6) : durationInFrames * 0.3;
  const tArr = props.cues ? cue(props.cues.arrive, 0.85) + 6 : durationInFrames * 0.75;
  // camera: start zoomed on Argentina, pull out to the whole Atlantic as the plane leaves
  const pull = prog(f, tDep - 20, 30);
  const proj = geoNaturalEarth1().fitExtent([[80, 60], [width - 80, height - 60]],
    { type: "MultiPoint", coordinates: [[-90, -50], [45, 58]] } as any);
  const path = geoPath(proj);
  const interp = geoInterpolate(A, B);
  const t = prog(f, tDep, tArr - tDep);
  const arc = { type: "LineString", coordinates: Array.from({ length: 80 }, (_, i) => interp((i / 79) * t)) };
  const km = Math.round(geoDistance(A, B) * 6371);
  const [ax, ay] = proj(A)!; const [bx, by] = proj(B)!;
  const [px, py] = proj(interp(Math.max(t, 0.001)))!;
  const [qx, qy] = proj(interp(Math.min(1, t + 0.01)))!;
  const heading = (Math.atan2(qy - py, qx - px) * 180) / Math.PI;
  const zoom = 2.1 - 1.1 * pull;
  const ox = ax + ((ax + bx) / 2 - ax) * pull, oy = ay + ((ay + by) / 2 - ay) * pull;

  const Pin = ({ x, y, label, s, align }: { x: number; y: number; label: string; s: number; align: "l" | "r" }) => (
    <g transform={`translate(${x},${y}) scale(${1 / zoom})`} opacity={s}>
      <circle r={30 * s} fill={accent} opacity={0.18} />
      <circle r={9} fill={theme.gold} stroke={theme.bg} strokeWidth={3} />
      <text x={align === "r" ? 22 : -22} y={10} textAnchor={align === "r" ? "start" : "end"}
        style={{ fontFamily: fonts.display, fontSize: 44, fontWeight: 700, fill: theme.text, textTransform: "uppercase" }}>{label}</text>
    </g>
  );

  return (
    <AbsoluteFill style={{ opacity: outFade(f, durationInFrames) }}>
      <Sfx at={tDep} src="whoosh" volume={0.6} />
      <Sfx at={tArr - 4} src="stamp" volume={0.5} />
      <svg width={width} height={height}>
        <g transform={`translate(${width / 2},${height / 2}) scale(${zoom}) translate(${-ox},${-oy})`}>
          <path d={path(geoGraticule10()) ?? ""} fill="none" stroke={theme.line} strokeWidth={1 / zoom} opacity={0.5} />
          {countries.features.map((c: any, i: number) => (
            <path key={i} d={path(c) ?? ""} fill={HIGHLIGHT.has(c.id) ? `${accent}55` : "#18222e"}
              stroke={HIGHLIGHT.has(c.id) ? accent : "#26364a"} strokeWidth={(HIGHLIGHT.has(c.id) ? 2 : 0.8) / zoom} />
          ))}
          <path d={path(arc as any) ?? ""} fill="none" stroke={theme.gold} strokeWidth={5 / zoom} strokeDasharray={`${14 / zoom} ${10 / zoom}`} strokeLinecap="round" />
          <Pin x={ax} y={ay} label={props.from.name} s={pop(f, 6)} align="r" />
          <Pin x={bx} y={by} label={props.to.name} s={pop(f, tArr - 4)} align="l" />
          {t > 0 && t < 1 && (
            <g transform={`translate(${px},${py}) rotate(${heading}) scale(${1.4 / zoom})`}>
              {/* simple top-down plane */}
              <path d="M22,0 L-14,-4 L-18,-18 L-24,-18 L-20,-3 L-26,-2 L-30,-9 L-34,-9 L-31,0 L-34,9 L-30,9 L-26,2 L-20,3 L-24,18 L-18,18 L-14,4 Z"
                fill={theme.text} stroke={theme.bg} strokeWidth={1.5} />
            </g>
          )}
        </g>
      </svg>
      {(props.rejects ?? []).map((r, i) => {
        const at = cue(r.cue, 0.1 + i * 0.25), p = pop(f, at), strike = prog(f, at + 10, 10);
        const gone = 1 - prog(f, tDep - 25, 15);
        return (
          <div key={i} style={{
            position: "absolute", left: width * 0.55, top: 260 + i * 170, width: 600, padding: "22px 30px", background: theme.panel,
            borderLeft: `6px solid ${theme.stamp}`, opacity: p * gone, transform: `translateX(${(1 - p) * 80}px)`,
            boxShadow: "0 20px 40px rgba(0,0,0,.5)",
          }}>
            <Sfx at={at + 10} src="stamp" volume={0.6} />
            <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 44, color: theme.text, textTransform: "uppercase", position: "relative", display: "inline-block" }}>
              {r.label}
              <div style={{ position: "absolute", left: 0, top: "52%", height: 6, width: `${strike * 100}%`, background: theme.stamp }} />
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 26, color: theme.muted, marginTop: 6 }}>{r.reason}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 120, top: 100, fontFamily: fonts.body, color: theme.muted, fontSize: 28, letterSpacing: 6, opacity: pull }}>
        THE JOURNEY · {props.year}
        <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 96, color: theme.text, letterSpacing: 0 }}>
          {Math.round(km * t).toLocaleString("en-US")} <span style={{ fontSize: 48, color: theme.gold }}>KM</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
