// तेरह दिन, Part 2 ("दूध का गिलास", the user's script) scenes in काठ-छाप. Each fills 1080x1920.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { Arch, Bust, Diya, INK, Khadaun, Niche, OldFeet, PAPER, PlasterWall, RED, ScareFace, Soul, SteelGlass, T1, T2, T3, Tulsi, WallMirror } from './wc';
import { BackOf, Floor, LampRings } from './wc-p1';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const prog = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const ease = (p: number) => p * p * (3 - 2 * p);
const jitter = (k: string, t: number, a: number) => noise2D(k, t * 25, 0) * a;

// ---------- Pieces ----------

// Babuji's old wooden chair, empty, seen from the front.
const Chair: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-560} width={300} height={40} rx={10} fill={T2} stroke={PAPER} strokeWidth={4} />
    {[-110, -40, 40, 110].map((sx) => <rect key={sx} x={sx - 10} y={-520} width={20} height={240} fill={T1} stroke={PAPER} strokeWidth={3} />)}
    <rect x={-170} y={-290} width={340} height={40} fill={T3} stroke={INK} strokeWidth={4} />
    <path d="M -170 -250 L 170 -250 L 150 -210 L -150 -210 Z" fill={T2} stroke={PAPER} strokeWidth={3} />
    {[-150, 130].map((lx) => <rect key={lx} x={lx} y={-210} width={22} height={210} fill={T1} stroke={PAPER} strokeWidth={3} />)}
    {[-150, 130].map((lx) => <rect key={`b${lx}`} x={lx - 6} y={-560} width={28} height={300} fill={T1} stroke={PAPER} strokeWidth={3} />)}
  </g>
);

// Two white sleeping pills.
const Pills: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 46].map((dx) => <g key={dx}><ellipse cx={dx} cy={0} rx={18} ry={10} fill={PAPER} stroke={INK} strokeWidth={3} /><path d={`M ${dx - 10} 0 L ${dx + 10} 0`} stroke={INK} strokeWidth={1.5} /></g>)}
  </g>
);

// A blister strip of ten; `empty` of them torn open.
export const PillStrip: React.FC<{ x: number; y: number; s?: number; rot?: number; empty?: number; torn?: boolean }> = ({ x, y, s = 1, rot = 0, empty = 8, torn = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={torn ? 'M -170 -70 L 170 -70 L 170 70 L 40 70 L 30 50 L 10 74 L -10 54 L -30 72 L -170 70 Z' : 'M -170 -70 L 170 -70 L 170 70 L -170 70 Z'} fill={T3} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 10 }).map((_, i) => {
      const cx = -136 + (i % 5) * 68, cy = i < 5 ? -30 : 30, open = i < empty;
      if (torn && i >= 7) return null;
      return (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx={24} ry={18} fill={open ? INK : PAPER} stroke={INK} strokeWidth={3} />
          {open && <path d={`M ${cx - 20} ${cy - 6} L ${cx - 6} ${cy + 4} L ${cx + 6} ${cy - 8} L ${cx + 18} ${cy + 6}`} stroke={PAPER} strokeWidth={2} fill="none" />}
        </g>
      );
    })}
  </g>
);

// The silver anklet: a chain of beads with little bells.
export const Payal: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {Array.from({ length: 22 }).map((_, i) => {
      const a = (i / 22) * Math.PI * 2, bx = Math.cos(a) * 120, by = Math.sin(a) * 46;
      return (
        <g key={i}>
          <circle cx={bx} cy={by} r={9} fill={PAPER} stroke={INK} strokeWidth={2.5} />
          {i % 3 === 0 && <g><path d={`M ${bx} ${by + 8} L ${bx} ${by + 18}`} stroke={INK} strokeWidth={2} /><circle cx={bx} cy={by + 26} r={9} fill={PAPER} stroke={INK} strokeWidth={2.5} /><path d={`M ${bx - 5} ${by + 30} L ${bx + 5} ${by + 30}`} stroke={INK} strokeWidth={2} /></g>}
        </g>
      );
    })}
  </g>
);

