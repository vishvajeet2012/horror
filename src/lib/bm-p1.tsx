// Story 7 (बत्ती मत बुझाना) Part 1 scenes. Story-1 look: no cartoon faces. The stage is a gobar-plastered mud
// wall in a Thar dhani hut, lit only by a hurricane lantern (or a match), and the family's shadows on it.
// The family themselves are dark lumps in the foreground with a thin amber rim; everything that matters
// happens in the shadows. Badki's shadow (odhni, long plait) never breathes with the flame; Munni's real
// shadow, once taken, is a small figure pressing its palms against the wall by the door.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { AMBER, FogBank, Lantern, mixHex } from './ut';
import { NightSky } from './ut-p1';

const SH = '#050302'; // shadow ink on the wall
const BASE = 1300; // where the wall meets the floor
export const LANTERN = { x: 170, y: 1385 }; // the flame, lantern standing on the floor

export type LightSrc = { x: number; y: number; k: number };

const ease = (p: number) => p * p * (3 - 2 * p);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// ---------- The room ----------

// The wall, its plaster, the soot above the lantern niche, the door on the right, the floor.
// light.k 0..1 = how lit; wall = shadows (drawn on the plaster), front = foreground lumps and props.
export const Room: React.FC<{ t: number; id: string; light: LightSrc; wall?: React.ReactNode; front?: React.ReactNode; warm?: string; dari?: boolean; still?: React.ReactNode; door?: boolean }> = ({
  t, id, light, wall, front, warm = '#8a5e36', dari = true, still, door = true,
}) => {
  const k = clamp01(light.k);
  return (
    <g>
      <defs>
        <radialGradient id={`wl-${id}`} cx={light.x} cy={light.y - 120} r={1150} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={warm} stopOpacity={0.95} />
          <stop offset="35%" stopColor={mixHex('#120c08', warm, 0.55)} stopOpacity={0.9} />
          <stop offset="100%" stopColor="#0a0705" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`fl-${id}`} cx={light.x} cy={light.y} r={760} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5a3c22" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#070504" stopOpacity={0} />
        </radialGradient>
        <filter id={`soft-${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4.6" /></filter>
        <pattern id={`dari-${id}`} width={1080} height={96} patternUnits="userSpaceOnUse">
          <rect width={1080} height={96} fill="#1c1a2a" />
          <rect y={20} width={1080} height={26} fill="#3a1a1a" />
          <rect y={52} width={1080} height={10} fill="#4a3a1c" />
          <rect y={66} width={1080} height={22} fill="#2a1c14" />
          {[14, 48, 90].map((yy, i) => <rect key={i} y={yy} width={1080} height={2} fill="#8a7a5a" opacity={0.5} />)}
        </pattern>
        <filter id={`haze-${id}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30" /></filter>
        <filter id={`still-${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2" /></filter>
        <radialGradient id="glow7"><stop offset="0%" stopColor={AMBER} stopOpacity={1} /><stop offset="55%" stopColor={AMBER} stopOpacity={0.45} /><stop offset="100%" stopColor={AMBER} stopOpacity={0} /></radialGradient>
      </defs>
      {/* Wall */}
      <rect width={1080} height={BASE} fill="#080605" />
      <rect width={1080} height={BASE} fill={`url(#wl-${id})`} opacity={k} />
      {/* Gobar plaster: broad hand-smeared arcs and blotches. */}
      <g opacity={0.15 * k}>
        {Array.from({ length: 14 }).map((_, i) => (
          <path key={i} d={`M ${-60 + (i % 5) * 240} ${160 + Math.floor(i / 5) * 360 + (i % 3) * 40} q 110 -70 230 0`} stroke="#2a1c12" strokeWidth={16} fill="none" strokeLinecap="round" />
        ))}
        {[[260, 520, 140], [700, 380, 180], [520, 980, 160], [900, 860, 120]].map(([x, y, r], i) => (
          <ellipse key={`b${i}`} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#1c130c" opacity={0.35} filter={`url(#haze-${id})`} />
        ))}
      </g>
      {/* Soot above the lantern's spot. */}
      <ellipse cx={LANTERN.x + 10} cy={820} rx={70} ry={260} fill="#050403" opacity={0.28} filter={`url(#haze-${id})`} />
      {/* Door (right edge): old planks, iron kundi. */}
      {door && <g>
        <rect x={975} y={560} width={105} height={BASE - 560} fill="#0b0806" />
        {[0, 1].map((i) => <rect key={i} x={985 + i * 50} y={572} width={44} height={BASE - 584} fill={mixHex('#0d0907', '#3a2617', k * (0.45 - i * 0.12))} />)}
        <rect x={975} y={560} width={10} height={BASE - 560} fill={mixHex('#0a0806', '#4a3220', k * 0.6)} />
        <circle cx={1003} cy={930} r={8} fill="none" stroke={mixHex('#151110', '#6a5440', k)} strokeWidth={4} />
      </g>}
      {/* The shadows on the wall (and across the door). */}
      <g filter={`url(#soft-${id})`} opacity={0.95 * Math.min(1, k * 1.6)}>{wall}</g>
      {/* A shadow whose edges never move with the flame (Badki): a little crisper than the rest. */}
      {still && <g filter={`url(#still-${id})`} opacity={0.97 * Math.min(1, k * 1.6)}>{still}</g>}
      {/* Floor */}
      <rect y={BASE} width={1080} height={1920 - BASE} fill="#070504" />
      {/* Mud floor specks, and a striped cotton dari where the family sits. */}
      <g opacity={0.5}>{Array.from({ length: 26 }).map((_, i) => <ellipse key={i} cx={(i * 197) % 1080} cy={BASE + 30 + ((i * 131) % 560)} rx={14 + (i % 4) * 6} ry={4 + (i % 3) * 2} fill="#140d08" />)}</g>
      {dari && <path d="M 30 1470 L 1050 1470 L 1080 1920 L 0 1920 Z" fill={`url(#dari-${id})`} opacity={0.75} />}
      <rect y={BASE} width={1080} height={1920 - BASE} fill={`url(#fl-${id})`} opacity={k} />
      <rect y={BASE - 4} width={1080} height={8} fill="#040302" opacity={0.7} />
      {front}
      {/* Air */}
      <g opacity={0.5}>{Array.from({ length: 18 }).map((_, i) => {
        const x = (i * 211 + t * (8 + (i % 4) * 3)) % 1080, y = (i * 389 + t * 5) % BASE;
        return <circle key={i} cx={x} cy={y} r={1.6} fill={AMBER} opacity={0.18 * k} />;
      })}</g>
    </g>
  );
};

// ---------- Shadows (origin = where the shadow meets the floor line; drawn in SH, the Room blurs them) ----------

// A person wrapped in a blanket, sitting (head and shoulders). breathe = flame-flicker scale.
export const BustShade: React.FC<{ x: number; s?: number; breathe?: number; glow?: number; stretch?: number }> = ({ x, s = 1, breathe = 0, glow = 0, stretch = 1 }) => (
  <g transform={`translate(${x} ${BASE}) scale(${s * 0.78} ${s * stretch * (1 + breathe)})`}>
    {glow > 0 && <ellipse cx={0} cy={-230} rx={150} ry={240} fill={AMBER} opacity={0.22 * glow} />}
    <path d="M -120 0 C -128 -90 -112 -170 -76 -214 C -60 -232 -52 -252 -50 -276 C -46 -330 -24 -362 0 -362 C 24 -362 46 -330 50 -276 C 52 -252 60 -232 76 -214 C 112 -170 128 -90 120 0 Z" fill={SH} />
  </g>
);

// Dadi seated in profile, pallu over her head, facing the lantern (left). droop 0..1 = head falling asleep.
export const DadiShade: React.FC<{ x: number; s?: number; breathe?: number; droop?: number; glow?: number; stretch?: number }> = ({ x, s = 1, breathe = 0, droop = 0, glow = 0, stretch = 1 }) => (
  <g transform={`translate(${x} ${BASE}) scale(${-s} ${s * stretch * (1 + breathe)})`}>
    {glow > 0 && <ellipse cx={0} cy={-230} rx={190} ry={260} fill={AMBER} opacity={0.22 * glow} />}
    <g transform={`rotate(${droop * 16} 60 -300)`}>
      <path d="M -170 0 C -185 -120 -160 -250 -115 -330 C -95 -380 -62 -425 -18 -445 C 14 -472 62 -470 88 -440 C 106 -416 112 -388 102 -362 L 114 -342 L 101 -332 C 99 -316 94 -302 80 -292 C 122 -262 152 -202 162 -150 C 174 -100 178 -40 172 0 Z" fill={SH} />
    </g>
  </g>
);

// Someone asleep on the floor: a long hump, head at one end.
export const LyingShade: React.FC<{ x: number; s?: number; breathe?: number; flip?: boolean; glow?: number; stretch?: number }> = ({ x, s = 1, breathe = 0, flip = false, glow = 0, stretch = 1 }) => (
  <g transform={`translate(${x} ${BASE}) scale(${flip ? -s : s} ${s * stretch * (1 + breathe)})`}>
    {glow > 0 && <ellipse cx={0} cy={-70} rx={220} ry={110} fill={AMBER} opacity={0.22 * glow} />}
    <path d="M -210 0 C -205 -60 -140 -100 -50 -104 C 40 -108 120 -92 150 -66 C 160 -112 210 -128 238 -92 C 256 -64 248 -24 234 0 Z" fill={SH} />
  </g>
);

// Badki: a young woman standing, odhni over head and shoulders, a long plait down her back, a ghagra.
// She never breathes. arm 0..1 = her right arm rising and stretching (impossibly long) toward the light,
// reach = how far left the palm ends up (wall x).
export const BadkiShade: React.FC<{ x: number; s?: number; arm?: number; reach?: number; reachY?: number; tilt?: number }> = ({ x, s = 1, arm = 0, reach = 260, reachY = BASE - 300, tilt = 0 }) => {
  const sx = x - 70 * s, sy = BASE - 520 * s; // shoulder (absolute)
  const a = ease(clamp01(arm));
  const hx = sx + (reach - sx) * a - (1 - a) * 30 * s, hy = sy + (1 - a) * 250 * s - a * (sy - reachY);
  return (
    <g>
      <g transform={`translate(${x} ${BASE}) scale(${s}) rotate(${tilt} 0 -400)`}>
        <path d="M -38 -690 C -78 -690 -96 -642 -92 -600 C -128 -572 -150 -490 -150 -410 C -168 -300 -188 -150 -214 0 L 214 0 C 192 -150 168 -300 144 -410 C 134 -490 112 -566 80 -600 C 86 -642 62 -690 22 -690 Z" fill={SH} />
        <path d="M 70 -610 C 120 -520 128 -420 112 -300 C 106 -250 112 -200 120 -160" stroke={SH} strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d="M 112 -170 l 18 60 l -36 0 Z" fill={SH} />
      </g>
      {/* Arm: shoulder → elbow → wrist, stretching far too long; an open palm, fingers up, over the light. */}
      {(() => {
        const ex = (sx + hx) / 2 + 20 * a, ey = Math.min(sy, hy) - 90 * a * s + (1 - a) * 120 * s;
        return (
          <g>
            <path d={`M ${sx} ${sy} L ${ex} ${ey}`} stroke={SH} strokeWidth={50 * s} strokeLinecap="round" />
            <path d={`M ${ex} ${ey} L ${hx} ${hy + 40 * s}`} stroke={SH} strokeWidth={40 * s} strokeLinecap="round" />
          </g>
        );
      })()}
      <g transform={`translate(${hx} ${hy}) scale(${s * 1.25}) rotate(${-8 - a * 6})`}>
        <ellipse cx={0} cy={0} rx={46} ry={58} fill={SH} />
        {[-32, -12, 8, 28].map((fx, i) => <rect key={i} x={fx - 9} y={-118 + Math.abs(fx + 2) * 0.7} width={18} height={80} rx={9} fill={SH} />)}
        <rect x={36} y={-44} width={18} height={62} rx={9} fill={SH} transform="rotate(32 45 -14)" />
      </g>
    </g>
  );
};

// A small child's shadow (Munni's, taken). press 0..1 = palms flat on the wall, pushing; lean -1..1.
export const KidShade: React.FC<{ x: number; s?: number; press?: number; lean?: number; t?: number }> = ({ x, s = 1, press = 0, lean = 0, t = 0 }) => {
  const thump = press > 0 ? Math.max(0, Math.sin(t * 7)) * 6 * press : 0;
  return (
    <g transform={`translate(${x} ${BASE}) scale(${s}) rotate(${lean * 12} 0 -150)`}>
      <circle cx={0} cy={-300} r={46} fill={SH} />
      <path d="M -26 -262 C -70 -240 -86 -170 -80 -90 L -96 0 L 96 0 L 80 -90 C 86 -170 70 -240 26 -262 Z" fill={SH} />
      <path d="M 34 -60 L 40 0" stroke={SH} strokeWidth={20} />
      {/* Arms up, palms against the wall. */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${sd * 30} -236 Q ${sd * (70 + press * 10)} ${-300 - press * 40} ${sd * (64 + press * 8) + thump * sd} ${-372 - press * 30}`} stroke={SH} strokeWidth={22} fill="none" strokeLinecap="round" />
          <ellipse cx={sd * (64 + press * 8) + thump * sd} cy={-392 - press * 30} rx={20} ry={26} fill={SH} />
        </g>
      ))}
    </g>
  );
};

// ---------- Foreground people: real, lantern-lit humans (never flat black, so they never read as shadows) ----------

// Rajasthani razais / odhni: desaturated base, block-print motif, a coloured edge.
export type RazaiPal = { base: string; print: string; edge: string };
export const RAZAI: Record<'maroon' | 'indigo' | 'mustard' | 'rust' | 'odhni', RazaiPal> = {
  maroon: { base: '#4c1e20', print: '#a8683f', edge: '#b4503c' },
  indigo: { base: '#1e2544', print: '#8486a6', edge: '#3c4c90' },
  mustard: { base: '#5e4618', print: '#b0903c', edge: '#c08a2c' },
  rust: { base: '#50281a', print: '#a8703e', edge: '#b85a2c' },
  odhni: { base: '#3e1619', print: '#905434', edge: '#c89c3c' },
};

// One person in the room, lit by the lantern at (lx, ly) from one side: amber key light and rim on that
// side, the far side falling to dark; a printed razai; face mostly in shadow (a lit cheek edge, eye glints);
// slow breathing. pose: 'sit' (wrapped, facing us), 'back' (wrapped, facing the wall), 'lie' (asleep under
// the razai, head on a pillow at +x, or -x when flip), 'dadi' (seated in profile, odhni over her head).
// Origin = where they touch the floor.
export const Person: React.FC<{
  id: string; x: number; y: number; s?: number; t: number; k: number; lx: number; ly: number;
  pose: 'sit' | 'back' | 'lie' | 'dadi'; pal: RazaiPal; phase?: number; veil?: boolean; glint?: 'bangle' | 'nath' | 'both';
  eyes?: number; flip?: boolean; droop?: number; plait?: boolean; rise?: number;
}> = ({ id, x, y, s = 1, t, k, lx, ly, pose, pal, phase = 0, veil = false, glint, eyes = 0, flip = false, droop = 0, plait = false, rise = 1 }) => {
  const side = lx < x ? -1 : 1; // which side faces the lantern
  const breath = 1 + (pose === 'lie' ? 0.022 : 0.012) * Math.sin(t * 1.5 + phase);
  const kk = clamp01(k);
  const near = clamp01(1 - Math.hypot(lx - x, ly - y) / 1400); // closer to the lantern = brighter
  const key = kk * (0.55 + 0.45 * near);
  const skinD = '#2c1a10', skinL = '#c47c42', hair = '#0f0a08';
  const grad = (gid: string) => (
    <linearGradient id={gid} x1={side < 0 ? '0' : '1'} y1="0" x2={side < 0 ? '1' : '0'} y2="0">
      <stop offset="0%" stopColor={AMBER} stopOpacity={0.5 * key} />
      <stop offset="38%" stopColor={AMBER} stopOpacity={0.06 * key} />
      <stop offset="100%" stopColor="#000" stopOpacity={0.78} />
    </linearGradient>
  );
  const defs = (
    <defs>
      <pattern id={`pt-${id}`} width={34} height={34} patternUnits="userSpaceOnUse">
        <rect width={34} height={34} fill={pal.base} />
        <circle cx={17} cy={17} r={6} fill="none" stroke={pal.print} strokeWidth={2.4} opacity={0.55} />
        <circle cx={17} cy={17} r={2} fill={pal.print} opacity={0.6} />
        {[[0, 0], [34, 0], [0, 34], [34, 34]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={3} fill={pal.print} opacity={0.45} />)}
      </pattern>
      {grad(`sh-${id}`)}
      <linearGradient id={`vg-${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.55} />
      </linearGradient>
      <linearGradient id={`rim-${id}`} x1={side < 0 ? '0' : '1'} y1="0" x2={side < 0 ? '1' : '0'} y2="0">
        <stop offset="0%" stopColor={AMBER} stopOpacity={0.85 * key} />
        <stop offset="45%" stopColor={AMBER} stopOpacity={0} />
      </linearGradient>
      <clipPath id={`hc-${id}`}><ellipse cx={0} cy={-262} rx={40} ry={48} /></clipPath>
    </defs>
  );
  // A head facing us: dark skin, a lantern-lit crescent on the cheek/jaw, hair (or a veil), glints.
  const head = (back: boolean) => (
    <g>
      <ellipse cx={0} cy={-262} rx={40} ry={48} fill={back ? hair : skinD} />
      {!back && (
        <g clipPath={`url(#hc-${id})`}>
          <ellipse cx={side * 34} cy={-256} rx={30} ry={52} fill={skinL} opacity={0.62 * key} />
        </g>
      )}
      {!veil && <path d="M -42 -262 C -44 -306 -20 -316 0 -316 C 20 -316 44 -306 42 -262 C 30 -286 -30 -286 -42 -262 Z" fill={hair} />}
      {!veil && <path d={`M ${side * 40} -268 C ${side * 38} -296 ${side * 22} -312 ${side * 4} -315`} stroke={AMBER} strokeOpacity={0.55 * key} strokeWidth={3} fill="none" />}
      {veil && (
        <g>
          <path d="M -58 -200 C -66 -270 -48 -322 0 -326 C 48 -322 66 -270 58 -200 C 40 -230 -40 -230 -58 -200 Z" fill={`url(#pt-${id})`} />
          <path d="M -58 -200 C -66 -270 -48 -322 0 -326 C 48 -322 66 -270 58 -200 C 40 -230 -40 -230 -58 -200 Z" fill={`url(#sh-${id})`} />
          <path d="M -50 -212 C -54 -268 -40 -312 0 -316 C 40 -312 54 -268 50 -212" stroke={pal.edge} strokeOpacity={0.6} strokeWidth={7} fill="none" />
        </g>
      )}
      {plait && <path d={`M ${-side * 30} -240 C ${-side * 60} -190 ${-side * 64} -130 ${-side * 58} -80`} stroke={hair} strokeWidth={16} strokeLinecap="round" fill="none" />}
      {(glint === 'nath' || glint === 'both') && !back && <circle cx={side * 14} cy={-250} r={4} fill="none" stroke="#f0d890" strokeOpacity={0.9 * key} strokeWidth={2} />}
      {eyes > 0 && !back && [-14, 14].map((ex, i) => (
        <g key={i}>
          <circle cx={ex} cy={-266} r={8} fill={AMBER} opacity={0.18 * eyes} />
          <circle cx={ex} cy={-266} r={3} fill="#ffe4aa" opacity={eyes} />
        </g>
      ))}
    </g>
  );
  const wrapPath = 'M -118 0 C -124 -70 -112 -140 -84 -178 C -70 -196 -50 -206 -30 -212 L 30 -212 C 50 -206 70 -196 84 -178 C 112 -140 124 -70 118 0 Z';
  if (pose === 'lie') {
    const fx = flip ? -1 : 1;
    const hump = 'M -232 0 C -228 -52 -162 -90 -60 -96 C 40 -102 132 -90 170 -64 L 176 0 Z';
    return (
      <g transform={`translate(${x} ${y}) scale(${s * fx} ${s})`}>
        {defs}
        {/* Pillow and the sleeper's head (hair toward us, a lit ear/cheek edge). */}
        <ellipse cx={212} cy={-24} rx={58} ry={26} fill="#3e3628" />
        <ellipse cx={212} cy={-30} rx={58} ry={20} fill={AMBER} opacity={0.18 * key} />
        <ellipse cx={200} cy={-52} rx={38} ry={32} fill={hair} />
        <path d="M 168 -60 C 176 -84 210 -88 232 -70" stroke={AMBER} strokeOpacity={0.5 * key} strokeWidth={3} fill="none" />
        <g transform={`translate(0 0) scale(1 ${breath})`}>
          <path d={hump} fill={`url(#pt-${id})`} />
          <path d={hump} fill={`url(#sh-${id})`} />
          <path d={hump} fill={`url(#vg-${id})`} />
          <path d="M -150 -70 C -90 -40 -30 -46 40 -80 M -60 -94 C -40 -60 0 -30 70 -20" stroke="#000" strokeOpacity={0.35} strokeWidth={6} fill="none" />
          <path d="M -232 0 C -228 -52 -162 -90 -60 -96 C 40 -102 132 -90 170 -64" stroke={`url(#rim-${id})`} strokeWidth={4} fill="none" />
          <path d="M 150 -70 L 170 0" stroke={pal.edge} strokeOpacity={0.5} strokeWidth={8} />
        </g>
      </g>
    );
  }
  if (pose === 'dadi') {
    // Seated in profile facing the lantern, odhni with a printed gold border over her head.
    const body = 'M -170 0 C -185 -120 -160 -250 -115 -330 C -95 -380 -62 -425 -18 -445 C 14 -472 62 -470 88 -440 C 106 -416 112 -388 102 -362 L 114 -342 L 101 -332 C 99 -316 94 -302 80 -292 C 122 -262 152 -202 162 -150 C 174 -100 178 -40 172 0 Z';
    const dir = side < 0 ? -1 : 1; // face toward the lantern
    return (
      <g transform={`translate(${x} ${y}) scale(${s * dir} ${s * breath})`}>
        <defs>
          <pattern id={`pt-${id}`} width={34} height={34} patternUnits="userSpaceOnUse">
            <rect width={34} height={34} fill={pal.base} />
            <circle cx={17} cy={17} r={6} fill="none" stroke={pal.print} strokeWidth={2.4} opacity={0.55} />
            <circle cx={17} cy={17} r={2} fill={pal.print} opacity={0.6} />
          </pattern>
          <linearGradient id={`sh-${id}`} x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor={AMBER} stopOpacity={0.5 * key} />
            <stop offset="40%" stopColor={AMBER} stopOpacity={0.05 * key} />
            <stop offset="100%" stopColor="#000" stopOpacity={0.8} />
          </linearGradient>
        </defs>
        <g transform={`rotate(${droop * 14} 40 -300)`}>
          <path d={body} fill={`url(#pt-${id})`} />
          <path d={body} fill={`url(#sh-${id})`} />
          {/* Face edge in the light, the nath glinting; the odhni's gold border over her head. */}
          <path d="M 88 -440 C 106 -416 112 -388 102 -362 L 114 -342 L 101 -332 C 99 -316 94 -302 80 -292" stroke={skinL} strokeOpacity={0.75 * key} strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d="M -115 -330 C -95 -380 -62 -425 -18 -445 C 14 -472 62 -470 78 -452" stroke={pal.edge} strokeOpacity={0.7} strokeWidth={12} fill="none" />
          <circle cx={104} cy={-352} r={5} fill="none" stroke="#f0d890" strokeOpacity={0.95 * key} strokeWidth={2.5} />
          {/* Her hands in her lap, bangles. */}
          <ellipse cx={120} cy={-150} rx={30} ry={20} fill={skinD} />
          <ellipse cx={132} cy={-156} rx={18} ry={10} fill={skinL} opacity={0.6 * key} />
          <ellipse cx={98} cy={-150} rx={8} ry={20} fill="none" stroke="#d8c8a0" strokeOpacity={0.8 * key} strokeWidth={4} />
        </g>
      </g>
    );
  }
  // 'sit' (facing us) and 'back' (facing the wall).
  const back = pose === 'back';
  const r = clamp01(rise);
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * breath})`}>
      {defs}
      <g transform={`translate(0 ${(1 - r) * 120})`}>
        {head(back)}
        <path d={wrapPath} fill={`url(#pt-${id})`} />
        <path d={wrapPath} fill={`url(#sh-${id})`} />
        <path d={wrapPath} fill={`url(#vg-${id})`} />
        {/* The razai's printed edge where it folds over, a couple of creases. */}
        <path d={back ? 'M -96 -150 C -40 -120 40 -120 96 -150' : 'M -14 -208 C -8 -140 -4 -70 6 0'} stroke={pal.edge} strokeOpacity={0.55} strokeWidth={12} fill="none" />
        <path d="M -80 -120 C -60 -80 -64 -30 -70 0 M 70 -110 C 58 -70 62 -30 66 0" stroke="#000" strokeOpacity={0.35} strokeWidth={6} fill="none" />
        <path d={wrapPath} stroke={`url(#rim-${id})`} strokeWidth={4} fill="none" />
        {!back && (
          <g>
            {/* Hands holding the razai closed at the chest; a bangle catching the light. */}
            <ellipse cx={-16} cy={-150} rx={22} ry={16} fill={skinD} />
            <ellipse cx={18} cy={-138} rx={22} ry={16} fill={skinD} />
            <ellipse cx={side * 18 - 4} cy={-150} rx={14} ry={8} fill={skinL} opacity={0.6 * key} />
            {(glint === 'bangle' || glint === 'both') && <ellipse cx={side * 30} cy={-132} rx={6} ry={16} fill="none" stroke="#e0d0a0" strokeOpacity={0.85 * key} strokeWidth={4} />}
          </g>
        )}
      </g>
    </g>
  );
};

// ---------- (old) dark lumps, kept for the flash shots where only the match lights the room ----------

const Lump: React.FC<{ x: number; y: number; s?: number; k: number; sitting?: boolean; rimSide?: -1 | 1 }> = ({ x, y, s = 1, k, sitting = true, rimSide = -1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {sitting ? (
      <path d="M -110 0 C -116 -80 -100 -150 -64 -190 C -50 -206 -44 -222 -42 -244 C -38 -292 38 -292 42 -244 C 44 -222 50 -206 64 -190 C 100 -150 116 -80 110 0 Z" fill="#040303" stroke={AMBER} strokeOpacity={0.35 * k} strokeWidth={3} strokeDasharray={rimSide < 0 ? '0 380 400' : '400 900'} />
    ) : (
      <path d="M -200 0 C -196 -54 -130 -90 -40 -94 C 50 -98 120 -84 150 -60 C 160 -100 206 -114 230 -84 C 246 -60 240 -22 226 0 Z" fill="#040303" stroke={AMBER} strokeOpacity={0.3 * k} strokeWidth={3} />
    )}
  </g>
);

// ---------- Shots ----------

const fl = (t: number, i: number, amt = 0.03) => noise2D(`br${i}`, t * 5 + i * 3.1, 0) * amt;

// The family sitting up before sleep: Dadi (left, by the lantern), Maa, Deepu, Munni, Chacha, Chachi.
export const SIT_X = [235, 440, 555, 655, 760, 865];
const SIT_S = [0.95, 1.0, 0.95, 0.62, 1.05, 0.9];
const BADKI_X = 930;
const KID_X = 915;

// Each shadow flickers a little in position with the flame (Badki's never does).
const jx = (t: number, i: number) => noise2D(`jx${i}`, t * 6, i) * 5;

// The family sitting up before sleep, in front of the wall, lit from the lantern on their left. Their shadows
// (SIT_X) fall behind them on the wall, further from the lantern, larger and taller.
type P = { id: string; x: number; y: number; s: number; pose: 'sit' | 'back' | 'lie' | 'dadi'; pal: RazaiPal; veil?: boolean; glint?: 'bangle' | 'nath' | 'both'; plait?: boolean; flip?: boolean; phase: number };
const SIT_PEOPLE: P[] = [
  { id: 'dadi', x: 225, y: 1840, s: 0.62, pose: 'dadi', pal: RAZAI.odhni, phase: 0 },
  { id: 'maa', x: 372, y: 1765, s: 0.66, pose: 'sit', pal: RAZAI.maroon, veil: true, glint: 'both', phase: 1.1 },
  { id: 'munni', x: 548, y: 1772, s: 0.5, pose: 'sit', pal: RAZAI.mustard, plait: true, phase: 2.3 },
  { id: 'chachi', x: 735, y: 1770, s: 0.64, pose: 'sit', pal: RAZAI.indigo, veil: true, glint: 'bangle', phase: 3.1 },
  { id: 'deepu', x: 470, y: 1918, s: 0.82, pose: 'sit', pal: RAZAI.rust, phase: 0.6 },
  { id: 'chacha', x: 640, y: 1908, s: 0.84, pose: 'sit', pal: RAZAI.maroon, phase: 1.7 },
];

// Hook / count: the wall with the six sitting shadows. glowAt = which shadow is being counted (index, 0..1
// strength); badki = the seventh, by the door (0..1 opacity); point = Dadi's finger (index) or -1.
export const SitWall: React.FC<{ t: number; id: string; z?: number; k?: number; glowAt?: number; glowAmt?: number; badki?: number; point?: number; dark?: number }> = ({
  t, id, z = 1, k = 1, glowAt = -1, glowAmt = 0, badki = 0, point = -1, dark = 0,
}) => {
  const lit = k * (0.92 + 0.08 * noise2D(`${id}lt`, t * 6, 0));
  const fx = point >= 0 ? [...SIT_X, BADKI_X][Math.max(0, Math.min(6, point))] : 0;
  return (
    <g transform={`translate(540 1100) scale(${z}) translate(-540 -1100)`}>
      <Room t={t} id={id} light={{ x: LANTERN.x, y: LANTERN.y, k: lit }} wall={
        <g>
          <DadiShade x={SIT_X[0] + jx(t, 0)} s={SIT_S[0]} stretch={1.12} breathe={fl(t, 0)} glow={glowAt === 0 ? glowAmt : 0} />
          {SIT_X.slice(1).map((x, i) => <BustShade key={i} x={x + jx(t, i + 1)} s={SIT_S[i + 1]} stretch={1.15} breathe={fl(t, i + 1)} glow={glowAt === i + 1 ? glowAmt : 0} />)}
          {badki > 0 && <g opacity={badki}><BadkiShade x={BADKI_X} s={0.9} /></g>}
        </g>
      } front={
        <g>
          <Lantern x={LANTERN.x} y={LANTERN.y} s={0.62} t={t} id={`${id}L`} lit={lit} glow={0.55} />
          {SIT_PEOPLE.map((p) => (
            <Person key={p.id} id={`${id}${p.id}`} x={p.x} y={p.y} s={p.s} t={t} k={lit} lx={LANTERN.x} ly={LANTERN.y} pose={p.pose} pal={p.pal} veil={p.veil} glint={p.glint} plait={p.plait} phase={p.phase} />
          ))}
          {point >= 0 && (() => {
            // Dadi's arm from her shoulder, the hand lit by the lantern, one finger up at the wall.
            const bx = 262, by = 1640, tx = fx, ty = 1440;
            const ang = Math.atan2(ty - by, tx - bx), ux = Math.cos(ang), uy = Math.sin(ang);
            const wx = tx - ux * 60, wy = ty - uy * 60;
            return (
              <g>
                <path d={`M ${bx} ${by} L ${wx} ${wy}`} stroke="#2a1810" strokeWidth={26} strokeLinecap="round" />
                <path d={`M ${bx - uy * 12} ${by + ux * 12} L ${wx - uy * 12} ${wy + ux * 12}`} stroke={AMBER} strokeOpacity={0.55 * lit} strokeWidth={4} />
                <ellipse cx={wx} cy={wy} rx={22} ry={16} transform={`rotate(${(ang * 180) / Math.PI} ${wx} ${wy})`} fill="#3a2214" />
                <path d={`M ${wx} ${wy} L ${tx} ${ty}`} stroke="#3a2214" strokeWidth={10} strokeLinecap="round" />
                <path d={`M ${wx} ${wy} L ${tx} ${ty}`} stroke={AMBER} strokeOpacity={0.45 * lit} strokeWidth={3} strokeLinecap="round" />
                <ellipse cx={bx + ux * 40} cy={by + uy * 40} rx={8} ry={20} transform={`rotate(${(ang * 180) / Math.PI} ${bx + ux * 40} ${by + uy * 40})`} fill="none" stroke="#d8c8a0" strokeOpacity={0.8 * lit} strokeWidth={4} />
              </g>
            );
          })()}
        </g>
      } />
      {dark > 0 && <rect width={1080} height={1920} fill="#000" opacity={dark} />}
    </g>
  );
};

// The family asleep: lit people in front (Dadi sitting up in profile by the lantern, Deepu awake with his
// back to us, the others under their razais at different depths); their shadows behind on the wall.
const NIGHT_LX = 210, NIGHT_LY = 1330;
const NIGHT_PEOPLE: P[] = [
  { id: 'maa', x: 360, y: 1612, s: 0.52, pose: 'lie', pal: RAZAI.maroon, phase: 0.3 },
  { id: 'chacha', x: 650, y: 1622, s: 0.5, pose: 'lie', pal: RAZAI.rust, phase: 2.0 },
  { id: 'munni', x: 548, y: 1684, s: 0.4, pose: 'lie', pal: RAZAI.mustard, flip: true, phase: 1.1 },
  { id: 'chachi', x: 770, y: 1736, s: 0.48, pose: 'lie', pal: RAZAI.indigo, flip: true, phase: 2.7 },
  { id: 'dadi', x: 268, y: 1726, s: 0.6, pose: 'dadi', pal: RAZAI.odhni, phase: 0 },
  { id: 'deepu', x: 480, y: 1935, s: 0.88, pose: 'back', pal: RAZAI.indigo, phase: 0.6 },
];
// Exported for the shots that light the same sleeping room from elsewhere (a match).
export const NightPeople: React.FC<{ t: number; id: string; k: number; lx: number; ly: number; droop?: number }> = ({ t, id, k, lx, ly, droop = 0 }) => (
  <g>
    {NIGHT_PEOPLE.map((p) => (
      <Person key={p.id} id={`${id}${p.id}`} x={p.x} y={p.y} s={p.s} t={t} k={k} lx={lx} ly={ly} pose={p.pose} pal={p.pal} flip={p.flip} phase={p.phase} droop={p.id === 'dadi' ? droop : 0} />
    ))}
  </g>
);

// lit = lantern 0..1; droop = Dadi nodding off; badkiArm 0..1 = the arm over the light; badki = opacity.
// munniGone: Munni's razai has no shadow on the wall; kid = Munni's real shadow by the door (opacity), press 0..1.
export const NightWall: React.FC<{
  t: number; id: string; lit: number; z?: number; cx?: number; cy?: number; droop?: number; badki?: number; badkiArm?: number;
  munniGone?: boolean; kid?: number; press?: number; glowAt?: number; glowAmt?: number; fx?: number; fy?: number; empty?: number; badkiX?: number; badkiTilt?: number;
}> = ({ t, id, lit, z = 1, cx = 540, cy = 1100, fx = 540, fy = 1100, empty = 0, droop = 0, badki = 0, badkiArm = 0, munniGone = false, kid = 0, press = 0, glowAt = -1, glowAmt = 0, badkiX = BADKI_X, badkiTilt = 0 }) => {
  const k = lit * (0.9 + 0.1 * noise2D(`${id}lt`, t * 7, 0));
  const g = (i: number) => (glowAt === i ? glowAmt : 0);
  return (
    <g transform={`translate(${cx} ${cy}) scale(${z}) translate(${-fx} ${-fy})`}>
      <Room t={t} id={id} light={{ x: NIGHT_LX, y: NIGHT_LY, k }} wall={
        <g>
          <DadiShade x={288 + jx(t, 0)} s={0.98} stretch={1.1} breathe={fl(t, 0, 0.02)} droop={droop} glow={g(0)} />
          <LyingShade x={431 + jx(t, 1)} s={0.78} stretch={1.25} breathe={fl(t, 1, 0.03)} glow={g(1)} />
          <BustShade x={561 + jx(t, 2)} s={0.92} stretch={1.12} breathe={fl(t, 2)} glow={g(2)} />
          {!munniGone && <LyingShade x={665 + jx(t, 3)} s={0.52} stretch={1.25} breathe={fl(t, 3, 0.03)} flip glow={g(3)} />}
          {empty > 0 && <ellipse cx={665} cy={BASE - 70} rx={150} ry={90} fill={AMBER} opacity={0.2 * empty} />}
          <LyingShade x={769 + jx(t, 4)} s={0.72} stretch={1.25} breathe={fl(t, 4, 0.03)} glow={g(4)} />
          <LyingShade x={863 + jx(t, 5)} s={0.62} stretch={1.25} breathe={fl(t, 5, 0.03)} flip glow={g(5)} />
          {kid > 0 && <g opacity={kid}>{g(6) > 0 && <ellipse cx={KID_X} cy={BASE - 220} rx={120} ry={240} fill={AMBER} opacity={0.22 * g(6)} />}<KidShade x={KID_X} s={0.92} press={press} t={t} /></g>}
          {badki > 0 && <g opacity={badki}><BadkiShade x={badkiX} s={0.9} arm={badkiArm} reach={195} reachY={BASE - 470} tilt={badkiTilt} /></g>}
        </g>
      } front={
        <g>
          {/* Angithi in the near foreground (right), two embers. */}
          <ellipse cx={860} cy={1890} rx={90} ry={26} fill="#0c0806" />
          {[[840, 1882], [882, 1886]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="#ff6a2a" opacity={0.55 + 0.25 * noise2D(`em${i}`, t * 2, i)} />)}
          <Lantern x={NIGHT_LX} y={NIGHT_LY} s={0.55} t={t} id={`${id}L`} lit={k} glow={0.5} />
          <NightPeople t={t} id={id} k={k} lx={NIGHT_LX} ly={NIGHT_LY} droop={droop} />
        </g>
      } />
    </g>
  );
};

// Total dark: only the angithi's two embers, like eyes.
export const Embers: React.FC<{ t: number; amt?: number }> = ({ t, amt = 1 }) => (
  <g>
    <rect width={1080} height={1920} fill="#010101" />
    {[[505, 1520], [575, 1526]].map(([x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={26} fill="#ff4a1a" opacity={0.08 * amt} />
        <circle cx={x} cy={y} r={7} fill="#ff6a2a" opacity={(0.5 + 0.3 * noise2D(`dk${i}`, t * 1.6, i)) * amt} />
      </g>
    ))}
  </g>
);

// A match pinched between Deepu's thumb and finger, rim-lit by its own flame. flame 0..1. Origin = flame.
export const MatchHand: React.FC<{ x: number; y: number; flame: number; t: number }> = ({ x, y, flame, t }) => {
  const f = flame * (0.8 + 0.2 * noise2D('mt', t * 14, 0));
  const id = `mh${Math.round(x)}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={AMBER} stopOpacity={0.35} />
          <stop offset="100%" stopColor={AMBER} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={0} cy={0} r={260} fill={`url(#${id})`} opacity={f} />
      <path d="M 0 22 C -10 6 -8 -16 0 -34 C 8 -16 10 6 0 22 Z" fill="#ffc96a" opacity={f} />
      <path d="M 0 20 C -4 12 -3 0 0 -10 C 3 0 4 12 0 20 Z" fill="#fff4d6" opacity={f} />
      <rect x={-3} y={20} width={6} height={96} fill="#7a5a38" />
      <circle cx={0} cy={20} r={6} fill="#2a120a" />
      {/* A pinch: thumb from the lower left, index finger from the lower right, meeting at the stick; the hand below. */}
      <path d="M -150 330 C -120 250 -60 170 -14 118" stroke="#050303" strokeWidth={46} strokeLinecap="round" fill="none" />
      <path d="M 150 300 C 120 220 70 150 14 112" stroke="#050303" strokeWidth={40} strokeLinecap="round" fill="none" />
      <path d="M -168 316 C -136 240 -76 162 -30 112" stroke={AMBER} strokeOpacity={0.45 * f} strokeWidth={2.5} fill="none" />
      <path d="M 170 288 C 136 210 84 144 30 106" stroke={AMBER} strokeOpacity={0.45 * f} strokeWidth={2.5} fill="none" />
      <ellipse cx={0} cy={420} rx={190} ry={140} fill="#050303" />
    </g>
  );
};

// One match flash: the room lit for a second from the match, the shadows wrong.
// kind 1: all of them crowded toward the door, too tall. kind 2: everything in place except Munni's,
// which is dragging along the wall toward the door (drag 0..1).
export const MatchFlash: React.FC<{ t: number; id: string; flame: number; kind: 1 | 2; drag?: number }> = ({ t, id, flame, kind, drag = 0 }) => {
  const k = flame * 0.55;
  const crowd = [560, 640, 705, 770, 830, 890];
  return (
    <g>
      <Room t={t} id={id} light={{ x: 540, y: 1520, k }} warm="#7a5230" wall={
        kind === 1 ? (
          <g>{crowd.map((x, i) => <BustShade key={i} x={x} s={1.25 + (i % 3) * 0.12} breathe={0} />)}</g>
        ) : (
          <g>
            <DadiShade x={250} s={0.98} droop={1} />
            <LyingShade x={445} s={0.78} />
            <BustShade x={575} s={0.92} />
            <LyingShade x={760} s={0.72} />
            <LyingShade x={850} s={0.62} flip />
            <KidShade x={665 + drag * (KID_X - 665)} s={0.85} lean={0.7} press={0} />
          </g>
        )
      } front={<g><NightPeople t={t} id={id} k={flame * 0.6} lx={540} ly={1560} droop={1} /><MatchHand x={540} y={1560} flame={flame} t={t} /></g>} />
    </g>
  );
};

// Close: Dadi's old hand gripping Deepu's wrist, in the lantern's light from below left.
export const WristGrip: React.FC<{ t: number; p: number; squeeze: number }> = ({ t, p, squeeze }) => {
  const k = 0.9 + 0.1 * noise2D('wg', t * 6, 0);
  return (
    <g transform={`translate(540 980) scale(${1 + p * 0.06}) translate(-540 -980)`}>
      <rect width={1080} height={1920} fill="#060405" />
      <ellipse cx={200} cy={1400} rx={760} ry={620} fill="#5a3a20" opacity={0.55 * k} />
      <ellipse cx={560} cy={900} rx={420} ry={360} fill="#6a4426" opacity={0.5 * k} />
      {/* Deepu's forearm across the frame. */}
      <path d="M -40 1080 C 260 1030 600 1000 1120 960" stroke="#0a0706" strokeWidth={150} strokeLinecap="round" fill="none" />
      <path d="M -40 1150 C 260 1100 600 1070 1120 1030" stroke={AMBER} strokeOpacity={0.35 * k} strokeWidth={4} fill="none" />
      {/* Dadi's bony hand, from above, fingers wrapped round. */}
      <g transform={`translate(560 ${960 - squeeze * 8})`}>
        <path d="M -60 -560 C -70 -400 -80 -260 -96 -120 L 96 -110 C 86 -260 80 -400 70 -560 Z" fill="#070505" />
        <path d="M -110 -130 C -140 -40 -130 70 -96 120 L 110 128 C 140 60 136 -40 108 -120 Z" fill="#070505" />
        {[-80, -30, 20, 70].map((fx, i) => (
          <path key={i} d={`M ${fx} 100 C ${fx - 4} 130 ${fx + 6} 150 ${fx + 22} 152`} stroke="#070505" strokeWidth={36 - i * 2} strokeLinecap="round" fill="none" />
        ))}
        {/* Knuckle rims and a silver kada. */}
        {[-82, -32, 18, 68].map((fx, i) => <path key={`k${i}`} d={`M ${fx - 14} 96 q 14 -16 28 0`} stroke={AMBER} strokeOpacity={0.45 * k} strokeWidth={3} fill="none" />)}
        <path d="M -104 -150 Q 0 -120 102 -142" stroke="#a9a49a" strokeOpacity={0.7 * k} strokeWidth={14} fill="none" />
        <path d="M -60 -560 C -70 -400 -80 -260 -96 -120" stroke={AMBER} strokeOpacity={0.3 * k} strokeWidth={3} fill="none" />
      </g>
    </g>
  );
};

// The dhani at night: dunes, a few round huts far apart, each with a lantern burning in its doorway.
export const Dhani: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const huts: [number, number, number][] = [[200, 1080, 0.45], [430, 1040, 0.32], [760, 1100, 0.5], [960, 1050, 0.3], [600, 1260, 0.9]];
  return (
    <g transform={`translate(540 1150) scale(${1 + ease(p) * 0.08}) translate(-540 -1150)`}>
      <NightSky id="s7dh" moon={[820, 380]} t={t} hz={1020} />
      <path d="M 0 1060 C 220 980 420 1000 620 1050 C 800 1000 960 990 1080 1030 L 1080 1920 L 0 1920 Z" fill="#0c0f18" />
      <path d="M 0 1220 C 260 1140 520 1180 760 1230 C 900 1190 1000 1180 1080 1200 L 1080 1920 L 0 1920 Z" fill="#090b12" />
      {huts.map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M -150 0 L -150 -150 L 150 -150 L 150 0 Z" fill="#06070b" />
          <path d="M -190 -140 L 0 -330 L 190 -140 Z" fill="#05060a" />
          <rect x={-34} y={-110} width={68} height={110} fill="#1a1006" />
          <rect x={-34} y={-110} width={68} height={110} fill={AMBER} opacity={0.45 + 0.15 * noise2D(`hd${i}`, t * 4, 0)} />
          <circle cx={0} cy={-55} r={130} fill={AMBER} opacity={0.08} />
        </g>
      ))}
      <path d="M 0 1480 C 300 1400 640 1440 1080 1400 L 1080 1920 L 0 1920 Z" fill="#06070c" />
      <FogBank t={t * 2.2} y={1300} id="s7sand" opacity={0.28} spread={120} color="#6b5a44" speed={2.5} />
    </g>
  );
};

