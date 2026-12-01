// Story 5 (उतारा) Part 4 "बुआ" shots. Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { GirlFace, type Light } from './sr';
import { ALTA, AMBER, Ankit, Bua, ease, FogBank, Ghoonghat, GOLD, Guddi, Hand, Lantern, MehndiHand, mixHex } from './ut';
import { Zoom } from './ut-p1';

// Soft warm light falling off to nothing (a lantern, the chulha) — no hard edge.
export const Glow: React.FC<{ id: string; cx: number; cy: number; r: number; opacity: number; color?: string }> = ({ id, cx, cy, r, opacity, color = AMBER }) => (
  <g>
    <defs>
      <radialGradient id={`glw-${id}`}>
        <stop offset="0%" stopColor={color} stopOpacity={1} />
        <stop offset="50%" stopColor={color} stopOpacity={0.35} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={cx} cy={cy} r={r} fill={`url(#glw-${id})`} opacity={opacity} />
  </g>
);

// ---------- Her ----------

// Bua's face for under the ghoonghat (<Ghoonghat under>): her face and smile lines (no neck — only the face
// shows under the hem), grinning the too-wide grin.
export const BuaUnder: React.FC<{ t: number; id: string; light?: Light }> = ({ t, id, light = 'candle' }) => (
  <g>
    <GirlFace cx={0} cy={-6} s={0.97} t={t} id={id} light={light} body={false} smile={1} copy={0.55} blinkSeed={3.3} />
    <g transform="translate(0 -6) scale(0.97)">
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 30} 58 Q ${sd * 52} 86 ${sd * 48} 112`} stroke={light === 'dark' ? '#05070b' : '#5a2e1e'} strokeWidth={3} fill="none" opacity={0.45} />)}
    </g>
  </g>
);

// Her hand: dead-pale, faded henna, long dark nails, broken red bangles. Wrist at (x, y), fingers toward
// -y before rot (like <Hand>).
export const HerHand: React.FC<{ x: number; y: number; rot?: number; s?: number; light?: number; curl?: number }> = ({ x, y, rot = 0, s = 1, light = 0.6, curl = 0.1 }) => (
  <g>
    <Hand x={x} y={y} rot={rot} s={s} skin={mixHex('#1a1418', '#a8a0a0', light)} line="#2a1208" sleeve={mixHex('#140204', '#7c0a12', light)} spread={1.1} curl={curl} />
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[[-48, 112], [-16, 130], [16, 124], [46, 100]].map(([fx, len], i) => {
        const a = (fx / 48) * 9 * 1.1, l = len * (1 - curl * 0.55);
        return <path key={i} transform={`rotate(${a} ${fx} -140)`} d={`M ${fx - 12} ${-140 - l + 6} L ${fx} ${-140 - l - 46} L ${fx + 12} ${-140 - l + 6} Z`} fill="#140a0a" />;
      })}
      {[0, 1, 2].map((k) => <path key={`c${k}`} d={`M -74 ${-2 + k * 18} L ${-20 + k * 14} ${-2 + k * 18} M ${6 + k * 14} ${-2 + k * 18} L 74 ${-2 + k * 18}`} stroke={k === 1 ? '#e8dcc4' : '#8a0e14'} strokeWidth={11} strokeLinecap="round" />)}
      <g stroke="#4a1a0a" strokeWidth={4} fill="none" opacity={0.5}><circle cx={0} cy={-80} r={26} /><circle cx={0} cy={-80} r={12} /></g>
    </g>
  </g>
);

// ---------- Feet ----------

// The sole of a foot (heel down, toes up, big toe on the left), as a polyline so alta can be painted
// round its edge point by point. ~200 wide, ~520 tall at s = 1, origin = middle of the sole.
const SOLE = Array.from({ length: 56 }, (_, i) => {
  const a = (i / 56) * Math.PI * 2, y = -Math.cos(a) * 225 - 15, k = (y + 240) / 450;
  const outer = 98 - 18 * k, inner = outer - 42 * Math.exp(-(((k - 0.62) / 0.16) ** 2));
  return [Math.sin(a) * (Math.sin(a) < 0 ? inner : outer), y] as const;
});
const SOLE_LEN = SOLE.map(([x, y], i) => { const [x2, y2] = SOLE[(i + 1) % SOLE.length]; return Math.hypot(x2 - x, y2 - y); });
const SOLE_TOTAL = SOLE_LEN.reduce((a, b) => a + b, 0);
const SOLE_D = `M ${SOLE.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L ')} Z`;
const TOES = [[-58, -264, 25], [-16, -282, 20], [20, -278, 17], [52, -264, 15], [78, -242, 13]] as const;
// Where the alta brush is when `paint` (0..1) of the edge is done, in sole coordinates.
export const solePoint = (paint: number) => {
  let d = Math.max(0, Math.min(1, paint)) * SOLE_TOTAL;
  for (let i = 0; i < SOLE.length; i++) {
    if (d <= SOLE_LEN[i]) { const [x, y] = SOLE[i], [x2, y2] = SOLE[(i + 1) % SOLE.length], f = d / SOLE_LEN[i]; return [x + (x2 - x) * f, y + (y2 - y) * f] as const; }
    d -= SOLE_LEN[i];
  }
  return SOLE[0];
};

// One foot, sole to camera. alta 0..1 = how much of its edge is painted (the toes get their dots last).
export const Sole: React.FC<{ x: number; y: number; s?: number; rot?: number; flip?: boolean; alta: number; skin?: string; altaColor?: string }> = ({
  x, y, s = 1, rot = 0, flip = false, alta, skin = '#9a7060', altaColor = ALTA,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    {TOES.map(([tx, ty, r], i) => <circle key={i} cx={tx} cy={ty} r={r} fill={skin} />)}
    <path d={SOLE_D} fill={skin} />
    <path d="M -40 -150 Q 0 -120 50 -160 M -30 120 Q 10 140 50 110" stroke="#000" strokeOpacity={0.15} strokeWidth={5} fill="none" />
    {alta > 0 && <path d={SOLE_D} fill="none" stroke={altaColor} strokeWidth={24} strokeLinejoin="round" strokeDasharray={`${alta * SOLE_TOTAL} ${SOLE_TOTAL}`} />}
    {alta > 0.85 && TOES.map(([tx, ty, r], i) => <circle key={`a${i}`} cx={tx} cy={ty - r * 0.25} r={r * 0.62} fill={altaColor} opacity={Math.min(1, (alta - 0.85) / 0.15)} />)}
    {alta >= 1 && <circle cx={4} cy={-40} r={34} fill={altaColor} opacity={0.9} />}
  </g>
);

// ---------- Recap / hook ----------

// A framed family photo on the wall in lantern light: Bua in the middle, Guddi and Ankit in front of
// her, all smiling. p pushes in on Bua; crack 0..1 runs a crack through the glass, across her face.
export const FamilyPhoto: React.FC<{ t: number; p: number; crack: number }> = ({ t, p, crack }) => {
  const fl = 0.85 + 0.15 * noise2D('fpf', t * 7, 0);
  return (
    <Zoom z={1 + ease(p) * 0.6} cx={540} cy={820}>
      <rect width={1080} height={1920} fill="#1a120c" />
      {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={(i * 263) % 1080} cy={(i * 419) % 1920} rx={90} ry={50} fill="#21170f" />)}
      <ellipse cx={260} cy={1560} rx={950} ry={950} fill={AMBER} opacity={0.15 * fl} />
      <defs>
        <clipPath id="fpIn"><rect x={250} y={520} width={580} height={760} /></clipPath>
        <linearGradient id="fpGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity={0} />
          <stop offset="44%" stopColor="#fff" stopOpacity={0.13} />
          <stop offset="54%" stopColor="#fff" stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d="M 540 330 L 300 488 M 540 330 L 780 488" stroke="#2a1a10" strokeWidth={5} />
      <circle cx={540} cy={330} r={9} fill="#5a4a3a" />
      <rect x={206} y={476} width={668} height={848} fill="#2a180c" />
      <rect x={226} y={496} width={628} height={808} fill="#6a4422" />
      <rect x={240} y={510} width={600} height={780} fill="none" stroke={GOLD} strokeWidth={4} opacity={0.5} />
      <g clipPath="url(#fpIn)">
        <rect x={250} y={520} width={580} height={760} fill="#a8906e" />
        <ellipse cx={540} cy={760} rx={280} ry={220} fill="#d0bc98" opacity={0.6} />
        <Bua cx={540} cy={800} s={0.5} t={1.5} id="fpb" light="day" smile={0.75} />
        <Guddi cx={395} cy={1035} s={0.42} t={1.5} id="fpg" smile={0.9} cloth="#c8452a" dupatta="#e0602a" blinkSeed={9} />
        <Ankit cx={690} cy={1040} s={0.42} t={1.5} id="fpa" pal="warm" smile={0.7} />
        <rect x={250} y={520} width={580} height={760} fill="#704214" opacity={0.2} />
      </g>
      <rect x={250} y={520} width={580} height={760} fill="url(#fpGlass)" />
      {crack > 0 && (
        <g stroke="#e8e4dc" strokeWidth={3} fill="none" opacity={0.85}>
          <path pathLength={1} strokeDasharray={`${crack} 1`} d="M 262 600 L 330 650 L 390 640 L 450 720 L 520 740 L 560 790 L 610 800 L 660 880 L 720 900 L 818 1010" />
          <path pathLength={1} strokeDasharray={`${Math.max(0, crack * 1.6 - 0.6)} 1`} d="M 520 740 L 500 820 L 530 880 L 505 960" />
          <path pathLength={1} strokeDasharray={`${Math.max(0, crack * 1.6 - 0.6)} 1`} d="M 610 800 L 680 760 L 760 770" />
        </g>
      )}
      <rect width={1080} height={1920} fill="#000" opacity={0.2 * (1.2 - fl)} />
    </Zoom>
  );
};

// ---------- The kitchen ----------

// Night, the kitchen: Bua kneading dough by the mud chulha, firelight from below left, brass pots on the
// shelf. knead 0..1 = her hands working (0 = stopped dead). z/zx/zy push in (her face, her hands).
export const Kitchen: React.FC<{
  t: number; knead: number; talk?: number; cry?: number; tears?: number; look?: number; lookY?: number; z?: number; zx?: number; zy?: number;
}> = ({ t, knead, talk = 0, cry = 0, tears = 0, look = 0.2, lookY = 0.7, z = 1, zx = 600, zy = 830 }) => {
  const fl = 0.8 + 0.2 * noise2D('kif', t * 9, 0), k = Math.sin(t * 4.2) * knead;
  return (
    <Zoom z={z} cx={zx} cy={zy}>
      <rect width={1080} height={1920} fill="#1a110a" />
      <rect x={0} y={420} width={1080} height={24} fill="#2e1e12" />
      {[[150, 360, 62], [300, 372, 48], [820, 352, 72], [960, 374, 46]].map(([x, y, r], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.9} fill="#5a3e16" />
          <ellipse cx={x} cy={y - r * 0.8} rx={r * 0.55} ry={r * 0.18} fill="#3a2810" />
          <ellipse cx={x - r * 0.35} cy={y - r * 0.2} rx={r * 0.18} ry={r * 0.4} fill={GOLD} opacity={0.35 * fl} />
        </g>
      ))}
      <Glow id="kig" cx={160} cy={1560} r={1100} opacity={0.32 * fl} />
      <Bua cx={600} cy={830} s={1.15} t={t} id="kib" light="candle" talk={talk} cry={cry} tears={tears} look={look} lookY={lookY} tilt={-4} />
      <path d="M -60 1520 Q 170 1380 380 1520 L 380 1920 L -60 1920 Z" fill="#5a3a24" />
      <ellipse cx={170} cy={1540} rx={130} ry={46} fill="#140804" />
      {[[-50, 0.9], [-10, 1.2], [30, 1.0], [60, 0.8]].map(([dx, h], i) => {
        const f = 0.75 + 0.25 * noise2D(`kfl${i}`, t * 8, 0);
        return <path key={i} d={`M ${170 + dx - 22} 1540 C ${170 + dx - 20} ${1500 - 60 * h * f} ${170 + dx + 4} ${1480 - 80 * h * f} ${170 + dx + 6} ${1450 - 110 * h * f} C ${170 + dx + 10} ${1490 - 60 * h * f} ${170 + dx + 22} 1510 ${170 + dx + 22} 1540 Z`} fill={i % 2 ? '#ffcf6a' : '#ff8a2a'} />;
      })}
      <ellipse cx={640} cy={1660} rx={380} ry={96} fill="#7a5a1e" />
      <ellipse cx={640} cy={1648} rx={346} ry={80} fill="#c9a23a" />
      <ellipse cx={640} cy={1634 + k * 6} rx={210 - k * 12} ry={62 + k * 6} fill="#e8dcc4" />
      <ellipse cx={600} cy={1610 + k * 6} rx={60} ry={14} fill="#fff" opacity={0.3} />
      {[[530, 1790, 30, 1], [760, 1790, -30, -1]].map(([x, y, r, d], i) => (
        <g key={i}>
          <Hand x={x} y={y + k * 22 * d} rot={r} s={0.9} skin="#a8704e" line="#2a160e" sleeve="#5a1420" spread={0.8} curl={0.8} />
          <g transform={`translate(${x} ${y + k * 22 * d}) rotate(${r}) scale(0.9)`}>
            {[0, 1, 2, 3].map((b) => <rect key={b} x={-78} y={-4 + b * 13} width={156} height={9} rx={4} fill={b % 2 ? GOLD : '#c0141e'} />)}
          </g>
        </g>
      ))}
      <rect width={1080} height={1920} fill="#000" opacity={0.12} />
    </Zoom>
  );
};

