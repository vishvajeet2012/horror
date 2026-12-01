// Props added for Part 2+: faces, eyes in the dark, Maa standing at the door, tape recorder, footprints.
import React from 'react';
import { random } from 'remotion';
import { noise2D } from '@remotion/noise';
import { FONT } from './fonts';

// Maa's face, close-up. Married woman: maroon pallu over the head, sindoor in the parting, bindi.
// eyes: open | wide (fear) | closed | white (no iris). look -1..1 moves the irises sideways.
export const Face: React.FC<{
  cx: number; cy: number; s?: number; t: number; morning?: boolean;
  eyes?: 'open' | 'wide' | 'closed' | 'white'; look?: number; bruise?: number; tears?: number; id: string;
  wet?: number; // 0..1 soaked hair hanging over the face, water dripping (the jumpscare)
}> = ({ cx, cy, s = 1, t, morning = false, eyes = 'open', look = 0, bruise = 0, tears = 0, id, wet = 0 }) => {
  const skinA = morning ? '#b78a6d' : '#6a6e7f', skinB = morning ? '#5d3f30' : '#25262f';
  const saree = morning ? '#5e1b24' : '#2a0e14';
  const wide = eyes === 'wide' || eyes === 'white';
  const blink = eyes === 'closed';
  const eyeRy = wide ? 19 : 13;
  const tremble = noise2D(`${id}tr`, t * 9, 0) * (wide ? 2.5 : 0.6);
  return (
    <g transform={`translate(${cx + tremble} ${cy}) scale(${s})`}>
      <defs>
        <radialGradient id={`skin-${id}`} cx="35%" cy="40%" r="75%">
          <stop offset="0%" stopColor={skinA} />
          <stop offset="100%" stopColor={skinB} />
        </radialGradient>
        <radialGradient id={`bruise-${id}`}>
          <stop offset="0%" stopColor="#3b2a6b" stopOpacity={0.85} />
          <stop offset="60%" stopColor="#2d3f7a" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#2d3f7a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`shade-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity={0} />
          <stop offset="45%" stopColor="#000" stopOpacity={0.15} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.88} />
        </linearGradient>
      </defs>
      <path d="M -250 420 C -290 60 -240 -250 0 -295 C 240 -250 290 60 250 420 Z" fill={saree} />
      <path d="M -250 420 C -290 60 -240 -250 0 -295" stroke="#b08a3a" strokeWidth={6} fill="none" opacity={0.5} />
      <ellipse cx={0} cy={10} rx={150} ry={190} fill={`url(#skin-${id})`} />
      <path d="M -150 -40 C -150 -170 -80 -215 0 -218 C 80 -215 150 -170 150 -40 C 120 -120 70 -150 0 -152 C -70 -150 -120 -120 -150 -40 Z" fill="#0c0908" />
      <line x1={0} y1={-216} x2={0} y2={-160} stroke="#c4121b" strokeWidth={7} strokeLinecap="round" />
      {bruise > 0 && <circle cx={42} cy={-112} r={52} fill={`url(#bruise-${id})`} opacity={bruise} />}
      <circle cx={0} cy={-96} r={9} fill="#b3121b" />
      {/* Brows: fear lifts the inner ends. */}
      {[-1, 1].map((sd) => (
        <path key={`b${sd}`} d={wide ? `M ${sd * 22} -96 Q ${sd * 58} -98 ${sd * 96} -70` : `M ${sd * 22} -72 Q ${sd * 58} -84 ${sd * 96} -70`} stroke="#1a1210" strokeWidth={7} fill="none" strokeLinecap="round" />
      ))}
      {[-1, 1].map((sd) => {
        const ex = sd * 58, ey = -36;
        if (blink) return <path key={sd} d={`M ${ex - 30} ${ey} Q ${ex} ${ey + 10} ${ex + 30} ${ey}`} stroke="#1a1210" strokeWidth={5} fill="none" />;
        return (
          <g key={sd}>
            <path d={`M ${ex - 32} ${ey} Q ${ex} ${ey - eyeRy * 2} ${ex + 32} ${ey} Q ${ex} ${ey + eyeRy * 1.6} ${ex - 32} ${ey} Z`} fill={morning ? '#e8e1d6' : '#b8bfcc'} />
            {eyes !== 'white' && (
              <g>
                <circle cx={ex + look * 12} cy={ey - 2} r={wide ? 11 : 14} fill="#24170f" />
                <circle cx={ex + look * 12} cy={ey - 2} r={wide ? 5 : 6} fill="#050302" />
                <circle cx={ex + look * 12 - 4} cy={ey - 7} r={3} fill="#fff" opacity={0.8} />
              </g>
            )}
            <path d={`M ${ex - 32} ${ey} Q ${ex} ${ey - eyeRy * 2} ${ex + 32} ${ey}`} stroke="#120c0a" strokeWidth={4} fill="none" />
          </g>
        );
      })}
      <path d="M -6 -20 Q -16 40 -22 58 Q 0 70 22 58" stroke="#00000055" strokeWidth={5} fill="none" />
      {wide ? (
        // Open, trembling mouth with the corners pulled down.
        <g>
          <ellipse cx={0} cy={112} rx={24} ry={18 + Math.abs(tremble) * 2} fill="#0d0708" />
          <path d="M -34 120 Q -26 104 0 100 Q 26 104 34 120" stroke="#2a1a1c" strokeWidth={4} fill="none" />
        </g>
      ) : (
        <path d="M -38 104 Q 0 100 38 104 Q 0 113 -38 104 Z" fill={morning ? '#6e3530' : '#3a2a30'} />
      )}
      {tears > 0 && [-1, 1].map((sd) => (
        <path key={`t${sd}`} d={`M ${sd * 62} -18 Q ${sd * 70} 40 ${sd * 66} 110`} stroke="#dfe8ff" strokeWidth={3} fill="none" opacity={0.55 * tears} />
      ))}
      <ellipse cx={0} cy={10} rx={150} ry={190} fill={`url(#shade-${id})`} />
      {wet > 0 && (
        <g opacity={wet}>
          {Array.from({ length: 22 }).map((_, i) => {
            // Many thin, wavy, clumped strands rather than a few straight bars.
            const x = -150 + i * 14 + Math.sin(i * 2.3) * 8, len = 150 + ((i * 37) % 5) * 45, wob = Math.sin(t * 2 + i) * 6;
            const k1 = Math.sin(i * 1.7) * 26, k2 = Math.cos(i * 1.3) * 22;
            return (
              <path key={i} d={`M ${x * 0.55} -205 C ${x + k1} -60 ${x + k2 + wob} ${len - 140} ${x + wob + k1 * 0.4} ${len}`}
                stroke="#030303" strokeWidth={3 + (i % 3) * 2.5} fill="none" strokeLinecap="round" opacity={0.92} />
            );
          })}
          {[-120, -40, 70, 125].map((x, i) => {
            const y = 160 + (((t * 260 + i * 97) % 260));
            return <ellipse key={`d${i}`} cx={x} cy={y} rx={4} ry={7} fill="#cfd8e8" opacity={0.7} />;
          })}
        </g>
      )}
    </g>
  );
};

