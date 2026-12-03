import { useCurrentFrame } from "remotion";
import { fonts, theme } from "../theme";
import { pop, prog } from "./anim";

export type News = { outlet: string; date: string; headline: string; highlight?: string };

/**
 * A REBUILT headline card (our own typography, cite the outlet + date) instead of a
 * screenshot. Highlighter sweeps across the key phrase.
 */
export const NewsCard: React.FC<{ news: News; start: number; width?: number }> = ({ news, start, width = 900 }) => {
  const f = useCurrentFrame();
  const p = pop(f, start);
  const hl = prog(f, start + 14, 18);
  const [pre, post] = news.highlight ? news.headline.split(news.highlight) : [news.headline, ""];
  return (
    <div style={{
      width, background: "#FBFAF7", color: theme.ink, padding: "34px 44px 40px", boxShadow: "0 40px 90px rgba(0,0,0,0.55)",
      transform: `translateX(${(1 - p) * 140}px) rotate(${(1 - p) * 4 + 1.5}deg)`, opacity: p,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", borderBottom: `2px solid ${theme.ink}`, paddingBottom: 12,
        fontFamily: fonts.body, fontSize: 22, letterSpacing: 3, fontWeight: 600 }}>
        <span>{news.outlet}</span><span style={{ color: "#6b7280", fontWeight: 400, letterSpacing: 0 }}>{news.date}</span>
      </div>
      <div style={{ fontFamily: fonts.serif, fontWeight: 700, fontSize: 58, lineHeight: 1.15, marginTop: 22 }}>
        {pre}
        {news.highlight && (
          <span style={{
            backgroundImage: `linear-gradient(${theme.gold}, ${theme.gold})`, backgroundRepeat: "no-repeat",
            backgroundSize: `${hl * 100}% 45%`, backgroundPosition: "0 85%",
          }}>{news.highlight}</span>
        )}
        {post}
      </div>
    </div>
  );
};
