// A short channel intro for the YouTube videos (16:9): the channel name, then a cursor clicks LIKE, SUBSCRIBE and the
// bell, each with a click; the handle underneath. No voice. Lasts INTRO_SECONDS and fades to black at the end.
import React from 'react';
import { AbsoluteFill, Html5Audio, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { clamp, Grain, Vignette } from '../lib/effects';
import { FONT } from '../lib/fonts';
import { CHANNEL, HANDLE, OUTLINE } from '../lib/yt';

export const INTRO_SECONDS = 6;

const CLICK = { like: 2.2, sub: 3.1, bell: 3.9 };
// Where the cursor's tip goes for each click (frame coordinates).
const AT = { start: [1500, 980], like: [700, 655], sub: [1050, 655], bell: [1300, 655] } as const;

const lerp = (a: readonly number[], b: readonly number[], p: number) => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
const ease = (p: number) => p * p * (3 - 2 * p);
const span = (t: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (t - a) / (b - a))));

const cursorAt = (t: number) => {
  if (t < CLICK.like) return lerp(AT.start, AT.like, span(t, 1.4, CLICK.like - 0.1));
  if (t < CLICK.sub) return lerp(AT.like, AT.sub, span(t, CLICK.like + 0.25, CLICK.sub - 0.1));
  return lerp(AT.sub, AT.bell, span(t, CLICK.sub + 0.25, CLICK.bell - 0.1));
};
// A quick squeeze on each click.
const press = (t: number) => Object.values(CLICK).reduce((m, c) => Math.max(m, interpolate(t, [c - 0.04, c, c + 0.12], [0, 1, 0], clamp)), 0);

const Pill: React.FC<{ bg: string; color?: string; children: React.ReactNode; scale?: number; border?: string }> = ({ bg, color = '#fff', children, scale = 1, border }) => (
  <div style={{
    fontFamily: FONT.caption, fontWeight: 800, fontSize: 54, color, background: bg, padding: '14px 40px', borderRadius: 60,
    transform: `scale(${scale})`, border, textShadow: color === '#fff' ? OUTLINE : 'none', whiteSpace: 'nowrap',
  }}>
    {children}
  </div>
);

export const ChannelIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const a = (d: number, len = 0.4) => interpolate(t, [d, d + len], [0, 1], clamp);
  const out = interpolate(t, [INTRO_SECONDS - 0.5, INTRO_SECONDS], [1, 0], clamp);
  const liked = t >= CLICK.like, subbed = t >= CLICK.sub, belled = t >= CLICK.bell;
  const pop = (c: number) => 1 + interpolate(t, [c, c + 0.08, c + 0.25], [0, 0.12, 0], clamp);
  const ring = belled ? Math.sin((t - CLICK.bell) * 40) * 18 * Math.max(0, 1 - (t - CLICK.bell) / 0.8) : 0;
  const [cx, cy] = cursorAt(t);
  const P = 1 - press(t) * 0.15;
  return (
    <AbsoluteFill style={{ background: '#040507', opacity: out }}>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(179,18,27,0.32) 0%, rgba(0,0,0,0) 60%)' }} />
      <div style={{ position: 'absolute', top: 170, width: 1920, textAlign: 'center', opacity: a(0.1, 0.5), transform: `scale(${1.12 - a(0.1, 0.5) * 0.12})` }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 130, color: '#f4f4f4', letterSpacing: 12, textShadow: `0 0 40px rgba(224,36,46,0.55), ${OUTLINE}` }}>HAUNTED TOONS</div>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#E0242E', letterSpacing: 16, marginTop: -6, textShadow: OUTLINE }}>HORROR STORIES</div>
      </div>
      <div style={{ position: 'absolute', top: 480, width: 1920, textAlign: 'center', opacity: a(0.9), fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#cfd8e6', textShadow: OUTLINE }}>
        कहानी अच्छी लगे तो…
      </div>
      <div style={{ position: 'absolute', top: 600, width: 1920, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 44, opacity: a(1.2) }}>
        <Pill bg={liked ? '#2a6df4' : 'rgba(255,255,255,0.14)'} scale={pop(CLICK.like)} border="3px solid rgba(255,255,255,0.35)">👍 {liked ? 'LIKED' : 'LIKE'}</Pill>
        <Pill bg={subbed ? '#3a3a3a' : '#cc0000'} color={subbed ? '#d8d8d8' : '#fff'} scale={pop(CLICK.sub)}>{subbed ? 'SUBSCRIBED ✓' : 'SUBSCRIBE'}</Pill>
        <div style={{ width: 96, height: 96, borderRadius: '50%', background: belled ? '#f4f4f4' : 'rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, transform: `scale(${pop(CLICK.bell)}) rotate(${ring}deg)`, border: '3px solid rgba(255,255,255,0.35)' }}>🔔</div>
      </div>
      <div style={{ position: 'absolute', top: 790, width: 1920, textAlign: 'center', opacity: a(4.4), fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.4 }}>
        <span style={{ color: '#ff3b3b' }}>▶</span> {CHANNEL} · {HANDLE}
        <div style={{ fontSize: 34, color: '#cfd8e6' }}>🎧 हेडफ़ोन लगाकर देखें</div>
      </div>
      {/* The cursor: its tip at (cx, cy). */}
      {t > 1.3 && t < 4.6 && (
        <svg width={60} height={80} viewBox="0 0 60 80" style={{ position: 'absolute', left: cx, top: cy, transform: `scale(${P * 1.4})`, transformOrigin: '0 0', opacity: interpolate(t, [1.3, 1.5, 4.3, 4.6], [0, 1, 1, 0], clamp) }}>
          <path d="M 2 2 L 2 62 L 18 48 L 30 74 L 40 70 L 28 44 L 50 44 Z" fill="#fff" stroke="#000" strokeWidth={4} strokeLinejoin="round" />
        </svg>
      )}
      <Vignette strength={0.7} />
      <Grain opacity={0.06} />
      <Sequence from={0} layout="none"><Html5Audio src={staticFile('soundeffect/impacts/sub-boom.wav')} volume={0.6} /></Sequence>
      <Sequence from={0} layout="none"><Html5Audio src={staticFile('soundeffect/impacts/cinematic-whoosh-deep-impact.mp3')} volume={0.4} /></Sequence>
      <Sequence from={Math.round(0.2 * fps)} durationInFrames={Math.round((INTRO_SECONDS - 0.2) * fps)} layout="none">
        <Html5Audio src={staticFile('sound/drones/low-drone-loop.wav')} volume={(f) => 0.2 * Math.min(1, f / fps / 0.8) * Math.min(1, (INTRO_SECONDS - 0.2 - f / fps) / 0.6)} />
      </Sequence>
      {[CLICK.like, CLICK.sub].map((c) => (
        <Sequence key={c} from={Math.round(c * fps)} layout="none"><Html5Audio src={staticFile('soundeffect/comedy/pop-click.mp3')} volume={0.5} /></Sequence>
      ))}
      <Sequence from={Math.round(CLICK.bell * fps)} layout="none"><Html5Audio src={staticFile('soundeffect/foley/notif-ping.wav')} volume={0.5} /></Sequence>
    </AbsoluteFill>
  );
};
