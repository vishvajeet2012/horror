// Cover for उतारा भाग 1: the utaara at the foot of the crossroads peepal, its diya burning, and behind it
// in the fog a red ghoonghat.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { FogBank, Ghoonghat, Peepal, Utaara } from '../lib/ut';
import { Vignette } from '../lib/effects';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';

export const S5Cover1: React.FC = () => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <rect width={1080} height={1920} fill="#06080d" />
      <rect x={0} y={1300} width={1080} height={620} fill="#0d0a08" />
      <Peepal x={540} y={1330} s={1.15} t={2} id="cvp" light={0.2} />
      <Ghoonghat cx={800} cy={1000} s={0.55} t={2} id="cvg" light={0.5} />
      <FogBank t={3} y={1280} id="cvf" opacity={0.5} spread={130} />
      <Utaara x={500} y={1520} s={1.25} t={2} id="cvu" light={0.85} lit={1} glint={1} />
      <defs>
        <linearGradient id="cvFoot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070c" stopOpacity={0} />
          <stop offset="60%" stopColor="#05070c" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#05070c" stopOpacity={0.97} />
        </linearGradient>
        <linearGradient id="cvTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070c" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#05070c" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={640} fill="url(#cvTop)" />
      <rect x={0} y={1580} width={1080} height={340} fill="url(#cvFoot)" />
    </svg>
    <Vignette strength={0.6} />
    <div style={{ position: 'absolute', top: 150, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6', textShadow: OUTLINE }}>HauntedToons</div>
    <div style={{ position: 'absolute', top: 200, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 240, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.2 }}>उतारा</div>
    <div style={{ position: 'absolute', top: 500, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#ff3b3b', textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>PART 1</div>
    <div style={{ position: 'absolute', top: 1620, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 58, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.3 }}>चौराहे पर पड़ी चीज़…<br /><span style={{ color: '#ff3b3b' }}>कभी मत लाँघना।</span></div>
    <div style={{ position: 'absolute', top: 1800, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#ffffff', textShadow: OUTLINE }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);
