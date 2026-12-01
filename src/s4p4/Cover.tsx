// Cover for सुरंग 33 भाग 4: pitch-dark tunnel, her phone a speck of light far away — and her face at your ear.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { GirlFace } from '../lib/sr';
import { Vignette } from '../lib/effects';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';

export const S4Cover4: React.FC = () => (
  <AbsoluteFill style={{ background: '#020306' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <path d="M 0 1920 L 0 700 Q 540 360 1080 700 L 1080 1920" stroke="#0d1119" strokeWidth={60} fill="none" />
      <circle cx={360} cy={1060} r={70} fill="#c8d6ff" opacity={0.1} />
      <rect x={354} y={1050} width={12} height={20} rx={2} fill="#dfe8ff" opacity={0.8} />
      <GirlFace cx={900} cy={1180} s={2.4} t={0} id="cv4" light="phone" copy={1} talk={1} voidEyes body={false} />
    </svg>
    <Vignette strength={0.6} />
    <div style={{ position: 'absolute', top: 150, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6', textShadow: OUTLINE }}>HauntedToons</div>
    <div style={{ position: 'absolute', top: 210, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 210, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.2 }}>सुरंग 33</div>
    <div style={{ position: 'absolute', top: 470, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#ff3b3b', textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>भाग 4/5 · भूलना</div>
    <div style={{ position: 'absolute', top: 1560, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 92, color: '#ff3b3b', textShadow: `0 0 26px rgba(255,40,40,0.6), ${OUTLINE}` }}>दो आवाज़ें… एक दिशु</div>
    <div style={{ position: 'absolute', top: 1760, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#ffffff', textShadow: OUTLINE }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);
