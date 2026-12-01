// Real Survival Video 1 ("बच्चे की आवाज़") — Full-Screen 1920×1080 YouTube Cinema Scenes.
// Widescreen atmospheric vector art with subtle continuous loops (drifting mist, embers, frost breath,
// feathered volumetric torchlight, flickering radio, 14-ft towering beast climax & checkpost window twist).
import React from 'react';
import { noise2D } from '@remotion/noise';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const ease = (p: number) => p * p * (3 - 2 * p);

// ---------- Shared 16:9 Atmosphere Primitives ----------

export const NightCanyonBg: React.FC<{
  id: string;
  t: number;
  moonX?: number;
  moonY?: number;
  moonTint?: string;
  mistAlpha?: number;
  darkness?: number;
  dawn?: number;
}> = ({ id, t, moonX = 1480, moonY = 210, moonTint = '#dbe5f7', mistAlpha = 0.48, darkness = 0, dawn = 0 }) => {
  const skyTop = dawn > 0.2 ? '#0b1220' : '#020307';
  const skyMid = dawn > 0.2 ? '#182438' : '#09111f';
  const skyLow = dawn > 0.2 ? '#293952' : '#142034';
  const d1 = ((t * 18) % 2400) - 400;
  const d2 = ((t * -13 + 1100) % 2400) - 400;
  return (
    <g>
      <defs>
        <linearGradient id={`wsky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="48%" stopColor={skyMid} />
          <stop offset="100%" stopColor={skyLow} />
        </linearGradient>
        <radialGradient id={`wmoon-${id}`}>
          <stop offset="0%" stopColor={moonTint} stopOpacity={0.58} />
          <stop offset="42%" stopColor="#6c84aa" stopOpacity={0.16} />
          <stop offset="100%" stopColor="#6c84aa" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`wmist-${id}`}>
          <stop offset="0%" stopColor="#7f96b8" stopOpacity={0.32} />
          <stop offset="100%" stopColor="#7f96b8" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill={`url(#wsky-${id})`} />
      {Array.from({ length: 64 }).map((_, i) => {
        const x = (i * 541 + 97) % 1920;
        const y = (i * 199 + 25) % 440;
        const tw = 0.25 + 0.5 * Math.abs(Math.sin(t * (0.4 + (i % 4) * 0.25) + i));
        return <circle key={i} cx={x} cy={y} r={1.1 + (i % 3) * 0.45} fill="#dfe9ff" opacity={tw * (1 - darkness) * (1 - dawn * 0.7)} />;
      })}
      <g transform={`translate(${moonX} ${moonY})`} opacity={(1 - darkness * 0.85) * (1 - dawn * 0.6)}>
        <circle r={340} fill={`url(#wmoon-${id})`} />
        <circle r={46} fill={moonTint} opacity={0.9} />
        <circle cx={-10} cy={-7} r={8} fill="#95a4bc" opacity={0.38} />
        <circle cx={12} cy={10} r={7} fill="#95a4bc" opacity={0.3} />
      </g>
      <path d="M -40 720 Q 320 500 680 630 T 1420 530 L 1960 660 V 1080 H -40 Z" fill="#080e1a" />
      <path d="M -40 800 Q 440 660 940 740 T 1960 680 V 1080 H -40 Z" fill="#050810" />
      <g opacity={mistAlpha * (1 - darkness * 0.6)}>
        {[0, 1, 2, 3].map((i) => (
          <ellipse
            key={i}
            cx={i % 2 === 0 ? ((d1 + i * 540) % 2400) - 360 : ((d2 + i * 480) % 2400) - 360}
            cy={660 + i * 90}
            rx={680}
            ry={88}
            fill={`url(#wmist-${id})`}
          />
        ))}
      </g>
    </g>
  );
};

export const PineTree: React.FC<{ x: number; y: number; h: number; fill: string; sway?: number }> = ({ x, y, h, fill, sway = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${sway} 0 0)`}>
    <rect x={-h * 0.035} y={-h * 0.25} width={h * 0.07} height={h * 0.26} fill={fill} />
    {[0, 1, 2, 3, 4].map((k) => {
      const w = h * (0.29 - k * 0.048);
      const yb = -h * (0.14 + k * 0.17);
      const tip = yb - h * 0.29;
      return (
        <path
          key={k}
          d={`M 0 ${tip} Q ${-w * 0.45} ${yb - h * 0.09} ${-w} ${yb} Q ${-w * 0.45} ${yb - h * 0.03} 0 ${yb - h * 0.01} Q ${w * 0.45} ${yb - h * 0.03} ${w} ${yb} Q ${w * 0.45} ${yb - h * 0.09} 0 ${tip} Z`}
          fill={fill}
        />
      );
    })}
  </g>
);

export const TorchCone: React.FC<{
  id: string;
  t: number;
  ox: number;
  oy: number;
  angleDeg: number;
  len?: number;
  spreadDeg?: number;
  power?: number;
  tint?: string;
  showLens?: boolean;
}> = ({ id, t, ox, oy, angleDeg, len = 1050, spreadDeg = 19, power = 1, tint = '#ffe8bd', showLens = true }) => {
  if (power <= 0.02) return null;
  const rad = (angleDeg * Math.PI) / 180;
  const sp = (spreadDeg * Math.PI) / 180;
  const bands: Array<[number, number, number]> = [
    [1.62, 1.08, 0.1],
    [1.34, 1.04, 0.12],
    [1.1, 1.0, 0.15],
    [0.86, 0.96, 0.17],
    [0.62, 0.92, 0.2],
    [0.4, 0.86, 0.24],
  ];
  const poly = (mult: number, lMult: number) => {
    const a1 = rad - sp * mult;
    const a2 = rad + sp * mult;
    const l = len * lMult;
    return `${ox},${oy} ${ox + Math.cos(a1) * l},${oy + Math.sin(a1) * l} ${ox + Math.cos(a2) * l},${oy + Math.sin(a2) * l}`;
  };
  const cX = ox + Math.cos(rad) * len * 0.55;
  const cY = oy + Math.sin(rad) * len * 0.55;
  return (
    <g opacity={clamp01(power)}>
      <defs>
        <radialGradient id={`wtc-${id}`} cx={ox} cy={oy} r={len} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.78} />
          <stop offset="22%" stopColor={tint} stopOpacity={0.34} />
          <stop offset="72%" stopColor={tint} stopOpacity={0.09} />
          <stop offset="100%" stopColor={tint} stopOpacity={0} />
        </radialGradient>
        <clipPath id={`wtclip-${id}`}>
          <polygon points={poly(1.05, 1)} />
        </clipPath>
      </defs>
      {/* 6-wedge feathered cumulative fan (zero hard seams, zero blur lag) */}
      {bands.map(([m, lm, op], idx) => (
        <polygon key={idx} points={poly(m, lm)} fill={`url(#wtc-${id})`} opacity={op} />
      ))}
      {showLens && <circle cx={ox} cy={oy} r={10} fill="#fff7e2" opacity={0.95} />}
      <g clipPath={`url(#wtclip-${id})`}>
        {Array.from({ length: 18 }).map((_, i) => {
          const px = cX + noise2D(`wdx${id}${i}`, t * 0.45, i) * (len * 0.42);
          const py = cY + noise2D(`wdy${id}${i}`, t * 0.35, i + 7) * (len * 0.24);
          return <circle key={i} cx={px} cy={py} r={1.6 + (i % 3)} fill="#fff3d6" opacity={0.2 + (i % 3) * 0.14} />;
        })}
      </g>
    </g>
  );
};

// ---------- Depth layers (director pass): ground, mid mist, near foreground ----------

