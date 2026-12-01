// Story 6 (चौथा कंधा) Part 3 v2 shots (story6/scriptStory/part03-script.md). New looks only; the Part 3 v1 shots in
// ck-p3.tsx are reused or wrapped here and never edited (Part 5 imports GhatNight, KafanCheek, FourthShoulder and
// MandirMod from there).
//   FeetDoor        frame 0 / the drag: lying on the floor, his own pale feet toward the door, a warm line of light
//                   under it; crack opens the door a crack, three white faces stacked in the gap (as in Part 4's
//                   footage); slide drags the feet toward it.
//   PhoneAala       the phone propped in the wall niche, recording (a red dot), lens to the room (Part 4's footage).
//   AalaNeend       the room at night from across: Manu under the niche, sliding down along the wall into sleep, his
//                   feet to the door on the right wall; Maa and Chutki's cot, Papa's cot dark in the far corner.
//   MaaKarvat       low, from the floor: Maa's cot, the quilt, her head under the pallu; she lifts it a little toward
//                   the door (eyes shut), then turns over.
//   ArthiPOV2       the bier POV with: a second face's swell under the shroud at the right edge (👁️), Amma's window
//                   passing overhead (the 3/4 stretch), the bearers' hooded heads lit one by one as he counts, the
//                   fourth corner (empty, then carried), the dip, the chant thinning (darker).
//   KafanCheekCrop  Part 3's crop of KafanCheek: the shroud clings over the mouth, so the moustache never shows.
//   FourthShoulderShade  FourthShoulder with the top of his head kept in shadow (the shaved scalp only shows at the bend).
//   PyreKothri      the pyre sit-up, the corpse rising toward the munshi's lit kiosk up on the left (not at camera).
//   PapaEyesDawn    PapaEyes in cold pre-dawn blue instead of evening light.
//   TirchaZameen    after the fall: the ground at a tilt, half the lens under the shroud, then upright: Part 4's
//                   RecapBend (the lane, the shrine's sindoor glow, the boy running into the fog).
import React from 'react';
import { noise2D } from '@remotion/noise';
import { FogBank, Lantern } from './ut';
import { Zoom } from './ut-p1';
import { Glow } from './ut-p4';
import { BanarasDoor } from './ck-t';
import { Breath } from './ck-p1';
import { ArthiPOV, FourthShoulder, KafanCheek, LeanHood, ManuHead, PapaEyes, PyreSit } from './ck-p3';
import { RecapBend } from './ck-p4';

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (p: number) => { const q = clamp01(p); return q * q * (3 - 2 * q); };

// A bearer's hooded head (the gamchha over the face, two hollows), centred at the origin, ~240 wide.
const Hood: React.FC<{ fill?: string; hollow?: string }> = ({ fill = '#d8d2c2', hollow = '#05060a' }) => (
  <g>
    <path d="M -120 120 C -112 60 -96 30 -82 2 C -88 -84 -46 -118 0 -118 C 46 -118 88 -84 82 2 C 96 30 112 60 120 120 Q 60 104 0 108 Q -60 104 -120 120 Z" fill={fill} />
    <path d="M -54 -40 Q -34 -48 -8 -34 Q -12 -6 -32 -2 Q -52 -6 -54 -40 Z" fill={hollow} />
    <path d="M 50 -36 Q 32 -44 10 -30 Q 12 -4 30 -2 Q 48 -8 50 -36 Z" fill={hollow} />
    <path d="M -22 40 Q 0 28 24 42 Q 0 54 -22 40 Z" fill={hollow} opacity={0.8} />
  </g>
);

// ---------- Frame 0 / the drag ----------

