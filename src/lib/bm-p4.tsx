// Story 7 (बत्ती मत बुझाना) Part 4 "ढाणी की बत्तियाँ" SVG scenes, built directly on the Part 1 & Part 2
// vector kit (bm-p1, bm-p2): same gobar-plastered mud wall, lantern/dibri amber light, block-print razais,
// soft near-black wall shadows, and un-trembling Badki shadow.
// Visual lore (series bible & part04-script):
//  - Ramdev Kaka's five empty villagers have ZERO shadows anywhere (wall or sand); hundreds of trapped dhani
//    shadows writhe behind their mud wall instead.
//  - The sand hunter is an odhni silhouette whose edges tremble with the dibri flame (NOT Badki).
//  - Five pairs of bare feet encircle Deepu in the dibri glow, casting ONLY ONE shadow — Deepu's own.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { AMBER, ease, FogBank, Lantern, mixHex } from './ut';
import { NightSky } from './ut-p1';
import {
  Badki7,
  Dhani,
  NightWall7,
  RAZAI,
  RAZAI7,
  Room,
  Shade7,
  Sitter7,
  type Look7,
  type RazaiPal,
} from './bm-p1';

const SH = '#050302';
const BASE = 1300;
const SKIN = { dark: '#2a170d', mid: '#5a341e', lit: '#d8925a', hi: '#ffe4b0' };
const INK = '#120805';
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const nz = (key: string, t: number, i = 0) => noise2D(key, t, i);

const KAKA_PAL: RazaiPal = { base: '#4a3d24', print: '#8e7a48', edge: '#a08444' };
const RAMDEV_TEAL: RazaiPal = { base: '#1a3234', print: '#5a827c', edge: '#789e94' };
const RAMDEV_SLATE: RazaiPal = { base: '#2c2b36', print: '#6c6878', edge: '#847e92' };

