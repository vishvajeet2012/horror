// Story 5 (उतारा) Instagram trailer shots. At the crossroads only the peepal is ever shown — nothing at its
// foot, nobody near it — and nothing that says whose story this is. Each returns SVG for a 1080x1920 frame.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { ManFace } from './kp-people';
import { Ankit, FogBank, Peepal } from './ut';
import { NightSky, Zoom } from './ut-p1';
import { Glow } from './ut-p4';

// The peepal alone at the crossroads at night, in the fog. Not a leaf moves (no wind) — the fog does, and
// its bell can swing anyway. light = how lit it is; z pushes in on the trunk.
export const LonePeepal: React.FC<{ t: number; id: string; light?: number; swing?: number; z?: number }> = ({ t, id, light = 0.15, swing = 0, z = 1 }) => (
  <Zoom z={z} cx={540} cy={1120}>
    <NightSky t={t} id={`${id}s`} moon={[800, 380]} top="#03050a" bottom="#121a2a" />
    <rect x={0} y={1320} width={1080} height={600} fill="#07080a" />
    <Peepal x={540} y={1340} s={0.85} t={t} id={`${id}p`} light={light} swing={swing} still bare />
    <FogBank t={t} y={1300} id={`${id}f`} opacity={0.6} spread={130} />
  </Zoom>
);

// The bus stand at 9:30 at night: one sodium lamp, the last bus with its empty lit windows and "रामपुरा" on
// its board, the door open — and Ankit, from behind, with his bag, about to get on.
export const BusStand: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1 + p * 0.08} cx={540} cy={1100}>
    <NightSky t={t} id="bs" moon={[200, 300]} hz={1250} />
    <rect x={0} y={1250} width={1080} height={670} fill="#0a0c10" />
    <path d="M 860 1260 V 520 Q 860 480 820 480 H 720" stroke="#1a1c22" strokeWidth={16} fill="none" />
    <ellipse cx={720} cy={500} rx={40} ry={16} fill="#ffb547" />
    <Glow id="bsl" cx={700} cy={900} r={720} opacity={0.3 + 0.03 * noise2D('bsf', t * 9, 0)} />
    <g transform="translate(60 820)">
      <rect x={0} y={0} width={980} height={430} rx={30} fill="#26303e" />
      <rect x={0} y={330} width={980} height={26} fill="#b3121b" opacity={0.8} />
      {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={160 + i * 160} y={50} width={130} height={150} rx={8} fill="#e8d8a0" opacity={0.75} />)}
      <rect x={20} y={40} width={110} height={300} rx={6} fill="#ffe7a8" opacity={0.9} />
      <rect x={10} y={-50} width={360} height={60} rx={8} fill="#0a0c10" />
      <text x={190} y={-8} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={44} fill="#ff8a3a">रामपुरा</text>
      {[200, 800].map((x) => <g key={x}><circle cx={x} cy={440} r={62} fill="#08090c" /><circle cx={x} cy={440} r={26} fill="#2a2e36" /></g>)}
    </g>
    <path d="M 80 1180 L 210 1180 L 330 1920 L -60 1920 Z" fill="#ffe7a8" opacity={0.1} />
    <path d="M -20 1920 C 0 1700 120 1620 240 1610 C 360 1620 470 1700 490 1920 Z" fill="#1e1018" />
    <ellipse cx={240} cy={1490} rx={100} ry={120} fill="#08060a" />
    <rect x={380} y={1660} width={150} height={200} rx={28} fill="#2a3a5a" />
  </Zoom>
);

