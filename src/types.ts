export type Word = { w: string; s: number; e: number };
export type Segment = {
  id: string; scene: string; text: string; props: any; silent?: boolean;
  audio: string | null; voice: "ai" | "recorded" | "silent"; duration: number; words: Word[];
};
export type StoryData = { id: string; title: string; accent: string; segments: Segment[] };
/** cue("napkin") → scene-local frame where that word is spoken (nth occurrence), else fallback fraction of the scene */
export type Cue = (word: string, fallbackFrac?: number, nth?: number) => number;
export type SceneProps<P = any> = { props: P; accent: string; durationInFrames: number; vertical?: boolean; cue: Cue };