// Hand-held small kerosene tin dibri: flat cylindrical tin body, brass nozzle, cotton wick, open flame.
export const Dibri4: React.FC<{
  x: number;
  y: number;
  s?: number;
  t: number;
  id: string;
  lit?: number;
  lean?: number;
  glow?: number;
  glowR?: number;
}> = ({ x, y, s = 1, t, id, lit = 1, lean = 0, glow = 1, glowR = 440 }) => {
  const f = clamp01(lit) * (0.8 + 0.2 * nz(`${id}df`, t * 14));
  const sway = lean + nz(`${id}dw`, t * 11) * 9;
  return (
    <g>
      <defs>
        <radialGradient id={`db-${id}`}>
          <stop offset="0%" stopColor={AMBER} stopOpacity={0.62} />
          <stop offset="40%" stopColor="#d87020" stopOpacity={0.22} />
          <stop offset="100%" stopColor="#d87020" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`dbt-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6c563a" />
          <stop offset="45%" stopColor="#3a2c1c" />
          <stop offset="100%" stopColor="#120c08" />
        </linearGradient>
      </defs>
      {glow > 0 && <circle cx={x} cy={y - 26 * s} r={glowR * s} fill={`url(#db-${id})`} opacity={f * glow} />}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M -38 22 H 38 L 44 86 C 44 96 -44 96 -44 86 Z" fill={`url(#dbt-${id})`} />
        <ellipse cx={0} cy={22} rx={38} ry={10} fill="#4a3c2a" />
        <path d="M -38 22 Q 0 12 38 22" stroke={AMBER} strokeOpacity={0.65 * f} strokeWidth={3} fill="none" />
        <ellipse cx={0} cy={8} rx={12} ry={5} fill="#8a6c3a" />
        <rect x={-7} y={-8} width={14} height={18} rx={4} fill="#5e4a28" />
        <rect x={-2.5} y={-18} width={5} height={14} fill="#241810" />
        {f > 0.02 && (
          <g transform={`translate(0 -16) skewX(${sway})`}>
            <path d="M 0 4 C -16 -14 -14 -46 0 -76 C 14 -46 16 -14 0 4 Z" fill="#ff9e36" opacity={0.9 * f} />
            <path d="M 0 0 C -8 -10 -7 -32 0 -52 C 7 -32 8 -10 0 0 Z" fill="#fff2c8" opacity={f} />
            <ellipse cx={0} cy={2} rx={5} ry={4} fill="#4672ff" opacity={0.35 * f} />
          </g>
        )}
      </g>
    </g>
  );
};

// Tapered forearm with amber rim lighting (matches bm-p2 Forearm2).
const Forearm4: React.FC<{ E: [number, number]; W: [number, number]; we?: number; ww?: number; k: number; side?: 1 | -1 }> = ({
  E,
  W,
  we = 38,
  ww = 26,
  k,
  side = -1,
}) => {
  const dx = W[0] - E[0];
  const dy = W[1] - E[1];
  const L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L;
  const ny = dx / L;
  const pt = (p: [number, number], w: number, sd: number) => `${p[0] + nx * w * sd} ${p[1] + ny * w * sd}`;
  return (
    <g>
      <path d={`M ${pt(E, we, 1)} L ${pt(W, ww, 1)} L ${pt(W, ww, -1)} L ${pt(E, we, -1)} Z`} fill={SKIN.mid} />
      <path d={`M ${pt(E, we * 0.55, -side)} L ${pt(W, ww * 0.55, -side)} L ${pt(W, ww, -side)} L ${pt(E, we, -side)} Z`} fill="#140a05" opacity={0.45} />
      <path d={`M ${pt(E, we * 0.92, side)} L ${pt(W, ww * 0.92, side)}`} stroke={SKIN.lit} strokeOpacity={0.85 * k} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

// Rigid empty villager in Ramdev's hut (no breathing, unblinking eyes, mechanical mouth when repeating).
const EmptyVillager4: React.FC<{
  id: string;
  x: number;
  y: number;
  s: number;
  k: number;
  lx: number;
  look: Look7;
  pal: RazaiPal;
  mouth?: number;
}> = ({ id, x, y, s, k, lx, look, pal, mouth = 0 }) => {
  const flip = lx > x;
  return (
    <g>
      <Sitter7 id={id} x={x} y={y} s={s} t={0} k={k} look={look} pal={pal} flip={flip} eyes={1.8} phase={0} bangles={look === 'veil'} />
      {mouth > 0.02 && (
        <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
          <ellipse cx={0} cy={-231} rx={7} ry={2 + 5 * mouth} fill="#0e0503" opacity={0.92} />
        </g>
      )}
    </g>
  );
};

// Frame 0 / pehra / loop seam: sleeping Munni with Badki's still seventh shadow standing guard over her.
export const PehraWall4: React.FC<{ t: number; id: string; z?: number; fx?: number; fy?: number; dim?: number; dawn?: number }> = ({
  t,
  id,
  z = 1,
  fx = 540,
  fy = 1100,
  dim = 0,
  dawn = 0,
}) => (
  <g>
    <NightWall7 t={t} id={id} lit={Math.max(0.45, 0.92 - dim)} z={z} fx={fx} fy={fy} droop={0.75} badki={1} badkiX={612} hold={false} />
    {dawn > 0 && <rect width={1080} height={1920} fill="#182644" opacity={0.18 * clamp01(dawn)} />}
  </g>
);

// Hook: looking out the dark hut window across the dhani huts glowing at 2 AM.
export const WindowDhani4: React.FC<{ t: number; p: number; z?: number }> = ({ t, p, z = 1 }) => {
  const q = ease(clamp01(p));
  const zz = lerp(1.0, z, q);
  return (
    <g>
      <g transform={`translate(540 1050) scale(${1 + q * 0.14}) translate(-540 -1050)`}>
        <Dhani t={t} p={q * 0.6} />
      </g>
      <g transform={`translate(540 960) scale(${zz}) translate(-540 -960)`}>
        <path d="M 0 0 H 1080 V 1920 H 0 Z M 130 560 V 1420 H 950 V 560 Z" fill="#060404" fillRule="evenodd" />
        <rect x={118} y={548} width={844} height={884} fill="none" stroke="#18100a" strokeWidth={24} />
        {[340, 540, 740].map((bx, i) => (
          <rect key={i} x={bx - 8} y={560} width={16} height={860} fill="#0a0706" />
        ))}
        <rect x={110} y={1420} width={860} height={46} fill="#120c08" />
        <path d="M 110 1420 H 970" stroke={AMBER} strokeOpacity={0.16} strokeWidth={4} />
      </g>
    </g>
  );
};

// Dadi shakes the hurricane lantern: nearly empty oil puddle sloshing at the bottom.
export const LanternOil4: React.FC<{ t: number; p: number; z?: number }> = ({ t, p, z = 1 }) => {
  const q = clamp01(p);
  const rock = Math.sin(t * 17) * 9 * (0.4 + 0.6 * q);
  const slosh = -Math.sin(t * 17 + 0.4) * 14;
  const f = 0.55 + 0.25 * nz('oil4', t * 14);
  const CX = 540;
  const CY = 1140;
  return (
    <g transform={`translate(540 1120) scale(${z + q * 0.14}) translate(-540 -1120)`}>
      <defs>
        <radialGradient id="oil4g" cx={CX} cy={CY} r={760} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={AMBER} stopOpacity={0.42} />
          <stop offset="42%" stopColor="#6a3a14" stopOpacity={0.22} />
          <stop offset="100%" stopColor="#040302" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="oil4tin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#261e16" />
          <stop offset="35%" stopColor="#6e5a40" />
          <stop offset="70%" stopColor="#32281e" />
          <stop offset="100%" stopColor="#120d0a" />
        </linearGradient>
        <clipPath id="oil4tank">
          <path d={`M ${CX - 245} ${CY + 230} H ${CX + 245} L ${CX + 205} ${CY + 415} H ${CX - 205} Z`} />
        </clipPath>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#040302" />
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#oil4g)" opacity={f} />
      <g transform={`translate(${CX} ${CY - 420}) rotate(${rock}) translate(${-CX} ${-(CY - 420)})`}>
        <path d={`M ${CX - 165} ${CY - 330} Q ${CX} ${CY - 580} ${CX + 165} ${CY - 330}`} stroke="#3a3026" strokeWidth={15} fill="none" />
        <rect x={CX - 185} y={CY - 360} width={370} height={68} rx={20} fill="url(#oil4tin)" />
        <ellipse cx={CX} cy={CY - 20} rx={206} ry={286} fill="rgba(255,212,130,0.14)" stroke="rgba(255,216,144,0.28)" strokeWidth={4} />
        <g transform={`translate(${CX} ${CY + 128}) skewX(${-rock * 1.4 + nz('oilw', t * 20) * 14})`}>
          <path d="M 0 0 C -18 -24 -14 -56 0 -86 C 14 -56 18 -24 0 0 Z" fill="#ffa438" opacity={0.85 * f} />
          <path d="M 0 -4 C -7 -16 -6 -36 0 -54 C 6 -36 7 -16 0 -4 Z" fill="#fff4d6" opacity={0.9 * f} />
        </g>
        {[-1, 1].map((sd) => (
          <path key={sd} d={`M ${CX + sd * 222} ${CY - 290} V ${CY + 230}`} stroke="#3a3026" strokeWidth={14} />
        ))}
        <path d={`M ${CX - 250} ${CY + 230} H ${CX + 250} L ${CX + 210} ${CY + 420} H ${CX - 210} Z`} fill="url(#oil4tin)" />
        <g clipPath="url(#oil4tank)">
          <rect x={CX - 170} y={CY + 266} width={340} height={124} rx={16} fill="#140c06" stroke="#5a4830" strokeWidth={4} />
          <path d={`M ${CX - 180} ${CY + 356 - slosh} Q ${CX} ${CY + 362 + slosh * 0.4} ${CX + 180} ${CY + 356 + slosh} V ${CY + 430} H ${CX - 180} Z`} fill="#c87822" opacity={0.78} />
          <path d={`M ${CX - 170} ${CY + 356 - slosh} Q ${CX} ${CY + 362 + slosh * 0.4} ${CX + 170} ${CY + 356 + slosh}`} stroke="#ffe090" strokeOpacity={0.75} strokeWidth={4} fill="none" />
        </g>
        {/* Dadi's arm from top edge gripping directly onto the lantern bail apex (CY - 455) */}
        <g transform={`translate(${CX} ${CY - 455})`}>
          <path d="M -38 -620 L -30 -16 L 30 -16 L 38 -620 Z" fill={RAZAI.odhni.base} />
          <path d="M -31 -22 L 31 -22" stroke={RAZAI.odhni.edge} strokeWidth={14} />
          {[0, 12, 24].map((d, i) => (
            <ellipse key={`b${i}`} cx={0} cy={-38 - d} rx={36} ry={8} fill="none" stroke={i % 2 ? '#b8202a' : '#d9b45a'} strokeWidth={6} />
          ))}
          <ellipse cx={0} cy={6} rx={48} ry={30} fill={SKIN.mid} />
          {[-26, -9, 9, 26].map((fx, i) => (
            <ellipse key={i} cx={fx} cy={26} rx={9} ry={16} fill={SKIN.mid} />
          ))}
          <path d="M -42 -4 Q 0 -24 42 -4" stroke={SKIN.lit} strokeOpacity={0.7} strokeWidth={4} fill="none" />
        </g>
      </g>
    </g>
  );
};

// Chacha trembling beside the hut door.
export const ChachaDoor4: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const shiv = Math.sin(t * 29) * 4.5;
  const k = 0.72 + 0.08 * nz('ch4', t * 6);
  return (
    <g transform={`translate(540 1120) scale(${1.05 + p * 0.08}) translate(-540 -1120)`}>
      <Room
        t={t}
        id="ch4"
        light={{ x: 180, y: 1520, k }}
        dari={false}
        wall={<Shade7 kind="pagdi" x={580 + shiv * 0.6} s={0.95} sy={2.05} t={t} i={4} />}
        front={
          <g>
            <Lantern x={180} y={1540} s={0.68} t={t} id="ch4L" lit={k} glow={0.5} />
            <g transform={`translate(${shiv} 0)`}>
              <Sitter7 id="ch4c" x={660} y={1660} s={1.15} t={t} k={k} look="pagdi" pal={RAZAI7.kambal} eyes={1.6} />
            </g>
          </g>
        }
      />
    </g>
  );
};

// Deepu lights his tin dibri and opens the door to the night dunes.
export const DibriDoor4: React.FC<{ t: number; p: number; doorOpen: number; walkOut: number }> = ({ t, p, doorOpen, walkOut }) => {
  const op = ease(clamp01(doorOpen));
  const out = ease(clamp01(walkOut));
  const k = 0.8 + 0.1 * nz('dd4', t * 7);
  const DX = 590;
  return (
    <g transform={`translate(540 1150) scale(${1 + p * 0.12}) translate(-540 -1150)`}>
      <Room
        t={t}
        id="dd4"
        light={{ x: DX, y: 1210, k }}
        door={false}
        dari={false}
        wall={
          <g>
            <rect x={680} y={530} width={350} height={BASE - 530} fill="#040710" />
            {op > 0.05 && (
              <g>
                <rect x={680} y={530} width={350 * op} height={BASE - 530} fill="#0c1428" opacity={0.75} />
                <ellipse cx={860} cy={880} rx={120 * op} ry={34} fill="#8a9ab8" opacity={0.14} />
              </g>
            )}
            <rect x={680 + 330 * op} y={530} width={Math.max(16, 350 * (1 - op * 0.85))} height={BASE - 530} fill="#140c08" />
            <Shade7 kind="bare" x={450 - out * 60} s={0.95} sy={2.0} t={t} i={2} />
          </g>
        }
        front={
          <g>
            <Sitter7 id="dd4d" x={500 + out * 90} y={1680} s={1.15} t={t} k={k} look="bare" pal={RAZAI.rust} eyes={1.4} handOut />
            <Forearm4 E={[490 + out * 90, 1470]} W={[DX, 1280]} we={26} ww={20} k={k} />
            <Dibri4 x={DX + 16} y={1200} s={0.95} t={t} id="dd4b" lit={clamp01(p * 3 + 0.25)} lean={-18 * op} glow={0.9} />
            <Lantern x={200} y={1560} s={0.7} t={t} id="dd4L" lit={k * 0.55} glow={0.35} />
          </g>
        }
      />
    </g>
  );
};

// Walking across the moonlit Thar dunes while every hut lantern stays burning at 2 AM.
export const DunesWalk4: React.FC<{ t: number; p: number; showDeepu?: boolean }> = ({ t, p, showDeepu = true }) => {
  const q = clamp01(p);
  const bob = Math.abs(Math.sin(t * 5.2)) * 12;
  const step = q * 160;
  return (
    <g>
      <Dhani t={t} p={q * 0.8} />
      {showDeepu && (
        <g transform={`translate(${240 + step} ${1490 + bob}) scale(0.95)`}>
          <Dibri4 x={135} y={-230} s={0.75} t={t} id="dw4d" lit={1} lean={-14} glow={1.05} glowR={520} />
          <Sitter7 id="dw4s" x={0} y={140} s={0.95} t={t} k={0.95} look="bare" pal={RAZAI.rust} flip eyes={1.2} handOut />
          <Forearm4 E={[20, -60]} W={[130, -160]} we={24} ww={18} k={0.95} side={1} />
        </g>
      )}
    </g>
  );
};

// Overhead sand: Deepu's shadow + SECOND trembling odhni hunter shadow out of sync + extra silent step.
export const SandShadow4: React.FC<{ t: number; p: number; other: number; stopped: boolean; extraStep: number }> = ({
  t,
  p,
  other,
  stopped,
  extraStep,
}) => {
  const q = clamp01(p);
  const walkPh = stopped ? 0 : t * 5.6;
  const hunterPh = t * 7.8;
  const stepSwing = Math.sin(walkPh) * 20;
  const shShift = Math.sin(walkPh) * 14;
  const hSway = Math.sin(hunterPh) * 26;
  const seed = Math.floor(t * 14);
  const ex = clamp01(extraStep);
  return (
    <g transform={`translate(540 1180) scale(${1.02 + q * 0.1}) translate(-540 -1180)`}>
      <defs>
        <radialGradient id="snd4g" cx={540} cy={1460} r={960} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#865828" stopOpacity={0.85} />
          <stop offset="45%" stopColor="#26180d" stopOpacity={0.92} />
          <stop offset="100%" stopColor="#040303" />
        </radialGradient>
        <filter id="snd4sh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" /></filter>
        <filter id="snd4hunt" x="-30%" y="-20%" width="160%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.05" numOctaves={2} seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={12} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="6" />
        </filter>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#040303" />
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#snd4g)" />
      <g opacity={0.26}>
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={i} d={`M -80 ${220 + i * 210} C ${240 + (i % 3) * 80} ${170 + i * 210} ${620 - (i % 2) * 90} ${280 + i * 210} 1160 ${210 + i * 210}`} stroke="#624224" strokeWidth={10 + (i % 3) * 4} fill="none" strokeLinecap="round" />
        ))}
      </g>
      {[1290, 1140, 990].map((fy, i) => (
        <g key={i} opacity={0.38}>
          <ellipse cx={460 + (i % 2 ? -24 : 26)} cy={fy} rx={22} ry={40} fill="#0a0603" />
        </g>
      ))}
      {ex > 0 && (
        <g opacity={ex}>
          <ellipse cx={335} cy={1495} rx={28 * (0.7 + 0.3 * ex)} ry={54 * (0.7 + 0.3 * ex)} fill="#040201" />
          <path d="M 308 1455 C 314 1437 356 1437 362 1455" stroke="#966838" strokeOpacity={0.35 * ex} strokeWidth={3} fill="none" />
          <g filter="url(#snd4hunt)" opacity={0.75 * ex}>
            <path d="M 320 1485 C 260 1280 220 1060 210 860 L 340 860 C 360 1060 370 1280 355 1485 Z" fill="#030201" />
          </g>
        </g>
      )}
      <g filter="url(#snd4sh)" opacity={0.86} transform={`translate(${546 + shShift} 1525) skewX(-20)`}>
        <path d="M -46 0 L -66 -490 C -62 -580 -36 -620 0 -620 C 36 -620 62 -580 66 -490 L 46 0 Z" fill={SH} />
        <ellipse cx={0} cy={-670} rx={44} ry={52} fill={SH} />
      </g>
      {other > 0.02 && (
        <g filter="url(#snd4hunt)" opacity={0.88 * clamp01(other)} transform={`translate(${290 + hSway} 1595) skewX(-14) scale(0.86 1.24)`}>
          <Badki7 x={0} s={0.95} base={0} />
        </g>
      )}
      <g transform={`translate(540 ${1540 + stepSwing * 0.4})`}>
        {[-36, 38].map((fx, i) => (
          <g key={i} transform={`translate(${fx} ${i ? -stepSwing * 0.6 : stepSwing * 0.6})`}>
            <ellipse cx={0} cy={0} rx={26} ry={52} fill="#1c110a" />
            <path d="M -24 -10 C -26 -38 -16 -52 0 -52 C 16 -52 26 -38 24 -10" stroke={SKIN.lit} strokeOpacity={0.55} strokeWidth={4} fill="none" />
            <path d="M -22 44 Q 0 110 22 44" stroke={RAZAI.rust.base} strokeWidth={46} strokeLinecap="round" fill="none" />
          </g>
        ))}
        <Dibri4 x={94} y={-210} s={0.62} t={t} id="snd4db" lit={1} lean={-12} glow={0.75} glowR={480} />
      </g>
    </g>
  );
};

