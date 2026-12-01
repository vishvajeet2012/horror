// Story 3 (तेरह दिन) in काठ-छाप — a woodcut print come to life. Black ink is the uncarved block, warm paper
// white is what the knife cut away; mid tones are carved hatching (T1 dark .. T3 light). Red only belongs to
// the other world: the diya's flame, the soul's eyes, tilak, sindoor, kumkum on the pind.
// Lines "boil" (the displacement re-seeds every 3 frames) so every frame looks freshly carved.
import React from 'react';
import { noise2D } from '@remotion/noise';

export const INK = '#060505';
export const PAPER = '#efe7d6';
export const RED = '#d22a1e';
export const T1 = 'url(#wcT1)', T2 = 'url(#wcT2)', T3 = 'url(#wcT3)';

// Patterns, the carving wobble, ink grain. Put once at the top of each frame's svg.
export const WoodDefs: React.FC<{ frame: number; boil?: number }> = ({ frame, boil = 3.5 }) => {
  const seed = Math.floor(frame / 3) % 40;
  return (
    <defs>
      <pattern id="wcT1" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <rect width={11} height={11} fill={INK} /><line x1={0} y1={0} x2={0} y2={11} stroke={PAPER} strokeWidth={2.2} />
      </pattern>
      <pattern id="wcT2" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <rect width={11} height={11} fill={INK} /><line x1={0} y1={0} x2={0} y2={11} stroke={PAPER} strokeWidth={5.5} />
      </pattern>
      <pattern id="wcT3" width={11} height={11} patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <rect width={11} height={11} fill={PAPER} /><line x1={0} y1={0} x2={0} y2={11} stroke={INK} strokeWidth={2.2} />
      </pattern>
      <pattern id="wcBrick" width={60} height={30} patternUnits="userSpaceOnUse">
        <rect width={60} height={30} fill={INK} />
        <path d="M 0 1 H 60 M 0 16 H 60 M 30 1 V 16 M 0 16 V 30 M 60 16 V 30" stroke={PAPER} strokeWidth={2.4} />
      </pattern>
      <filter id="wcRough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={2} seed={seed} />
        <feDisplacementMap in="SourceGraphic" scale={boil} />
      </filter>
      <filter id="wcGrain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={2} seed={seed + 3} />
        <feColorMatrix values="0 0 0 0 0.02  0 0 0 0 0.02  0 0 0 0 0.02  0 0 0 -2.2 1.25" />
      </filter>
      <filter id="wcGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={10} /></filter>
      <filter id="wcGlow3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={3} /></filter>
    </defs>
  );
};

// Ink grain over everything and a rough carved border, like a print pulled off the block.
export const PrintFrame: React.FC = () => (
  <g>
    <rect width={1080} height={1920} filter="url(#wcGrain)" opacity={0.55} />
    <path d="M 0 0 H 1080 V 1920 H 0 Z M 34 34 V 1886 H 1046 V 34 Z" fill={INK} fillRule="evenodd" />
    <rect x={34} y={34} width={1012} height={1852} fill="none" stroke={PAPER} strokeWidth={5} filter="url(#wcRough)" />
  </g>
);

// ---------- Fire ----------

// The diya: clay bowl, oil, a red flame with a paper-white core. lean -1..1 bends the flame (toward the
// camera when it grows); rays = carved light around it.
export const Diya: React.FC<{ x: number; y: number; s?: number; t: number; lean?: number; rays?: number; id?: string; flame?: number }> = ({ x, y, s = 1, t, lean = 0, rays = 0, id = 'd', flame = 1 }) => {
  const fl = (1 + noise2D(`${id}f`, t * 6, 0) * 0.1) * flame, sk = noise2D(`${id}k`, t * 4, 1) * 8 + lean * 18;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {rays > 0 && Array.from({ length: 14 }).map((_, i) => {
        const a = (-90 - 80 + i * (160 / 13)) * (Math.PI / 180), r1 = 120, r2 = 230 + (i % 3) * 50;
        return <line key={i} x1={100 + Math.cos(a) * r1} y1={-70 + Math.sin(a) * r1} x2={100 + Math.cos(a) * r2} y2={-70 + Math.sin(a) * r2} stroke={i % 2 ? RED : PAPER} strokeWidth={4} opacity={rays * (i % 2 ? 0.7 : 0.45)} />;
      })}
      <circle cx={100} cy={-70} r={110} fill={RED} opacity={0.12 * fl} filter="url(#wcGlow)" />
      <g transform={`translate(100 -16) skewX(${-sk}) scale(${Math.max(0.05, flame)} ${Math.max(0.02, fl)}) translate(-100 16)`} opacity={flame > 0.03 ? 1 : 0}>
        <path d="M 100 -14 C 124 -50 120 -92 100 -128 C 80 -92 76 -50 100 -14 Z" fill={RED} />
        <path d="M 100 -24 C 110 -46 108 -70 100 -92 C 92 -70 90 -46 100 -24 Z" fill={PAPER} />
      </g>
      <path d="M 60 -6 C 80 -16 98 -18 108 -12 C 98 -2 80 4 62 4 Z" fill={PAPER} stroke={INK} strokeWidth={3} />
      <path d="M -82 -2 C -70 42 70 42 82 -2 C 60 -10 -60 -10 -82 -2 Z" fill={PAPER} stroke={INK} strokeWidth={3} />
      <path d="M -70 16 C -50 38 50 38 70 16 C 40 26 -40 26 -70 16 Z" fill={T3} />
      <ellipse cx={0} cy={-2} rx={72} ry={8} fill={INK} />
      <path d="M -60 18 l 12 8 l 12 -8 l 12 8 l 12 -8 l 12 8 l 12 -8 l 12 8 l 12 -8 l 12 8" stroke={INK} strokeWidth={2.5} fill="none" />
    </g>
  );
};

// Incense: carved smoke lines rising and curling.
export const Smoke: React.FC<{ x: number; y: number; t: number; h?: number; op?: number }> = ({ x, y, t, h = 300, op = 0.8 }) => (
  <g opacity={op}>
    {[0, 1, 2].map((k) => {
      const pts = Array.from({ length: 9 }).map((_, i) => {
        const u = i / 8;
        return [x + Math.sin(u * 5 + t * 1.2 + k * 2) * (8 + u * 40) + k * 6, y - u * h];
      });
      return <path key={k} d={`M ${pts.map((p) => p.join(' ')).join(' L ')}`} stroke={PAPER} strokeWidth={3 - k * 0.6} fill="none" opacity={1 - k * 0.25} />;
    })}
  </g>
);

// ---------- Crows ----------

// A crow in profile facing left (flip = facing right). flap 0..1 opens the wings (flying), stare 0..1
// turns the head to the camera, one eye red.
export const Crow: React.FC<{ x: number; y: number; s?: number; flip?: boolean; flap?: number; t: number; stare?: number; id: string; peck?: number }> = ({ x, y, s = 1, flip = false, flap = 0, t, stare = 0, id, peck = 0 }) => {
  const wingA = flap > 0 ? Math.sin(t * 22 + x) * 55 : 0;
  const bob = noise2D(`${id}b`, t * 2, 0) * 4 + peck * 18;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {flap > 0 && (
        <g transform={`translate(30 -70) rotate(${-wingA})`} opacity={flap}>
          <path d="M 0 0 C -30 -90 10 -170 90 -210 C 70 -140 60 -80 50 0 Z" fill={INK} stroke={PAPER} strokeWidth={2.5} />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${10 + k * 10} -10 L ${30 + k * 16} ${-120 - k * 18}`} stroke={PAPER} strokeWidth={1.8} />)}
        </g>
      )}
      <path d="M -6 -14 L -12 0 L -26 4 M -12 0 L -2 6 M 14 -14 L 10 0 L -4 4 M 10 0 L 20 6" stroke={PAPER} strokeWidth={2.5} fill="none" opacity={flap > 0.5 ? 0 : 1} />
      <path d="M -50 -60 C -36 -100 30 -108 70 -84 C 110 -64 150 -50 176 -36 L 150 -26 C 110 -30 84 -22 56 -14 C 16 -6 -24 -18 -44 -36 Z" fill={INK} stroke={PAPER} strokeWidth={2.5} />
      <path d="M -10 -70 C 30 -86 90 -70 150 -40 C 100 -44 50 -44 0 -40 Z" fill={INK} stroke={PAPER} strokeWidth={1.8} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${10 + k * 26} -62 C ${40 + k * 26} -60 ${70 + k * 22} -50 ${96 + k * 16} -42`} stroke={PAPER} strokeWidth={1.5} fill="none" />)}
      <g transform={`translate(0 ${bob})`}>
        {stare < 0.5 ? (
          <g>
            <circle cx={-56} cy={-84} r={28} fill={INK} stroke={PAPER} strokeWidth={2.5} />
            <path d="M -80 -94 L -132 -78 L -80 -70 Z" fill={T2} stroke={PAPER} strokeWidth={2} />
            <circle cx={-64} cy={-90} r={6} fill={PAPER} />
            <circle cx={-65} cy={-90} r={3} fill={INK} />
          </g>
        ) : (
          <g>
            <circle cx={-50} cy={-86} r={30} fill={INK} stroke={PAPER} strokeWidth={2.5} />
            <path d="M -58 -82 L -50 -60 L -42 -82 Z" fill={T2} stroke={PAPER} strokeWidth={2} />
            <circle cx={-64} cy={-94} r={7} fill={RED} />
            <circle cx={-64} cy={-94} r={14} fill={RED} opacity={0.35} filter="url(#wcGlow3)" />
            <circle cx={-36} cy={-94} r={6} fill={PAPER} />
            <circle cx={-36} cy={-94} r={3} fill={INK} />
          </g>
        )}
      </g>
    </g>
  );
};

