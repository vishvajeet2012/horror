// Instagram Story (24h, 1080×1920) "a new part is up, go to the profile" card, shared by every story/part.
// Instagram covers the top ~220 px (progress bar, avatar + name) and the bottom ~180 px (reply bar), so all text sits
// between. The arrow at the top-left points at the avatar/name: tapping it opens the profile, where the reel is.
// `picture` is SVG content drawn on the full 1080×1920 canvas, behind the text.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from './fonts';
import { Vignette } from './effects';

const OUTLINE = '0 0 4px #000, 0 0 4px #000, 0 3px 6px #000, 0 0 24px rgba(0,0,0,0.95)';
const RED = '#E0242E';
const redGlow = `0 0 26px rgba(255,40,40,0.65), ${OUTLINE}`;
const center: React.CSSProperties = { position: 'absolute', width: 1080, textAlign: 'center' };

export const StoryPromo: React.FC<{
  picture: React.ReactNode; pictureFilter?: string; badge: string; title: string; titleSize?: number; partLine: string; pill?: string; cta?: string;
}> = ({ picture, pictureFilter, badge, title, titleSize = 158, partLine, pill, cta = 'पूरी रील प्रोफ़ाइल पर 👆' }) => (
  <AbsoluteFill style={{ background: '#05070c' }}>
    <AbsoluteFill style={{ filter: pictureFilter }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">{picture}</svg>
    </AbsoluteFill>
    <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(5,7,12,0.95) 0%, rgba(5,7,12,0.7) 30%, rgba(5,7,12,0) 44%, rgba(5,7,12,0) 66%, rgba(5,7,12,0.88) 78%, rgba(5,7,12,0.97) 100%)' }} />
    <Vignette strength={0.6} />

    <svg width={1080} height={420} viewBox="0 0 1080 420" style={{ position: 'absolute', left: 0, top: 0 }}>
      <path d="M 300 318 C 220 312, 150 280, 128 214" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 10px rgba(255,40,40,0.7))' }} />
      <path d="M 96 246 L 124 196 L 162 238" stroke={RED} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{ position: 'absolute', left: 318, top: 282, fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#fff', textShadow: OUTLINE }}>नाम पर टैप करो</div>

    <div style={{ ...center, top: 400, display: 'flex', justifyContent: 'center' }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 54, color: '#fff', padding: '8px 34px', borderRadius: 40, background: RED, boxShadow: '0 0 40px rgba(224,36,46,0.7)', letterSpacing: 1 }}>{badge}</div>
    </div>
    <div style={{ ...center, top: 500, fontFamily: FONT.title, fontSize: titleSize, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.15 }}>{title}</div>
    <div style={{ ...center, top: Math.round(512 + titleSize * 1.18), fontFamily: FONT.caption, fontWeight: 800, fontSize: 58, color: '#ff3b3b', textShadow: redGlow }}>{partLine}</div>

    {pill ? (
      <div style={{ ...center, top: 1470, display: 'flex', justifyContent: 'center' }}>
        <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 50, color: '#fff', padding: '6px 32px', borderRadius: 14, border: `4px solid ${RED}`, background: 'rgba(120,10,16,0.6)', textShadow: OUTLINE }}>{pill}</div>
      </div>
    ) : null}
    <div style={{ ...center, top: 1575, fontFamily: FONT.caption, fontWeight: 800, fontSize: 64, color: '#f4f4f4', textShadow: OUTLINE }}>{cta}</div>
    <div style={{ ...center, top: 1672, fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#ffffff', textShadow: OUTLINE }}>@hauntedtoons.horror</div>
  </AbsoluteFill>
);
