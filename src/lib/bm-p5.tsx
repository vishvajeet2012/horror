// Story 7 (बत्ती मत बुझाना) Part 5 "एक पल देर" SVG scenes, built directly on the Part 1, Part 2 & Part 4
// vector kit (bm-p1, bm-p2, bm-p4). Same gobar mud wall, lantern/ember/moonlight, block-print razais, and shadows.
// Silent lore clues (series bible & part05-script):
//  - Lantern glass reflection: Badki sits rocking in the corner (DEAD STILL crisp edges), while Dadi's cot stays EMPTY.
//  - Under the red embers: Dadi stands over Chachi with arms spread, casting NO SHADOW on the wall behind her.
//  - Dark stretches (lantern dead / embers smothered): NO flicker at all — only cold STEADY moonlight through the door crack.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { AMBER, ease, Lantern, mixHex } from './ut';
import { Badki7, Dadi7, Lie7, LN7, MatchHand7, RAZAI, RAZAI7, Room, Shade7, Sitter7, type RazaiPal } from './bm-p1';

const SH = '#050302';
const BASE = 1300;
const SKIN = { dark: '#2a170d', mid: '#5a341e', lit: '#d8925a', hi: '#ffe4b0' };
const HAIR = '#160d08';
const INK = '#120805';
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const nz = (key: string, t: number, i = 0) => noise2D(key, t, i);

const LAMP = { x: 860, y: 1410 };

// Sleeping room (P5 warm lamp layout: lantern at right, Maa & Munni sleeping, Deepu awake or lying).
export const SleepRoom5: React.FC<{ t: number; id: string; lit?: number; z?: number; deepuLie?: boolean; shiver?: number }> = ({
  t,
  id,
  lit = 0.72,
  z = 1,
  deepuLie = true,
  shiver = 0,
}) => {
  const fl = shiver * Math.abs(Math.sin(t * 19)) * 0.25;
  const k = clamp01(lit * (0.9 + 0.1 * nz(`${id}sr`, t * 7)) - fl);
  return (
    <g transform={`translate(540 1120) scale(${z}) translate(-540 -1120)`}>
      <Room
        t={t}
        id={id}
        light={{ x: LAMP.x, y: LAMP.y, k }}
        door={false}
        wall={
          <g>
            <Shade7 kind="dadi" x={190} s={0.95} sy={1.55} t={t} i={0} droop={0.8} flick={1 + shiver * 2} />
            <Shade7 kind="kid" x={355} s={0.56} sy={2.1} t={t} i={1} flick={1 + shiver * 2} />
            <Shade7 kind="lie" x={515} s={0.82} sy={2.2} t={t} i={2} flick={1 + shiver * 2} />
            <Shade7 kind="lie" x={715} s={0.88} sy={2.2} t={t} i={3} flip flick={1 + shiver * 2} />
          </g>
        }
        front={
          <g>
            <Dadi7 id={`${id}dd`} x={175} y={1450} s={0.48} t={t} k={k * 0.75} droop={0.85} flip />
            <Lie7 id={`${id}mn`} x={345} y={1500} s={0.35} t={t} k={k * 0.8} pal={RAZAI.mustard} flip phase={1.1} />
            {deepuLie ? (
              <Lie7 id={`${id}dp`} x={500} y={1520} s={0.44} t={t} k={k * 0.9} pal={RAZAI.rust} phase={0.4} />
            ) : (
              <Sitter7 id={`${id}dps`} x={500} y={1520} s={0.62} t={t} k={k * 0.9} look="bare" pal={RAZAI.rust} eyes={1.7} />
            )}
            <Lie7 id={`${id}maa`} x={715} y={1500} s={0.46} t={t} k={k} pal={RAZAI.indigo} flip phase={0.3} />
            <Lantern x={LAMP.x} y={LAMP.y} s={0.58} t={t} id={`${id}L`} lit={k} glow={0.55} />
          </g>
        }
      />
    </g>
  );
};