// Ankit in the kitchen doorway, the chulha's firelight on him from the right.
export const KitchenAnkit: React.FC<{ t: number; talk: number }> = ({ t, talk }) => {
  const fl = 0.8 + 0.2 * noise2D('kaf', t * 9, 0);
  return (
    <g>
      <rect width={1080} height={1920} fill="#120a06" />
      <rect x={110} y={220} width={860} height={1700} fill="#05040a" />
      <rect x={110} y={220} width={860} height={1700} fill="none" stroke="#2e1e12" strokeWidth={56} />
      <Ankit cx={540} cy={990} s={1.25} t={t} id="kia" pal="warm" talk={talk} look={-0.45} shadow={0.12} />
      <rect x={115} y={1788} width={850} height={140} fill="#6a2a30" />
      <Glow id="kag" cx={1080} cy={1350} r={1000} opacity={0.3 * fl} />
    </g>
  );
};

// ---------- His room ----------

// The window, the moon on it: his room at night (shared).
const RoomWindow: React.FC = () => (
  <g>
    <rect x={660} y={260} width={300} height={380} fill="#121a2c" />
    <path d="M 810 260 V 640 M 660 450 H 960" stroke="#07060a" strokeWidth={14} />
  </g>
);

// Ankit sitting up on his charpai by the lantern.
export const AnkitNight: React.FC<{ t: number; talk: number; look?: number }> = ({ t, talk, look = 0 }) => {
  const fl = 0.85 + 0.15 * noise2D('anf', t * 7, 0);
  return (
    <g>
      <rect width={1080} height={1920} fill="#07060a" />
      <RoomWindow />
      <Ankit cx={500} cy={1000} s={1.3} t={t} id="ann" pal="warm" talk={talk} look={look} shadow={0.25} />
      <rect x={58} y={1828} width={884} height={100} fill="#6a2a30" />
      <Glow id="ang" cx={1000} cy={1760} r={800} opacity={0.3 * fl} />
    </g>
  );
};