// The door after the 0.82 zoom: leaves from x 343 to 737, top 650, bottom (threshold) 1468.
const THRESH = 1468;
export const FeetDoor: React.FC<{ t: number; crack?: number; faces?: number; slide?: number; jolt?: number }> = ({ t, crack = 0, faces = 0, slide = 0, jolt = 0 }) => {
  const fl = 0.88 + 0.12 * noise2D('fdl', t * 3, 0);
  const fy = lerp(1650, 1330, ease(slide)) + jolt * -60 + Math.sin(t * 3) * 3 * (slide > 0 && slide < 1 ? 1 : 0);
  const gap = 46 * ease(crack);
  return (
    <g>
      <rect width={1080} height={1920} fill="#06070b" />
      <Zoom z={0.82} cx={540} cy={1060}><BanarasDoor t={t} under={0.9} crack={0.15 + crack * 0.3} dark={0.3} /></Zoom>
      <rect width={1080} height={1920} fill="#000" opacity={0.18} />
      {/* The door a crack open: fog-light in the gap, and three white faces stacked in it, quite still. */}
      {crack > 0 && (
        <g>
          <defs><clipPath id="fdgap"><rect x={540 - gap / 2} y={650} width={gap} height={THRESH - 650} /></clipPath></defs>
          <rect x={540 - gap / 2} y={650} width={gap} height={THRESH - 650} fill="#4a5568" opacity={0.85} />
          <g clipPath="url(#fdgap)" opacity={faces}>
            {[0, 1, 2].map((k) => <g key={k} transform={`translate(${540 + (k - 1) * 3} ${860 + k * 190}) scale(0.34)`}><Hood fill="#cfc9bb" hollow="#05060a" /></g>)}
          </g>
          <Glow id="fdgl" cx={540} cy={1060} r={260} opacity={0.12 * ease(crack)} color="#9fb4d6" />
        </g>
      )}
      {/* The warm line of light under the door, spilling onto the floor toward him. */}
      <rect x={343} y={THRESH - 6} width={394} height={12} fill="#ffcf7a" opacity={0.85 * fl} />
      <Glow id="fdfl" cx={540} cy={THRESH + 60} r={420} opacity={0.32 * fl} color="#ffb347" />
      {/* Floor boards running away to the door. */}
      <polygon points={`0,1920 1080,1920 760,${THRESH} 320,${THRESH}`} fill="#100d0a" opacity={0.92} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${i * 135} 1920 L ${lerp(320, 760, i / 8)} ${THRESH}`} stroke="#060504" strokeWidth={4} />)}
      <Glow id="fdfl2" cx={540} cy={THRESH + 40} r={300} opacity={0.22 * fl} color="#ffb347" />
      {/* Drag marks on the floor behind the heels. */}
      {[-1, 1].map((sd) => <path key={`d${sd}`} d={`M ${540 + sd * 52} 1760 L ${540 + sd * 52} ${fy + 10}`} stroke="#2a2420" strokeWidth={10} opacity={0.6 * clamp01(slide * 2)} />)}
      {/* His legs from the bottom of frame to the bare feet: pale, lit by the light under the door. */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${540 + sd * 80 - 100} 1920 L ${540 + sd * 80 + 100} 1920 L ${540 + sd * 52 + 38} ${fy} L ${540 + sd * 52 - 38} ${fy} Z`} fill="#1a1e28" />
          <ellipse cx={540 + sd * 52} cy={fy - 34} rx={34} ry={52} fill="#a88a74" />
          <ellipse cx={540 + sd * 52} cy={fy - 52} rx={26} ry={30} fill="#c4a690" opacity={0.7} />
          <path d={`M ${540 + sd * 52 - 30} ${fy - 58} Q ${540 + sd * 52} ${fy - 96} ${540 + sd * 52 + 30} ${fy - 58}`} stroke="#ffcf7a" strokeWidth={5} fill="none" opacity={0.75} />
          {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={540 + sd * 52 + (k - 2) * 12} cy={fy - 84 + Math.abs(k - 2) * 4} rx={6} ry={7} fill="#b8987f" />)}
        </g>
      ))}
      {/* The chest at the bottom edge, his breath (alive). */}
      <path d="M 120 1920 Q 300 1770 540 1750 Q 780 1770 960 1920 Z" fill="#11151d" />
      <Breath t={t} x={540} y={1790} s={1.1} every={2.4} seed={0.4} />
    </g>
  );
};

