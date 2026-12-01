// तेरह दिन, Part 1 ("दिन 1", v3 — the user's script) scenes in काठ-छाप. Each scene fills 1080x1920
// inside the print border.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { random } from 'remotion';
import {
  Arch, Bust, Crow, CrowTurn, Diya, FlatHand, INK, Khadaun, LaidOut, Marigold, Mourner, Niche, OldFeet, PAPER, PindThali, PlasterWall, RED, Saankal, ScareFace,
  Smoke, SteelGlass, T1, T2, T3, Tulsi, WallMirror,
} from './wc';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const prog = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const ease = (p: number) => p * p * (3 - 2 * p);
const jitter = (k: string, t: number, a: number) => noise2D(k, t * 25, 0) * a;

// A carved floor: planks running away from us.
export const Floor: React.FC<{ y: number; tone?: string }> = ({ y, tone = T1 }) => (
  <g>
    <rect x={0} y={y} width={1080} height={1920 - y} fill={tone} />
    {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={540 + (i - 4) * 60} y1={y} x2={540 + (i - 4) * 320} y2={1920} stroke={INK} strokeWidth={5} />)}
    <line x1={0} y1={y} x2={1080} y2={y} stroke={PAPER} strokeWidth={4} />
  </g>
);

// Light from a lamp, carved into a wall as rings.
export const LampRings: React.FC<{ x: number; y: number; n?: number; op?: number }> = ({ x, y, n = 16, op = 1 }) => (
  <g opacity={op}>
    {Array.from({ length: n }).map((_, i) => <circle key={i} cx={x} cy={y} r={110 + i * 46} fill="none" stroke={PAPER} strokeWidth={Math.max(0.8, 7 - i * 0.42)} opacity={Math.max(0.12, 0.9 - i * 0.05)} />)}
  </g>
);