// Guddi in his doorway in the lantern light, fresh henna on the hand that holds the door frame; the dark
// passage behind her. leave 0..1: she backs away into the passage; fear 0..1: she looks past him, at
// something behind him.
export const GuddiDoor: React.FC<{ t: number; talk: number; cry: number; leave?: number; fear?: number }> = ({ t, talk, cry, leave = 0, fear = 0 }) => {
  const l = ease(leave), fl = 0.85 + 0.15 * noise2D('gdf', t * 7, 0);
  return (
    <g>
      <rect width={1080} height={1920} fill="#100a08" />
      <rect x={180} y={240} width={720} height={1680} fill="#040306" />
      <rect x={420} y={520} width={240} height={420} fill="#0a0810" />
      <g transform={`translate(540 1000) scale(${1 - l * 0.35}) translate(-540 -1000) translate(${l * 30} ${-l * 40})`} opacity={1 - l * 0.45}>
        <Guddi cx={540} cy={900} s={1.15} t={t} id="gdg" light="candle" talk={talk} cry={cry} tears={cry > 0 ? 1 : 0.5} smile={0} look={-fear * 0.95} lookY={fear * -0.2} cloth="#c8452a" dupatta="#e0602a" blinkSeed={5} />
        <rect x={160} y={1650} width={760} height={900} fill="#c8452a" />
        {[[470, 1850, 18], [610, 1850, -18]].map(([x, y, r]) => <MehndiHand key={x} x={x} y={y} rot={r} s={0.62} light={0.8} sleeve="#c8452a" spread={0.6} curl={0.6} />)}
      </g>
      <rect x={180} y={240} width={720} height={1680} fill="none" stroke="#3a2414" strokeWidth={64} />
      <Glow id="gdl" cx={1080} cy={1500} r={950} opacity={0.26 * fl} />
      <rect width={1080} height={1920} fill="#000" opacity={0.1} />
    </g>
  );
};

