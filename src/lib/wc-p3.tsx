// तेरह दिन, Part 3 ("तुलसी के नीचे", the user's script, days 5-7) scenes in काठ-छाप. Each fills 1080x1920.
// The tulsi chaura is always the same shot from the same place (the user's direction); only the earth,
// the footprints and who stands there change from day to day.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { random } from 'remotion';
import { Arch, Bust, Diya, INK, Khadaun, Niche, PAPER, PlasterWall, RED, T1, T2, T3, Tulsi } from './wc';
import { BackOf, Floor, LampRings, SuspectFace } from './wc-p1';
import { Payal } from './wc-p2';
import { FONT } from './fonts';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (p: number) => p * p * (3 - 2 * p);
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const jitter = (k: string, t: number, a: number) => noise2D(k, t * 25, 0) * a;

// ---------- Pieces ----------

// One bare footprint pressed into wet earth, toes up (walking away from us): heel, the narrow arch, the
// ball, five separate toes. left mirrors it.
export const Footprint: React.FC<{ x: number; y: number; s: number; rot?: number; left?: boolean; fill?: string; op?: number }> = ({ x, y, s, rot = 0, left = false, fill = INK, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${left ? -s : s} ${s})`} opacity={op}>
    <path d="M -1 34 C -11 34 -15 25 -13 14 C -11 4 -7 -2 -9 -13 C -11 -26 -3 -34 7 -34 C 17 -34 21 -24 19 -12 C 17 0 12 6 12 16 C 12 28 8 34 -1 34 Z" fill={fill} stroke={PAPER} strokeWidth={1.2} />
    {[[-6, -45, 6], [3, -48, 4.3], [10, -46, 3.9], [16, -42, 3.4], [21, -36, 2.9]].map(([cx, cy, r], k) => <ellipse key={k} cx={cx} cy={cy} rx={r} ry={r * 1.15} fill={fill} stroke={PAPER} strokeWidth={0.9} />)}
  </g>
);

// An old hand pressed flat on the earth, seen from above, fingers away from us, the thumb on the left
// (flip for the other hand): knuckle creases, veins, mud at the fingertips.
export const OldHand: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -60 120 C -70 60 -76 20 -70 -10 L -100 -60 C -110 -76 -92 -90 -80 -76 L -52 -40 L -58 -130 C -60 -150 -36 -152 -34 -132 L -26 -60 L -22 -150 C -22 -172 4 -172 4 -150 L 6 -60 L 18 -138 C 22 -158 46 -154 42 -134 L 32 -56 L 52 -110 C 60 -128 80 -118 74 -100 L 52 -20 C 50 40 46 80 40 120 Z"
      fill={PAPER} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {[[-46, -86], [-10, -96], [30, -84], [62, -66]].map(([kx, ky], i) => <g key={i}>{[0, 6].map((d) => <path key={d} d={`M ${kx - 9} ${ky + d} C ${kx - 3} ${ky - 3 + d} ${kx + 3} ${ky - 3 + d} ${kx + 9} ${ky + d}`} stroke={INK} strokeWidth={1.6} fill="none" />)}</g>)}
    {[-36, -10, 14].map((vx, i) => <path key={i} d={`M ${vx} 112 C ${vx + 6} 70 ${vx - 4} 20 ${vx + 4 + i * 6} -46`} stroke={INK} strokeWidth={2.2} fill="none" />)}
    {[0, 1, 2, 3].map((k) => <path key={`h${k}`} d={`M ${30 + k * 5} 110 C ${36 + k * 5} 60 ${40 + k * 4} 10 ${44 + k * 3} -30`} stroke={INK} strokeWidth={1.2 + k * 0.4} fill="none" />)}
    {[[-46, -140], [-9, -160], [30, -146], [64, -112], [-92, -70]].map(([mx, my], i) => <ellipse key={`m${i}`} cx={mx} cy={my} rx={10} ry={8} fill={INK} />)}
  </g>
);

// A फावड़ा: a long bamboo handle, the iron blade set across its top.
const Spade: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-13} y={-580} width={26} height={620} rx={10} fill={T2} stroke={PAPER} strokeWidth={4} />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M -11 ${-500 + k * 140} L 11 ${-490 + k * 140}`} stroke={PAPER} strokeWidth={3} />)}
    <path d="M -120 -570 L 120 -570 L 104 -730 C 44 -752 -44 -752 -104 -730 Z" fill={T3} stroke={INK} strokeWidth={5} />
    <path d="M -104 -730 C -44 -752 44 -752 104 -730" stroke={PAPER} strokeWidth={5} fill="none" />
    {[-70, -20, 30, 80].map((bx) => <path key={bx} d={`M ${bx} -700 L ${bx - 6} -590`} stroke={INK} strokeWidth={2} />)}
    <rect x={-28} y={-600} width={56} height={52} rx={8} fill={T1} stroke={PAPER} strokeWidth={3} />
  </g>
);

// Amma kneeling in profile, facing left, bent low over the earth, the pallu over her head and both hands
// down on the soil in front of her. press rocks her as she pushes; tremble shakes her.
export const KneelSide: React.FC<{ x: number; y: number; s?: number; t: number; press?: number; tremble?: number }> = ({ x, y, s = 1, t, press = 0, tremble = 0 }) => {
  const bob = Math.abs(Math.sin(t * 2.6)) * 10 * press + jitter('ks', t, tremble * 5);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* Folded legs under the sari, the border along the ground. */}
      <path d="M -40 0 C -50 -50 -20 -96 30 -104 L 120 -108 C 156 -100 170 -52 164 0 Z" fill={T3} stroke={INK} strokeWidth={4} />
      <path d="M -36 -8 L 160 -8" stroke={INK} strokeWidth={6} strokeDasharray="14 10" />
      <g transform={`translate(0 ${bob}) rotate(${bob * 0.3} 60 -100)`}>
        {/* Back, bent forward. */}
        <path d="M 40 -100 C 30 -170 -10 -230 -70 -262 L -20 -306 C 50 -276 112 -196 126 -104 Z" fill={T3} stroke={INK} strokeWidth={4} />
        {[0, 1, 2].map((k) => <path key={k} d={`M ${70 + k * 14} -110 C ${60 + k * 14} -170 ${30 + k * 12} -230 ${-6 + k * 10} -270`} stroke={INK} strokeWidth={2.5} fill="none" />)}
        {/* Arm down to the earth, the old forearm bare. */}
        <path d="M -40 -250 C -70 -200 -96 -140 -120 -40" stroke={INK} strokeWidth={36} strokeLinecap="round" fill="none" />
        <path d="M -40 -250 C -70 -200 -96 -140 -120 -40" stroke={T3} strokeWidth={28} strokeLinecap="round" fill="none" />
        <path d="M -100 -116 C -110 -86 -116 -64 -122 -36" stroke={INK} strokeWidth={26} strokeLinecap="round" fill="none" />
        <path d="M -100 -116 C -110 -86 -116 -64 -122 -36" stroke={PAPER} strokeWidth={18} strokeLinecap="round" fill="none" />
        <path d="M -160 -10 C -160 -34 -110 -40 -96 -22 C -92 -10 -110 0 -160 -10 Z" fill={PAPER} stroke={INK} strokeWidth={3} />
        {/* Head bowed, face down to the left, under the pallu. */}
        <g transform="translate(-74 -300) rotate(-30)">
          <ellipse cx={0} cy={0} rx={30} ry={36} fill={PAPER} stroke={INK} strokeWidth={3} />
          <path d="M -28 -6 L -42 8 L -28 14" fill={PAPER} stroke={INK} strokeWidth={3} />
          <path d="M -22 -8 C -16 -14 -8 -14 -4 -8" stroke={INK} strokeWidth={3.5} fill="none" />
          <path d="M -18 22 C -10 24 -4 22 0 18" stroke={INK} strokeWidth={2} fill="none" />
          <path d="M -16 -40 C 40 -62 74 -20 70 44 L 40 70 C 40 16 22 -16 -10 -24 Z" fill={T3} stroke={INK} strokeWidth={3} />
          <path d="M -12 -36 C 34 -52 62 -18 60 40" stroke={INK} strokeWidth={2} strokeDasharray="6 5" fill="none" />
        </g>
      </g>
    </g>
  );
};