// Dadi holds lantern near Deepu's face and stares past him toward the off-frame mud wall.
export const DadiStare5: React.FC<{ t: number; z?: number }> = ({ t, z = 1 }) => {
  const k = 0.85 + 0.12 * nz('ds5', t * 6);
  return (
    <g transform={`translate(540 1050) scale(${z}) translate(-540 -1050)`}>
      <defs>
        <radialGradient id="ds5g" cx={470} cy={1320} r={1150} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8a5a2c" />
          <stop offset="45%" stopColor="#26160c" />
          <stop offset="100%" stopColor="#060403" />
        </radialGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#ds5g)" opacity={k} />
      {/* Deepu on right looking uneasy, lit warmly on left cheek */}
      <Sitter7 id="ds5dp" x={810} y={1700} s={1.45} t={t} k={k * 0.9} look="bare" pal={RAZAI.rust} eyes={1.6} />
      {/* Dadi on left in profile, extending her arm forward to hold the lantern clearly between them */}
      <Dadi7 id="ds5dd" x={235} y={1650} s={1.22} t={t} k={k} flip hands={false} />
      <path d="M 275 1445 C 345 1420 410 1370 462 1280" stroke={RAZAI.odhni.base} strokeWidth={46} strokeLinecap="round" fill="none" />
      <path d="M 275 1445 C 345 1420 410 1370 462 1280" stroke={AMBER} strokeOpacity={0.35 * k} strokeWidth={3} fill="none" />
      <ellipse cx={468} cy={1272} rx={24} ry={18} fill={SKIN.mid} />
      <ellipse cx={474} cy={1272} rx={12} ry={10} fill={SKIN.lit} opacity={0.75 * k} />
      <Lantern x={470} y={1390} s={0.78} t={t} id="ds5L" lit={k} glow={0.75} />
    </g>
  );
};

// Matchbox close-up showing exact count (5 -> 4) in warm lantern glow or cold moonlight.
export const Matchbox5: React.FC<{ t: number; count: number; pull?: number; cold?: boolean; z?: number }> = ({
  t,
  count,
  pull = 0,
  cold = false,
  z = 1,
}) => {
  const k = cold ? 0.72 : 0.86 + 0.1 * nz('mb5', t * 7);
  const pl = ease(clamp01(pull));
  const bgCol = cold ? '#28231e' : '#7a4f26';
  return (
    <g transform={`translate(540 1040) scale(${z}) translate(-540 -1040)`}>
      <defs>
        <radialGradient id={`mb5g-${cold ? 'c' : 'w'}`} cx={540} cy={1040} r={820} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={bgCol} />
          <stop offset="55%" stopColor={cold ? '#12100e' : '#26170c'} />
          <stop offset="100%" stopColor="#040303" />
        </radialGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#mb5g-${cold ? 'c' : 'w'})`} opacity={k} />
      {/* Open wooden/cardboard matchbox tray */}
      <g transform="translate(540 1080) rotate(-8)">
        <rect x={-230} y={-140} width={460} height={280} rx={18} fill={cold ? '#2c2620' : '#3e2c1c'} stroke="#140e09" strokeWidth={10} />
        <rect x={-205} y={-115} width={410} height={230} rx={8} fill={cold ? '#161310' : '#1e140c'} />
        {/* Striker strip on tray bottom */}
        <rect x={-230} y={115} width={460} height={28} rx={4} fill="#261414" />
        {/* Exact matchsticks inside the tray */}
        {Array.from({ length: count }).map((_, i) => {
          const yy = -75 + i * 38;
          const slide = i === 0 ? pl * 180 : 0;
          return (
            <g key={i} transform={`translate(${slide} ${yy - pl * (i === 0 ? 40 : 0)})`}>
              <rect x={-175} y={-8} width={310} height={15} rx={4} fill={cold ? '#9c8e78' : '#c6a270'} />
              <ellipse cx={142} cy={0} rx={20} ry={13} fill={cold ? '#4a1b17' : '#6c1614'} />
              <ellipse cx={136} cy={-3} rx={7} ry={4} fill="#ffbc76" opacity={cold ? 0.18 : 0.45 * k} />
            </g>
          );
        })}
      </g>
    </g>
  );
};

