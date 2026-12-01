// Story 7 (बत्ती मत बुझाना) Part 7 "सत्तर साल पहले" SVG Animation Library.
// Built directly on Part 1 / Part 2 / Part 6 visual grammar:
// - Humans: lantern-lit amber edge, coloured block-print razais, bangles, subtle chest breathing.
// - Shadows: flat blurred ink on the gobar plaster wall (except Badki: immovable crisp edges).
// - Story 7 Lore locked: Khaali Chachi casts ZERO wall shadow; Badki's shadow-play tells the reverse truth;
//   in trembling low wick every shadow surges to the flame; in JS3 real Dadi stays still while her shadow head turns;
//   in the fallen mirror Dadi is absent while the lit brass lantern hovers alone over an empty lap!
import React from 'react';
import { noise2D } from '@remotion/noise';
import { AMBER, Lantern, mixHex } from './ut';
import { Badki7, Dadi7, Lie7, LN7, RAZAI, RAZAI7, Room, Shade7, Sitter7, type RazaiPal } from './bm-p1';
import { PrisonerPoint6 } from './bm-p6';

const SH = '#050302';
const BASE = 1300;
const SKIN = { dark: '#2a170d', mid: '#5a341e', lit: '#d8925a', hi: '#ffe4b0' };
const ease = (p: number) => p * p * (3 - 2 * p);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const nz = (key: string, t: number, i = 0) => noise2D(key, t, i);

const CHACHI_PAL: RazaiPal = { base: '#2c1e2a', print: '#7d5072', edge: '#a26b92' };
const BAPU_PAL: RazaiPal = { base: '#2c342e', print: '#5c6c60', edge: '#7a8a78' };

const PegMirror: React.FC<{ x: number; y: number; tilt?: number; dropY?: number; shake?: number }> = ({
  x,
  y,
  tilt = 0,
  dropY = 0,
  shake = 0,
}) => (
  <g transform={`translate(${x + Math.sin(shake * 42) * 5 * (shake > 0 ? 1 : 0)} ${y + dropY}) rotate(${tilt})`}>
    {/* Iron wall peg (khunti) */}
    <circle cx={0} cy={-78} r={6} fill="#1f1a17" />
    {/* Turned wood-backed mirror hung face-to-wall */}
    <rect x={-52} y={-68} width={104} height={138} rx={12} fill="#1c1109" stroke="#362213" strokeWidth={5} />
    <rect x={-38} y={-52} width={76} height={106} rx={6} fill="#120b06" />
    <line x1={-36} y1={-66} x2={0} y2={-78} stroke="#4e3b2a" strokeWidth={2.5} />
    <line x1={36} y1={-66} x2={0} y2={-78} stroke="#4e3b2a" strokeWidth={2.5} />
  </g>
);

// ---------- 0. Recap (Chachi pointing from P6) & Hook (Grandma breathing out-of-sync with wall shadow) ----------

export const P7RecapFrame: React.FC<{ t: number }> = ({ t }) => (
  <PrisonerPoint6 t={t} flick={0.62} shss={1} point={1} />
);

export const GrandmaHook7: React.FC<{ t: number; z?: number }> = ({ t, z = 1 }) => {
  const k = 0.88 + 0.1 * nz('ghk', t * 6);
  const shadowLag = 0; // Horror tell: her real chest breathes gently, her wall shadow is completely dead!
  return (
    <g transform={`translate(540 1200) scale(${z}) translate(-540 -1200)`}>
      <Room
        t={t}
        id="hk7"
        light={{ x: 250, y: 1480, k }}
        wall={
          <g>
            {/* Dadi's frozen shadow on wall — zero breath tremble, zero sway */}
            <Shade7 kind="dadi" x={640} s={1.25} sy={2.15} t={0} i={0} flick={shadowLag} />
            <PegMirror x={340} y={560} />
          </g>
        }
        front={
          <g>
            {/* Angithi coals subtle orange bottom glow */}
            <ellipse cx={250} cy={1590} rx={90} ry={28} fill="#180a05" />
            <ellipse cx={250} cy={1584} rx={58} ry={16} fill="#ff6a22" opacity={0.45 * k} />
            <Lantern x={250} y={1470} s={0.76} t={t} id="hk7l" lit={k} glow={0.5} />
            <Dadi7 id="hk7d" x={545} y={1750} s={1.12} t={t} k={k} droop={0.05} />
          </g>
        }
      />
    </g>
  );
};

