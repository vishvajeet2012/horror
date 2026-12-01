// Story 2 Part 3 props: Abhay dancing on strings, ghunghroo growing on his ankle, his feet pinned to
// the floor, the Govind Dev ji temple at dawn, Gangaram's puppet shop, the boli, the 1880s darbar,
// his feet walking on their own, the belt on the bed, and the mirror.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { Kathputli } from './kp-puppets';
import { ManFace } from './kp-people';
import { Ghunghroo } from './kp-part2';

const rad = (d: number) => (d * Math.PI) / 180;
// End point of a segment of length len at angle a (deg, 0 = straight down, + = toward +x).
const seg = (x: number, y: number, len: number, a: number): [number, number] => [x + Math.sin(rad(a)) * len, y + Math.cos(rad(a)) * len];

// Abhay in his moonlit room, danced like a puppet: neck tilted, one knee yanked up, arms jerked
// about, a thread from his head, wrists and knees up into the dark.
export const DancingAbhay: React.FC<{ t: number; neck: number; lift: number; armL: number; armR: number; threads?: number }> = ({
  t, neck, lift, armL, armR, threads = 1,
}) => {
  const hip: [number, number] = [540, 1170];
  const shL: [number, number] = [445, 830], shR: [number, number] = [635, 830];
  const elR = seg(shR[0], shR[1], 170, 20 + armR * 135), wrR = seg(elR[0], elR[1], 150, 20 + armR * 135 - 25 - armR * 30);
  const elL = seg(shL[0], shL[1], 170, -20 - armL * 135), wrL = seg(elL[0], elL[1], 150, -20 - armL * 135 + 25 + armL * 30);
  const knL: [number, number] = [470 - lift * 10, 1410 - lift * 210], ftL: [number, number] = [480, 1650 - lift * 230];
  const knR: [number, number] = [610, 1410], ftR: [number, number] = [612, 1650];
  const head = seg(540, 800, 95, 180 + neck);
  const limb = (pts: [number, number][], w: number, key: string) => {
    const d = `M ${pts.map((p) => p.join(' ')).join(' L ')}`;
    return (
      <g key={key}>
        <path d={d} stroke="#8a9ad0" strokeWidth={w + 8} strokeLinecap="round" strokeLinejoin="round" fill="none" transform="translate(6 0)" />
        <path d={d} stroke="#04050a" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    );
  };
  return (
    <g>
      <defs>
        <radialGradient id="daWall" cx="50%" cy="48%" r="58%">
          <stop offset="0%" stopColor="#3a4880" />
          <stop offset="60%" stopColor="#161c38" />
          <stop offset="100%" stopColor="#05060c" />
        </radialGradient>
        <pattern id="daJ" width={40} height={40} patternUnits="userSpaceOnUse">
          <rect width={40} height={40} fill="#8a9ac8" />
          <path d="M 0 20 L 20 0 L 40 20 L 20 40 Z" fill="none" stroke="#0b0e1a" strokeWidth={8} />
        </pattern>
      </defs>
      <rect width={1080} height={1920} fill="url(#daWall)" />
      <rect y={1650} width={1080} height={270} fill="#0a0c16" />
      <polygon points="-100,1650 380,1650 300,1920 -260,1920" fill="url(#daJ)" opacity={0.18} />
      <polygon points="40,420 260,380 260,900 40,960" fill="url(#daJ)" opacity={0.35} />
      <g opacity={threads} stroke="#d8e0ff" strokeWidth={1.6}>
        {[wrL, wrR, knL, knR].map((p, i) => <line key={i} x1={p[0]} y1={p[1]} x2={p[0] + (i - 1.5) * 20} y2={-300} opacity={0.6} />)}
        <line x1={head[0]} y1={head[1] - 70} x2={head[0]} y2={-300} opacity={0.7} />
      </g>
      <ellipse cx={540} cy={1660} rx={200} ry={24} fill="#000" opacity={0.6} />
      {limb([hip, knR, ftR], 54, 'legR')}
      {limb([[490, 1170], knL, ftL], 54, 'legL')}
      <path d="M 445 820 L 635 820 L 650 1060 L 680 1250 L 400 1250 L 430 1060 Z" fill="#04050a" stroke="#8a9ad0" strokeWidth={6} />
      {limb([shR, elR, wrR], 46, 'armR')}
      {limb([shL, elL, wrL], 46, 'armL')}
      <g transform={`rotate(${neck} 540 800)`}>
        <rect x={515} y={760} width={50} height={60} fill="#04050a" />
        <ellipse cx={540} cy={705} rx={62} ry={78} fill="#04050a" stroke="#8a9ad0" strokeWidth={6} />
      </g>
      {[ftL].map((p, i) => <circle key={i} cx={p[0] + 14} cy={p[1] - 26} r={7} fill="#f3d27a" opacity={0.8} />)}
    </g>
  );
};

