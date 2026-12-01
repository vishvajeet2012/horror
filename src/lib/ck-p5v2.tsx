// Story 6 (चौथा कंधा) Part 5 v2 "कलश" shots (script: story6/scriptStory/part05-script.md). New looks only; the v1
// finale's exports in ck-p5.tsx stay untouched (Part 6 reuses them). Bhor on the stairs with Chutki asleep, the shut
// door with lamplight under it, Maa facing the wall among glass, the cold corridor where every breath shows but
// Papa's (JS1), Papa's half-dark face (one grey eye, ash on the lips), the silent feet-turning, Chutki by the wall
// with the broken thread at the quilt's edge, the clock, the thread pulled tight into the dark, the bier in the room
// with the pret at its empty fourth corner winding Chutki's thread round the pole (JS2, the face crumbling to ash),
// the bare wrist, and Papa behind Maa with the ash creeping back to his lip. Each returns SVG for a 1080x1920 frame;
// t = seconds. Papa never breathes vapour; his shadow is never shown or pointed at.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { ManFace } from './kp-people';
import { Hand } from './sr';
import { Zoom } from './ut-p1';
import { Glow } from './ut-p4';
import { Ash } from './ck-t';
import { Breath } from './ck-p1';
import { ArthiRoom } from './ck-p5';

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (p: number) => { const q = clamp01(p); return q * q * (3 - 2 * q); };

const CAP = '#2a2f3a', CAP2 = '#3a404d';
const SAREE = '#4a3034', SAREE_EDGE = '#7a6034';
const PAPA_HAIR = '#4a4640';
const QUILT = '#5a2034', QUILT_EDGE = '#7a3048';
const ASH = '#8f8a82';

// ---------- Small things ----------

