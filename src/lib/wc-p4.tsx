// तेरह दिन, Part 4 ("वसीयत का सच", the user's script, days 8-10) scenes in काठ-छाप. Each fills 1080x1920.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { random } from 'remotion';
import { Arch, Bust, Diya, FlatHand, INK, Khadaun, Niche, PAPER, PlasterWall, RED, SteelGlass, T1, T2, T3, WallMirror } from './wc';
import { BackOf, EasyChair, Floor, LampRings, SuspectFace } from './wc-p1';
import { PillStrip } from './wc-p2';
import { Chaura, ChildShadow, Footprint, OldHand, Scratched } from './wc-p3';
import { FONT } from './fonts';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (p: number) => p * p * (3 - 2 * p);
const jitter = (k: string, t: number, a: number) => noise2D(k, t * 25, 0) * a;

// ---------- 0:00 Cold open: the will ----------

const KATIL_ROWS = 6;
// Babuji's locked room at midnight: the will on his desk, and a pen writing by itself — not a signature,
// "क़ातिल" over and over, wilder each line. write 0..1 = how much is written; print = a small wet hand
// pressed on the paper.
export const WillDesk: React.FC<{ t: number; write: number; print?: number; push?: number }> = ({ t, write, print = 0, push = 0 }) => {
  const row = Math.min(KATIL_ROWS - 1, Math.floor(write * KATIL_ROWS)), frac = clamp01(write * KATIL_ROWS - row);
  const writing = write > 0 && write < 1;
  const px = 230 + 620 * frac + jitter('pnx', t, writing ? 10 : 0), py = 1000 + row * 76 - 18 + jitter('pny', t, writing ? 8 : 0);
  return (
    <g transform={`translate(540 1060) scale(${1 + push * 0.4}) translate(-540 -1060)`}>
      <rect width={1080} height={1920} fill={INK} />
      <PlasterWall x={0} y={0} w={1080} h={400} seed="wd" tone={INK} />
      <rect x={680} y={70} width={260} height={250} fill={T3} stroke={PAPER} strokeWidth={6} />
      {[745, 810, 875].map((bx) => <rect key={bx} x={bx - 7} y={70} width={14} height={250} fill={INK} />)}
      <rect x={0} y={400} width={1080} height={1520} fill={T1} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M 0 ${440 + i * 130} C 300 ${420 + i * 130} 700 ${470 + i * 130} 1080 ${440 + i * 130}`} stroke={PAPER} strokeWidth={2} fill="none" opacity={0.3} />)}
      <path d="M 600 320 L 1080 1500 L 1080 400 Z" fill={PAPER} opacity={0.08} />
      <g transform="rotate(-3 540 1000)">
        <rect x={180} y={470} width={720} height={1060} fill={PAPER} stroke={INK} strokeWidth={4} />
        <rect x={198} y={488} width={684} height={1024} fill="none" stroke={INK} strokeWidth={1.5} />
        <text x={540} y={590} textAnchor="middle" fontFamily={FONT.memory} fontSize={58} fill={INK}>मेरी आख़िरी वसीयत</text>
        <line x1={290} y1={622} x2={790} y2={622} stroke={INK} strokeWidth={3} />
        {Array.from({ length: 6 }).map((_, i) => {
          const n = 14, y = 690 + i * 42;
          return <path key={i} d={`M ${240} ${y} ${Array.from({ length: n }).map((__, k) => `L ${240 + (k + 1) * (560 / n) * (i === 5 ? 0.6 : 1)} ${y + (random(`wl${i}${k}`) - 0.5) * 8}`).join(' ')}`} stroke={INK} strokeWidth={2} fill="none" opacity={0.55} />;
        })}
        {Array.from({ length: KATIL_ROWS }).map((_, i) => {
          const f = clamp01(write * KATIL_ROWS - i);
          if (f <= 0) return null;
          const y = 1000 + i * 76;
          return (
            <g key={i}>
              <defs><clipPath id={`wd${i}`}><rect x={200} y={y - 70} width={40 + 640 * f} height={100} /></clipPath></defs>
              <text x={230} y={y} fontFamily={FONT.hand} fontSize={46 + i * 3} fill={INK} clipPath={`url(#wd${i})`} transform={`rotate(${(i % 2 ? -1.6 : 1.4) * (1 + i * 0.4)} 540 ${y})`}>क़ातिल… क़ातिल… क़ातिल…</text>
            </g>
          );
        })}
        <text x={240} y={1470} fontFamily={FONT.memory} fontSize={34} fill={INK}>हस्ताक्षर:</text>
        <line x1={400} y1={1474} x2={720} y2={1474} stroke={INK} strokeWidth={2} strokeDasharray="8 6" />
        {print > 0 && (
          <g opacity={ease(print)}>
            <FlatHand x={690} y={1310} s={0.62} rot={14} />
            {[0, 1, 2].map((k) => <path key={k} d={`M ${660 + k * 30} ${1388 + k * 4} c -5 ${14 + ((t * 20 + k * 7) % 20)} 5 ${14 + ((t * 20 + k * 7) % 20)} 0 0`} stroke={INK} strokeWidth={5} strokeLinecap="round" fill="none" />)}
          </g>
        )}
      </g>
      {/* The pen, moving by itself. */}
      {write > 0 && (
        <g transform={`translate(${px} ${py}) rotate(38)`}>
          <path d="M 0 0 L -8 -40 L 8 -40 Z" fill={T3} stroke={INK} strokeWidth={3} />
          <rect x={-11} y={-330} width={22} height={292} rx={10} fill={INK} stroke={PAPER} strokeWidth={3} />
          {[-120, -230].map((ry) => <rect key={ry} x={-12} y={ry} width={24} height={12} fill={PAPER} stroke={INK} strokeWidth={2} />)}
          <path d="M -4 -320 L -4 -200" stroke={PAPER} strokeWidth={2} />
        </g>
      )}
    </g>
  );
};

