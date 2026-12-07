// Story 9 ("आईना मत देखना") scene art. 1080x1920 SVG, night only.
// Palette: indigo night, warm lantern amber (humans), cold blue (reflections / glass), crimson only on threats.
// Visual law (bible): humans half-lit + warm; reflections cold, a beat behind; Dada ji's face is never shown whole.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { Diya, OldWomanSilhouette } from './props';
import { Lantern } from './ut';

export const S9_AMBER = '#E8A33D';
export const S9_RED = '#B3121B';
export const S9_GLASS = '#7fa6c9';
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const nz = (k: string, t: number) => noise2D(k, t, 0);

// ---------- primitives ----------

// Teen boy head + shoulders seen from the front. eyes 0 = closed, 1 = open. stare 0..1 = eyes catch light.
export const S9BoyFace: React.FC<{
  x: number;
  y: number;
  s?: number;
  eyes?: number;
  stare?: number;
  fill?: string;
  rim?: string;
  mouth?: number;
  grin?: number;
}> = ({ x, y, s = 1, eyes = 1, stare = 0, fill = '#16222f', rim = S9_GLASS, mouth = 0, grin = 0 }) => {
  const ey = 6 * c01(eyes);
  const g = c01(grin);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* shoulders */}
      <path d="M -260 420 C -240 300 -150 250 -80 230 L 80 230 C 150 250 240 300 260 420 Z" fill={fill} stroke={rim} strokeOpacity={0.35} strokeWidth={3} />
      {/* neck */}
      <path d="M -48 150 L -52 240 L 52 240 L 48 150 Z" fill={fill} />
      {/* head */}
      <path
        d="M -112 -40 C -118 -150 -60 -205 0 -205 C 60 -205 118 -150 112 -40 C 110 40 80 130 0 165 C -80 130 -110 40 -112 -40 Z"
        fill={fill}
        stroke={rim}
        strokeOpacity={0.45}
        strokeWidth={3}
      />
      {/* messy hair */}
      <path d="M -122 -60 C -140 -170 -60 -235 10 -228 C 90 -226 140 -170 124 -64 C 108 -110 70 -150 20 -150 C -20 -128 -70 -150 -122 -60 Z" fill="#0a0f16" />
      {/* eyes */}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * 44} -18)`}>
          {eyes > 0.08 ? (
            <>
              <path d={`M -24 0 Q 0 ${-ey * 2.6} 24 0 Q 0 ${ey * 2.6} -24 0 Z`} fill={stare > 0.05 ? '#dfe9f2' : '#9fb4c7'} opacity={0.55 + 0.45 * stare} />
              <circle cx={0} cy={0} r={Math.max(1, ey * 1.4 * (1 - 0.7 * g))} fill="#04070b" />
              {stare > 0.05 && <circle cx={4} cy={-3} r={3} fill="#fff" opacity={stare} />}
            </>
          ) : (
            <path d="M -24 0 Q 0 6 24 0" stroke="#9fb4c7" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
          )}
        </g>
      ))}
      {/* nose + mouth */}
      <path d="M 0 0 L -8 52 L 6 56" stroke="#5f7a92" strokeWidth={3} fill="none" opacity={0.5} />
      {g < 0.02 ? (
        <path d={`M -26 92 Q 0 ${100 + mouth * 22} 26 92`} stroke="#5f7a92" strokeWidth={4} fill="none" opacity={0.6} />
      ) : (
        // the reflection's smile: stretches past where a mouth can go, corners pulled up toward the eyes,
        // an old man's yellowed teeth with gaps (not Kabir's), skin tearing thin at the corners. No blood.
        <g>
          <path
            d={`M ${-26 - 70 * g} ${92 - 70 * g} Q 0 ${100 + 70 * g} ${26 + 70 * g} ${92 - 70 * g} Q 0 ${100 + 20 * g} ${-26 - 70 * g} ${92 - 70 * g} Z`}
            fill="#020304"
            stroke="#5f7a92"
            strokeWidth={3}
            strokeOpacity={0.7}
          />
          {Array.from({ length: 11 }).map((_, i) => {
            // hang each tooth from the upper lip curve (quadratic: corners at yc, control at 100 + 20g)
            const W = 26 + 70 * g, yc = 92 - 70 * g, cy = 100 + 20 * g;
            const tau = 0.08 + (i / 10) * 0.84;
            const tx = -W + 2 * W * tau;
            const ty = (1 - tau) * (1 - tau) * yc + 2 * tau * (1 - tau) * cy + tau * tau * yc;
            return i === 3 || i === 8 ? null : (
              <rect key={i} x={tx - 6} y={ty - 1} width={11} height={14 * g + 3} rx={2} fill="#b8ae8c" opacity={0.85} />
            );
          })}
          {[-1, 1].map((sd) => (
            <path key={sd} d={`M ${sd * (26 + 70 * g)} ${92 - 70 * g} l ${sd * 14 * g} ${-18 * g} M ${sd * (26 + 62 * g)} ${92 - 60 * g} l ${sd * 16 * g} ${-6 * g}`} stroke="#7c95ab" strokeWidth={2} opacity={0.7 * g} />
          ))}
        </g>
      )}
    </g>
  );
};

// A tall framed mirror. cover 0..1 = how much of it the white cloth still hides (1 = fully covered, cloth slid down
// from the top as it drops). The reflection slot (children) is drawn in the exposed glass, cold blue.
export const S9Mirror: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  t: number;
  id: string;
  cover?: number;
  sway?: number;
  ropeTied?: boolean;
  light?: number;
  ropePull?: number;
  children?: React.ReactNode;
}> = ({ x, y, w = 360, h = 820, t, id, cover = 1, sway = 0, ropeTied = true, light = 0.7, ropePull = 0, children }) => {
  const rp = c01(ropePull);
  const sag = lerp(0.6, 0.53, rp) + rp * 0.006 * Math.sin(t * 60);
  const clothTop = (1 - c01(cover)) * h; // cloth slides down
  const sw = sway * (10 * Math.sin(t * 1.3) + 6 * nz(`${id}sw`, t * 0.8));
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={`mclip-${id}`}>
          <rect x={-w / 2} y={0} width={w} height={h} />
        </clipPath>
        <linearGradient id={`mglass-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0d1824" />
          <stop offset="55%" stopColor="#060b12" />
          <stop offset="100%" stopColor="#101c2a" />
        </linearGradient>
      </defs>
      {/* carved frame */}
      <rect x={-w / 2 - 34} y={-34} width={w + 68} height={h + 68} rx={18} fill="#1c120a" stroke="#3a2614" strokeWidth={6} />
      <path d={`M ${-w / 2 - 20} -34 Q 0 -110 ${w / 2 + 20} -34`} fill="#1c120a" stroke="#3a2614" strokeWidth={6} />
      {/* glass + reflection */}
      <g clipPath={`url(#mclip-${id})`}>
        <rect x={-w / 2} y={0} width={w} height={h} fill={`url(#mglass-${id})`} />
        <g opacity={0.95}>{children}</g>
        <path d={`M ${-w / 2} ${h * 0.15} L ${w / 2} ${h * -0.1} L ${w / 2} ${h * 0.05} L ${-w / 2} ${h * 0.3} Z`} fill="#bcd3e8" opacity={0.05} />
      </g>
      {/* the white cloth */}
      {cover > 0.01 && (
        <g transform={`translate(0 ${clothTop})`}>
          <path
            d={`M ${-w / 2 - 50} 0 C ${-w / 4} ${-26 + sw} ${w / 4} ${-26 - sw} ${w / 2 + 50} 0
               L ${w / 2 + 70 + sw} ${h - clothTop + 70} C ${w / 4} ${h - clothTop + 40} ${-w / 4} ${h - clothTop + 90} ${-w / 2 - 70 + sw} ${h - clothTop + 70} Z`}
            fill="#c9cdd0"
            opacity={0.18 + 0.62 * light}
          />
          {[-0.3, -0.05, 0.22, 0.4].map((f, i) => (
            <path
              key={i}
              d={`M ${f * w} 10 C ${f * w + sw} ${(h - clothTop) * 0.4} ${f * w - sw * 0.6} ${(h - clothTop) * 0.7} ${f * w + 12} ${h - clothTop + 60}`}
              stroke="#7d8389"
              strokeWidth={6}
              fill="none"
              opacity={0.35 * light}
            />
          ))}
          {ropeTied && clothTop < h * 0.4 && (
            <path d={`M ${-w / 2 - 60} ${h * 0.55 - clothTop} Q 0 ${h * sag - clothTop} ${w / 2 + 60} ${h * 0.55 - clothTop}`} stroke={rp > 0.05 ? '#8a5e34' : '#6b4a2a'} strokeWidth={9 + rp * 3} fill="none" opacity={0.85} />
          )}
        </g>
      )}
    </g>
  );
};