// Her hennaed hands held out to him, palms up; his hands come in from both sides and close hers. p 0..1.
export const HandsClose: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const q = ease(p), tr = noise2D('hct', t * 12, 0) * 3;
  return (
    <g>
      <rect width={1080} height={1920} fill="#100a08" />
      <Glow id="hcg" cx={760} cy={1350} r={900} opacity={0.24} />
      <g transform={`translate(${tr} 0)`}>
        <MehndiHand x={420} y={1520} rot={-12} s={1.3} light={0.85} sleeve="#c8452a" spread={1.15 - q * 0.5} curl={q * 0.7} />
        <MehndiHand x={660} y={1520} rot={12} s={1.3} light={0.85} sleeve="#c8452a" spread={1.15 - q * 0.5} curl={q * 0.7} />
      </g>
      <Hand x={-160 + q * 470} y={1180 + q * 50} rot={72 - q * 8} s={1.25} skin="#b98463" sleeve="#6a2a30" spread={0.9} curl={0.15 + q * 0.35} />
      <Hand x={1240 - q * 470} y={1180 + q * 50} rot={-72 + q * 8} s={1.25} skin="#b98463" sleeve="#6a2a30" spread={0.9} curl={0.15 + q * 0.35} />
    </g>
  );
};

// ---------- The alta night ----------

