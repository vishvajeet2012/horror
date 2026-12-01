// Cover for उतारा PART 4: at the foot of his charpai, in the red haze, her — bent over his bare soles,
// painting alta on them. (Bua's smile stays out of it: that's the twist.)
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { FogBank, Ghoonghat } from '../lib/ut';
import { Glow, HerHand, Sole } from '../lib/ut-p4';
import { Vignette } from '../lib/effects';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';

export const S5Cover4: React.FC = () => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#07050a" />
      <Glow id="c4l" cx={900} cy={1500} r={900} opacity={0.2} />
      <FogBank t={2} y={900} id="c4f" opacity={0.4} spread={300} color="#a8141c" speed={0.6} />
      <Ghoonghat cx={540} cy={860} s={0.95} t={2} id="c4g" light={0.6} tilt={-2} />
      <path d="M 40 1920 C 120 1740 260 1600 380 1520 L 700 1520 C 820 1600 960 1740 1040 1920 Z" fill="#232838" />
      <Sole x={440} y={1440} s={0.6} rot={-6} alta={1} skin="#8a6a5a" />
      <Sole x={640} y={1440} s={0.6} rot={6} flip alta={0.55} skin="#8a6a5a" />
      <HerHand x={880} y={1270} rot={-118} s={0.6} light={0.6} curl={0.45} />
      <defs>
        <linearGradient id="c4Top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070c" stopOpacity={0.95} />
          <stop offset="100%" stopColor="#05070c" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="c4Foot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070c" stopOpacity={0} />
          <stop offset="100%" stopColor="#05070c" stopOpacity={0.95} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={700} fill="url(#c4Top)" />
      <rect x={0} y={1560} width={1080} height={360} fill="url(#c4Foot)" />
    </svg>
    <Vignette strength={0.6} />
    <div style={{ position: 'absolute', top: 150, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6', textShadow: OUTLINE }}>HauntedToons</div>
    <div style={{ position: 'absolute', top: 200, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 240, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.2 }}>उतारा</div>
    <div style={{ position: 'absolute', top: 500, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#ff3b3b', textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>PART 4</div>
    <div style={{ position: 'absolute', top: 1640, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 58, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.3 }}>वो मेरे पैरों में…<br /><span style={{ color: '#ff3b3b' }}>आलता लगा रही थी।</span></div>
  </AbsoluteFill>
);
