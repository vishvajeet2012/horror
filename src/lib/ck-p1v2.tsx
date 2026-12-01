// Story 6 (चौथा कंधा) Part 1 v2 shots (story6/scriptStory/part01-script.md). Night only: lantern, fog, the lane's
// fog-light. Lore (🔒, P2–P5 are made): Papa's feet are only a shape under the sheet or a dark silhouette, never a
// close-up and never corpse-blue; his eyes stay shut or in shadow; no breath ever comes from him; the bearers' faces
// stay under cloth; the door never opens; Maa's pallu stays on her head; Manu keeps his woollen cap. People are
// half-lit in colour; shadows are black and soft. Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { ManFace } from './kp-people';
import { Hand } from './sr';
import { FogBank, Lantern } from './ut';
import { Zoom } from './ut-p1';
import { Glow } from './ut-p4';
import { AmmaWindow, Ash, BanarasDoor, GROUND, Lane, NIGHT, scaleAt } from './ck-t';
import { Breath } from './ck-p1';

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (p: number) => p * p * (3 - 2 * p);

// The lane's perspective (same numbers as ck-t's Lane), for props standing in it.
const TOP = (d: number) => lerp(-220, 690, d);
const wallX = (side: -1 | 1, d: number) => (side < 0 ? lerp(-40, 440, d) : lerp(1120, 640, d));
const wallPt = (side: -1 | 1, d: number, h: number) => [wallX(side, d), lerp(GROUND(d), TOP(d), h)] as const;
const quad = (side: -1 | 1, d1: number, d2: number, h1: number, h2: number) =>
  [wallPt(side, d1, h1), wallPt(side, d2, h1), wallPt(side, d2, h2), wallPt(side, d1, h2)].map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

// A rope cot (khaat) in side view. Origin = middle of the frame top. w = length.
const Khaat: React.FC<{ w?: number; light?: number }> = ({ w = 700, light = 1 }) => (
  <g opacity={light}>
    {[-1, 1].map((sd) => <rect key={sd} x={sd * (w / 2 - 20) - 14} y={-6} width={28} height={150} fill="#3a2614" />)}
    <rect x={-w / 2} y={-14} width={w} height={34} rx={6} fill="#4a321c" />
    <g stroke="#7a6040" strokeWidth={3} opacity={0.7}>
      {Array.from({ length: Math.round(w / 34) }).map((_, i) => <path key={i} d={`M ${-w / 2 + 10 + i * 34} -10 l 18 26`} />)}
    </g>
  </g>
);

// ---------- Frame 0 / the loop seam / the cliffhanger's slide to the door ----------

// Low, from behind the head of a cot in the dark, looking down the sheet at a sleeper's feet: only their SHAPE
// under the sheet, rim-lit by the lamplight under the door they point at. Outside, through the gap between the
// door leaves, a white kafan billows (cloth 0..1), its hem flickering in the light under the door. pairs: that
// many pairs of bare feet standing in the light under the door (pairsOp fades them in). z/cx/cy push in.
// bare: the sheet is gone (Papa reversed, the sheet on the floor): the same outline, but only dark dhoti and two
// black feet, a shadow-like shape with the light's rim on it.
export const HookCot: React.FC<{ t: number; z?: number; cx?: number; cy?: number; cloth?: number; pairs?: number; pairsOp?: number; dark?: number; bare?: boolean }> = ({
  t, z = 1, cx = 540, cy = 960, cloth = 1, pairs = 0, pairsOp = 1, dark = 0, bare = false,
}) => {
  const fl = 0.85 + 0.15 * noise2D('hcfl', t * 4, 0);
  return (
    <Zoom z={z} cx={cx} cy={cy}>
      <defs>
        <linearGradient id="hc-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b0d12" />
          <stop offset="100%" stopColor="#141210" />
        </linearGradient>
        <linearGradient id="hc-sheet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#20242e" />
          <stop offset="55%" stopColor="#2e3340" />
          <stop offset="100%" stopColor="#3a404e" />
        </linearGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#hc-wall)" />
      <rect x={-300} y={1420} width={1680} height={800} fill="#070708" />
      {/* The door, further off (scaled 0.8 about the top): its gap and the light under it. */}
      <g transform="translate(108 140) scale(0.8)">
        <BanarasDoor t={t} under={0.95} crack={0.85} pairs={pairs} pairsOp={pairsOp} dark={0.22} />
        {cloth > 0 && (
          <g>
            {/* White cloth outside, seen through the gap between the leaves: a moving white band. */}
            {Array.from({ length: 22 }).map((_, i) => {
              const y = 600 + i * 42, w = Math.max(0, Math.sin(y * 0.011 - t * 2.3) * 0.6 + 0.5 + 0.25 * noise2D(`hcc${i}`, t * 1.5, 0));
              return <rect key={i} x={536} y={y} width={8} height={44} fill="#ece8dc" opacity={cloth * clamp01(w) * 0.9} />;
            })}
            <line x1={540} y1={600} x2={540} y2={1520} stroke="#ece8dc" strokeWidth={22} opacity={cloth * 0.08 * fl} />
            {/* Its hem, flickering in the light under the door. */}
            {[0, 1, 2].map((k) => (
              <ellipse key={k} cx={540 + Math.sin(t * 1.6 + k * 2.1) * 120} cy={1552} rx={30 + k * 8} ry={4} fill="#f2eee2" opacity={cloth * (0.45 + 0.35 * Math.sin(t * 3 + k))} />
            ))}
          </g>
        )}
      </g>
      {/* The cot's side rails running away to its far end, the far crossbar and legs in front of the door. */}
      <polygon points="-60,1920 30,1920 384,1478 366,1474" fill="#2a1c10" />
      <polygon points="1050,1920 1140,1920 714,1474 696,1478" fill="#2a1c10" />
      <rect x={356} y={1462} width={368} height={20} rx={4} fill="#3a2614" />
      {[364, 700].map((x) => <rect key={x} x={x} y={1478} width={16} height={60} fill="#22160c" />)}
      {/* The sheet over the body, and the two feet tenting it at the far end. */}
      {bare ? (
        <g>
          {/* No sheet: the dhoti'd legs, dark, narrowing to the feet. */}
          <path d="M 120 1920 C 220 1760 330 1590 400 1474 C 410 1420 424 1352 452 1338 C 484 1328 506 1358 516 1412 Q 540 1440 564 1412 C 574 1358 596 1328 628 1338 C 656 1352 670 1420 680 1474 C 750 1590 860 1760 960 1920 Z" fill="#141413" />
          <path d="M 540 1920 Q 540 1700 540 1440" stroke="#050505" strokeWidth={10} fill="none" />
        </g>
      ) : (
        <g>
          <path d="M -40 1920 C 110 1780 290 1590 388 1474 C 402 1420 420 1352 452 1338 C 484 1328 506 1358 516 1412 Q 540 1440 564 1412 C 574 1358 596 1328 628 1338 C 660 1352 678 1420 692 1474 C 790 1590 970 1780 1120 1920 Z" fill="url(#hc-sheet)" />
          <path d="M 300 1920 Q 430 1700 474 1470 M 780 1920 Q 650 1700 606 1470 M 540 1920 Q 536 1700 540 1452" stroke="#14171e" strokeWidth={9} fill="none" opacity={0.7} />
        </g>
      )}
      {/* Rim light from under the door along the top of the feet: a silhouette, no skin, no colour. */}
      <path d="M 404 1420 C 420 1352 440 1340 452 1338 C 484 1328 506 1358 512 1400 M 568 1400 C 574 1358 596 1328 628 1338 C 650 1344 666 1380 676 1420" stroke="#ffb547" strokeWidth={5} fill="none" opacity={0.55 * fl} />
      <Glow id="hcrim" cx={540} cy={1400} r={260} opacity={0.12 * fl} />
      {/* A lantern on the floor, low and dim, bottom left. */}
      <Lantern x={110} y={1770} s={0.5} t={t} id="hcl" lit={0.5} glow={0.55} />
      <rect x={-300} y={-300} width={1680} height={2520} fill="#000" opacity={0.18 + dark} />
    </Zoom>
  );
};

