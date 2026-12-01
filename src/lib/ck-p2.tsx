// Story 6 (चौथा कंधा) Part 2 "कफ़न" shots and people: Chutki (8), the morning thali, Papa at the window, Maa
// close, the kafan shop. Clues stay visual only: the thali has a diya on it (the plate laid for the dead), Maa
// wears no bangles, her pallu always hides the parting of her hair, Papa's breath never shows.
// Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { ManFace } from './kp-people';
import { FogBank } from './ut';
import { Zoom } from './ut-p1';
import { Glow } from './ut-p4';
import { Ash } from './ck-t';
import { Breath } from './ck-p1';

const SKIN_K = '#9a6a4e';

// ---------- Chutki ----------

// Chutki, full figure, feet at the origin, ~430 tall, facing us: a dark pink frock, two plaits with red
// ribbons, bare feet, eyes wide open and crying. Her left hand is up by her shoulder, holding the pole.
export const Kid: React.FC<{ t: number; light?: number }> = ({ t, light = 0.7 }) => {
  const L = (c: number) => Math.round(c * (0.55 + 0.45 * light));
  const skin = `rgb(${L(154)},${L(106)},${L(78)})`, frock = `rgb(${L(138)},${L(42)},${L(64)})`;
  return (
    <g>
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 22} cy={-6} rx={18} ry={8} fill="#3a2a20" />)}
      {[-1, 1].map((sd) => <rect key={`l${sd}`} x={sd * 20 - 11} y={-132} width={22} height={128} rx={8} fill={skin} />)}
      <path d="M -62 -300 Q -72 -200 -98 -120 L 98 -120 Q 72 -200 62 -300 Q 0 -318 -62 -300 Z" fill={frock} />
      {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-60 + (i % 5) * 30} cy={-260 + Math.floor(i / 5) * 70} r={4} fill="#e8b0c0" opacity={0.6} />)}
      <path d="M 60 -292 Q 84 -230 76 -170" stroke={skin} strokeWidth={20} strokeLinecap="round" fill="none" />
      <path d="M -60 -292 Q -86 -320 -78 -350" stroke={skin} strokeWidth={20} strokeLinecap="round" fill="none" />
      <circle cx={-78} cy={-352} r={14} fill={skin} />
      {/* Head and hair: a centre parting, two plaits with red ribbons. */}
      <circle cx={0} cy={-372} r={58} fill={skin} />
      <path d="M -60 -380 Q -58 -440 0 -442 Q 58 -440 60 -380 Q 30 -412 0 -414 Q -30 -412 -60 -380 Z" fill="#120e0c" />
      {[-1, 1].map((sd) => (
        <g key={`p${sd}`}>
          <path d={`M ${sd * 54} -392 Q ${sd * 70} -330 ${sd * 62} -270`} stroke="#120e0c" strokeWidth={18} strokeLinecap="round" fill="none" />
          <circle cx={sd * 62} cy={-268} r={9} fill="#c0141c" />
        </g>
      ))}
      {[-1, 1].map((sd) => (
        <g key={`e${sd}`}>
          <ellipse cx={sd * 21} cy={-378} rx={12} ry={10} fill="#e8e2d6" />
          <circle cx={sd * 21} cy={-378} r={6} fill="#120a06" />
          <path d={`M ${sd * 22} -368 Q ${sd * 26} -346 ${sd * 22} ${-330 + 6 * Math.sin(t * 2 + sd)}`} stroke="#cfe0ff" strokeWidth={3} fill="none" opacity={0.75} />
        </g>
      ))}
      <ellipse cx={0} cy={-340} rx={10} ry={7} fill="#3a1410" />
    </g>
  );
};

