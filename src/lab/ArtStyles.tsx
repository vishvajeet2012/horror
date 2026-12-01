// Story 3 "तेरह दिन" art-style test: one scene drawn five ways so the user can pick a look.
// Frame N = style N (0 Egyptian tomb wall, 1 Rajasthani phad, 2 shadow puppet, 3 charcoal sketch, 4 woodcut).
//   node tools/stills.mjs ArtStyles 0 0.034 0.067 0.1 0.134 --png
// The scene: Babuji laid on the floor under a white sheet, a diya at his head, the pind thali on the window
// sill that the crow won't touch, his garlanded photo, two women mourning, and his soul standing behind them.
import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FONT } from '../lib/fonts';

type Paint = { fill?: string; stroke?: string; sw?: number; op?: number; filter?: string; dash?: string };
type Kind =
  | 'wall' | 'floor' | 'winFrame' | 'night' | 'moon' | 'bars' | 'sill' | 'plate' | 'pind' | 'crow' | 'crowEye'
  | 'frame' | 'photoBg' | 'skinM' | 'skinF' | 'hairW' | 'hairB' | 'cloth' | 'bier' | 'garland' | 'tilak' | 'diya'
  | 'flame' | 'soulSkin' | 'soulCloth' | 'soulEye' | 'glasses' | 'sari1' | 'sari2' | 'border' | 'eye' | 'line';
type Palette = Record<Kind, Paint> & { soulShawl?: Paint };

const at = (p: Paint) => ({
  fill: p.fill ?? 'none', stroke: p.stroke, strokeWidth: p.sw, opacity: p.op, filter: p.filter,
  strokeDasharray: p.dash, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const,
});

// ---------- Shared shapes (1080 x 1920) ----------

const SHROUD = 'M 236 1206 C 270 1168 340 1158 430 1164 C 570 1172 700 1158 820 1172 C 872 1178 904 1194 914 1222 C 920 1252 900 1272 858 1278 L 254 1282 C 226 1278 216 1240 236 1206 Z';
// Lying on his back, head at the left: forehead, nose pointing up, lips, chin toward the chest.
const HEAD = 'M 146 1236 C 144 1206 160 1190 186 1186 L 200 1168 L 208 1184 L 218 1186 L 220 1192 L 226 1194 C 236 1196 244 1206 244 1220 C 244 1248 220 1264 190 1264 C 164 1264 148 1254 146 1236 Z';
const HAIR = 'M 146 1236 C 144 1206 160 1190 180 1188 C 166 1200 160 1218 162 1238 C 164 1252 174 1260 188 1264 C 164 1264 148 1254 146 1236 Z';
const FLAME = 'M 111 1190 C 128 1218 130 1248 111 1262 C 92 1248 94 1218 111 1190 Z';
const DIYA = 'M 60 1268 C 70 1302 152 1302 162 1268 C 130 1276 92 1276 60 1268 Z';
const CROW_BODY = 'M -36 -46 C -24 -78 22 -84 52 -64 C 82 -48 116 -38 136 -28 L 116 -20 C 84 -24 62 -18 40 -12 C 10 -6 -18 -14 -32 -28 Z';
const CROW_BEAK = 'M -60 -72 L -100 -58 L -60 -52 Z';
const SOUL_DHOTI = 'M 440 1000 L 640 1000 L 652 1190 L 428 1190 Z';
const SOUL_KURTA = 'M 474 738 C 500 726 580 726 606 738 C 640 750 662 770 668 806 L 690 1080 C 620 1100 460 1100 390 1080 L 412 806 C 418 770 440 750 474 738 Z';
const SOUL_SLEEVES = ['M 420 790 C 400 840 392 920 396 1000 L 432 1004 C 432 930 436 860 450 800 Z', 'M 660 790 C 680 840 688 920 684 1000 L 648 1004 C 648 930 644 860 630 800 Z'];
const SOUL_HANDS = ['M 398 1000 C 392 1032 400 1058 414 1060 C 428 1058 434 1032 430 1004 Z', 'M 682 1000 C 688 1032 680 1058 666 1060 C 652 1058 646 1032 650 1004 Z'];
const SOUL_SADRI = ['M 474 738 C 500 760 518 792 528 842 L 528 1010 L 444 1010 L 428 802 C 434 770 450 750 474 738 Z', 'M 606 738 C 580 760 562 792 552 842 L 552 1010 L 636 1010 L 652 802 C 646 770 630 750 606 738 Z'];
// Kneeling woman, facing left, origin on the floor under her knees.
const W_LEGS = 'M -100 0 C -104 -36 -84 -70 -40 -78 L 70 -86 C 104 -82 122 -50 120 0 Z';
const W_TORSO = 'M -26 -78 C -40 -130 -36 -190 -14 -222 L 34 -224 C 54 -196 64 -140 70 -86 Z';
const W_PALLU = 'M -30 -258 C -28 -300 34 -308 50 -268 C 62 -236 76 -160 94 -84 L 66 -84 C 56 -150 44 -208 26 -234 C 10 -250 -14 -252 -30 -258 Z';