// Manu's woollen cap, centred on a ManFace head at scale 1 (same shape as ck-p3 / ck-p5).
const Cap: React.FC = () => (
  <g>
    <path d="M -152 -46 C -160 -236 160 -236 152 -46 Q 0 -86 -152 -46 Z" fill={CAP} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-120 + i * 30} -200 L ${-128 + i * 32} -60`} stroke="#1c2029" strokeWidth={5} opacity={0.55} />)}
    <path d="M -156 -60 Q 0 -100 156 -60 L 158 -18 Q 0 -60 -158 -18 Z" fill={CAP2} />
  </g>
);

// A rope cot (khaat) in side view; origin = middle of the frame top.
const Khaat: React.FC<{ w?: number }> = ({ w = 700 }) => (
  <g>
    {[-1, 1].map((sd) => <rect key={sd} x={sd * (w / 2 - 20) - 14} y={-6} width={28} height={150} fill="#3a2614" />)}
    <rect x={-w / 2} y={-14} width={w} height={34} rx={6} fill="#4a321c" />
    <g stroke="#7a6040" strokeWidth={3} opacity={0.7}>
      {Array.from({ length: Math.round(w / 34) }).map((_, i) => <path key={i} d={`M ${-w / 2 + 10 + i * 34} -10 l 18 26`} />)}
    </g>
  </g>
);

// Manu from behind (cap on), shoulders up.
const ManuBack: React.FC<{ x: number; y: number; s?: number; t: number; breath?: boolean }> = ({ x, y, s = 1, t, breath = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -220 260 Q -210 40 -60 0 Q 0 -10 60 0 Q 210 40 220 260 Z" fill="#141820" />
    <ellipse cx={0} cy={-80} rx={112} ry={126} fill="#0f1218" />
    <path d="M -114 -75 Q -106 -228 0 -234 Q 106 -228 114 -75 Q 0 -106 -114 -75 Z" fill={CAP} />
    <path d="M -114 -75 Q 0 -106 114 -75 L 116 -44 Q 0 -76 -116 -44 Z" fill={CAP2} />
    {breath && <Breath t={t} x={-90} y={-60} s={0.9} every={2.9} seed={1.3} dir={-1} />}
  </g>
);

// A small brass diya with its flame; origin = the flame's base.
const Diya: React.FC<{ x: number; y: number; s?: number; t: number; id: string }> = ({ x, y, s = 1, t, id }) => {
  const f = 0.85 + 0.15 * noise2D(`${id}f`, t * 7, 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -46 6 Q 0 44 46 6 Z" fill="#9a6a2a" />
      <ellipse cx={0} cy={6} rx={46} ry={10} fill="#c08a3a" />
      <path d={`M 0 4 C ${-10 * f} -12 ${-6 * f} -40 0 ${-58 * f} C ${6 * f} -40 ${10 * f} -12 0 4 Z`} fill="#ffcf6a" />
      <path d={`M 0 2 C -4 -8 -3 -22 0 ${-32 * f} C 3 -22 4 -8 0 2 Z`} fill="#fff4c8" />
    </g>
  );
};

// A sleeping child's head (Chutki), side-on, eyes shut; origin = the head's centre.
const SleepHead: React.FC<{ x: number; y: number; s?: number; t: number; breath?: boolean; seed?: number }> = ({ x, y, s = 1, t, breath = true, seed = 0.4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={70} ry={78} fill="#8a5c44" />
    <path d="M -72 10 Q -80 -84 0 -86 Q 74 -84 72 -10 Q 30 -60 -20 -50 Q -50 -40 -72 10 Z" fill="#0f0c0a" />
    <path d="M 10 8 Q 26 16 42 8" stroke="#1a0e08" strokeWidth={5} fill="none" />
    <path d="M 30 44 Q 40 48 50 44" stroke="#4a2a1c" strokeWidth={4} fill="none" />
    {breath && <Breath t={t} x={70} y={40} s={0.5} every={2.6} seed={seed} />}
  </g>
);

// ---------- Bhor ----------

// Before dawn, the stairwell, cold blue: Manu on a step from behind, Chutki asleep on his shoulder wrapped in her
// quilt (feet covered). Both breathe vapour. p pushes in.
export const SeedhiBhor: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1.02 + p * 0.06} cx={540} cy={1150}>
    <rect width={1080} height={1920} fill="#0b111c" />
    <rect x={720} y={180} width={140} height={520} fill="#22324e" opacity={0.75} />
    <g stroke="#05070c" strokeWidth={10}>{[0, 1].map((k) => <path key={k} d={`M ${760 + k * 50} 180 V 700`} />)}</g>
    {Array.from({ length: 9 }).map((_, k) => (
      <g key={k}>
        <rect x={-40 + k * 70} y={1900 - k * 120} width={1200} height={120} fill={k % 2 ? '#0e1420' : '#111827'} />
        <rect x={-40 + k * 70} y={1900 - k * 120} width={1200} height={8} fill="#1d2a40" opacity={0.6} />
      </g>
    ))}
    <Glow id="sbg" cx={790} cy={420} r={700} opacity={0.12} color="#9fb4d6" />
    <ManuBack x={500} y={1560} s={1.15} t={t} />
    {/* Chutki on his shoulder: the quilt bundle and her small head. */}
    <path d="M 560 1440 Q 600 1290 760 1300 Q 880 1330 860 1480 Q 760 1540 600 1520 Z" fill={QUILT} />
    <path d="M 600 1330 Q 720 1290 850 1360" stroke={QUILT_EDGE} strokeWidth={10} fill="none" opacity={0.6} />
    <SleepHead x={700} y={1270} s={0.8} t={t} />
    <rect width={1080} height={1920} fill="#0a1a40" opacity={0.22} />
  </Zoom>
);

// A shut door at night, nothing but the lamplight line under it. manu 0..1: Manu (from behind, diya in hand,
// Chutki on his shoulder) comes up to it.
export const DoorLine: React.FC<{ t: number; manu?: number }> = ({ t, manu = 0 }) => {
  const fl = 0.8 + 0.2 * noise2D('dll', t * 5, 0), m = ease(manu);
  return (
    <g>
      <rect width={1080} height={1920} fill="#030304" />
      <rect x={300} y={360} width={480} height={1120} fill="#08070a" />
      <rect x={290} y={350} width={500} height={1140} fill="none" stroke="#120d0a" strokeWidth={20} />
      <rect x={300} y={1470} width={480} height={10} fill="#ffcf7a" opacity={0.75 * fl} />
      <Glow id="dlg" cx={540} cy={1520} r={420} opacity={0.16 * fl} />
      {m > 0 && (
        <g opacity={m} transform={`translate(0 ${(1 - m) * 160})`}>
          <Glow id="dlm" cx={360} cy={1500} r={520} opacity={0.3} />
          <ManuBack x={540} y={1760} s={1.05} t={t} />
          <path d="M 620 1640 Q 650 1520 780 1530 Q 860 1560 840 1680 Z" fill={QUILT} />
          <SleepHead x={720} y={1520} s={0.62} t={t} />
          <Diya x={360} y={1640} s={1.3} t={t} id="dlmd" />
        </g>
      )}
    </g>
  );
};

// The door opens a hand's width: inside, Maa sits on the floor facing the wall (from behind), the kalash before her,
// coloured glass glinting on the floor. She doesn't turn. open 0..1.
export const MaaWall: React.FC<{ t: number; open: number }> = ({ t, open }) => {
  const o = ease(open), fl = 0.8 + 0.2 * noise2D('mwl', t * 6, 0);
  const gap = lerp(0, 420, o);
  return (
    <g>
      <rect width={1080} height={1920} fill="#030304" />
      <defs><clipPath id="mwc"><rect x={540 - gap / 2} y={340} width={gap} height={1160} /></clipPath></defs>
      <g clipPath="url(#mwc)">
        <rect x={0} y={340} width={1080} height={1160} fill="#16110d" />
        <Glow id="mwg" cx={540} cy={1300} r={600} opacity={0.35 * fl} />
        {/* Wall texture. */}
        {Array.from({ length: 6 }).map((_, k) => <path key={k} d={`M 300 ${520 + k * 120} q 120 -10 240 6 t 240 -4`} stroke="#0e0a08" strokeWidth={4} fill="none" opacity={0.6} />)}
        {/* Maa from behind, sitting, the pallu over her head. */}
        <path d="M 400 1500 Q 380 1260 450 1100 Q 520 1020 600 1030 Q 690 1080 700 1260 Q 720 1420 690 1500 Z" fill={SAREE} />
        <path d="M 450 1100 Q 520 1000 600 1010 Q 680 1040 690 1120" stroke={SAREE_EDGE} strokeWidth={8} fill="none" opacity={0.5} />
        {/* The kalash before her (its red cloth just showing past her shoulder). */}
        <ellipse cx={720} cy={1380} rx={70} ry={60} fill="#6a3a1e" />
        <path d="M 652 1374 Q 660 1316 720 1312 Q 780 1316 788 1374 Q 760 1400 720 1402 Q 680 1400 652 1374 Z" fill="#8a1218" />
        {/* Broken glass bangles on the floor. */}
        {Array.from({ length: 14 }).map((_, k) => {
          const x = 380 + ((k * 73) % 330), y = 1420 + ((k * 37) % 70);
          const c = ['#c0141c', '#2a8a3a', '#d8a020', '#3a6ad8'][k % 4];
          return <path key={k} d={`M ${x} ${y} l 18 -6 l -6 12 Z`} fill={c} opacity={0.55 + 0.45 * Math.abs(noise2D(`mwgl${k}`, t * 3, 0))} />;
        })}
      </g>
      <rect x={540 - gap / 2 - 18} y={340} width={18} height={1160} fill="#1a120c" opacity={o} />
    </g>
  );
};

// ---------- JS1: the breath ----------

// The cold corridor, tight on Manu (cap, lit by the diya he holds) and Chutki asleep on his shoulder: both breathe
// vapour. At the right edge, beside him, a man's shoulder in an old sweater: no vapour there. papa 0..1 lifts that
// figure out of the dark; push 0..1 creeps in. The wall stays out of frame.
export const BreathCorridor: React.FC<{ t: number; push: number; papa: number }> = ({ t, push, papa }) => {
  const fl = 0.85 + 0.15 * noise2D('bcl', t * 7, 0);
  return (
    <Zoom z={1.05 + ease(push) * 0.18} cx={560} cy={980}>
      <rect width={1080} height={1920} fill="#050608" />
      <Glow id="bcg" cx={440} cy={1320} r={760} opacity={0.42 * fl} />
      {/* Manu, three-quarter, cap on. */}
      <ManFace cx={430} cy={920} s={1.25} t={t} id="bcm" pal="warm" eyes="wide" look={0.5} hair="#3a2c24" shadow={0.45} />
      <g transform="translate(430 920) scale(1.25)"><Cap /></g>
      <Breath t={t} x={470} y={1050} s={1.1} every={2.4} seed={0.2} />
      {/* Chutki asleep on his shoulder. */}
      <path d="M 120 1500 Q 140 1300 300 1260 Q 420 1250 470 1360 Q 420 1520 260 1560 Z" fill={QUILT} />
      <SleepHead x={250} y={1250} s={0.75} t={t} seed={1.1} />
      {/* The diya in his hand. */}
      <path d="M 440 1620 Q 450 1530 500 1500 Q 560 1490 580 1540 Q 590 1600 560 1640 Z" fill="#141820" />
      <ellipse cx={520} cy={1510} rx={46} ry={26} fill="#5a3a2a" />
      <Diya x={520} y={1490} s={1.0} t={t} id="bcd" />
      {/* Beside him, at the edge: the sweater, the line of a jaw; no breath. */}
      <g opacity={ease(papa)}>
        <path d="M 860 1920 L 880 1180 Q 960 1080 1100 1100 L 1100 1920 Z" fill="#2a303c" />
        <path d="M 900 1200 Q 980 1150 1080 1160" stroke="#3a4250" strokeWidth={14} fill="none" opacity={0.7} />
        <path d="M 1000 1080 Q 960 960 990 860 Q 1030 800 1100 800 L 1100 1090 Z" fill="#3a2a22" opacity={0.85} />
        <path d="M 990 860 Q 1030 800 1100 790" stroke={PAPA_HAIR} strokeWidth={22} fill="none" />
      </g>
      <rect width={1080} height={1920} fill="#0a1430" opacity={0.22} />
    </Zoom>
  );
};

// Papa, close, beside him: half the face in darkness; only one ash-grey eye that doesn't blink and the ash on his
// lips are lit by the diya. back 0..1: he withdraws into the dark.
export const PapaHalfDark: React.FC<{ t: number; z?: number; back?: number }> = ({ t, z = 1, back = 0 }) => {
  const b = ease(back), fl = 0.85 + 0.15 * noise2D('phl', t * 7, 0);
  const s = 1.7, cx = 540, cy = 900;
  return (
    <Zoom z={z} cx={540} cy={900}>
      <defs>
        <linearGradient id="phm" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity={0.15} />
          <stop offset="44%" stopColor="#000" stopOpacity={0.35} />
          <stop offset="56%" stopColor="#000" stopOpacity={0.95} />
          <stop offset="100%" stopColor="#000" stopOpacity={1} />
        </linearGradient>
        <radialGradient id="phv" cx="44%" cy="52%" r="60%">
          <stop offset="55%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.95} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#040506" />
      <g opacity={1 - b} transform={`translate(${540 + b * 60} ${900 + b * 30}) scale(${1 - b * 0.12}) translate(-540 -900)`}>
        <Glow id="phg" cx={300} cy={1350} r={900} opacity={0.4 * fl} />
        <ManFace cx={cx} cy={cy} s={s} t={t} id="phf" pal="warm" eyes="open" look={0.6} old hair={PAPA_HAIR} shadow={0.3} />
        {/* The lit eye: an ash-grey iris. */}
        <circle cx={cx - 56 * s + 0.6 * 12 * s} cy={cy - 36 * s} r={13 * s} fill="#8c8a86" />
        <circle cx={cx - 56 * s + 0.6 * 12 * s} cy={cy - 36 * s} r={5 * s} fill="#2a2826" opacity={0.7} />
        {/* Ash on the lips. */}
        <path d={`M ${cx - 46 * s} ${cy + 104 * s} Q ${cx} ${cy + 96 * s} ${cx + 46 * s} ${cy + 104 * s} Q ${cx + 10 * s} ${cy + 124 * s} ${cx - 46 * s} ${cy + 104 * s} Z`} fill={ASH} opacity={0.92} />
        {Array.from({ length: 10 }).map((_, k) => <circle key={k} cx={cx + (-40 + k * 9) * s} cy={cy + (112 + (k % 3) * 6) * s} r={2.2 * s} fill="#b8b2a8" opacity={0.7} />)}
        <rect width={1080} height={1920} fill="url(#phm)" />
        <rect width={1080} height={1920} fill="url(#phv)" />
      </g>
    </Zoom>
  );
};

// ---------- Night ----------

// The dark corner from above: Papa lying on his cot under a sheet, his feet toward the door (right, lamplight under
// it). Manu’s hands take the feet end and swing the whole body round, away from the door. turn 0..1. No breath.
export const TurnFeet: React.FC<{ t: number; turn: number }> = ({ t, turn }) => {
  const q = ease(turn), fl = 0.8 + 0.2 * noise2D("tfl", t * 5, 0);
  const ang = q * 180;
  return (
    <Zoom z={1.04} cx={540} cy={1000}>
      <rect width={1080} height={1920} fill="#08090c" />
      <rect x={1000} y={520} width={80} height={900} fill="#1e2e3a" />
      <rect x={992} y={520} width={10} height={900} fill="#ffd58a" opacity={0.5 * fl} />
      <Glow id="tfg" cx={180} cy={1500} r={760} opacity={0.2} />
      <g transform={`rotate(${ang} 540 980)`}>
        {/* Cot frame and rope weave, seen from above. */}
        <rect x={160} y={800} width={760} height={360} rx={10} fill="#3a2614" />
        <rect x={190} y={830} width={700} height={300} fill="#5a4026" />
        <g stroke="#7a6040" strokeWidth={4} opacity={0.6}>
          {Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M ${200 + i * 35} 830 l 30 300`} />)}
        </g>
        {/* The sheet over the body: head (left), feet (right, toward the door). */}
        <path d="M 230 900 Q 300 850 420 870 Q 640 880 820 900 Q 870 940 830 1060 Q 640 1080 420 1090 Q 300 1110 230 1060 Q 200 980 230 900 Z" fill="#b8b4a8" opacity={0.85} />
        <ellipse cx={250} cy={980} rx={70} ry={64} fill="#3a2a22" />
        <path d="M 196 950 Q 230 910 300 920" stroke={PAPA_HAIR} strokeWidth={16} fill="none" />
        {[-1, 1].map((sd) => <ellipse key={sd} cx={850} cy={980 + sd * 34} rx={26} ry={20} fill="#c8c4b8" />)}
        {/* Manu’s hands on the feet end: dark sleeves coming in from below, the hands gripping. */}
        <g opacity={q < 0.95 ? 1 : 1 - (q - 0.95) * 20}>
          {[-1, 1].map((sd) => (
            <g key={`h${sd}`}>
              <path d={`M ${880 + sd * 6} ${1240 + sd * 20} L ${860} ${1000 + sd * 46}`} stroke="#141820" strokeWidth={46} strokeLinecap="round" />
              <ellipse cx={860} cy={1000 + sd * 46} rx={30} ry={24} fill="#9a6a50" />
            </g>
          ))}
        </g>
      </g>
      <rect width={1080} height={1920} fill="#0a1430" opacity={0.25} />
    </Zoom>
  );
};

