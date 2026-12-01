// Cover for सुरंग 33 भाग 5 (finale): "Apvarg", out of the tunnel at sunrise, smiling — eyes catching the light.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { ManFace } from '../lib/kp-people';
import { TunnelMouth } from '../lib/sr';
import { Vignette } from '../lib/effects';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';

export const S4Cover5: React.FC = () => (
  <AbsoluteFill style={{ background: '#d9b2b8' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <g transform="translate(540 1300) scale(1.9) translate(-540 -1300)"><TunnelMouth t={0} cx={540} cy={1360} s={1} night={0.25} /></g>
      <ManFace cx={540} cy={1020} s={1.55} t={0} id="cv5" smile={0.9} eyes="shine" look={0} />
      <rect x={0} y={0} width={1080} height={600} fill="#05070c" opacity={0.55} />
    </svg>
    <Vignette strength={0.7} />
    <div style={{ position: 'absolute', top: 150, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6', textShadow: OUTLINE }}>HauntedToons</div>
    <div style={{ position: 'absolute', top: 210, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 210, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.2 }}>सुरंग 33</div>
    <div style={{ position: 'absolute', top: 470, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 60, color: '#ff3b3b', textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>भाग 5/5 · FINALE</div>
    <div style={{ position: 'absolute', top: 1580, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 100, color: '#ff3b3b', textShadow: `0 0 26px rgba(255,40,40,0.6), ${OUTLINE}` }}>कौन बाहर आया?</div>
    <div style={{ position: 'absolute', top: 1760, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#ffffff', textShadow: OUTLINE }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);