// ---------- 0:15 Day 8: Ramesh's lie ----------

// Babuji's steel almirah, Ramesh (his back to us) pulling its doors open. open 0..1.
export const Almirah: React.FC<{ t: number; open: number }> = ({ t, open }) => {
  const o = ease(open);
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      <PlasterWall x={0} y={0} w={1080} h={1500} seed="al" />
      <LampRings x={160} y={500} n={10} op={0.35} />
      <Floor y={1500} tone={T1} />
      <rect x={300} y={300} width={480} height={1200} fill={INK} stroke={PAPER} strokeWidth={5} />
      {[620, 880, 1140].map((sy) => <rect key={sy} x={310} y={sy} width={460} height={16} fill={T2} stroke={PAPER} strokeWidth={2} />)}
      {[[340, 560, 120, 'f'], [500, 560, 90, 'b'], [620, 580, 120, 'f'], [340, 820, 200, 'p'], [580, 830, 150, 'f'], [360, 1080, 150, 'b'], [560, 1060, 170, 'p']].map(([bx, by, bw, k], i) => (
        <rect key={i} x={bx as number} y={(by as number) - 60} width={bw as number} height={60} fill={k === 'p' ? PAPER : k === 'b' ? T3 : T2} stroke={k === 'p' ? INK : PAPER} strokeWidth={3} />
      ))}
      {[0, 1].map((sd) => {
        const w = 240 * (1 - o * 0.82), x = sd ? 780 - w : 300, skew = (sd ? 1 : -1) * o * 14;
        return (
          <g key={sd} transform={`translate(${sd ? 780 : 300} 300) skewY(${skew}) translate(${sd ? -780 : -300} -300)`}>
            <rect x={x} y={300} width={w} height={1200} fill={T3} stroke={INK} strokeWidth={5} />
            <rect x={x + w * 0.12} y={360} width={w * 0.76} height={1080} fill="none" stroke={INK} strokeWidth={2} />
            <rect x={sd ? x + 10 : x + w - 30} y={860} width={20} height={90} rx={6} fill={T1} stroke={PAPER} strokeWidth={2} />
          </g>
        );
      })}
      <g transform={`translate(${jitter('alr', t, 1.5)} 0)`}><BackOf x={560} y={1640} s={1.25} /></g>
    </g>
  );
};

// Inside: the loan papers, the unfinished sale deed, and a second key. glint 0..1 makes the key catch the light.
export const AlmirahClose: React.FC<{ t: number; glint: number; push: number }> = ({ t, glint, push }) => (
  <g transform={`translate(540 1100) scale(${1 + push * 0.2}) translate(-540 -1100)`}>
    <rect width={1080} height={1920} fill={T1} />
    <rect x={60} y={420} width={960} height={1260} fill={INK} stroke={PAPER} strokeWidth={6} />
    <rect x={60} y={1500} width={960} height={26} fill={T2} stroke={PAPER} strokeWidth={3} />
    <g transform="rotate(-4 400 900)">
      <rect x={130} y={560} width={560} height={420} fill={PAPER} stroke={INK} strokeWidth={4} />
      <text x={410} y={640} textAnchor="middle" fontFamily={FONT.memory} fontSize={40} fill={INK}>क़र्ज़ वसूली नोटिस</text>
      <text x={410} y={720} textAnchor="middle" fontFamily={FONT.memory} fontSize={52} fill={INK}>₹ 12,00,000</text>
      {[780, 830, 880].map((ly) => <line key={ly} x1={180} y1={ly} x2={640} y2={ly} stroke={INK} strokeWidth={2} strokeDasharray="20 8" />)}
    </g>
    <g transform="rotate(5 640 1200)">
      <rect x={360} y={960} width={600} height={480} fill={PAPER} stroke={INK} strokeWidth={4} />
      <text x={660} y={1040} textAnchor="middle" fontFamily={FONT.memory} fontSize={42} fill={INK}>मकान विक्रय अनुबंध</text>
      {[1100, 1150, 1200, 1250].map((ly) => <line key={ly} x1={410} y1={ly} x2={910} y2={ly} stroke={INK} strokeWidth={2} strokeDasharray="24 8" />)}
      <text x={420} y={1380} fontFamily={FONT.memory} fontSize={32} fill={INK}>विक्रेता: ________</text>
      <text x={700} y={1380} fontFamily={FONT.hand} fontSize={34} fill={INK}>रमेश</text>
      <path d="M 400 1300 L 920 1300" stroke={INK} strokeWidth={3} />
    </g>
    {/* The second key, on a ring. */}
    <g transform={`translate(250 1250) rotate(${-20 + Math.sin(t * 2) * 3})`}>
      <circle cx={0} cy={-100} r={34} fill="none" stroke={PAPER} strokeWidth={8} />
      <circle cx={0} cy={-30} r={40} fill={T3} stroke={INK} strokeWidth={4} />
      <circle cx={0} cy={-30} r={14} fill={INK} />
      <rect x={-9} y={8} width={18} height={180} fill={T3} stroke={INK} strokeWidth={3} />
      <path d="M 9 140 L 40 140 L 40 160 L 24 160 L 24 176 L 9 176" fill={T3} stroke={INK} strokeWidth={3} />
      {glint > 0 && <g opacity={glint}>{[0, 45, 90, 135].map((a) => <line key={a} x1={-60} y1={0} x2={60} y2={0} transform={`translate(10 -40) rotate(${a + t * 40})`} stroke={PAPER} strokeWidth={5} />)}</g>}
    </g>
  </g>
);