// A little girl, in a wet white frock, hair hanging over her face; flip draws her upside down.
export const GhostGirl: React.FC<{ x: number; y: number; s?: number; flip?: boolean; t: number }> = ({ x, y, s = 1, flip = false, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${flip ? 180 : 0}) scale(${s})`}>
    <path d="M -70 -300 C -90 -200 -120 -100 -130 0 L 130 0 C 120 -100 90 -200 70 -300 Z" fill={T3} stroke={INK} strokeWidth={4} />
    {[-60, -20, 20, 60].map((fx) => <path key={fx} d={`M ${fx * 0.6} -290 C ${fx * 0.8} -200 ${fx} -100 ${fx * 1.2} -4`} stroke={INK} strokeWidth={2.5} fill="none" />)}
    {[-40, 40].map((lx) => <path key={lx} d={`M ${lx} 0 L ${lx * 0.9} 140`} stroke={PAPER} strokeWidth={22} strokeLinecap="round" />)}
    {[-40, 40].map((lx) => <path key={`o${lx}`} d={`M ${lx} 0 L ${lx * 0.9} 140`} stroke={INK} strokeWidth={30} strokeLinecap="round" opacity={0.25} />)}
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 64} -280 C ${sd * 96} -200 ${sd * 104} -130 ${sd * 98} -70`} stroke={PAPER} strokeWidth={18} strokeLinecap="round" fill="none" />)}
    <ellipse cx={0} cy={-360} rx={62} ry={72} fill={PAPER} stroke={INK} strokeWidth={4} />
    {Array.from({ length: 12 }).map((_, i) => {
      const u = i / 11, hx = -64 + u * 128, len = 130 + Math.sin(i * 1.7) * 30 + noise2D(`gg${i}`, t * 0.4, 0) * 6;
      return <path key={i} d={`M ${hx * 0.6} -430 C ${hx} -400 ${hx * 1.05} ${-360 + len * 0.3} ${hx * 0.95} ${-430 + len}`} stroke={INK} strokeWidth={9} strokeLinecap="round" fill="none" />;
    })}
    <path d="M -64 -420 C -30 -444 30 -444 64 -420" stroke={INK} strokeWidth={14} fill="none" />
  </g>
);

// A small hand, caked in mud, fingers splayed.
const ChildHand: React.FC<{ x: number; y: number; s?: number; rot?: number; grip?: number }> = ({ x, y, s = 1, rot = 0, grip = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -36 120 L -30 10 C -40 -10 -40 -30 -30 -40 L 30 -40 C 40 -30 40 -10 34 10 L 36 120 Z" fill={T2} stroke={PAPER} strokeWidth={4} />
    {[-24, -8, 8, 24].map((fx, i) => {
      const len = [56, 66, 62, 50][i], bend = grip * 40;
      return <path key={i} d={`M ${fx} -36 C ${fx} ${-36 - len * 0.5} ${fx + bend * 0.5} ${-36 - len} ${fx + bend} ${-36 - len + bend * 0.6}`} stroke={PAPER} strokeWidth={17} strokeLinecap="round" fill="none" />;
    })}
    {[-24, -8, 8, 24].map((fx, i) => {
      const len = [56, 66, 62, 50][i], bend = grip * 40;
      return <path key={`m${i}`} d={`M ${fx} -36 C ${fx} ${-36 - len * 0.5} ${fx + bend * 0.5} ${-36 - len} ${fx + bend} ${-36 - len + bend * 0.6}`} stroke={T2} strokeWidth={11} strokeLinecap="round" fill="none" />;
    })}
    <path d="M -34 -6 C -60 -20 -66 -44 -60 -60" stroke={PAPER} strokeWidth={16} strokeLinecap="round" fill="none" />
    {[[-10, 20, 16], [14, 60, 12], [-20, 80, 10]].map(([mx, my, r], i) => <ellipse key={i} cx={mx} cy={my} rx={r} ry={r * 0.7} fill={INK} />)}
  </g>
);

// ---------- 0:00 The kitchen at night ----------

// The kitchen: a clay chulha with milk boiling over, steel on the shelves, his chair by the wall with
// the glass on it. glass = how far the glass has slid toward her (0..1); full / pills / tipped for night 4.
export const Kitchen: React.FC<{ t: number; sunita: 'back' | 'turned' | 'none'; glass?: number; full?: boolean; pills?: boolean; tip?: number; prints?: number }> = ({ t, sunita, glass = 0, full = false, pills = false, tip = 0, prints = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1400} seed="kit" />
    <LampRings x={260} y={1180} n={12} op={0.55} />
    {/* Shelves with steel plates and glasses. */}
    {[420, 620].map((sy) => (
      <g key={sy}>
        <rect x={500} y={sy} width={520} height={18} fill={PAPER} stroke={INK} strokeWidth={3} />
        {[560, 660, 760, 860, 960].map((px, i) => i % 2 ? <SteelGlass key={px} x={px} y={sy} s={0.5} level={0} /> : <ellipse key={px} cx={px} cy={sy - 50} rx={46} ry={50} fill={T3} stroke={INK} strokeWidth={3} />)}
      </g>
    ))}
    {/* The chulha and the milk boiling over. */}
    <g transform="translate(250 1300)">
      <path d="M -170 0 L -150 -170 C -100 -200 100 -200 150 -170 L 170 0 Z" fill={T2} stroke={PAPER} strokeWidth={5} />
      <path d="M -60 0 C -60 -60 60 -60 60 0 Z" fill={INK} stroke={PAPER} strokeWidth={4} />
      {[0, 1, 2].map((k) => <path key={k} d={`M ${-30 + k * 30} -6 C ${-40 + k * 30} ${-40 - Math.abs(Math.sin(t * 9 + k)) * 20} ${-10 + k * 30} -50 ${-20 + k * 30} -6 Z`} fill={RED} />)}
      <path d="M -130 -180 L 130 -180 L 110 -330 L -110 -330 Z" fill={T3} stroke={INK} strokeWidth={5} />
      <path d={`M -112 -330 C -80 ${-370 - Math.sin(t * 4) * 12} 80 ${-370 - Math.cos(t * 4) * 12} 112 -330`} fill={PAPER} stroke={INK} strokeWidth={4} />
      {[-80, 0, 70].map((sx, i) => <path key={i} d={`M ${sx} -380 C ${sx + 20} -440 ${sx - 20} -480 ${sx + 6} ${-540 - Math.sin(t * 2 + i) * 20}`} stroke={PAPER} strokeWidth={3} fill="none" opacity={0.7} />)}
      <path d="M 100 -300 C 120 -260 116 -220 124 -180" stroke={PAPER} strokeWidth={10} strokeLinecap="round" fill="none" />
    </g>
    <Floor y={1400} tone={T1} />
    {/* His chair, the glass on it. */}
    <Chair x={780} y={1620} s={0.95} />
    {(() => {
      const gx = 780 - glass * 120, gy = 1350 + glass * 20, rot = tip * 95;
      return (
        <g transform={`translate(${gx} ${gy}) rotate(${rot})`}>
          <SteelGlass x={0} y={0} s={0.8} level={full ? 0.96 : 0.6} />
        </g>
      );
    })()}
    {pills && tip < 0.5 && <Pills x={850} y={1356} s={0.9} />}
    {/* Spilled milk running into a child's footprints, toward the courtyard. */}
    {tip > 0.5 && <path d={`M 760 1400 C 720 ${1420 + prints * 40} 680 ${1440 + prints * 60} ${640 - prints * 60} ${1460 + prints * 80}`} stroke={PAPER} strokeWidth={30} strokeLinecap="round" fill="none" />}
    {tip > 0.5 && <ellipse cx={700} cy={1470} rx={60 + prints * 90} ry={18 + prints * 22} fill={PAPER} stroke={INK} strokeWidth={3} />}
    {Array.from({ length: Math.floor(prints * 7) }).map((_, i) => {
      const fx = 560 - i * 92, fy = 1560 + i * 52, sd = i % 2 ? 1 : -1;
      return (
        <g key={i} transform={`translate(${fx} ${fy + sd * 22}) rotate(-58) scale(1.9)`}>
          <path d="M 0 -30 C 14 -30 18 -12 16 4 C 14 22 8 30 0 30 C -8 30 -12 20 -12 6 C -12 -12 -12 -30 0 -30 Z" fill={PAPER} stroke={INK} strokeWidth={1.5} />
          {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={-10 + k * 6} cy={-38 + Math.abs(k - 1) * 2.5} r={4.6 - k * 0.6} fill={PAPER} stroke={INK} strokeWidth={1} />)}
        </g>
      );
    })}
    {sunita === 'back' && <BackOf x={300} y={1700} s={1.25} veil />}
    {sunita === 'turned' && <Bust x={300} y={1260} s={1.25} hair="sari" sindoor bindi mood="scared" look={0.8} t={t} id="kitS" cloth={T2} />}
  </g>
);