// An old palm pressing flat against glass from the other side: spread fingers, silver ring with a red stone.
export const S9GlassHand: React.FC<{ x: number; y: number; s?: number; press?: number; rot?: number }> = ({ x, y, s = 1, press = 1, rot = 0 }) => {
  const p = c01(press);
  const r = c01(rot);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (0.75 + 0.25 * p)})`} opacity={0.25 + 0.75 * p}>
      <path
        d="M -70 140 C -95 80 -100 20 -92 -30 L -120 -150 C -126 -176 -96 -184 -88 -160 L -60 -60
           L -62 -210 C -62 -238 -30 -238 -30 -210 L -24 -70 L -8 -232 C -6 -260 28 -258 26 -230 L 18 -70
           L 44 -206 C 50 -232 80 -226 74 -198 L 54 -50 L 92 -120 C 106 -142 132 -128 120 -104 L 76 30
           C 66 80 44 120 30 150 Z"
        fill="#c2cdd6"
        opacity={0.85}
        stroke="#e8f0f6"
        strokeWidth={3}
      />
      {/* knuckle creases + flattened pads (pressed on glass) */}
      {[[-44, -150], [-6, -170], [36, -150], [80, -96], [-100, -130]].map(([cx, cy], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={13} ry={18} fill="#f4f8fb" opacity={0.55 * p} />
      ))}
      <path d="M -60 40 Q -10 70 50 30" stroke="#7d8a95" strokeWidth={3} fill="none" opacity={0.6} />
      {/* four days in the ground: grey-green mottling, long cracked yellow nails grown past the fingertips */}
      {r > 0.01 && (
        <g opacity={r}>
          {[[-60, -20, 26], [10, -10, 34], [-20, 60, 22], [50, -120, 16], [-90, -90, 14], [30, 90, 18]].map(([cx, cy, rr], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx={rr} ry={rr * 0.7} fill="#5d6b58" opacity={0.55} />
          ))}
          {[[-104, -168, -112, -236], [-46, -232, -48, -300], [9, -254, 12, -326], [61, -226, 72, -292], [112, -128, 136, -176]].map(([x1, y1, x2, y2], i) => (
            <path key={i} d={`M ${x1 - 7} ${y1} Q ${(x1 + x2) / 2 + 10} ${(y1 + y2) / 2} ${x2} ${y2} L ${x1 + 7} ${y1} Z`} fill="#7d6c3a" stroke="#2e2510" strokeWidth={2} />
          ))}
          <path d="M -40 -60 q 30 20 70 -4 M -30 0 q 40 18 80 -8" stroke="#46523f" strokeWidth={3} fill="none" opacity={0.7} />
        </g>
      )}
      {/* silver ring, red stone (Dada ji) */}
      <rect x={-6} y={-112} width={28} height={14} rx={6} fill="#d8dde2" stroke="#6b737a" strokeWidth={2} />
      <circle cx={8} cy={-105} r={7} fill={S9_RED} />
      {/* breath fog around the palm */}
      <ellipse cx={0} cy={-40} rx={170} ry={210} fill="#dbe7f0" opacity={0.08 * p} />
    </g>
  );
};

// A smartphone, seen face-on. screen 0..1 = backlight. Reflection content goes in children (cold, dim).
export const S9Phone: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  screen?: number;
  id: string;
  children?: React.ReactNode;
}> = ({ x, y, s = 1, rot = 0, screen = 0, id, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <defs>
      <clipPath id={`pclip-${id}`}>
        <rect x={-230} y={-470} width={460} height={940} rx={44} />
      </clipPath>
      <linearGradient id={`pg-${id}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0c131c" />
        <stop offset="100%" stopColor="#030508" />
      </linearGradient>
    </defs>
    <rect x={-250} y={-492} width={500} height={984} rx={60} fill="#101114" stroke="#2c2f35" strokeWidth={5} />
    <g clipPath={`url(#pclip-${id})`}>
      <rect x={-230} y={-470} width={460} height={940} fill={`url(#pg-${id})`} />
      <g opacity={1 - 0.85 * c01(screen)}>{children}</g>
      {screen > 0.01 && (
        <g opacity={screen}>
          <rect x={-230} y={-470} width={460} height={940} fill="#20324a" opacity={0.85} />
          <rect x={-180} y={-300} width={360} height={60} rx={14} fill="#5d7fa8" opacity={0.6} />
          <rect x={-180} y={-210} width={300} height={40} rx={12} fill="#40597a" opacity={0.6} />
          <rect x={-180} y={-150} width={330} height={40} rx={12} fill="#40597a" opacity={0.6} />
        </g>
      )}
      {/* glass sheen */}
      <path d="M -230 -470 L 60 -470 L -230 120 Z" fill="#cfe0ef" opacity={0.05} />
    </g>
    <rect x={-40} y={-460} width={80} height={14} rx={7} fill="#050608" />
  </g>
);