// ---------- 0:43 That night (Ramesh's memory) ----------

// Ramesh at Babuji's door at night, the door bolted from inside; a strip of lamplight under it.
// knock shakes the door; flee sends him off.
export const RameshDoor: React.FC<{ t: number; knock: number; flee?: number }> = ({ t, knock, flee = 0 }) => (
  <g transform={`translate(${jitter('rd', t, knock * 10)} 0)`}>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1560} seed="rd" tone={INK} />
    <Arch x={250} y={220} w={620} h={1340} fill={INK} id="rd">
      <rect x={280} y={440} width={280} height={1120} fill={T2} stroke={PAPER} strokeWidth={5} />
      <rect x={560} y={440} width={280} height={1120} fill={T2} stroke={PAPER} strokeWidth={5} />
      {[0, 1].map((r) => [300, 580].map((dx) => <rect key={`${r}${dx}`} x={dx} y={480 + r * 530} width={240} height={470} fill="none" stroke={PAPER} strokeWidth={3} />))}
    </Arch>
    <rect x={280} y={1548} width={560} height={12} fill={PAPER} />
    <path d="M 280 1560 L 840 1560 L 980 1920 L 140 1920 Z" fill={PAPER} opacity={0.12} />
    {knock > 0 && [0, 1, 2].map((k) => <path key={k} d={`M ${250 - k * 30} ${900 - k * 40} l -40 -20 M ${870 + k * 30} ${900 - k * 40} l 40 -20`} stroke={PAPER} strokeWidth={5} opacity={knock * (1 - k * 0.3)} />)}
    <Floor y={1560} tone={INK} />
    <g transform={`translate(${-ease(flee) * 520} 0)`} opacity={1 - ease(flee) * 0.8}>
      <Bust x={250} y={1480} s={1.0} hair="short" moustache mood="scared" look={0.8} t={t} id="rdR" cloth={T1} />
    </g>
  </g>
);

// Close on the foot of the bolted door: the lamplight under it; two small feet standing in that light
// (feet); then small wet footprints walking out from under it toward us (prints 0..1).
export const DoorGap: React.FC<{ t: number; feet?: number; prints?: number }> = ({ t, feet = 0, prints = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <rect x={0} y={0} width={540} height={1280} fill={T2} stroke={PAPER} strokeWidth={5} />
    <rect x={540} y={0} width={540} height={1280} fill={T2} stroke={PAPER} strokeWidth={5} />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={60 + i * 135} y1={0} x2={60 + i * 135} y2={1280} stroke={INK} strokeWidth={4} />)}
    <rect x={0} y={1280} width={1080} height={34} fill={PAPER} />
    {feet > 0 && [-1, 1].map((sd) => <path key={sd} d={`M ${540 + sd * 60 - 34} 1314 L ${540 + sd * 60 - 30} 1290 C ${540 + sd * 60 - 20} 1282 ${540 + sd * 60 + 20} 1282 ${540 + sd * 60 + 30} 1290 L ${540 + sd * 60 + 34} 1314 Z`} fill={INK} opacity={feet} />)}
    <path d="M 0 1314 L 1080 1314 L 1080 1920 L 0 1920 Z" fill={T1} />
    <path d="M 120 1314 L 960 1314 L 1080 1600 L 0 1600 Z" fill={PAPER} opacity={0.14} />
    {[[500, 1400, true], [580, 1500, false], [490, 1610, true], [590, 1730, false], [500, 1860, true]].map(([fx, fy, l], i) => (
      <g key={i} opacity={clamp01(prints * 5 - i)}>
        <Footprint x={fx as number} y={fy as number} s={1.25 + i * 0.12} rot={180} left={l as boolean} fill={INK} />
        <ellipse cx={(fx as number) + 6} cy={(fy as number) + 4} rx={30 + i * 3} ry={10} fill="none" stroke={PAPER} strokeWidth={2} opacity={0.5} />
      </g>
    ))}
  </g>
);

// ---------- 1:05 Day 9: Sunita's other truth ----------

