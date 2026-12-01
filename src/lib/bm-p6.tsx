// Story 7 (बत्ती मत बुझाना) Part 6 "ट्रक की रोशनी" SVG scenes with fluid continuous motion, character articulation,
// camera tracking, shadow emergence, POV sprint, and dynamic horror choreography on top of the Part 1/2/4/5 kit.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { AMBER, ease, FogBank, Lantern } from './ut';
import { NightSky } from './ut-p1';
import {
  Badki7,
  Dadi7,
  Lie7,
  RAZAI,
  RAZAI7,
  Room,
  Shade7,
  Sitter7,
  type RazaiPal,
} from './bm-p1';

const SH = '#050302';
const SKIN = { dark: '#2a170d', mid: '#5a341e', lit: '#d8925a', hi: '#ffe4b0' };
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const nz = (key: string, t: number, i = 0) => noise2D(key, t, i);

const BAPU_PAL: RazaiPal = { base: '#2c342e', print: '#5c6c60', edge: '#7a8a78' };

// 1. Dark Thar desert dunes: rolling truck silhouette bouncing on sand track, twin headlight beams sweeping mist,
// and Bapu opening wooden hut door carrying oil tin & new matchbox.
export const HeadlightsDistance6: React.FC<{ t: number; approach: number; enter?: number }> = ({ t, approach, enter = 0 }) => {
  const a = ease(clamp01(approach));
  const en = ease(clamp01(enter));
  const truckX = lerp(95, 455, a);
  const bounce = Math.sin(t * 16) * 2.5 * (1 - en * 0.7);
  const truckY = lerp(1095, 1175, a) + bounce;
  const sc = lerp(0.32, 1.05, a);
  const walkBob = en > 0.05 && en < 0.95 ? Math.abs(Math.sin(t * 11)) * 12 : 0;
  const doorAngle = en > 0.02 ? Math.min(1, en * 2.2) : 0;
  return (
    <g transform={`translate(540 1080) scale(${1.02 + en * 0.14}) translate(-540 -1080)`}>
      <defs>
        <radialGradient id="hl6d1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3d2" stopOpacity={0.95} />
          <stop offset="35%" stopColor="#f0a850" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#f0a850" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="hl6beam" x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0%" stopColor="#ffdfa8" stopOpacity={0.32 * a + 0.08} />
          <stop offset="100%" stopColor="#ffdfa8" stopOpacity={0} />
        </linearGradient>
      </defs>
      <NightSky id="hl6sky" t={t} />
      <path d="M 0 1120 Q 260 1060 560 1105 Q 840 1140 1080 1085 V 1920 H 0 Z" fill="#070505" />
      <path d="M 0 1240 Q 340 1170 720 1225 T 1080 1210 V 1920 H 0 Z" fill="#050404" />

      {/* Approaching Indian truck cab silhouette + bouncing headlight beams + desert dust puffs */}
      <g transform={`translate(${truckX} ${truckY}) scale(${sc})`}>
        {/* Swirling dust trail behind rear wheels */}
        {a < 0.95 &&
          [0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={-70 - i * 38 - ((t * 45 + i * 20) % 40)}
              cy={18 - Math.sin(t * 6 + i) * 6}
              r={14 + i * 7}
              fill="#2a221a"
              opacity={0.22 * (1 - a * 0.3)}
            />
          ))}
        {/* Cab & cargo body */}
        <path d="M -86 -26 H 12 V -58 H 58 L 76 -26 V 16 H -86 Z" fill="#0d0a08" stroke="#281d14" strokeWidth={2} />
        <rect x={16} y={-50} width={34} height={22} rx={3} fill="#1f1810" />
        <circle cx={-56} cy={18} r={14} fill="#060404" stroke="#221912" strokeWidth={2} />
        <circle cx={48} cy={18} r={14} fill="#060404" stroke="#221912" strokeWidth={2} />
        {/* Twin glowing headlights + panning beams */}
        {[[-4, 58], [6, 74]].map(([dy, hx], idx) => (
          <g key={idx}>
            <polygon
              points={`${hx},${dy - 6} ${hx + 340},${dy + 95 + bounce * 3} ${hx + 220},${dy + 195} ${hx},${dy + 8}`}
              fill="url(#hl6beam)"
            />
            <circle cx={hx} cy={dy} r={28} fill="url(#hl6d1)" />
            <circle cx={hx} cy={dy} r={6.5} fill="#fff8e8" />
          </g>
        ))}
      </g>

      {/* Mud hut exterior on right with swinging wooden door */}
      <path d="M 650 1320 L 760 880 L 1080 860 V 1420 H 650 Z" fill="#090605" />
      <rect x={795} y={1020} width={118} height={295} fill="#040202" stroke="#22170e" strokeWidth={3} />
      {/* Swinging door plank */}
      <polygon
        points={`795,1020 ${795 + 118 * (1 - doorAngle * 0.65)},${1020 + 18 * doorAngle} ${795 + 118 * (1 - doorAngle * 0.65)},${1315 - 14 * doorAngle} 795,1315`}
        fill="#160f0a"
        stroke="#2f2014"
        strokeWidth={2}
      />

      {/* Bapu stepping over threshold with swinging oil tin can */}
      {en > 0.04 && (
        <g opacity={Math.min(1, en * 2.5)} transform={`translate(${lerp(875, 740, en)} ${1460 - walkBob}) scale(1.15)`}>
          <Sitter7 id="hl6bp" x={0} y={0} s={0.95} t={t} k={0.48} look="pagdi" pal={BAPU_PAL} eyes={1.25} handOut />
          <g transform={`translate(-86 -96) rotate(${Math.sin(t * 11) * 8 * (1 - en)})`}>
            <rect x={-26} y={-20} width={52} height={72} rx={4} fill="#1c2224" stroke="#62523a" strokeWidth={2.5} />
            <rect x={-10} y={-32} width={18} height={14} fill="#463a2a" />
          </g>
        </g>
      )}
      <FogBank id="hl6fog" t={t} y={1280} opacity={0.4} />
    </g>
  );
};