// Close on Chutki in the night lane, the bamboo on her small shoulder: eyes open, tears running, ash on her
// cheek. talk: she screams/cries the line.
export const ChutkiFace: React.FC<{ t: number; talk: number; z?: number }> = ({ t, talk, z = 1 }) => {
  const mo = talk * (0.4 + 0.6 * Math.abs(noise2D('ckf', t * 8, 0)));
  return (
    <Zoom z={z} cx={540} cy={940}>
      <defs>
        <linearGradient id="ckbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070c" />
          <stop offset="100%" stopColor="#16203a" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#ckbg)" />
      <FogBank t={t} y={1100} id="ckf" opacity={0.4} spread={220} color="#6a7a9a" />
      {/* Frock and shoulders. */}
      <path d="M 120 1920 Q 160 1420 360 1330 Q 540 1290 720 1330 Q 920 1420 960 1920 Z" fill="#6a2034" />
      {/* Face. */}
      <ellipse cx={540} cy={960} rx={250} ry={280} fill="#8a5c44" />
      <ellipse cx={540} cy={960} rx={250} ry={280} fill="#5a78b0" opacity={0.18} />
      <path d="M 280 930 Q 280 640 540 630 Q 800 640 800 930 Q 690 780 540 774 Q 390 780 280 930 Z" fill="#0f0c0a" />
      <path d="M 540 640 L 540 760" stroke="#2a2420" strokeWidth={6} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${540 + sd * 250} 880 Q ${540 + sd * 320} 1150 ${540 + sd * 280} 1420`} stroke="#0f0c0a" strokeWidth={70} strokeLinecap="round" fill="none" />
          <circle cx={540 + sd * 282} cy={1420} r={34} fill="#a0141c" />
          {/* Eyes: wide open, not blinking; tears. */}
          <ellipse cx={540 + sd * 95} cy={930} rx={60} ry={46} fill="#e8e2d6" />
          <circle cx={540 + sd * 95} cy={932} r={30} fill="#1a0e08" />
          <circle cx={540 + sd * 95 - 10} cy={922} r={9} fill="#fff" opacity={0.7} />
          <path d={`M ${540 + sd * 152} 912 Q ${540 + sd * 100} 870 ${540 + sd * 40} 900`} stroke="#120a06" strokeWidth={8} fill="none" />
          <path d={`M ${540 + sd * 105} 978 Q ${540 + sd * 125} 1060 ${540 + sd * 112} ${1140 + 20 * Math.sin(t * 2 + sd)}`} stroke="#d8e8ff" strokeWidth={10} fill="none" opacity={0.65} />
        </g>
      ))}
      <path d="M 520 1000 Q 540 1040 560 1000" stroke="#4a2a1c" strokeWidth={8} fill="none" />
      <ellipse cx={540} cy={1110} rx={46} ry={14 + mo * 40} fill="#2a0c0a" />
      <ellipse cx={380} cy={1060} rx={60} ry={34} fill="#5a5650" opacity={0.45} />
      {/* The pole on her shoulder, running back out of frame. */}
      <polygon points="0,1470 0,1530 1080,1170 1080,1120" fill="#6b5030" />
      <path d="M 0 1480 L 1080 1130" stroke="#8a6a40" strokeWidth={8} opacity={0.5} />
      <Ash t={t} n={50} />
    </Zoom>
  );
};

// Chutki in Manu's arms at the door, her head over his left shoulder, looking straight at us; the door's
// light on her face. talk: she whispers. (Drawn in PoleDoor's frame, after the pole.)
export const ChutkiOverShoulder: React.FC<{ t: number; talk: number }> = ({ t, talk }) => {
  const mo = talk * (0.3 + 0.7 * Math.abs(noise2D('cko', t * 7, 0)));
  return (
    <g transform="translate(588 1452)">
      <path d="M -58 40 Q -50 -10 0 -16 Q 50 -10 58 40 Z" fill="#6a2034" />
      <circle cx={0} cy={-54} r={56} fill="#7a5040" />
      <circle cx={0} cy={-54} r={56} fill="#ffb547" opacity={0.08} />
      <path d="M -58 -60 Q -56 -118 0 -120 Q 56 -118 58 -60 Q 28 -92 0 -94 Q -28 -92 -58 -60 Z" fill="#0f0c0a" />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <ellipse cx={sd * 20} cy={-58} rx={11} ry={9} fill="#e8e2d6" />
          <circle cx={sd * 20} cy={-58} r={6} fill="#120a06" />
        </g>
      ))}
      <ellipse cx={0} cy={-28} rx={8} ry={2 + mo * 6} fill="#2a0c0a" />
      {/* Her small hand on his shoulder. */}
      <ellipse cx={70} cy={60} rx={20} ry={14} fill="#7a5040" />
    </g>
  );
};

// ---------- The morning thali ----------

// Morning, the room in grey daylight: Papa sitting on the edge of the cot by the window, in profile, looking
// out; Maa kneeling before him, pallu over her head, wet hair, setting down a brass thali — rotis, dal, and a
// small lit diya. Her breath shows in the cold; his doesn't. place 0..1 = the thali going down.
export const Thaali: React.FC<{ t: number; p: number; place: number }> = ({ t, p, place }) => (
  <Zoom z={1.02 + p * 0.06} cx={540} cy={1100}>
    <rect width={1080} height={1920} fill="#2a2a2c" />
    <rect y={1420} width={1080} height={500} fill="#1e1a16" />
    {/* Window, left: pale daylight, the jaali. */}
    <rect x={40} y={520} width={300} height={440} fill="#c8ccd0" />
    <Glow id="thw" cx={190} cy={740} r={700} opacity={0.4} color="#dfe6ee" />
    <g stroke="#2a2420" strokeWidth={12}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${90 + k * 66} 520 V 960`} />)}<path d="M 40 670 H 340 M 40 820 H 340" /></g>
    <rect x={40} y={520} width={300} height={440} fill="none" stroke="#3a2614" strokeWidth={24} />
    {/* Papa on the cot edge, in profile facing the window. */}
    <rect x={240} y={1200} width={420} height={40} fill="#4a321c" />
    <rect x={250} y={1236} width={26} height={190} fill="#3a2614" />
    <g transform="translate(420 1210)">
      <path d="M -80 0 Q -100 -160 -60 -300 Q 0 -340 70 -300 Q 100 -160 80 0 Z" fill="#5a4030" />
      <path d="M -70 -10 L -150 -10 Q -170 60 -150 200 L -110 200 L -110 40 L -60 40 Z" fill="#3a3632" />
      <path d="M -50 -280 Q -110 -250 -120 -170" stroke="#5a4030" strokeWidth={34} strokeLinecap="round" fill="none" />
      {/* Head in profile, looking out. */}
      <ellipse cx={0} cy={-380} rx={70} ry={84} fill="#8a6450" />
      <path d="M -66 -390 Q -86 -380 -84 -360 Q -76 -350 -66 -352" fill="#8a6450" />
      <path d="M -40 -440 Q 0 -472 60 -440 Q 78 -400 66 -350 Q 40 -420 -30 -430 Z" fill="#3a3632" />
      <path d="M -50 -398 l 16 2" stroke="#1a0e08" strokeWidth={5} />
      <path d="M -54 -330 q 10 4 20 0" stroke="#3a1a14" strokeWidth={4} fill="none" />
      <path d="M -10 -312 Q 30 -300 50 -320" stroke="#4a4642" strokeWidth={10} fill="none" opacity={0.6} />
    </g>
    {/* The thali on the floor between them: rotis, a katori of dal, a small lit diya. */}
    <g transform={`translate(560 ${1460 - (1 - place) * 140})`}>
      <ellipse cx={0} cy={0} rx={130} ry={34} fill="#b08a3a" />
      <ellipse cx={0} cy={-4} rx={112} ry={26} fill="#c9a050" />
      <ellipse cx={-40} cy={-10} rx={44} ry={12} fill="#d8b878" />
      <ellipse cx={30} cy={-12} rx={26} ry={10} fill="#8a5a1a" />
      <ellipse cx={74} cy={-10} rx={16} ry={6} fill="#6a3a1a" />
      <path d={`M 74 -14 C 68 -24 70 -38 74 -50 C 78 -38 80 -24 74 -14 Z`} fill="#ffcf6a" opacity={0.85 + 0.15 * noise2D('thd', t * 6, 0)} />
      <Glow id="thd" cx={74} cy={-30} r={120} opacity={0.35} />
    </g>
    {/* Maa kneeling, facing him; pallu over her head; arms bare of bangles. */}
    <g transform="translate(790 1440)">
      <path d="M -120 0 Q -140 -200 -60 -300 Q 20 -340 90 -280 Q 140 -160 130 0 Z" fill="#6a3a40" />
      <path d="M -60 -300 Q -110 -250 -150 -60 L -200 -40" stroke="#8a6450" strokeWidth={26} strokeLinecap="round" fill="none" />
      <path d="M -80 -330 Q -100 -440 -10 -470 Q 80 -480 100 -380 Q 110 -300 60 -270 L -70 -290 Z" fill="#7a4a50" />
      <path d="M -60 -420 Q -96 -410 -96 -380 Q -94 -350 -70 -340 L -50 -350 Z" fill="#8a6450" />
      <path d="M -80 -330 Q -100 -440 -10 -470 Q 80 -480 100 -380" stroke="#b08a4a" strokeWidth={6} fill="none" opacity={0.6} />
      <path d="M -40 -330 Q -30 -280 -40 -240" stroke="#1a1410" strokeWidth={10} fill="none" opacity={0.8} />
    </g>
    <Breath t={t} x={690} y={1070} s={0.7} every={3.2} seed={0.5} dir={-1} />
  </Zoom>
);