// Sunita alone in the kitchen in the morning; the empty strip of sleeping pills on the counter.
export const KitchenSunita: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(540 1200) scale(${1 + push * 0.15}) translate(-540 -1200)`}>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1400} seed="ks" />
    <LampRings x={900} y={360} n={11} op={0.4} />
    {[420, 620].map((sy) => (
      <g key={sy}>
        <rect x={60} y={sy} width={420} height={18} fill={PAPER} stroke={INK} strokeWidth={3} />
        {[110, 210, 310, 410].map((px, i) => i % 2 ? <SteelGlass key={px} x={px} y={sy} s={0.5} level={0} /> : <ellipse key={px} cx={px} cy={sy - 50} rx={44} ry={48} fill={T3} stroke={INK} strokeWidth={3} />)}
      </g>
    ))}
    <Bust x={600} y={1150} s={1.2} hair="sari" sindoor bindi mood="guilty" look={-0.3} lookY={0.8} t={t} id="ksS" cloth={T2} />
    <rect x={0} y={1500} width={1080} height={420} fill={T2} stroke={PAPER} strokeWidth={5} />
    <line x1={0} y1={1530} x2={1080} y2={1530} stroke={PAPER} strokeWidth={2} />
    <PillStrip x={560} y={1690} s={1.15} rot={-6} empty={10} torn />
  </g>
);

// A face filling the frame, tears running (Sunita confessing; Amma at the tulsi).
export const FaceTears: React.FC<{ t: number; n: number; tears: number; mood: 'scared' | 'guilty' | 'worried' | 'blank'; push?: number; night?: boolean }> = ({ t, n, tears, mood, push = 0, night = false }) => (
  <g transform={`translate(540 1000) scale(${1 + push * 0.12}) translate(-540 -1000)`}>
    <rect width={1080} height={1920} fill={night ? INK : T1} />
    {night && <LampRings x={900} y={120} n={14} op={0.35} />}
    <SuspectFace n={n} x={540} y={980} s={2.2} t={t} mood={mood} look={0} lookY={0.3} id={`ft${n}`} />
    {tears > 0 && [-1, 1].map((sd) => (
      <g key={sd}>
        <path d={`M ${540 + sd * 84} 992 C ${540 + sd * 92} 1040 ${540 + sd * 100} 1080 ${540 + sd * 98} ${992 + tears * 200}`} stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d={`M ${540 + sd * 84} 992 C ${540 + sd * 92} 1040 ${540 + sd * 100} 1080 ${540 + sd * 98} ${992 + tears * 200}`} stroke={PAPER} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </g>
);

// That night (Sunita's memory): Babuji sitting up in bed, eyes wide open, his old hands shaking on the quilt.
export const BabujiBed: React.FC<{ t: number; push: number; mood?: 'scared' | 'worried' }> = ({ t, push, mood = 'scared' }) => (
  <g transform={`translate(540 1050) scale(${1 + push * 0.45}) translate(-540 -1050)`}>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1300} seed="bb" tone={INK} />
    <LampRings x={900} y={1180} n={13} op={0.5} />
    <path d="M 160 1300 L 160 700 C 160 600 920 600 920 700 L 920 1300 Z" fill={T2} stroke={PAPER} strokeWidth={6} />
    <path d="M 220 1300 L 220 740 C 220 670 860 670 860 740 L 860 1300" fill="none" stroke={PAPER} strokeWidth={3} strokeDasharray="12 8" />
    <rect x={290} y={800} width={500} height={420} rx={110} fill={PAPER} stroke={INK} strokeWidth={4} />
    <path d="M 320 840 C 420 800 660 800 760 840" stroke={INK} strokeWidth={2} fill="none" />
    <Bust x={540} y={980} s={1.25} hair="babuji" moustache glasses mood={mood} look={0} t={t} id="bbB" cloth={PAPER} blink={false} />
    <path d="M 60 1360 C 300 1300 780 1300 1020 1360 L 1060 1920 L 20 1920 Z" fill={T3} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${100 + i * 160} 1380 C ${130 + i * 160} 1600 ${90 + i * 160} 1760 ${120 + i * 160} 1920`} stroke={INK} strokeWidth={3} fill="none" />)}
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${jitter(`bh${sd}`, t, 7)} ${jitter(`bv${sd}`, t, 5)})`}><OldHand x={540 + sd * 170} y={1480} s={0.95} flip={sd < 0} /></g>)}
    <Diya x={800} y={1300} s={0.7} t={t} id="bbD" />
  </g>
);

// ---------- 1:32 Behind the mirror ----------

// In the reflection: Babuji on his bed. raise 0..1 lifts his head from his chest; smile; eyes red.
const MirrorBabuji: React.FC<{ t: number; raise: number; smile?: boolean; s: number; x: number; y: number }> = ({ t, raise, smile = false, s, x, y }) => (
  <g>
    <path d={`M ${x - 340 * s} ${y + 300 * s} L ${x - 340 * s} ${y - 160 * s} C ${x - 340 * s} ${y - 260 * s} ${x + 340 * s} ${y - 260 * s} ${x + 340 * s} ${y - 160 * s} L ${x + 340 * s} ${y + 300 * s} Z`} fill={T2} stroke={PAPER} strokeWidth={4} />
    <g transform={`translate(0 ${(1 - ease(raise)) * 70 * s})`}>
      <Bust x={x} y={y} s={s} hair="babuji" moustache glasses mood={smile ? 'smile' : 'blank'} look={0} lookY={1 - ease(raise)} t={t} id={`mb${Math.round(x)}`} cloth={PAPER} blink={false} />
      {smile && [-1, 1].map((sd) => <circle key={sd} cx={x + sd * 40 * s} cy={y - 8 * s} r={6 * s} fill={RED} />)}
    </g>
    <path d={`M ${x - 360 * s} ${y + 330 * s} C ${x - 100 * s} ${y + 280 * s} ${x + 100 * s} ${y + 280 * s} ${x + 360 * s} ${y + 330 * s} L ${x + 380 * s} ${y + 600 * s} L ${x - 380 * s} ${y + 600 * s} Z`} fill={T3} stroke={INK} strokeWidth={4} />
  </g>
);

// Babuji's room by day: the old covered mirror on the wall, his bed beside it — empty. Sunita (her back)
// lifts the cloth (slip); in the glass (show) the bed is not empty.
export const MirrorRoom: React.FC<{ t: number; slip: number; show: number; push?: number }> = ({ t, slip, show, push = 0 }) => (
  <g transform={`translate(380 900) scale(${1 + push * 0.25}) translate(-380 -900)`}>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1500} seed="mr" />
    <WallMirror x={360} y={820} w={440} h={620} slip={ease(slip)} id="mr4">
      <rect x={-220} y={-310} width={440} height={620} fill={T1} />
      <g opacity={show}><MirrorBabuji t={t} raise={0} s={0.42} x={60} y={60} /></g>
    </WallMirror>
    <g>
      <path d="M 700 1500 L 700 1060 C 700 1000 1060 1000 1060 1060 L 1060 1500 Z" fill={T2} stroke={PAPER} strokeWidth={4} />
      <path d="M 660 1300 L 1080 1300 L 1080 1520 L 660 1520 Z" fill={T3} stroke={INK} strokeWidth={4} />
      <ellipse cx={880} cy={1270} rx={120} ry={30} fill={PAPER} stroke={INK} strokeWidth={3} />
    </g>
    <Floor y={1500} tone={T1} />
    <BackOf x={300} y={1760} s={1.05} veil />
  </g>
);

// The real bed, close: empty, a dent in the pillow.
export const EmptyBed: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1100} seed="eb4" />
    <path d="M 100 1200 L 100 640 C 100 540 980 540 980 640 L 980 1200 Z" fill={T2} stroke={PAPER} strokeWidth={6} />
    <ellipse cx={540} cy={1060} rx={330} ry={100} fill={PAPER} stroke={INK} strokeWidth={4} />
    <ellipse cx={540} cy={1060} rx={150} ry={40} fill={T3} />
    <path d="M 40 1160 C 300 1100 780 1100 1040 1160 L 1080 1920 L 0 1920 Z" fill={T3} stroke={INK} strokeWidth={5} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${80 + i * 170} 1180 C ${110 + i * 170} 1450 ${70 + i * 170} 1700 ${100 + i * 170} 1920`} stroke={INK} strokeWidth={3} fill="none" />)}
    <path d={`M 0 ${1700 + Math.sin(t) * 3} L 1080 1700`} stroke={PAPER} strokeWidth={1} opacity={0.1} />
  </g>
);