// A person from behind: shawl or pallu, head; for the family round the table / the mourners.
export const BackOf: React.FC<{ x: number; y: number; s: number; veil?: boolean; small?: boolean; open?: boolean }> = ({ x, y, s, veil, small, open }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={small ? 'M -110 200 C -110 100 -70 60 0 60 C 70 60 110 100 110 200 Z' : 'M -160 240 C -160 110 -96 70 0 70 C 96 70 160 110 160 240 Z'} fill={T1} stroke={PAPER} strokeWidth={4} />
    {veil ? (
      <g>
        <path d="M -96 150 C -104 -20 -64 -90 0 -92 C 64 -90 104 -20 96 150 Z" fill={T1} stroke={PAPER} strokeWidth={4} />
        <path d="M -82 140 C -90 -10 -56 -76 0 -78 C 56 -76 90 -10 82 140" stroke={PAPER} strokeWidth={3} strokeDasharray="8 7" fill="none" />
        {[-40, 0, 40].map((fx) => <path key={fx} d={`M ${fx} -70 C ${fx + 10} 0 ${fx - 6} 80 ${fx + 6} 140`} stroke={INK} strokeWidth={4} fill="none" />)}
      </g>
    ) : open ? (
      <g>
        <path d="M -84 170 C -100 40 -86 -80 0 -92 C 86 -80 100 40 84 170 Z" fill={INK} stroke={PAPER} strokeWidth={4} />
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-64 + i * 16} -70 C ${-60 + i * 16} 0 ${-66 + i * 16} 80 ${-60 + i * 16} 160`} stroke={PAPER} strokeWidth={1.8} fill="none" opacity={0.7} />)}
      </g>
    ) : (
      <g>
        <ellipse cx={0} cy={-6} rx={small ? 58 : 72} ry={small ? 68 : 84} fill={INK} stroke={PAPER} strokeWidth={4} />
        {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${-50 + i * 14} -84 C ${-46 + i * 14} -40 ${-48 + i * 14} -10 ${-52 + i * 14} 30`} stroke={PAPER} strokeWidth={1.8} fill="none" opacity={0.7} />)}
        {small && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * 50} 0 C ${sd * 66} 60 ${sd * 64} 120 ${sd * 58} 170`} stroke={INK} strokeWidth={22} strokeLinecap="round" fill="none" />)}
      </g>
    )}
    <path d={small ? 'M -100 120 C -90 80 -60 66 -20 64' : 'M -150 150 C -136 100 -96 76 -40 72'} stroke={PAPER} strokeWidth={6} fill="none" opacity={0.8} />
  </g>
);

// The profile of Babuji's head lying face-up on a pillow: forehead, nose, white moustache, chin, ear,
// glasses, white hair, and his eye open, staring at the ceiling.
const LyingHead: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x - 380} ${y + 10}) scale(${s * 0.9})`}>
    <path d="M -110 0 C -110 -40 -96 -60 -80 -64 C -60 -76 -30 -80 0 -78 L 14 -72 L 24 -80 L 40 -112 L 50 -86 L 58 -84 L 64 -77 L 70 -82 L 86 -72 C 94 -60 96 -44 92 -30 L 92 40 L 0 90 C -60 84 -104 50 -110 0 Z" fill={PAPER} stroke={INK} strokeWidth={4} />
    <path d="M -110 0 C -110 -40 -96 -60 -80 -64 C -86 -40 -88 -10 -80 20 C -70 50 -40 74 0 90 C -60 84 -104 50 -110 0 Z" fill={PAPER} stroke={INK} strokeWidth={2.5} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${-104 + i * 5} ${-30 + i * 14} C ${-96 + i * 5} ${-34 + i * 14} ${-88 + i * 5} ${-30 + i * 14} ${-84 + i * 5} ${-24 + i * 14}`} stroke={INK} strokeWidth={1.8} fill="none" />)}
    <path d="M 20 -20 C 50 0 70 20 92 30" fill="none" stroke={INK} strokeWidth={2} />
    <path d="M 30 -60 C 60 -50 80 -40 92 -30 L 92 0 C 70 -20 50 -36 30 -40 Z" fill={T3} />
    <path d="M -34 -26 C -50 -24 -52 4 -36 8 C -28 0 -28 -18 -34 -26 Z" fill={PAPER} stroke={INK} strokeWidth={3} />
    <path d="M -2 -70 L 16 -76 L 18 -64 Z" fill={PAPER} stroke={INK} strokeWidth={2.5} />
    <circle cx={10} cy={-70} r={3.2} fill={INK} />
    <path d="M -10 -84 C 0 -90 14 -90 22 -84" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" />
    <rect x={-6} y={-82} width={28} height={20} rx={5} fill="none" stroke={INK} strokeWidth={2.5} transform="rotate(-14 8 -72)" />
    <path d="M -6 -74 L -34 -24" stroke={INK} strokeWidth={2.5} />
    <path d="M 44 -88 C 52 -78 62 -78 66 -86 C 64 -72 50 -70 44 -88 Z" fill={PAPER} stroke={INK} strokeWidth={2.5} />
    <path d="M -40 -74 L -38 -86" stroke={RED} strokeWidth={4} strokeLinecap="round" />
  </g>
);

// ---------- 0:00 Cold open: Chinu, a diya, his muddy feet ----------

export const ColdOpen: React.FC<{ t: number; lean: number; push: number }> = ({ t, lean, push }) => (
  <g transform={`translate(700 1400) scale(${1 + push * 0.18}) translate(-700 -1400)`}>
    <rect width={1080} height={1920} fill={INK} />
    {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={60} y1={1660 + i * 50} x2={1020} y2={1660 + i * 50} stroke={PAPER} strokeWidth={2.4 - i * 0.3} opacity={0.4 - i * 0.06} />)}
    <LampRings x={520} y={1520} n={11} op={0.55} />
    <OldFeet x={770} y={1720} s={1.12} t={t} mud={1} />
    <rect x={500} y={0} width={580} height={860} fill={INK} />
    <Bust x={230} y={1160} s={1.3} hair="plaits" child look={0.95} lookY={0.7} mood="neutral" t={t} id="cold" cloth={T3} blink={false} />
    <Diya x={300} y={1720} s={1.1} t={t} lean={lean} rays={0.4} id="cold" />
  </g>
);

// ---------- 0:17 The corridor: his khadaun, alive ----------

export const CorridorWalk: React.FC<{ t: number; start: number }> = ({ t, start }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={300} w={1080} h={1160} seed="corr" />
    {[90, 440, 790].map((dx, i) => (
      <Arch key={dx} x={dx} y={520} w={220} h={940} id={`corr${i}`}>
        <rect x={dx + 30} y={700} width={160} height={760} fill={T2} stroke={PAPER} strokeWidth={3} />
        <circle cx={dx + 170} cy={1100} r={8} fill={PAPER} />
      </Arch>
    ))}
    {[340, 690].map((nx, i) => <Niche key={nx} x={nx - 15} y={800} s={0.8} t={t} id={`cn${i}`} />)}
    <rect x={0} y={1460} width={1080} height={460} fill={T2} />
    <line x1={0} y1={1460} x2={1080} y2={1460} stroke={PAPER} strokeWidth={5} />
    {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={1500 + i * 60} x2={1080} y2={1500 + i * 60} stroke={INK} strokeWidth={3} />)}
    <Khadaun x={-60} y={1760} s={1.35} t={t} phase={(t - start) * 1.15} feet />
  </g>
);

// ---------- 0:19 Dinner: "वसीयत बदलेगी" ----------

export const Dinner: React.FC<{ t: number; shot: 'wide' | 'close' | 'faces' }> = ({ t, shot }) => {
  if (shot === 'close') return (
    <g>
      <rect width={1080} height={1920} fill={T1} />
      <LampRings x={180} y={1100} n={14} op={0.6} />
      <Bust x={540} y={1000} s={2.1} hair="babuji" glasses moustache mood="stern" look={0} t={t} id="dinB" cloth={T2} blink={false} />
    </g>
  );
  if (shot === 'faces') return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      <LampRings x={540} y={1960} n={12} op={0.5} />
      {[1, 2, 3, 4].map((n, i) => (
        <g key={n} transform={`translate(${jitter(`df${n}`, t, 1.5)} 0)`}>
          <SuspectFace n={n} x={150 + i * 260} y={900 + (i % 2) * 120} s={n === 4 ? 0.68 : 0.72} t={t} mood={n === 4 ? 'scared' : 'worried'} look={-0.6 + i * 0.1} id={`dfc${n}`} />
        </g>
      ))}
    </g>
  );
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      <PlasterWall x={0} y={0} w={1080} h={1300} seed="din" />
      <LampRings x={860} y={760} n={14} op={0.7} />
      <Niche x={180} y={640} s={0.9} t={t} id="dn1" />
      <Diya x={790} y={830} s={0.6} t={t} id="dinL" />
      <Bust x={480} y={860} s={0.95} hair="babuji" glasses moustache mood="stern" t={t} id="dinW" cloth={T2} />
      <rect x={60} y={1180} width={960} height={70} fill={T2} stroke={PAPER} strokeWidth={4} />
      {[200, 400, 600, 820].map((tx) => <g key={tx}><ellipse cx={tx} cy={1176} rx={70} ry={14} fill={T3} stroke={INK} strokeWidth={3} />{[-20, 0, 20].map((k) => <circle key={k} cx={tx + k} cy={1170} r={8} fill={PAPER} stroke={INK} strokeWidth={1.5} />)}</g>)}
      <BackOf x={140} y={1600} s={1.05} veil />
      <BackOf x={380} y={1640} s={1.15} />
      <BackOf x={640} y={1620} s={1.05} veil />
      <BackOf x={890} y={1690} s={0.85} small />
    </g>
  );
};

// ---------- 0:27 Inserts: the milk glass, Ramesh's fist, Kamla at the door ----------

export const MilkHand: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <LampRings x={300} y={800} n={12} op={0.5} />
    <path d="M -100 2000 C 100 1700 300 1560 420 1500 L 520 1640 C 400 1720 240 1860 160 2000 Z" fill={T2} stroke={PAPER} strokeWidth={5} />
    <path d="M 200 1720 C 300 1640 380 1600 440 1580" stroke={PAPER} strokeWidth={10} fill="none" />
    <SteelGlass x={600} y={1560} s={2.9} level={0.92} />
    <path d="M 300 1500 C 300 1300 360 1180 430 1150 L 440 1460 C 400 1500 340 1520 300 1500 Z" fill={PAPER} stroke={INK} strokeWidth={5} />
    <path d="M 330 1480 C 330 1340 370 1240 420 1210" stroke={INK} strokeWidth={2.5} fill="none" />
    {[0, 1, 2, 3].map((k) => (
      <g key={k} transform={`translate(${410 + jitter('mh', t, 1)} ${1170 + k * 74})`}>
        <path d={`M 0 0 C 80 -12 ${190 - k * 6} -8 ${250 - k * 10} 8 C ${268 - k * 10} 16 ${268 - k * 10} 50 ${250 - k * 10} 58 C ${190 - k * 6} 70 80 68 0 60 Z`} fill={PAPER} stroke={INK} strokeWidth={5} />
        <path d={`M ${150 - k * 4} 4 L ${146 - k * 4} 60`} stroke={INK} strokeWidth={2.5} />
        <ellipse cx={238 - k * 10} cy={33} rx={14} ry={17} fill={T3} stroke={INK} strokeWidth={2.5} />
      </g>
    ))}
  </g>
);

export const Fist: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`translate(${jitter('fx', t, 6)} ${jitter('fy', t, 4)})`}>
    <rect width={1080} height={1920} fill={INK} />
    <rect x={0} y={1180} width={1080} height={740} fill={T2} />
    <line x1={0} y1={1180} x2={1080} y2={1180} stroke={PAPER} strokeWidth={6} />
    <path d="M 1100 1500 C 900 1420 800 1380 700 1360 L 680 1180 C 800 1200 950 1240 1100 1300 Z" fill={T1} stroke={PAPER} strokeWidth={5} />
    <path d="M 300 1220 C 290 1080 340 980 460 960 L 640 960 C 720 970 760 1040 750 1130 L 740 1300 C 700 1380 560 1400 420 1380 C 340 1370 300 1320 300 1220 Z" fill={PAPER} stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${380 + k * 90} 970 C ${360 + k * 90} 1040 ${370 + k * 90} 1110 ${400 + k * 90} 1160`} stroke={INK} strokeWidth={4} fill="none" />)}
    {[0, 1, 2, 3].map((k) => <ellipse key={`k${k}`} cx={420 + k * 90} cy={990} rx={30} ry={18} fill={T3} stroke={INK} strokeWidth={3} />)}
    <path d="M 300 1180 C 380 1160 480 1170 560 1210 C 540 1250 420 1260 320 1250 Z" fill={PAPER} stroke={INK} strokeWidth={5} />
    <path d="M 560 1240 L 740 1280 L 730 1380 L 560 1380 Z" fill={T3} />
    {[620, 700].map((vx) => <path key={vx} d={`M ${vx} 1300 C ${vx + 40} 1340 ${vx + 120} 1360 ${vx + 260} 1380`} stroke={PAPER} strokeWidth={3} fill="none" />)}
  </g>
);