const along = (n: number, f: (u: number) => [number, number]) => Array.from({ length: n }).map((_, i) => f(i / (n - 1)));
const bez = (p0: number[], p1: number[], p2: number[], p3: number[]) => (u: number): [number, number] => {
  const a = (1 - u) ** 3, b = 3 * (1 - u) ** 2 * u, c = 3 * (1 - u) * u ** 2, d = u ** 3;
  return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
};

// A thick limb drawn as a stroke, with the palette's outline (if any) around it.
const Limb: React.FC<{ d: string; w: number; p: Paint }> = ({ d, w, p }) => (
  <g opacity={p.op} filter={p.filter}>
    {p.stroke && <path d={d} fill="none" stroke={p.stroke} strokeWidth={w + 2 * (p.sw ?? 3)} strokeLinecap="round" strokeLinejoin="round" />}
    <path d={d} fill="none" stroke={p.fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

// A woman kneeling in grief: sitting back on her heels, the pallu over her head, one hand pressed to her
// forehead, the other on the floor; a tear running from her eye.
const Mourner: React.FC<{ x: number; y: number; flip: boolean; P: Palette; sari: 'sari1' | 'sari2' }> = ({ x, y, flip, P, sari }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <Limb d="M 22 -200 C 0 -150 -34 -110 -62 -90" w={18} p={P.skinF} />
    <path d={W_LEGS} {...at(P[sari])} />
    <path d="M -100 -4 C -60 -10 80 -10 120 -4" {...at({ ...P.border, fill: 'none', sw: (P.border.sw ?? 0) + 8 })} />
    <path d={W_TORSO} {...at(P[sari])} />
    <path d={W_PALLU} {...at(P[sari])} />
    <path d="M 46 -262 C 58 -230 72 -160 90 -88" {...at({ ...P.border, fill: 'none', sw: (P.border.sw ?? 0) + 6 })} />
    <ellipse cx={-4} cy={-252} rx={26} ry={30} {...at(P.skinF)} />
    <path d="M -28 -260 L -40 -248 L -28 -242 Z" {...at(P.skinF)} />
    <path d="M -26 -268 C -18 -280 2 -284 18 -276" {...at({ ...P.hairB, fill: 'none', sw: 6 })} />
    <ellipse cx={-14} cy={-258} rx={8} ry={4.5} {...at(P.eye)} />
    <path d="M -16 -252 C -18 -244 -20 -238 -19 -230" {...at({ stroke: '#3a6ab8', sw: 3, op: P.eye.fill === 'url(#shGlow)' ? 0 : 0.9 })} />
    <Limb d="M 2 -214 L -52 -196 L -40 -272" w={20} p={P.skinF} />
    <ellipse cx={-38} cy={-280} rx={12} ry={16} {...at(P.skinF)} />
    <ellipse cx={-64} cy={-88} rx={14} ry={9} {...at(P.skinF)} />
  </g>
);

const Crow: React.FC<{ P: Palette }> = ({ P }) => (
  <g transform="translate(880 708)">
    <path d="M -4 -14 L -8 0 M 10 -14 L 8 0" {...at({ ...P.crow, fill: 'none', sw: 4 })} />
    <path d={CROW_BODY} {...at(P.crow)} />
    <circle cx={-42} cy={-64} r={21} {...at(P.crow)} />
    <path d={CROW_BEAK} {...at(P.crow)} />
    <circle cx={-48} cy={-68} r={4.5} {...at(P.crowEye)} />
    <path d="M -10 -52 C 20 -62 60 -52 100 -34" {...at({ stroke: P.crowEye.fill, sw: 2, op: 0.5 })} />
  </g>
);

// Everything in the room, painted with the given palette.
const Figures: React.FC<{ P: Palette }> = ({ P }) => {
  const garland = along(13, bez([300, 1172], [360, 1206], [450, 1206], [520, 1170]));
  const frameGarland = along(17, bez([126, 406], [104, 760], [356, 760], [334, 406]));
  return (
    <g>
      <rect x={0} y={300} width={1080} height={1000} {...at(P.wall)} />
      <rect x={0} y={1300} width={1080} height={340} {...at(P.floor)} />
      {/* Window, night, moon, bars, sill with the thali the crow won't touch. */}
      <rect x={690} y={380} width={300} height={330} {...at(P.winFrame)} />
      <rect x={712} y={400} width={256} height={292} {...at(P.night)} />
      <circle cx={918} cy={462} r={34} {...at(P.moon)} />
      {[775, 840, 905].map((x) => <line key={x} x1={x} y1={400} x2={x} y2={692} {...at(P.bars)} />)}
      <rect x={668} y={706} width={344} height={24} {...at(P.sill)} />
      <ellipse cx={760} cy={704} rx={54} ry={12} {...at(P.plate)} />
      {[[740, 692], [762, 688], [784, 692]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={12} {...at(P.pind)} />)}
      <Crow P={P} />
      {/* His photo with a marigold garland. */}
      <rect x={120} y={400} width={220} height={280} {...at(P.frame)} />
      <rect x={140} y={420} width={180} height={240} {...at(P.photoBg)} />
      <path d="M 160 660 C 168 604 292 600 302 660 Z" {...at(P.cloth)} />
      <path d="M 206 486 C 206 456 238 444 258 458 L 268 482 L 262 486 L 266 500 L 258 504 L 262 512 C 258 530 244 542 228 542 C 210 542 200 528 200 510 C 200 498 202 492 206 486 Z" {...at(P.skinM)} />
      <path d="M 202 492 C 196 456 230 436 262 452 C 250 450 236 454 226 466 C 216 480 214 500 214 520 C 204 512 198 504 202 492 Z" {...at(P.hairW)} />
      <path d="M 244 514 C 252 506 266 508 268 514 C 262 520 252 520 244 514 Z" {...at(P.hairW)} />
      <rect x={234} y={475} width={24} height={17} rx={5} {...at(P.glasses)} />
      <path d="M 257 484 L 266 482" {...at({ ...P.glasses, fill: 'none' })} />
      <ellipse cx={246} cy={484} rx={5} ry={3} {...at(P.eye)} />
      {frameGarland.map(([x, y], i) => <circle key={`fg${i}`} cx={x} cy={y} r={11} {...at(P.garland)} />)}
      {/* His soul, standing behind the family, looking straight at us. */}
      <g>
        <path d={SOUL_DHOTI} {...at(P.soulCloth)} />
        {SOUL_HANDS.map((d) => <path key={d} d={d} {...at(P.soulSkin)} />)}
        {SOUL_SLEEVES.map((d) => <path key={d} d={d} {...at(P.soulCloth)} />)}
        <path d={SOUL_KURTA} {...at(P.soulCloth)} />
        {SOUL_SADRI.map((d) => <path key={d} d={d} {...at({ ...P.soulCloth, fill: P.soulShawl?.fill ?? P.soulCloth.fill })} />)}
        {[860, 910, 960].map((y) => <circle key={y} cx={522} cy={y} r={5} {...at(P.line)} />)}
        <path d="M 522 690 L 520 736 L 560 736 L 558 690 Z" {...at(P.soulSkin)} />
        {[488, 592].map((x) => <ellipse key={x} cx={x} cy={636} rx={9} ry={16} {...at(P.soulSkin)} />)}
        <ellipse cx={540} cy={630} rx={52} ry={64} {...at(P.soulSkin)} />
        <path d="M 486 640 C 478 584 508 556 540 556 C 572 556 602 584 594 640 C 590 610 572 590 540 590 C 508 590 490 610 486 640 Z" {...at(P.hairW)} />
        {[0, 1, 2].map((k) => <path key={k} d={`M ${512 + k * 16} 566 C ${520 + k * 16} 576 ${524 + k * 16} 584 ${528 + k * 16} 592`} {...at({ ...P.line, fill: 'none', op: 0.5 })} />)}
        {[520, 560].map((x) => <g key={x}><ellipse cx={x} cy={628} rx={11} ry={7} {...at(P.soulEye)} /><rect x={x - 19} y={616} width={38} height={24} rx={7} {...at(P.glasses)} /></g>)}
        <path d="M 539 626 L 541 626" {...at({ ...P.glasses, fill: 'none' })} />
        <path d="M 540 636 L 535 660 L 546 662" {...at({ ...P.line, fill: 'none' })} />
        <path d="M 504 682 C 516 664 564 664 576 682 C 566 694 556 686 540 686 C 524 686 514 694 504 682 Z" {...at(P.hairW)} />
        <path d="M 526 696 C 534 700 546 700 554 696" {...at({ ...P.line, fill: 'none' })} />
      </g>
      {/* Babuji on the floor: the bier sheet, the shroud, his head, white hair, tilak, garland, tied toes. */}
      <rect x={150} y={1276} width={800} height={24} {...at(P.bier)} />
      <path d={SHROUD} {...at(P.cloth)} />
      <path d="M 892 1200 C 898 1172 914 1170 918 1198 M 904 1214 C 912 1190 926 1190 928 1214" {...at({ ...P.cloth, sw: (P.cloth.sw ?? 2) })} />
      <path d={HEAD} {...at(P.skinM)} />
      <path d={HAIR} {...at(P.hairW)} />
      <path d="M 184 1198 L 196 1196" {...at({ ...P.line, fill: 'none' })} />
      <ellipse cx={176} cy={1186} rx={4} ry={8} {...at(P.tilak)} />
      {garland.map(([x, y], i) => <circle key={`g${i}`} cx={x} cy={y} r={10} {...at(P.garland)} />)}
      {/* The diya at his head. */}
      <path d={FLAME} {...at(P.flame)} />
      <path d={DIYA} {...at(P.diya)} />
      {/* Two women mourning, hands raised to their heads. */}
      <Mourner x={300} y={1600} flip P={P} sari="sari1" />
      <Mourner x={800} y={1600} flip={false} P={P} sari="sari2" />
    </g>
  );
};

const Title: React.FC<{ color: string; font?: string; shadow?: string; sub?: string }> = ({ color, font = FONT.title, shadow = 'none', sub = '#ffffff' }) => (
  <g>
    <text x={540} y={210} textAnchor="middle" fontFamily={font} fontSize={130} fill={color} style={{ filter: shadow }}>तेरह दिन</text>
    <text x={540} y={272} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={40} fill={sub} opacity={0.85}>दिन 1</text>
  </g>
);

const Label: React.FC<{ n: number; name: string; bg: string; fg: string }> = ({ n, name, bg, fg }) => (
  <g>
    <rect x={140} y={1700} width={800} height={110} rx={55} fill={bg} />
    <text x={540} y={1772} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={52} fill={fg}>{n} — {name}</text>
  </g>
);

// ---------- 1. Egyptian tomb wall ----------

const EG_LINE = '#1c140c';
const egP = (): Palette => {
  const o = (fill: string, sw = 4): Paint => ({ fill, stroke: EG_LINE, sw });
  return {
    wall: { fill: 'url(#egWall)' }, floor: o('#a8783e', 0), winFrame: o('#2a4a8a'), night: o('#3a5a8c'), moon: o('#e8b840'),
    bars: { stroke: EG_LINE, sw: 10 }, sill: o('#c8443a'), plate: o('#d8a838'), pind: o('#f4eedc', 3), crow: o('#16120e', 2), crowEye: { fill: '#e8b840' },
    frame: o('#2a4a8a', 5), photoBg: o('#e8d4a0'), skinM: o('#a8502c'), skinF: o('#d89a50'), hairW: o('#ece6da', 3), hairB: o('#16120e'),
    cloth: o('#f4eedc'), bier: o('#2a4a8a'), garland: o('#e88a1a', 2), tilak: { fill: '#c8241c' }, diya: o('#a8502c'), flame: o('#f0b830', 3),
    soulSkin: { fill: '#c8d4dc', stroke: EG_LINE, sw: 4, op: 0.92, dash: '14 8' }, soulCloth: { fill: '#e8eef2', stroke: EG_LINE, sw: 4, op: 0.85, dash: '14 8' },
    soulShawl: { fill: '#c8d8e8' }, soulEye: { fill: '#000' }, glasses: { stroke: EG_LINE, sw: 4 }, sari1: o('#f4eedc'), sari2: o('#f4eedc'), border: { stroke: '#2a4a8a', sw: 2 },
    eye: { fill: '#fff', stroke: EG_LINE, sw: 3 }, line: { stroke: EG_LINE, sw: 3 },
  };
};
const Glyph: React.FC<{ k: number; x: number; y: number }> = ({ k, x, y }) => {
  const s = { fill: 'none', stroke: EG_LINE, strokeWidth: 3.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const g = [
    <g key="eye"><path d="M -20 0 C -10 -12 10 -12 20 0 C 10 10 -10 10 -20 0 Z" {...s} /><circle r={5} fill={EG_LINE} /><path d="M -4 8 L -10 22 M 8 8 C 14 16 18 20 22 18" {...s} /></g>,
    <g key="crow"><path d="M -18 6 C -10 -12 12 -12 22 0 L 10 4 Z M -18 -2 L -26 0 L -18 4" {...s} fill="#2a4a8a" /></g>,
    <g key="diya"><path d="M -18 6 C -12 18 12 18 18 6 Z" {...s} fill="#a8502c" /><path d="M 0 -18 C 7 -8 7 2 0 4 C -7 2 -7 -8 0 -18 Z" {...s} fill="#f0b830" /></g>,
    <g key="water"><path d="M -22 -6 l 7 -6 l 7 6 l 7 -6 l 7 6 l 7 -6 M -22 8 l 7 -6 l 7 6 l 7 -6 l 7 6 l 7 -6" {...s} stroke="#2a4a8a" /></g>,
    <g key="lotus"><path d="M 0 16 L 0 -2 M 0 -2 C -14 -6 -16 -18 -10 -22 C -6 -14 -2 -10 0 -2 C 2 -10 6 -14 10 -22 C 16 -18 14 -6 0 -2" {...s} fill="#3a8a5a" /></g>,
    <g key="man"><circle cx={0} cy={-16} r={6} {...s} /><path d="M 0 -10 L 0 8 L -8 22 M 0 8 L 8 22 M -10 -2 L 10 -2" {...s} /></g>,
  ];
  return <g transform={`translate(${x} ${y})`}>{g[k % g.length]}</g>;
};
const Egyptian: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="egWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e4c88a" />
        <stop offset="100%" stopColor="#cfa964" />
      </linearGradient>
      <filter id="egGrain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={3} seed={4} />
        <feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.25  0 0 0 0 0.12  0 0 0 0.45 0" />
      </filter>
      <radialGradient id="egVig" cx="50%" cy="50%" r="75%">
        <stop offset="55%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#1a0c02" stopOpacity={0.75} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="#2a1a0c" />
    <Figures P={egP()} />
    {/* Registers: block borders above and below the scene, glyph columns down the sides. */}
    {[290, 1640].map((y) => (
      <g key={y}>
        <rect x={0} y={y} width={1080} height={12} fill={EG_LINE} />
        {Array.from({ length: 27 }).map((_, i) => <rect key={i} x={i * 40} y={y + 12} width={40} height={30} fill={['#2a4a8a', '#c8443a', '#3a8a5a', '#e8b840'][i % 4]} stroke={EG_LINE} strokeWidth={3} />)}
        <rect x={0} y={y + 42} width={1080} height={8} fill={EG_LINE} />
      </g>
    ))}
    {[44, 1036].map((x, c) => (
      <g key={x}>
        <rect x={x - 34} y={350} width={68} height={1280} fill="#e8d4a0" stroke={EG_LINE} strokeWidth={3} opacity={0.9} />
        {Array.from({ length: 18 }).map((_, i) => <Glyph key={i} k={i + c * 3} x={x} y={390 + i * 70} />)}
      </g>
    ))}
    <rect width={1080} height={1920} filter="url(#egGrain)" />
    <rect width={1080} height={1920} fill="url(#egVig)" />
    {/* Title in a cartouche. */}
    <rect x={250} y={86} width={580} height={200} rx={100} fill="#1c2a4c" stroke="#e8b840" strokeWidth={8} />
    <Title color="#e8b840" sub="#f4eedc" />
    <Label n={1} name="मिस्री दीवार (Egyptian)" bg="#1c2a4c" fg="#e8b840" />
  </g>
);

// ---------- 2. Rajasthani phad scroll ----------

const PH_LINE = '#100806';
const phP = (): Palette => {
  const o = (fill: string, sw = 5): Paint => ({ fill, stroke: PH_LINE, sw });
  return {
    wall: { fill: '#e8a628' }, floor: o('#c0281c', 0), winFrame: o('#2a6a3a'), night: o('#3a5a9c'), moon: o('#fff2c0'),
    bars: { stroke: PH_LINE, sw: 10 }, sill: o('#2a6a3a'), plate: o('#f0c030'), pind: o('#fffaf0', 3), crow: o('#100806', 2), crowEye: { fill: '#f0c030' },
    frame: o('#c0281c', 6), photoBg: o('#fff2c0'), skinM: o('#d8844c'), skinF: o('#f0a868'), hairW: o('#fffaf0', 4), hairB: o('#100806'),
    cloth: o('#fffaf0'), bier: o('#2a6a3a'), garland: o('#f07818', 3), tilak: { fill: '#c0281c' }, diya: o('#a8401c'), flame: o('#ffd030', 4),
    soulSkin: { fill: '#a8c4e4', stroke: PH_LINE, sw: 5, op: 0.9 }, soulCloth: { fill: '#d8e6f4', stroke: PH_LINE, sw: 5, op: 0.85 },
    soulShawl: { fill: '#8aa8d0' }, soulEye: { fill: '#000' }, glasses: { stroke: PH_LINE, sw: 5 }, sari1: o('#c0281c'), sari2: o('#2a6a3a'), border: { stroke: '#f0c030', sw: 2 },
    eye: { fill: '#fff', stroke: PH_LINE, sw: 3.5 }, line: { stroke: PH_LINE, sw: 4 },
  };
};
const Phad: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#7a1810" />
    <Figures P={phP()} />
    {/* Phad fillers: little flowers in the empty wall. */}
    {[[420, 360], [600, 340], [120, 760], [330, 800], [640, 780], [900, 820], [460, 1100], [980, 1130], [60, 1120]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-12} rx={6} ry={12} transform={`rotate(${a})`} fill="#c0281c" stroke={PH_LINE} strokeWidth={2} />)}
        <circle r={6} fill="#2a6a3a" stroke={PH_LINE} strokeWidth={2} />
      </g>
    ))}
    {/* Thick red border with a yellow vine of dots. */}
    <path d="M 0 0 H 1080 V 1920 H 0 Z M 34 300 V 1640 H 1046 V 300 Z" fill="#b0201a" fillRule="evenodd" />
    <rect x={34} y={300} width={1012} height={1340} fill="none" stroke={PH_LINE} strokeWidth={8} />
    {Array.from({ length: 60 }).map((_, i) => {
      const u = i / 60, per = 2 * (1012 + 1340), d = u * per;
      const [x, y] = d < 1012 ? [34 + d, 300] : d < 1012 + 1340 ? [1046, 300 + d - 1012] : d < 2024 + 1340 ? [1046 - (d - 1352), 1640] : [34, 1640 - (d - 3364)];
      return <circle key={i} cx={x} cy={y} r={7} fill="#f0c030" stroke={PH_LINE} strokeWidth={2} />;
    })}
    <Title color="#f0c030" sub="#fff2c0" shadow="drop-shadow(0 4px 0 #100806)" />
    <Label n={2} name="राजस्थानी फड़" bg="#100806" fg="#f0c030" />
  </g>
);

