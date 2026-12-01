// Story 8 Part 1 ("पहला नाख़ून") — Full-Screen 16:9 (1920x1080) Widescreen Adaptation.
import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { K, Shot, SoundDesign, tl } from '../../s8p1/Part1';
import { s8WordAt } from '../../lib/s8-ui';
import { clamp, s8YtEase, s8YtProg, YtS8Hook, YtS8Pill, YtS8Shell } from './shell';

const s = tl.seg;
const popAt = s8WordAt(tl, 's8p1-hook', 'पूरे', K.hook + 3.4);

const focusAt = (t: number): number => {
  if (t < K.title) return 1210 + s8YtEase(s8YtProg(t, 0, K.title)) * 125;
  if (t < K.sweep) return 1080 + s8YtEase(s8YtProg(t, K.gaon, K.sweep)) * 90;
  if (t < K.naniNails) return 1180 + s8YtEase(s8YtProg(t, K.sweep, K.naniNails)) * 75;
  if (t < K.ekbaje) return 1270;
  if (t < K.cuts) return 1320;
  if (t < K.js1prep) return 1265;
  if (t < K.phone) return 1020 + s8YtEase(s8YtProg(t, K.js1prep, K.ek + 0.6)) * 125;
  if (t < K.maa) return 1040;
  if (t < K.kaagaz) return 1280;
  if (t < K.js2) return 1150;
  if (t < K.mutthi) return 960 + s8YtEase(s8YtProg(t, K.js2, K.mutthi)) * 310;
  if (t < K.line) return 1260;
  if (t < K.hilaai + 3.8) return 1240 + s8YtEase(s8YtProg(t, K.line, K.hilaai + 2.2)) * 155;
  if (t < K.js3 - 0.3) return 1250;
  return 1120 - s8YtEase(s8YtProg(t, K.js3 - 0.3, K.js3 + 0.65)) * 260;
};

export const YtS8Part1: React.FC<{
  silent?: boolean;
  slice?: { from: number; to: number; fadeIn?: number; fadeOut?: number } | null;
}> = ({ silent = false, slice = null }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const hit1 = t >= K.js1 && t < K.js1 + 0.45;
  const hit2 = t >= K.js2 && t < K.js2 + 0.45;
  const hit3 = t >= K.js3 && t < K.js3 + 0.45;
  const shake = hit1 || hit2 || hit3 ? 28 : t >= K.ekbaje && t < K.js1 ? 3.5 : 2;
  const camPush =
    t < K.title
      ? s8YtProg(t, 0, K.title)
      : t >= K.ekbaje && t < K.js1
        ? s8YtProg(t, K.ekbaje, K.js1 + 0.5)
        : t >= K.kaagaz && t < K.js2 + 0.6
          ? s8YtProg(t, K.kaagaz, K.js2 + 0.3)
          : t >= K.badli && t < K.black
            ? s8YtProg(t, K.badli, K.js3 + 0.6)
            : 0.35 + 0.25 * Math.sin(t * 0.45);

  const counterLabel =
    t >= K.hilaai
      ? '🔴 नाख़ून: 1/20'
      : t >= K.nau
        ? 'कटे: 9/10 (?)'
        : t >= K.cuts
          ? `कटे: ${Math.min(10, 1 + Math.floor(s8YtProg(t, K.cuts, K.nau) * 10))}/10`
          : undefined;

  const hk = t < K.title ? interpolate(t, [K.hookEnd + 0.05, K.hookEnd + 0.25], [1, 0], clamp) : 0;
  const hkRed = interpolate(t, [popAt - 0.05, popAt + 0.14], [0, 1], clamp);

  return (
    <YtS8Shell
      t={t}
      tl={tl}
      focus={focusAt(t)}
      camProgress={camPush}
      zoom={[1.05, 1.13]}
      shake={shake}
      flicker={t >= K.title && t < K.black ? 0.045 : 0}
      shot={<Shot t={t} />}
      overlays={
        <>
          {hk > 0 && (
            <YtS8Hook
              opacity={hk}
              redOpacity={hk * hkRed}
              redScale={1.16 - 0.16 * hkRed}
              line1="आज रात… नाख़ून मत काटना।"
              line2Red="सारे पूरे हैं ना?"
              top={160}
            />
          )}
          {counterLabel && t >= K.titleEnd && t < K.black && (
            <YtS8Pill label={counterLabel} red={t >= K.nau} />
          )}
        </>
      }
      flashes={[
        { at: K.js1, color: '#ff2020', peak: 0.32, dur: 0.22 },
        { at: K.js2, color: '#ffffff', peak: 0.38, dur: 0.18 },
        { at: K.js3, color: '#ff2020', peak: 0.42, dur: 0.25 },
      ]}
      showCaptions={t < K.black && !(t >= K.title && t < K.titleEnd)}
      hidden={['s8p1-hook']}
      sound={<SoundDesign />}
      silent={silent}
      slice={slice}
    />
  );
};