// The mirror filling the frame: Babuji in the glass, lifting his head, smiling.
export const MirrorClose: React.FC<{ t: number; raise: number; smile?: boolean; push?: number }> = ({ t, raise, smile = false, push = 0 }) => (
  <g transform={`translate(540 940) scale(${1 + push * 0.18}) translate(-540 -940)`}>
    <rect width={1080} height={1920} fill={INK} />
    <WallMirror x={540} y={960} w={860} h={1340} slip={1} id="mc4">
      <rect x={-430} y={-670} width={860} height={1340} fill={T1} />
      <MirrorBabuji t={t} raise={raise} smile={smile} s={1.15} x={0} y={60} />
    </WallMirror>
  </g>
);

// ⚡ In the glass: the girl with her scratched-out face bursts in beside his head and screams in his ear;
// the glass cracks from where she hits it.
export const MirrorScare: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const e = ease(clamp01(p * 2.5)), open = ease(clamp01(p * 1.6));
  const mw = 60 + open * 110, mh = 90 + open * 330;
  const side = (sd: number) => Array.from({ length: 18 }).map((_, i) => {
    const u = (i + 1) / 19, w = Math.pow(Math.sin(u * Math.PI), 0.7) * mw;
    return `${sd * w * (0.88 + random(`mm${sd}${i}`) * 0.24)} ${20 + u * mh}`;
  });
  return (
    <g transform={`translate(${jitter('msx', t, 9)} ${jitter('msy', t, 9)})`}>
      <rect width={1080} height={1920} fill={T1} />
      <g transform="translate(330 1000) scale(2.0)">
        <Bust x={0} y={0} s={1} hair="babuji" moustache glasses mood="smile" look={0.6} t={t} id="msB" cloth={PAPER} blink={false} />
        {[-1, 1].map((sd) => <circle key={sd} cx={sd * 40 + 5} cy={-8} r={6} fill={RED} />)}
      </g>
      <g transform={`translate(${1250 - e * 450} 860) rotate(${-12 + e * 4})`}>
        {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 150} -260 C ${sd * 210} -60 ${sd * 220} 200 ${sd * 190} 700`} stroke={INK} strokeWidth={70} strokeLinecap="round" fill="none" />)}
        <Scratched rx={190} ry={240} n={30} w={6} seed="ms" />
        {[-1, 1].map((sd) => <g key={sd}><ellipse cx={sd * 70} cy={-80} rx={52} ry={34} fill={PAPER} opacity={0.6} filter="url(#wcGlow3)" /><ellipse cx={sd * 70} cy={-80} rx={40} ry={26} fill={PAPER} stroke={INK} strokeWidth={3} /></g>)}
        <path d={`M 0 20 L ${side(1).join(' L ')} L 0 ${20 + mh} L ${side(-1).reverse().join(' L ')} Z`} fill="#000" stroke={PAPER} strokeWidth={4} />
        <path d={`M 0 20 L ${side(1).join(' L ')} L 0 ${20 + mh} L ${side(-1).reverse().join(' L ')} Z`} fill="none" stroke={RED} strokeWidth={3} transform="translate(0 16) scale(0.84 0.92)" />
      </g>
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2 + 0.2, r = (140 + (i % 3) * 160) * e;
        return <path key={i} d={`M 760 760 L ${760 + Math.cos(a) * r * 0.5} ${760 + Math.sin(a) * r * 0.5} L ${760 + Math.cos(a + 0.12) * r} ${760 + Math.sin(a + 0.12) * r}`} stroke={PAPER} strokeWidth={4} fill="none" />;
      })}
    </g>
  );
};

// After: the mirror with one long crack down it, the bed in it empty again.
export const MirrorCrack: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <WallMirror x={540} y={960} w={860} h={1340} slip={1} id="mk4">
      <rect x={-430} y={-670} width={860} height={1340} fill={T1} />
      <path d="M -390 360 L -390 -100 C -390 -200 390 -200 390 -100 L 390 360 Z" fill={T2} stroke={PAPER} strokeWidth={4} />
      <path d="M -410 380 C -120 330 120 330 410 380 L 430 670 L -430 670 Z" fill={T3} stroke={INK} strokeWidth={4} />
      <path d="M 60 -670 L 30 -420 L 90 -260 L 20 -40 L 70 160 L 0 420 L 40 670" stroke={PAPER} strokeWidth={6} fill="none" />
      <path d="M 30 -420 L -60 -380 M 20 -40 L 120 0 M 70 160 L -30 220" stroke={PAPER} strokeWidth={3} fill="none" />
    </WallMirror>
    <path d={`M 0 ${1800 + Math.sin(t) * 2} L 1080 1800`} stroke={PAPER} strokeWidth={1} opacity={0.1} />
  </g>
);

// ---------- 2:04 Day 10: the will ----------

// The lawyer in the courtyard at a low desk with the papers; Ramesh, Sunita, Kamla and Amma below.
export const WillReading: React.FC<{ t: number; push: number; envelope?: boolean }> = ({ t, push, envelope = false }) => (
  <g transform={`translate(540 1100) scale(${1 + push * 0.3}) translate(-540 -1100)`}>
    <rect width={1080} height={1920} fill={PAPER} />
    {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={0} y1={60 + i * 30} x2={1080} y2={60 + i * 30} stroke={INK} strokeWidth={Math.max(0.6, 3.2 - i * 0.2)} />)}
    <rect x={0} y={480} width={1080} height={900} fill={T3} />
    {[200, 880].map((ax, i) => <Arch key={ax} x={ax - 130} y={560} w={260} h={820} fill={INK} id={`wr${i}`} />)}
    <Bust x={540} y={1000} s={1.1} hair="short" glasses mood="stern" look={0} lookY={0.5} t={t} id="wrV" cloth={INK} />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${540 + sd * 12} 1196 L ${540 + sd * 26} 1290 L ${540 + sd * 6} 1290 Z`} fill={PAPER} stroke={INK} strokeWidth={2} />)}
    <rect x={240} y={1300} width={600} height={60} fill={T2} stroke={PAPER} strokeWidth={4} />
    <rect x={280} y={1360} width={40} height={140} fill={T1} stroke={PAPER} strokeWidth={3} />
    <rect x={760} y={1360} width={40} height={140} fill={T1} stroke={PAPER} strokeWidth={3} />
    <rect x={330} y={1250} width={220} height={60} fill={PAPER} stroke={INK} strokeWidth={3} transform="rotate(-4 440 1280)" />
    {envelope && <g transform="rotate(6 680 1250)"><rect x={580} y={1200} width={220} height={130} fill={PAPER} stroke={INK} strokeWidth={4} /><path d="M 580 1200 L 690 1270 L 800 1200" stroke={INK} strokeWidth={3} fill="none" /><circle cx={690} cy={1270} r={18} fill={INK} /></g>}
    <rect x={0} y={1500} width={1080} height={420} fill={T3} />
    {[1, 2, 3, 5].map((n, i) => (
      <SuspectFace key={n} n={n} x={150 + i * 260} y={1740} s={0.6} t={t} look={[0.4, 0.2, -0.2, -0.4][i]} lookY={-0.6} id={`wrS${n}`} />
    ))}
  </g>
);

