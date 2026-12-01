// Instagram Story (1080×1920) for a day when two reels went up together: "आज 2 नई रील" with both reel covers side by
// side as posters, and "go to the profile". The covers are the real cover components, scaled down (no image files).
// Text stays clear of Instagram's top bar (~220 px) and reply bar (~180 px).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { Grain, Vignette } from '../lib/effects';
import { S7Cover2 } from '../s7p2/Cover';
import { S5Cover2 } from '../s5p2/Cover';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const RED = '#E0242E';
const center: React.CSSProperties = { position: 'absolute', width: 1080, textAlign: 'center' };
const S = 0.435, W = 1080 * S, H = 1920 * S;

const Poster: React.FC<{ x: number; y: number; tilt: number; label: string; children: React.ReactNode }> = ({ x, y, tilt, label, children }) => (
  <>
    <div style={{ position: 'absolute', left: x, top: y, width: W, height: H, overflow: 'hidden', borderRadius: 18, border: `4px solid ${RED}`, boxShadow: '0 0 50px rgba(224,36,46,0.45), 0 20px 60px rgba(0,0,0,0.9)', transform: `rotate(${tilt}deg)` }}>
      <div style={{ position: 'relative', width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: '0 0' }}>{children}</div>
    </div>
    <div style={{ position: 'absolute', left: x, top: y + H + 26, width: W, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, color: '#fff', textShadow: OUTLINE }}>{label}</div>
  </>
);

export const PromoTwoReels: React.FC = () => (
  <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, #1a0c0a 0%, #07060a 55%, #030304 100%)' }}>
    <Grain opacity={0.07} />
    <Vignette strength={0.55} />

    <svg width={1080} height={420} viewBox="0 0 1080 420" style={{ position: 'absolute', left: 0, top: 0 }}>
      <path d="M 300 318 C 220 312, 150 280, 128 214" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 10px rgba(255,40,40,0.7))' }} />
      <path d="M 96 246 L 124 196 L 162 238" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{ position: 'absolute', left: 318, top: 282, fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#fff', textShadow: OUTLINE }}>नाम पर टैप करो</div>

    <div style={{ ...center, top: 380, display: 'flex', justifyContent: 'center' }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 58, color: '#fff', padding: '8px 38px', borderRadius: 40, background: RED, boxShadow: '0 0 40px rgba(224,36,46,0.7)', letterSpacing: 1 }}>● आज 2 नई रील आईं</div>
    </div>

    <Poster x={48} y={500} tilt={-2.5} label="बत्ती मत बुझाना · भाग 2"><S7Cover2 /></Poster>
    <Poster x={562} y={500} tilt={2.5} label="उतारा · भाग 2"><S5Cover2 /></Poster>

    <div style={{ ...center, top: 1430, fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#f4f4f4', textShadow: OUTLINE }}>दोनों रील प्रोफ़ाइल पर 👆</div>
    <div style={{ ...center, top: 1530, fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#fff', textShadow: OUTLINE }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);
