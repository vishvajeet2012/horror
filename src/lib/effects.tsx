import React from 'react';
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { noise2D } from '@remotion/noise';

export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

// The current frame counted at 30 fps, so grain, shake and flicker keep the same speed in 60 fps renders
// (the YouTube cuts). At 30 fps this is exactly useCurrentFrame().
const useFrame30 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return fps === 30 ? frame : (frame * 30) / fps;
};

// Animated film grain: cycles 12 pre-rendered noise frames (tools/make-grain.mjs), stretched up so
// the grain stays chunky. Much cheaper to render than a per-frame SVG turbulence filter.
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.1 }) => {
  const frame = Math.floor(useFrame30());
  return (
    <AbsoluteFill style={{ opacity: opacity * 1.6, mixBlendMode: 'overlay', pointerEvents: 'none' }}>
      <Img src={staticFile(`fx/grain/g${frame % 12}.png`)} style={{ width: '100%', height: '100%' }} />
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.92 }) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(ellipse 80% 62% at 50% 46%, rgba(0,0,0,0) 30%, rgba(0,0,0,${strength}) 100%)`,
    }}
  />
);

// Slow push-in / pan with handheld shake. progress 0..1 across the shot.
export const Camera: React.FC<{
  children: React.ReactNode;
  progress: number;
  zoom?: [number, number];
  x?: [number, number];
  y?: [number, number];
  shake?: number;
  origin?: string;
}> = ({ children, progress, zoom = [1.04, 1.1], x = [0, 0], y = [0, 0], shake = 6, origin = '50% 50%' }) => {
  const frame = useFrame30();
  const p = Math.min(1, Math.max(0, progress));
  const ease = p * p * (3 - 2 * p);
  const s = zoom[0] + (zoom[1] - zoom[0]) * ease;
  const tx = x[0] + (x[1] - x[0]) * ease + noise2D('camx', frame * 0.025, 0) * shake;
  const ty = y[0] + (y[1] - y[0]) * ease + noise2D('camy', 0, frame * 0.025) * shake;
  const rot = noise2D('camr', frame * 0.018, 3) * shake * 0.03;
  return (
    <AbsoluteFill style={{ transform: `translate(${tx}px, ${ty}px) scale(${s}) rotate(${rot}deg)`, transformOrigin: origin }}>
      {children}
    </AbsoluteFill>
  );
};

// Subtle global brightness instability, like an old projector / candle-lit room. A black overlay
// instead of a CSS filter, so the browser doesn't re-rasterise the whole scene every frame.
export const Flicker: React.FC<{ children: React.ReactNode; amount?: number }> = ({ children, amount = 0.06 }) => {
  const f = useFrame30(), frame = Math.floor(f);
  const dark = ((noise2D('flick', f * 0.35, 0) + 1) / 2) * amount * 1.4 + (random(`dip${frame}`) < 0.012 ? 0.25 : 0);
  return (
    <AbsoluteFill>
      {children}
      <AbsoluteFill style={{ background: '#000', opacity: dark, pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};

export const ColorFlash: React.FC<{ t: number; at: number; color?: string; dur?: number; peak?: number }> = ({
  t, at, color = '#B3121B', dur = 0.5, peak = 0.55,
}) => {
  const o = interpolate(t, [at, at + 0.04, at + dur], [0, peak, 0], clamp);
  if (o <= 0) return null;
  return <AbsoluteFill style={{ background: color, opacity: o, mixBlendMode: 'screen', pointerEvents: 'none' }} />;
};

// Horizontal slice displacement + chromatic split. Only renders the extra copies while active.
export const Glitch: React.FC<{ children: React.ReactNode; intensity: number }> = ({ children, intensity }) => {
  const frame = Math.floor(useFrame30());
  if (intensity <= 0.01) return <>{children}</>;
  const slices = 7;
  return (
    <AbsoluteFill>
      {Array.from({ length: slices }).map((_, i) => {
        const top = (i / slices) * 100, bottom = ((i + 1) / slices) * 100;
        const dx = (random(`g${frame}-${i}`) - 0.5) * 120 * intensity;
        return (
          <AbsoluteFill key={i} style={{ clipPath: `inset(${top}% 0 ${100 - bottom}% 0)`, transform: `translateX(${dx}px)` }}>
            {children}
          </AbsoluteFill>
        );
      })}
      <AbsoluteFill style={{ transform: `translateX(${14 * intensity}px)`, opacity: 0.45 * intensity, mixBlendMode: 'screen', filter: 'sepia(1) saturate(8) hue-rotate(-50deg)' }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Old-film scratches and dust for the flashback.
export const FilmDamage: React.FC = () => {
  const frame = Math.floor(useFrame30());
  const lines = Array.from({ length: 3 }).map((_, i) => ({
    x: random(`sx${frame}-${i}`) * 1080,
    o: random(`so${frame}-${i}`) < 0.5 ? 0 : 0.25 + random(`sa${frame}-${i}`) * 0.3,
  }));
  const dust = Array.from({ length: 10 }).map((_, i) => ({
    x: random(`dx${frame}-${i}`) * 1080, y: random(`dy${frame}-${i}`) * 1920, r: 1 + random(`dr${frame}-${i}`) * 4,
  }));
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <svg width="100%" height="100%" viewBox="0 0 1080 1920">
        {lines.map((l, i) => <line key={i} x1={l.x} y1={0} x2={l.x + 6} y2={1920} stroke="#f3e2c0" strokeWidth={1.5} opacity={l.o} />)}
        {dust.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#1a1208" opacity={0.6} />)}
      </svg>
    </AbsoluteFill>
  );
};

// Drifting low fog banks.
export const Fog: React.FC<{ t: number; opacity?: number; y?: number; color?: string }> = ({ t, opacity = 0.35, y = 1350, color = '150,165,190' }) => (
  <AbsoluteFill style={{ pointerEvents: 'none', opacity }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <defs>
        <radialGradient id="fogG">
          <stop offset="0%" stopColor={`rgb(${color})`} stopOpacity={0.5} />
          <stop offset="100%" stopColor={`rgb(${color})`} stopOpacity={0} />
        </radialGradient>
      </defs>
      {[0, 1, 2, 3].map((i) => {
        const cx = ((i * 420 + t * (18 + i * 7)) % 1800) - 360;
        return <ellipse key={i} cx={cx} cy={y + (i % 2) * 120} rx={520} ry={150} fill="url(#fogG)" />;
      })}
    </svg>
  </AbsoluteFill>
);