// ---------- The tulsi chaura (the one fixed shot) ----------

const BIG = [[440, 1850, false], [380, 1735, true], [440, 1620, false], [380, 1505, true], [436, 1405, false]] as const;
const SMALL = [[250, 1870, true], [282, 1790, false], [250, 1710, true], [282, 1630, false], [254, 1550, true], [286, 1470, false], [262, 1396, true]] as const;

// night / day; push zooms toward the earth; soil = fresh wet clods on it; thud 0..1 jolts the earth up
// from below; amma = kneeling at it (press, tremble) or blocking it with her arms out (ammaIn slides her
// in); ramesh 0..1 walks in with the spade; diya = a lamp on the earth (flame 0..1); khWalk = his khadaun
// walking in by themselves (phase), khStand = standing in front of it; prints 0..1 = a big and a small
// set of bare footprints walking into the earth; chinu = Chinu watching the khadaun; rustle shakes the
// tulsi.
export const Chaura: React.FC<{
  t: number; night?: boolean; push?: number; soil?: number; thud?: number; amma?: 'none' | 'kneel' | 'block'; press?: number; tremble?: number; ammaIn?: number;
  ramesh?: number; diya?: number; khWalk?: number; khStand?: boolean; prints?: number; chinu?: boolean; rustle?: number; dusk?: boolean; ground?: React.ReactNode;
}> = ({ t, night = false, push = 0, soil = 0, thud = 0, amma = 'none', press = 0, tremble = 0, ammaIn = 1, ramesh = 0, diya = 0, khWalk, khStand = false, prints = 0, chinu = false, rustle = 0, dusk = false, ground }) => {
  const line = night ? PAPER : INK;
  return (
    <g transform={`translate(540 1320) scale(${1 + push * 0.6}) translate(-540 -1320)`}>
      {/* Sky: carved lines; the moon at night. */}
      <rect width={1080} height={1920} fill={night ? INK : PAPER} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={0} y1={60 + i * 34} x2={1080} y2={60 + i * 34} stroke={line} strokeWidth={Math.max(0.6, (night ? 2.4 : 3.4) - i * 0.18)} opacity={night ? 0.5 : 1} />)}
      {night && <circle cx={860} cy={240} r={70} fill={PAPER} stroke={INK} strokeWidth={5} />}
      {dusk && <g><LampRings x={540} y={500} n={9} op={0.8} /><circle cx={540} cy={500} r={120} fill={PAPER} stroke={INK} strokeWidth={5} /></g>}
      {/* The courtyard's far side, three arches into the house. */}
      <rect x={0} y={520} width={1080} height={640} fill={night ? T1 : T3} />
      {[200, 540, 880].map((ax, i) => <Arch key={ax} x={ax - 120} y={640} w={240} h={520} fill={INK} id={`ch${i}`} />)}
      <rect x={0} y={1160} width={1080} height={760} fill={night || dusk ? T2 : T3} />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={540 + (i - 3.5) * 120} y1={1160} x2={540 + (i - 3.5) * 420} y2={1920} stroke={line} strokeWidth={2.5} opacity={0.5} />)}
      <line x1={0} y1={1160} x2={1080} y2={1160} stroke={line} strokeWidth={5} />
      {ground}
      {diya > 0 && night && <LampRings x={520} y={1270} n={10} op={diya * 0.45} />}
      <g transform={`translate(${jitter('rus', t, rustle * 6)} 0)`}><Tulsi x={540} y={1250} s={1.35} t={t} /></g>
      {/* The bed of earth in front of it. */}
      <g transform={`translate(0 ${-thud * 16})`}>
        <ellipse cx={540} cy={1320} rx={300} ry={66} fill={night ? INK : T1} stroke={night ? PAPER : INK} strokeWidth={4} />
        {soil > 0 && Array.from({ length: 16 }).map((_, i) => {
          const a = random(`cl${i}`) * Math.PI * 2, r = Math.sqrt(random(`cr${i}`)), cx = 540 + Math.cos(a) * r * 260, cy = 1320 + Math.sin(a) * r * 52;
          return <ellipse key={i} cx={cx} cy={cy - thud * random(`cj${i}`) * 20} rx={14 + random(`cs${i}`) * 16} ry={7 + random(`ct${i}`) * 6} fill={INK} stroke={PAPER} strokeWidth={2} opacity={soil} />;
        })}
        {thud > 0 && Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2 + 0.2;
          return <path key={i} d={`M ${540 + Math.cos(a) * 40} ${1320 + Math.sin(a) * 10} L ${540 + Math.cos(a) * (120 + thud * 160)} ${1320 + Math.sin(a) * (24 + thud * 36)}`} stroke={PAPER} strokeWidth={3} opacity={thud} />;
        })}
      </g>
      {/* Footprints, a big pair and a small pair, walking into the earth. */}
      {prints > 0 && BIG.map(([fx, fy, l], i) => <g key={`b${i}`} opacity={clamp01(prints * 5 - (4 - i))}><Footprint x={fx} y={fy} s={1.9} rot={-4} left={l} /></g>)}
      {prints > 0 && SMALL.map(([fx, fy, l], i) => <g key={`s${i}`} opacity={clamp01(prints * 7 - (6 - i))}><Footprint x={fx} y={fy} s={1.05} rot={-6} left={l} /></g>)}
      {diya > 0 && <Diya x={410} y={1336} s={0.55} t={t} id="chD" flame={diya} />}
      {khStand && <Khadaun x={880} y={1480} s={1.5} t={t} phase={0} stand mud={1} />}
      {khWalk !== undefined && <Khadaun x={-260} y={1720} s={2.4} t={t} phase={khWalk} mud={0.8} stride={100} />}
      {amma === 'kneel' && <KneelSide x={830} y={1392} s={1.5} t={t} press={press} tremble={tremble} />}
      {amma === 'block' && (
        <g transform={`translate(${(1 - ammaIn) * 520} 0)`}>
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <path d={`M ${640 + sd * 170} 1780 C ${640 + sd * 240} 1720 ${640 + sd * 290} 1680 ${640 + sd * 330} 1650`} stroke={INK} strokeWidth={70} strokeLinecap="round" fill="none" />
              <path d={`M ${640 + sd * 170} 1780 C ${640 + sd * 240} 1720 ${640 + sd * 290} 1680 ${640 + sd * 330} 1650`} stroke={T3} strokeWidth={60} strokeLinecap="round" fill="none" />
              <ellipse cx={640 + sd * 350} cy={1636} rx={34} ry={42} fill={PAPER} stroke={INK} strokeWidth={4} />
              {[-1, 0, 1].map((k) => <path key={k} d={`M ${640 + sd * 350 + k * 12} 1600 L ${640 + sd * 352 + k * 16} 1580`} stroke={INK} strokeWidth={3} />)}
            </g>
          ))}
          <SuspectFace n={5} x={640} y={1540} s={1.1} t={t} mood="stern" look={-0.6} id="chA" />
        </g>
      )}
      {ramesh > 0 && (
        <g transform={`translate(${-(1 - ease(ramesh)) * 420} 0)`}>
          <Bust x={170} y={1600} s={0.9} hair="short" moustache mood="stern" look={0.8} t={t} id="chR" cloth={T1} />
          <Spade x={330} y={1930} s={1.05} rot={16} />
          <ellipse cx={300} cy={1800} rx={40} ry={34} fill={PAPER} stroke={INK} strokeWidth={4} />
        </g>
      )}
      {chinu && <Bust x={860} y={1690} s={0.9} hair="plaits" child look={-0.9} lookY={-0.3} mood="neutral" t={t} id="chC" cloth={T3} blink={false} />}
    </g>
  );
};