// 2. 7 living people + 8 shadows on the wall: Bapu glides arm smoothly left->right as camera tracks along count,
// freezes abruptly on "आठ।" then shakes chuckling ("अम्मा की ओढ़नी..."), before panning in on Chachi.
export const FamilyCount6: React.FC<{
  t: number;
  id: string;
  pointFloat?: number; // continuous -1 (none) or 0..7 smoothly tracking Bapu's pointing target
  glowAt?: number;
  glowAmt?: number;
  freeze?: number;
  mazak?: number;
  focusChachi?: number;
}> = ({ t, id, pointFloat = -1, glowAt = -1, glowAmt = 0, freeze = 0, mazak = 0, focusChachi = 0 }) => {
  const k = (0.88 + 0.1 * nz(`fc6${id}`, t * 6)) * (1 - freeze * 0.06);
  const fc = ease(clamp01(focusChachi));
  const fr = clamp01(freeze);
  const mz = clamp01(mazak);
  const SHX = [170, 290, 405, 515, 625, 735, 845];
  const TGTX = [170, 290, 405, 515, 625, 735, 845, 245];
  const pf = pointFloat;
  const pFloor = pf >= 0 ? Math.min(7, Math.floor(pf)) : -1;
  const pNext = pf >= 0 ? Math.min(7, pFloor + 1) : -1;
  const pFrac = pf >= 0 ? pf - Math.floor(pf) : 0;
  const pointX = pf >= 0 ? lerp(TGTX[pFloor], TGTX[pNext], ease(clamp01(pFrac))) : null;

  // Dynamic camera: subtle left-to-right sweep while counting 1..7, whip back to 8, then push into Chachi
  const baseFx = pointX !== null ? lerp(520, pointX > 500 ? 600 : 470, 0.45) : 540;
  const fx = lerp(baseFx, 765, fc);
  const fy = lerp(pointX !== null ? 1085 : 1100, 1280, fc);
  const z = lerp(pointX !== null ? 1.07 : 1.03, 1.4, fc);
  const bapuChuck = mz > 0.05 && mz < 0.9 ? Math.sin(t * 28) * 3.5 : 0;
  const bapuLean = pointX !== null ? lerp(-10, -2, clamp01((pointX - 170) / 675)) : 0;
  const g = (i: number) => (glowAt === i ? glowAmt : 0);

  return (
    <g transform={`translate(540 1100) scale(${z}) translate(${-fx} ${-fy})`}>
      <Room
        t={fr > 0.2 ? 0 : t}
        id={`fc6${id}`}
        light={{ x: 110, y: 1580, k }}
        wall={
          <g>
            <Shade7 kind="dadi" x={SHX[0]} s={0.78} sy={1.55} t={fr > 0.2 ? 0 : t} i={0} glow={g(0)} />
            <Shade7 kind="veil" x={SHX[1]} s={0.62} sy={1.85} t={fr > 0.2 ? 0 : t} i={1} glow={g(1)} />
            <Shade7 kind="bare" x={SHX[2]} s={0.64} sy={1.85} t={fr > 0.2 ? 0 : t} i={2} glow={g(2)} />
            <Shade7 kind="kid" x={SHX[3]} s={0.58} sy={1.85} t={fr > 0.2 ? 0 : t} i={3} glow={g(3)} />
            <Shade7 kind="pagdi" x={SHX[4]} s={0.64} sy={1.85} t={fr > 0.2 ? 0 : t} i={4} glow={g(4)} />
            <Shade7 kind="veil" x={SHX[5]} s={0.62} sy={1.85} t={fr > 0.2 ? 0 : t} i={5} glow={g(5)} />
            <Shade7 kind="pagdi" x={SHX[6]} s={0.72} sy={1.88} t={fr > 0.2 ? 0 : t} i={6} glow={g(6)} />
          </g>
        }
        still={
          <g>
            {g(7) > 0 && <ellipse cx={245} cy={960} rx={165} ry={340} fill="url(#glow7)" opacity={0.54 * g(7)} />}
            <Badki7 x={245} s={0.9} />
          </g>
        }
        front={
          <g>
            <Lantern x={110} y={1590} s={0.62} t={t} id={`fc6L${id}`} lit={k} glow={0.55} />
            <Dadi7 id={`fc6dd${id}`} x={190} y={1456} s={0.45} t={fr > 0.2 ? 0 : t} k={k} />
            <Sitter7 id={`fc6m${id}`} x={305} y={1448} s={0.56} t={fr > 0.2 ? 0 : t} k={k * 0.92} look="veil" pal={RAZAI.indigo} bangles nath phase={1.1} />
            <Sitter7 id={`fc6dp${id}`} x={415} y={1454} s={0.58} t={fr > 0.2 ? 0 : t} k={k * 0.88} look="bare" pal={RAZAI.rust} phase={0.5} />
            <Sitter7 id={`fc6mn${id}`} x={515} y={1460} s={0.44} t={fr > 0.2 ? 0 : t} k={k * 0.82} look="kid" pal={RAZAI.mustard} phase={2.1} />
            <Sitter7 id={`fc6cc${id}`} x={615} y={1450} s={0.58} t={fr > 0.2 ? 0 : t} k={k * 0.78} look="pagdi" pal={RAZAI7.kambal} phase={1.7} />
            <Sitter7 id={`fc6ch${id}`} x={720} y={1454} s={0.56} t={fr > 0.2 ? 0 : t} k={k * 0.72} look="veil" pal={RAZAI.maroon} bangles phase={2.9} />
            <g transform={`translate(0 ${bapuChuck}) rotate(${bapuLean} 845 1446)`}>
              <Sitter7 id={`fc6bp${id}`} x={845} y={1446} s={0.66} t={fr > 0.2 ? 0 : t} k={k * 0.65} look="pagdi" pal={BAPU_PAL} phase={0.3} handOut={pointX !== null} />
              {pointX !== null && (() => {
                const sx = 795, sy = 1348, tx = Math.min(760, pointX), ang = Math.atan2(980 - sy, tx - sx);
                const ux = Math.cos(ang), uy = Math.sin(ang);
                const ex = sx + ux * 68, ey = sy + uy * 68;
                const wx = ex + ux * 58, wy = ey + uy * 58;
                return (
                  <g>
                    <path d={`M ${sx} ${sy} Q ${ex - 12} ${ey + 10} ${wx} ${wy}`} stroke={BAPU_PAL.base} strokeWidth={24} strokeLinecap="round" fill="none" />
                    <ellipse cx={wx} cy={wy} rx={17} ry={13} fill={SKIN.mid} />
                    <path d={`M ${wx} ${wy} L ${wx + ux * 40} ${wy + uy * 40}`} stroke={SKIN.mid} strokeWidth={8} strokeLinecap="round" />
                  </g>
                );
              })()}
            </g>
          </g>
        }
      />
    </g>
  );
};