// Chutki asleep along the wall under her quilt (feet covered), farthest from the door; Manu sitting beside her,
// from behind. At the quilt's edge the end of the broken white thread (Part 4) shows; her feet stay out of frame.
export const ChutkiWall: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1.03 + p * 0.06} cx={540} cy={1250}>
    <rect width={1080} height={1920} fill="#08090d" />
    <rect x={0} y={0} width={220} height={1920} fill="#10121a" />
    <rect y={1460} width={1080} height={460} fill="#0b0a08" />
    <Glow id="cwg" cx={900} cy={1600} r={700} opacity={0.22} />
    {/* Quilt along the wall, her head at the top-left. */}
    <path d="M 220 1260 Q 260 1180 420 1190 Q 700 1200 860 1260 Q 900 1330 860 1400 Q 600 1430 240 1410 Z" fill={QUILT} />
    <path d="M 260 1200 Q 600 1180 860 1260" stroke={QUILT_EDGE} strokeWidth={10} fill="none" opacity={0.5} />
    <SleepHead x={250} y={1200} s={0.75} t={t} seed={0.9} />
    {/* The broken thread at the quilt's lower edge: a white end, frayed. */}
    <path d={`M 820 1404 q 30 22 54 18 q ${10 + Math.sin(t * 2) * 3} 4 18 -2`} stroke="#f2efe6" strokeWidth={3} fill="none" opacity={0.85} />
    <path d="M 888 1418 l 8 -6 M 888 1418 l 10 2" stroke="#f2efe6" strokeWidth={2} opacity={0.7} />
    <ManuBack x={720} y={1720} s={1.0} t={t} />
    <rect width={1080} height={1920} fill="#0a1430" opacity={0.2} />
  </Zoom>
);