// ---------- 0:00 Cold open ----------

// Close on the earth at the chaura's foot by moonlight: Amma's old hands pressing it down; something
// scratching under it between her hands; then her hands shaking.
export const HandsSoil: React.FC<{ t: number; press: number; tremble: number; scratch: number }> = ({ t, press, tremble, scratch }) => {
  const k = Math.floor(t * 12);
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      <path d="M 160 0 L 920 0 L 900 700 L 180 700 Z" fill={T3} stroke={PAPER} strokeWidth={5} />
      <path d="M 600 0 L 920 0 L 900 700 L 580 700 Z" fill={T1} />
      <path d="M 420 700 L 420 470 C 420 370 660 370 660 470 L 660 700 Z" fill={INK} stroke={PAPER} strokeWidth={5} />
      <rect x={0} y={700} width={1080} height={1220} fill={T2} />
      <ellipse cx={540} cy={1200} rx={480} ry={230} fill={INK} stroke={PAPER} strokeWidth={4} />
      {Array.from({ length: 22 }).map((_, i) => {
        const a = random(`hc${i}`) * Math.PI * 2, r = Math.sqrt(random(`hr${i}`)), cx = 540 + Math.cos(a) * r * 420, cy = 1200 + Math.sin(a) * r * 190;
        return <ellipse key={i} cx={cx} cy={cy} rx={20 + random(`hs${i}`) * 26} ry={10 + random(`ht${i}`) * 10} fill={T1} stroke={PAPER} strokeWidth={2} />;
      })}
      {/* Something scratching up from below, between her hands. */}
      {scratch > 0 && Array.from({ length: 7 }).map((_, i) => {
        const x0 = 470 + random(`sx${i}${k}`) * 140, y0 = 1170 + random(`sy${i}${k}`) * 80;
        return <path key={i} d={`M ${x0} ${y0} l ${-12 + random(`sa${i}${k}`) * 24} ${-18 - random(`sb${i}${k}`) * 18}`} stroke={PAPER} strokeWidth={3} opacity={scratch} />;
      })}
      {scratch > 0 && <ellipse cx={540} cy={1210} rx={70 + jitter('sw', t, 8)} ry={26} fill="none" stroke={PAPER} strokeWidth={2} strokeDasharray="6 8" opacity={scratch * 0.7} />}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${540 + sd * 220 + jitter(`hx${sd}`, t, tremble * 9)} ${1150 + press * 24 + Math.abs(Math.sin(t * 2.6)) * 18 * (1 - tremble) * (press > 0 ? 1 : 0) + jitter(`hy${sd}`, t, tremble * 6)})`}>
          <path d={`M ${sd * -10} 150 C ${sd * 10} 400 ${sd * 60} 640 ${sd * 120} 900`} stroke={INK} strokeWidth={150} strokeLinecap="round" fill="none" />
          <path d={`M ${sd * -10} 150 C ${sd * 10} 400 ${sd * 60} 640 ${sd * 120} 900`} stroke={T3} strokeWidth={136} strokeLinecap="round" fill="none" />
          <path d={`M ${sd * -70} 230 C ${sd * -50} 210 ${sd * 30} 210 ${sd * 60} 230`} stroke={INK} strokeWidth={6} strokeDasharray="12 8" fill="none" />
          <OldHand x={0} y={0} s={1.5} flip={sd < 0} />
        </g>
      ))}
    </g>
  );
};

// Amma's face close, at night: by moonlight (cold open) or lit from below by the diya. tears 0..1 run
// down her cheeks.
export const AmmaNight: React.FC<{ t: number; tears?: number; push?: number; diya?: boolean; mood?: 'scared' | 'blank' }> = ({ t, tears = 0, push = 0, diya = false, mood = 'scared' }) => (
  <g transform={`translate(540 1000) scale(${1 + push * 0.12}) translate(-540 -1000)`}>
    <rect width={1080} height={1920} fill={INK} />
    {diya ? <LampRings x={540} y={1900} n={15} op={0.55} /> : <LampRings x={900} y={120} n={14} op={0.35} />}
    <SuspectFace n={5} x={540} y={980} s={2.2} t={t} mood={mood} look={0} id="amN" />
    {tears > 0 && [-1, 1].map((sd) => (
      <g key={sd}>
        <path d={`M ${540 + sd * 84} 992 C ${540 + sd * 92} ${1040} ${540 + sd * 100} ${1080} ${540 + sd * 98} ${992 + tears * 200}`} stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d={`M ${540 + sd * 84} 992 C ${540 + sd * 92} ${1040} ${540 + sd * 100} ${1080} ${540 + sd * 98} ${992 + tears * 200}`} stroke={PAPER} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d={`M ${540 + sd * 98} ${1000 + tears * 200} c -8 12 -8 22 0 26 c 8 -4 8 -14 0 -26 Z`} fill={PAPER} stroke={INK} strokeWidth={2} />
      </g>
    ))}
    {diya && <Diya x={330} y={1880} s={1.1} t={t} id="amD" />}
  </g>
);

// ---------- 0:15 Day 5 ----------

// Kamla's ankle in the morning light: five small black finger marks round it, a thumb at the back.
export const AnkleMarks: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(540 1150) scale(${1 + push * 0.3}) translate(-540 -1150)`}>
    <rect width={1080} height={1920} fill={PAPER} />
    {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={0} y1={600 + i * 54} x2={1080} y2={600 + i * 54} stroke={INK} strokeWidth={Math.max(0.6, 1 + i * 0.12)} opacity={0.5} />)}
    <rect x={0} y={1460} width={1080} height={460} fill={T3} />
    <line x1={0} y1={1460} x2={1080} y2={1460} stroke={INK} strokeWidth={5} />
    <ellipse cx={680} cy={1470} rx={330} ry={26} fill={INK} opacity={0.6} />
    {/* Shin and foot in profile, toes to the right. */}
    <path d="M 430 500 C 418 700 440 900 470 1140 L 476 1240 C 470 1290 450 1330 430 1360 C 418 1400 440 1446 482 1452 L 900 1462 C 962 1460 994 1440 984 1410 C 974 1384 934 1370 884 1360 C 800 1344 702 1312 642 1262 C 610 1222 600 1180 600 1120 C 610 900 600 700 580 500 Z" fill={PAPER} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${440 + i * 6} 520 C ${432 + i * 6} 760 ${456 + i * 5} 1000 ${478 + i * 4} 1240`} stroke={INK} strokeWidth={2.6 - i * 0.22} fill="none" />)}
    {Array.from({ length: 6 }).map((_, i) => <path key={`f${i}`} d={`M ${520 + i * 60} ${1446 - i * 2} C ${560 + i * 60} ${1430 - i * 4} ${600 + i * 60} ${1430 - i * 4} ${640 + i * 60} ${1446 - i * 2}`} stroke={INK} strokeWidth={1.6} fill="none" />)}
    <ellipse cx={560} cy={1232} rx={22} ry={18} fill={T3} stroke={INK} strokeWidth={3} />
    <path d="M 940 1372 C 960 1384 966 1404 954 1420" stroke={INK} strokeWidth={3} fill="none" />
    <circle cx={918} cy={1384} r={12} fill="none" stroke={INK} strokeWidth={5} />
    <path d="M 760 1330 C 800 1340 840 1350 880 1360" stroke={INK} strokeWidth={2} fill="none" />
    {/* The sari's hem, its border, over the shin. */}
    <path d="M 230 0 L 800 0 L 820 520 C 650 548 420 548 220 520 Z" fill={T2} stroke={PAPER} strokeWidth={4} />
    <path d="M 220 480 C 420 508 650 508 820 480" stroke={PAPER} strokeWidth={8} fill="none" />
    <path d="M 222 500 C 420 528 650 528 818 500" stroke={PAPER} strokeWidth={3} strokeDasharray="10 8" fill="none" />
    {/* The marks: four little fingers wrapped round the front, a thumb behind; dark, a smear of mud. */}
    {[0, 1, 2, 3].map((i) => {
      const y = 1030 + i * 50, x1 = 600 - i * 6, len = 118 - i * 16;
      const d = `M ${x1 - len} ${y + 10} C ${x1 - len * 0.6} ${y + 2} ${x1 - len * 0.3} ${y - 2} ${x1} ${y - 4}`;
      return (
        <g key={i}>
          <path d={d} stroke={INK} strokeWidth={40} strokeLinecap="round" fill="none" opacity={0.35} filter="url(#wcGlow3)" />
          <path d={d} stroke={INK} strokeWidth={24 - i * 2} strokeLinecap="round" fill="none" />
          <path d={`M ${x1 - 8} ${y - 12} C ${x1 - 2} ${y - 10} ${x1 + 2} ${y - 6} ${x1 + 2} ${y}`} stroke={PAPER} strokeWidth={2} fill="none" />
          <path d={`M ${x1 - len * 0.55} ${y - 4} L ${x1 - len * 0.55 + 4} ${y + 12}`} stroke={PAPER} strokeWidth={1.5} />
        </g>
      );
    })}
    <path d="M 448 1100 C 452 1140 458 1170 466 1200" stroke={INK} strokeWidth={26} strokeLinecap="round" fill="none" />
    {[[620, 1060, 6], [608, 1190, 5], [470, 1240, 7], [626, 1140, 4], [500, 1000, 5]].map(([mx, my, r], i) => <circle key={i} cx={mx} cy={my} r={r} fill={INK} />)}
  </g>
);

// ---------- 0:42 Half the anklet ----------

// The old tin trunk, its lid propped open. open 0..1.
const Trunk: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0.4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -220 -330 L 220 -330 L 206 ${-330 - 260 * open} L -206 ${-330 - 260 * open} Z`} fill={T2} stroke={PAPER} strokeWidth={4} />
    {[-130, 130].map((bx) => <path key={bx} d={`M ${bx} -330 L ${bx * 0.95} ${-330 - 260 * open}`} stroke={PAPER} strokeWidth={8} />)}
    <path d="M -240 -280 L 240 -280 L 220 -330 L -220 -330 Z" fill={INK} stroke={PAPER} strokeWidth={3} />
    <path d="M -120 -290 C -90 -320 -40 -326 -10 -300 C 20 -320 60 -318 80 -292" stroke={PAPER} strokeWidth={6} fill="none" />
    <rect x={-240} y={-280} width={480} height={280} fill={T1} stroke={PAPER} strokeWidth={5} />
    {[-150, 150].map((bx) => <rect key={bx} x={bx - 14} y={-280} width={28} height={280} fill={T3} stroke={INK} strokeWidth={2} />)}
    <rect x={-240} y={-160} width={480} height={22} fill={T3} stroke={INK} strokeWidth={2} />
    {[-150, 150].map((bx) => [-250, -150, -40].map((ry) => <circle key={`${bx}${ry}`} cx={bx} cy={ry} r={5} fill={INK} />))}
    <rect x={-26} y={-290} width={52} height={64} rx={6} fill={PAPER} stroke={INK} strokeWidth={3} />
    <circle cx={0} cy={-252} r={8} fill={INK} />
  </g>
);