// Deepu places a single matchstick into Munni's open cupped palm beside her braided hair.
export const GiveMatch5: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const k = 0.8 + 0.1 * nz('gv5', t * 6);
  const q = ease(clamp01(p));
  return (
    <g transform={`translate(540 1120) scale(${1 + q * 0.12}) translate(-540 -1120)`}>
      <Room
        t={t}
        id="gv5"
        light={{ x: 180, y: 1580, k }}
        door={false}
        dari={false}
        wall={<Shade7 kind="kid" x={740} s={0.9} sy={1.85} t={t} i={3} />}
        front={
          <g>
            <Lantern x={175} y={1610} s={0.62} t={t} id="gv5L" lit={k} glow={0.5} />
            <Sitter7 id="gv5m" x={715} y={1720} s={1.4} t={t} k={k} look="kid" pal={RAZAI.mustard} eyes={1.8} phase={2.3} handOut />
            {/* Munni's open cupped receiving palm extending from her razai fold */}
            <path d="M 610 1510 Q 560 1502 522 1492" stroke={RAZAI.mustard.base} strokeWidth={42} strokeLinecap="round" fill="none" />
            <ellipse cx={506} cy={1490} rx={36} ry={22} fill={SKIN.mid} />
            <ellipse cx={496} cy={1485} rx={20} ry={12} fill={SKIN.lit} opacity={0.6 * k} />
            {/* Deepu's tapered forearm from left placing 1 matchstick into her cupped palm */}
            <path d="M -80 1545 C 110 1475 260 1445 395 1440 L 398 1492 C 260 1505 110 1545 -80 1630 Z" fill={RAZAI.rust.base} />
            <path d="M -80 1545 C 110 1475 260 1445 395 1440" stroke={AMBER} strokeOpacity={0.35 * k} strokeWidth={3} fill="none" />
            <ellipse cx={418} cy={1466} rx={38} ry={26} fill={SKIN.mid} />
            <ellipse cx={414} cy={1456} rx={22} ry={12} fill={SKIN.lit} opacity={0.5 * k} />
            <g transform={`translate(${lerp(448, 502, q)} ${lerp(1456, 1482, q)}) rotate(12)`}>
              <rect x={-72} y={-5.5} width={144} height={11} rx={3} fill="#cfa872" />
              <ellipse cx={74} cy={0} rx={13} ry={8.5} fill="#721814" />
            </g>
          </g>
        }
      />
    </g>
  );
};

// JS1: Looking up at the ceiling beam corner: hunter shadow (trembling odhni edges) upside-down -> drops over bed!
export const CeilingCrawl5: React.FC<{ t: number; drop: number; z?: number }> = ({ t, drop, z = 1 }) => {
  const q = ease(clamp01(drop));
  const f = 0.78 + 0.18 * nz('ce5', t * 14);
  const sway = nz('ce5s', t * 9) * 10;
  const seed = Math.floor(t * 14);
  return (
    <g transform={`translate(540 960) scale(${z + q * 0.24}) translate(-540 -960)`}>
      <defs>
        <radialGradient id="ce5g" cx={540} cy={760} r={1280} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7a4c22" />
          <stop offset="48%" stopColor="#2c190c" />
          <stop offset="100%" stopColor="#070402" />
        </radialGradient>
        <filter id="ce5hunt" x="-30%" y="-30%" width="160%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.05" numOctaves={2} seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={12} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="5.5" />
        </filter>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#070402" />
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#ce5g)" opacity={f} />
      {/* Mud ceiling wooden rafters across top/wall corner with subtle lit underside */}
      {[280, 560, 840].map((y, i) => (
        <g key={i}>
          <rect x={-100} y={y} width={1280} height={42} fill="#140c06" opacity={0.92} />
          <path d={`M -100 ${y + 42} H 1180`} stroke="#4c2f18" strokeOpacity={0.35 * f} strokeWidth={4} />
        </g>
      ))}
      <path d="M 0 1120 H 1080" stroke="#080503" strokeWidth={8} />
      {/* Hunter shadow hanging inverted flush from top ceiling beam (edges trembling!) rushing downward on drop */}
      <g filter="url(#ce5hunt)" opacity={0.96} transform={`translate(${lerp(720, 540, q) + sway} ${lerp(302, 820, q)}) scale(${lerp(0.76, 1.48, q)}) rotate(180)`}>
        <Badki7 x={0} s={0.96} base={0} arm={0.35 + 0.65 * q} ax={-150} ay={-410} />
      </g>
    </g>
  );
};

