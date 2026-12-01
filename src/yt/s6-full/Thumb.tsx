// YouTube thumbnail (16:9) for the one-video cut of "चौथा कंधा", in the channel's Hinglish style:
// three wet-shrouded bearers emerging out of the foggy Banaras lane at night with heads lifted toward camera
// (faint red points deep in their sunken eye hollows) and the bier's empty fourth corner glowing crimson
// beside the cracked blue door, paired with "CHAUTHA KANDHA!" and "Darwaze ki taraf pair… sirf MURDON ke!".
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Grain, Vignette } from '../../lib/effects';
import { FONT } from '../../lib/fonts';
import { BanarasDoor, Bearer } from '../../lib/ck-t';
import { YT } from '../../lib/yt';

const STROKE = '0 0 6px #000, 0 0 6px #000, 0 5px 10px #000, 0 0 40px rgba(0,0,0,0.95)';
const line = (size: number, color: string, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({
  position: 'absolute',
  left: 70,
  width: 1020,
  top,
  fontFamily: FONT.caption,
  fontWeight: 800,
  fontSize: size,
  lineHeight: 1,
  color,
  textShadow: STROKE,
  WebkitTextStroke: '3px #000',
  paintOrder: 'stroke fill',
  ...extra,
});

const S = 0.96;
const FEATHER = 'linear-gradient(to right, transparent 0px, #000 260px)';

export const YtS6FullThumb: React.FC = () => (
  <AbsoluteFill style={{ background: 'linear-gradient(90deg, #020306 0%, #060912 45%, #0c1222 100%)' }}>
    {/* Right-side artwork: Banaras doorway crack + three shrouded bearers + glowing empty 4th corner */}
    <div
      style={{
        position: 'absolute',
        left: YT.width - 1080 * S + 70,
        top: -320,
        width: 1080,
        height: 1920,
        transform: `scale(${S})`,
        transformOrigin: '0 0',
        WebkitMaskImage: FEATHER,
        maskImage: FEATHER,
      }}
    >
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <radialGradient id="s6thGlow" cx="56%" cy="56%" r="54%">
            <stop offset="0%" stopColor="#1b263d" stopOpacity={0.9} />
            <stop offset="60%" stopColor="#090d18" stopOpacity={0.65} />
            <stop offset="100%" stopColor="#03050a" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="s6thRed">
            <stop offset="0%" stopColor="#ff1e27" stopOpacity={0.85} />
            <stop offset="45%" stopColor="#b3121b" stopOpacity={0.45} />
            <stop offset="100%" stopColor="#b3121b" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="s6thFog">
            <stop offset="0%" stopColor="#93a7c8" stopOpacity={0.28} />
            <stop offset="100%" stopColor="#93a7c8" stopOpacity={0} />
          </radialGradient>
        </defs>

        <rect width={1080} height={1920} fill="#04060b" />
        <rect width={1080} height={1920} fill="url(#s6thGlow)" />

        {/* Distant Banaras doorway with eerie warm crack behind them */}
        <g transform="translate(150 90) scale(0.76)" opacity={0.62}>
          <BanarasDoor t={2} under={0.95} crack={0.75} dark={0.25} />
        </g>

        {/* Cold lane mist layers */}
        <ellipse cx={560} cy={1280} rx={680} ry={220} fill="url(#s6thFog)" />
        <ellipse cx={420} cy={1460} rx={620} ry={170} fill="url(#s6thFog)" />

        {/* Back-left and back-right shrouded bearers */}
        <g transform="translate(275 1355) scale(1.06)">
          <Bearer id="thb1" lift={1} light={0.55} glint={0.85} />
        </g>
        <g transform="translate(795 1345) scale(1.08)">
          <Bearer id="thb2" lift={1} light={0.58} glint={0.85} />
        </g>

        {/* The white shrouded bier + bamboo poles resting on 3 shoulders, empty 4th corner on right-front */}
        <g>
          {/* Main poles */}
          <line x1={230} y1={780} x2={795} y2={785} stroke="#7d5c38" strokeWidth={20} strokeLinecap="round" />
          <line x1={380} y1={910} x2={870} y2={1190} stroke="#6b4d2e" strokeWidth={22} strokeLinecap="round" />
          {/* Shroud-wrapped body across the bier */}
          <path d="M 275 815 Q 520 710 745 815 Q 785 880 515 895 Q 290 890 275 815 Z" fill="#dcd6c6" />
          <path d="M 320 818 Q 515 745 710 818" stroke="#a69e8c" strokeWidth={9} fill="none" opacity={0.65} />
          {/* Wilted marigold garlands draped across the shroud */}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <circle
              key={i}
              cx={340 + i * 44}
              cy={805 + Math.sin(i * 0.65) * 18}
              r={10}
              fill={i % 2 ? '#e67e1c' : '#eab526'}
              opacity={0.92}
            />
          ))}
        </g>

        {/* Center front shrouded bearer looming huge, eyes glinting red */}
        <g transform="translate(495 1545) scale(1.32)">
          <Bearer id="thb3" lift={1} light={0.82} glint={1} />
        </g>

        {/* Crimson curse glow around the empty 4th bamboo corner */}
        <ellipse cx={845} cy={1175} rx={260} ry={260} fill="url(#s6thRed)" style={{ mixBlendMode: 'screen' }} />
        <circle cx={858} cy={1182} r={22} fill="#ff3030" opacity={0.65} />
        <ellipse cx={520} cy={1480} rx={520} ry={340} fill="url(#s6thRed)" opacity={0.45} style={{ mixBlendMode: 'screen' }} />
      </svg>
    </div>

    {/* Dark left vignette backdrop so text pops at small phone sizes */}
    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.62) 44%, rgba(0,0,0,0) 62%)' }} />
    <Vignette strength={0.62} />
    <Grain opacity={0.05} />

    {/* Top hook badges matching Story 1 & Story 2 YouTube thumbnails */}
    <div style={{ position: 'absolute', left: 70, top: 72, display: 'flex', gap: 18 }}>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#fff', padding: '6px 26px', borderRadius: 14, background: '#c3121b', textShadow: STROKE, letterSpacing: 2 }}>
        ▶ FULL STORY
      </div>
      <div style={{ fontFamily: FONT.caption, fontWeight: 800, fontSize: 44, color: '#ffd23a', padding: '6px 22px', borderRadius: 14, background: 'rgba(0,0,0,0.65)', border: '3px solid #ffd23a', textShadow: STROKE }}>
        😱 Akele mat dekhna
      </div>
    </div>

    {/* Main title */}
    <div style={line(202, '#ffffff', 190)}>CHAUTHA</div>
    <div style={line(200, '#ff2a2a', 398, { textShadow: `0 0 54px rgba(255,30,30,0.75), ${STROKE}` })}>
      KANDHA!
    </div>

    {/* Shoulder count + Rule hook */}
    <div style={{ position: 'absolute', left: 70, top: 642, display: 'flex', alignItems: 'center', gap: 18 }}>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '8px 22px',
          borderRadius: 12,
          background: 'rgba(130, 12, 18, 0.72)',
          border: '3px solid #ff3b3b',
          fontFamily: FONT.caption,
          fontWeight: 800,
          fontSize: 38,
          color: '#fff',
          textShadow: STROKE,
        }}
      >
        <span>कंधे 3/4</span>
        <span style={{ display: 'inline-flex', gap: 6 }}>
          <span style={{ width: 12, height: 24, borderRadius: 3, background: '#fff' }} />
          <span style={{ width: 12, height: 24, borderRadius: 3, background: '#fff' }} />
          <span style={{ width: 12, height: 24, borderRadius: 3, background: '#fff' }} />
          <span style={{ width: 12, height: 24, borderRadius: 3, background: '#ff2a2a', boxShadow: '0 0 12px #ff2a2a' }} />
        </span>
      </div>
    </div>

    <div style={line(58, '#ffffff', 735, { lineHeight: 1.28 })}>
      Darwaze ki taraf pair…<br />
      <span style={{ color: '#ff2a2a' }}>sirf MURDON ke hote hain!</span>
    </div>

    <div style={{ position: 'absolute', left: 74, bottom: 54, fontFamily: FONT.caption, fontWeight: 800, fontSize: 36, color: '#cfd8e6', letterSpacing: 6, textShadow: STROKE }}>
      HAUNTED TOONS
    </div>
  </AbsoluteFill>
);

