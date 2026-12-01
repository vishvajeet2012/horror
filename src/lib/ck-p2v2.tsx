// Story 6 (चौथा कंधा) Part 2 v2 shots (story6/scriptStory/part02-script.md, the only P2 script). Night or blue
// pre-dawn only: lantern, fog, the lane's fog-light. Lore (🔒, P1 v2 and P3–P5 are made): Papa's face stays in
// shadow, no breath ever comes from him, he never looks at Maa; Maa's pallu stays on her head (her hair wet under
// it); Manu keeps his woollen cap; Chutki's shoulder mark never shows (P3 reveals it); no face under any kafan; the
// bearers are never fast. The pre-dawn thali keeps P5's ThaaliEmpty layout (window left, the cot edge, the thali
// with its diya, Manu from behind on the right). ck-p2.tsx is left as it is (P3–P5 import from it).
// Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { ManFace } from './kp-people';
import { FogBank, Lantern } from './ut';
import { Zoom } from './ut-p1';
import { Glow } from './ut-p4';
import { Ash, BanarasDoor, GROUND, Lane, NIGHT, scaleAt } from './ck-t';
import { Breath } from './ck-p1';
import { Kid, MaaClose } from './ck-p2';

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (p: number) => p * p * (3 - 2 * p);
const CAP = '#2a2f3a', CAP2 = '#3a404d';

// The lane's perspective (ck-t's Lane numbers), for things standing in it.
const TOP = (d: number) => lerp(-220, 690, d);
const wallX = (side: -1 | 1, d: number) => (side < 0 ? lerp(-40, 440, d) : lerp(1120, 640, d));
const groundPt = (d: number, u: number) => [lerp(wallX(-1, d), wallX(1, d), u), GROUND(d)] as const;

// A rope cot (khaat) side on. Origin = middle of the frame top. w = length.
const Khaat: React.FC<{ w?: number; ropes?: boolean }> = ({ w = 700, ropes = true }) => (
  <g>
    {[-1, 1].map((sd) => <rect key={sd} x={sd * (w / 2 - 20) - 14} y={-6} width={28} height={150} fill="#2e1e10" />)}
    <rect x={-w / 2} y={-14} width={w} height={34} rx={6} fill="#3e2a16" />
    {ropes && (
      <g stroke="#6a5236" strokeWidth={3} opacity={0.6}>
        {Array.from({ length: Math.round(w / 34) }).map((_, i) => <path key={i} d={`M ${-w / 2 + 10 + i * 34} -10 l 18 26`} />)}
      </g>
    )}
  </g>
);

// Manu from behind (woollen cap), shoulders up; at s = 1 the head is ~220 wide. nod: the head dips (0..1).
const ManuBack: React.FC<{ x: number; y: number; s?: number; t: number; nod?: number; rim?: string }> = ({ x, y, s = 1, t, nod = 0, rim = '#9fb4d6' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -220 260 Q -210 40 -60 0 Q 0 -10 60 0 Q 210 40 220 260 Z" fill="#141820" />
    <g transform={`translate(0 ${nod * 16}) rotate(${nod * 4})`}>
      <ellipse cx={0} cy={-80} rx={112} ry={126} fill="#0f1218" />
      <path d="M -114 -75 Q -106 -228 0 -234 Q 106 -228 114 -75 Q 0 -106 -114 -75 Z" fill={CAP} />
      <path d="M -114 -75 Q 0 -106 114 -75 L 116 -44 Q 0 -76 -116 -44 Z" fill={CAP2} />
      <path d="M -114 -75 Q -106 -228 0 -234" stroke={rim} strokeWidth={4} fill="none" opacity={0.3} />
    </g>
    <path d="M -220 260 Q -210 40 -60 0" stroke={rim} strokeWidth={4} fill="none" opacity={0.2} />
    <Breath t={t} x={-90} y={-60} s={0.9} every={2.9} seed={1.3} dir={-1} />
  </g>
);

// ---------- खतरा: the scrape line to the door ----------

// A ribbon along screen points (each with a half-width): one continuous shape, no segment joints.
const ribbon = (pts: ReadonlyArray<readonly [number, number, number]>) => {
  const L: string[] = [], R: string[] = [];
  pts.forEach(([x, y, hw], i) => {
    const [ax, ay] = pts[Math.max(0, i - 1)], [bx, by] = pts[Math.min(pts.length - 1, i + 1)];
    const dx = bx - ax, dy = by - ay, n = Math.hypot(dx, dy) || 1;
    const nx = -dy / n, ny = dx / n;
    L.push(`${(x + nx * hw).toFixed(1)},${(y + ny * hw).toFixed(1)}`);
    R.unshift(`${(x - nx * hw).toFixed(1)},${(y - ny * hw).toFixed(1)}`);
  });
  return [...L, ...R].join(' ');
};

// p < 0.45: the night lane, low, fog on the stones: a pale scraped line in the dust (a bamboo pole dragged along)
// comes out of the fog far down the lane and winds toward us and off to the right. p ≥ 0.45: house no. 4 from the
// front, the blue door shut, a small lamp over it turned low: the same line comes up from under us and ends at its
// threshold. Wilted marigold along it. p pushes in.
export const Ghisai: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const fl = 0.85 + 0.15 * noise2D('ghfl', t * 4, 0);
  if (p < 0.45) {
    const q = ease(clamp01(p / 0.45));
    const pts = Array.from({ length: 30 }).map((_, i) => {
      const d = lerp(0.96, 0.0, i / 29);
      const u = lerp(0.5, 0.8, (i / 29) ** 1.8) + 0.035 * Math.sin(i * 0.7) * (1 - i / 29);
      const [x, y] = groundPt(d, u);
      return [x, y, 24 * scaleAt(d)] as const;
    });
    return (
      <Zoom z={lerp(1.04, 1.16, q)} cx={lerp(540, 600, q)} cy={lerp(1250, 1420, q)}>
        <Lane t={t} id="gh" pal={NIGHT} night />
        <polygon points={ribbon(pts)} fill="#6f6a5e" opacity={0.5} />
        <polygon points={ribbon(pts.map(([x, y, hw]) => [x, y, hw * 0.3] as const))} fill="#090807" opacity={0.85} />
        {pts.filter((_, i) => i % 4 === 2).map(([x, y, hw], i) => (
          <ellipse key={i} cx={x + (i % 2 ? 1.6 : -1.6) * hw} cy={y - 3} rx={hw * 0.9} ry={hw * 0.5} fill={i % 3 ? '#6a3c14' : '#7a5a1c'} opacity={0.8} />
        ))}
        <FogBank t={t} y={1240} id="ghf" opacity={0.5} spread={200} color="#6a7a9a" />
        <FogBank t={t} y={1820} id="ghf2" opacity={0.3} spread={160} color="#5a6a8a" />
        <Ash t={t} n={60} opacity={0.4} />
        <rect x={-400} y={-400} width={1880} height={2720} fill="#000" opacity={0.12} />
      </Zoom>
    );
  }
  const q = ease(clamp01((p - 0.45) / 0.55));
  const line = Array.from({ length: 20 }).map((_, i) => {
    const u = i / 19;
    return [lerp(470, 540, u) + Math.sin(u * 4) * 40 * (1 - u), lerp(2000, 1540, u), lerp(46, 18, u)] as const;
  });
  return (
    <Zoom z={lerp(1.04, 1.22, q)} cx={540} cy={lerp(1150, 1300, q)}>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#0d0e12" />
      {[[80, 300, 160, 120], [860, 520, 140, 200], [120, 1100, 120, 160], [880, 1180, 120, 120]].map(([x, y, w2, h], i) => (
        <rect key={i} x={x} y={y} width={w2} height={h} rx={30} fill="#15161b" opacity={0.8} />
      ))}
      <rect x={-300} y={1545} width={1680} height={700} fill="#08080a" />
      {Array.from({ length: 7 }).map((_, k) => <path key={k} d={`M -300 ${1600 + k * 60 + k * k * 6} H 1380`} stroke="#0e0e11" strokeWidth={4} />)}
      {/* The door: frame, two blue leaves, studs; shut, dark. */}
      <rect x={262} y={500} width={556} height={1046} fill="#1a120a" />
      {[290, 540].map((x0) => (
        <g key={x0}>
          <rect x={x0} y={528} width={250} height={1012} fill="#182632" />
          <rect x={x0 + 14} y={542} width={222} height={984} fill="none" stroke="#111c25" strokeWidth={10} />
          {Array.from({ length: 10 }).map((_, r) => [0, 1, 2, 3].map((k) => <circle key={`${r}${k}`} cx={x0 + 50 + k * 50} cy={600 + r * 96} r={8} fill="#4a3c1c" />))}
        </g>
      ))}
      <path d="M 540 528 V 1540" stroke="#05070a" strokeWidth={6} />
      {Array.from({ length: 15 }).map((_, k) => {
        const uu = k / 14, x = lerp(270, 810, uu), y = 520 + Math.sin(uu * Math.PI) * 34;
        return <circle key={k} cx={x} cy={y} r={11} fill={k % 3 ? '#6a3c14' : '#7a5a1c'} />;
      })}
      <rect x={862} y={740} width={90} height={90} rx={8} fill="#2a2822" />
      <text x={907} y={808} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={64} fill="#10161c">४</text>
      <Lantern x={540} y={430} s={0.4} t={t} id="ghdl" lit={0.45} glow={0.4} />
      <Glow id="ghdg" cx={540} cy={460} r={520} opacity={0.18 * fl} />
      {/* The threshold stone; the line runs up to it and stops. */}
      <rect x={232} y={1540} width={616} height={44} fill="#3a3832" />
      <rect x={232} y={1540} width={616} height={8} fill="#57534a" opacity={0.6} />
      <polygon points={ribbon(line)} fill="#6f6a5e" opacity={0.5} />
      <polygon points={ribbon(line.map(([x, y, hw]) => [x, y, hw * 0.3] as const))} fill="#090807" opacity={0.85} />
      {line.filter((_, i) => i % 4 === 1).map(([x, y, hw], i) => (
        <ellipse key={i} cx={x + (i % 2 ? 1.7 : -1.7) * hw} cy={y} rx={hw * 0.8} ry={hw * 0.45} fill={i % 3 ? '#6a3c14' : '#7a5a1c'} opacity={0.85} />
      ))}
      <FogBank t={t} y={1700} id="ghdf" opacity={0.4} spread={160} color="#5a6a8a" />
      <Ash t={t} n={50} opacity={0.4} />
      <rect x={-300} y={-300} width={1680} height={2520} fill="#000" opacity={0.15} />
    </Zoom>
  );
};