// ---------- 1. Setup: Hearth, Dadi + Sleeping Munni in Lap, Khaali Chachi facing wall (no shadow!), Wall whispers ----------

export const HearthSetup7: React.FC<{
  t: number;
  wallRipple: number;
  chachiLips: number;
  z?: number;
  fx?: number;
  fy?: number;
}> = ({ t, wallRipple, chachiLips, z = 1, fx = 540, fy = 1150 }) => {
  const k = 0.92 + 0.08 * nz('hs7', t * 5.5);
  const rp = clamp01(wallRipple);
  const lp = clamp01(chachiLips);
  return (
    <g transform={`translate(${fx} ${fy}) scale(${z}) translate(${-fx} ${-fy})`}>
      <Room
        t={t}
        id="hs7"
        light={{ x: 355, y: 1520, k }}
        still={
          <g>
            {/* Badki permanently tucked close underneath Dadi's outline */}
            <Badki7 x={275} s={0.94} />
          </g>
        }
        wall={
          <g>
            {/* 6 humans on floor/lap -> 7 regular + trapped Chachi = 8 total shadows! Khaali Chachi's pad stays empty! */}
            <Shade7 kind="dadi" x={270} s={1.06} sy={1.9} t={t} i={1} flick={0.8} />
            <Shade7 kind="kid" x={335} s={0.74} sy={1.7} t={t} i={2} flick={0.8} />
            <Shade7 kind="veil" x={545} s={0.98} sy={1.9} t={t} i={3} flick={0.8} />
            <Shade7 kind="bare" x={675} s={0.94} sy={1.85} t={t} i={4} flick={0.8} />
            <Shade7 kind="pagdi" x={795} s={1.02} sy={1.95} t={t} i={5} flick={0.8} />
            {/* Trapped Chachi's waist-deep shadow inside plaster */}
            <Shade7 kind="veil" x={918} s={0.86} sy={1.68} t={t} i={6} flick={0.6} base={BASE - 40} />
            <PegMirror x={270} y={535} />
            {/* Dark whispering echo ripples radiating behind plaster when wall whispers */}
            {rp > 0.05 && (
              <g opacity={rp * 0.45}>
                {[0, 1, 2].map((i) => {
                  const ph = (t * 0.8 + i / 3) % 1;
                  return (
                    <circle
                      key={i}
                      cx={900}
                      cy={890}
                      r={40 + ph * 220}
                      fill="none"
                      stroke="#140908"
                      strokeWidth={12 * (1 - ph)}
                    />
                  );
                })}
              </g>
            )}
          </g>
        }
        front={
          <g>
            {/* Warm courtyard angithi embers */}
            <ellipse cx={545} cy={1660} rx={96} ry={34} fill="#160a05" />
            <ellipse cx={545} cy={1650} rx={62} ry={20} fill="#ff6e24" opacity={0.48 * k} />
            {/* Dadi holding glowing lantern in lap + sleeping Munni curled against knees */}
            <Dadi7 id="h7d" x={275} y={1680} s={0.96} t={t} k={k} droop={0.12} hands={false} />
            <Lantern x={350} y={1545} s={0.62} t={t} id="h7l" lit={k} glow={0.55} />
            <Sitter7 id="h7m" x={375} y={1705} s={0.65} t={t} k={k * 0.9} look="kid" pal={RAZAI7.mustard} eyes={0} bangles={false} />
            {/* Maa, Chacha, Bapu listening by hearth */}
            <Sitter7 id="h7ma" x={545} y={1620} s={0.84} t={t} k={k * 0.85} look="veil" pal={RAZAI7.maroon} bangles nath />
            <Sitter7 id="h7ch" x={675} y={1615} s={0.86} t={t} k={k * 0.8} look="bare" pal={RAZAI7.indigo} flip />
            <Sitter7 id="h7bp" x={795} y={1635} s={0.9} t={t} k={k * 0.85} look="pagdi" pal={BAPU_PAL} flip />
            {/* Khaali Chachi curled facing the wall (NO SHADOW behind her; lips part faintly on whisper) */}
            <Lie7 id="h7cc" x={885} y={1765} s={0.78} t={t} k={k * 0.7} pal={CHACHI_PAL} flip />
            {lp > 0.05 && (
              <ellipse cx={732} cy={1736} rx={7} ry={3 + 4 * lp * Math.abs(Math.sin(t * 14))} fill="#200c08" opacity={lp} />
            )}
          </g>
        }
      />
    </g>
  );
};

