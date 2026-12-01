// Cover for उतारा PART 5 (FINAL): a fresh utaara at the crossroads, the doll holding a scrap of paper —
// "अगला कौन?" — and in the fog behind it, her. (Who she brought the bala back to stays out of it.)
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { FogBank, Ghoonghat, Peepal, SINDOOR, Utaara } from '../lib/ut';
import { Vignette } from '../lib/effects';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';

export const S5Cover5: React.FC = () => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#06080d" />
      <rect x={0} y={1300} width={1080} height={620} fill="#0d0a08" />
      <Peepal x={540} y={1330} s={1.15} t={2} id="c5p" light={0.18} />
      <Ghoonghat cx={250} cy={1010} s={0.5} t={2} id="c5g" light={0.5} tilt={-14} />
      <FogBank t={3} y={1280} id="c5f" opacity={0.5} spread={130} />
      <Utaara x={480} y={1520} s={1.25} t={2} id="c5u" light={0.9} lit={1} glint={1} />
      <g transform="translate(668 1545) rotate(-7)">
        <path d="M -140 -64 L 136 -72 L 144 64 L -132 74 Z" fill="#e8dcc0" />
        <text x={2} y={14} textAnchor="middle" fontFamily={FONT.pen} fontWeight={700} fontSize={40} fill={SINDOOR}>अगला कौन?</text>
      </g>
      <defs>
        <linearGradient id="c5Top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070c" stopOpacity={0.92} />
          <stop offset="100%" stopColor="#05070c" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="c5Foot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070c" stopOpacity={0} />
          <stop offset="100%" stopColor="#05070c" stopOpacity={0.95} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={640} fill="url(#c5Top)" />
      <rect x={0} y={1640} width={1080} height={280} fill="url(#c5Foot)" />
    </svg>
    <Vignette strength={0.6} />
    <div style={{ position: 'absolute', top: 150, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6', textShadow: OUTLINE }}>HauntedToons</div>
    <div style={{ position: 'absolute', top: 200, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 240, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.2 }}>उतारा</div>
    <div style={{ position: 'absolute', top: 500, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#ff3b3b', textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>PART 5</div>
    <div style={{ position: 'absolute', top: 1700, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 62, color: '#f4f4f4', textShadow: OUTLINE }}>आज <span style={{ color: '#ff3b3b' }}>सातवाँ फेरा</span> है।</div>
  </AbsoluteFill>
);
