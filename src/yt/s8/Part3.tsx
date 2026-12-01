// Story 8 Part 3 ("पोटली") — Full-Screen 16:9 (1920x1080) Widescreen Adaptation.
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { K, Shot, SoundDesign, tl } from '../../s8p3/Part3';
import { s8YtEase, s8YtProg, YtS8Pill, YtS8Shell } from './shell';

const s = tl.seg;

const focusAt = (t: number): number => {
  if (t < K.seedhi) return 400;
  if (t < K.js1) return 1220 - s8YtEase(s8YtProg(t, K.seedhi, K.js1)) * 580;
  if (t < K.phenk) return 540 + s8YtEase(s8YtProg(t, K.js1, K.deewar)) * 280;
  if (t < K.phir) return 960 + s8YtEase(s8YtProg(t, K.js2, K.blindCount + 1.5)) * 280;
  if (t < K.le) return 380 + s8YtEase(s8YtProg(t, K.phir, K.khaali)) * 910;
  return 1260 - s8YtEase(s8YtProg(t, K.le, K.js3 + 1.2)) * 410;
};

export const YtS8Part3: React.FC<{
  silent?: boolean;
  slice?: { from: number; to: number; fadeIn?: number; fadeOut?: number } | null;
}> = ({ silent = false, slice = null }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const hit1 = t >= K.js1 && t < K.js1 + 0.45;
  const hit2 = t >= K.js2 && t < K.js2 + 0.45;
  const hit3 = t >= K.js3 && t < K.js3 + 0.45;
  const shake = hit1 || hit2 || hit3 ? 30 : t >= K.blindCount && t < K.phir ? 7 : 2.5;
  const camPush =
    t >= K.seedhi && t < K.js1
      ? s8YtProg(t, K.seedhi, K.js1)
      : t >= K.phenk && t < K.phir
        ? s8YtProg(t, K.phenk, K.phir)
        : t >= K.le
          ? s8YtProg(t, K.le, K.js3 + 1.2)
          : 0.3 + 0.2 * Math.sin(t * 0.45);

  const nailCount =
    t >= K.phir
      ? '🔴 नाख़ून: 11/20'
      : t >= K.blindCount
        ? `🔴 नाख़ून: ${Math.min(11, 6 + Math.floor(s8YtProg(t, K.blindCount, K.phir) * 6))}/20`
        : 'नाख़ून: 5/20';

  return (
    <YtS8Shell
      t={t}
      tl={tl}
      focus={focusAt(t)}
      camProgress={camPush}
      zoom={[1.05, 1.13]}
      shake={shake}
      flicker={t < K.black ? 0.045 : 0}
      shot={<Shot t={t} />}
      overlays={t >= K.nani && t < K.black ? <YtS8Pill label={nailCount} red={t >= K.blindCount} /> : null}
      flashes={[
        { at: K.js1, color: '#ff2020', peak: 0.34, dur: 0.2 },
        { at: K.js2, color: '#ffffff', peak: 0.36, dur: 0.18 },
        { at: K.js3, color: '#ff2020', peak: 0.42, dur: 0.24 },
      ]}
      showCaptions={t >= K.nani && t < K.black && !(t >= K.js2 && t < s('s8p3-ginti').start - 0.3)}
      hidden={['s8p3-hook']}
      sound={<SoundDesign />}
      silent={silent}
      slice={slice}
    />
  );
};