// ---------- 2. 70 Years Ago Famine Sepia Flashback -> JS1 Flame Dip & Ceiling Odhni + Falling Peetal Thaali ----------

export const FamineSepiaJS1_7: React.FC<{
  t: number;
  flashback: number; // 1 = 70-yr famine sepia hut, 0 = present
  flameDip: number;
  badkiSurge: number;
  plateDrop: number;
  comfort: number;
  z?: number;
}> = ({ t, flashback, flameDip, badkiSurge, plateDrop, comfort, z = 1 }) => {
  const fb = ease(clamp01(flashback));
  const surge = clamp01(badkiSurge);
  const pd = ease(clamp01(plateDrop));
  const cm = ease(clamp01(comfort));

  // Pure Sepia-Dark Famine Hut 70 Years Ago (Low Luma <= 40, strict silhouettes + single fluttering clay diya)
  if (fb > 0.5) {
    const diyaFl = 0.72 + 0.25 * Math.sin(t * 14);
    return (
      <g transform={`translate(540 1120) scale(${z}) translate(-540 -1120)`}>
        <defs>
          <radialGradient id="sep7" cx={540} cy={1380} r={820} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8a5a26" stopOpacity={0.62 * diyaFl} />
            <stop offset="45%" stopColor="#2c1b0c" stopOpacity={0.34} />
            <stop offset="100%" stopColor="#070503" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="#070503" />
        <rect width={1080} height={1920} fill="url(#sep7)" />
        {/* Thatched hut roof silhouette & earthen floor */}
        <path d="M 0 0 H 1080 V 460 L 540 240 L 0 460 Z" fill="#040302" />
        <rect y={1420} width={1080} height={500} fill="#050402" />
        {/* 16-yo Badki silhouette (odhni + long braid to knees) & tiny 8-yo Dhapu huddled close */}
        <g transform="translate(380 1440)">
          <path d="M -85 0 C -80 -140 -62 -280 -46 -390 C -58 -425 -44 -480 0 -485 C 44 -480 58 -425 46 -390 C 66 -280 86 -140 94 0 Z" fill="#030201" />
          <path d="M 38 -420 C 64 -380 78 -280 74 -160" stroke="#030201" strokeWidth={22} strokeLinecap="round" fill="none" />
          <circle cx={74} cy={-148} r={10} fill="#030201" />
        </g>
        <g transform="translate(650 1450)">
          <path d="M -54 0 C -58 -85 -46 -150 -24 -180 C -34 -205 -20 -240 0 -242 C 20 -240 34 -205 24 -180 C 46 -150 58 -85 54 0 Z" fill="#030201" />
        </g>
        {/* Single Tiny Earthen Diya Between Them */}
        <ellipse cx={530} cy={1435} rx={36} ry={14} fill="#3d2210" />
        <path d={`M 518 1428 Q ${530 + Math.sin(t * 22) * 8} ${1372 - 12 * diyaFl} 542 1428 Z`} fill="#ffa838" opacity={0.9 * diyaFl} />
      </g>
    );
  }

  // Present Room: Flame Lurch -> Towering Ceiling Odhni Shadow (JS1) + Brass Thaali Crashing + Post-scare Grief
  const fl = flameDip > 0.1 ? 0.38 + 0.52 * Math.abs(Math.sin(t * 32)) : 0.92;
  const edgeShake = surge > 0.05 ? Math.sin(t * 58) * 14 * surge : 0;
  return (
    <g transform={`translate(420 1200) scale(${z}) translate(-420 -1200)`}>
      <Room
        t={t}
        id="js1p7"
        light={{ x: 350, y: 1520, k: fl }}
        wall={
          <g>
            {/* Dadi & sleeping Munni shadows */}
            <Shade7 kind="dadi" x={275} s={1.06} sy={1.9} t={t} i={11} flick={fl < 0.7 ? 2.4 : 0.8} />
            <Shade7 kind="veil" x={665} s={0.98} sy={1.88} t={t} i={12} flick={0.8} />
            <Shade7 kind="bare" x={810} s={0.94} sy={1.85} t={t} i={13} flick={0.8} />
            {/* JS1 SURGE: Towering slender odhni/plait figure clear up to ceiling with quivering edges! */}
            {surge > 0.04 && (
              <g transform={`translate(${295 + edgeShake} 0)`} opacity={surge}>
                <Badki7 x={0} s={1.92} base={BASE + 120} />
              </g>
            )}
            <PegMirror x={270} y={535} />
          </g>
        }
        front={
          <g>
            <Dadi7 id="j1d" x={275} y={1680} s={0.96} t={t} k={fl} droop={0.22} hands={false} />
            <Lantern x={350} y={1545} s={0.62} t={t} id="j1l" lit={fl} glow={0.55} />
            <Sitter7 id="j1m" x={375} y={1705} s={0.64} t={t} k={fl * 0.85} look="kid" pal={RAZAI7.mustard} eyes={0} />
            <Sitter7 id="j1ma" x={665 - cm * 115} y={1640} s={0.86} t={t} k={fl * 0.85} look="veil" pal={RAZAI7.maroon} bangles nath />
            <Sitter7 id="j1ch" x={815 - cm * 95} y={1635} s={0.88} t={t} k={fl * 0.82} look="bare" pal={RAZAI7.indigo} flip />
            {/* Peetal ki Thaali tumbling & clattering onto mud floor on JS1 hit */}
            {pd > 0.02 && (
              <ellipse
                cx={lerp(620, 560, pd)}
                cy={lerp(1480, 1735, pd)}
                rx={76}
                ry={lerp(36, 18, pd)}
                transform={`rotate(${lerp(-28, 6, pd)} 580 1650)`}
                fill="#c2953c"
                stroke="#f5d47a"
                strokeWidth={4}
                opacity={0.92}
              />
            )}
          </g>
        }
      />
    </g>
  );
};