// ---------- People ----------

type Hair = 'short' | 'sari' | 'open' | 'plaits' | 'babuji' | 'pandit';
type Mood = 'neutral' | 'worried' | 'guilty' | 'scared' | 'sly' | 'stern' | 'angry' | 'smile' | 'blank';

// A frontal bust, carved: paper-white face lit from the left (the diya), the right side hatched, heavy
// carved features. look -1..1 moves the eyes.
export const Bust: React.FC<{ x: number; y: number; s?: number; hair: Hair; mood?: Mood; look?: number; t: number; id: string; child?: boolean; moustache?: boolean; bindi?: boolean; sindoor?: boolean; earrings?: boolean; tilak?: boolean; glasses?: boolean; cloth?: string; blink?: boolean; old?: boolean; sariTone?: string; lookY?: number }> = ({
  x, y, s = 1, hair, mood = 'neutral', look = 0, t, id, child = false, moustache = false, bindi = false, sindoor = false, earrings = false, tilak = false, glasses = false, cloth = T1, blink = true, old = false, sariTone = T2, lookY = 0,
}) => {
  const lx = look * 8 + noise2D(`${id}l`, Math.floor(t * 1.3), 0) * 2;
  const bl = blink && (t + x * 0.01) % 4.2 < 0.12 ? 0.15 : 1;
  const eyeR = child ? 1.2 : 1;
  const browIn = mood === 'worried' || mood === 'scared' ? -10 : mood === 'guilty' ? -4 : mood === 'sly' ? 6 : mood === 'stern' ? 10 : mood === 'angry' ? 15 : 0;
  const ey = child ? 4 : -8;
  const FACE = child
    ? 'M 0 -118 C 74 -118 102 -70 102 -4 C 102 66 66 116 0 122 C -66 116 -102 66 -102 -4 C -102 -70 -74 -118 0 -118 Z'
    : 'M 0 -130 C 70 -130 104 -80 104 -10 C 104 60 72 118 0 132 C -72 118 -104 60 -104 -10 C -104 -80 -70 -130 0 -130 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><clipPath id={`bf-${id}`}><path d={FACE} /></clipPath></defs>
      {/* Hair behind, sari behind the head. */}
      {hair === 'sari' && <path d="M -156 260 C -168 40 -136 -176 0 -186 C 136 -176 168 40 156 260 Z" fill={sariTone} stroke={PAPER} strokeWidth={3} />}
      {hair === 'open' && <path d="M -124 140 C -140 0 -120 -150 0 -158 C 120 -150 140 0 124 140 C 110 170 -110 170 -124 140 Z" fill={INK} stroke={PAPER} strokeWidth={2.5} />}
      {hair === 'plaits' && [-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${sd * 92} -20 C ${sd * 120} 60 ${sd * 118} 160 ${sd * 110} 230`} stroke={INK} strokeWidth={34} strokeLinecap="round" fill="none" />
          {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${sd * (98 + (k % 2) * 6)} ${20 + k * 40} l ${sd * 16} 20`} stroke={PAPER} strokeWidth={2.5} />)}
          <path d={`M ${sd * 104} 236 l ${sd * -18} 26 l ${sd * 30} -4 Z M ${sd * 114} 236 l ${sd * 22} 22 l ${sd * -6} -28 Z`} fill={PAPER} stroke={INK} strokeWidth={2} />
        </g>
      ))}
      {/* Neck and shoulders. */}
      <path d="M -36 104 L -42 180 L 42 180 L 36 104 Z" fill={T3} stroke={INK} strokeWidth={3} />
      <path d="M 6 110 L 10 178 L 42 180 L 36 104 Z" fill={T2} />
      <path d={child ? 'M -150 330 C -144 240 -90 196 -40 176 L 40 176 C 90 196 144 240 150 330 Z' : 'M -210 360 C -200 250 -126 196 -46 176 L 46 176 C 126 196 200 250 210 360 Z'} fill={cloth} stroke={PAPER} strokeWidth={3} />
      {hair === 'sari' && <path d="M -46 176 C -90 230 -130 300 -150 360 M 46 176 C 20 240 -10 300 -30 360" stroke={PAPER} strokeWidth={8} fill="none" />}
      {hair === 'pandit' && <path d="M -120 220 C -60 260 40 300 120 360" stroke={PAPER} strokeWidth={16} fill="none" />}
      {/* Face: lit paper, the far side carved into hatching. */}
      <path d={FACE} fill={PAPER} stroke={INK} strokeWidth={4} />
      <g clipPath={`url(#bf-${id})`}>
        {/* The shadow side carved in lines that follow the curve of the cheek, thicker into the dark. */}
        {Array.from({ length: 15 }).map((_, i) => {
          const x0 = 26 + i * 6.4;
          return <path key={`hc${i}`} d={`M ${x0} -150 C ${x0 + 36} -60 ${x0 + 36} 60 ${x0 - 6} 150`} stroke={INK} strokeWidth={1.1 + i * 0.3} fill="none" />;
        })}
        {Array.from({ length: 5 }).map((_, i) => <path key={`cj${i}`} d={`M -70 ${98 + i * 9} C -24 ${118 + i * 9} 24 ${118 + i * 9} 70 ${98 + i * 9}`} stroke={INK} strokeWidth={1.3 + i * 0.3} fill="none" />)}
        {[-1, 1].map((sd) => [0, 1, 2].map((k) => <path key={`es${sd}${k}`} d={`M ${sd * 12} ${ey - 20 - k * 5} C ${sd * 30} ${ey - 29 - k * 5} ${sd * 56} ${ey - 29 - k * 5} ${sd * 70} ${ey - 17 - k * 4}`} stroke={INK} strokeWidth={1.1} fill="none" opacity={0.75} />))}
        {[0, 1, 2].map((k) => <path key={`cb${k}`} d={`M ${-92 + k * 5} ${4 + k * 6} C ${-86 + k * 5} ${36 + k * 6} ${-70 + k * 4} ${66 + k * 4} ${-46 + k * 3} ${90}`} stroke={INK} strokeWidth={1.2} fill="none" opacity={0.7} />)}
        {[0, 1, 2, 3].map((k) => <path key={`tp${k}`} d={`M ${-100 + k * 4} ${-90 + k * 10} C ${-96 + k * 4} ${-70 + k * 10} ${-96 + k * 4} ${-50 + k * 10} ${-100 + k * 4} ${-30 + k * 10}`} stroke={INK} strokeWidth={1.1} fill="none" opacity={0.6} />)}
      </g>
      {/* Ears. */}
      {[-1, 1].map((sd) => <path key={`e${sd}`} d={`M ${sd * 100} -30 C ${sd * 124} -36 ${sd * 126} 10 ${sd * 102} 18`} fill={PAPER} stroke={INK} strokeWidth={3} />)}
      {earrings && [-1, 1].map((sd) => <g key={`j${sd}`}><circle cx={sd * 110} cy={34} r={10} fill={PAPER} stroke={INK} strokeWidth={2.5} /><path d={`M ${sd * 100} 44 L ${sd * 120} 44 L ${sd * 116} 60 L ${sd * 104} 60 Z`} fill={T3} stroke={INK} strokeWidth={2} /></g>)}
      {/* Eyes: almond, heavy carved lids, pupils. */}
      {[-1, 1].map((sd) => (
        <g key={`y${sd}`} transform={`translate(${sd * 40} ${ey}) scale(${eyeR} ${eyeR * bl})`}>
          <path d="M -24 0 C -12 -14 12 -14 24 0 C 12 10 -12 10 -24 0 Z" fill={PAPER} stroke={INK} strokeWidth={2.5} />
          {bl > 0.5 && <circle cx={lx} cy={lookY * 5} r={child ? 8 : 7} fill={INK} />}
          {bl > 0.5 && <circle cx={lx - 2} cy={lookY * 5 - 3} r={2} fill={PAPER} />}
          <path d="M -26 -1 C -12 -18 12 -18 26 -1" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M -18 10 C -6 14 8 14 18 9" stroke={INK} strokeWidth={1.8} fill="none" />
        </g>
      ))}
      {glasses && [-1, 1].map((sd) => <rect key={`g${sd}`} x={sd * 40 - 30} y={ey - 18} width={60} height={34} rx={9} fill="none" stroke={INK} strokeWidth={3.5} />)}
      {glasses && <path d={`M -10 ${ey - 4} L 10 ${ey - 4}`} stroke={INK} strokeWidth={3} />}
      {/* Brows: thick carved strokes, the inner ends set by mood. */}
      {[-1, 1].map((sd) => <path key={`b${sd}`} d={`M ${sd * 16} ${ey - 30 + browIn} C ${sd * 34} ${ey - 40} ${sd * 56} ${ey - 40} ${sd * 70} ${ey - 30}`} stroke={hair === 'babuji' || hair === 'pandit' ? PAPER : INK} strokeWidth={hair === 'babuji' ? 3 : 7} fill="none" strokeLinecap="round" />)}
      {(hair === 'babuji' || hair === 'pandit') && [-1, 1].map((sd) => <path key={`bb${sd}`} d={`M ${sd * 16} ${ey - 30 + browIn} C ${sd * 34} ${ey - 40} ${sd * 56} ${ey - 40} ${sd * 70} ${ey - 30}`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="3 4" />)}
      {/* Nose with its shadow side, mouth. */}
      <path d={child ? 'M 4 14 L 10 44 L -4 48' : 'M 6 -4 C 10 18 16 38 18 52 C 10 60 -2 60 -10 56'} stroke={INK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d={child ? 'M 6 14 L 14 44 L 22 46 L 22 14 Z' : 'M 8 -4 C 12 18 18 38 20 52 L 34 50 L 30 -4 Z'} fill={T3} />
      {!child && [-1, 1].map((sd) => <circle key={`n${sd}`} cx={sd * 9 + 3} cy={56} r={3} fill={INK} />)}
      <path d={mood === 'scared' ? 'M -22 86 C -10 76 10 76 22 86 C 10 100 -10 100 -22 86 Z'
        : mood === 'angry' ? 'M -28 92 L 28 92 C 36 110 30 136 0 140 C -30 136 -36 110 -28 92 Z'
        : mood === 'smile' ? 'M -44 76 C -16 108 16 108 44 76 C 16 94 -16 94 -44 76 Z'
        : mood === 'stern' ? 'M -30 96 C -10 84 10 84 30 96'
        : mood === 'blank' ? 'M -24 90 L 24 90'
        : mood === 'sly' ? 'M -28 88 C -10 94 14 92 30 82' : mood === 'guilty' ? 'M -26 90 C -10 86 10 86 26 92' : 'M -28 88 C -10 84 10 84 28 88'}
        fill={mood === 'scared' || mood === 'angry' || mood === 'smile' ? INK : 'none'} stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {mood === 'smile' && [-1, 1].map((sd) => <path key={`sm${sd}`} d={`M ${sd * 46} 70 C ${sd * 52} 78 ${sd * 52} 86 ${sd * 46} 92`} stroke={INK} strokeWidth={3} fill="none" />)}
      {mood === 'angry' && <><path d="M -30 82 C -10 86 10 86 30 82 L 28 92 L -28 92 Z" fill={PAPER} stroke={INK} strokeWidth={2} /><path d="M -24 93 L 24 93 L 21 104 L -21 104 Z" fill={PAPER} stroke={INK} strokeWidth={2} />{[-10, 0, 10].map((tx) => <path key={tx} d={`M ${tx} 93 L ${tx} 104`} stroke={INK} strokeWidth={1.5} />)}<path d="M -6 -54 L -4 -36 M 6 -54 L 4 -36" stroke={INK} strokeWidth={3} /><path d="M -40 72 C -46 84 -46 96 -38 106 M 40 72 C 46 84 46 96 38 106" stroke={INK} strokeWidth={2.5} fill="none" /></>}
      {old && (
        <g stroke={INK} fill="none" strokeLinecap="round">
          {[-112, -100, -88].map((yy) => <path key={yy} d={`M -46 ${yy} C -16 ${yy - 7} 16 ${yy - 7} 46 ${yy}`} strokeWidth={2.2} />)}
          {[-1, 1].map((sd) => (
            <g key={`o${sd}`}>
              {[-8, 0, 8].map((dd) => <path key={dd} d={`M ${sd * 70} ${ey + dd} l ${sd * 16} ${dd * 0.5 - 4}`} strokeWidth={1.8} />)}
              <path d={`M ${sd * 22} ${ey + 18} C ${sd * 34} ${ey + 26} ${sd * 50} ${ey + 26} ${sd * 60} ${ey + 16}`} strokeWidth={2} />
              <path d={`M ${sd * 30} 58 C ${sd * 46} 76 ${sd * 50} 94 ${sd * 46} 112`} strokeWidth={2.4} />
            </g>
          ))}
        </g>
      )}
      {!child && <path d="M -16 102 C -6 106 6 106 16 102" stroke={INK} strokeWidth={2} fill="none" />}
      {moustache && <path d="M -46 76 C -30 62 -8 64 0 70 C 8 64 30 62 46 76 C 30 74 12 78 0 80 C -12 78 -30 74 -46 76 Z" fill={hair === 'babuji' ? PAPER : INK} stroke={INK} strokeWidth={2.5} />}
      {(hair === 'babuji' || hair === 'pandit' || mood === 'worried') && !child && [-110, -96].map((yy) => <path key={yy} d={`M -40 ${yy} C -14 ${yy - 6} 14 ${yy - 6} 40 ${yy}`} stroke={INK} strokeWidth={2} fill="none" />)}
      {/* Hair on top. */}
      {hair === 'short' && (
        <g>
          <path d="M -108 -24 C -114 -124 -60 -164 0 -164 C 60 -164 114 -124 108 -24 C 96 -78 70 -110 0 -108 C -70 -110 -96 -78 -108 -24 Z" fill={INK} stroke={PAPER} strokeWidth={2.5} />
          {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-70 + i * 16} -150 C ${-60 + i * 16} -136 ${-58 + i * 16} -124 ${-62 + i * 16} -112`} stroke={PAPER} strokeWidth={2} fill="none" />)}
        </g>
      )}
      {(hair === 'sari' || hair === 'open' || hair === 'plaits') && (
        <g>
          <path d="M -104 -6 C -110 -110 -64 -150 0 -150 C 64 -150 110 -110 104 -6 C 96 -70 60 -112 4 -116 L 0 -150 L -4 -116 C -60 -112 -96 -70 -104 -6 Z" fill={INK} stroke={PAPER} strokeWidth={2.5} />
          {[-1, 1].map((sd) => [0, 1, 2, 3].map((k) => <path key={`${sd}${k}`} d={`M ${sd * (12 + k * 18)} -136 C ${sd * (40 + k * 18)} -120 ${sd * (70 + k * 8)} -80 ${sd * (90 + k * 4)} -30`} stroke={PAPER} strokeWidth={1.6} fill="none" />))}
        </g>
      )}
      {hair === 'sari' && <path d="M -150 120 C -150 -60 -110 -170 0 -178 C 110 -170 150 -60 150 120 L 132 120 C 132 -40 100 -150 0 -158 C -100 -150 -132 -40 -132 120 Z" fill={sariTone === T3 ? T3 : PAPER} stroke={INK} strokeWidth={2.5} />}
      {hair === 'sari' && <path d="M -140 110 C -140 -50 -104 -160 0 -168 C 104 -160 140 -50 140 110" stroke={INK} strokeWidth={2} strokeDasharray="6 6" fill="none" />}
      {hair === 'babuji' && (
        <g>
          <path d="M -110 -20 C -116 -120 -62 -166 0 -166 C 62 -166 116 -120 110 -20 C 100 -80 70 -116 0 -114 C -70 -116 -100 -80 -110 -20 Z" fill={PAPER} stroke={INK} strokeWidth={3} />
          {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${-80 + i * 18} -156 C ${-70 + i * 18} -140 ${-66 + i * 18} -128 ${-70 + i * 18} -114`} stroke={INK} strokeWidth={2} fill="none" />)}
        </g>
      )}
      {hair === 'pandit' && (
        <g>
          <path d="M -104 -40 C -100 -110 -54 -140 0 -140 C 54 -140 100 -110 104 -40" stroke={INK} strokeWidth={3} fill="none" />
          <path d="M 20 -140 C 30 -170 50 -176 58 -160 C 48 -160 36 -150 30 -138 Z" fill={INK} stroke={PAPER} strokeWidth={2} />
          {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={-60 + (i % 10) * 13} cy={96 + Math.floor(i / 10) * 12} r={1.6} fill={INK} />)}
        </g>
      )}
      {/* The marks of the married, of worship. */}
      {sindoor && <path d="M 0 -150 L 0 -118" stroke={RED} strokeWidth={6} strokeLinecap="round" />}
      {bindi && <circle cx={0} cy={ey - 34} r={7} fill={RED} />}
      {tilak && <path d={`M -8 ${ey - 70} L -6 ${ey - 22} M 8 ${ey - 70} L 6 ${ey - 22}`} stroke={RED} strokeWidth={5} strokeLinecap="round" />}
    </g>
  );
};

