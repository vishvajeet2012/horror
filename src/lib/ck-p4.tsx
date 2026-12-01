// Story 6 (चौथा कंधा) Part 4 "प्रेत" shots. Recap at the bend (the other "me", head shaved, running); Papa at the
// night window, his reflection turning into a hooded bearer; dawn at the Hanuman mandir mod; Chutki on the
// threshold; the phone video in night vision (Chutki turns Papa's feet to the door, lets the three in, walks up
// to the lens); the roof: Papa eating pyre ash off the parapet, his head turning back alone; the matka's water;
// Papa on his knees holding Chutki's feet; Amma's room of chalk lines and "गोलू"; the cold montage; Maa at the
// door with ash on her forehead and a kalash.
// Clues stay visual and are never pointed at: the living breathe out white in the cold (Chutki, Maa), Papa never
// does; Maa's pallu always hides her parting. Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { random } from 'remotion';
import { KesarFace, ManFace } from './kp-people';
import { Hand } from './sr';
import { FogBank, Lantern } from './ut';
import { Zoom } from './ut-p1';
import { Glow } from './ut-p4';
import { Ash, Bearer, GaliNight, GROUND, scaleAt } from './ck-t';
import { Breath } from './ck-p1';
import { PapaWindow, Thaali } from './ck-p2';
import { FootageUI } from './footage';
import { FONT } from './fonts';

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (p: number) => p * p * (3 - 2 * p);

// ---------- Small things ----------

// The other "me", from behind, running away: Manu's build and clothes, but the head shaved (pale scalp in the fog
// light). Feet at the origin, ~760 tall like the bearers.
const Runner: React.FC<{ t: number }> = ({ t }) => {
  const a = Math.sin(t * 8.5), b = Math.cos(t * 8.5);
  const body = '#0d1018';
  return (
    <g>
      <path d={`M -22 -340 Q ${-40 + a * 40} -180 ${-50 + a * 95} ${-10 + Math.max(0, -a) * -30}`} stroke={body} strokeWidth={50} strokeLinecap="round" fill="none" />
      <path d={`M 22 -340 Q ${40 - a * 40} -180 ${50 - a * 95} ${-10 + Math.max(0, a) * -30}`} stroke={body} strokeWidth={50} strokeLinecap="round" fill="none" />
      <path d="M -100 -330 Q -118 -520 -76 -620 Q 0 -652 76 -620 Q 118 -520 100 -330 Z" fill={body} />
      <path d="M -76 -620 Q 0 -652 76 -620" stroke="#2a3346" strokeWidth={8} fill="none" opacity={0.6} />
      <path d={`M -86 -600 Q ${-150 - b * 40} -500 ${-130 - b * 70} ${-400 + b * 20}`} stroke={body} strokeWidth={38} strokeLinecap="round" fill="none" />
      <path d={`M 86 -600 Q ${150 + b * 40} -500 ${130 + b * 70} ${-400 - b * 20}`} stroke={body} strokeWidth={38} strokeLinecap="round" fill="none" />
      {/* Shaved head from behind: pale scalp, the fog-light on it. */}
      <ellipse cx={0} cy={-700} rx={64} ry={74} fill="#8a857e" />
      <ellipse cx={-16} cy={-726} rx={32} ry={26} fill="#c2bcb0" opacity={0.55} />
      <ellipse cx={0} cy={-700} rx={64} ry={74} fill="#16203a" opacity={0.3} />
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 64} cy={-694} rx={12} ry={20} fill="#6a655e" />)}
    </g>
  );
};

// A bearer's hooded head (the gamchha over the face, two hollows), centred at the origin, ~200 wide.
const Hood: React.FC<{ fill?: string; hollow?: string }> = ({ fill = '#d8d2c2', hollow = '#05060a' }) => (
  <g>
    <path d="M -120 120 C -112 60 -96 30 -82 2 C -88 -84 -46 -118 0 -118 C 46 -118 88 -84 82 2 C 96 30 112 60 120 120 Q 60 104 0 108 Q -60 104 -120 120 Z" fill={fill} />
    <path d="M -54 -40 Q -34 -48 -8 -34 Q -12 -6 -32 -2 Q -52 -6 -54 -40 Z" fill={hollow} />
    <path d="M 50 -36 Q 32 -44 10 -30 Q 12 -4 30 -2 Q 48 -8 50 -36 Z" fill={hollow} />
    <path d="M -22 40 Q 0 28 24 42 Q 0 54 -22 40 Z" fill={hollow} opacity={0.8} />
  </g>
);

// A rope cot (khaat) in side view; origin = middle of the frame top.
const Khaat: React.FC<{ w?: number }> = ({ w = 700 }) => (
  <g>
    {[-1, 1].map((sd) => <rect key={sd} x={sd * (w / 2 - 20) - 14} y={-6} width={28} height={150} fill="#3a2614" />)}
    <rect x={-w / 2} y={-14} width={w} height={34} rx={6} fill="#4a321c" />
    <g stroke="#7a6040" strokeWidth={3} opacity={0.7}>
      {Array.from({ length: Math.round(w / 34) }).map((_, i) => <path key={i} d={`M ${-w / 2 + 10 + i * 34} -10 l 18 26`} />)}
    </g>
  </g>
);