// 3. Dadi leans in clasping Deepu's hand over matchbox; headlights beam through door slit AND high window grille.
export const LanternRefill6: React.FC<{ t: number; handGrip: number; crackGlow: number }> = ({ t, handGrip, crackGlow }) => {
  const k = 0.88 + 0.1 * nz('lr6', t * 6);
  const hg = ease(clamp01(handGrip));
  const cg = ease(clamp01(crackGlow));
  const swayAngle = Math.sin(t * 2.2) * 1.5;
  return (
    <g transform={`translate(540 1120) scale(${1.05 + cg * 0.1}) translate(-540 -1120)`}>
      <Room
        t={t}
        id="lr6"
        light={{ x: 260, y: 1580, k }}
        wall={
          <g>
            <Shade7 kind="dadi" x={310} s={1.05} sy={1.6} t={t} i={0} />
            <Shade7 kind="bare" x={580} s={0.85} sy={1.8} t={t} i={2} />
            {/* Small high mud window grille */}
            <rect x={685} y={420} width={150} height={115} fill="#090705" stroke="#2c1d12" strokeWidth={5} />
            {[725, 765, 800].map((bx) => (
              <rect key={bx} x={bx} y={420} width={6} height={115} fill="#050403" />
            ))}
            {cg > 0.02 && (
              <g opacity={cg} transform={`rotate(${swayAngle} 985 620)`}>
                <polygon points="985,620 1005,620 420,1300 280,1300" fill="#ffeac2" opacity={0.22} />
                <polygon points="685,420 835,420 620,1300 320,1300" fill="#ffeac2" opacity={0.14} />
              </g>
            )}
          </g>
        }
        front={
          <g>
            <g transform={`rotate(${hg * 4} 340 1620)`}>
              <Dadi7 id="lr6dd" x={340} y={1620} s={1.08} t={t} k={k} flip hands={false} />
              {/* Dadi's wrinkled arm reaching across to press Deepu's hand shut over the matchbox */}
              <path
                d={`M 410 1445 Q ${lerp(460, 495, hg)} ${lerp(1475, 1455, hg)} ${lerp(485, 542, hg)} ${lerp(1485, 1465, hg)}`}
                stroke={RAZAI.odhni.base}
                strokeWidth={34}
                strokeLinecap="round"
                fill="none"
              />
              <ellipse cx={lerp(492, 550, hg)} cy={lerp(1486, 1466, hg)} rx={22} ry={16} fill={SKIN.mid} />
            </g>
            <Sitter7 id="lr6dp" x={690} y={1660} s={1.15} t={t} k={k * 0.85} look="bare" pal={RAZAI.rust} eyes={1.5} />
            {/* Deepu gripping the matchbox */}
            <g transform={`translate(${lerp(562, 550, hg)} 1466) rotate(${lerp(-8, -16, hg)})`}>
              <rect x={-32} y={-18} width={64} height={36} rx={5} fill="#5e3e1e" stroke="#22140a" strokeWidth={3} />
              <rect x={-22} y={-10} width={44} height={20} fill="#7e2816" />
            </g>
            <Lantern x={235} y={1620} s={0.78} t={t} id="lr6L" lit={k} glow={0.75} />
          </g>
        }
      />
    </g>
  );
};

