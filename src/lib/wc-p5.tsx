// तेरह दिन, Part 5 ("आख़िरी हिसाब", the user's script, days 11-13, the finale) scenes in काठ-छाप. Each fills
// 1080x1920. The kothri: the little storeroom Gauri was chained into eleven years ago — and Babuji is now.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { random } from 'remotion';
import { Arch, Bust, Diya, INK, PAPER, PlasterWall, SteelGlass, T1, T2, T3 } from './wc';
import { BackOf, Floor, LampRings } from './wc-p1';
import { GhostGirl, Payal, PillStrip } from './wc-p2';
import { OldHand, Scratched } from './wc-p3';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (p: number) => p * p * (3 - 2 * p);
const jitter = (k: string, t: number, a: number) => noise2D(k, t * 25, 0) * a;

// ---------- Pieces ----------

// The iron saankal across the two leaves of the kothri door, hooked shut.
const Chain: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={-170} cy={0} r={20} fill={T2} stroke={PAPER} strokeWidth={4} />
    {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={-130 + i * 46} cy={0} rx={28} ry={i % 2 ? 10 : 18} fill="none" stroke={PAPER} strokeWidth={8} />)}
    <path d="M 120 -30 C 180 -30 180 30 120 30" stroke={PAPER} strokeWidth={14} fill="none" />
    <circle cx={150} cy={0} r={34} fill="none" stroke={PAPER} strokeWidth={10} />
  </g>
);

// The old kothri door seen from outside: two plank leaves in a low arch, chained.
const KothriDoor: React.FC<{ chained?: boolean; open?: number; id: string }> = ({ chained = true, open = 0, id }) => (
  <g>
    <Arch x={250} y={420} w={580} h={1180} fill={INK} id={id}>
      {open < 1 && [0, 1].map((sd) => {
        const w = 290 * (1 - open * 0.85), x = sd ? 830 - w : 250;
        return (
          <g key={sd}>
            <rect x={x} y={560} width={w} height={1040} fill={T2} stroke={PAPER} strokeWidth={5} />
            {[0.25, 0.5, 0.75].map((u) => <line key={u} x1={x + w * u} y1={560} x2={x + w * u} y2={1600} stroke={INK} strokeWidth={4} />)}
            {[760, 1300].map((by) => <rect key={by} x={x} y={by} width={w} height={22} fill={T1} stroke={PAPER} strokeWidth={2} />)}
          </g>
        );
      })}
    </Arch>
    {chained && open === 0 && <Chain x={540} y={1060} s={0.9} />}
  </g>
);

// ---------- 0:00 Cold open: inside the kothri ----------