// Papa close, at the window in daylight, looking out (never at Maa). talk: his line to Manu.
export const PapaWindow: React.FC<{ t: number; talk: number; z?: number }> = ({ t, talk, z = 1 }) => (
  <Zoom z={z} cx={560} cy={940}>
    <rect width={1080} height={1920} fill="#2a2a2c" />
    <rect x={-40} y={300} width={360} height={900} fill="#c8ccd0" />
    <g stroke="#2a2420" strokeWidth={16}>{[0, 1, 2].map((k) => <path key={k} d={`M ${40 + k * 110} 300 V 1200`} />)}</g>
    <Glow id="pwg" cx={160} cy={800} r={800} opacity={0.35} color="#dfe6ee" />
    {/* 48: lined face and moustache, but salt-and-pepper hair, not the shopkeeper's white. */}
    <ManFace cx={600} cy={920} s={1.45} t={t} id="pwf" pal="warm" look={-0.9} talk={talk} old hair="#4a4640" />
  </Zoom>
);

// Maa close, from Manu's eyes: her face under the pallu (the parting never shows), eyes wet, looking at him;
// her bare hand (no bangles) coming up to his cheek. talk: her line.
export const MaaClose: React.FC<{ t: number; talk: number; hand: number }> = ({ t, talk, hand }) => {
  const mo = talk * (0.3 + 0.7 * Math.abs(noise2D('mcm', t * 7, 0)));
  return (
    <g>
      <rect width={1080} height={1920} fill="#26262a" />
      <Glow id="mcg" cx={200} cy={700} r={900} opacity={0.3} color="#dfe6ee" />
      {/* Pallu around the face and over the shoulders. */}
      <path d="M 170 1920 Q 160 1300 230 900 Q 280 520 540 480 Q 800 520 850 900 Q 920 1300 910 1920 Z" fill="#6a3a40" />
      <path d="M 230 900 Q 280 520 540 480 Q 800 520 850 900" stroke="#b08a4a" strokeWidth={14} fill="none" opacity={0.6} />
      <ellipse cx={540} cy={930} rx={210} ry={260} fill="#a06a52" />
      {/* The pallu comes down low over her forehead. */}
      <path d="M 320 820 Q 340 600 540 590 Q 740 600 760 820 Q 650 700 540 700 Q 430 700 320 820 Z" fill="#6a3a40" />
      <path d="M 320 820 Q 430 700 540 700 Q 650 700 760 820" stroke="#b08a4a" strokeWidth={8} fill="none" opacity={0.5} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${540 + sd * 30} 820 Q ${540 + sd * 90} 800 ${540 + sd * 150} 826`} stroke="#2a160e" strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d={`M ${540 + sd * 40} 880 Q ${540 + sd * 92} 846 ${540 + sd * 146} 880 Q ${540 + sd * 92} 908 ${540 + sd * 40} 880 Z`} fill="#ece4d6" />
          <circle cx={540 + sd * 92} cy={880} r={20} fill="#1a0e08" />
          <circle cx={540 + sd * 86} cy={872} r={6} fill="#fff" opacity={0.7} />
          <path d={`M ${540 + sd * 40} 880 Q ${540 + sd * 92} 846 ${540 + sd * 146} 880`} stroke="#0a0604" strokeWidth={6} fill="none" />
          <path d={`M ${540 + sd * 100} 906 Q ${540 + sd * 114} 980 ${540 + sd * 104} ${1040 + 14 * Math.sin(t * 1.5 + sd)}`} stroke="#d8e8ff" strokeWidth={6} fill="none" opacity={0.55} />
        </g>
      ))}
      <path d="M 540 880 Q 528 960 520 990 Q 540 1004 560 990" stroke="#5a3424" strokeWidth={6} fill="none" />
      <path d={`M 490 1070 Q 540 ${1066 + mo * 18} 590 1070`} stroke="#5a2a24" strokeWidth={10} fill="none" strokeLinecap="round" />
      {mo > 0.2 && <ellipse cx={540} cy={1074} rx={30} ry={mo * 12} fill="#2a0c0a" />}
      {/* Her hand coming up to his face: bare wrist, no bangles. */}
      <g transform={`translate(${880 - hand * 120} ${2000 - hand * 380}) rotate(-24)`}>
        <rect x={-70} y={40} width={140} height={300} rx={50} fill="#6a3a40" />
        <path d="M -70 60 Q -80 -40 -20 -60 L 60 -60 Q 90 -40 80 60 Z" fill="#a06a52" />
        {[-52, -20, 12, 44].map((x, i) => <rect key={i} x={x} y={-190 + Math.abs(i - 1.5) * 16} width={30} height={140} rx={15} fill="#a87458" />)}
      </g>
      <Breath t={t} x={540} y={1060} s={0.9} every={3.4} seed={1.2} />
    </g>
  );
};

// ---------- The kafan shop ----------

// Midday, a kafan shop front: shelves of folded white cloth, white rolls hanging from the beam, marigold,
// the old shopkeeper behind the counter with his wooden gaz. lift 0..1: he raises the gaz and holds it up
// against Manu (us), shoulder to foot, the way you measure for a shroud. hush 0..1: the lane goes quiet
// (the colour drains a little).
export const KafanShop: React.FC<{ t: number; lift: number; talk: number; hush?: number }> = ({ t, lift, talk, hush = 0 }) => (
  <Zoom z={1.05 + lift * 0.12} cx={540} cy={1000}>
    <rect width={1080} height={1920} fill="#5b4c3d" />
    <rect x={80} y={300} width={920} height={1200} fill="#20180f" />
    <rect x={60} y={280} width={960} height={40} fill="#3a2614" />
    {/* Shelves of folded white cloth. */}
    {[0, 1, 2, 3].map((r) => (
      <g key={r}>
        <rect x={100} y={420 + r * 210} width={880} height={14} fill="#3a2614" />
        {Array.from({ length: 7 }).map((_, k) => Array.from({ length: 3 }).map((__, j) => (
          <rect key={`${k}${j}`} x={120 + k * 124} y={420 + r * 210 - 40 - j * 40} width={110} height={36} rx={4} fill={j % 2 ? '#efece2' : '#e3ded0'} />
        )))}
      </g>
    ))}
    {/* White rolls hanging from the beam, and marigold. */}
    {[160, 300, 780, 920].map((x, i) => <rect key={i} x={x} y={320} width={70} height={300 + (i % 2) * 80} rx={30} fill="#f2efe6" />)}
    {Array.from({ length: 18 }).map((_, k) => <circle key={k} cx={80 + k * 54} cy={330 + Math.sin((k / 17) * Math.PI) * 30} r={13} fill={k % 3 ? '#e8801a' : '#f2c12e'} />)}
    {/* The shopkeeper. */}
    <ManFace cx={540} cy={1000} s={1.05} t={t} id="ksf" pal="warm" talk={talk} old look={0} />
    {/* Counter. */}
    <rect x={40} y={1300} width={1000} height={620} fill="#4a321c" />
    <rect x={40} y={1300} width={1000} height={24} fill="#6b4a2a" />
    <rect x={200} y={1260} width={680} height={50} rx={6} fill="#e9e5d8" />
    {/* The gaz: flat on the cloth… then held up against us. */}
    <g transform={`translate(${720 - lift * 120} ${1290 - lift * 360}) rotate(${-lift * 90})`}>
      <rect x={-260} y={-12} width={520} height={24} fill="#c8a060" />
      {Array.from({ length: 21 }).map((_, i) => <path key={i} d={`M ${-250 + i * 25} -12 v ${i % 4 ? 8 : 14}`} stroke="#3a2614" strokeWidth={3} />)}
    </g>
    <rect width={1080} height={1920} fill="#2a2a2e" opacity={hush * 0.35} />
    <Ash t={t} n={20} color="#8c867a" opacity={0.3} speed={0.5} />
  </Zoom>
);