// ---------- 3. Reverse Wall Story Shadow-Play (Badki blows diya; small Dhapu strikes match) ----------

export const ReverseShadowPlay7: React.FC<{
  t: number;
  playProg: number; // 0..0.5 = Badki leans & blows diya out; 0.5..1 = little shadow trembles & strikes match!
  z?: number;
}> = ({ t, playProg, z = 1 }) => {
  const k = 0.9 + 0.08 * nz('rws7', t * 5);
  const p = ease(clamp01(playProg));
  const leanBlow = clamp01(p * 2.2);
  const diyaOut = clamp01((p - 0.35) * 4);
  const kidAppear = clamp01((p - 0.45) * 3.5);
  const spark = clamp01((p - 0.72) * 3.5);
  return (
    <g transform={`translate(560 1000) scale(${z}) translate(-560 -1000)`}>
      <Room
        t={t}
        id="rwsp7"
        light={{ x: 250, y: 1520, k }}
        still={
          <g>
            {/* Badki shadow-play RIGHT ON PLASTER, immovable razor edges */}
            <g opacity={1 - kidAppear * 0.25}>
              <Badki7 x={765} s={1.06} bend={leanBlow * 0.58} base={BASE - 40} />
              {/* Earthen diya shadow silhouette on plaster */}
              <path d="M 520 995 L 590 995 L 575 1020 H 535 Z" fill={SH} />
              <ellipse cx={555} cy={978} rx={12} ry={22 * (1 - diyaOut)} fill={AMBER} opacity={0.85 * (1 - diyaOut)} />
              {/* Visible breath puff cone blowing diya out */}
              {diyaOut > 0.05 && diyaOut < 0.85 && (
                <path
                  d={`M 685 835 L ${lerp(640, 520, diyaOut)} 955 L ${lerp(660, 560, diyaOut)} 995 Z`}
                  fill="#26201c"
                  opacity={0.45 * (1 - diyaOut)}
                />
              )}
            </g>
            {/* Little 8-yr Dhapu trembling in corner & striking glowing matchstick */}
            {kidAppear > 0.04 && (
              <g opacity={kidAppear}>
                <Shade7 kind="kid" x={450} s={0.86} sy={1.55} t={t} i={22} flick={1.6} base={BASE - 30} />
                {spark > 0.1 && (
                  <g transform="translate(495 1030)">
                    <circle r={42 * spark} fill={AMBER} opacity={0.45} />
                    <path d="M -8 10 Q 0 -32 8 10 Z" fill="#fff2b0" />
                  </g>
                )}
              </g>
            )}
          </g>
        }
        front={
          <g>
            <Dadi7 id="rw7d" x={275} y={1680} s={0.96} t={t} k={k} droop={0.3} />
            <Lantern x={200} y={1540} s={0.62} t={t} id="rw7l" lit={k} glow={0.5} />
          </g>
        }
      />
    </g>
  );
};

