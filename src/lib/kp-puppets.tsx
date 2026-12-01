// Story 2 puppets: a Rajasthani kathputli, the upstairs room full of them, and Munia's face up close.
import React from 'react';
import { noise2D } from '@remotion/noise';

const GOLD = '#d8b04a';
export type PuppetEyes = 'stare' | 'down' | 'glow';

// One kathputli. Local origin = centre of the wooden head. No legs: the skirt is the body.
// kind m = turban + moustache, f = odhni + nath. Strings run up to `stringTop` (local y).
export const Kathputli: React.FC<{
  x: number; y: number; s?: number; kind?: 'm' | 'f'; c1: string; c2: string; c3: string;
  eyes?: PuppetEyes; sway?: number; headTilt?: number; stringTop?: number; scratched?: boolean; opacity?: number; face?: string;
  look?: [number, number]; // pupil offset
}> = ({ x, y, s = 1, kind = 'm', c1, c2, c3, eyes = 'stare', sway = 0, headTilt = 0, stringTop = -900, scratched = false, opacity = 1, face = '#e9c98e', look = [0, 0] }) => {
  const py = (eyes === 'down' ? 4 : 0) + look[1];
  const glow = eyes === 'glow';
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) scale(${s}) rotate(${sway} 0 ${stringTop})`}>
      <g stroke="#d9cfb6" strokeWidth={1.4 / s + 0.6} opacity={0.45}>
        <line x1={0} y1={-46} x2={0} y2={stringTop} />
        <line x1={-42} y1={150} x2={-60} y2={stringTop} />
        <line x1={42} y1={150} x2={60} y2={stringTop} />
      </g>
      {/* Skirt (body) with gold bands and pleats. */}
      <path d="M -26 100 C -40 150 -70 210 -78 262 Q 0 284 78 262 C 70 210 40 150 26 100 Z" fill={c1} />
      <path d="M -72 240 Q 0 262 72 240" stroke={GOLD} strokeWidth={6} fill="none" />
      <path d="M -60 205 Q 0 222 60 205" stroke={GOLD} strokeWidth={3} fill="none" opacity={0.8} />
      {[-40, -14, 14, 40].map((px) => <line key={px} x1={px * 0.4} y1={110} x2={px} y2={258} stroke="#000" strokeWidth={2} opacity={0.25} />)}
      {Array.from({ length: 9 }).map((_, i) => <line key={`f${i}`} x1={-70 + i * 17.5} y1={266} x2={-70 + i * 17.5} y2={280} stroke={GOLD} strokeWidth={3} />)}
      {/* Top + arms. */}
      <path d="M -30 44 L 30 44 L 26 104 L -26 104 Z" fill={c2} />
      {[-18, 0, 18].map((d) => <circle key={d} cx={d} cy={74} r={3} fill={GOLD} />)}
      <path d="M -28 50 Q -50 100 -42 150" stroke={c2} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M 28 50 Q 50 100 42 150" stroke={c2} strokeWidth={14} fill="none" strokeLinecap="round" />
      <ellipse cx={-42} cy={156} rx={8} ry={11} fill={face} />
      <ellipse cx={42} cy={156} rx={8} ry={11} fill={face} />
      <g transform={`rotate(${headTilt} 0 40)`}>
        <rect x={-8} y={30} width={16} height={18} fill={face} />
        {kind === 'f' && <path d="M -46 -10 C -50 -60 -20 -66 0 -66 C 20 -66 50 -60 46 -10 L 52 70 L -52 70 Z" fill={c3} />}
        <ellipse cx={0} cy={0} rx={30} ry={40} fill={face} />
        {scratched && (
          <g stroke="#7a4a26" strokeWidth={2.2} opacity={0.9}>
            <line x1={-24} y1={-26} x2={6} y2={20} /><line x1={-18} y1={-30} x2={12} y2={16} /><line x1={-12} y1={-32} x2={18} y2={12} />
          </g>
        )}
        {kind === 'm' ? (
          <g>
            <path d="M -36 -14 C -44 -58 -10 -70 0 -70 C 10 -70 44 -58 36 -14 C 20 -30 -20 -30 -36 -14 Z" fill={c3} />
            <path d="M -30 -40 Q 0 -54 30 -40 M -34 -26 Q 0 -40 34 -26" stroke="#000" strokeWidth={2} fill="none" opacity={0.3} />
            <path d="M 6 -66 Q 26 -96 16 -110" stroke={GOLD} strokeWidth={4} fill="none" />
            <path d="M -18 16 Q -6 10 0 16 Q 6 10 18 16 Q 26 12 26 4 M -18 16 Q -26 12 -26 4" stroke="#0a0606" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <path d="M -38 -12 C -40 -50 -16 -58 0 -58 C 16 -58 40 -50 38 -12" stroke={GOLD} strokeWidth={4} fill="none" />
            <circle cx={0} cy={-26} r={3.5} fill="#b3121b" />
            <circle cx={9} cy={8} r={7} fill="none" stroke={GOLD} strokeWidth={2} />
          </g>
        )}
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <path d={`M ${sd * 3} -16 Q ${sd * 14} -22 ${sd * 26} -16`} stroke="#0a0606" strokeWidth={2.5} fill="none" />
            <path d={`M ${sd * 2} -4 Q ${sd * 13} -14 ${sd * 24} -4 Q ${sd * 13} 4 ${sd * 2} -4 Z`} fill={glow ? '#ffffff' : '#f4efe4'} stroke="#0a0606" strokeWidth={2.4} />
            <path d={`M ${sd * 24} -4 L ${sd * 32} -10`} stroke="#0a0606" strokeWidth={2.4} />
            {glow ? (
              <g>
                <circle cx={sd * 13} cy={-5} r={14} fill="#ffffff" opacity={0.25} />
                <circle cx={sd * 13} cy={-5} r={1.6} fill="#000" />
              </g>
            ) : (
              <circle cx={sd * 13 + look[0]} cy={-5 + py} r={4.6} fill="#0a0606" />
            )}
          </g>
        ))}
        <path d="M 0 -2 L -3 10 L 3 11" stroke="#7a4a26" strokeWidth={1.8} fill="none" />
        <path d="M -7 25 Q 0 22 7 25 Q 0 30 -7 25 Z" fill="#b3121b" />
        <circle cx={-16} cy={14} r={5} fill="#e07a6a" opacity={0.5} />
        <circle cx={16} cy={14} r={5} fill="#e07a6a" opacity={0.5} />
      </g>
    </g>
  );
};

const COLORS: [string, string, string][] = [
  ['#a3171c', '#d9a21b', '#c8571b'], ['#d9a21b', '#a01f6a', '#a3171c'], ['#1f3f8a', '#c8571b', '#d9a21b'],
  ['#a01f6a', '#1f3f8a', '#d9a21b'], ['#c8571b', '#a3171c', '#1f3f8a'], ['#6b1fa0', '#d9a21b', '#a3171c'],
];
type Row = { y: number; s: number; n: number; op: number; x0?: number; x1?: number; skip?: number[] };
const ROWS: Row[] = [
  { y: 720, s: 0.34, n: 15, op: 0.3 },
  { y: 800, s: 0.48, n: 11, op: 0.5 },
  { y: 900, s: 0.68, n: 8, op: 0.75, skip: [] },
  { y: 1010, s: 0.95, n: 5, op: 0.95, x0: 120, x1: 960, skip: [2] },
];

// The upstairs room: hundreds of puppets hanging from the beams, every one facing the door (camera).
// torch = phone-torch circle; jump 0..1 = every eye turns white and every head snaps at once.
// turn 0..1 = every head turned down and to the left, following someone running out (Part 2 footage).
// circle 0..1 = Sunny's red marker circle drawn around the empty spot where Munia used to hang.
export const PuppetRoom: React.FC<{
  t: number; torch: { x: number; y: number; r: number }; jump?: number; munia?: boolean; muniaEyes?: PuppetEyes; turn?: number; circle?: number;
}> = ({ t, torch, jump = 0, munia = true, muniaEyes = 'stare', turn = 0, circle = 0 }) => {
  const eyes: PuppetEyes = jump > 0 ? 'glow' : 'stare';
  const yank = jump * 26;
  // On the jump the room goes black and only the eyes are left: collect where every pair is.
  const glowEyes: { x: number; y: number; s: number }[] = [];
  const eyesOf = (x: number, y: number, s: number, tilt: number) => {
    const a = (tilt * Math.PI) / 180;
    for (const sd of [-1, 1]) {
      const lx = sd * 13, ly = -45;
      glowEyes.push({ x: x + (lx * Math.cos(a) - ly * Math.sin(a)) * s, y: y + (lx * Math.sin(a) + ly * Math.cos(a) + 40) * s, s });
    }
  };
  return (
    <g>
      <defs>
        <linearGradient id="prWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#120c08" />
          <stop offset="60%" stopColor="#1d140d" />
          <stop offset="100%" stopColor="#0b0806" />
        </linearGradient>
        <radialGradient id="prTorch" gradientUnits="userSpaceOnUse" cx={torch.x} cy={torch.y} r={torch.r}>
          <stop offset="0%" stopColor="#000" stopOpacity={0} />
          <stop offset="55%" stopColor="#000" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.94} />
        </radialGradient>
        <radialGradient id="prWarm" gradientUnits="userSpaceOnUse" cx={torch.x} cy={torch.y} r={torch.r * 0.7}>
          <stop offset="0%" stopColor="#fff2d0" stopOpacity={0.16} />
          <stop offset="100%" stopColor="#fff2d0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#prWall)" />
      {/* Beams the strings hang from, and the floor. */}
      {[120, 260, 380].map((y, i) => <rect key={y} x={0} y={y} width={1080} height={46 - i * 10} fill="#2a1c12" />)}
      <path d="M 0 1480 L 1080 1480 L 1080 1920 L 0 1920 Z" fill="#17100b" />
      {Array.from({ length: 9 }).map((_, i) => <line key={i} x1={540 + (i - 4) * 70} y1={1480} x2={540 + (i - 4) * 420} y2={1920} stroke="#0a0705" strokeWidth={4} />)}
      {/* The far wall of tiny ones: just heads, skirts and two eye dots. */}
      {Array.from({ length: 34 }).map((_, i) => {
        const x = 30 + i * 31 + (i % 2) * 8, y = 600 + (i % 3) * 22 - yank * 0.3;
        if (jump > 0) { glowEyes.push({ x: x - 2.5, y: y - 1, s: 0.12 }, { x: x + 2.5, y: y - 1, s: 0.12 }); }
        return (
          <g key={`far${i}`} opacity={0.22}>
            <line x1={x} y1={y} x2={x} y2={400} stroke="#d9cfb6" strokeWidth={0.8} opacity={0.5} />
            <ellipse cx={x} cy={y} rx={6} ry={8} fill="#c9a874" />
            <path d={`M ${x - 5} ${y + 14} L ${x + 5} ${y + 14} L ${x + 14} ${y + 52} L ${x - 14} ${y + 52} Z`} fill={COLORS[i % 6][0]} />
            <circle cx={x - 2.5} cy={y - 1} r={1.3} fill={jump > 0 ? '#fff' : '#000'} />
            <circle cx={x + 2.5} cy={y - 1} r={1.3} fill={jump > 0 ? '#fff' : '#000'} />
          </g>
        );
      })}
      {ROWS.map((r, ri) => {
        const x0 = r.x0 ?? 60, x1 = r.x1 ?? 1020;
        return Array.from({ length: r.n }).map((_, i) => {
          if (r.skip?.includes(i)) return null;
          const x = r.n === 1 ? 540 : x0 + ((x1 - x0) * i) / (r.n - 1) + (ri % 2) * 20;
          const [c1, c2, c3] = COLORS[(i + ri * 2) % 6];
          const sway = noise2D(`sw${ri}-${i}`, t * 0.25, 0) * 3;
          const snap = jump > 0 ? noise2D(`sn${ri}-${i}`, 3, 0) * 26 : noise2D(`ht${ri}-${i}`, t * 0.1, 0) * 4 + turn * 22;
          if (jump > 0) eyesOf(x, r.y - yank, r.s, snap);
          return (
            <Kathputli key={`${ri}-${i}`} x={x} y={r.y - yank} s={r.s} kind={(i + ri) % 2 ? 'f' : 'm'} c1={c1} c2={c2} c3={c3}
              eyes={eyes} sway={sway} headTilt={snap} stringTop={(-r.y + 140) / r.s} opacity={r.op} look={[-turn * 5, turn * 3]} />
          );
        });
      })}
      {munia && (
        <Kathputli x={540} y={1090 - yank} s={0.72} kind="f" c1="#1f7a3a" c2="#2d6a2c" c3="#3f8f45" scratched
          eyes={jump > 0 ? 'glow' : muniaEyes} sway={noise2D('msw', t * 0.2, 0) * 1.5} headTilt={jump > 0 ? -18 : 6} stringTop={(-1090 + 140) / 0.72} />
      )}
      {/* Huge out-of-focus ones right at the door frame. */}
      <Kathputli x={-30} y={1150 - yank} s={1.7} kind="m" c1="#a3171c" c2="#d9a21b" c3="#c8571b" eyes={eyes} sway={-2} headTilt={jump > 0 ? 20 : 8} stringTop={-700} opacity={0.85} />
      <Kathputli x={1110} y={1110 - yank} s={1.6} kind="f" c1="#a01f6a" c2="#1f3f8a" c3="#d9a21b" eyes={eyes} sway={2} headTilt={jump > 0 ? -24 : -6} stringTop={-700} opacity={0.85} />
      <rect width={1080} height={1920} fill="url(#prWarm)" />
      <rect width={1080} height={1920} fill="url(#prTorch)" />
      {circle > 0 && (
        <g stroke="#ff2a2a" strokeWidth={9} fill="none" strokeLinecap="round">
          <path d="M 600 900 C 700 960 700 1300 540 1330 C 380 1350 360 1000 470 920 C 520 885 590 890 640 930" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - circle} />
          {circle > 0.95 && <path d="M 820 760 L 680 900 M 680 900 L 700 850 M 680 900 L 730 890" />}
        </g>
      )}
      {jump > 0 && (() => {
        if (munia) eyesOf(540, 1090 - yank, 0.72, -18);
        eyesOf(-30, 1150 - yank, 1.7, 20);
        eyesOf(1110, 1110 - yank, 1.6, -24);
        return (
          <g>
            <rect width={1080} height={1920} fill="#000" opacity={0.8 * jump} />
            {glowEyes.map((e, i) => (
              <g key={`ge${i}`}>
                <circle cx={e.x} cy={e.y} r={Math.max(4, 18 * e.s)} fill="#ffffff" opacity={0.22} />
                <circle cx={e.x} cy={e.y} r={Math.max(1.6, 5.5 * e.s)} fill="#ffffff" />
              </g>
            ))}
          </g>
        );
      })()}
    </g>
  );
};

// Munia's face filling the frame: chipped wooden paint, nail scratches across one eye, green odhni,
// kajal wings, a nath. eyes: stare (painted pupils) or glow (white, pinpoint, red-rimmed).
// tears 0..1 = kajal running down her cheeks; tug 0..1 = her strings yanked (head jerks up).
export const MuniaFace: React.FC<{ t: number; eyes?: 'stare' | 'glow'; lamp?: number; tears?: number; tug?: number }> = ({ t, eyes = 'stare', lamp = 1, tears = 0, tug = 0 }) => {
  const glow = eyes === 'glow';
  const breathe = noise2D('mfb', t * 0.4, 0) * 4;
  return (
    <g transform={`translate(540 ${960 + breathe - tug * 26}) rotate(${tug * -3})`}>
      <defs>
        <radialGradient id="mfPaint" cx="42%" cy="36%" r="70%">
          <stop offset="0%" stopColor="#f1d6a2" stopOpacity={lamp} />
          <stop offset="70%" stopColor="#b98a50" />
          <stop offset="100%" stopColor="#4a2e16" />
        </radialGradient>
        <radialGradient id="mfOdhni" cx="50%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#3d8c42" />
          <stop offset="100%" stopColor="#0b2410" />
        </radialGradient>
        <radialGradient id="mfGlow">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.85} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </radialGradient>
      </defs>
      {[-260, -110, 110, 260].map((x) => <line key={x} x1={x * 0.5} y1={-380} x2={x} y2={-1100} stroke="#d9cfb6" strokeWidth={3 + tug * 2} opacity={0.4 + tug * 0.4} />)}
      <path d="M -520 1000 C -540 300 -470 -360 0 -470 C 470 -360 540 300 520 1000 Z" fill="url(#mfOdhni)" />
      <path d="M -470 1000 C -490 300 -420 -320 0 -420 C 420 -320 490 300 470 1000" stroke={GOLD} strokeWidth={22} fill="none" />
      <path d="M -470 1000 C -490 300 -420 -320 0 -420 C 420 -320 490 300 470 1000" stroke="#7a5a1a" strokeWidth={22} strokeDasharray="6 20" fill="none" />
      <ellipse cx={0} cy={0} rx={300} ry={390} fill="url(#mfPaint)" />
      {/* Chipped paint showing raw wood, and a crack. */}
      <path d="M 150 -300 L 210 -270 L 196 -220 L 236 -190 L 180 -170 L 146 -230 Z" fill="#6b4022" />
      <path d="M -250 120 L -200 150 L -220 210 L -270 190 Z" fill="#6b4022" />
      <path d="M 40 -390 L 70 -300 L 52 -230 L 96 -150 L 84 -90" stroke="#2a1608" strokeWidth={5} fill="none" />
      <path d="M -190 -150 Q -120 -186 -40 -150" stroke="#0a0606" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M 40 -150 Q 120 -186 190 -150" stroke="#0a0606" strokeWidth={12} fill="none" strokeLinecap="round" />
      <circle cx={0} cy={-230} r={20} fill="#b3121b" />
      {[-1, 1].map((sd) => {
        const ex = sd * 120, ey = -60;
        return (
          <g key={sd}>
            <path d={`M ${ex - 92} ${ey} Q ${ex} ${ey - 92} ${ex + 92} ${ey} Q ${ex} ${ey + 64} ${ex - 92} ${ey} Z`} fill={glow ? '#ffffff' : '#f6f0e2'} stroke="#0a0606" strokeWidth={13} />
            <path d={`M ${ex + sd * 88} ${ey - 2} L ${ex + sd * 170} ${ey - 52}`} stroke="#0a0606" strokeWidth={13} strokeLinecap="round" />
            {glow ? (
              <g>
                <circle cx={ex} cy={ey - 8} r={120} fill="url(#mfGlow)" />
                <path d={`M ${ex - 92} ${ey} Q ${ex} ${ey + 64} ${ex + 92} ${ey}`} stroke="#c4121b" strokeWidth={8} fill="none" />
                <circle cx={ex} cy={ey - 8} r={6} fill="#000" />
              </g>
            ) : (
              <g>
                <circle cx={ex} cy={ey - 8} r={36} fill="#0a0606" />
                <circle cx={ex - 12} cy={ey - 20} r={9} fill="#fff" opacity={0.85} />
              </g>
            )}
          </g>
        );
      })}
      {/* Four nail scratches dragged across the left eye and cheek. */}
      <g strokeLinecap="round">
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <path d={`M ${-290 + i * 26} ${-210 + i * 8} Q ${-150 + i * 26} ${-20 + i * 8} ${-70 + i * 26} ${170 + i * 6}`} stroke="#f7ead2" strokeWidth={9} fill="none" opacity={0.9} />
            <path d={`M ${-290 + i * 26} ${-210 + i * 8} Q ${-150 + i * 26} ${-20 + i * 8} ${-70 + i * 26} ${170 + i * 6}`} stroke="#6b4022" strokeWidth={3} fill="none" />
          </g>
        ))}
      </g>
      <path d="M 0 -30 L -16 80 L 16 86" stroke="#7a4a26" strokeWidth={6} fill="none" />
      <circle cx={70} cy={110} r={58} fill="none" stroke={GOLD} strokeWidth={9} />
      <path d="M 120 100 Q 230 60 280 -10" stroke={GOLD} strokeWidth={4} fill="none" strokeDasharray="10 6" />
      {[-1, 1].map((sd) => <circle key={`ch${sd}`} cx={sd * 170} cy={110} r={54} fill="#e07a6a" opacity={0.45} />)}
      <path d="M -50 220 Q -24 202 0 214 Q 24 202 50 220 Q 0 250 -50 220 Z" fill="#b3121b" />
      {tears > 0 && [-1, 1].map((sd) => (
        <g key={`tr${sd}`} opacity={tears} stroke="#0a0606" fill="none" strokeLinecap="round">
          <path d={`M ${sd * 110} -18 C ${sd * 116} 60 ${sd * 104} 120 ${sd * 112} ${-18 + 300 * tears}`} strokeWidth={12} />
          <path d={`M ${sd * 150} -24 C ${sd * 160} 30 ${sd * 150} 80 ${sd * 156} ${-24 + 170 * tears}`} strokeWidth={6} opacity={0.7} />
        </g>
      ))}
      <ellipse cx={0} cy={0} rx={300} ry={390} fill="none" stroke="#000" strokeWidth={60} opacity={0.35} />
    </g>
  );
};
