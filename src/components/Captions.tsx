import { useCurrentFrame } from "remotion";
import { FPS, fonts, theme } from "../theme";

/**
 * Word-by-word captions. Placeholder timing spreads words by character length;
 * swap in Whisper word timestamps once real recordings exist.
 */
export const Captions: React.FC<{ text: string; seconds: number; vertical?: boolean }> = ({ text, seconds, vertical }) => {
  const f = useCurrentFrame();
  const words = text.split(/\s+/);
  const weights = words.map((w) => w.length + 2 + (/[.,!?]$/.test(w) ? 4 : 0));
  const total = weights.reduce((a, b) => a + b, 0);
  let acc = 0;
  const starts = weights.map((w) => { const s = (acc / total) * seconds * FPS; acc += w; return s; });
  const t = f;
  let cur = starts.findIndex((s, i) => t >= s && (i === starts.length - 1 || t < starts[i + 1]));
  if (cur < 0 || t > seconds * FPS + 8) return null;
  const CH = 5;
  const chunk = Math.floor(cur / CH) * CH;
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, bottom: vertical ? 360 : 70, display: "flex", justifyContent: "center",
    }}>
      <div style={{
        fontFamily: fonts.body, fontWeight: 600, fontSize: vertical ? 54 : 40, color: theme.text,
        background: "rgba(8,11,15,0.72)", padding: "12px 26px", borderRadius: 10, maxWidth: "80%", textAlign: "center",
      }}>
        {words.slice(chunk, chunk + CH).map((w, i) => (
          <span key={i} style={{ color: chunk + i === cur ? theme.gold : theme.text, opacity: chunk + i <= cur ? 1 : 0.45 }}>
            {w}{" "}
          </span>
        ))}
      </div>
    </div>
  );
};