export const KamlaDoor: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={T1} />
    <rect x={120} y={120} width={380} height={1700} fill={T2} stroke={PAPER} strokeWidth={6} />
    <rect x={640} y={120} width={380} height={1700} fill={T2} stroke={PAPER} strokeWidth={6} />
    <defs><clipPath id="kdGap"><rect x={500} y={120} width={140} height={1700} /></clipPath></defs>
    <rect x={500} y={120} width={140} height={1700} fill={INK} />
    <g clipPath="url(#kdGap)">
      <Bust x={610} y={940} s={1.9} hair="open" earrings bindi mood="worried" look={-0.8} t={t} id="kdoor" cloth={T2} />
    </g>
    <path d="M 500 120 L 500 1820 M 640 120 L 640 1820" stroke={PAPER} strokeWidth={6} />
  </g>
);

// ---------- 0:31 The house at night; dawn ----------

export const NightHouse: React.FC<{ t: number; dawn: number }> = ({ t, dawn }) => {
  const wins: [number, number, string][] = [[160, 820, 'pace'], [420, 820, 'sit'], [680, 820, 'stand'], [160, 1180, 'child'], [680, 1180, 'babuji']];
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={0} y1={80 + i * 22} x2={1080} y2={80 + i * 22} stroke={PAPER} strokeWidth={0.8 + dawn * 2.6 * (1 - i / 22)} opacity={0.3 + dawn * 0.6} />)}
      <circle cx={880} cy={260} r={60} fill={PAPER} stroke={INK} strokeWidth={4} opacity={1 - dawn} />
      <path d="M 40 640 L 40 1700 L 1040 1700 L 1040 640 L 860 640 L 860 560 L 220 560 L 220 640 Z" fill={T1} stroke={PAPER} strokeWidth={6} />
      {wins.map(([wx, wy, who], i) => {
        const lit = who === 'babuji' ? 0 : 1 - dawn * 0.9;
        const px = who === 'pace' ? Math.sin(t * 2.2) * 50 : 0;
        return (
          <g key={i}>
            <rect x={wx} y={wy} width={220} height={260} fill={lit > 0.3 ? T3 : INK} stroke={PAPER} strokeWidth={5} />
            {lit > 0.3 && who !== 'babuji' && (
              <g transform={`translate(${wx + 110 + px} ${wy + 260})`} opacity={lit}>
                {who === 'sit' ? <path d="M -60 0 C -60 -60 -40 -110 0 -110 C 40 -110 60 -60 60 0 Z M -30 -120 C -30 -170 30 -170 30 -120 Z" fill={INK} />
                  : who === 'child' ? <path d="M -36 0 L -30 -90 C -30 -110 30 -110 30 -90 L 36 0 Z M -24 -116 C -24 -150 24 -150 24 -116 C 24 -96 -24 -96 -24 -116 Z" fill={INK} />
                  : <path d="M -50 0 L -44 -150 C -44 -170 44 -170 44 -150 L 50 0 Z M -30 -180 C -30 -220 30 -220 30 -180 C 30 -158 -30 -158 -30 -180 Z" fill={INK} />}
              </g>
            )}
            {[1, 2].map((b) => <line key={b} x1={wx + b * 73} y1={wy} x2={wx + b * 73} y2={wy + 260} stroke={PAPER} strokeWidth={3} />)}
          </g>
        );
      })}
      {dawn > 0.4 && <Crow x={790} y={1180} s={0.6} t={t} id="nhcrow" stare={1} />}
      <rect x={430} y={1260} width={180} height={440} fill={INK} stroke={PAPER} strokeWidth={6} />
    </g>
  );
};

// ---------- 0:36 The closed room ----------

export const TeaDoor: React.FC<{ t: number; drop: number }> = ({ t, drop }) => (
  <g>
    <rect width={1080} height={1920} fill={T1} />
    <rect x={160} y={200} width={760} height={1700} fill={INK} stroke={PAPER} strokeWidth={8} />
    <LampRings x={540} y={600} n={10} op={0.35} />
    <Bust x={540} y={900} s={1.55} hair="sari" sindoor bindi mood="worried" look={0.2} t={t} id="tea" cloth={T2} />
    <g transform={`translate(540 ${1460 + drop * 400}) rotate(${drop * 70})`} opacity={1 - drop * 0.4}>
      <ellipse cx={0} cy={20} rx={130} ry={26} fill={PAPER} stroke={INK} strokeWidth={4} />
      <path d="M -70 -80 L 70 -80 L 54 16 L -54 16 Z" fill={PAPER} stroke={INK} strokeWidth={4} />
      <path d="M 70 -60 C 110 -60 110 -10 64 -6" stroke={INK} strokeWidth={8} fill="none" />
      {drop < 0.1 && [-30, 0, 30].map((sx, i) => <path key={i} d={`M ${sx} -100 C ${sx + 16} -140 ${sx - 16} -170 ${sx + 6} ${-210 - Math.sin(t * 2 + i) * 10}`} stroke={PAPER} strokeWidth={3} fill="none" />)}
    </g>
    {drop < 0.2 && [-1, 1].map((sd) => <ellipse key={sd} cx={540 + sd * 150} cy={1490} rx={46} ry={30} fill={PAPER} stroke={INK} strokeWidth={4} />)}
  </g>
);

