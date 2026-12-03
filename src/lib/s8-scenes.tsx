// Story 8 ("नाख़ून मत काटना") Scene Compositions across Parts 1–5.
// Built on s8-art.tsx & props.tsx primitives. Low-key charcoal/indigo night palette,
// warm lantern amber (#E8A33D), blazing hearth (#ff7626), eerie blue nail flame (#3b8fff),
// and sharp crimson (#B3121B) strictly on threats and nail-count beats.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { Diya, OldWomanSilhouette, Smoke, Village } from './props';
import { Fog } from './effects';
import {
  Lantern,
  NakhchuniHand,
  NakhchuniSilhouette,
  NailState,
  S8_AMBER,
  S8_RED,
  S8Chulha,
  S8Cot,
  S8Foot,
  S8Hand,
  S8Potli,
  S8Room,
} from './s8-art';

type FiveNails = [NailState, NailState, NailState, NailState, NailState];
const nTuple = (a: NailState, b: NailState, c: NailState, d: NailState, e: NailState): FiveNails => [a, b, c, d, e];
const nz = (k: string, t: number) => noise2D(k, t, 0);

// Hanging nail-chimes / red threads used in P3 atari bells + P4 low potli
const RedThreadBells: React.FC<{ t: number; count: number; sway?: number; yTop?: number }> = ({
  t,
  count,
  sway = 1,
  yTop = 0,
}) => (
  <g>
    {Array.from({ length: count }).map((_, i) => {
      const x = 110 + ((i * 860) / Math.max(1, count - 1));
      const len = 290 + ((i * 137) % 340);
      const ang = Math.sin(t * (2.4 + (i % 5) * 0.4) + i * 1.1) * (5 + sway * 9);
      return (
        <g key={i} transform={`translate(${x} ${yTop}) rotate(${ang})`}>
          <line x1={0} y1={0} x2={0} y2={len} stroke="#7d121a" strokeWidth={2.5} opacity={0.82} />
          <path
            d={`M -6 ${len} Q 0 ${len + 26} 6 ${len} L 3 ${len - 8} H -3 Z`}
            fill="#d9cdb8"
            stroke="#54493c"
            strokeWidth={1.2}
          />
        </g>
      );
    })}
  </g>
);

// Cracked ceiling timber rafters with creeping shadow stain ("dhabba") for P2
const CeilingRafters: React.FC<{ t: number; smearSpread?: number; dropAmount?: number }> = ({
  t,
  smearSpread = 0.25,
  dropAmount = 0,
}) => (
  <g>
    <rect width={1080} height={640} fill="#060508" />
    {[140, 340, 560, 780, 960].map((bx, i) => (
      <g key={i}>
        <rect x={bx - 30} y={0} width={60} height={660} fill="#140e0a" />
        <line x1={bx - 24} y1={0} x2={bx - 24} y2={660} stroke="#2a1b11" strokeWidth={3} opacity={0.55} />
      </g>
    ))}
    {/* Lantern light from the room below washing up onto the ceiling, so the stain can be SEEN on a phone */}
    <defs>
      <radialGradient id="ceilUp" cx="50%" cy="100%" r="80%">
        <stop offset="0%" stopColor="#c27a3a" stopOpacity={0.32} />
        <stop offset="100%" stopColor="#c27a3a" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1080} height={660} fill="url(#ceilUp)" />
    {/* Wet black creeping stain between center rafters, its edge catching the light (👁️ visible before the scare) */}
    <ellipse
      cx={540}
      cy={270 + dropAmount * 180}
      rx={110 + smearSpread * 170}
      ry={55 + smearSpread * 95 + dropAmount * 140}
      fill="#020204"
      stroke="#7a5a3a"
      strokeOpacity={0.55 * (1 - dropAmount)}
      strokeWidth={4}
    />
    <ellipse cx={500} cy={235} rx={40 + smearSpread * 40} ry={10} fill="#9a7a58" opacity={0.18 * (1 - dropAmount)} />
    {/* JS2: the stain IS her, peeling off the rafters upside down (creature v2, lit by the lantern) */}
    {dropAmount > 0.05 && (
      <g opacity={Math.min(1, dropAmount * 2.5)}>
        <NakhchuniSilhouette x={540} y={-120 + dropAmount * 520} t={t} hanging s={0.62 + dropAmount * 0.45} light={1} />
      </g>
    )}
  </g>
);

// ---------- 1. Part 1 Frame 0 & Loop Seam: Charpai Rope + Pinky Nail + Brass Cutter ----------

