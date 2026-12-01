// High-CTR YouTube 16:9 Thumbnail (1920x1080) for Story 8 Chapter 1 ("नाख़ून मत काटना").
// Right half: Towering Nakhchuni emerging from blue-red doorway crack beside giant closeup hand
// with 4 pitch-black nails & ONLY ONE PINK THUMB + glowing brass nail cutter.
// Left half: High-contrast Hinglish typography on obsidian shadow feather.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { NakhchuniSilhouette, S8Hand, S8_RED } from '../../lib/s8-art';
import { YT } from '../../lib/yt';

const STROKE = '0 0 6px #000, 0 0 6px #000, 0 5px 12px #000, 0 0 42px rgba(0,0,0,0.95)';
const line = (
  size: number,
  color: string,
  top: number,
  extra: React.CSSProperties = {},
): React.CSSProperties => ({
  position: 'absolute',
  left: 68,
  width: 1020,
  top,
  fontFamily: FONT.caption,
  fontWeight: 800,
  fontSize: size,
  lineHeight: 1.03,
  color,
  textShadow: STROKE,
  WebkitTextStroke: '3px #000',
  paintOrder: 'stroke fill',
  ...extra,
});

const S = 0.94;
const FEATHER = 'linear-gradient(to right, transparent 0px, #000 280px)';

export const YtS8FullThumb: React.FC = () => (
  <AbsoluteFill style={{ background: 'linear-gradient(90deg, #020306 0%, #070a12 46%, #120810 100%)' }}>
    {/* Right-side dramatic horror focal artwork */}
    <div
      style={{
        position: 'absolute',
        left: YT.width - 1080 * S + 80,
        top: -155,
        width: 1080,
        height: 1920,
        transform: `scale(${S})`,
        transformOrigin: '0 0',
        WebkitMaskImage: FEATHER,
        maskImage: FEATHER,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="s8thRed" cx="55%" cy="48%" r="52%">
            <stop offset="0%" stopColor="#ff1e27" stopOpacity={0.72} />
            <stop offset="50%" stopColor="#7a0d16" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#050407" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="s8thBlue" cx="48%" cy="40%" r="48%">
            <stop offset="0%" stopColor="#3b8fff" stopOpacity={0.42} />
            <stop offset="100%" stopColor="#04050a" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="#040407" />
        <rect width={1080} height={1920} fill="url(#s8thRed)" />
        <ellipse cx={640} cy={620} rx={360} ry={420} fill="url(#s8thBlue)" />

        {/* Glowing wooden doorway crack framing looming Nakhchuni silhouette */}
        <rect x={410} y={240} width={520} height={1060} fill="#07050a" stroke="#2f1c11" strokeWidth={10} />
        <line x1={670} y1={245} x2={670} y2={1295} stroke="#ff2b36" strokeWidth={6} opacity={0.85} />
        <NakhchuniSilhouette x={680} y={1200} t={1.2} s={1.2} flaming={0.45} />

        {/* Giant close foreground hand: 4 pitch-black dripping nails + 1 lone pale pink thumb + brass cutter */}
        <S8Hand
          x={520}
          y={1040}
          t={0.4}
          s={1.58}
          rot={-14}
          nails={['black', 'black', 'black', 'black', 'pink']}
          cutterAt={4}
          dripBlack={1}
        />

        {/* Piercing glowing red nail mark on floor border */}
        <circle cx={680} cy={1210} r={14} fill={S8_RED} opacity={0.85} />
      </svg>
    </div>

    <Vignette strength={0.82} />
    <Grain opacity={0.075} />

    {/* Left-hand crisp mobile-legible YouTube typography */}
    <div
      style={{
        position: 'absolute',
        left: 68,
        top: 108,
        padding: '10px 26px',
        borderRadius: 10,
        background: '#cc0000',
        border: '3px solid #ff7a82',
        fontFamily: FONT.caption,
        fontWeight: 800,
        fontSize: 34,
        color: '#fff',
        letterSpacing: 3,
        boxShadow: '0 0 28px rgba(255,30,40,0.65)',
      }}
    >
      🔴 CHAPTER 1 · FULL HORROR STORY
    </div>
    <div style={line(134, '#FFE14D', 210)}>NAKHUN</div>
    <div style={line(134, '#FFFFFF', 355)}>MAT KATNA!</div>
    <div style={line(68, '#FF3640', 540, { lineHeight: 1.2 })}>
      19 Kaale ho gaye…
    </div>
    <div style={line(64, '#E8EEF7', 635, { lineHeight: 1.25 })}>
      Ab Aakhri 20va Kiska?
    </div>
    <div style={line(38, '#ffb86c', 820, { opacity: 0.94 })}>
      नाख़ून मत काटना · Animated Hindi Horror
    </div>
    <div style={line(28, '#ffffff', 960, { opacity: 0.72 })}>
      @hauntedtoons.horror
    </div>
  </AbsoluteFill>
);

