// PNG-only picture kit (Story 7 from Part 3 on): image layers + CSS light, no SVG.
// Image rules (AI images, e.g. Grok, 9:16, often with a small mark in the bottom-right corner):
//   bg      full frame, drawn 8% larger from the top-left so the corner mark is cropped away
//   char    generated on flat #00FF00, keyed to real alpha by tools/key-green.mjs into <dir>/keyed/<name>.png
//   shadow  black shapes on white, laid on with `multiply` (white disappears); corner painted white
//   light   light on black (flame, dust, smoke), laid on with `screen` (black disappears); corner painted black
// A missing image renders a soft placeholder so a part still renders while images are being made.
import React from 'react';
import { AbsoluteFill, getStaticFiles, Html5Audio, Img, interpolate, Sequence, staticFile, useVideoConfig } from 'remotion';
import { noise2D } from '@remotion/noise';
import { clamp } from './effects';
import { FONT } from './fonts';

export type Box = { x: number; y: number; w: number; h: number };
export const FULL: Box = { x: 0, y: 0, w: 1080, h: 1920 };
export type PicKind = 'bg' | 'char' | 'shadow' | 'light';
export type PicProps = { name: string; box?: Box; kind?: PicKind; style?: React.CSSProperties; fit?: 'cover' | 'contain' };

const PLACEHOLDER: Record<PicKind, string> = {
  bg: 'radial-gradient(ellipse 70% 60% at 50% 55%, #3a2a1c 0%, #140d08 70%, #070504 100%)',
  char: 'radial-gradient(ellipse 38% 46% at 50% 55%, rgba(60,40,30,0.95) 0%, rgba(60,40,30,0) 72%)',
  shadow: 'radial-gradient(ellipse 34% 46% at 50% 50%, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 70%)',
  light: 'radial-gradient(ellipse 30% 45% at 50% 62%, #fff3c4 0%, #f6a33a 35%, rgba(0,0,0,0) 72%)',
};

// Builds the image helpers for a set of folders (searched in order) under public/.
export const makePngKit = (dirs: string[], chars: string[]) => {
  const files = new Set(getStaticFiles().map((f) => f.name.replace(/\\/g, '/')));
  const charSet = new Set(chars);
  const find = (name: string) => {
    for (const dir of dirs) {
      const c = charSet.has(name) ? [`${dir}/keyed/${name}.png`] : ['png', 'jpg', 'jpeg', 'webp'].map((e) => `${dir}/${name}.${e}`);
      const hit = c.find((p) => files.has(p));
      if (hit) return hit;
    }
    return undefined;
  };

  const Pic: React.FC<PicProps> = ({ name, box = FULL, kind = 'bg', style, fit }) => {
    const src = find(name);
    const blend = kind === 'shadow' ? 'multiply' : kind === 'light' ? 'screen' : 'normal';
    const objectFit = fit ?? (kind === 'bg' ? 'cover' : 'contain');
    const pos: React.CSSProperties = { position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h };
    if (!src) return <div style={{ ...pos, background: PLACEHOLDER[kind], mixBlendMode: blend, ...style }} />;
    if (kind === 'bg') {
      return (
        <div style={{ ...pos, overflow: 'hidden', ...style }}>
          <Img src={staticFile(src)} style={{ position: 'absolute', left: 0, top: 0, width: '108%', height: '108%', objectFit }} />
        </div>
      );
    }
    const patch = kind === 'shadow' ? '#fff' : kind === 'light' ? '#000' : null;
    return (
      <div style={{ ...pos, mixBlendMode: blend, ...style }}>
        <Img src={staticFile(src)} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit }} />
        {patch && <div style={{ position: 'absolute', right: 0, bottom: 0, width: '22%', height: '6%', background: patch }} />}
      </div>
    );
  };

  // A diya / match flame (flame.png on black: the flame stands mid-frame, base at 83% of the height) with its glow.
  // lean in degrees, out 0..1 (1 = gone), s = size.
  const Flame: React.FC<{ x: number; y: number; t: number; s?: number; lean?: number; out?: number; i?: number; glow?: number }> = ({
    x, y, t, s = 1, lean = 0, out = 0, i = 0, glow = 1,
  }) => {
    const fl = 1 + noise2D(`fl${i}`, t * 6, 0) * 0.12;
    const h = 230 * s * fl, w = h * 0.5625;
    const a = 1 - out;
    if (a <= 0) return null;
    return (
      <>
        <div style={{ position: 'absolute', left: x - 260 * s, top: y - 330 * s, width: 520 * s, height: 520 * s, borderRadius: '50%', background: 'radial-gradient(circle, rgba(246,163,58,0.42) 0%, rgba(246,163,58,0.12) 40%, rgba(0,0,0,0) 70%)', mixBlendMode: 'screen', opacity: a * fl * glow }} />
        <div style={{ position: 'absolute', left: x - w / 2, top: y - h * 0.83, width: w, height: h, transformOrigin: '50% 83%', mixBlendMode: 'screen', transform: `rotate(${lean + noise2D(`fr${i}`, t * 4, 1) * 4}deg) scale(${a})`, opacity: a }}>
          <Pic name="flame" kind="light" box={{ x: 0, y: 0, w, h }} fit="contain" />
        </div>
      </>
    );
  };

  return { find, Pic, Flame };
};