// A woman kneeling in grief, facing left (flip = right): back on her heels, the pallu over her head, a
// hand pressed to her forehead, a tear. sari = tone of her sari.
export const Mourner: React.FC<{ x: number; y: number; s?: number; flip?: boolean; sari?: string; t: number; id: string }> = ({ x, y, s = 1, flip = false, sari = T2, t, id }) => {
  const sob = Math.abs(Math.sin(t * 3.2 + x + id.length)) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M 22 -200 C 0 -150 -34 -110 -62 -90" stroke={INK} strokeWidth={24} strokeLinecap="round" fill="none" />
      <path d="M 22 -200 C 0 -150 -34 -110 -62 -90" stroke={T3} strokeWidth={16} strokeLinecap="round" fill="none" />
      <path d="M -100 0 C -104 -36 -84 -70 -40 -78 L 70 -86 C 104 -82 122 -50 120 0 Z" fill={sari} stroke={PAPER} strokeWidth={3} />
      <path d="M -100 -6 C -60 -12 80 -12 120 -6" stroke={PAPER} strokeWidth={9} fill="none" />
      <g transform={`translate(0 ${sob})`}>
        <path d="M -26 -78 C -40 -130 -36 -190 -14 -222 L 34 -224 C 54 -196 64 -140 70 -86 Z" fill={sari} stroke={PAPER} strokeWidth={3} />
        <path d="M -30 -258 C -28 -300 34 -308 50 -268 C 62 -236 76 -160 94 -84 L 66 -84 C 56 -150 44 -208 26 -234 C 10 -250 -14 -252 -30 -258 Z" fill={sari} stroke={PAPER} strokeWidth={3} />
        <path d="M 46 -262 C 58 -230 72 -160 90 -88" stroke={PAPER} strokeWidth={7} fill="none" />
        <ellipse cx={-4} cy={-252} rx={26} ry={30} fill={PAPER} stroke={INK} strokeWidth={3} />
        <path d="M -28 -260 L -40 -248 L -28 -242" fill={PAPER} stroke={INK} strokeWidth={3} />
        <path d="M -24 -262 C -18 -270 -8 -270 -4 -262" stroke={INK} strokeWidth={3.5} fill="none" />
        <path d="M -16 -256 C -18 -246 -20 -238 -18 -228" stroke={INK} strokeWidth={2} fill="none" opacity={0.7} />
        <path d="M -26 -268 C -18 -280 2 -284 18 -276" stroke={INK} strokeWidth={6} fill="none" />
        <path d="M 2 -214 L -52 -196 L -40 -272" stroke={INK} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 2 -214 L -52 -196 L -40 -272" stroke={PAPER} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx={-38} cy={-280} rx={13} ry={17} fill={PAPER} stroke={INK} strokeWidth={3} />
      </g>
      <ellipse cx={-64} cy={-88} rx={15} ry={10} fill={PAPER} stroke={INK} strokeWidth={3} />
      <path d="M -100 0 L 120 0" stroke={PAPER} strokeWidth={3} />
    </g>
  );
};