// A crow on a ledge, side view, ~90 long; facing right unless flip. fly 0..1 lifts it off with its wings up.
const Crow: React.FC<{ x: number; y: number; s?: number; flip?: boolean; fly?: number; t: number; seed: number }> = ({ x, y, s = 1, flip = false, fly = 0, t, seed }) => {
  const up = fly * (200 + seed * 120), flap = fly > 0 ? Math.sin(t * 22 + seed * 5) : 0, peck = fly > 0 ? 0 : Math.max(0, Math.sin(t * 1.3 + seed * 4)) ** 8;
  return (
    <g transform={`translate(${x + fly * (flip ? -1 : 1) * 160 * (0.5 + seed)} ${y - up}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <path d={`M -46 -10 Q -20 -40 20 -34 Q 44 -30 50 -20 L 64 ${-14 + peck * 10} L 48 -10 Q 30 4 -10 2 Q -40 0 -60 10 Z`} fill="#050608" />
      <circle cx={42} cy={-26 + peck * 8} r={12} fill="#050608" />
      <circle cx={46} cy={-28 + peck * 8} r={2.4} fill="#c8d0dc" opacity={0.7} />
      {fly > 0
        ? <path d={`M -10 -24 Q -40 ${-90 * flap} -90 ${-60 * flap - 10} Q -50 -30 -10 -14 Z`} fill="#07080b" />
        : <path d="M -36 -18 Q 0 -30 30 -20 Q 0 -6 -36 -4 Z" fill="#0c0e12" />}
      {fly === 0 && <path d="M 0 2 v 14 M 12 2 v 14" stroke="#050608" strokeWidth={3} />}
    </g>
  );
};

// ---------- Recap and hook ----------

// Recap (and the loop seam): the night lane, the bier on three shoulders tipping toward its empty corner; far up at
// the bend, under the little sindoor Hanuman shrine's glow, someone with a shaved head running away. p: how far.
export const RecapBend: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const d = lerp(0.935, 0.965, ease(p));
  return (
    <g>
      <GaliNight t={t} d={0.2} lift={0.3} />
      {/* The shrine at the bend: a small sindoor-orange glow on the right wall, far up the lane, by him. */}
      <Glow id="rbs" cx={662} cy={1020} r={120} opacity={0.4} color="#ff6a2a" />
      <path d="M 652 998 h 22 v 34 h -22 Z" fill="#7a2a12" />
      <ellipse cx={663} cy={1015} rx={6} ry={9} fill="#d0561c" />
      <g transform={`translate(${lerp(600, 625, p)} ${GROUND(d)}) scale(${scaleAt(d)})`}><Runner t={t} /></g>
      <FogBank t={t + 3} y={1160} id="rbf" opacity={0.3} spread={120} color="#6a7a9a" />
    </g>
  );
};

// Hook: Papa at the window at night, cold blue light on him, looking out, not blinking. In the black glass his
// reflection slowly stops being him: a white cloth over the head, two hollows. change 0..1; z pushes in.
export const PapaChange: React.FC<{ t: number; z: number; change: number }> = ({ t, z, change }) => (
  <Zoom z={z} cx={560} cy={940}>
    <rect width={1080} height={1920} fill="#06080d" />
    <rect x={-40} y={300} width={380} height={900} fill="#0b1322" />
    <Glow id="pcg" cx={150} cy={720} r={520} opacity={0.2} color="#9fb4d6" />
    {/* The reflection in the glass: his dark head… becoming a hood. */}
    <g opacity={0.5}>
      <ellipse cx={170} cy={800} rx={92} ry={112} fill="#141c2c" opacity={1 - change * 0.8} />
      <g transform="translate(170 806) scale(0.92)" opacity={change}><Hood fill="#8a94a6" hollow="#020306" /></g>
    </g>
    <g stroke="#020306" strokeWidth={16}>{[0, 1, 2].map((k) => <path key={k} d={`M ${40 + k * 110} 300 V 1200`} />)}<path d="M -40 640 H 340 M -40 900 H 340" /></g>
    <rect x={-40} y={300} width={380} height={900} fill="none" stroke="#1a120a" strokeWidth={30} />
    <ManFace cx={600} cy={940} s={1.45} t={t} id="pcf" pal="phone" look={-0.9} old hair="#4a4640" shadow={0.35} />
    <rect width={1080} height={1920} fill="#0a1424" opacity={0.3} />
    <Ash t={t} n={24} opacity={0.25} speed={0.5} />
  </Zoom>
);

// ---------- Dawn ----------

// Dawn at the bend by the Hanuman mandir: blue-grey half-light, fog low on the ground, marigold petals scattered
// round where he lay; in the wall a small shrine: the idol daubed sindoor orange, a diya burnt out, a red flag.
// Manu in the foreground on the ground (the woollen cap), lifting his head. wake 0..1; p pushes in.
export const ModDawn: React.FC<{ t: number; p: number; wake: number }> = ({ t, p, wake }) => (
  <Zoom z={1.02 + p * 0.08} cx={540} cy={1150}>
    <defs>
      <linearGradient id="mdsky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0e1320" />
        <stop offset="100%" stopColor="#242c3c" />
      </linearGradient>
      <linearGradient id="mdgr" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#1a1d24" />
        <stop offset="100%" stopColor="#0b0c10" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#mdsky)" />
    {/* The corner: two old walls meeting, the lane bending away to the right. */}
    <polygon points="-40,-100 640,380 640,1220 -40,1500" fill="#151922" />
    <polygon points="640,380 1120,240 1120,1300 640,1220" fill="#10141b" />
    <polygon points="-40,1500 640,1220 1120,1300 1120,1920 -40,1920" fill="url(#mdgr)" />
    {/* The shrine niche in the left wall. */}
    <path d="M 250 1180 L 250 900 Q 360 780 470 900 L 470 1180 Z" fill="#07080b" />
    <Glow id="mdsg" cx={360} cy={1060} r={260} opacity={0.22} color="#ff7a3a" />
    <g transform="translate(360 1150)">
      {/* The idol on its little stone plinth: sindoor-daubed, a gold mukut, a tilak, silver eyes, a marigold
          garland, the gada leaning beside it. */}
      <rect x={-84} y={-14} width={168} height={24} fill="#3a3632" />
      <path d="M -62 -14 Q -76 -110 -46 -170 Q 0 -200 46 -170 Q 76 -110 62 -14 Z" fill="#9a3a16" />
      <path d="M -62 -14 Q -76 -110 -46 -170 Q 0 -200 46 -170" stroke="#d0602a" strokeWidth={6} fill="none" opacity={0.6} />
      <path d="M -40 -180 L -30 -222 L -12 -196 L 0 -236 L 12 -196 L 30 -222 L 40 -180 Z" fill="#a8842a" />
      <ellipse cx={0} cy={-128} rx={26} ry={20} fill="#b24a1c" />
      <path d="M 0 -170 V -150" stroke="#e8d8b0" strokeWidth={5} />
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 18} cy={-150} rx={7} ry={5} fill="#c8ccd2" />)}
      {Array.from({ length: 9 }).map((_, k) => <circle key={k} cx={-48 + k * 12} cy={-92 + Math.sin((k / 8) * Math.PI) * 22} r={7} fill={k % 3 ? '#a8601a' : '#b8902a'} />)}
      <g transform="translate(84 -10) rotate(-14)">
        <rect x={-5} y={-120} width={10} height={120} fill="#6a5020" />
        <ellipse cx={0} cy={-140} rx={26} ry={30} fill="#8a6a24" />
      </g>
      {/* The diya, burnt out, a thread of smoke. */}
      <ellipse cx={-10} cy={6} rx={30} ry={8} fill="#3a2414" />
      <path d={`M -10 0 q ${8 * Math.sin(t)} -40 0 -80 q ${-10 * Math.sin(t * 1.3)} -30 4 -60`} stroke="#8a8c92" strokeWidth={3} fill="none" opacity={0.35} />
    </g>
    {/* The red flag on its stick and a bell. */}
    <path d="M 500 1180 V 760" stroke="#2a1a0e" strokeWidth={8} />
    <path d={`M 500 770 Q ${570 + 10 * Math.sin(t * 2)} 790 600 ${800 + 6 * Math.sin(t * 2.4)} L 500 840 Z`} fill="#7a1414" />
    {/* Marigold petals scattered round where he lay. */}
    {Array.from({ length: 34 }).map((_, i) => {
      const a = (i / 34) * Math.PI * 2 + i * 0.37, r = 230 + ((i * 53) % 150);
      const x = 470 + Math.cos(a) * r * 1.5, y = 1690 + Math.sin(a) * r * 0.42;
      return <ellipse key={i} cx={x} cy={y} rx={11} ry={7} fill={i % 3 ? '#a8581a' : '#b8862a'} opacity={0.8} transform={`rotate(${i * 40} ${x} ${y})`} />;
    })}
    <FogBank t={t} y={1420} id="mdf" opacity={0.4} spread={180} color="#5a6a88" />
    {/* Manu on the ground, close: the back of his woollen cap and a shoulder, his hand flat on the stones. */}
    <g transform={`translate(330 ${1760 - wake * 120}) rotate(${-14 + wake * 10})`}>
      <path d="M -260 260 Q -240 60 -40 20 Q 160 10 260 120 L 300 260 Z" fill="#0d1017" />
      <ellipse cx={0} cy={-40} rx={150} ry={130} fill="#0e1118" />
      <path d="M -152 -40 Q -146 -200 0 -208 Q 146 -200 152 -40 Q 0 -74 -152 -40 Z" fill="#232836" />
      <path d="M -152 -40 Q 0 -74 152 -40 L 154 0 Q 0 -34 -154 0 Z" fill="#2f3542" />
      <Breath t={t} x={140} y={-30} s={1} every={3.0} seed={0.4} />
    </g>
    <Hand x={780} y={1820} rot={-70} s={1.1} skin="#4a3428" sleeve="#141820" spread={1.2} curl={0.3} />
    <Ash t={t} n={36} opacity={0.3} speed={0.5} />
  </Zoom>
);

// Back at house no. 4, still dawn: the blue door ajar on black, the stone threshold; Chutki sitting on it, knees up,
// arms round them, calm, looking straight at him (and her breath white in the cold). talk: her line. go 0..1: she
// gets up and goes in without answering.
export const DehleezChutki: React.FC<{ t: number; talk: number; go: number; z?: number }> = ({ t, talk, go, z = 1.12 }) => {
  const mo = talk * (0.3 + 0.7 * Math.abs(noise2D('dcm', t * 7, 0)));
  const skin = '#6e4c3c', frock = '#4e1a28';
  return (
    <Zoom z={z} cx={540} cy={1180}>
      <rect width={1080} height={1920} fill="#1c1d23" />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${(i * 137) % 1080} 0 q 14 400 -6 ${900 + (i % 3) * 200}`} stroke="#10131a" strokeWidth={22} opacity={0.4} fill="none" />)}
      {/* The door: two blue leaves, the right one open on darkness; toran; the painted ४. */}
      <rect x={330} y={520} width={420} height={1000} fill="#030406" />
      <rect x={330} y={520} width={210} height={1000} fill="#1c2e3a" />
      {Array.from({ length: 9 }).map((_, r) => [0, 1, 2].map((k) => <circle key={`${r}${k}`} cx={370 + k * 62} cy={580 + r * 104} r={7} fill="#6a5420" />))}
      <polygon points="540,520 600,540 600,1500 540,1520" fill="#1a2a36" />
      <rect x={310} y={500} width={20} height={1040} fill="#22160c" />
      <rect x={750} y={500} width={20} height={1040} fill="#22160c" />
      {Array.from({ length: 13 }).map((_, k) => <circle key={k} cx={320 + k * 37} cy={512 + Math.sin((k / 12) * Math.PI) * 30} r={11} fill={k % 3 ? '#7a4a18' : '#8a6a20'} />)}
      <rect x={830} y={760} width={84} height={84} rx={8} fill="#5a564c" />
      <text x={872} y={824} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={58} fill="#1c2e3a">४</text>
      {/* Threshold. */}
      <rect x={280} y={1500} width={520} height={60} fill="#3e3b36" />
      <rect x={280} y={1500} width={520} height={10} fill="#5a564e" />
      <rect y={1560} width={1080} height={360} fill="#121316" />
      {/* Chutki on the threshold. */}
      <g opacity={1 - go} transform={`translate(540 ${1500 - go * 50}) scale(${1 - go * 0.2})`}>
        {/* Feet and shins under the knees. */}
        {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 34 - 16} -150 L ${sd * 36 - 18} -8 Q ${sd * 36} 4 ${sd * 36 + 24} -4 L ${sd * 34 + 16} -150 Z`} fill={skin} />)}
        <path d="M -86 -40 Q -110 -180 -70 -280 Q 0 -310 70 -280 Q 110 -180 86 -40 Z" fill={frock} />
        {[-1, 1].map((sd) => <ellipse key={`k${sd}`} cx={sd * 36} cy={-172} rx={42} ry={36} fill={frock} />)}
        {/* Arms round the knees. */}
        <path d="M -70 -260 Q -96 -200 -40 -186 Q 0 -178 40 -186 Q 96 -200 70 -260" stroke={skin} strokeWidth={22} fill="none" strokeLinecap="round" />
        {/* Head: centre parting, plaits with red ribbons; calm, heavy-lidded eyes. */}
        <circle cx={0} cy={-350} r={64} fill={skin} />
        <path d="M -66 -356 Q -64 -420 0 -422 Q 64 -420 66 -356 Q 34 -392 0 -394 Q -34 -392 -66 -356 Z" fill="#0d0b0a" />
        <path d="M 0 -420 V -392" stroke="#26201c" strokeWidth={4} />
        {[-1, 1].map((sd) => (
          <g key={`p${sd}`}>
            <path d={`M ${sd * 58} -372 Q ${sd * 76} -300 ${sd * 66} -236`} stroke="#0d0b0a" strokeWidth={18} strokeLinecap="round" fill="none" />
            <circle cx={sd * 66} cy={-232} r={9} fill="#8a141a" />
            <ellipse cx={sd * 23} cy={-352} rx={12} ry={8} fill="#cfc8bc" />
            <circle cx={sd * 23} cy={-350} r={6} fill="#0d0806" />
            <path d={`M ${sd * 36} -358 Q ${sd * 23} -364 ${sd * 10} -358`} stroke="#0d0806" strokeWidth={5} fill="none" />
          </g>
        ))}
        <ellipse cx={0} cy={-312} rx={9} ry={1.5 + mo * 6} fill="#2a0c0a" />
        <Breath t={t} x={52} y={-296} s={0.55} every={2.7} seed={0.8} />
      </g>
      <FogBank t={t} y={1500} id="dcf" opacity={0.3} spread={140} color="#4a5670" />
      <rect width={1080} height={1920} fill="#0a1220" opacity={0.25} />
      <Ash t={t} n={26} opacity={0.3} speed={0.5} />
    </Zoom>
  );
};

// ---------- The phone video ----------

const NV = { bg: '#020a04', dark: '#05160a', mid: '#0f3416', soft: '#1f5a26', light: '#4e9a52', hi: '#c4f7bd' };

// Chutki seen from the shelf (high angle): head with its parting and plaits, frock, eyes catching the IR (two white
// points). Origin at her feet; ~260 tall. bend 0..1 tips her forward, arms out (turning someone's feet).
const NVKid: React.FC<{ t: number; bend?: number; walk?: number }> = ({ t, bend = 0, walk = 0 }) => {
  const step = walk * Math.sin(t * 7) * 14;
  return (
    <g>
      {[-1, 1].map((sd) => <rect key={sd} x={sd * 16 - 8 + (sd > 0 ? step : -step) * 0.4} y={-70} width={16} height={70} rx={6} fill={NV.soft} />)}
      <g transform={`rotate(${bend * 28} 0 -60)`}>
        <path d="M -48 -200 Q -60 -120 -70 -66 L 70 -66 Q 60 -120 48 -200 Q 0 -212 -48 -200 Z" fill={NV.mid} />
        <path d={`M -44 -190 Q ${-80 - bend * 40} ${-150 + bend * 60} ${-60 - bend * 70} ${-110 + bend * 90}`} stroke={NV.soft} strokeWidth={14} strokeLinecap="round" fill="none" />
        <path d={`M 44 -190 Q ${80 + bend * 40} ${-150 + bend * 60} ${60 + bend * 70} ${-110 + bend * 90}`} stroke={NV.soft} strokeWidth={14} strokeLinecap="round" fill="none" />
        <circle cx={0} cy={-238} r={42} fill={NV.light} />
        <path d="M -44 -244 Q -42 -286 0 -288 Q 42 -286 44 -244 Q 22 -268 0 -270 Q -22 -268 -44 -244 Z" fill={NV.dark} />
        {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 38} -258 Q ${sd * 50} -210 ${sd * 44} -170`} stroke={NV.dark} strokeWidth={12} strokeLinecap="round" fill="none" />)}
        {[-1, 1].map((sd) => <circle key={`e${sd}`} cx={sd * 15} cy={-240} r={6} fill={NV.hi} />)}
      </g>
    </g>
  );
};