// Only a pair of open, unblinking eyes in a black room. look -1..1 slides the irises.
export const EyesInDark: React.FC<{ cx: number; cy: number; s?: number; look?: number; up?: number }> = ({ cx, cy, s = 1, look = 0, up = 1 }) => (
  <g transform={`translate(${cx} ${cy}) scale(${s})`}>
    <defs>
      <radialGradient id="eyeSkin">
        <stop offset="0%" stopColor="#1b1e27" stopOpacity={0.9} />
        <stop offset="100%" stopColor="#000" stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={0} cy={0} rx={260} ry={120} fill="url(#eyeSkin)" />
    {[-1, 1].map((sd) => {
      const ex = sd * 95;
      return (
        <g key={sd}>
          <path d={`M ${ex - 52} 0 Q ${ex} -38 ${ex + 52} 0 Q ${ex} 30 ${ex - 52} 0 Z`} fill="#7c8496" />
          <circle cx={ex + look * 20} cy={-10 * up} r={17} fill="#0b0807" />
          <circle cx={ex + look * 20 - 5} cy={-10 * up - 6} r={4} fill="#dfe6ff" opacity={0.85} />
          <path d={`M ${ex - 52} 0 Q ${ex} -38 ${ex + 52} 0`} stroke="#000" strokeWidth={5} fill="none" />
        </g>
      );
    })}
  </g>
);