// 4. JS1: Wooden door swings physically open in flare (false scare Bapu chuckling); then twin diagonal beams sweep wall
// and piggyback odhni silhouette LEAPS/CLAMPS onto Bapu's back!
export const DoorHeadlight6: React.FC<{
  t: number;
  fakeOpen: number;
  bapuSmile?: number;
  sweep?: number;
}> = ({ t, fakeOpen, bapuSmile = 0, sweep = 0 }) => {
  const fo = ease(clamp01(fakeOpen));
  const bs = ease(clamp01(bapuSmile));
  const sw = clamp01(sweep);
  // Mode 1: doorway plank swings wide -> tall ominous silhouette -> laughing Bapu shaking shoulders
  if (sw <= 0.01) {
    const laughShake = bs > 0.35 ? Math.sin(t * 24) * 5 * (1 - bs * 0.3) : 0;
    const stepForward = bs > 0.1 ? lerp(720, 690, bs) : lerp(765, 720, fo);
    return (
      <g transform={`translate(540 1050) scale(${1.05 + fo * 0.1}) translate(-540 -1050)`}>
        <defs>
          <radialGradient id="dh6b" cx={720} cy={1040} r={820} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e8cfa0" stopOpacity={0.44 * fo} />
            <stop offset="42%" stopColor="#6a4d28" stopOpacity={0.3 * fo} />
            <stop offset="100%" stopColor="#040304" stopOpacity={0.98} />
          </radialGradient>
        </defs>
        <rect x={-300} y={-300} width={1680} height={2520} fill="#040304" />
        {/* Wooden doorframe + articulated swinging plank door */}
        <rect x={540} y={420} width={360} height={1060} fill="#0b0806" stroke="#2c1d12" strokeWidth={8} />
        <polygon points={`720,980 1040,420 1040,1480 720,1480`} fill="url(#dh6b)" />
        {/* Swinging door panel pivoting inward on left edge */}
        <polygon
          points={`540,420 ${540 + 360 * (1 - fo * 0.85)},${420 + 60 * fo} ${540 + 360 * (1 - fo * 0.85)},${1480 - 60 * fo} 540,1480`}
          fill="#1a110b"
          stroke="#3b2618"
          strokeWidth={5}
        />
        {/* Tall figure in doorway */}
        <g transform={`translate(${stepForward} ${1480 + laughShake}) scale(${lerp(1.14, 1.25, bs)})`}>
          <Sitter7 id="dh6bapu" x={0} y={0} s={1.08} t={t} k={0.04 + 0.76 * bs} look="pagdi" pal={BAPU_PAL} eyes={0.2 + 1.35 * bs} />
        </g>
      </g>
    );
  }
  // Mode 2: Twin angled headlight beams pan across wall; at JS1 window (`sw > 0.3`), rider LEAPS/LATCHES down!
  const beamX = lerp(960, 460, sw);
  const bapuWalkX = lerp(495, 420, ease(sw));
  const jumpP = ease(clamp01((sw - 0.35) * 3.2));
  const riderDropY = lerp(-520, -145, jumpP);
  const riderOp = clamp01((sw - 0.32) * 3.5);
  return (
    <g transform={`translate(540 1080) scale(${1.06 + sw * 0.14}) translate(-540 -1080)`}>
      <defs>
        <radialGradient id="dh6sw" cx={beamX} cy={820} r={860} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#947448" stopOpacity={0.65} />
          <stop offset="55%" stopColor="#3c2a18" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#070504" stopOpacity={0} />
        </radialGradient>
        <filter id="dh6blur"><feGaussianBlur stdDeviation="4.5" /></filter>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#070504" />
      <rect x={-300} y={-300} width={1680} height={1600} fill="url(#dh6sw)" />
      {/* Dynamic slanted secondary headlight swath sweeping across wall */}
      <polygon points={`${beamX - 240},0 ${beamX + 260},0 ${beamX + 120},1300 ${beamX - 380},1300`} fill="#ffe2a8" opacity={0.12} />
      <rect y={1300} width={1080} height={620} fill="#050404" />
      {/* Bapu's moving wall shadow + leaping odhni piggyback silhouette gripping shoulders! */}
      <g filter="url(#dh6blur)" transform={`translate(${bapuWalkX} 1300) skewX(-6)`}>
        <Shade7 kind="pagdi" x={0} s={1.12} sy={2.1} t={t} i={6} base={0} />
        {riderOp > 0.04 && (
          <g opacity={riderOp * 0.96} transform={`translate(${lerp(215, 118, jumpP)} ${riderDropY}) scale(${lerp(0.7, 0.86, jumpP)}) rotate(${lerp(-4, -14, jumpP)} 0 -300)`}>
            <Badki7 x={0} s={0.94} base={0} bend={0} />
            <path d={`M -38 -530 C -130 -510 -185 -465 ${lerp(-140, -212, jumpP)} ${lerp(-460, -408, jumpP)}`} stroke={SH} strokeWidth={24} strokeLinecap="round" fill="none" />
            <path d={`M -20 -495 C -95 -460 -150 -410 ${lerp(-105, -180, jumpP)} ${lerp(-410, -354, jumpP)}`} stroke={SH} strokeWidth={22} strokeLinecap="round" fill="none" />
          </g>
        )}
      </g>
      <path d="M 0 1300 H 1080" stroke="#020202" strokeWidth={8} />
    </g>
  );
};