// ---------- 4. Wick Turn + 7th Palm Over Flame + JS2 All Wall Shadows Pulled to Flame -> Rahat ----------

export const BaatiAndPull7: React.FC<{
  t: number;
  dialMode: number; // 1 = closeup brass wick wheel & Deepu's fingers turning low
  turn: number;
  palmFlame: number;
  leanToFlame: number;
  darSplit: number;
  relief: number;
  z?: number;
}> = ({ t, dialMode, turn, palmFlame, leanToFlame, darSplit, relief, z = 1 }) => {
  const tn = ease(clamp01(turn));
  const pf = ease(clamp01(palmFlame));
  const ln = ease(clamp01(leanToFlame)) * (1 - ease(clamp01(relief)));
  const dar = ease(clamp01(darSplit));
  const k = clamp01(lerp(0.9, 0.36, tn) + relief * 0.56);

  if (dialMode > 0.5) {
    // Close macro: Deepu's lantern-lit thumb & fingers quietly twisting notched brass wick wheel downward
    return (
      <g transform={`translate(540 1200) scale(${z}) translate(-540 -1200)`}>
        <Room
          t={t}
          id="bt7m"
          light={{ x: 540, y: 1200, k }}
          door={false}
          still={
            <g opacity={pf}>
              {/* 7th shadow's open palm calmly lowering onto flame silhouette behind dial */}
              <path d="M 790 1280 L 660 980" stroke={SH} strokeWidth={54} strokeLinecap="round" />
              <ellipse cx={642} cy={952} rx={48} ry={58} fill={SH} />
            </g>
          }
          front={
            <g>
              <Lantern x={540} y={1360} s={1.5} t={t} id="bt7l" lit={k} glow={0.45 * k} />
              {/* Notched wick regulator stem + Deepu's thumb & forefinger */}
              <g transform="translate(650 1338)">
                <circle r={24} fill="#9c7238" stroke="#422a0d" strokeWidth={4} transform={`rotate(${-130 * tn})`} />
                <path d="M 10 -6 L 190 95" stroke={SKIN.mid} strokeWidth={34} strokeLinecap="round" />
                <path d="M 16 14 L 185 118" stroke={SKIN.lit} strokeOpacity={0.7 * k} strokeWidth={12} strokeLinecap="round" />
              </g>
            </g>
          }
        />
      </g>
    );
  }

  // Room view: ALL 7 family shadows + trapped Chachi bending sideways toward low trembling lantern flame (JS2)
  const fFlick = ln > 0.1 ? 0.35 + 0.5 * Math.abs(Math.sin(t * 28)) : k;
  const skewAll = -26 * ln - 10 * dar;
  return (
    <g transform={`translate(480 1160) scale(${z + dar * 0.08}) translate(-480 -1160)`}>
      <Room
        t={t}
        id="bt7r"
        light={{ x: 240, y: 1480, k: fFlick }}
        still={<Badki7 x={935} s={1.0} bend={0.45 * ln} ax={260} ay={1090} arm={Math.min(1, pf + ln * 0.8)} />}
        wall={
          <g>
            <Shade7 kind="dadi" x={375} s={1.04} sy={1.9} skew={skewAll} t={t} i={30} flick={2.2} glow={dar} />
            <Shade7 kind="veil" x={545} s={0.96} sy={1.9} skew={skewAll} t={t} i={31} flick={2.2} glow={dar} />
            <Shade7 kind="bare" x={675} s={0.92} sy={1.85} skew={skewAll} t={t} i={32} flick={2.2} glow={dar} />
            <Shade7 kind="pagdi" x={795} s={1.0} sy={1.95} skew={skewAll} t={t} i={33} flick={2.2} glow={dar} />
            {/* Trapped Chachi stretching diagonally out of wall mortar toward wick */}
            <Shade7 kind="veil" x={895 - ln * 85} s={0.86} sy={1.7} skew={skewAll * 1.15} t={t} i={34} flick={2.2} glow={dar} base={BASE - 40} />
          </g>
        }
        front={
          <g>
            <Lantern x={240} y={1545} s={0.68} t={t} id="bt7fl" lit={fFlick} glow={0.5} />
            <Dadi7 id="bt7d" x={375} y={1680} s={0.96} t={t} k={fFlick} />
            <Sitter7 id="bt7m" x={545 - relief * 85} y={1635} s={0.84} t={t} k={fFlick * 0.85} look="veil" pal={RAZAI7.maroon} bangles />
            <Sitter7 id="bt7ch" x={720} y={1635} s={0.86} t={t} k={fFlick * 0.82} look="bare" pal={RAZAI7.indigo} flip />
          </g>
        }
      />
    </g>
  );
};

