import { Easing, interpolate, spring } from "remotion";
import { FPS } from "../theme";

export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const prog = (f: number, start: number, len: number) =>
  interpolate(f, [start, start + len], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
export const pop = (f: number, start: number) =>
  spring({ frame: f - start, fps: FPS, config: { damping: 14, stiffness: 140, mass: 0.7 } });
/** fade the whole scene out over its last n frames */
export const outFade = (f: number, dur: number, n = 10) =>
  interpolate(f, [dur - n, dur], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