// Two signatures side by side under a magnifying glass: his old one and the one on the new will.
export const SignCompare: React.FC<{ t: number; lens: number }> = ({ t, lens }) => (
  <g>
    <rect width={1080} height={1920} fill={T1} />
    <g transform="rotate(-2 540 700)">
      <rect x={100} y={460} width={880} height={480} fill={PAPER} stroke={INK} strokeWidth={4} />
      <text x={150} y={540} fontFamily={FONT.memory} fontSize={38} fill={INK}>पुराने दस्तख़त</text>
      <text x={540} y={760} textAnchor="middle" fontFamily={FONT.hand} fontSize={110} fill={INK}>दीनदयाल</text>
      <path d="M 300 800 C 450 840 700 790 820 830" stroke={INK} strokeWidth={4} fill="none" />
    </g>
    <g transform="rotate(2 540 1300)">
      <rect x={100} y={1060} width={880} height={480} fill={PAPER} stroke={INK} strokeWidth={4} />
      <text x={150} y={1140} fontFamily={FONT.memory} fontSize={38} fill={INK}>नई वसीयत</text>
      <text x={540} y={1360} textAnchor="middle" fontFamily={FONT.memory} fontSize={96} fill={INK} transform="skewX(-14) translate(330 0)">दीनदयाल</text>
      <path d="M 320 1400 L 800 1396" stroke={INK} strokeWidth={3} fill="none" />
    </g>
    <g transform={`translate(${760 - (1 - ease(lens)) * 500} ${1290 + (1 - ease(lens)) * 300})`}>
      <circle r={190} fill={PAPER} opacity={0.15} />
      <circle r={190} fill="none" stroke={INK} strokeWidth={22} />
      <circle r={190} fill="none" stroke={PAPER} strokeWidth={6} />
      <path d="M 134 134 L 330 330" stroke={INK} strokeWidth={50} strokeLinecap="round" />
      <path d="M 134 134 L 330 330" stroke={T2} strokeWidth={38} strokeLinecap="round" />
    </g>
  </g>
);