// Babuji in bed, from Sunita's side. turn 0 = his profile, eyes open to the ceiling; 1 = his face has
// turned to look straight at her (at us).
export const BedSide: React.FC<{ t: number; turn: number }> = ({ t, turn }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <rect x={0} y={0} width={1080} height={1100} fill={T1} />
    <rect x={20} y={1060} width={1040} height={300} fill={T2} stroke={PAPER} strokeWidth={6} />
    <path d="M 60 1000 C 60 930 300 930 300 1000 L 300 1100 L 60 1100 Z" fill={PAPER} stroke={INK} strokeWidth={4} />
    <path d="M 290 1010 C 500 960 800 960 1040 1000 L 1040 1120 L 290 1120 Z" fill={T3} stroke={INK} strokeWidth={4} />
    {[420, 600, 800].map((qx) => <path key={qx} d={`M ${qx} 980 C ${qx + 20} 1040 ${qx - 10} 1080 ${qx + 10} 1120`} stroke={INK} strokeWidth={3} fill="none" />)}
    {turn < 0.5 ? <LyingHead x={560} y={980} s={1.0} /> : (
      <g transform="translate(200 990) rotate(-90)">
        <Bust x={0} y={0} s={0.62} hair="babuji" glasses moustache mood="blank" look={0} t={t} id="bedT" cloth={T3} blink={false} />
      </g>
    )}
  </g>
);
export const BedClose: React.FC<{ t: number; turn: number; lean?: number }> = ({ t, turn, lean = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <g transform={`translate(${lean > 0 ? 330 : 470} 1060) scale(${2.1 + (turn > 0.5 ? 0.25 : 0)}) translate(-195 -985)`}><BedSide t={t} turn={turn} /></g>
    {lean > 0 && (
      <g transform={`translate(${1240 - lean * 420} ${820 + lean * 40}) rotate(${-14 * lean})`}>
        <Bust x={0} y={0} s={1.45} hair="sari" sindoor bindi mood={turn > 0.5 ? 'scared' : 'worried'} look={-0.9} lookY={turn > 0.5 ? 0 : 0.6} t={t} id="lean" cloth={T2} />
      </g>
    )}
  </g>
);

export const MilkSide: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <LampRings x={300} y={700} n={10} op={0.4} />
    <rect x={200} y={1300} width={680} height={60} fill={T2} stroke={PAPER} strokeWidth={5} />
    {[260, 820].map((lx) => <rect key={lx} x={lx - 20} y={1360} width={40} height={500} fill={T1} stroke={PAPER} strokeWidth={4} />)}
    <SteelGlass x={540} y={1300} s={2.6} level={0.45} />
    <path d={`M 470 ${900 + Math.sin(t) * 4} C 520 880 560 900 610 ${880 + Math.cos(t) * 4}`} stroke={PAPER} strokeWidth={3} fill="none" opacity={0.5} />
  </g>
);

// Under the bed: the dark. knock = which of the three knocks has come (0..3); each one shakes dust.
export const UnderBed: React.FC<{ t: number; knocks: number[]; dark: number }> = ({ t, knocks, dark }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <rect x={0} y={420} width={1080} height={260} fill={T2} stroke={PAPER} strokeWidth={6} />
    <path d="M 0 680 L 1080 680 L 1080 760 C 900 800 700 740 540 780 C 380 820 200 760 0 800 Z" fill={T3} stroke={INK} strokeWidth={4} />
    {[60, 980].map((lx) => <rect key={lx} x={lx} y={680} width={50} height={820} fill={T1} stroke={PAPER} strokeWidth={4} />)}
    <rect x={0} y={1500} width={1080} height={420} fill={T1} />
    <line x1={0} y1={1500} x2={1080} y2={1500} stroke={PAPER} strokeWidth={4} />
    {knocks.map((kt, i) => {
      const a = t - kt;
      if (a < 0 || a > 0.8) return null;
      return (
        <g key={i} opacity={1 - a / 0.8}>
          {Array.from({ length: 14 }).map((_, j) => <circle key={j} cx={540 + (random(`kd${i}${j}`) - 0.5) * 500} cy={790 + a * 300 * random(`ke${i}${j}`)} r={2.5} fill={PAPER} />)}
          {[0, 1, 2].map((r) => <ellipse key={r} cx={540} cy={1100} rx={80 + a * 400 + r * 40} ry={30 + a * 120 + r * 14} fill="none" stroke={PAPER} strokeWidth={3 - r} />)}
        </g>
      );
    })}
    <rect width={1080} height={1920} fill={INK} opacity={dark * 0.85} />
  </g>
);

export const SaankalShot: React.FC<{ t: number; p: number }> = ({ t, p }) => <g transform="translate(600 900) scale(1.55) translate(-600 -900)"><Saankal t={t} p={p} /></g>;

// ---------- 0:57 The body; the mirrors covered; five fingers ----------

export const BodyRoom: React.FC<{ t: number; start: number }> = ({ t, start }) => {
  const push = ease(prog(t, start, start + 8));
  return (
    <g transform={`translate(540 1100) scale(${1 + push * 0.06}) translate(-540 -1100)`}>
      <rect width={1080} height={1920} fill={INK} />
      <rect x={0} y={0} width={1080} height={1270} fill={T1} />
      <LampRings x={165} y={1070} />
      <g transform="translate(720 600)">
        <rect x={-150} y={-190} width={300} height={380} fill={INK} stroke={PAPER} strokeWidth={6} />
        <rect x={-130} y={-170} width={260} height={340} fill={T1} />
        <Bust x={0} y={-10} s={0.62} hair="babuji" glasses moustache t={t} id="photo" cloth={T2} blink={false} />
        {Array.from({ length: 17 }).map((_, i) => <Marigold key={i} x={-150 + (i / 16) * 300} y={120 + Math.sin((i / 16) * Math.PI) * 90} r={15} />)}
      </g>
      <Floor y={1260} />
      <LaidOut x={640} y={1200} s={1.1} />
      <Smoke x={290} y={1170} t={t} h={380} op={0.7} />
      <Diya x={95} y={1120} s={0.7} t={t} id="body" />
      <Mourner x={300} y={1660} s={1.15} flip sari={T3} t={t} id="amma" />
      <Mourner x={800} y={1660} s={1.15} sari={T2} t={t} id="sunita" />
    </g>
  );
};

// The covered mirror (cloth coming down over it), then the five fingertips pressing out from inside.
const MirrorRoom: React.FC<{ t: number }> = ({ t }) => (
  <g opacity={0.6}>
    <LaidOut x={0} y={260} s={0.55} />
    <Diya x={-250} y={240} s={0.4} t={t} id="mref" />
  </g>
);
export const CoverMirror: React.FC<{ t: number; p: number; marks: number }> = ({ t, p, marks }) => (
  <g transform={`translate(540 900) scale(${1 + marks * 0.12}) translate(-540 -900)`}>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1500} seed="cov" />
    <WallMirror x={540} y={860} w={560} h={760} slip={-1.15 + ease(p) * 1.15} marks={marks} id="cover"><MirrorRoom t={t} /></WallMirror>
    <rect x={0} y={1500} width={1080} height={420} fill={T2} />
    <line x1={0} y1={1500} x2={1080} y2={1500} stroke={PAPER} strokeWidth={5} />
    {marks > 0 && <><BackOf x={200} y={1760} s={1.1} veil /><BackOf x={880} y={1780} s={1.0} /></>}
  </g>
);

// ---------- 1:05 Four secrets ----------

export const SUSPECTS = [
  { n: 1, name: 'रमेश', who: 'बड़ा बेटा', why: 'बारह लाख का क़र्ज़' },
  { n: 2, name: 'सुनीता', who: 'बहू', why: 'आख़िरी दूध इसी ने दिया' },
  { n: 3, name: 'कमला', who: 'बेटी', why: 'पाँच साल बाद लौटी' },
  { n: 4, name: 'चिनू', who: 'पोती, 7', why: 'बंद दरवाज़े से बातें करती थी' },
];
export const CARD = [[80, 300], [560, 300], [80, 1000], [560, 1000]];
type FaceMood = 'neutral' | 'worried' | 'guilty' | 'scared' | 'sly' | 'stern' | 'angry' | 'smile' | 'blank';