// Manu against the wall, keeping watch, and the old wall clock in the niche (hands at 11:mm). mm 57..60.
export const WallClock: React.FC<{ t: number; mm: number; z?: number }> = ({ t, mm, z = 1 }) => {
  const minA = ((mm % 60) / 60) * 360, hrA = ((11 + mm / 60) % 12) / 12 * 360;
  const fl = 0.8 + 0.2 * noise2D('wcl', t * 5, 0);
  return (
    <Zoom z={z} cx={600} cy={900}>
      <rect width={1080} height={1920} fill="#07080b" />
      <rect x={560} y={360} width={380} height={420} fill="#0d0c0a" />
      <Glow id="wcg" cx={740} cy={600} r={380} opacity={0.18 * fl} />
      <g transform="translate(750 570)">
        <circle r={150} fill="#d8cfb4" opacity={0.85} />
        <circle r={150} fill="none" stroke="#3a2a18" strokeWidth={14} />
        {Array.from({ length: 12 }).map((_, k) => <path key={k} d="M 0 -132 V -112" stroke="#2a1a0e" strokeWidth={6} transform={`rotate(${k * 30})`} />)}
        <path d="M 0 0 V -80" stroke="#1a0e08" strokeWidth={12} strokeLinecap="round" transform={`rotate(${hrA})`} />
        <path d="M 0 0 V -120" stroke="#1a0e08" strokeWidth={7} strokeLinecap="round" transform={`rotate(${minA})`} />
        <circle r={10} fill="#1a0e08" />
      </g>
      {/* Manu sitting against the wall, side-on, cap on, eyes up at the clock. */}
      <ManFace cx={280} cy={1180} s={1.05} t={t} id="wcm" pal="warm" eyes="open" look={0.7} hair="#3a2c24" shadow={0.35} />
      <g transform="translate(280 1180) scale(1.05)"><Cap /></g>
      <Breath t={t} x={330} y={1300} s={0.9} every={3.0} seed={0.6} />
      <rect width={1080} height={1920} fill="#0a1430" opacity={0.22} />
    </Zoom>
  );
};