// Red haze in the room: the scent of fresh henna, made visible.
const Haze: React.FC<{ t: number; amount: number; id: string; y?: number }> = ({ t, amount, id, y = 1100 }) => (
  <g>
    <FogBank t={t} y={y} id={`${id}a`} opacity={0.42 * amount} spread={300} color="#a8141c" speed={0.6} />
    <FogBank t={t + 9} y={y + 420} id={`${id}b`} opacity={0.3 * amount} spread={220} color="#8a1a10" speed={0.4} />
  </g>
);

// His room from the side: him on the charpai, the lantern turned low on the floor, red haze drifting in.
export const AltaRoom: React.FC<{ t: number; haze: number; p: number }> = ({ t, haze, p }) => (
  <Zoom z={1 + ease(p) * 0.18} cx={480} cy={1080}>
    <rect width={1080} height={1920} fill="#06050a" />
    <RoomWindow />
    <path d="M 660 640 L 960 640 L 780 1500 L 140 1500 Z" fill="#9fb4d6" opacity={0.04} />
    <rect x={60} y={1060} width={960} height={460} rx={24} fill="#2a1f16" />
    {Array.from({ length: 20 }).map((_, i) => <path key={i} d={`M ${80 + i * 48} 1080 L ${120 + i * 48} 1500`} stroke="#4a3a28" strokeWidth={3} opacity={0.5} />)}
    <ellipse cx={330} cy={1060} rx={220} ry={90} fill="#3a4258" />
    <g transform="translate(330 1010) rotate(-90)">
      <Ankit cx={0} cy={0} s={0.82} t={t} id="ara" pal="phone" eyes="wide" shadow={0.35} look={Math.sin(t * 2.3) * 0.6} />
    </g>
    <path d="M 400 1040 C 600 960 860 1000 1000 1060 L 1000 1520 L 400 1520 Z" fill="#1a2234" />
    <Lantern x={940} y={1720} s={0.6} t={t} id="arl" lit={0.45} glow={0.9} />
    <Haze t={t} amount={haze} id="arh" y={1150} />
    {Array.from({ length: 7 }).map((_, i) => {
      const y = ((t * (40 + i * 6) + i * 290) % 1700) + 100, x = 120 + ((i * 157) % 840) + Math.sin(t + i) * 20;
      return <ellipse key={i} cx={x} cy={y} rx={7} ry={4} fill="#e8901a" opacity={0.55 * haze} transform={`rotate(${t * 60 + i * 50} ${x} ${y})`} />;
    })}
  </Zoom>
);

// From above, close on his face on the pillow, lying dead still — only his eyes move. Red haze.
export const FrozenFace: React.FC<{ t: number; look: number }> = ({ t, look }) => (
  <g>
    <rect width={1080} height={1920} fill="#07060a" />
    <ellipse cx={540} cy={820} rx={540} ry={430} fill="#2e3446" />
    <ellipse cx={540} cy={820} rx={500} ry={390} fill="none" stroke="#3a4258" strokeWidth={14} opacity={0.6} />
    <Ankit cx={540} cy={880} s={1.4} t={t} id="ffa" pal="phone" eyes="wide" look={look} shadow={0.25} tilt={-5} />
    <path d="M -40 1560 C 200 1440 880 1440 1120 1560 L 1120 1920 L -40 1920 Z" fill="#1a2234" />
    <path d="M -40 1560 C 200 1440 880 1440 1120 1560" stroke="#2a3248" strokeWidth={10} fill="none" />
    {[[430, 690], [650, 700], [560, 660]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={6} ry={10} fill="#dbe8ff" opacity={0.55} />)}
    <Haze t={t} amount={1} id="ffh" y={900} />
    <Glow id="ffg" cx={1000} cy={1900} r={900} opacity={0.14} />
  </g>
);