// Inside the bus: the conductor standing in the aisle under the one working tube light — khaki uniform, the
// leather ticket bag across his chest — his face half in shadow. talk opens his mouth; p pushes in.
export const Conductor: React.FC<{ t: number; talk: number; p: number; shadow?: number }> = ({ t, talk, p, shadow = 0.5 }) => {
  const on = noise2D('cdl', t * 5, 0) > -0.75 ? 1 : 0.35;
  return (
    <Zoom z={1 + p * 0.3} cx={540} cy={900}>
      <rect width={1080} height={1920} fill="#0a0d14" />
      <rect x={300} y={60} width={480} height={34} rx={14} fill="#dfe8ff" opacity={0.9 * on} />
      <Glow id="cdg" cx={540} cy={200} r={900} opacity={0.22 * on} color="#cfe0ff" />
      <path d="M 0 400 L 300 520 L 300 1500 L 0 1700 Z M 1080 400 L 780 520 L 780 1500 L 1080 1700 Z" fill="#141a26" />
      <ManFace cx={540} cy={820} s={1.15} t={t} id="cdm" pal="phone" talk={talk} shadow={shadow} look={-0.15} old />
      <path d="M 474 978 Q 540 950 606 978 Q 574 996 540 984 Q 506 996 474 978 Z" fill="#2e2e34" />
      <g transform="translate(540 820) scale(1.15)">
        <path d="M -340 640 C -330 380 -210 270 -95 250 L 0 330 L 95 250 C 210 270 330 380 340 640 Z" fill="#5a5440" />
        <path d="M -95 250 L 0 330 L 95 250 L 70 300 L 0 360 L -70 300 Z" fill="#3a3628" />
        <path d="M -180 300 L 200 640" stroke="#3a2414" strokeWidth={34} />
        <rect x={120} y={520} width={170} height={130} rx={18} fill="#4a2e1a" />
        {[-150, 150].map((x) => <rect key={x} x={x - 30} y={360} width={60} height={14} fill="#c9a23a" />)}
      </g>
      <rect width={1080} height={1920} fill="#000" opacity={0.35 * (1 - on)} />
      {[[-80, 1500], [700, 1540]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} Q ${x + 230} ${y - 300} ${x + 460} ${y} L ${x + 460} 1920 L ${x} 1920 Z`} fill="#1a2030" />)}
    </Zoom>
  );
};

// The bus door folded open from inside: three steps down into nothing — the night outside is pitch black,
// a little fog moving in it. open 0..1.
export const BusDoorNight: React.FC<{ t: number; open: number }> = ({ t, open }) => (
  <g>
    <rect width={1080} height={1920} fill="#0e121a" />
    <rect x={260} y={200} width={560} height={1500} fill="#010203" />
    <FogBank t={t} y={1200} id="bdf" opacity={0.35} spread={160} color="#6a7a9a" />
    {[0, 1, 2].map((k) => <path key={k} d={`M ${200 + k * 20} ${1500 + k * 140} H ${880 - k * 20} L ${900 - k * 20} ${1560 + k * 140} H ${180 + k * 20} Z`} fill="#2a2e38" />)}
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${540 + sd * (140 + open * 250)} 0)`}>
        <rect x={-140} y={200} width={280} height={1300} fill="#1e2634" stroke="#0a0c12" strokeWidth={10} />
        <rect x={-100} y={260} width={200} height={600} fill="#05070c" opacity={0.85} />
      </g>
    ))}
    <rect x={0} y={0} width={1080} height={200} fill="#141a26" />
    <Glow id="bdg" cx={540} cy={0} r={700} opacity={0.18} color="#cfe0ff" />
  </g>
);