// JS2 NIGHTMARE IMAGE: Curved hurricane lantern glass reflection!
// Silent clues: Dadi's cot is EMPTY in the glass; Badki sits rocking in corner (dead STILL crisp edges), then jumps close!
export const GlassReflection5: React.FC<{ t: number; z?: number; jump: number; dying: number }> = ({ t, z = 1, jump, dying }) => {
  const jp = clamp01(jump);
  const dy = clamp01(dying);
  const k = (1 - dy * 0.85) * (0.9 + 0.1 * nz('gl5', t * 10));
  const rock = jp > 0.1 ? 0 : Math.sin(t * 2.5) * 6;
  return (
    <g transform={`translate(540 1000) scale(${z + jp * 0.12}) translate(-540 -1000)`}>
      <defs>
        <radialGradient id="gl5bg" cx={540} cy={1040} r={900} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6a421e" />
          <stop offset="45%" stopColor="#1e1209" />
          <stop offset="100%" stopColor="#030202" />
        </radialGradient>
        <radialGradient id="gl5glass" cx="50%" cy="46%" r="55%">
          <stop offset="0%" stopColor="#26180d" stopOpacity={0.6} />
          <stop offset="70%" stopColor="#120b06" stopOpacity={0.92} />
          <stop offset="100%" stopColor="#050302" stopOpacity={0.98} />
        </radialGradient>
        <clipPath id="gl5clip">
          <ellipse cx={540} cy={980} rx={270} ry={390} />
        </clipPath>
        <filter id="gl5blur"><feGaussianBlur stdDeviation="2.0" /></filter>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#gl5bg)" opacity={k} />
      {/* Tin cap & vertical wires framing the glass globe */}
      <path d="M 340 530 Q 540 240 740 530" stroke="#30261e" strokeWidth={18} fill="none" />
      <rect x={310} y={490} width={460} height={84} rx={24} fill="#2e241b" />
      <ellipse cx={540} cy={980} rx={276} ry={396} fill="url(#gl5glass)" stroke="#8a6840" strokeOpacity={0.4 * k} strokeWidth={5} />
      {/* Inside curved glass reflection */}
      <g clipPath="url(#gl5clip)" opacity={Math.max(0.15, k)}>
        {/* Warped reflected room interior */}
        <rect x={240} y={560} width={600} height={840} fill="#160d07" />
        <ellipse cx={540} cy={980} rx={250} ry={300} fill="#4d2e16" opacity={0.58 * k} />
        {/* SILENT CLUE: Dadi's wooden charpai in the foreground-left reflection is completely EMPTY */}
        <g opacity={0.85}>
          <rect x={282} y={1208} width={164} height={14} rx={3} fill="#362214" />
          <rect x={294} y={1222} width={12} height={74} fill="#28180e" />
          <rect x={418} y={1222} width={12} height={74} fill="#28180e" />
          <path d="M 290 1208 C 324 1194 360 1196 385 1208 Z" fill="#46181a" />
          <path d="M 290 1208 Q 365 1198 440 1208" stroke="#6c2a24" strokeOpacity={0.45} strokeWidth={2.5} fill="none" />
        </g>
        {/* Reflected odhni girl in dark corner (edges crisp & STILL — Badki warning in glass!), snaps forward on jump! */}
        <g
          filter="url(#gl5blur)"
          transform={`translate(${lerp(660, 540, jp)} ${lerp(1160, 1280, jp)}) scale(${lerp(0.45, 1.35, jp)}) rotate(${rock} 0 -300)`}
        >
          <Badki7 x={0} s={0.95} base={0} />
          {/* Two dim catchlights under her odhni edge */}
          {[-14, 14].map((ex, i) => (
            <circle key={i} cx={ex} cy={-566} r={4.5} fill="#ffe4b0" opacity={0.45 + 0.55 * jp} />
          ))}
        </g>
        {/* Subtle glass highlight curvature */}
        <ellipse cx={410} cy={830} rx={28} ry={210} fill="#ffe8c4" opacity={0.1 * k} />
      </g>
      {[-1, 1].map((sd) => (
        <path key={sd} d={`M ${540 + sd * 290} 574 V 1360`} stroke="#2a2018" strokeWidth={16} />
      ))}
      <path d="M 240 1360 H 840 L 790 1580 H 290 Z" fill="#2a2018" />
      {/* Tiny dying wick flame at very bottom of glass */}
      <path d={`M 540 1330 C 526 1300 530 1255 540 ${1225 + dy * 85} C 550 1255 554 1300 540 1330 Z`} fill="#ffa83c" opacity={(1 - dy) * 0.9} />
    </g>
  );
};