// JS1: Ramdev's hut door crack -> unblinking EYE in the crack -> latch opens.
export const HutCrack4: React.FC<{ t: number; p: number; eye: number; openDoor: number }> = ({ t, p, eye, openDoor }) => {
  const q = ease(clamp01(p));
  const op = ease(clamp01(openDoor));
  const z = lerp(1.0, 1.58, q);
  const gap = 18 + op * 280;
  const k = 0.85 + 0.15 * nz('hc4', t * 8);
  return (
    <g transform={`translate(540 940) scale(${z}) translate(-540 -940)`}>
      <defs>
        <radialGradient id="hc4glow" cx={540} cy={1360} r={880} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={AMBER} stopOpacity={0.48} />
          <stop offset="50%" stopColor="#422610" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#040303" />
        </radialGradient>
        <clipPath id="hc4slit">
          <rect x={540 - gap / 2} y={500} width={gap} height={900} />
        </clipPath>
      </defs>
      <rect width={1080} height={1920} fill="#060403" />
      <rect width={1080} height={1920} fill="url(#hc4glow)" opacity={k} />
      <path d="M 0 0 H 1080 V 1920 H 0 Z M 220 480 V 1440 H 860 V 480 Z" fill="#100a06" fillRule="evenodd" />
      <rect x={210} y={470} width={660} height={980} fill="none" stroke="#2c1c12" strokeWidth={22} />
      <rect x={220} y={480} width={640} height={960} fill={op > 0.02 ? mixHex('#010101', '#784820', op) : '#010101'} />
      {eye > 0.02 && op < 0.08 && (
        <g clipPath="url(#hc4slit)" opacity={clamp01(eye)}>
          <rect x={510} y={880} width={60} height={90} fill="#1c0e08" />
          <ellipse cx={540} cy={925} rx={38} ry={22} fill="#8a7668" />
          <circle cx={540} cy={925} r={14} fill="#1e0a05" />
          <circle cx={540} cy={925} r={7} fill="#040201" />
          <path d="M 537 929 C 535 925 536 920 538 917 C 540 920 541 925 539 929 Z" fill="#ffb84d" />
          <path d="M 498 925 Q 540 902 582 925" stroke="#080302" strokeWidth={8} fill="none" />
          <path d="M 498 925 Q 540 948 582 925" stroke="#180a06" strokeWidth={5} fill="none" />
        </g>
      )}
      <rect x={220} y={480} width={320 - gap / 2} height={960} fill="#18100a" />
      <rect x={540 + gap / 2} y={480} width={Math.max(40, 320 - gap / 2)} height={960} fill="#1c120b" />
      {[280, 390, 650, 760].map((px, i) => (
        <path key={i} d={`M ${px + (i > 1 ? gap / 2 : -gap / 2)} 480 V 1440`} stroke="#0b0704" strokeWidth={5} />
      ))}
      <g transform={`translate(${560 + gap / 2} 960)`}>
        <circle cx={24} cy={0} r={16} fill="none" stroke="#6a5640" strokeWidth={7} />
        <rect x={-30 * (1 - op)} y={-6} width={44} height={12} rx={5} fill="#504234" />
      </g>
      {op < 0.7 && <Dibri4 x={410} y={1490} s={0.85} t={t} id="hc4db" lit={1 - op * 0.4} glow={0.8} />}
    </g>
  );
};