// ---------- 3. Shadow puppet ----------

const SH = '#080402';
const shP = (): Palette => {
  const b: Paint = { fill: SH };
  const hole: Paint = { fill: 'url(#shGlow)' };
  return {
    wall: { fill: 'none' }, floor: { fill: 'none' }, winFrame: b, night: { fill: 'url(#shGlow)', op: 0.9 }, moon: { fill: SH, op: 0.25 },
    bars: { stroke: SH, sw: 12 }, sill: b, plate: b, pind: b, crow: b, crowEye: hole,
    frame: b, photoBg: hole, skinM: b, skinF: b, hairW: b, hairB: b, cloth: b, bier: b, garland: b, tilak: hole, diya: b,
    flame: { fill: '#fff0c0', filter: 'url(#shSoft)' },
    soulSkin: { fill: '#2a2420', op: 0.55, filter: 'url(#shFar)' }, soulCloth: { fill: '#2a2420', op: 0.5, filter: 'url(#shFar)' },
    soulEye: { fill: '#ffe8b0' }, glasses: { stroke: '#2a2420', sw: 4, op: 0.5 }, sari1: b, sari2: b, border: { stroke: 'url(#shGlow)', sw: 2, dash: '4 10' },
    eye: hole, line: { stroke: 'url(#shGlow)', sw: 3 },
  };
};
const Shadow: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="shGlow" gradientUnits="userSpaceOnUse" cx={560} cy={900} r={1100}>
        <stop offset="0%" stopColor="#ffd890" />
        <stop offset="35%" stopColor="#f0962c" />
        <stop offset="70%" stopColor="#8a3208" />
        <stop offset="100%" stopColor="#1a0602" />
      </radialGradient>
      <filter id="shSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={6} /></filter>
      <filter id="shFar" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={9} /></filter>
      <filter id="shEdge" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={1.6} /></filter>
      <filter id="shCloth" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="1.4 0.08" numOctaves={2} seed={9} />
        <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.05  0 0 0 0 0  0 0 0 0.35 0" />
      </filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#shGlow)" />
    <g filter="url(#shEdge)"><Figures P={shP()} /></g>
    <rect x={0} y={1598} width={1080} height={60} fill={SH} filter="url(#shEdge)" />
    {/* The puppeteers' rods running down from the hands. */}
    {[[252, 1344, 210, 1920], [286, 1334, 330, 1920], [748, 1344, 790, 1920], [814, 1334, 770, 1920], [420, 1000, 380, 1920], [660, 1000, 700, 1920]].map(([x1, y1, x2, y2], i) => (
      <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={SH} strokeWidth={4} opacity={i > 3 ? 0.35 : 0.85} />
    ))}
    <rect width={1080} height={1920} filter="url(#shCloth)" />
    <Title color={SH} sub="#2a1206" />
    <Label n={3} name="छाया कठपुतली (Shadow)" bg={SH} fg="#f0962c" />
  </g>
);

