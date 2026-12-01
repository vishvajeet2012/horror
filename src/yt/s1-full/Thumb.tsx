// YouTube thumbnail (16:9) for the one-video cut of "जवाब मत देना", text in Hinglish: Kamla, drowned, climbing out of the
// open well at night, lit red from inside it — grey-green skin and veins, sunken black eyes with a red point in each
// and black tears, her jaw hanging open too far, wet hair over her face dripping, bony fingers hooked over the rim —
// beside "JAWAB MAT DENA!" and "Raat 3:03 par koi naam pukaare…". The rim is left bare (no names).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { FONT } from '../../lib/fonts';
import { Vignette } from '../../lib/effects';
import { DrownedKamla, RimGrip } from '../../lib/kamla';
import { Well } from '../../lib/props3';
import { YT } from '../../lib/yt';

const STROKE = '0 0 6px #000, 0 0 6px #000, 0 5px 10px #000, 0 0 40px rgba(0,0,0,0.95)';
const line = (size: number, color: string, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({
  position: 'absolute', left: 70, width: 1000, top, fontFamily: FONT.caption, fontWeight: 800, fontSize: size, lineHeight: 1,
  color, textShadow: STROKE, WebkitTextStroke: '3px #000', paintOrder: 'stroke fill', ...extra,
});

const S = 0.95; // the 1080x1920 stage, scaled; the well's mouth sits low in the frame
const FEATHER = 'linear-gradient(to right, transparent 0px, #000 240px)';

export const YtS1FullThumb: React.FC = () => (
  <AbsoluteFill style={{ background: 'linear-gradient(90deg, #020306 0%, #05080f 45%, #0b1220 100%)' }}>
    <div style={{ position: 'absolute', left: YT.width - 1080 * S + 60, top: -560, width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: '0 0', WebkitMaskImage: FEATHER, maskImage: FEATHER }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          {/* She is inside the well: only what is above its mouth shows. */}
          <clipPath id="thMouth">
            <rect x={0} y={0} width={1080} height={1150} />
            <ellipse cx={540} cy={1152} rx={252} ry={70} />
          </clipPath>
          <radialGradient id="thRed">
            <stop offset="0%" stopColor="#b3121b" stopOpacity={0.6} />
            <stop offset="100%" stopColor="#b3121b" stopOpacity={0} />
          </radialGradient>
        </defs>
        <Well t={2} tod="night" slab={1} names={false} />
        {/* red light up out of the well */}
        <ellipse cx={540} cy={1120} rx={420} ry={520} fill="url(#thRed)" />
        <g clipPath="url(#thMouth)"><DrownedKamla /></g>
        <RimGrip x={360} y={1196} dir={1} />
        <RimGrip x={720} y={1200} dir={-1} />
      </svg>
    </div>
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.55) 42%, rgba(0,0,0,0) 58%)' }} />
    <Vignette strength={0.65} />
    <div style={{ position: 'absolute', left: 70, top: 90, display: 'flex', gap: 18 }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#fff', padding: '6px 26px', borderRadius: 14, background: '#c3121b', textShadow: STROKE, letterSpacing: 2 }}>▶ FULL STORY</div>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 46, color: '#ffd23a', padding: '6px 22px', borderRadius: 14, background: 'rgba(0,0,0,0.6)', border: '3px solid #ffd23a', textShadow: STROKE }}>😱 Akele mat dekhna</div>
    </div>
    <div style={line(210, '#ffffff', 200)}>JAWAB</div>
    <div style={line(200, '#ff2a2a', 410, { textShadow: `0 0 50px rgba(255,30,30,0.7), ${STROKE}` })}>MAT DENA!</div>
    <div style={line(60, '#ffffff', 660, { lineHeight: 1.25 })}>
      Raat <span style={{ color: '#ff2a2a' }}>3:03</span> par koi<br />naam pukaare…
    </div>
    <div style={{ position: 'absolute', left: 74, bottom: 60, fontFamily: FONT.caption, fontWeight: 800, fontSize: 36, color: '#cfd8e6', letterSpacing: 6, textShadow: STROKE }}>HAUNTED TOONS</div>
  </AbsoluteFill>
);