// Inside the dark kothri, at the door: a thread of light under it, a child's small fingers scratching at
// the wood (scratch 0..1), his khadaun stopping outside in the light (feet).
export const KothriInside: React.FC<{ t: number; scratch: number; feet?: number }> = ({ t, scratch, feet = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <rect x={120} y={0} width={840} height={1500} fill={T1} opacity={0.5} />
    {[220, 330, 440, 540, 640, 750, 860].map((px) => <line key={px} x1={px} y1={0} x2={px + 4} y2={1500} stroke={INK} strokeWidth={6} />)}
    {Array.from({ length: 34 }).map((_, i) => {
      const x = 320 + random(`ks${i}`) * 440, y = 1180 + random(`ky${i}`) * 260;
      return <path key={i} d={`M ${x} ${y} l ${(random(`kd${i}`) - 0.5) * 16} ${50 + random(`kl${i}`) * 80}`} stroke={PAPER} strokeWidth={2.4} opacity={0.75} />;
    })}
    <rect x={120} y={1500} width={840} height={16} fill={PAPER} />
    {feet > 0 && [440, 600].map((fx) => <rect key={fx} x={fx} y={1498} width={100} height={20} fill={INK} opacity={feet} />)}
    <path d="M 120 1516 L 960 1516 L 1080 1700 L 0 1700 Z" fill={PAPER} opacity={0.08} />
    {[-1, 1].map((sd) => {
      const hx = 540 + sd * 150, curl = scratch * (0.5 + 0.5 * Math.sin(t * 15 + sd * 1.7));
      return (
        <g key={sd} transform={`translate(${hx} ${1330 + curl * 14}) scale(${sd * 0.62} 0.62)`}>
          <path d="M -60 520 C -64 400 -62 260 -54 130 L 44 130 C 52 260 56 400 52 520 Z" fill={T3} stroke={INK} strokeWidth={5} />
          <path d="M -60 120 C -70 60 -76 20 -70 -10 L -100 -60 C -110 -76 -92 -90 -80 -76 L -52 -40 L -58 -130 C -60 -150 -36 -152 -34 -132 L -26 -60 L -22 -150 C -22 -172 4 -172 4 -150 L 6 -60 L 18 -138 C 22 -158 46 -154 42 -134 L 32 -56 L 52 -110 C 60 -128 80 -118 74 -100 L 52 -20 C 50 40 46 80 40 120 Z" fill={PAPER} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
          {[[-46, -146], [-9, -166], [30, -150], [64, -116]].map(([fx, fy], i) => <path key={i} d={`M ${fx - 8} ${fy + 30} C ${fx - 8} ${fy + 10 - curl * 10} ${fx + 8} ${fy + 10 - curl * 10} ${fx + 8} ${fy + 30}`} stroke={INK} strokeWidth={3} fill="none" />)}
          {scratch > 0 && [[-46, -190], [-9, -210], [30, -194], [64, -160]].map(([fx, fy], i) => <path key={`s${i}`} d={`M ${fx} ${fy} l ${(i % 2 ? 4 : -4)} ${-30 - curl * 30}`} stroke={PAPER} strokeWidth={4} opacity={0.8} />)}
        </g>
      );
    })}
  </g>
);

// ---------- 0:15 Day 11: her name ----------

// Before Amma on a cloth: the old photograph, face scratched out, and the two silver anklets.
export const AmmaTable: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(540 1150) scale(${1 + push * 0.18}) translate(-540 -1150)`}>
    <rect width={1080} height={1920} fill={T1} />
    <LampRings x={540} y={500} n={10} op={0.3} />
    <path d="M 60 700 L 1020 660 L 1060 1800 L 20 1840 Z" fill={PAPER} stroke={INK} strokeWidth={5} />
    <path d="M 80 760 L 1000 720 M 60 1760 L 1040 1720" stroke={INK} strokeWidth={4} strokeDasharray="16 10" />
    <g transform="rotate(-6 360 1060)">
      <rect x={170} y={800} width={380} height={480} fill={T2} stroke={INK} strokeWidth={5} />
      <rect x={196} y={826} width={328} height={428} fill={T3} />
      <rect x={220} y={940} width={110} height={300} fill={PAPER} stroke={INK} strokeWidth={2} />
      <circle cx={275} cy={900} r={40} fill={PAPER} stroke={INK} strokeWidth={2} />
      <rect x={390} y={950} width={110} height={290} fill={T2} stroke={PAPER} strokeWidth={2} />
      <circle cx={445} cy={905} r={38} fill={PAPER} stroke={INK} strokeWidth={2} />
      <rect x={325} y={1100} width={70} height={140} fill={PAPER} stroke={INK} strokeWidth={2} />
      <g transform="translate(360 1060)"><Scratched rx={32} ry={36} n={12} w={2} seed="at" /></g>
    </g>
    <Payal x={760} y={1000} s={0.85} rot={-10} />
    <Payal x={760} y={1230} s={0.85} rot={8} />
    <g transform={`translate(${jitter('ath', t, 3)} 0)`}><OldHand x={680} y={1560} s={1.1} /><OldHand x={340} y={1600} s={1.1} flip /></g>
  </g>
);

// Chinu in a doorway by day.
export const ChinuDay: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(540 1100) scale(${1 + push * 0.12}) translate(-540 -1100)`}>
    <rect width={1080} height={1920} fill={T3} />
    <Arch x={250} y={260} w={580} h={1500} fill={INK} id="cd5" />
    <Bust x={540} y={1180} s={1.75} hair="plaits" child mood="neutral" look={0} t={t} id="cd5C" cloth={T3} blink={false} />
    <rect x={0} y={1760} width={1080} height={160} fill={T2} />
  </g>
);