// Munni sitting up in the lantern light: a real girl (mustard razai slipping, plait, lit cheek, eye glints)
// with the lit wall behind her completely empty. Same props as before.
export const MunniSits: React.FC<{ t: number; rise: number; eyes: number; z?: number }> = ({ t, rise, eyes, z = 1 }) => {
  const k = 0.85 + 0.15 * noise2D('ms', t * 6, 0);
  return (
    <g transform={`translate(540 1250) scale(${z}) translate(-540 -1250)`}>
      <Room t={t} id="ms" light={{ x: 160, y: 1340, k }} wall={null} front={
        <g>
          <Lantern x={160} y={1360} s={0.6} t={t} id="msL" lit={k} glow={0.5} />
          <Person id="msm" x={560} y={1960} s={1.25} t={t} k={k} lx={160} ly={1360} pose="sit" pal={RAZAI.mustard} plait eyes={eyes} rise={rise} phase={2.3} />
        </g>
      } />
    </g>
  );
};

// JS2: in the match's light, a figure in an odhni crouched right in front of Deepu, a hand's length away. The
// odhni is lit from below by the match; where the face should be there is only a black hole. flame 0..1;
// z = how close (it can lurch in). Origin-free full-frame shot.
export const CrouchFigure: React.FC<{ t: number; flame: number; z?: number }> = ({ t, flame, z = 1 }) => {
  const f = flame * (0.85 + 0.15 * noise2D('cf', t * 14, 0));
  const hood = 'M 540 330 C 372 330 296 470 288 640 C 280 790 246 910 150 1050 C 82 1160 52 1380 30 1920 L 1050 1920 C 1028 1380 998 1160 930 1050 C 834 910 800 790 792 640 C 784 470 708 330 540 330 Z';
  return (
    <g>
      <rect width={1080} height={1920} fill="#020101" />
      <defs>
        <pattern id="cf-pt" width={40} height={40} patternUnits="userSpaceOnUse">
          <rect width={40} height={40} fill="#2c0d10" />
          <circle cx={20} cy={20} r={7} fill="none" stroke="#6a3a26" strokeWidth={2.6} opacity={0.6} />
          <circle cx={20} cy={20} r={2.4} fill="#6a3a26" opacity={0.6} />
        </pattern>
        <linearGradient id="cf-up" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={AMBER} stopOpacity={0.55 * f} />
          <stop offset="45%" stopColor={AMBER} stopOpacity={0.12 * f} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.88} />
        </linearGradient>
        <radialGradient id="cf-void" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" />
          <stop offset="80%" stopColor="#000" />
          <stop offset="100%" stopColor="#120606" />
        </radialGradient>
      </defs>
      <g transform={`translate(540 1100) scale(${z}) translate(-540 -1100)`}>
        <path d={hood} fill="url(#cf-pt)" />
        <path d={hood} fill="url(#cf-up)" />
        {/* The odhni's printed border round an empty face. */}
        <ellipse cx={540} cy={760} rx={168} ry={236} fill="none" stroke="#b8903a" strokeOpacity={0.35 + 0.4 * f} strokeWidth={16} />
        <ellipse cx={540} cy={760} rx={152} ry={220} fill="url(#cf-void)" />
        {/* Bony hands on the floor either side of the match, lit from below. */}
        {[-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${540 + sd * 250} 1560) scale(${sd} 1)`}>
            <path d="M 0 0 C 30 -40 90 -60 140 -40 L 150 10 C 100 0 40 20 10 40 Z" fill="#3a2c24" />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-10 - i * 4} ${-2 + i * 12} C ${-50 - i * 6} ${-6 + i * 14} ${-80 - i * 4} ${4 + i * 18} ${-96 - i * 2} ${16 + i * 20}`} stroke="#3a2c24" strokeWidth={14 - i} strokeLinecap="round" fill="none" />)}
            <path d="M 0 0 C 30 -40 90 -60 140 -40" stroke={AMBER} strokeOpacity={0.6 * f} strokeWidth={3} fill="none" />
          </g>
        ))}
      </g>
      <MatchHand x={540} y={1660} flame={flame} t={t} />
    </g>
  );
};