// The night-vision video from the phone hidden on the shelf: the room from high up in green and black. Papa's cot
// in the far corner, in the dark (you can hardly make it out); Maa and Chutki under one quilt; the door on the right
// wall. eyes: Chutki's eyes open; rise: she gets up and goes to the foot of Papa's cot; turn: she turns his feet
// round toward the door; door: she opens it a crack on the lane; faces: three white faces at the gap, stacked, still;
// approach: she walks up to the camera. ui: draw the camera overlay (off inside the phone screen).
export const FootageRoom: React.FC<{ t: number; id: string; frame: number; eyes: number; rise: number; turn: number; door: number; faces: number; approach: number; ui?: boolean; t0?: number }> = ({
  t, id, frame, eyes, rise, turn, door, faces, approach, ui = true, t0 = 0,
}) => {
  // Chutki's path: cot → foot of Papa's cot → (turning his feet) → the door → the camera.
  const P0 = [560, 990], P1 = [690, 760], P2 = [900, 800], P3 = [880, 1330], P4 = [540, 1900];
  const at = (a: number[], b: number[], q: number) => [lerp(a[0], b[0], q), lerp(a[1], b[1], q)];
  let pos = P0, sc = 1, bend = 0, walk = 0;
  if (approach > 0) { pos = at(P3, P4, ease(approach)); sc = lerp(1.05, 3.4, approach ** 1.6); walk = 1; }
  else if (door > 0) { pos = at(P2, P3, ease(Math.min(1, door * 1.4))); sc = lerp(0.9, 1.05, door); walk = door < 0.7 ? 1 : 0; }
  else if (turn > 0) { pos = at(P1, P2, ease(turn)); sc = 0.85; bend = Math.sin(Math.min(1, turn) * Math.PI) * 0.9 + 0.1; }
  else if (rise > 0) { pos = at(P0, P1, ease(rise)); sc = lerp(0.95, 0.85, rise); walk = 1; }
  const standing = rise > 0.05 || turn > 0 || door > 0 || approach > 0;
  // Papa's feet (a pale smudge in the dark) swing from the far end of his cot round to the door end.
  const fq = ease(turn);
  const feet = [lerp(700, 960, fq), lerp(600, 690, Math.sin(fq * Math.PI) * 0.5 + fq * 0.5)];
  const nz = (k: string) => noise2D(`${id}${k}`, t * 9, 0);
  return (
    <g>
      <defs>
        <radialGradient id={`nvfl-${id}`} cx="50%" cy="85%" r="75%">
          <stop offset="0%" stopColor={NV.mid} />
          <stop offset="100%" stopColor={NV.bg} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill={`url(#nvfl-${id})`} />
      {/* Back wall and the jaali window, faintly lit by the lane. */}
      <polygon points="0,0 1080,0 1080,520 0,620" fill={NV.dark} />
      <rect x={120} y={190} width={220} height={260} fill={NV.mid} />
      <g stroke={NV.dark} strokeWidth={10}>{[0, 1, 2].map((k) => <path key={k} d={`M ${160 + k * 70} 190 V 450`} />)}<path d="M 120 320 H 340" /></g>
      {/* Right wall with the door. */}
      <polygon points="1080,520 1080,1920 960,1700 960,640" fill="#041208" />
      <polygon points={`960,980 ${lerp(1080, 1000, door)},${lerp(940, 960, door)} ${lerp(1080, 1000, door)},${lerp(1600, 1560, door)} 960,1560`} fill={NV.soft} />
      {Array.from({ length: 6 }).map((_, r) => <circle key={r} cx={lerp(1010, 975, door)} cy={1040 + r * 90} r={5} fill={NV.light} />)}
      {door > 0 && <polygon points={`${lerp(1080, 1000, door)},${lerp(940, 960, door)} 1080,940 1080,1600 ${lerp(1080, 1000, door)},${lerp(1600, 1560, door)}`} fill={NV.light} opacity={0.35 * door} />}
      {/* Three white faces at the gap, stacked one above another, quite still. */}
      {faces > 0 && [0, 1, 2].map((k) => (
        <g key={k} opacity={faces} transform={`translate(${1042 - k * 4} ${1080 + k * 150}) scale(0.42)`}><Hood fill={NV.hi} hollow={NV.bg} /></g>
      ))}
      {/* Papa's cot in the far corner, in the dark: an outline, a long low shape on it. */}
      <g opacity={0.55}>
        <polygon points="640,560 1000,520 1020,640 660,690" fill="#041008" stroke={NV.mid} strokeWidth={4} />
        <path d="M 680 640 Q 760 586 860 590 Q 940 590 990 600 L 1000 620 Q 840 640 690 668 Z" fill="#06190b" />
        <ellipse cx={feet[0]} cy={feet[1]} rx={22} ry={12} fill={NV.light} opacity={0.4 + 0.1 * nz('f')} />
      </g>
      {/* Maa and Chutki's cot: the quilt, Maa's head, Chutki's (or her empty place). */}
      <polygon points="120,900 660,860 690,1080 140,1130" fill={NV.dark} stroke={NV.mid} strokeWidth={5} />
      <path d="M 160 1000 Q 300 900 480 920 Q 620 930 660 980 Q 640 1060 420 1080 Q 220 1090 160 1060 Z" fill={NV.soft} />
      <ellipse cx={190} cy={980} rx={50} ry={42} fill="#0a2410" />
      {!standing
        ? (
          <g>
            <ellipse cx={560} cy={950} rx={38} ry={32} fill="#0a2410" />
            {[-1, 1].map((sd) => <circle key={sd} cx={560 + sd * 12} cy={952} r={5} fill={NV.hi} opacity={eyes} />)}
          </g>
        )
        : <path d="M 500 930 Q 560 990 640 950 Q 650 1000 600 1020 L 500 1010 Z" fill={NV.mid} />}
      {standing && <g transform={`translate(${pos[0]} ${pos[1]}) scale(${sc})`}><NVKid t={t} bend={bend} walk={walk} /></g>}
      {/* Picture noise. */}
      {Array.from({ length: 40 }).map((_, i) => (
        <rect key={i} x={random(`${id}nx${frame}${i}`) * 1080} y={random(`${id}ny${frame}${i}`) * 1920} width={2 + random(`${id}nw${i}`) * 4} height={2} fill={NV.hi} opacity={0.25} />
      ))}
      {ui && <FootageUI t={t} t0={t0} clock={[2, 47, 13]} cam="PHONE" date="19-01-2026" frame={frame} label="NIGHT MODE" />}
    </g>
  );
};

