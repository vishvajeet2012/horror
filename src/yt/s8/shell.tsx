// Shared 16:9 (1920x1080) YouTube wrapper shell for Story 8 ("नाख़ून मत काटना" — Chapter 1).
// Full-screen animated Landscape viewport framing vertical S8 SVG scenes with dynamic push/tilt/drift,
// S8SliceContext audio fade envelope, Story-8 calibrated captions, nail counter pills, and subtle brand.
import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { S8SliceContext } from '../../lib/s8-ui';
import type { Seg, Timeline } from '../../lib/timeline';
import { Landscape, OUTLINE } from '../../lib/yt';

export { clamp };

export const S8_YT_RED = '#E0242E';
export const S8_YT_RED_GLOW = `0 0 28px rgba(224,36,46,0.75), ${OUTLINE}`;

export const s8YtProg = (t: number, a: number, b: number) =>
  Math.min(1, Math.max(0, (t - a) / Math.max(0.001, b - a)));

export const s8YtEase = (p: number) => p * p * (3 - 2 * p);

export const s8YtFade = (t: number, a: number, b: number, f = 0.25) =>
  interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

export const ytS8Text = (
  size: number,
  color = '#f4f4f4',
  font = FONT.caption,
): React.CSSProperties => ({
  position: 'absolute',
  left: 160,
  width: 1600,
  textAlign: 'center',
  fontFamily: font,
  fontWeight: font === FONT.caption ? 800 : 400,
  fontSize: size,
  lineHeight: 1.25,
  color,
  textShadow: OUTLINE,
});

// Story 8 YouTube caption color table matching Reels S8P1..P5 (NANI = warm saffron, NAKHCHUNI = crimson, MAA = ice blue)
const styleForS8 = (s: Seg) => {
  if (s.voice === 'NAKHCHUNI' || s.fx === 'demon') {
    return { color: '#FF3B3B', size: 74, font: FONT.caption, glow: 'rgba(255,40,40,0.68)' };
  }
  if (s.voice === 'NANI') {
    return { color: '#F3D3A6', size: 58, font: FONT.memory, glow: 'rgba(240,170,90,0.35)' };
  }
  if (s.voice === 'MAA') {
    return { color: '#D6E4FF', size: 58, font: FONT.caption, glow: 'rgba(120,160,255,0.35)' };
  }
  return { color: '#F4F4F4', size: 58, font: FONT.caption, glow: 'rgba(0,0,0,0)' };
};

export const YtS8Captions: React.FC<{ t: number; tl: Timeline; hidden: string[]; bottom?: number }> = ({
  t,
  tl,
  hidden,
  bottom = 42,
}) => {
  const seg = tl.segments.find((s) => s.captions.length > 0 && t >= s.start - 0.05 && t < s.end + 0.35);
  if (!seg || hidden.includes(seg.id)) return null;
  const caps = seg.captions;
  const idx = caps.findIndex((c, i) => t >= c.start - 0.05 && (i === caps.length - 1 || t < caps[i + 1].start - 0.05));
  if (idx < 0) return null;
  const c = caps[idx];
  const st = styleForS8(seg);
  const local = t - c.start;
  const pop = interpolate(local, [-0.05, 0.08], [0.89, 1], clamp);
  const op =
    interpolate(local, [-0.05, 0.06], [0, 1], clamp) *
    interpolate(t, [seg.end + 0.15, seg.end + 0.35], [1, 0], clamp);
  const words = c.text.split(' ');
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      {/* Soft bottom gradient feather so Devanagari captions remain razor crisp without boxing the art */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 220,
          background: 'linear-gradient(to top, rgba(2,3,6,0.72) 0%, rgba(2,3,6,0) 100%)',
          opacity: op,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom,
          left: 160,
          width: 1600,
          textAlign: 'center',
          transform: `scale(${pop})`,
          transformOrigin: '50% 100%',
          opacity: op,
          fontFamily: st.font,
          fontWeight: st.font === FONT.caption ? 800 : 400,
          fontSize: st.size,
          lineHeight: 1.3,
          color: st.color,
          textShadow: `0 0 22px ${st.glow}, ${OUTLINE}`,
        }}
      >
        {words.map((w, i) => (
          <span
            key={i}
            style={
              w.includes('आरू')
                ? { color: S8_YT_RED, textShadow: `0 0 26px rgba(224,36,46,0.7), ${OUTLINE}` }
                : undefined
            }
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Top-left nail countdown pill — clear of center action and bottom captions in 16:9
export const YtS8Pill: React.FC<{
  label: string;
  opacity?: number;
  red?: boolean;
  top?: number;
  left?: number;
  size?: number;
}> = ({ label, opacity = 1, red = false, top = 36, left = 48, size = 34 }) => (
  <div style={{ position: 'absolute', top, left, opacity, pointerEvents: 'none' }}>
    <div
      style={{
        fontFamily: FONT.caption,
        fontWeight: 800,
        fontSize: size,
        color: '#fff',
        padding: '8px 26px',
        borderRadius: 12,
        border: red ? '3px solid #c0141c' : '2px solid rgba(232,163,61,0.48)',
        background: red ? 'rgba(110,10,16,0.74)' : 'rgba(5,7,12,0.72)',
        textShadow: OUTLINE,
        boxShadow: red ? '0 0 22px rgba(224,36,46,0.45)' : '0 4px 14px rgba(0,0,0,0.55)',
        letterSpacing: 1,
      }}
    >
      {label}
    </div>
  </div>
);

export const YtS8Hook: React.FC<{
  opacity: number;
  redOpacity: number;
  redScale?: number;
  line1: string;
  line2Red: string;
  top?: number;
}> = ({ opacity, redOpacity, redScale = 1, line1, line2Red, top = 165 }) => (
  <AbsoluteFill style={{ pointerEvents: 'none', opacity }}>
    <div
      style={{
        position: 'absolute',
        top: top - 56,
        left: 0,
        width: 1920,
        textAlign: 'center',
        fontFamily: FONT.caption,
        fontWeight: 800,
        fontSize: 30,
        color: '#cfd8e6',
        opacity: 0.9,
        textShadow: OUTLINE,
      }}
    >
      🎧 हेडफ़ोन लगाकर देखें
    </div>
    <div style={{ ...ytS8Text(80, '#f4f4f4', FONT.title), top }}>{line1}</div>
    {redOpacity > 0 && (
      <div
        style={{
          ...ytS8Text(90, S8_YT_RED, FONT.title),
          top: top + 110,
          opacity: redOpacity,
          textShadow: S8_YT_RED_GLOW,
          transform: `scale(${redScale})`,
        }}
      >
        {line2Red}
      </div>
    )}
  </AbsoluteFill>
);

export const YtS8Brand: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      top: 30,
      right: 48,
      fontFamily: FONT.caption,
      fontWeight: 800,
      fontSize: 24,
      color: '#ffffff',
      opacity: 0.3,
      textShadow: OUTLINE,
      letterSpacing: 1,
      pointerEvents: 'none',
    }}
  >
    @hauntedtoons.horror
  </div>
);