// Close on the door end of the wall: the small shadow pressing its palms against the plaster.
export const DoorKid: React.FC<{ t: number; press: number; z?: number }> = ({ t, press, z = 1.6 }) => (
  <NightWall t={t} id="dk" lit={1} z={z} cx={540} cy={1080} fx={740} fy={1040} munniGone kid={1} press={press} />
);

// Title / end-card ground: the wall almost dark, the lantern low.
export const DimWall: React.FC<{ t: number; k?: number; shadows?: boolean }> = ({ t, k = 0.22, shadows = true }) => (
  <Room t={t} id="dim" light={{ x: LANTERN.x, y: LANTERN.y, k }} wall={shadows ? (
    <g>
      <DadiShade x={SIT_X[0]} s={SIT_S[0]} />
      {SIT_X.slice(1).map((x, i) => <BustShade key={i} x={x} s={SIT_S[i + 1]} />)}
    </g>
  ) : null} front={<Lantern x={LANTERN.x} y={LANTERN.y} s={0.62} t={t} id="dimL" lit={k * 2.5} glow={0.3} />} />
);

// =====================================================================================================
// v7 kit (Part 1 v7 FINAL). HUMANS and SHADOWS must never look alike.
//  Humans: lantern-side amber edge (cheek/jaw, hands, cloth folds), coloured block-print razais, Dadi's
//  printed odhni border, bangle glints, breathing; faces half in shadow, never flat black.
//  Shadows: only on the wall, near-black, soft edges (Room blurs them), larger than their owner and
//  stretched upward (the lantern is low), in line with their owner, trembling with the flame.
//  Badki: the only shadow with nobody in front of her; her edges never move.
// All humans are drawn lit from the LEFT; flip mirrors them for light from the right.
// =====================================================================================================