// Chutki right at the lens in the night video: her face filling the frame, eyes shining in the IR, whispering.
// z pushes closer; glitch 0..1 tears the picture into shifted bands.
export const FootageLens: React.FC<{ t: number; frame: number; talk: number; z: number; glitch: number; t0: number }> = ({ t, frame, talk, z, glitch, t0 }) => {
  const mo = talk * (0.3 + 0.7 * Math.abs(noise2D('flm', t * 8, 0)));
  const face = (
    <Zoom z={z} cx={540} cy={980}>
      <rect width={1080} height={1920} fill={NV.bg} />
      <ellipse cx={540} cy={1000} rx={330} ry={380} fill={NV.mid} />
      <ellipse cx={540} cy={1010} rx={300} ry={350} fill={NV.light} />
      <ellipse cx={540} cy={1060} rx={300} ry={300} fill={NV.soft} opacity={0.35} />
      <path d="M 230 960 Q 230 620 540 610 Q 850 620 850 960 Q 720 780 540 772 Q 360 780 230 960 Z" fill={NV.dark} />
      <path d="M 540 616 L 540 770" stroke={NV.mid} strokeWidth={8} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${540 + sd * 296} 900 Q ${540 + sd * 360} 1200 ${540 + sd * 320} 1500`} stroke={NV.dark} strokeWidth={80} strokeLinecap="round" fill="none" />
          <ellipse cx={540 + sd * 115} cy={960} rx={74} ry={56} fill={NV.dark} />
          <circle cx={540 + sd * 115} cy={962} r={34} fill={NV.hi} />
          <circle cx={540 + sd * 115} cy={962} r={14} fill="#ffffff" />
        </g>
      ))}
      <path d="M 518 1060 Q 540 1100 562 1060" stroke={NV.dark} strokeWidth={10} fill="none" />
      <ellipse cx={540} cy={1180} rx={54} ry={6 + mo * 30} fill={NV.bg} />
    </Zoom>
  );
  const bands = 9;
  return (
    <g>
      {glitch <= 0 ? face : Array.from({ length: bands }).map((_, i) => {
        const y0 = (1920 / bands) * i, off = (random(`flg${frame}${i}`) - 0.5) * 260 * glitch;
        return (
          <g key={i}>
            <defs><clipPath id={`flc${i}`}><rect x={0} y={y0} width={1080} height={1920 / bands + 1} /></clipPath></defs>
            <g clipPath={`url(#flc${i})`} transform={`translate(${off} 0)`}>{face}</g>
          </g>
        );
      })}
      {glitch > 0 && <rect width={1080} height={1920} fill={NV.hi} opacity={glitch * 0.25 * (random(`flw${frame}`) > 0.5 ? 1 : 0.3)} />}
      <FootageUI t={t} t0={t0} clock={[2, 47, 13]} cam="PHONE" date="19-01-2026" frame={frame} label="NIGHT MODE" />
    </g>
  );
};