// Ramdev's hut inside: 5 rigid sitters around 1 lantern, ZERO shadows on the mud wall behind them.
const RAMDEV_SITTERS: { id: string; x: number; y: number; s: number; look: Look7; pal: RazaiPal }[] = [
  { id: 'rk-bua', x: 205, y: 1475, s: 0.56, look: 'veil', pal: RAMDEV_SLATE },
  { id: 'rk-son', x: 355, y: 1500, s: 0.52, look: 'bare', pal: RAZAI7.kambal },
  { id: 'rk-chachi', x: 540, y: 1445, s: 0.58, look: 'veil', pal: RAMDEV_TEAL },
  { id: 'rk-bro', x: 720, y: 1488, s: 0.62, look: 'bare', pal: RAZAI.maroon },
  { id: 'rk-kaka', x: 865, y: 1525, s: 0.68, look: 'pagdi', pal: KAKA_PAL },
];

export const RamdevRoom4: React.FC<{
  t: number;
  id: string;
  z?: number;
  fx?: number;
  fy?: number;
  mouth?: number;
  matchFlash?: number;
}> = ({ t, id, z = 1, fx = 540, fy = 1100, mouth = 0, matchFlash = 0 }) => {
  const k = matchFlash > 0 ? matchFlash : 0.92 + 0.08 * nz(`${id}rk`, t * 6);
  const LX = 540;
  const LY = 1525;
  return (
    <g transform={`translate(540 1100) scale(${z}) translate(${-fx} ${-fy})`}>
      <Room
        t={t}
        id={id}
        light={{ x: LX, y: LY - 80, k }}
        door={false}
        dari={false}
        wall={matchFlash > 0 ? <Shade7 kind="veil" x={620} s={1.0} sy={2.1} t={t} i={19} /> : null}
        front={
          <g>
            {RAMDEV_SITTERS.map((r) => (
              <EmptyVillager4 key={r.id} id={`${id}${r.id}`} x={r.x} y={r.y} s={r.s} k={k * (1 - Math.abs(r.x - LX) / 1400)} lx={LX} look={r.look} pal={r.pal} mouth={mouth} />
            ))}
            <Lantern x={LX} y={LY} s={0.68} t={t} id={`${id}L`} lit={k} glow={0.65} />
          </g>
        }
      />
    </g>
  );
};

