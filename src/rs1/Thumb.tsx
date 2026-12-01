// YouTube thumbnail (16:9) for Real Survival Video 1 "बच्चे की आवाज़", channel Hinglish style (like YtS6FullThumb):
// the 14-ft antlered predator towering over tiny Raghav and his torch (the JS3 frame, red-lit, eyes glowing),
// shifted right; on the left, huge "BACHCHE KI AAWAZ!" and the rule "Rona suno… toh MAT JAANA!".
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Grain, Vignette } from '../lib/effects';
import { FONT } from '../lib/fonts';
import { ImposingReveal16x9 } from '../lib/rs-v1';

const STROKE = '0 0 6px #000, 0 0 6px #000, 0 5px 10px #000, 0 0 40px rgba(0,0,0,0.95)';
const line = (size: number, color: string, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({
  position: 'absolute', left: 70, width: 980, top, fontFamily: FONT.caption, fontWeight: 800, fontSize: size, lineHeight: 1.02, color,
  textShadow: STROKE, WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', ...extra,
});

export const RS1Thumb: React.FC = () => (
  <AbsoluteFill style={{ background: '#020306' }}>
    <AbsoluteFill style={{ filter: 'brightness(1.35) contrast(1.15) saturate(1.1)' }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform="translate(600 150) scale(0.8)">
          <ImposingReveal16x9 t={2.2} tiltUp={1} loom={1} slam={0.7} />
        </g>
      </svg>
    </AbsoluteFill>
    {/* Dark fade on the left for the text */}
    <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(2,3,6,0.97) 0%, rgba(2,3,6,0.85) 36%, rgba(2,3,6,0) 60%)' }} />
    <Vignette strength={0.55} />
    <Grain opacity={0.05} />

    <div style={{ position: 'absolute', left: 70, top: 92, display: 'flex' }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 40, letterSpacing: 3, color: '#fff', background: '#c0141c', padding: '6px 22px', borderRadius: 8 }}>
        REAL SURVIVAL · PURI KAHANI
      </div>
    </div>
    <div style={line(150, '#f4f4f4', 190)}>BACHCHE KI</div>
    <div style={line(178, '#ff2a2a', 345, { textShadow: `0 0 40px rgba(255,30,30,0.7), ${STROKE}` })}>AAWAZ!</div>
    <div style={line(66, '#ffd54a', 580)}>Raat ko jungle mein rona suno…</div>
    <div style={line(92, '#ffffff', 668)}>toh <span style={{ color: '#ff2a2a' }}>MAT JAANA!</span></div>
    <div style={{ position: 'absolute', left: 70, top: 830, fontFamily: FONT.caption, fontWeight: 800, fontSize: 38, color: '#cfd8e6', textShadow: STROKE }}>
      🎧 14 FEET… aur woh tumhari aawaz seekh leta hai
    </div>
  </AbsoluteFill>
);