export const SuspectFace: React.FC<{ n: number; x: number; y: number; s: number; t: number; mood?: FaceMood; look?: number; lookY?: number; id: string }> = ({ n, x, y, s, t, mood, look = 0, lookY = 0, id }) => {
  if (n === 1) return <Bust x={x} y={y} s={s} hair="short" moustache mood={mood ?? 'worried'} look={look} lookY={lookY} t={t} id={id} cloth={T1} />;
  if (n === 2) return <Bust x={x} y={y} s={s} hair="sari" sindoor bindi mood={mood ?? 'guilty'} look={look} lookY={lookY} t={t} id={id} cloth={T2} />;
  if (n === 3) return <Bust x={x} y={y} s={s} hair="open" earrings bindi mood={mood ?? 'sly'} look={look} lookY={lookY} t={t} id={id} cloth={T2} />;
  if (n === 5) return <Bust x={x} y={y} s={s} hair="sari" sariTone={T3} old mood={mood ?? 'blank'} look={look} lookY={lookY} t={t} id={id} cloth={T3} blink={false} />;
  return <Bust x={x} y={y} s={s} hair="plaits" child mood={mood ?? 'neutral'} look={look} lookY={lookY} t={t} id={id} cloth={T3} />;
};

// For two frames a face becomes something else: black, hollow red eyes, the mouth stretched.
const HorrorFlash: React.FC = () => (
  <g>
    <rect x={6} y={6} width={428} height={568} fill={INK} />
    <ellipse cx={220} cy={270} rx={130} ry={180} fill="none" stroke={PAPER} strokeWidth={5} />
    {[-1, 1].map((sd) => <g key={sd}><ellipse cx={220 + sd * 50} cy={240} rx={34} ry={46} fill={PAPER} /><circle cx={220 + sd * 50} cy={244} r={16} fill={RED} /></g>)}
    <path d="M 160 360 C 190 420 250 420 280 360 C 260 470 180 470 160 360 Z" fill={PAPER} stroke={INK} strokeWidth={3} />
    {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${120 + k * 50} 120 L ${140 + k * 46} 60`} stroke={PAPER} strokeWidth={4} />)}
  </g>
);

export const Suspects: React.FC<{ t: number; times: number[] }> = ({ t, times }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    {SUSPECTS.map((c, i) => {
      const at = times[i], [x, y] = CARD[i];
      if (t < at) return <rect key={c.n} x={x} y={y} width={440} height={580} fill="none" stroke={PAPER} strokeWidth={3} strokeDasharray="14 12" opacity={0.5} />;
      const p = prog(t, at, at + 0.18), sc = 1.25 - ease(p) * 0.25;
      const flash = t - at > 0.2 && t - at < 0.27;
      return (
        <g key={c.n} transform={`translate(${x + 220} ${y + 290}) scale(${sc}) translate(${-220} ${-290})`} opacity={p}>
          <rect x={0} y={0} width={440} height={580} fill={T1} stroke={PAPER} strokeWidth={6} />
          <rect x={14} y={14} width={412} height={552} fill="none" stroke={PAPER} strokeWidth={2} />
          <defs><clipPath id={`card${i}`}><rect x={6} y={6} width={428} height={568} /></clipPath></defs>
          <g clipPath={`url(#card${i})`}>
            <SuspectFace n={c.n} x={220} y={290} s={c.n === 4 ? 1.05 : 0.98} t={t} id={`sus${i}`} />
            {flash && <HorrorFlash />}
          </g>
          <circle cx={56} cy={56} r={42} fill={INK} stroke={PAPER} strokeWidth={5} />
          <text x={56} y={74} textAnchor="middle" fontFamily="Rozha" fontSize={56} fill={PAPER}>{c.n}</text>
        </g>
      );
    })}
  </g>
);

// A face filling the frame (the morning's quick cuts and the suspects' lines).
export const FaceCut: React.FC<{ n: number; t: number; mood: FaceMood; look?: number; lookY?: number; prop?: 'glass' }> = ({ n, t, mood, look, lookY, prop }) => (
  <g transform={`translate(${mood === 'angry' ? jitter('fca', t, 5) : 0} 0)`}>
    <rect width={1080} height={1920} fill={T1} />
    <SuspectFace n={n} x={540} y={1000} s={2.3} t={t} mood={mood} look={look ?? (n === 2 ? -0.9 : n === 3 ? 0.9 : 0.3)} lookY={lookY} id={`fc${n}${mood}`} />
    {prop === 'glass' && <SteelGlass x={760} y={1880} s={1.6} level={0.92} />}
  </g>
);

// Chinu on the floor outside his door at night, talking to it.
export const ChinuAtDoor: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1560} seed="chd" />
    <Arch x={540} y={160} w={460} h={1400} fill={INK} id="chd">
      <rect x={560} y={240} width={420} height={1320} fill={T2} stroke={PAPER} strokeWidth={6} />
      {[[590, 300, 360, 540], [590, 900, 360, 560]].map(([rx, ry, rw, rh], i) => <rect key={i} x={rx} y={ry} width={rw} height={rh} fill="none" stroke={PAPER} strokeWidth={3} />)}
      <circle cx={600} cy={960} r={12} fill={PAPER} />
    </Arch>
    <Niche x={250} y={560} s={0.9} t={t} id="chd" lit={false} />
    <rect x={560} y={1540} width={420} height={14} fill={INK} />
    <Floor y={1540} tone={T1} />
    <Bust x={300} y={1240} s={1.15} hair="plaits" child look={0.95} mood="neutral" t={t} id="chdoor" cloth={T3} />
    <path d="M 120 1600 C 160 1480 440 1480 480 1600 L 500 1720 L 100 1720 Z" fill={T3} stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((k) => <path key={k} d={`M 440 ${1180 + k * 20} q 20 ${-6 + k * 6} 40 0`} stroke={PAPER} strokeWidth={3} fill="none" opacity={Math.abs(Math.sin(t * 6 + k))} />)}
  </g>
);

// The other side of that door: someone tall standing right against it, listening.
export const OtherSide: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <rect x={300} y={240} width={480} height={1320} fill={T1} stroke={PAPER} strokeWidth={6} />
    <rect x={300} y={1560} width={480} height={16} fill={PAPER} opacity={0.8} />
    <path d="M 420 1560 L 480 1560 L 476 1576 L 424 1576 Z" fill={INK} />
    <g transform={`translate(${540 + noise2D('os', t * 0.5, 0) * 4} 1540)`}>
      <path d="M -170 0 C -180 -400 -150 -760 -100 -880 C -70 -940 70 -940 100 -880 C 150 -760 180 -400 170 0 Z" fill={INK} stroke={PAPER} strokeWidth={4} />
      <ellipse cx={0} cy={-990} rx={86} ry={104} fill={INK} stroke={PAPER} strokeWidth={4} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${-60 + i * 13} -1080 C ${-56 + i * 13} -1040 ${-58 + i * 13} -1000 ${-62 + i * 13} -950`} stroke={PAPER} strokeWidth={1.8} fill="none" />)}
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 150} -760 C ${sd * 190} -560 ${sd * 196} -380 ${sd * 190} -220`} stroke={PAPER} strokeWidth={4} fill="none" />)}
    </g>
  </g>
);

// ---------- 1:42 The crows ----------