// ---------- 0:42 Eleven years ago ----------

// Rain at the window; the ink pot on Babuji's desk going over (p 0..1), smashing, ink across his papers.
export const InkPot: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const fall = ease(clamp01(p * 1.8)), smash = clamp01((p - 0.55) * 3);
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      <rect x={160} y={120} width={760} height={560} fill={T3} stroke={PAPER} strokeWidth={6} />
      {[400, 640].map((bx) => <rect key={bx} x={bx - 8} y={120} width={16} height={560} fill={INK} />)}
      {Array.from({ length: 30 }).map((_, i) => {
        const x = 170 + ((i * 53 + t * 900) % 740), y = 130 + ((i * 97 + t * 1600) % 520);
        return <line key={i} x1={x} y1={y} x2={x - 16} y2={y + 46} stroke={INK} strokeWidth={3} />;
      })}
      <rect x={0} y={900} width={1080} height={1020} fill={T2} />
      <line x1={0} y1={900} x2={1080} y2={900} stroke={PAPER} strokeWidth={5} />
      <rect x={180} y={1020} width={560} height={420} fill={PAPER} stroke={INK} strokeWidth={4} transform="rotate(-4 460 1230)" />
      {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={230} y1={1080 + i * 50} x2={680} y2={1060 + i * 50} stroke={INK} strokeWidth={2} strokeDasharray="20 8" />)}
      {smash > 0 && <path d={`M 560 1240 C ${600 + smash * 200} ${1180 - smash * 60} ${640 + smash * 260} ${1360 + smash * 60} 560 ${1300 + smash * 120} C ${480 - smash * 160} ${1380 + smash * 40} ${420 - smash * 120} ${1220 - smash * 20} 560 1240 Z`} fill={INK} />}
      {smash > 0 && Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M ${560 + Math.cos(i) * 70 * smash} ${1250 + Math.sin(i) * 40 * smash} l ${10 + i * 3} ${-14 + i * 2}`} stroke={PAPER} strokeWidth={4} />)}
      {smash === 0 && (
        <g transform={`translate(${760 - fall * 180} ${960 + fall * 280}) rotate(${-fall * 110}) scale(2)`}>
          <path d="M -50 0 L 50 0 L 40 -90 C 40 -110 -40 -110 -40 -90 Z" fill={INK} stroke={PAPER} strokeWidth={4} />
          <rect x={-20} y={-130} width={40} height={30} fill={T2} stroke={PAPER} strokeWidth={3} />
          <path d="M -30 -40 L 30 -40" stroke={PAPER} strokeWidth={2} />
        </g>
      )}
      <g transform={`translate(${-fall * 80} ${fall * 40})`}>
        <path d="M 1120 1500 C 1000 1300 940 1120 880 1020" stroke={INK} strokeWidth={70} strokeLinecap="round" fill="none" />
        <path d="M 1120 1500 C 1000 1300 940 1120 880 1020" stroke={T3} strokeWidth={60} strokeLinecap="round" fill="none" />
        <ellipse cx={870} cy={1000} rx={34} ry={28} fill={PAPER} stroke={INK} strokeWidth={3} />
      </g>
    </g>
  );
};

// Babuji's face filling the frame (younger, eleven years ago): roaring, or shaking his head — no.
export const BabujiFace: React.FC<{ t: number; mood: 'angry' | 'stern' | 'scared'; no?: number; push?: number }> = ({ t, mood, no = 0, push = 0 }) => (
  <g transform={`translate(${Math.sin(t * 9) * 30 * no + (mood === 'angry' ? jitter('bfa', t, 5) : 0)} 0) translate(540 1000) scale(${1 + push * 0.1}) translate(-540 -1000)`}>
    <rect width={1080} height={1920} fill={T1} />
    <Bust x={540} y={1000} s={2.3} hair="babuji" moustache glasses mood={mood} look={no ? 0.5 : 0} t={t} id={`bf5${mood}`} cloth={PAPER} blink={false} />
  </g>
);

// Inside the kothri at night, rain coming in: water rising off the floor (level 0..1), her small back
// at the chained door.
export const KothriWater: React.FC<{ t: number; level: number }> = ({ t, level }) => {
  const wy = 1900 - level * 520;
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      <rect x={140} y={300} width={800} height={1500} fill={T2} stroke={PAPER} strokeWidth={5} />
      {[340, 540, 740].map((px) => <line key={px} x1={px} y1={300} x2={px} y2={1800} stroke={INK} strokeWidth={6} />)}
      <rect x={760} y={120} width={180} height={120} fill={T3} stroke={PAPER} strokeWidth={4} />
      <path d="M 760 240 L 940 240 L 700 1100 L 420 1100 Z" fill={PAPER} opacity={0.08} />
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 770 + ((i * 37 + t * 600) % 160), y = 130 + ((i * 71 + t * 1200) % 100);
        return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 18} stroke={INK} strokeWidth={2} />;
      })}
      <g transform={`translate(${jitter('kwg', t, 3)} 0)`}><BackOf x={540} y={1480} s={1.0} small /></g>
      <rect x={0} y={wy} width={1080} height={1920 - wy} fill={T1} opacity={0.9} />
      {[0, 1, 2].map((k) => <path key={k} d={`M 0 ${wy + k * 40} ${Array.from({ length: 12 }).map((_, i) => `Q ${i * 90 + 45} ${wy + k * 40 + (i % 2 ? -14 : 14) * Math.sin(t * 3 + k)} ${(i + 1) * 90} ${wy + k * 40}`).join(' ')}`} stroke={PAPER} strokeWidth={4 - k} fill="none" />)}
    </g>
  );
};

// Outside the chained door: Amma with the key in her hand, not moving.
export const AmmaKey: React.FC<{ t: number; push: number; look?: number }> = ({ t, push, look = 0.9 }) => (
  <g transform={`translate(560 1100) scale(${1 + push * 0.2}) translate(-560 -1100)`}>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1600} seed="ak5" tone={INK} />
    <g transform="translate(260 0)"><KothriDoor id="ak5" /></g>
    <Floor y={1600} tone={INK} />
    <Bust x={250} y={1350} s={1.05} hair="sari" sindoor bindi mood="scared" look={look} t={t} id="ak5A" cloth={T2} />
    <g transform={`translate(${jitter('akh', t, 4)} ${jitter('akv', t, 3)})`}>
      <path d="M 300 1640 C 420 1440 540 1260 640 1150" stroke={INK} strokeWidth={66} strokeLinecap="round" fill="none" />
      <path d="M 300 1640 C 420 1440 540 1260 640 1150" stroke={T2} strokeWidth={56} strokeLinecap="round" fill="none" />
      <ellipse cx={660} cy={1130} rx={42} ry={34} fill={PAPER} stroke={INK} strokeWidth={3} />
      <g transform="translate(690 1100) rotate(-40)">
        <circle cx={0} cy={0} r={22} fill="none" stroke={PAPER} strokeWidth={8} />
        <rect x={18} y={-6} width={110} height={12} fill={PAPER} stroke={INK} strokeWidth={2} />
        <path d="M 100 6 L 100 26 L 116 26 L 116 6" fill={PAPER} stroke={INK} strokeWidth={2} />
      </g>
    </g>
  </g>
);

// Morning: the kothri door open, light falling into the empty room, water on the floor, an anklet in it.
export const KothriMorning: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(540 1200) scale(${1 + push * 0.25}) translate(-540 -1200)`}>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1600} seed="km5" />
    <g opacity={1}><KothriDoor chained={false} open={1} id="km5" /></g>
    <path d="M 290 1600 L 790 1600 L 1000 1920 L 80 1920 Z" fill={PAPER} opacity={0.18} />
    <Floor y={1600} tone={T1} />
    <ellipse cx={540} cy={1760} rx={380} ry={70} fill={T3} opacity={0.5} />
    {[0, 1, 2].map((k) => <ellipse key={k} cx={540} cy={1760} rx={120 + k * 90 + ((t * 30) % 60)} ry={18 + k * 14} fill="none" stroke={PAPER} strokeWidth={2} opacity={0.5} />)}
    <Payal x={540} y={1760} s={0.7} rot={-6} />
  </g>
);