// A marigold: a ragged ring of carved petals round a dark eye.
export const Marigold: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={PAPER} stroke={INK} strokeWidth={2} />
    {Array.from({ length: 9 }).map((_, k) => {
      const a = (k / 9) * Math.PI * 2;
      return <line key={k} x1={Math.cos(a) * r * 0.35} y1={Math.sin(a) * r * 0.35} x2={Math.cos(a) * r * 0.95} y2={Math.sin(a) * r * 0.95} stroke={INK} strokeWidth={1.6} />;
    })}
    <circle r={r * 0.3} fill={INK} />
  </g>
);

// Babuji laid out on the floor: a chatai, the white sheet with carved folds, his head in profile, white
// hair, closed eye, a marigold garland, toes tied with thread.
export const LaidOut: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-420} y={60} width={860} height={30} fill={T1} stroke={PAPER} strokeWidth={3} />
    {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={-410 + i * 40} y1={62} x2={-390 + i * 40} y2={88} stroke={PAPER} strokeWidth={2} />)}
    <path d="M -334 6 C -300 -32 -230 -42 -140 -36 C 0 -28 130 -42 250 -28 C 302 -22 334 -6 344 22 C 350 52 330 72 288 78 L -316 82 C -344 78 -354 40 -334 6 Z" fill={PAPER} stroke={INK} strokeWidth={4} />
    <path d="M -300 66 C -100 58 100 58 300 64 L 300 80 L -310 82 Z" fill={T3} />
    {[-200, -60, 80, 200].map((fx) => <path key={fx} d={`M ${fx} -30 C ${fx + 20} 0 ${fx + 10} 40 ${fx + 30} 74`} stroke={INK} strokeWidth={2.5} fill="none" />)}
    <path d="M 322 0 C 328 -28 344 -30 348 -2 M 334 14 C 342 -10 356 -10 358 14" stroke={INK} strokeWidth={4} fill={PAPER} />
    <path d="M 318 12 L 352 6" stroke={RED} strokeWidth={2} opacity={0.8} />
    {/* Head, lying back, face up. */}
    <path d="M -424 36 C -426 6 -410 -10 -384 -14 L -370 -32 L -362 -16 L -352 -14 L -350 -8 L -344 -6 C -334 -4 -326 6 -326 20 C -326 48 -350 64 -380 64 C -406 64 -422 54 -424 36 Z" fill={PAPER} stroke={INK} strokeWidth={4} />
    <path d="M -424 36 C -426 6 -410 -10 -390 -12 C -404 0 -410 18 -408 38 C -406 52 -396 60 -382 64 C -406 64 -422 54 -424 36 Z" fill={PAPER} stroke={INK} strokeWidth={2} />
    {Array.from({ length: 5 }).map((_, i) => <path key={i} d={`M ${-420 + i * 4} ${20 + i * 8} C ${-414 + i * 4} ${16 + i * 8} ${-406 + i * 4} ${18 + i * 8} ${-400 + i * 4} ${24 + i * 8}`} stroke={INK} strokeWidth={1.6} fill="none" />)}
    <path d="M -386 -2 L -372 -4" stroke={INK} strokeWidth={3} />
    <path d="M -396 -10 L -394 -22" stroke={RED} strokeWidth={4} strokeLinecap="round" />
    <path d="M -342 30 C -334 50 -350 60 -366 62" fill={T3} stroke={INK} strokeWidth={2} />
    {/* Marigold garland across the chest. */}
    {Array.from({ length: 14 }).map((_, i) => {
      const u = i / 13;
      return <Marigold key={i} x={-260 + u * 240} y={-30 + Math.sin(u * Math.PI) * 36} r={12} />;
    })}
  </g>
);

