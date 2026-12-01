// YouTube thumbnail (16:9) for the Story 5 "उतारा" trailer, text in Hinglish (Roman script): the trailer's own
// rule — "Raat ko is PEEPAL ke paas mat rukna!" — beside the lone peepal in a lightning flash, two red eyes in
// its dark canopy. Like the trailer, nothing that says whose story it is.
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../../lib/fonts';
import { Vignette } from '../../lib/effects';
import { LonePeepal } from '../../lib/ut-t';
import { YT } from '../../lib/yt';

const STROKE = '0 0 6px #000, 0 0 6px #000, 0 5px 10px #000, 0 0 40px rgba(0,0,0,0.95)';
const line = (size: number, color: string, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({
  position: 'absolute', left: 70, width: 1000, top, fontFamily: FONT.caption, fontWeight: 800, fontSize: size, lineHeight: 1,
  color, textShadow: STROKE, WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', letterSpacing: 1, ...extra,
});

const S = 0.82; // the 1080x1920 stage, scaled so the whole tree fits the frame's height
const FEATHER = 'linear-gradient(to right, transparent 0px, #000 280px)';

export const YtS5Thumb: React.FC = () => (
  <AbsoluteFill style={{ background: 'linear-gradient(90deg, #020308 0%, #060a16 45%, #0e1630 100%)' }}>
    {/* Lightning glow behind the tree. */}
    <div style={{ position: 'absolute', left: 1000, top: -200, width: 1100, height: 1100, borderRadius: '50%', background: 'radial-gradient(circle, rgba(200,220,255,0.55) 0%, rgba(120,150,230,0.18) 40%, rgba(0,0,0,0) 70%)' }} />
    <div style={{ position: 'absolute', left: YT.width - 1080 * S + 40, top: -40, width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: '0 0', WebkitMaskImage: FEATHER, maskImage: FEATHER }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <LonePeepal t={3} id="th" light={0.55} />
        {/* A bolt down the sky to the canopy. */}
        <path d="M 980 0 L 900 150 L 950 160 L 840 320 L 890 330 L 760 470" stroke="#eef4ff" strokeWidth={9} fill="none" strokeLinejoin="round" opacity={0.95} />
        <path d="M 980 0 L 900 150 L 950 160 L 840 320 L 890 330 L 760 470" stroke="#9fc0ff" strokeWidth={26} fill="none" strokeLinejoin="round" opacity={0.25} />
        {/* Two red eyes in the dark of the canopy. */}
        <defs>
          <radialGradient id="thEye">
            <stop offset="0%" stopColor="#ff3030" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#ff0000" stopOpacity={0} />
          </radialGradient>
        </defs>
        {[-46, 46].map((dx) => (
          <g key={dx}>
            <circle cx={540 + dx} cy={330} r={46} fill="url(#thEye)" />
            <ellipse cx={540 + dx} cy={330} rx={18} ry={9} fill="#ff2a2a" transform={`rotate(${dx > 0 ? -12 : 12} ${540 + dx} 330)`} />
            <ellipse cx={540 + dx} cy={330} rx={7} ry={6} fill="#fff2f2" />
          </g>
        ))}
      </svg>
    </div>
    {/* The flash lighting up the sky around the bolt. */}
    <div style={{ position: 'absolute', left: 1380, top: -380, width: 900, height: 900, borderRadius: '50%', background: 'radial-gradient(circle, rgba(210,225,255,0.5) 0%, rgba(140,170,255,0.15) 45%, rgba(0,0,0,0) 70%)', mixBlendMode: 'screen' }} />
    {/* Darken behind the words. */}
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0) 62%)' }} />
    <Vignette strength={0.7} />
    <div style={line(40, '#cfd8e6', 110, { letterSpacing: 4 })}>HAUNTEDTOONS · NAYI HORROR STORY</div>
    <div style={line(124, '#ffffff', 190)}>RAAT KO IS</div>
    <div style={line(232, '#ff2a2a', 318, { textShadow: `0 0 50px rgba(255,30,30,0.7), ${STROKE}` })}>PEEPAL</div>
    <div style={line(104, '#ffffff', 572)}>KE PAAS MAT</div>
    <div style={line(150, '#ffffff', 690)}>RUKNA!</div>
    <div style={{ position: 'absolute', left: 70, top: 880, display: 'flex', gap: 20, alignItems: 'center' }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 54, color: '#fff', padding: '6px 30px', borderRadius: 14, background: '#c3121b', textShadow: STROKE, letterSpacing: 2 }}>▶ TRAILER</div>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#ffd23a', textShadow: STROKE }}>Jald aa rahi hai…</div>
    </div>
  </AbsoluteFill>
);