// 5. Chachi turns gracefully from sitting-on-elbow onto pillow while eyelids flutter shut & wall shadow lies down.
export const ChachiRest6: React.FC<{ t: number; recline: number }> = ({ t, recline }) => {
  const k = 0.8 + 0.08 * nz('cr6', t * 5);
  const rc = ease(clamp01(recline));
  const eyesOpen = rc < 0.7 ? 1 - rc * 0.6 : Math.max(0.05, 0.58 - (rc - 0.7) * 1.8);
  return (
    <g transform={`translate(540 1200) scale(${1.08 + rc * 0.12}) translate(-540 -1200)`}>
      <Room
        t={t}
        id="cr6"
        light={{ x: 240, y: 1580, k }}
        door={false}
        wall={
          <g>
            <Shade7 kind="lie" x={450} s={0.95} sy={2.1} t={t} i={4} />
            {/* Chachi's wall shadow reclines smoothly via cross-fade from upright bust into sleeping lump */}
            <g transform={`translate(${lerp(760, 745, rc)} 1300)`}>
              {rc < 0.72 && (
                <g opacity={clamp01(1 - (rc - 0.3) / 0.4)} transform={`rotate(${lerp(0, 38, rc)} 0 -120) scale(1 ${lerp(1.4, 0.95, rc)})`}>
                  <Shade7 kind="veil" x={0} s={0.92} sy={lerp(1.8, 1.05, rc)} t={t} i={5} flip base={0} />
                </g>
              )}
              {rc > 0.28 && (
                <g opacity={clamp01((rc - 0.28) / 0.4)} transform={`scale(1 ${lerp(0.75, 0.95, rc)})`}>
                  <Shade7 kind="lie" x={0} s={0.92} sy={2.1} t={t} i={5} flip base={0} />
                </g>
              )}
            </g>
          </g>
        }
        front={
          <g>
            <Lantern x={210} y={1600} s={0.7} t={t} id="cr6L" lit={k} glow={0.6} />
            <Lie7 id="cr6cha" x={455} y={1540} s={0.76} t={t} k={k * 0.8} pal={RAZAI7.kambal} phase={1.4} />
            {/* Chachi rotating gracefully down onto pillow */}
            {rc < 0.82 ? (
              <g opacity={1 - clamp01((rc - 0.55) / 0.27)} transform={`rotate(${rc * 54} 755 1570)`}>
                <Sitter7 id="cr6chi" x={755} y={1570} s={0.92} t={t} k={k * 0.9} look="veil" pal={RAZAI.maroon} bangles eyes={eyesOpen} phase={2.1} />
              </g>
            ) : null}
            {rc > 0.45 && (
              <g opacity={clamp01((rc - 0.45) / 0.37)}>
                <Lie7 id="cr6chilie" x={745} y={1575} s={0.76} t={t} k={k * 0.85} pal={RAZAI.maroon} flip phase={2.1} />
              </g>
            )}
          </g>
        }
      />
    </g>
  );
};