// Grounded dark mud hut in faint steady moon-ash light (NO neon blue glow!): wooden planks, latch, sleeping forms & floor clearly visible.
export const DoorMoon5: React.FC<{ t: number; p: number; dim?: number; openGlow?: number }> = ({ t, p, dim = 1 }) => {
  const z = 1.02 + ease(clamp01(p)) * 0.1;
  return (
    <g transform={`translate(540 1120) scale(${z}) translate(-540 -1120)`}>
      <defs>
        <linearGradient id="dm5shaft" x1="1" y1="0.2" x2="0.1" y2="0.9">
          <stop offset="0%" stopColor="#cfc6b4" stopOpacity={0.22 * dim} />
          <stop offset="45%" stopColor="#5e584e" stopOpacity={0.14 * dim} />
          <stop offset="100%" stopColor="#090807" stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* Dim earthen plaster wall + darker mud floor visible inside dark room */}
      <Room
        t={t}
        id="dm5"
        light={{ x: 860, y: 1220, k: 0.24 }}
        warm="#5c5348"
        door
        dari
        wall={
          <g>
            {/* Subtle crisp thin light slit along right wooden door planks */}
            <rect x={972} y={564} width={3} height={736} fill="#dcd4c2" opacity={0.48 * dim} />
            {/* Thin angled shaft across floor / corner — crisp, natural, NO neon blur bar */}
            <polygon points={`972,564 976,1300 410,1620 450,1220`} fill="url(#dm5shaft)" />
            <Shade7 kind="lie" x={335} s={0.85} sy={2.0} t={t} i={1} />
            <Shade7 kind="lie" x={585} s={0.78} sy={2.0} t={t} i={3} flip />
            <Shade7 kind="lie" x={765} s={0.8} sy={2.0} t={t} i={5} flip />
          </g>
        }
        front={
          <g>
            {/* Family clearly discernible sleeping in the dark room */}
            <Lie7 id="dm5maa" x={340} y={1485} s={0.44} t={t} k={0.22} pal={RAZAI.indigo} phase={0.4} />
            <Lie7 id="dm5mn" x={575} y={1505} s={0.36} t={t} k={0.2} pal={RAZAI.mustard} flip phase={1.5} />
            <Lie7 id="dm5ch" x={760} y={1495} s={0.42} t={t} k={0.24 * dim + 0.12} pal={RAZAI.maroon} flip phase={2.4} />
            {/* Dark cold floor angithi + unlit dead oil lantern */}
            <ellipse cx={640} cy={1660} rx={110} ry={28} fill="#14100d" stroke="#2c241d" strokeOpacity={0.35} strokeWidth={2} />
            <Lantern x={845} y={1515} s={0.54} t={t} id="dm5L" lit={0} glow={0} />
          </g>
        }
      />
    </g>
  );
};