// Warm-lit fingers holding the phone from below (the human side).
const HoldingHands: React.FC<{ y: number; light: number }> = ({ y, light }) => (
  <g opacity={0.95}>
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${540 + sd * 250} ${y}) scale(${sd} 1)`}>
        <path d="M 0 -120 C 40 -150 70 -120 66 -60 L 60 160 C 40 240 -40 300 -140 320 L -160 140 C -60 120 -20 40 -18 -40 Z" fill="#3a2214" />
        <path d="M 0 -120 C 40 -150 70 -120 66 -60" stroke="#e8a35a" strokeWidth={5} fill="none" opacity={0.55 * light} />
        <path d="M 6 -30 C 30 -36 44 -20 40 0" stroke="#24150c" strokeWidth={4} fill="none" />
      </g>
    ))}
  </g>
);

// ---------- 1. Frame 0 / loop / JS1 / JS3: the black phone screen with Kabir's face in it ----------
export const S9PhoneFaceScene: React.FC<{
  t: number;
  refEyes?: number;
  stare?: number;
  screen?: number;
  drop?: number;
  hand?: number;
  roomBehind?: boolean;
  lanternLight?: number;
  chinkiHold?: boolean;
  lunge?: number;
  grin?: number;
  smear?: number;
}> = ({ t, refEyes = 1, stare = 0, screen = 0, drop = 0, hand = 0, roomBehind = true, lanternLight = 0.7, chinkiHold = false, lunge = 0, grin = 0, smear = 0 }) => {
  const d = c01(drop);
  const breathe = Math.sin(t * 1.4) * 4;
  return (
    <g>
      <rect width={1080} height={1920} fill="#040508" />
      {/* warm lantern spill from the left onto the hands and blanket */}
      <defs>
        <radialGradient id="s9pf-warm" cx={120} cy={1500} r={900} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={S9_AMBER} stopOpacity={0.42 * lanternLight} />
          <stop offset="100%" stopColor="#040508" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#s9pf-warm)" />
      <path d="M 0 1600 C 300 1540 760 1560 1080 1620 V 1920 H 0 Z" fill="#1a120c" opacity={0.9} />
      <g transform={`translate(0 ${d * 900 + breathe}) rotate(${d * 24} 540 980)`} opacity={1 - d * 0.4}>
        <S9Phone x={540} y={960} s={1.0} screen={screen} id="pf">
          {roomBehind && (
            <g opacity={0.5}>
              {/* the room behind him, mirrored: a faint door + the clock */}
              <rect x={110} y={-420} width={110} height={300} fill="#0b1520" stroke="#1d2c3b" strokeWidth={4} />
              <circle cx={-150} cy={-330} r={42} fill="none" stroke="#2a3a4c" strokeWidth={5} />
            </g>
          )}
          <g transform={`rotate(${-9 * c01(lunge)} 0 40)`}>
            <S9BoyFace x={0} y={40 + 30 * c01(lunge)} s={1.05 + 0.32 * c01(lunge)} eyes={refEyes} stare={stare} grin={grin} />
          </g>
          {hand > 0.01 && <S9GlassHand x={10} y={10} s={1.35} press={hand} rot={1} />}
          {smear > 0.01 && (
            <g opacity={c01(smear)}>
              {/* the glass bulged outward where it pressed: crack star + greasy finger streaks */}
              {Array.from({ length: 9 }).map((_, i) => {
                const a = (i / 9) * Math.PI * 2 + 0.3;
                const L = 120 + (i % 3) * 70;
                return <path key={i} d={`M 10 -40 L ${10 + Math.cos(a) * L * 0.5} ${-40 + Math.sin(a) * L * 0.5 + 8} L ${10 + Math.cos(a) * L} ${-40 + Math.sin(a) * L}`} stroke="#dbe7f0" strokeWidth={2.5} fill="none" opacity={0.6} />;
              })}
              <circle cx={10} cy={-40} r={60} fill="none" stroke="#dbe7f0" strokeWidth={2} opacity={0.35} />
              {[-70, -20, 30, 80].map((dx, i) => (
                <path key={`s${i}`} d={`M ${dx} ${-250 + i * 8} C ${dx + 6} -120 ${dx - 8} 40 ${dx + 4} ${180 + i * 30}`} stroke="#9aa89a" strokeWidth={14} fill="none" opacity={0.18} strokeLinecap="round" />
              ))}
            </g>
          )}
        </S9Phone>
        {chinkiHold ? (
          <g>
            {/* Chinki's small hand holding the phone up toward his face */}
            <path d="M 420 1960 C 430 1700 470 1540 520 1470 L 600 1470 C 640 1560 650 1720 640 1960 Z" fill="#4a2a1c" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={470 + i * 34} y={1410 - (i === 1 || i === 2 ? 14 : 0)} width={28} height={90} rx={14} fill="#5a3322" stroke="#e8a35a" strokeOpacity={0.4 * lanternLight} strokeWidth={2} />
            ))}
            <path d="M 400 1990 C 420 1800 460 1700 500 1650" stroke="#e8a35a" strokeWidth={4} fill="none" opacity={0.3 * lanternLight} />
          </g>
        ) : (
          <HoldingHands y={1300} light={lanternLight} />
        )}
      </g>
    </g>
  );
};

// ---------- 2. Haveli corridor: white cloths on every mirror, standing like people ----------
export const S9CorridorScene: React.FC<{ t: number; sway?: number; lit?: number; ropePull?: number }> = ({ t, sway = 0, lit = 0.8, ropePull = 0 }) => {
  const fl = lit * (0.85 + 0.15 * nz('s9cor', t * 5));
  return (
    <g>
      <rect width={1080} height={1920} fill="#050508" />
      {/* perspective walls + floor */}
      <path d="M 0 0 L 360 640 L 360 1240 L 0 1920 Z" fill="#0e0a08" />
      <path d="M 1080 0 L 720 640 L 720 1240 L 1080 1920 Z" fill="#0c0907" />
      <path d="M 0 1920 L 360 1240 L 720 1240 L 1080 1920 Z" fill="#090706" />
      <rect x={360} y={640} width={360} height={600} fill="#040406" />
      {/* far kothri door, ajar: a sliver of darker black */}
      <rect x={470} y={820} width={140} height={420} fill="#0a0806" stroke="#1d140c" strokeWidth={4} />
      <rect x={470} y={820} width={22} height={420} fill="#010102" />
      <defs>
        <radialGradient id="s9cor-l" cx={300} cy={760} r={900} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={S9_AMBER} stopOpacity={0.36 * fl} />
          <stop offset="100%" stopColor="#050508" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#s9cor-l)" />
      {/* three covered mirrors along the walls, scaled for depth */}
      <S9Mirror x={190} y={620} w={260} h={760} t={t} id="c1" light={0.8 * fl} ropePull={ropePull} />
      <S9Mirror x={880} y={700} w={220} h={640} t={t} id="c2" light={0.65 * fl} sway={sway} />
      <S9Mirror x={410} y={820} w={90} h={250} t={t} id="c3" light={0.4 * fl} />
      <Lantern x={300} y={420} s={0.8} t={t} id="s9cor-lan" lit={fl} glow={0.6} />
    </g>
  );
};

// ---------- 3. Dadi by the diya (memory) / her eye ----------
export const S9DadiScene: React.FC<{ t: number; mode: 'wide' | 'eye'; flameUp?: number; ripple?: number; p?: number }> = ({ t, mode, flameUp = 0, ripple = 0, p = 0 }) => {
  if (mode === 'eye') {
    // Extreme close-up of Dadi's old eye by the diya: full-bleed skin (no box edges), warm diya light from the
    // lower left falling off smoothly into the dark, hooded lid, cloudy iris, red veins. Slow push-in; the
    // pupil widens toward "तेरे चेहरे के सामने". Easter egg: the diya flame AND a small dark figure (the one
    // standing behind the viewer) sit in her catchlight.
    const P = c01(p);
    const fl = 0.86 + 0.14 * nz('s9de-fl', t * 2.6);
    const shut = Math.max(0, Math.sin(t * 0.9) - 0.96) * 25;
    const open = c01(1 - shut);
    const ex = 540 + 6 * nz('s9de-sx', t * 0.7); // micro saccades
    const ey = 1000 + 4 * nz('s9de-sy', t * 0.7);
    const zoom = 1.32 + 0.14 * P;
    const up = 1000 - 175 * open; // upper lid control
    const lo = 1000 + 105 * open;
    const lidPath = `M 270 1008 Q 540 ${up} 812 990 Q 540 ${lo} 270 1008 Z`;
    const pupil = 26 + 18 * P + 3 * nz('s9de-pu', t);
    return (
      <g>
        <defs>
          <linearGradient id="s9de-skin" x1="0" y1="0" x2="1" y2="0.25">
            <stop offset="0%" stopColor="#6b4329" />
            <stop offset="38%" stopColor="#523221" />
            <stop offset="70%" stopColor="#21130c" />
            <stop offset="100%" stopColor="#070405" />
          </linearGradient>
          <radialGradient id="s9de-diya" cx={150} cy={1500} r={1150} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={S9_AMBER} stopOpacity={0.55 * fl} />
            <stop offset="55%" stopColor={S9_AMBER} stopOpacity={0.12 * fl} />
            <stop offset="100%" stopColor={S9_AMBER} stopOpacity={0} />
          </radialGradient>
          <radialGradient id="s9de-scl" cx={ex - 40} cy={ey - 10} r={300} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e6d6b8" />
            <stop offset="60%" stopColor="#bfa785" />
            <stop offset="100%" stopColor="#5e4632" />
          </radialGradient>
          <radialGradient id="s9de-iris" cx={ex} cy={ey} r={82} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3a2414" />
            <stop offset="55%" stopColor="#5b3a1f" />
            <stop offset="85%" stopColor="#2a1a0f" />
            <stop offset="100%" stopColor="#0d0806" />
          </radialGradient>
          <radialGradient id="s9de-cloud" cx={ex + 8} cy={ey + 6} r={70} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9fb3c2" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#9fb3c2" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="s9de-lidsh" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000" stopOpacity={0.75} />
            <stop offset="35%" stopColor="#000" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="s9de-dark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="45%" stopColor="#050304" stopOpacity={0} />
            <stop offset="100%" stopColor="#050304" stopOpacity={0.85} />
          </linearGradient>
          <filter id="s9de-pores" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={9} />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0" />
          </filter>
          <clipPath id="s9de-open"><path d={lidPath} /></clipPath>
        </defs>
        <g transform={`translate(540 1000) scale(${zoom}) translate(-540 -1000)`}>
          <rect x={-200} y={-200} width={1480} height={2320} fill="url(#s9de-skin)" />
          <rect x={-200} y={-200} width={1480} height={2320} filter="url(#s9de-pores)" opacity={0.35} />
          <rect x={-200} y={-200} width={1480} height={2320} fill="url(#s9de-diya)" />
          {/* brow: a soft dark band + dense grey/black hairs in two rows */}
          <path d="M 200 760 Q 520 610 860 735 Q 520 660 200 790 Z" fill="#1d120b" opacity={0.55} />
          {Array.from({ length: 120 }).map((_, i) => {
            const u = (i % 60) / 59;
            const row = i < 60 ? 0 : 1;
            const x = 205 + u * 650 + 5 * Math.sin(i * 12.7);
            const y = 765 - 115 * Math.sin(u * Math.PI * 0.92) + row * 18 + 6 * Math.sin(i * 7.3);
            const len = 22 + 8 * Math.sin(i * 3.7);
            return <path key={i} d={`M ${x} ${y} q ${len * 0.5} ${-6 - 4 * row} ${len} ${-4 + 6 * Math.cos(i * 2.3)}`} stroke={i % 4 === 0 ? '#a89886' : '#1a0f09'} strokeWidth={3.2} strokeLinecap="round" fill="none" opacity={0.75} />;
          })}
          {/* hooded lid: folds of skin hanging over the eye */}
          <path d={`M 230 960 Q 540 ${790 + 60 * (1 - open)} 860 950 Q 540 ${860 + 70 * (1 - open)} 230 960 Z`} fill="#3c2517" opacity={0.85} />
          <path d={`M 250 930 Q 540 ${800 + 50 * (1 - open)} 840 925`} stroke="#1c100a" strokeWidth={6} fill="none" opacity={0.8} />
          <path d={`M 240 905 Q 540 780 850 900`} stroke="#24150d" strokeWidth={4} fill="none" opacity={0.6} />
          {/* crow's feet (lit side) */}
          {[-2, -1, 0, 1, 2, 3].map((k) => (
            <path key={k} d={`M 236 ${1000 + k * 16} q -30 ${k * 8 - 12} -70 ${k * 22 - 8}`} stroke="#2a180e" strokeWidth={3} fill="none" opacity={0.4} strokeLinecap="round" />
          ))}
          {/* under-eye bags */}
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M ${300 - k * 20} ${1075 + k * 42} Q 540 ${1140 + k * 52} ${790 + k * 20} ${1060 + k * 40}`} stroke="#2a180e" strokeWidth={5 - k} fill="none" opacity={0.65 - k * 0.12} />
          ))}
          {/* the eye */}
          <g clipPath="url(#s9de-open)">
            <rect x={240} y={800} width={600} height={360} fill="url(#s9de-scl)" />
            {/* red veins toward the iris */}
            {[[300, 1010, 400, 995, 445, 1005], [320, 1035, 410, 1030, 450, 1022], [780, 995, 690, 990, 630, 1002], [770, 1020, 700, 1028, 640, 1020], [350, 975, 410, 985, 455, 992]].map((v, i) => (
              <path key={i} d={`M ${v[0]} ${v[1]} Q ${v[2]} ${v[3]} ${v[4]} ${v[5]}`} stroke="#8e1f1c" strokeWidth={2.2} fill="none" opacity={0.6} />
            ))}
            <circle cx={ex} cy={ey} r={82} fill="url(#s9de-iris)" />
            {Array.from({ length: 28 }).map((_, i) => {
              const a = (i / 28) * Math.PI * 2;
              return <line key={i} x1={ex + Math.cos(a) * (pupil + 4)} y1={ey + Math.sin(a) * (pupil + 4)} x2={ex + Math.cos(a) * 76} y2={ey + Math.sin(a) * 76} stroke="#7a5230" strokeWidth={2} opacity={0.45} />;
            })}
            <circle cx={ex} cy={ey} r={82} fill="url(#s9de-cloud)" />
            <circle cx={ex} cy={ey} r={pupil} fill="#020101" />
            {/* catchlight: the diya flame + a small dark figure standing behind (Easter egg) */}
            <path d={`M ${ex - 34} ${ey - 30} q -9 -12 0 -30 q 9 18 0 30 Z`} fill="#ffe2a6" opacity={0.9 * fl} />
            <ellipse cx={ex - 34} cy={ey - 34} rx={14} ry={9} fill="#ffcf7a" opacity={0.25 * fl} />
            <path d={`M ${ex + 22} ${ey - 26} q 5 -6 10 0 l 3 22 l -16 0 Z`} fill="#000" opacity={0.55 * P} />
            <rect x={240} y={800} width={600} height={360} fill="url(#s9de-lidsh)" />
          </g>
          {/* wet waterline + lashes */}
          <path d={`M 290 1012 Q 540 ${lo - 4} 795 994`} stroke="#e9c9a8" strokeWidth={3} fill="none" opacity={0.5 * open} />
          <path d={`M 270 1008 Q 540 ${up} 812 990`} stroke="#0e0806" strokeWidth={9} fill="none" />
          {Array.from({ length: 14 }).map((_, i) => {
            const u = 0.08 + (i / 13) * 0.84;
            const x = (1 - u) * (1 - u) * 270 + 2 * u * (1 - u) * 540 + u * u * 812;
            const y = (1 - u) * (1 - u) * 1008 + 2 * u * (1 - u) * up + u * u * 990;
            return <path key={i} d={`M ${x} ${y} q ${6 - 12 * u} -16 ${10 - 20 * u} -26`} stroke="#120a06" strokeWidth={3} fill="none" opacity={0.8} />;
          })}
          {/* smooth fall-off into darkness on the far side (no hard split) */}
          <rect x={-200} y={-200} width={1480} height={2320} fill="url(#s9de-dark)" />
        </g>
        <rect width={1080} height={1920} fill="#000" opacity={0.08 * (1 - fl)} />
      </g>
    );
  }
  return (
    <g>
      <rect width={1080} height={1920} fill="#050406" />
      {/* back wall: shelf with Dada ji's shaving things and NO mirror (a pale patch + an empty nail) */}
      <rect x={600} y={760} width={360} height={260} fill="#0d0907" opacity={0.6} />
      <rect x={660} y={600} width={170} height={210} fill="#1c1611" opacity={0.55} />
      <circle cx={745} cy={590} r={7} fill="#3c3128" />
      <rect x={600} y={1010} width={380} height={16} fill="#2a1c12" />
      <path d="M 640 1010 L 652 950 L 672 950 L 684 1010 Z" fill="#3b2a1d" />
      <ellipse cx={662} cy={946} rx={22} ry={16} fill="#6e6252" />
      <rect x={720} y={985} width={70} height={14} rx={4} fill="#8a8f96" />
      <path d="M 820 1010 Q 860 970 900 1010 Z" fill="#9a8e7c" opacity={0.8} />
      <Diya x={330} y={1380} s={1.4} lit={1} t={t * (1 - 0.9 * flameUp)} id="s9d-diya" glow={1.2} />
      {flameUp > 0.01 && <path d={`M 417 ${1360} L 417 ${1360 - 160 * flameUp}`} stroke="#ffd98a" strokeWidth={10} strokeLinecap="round" opacity={0.6 * flameUp} />}
      {/* brass lota of still water beside her; it ripples by itself (tension beat) */}
      <g transform="translate(860 1560)">
        <path d="M -70 0 C -90 -60 -60 -110 -40 -120 L 40 -120 C 60 -110 90 -60 70 0 Z" fill="#5a3d1a" stroke="#c08a3e" strokeOpacity={0.5} strokeWidth={3} />
        <ellipse cx={0} cy={-120} rx={42} ry={10} fill="#0d1622" stroke="#c08a3e" strokeOpacity={0.6} strokeWidth={3} />
        {ripple > 0.01 &&
          [0, 1, 2].map((i) => {
            const ph = (ripple * 2.2 + i * 0.33) % 1;
            return <ellipse key={i} cx={0} cy={-120} rx={8 + 32 * ph} ry={2 + 7 * ph} fill="none" stroke="#9fc2ea" strokeWidth={2} opacity={(1 - ph) * 0.9} />;
          })}
      </g>
      <OldWomanSilhouette x={560} y={1600} s={1.5} fill="#080506" rim="#e09550" />
      <rect y={1600} width={1080} height={320} fill="#040303" />
    </g>
  );
};