// His view down the charpai: his chest under the sheet, his two bare feet at the far end — and sitting
// beyond them, bent over them, her. rise 0..1: her head comes up toward him. paint = alta on his feet.
export const AltaPOV: React.FC<{ t: number; rise: number; paint: number }> = ({ t, rise, paint }) => {
  const r = ease(rise), fl = 0.8 + 0.2 * noise2D('apf', t * 6, 0);
  return (
    <g>
      <rect width={1080} height={1920} fill="#05040a" />
      <Glow id="apl" cx={1000} cy={900} r={900} opacity={0.12 * fl} />
      <Haze t={t} amount={0.8} id="aph" y={600} />
      <g transform={`translate(540 ${560 + (1 - r) * 100}) rotate(${(1 - r) * 4})`}>
        <Ghoonghat cx={0} cy={0} s={0.72} t={t} id="apg" light={0.5} tilt={-6 + (1 - r) * 10} />
      </g>
      <path d="M 120 1920 C 160 1520 300 1200 420 1080 L 660 1080 C 780 1200 920 1520 960 1920 Z" fill="#232838" />
      <path d="M 540 1110 C 520 1360 500 1640 470 1920" stroke="#141826" strokeWidth={10} fill="none" />
      {[-1, 1].map((sd) => (
        <Sole key={sd} x={540 + sd * 74} y={1010} s={0.45} rot={sd * 6} flip={sd > 0} alta={sd < 0 ? Math.min(1, paint * 2) : Math.max(0, paint * 2 - 1)} skin={mixHex('#2a1e1e', '#8a6a5a', 0.6 * fl)} />
      ))}
      {rise < 0.3 && <HerHand x={800} y={900} rot={-118} s={0.45} light={0.5} curl={0.4} />}
    </g>
  );
};

// Close on his foot: her hand (old henna, long dark nails, broken bangles) painting alta round the edge
// of his sole with a thin stick. paint 0..1; the edge of her red odhni hangs at the top of frame.
export const AltaFeet: React.FC<{ t: number; paint: number }> = ({ t, paint }) => {
  const fx = 520, fy = 1120, fs = 1.8;
  const [px, py] = solePoint(paint), tipX = fx + px * fs, tipY = fy + py * fs;
  const wx = tipX + 300, wy = tipY - 430, rot = (Math.atan2(tipX - wx, -(tipY - wy)) * 180) / Math.PI;
  return (
    <g>
      <rect width={1080} height={1920} fill="#0a0608" />
      <Glow id="afg" cx={540} cy={1200} r={900} opacity={0.18} />
      <Sole x={fx} y={fy} s={fs} rot={6} alta={paint} skin="#94705e" />
      <path d="M 0 0 H 1080 V 260 C 900 330 640 300 420 340 C 240 370 100 330 0 360 Z" fill="#5a0a10" />
      <path d="M 0 360 C 100 330 240 370 420 340 C 640 300 900 330 1080 260" stroke={GOLD} strokeWidth={12} fill="none" strokeDasharray="40 10 14 22" opacity={0.7} />
      <path d={`M ${tipX} ${tipY} L ${tipX + 160} ${tipY - 210}`} stroke="#2a1a10" strokeWidth={7} />
      <ellipse cx={tipX} cy={tipY} rx={11} ry={15} fill={ALTA} transform={`rotate(-38 ${tipX} ${tipY})`} />
      <HerHand x={wx} y={wy} rot={rot} s={0.85} light={0.6} curl={0.55} />
    </g>
  );
};

// ⚡ Her, close: the veil lifting by itself — and under it, a mouth smiling Bua's smile. lift 0..1.15.
export const GhoonghatLift: React.FC<{ t: number; lift: number }> = ({ t, lift }) => (
  <g>
    <rect width={1080} height={1920} fill="#030203" />
    <Glow id="glg" cx={540} cy={1800} r={900} opacity={0.12} />
    <Ghoonghat cx={540 + noise2D('glx', t * 3, 0) * 6} cy={820} s={2.2} t={t} id="gl" light={0.7} tilt={4} lift={lift} under={<BuaUnder t={t} id="glu" />} />
  </g>
);

// ⚡ For a frame: Bua's own face, the same grin.
export const BuaGrin: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#0a0303" />
    <Bua cx={540 + noise2D('bgx', t * 25, 0) * 10} cy={860} s={1.9} t={t} id="bg" light="candle" smile={1} copy={0.55} />
    <rect width={1080} height={1920} fill="#5a0006" opacity={0.22} />
  </g>
);

// ---------- Morning ----------

