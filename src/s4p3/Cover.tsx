// Cover for सुरंग 33 भाग 3: the taxi's rear-view mirror — and her in it, right behind his shoulder.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { Mirror } from '../lib/sr-p3';
import { Vignette } from '../lib/effects';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';

export const S4Cover3: React.FC = () => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <g transform="translate(0 420)"><Mirror t={2} zoom={1} close={1} /></g>
      <rect x={0} y={0} width={1080} height={430} fill="#05070c" />
    </svg>
    <Vignette strength={0.7} />
    <div style={{ position: 'absolute', top: 150, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6', textShadow: OUTLINE }}>HauntedToons</div>
    <div style={{ position: 'absolute', top: 210, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 210, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.2 }}>सुरंग 33</div>
    <div style={{ position: 'absolute', top: 470, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#ff3b3b', textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>भाग 3/5 · बड़ोग</div>
    <div style={{ position: 'absolute', top: 1560, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 100, color: '#ff3b3b', textShadow: `0 0 26px rgba(255,40,40,0.6), ${OUTLINE}` }}>अंदर कौन रहेगा?</div>
    <div style={{ position: 'absolute', top: 1760, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#ffffff', textShadow: OUTLINE }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);