const SKIN = { dark: '#2a170d', mid: '#5a341e', lit: '#d8925a', hi: '#ffe4b0' };
const HAIR = '#160d08';
const INK = '#120805';
export const RAZAI7: Record<'maroon' | 'indigo' | 'mustard' | 'rust' | 'odhni' | 'kambal', RazaiPal> = {
  ...RAZAI,
  kambal: { base: '#3c3428', print: '#7a6c54', edge: '#9a8460' },
};
const nz = (key: string, t: number, i = 0) => noise2D(key, t, i);

// Block print pattern + the lantern-side shading gradient for one person.
const Cloth: React.FC<{ id: string; pal: RazaiPal; k: number }> = ({ id, pal, k }) => (
  <defs>
    <pattern id={`p7-${id}`} width={30} height={30} patternUnits="userSpaceOnUse">
      <rect width={30} height={30} fill={pal.base} />
      {[[15, 9], [21, 15], [15, 21], [9, 15]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={2.6} fill={pal.print} opacity={0.7} />)}
      <circle cx={15} cy={15} r={2} fill={pal.edge} opacity={0.8} />
      {[[0, 0], [30, 0], [0, 30], [30, 30]].map(([cx, cy], i) => <circle key={`c${i}`} cx={cx} cy={cy} r={2.2} fill={pal.print} opacity={0.5} />)}
    </pattern>
    <linearGradient id={`g7-${id}`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor={AMBER} stopOpacity={0.42 * k} />
      <stop offset="30%" stopColor={AMBER} stopOpacity={0.1 * k} />
      <stop offset="70%" stopColor="#000" stopOpacity={0.22} />
      <stop offset="100%" stopColor="#000" stopOpacity={0.5} />
    </linearGradient>
    <linearGradient id={`v7-${id}`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="55%" stopColor="#000" stopOpacity={0} />
      <stop offset="100%" stopColor="#000" stopOpacity={0.45} />
    </linearGradient>
  </defs>
);

// A face looking at us, lit from the left: warm lit cheek/jaw, darker right side, eye catch-lights.
const Face7: React.FC<{ id: string; k: number; eyes?: number; rx?: number; ry?: number }> = ({ id, k, eyes = 1, rx = 37, ry = 45 }) => (
  <g>
    <path d="M -14 -224 L 14 -224 L 16 -204 L -16 -204 Z" fill={SKIN.dark} />
    <defs><clipPath id={`fc7-${id}`}><ellipse cx={0} cy={-262} rx={rx} ry={ry} /></clipPath></defs>
    <ellipse cx={0} cy={-262} rx={rx} ry={ry} fill={SKIN.mid} />
    <g clipPath={`url(#fc7-${id})`}>
      <ellipse cx={-rx * 0.8} cy={-256} rx={rx * 0.85} ry={ry * 1.2} fill={SKIN.lit} opacity={0.8 * k} />
      <ellipse cx={rx * 0.9} cy={-258} rx={rx * 0.7} ry={ry * 1.2} fill="#0c0604" opacity={0.42} />
      <ellipse cx={-4} cy={-222} rx={22} ry={8} fill={SKIN.lit} opacity={0.3 * k} />
    </g>
    <path d="M -24 -280 L -6 -279 M 7 -279 L 24 -280" stroke={INK} strokeWidth={3.5} strokeLinecap="round" opacity={0.75} />
    {[-14, 14].map((ex, i) => <ellipse key={i} cx={ex} cy={-267} rx={8} ry={4.6} fill="#1c0e07" opacity={0.9} />)}
    <circle cx={-16} cy={-268} r={2.6 + 1.6 * Math.max(0, eyes - 1)} fill={SKIN.hi} opacity={Math.min(1, 0.95 * k * eyes + 0.15 * eyes)} />
    <circle cx={12} cy={-268} r={1.7 + 1.6 * Math.max(0, eyes - 1)} fill={SKIN.hi} opacity={Math.min(1, 0.4 * k * eyes)} />
    <path d="M -1 -262 C 2 -254 5 -248 2 -243" stroke="#1c0e07" strokeWidth={3} fill="none" />
    <circle cx={-3} cy={-245} r={2.6} fill={SKIN.lit} opacity={0.8 * k} />
    <path d="M -9 -231 Q 0 -228 9 -231" stroke="#1c0e07" strokeWidth={2.4} fill="none" opacity={0.7} />
  </g>
);

const WRAP7 = 'M -120 0 C -126 -70 -116 -140 -88 -180 C -74 -198 -52 -210 -30 -214 L 30 -214 C 52 -210 74 -198 88 -180 C 116 -140 126 -70 120 0 Z';
const WRAP7_RIM = 'M -120 0 C -126 -70 -116 -140 -88 -180 C -74 -198 -52 -210 -30 -214';
const VEIL7 = 'M -70 -196 C -80 -266 -60 -336 0 -340 C 60 -336 80 -266 70 -196 C 52 -204 40 -210 30 -218 L 30 -258 A 31 41 0 1 0 -30 -258 L -30 -218 C -40 -210 -52 -204 -70 -196 Z';
const VEIL7_EDGE = 'M -30 -218 L -30 -258 A 31 41 0 1 1 30 -258 L 30 -218';

export type Look7 = 'bare' | 'veil' | 'pagdi' | 'kid';

// One person sitting up, wrapped in a razai, facing us. Origin = where they sit on the floor; ~340 tall at s = 1.
export const Sitter7: React.FC<{
  id: string; x: number; y: number; s?: number; t: number; k: number; look: Look7; pal: RazaiPal;
  phase?: number; flip?: boolean; eyes?: number; bangles?: boolean; nath?: boolean; rise?: number; lean?: number; handOut?: boolean;
}> = ({ id, x, y, s = 1, t, k, look, pal, phase = 0, flip = false, eyes = 1, bangles = false, nath = false, rise = 1, lean = 0, handOut = false }) => {
  const kk = clamp01(k);
  const br = Math.sin(t * 1.5 + phase);
  const r = clamp01(rise);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${lean} 0 0)`}>
      <Cloth id={id} pal={pal} k={kk} />
      <g transform={`translate(0 ${(1 - r) * 120})`}>
        <g transform={`scale(1 ${1 + 0.014 * br})`}>
          <path d={WRAP7} fill={`url(#p7-${id})`} />
          <path d={WRAP7} fill={`url(#g7-${id})`} />
          <path d={WRAP7} fill={`url(#v7-${id})`} />
          {/* The razai's printed border where it folds over, and a couple of creases. */}
          <path d="M -78 -196 C -40 -150 10 -80 64 -6" stroke={pal.edge} strokeWidth={15} fill="none" opacity={0.85} />
          <path d="M -78 -196 C -40 -150 10 -80 64 -6" stroke={pal.print} strokeWidth={4} strokeDasharray="2 9" fill="none" opacity={0.9} />
          <path d="M -94 -120 C -80 -80 -86 -36 -92 0 M 84 -130 C 72 -86 78 -40 82 0" stroke="#000" strokeOpacity={0.3} strokeWidth={5} fill="none" />
          <path d={WRAP7_RIM} stroke={AMBER} strokeOpacity={0.85 * kk} strokeWidth={4} fill="none" />
          {/* A hand holding the razai closed at the chest, lantern-side knuckles lit; bangles. */}
          {!handOut && <g>
            <ellipse cx={-16} cy={-158} rx={22} ry={15} fill={SKIN.mid} />
            {[-32, -22, -12, -2].map((fx, i) => <circle key={i} cx={fx} cy={-170} r={6.5} fill={SKIN.mid} />)}
            <ellipse cx={-28} cy={-163} rx={11} ry={12} fill={SKIN.lit} opacity={0.75 * kk} />
            {[-32, -22].map((fx, i) => <circle key={`h${i}`} cx={fx - 1} cy={-172} r={2.2} fill={SKIN.hi} opacity={0.5 * kk} />)}
            {bangles && [0, 7].map((d, i) => <ellipse key={`b${i}`} cx={2 + d} cy={-150} rx={5} ry={14} fill="none" stroke={i ? '#b8202a' : '#d9b45a'} strokeWidth={3.2} opacity={0.45 + 0.5 * kk} />)}
            {bangles && <circle cx={0} cy={-158} r={2.4} fill="#fff4c8" opacity={0.9 * kk} />}
          </g>}
        </g>
        <g transform={`translate(0 ${-3 * br})`}>
          {look === 'veil' ? (
            <g>
              <Face7 id={id} k={kk} eyes={eyes} rx={33} ry={42} />
              <path d={VEIL7} fill={`url(#p7-${id})`} />
              <path d={VEIL7} fill={`url(#g7-${id})`} />
              <path d={VEIL7_EDGE} stroke={pal.edge} strokeWidth={8} fill="none" opacity={0.9} />
              <path d={VEIL7_EDGE} stroke="#f0d070" strokeWidth={2.5} strokeDasharray="2 7" fill="none" opacity={0.5 + 0.4 * kk} />
              <path d="M -70 -196 C -80 -266 -60 -336 0 -340" stroke={AMBER} strokeOpacity={0.8 * kk} strokeWidth={4} fill="none" />
            </g>
          ) : (
            <g>
              <Face7 id={id} k={kk} eyes={eyes} />
              <ellipse cx={-38} cy={-258} rx={6} ry={11} fill={SKIN.lit} opacity={0.7 * kk} />
              <path d="M -40 -266 C -43 -300 -22 -314 0 -314 C 22 -314 43 -300 40 -266 C 32 -292 -32 -292 -40 -266 Z" fill={HAIR} />
              <path d="M -41 -270 C -42 -294 -26 -310 -6 -313" stroke={AMBER} strokeOpacity={0.6 * kk} strokeWidth={3} fill="none" />
              {look === 'pagdi' && <g>
                <path d="M -48 -274 C -56 -306 -38 -336 -4 -340 C 34 -344 58 -320 54 -290 C 54 -280 50 -274 44 -272 C 22 -284 -26 -288 -48 -274 Z" fill="#7c2a10" />
                <path d="M -48 -274 C -56 -306 -38 -336 -4 -340 C 34 -344 58 -320 54 -290 Z" fill={`url(#g7-${id})`} />
                <path d="M -46 -290 C -20 -300 24 -302 52 -296 M -42 -308 C -14 -320 22 -322 48 -314 M -30 -326 C -6 -334 20 -334 38 -330" stroke="#3a1206" strokeWidth={3} fill="none" />
                <path d="M 30 -334 C 44 -360 62 -364 70 -352 C 58 -346 50 -338 46 -328 Z" fill="#9a3a14" />
                <path d="M -50 -276 C -58 -306 -40 -336 -6 -340" stroke={AMBER} strokeOpacity={0.75 * kk} strokeWidth={3.5} fill="none" />
                <path d="M -24 -240 Q -11 -250 0 -239 Q 11 -250 24 -240" stroke={INK} strokeWidth={5.5} strokeLinecap="round" fill="none" />
              </g>}
              {look === 'kid' && <g>
                <path d="M 0 -313 L 0 -296" stroke="#3a2a20" strokeWidth={2} />
                <path d="M -32 -244 C -46 -214 -50 -184 -44 -150" stroke={HAIR} strokeWidth={14} strokeLinecap="round" fill="none" />
                <path d="M -32 -244 C -46 -214 -50 -184 -44 -150" stroke={AMBER} strokeOpacity={0.5 * kk} strokeWidth={2} strokeDasharray="6 8" fill="none" />
                <circle cx={-44} cy={-146} r={7} fill="#a4161a" />
                <circle cx={0} cy={-286} r={3} fill="#a4161a" opacity={0.85} />
              </g>}
            </g>
          )}
          {nath && <circle cx={-8} cy={-246} r={5} fill="none" stroke="#f0d070" strokeWidth={2} opacity={0.4 + 0.55 * kk} />}
        </g>
      </g>
    </g>
  );
};

// Dhapu Dadi seated, three-quarter toward the lantern (left), odhni with a printed gold border over her head,
// face in profile lit warm on the front, hands in her lap with lac bangles. Origin = floor; ~470 tall at s = 1.
// droop 0..1 = nodding off (slumps forward).
export const Dadi7: React.FC<{ id: string; x: number; y: number; s?: number; t: number; k: number; droop?: number; flip?: boolean; hands?: boolean }> = ({
  id, x, y, s = 1, t, k, droop = 0, flip = false, hands = true,
}) => {
  const kk = clamp01(k), pal = RAZAI.odhni;
  const br = Math.sin(t * 1.4);
  const hood = 'M -66 -428 C -46 -458 -6 -470 32 -462 C 74 -452 100 -414 112 -362 C 124 -302 142 -230 150 -150 C 156 -90 158 -40 156 0 L -150 0 C -156 -70 -146 -150 -120 -222 C -104 -264 -88 -292 -76 -308 L -40 -316 L -40 -404 Z';
  const face = 'M -62 -422 C -78 -412 -84 -394 -84 -380 L -100 -354 L -88 -348 C -90 -340 -88 -334 -84 -330 C -88 -324 -86 -316 -78 -312 C -66 -306 -50 -308 -40 -318 C -34 -342 -34 -382 -40 -406 C -46 -418 -54 -424 -62 -422 Z';
  const border = 'M -72 -432 C -52 -426 -40 -410 -38 -390 C -36 -360 -36 -334 -42 -314 C -54 -302 -68 -300 -82 -306 C -100 -260 -112 -200 -116 -120';
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Cloth id={id} pal={pal} k={kk} />
      <defs>
        <linearGradient id={`df7-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={mixHex(SKIN.mid, SKIN.lit, 0.25 + 0.75 * kk)} />
          <stop offset="60%" stopColor={mixHex(SKIN.mid, SKIN.lit, 0.4 * kk)} />
          <stop offset="100%" stopColor={SKIN.dark} />
        </linearGradient>
      </defs>
      <g transform={`rotate(${-droop * 11} 60 -60) scale(1 ${1 + 0.012 * br})`}>
        <path d={hood} fill={`url(#p7-${id})`} />
        <path d={hood} fill={`url(#g7-${id})`} />
        <path d={hood} fill={`url(#v7-${id})`} />
        <path d="M -150 0 C -156 -70 -146 -150 -120 -222 C -104 -264 -88 -292 -76 -308" stroke={AMBER} strokeOpacity={0.8 * kk} strokeWidth={4.5} fill="none" />
        <path d="M 60 -440 C 90 -380 104 -300 112 -200 M 20 -300 C 40 -220 50 -140 52 -40" stroke="#000" strokeOpacity={0.3} strokeWidth={6} fill="none" />
        <path d={face} fill={`url(#df7-${id})`} />
        <path d="M -84 -380 L -100 -354 L -88 -348" stroke={SKIN.hi} strokeOpacity={0.45 * kk} strokeWidth={2.5} fill="none" />
        <path d="M -82 -386 Q -74 -390 -66 -385" stroke={INK} strokeWidth={3} fill="none" />
        <ellipse cx={-74} cy={-378} rx={6} ry={3.4 * (1 - droop * 0.7)} fill="#1c0e07" />
        <circle cx={-76} cy={-378} r={1.8} fill={SKIN.hi} opacity={0.85 * kk * (1 - droop)} />
        <path d="M -66 -364 q 8 4 16 0 M -70 -342 q 8 6 18 2 M -60 -396 q 6 -3 12 0" stroke="#3a1e10" strokeWidth={1.8} fill="none" opacity={0.75} />
        <circle cx={-92} cy={-347} r={6} fill="none" stroke="#f0d070" strokeWidth={2.2} opacity={0.4 + 0.6 * kk} />
        {/* The odhni's printed gold border framing her face and running down the front. */}
        <path d={border} stroke={pal.edge} strokeWidth={11} fill="none" />
        <path d={border} stroke="#3e1619" strokeWidth={3} strokeDasharray="3 8" fill="none" />
        {hands && <g>
          <ellipse cx={-62} cy={-150} rx={34} ry={20} fill={SKIN.mid} />
          {[-92, -82, -72, -62].map((fx, i) => <circle key={i} cx={fx} cy={-138 + i * 2} r={7} fill={SKIN.mid} />)}
          <ellipse cx={-80} cy={-156} rx={16} ry={12} fill={SKIN.lit} opacity={0.75 * kk} />
          {[0, 8, 16, 24].map((d, i) => <ellipse key={`b${i}`} cx={-30 + d} cy={-152} rx={5} ry={17} fill="none" stroke={['#b8202a', '#d9b45a', '#b8202a', '#d9b45a'][i]} strokeWidth={3.4} opacity={0.5 + 0.45 * kk} />)}
          <circle cx={-30} cy={-160} r={2.6} fill="#fff4c8" opacity={0.9 * kk} />
        </g>}
      </g>
    </g>
  );
};

// Someone asleep under a razai: a long patterned hump, the head on a pillow at +x (or -x with flip), a lit
// cheek edge.
export const Lie7: React.FC<{ id: string; x: number; y: number; s?: number; t: number; k: number; pal: RazaiPal; phase?: number; flip?: boolean }> = ({
  id, x, y, s = 1, t, k, pal, phase = 0, flip = false,
}) => {
  const kk = clamp01(k);
  const breath = 1 + 0.024 * Math.sin(t * 1.4 + phase);
  const hump = 'M -232 0 C -228 -52 -162 -90 -60 -96 C 40 -102 132 -90 170 -64 L 176 0 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Cloth id={id} pal={pal} k={kk} />
      <ellipse cx={214} cy={-22} rx={60} ry={26} fill="#4a4030" />
      <ellipse cx={214} cy={-30} rx={58} ry={18} fill={AMBER} opacity={0.2 * kk} />
      <ellipse cx={200} cy={-56} rx={38} ry={33} fill={HAIR} />
      <path d="M 172 -40 C 178 -24 196 -18 214 -24" stroke={SKIN.lit} strokeOpacity={0.7 * kk} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M 168 -62 C 176 -86 210 -90 232 -72" stroke={AMBER} strokeOpacity={0.55 * kk} strokeWidth={3} fill="none" />
      <g transform={`scale(1 ${breath})`}>
        <path d={hump} fill={`url(#p7-${id})`} />
        <path d={hump} fill={`url(#g7-${id})`} />
        <path d={hump} fill={`url(#v7-${id})`} />
        <path d="M -150 -70 C -90 -40 -30 -46 40 -80 M -60 -94 C -40 -60 0 -30 70 -20" stroke="#000" strokeOpacity={0.3} strokeWidth={6} fill="none" />
        <path d="M -232 0 C -228 -52 -162 -90 -60 -96 C 40 -102 132 -90 170 -64" stroke={AMBER} strokeOpacity={0.7 * kk} strokeWidth={4} fill="none" />
        <path d="M 150 -70 L 170 0" stroke={pal.edge} strokeOpacity={0.75} strokeWidth={10} />
      </g>
    </g>
  );
};

// ---------- v7 shadows (drawn in SH inside Room's blurred wall layer) ----------

const SHADE7: Record<'bare' | 'veil' | 'pagdi' | 'kid', string> = {
  bare: 'M -80 0 C -86 -80 -80 -150 -54 -186 C -42 -200 -28 -206 -18 -210 C -28 -222 -34 -240 -34 -258 C -34 -292 -18 -306 0 -306 C 18 -306 34 -292 34 -258 C 34 -240 28 -222 18 -210 C 28 -206 42 -200 54 -186 C 80 -150 86 -80 80 0 Z',
  veil: 'M -82 0 C -86 -90 -78 -170 -56 -220 C -46 -262 -32 -302 0 -306 C 32 -302 46 -262 56 -220 C 78 -170 86 -90 82 0 Z',
  pagdi: 'M -82 0 C -88 -80 -82 -150 -56 -186 C -44 -200 -30 -206 -20 -210 C -30 -222 -36 -240 -36 -256 C -42 -262 -46 -276 -42 -292 C -36 -316 -14 -326 6 -326 C 30 -326 46 -312 46 -290 C 52 -300 60 -318 58 -334 C 70 -318 68 -296 54 -280 C 48 -272 42 -266 36 -262 C 34 -240 28 -222 20 -210 C 30 -206 44 -200 56 -186 C 82 -150 88 -80 82 0 Z',
  kid: 'M -56 0 C -60 -60 -54 -110 -36 -132 C -28 -142 -20 -146 -14 -148 C -22 -158 -26 -172 -26 -186 C -26 -210 -14 -222 0 -222 C 14 -222 26 -210 26 -186 C 26 -172 22 -158 14 -148 C 20 -146 28 -142 36 -132 C 54 -110 60 -60 56 0 Z',
};
const DADI_SH = 'M -170 0 C -185 -120 -160 -250 -115 -330 C -95 -380 -62 -425 -18 -445 C 14 -472 62 -470 88 -440 C 106 -416 112 -388 102 -362 L 114 -342 L 101 -332 C 99 -316 94 -302 80 -292 C 122 -262 152 -202 162 -150 C 174 -100 178 -40 172 0 Z';
const LIE_SH = 'M -150 0 C -146 -40 -100 -70 -36 -74 C 30 -78 86 -66 108 -48 C 116 -80 152 -92 172 -66 C 184 -46 178 -16 170 0 Z';

export type ShadeKind7 = 'bare' | 'veil' | 'pagdi' | 'kid' | 'dadi' | 'lie';
// One shadow on the wall. s = size, sy = upward stretch; i = noise seed so each trembles on its own with the
// flame (flick 0..1); glow = being counted; skew = sheared (shadows in the wrong place).
export const Shade7: React.FC<{ kind: ShadeKind7; x: number; s?: number; sy?: number; t?: number; i?: number; flick?: number; glow?: number; skew?: number; flip?: boolean; droop?: number; base?: number }> = ({
  kind, x, s = 1, sy = 1.9, t = 0, i = 0, flick = 1, glow = 0, skew = 0, flip = false, droop = 0, base = BASE,
}) => {
  const dx = nz(`s7x${i}`, t * 6) * 4 * flick;
  const st = 1 + nz(`s7y${i}`, t * 5) * 0.035 * flick;
  const tall = kind === 'lie' ? 1.3 : sy;
  const hy = kind === 'lie' ? -50 : kind === 'kid' ? -170 : kind === 'dadi' ? -230 : -220;
  return (
    <g transform={`translate(${x + dx} ${base}) skewX(${skew}) scale(${(flip ? -1 : 1) * s * 1.18} ${s * tall * st})`}>
      {glow > 0 && <ellipse cx={0} cy={hy} rx={kind === 'lie' ? 170 : 140} ry={kind === 'lie' ? 100 : 200} fill="url(#glow7)" opacity={0.55 * glow} />}
      {kind === 'dadi' ? (
        <g transform={`scale(-0.6 0.6) rotate(${droop * 12} 60 -300)`}><path d={DADI_SH} fill={SH} /></g>
      ) : kind === 'lie' ? (
        <path d={LIE_SH} fill={SH} transform="scale(0.62 0.62)" />
      ) : (
        <g>
          <path d={SHADE7[kind]} fill={SH} />
          {kind === 'kid' && <path d="M -20 -176 C -36 -160 -42 -140 -44 -112" stroke={SH} strokeWidth={10} strokeLinecap="round" fill="none" />}
        </g>
      )}
    </g>
  );
};

// Badki: a young woman standing in profile facing left (toward the light), odhni over her head, a long plait
// hanging OUTSIDE the odhni down her back to a parandi tassel, a ghagra. She never trembles. ~690 tall at s = 1.
// arm 0..1 = her arm stretching (far too long) to (ax, ay) in wall coords, palm open; bend 0..1 = bent over at
// the waist to the left (her head coming down beside someone's ear), the plait then hanging straight down.
export const Badki7: React.FC<{ x: number; s?: number; arm?: number; ax?: number; ay?: number; bend?: number; base?: number }> = ({
  x, s = 1, arm = 0, ax = 240, ay = 1150, bend = 0, base = BASE,
}) => {
  const lower = 'M -96 0 C -84 -110 -66 -230 -50 -330 L 46 -330 C 66 -230 86 -110 104 0 Z';
  const upper = 'M -50 -330 C -54 -372 -52 -430 -46 -486 C -48 -506 -52 -524 -50 -540 C -60 -552 -66 -566 -62 -580 L -74 -598 L -62 -604 C -64 -626 -54 -650 -30 -664 C -6 -680 30 -678 46 -656 C 58 -640 60 -616 54 -596 C 58 -566 56 -536 50 -510 C 54 -460 50 -400 46 -330 Z';
  const th = (-bend * 65 * Math.PI) / 180, c = Math.cos(th), sn = Math.sin(th);
  const rot = (px: number, py: number): [number, number] => { const vy = py + 330; return [px * c - vy * sn, px * sn + vy * c - 330]; };
  const [rx, ry] = rot(46, -612);
  const hang = bend > 0.5;
  const plait = hang
    ? `M ${rx - 10} ${ry} C ${rx - 12} ${ry + 60} ${rx - 6} ${ry + 150} ${rx - 4} ${ry + 270} L ${rx + 12} ${ry + 270} C ${rx + 12} ${ry + 150} ${rx + 10} ${ry + 60} ${rx + 10} ${ry} Z`
    : `M ${rx - 4} ${ry - 8} C ${rx + 24} ${ry + 20} ${rx + 44} ${ry + 82} ${rx + 44} ${ry + 172} C ${rx + 44} ${ry + 222} ${rx + 44} ${ry + 262} ${rx + 46} ${ry + 294} L ${rx + 28} ${ry + 294} C ${rx + 28} ${ry + 262} ${rx + 26} ${ry + 220} ${rx + 24} ${ry + 172} C ${rx + 22} ${ry + 92} ${rx + 10} ${ry + 32} ${rx - 12} ${ry + 8} Z`;
  const tx = hang ? rx + 4 : rx + 37, ty = ry + (hang ? 270 : 294);
  const [shx, shy] = rot(-30, -500);
  const SX = x + shx * s, SY = base + shy * s;
  const a = ease(clamp01(arm));
  const hx = SX + (ax - SX) * a, hy = SY + 260 * s * (1 - a) + (ay - SY) * a;
  const ex = (SX + hx) / 2 + 30 * a, ey = Math.min(SY, hy) - 70 * a * s + (1 - a) * 120 * s;
  return (
    <g>
      <g transform={`translate(${x} ${base}) scale(${s})`}>
        <path d={lower} fill={SH} />
        <g transform={`rotate(${-bend * 65} 0 -330)`}><path d={upper} fill={SH} /></g>
        <path d={plait} fill={SH} />
        <path d={`M ${tx - 12} ${ty} L ${tx + 12} ${ty} L ${tx + 8} ${ty + 34} L ${tx - 8} ${ty + 34} Z`} fill={SH} />
        {[-6, 0, 6].map((d, i) => <path key={i} d={`M ${tx + d} ${ty + 30} L ${tx + d * 1.6} ${ty + 58}`} stroke={SH} strokeWidth={4} />)}
      </g>
      {a > 0.01 && <g>
        <path d={`M ${SX} ${SY} L ${ex} ${ey}`} stroke={SH} strokeWidth={46 * s} strokeLinecap="round" />
        <path d={`M ${ex} ${ey} L ${hx} ${hy + 30 * s}`} stroke={SH} strokeWidth={36 * s} strokeLinecap="round" />
        <g transform={`translate(${hx} ${hy}) scale(${s * 1.2}) rotate(${-10 - a * 6})`}>
          <ellipse cx={0} cy={0} rx={44} ry={54} fill={SH} />
          {[-30, -11, 8, 27].map((fx, i) => <rect key={i} x={fx - 8.5} y={-112 + Math.abs(fx + 2) * 0.7} width={17} height={78} rx={8.5} fill={SH} />)}
          <rect x={34} y={-42} width={17} height={58} rx={8.5} fill={SH} transform="rotate(32 42 -14)" />
        </g>
      </g>}
    </g>
  );
};

// ---------- v7 shots ----------

// The family sitting up before sleep (hook / count / loop seam). Lantern on the floor in the lower-left corner.
export const L7 = { x: 96, y: 1590 };
type Seat7 = { id: string; x: number; y: number; s: number; look: Look7 | 'dadi'; pal: RazaiPal; shade: ShadeKind7; ss: number; sy: number; bangles?: boolean; nath?: boolean; phase: number };
export const SIT7: Seat7[] = [
  { id: 'dadi', x: 196, y: 1452, s: 0.47, look: 'dadi', pal: RAZAI.odhni, shade: 'dadi', ss: 0.82, sy: 1.55, phase: 0 },
  { id: 'maa', x: 322, y: 1446, s: 0.6, look: 'veil', pal: RAZAI.indigo, shade: 'veil', ss: 0.66, sy: 1.9, bangles: true, nath: true, phase: 1.1 },
  { id: 'deepu', x: 440, y: 1452, s: 0.62, look: 'bare', pal: RAZAI.rust, shade: 'bare', ss: 0.68, sy: 1.9, phase: 0.6 },
  { id: 'munni', x: 545, y: 1458, s: 0.46, look: 'kid', pal: RAZAI.mustard, shade: 'kid', ss: 0.62, sy: 1.9, phase: 2.3 },
  { id: 'chacha', x: 655, y: 1448, s: 0.63, look: 'pagdi', pal: RAZAI7.kambal, shade: 'pagdi', ss: 0.68, sy: 1.85, phase: 1.7 },
  { id: 'chachi', x: 772, y: 1452, s: 0.6, look: 'veil', pal: RAZAI.maroon, shade: 'veil', ss: 0.66, sy: 1.9, bangles: true, phase: 3.1 },
];
export const SIT7_SHX = SIT7.map((p) => p.x + (p.x - L7.x) * 0.07);
export const BADKI7_X = 930;

// k = lantern; glowAt/glowAmt = the shadow being counted (0..5, 6 = Badki); badki = opacity of the seventh;
// point = Dadi's finger aimed at shadow index (-1 none); scoot 0..1 = Munni edging over to Deepu.
export const Wall7: React.FC<{ t: number; id: string; k?: number; z?: number; fx?: number; fy?: number; glowAt?: number; glowAmt?: number; badki?: number; point?: number; scoot?: number; dark?: number }> = ({
  t, id, k = 1, z = 1, fx = 540, fy = 1100, glowAt = -1, glowAmt = 0, badki = 0, point = -1, scoot = 0, dark = 0,
}) => {
  const lit = k * (0.92 + 0.08 * nz(`${id}lt`, t * 6));
  const g = (i: number) => (glowAt === i ? glowAmt : 0);
  const mx = -28 * ease(clamp01(scoot));
  const tgt = point >= 0 ? (point === 6 ? [BADKI7_X, 820] : [SIT7_SHX[point], point === 3 ? 1110 : 1000]) : null;
  return (
    <g transform={`translate(540 1100) scale(${z}) translate(${-fx} ${-fy})`}>
      <Room t={t} id={id} light={{ x: L7.x, y: L7.y, k: lit }} wall={
        <g>
          {SIT7.map((p, i) => <Shade7 key={p.id} kind={p.shade} x={SIT7_SHX[i] + (i === 3 ? mx * 1.05 : 0)} s={p.ss} sy={p.sy} t={t} i={i} glow={g(i)} />)}
        </g>
      } still={badki > 0 ? <g opacity={badki}>{g(6) > 0 && <ellipse cx={BADKI7_X} cy={960} rx={190} ry={380} fill="url(#glow7)" opacity={0.45 * g(6)} />}<Badki7 x={BADKI7_X} s={0.95} /></g> : null} front={
        <g>
          {SIT7.map((p) => p.look === 'dadi'
            ? <Dadi7 key={p.id} id={`${id}${p.id}`} x={p.x} y={p.y} s={p.s} t={t} k={lit} hands={point < 0} />
            : <Sitter7 key={p.id} id={`${id}${p.id}`} x={p.x + (p.id === 'munni' ? mx : 0)} y={p.y} s={p.s} t={t} k={lit * (1 - (p.x - 200) / 2200)} look={p.look} pal={p.pal} bangles={p.bangles} nath={p.nath} phase={p.phase} lean={p.id === 'munni' ? -9 * ease(clamp01(scoot)) : 0} />)}
          {tgt && (() => {
            // Dadi's arm raised, a bony finger counting the shadows on the wall; lit on the lantern side.
            const sx = 186, sy = 1330, ang = Math.atan2(tgt[1] - sy, tgt[0] - sx), ux = Math.cos(ang), uy = Math.sin(ang);
            const wx = sx + ux * 120, wy = sy + uy * 120, fx2 = wx + ux * 46, fy2 = wy + uy * 46, deg = (ang * 180) / Math.PI;
            return (
              <g>
                <path d={`M ${sx - uy * 17} ${sy + ux * 17} L ${wx - uy * 10} ${wy + ux * 10} L ${wx + uy * 10} ${wy - ux * 10} L ${sx + uy * 17} ${sy - ux * 17} Z`} fill={`url(#p7-${id}dadi)`} />
                <path d={`M ${sx - uy * 17} ${sy + ux * 17} L ${wx - uy * 10} ${wy + ux * 10}`} stroke={AMBER} strokeOpacity={0.7 * lit} strokeWidth={3} />
                <path d={`M ${wx - ux * 8 - uy * 11} ${wy - uy * 8 + ux * 11} L ${wx - ux * 8 + uy * 11} ${wy - uy * 8 - ux * 11}`} stroke={RAZAI.odhni.edge} strokeWidth={7} />
                <ellipse cx={wx} cy={wy} rx={20} ry={14} transform={`rotate(${deg} ${wx} ${wy})`} fill={SKIN.mid} />
                <ellipse cx={wx - uy * 5} cy={wy + ux * 5} rx={12} ry={8} transform={`rotate(${deg} ${wx} ${wy})`} fill={SKIN.lit} opacity={0.75 * lit} />
                <path d={`M ${wx} ${wy} L ${fx2} ${fy2}`} stroke={SKIN.mid} strokeWidth={9} strokeLinecap="round" />
                <path d={`M ${wx} ${wy} L ${fx2} ${fy2}`} stroke={SKIN.lit} strokeOpacity={0.6 * lit} strokeWidth={3} strokeLinecap="round" />
                {[0, 9].map((d, i) => <ellipse key={i} cx={sx + ux * (96 + d)} cy={sy + uy * (96 + d)} rx={7} ry={18} transform={`rotate(${deg} ${sx + ux * (96 + d)} ${sy + uy * (96 + d)})`} fill="none" stroke={i ? '#d9b45a' : '#b8202a'} strokeWidth={3.5} opacity={0.6 + 0.4 * lit} />)}
              </g>
            );
          })()}
          <Lantern x={L7.x} y={L7.y} s={0.62} t={t} id={`${id}L`} lit={lit} glow={0.55} />
        </g>
      } />
      {dark > 0 && <rect x={-2000} y={-2000} width={5000} height={6000} fill="#000" opacity={dark} />}
    </g>
  );
};

// The family asleep (night). The lantern is in Dadi's lap (low, left), so her shadow towers. Deepu sits up
// awake holding Munni's hand; the others lie under their razais.
export const LN7 = { x: 238, y: 1404 };
const NSH = { dadi: 160, maa: 362, deepu: 497, munni: 606, chacha: 724, chachi: 832 };
export const NIGHT7_SHX = [NSH.dadi, NSH.maa, NSH.deepu, NSH.munni, NSH.chacha, NSH.chachi];
export const DOOR7_X = 945;

export const NightWall7: React.FC<{
  t: number; id: string; lit: number; z?: number; fx?: number; fy?: number; droop?: number;
  badki?: number; badkiX?: number; badkiArm?: number; badkiBend?: number; munniGone?: boolean; kid?: number; kidCower?: number;
  glowAt?: number; glowAmt?: number; empty?: number; hold?: boolean; lampOverride?: number;
}> = ({ t, id, lit, z = 1, fx = 540, fy = 1100, droop = 0, badki = 0, badkiX = DOOR7_X, badkiArm = 0, badkiBend = 0, munniGone = false, kid = 0, kidCower = 0, glowAt = -1, glowAmt = 0, empty = 0, hold = true, lampOverride }) => {
  const k = lit * (0.9 + 0.1 * nz(`${id}lt`, t * 7));
  const g = (i: number) => (glowAt === i ? glowAmt : 0);
  const cover = ease(clamp01(badkiArm));
  const tremble = kidCower > 0 ? nz('kt', t * 22) * 5 * kidCower : 0;
  return (
    <g transform={`translate(540 1100) scale(${z}) translate(${-fx} ${-fy})`}>
      <Room t={t} id={id} light={{ x: LN7.x, y: LN7.y, k }} wall={
        <g>
          {/* The flame's bright image on the wall above the lantern (Badki's palm goes over it). */}
          <ellipse cx={LN7.x + 6} cy={1140} rx={70} ry={110} fill="url(#glow7)" opacity={0.5 * k * (1 - 0.85 * cover)} />
          <Shade7 kind="dadi" x={NSH.dadi} s={0.98} sy={1.6} t={t} i={0} droop={droop} glow={g(0)} />
          <Shade7 kind="lie" x={NSH.maa} s={0.9} sy={2.4} t={t} i={1} glow={g(1)} />
          <Shade7 kind="bare" x={NSH.deepu} s={0.7} sy={1.95} t={t} i={2} glow={g(2)} />
          {!munniGone && <Shade7 kind="lie" x={NSH.munni} s={0.58} sy={2.5} t={t} i={3} flip glow={g(3)} />}
          {empty > 0 && <ellipse cx={NSH.munni} cy={BASE - 70} rx={150} ry={110} fill="url(#glow7)" opacity={0.3 * empty} />}
          <Shade7 kind="lie" x={NSH.chacha} s={0.85} sy={2.3} t={t} i={4} glow={g(4)} />
          <Shade7 kind="lie" x={NSH.chachi} s={0.78} sy={2.3} t={t} i={5} flip glow={g(5)} />
          {kid > 0 && <g opacity={kid}>
            {g(6) > 0 && <ellipse cx={DOOR7_X - 30} cy={BASE - 200} rx={150} ry={270} fill="url(#glow7)" opacity={0.5 * g(6)} />}
            <g transform={`translate(${tremble} 0) translate(${DOOR7_X - 30} ${BASE}) scale(1 ${1 - 0.18 * kidCower}) translate(${-(DOOR7_X - 30)} ${-BASE})`}>
              <KidShade x={DOOR7_X - 30} s={0.86} press={0.4 + 0.6 * kidCower} lean={-0.15 * kidCower} t={t} />
            </g>
          </g>}
        </g>
      } still={badki > 0 ? <g opacity={badki}><Badki7 x={badkiX} s={0.95} arm={badkiArm} ax={LN7.x + 6} ay={1160} bend={badkiBend} /></g> : null} front={
        <g>
          {/* Angithi in the near foreground (right), two embers. */}
          <ellipse cx={880} cy={1880} rx={96} ry={28} fill="#100a07" />
          {[[858, 1872], [900, 1876]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="#ff6a2a" opacity={0.55 + 0.25 * nz(`em${i}`, t * 2, i)} />)}
          <Lie7 id={`${id}maa`} x={345} y={1478} s={0.42} t={t} k={k * 0.9} pal={RAZAI.indigo} phase={0.3} />
          <Lie7 id={`${id}chacha`} x={716} y={1482} s={0.42} t={t} k={k * 0.7} pal={RAZAI7.kambal} phase={2.0} />
          <Lie7 id={`${id}chachi`} x={834} y={1502} s={0.4} t={t} k={k * 0.65} pal={RAZAI.maroon} flip phase={2.7} />
          <Lie7 id={`${id}munni`} x={600} y={1496} s={0.34} t={t} k={k * 0.8} pal={RAZAI.mustard} flip phase={1.1} />
          <Sitter7 id={`${id}deepu`} x={470} y={1478} s={0.62} t={t} k={k * 0.9} look="bare" pal={RAZAI.rust} phase={0.6} handOut={hold} />
          {hold && <g>
            {/* Deepu's hand down at his side, Munni's small hand in it. */}
            <path d="M 512 1366 C 532 1394 542 1420 546 1444" stroke={RAZAI.rust.base} strokeWidth={20} strokeLinecap="round" fill="none" />
            <path d="M 592 1462 C 576 1458 564 1454 556 1452" stroke={SKIN.mid} strokeWidth={9} strokeLinecap="round" />
            <ellipse cx={548} cy={1450} rx={15} ry={11} fill={SKIN.mid} />
            <ellipse cx={541} cy={1446} rx={8} ry={7} fill={SKIN.lit} opacity={0.75 * k} />
          </g>}
          <Dadi7 id={`${id}dadi`} x={172} y={1446} s={0.5} t={t} k={k} droop={droop} />
          <Lantern x={LN7.x} y={LN7.y} s={0.55} t={t} id={`${id}L`} lit={lampOverride ?? k} glow={0.5} />
        </g>
      } />
    </g>
  );
};

// Close: Dadi with the lantern in her lap, odhni border and bangles lit, her shadow huge on the wall behind.
export const DadiLamp7: React.FC<{ t: number; k?: number; droop?: number; z?: number; fy?: number }> = ({ t, k = 1, droop = 0, z = 1, fy = 1300 }) => {
  const lit = k * (0.9 + 0.1 * nz('dl', t * 6));
  return (
    <g transform={`translate(540 1100) scale(${z}) translate(-540 ${-fy})`}>
      <Room t={t} id="dl7" light={{ x: 470, y: 1660, k: lit }} door={false} dari={false} wall={
        <Shade7 kind="dadi" x={650} s={1.9} sy={1.45} t={t} i={9} droop={droop} />
      } front={
        <g>
          <Dadi7 id="dl7d" x={600} y={1860} s={1.3} t={t} k={lit} droop={droop} />
          <Lantern x={472} y={1700} s={0.82} t={t} id="dl7L" lit={lit} glow={0.6} />
        </g>
      } />
    </g>
  );
};

// Close: Dadi's old hand round Deepu's wrist, lit from the lantern below-left; their shadow big on the wall.
export const WristGrip7: React.FC<{ t: number; p: number; squeeze: number }> = ({ t, p, squeeze }) => {
  const k = 0.9 + 0.1 * nz('wg7', t * 6);
  const sq = clamp01(squeeze);
  const arm = 'M 1140 880 C 820 892 560 922 330 950 L 330 1080 C 560 1072 820 1054 1140 1034 Z';
  return (
    <g transform={`translate(540 980) scale(${1 + p * 0.06}) translate(-540 -980)`}>
      <defs>
        <radialGradient id="wg7w" cx={200} cy={1500} r={1400} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5e3e22" /><stop offset="45%" stopColor="#24160c" /><stop offset="100%" stopColor="#070504" />
        </radialGradient>
        <filter id="wg7b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14" /></filter>
        <linearGradient id="wg7s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={SKIN.dark} /><stop offset="60%" stopColor={SKIN.mid} /><stop offset="100%" stopColor={SKIN.lit} /></linearGradient>
        <linearGradient id="wg7h" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3a2014" /><stop offset="70%" stopColor="#6a3e24" /><stop offset="100%" stopColor="#c8865a" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#wg7w)" opacity={k} />
      {/* Their shadow on the wall: bigger, higher, soft, near-black. */}
      <g filter="url(#wg7b)" opacity={0.92}>
        <path d="M 1180 380 C 820 400 500 450 160 500 L 160 720 C 500 700 820 660 1180 630 Z" fill={SH} />
        <path d="M 380 -40 L 720 -40 L 700 470 L 420 500 Z" fill={SH} />
      </g>
      {/* Deepu's forearm (rust shawl at the elbow), his hand loose. */}
      <path d={arm} fill="url(#wg7s)" />
      <path d="M 330 1080 C 560 1072 820 1054 1140 1034" stroke={SKIN.lit} strokeOpacity={0.8 * k} strokeWidth={8} fill="none" />
      <path d="M 1140 870 C 1000 876 920 880 860 884 L 860 1046 C 920 1044 1000 1040 1140 1034 Z" fill={`url(#p7-wgr)`} />
      <Cloth id="wgr" pal={RAZAI.rust} k={k} />
      <path d="M 860 884 L 860 1046" stroke={RAZAI.rust.edge} strokeWidth={14} />
      <g transform="translate(330 1015)">
        <ellipse cx={-60} cy={0} rx={86} ry={58} fill={SKIN.mid} />
        {[-24, -6, 12, 30].map((dy, i) => <path key={i} d={`M -120 ${dy} C -170 ${dy + 6} -200 ${dy + 20} -214 ${dy + 38}`} stroke={SKIN.mid} strokeWidth={22} strokeLinecap="round" fill="none" />)}
        <path d="M -140 50 C -100 62 -40 62 10 50" stroke={SKIN.lit} strokeOpacity={0.7 * k} strokeWidth={7} fill="none" />
      </g>
      {/* Dadi's arm from above: maroon odhni sleeve, gold printed cuff, lac bangles; a bony, wrinkled hand. */}
      <g transform={`translate(0 ${sq * 8})`}>
        <path d="M 380 -40 L 680 -40 L 640 760 L 430 770 Z" fill={`url(#p7-wgo)`} />
        <Cloth id="wgo" pal={RAZAI.odhni} k={k} />
        <path d="M 380 -40 L 430 770" stroke={AMBER} strokeOpacity={0.5 * k} strokeWidth={5} />
        <path d="M 428 742 L 642 732" stroke={RAZAI.odhni.edge} strokeWidth={26} />
        <path d="M 428 742 L 642 732" stroke="#3e1619" strokeWidth={4} strokeDasharray="4 10" />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={535} cy={782 + i * 15} rx={92} ry={13} fill="none" stroke={i % 2 ? '#d9b45a' : '#b8202a'} strokeWidth={9} opacity={0.75 + 0.2 * k} />)}
        <path d="M 455 820 C 450 860 446 900 448 930 L 620 930 C 622 900 618 860 612 820 Z" fill="url(#wg7h)" />
        <path d="M 470 850 C 500 846 540 848 590 852 M 476 880 C 510 874 552 876 598 880" stroke="#2a160c" strokeWidth={2} fill="none" opacity={0.7} />
        <path d="M 560 832 C 556 860 560 892 566 922" stroke="#2a160c" strokeWidth={4} fill="none" opacity={0.5} />
        {[462, 506, 550, 594].map((fx, i) => (
          <g key={i}>
            <path d={`M ${fx} 930 C ${fx - 4} 980 ${fx + 2} 1030 ${fx + 12} ${1064 + (i === 0 || i === 3 ? -10 : 0)}`} stroke="url(#wg7h)" strokeWidth={34 - (i === 3 ? 6 : 0)} strokeLinecap="round" fill="none" />
            <path d={`M ${fx - 14} 960 q 14 -8 28 0 M ${fx - 12} 1010 q 13 -7 26 0`} stroke="#2a160c" strokeWidth={2.2} fill="none" opacity={0.8} />
            <ellipse cx={fx + 12} cy={1060 + (i === 0 || i === 3 ? -10 : 0)} rx={10} ry={7} fill="#e8c8a0" opacity={0.55 + 0.3 * sq} />
            <path d={`M ${fx - 16} 936 q 16 -12 32 0`} stroke={mixHex('#c8865a', '#f0d0a8', sq)} strokeOpacity={0.6 * k} strokeWidth={3} fill="none" />
          </g>
        ))}
        <path d="M 452 860 C 420 880 404 920 410 960" stroke="url(#wg7h)" strokeWidth={30} strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
};