// Day, the room (dim and grey): his hands holding the phone; on its screen the night video playing. push 0..1
// zooms into the screen until it fills the frame.
export const PhoneWatch: React.FC<{ t: number; frame: number; push: number }> = ({ t, frame, push }) => (
  <Zoom z={1 + ease(push) * 1.3} cx={540} cy={920}>
    <rect width={1080} height={1920} fill="#17181c" />
    <Glow id="pwwg" cx={60} cy={600} r={700} opacity={0.1} color="#c8d0dc" />
    <rect x={-20} y={300} width={200} height={600} fill="#2a2e34" />
    {/* The phone. */}
    <rect x={290} y={420} width={500} height={1010} rx={56} fill="#08090b" stroke="#2a2c32" strokeWidth={6} />
    <defs><clipPath id="pwscr"><rect x={310} y={480} width={460} height={890} rx={20} /></clipPath></defs>
    <g clipPath="url(#pwscr)">
      <rect x={310} y={480} width={460} height={890} fill={NV.bg} />
      <g transform="translate(310 516) scale(0.426)"><FootageRoom t={t} id="pwfr" frame={frame} eyes={0} rise={0} turn={0} door={0} faces={0} approach={0} ui={false} /></g>
      {/* Player bar. */}
      <rect x={330} y={1320} width={420} height={6} rx={3} fill="#5a5c62" />
      <rect x={330} y={1320} width={60 + ((t * 8) % 60)} height={6} rx={3} fill="#e8e8ea" />
      <text x={330} y={1310} fontFamily="Consolas, monospace" fontSize={22} fill="#e8e8ea" opacity={0.8}>02:47:13</text>
    </g>
    {/* His hands gripping the phone: sleeves from below, fingers round the edges, thumbs on the glass. */}
    {[-1, 1].map((sd) => (
      <g key={sd}>
        <path d={`M ${540 + sd * 560} 1920 Q ${540 + sd * 420} 1560 ${540 + sd * 270} 1330 L ${540 + sd * 200} 1400 Q ${540 + sd * 330} 1640 ${540 + sd * 400} 1920 Z`} fill="#1e2430" />
        <path d={`M ${540 + sd * 300} 1260 Q ${540 + sd * 300} 1180 ${540 + sd * 250} 1150 L ${540 + sd * 180} 1380 Q ${540 + sd * 260} 1420 ${540 + sd * 300} 1340 Z`} fill="#4e3a2c" />
        {[0, 1, 2].map((k) => <rect key={k} x={sd > 0 ? 784 : 266} y={1040 + k * 66} width={30} height={56} rx={14} fill="#5a4232" />)}
        <path d={`M ${540 + sd * 240} 1330 Q ${540 + sd * 200} 1260 ${540 + sd * 170} 1200`} stroke="#5a4232" strokeWidth={46} strokeLinecap="round" fill="none" />
        <ellipse cx={540 + sd * 168} cy={1196} rx={20} ry={16} fill="#6a5040" />
      </g>
    ))}
    <Breath t={t} x={540} y={1850} s={1.1} every={3.2} seed={1.4} />
  </Zoom>
);

// ---------- The roof ----------

// The roof at night: the parapet across the frame, Banaras rooftops beyond, the moon behind the smoke going up
// from Manikarnika (amber at its foot); crows along the parapet, silent; a clay matka of water at the right.
// papa: Papa crouched at the parapet with his back to us, feeding pyre ash into his mouth from a heap on the
// ledge (eat = the hand going up and down); turn 0..1: only his head comes round over his shoulder. fly: the crows
// lift off (the empty roof). p pushes in.
export const Chhat: React.FC<{ t: number; p: number; papa: boolean; eat?: number; turn?: number; fly?: number }> = ({ t, p, papa, eat = 0, turn = 0, fly = 0 }) => {
  const hand = papa ? Math.max(0, Math.sin(t * 2.6)) * eat : 0;
  const sx = Math.abs(Math.cos(turn * Math.PI));
  return (
    <Zoom z={1.02 + p * 0.14} cx={470} cy={1200}>
      <defs>
        <linearGradient id="chsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#02040a" />
          <stop offset="100%" stopColor="#101828" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#chsky)" />
      <Glow id="chm" cx={760} cy={420} r={260} opacity={0.3} color="#c8d4ec" />
      <circle cx={760} cy={420} r={58} fill="#cfd6e4" opacity={0.75} />
      {/* The pyre smoke from the ghat, lit amber at its foot, drifting across the moon. */}
      <Glow id="chp" cx={900} cy={1080} r={360} opacity={0.4} color="#ff7a2a" />
      {Array.from({ length: 9 }).map((_, i) => {
        const ph = (t * 0.05 + i / 9) % 1;
        return <ellipse key={i} cx={900 - ph * 260 + Math.sin(ph * 5 + i) * 40} cy={1060 - ph * 900} rx={80 + ph * 200} ry={60 + ph * 120} fill="#24242a" opacity={(1 - ph) * 0.55} />;
      })}
      {/* Rooftops and a temple spire. */}
      <path d="M 0 1090 L 0 1010 L 120 1010 L 120 970 L 260 970 L 260 1030 L 380 1030 L 380 990 L 470 990 L 520 900 L 570 990 L 660 990 L 660 1040 L 800 1040 L 800 1000 L 1080 1000 L 1080 1090 Z" fill="#05070c" />
      {/* The parapet. */}
      <rect x={-40} y={1140} width={1160} height={160} fill="#16181e" />
      <rect x={-40} y={1130} width={1160} height={20} fill="#24262c" />
      {/* Ash heaped on the ledge, to his left. */}
      <path d="M 120 1132 Q 180 1080 240 1088 Q 290 1096 320 1132 Z" fill="#6a6660" />
      <path d="M 140 1130 Q 190 1096 250 1100" stroke="#8a8680" strokeWidth={4} fill="none" />
      {/* The matka, right. */}
      <g transform="translate(860 1132)">
        <path d="M -70 0 Q -100 -90 -40 -130 L 40 -130 Q 100 -90 70 0 Z" fill="#3a2418" />
        <ellipse cx={0} cy={-130} rx={44} ry={12} fill="#0a0c12" stroke="#4a3020" strokeWidth={6} />
      </g>
      {/* Crows along the parapet, heads toward him. */}
      {[[120, 1130, false], [200, 1132, false], [560, 1130, true], [640, 1132, true], [700, 1130, true], [980, 1130, true]].map(([x, y, f], i) => (
        <Crow key={i} x={x as number} y={y as number} s={1.05} flip={f as boolean} fly={fly} t={t} seed={(i * 0.37) % 1} />
      ))}
      {/* The roof floor, ash scattered on it. */}
      <rect x={-40} y={1300} width={1160} height={660} fill="#0a0b0f" />
      {Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={(i * 131) % 1080} cy={1330 + ((i * 97) % 560)} rx={10 + (i % 4) * 6} ry={3} fill="#4a4844" opacity={0.35} />)}
      {/* Papa crouched at the parapet, his back to us. */}
      {papa && (
        <g transform="translate(410 1430)">
          <path d="M -150 40 Q -170 -140 -100 -230 Q 0 -270 100 -230 Q 170 -140 150 40 Z" fill="#232a36" />
          {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-130 + i * 32} -220 Q ${-126 + i * 32} -90 ${-130 + i * 32} 30`} stroke="#1a1f29" strokeWidth={5} fill="none" opacity={0.6} />)}
          {/* His arm: out to the heap on the ledge… and back up to his mouth. */}
          {(() => {
            const hx = lerp(-210, -40, hand), hy = lerp(-300, -290, hand) - Math.sin(hand * Math.PI) * 40;
            return (
              <g>
                <path d={`M -90 -200 Q ${lerp(-190, -110, hand)} ${lerp(-230, -300, hand)} ${hx} ${hy}`} stroke="#232a36" strokeWidth={46} strokeLinecap="round" fill="none" />
                <circle cx={hx} cy={hy} r={26} fill="#4e3c30" />
                <circle cx={hx} cy={hy - 10} r={16} fill="#8a8680" opacity={0.85} />
                {Array.from({ length: 5 }).map((_, k) => <circle key={k} cx={hx + (k - 2) * 8} cy={hy + 20 + ((t * 120 + k * 17) % 60)} r={3} fill="#8a8680" opacity={0.7} />)}
              </g>
            );
          })()}
          {/* The head: from behind… or turned round over the shoulder (the body stays where it is). */}
          <g transform={`translate(0 -300) scale(${sx} 1)`}>
            {turn < 0.5
              ? (
                <g>
                  <ellipse cx={0} cy={0} rx={70} ry={80} fill="#4a4640" />
                  <path d="M -70 0 Q -60 -70 0 -80 Q 60 -70 70 0" stroke="#6a665e" strokeWidth={8} fill="none" opacity={0.5} />
                  {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 70} cy={10} rx={12} ry={20} fill="#3a2c24" />)}
                </g>
              )
              : (
                <g>
                  <ManFace cx={0} cy={60} s={0.5} t={t} id="chpf" pal="phone" eyes="wide" look={0} old hair="#4a4640" headOnly />
                  <ellipse cx={0} cy={112} rx={34} ry={16} fill="#8a8680" opacity={0.75} />
                </g>
              )}
          </g>
        </g>
      )}
      <Ash t={t} n={60} opacity={0.45} />
    </Zoom>
  );
};

// Close: only his head turned back over his shoulder (the sweater's back still toward us), ash on his lips and chin,
// eyes wide open and not blinking; his fist full of pyre ash held out toward us. talk: speaking; laugh: the slow
// laugh; offer 0..1: the fist coming at us.
export const PapaAsh: React.FC<{ t: number; talk: number; laugh: number; offer: number; z?: number }> = ({ t, talk, laugh, offer, z = 1 }) => {
  const fx = lerp(820, 640, ease(offer)), fy = lerp(1820, 1460, ease(offer)), fs = lerp(1.2, 2.3, ease(offer));
  return (
    <Zoom z={z} cx={560} cy={940}>
      <rect width={1080} height={1920} fill="#04060b" />
      <Glow id="pag" cx={880} cy={500} r={700} opacity={0.22} color="#c8d4ec" />
      <Glow id="pap" cx={120} cy={1300} r={600} opacity={0.18} color="#ff7a2a" />
      <Ash t={t} n={40} opacity={0.35} speed={0.6} />
      <ManFace cx={560} cy={900} s={1.35} t={t} id="paf" pal="phone" eyes="wide" look={0} old hair="#4a4640" talk={Math.max(talk, laugh)} tilt={-8} />
      {/* Ash on the lips and chin. */}
      <g opacity={0.85}>
        <ellipse cx={560} cy={1080} rx={96} ry={24} fill="#8a8680" opacity={0.55} />
        <ellipse cx={520} cy={1100} rx={44} ry={20} fill="#7a7670" opacity={0.6} />
        <ellipse cx={600} cy={1094} rx={36} ry={16} fill="#9a968e" opacity={0.5} />
        <ellipse cx={550} cy={1138} rx={60} ry={26} fill="#5a5650" opacity={0.5} />
      </g>
      {/* The back of his sweater: his body never turned. */}
      <path d="M -40 1920 Q -20 1500 200 1420 Q 540 1340 880 1420 Q 1100 1500 1120 1920 Z" fill="#1c222e" />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${40 + i * 90} 1460 Q ${44 + i * 90} 1700 ${30 + i * 90} 1920`} stroke="#141922" strokeWidth={8} fill="none" opacity={0.6} />)}
      {/* The fist of ash. */}
      <g transform={`translate(${fx} ${fy}) scale(${fs}) rotate(-16)`}>
        <path d="M -70 30 Q -86 -40 -50 -70 Q 0 -96 50 -76 Q 90 -50 80 20 Q 60 70 0 74 Q -50 72 -70 30 Z" fill="#4e3c30" />
        {[-40, -12, 16, 44].map((x, i) => <path key={i} d={`M ${x} -70 Q ${x + 6} -40 ${x} -12`} stroke="#2e221a" strokeWidth={4} fill="none" />)}
        <path d="M -60 -40 Q -20 -60 30 -66 Q 50 -60 60 -50" stroke="#8a8680" strokeWidth={14} fill="none" opacity={0.8} />
        {Array.from({ length: 10 }).map((_, k) => <circle key={k} cx={-50 + k * 11} cy={74 + ((t * 90 + k * 23) % 110)} r={2.4} fill="#9a968e" opacity={0.6} />)}
      </g>
      <rect width={1080} height={1920} fill="#0a1424" opacity={0.18} />
    </Zoom>
  );
};