// ---------- 4. The sleeping room: Kabir's cot, Chinki, Maa in the corner with her phone, the stopped clock ----------
export const S9CotScene: React.FC<{
  t: number;
  mode: 'kabir' | 'maa' | 'empty' | 'relief' | 'chinki';
  clockRun?: boolean;
  maaPhone?: number;
  phoneGlow?: number;
  lamp?: number;
}> = ({ t, mode, clockRun = false, maaPhone = 0, phoneGlow = 0, lamp = 0.55 }) => {
  const fl = lamp * (0.85 + 0.15 * nz('s9cot', t * 5));
  const pend = clockRun ? Math.sin(t * Math.PI) * 14 : 6; // stopped clock leans still at 6°
  const chinkiHere = mode !== 'empty';
  return (
    <g>
      <rect width={1080} height={1920} fill="#040407" />
      <defs>
        <radialGradient id="s9cot-l" cx={140} cy={1300} r={950} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={S9_AMBER} stopOpacity={0.4 * fl} />
          <stop offset="100%" stopColor="#040407" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="s9cot-p" cx={850} cy={900} r={420} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7fa6d9" stopOpacity={0.45 * maaPhone} />
          <stop offset="100%" stopColor="#040407" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#s9cot-l)" />
      {/* Dada ji's wall clock */}
      <g transform="translate(540 520)">
        <rect x={-80} y={-110} width={160} height={330} rx={16} fill="#1e140c" stroke="#3a2818" strokeWidth={5} />
        <circle cx={0} cy={-30} r={62} fill="#cfc2a8" opacity={0.55 * Math.max(0.35, fl)} />
        <line x1={0} y1={-30} x2={0} y2={-78} stroke="#120c08" strokeWidth={5} />
        <line x1={0} y1={-30} x2={30} y2={-12} stroke="#120c08" strokeWidth={4} />
        <g transform={`rotate(${pend} 0 50)`}>
          <line x1={0} y1={50} x2={0} y2={170} stroke="#8a6a3a" strokeWidth={4} />
          <circle cx={0} cy={175} r={18} fill="#a8823f" />
        </g>
      </g>
      {/* Maa in the corner, sitting up with her phone */}
      {mode === 'maa' && (
        <g transform="translate(-905 -700) scale(1.7)">
          <rect width={1080} height={1920} fill="url(#s9cot-p)" />
          <path d="M 700 1260 C 690 1120 720 1000 790 960 C 770 900 800 840 850 840 C 900 840 930 900 910 960 C 980 1000 1010 1120 1000 1260 Z" fill="#0b0809" stroke="#7fa6d9" strokeOpacity={0.4 * maaPhone} strokeWidth={3} />
          {/* til on her right cheek (viewer's left of her face) */}
          <circle cx={838} cy={905} r={4} fill="#000" opacity={0.9 * maaPhone} />
          <path d="M 860 930 q 6 10 0 18" stroke="#9fc2ea" strokeWidth={3} fill="none" opacity={0.6 * maaPhone} />
          <g transform="translate(850 1010) scale(0.16)">
            <S9Phone x={0} y={0} id="maaph" screen={0}>
              <rect x={-230} y={-470} width={460} height={940} fill="#2b3b52" opacity={maaPhone} />
              {/* the video: an old man's shoulder + raised hand with a silver red-stone ring */}
              <path d="M -230 470 C -200 200 -80 120 60 140 C 200 160 230 300 230 470 Z" fill="#c9b79a" opacity={0.7 * maaPhone} />
              <S9GlassHand x={-60} y={-80} s={0.9} press={maaPhone} />
            </S9Phone>
          </g>
        </g>
      )}
      {/* Kabir's cot */}
      <g transform="translate(520 1440) scale(1.18)">
        <rect x={-420} y={-80} width={840} height={160} rx={18} fill="#160e08" stroke="#2c1d11" strokeWidth={6} />
        {Array.from({ length: 22 }).map((_, i) => (
          <line key={i} x1={-400 + i * 38} y1={-70} x2={-380 + i * 38} y2={70} stroke="#2a1e13" strokeWidth={3} opacity={0.6} />
        ))}
        {/* Kabir lying, head on the right */}
        <path d="M -360 40 C -340 -40 -40 -70 200 -50 C 280 -42 300 0 290 40 Z" fill="#1e1612" stroke="#e8a35a" strokeOpacity={0.25 * fl} strokeWidth={3} />
        <ellipse cx={320} cy={-30} rx={56} ry={48} fill="#17110d" stroke="#e8a35a" strokeOpacity={0.3 * fl} strokeWidth={3} />
        {/* Chinki curled beside him */}
        {chinkiHere ? (
          <g transform={mode === 'relief' || mode === 'chinki' ? 'translate(60 -40)' : 'translate(-120 -10)'}>
            <path d="M -110 40 C -100 -20 40 -40 110 -10 C 130 10 120 40 110 50 Z" fill="#3a1820" stroke="#e8a35a" strokeOpacity={0.3 * fl} strokeWidth={3} />
            <circle cx={128} cy={-12} r={34} fill="#1a110d" />
          </g>
        ) : (
          <path d="M -230 30 Q -120 0 -10 30" stroke="#3a2a1e" strokeWidth={8} fill="none" opacity={0.8} />
        )}
        {/* his phone lighting itself up on his chest */}
        {phoneGlow > 0.01 && (
          <g>
            <circle cx={120} cy={-90} r={260} fill="#9cc2ea" opacity={0.18 * phoneGlow} />
            <rect x={80} y={-150} width={80} height={140} rx={12} fill="#0a0f16" stroke="#9cc2ea" strokeWidth={4} opacity={phoneGlow} />
          </g>
        )}
      </g>
      <rect y={1620} width={1080} height={300} fill="#030304" />
    </g>
  );
};

