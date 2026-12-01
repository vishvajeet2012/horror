// Story 8 Part 5 ("बीसवाँ नाख़ून" — Chapter 1 Finale) — Full-Screen 16:9 (1920x1080) Widescreen Adaptation.
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT } from '../../lib/fonts';
import { K, Shot, SoundDesign, tl } from '../../s8p5/Part5';
import { clamp, S8_YT_RED_GLOW, s8YtEase, s8YtProg, YtS8Pill, YtS8Shell, ytS8Text } from './shell';

const focusAt = (t: number): number => {
  if (t < K.js1) return 1240;
  if (t < K.maaLe) return 855 + s8YtEase(s8YtProg(t, K.js1, K.maaLe)) * 185;
  if (t < K.twist) return 1240;
  if (t < K.kyun) return 960;
  if (t < K.js3) return 1170 + s8YtEase(s8YtProg(t, K.kyun, K.potliFire + 2.2)) * 130;
  if (t < K.lautey) return 1180;
  if (t < K.ch2ash) return 1280;
  if (t < K.hukm) return 1250 - s8YtEase(s8YtProg(t, K.ch2ash, K.js4)) * 120;
  return 1410;
};

export const YtS8Part5: React.FC<{
  silent?: boolean;
  slice?: { from: number; to: number; fadeIn?: number; fadeOut?: number } | null;
}> = ({ silent = false, slice = null }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const hit1 = t >= K.js1 && t < K.js1 + 0.45;
  const hit2 = t >= K.js2 && t < K.js2 + 0.45;
  const hit3 = t >= K.js3 && t < K.js3 + 0.5;
  const hit4 = t >= K.js4 && t < K.js4 + 0.45;
  const shake = hit1 || hit2 || hit3 || hit4 ? 32 : t >= K.potliFire && t < K.js3 ? 10 : 2.5;
  const camPush =
    t >= K.maaDoor && t < K.maaLe
      ? s8YtProg(t, K.maaDoor, K.js1)
      : t >= K.angootha && t < K.lautey
        ? s8YtProg(t, K.angootha, K.js3)
        : t >= K.ch2ash
          ? s8YtProg(t, K.ch2ash, K.js4)
          : 0.35 + 0.22 * Math.sin(t * 0.45);

  const nailBadge =
    t >= K.js4
      ? '🔴 …बीस। बंधन टूटा!'
      : t >= K.ch2ash
        ? '🔴 1964 का नाख़ून साबुत!'
        : t >= K.naniUngli
          ? '🔴 नानी की उँगली फिर काली!'
          : t >= K.lautey
            ? '✓ 19 गिरे · माँ 0/20'
            : t >= K.unnees
              ? '🔴 नाख़ून: 19 → 20?'
              : '🔴 नाख़ून: 19/20';

  const twistIn = t >= K.twist && t < K.kyun;

  return (
    <YtS8Shell
      t={t}
      tl={tl}
      focus={focusAt(t)}
      camProgress={camPush}
      zoom={t >= K.ch2ash && t < K.hukm ? [1.06, 1.18] : [1.05, 1.14]}
      shake={shake}
      flicker={t < K.hukm ? 0.045 : 0}
      shot={<Shot t={t} />}
      overlays={
        <>
          {t >= K.bound && t < K.black4 && (
            <YtS8Pill label={nailBadge} red={t < K.lautey || t >= K.naniUngli} size={32} />
          )}
          {twistIn && (
            <AbsoluteFill style={{ pointerEvents: 'none', justifyContent: 'center' }}>
              <div
                style={{
                  ...ytS8Text(74, '#ff6870', FONT.title),
                  top: 390,
                  textShadow: S8_YT_RED_GLOW,
                  opacity: interpolate(
                    t,
                    [K.twist, K.twist + 0.35, K.kyun - 0.35, K.kyun],
                    [0, 1, 1, 0],
                    clamp,
                  ),
                }}
              >
                माँ 22 साल से… हर अमावस…
              </div>
              <div
                style={{
                  ...ytS8Text(56, '#f7ecd8', FONT.caption),
                  top: 525,
                  opacity: interpolate(
                    t,
                    [K.twist + 0.25, K.twist + 0.6, K.kyun - 0.35, K.kyun],
                    [0, 1, 1, 0],
                    clamp,
                  ),
                }}
              >
                अपना एक नाख़ून देकर तुम्हें बचा रही थीं।
              </div>
            </AbsoluteFill>
          )}
        </>
      }
      flashes={[
        { at: K.js1, color: '#ff2020', peak: 0.34, dur: 0.2 },
        { at: K.js2, color: '#ff2020', peak: 0.4, dur: 0.2 },
        { at: K.js3, color: '#3b8fff', peak: 0.5, dur: 0.28 },
        { at: K.js4, color: '#ff2020', peak: 0.48, dur: 0.22 },
      ]}
      showCaptions={t >= K.bound && t < K.endCard && !(t >= K.black4 && t < K.hukm)}
      hidden={['s8p5-hook']}
      sound={<SoundDesign />}
      silent={silent}
      slice={slice}
    />
  );
};