// Low on the floor by the diya: from under Chutki's quilt (left) a thin white thread runs across the boards into the
// dark (right). taut 0..1 pulls it straight; creep 0..1 drags the quilt's edge after it.
export const ThreadFloor: React.FC<{ t: number; taut: number; creep: number }> = ({ t, taut, creep }) => {
  const tt = ease(taut), c = ease(creep), sag = lerp(60, 0, tt) + Math.sin(t * 3) * (1 - tt) * 6;
  const qx = lerp(0, 90, c);
  return (
    <Zoom z={1.04} cx={540} cy={1400}>
      <rect width={1080} height={1920} fill="#050506" />
      <rect y={1200} width={1080} height={720} fill="#0d0b08" />
      {Array.from({ length: 6 }).map((_, k) => <path key={k} d={`M 0 ${1260 + k * 110} L 1080 ${1240 + k * 110}`} stroke="#171310" strokeWidth={6} />)}
      <Glow id="tfd" cx={180} cy={1500} r={620} opacity={0.32} />
      <Diya x={170} y={1560} s={1.1} t={t} id="tfdd" />
      {/* The quilt's edge, creeping right. */}
      <path d={`M -40 1300 Q ${200 + qx} 1290 ${300 + qx} 1360 Q ${320 + qx} 1440 ${260 + qx} 1500 L -40 1520 Z`} fill={QUILT} />
      {/* The thread. */}
      <path d={`M ${290 + qx} 1430 Q ${680} ${1430 + sag} 1100 1400`} stroke="#f2efe6" strokeWidth={3.2} fill="none" opacity={0.9} />
      <rect x={700} y={1100} width={380} height={820} fill="#000" opacity={0.55} />
    </Zoom>
  );
};