export const S8HookCutScene: React.FC<{
  t: number;
  redPulse?: number;
  snagPull?: number;
  cutterClose?: number;
}> = ({ t, redPulse = 0, snagPull = 0, cutterClose = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill="#040508" />
    {/* Dim night mud wall & lantern glow from left corner */}
    <rect width={1080} height={1260} fill="#0c0806" opacity={0.85} />
    <Lantern x={175} y={620} t={t} id="s8hk" s={0.95} lit={0.82} glow={0.95} />
    {/* Woven charpai ropes slanting diagonally underneath */}
    <g transform="translate(0 920) rotate(-6)">
      <rect x={-120} y={80} width={1320} height={960} fill="#140d09" />
      {Array.from({ length: 13 }).map((_, i) => (
        <line
          key={`rh${i}`}
          x1={-100}
          y1={120 + i * 74}
          x2={1200}
          y2={120 + i * 74}
          stroke="#463220"
          strokeWidth={14}
          opacity={0.78}
        />
      ))}
      {Array.from({ length: 10 }).map((_, i) => (
        <line
          key={`rv${i}`}
          x1={40 + i * 118}
          y1={80}
          x2={40 + i * 118}
          y2={1040}
          stroke="#3b2919"
          strokeWidth={12}
          opacity={0.72}
        />
      ))}
    </g>
    {/* Caught fray rope thread pulling pinky nail upward subtly */}
    <path
      d={`M 365 1350 Q 430 ${1305 - snagPull * 18} 488 1245`}
      stroke="#785838"
      strokeWidth={4}
      fill="none"
    />
    {/* EASTER EGG (rewatch bait): in the dark far-right corner, a single long grey finger with a curled nail rests
        on the cot's edge, still, barely lit. Nobody points at it; viewers find it on the second watch. */}
    <g opacity={0.55}>
      <NakhchuniHand id="hkEgg" x={1010} y={1010} t={t * 0.15} s={0.62} ang={62} curl={0.65} reach={0.9} light={0.35} rim="#8a5a30" />
      <path d="M 960 940 H 1100 V 1010 Q 1030 1040 960 1000 Z" fill="#040508" />
    </g>
    {/* Threat crimson wash as hook tightens */}
    {redPulse > 0 && (
      <rect width={1080} height={1920} fill={S8_RED} opacity={redPulse * 0.16} />
    )}
    {/* Foreground human hand + brass nail cutter poised over pinky fingernail */}
    <S8Hand
      x={580}
      y={1440}
      t={t}
      s={1.55}
      rot={-16}
      nails={nTuple(cutterClose > 0.7 ? 'halfblack' : 'pink', 'pink', 'pink', 'pink', 'pink')}
      cutterAt={0}
    />
  </g>
);

// ---------- 2. Part 1 Village Blackout + Nani Sweeping + 60-yr Long Nails & Black Pinky ----------

export const S8VillageSweepScene: React.FC<{
  t: number;
  phase: 'village' | 'sweep' | 'nani-nails';
  blackout?: number;
  sweepProg?: number;
}> = ({ t, phase, blackout = 0, sweepProg = 0 }) => {
  if (phase === 'village') {
    const winThresholds = [0.15, 0.28, 0.42, 0.56, 0.72, 0.86];
    const windowsOff = winThresholds.map((w, i) => (blackout > w ? i : -1)).filter((i) => i >= 0);
    return (
      <g>
        <Village t={t} powerOff={blackout} windowsOff={windowsOff} />
        <Fog t={t} opacity={0.28} y={1280} />
      </g>
    );
  }
  if (phase === 'sweep') {
    const broomSway = Math.sin(t * 4.5 + sweepProg * 6) * 28;
    return (
      <g>
        <S8Room t={t} id="swp" lit={0.78} hearthGlow={0.22} />
        <Lantern x={240} y={480} t={t} id="s8swl" s={0.8} lit={0.86} glow={0.9} />
        <S8Cot x={790} y={1420} t={t} occupant="empty" />
        {/* Nani crouched with straw jhaadu sweeping dark floor corners */}
        <g transform={`translate(${430 + Math.sin(t * 1.4) * 24} 1270)`}>
          <OldWomanSilhouette x={0} y={0} s={0.92} fill="#090709" rim="#7a542d" />
          {/* Broomstick + splayed straw bristles sweeping dust */}
          <path
            d={`M -35 -120 L ${-155 + broomSway} 150`}
            stroke="#5a4024"
            strokeWidth={11}
            strokeLinecap="round"
          />
          <path
            d={`M ${-155 + broomSway} 150 L ${-210 + broomSway} 225 L ${-120 + broomSway} 230 Z`}
            fill="#8b6d3c"
            opacity={0.85}
          />
        </g>
        <Smoke x={300 + broomSway * 0.5} y={1485} t={t} amount={0.35} id="swp-dust" s={0.8} />
      </g>
    );
  }
  // phase === 'nani-nails': Nani's gnarled wrinkled palm with curved 60-yr old nails + pitch-black pinky
  return (
    <g>
      <S8Room t={t} id="nnl" lit={0.62} />
      <Diya x={210} y={1360} t={t} id="s8nnd" lit={0.92} s={1.15} glow={1.1} />
      {/* Aged dark forearm sleeve edge */}
      <rect x={440} y={1340} width={220} height={600} rx={36} fill="#36221b" />
      <S8Hand
        x={550}
        y={1320}
        t={t}
        s={1.55}
        rot={-8}
        nails={nTuple('black', 'cut', 'cut', 'cut', 'cut')}
        dripBlack={1}
      />
    </g>
  );
};

// ---------- 3. Part 1 Cut 1..10, JS1 Fingers Under Cot, 4% Phone, Sleep Maa, Paper ----------

export const S8CotCutAndUnderBedScene: React.FC<{
  t: number;
  mode: 'cut' | 'underbed' | 'phone' | 'maa' | 'kaagaz';
  cutCount?: number;
  jsReach?: number;
  phoneDark?: number;
}> = ({ t, mode, cutCount = 5, jsReach = 0, phoneDark = 0 }) => {
  if (mode === 'cut') {
    const kCut = nTuple(
      cutCount >= 1 ? 'missing' : 'pink',
      cutCount >= 3 ? 'missing' : 'pink',
      cutCount >= 6 ? 'missing' : 'pink',
      cutCount >= 8 ? 'missing' : 'pink',
      cutCount >= 10 ? 'missing' : 'pink',
    );
    const clipTotal = Math.min(9, cutCount);
    return (
      <g>
        <S8Room t={t} id="ct1" lit={0.55} />
        <S8Cot x={540} y={1440} t={t} occupant="empty" />
        {/* Anatomically Cupped Left Hand + Thumb Fold cradling clipped crescents (stops at 9 — pinky missing!) */}
        <g transform="translate(275 1300)">
          {/* Wrist & cupped open palm silhouette */}
          <path d="M -52 195 L -62 65 C -92 28 -98 -35 -68 -68 L -42 -96 L -28 -68 L -14 -105 L 4 -72 L 24 -104 L 38 -66 L 64 -84 L 82 -18 C 88 26 76 62 52 78 L 44 195 Z" fill="#5e3622" stroke="#1c0e07" strokeWidth={4} />
          {/* Curved inner cupped thumb rim & palm hollow shadow */}
          <path d="M 62 -16 Q 92 -42 108 -18 Q 102 18 66 36" fill="#6b3e28" stroke="#1c0e07" strokeWidth={3.5} />
          <ellipse cx={-2} cy={14} rx={52} ry={34} fill="#462516" opacity={0.75} />
          {Array.from({ length: clipTotal }).map((_, i) => (
            <path
              key={i}
              d={`M ${-34 + (i % 3) * 24} ${4 + Math.floor(i / 3) * 14} Q ${-24 + (i % 3) * 24} ${-5 + Math.floor(i / 3) * 14} ${-12 + (i % 3) * 24} ${4 + Math.floor(i / 3) * 14}`}
              stroke="#efe2cc"
              strokeWidth={4}
              fill="none"
            />
          ))}
        </g>
        <S8Hand
          x={680}
          y={1360}
          t={t}
          s={1.38}
          rot={-18}
          nails={kCut}
          cutterAt={Math.min(4, Math.floor(cutCount / 2.2))}
        />
      </g>
    );
  }

  if (mode === 'underbed') {
    // Low floor POV under wooden charpai: 10–12 absurdly long ash-grey fingers sliding out from void
    const reach = clamp01(jsReach);
    return (
      <g>
        <rect width={1080} height={1920} fill="#020204" />
        {/* Upper cot wooden frame & torn striped razai hanging over top */}
        <rect x={0} y={0} width={1080} height={660} fill="#160f0b" />
        <path d="M -20 560 Q 260 690 540 610 T 1100 660 L 1100 0 H -20 Z" fill="#231615" stroke="#080405" strokeWidth={6} />
        <rect x={80} y={540} width={78} height={960} fill="#26170e" />
        <rect x={922} y={540} width={78} height={960} fill="#26170e" />
        {/* Two real jointed grey hands slide out of the black under the cot, fingers curling toward us, the lantern
            catching their knuckles and nails (creature v2). A faint red bleed only, no big red disc. */}
        <ellipse cx={540} cy={1180} rx={460} ry={240} fill={S8_RED} opacity={0.05 + reach * 0.1} />
        <rect x={150} y={640} width={780} height={280} fill="#000" />
        <NakhchuniHand id="ubL" x={390} y={880 + reach * 40} t={t} s={2.1} ang={14 - reach * 10} curl={0.25 + reach * 0.55} reach={0.55 + reach * 0.75} light={0.9} rim="#e0a050" />
        <NakhchuniHand id="ubR" x={700} y={900 + reach * 30} t={t + 0.7} s={2.0} ang={-12 + reach * 8} curl={0.3 + reach * 0.5} reach={0.5 + reach * 0.8} light={0.85} rim="#e0a050" />
        {/* the dark the hands come out of, over their wrists */}
        <path d="M 150 640 H 930 V 900 Q 540 960 150 900 Z" fill="#000" opacity={0.92} />
        {/* Mud floor plane at bottom */}
        <rect x={0} y={1490} width={1080} height={430} fill="#0c0806" />
      </g>
    );
  }

  if (mode === 'phone') {
    const screenLit = Math.max(0.05, 1 - phoneDark);
    return (
      <g>
        <rect width={1080} height={1920} fill="#020305" />
        {/* Faint empty floor lit strictly by cool blue smartphone LED */}
        <ellipse cx={540} cy={1380} rx={360 * screenLit} ry={220 * screenLit} fill="#50709e" opacity={0.18 * screenLit} />
        {/* Hand clutching dark smartphone showing red 4% battery bar */}
        <g transform="translate(540 1040)" opacity={screenLit}>
          <rect x={-130} y={-230} width={260} height={460} rx={32} fill="#0c0f16" stroke="#2f3a4d" strokeWidth={5} />
          <rect x={-110} y={-200} width={220} height={390} rx={16} fill="#101a28" />
          {/* Low battery 4% warning badge */}
          <rect x={-52} y={-35} width={96} height={46} rx={6} fill="none" stroke={S8_RED} strokeWidth={5} />
          <rect x={44} y={-20} width={10} height={16} fill={S8_RED} />
          <rect x={-46} y={-29} width={14} height={34} fill={S8_RED} />
          <text
            x={0}
            y={56}
            textAnchor="middle"
            fill="#ff5c66"
            fontSize={38}
            fontWeight={800}
            fontFamily="sans-serif"
          >
            4%
          </text>
        </g>
      </g>
    );
  }

  if (mode === 'maa') {
    return (
      <g>
        <S8Room t={t} id="maa-s" lit={0.45} />
        <S8Cot x={540} y={1340} t={t} occupant="maa" bandagedHandOut />
      </g>
    );
  }

  // mode === 'kaagaz': Crumpled brown paper packet clasped tightly inside fist
  return (
    <g>
      <rect width={1080} height={1920} fill="#050507" />
      <g transform="translate(540 1160)">
        <ellipse cx={0} cy={60} rx={170} ry={130} fill="#7d4c35" stroke="#1e100a" strokeWidth={6} />
        {/* Folded crumpled paper corner peeking out between clenched knuckles */}
        <polygon points="-70,-60 75,-80 95,20 -55,40" fill="#8b7a5f" stroke="#2c2419" strokeWidth={4} />
        {[-90, -30, 30, 90].map((kx, i) => (
          <rect key={i} x={kx - 24} y={-35} width={48} height={95} rx={22} fill="#8c573d" stroke="#24140d" strokeWidth={4} />
        ))}
      </g>
    </g>
  );
};

// ---------- 4. Part 1 Fist -> Regrown Pitch-Black Pinky -> Self-Moving Line `|` -> Throat JS3 ----------

export const S8FistPaperAndLineScene: React.FC<{
  t: number;
  mode: 'regrow' | 'scratch' | 'nani-match' | 'clench' | 'maa-grip' | 'throat';
  burstPaper?: number;
  lineLen?: number;
  lunge?: number;
  grip?: number;
  pulse?: number;
}> = ({ t, mode, burstPaper = 0, lineLen = 0, lunge = 0, grip = 0, pulse = 0 }) => {
  // S1P1-standard false relief: Aaru crushes the black pinky inside his fist; it stops. Maa asleep, dim, behind.
  if (mode === 'clench') {
    const tremble = Math.sin(t * 23) * 2.2 + Math.sin(t * 9.7) * 1.4;
    return (
      <g>
        <S8Room t={t} id="clch" lit={0.22} />
        <g opacity={0.55}>
          <S8Cot x={820} y={1520} t={t} occupant="maa" k={0.35} />
        </g>
        <rect width={1080} height={1920} fill="#030304" opacity={0.35} />
        <g transform={`translate(${520 + tremble} 1180) scale(1.25)`}>
          <ellipse cx={0} cy={60} rx={170} ry={130} fill="#6e4330" stroke="#1e100a" strokeWidth={6} />
          {[-90, -30, 30, 90].map((kx, i) => (
            <rect key={i} x={kx - 24} y={-35} width={48} height={95} rx={22} fill="#7c4d36" stroke="#24140d" strokeWidth={4} />
          ))}
          {/* the black pinky nail jutting out of the fist, red-rimmed, throbbing until "रुक गई" */}
          <path d="M 118 -6 Q 178 18 166 78 Q 140 50 106 30 Z" fill="#030203" stroke={S8_RED} strokeWidth={4} />
        </g>
        <ellipse cx={690} cy={1200} rx={110} ry={90} fill={S8_RED} opacity={pulse * (0.18 + 0.14 * Math.sin(t * 8))} />
      </g>
    );
  }

  // Personal twist: Aaru's hands are both in his fist, yet something under Maa's cot is pulling her finger.
  if (mode === 'maa-grip') {
    const g = clamp01(grip);
    const pull = Math.sin(t * 5.5) * 4 * g;
    return (
      <g>
        <rect width={1080} height={1920} fill="#040305" />
        <ellipse cx={600} cy={1150} rx={420} ry={360} fill="#e89e58" opacity={0.06 + g * 0.05} />
        <g transform="translate(470 930) scale(2.7)">
          <S8Cot x={0} y={0} t={t} occupant="maa" bandagedHandOut k={0.55} />
        </g>
        {/* deep shadow under the cot */}
        <rect x={0} y={1080} width={1080} height={840} fill="#020203" opacity={0.75} />
        {/* Only the pull is shown (repetition budget: no third grey-hand reveal): the bandage strip on Maa's
            fingertip is drawn taut, straight down into the black under the cot, and twitches. */}
        <path
          d={`M 688 1290 Q ${694 + pull} ${1480 + g * 40} ${700 + pull * 1.5} 1920`}
          stroke="#cbbd9f"
          strokeWidth={9 + g * 3}
          fill="none"
          strokeLinecap="round"
          opacity={0.85}
        />
        <path d={`M 688 1290 Q ${694 + pull} ${1480 + g * 40} ${700 + pull * 1.5} 1920`} stroke="#7a1a1f" strokeWidth={2} fill="none" opacity={0.6} />
        <rect x={0} y={1460} width={1080} height={460} fill="#010102" opacity={0.6 + g * 0.2} />
      </g>
    );
  }

  if (mode === 'regrow') {
    return (
      <g>
        <S8Room t={t} id="rgr" lit={0.5} />
        <ellipse cx={540} cy={1350} rx={300} ry={180} fill={S8_RED} opacity={0.12} />
        <S8Hand
          x={560}
          y={1320}
          t={t}
          s={1.55}
          rot={-6}
          nails={nTuple('black', 'pink', 'pink', 'pink', 'pink')}
          dripBlack={1}
        />
      </g>
    );
  }

  if (mode === 'scratch') {
    const bp = clamp01(burstPaper);
    const l = clamp01(lineLen);
    return (
      <g>
        <rect width={1080} height={1920} fill="#050406" />
        <rect x={0} y={1020} width={1080} height={900} fill="#140f0c" />
        {/* JS2 paper blast fluttering shards */}
        {bp > 0 &&
          Array.from({ length: 10 }).map((_, i) => (
            <polygon
              key={i}
              points="0,0 44,-18 28,36 -18,22"
              fill="#b8a586"
              opacity={1 - bp * 0.85}
              transform={`translate(${540 + (i - 4.5) * 95 * (1 + bp)} ${880 - bp * (220 + (i % 3) * 140)}) rotate(${i * 42 + bp * 260})`}
            />
          ))}
        {/* Wet black vertical scratch line dragging straight down floor */}
        <path
          d={`M 380 1220 L 380 ${1220 + l * 420}`}
          stroke="#020203"
          strokeWidth={18}
          strokeLinecap="round"
        />
        <path
          d={`M 380 1220 L 380 ${1220 + l * 420}`}
          stroke={S8_RED}
          strokeWidth={4}
          strokeLinecap="round"
          opacity={0.75}
        />
        {/* Hand held down at right — pinky twitching far outward leaving the wet mark */}
        <S8Hand
          x={560}
          y={1280 + l * 210}
          t={t}
          s={1.45}
          rot={-10}
          nails={nTuple('black', 'pink', 'pink', 'pink', 'pink')}
          dripBlack={1}
        />
      </g>
    );
  }

  if (mode === 'nani-match') {
    return (
      <g>
        <rect width={1080} height={1920} fill="#040406" />
        <S8Hand x={330} y={1320} t={t} s={1.2} rot={12} nails={nTuple('black', 'cut', 'cut', 'cut', 'cut')} dripBlack={1} />
        <S8Hand
          x={760}
          y={1320}
          t={t}
          s={1.25}
          rot={-12}
          flipX
          nails={nTuple('black', 'pink', 'pink', 'pink', 'pink')}
          dripBlack={1}
        />
        <line x1={540} y1={850} x2={540} y2={1550} stroke={S8_RED} strokeWidth={3} opacity={0.35} />
      </g>
    );
  }

  // mode === 'throat': JS3 crimson-lit black clawed pinky lunging diagonally up toward contoured throat & jaw!
  const k = clamp01(lunge);
  return (
    <g>
      <rect width={1080} height={1920} fill="#030204" />
      <ellipse cx={540} cy={900} rx={460} ry={420} fill={S8_RED} opacity={0.18 + k * 0.36} />
      {/* Contoured silhouetted jaw, chin & vulnerable arched throat */}
      <path
        d="M 180 0 H 860 L 790 420 C 760 540 660 615 565 655 L 545 840 C 570 905 645 965 730 1015 H 350 C 415 955 445 875 435 765 C 425 655 340 595 255 510 Z"
        fill="#08060a"
        stroke="#4f171d"
        strokeWidth={4.5}
      />
      {/* Bony crooked darkened hand & razor pinky claw lunging diagonally straight at carotid throat */}
      <g transform={`translate(${660 - k * 145} ${1640 - k * 660}) rotate(${-22 + k * 14}) scale(${1.15 + k * 0.3})`}>
        <path d="M -52 160 L -44 -20 C -58 -85 -46 -135 0 -150 C 46 -135 58 -85 44 -20 L 52 160 Z" fill="#5f5a56" stroke="#2a2524" strokeWidth={4} />
        <path d="M -22 -140 L -18 -385 Q 0 -415 18 -385 L 22 -140 Z" fill="#6b6561" stroke="#2c2725" strokeWidth={3.5} />
        {/* grey mottled skin = the Nakhchuni's own hand, never Aaru's brown one */}
        <path d="M -58 -60 L -96 -250 Q -84 -270 -70 -252 L -36 -80 Z" fill="#59544f" stroke="#2a2524" strokeWidth={3} />
        {/* Glistening obsidian pointed claw */}
        <path d="M -15 -382 Q 2 -530 15 -382 Q 0 -362 -15 -382 Z" fill="#020203" stroke={S8_RED} strokeWidth={2.5} />
      </g>
    </g>
  );
};

// ---------- 5. Shared Recap Frame for P2, P3, P4, P5 ----------

export const S8RecapScene: React.FC<{ t: number; part: 2 | 3 | 4 | 5 }> = ({ t, part }) => {
  // Frame 0 of each part = that part's OWN nightmare image (Dec 2026 review: P2-P4 shared one red-disc template and
  // showed the full creature on frame 0, killing the mystery). No red disc; the creature never fully shown here.
  if (part === 2) {
    // The hunched grey back digging in the cold hearth ash (P2's nightmare image), back only.
    return <S8FlashbackBurnAndDhabbaScene t={t} mode="raakh-cliff" progress={0.15} />;
  }
  if (part === 3) {
    // The atari wall studded with hundreds of henna-stained nails (P3's nightmare image).
    return <S8AtariBellsAndFieldScene t={t} mode="bells-wall" progress={0.25} />;
  }
  if (part === 4) {
    // Something hanging upside down in the black of the straw shed: out of focus, only a lantern edge on it.
    return (
      <g>
        <rect width={1080} height={1920} fill="#030304" />
        <Fog t={t} opacity={0.42} y={1300} color="140,165,200" />
        <g style={{ filter: 'blur(5px)' }} opacity={0.85}>
          <NakhchuniSilhouette x={560} y={120} t={t} hanging s={1.05} light={0.35} />
        </g>
        <Lantern x={250} y={1480} t={t} id="rc4" s={0.8} lit={0.6} glow={0.7} />
      </g>
    );
  }
  // part 5: the last pink thumb among nineteen black nails, by the chulha's glow (P4's cliffhanger).
  return (
    <g>
      <S8Room t={t} id="rc5" lit={0.4} doorOpen={0.4} hearthGlow={0.5} />
      <S8Hand x={540} y={1280} t={t} s={1.45} nails={nTuple('black', 'black', 'black', 'black', 'halfblack')} dripBlack={1} />
      <rect width={1080} height={1920} fill="#05070e" opacity={0.25} />
    </g>
  );
};

// ---------- 6. Part 2 Flashback (1964), Blue Nail Fire, Bandaged Maa, Ceiling Dhabba, Raakh JS3 ----------

export const S8FlashbackBurnAndDhabbaScene: React.FC<{
  t: number;
  mode: 'sepia1964' | 'chulha-burn' | 'maa-bandages' | 'dhabba' | 'maa-misdirect' | 'raakh-cliff';
  progress?: number;
  blueFlare?: number;
  dropAmount?: number;
  cutStage?: number;
}> = ({ t, mode, progress = 0, blueFlare = 0, dropAmount = 0, cutStage = 0 }) => {
  if (mode === 'sepia1964') {
    return (
      <g>
        <S8Room t={t} id="sep64" lit={0.62} hearthGlow={0.85} blueFire={blueFlare} />
        <S8Chulha x={540} y={1440} t={t} fire={0.9} blue={blueFlare} flare={blueFlare * 0.4} />
        <OldWomanSilhouette x={280} y={1320} s={0.92} fill="#140d08" rim="#7a512a" />
        <S8Hand
          x={740}
          y={1280}
          t={t}
          s={1.1}
          rot={16}
          nails={nTuple('black', 'missing', 'missing', 'missing', 'missing')}
        />
      </g>
    );
  }

  if (mode === 'chulha-burn') {
    const jerk = clamp01(blueFlare);
    return (
      <g>
        <S8Room t={t} id="cb2" lit={0.55} hearthGlow={0.95} blueFire={0.55 + jerk * 0.45} />
        <S8Chulha x={540} y={1450} t={t} fire={1} blue={0.6 + jerk * 0.4} flare={jerk} s={1.15} />
        <S8Hand
          x={560 + jerk * 165}
          y={1140 - jerk * 95}
          t={t}
          s={1.25}
          rot={-12 + jerk * 24}
          nails={nTuple('black', 'missing', 'missing', 'missing', 'missing')}
          dripBlack={1}
        />
      </g>
    );
  }

  if (mode === 'maa-bandages') {
    const tuck = clamp01(progress);
    return (
      <g>
        <S8Room t={t} id="mbd" lit={0.55} hearthGlow={0.45} />
        {/* Deep maroon saree anchal edge pulling across wrist */}
        <path d="M 100 1920 Q 320 1320 620 1920 Z" fill="#3a1218" stroke="#180608" strokeWidth={6} />
        <S8Hand
          x={560 - tuck * 170}
          y={1280 + tuck * 140}
          t={t}
          s={1.42}
          rot={-14}
          nails={nTuple('bandaged', 'bandaged', 'bandaged', 'bandaged', 'bandaged')}
        />
      </g>
    );
  }

  if (mode === 'dhabba') {
    return (
      <g>
        <rect width={1080} height={1920} fill="#040508" />
        <CeilingRafters t={t} smearSpread={0.3 + progress * 0.55} dropAmount={dropAmount} />
        {/* Faint sleeper cot + red kalawa knot lowered cleanly below "चार।" caption */}
        <g transform="translate(0 880)">
          <S8Cot x={540} y={840} t={t} occupant="empty" />
          <line
            x1={290}
            y1={790}
            x2={dropAmount > 0.7 ? 380 : 490}
            y2={dropAmount > 0.7 ? 740 : 810}
            stroke={S8_RED}
            strokeWidth={7}
          />
          <S8Hand
            x={540}
            y={760}
            t={t}
            s={1.08}
            nails={nTuple(
              'black',
              cutStage >= 2 ? 'black' : 'pink',
              cutStage >= 3 ? 'black' : 'pink',
              cutStage >= 4 ? 'black' : 'pink',
              'pink',
            )}
          />
        </g>
      </g>
    );
  }

  if (mode === 'maa-misdirect') {
    return (
      <g>
        <S8Room t={t} id="mmd" lit={0.55} doorOpen={1} boltOpen={1} hearthGlow={0.22} />
        {/* Moonlit back door frame framing draped Maa standing with her own bandaged arm gripping the brass cutter! */}
        <g transform="translate(760 1110)">
          {/* Maroon cotton saree silhouette + pallu over head + rim highlight */}
          <path d="M -95 270 L -82 -40 C -85 -150 -48 -215 0 -225 C 48 -215 84 -150 86 -40 L 105 270 Z" fill="#1c0d11" stroke="#7d5347" strokeWidth={3.5} />
          <circle cx={0} cy={-268} r={46} fill="#140b0d" stroke="#7d5347" strokeWidth={3} />
          <path d="M -46 -275 C -46 -325 46 -325 46 -275 L 62 -175 L -62 -175 Z" fill="#2b1218" stroke="#855a4c" strokeWidth={3} />
          {/* Pale haunted eyes staring silently at Aaru */}
          <circle cx={-16} cy={-262} r={4} fill="#d6c5b4" />
          <circle cx={14} cy={-262} r={4} fill="#d6c5b4" />
          {/* Maa's attached forearm extending forward in gauze bandages holding brass nail cutter */}
          <path d="M -68 -85 L -165 -25" stroke="#2b1218" strokeWidth={36} strokeLinecap="round" fill="none" />
          <rect x={-215} y={-52} width={68} height={46} rx={12} fill="#d6cbb8" stroke="#6e5a46" strokeWidth={3} />
          <rect x={-278} y={-44} width={72} height={18} rx={5} fill="#c4943a" stroke="#4f350b" strokeWidth={2.5} />
        </g>
        {/* Foreground torn red kalawa on empty cot corner */}
        <S8Cot x={310} y={1450} t={t} occupant="empty" />
        <path d="M 190 1440 Q 250 1495 310 1560" stroke={S8_RED} strokeWidth={8} fill="none" strokeDasharray="24 10" />
      </g>
    );
  }

  // mode === 'raakh-cliff': Cold grey ash + hunched entity digging + 5th cut on bare foot ("…पाँच।")
  const rev = clamp01(progress);
  return (
    <g>
      <S8Room t={t} id="rkh" lit={0.35} hearthGlow={0.18} blueFire={0.4} />
      <S8Chulha x={540} y={1420} t={t} fire={0.1} blue={0.55} />
      <NakhchuniSilhouette x={520} y={1390} t={t} crouched={1} s={0.95 + rev * 0.15} />
      {rev > 0.35 && (
        <S8Foot
          x={540}
          y={1560}
          t={t}
          s={1.08 + rev * 0.12}
          nails={nTuple('black', 'pink', 'pink', 'pink', 'pink')}
          bleedIdx={0}
        />
      )}
    </g>
  );
};

// ---------- 7. Part 3 Straw Loft Bells, Henna Nails Wall, Lantern Shatter, Field Cliffhanger ----------

export const S8AtariBellsAndFieldScene: React.FC<{
  t: number;
  mode: 'atari-climb' | 'bells-wall' | 'blind-fall' | 'hay-fall' | 'field-cliff';
  progress?: number;
  cutCount?: number;
}> = ({ t, mode, progress = 0, cutCount = 5 }) => {
  if (mode === 'atari-climb') {
    const p = clamp01(progress);
    return (
      <g>
        <rect width={1080} height={1920} fill="#04060b" />
        <Fog t={t} opacity={0.32} y={1420} />
        {/* Straw loft dark plank facade + high wooden door */}
        <rect x={160} y={240} width={760} height={1260} fill="#140e0a" stroke="#2c1d12" strokeWidth={8} />
        <rect x={430} y={420} width={220} height={380} fill="#080608" stroke="#3c2617" strokeWidth={6} />
        {/* Stacked hay bundles at bottom right */}
        <ellipse cx={860} cy={1460} rx={210} ry={130} fill="#3d2f18" stroke="#181209" strokeWidth={5} />
        {/* Bamboo ladder leaning steeply upward */}
        <line x1={380} y1={1540} x2={480} y2={480} stroke="#4e3820" strokeWidth={18} />
        <line x1={520} y1={1540} x2={610} y2={480} stroke="#4e3820" strokeWidth={18} />
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1={390 + i * 12}
            y1={1420 - i * 125}
            x2={530 + i * 11}
            y2={1420 - i * 125}
            stroke="#654929"
            strokeWidth={11}
          />
        ))}
        {/* Ascending amber lantern */}
        <Lantern x={540} y={1280 - p * 680} t={t} id="atrl" s={0.78} lit={0.9} glow={1.05} />
      </g>
    );
  }

  if (mode === 'bells-wall') {
    const p = clamp01(progress);
    return (
      <g>
        <rect width={1080} height={1920} fill="#080607" />
        {/* Mud plaster wall embedded organically with 42 clustered curved henna-stained nails behind potli */}
        <rect x={90} y={240} width={900} height={1240} fill="#17110d" stroke="#2a1d14" strokeWidth={6} />
        {Array.from({ length: 42 }).map((_, i) => {
          const clusterX = 240 + ((i % 5) * 145) + nz(`cx${i}`, 1) * 65;
          const clusterY = 740 + (Math.floor(i / 5) * 72) + nz(`cy${i}`, 2) * 42;
          const ang = nz(`ca${i}`, 3) * 58;
          return (
            <path
              key={i}
              d="M 0 0 Q 11 -22 3 -40 Q -7 -20 0 0 Z"
              fill={i < 4 ? '#141013' : i % 3 === 0 ? '#872920' : '#a84735'}
              stroke="#3a120d"
              strokeWidth={1.6}
              transform={`translate(${clusterX} ${clusterY}) rotate(${ang}) scale(${0.8 + (i % 3) * 0.22})`}
            />
          );
        })}
        {/* Hanging red potli center */}
        <S8Potli x={540} y={540} t={t} s={1.15} glow={0.45 + p * 0.45} />
        {/* 14 visible swaying crimson threads weighted with clinking fingernails across ceiling */}
        <RedThreadBells t={t} count={14} sway={0.8 + p} yTop={80} />
        <Lantern x={240} y={1180} t={t} id="blw" s={0.72} lit={0.85} glow={0.95} />
      </g>
    );
  }

  if (mode === 'blind-fall') {
    const p = clamp01(progress);
    const lanternGone = p > 0.32;
    const snipFlash = Math.abs(Math.sin(t * 7.5)) > 0.72;
    return (
      <g>
        <rect width={1080} height={1920} fill={lanternGone ? '#020205' : '#080507'} />
        {!lanternGone && (
          <g transform={`rotate(${p * 110} 540 ${800 + p * 700})`}>
            <Lantern x={540} y={800 + p * 700} t={t} id="fln" s={0.9} lit={1 - p * 2.6} glow={1 - p * 2.8} />
          </g>
        )}
        {/* Claustrophobic blackout flashes (no giant text!): scissor steel glint + crimson nail slashes + trembling hand/foot silhouettes */}
        {lanternGone && (
          <g>
            <ellipse cx={540} cy={1260} rx={360} ry={220} fill={S8_RED} opacity={snipFlash ? 0.16 : 0.05} />
            <g opacity={0.42}>
              <S8Hand
                x={320}
                y={1350}
                t={t}
                s={0.92}
                rot={-16}
                nails={nTuple('black', 'black', 'black', 'black', cutCount >= 9 ? 'black' : 'pink')}
              />
              <S8Foot
                x={760}
                y={1390}
                t={t}
                s={0.92}
                rot={14}
                nails={nTuple(cutCount >= 10 ? 'black' : 'pink', cutCount >= 11 ? 'black' : 'pink', 'pink', 'pink', 'pink')}
              />
            </g>
            {/* Brief metallic snip slash arc synced cleanly in blackout */}
            {snipFlash && (
              <path
                d={`M ${280 + ((cutCount * 97) % 380)} ${940 + ((cutCount * 73) % 240)} L ${420 + ((cutCount * 113) % 360)} ${1040 + ((cutCount * 61) % 240)}`}
                stroke="#e8eff8"
                strokeWidth={7}
                strokeLinecap="round"
                opacity={0.78}
              />
            )}
          </g>
        )}
      </g>
    );
  }

  if (mode === 'hay-fall') {
    const p = clamp01(progress);
    return (
      <g>
        <rect width={1080} height={1920} fill="#05070e" />
        {/* Silver moonlight streaming down from open square wooden loft hatch as potli is yanked upward */}
        <polygon points="360,120 720,120 960,1520 120,1520" fill="#7c96bd" opacity={0.14} />
        <rect x={0} y={0} width={1080} height={180} fill="#120c08" />
        <rect x={360} y={40} width={360} height={140} fill="#030408" stroke="#2c1d11" strokeWidth={8} />
        <g transform={`translate(0 ${-p * 195})`}>
          <S8Potli x={540} y={240} t={t} s={0.92} glow={0.75} />
        </g>
        {/* Scattered golden-brown straw bundles at barn floor */}
        <rect x={0} y={1420} width={1080} height={500} fill="#141009" />
        <ellipse cx={260} cy={1510} rx={240} ry={90} fill="#3c2d17" stroke="#181208" strokeWidth={4} />
        <ellipse cx={820} cy={1530} rx={260} ry={95} fill="#362814" stroke="#181208" strokeWidth={4} />
        {Array.from({ length: 16 }).map((_, i) => (
          <line
            key={i}
            x1={90 + i * 64}
            y1={1470 + (i % 3) * 28}
            x2={140 + i * 62}
            y2={1555 + (i % 2) * 30}
            stroke="#594322"
            strokeWidth={5}
            strokeLinecap="round"
          />
        ))}
        {/* Moonlit view: blackened 9 hand nails + 2 fresh black foot nails (= 11/20)! */}
        <S8Hand x={330} y={1310} t={t} s={1.08} rot={-12} nails={nTuple('black', 'black', 'black', 'black', 'black')} dripBlack={1} />
        <S8Foot x={740} y={1365} t={t} s={1.08} rot={10} nails={nTuple('black', 'black', 'pink', 'pink', 'pink')} />
      </g>
    );
  }

  // mode === 'field-cliff': Mist-shrouded field behind house: kneeling Maa ("ले…") & 2x giant Nakhchuni anchored in reeds
  const rise = clamp01(progress);
  return (
    <g>
      <rect width={1080} height={1920} fill="#04060c" />
      <defs>
        <radialGradient id="fld-mist" cx={560} cy={1040} r={620} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3b4f6e" stopOpacity={0.34} />
          <stop offset="60%" stopColor="#172030" stopOpacity={0.16} />
          <stop offset="100%" stopColor="#04060c" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* Cold silver moon mist backlit behind figure silhouettes */}
      <circle cx={820} cy={380} r={145} fill="#2d3c56" opacity={0.42} />
      <rect width={1080} height={1920} fill="url(#fld-mist)" />
      <Fog t={t} opacity={0.62} y={1360} color="145,170,210" />
      {/* 2x towering Nakhchuni silhouette emerging vertically right out of earth mist behind kneeling Maa */}
      {/* 👁️ She is already there from the first frame of the field, bent like a dead tree in the fog behind Maa,
          moon-rimmed; on the hit she straightens and rises. */}
      <g transform={`translate(0 ${200 - rise * 200})`} opacity={0.62 + rise * 0.38}>
        <NakhchuniSilhouette x={600} y={1540} t={t} s={1.68} crouched={1 - rise} light={0.75 + rise * 0.25} />
      </g>
      <rect x={0} y={1460} width={1080} height={460} fill="#06090e" />
      {/* Ragged field reeds at dark earth horizon */}
      {Array.from({ length: 18 }).map((_, i) => (
        <path
          key={i}
          d={`M ${40 + i * 62} 1480 Q ${52 + i * 62 + Math.sin(t * 2 + i) * 14} 1330 ${38 + i * 62} 1270`}
          stroke="#0f151f"
          strokeWidth={6}
          fill="none"
        />
      ))}
      {/* Small vulnerable silhouette of Maa kneeling ahead in field holding out one hand */}
      <g transform="translate(390 1440) scale(0.74)">
        <OldWomanSilhouette x={0} y={0} s={0.95} fill="#0c0b10" rim="#5a7090" />
      </g>
    </g>
  );
};