// ---------- The night before: the niche, the phone, sleep ----------

export const PhoneAala: React.FC<{ t: number; place: number }> = ({ t, place }) => {
  const h = 1 - ease(place);
  const rec = Math.floor(t * 1.4) % 2 === 0 ? 1 : 0.25;
  return (
    <Zoom z={1.05} cx={540} cy={960}>
      <rect width={1080} height={1920} fill="#0d0d10" />
      {/* Plaster wall, the arched niche cut into it. */}
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${(i * 131) % 1080} ${(i * 263) % 1920} q 30 120 -10 260`} stroke="#18171b" strokeWidth={18} fill="none" opacity={0.5} />)}
      <path d="M 250 1400 L 250 760 Q 540 520 830 760 L 830 1400 Z" fill="#050506" />
      <path d="M 250 1400 L 830 1400 L 860 1440 L 220 1440 Z" fill="#1c1a1a" />
      <Lantern x={900} y={1640} s={0.55} t={t} id="pal" lit={0.4} glow={0.45} />
      {/* The phone, upright against the back of the niche, lens out. */}
      <rect x={430} y={900} width={220} height={440} rx={26} fill="#0b0c10" stroke="#2a2d36" strokeWidth={6} />
      <circle cx={490} cy={960} r={22} fill="#141824" stroke="#3a4050" strokeWidth={4} />
      <circle cx={490} cy={960} r={9} fill="#2a3a5a" />
      <circle cx={600} cy={958} r={12} fill="#ff2020" opacity={rec} />
      <Glow id="palr" cx={600} cy={958} r={60} opacity={0.25 * rec} color="#ff2020" />
      {/* His hand drawing back from it. */}
      {h > 0.02 && <path d={`M ${lerp(700, 1120, 1 - h)} ${1200} q -60 -40 -90 10 q 40 50 90 40 Z`} fill="#6a4a3a" opacity={h} />}
      <rect width={1080} height={1920} fill="#000" opacity={0.2} />
    </Zoom>
  );
};

// Wide, from across the room at night (the layout of Part 4's footage, seen the other way): the niche high on the
// left wall with the red dot; Manu sitting under it, back to the wall; slump 0..1 slides him down to lie along the
// wall, head under the niche, feet toward the door in the right wall (a warm line under it). droop closes his eyes.
export const AalaNeend: React.FC<{ t: number; slump: number; droop: number; z?: number }> = ({ t, slump, droop, z = 1 }) => {
  const q = ease(slump);
  const rec = Math.floor(t * 1.4) % 2 === 0 ? 1 : 0.25;
  const hip: [number, number] = [600, 1560];
  const ang = lerp(-90, -176, q); // torso direction from the hip: up → along the floor to the left
  const ca = Math.cos((ang * Math.PI) / 180), sa = Math.sin((ang * Math.PI) / 180);
  const sx = hip[0] + ca * 230, sy = hip[1] + sa * 230; // shoulders
  const hx = hip[0] + ca * 330, hy = hip[1] + sa * 330; // head
  return (
    <Zoom z={z} cx={520} cy={1300}>
      <rect width={1080} height={1920} fill="#08090d" />
      {/* Back wall, floor. */}
      <rect width={1080} height={1600} fill="#0c0d12" />
      <rect y={1600} width={1080} height={320} fill="#0a0908" />
      {/* The niche with the phone and its red dot. */}
      <path d="M 300 860 L 300 700 Q 400 610 500 700 L 500 860 Z" fill="#040405" />
      <rect x={378} y={720} width={44} height={86} rx={8} fill="#0b0c10" stroke="#2a2d36" strokeWidth={3} />
      <circle cx={408} cy={734} r={5} fill="#ff2020" opacity={rec} />
      <Glow id="anr" cx={408} cy={734} r={40} opacity={0.2 * rec} color="#ff2020" />
      {/* Far: Maa and Chutki's cot, one quilt, two dark heads; Papa's cot in the darker right corner. */}
      <g opacity={0.5}>
        <path d="M 520 1190 L 820 1180 L 830 1260 L 520 1270 Z" fill="#14121a" />
        <path d="M 540 1200 Q 640 1150 760 1170 Q 820 1180 820 1220 Q 700 1250 540 1250 Z" fill="#2a2434" />
        <ellipse cx={560} cy={1205} rx={22} ry={18} fill="#0a0a0e" />
        <ellipse cx={612} cy={1200} rx={18} ry={15} fill="#0a0a0e" />
      </g>
      <g opacity={0.3}>
        <path d="M 860 1060 L 1040 1050 L 1046 1120 L 866 1130 Z" fill="#0e0d12" />
      </g>
      {/* The door in the right wall, the warm line of light under it. */}
      <rect x={930} y={820} width={150} height={760} fill="#1a2630" />
      <rect x={930} y={1574} width={150} height={10} fill="#ffcf7a" opacity={0.75} />
      <Glow id="anu" cx={1000} cy={1600} r={260} opacity={0.25} color="#ffb347" />
      <Lantern x={180} y={1680} s={0.5} t={t} id="anl" lit={0.35} glow={0.4} />
      {/* Manu: legs out to the right, toward the door; the torso goes down along the wall as he falls asleep. */}
      <path d={`M ${hip[0]} ${hip[1] - 26} L 880 1566 L 884 1598 L ${hip[0]} ${hip[1] + 34} Z`} fill="#161b26" />
      <ellipse cx={892} cy={1584} rx={24} ry={15} fill="#a88a74" />
      <path d={`M ${hip[0]} ${hip[1]} L ${sx} ${sy}`} stroke="#1a202c" strokeWidth={130} strokeLinecap="round" />
      <path d={`M ${hip[0]} ${hip[1]} L ${sx} ${sy}`} stroke="#222936" strokeWidth={40} strokeLinecap="round" opacity={0.6} />
      <g transform={`rotate(${ang + 90} ${hx} ${hy})`}>
        <ManuHead cx={hx} cy={hy} s={0.4} t={t} id="anm" eyes={droop > 0.6 ? 'closed' : 'open'} dark={0.5} />
      </g>
      <Breath t={t} x={hx + 40} y={hy - 20} s={0.5} every={3.2} seed={0.9} />
      <rect width={1080} height={1920} fill="#1a2840" opacity={0.18} />
    </Zoom>
  );
};

// Close on the door's chain-latch, hanging loose, swinging a little; the leaves a crack apart with fog-light in the
// gap. Nobody's hand (who opened it stays unseen: Part 4's footage shows it).
export const KundiKhuli: React.FC<{ t: number }> = ({ t }) => (
  <Zoom z={2.3} cx={560} cy={680}>
    <BanarasDoor t={t} under={0.5} crack={0.9} dark={0.3} />
    <g transform={`rotate(${Math.sin(t * 2.2) * 7} 600 700)`}>
      <circle cx={600} cy={836} r={16} stroke="#5a5a5a" strokeWidth={7} fill="none" />
    </g>
    <rect width={1080} height={1920} fill="#000" opacity={0.18} />
  </Zoom>
);

// ---------- Maa, half awake ----------

export const MaaKarvat: React.FC<{ t: number; lift: number; turn: number }> = ({ t, lift, turn }) => {
  const l = ease(lift) * (1 - ease(turn)), r = ease(turn);
  return (
    <Zoom z={1.08} cx={540} cy={1000}>
      <rect width={1080} height={1920} fill="#07080c" />
      {/* Cold fog-light from the door's crack, off to the right. */}
      <Glow id="mkd" cx={1120} cy={900} r={800} opacity={0.18} color="#7f8ea6" />
      {/* The cot's frame and rope weave. */}
      <rect x={-40} y={1180} width={1160} height={34} fill="#2a1e14" />
      {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M ${i * 52 - 20} 1214 l 30 60`} stroke="#3a2a1a" strokeWidth={6} />)}
      {/* The quilt mound. */}
      <path d={`M -40 1190 Q 200 ${980 - r * 30} 520 ${1000 - r * 20} Q 860 1020 1120 1110 L 1120 1200 L -40 1200 Z`} fill="#2a2434" />
      <path d="M 120 1100 Q 400 1040 700 1060" stroke="#1e1a28" strokeWidth={14} fill="none" opacity={0.7} />
      {/* Her head on the pillow under the pallu; lifting a little toward the door, then turning away. */}
      <g transform={`translate(260 ${1040 - l * 40}) rotate(${l * 10 - r * 25})`}>
        <ellipse cx={0} cy={0} rx={96} ry={104} fill="#3e3446" />
        <path d="M -100 30 Q -110 -110 0 -118 Q 110 -110 104 30 Q 60 -40 0 -44 Q -60 -40 -100 30 Z" fill="#4a3e56" />
        <g opacity={1 - r}>
          <path d="M 28 -10 Q 56 -2 80 -14" stroke="#120a0e" strokeWidth={5} fill="none" />
          <path d="M 70 20 Q 96 34 88 54" stroke="#5a4a50" strokeWidth={4} fill="none" />
        </g>
      </g>
      <Glow id="mkrim" cx={360} cy={1000} r={260} opacity={0.08} color="#9fb4d6" />
      <Breath t={t} x={360} y={1010} s={0.6} every={3.0} seed={2.2} />
      {/* The floor in front, close (we are lying on it). */}
      <path d="M -40 1920 L -40 1500 Q 540 1440 1120 1520 L 1120 1920 Z" fill="#0c0a08" />
      <rect width={1080} height={1920} fill="#000" opacity={0.22} />
    </Zoom>
  );
};