// Maa from behind, standing (saree + pallu over the head). arm 0 = hanging, 1 = raised to (reachX, reachY) in local coords.
export const StandingWoman: React.FC<{ x: number; y: number; s?: number; arm?: number; reachX?: number; reachY?: number; rim?: string }> = ({
  x, y, s = 1, arm = 0, reachX = -10, reachY = -575, rim = '#1d2638',
}) => {
  const hx = 150 + (reachX - 150) * arm, hy = -380 + (reachY + 380) * arm;
  const ex = 175 + (60 - 175) * arm, ey = -520 + (-560 + 520) * arm;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -150 -700 C -195 -500 -215 -200 -235 0 L 235 0 C 215 -200 195 -500 150 -700 Z" fill="#040506" stroke={rim} strokeWidth={3} />
      <path d="M -96 -800 C -102 -912 102 -912 96 -800 C 142 -728 172 -655 162 -560 L -162 -560 C -172 -655 -142 -728 -96 -800 Z" fill="#06070a" stroke={rim} strokeWidth={3} />
      <path d={`M 130 -680 Q ${ex} ${ey} ${hx} ${hy}`} stroke="#040506" strokeWidth={42} strokeLinecap="round" fill="none" />
      <path d={`M 130 -680 Q ${ex} ${ey} ${hx} ${hy}`} stroke={rim} strokeWidth={2} fill="none" opacity={0.7} />
    </g>
  );
};