// The glass close: milk trembling; something under the surface laughing.
export const GlassClose: React.FC<{ t: number; face: number }> = ({ t, face }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <LampRings x={540} y={900} n={14} op={0.45} />
    <SteelGlass x={540} y={1500} s={3.4} level={0.96} />
    <g opacity={face}>
      {[-1, 1].map((sd) => <ellipse key={sd} cx={540 + sd * 50} cy={986} rx={18} ry={9} fill={INK} />)}
      <path d="M 500 1002 C 520 1014 560 1014 580 1002" stroke={INK} strokeWidth={4} fill="none" />
    </g>
    {[0, 1, 2].map((k) => <ellipse key={k} cx={540} cy={990} rx={40 + ((t * 80 + k * 50) % 150)} ry={6 + ((t * 16 + k * 10) % 30)} fill="none" stroke={INK} strokeWidth={2} opacity={0.6} />)}
  </g>
);

// ---------- 0:15 Day 2: the locked room ----------

// The room's door with a hasp and a padlock. knock 0..1 shakes it from inside; open swings it.
export const LockedDoor: React.FC<{ t: number; night: boolean; knock?: number; shut?: number; ramesh?: boolean }> = ({ t, night, knock = 0, shut = 1, ramesh = false }) => (
  <g transform={`translate(${jitter('ld', t, knock * 10)} 0)`}>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1560} seed="ld" tone={night ? INK : T1} />
    <Arch x={220} y={200} w={640} h={1360} fill={INK} id="ld">
      <rect x={250} y={420} width={290} height={1140} fill={T2} stroke={PAPER} strokeWidth={5} />
      <rect x={540} y={420} width={290} height={1140} fill={T2} stroke={PAPER} strokeWidth={5} />
      {[0, 1].map((r) => [270, 560].map((dx) => <rect key={`${r}${dx}`} x={dx} y={460 + r * 540} width={250} height={480} fill="none" stroke={PAPER} strokeWidth={3} />))}
    </Arch>
    {/* Hasp and padlock. */}
    <g transform="translate(540 1000)">
      <rect x={-100} y={-26} width={200} height={52} rx={8} fill={T1} stroke={PAPER} strokeWidth={4} />
      <g transform={`translate(0 ${30 + (1 - shut) * 40}) rotate(${(1 - shut) * 30})`}>
        <path d="M -36 0 L -36 -40 C -36 -84 36 -84 36 -40 L 36 0" stroke={PAPER} strokeWidth={14} fill="none" />
        <rect x={-60} y={0} width={120} height={110} rx={14} fill={T3} stroke={INK} strokeWidth={5} />
        <circle cx={0} cy={44} r={12} fill={INK} />
        <path d="M 0 52 L 0 80" stroke={INK} strokeWidth={8} />
      </g>
    </g>
    {knock > 0 && [0, 1, 2].map((k) => <path key={k} d={`M ${540 - 260 - k * 30} ${900 - k * 40} l -40 -20 M ${540 + 260 + k * 30} ${900 - k * 40} l 40 -20`} stroke={PAPER} strokeWidth={5} opacity={knock * (1 - k * 0.3)} />)}
    <Floor y={1560} tone={night ? INK : T1} />
    {ramesh && <Bust x={190} y={1500} s={1.0} hair="short" moustache mood={night ? 'scared' : 'angry'} look={0.8} t={t} id="ldR" cloth={T1} />}
  </g>
);