// ---------- On the bier ----------

// Corners (screen) where the bearers' hooded heads show from the bier, and which way their bodies run off frame.
const CORNERS: Array<{ x: number; y: number; rot: number }> = [
  { x: 170, y: 250, rot: 150 }, { x: 910, y: 250, rot: 210 }, { x: 170, y: 1690, rot: 20 }, { x: 910, y: 1690, rot: -20 },
];

export const ArthiPOV2: React.FC<{
  t: number; p: number; other?: number; amma?: number; heads?: [number, number, number]; four?: number; fourGlow?: number; dip?: number; thin?: number;
}> = ({ t, p, other = 0, amma = -1, heads = [0, 0, 0], four = 0, fourGlow = 0, dip = 0, thin = 0 }) => {
  const d = Math.sin(clamp01(dip) * Math.PI) * (dip < 1 ? 1 : 0);
  const ay = lerp(-520, 2300, ease(clamp01(amma)));
  return (
    <g transform={`rotate(${-d * 4} 540 960) translate(0 ${d * -30})`}>
      <ArthiPOV t={t} p={p} />
      {/* 👁️ A second face's swell under the shroud at the right edge: brow, nose, all grey and cold. */}
      {other > 0 && (
        <g opacity={other * 0.55}>
          <path d="M 1120 760 Q 1010 780 990 860 Q 960 900 978 940 Q 952 980 990 1020 Q 1000 1080 1120 1120 Z" fill="#6a6e78" />
          <path d="M 1120 800 Q 1040 820 1012 870" stroke="#d8c890" strokeWidth={6} fill="none" opacity={0.5} />
        </g>
      )}
      {/* Amma's window passes overhead, upside down: the chalk-tallied frame, her lamp, her dark shape leaning. */}
      {amma >= 0 && amma <= 1 && (
        <g transform={`translate(860 ${ay}) rotate(180)`}>
          <rect x={-170} y={-200} width={340} height={400} fill="#2a1a10" />
          <rect x={-130} y={-160} width={260} height={320} fill="#1a0e08" />
          <Glow id="a2w" cx={0} cy={0} r={300} opacity={0.4} color="#ffb05a" />
          <g stroke="#e8e4d8" strokeWidth={4} opacity={0.7}>
            {Array.from({ length: 9 }).map((_, r) => <path key={r} d={`M -160 ${-190 + r * 44} v 26 M -152 ${-190 + r * 44} v 26 M -144 ${-190 + r * 44} v 26 M 140 ${-190 + r * 44} v 26 M 148 ${-190 + r * 44} v 26`} />)}
          </g>
          <path d="M -70 160 Q -80 30 0 10 Q 80 30 70 160 Z" fill="#050406" />
          <ellipse cx={0} cy={-10} rx={52} ry={60} fill="#050406" />
          <path d="M -60 -30 Q 0 -90 60 -30 Q 70 20 40 40 L -40 40 Q -70 20 -60 -30 Z" fill="#2a2228" opacity={0.8} />
        </g>
      )}
      {/* The bearers' hooded heads at the corners, lit one by one as he counts. */}
      {heads.map((h, i) => (h > 0 ? (
        <g key={i} opacity={0.35 + 0.65 * h}>
          <LeanHood x={CORNERS[i].x} y={CORNERS[i].y} rot={CORNERS[i].rot} s={0.9} id={`a2h${i}`} light={0.25 + 0.5 * h} />
        </g>
      ) : null))}
      {/* The fourth corner: empty (a faint red glow) … then carried: a white sleeve under the pole. */}
      {fourGlow > 0 && four < 0.5 && <Glow id="a2f" cx={CORNERS[3].x} cy={CORNERS[3].y} r={180} opacity={0.22 * fourGlow * (0.7 + 0.3 * Math.sin(t * 6))} color="#ff2020" />}
      {four > 0 && (
        <g opacity={four}>
          <polygon points="1120,1520 1120,1580 820,1760 800,1720" fill="#3a2a18" />
          <path d="M 1120 1700 Q 960 1660 900 1760 Q 880 1880 920 1960 L 1120 1960 Z" fill="#bfb8a6" />
          <path d="M 900 1760 Q 960 1700 1120 1730" stroke="#8a8474" strokeWidth={8} fill="none" />
        </g>
      )}
      <rect x={-200} y={-200} width={1480} height={2320} fill="#000" opacity={0.35 * clamp01(thin)} />
    </g>
  );
};