// ⚡ The empty dark: two white eyes snap open.
export const KothriEyes: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const o = ease(clamp01(p * 3));
  return (
    <g transform={`translate(${jitter('kex', t, 6 * o)} ${jitter('key', t, 6 * o)}) translate(540 900) scale(${1 + p * 0.25}) translate(-540 -900)`}>
      <rect width={1080} height={1920} fill={INK} />
      <rect x={140} y={300} width={800} height={1500} fill={T1} opacity={0.18} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <ellipse cx={540 + sd * 150} cy={900} rx={130} ry={Math.max(1, 80 * o)} fill={PAPER} opacity={0.55} filter="url(#wcGlow)" />
          <ellipse cx={540 + sd * 150} cy={900} rx={100} ry={Math.max(0.5, 60 * o)} fill={PAPER} stroke={INK} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

// ---------- 1:13 Day 12: two lies, one truth ----------

// Babuji's old pen slipping out of Ramesh's fingers onto the floor.
export const PenDrop: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const e = clamp01(p * 1.5), fall = e * e;
  return (
    <g>
      <rect width={1080} height={1920} fill={T3} />
      <rect x={0} y={1350} width={1080} height={570} fill={T2} />
      <line x1={0} y1={1350} x2={1080} y2={1350} stroke={INK} strokeWidth={5} />
      <path d="M 1120 -40 C 960 200 860 420 760 560" stroke={INK} strokeWidth={170} strokeLinecap="round" fill="none" />
      <path d="M 1120 -40 C 960 200 860 420 760 560" stroke={T1} strokeWidth={156} strokeLinecap="round" fill="none" />
      <g transform={`translate(700 640) rotate(${150 + e * 15})`}><OldHand x={0} y={0} s={1.05} /></g>
      <g transform={`translate(${600 - e * 60} ${760 + fall * 640}) rotate(${30 + e * 300})`}>
        <rect x={-14} y={-150} width={28} height={300} rx={12} fill={INK} stroke={PAPER} strokeWidth={4} />
        {[-80, 40].map((ry) => <rect key={ry} x={-15} y={ry} width={30} height={14} fill={PAPER} stroke={INK} strokeWidth={2} />)}
      </g>
    </g>
  );
};

