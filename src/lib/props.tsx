// Hand-drawn SVG props for the village horror world. All coordinates are in a 1080x1920 frame.
import React from 'react';
import { random } from 'remotion';
import { noise2D } from '@remotion/noise';

export const AMBER = '#FFB547';
export const RED = '#B3121B';

// Clay oil lamp. lit 0..1 drives flame + glow. Wick tip sits at (x+62*s, y-14*s).
export const Diya: React.FC<{ x: number; y: number; s?: number; lit: number; t: number; id: string; glow?: number }> = ({
  x, y, s = 1, lit, t, id, glow = 1,
}) => {
  const n1 = noise2D(id, t * 3, 0), n2 = noise2D(`${id}b`, 0, t * 5);
  const h = 64 * (1 + n2 * 0.14) * lit;
  const tip = n1 * 10;
  const r = 300 * (0.93 + n2 * 0.07) * glow;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <radialGradient id={`dg-${id}`}>
          <stop offset="0%" stopColor="#FFC56B" stopOpacity={0.6 * lit} />
          <stop offset="30%" stopColor="#E8892B" stopOpacity={0.22 * lit} />
          <stop offset="100%" stopColor="#E8892B" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`db-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a5530" />
          <stop offset="100%" stopColor="#2a160a" />
        </linearGradient>
      </defs>
      {lit > 0.01 && <circle cx={62} cy={-48} r={r} fill={`url(#dg-${id})`} />}
      <path d="M -62 0 Q -56 36 0 40 Q 56 36 62 0 Q 30 11 0 11 Q -30 11 -62 0 Z" fill={`url(#db-${id})`} />
      <ellipse cx={0} cy={0} rx={62} ry={11} fill="#2c180b" />
      <ellipse cx={0} cy={1} rx={50} ry={7} fill="#4a3010" opacity={0.8} />
      <path d="M 50 -3 Q 74 -10 82 -3 Q 68 7 50 4 Z" fill="#6a3d1c" />
      <line x1={64} y1={-4} x2={64} y2={-16} stroke="#1a1a1a" strokeWidth={4} strokeLinecap="round" />
      {lit > 0.01 && (
        <g transform="translate(64 -14)">
          <path d={`M -12 0 C -13 ${-h * 0.35} ${tip - 4} ${-h * 0.72} ${tip} ${-h} C ${tip + 4} ${-h * 0.72} 13 ${-h * 0.35} 12 0 C 10 8 -10 8 -12 0 Z`} fill="#FF9A2A" opacity={0.95} />
          <path d={`M -5 0 C -6 ${-h * 0.25} ${tip * 0.6 - 2} ${-h * 0.5} ${tip * 0.6} ${-h * 0.62} C ${tip * 0.6 + 2} ${-h * 0.5} 6 ${-h * 0.25} 5 0 C 4 4 -4 4 -5 0 Z`} fill="#FFF3CC" />
          <ellipse cx={0} cy={2} rx={5} ry={3} fill="#3a6cff" opacity={0.5} />
        </g>
      )}
    </g>
  );
};

// Smoke wisps rising from a point (an extinguished diya).
export const Smoke: React.FC<{ x: number; y: number; t: number; amount: number; id: string; s?: number }> = ({ x, y, t, amount, id, s = 1 }) => {
  if (amount <= 0.01) return null;
  return (
    <g>
      <defs>
        <radialGradient id={`sm-${id}`}>
          <stop offset="0%" stopColor="#c9d1de" stopOpacity={0.85} />
          <stop offset="100%" stopColor="#c9d1de" stopOpacity={0} />
        </radialGradient>
      </defs>
      {Array.from({ length: 11 }).map((_, i) => {
        const ph = (t * 0.25 + i / 11) % 1;
        const cx = x + (Math.sin(ph * 7 + i * 1.7) * 36 * ph + ph * 26) * s;
        const cy = y - ph * 560 * s;
        const r = (12 + ph * 80) * s;
        const o = amount * (1 - ph) * Math.min(1, ph * 6) * 0.9;
        return <circle key={i} cx={cx} cy={cy} r={r} fill={`url(#sm-${id})`} opacity={o} />;
      })}
    </g>
  );
};