// ---------- 5. The kothri: Dada ji's big mirror, cloth half fallen, Chinki in front of it ----------
export const S9KothriScene: React.FC<{
  t: number;
  cover?: number;
  chinki?: boolean;
  handOn?: number;
  shh?: number;
  kabirLantern?: boolean;
}> = ({ t, cover = 0.85, chinki = true, handOn = 0, shh = 0, kabirLantern = true }) => {
  const sh = c01(shh);
  const ho = c01(handOn);
  return (
    <g>
      <rect width={1080} height={1920} fill="#040406" />
      <defs>
        <radialGradient id="s9k-l" cx={180} cy={1500} r={1000} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={S9_AMBER} stopOpacity={kabirLantern ? 0.45 : 0.1} />
          <stop offset="100%" stopColor="#040406" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#s9k-l)" />
      <S9Mirror x={560} y={360} w={520} h={1080} t={t} id="kothri" cover={cover} ropeTied={cover > 0.97} light={0.75}>
        {/* the reflection (cold): Kabir behind with the lantern, Chinki facing us with her eyes shut,
            and an old hand resting on reflected-Chinki's shoulder (JS2). One finger rises to the lips: shh. */}
        <rect x={-260} y={0} width={520} height={1080} fill="#08111b" />
        <circle cx={-170} cy={300} r={200} fill="#6f8fb0" opacity={0.14} />
        <g transform="translate(-150 190) scale(0.55)">
          <S9BoyFace x={0} y={0} s={1} eyes={1} stare={0.2} fill="#0f1a26" />
        </g>
        {/* reflected Chinki, front view, eyes closed */}
        <g transform="translate(40 250)">
          <path d="M -90 360 C -90 250 -60 190 -30 170 L 30 170 C 60 190 90 250 90 360 Z" fill="#1a2433" />
          <ellipse cx={0} cy={90} rx={70} ry={86} fill="#1a2433" stroke={S9_GLASS} strokeOpacity={0.4} strokeWidth={3} />
          <path d="M -72 70 C -80 -10 80 -10 72 70 C 50 30 -50 30 -72 70 Z" fill="#0a0f16" />
          {[-1, 1].map((sd) => (
            <path key={sd} d={`M ${sd * 26 - 12} 96 Q ${sd * 26} 102 ${sd * 26 + 12} 96`} stroke="#9fb4c7" strokeWidth={3} fill="none" />
          ))}
          {/* an old hand (silver ring, red stone) on her shoulder; then it slides up over her lips: shh */}
          {ho > 0.01 && (
            <g opacity={ho} transform={`translate(${lerp(118, 30, sh)} ${lerp(235, 120, sh)}) rotate(${lerp(-70, -15, sh)})`}>
              <S9GlassHand x={0} y={0} s={0.42} press={0.9} />
            </g>
          )}
        </g>
      </S9Mirror>
      {/* rope lying loose on the floor */}
      {cover < 0.97 && <path d="M 280 1600 C 360 1560 460 1640 560 1590 C 640 1550 700 1610 760 1580" stroke="#6b4a2a" strokeWidth={9} fill="none" />}
      {/* Chinki from behind, small, facing the glass */}
      {chinki && (
        <g transform="translate(560 1640)">
          <path d="M -70 0 C -80 -90 -60 -170 -30 -200 C -40 -250 -20 -290 0 -290 C 20 -290 40 -250 30 -200 C 60 -170 80 -90 70 0 Z" fill="#2a1218" stroke="#e8a35a" strokeOpacity={0.4} strokeWidth={3} />
          <path d="M -28 -270 Q 0 -230 26 -270" stroke="#0a0607" strokeWidth={14} fill="none" />
        </g>
      )}
      {kabirLantern && <Lantern x={150} y={1380} s={0.9} t={t} id="s9k-lan" lit={0.95} glow={0.5} />}
      <rect y={1660} width={1080} height={260} fill="#030304" />
    </g>
  );
};