// Close: holding hands, fingers laced. Deepu's hand (rust sleeve) from the left, Munni's small hand (mustard
// sleeve, black thread on her wrist) from the right. reach: her hand comes in; grip: his fingers close; slack:
// her fingers go loose and slide down; part: his hand pulls away. ember: lit only by the coals from below.
export const HandHold7: React.FC<{ t: number; reach?: number; grip?: number; slack?: number; part?: number; ember?: boolean; z?: number }> = ({
  t, reach = 1, grip = 1, slack = 0, part = 0, ember = false, z = 1,
}) => {
  const k = ember ? 0.4 + 0.1 * nz('hhE', t * 2) : 0.9 + 0.1 * nz('hh7', t * 6);
  const lit = ember ? '#ff7a3a' : SKIN.lit;
  const g = ease(clamp01(grip)), sl = ease(clamp01(slack)), pt = ease(clamp01(part)), rc = ease(clamp01(reach));
  const dX = 520 - pt * 300; // right edge of Deepu's palm
  const mX = 600 + (1 - rc) * 420 + pt * 40; // left edge of Munni's palm
  const DY = [1100, 1150, 1200, 1250], MY = [1126, 1176, 1226];
  const skinM = '#6e4026';
  const scene = (sh: boolean) => (
    <g>
      {/* Sleeves. */}
      <path d={`M -120 1560 C 60 1420 ${dX - 330} 1240 ${dX - 190} 1180`} stroke={sh ? SH : RAZAI.rust.base} strokeWidth={150} strokeLinecap="round" fill="none" />
      <path d={`M 1220 1500 C 1080 1380 ${mX + 260} 1220 ${mX + 150} 1180`} stroke={sh ? SH : RAZAI.mustard.base} strokeWidth={104} strokeLinecap="round" fill="none" />
      {/* Munni's palm and her small fingers (between his), sliding down when she goes slack. */}
      <path d={`M ${mX + 170} 1110 C ${mX + 120} 1096 ${mX + 40} 1098 ${mX} 1112 C ${mX - 10} 1170 ${mX - 6} 1220 ${mX} 1250 C ${mX + 50} 1262 ${mX + 120} 1260 ${mX + 170} 1246 Z`} fill={sh ? SH : skinM} />
      {MY.map((y, i) => <path key={`m${i}`} d={`M ${mX + 6} ${y} L ${mX - 112 + sl * 50} ${y + 8 + sl * (30 + i * 14)}`} stroke={sh ? SH : skinM} strokeWidth={26} strokeLinecap="round" />)}
      {!sh && MY.map((y, i) => <path key={`ml${i}`} d={`M ${mX + 6} ${y - 10} L ${mX - 112 + sl * 50} ${y - 2 + sl * (30 + i * 14)}`} stroke={lit} strokeOpacity={0.5 * k} strokeWidth={4} strokeLinecap="round" />)}
      {!sh && <path d={`M ${mX + 150} 1104 L ${mX + 156} 1252`} stroke="#050303" strokeWidth={9} />}
      {!sh && <path d={`M ${mX + 132} 1100 L ${mX + 136} 1256`} stroke="#c8a050" strokeOpacity={0.5 + 0.4 * k} strokeWidth={5} />}
      {/* Deepu's palm and his fingers laced over hers. */}
      <path d={`M ${dX - 200} 1090 C ${dX - 120} 1070 ${dX - 30} 1072 ${dX} 1086 C ${dX + 12} 1150 ${dX + 12} 1220 ${dX} 1276 C ${dX - 60} 1292 ${dX - 140} 1290 ${dX - 200} 1272 Z`} fill={sh ? SH : SKIN.mid} />
      {DY.map((y, i) => <path key={`d${i}`} d={`M ${dX - 10} ${y} L ${dX + 128 - g * 30} ${y + 4 + g * 14}`} stroke={sh ? SH : SKIN.mid} strokeWidth={34} strokeLinecap="round" />)}
      {!sh && DY.map((y, i) => <path key={`dl${i}`} d={`M ${dX - 10} ${y - 14} L ${dX + 128 - g * 30} ${y - 10 + g * 14}`} stroke={lit} strokeOpacity={0.65 * k} strokeWidth={5} strokeLinecap="round" />)}
      {!sh && DY.map((y, i) => <ellipse key={`dk${i}`} cx={dX + 6} cy={y - 6} rx={9} ry={6} fill={lit} opacity={0.35 * k} />)}
      <path d={`M ${dX - 150} 1086 C ${dX - 110} 1046 ${dX - 50} 1036 ${dX - 6} 1048`} stroke={sh ? SH : SKIN.mid} strokeWidth={36} strokeLinecap="round" fill="none" />
      {!sh && <path d={`M ${dX - 200} 1090 C ${dX - 120} 1070 ${dX - 30} 1072 ${dX} 1086`} stroke={lit} strokeOpacity={0.6 * k} strokeWidth={5} fill="none" />}
    </g>
  );
  return (
    <g transform={`translate(540 1170) scale(${z}) translate(-540 -1170)`}>
      <defs>
        <radialGradient id="hh7w" cx={ember ? 540 : 120} cy={ember ? 1700 : 1300} r={1300} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={ember ? '#3a1408' : '#7a5230'} /><stop offset="50%" stopColor={ember ? '#120604' : '#2a1a0c'} /><stop offset="100%" stopColor="#050303" />
        </radialGradient>
        <filter id="hh7b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      <rect x={-400} y={-400} width={1880} height={2720} fill="url(#hh7w)" opacity={k} />
      {/* Their shadow on the wall: bigger, higher, near-black, soft. */}
      {!ember && <g filter="url(#hh7b)" opacity={0.9} transform="translate(560 560) scale(1.6) translate(-560 -1170)">{scene(true)}</g>}
      <rect x={-400} y={1300} width={1880} height={1000} fill="url(#p7-hhr)" opacity={ember ? 0.3 : 0.6} />
      <Cloth id="hhr" pal={RAZAI.maroon} k={k} />
      <rect x={-400} y={1300} width={1880} height={1000} fill="#000" opacity={0.4} />
      {scene(false)}
      <Cloth id="hhs" pal={RAZAI.rust} k={k} />
      {ember && <rect x={-400} y={-400} width={1880} height={2720} fill="#000" opacity={0.2} />}
    </g>
  );
};

// Total dark: the angithi's two coals; on each step of the bare feet they dim, then flare. walk = x of the
// walker (null = none); halt = the feet standing still beside a sleeping shape at the edge of the glow.
export const Dark7: React.FC<{ t: number; e?: number; walk?: number | null; phase?: number; feet?: number; sleeper?: number }> = ({ t, e = 1, walk = null, phase = 0, feet = 1, sleeper = 0 }) => {
  const ee = clamp01(e);
  const foot = (fx: number, lift: number, key: number) => (
    <g key={key} transform={`translate(${fx} ${1668 - lift}) scale(1.7)`}>
      <defs>
        <linearGradient id={`sh7f${key}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stopColor="#0b0705" stopOpacity={1} /><stop offset="100%" stopColor="#0b0705" stopOpacity={0} /></linearGradient>
      </defs>
      <path d="M -26 -40 C -30 -140 -24 -240 -18 -330 L 22 -330 C 20 -240 22 -140 18 -46 Z" fill={`url(#sh7f${key})`} />
      <path d="M -40 0 C -48 -18 -42 -38 -28 -46 L -26 -60 C -14 -64 8 -62 18 -50 C 34 -30 62 -20 86 -12 C 98 -8 102 0 94 4 L -30 6 C -38 6 -40 4 -40 0 Z" fill="#0b0705" />
      <circle cx={-14} cy={-50} r={9} fill="#0b0705" />
      {[96, 86, 77, 69, 62].map((tx, i) => <ellipse key={i} cx={tx} cy={-3 + i * 0.5} rx={7 - i * 0.8} ry={6 - i * 0.6} fill="#0b0705" stroke="#ff7a3a" strokeOpacity={0.35 * ee} strokeWidth={1.2} />)}
      <path d="M -40 0 C -46 -20 -38 -40 -24 -48 C -10 -56 12 -52 22 -40 C 40 -22 70 -14 90 -8" stroke="#ff7a3a" strokeOpacity={0.55 * ee} strokeWidth={3} fill="none" />
      <path d="M -26 -40 C -30 -120 -26 -200 -22 -260" stroke="#ff7a3a" strokeOpacity={0.3 * ee} strokeWidth={2.5} fill="none" />
    </g>
  );
  return (
    <g>
      <rect width={1080} height={1920} fill="#010101" />
      <defs>
        <radialGradient id="dk7g"><stop offset="0%" stopColor="#ff5a1a" stopOpacity={0.5} /><stop offset="100%" stopColor="#ff5a1a" stopOpacity={0} /></radialGradient>
      </defs>
      <ellipse cx={540} cy={1560} rx={330} ry={200} fill="url(#dk7g)" opacity={0.55 * ee} />
      {sleeper > 0 && <g opacity={sleeper}>
        <path d="M 640 1700 C 660 1640 760 1612 880 1618 C 980 1622 1060 1650 1090 1700 Z" fill="#120a07" />
        <path d="M 640 1700 C 660 1640 760 1612 880 1618 C 960 1622 1040 1646 1080 1680" stroke="#ff7a3a" strokeOpacity={0.6 * ee} strokeWidth={4} fill="none" />
        <path d="M 700 1690 C 760 1660 840 1652 920 1662" stroke="#ff7a3a" strokeOpacity={0.25 * ee} strokeWidth={3} fill="none" />
      </g>}
      <ellipse cx={540} cy={1585} rx={120} ry={30} fill="#0e0806" />
      <path d="M 420 1585 C 430 1620 650 1620 660 1585" stroke="#ff6a2a" strokeOpacity={0.18 * ee} strokeWidth={4} fill="none" />
      {[[506, 1566], [572, 1572]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={30} fill="#ff4a1a" opacity={0.14 * ee} />
          <circle cx={x} cy={y} r={9} fill="#ff7a32" opacity={(0.55 + 0.3 * nz(`dk7${i}`, t * 1.6)) * ee} />
          <circle cx={x} cy={y} r={4} fill="#ffd08a" opacity={0.7 * ee} />
        </g>
      ))}
      {walk !== null && <g opacity={feet}>
        {foot(walk + 46 * Math.sin(phase), Math.max(0, Math.cos(phase)) * 22, 0)}
        {foot(walk - 46 * Math.sin(phase), Math.max(0, -Math.cos(phase)) * 22, 1)}
      </g>}
    </g>
  );
};

// A match pinched in Deepu's fingers, real skin lit by its own flame (never a black hand). Origin = flame.
export const MatchHand7: React.FC<{ x: number; y: number; flame: number; t: number; bend?: number; glowR?: number }> = ({ x, y, flame, t, bend = 0, glowR = 300 }) => {
  const f = flame * (0.82 + 0.18 * nz('mt7', t * 14));
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <radialGradient id={`mh7${Math.round(x)}`}><stop offset="0%" stopColor={AMBER} stopOpacity={0.4} /><stop offset="100%" stopColor={AMBER} stopOpacity={0} /></radialGradient>
      </defs>
      <circle cx={0} cy={0} r={glowR} fill={`url(#mh7${Math.round(x)})`} opacity={f} />
      <g transform={`skewX(${bend * 40})`}>
        <path d="M 0 22 C -10 6 -8 -16 0 -34 C 8 -16 10 6 0 22 Z" fill="#ffc96a" opacity={f} />
        <path d="M 0 20 C -4 12 -3 0 0 -10 C 3 0 4 12 0 20 Z" fill="#fff4d6" opacity={f} />
      </g>
      <rect x={-3} y={20} width={6} height={90} fill="#8a6a44" />
      <circle cx={0} cy={20} r={6} fill="#2a120a" />
      <path d="M -34 250 L -40 340 M 40 250 L 46 340" stroke={SKIN.mid} strokeWidth={34} />
      <ellipse cx={4} cy={186} rx={62} ry={74} fill={SKIN.mid} />
      <path d="M -40 160 C -34 136 -20 118 -8 108" stroke={SKIN.mid} strokeWidth={26} strokeLinecap="round" fill="none" />
      <path d="M 46 150 C 38 130 24 116 10 106" stroke={SKIN.mid} strokeWidth={22} strokeLinecap="round" fill="none" />
      <path d="M -54 166 C -48 136 -30 116 -16 104 M -58 190 C -54 150 -40 130 -30 124" stroke={SKIN.lit} strokeOpacity={0.85 * f} strokeWidth={5} fill="none" />
      <path d="M 54 160 C 48 136 32 118 18 104" stroke={SKIN.lit} strokeOpacity={0.7 * f} strokeWidth={5} fill="none" />
      {[150, 174, 198].map((y, i) => <path key={i} d={`M -46 ${y} q 20 -6 40 0`} stroke="#2a160c" strokeWidth={2} fill="none" opacity={0.6} />)}
    </g>
  );
};

// Match 1: the sleeping room lit for a second from Deepu's match; every shadow in the wrong place, leaning
// toward Munni's corner and too tall.
export const MatchFlash7: React.FC<{ t: number; flame: number }> = ({ t, flame }) => {
  const k = flame * 0.6, lx = 470, ly = 1600;
  const toward = NSH.munni;
  return (
    <Room t={t} id="mf7" light={{ x: lx, y: ly, k }} warm="#7a5230" wall={
      <g>
        {[NSH.dadi, NSH.maa, NSH.deepu, NSH.chacha, NSH.chachi].map((x, i) => (
          <Shade7 key={i} kind={i === 0 ? 'dadi' : i === 2 ? 'bare' : 'veil'} x={x + (toward - x) * 0.35} s={0.8} sy={2.4} t={t} i={i + 20} flick={2} skew={(toward - x) * 0.07} />
        ))}
      </g>
    } front={
      <g>
        <Lie7 id="mf7maa" x={345} y={1478} s={0.42} t={t} k={k} pal={RAZAI.indigo} />
        <Lie7 id="mf7cha" x={716} y={1482} s={0.42} t={t} k={k} pal={RAZAI7.kambal} />
        <Lie7 id="mf7chi" x={834} y={1502} s={0.4} t={t} k={k} pal={RAZAI.maroon} flip />
        <Lie7 id="mf7mun" x={600} y={1496} s={0.34} t={t} k={k} pal={RAZAI.mustard} flip />
        <Dadi7 id="mf7dadi" x={172} y={1446} s={0.5} t={t} k={k * 0.6} droop={1} />
        <MatchHand7 x={lx} y={ly} flame={flame} t={t} />
      </g>
    } />
  );
};

// JS2: side profile, Deepu's face lit by the second match. An odhni-shaped black swallows the back half of his
// lit face, a plait hanging in the frame; wrinkled fingers come up from below to an inch from his wrist; on the
// far wall a small shadow drags toward the door. creep 0..1 = the black sliding over; fingers 0..1; drag 0..1;
// blow 0..1 = the flame bending and dying.
export const Profile7: React.FC<{ t: number; flame: number; creep: number; fingers: number; drag: number; blow?: number }> = ({ t, flame, creep, fingers, drag, blow = 0 }) => {
  const f = flame * (0.85 + 0.15 * nz('pf7', t * 14));
  const cr = ease(clamp01(creep)), fg = ease(clamp01(fingers));
  const jit = (i: number) => nz(`pfj${i}`, t * 9) * 6;
  const face = 'M 500 650 C 470 680 455 740 452 790 C 450 805 446 812 440 826 L 416 872 C 414 880 422 886 444 886 C 442 896 438 904 444 912 C 440 920 442 930 450 938 C 448 954 452 968 470 984 C 500 1012 540 1030 580 1032 L 600 1120 L 760 1120 L 740 980 C 780 920 790 820 760 740 C 730 660 660 620 590 620 C 550 620 520 630 500 650 Z';
  return (
    <g>
      <defs>
        <linearGradient id="pf7s" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={mixHex(SKIN.mid, '#f0a868', f)} /><stop offset="45%" stopColor={mixHex(SKIN.dark, SKIN.lit, 0.55 * f)} /><stop offset="100%" stopColor={SKIN.dark} />
        </linearGradient>
        <radialGradient id="pf7g" cx={300} cy={990} r={900} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6a4020" /><stop offset="40%" stopColor="#1e120a" /><stop offset="100%" stopColor="#030202" />
        </radialGradient>
        <filter id="pf7b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter>
        <filter id="pf7w" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
        <linearGradient id="pf7h" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={mixHex('#5a3420', '#e0a070', f)} /><stop offset="100%" stopColor="#1a0e08" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#pf7g)" opacity={0.4 + 0.6 * f} />
      {/* Far wall: a small shadow, Munni's size, dragged along toward the door. */}
      <g filter="url(#pf7w)" opacity={0.85 * f}>
        <rect x={760} y={380} width={60} height={560} fill="#0a0605" opacity={0.6} />
        <g transform={`translate(${680 + drag * 150} 940) rotate(${-50 + drag * 6}) scale(0.5)`}><path d={SHADE7.kid} fill={SH} /><path d="M -60 -120 L -150 -60" stroke={SH} strokeWidth={22} strokeLinecap="round" /></g>
      </g>
      {/* Deepu: rust shawl, face in profile toward the match. */}
      <path d="M 520 1080 C 600 1060 760 1070 860 1140 C 980 1230 1040 1500 1080 1920 L 360 1920 C 380 1600 420 1300 520 1080 Z" fill="url(#p7-pfr)" />
      <Cloth id="pfr" pal={RAZAI.rust} k={f} />
      <path d="M 520 1080 C 600 1060 760 1070 860 1140 C 980 1230 1040 1500 1080 1920 L 360 1920 C 380 1600 420 1300 520 1080 Z" fill="url(#g7-pfr)" />
      <path d={face} fill="url(#pf7s)" />
      <path d="M 452 790 C 450 805 446 812 440 826 L 416 872 C 414 880 422 886 444 886 C 442 896 438 904 444 912 C 440 920 442 930 450 938 C 448 954 452 968 470 984" stroke="#ffd0a0" strokeOpacity={0.55 * f} strokeWidth={4} fill="none" />
      <path d="M 500 650 C 530 600 640 590 720 640 C 780 690 800 790 770 880 C 752 930 744 956 740 980 C 720 900 700 820 640 760 C 590 720 530 700 500 690 Z" fill={HAIR} />
      <path d="M 500 652 C 532 604 620 596 690 620" stroke={AMBER} strokeOpacity={0.55 * f} strokeWidth={4} fill="none" />
      <ellipse cx={650} cy={880} rx={26} ry={40} fill={SKIN.mid} />
      <path d="M 458 776 Q 476 770 496 778" stroke={INK} strokeWidth={5} fill="none" />
      <ellipse cx={476} cy={800} rx={11} ry={6} fill="#1c0e07" />
      <circle cx={471} cy={799} r={3.5} fill={SKIN.hi} opacity={f} />
      <path d="M 442 906 L 462 904" stroke="#3a1a0c" strokeWidth={3} />
      {/* The odhni-shaped black over the back half of his face, trembling at the edges; the plait hanging in. */}
      <g filter="url(#pf7b)" transform={`translate(${(1 - cr) * 420 + jit(1)} ${(1 - cr) * -120})`} opacity={0.95}>
        <path d={`M 600 380 C 560 470 540 560 548 650 C 556 720 530 790 520 860 C ${514 + jit(2)} 930 540 1000 600 1060 C 640 1100 700 1130 760 1150 L 1120 1180 L 1120 300 Z`} fill="#000" />
      </g>
      <g filter="url(#pf7w)" transform={`translate(${(1 - cr) * 420} 0) rotate(${nz('plt', t * 1.3) * 2} 540 200)`} opacity={0.96 * cr}>
        <path d={`M 534 180 C 524 420 ${520 + jit(3)} 700 ${526 + jit(5)} 1000 C 528 1100 530 1160 532 1210 L 562 1210 C 560 1160 558 1100 556 1000 C ${552 + jit(4)} 700 556 420 566 180 Z`} fill="#000" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => <ellipse key={i} cx={543 + (i % 2 ? 6 : -6)} cy={240 + i * 88} rx={24} ry={30} fill="#000" />)}
        <path d="M 524 1206 L 570 1206 L 578 1276 L 516 1276 Z" fill="#000" />
        {[-14, -4, 6, 16].map((d, i) => <path key={i} d={`M ${547 + d} 1272 L ${547 + d * 1.6} 1330`} stroke="#000" strokeWidth={5} />)}
      </g>
      {/* Wrinkled fingers rising from below, stopping an inch short of his wrist (never named). */}
      {/* His hand holding the match up in front of his face. */}
      <path d="M 520 1920 C 470 1700 340 1500 304 1330" stroke={RAZAI.rust.base} strokeWidth={96} strokeLinecap="round" fill="none" />
      <path d="M 470 1920 C 420 1700 300 1500 262 1340" stroke={AMBER} strokeOpacity={0.4 * f} strokeWidth={4} fill="none" />
      {/* Wrinkled fingers rising from below, stopping an inch short of his wrist (never named). */}
      {fg > 0.01 && <g transform={`translate(${-(1 - fg) * 60} ${(1 - fg) * 560})`}>
        <path d="M 60 1920 C 90 1700 120 1560 150 1480 L 250 1500 C 236 1600 226 1760 230 1920 Z" fill="url(#pf7h)" />
        {[0, 1, 2, 3].map((i) => {
          const bx = 150 + i * 28, tx = 196 + i * 20, ty = 1330 + Math.abs(i - 1.6) * 26;
          return (
            <g key={i}>
              <path d={`M ${bx} 1500 C ${bx + 6} 1450 ${tx - 10} ${ty + 70} ${tx} ${ty}`} stroke="url(#pf7h)" strokeWidth={24 - Math.abs(i - 1.5) * 2} strokeLinecap="round" fill="none" />
              <ellipse cx={(bx + tx) / 2 + 2} cy={(1500 + ty) / 2 + 10} rx={14} ry={10} fill="#7a4a2e" opacity={0.8} />
              <path d={`M ${(bx + tx) / 2 - 10} ${(1500 + ty) / 2 + 4} q 10 -5 20 0 M ${(bx + tx) / 2 - 9} ${(1500 + ty) / 2 + 16} q 9 -4 18 0`} stroke="#1a0c06" strokeWidth={2} fill="none" />
              <ellipse cx={tx} cy={ty + 6} rx={8} ry={11} fill="#e0c8a8" opacity={0.75 * f} />
            </g>
          );
        })}
      </g>}
      <MatchHand7 x={300} y={990} flame={f * (1 - blow)} t={t} bend={blow} glowR={420} />
    </g>
  );
};