// Amma's room in the evening: Sunita putting clothes away; the old trunk, half open.
export const AmmaRoom: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1460} seed="ar" />
    <LampRings x={860} y={760} n={12} op={0.45} />
    <Niche x={860} y={720} s={0.8} t={t} id="ar" />
    <Floor y={1460} tone={T1} />
    <Trunk x={320} y={1780} s={1.0} open={0.4} />
    <Bust x={790} y={1430} s={1.0} hair="sari" sindoor bindi mood="worried" look={-0.8} lookY={0.7} t={t} id="arS" cloth={T2} />
    <g transform="translate(790 1840)">
      {[0, 1, 2].map((k) => <rect key={k} x={-150 + k * 6} y={-40 - k * 34} width={300 - k * 12} height={34} rx={8} fill={k % 2 ? PAPER : T3} stroke={INK} strokeWidth={3} />)}
    </g>
  </g>
);

// A little girl's frock, folded small.
const Frock: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -60 -160 L 60 -160 L 90 -130 L 136 -152 L 156 -100 L 100 -80 L 160 120 L -160 120 L -100 -80 L -156 -100 L -136 -152 L -90 -130 Z" fill={T3} stroke={INK} strokeWidth={4} />
    <path d="M -44 -160 C -24 -126 24 -126 44 -160" fill={PAPER} stroke={INK} strokeWidth={3} />
    <path d="M -150 90 L 150 90" stroke={INK} strokeWidth={4} strokeDasharray="10 8" />
    {[[-60, -20], [40, 0], [-20, 50], [80, 70], [-100, 60]].map(([fx, fy], i) => <g key={i}><circle cx={fx} cy={fy} r={12} fill={PAPER} stroke={INK} strokeWidth={2} /><circle cx={fx} cy={fy} r={4} fill={INK} /></g>)}
  </g>
);