// 6. HERO NIGHTMARE IMAGE + JS2: Shadows elongate dynamically up to ceiling -> Badki steps sideways out from behind Dadi
// revealing the taut ankle thread -> Badki yanks the thread (Dadi jerks!) and lunges into wide silent scream!
export const TwoHeadsWall6: React.FC<{
  t: number;
  stretch: number;
  splitOut: number;
  revealThread: number;
  yank: number;
  scream: number;
}> = ({ t, stretch, splitOut, revealThread, yank, scream }) => {
  const st = ease(clamp01(stretch));
  const sp = ease(clamp01(splitOut));
  const th = ease(clamp01(revealThread));
  const yk = ease(clamp01(yank));
  const sc = ease(clamp01(scream));
  const shadowStretch = lerp(1.5, 2.75, st);
  const dadiShift = yk * 16 - sc * 6; // Dadi's ankle shadow jerks backward when thread snaps taut!
  const pluckBuzz = yk > 0.05 && sc < 0.2 ? Math.sin(t * 60) * 3 : 0;
  return (
    <g transform={`translate(540 940) scale(${1.0 + st * 0.04 + sp * 0.04 + yk * 0.1 + sc * 0.16}) translate(-540 -940)`}>
      <defs>
        <radialGradient id="th6beam" cx={620} cy={880} r={960} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8e6c3f" stopOpacity={0.62} />
          <stop offset="58%" stopColor="#3c2a17" stopOpacity={0.44} />
          <stop offset="100%" stopColor="#070504" stopOpacity={0} />
        </radialGradient>
        <filter id="th6soft"><feGaussianBlur stdDeviation="4.5" /></filter>
        <filter id="th6still"><feGaussianBlur stdDeviation="1.6" /></filter>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#070504" />
      <rect x={-300} y={-300} width={1680} height={1580} fill="url(#th6beam)" />
      <polygon points="1080,380 1080,1280 -60,1280 220,-100" fill="#bba072" opacity={0.11} />
      {[280, 1280].map((y, i) => (
        <path key={i} d={`M -100 ${y} H 1180`} stroke="#140d08" strokeWidth={i ? 8 : 26} opacity={0.85} />
      ))}
      <rect y={1280} width={1080} height={640} fill="#050404" />
      {/* Background sleeping shadows elongating up to ceiling */}
      <g filter="url(#th6soft)" opacity={0.92}>
        <Shade7 kind="lie" x={765} s={0.92} sy={lerp(1.4, 2.55, st)} t={t} i={1} base={1280} />
        <Shade7 kind="pagdi" x={925} s={1.06} sy={shadowStretch} t={t} i={6} base={1280} />
      </g>
      {/* Hero Clue: Dadi & emergent second-head Badki joined by ankle thread */}
      <g transform="translate(360 1280)">
        {/* 1) Badki emerging cleanly from behind Dadi's silhouette (`lerp(18 -> 165)`), then lunging on JS2 */}
        <g
          filter="url(#th6still)"
          transform={`translate(${lerp(lerp(18, 165, sp), 95, sc)} ${lerp(-6, -24, yk)}) scale(${lerp(0.95, 1.06, st) * lerp(1, 1.24, sc)}) rotate(${-(yk * 10 + sc * 7)} 0 0)`}
        >
          <Badki7 x={0} s={0.98} base={0} bend={0} />
          {sc > 0.04 && (
            <g transform="translate(-44 -562)">
              <circle cx={-12} cy={-16} r={4.5} fill="#ffe4b0" opacity={0.8 * sc} />
              <circle cx={8} cy={-16} r={4.5} fill="#ffe4b0" opacity={0.8 * sc} />
              <ellipse cx={-3} cy={14} rx={16 * sc} ry={38 * sc} fill="#180202" />
              <ellipse cx={-3} cy={14} rx={9.5 * sc} ry={24 * sc} fill="#050101" />
            </g>
          )}
        </g>
        {/* 2) Dadi's towering soft shadow (ankle jerks subtly when Badki yanks!) */}
        <g filter="url(#th6soft)" transform={`translate(${-120 + dadiShift} 0) scale(1.02)`}>
          <Shade7 kind="dadi" x={0} s={1.2} sy={lerp(1.45, 1.85, st)} t={t} i={0} base={0} />
        </g>
        {/* Ankle thread visibly stretching tight between them */}
        {th > 0.02 && (
          <path
            d={`M ${-35 + dadiShift} -68 Q 52 ${lerp(-38, -68, yk) + pluckBuzz} ${lerp(122, 82, sc)} -60`}
            stroke="#040202"
            strokeWidth={5 + yk * 1.5}
            opacity={th}
            fill="none"
          />
        )}
      </g>
      {/* Floating dust motes illuminated inside truck beam */}
      {Array.from({ length: 14 }).map((_, i) => (
        <circle
          key={i}
          cx={(i * 173 + t * (16 + (i % 4) * 5)) % 1080}
          cy={280 + ((i * 211 + t * 10) % 980)}
          r={2}
          fill="#ffe4b0"
          opacity={0.14}
        />
      ))}
    </g>
  );
};