// Munni sitting up in the lantern light, a real girl (mustard razai, plait, lit cheek), the lit wall behind
// her empty. eyes > 1 = the lantern catching in both eyes.
export const MunniRise7: React.FC<{ t: number; rise: number; eyes: number; z?: number }> = ({ t, rise, eyes, z = 1 }) => {
  const k = 0.85 + 0.15 * nz('mr7', t * 6);
  return (
    <g transform={`translate(540 1250) scale(${z}) translate(-540 -1250)`}>
      <Room t={t} id="mr7" light={{ x: 170, y: 1420, k }} wall={<Shade7 kind="bare" x={120} s={1.2} sy={1.8} t={t} i={31} />} front={
        <g>
          <Lantern x={180} y={1450} s={0.62} t={t} id="mr7L" lit={k} glow={0.5} />
          <Sitter7 id="mr7m" x={600} y={1840} s={1.95} t={t} k={k} look="kid" pal={RAZAI.mustard} eyes={eyes} rise={rise} phase={2.3} />
        </g>
      } />
    </g>
  );
};

// JS3 a: low on the floor, the lantern; empty Munni on all fours scuttling at it like a moth. p 0..1.
export const Crawl7: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const k = 0.9 + 0.1 * nz('cr7', t * 8);
  const q = clamp01(p), step = q + 0.05 * Math.sin(q * 40);
  const mx = 980 - step * 470, bob = Math.abs(Math.sin(q * 26)) * 16;
  return (
    <g>
      {/* Lore: the khaali body casts NO shadow (her shadow was taken). The wall behind the crawl stays empty. */}
      <Room t={t} id="cr7" light={{ x: 330, y: 1500, k }} dari={false} door={false} wall={null} front={
        <g transform={`translate(${mx} ${1730 - bob}) scale(1.35)`}>
          <Cloth id="cr7m" pal={RAZAI.mustard} k={k} />
          {/* Back legs: knees on the floor, feet up behind. */}
          <path d="M 110 -120 L 150 -10 L 230 -70" stroke={RAZAI.mustard.base} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M 70 -120 L 100 -6 L 180 -40" stroke={mixHex(RAZAI.mustard.base, '#000', 0.4)} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Arched back (mustard kurta), lantern rim on the front. */}
          <path d="M -120 -150 C -90 -250 60 -270 140 -160 C 150 -130 140 -100 120 -96 C 60 -130 -40 -130 -100 -110 Z" fill="url(#p7-cr7m)" />
          <path d="M -120 -150 C -90 -250 60 -270 140 -160 C 150 -130 140 -100 120 -96 C 60 -130 -40 -130 -100 -110 Z" fill="url(#g7-cr7m)" />
          <path d="M -120 -150 C -90 -250 60 -270 140 -160" stroke={AMBER} strokeOpacity={0.85 * k} strokeWidth={5} fill="none" />
          {/* Arms like insect legs: elbows up high, hands flat on the floor reaching for the light. */}
          {[[-110, -150, -190, -230, -250, 0], [-80, -140, -120, -250, -170, 0]].map(([x1, y1, x2, y2, x3, y3], i) => (
            <g key={i}>
              <path d={`M ${x1} ${y1} L ${x2 + Math.sin(q * 30 + i * 2) * 12} ${y2} L ${x3 + Math.sin(q * 30 + i * 2) * 24} ${y3}`} stroke={i ? mixHex(SKIN.mid, '#000', 0.35) : SKIN.mid} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none" />
              {!i && <path d={`M ${x1 - 8} ${y1 - 4} L ${x2 - 8 + Math.sin(q * 30) * 12} ${y2 - 4} L ${x3 - 8 + Math.sin(q * 30) * 24} ${y3 - 4}`} stroke={SKIN.lit} strokeOpacity={0.75 * k} strokeWidth={4} strokeLinecap="round" fill="none" />}
              <ellipse cx={x3 + Math.sin(q * 30 + i * 2) * 24 - 14} cy={y3 - 4} rx={22} ry={7} fill={SKIN.mid} />
            </g>
          ))}
          {/* Head hanging low, hair falling over the face to the floor: no face. The plait swings. */}
          <ellipse cx={-150} cy={-110} rx={46} ry={42} fill={HAIR} />
          {[-186, -172, -158, -144, -130, -118].map((hx, i) => <path key={i} d={`M ${hx} -100 C ${hx - 4} -60 ${hx + 2} -30 ${hx - 2} ${-6 + (i % 2) * 4}`} stroke={HAIR} strokeWidth={9} strokeLinecap="round" fill="none" />)}
          <path d="M -196 -120 C -200 -100 -198 -80 -192 -60" stroke={AMBER} strokeOpacity={0.6 * k} strokeWidth={3} fill="none" />
          <path d={`M -116 -126 C -80 -100 ${-70 + Math.sin(q * 26) * 20} -50 ${-84 + Math.sin(q * 26) * 30} -10`} stroke={HAIR} strokeWidth={13} strokeLinecap="round" fill="none" />
          <circle cx={-84 + Math.sin(q * 26) * 30} cy={-6} r={7} fill="#a4161a" />
        </g>
      } />
      <Lantern x={330} y={1560} s={1.05} t={t} id="cr7L" lit={k} glow={0.7} />
    </g>
  );
};

