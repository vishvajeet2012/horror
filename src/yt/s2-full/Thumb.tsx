// YouTube thumbnail (16:9) for the one-video cut of "कठपुतली", text in Hinglish like the Story 1 thumbnail:
// the Sutradhar's carved wooden face (one eye stretched wide, the bone whistle in his teeth) lamp-lit on the right,
// red puppet threads dropping from the top onto the title, "KATHPUTLI BANA DIYA!" and the hook line.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../../lib/fonts';
import { Vignette } from '../../lib/effects';
import { SutradharFace } from '../../lib/kp-part5';
import { YT } from '../../lib/yt';

const STROKE = '0 0 6px #000, 0 0 6px #000, 0 5px 10px #000, 0 0 40px rgba(0,0,0,0.95)';
const line = (size: number, color: string, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({
  position: 'absolute', left: 70, width: 1000, top, fontFamily: FONT.caption, fontWeight: 800, fontSize: size, lineHeight: 1,
  color, textShadow: STROKE, WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', ...extra,
});

const S = 0.95;
const FEATHER = 'linear-gradient(to right, transparent 0px, #000 260px)';

export const YtS2FullThumb: React.FC = () => (
  <AbsoluteFill style={{ background: 'linear-gradient(90deg, #030202 0%, #0c0604 45%, #1a0c06 100%)' }}>
    <div style={{ position: 'absolute', left: YT.width - 1080 * S + 60, top: -315, width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: '0 0', WebkitMaskImage: FEATHER, maskImage: FEATHER }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <SutradharFace t={2} whistle={1} />
        {/* red glow from below, like the lamp in the karkhana */}
        <defs>
          <radialGradient id="ytS2Red" cx="50%" cy="90%" r="70%">
            <stop offset="0%" stopColor="#b3121b" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#b3121b" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#ytS2Red)" />
      </svg>
    </div>
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.55) 44%, rgba(0,0,0,0) 60%)' }} />
    <Vignette strength={0.6} />
    {/* Puppet threads dropping onto the title. */}
    <svg width={YT.width} height={YT.height} viewBox={`0 0 ${YT.width} ${YT.height}`} style={{ position: 'absolute', inset: 0 }}>
      {[[150, 228], [430, 232], [700, 226], [960, 234]].map(([x, y], i) => (
        <g key={i}>
          <line x1={x + (i % 2 ? 14 : -10)} y1={0} x2={x} y2={y} stroke="#e0242e" strokeWidth={4} opacity={0.85} style={{ filter: 'drop-shadow(0 0 6px rgba(255,40,40,0.8))' }} />
          <circle cx={x} cy={y} r={7} fill="#e0242e" />
        </g>
      ))}
    </svg>
    <div style={{ position: 'absolute', left: 70, top: 60, display: 'flex', gap: 18 }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#fff', padding: '6px 26px', borderRadius: 14, background: '#c3121b', textShadow: STROKE, letterSpacing: 2 }}>▶ FULL STORY</div>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#ffd23a', padding: '6px 22px', borderRadius: 14, background: 'rgba(0,0,0,0.6)', border: '3px solid #ffd23a', textShadow: STROKE }}>😱 Akele mat dekhna</div>
    </div>
    <div style={line(200, '#ffffff', 200)}>KATHPUTLI</div>
    <div style={line(180, '#ff2a2a', 420, { textShadow: `0 0 50px rgba(255,30,30,0.7), ${STROKE}` })}>BANA DIYA!</div>
    <div style={line(58, '#ffffff', 650, { lineHeight: 1.25 })}>
      ₹500 ka kamra… aur kalai par<br /><span style={{ color: '#ff2a2a' }}>LAAL DHAAGA</span>
    </div>
    <div style={{ position: 'absolute', left: 74, bottom: 60, fontFamily: FONT.caption, fontWeight: 800, fontSize: 36, color: '#cfd8e6', letterSpacing: 6, textShadow: STROKE }}>HAUNTED TOONS</div>
  </AbsoluteFill>
);
