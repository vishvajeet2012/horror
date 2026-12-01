// Props added for Part 5: Kamla's face, the voice waveform.
import React from 'react';
import { noise2D } from '@remotion/noise';

// Kamla: a sixteen-year-old drowned in 1978. White pallu, grey skin, eyes black to the rims, wet hair.
export const GhostFace: React.FC<{ cx: number; cy: number; s?: number; t: number; mouth?: number }> = ({ cx, cy, s = 1, t, mouth = 0.6 }) => {
  const jit = noise2D('ghostJ', t * 14, 0) * 3;
  return (
    <g transform={`translate(${cx + jit} ${cy}) scale(${s})`}>
      <defs>
        <radialGradient id="ghostSkin" cx="45%" cy="40%" r="75%">
          <stop offset="0%" stopColor="#a7aea9" />
          <stop offset="100%" stopColor="#3b413f" />
        </radialGradient>
        <radialGradient id="ghostEye">
          <stop offset="0%" stopColor="#000" />
          <stop offset="85%" stopColor="#050505" />
          <stop offset="100%" stopColor="#2a0606" />
        </radialGradient>
      </defs>
      <path d="M -250 420 C -290 60 -240 -250 0 -295 C 240 -250 290 60 250 420 Z" fill="#8f8b83" />
      <path d="M -250 420 C -290 60 -240 -250 0 -295 C 240 -250 290 60 250 420 Z" fill="#1d2428" opacity={0.45} />
      <ellipse cx={0} cy={10} rx={140} ry={185} fill="url(#ghostSkin)" />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <ellipse cx={sd * 56} cy={-34} rx={40} ry={30} fill="#1a1d1c" opacity={0.6} />
          <path d={`M ${sd * 56 - 34} -36 Q ${sd * 56} -66 ${sd * 56 + 34} -36 Q ${sd * 56} -8 ${sd * 56 - 34} -36 Z`} fill="url(#ghostEye)" />
          <circle cx={sd * 56 + 4} cy={-40} r={3} fill="#d9d9d9" opacity={0.7} />
        </g>
      ))}
      <path d="M -6 -16 Q -14 40 -18 56 Q 0 64 18 56" stroke="#00000066" strokeWidth={5} fill="none" />
      <ellipse cx={0} cy={112} rx={22 + mouth * 10} ry={10 + mouth * 34} fill="#050404" />
      {Array.from({ length: 22 }).map((_, i) => {
        const x = -150 + i * 14 + Math.sin(i * 2.3) * 8, len = 160 + ((i * 37) % 5) * 50, wob = Math.sin(t * 2 + i) * 5;
        const k1 = Math.sin(i * 1.7) * 26, k2 = Math.cos(i * 1.3) * 22;
        if (Math.abs(x) < 60 && i % 3 === 0) return null; // keep the eyes partly visible
        return <path key={i} d={`M ${x * 0.55} -205 C ${x + k1} -60 ${x + k2 + wob} ${len - 140} ${x + wob + k1 * 0.4} ${len}`} stroke="#020202" strokeWidth={3 + (i % 3) * 2.5} fill="none" strokeLinecap="round" opacity={0.92} />;
      })}
    </g>
  );
};

// A voice drawn as a line. split 0..1 tears it into three lines: his voice, Maa's, Nani's.
export const Waveform: React.FC<{ t: number; level: number; split: number }> = ({ t, level, split }) => {
  const line = (seed: string, color: string, dy: number, amp: number) => {
    const pts: string[] = [];
    for (let x = 0; x <= 1080; x += 12) {
      const env = Math.sin((x / 1080) * Math.PI);
      const y = 960 + dy + noise2D(seed, x * 0.012, t * 6) * 220 * amp * env * level;
      pts.push(`${x},${y.toFixed(1)}`);
    }
    return <polyline key={seed} points={pts.join(' ')} fill="none" stroke={color} strokeWidth={4} opacity={0.9} />;
  };
  return (
    <g>
      <rect width={1080} height={1920} fill="#010101" />
      {line('wA', '#f2f2f2', -60 * split, 1)}
      {split > 0 && line('wB', '#9fb7ff', 0, split)}
      {split > 0 && line('wC', '#e8c98f', 60 * split, split)}
    </g>
  );
};