// Babuji's soul standing: a carved ghost, all thin white lines on black (T1), a pale face, red eyes, a
// soft white glow around him. point 0..1 raises his right arm to point (to our right).
export const Soul: React.FC<{ x: number; y: number; s?: number; t: number; point?: number; op?: number }> = ({ x, y, s = 1, t, point = 0, op = 1 }) => {
  const sway = noise2D('soul', t * 0.5, 0) * 6;
  const armA = point * 52;
  return (
    <g transform={`translate(${x + sway} ${y}) scale(${s})`} opacity={op}>
      <g filter="url(#wcGlow)" opacity={0.35}>
        <path d="M -66 -330 C -30 -350 30 -350 66 -330 C 100 -318 122 -298 128 -262 L 150 10 C 80 30 -80 30 -150 10 L -128 -262 C -122 -298 -100 -318 -66 -330 Z" fill={PAPER} />
        <ellipse cx={0} cy={-430} rx={70} ry={84} fill={PAPER} />
      </g>
      <path d="M -100 10 L 100 10 L 110 200 L -110 200 Z" fill={T1} stroke={PAPER} strokeWidth={3} opacity={0.6} />
      <path d="M -66 -330 C -30 -350 30 -350 66 -330 C 100 -318 122 -298 128 -262 L 150 10 C 80 30 -80 30 -150 10 L -128 -262 C -122 -298 -100 -318 -66 -330 Z" fill={T1} stroke={PAPER} strokeWidth={3.5} />
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 66} -330 C ${sd * 40} -306 ${sd * 22} -270 ${sd * 14} -220 L ${sd * 14} -40 L ${sd * 96} -40 L ${sd * 112} -256 C ${sd * 106} -290 ${sd * 90} -312 ${sd * 66} -330 Z`} fill={T2} stroke={PAPER} strokeWidth={2.5} />)}
      {[-180, -130, -80].map((yy) => <circle key={yy} cx={-20} cy={yy} r={5} fill={PAPER} />)}
      <path d="M -120 -278 C -142 -220 -150 -140 -146 -60" stroke={PAPER} strokeWidth={36} strokeLinecap="round" fill="none" />
      <path d="M -120 -278 C -142 -220 -150 -140 -146 -60" stroke={T1} strokeWidth={30} strokeLinecap="round" fill="none" />
      <g transform={`rotate(${-armA} 120 -278)`}>
        <path d="M 120 -278 C 142 -220 150 -140 146 -60" stroke={PAPER} strokeWidth={36} strokeLinecap="round" fill="none" />
        <path d="M 120 -278 C 142 -220 150 -140 146 -60" stroke={T1} strokeWidth={30} strokeLinecap="round" fill="none" />
        {point > 0.3 ? <path d="M 146 -60 L 150 -20 M 136 -54 C 130 -40 132 -34 140 -30" stroke={PAPER} strokeWidth={9} strokeLinecap="round" /> : <ellipse cx={146} cy={-40} rx={16} ry={24} fill={T2} stroke={PAPER} strokeWidth={2.5} />}
      </g>
      {point < 0.3 && <ellipse cx={-146} cy={-40} rx={16} ry={24} fill={T2} stroke={PAPER} strokeWidth={2.5} />}
      <path d="M -22 -380 L -24 -334 L 24 -334 L 22 -380 Z" fill={T2} stroke={PAPER} strokeWidth={2.5} />
      <ellipse cx={0} cy={-430} rx={56} ry={68} fill={T2} stroke={PAPER} strokeWidth={3.5} />
      <path d="M -56 -416 C -64 -476 -30 -506 0 -506 C 30 -506 64 -476 56 -416 C 50 -452 30 -470 0 -470 C -30 -470 -50 -452 -56 -416 Z" fill={PAPER} stroke={INK} strokeWidth={2} />
      {[-1, 1].map((sd) => (
        <g key={`e${sd}`}>
          <rect x={sd * 22 - 18} y={-446} width={36} height={24} rx={7} fill={INK} stroke={PAPER} strokeWidth={3} />
          <circle cx={sd * 22} cy={-434} r={6 + Math.abs(Math.sin(t * 3)) * 1.5} fill={RED} />
          <circle cx={sd * 22} cy={-434} r={16} fill={RED} opacity={0.4} filter="url(#wcGlow3)" />
        </g>
      ))}
      <path d="M -36 -390 C -20 -404 20 -404 36 -390 C 26 -380 14 -384 0 -384 C -14 -384 -26 -380 -36 -390 Z" fill={PAPER} stroke={INK} strokeWidth={2} />
      <path d="M -14 -370 C -6 -366 6 -366 14 -370" stroke={PAPER} strokeWidth={3} fill="none" />
    </g>
  );
};

// The courtyard tulsi: a whitewashed chaura with a little diya niche, the plant on top.
export const Tulsi: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -90 0 L 90 0 L 76 -150 L -76 -150 Z" fill={PAPER} stroke={INK} strokeWidth={4} />
    <path d="M 30 0 L 90 0 L 76 -150 L 26 -150 Z" fill={T3} />
    <rect x={-96} y={-176} width={192} height={28} fill={PAPER} stroke={INK} strokeWidth={4} />
    <path d="M -24 -40 C -24 -80 24 -80 24 -40 L 24 -20 L -24 -20 Z" fill={INK} />
    {[0, 1, 2, 3, 4, 5, 6].map((k) => {
      const sx = (k - 3) * 14, sway = noise2D(`tul${k}`, t * 0.8, 0) * 4;
      return (
        <g key={k}>
          <path d={`M ${sx * 0.4} -176 C ${sx * 0.8} -230 ${sx + sway} -280 ${sx * 1.4 + sway} ${-320 - (k % 2) * 30}`} stroke={PAPER} strokeWidth={3} fill="none" />
          {[0, 1, 2, 3].map((j) => <ellipse key={j} cx={sx * (0.6 + j * 0.25) + sway * (j / 3) + (j % 2 ? 10 : -10)} cy={-200 - j * 32} rx={11} ry={6} transform={`rotate(${j % 2 ? 30 : -30} ${sx * (0.6 + j * 0.25) + sway * (j / 3) + (j % 2 ? 10 : -10)} ${-200 - j * 32})`} fill={PAPER} stroke={INK} strokeWidth={1.5} />)}
        </g>
      );
    })}
  </g>
);

// Rice pinds on a brass thali, kumkum dots, a few tulsi leaves.
export const PindThali: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={140} ry={30} fill={T2} stroke={PAPER} strokeWidth={3} />
    <ellipse cx={0} cy={4} rx={124} ry={22} fill={T3} stroke={INK} strokeWidth={2} />
    {[[-60, -8], [0, -16], [60, -8], [-30, 8], [30, 8]].map(([px, py], i) => (
      <g key={i}>
        <circle cx={px} cy={py} r={24} fill={PAPER} stroke={INK} strokeWidth={3} />
        <path d={`M ${px + 6} ${py - 4} C ${px + 14} ${py + 4} ${px + 12} ${py + 14} ${px + 4} ${py + 20}`} stroke={INK} strokeWidth={2} fill="none" />
        <circle cx={px - 4} cy={py - 8} r={4} fill={RED} />
      </g>
    ))}
    {[-100, 96].map((lx) => <ellipse key={lx} cx={lx} cy={6} rx={14} ry={7} fill={PAPER} stroke={INK} strokeWidth={1.5} />)}
  </g>
);

// The jumpscare: Babuji's face carved huge and wrong. Black block, the knife only took out the lines —
// deep forehead furrows, sunken cheeks, white wild hair, red eyes, the jaw hanging open.
export const ScareFace: React.FC<{ t: number; p: number; milk?: number }> = ({ t, p, milk = 0 }) => {
  const jj = (k: string) => noise2D(k, t * 30, 0) * 6;
  return (
    <g transform={`translate(${540 + jj('sx')} ${960 + jj('sy')}) scale(${2.0 + p * 0.45})`}>
      {/* Wild white hair. */}
      {Array.from({ length: 30 }).map((_, i) => {
        const a = (-175 + i * 5.8) * (Math.PI / 180), r1 = 150, r2 = 260 + (i % 4) * 34;
        return <path key={i} d={`M ${Math.cos(a) * r1} ${Math.sin(a) * r1 * 1.4 - 40} Q ${Math.cos(a + 0.2) * (r1 + r2) / 2} ${Math.sin(a + 0.2) * (r1 + r2) / 2 * 1.3 - 40} ${Math.cos(a) * r2} ${Math.sin(a) * r2 * 1.3 - 40}`} stroke={PAPER} strokeWidth={3 + (i % 3)} fill="none" />;
      })}
      {/* Long skull of a face, temples sunken. */}
      <path d="M 0 -250 C 110 -250 150 -170 150 -80 C 150 -10 120 40 100 100 C 84 170 50 250 0 262 C -50 250 -84 170 -100 100 C -120 40 -150 -10 -150 -80 C -150 -170 -110 -250 0 -250 Z" fill={INK} stroke={PAPER} strokeWidth={6} />
      {[-220, -196, -172].map((y, i) => <path key={y} d={`M -100 ${y} C -50 ${y - 14 - i * 2} 50 ${y - 14 - i * 2} 100 ${y}`} stroke={PAPER} strokeWidth={4} fill="none" />)}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          {/* Sunken cheeks carved as hollows. */}
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${sd * (60 + k * 8)} ${10 + k * 4} C ${sd * (96 + k * 6)} ${50 + k * 6} ${sd * (96 + k * 4)} ${110 + k * 6} ${sd * (70 + k * 4)} ${160 + k * 4}`} stroke={PAPER} strokeWidth={2.5} fill="none" />)}
          {/* Hollow eye sockets, a pinprick of red. */}
          <path d={`M ${sd * 20} -110 C ${sd * 50} -132 ${sd * 110} -126 ${sd * 120} -84 C ${sd * 116} -40 ${sd * 60} -30 ${sd * 30} -50 C ${sd * 16} -64 ${sd * 12} -92 ${sd * 20} -110 Z`} fill={INK} stroke={PAPER} strokeWidth={5} />
          <circle cx={sd * 68} cy={-80} r={9} fill={RED} />
          <circle cx={sd * 68} cy={-80} r={28} fill={RED} opacity={0.45} filter="url(#wcGlow3)" />
          <path d={`M ${sd * 30} -130 L ${sd * 120} -100`} stroke={PAPER} strokeWidth={9} strokeLinecap="round" />
        </g>
      ))}
      {/* A nose gone to two slits. */}
      <path d="M -8 -30 L -16 20 M 8 -30 L 16 20" stroke={PAPER} strokeWidth={4} />
      {/* The jaw hanging open, too long, teeth. */}
      <path d="M -54 70 C -30 54 30 54 54 70 C 50 160 30 220 0 236 C -30 220 -50 160 -54 70 Z" fill="#000" stroke={PAPER} strokeWidth={6} />
      {[-36, -18, 0, 18, 36].map((tx) => <path key={tx} d={`M ${tx - 6} 66 L ${tx} 92 L ${tx + 6} 66`} fill={PAPER} />)}
      {[-24, 0, 24].map((tx) => <path key={`b${tx}`} d={`M ${tx - 6} 222 L ${tx} 198 L ${tx + 6} 222`} fill={PAPER} />)}
      {/* Cracks. */}
      <path d="M -40 -250 L -30 -200 L -50 -170 L -36 -130 M 90 -210 L 70 -170 L 84 -140" stroke={PAPER} strokeWidth={3} fill="none" />
      {/* Milk pouring out of the mouth, down the chin. */}
      {milk > 0 && [-30, -10, 12, 30].map((mx, i) => <path key={i} d={`M ${mx} 110 C ${mx + 4} 180 ${mx - 6} 240 ${mx + 2} ${280 + i * 40 + ((t * 300) % 60)}`} stroke={PAPER} strokeWidth={14 - i * 2} strokeLinecap="round" fill="none" opacity={milk} />)}
      {milk > 0 && <ellipse cx={0} cy={120} rx={44} ry={40} fill={PAPER} opacity={milk} />}
    </g>
  );
};

