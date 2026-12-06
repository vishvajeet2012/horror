// Story 9 (आईना मत देखना): reel cover (Hindi) and the Instagram Story "new part is up" card (Hinglish).
// P1 picture: the black phone screen with Kabir's reflection staring back, eyes open (the takeaway fear: the
// viewer's own phone). No spoilers: no Chinki, no hand, no Dadi.
// Cover text stays inside the profile grid's 3:4 crop (y 240–1680).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../lib/fonts';
import { Vignette } from '../lib/effects';
import { S9PhoneFaceScene } from '../lib/s9-scenes';

type Part = 1;

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const RED = '#E0242E';
const redGlow = `0 0 26px rgba(255,40,40,0.65), ${OUTLINE}`;
const center: React.CSSProperties = { position: 'absolute', width: 1080, textAlign: 'center' };

const COVER_TEXT: Record<Part, { pill: string; line1: string; line2: string; storyPill: string }> = {
  1: { pill: 'देरी: 0/7', line1: 'आपने पलक झपकाई…', line2: 'स्क्रीन वाले ने नहीं।', storyPill: 'Deri 0/7 · 7 = andar' },
};

const Picture: React.FC<{ part: Part; story?: boolean }> = ({ story = false }) => (
  <g transform={`translate(0 ${story ? 120 : 20})`}>
    <S9PhoneFaceScene t={1.2} refEyes={1} stare={1} grin={0.85} lanternLight={0.8} />
  </g>
);

const LIFT = 'brightness(1.3) contrast(1.1)';

export const S9Cover: React.FC<{ part: Part }> = ({ part }) => {
  const c = COVER_TEXT[part];
  return (
    <AbsoluteFill style={{ background: '#05070c' }}>
      <AbsoluteFill style={{ filter: LIFT }}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Picture part={part} /></svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(5,7,12,0.96) 0%, rgba(5,7,12,0.85) 22%, rgba(5,7,12,0.2) 36%, rgba(5,7,12,0) 42%, rgba(5,7,12,0) 66%, rgba(5,7,12,0.85) 74%, rgba(5,7,12,0.97) 100%)' }} />
      <Vignette strength={0.5} />
      <div style={{ ...center, top: 262, fontFamily: FONT.title, fontSize: 150, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.15 }}>आईना मत देखना</div>
      <div style={{ ...center, top: 462, fontFamily: FONT.caption, fontWeight: 800, fontSize: 70, color: '#ff3b3b', textShadow: redGlow, letterSpacing: 2 }}>PART {part}</div>
      <div style={{ position: 'absolute', left: 760, top: 466, width: 104, height: 104, borderRadius: 52, border: `6px solid ${RED}`, background: 'rgba(10,4,6,0.85)', color: '#fff', fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', textShadow: OUTLINE }}>18+</div>
      <div style={{ ...center, top: 570, display: 'flex', justifyContent: 'center' }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#fff', padding: '6px 30px', borderRadius: 14, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.6)', textShadow: OUTLINE }}>🔴 {c.pill}</div>
      </div>
      <div style={{ ...center, top: 1390, fontFamily: FONT.caption, fontWeight: 800, fontSize: 62, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.32 }}>
        {c.line1}<br /><span style={{ color: '#ff3b3b', textShadow: redGlow }}>{c.line2}</span>
      </div>
      <div style={{ ...center, top: 1600, fontFamily: FONT.caption, fontWeight: 800, fontSize: 38, color: '#ffffff', opacity: 0.8, textShadow: OUTLINE }}>@hauntedtoons.horror</div>
    </AbsoluteFill>
  );
};

// Instagram Story card, Hinglish (Roman) text; the series title stays in Devanagari like on the reels.
// Instagram covers the top ~220 px and the bottom ~180 px. The arrow points at the avatar/name (opens the profile).
export const S9Story: React.FC<{ part: Part }> = ({ part }) => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <AbsoluteFill style={{ filter: LIFT }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Picture part={part} story /></svg>
    </AbsoluteFill>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(5,7,12,0.95) 0%, rgba(5,7,12,0.78) 40%, rgba(5,7,12,0) 50%, rgba(5,7,12,0) 70%, rgba(5,7,12,0.88) 78%, rgba(5,7,12,0.97) 100%)' }} />
    <Vignette strength={0.55} />

    <svg width={1080} height={420} viewBox="0 0 1080 420" style={{ position: 'absolute', left: 0, top: 0 }}>
      <path d="M 300 318 C 220 312, 150 280, 128 214" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 10px rgba(255,40,40,0.7))' }} />
      <path d="M 96 246 L 124 196 L 162 238" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{ position: 'absolute', left: 318, top: 282, fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#fff', textShadow: OUTLINE }}>Naam pe tap karo</div>

    <div style={{ ...center, top: 400, display: 'flex', justifyContent: 'center' }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 54, color: '#fff', padding: '8px 36px', borderRadius: 40, background: RED, boxShadow: '0 0 40px rgba(224,36,46,0.7)', letterSpacing: 2 }}>● NAYI KAHANI AA GAYI</div>
    </div>
    <div style={{ ...center, top: 522, fontFamily: FONT.title, fontSize: 138, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.15 }}>आईना मत देखना</div>
    <div style={{ ...center, top: 700, fontFamily: FONT.caption, fontWeight: 800, fontSize: 38, color: '#cfd8e6', textShadow: OUTLINE, letterSpacing: 6 }}>AAINA MAT DEKHNA</div>
    <div style={{ ...center, top: 752, fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#ff3b3b', textShadow: redGlow, letterSpacing: 3 }}>PART {part}</div>

    <div style={{ ...center, top: 1470, display: 'flex', justifyContent: 'center' }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#fff', padding: '6px 34px', borderRadius: 14, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.6)', textShadow: OUTLINE }}>{COVER_TEXT[part].storyPill}</div>
    </div>
    <div style={{ ...center, top: 1575, fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#f4f4f4', textShadow: OUTLINE }}>Profile pe jaake dekho 👆</div>
    <div style={{ ...center, top: 1672, fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#ffffff', textShadow: OUTLINE }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);