// Textured forest floor over the flat ground band: uneven edge, rocks with moon rims, roots, swaying ferns and
// grass, and an optional warm pool where the torch hits the ground.
export const ForestFloor: React.FC<{ id: string; t: number; y?: number; lightX?: number; lightY?: number; tint?: string; seed?: number }> = ({
  id, t, y = 820, lightX, lightY, tint = '#ffe2b0', seed = 0,
}) => {
  const rnd = (i: number, k: number) => Math.abs(Math.sin((i + 1) * 12.9898 + (k + seed) * 78.233) * 43758.5453) % 1;
  return (
    <g>
      <defs>
        <linearGradient id={`ffg-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b111c" />
          <stop offset="100%" stopColor="#020306" />
        </linearGradient>
        {lightX !== undefined && (
          <radialGradient id={`ffl-${id}`} cx={lightX} cy={lightY ?? y + 120} r={420} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={tint} stopOpacity={0.22} />
            <stop offset="100%" stopColor={tint} stopOpacity={0} />
          </radialGradient>
        )}
      </defs>
      <path d={`M 0 ${y + 10} Q 240 ${y - 18} 480 ${y + 6} T 960 ${y - 4} T 1440 ${y + 8} T 1920 ${y - 6} V 1080 H 0 Z`} fill={`url(#ffg-${id})`} />
      {lightX !== undefined && <rect y={y - 40} width={1920} height={1120 - y} fill={`url(#ffl-${id})`} />}
      {/* Roots crossing the ground */}
      {Array.from({ length: 6 }).map((_, i) => {
        const x0 = rnd(i, 1) * 1920, yy = y + 40 + rnd(i, 2) * 180;
        return <path key={`ro${i}`} d={`M ${x0} ${yy} q ${60 + rnd(i, 3) * 90} ${-18 + rnd(i, 4) * 30} ${160 + rnd(i, 5) * 120} ${6 + rnd(i, 6) * 24}`} stroke="#03050a" strokeWidth={7 + rnd(i, 7) * 6} strokeLinecap="round" fill="none" />;
      })}
      {/* Rocks with a cold moon rim */}
      {Array.from({ length: 11 }).map((_, i) => {
        const x = rnd(i, 8) * 1920, yy = y + 30 + rnd(i, 9) * 220, r = 18 + rnd(i, 10) * 34;
        return (
          <g key={`rk${i}`}>
            <ellipse cx={x} cy={yy} rx={r * 1.4} ry={r * 0.75} fill="#070a12" />
            <path d={`M ${x - r * 1.2} ${yy - r * 0.2} Q ${x} ${yy - r * 0.95} ${x + r * 1.2} ${yy - r * 0.2}`} stroke="#5d7496" strokeWidth={2} strokeOpacity={0.35} fill="none" />
          </g>
        );
      })}
      {/* Ferns and grass tufts, swaying */}
      {Array.from({ length: 18 }).map((_, i) => {
        const x = rnd(i, 11) * 1920, yy = y + 20 + rnd(i, 12) * 250, h = 30 + rnd(i, 13) * 55;
        const sw = noise2D(`ff${id}${i}`, t * 0.5, i) * 9;
        return (
          <g key={`fn${i}`} transform={`translate(${x} ${yy})`}>
            {[-2, -1, 0, 1, 2].map((k) => (
              <path key={k} d={`M 0 0 Q ${k * 9 + sw * 0.5} ${-h * 0.55} ${k * 18 + sw} ${-h + Math.abs(k) * 8}`} stroke="#060a12" strokeWidth={3.2} fill="none" strokeLinecap="round" />
            ))}
          </g>
        );
      })}
    </g>
  );
};

// Mist drifting between the tree rows (mid layer), two speeds.
export const MistBands: React.FC<{ id: string; t: number; y?: number; alpha?: number }> = ({ id, t, y = 700, alpha = 0.5 }) => (
  <g opacity={alpha}>
    <defs>
      <radialGradient id={`mb-${id}`}>
        <stop offset="0%" stopColor="#8ea3c2" stopOpacity={0.32} />
        <stop offset="100%" stopColor="#8ea3c2" stopOpacity={0} />
      </radialGradient>
    </defs>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const sp = (14 + i * 6) * (i % 2 ? -1 : 1);
      const x = ((((t * sp + i * 520) % 2800) + 2800) % 2800) - 440;
      return <ellipse key={i} cx={x} cy={y + (i % 3) * 60 - 40} rx={620} ry={70 + (i % 2) * 30} fill={`url(#mb-${id})`} />;
    })}
  </g>
);

// Near foreground framing: two dark trunks at the edges with bark lines, an overhanging branch with needle
// clusters that sways, and a few leaves drifting down. Slight parallax drift.
export const NearForeground: React.FC<{ id: string; t: number; left?: boolean; right?: boolean; branch?: boolean; rim?: string }> = ({
  id, t, left = true, right = true, branch = true, rim = '#3a4a64',
}) => {
  const dx = Math.sin(t * 0.21) * 10;
  const bs = noise2D(`nb${id}`, t * 0.35, 0) * 3;
  const trunk = (x: number, w: number, flip: boolean) => (
    <g transform={`translate(${x + dx * (flip ? -1 : 1)} 0)`}>
      <rect x={-w / 2} y={-40} width={w} height={1160} fill="#010204" />
      {Array.from({ length: 7 }).map((_, i) => (
        <path key={i} d={`M ${-w / 2 + 12 + i * (w - 24) / 6} -40 q ${i % 2 ? 10 : -10} 560 0 1160`} stroke="#0a0d14" strokeWidth={4} fill="none" />
      ))}
      <line x1={flip ? -w / 2 + 3 : w / 2 - 3} y1={-40} x2={flip ? -w / 2 + 3 : w / 2 - 3} y2={1120} stroke={rim} strokeWidth={3} strokeOpacity={0.4} />
    </g>
  );
  return (
    <g style={{ pointerEvents: 'none' }}>
      {left && trunk(40, 150, false)}
      {right && trunk(1890, 170, true)}
      {branch && (
        <g transform={`rotate(${bs} 0 40)`}>
          <path d="M -20 70 Q 380 30 760 120" stroke="#010204" strokeWidth={26} strokeLinecap="round" fill="none" />
          {Array.from({ length: 16 }).map((_, i) => {
            const bx = 40 + i * 46, by = 62 + Math.sin(i * 0.4) * 18 + i * 3;
            const s = noise2D(`nd${id}${i}`, t * 0.6, i) * 6;
            return (
              <g key={i} transform={`translate(${bx} ${by}) rotate(${s})`}>
                {[-30, -15, 0, 15, 30].map((a) => (
                  <line key={a} x1={0} y1={0} x2={Math.sin((a * Math.PI) / 180) * 34} y2={26 + Math.abs(a) * 0.4} stroke="#010204" strokeWidth={3} strokeLinecap="round" />
                ))}
              </g>
            );
          })}
        </g>
      )}
      {Array.from({ length: 5 }).map((_, i) => {
        const life = 7 + i * 1.3;
        const p = ((t + i * 2.1) % life) / life;
        const x = 200 + i * 360 + Math.sin(p * 9 + i) * 70;
        return <ellipse key={i} cx={x} cy={-20 + p * 1120} rx={9} ry={4} fill="#0b0f18" transform={`rotate(${p * 720 + i * 50} ${x} ${-20 + p * 1120})`} opacity={0.8} />;
      })}
    </g>
  );
};

export const SoundPulse: React.FC<{ cx: number; cy: number; t: number; rate?: number; color?: string; active?: number }> = ({
  cx, cy, t, rate = 0.72, color = '#e0242e', active = 1,
}) => {
  if (active <= 0.02) return null;
  return (
    <g opacity={active}>
      {[0, 1, 2].map((i) => {
        const ph = (t * rate + i / 3) % 1;
        return <circle key={i} cx={cx} cy={cy} r={16 + ph * 190} fill="none" stroke={color} strokeWidth={3.6 * (1 - ph)} opacity={(1 - ph) * 0.65} />;
      })}
    </g>
  );
};