export const ScareFaceOld: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const jit = (k: string) => noise2D(k, t * 30, 0) * 6;
  return (
    <g transform={`translate(${540 + jit('sx')} ${980 + jit('sy')}) scale(${2.1 + p * 0.5})`}>
      <ellipse cx={0} cy={0} rx={190} ry={240} fill={INK} stroke={PAPER} strokeWidth={6} />
      {Array.from({ length: 22 }).map((_, i) => {
        const a = (-160 + i * 6.4) * (Math.PI / 180), r = 200 + (i % 3) * 30;
        return <path key={i} d={`M ${Math.cos(a) * 170} ${Math.sin(a) * 210} L ${Math.cos(a) * r * 1.3} ${Math.sin(a) * r * 1.2}`} stroke={PAPER} strokeWidth={4} />;
      })}
      {[-150, -122, -94].map((y, i) => <path key={y} d={`M -120 ${y} C -60 ${y - 18 - i * 2} 60 ${y - 18 - i * 2} 120 ${y}`} stroke={PAPER} strokeWidth={5} fill="none" />)}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <ellipse cx={sd * 70} cy={-30} rx={56} ry={40} fill={PAPER} />
          <ellipse cx={sd * 70} cy={-30} rx={44} ry={30} fill={INK} />
          <circle cx={sd * 70} cy={-30} r={18} fill={RED} />
          <circle cx={sd * 70} cy={-30} r={36} fill={RED} opacity={0.45} filter="url(#wcGlow3)" />
          <circle cx={sd * 70} cy={-30} r={6} fill={INK} />
          <path d={`M ${sd * 20} -88 L ${sd * 120} -64`} stroke={PAPER} strokeWidth={10} strokeLinecap="round" />
          <path d={`M ${sd * 40} 30 C ${sd * 80} 70 ${sd * 110} 120 ${sd * 120} 170`} stroke={PAPER} strokeWidth={5} fill="none" />
          <path d={`M ${sd * 130} -10 C ${sd * 150} 60 ${sd * 140} 130 ${sd * 110} 180`} stroke={PAPER} strokeWidth={4} fill="none" />
        </g>
      ))}
      <path d="M -10 -10 L -24 70 L 20 74" stroke={PAPER} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M -70 120 C -40 100 40 100 70 120 C 60 200 -60 200 -70 120 Z" fill={INK} stroke={PAPER} strokeWidth={6} />
      {[-40, -14, 14, 40].map((tx) => <path key={tx} d={`M ${tx} 112 L ${tx + 6} 136`} stroke={PAPER} strokeWidth={4} />)}
      <path d="M -60 96 C -30 84 30 84 60 96" stroke={PAPER} strokeWidth={10} strokeLinecap="round" fill="none" />
    </g>
  );
};

// ---------- Props for तेरह दिन Part 1 (v3) ----------