export type YtS8Flash = { at: number; color: string; peak: number; dur: number };

export const YtS8Shell: React.FC<{
  t: number;
  tl: Timeline;
  focus: number;
  zoom?: [number, number];
  camProgress?: number;
  shake: number;
  flicker?: number;
  grade?: string;
  shot: React.ReactNode;
  overlays?: React.ReactNode;
  flashes: YtS8Flash[];
  showCaptions: boolean;
  hidden: string[];
  sound: React.ReactNode;
  silent?: boolean;
  slice?: { from: number; to: number; fadeIn?: number; fadeOut?: number } | null;
}> = ({
  t,
  tl,
  focus,
  zoom = [1.05, 1.11],
  camProgress = 0.5,
  shake,
  flicker = 0.04,
  grade = 'brightness(1.16) contrast(1.06)',
  shot,
  overlays,
  flashes,
  showCaptions,
  hidden,
  sound,
  silent = false,
  slice = null,
}) => {
  // Subtle continuous sideways breathing drift clamped safely within zoom >= 1.05 margin (zero black edges)
  const driftX = Math.sin(t * 0.42) * 14;
  // Boost min zoom dynamically when camera shakes violently so frame stays 100% edge-to-edge full screen
  const safeMin = shake > 15 ? Math.max(zoom[0], 1.08) : Math.max(zoom[0], 1.045);
  const safeMax = Math.max(zoom[1], safeMin + 0.02);

  const audio = silent ? null : slice ? (
    <S8SliceContext.Provider value={slice}>{sound}</S8SliceContext.Provider>
  ) : (
    sound
  );

  return (
    <AbsoluteFill style={{ background: '#030407', overflow: 'hidden' }}>
      <Flicker amount={flicker}>
        <Camera progress={camProgress} zoom={[safeMin, safeMax]} x={[-10 + driftX, 10 + driftX]} shake={shake}>
          <Landscape focus={focus}>
            <AbsoluteFill style={{ filter: grade }}>
              <svg width={1080} height={1920} viewBox="0 0 1080 1920">
                {shot}
              </svg>
            </AbsoluteFill>
          </Landscape>
        </Camera>
      </Flicker>
      {flashes.map((fl, i) => (
        <ColorFlash key={i} t={t} at={fl.at} color={fl.color} peak={fl.peak} dur={fl.dur} />
      ))}
      <Vignette strength={0.82} />
      <Grain opacity={0.075} />
      <AbsoluteFill style={{ pointerEvents: 'none' }}>{overlays}</AbsoluteFill>
      {showCaptions ? <YtS8Captions t={t} tl={tl} hidden={hidden} /> : null}
      <YtS8Brand />
      {audio}
    </AbsoluteFill>
  );
};