// One ankle up close with a thread sunk into the skin and `count` ghunghroo hanging from it
// (fractional count fades the newest one in). lift raises the foot off the floor.
// wood 0..1 = wood-grain stripes creeping down his calf (Part 5).
export const AnkleClose: React.FC<{ t: number; count: number; night?: boolean; lift?: number; thread?: string; jingle?: number; wood?: number }> = ({
  t, count, night = false, lift = 0, thread = '#8a0d14', jingle = 0, wood = 0,
}) => {
  const skinA = night ? '#3a4058' : '#5a3524', skinB = night ? '#7a84a4' : '#b07a5a';
  const floor = night ? '#0c0e18' : '#8a5a48';
  const dy = -lift * 200;
  const slots = [-1.5, -0.5, 0.5, 1.5, -2.5, 2.5, 0];
  return (
    <g>
      <defs>
        <linearGradient id="acSkin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={skinA} />
          <stop offset="50%" stopColor={skinB} />
          <stop offset="100%" stopColor={skinA} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill={night ? '#05060c' : '#3a2418'} />
      <rect y={1540} width={1080} height={380} fill={floor} />
      <ellipse cx={600} cy={1560} rx={360 - lift * 120} ry={40} fill="#000" opacity={0.45 - lift * 0.2} />
      <g transform={`translate(0 ${dy}) rotate(${lift * -6} 540 1300)`}>
        <path d="M 400 -40 L 410 1180 C 400 1300 420 1420 470 1500 C 560 1550 760 1540 900 1525 C 960 1515 970 1470 930 1445 C 820 1420 700 1380 660 1300 L 680 -40 Z" fill="url(#acSkin)" />
        <ellipse cx={660} cy={1300} rx={20} ry={26} fill="#000" opacity={0.18} />
        {wood > 0 && (
          <g opacity={wood}>
            <path d="M 404 -40 L 410 1180 L 676 1180 L 680 -40 Z" fill="#8a5a33" opacity={0.55 * wood} />
            {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${420 + i * 44} -40 C ${440 + i * 44} 300 ${410 + i * 44} 700 ${430 + i * 44} ${-40 + 1220 * wood}`} stroke="#4a2a12" strokeWidth={5} fill="none" />)}
          </g>
        )}
        {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={930 - i * 36} cy={1500 - i * 6} rx={18 - i} ry={14} fill={skinB} opacity={0.9} />)}
        <path d="M 404 1215 Q 540 1265 676 1215" stroke="#e8b8a0" strokeWidth={16} fill="none" opacity={night ? 0.15 : 0.4} />
        <path d="M 404 1215 Q 540 1265 676 1215" stroke={thread} strokeWidth={8} fill="none" />
        {slots.map((sx, k) => {
          const op = Math.max(0, Math.min(1, count - k));
          if (op <= 0) return null;
          const x = 540 + sx * 48, y = 1240 - Math.abs(sx) * 6, sw = noise2D(`acb${k}`, t * 3 + jingle * 20, 0) * (6 + jingle * 18);
          return (
            <g key={k} opacity={op} transform={`rotate(${sw} ${x} ${y})`}>
              <line x1={x} y1={y} x2={x} y2={y + 26} stroke={thread} strokeWidth={4} />
              <Ghunghroo x={x} y={y + 46} s={1.5} />
            </g>
          );
        })}
      </g>
    </g>
  );
};

// Govind Dev ji at first light: the long white temple front, lamps in its arches, saffron flags,
// birds. slack 0..1 = the threads above him going limp and falling away.
export const DawnTemple: React.FC<{ t: number; slack: number }> = ({ t, slack }) => (
  <g>
    <defs>
      <linearGradient id="dtSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1a2a5a" />
        <stop offset="55%" stopColor="#c86a7a" />
        <stop offset="80%" stopColor="#f2b06a" />
      </linearGradient>
      <radialGradient id="dtLamp">
        <stop offset="0%" stopColor="#ffd28a" stopOpacity={0.9} />
        <stop offset="100%" stopColor="#ffd28a" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1500} fill="url(#dtSky)" />
    <circle cx={820} cy={1060} r={120} fill="#ffe0a0" opacity={0.35} />
    <rect y={1440} width={1080} height={480} fill="#3a2a2a" />
    <rect x={-20} y={1060} width={1120} height={400} fill="#efe4d0" />
    <rect x={-20} y={1040} width={1120} height={30} fill="#d8cbb4" />
    {Array.from({ length: 27 }).map((_, i) => <path key={i} d={`M ${i * 42 - 20} 1040 l 8 -26 l 26 0 l 8 26 Z`} fill="#efe4d0" />)}
    {[140, 540, 940].map((x, i) => (
      <g key={x}>
        <rect x={x - 70} y={900} width={14} height={140} fill="#efe4d0" /><rect x={x + 56} y={900} width={14} height={140} fill="#efe4d0" />
        <path d={`M ${x - 90} 906 Q ${x} ${i === 1 ? 760 : 800} ${x + 90} 906 Z`} fill="#f6efe2" />
        <line x1={x} y1={i === 1 ? 770 : 810} x2={x} y2={i === 1 ? 690 : 740} stroke="#5a3a2a" strokeWidth={4} />
        <path d={`M ${x} ${i === 1 ? 692 : 742} L ${x + 50 + Math.sin(t * 5 + i) * 6} ${i === 1 ? 708 : 758} L ${x} ${i === 1 ? 724 : 774} Z`} fill="#e8701a" />
      </g>
    ))}
    {Array.from({ length: 9 }).map((_, i) => {
      const x = 60 + i * 120, big = i === 4;
      return (
        <g key={`a${i}`}>
          <path d={`M ${x - (big ? 60 : 44)} 1440 L ${x - (big ? 60 : 44)} ${big ? 1230 : 1270} Q ${x - (big ? 60 : 44)} ${big ? 1140 : 1190} ${x} ${big ? 1120 : 1170} Q ${x + (big ? 60 : 44)} ${big ? 1140 : 1190} ${x + (big ? 60 : 44)} ${big ? 1230 : 1270} L ${x + (big ? 60 : 44)} 1440 Z`} fill="#4a3022" />
          <circle cx={x} cy={1380} r={50} fill="url(#dtLamp)" opacity={0.8 + noise2D(`dl${i}`, t * 6, 0) * 0.2} />
          <ellipse cx={x} cy={1392} rx={6} ry={10} fill="#fff0c0" />
        </g>
      );
    })}
    {[[200, 1600], [330, 1610], [700, 1620], [820, 1600], [930, 1615]].map(([x, y], i) => (
      <g key={`p${i}`} fill="#1a1012">
        <rect x={x - 22} y={y - 90} width={44} height={110} rx={18} /><circle cx={x} cy={y - 104} r={18} />
      </g>
    ))}
    {Array.from({ length: 6 }).map((_, i) => {
      const x = ((t * 60 + i * 190) % 1300) - 100, y = 300 + i * 60 + Math.sin(t * 2 + i) * 20;
      return <path key={`b${i}`} d={`M ${x - 14} ${y} q 14 -12 14 0 q 0 -12 14 0`} stroke="#2a1a2a" strokeWidth={3} fill="none" />;
    })}
    {Array.from({ length: 8 }).map((_, i) => {
      const x = 120 + i * 120, drop = slack * (300 + i * 40), sway = slack * 120 * (i % 2 ? 1 : -1);
      return <path key={`th${i}`} d={`M ${x} ${-50 + drop} Q ${x + sway} ${500 + drop} ${x + sway * 0.4} ${1000 + drop}`} stroke="#e8edff" strokeWidth={1.6} fill="none" opacity={0.5 * (1 - slack)} />;
    })}
  </g>
);

// Gangaram's shop in Tripolia bazaar: walls of hanging kathputlis, the old man at the counter holding
// one. drop 0..1 lets it fall from his hand. abhay 0..1 = one puppet up on the wall has Abhay's painted
// face, turning toward you (turn 0..1). look = where every puppet's eyes point (for the evening lane).
const SHOP_ROWS = [{ y: 330, s: 0.55, n: 6 }, { y: 700, s: 0.62, n: 6 }, { y: 1080, s: 0.66, n: 5 }];
const SHOP_COLORS: [string, string, string][] = [
  ['#a3171c', '#d9a21b', '#c8571b'], ['#1f3f8a', '#c8571b', '#d9a21b'], ['#a01f6a', '#d9a21b', '#1f3f8a'],
  ['#d9a21b', '#a3171c', '#6b1fa0'], ['#c8571b', '#1f3f8a', '#a3171c'], ['#6b1fa0', '#d9a21b', '#a3171c'],
];
export const ABHAY_PUPPET: [number, number] = [790, 700];
export const PuppetShop: React.FC<{
  t: number; keeper?: boolean; drop?: number; talk?: number; abhay?: number; turn?: number; look?: [number, number] | null; dusk?: boolean;
}> = ({ t, keeper = true, drop = 0, talk = 0, abhay = 0, turn = 0, look = null, dusk = false }) => (
  <g>
    <defs>
      <radialGradient id="psWall" cx="50%" cy="40%" r="70%">
        <stop offset="0%" stopColor={dusk ? '#8a4a3a' : '#d8904a'} />
        <stop offset="100%" stopColor={dusk ? '#2a1414' : '#6a3a1a'} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#psWall)" />
    {[200, 570, 950].map((y) => <rect key={y} x={0} y={y} width={1080} height={14} fill="#4a2a14" />)}
    {SHOP_ROWS.map((r, ri) => Array.from({ length: r.n }).map((_, i) => {
      const x = 110 + i * (860 / (r.n - 1)) + (ri % 2) * 20;
      if (ri === 1 && Math.abs(x - ABHAY_PUPPET[0]) < 40 && abhay > 0) return null;
      const [c1, c2, c3] = SHOP_COLORS[(i + ri * 2) % 6];
      const lk: [number, number] = look ? [Math.max(-5, Math.min(5, (look[0] - x) / 120)), Math.max(-3, Math.min(4, (look[1] - r.y) / 200))] : [0, 0];
      const tilt = look ? Math.max(-25, Math.min(25, (look[0] - x) / 25)) : noise2D(`pst${ri}${i}`, t * 0.1, 0) * 4;
      return (
        <Kathputli key={`${ri}-${i}`} x={x} y={r.y} s={r.s} kind={(i + ri) % 2 ? 'f' : 'm'} c1={c1} c2={c2} c3={c3}
          sway={noise2D(`psw${ri}${i}`, t * 0.3, 0) * 2} headTilt={tilt} look={lk} stringTop={-(r.y - (ri ? [200, 570, 950][ri - 1] : 0)) / r.s + 30} />
      );
    }))}
    {abhay > 0 && (
      <g opacity={abhay}>
        <Kathputli x={ABHAY_PUPPET[0]} y={ABHAY_PUPPET[1]} s={0.62} kind="m" c1="#2b2f3a" c2="#3a3f4a" c3="#2b2f3a" stringTop={-180} headTilt={0} />
        <g transform={`translate(${ABHAY_PUPPET[0] + (1 - turn) * 10} ${ABHAY_PUPPET[1]}) scale(${0.15 + turn * 0.85} 1)`}>
          <ManFace cx={0} cy={0} s={0.145} t={t} id="abhayPuppet" paint={1} headOnly eyes={turn > 0.9 ? 'wide' : 'open'} />
        </g>
      </g>
    )}
    {keeper && (
      <g>
        <ManFace cx={540} cy={1250} s={1.15} t={t} id="gangaram" old pagdi="#a3171c" talk={talk} />
        <g transform={`translate(0 ${drop * drop * 900}) rotate(${drop * 80} 830 1400)`}>
          <Kathputli x={830} y={1400} s={0.75} kind="f" c1="#1f3f8a" c2="#a3171c" c3="#d9a21b" stringTop={-260} />
        </g>
        <path d="M 760 1100 C 800 1080 860 1080 890 1110 L 880 1150 C 840 1140 800 1140 770 1150 Z" fill="#6b4129" />
        <rect x={0} y={1700} width={1080} height={220} fill="#3a2414" />
      </g>
    )}
  </g>
);

// An old open palm holding the little boli: two bamboo slats bound with thread.
export const BoliPalm: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <radialGradient id="bpBg" cx="50%" cy="45%" r="70%">
        <stop offset="0%" stopColor="#6a3a1a" />
        <stop offset="100%" stopColor="#120a05" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#bpBg)" />
    <path d="M 200 1920 C 220 1600 300 1300 420 1180 L 760 1160 C 860 1260 900 1560 880 1920 Z" fill="#7a4a30" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M ${450 + i * 90} 1190 C ${440 + i * 92} 1060 ${450 + i * 94} ${960 - Math.abs(i - 1.5) * 30} ${470 + i * 92} ${900 - Math.abs(i - 1.5) * 40}`}
        stroke="#7a4a30" strokeWidth={70} strokeLinecap="round" fill="none" />
    ))}
    <path d="M 420 1300 C 330 1240 280 1150 300 1060" stroke="#7a4a30" strokeWidth={72} strokeLinecap="round" fill="none" />
    <path d="M 430 1330 C 520 1380 640 1380 740 1320 M 470 1430 C 560 1460 660 1450 760 1410" stroke="#4a2a18" strokeWidth={5} fill="none" opacity={0.7} />
    <g transform={`translate(590 1270) rotate(${-12 + noise2D('bpw', t * 0.5, 0) * 2})`}>
      <rect x={-110} y={-22} width={220} height={20} rx={8} fill="#d8c08a" />
      <rect x={-110} y={2} width={220} height={20} rx={8} fill="#c8ac74" />
      <line x1={-100} y1={0} x2={100} y2={0} stroke="#3a2a14" strokeWidth={3} />
      {[-80, -66, 66, 80].map((x) => <rect key={x} x={x - 4} y={-26} width={8} height={52} fill="#a3171c" />)}
    </g>
  </g>
);