type CrowPlan = { id: string; from: [number, number]; to: [number, number]; flip: boolean; s: number; walk: number };
const CROWS: CrowPlan[] = [
  { id: 'c1', from: [-240, 500], to: [180, 1150], flip: true, s: 0.85, walk: 30 },
  { id: 'c2', from: [1320, 420], to: [820, 1150], flip: false, s: 0.95, walk: 26 },
  { id: 'c3', from: [1300, 300], to: [930, 860], flip: false, s: 0.5, walk: 10 },
  { id: 'c4', from: [-200, 300], to: [330, 1158], flip: true, s: 0.75, walk: 20 },
  { id: 'c5', from: [600, -200], to: [690, 1140], flip: false, s: 0.7, walk: 18 },
  { id: 'c6', from: [-260, 700], to: [80, 880], flip: true, s: 0.45, walk: 8 },
  { id: 'c7', from: [1340, 760], to: [960, 1160], flip: false, s: 0.8, walk: 22 },
];

export const Rooftop: React.FC<{ t: number; land: number; leave: number }> = ({ t, land, leave }) => (
  <g>
    <rect width={1080} height={1920} fill={PAPER} />
    {Array.from({ length: 34 }).map((_, i) => <line key={i} x1={0} y1={60 + i * 26} x2={1080} y2={60 + i * 26} stroke={INK} strokeWidth={Math.max(0.6, 4.2 - i * 0.12)} />)}
    <path d="M 0 1000 L 0 900 L 140 900 L 140 860 L 300 860 L 300 930 L 470 930 L 470 880 L 520 880 L 520 760 L 640 760 L 640 880 L 860 880 L 860 820 L 1080 820 L 1080 1000 Z" fill={INK} />
    <rect x={530} y={700} width={100} height={70} fill={INK} />
    <rect x={0} y={1180} width={1080} height={740} fill="url(#wcBrick)" />
    <rect x={0} y={1160} width={1080} height={40} fill={PAPER} stroke={INK} strokeWidth={4} />
    <rect x={0} y={1200} width={1080} height={30} fill={T1} />
    <PindThali x={540} y={1140} s={0.9} />
    <Diya x={400} y={1150} s={0.45} t={t} id="roof" />
    {CROWS.map((c, i) => {
      const p = ease(prog(t, land + i * 0.05, land + 0.9 + i * 0.05));
      const off = ease(prog(t, leave + i * 0.06, leave + 1.0 + i * 0.06));
      const x = c.from[0] + (c.to[0] - c.from[0]) * p + (p >= 1 && off === 0 ? Math.sin((t - land) * 1.6 + i) * c.walk : 0) + off * (c.flip ? -900 : 900);
      const y = c.from[1] + (c.to[1] - c.from[1]) * p - (p < 1 ? Math.sin(p * Math.PI) * 120 : Math.abs(Math.sin((t - land) * 3.2 + i)) * 8) - off * 1100;
      const flip = p >= 1 && off === 0 ? x < 540 : c.flip;
      return <Crow key={c.id} id={c.id} x={x} y={y} s={c.s} flip={flip} flap={p < 1 || off > 0 ? 1 : 0} t={t} stare={0} />;
    })}
  </g>
);

export const PanditShot: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <ellipse cx={540} cy={960} rx={520} ry={700} fill={T1} />
    <Bust x={540} y={940} s={1.7} hair="pandit" tilak mood="worried" t={t} id="pandit" cloth={T2} />
    <g transform="translate(540 1560)">
      <rect x={-300} y={-40} width={600} height={90} fill={PAPER} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={-270} y1={-20 + i * 14} x2={270} y2={-20 + i * 14} stroke={INK} strokeWidth={2} strokeDasharray={`${18 + (i % 3) * 6} 8`} />)}
      <rect x={-320} y={-48} width={30} height={106} fill={T2} stroke={PAPER} strokeWidth={3} />
      <rect x={290} y={-48} width={30} height={106} fill={T2} stroke={PAPER} strokeWidth={3} />
    </g>
    <Diya x={80} y={1720} s={0.7} t={t} id="pandit" />
  </g>
);