// Bolt-latch ("kundi") position: closed bolt spans the gap between the two leaves.
export const BOLT = { x: 540, y: 1067 };

// Traditional double wooden door seen from inside a dark room.
// under/crack: diya light leaking from the courtyard. open 0..1 swings the leaves. bolt 0 closed .. 1 slid open.
// moon: faint cold light so the door stays readable when the diya is out.
// shake 0..1: something is pounding on it; since = seconds since the last hit (drives falling dust).
export const Door: React.FC<{
  t: number; under: number; crack: number; open?: number; bolt?: number; moon?: number; dark?: number; outside?: React.ReactNode;
  shake?: number; since?: number; underColor?: string; feet?: number;
}> = ({ t, under, crack, open = 0, bolt = 0, moon = 0.25, dark = 0, outside, shake = 0, since = 99, underColor = '#FFD58A', feet }) => {
  const flick = 0.85 + noise2D('doorFlick', t * 4, 0) * 0.15;
  const u = under * flick, c = crack * flick;
  const f = Math.floor(t * 30);
  const jx = shake * (random(`dsx${f}`) - 0.5) * 22, jy = shake * (random(`dsy${f}`) - 0.5) * 8;
  const leaf = (x0: number, hinge: number, ring: number, key: string) => (
    <g key={key} transform={`translate(${jx * (key === 'L' ? 1 : -0.8)} ${jy}) translate(${hinge} 0) scale(${1 - open * 0.84} 1) translate(${-hinge} 0)`}>
      <rect x={x0} y={520} width={270} height={1036} fill="url(#wood)" />
      {[560, 860, 1220].map((py, i) => (
        <rect key={i} x={x0 + 28} y={py} width={214} height={[260, 320, 290][i]} fill="#21150c" stroke="#0e0804" strokeWidth={8} />
      ))}
      {[842, 1202].map((py) => Array.from({ length: 6 }).map((_, i) => (
        <circle key={`${py}-${i}`} cx={x0 + 35 + i * 40} cy={py} r={5} fill="#5b5b5b" opacity={0.6} />
      )))}
      <circle cx={ring} cy={1010} r={22} fill="none" stroke="#454545" strokeWidth={6} />
      <rect x={x0} y={1300} width={270} height={256} fill="url(#underWash)" opacity={u * 0.5} />
      <rect x={x0} y={520} width={270} height={1036} fill="#6f86b3" opacity={moon * 0.12} />
    </g>
  );
  return (
    <g>
      <defs>
        <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#33210f" />
          <stop offset="100%" stopColor="#1a1009" />
        </linearGradient>
        <linearGradient id="underWash" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={AMBER} stopOpacity={0.7} />
          <stop offset="100%" stopColor={AMBER} stopOpacity={0} />
        </linearGradient>
        <radialGradient id="floorGlow">
          <stop offset="0%" stopColor={underColor === '#FFD58A' ? '#FFB347' : underColor} stopOpacity={0.75} />
          <stop offset="100%" stopColor={underColor === '#FFD58A' ? '#FFB347' : underColor} stopOpacity={0} />
        </radialGradient>
        <radialGradient id="wallGlow" cx="50%" cy="90%" r="70%">
          <stop offset="0%" stopColor="#6b4318" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#6b4318" stopOpacity={0} />
        </radialGradient>
        <clipPath id="doorway"><rect x={270} y={520} width={540} height={1036} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="#0a0c11" />
      <rect width={1080} height={1920} fill="url(#wallGlow)" opacity={u} />
      <rect y={1556} width={1080} height={364} fill="#060608" />
      <ellipse cx={540} cy={1570} rx={560} ry={190} fill="url(#floorGlow)" opacity={u} />
      {outside && <g clipPath="url(#doorway)">{outside}</g>}
      {open < 0.05 && <rect x={270} y={520} width={540} height={1036} fill="#000" />}
      {leaf(270, 270, 520, 'L')}
      {leaf(540, 810, 560, 'R')}
      {/* Light leaking through the gap between the leaves, and under the door. */}
      <line x1={540} y1={525} x2={540} y2={1552} stroke={AMBER} strokeWidth={14} opacity={c * 0.25 * (1 - open)} />
      <line x1={540} y1={525} x2={540} y2={1552} stroke="#FFD58A" strokeWidth={3} opacity={c * (1 - open)} />
      <rect x={270} y={1550} width={540} height={8} fill={underColor} opacity={u} />
      {/* feet passing outside, seen as two shadows in the light under the door */}
      {feet !== undefined && feet > 0 && feet < 1 && [0, 1].map((k) => (
        <ellipse key={k} cx={780 - feet * 560 - k * 60} cy={1556} rx={30} ry={9} fill="#000" opacity={Math.sin(feet * Math.PI * 9 + k * Math.PI) > 0 ? 0.95 : 0.4} />
      ))}
      {/* Kundi (bolt latch) */}
      {open < 0.05 && (
        <g>
          <rect x={466} y={1050} width={20} height={34} rx={3} fill="#3c3c3c" />
          <rect x={594} y={1050} width={20} height={34} rx={3} fill="#3c3c3c" />
          <rect x={455 - 95 * bolt} y={1060} width={160} height={14} rx={5} fill="#6a6a6a" />
          <rect x={455 - 95 * bolt} y={1060} width={160} height={4} rx={2} fill="#9a9a9a" opacity={0.6} />
          <circle cx={455 - 95 * bolt} cy={1067} r={11} fill="#7a7a7a" />
        </g>
      )}
      {/* Frame */}
      <rect x={236} y={488} width={34} height={1072} fill="#1d130b" />
      <rect x={810} y={488} width={34} height={1072} fill="#1d130b" />
      <rect x={236} y={470} width={608} height={50} fill="#24170d" />
      {since < 1.6 && Array.from({ length: 26 }).map((_, i) => {
        const dx = 250 + random(`dust${i}`) * 580, sp = 500 + random(`dsp${i}`) * 700;
        return <circle key={i} cx={dx + Math.sin(since * 3 + i) * 10} cy={520 + since * sp} r={1.5 + random(`dr${i}`) * 3} fill="#b9a68a" opacity={0.6 * (1 - since / 1.6)} />;
      })}
      {dark > 0 && <rect width={1080} height={1920} fill="#000" opacity={dark} />}
    </g>
  );
};

