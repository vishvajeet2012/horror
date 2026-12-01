// YouTube Thumbnail (1920x1080) for Real Haunted Places Video 1 — Begunkodor Station (Purulia, WB).
// Hinglish Roman copy per rustgraph-memory yt-meta-hinglish preference + clearly visible yellow platform board & tall track shadow!
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Grain, Vignette } from '../lib/effects';
import { FONT } from '../lib/fonts';
import { PlatformStandoffClimax16x9 } from '../lib/rp-v1';

const STROKE = '0 0 6px #000, 0 0 6px #000, 0 5px 10px #000, 0 0 40px rgba(0,0,0,0.95)';
const line = (size: number, color: string, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({
  position: 'absolute',
  left: 68,
  width: 980,
  top,
  fontFamily: FONT.caption,
  fontWeight: 800,
  fontSize: size,
  lineHeight: 1.03,
  color,
  textShadow: STROKE,
  WebkitTextStroke: '3px #000',
  paintOrder: 'stroke fill',
  ...extra,
});

export const RP1Thumb: React.FC = () => (
  <AbsoluteFill style={{ background: '#0e1624' }}>
    <AbsoluteFill style={{ filter: 'brightness(1.18) contrast(1.1) saturate(1.08)' }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <g transform="translate(315 48) scale(0.92)">
          <PlatformStandoffClimax16x9 t={1.5} mode="standoff" shadowChase={0.75} />
        </g>
      </svg>
    </AbsoluteFill>
    {/* Left side legible dark fade for crisp Hinglish typography while right side shows glowing station & shadows */}
    <AbsoluteFill style={{ background: 'linear-gradient(90deg, rgba(6,10,18,0.96) 0%, rgba(6,10,18,0.82) 38%, rgba(6,10,18,0) 64%)' }} />
    <Vignette strength={0.48} />
    <Grain opacity={0.05} />

    <div style={{ position: 'absolute', left: 68, top: 88, display: 'flex' }}>
      <div
        style={{
          fontFamily: FONT.caption,
          fontWeight: 800,
          fontSize: 38,
          letterSpacing: 3,
          color: '#fff',
          background: '#c0141c',
          padding: '8px 24px',
          borderRadius: 8,
        }}
      >
        GOOGLE MAPS HAUNTED PLACE
      </div>
    </div>
    <div style={line(134, '#f4f4f4', 185)}>BEGUNKODOR</div>
    <div style={line(156, '#ff2a2a', 330, { textShadow: `0 0 40px rgba(255,30,30,0.7), ${STROKE}` })}>STATION!</div>
    <div style={line(64, '#ffd54a', 555)}>42 saal ek train bhi</div>
    <div style={line(86, '#ffffff', 640)}>kyun <span style={{ color: '#ff2a2a' }}>NAHI RUKI?</span></div>
    <div style={{ position: 'absolute', left: 68, top: 815, fontFamily: FONT.caption, fontWeight: 800, fontSize: 36, color: '#dce8f8', textShadow: STROKE }}>
      🎧 Raat 11:47 PM… jab ghanti khud bajti hai
    </div>
  </AbsoluteFill>
);