// ---------- 8. Part 4 Self-Drag to Latch, Nailed B&W Photo, Half-Face JS2, Rapid 19, Pink Thumb JS3 ----------

export const S8DragPhotoHalfFaceThumbScene: React.FC<{
  t: number;
  mode: 'self-drag' | 'low-photo' | 'halfface-snip' | 'nani-fire' | 'lone-thumb';
  progress?: number;
  clipCount?: number;
}> = ({ t, mode, progress = 0, clipCount = 11 }) => {
  if (mode === 'self-drag') {
    const p = clamp01(progress);
    return (
      <g>
        <S8Room t={t} id="sd4" lit={0.48} boltOpen={p} doorOpen={p * 0.45} hearthGlow={0.35} />
        <S8Cot x={260} y={1450} t={t} occupant="empty" />
        {/* Self-moving blackened arms stretching straight up toward iron kundi */}
        <S8Hand
          x={520}
          y={1280 - p * 230}
          t={t}
          s={1.32}
          nails={nTuple('black', 'black', 'black', 'black', 'pink')}
          dripBlack={1}
        />
      </g>
    );
  }

  if (mode === 'low-photo') {
    const p = clamp01(progress);
    return (
      <g>
        <rect width={1080} height={1920} fill="#070507" />
        <rect x={80} y={120} width={920} height={1540} fill="#140e0b" />
        {/* Potli hanging low at iron kundi level */}
        <S8Potli x={320} y={960} t={t} s={1.08} glow={0.55} />
        {/* Aged Sepia Studio Print of Young Maa + Baby Aaru nailed to mud wall: WHITE GAUZE ON BOTH HANDS 22 YRS AGO! */}
        <g transform={`translate(${660 - p * 30} 820) rotate(-3) scale(${1 + p * 0.14})`}>
          <rect x={-195} y={-240} width={390} height={480} rx={6} fill="#9c8b70" stroke="#2c2419" strokeWidth={10} />
          <rect x={-168} y={-210} width={336} height={392} fill="#342d26" />
          {[[-178, -222], [178, -222], [-178, 222], [178, 222]].map(([nx, ny], i) => (
            <circle key={i} cx={nx} cy={ny} r={10} fill="#b2a898" stroke="#18130f" strokeWidth={3} />
          ))}
          {/* Young Maa portrait bust: hair bun, hairline, cotton saree shoulder pallu, tender face cradling baby */}
          <circle cx={-12} cy={-125} r={22} fill="#14110f" />
          <ellipse cx={-12} cy={-96} rx={42} ry={46} fill="#705e4d" stroke="#1d1814" strokeWidth={3} />
          <path d="M -54 -105 C -52 -152 28 -152 30 -105 C 8 -122 -28 -122 -54 -105 Z" fill="#171412" />
          <circle cx={-12} cy={-106} r={3} fill="#5e1b18" />
          <path d="M -112 145 L -95 -28 Q -12 -52 72 -28 L 95 145 Z" fill="#4f362e" stroke="#1b1512" strokeWidth={3} />
          <path d="M -68 -36 L 68 95 L 48 128 L -84 -4 Z" fill="#6b4b3e" opacity={0.7} />
          {/* Swaddled Baby Aaru bundled cleanly across chest */}
          <ellipse cx={36} cy={42} rx={64} ry={42} transform="rotate(-14 36 42)" fill="#8c7d65" stroke="#2b231b" strokeWidth={3} />
          <circle cx={72} cy={14} r={26} fill="#7d6956" stroke="#261f18" strokeWidth={2.5} />
          {/* CRITICAL TWIST CLUE: Bandaged gauze fingers holding baby on BOTH left and right sides! */}
          <g transform="translate(-48 48) rotate(-18)">
            <rect x={-18} y={-24} width={52} height={38} rx={10} fill="#dfd4bd" stroke="#524638" strokeWidth={3} />
            <line x1={-8} y1={-24} x2={-8} y2={14} stroke="#8c7a62" strokeWidth={2} />
            <line x1={8} y1={-24} x2={8} y2={14} stroke="#8c7a62" strokeWidth={2} />
          </g>
          <g transform="translate(88 68) rotate(24)">
            <rect x={-18} y={-20} width={48} height={34} rx={10} fill="#dfd4bd" stroke="#524638" strokeWidth={3} />
            <line x1={-6} y1={-20} x2={-6} y2={14} stroke="#8c7a62" strokeWidth={2} />
          </g>
          <text x={0} y={214} textAnchor="middle" fill="#2e2418" fontSize={22} fontWeight={900} fontFamily="serif">
            1984 · बाँदा गाँव
          </text>
        </g>
      </g>
    );
  }

  if (mode === 'halfface-snip') {
    const jolt = clamp01(progress);
    const allBlack = clipCount >= 19;
    return (
      <g>
        <rect width={1080} height={1920} fill="#030204" />
        {/* Swinging dim lantern arc illuminating sunken hollow eye & jagged nail-teeth on exposed half-face */}
        <ellipse cx={585} cy={690 + jolt * 100} rx={165} ry={175} fill={S8_AMBER} opacity={0.2} />
        {/* Ceiling upside-down hanging HALF-FACE (left half masked under shadow band; right eye & nail grin exposed!) */}
        <g transform={`translate(540 ${-160 + jolt * 110}) scale(${1.05 + jolt * 0.22})`}>
          <NakhchuniSilhouette x={0} y={0} t={t} hanging halfFace={1} s={1.26} />
        </g>
        {/* Hard black shadow slice burying left half of face so STRICTLY half-face is visible */}
        <rect x={0} y={240} width={536} height={660} fill="#030204" opacity={0.94} />
        {/* Rapid 11..19 snips: Foot nails snip black alongside trembling lone pink thumb! */}
        <S8Foot
          x={290}
          y={1560}
          t={t}
          s={1.08}
          rot={-10}
          nails={nTuple(
            'black',
            'black',
            clipCount >= 14 ? 'black' : 'pink',
            clipCount >= 16 ? 'black' : 'pink',
            allBlack ? 'black' : clipCount >= 18 ? 'halfblack' : 'pink',
          )}
          bleedIdx={clipCount >= 14 ? 4 : 2}
        />
        <S8Hand
          x={745}
          y={1525}
          t={t}
          s={1.16}
          nails={nTuple('black', 'black', 'black', 'black', 'pink')}
          cutterAt={clipCount % 4}
          dripBlack={1}
        />
      </g>
    );
  }

  if (mode === 'nani-fire') {
    return (
      <g>
        <S8Room t={t} id="nf4" lit={0.72} hearthGlow={0.85} />
        <OldWomanSilhouette x={360} y={1340} s={0.96} fill="#0c090c" rim={S8_AMBER} />
        <S8Chulha x={495} y={1160} t={t} fire={1} flare={0.65} s={0.65} />
        <Smoke x={495} y={960} t={t} amount={0.65} id="nf-smk" />
      </g>
    );
  }

  // mode === 'lone-thumb': 4 blackened fingers + creeping hairline black streak halfway up ONLY PINK RIGHT THUMB + silent doorway Maa
  const creep = clamp01(progress);
  return (
    <g>
      <S8Room t={t} id="lt4" lit={0.5} doorOpen={0.4} />
      <OldWomanSilhouette x={840} y={1220} s={0.72} fill="#07060a" rim="#48566e" />
      <S8Hand
        x={450}
        y={1485}
        t={t}
        s={1.36}
        rot={8}
        nails={nTuple('black', 'black', 'black', 'black', creep > 0.25 ? 'halfblack' : 'pink')}
        dripBlack={creep}
      />
    </g>
  );
};