// ⚡ JS2 (wide): the bier inside the room for the first time (three hooded bearers, the front-right corner empty), and
// at that empty fourth corner, crouched on the floor, the pret (Papa, ash-grey) winding Chutki's thread round the
// fourth pole, as if tying her on as the fourth shoulder. crumble 0..1: the diya thrust at him, the face goes to ash
// and falls. z: the pull-back.
export const FourthCorner: React.FC<{ t: number; z: number; crumble: number }> = ({ t, z, crumble }) => {
  const c = ease(crumble), wind = t * 2.2;
  return (
    <g>
      <ArthiRoom t={t} gust={0} z={z} />
      <Zoom z={z} cx={540} cy={1180}>
        {/* The thread from Chutki's quilt (off left, low) to the fourth pole. */}
        <path d="M -60 1900 Q 420 1720 900 1590" stroke="#f2efe6" strokeWidth={3} fill="none" opacity={lerp(0.9, 0.45, c)} />
        {/* Turns of thread round the pole end. */}
        {Array.from({ length: 6 }).map((_, k) => <ellipse key={k} cx={918} cy={1572 + k * 6} rx={16} ry={5} fill="none" stroke="#f2efe6" strokeWidth={2.4} opacity={0.75} />)}
        {/* The pret, crouched at the corner, side-on (facing the pole). */}
        <g transform="translate(840 1600)">
          <path d="M -90 0 Q -110 -120 -40 -190 Q 30 -220 80 -160 Q 110 -80 90 0 Z" fill="#2a303c" />
          <path d="M 60 -120 Q 110 -80 92 -24" stroke="#2a303c" strokeWidth={30} strokeLinecap="round" fill="none" />
          {/* Ash-black hands, winding. */}
          {[0, 1].map((k) => (
            <ellipse key={k} cx={86 + Math.sin(wind + k * 3) * 10} cy={-24 + Math.cos(wind + k * 3) * 8} rx={18} ry={13} fill="#1a1816" />
          ))}
          {/* Head: crumbles. */}
          <g opacity={1 - c} transform={`translate(0 ${c * 40})`}>
            <ManFace cx={20} cy={-270} s={0.5} t={t} id="fcp" pal="phone" eyes="open" look={0.8} old hair={PAPA_HAIR} tilt={18} shadow={0.75} headOnly />
            <ellipse cx={20} cy={-270} rx={72} ry={92} fill="#6a6660" opacity={0.35} />
            {Array.from({ length: 9 }).map((_, k) => <path key={k} d={`M ${-30 + k * 12} ${-320 + (k % 3) * 30} l ${6 - (k % 2) * 12} 26`} stroke="#1a1816" strokeWidth={3} opacity={0.6} />)}
            <path d="M 8 -216 Q 30 -212 44 -218" stroke={ASH} strokeWidth={8} fill="none" />
          </g>
          {c > 0 && Array.from({ length: 46 }).map((_, k) => {
            const a = (k / 46) * Math.PI * 2, r = c * (40 + (k % 7) * 18);
            return <circle key={k} cx={20 + Math.cos(a) * r * 0.8} cy={-270 + Math.sin(a) * r * 0.5 + c * c * 220 * (0.4 + (k % 5) / 6)} r={3 + (k % 4)} fill={k % 6 ? '#8f8a82' : '#ff8a3a'} opacity={1 - c * 0.7} />;
          })}
        </g>
      </Zoom>
      <rect width={1080} height={1920} fill="#000" opacity={0.1} />
    </g>
  );
};