// Babuji's khadaun (wooden sandals on two little stilts, a peg between the toes), seen side-on and walking
// left to right. feet = his bare old feet in them (else they walk by themselves); mud 0..1 = wet earth
// caked on them, dripping. phase advances the walk (1 = one full stride of both feet).
export const Khadaun: React.FC<{ x: number; y: number; s?: number; t: number; phase: number; feet?: boolean; mud?: number; stride?: number; stand?: boolean; noSole?: boolean }> = ({ x, y, s = 1, t, phase, feet = false, mud = 0, stride = 260, stand = false, noSole = false }) => {
  const one = (k: number) => {
    if (stand) return { fx: -k * 150, lift: 0, ang: 0 };
    const ph = (phase + k * 0.5) % 1, lift = ph < 0.5 ? Math.sin((ph / 0.5) * Math.PI) : 0;
    const fx = Math.floor(phase + k * 0.5) * stride + (ph < 0.5 ? (ph / 0.5) * stride * 0.5 : stride * 0.5) - k * 120;
    return { fx, lift, ang: lift * -12 };
  };
  const sole = (
    <g>
      <rect x={-96} y={-18} width={192} height={20} rx={6} fill={T2} stroke={PAPER} strokeWidth={3} />
      <rect x={-70} y={2} width={26} height={22} fill={T1} stroke={PAPER} strokeWidth={2.5} />
      <rect x={44} y={2} width={26} height={22} fill={T1} stroke={PAPER} strokeWidth={2.5} />
      <rect x={54} y={-56} width={10} height={40} fill={T2} stroke={PAPER} strokeWidth={2} />
      <circle cx={59} cy={-60} r={11} fill={PAPER} stroke={INK} strokeWidth={2.5} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1].map((k) => {
        const f = one(k);
        return (
          <g key={k} transform={`translate(${f.fx} ${-f.lift * 50}) rotate(${f.ang})`}>
            {feet && (
              <g>
                <path d="M -74 -340 C -80 -260 -66 -180 -50 -126 L -10 -126 C -2 -180 10 -260 6 -340 Z" fill={T3} stroke={INK} strokeWidth={3.5} />
                <path d="M -20 -330 C -14 -260 -16 -190 -12 -128" stroke={INK} strokeWidth={2} fill="none" />
                <path d="M -84 -18 C -90 -46 -76 -64 -52 -68 L -46 -124 L -12 -124 L -8 -74 C 22 -60 62 -50 88 -34 C 96 -28 96 -18 88 -18 Z" fill={PAPER} stroke={INK} strokeWidth={3.5} />
                <path d="M -40 -60 C -10 -52 40 -44 80 -30 L 86 -20 L -60 -20 Z" fill={T3} />
                {[0, 1, 2, 3].map((j) => <ellipse key={j} cx={70 + j * 5} cy={-30 + j * 3} rx={7} ry={5} fill={PAPER} stroke={INK} strokeWidth={2} />)}
                <path d="M -110 -400 L 50 -400 L 40 -320 L -104 -320 Z" fill={PAPER} stroke={INK} strokeWidth={3} />
                {[-80, -48, -16, 16].map((dx) => <path key={dx} d={`M ${dx} -396 C ${dx + 4} -370 ${dx - 2} -350 ${dx + 2} -322`} stroke={INK} strokeWidth={2} fill="none" />)}
              </g>
            )}
            {!noSole && sole}
            {mud > 0 && (
              <g opacity={mud}>
                {[[-70, -14, 26], [-20, -10, 30], [40, -14, 22], [-50, 8, 14], [52, 10, 12]].map(([mx, my, r], i) => <ellipse key={i} cx={mx} cy={my} rx={r} ry={r * 0.45} fill={INK} stroke={PAPER} strokeWidth={1.5} />)}
                {feet && [[-60, -40, 18], [0, -50, 14]].map(([mx, my, r], i) => <ellipse key={`f${i}`} cx={mx} cy={my} rx={r} ry={r * 0.6} fill={INK} />)}
                {[-40, 10, 56].map((dx, i) => {
                  const d = ((t * 1.3 + i * 0.37) % 1);
                  return <ellipse key={`d${i}`} cx={dx} cy={28 + d * 70} rx={4} ry={7} fill={INK} stroke={PAPER} strokeWidth={1.2} opacity={1 - d} />;
                })}
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

// A steel tumbler of milk; level 0..1, a skin of milk dried round the inside where it was drunk from.
export const SteelGlass: React.FC<{ x: number; y: number; s?: number; level?: number }> = ({ x, y, s = 1, level = 0.5 }) => {
  const top = -150, ly = -level * 140;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -56 -150 L 56 -150 L 44 0 L -44 0 Z" fill={T3} stroke={INK} strokeWidth={4} />
      {[-30, -8, 20].map((dx, i) => <path key={i} d={`M ${dx} -146 L ${dx * 0.8} -4`} stroke={PAPER} strokeWidth={i === 1 ? 10 : 5} />)}
      <ellipse cx={0} cy={top} rx={56} ry={12} fill={INK} stroke={PAPER} strokeWidth={3} />
      <ellipse cx={0} cy={top} rx={48} ry={8} fill={PAPER} opacity={level > 0 ? 0.9 : 0} />
      <path d={`M -50 ${top + 30} C -20 ${top + 36} 20 ${top + 36} 50 ${top + 30}`} stroke={PAPER} strokeWidth={3} fill="none" opacity={0.8} />
      <path d={`M -46 ${ly} L 46 ${ly}`} stroke={INK} strokeWidth={3} strokeDasharray="10 6" />
      <ellipse cx={0} cy={2} rx={44} ry={8} fill={INK} />
    </g>
  );
};

// A splayed hand, pressed flat: black from inside the glass, white rimmed.
export const FlatHand: React.FC<{ x: number; y: number; s?: number; rot?: number; op?: number }> = ({ x, y, s = 1, rot = 0, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={op}>
    <path d="M -60 120 C -70 60 -76 20 -70 -10 L -100 -60 C -110 -76 -92 -90 -80 -76 L -52 -40 L -58 -130 C -60 -150 -36 -152 -34 -132 L -26 -60 L -22 -150 C -22 -172 4 -172 4 -150 L 6 -60 L 18 -138 C 22 -158 46 -154 42 -134 L 32 -56 L 52 -110 C 60 -128 80 -118 74 -100 L 52 -20 C 50 40 46 80 40 120 Z"
      fill={INK} stroke={PAPER} strokeWidth={4} strokeLinejoin="round" />
    {[-40, -10, 18, 44].map((dx, i) => <path key={i} d={`M ${dx} -60 L ${dx - 2} -40`} stroke={PAPER} strokeWidth={2} />)}
  </g>
);

// The wall mirror in the corridor: carved frame, the reflection (children, clipped to the glass), a white
// cloth over it. slip 0..1 slides the cloth off; marks 0..1 presses five fingertips out through the cloth
// from inside; crack = a starburst in the glass.
export const WallMirror: React.FC<{ x: number; y: number; w: number; h: number; slip?: number; marks?: number; crack?: number; children?: React.ReactNode; id: string }> = ({ x, y, w, h, slip = 0, marks = 0, crack = 0, children, id }) => (
  <g transform={`translate(${x} ${y})`}>
    <defs><clipPath id={`mg-${id}`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} /></clipPath></defs>
    <rect x={-w / 2 - 36} y={-h / 2 - 36} width={w + 72} height={h + 72} rx={30} fill={T2} stroke={PAPER} strokeWidth={5} />
    <rect x={-w / 2 - 18} y={-h / 2 - 18} width={w + 36} height={h + 36} rx={24} fill="none" stroke={PAPER} strokeWidth={3} strokeDasharray="10 8" />
    <g clipPath={`url(#mg-${id})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={T1} />
      {children}
      {[0.2, 0.6].map((u) => <path key={u} d={`M ${-w / 2 + w * u} ${-h / 2} L ${-w / 2 + w * u - 90} ${h / 2}`} stroke={PAPER} strokeWidth={3} opacity={0.35} />)}
      {crack > 0 && Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2 + 0.3, r = (60 + (i % 3) * 70) * crack;
        return <path key={`c${i}`} d={`M 0 -40 L ${Math.cos(a) * r * 0.5} ${-40 + Math.sin(a) * r * 0.5} L ${Math.cos(a + 0.1) * r} ${-40 + Math.sin(a + 0.1) * r}`} stroke={PAPER} strokeWidth={3} fill="none" />;
      })}
      {/* The cloth, sliding down off the glass. */}
      <g transform={`translate(0 ${slip * h * 1.05}) rotate(${slip * 6})`}>
        <path d={`M ${-w / 2 - 40} ${-h / 2 - 40} L ${w / 2 + 40} ${-h / 2 - 40} L ${w / 2 + 40} ${h / 2 + 60} L ${-w / 2 - 40} ${h / 2 + 60} Z`} fill={PAPER} stroke={INK} strokeWidth={4} />
        {[-0.3, -0.1, 0.12, 0.32].map((u, i) => <path key={i} d={`M ${w * u} ${-h / 2 - 30} C ${w * u + 14} ${-h / 6} ${w * u - 10} ${h / 6} ${w * u + 8} ${h / 2 + 50}`} stroke={INK} strokeWidth={3} fill="none" />)}
        <path d={`M ${-w / 2 - 40} ${h / 2 + 30} L ${w / 2 + 40} ${h / 2 + 30}`} stroke={INK} strokeWidth={6} strokeDasharray="12 10" />
        {marks > 0 && [[-62, -40, -14], [-22, -70, -4], [18, -74, 4], [56, -56, 12], [-86, 40, -40]].map(([mx, my, a], i) => {
          const m = Math.min(1, Math.max(0, marks * 5 - i));
          return (
            <g key={i} transform={`translate(${mx * 1.4} ${my * 1.4}) rotate(${a}) scale(1.6)`} opacity={m}>
              <ellipse cx={4} cy={6} rx={20} ry={34} fill={T2} />
              <ellipse cx={0} cy={0} rx={18} ry={30} fill={PAPER} stroke={INK} strokeWidth={3} />
              <path d="M -10 -14 C -4 -20 4 -20 10 -14 M -12 -2 C -4 -8 4 -8 12 -2" stroke={INK} strokeWidth={1.6} fill="none" />
            </g>
          );
        })}
      </g>
    </g>
  </g>
);

// A crow close up on a window sill, its head turning slowly right round to face backwards over its own
// back (turn 0..1); past halfway its eye goes red.
export const CrowTurn: React.FC<{ x: number; y: number; s?: number; turn: number; t: number }> = ({ x, y, s = 1, turn, t }) => {
  const a = turn * Math.PI, fore = Math.max(0.18, Math.abs(Math.cos(a))), dir = turn < 0.5 ? -1 : 1;
  const jit = noise2D('ct', t * 9, 0) * turn * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -60 40 C -60 -60 30 -100 120 -70 C 190 -50 260 -10 330 30 L 300 60 C 230 40 150 60 90 70 C 20 80 -40 70 -60 40 Z" fill={INK} stroke={PAPER} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${20 + k * 50} -40 C ${70 + k * 50} -30 ${120 + k * 40} -10 ${170 + k * 34} 16`} stroke={PAPER} strokeWidth={2.4} fill="none" />)}
      <path d="M 10 70 L 0 140 M 60 74 L 56 140 M -16 140 L 20 140 M 40 140 L 76 140" stroke={PAPER} strokeWidth={5} />
      <g transform={`translate(-40 -70) rotate(${jit})`}>
        <circle r={74} fill={INK} stroke={PAPER} strokeWidth={4} />
        {[0, 1, 2].map((k) => <path key={k} d={`M ${-50 + k * 30} -60 C ${-40 + k * 30} -30 ${-44 + k * 30} 0 ${-50 + k * 30} 30`} stroke={PAPER} strokeWidth={1.8} fill="none" opacity={0.5} />)}
        <path d={`M ${dir * 50 * (0.5 + fore * 0.5)} -16 L ${dir * (50 + 120 * fore)} 4 L ${dir * 50 * (0.5 + fore * 0.5)} 24 Z`} fill={T2} stroke={PAPER} strokeWidth={3} />
        <circle cx={dir * 22 * fore - (1 - fore) * 26} cy={-16} r={13} fill={turn > 0.7 ? RED : PAPER} />
        <circle cx={dir * 22 * fore - (1 - fore) * 26} cy={-16} r={6} fill={INK} />
        {turn > 0.35 && turn < 0.65 && <><circle cx={26} cy={-16} r={13} fill={PAPER} /><circle cx={26} cy={-16} r={6} fill={INK} /></>}
        {turn > 0.7 && <circle cx={dir * 22 * fore - (1 - fore) * 26} cy={-16} r={30} fill={RED} opacity={0.35} filter="url(#wcGlow3)" />}
      </g>
    </g>
  );
};

// The saankal: a heavy iron door chain. p 0..1: hanging, then flung across and slammed over the staple.
export const Saankal: React.FC<{ p: number; t: number }> = ({ p, t }) => {
  const a = p < 0.35 ? (p / 0.35) * -88 : -88 + Math.sin((p - 0.35) * 40) * Math.max(0, 1 - (p - 0.35) * 3) * 6;
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      <rect x={60} y={200} width={470} height={1620} fill={T1} stroke={PAPER} strokeWidth={5} />
      <rect x={550} y={200} width={470} height={1620} fill={T1} stroke={PAPER} strokeWidth={5} />
      {[100, 230, 360, 640, 770, 900].map((gx) => <path key={gx} d={`M ${gx} 220 C ${gx + 10} 700 ${gx - 10} 1200 ${gx + 6} 1800`} stroke={PAPER} strokeWidth={2} fill="none" opacity={0.5} />)}
      {/* The staple on the right leaf. */}
      <path d="M 700 760 C 700 700 780 700 780 760" stroke={PAPER} strokeWidth={18} fill="none" />
      <path d="M 700 760 C 700 700 780 700 780 760" stroke={INK} strokeWidth={8} fill="none" />
      {/* The chain from the left leaf. */}
      <g transform={`translate(420 740) rotate(${a})`}>
        <circle r={22} fill={T2} stroke={PAPER} strokeWidth={4} />
        {Array.from({ length: 6 }).map((_, i) => <ellipse key={i} cx={0} cy={46 + i * 46} rx={i % 2 ? 12 : 20} ry={28} fill="none" stroke={PAPER} strokeWidth={9} />)}
        <circle cx={0} cy={330} r={40} fill="none" stroke={PAPER} strokeWidth={14} />
      </g>
      {p > 0.35 && p < 0.6 && Array.from({ length: 12 }).map((_, i) => {
        const ang = (i / 12) * Math.PI * 2, r = 60 + ((t * 600) % 80);
        return <line key={i} x1={740 + Math.cos(ang) * 40} y1={740 + Math.sin(ang) * 40} x2={740 + Math.cos(ang) * r} y2={740 + Math.sin(ang) * r} stroke={PAPER} strokeWidth={4} />;
      })}
    </g>
  );
};

// Old bare feet seen from the front and low down, toes toward us: gnarled toes, long dirty nails, veins,
// ankle bones, a wet ragged hem, mud caked on them and dripping into a spreading puddle. female = Amma's
// (a white sari hem, toe rings), else Babuji's (a dhoti).
export const OldFeet: React.FC<{ x: number; y: number; s?: number; t: number; mud?: number; female?: boolean; puddle?: number }> = ({ x, y, s = 1, t, mud = 1, female = false, puddle = 1 }) => {
  const foot = (sd: number) => (
    <g transform={`translate(${sd * 92} 0) scale(${sd} 1)`}>
      {/* Shin. */}
      <path d="M -56 -560 C -70 -470 -62 -300 -36 -160 L 34 -160 C 58 -300 66 -470 52 -560 Z" fill={PAPER} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${8 + i * 4} -550 C ${18 + i * 4} -420 ${16 + i * 3} -290 ${8 + i * 3} -170`} stroke={INK} strokeWidth={1 + i * 0.25} fill="none" />)}
      <path d="M -18 -520 C -24 -440 -14 -380 -22 -300 C -26 -250 -16 -210 -20 -170" stroke={INK} strokeWidth={2.5} fill="none" />
      {/* Foot, widening toward us, ankle bones. */}
      <path d="M -34 -168 C -42 -126 -60 -84 -74 -42 C -80 -20 -74 -6 -60 0 L 60 0 C 74 -6 76 -26 68 -46 C 56 -84 42 -126 34 -168 Z" fill={PAPER} stroke={INK} strokeWidth={4} />
      {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${20 + i * 6} -150 C ${36 + i * 6} -100 ${46 + i * 5} -60 ${50 + i * 3} -14`} stroke={INK} strokeWidth={1 + i * 0.3} fill="none" />)}
      <ellipse cx={-38} cy={-136} rx={9} ry={13} fill={PAPER} stroke={INK} strokeWidth={2.5} />
      <ellipse cx={38} cy={-144} rx={9} ry={13} fill={T3} stroke={INK} strokeWidth={2.5} />
      <path d="M -10 -150 C -14 -110 -4 -80 -12 -40 M 14 -140 C 10 -100 20 -70 12 -36" stroke={INK} strokeWidth={2} fill="none" />
      {/* Toes, the big one on the inside, nails long and dark at the tips. */}
      {[[-56, 15, 30], [-32, 16, 34], [-8, 17, 38], [18, 18, 40], [48, 25, 46]].map(([tx, w, h], i) => (
        <g key={i}>
          <path d={`M ${tx - w} -26 C ${tx - w} ${-26 + h * 0.9} ${tx + w} ${-26 + h * 0.9} ${tx + w} -26 Z`} fill={PAPER} stroke={INK} strokeWidth={3} />
          <path d={`M ${tx - w * 0.6} ${-26 + h * 0.5} C ${tx - w * 0.6} ${-26 + h * 1.1} ${tx + w * 0.6} ${-26 + h * 1.1} ${tx + w * 0.6} ${-26 + h * 0.5} Z`} fill={T2} stroke={INK} strokeWidth={2} />
          <path d={`M ${tx - w * 0.8} -18 L ${tx + w * 0.8} -18`} stroke={INK} strokeWidth={1.5} />
        </g>
      ))}
      {female && <circle cx={18} cy={-14} r={10} fill="none" stroke={PAPER} strokeWidth={4} />}
      {/* Mud: caked on the toes and the top of the foot, wet highlights, dripping. */}
      {mud > 0 && (
        <g opacity={mud}>
          {[[-30, -60, 34, 18], [20, -90, 26, 14], [-50, -10, 22, 12], [30, 4, 30, 12], [0, -30, 18, 10]].map(([mx, my, rx, ry], i) => (
            <g key={i}><ellipse cx={mx} cy={my} rx={rx} ry={ry} fill={INK} /><path d={`M ${mx - rx * 0.5} ${my - ry * 0.3} C ${mx - rx * 0.2} ${my - ry * 0.6} ${mx + rx * 0.2} ${my - ry * 0.6} ${mx + rx * 0.4} ${my - ry * 0.3}`} stroke={PAPER} strokeWidth={2} fill="none" /></g>
          ))}
          {[-40, 6, 44].map((dx, i) => {
            const d = (t * 1.1 + i * 0.41) % 1;
            return <path key={`dr${i}`} d={`M ${dx} ${10 + d * 90} c -6 10 -6 18 0 22 c 6 -4 6 -12 0 -22 Z`} fill={INK} stroke={PAPER} strokeWidth={1.5} opacity={1 - d * 0.8} />;
          })}
        </g>
      )}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {puddle > 0 && (
        <g opacity={puddle}>
          <ellipse cx={0} cy={40} rx={260 + Math.sin(t) * 6} ry={46} fill={INK} stroke={PAPER} strokeWidth={3} />
          {[0, 1, 2].map((k) => <ellipse key={k} cx={((t * 40 + k * 60) % 200) - 100} cy={40} rx={20 + ((t * 30 + k * 20) % 40)} ry={6} fill="none" stroke={PAPER} strokeWidth={1.5} opacity={0.6} />)}
        </g>
      )}
      {foot(-1)}
      {foot(1)}
      {/* The hem: a dhoti or a white sari, soaked, ragged, mud-stained. */}
      <path d={`M -190 -720 L 190 -720 L 190 -560 ${Array.from({ length: 12 }).map((_, i) => `L ${190 - (i + 1) * 31.6} ${-560 + (i % 2 ? 22 : -6)}`).join(' ')} Z`} fill={female ? T3 : PAPER} stroke={INK} strokeWidth={4} />
      {[-150, -90, -30, 30, 90, 150].map((hx) => <path key={hx} d={`M ${hx} -716 C ${hx + 8} -660 ${hx - 6} -610 ${hx + 4} -560`} stroke={INK} strokeWidth={2.5} fill="none" />)}
      {mud > 0 && [[-120, -585, 40], [60, -575, 54], [140, -590, 30]].map(([mx, my, r], i) => <ellipse key={i} cx={mx} cy={my} rx={r} ry={r * 0.45} fill={INK} opacity={0.85 * mud} />)}
      {female && <path d="M -190 -700 L 190 -700" stroke={INK} strokeWidth={6} strokeDasharray="14 10" />}
    </g>
  );
};