// ---------- The lane, house no. 4, Amma ----------

// Night lane: shutters down with folded white kafan stacked against them, empty bamboo biers leaning on the walls,
// wilted marigold on the stones, fog, ash. High on the right wall one window lit by a lantern: an old woman's
// shape in it. p pushes in.
export const GaliRaat: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const fl = 0.8 + 0.2 * noise2D('grfl', t * 5, 0);
  const win = wallPt(1, 0.36, 0.75);
  return (
    <Zoom z={1.02 + p * 0.1} cx={540} cy={1020}>
      <Lane t={t} id="gr" pal={NIGHT} night />
      {/* Folded kafan stacked at the foot of the shutters. */}
      {[0.18, 0.44, 0.7].map((d, i) => [-1, 1].map((sd) => {
        const side = sd as -1 | 1;
        return (
          <g key={`k${i}${sd}`} opacity={0.75 - i * 0.15}>
            {[0, 1, 2, 3].map((k) => <polygon key={k} points={quad(side, d + 0.015, d + 0.07, 0.01 + k * 0.026, 0.033 + k * 0.026)} fill={k % 2 ? '#8e8b84' : '#7c7a74'} />)}
          </g>
        );
      }))}
      {/* Empty biers (two bamboo poles with rungs) leaning on the walls. */}
      {[[-1, 0.27], [1, 0.52], [-1, 0.6]].map(([sd, d], i) => {
        const side = sd as -1 | 1, s = scaleAt(d);
        const inward = side < 0 ? 1 : -1;
        const b1 = [wallX(side, d) + inward * 60 * s, GROUND(d)], b2 = [wallX(side, d + 0.025) + inward * 60 * s, GROUND(d + 0.025)];
        const t1 = wallPt(side, d + 0.01, 0.5), t2 = wallPt(side, d + 0.035, 0.5);
        return (
          <g key={`b${i}`} stroke="#3a2a18" strokeLinecap="round" opacity={0.9}>
            <path d={`M ${b1[0]} ${b1[1]} L ${t1[0]} ${t1[1]}`} strokeWidth={14 * s} />
            <path d={`M ${b2[0]} ${b2[1]} L ${t2[0]} ${t2[1]}`} strokeWidth={14 * s} />
            {Array.from({ length: 6 }).map((_, k) => {
              const u = 0.12 + k * 0.15;
              return <path key={k} d={`M ${lerp(b1[0], t1[0], u)} ${lerp(b1[1], t1[1], u)} L ${lerp(b2[0], t2[0], u)} ${lerp(b2[1], t2[1], u)}`} strokeWidth={8 * s} />;
            })}
          </g>
        );
      })}
      {/* Amma's window, lit: a lantern and an old woman's shape. */}
      <polygon points={quad(1, 0.36, 0.41, 0.75, 0.88)} fill={`rgba(255,170,80,${0.75 * fl})`} />
      <ellipse cx={win[0] - 22} cy={win[1] - 52} rx={13} ry={16} fill="#0a0806" />
      <path d={`M ${win[0] - 42} ${win[1] - 8} Q ${win[0] - 40} ${win[1] - 42} ${win[0] - 22} ${win[1] - 40} Q ${win[0] - 4} ${win[1] - 42} ${win[0] - 2} ${win[1] - 8} Z`} fill="#0a0806" />
      <Glow id="grw" cx={win[0] - 22} cy={win[1] - 40} r={200} opacity={0.5 * fl} />
      {/* Wilted marigold on the stones. */}
      {Array.from({ length: 26 }).map((_, i) => {
        const d = 0.05 + ((i * 37) % 60) / 100, x = lerp(wallX(-1, d), wallX(1, d), ((i * 53) % 100) / 100);
        return <ellipse key={`m${i}`} cx={x} cy={GROUND(d) - 4} rx={9 * scaleAt(d) * 2.2} ry={5 * scaleAt(d) * 2.2} fill={i % 3 ? '#6a3c14' : '#7a5a1c'} opacity={0.7} />;
      })}
      <FogBank t={t} y={1240} id="grf" opacity={0.5} spread={200} color="#6a7a9a" />
      <FogBank t={t} y={1760} id="grf2" opacity={0.35} spread={160} color="#5a6a8a" />
      <Ash t={t} n={70} />
    </Zoom>
  );
};