// A cloth doll, its head torn off and lying beside it, one button eye gone.
const Doll: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -50 0 C -60 80 -70 160 -80 220 L 80 220 C 70 160 60 80 50 0 Z" fill={T2} stroke={PAPER} strokeWidth={3} />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 46} 20 L ${sd * 110} 120`} stroke={PAPER} strokeWidth={22} strokeLinecap="round" />)}
    {[-24, -8, 8, 24].map((tx) => <path key={tx} d={`M ${tx} 0 L ${tx + 4} -24`} stroke={PAPER} strokeWidth={2} />)}
    <g transform="translate(150 -60) rotate(76)">
      <circle r={62} fill={PAPER} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-56 + i * 14} -40 C ${-60 + i * 14} -70 ${-50 + i * 14} -86 ${-44 + i * 14} -96`} stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" />)}
      <circle cx={-22} cy={0} r={12} fill={INK} />
      <path d="M 14 -8 L 30 8 M 30 -8 L 14 8" stroke={INK} strokeWidth={3} />
      <path d="M -20 30 L 20 30" stroke={INK} strokeWidth={3} strokeDasharray="5 4" />
    </g>
  </g>
);

// Inside the trunk: the frock, the broken doll, the silver anklet; lift 0..1 = Sunita's hand raising the
// anklet; shake trembles it.
export const TrunkClose: React.FC<{ t: number; lift: number; push: number; shake?: number }> = ({ t, lift, push, shake = 0 }) => {
  const sx = jitter('tcx', t, shake * 8), sy = jitter('tcy', t, shake * 6);
  const ly = 1420 - ease(lift) * 280, hx = 708 + sx, hy = ly + 6 + sy;
  return (
    <g transform={`translate(540 1150) scale(${1 + push * 0.25}) translate(-540 -1150)`}>
      <rect width={1080} height={1920} fill={T1} />
      <rect x={80} y={480} width={920} height={1300} fill={T2} stroke={PAPER} strokeWidth={6} />
      <rect x={150} y={550} width={780} height={1160} fill={INK} stroke={PAPER} strokeWidth={4} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={115} cy={540 + i * 125} r={8} fill={PAPER} stroke={INK} strokeWidth={2} />)}
      {Array.from({ length: 10 }).map((_, i) => <circle key={`r${i}`} cx={965} cy={540 + i * 125} r={8} fill={PAPER} stroke={INK} strokeWidth={2} />)}
      <Frock x={340} y={820} s={1.0} rot={-12} />
      <Doll x={720} y={720} s={0.8} />
      <path d="M 200 1640 C 360 1580 600 1620 880 1600" stroke={PAPER} strokeWidth={3} fill="none" opacity={0.5} />
      <g transform={`translate(${sx} ${sy})`}><Payal x={540} y={ly} s={1.3} rot={-8 + ease(lift) * 14} /></g>
      {lift > 0 && (
        <g>
          <path d={`M 1130 1990 C 1020 1820 ${hx + 160} ${hy + 250} ${hx + 50} ${hy + 40}`} stroke={INK} strokeWidth={100} strokeLinecap="round" fill="none" />
          <path d={`M 1130 1990 C 1020 1820 ${hx + 160} ${hy + 250} ${hx + 50} ${hy + 40}`} stroke={PAPER} strokeWidth={88} strokeLinecap="round" fill="none" />
          {[0, 1, 2].map((k) => <ellipse key={k} cx={hx + 120 + k * 22} cy={hy + 170 + k * 34} rx={52} ry={16} transform={`rotate(-55 ${hx + 120 + k * 22} ${hy + 170 + k * 34})`} fill="none" stroke={INK} strokeWidth={7} />)}
          <path d={`M ${hx - 14} ${hy - 30} C ${hx + 10} ${hy - 50} ${hx + 70} ${hy - 40} ${hx + 90} ${hy} C ${hx + 96} ${hy + 50} ${hx + 60} ${hy + 80} ${hx + 20} ${hy + 70} C ${hx - 4} ${hy + 50} ${hx - 20} ${hy + 10} ${hx - 14} ${hy - 30} Z`} fill={PAPER} stroke={INK} strokeWidth={4} />
          <path d={`M ${hx - 14} ${hy - 30} C ${hx - 24} ${hy - 20} ${hx - 26} ${hy - 4} ${hx - 10} ${hy + 4}`} stroke={INK} strokeWidth={3} fill={PAPER} />
          {[0, 1, 2].map((k) => <path key={k} d={`M ${hx + 14 + k * 22} ${hy - 36} C ${hx + 10 + k * 22} ${hy - 10} ${hx + 16 + k * 22} ${hy + 20} ${hx + 22 + k * 22} ${hy + 50}`} stroke={INK} strokeWidth={2.5} fill="none" />)}
        </g>
      )}
    </g>
  );
};

// The corner she turns to: two walls in the dark, nobody; small wet footprints walk into the corner and
// stop at the wall. A tulsi leaf where they stop.
export const EmptyCorner: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <path d="M 0 0 L 560 0 L 560 1300 L 0 1640 Z" fill={T1} />
    <path d="M 560 0 L 1080 0 L 1080 1640 L 560 1300 Z" fill={T1} opacity={0.45} />
    <line x1={560} y1={0} x2={560} y2={1300} stroke={PAPER} strokeWidth={4} />
    <path d="M 0 1640 L 560 1300 L 1080 1640 L 1080 1920 L 0 1920 Z" fill={T2} />
    <path d="M 0 1640 L 560 1300 L 1080 1640" stroke={PAPER} strokeWidth={4} fill="none" />
    <ellipse cx={560} cy={1150} rx={240} ry={520} fill={INK} opacity={0.85} filter="url(#wcGlow)" />
    {[[300, 1800, -28, true], [380, 1690, -24, false], [430, 1570, -28, true], [510, 1460, -20, false], [540, 1370, -18, true]].map(([fx, fy, r, l], i) => (
      <Footprint key={i} x={fx as number} y={fy as number} s={1.6 - i * 0.16} rot={r as number} left={l as boolean} fill={T3} op={0.9} />
    ))}
    <ellipse cx={600} cy={1352} rx={18} ry={9} transform="rotate(-30 600 1352)" fill={PAPER} stroke={INK} strokeWidth={2} />
    <path d={`M 0 ${1700 + Math.sin(t) * 3} L 1080 1700`} stroke={PAPER} strokeWidth={1} opacity={0.15} />
  </g>
);

// ---------- 1:05 Day 6: the old photograph ----------

// Kamla going through Babuji's old box: papers, his spectacles; an old photo frame in her hands.
export const KamlaBox: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1380} seed="kb" />
    <LampRings x={180} y={640} n={11} op={0.4} />
    <Floor y={1380} tone={T1} />
    <Bust x={540} y={1140} s={1.1} hair="open" earrings bindi mood="worried" look={0} lookY={0.9} t={t} id="kbK" cloth={T2} />
    <g transform="translate(540 1740)">
      <path d="M -400 -230 L 400 -230 L 350 -290 L -350 -290 Z" fill={INK} stroke={PAPER} strokeWidth={4} />
      {[[-240, -300, -8], [-60, -310, 4], [150, -296, 10]].map(([px, py, r], i) => <rect key={i} x={px - 90} y={py - 40} width={180} height={70} transform={`rotate(${r} ${px} ${py})`} fill={PAPER} stroke={INK} strokeWidth={3} />)}
      {[-1, 1].map((sd) => <circle key={sd} cx={260 + sd * 34} cy={-318} r={26} fill="none" stroke={PAPER} strokeWidth={6} />)}
      <path d="M 252 -318 L 268 -318 M 208 -322 L 170 -340" stroke={PAPER} strokeWidth={5} />
      <path d="M -400 -230 L 400 -230 L 370 180 L -370 180 Z" fill={T2} stroke={PAPER} strokeWidth={5} />
      <rect x={-60} y={-200} width={120} height={60} rx={8} fill={T3} stroke={INK} strokeWidth={3} />
    </g>
    {/* The frame's back in her hands. */}
    <rect x={380} y={1400} width={320} height={240} fill={T3} stroke={INK} strokeWidth={5} transform="rotate(-6 540 1520)" />
    {[-1, 1].map((sd) => <ellipse key={sd} cx={540 + sd * 170} cy={1530} rx={40} ry={56} fill={PAPER} stroke={INK} strokeWidth={4} />)}
  </g>
);

// The girl's face in the photo: scratched out with nails. A ragged black patch, white gouges across it.
export const Scratched: React.FC<{ rx: number; ry: number; n: number; w: number; seed: string }> = ({ rx, ry, n, w, seed }) => {
  const blob = Array.from({ length: 18 }).map((_, i) => {
    const a = (i / 18) * Math.PI * 2, r = 0.86 + random(`${seed}b${i}`) * 0.24;
    return `${Math.cos(a) * rx * r} ${Math.sin(a) * ry * r}`;
  });
  return (
    <g>
      <path d={`M ${blob.join(' L ')} Z`} fill={INK} stroke={PAPER} strokeWidth={w * 0.6} />
      {Array.from({ length: n }).map((_, i) => {
        const x0 = (random(`${seed}x${i}`) - 0.5) * rx * 1.7, y0 = (random(`${seed}y${i}`) - 0.5) * ry * 1.7;
        const a = -0.9 + random(`${seed}a${i}`) * 1.8, len = (0.4 + random(`${seed}l${i}`) * 0.7) * rx;
        const dx = Math.cos(a) * len, dy = Math.sin(a) * len;
        return <path key={i} d={`M ${x0} ${y0} L ${x0 + dx * 0.5 + (random(`${seed}k${i}`) - 0.5) * 10} ${y0 + dy * 0.5} L ${x0 + dx} ${y0 + dy}`} stroke={PAPER} strokeWidth={w * (0.5 + random(`${seed}w${i}`))} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};

// The yellowed photograph in its frame: Babuji, Amma, and a little girl between them whose face has been
// scratched away. eyes 0..1 = two white eyes opening inside the scratches; diya = the lamp brought up to it;
// push zooms in on her face; held = Kamla's fingers at the frame; dim darkens it (end card).
export const Photo: React.FC<{ t: number; eyes?: number; diya?: number; push?: number; held?: boolean; dim?: number; clear?: number }> = ({ t, eyes = 0, diya = 0, push = 0, held = false, dim = 0, clear = 0 }) => {
  const fx = 540, fy = 1200;
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      {diya > 0 && <LampRings x={560} y={1760} n={14} op={diya * 0.5} />}
      <g transform={`translate(${fx} ${fy}) scale(${1 + push * 2.2}) translate(${-fx} ${-fy})`}>
        <rect x={130} y={500} width={820} height={1040} fill={T2} stroke={PAPER} strokeWidth={6} />
        <rect x={150} y={520} width={780} height={1000} fill="none" stroke={PAPER} strokeWidth={2} strokeDasharray="12 8" />
        <defs><clipPath id="photo-in"><rect x={180} y={550} width={720} height={940} /></clipPath></defs>
        <g clipPath="url(#photo-in)">
          <rect x={180} y={550} width={720} height={940} fill={T3} />
          {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M ${200 + i * 110} 550 C ${230 + i * 110} 700 ${180 + i * 110} 850 ${210 + i * 110} 1000`} stroke={INK} strokeWidth={3} fill="none" opacity={0.6} />)}
          {/* Babuji, standing, the kurta. */}
          <path d="M 220 1170 L 520 1170 L 540 1500 L 200 1500 Z" fill={PAPER} stroke={INK} strokeWidth={3} />
          {[260, 330, 400, 470].map((kx) => <path key={kx} d={`M ${kx} 1180 C ${kx + 10} 1300 ${kx - 6} 1400 ${kx + 6} 1500`} stroke={INK} strokeWidth={2} fill="none" />)}
          <Bust x={370} y={930} s={0.72} hair="babuji" glasses moustache mood="stern" look={0.2} t={t} id="phB" cloth={PAPER} blink={false} />
          {/* Amma, younger, in her sari. */}
          <path d="M 590 1180 L 850 1180 L 880 1500 L 570 1500 Z" fill={T2} stroke={PAPER} strokeWidth={3} />
          <Bust x={720} y={960} s={0.68} hair="sari" sindoor bindi mood="neutral" look={-0.1} t={t} id="phA" cloth={T2} blink={false} />
          {/* The girl in front of them, her frock; her face gone. */}
          <path d="M 470 1330 L 610 1330 L 660 1500 L 420 1500 Z" fill={PAPER} stroke={INK} strokeWidth={3} />
          <path d="M 440 1460 L 640 1460" stroke={INK} strokeWidth={3} strokeDasharray="8 6" />
          <Bust x={540} y={1222} s={0.5} hair="plaits" child mood="neutral" t={t} id="phG" cloth={PAPER} blink={false} />
          {clear > 0 && <g opacity={clear}><Bust x={540} y={1222} s={0.5} hair="plaits" child mood="smile" t={t} id="phG2" cloth={PAPER} blink={false} /></g>}
          <g transform="translate(540 1218)" opacity={1 - clear}>
            <Scratched rx={64} ry={72} n={26} w={3.2} seed="ph" />
            {eyes > 0 && [-1, 1].map((sd) => (
              <g key={sd}>
                <ellipse cx={sd * 22} cy={-6} rx={14} ry={Math.max(0.5, 9 * eyes)} fill={PAPER} opacity={0.5} filter="url(#wcGlow3)" />
                <ellipse cx={sd * 22} cy={-6} rx={11} ry={Math.max(0.3, 7 * eyes)} fill={PAPER} />
              </g>
            ))}
          </g>
          {/* Age: a crease, a stain, darkened edges. */}
          <path d="M 180 780 L 900 1240" stroke={PAPER} strokeWidth={4} opacity={0.7} />
          <path d="M 180 786 L 900 1246" stroke={INK} strokeWidth={2} opacity={0.6} />
          <ellipse cx={540} cy={1020} rx={430} ry={540} fill="none" stroke={INK} strokeWidth={110} opacity={0.45} />
          <path d="M 830 550 L 900 550 L 900 640 Z" fill={INK} />
        </g>
      </g>
      {held && [-1, 1].map((sd) => <ellipse key={sd} cx={540 + sd * 420} cy={1380} rx={42} ry={70} fill={PAPER} stroke={INK} strokeWidth={4} />)}
      {diya > 0 && <g transform={`translate(0 ${(1 - ease(diya)) * 300})`}><Diya x={440} y={1840} s={1.3} t={t} id="phD" lean={0.3} /></g>}
      {dim > 0 && <rect width={1080} height={1920} fill={INK} opacity={dim} />}
    </g>
  );
};

