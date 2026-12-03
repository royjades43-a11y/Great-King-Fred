import { useCurrentFrame } from "remotion";
import { FPS, fonts, theme } from "../theme";
import type { Word } from "../types";

/** Word-synced captions (timings from Whisper, aligned to the script text). */
export const Captions: React.FC<{ words: Word[]; vertical?: boolean }> = ({ words, vertical }) => {
  const t = useCurrentFrame() / FPS;
  if (!words.length || t > words[words.length - 1].e + 0.3) return null;
  let cur = words.findIndex((w, i) => t >= w.s && (i === words.length - 1 || t < words[i + 1].s));
  if (cur < 0) cur = 0;
  // chunk at sentence ends or every 5 words
  const chunks: number[][] = []; let c: number[] = [];
  words.forEach((w, i) => { c.push(i); if (c.length === 5 || /[.!?]$/.test(w.w)) { chunks.push(c); c = []; } });
  if (c.length) chunks.push(c);
  const chunk = chunks.find((ch) => ch.includes(cur))!;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: vertical ? 360 : 70, display: "flex", justifyContent: "center" }}>
      <div style={{
        fontFamily: fonts.body, fontWeight: 600, fontSize: vertical ? 54 : 40, color: theme.text,
        background: "rgba(8,11,15,0.72)", padding: "12px 26px", borderRadius: 10, maxWidth: "80%", textAlign: "center",
      }}>
        {chunk.map((i) => (
          <span key={i} style={{ color: i === cur ? theme.gold : theme.text, opacity: i <= cur ? 1 : 0.45 }}>{words[i].w} </span>
        ))}
      </div>
    </div>
  );
};