// House no. 4 at night from the lane: three dark storeys; above, Amma's window lit by her lantern, her shape in it,
// the frame and the wall round it white with chalk tallies; below, the blue door under a small lamp, a folded
// kafan stack and a leaning bier, wilted marigold. The family goes in (go 0..1): Maa, Chutki, Manu… Papa last, in
// the fog. p tilts from the door (0) up to her window (1).
export const Makaan4Raat: React.FC<{ t: number; p: number; go: number }> = ({ t, p, go }) => {
  const fl = 0.8 + 0.2 * noise2D('m4fl', t * 5, 0);
  return (
    <Zoom z={1.12} cx={540} cy={lerp(1420, 780, ease(p))}>
      <rect x={-300} y={-400} width={1680} height={2900} fill="#13110e" />
      <rect x={-300} y={1860} width={1680} height={640} fill="#08080a" />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${(i * 113) % 1080} 0 q 12 400 -6 ${900 + (i % 4) * 200}`} stroke="#060605" strokeWidth={18} opacity={0.35} fill="none" />)}
      {[480, 980].map((y) => <rect key={y} x={-300} y={y} width={1680} height={26} fill="#0b0a08" />)}
      {[[120, 1100], [760, 1100], [760, 600]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width={200} height={260} fill="#050506" stroke="#120c08" strokeWidth={14} />)}
      {/* Amma's window: her lantern, her shape against it. */}
      <rect x={100} y={560} width={280} height={340} fill="#2a1a0c" stroke="#1a120a" strokeWidth={18} />
      <Glow id="m4w" cx={300} cy={830} r={240} opacity={0.75 * fl} />
      <path d="M 170 900 Q 160 740 232 716 Q 300 736 292 900 Z" fill="#0c0906" />
      <ellipse cx={232} cy={700} rx={36} ry={44} fill="#0c0906" />
      <path d="M 196 690 Q 232 640 268 690 Q 262 668 232 662 Q 202 668 196 690 Z" fill="#1c1612" />
      <Lantern x={318} y={858} s={0.3} t={t} id="m4l" lit={0.95} glow={0.4} />
      {/* Chalk tallies all over the frame and the wall round it, faintly lit by her lantern. */}
      <g stroke="#e8e4d8" strokeWidth={3} strokeLinecap="round" opacity={0.5}>
        {Array.from({ length: 64 }).map((_, i) => {
          const side = i % 4, k = Math.floor(i / 4);
          const x0 = side === 0 ? 20 + (k % 2) * 40 : side === 1 ? 392 + (k % 2) * 40 : 110 + (k % 7) * 38;
          const y0 = side < 2 ? 520 + Math.floor(k / 2) * 46 : side === 2 ? 500 + Math.floor(k / 7) * 24 : 920 + Math.floor(k / 7) * 26;
          return (
            <g key={i}>
              {[0, 1, 2, 3].map((j) => <path key={j} d={`M ${x0 + j * 6} ${y0} v 18`} />)}
              <path d={`M ${x0 - 2} ${y0 + 16} L ${x0 + 22} ${y0 + 2}`} />
            </g>
          );
        })}
      </g>
      {/* The house number, the blue door, a small lamp over it, the toran. */}
      <rect x={720} y={1460} width={90} height={90} rx={8} fill="#3a372e" />
      <text x={765} y={1528} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={64} fill="#16242e">४</text>
      <rect x={380} y={1360} width={300} height={500} fill="#1a2a34" stroke="#160e08" strokeWidth={18} />
      <path d="M 530 1360 V 1860" stroke="#101c24" strokeWidth={6} />
      {Array.from({ length: 5 }).map((_, r) => [0, 1, 2, 3].map((k) => <circle key={`${r}${k}`} cx={410 + k * 70 + (k > 1 ? 20 : 0)} cy={1410 + r * 96} r={7} fill="#5a4a22" />))}
      {Array.from({ length: 11 }).map((_, k) => <circle key={k} cx={380 + k * 30} cy={1370 + Math.sin((k / 10) * Math.PI) * 26} r={10} fill={k % 3 ? '#6a3c14' : '#7a5a1c'} />)}
      <circle cx={530} cy={1318} r={9} fill="#ffd68a" opacity={0.8 * fl} />
      <Glow id="m4d" cx={530} cy={1330} r={420} opacity={0.42 * fl} />
      {/* A kafan shop's shutter to the right, folded kafan stacked in front; a bier leaning on the left. */}
      <rect x={830} y={1500} width={300} height={380} fill="#101217" />
      {Array.from({ length: 12 }).map((_, k) => <rect key={k} x={830} y={1510 + k * 30} width={300} height={6} fill="#07080b" />)}
      {[0, 1, 2, 3].map((k) => <rect key={`kf${k}`} x={850 + (k % 2) * 8} y={1820 - k * 30} width={170} height={26} rx={4} fill={k % 2 ? '#7a7872' : '#6a6862'} />)}
      <g stroke="#2e2214" strokeLinecap="round">
        <path d="M 30 1880 L 170 1240" strokeWidth={16} />
        <path d="M 110 1880 L 250 1240" strokeWidth={16} />
        {Array.from({ length: 7 }).map((_, k) => <path key={k} d={`M ${30 + 140 * (0.1 + k * 0.13)} ${1880 - 640 * (0.1 + k * 0.13)} h 80`} strokeWidth={9} />)}
      </g>
      {Array.from({ length: 20 }).map((_, i) => <ellipse key={`mg${i}`} cx={(i * 97) % 1080} cy={1880 + (i % 4) * 22} rx={10} ry={6} fill={i % 3 ? '#5a3410' : '#6a4c18'} opacity={0.75} />)}
      {/* The family going in, from behind, half-lit by the door lamp: Maa (pallu), Chutki, Manu (cap)… Papa last. */}
      {[
        { x: 600, h: 300, head: '#4a3236', body: '#5a3a42', w: 86, pallu: true },
        { x: 670, h: 190, head: '#140e0c', body: '#6a2034', w: 56 },
        { x: 740, h: 310, head: '#2a2f3a', body: '#1e2430', w: 90, cap: true },
        { x: 850, h: 330, head: '#2e2a26', body: '#2a303c', w: 94, papa: true },
      ].map((f, i) => {
        const k = clamp01(go * 1.6 - i * 0.2);
        return (
          <g key={i} opacity={(1 - k) * (f.papa ? 0.62 : 0.95)} transform={`translate(${lerp(f.x, 530, k)} ${1860 - k * 20}) scale(${1 - k * 0.2})`}>
            <path d={`M ${-f.w / 2} 0 Q ${-f.w / 2 - 6} ${-f.h * 0.75} 0 ${-f.h * 0.8} Q ${f.w / 2 + 6} ${-f.h * 0.75} ${f.w / 2} 0 Z`} fill={f.body} />
            <circle cx={0} cy={-f.h * 0.88} r={f.w * 0.36} fill={f.head} />
            {f.pallu && <path d={`M ${-f.w * 0.42} ${-f.h * 0.84} Q 0 ${-f.h * 1.06} ${f.w * 0.42} ${-f.h * 0.84} L ${f.w * 0.5} ${-f.h * 0.55} L ${-f.w * 0.5} ${-f.h * 0.55} Z`} fill="#6a4a50" opacity={0.9} />}
            {f.cap && <path d={`M ${-f.w * 0.37} ${-f.h * 0.9} Q 0 ${-f.h * 1.08} ${f.w * 0.37} ${-f.h * 0.9} Z`} fill="#3a404d" />}
            {/* Warm rim from the lamp on the door side. */}
            <path d={`M ${-f.w / 2} 0 Q ${-f.w / 2 - 6} ${-f.h * 0.75} 0 ${-f.h * 0.8}`} stroke="#ffb547" strokeWidth={3} fill="none" opacity={0.35} />
          </g>
        );
      })}
      <FogBank t={t} y={1760} id="m4f" opacity={0.55} spread={170} color="#6a7a9a" />
      <Ash t={t} n={40} opacity={0.45} />
    </Zoom>
  );
};

// Amma at her window at night: AmmaWindow (ck-t) with the room dark round her, her face half in her lantern's
// light from below-left, the other half in shadow. zc moves the camera (sill → face: "neeche se upar").
export const AmmaNight: React.FC<{ t: number; p: number; talk: number; fresh?: number; zc?: [number, number] }> = ({ t, p, talk, fresh = -1, zc = [540, 880] }) => {
  const z = 1 + p * 0.35;
  const fx = 540 + (540 - zc[0]) * z, fy = 960 + (900 - zc[1]) * z;
  const fl = 0.85 + 0.15 * noise2D('anfl', t * 5, 0);
  return (
    <g>
      <AmmaWindow t={t} p={p} talk={talk} look={0.15} fresh={fresh} zc={zc} />
      <defs>
        <radialGradient id="an-dark" cx={fx} cy={fy + 120} r={820} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#000" stopOpacity={0.2} />
          <stop offset="40%" stopColor="#000" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.93} />
        </radialGradient>
        <linearGradient id="an-side" x1={fx - 60 * z} y1={0} x2={fx + 90 * z} y2={0} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#000" stopOpacity={0} />
          <stop offset="45%" stopColor="#000" stopOpacity={0.62} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.86} />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#an-dark)" />
      <rect width={1080} height={1920} fill="url(#an-side)" />
      <Glow id="anlamp" cx={fx - 240} cy={fy + 360} r={460} opacity={0.3 * fl} />
      <rect width={1080} height={1920} fill="#160a02" opacity={0.18} />
    </g>
  );
};

// ---------- Papa: the grab (JS1), his face ----------

// Top-down on Papa asleep on his back, his head on the pillow at the left, his body running off to the right: eyes
// shut, the upper half of his face in shadow, the lower half in the lantern's light (from below-left). The grey
// sheet over him from the hem (xs) rightward; Manu's warm hand comes up from the bottom of frame and pulls the hem
// up to Papa's chest (pull 0..1). grab 0..1: Papa's dark hand comes out from under the sheet and clamps round
// Manu's wrist (his eyes stay shut). frost 0..1: rime on Manu's cuff round the grip; smoke 0..1: a thin thread of
// smoke from Papa's sleeve (ghee, wood smoke); loosen 0..1: the fingers open. sheet = false: the sheet is on the
// floor (only his dark kurta). No breath from him, ever; Manu's breath drifts up at the bottom.
const HEAD: [number, number] = [300, 860];
export const PapaGrab: React.FC<{
  t: number; z?: number; cx?: number; cy?: number; pull?: number; grab?: number; frost?: number; smoke?: number; loosen?: number;
  sheet?: boolean; manuHand?: boolean; talk?: number; shadow?: number; tilt?: number; dark?: number;
}> = ({ t, z = 1, cx = 540, cy = 960, pull = 1, grab = 0, frost = 0, smoke = 0, loosen = 0, sheet = true, manuHand = true, talk = 0, shadow = 0.3, tilt = 0, dark = 0 }) => {
  const xs = lerp(900, 650, ease(clamp01(pull)));
  // Manu's hand on the hem (fingers up, curled round the cloth); his wrist just below the palm.
  const hx = xs + 36, hy = 1210, rot = -14;
  const wrist: [number, number] = [hx + 4, hy + 18];
  const g = ease(clamp01(grab)), open = ease(clamp01(loosen));
  const from: [number, number] = [xs + 230, 1150];
  const grip: [number, number] = [wrist[0] + 70, wrist[1] + 6];
  const px = lerp(from[0], grip[0], g) + open * 40, py = lerp(from[1], grip[1], g);
  const fl = 0.85 + 0.15 * noise2D('pgfl', t * 5, 0);
  return (
    <Zoom z={z} cx={cx} cy={cy}>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#0a0908" />
      {/* The rope bed under him. */}
      <g stroke="#2a2016" strokeWidth={4} opacity={0.55}>
        {Array.from({ length: 44 }).map((_, i) => <path key={i} d={`M ${-300 + i * 40} -200 l 700 2400`} />)}
        {Array.from({ length: 44 }).map((_, i) => <path key={`b${i}`} d={`M ${1380 - i * 40} -200 l -700 2400`} />)}
      </g>
      {/* The pillow under his head, his body (dark kurta) running off to the right. */}
      {/* (Reversed, with the sheet on the floor, his head lies on the bare ropes: the pillow is under his feet.) */}
      {sheet && <ellipse cx={HEAD[0] - 40} cy={HEAD[1]} rx={210} ry={300} fill="#30343b" />}
      <rect x={760} y={560} width={700} height={600} rx={120} fill="#1c2028" />
      <g transform={`rotate(-90 ${HEAD[0]} ${HEAD[1]})`}>
        <ManFace cx={HEAD[0]} cy={HEAD[1]} s={0.9} t={t} id="pgf" pal="warm" eyes="closed" talk={talk} old hair="#4a4640" shadow={shadow} tilt={tilt} />
      </g>
      {/* Half his face in shadow: the top half (from the light's side, the far half). */}
      <defs>
        <linearGradient id="pg-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000" stopOpacity={0.85} />
          <stop offset="45%" stopColor="#000" stopOpacity={0.6} />
          <stop offset="62%" stopColor="#000" stopOpacity={0.05} />
          <stop offset="100%" stopColor="#000" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={60} y={520} width={560} height={560} fill="url(#pg-face)" />
      {sheet && (
        <g>
          <path d={`M ${xs} 420 Q ${xs + 40} 640 ${xs - 6} 860 Q ${xs + 36} 1080 ${xs} 1340 L 1500 1340 L 1500 420 Z`} fill="#3a404c" />
          <path d={`M ${xs} 420 Q ${xs + 40} 640 ${xs - 6} 860 Q ${xs + 36} 1080 ${xs} 1340`} stroke="#5a606c" strokeWidth={18} fill="none" />
          <path d={`M ${xs + 120} 470 Q ${xs + 260} 800 ${xs + 160} 1300 M ${xs + 330} 450 Q ${xs + 420} 860 ${xs + 360} 1320`} stroke="#262b35" strokeWidth={12} fill="none" opacity={0.8} />
        </g>
      )}
      {/* Papa's arm, out from under the sheet: dark sleeve, dark hand, no colour. */}
      {sheet && manuHand && g > 0 && (
        <g>
          <path d={`M ${from[0] + 120} ${from[1] - 40} L ${px + 30} ${py}`} stroke="#1e222a" strokeWidth={86} strokeLinecap="round" />
          <path d={`M ${from[0] + 40} ${from[1] - 110} Q ${from[0] + 140} ${from[1] - 40} ${from[0] + 60} ${from[1] + 70} L ${from[0] + 200} ${from[1] + 60} L ${from[0] + 200} ${from[1] - 120} Z`} fill="#3a404c" />
          <ellipse cx={px} cy={py} rx={56} ry={62} fill="#3e322c" />
        </g>
      )}
      {/* Manu's arm from the bottom of frame, his hand curled on the hem (warm, lantern-lit). */}
      {sheet && manuHand && (
        <g>
          <path d={`M ${hx - 60} 2200 L ${hx - 20} ${hy + 120} L ${hx + 90} ${hy + 120} L ${hx + 150} 2200 Z`} fill="#2c3446" />
          <Hand x={hx} y={hy} rot={rot} s={0.9} skin="#b88a68" sleeve="#2c3446" curl={0.8} />
          <path d={`M ${hx - 70} ${hy - 150} Q ${hx} ${hy - 190} ${hx + 70} ${hy - 150}`} stroke="#4a505c" strokeWidth={26} fill="none" />
        </g>
      )}
      {/* Papa's fingers wrapped round Manu's wrist, over his cuff. */}
      {sheet && manuHand && g > 0.5 && (
        <g opacity={clamp01((g - 0.5) / 0.3) * (1 - open)}>
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={wrist[0] - 66 + open * 50} y={wrist[1] - 34 + k * 24} width={(124 - open * 60) * (0.75 + 0.25 * g)} height={22} rx={11} fill={k % 2 ? '#463a33' : '#4c3f37'} />
          ))}
          <rect x={wrist[0] - 82} y={wrist[1] - 44} width={30} height={64} rx={15} fill="#3e322c" />
        </g>
      )}
      {/* Rime on the cuff round the grip. */}
      {frost > 0 && Array.from({ length: 28 }).map((_, i) => {
        const a = (i * 2.39) % (Math.PI * 2), r = 80 + ((i * 37) % 60);
        const x = wrist[0] + Math.cos(a) * r, y = wrist[1] + 30 + Math.sin(a) * r * 0.8;
        return <path key={i} d={`M ${x - 7} ${y} L ${x + 7} ${y} M ${x} ${y - 7} L ${x} ${y + 7}`} stroke="#dfe8f2" strokeWidth={2.5} opacity={frost * (0.4 + 0.5 * ((i % 3) / 2))} />;
      })}
      {/* A thin thread of smoke from his sleeve. */}
      {smoke > 0 && Array.from({ length: 8 }).map((_, i) => {
        const ph = (t * 0.25 + i / 8) % 1;
        return <ellipse key={i} cx={px + 60 + Math.sin(ph * 6 + i) * 40} cy={py - 60 - ph * 560} rx={14 + ph * 60} ry={10 + ph * 36} fill="#c9ccd2" opacity={smoke * (1 - ph) * 0.32} />;
      })}
      {/* Lantern light from below-left; the top and the right fall into shadow. */}
      <Glow id="pglamp" cx={40} cy={1500} r={1100} opacity={0.2 * fl} />
      <defs>
        <radialGradient id="pg-dark" cx={360} cy={1180} r={1100} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#000" stopOpacity={0} />
          <stop offset="45%" stopColor="#000" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.85} />
        </radialGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#pg-dark)" />
      {manuHand && <Breath t={t} x={760} y={1880} s={1.2} every={3.1} seed={0.6} dir={-1} />}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#000" opacity={0.1 + dark} />
    </Zoom>
  );
};

// ---------- The far cot: Maa and Chutki ----------

// The far cot, side on, lantern from the left: Maa lying on her back under the block-print quilt, her pallu over
// her head (eyes 0 = shut, 1 = open, talk = speaking); Chutki beside her. sit 0..1: Chutki sits up, eyes shut,
// her face turned to the door (right); talk2 = Chutki speaking. Breath shows from both (the cold).
export const FarCot: React.FC<{ t: number; sit?: number; eyes?: number; talk?: number; talk2?: number; z?: number; cx?: number; cy?: number }> = ({
  t, sit = 0, eyes = 0, talk = 0, talk2 = 0, z = 1, cx = 540, cy = 1000,
}) => {
  const fl = 0.85 + 0.15 * noise2D('fcfl', t * 5, 0);
  const mo = talk * (0.3 + 0.7 * Math.abs(noise2D('fcm', t * 7, 0)));
  const mo2 = talk2 * (0.3 + 0.7 * Math.abs(noise2D('fcc', t * 7, 0)));
  const s = ease(clamp01(sit));
  const ang = -82 * (1 - s); // Chutki's body about her hips: lying (head toward Maa) → sitting up
  return (
    <Zoom z={z} cx={cx} cy={cy}>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#0b0d12" />
      <rect x={-300} y={1420} width={1680} height={800} fill="#08080a" />
      {/* The door's blue edge at the right, its light along the floor. */}
      <rect x={960} y={480} width={200} height={940} fill="#1c2c36" />
      {Array.from({ length: 8 }).map((_, r) => <circle key={r} cx={1010} cy={540 + r * 110} r={8} fill="#5a4a22" />)}
      <rect x={948} y={460} width={20} height={960} fill="#1a120a" />
      <rect x={968} y={1412} width={140} height={8} fill="#ffd58a" opacity={0.55 * fl} />
      <Glow id="fclamp" cx={60} cy={1500} r={1000} opacity={0.3 * fl} />
      <g transform="translate(560 1250) scale(1.12)">
        <Khaat w={1000} />
        <ellipse cx={-410} cy={-62} rx={96} ry={36} fill="#3e424c" />
        {/* Chutki's body, about her hips (under the quilt while she lies). */}
        <g transform={`translate(-60 -60) rotate(${ang})`}>
          <path d="M -44 0 Q -52 -100 -40 -160 Q 0 -178 40 -160 Q 52 -100 44 0 Z" fill="#7a2238" />
          {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={-24 + (i % 3) * 24} cy={-130 + Math.floor(i / 3) * 50} r={4} fill="#d8a0b0" opacity={0.5} />)}
        </g>
        {/* The quilt (block-print dots); it drops round Chutki's waist as she sits up. */}
        <path d={`M -470 -16 Q -470 -104 -330 -112 Q -160 ${lerp(-150, -64, s)} -40 ${lerp(-140, -60, s)} Q 120 -124 300 -112 Q 470 -100 480 -16 Z`} fill="#5a3a3e" />
        {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={-420 + i * 50} cy={-50 - (i % 2) * 26} r={6} fill="#7a4e52" opacity={0.6} />)}
        {/* Chutki's head: lying beside Maa, or sitting up, eyes shut, her face to the door (right). */}
        <g transform={`translate(-60 -60) rotate(${ang}) translate(0 -214)`}>
          <circle cx={0} cy={0} r={50} fill="#9a6a4e" />
          <circle cx={0} cy={0} r={50} fill="#000" opacity={0.3} />
          <path d="M -50 -4 Q -48 -56 0 -58 Q 46 -56 50 -14 Q 20 -40 -10 -34 Q -30 -20 -50 -4 Z" fill="#120e0c" />
          <path d="M -46 6 Q -66 60 -56 120" stroke="#120e0c" strokeWidth={16} strokeLinecap="round" fill="none" />
          <circle cx={-56} cy={124} r={8} fill="#a0141c" />
          <path d="M 46 -6 Q 60 4 54 14" stroke="#7a5038" strokeWidth={6} fill="none" />
          <path d="M 22 -6 q 9 5 18 0" stroke="#2a160e" strokeWidth={3.5} fill="none" />
          <path d={`M 40 26 q 5 ${1 + mo2 * 5} 0 ${2 + mo2 * 7}`} stroke="#3a1a14" strokeWidth={4} fill="none" />
        </g>
        {s > 0.6 && <Breath t={t} x={-10} y={-300} s={0.6} every={2.6} seed={1.7} />}
        {/* Maa on her back, her head on the pillow at the left end, her face turned up; pallu over her head. */}
        <g transform="translate(-410 -122) rotate(-62) scale(1.2)">
          <ellipse cx={0} cy={0} rx={84} ry={70} fill="#2a1f22" />
          <path d="M 40 -30 Q 74 -36 84 -6 Q 92 6 86 14 Q 98 22 90 30 Q 82 40 86 50 Q 74 64 50 60 Q 30 40 34 0 Z" fill="#8a6450" />
          <path d="M 40 -30 Q 74 -36 84 -6 Q 92 6 86 14 Q 98 22 90 30 Q 82 40 86 50 Q 74 64 50 60 Q 30 40 34 0 Z" fill="#000" opacity={0.2} />
          {eyes > 0.5
            ? <g><ellipse cx={64} cy={-6} rx={10} ry={6} fill="#e8e0d2" /><circle cx={68} cy={-6} r={4} fill="#120a06" /></g>
            : <path d="M 54 -4 q 10 6 20 0" stroke="#2a160e" strokeWidth={3.5} fill="none" />}
          <path d={`M 80 36 q 6 ${1 + mo * 6} 0 ${3 + mo * 8}`} stroke="#3a1a14" strokeWidth={4} fill="none" />
          {/* The pallu: over her head and down past her shoulder (a faded saree, never white). */}
          <path d="M -96 40 Q -112 -80 -10 -96 Q 70 -100 92 -40 Q 60 -64 20 -60 Q -40 -50 -46 40 Q -50 90 -30 140 L -110 140 Z" fill="#6a4a50" />
          <path d="M -10 -96 Q 70 -100 92 -40" stroke="#8a6a64" strokeWidth={4} fill="none" opacity={0.6} />
        </g>
        <Breath t={t} x={-330} y={-230} s={0.8} every={3.4} seed={0.4} />
      </g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#000" opacity={0.15} />
    </Zoom>
  );
};

// ---------- The hush ----------

// Almost black: only the lantern's small flame, turned low.
export const LauDark: React.FC<{ t: number; lit?: number }> = ({ t, lit = 0.5 }) => {
  const fl = lit * (0.8 + 0.2 * noise2D('ldfl', t * 6, 0));
  return (
    <g>
      <rect width={1080} height={1920} fill="#020203" />
      <Glow id="ldg" cx={300} cy={1480} r={260} opacity={0.18 * fl} />
      <path d="M 300 1500 C 292 1488 294 1470 300 1456 C 306 1470 308 1488 300 1500 Z" fill="#ffe2a0" opacity={fl} />
      <ellipse cx={300} cy={1478} rx={30} ry={52} fill="#ffb547" opacity={0.08 * fl} />
    </g>
  );
};

// ---------- After JS2: under the window ----------

// Manu crouched under the window, back to the wall, knees up, woollen cap; the jaali above him lets in the lane's
// fog-light. scrape 0..1: something drags along the OTHER side of the wall right behind his head, left → right:
// plaster dust trickling down where it passes (no shape, only the dust). eyes: how wide.
export const Crouch: React.FC<{ t: number; scrape?: number; z?: number }> = ({ t, scrape = -1, z = 1 }) => {
  const sx = lerp(40, 1040, clamp01(scrape));
  return (
    <Zoom z={z} cx={540} cy={1000}>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#0a0c11" />
      <rect x={-300} y={1560} width={1680} height={700} fill="#07080b" />
      {/* The window with its jaali, fog-light from the lane. */}
      <rect x={300} y={220} width={480} height={540} fill="#111a28" />
      <Glow id="crw" cx={540} cy={480} r={520} opacity={0.24} color="#9fb4d6" />
      <FogBank t={t} y={520} id="crf" opacity={0.25} spread={110} color="#8a9ab8" />
      <g stroke="#04050a" strokeWidth={18}>{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${340 + k * 100} 220 V 760`} />)}<path d="M 300 400 H 780 M 300 580 H 780" /></g>
      <rect x={300} y={220} width={480} height={540} fill="none" stroke="#1a120a" strokeWidth={36} />
      <rect x={270} y={760} width={540} height={34} fill="#1e1610" />
      {/* Old cracks in the plaster. */}
      <path d="M 80 900 l 60 40 l -20 70 l 50 60 M 960 860 l -40 60 l 30 50" stroke="#05060a" strokeWidth={4} fill="none" />
      {/* Manu: knees up, arms round them; cool rim light on his cap and shoulders from the window. */}
      <g transform="translate(540 1000)">
        <path d="M -190 560 Q -200 230 -150 140 Q -60 90 0 92 Q 60 90 150 140 Q 200 230 190 560 Z" fill="#1c2230" />
        <ellipse cx={-80} cy={330} rx={92} ry={120} fill="#252c3c" />
        <ellipse cx={80} cy={330} rx={92} ry={120} fill="#252c3c" />
        <path d="M -170 340 Q -40 420 0 400 Q 40 420 170 340 L 170 400 Q 40 470 0 450 Q -40 470 -170 400 Z" fill="#2c3446" />
        <ellipse cx={-30} cy={420} rx={34} ry={26} fill="#8a6048" />
        <ellipse cx={34} cy={424} rx={34} ry={26} fill="#8a6048" />
        {/* Head, cap. */}
        <ellipse cx={0} cy={0} rx={96} ry={110} fill="#5a4030" />
        <ellipse cx={0} cy={0} rx={96} ry={110} fill="#000" opacity={0.5} />
        <path d="M -98 -10 Q -94 -140 0 -146 Q 94 -140 98 -10 Q 0 -36 -98 -10 Z" fill="#2a2f3a" />
        <path d="M -98 -10 Q 0 -36 98 -10 L 100 22 Q 0 -6 -100 22 Z" fill="#3a404d" />
        <path d="M -98 -10 Q -94 -140 0 -146" stroke="#9fb4d6" strokeWidth={4} fill="none" opacity={0.35} />
        {/* Wide eyes, looking up and to the side. */}
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <ellipse cx={sd * 36} cy={36} rx={16} ry={11} fill="#d8d4cc" opacity={0.85} />
            <circle cx={sd * 36 + 6} cy={33} r={6} fill="#0a0604" />
          </g>
        ))}
        <path d="M -150 140 Q -60 90 0 92" stroke="#9fb4d6" strokeWidth={3} fill="none" opacity={0.25} />
      </g>
      <Breath t={t} x={560} y={1080} s={0.9} every={2.4} seed={0.2} />
      {/* The scrape behind the wall: plaster dust trickling where it passes. */}
      {scrape > 0 && scrape < 1.4 && Array.from({ length: 30 }).map((_, i) => {
        const x0 = sx - (i % 10) * 34, age = (i % 10) * 0.05 + (Math.floor(i / 10)) * 0.12;
        const y = 860 + ((t * 300 + i * 53) % 260);
        return x0 > 0 && x0 < 1080 ? <circle key={i} cx={x0 + Math.sin(i + t * 3) * 6} cy={y} r={2 + (i % 3)} fill="#8a857c" opacity={Math.max(0, 0.6 - age)} /> : null;
      })}
      {scrape > 0 && <path d={`M 20 868 Q ${sx / 2} 862 ${sx} 870`} stroke="#1e1d1a" strokeWidth={3} fill="none" opacity={0.6} />}
    </Zoom>
  );
};