// ---------- 4. Charcoal sketch ----------

const CH = '#2a2622';
const chP = (): Palette => {
  const s = (sw = 3.5, fill = 'none', op?: number): Paint => ({ fill, stroke: CH, sw, filter: 'url(#chRough)', op });
  return {
    wall: { fill: 'none' }, floor: { fill: 'url(#chHatch)', op: 0.5 }, winFrame: s(5), night: { fill: '#8a8478', op: 0.6, filter: 'url(#chSmudge)' }, moon: s(3, '#e8e2d4'),
    bars: { stroke: CH, sw: 7, filter: 'url(#chRough)' }, sill: s(4), plate: s(3), pind: s(2.5, '#f4f0e6'), crow: { fill: '#1a1714', stroke: CH, sw: 2, filter: 'url(#chRough)' }, crowEye: { fill: '#b8201c' },
    frame: s(5), photoBg: s(2, '#d8d0c0'), skinM: s(3, '#c8bca8'), skinF: s(3, '#d4c8b4'), hairW: s(2, '#f4f0e6'), hairB: s(3, CH),
    cloth: s(3.5, '#f4f0e6'), bier: s(4, '#8a8278'), garland: s(2, '#d89040'), tilak: { fill: '#b8201c' }, diya: s(3, '#8a6a4a'), flame: { fill: '#f0a020', op: 0.85, filter: 'url(#chSmudge)' },
    soulSkin: { fill: 'none', stroke: CH, sw: 2, op: 0.55, filter: 'url(#chRough)' }, soulCloth: { fill: 'none', stroke: CH, sw: 2, op: 0.45, filter: 'url(#chRough)' },
    soulEye: { fill: '#0e0c0a' }, glasses: { stroke: CH, sw: 2.5, op: 0.6, filter: 'url(#chRough)' }, sari1: s(3.5, '#c8c0b0'), sari2: s(3.5, '#b0a898'), border: { stroke: CH, sw: 2 },
    eye: { fill: '#f4f0e6', stroke: CH, sw: 2 }, line: { stroke: CH, sw: 3, filter: 'url(#chRough)' },
  };
};
const Sketch: React.FC = () => (
  <g>
    <defs>
      <filter id="chRough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={2} seed={3} />
        <feDisplacementMap in="SourceGraphic" scale={6} />
      </filter>
      <filter id="chSmudge" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={10} /></filter>
      <filter id="chPaper" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} seed={11} />
        <feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.18  0 0 0 0 0.15  0 0 0 0.3 0" />
      </filter>
      <pattern id="chHatch" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
        <line x1={0} y1={0} x2={0} y2={14} stroke={CH} strokeWidth={2} />
      </pattern>
    </defs>
    <rect width={1080} height={1920} fill="#e8e2d4" />
    {/* Smudged darkness pooling in the corners and behind the soul. */}
    <ellipse cx={540} cy={820} rx={240} ry={380} fill="#4a4640" opacity={0.22} filter="url(#chSmudge)" />
    <rect x={0} y={300} width={1080} height={1340} fill="url(#chHatch)" opacity={0.12} />
    <Figures P={chP()} />
    <ellipse cx={111} cy={1230} rx={70} ry={80} fill="#f0a020" opacity={0.25} filter="url(#chSmudge)" />
    <rect width={1080} height={1920} filter="url(#chPaper)" />
    <g filter="url(#chRough)"><Title color={CH} sub="#4a4640" /></g>
    <Label n={4} name="कोयला स्केच (Charcoal)" bg={CH} fg="#e8e2d4" />
  </g>
);