// Rope cot (charpai) in slight perspective. occupant: someone sleeping under a sheet (face covered), or an empty dented sheet.
export const Charpai: React.FC<{
  cx: number; y: number; w: number; d: number; spread: number; t: number; id: string;
  occupant: 'sleeping' | 'empty' | 'none'; light?: string;
}> = ({ cx, y, w, d, spread, t, id, occupant, light = '#3e4656' }) => {
  const x0 = cx - w / 2, x1 = cx + w / 2, bx0 = x0 - spread, bx1 = x1 + spread, by = y + d;
  const poly = `${x0},${y} ${x1},${y} ${bx1},${by} ${bx0},${by}`;
  const ropes: React.ReactNode[] = [];
  for (let k = -12; k < 30; k++) {
    const sx = bx0 + k * 46;
    ropes.push(<line key={`a${k}`} x1={sx} y1={y} x2={sx + d * 0.9} y2={by} stroke="#6b5840" strokeWidth={3} opacity={0.55} />);
    ropes.push(<line key={`b${k}`} x1={sx + d * 0.9} y1={y} x2={sx} y2={by} stroke="#5a4934" strokeWidth={3} opacity={0.45} />);
  }
  const L = bx0 + 40, R = bx1 - 40, my = y + d * 0.5;
  const breath = 1 + Math.sin((t * Math.PI * 2) / 4.2) * 0.02;
  return (
    <g>
      <defs><clipPath id={`cp-${id}`}><polygon points={poly} /></clipPath></defs>
      {[x0 + 10, x1 - 28].map((lx, i) => <rect key={`bl${i}`} x={lx} y={y} width={18} height={d + 60} fill="#1f140b" />)}
      <polygon points={poly} fill="#0f0a06" />
      <g clipPath={`url(#cp-${id})`}>{ropes}</g>
      <polygon points={poly} fill="none" stroke="#3a2414" strokeWidth={18} strokeLinejoin="round" />
      {[bx0 - 4, bx1 - 16].map((lx, i) => <rect key={`fl${i}`} x={lx} y={by} width={22} height={120} fill="#2a1a0e" />)}
      {occupant === 'sleeping' && (
        <g transform={`translate(0 ${my + d * 0.38}) scale(1 ${breath}) translate(0 ${-(my + d * 0.38)})`}>
          <path
            d={`M ${L} ${my + d * 0.36} C ${L - 10} ${my - d * 0.1} ${L + 60} ${my - d * 0.5} ${L + 150} ${my - d * 0.45}
               C ${L + 230} ${my - d * 0.42} ${L + 250} ${my - d * 0.15} ${L + 320} ${my - d * 0.24}
               C ${R - 220} ${my - d * 0.5} ${R - 70} ${my - d * 0.32} ${R} ${my + d * 0.05}
               C ${R + 6} ${my + d * 0.34} ${R - 40} ${my + d * 0.4} ${R - 120} ${my + d * 0.38} L ${L + 30} ${my + d * 0.4} Z`}
            fill={light}
          />
          <path d={`M ${L + 80} ${my - d * 0.35} Q ${L + 160} ${my - d * 0.1} ${L + 250} ${my - d * 0.18}`} stroke="#2a303c" strokeWidth={6} fill="none" opacity={0.6} />
          <path d={`M ${L + 400} ${my - d * 0.2} Q ${R - 250} ${my + d * 0.1} ${R - 90} ${my - d * 0.05}`} stroke="#2a303c" strokeWidth={6} fill="none" opacity={0.5} />
        </g>
      )}
      {occupant !== 'none' && (
        <rect x={L - 10} y={my - d * 0.32} width={110} height={d * 0.5} rx={22} fill={light} opacity={0.95} />
      )}
      {occupant === 'empty' && (
        // Nobody here: pillow with a head-dent, sheet thrown back in a heap at the foot, bare rope in between.
        <g>
          <ellipse cx={L + 45} cy={my - d * 0.08} rx={30} ry={d * 0.1} fill="#232835" />
          <path
            d={`M ${R - 190} ${my + d * 0.38} C ${R - 200} ${my - d * 0.05} ${R - 140} ${my - d * 0.42} ${R - 60} ${my - d * 0.3}
               C ${R - 10} ${my - d * 0.36} ${R + 14} ${my - d * 0.02} ${R} ${my + d * 0.22} C ${R - 20} ${my + d * 0.42} ${R - 120} ${my + d * 0.44} ${R - 190} ${my + d * 0.38} Z`}
            fill={light}
          />
          <path d={`M ${R - 170} ${my + d * 0.1} Q ${R - 110} ${my - d * 0.18} ${R - 40} ${my}`} stroke="#252b38" strokeWidth={6} fill="none" />
          <path d={`M ${R - 200} ${my + d * 0.36} Q ${R - 260} ${my + d * 0.3} ${R - 300} ${my + d * 0.42}`} stroke={light} strokeWidth={14} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// Framed black-and-white photo of Nani (white saree pallu over her head) with a marigold garland.
// eyes 0 = lowered, 1 = wide open staring into the camera. red tints the glass.
export const PhotoFrame: React.FC<{ x: number; y: number; w?: number; h?: number; eyes: number; red?: number; light?: number; smile?: number }> = ({
  x, y, w = 300, h = 400, eyes, red = 0, light = 1, smile = 0,
}) => {
  const px = x + 22, py = y + 22, pw = w - 44, ph = h - 44, cx = px + pw / 2;
  const ey = py + ph * 0.43, eo = eyes;
  const garland = Array.from({ length: 26 }).map((_, i) => {
    const u = i / 25;
    return { gx: x + w / 2 - (w / 2 + 14) * Math.cos(Math.PI * u), gy: y + 24 + (h + 24) * Math.sin(Math.PI * u), c: i % 2 ? '#d98a12' : '#c9a21a' };
  });
  return (
    <g opacity={light}>
      <defs>
        <linearGradient id="photoBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5d5a55" />
          <stop offset="100%" stopColor="#24221f" />
        </linearGradient>
        <radialGradient id="faceG" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#9b9188" />
          <stop offset="100%" stopColor="#4d4640" />
        </radialGradient>
        <radialGradient id="eyeRed">
          <stop offset="0%" stopColor="#ff2a2a" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#ff2a2a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill="#1d120a" stroke="#4a3420" strokeWidth={6} />
      <rect x={px} y={py} width={pw} height={ph} fill="url(#photoBg)" />
      <path d={`M ${px + 4} ${py + ph} C ${px + 20} ${py + ph * 0.7} ${px + pw - 20} ${py + ph * 0.7} ${px + pw - 4} ${py + ph} Z`} fill="#2b2926" />
      <path d={`M ${cx - 96} ${py + ph} C ${cx - 112} ${py + ph * 0.55} ${cx - 96} ${py + ph * 0.2} ${cx} ${py + ph * 0.14} C ${cx + 96} ${py + ph * 0.2} ${cx + 112} ${py + ph * 0.55} ${cx + 96} ${py + ph} Z`} fill="#cbc6bb" />
      <ellipse cx={cx} cy={py + ph * 0.45} rx={52} ry={66} fill="url(#faceG)" />
      <ellipse cx={cx} cy={py + ph * 0.45} rx={52} ry={66} fill="#000" opacity={red * 0.35} />
      <path
        d={`M ${cx - 30 - 4 * smile} ${py + ph * 0.58 - 7 * smile} Q ${cx} ${py + ph * 0.6 + 16 * smile} ${cx + 30 + 4 * smile} ${py + ph * 0.58 - 7 * smile}`}
        stroke="#1e1a17" strokeWidth={3 + smile * 2} fill="none"
      />
      <path d={`M ${cx - 40} ${py + ph * 0.36} Q ${cx} ${py + ph * 0.33} ${cx + 40} ${py + ph * 0.36}`} stroke="#5c544c" strokeWidth={2} fill="none" opacity={0.7} />
      {[-22, 22].map((dx) => (
        <g key={dx}>
          {red > 0 && <circle cx={cx + dx} cy={ey} r={30} fill="url(#eyeRed)" opacity={red * eo} />}
          {eo < 0.05 ? (
            <path d={`M ${cx + dx - 11} ${ey} Q ${cx + dx} ${ey + 4} ${cx + dx + 11} ${ey}`} stroke="#2a2420" strokeWidth={3} fill="none" />
          ) : (
            <g>
              <ellipse cx={cx + dx} cy={ey} rx={12} ry={7 * eo} fill="#ece7dd" />
              <circle cx={cx + dx} cy={ey} r={4.5 * Math.min(1, eo * 1.5)} fill="#0b0b0b" />
            </g>
          )}
        </g>
      ))}
      <polygon points={`${x + 30},${y + 20} ${x + 90},${y + 20} ${x + 20},${y + h - 40} ${x - 10},${y + h - 40}`} fill="#ffffff" opacity={0.05} />
      {garland.map((g, i) => (
        <g key={i}>
          <circle cx={g.gx} cy={g.gy} r={15} fill={g.c} />
          <circle cx={g.gx - 4} cy={g.gy - 4} r={5} fill="#f6c45a" opacity={0.6} />
        </g>
      ))}
      <circle cx={x + w / 2} cy={y + 12} r={7} fill="#c2121b" />
      {red > 0 && <rect x={x} y={y} width={w} height={h} fill="#b3121b" opacity={red * 0.25} />}
    </g>
  );
};

// Hunched old woman in profile, seated, pallu over her head (facing right). Origin = ground under her.
export const OldWomanSilhouette: React.FC<{ x: number; y: number; s?: number; fill?: string; rim?: string }> = ({ x, y, s = 1, fill = '#070504', rim }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d="M -170 0 C -185 -120 -160 -250 -115 -330 C -95 -380 -62 -425 -18 -445 C 14 -472 62 -470 88 -440
         C 106 -416 112 -388 102 -362 L 114 -342 L 101 -332 C 99 -316 94 -302 80 -292
         C 122 -262 152 -202 162 -150 C 174 -100 178 -40 172 0 Z"
      fill={fill}
      stroke={rim}
      strokeWidth={rim ? 3 : 0}
    />
  </g>
);

// Woman seated on the floor, back to camera, facing the wall. Origin = ground centre.
export const SeatedBackSilhouette: React.FC<{ x: number; y: number; s?: number; fill?: string; rim?: string }> = ({ x, y, s = 1, fill = '#030405', rim = '#1b2333' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d="M -160 0 C -170 -110 -150 -210 -108 -268 C -86 -300 -74 -330 -66 -362 C -56 -430 56 -430 66 -362
         C 74 -330 86 -300 108 -268 C 150 -210 170 -110 160 0 Z"
      fill={fill}
      stroke={rim}
      strokeWidth={3}
    />
    <path d="M -40 -380 Q 0 -300 6 -180" stroke="#0b0d12" strokeWidth={10} fill="none" opacity={0.8} />
  </g>
);

// Night village lane. Bulb dies at powerOff; windows go dark one by one at windowsOff[i].
export const Village: React.FC<{ t: number; powerOff: number; windowsOff: number[] }> = ({ t, powerOff, windowsOff }) => {
  const pre = powerOff - t;
  let bulb = t < powerOff ? 1 : 0;
  if (pre > 0 && pre < 1.6) bulb = random(`bulb${Math.floor(t * 30)}`) < 0.55 ? 1 : 0.15;
  const stars = Array.from({ length: 70 }).map((_, i) => ({
    x: random(`stx${i}`) * 1080, y: random(`sty${i}`) * 900, r: 0.8 + random(`str${i}`) * 1.8,
    o: 0.35 + 0.35 * noise2D(`tw${i}`, t * 0.8, i),
  }));
  const houses = [
    { x: -20, w: 270, h: 430 }, { x: 240, w: 230, h: 540 }, { x: 460, w: 300, h: 390 }, { x: 750, w: 210, h: 500 }, { x: 950, w: 160, h: 420 },
  ];
  // Kept below the caption band (y 1130-1260).
  const windows = [
    { x: 90, y: 1330 }, { x: 330, y: 1290 }, { x: 560, y: 1360 }, { x: 830, y: 1310 },
  ];
  return (
    <g>
      <defs>
        <linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#03060c" />
          <stop offset="100%" stopColor="#142036" />
        </linearGradient>
        <radialGradient id="moonHalo">
          <stop offset="0%" stopColor="#c9d4ea" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#c9d4ea" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="bulbGlow">
          <stop offset="0%" stopColor="#FFC56B" stopOpacity={0.7} />
          <stop offset="100%" stopColor="#FFC56B" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="lane" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b0e14" />
          <stop offset="100%" stopColor="#020203" />
        </linearGradient>
        <radialGradient id="cloudG">
          <stop offset="0%" stopColor="#0a1220" stopOpacity={0.95} />
          <stop offset="100%" stopColor="#0a1220" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="bulbGround">
          <stop offset="0%" stopColor="#FFC56B" stopOpacity={0.3} />
          <stop offset="100%" stopColor="#FFC56B" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1500} fill="url(#vsky)" />
      {stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#dfe6ff" opacity={s.o} />)}
      <circle cx={820} cy={360} r={320} fill="url(#moonHalo)" />
      <circle cx={820} cy={360} r={66} fill="#d7dce6" opacity={0.9} />
      <ellipse cx={700 + t * 9} cy={385} rx={300} ry={70} fill="url(#cloudG)" />
      <ellipse cx={930 + t * 6} cy={320} rx={220} ry={50} fill="url(#cloudG)" opacity={0.8} />
      {/* peepal tree */}
      <rect x={150} y={760} width={34} height={420} fill="#020305" />
      {[[170, 720, 150], [90, 790, 110], [260, 780, 120], [180, 640, 120], [60, 700, 90], [290, 680, 95]].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#020305" />
      ))}
      {/* pole + sagging wires */}
      <rect x={636} y={700} width={14} height={800} fill="#030406" />
      <rect x={590} y={740} width={106} height={10} fill="#030406" />
      {[0, 1, 2].map((i) => (
        <g key={i} stroke="#05070b" strokeWidth={3} fill="none">
          <path d={`M -20 ${820 + i * 25} Q 300 ${900 + i * 30} 600 ${745}`} />
          <path d={`M 690 ${745} Q 900 ${860 + i * 25} 1100 ${800 + i * 30}`} />
        </g>
      ))}
      {houses.map((hs, i) => (
        <g key={i}>
          <rect x={hs.x} y={1500 - hs.h} width={hs.w} height={hs.h} fill="#05070b" />
          <rect x={hs.x} y={1500 - hs.h} width={hs.w} height={6} fill="#1b2436" opacity={0.8} />
          <rect x={hs.x + hs.w * 0.35} y={1500 - 190} width={hs.w * 0.3} height={190} fill="#020304" />
        </g>
      ))}
      {windows.map((w, i) => {
        const on = t < windowsOff[i] ? 1 : 0;
        return (
          <g key={i}>
            <rect x={w.x} y={w.y} width={40} height={54} fill="#E8A33D" opacity={0.85 * on} />
            <rect x={w.x} y={w.y} width={40} height={54} fill="none" stroke="#020304" strokeWidth={4} />
            <line x1={w.x + 20} y1={w.y} x2={w.x + 20} y2={w.y + 54} stroke="#020304" strokeWidth={4} />
          </g>
        );
      })}
      {/* bulb on a bracket */}
      <line x1={470} y1={1060} x2={430} y2={1060} stroke="#05070b" strokeWidth={6} />
      <line x1={430} y1={1060} x2={430} y2={1090} stroke="#05070b" strokeWidth={3} />
      <circle cx={430} cy={1290} r={430} fill="url(#bulbGlow)" opacity={bulb * 0.35} transform="translate(0 -190)" />
      <circle cx={430} cy={1100} r={13} fill={bulb > 0.5 ? '#FFE3A3' : '#2a2a2a'} />
      <rect y={1500} width={1080} height={420} fill="url(#lane)" />
      <ellipse cx={430} cy={1540} rx={340} ry={90} fill="url(#bulbGround)" opacity={bulb} />
    </g>
  );
};

// Moonlit courtyard (aangan): tulsi platform, chowki with Nani's photo, diya in front, a saree on the line.
// day: grey, overcast morning light instead of moonlight. tulsiDead: the tulsi has withered black overnight.
export const Courtyard: React.FC<{
  t: number; diyaLit: number; smoke: number; eyes?: number; red?: number; smile?: number; day?: boolean; tulsiDead?: boolean;
}> = ({ t, diyaLit, smoke, eyes = 0, red = 0, smile = 0, day = false, tulsiDead = false }) => {
  const sway = Math.sin(t * 1.3) * 18 + noise2D('saree', t * 0.6, 0) * 12;
  const c = day
    ? { sky: ['#4f5a69', '#7e8997'], wall: ['#3e434d', '#2c3038'], ground: ['#35322d', '#1a1916'], plinth: ['#4a4f5a', '#555b66'] }
    : { sky: ['#060a14', '#16223a'], wall: ['#1b2130', '#11141c'], ground: ['#141820', '#07080b'], plinth: ['#2a2f3b', '#323847'] };
  const leaf = '#0c1a12';
  return (
    <g>
      <defs>
        <linearGradient id="csky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c.sky[0]} />
          <stop offset="100%" stopColor={c.sky[1]} />
        </linearGradient>
        <linearGradient id="cwall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c.wall[0]} />
          <stop offset="100%" stopColor={c.wall[1]} />
        </linearGradient>
        <linearGradient id="cground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c.ground[0]} />
          <stop offset="100%" stopColor={c.ground[1]} />
        </linearGradient>
        <radialGradient id="warmWash" cx="50%" cy="72%" r="45%">
          <stop offset="0%" stopColor="#b8691d" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#b8691d" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={560} fill="url(#csky)" />
      <rect y={520} width={1080} height={740} fill="url(#cwall)" />
      <path d="M 250 900 L 250 780 Q 300 720 350 780 L 350 900 Z" fill="#07090e" />
      {[600, 680, 760].map((yy) => <line key={yy} x1={0} y1={yy + 300} x2={1080} y2={yy + 310} stroke="#0d1017" strokeWidth={2} opacity={0.6} />)}
      <rect y={1250} width={1080} height={670} fill="url(#cground)" />
      {/* tulsi chaura */}
      <rect x={60} y={1150} width={220} height={200} fill={c.plinth[0]} />
      <rect x={45} y={1130} width={250} height={30} fill={c.plinth[1]} />
      <rect x={60} y={1150} width={220} height={200} fill="#0b0d12" opacity={0.35} />
      {tulsiDead ? (
        // Withered overnight: bent stalks, black curled leaves hanging down, a few fallen on the plinth.
        <g>
          {[[-34, -70], [0, -95], [30, -64]].map(([dx, h], i) => (
            <path key={`st${i}`} d={`M ${170 + dx * 0.3} 1132 Q ${170 + dx} ${1132 + h} ${170 + dx * 1.8} ${1132 + h * 0.55}`} stroke="#15100c" strokeWidth={6} fill="none" />
          ))}
          {Array.from({ length: 11 }).map((_, i) => {
            const k = i / 10, x = 130 + k * 85, y = 1050 + Math.sin(k * 7) * 22;
            return <ellipse key={`lf${i}`} cx={x} cy={y + 14} rx={6} ry={15} fill="#120d0a" transform={`rotate(${(i % 2 ? 1 : -1) * (10 + i * 3)} ${x} ${y})`} />;
          })}
          {[[110, 1126], [205, 1124], [240, 1127]].map(([x, y], i) => <ellipse key={`fl${i}`} cx={x} cy={y} rx={10} ry={4} fill="#1a120c" />)}
        </g>
      ) : (
        <g>
          {[[170, 1060, 40], [140, 1090, 30], [205, 1085, 32], [170, 1010, 28]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={leaf} />)}
          <path d="M 170 1140 L 170 1080" stroke="#0a120c" strokeWidth={8} fill="none" />
        </g>
      )}
      {/* clothesline + hanging saree */}
      <line x1={700} y1={700} x2={1100} y2={760} stroke="#0a0c11" strokeWidth={3} />
      <path d={`M 760 708 L 980 740 Q ${990 + sway} 1000 ${960 + sway * 1.4} 1180 L ${780 + sway * 1.2} 1150 Q ${770 + sway * 0.5} 920 760 708 Z`} fill="#8f98ab" opacity={0.28} />
      {/* chowki */}
      <rect x={370} y={1340} width={340} height={26} fill="#2a1a0e" />
      <rect x={385} y={1366} width={18} height={80} fill="#1d1209" />
      <rect x={677} y={1366} width={18} height={80} fill="#1d1209" />
      <PhotoFrame x={390} y={930} eyes={eyes} red={red} smile={smile} light={0.85 + diyaLit * 0.15} />
      <rect width={1080} height={1920} fill="url(#warmWash)" opacity={diyaLit} />
      <Diya x={500} y={1460} s={1.25} lit={diyaLit} t={t} id="cdiya" />
      <Smoke x={580} y={1440} t={t} amount={smoke} id="csmoke" />
    </g>
  );
};
