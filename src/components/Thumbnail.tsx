import { AbsoluteFill } from "remotion";
import { Background } from "./Background";
import { fonts, theme } from "../theme";

/** Thumbnail draft: one huge claim, one prop, high contrast. Add a cut-out photo in the empty right-hand area. */
export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{ background: theme.bg }}>
    <Background accent="#75AADB" />
    <div style={{ position: "absolute", left: 60, top: 70, fontFamily: fonts.display, fontWeight: 700, textTransform: "uppercase", lineHeight: 0.95 }}>
      <div style={{ fontSize: 120, color: theme.text }}>"Too</div>
      <div style={{ fontSize: 170, color: theme.gold }}>Small"</div>
      <div style={{ fontSize: 56, color: "#75AADB", marginTop: 20 }}>signed on a napkin</div>
    </div>
    <div style={{ position: "absolute", right: 70, top: 120, width: 420, height: 420, background: theme.paper, transform: "rotate(8deg)",
      boxShadow: "0 30px 60px rgba(0,0,0,.6)", padding: 50, fontFamily: fonts.hand, fontSize: 64, color: theme.ink, lineHeight: 1.15 }}>
      Barcelona<br />14·12·2000<br />Lionel Messi
      <div style={{ position: "absolute", right: 30, bottom: 40, border: `5px solid ${theme.stamp}`, color: theme.stamp, fontFamily: fonts.display,
        fontSize: 40, padding: "2px 16px", transform: "rotate(-14deg)" }}>SIGNED</div>
    </div>
  </AbsoluteFill>
);