// Tight portrait of Ramdev Kaka lit from below, hollow unblinking stare.
export const KakaClose4: React.FC<{ t: number; mouth: number; z?: number; talk?: boolean }> = ({ t, mouth, z = 1, talk }) => {
  const k = 0.88 + 0.12 * nz('kc4', t * 7);
  const mo = talk ? Math.abs(Math.sin(t * 11)) * clamp01(mouth) : clamp01(mouth);
  return (
    <g transform={`translate(540 1000) scale(${z}) translate(-540 -1000)`}>
      <defs>
        <radialGradient id="kc4w" cx={540} cy={1750} r={1300} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#724822" />
          <stop offset="45%" stopColor="#26160c" />
          <stop offset="100%" stopColor="#070504" />
        </radialGradient>
        <linearGradient id="kc4f" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={SKIN.lit} />
          <stop offset="50%" stopColor={SKIN.mid} />
          <stop offset="100%" stopColor={SKIN.dark} />
        </linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#kc4w)" opacity={k} />
      <g transform="translate(540 1560) scale(2.4)">
        <path d="M -170 0 C -174 -90 -140 -180 -60 -214 L 60 -214 C 140 -180 174 -90 170 0 Z" fill={KAKA_PAL.base} />
        <path d="M -170 0 C -174 -90 -140 -180 -60 -214" stroke={AMBER} strokeOpacity={0.5 * k} strokeWidth={3} fill="none" />
        <ellipse cx={0} cy={-266} rx={48} ry={58} fill="url(#kc4f)" />
        {[-18, 18].map((ex, i) => (
          <g key={i}>
            <ellipse cx={ex} cy={-272} rx={11} ry={6.5} fill="#b2a494" opacity={0.85} />
            <circle cx={ex} cy={-272} r={5} fill="#0a0604" />
            <circle cx={ex - 2} cy={-274} r={1.8} fill="#ffe4b0" opacity={0.7 * k} />
          </g>
        ))}
        <path d="M -30 -286 Q -18 -292 -6 -285 M 6 -285 Q 18 -292 30 -286" stroke={INK} strokeWidth={3.5} fill="none" />
        <path d="M -28 -244 Q -13 -255 0 -243 Q 13 -255 28 -244" stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none" />
        <ellipse cx={0} cy={-232 + mo * 3} rx={9} ry={2 + 6 * mo} fill="#0a0402" />
        <path d="M -60 -284 C -68 -322 -44 -356 0 -362 C 44 -366 72 -334 66 -296 C 56 -284 48 -280 42 -282 C 18 -296 -28 -298 -60 -284 Z" fill="#6b501e" />
        <path d="M -56 -304 C -24 -316 28 -318 62 -310 M -48 -324 C -14 -336 28 -338 56 -328" stroke="#36240c" strokeWidth={3.5} fill="none" />
      </g>
    </g>
  );
};