// Amma, unblinking: "इच्छा नहीं, पंडित जी… हिसाब।"
export const AmmaClose: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(540 980) scale(${1 + push * 0.12}) translate(-540 -980)`}>
    <rect width={1080} height={1920} fill={T1} />
    <ellipse cx={540} cy={1000} rx={500} ry={640} fill={INK} />
    <SuspectFace n={5} x={540} y={980} s={2.2} t={t} mood="blank" look={0} id="ammaC" />
  </g>
);

// One crow on the window, turning its head right round.
export const WindowCrow: React.FC<{ t: number; turn: number }> = ({ t, turn }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <rect x={80} y={300} width={920} height={1100} fill={T3} stroke={PAPER} strokeWidth={8} />
    {[310, 540, 770].map((bx) => <rect key={bx} x={bx - 12} y={300} width={24} height={1100} fill={INK} />)}
    <rect x={40} y={1400} width={1000} height={70} fill={PAPER} stroke={INK} strokeWidth={5} />
    <rect x={40} y={1470} width={1000} height={450} fill={T1} />
    <CrowTurn x={420} y={1250} s={1.75} turn={turn} t={t} />
  </g>
);

// The crow's eye, close: black, wet, and Babuji's face in it.
export const CrowEye: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g transform={`translate(540 960) scale(${1 + p * 0.25}) translate(-540 -960)`}>
    <rect width={1080} height={1920} fill={INK} />
    {Array.from({ length: 20 }).map((_, i) => {
      const a = (i / 20) * Math.PI * 2;
      return <path key={i} d={`M ${540 + Math.cos(a) * 470} ${960 + Math.sin(a) * 470} L ${540 + Math.cos(a) * 760} ${960 + Math.sin(a) * 760}`} stroke={PAPER} strokeWidth={4} opacity={0.6} />;
    })}
    <circle cx={540} cy={960} r={440} fill={INK} stroke={PAPER} strokeWidth={10} />
    <defs><clipPath id="ceye"><circle cx={540} cy={960} r={420} /></clipPath></defs>
    <g clipPath="url(#ceye)" opacity={0.35 + p * 0.5}>
      <Bust x={540} y={1000} s={1.25} hair="babuji" glasses moustache mood="blank" t={t} id="ceyeB" cloth={T1} blink={false} />
      <rect x={100} y={500} width={880} height={920} fill={RED} opacity={0.18} />
    </g>
    <ellipse cx={760} cy={1250} rx={60} ry={34} fill={PAPER} opacity={0.8} transform="rotate(-30 760 1250)" />
  </g>
);

// ---------- 2:12 Midnight ----------

export const NightReading: React.FC<{ t: number; headAt: number }> = ({ t, headAt }) => {
  const head = ease(prog(t, headAt, headAt + 2.4));
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      <ellipse cx={460} cy={1150} rx={420} ry={330} fill={T1} />
      <rect x={300} y={1080} width={320} height={120} fill={T2} stroke={PAPER} strokeWidth={4} />
      <g transform="translate(460 930)">
        <rect x={-100} y={-130} width={200} height={260} fill={INK} stroke={PAPER} strokeWidth={5} />
        <Bust x={0} y={0} s={0.42} hair="babuji" glasses moustache t={t} id="nphoto" cloth={T2} blink={false} />
      </g>
      <PindThali x={460} y={1100} s={0.6} />
      <Diya x={560} y={1090} s={0.55} t={t} id="night" />
      <Smoke x={420} y={1080} t={t} h={260 + head * 60} op={1 - head * 0.5} />
      {head > 0 && (
        <g transform={`translate(440 ${720 - head * 30})`} opacity={head * 0.95}>
          {Array.from({ length: 9 }).map((_, i) => {
            const r = 70 + i * 4, w = noise2D(`hs${i}`, t * 0.8, 0) * 10;
            return <ellipse key={i} cx={w * 0.3} cy={0} rx={r * 0.78 + w} ry={r} fill="none" stroke={PAPER} strokeWidth={1.6} opacity={0.75 - i * 0.06} />;
          })}
          {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 28} cy={-6} rx={18} ry={24} fill={INK} stroke={PAPER} strokeWidth={3} />)}
          <path d="M -6 18 L -10 44 L 8 44" stroke={PAPER} strokeWidth={3} fill="none" />
          <path d="M -24 66 C -8 72 8 72 24 66" stroke={PAPER} strokeWidth={3} fill="none" />
        </g>
      )}
      <BackOf x={130} y={1610} s={1.05} veil />
      <BackOf x={360} y={1640} s={1.15} />
      <BackOf x={580} y={1620} s={1.05} veil />
      <BackOf x={740} y={1690} s={0.85} small />
      <BackOf x={930} y={1630} s={1.05} veil />
    </g>
  );
};

// The diya at his head, close; it gutters and dies. p 0..1.
export const DiyaOut: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const f = p < 0.3 ? 1 - Math.abs(Math.sin(t * 30)) * 0.35 * (p / 0.3) : Math.max(0, 1 - (p - 0.3) / 0.25);
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      <LampRings x={760} y={1060} n={14} op={f} />
      <Diya x={460} y={1300} s={3.0} t={t} id="out" flame={f} />
      {f < 0.05 && <Smoke x={760} y={1250} t={t} h={520} op={0.9} />}
      <rect width={1080} height={1920} fill={INK} opacity={(1 - f) * 0.55} />
    </g>
  );
};

// The corridor at night: his khadaun walking by themselves, leaving wet mud.
export const KhadaunNight: React.FC<{ t: number; start: number }> = ({ t, start }) => {
  const phase = (t - start) * 0.8;
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      <PlasterWall x={0} y={200} w={1080} h={1260} seed="kn" tone={INK} />
      <Arch x={700} y={260} w={340} h={1200} fill={T3} id="kn">
        <circle cx={880} cy={560} r={56} fill={PAPER} stroke={INK} strokeWidth={4} />
        <Tulsi x={870} y={1440} s={0.7} t={t} />
      </Arch>
      <path d="M 1040 1460 L 760 1460 L 200 1920 L 1080 1920 Z" fill={T3} opacity={0.5} />
      <rect x={0} y={1460} width={1080} height={460} fill={T1} />
      <line x1={0} y1={1460} x2={1080} y2={1460} stroke={PAPER} strokeWidth={5} />
      {Array.from({ length: Math.max(0, Math.floor(phase * 2)) }).map((_, i) => <ellipse key={i} cx={60 + i * 128} cy={1790} rx={70} ry={18} fill={INK} stroke={PAPER} strokeWidth={2.5} opacity={0.85} />)}
      <Khadaun x={60} y={1780} s={2.1} t={t} phase={phase} mud={0.8} stride={125} />
    </g>
  );
};

// Kamla at the covered mirror. Phases (seconds from start): cloth slips, she sees herself, she steps back
// but her reflection stays, it smiles, it speaks in his voice; then hands from inside slam the glass.
export const MirrorScene: React.FC<{ t: number; start: number; slam: number }> = ({ t, start, slam }) => {
  const r = t - start;
  const slip = ease(prog(r, 1.4, 3.0));
  const back = ease(prog(r, 3.6, 5.0));
  const smile = r > 5.6;
  const push = ease(prog(r, 6.0, slam - start)) * 0.14;
  const hands = t >= slam ? ease(prog(t, slam, slam + 0.08)) : 0;
  const tremble = jitter('km', t, 3);
  return (
    <g transform={`translate(540 860) scale(${1 + push}) translate(-540 -860)`}>
      <rect width={1080} height={1920} fill={INK} />
      <PlasterWall x={0} y={0} w={1080} h={1520} seed="mir" />
      <Niche x={940} y={760} s={0.7} t={t} id="mir" lit={false} />
      <WallMirror x={540} y={820} w={520} h={720} slip={slip} crack={hands} id="kam">
        <g transform={`translate(0 ${-20 + (smile ? 0 : tremble * 0.3)})`}>
          <Bust x={0} y={60} s={1.0} hair="open" earrings bindi mood={smile ? 'smile' : 'scared'} look={0} t={t} id="kref" cloth={T2} blink={false} />
          {r > 6.6 && [-1, 1].map((sd) => <circle key={sd} cx={sd * 40} cy={52} r={7} fill={RED} />)}
        </g>
        {hands > 0 && <><FlatHand x={-130} y={10} s={1.1} rot={-12} op={hands} /><FlatHand x={130} y={0} s={1.1} rot={10} op={hands} /></>}
      </WallMirror>
      <rect x={0} y={1520} width={1080} height={400} fill={T2} />
      <line x1={0} y1={1520} x2={1080} y2={1520} stroke={PAPER} strokeWidth={5} />
      <g transform={`translate(${430 - back * 520 + tremble} ${1560 + back * 280}) scale(${1.5 - back * 0.2})`} opacity={1 - back * 0.9}>
        <BackOf x={0} y={0} s={1} open />
      </g>
    </g>
  );
};

// ---------- 2:21 Morning ----------

export const KhadaunTulsi: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(540 1500) scale(${1 + push * 0.15}) translate(-540 -1500)`}>
    <rect width={1080} height={1920} fill={PAPER} />
    {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={0} y1={60 + i * 30} x2={1080} y2={60 + i * 30} stroke={INK} strokeWidth={Math.max(0.6, 3.4 - i * 0.18)} />)}
    <rect x={0} y={1300} width={1080} height={620} fill={T3} />
    <line x1={0} y1={1300} x2={1080} y2={1300} stroke={INK} strokeWidth={5} />
    <Tulsi x={540} y={1330} s={1.5} t={t} />
    <Khadaun x={700} y={1740} s={2.3} t={t} phase={0} stand mud={1} />
    {[[300, 1700], [380, 1760], [760, 1750]].map(([mx, my], i) => <ellipse key={i} cx={mx} cy={my} rx={46} ry={12} fill={INK} stroke={PAPER} strokeWidth={2} />)}
  </g>
);