// ---------- The haveli ----------

// An old plastered wall: carved hatching, cracks running through it, patches where the plaster has
// fallen away to the bricks, a dark skirting band at the floor.
export const PlasterWall: React.FC<{ x?: number; y?: number; w: number; h: number; seed: string; tone?: string }> = ({ x = 0, y = 0, w, h, seed, tone = T1 }) => {
  const r = (k: string) => {
    let hsh = 0;
    for (const ch of seed + k) hsh = (hsh * 31 + ch.charCodeAt(0)) | 0;
    return ((hsh >>> 0) % 1000) / 1000;
  };
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={tone} />
      {/* Hairline cracks running down from the top, branching once. */}
      {Array.from({ length: 4 }).map((_, i) => {
        const cx = x + (0.1 + r(`cx${i}`) * 0.8) * w;
        const pts = Array.from({ length: 8 }).map((__, j) => `${cx + (r(`px${i}${j}`) - 0.5) * 40 + j * 4} ${y + j * (24 + r(`py${i}${j}`) * 26)}`);
        const bx = cx + 30, by = y + 90;
        return (
          <g key={`cr${i}`}>
            <path d={`M ${pts.join(' L ')}`} stroke={PAPER} strokeWidth={1.8} fill="none" opacity={0.6} />
            <path d={`M ${cx} ${by} L ${bx} ${by + 30} L ${bx + 14} ${by + 70}`} stroke={PAPER} strokeWidth={1.4} fill="none" opacity={0.5} />
          </g>
        );
      })}
      {/* Two places where the plaster has fallen off the bricks, ragged-edged, low on the wall. */}
      {Array.from({ length: 2 }).map((_, i) => {
        const px = x + (0.15 + r(`bx${i}`) * 0.6) * w, py = y + h * (0.55 + r(`by${i}`) * 0.25);
        const pts = Array.from({ length: 10 }).map((__, j) => {
          const ang = (j / 10) * Math.PI * 2, rad = 50 + r(`pr${i}${j}`) * 40;
          return `${px + Math.cos(ang) * rad * 1.5} ${py + Math.sin(ang) * rad * 0.8}`;
        });
        return <path key={`pt${i}`} d={`M ${pts.join(' L ')} Z`} fill="url(#wcBrick)" stroke={PAPER} strokeWidth={2.5} opacity={0.75} />;
      })}
      <rect x={x} y={y + h - 60} width={w} height={60} fill={INK} />
      <line x1={x} y1={y + h - 60} x2={x + w} y2={y + h - 60} stroke={PAPER} strokeWidth={4} />
    </g>
  );
};

// A cusped Rajput arch: scalloped top, carved border, the dark beyond (or a fill).
export const Arch: React.FC<{ x: number; y: number; w: number; h: number; fill?: string; children?: React.ReactNode; id: string }> = ({ x, y, w, h, fill = INK, children, id }) => {
  const top = y + w * 0.55, hw = w / 2;
  const cusps = 5;
  const scallop = Array.from({ length: cusps }).map((_, i) => {
    const a0 = Math.PI + (i / cusps) * Math.PI, a1 = Math.PI + ((i + 1) / cusps) * Math.PI;
    const p1 = [x + hw + Math.cos(a1) * hw, top + Math.sin(a1) * w * 0.55];
    const mid = (a0 + a1) / 2, pc = [x + hw + Math.cos(mid) * hw * 0.8, top + Math.sin(mid) * w * 0.55 * 0.8];
    return `Q ${pc[0]} ${pc[1]} ${p1[0]} ${p1[1]}`;
  });
  const d = `M ${x} ${y + h} L ${x} ${top} ${scallop.join(' ')} L ${x + w} ${y + h} Z`;
  return (
    <g>
      <defs><clipPath id={`arch-${id}`}><path d={d} /></clipPath></defs>
      <path d={d} fill={fill} />
      {children && <g clipPath={`url(#arch-${id})`}>{children}</g>}
      <path d={d} fill="none" stroke={PAPER} strokeWidth={6} />
      <path d={d} fill="none" stroke={PAPER} strokeWidth={2} transform={`translate(${x + hw} ${y + h}) scale(1.08 1.04) translate(${-x - hw} ${-y - h})`} strokeDasharray="10 8" />
    </g>
  );
};

// A little arched niche in the wall with a diya burning in it.
export const Niche: React.FC<{ x: number; y: number; s?: number; t: number; lit?: boolean; id: string }> = ({ x, y, s = 1, t, lit = true, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -60 60 L -60 -30 C -60 -80 60 -80 60 -30 L 60 60 Z" fill={INK} stroke={PAPER} strokeWidth={4} />
    <rect x={-70} y={60} width={140} height={14} fill={PAPER} stroke={INK} strokeWidth={2} />
    {lit && <Diya x={-38} y={56} s={0.38} t={t} id={`niche${id}`} />}
  </g>
);