// JS2: Hundreds of prisoner shadows on the wall + Kaka's shadow head turning 180 + clawed surge.
const WALL_CROWD_X = [90, 180, 270, 360, 450, 630, 720, 810, 900, 990];
export const WallPrisoners4: React.FC<{ t: number; z?: number; headTurn: number; reach: number }> = ({ t, z = 1, headTurn, reach }) => {
  const k = 0.88 + 0.12 * nz('wp4', t * 7);
  const ht = ease(clamp01(headTurn));
  const rc = ease(clamp01(reach));
  const sway = (i: number) => Math.sin(t * 2.4 + i * 1.3) * 14;
  return (
    <g transform={`translate(540 1050) scale(${z + rc * 0.28}) translate(-540 -1050)`}>
      <Room
        t={t}
        id="wp4"
        light={{ x: 540, y: 1580, k }}
        door={false}
        dari={false}
        wall={
          <g>
            {WALL_CROWD_X.map((cx, i) => (
              <g key={`b${i}`} opacity={0.78}>
                <Shade7 kind={i % 3 === 0 ? 'veil' : 'bare'} x={cx + sway(i)} s={0.78 + (i % 3) * 0.14} sy={1.9 + (i % 2) * 0.25} t={t} i={i + 10} base={1180} />
                <path d={`M ${cx + sway(i)} 960 L ${cx - 24 + sway(i + 1)} ${740 - rc * 140}`} stroke={SH} strokeWidth={24} strokeLinecap="round" />
              </g>
            ))}
            {WALL_CROWD_X.map((cx, i) => (
              <g key={`f${i}`} opacity={0.9}>
                <Shade7 kind={i % 2 ? 'bare' : 'kid'} x={cx - 40 + sway(i + 5)} s={0.86} sy={2.0} t={t} i={i + 30} />
              </g>
            ))}
            <g transform="translate(540 1300)">
              <path d="M -98 0 C -106 -110 -98 -210 -66 -260 L 66 -260 C 98 -210 106 -110 98 0 Z" fill={SH} />
              <g transform={`translate(0 -340) scale(${Math.cos(ht * Math.PI) < 0 ? -1 : 1} 1)`}>
                <ellipse cx={0} cy={0} rx={48} ry={58} fill={SH} />
                <path d="M -56 -24 C -62 -64 -38 -94 4 -98 C 44 -102 64 -76 58 -42 Z" fill={SH} />
                <path d="M 32 -92 C 48 -120 66 -122 72 -108 C 60 -100 52 -92 46 -80 Z" fill={SH} />
                {ht > 0.55 && [-18, 18].map((ex, i) => (
                  <ellipse key={i} cx={ex} cy={-6} rx={11} ry={4.5} fill="#e6dcc8" opacity={(ht - 0.55) * 2.1} />
                ))}
              </g>
            </g>
            {rc > 0.02 && (
              <g opacity={rc}>
                {[210, 340, 470, 540, 620, 750, 880].map((ax, i) => (
                  <g key={i} transform={`translate(${ax} ${1020 - (i % 2) * 140}) scale(${0.8 + rc * 1.4})`}>
                    <path d={`M 0 380 L ${(ax - 540) * -0.15} -40`} stroke="#020101" strokeWidth={52} strokeLinecap="round" />
                    <ellipse cx={(ax - 540) * -0.15} cy={-54} rx={54} ry={66} fill="#020101" />
                    {[-36, -12, 12, 36].map((fx, j) => (
                      <rect key={j} x={fx - 10} y={-170} width={20} height={110} rx={10} fill="#020101" />
                    ))}
                  </g>
                ))}
              </g>
            )}
          </g>
        }
        front={
          <g>
            <EmptyVillager4 id="wp4k" x={620} y={1770} s={1.08} k={k} lx={220} look="pagdi" pal={KAKA_PAL} />
            <Lantern x={220} y={1640} s={0.74} t={t} id="wp4L" lit={k} glow={0.75} />
          </g>
        }
      />
    </g>
  );
};

// Chase across the dunes: empty villagers step closer every time the dibri flickers.
export const ChaseDunes4: React.FC<{ t: number; flame: number; near: number }> = ({ t, flame, near }) => {
  const f = clamp01(flame);
  const nn = clamp01(near);
  const dibriBob = Math.abs(Math.sin(t * 9.5)) * 18;
  const walkerScale = lerp(0.55, 1.38, nn);
  const walkerY = lerp(1160, 1490, nn);
  return (
    <g>
      <NightSky id="chd4" moon={[240, 320]} t={t} hz={980} />
      <path d="M 0 980 C 280 910 660 940 1080 990 L 1080 1920 L 0 1920 Z" fill="#090b12" />
      <path d="M 0 1200 C 320 1130 740 1170 1080 1190 L 1080 1920 L 0 1920 Z" fill="#06070c" />
      <g transform={`translate(540 ${walkerY}) scale(${walkerScale}) translate(-540 ${-walkerY})`}>
        {[
          { id: 'c1', x: 300, y: walkerY - 30, s: 0.72, look: 'veil' as Look7, pal: RAMDEV_SLATE },
          { id: 'c2', x: 420, y: walkerY - 10, s: 0.7, look: 'bare' as Look7, pal: RAZAI7.kambal },
          { id: 'c3', x: 540, y: walkerY, s: 0.85, look: 'pagdi' as Look7, pal: KAKA_PAL },
          { id: 'c4', x: 665, y: walkerY - 8, s: 0.74, look: 'veil' as Look7, pal: RAMDEV_TEAL },
          { id: 'c5', x: 780, y: walkerY - 26, s: 0.72, look: 'bare' as Look7, pal: RAZAI.maroon },
        ].map((v, i) => (
          <g key={v.id} transform={`translate(0 ${Math.abs(Math.sin(t * 3.5 + i)) * 6})`}>
            <Sitter7 id={v.id} x={v.x} y={v.y} s={v.s} t={0} k={0.28 + 0.45 * f * nn} look={v.look} pal={v.pal} eyes={1.8} />
          </g>
        ))}
      </g>
      <FogBank t={t * 2.5} y={1360} id="ch4fog" opacity={0.34} spread={130} color="#584b3a" speed={2.5} />
      <g transform={`translate(0 ${dibriBob})`}>
        <path d="M 600 1940 C 640 1700 760 1560 960 1540 L 1140 1620 L 1140 1980 Z" fill={RAZAI.rust.base} />
        <path d="M 600 1940 C 640 1700 760 1560 960 1540" stroke={AMBER} strokeOpacity={0.75 * f} strokeWidth={5} fill="none" />
        <Forearm4 E={[740, 1700]} W={[572, 1525]} we={34} ww={24} k={f} />
        <Dibri4 x={556} y={1440} s={1.08} t={t} id="ch4db" lit={0.45 + 0.55 * f} lean={-28} glow={0.95} glowR={560} />
      </g>
    </g>
  );
};