// ---------- 9. Part 5 Amavas Finale: Bound Hearth, Grip JS1, Unwrap Scarred Maa, Potli Fire JS2/JS3, Heal & Box ----------

export const S8AmavasFinaleScene: React.FC<{
  t: number;
  mode: 'bound-hearth' | 'frame-grip' | 'unwrap-truth' | 'twist-card' | 'potli-fire' | 'burn-heal-end';
  progress?: number;
  boltOpen?: number;
}> = ({ t, mode, progress = 0, boltOpen = 0 }) => {
  if (mode === 'bound-hearth') {
    return (
      <g>
        <S8Room t={t} id="bh5" lit={0.75} hearthGlow={0.95} doorOpen={boltOpen * 0.25} boltOpen={boltOpen} />
        <S8Chulha x={420} y={1450} t={t} fire={0.95} s={1.08} />
        {/* Rough hemp rope lashing wrists firmly to stove corner */}
        <path d="M 380 1540 C 440 1440 500 1380 560 1360" stroke="#7d5d38" strokeWidth={12} fill="none" />
        <S8Hand x={600} y={1360} t={t} s={1.15} nails={nTuple('black', 'black', 'black', 'black', 'pink')} />
        {/* Maa calmly crossing rear threshold toward kundi */}
        <OldWomanSilhouette x={820} y={1160} s={0.86} fill="#0c090d" rim="#7e5530" />
      </g>
    );
  }

  if (mode === 'frame-grip') {
    const p = clamp01(progress);
    return (
      <g>
        <S8Room t={t} id="fg5" lit={0.58} doorOpen={0.92} boltOpen={1} hearthGlow={0.95} />
        <S8Chulha x={540} y={1460} t={t} fire={0.98} s={1.1} />
        {/* Towering foreground wooden chaukhat doorposts framing Nakhchuni inside doorway */}
        <rect x={54} y={240} width={96} height={1380} fill="#1d1008" stroke="#0c0603" strokeWidth={4} />
        <rect x={930} y={240} width={96} height={1380} fill="#1d1008" stroke="#0c0603" strokeWidth={4} />
        <rect x={40} y={210} width={1000} height={82} fill="#160c05" stroke="#0a0502" strokeWidth={4} />
        {/* JS1: two long jointed grey hands curl INWARD around the left and right chaukhat jambs (creature v2) */}
        <NakhchuniHand id="fgL" x={150} y={880} t={t} s={1.5} ang={-78} curl={0.55 + p * 0.3} reach={0.8} light={0.95} rim="#e8a050" />
        <NakhchuniHand id="fgR" x={930} y={900} t={t + 0.5} s={1.5} ang={78} curl={0.55 + p * 0.3} reach={0.8} light={0.95} rim="#e8a050" />
        {/* Shadowy tall Nakhchuni prowling just past the open doorframe outside firelight */}
        <NakhchuniSilhouette x={540 + Math.sin(t * 2.1) * 145 * p} y={1240} t={t} s={1.34} />
      </g>
    );
  }

  if (mode === 'unwrap-truth') {
    const unw = clamp01(progress);
    return (
      <g>
        <S8Room t={t} id="ut5" lit={0.72} hearthGlow={0.92} />
        <S8Chulha x={540} y={1540} t={t} fire={0.9} s={0.9} />
        {/* Unwinding white cotton bandage ribbons falling away from Maa's smooth healed zero-nail fingertips */}
        {unw < 0.85 && (
          <path
            d={`M 360 ${1220 + unw * 220} Q 540 ${1140 + unw * 180} 720 ${1280 + unw * 260}`}
            stroke="#c8bea8"
            strokeWidth={24}
            fill="none"
            opacity={1 - unw * 0.9}
          />
        )}
        <S8Hand
          x={540}
          y={1280}
          t={t}
          s={1.58}
          nails={
            unw > 0.35
              ? nTuple('none', 'none', 'none', 'none', 'none')
              : nTuple('bandaged', 'bandaged', 'bandaged', 'bandaged', 'bandaged')
          }
        />
      </g>
    );
  }

  if (mode === 'twist-card') {
    return (
      <g>
        <rect width={1080} height={1920} fill="#030204" />
        <ellipse cx={540} cy={960} rx={480} ry={480} fill={S8_RED} opacity={0.14} />
      </g>
    );
  }

  if (mode === 'potli-fire') {
    const p = clamp01(progress);
    const blue = p > 0.45 ? clamp01((p - 0.45) * 2.2) : 0;
    return (
      <g>
        <S8Room t={t} id="pf5" lit={0.75} hearthGlow={1} blueFire={blue} doorOpen={0.7} />
        <S8Chulha x={540} y={1440} t={t} fire={1} blue={blue} flare={blue} s={1.25} />
        {/* Red potli arcing straight down into blazing blue hearth flames as scarred hands hold it down */}
        <S8Potli x={540} y={1020 + p * 360} t={t} s={1.1} glow={0.75 + blue * 0.25} />
        {/* Pink thumb hooking red string at top of pull */}
        {p < 0.55 && (
          <S8Hand x={370} y={1180} t={t} s={1.2} rot={18} nails={nTuple('black', 'black', 'black', 'black', 'pink')} />
        )}
        {p > 0.4 && (
          <S8Hand x={710} y={1320} t={t} s={1.25} rot={-22} flipX nails={nTuple('none', 'none', 'none', 'none', 'none')} />
        )}
      </g>
    );
  }

  // mode === 'burn-heal-end': JS3 blue fire runs to her at the door, she drags herself out burning -> false relief -> Nani's pinky regrows black -> outside: one raised finger with the single 1964 nail -> "…एक।" lunge -> tied cutter box
  const p = clamp01(progress);
  if (p < 0.34) {
    const burnP = p / 0.34;
    return (
      <g>
        <S8Room t={t} id="bhf" lit={0.78} hearthGlow={1} blueFire={1} />
        <S8Chulha x={540} y={1490} t={t} fire={1} blue={1} flare={1} s={1.28} />
        {/* She never comes near the hearth fire (rule): the blue fire runs from the burning potli along the floor to
            her, at the doorway; burning, she drags herself backwards OUT into the dark (not "turned to ash"). */}
        <path d={`M 540 1470 Q 700 ${1500 - burnP * 40} ${860 + burnP * 60} 1480`} stroke="#4ca8ff" strokeWidth={10 + burnP * 10} opacity={0.6 * Math.min(1, burnP * 3)} fill="none" strokeLinecap="round" />
        <g opacity={1 - burnP * 0.75} transform={`translate(${burnP * 260} 0)`}>
          <NakhchuniSilhouette x={880} y={1460} t={t} s={1.1} crouched={0.4 + burnP * 0.6} flaming={1} light={1} />
        </g>
        {Array.from({ length: 18 }).map((_, i) => (
          <circle
            key={i}
            cx={340 + ((i * 89) % 400)}
            cy={1380 - ((burnP * 1100 + i * 75) % 980)}
            r={4 + (i % 4) * 2.5}
            fill={i % 2 === 0 ? '#4ca8ff' : '#ff9a3d'}
            opacity={0.75}
          />
        ))}
      </g>
    );
  }
  if (p < 0.58) {
    // OPTION 1 INTERLUDE: False 2s relief collapses as Maa stares horrified & Nani's 60-yr pinky snaps back pitch black!
    const q = (p - 0.34) / 0.24;
    const reBlack = q > 0.38;
    return (
      <g>
        <S8Room t={t} id="hld" lit={0.56 - q * 0.14} hearthGlow={0.45 - q * 0.25} doorOpen={q * 0.28} />
        <Lantern x={210} y={640} t={t} id="s8hdl" s={0.78} lit={0.85 - q * 0.3} glow={0.75} />
        <S8Chulha x={540} y={1510} t={t} fire={0.28 - q * 0.18} s={0.88} />
        {/* Left: Aaru's shed pink nails beside Maa's trembling charred nail-less hands frozen in dread (NO hugs) */}
        <S8Hand x={235} y={1400} t={t} s={0.84} rot={12} nails={nTuple('pink', 'pink', 'pink', 'pink', 'pink')} />
        <S8Hand x={440} y={1360} t={t} s={0.94} rot={-6} nails={nTuple('none', 'none', 'none', 'none', 'none')} />
        {/* Right: Nani's gnarled forearm extending — 60-yr pinky nail regrows pitch-black right in front of them! */}
        <S8Hand
          x={785}
          y={1355}
          t={t}
          s={1.12}
          rot={-10}
          flipX
          nails={nTuple(reBlack ? 'black' : 'cut', 'cut', 'cut', 'cut', 'cut')}
          dripBlack={reBlack ? 1 : 0}
        />
        {reBlack && (
          <ellipse cx={730} cy={1210} rx={125} ry={95} fill={S8_RED} opacity={0.18 + 0.08 * Math.sin(t * 9)} />
        )}
      </g>
    );
  }
  if (p < 0.85) {
    // OPTION 1 CLIMAX ("…बीस।"): 1964 unbroken nail gleams in ash as broken threshold blooms giant Nakhchuni shadow inward!
    const cp = (p - 0.58) / 0.27;
    const vib = Math.sin(t * 24) * 2.2;
    const lungeIn = cp > 0.72 ? clamp01((cp - 0.72) / 0.22) : 0;
    return (
      <g>
        <S8Room t={t} id="ash5" lit={0.24} doorOpen={0.45 + cp * 0.55} boltOpen={1} hearthGlow={0.08} />
        <S8Chulha x={540} y={1375} t={t} fire={0.03} s={1.45} />
        {/* Outside the open door, low in the dark: the scorched thing, crouched. One long finger lifts into the
            lantern edge, and on it a single black nail glints: Nani's 1964 nail, never in the potli. */}
        <g transform={`translate(${780 + vib} 1180)`} opacity={0.55 + cp * 0.45}>
          <NakhchuniHand id="ashF" x={0} y={0} t={t * 0.4} s={1.15} ang={176} curl={0.15} reach={1.1} light={0.7} rim="#8a4a30" />
          <ellipse cx={8} cy={-300} rx={16} ry={9} fill={S8_RED} opacity={0.35 + 0.2 * Math.sin(t * 6)} />
        </g>
        {/* Towering shadow rising wide inside unlocked black doorway as "…बीस।" approaches */}
        <g
          transform={`translate(0 ${(1 - cp) * 90 - lungeIn * 140}) scale(${1 + lungeIn * 0.38})`}
          style={{ transformOrigin: '540px 1240px' }}
          opacity={0.28 + cp * 0.5 + lungeIn * 0.22}
        >
          <NakhchuniSilhouette x={540} y={1340} t={t} s={1.45} />
        </g>
      </g>
    );
  }
  // Final closing shot: dark wooden box wrapped with red kalawa below EndCard button (loops cleanly to P5 Frame 0)
  return (
    <g>
      <rect width={1080} height={1920} fill="#040508" />
      <S8Chulha x={540} y={1580} t={t} fire={0.28} s={0.9} />
      <g transform="translate(540 1485) scale(0.86)">
        <rect x={-160} y={-85} width={320} height={165} rx={16} fill="#1f140d" stroke="#472d1b" strokeWidth={5} />
        <line x1={-160} y1={-4} x2={160} y2={-4} stroke={S8_RED} strokeWidth={14} />
        <line x1={0} y1={-85} x2={0} y2={80} stroke={S8_RED} strokeWidth={14} />
        <circle cx={0} cy={-4} r={16} fill={S8_RED} />
      </g>
    </g>
  );
};