// ---------- The truth ----------

// Close on Maa's wrist: no bangles any more, only their pale marks. Lamplit, dark.
export const BareWrist: React.FC<{ t: number }> = ({ t }) => (
  <Zoom z={1.06} cx={540} cy={1000}>
    <rect width={1080} height={1920} fill="#080709" />
    <Glow id="bwg" cx={300} cy={1300} r={800} opacity={0.32} />
    <path d="M -40 1500 Q 300 1180 700 980 L 780 1080 Q 380 1290 40 1640 Z" fill="#9a7a62" />
    <path d="M -40 1640 Q 200 1520 300 1460 L 220 1360 Q 60 1440 -40 1500 Z" fill={SAREE} />
    {[0, 1, 2].map((k) => <path key={k} d={`M ${430 + k * 44} ${1100 - k * 24} q 40 60 30 120`} stroke="#c8a888" strokeWidth={8} fill="none" opacity={0.55} />)}
    <path d="M 560 1040 l 30 14" stroke="#a0141c" strokeWidth={3} opacity={0.7} />
    <Hand x={760} y={1010} rot={-30} s={1.2} skin="#9a7a62" />
    <rect width={1080} height={1920} fill="#000" opacity={0.18} />
  </Zoom>
);

// Papa standing behind Maa (her head and shoulder out of focus in front, the pallu fallen): his own face, wet eyes,
// lips moving; the ash starts creeping back to the corner of his mouth. ash 0..1.
export const PapaBehindMaa: React.FC<{ t: number; talk: number; ash: number }> = ({ t, talk, ash }) => {
  const a = ease(ash), s = 1.3, cx = 660, cy = 780, fl = 0.85 + 0.15 * noise2D('pbl', t * 6, 0);
  return (
    <Zoom z={1.03} cx={600} cy={900}>
      <rect width={1080} height={1920} fill="#07070a" />
      <Glow id="pbmg" cx={540} cy={1500} r={900} opacity={0.34 * fl} />
      <ManFace cx={cx} cy={cy} s={s} t={t} id="pbm" pal="warm" eyes="open" look={-0.4} old hair={PAPA_HAIR} talk={talk} shadow={0.12} />
      {[-1, 1].map((sd) => <path key={sd} d={`M ${cx + sd * 56 * s} ${cy - 20 * s} q ${sd * 6} 40 0 70`} stroke="#d8e8ff" strokeWidth={5} fill="none" opacity={0.45} />)}
      {/* The ash creeping in at the mouth's corner. */}
      <ellipse cx={cx + 40 * s} cy={cy + 108 * s} rx={lerp(2, 30, a) * s} ry={lerp(1, 14, a) * s} fill={ASH} opacity={0.2 + 0.75 * a} />
      {a > 0.2 && Array.from({ length: 8 }).map((_, k) => <circle key={k} cx={cx + (30 + k * 6) * s} cy={cy + (100 + (k % 3) * 8) * s} r={2 * s} fill="#b8b2a8" opacity={a * 0.7} />)}
      {/* Maa in front, out of focus: dark hair, the bare parting, her shoulder in the saree. */}
      <g opacity={0.92}>
        <path d="M -60 1920 Q -40 1420 120 1240 Q 260 1120 420 1160 Q 560 1240 600 1520 L 640 1920 Z" fill={SAREE} />
        <path d="M 120 1250 Q 110 1010 300 960 Q 470 990 480 1220 Q 470 1330 400 1380 L 190 1380 Q 130 1330 120 1250 Z" fill="#0d0b0a" />
        <path d="M 300 962 Q 300 1020 296 1090" stroke="#6a4a3a" strokeWidth={7} opacity={0.55} />
        <path d="M 90 1420 Q 160 1290 300 1300 Q 460 1300 520 1420" stroke={SAREE_EDGE} strokeWidth={14} fill="none" opacity={0.45} />
        <path d="M 400 1080 Q 470 1060 500 1110" stroke="#cfe0f4" strokeWidth={3} opacity={0.25} />
      </g>
      <rect width={1080} height={1920} fill="#0a1424" opacity={0.16} />
    </Zoom>
  );
};