// 7. Flicker battery misfiring: elastic tug on Chachi's wall shadow, first-person sprint POV, Bapu grab & whip-slap, JS3 rip!
export const FlickerExtract6: React.FC<{
  t: number;
  flickerBeam: number;
  pull: number;
  runPov?: number;
  bapuGrab?: number;
  floorPov?: number;
  rip?: number;
}> = ({ t, flickerBeam, pull, runPov = 0, bapuGrab = 0, floorPov = 0, rip = 0 }) => {
  const b = clamp01(flickerBeam);
  const pl = ease(clamp01(pull));
  const rn = clamp01(runPov);
  const bg = ease(clamp01(bapuGrab));
  const fl = ease(clamp01(floorPov));
  const rp = ease(clamp01(rip));
  const seed = Math.floor(t * 16);

  // Rhythmic sprint head-bob while running toward door crack (`runPov`), interrupted by violent whip tilt on `floorPov`!
  const sprintBobY = rn > 0.02 && bg < 0.4 ? Math.sin(t * 22) * 18 : 0;
  const sprintBobX = rn > 0.02 && bg < 0.4 ? Math.cos(t * 11) * 16 : 0;
  const slapSnap = fl > 0.01 && fl < 0.7 ? Math.sin(fl * Math.PI) * -14 : 0;
  const camY = fl * 80 + sprintBobY;
  const camTilt = fl * -4 + slapSnap;
  // Elastic pulsing tug upward as alternator flickers
  const tugSpasm = Math.max(0, Math.sin(t * 14)) * (0.3 + 0.7 * pl) * 26;
  const thrashX = rp > 0.2 ? Math.sin(t * 32) * 14 * rp : 0;

  return (
    <g transform={`translate(${540 + sprintBobX} ${1120 - camY}) scale(${1.04 + rn * 0.14 + fl * 0.06 + rp * 0.1}) rotate(${camTilt}) translate(-540 -1120)`}>
      <defs>
        <filter id="fe6hunt" x="-30%" y="-20%" width="160%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025 0.055" numOctaves={2} seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={14} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="5" />
        </filter>
        <radialGradient id="fe6bm" cx={620} cy={920 + Math.sin(t * 25) * 18} r={960} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#947144" stopOpacity={0.58 * b} />
          <stop offset="55%" stopColor="#3c2916" stopOpacity={0.42 * b} />
          <stop offset="100%" stopColor="#050404" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#050404" />
      <rect x={-300} y={-300} width={1680} height={1600} fill="url(#fe6bm)" />
      <rect y={1300} width={1080} height={620} fill="#040303" />
      <path d="M 0 1300 H 1080" stroke="#020202" strokeWidth={8} />

      {/* Wall shadows */}
      <g opacity={0.28 + 0.72 * b}>
        <g filter="url(#fe6hunt)" transform={`translate(${lerp(280, 390, pl)} ${1300 - tugSpasm * 0.4}) skewX(${-9 - rp * 6})`}>
          <Badki7 x={0} s={0.98} base={0} />
          <path d={`M 10 -465 C 125 -460 215 -415 ${lerp(245, 290, rp)} ${-310 - tugSpasm}`} stroke={SH} strokeWidth={34} strokeLinecap="round" fill="none" />
        </g>
        <g transform={`translate(${lerp(720, 625, rp)} ${1300 - pl * 35 - tugSpasm - rp * 50}) scale(${1 + rp * 0.12}) skewX(${-6 * pl - 10 * rp})`}>
          {rp < 0.15 ? (
            <g>
              <path d="M -88 0 C -78 -110 -46 -210 -22 -242 C -32 -260 -34 -282 -26 -302 C -14 -322 14 -322 26 -302 C 34 -282 32 -260 22 -242 C 46 -210 78 -110 88 0 Z" fill={SH} />
            </g>
          ) : (
            <g>
              <path
                d="M -78 18 C -72 -85 -64 -205 -44 -290 C -34 -330 -24 -355 -18 -368 C -36 -386 -44 -414 -38 -440 C -30 -470 22 -470 30 -440 C 36 -414 28 -386 10 -368 C 18 -352 36 -318 50 -278 C 68 -200 78 -85 84 18 C 46 -4 14 8 -14 0 C -42 12 -60 4 -78 18 Z"
                fill="#040202"
              />
              <path
                d={`M -38 -295 C ${-96 + thrashX} -360 ${-114 - thrashX} -420 -88 -480 M 36 -285 C ${88 - thrashX} -345 ${102 + thrashX} -410 78 -470`}
                stroke="#040202"
                strokeWidth={24}
                strokeLinecap="round"
                fill="none"
              />
              <ellipse cx={-4} cy={-408} rx={13} ry={22 * rp} fill="#360503" />
            </g>
          )}
        </g>
      </g>

      {/* Sleeping Chachi + Bapu surging in to stop Deepu */}
      <g opacity={0.28 + 0.72 * b}>
        <Lie7 id="fe6ch" x={735} y={1620} s={0.72} t={t} k={0.35 + 0.55 * b} pal={RAZAI.maroon} flip />
        {bg > 0.04 && (
          <g opacity={bg} transform={`translate(${lerp(140, 290, bg)} 1640)`}>
            <Sitter7 id="fe6bp" x={0} y={0} s={0.98} t={t} k={0.55 + 0.35 * b} look="pagdi" pal={BAPU_PAL} eyes={1.5} />
            <path d={`M 105 -125 Q 165 -140 ${lerp(170, 224, bg)} ${lerp(-140, -116, bg)}`} stroke={BAPU_PAL.base} strokeWidth={32} strokeLinecap="round" fill="none" />
            <ellipse cx={lerp(178, 232, bg)} cy={lerp(-138, -114, bg)} rx={24} ry={18} fill={SKIN.mid} />
          </g>
        )}
      </g>
    </g>
  );
};

