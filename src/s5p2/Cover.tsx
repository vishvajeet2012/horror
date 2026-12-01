// Cover for उतारा PART 2: Guddi smiling at the upstairs window with henna on her hands — and in the dark
// room behind her, the ghoonghat.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { Ghoonghat, Guddi, MehndiHand } from '../lib/ut';
import { Vignette } from '../lib/effects';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';

export const S5Cover2: React.FC = () => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#8a6a44" />
      <rect x={90} y={640} width={900} height={1060} fill="#0e0a09" />
      <defs><clipPath id="c2Win"><rect x={90} y={640} width={900} height={1060} /></clipPath></defs>
      <g clipPath="url(#c2Win)">
        <Ghoonghat cx={820} cy={900} s={0.95} t={2} id="c2gh" light={0.5} tilt={-18} />
        <Guddi cx={470} cy={1140} s={1.15} t={0.4} id="c2g" smile={0.85} cloth="#c8452a" dupatta="#e0602a" lookY={0.6} blinkSeed={9} />
      </g>
      <rect x={90} y={640} width={900} height={1060} fill="none" stroke="#5a3018" strokeWidth={36} />
      <rect x={50} y={1680} width={980} height={60} fill="#5a3018" />
      <MehndiHand x={300} y={1880} rot={20} s={0.9} sleeve="#c8452a" spread={0.8} curl={0.3} />
      <MehndiHand x={640} y={1880} rot={-20} s={0.9} sleeve="#c8452a" spread={0.8} curl={0.3} />
      <defs>
        <linearGradient id="c2Top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070c" stopOpacity={0.95} />
          <stop offset="100%" stopColor="#05070c" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={700} fill="url(#c2Top)" />
    </svg>
    <Vignette strength={0.6} />
    <div style={{ position: 'absolute', top: 150, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6', textShadow: OUTLINE }}>HauntedToons</div>
    <div style={{ position: 'absolute', top: 200, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 240, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.2 }}>उतारा</div>
    <div style={{ position: 'absolute', top: 500, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#ff3b3b', textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>PART 2</div>
    <div style={{ position: 'absolute', top: 1760, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 58, color: '#f4f4f4', textShadow: OUTLINE }}>"शुक्रिया भैया।"</div>
  </AbsoluteFill>
);