// The water in the matka on the parapet, from above: the moon in it, Papa's face in it looking down… and right
// behind him the three of them, bent over him. p: the ripple settling / pushing in.
export const MatkaReflect: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1.05 + p * 0.12} cx={540} cy={980}>
    <rect width={1080} height={1920} fill="#030407" />
    <circle cx={540} cy={980} r={540} fill="#2a1a10" />
    <circle cx={540} cy={980} r={500} fill="#3a2418" />
    <defs><clipPath id="mkw"><circle cx={540} cy={980} r={462} /></clipPath></defs>
    <g clipPath="url(#mkw)">
      <rect width={1080} height={1920} fill="#04070d" />
      <Glow id="mkm" cx={760} cy={720} r={260} opacity={0.35} color="#c8d4ec" />
      <circle cx={760} cy={720} r={44} fill="#cfd6e4" opacity={0.5} />
      {/* The three, bent over him from behind. */}
      {[[300, 1560, -10], [540, 1600, 0], [780, 1560, 10]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(0.95)`} opacity={0.75}><Bearer id={`mkb${i}`} lift={0.15} light={0.5} /></g>
      ))}
      <ManFace cx={540} cy={1010} s={0.95} t={t} id="mkf" pal="phone" eyes="wide" look={0} old hair="#4a4640" shadow={0.15} />
      <ellipse cx={540} cy={1180} rx={70} ry={24} fill="#7a7670" opacity={0.5} />
      {/* Ripples. */}
      {[0, 1, 2].map((k) => {
        const ph = (t * 0.4 + k / 3) % 1;
        return <ellipse key={k} cx={540} cy={980} rx={60 + ph * 420} ry={40 + ph * 300} fill="none" stroke="#9fb0cc" strokeWidth={3} opacity={(1 - ph) * 0.25 * (1 - p * 0.6)} />;
      })}
      <rect width={1080} height={1920} fill="#0a1424" opacity={0.25} />
    </g>
    <Ash t={t} n={20} opacity={0.3} speed={0.4} />
  </Zoom>
);

// ---------- The room, the stairs ----------

// Night, the room: Chutki asleep on the cot under the quilt, her small bare feet toward the door (right). Papa on his
// knees at the foot of the cot holding her feet in both hands, his head bowed over them. turn 0..1: his head comes
// round toward us, the eyes gone white. talk: his line. Her breath white in the cold; never his.
export const KneelRoom: React.FC<{ t: number; turn: number; talk: number; z?: number; cx?: number; cy?: number }> = ({ t, turn, talk, z = 1, cx = 560, cy = 1150 }) => {
  const sx = Math.abs(Math.cos(turn * Math.PI));
  return (
    <Zoom z={z} cx={cx} cy={cy}>
      <rect width={1080} height={1920} fill="#0b0d12" />
      <rect y={1380} width={1080} height={540} fill="#09080a" />
      <rect x={60} y={560} width={240} height={340} fill="#121a28" />
      <g stroke="#04050a" strokeWidth={10}>{[0, 1, 2].map((k) => <path key={k} d={`M ${110 + k * 66} 560 V 900`} />)}<path d="M 60 700 H 300" /></g>
      <rect x={60} y={560} width={240} height={340} fill="none" stroke="#2a1c10" strokeWidth={20} />
      {/* The door (right), light under it. */}
      <rect x={930} y={520} width={150} height={870} fill="#2a4252" />
      {Array.from({ length: 8 }).map((_, r) => <circle key={r} cx={990} cy={580 + r * 96} r={8} fill="#8a6a26" />)}
      <rect x={918} y={500} width={24} height={890} fill="#2a1c10" />
      <rect x={942} y={1382} width={140} height={8} fill="#ffd58a" opacity={0.55 * (0.85 + 0.15 * noise2D('krd', t * 4, 0))} />
      <Lantern x={130} y={1300} s={0.55} t={t} id="krl" lit={0.6} glow={0.6} />
      {/* The cot, Chutki asleep on it: head on the pillow at the left, feet out at the right, toward the door. */}
      <g transform="translate(400 1300)">
        <Khaat w={700} />
        <rect x={-330} y={-62} width={140} height={50} rx={24} fill="#7a7f8a" />
        <ellipse cx={-250} cy={-82} rx={50} ry={40} fill="#0f0c0a" />
        <ellipse cx={-226} cy={-74} rx={30} ry={26} fill="#6a4a3a" />
        <path d="M -200 -16 Q -190 -100 -60 -96 Q 120 -90 220 -70 Q 260 -60 270 -16 Z" fill="#5a3a3e" />
        {[0, 1].map((k) => <path key={k} d={`M ${270 + k * 6} ${-40 - k * 12} q 30 -14 46 -2 q 4 14 -20 18 Z`} fill="#6e4c3c" />)}
        <Breath t={t} x={-200} y={-90} s={0.5} every={2.8} seed={0.3} dir={-1} />
      </g>
      {/* Papa on his knees at her feet, facing them (left), holding them; head bowed. */}
      <g transform="translate(900 1420)">
        <path d="M -40 -20 L -160 -20 Q -180 30 -150 60 L 40 60 Z" fill="#141820" />
        <path d="M -80 -20 Q -100 -200 -40 -300 Q 30 -340 80 -290 Q 110 -160 90 -20 Z" fill="#232a36" />
        {/* Both hands round her feet at the end of the cot. */}
        <path d="M -40 -270 Q -120 -230 -190 -176" stroke="#232a36" strokeWidth={40} strokeLinecap="round" fill="none" />
        <path d="M 0 -250 Q -100 -190 -176 -150" stroke="#1e2430" strokeWidth={36} strokeLinecap="round" fill="none" />
        {[[-200, -176], [-182, -148]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={24} ry={18} fill="#4e3c30" />)}
        <g transform={`translate(-20 -360) scale(${sx} 1) rotate(${turn < 0.5 ? -30 : 0})`}>
          {turn < 0.5
            ? <g><ellipse cx={0} cy={0} rx={66} ry={74} fill="#4a4640" /><ellipse cx={-50} cy={20} rx={22} ry={30} fill="#3a2c24" /></g>
            : (
              <g>
                <ManFace cx={0} cy={50} s={0.5} t={t} id="krpf" pal="phone" eyes="shine" look={0} old hair="#4a4640" talk={talk} headOnly />
                {/* The eyes gone white. */}
                <Glow id="krpe" cx={0} cy={29} r={110} opacity={0.35} color="#eef3ff" />
                {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 47} cy={29} rx={17} ry={10} fill="#f4f7ff" />)}
              </g>
            )}
        </g>
      </g>
      <rect width={1080} height={1920} fill="#000" opacity={0.15} />
    </Zoom>
  );
};

// Running up the dark stairs with Chutki in his arms: the steps rushing down past, a lantern-lit door at the top.
export const Stairs: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill="#050608" />
    <Glow id="stg" cx={540} cy={420} r={420} opacity={0.35} />
    <rect x={420} y={260} width={240} height={340} fill="#3a2410" />
    <rect x={440} y={280} width={200} height={320} fill="#ffb547" opacity={0.25} />
    {Array.from({ length: 10 }).map((_, i) => {
      const k = ((i + p * 6 + t * 1.5) % 10) / 10, y = lerp(600, 2100, k * k), w = lerp(260, 1400, k * k);
      return <rect key={i} x={540 - w / 2} y={y} width={w} height={lerp(8, 60, k * k)} fill="#15161a" stroke="#0a0a0c" strokeWidth={4} />;
    })}
    <polygon points="0,0 400,600 400,2000 0,1920" fill="#08090c" />
    <polygon points="1080,0 680,600 680,2000 1080,1920" fill="#08090c" />
  </g>
);

// ---------- Amma ----------

// Amma's room: every wall, floor to ceiling, covered in chalk tallies (groups of four and a slash), thousands of
// them. A lantern on the floor. Amma by the wall, one finger on a single old line faded almost to nothing, and
// scratched into the plaster under it: "गोलू". talk, tears; z/cx/cy push in (to the name, or to her face).
export const AmmaRoom: React.FC<{ t: number; talk: number; z: number; cx: number; cy: number }> = ({ t, talk, z, cx, cy }) => (
  <Zoom z={z} cx={cx} cy={cy}>
    <defs>
      <pattern id="artally" width={92} height={64} patternUnits="userSpaceOnUse">
        <g stroke="#d8d2c4" strokeWidth={3} strokeLinecap="round" opacity={0.55}>
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${12 + k * 9} 10 v 34`} />)}
          <path d="M 6 40 L 52 14" />
        </g>
      </pattern>
      <pattern id="artally2" width={78} height={58} patternUnits="userSpaceOnUse" patternTransform="translate(31 22) rotate(-3)">
        <g stroke="#cfc8b8" strokeWidth={2.5} strokeLinecap="round" opacity={0.35}>
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${50 + k * 7} 8 v 26`} />)}
          <path d="M 46 30 L 82 12" />
        </g>
      </pattern>
      <radialGradient id="arvig" cx="62%" cy="72%" r="75%">
        <stop offset="30%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.85} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="#2a2620" />
    <rect width={1080} height={1520} fill="url(#artally)" />
    <rect width={1080} height={1520} fill="url(#artally2)" />
    {/* Side walls in perspective, lined too. */}
    <polygon points="0,0 130,120 130,1440 0,1560" fill="#1e1b17" />
    <polygon points="0,0 130,120 130,1440 0,1560" fill="url(#artally2)" />
    <rect y={1520} width={1080} height={400} fill="#14120f" />
    {/* The oldest line, faded, and the name scratched under it. */}
    <rect x={380} y={600} width={120} height={290} fill="#2a2620" opacity={0.85} />
    <path d="M 440 610 v 80" stroke="#d8d2c4" strokeWidth={6} strokeLinecap="round" opacity={0.22} />
    <text x={400} y={860} textAnchor="middle" fontFamily={FONT.pen} fontWeight={700} fontSize={70} fill="#bdb6a6" opacity={0.55}>गोलू</text>
    <path d="M 330 870 L 470 862" stroke="#bdb6a6" strokeWidth={2} opacity={0.3} />
    {/* Amma. */}
    <KesarFace cx={700} cy={1060} s={0.62} t={t} id="arf" talk={talk} look={-0.6} smile={0} tears={1} />
    {/* Her arm out of the white odhni, one thin old finger on the faded line. */}
    <path d="M 600 1200 Q 540 980 486 730" stroke="#bfb8a8" strokeWidth={58} strokeLinecap="round" fill="none" />
    <path d="M 600 1200 Q 540 980 486 730" stroke="#8a8476" strokeWidth={6} fill="none" opacity={0.4} />
    <ellipse cx={474} cy={716} rx={26} ry={30} fill="#6e5444" />
    <path d="M 452 712 Q 450 724 460 730 M 492 714 Q 496 726 488 732" stroke="#4a3428" strokeWidth={3} fill="none" />
    <path d="M 462 698 L 446 650" stroke="#6e5444" strokeWidth={13} strokeLinecap="round" />
    <path d="M 446 650 l -2 -6" stroke="#9a8a7a" strokeWidth={6} strokeLinecap="round" />
    <Lantern x={860} y={1600} s={0.7} t={t} id="arl" lit={0.85} glow={1} />
    <rect width={1080} height={1920} fill="url(#arvig)" />
  </Zoom>
);

// ---------- The montage ----------

// A cold blue wash over any shot (the montage).
const Cold: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    {children}
    <rect width={1080} height={1920} fill="#0a1a40" opacity={0.5} />
    <rect width={1080} height={1920} fill="#000" opacity={0.2} />
  </g>
);

export const ColdThaali: React.FC<{ t: number }> = ({ t }) => <Cold><Thaali t={t} p={0.6} place={1} /></Cold>;
export const ColdPapa: React.FC<{ t: number }> = ({ t }) => <Cold><PapaWindow t={t} talk={0} z={1.08} /></Cold>;

// From above: Papa's thali by evening, nothing touched: the rotis gone hard, a skin on the dal, the diya out.
export const ThaaliUntouched: React.FC<{ t: number }> = ({ t }) => (
  <Cold>
    <rect width={1080} height={1920} fill="#1e1a16" />
    <circle cx={540} cy={960} r={420} fill="#9a7a32" />
    <circle cx={540} cy={960} r={380} fill="#b08a3a" />
    {[0, 1, 2].map((k) => <ellipse key={k} cx={420 + k * 12} cy={820 - k * 10} rx={150} ry={140} fill={k % 2 ? '#c8a868' : '#d4b67a'} />)}
    <circle cx={720} cy={920} r={110} fill="#8a6a2a" />
    <circle cx={720} cy={920} r={92} fill="#8a5a1a" />
    <ellipse cx={706} cy={904} rx={60} ry={40} fill="#a07032" opacity={0.6} />
    <circle cx={520} cy={1150} r={80} fill="#5a6a2a" />
    <ellipse cx={720} cy={1170} rx={46} ry={20} fill="#4a2a14" />
    <path d={`M 720 1160 q 6 -30 0 -60`} stroke="#6a6a6e" strokeWidth={3} fill="none" opacity={0.4 + 0.1 * Math.sin(t * 3)} />
  </Cold>
);

// Close behind Maa at evening: her pallu, and under it at the neck her hair still wet, a drop falling.
export const WetHair: React.FC<{ t: number }> = ({ t }) => (
  <Cold>
    <rect width={1080} height={1920} fill="#1a1a1e" />
    <path d="M 100 1920 Q 120 1200 300 860 Q 540 620 780 860 Q 960 1200 980 1920 Z" fill="#6a3a40" />
    <path d="M 300 860 Q 540 620 780 860" stroke="#b08a4a" strokeWidth={14} fill="none" opacity={0.5} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${380 + i * 36} 1080 Q ${370 + i * 36 + Math.sin(i) * 20} 1300 ${384 + i * 34} 1500`} stroke="#0d0b0a" strokeWidth={14} fill="none" />)}
    {[0, 1, 2].map((k) => {
      const ph = (t * 0.9 + k / 3) % 1;
      return <ellipse key={k} cx={430 + k * 110} cy={1500 + ph * 400} rx={7} ry={11} fill="#cfe0f4" opacity={(1 - ph) * 0.8} />;
    })}
  </Cold>
);

