// Story 8 Part 4 ("सौदा") — Full-Screen 16:9 (1920x1080) Widescreen Adaptation.
import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { K, Shot, SoundDesign, tl } from '../../s8p4/Part4';
import { s8YtEase, s8YtProg, YtS8Pill, YtS8Shell } from './shell';

const focusAt = (t: number): number => {
  if (t < K.haath) return 1260;
  if (t < K.kadi) return 1220 - s8YtEase(s8YtProg(t, K.haath, K.js1 + 0.8)) * 165;
  if (t < K.js2) return 850;
  if (t < K.rapid + 1.2) return 540;
  if (t < K.aag) return 1400;
  if (t < K.ek) return 1140;
  return 1245 + s8YtEase(s8YtProg(t, K.ek, K.js3 + 0.5)) * 20;
};

export const YtS8Part4: React.FC<{
  silent?: boolean;
  slice?: { from: number; to: number; fadeIn?: number; fadeOut?: number } | null;
}> = ({ silent = false, slice = null }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const hit1 = t >= K.js1 && t < K.js1 + 0.45;
  const hit2 = t >= K.js2 && t < K.js2 + 0.45;
  const hit3 = t >= K.js3 && t < K.js3 + 0.45;
  const shake = hit1 || hit2 || hit3 ? 28 : t >= K.rapid && t < K.aag ? 8 : 2.5;
  const camPush =
    t >= K.haath && t < K.kadi
      ? s8YtProg(t, K.haath, K.js1)
      : t >= K.photo && t < K.js2
        ? s8YtProg(t, K.photo, K.js2)
        : t >= K.ek
          ? s8YtProg(t, K.ek, K.js3 + 0.4)
          : 0.35 + 0.25 * Math.sin(t * 0.45);

  const nailBadge =
    t >= K.unnees
      ? '🔴 नाख़ून: 19/20 (सिर्फ़ 1 बाक़ी!)'
      : t >= K.rapid
        ? `🔴 नाख़ून: ${Math.min(19, 12 + Math.floor(s8YtProg(t, K.rapid, K.unnees) * 7))}/20`
        : '🔴 नाख़ून: 11/20';

  return (
    <YtS8Shell
      t={t}
      tl={tl}
      focus={focusAt(t)}
      camProgress={camPush}
      zoom={[1.05, 1.15]}
      shake={shake}
      flicker={t < K.black ? 0.045 : 0}
      shot={<Shot t={t} />}
      overlays={t >= K.rules && t < K.black ? <YtS8Pill label={nailBadge} red size={32} /> : null}
      flashes={[
        { at: K.js1, color: '#ff2020', peak: 0.32, dur: 0.2 },
        { at: K.js2, color: '#ffffff', peak: 0.4, dur: 0.18 },
        { at: K.js3, color: '#ff2020', peak: 0.4, dur: 0.22 },
      ]}
      showCaptions={t >= K.rules && t < K.black}
      hidden={['s8p4-hook']}
      sound={<SoundDesign />}
      silent={silent}
      slice={slice}
    />
  );
};

