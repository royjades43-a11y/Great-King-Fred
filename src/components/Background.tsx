import { AbsoluteFill, useCurrentFrame } from "remotion";
import { theme } from "../theme";

/** Dark dossier backdrop: accent glow, faint grid, animated film grain, vignette. */
export const Background: React.FC<{ accent: string }> = ({ accent }) => {
  const f = useCurrentFrame();
  const drift = Math.sin(f / 90) * 4;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{
        background: `radial-gradient(ellipse at ${30 + drift}% 20%, ${accent}22 0%, transparent 55%),
                     radial-gradient(ellipse at 80% 90%, ${theme.gold}10 0%, transparent 50%), ${theme.bg}`,
      }} />
      <AbsoluteFill style={{
        backgroundImage: `linear-gradient(${theme.line}55 1px, transparent 1px), linear-gradient(90deg, ${theme.line}55 1px, transparent 1px)`,
        backgroundSize: "80px 80px", opacity: 0.35,
        maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
      }} />
      <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "screen" }}>
        <svg width="100%" height="100%">
          <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 12} /></filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.65) 100%)" }} />
    </AbsoluteFill>
  );
};