// The last bus at night, nearly empty: Ankit by the window, head against the glass, the phone's glow on his
// face; outside, the highway's lights streaming past. alarm 0..1: the bus has stopped dead — he sits up,
// eyes wide, toward the aisle; lights 0..1 flickers the tube light out.
export const BusNight: React.FC<{ t: number; alarm?: number; lights?: number }> = ({ t, alarm = 0, lights = 1 }) => (
  <g>
    <rect width={1080} height={1920} fill="#070a12" />
    <defs><clipPath id="bnWin"><rect x={540} y={260} width={560} height={820} /></clipPath></defs>
    <rect x={540} y={260} width={560} height={820} fill="#0b1020" />
    <g clipPath="url(#bnWin)">
      {Array.from({ length: 9 }).map((_, i) => {
        const x = 1100 - ((t * 1100 + i * 230) % 1500);
        return <rect key={i} x={x} y={640 + (i % 3) * 34} width={180 + (i % 2) * 120} height={7} rx={3} fill={i % 3 ? '#ffcf8a' : '#ff5a4a'} opacity={0.75} />;
      })}
      {Array.from({ length: 3 }).map((_, i) => {
        const x = 1100 - ((t * 1500 + i * 520) % 1600);
        return <rect key={`p${i}`} x={x} y={300} width={22} height={700} fill="#03050a" />;
      })}
    </g>
    <rect x={540} y={260} width={560} height={820} fill="#9fb4d6" opacity={0.05} />
    <rect x={540} y={260} width={560} height={820} fill="none" stroke="#1c2230" strokeWidth={34} />
    <rect x={0} y={0} width={1080} height={90} fill="#141a26" />
    {[[-60, 1500], [260, 1560]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} Q ${x + 150} ${y - 260} ${x + 300} ${y} L ${x + 300} 1920 L ${x} 1920 Z`} fill="#1a2030" />)}
    <Ankit cx={470} cy={1040} s={1.15} t={t} id="bna" pal="phone" tilt={13 * (1 - alarm)} look={0.7 - alarm * 1.2} eyes={alarm > 0.3 ? 'wide' : 'open'} />
    <rect x={79} y={1776} width={782} height={160} fill="#1e1018" />
    <Glow id="bnp" cx={430} cy={1800} r={520} opacity={0.35} color="#bcd4ff" />
    <rect width={1080} height={1920} fill="#000" opacity={0.08 + 0.04 * noise2D('bnf', t * 3, 0) + (1 - lights) * 0.55} />
  </g>
);

// Crows bursting out of the canopy all at once to both sides, black against the lit sky. p 0..1 = how far
// they have flown.
const Crows: React.FC<{ p: number }> = ({ p }) => (
  <g stroke="#020203" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round">
    {Array.from({ length: 18 }).map((_, i) => {
      const a = (i % 2 ? 0 : Math.PI) + (Math.floor(i / 2) / 8 - 0.5) * 0.9, d = 160 + p * (380 + (i % 4) * 150);
      const x = 540 + Math.cos(a) * d, y = 520 + Math.sin(a) * d * 0.7 - p * 120, s = 0.9 + (i % 3) * 0.45, flap = (i + Math.floor(p * 10)) % 2 ? 16 : -12;
      return <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d={`M -36 0 Q -18 ${flap - 14} 0 2 Q 18 ${flap - 14} 36 0`} />;
    })}
  </g>
);

// ⚡ Lightning: for an instant the whole sky goes white and the peepal is a black shape against it — closer
// with every flash (k = 0, 1, 2); on the first, crows burst out of it.
export const TreeLunge: React.FC<{ t: number; k: number; p: number }> = ({ t, k, p }) => (
  <g>
    <Zoom z={[1.3, 2.0, 3.3][k]} cx={540} cy={1120}>
      <defs>
        <linearGradient id="tlSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4f8ff" />
          <stop offset="60%" stopColor="#b8c8e8" />
          <stop offset="100%" stopColor="#6a7a9a" />
        </linearGradient>
      </defs>
      <rect x={-200} y={-200} width={1480} height={1540} fill="url(#tlSky)" />
      <rect x={-200} y={1320} width={1480} height={800} fill="#05060a" />
      <Peepal x={540} y={1340} s={0.85} t={t} id="tlp" light={0.03} swing={1} still bare />
      <FogBank t={t} y={1310} id="tlf" opacity={0.3} spread={110} color="#dfe8f8" />
    </Zoom>
    {k === 0 && <Crows p={p} />}
  </g>
);