// JS3 b: the lantern glass filling the frame, two small palms slapped flat on it, the flame glowing through
// them (no face). slap 0..1 = the hands landing.
export const Palms7: React.FC<{ t: number; slap: number }> = ({ t, slap }) => {
  const k = 0.9 + 0.1 * nz('pm7', t * 10);
  const sl = clamp01(slap), sc = 1.35 - 0.35 * ease(sl);
  const palm = (sx: number, key: number) => (
    <g key={key} transform={`translate(${540 + sx * 120} 1000) scale(${sx * sc} ${sc}) rotate(${-12})`}>
      <path d="M -70 120 C -96 40 -92 -40 -60 -80 L 60 -80 C 92 -40 96 40 70 120 Z" fill="url(#pm7f)" />
      {[-48, -16, 16, 48].map((fx, i) => <rect key={i} x={fx - 14} y={-210 + Math.abs(fx) * 0.5} width={28} height={150} rx={14} fill="url(#pm7f)" />)}
      <rect x={70} y={-60} width={26} height={100} rx={13} fill="url(#pm7f)" transform="rotate(38 83 -10)" />
      <path d="M -50 0 C -20 20 20 20 50 0 M -40 50 C -10 60 20 60 40 50" stroke="#3a0c04" strokeWidth={3} fill="none" opacity={0.6} />
    </g>
  );
  return (
    <g>
      <defs>
        <radialGradient id="pm7g" cx={540} cy={1000} r={560} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e8b878" /><stop offset="30%" stopColor="#a8601e" /><stop offset="70%" stopColor="#3a1a08" /><stop offset="100%" stopColor="#070403" />
        </radialGradient>
        <radialGradient id="pm7f" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#4a1608" /><stop offset="70%" stopColor="#a03a14" /><stop offset="100%" stopColor="#ff8a40" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#050302" />
      <ellipse cx={540} cy={1000} rx={330} ry={560} fill="url(#pm7g)" opacity={k} />
      {[-1, 1].map((sd) => <path key={sd} d={`M ${540 + sd * 360} 380 V 1640`} stroke="#2a221a" strokeWidth={34} />)}
      <path d="M 540 1120 C 500 1060 510 960 540 880 C 570 960 580 1060 540 1120 Z" fill="#fff4d0" opacity={0.9 * k} />
      {sl > 0 && <g opacity={Math.min(1, sl * 3)}>{palm(-1, 0)}{palm(1, 1)}</g>}
    </g>
  );
};