export const S8EndBg: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <S8Room t={t} id="endbg" lit={0.26} hearthGlow={0.18} />
    <S8Chulha x={540} y={1600} t={t} fire={0.22} s={0.85} />
  </g>
);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// Tension beat for lore stretches (Dec 2026 review: "40s lecture, viewers swipe"): at each time in `at`, a long
// grey finger slides in from a frame edge for ~1.1 s and taps once, then withdraws. Pair with a nail-scratch cue.
export const S8TensionBeats: React.FC<{ t: number; at: number[] }> = ({ t, at }) => (
  <g>
    {at.map((a, i) => {
      const lt = t - a;
      if (lt < 0 || lt > 1.2) return null;
      const inP = lt < 0.35 ? lt / 0.35 : lt > 0.85 ? (1.2 - lt) / 0.35 : 1;
      const left = i % 2 === 0;
      const y = 520 + (i % 3) * 260;
      return (
        <g key={i} opacity={0.9}>
          <NakhchuniHand
            id={`tb${i}`}
            x={left ? -40 + inP * 150 : 1120 - inP * 150}
            y={y}
            t={t}
            s={1.1}
            ang={left ? -90 : 90}
            curl={0.35 + Math.max(0, Math.sin(lt * 9)) * 0.25}
            reach={0.9}
            light={0.55}
            rim="#b07a44"
          />
        </g>
      );
    })}
  </g>
);