// Ramesh puts the khadaun inside; the bare floor.
export const KhadaunInside: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1300} seed="kin" />
    <Floor y={1300} tone={T2} />
    <Khadaun x={620} y={1640} s={1.8} t={t} phase={0} stand />
    <Bust x={250} y={1100} s={1.15} hair="short" moustache mood="angry" look={0.8} lookY={0.6} t={t} id="kinR" cloth={T1} />
  </g>
);

// The room, open at midnight: nothing there; two clean marks in the dust where the khadaun were.
export const EmptyRoom: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1300} seed="er" tone={INK} />
    <rect x={640} y={360} width={300} height={360} fill={T3} stroke={PAPER} strokeWidth={6} />
    {[715, 790, 865].map((bx) => <rect key={bx} x={bx - 8} y={360} width={16} height={360} fill={INK} />)}
    <path d="M 640 720 L 940 720 L 1080 1500 L 300 1500 Z" fill={T3} opacity={0.35} />
    <Floor y={1300} tone={T1} />
    {[[560, 1520], [700, 1520]].map(([mx, my], i) => <rect key={i} x={mx} y={my} width={110} height={30} rx={8} fill="none" stroke={PAPER} strokeWidth={3} strokeDasharray="8 6" />)}
    <path d={`M 0 ${1500 + Math.sin(t) * 4} L 1080 1500`} stroke={PAPER} strokeWidth={1} opacity={0.2} />
  </g>
);