export const EasyChair: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={20} cy={210} rx={230} ry={24} fill={INK} opacity={0.5} />
    {[[-150, -320, -50, 200], [110, -40, 140, 200], [-50, 60, 120, -10]].map(([x1, y1, x2, y2], i) => (
      <g key={i}><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={22} strokeLinecap="round" /><line x1={x1} y1={y1} x2={x2} y2={y2} stroke={T2} strokeWidth={14} strokeLinecap="round" /></g>
    ))}
    <path d="M -150 -320 C -126 -120 -40 50 120 -10" stroke={INK} strokeWidth={70} fill="none" />
    <path d="M -150 -320 C -126 -120 -40 50 120 -10" stroke={T3} strokeWidth={60} fill="none" />
    <path d="M -110 -100 L 200 -90" stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <path d="M -110 -100 L 200 -90" stroke={PAPER} strokeWidth={18} strokeLinecap="round" />
    <g transform="translate(120 -112)">
      <rect x={-34} y={-12} width={28} height={18} rx={5} fill="none" stroke={INK} strokeWidth={3.5} />
      <rect x={4} y={-12} width={28} height={18} rx={5} fill="none" stroke={INK} strokeWidth={3.5} />
      <path d="M -6 -4 L 4 -4" stroke={INK} strokeWidth={3} />
    </g>
  </g>
);

export const AmmaWatering: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -60 0 C -70 -120 -60 -240 -30 -300 L 40 -300 C 60 -240 66 -120 60 0 Z" fill={T3} stroke={INK} strokeWidth={4} />
    <path d="M -36 -300 C -40 -360 30 -372 40 -320 C 46 -300 50 -260 50 -220 C 30 -250 10 -290 -36 -300 Z" fill={T3} stroke={INK} strokeWidth={4} />
    <ellipse cx={-14} cy={-326} rx={22} ry={26} fill={PAPER} stroke={INK} strokeWidth={3} />
    <path d="M -10 -260 L -70 -236" stroke={INK} strokeWidth={16} strokeLinecap="round" />
    <path d="M -10 -260 L -70 -236" stroke={PAPER} strokeWidth={10} strokeLinecap="round" />
    <path d="M -96 -250 C -100 -230 -84 -214 -66 -222 C -60 -240 -70 -256 -84 -258 Z" fill={T2} stroke={PAPER} strokeWidth={3} />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={-104 - Math.sin(t * 8 + i) * 2} cy={-226 + i * 18 + ((t * 120) % 18)} r={3} fill={PAPER} />)}
    {[-30, 20].map((fx) => <ellipse key={fx} cx={fx} cy={-4} rx={22} ry={8} fill={INK} stroke={PAPER} strokeWidth={1.5} />)}
  </g>
);

export const Courtyard: React.FC<{ t: number; row: boolean }> = ({ t, row }) => (
  <g>
    <rect width={1080} height={1920} fill={PAPER} />
    {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={0} y1={60 + i * 34} x2={1080} y2={60 + i * 34} stroke={INK} strokeWidth={Math.max(0.6, 3.4 - i * 0.2)} />)}
    <rect x={0} y={520} width={1080} height={640} fill={T3} />
    {[200, 540, 880].map((ax) => (
      <g key={ax}>
        <path d={`M ${ax - 110} 1160 L ${ax - 110} 800 C ${ax - 110} 700 ${ax + 110} 700 ${ax + 110} 800 L ${ax + 110} 1160 Z`} fill={INK} stroke={INK} strokeWidth={6} />
        <path d={`M ${ax - 126} 1160 L ${ax - 126} 796 C ${ax - 126} 684 ${ax + 126} 684 ${ax + 126} 796 L ${ax + 126} 1160`} stroke={INK} strokeWidth={4} fill="none" />
      </g>
    ))}
    <rect x={0} y={1160} width={1080} height={760} fill={T3} />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={540 + (i - 3.5) * 120} y1={1160} x2={540 + (i - 3.5) * 420} y2={1920} stroke={INK} strokeWidth={3} />)}
    <line x1={0} y1={1160} x2={1080} y2={1160} stroke={INK} strokeWidth={5} />
    <Tulsi x={540} y={1250} s={0.9} t={t} />
    <AmmaWatering x={700} y={1250} s={0.75} t={t} />
    {!row && <EasyChair x={800} y={1500} s={1.1} />}
    {!row && <Bust x={250} y={1560} s={1.15} hair="plaits" child look={0.95} t={t} id="chinuM" cloth={T3} />}
    {row && [1, 2, 3].map((n, i) => <SuspectFace key={n} n={n} x={190 + i * 350} y={1700} s={0.72} t={t} look={[0.6, -0.8, 0.9][i]} id={`row${n}`} />)}
  </g>
);

export const ChinuSmile: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(540 1000) scale(${1 + push * 0.15}) translate(-540 -1000)`}>
    <rect width={1080} height={1920} fill={T3} />
    <Bust x={540} y={1000} s={2.4} hair="plaits" child mood="smile" look={0} t={t} id="chinuS" cloth={T3} blink={false} />
  </g>
);

// Amma's bare feet at the tulsi, wet earth on them, water dripping from her lota.
export const AmmaFeet: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={PAPER} />
    <rect x={0} y={1300} width={1080} height={620} fill={T3} />
    <line x1={0} y1={1300} x2={1080} y2={1300} stroke={INK} strokeWidth={5} />
    <path d="M 760 1320 L 1040 1320 L 1010 600 L 790 600 Z" fill={PAPER} stroke={INK} strokeWidth={5} />
    <path d="M 900 1320 L 1040 1320 L 1010 600 L 880 600 Z" fill={T3} />
    <path d="M 140 300 L 700 300 L 680 1140 L 160 1140 Z" fill={T3} stroke={INK} strokeWidth={5} />
    {[220, 360, 500, 620].map((fx) => <path key={fx} d={`M ${fx} 320 C ${fx + 20} 600 ${fx - 10} 900 ${fx + 10} 1130`} stroke={INK} strokeWidth={4} fill="none" />)}
    <OldFeet x={460} y={1760} s={1.3} t={t} mud={1} female puddle={0.6} />
    {Array.from({ length: 8 }).map((_, i) => <circle key={i} cx={760 + Math.sin(i) * 6} cy={((t * 400 + i * 120) % 900) + 400} r={5} fill={INK} stroke={PAPER} strokeWidth={1.5} />)}
  </g>
);

// ---------- 2:42 The end card ----------

export const EndCards: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    {[1, 2, 3, 4, 5].map((n, i) => {
      const x = 40 + i * 202, y = 860;
      const isAmma = n === 5;
      return (
        <g key={n}>
          <rect x={x} y={y} width={190} height={260} fill={T1} stroke={isAmma ? RED : PAPER} strokeWidth={4} />
          <defs><clipPath id={`ec${n}`}><rect x={x + 4} y={y + 4} width={182} height={252} /></clipPath></defs>
          <g clipPath={`url(#ec${n})`}><SuspectFace n={n} x={x + 95} y={y + 130} s={0.43} t={t} id={`end${n}`} /></g>
          <circle cx={x + 95} cy={y + 300} r={30} fill={INK} stroke={isAmma ? RED : PAPER} strokeWidth={4} />
          <text x={x + 95} y={y + 315} textAnchor="middle" fontFamily="Rozha" fontSize={40} fill={isAmma ? RED : PAPER}>{isAmma ? '?' : n}</text>
        </g>
      );
    })}
  </g>
);

export const Black: React.FC = () => <rect width={1080} height={1920} fill={INK} />;
export { ScareFace };