// ---------- 6. Dadi slams the phone face-down; light leaks from its edges ----------
export const S9FlipScene: React.FC<{ t: number; press?: number; tak?: number }> = ({ t, press = 1, tak = 0 }) => {
  const leak = 0.35 + 0.25 * Math.sin(t * 7) + c01(tak) * 0.8;
  return (
    <g>
      <rect width={1080} height={1920} fill="#040304" />
      <rect y={1100} width={1080} height={820} fill="#0b0806" />
      {/* Dadi: came running, half-lit by her lantern, white sari pallu over her head, face turned away (never shown).
          Her arm (red blouse sleeve) is the one pressing the phone. */}
      <g transform={`translate(250 ${830 + Math.sin(t * 2.2) * 5})`}>
        <ellipse cx={-40} cy={200} rx={300} ry={480} fill="#ffb55a" opacity={0.1} />
        <path d="M -60 40 C -150 120 -190 320 -200 900 L 260 900 C 250 600 230 300 170 120 C 130 40 40 10 -60 40 Z" fill="#2a211b" />
        {/* head under the white pallu, seen from behind/side */}
        <ellipse cx={30} cy={-30} rx={92} ry={100} fill="#211a15" />
        <path d="M -70 -20 C -70 -130 130 -150 130 -20 C 150 60 190 140 200 260" stroke="#ece6d8" strokeWidth={20} fill="none" />
        <path d="M -70 -20 C -90 60 -150 140 -170 300" stroke="#ece6d8" strokeWidth={16} fill="none" opacity={0.85} />
        <path d="M -62 -40 C -60 -120 110 -140 122 -30 L 120 30 C 70 -20 -20 -20 -62 40 Z" fill="#d9d2c3" opacity={0.55} />
        {/* lantern-side rim light */}
        <path d="M -150 140 C -185 330 -195 600 -200 900" stroke="#ffb55a" strokeWidth={6} fill="none" opacity={0.5} />
        {/* grey hair at the pallu edge */}
        <path d="M -40 30 q 30 -12 70 -4" stroke="#9a968f" strokeWidth={4} fill="none" opacity={0.7} />
      </g>
      {/* Dadi's lantern set down beside her: she came running */}
      <Lantern x={170} y={980} s={0.85} t={t} id="s9flip-lan" lit={0.9} glow={0.55} />
      <g transform={`translate(540 ${1300 + tak * -10})`}>
        <ellipse cx={0} cy={0} rx={300} ry={520} fill="#9cc2ea" opacity={0.09 * leak} />
        <rect x={-180} y={-330} width={360} height={660} rx={46} fill="#0f1013" stroke="#9cc2ea" strokeOpacity={0.5 * leak} strokeWidth={6} />
        <circle cx={0} cy={-220} r={26} fill="#1e2228" />
      </g>
      {/* wrinkled old hand flat on the back of the phone */}
      <g transform={`translate(520 ${1210 - (1 - c01(press)) * 300}) scale(0.75)`}>
        {/* flat old palm pressing down: four fingers spread over the phone back, thumb tucked */}
        <path d="M -210 -40 C -150 -110 40 -120 120 -80 L 170 -60 C 200 -30 200 40 170 60 L 90 75 L -200 60 Z" fill="#6a4630" stroke="#2b1a10" strokeWidth={5} />
        {[-66, -28, 10, 48].map((dy, i) => (
          <path key={i} d={`M 150 ${dy * 0.8} C 220 ${dy - 6} 290 ${dy - 4} 300 ${dy + 6} C 312 ${dy + 34} 230 ${dy + 36} 150 ${dy * 0.8 + 34} Z`} fill="#6a4630" stroke="#2b1a10" strokeWidth={4} />
        ))}
        {[-66, -28, 10, 48].map((dy, i) => (
          <path key={`k${i}`} d={`M ${215 + i * 3} ${dy + 8} q 6 7 0 14`} stroke="#3d2618" strokeWidth={3} fill="none" opacity={0.8} />
        ))}
        {Array.from({ length: 6 }).map((_, i) => (
          <path key={`w${i}`} d={`M ${-150 + i * 45} -55 q 18 28 0 56`} stroke="#3d2618" strokeWidth={3} fill="none" opacity={0.6} />
        ))}
        <circle cx={-40} cy={10} r={6} fill="#3d2618" opacity={0.5} />
        <path d="M -200 60 L -420 120 L -420 -20 L -200 -40 Z" fill="#7a2226" opacity={0.85} />
      </g>
    </g>
  );
};

// ---------- 7. End-card background ----------
export const S9EndBg: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#030306" />
    <g opacity={0.35}>
      <S9Mirror x={540} y={560} w={520} h={1040} t={t} id="end" cover={1} light={0.35} sway={0.4} />
    </g>
  </g>
);