// ⚡ The scratched face filling the frame: white eyes, and the mouth tearing open far too wide.
export const PhotoScare: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const jj = (k: string) => noise2D(k, t * 30, 0) * 8;
  const open = ease(clamp01(p * 1.8));
  const mw = 80 + open * 180, mh = 120 + open * 600;
  // A torn hole, not a shape: widest a third of the way down, ragged at every point.
  const side = (sd: number) => Array.from({ length: 24 }).map((_, i) => {
    const u = (i + 1) / 25, w = Math.pow(Math.sin(u * Math.PI), 0.7) * (1 - u * 0.25) * mw;
    return `${sd * w * (0.88 + random(`pm${sd}${i}`) * 0.24)} ${30 + u * mh + (random(`pn${sd}${i}`) - 0.5) * 14}`;
  });
  const mouth = `M 0 30 L ${side(1).join(' L ')} L 0 ${30 + mh} L ${side(-1).reverse().join(' L ')} Z`;
  return (
    <g transform={`translate(${540 + jj('px')} ${880 + jj('py')}) scale(${1.02 + p * 0.22})`}>
      <rect x={-700} y={-1100} width={1400} height={2200} fill={T3} />
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 360} -420 C ${sd * 420} -100 ${sd * 430} 300 ${sd * 400} 1000`} stroke={INK} strokeWidth={110} strokeLinecap="round" fill="none" />)}
      <path d="M -320 760 C -200 640 200 640 320 760 L 420 1100 L -420 1100 Z" fill={PAPER} stroke={INK} strokeWidth={6} />
      <g transform="translate(0 -40)"><Scratched rx={390} ry={480} n={46} w={8} seed="ps" /></g>
      {/* The face stretched by the mouth: carved strain lines from the eyes down round it. */}
      {[-1, 1].map((sd) => [0, 1, 2].map((k) => (
        <path key={`st${sd}${k}`} d={`M ${sd * (110 + k * 40)} -90 C ${sd * (130 + k * 50 + open * 60)} 100 ${sd * (120 + k * 40 + open * 80)} 360 ${sd * (60 + k * 30)} ${560 + open * 140}`} stroke={PAPER} strokeWidth={3 + k} fill="none" opacity={0.4 + open * 0.5} />
      )))}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <ellipse cx={sd * 140} cy={-150} rx={sd < 0 ? 112 : 96} ry={sd < 0 ? 72 : 60} fill={PAPER} opacity={0.6} filter="url(#wcGlow)" />
          <ellipse cx={sd * 140} cy={sd < 0 ? -154 : -146} rx={sd < 0 ? 86 : 74} ry={sd < 0 ? 54 : 44} fill={PAPER} stroke={INK} strokeWidth={4} />
        </g>
      ))}
      <path d={mouth} fill={RED} opacity={0.55} transform="scale(1.06 1.02)" filter="url(#wcGlow3)" />
      <path d={mouth} fill="#000" stroke={PAPER} strokeWidth={5} strokeLinejoin="round" />
      <path d={mouth} fill="none" stroke={RED} strokeWidth={4} opacity={0.85} transform="translate(0 24) scale(0.86 0.94)" />
    </g>
  );
};

// Kamla flings it: the photo spinning down onto the floor.
export const PhotoThrow: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const e = ease(p);
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      <PlasterWall x={0} y={0} w={1080} h={720} seed="pt" tone={INK} />
      <Floor y={720} tone={T1} />
      <g transform={`translate(${520 + e * 140} ${760 + e * 760 + jitter('pth', t, (1 - p) * 6)}) rotate(${-20 + e * 200}) scale(${1 - e * 0.5})`}>
        <rect x={-300} y={-380} width={600} height={760} fill={T2} stroke={PAPER} strokeWidth={6} />
        <rect x={-260} y={-340} width={520} height={680} fill={T3} />
        <rect x={-230} y={-120} width={190} height={460} fill={PAPER} stroke={INK} strokeWidth={3} />
        <circle cx={-135} cy={-180} r={60} fill={PAPER} stroke={INK} strokeWidth={3} />
        <rect x={50} y={-110} width={180} height={450} fill={T2} stroke={PAPER} strokeWidth={3} />
        <circle cx={140} cy={-170} r={56} fill={PAPER} stroke={INK} strokeWidth={3} />
        <rect x={-60} y={130} width={120} height={210} fill={PAPER} stroke={INK} strokeWidth={3} />
        <g transform="translate(0 80)"><Scratched rx={50} ry={56} n={12} w={2.6} seed="pt" /></g>
      </g>
    </g>
  );
};

// ---------- 1:30 Day 7: the register ----------

const ROWS = Array.from({ length: 15 }).map((_, i) => 720 + i * 50);
const Squiggle: React.FC<{ x: number; y: number; w: number; seed: string }> = ({ x, y, w, seed }) => {
  const n = Math.max(3, Math.round(w / 22));
  const pts = Array.from({ length: n }).map((_, i) => `${x + (i / (n - 1)) * w} ${y + (random(`${seed}${i}`) - 0.5) * 12}`);
  return <path d={`M ${pts.join(' L ')}`} stroke={INK} strokeWidth={2.6} fill="none" strokeLinejoin="round" />;
};

// Babuji's old school admission register, open on the table. page 'list': one name blotted out in thick
// ink, "आयु — 7 वर्ष | मृत्यु — दुर्घटना" under it, Ramesh's finger on it (point 0..1). page 'last': the last
// page, his own hand: "उस रात जो हुआ… उसका ज़िक्र कोई नहीं करेगा।" flip 0..2.4 turns three pages over.
export const Register: React.FC<{ t: number; page: 'list' | 'last' | 'blank'; point?: number; flip?: number; push?: number }> = ({ t, page, point = 0, flip = 0, push = 0 }) => {
  const [fx, fy] = page === 'last' ? [760, 940] : [760, 1040];
  const leftPage = 'M 100 560 C 300 540 470 560 540 610 L 540 1520 C 470 1470 300 1450 100 1470 Z';
  const rightPage = 'M 980 560 C 780 540 610 560 540 610 L 540 1520 C 610 1470 780 1450 980 1470 Z';
  return (
    <g transform={`translate(${fx} ${fy}) scale(${1 + push * 0.9}) translate(${-fx} ${-fy})`}>
      <rect width={1080} height={1920} fill={T1} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M 0 ${200 + i * 200} C 300 ${180 + i * 200} 700 ${230 + i * 200} 1080 ${200 + i * 200}`} stroke={PAPER} strokeWidth={2} fill="none" opacity={0.4} />)}
      <LampRings x={220} y={420} n={10} op={0.35} />
      {/* The page edges under the book. */}
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${100 - k * 4} ${1470 + k * 8} C 300 ${1450 + k * 8} 470 ${1470 + k * 8} 540 ${1520 + k * 8} C 610 ${1470 + k * 8} 780 ${1450 + k * 8} ${980 + k * 4} ${1470 + k * 8}`} stroke={PAPER} strokeWidth={3} fill="none" />)}
      <path d={leftPage} fill={PAPER} stroke={INK} strokeWidth={4} />
      <path d={rightPage} fill={PAPER} stroke={INK} strokeWidth={4} />
      <path d="M 540 610 L 540 1520" stroke={INK} strokeWidth={6} />
      <path d="M 520 620 C 530 900 530 1200 520 1500" stroke={INK} strokeWidth={10} opacity={0.25} />
      {/* Left page: the heading, the columns, rows of names in an old hand. */}
      <text x={320} y={660} textAnchor="middle" fontFamily={FONT.memory} fontSize={40} fill={INK}>प्रवेश पंजिका</text>
      {ROWS.map((ry) => <line key={ry} x1={120} y1={ry} x2={530} y2={ry} stroke={INK} strokeWidth={1.2} opacity={0.6} />)}
      {[170, 400, 470].map((cx) => <line key={cx} x1={cx} y1={690} x2={cx} y2={1450} stroke={INK} strokeWidth={1.6} opacity={0.7} />)}
      {ROWS.slice(0, 14).map((ry, i) => <Squiggle key={i} x={186} y={ry + 32} w={120 + random(`lw${i}`) * 90} seed={`l${i}`} />)}
      {ROWS.slice(0, 14).map((ry, i) => <Squiggle key={`a${i}`} x={414} y={ry + 32} w={36} seed={`la${i}`} />)}
      {/* Right page. */}
      {ROWS.map((ry) => <line key={`r${ry}`} x1={550} y1={ry} x2={960} y2={ry} stroke={INK} strokeWidth={1.2} opacity={page === 'last' ? 0.25 : 0.6} />)}
      {page !== 'last' && ROWS.slice(0, 14).map((ry, i) => (i >= 4 && i <= 7 && page === 'list' ? null : <Squiggle key={`r${i}`} x={570} y={ry + 32} w={130 + random(`rw${i}`) * 200} seed={`r${i}`} />))}
      {page === 'list' && (
        <g>
          <path d="M 586 884 L 930 878 L 936 940 L 590 946 Z" fill={INK} />
          {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${584 + i * 40} ${872 + (i % 2) * 6} L ${620 + i * 40} ${950 - (i % 3) * 4}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />)}
          <text x={760} y={1028} textAnchor="middle" fontFamily={FONT.memory} fontSize={46} fill={INK}>आयु — 7 वर्ष</text>
          <text x={760} y={1094} textAnchor="middle" fontFamily={FONT.memory} fontSize={46} fill={INK}>मृत्यु — दुर्घटना</text>
          <path d="M 640 1112 C 700 1120 820 1120 880 1110" stroke={INK} strokeWidth={2} fill="none" />
        </g>
      )}
      {page === 'last' && (
        <g fontFamily={FONT.hand} fill={INK} textAnchor="middle">
          <text x={760} y={790} fontSize={50}>उस रात जो हुआ…</text>
          <text x={760} y={880} fontSize={50}>उसका ज़िक्र</text>
          <text x={760} y={970} fontSize={50}>कोई नहीं</text>
          <text x={760} y={1060} fontSize={50}>करेगा।</text>
          <text x={800} y={1220} fontSize={40} transform="rotate(-5 800 1220)">— दीनदयाल</text>
          <path d="M 640 1300 C 670 1280 700 1300 686 1330 C 670 1354 630 1340 640 1300 Z" fill={INK} />
          <circle cx={706} cy={1352} r={6} fill={INK} />
        </g>
      )}
      {/* Three pages turning over, quickly. */}
      {[0, 1, 2].map((i) => {
        const u = clamp01((flip - i * 0.7) / 1.0);
        if (u <= 0 || u >= 1) return null;
        const c = Math.cos(u * Math.PI);
        return (
          <g key={`fl${i}`} transform={`translate(540 0) scale(${c} 1) translate(-540 ${-u * (1 - u) * 80})`}>
            <path d={rightPage} fill={PAPER} stroke={INK} strokeWidth={4} />
            {ROWS.map((ry) => <line key={ry} x1={550} y1={ry} x2={960} y2={ry} stroke={INK} strokeWidth={1.2} opacity={0.5} />)}
            <path d={rightPage} fill={INK} opacity={0.4 * Math.abs(1 - Math.abs(c))} />
          </g>
        );
      })}
      {/* Ramesh's finger on the blotted name. */}
      {point > 0 && (
        <g transform={`translate(${(1 - ease(point)) * 420} ${(1 - ease(point)) * 520})`}>
          <path d="M 1200 1900 C 1150 1500 1090 1200 1050 1010" stroke={INK} strokeWidth={150} strokeLinecap="round" fill="none" />
          <path d="M 1200 1900 C 1150 1500 1090 1200 1050 1010" stroke={T1} strokeWidth={136} strokeLinecap="round" fill="none" />
          <ellipse cx={1030} cy={960} rx={56} ry={46} fill={PAPER} stroke={INK} strokeWidth={4} />
          <path d="M 1000 935 L 948 918" stroke={INK} strokeWidth={32} strokeLinecap="round" />
          <path d="M 1000 935 L 948 918" stroke={PAPER} strokeWidth={22} strokeLinecap="round" />
          <path d="M 996 962 C 1016 952 1044 954 1064 968" stroke={INK} strokeWidth={2.5} fill="none" />
        </g>
      )}
    </g>
  );
};

// ---------- 1:52 Night 7 ----------

// Chinu behind Amma in the dark, lit from below; she doesn't blink.
export const ChinuNight: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(540 1100) scale(${1 + push * 0.12}) translate(-540 -1100)`}>
    <rect width={1080} height={1920} fill={INK} />
    <Arch x={240} y={260} w={600} h={1560} fill={T1} id="cn" />
    <LampRings x={540} y={1920} n={13} op={0.45} />
    <Bust x={540} y={1120} s={1.9} hair="plaits" child mood="neutral" look={0} t={t} id="cnC" cloth={T3} blink={false} />
  </g>
);

