// Cover for उतारा PART 3: the Ojha by his dhuni, his eyes rolled up to white, the ash circle of black
// lemons below him.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { AMBER, Ojha } from '../lib/ut';
import { Smoke } from '../lib/props';
import { Vignette } from '../lib/effects';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';

export const S5Cover3: React.FC = () => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#0e0a08" />
      <ellipse cx={540} cy={1900} rx={760} ry={760} fill={AMBER} opacity={0.2} />
      <Smoke x={260} y={1880} t={2} amount={0.8} id="c3s" s={2.4} />
      <Ojha cx={540} cy={1060} s={1.5} t={2} id="c3o" possessed={1} talk={0.6} />
      {Array.from({ length: 7 }).map((_, i) => {
        const a = Math.PI * (0.05 + (i / 6) * 0.9), x = 540 + Math.cos(a) * 470, y = 1800 - Math.sin(a) * 90;
        return <ellipse key={i} cx={x} cy={y} rx={46} ry={34} fill="#0a0806" stroke="#3a2a1e" strokeWidth={3} />;
      })}
      <defs>
        <linearGradient id="c3Top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070c" stopOpacity={0.95} />
          <stop offset="100%" stopColor="#05070c" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={700} fill="url(#c3Top)" />
    </svg>
    <Vignette strength={0.6} />
    <div style={{ position: 'absolute', top: 150, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6', textShadow: OUTLINE }}>HauntedToons</div>
    <div style={{ position: 'absolute', top: 200, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 240, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.2 }}>उतारा</div>
    <div style={{ position: 'absolute', top: 500, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#ff3b3b', textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>PART 3</div>
    <div style={{ position: 'absolute', top: 1640, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 58, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.3 }}>बला वहीं लौटती है…<br /><span style={{ color: '#ff3b3b' }}>जिन—</span></div>
  </AbsoluteFill>
);