// Ramesh's kurta pocket: Babuji's old fountain pen in it.
export const PenPocket: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(540 1000) scale(${1 + push * 0.2}) translate(-540 -1000)`}>
    <rect width={1080} height={1920} fill={T3} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${40 + i * 120} 0 C ${70 + i * 120} 600 ${20 + i * 120} 1300 ${60 + i * 120} 1920`} stroke={INK} strokeWidth={3} fill="none" opacity={0.6} />)}
    <path d="M 0 0 L 300 0 C 360 300 420 520 540 600 C 660 520 720 300 780 0 L 1080 0" fill={T1} stroke={INK} strokeWidth={5} />
    <g transform={`rotate(${4 + Math.sin(t * 1.5) * 0.6} 540 1100)`}>
      <rect x={260} y={1000} width={560} height={620} rx={20} fill={T3} stroke={INK} strokeWidth={6} />
      <path d="M 260 1000 L 820 1000 L 820 1070 L 260 1070 Z" fill={T2} stroke={INK} strokeWidth={4} />
      <path d="M 280 1080 L 800 1080" stroke={INK} strokeWidth={3} strokeDasharray="10 7" />
      <rect x={560} y={660} width={80} height={480} rx={36} fill={INK} stroke={PAPER} strokeWidth={5} />
      <rect x={556} y={760} width={88} height={22} fill={PAPER} stroke={INK} strokeWidth={3} />
      <rect x={556} y={940} width={88} height={14} fill={PAPER} stroke={INK} strokeWidth={3} />
      <path d="M 640 700 L 670 700 L 670 1060 L 650 1080" stroke={PAPER} strokeWidth={14} fill="none" strokeLinejoin="round" />
      <path d="M 640 700 L 670 700 L 670 1060 L 650 1080" stroke={INK} strokeWidth={3} fill="none" />
      <text x={600} y={880} textAnchor="middle" fontFamily={FONT.memory} fontSize={30} fill={PAPER} transform="rotate(-90 600 880)">दी. द.</text>
    </g>
  </g>
);

// The sealed envelope opening in the lawyer's hands: an old photograph (face down) and a folded letter.
export const Envelope: React.FC<{ t: number; open: number }> = ({ t, open }) => {
  const o = ease(open);
  return (
    <g>
      <rect width={1080} height={1920} fill={T1} />
      <LampRings x={540} y={700} n={10} op={0.3} />
      <g transform={`translate(0 ${-o * 260})`}>
        <rect x={260} y={820 - o * 120} width={420} height={300} fill={T3} stroke={INK} strokeWidth={4} transform={`rotate(${-8 - o * 6} 470 970)`} />
        <text x={470} y={980 - o * 120} textAnchor="middle" fontFamily={FONT.hand} fontSize={30} fill={INK} transform={`rotate(${-8 - o * 6} 470 970)`} opacity={0.7}>उस साल…</text>
        <rect x={420} y={860 - o * 60} width={400} height={360} fill={PAPER} stroke={INK} strokeWidth={4} transform={`rotate(${6 + o * 4} 620 1040)`} />
        {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${470} ${940 + k * 50 - o * 60} L ${780} ${946 + k * 50 - o * 60}`} stroke={INK} strokeWidth={3} strokeDasharray="22 8" transform={`rotate(${6 + o * 4} 620 1040)`} />)}
      </g>
      <rect x={150} y={1000} width={780} height={520} fill={PAPER} stroke={INK} strokeWidth={5} />
      <path d={`M 150 1000 L 540 ${1000 + 300 * (1 - o) - 260 * o} L 930 1000`} fill={T3} stroke={INK} strokeWidth={4} />
      {o < 0.5 && <g><circle cx={540} cy={1300 - o * 400} r={44} fill={INK} stroke={PAPER} strokeWidth={4} /><text x={540} y={1314 - o * 400} textAnchor="middle" fontFamily={FONT.memory} fontSize={40} fill={PAPER}>दी</text></g>}
      {[-1, 1].map((sd) => <ellipse key={sd} cx={540 + sd * 420} cy={1360} rx={60} ry={90} fill={PAPER} stroke={INK} strokeWidth={4} />)}
    </g>
  );
};

// The letter, his hand: "ग्यारह साल पहले उस बच्ची के साथ जो हुआ… वो दुर्घटना नहीं थी।"
export const Letter: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(540 980) scale(${1 + push * 0.25}) translate(-540 -980)`}>
    <rect width={1080} height={1920} fill={T1} />
    <g transform="rotate(-2 540 980)">
      <rect x={130} y={400} width={820} height={1180} fill={PAPER} stroke={INK} strokeWidth={5} />
      {[790, 1180].map((fy) => <line key={fy} x1={130} y1={fy} x2={950} y2={fy} stroke={INK} strokeWidth={2} opacity={0.4} />)}
      <g fontFamily={FONT.hand} fill={INK} textAnchor="middle">
        <text x={540} y={620} fontSize={66}>ग्यारह साल पहले</text>
        <text x={540} y={730} fontSize={66}>उस बच्ची के साथ</text>
        <text x={540} y={840} fontSize={66}>जो हुआ…</text>
        <text x={540} y={990} fontSize={74}>वो दुर्घटना</text>
        <text x={540} y={1100} fontSize={74}>नहीं थी।</text>
        <text x={640} y={1300} fontSize={48} transform="rotate(-5 640 1300)">— दीनदयाल</text>
      </g>
      <path d="M 760 1060 C 800 1040 830 1070 812 1100 C 790 1124 748 1100 760 1060 Z" fill={INK} opacity={0.75} />
      <ellipse cx={380} cy={1180} rx={60} ry={34} fill={T3} opacity={0.6} />
    </g>
  </g>
);

// Amma's hand lets go of the steel glass; it falls and the water splashes over the floor.
export const GlassDrop: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const e = clamp01(p * 1.6), fall = e * e;
  return (
    <g>
      <rect width={1080} height={1920} fill={T3} />
      <rect x={0} y={1400} width={1080} height={520} fill={T2} />
      <line x1={0} y1={1400} x2={1080} y2={1400} stroke={INK} strokeWidth={5} />
      <path d="M 1120 -40 C 900 160 760 380 640 560" stroke={INK} strokeWidth={170} strokeLinecap="round" fill="none" />
      <path d="M 1120 -40 C 900 160 760 380 640 560" stroke={T3} strokeWidth={156} strokeLinecap="round" fill="none" />
      <path d="M 700 470 C 640 520 600 560 580 600" stroke={INK} strokeWidth={8} strokeDasharray="14 10" fill="none" />
      <g transform={`translate(${590 - e * 20} ${700 + e * 20}) rotate(${150 + e * 20})`}><OldHand x={0} y={0} s={1.15} /></g>
      {p < 0.75 && <g transform={`translate(${540 - e * 30} ${760 + fall * 760}) rotate(${e * 120})`}><SteelGlass x={0} y={0} s={1.4} level={0.8} /></g>}
      {p > 0.6 && (
        <g>
          <ellipse cx={520} cy={1580} rx={120 + (p - 0.6) * 700} ry={30 + (p - 0.6) * 140} fill={PAPER} stroke={INK} strokeWidth={3} opacity={0.85} />
          {Array.from({ length: 10 }).map((_, i) => {
            const a = Math.PI + (i / 9) * Math.PI, r = (p - 0.6) * 900;
            return <circle key={i} cx={520 + Math.cos(a) * r} cy={1560 + Math.sin(a) * r * 0.5} r={10 - i * 0.5} fill={PAPER} stroke={INK} strokeWidth={2} />;
          })}
          <g transform="translate(700 1600) rotate(100)"><SteelGlass x={0} y={0} s={1.4} level={0} /></g>
        </g>
      )}
    </g>
  );
};