// JS3 nightmare image: home door relief -> false turn -> 5 pairs of bare feet + ONLY Deepu's shadow -> slam.
export const HomeArrival4: React.FC<{ t: number; phase: 'approach' | 'falseTurn' | 'feet' | 'slam'; radius?: number; feetOp?: number; slam?: number }> = ({
  t,
  phase,
  radius = 220,
  feetOp = 0,
  slam = 0,
}) => {
  if (phase === 'approach') {
    const k = 0.8 + 0.1 * nz('ha4', t * 6);
    return (
      <g>
        <defs>
          <radialGradient id="ha4door" cx={560} cy={1400} r={800} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={AMBER} stopOpacity={0.65} />
            <stop offset="45%" stopColor="#5a3614" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#040406" />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="#040508" />
        <rect width={1080} height={1920} fill="url(#ha4door)" opacity={k} />
        <path d="M 0 0 H 1080 V 1440 H 0 Z M 280 540 V 1440 H 800 V 540 Z" fill="#0d0907" fillRule="evenodd" />
        <rect x={280} y={540} width={254} height={900} fill="#18100a" />
        <rect x={546} y={540} width={254} height={900} fill="#18100a" />
        <rect x={534} y={540} width={12} height={900} fill="#ffc25a" opacity={0.9 * k} />
        <rect x={280} y={1432} width={520} height={14} fill="#ffc25a" opacity={0.8 * k} />
        <rect y={1440} width={1080} height={480} fill="#0c0805" />
        <ellipse cx={540} cy={1560} rx={360} ry={110} fill={AMBER} opacity={0.28 * k} />
        <Dibri4 x={730} y={1380} s={0.85} t={t} id="ha4db" lit={0.9} lean={-10} glow={0.75} />
      </g>
    );
  }
  if (phase === 'falseTurn') {
    return (
      <g>
        <NightSky id="ft4" moon={[820, 340]} t={t} hz={1040} />
        <path d="M 0 1040 C 300 970 720 1010 1080 990 L 1080 1920 L 0 1920 Z" fill="#0a0c14" />
        <path d="M 0 1280 C 360 1200 720 1240 1080 1220 L 1080 1920 L 0 1920 Z" fill="#06070c" />
        <FogBank t={t * 3} y={1340} id="ft4fg" opacity={0.45} spread={160} color="#6b5e4c" speed={3} />
        <Dibri4 x={490} y={1340} s={0.95} t={t} id="ft4db" lit={0.95} lean={-24} glow={0.9} />
      </g>
    );
  }
  const fOp = clamp01(feetOp);
  const fiveFeet: { x: number; y: number; ang: number; s: number }[] = [
    { x: 240, y: 840, ang: 132, s: 1.05 },
    { x: 400, y: 710, ang: 158, s: 0.96 },
    { x: 580, y: 690, ang: 185, s: 1.12 },
    { x: 760, y: 740, ang: -150, s: 0.98 },
    { x: 860, y: 900, ang: -120, s: 1.04 },
  ];
  return (
    <g>
      <defs>
        <radialGradient id="ft4pool" cx={540} cy={1040} r={radius} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94622e" />
          <stop offset="55%" stopColor="#3c2612" />
          <stop offset="86%" stopColor="#120b06" />
          <stop offset="100%" stopColor="#020202" stopOpacity={0} />
        </radialGradient>
        <filter id="ft4sh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="8" /></filter>
      </defs>
      <rect width={1080} height={1920} fill="#020202" />
      <circle cx={540} cy={1040} r={radius} fill="url(#ft4pool)" />
      <rect x={140} y={1420} width={800} height={90} rx={8} fill="#18120c" opacity={0.8} />
      <g filter="url(#ft4sh)" opacity={0.9}>
        <path d="M 500 1160 L 420 1440 L 620 1440 L 580 1160 Z" fill={SH} />
      </g>
      {fOp > 0.01 && (
        <g opacity={fOp}>
          {fiveFeet.map((p, idx) => (
            <g key={idx} transform={`translate(${p.x} ${p.y}) rotate(${p.ang}) scale(${p.s})`}>
              {[-27, 27].map((dx, j) => {
                const sd = j === 0 ? -1 : 1; // big toe sits on inner edge
                return (
                  <g key={j} transform={`translate(${dx} 0)`}>
                    {/* Ankle & heel shadow fading upward behind each bare foot */}
                    <ellipse cx={0} cy={38} rx={16} ry={18} fill="#4c3e30" />
                    <path d={`M ${-16 * sd} 34 C ${-22 * sd} 4 ${-23 * sd} -26 ${-18 * sd} -46 C ${-8 * sd} -54 ${14 * sd} -50 ${19 * sd} -34 C ${22 * sd} -12 ${18 * sd} 16 ${14 * sd} 36 Z`} fill="#7c6854" />
                    {/* Five natural toes tapering from big toe on inside edge toward pinky */}
                    {[0, 1, 2, 3, 4].map((ti) => (
                      <ellipse
                        key={ti}
                        cx={sd * (-12 + ti * 6.5)}
                        cy={-49 + ti * 3.2}
                        rx={ti === 0 ? 5.6 : 4.2 - ti * 0.35}
                        ry={ti === 0 ? 7.5 : 6 - ti * 0.45}
                        fill="#8c755e"
                      />
                    ))}
                    <path d="M -18 10 Q 0 -6 18 10" stroke="#3c2e22" strokeWidth={4} fill="none" opacity={0.55} />
                  </g>
                );
              })}
            </g>
          ))}
        </g>
      )}
      <g transform="translate(540 1180)">
        {[-34, 34].map((fx, i) => (
          <g key={i} transform={`translate(${fx} 0)`}>
            <ellipse cx={0} cy={0} rx={24} ry={50} fill="#24140a" />
            <ellipse cx={0} cy={-6} rx={18} ry={34} fill="#3a2212" />
            <path d="M -22 -14 C -24 -40 -14 -52 0 -52 C 14 -52 24 -40 22 -14" stroke={AMBER} strokeOpacity={0.55} strokeWidth={3.5} fill="none" />
          </g>
        ))}
      </g>
      <Forearm4 E={[860, 1460]} W={[702, 1112]} we={30} ww={20} k={0.85} side={1} />
      <ellipse cx={700} cy={1106} rx={24} ry={18} fill={SKIN.mid} />
      <Dibri4 x={700} y={1060} s={0.62} t={t} id="ft4db" lit={0.95} lean={-10} glow={0.55} />
      {slam > 0 && <rect x={1080 * (1 - clamp01(slam))} y={0} width={1080} height={1920} fill="#060403" />}
    </g>
  );
};