// ---------- 5. JS3 🤫: Dadi's back turned, hand grips Munni's wrist; ONLY HER WALL SHADOW HEAD TURNS 180! ----------

export const ShadowHeadTurnJS3_7: React.FC<{
  t: number;
  munniGrip: number;
  shadowFreeze: number;
  headTurn: number; // 0 -> 1: ONLY shadow head turns toward viewer! Real Dadi stays rock still!
  z?: number;
}> = ({ t, munniGrip, shadowFreeze, headTurn, z = 1 }) => {
  const mg = ease(clamp01(munniGrip));
  const fr = clamp01(shadowFreeze);
  const ht = ease(clamp01(headTurn));
  const k = 0.82 + 0.08 * nz('js3t', t * 5);
  const flk = (1 - fr) * 0.85;
  return (
    <g transform={`translate(540 1260) scale(${z}) translate(-540 -1260)`}>
      <Room
        t={t}
        id="js3p7"
        light={{ x: 240, y: 1520, k }}
        wall={
          <g>
            <g transform="translate(565 1300)">
              {/* Body frozen upright on wall */}
              <path d="M -135 0 C -145 -180 -110 -340 -75 -430 C -45 -475 45 -475 75 -430 C 110 -340 145 -180 135 0 Z" fill={SH} transform={`scale(1 ${1 + flk * Math.sin(t * 7) * 0.02})`} />
              {/* Rotating Head silhouette inside shadow (rotates cleanly to face camera/Deepu!) */}
              <g transform={`translate(${lerp(-18, 0, ht)} -495) scale(${lerp(0.85, 1.08, ht)} 1)`}>
                <ellipse cx={0} cy={0} rx={58} ry={74} fill={SH} />
                {ht > 0.4 && (
                  <g opacity={clamp01((ht - 0.4) * 2.5)}>
                    <ellipse cx={-20} cy={-6} rx={7} ry={3.2} fill="#ffe4b0" opacity={0.85} />
                    <ellipse cx={20} cy={-6} rx={7} ry={3.2} fill="#ffe4b0" opacity={0.85} />
                  </g>
                )}
              </g>
            </g>
            <PegMirror x={270} y={535} />
          </g>
        }
        front={
          <g>
            <Lantern x={240} y={1545} s={0.66} t={t} id="js3l7" lit={k} glow={0.5} />
            {/* Real Dadi seen facing wall/lantern away from Deepu — NEVER moves head */}
            <Dadi7 id="js3d7" x={545} y={1685} s={1.06} t={t} k={k} droop={0.14} hands={false} />
            {/* Munni curled at Dadi's knees + Dadi's dark hand sliding over Munni's small wrist! */}
            <Sitter7 id="js3mu7" x={665} y={1735} s={0.64} t={t} k={k * 0.85} look="kid" pal={RAZAI7.mustard} eyes={0} />
            <g transform={`translate(${lerp(565, 628, mg)} 1640)`}>
              <ellipse cx={0} cy={0} rx={26} ry={16} fill={SKIN.mid} />
              <ellipse cx={-8} cy={-2} rx={12} ry={8} fill={SKIN.lit} opacity={0.65} />
            </g>
          </g>
        }
      />
    </g>
  );
};