// ---------- Maa at the door ----------

// At Amma's door: Maa. Her hair wet under the pallu (the parting never shows), her face grey as ash in the
// lantern light, a smear of ash across her forehead; in her hands a clay kalash wrapped in red cloth. Her breath
// white in the cold. talk; flick: the lantern flame shaking; out 0..1: it dies and only her eyes are left.
export const MaaDoor: React.FC<{ t: number; talk: number; out: number; z?: number }> = ({ t, talk, out, z = 1 }) => {
  const mo = talk * (0.3 + 0.7 * Math.abs(noise2D('mdm', t * 7, 0)));
  const fl = 0.75 + 0.25 * noise2D('mdl', t * 9, 0);
  return (
    <g>
      <Zoom z={z} cx={540} cy={900}>
        <rect width={1080} height={1920} fill="#060708" />
        {/* The doorway: dark wood, the stairwell black behind her. */}
        <rect x={200} y={300} width={680} height={1620} fill="#020203" />
        <rect x={170} y={280} width={40} height={1640} fill="#2a1c10" />
        <rect x={870} y={280} width={40} height={1640} fill="#2a1c10" />
        <rect x={170} y={260} width={740} height={44} fill="#2a1c10" />
        <Glow id="mdg" cx={540} cy={1500} r={760} opacity={0.42 * fl} />
        {/* Her saree and pallu. */}
        <path d="M 250 1920 Q 240 1300 320 1000 Q 380 640 540 610 Q 700 640 760 1000 Q 840 1300 830 1920 Z" fill="#4a3034" />
        <path d="M 320 1000 Q 380 640 540 610 Q 700 640 760 1000" stroke="#7a6034" strokeWidth={12} fill="none" opacity={0.5} />
        {/* Face, ash-pale, lit from below. */}
        <defs>
          <linearGradient id="mdface" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#b09a80" />
            <stop offset="100%" stopColor="#6a645c" />
          </linearGradient>
        </defs>
        <ellipse cx={540} cy={900} rx={150} ry={186} fill="url(#mdface)" />
        {/* Wet hair at the sides of the face, a drop. */}
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <path d={`M ${540 + sd * 120} 790 Q ${540 + sd * 160} 920 ${540 + sd * 140} 1080`} stroke="#0d0b0a" strokeWidth={22} fill="none" />
            <ellipse cx={540 + sd * 140} cy={1090 + ((t * 70 + (sd > 0 ? 30 : 0)) % 80)} rx={5} ry={8} fill="#cfe0f4" opacity={0.6} />
          </g>
        ))}
        {/* The pallu low over the forehead; under its edge a smear of ash. */}
        <path d="M 380 840 Q 400 690 540 680 Q 680 690 700 840 Q 620 760 540 760 Q 460 760 380 840 Z" fill="#4a3034" />
        <path d="M 380 840 Q 460 760 540 760 Q 620 760 700 840" stroke="#7a6034" strokeWidth={8} fill="none" opacity={0.5} />
        <path d="M 440 808 Q 540 786 640 808" stroke="#cfcac0" strokeWidth={18} strokeLinecap="round" fill="none" opacity={0.75} />
        {[-1, 1].map((sd) => (
          <g key={`e${sd}`}>
            <path d={`M ${540 + sd * 26} 872 Q ${540 + sd * 66} 850 ${540 + sd * 106} 872 Q ${540 + sd * 66} 892 ${540 + sd * 26} 872 Z`} fill="#d8d2c6" />
            <circle cx={540 + sd * 66} cy={872} r={15} fill="#140c08" />
            <circle cx={540 + sd * 62} cy={866} r={4} fill="#fff" opacity={0.6} />
          </g>
        ))}
        <path d="M 540 880 Q 530 940 526 960 Q 540 970 554 960" stroke="#5a4a3e" strokeWidth={5} fill="none" />
        <path d={`M 504 1010 Q 540 ${1008 + mo * 14} 576 1010`} stroke="#4a3430" strokeWidth={8} fill="none" strokeLinecap="round" />
        {mo > 0.2 && <ellipse cx={540} cy={1014} rx={22} ry={mo * 10} fill="#1a0c0a" />}
        {/* The kalash in her hands, wrapped in red cloth. */}
        <g transform="translate(540 1330)">
          <ellipse cx={0} cy={0} rx={170} ry={150} fill="#6a3a1e" />
          <path d="M -170 -10 Q -150 -150 0 -160 Q 150 -150 170 -10 Q 120 60 0 70 Q -120 60 -170 -10 Z" fill="#8a1218" />
          <path d="M -170 -10 Q -120 60 0 70 Q 120 60 170 -10" stroke="#b08a3a" strokeWidth={10} fill="none" />
          <rect x={-60} y={-210} width={120} height={60} rx={10} fill="#5a3218" />
          <path d="M -70 -170 Q 0 -150 70 -170" stroke="#d8c890" strokeWidth={6} fill="none" />
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <ellipse cx={sd * 162} cy={20} rx={40} ry={52} fill="#9a7a62" />
              {[0, 1, 2, 3].map((k) => <rect key={k} x={sd > 0 ? 108 : -134} y={-30 + k * 26} width={26} height={20} rx={10} fill="#a8866c" />)}
            </g>
          ))}
        </g>
        <Breath t={t} x={540} y={1010} s={0.9} every={3.4} seed={0.7} />
        {/* The lantern (his, held low): its flame shaking. */}
        <Lantern x={300} y={1820} s={0.8} t={t} id="mdlt" lit={fl * (1 - out)} glow={1 - out} />
        <rect width={1080} height={1920} fill="#000" opacity={0.12 + out * 0.88} />
        {/* In the dark, only her eyes. */}
        {out > 0.3 && [-1, 1].map((sd) => (
          <g key={`o${sd}`} opacity={clamp01((out - 0.3) * 2) * 0.9}>
            <ellipse cx={540 + sd * 66} cy={872} rx={32} ry={12} fill="#cfc8bc" />
            <circle cx={540 + sd * 66} cy={872} r={11} fill="#0a0604" />
            <circle cx={540 + sd * 62} cy={868} r={3} fill="#ffffff" />
          </g>
        ))}
      </Zoom>
    </g>
  );
};