// Cliffhanger: Deepu raises hand, wall shadow follows 1s late, then knocks rattle inside the wall behind him.
export const LateShadow4: React.FC<{ t: number; z?: number; deepuUp: number; shadowUp: number; knock: number }> = ({
  t,
  z = 1,
  deepuUp,
  shadowUp,
  knock,
}) => {
  const k = 0.88 + 0.08 * nz('ls4', t * 7);
  const du = ease(clamp01(deepuUp));
  const su = ease(clamp01(shadowUp));
  const kk = clamp01(knock);
  const dElbow: [number, number] = [lerp(640, 670, du), lerp(1520, 1410, du)];
  const dHand: [number, number] = [lerp(660, 740, du), lerp(1640, 1180, du)];
  const sElbow: [number, number] = [lerp(720, 790, su), lerp(1120, 1010, su)];
  const sHand: [number, number] = [lerp(740, 860, su), lerp(1240, 790, su)];
  return (
    <g transform={`translate(540 1120) scale(${z + kk * 0.015}) translate(-540 -1120)`}>
      <Room
        t={t}
        id="ls4"
        light={{ x: 180, y: 1520, k }}
        dari={false}
        wall={
          <g>
            <g transform="translate(620 1300)">
              <path d="M -105 0 C -114 -120 -106 -240 -72 -296 L -22 -310 C -36 -326 -46 -350 -46 -376 C -46 -422 -24 -444 0 -444 C 24 -444 46 -422 46 -376 C 46 -350 36 -326 22 -310 L 72 -296 C 106 -240 114 -120 105 0 Z" fill={SH} />
            </g>
            <path d={`M 678 1030 Q ${sElbow[0]} ${sElbow[1]} ${sHand[0]} ${sHand[1]}`} stroke={SH} strokeWidth={50} strokeLinecap="round" fill="none" />
            <ellipse cx={sHand[0]} cy={sHand[1]} rx={30} ry={38} fill={SH} />
            {su > 0.2 && [-20, -6, 8, 22].map((fx, i) => (
              <rect key={i} x={sHand[0] + fx - 5} y={sHand[1] - 58} width={11} height={46} rx={5.5} fill={SH} />
            ))}
            {kk > 0.05 && (
              <g opacity={kk}>
                <circle cx={620} cy={980} r={46 + kk * 85} fill="none" stroke="#180e08" strokeWidth={8} />
                <circle cx={620} cy={980} r={24 + kk * 45} fill="none" stroke="#080402" strokeWidth={5} />
              </g>
            )}
          </g>
        }
        front={
          <g>
            <Lantern x={180} y={1540} s={0.62} t={t} id="ls4L" lit={k} glow={0.5} />
            <Sitter7 id="ls4d" x={540} y={1750} s={1.25} t={t} k={k} look="bare" pal={RAZAI.rust} eyes={1.5} handOut />
            <path d={`M 600 1510 L ${dElbow[0]} ${dElbow[1]}`} stroke={RAZAI.rust.base} strokeWidth={46} strokeLinecap="round" />
            <Forearm4 E={dElbow} W={dHand} we={22} ww={16} k={k} />
            <ellipse cx={dHand[0]} cy={dHand[1]} rx={22} ry={26} fill={SKIN.mid} />
            {[-12, -3, 6, 15].map((fx, i) => (
              <rect key={i} x={dHand[0] + fx - 4} y={dHand[1] - 42} width={8} height={32} rx={4} fill={SKIN.mid} />
            ))}
            {kk > 0.05 && Array.from({ length: 14 }).map((_, i) => (
              <circle key={i} cx={520 + ((i * 53) % 220)} cy={940 + kk * 180 + (i % 4) * 35} r={2 + (i % 3)} fill="#7a624a" opacity={0.75 * kk} />
            ))}
          </g>
        }
      />
    </g>
  );
};

// Munni wide awake from her mustard quilt whispering "भैया… ये मैं नहीं हूँ।"
export const MunniAwake4: React.FC<{ t: number; z?: number }> = ({ t, z = 1 }) => {
  const k = 0.68 + 0.1 * nz('ma4', t * 8);
  return (
    <g transform={`translate(540 1240) scale(${z}) translate(-540 -1240)`}>
      <Room
        t={t}
        id="ma4"
        light={{ x: 200, y: 1480, k }}
        door={false}
        wall={<Shade7 kind="kid" x={660} s={0.95} sy={1.8} t={t} i={3} />}
        front={
          <g>
            <Lantern x={200} y={1500} s={0.58} t={t} id="ma4L" lit={k} glow={0.45} />
            <Sitter7 id="ma4m" x={570} y={1820} s={1.85} t={t} k={k} look="kid" pal={RAZAI.mustard} eyes={2.0} phase={2.3} />
          </g>
        }
      />
    </g>
  );
};