// 1880s, the Jaipur darbar, in old sepia: arches, a puppet stage, and above it the long-fingered
// puppeteer working the crossbars. nostrings 0..1: the strings vanish and the puppets keep dancing.
// wood 0..1: a man at the side of the court turns to wood.
const SEP = (k: number) => `rgb(${Math.round(60 + k * 170)},${Math.round(42 + k * 130)},${Math.round(26 + k * 90)})`;
export const Darbar: React.FC<{ t: number; nostrings: number; wood: number }> = ({ t, nostrings, wood }) => (
  <g>
    <rect width={1080} height={1920} fill={SEP(0.35)} />
    {[180, 540, 900].map((x) => (
      <g key={x}>
        <path d={`M ${x - 150} 1500 L ${x - 150} 520 Q ${x - 150} 330 ${x} 300 Q ${x + 150} 330 ${x + 150} 520 L ${x + 150} 1500 Z`} fill={SEP(0.12)} />
        <rect x={x + 150} y={300} width={30} height={1200} fill={SEP(0.55)} />
      </g>
    ))}
    {[300, 780].map((x) => <circle key={x} cx={x} cy={420} r={40} fill={SEP(0.9)} opacity={0.6 + noise2D(`dc${x}`, t * 4, 0) * 0.2} />)}
    <rect x={0} y={1500} width={1080} height={420} fill={SEP(0.25)} />
    <rect x={300} y={760} width={480} height={420} fill={SEP(0.05)} />
    <path d="M 300 760 L 780 760 L 780 820 Q 540 880 300 820 Z" fill={SEP(0.45)} />
    <rect x={280} y={1170} width={520} height={40} fill={SEP(0.5)} />
    {/* The puppeteer: tall turban and impossibly long fingers on the crossbars. */}
    <g fill={SEP(0.02)}>
      <ellipse cx={540} cy={470} rx={70} ry={64} />
      <circle cx={518} cy={470} r={6} fill={SEP(1)} /><circle cx={562} cy={470} r={6} fill={SEP(1)} />
      <path d="M 470 440 Q 540 360 610 440 L 620 420 Q 540 320 460 420 Z" />
      <path d="M 440 560 L 640 560 L 660 700 L 420 700 Z" />
      {[-1, 1].map((sd) => <path key={sd} d={`M ${540 + sd * 100} 580 Q ${540 + sd * 230} 600 ${540 + sd * 200} 690`} stroke={SEP(0.02)} strokeWidth={34} fill="none" strokeLinecap="round" />)}
      {[-1, 1].map((sd) => [0, 1, 2, 3].map((k) => <path key={`${sd}${k}`} d={`M ${540 + sd * 200} 690 q ${sd * (10 + k * 14)} 60 ${sd * (k * 10)} 160`} stroke={SEP(0.02)} strokeWidth={9} fill="none" strokeLinecap="round" />))}
    </g>
    {[-1, 1].map((sd) => <rect key={`cb${sd}`} x={540 + sd * 200 - 70} y={850} width={140} height={12} fill={SEP(0.3)} />)}
    {[[420, -1], [540, 0], [660, 1]].map(([x, sd], i) => {
      const bob = Math.abs(Math.sin(t * 5 + i)) * 30;
      return (
        <g key={i}>
          <g opacity={1 - nostrings} stroke={SEP(0.7)} strokeWidth={1.5}>
            <line x1={x} y1={980 - bob} x2={540 + (sd === 0 ? -1 : sd) * 200} y2={860} />
          </g>
          <Kathputli x={x} y={1000 - bob} s={0.55} kind={i % 2 ? 'f' : 'm'} c1={SEP(0.4)} c2={SEP(0.6)} c3={SEP(0.3)} face={SEP(0.8)} stringTop={-60} sway={Math.sin(t * 5 + i) * 8} />
        </g>
      );
    })}
    {/* The man by the pillar, turning to wood: grain spreads over him and his joints split. */}
    <g transform="translate(930 1500)">
      <rect x={-50} y={-430} width={100} height={330} rx={30} fill={SEP(0.22 + wood * 0.45)} />
      <circle cx={0} cy={-480} r={50} fill={SEP(0.22 + wood * 0.45)} />
      <rect x={-46} y={-110} width={36} height={110} fill={SEP(0.22 + wood * 0.45)} /><rect x={10} y={-110} width={36} height={110} fill={SEP(0.22 + wood * 0.45)} />
      <g opacity={wood} stroke={SEP(0.1)} strokeWidth={3} fill="none">
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-40 + i * 20} -420 q 10 160 0 310`} />)}
        <path d="M -50 -260 L 50 -260 M -46 -60 L -10 -60 M 10 -60 L 46 -60 M -40 -440 Q 0 -450 40 -440" strokeWidth={5} />
      </g>
    </g>
    {[[120, 1820], [280, 1800], [450, 1830], [640, 1810], [810, 1825], [980, 1805]].map(([x, y], i) => (
      <g key={`au${i}`} fill={SEP(0.03)}>
        <ellipse cx={x} cy={y} rx={70} ry={120} /><circle cx={x} cy={y - 140} r={42} />
        <path d={`M ${x - 46} ${y - 150} Q ${x} ${y - 210} ${x + 46} ${y - 150} Z`} />
      </g>
    ))}
  </g>
);

// Looking down at his own feet walking a dusk lane by themselves, a ghunghroo on each step.
export const FeetWalking: React.FC<{ t: number; step: number }> = ({ t, step }) => {
  const ph = step % 1, side = Math.floor(step) % 2;
  const scroll = (t * 300) % 170;
  // Seen from his own eyes: pajama legs coming up from the bottom edge, bare feet, toes pointing away.
  const foot = (x: number, fwd: number, flip: number) => (
    <g transform={`translate(${x} ${1250 - fwd * 230}) scale(${flip} 1)`}>
      <ellipse cx={10} cy={250} rx={95} ry={26} fill="#000" opacity={0.3} />
      <path d="M -62 230 C -74 120 -66 10 -40 -70 C -20 -120 30 -126 52 -80 C 74 -20 72 110 58 230 Z" fill="#a8785a" />
      {[[-34, -96, 15], [-10, -110, 13], [12, -110, 12], [32, -100, 11], [48, -84, 9]].map(([dx, dy, r], i) => <ellipse key={i} cx={dx} cy={dy} rx={r} ry={r * 1.15} fill="#b8886a" />)}
      <path d="M -58 200 Q 0 222 56 200" stroke="#1a0c0c" strokeWidth={6} fill="none" />
      <Ghunghroo x={-6} y={232} s={1.3} /><Ghunghroo x={24} y={226} s={1.2} />
      <path d="M -96 640 L -84 230 Q 0 250 86 230 L 104 640 Z" fill="#d8d2c4" />
      <path d="M -84 230 Q 0 250 86 230" stroke="#9a9488" strokeWidth={6} fill="none" />
    </g>
  );
  return (
    <g>
      <rect width={1080} height={1920} fill="#5a3e3e" />
      {Array.from({ length: 14 }).map((_, r) => Array.from({ length: 8 }).map((__, c) => (
        <rect key={`${r}-${c}`} x={c * 170 - (r % 2) * 85 - 40} y={r * 170 + scroll - 170} width={160} height={160} rx={16} fill={(r + c) % 3 ? '#76524e' : '#82605a'} />
      )))}
      {foot(390, side ? Math.sin(ph * Math.PI) : 0.25 * (1 - ph), -1)}
      {foot(690, side ? 0.25 * (1 - ph) : Math.sin(ph * Math.PI), 1)}
      <rect width={1080} height={1920} fill="#2a1030" opacity={0.22} />
    </g>
  );
};

// The foot of his bed at night, seen from the end: his two soles side by side, ankles strapped to the
// bed post with his belt. cut 1 = feet gone, the belt sliced through and hanging.
export const BedBelt: React.FC<{ t: number; cut: number }> = ({ t, cut }) => (
  <g>
    <defs>
      <radialGradient id="bbMoon" cx="25%" cy="30%" r="80%">
        <stop offset="0%" stopColor="#2a3660" />
        <stop offset="100%" stopColor="#04050a" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#bbMoon)" />
    <path d="M 0 820 C 300 700 700 690 1080 760 L 1080 1100 L 0 1100 Z" fill="#3a4670" />
    <path d="M 120 900 C 300 760 520 760 760 820" stroke="#24304e" strokeWidth={30} fill="none" opacity={0.6} />
    <rect x={0} y={1100} width={1080} height={110} fill="#2a1c12" />
    <rect x={0} y={1100} width={1080} height={14} fill="#4a3424" />
    <rect x={860} y={560} width={96} height={1360} fill="#2a1c12" />
    <rect x={860} y={560} width={14} height={1360} fill="#4a3424" />
    {cut < 0.5 ? (
      <g>
        {[420, 620].map((x, i) => (
          <g key={x}>
            <path d={`M ${x - 70} 1080 C ${x - 84} 960 ${x - 70} 860 ${x - 30} 820 C ${x - 4} 796 ${x + 28} 796 ${x + 50} 822 C ${x + 84} 870 ${x + 86} 980 ${x + 70} 1080 Z`} fill="#7a84a8" />
            {[[-36, 812, 14], [-12, 798, 13], [12, 798, 12], [32, 806, 11], [50, 822, 9]].map(([dx, y, r], k) => <ellipse key={k} cx={x + dx * (i ? -1 : 1)} cy={y} rx={r} ry={r * 1.1} fill="#8a94b8" />)}
            <ellipse cx={x} cy={1040} rx={46} ry={24} fill="#5a6488" opacity={0.6} />
          </g>
        ))}
        <path d="M 330 1000 C 450 1030 610 1030 720 1000 C 790 980 850 990 900 1010" stroke="#5a3a1c" strokeWidth={44} fill="none" />
        <path d="M 900 1010 C 980 1030 980 960 900 950" stroke="#5a3a1c" strokeWidth={36} fill="none" />
        <rect x={640} y={986} width={62} height={48} rx={6} fill="none" stroke="#c8c0a8" strokeWidth={7} />
      </g>
    ) : (
      <g>
        <path d="M 120 900 C 300 860 500 900 700 860" stroke="#5a6a98" strokeWidth={60} fill="none" opacity={0.5} />
        <path d="M 900 1010 C 980 1030 980 960 900 950" stroke="#5a3a1c" strokeWidth={36} fill="none" />
        <path d="M 905 1010 C 890 1100 870 1180 860 1290" stroke="#5a3a1c" strokeWidth={40} fill="none" />
        <path d="M 842 1290 l 8 34 l 12 -26 l 10 30 l 10 -26" stroke="#5a3a1c" strokeWidth={10} fill="none" />
        <path d="M 330 1030 C 420 1060 520 1050 600 1030" stroke="#5a3a1c" strokeWidth={40} fill="none" />
        <path d="M 600 1012 l 20 10 l -16 12 l 22 10" stroke="#5a3a1c" strokeWidth={10} fill="none" />
        <rect x={430} y={1012} width={62} height={48} rx={6} fill="none" stroke="#c8c0a8" strokeWidth={7} transform="rotate(-12 461 1036)" />
      </g>
    )}
    <rect width={1080} height={1920} fill="#0a1a40" opacity={0.18} />
  </g>
);

// Up close on the puppet with his face: his own head, painted, on a wooden neck rod, in a dark
// puppet's costume, strings running up from it. lunge 0..1 pushes it into the lens.
export const AbhayPuppetClose: React.FC<{ t: number; lunge?: number; tilt?: number }> = ({ t, lunge = 0, tilt = 0 }) => (
  <g>
    <defs>
      <radialGradient id="apBg" cx="50%" cy="45%" r="70%">
        <stop offset="0%" stopColor="#b8763a" />
        <stop offset="100%" stopColor="#2a1408" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#apBg)" />
    {[[120, 600, '#a3171c'], [960, 520, '#1f3f8a'], [140, 1500, '#d9a21b'], [950, 1420, '#a01f6a']].map(([x, y, c], i) => (
      <g key={i} opacity={0.35}><ellipse cx={x as number} cy={y as number} rx={60} ry={80} fill="#c9a874" /><path d={`M ${(x as number) - 90} ${(y as number) + 120} L ${(x as number) + 90} ${(y as number) + 120} L ${(x as number) + 150} ${(y as number) + 520} L ${(x as number) - 150} ${(y as number) + 520} Z`} fill={c as string} /></g>
    ))}
    <g transform={`translate(540 ${880 + lunge * 60}) scale(${1 + lunge * 0.8}) translate(-540 -880)`}>
      {[-1, 1].map((sd) => <line key={sd} x1={540 + sd * 260} y1={1420} x2={540 + sd * 200} y2={-100} stroke="#d9cfb6" strokeWidth={3} opacity={0.5} />)}
      <line x1={540} y1={560} x2={540} y2={-100} stroke="#d9cfb6" strokeWidth={3} opacity={0.55} />
      <path d="M 200 1920 C 210 1500 330 1320 450 1280 L 630 1280 C 750 1320 870 1500 880 1920 Z" fill="#2b2f3a" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={540} cy={1340 + i * 90} r={10} fill="#d8b04a" />)}
      <path d="M 450 1280 Q 540 1360 630 1280" stroke="#d8b04a" strokeWidth={10} fill="none" />
      <rect x={510} y={1140} width={60} height={160} fill="#8a5a33" />
      <ManFace cx={540} cy={880} s={1.75} t={t} id="abhayPuppetClose" paint={1} headOnly eyes="wide" tilt={tilt} />
    </g>
  </g>
);

// An old arched mirror with a gold mirror-work frame. Whatever is passed as children is the
// reflection. crack 0..1 runs cracks out from where it is struck.
export const Mirror: React.FC<{ t: number; crack: number; children: React.ReactNode }> = ({ t, crack, children }) => {
  const arch = 'M 190 1500 L 190 560 Q 190 300 540 280 Q 890 300 890 560 L 890 1500 Z';
  const cracks = [[-1, -0.6], [0.8, -1], [1, 0.3], [-0.4, 1], [0.2, 1], [-1, 0.5]];
  return (
    <g>
      <defs>
        <clipPath id="mrClip"><path d={arch} /></clipPath>
        <linearGradient id="mrSheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.12} />
          <stop offset="40%" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="60%" stopColor="#ffffff" stopOpacity={0.06} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="#07060a" />
      <g clipPath="url(#mrClip)">
        {children}
        <rect width={1080} height={1920} fill="url(#mrSheen)" />
        <g stroke="#e8eef8" strokeWidth={4} fill="none" opacity={0.85}>
          {cracks.map(([dx, dy], i) => {
            const len = 650 * crack;
            const x2 = 540 + dx * len, y2 = 800 + dy * len, mx = 540 + dx * len * 0.5 + (i % 2 ? 30 : -30), my = 800 + dy * len * 0.5;
            return <path key={i} d={`M 540 800 L ${mx} ${my} L ${x2} ${y2}`} />;
          })}
          {crack > 0.3 && <circle cx={540} cy={800} r={40 * crack} />}
        </g>
      </g>
      <path d={arch} fill="none" stroke="#a8862a" strokeWidth={48} />
      <path d={arch} fill="none" stroke="#e0c060" strokeWidth={8} />
      {Array.from({ length: 34 }).map((_, i) => {
        const u = i / 33, p = u < 0.33 ? [190, 1500 - u * 3 * 940] : u < 0.66 ? [190 + (u - 0.33) * 3 * 700, 300 + Math.abs(0.495 - u) * 1100] : [890, 560 + (u - 0.66) * 3 * 940];
        return <circle key={i} cx={p[0]} cy={p[1]} r={9} fill="#f0f4ff" opacity={0.5 + 0.4 * Math.sin(t * 3 + i)} />;
      })}
    </g>
  );
};
