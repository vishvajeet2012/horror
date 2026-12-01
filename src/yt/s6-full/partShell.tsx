import React from 'react';
import { AbsoluteFill, interpolate } from 'remotion';
import { Camera, clamp, ColorFlash, Flicker, Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { makeTimeline } from '../../lib/timeline';
import { Landscape, OUTLINE, YtBrand, YtCaptions, ytText as text } from '../../lib/yt';

type Timeline = ReturnType<typeof makeTimeline>;

export const RED = '#E0242E';
export const redGlow = `0 0 28px rgba(255,40,40,0.65), ${OUTLINE}`;

export const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / Math.max(0.05, b - a)));
export const ease = (p: number) => p * p * (3 - 2 * p);
export const fade = (t: number, a: number, b: number, f = 0.25) =>
  interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

export const YtPill: React.FC<{
  label: string;
  opacity: number;
  top?: number;
  red?: boolean;
  size?: number;
}> = ({ label, opacity, top = 46, red, size = 36 }) => (
  <div style={{ position: 'absolute', top, left: 0, width: 1920, display: 'flex', justifyContent: 'center', opacity }}>
    <div
      style={{
        fontFamily: FONT.caption,
        fontWeight: 800,
        fontSize: size,
        color: '#fff',
        padding: '6px 28px',
        borderRadius: 14,
        border: red ? `3px solid ${RED}` : '2px solid rgba(255,255,255,0.16)',
        background: red ? 'rgba(120,10,16,0.72)' : 'rgba(5,7,12,0.72)',
        textShadow: OUTLINE,
        letterSpacing: 1,
      }}
    >
      {label}
    </div>
  </div>
);

export const YtKandhePill: React.FC<{
  opacity: number;
  t: number;
  n?: number;
  hot?: number;
  top?: number;
  size?: number;
  four?: number;
  ask?: boolean;
}> = ({ opacity, t, n = 3, hot = 1, top = 44, size = 40, four = 0, ask = false }) => {
  const filled = n + (four > 0.5 ? 1 : 0);
  const pulse = hot > 0 ? 0.5 + 0.5 * Math.sin(t * 7) : 0;
  const label = ask ? 'कंधे 4/4?' : `कंधे ${four > 0.5 ? 4 : n}/4`;
  return (
    <div style={{ position: 'absolute', top, left: 0, width: 1920, display: 'flex', justifyContent: 'center', opacity }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          padding: '6px 26px',
          borderRadius: 14,
          border: `3px solid ${filled >= 4 || ask ? RED : 'rgba(255,255,255,0.22)'}`,
          background: filled >= 4 || ask ? 'rgba(120,10,16,0.72)' : 'rgba(5,7,12,0.72)',
        }}
      >
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: size, color: '#fff', textShadow: OUTLINE }}>
          {label}
        </div>
        <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
          {[0, 1, 2, 3].map((i) => {
            const on = i < filled;
            const blink = i === 3 && !on && hot > 0;
            const bg = on
              ? i === 3
                ? RED
                : '#f4f4f4'
              : blink
                ? `rgba(224,36,46,${0.25 + 0.7 * pulse * hot})`
                : 'rgba(255,255,255,0.16)';
            return (
              <span
                key={i}
                style={{
                  width: 14,
                  height: 28,
                  borderRadius: 3,
                  background: bg,
                  boxShadow: on && i === 3 ? '0 0 12px #ff3b3b' : undefined,
                }}
              />
            );
          })}
        </span>
      </div>
    </div>
  );
};

export const YtBand: React.FC<{ top: number; h: number; opacity: number }> = ({ top, h, opacity }) => (
  <div
    style={{
      position: 'absolute',
      top,
      left: 0,
      width: 1920,
      height: h,
      opacity,
      background: 'linear-gradient(180deg, rgba(5,7,12,0) 0%, rgba(5,7,12,0.88) 25%, rgba(5,7,12,0.88) 75%, rgba(5,7,12,0) 100%)',
    }}
  />
);

export const YtHookText: React.FC<{
  opacity: number;
  redOpacity: number;
  redScale?: number;
  line1: React.ReactNode;
  line2: React.ReactNode;
  headphone?: boolean;
  recap?: number;
  top?: number;
  line1Size?: number;
  line2Size?: number;
}> = ({
  opacity,
  redOpacity,
  redScale = 1,
  line1,
  line2,
  headphone = true,
  recap = 0,
  top = 240,
  line1Size = 84,
  line2Size = 84,
}) => (
  <div style={{ position: 'absolute', inset: 0 }}>
    {recap > 0 && <YtPill label="पिछले भाग में…" opacity={recap * opacity} top={46} size={34} />}
    {headphone && (
      <div style={{ ...text(32, '#cfd8e6'), top: top - 70, opacity: opacity * 0.85 }}>
        🎧 हेडफ़ोन लगाकर सुनें
      </div>
    )}
    <div style={{ position: 'absolute', top, left: 160, width: 1600, opacity }}>
      <div style={{ ...text(line1Size, '#f4f4f4', FONT.title), position: 'relative', left: 0 }}>{line1}</div>
      {redOpacity > 0 && (
        <div
          style={{
            ...text(line2Size, RED, FONT.title),
            position: 'relative',
            left: 0,
            marginTop: 18,
            opacity: redOpacity,
            textShadow: redGlow,
            transform: `scale(${redScale})`,
          }}
        >
          {line2}
        </div>
      )}
    </div>
  </div>
);

export type FlashSpec = { at: number; color: string; peak: number; dur: number };

export const YtS6Shell: React.FC<{
  t: number;
  tl: Timeline;
  focus: number;
  shake: number;
  flicker?: number;
  grade?: string;
  shot: React.ReactNode;
  overlays: React.ReactNode;
  flashes: FlashSpec[];
  showCaptions: boolean;
  hidden: string[];
  endCard?: boolean;
  sound?: React.ReactNode;
  silent?: boolean;
}> = ({
  t,
  tl,
  focus,
  shake,
  flicker = 0.04,
  grade,
  shot,
  overlays,
  flashes,
  showCaptions,
  hidden,
  endCard = false,
  sound,
  silent = false,
}) => (
  <AbsoluteFill style={{ background: '#05070c', overflow: 'hidden' }}>
    <Flicker amount={flicker}>
      <Camera progress={0} zoom={[1.07, 1.07]} shake={shake}>
        <Landscape focus={focus}>
          <AbsoluteFill style={{ filter: grade && grade !== 'none' ? grade : undefined }}>
            <svg width={1080} height={1920} viewBox="0 0 1080 1920">
              {shot}
            </svg>
          </AbsoluteFill>
        </Landscape>
      </Camera>
    </Flicker>
    {endCard && <AbsoluteFill style={{ background: 'rgba(3,4,7,0.84)' }} />}
    {flashes.map((fl, i) => (
      <ColorFlash key={i} t={t} at={fl.at} color={fl.color} peak={fl.peak} dur={fl.dur} />
    ))}
    <Vignette strength={0.85} />
    <Grain opacity={0.075} />
    <AbsoluteFill style={{ pointerEvents: 'none' }}>{overlays}</AbsoluteFill>
    {showCaptions ? <YtCaptions t={t} tl={tl} hidden={hidden} bottom={42} /> : null}
    <YtBrand />
    {silent ? null : sound}
  </AbsoluteFill>
);