// Papa's face on the thaali morning, close, half in shadow: ash at the corner of the lips; his unblinking eyes slide
// toward Chutki (to the right). slide 0..1.
export const PapaEyesAsh: React.FC<{ t: number; slide: number }> = ({ t, slide }) => {
  const sl = ease(slide), s = 1.5, cx = 520, cy = 900;
  return (
    <Zoom z={1.04} cx={540} cy={900}>
      <rect width={1080} height={1920} fill="#0b0f18" />
      <rect x={-40} y={300} width={320} height={900} fill="#16203a" />
      <defs>
        <linearGradient id="peam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity={0.2} />
          <stop offset="45%" stopColor="#000" stopOpacity={0.3} />
          <stop offset="60%" stopColor="#000" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.97} />
        </linearGradient>
      </defs>
      <ManFace cx={cx} cy={cy} s={s} t={t} id="pea" pal="warm" eyes="open" look={lerp(-0.6, 1, sl)} old hair={PAPA_HAIR} shadow={0.5} />
      <path d={`M ${cx - 44 * s} ${cy + 104 * s} Q ${cx - 10 * s} ${cy + 112 * s} ${cx + 30 * s} ${cy + 106 * s}`} stroke={ASH} strokeWidth={7 * s} strokeLinecap="round" fill="none" opacity={0.75} />
      {Array.from({ length: 7 }).map((_, k) => <circle key={k} cx={cx + (-36 + k * 9) * s} cy={cy + (112 + (k % 3) * 5) * s} r={2 * s} fill="#a8a29a" opacity={0.6} />)}
      <rect width={1080} height={1920} fill="url(#peam)" />
      <rect width={1080} height={1920} fill="#0a1a40" opacity={0.3} />
    </Zoom>
  );
};