// Morning light at the foot of his charpai: his two bare soles, alta painted round them like a groom's.
export const MorningFeet: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1 + ease(p) * 0.12} cx={540} cy={1000}>
    <rect width={1080} height={1920} fill="#cdb48c" />
    <path d="M 700 0 L 1080 0 L 1080 900 L 300 1920 L 0 1920 Z" fill="#fff4d8" opacity={0.18} />
    <rect x={0} y={1460} width={1080} height={460} fill="#6a4a2e" />
    {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M ${i * 52} 1460 L ${i * 52 + 70} 1920`} stroke="#4a3220" strokeWidth={5} opacity={0.5} />)}
    <path d="M -40 1500 C 200 1300 880 1300 1120 1500 L 1120 1920 L -40 1920 Z" fill="#b8c2cc" />
    {[-1, 1].map((sd) => <Sole key={sd} x={540 + sd * 190} y={1000} s={1.25} rot={sd * 7} flip={sd > 0} alta={1} skin="#b98463" />)}
  </Zoom>
);

// His wrist: the chunri's mark. mark 0..1 = how deep (a dark red welt with the chunri's gold-dot pattern
// pressed into it … fading to nothing). p pushes in.
export const WristLine: React.FC<{ t: number; mark: number; p: number }> = ({ t, mark, p }) => (
  <Zoom z={1.15 + ease(p) * 0.2} cx={520} cy={1180}>
    <defs><filter id="wlBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter></defs>
    <rect width={1080} height={1920} fill="#d9cdb4" />
    <path d="M -100 1300 C 200 1180 500 1080 1180 900 L 1180 1200 C 600 1320 260 1420 -100 1560 Z" fill="#b98463" />
    <path d="M -100 1300 C 200 1180 500 1080 1180 900" stroke="#8a5a40" strokeWidth={6} fill="none" opacity={0.5} />
    <g opacity={mark} filter="url(#wlBlur)">
      <path d="M 410 1146 C 432 1240 444 1330 446 1384 L 580 1350 C 574 1286 562 1196 542 1112 Z" fill="#7a0a14" opacity={0.85} />
      <path d="M 430 1150 C 448 1240 458 1320 460 1370 M 528 1124 C 546 1200 556 1280 560 1350" stroke="#4a0208" strokeWidth={6} fill="none" opacity={0.7} />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={448 + (i % 3) * 40} cy={1170 + Math.floor(i / 3) * 52} r={7} fill="#3a0006" opacity={0.75} />)}
    </g>
    <Hand x={170} y={1420} rot={-100} s={1.3} skin="#b98463" sleeve="#6a2a30" spread={0.8} curl={0.4} />
  </Zoom>
);

// ---------- The mandap ----------

// The wedding mandap in the courtyard: four bamboo poles wound with red and yellow cloth, a red valance
// with a scalloped gold edge, marigold strings, the brick havan kund. light 0..1 (night = the fire's);
// fire 0..1 = the havan burning; tied 0..1 = the valance tied up (0 = one end still hanging down).
// behind / inFront: whoever is behind the fire or in front of it (the pheras), drawn in between.
export const Mandap: React.FC<{ t: number; id: string; light: number; fire: number; tied?: number; behind?: React.ReactNode; inFront?: React.ReactNode }> = ({
  t, id, light, fire, tied = 1, behind, inFront,
}) => {
  const cloth = mixHex('#1a0406', '#c0141e', light), yel = mixHex('#1a1404', '#f2b21a', light), bamboo = mixHex('#120e08', '#a8865a', light);
  const brick = mixHex('#140806', '#9a4a2a', light), gold = mixHex('#1e1806', GOLD, light), mari = mixHex('#1a0e04', '#f29a1a', light);
  const poles = [[330, 700, 1330, 16], [750, 700, 1330, 16], [140, 560, 1660, 26], [940, 560, 1660, 26]];
  const sag = (1 - ease(tied)) * 34;
  return (
    <g>
      {poles.slice(0, 2).map(([x, y0, y1, w], i) => <Pole key={i} x={x} y0={y0} y1={y1} w={w} bamboo={bamboo} cloth={cloth} yel={yel} />)}
      <path d="M 330 700 L 750 700" stroke={cloth} strokeWidth={20} />
      {behind}
      {/* The havan kund and its fire. */}
      <g transform="translate(540 1330)">
        <path d="M -120 0 L 120 0 L 140 70 L -140 70 Z" fill={brick} />
        <path d="M -120 0 L 120 0" stroke={mixHex('#0a0404', '#5a2a14', light)} strokeWidth={10} />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${-130 + i * 52} 24 H ${-100 + i * 52} M ${-110 + i * 52} 48 H ${-80 + i * 52}`} stroke={mixHex('#0a0404', '#6a2a14', light)} strokeWidth={4} />)}
        {fire > 0 && [-60, -25, 5, 35, 65].map((dx, i) => {
          const f = (0.7 + 0.3 * noise2D(`${id}fl${i}`, t * 7, 0)) * fire, h = (i % 2 ? 150 : 200) * f;
          return (
            <g key={i}>
              <path d={`M ${dx - 26} 0 C ${dx - 24} ${-h * 0.5} ${dx - 4} ${-h * 0.7} ${dx + noise2D(`${id}fx${i}`, t * 3, 0) * 14} ${-h} C ${dx + 10} ${-h * 0.6} ${dx + 26} ${-h * 0.4} ${dx + 26} 0 Z`} fill="#ff8a2a" />
              <path d={`M ${dx - 12} 0 C ${dx - 10} ${-h * 0.3} ${dx - 2} ${-h * 0.45} ${dx} ${-h * 0.6} C ${dx + 6} ${-h * 0.4} ${dx + 12} ${-h * 0.2} ${dx + 12} 0 Z`} fill="#ffe08a" />
            </g>
          );
        })}
      </g>
      {inFront}
      {poles.slice(2).map(([x, y0, y1, w], i) => <Pole key={i + 2} x={x} y0={y0} y1={y1} w={w} bamboo={bamboo} cloth={cloth} yel={yel} />)}
      {/* The front valance; until it is tied, its right end hangs down. */}
      <g transform={`rotate(${sag} 140 560)`}>
        <path d="M 120 540 L 960 540 L 960 640 Q 925 690 890 640 Q 855 690 820 640 Q 785 690 750 640 Q 715 690 680 640 Q 645 690 610 640 Q 575 690 540 640 Q 505 690 470 640 Q 435 690 400 640 Q 365 690 330 640 Q 295 690 260 640 Q 225 690 190 640 Q 155 690 120 640 Z" fill={cloth} />
        <path d="M 120 560 H 960 M 120 620 H 960" stroke={gold} strokeWidth={8} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${155 + i * 70} 660 V ${780 + (i % 3) * 70}`} stroke={mari} strokeWidth={16} strokeDasharray="3 12" strokeLinecap="round" />)}
      </g>
    </g>
  );
};
const Pole: React.FC<{ x: number; y0: number; y1: number; w: number; bamboo: string; cloth: string; yel: string }> = ({ x, y0, y1, w, bamboo, cloth, yel }) => (
  <g>
    <rect x={x - w / 2} y={y0} width={w} height={y1 - y0} fill={bamboo} />
    {Array.from({ length: Math.floor((y1 - y0) / 70) }).map((_, i) => (
      <path key={i} d={`M ${x - w / 2} ${y0 + i * 70 + 10} L ${x + w / 2} ${y0 + i * 70 + 40}`} stroke={i % 2 ? yel : cloth} strokeWidth={w * 0.55} />
    ))}
  </g>
);

// By day: the mandap going up in the courtyard, the valance not yet tied; Bua on her knees at the havan
// kund stacking the wood — she doesn't look at him.
export const MandapPrep: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1 + ease(p) * 0.1} cx={560} cy={980}>
    <rect width={1080} height={1920} fill="#e2c894" />
    <rect x={0} y={0} width={1080} height={380} fill="#a8c2d8" />
    <rect x={0} y={380} width={1080} height={40} fill="#b8864a" />
    {[0, 1].map((i) => <path key={i} d={`M -40 ${450 + i * 18} Q 540 ${600 + i * 18} 1120 ${450 + i * 18}`} stroke={i % 2 ? '#f29a1a' : '#f2c21a'} strokeWidth={20} fill="none" strokeDasharray="4 16" strokeLinecap="round" />)}
    <rect x={0} y={1300} width={1080} height={620} fill="#c9a874" />
    <Mandap t={t} id="mp" light={1} fire={0} tied={0.25} />
    <Bua cx={790} cy={1120} s={0.52} t={t} id="mpb" light="day" look={0.9} lookY={0.7} tilt={14} />
    <path d="M 618 1460 C 640 1380 720 1340 790 1340 C 870 1340 940 1400 960 1500 Z" fill="#5a1420" />
    {[[470, 1316, -12], [520, 1310, 8], [575, 1318, -4]].map(([x, y, r], i) => <rect key={i} x={x - 70} y={y - 8} width={140} height={16} rx={7} fill="#7a5230" transform={`rotate(${r} ${x} ${y})`} />)}
    <Hand x={690} y={1420} rot={-70} s={0.42} skin="#a8704e" sleeve="#5a1420" spread={0.8} curl={0.6} />
    <rect width={1080} height={1920} fill="#fff6dc" opacity={0.06} />
  </Zoom>
);
