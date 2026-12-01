// Story 8 Part 2 ("काली उँगली") — Full-Screen 16:9 (1920x1080) Widescreen Adaptation.
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { K, Shot, SoundDesign, tl } from '../../s8p2/Part2';
import { s8YtEase, s8YtProg, YtS8Pill, YtS8Shell } from './shell';

const s = tl.seg;

const focusAt = (t: number): number => {
  if (t < K.burn) return 1210;
  if (t < K.maaBand) return 1170 - s8YtEase(s8YtProg(t, K.burn, K.js1)) * 45;
  if (t < K.kundi) return 1240 + s8YtEase(s8YtProg(t, K.maaBand, K.kundi)) * 90;
  if (t < K.baandh) return 1290 - s8YtEase(s8YtProg(t, K.kundi, K.baandh)) * 960;
  if (t < K.snips) return 330 + s8YtEase(s8YtProg(t, K.baandh, K.sleep)) * 1050;
  if (t < K.neend) return 1420;
  if (t < K.chaar + 2.4) return 295 + s8YtEase(s8YtProg(t, K.js2 - 0.15, K.chaar + 0.6)) * 60;
  if (t < K.raakh) return 1250 - s8YtEase(s8YtProg(t, K.darwaza, s('s8p2-darwaza').start + 1.8)) * 210;
  return 1180 + s8YtEase(s8YtProg(t, K.raakh, K.js3 + 0.5)) * 165;
};

export const YtS8Part2: React.FC<{
  silent?: boolean;
  slice?: { from: number; to: number; fadeIn?: number; fadeOut?: number } | null;
}> = ({ silent = false, slice = null }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const hit1 = t >= K.js1 && t < K.js1 + 0.45;
  const hit2 = t >= K.js2 && t < K.js2 + 0.45;
  const hit3 = t >= K.js3 && t < K.js3 + 0.45;
  const shake = hit1 || hit2 || hit3 ? 28 : 2.5;
  const camPush =
    t >= K.burn && t < K.maaBand
      ? s8YtProg(t, K.burn, K.js1)
      : t >= K.kundi && t < K.darwaza
        ? s8YtProg(t, K.kundi, K.js2)
        : t >= K.raakh
          ? s8YtProg(t, K.raakh, K.js3 + 0.8)
          : 0.3 + 0.2 * Math.sin(t * 0.45);

  const inSepia = t >= K.sepia && t < K.haq;
  const nailBadge = t >= K.js3 ? '🔴 नाख़ून: 5/20' : t >= K.chaar ? '🔴 नाख़ून: 4/20' : 'नाख़ून: 1/20';

  return (
    <YtS8Shell
      t={t}
      tl={tl}
      focus={focusAt(t)}
      camProgress={camPush}
      zoom={[1.05, 1.13]}
      shake={shake}
      flicker={t < K.black ? 0.045 : 0}
      grade={
        inSepia
          ? 'sepia(0.55) brightness(0.66) saturate(0.65) contrast(1.08)'
          : 'brightness(1.16) contrast(1.06)'
      }
      shot={<Shot t={t} />}
      overlays={
        t >= K.sepia && t < K.black ? <YtS8Pill label={nailBadge} red={t >= K.chaar} /> : null
      }
      flashes={[
        { at: K.js1, color: '#3b8fff', peak: 0.42, dur: 0.22 },
        { at: K.js2, color: '#ff2020', peak: 0.38, dur: 0.2 },
        { at: K.js3, color: '#ff2020', peak: 0.4, dur: 0.22 },
      ]}
      showCaptions={t >= K.sepia && t < K.black}
      hidden={['s8p2-hook']}
      sound={<SoundDesign />}
      silent={silent}
      slice={slice}
    />
  );
};

