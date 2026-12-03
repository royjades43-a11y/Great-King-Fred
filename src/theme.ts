import { loadFont as oswald } from "@remotion/google-fonts/Oswald";
import { loadFont as playfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as inter } from "@remotion/google-fonts/Inter";
import { loadFont as caveat } from "@remotion/google-fonts/Caveat";

export const fonts = {
  display: oswald("normal", { weights: ["500", "700"] }).fontFamily, // headlines, numbers
  serif: playfair("normal", { weights: ["700"] }).fontFamily,       // chapter titles, quotes
  body: inter("normal", { weights: ["400", "600"] }).fontFamily,     // labels, captions
  hand: caveat("normal", { weights: ["600"] }).fontFamily,           // napkin / handwriting
};

// "Dossier" theme. `accent` is per-story (Messi = Argentina sky blue).
export const theme = {
  bg: "#0b0f14",
  panel: "#121922",
  line: "#223042",
  text: "#F4F1EA",
  muted: "#8C97A5",
  gold: "#F2C14E",      // text highlight / emphasis
  paper: "#EFE8D8",
  ink: "#1c2430",
  stamp: "#B3261E",
  chartBar: "#4A7FB5",  // validated vs bg (dataviz validator)
  chartHi: "#C8902A",
};

export const FPS = 30;