// ---------- 6. Cliffhanger: Badki Yank -> Peg Mirror Drops Crashing -> NIGHTMARE IN MIRROR: Empty Lap + Floating Lantern ----------

export const MirrorCliff7: React.FC<{
  t: number;
  badkiPoint: number;
  threadYank: number;
  mirrorFall: number; // 0 = hanging on peg; 0..1 = slipping & crashing face-up on floor
  inMirror: number; // 0 = room drop; 1 = inside cracked fallen mirror reflection (NO Dadi, hovering lantern!)
  backReality?: number;
  z?: number;
}> = ({ t, badkiPoint, threadYank, mirrorFall, inMirror, backReality = 0, z = 1 }) => {
  const bp = ease(clamp01(badkiPoint));
  const ty = ease(clamp01(threadYank));
  const mf = ease(clamp01(mirrorFall));
  const im = ease(clamp01(inMirror));
  const br = ease(clamp01(backReality));
  const k = 0.88 + 0.08 * nz('mr7', t * 5);

  if (im > 0.35 && br < 0.5) {
    // NIGHTMARE IMAGE: Cracked fallen mirror on mud floor showing REVERSED room -> NO DADI, floating lit lantern over air!
    return (
      <g transform={`translate(540 1050) scale(${1.0 + im * 0.14}) translate(-540 -1050)`}>
        <rect width={1080} height={1920} fill="#060403" />
        {/* Wooden Mirror Bezel Border with Two Sharp Corner Glass Cracks */}
        <g transform="translate(540 960)">
          <defs>
            <radialGradient id="mirGlow7" cx={-40} cy={-40} r={420} gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffae42" stopOpacity={0.28} />
              <stop offset="55%" stopColor="#5a2c0e" stopOpacity={0.12} />
              <stop offset="100%" stopColor="#0f1116" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect x={-420} y={-590} width={840} height={1180} rx={26} fill="#140c07" stroke="#362213" strokeWidth={18} />
          <clipPath id="mirClip7">
            <rect x={-385} y={-555} width={770} height={1110} rx={14} />
          </clipPath>
          <g clipPath="url(#mirClip7)">
            {/* Silver-toned gloomy reflected room inside glass */}
            <rect x={-385} y={-555} width={770} height={1110} fill="#0f1116" />
            <rect x={-385} y={-555} width={770} height={1110} fill="url(#mirGlow7)" />
            {/* Reversed Maa, Chacha, glowing embers, and curled Munni resting on NOTHING */}
            <Sitter7 id="mr7ma" x={165} y={320} s={0.76} t={t} k={0.7} look="veil" pal={RAZAI7.maroon} flip bangles />
            <Sitter7 id="mr7ch" x={275} y={325} s={0.74} t={t} k={0.65} look="bare" pal={RAZAI7.indigo} />
            <ellipse cx={45} cy={380} rx={78} ry={24} fill="#ff6a22" opacity={0.4} />
            <Sitter7 id="mr7mu" x={-145} y={385} s={0.62} t={t} k={0.75} look="kid" pal={RAZAI7.mustard} eyes={0} />
            {/* COMPLETELY EMPTY SPACE WHERE DADI SHOULD BE — AND LANTERN HOVERS ALONE IN MID-AIR!! */}
            <Lantern x={-185} y={215 + Math.sin(t * 2) * 3} s={0.68} t={t} id="mr7hl" lit={0.95} glow={0.68} />
            {/* Glass sheen & two cracked reflection fractures */}
            <path d="M -385 -410 L 385 280 M -20 -555 L 145 555" stroke="#a6bdd4" strokeWidth={4} opacity={0.48} />
          </g>
        </g>
      </g>
    );
  }

  // Peg trembling, Badki jerking ankle thread, mirror falling onto floor -> or whip back to real Dadi holding lantern
  const footKick = ty > 0.2 ? Math.sin(clamp01((ty - 0.2) * 2.5) * Math.PI) * 38 : 0;
  return (
    <g transform={`translate(540 1200) scale(${z}) translate(-540 -1200)`}>
      <Room
        t={t}
        id="cl7r"
        light={{ x: 350, y: 1520, k }}
        still={
          <g>
            {/* Badki points accusingly straight toward Dadi -> then jerks her arm downward! */}
            <Badki7
              x={840}
              s={0.96}
              arm={bp}
              ax={lerp(560, 480, ty)}
              ay={lerp(940, 1270, ty)}
            />
          </g>
        }
        wall={
          <g>
            <Shade7 kind="dadi" x={280} s={1.06} sy={1.9} t={t} i={40} flick={0.8} />
            <PegMirror
              x={270}
              y={535}
              tilt={lerp(0, 74, mf)}
              dropY={lerp(0, 1140, mf)}
              shake={ty > 0.3 && mf < 0.05 ? t : 0}
            />
          </g>
        }
        front={
          <g>
            {/* Visible taut glistening ankle pull-thread flash right on yank */}
            {ty > 0.15 && ty < 0.85 && (
              <line x1={815} y1={1285} x2={295 - footKick} y2={1665} stroke="#ffcf8c" strokeWidth={2.5} opacity={0.55} />
            )}
            <Dadi7 id="cl7d" x={275 - footKick * 0.25} y={1680} s={0.96} t={t} k={k} droop={0.18} />
            <Lantern x={345} y={1545} s={0.62} t={t} id="cl7l" lit={k} glow={0.55} />
          </g>
        }
      />
    </g>
  );
};