// The wall: the plaster bulges out into his face.
export const WallFace: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g transform={`translate(540 960) scale(${1 + p * 0.12}) translate(-540 -960)`}>
    <PlasterWall x={0} y={0} w={1080} h={1920} seed="wf" />
    <g opacity={ease(p)}>
      <ellipse cx={540} cy={900} rx={300} ry={400} fill={T3} stroke={PAPER} strokeWidth={3} opacity={0.6} />
      <g transform="translate(540 940) scale(1.9)">
        <ellipse cx={0} cy={0} rx={110} ry={140} fill={PAPER} stroke={INK} strokeWidth={4} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${20 + i * 7} -140 C ${50 + i * 6} -60 ${50 + i * 6} 60 ${20 + i * 6} 140`} stroke={INK} strokeWidth={1.2 + i * 0.3} fill="none" />)}
        {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 40} cy={-20} rx={26} ry={18} fill={INK} />)}
        <path d="M 0 -10 L -10 40 L 10 44" stroke={INK} strokeWidth={4} fill="none" />
        <path d="M -40 80 C -20 100 20 100 40 80 C 20 110 -20 110 -40 80 Z" fill={INK} />
        <path d="M -46 66 C -26 54 26 54 46 66" stroke={INK} strokeWidth={6} fill="none" />
      </g>
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return <path key={i} d={`M ${540 + Math.cos(a) * 230} ${940 + Math.sin(a) * 300} L ${540 + Math.cos(a + 0.1) * 380} ${940 + Math.sin(a + 0.1) * 470}`} stroke={PAPER} strokeWidth={3} />;
      })}
    </g>
  </g>
);

// ---------- 0:40 Day 3: the mirror ----------

export const ChinuMirror: React.FC<{ t: number; who: 'chinu' | 'sunita' }> = ({ t, who }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1500} seed="cm" />
    <WallMirror x={760} y={760} w={420} h={600} slip={0} id="cm3" />
    <Floor y={1500} tone={T2} />
    {who === 'chinu' ? <Bust x={300} y={1300} s={1.2} hair="plaits" child look={0.9} mood="neutral" t={t} id="cmC" cloth={T3} />
      : <Bust x={300} y={1240} s={1.2} hair="sari" sindoor bindi mood="worried" look={0.6} t={t} id="cmS" cloth={T2} />}
  </g>
);

// Sunita lifts the cloth: her reflection, and behind it a little girl standing upside down.
export const MirrorGirl: React.FC<{ t: number; slip: number; girl: number }> = ({ t, slip, girl }) => (
  <g transform={`translate(540 860) scale(${1 + girl * 0.08}) translate(-540 -860)`}>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1560} seed="mg" />
    <Niche x={120} y={700} s={0.7} t={t} id="mg" lit={false} />
    <WallMirror x={560} y={820} w={560} h={780} slip={slip} id="mg">
      <g opacity={girl}><GhostGirl x={150} y={-280} s={0.9} flip t={t} /></g>
      <Bust x={-60} y={80} s={1.05} hair="sari" sindoor bindi mood={girl > 0.5 ? 'scared' : 'worried'} look={0} t={t} id="mgS" cloth={T2} blink={false} />
    </WallMirror>
    <Floor y={1560} tone={T2} />
  </g>
);

// What's behind her when she turns: the corridor, empty.
export const EmptyBehind: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1500} seed="eb" />
    <Arch x={300} y={300} w={480} h={1200} fill={INK} id="eb" />
    <Niche x={150} y={760} s={0.7} t={t} id="eb" />
    <Floor y={1500} tone={T1} />
  </g>
);

// ---------- 1:00 Day 4: eight pills ----------

export const StripClose: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`translate(${jitter('sc', t, 3)} 0)`}>
    <rect width={1080} height={1920} fill={T1} />
    <LampRings x={540} y={600} n={10} op={0.4} />
    <path d="M -100 2000 C 100 1600 280 1380 360 1300 L 520 1460 C 420 1560 260 1760 160 2000 Z" fill={T2} stroke={PAPER} strokeWidth={5} />
    <PillStrip x={560} y={1060} s={2.4} rot={-12} empty={8} />
    {[0, 1, 2, 3].map((k) => (
      <path key={k} d={`M ${360 + k * 60} 1330 C ${380 + k * 60} 1240 ${400 + k * 56} 1200 ${430 + k * 50} 1190`} stroke={PAPER} strokeWidth={44} strokeLinecap="round" fill="none" />
    ))}
    {[0, 1, 2, 3].map((k) => <path key={`o${k}`} d={`M ${360 + k * 60} 1330 C ${380 + k * 60} 1240 ${400 + k * 56} 1200 ${430 + k * 50} 1190`} stroke={INK} strokeWidth={3} fill="none" />)}
  </g>
);

export const KamlaBag: React.FC<{ t: number; push: number }> = ({ t, push }) => (
  <g transform={`translate(540 1100) scale(${1 + push * 0.2}) translate(-540 -1100)`}>
    <rect width={1080} height={1920} fill={INK} />
    <LampRings x={300} y={700} n={10} op={0.35} />
    <path d="M 260 1000 C 300 860 780 860 820 1000" stroke={PAPER} strokeWidth={16} fill="none" />
    <path d="M 200 1000 L 880 1000 L 840 1500 L 240 1500 Z" fill={T2} stroke={PAPER} strokeWidth={6} />
    <path d="M 200 1000 L 880 1000 L 860 1080 L 220 1080 Z" fill={T1} stroke={PAPER} strokeWidth={4} />
    <g transform="translate(560 1010) rotate(-8)">
      <PillStrip x={0} y={-60} s={1.0} empty={10} torn />
    </g>
    <rect x={200} y={1000} width={680} height={40} fill={T1} />
    <circle cx={540} cy={1180} r={20} fill={PAPER} stroke={INK} strokeWidth={4} />
  </g>
);

// Amma waters the tulsi: the water turns red on the earth and she covers it with her hand. Behind her,
// faint, his soul points at the tulsi.
export const RedWater: React.FC<{ t: number; red: number; cover: number; soul?: boolean }> = ({ t, red, cover, soul = true }) => (
  <g>
    <rect width={1080} height={1920} fill={PAPER} />
    {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={0} y1={60 + i * 30} x2={1080} y2={60 + i * 30} stroke={INK} strokeWidth={Math.max(0.6, 3.2 - i * 0.2)} />)}
    <rect x={0} y={1200} width={1080} height={720} fill={T3} />
    <line x1={0} y1={1200} x2={1080} y2={1200} stroke={INK} strokeWidth={5} />
    {soul && <g opacity={0.45}><Soul x={190} y={1180} s={0.62} t={t} point={1} /></g>}
    <Tulsi x={620} y={1260} s={1.3} t={t} />
    <ellipse cx={620} cy={1330} rx={260} ry={60} fill={T2} stroke={INK} strokeWidth={4} />
    <ellipse cx={620} cy={1330} rx={60 + red * 170} ry={14 + red * 40} fill={RED} opacity={0.75 * red} />
    <g transform="translate(860 1150)">
      <path d="M -40 -60 C -70 -40 -64 0 -30 6 C 0 4 10 -30 -6 -60 Z" fill={T2} stroke={PAPER} strokeWidth={3} />
      {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={-60 - i * 18} cy={-10 + i * 30 + ((t * 120) % 30)} r={5} fill={PAPER} stroke={INK} strokeWidth={1.5} />)}
    </g>
    {cover > 0 && (
      <g transform={`translate(${620 + (1 - cover) * 160} ${1240 + cover * 70})`}>
        <path d="M -90 40 C -100 -20 -60 -60 0 -60 C 70 -60 110 -20 100 40 Z" fill={PAPER} stroke={INK} strokeWidth={4} />
        {[-50, -20, 10, 40].map((fx) => <path key={fx} d={`M ${fx} -50 L ${fx + 6} 30`} stroke={INK} strokeWidth={2.5} />)}
        {[0, 1, 2, 3, 4].map((k) => <path key={`w${k}`} d={`M -80 ${-30 + k * 12} C -40 ${-36 + k * 12} 40 ${-36 + k * 12} 90 ${-30 + k * 12}`} stroke={INK} strokeWidth={1.4} fill="none" />)}
        <path d="M 100 30 C 180 20 240 -40 300 -120" stroke={PAPER} strokeWidth={60} strokeLinecap="round" fill="none" />
        <path d="M 100 30 C 180 20 240 -40 300 -120" stroke={T3} strokeWidth={50} strokeLinecap="round" fill="none" />
      </g>
    )}
  </g>
);

// ---------- 1:33 Night 4 ----------

export const SunitaWakes: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <PlasterWall x={0} y={0} w={1080} h={1400} seed="sw" tone={INK} />
    <g transform="translate(820 520)">
      <circle r={110} fill={T3} stroke={PAPER} strokeWidth={6} />
      {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 92} y1={Math.sin(a) * 92} x2={Math.cos(a) * 104} y2={Math.sin(a) * 104} stroke={INK} strokeWidth={4} />; })}
      <path d="M 0 0 L 52 -30 M 0 0 L 0 -78" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <circle r={8} fill={INK} />
    </g>
    <rect x={0} y={1400} width={1080} height={520} fill={T2} />
    <path d="M -40 1500 C 200 1420 700 1420 1120 1500 L 1120 1920 L -40 1920 Z" fill={T3} stroke={INK} strokeWidth={5} />
    <Bust x={420} y={1160} s={1.4} hair="sari" sindoor bindi mood="scared" look={0.7} t={t} id="swS" cloth={T2} blink={false} />
  </g>
);

// Sunita bent over the milk; then his whisper at her ear: a dark profile right behind her.
export const SunitaEar: React.FC<{ t: number; him: number }> = ({ t, him }) => (
  <g>
    <rect width={1080} height={1920} fill={T1} />
    <Bust x={560} y={1000} s={2.2} hair="sari" sindoor bindi mood="scared" look={-0.8} lookY={0.7} t={t} id="seS" cloth={T2} blink={false} />
    <g transform={`translate(${-260 + him * 330} 760)`} opacity={him}>
      <path d="M 0 -300 C 120 -300 200 -220 210 -110 L 250 -60 L 214 -40 L 230 0 L 206 16 C 210 60 190 110 140 130 L 120 300 L -200 300 L -200 -300 Z" fill={INK} stroke={PAPER} strokeWidth={4} />
      <circle cx={150} cy={-90} r={10} fill={RED} />
    </g>
  </g>
);

// ⚡ The black figure in the chair sits bolt upright, milk running from its mouth.
export const ChairFigure: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <ScareFace t={t} p={p} milk={1} />
  </g>
);

// ---------- 2:08 Under the tulsi ----------

export const TulsiNight: React.FC<{ t: number; chinu: boolean; kamla: number; point?: number }> = ({ t, chinu, kamla, point = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    {Array.from({ length: 14 }).map((_, i) => <line key={i} x1={0} y1={60 + i * 34} x2={1080} y2={60 + i * 34} stroke={PAPER} strokeWidth={Math.max(0.5, 2.4 - i * 0.15)} opacity={0.5} />)}
    <circle cx={860} cy={240} r={70} fill={PAPER} stroke={INK} strokeWidth={5} />
    <rect x={0} y={520} width={1080} height={640} fill={T1} />
    {[200, 540, 880].map((ax, i) => <Arch key={ax} x={ax - 120} y={640} w={240} h={520} fill={INK} id={`tn${i}`} />)}
    <rect x={0} y={1160} width={1080} height={760} fill={T2} />
    <line x1={0} y1={1160} x2={1080} y2={1160} stroke={PAPER} strokeWidth={5} />
    <Tulsi x={620} y={1300} s={1.15} t={t} />
    <ellipse cx={620} cy={1340} rx={240} ry={56} fill={INK} stroke={PAPER} strokeWidth={3} />
    {chinu && <Bust x={300} y={1480} s={1.0} hair="plaits" child look={0.9} mood="neutral" t={t} id="tnC" cloth={T3} />}
    {chinu && point > 0 && <path d={`M 400 1640 C 460 ${1600 - point * 60} 520 ${1560 - point * 80} 560 ${1500 - point * 80}`} stroke={PAPER} strokeWidth={22} strokeLinecap="round" fill="none" />}
    {kamla > 0 && <g opacity={kamla}><Bust x={880} y={1500} s={0.95} hair="open" earrings bindi mood="worried" look={-0.8} t={t} id="tnK" cloth={T2} /></g>}
  </g>
);

// Close on the earth under the tulsi: it swells, an anklet rings inside it, five little fingertips
// press up from below; then the hand comes out and takes Kamla's ankle.
export const Soil: React.FC<{ t: number; swell: number; marks: number; grab: number }> = ({ t, swell, marks, grab }) => (
  <g transform={`translate(${jitter('soil', t, grab * 14)} 0)`}>
    <rect width={1080} height={1920} fill={INK} />
    <path d="M 160 0 L 920 0 L 900 760 L 180 760 Z" fill={PAPER} stroke={INK} strokeWidth={5} />
    <path d="M 600 0 L 920 0 L 900 760 L 580 760 Z" fill={T3} />
    <path d="M 420 760 L 420 520 C 420 420 660 420 660 520 L 660 760 Z" fill={INK} stroke={PAPER} strokeWidth={5} />
    <path d="M 230 140 C 300 120 360 160 390 220 L 340 300 C 300 260 250 250 220 260 Z" fill="url(#wcBrick)" stroke={INK} strokeWidth={3} />
    {[[260, 60], [520, 90], [760, 140], [340, 380]].map(([cx, cy], i) => <path key={i} d={`M ${cx} ${cy} l 20 40 l -10 30 l 24 50`} stroke={INK} strokeWidth={2} fill="none" />)}
    <rect x={140} y={0} width={800} height={40} fill={T2} stroke={PAPER} strokeWidth={4} />
    {[[300, 860, 20], [760, 900, -30], [460, 1500, 60]].map(([lx, ly, a], i) => <ellipse key={`lf${i}`} cx={lx} cy={ly} rx={26} ry={12} transform={`rotate(${a} ${lx} ${ly})`} fill={PAPER} stroke={INK} strokeWidth={2} />)}
    <path d="M 0 760 L 1080 760 L 1080 1920 L 0 1920 Z" fill={T2} />
    <ellipse cx={540} cy={1100 - swell * 50} rx={380 + swell * 40} ry={120 + swell * 120} fill={T1} stroke={PAPER} strokeWidth={4} />
    {Array.from({ length: 9 }).map((_, i) => {
      const a = (i / 9) * Math.PI * 2;
      return <path key={i} d={`M ${540 + Math.cos(a) * 60} ${1100 - swell * 50 + Math.sin(a) * 30} L ${540 + Math.cos(a) * (150 + swell * 200)} ${1100 - swell * 50 + Math.sin(a) * (60 + swell * 120)}`} stroke={PAPER} strokeWidth={3} opacity={swell} />;
    })}
    {[[-80, -20, -14], [-40, -46, -4], [0, -50, 4], [40, -40, 12], [-112, 30, -40]].map(([mx, my, a], i) => {
      const m = Math.min(1, Math.max(0, marks * 5 - i));
      return (
        <g key={i} transform={`translate(${540 + mx * 1.6} ${1080 + my * 1.6}) rotate(${a}) scale(1.4)`} opacity={m}>
          <ellipse cx={0} cy={0} rx={16} ry={28} fill={T3} stroke={PAPER} strokeWidth={3} />
          <ellipse cx={3} cy={6} rx={12} ry={20} fill={INK} opacity={0.5} />
        </g>
      );
    })}
    {grab > 0 && (
      <g>
        <OldFeet x={700} y={1720} s={0.85} t={t} mud={0} female puddle={0} />
        <g transform={`translate(${590} ${1560 + (1 - grab) * 260}) rotate(28) scale(2.5)`}>
          <path d="M -40 140 L -34 10 C -44 -10 -44 -30 -34 -40 L 34 -40 C 44 -30 44 -10 38 10 L 40 140 Z" fill={INK} stroke={PAPER} strokeWidth={3} />
          {[-24, -8, 8, 24].map((fx, i) => {
            const len = [56, 66, 62, 50][i], bend = grab * 46;
            return <path key={i} d={`M ${fx} -36 C ${fx} ${-36 - len * 0.5} ${fx + bend * 0.5} ${-36 - len} ${fx + bend} ${-36 - len + bend * 0.7}`} stroke={INK} strokeWidth={16} strokeLinecap="round" fill="none" />;
          })}
          {[-24, -8, 8, 24].map((fx, i) => {
            const len = [56, 66, 62, 50][i], bend = grab * 46;
            return <path key={`h${i}`} d={`M ${fx - 4} -40 C ${fx - 4} ${-36 - len * 0.5} ${fx + bend * 0.5 - 4} ${-36 - len} ${fx + bend - 2} ${-36 - len + bend * 0.7}`} stroke={PAPER} strokeWidth={2} fill="none" />;
          })}
          <path d="M -36 -6 C -62 -20 -68 -44 -62 -60" stroke={INK} strokeWidth={16} strokeLinecap="round" fill="none" />
          {[[-10, 20], [14, 70], [-20, 100]].map(([mx, my], i) => <path key={`m${i}`} d={`M ${mx - 10} ${my} C ${mx - 4} ${my - 6} ${mx + 4} ${my - 6} ${mx + 10} ${my}`} stroke={PAPER} strokeWidth={2} fill="none" />)}
        </g>
      </g>
    )}
  </g>
);

// ---------- 2:42 Morning: Amma's secret ----------

// Amma's old hands pressing the earth flat, the silver anklet in them; push it back under.
export const AmmaHands: React.FC<{ t: number; press: number; stop: boolean }> = ({ t, press, stop }) => (
  <g>
    <rect width={1080} height={1920} fill={PAPER} />
    <rect x={0} y={0} width={1080} height={800} fill={T3} />
    <path d="M 200 0 L 880 0 L 860 640 L 220 640 Z" fill={PAPER} stroke={INK} strokeWidth={5} />
    <rect x={0} y={800} width={1080} height={1120} fill={T2} />
    <ellipse cx={540} cy={1160} rx={420} ry={150} fill={T1} stroke={PAPER} strokeWidth={4} />
    <g opacity={1 - press * 0.7}><Payal x={540} y={1160 + press * 40} s={1.4} rot={-8} /></g>
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${540 + sd * 220 + (stop ? 0 : Math.sin(t * 5) * 8 * sd)} ${1060 + press * 40})`}>
        <path d="M -90 60 C -110 -20 -80 -80 0 -80 C 80 -80 110 -20 90 60 Z" fill={PAPER} stroke={INK} strokeWidth={4} />
        {[-50, -20, 10, 40].map((fx) => <path key={fx} d={`M ${fx} -70 C ${fx - 6} -20 ${fx + 4} 20 ${fx} 50`} stroke={INK} strokeWidth={2.5} fill="none" />)}
        {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M -80 ${-40 + k * 14} C -40 ${-46 + k * 14} 40 ${-46 + k * 14} 80 ${-40 + k * 14}`} stroke={INK} strokeWidth={1.4} fill="none" />)}
        <path d={`M ${sd * 40} -70 C ${sd * 160} -200 ${sd * 260} -380 ${sd * 300} -600`} stroke={PAPER} strokeWidth={90} strokeLinecap="round" fill="none" />
        <path d={`M ${sd * 40} -70 C ${sd * 160} -200 ${sd * 260} -380 ${sd * 300} -600`} stroke={T3} strokeWidth={80} strokeLinecap="round" fill="none" />
        {[[-40, 10, 20], [30, 30, 16], [0, -30, 14]].map(([mx, my, r], i) => <ellipse key={i} cx={mx} cy={my} rx={r} ry={r * 0.6} fill={INK} />)}
      </g>
    ))}
  </g>
);

export const ChinuMorning: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={PAPER} />
    {Array.from({ length: 16 }).map((_, i) => <line key={i} x1={0} y1={60 + i * 30} x2={1080} y2={60 + i * 30} stroke={INK} strokeWidth={Math.max(0.6, 3.2 - i * 0.18)} />)}
    <rect x={0} y={1200} width={1080} height={720} fill={T3} />
    <BackOf x={820} y={1560} s={1.2} veil />
    <Bust x={340} y={1180} s={1.5} hair="plaits" child look={0.8} mood="neutral" t={t} id="cmo" cloth={T3} />
  </g>
);

export { Diya };
