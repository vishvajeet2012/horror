// Cover for सुरंग 33 भाग 2: Dishu under a Mall Road lamp in the snow — and no shadow at her feet.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { MallRoad } from '../lib/sr-p2';
import { Vignette } from '../lib/effects';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';

export const S4Cover2: React.FC = () => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <MallRoad t={1.3} t0={0} feet={0.42} rec={false} />
      <defs>
        <linearGradient id="c2Top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070c" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#05070c" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={1080} height={760} fill="url(#c2Top)" />
    </svg>
    <Vignette strength={0.7} />
    <div style={{ position: 'absolute', top: 150, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6', textShadow: OUTLINE }}>HauntedToons</div>
    <div style={{ position: 'absolute', top: 210, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 210, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.2 }}>सुरंग 33</div>
    <div style={{ position: 'absolute', top: 470, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#ff3b3b', textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>भाग 2/5 · परछाईं</div>
    <div style={{ position: 'absolute', top: 1600, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 96, color: '#ff3b3b', textShadow: `0 0 26px rgba(255,40,40,0.6), ${OUTLINE}` }}>परछाईं कहाँ है?</div>
    <div style={{ position: 'absolute', top: 1760, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#ffffff', textShadow: OUTLINE }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);
