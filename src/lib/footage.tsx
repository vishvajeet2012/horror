// Found-footage camera overlay (SVG, so it also works inside the laptop's video player).
import React from 'react';
import { random } from 'remotion';

const MONO = 'Consolas, "Courier New", monospace';
const pad2 = (n: number) => String(n).padStart(2, '0');

// clock = [h, m, s] shown at t0; it counts up in real time from there.
export const FootageUI: React.FC<{ t: number; t0: number; clock: [number, number, number]; cam?: string; date?: string; frame: number; label?: string }> = ({
  t, t0, clock, cam = 'CAM 2', date = '14-10-2026', frame, label = 'NIGHT SHOT',
}) => {
  const secs = clock[0] * 3600 + clock[1] * 60 + clock[2] + Math.max(0, Math.floor(t - t0));
  const time = `${pad2(Math.floor(secs / 3600) % 24)}:${pad2(Math.floor(secs / 60) % 60)}:${pad2(secs % 60)}`;
  const blink = (t * 1.25) % 1 < 0.6;
  const tear = random(`tear${frame}`) < 0.05 ? 200 + random(`ty${frame}`) * 1500 : -1;
  const W = 'rgba(235,255,235,0.9)';
  return (
    <g>
      <defs>
        <pattern id="scan" width={4} height={4} patternUnits="userSpaceOnUse">
          <rect width={4} height={2} fill="#000" opacity={0.22} />
        </pattern>
      </defs>
      <rect width={1080} height={1920} fill="url(#scan)" />
      {tear > 0 && <rect x={0} y={tear} width={1080} height={10 + random(`th${frame}`) * 30} fill="#ffffff" opacity={0.18} />}
      <g stroke={W} strokeWidth={5} fill="none">
        <path d="M 60 170 L 60 90 L 140 90" /><path d="M 1020 170 L 1020 90 L 940 90" />
        <path d="M 60 1750 L 60 1830 L 140 1830" /><path d="M 1020 1750 L 1020 1830 L 940 1830" />
        <path d="M 520 960 L 560 960 M 540 940 L 540 980" strokeWidth={3} opacity={0.6} />
      </g>
      {blink && <circle cx={118} cy={150} r={15} fill="#ff2020" />}
      <text x={146} y={164} fontFamily={MONO} fontSize={44} fontWeight={700} fill={W}>REC</text>
      <text x={960} y={164} fontFamily={MONO} fontSize={44} fontWeight={700} fill={W} textAnchor="end">{cam}</text>
      <rect x={862} y={192} width={86} height={38} rx={4} fill="none" stroke={W} strokeWidth={4} />
      <rect x={948} y={202} width={8} height={18} fill={W} />
      <rect x={868} y={198} width={26} height={26} fill={W} />
      <text x={96} y={240} fontFamily={MONO} fontSize={32} fill={W} opacity={0.8}>{label}</text>
      <text x={96} y={1790} fontFamily={MONO} fontSize={48} fontWeight={700} fill={W}>{date}  {time}</text>
    </g>
  );
};