export const EyeShine: React.FC<{
  x: number;
  y: number;
  s?: number;
  blink?: number;
  color?: string;
  gap?: number;
  slit?: boolean;
}> = ({ x, y, s = 1, blink = 1, color = '#ffd87a', gap = 28, slit = false }) => {
  if (blink <= 0.02) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={blink}>
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * (gap / 2)} 0) rotate(${sd * (slit ? -14 : 6)})`}>
          <ellipse rx={11} ry={6 * Math.max(0.08, blink)} fill={color} />
          <ellipse rx={20} ry={12 * Math.max(0.08, blink)} fill={color} opacity={0.32} />
          {slit ? <ellipse rx={2.3} ry={5.6 * Math.max(0.08, blink)} fill="#080202" /> : <circle r={3 * Math.max(0.1, blink)} fill="#090704" />}
        </g>
      ))}
    </g>
  );
};

export const TrekkerHero: React.FC<{
  x: number;
  y: number;
  s?: number;
  t: number;
  walk?: number;
  headTurn?: number;
  breath?: boolean;
  rim?: string;
  torchAngleDeg?: number;
  shiver?: number;
  armRaise?: number;
}> = ({ x, y, s = 1, t, walk = 0, headTurn = 0, breath = true, rim = '#5d7496', torchAngleDeg, shiver = 0, armRaise = 0 }) => {
  // Idle life (director pass): weight shifts and a slow lean even when standing still, a nervous tremor in
  // the torch hand, and small head movements, so no one ever reads as a frozen cut-out.
  const seedX = Math.round(x);
  const lean = walk > 0 ? 0 : noise2D(`tlean${seedX}`, t * 0.35, 0) * 2.2;
  const bob = walk > 0 ? Math.abs(Math.sin(t * 7.5)) * 5 * walk : Math.sin(t * 1.9) * 1.6 + noise2D(`tbob${seedX}`, t * 0.5, 1) * 1.5;
  const shv = (shiver > 0 ? Math.sin(t * 24) * 2.2 * shiver : 0) + noise2D(`tsway${seedX}`, t * 0.4, 2) * 2.5;
  const bp = (t % 2.8) / 2.8;
  const breathFade = bp < 0.7 ? Math.sin((bp / 0.7) * Math.PI) : 0;
  const lStep = Math.sin(t * 7.5) * 22 * walk;
  const effAng = (torchAngleDeg ?? -20) - armRaise * 28 + noise2D(`ttrem${seedX}`, t * 5, 3) * 1.6;
  const armRad = (effAng * Math.PI) / 180;
  const hx = 40 + Math.cos(armRad) * 42;
  const hy = -192 + Math.sin(armRad) * 32;
  const scarfWave = Math.sin(t * 3.1) * 7;
  return (
    <g transform={`translate(${x + shv} ${y - bob}) scale(${s}) rotate(${lean} 0 0)`}>
      <path d={`M -16 -96 C -22 -55 ${-24 + lStep * 0.5} -25 ${-22 + lStep} 0 L ${-4 + lStep} 4`} stroke="#05070c" strokeWidth={26} strokeLinecap="round" fill="none" />
      <path d={`M 18 -96 C 22 -55 ${24 - lStep * 0.5} -25 ${22 - lStep} 0 L ${38 - lStep} 4`} stroke="#040509" strokeWidth={26} strokeLinecap="round" fill="none" />
      <path d="M -56 -230 C -66 -195 -64 -125 -50 -96 C -38 -88 -24 -90 -20 -96 V -236 Z" fill="#090d16" />
      <rect x={-54} y={-252} width={42} height={22} rx={10} fill="#111827" />
      {/* Subtle fluttering coat scarf flap */}
      <path d={`M -18 -238 Q ${-42 + scarfWave * 0.5} -210 ${-48 + scarfWave} -175 L -32 -172 Q -28 -204 -10 -232 Z`} fill="#141e30" opacity={0.85} />
      <path d="M -38 -234 C -50 -214 -54 -160 -42 -96 C -26 -86 24 -86 38 -96 C 48 -155 46 -210 34 -234 C 16 -242 -16 -242 -38 -234 Z" fill="#0b101a" />
      <path d="M -26 -240 Q 10 -246 34 -232" stroke={rim} strokeWidth={2.5} strokeOpacity={0.55} fill="none" strokeLinecap="round" />
      <line x1={2} y1={-228} x2={2} y2={-105} stroke={rim} strokeWidth={1.6} strokeOpacity={0.28} strokeDasharray="4 6" />
      {(torchAngleDeg !== undefined || armRaise > 0.05) && (
        <g>
          <path d={`M 24 -215 Q ${34 + (hx - 24) * 0.4} -194 ${hx} ${hy}`} stroke="#0c121d" strokeWidth={20} strokeLinecap="round" fill="none" />
          {torchAngleDeg !== undefined && (
            <g transform={`translate(${hx} ${hy}) rotate(${effAng})`}>
              <rect x={-15} y={-6} width={30} height={12} rx={4} fill="#1a2232" />
              <rect x={11} y={-8} width={10} height={16} rx={3} fill="#2b374d" />
            </g>
          )}
        </g>
      )}
      <g transform={`translate(${headTurn * 6 + noise2D(`thead${seedX}`, t * 0.6, 4) * 3} ${Math.sin(t * 1.9 + 0.5) * 1.4})`}>
        <path d="M -36 -250 C -44 -296 -18 -328 6 -324 C 34 -320 48 -290 38 -248 C 28 -232 -22 -232 -36 -250 Z" fill="#0a0f18" />
        <path d="M -20 -316 Q 10 -328 34 -298" stroke={rim} strokeWidth={2.5} strokeOpacity={0.55} fill="none" strokeLinecap="round" />
        <path d={headTurn < -0.2 ? 'M -28 -282 L -41 -271 L -26 -262 Z' : 'M 32 -282 L 45 -271 L 30 -262 Z'} fill="#162033" opacity={Math.abs(headTurn)} />
      </g>
      {breath && breathFade > 0.04 && (
        <g opacity={breathFade * 0.44} transform={`translate(${headTurn < 0 ? -42 : 40} ${-268 - bp * 26}) scale(${0.65 + bp * 1.15})`}>
          <ellipse rx={18} ry={10} fill="#b7cae8" />
          <ellipse cx={12} cy={-7} rx={14} ry={8} fill="#b7cae8" opacity={0.7} />
        </g>
      )}
    </g>
  );
};

// ---------- SCENE 0 / 2: Wide Canyon Trail + Far Cry ----------
export const TrailHook16x9: React.FC<{
  t: number;
  walk: number;
  beamAngle: number;
  headTurn: number;
  cryPulse: number;
  zoom?: number;
}> = ({ t, walk, beamAngle, headTurn, cryPulse, zoom = 1 }) => {
  const tremble = noise2D('wthb', t * 6, 0) * 1.3;
  const ang = beamAngle + tremble;
  const rad = (ang * Math.PI) / 180;
  const s = 1.02;
  const lensX = 950 + (40 + Math.cos(rad) * 40 + Math.cos(rad) * 19) * s;
  const lensY = 935 + (-192 + Math.sin(rad) * 30 + Math.sin(rad) * 19) * s;
  return (
    <g transform={`translate(960 540) scale(${zoom}) translate(-960 -540)`}>
      <NightCanyonBg id="thw" t={t} moonX={1520} moonY={195} mistAlpha={0.52} />
      {[120, 340, 610, 1280, 1540, 1790].map((px, i) => (
        <PineTree key={i} x={px} y={840 + (i % 2) * 35} h={510 + (i % 3) * 85} fill="#060b14" sway={noise2D(`wtr${i}`, t * 0.4, 0) * 1.2} />
      ))}
      <MistBands id="thw" t={t} y={720} alpha={0.55} />
      <ForestFloor id="thw" t={t} y={790} lightX={lensX + Math.cos(rad) * 420} lightY={900} />
      <path d="M 780 1080 Q 890 890 885 795 L 1045 795 Q 1080 910 1240 1080 Z" fill="#0d1421" opacity={0.6} />
      <SoundPulse cx={340} cy={595} t={t} active={cryPulse} rate={0.68} />
      <TorchCone id="thw" t={t} ox={lensX} oy={lensY} angleDeg={ang} len={1080} spreadDeg={17} power={0.94} />
      <TrekkerHero x={950} y={935} s={s} t={t} walk={walk} headTurn={headTurn} torchAngleDeg={ang} />
      <NearForeground id="thw" t={t} />
    </g>
  );
};

// ---------- SCENE 1 (ACT 1): Checkpost Campfire + Gopal Da + Floating Rules ----------
export const CampfireRulesScene16x9: React.FC<{
  t: number;
  ruleStage: number;
  warnRed: number;
}> = ({ t, ruleStage, warnRed }) => {
  const fl = 0.85 + 0.15 * noise2D('wfire', t * 9, 0);
  const gopalLean = ruleStage >= 2 ? 12 : 0;
  return (
    <g>
      <NightCanyonBg id="cmp" t={t} moonX={1640} moonY={185} mistAlpha={0.35} darkness={0.18} />
      {[180, 440, 1460, 1740].map((px, i) => (
        <PineTree key={i} x={px} y={840} h={580 + (i % 2) * 110} fill="#05080f" sway={noise2D(`cftr${i}`, t * 0.35, 0)} />
      ))}
      {/* Timber checkpost hut on left background */}
      <g transform="translate(80 420)">
        <rect x={0} y={80} width={340} height={360} fill="#06080c" />
        <path d="M -30 95 L 170 -35 L 370 95 Z" fill="#040508" />
        <rect x={175} y={185} width={78} height={95} fill="#2e180c" />
        <rect x={182} y={192} width={64} height={81} fill="#ffb252" opacity={0.45} />
      </g>
      <rect y={810} width={1920} height={270} fill="#050608" />
      {/* Warm flickering campfire radial pool */}
      <defs>
        <radialGradient id="fireGlow" cx={760} cy={835} r={620} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff8828" stopOpacity={0.55 * fl} />
          <stop offset="45%" stopColor="#8a2c0f" stopOpacity={0.28 * fl} />
          <stop offset="100%" stopColor="#050608" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#fireGlow)" />
      {/* Seated Gopal Da (left of embers, elder forest guard cap & wool shawl) */}
      <g transform={`translate(${545 + gopalLean} 910)`}>
        <path d="M -55 -20 C -60 -130 -40 -215 15 -220 C 65 -220 78 -145 72 -25 Z" fill="#130d0b" />
        <path d="M -32 -180 Q 18 -175 64 -150 L 72 -115 Q 15 -140 -36 -140 Z" fill="#3a1c14" />
        <ellipse cx={22} cy={-248} rx={36} ry={40} fill="#18100d" />
        {/* Guard peaked cap */}
        <path d="M -14 -276 Q 22 -306 58 -276 L 76 -266 L -12 -266 Z" fill="#0c0e12" />
        {/* Warm fire rim glow on face & stretched hands */}
        <path d="M 48 -265 Q 62 -245 48 -222" stroke="#ffb057" strokeWidth={4} fill="none" opacity={0.7 * fl} />
        <path d="M 42 -135 Q 85 -140 112 -118" stroke="#18100d" strokeWidth={24} strokeLinecap="round" fill="none" />
      </g>
      {/* Campfire logs, dancing tongues & rising sparks */}
      <g transform="translate(760 885)">
        <rect x={-70} y={-8} width={140} height={24} rx={8} fill="#1c0f08" transform="rotate(-8)" />
        <rect x={-64} y={-4} width={132} height={22} rx={8} fill="#140b06" transform="rotate(9)" />
        {[
          { dx: -18, h: 95, c: '#ff5d1a' },
          { dx: 16, h: 112, c: '#ff7d24' },
          { dx: 0, h: 138, c: '#ffd46b' },
        ].map((f, i) => {
          const sway = Math.sin(t * 11 + i * 2) * 12;
          return (
            <path
              key={i}
              d={`M ${f.dx - 26} 4 Q ${f.dx - 18} ${-f.h * 0.6} ${f.dx + sway} ${-f.h * fl} Q ${f.dx + 22} ${-f.h * 0.55} ${f.dx + 26} 4 Z`}
              fill={f.c}
              opacity={0.82}
            />
          );
        })}
        {Array.from({ length: 16 }).map((_, i) => {
          const ph = ((t * (0.45 + (i % 3) * 0.2) + i * 0.17) % 1);
          const sx = Math.sin(ph * 7 + i) * 48 + (i - 8) * 6;
          const sy = -20 - ph * 340;
          return <circle key={i} cx={sx} cy={sy} r={2.2 * (1 - ph)} fill="#ffbb52" opacity={(1 - ph) * 0.85} />;
        })}
      </g>
      {/* Seated Raghav right of campfire embers */}
      <g transform="translate(975 915)">
        <path d="M -52 -20 C -58 -125 -40 -205 12 -210 C 58 -210 72 -135 66 -22 Z" fill="#0b101a" />
        <path d="M -68 -195 C -76 -160 -74 -105 -58 -85 L -36 -90 V -200 Z" fill="#080c14" />
        <path d="M -38 -130 Q -78 -135 -104 -116" stroke="#0c121e" strokeWidth={22} strokeLinecap="round" fill="none" />
        <path d="M -26 -218 C -34 -264 -8 -294 16 -290 C 42 -286 54 -256 44 -216 Z" fill="#0a0f18" />
        <path d="M -24 -265 Q -38 -245 -26 -222" stroke="#ffb55c" strokeWidth={3.5} fill="none" opacity={0.65 * fl} strokeLinecap="round" />
      </g>

      {/* Dark translucent checkpost survival rule card anchored cleanly right */}
      {ruleStage >= 1 && (
        <g transform="translate(1200 185)">
          <rect width={640} height={540} rx={22} fill="rgba(5,7,13,0.82)" stroke={warnRed > 0.2 ? '#e0242e' : '#32425e'} strokeWidth={3} />
          <text x={44} y={66} fontFamily="Mukta" fontWeight={800} fontSize={36} fill="#ffb86b">
            ⚠ चौकी के तीन सख़्त नियम
          </text>
          <line x1={44} y1={90} x2={596} y2={90} stroke="#28354c" strokeWidth={2} />
          <text x={44} y={148} fontFamily="Mukta" fontWeight={800} fontSize={31} fill="#eef4ff">
            01. रात 2 बजे खाई से रोने की आवाज़
          </text>
          <text x={44} y={192} fontFamily="Mukta" fontWeight={800} fontSize={31} fill="#ff666b">
            → टॉर्च कभी उधर मत घुमाना।
          </text>
          {ruleStage >= 2 && (
            <g>
              <line x1={44} y1={226} x2={596} y2={226} stroke="#28354c" strokeWidth={2} />
              <text x={44} y={280} fontFamily="Mukta" fontWeight={800} fontSize={31} fill="#eef4ff">
                02. शिकारी एक ही आवाज़ लूप में
              </text>
              <text x={44} y={324} fontFamily="Mukta" fontWeight={800} fontSize={31} fill="#ff666b">
                → मशीन की तरह दोहराता है।
              </text>
            </g>
          )}
          {warnRed > 0.05 && (
            <g opacity={warnRed}>
              <rect x={36} y={366} width={568} height={138} rx={14} fill="rgba(160,18,24,0.34)" stroke="#ff3b44" strokeWidth={2.5} />
              <text x={60} y={422} fontFamily="Mukta" fontWeight={800} fontSize={30} fill="#ff9a9e">
                03. और जिस पल वो रोना बंद हो—
              </text>
              <text x={60} y={472} fontFamily="Mukta" fontWeight={800} fontSize={34} fill="#ffffff">
                वो तेरे ठीक पीछे खड़ा है!
              </text>
            </g>
          )}
        </g>
      )}
    </g>
  );
};

// ---------- SCENE 3 (JS1): Widescreen Owl/Crow Wingspan Explosion ----------
export const Js1WingBurst16x9: React.FC<{ t: number; approach: number; burst: number }> = ({ t, approach, burst }) => {
  const ap = ease(clamp01(approach));
  const bu = ease(clamp01(burst));
  const swayX = Math.sin(t * 7) * 12 * (1 - bu);
  const beamSwirl = Math.sin(t * 14) * 5 + bu * -22;
  return (
    <g transform={`translate(960 540) scale(${lerp(1.03, 1.25, ap) + bu * 0.12}) translate(${-960 + swayX} -540)`}>
      <NightCanyonBg id="j1w" t={t} moonX={1520} moonY={175} mistAlpha={0.55} />
      {[200, 560, 1280, 1680].map((px, i) => (
        <PineTree key={i} x={px} y={880} h={640 + (i % 2) * 140} fill="#04070e" />
      ))}
      <MistBands id="j1w" t={t} y={740} alpha={0.6} />
      <ForestFloor id="j1w" t={t} y={820} lightX={860} lightY={860} seed={3} />
      {bu > 0.1 && <SoundPulse cx={1660} cy={460} t={t} active={bu} rate={1.3} />}
      <TorchCone id="j1w" t={t} ox={960} oy={1030} angleDeg={-112 + beamSwirl} len={1280} spreadDeg={21} power={bu > 0.4 ? 0.72 : 0.96} showLens={false} />
      {/* Raghav and Aman from behind, creeping forward into the beam, flinching on the burst. */}
      <TrekkerHero x={lerp(880, 900, ap)} y={1065} s={1.2} t={t} walk={(1 - bu) * 0.35} headTurn={bu > 0.1 ? 0.7 : -0.2} rim="#6f86aa" shiver={bu} />
      <TrekkerHero x={lerp(1110, 1090, ap)} y={1078} s={1.12} t={t} walk={(1 - bu) * 0.3} headTurn={bu > 0.1 ? 0.6 : 0.2} rim="#78a2d4" shiver={bu} armRaise={bu} />
      <NearForeground id="j1w" t={t} branch={false} />
      {/* Giant owl/night-bird erupting fast across beam with serrated wing feathers, ear tufts & lunging talons */}
      {bu > 0.02 && (
        <g>
          <g opacity={Math.min(1, bu * 5)} transform={`translate(${lerp(760, 1420, bu)} ${lerp(590, 250, bu)}) scale(${1.5 + bu * 1.05}) rotate(${lerp(-24, 12, bu)})`}>
            {/* Swooping jagged scalloped wings */}
            <path
              d={`M 0 0 C -130 ${-165 + Math.sin(t * 36) * 85} -305 ${-130 - Math.sin(t * 36) * 60} -450 18 L -395 45 L -375 28 L -330 56 L -295 36 L -240 62 L -190 42 L -115 58 L 0 42 L 115 58 L 190 42 L 240 62 L 295 36 L 330 56 L 375 28 L 395 45 L 450 18 C 305 ${-130 - Math.sin(t * 36) * 60} 130 ${-165 + Math.sin(t * 36) * 85} 0 0 Z`}
              fill="#020305"
            />
            {/* Hooked Owl Ear-Tufts, Head & Reaching Talons */}
            <path d="M -26 -38 L -38 -64 L -12 -46 L 12 -46 L 38 -64 L 26 -38 C 44 -14 38 20 0 28 C -38 20 -44 -14 -26 -38 Z" fill="#020305" />
            <path d="M -22 36 L -34 72 L -18 52 L -8 76 L 0 54 L 10 76 L 20 52 L 36 72 L 22 36 Z" fill="#010204" />
            <EyeShine x={0} y={-22} s={1.05} color="#ffd86a" gap={26} />
          </g>
          {/* Floating loose feathers spinning in beam turbulence */}
          {Array.from({ length: 8 }).map((_, i) => (
            <ellipse
              key={i}
              cx={lerp(720, 1250 + i * 70, bu)}
              cy={lerp(560, 220 + (i % 4) * 95, bu)}
              rx={16}
              ry={4}
              transform={`rotate(${t * 180 + i * 48} ${lerp(720, 1250 + i * 70, bu)} ${lerp(560, 220 + (i % 4) * 95, bu)})`}
              fill="#080c14"
              opacity={0.78}
            />
          ))}
        </g>
      )}
    </g>
  );
};

// ---------- SCENE 4: Panoramic Predator Canyon Mimics ----------
export const MimicCanyon16x9: React.FC<{ t: number; sweep: number; echoWave: number }> = ({ t, sweep, echoWave }) => {
  const sw = ease(clamp01(sweep));
  const ew = ease(clamp01(echoWave));
  const panAngle = -90 + Math.sin(sw * Math.PI * 1.6) * 34;
  return (
    <g transform={`translate(960 540) scale(${1.02 + sw * 0.06}) translate(-960 -540)`}>
      <NightCanyonBg id="mmw" t={t} moonX={960} moonY={155} mistAlpha={0.62} />
      <path d="M -20 180 L 420 440 L 320 960 L -20 1040 Z" fill="#050810" />
      <path d="M 1940 160 L 1480 450 L 1580 950 L 1940 1040 Z" fill="#04070e" />
      {[160, 480, 1440, 1760].map((px, i) => (
        <PineTree key={i} x={px} y={880} h={580} fill="#04070e" />
      ))}
      <MistBands id="mmw" t={t} y={760} alpha={0.65} />
      <ForestFloor id="mmw" t={t} y={820} seed={5} />
      {ew > 0.04 && (
        <g opacity={ew * 0.72}>
          {[0, 1, 2, 3].map((k) => {
            const p = (t * 0.65 + k * 0.25) % 1;
            return (
              <path
                key={k}
                d={`M ${430 + p * 300} ${420 - p * 80} Q 960 ${320 - Math.sin(p * Math.PI) * 80} ${1490 - p * 300} ${430 - p * 80}`}
                fill="none"
                stroke="#d64a52"
                strokeWidth={3.5 * (1 - p)}
                strokeDasharray="14 10"
                opacity={1 - p}
              />
            );
          })}
        </g>
      )}
      <TorchCone id="mmw" t={t} ox={960} oy={1040} angleDeg={panAngle} len={1360} spreadDeg={22} power={0.9} showLens={false} />
      {/* 1. Himalayan Fox left ridge */}
      <g opacity={clamp01((sw - 0.05) * 4)}>
        <path d="M 280 650 Q 345 570 405 610 L 434 592 L 420 626 Q 385 675 405 740 H 260 Z" fill="#030408" />
        <EyeShine x={392} y={608} s={0.9} color="#ffe082" gap={22} />
      </g>
      {/* 2. Leopard overhead high limb */}
      <g opacity={clamp01((sw - 0.28) * 4)}>
        <path d="M 1920 355 Q 1520 315 1290 385" stroke="#030509" strokeWidth={28} strokeLinecap="round" fill="none" />
        <path d="M 1400 325 Q 1485 275 1560 308 Q 1595 335 1560 365 Q 1525 440 1485 515 L 1468 505 Q 1492 415 1455 368 Q 1405 365 1380 345 Z" fill="#030407" />
        <EyeShine x={1405} y={342} s={0.95} color="#ffd060" gap={24} slit />
      </g>
      {/* 3. Striped hyena silhouette with sloped shoulders, upright ears & parting snout jaws */}
      <g opacity={clamp01((sw - 0.52) * 4)}>
        <path
          d="M 790 850 L 820 710 Q 860 645 925 655 L 950 618 L 968 652 L 992 622 L 1002 662 L 1068 686 L 1060 704 L 1018 712 L 1054 734 L 1005 748 Q 995 795 990 850 Z"
          fill="#020306"
        />
        <EyeShine x={995} y={678} s={0.95} color="#ffd86e" gap={22} slit />
      </g>
      {/* The two of them from behind, back to back, heads following the sweep. */}
      <TrekkerHero x={860} y={1070} s={1.15} t={t} headTurn={lerp(-0.7, 0.5, sw)} rim="#6f86aa" shiver={0.25} />
      <TrekkerHero x={1060} y={1080} s={1.1} t={t} headTurn={lerp(0.6, -0.4, sw)} rim="#78a2d4" shiver={0.3} />
      <NearForeground id="mmw" t={t} />
    </g>
  );
};

// ---------- SCENE 5: Trail Encirclement & Panic Shout ("कोई है?! बचाओ!!") ----------
export const AmbushTrail16x9: React.FC<{ t: number; trapProg: number; shout: number }> = ({ t, trapProg, shout }) => {
  const tp = ease(clamp01(trapProg));
  return (
    <g>
      <NightCanyonBg id="amw" t={t} moonX={960} moonY={155} mistAlpha={0.5} darkness={0.2} />
      {[120, 320, 1600, 1800].map((px, i) => (
        <PineTree key={i} x={px} y={880} h={680} fill="#03050b" />
      ))}
      <MistBands id="amw" t={t} y={700} alpha={0.55} />
      <ForestFloor id="amw" t={t} y={740} lightX={960} lightY={820} seed={7} />
      {/* Silver footpath narrowing straight away into darkness */}
      <path d="M 640 1080 L 905 725 L 1015 725 L 1280 1080 Z" fill="#101828" opacity={0.85} />
      {/* 4 creepy flanking bushes with red-amber eye pairs stepping out onto trail! */}
      {[
        { x: 590, y: 790, s: 1.0, tx: 760, ty: 825 },
        { x: 1320, y: 785, s: 1.0, tx: 1140, ty: 820 },
        { x: 380, y: 865, s: 1.25, tx: 630, ty: 895 },
        { x: 1560, y: 860, s: 1.25, tx: 1290, ty: 890 },
      ].map((p, idx) => {
        const cx = lerp(p.x, p.tx, tp);
        const cy = lerp(p.y, p.ty, tp);
        return (
          <g key={idx} transform={`translate(${cx} ${cy})`} opacity={clamp01(0.35 + tp * 0.65)}>
            {/* A rustling bush (leaf clumps) the eyes stare out of */}
            {[-46, -22, 0, 24, 48].map((bx, j) => (
              <ellipse key={j} cx={bx + noise2D(`ab${idx}${j}`, t * 2.2, j) * 4} cy={-8 - (j % 2) * 14} rx={30} ry={26} fill="#010204" />
            ))}
            <EyeShine x={0} y={-4} s={p.s} color="#ff5252" gap={24} slit />
          </g>
        );
      })}
      <TorchCone id="amw" t={t} ox={960} oy={1040} angleDeg={-90 + Math.sin(t * 9) * 16} len={1120} spreadDeg={24} power={0.9} showLens={false} />
      {/* Raghav and Aman on the path, backs to us, frozen between the eyes. */}
      <TrekkerHero x={900} y={1065} s={1.1} t={t} headTurn={Math.sin(t * 0.9) * 0.7} rim="#6f86aa" shiver={0.45} />
      <TrekkerHero x={1040} y={1075} s={1.05} t={t} headTurn={-Math.sin(t * 0.8) * 0.6} rim="#78a2d4" shiver={0.55} />
      {shout > 0.05 && <SoundPulse cx={960} cy={520} t={t} active={shout} rate={1.4} color="#ff7379" />}
      <NearForeground id="amw" t={t} branch={false} />
    </g>
  );
};

// ---------- SCENE 6 (JS2): Hollow Rotting Trunk — Razor Eyes + Claws Snapping Open ----------
export const HollowTrunkJs2_16x9: React.FC<{ t: number; focus: number; eyeSnap: number }> = ({ t, focus, eyeSnap }) => {
  const fc = ease(clamp01(focus));
  const es = clamp01(eyeSnap);
  return (
    <g transform={`translate(960 540) scale(${lerp(1.0, 1.18, fc) + es * 0.12}) translate(-960 -540)`}>
      <NightCanyonBg id="hjw" t={t} moonX={320} moonY={180} mistAlpha={0.38} darkness={0.45} />
      {[160, 420, 1520, 1780].map((px, i) => (
        <PineTree key={i} x={px} y={880} h={680} fill="#04060b" />
      ))}
      <ForestFloor id="hjw" t={t} y={830} lightX={960} lightY={960} seed={9} />
      {/* Gnarled massive deodar trunk */}
      <path d="M 610 1080 C 660 820 695 560 650 180 L 585 0 H 1335 L 1250 220 C 1210 560 1265 820 1310 1080 Z" fill="#0d0a08" />
      {Array.from({ length: 14 }).map((_, i) => (
        <path key={i} d={`M ${670 + i * 42} 20 Q ${690 + i * 40 + (i % 2 ? 18 : -18)} 520 ${660 + i * 44} 1070`} stroke="#19130f" strokeWidth={6} fill="none" opacity={0.7} />
      ))}
      {/* Splintered wood hollow opening */}
      <path
        d="M 960 225 L 1018 250 L 1060 302 L 1110 345 L 1090 422 L 1135 505 L 1115 588 L 1128 680 L 1082 775 L 1045 860 L 985 896 L 920 890 L 855 842 L 824 755 L 808 648 L 826 540 L 806 445 L 848 355 L 885 270 Z"
        fill="#010102"
      />
      <TorchCone id="hjw" t={t} ox={960} oy={1060} angleDeg={-90} len={1020} spreadDeg={22} power={lerp(0.55, 0.88, fc)} tint="#ffe5b8" showLens={false} />
      <path
        d="M 962 246 L 1010 268 L 1048 316 L 1090 356 L 1074 428 L 1114 506 L 1096 586 L 1108 674 L 1068 762 L 1034 840 L 982 872 L 924 868 L 868 824 L 838 742 L 824 644 L 840 542 L 822 454 L 860 368 L 892 288 Z"
        fill="#010102"
      />
      {es < 0.02 && <SoundPulse cx={960} cy={560} t={t} rate={1.0} color="#ff3842" active={fc} />}
      {es > 0.02 && (
        <g>
          <EyeShine x={960} y={505} s={1.85 * (0.7 + 0.3 * es)} blink={es} color="#fff0b8" gap={62} slit />
          <EyeShine x={872} y={675} s={1.25 * (0.7 + 0.3 * es)} blink={es} color="#ffd06a" gap={40} slit />
          <EyeShine x={1034} y={375} s={1.15 * (0.7 + 0.3 * es)} blink={es} color="#ff9d42" gap={36} slit />
          {[-1, 1].map((sd) => (
            <path
              key={sd}
              d={`M ${960 + sd * 140} 735 L ${960 + sd * 108} ${680 - es * 20} M ${960 + sd * 150} 768 L ${960 + sd * 114} ${718 - es * 20} M ${960 + sd * 144} 802 L ${960 + sd * 110} ${756 - es * 20}`}
              stroke="#010102"
              strokeWidth={16}
              strokeLinecap="round"
            />
          ))}
        </g>
      )}
    </g>
  );
};

// ---------- SCENE 7: Ground Sputtering Torch + Acoustic Loop Waveform Analyzer ----------
export const WaveformCheck16x9: React.FC<{ t: number; contrast: number }> = ({ t, contrast }) => {
  const ct = ease(clamp01(contrast));
  const botOp = 0.36 + ct * 0.64;
  const flick = Math.sin(t * 26) > -0.35 ? 0.54 : 0.16;
  const childPath = Array.from({ length: 56 })
    .map((_, i) => {
      const x = 440 + i * 19;
      const amp = Math.sin(i * 0.35 + t * 4) * (18 + ((i * 19) % 30)) * Math.abs(noise2D('wcw', i * 0.4, t * 0.8));
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(350 + amp).toFixed(1)}`;
    })
    .join(' ');
  const predCycle = [0, 6, 36, -48, 66, -62, 38, -16, 8, 2, 0, 0, 0, 0, 0, 0];
  const predPath = Array.from({ length: 56 })
    .map((_, i) => {
      const x = 440 + i * 19;
      const val = predCycle[(i - (Math.floor(t * 14) % 16) + 16) % 16];
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(635 + val * 0.95).toFixed(1)}`;
    })
    .join(' ');
  return (
    <g>
      <NightCanyonBg id="wcw" t={t} moonX={1580} moonY={180} mistAlpha={0.35} darkness={0.55} />
      {[120, 380, 1520, 1780].map((px, i) => (
        <PineTree key={i} x={px} y={880} h={640} fill="#04060b" />
      ))}
      <MistBands id="wcw" t={t} y={760} alpha={0.45} />
      <ForestFloor id="wcw" t={t} y={830} lightX={520} lightY={900} seed={11} />
      <TorchCone id="wcw" t={t} ox={320} oy={1010} angleDeg={-38} len={1280} spreadDeg={24} power={flick} showLens={false} />
      <g opacity={0.96}>
        <rect x={380} y={185} width={1160} height={600} rx={24} fill="rgba(5,9,17,0.86)" stroke="#2c3e5c" strokeWidth={3} />
        <text x={440} y={254} fontFamily="Mukta" fontWeight={800} fontSize={36} fill="#a8cdf5">
          असली बच्चा — हर सिसकी अलग (अनिश्चित लय)
        </text>
        <line x1={440} y1={350} x2={1480} y2={350} stroke="#233248" strokeWidth={2} />
        <path d={childPath} fill="none" stroke="#85baf2" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
        <g opacity={botOp}>
          <text x={440} y={530} fontFamily="Mukta" fontWeight={800} fontSize={38} fill="#ff545c">
            शिकारी नक़ल — 100% एक जैसी मशीनी लय ⚠
          </text>
          <line x1={440} y1={635} x2={1480} y2={635} stroke="#571f24" strokeWidth={2} />
          <path d={predPath} fill="none" stroke="#ff303c" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          {[440, 790, 1140].map((bx, i) => (
            <g key={i}>
              <rect x={bx} y={562} width={285} height={144} rx={10} fill="rgba(224,36,46,0.08)" stroke="#ff5c62" strokeWidth={2.8} strokeDasharray="8 6" opacity={0.85} />
              <text x={bx + 142} y={738} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={26} fill="#ff8489">
                LOOP #{i + 1} (IDENTICAL)
              </text>
            </g>
          ))}
        </g>
      </g>
    </g>
  );
};

// ---------- SCENE 8: Dead Silence, Gopal Walkie Static & Warm Breath Behind Neck ----------
export const WalkieSilence16x9: React.FC<{ t: number; radioOn: number; breathIn: number }> = ({ t, radioOn, breathIn }) => {
  const bi = ease(clamp01(breathIn));
  const lensX = 1140 + (40 + Math.cos((-12 * Math.PI) / 180) * 59) * 1.35;
  const lensY = 1040 + (-192 + Math.sin((-12 * Math.PI) / 180) * 49) * 1.35;
  return (
    <g transform={`translate(960 540) scale(${1.03 + bi * 0.1}) translate(-960 -540)`}>
      <NightCanyonBg id="sbw" t={t * 0.08} moonX={1580} moonY={190} mistAlpha={0.25} darkness={0.6} />
      {[120, 1780].map((px, i) => (
        <PineTree key={i} x={px} y={960} h={820} fill="#020306" />
      ))}
      {/* Dead silence: the floor's ferns barely move (time slowed to a crawl here). */}
      <ForestFloor id="sbw" t={t * 0.08} y={840} lightX={1500} lightY={950} seed={13} />
      <TorchCone id="sbw" t={t} ox={lensX} oy={lensY} angleDeg={-12} len={720} spreadDeg={15} power={0.42} />
      <TrekkerHero x={1140} y={1040} s={1.35} t={t} walk={0} headTurn={0.65} breath={false} rim="#536888" torchAngleDeg={-12} />
      {/* Emergency walkie static widget on lower-left */}
      {radioOn > 0.05 && (
        <g transform="translate(140 610)" opacity={radioOn}>
          <rect width={430} height={150} rx={18} fill="rgba(7,12,20,0.88)" stroke="#f5a623" strokeWidth={3} />
          <circle cx={42} cy={46} r={10} fill={Math.sin(t * 20) > 0 ? '#ff3b3b' : '#4a1212'} />
          <text x={68} y={55} fontFamily="Consolas, monospace" fontWeight={700} fontSize={28} fill="#ffcf70">
            CH-4 · GOPAL DA (LIVE)
          </text>
          <text x={32} y={105} fontFamily="Mukta" fontWeight={800} fontSize={30} fill="#ffffff">
            “ऊपर रोशनी मार… पलट मत!”
          </text>
        </g>
      )}
      {bi > 0.02 && (
        <g opacity={bi * 0.6}>
          {[0, 1, 2].map((i) => {
            const p = (t * 0.45 + i * 0.33) % 1;
            const bx = lerp(1760, 1140, p);
            const by = 660 - p * 45 + Math.sin(p * 6 + i) * 10;
            return <ellipse key={i} cx={bx} cy={by} rx={65 + p * 85} ry={24 + p * 30} fill="#aebfd8" opacity={(1 - p) * 0.45} />;
          })}
          <path d={`M 1920 380 Q ${1720 - bi * 180} 540 ${1780 - bi * 110} 760 L 1920 880 Z`} fill="#010103" opacity={bi} />
        </g>
      )}
    </g>
  );
};

// ---------- SCENE 9 (JS3 CLIMAX): Colossal 14-Ft Imposing Predator Towering Over Tiny Raghav ----------
export const ImposingReveal16x9: React.FC<{ t: number; tiltUp: number; loom: number; slam: number }> = ({
  t, tiltUp, loom, slam,
}) => {
  const tu = ease(clamp01(tiltUp));
  const lm = ease(clamp01(loom));
  const sl = ease(clamp01(slam));
  const strobe = sl > 0.12 ? 1 : (Math.sin(t * 42) + Math.cos(t * 27) > -0.4 ? 0.92 : 0.25);
  const beamAng = lerp(-16, -70, tu);
  const chestHeave = Math.sin(t * 3.8) * 10;
  // Vertical gimbal tilt: starts low at shins (panY +210), sweeps dramatically skyward onto 14-ft horned head!
  const camY = lerp(210, -24, tu) - sl * 16;

  return (
    <g transform={`translate(960 540) scale(${1.02 + lm * 0.08 + sl * 0.06}) translate(-960 ${-540 + camY})`}>
      <defs>
        <radialGradient id="wimpBack" cx={1210} cy={460} r={680} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={sl > 0.12 ? '#e0242e' : '#a8222a'} stopOpacity={0.82 + sl * 0.16} />
          <stop offset="40%" stopColor="#6a1017" stopOpacity={0.56} />
          <stop offset="76%" stopColor="#12070d" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#020306" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="wimpFog">
          <stop offset="0%" stopColor="#3c0e14" stopOpacity={0.85} />
          <stop offset="100%" stopColor="#050204" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-120} y={-360} width={2160} height={1800} fill="#020306" />
      <circle cx={1210} cy={380} r={240 + sl * 50} fill="#d2e0f6" opacity={0.28 + lm * 0.12} />
      <circle cx={1210} cy={460} r={680} fill="url(#wimpBack)" />
      {/* Wide flanking pine silhouettes so 14-ft scale reads instantly against full forest canopy */}
      {[120, 320, 1640, 1820].map((px, i) => (
        <PineTree key={i} x={px} y={960} h={640 + (i % 2) * 140} fill="#040509" sway={i < 2 ? -4 : 4} />
      ))}
      <rect y={870} width={1920} height={210} fill="#010103" />

      {/* 14-FT COLOSSAL JAGGED-HORNED PREDATOR TOWERING RIGHT SIDE OVER RIDGE */}
      <g transform={`translate(1210 980) scale(${lerp(0.88, 0.96, lm)})`} opacity={clamp01(0.55 + tu * 0.45)}>
        {/* Towering multi-pronged stag/branch horns reaching upper edge */}
        <path
          d={`M -52 ${-820 + chestHeave} C -105 -905 -210 -950 -235 -1035 C -185 -975 -135 -935 -100 -920 C -130 -995 -120 -1060 -85 -1110 C -92 -1015 -58 -910 -30 -835 Z
             M 52 ${-820 + chestHeave} C 105 -905 210 -950 235 -1035 C 185 -975 135 -935 100 -920 C 130 -995 120 -1060 85 -1110 C 92 -1015 58 -910 30 -835 Z`}
          fill="#010103"
        />
        {/* Monumental hunched upper torso tapering organically into fog */}
        <path
          d={`M -180 ${-730 + chestHeave} L -145 ${-795 + chestHeave} L -108 ${-780 + chestHeave} L -72 ${-835 + chestHeave} L 0 ${-855 + chestHeave} L 72 ${-835 + chestHeave} L 108 ${-780 + chestHeave} L 145 ${-795 + chestHeave} L 180 ${-730 + chestHeave}
             C 192 -620 148 -460 135 -310 L 165 0 H -165 L -135 -310 C -148 -460 -192 -620 -180 ${-730 + chestHeave} Z`}
          fill="#010103"
        />
        {/* Bark-like ridges down the torso, ribs under a faint red rim, the outline catching the red glow. */}
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={`bk${i}`} d={`M ${-150 + i * 37} ${-760 + chestHeave} q ${i % 2 ? 14 : -14} 360 ${i % 3 ? 6 : -6} 740`} stroke="#0b0a0f" strokeWidth={5} fill="none" />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={`rb${i}`} d={`M -130 ${-640 + i * 46 + chestHeave * 0.6} Q 0 ${-600 + i * 46 + chestHeave * 0.6} 130 ${-640 + i * 46 + chestHeave * 0.6}`} stroke="#3a0d12" strokeWidth={6} fill="none" opacity={0.55 + sl * 0.3} />
        ))}
        <path
          d={`M -180 ${-730 + chestHeave} L -145 ${-795 + chestHeave} L -108 ${-780 + chestHeave} L -72 ${-835 + chestHeave} L 0 ${-855 + chestHeave} L 72 ${-835 + chestHeave} L 108 ${-780 + chestHeave} L 145 ${-795 + chestHeave} L 180 ${-730 + chestHeave} C 192 -620 148 -460 135 -310`}
          stroke="#a0222c" strokeWidth={4} fill="none" opacity={0.35 + sl * 0.4}
        />
        {/* Grey moss hanging off the antlers, swaying */}
        {[[-150, -950], [150, -950], [-95, -1040], [95, -1040], [-200, -1000], [200, -1000]].map(([mx, my], i) => {
          const s2 = noise2D(`imm${i}`, t * 0.7, i) * 18;
          const len = 120 + (i % 3) * 50;
          return <path key={`ms${i}`} d={`M ${mx} ${my + chestHeave} q ${s2} ${len * 0.5} ${s2 * 1.6} ${len}`} stroke="#2a2f2c" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.8} />;
        })}
        {/* Spindly wide-arcing clawed arms */}
        <path d={`M -165 ${-745 + chestHeave} C -315 -660 -350 -460 -295 -220 L -255 -140 L -285 -180 L -275 -105 L -320 -175 L -338 -110 C -368 -395 -335 -645 -210 ${-770 + chestHeave} Z`} fill="#010103" />
        <path d={`M 165 ${-745 + chestHeave} C 315 -660 350 -460 295 -220 L 255 -140 L 285 -180 L 275 -105 L 320 -175 L 338 -110 C 368 -395 335 -645 210 ${-770 + chestHeave} Z`} fill="#010103" />
        {/* Cranium + glowing red slit eyes glaring straight down at Raghav */}
        <g transform={`translate(-18 ${-735 + chestHeave})`}>
          <path d="M -68 -115 L -115 -185 L -38 -132 L 0 -142 L 38 -132 L 115 -185 L 68 -115 C 102 -62 96 -12 58 34 L 28 60 H -28 L -58 34 C -96 -12 -102 -62 -68 -115 Z" fill="#010103" />
          <EyeShine x={0} y={-62} s={1.55 * (0.85 + sl * 0.2)} blink={tu > 0.35 ? clamp01((tu - 0.35) * 3) : 0} color={sl > 0.15 ? '#ff3a34' : '#ffcf66'} gap={54} slit />
          <g opacity={0.28 + sl * 0.18}>
            {[0, 1].map((k) => {
              const p = (t * 0.72 + k * 0.5) % 1;
              return <path key={k} d={`M ${-12 + k * 24} 64 Q ${-65 * p - 15} ${140 + p * 85} ${-130 * p - 40} ${210 + p * 120}`} stroke="#a8363e" strokeWidth={24 + p * 28} strokeLinecap="round" fill="none" opacity={(1 - p) * 0.6} />;
            })}
          </g>
        </g>
      </g>

      <ellipse cx={1210} cy={960} rx={580} ry={125} fill="url(#wimpFog)" opacity={0.86} />
      <TorchCone id="wimp" t={t} ox={690} oy={825} angleDeg={beamAng} len={1360} spreadDeg={22} power={strobe * 0.55} tint={sl > 0.2 ? '#ffdad6' : '#ffeac2'} showLens={false} />
      {/* Tiny ankle-high frozen Raghav for colossal scale */}
      <g transform="translate(650 960)">
        <TrekkerHero x={0} y={0} s={0.82} t={t} walk={0} headTurn={0.45} breath={false} rim={sl > 0.15 ? '#c44a52' : '#7b92b5'} torchAngleDeg={beamAng} />
      </g>
    </g>
  );
};

// ---------- SCENE 10: Dawn Rescue & Twin-Track Mud Revelation + Final Horizon Eyes Twist ----------
export const DawnTracksAndHorizon16x9: React.FC<{
  t: number;
  mode: 'jeep' | 'tracks' | 'horizon';
  prog: number;
  eyesRise?: number;
  loopSound?: number;
}> = ({ t, mode, prog: p, eyesRise = 0, loopSound = 0 }) => {
  const e = ease(clamp01(p));
  if (mode === 'jeep') {
    const sweep = e;
    return (
      <g>
        <NightCanyonBg id="jp" t={t} moonX={420} moonY={190} mistAlpha={0.62} darkness={0.1} />
        {[120, 480, 1460, 1780].map((px, i) => (
          <PineTree key={i} x={px} y={880} h={640} fill="#04070e" />
        ))}
        <rect y={810} width={1920} height={270} fill="#04060b" />
        {/* Sweeping twin bright amber-white switchback jeep high-beams from right bend */}
        <TorchCone id="jp1" t={t} ox={1840} oy={780} angleDeg={lerp(-160, -172, sweep)} len={1780} spreadDeg={15} power={0.95} tint="#fff5db" showLens />
        <TorchCone id="jp2" t={t} ox={1840} oy={835} angleDeg={lerp(-162, -174, sweep)} len={1780} spreadDeg={15} power={0.9} tint="#fff5db" showLens />
        {/* Hulking creature melting rapidly backward into pines on left */}
        <g transform={`translate(${lerp(920, 260, sweep)} 940) scale(${lerp(0.95, 0.72, sweep)})`} opacity={1 - sweep * 0.85}>
          <path d="M -90 -520 Q 0 -640 90 -520 L 140 0 H -140 Z" fill="#010103" />
          <EyeShine x={0} y={-500} s={1.15} color="#ff4a44" gap={44} slit />
        </g>
        <TrekkerHero x={1180} y={960} s={0.95} t={t} headTurn={-0.6} rim="#ffe4b8" />
      </g>
    );
  }

  if (mode === 'tracks') {
    const pan = lerp(0, -140, e);
    return (
      <g transform={`translate(${pan} 0)`}>
        <defs>
          <linearGradient id="mudBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121926" />
            <stop offset="100%" stopColor="#090c14" />
          </linearGradient>
        </defs>
        <rect width={2200} height={1080} fill="url(#mudBg)" />
        {/* Frosty gravel footpath rim + muddy off-trail slope */}
        <path d="M 0 180 H 2200" stroke="#2c3a50" strokeWidth={8} strokeDasharray="30 22" opacity={0.5} />
        {Array.from({ length: 24 }).map((_, i) => (
          <ellipse key={i} cx={(i * 213) % 2100} cy={220 + ((i * 157) % 800)} rx={32 + (i % 4) * 14} ry={12 + (i % 3) * 5} fill="#06090f" opacity={0.45} />
        ))}
        {/* LEFT SIDE: normal leopard pugmarks */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${380 + i * 185} ${690 - i * 85}) rotate(-28)`}>
            <ellipse rx={28} ry={22} fill="#03050a" />
            {[-20, -7, 7, 20].map((dx, j) => (
              <circle key={j} cx={dx} cy={-30 + (j === 0 || j === 3 ? 6 : 0)} r={7} fill="#03050a" />
            ))}
          </g>
        ))}
        <text x={330} y={840} fontFamily="Mukta" fontWeight={800} fontSize={36} fill="#93aed4">
          तेंदुए के सामान्य पंजे
        </text>
        {/* RIGHT SIDE: CHILLING 18-INCH UPRIGHT TWO-LEGGED MONSTROUS MUD FOOTPRINTS */}
        {e > 0.2 && [0, 1].map((i) => (
          <g key={i} transform={`translate(${1260 + i * 270} ${655 - i * 165}) rotate(${-12 + i * 7})`} opacity={clamp01((e - 0.2) * 3)}>
            {/* Mud displacement ridge rim + sunken anatomical elongated claw-foot sole */}
            <path d="M -34 98 C -46 38 -52 -10 -66 -75 C -70 -104 -32 -128 0 -126 C 32 -128 70 -104 66 -75 C 52 -10 46 38 34 98 C 20 124 -20 124 -34 98 Z" fill="#182132" opacity={0.45} transform="scale(1.1)" />
            <path d="M -28 92 C -38 32 -44 -14 -56 -72 C -58 -96 -26 -116 0 -114 C 26 -116 58 -96 56 -72 C 44 -14 38 32 28 92 C 16 114 -16 114 -28 92 Z" fill="#010103" />
            {/* 4 deep tapered talon gouges slicing mud forward */}
            {[[-42, -98, -64, -192], [-15, -110, -24, -214], [15, -110, 24, -214], [42, -98, 64, -192]].map(([x0, y0, xt, yt], j) => (
              <path key={j} d={`M ${x0 - 8} ${y0} L ${xt} ${yt} L ${x0 + 8} ${y0} Z`} fill="#010103" />
            ))}
          </g>
        ))}
        {e > 0.35 && (
          <text x={1150} y={885} fontFamily="Mukta" fontWeight={800} fontSize={40} fill="#ff4d54" opacity={clamp01((e - 0.35) * 3)}>
            ⚠ दो पैरों के 18-इंच नुकीले निशान!
          </text>
        )}
      </g>
    );
  }

  // mode === 'horizon': Checkpost window framing open central sky as colossal horned predator & crimson eyes eclipse the pine ridge!
  const rise = ease(clamp01(eyesRise));
  return (
    <g>
      <defs>
        <radialGradient id="hrzRed" cx={960} cy={430} r={620} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9e141c" stopOpacity={0.55 * rise} />
          <stop offset="65%" stopColor="#2c0910" stopOpacity={0.28 * rise} />
          <stop offset="100%" stopColor="#050810" stopOpacity={0} />
        </radialGradient>
      </defs>
      <NightCanyonBg id="hrz" t={t} moonX={1520} moonY={220} mistAlpha={0.6} dawn={0.28} />
      <rect width={1920} height={1080} fill="url(#hrzRed)" />
      {[180, 410, 680, 1240, 1510, 1750].map((px, i) => (
        <PineTree key={i} x={px} y={860} h={490 + (i % 3) * 65} fill="#04070e" sway={noise2D(`hw${i}`, t * 0.3, 0)} />
      ))}
      <SoundPulse cx={340} cy={420} t={t} active={loopSound} rate={1.15} color="#ff3b42" />
      <SoundPulse cx={1580} cy={390} t={t} active={loopSound} rate={1.15} color="#ff3b42" />

      {/* It is not alone: pairs of red eyes open along the whole tree line as it rises. */}
      {[[260, 760], [520, 790], [760, 770], [1180, 780], [1420, 760], [1660, 790], [380, 700], [1560, 705]].map(([ex, ey], i) => {
        const open = clamp01((rise - 0.15 - (i % 4) * 0.12) * 3);
        const bl = Math.sin(t * 1.3 + i * 1.7) > -0.92 ? 1 : 0.1;
        return <EyeShine key={`he${i}`} x={ex} y={ey} s={0.7} blink={open * bl} color="#ff2a2a" gap={22} slit />;
      })}
      {/* COLOSSAL GNARLED-ANTLER PREDATOR SILHOUETTE & CRIMSON EYES RISING HIGH OVER RIDGE LINE! */}
      <g transform={`translate(960 ${lerp(820, 445, rise)}) scale(${1 + Math.sin(t * 2.1) * 0.015}) rotate(${noise2D('hzr', t * 0.25, 0) * 2.5})`} opacity={clamp01(0.22 + rise * 0.78)}>
        <path
          d="M -68 -85 C -140 -175 -265 -215 -315 -310 C -250 -240 -185 -205 -140 -192 C -178 -268 -165 -335 -125 -390 C -130 -290 -88 -180 -45 -96 Z
             M 68 -85 C 140 -175 265 -215 315 -310 C 250 -240 185 -205 140 -192 C 178 -268 165 -335 125 -390 C 130 -290 88 -180 45 -96 Z"
          fill="#010103"
        />
        <path
          d="M -410 580 C -360 220 -310 55 -220 -55 L -160 -135 L -78 -115 L 0 -152 L 78 -115 L 160 -135 L 220 -55 C 310 55 360 220 410 580 Z"
          fill="#010103"
        />
        <EyeShine x={0} y={-28} s={2.75} blink={clamp01(0.2 + rise * 0.8)} color="#ff2a2a" gap={96} slit />
        {/* Red rim on its outline and breath rolling down the ridge */}
        <path d="M -410 580 C -360 220 -310 55 -220 -55 L -160 -135 L -78 -115 L 0 -152 L 78 -115 L 160 -135 L 220 -55 C 310 55 360 220 410 580" stroke="#b01e28" strokeWidth={5} fill="none" opacity={0.25 + rise * 0.35} />
        {[0, 1, 2].map((k) => {
          const p = (t * 0.35 + k * 0.33) % 1;
          return <ellipse key={k} cx={-40 + k * 40 + p * 60} cy={40 + p * 160} rx={70 + p * 140} ry={26 + p * 40} fill="#c9a6a8" opacity={(1 - p) * 0.12 * rise} />;
        })}
      </g>
      {/* Rolling crimson window mist across lower exterior glass sill */}
      <ellipse cx={640 + ((t * 32) % 480)} cy={610} rx={520} ry={65} fill="#8a1a22" opacity={0.14 * rise} />

      <rect y={820} width={1920} height={260} fill="#020307" />
      {/* Interior checkpost window frame (center upper sky clean, two survivors wide at edges watching!) */}
      <path d="M 0 0 H 1920 V 1080 H 0 Z M 130 75 V 875 H 1790 V 75 Z" fillRule="evenodd" fill="#030407" />
      <rect x={954} y={75} width={12} height={800} fill="#030407" opacity={0.75} />
      <rect x={130} y={595} width={1660} height={10} fill="#030407" opacity={0.75} />
      {/* Left foreground Gopal Da silhouette (ranger cap + warm lantern rim) */}
      <g transform="translate(360 920)" opacity={0.96}>
        <path d="M -95 0 C -105 -125 -70 -200 0 -205 C 70 -200 105 -125 95 0 Z" fill="#020305" stroke="#c86b3a" strokeWidth={2.5} strokeOpacity={0.4} />
        <ellipse cx={0} cy={-236} rx={44} ry={48} fill="#020305" />
        <path d="M -46 -266 Q 0 -300 46 -266 L 74 -254 H -44 Z" fill="#020305" stroke="#c86b3a" strokeWidth={2} strokeOpacity={0.45} />
      </g>
      {/* Right foreground Raghav hooded parka silhouette */}
      <g transform="translate(1560 920)" opacity={0.96}>
        <path d="M -90 0 C -98 -120 -65 -195 0 -198 C 65 -195 98 -120 90 0 Z" fill="#020305" stroke="#c86b3a" strokeWidth={2.5} strokeOpacity={0.4} />
        <path d="M -46 -202 C -54 -255 -22 -288 8 -284 C 38 -280 54 -248 44 -202 Z" fill="#020305" stroke="#c86b3a" strokeWidth={2} strokeOpacity={0.45} />
      </g>
    </g>
  );
};