// Darkens the frame and pours warm light back in around the given points (CSS only).
export const Light: React.FC<{ t: number; pts: { x: number; y: number }[]; dark?: number; warm?: number }> = ({ t, pts, dark = 0.62, warm = 1 }) => {
  const fl = 0.85 + noise2D('lt', t * 5, 0) * 0.15;
  const glows = pts.map((p) => `radial-gradient(circle at ${p.x}px ${p.y - 60}px, rgba(255,170,80,${0.32 * warm * fl}) 0px, rgba(255,140,60,${0.12 * warm * fl}) 380px, rgba(0,0,0,0) 760px)`).join(', ');
  return (
    <>
      <AbsoluteFill style={{ background: '#000', opacity: dark }} />
      {pts.length > 0 && <AbsoluteFill style={{ background: glows, mixBlendMode: 'screen' }} />}
    </>
  );
};

// ---------- Text ----------
export const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 28px rgba(0,0,0,0.95)';
export const RED = '#E0242E';
export const text = (size: number, color = '#F4F4F4', font = FONT.caption): React.CSSProperties => ({
  position: 'absolute', left: 60, width: 960, textAlign: 'center', fontFamily: font, fontWeight: 800,
  fontSize: size, lineHeight: 1.25, color, textShadow: OUTLINE,
});
export const Pill: React.FC<{ top: number; opacity: number; red?: boolean; size?: number; children: React.ReactNode }> = ({ top, opacity, red, size = 42, children }) => (
  <div style={{ position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center', opacity }}>
    <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: size, color: '#fff', padding: '8px 28px', borderRadius: 16, border: `3px solid ${red ? RED : '#8a8f9c'}`, background: red ? 'rgba(120,12,18,0.6)' : 'rgba(0,0,0,0.6)', textShadow: OUTLINE }}>{children}</div>
  </div>
);
// Handle-only watermark (rule 4: ≤ 26px, opacity ≤ 0.3).
export const Handle: React.FC = () => (
  <div style={{ position: 'absolute', top: 132, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 26, color: '#fff', opacity: 0.3 }}>@hauntedtoons.horror</div>
);
export const fadeWin = (t: number, a: number, b: number, f = 0.25) => interpolate(t, [a, a + f, b - f, b], [0, 1, 1, 0], clamp);

// ---------- Sound ----------
export const Cue: React.FC<{ src: string; at: number; until?: number; vol?: number; fadeIn?: number; fadeOut?: number; loop?: boolean }> = ({
  src, at, until, vol = 1, fadeIn = 0, fadeOut = 0, loop,
}) => {
  const { fps } = useVideoConfig();
  const start = Math.max(0, at);
  const dur = until !== undefined ? Math.max(1, Math.round((until - start) * fps)) : undefined;
  const volume = (f: number) => {
    const local = f / fps, tAbs = start + local;
    let v = vol;
    if (fadeIn > 0) v *= Math.min(1, local / fadeIn);
    if (fadeOut > 0 && until !== undefined) v *= Math.min(1, Math.max(0, (until - tAbs) / fadeOut));
    return Math.max(0, Math.min(1, v));
  };
  return (
    <Sequence from={Math.round(start * fps)} durationInFrames={dur} layout="none" name={src.split('/').pop()}>
      <Html5Audio src={staticFile(src)} volume={volume} loop={loop} />
    </Sequence>
  );
};