// A child's shadow, flat black, base at (0,0). reach 0..1 swings the arms up and the legs apart.
// Where it overlaps Amma's shadow a faint carved rim keeps it apart.
export const ChildShadow: React.FC<{ reach: number }> = ({ reach }) => (
  <g fill={INK} stroke={PAPER} strokeWidth={2.4} strokeOpacity={0.7} strokeLinejoin="round">
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 10} -112 L ${sd * 30} -112 L ${sd * 28} 0 L ${sd * 14} 0 Z`} transform={`rotate(${-sd * reach * 30} ${sd * 20} -110)`} />)}
    <path d="M -66 -100 L 66 -100 L 40 -262 L -40 -262 Z" />
    {[-1, 1].map((sd) => (
      <g key={`a${sd}`} transform={`rotate(${sd * reach * 150} ${sd * 38} -250)`}>
        <path d={`M ${sd * 30} -258 L ${sd * 46} -252 L ${sd * 66} -60 L ${sd * 54} -56 Z`} />
        {[-1, 0, 1].map((k) => <path key={k} d={`M ${sd * 60} -60 L ${sd * (60 + k * 6)} -30`} stroke={INK} strokeWidth={5} strokeLinecap="round" />)}
      </g>
    ))}
    <rect x={-10} y={-296} width={20} height={40} />
    <ellipse cx={0} cy={-334} rx={40} ry={46} />
    <path d="M -46 -344 C -50 -394 50 -394 46 -344 L 56 -214 L 34 -236 L 22 -204 L 0 -230 L -22 -204 L -34 -236 L -56 -214 Z" />
  </g>
);

// The child's shadow head in profile, facing left at Amma's ear: the jaw drops far too far, the hair
// whips back.
const ScreamShadow: React.FC<{ open: number; t: number }> = ({ open, t }) => {
  const j = open * 120;
  const rim = { stroke: PAPER, strokeWidth: 1.6, strokeOpacity: 0.85, strokeLinejoin: 'round' as const };
  return (
    <g>
      {Array.from({ length: 9 }).map((_, i) => {
        const d = `M ${10 + i * 6} -64 C ${60 + i * 8} ${-44 + i * 10} ${110 + i * 6 + noise2D(`sh${i}`, t * 6, 0) * 12} ${10 + i * 16} ${136 + i * 4 + noise2D(`sh${i + 9}`, t * 6, 0) * 14} ${70 + i * 18}`;
        return <g key={i}><path d={d} stroke={PAPER} strokeOpacity={0.6} strokeWidth={19} fill="none" strokeLinecap="round" /><path d={d} stroke={INK} strokeWidth={15} fill="none" strokeLinecap="round" /></g>;
      })}
      <path d={`M 12 30 L 54 26 L 66 ${170 + j} L 0 ${170 + j} Z`} fill={INK} {...rim} />
      <path d="M 62 -70 C 62 -124 0 -134 -40 -114 C -62 -102 -70 -74 -66 -50 L -82 -22 L -62 -14 L -64 0 C -64 4 -60 8 -54 8 L -10 6 L 44 20 L 66 -10 Z" fill={INK} {...rim} />
      <path d={`M 36 10 L -56 8 L -50 ${20 + j} Z`} fill={RED} opacity={0.85} />
      <path d={`M 44 16 L -50 ${20 + j} C -56 ${42 + j} -40 ${72 + j} 0 ${76 + j} L 40 ${46 + j * 0.5} Z`} fill={INK} {...rim} />
    </g>
  );
};

const AMMA_SHADOW = 'M -300 0 C -290 -200 -230 -330 -150 -380 C -170 -560 -110 -700 0 -720 C 110 -700 170 -560 150 -380 C 230 -330 290 -200 300 0 Z';

// The wall behind them, lit by the diya on the floor: Amma's shadow, cast tall; and behind it, where no
// one stands, a little girl's shadow. near 0..1 brings it to her in jerks (it never walks); climb 0..1
// sends it up the wall at her; scream 0..1 opens its jaw at her ear; fg = Amma (her back) and Chinu
// standing in front of the wall; flame dims the diya.
export const ShadowWall: React.FC<{ t: number; child?: number; near?: number; climb?: number; scream?: number; push?: number; fg?: boolean; flame?: number }> = ({ t, child = 0, near = 0, climb = 0, scream = 0, push = 0, fg = false, flame = 1 }) => {
  const step = Math.floor(near * 4) / 4;
  const cl = ease(climb);
  const cx = lerp(lerp(870, 770, step), 900, cl), cy = lerp(1600, 1320, cl), rot = lerp(-14 * step, -24, cl);
  const [px, py] = [600, 820];
  const zoom = 1 + push * 0.5 + ease(scream) * 0.55;
  return (
    <g transform={`translate(${px} ${py}) scale(${zoom}) translate(${-px} ${-py})`}>
      <rect width={1080} height={1920} fill={INK} />
      {([[1180, T1], [900, T2], [640, T3], [400, PAPER]] as const).map(([r, f], i) => <ellipse key={i} cx={500} cy={1660} rx={r} ry={r * 1.12} fill={f} opacity={i === 0 ? 1 : 0.5 + flame * 0.5} />)}
      {[[160, 300], [820, 220], [700, 980]].map(([lx, ly], i) => <path key={i} d={`M ${lx} ${ly} l 20 60 l -14 50 l 26 70 l -8 40`} stroke={INK} strokeWidth={2.5} fill="none" opacity={0.7} />)}
      <g transform="translate(450 1600) skewX(-4) scale(1.3)"><path d={AMMA_SHADOW} fill={INK} /></g>
      {child > 0 && scream < 0.05 && (
        <g transform={`translate(${cx} ${cy}) rotate(${rot}) scale(1.25 ${1.25 * (1 + cl * 0.45)})`} opacity={child}>
          <ChildShadow reach={cl} />
        </g>
      )}
      {scream >= 0.05 && <g transform="translate(720 760) scale(2.1)"><ScreamShadow open={ease(scream)} t={t} /></g>}
      <rect x={0} y={1600} width={1080} height={320} fill={T1} />
      <line x1={0} y1={1600} x2={1080} y2={1600} stroke={PAPER} strokeWidth={4} />
      <Diya x={400} y={1770} s={0.9} t={t} id="swD" flame={flame} />
      {fg && (
        <g>
          <BackOf x={780} y={1720} s={1.0} veil />
          <Bust x={250} y={1660} s={0.8} hair="plaits" child look={0.9} mood="neutral" t={t} id="swC" cloth={T3} blink={false} />
        </g>
      )}
    </g>
  );
};
