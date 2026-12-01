// Props added for Part 3+: the well (outside and looking down), dead crows.
import React from 'react';
import { random } from 'remotion';
import { noise2D } from '@remotion/noise';
import { FONT } from './fonts';

// A dead crow on its back in the dirt: one wing splayed flat, stiff legs and curled claws in the air, an
// X for an eye, a few loose feathers — and its neck bent round so the beak points at the well (toward, deg).
const FEATHER = 'M 0 0 C 6 -10 6 -26 0 -34 C -6 -26 -6 -10 0 0 Z';
const DeadCrow: React.FC<{ x: number; y: number; s?: number; flip?: boolean; toward: number }> = ({ x, y, s = 1, flip, toward }) => {
  const black = '#08080a', sheen = '#4a5466';
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <ellipse cx={0} cy={30} rx={130} ry={18} fill="#000" opacity={0.35} />
      {[[-150, 50, 70], [130, 44, -40], [40, 58, 100], [-70, 64, 20]].map(([fx, fy, r], i) => (
        <path key={i} transform={`translate(${fx} ${fy}) rotate(${r})`} d={FEATHER} fill={black} stroke={sheen} strokeWidth={1.5} />
      ))}
      {/* the wing, splayed flat on the ground */}
      <path d="M -10 6 C -60 28 -120 40 -160 30 L -150 18 L -166 12 L -150 4 L -162 -4 L -142 -8 C -96 -12 -46 -6 -10 -6 Z" fill={black} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M -20 ${2 - k * 2} L ${-150 + k * 4} ${26 - k * 9}`} stroke={sheen} strokeWidth={2} opacity={0.6} />)}
      {/* tail fan */}
      <path d="M 66 -2 L 128 -20 L 134 -6 L 132 8 L 68 10 Z" fill={black} />
      <path d="M 70 2 L 126 -12 M 70 6 L 128 4" stroke={sheen} strokeWidth={1.5} opacity={0.5} />
      {/* body, belly up */}
      <ellipse cx={14} cy={-4} rx={66} ry={32} fill={black} />
      <path d="M -30 -22 Q 14 -40 62 -20" stroke={sheen} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
      {/* stiff legs and claws in the air */}
      {[[-4, -30, -14, -92], [30, -32, 40, -94]].map(([x1, y1, x2, y2], i) => (
        <g key={i} stroke="#15161a" strokeWidth={5} fill="none" strokeLinecap="round">
          <path d={`M ${x1} ${y1} L ${x2} ${y2}`} />
          <path d={`M ${x2} ${y2} q -12 -6 -14 -18 M ${x2} ${y2} q 2 -14 -4 -24 M ${x2} ${y2} q 12 -6 14 -18`} strokeWidth={3.5} />
        </g>
      ))}
      {/* neck twisted so the head points at the well */}
      <g transform={`rotate(${toward} -46 0)`}>
        <path d="M -46 0 Q -74 -4 -96 8" stroke={black} strokeWidth={20} fill="none" strokeLinecap="round" />
        <circle cx={-104} cy={12} r={22} fill={black} />
        <path d="M -118 6 L -170 20 L -118 22 Z" fill="#1c1d22" />
        <path d="M -118 14 L -164 20" stroke={sheen} strokeWidth={1.5} />
        <path d="M -110 4 L -100 14 M -110 14 L -100 4" stroke="#8a8f99" strokeWidth={2.5} strokeLinecap="round" />
      </g>
    </g>
  );
};

// The old stone well. tod: day | dusk. slab 0 = covering the mouth, 1 = slid aside.
// freshName 0..1: his real name, "अनिरुद्ध — 2026", clawed in with nails under "कमला — 1978".
// night: moonlit and cold. maa 0..1: Maa sitting on the rim, back to us, calling down.
// third 0..1 (post-credit): a third line being clawed in left to right — the name gouged past reading, then "— 2027".
// old 0..1 (post-credit): moss scraped off lower down, baring older lines whose names are worn away: 1952, 1931.
// names: false leaves the rim face bare (no carvings at all).
export const Well: React.FC<{ t: number; tod: 'day' | 'dusk' | 'night'; slab?: number; crows?: boolean; freshName?: number; maa?: number; third?: number; old?: number; names?: boolean }> = ({
  t, tod, slab = 0, crows = false, freshName = 0, maa = 0, third = 0, old = 0, names = true,
}) => {
  const dusk = tod !== 'day', night = tod === 'night';
  const sky = night ? ['#03060d', '#152238'] : dusk ? ['#1e1430', '#7a3424'] : ['#55606f', '#8b95a2'];
  const ground = night ? ['#14171d', '#050608'] : dusk ? ['#2a1f1e', '#0f0b0b'] : ['#4a443b', '#2a2722'];
  const stone = night ? '#363b45' : dusk ? '#3c3434' : '#6a6660', stoneDark = night ? '#1b1e25' : dusk ? '#241f1f' : '#45423d';
  const sway = noise2D('thread', t * 0.8, 0) * 6;
  return (
    <g>
      <defs>
        <linearGradient id="wSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={sky[0]} /><stop offset="100%" stopColor={sky[1]} /></linearGradient>
        <linearGradient id="wGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={ground[0]} /><stop offset="100%" stopColor={ground[1]} /></linearGradient>
        <linearGradient id="wSide" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={stoneDark} /><stop offset="45%" stopColor={stone} /><stop offset="100%" stopColor={stoneDark} />
        </linearGradient>
        <filter id="freshScratch" x="-20%" y="-80%" width="140%" height="260%">
          <feTurbulence type="fractalNoise" baseFrequency="0.08 0.45" numOctaves={2} seed={7} />
          <feDisplacementMap in="SourceGraphic" scale={3} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <rect width={1080} height={940} fill="url(#wSky)" />
      {dusk && !night && <circle cx={820} cy={860} r={120} fill="#c4552c" opacity={0.35} />}
      {night && <circle cx={790} cy={300} r={62} fill="#d7dce6" opacity={0.85} />}
      {night && <circle cx={790} cy={300} r={220} fill="#c9d4ea" opacity={0.08} />}
      <path d="M 0 900 Q 300 870 540 890 T 1080 880 L 1080 960 L 0 960 Z" fill={dusk ? '#120c0f' : '#2f3229'} />
      {/* bare dead tree */}
      <g stroke={dusk ? '#0a0708' : '#1d1f1c'} strokeWidth={10} fill="none" strokeLinecap="round">
        <path d="M 900 900 L 905 640 M 905 700 L 860 610 M 905 670 L 960 590 M 960 590 L 990 560 M 860 610 L 830 590" />
      </g>
      <rect y={920} width={1080} height={1000} fill="url(#wGround)" />
      {/* well body */}
      <path d="M 240 1150 L 240 1460 A 300 90 0 0 0 840 1460 L 840 1150 Z" fill="url(#wSide)" />
      {Array.from({ length: 6 }).map((_, r) => (
        <path key={r} d={`M 240 ${1200 + r * 48} A 300 90 0 0 0 840 ${1200 + r * 48}`} stroke={stoneDark} strokeWidth={4} fill="none" opacity={0.8} />
      ))}
      {Array.from({ length: 30 }).map((_, i) => {
        const r = Math.floor(i / 5), c = (i % 5) + (r % 2 ? 0.5 : 0);
        const x = 270 + c * 120, y = 1176 + r * 48;
        return <line key={i} x1={x} y1={y} x2={x} y2={y + 46} stroke={stoneDark} strokeWidth={3} opacity={0.7} />;
      })}
      {/* mouth */}
      <ellipse cx={540} cy={1150} rx={300} ry={90} fill={stone} />
      <ellipse cx={540} cy={1152} rx={252} ry={70} fill="#030303" />
      {/* slab, sliding to the right */}
      <g transform={`translate(${slab * 330} ${slab * 20})`}>
        <ellipse cx={540} cy={1146} rx={262} ry={78} fill={dusk ? '#4a4141' : '#7d7871'} />
        <ellipse cx={540} cy={1156} rx={262} ry={78} fill={stoneDark} opacity={0.6} />
        <ellipse cx={540} cy={1140} rx={262} ry={78} fill={dusk ? '#4f4646' : '#85807a'} />
        <path d="M 400 1120 L 470 1160 L 520 1130" stroke={stoneDark} strokeWidth={3} fill="none" />
      </g>
      {/* seven red threads, all snapped, ends hanging */}
      {Array.from({ length: 7 }).map((_, i) => {
        const y = 1236 + i * 26 + random(`thy${i}`) * 8, gapX = 300 + random(`thr${i}`) * 480;
        return (
          <g key={i} stroke="#9b1b1b" strokeWidth={2.5} fill="none" opacity={0.75}>
            <path d={`M 242 ${y} A 300 90 0 0 0 ${gapX - 20} ${y + 88}`} />
            <path d={`M ${gapX + 20} ${y + 88} A 300 90 0 0 0 838 ${y}`} />
            <path d={`M ${gapX - 20} ${y + 88} q ${sway * 0.5} 20 ${-4 + sway} 46`} />
            <path d={`M ${gapX + 20} ${y + 88} q ${sway * 0.5} 18 ${6 + sway} 40`} />
          </g>
        );
      })}
      {/* carved name on the rim face */}
      <g transform="translate(540 1280)" display={names ? undefined : 'none'}>
        <text x={2} y={2} textAnchor="middle" fontFamily={FONT.memory} fontSize={46} fill={dusk ? '#5a4f4f' : '#9a958d'}>कमला — 1978</text>
        <text x={0} y={0} textAnchor="middle" fontFamily={FONT.memory} fontSize={46} fill="#1a1716">कमला — 1978</text>
        {freshName > 0 && (
          <g opacity={freshName} transform="translate(0 58)">
            <ellipse cx={0} cy={-14} rx={220} ry={30} fill="#1d1612" opacity={0.55} />
            {/* clawed in with nails: rough edges, but readable */}
            <g filter="url(#freshScratch)">
              <text x={2} y={2} textAnchor="middle" fontFamily={FONT.memory} fontSize={46} fill={dusk ? '#5a4f4f' : '#9a958d'}>अनिरुद्ध — 2026</text>
              <text x={0} y={0} textAnchor="middle" fontFamily={FONT.memory} fontSize={46} fill="#0e0b0a">अनिरुद्ध — 2026</text>
            </g>
            {/* nail gouges either side of the name */}
            <g stroke="#0e0b0a" fill="none" strokeLinecap="round">
              {[-232, -220, -208, 182, 194, 206].map((x, i) => (
                <path key={x} d={`M ${x} ${-40 - (i % 2) * 2} q 10 22 ${18 + (i % 2) * 2} ${48 + (i % 2) * 2}`} strokeWidth={2.4} opacity={0.9} />
              ))}
            </g>
          </g>
        )}
        {third > 0 && (
          <g transform="translate(0 116)">
            <defs><clipPath id="thirdReveal"><rect x={-240} y={-70} width={480 * third} height={110} /></clipPath></defs>
            <ellipse cx={0} cy={-14} rx={220} ry={30} fill="#1d1612" opacity={0.55 * Math.min(1, third * 3)} />
            <g clipPath="url(#thirdReveal)" stroke="#0e0b0a" strokeLinecap="round" fill="none">
              {/* the name, gouged over and over until no letter is left */}
              {Array.from({ length: 16 }).map((_, i) => (
                <path key={i} d={`M ${-200 + i * 12} ${-40 + (i % 3) * 5} l ${8 + (i % 4) * 4} ${38 - (i % 2) * 8}`} strokeWidth={3.2} />
              ))}
              <path d="M -206 -16 C -160 -32 -100 -4 -14 -22 M -200 -4 C -140 4 -80 -14 -20 -2" strokeWidth={4} />
              <text x={112} y={0} textAnchor="middle" fontFamily={FONT.memory} fontSize={46} fill="#0e0b0a" stroke="none" filter="url(#freshScratch)">— 2027</text>
            </g>
          </g>
        )}
        {old > 0 && (
          <g transform="translate(0 182)">
            {/* older lines, worn almost smooth: the names gone, only the years left */}
            {([[0, '1952'], [46, '1931']] as const).map(([dy, yr]) => (
              <g key={yr} transform={`translate(0 ${dy})`}>
                <path d="M -190 -12 q 26 -12 52 0 t 52 0 t 52 0" stroke="#121214" strokeWidth={5} fill="none" />
                <text x={98} y={2} textAnchor="middle" fontFamily={FONT.memory} fontSize={44} fill={night ? '#6a7080' : '#9a958d'}>— {yr}</text>
                <text x={96} y={0} textAnchor="middle" fontFamily={FONT.memory} fontSize={44} fill="#0e0b0a">— {yr}</text>
              </g>
            ))}
            {/* the moss over them, scraped away patch by patch */}
            {[[-130, -12, 110, 34], [40, -10, 130, 36], [150, 30, 100, 32], [-60, 38, 150, 32]].map(([mx, my, rx, ry], i) => (
              <ellipse key={i} cx={mx} cy={my} rx={rx} ry={ry} fill="#151a12" opacity={0.96 * (1 - Math.min(1, Math.max(0, old * 4 - i)))} />
            ))}
          </g>
        )}
      </g>
      {maa > 0 && (
        <g opacity={maa} transform="translate(700 1150) scale(0.62)">
          <path d="M -160 0 C -170 -110 -150 -210 -108 -268 C -86 -300 -74 -330 -66 -362 C -56 -430 56 -430 66 -362 C 74 -330 86 -300 108 -268 C 150 -210 170 -110 160 0 Z" fill="#050608" stroke={night ? '#2a3550' : '#5d6470'} strokeWidth={4} />
        </g>
      )}
      {crows && (
        <g>
          <DeadCrow x={185} y={1680} s={1.25} flip toward={35} />
          <DeadCrow x={900} y={1695} s={1.25} toward={35} />
          <DeadCrow x={560} y={1745} s={1.3} toward={85} />
        </g>
      )}
    </g>
  );
};

// Down at the ground in front of the well, by day: three dead crows on their backs, big in the frame, every
// neck bent round toward the well looming behind them.
export const CrowsClose: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="ccGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a352e" /><stop offset="100%" stopColor="#1e1c18" /></linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#ccGround)" />
    <g transform="translate(540 900) scale(1.8) translate(-540 -1450)"><Well t={t} tod="day" /></g>
    <rect x={0} y={1680} width={1080} height={240} fill="url(#ccGround)" />
    <rect x={0} y={1000} width={1080} height={920} fill="#000" opacity={0.12} />
    {Array.from({ length: 26 }).map((_, i) => (
      <ellipse key={i} cx={(i * 211) % 1080} cy={1080 + ((i * 137) % 820)} rx={6 + (i % 4) * 4} ry={3 + (i % 3) * 2} fill="#14120f" opacity={0.7} />
    ))}
    <DeadCrow x={250} y={1330} s={2.1} flip toward={50} />
    <DeadCrow x={830} y={1390} s={2.1} toward={50} />
    <DeadCrow x={540} y={1700} s={2.5} toward={90} />
  </g>
);

// Looking straight down the shaft. hand 0..1: a pale hand breaking the black water.
// chunni: Maa's dupatta floating on the water. arm 0..1: Aaru's own arm reaching down into the shaft.
export const WellDown: React.FC<{ t: number; hand?: number; ripple?: number; chunni?: number; arm?: number; children?: React.ReactNode }> = ({
  t, hand = 0, ripple = 0, chunni = 0, arm = 0, children,
}) => (
  <g>
    <rect width={1080} height={1920} fill="#020202" />
    {Array.from({ length: 9 }).map((_, i) => {
      const r = 760 - i * 75;
      return (
        <g key={i}>
          <circle cx={540} cy={960} r={r} fill={`rgb(${42 - i * 4},${40 - i * 4},${38 - i * 4})`} />
          <circle cx={540} cy={960} r={r} fill="none" stroke="#0a0a0a" strokeWidth={5} strokeDasharray="60 14" />
        </g>
      );
    })}
    <circle cx={540} cy={960} r={150} fill="#030405" />
    <ellipse cx={520} cy={930} rx={60} ry={30} fill="#5a6577" opacity={0.15} />
    {ripple > 0 && [0, 1, 2].map((k) => {
      const p = (ripple + k / 3) % 1;
      return <circle key={k} cx={540} cy={960} r={20 + p * 120} fill="none" stroke="#8a95a8" strokeWidth={2} opacity={0.35 * (1 - p)} />;
    })}
    {hand > 0 && (
      <g transform={`translate(540 990) scale(${0.6 + hand * 0.6})`} opacity={hand}>
        <path d="M -40 60 L -44 -10 Q -46 -30 -36 -32 L -34 -80 Q -30 -96 -20 -80 L -16 -36 L -12 -100 Q -6 -116 2 -100 L 4 -38 L 10 -96 Q 18 -110 24 -94 L 22 -32 L 32 -70 Q 42 -82 46 -64 L 36 -4 Q 30 40 26 60 Z" fill="#d9d6cf" />
        <path d="M -40 60 L 26 60" stroke="#b9b4aa" strokeWidth={4} />
      </g>
    )}
    {chunni > 0 && (
      <path opacity={chunni} d={`M 470 ${930 + Math.sin(t * 1.2) * 6} Q 520 ${900 + Math.sin(t * 1.5) * 10} 600 ${940 + Math.cos(t * 1.1) * 8} Q 630 990 560 1010 Q 500 1000 470 ${930 + Math.sin(t * 1.2) * 6} Z`} fill="#5e1b24" />
    )}
    {children}
    {arm > 0 && (
      <g transform={`translate(0 ${(1 - arm) * 900})`}>
        {/* his forearm coming in from the bottom right, fingers spread toward the water */}
        <path d="M 760 1920 L 600 1230 Q 590 1160 630 1140 Q 690 1130 710 1200 L 1000 1920 Z" fill="#050505" stroke="#1c2230" strokeWidth={3} />
        <path d="M 612 1160 L 570 1060 M 640 1140 L 620 1020 M 670 1140 L 668 1015 M 696 1156 L 712 1050 M 600 1200 L 540 1170" stroke="#050505" strokeWidth={26} strokeLinecap="round" />
      </g>
    )}
  </g>
);
