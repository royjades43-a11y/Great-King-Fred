export type Segment = {
  id: string; scene: string; text: string; props: any;
  audio: string; voice: "ai" | "recorded"; duration: number;
};
export type StoryData = { id: string; title: string; accent: string; segments: Segment[] };
export type SceneProps<P = any> = { props: P; accent: string; durationInFrames: number; vertical?: boolean };