// Part 3's crop of the cold cheek: the shroud clings over the mouth and chin, so only the shut eye, the nose and the
// chandan show (the moustache stays out of sight; Part 5 shows the whole face). A touch darker for the luma limit.
export const KafanCheekCrop: React.FC<{ t: number; z: number }> = ({ t, z }) => (
  <g>
    <KafanCheek t={t} z={z} />
    <path d="M -40 1010 Q 220 950 440 900 Q 560 878 680 886 Q 790 896 880 955 Q 1000 1030 1120 990 L 1120 1960 L -40 1960 Z" fill="#aca698" />
    <path d="M 440 900 Q 560 878 680 886 Q 790 896 880 955" stroke="#8a8476" strokeWidth={10} fill="none" />
    {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${300 + k * 160} ${960 + k * 6} Q ${360 + k * 160} ${1200 + k * 30} ${330 + k * 150} ${1500}`} stroke="#948e80" strokeWidth={9} fill="none" opacity={0.6} />)}
    <rect width={1080} height={1920} fill="#05060a" opacity={0.42} />
  </g>
);

// FourthShoulder with the top of the boy's head in shadow until the bend.
export const FourthShoulderShade: React.FC<{ t: number; reveal: number; z?: number }> = ({ t, reveal, z = 1 }) => (
  <g>
    <FourthShoulder t={t} reveal={reveal} z={z} />
    <defs>
      <radialGradient id="fsshade" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#030306" stopOpacity={0.97} />
        <stop offset="70%" stopColor="#030306" stopOpacity={0.85} />
        <stop offset="100%" stopColor="#030306" stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={600 + 60 * z} cy={892} rx={230} ry={120} fill="url(#fsshade)" />
  </g>
);

// The pyre sit-up, with the munshi's kiosk up on the left of the ghat: a small lit doorway and a lantern. The body
// rises in profile toward it (never at the camera). look 0..1 then pushes toward the kiosk.
export const PyreKothri: React.FC<{ t: number; sit: number; push: number; look: number }> = ({ t, sit, push, look }) => (
  <Zoom z={1 + ease(look) * 0.6} cx={lerp(540, 140, ease(look))} cy={lerp(960, 560, ease(look))}>
    <PyreSit t={t} sit={sit} push={push} />
    <rect width={1080} height={1920} fill="#050304" opacity={0.3} />
    {/* Far off, up the ghat steps on the left: the munshi's small kiosk, its doorway lit. */}
    <g>
      <path d="M 30 640 L 30 520 L 75 486 L 185 486 L 225 520 L 225 640 Z" fill="#0a0706" />
      <rect x={96} y={546} width={60} height={94} fill="#2a160a" />
      <rect x={104} y={554} width={44} height={86} fill="#ffb05a" opacity={0.5 + 0.08 * noise2D('pkl', t * 3, 0)} />
      <Glow id="pkg" cx={126} cy={590} r={160} opacity={0.32} color="#ffb05a" />
      <path d="M 116 590 L 136 590 L 133 636 L 119 636 Z" fill="#1a0e06" />
    </g>
  </Zoom>
);

// PapaEyes at pre-dawn: the same eyes, the warm evening light washed to cold blue-grey.
export const PapaEyesDawn: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <PapaEyes t={t} p={p} />
    <rect width={1080} height={1920} fill="#14243e" opacity={0.42} />
    <defs>
      <linearGradient id="pedw" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#9fb4d6" stopOpacity={0.14} />
        <stop offset="100%" stopColor="#000" stopOpacity={0.35} />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#pedw)" />
  </g>
);

// After the fall: the lane's stones and the bend at a tilt, half the lens under the shroud; straighten 0..1 rights
// the frame into Part 4's recap shot (the boy running up the lane past the shrine's glow into the fog). run 0..1.
export const TirchaZameen: React.FC<{ t: number; straighten: number; run: number }> = ({ t, straighten, run }) => {
  const s = ease(straighten);
  return (
    <g>
      <g transform={`rotate(${lerp(-24, 0, s)} 540 960) translate(540 960) scale(${lerp(1.25, 1, s)}) translate(-540 -960)`}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="#05060a" />
        <RecapBend t={t} p={run} />
      </g>
      {/* The shroud over half the lens, sliding off as the frame rights itself. */}
      <g transform={`translate(${lerp(0, -760, s)} 0)`} opacity={1 - s * 0.9}>
        <path d="M -40 -40 L 620 -40 Q 520 700 600 1300 Q 640 1700 560 1960 L -40 1960 Z" fill="#d6d0c2" opacity={0.85} />
        <defs>
          <pattern id="tzw" width={10} height={10} patternUnits="userSpaceOnUse">
            <path d="M 0 0 H 10 M 0 0 V 10" stroke="#ffffff" strokeWidth={1.2} opacity={0.3} />
          </pattern>
        </defs>
        <path d="M -40 -40 L 620 -40 Q 520 700 600 1300 Q 640 1700 560 1960 L -40 1960 Z" fill="url(#tzw)" />
        <rect x={-40} y={-40} width={700} height={2000} fill="#000" opacity={0.35} />
      </g>
      <FogBank t={t + 5} y={1700} id="tzf" opacity={0.2 * (1 - s)} spread={160} color="#3a4256" />
    </g>
  );
};
