import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fonts, theme } from "../theme";
import type { SceneProps } from "../types";
import { outFade, pop, prog } from "./anim";
import { Sfx } from "./Sfx";

/**
 * Stylised RECREATION of a document (never pass it off as the original).
 * Handwriting reveals line by line, then a date stamp lands.
 */
export const NapkinCard: React.FC<SceneProps<{ date: string; place: string; who: string; cues?: { write: string; stamp: string } }>> = ({ props, durationInFrames, vertical, cue }) => {
  const f = useCurrentFrame();
  const enter = pop(f, 0);
  const lines = [`${props.place}, ${props.date}`, "A promise to sign", "Lionel Messi.", "— on a napkin."];
  const tW = props.cues ? cue(props.cues.write, 0.5) : durationInFrames * 0.3;
  const tS = props.cues ? cue(props.cues.stamp, 0.8) : durationInFrames * 0.62;
  // line 0 (date) writes immediately; the promise writes on "made"; the last line on "napkin"
  const lineAt = [12, tW, tW + 22, tS - 6];
  const LEN = 26;
  const stamp = pop(f, tS + 18);
  const active = lineAt.findLastIndex((a) => f >= a && f < a + LEN);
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
        {lineAt.map((a, i) => <Sfx key={i} at={a} src="pen" volume={0.5} />)}
        <Sfx at={tS + 18} src="stamp" />
        <div style={{ position: "absolute", left: 80, right: 60, top: 110 }}>
          {lines.map((l, i) => {
            const p = prog(f, lineAt[i], LEN);
            return (
              <div key={i} style={{
                fontFamily: fonts.hand, fontWeight: 600, fontSize: i === 2 ? 110 : 66, color: theme.ink, lineHeight: 1.25,
                clipPath: `inset(-20px ${100 - p * 100}% -20px 0)`,
              }}>{l}</div>
            );
          })}
        </div>
        {active >= 0 && (
          <div style={{
            position: "absolute", left: 80 + 560 * prog(f, lineAt[active], LEN), top: 110 + [0, 83, 166, 304][active] - 120,
            width: 26, height: 200, transform: `rotate(28deg) translateY(${Math.sin(f * 1.7) * 4}px)`, transformOrigin: "bottom center",
            background: "linear-gradient(#222 0 70%, #c9a24a 70% 88%, #333 88%)", borderRadius: "6px 6px 2px 2px", boxShadow: "6px 10px 14px rgba(0,0,0,.35)",
            clipPath: "polygon(0 0,100% 0,100% 88%,50% 100%,0 88%)",
          }} />
        )}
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