// ---------- भोर: the thali (P5's ThaaliEmpty layout) ----------

// Pre-dawn, blue and dim: the window (left) grey-blue with fog; Papa sitting on the cot edge in profile, looking out
// of the window (never at Maa); Maa kneeling in front of him, pallu over her head, her hair wet below it, setting
// the brass thali on the floor (place 0..1): rotis, dal, a small lit diya whose flame stands dead still. Her breath
// shows; his never does. Manu from behind on the right (cap). nod: Manu's head dips (to Papa, silently).
// talk: Maa speaking. z/cx/cy push in.
export const BhorThaali: React.FC<{ t: number; place: number; talk?: number; nod?: number; z?: number; cx?: number; cy?: number }> = ({
  t, place, talk = 0, nod = 0, z = 1.02, cx = 540, cy = 1100,
}) => {
  const pl = ease(clamp01(place));
  const mo = talk * (0.3 + 0.7 * Math.abs(noise2D('btm', t * 7, 0)));
  const flame = 0.88 + 0.12 * noise2D('btd', t * 5, 0);
  return (
    <Zoom z={z} cx={cx} cy={cy}>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#151a24" />
      <rect x={-300} y={1420} width={1680} height={800} fill="#0f1116" />
      {/* Window, left: pre-dawn grey-blue, fog outside, the jaali. */}
      <rect x={40} y={520} width={300} height={440} fill="#33415a" />
      <FogBank t={t} y={820} id="btf" opacity={0.35} spread={90} color="#7a8aa8" />
      <Glow id="btw" cx={190} cy={740} r={520} opacity={0.22} color="#9fb4d6" />
      <g stroke="#0c0d12" strokeWidth={12}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${90 + k * 66} 520 V 960`} />)}<path d="M 40 670 H 340 M 40 820 H 340" /></g>
      <rect x={40} y={520} width={300} height={440} fill="none" stroke="#24180c" strokeWidth={24} />
      {/* The cot edge. */}
      <rect x={240} y={1200} width={420} height={40} fill="#3a2816" />
      <rect x={250} y={1236} width={26} height={190} fill="#2a1c0e" />
      <rect x={630} y={1236} width={26} height={190} fill="#2a1c0e" />
      {/* Papa on the cot edge, in profile, facing the window. Cold light on him; no breath. */}
      <g transform="translate(420 1210)">
        <path d="M -80 0 Q -100 -160 -60 -300 Q 0 -340 70 -300 Q 100 -160 80 0 Z" fill="#4e3a2c" />
        <path d="M -30 -310 Q 20 -200 0 0 L 80 0 Q 100 -160 70 -300 Z" fill="#3a2a20" />
        <path d="M -70 -10 L -150 -10 Q -170 60 -150 200 L -110 200 L -110 40 L -60 40 Z" fill="#2a2c34" />
        <path d="M -50 -280 Q -110 -250 -120 -170" stroke="#4e3a2c" strokeWidth={34} strokeLinecap="round" fill="none" />
        <circle cx={-120} cy={-168} r={16} fill="#6a4a3a" />
        <path d="M -80 0 Q -100 -160 -60 -300" stroke="#9fb4d6" strokeWidth={4} fill="none" opacity={0.3} />
        <ellipse cx={0} cy={-380} rx={70} ry={84} fill="#5a4a44" />
        <path d="M -66 -390 Q -86 -380 -84 -360 Q -76 -350 -66 -352" fill="#5a4a44" />
        <path d="M -40 -440 Q 0 -472 60 -440 Q 78 -400 66 -350 Q 40 -420 -30 -430 Z" fill="#3a3632" />
        <path d="M -50 -398 l 16 2" stroke="#120a06" strokeWidth={5} />
        <path d="M -10 -312 Q 30 -300 50 -320" stroke="#4a4642" strokeWidth={10} fill="none" opacity={0.6} />
        {/* The back of his head in shadow. */}
        <ellipse cx={30} cy={-380} rx={40} ry={78} fill="#000" opacity={0.4} />
        <path d="M -70 -440 Q -90 -380 -66 -300" stroke="#9fb4d6" strokeWidth={4} fill="none" opacity={0.3} />
      </g>
      {/* The thali on the floor before him: rotis, a katori of dal, a small lit diya (the flame stands still). */}
      <g transform={`translate(${lerp(560, 470, pl)} ${lerp(1330, 1470, pl)})`}>
        <ellipse cx={0} cy={0} rx={130} ry={34} fill="#7a6028" />
        <ellipse cx={0} cy={-4} rx={112} ry={26} fill="#8c7038" />
        <ellipse cx={-40} cy={-10} rx={44} ry={12} fill="#9a8458" />
        <ellipse cx={30} cy={-12} rx={26} ry={10} fill="#5a3a14" />
        <ellipse cx={74} cy={-10} rx={16} ry={6} fill="#4a2a12" />
        <path d="M 74 -14 C 68 -24 70 -40 74 -54 C 78 -40 80 -24 74 -14 Z" fill="#ffcf6a" opacity={flame} />
        <Glow id="btdg" cx={74} cy={-32} r={130} opacity={0.3 * flame} />
      </g>
      {/* Maa kneeling, facing him; pallu over her head; under it at the neck, wet hair, a drop. Arms bare. */}
      <g transform="translate(680 1490) scale(0.95)">
        <path d="M -120 0 Q -140 -200 -60 -300 Q 20 -340 90 -280 Q 140 -160 130 0 Z" fill="#4a2a30" />
        <path d={`M -60 -300 Q ${lerp(-110, -100, pl)} -250 ${lerp(-150, -170, pl)} ${lerp(-140, -60, pl)} L ${lerp(-190, -210, pl)} ${lerp(-130, -40, pl)}`} stroke="#6a4a3a" strokeWidth={26} strokeLinecap="round" fill="none" />
        <path d="M -80 -330 Q -100 -440 -10 -470 Q 80 -480 100 -380 Q 110 -300 60 -270 L -70 -290 Z" fill="#553038" />
        <path d="M -60 -420 Q -96 -410 -96 -380 Q -94 -350 -70 -340 L -50 -350 Z" fill="#6a4a3a" />
        <path d={`M -88 -366 q 4 ${2 + mo * 4} 10 ${3 + mo * 5}`} stroke="#2a120e" strokeWidth={4} fill="none" />
        <path d="M -80 -330 Q -100 -440 -10 -470 Q 80 -480 100 -380" stroke="#8a6a3a" strokeWidth={6} fill="none" opacity={0.5} />
        {/* Wet hair at the nape, under the pallu, and a drop. */}
        <path d="M 52 -292 Q 74 -280 70 -244 Q 62 -238 56 -250 Q 52 -270 44 -282 Z" fill="#120c0a" opacity={0.85} />
        <path d="M 60 -286 Q 70 -270 66 -250" stroke="#9fb4d6" strokeWidth={2} fill="none" opacity={0.4} />
        <circle cx={66} cy={-240 + ((t * 50) % 50)} r={4} fill="#b8c8e0" opacity={0.7 * (1 - ((t * 50) % 50) / 50)} />
      </g>
      <Breath t={t} x={592} y={1136} s={0.55} every={3.2} seed={0.5} dir={-1} />
      <ManuBack x={940} y={1700} s={1.05} t={t} nod={nod} />
      {/* Pre-dawn grade: cold and dim. */}
      <rect x={-300} y={-300} width={1680} height={2520} fill="#0a1a40" opacity={0.26} />
      <rect x={-300} y={-300} width={1680} height={2520} fill="#000" opacity={0.18} />
    </Zoom>
  );
};

// Papa close, pre-dawn, at the window: cold blue on his face from the left, the rest in shadow, looking out (never
// at Maa). talk: his line to Manu.
export const PapaBhor: React.FC<{ t: number; talk: number; z?: number }> = ({ t, talk, z = 1 }) => (
  <Zoom z={z} cx={560} cy={940}>
    <rect x={-300} y={-300} width={1680} height={2520} fill="#11151e" />
    <rect x={-40} y={300} width={360} height={900} fill="#2c3a52" />
    <FogBank t={t} y={800} id="pbf" opacity={0.3} spread={140} color="#7a8aa8" />
    <g stroke="#0a0b10" strokeWidth={16}>{[0, 1, 2].map((k) => <path key={k} d={`M ${40 + k * 110} 300 V 1200`} />)}</g>
    <Glow id="pbg" cx={160} cy={800} r={700} opacity={0.22} color="#9fb4d6" />
    <ManFace cx={600} cy={920} s={1.45} t={t} id="pbm" pal="warm" look={-0.9} talk={talk} old hair="#4a4640" shadow={0.3} />
    <defs>
      <linearGradient id="pb-side" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#000" stopOpacity={0} />
        <stop offset="45%" stopColor="#000" stopOpacity={0.15} />
        <stop offset="80%" stopColor="#000" stopOpacity={0.7} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.85} />
      </linearGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill="url(#pb-side)" />
    <rect x={-300} y={-300} width={1680} height={2520} fill="#0a1a40" opacity={0.3} />
    <rect x={-300} y={-300} width={1680} height={2520} fill="#000" opacity={0.2} />
  </Zoom>
);

// Maa close (ck-p2's MaaClose: her face under the pallu, eyes wet, her hand coming up to his cheek), in the pre-dawn
// blue instead of daylight.
export const MaaBhor: React.FC<{ t: number; talk: number; hand: number }> = ({ t, talk, hand }) => (
  <g>
    <MaaClose t={t} talk={talk} hand={hand} />
    <rect width={1080} height={1920} fill="#0a1a40" opacity={0.36} />
    <rect width={1080} height={1920} fill="#000" opacity={0.3} />
  </g>
);

// ---------- शाम: the kafan shop ----------

// Dusk gone to dark: a kafan shop seen from the lane, its shutter half down, a lantern hanging inside. Shelves of
// folded white cloth in the lamplight; long white kafans hanging to the floor at the right; the old shopkeeper
// behind the counter with his wooden gaz over a length of cloth. lift 0..1: he holds the gaz up against Manu (us),
// shoulder to foot. drop 0..1: a folded bundle falls off the top shelf onto the counter ("धप्प"). talk: his line.
export const ShaamDukaan: React.FC<{ t: number; talk: number; lift: number; drop?: number; z?: number }> = ({ t, talk, lift, drop = 0, z = 1.04 }) => {
  const fl = 0.85 + 0.15 * noise2D('sdfl', t * 5, 0);
  const dq = clamp01(drop), dy = lerp(560, 1250, dq * dq), drot = dq * 32;
  return (
    <Zoom z={z + lift * 0.1} cx={540} cy={1000}>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#0a0b10" />
      {/* The shop's opening; the shutter half down over it. */}
      <rect x={90} y={300} width={900} height={1100} fill="#18120c" />
      <Glow id="sdg" cx={300} cy={720} r={700} opacity={0.42 * fl} />
      {/* Shelves of folded cloth, warm in the lamplight. */}
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={110} y={660 + r * 190} width={560} height={12} fill="#2e2014" />
          {Array.from({ length: 4 }).map((_, k) => Array.from({ length: 3 }).map((__, j) => (
            <rect key={`${k}${j}`} x={126 + k * 132} y={660 + r * 190 - 36 - j * 36} width={118} height={32} rx={4} fill={j % 2 ? '#7a7466' : '#6c675a'} opacity={0.9 - r * 0.12} />
          )))}
        </g>
      ))}
      {/* The bundle: on the top shelf's end… then falling. */}
      <g transform={`translate(${lerp(780, 760, dq)} ${dy}) rotate(${drot})`}>
        <rect x={-62} y={-20} width={124} height={40} rx={6} fill="#868072" />
        <path d="M -62 -4 H 62 M -62 8 H 62" stroke="#5a564c" strokeWidth={3} />
      </g>
      <rect x={700} y={580} width={260} height={12} fill="#2e2014" />
      {/* Long kafans hanging from a beam to the floor, right. */}
      <rect x={690} y={630} width={290} height={14} fill="#24180c" />
      {[720, 800, 880].map((x, i) => (
        <g key={x}>
          <path d={`M ${x} 640 Q ${x + 8} 980 ${x - 4} 1390 L ${x + 64} 1390 Q ${x + 74} 980 ${x + 66} 640 Z`} fill={i === 0 ? '#7e7a70' : '#6e6a60'} />
          <path d={`M ${x + 22} 660 Q ${x + 26} 1000 ${x + 18} 1380 M ${x + 44} 660 Q ${x + 48} 1000 ${x + 46} 1380`} stroke="#4a4740" strokeWidth={5} fill="none" opacity={0.7} />
        </g>
      ))}
      {/* Marigold string across the top. */}
      {Array.from({ length: 16 }).map((_, k) => <circle key={k} cx={110 + k * 56} cy={650 + Math.sin((k / 15) * Math.PI) * 26} r={11} fill={k % 3 ? '#8a4a12' : '#9a7a1e'} />)}
      <Lantern x={300} y={760} s={0.5} t={t} id="sdl" lit={0.9} glow={0.5} />
      {/* The shopkeeper. */}
      <ManFace cx={500} cy={1040} s={1.0} t={t} id="sdm" pal="warm" talk={talk} old look={0} shadow={0.15} />
      {/* The shutter, half down, corrugated. */}
      <rect x={70} y={250} width={940} height={330} fill="#1a1c22" />
      {Array.from({ length: 11 }).map((_, k) => <rect key={k} x={70} y={262 + k * 30} width={940} height={8} fill="#0c0d10" />)}
      <rect x={70} y={570} width={940} height={14} fill="#2a2c32" />
      {/* Counter, a length of cloth on it. */}
      <rect x={40} y={1300} width={1000} height={620} fill="#2a1c10" />
      <rect x={40} y={1300} width={1000} height={22} fill="#4a321c" />
      <rect x={200} y={1262} width={680} height={46} rx={6} fill="#7c786c" />
      {/* The gaz: flat on the cloth… then held up against us. */}
      <g transform={`translate(${720 - lift * 120} ${1286 - lift * 360}) rotate(${-lift * 90})`}>
        <rect x={-260} y={-12} width={520} height={24} fill="#8a6a3a" />
        {Array.from({ length: 21 }).map((_, i) => <path key={i} d={`M ${-250 + i * 25} -12 v ${i % 4 ? 8 : 14}`} stroke="#2a1a0c" strokeWidth={3} />)}
      </g>
      {/* The lane's edges: dark walls, a lantern hanging outside. */}
      <rect x={-300} y={-300} width={390} height={2520} fill="#07080b" />
      <rect x={990} y={-300} width={400} height={2520} fill="#07080b" />
      <Lantern x={40} y={420} s={0.45} t={t} id="sdo" lit={0.6} glow={0.35} />
      <FogBank t={t} y={1600} id="sdf" opacity={0.3} spread={140} color="#5a6a8a" />
      <Ash t={t} n={24} color="#8c867a" opacity={0.3} speed={0.5} />
      <rect x={-300} y={-300} width={1680} height={2520} fill="#000" opacity={0.18} />
    </Zoom>
  );
};

// The back of the shop: a row of long white kafans hanging from a beam, going away from us (near left → far right),
// one lantern on a hook. Under the hem of the farthest one, two small bare feet on the floor, toes toward us (feet
// 0..1; 👁️ there from the start for anyone who looks). tremble: the lantern flame shakes. push 0..1 moves in on the
// far kafan. swing 0..1: that kafan swings hard at the camera (out and back). gone: the feet are not there any more.
const KQ = [
  { x: 120, w: 190, top: 360, bot: 1720 },
  { x: 340, w: 150, top: 480, bot: 1580 },
  { x: 515, w: 118, top: 560, bot: 1480 },
  { x: 655, w: 94, top: 620, bot: 1410 },
  { x: 770, w: 78, top: 664, bot: 1356 },
];
export const KafanQataar: React.FC<{ t: number; push: number; feet: number; tremble?: number; swing?: number; gone?: boolean }> = ({ t, push, feet, tremble = 0, swing = 0, gone = false }) => {
  const q = ease(clamp01(push));
  const shake = tremble * noise2D('kqt', t * 30, 0);
  const fl = (0.85 + 0.15 * noise2D('kqfl', t * 5, 0)) * (1 - 0.35 * tremble * Math.abs(noise2D('kqd', t * 22, 0)));
  const far = KQ[KQ.length - 1];
  const sw = Math.sin(Math.PI * clamp01(swing));
  const zz = lerp(1.02, 1.7, q), zx = lerp(540, far.x + 40, q), zy = lerp(1040, 1200, q);
  // Where the far kafan is on screen now (the swing starts from there).
  const fx = 540 + (far.x + far.w / 2 - zx) * zz, fy = 960 + ((far.top + far.bot) / 2 - zy) * zz, s0 = ((far.bot - far.top) * zz) / 840;
  return (
    <g>
      <Zoom z={zz} cx={zx} cy={zy}>
        <rect x={-400} y={-400} width={1880} height={2720} fill="#0c0b0a" />
        <rect x={-400} y={1380} width={1880} height={1000} fill="#0a0908" />
        <polygon points="-400,1380 1480,1300 1480,2400 -400,2400" fill="#0e0c0a" />
        {/* The beam the kafans hang from. */}
        <path d="M -40 330 L 1100 660" stroke="#2a1c10" strokeWidth={26} />
        {/* The lantern on its hook, near left. */}
        <g transform={`translate(${shake * 4} 0)`}>
          <Lantern x={60} y={540} s={0.5} t={t} id="kql" lit={0.85 * fl} glow={0.55 * fl} />
        </g>
        <Glow id="kqg" cx={60} cy={600} r={900} opacity={0.3 * fl} />
        {/* Far to near, so the near ones are on top. */}
        <defs>
          <linearGradient id="kq-cloth" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8e887b" />
            <stop offset="45%" stopColor="#6c675d" />
            <stop offset="100%" stopColor="#36332e" />
          </linearGradient>
          <linearGradient id="kq-fall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000" stopOpacity={0.1} />
            <stop offset="100%" stopColor="#000" stopOpacity={0.55} />
          </linearGradient>
        </defs>
        {[...KQ].reverse().map((k, i) => {
          const isFar = i === 0, shade = lerp(0.55, 0.15, (KQ.length - 1 - i) / (KQ.length - 1));
          const sway = Math.sin(t * 0.8 + i) * 4 * (isFar ? 1 - sw : 1);
          const mid = (k.top + k.bot) / 2, hem = k.w * 0.06;
          const shape = `M ${k.x} ${k.top} Q ${k.x - k.w * 0.05 + sway} ${mid} ${k.x - 4 + sway} ${k.bot} Q ${k.x + k.w * 0.25 + sway} ${k.bot + hem} ${k.x + k.w * 0.5 + sway} ${k.bot - hem * 0.5} Q ${k.x + k.w * 0.75 + sway} ${k.bot + hem} ${k.x + k.w + sway} ${k.bot} Q ${k.x + k.w * 1.05 + sway} ${mid} ${k.x + k.w} ${k.top} Z`;
          return (
            <g key={k.x} opacity={isFar ? 1 - sw * 0.9 : 1}>
              <path d={shape} fill="url(#kq-cloth)" />
              <path d={shape} fill="url(#kq-fall)" />
              <path d={shape} fill="#000" opacity={shade} />
              {[0.32, 0.68].map((u, j) => (
                <path key={u} d={`M ${k.x + k.w * u} ${k.top + 30} Q ${k.x + k.w * (u + (j ? -0.08 : 0.08)) + sway} ${mid} ${k.x + k.w * u + sway} ${k.bot - 8}`} stroke="#000" strokeWidth={k.w * 0.12} fill="none" opacity={0.16} strokeLinecap="round" />
              ))}
              <path d={`M ${k.x} ${k.top} Q ${k.x - k.w * 0.05 + sway} ${mid} ${k.x - 4 + sway} ${k.bot}`} stroke="#ffb547" strokeWidth={3} fill="none" opacity={0.22 * fl} />
            </g>
          );
        })}
        {/* Under the far kafan's hem: two small bare feet, toes toward us. */}
        {!gone && feet > 0 && (
          <g opacity={feet * (1 - sw)}>
            {[-1, 1].map((sd) => (
              <g key={sd} transform={`translate(${far.x + far.w / 2 + sd * 14} ${far.bot + 6})`}>
                <path d="M -9 -8 Q -11 6 -6 12 Q 0 15 6 12 Q 11 6 9 -8 Z" fill="#4a3022" />
                {[-5, -1.5, 2, 5.5].map((x, j) => <circle key={j} cx={x} cy={12.5} r={1.8} fill="#3a2418" />)}
              </g>
            ))}
            <ellipse cx={far.x + far.w / 2} cy={far.bot + 20} rx={34} ry={5} fill="#000" opacity={0.6} />
          </g>
        )}
        <Ash t={t} n={18} color="#8c867a" opacity={0.25} speed={0.4} />
        <rect x={-400} y={-400} width={1880} height={2720} fill="#000" opacity={0.15} />
      </Zoom>
      {/* The far kafan swinging at us: it fills the frame, then swings back. */}
      {sw > 0.02 && (
        <g transform={`translate(${lerp(fx, 540, sw)} ${lerp(fy, 960, sw)}) scale(${lerp(s0, 3.4, sw)})`}>
          <path d="M -150 -420 Q -190 0 -170 420 Q -90 450 0 410 Q 90 450 170 420 Q 196 0 150 -420 Z" fill="url(#kq-cloth)" />
          <path d="M -150 -420 Q -190 0 -170 420 Q -90 450 0 410 Q 90 450 170 420 Q 196 0 150 -420 Z" fill="url(#kq-fall)" />
          {[-80, 0, 80].map((x, j) => <path key={x} d={`M ${x} -400 Q ${x + (j - 1) * 30} 0 ${x - 6} 400`} stroke="#000" strokeWidth={30} fill="none" opacity={0.18} strokeLinecap="round" />)}
        </g>
      )}
    </g>
  );
};

// ---------- The night: by Papa's cot ----------

// From the floor beside Papa's cot (Manu's eyes, sitting there): the cot side on across the frame, the lantern turned
// low on the floor at the left, the window's faint fog-light, the blue door at the right with lamplight under it.
// ulte = false: Papa asleep with his head on the pillow at the door end (right), his feet away from the door under
// the grey sheet. ulte = true: the wrong way round again: his head at the left end on the bare ropes, chin dropped,
// his dark feet back at the door end up on the pillow, the sheet in a heap on the floor in front. His face always in
// shadow. lids 0..1: Manu's eyes closing (black from top and bottom). door 0..1: the door flung open on the lane.
export const KhaatPaas: React.FC<{ t: number; ulte: boolean; lids?: number; door?: number; z?: number; cx?: number; cy?: number; dark?: number }> = ({
  t, ulte, lids = 0, door = 0, z = 1, cx = 540, cy = 1060, dark = 0,
}) => {
  const fl = 0.85 + 0.15 * noise2D('kpfl', t * 4, 0);
  const lid = ease(clamp01(lids));
  return (
    <g>
      <Zoom z={z} cx={cx} cy={cy}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="#0b0d12" />
        <rect x={-300} y={1380} width={1680} height={840} fill="#08080a" />
        {/* Window, left. */}
        <rect x={40} y={440} width={230} height={330} fill="#121a28" />
        <Glow id="kpw" cx={155} cy={600} r={260} opacity={0.14} color="#9fb4d6" />
        <g stroke="#05060a" strokeWidth={10}>{[0, 1, 2].map((k) => <path key={k} d={`M ${92 + k * 62} 440 V 770`} />)}<path d="M 40 550 H 270 M 40 660 H 270" /></g>
        <rect x={40} y={440} width={230} height={330} fill="none" stroke="#24180c" strokeWidth={20} />
        {/* The door, right: its blue leaf; the light under it; flung open → fog-light. */}
        <rect x={900} y={400} width={200} height={990} fill="#1c2e3a" />
        {Array.from({ length: 9 }).map((_, r) => <circle key={r} cx={960} cy={460 + r * 100} r={8} fill="#5a4a22" />)}
        <rect x={886} y={380} width={22} height={1010} fill="#1a120a" />
        <rect x={908} y={1382} width={180} height={8} fill="#ffd58a" opacity={0.55 * fl * (1 - door)} />
        {door > 0 && (
          <g>
            <rect x={908} y={400} width={180} height={990} fill="#7a8aa6" opacity={0.5 * door} />
            <FogBank t={t} y={1150} id="kpdf" opacity={0.45 * door} spread={120} color="#9fb0cc" />
            <polygon points={`908,400 ${908 + 170 * (1 - door) + 24},420 ${908 + 170 * (1 - door) + 24},1370 908,1390`} fill="#1c2e3a" />
            <polygon points="908,1390 1080,1390 1080,1700 760,1700" fill="#9fb0cc" opacity={0.16 * door} />
          </g>
        )}
        <Lantern x={120} y={1520} s={0.55} t={t} id="kpl" lit={0.55} glow={0.6} />
        {/* The cot. */}
        <g transform="translate(540 1160)">
          <Khaat w={960} />
          {!ulte ? (
            <g>
              {/* Pillow at the door end, his head on it (dark, turned up); the sheet over him; feet tenting it. */}
              <rect x={310} y={-62} width={150} height={54} rx={24} fill="#3e434e" />
              <path d="M 300 -16 Q 290 -96 220 -100 Q 0 -86 -300 -72 Q -360 -110 -400 -70 L -410 -16 Z" fill="#2e3340" />
              <path d="M 220 -96 Q 0 -80 -300 -68" stroke="#1a1d24" strokeWidth={6} fill="none" />
              {[0, 1].map((k) => <path key={k} d={`M ${-372 - k * 26} -70 q -6 -40 6 -52 q 12 4 10 22 Z`} fill="#2e3340" />)}
              <g transform="translate(370 -84)">
                <ellipse cx={0} cy={0} rx={56} ry={46} fill="#14110f" />
                <path d="M 20 -44 Q 56 -30 54 4 Q 40 -24 0 -36 Z" fill="#2a2724" />
                <path d="M -54 -6 Q -50 -40 -20 -46" stroke="#ffb547" strokeWidth={3} fill="none" opacity={0.25 * fl} />
              </g>
            </g>
          ) : (
            <g>
              {/* The pillow still at the door end, his dark feet up on it; his head at the far end on the bare
                  ropes, chin dropped toward the door. The body dark (kurta, dhoti), no sheet. */}
              <rect x={310} y={-62} width={150} height={54} rx={24} fill="#3e434e" />
              <path d="M -380 -16 Q -390 -86 -320 -96 L 40 -92 Q 70 -90 80 -60 L 300 -64 Q 330 -64 330 -40 L 330 -16 Z" fill="#1c2028" />
              <path d="M 80 -60 L 300 -64 Q 330 -64 330 -40 L 330 -16 L 80 -16 Z" fill="#2e2c28" />
              <path d="M -320 -94 L 40 -90" stroke="#9fb4d6" strokeWidth={3} opacity={0.15} />
              {[0, 1].map((k) => <path key={k} d={`M ${340 + k * 30} -58 q 6 -64 24 -74 q 16 4 14 24 L ${380 + k * 30} -58 Z`} fill="#14100d" />)}
              <g transform="translate(-410 -60) rotate(22)">
                <ellipse cx={0} cy={0} rx={56} ry={48} fill="#0f0c0b" />
                <path d="M -50 -12 Q -40 -50 0 -50 Q -30 -30 -50 -12 Z" fill="#2a2724" />
              </g>
            </g>
          )}
        </g>
        {ulte && (
          <g>
            <path d="M 160 1560 Q 230 1470 400 1490 Q 540 1440 660 1500 Q 780 1480 820 1560 Q 700 1610 480 1600 Q 280 1610 160 1560 Z" fill="#262a34" />
            <path d="M 220 1540 Q 400 1500 540 1530 M 600 1520 Q 700 1530 780 1550" stroke="#14161c" strokeWidth={7} fill="none" />
          </g>
        )}
        <rect x={-300} y={-300} width={1680} height={2520} fill="#000" opacity={0.16 + dark} />
      </Zoom>
      {lid > 0 && (
        <g>
          <path d={`M -20 -20 H 1100 V ${lerp(-20, 990, lid)} Q 540 ${lerp(-20, 990, lid) + 120 * (1 - lid)} -20 ${lerp(-20, 990, lid)} Z`} fill="#000" />
          <path d={`M -20 1940 H 1100 V ${lerp(1940, 930, lid)} Q 540 ${lerp(1940, 930, lid) - 100 * (1 - lid)} -20 ${lerp(1940, 930, lid)} Z`} fill="#000" />
        </g>
      )}
    </g>
  );
};

// ---------- The empty place ----------

// The far cot, side on, lantern from the left (P1 v2's FarCot): Maa asleep on her back under the block-print quilt,
// her pallu over her head; beside her Chutki's place empty, the quilt thrown back, the dent still in the mattress, one
// red ribbon left on the sheet. The door at the right wide open on the lane's fog-light. z/cx/cy push in.
export const KhaaliCot: React.FC<{ t: number; z?: number; cx?: number; cy?: number }> = ({ t, z = 1, cx = 540, cy = 1000 }) => {
  const fl = 0.85 + 0.15 * noise2D('kcfl', t * 5, 0);
  return (
    <Zoom z={z} cx={cx} cy={cy}>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#0b0d12" />
      <rect x={-300} y={1420} width={1680} height={800} fill="#08080a" />
      {/* The door, right, wide open: the lane's fog-light, fog drifting in along the floor. */}
      <rect x={960} y={480} width={200} height={940} fill="#566684" />
      <FogBank t={t} y={1260} id="kcdf" opacity={0.4} spread={120} color="#9fb0cc" />
      <polygon points="960,480 1000,500 1000,1400 960,1420" fill="#1c2c36" />
      <rect x={948} y={460} width={20} height={960} fill="#1a120a" />
      <polygon points="968,1420 1080,1420 1080,1700 760,1700" fill="#8a9cbc" opacity={0.12} />
      <Glow id="kclamp" cx={60} cy={1500} r={1000} opacity={0.28 * fl} />
      <g transform="translate(560 1250) scale(1.12)">
        <Khaat w={1000} />
        <ellipse cx={-410} cy={-62} rx={96} ry={36} fill="#3e424c" />
        {/* The quilt over Maa; thrown back on Chutki's side. */}
        <path d="M -470 -16 Q -470 -104 -330 -112 Q -230 -126 -150 -110 Q -120 -60 -150 -16 Z" fill="#5a3a3e" />
        <path d="M -150 -110 Q -60 -120 40 -92 Q 160 -150 300 -112 Q 470 -100 480 -16 L -150 -16 Q -120 -60 -150 -110 Z" fill="#4a3034" />
        <path d="M 40 -92 Q 160 -150 300 -112 Q 260 -80 120 -76 Z" fill="#3a2428" />
        {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-420 + i * 30} cy={-50 - (i % 2) * 26} r={6} fill="#7a4e52" opacity={0.6} />)}
        {/* The dent where she lay, and her red ribbon on the sheet. */}
        <path d="M -120 -24 Q -40 -44 40 -26" stroke="#1a1416" strokeWidth={12} fill="none" opacity={0.7} />
        <path d="M -40 -40 q 14 -10 28 0 q -14 8 -28 0 Z M -12 -40 l 20 14 M -12 -40 l 16 -16" stroke="#a0141c" strokeWidth={5} fill="#a0141c" />
        {/* Maa on her back, pallu over her head, eyes shut. */}
        <g transform="translate(-410 -122) rotate(-62) scale(1.2)">
          <ellipse cx={0} cy={0} rx={84} ry={70} fill="#2a1f22" />
          <path d="M 40 -30 Q 74 -36 84 -6 Q 92 6 86 14 Q 98 22 90 30 Q 82 40 86 50 Q 74 64 50 60 Q 30 40 34 0 Z" fill="#7a5644" />
          <path d="M 40 -30 Q 74 -36 84 -6 Q 92 6 86 14 Q 98 22 90 30 Q 82 40 86 50 Q 74 64 50 60 Q 30 40 34 0 Z" fill="#000" opacity={0.25} />
          <path d="M 54 -4 q 10 6 20 0" stroke="#2a160e" strokeWidth={3.5} fill="none" />
          <path d="M -96 40 Q -112 -80 -10 -96 Q 70 -100 92 -40 Q 60 -64 20 -60 Q -40 -50 -46 40 Q -50 90 -30 140 L -110 140 Z" fill="#5a3e44" />
        </g>
        <Breath t={t} x={-330} y={-230} s={0.8} every={3.4} seed={0.4} />
      </g>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#000" opacity={0.2} />
    </Zoom>
  );
};

// ---------- The lane: pulling Chutki off the bier ----------

// In the night lane, close and low: Chutki (8) facing us with the bier's bamboo pole on her small shoulder (the
// left of frame), running up and back to the bier's corner (top left: the shroud's edge, marigold, a bearer's
// hanging white kurta, no feet). Manu's arms round her waist from behind, pulling her to the right, away from it
// (pull 0..1; she fights him, the pole stays). drag 0..1: the bier, without hurry, takes her one step back (left).
// talk: she screams. snap 0..1: the pole flies off her shoulder at the camera.
export const ChutkiPull: React.FC<{ t: number; talk: number; pull: number; drag?: number; snap?: number }> = ({ t, talk, pull, drag = 0, snap = 0 }) => {
  const jit = pull * (1 - clamp01(snap * 3)) * noise2D('cpj', t * 14, 0) * 10;
  const dq = ease(clamp01(drag)), sn = clamp01(snap);
  const kx = 580 + pull * 30 - dq * 80 + jit, ky = 1770 - dq * 10;
  const ks = 2.15;
  // Her shoulder (where the pole rests), in frame coords: Kid's left shoulder ~ (-62, -300) local.
  const sh = [kx - 62 * ks, ky - 300 * ks] as const;
  const corner = [-100, 230] as const;
  const mo = talk * (0.4 + 0.6 * Math.abs(noise2D('cpm', t * 9, 0)));
  // The pole: from the corner to her shoulder… then whipping off at us (swinging down and growing).
  const tip = [lerp(sh[0], 1150, sn), lerp(sh[1], 1950, sn)] as const;
  const pw = lerp(30, 360, sn ** 1.4);
  return (
    <g>
      <rect x={-100} y={-100} width={1280} height={2120} fill="#06080d" />
      <Glow id="cpm" cx={600} cy={500} r={700} opacity={0.12} color="#9fb4d6" />
      <FogBank t={t} y={1300} id="cpf" opacity={0.42} spread={200} color="#6a7a9a" />
      {/* Lane walls, dark, at the edges. */}
      <polygon points="-100,-100 120,-100 180,1920 -100,1920" fill="#0a0d15" />
      <polygon points="1180,-100 960,-100 900,1920 1180,1920" fill="#080b12" />
      {/* The bier's corner: frame, shroud edge, marigold; a bearer's white kurta hanging beside it. */}
      <g transform={`translate(${-dq * 40} 0)`}>
        <polygon points="380,120 -100,40 -100,330 320,330" fill="#2e2214" />
        <path d="M 360 300 Q 180 210 -100 170 L -100 360 Q 120 380 320 360 Z" fill="#a8a396" />
        <path d="M 320 330 Q 130 300 -100 280" stroke="#7a7466" strokeWidth={6} fill="none" />
        {Array.from({ length: 8 }).map((_, k) => <circle key={k} cx={290 - k * 50} cy={300 - k * 12 + Math.sin(k) * 8} r={13} fill={k % 3 ? '#a8601a' : '#b88a26'} />)}
        <path d="M 90 380 Q 110 900 80 1500 L -100 1500 L -100 380 Z" fill="#7e796e" />
        <path d="M 40 400 Q 50 900 30 1500" stroke="#4a463e" strokeWidth={8} fill="none" opacity={0.6} />
      </g>
      {/* Chutki, half lit. */}
      <g transform={`translate(${kx} ${ky}) scale(${ks})`}>
        <Kid t={t} light={0.55} />
        {/* Her mouth open, screaming. */}
        <ellipse cx={0} cy={-338} rx={10 + mo * 4} ry={6 + mo * 12} fill="#1a0806" />
        {/* Her hand gripping the pole at her shoulder. */}
        <circle cx={-70} cy={-326} r={15} fill="#6a4a36" />
      </g>
      {/* The pole on her shoulder, out of the bier's corner. */}
      {sn < 1 && (
        <g>
          <polygon points={`${corner[0]},${corner[1] - 20} ${corner[0]},${corner[1] + 20} ${tip[0] + pw * 0.3},${tip[1] + pw * 0.45} ${tip[0] - pw * 0.3},${tip[1] - pw * 0.45}`} fill="#6b5030" />
          <path d={`M ${corner[0]} ${corner[1]} L ${tip[0]} ${tip[1]}`} stroke="#a8804e" strokeWidth={Math.max(3, pw * 0.15)} opacity={0.5} />
          {sn > 0.05 && [1, 2, 3].map((k) => (
            <path key={k} d={`M ${corner[0]} ${corner[1]} L ${lerp(sh[0], tip[0], 1 - k * 0.18)} ${lerp(sh[1], tip[1], 1 - k * 0.18)}`} stroke="#6b5030" strokeWidth={pw * 0.5} opacity={0.22} />
          ))}
          {sn > 0.3 && (
            <g>
              <ellipse cx={tip[0]} cy={tip[1]} rx={pw * 0.42} ry={pw * 0.36} fill="#8a6a40" />
              <ellipse cx={tip[0]} cy={tip[1]} rx={pw * 0.25} ry={pw * 0.21} fill="#4a3420" />
            </g>
          )}
        </g>
      )}
      {/* Manu's arms round her waist from behind, his hands locked over her frock. */}
      <g transform={`translate(${pull * 26 + jit} 0)`}>
        <path d={`M 1180 1500 Q ${kx + 260} 1230 ${kx + 40} 1210`} stroke="#1c2230" strokeWidth={90} fill="none" strokeLinecap="round" />
        <path d={`M 940 1920 Q ${kx + 40} 1420 ${kx - 60} 1260`} stroke="#252c3c" strokeWidth={90} fill="none" strokeLinecap="round" />
        <ellipse cx={kx + 20} cy={1220} rx={46} ry={34} fill="#7a5644" />
        <ellipse cx={kx - 70} cy={1262} rx={46} ry={34} fill="#6a4a3a" />
        <path d={`M 1180 1500 Q ${kx + 260} 1230 ${kx + 40} 1210`} stroke="#9fb4d6" strokeWidth={3} fill="none" opacity={0.2} />
      </g>
      <Ash t={t} n={60} />
      <rect x={-100} y={-100} width={1280} height={2120} fill="#000" opacity={0.12} />
    </g>
  );
};

// ---------- Home: the door at his back ----------

// The chain latch at the top of the door, close: Manu's hand hooking the ring (hook 0..1), the chain shaking.
export const KundiClose: React.FC<{ t: number; hook: number }> = ({ t, hook }) => {
  const h = ease(clamp01(hook)), sh = (1 - h) * noise2D('kch', t * 20, 0) * 8;
  return (
    <Zoom z={2.3} cx={560} cy={680}>
      <BanarasDoor t={t} under={0.5} crack={0.6} dark={0.25} />
      <g transform={`translate(${sh} 0)`}>
        <circle cx={lerp(600, 534, h)} cy={lerp(820, 640, h)} r={16} stroke="#5a5a5a" strokeWidth={7} fill="none" />
        <path d={`M 700 1100 Q ${lerp(660, 600, h)} ${lerp(940, 760, h)} ${lerp(610, 548, h)} ${lerp(850, 664, h)}`} stroke="#1c2230" strokeWidth={60} fill="none" strokeLinecap="round" />
        <ellipse cx={lerp(608, 546, h)} cy={lerp(830, 650, h)} rx={30} ry={22} fill="#6a4a3a" />
      </g>
      <rect x={0} y={0} width={1080} height={1920} fill="#000" opacity={0.15} />
    </Zoom>
  );
};

// Manu sitting on the floor with his back against the closed blue door, facing us; Chutki curled in his lap, her face
// in his chest, one small hand clutching her own shoulder over the frock (the mark never shows), shaking. The gap
// between the door leaves runs up right behind his head, lamplight in it. pant: his breathing (0..1). scrape 0..1:
// something scraping in the gap (dust trickling out of it). pole 0..1: the end of a bamboo pole slides out of the gap
// above his head, toward us, and comes down onto his right shoulder (left of frame). press 0..1: it bears down, his
// shoulder sags under it.
export const DoorBack: React.FC<{ t: number; pant?: number; scrape?: number; pole?: number; press?: number; z?: number }> = ({ t, pant = 0, scrape = -1, pole = 0, press = 0, z = 1.12 }) => {
  const fl = 0.85 + 0.15 * noise2D('dbfl', t * 4, 0);
  const pr = ease(clamp01(press)), pq = ease(clamp01(pole));
  const breath = pant * Math.sin(t * 9) * 6;
  const shiver = noise2D('dbc', t * 18, 0) * 3;
  const sag = pr * 50;
  // The pole: out of the gap above his head (540, 830), passing beside his head (behind it, as drawn), its end
  // landing on his right shoulder (left of frame) at (372, 1222).
  const ex = lerp(540, 372, pq), ey = lerp(830, 1222, pq) + sag, w = lerp(10, 56, pq);
  const my = 1180 + breath * 0.3;
  return (
    <Zoom z={z} cx={540} cy={1200}>
      <BanarasDoor t={t} under={0.45} crack={0.75} dark={0.3} />
      {/* Dust trickling out of the gap where something scrapes. */}
      {scrape > 0 && scrape < 1.3 && Array.from({ length: 16 }).map((_, i) => {
        const y = 740 + ((t * 260 + i * 41) % 300);
        return <circle key={i} cx={540 + Math.sin(i * 1.7 + t * 4) * 8} cy={y} r={2 + (i % 3)} fill="#8a857c" opacity={0.5 * clamp01(scrape * 3)} />;
      })}
      {/* His body, sitting against the door, knees up (Chutki in his lap goes in front). */}
      <g transform={`translate(540 ${my})`}>
        <g transform={`rotate(${-pr * 6} -120 40) translate(0 ${sag * 0.5})`}>
          <path d="M -190 500 Q -205 170 -150 70 Q -80 22 0 24 Q 80 22 150 70 Q 205 170 190 500 Z" fill="#1c2230" />
          <path d="M -150 70 Q -80 22 0 24" stroke="#ffb547" strokeWidth={3} fill="none" opacity={0.3 * fl} />
        </g>
        {/* Shins and knees, up on either side of her. */}
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <path d={`M ${sd * 70} 640 Q ${sd * 130} 470 ${sd * 150} 430 Q ${sd * 200} 420 ${sd * 215} 470 Q ${sd * 200} 600 ${sd * 160} 700 Z`} fill="#252c3c" />
            <ellipse cx={sd * 182} cy={446} rx={42} ry={36} fill="#2c3446" />
          </g>
        ))}
      </g>
      {/* The pole's shaft, behind his head. */}
      {pq > 0 && (
        <g>
          <polygon points={`540,${830 - 5} 540,${830 + 5} ${ex + w * 0.4},${ey + w * 0.35} ${ex - w * 0.4},${ey - w * 0.35}`} fill="#6b5030" />
          <path d={`M 540 830 L ${ex} ${ey}`} stroke="#a8804e" strokeWidth={Math.max(2, w * 0.18)} opacity={0.5} />
        </g>
      )}
      <g transform={`translate(540 ${my})`}>
        {/* His head (cap), winded, mouth open; under the press it tips toward the shoulder. */}
        <g transform={`translate(${shiver + 20} ${-90 + sag * 0.7}) rotate(${pr * 14})`}>
          <ellipse cx={0} cy={0} rx={88} ry={102} fill="#5a4030" />
          <ellipse cx={28} cy={0} rx={62} ry={100} fill="#000" opacity={0.5} />
          <path d="M -90 -10 Q -86 -132 0 -138 Q 86 -132 90 -10 Q 0 -34 -90 -10 Z" fill={CAP} />
          <path d="M -90 -10 Q 0 -34 90 -10 L 92 20 Q 0 -6 -92 20 Z" fill={CAP2} />
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <ellipse cx={sd * 32} cy={32} rx={15 - pr * 6} ry={10 - pr * 6} fill="#d8d4cc" opacity={0.8} />
              <circle cx={sd * 32} cy={32} r={5} fill="#0a0604" />
            </g>
          ))}
          <ellipse cx={0} cy={74} rx={15} ry={6 + Math.abs(breath) * 1.2 + pr * 8} fill="#1a0806" />
          <path d="M -88 0 Q -84 58 -56 88" stroke="#ffb547" strokeWidth={3} fill="none" opacity={0.3 * fl} />
        </g>
        {/* Chutki in his lap: the back of her head (plaits, red ribbons), her frock; her hand at her shoulder. */}
        <g transform={`translate(${shiver * 1.5} 250)`}>
          <path d="M -120 220 Q -130 80 -60 40 Q 0 20 60 40 Q 130 80 120 220 Z" fill="#5a1c2c" />
          <circle cx={0} cy={0} r={64} fill="#120e0c" />
          <path d="M 0 -64 V 40" stroke="#2a2420" strokeWidth={4} />
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <path d={`M ${sd * 54} 10 Q ${sd * 70} 80 ${sd * 60} 140`} stroke="#120e0c" strokeWidth={18} strokeLinecap="round" fill="none" />
              <circle cx={sd * 60} cy={142} r={9} fill="#a0141c" />
            </g>
          ))}
          <ellipse cx={70} cy={70} rx={26} ry={20} fill="#6a4a36" />
          <path d="M 60 60 q 16 -6 28 6" stroke="#3a2418" strokeWidth={3} fill="none" />
        </g>
        {/* His arms round her. */}
        <path d="M -185 110 Q -190 360 -50 430" stroke="#1c2230" strokeWidth={56} fill="none" strokeLinecap="round" />
        <path d="M 185 110 Q 190 360 50 430" stroke="#1c2230" strokeWidth={56} fill="none" strokeLinecap="round" />
        <ellipse cx={-40} cy={432} rx={30} ry={22} fill="#6a4a36" />
        <ellipse cx={40} cy={432} rx={30} ry={22} fill="#5a3e2e" />
      </g>
      <Breath t={t} x={560} y={1170} s={0.9} every={1.6} seed={0.2} />
      {/* The pole's cut end, resting on his shoulder in front of everything. */}
      {pq > 0.6 && (
        <g>
          <ellipse cx={ex} cy={ey} rx={w * 0.5} ry={w * 0.42} fill="#8a6a40" />
          <ellipse cx={ex} cy={ey} rx={w * 0.3} ry={w * 0.25} fill="#4a3420" />
        </g>
      )}
      <Lantern x={130} y={1760} s={0.5} t={t} id="dbl" lit={0.5} glow={0.5} />
      <rect x={-300} y={-300} width={1680} height={2520} fill="#000" opacity={0.14} />
    </Zoom>
  );
};