// ---------- Papa, reversed ----------

// The room side on (window left, the door's edge right): Papa's cot where Manu turned it (the pillow at the door
// end), and Papa lying on it the wrong way round: head at the far end with nothing under it, his feet back at the
// door end, up on the pillow, dark. The sheet in a heap on the floor. His face in darkness, his chin dropped
// toward the door. Maa and Chutki asleep on the far cot behind. manu 0..1: Manu in the foreground (from behind).
export const Ulte: React.FC<{ t: number; z?: number; cx?: number; cy?: number; manu?: number; dark?: number }> = ({ t, z = 1, cx = 540, cy = 1100, manu = 0, dark = 0 }) => {
  const fl = 0.85 + 0.15 * noise2D('ulfl', t * 4, 0);
  return (
    <Zoom z={z} cx={cx} cy={cy}>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#0c0e13" />
      <rect x={-300} y={1360} width={1680} height={860} fill="#0a0907" />
      <rect x={60} y={560} width={260} height={360} fill="#141b28" />
      <Glow id="ulw" cx={190} cy={740} r={300} opacity={0.18} color="#9fb4d6" />
      <g stroke="#05060a" strokeWidth={10}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${100 + k * 60} 560 V 920`} />)}<path d="M 60 680 H 320 M 60 800 H 320" /></g>
      <rect x={60} y={560} width={260} height={360} fill="none" stroke="#2a1c10" strokeWidth={22} />
      <rect x={930} y={520} width={150} height={860} fill="#2f4a5a" />
      {Array.from({ length: 8 }).map((_, r) => <circle key={r} cx={990} cy={580 + r * 96} r={8} fill="#9c7a2e" />)}
      <rect x={918} y={500} width={24} height={880} fill="#2a1c10" />
      <rect x={942} y={1372} width={140} height={8} fill="#ffd58a" opacity={0.6 * fl} />
      <Lantern x={150} y={1260} s={0.55} t={t} id="ull" lit={0.6} glow={0.65} />
      {/* Maa and Chutki asleep on the far cot. */}
      <g transform="translate(470 1060) scale(0.62)">
        <Khaat w={760} />
        <path d="M -330 -16 Q -320 -110 -200 -120 Q 0 -150 200 -110 Q 330 -90 340 -16 Z" fill="#5a3a3e" />
        <ellipse cx={-280} cy={-120} rx={56} ry={46} fill="#2a1f22" />
        <path d="M -330 -110 Q -290 -180 -230 -150 Q -220 -100 -250 -80 Z" fill="#6a4a50" />
        <ellipse cx={-150} cy={-100} rx={36} ry={30} fill="#2a1f22" />
      </g>
      <Breath t={t} x={470 - 280 * 0.62 + 30} y={1060 - 140 * 0.62} s={0.7} every={3.4} seed={0.4} />
      <Breath t={t} x={470 - 150 * 0.62 + 20} y={1060 - 110 * 0.62} s={0.5} every={2.6} seed={1.7} />
      {/* The sheet in a heap on the floor. */}
      <path d="M 250 1480 Q 300 1420 420 1436 Q 520 1400 600 1444 Q 680 1430 700 1490 Q 600 1520 460 1512 Q 330 1520 250 1480 Z" fill="#363c4a" />
      <path d="M 300 1470 Q 420 1450 520 1470 M 560 1460 Q 620 1470 680 1484" stroke="#20242e" strokeWidth={6} fill="none" />
      {/* Papa's cot (the pillow at the door end). */}
      <g transform="translate(540 1300)">
        <Khaat w={720} />
        <rect x={220} y={-62} width={140} height={52} rx={24} fill="#5c616c" />
        {/* Him, the wrong way round: head at the left end on the bare ropes, chin dropped toward the door. */}
        <path d="M -300 -40 Q -290 -96 -230 -100 L -10 -96 Q 20 -94 30 -60 L 230 -66 Q 262 -66 262 -40 L 262 -14 L -300 -14 Z" fill="#232833" />
        <path d="M 30 -60 L 230 -66 Q 262 -66 262 -40 L 262 -14 L 30 -14 Z" fill="#4a4740" />
        <path d="M -230 -100 L -10 -96" stroke="#9fb4d6" strokeWidth={3} opacity={0.18} />
        <g transform="translate(-318 -66) rotate(18)">
          <ellipse cx={0} cy={0} rx={56} ry={48} fill="#120f0d" />
          <path d="M -50 -12 Q -40 -50 0 -50 Q -30 -30 -50 -12 Z" fill="#3a3632" />
          <path d="M 30 -36 Q 56 -20 54 10" stroke="#5a4636" strokeWidth={3} fill="none" opacity={0.45} />
        </g>
        {/* His feet, back at the door end, up on the pillow: two dark shapes, nothing more. */}
        {[0, 1].map((k) => <path key={k} d={`M ${270 + k * 26} -40 q 6 -60 22 -70 q 14 4 12 22 L ${308 + k * 26} -40 Z`} fill="#1a1512" />)}
      </g>
      {manu > 0 && (
        <g opacity={manu} transform="translate(250 1820) scale(1.35)">
          <path d="M -150 120 Q -140 -150 0 -170 Q 140 -150 150 120 Z" fill="#141820" />
          <ellipse cx={0} cy={-240} rx={74} ry={82} fill="#10131a" />
          <path d="M -76 -240 Q -70 -334 0 -338 Q 70 -334 76 -240 Q 0 -258 -76 -240 Z" fill="#2a2f3a" />
          <path d="M -76 -240 Q 0 -258 76 -240 L 76 -222 Q 0 -240 -76 -222 Z" fill="#3a404d" />
          <path d="M -76 -240 Q -70 -334 0 -338" stroke="#ffb547" strokeWidth={3} fill="none" opacity={0.3} />
        </g>
      )}
      {manu > 0 && <Breath t={t} x={300} y={1520} s={0.9} every={2.5} seed={0.9} />}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#000" opacity={0.16 + dark} />
    </Zoom>
  );
};