// Kamla at the back, silent; Chinu in front turning and pointing at her (point 0..1).
export const ChinuPoints: React.FC<{ t: number; point: number }> = ({ t, point }) => {
  const e = ease(point);
  return (
    <g>
      <rect width={1080} height={1920} fill={PAPER} />
      {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={0} y1={60 + i * 30} x2={1080} y2={60 + i * 30} stroke={INK} strokeWidth={Math.max(0.6, 3 - i * 0.2)} />)}
      <rect x={0} y={480} width={1080} height={1440} fill={T3} />
      <Arch x={120} y={560} w={380} h={900} fill={INK} id="cp5" />
      <Bust x={310} y={1150} s={0.95} hair="open" earrings bindi mood="blank" look={0.6} t={t} id="cp5K" cloth={T2} blink={false} />
      <Bust x={780} y={1500} s={1.25} hair="plaits" child mood="neutral" look={-0.9} t={t} id="cp5C" cloth={T3} blink={false} />
      {e > 0 && (
        <g>
          <path d={`M 660 1720 C ${640 - e * 60} ${1640 - e * 120} ${600 - e * 140} ${1560 - e * 200} ${620 - e * 200} ${1520 - e * 260}`} stroke={INK} strokeWidth={46} strokeLinecap="round" fill="none" />
          <path d={`M 660 1720 C ${640 - e * 60} ${1640 - e * 120} ${600 - e * 140} ${1560 - e * 200} ${620 - e * 200} ${1520 - e * 260}`} stroke={PAPER} strokeWidth={34} strokeLinecap="round" fill="none" />
          <path d={`M ${620 - e * 200} ${1520 - e * 260} l -46 -30`} stroke={INK} strokeWidth={16} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// That last night: Kamla's hand pushing six pills out of a strip into his glass of milk (p 0..1).
export const KamlaPills: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const n = Math.floor(clamp01(p) * 6.99);
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      <LampRings x={820} y={900} n={12} op={0.45} />
      <rect x={0} y={1300} width={1080} height={620} fill={T2} />
      <line x1={0} y1={1300} x2={1080} y2={1300} stroke={PAPER} strokeWidth={5} />
      <SteelGlass x={540} y={1420} s={1.9} level={0.92} />
      {Array.from({ length: n }).map((_, i) => {
        const d = (t * 2.2 + i * 0.17) % 1;
        return i === n - 1 && p < 1 ? <ellipse key={i} cx={540 + (i % 3 - 1) * 20} cy={980 + d * 140} rx={16} ry={9} fill={PAPER} stroke={INK} strokeWidth={2} /> : <ellipse key={i} cx={510 + (i % 3) * 30} cy={1135 + (i % 2) * 6} rx={14} ry={4} fill={PAPER} opacity={0.6} />;
      })}
      <g transform={`translate(${jitter('kpx', t, 2)} 0)`}>
        <path d="M -60 600 C 140 680 300 760 420 860" stroke={INK} strokeWidth={110} strokeLinecap="round" fill="none" />
        <path d="M -60 600 C 140 680 300 760 420 860" stroke={T3} strokeWidth={96} strokeLinecap="round" fill="none" />
        {[0, 1].map((k) => <ellipse key={k} cx={330 + k * 26} cy={790 + k * 20} rx={18} ry={52} transform={`rotate(-50 ${330 + k * 26} ${790 + k * 20})`} fill="none" stroke={INK} strokeWidth={6} />)}
        <ellipse cx={470} cy={890} rx={60} ry={44} fill={PAPER} stroke={INK} strokeWidth={4} />
        <PillStrip x={560} y={890} s={0.55} rot={-24} empty={Math.min(10, 2 + n)} torn={n >= 6} />
      </g>
    </g>
  );
};

// Babuji's dark room, the corner past his bed: a little girl standing in it, hair over her face.
export const CornerGirl: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(600 1200) scale(${1 + push * 0.25}) translate(-600 -1200)`}>
    <rect width={1080} height={1920} fill={INK} />
    <path d="M 0 0 L 620 0 L 620 1380 L 0 1700 Z" fill={T1} opacity={0.6} />
    <path d="M 620 0 L 1080 0 L 1080 1700 L 620 1380 Z" fill={T1} opacity={0.3} />
    <line x1={620} y1={0} x2={620} y2={1380} stroke={PAPER} strokeWidth={3} opacity={0.6} />
    <path d="M 0 1700 L 620 1380 L 1080 1700 L 1080 1920 L 0 1920 Z" fill={T2} />
    <g opacity={0.85}><GhostGirl x={620} y={1440} s={0.82} t={t} /></g>
    <path d="M -40 1920 L -40 1300 C -40 1200 300 1200 300 1300 L 300 1920 Z" fill={T2} stroke={PAPER} strokeWidth={5} />
    <Diya x={800} y={1840} s={0.7} t={t} id="cg5" />
  </g>
);

// ---------- 2:17 Day 13 ----------

// ⚡ For one moment her face: a little girl's, white-eyed, wet hair plastered over it, lips shaking.
export const GauriFace: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const jj = (k: string) => noise2D(k, t * 30, 0) * 8;
  return (
    <g transform={`translate(${540 + jj('gfx')} ${930 + jj('gfy')}) scale(${1.1 + ease(clamp01(p)) * 0.25})`}>
      <rect x={-700} y={-1100} width={1400} height={2200} fill={T1} />
      <path d="M -420 -200 C -460 -560 460 -560 420 -200 L 470 900 L -470 900 Z" fill={INK} />
      <path d="M -300 -60 C -300 -340 300 -340 300 -60 C 300 240 170 420 0 440 C -170 420 -300 240 -300 -60 Z" fill={T3} stroke={INK} strokeWidth={6} />
      <path d="M -10 40 L -26 140 L 10 150" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${120 + i * 16} -360 C ${200 + i * 12} -100 ${200 + i * 10} 160 ${100 + i * 8} 440`} stroke={INK} strokeWidth={1.4 + i * 0.4} fill="none" />)}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <ellipse cx={sd * 112} cy={-20} rx={104} ry={84} fill={INK} />
          <ellipse cx={sd * 112} cy={-18} rx={78} ry={54} fill="#ffffff" opacity={0.9} filter="url(#wcGlow)" />
          <ellipse cx={sd * 112} cy={-18} rx={68} ry={46} fill="#ffffff" />
          <path d={`M ${sd * 40} -80 C ${sd * 90} -100 ${sd * 160} -96 ${sd * 200} -60`} stroke={INK} strokeWidth={8} fill="none" />
        </g>
      ))}
      <path d={`M -64 220 C -24 ${196 + jj('lip') * 0.8} 24 ${196 - jj('lip') * 0.8} 64 220 C 40 ${300 + jj('lip2')} -40 ${300 - jj('lip2')} -64 220 Z`} fill={INK} stroke={PAPER} strokeWidth={3} />
      {Array.from({ length: 16 }).map((_, i) => {
        const hx = -300 + i * 40, len = (i % 4 === 1 ? 560 : 200) + random(`gh${i}`) * 420, wob = noise2D(`gw${i}`, t * 2, 0) * 10;
        return <path key={i} d={`M ${hx * 0.7} -380 C ${hx * 0.9} -200 ${hx + wob} ${-380 + len * 0.6} ${hx * 1.05 + wob} ${-380 + len}`} stroke={INK} strokeWidth={14 - (i % 3) * 3} strokeLinecap="round" fill="none" />;
      })}
      {Array.from({ length: 6 }).map((_, i) => {
        const d = (t * 1.6 + i * 0.29) % 1, x = -240 + i * 96;
        return <ellipse key={`d${i}`} cx={x} cy={160 + d * 360} rx={7} ry={11} fill={PAPER} stroke={INK} strokeWidth={2} opacity={1 - d} />;
      })}
    </g>
  );
};

// ---------- 2:40 The last door ----------

// The corridor at night, the old kothri chained shut; Chinu (her back) standing before it. push walks
// us up to the door; shake rattles it from inside.
export const KothriCorridor: React.FC<{ t: number; push: number; chinu?: boolean; shake?: number }> = ({ t, push, chinu = true, shake = 0 }) => (
  <g transform={`translate(540 1060) scale(${1 + push * 0.9}) translate(-540 -1060)`}>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1600} seed="kc5" tone={INK} />
    <LampRings x={540} y={1900} n={12} op={0.3} />
    <g transform={`translate(${jitter('kcs', t, shake * 6)} 0)`}><KothriDoor id="kc5" /></g>
    <rect x={250} y={1592} width={580} height={10} fill={PAPER} opacity={0.15} />
    <Floor y={1600} tone={INK} />
    {chinu && <BackOf x={540} y={1760} s={0.95} small />}
  </g>
);


