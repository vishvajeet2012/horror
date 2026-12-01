export type Caption = { text: string; start: number; end: number };
export type Seg = {
  id: string; voice: string; fx: string; scene: string; file: string;
  start: number; end: number; fileDuration: number; captions: Caption[]; overlay?: boolean; mouth?: number[];
};
export type SceneRange = { id: string; start: number; end: number };
export type TimelineData = {
  fps: number; duration: number; durationInFrames: number; segments: Seg[]; scenes: SceneRange[];
};

export const makeTimeline = (data: TimelineData) => {
  const seg = (id: string) => {
    const s = data.segments.find((x) => x.id === id);
    if (!s) throw new Error(`Unknown segment ${id}`);
    return s;
  };
  const scene = (id: string) => {
    const s = data.scenes.find((x) => x.id === id);
    if (!s) throw new Error(`Unknown scene ${id}`);
    return s;
  };
  // Start time of the caption chunk that contains `word` inside line `id`.
  const word = (id: string, w: string) => {
    const c = seg(id).captions.find((x) => x.text.includes(w));
    if (!c) throw new Error(`"${w}" not found in ${id}`);
    return c.start;
  };
  // Lip-sync (timelines built with "lipsync"): how open `voice`'s mouth is at time t, 0 when they're silent.
  const mouth = (voice: string, t: number) => {
    for (const s of data.segments) {
      if (s.voice !== voice || !s.mouth || t < s.start || t >= s.end) continue;
      return s.mouth[Math.min(s.mouth.length - 1, Math.floor((t - s.start) * data.fps))] ?? 0;
    }
    return 0;
  };
  return { ...data, seg, scene, word, mouth };
};
export type Timeline = ReturnType<typeof makeTimeline>;