// Nani's tin trunk with an old tape recorder; reels turn while `playing`.
// chewed 0..1: tape ribbon spilling out of the cassette window.
// label: what is written on the cassette.
export const TapeRecorder: React.FC<{ t: number; playing: boolean; lamp?: number; chewed?: number; label?: string }> = ({ t, playing, lamp = 1, chewed = 0, label = 'आरू के लिए' }) => {
  const ang = playing ? t * 220 : 0;
  const reel = (cx: number, key: string) => (
    <g key={key} transform={`rotate(${ang} ${cx} 1012)`}>
      <circle cx={cx} cy={1012} r={34} fill="#d8cfbd" />
      <circle cx={cx} cy={1012} r={12} fill="#1a1a1a" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <rect key={a} x={cx - 3} y={1012 - 30} width={6} height={18} fill="#1a1a1a" transform={`rotate(${a} ${cx} 1012)`} />
      ))}
    </g>
  );
  return (
    <g>
      <defs>
        <radialGradient id="lampWarm" cx="22%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#c0782c" stopOpacity={0.55 * lamp} />
          <stop offset="100%" stopColor="#c0782c" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#0b0806" />
      {/* open trunk: lid leaning back, body in front */}
      <polygon points="150,560 930,560 1000,860 80,860" fill="#24403f" />
      <polygon points="150,560 930,560 1000,860 80,860" fill="none" stroke="#8a6a2a" strokeWidth={10} />
      <rect x={60} y={860} width={960} height={660} fill="#2c4a48" />
      <rect x={60} y={860} width={960} height={660} fill="none" stroke="#8a6a2a" strokeWidth={12} />
      {[[60, 860], [1020, 860], [60, 1520], [1020, 1520]].map(([cx, cy], i) => <rect key={i} x={cx - 28} y={cy - 28} width={56} height={56} fill="#9a7a32" />)}
      <path d="M 90 900 Q 300 840 540 905 Q 780 860 990 900 L 990 950 L 90 950 Z" fill="#5c2a33" />
      {[200, 420, 650, 880].map((x) => <circle key={x} cx={x} cy={1180 + (x % 3) * 40} r={6} fill="#5a3b1c" opacity={0.7} />)}
      {/* recorder */}
      <g transform="rotate(-4 540 1010)">
        <rect x={230} y={840} width={640} height={340} rx={26} fill="#1b1b1e" stroke="#36363c" strokeWidth={4} />
        {Array.from({ length: 6 }).map((_, i) => (
          <rect key={i} x={262 + i * 52} y={812} width={42} height={36} rx={4} fill={i === 1 && playing ? '#4a4a50' : '#2c2c31'} transform={i === 1 && playing ? 'translate(0 8)' : undefined} />
        ))}
        {Array.from({ length: 48 }).map((_, i) => <circle key={i} cx={278 + (i % 8) * 26} cy={900 + Math.floor(i / 8) * 40} r={6} fill="#0c0c0e" />)}
        <rect x={500} y={930} width={330} height={170} rx={10} fill="#0a0a0c" stroke="#3a3a40" strokeWidth={3} />
        <rect x={520} y={946} width={290} height={140} rx={8} fill="#2a2a2a" />
        <rect x={536} y={956} width={258} height={34} rx={4} fill="#e6dcc3" />
        <text x={665} y={982} textAnchor="middle" fontFamily={FONT.memory} fontSize={26} fill="#3a2a1a">{label}</text>
        {reel(600, 'l')}
        {reel(730, 'r')}
        {chewed > 0 && (
          <g stroke="#3b2414" strokeWidth={5} fill="none" opacity={Math.min(1, chewed * 2)}>
            <path d={`M 650 1080 C 600 ${1110 + 60 * chewed} 720 ${1150 + 90 * chewed} 640 ${1190 + 140 * chewed} S 700 ${1260 + 160 * chewed} 620 ${1300 + 200 * chewed}`} />
            <path d={`M 690 1080 C 760 ${1120 + 50 * chewed} 650 ${1170 + 80 * chewed} 730 ${1210 + 120 * chewed} S 660 ${1270 + 150 * chewed} 720 ${1320 + 170 * chewed}`} />
          </g>
        )}
        <circle cx={845} cy={870} r={9} fill={playing ? '#ff3b2f' : '#3a1210'} />
        {playing && <circle cx={845} cy={870} r={24} fill="#ff3b2f" opacity={0.25} />}
      </g>
      <rect width={1080} height={1920} fill="url(#lampWarm)" />
    </g>
  );
};

// Backward footprints (heel in front, toes behind) along a path from (x0,y0) far to (x1,y1) near.
export const Footprints: React.FC<{ x0: number; y0: number; x1: number; y1: number; n?: number; reveal?: number }> = ({
  x0, y0, x1, y1, n = 9, reveal = 1,
}) => {
  const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI - 90;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => {
        const k = i / (n - 1);
        if (k > reveal) return null;
        const side = i % 2 ? 1 : -1, sc = 0.35 + 0.95 * k;
        const x = x0 + (x1 - x0) * k + side * 26 * sc, y = y0 + (y1 - y0) * k;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${ang + random(`fp${i}`) * 8 - 4}) scale(${sc * 1.35})`}>
            {/* wet rim catching the grey morning light, then the dark print itself */}
            <ellipse cx={0} cy={0} rx={26} ry={50} fill="#7d8796" opacity={0.35} />
            <ellipse cx={0} cy={42} rx={25} ry={27} fill="#7d8796" opacity={0.35} />
            <ellipse cx={0} cy={0} rx={22} ry={46} fill="#120e0b" />
            <ellipse cx={0} cy={40} rx={21} ry={23} fill="#120e0b" />
            {[-16, -8, 0, 8, 15].map((tx, j) => <circle key={j} cx={tx} cy={-58 + Math.abs(tx) * 0.25} r={j === 0 ? 7.5 : 5.5} fill="#120e0b" />)}
            <ellipse cx={-7} cy={-8} rx={5} ry={20} fill="#c4cfdf" opacity={0.3} />
          </g>
        );
      })}
    </g>
  );
};