// Cold fingers gripping Deepu's wrist in the dark right before he strikes the match!
export const ColdFingers5: React.FC<{ t: number; p: number; grip: number }> = ({ t, p, grip }) => {
  const g = ease(clamp01(grip));
  return (
    <g transform={`translate(540 1000) scale(${1.04 + clamp01(p) * 0.1}) translate(-540 -1000)`}>
      <defs>
        <linearGradient id="cf5m" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4c4740" stopOpacity={0.28} />
          <stop offset="65%" stopColor="#12100e" stopOpacity={0.92} />
          <stop offset="100%" stopColor="#050404" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="#050404" />
      <rect width={1080} height={1920} fill="url(#cf5m)" />
      {/* Subtle gobar wall horizon & mud floor background behind wrist */}
      <path d="M 0 1300 H 1080" stroke="#181410" strokeWidth={6} opacity={0.45} />
      {/* Deepu's wrist & fist gripping matchbox + unlit matchstick */}
      <path d="M -80 1210 C 140 1135 320 1075 490 1048 L 515 1168 C 340 1198 150 1255 -80 1340 Z" fill="#2e231c" />
      <path d="M -80 1210 C 140 1135 320 1075 490 1048" stroke="#a89e8c" strokeOpacity={0.38} strokeWidth={4} fill="none" />
      <ellipse cx={542} cy={1102} rx={62} ry={54} fill="#362820" />
      <path d="M 552 1064 C 588 1052 622 1068 626 1102 C 626 1134 590 1152 548 1146 Z" fill="#261c16" />
      <g transform="translate(570 1046) rotate(-14)">
        <rect x={-16} y={-5} width={118} height={11} rx={3} fill="#a89a82" />
        <ellipse cx={104} cy={0} rx={12} ry={8} fill="#501716" />
      </g>
      {/* Five cold, pale ash-grey fingers clamping tightly onto his wrist from dark right edge */}
      <g transform={`translate(${(1 - g) * 280} 0)`}>
        <path d="M 588 1164 C 530 1200 475 1196 446 1168" stroke="#363532" strokeWidth={30} strokeLinecap="round" fill="none" />
        <path d="M 1140 830 C 900 850 720 895 575 955 L 595 1150 C 745 1120 925 1090 1140 1070 Z" fill="#222120" />
        {[
          [-56, 26, 456],
          [-18, 25, 446],
          [20, 23, 454],
          [56, 20, 472],
        ].map(([dy, w, tx], i) => (
          <g key={i}>
            <path
              d={`M 594 ${986 + dy} C 524 ${972 + dy} 478 ${1002 + dy} ${tx} ${1056 + dy * 0.72}`}
              stroke="#484642"
              strokeWidth={w}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M 576 ${978 + dy} C 526 ${968 + dy} 490 ${986 + dy} ${tx + 8} ${1032 + dy * 0.72}`}
              stroke="#9a958b"
              strokeOpacity={0.35}
              strokeWidth={3}
              fill="none"
            />
          </g>
        ))}
      </g>
    </g>
  );
};

// Matches scatter across the mud floor in steady dim room darkness; crawling silhouette at edge!
export const MoonScatterFloor5: React.FC<{ t: number; scatter: number; crawl?: number; p?: number }> = ({ t, scatter, crawl = 0, p = 0 }) => {
  const sticks: [number, number, number][] = [
    [320, 1080, 24],
    [510, 1210, -40],
    [430, 1340, 72],
    [620, 1140, -14],
  ];
  const sc = ease(clamp01(scatter));
  const cr = clamp01(crawl);
  return (
    <g transform={`translate(540 1120) scale(${1.05 + clamp01(p) * 0.14}) translate(-540 -1120)`}>
      <defs>
        <linearGradient id="msf5" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#070605" />
          <stop offset="45%" stopColor="#2e2822" stopOpacity={0.42} />
          <stop offset="85%" stopColor="#090807" />
        </linearGradient>
        <filter id="msf5edge"><feGaussianBlur stdDeviation="2.5" /></filter>
      </defs>
      <rect width={1080} height={1920} fill="#080706" />
      <rect width={1080} height={1920} fill="url(#msf5)" />
      {/* Mud floor texture specks & cotton dari edge clearly readable */}
      <path d="M -60 1560 L 1140 1480 L 1140 1940 L -60 1940 Z" fill="#14110e" opacity={0.55} />
      {/* Open dropped matchbox tray + scattered matches */}
      <g transform={`translate(${440 - sc * 40} ${920 + sc * 70}) rotate(${18 + sc * 22})`}>
        <rect x={-70} y={-46} width={140} height={92} rx={8} fill="#241e18" stroke="#463a2e" strokeWidth={4} />
      </g>
      {sticks.map(([x, y, ang], i) => {
        const picked = cr > 0.15 + i * 0.2 ? Math.max(0, 1 - (cr - (0.15 + i * 0.2)) * 5) : 1;
        return (
          <g key={i} opacity={picked} transform={`translate(${x} ${y}) rotate(${ang})`}>
            <rect x={-46} y={-4} width={92} height={8} rx={3} fill="#aa9b82" />
            <circle cx={46} cy={0} r={7} fill="#4c1b1b" />
          </g>
        );
      })}
      {/* Dark crouching figure/arm crawling slowly from left edge into frame to pick up scattered matches */}
      {cr > 0.02 && (
        <g filter="url(#msf5edge)" opacity={0.94} transform={`translate(${lerp(-220, 250, cr)} 1240)`}>
          <path d="M -180 0 C -140 -165 20 -200 160 -80 L 220 20 L -200 20 Z" fill="#050404" />
          <path d="M 140 -60 L ${240 + Math.sin(t * 9) * 30} -20" stroke="#050404" strokeWidth={44} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// Blow 1 & 2: Deepu kneels by the floor angithi blowing embers back to red glow -> ember sparks swirl!
export const EmbersBlow5: React.FC<{ t: number; red: number; p: number }> = ({ t, red, p }) => {
  const r = clamp01(red);
  return (
    <g transform={`translate(540 1160) scale(${1.08 + clamp01(p) * 0.15}) translate(-540 -1160)`}>
      <defs>
        <radialGradient id="eb5g" cx={580} cy={1460} r={880} gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff5418" stopOpacity={0.45 + 0.55 * r} />
          <stop offset="48%" stopColor="#561408" stopOpacity={0.3 + 0.4 * r} />
          <stop offset="100%" stopColor="#020101" />
        </radialGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#020101" />
      <rect x={-300} y={-300} width={1680} height={2520} fill="url(#eb5g)" />
      {/* Clay floor angithi + hot red coals glowing brighter on every blow */}
      <ellipse cx={600} cy={1560} rx={170} ry={46} fill="#140805" />
      {[[-70, 0], [-20, -10], [34, 4], [80, -8], [-44, 14]].map(([dx, dy], i) => (
        <ellipse key={i} cx={600 + dx} cy={1554 + dy} rx={24} ry={12} fill="#ff6a1a" opacity={0.45 + 0.55 * r} />
      ))}
      {Array.from({ length: 16 }).map((_, i) => (
        <circle
          key={i}
          cx={500 + ((i * 37) % 210) + Math.sin(t * 5 + i) * 18}
          cy={1520 - ((t * 140 + i * 52) % 360)}
          r={2.5 + (i % 3)}
          fill="#ff9e40"
          opacity={0.4 + 0.55 * r}
        />
      ))}
      {/* Deepu leaning in from left blowing toward the coals */}
      <Sitter7 id="eb5d" x={300} y={1760} s={1.45} t={t} k={0.55 + 0.45 * r} look="bare" pal={RAZAI.rust} eyes={1.5} lean={16} />
    </g>
  );
};

// Blow 2 & JS3 (Silent Clue!): Red ember light reveals Dadi with arms spread over Chachi (NO SHADOW FOR DADI!),
// while long hunter shadow yanks Chachi's screaming torso half out on the mud wall -> razai "धप" drops black!
export const ShieldWall5: React.FC<{ t: number; red: number; scream: number; razaiDrop: number }> = ({
  t,
  red,
  scream,
  razaiDrop,
}) => {
  const r = clamp01(red);
  const sc = ease(clamp01(scream));
  const rz = ease(clamp01(razaiDrop));
  const seed = Math.floor(t * 15);
  return (
    <g>
      <defs>
        <filter id="sw5hunt" x="-30%" y="-20%" width="160%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.05" numOctaves={2} seed={seed} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={12} xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="5.5" />
        </filter>
      </defs>
      <Room
        t={t}
        id="sw5"
        light={{ x: 540, y: 1760, k: 0.45 + 0.5 * r }}
        warm="#b63814"
        door={false}
        dari={false}
        wall={
          <g>
            {/* SILENT CLUE: Dadi stands right in front, yet casts NO SHADOW AT ALL on the mud wall! */}
            {/* Chachi's lying shadow -> torn half up waist-high with screaming open mouth at JS3 */}
            {sc < 0.15 ? (
              <Shade7 kind="lie" x={735} s={1.15} sy={2.1} t={t} i={5} flip />
            ) : (
              <g transform={`translate(730 1300) scale(${1 + sc * 0.2})`}>
                <path d="M -98 0 C -88 -160 -70 -310 -10 -375 C 48 -330 84 -165 102 0 Z" fill="#040202" />
                <ellipse cx={-6} cy={-430} rx={48} ry={58} fill="#040202" />
                {/* Raised clawed shadow arms pulled upward */}
                <path d="M -60 -300 C -115 -375 -130 -445 -105 -515" stroke="#040202" strokeWidth={28} strokeLinecap="round" fill="none" />
                <path d="M 48 -295 C 95 -360 112 -435 88 -500" stroke="#040202" strokeWidth={26} strokeLinecap="round" fill="none" />
                {/* Silent screaming mouth cavity */}
                <ellipse cx={-6} cy={-408} rx={16} ry={26 * sc} fill="#5c0a04" />
              </g>
            )}
            {/* Long odhni hunter shadow (trembling flame edges) lunging across to pull at Chachi's shadow */}
            <g filter="url(#sw5hunt)" opacity={0.96} transform="translate(275 1300) skewX(-10)">
              <Badki7 x={0} s={0.98} base={0} />
              <path d="M -18 -465 C 95 -465 215 -420 355 -280" stroke={SH} strokeWidth={34} strokeLinecap="round" fill="none" />
              <ellipse cx={375} cy={-264} rx={28} ry={18} transform="rotate(24 375 -264)" fill={SH} />
            </g>
          </g>
        }
        front={
          <g>
            {/* Chachi sleeping under maroon razai clearly visible on right */}
            <Lie7 id="sw5ch" x={695} y={1605} s={0.68} t={t} k={0.45 + 0.45 * r} pal={RAZAI.maroon} flip />
            {/* Dadi's outstretched protective shawl-draped arms shielding Chachi (below shoulder height, never crossing face) */}
            <path d="M 415 1385 C 340 1390 265 1425 205 1465 L 222 1495 C 295 1465 360 1445 430 1445 Z" fill={RAZAI.odhni.base} />
            <path d="M 485 1385 C 575 1390 655 1425 735 1475 L 720 1502 C 635 1468 555 1448 480 1448 Z" fill={RAZAI.odhni.base} />
            <path d="M 415 1385 C 340 1390 265 1425 205 1465 M 485 1385 C 575 1390 655 1425 735 1475" stroke="#f0d070" strokeOpacity={0.35 * r} strokeWidth={3.5} fill="none" />
            <ellipse cx={200} cy={1478} rx={22} ry={16} transform="rotate(-18 200 1478)" fill={SKIN.mid} />
            <ellipse cx={740} cy={1488} rx={22} ry={16} transform="rotate(18 740 1488)" fill={SKIN.mid} />
            <Dadi7 id="sw5dd" x={450} y={1580} s={0.84} t={t} k={0.5 + 0.45 * r} hands={false} />
          </g>
        }
      />
      {/* Deepu throws heavy indigo/rust razai over the embers ("धप") dropping frame into black */}
      {rz > 0.02 && (
        <g opacity={Math.min(1, rz * 1.4)} transform={`translate(0 ${(1 - rz) * -900})`}>
          <rect width={1080} height={1920} fill="#060404" />
        </g>
      )}
    </g>
  );
};

// Dark-room character vignettes inside real hut (Chachi breathing, Dadi staring, Munni w/ match in braid). NO fake blue wash!
export const MoonPortrait5: React.FC<{
  t: number;
  kind: 'chachi' | 'deepu' | 'dadi' | 'munni';
  p: number;
}> = ({ t, kind, p }) => {
  const z = 1.05 + clamp01(p) * 0.14;
  return (
    <g transform={`translate(540 1120) scale(${z}) translate(-540 -1120)`}>
      <Room
        t={t}
        id={`mp5${kind}`}
        light={{ x: 880, y: 1220, k: 0.24 }}
        warm="#5c5348"
        door
        wall={<g />}
        front={
          <g>
            {kind === 'chachi' && <Lie7 id="mp5ch" x={520} y={1485} s={0.95} t={t} k={0.34} pal={RAZAI.maroon} flip />}
            {kind === 'deepu' && <Sitter7 id="mp5dp" x={540} y={1620} s={1.32} t={t} k={0.34} look="bare" pal={RAZAI.rust} eyes={1.8} />}
            {kind === 'dadi' && <Dadi7 id="mp5dd" x={540} y={1600} s={1.24} t={t} k={0.36} />}
            {kind === 'munni' && (
              <g>
                <Sitter7 id="mp5mn" x={540} y={1600} s={1.24} t={t} k={0.35} look="kid" pal={RAZAI.mustard} eyes={1.4} />
                {/* Easter egg clue (Part 10): wooden matchstick end peeking out of Munni's plait! */}
                <g transform="translate(486 1380) rotate(-18)">
                  <rect x={-3} y={-22} width={6} height={32} fill="#887a68" />
                  <circle cx={0} cy={-24} r={5.5} fill="#501414" />
                </g>
              </g>
            )}
          </g>
        }
      />
    </g>
  );
};

// Cliffhanger jolt: an unknown pale-grey hand presses the matchbox onto Deepu's palm and folds his fingers over it.
export const PalmMatch5: React.FC<{ t: number; grip: number }> = ({ t, grip }) => {
  const g = ease(clamp01(grip));
  return (
    <g transform={`translate(540 1020) scale(${1.08 + g * 0.14}) translate(-540 -1020)`}>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#040203" />
      <ellipse cx={540} cy={1040} rx={520} ry={460} fill="#541a10" opacity={0.32} />
      {/* Deepu's sculpted forearm and upward open palm from bottom-left */}
      <path d="M 140 1940 C 235 1680 320 1440 398 1225 L 598 1255 C 535 1475 465 1705 395 1940 Z" fill={SKIN.dark} />
      <ellipse cx={518} cy={1126} rx={114} ry={136} fill={SKIN.mid} />
      {/* Thumb & lower edge */}
      <path d="M 412 1178 C 362 1126 358 1068 394 1032 C 424 1044 438 1086 436 1138 Z" fill={SKIN.mid} />
      {/* Old matchbox pressed into his palm */}
      <g transform="translate(520 1102) rotate(-14)">
        <rect x={-86} y={-56} width={172} height={112} rx={10} fill="#6c4a26" stroke="#26160a" strokeWidth={6} />
        <rect x={-64} y={-36} width={128} height={72} rx={4} fill="#8a3820" />
      </g>
      {/* Cold grey fingers from right edge pushing his fingers shut onto the matchbox */}
      <g transform={`translate(${(1 - g) * 260} 0)`}>
        <path d="M 1160 940 C 900 940 740 970 610 1020 L 620 1210 C 760 1190 920 1170 1160 1160 Z" fill="#2c323c" />
        {[
          [-50, 26],
          [-15, 25],
          [20, 24],
          [54, 21],
        ].map(([dy, w], i) => (
          <g key={i}>
            <path
              d={`M 628 ${1050 + dy} C 558 ${1040 + dy} 490 ${1056 + dy} 442 ${1096 + dy * 0.78}`}
              stroke="#48505e"
              strokeWidth={w}
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M 600 ${1042 + dy} C 550 ${1035 + dy} 500 ${1048 + dy} 454 ${1078 + dy * 0.78}`}
              stroke="#8ba4d0"
              strokeOpacity={0.28}
              strokeWidth={2.5}
              fill="none"
            />
          </g>
        ))}
      </g>
    </g>
  );
};