// ---------- 5. Woodcut ----------

const WD = '#f0eadc';
const wdP = (): Palette => {
  const w = (fill: string, sw = 4): Paint => ({ fill, stroke: WD, sw, filter: 'url(#wdRough)' });
  return {
    wall: { fill: 'url(#wdDark)' }, floor: { fill: 'url(#wdMid)' }, winFrame: w('#000', 5), night: { fill: '#000' }, moon: w(WD, 0),
    bars: { stroke: WD, sw: 8, filter: 'url(#wdRough)' }, sill: w('url(#wdMid)'), plate: w('#000'), pind: w(WD, 0), crow: { fill: '#000', stroke: WD, sw: 3, filter: 'url(#wdRough)' }, crowEye: { fill: '#e0241c' },
    frame: w('#000', 5), photoBg: w('url(#wdMid)'), skinM: w('url(#wdLight)'), skinF: w('url(#wdLight)'), hairW: w(WD, 2), hairB: w('#000'),
    cloth: w(WD, 3), bier: w('url(#wdMid)'), garland: { fill: '#000', stroke: WD, sw: 2.5 }, tilak: { fill: '#e0241c' }, diya: w('#000'), flame: { fill: '#e0241c', stroke: '#ff8a40', sw: 3 },
    soulSkin: { fill: 'url(#wdLight)', stroke: WD, sw: 3, op: 0.6, filter: 'url(#wdRough)' }, soulCloth: { fill: 'url(#wdMid)', stroke: WD, sw: 3, op: 0.5, filter: 'url(#wdRough)' },
    soulEye: { fill: '#e0241c' }, glasses: { stroke: WD, sw: 3 }, sari1: w('url(#wdMid)'), sari2: w('url(#wdDark)'), border: { stroke: WD, sw: 2 },
    eye: { fill: WD, stroke: '#000', sw: 2 }, line: { stroke: '#000', sw: 3 },
  };
};
const Woodcut: React.FC = () => (
  <g>
    <defs>
      {[['wdLight', 6], ['wdMid', 3], ['wdDark', 1.4]].map(([id, sw]) => (
        <pattern key={id as string} id={id as string} width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <rect width={11} height={11} fill="#000" />
          <line x1={0} y1={0} x2={0} y2={11} stroke={WD} strokeWidth={sw as number} />
        </pattern>
      ))}
      <filter id="wdRough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={5} />
        <feDisplacementMap in="SourceGraphic" scale={4} />
      </filter>
      <filter id="wdInk" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={2} seed={2} />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.1" />
      </filter>
    </defs>
    <rect width={1080} height={1920} fill="#000" />
    <Figures P={wdP()} />
    {/* Carved light rays from the diya. */}
    {Array.from({ length: 9 }).map((_, i) => {
      const a = -80 + i * 20, r1 = 120, r2 = 260 + (i % 2) * 60;
      const x = (r: number) => 111 + Math.cos((a * Math.PI) / 180) * r, y = (r: number) => 1230 + Math.sin((a * Math.PI) / 180) * r;
      return <line key={i} x1={x(r1)} y1={y(r1)} x2={x(r2)} y2={y(r2)} stroke="#e0241c" strokeWidth={4} opacity={0.6} />;
    })}
    <rect width={1080} height={1920} filter="url(#wdInk)" opacity={0.25} />
    <Title color="#e0241c" sub={WD} />
    <Label n={5} name="काठ-छाप (Woodcut)" bg={WD} fg="#000" />
  </g>
);

const STYLES = [Egyptian, Phad, Shadow, Sketch, Woodcut];

export const ArtStyles: React.FC = () => {
  const S = STYLES[Math.min(useCurrentFrame(), STYLES.length - 1)];
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920"><S /></svg>
    </AbsoluteFill>
  );
};
