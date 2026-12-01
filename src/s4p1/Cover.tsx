// Cover for सुरंग 33 भाग 1: one face split down the middle — Dishu on the left, the copy on the right.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { GirlFace, RED, Snow } from '../lib/sr';
import { Vignette } from '../lib/effects';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';

export const S4Cover1: React.FC = () => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <clipPath id="cvL"><rect x={0} y={0} width={540} height={1920} /></clipPath>
        <clipPath id="cvR"><rect x={540} y={0} width={540} height={1920} /></clipPath>
        <linearGradient id="cvBg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a4a63" />
          <stop offset="50%" stopColor="#1a2233" />
          <stop offset="100%" stopColor="#05070c" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#cvBg)" />
      <path d="M 40 1920 L 40 1050 A 500 500 0 0 1 1040 1050 L 1040 1920" stroke="#0b0f18" strokeWidth={50} fill="none" />
      <g clipPath="url(#cvL)"><GirlFace cx={540} cy={1140} s={2.05} t={0} id="cvl" beanie smile={0.5} look={-0.2} blinkSeed={1.5} /></g>
      <g clipPath="url(#cvR)"><GirlFace cx={540} cy={1140} s={2.05} t={0} id="cvr" light="phone" copy={1} smile={0.95} voidEyes /></g>
      <defs>
        <linearGradient id="cvFoot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070c" stopOpacity={0} />
          <stop offset="45%" stopColor="#05070c" stopOpacity={0.85} />
          <stop offset="100%" stopColor="#05070c" stopOpacity={0.95} />
        </linearGradient>
      </defs>
      <rect x={0} y={1420} width={1080} height={500} fill="url(#cvFoot)" />
      <path d="M 540 560 L 528 760 L 552 900 L 526 1080 L 554 1260 L 532 1500 L 540 1920" stroke="#e8eeff" strokeWidth={5} fill="none" opacity={0.8} />
      <Snow t={2} n={40} wind={0} opacity={0.4} />
    </svg>
    <Vignette strength={0.7} />
    <div style={{ position: 'absolute', top: 150, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#cfd8e6', textShadow: OUTLINE }}>HauntedToons</div>
    <div style={{ position: 'absolute', top: 210, width: 1080, textAlign: 'center', fontFamily: FONT.title, fontSize: 210, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.2 }}>सुरंग 33</div>
    <div style={{ position: 'absolute', top: 470, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#ff3b3b', textShadow: `0 0 24px rgba(255,40,40,0.6), ${OUTLINE}` }}>भाग 1/5 · दो हाथ</div>
    <div style={{ position: 'absolute', top: 1580, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 58, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.3 }}>अँधेरे में कोई हाथ माँगे…<br /><span style={{ color: '#ff3b3b' }}>तो मत देना।</span></div>
    <div style={{ position: 'absolute', top: 1760, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#ffffff', textShadow: OUTLINE }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);
