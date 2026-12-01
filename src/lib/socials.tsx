// The reels' (1080x1920) pointers to the page on both platforms: a small watermark on every frame, and the
// handle + YouTube channel on the end card.
import React from 'react';
import { FONT } from './fonts';
import { CHANNEL, HANDLE, OUTLINE } from './yt';

export const ReelBrand: React.FC<{ top?: number }> = ({ top = 132 }) => (
  <div style={{ position: 'absolute', top, width: 1080, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, color: '#ffffff', opacity: 0.55, textShadow: OUTLINE, letterSpacing: 1, lineHeight: 1.15 }}>
    <div style={{ fontSize: 32 }}><span style={{ color: '#ff4a4a' }}>◉</span> {HANDLE}</div>
    <div style={{ fontSize: 24 }}><span style={{ color: '#ff4a4a' }}>▶</span> YouTube · Instagram</div>
  </div>
);

export const ReelSocials: React.FC<{ top: number; opacity: number }> = ({ top, opacity }) => (
  <div style={{ position: 'absolute', top, width: 1080, textAlign: 'center', opacity, fontFamily: FONT.caption, fontWeight: 800, color: '#f4f4f4', textShadow: OUTLINE, lineHeight: 1.3 }}>
    <div style={{ fontSize: 62 }}>{HANDLE}</div>
    <div style={{ fontSize: 40, color: '#cfd8e6' }}><span style={{ color: '#ff3b3b' }}>▶</span> YouTube: {CHANNEL}</div>
  </div>
);
