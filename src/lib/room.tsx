import React from 'react';
import { noise2D } from '@remotion/noise';
import { Charpai, SeatedBackSilhouette } from './props';

// The village room as a wide panorama (2400px) so the camera can turn: corner | door | window | Maa's cot.
// maa = opacity of Maa sitting in the corner facing the wall; maaLean 0..1 tips her head toward the wall.
export const Room: React.FC<{
  t: number; under: number; open: boolean; occupant: 'sleeping' | 'empty' | 'none'; maa: number; maaLean?: number;
}> = ({ t, under, open, occupant, maa, maaLean = 0 }) => {
  const u = under * (0.85 + noise2D('roomFlick', t * 4, 0) * 0.15);
  return (
    <svg viewBox="0 0 2400 1920" width={2400} height={1920} style={{ position: 'absolute', left: 0, top: 0 }}>
      <defs>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8fa6d6" stopOpacity={0.2} />
          <stop offset="100%" stopColor="#8fa6d6" stopOpacity={0} />
        </linearGradient>
        <radialGradient id="rFloorGlow">
          <stop offset="0%" stopColor="#FFB347" stopOpacity={0.6} />
          <stop offset="100%" stopColor="#FFB347" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="spill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5d77ab" stopOpacity={0.4} />
          <stop offset="100%" stopColor="#5d77ab" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="rfloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0c0d11" />
          <stop offset="100%" stopColor="#030304" />
        </linearGradient>
      </defs>
      <rect width={2400} height={1920} fill="#090b11" />
      <polygon points="0,0 440,140 440,1380 0,1700" fill="#05070b" />
      <line x1={440} y1={140} x2={440} y2={1380} stroke="#141a26" strokeWidth={3} />
      <polygon points="0,1700 440,1380 2400,1380 2400,1920 0,1920" fill="url(#rfloor)" />
      {!open ? (
        <g>
          <rect x={760} y={640} width={420} height={740} fill="#150d07" />
          <line x1={970} y1={640} x2={970} y2={1380} stroke="#0a0604" strokeWidth={6} />
          <line x1={970} y1={644} x2={970} y2={1374} stroke="#FFD58A" strokeWidth={2} opacity={u * 0.6} />
          <rect x={760} y={1373} width={420} height={7} fill="#FFD58A" opacity={u} />
          <ellipse cx={970} cy={1392} rx={440} ry={110} fill="url(#rFloorGlow)" opacity={u} />
        </g>
      ) : (
        <g>
          <rect x={760} y={640} width={420} height={740} fill="#18243c" />
          <circle cx={1080} cy={760} r={26} fill="#cfd6e4" opacity={0.6} />
          <rect x={760} y={640} width={64} height={740} fill="#150d07" />
          <rect x={1116} y={640} width={64} height={740} fill="#150d07" />
          <polygon points="760,1380 1180,1380 1540,1920 480,1920" fill="url(#spill)" />
        </g>
      )}
      <rect x={740} y={618} width={460} height={26} fill="#1d130b" />
      <rect x={1500} y={700} width={200} height={220} fill="#2a3956" />
      {[1540, 1580, 1620, 1660].map((x) => <rect key={x} x={x - 4} y={700} width={8} height={220} fill="#07090d" />)}
      <rect x={1490} y={690} width={220} height={240} fill="none" stroke="#1a120a" strokeWidth={16} />
      <Charpai cx={1830} y={1300} w={640} d={190} spread={55} t={t} id="maaCot" occupant={occupant} />
      <polygon points="1500,920 1700,920 2200,1620 1740,1700" fill="url(#beam)" />
      <g opacity={maa} transform={`translate(0 ${-14 * maaLean}) translate(250 1560) scale(${1 - 0.035 * maaLean}) translate(-250 -1560)`}>
        <SeatedBackSilhouette x={250} y={1560} s={0.95} />
      </g>
      <rect y={1770} width={2400} height={150} fill="#0b0805" />
      {Array.from({ length: 60 }).map((_, i) => (
        <line key={i} x1={i * 48 - 200} y1={1790} x2={i * 48 - 60} y2={1920} stroke="#2a2016" strokeWidth={6} opacity={0.6} />
      ))}
      <rect y={1748} width={2400} height={32} fill="#1c120a" />
    </svg>
  );
};