// 8. Articulated Prisoner Shadow ("शश्श्श") smoothly raising ONE elbow-forearm to lips, then sweeping smoothly left to point at corner lantern!
export const PrisonerPoint6: React.FC<{ t: number; flick: number; shss: number; point: number }> = ({
  t,
  flick,
  shss,
  point,
}) => {
  const f = clamp01(flick);
  const sh = ease(clamp01(shss));
  const pt = ease(clamp01(point));
  const kl = 0.86 + 0.1 * nz('pp6L', t * 5);

  // Single continuous articulated arm solver (resting down -> elbow bends up to lips -> sweeps left pointing to lantern)
  const shoulder: [number, number] = [-46, -270];
  const restElbow: [number, number] = [-72, -165];
  const restHand: [number, number] = [-60, -80];
  const lipElbow: [number, number] = [-118, -245];
  const lipHand: [number, number] = [-58, -355];
  const ptElbow: [number, number] = [-190, -215];
  const ptHand: [number, number] = [-365, -142];

  let ex = restElbow[0], ey = restElbow[1], hx = restHand[0], hy = restHand[1], tipX = hx, tipY = hy;
  if (pt > 0.02) {
    ex = lerp(lipElbow[0], ptElbow[0], pt);
    ey = lerp(lipElbow[1], ptElbow[1], pt);
    hx = lerp(lipHand[0], ptHand[0], pt);
    hy = lerp(lipHand[1], ptHand[1], pt);
    tipX = lerp(hx, hx - 54, pt);
    tipY = lerp(hy - 40, hy + 24, pt);
  } else {
    ex = lerp(restElbow[0], lipElbow[0], sh);
    ey = lerp(restElbow[1], lipElbow[1], sh);
    hx = lerp(restHand[0], lipHand[0], sh);
    hy = lerp(restHand[1], lipHand[1], sh);
    tipX = hx;
    tipY = hy - 36 * sh;
  }

  return (
    <g transform={`translate(540 1120) scale(${1.04 + pt * 0.14}) translate(-540 -1120)`}>
      <Room
        t={t}
        id="pp6"
        light={{ x: 165, y: 1580, k: kl * 0.48 }}
        door={false}
        wall={
          <g>
            <ellipse cx={590} cy={980} rx={360} ry={480} fill="#e8cfa2" opacity={0.18 * f} />
            <g opacity={0.58 + 0.42 * f} transform="translate(610 1300)">
              <path d="M -88 0 C -92 -125 -78 -255 -48 -330 C -26 -370 26 -370 48 -330 C 78 -255 92 -125 88 0 Z" fill="#060404" />
              <ellipse cx={0} cy={-385} rx={42} ry={50} fill="#060404" />
              <path d="M -52 -325 C -60 -395 -34 -445 0 -448 C 34 -445 60 -395 52 -325 Z" fill="#060404" />
              {/* Single smoothly sweeping articulated shadow arm */}
              {(sh > 0.02 || pt > 0.02) && (
                <g>
                  <path
                    d={`M ${shoulder[0]} ${shoulder[1]} Q ${ex} ${ey} ${hx} ${hy}`}
                    stroke="#060404"
                    strokeWidth={25}
                    strokeLinecap="round"
                    fill="none"
                  />
                  <path d={`M ${hx} ${hy} L ${tipX} ${tipY}`} stroke="#060404" strokeWidth={11} strokeLinecap="round" />
                </g>
              )}
            </g>
          </g>
        }
        front={
          <g>
            <Lantern x={165} y={1590} s={0.78} t={t} id="pp6L" lit={kl} glow={0.72} />
            <Lie7 id="pp6ch" x={665} y={1620} s={0.68} t={t} k={0.22 + 0.25 * f} pal={RAZAI.maroon} flip />
          </g>
        }
      />
    </g>
  );
};

// 9. Final Cliffhanger: Chachi starts lying flat -> SNAPS rigidly bolt upright on last headlight pulse (`sitUp` 0..1)
// staring unblinking toward the corner lantern, then headlights die completely while Chacha trembles reaching out.
export const ChachiSitUp6: React.FC<{ t: number; beamPulse: number; sitUp: number }> = ({ t, beamPulse, sitUp }) => {
  const b = clamp01(beamPulse);
  const su = ease(clamp01(sitUp));
  const kl = 0.85 + 0.08 * nz('cs6L', t * 5);
  const chachaReach = b < 0.08 ? clamp01((0.12 - b) * 8) : 0;
  return (
    <g transform={`translate(540 1200) scale(${1.12 + su * 0.05}) translate(-540 -1200)`}>
      <Room
        t={t}
        id="cs6"
        light={{ x: b > 0.15 ? 860 : 145, y: 1560, k: b > 0.15 ? 0.45 * b + 0.25 : kl * 0.25 }}
        warm={b > 0.15 ? '#bba27a' : '#8a5e36'}
        door={false}
        wall={
          <g>
            {/* Chacha's lying shadow only — Chachi's wall spot remains completely EMPTY even in bright headlight flash! */}
            {b > 0.08 && <Shade7 kind="lie" x={760} s={0.95} sy={2.1} t={t} i={4} flip />}
          </g>
        }
        front={
          <g>
            <Lantern x={145} y={1620} s={0.74} t={t} id="cs6L" lit={kl} glow={0.6} />
            <Lie7 id="cs6cha" x={745} y={1580} s={0.75} t={t} k={0.22 + 0.35 * b} pal={RAZAI7.kambal} phase={2.1} flip />
            {chachaReach > 0.1 && (
              <path
                d={`M 680 1535 Q 645 1515 ${lerp(660, 610, chachaReach + Math.sin(t * 14) * 0.05)} 1500`}
                stroke={SKIN.mid}
                strokeWidth={18}
                strokeLinecap="round"
                opacity={0.7 * kl}
              />
            )}
            {/* CHACHI physically snapping from flat horizontal sleep -> bolt upright 90° unblinking! */}
            {su < 0.35 ? (
              <Lie7 id="cs6chilie" x={515} y={1575} s={0.78} t={t} k={0.25 + 0.5 * b} pal={RAZAI.maroon} flip phase={0.2} />
            ) : (
              <g transform={`rotate(${(1 - clamp01((su - 0.35) / 0.65)) * 75} 515 1565)`}>
                <Sitter7 id="cs6chi" x={515} y={1565} s={1.08} t={t} k={0.25 + 0.5 * b} look="veil" pal={RAZAI.maroon} bangles eyes={2.1} phase={0.2} />
              </g>
            )}
          </g>
        }
      />
      {b < 0.12 && (
        <radialGradient id="cs6dark" cx={145} cy={1600} r={880} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#000" stopOpacity={0.18} />
          <stop offset="48%" stopColor="#000" stopOpacity={0.76} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.96} />
        </radialGradient>
      )}
      {b < 0.12 && <rect x={-300} y={-300} width={1680} height={2520} fill="url(#cs6dark)" />}
    </g>
  );
};