// ---------- 2:30 The tulsi's reckoning ----------

// The tulsi at dusk (the same chaura shot), Amma kneeling at it, the low sun behind casting long shadows
// toward us; a child's shadow lies inside Amma's and peels away from it (sep 0..1).
export const TulsiDusk: React.FC<{ t: number; sep: number; tremble?: number; push?: number }> = ({ t, sep, tremble = 0, push = 0 }) => {
  const s = ease(sep);
  return (
    <Chaura t={t} dusk amma="kneel" tremble={tremble} soil={0.4} push={push} ground={
      <g>
        <path d="M 760 1400 L 900 1396 L 1080 1920 L 700 1920 Z" fill={INK} opacity={0.9} />
        <path d="M 440 1330 L 640 1330 L 720 1920 L 360 1920 Z" fill={INK} opacity={0.45} />
        <g transform={`translate(${860 - s * 330 + jitter('dsx', t, s * 6)} ${1420 + s * 40}) scale(${0.95} ${-1.5 - s * 0.2})`} opacity={0.4 + s * 0.6}>
          <ChildShadow reach={s * 0.6} />
        </g>
      </g>
    } />
  );
};

// ⚡ The child's shadow rises off the ground and lunges at her — at us.
export const ShadowLunge: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const e = ease(clamp01(p));
  return (
    <g>
      <rect width={1080} height={1920} fill={PAPER} />
      {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={0} y1={60 + i * 30} x2={1080} y2={60 + i * 30} stroke={INK} strokeWidth={Math.max(0.6, 3.2 - i * 0.18)} />)}
      <rect x={0} y={900} width={1080} height={1020} fill={T2} />
      {Array.from({ length: 18 }).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        return <line key={i} x1={540 + Math.cos(a) * 200} y1={1000 + Math.sin(a) * 200} x2={540 + Math.cos(a) * 1400} y2={1000 + Math.sin(a) * 1400} stroke={INK} strokeWidth={6} opacity={0.5 * e} />;
      })}
      <g transform={`translate(${540 + jitter('slx', t, 10)} ${980 + jitter('sly', t, 10)}) rotate(${-6 + e * 6}) scale(${1.4 + e * 4.2}) translate(0 300)`}>
        <ChildShadow reach={0.62} />
      </g>
    </g>
  );
};

// ---------- 2:46 The last clue ----------

// Night: Chinu on the floor in front of Babuji's empty easy chair, his glasses still on it, his khadaun beside it.
export const EmptyChairChinu: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(540 1300) scale(${1 + push * 0.15}) translate(-540 -1300)`}>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1440} seed="ec4" tone={INK} />
    <Niche x={900} y={620} s={0.8} t={t} id="ec4" />
    <LampRings x={560} y={1820} n={14} op={0.45} />
    <Floor y={1440} tone={T1} />
    <EasyChair x={680} y={1300} s={1.35} />
    <Khadaun x={880} y={1700} s={1.2} t={t} phase={0} stand mud={0.6} />
    <Diya x={420} y={1800} s={0.8} t={t} id="ecD" />
    <Bust x={250} y={1640} s={0.95} hair="plaits" child look={0.9} lookY={-0.4} mood="neutral" t={t} id="ecC" cloth={T3} blink={false} />
  </g>
);


