// Story 6 (चौथा कंधा) Part 3 "रजिस्टर" shots. Dawn against the door (Manu's shoulder, Chutki's bruise), Papa's
// ash-grey eyes and the crows, Manikarnika at night (pyres, a corpse sitting up), the register munshi's kiosk,
// then the night on the bier: feet dragged to the door, the hooded three leaning over, the lane upside down
// overhead, a cold cheek under the shroud (Papa's, never shown whole: one shut eye, the nose, chandan, a sliver
// of salt-and-pepper moustache), the fourth shoulder (Manu himself, head shaved), the Hanuman shrine at the
// bend, the fall. Clues stay visual only. Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { ManFace } from './kp-people';
import { Hand } from './sr';
import { FogBank, Lantern } from './ut';
import { Zoom } from './ut-p1';
import { Glow } from './ut-p4';
import { Ash, BanarasDoor, Bearer, Lane, NIGHT } from './ck-t';
import { Breath } from './ck-p1';

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (p: number) => { const q = clamp01(p); return q * q * (3 - 2 * q); };

const CAP = '#2a2f3a', CAP2 = '#3a404d';

// ---------- Small things ----------

// Pyre fire: tongues of flame wobbling on noise, a hot core, sparks going up. Origin = base of the fire.
export const Flames: React.FC<{ x: number; y: number; s?: number; t: number; id: string; k?: number }> = ({ x, y, s = 1, t, id, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow id={`fg-${id}`} cx={0} cy={-140} r={560} opacity={0.42 * k} color="#ff7a24" />
    {Array.from({ length: 8 }).map((_, i) => {
      const off = (i - 3.5) * 32;
      const h = (170 + (i % 3) * 70) * (0.72 + 0.28 * noise2D(`${id}h${i}`, t * 3.2, 0)) * k;
      const sway = noise2D(`${id}s${i}`, t * 2.4, i) * 34;
      const w = 42 - Math.abs(i - 3.5) * 4;
      return (
        <path key={i} d={`M ${off - w} 0 C ${off - w} ${-h * 0.4} ${off + sway - w * 0.4} ${-h * 0.72} ${off + sway} ${-h} C ${off + sway + w * 0.4} ${-h * 0.72} ${off + w} ${-h * 0.4} ${off + w} 0 Z`}
          fill={['#a82808', '#d8461a', '#f07a22', '#ffa63e'][i % 4]} opacity={0.92} />
      );
    })}
    {Array.from({ length: 4 }).map((_, i) => {
      const off = (i - 1.5) * 34, h = 100 * (0.78 + 0.22 * noise2D(`${id}c${i}`, t * 4.4, 0)) * k, sway = noise2D(`${id}cs${i}`, t * 3, i) * 18;
      return <path key={`c${i}`} d={`M ${off - 20} 0 C ${off - 20} ${-h * 0.5} ${off + sway} ${-h * 0.8} ${off + sway} ${-h} C ${off + sway} ${-h * 0.8} ${off + 20} ${-h * 0.5} ${off + 20} 0 Z`} fill="#ffe08a" opacity={0.85} />;
    })}
    {Array.from({ length: 12 }).map((_, i) => {
      const ph = (t * 0.55 + i / 12) % 1;
      return <circle key={`sp${i}`} cx={(i - 6) * 20 + Math.sin(ph * 8 + i) * 36} cy={-80 - ph * 460} r={3.6 * (1 - ph)} fill="#ffcf6a" opacity={(1 - ph) * 0.9 * k} />;
    })}
  </g>
);

// A stack of logs, criss-crossed, end-grain showing. Origin = middle of the bottom; w x h.
const WoodStack: React.FC<{ w: number; h: number; lit?: number }> = ({ w, h, lit = 0.6 }) => {
  const rows = 6, rh = h / rows;
  return (
    <g>
      {Array.from({ length: rows }).map((_, r) => {
        const y = -(r + 1) * rh;
        return r % 2 === 0 ? (
          <g key={r}>
            <rect x={-w / 2} y={y} width={w} height={rh - 6} rx={rh / 2} fill="#2c1a0c" />
            <rect x={-w / 2} y={y} width={w} height={(rh - 6) * 0.35} rx={rh / 4} fill="#ff8a2a" opacity={0.18 * lit} />
          </g>
        ) : (
          <g key={r}>
            {Array.from({ length: 6 }).map((__, k) => (
              <g key={k}>
                <ellipse cx={-w / 2 + (k + 0.5) * (w / 6)} cy={y + rh / 2} rx={w / 14} ry={rh / 2 - 3} fill="#3a2412" />
                <ellipse cx={-w / 2 + (k + 0.5) * (w / 6)} cy={y + rh / 2} rx={w / 28} ry={rh / 4} fill="#6a4426" opacity={0.6} />
              </g>
            ))}
          </g>
        );
      })}
    </g>
  );
};

// Smoke rising from a pyre: soft grey puffs drifting up and right.
const Smoke: React.FC<{ x: number; y: number; t: number; s?: number; seed?: number }> = ({ x, y, t, s = 1, seed = 0 }) => (
  <g>
    {Array.from({ length: 8 }).map((_, i) => {
      const ph = (t * 0.12 + i / 8 + seed) % 1;
      return <ellipse key={i} cx={x + ph * 160 * s + Math.sin(ph * 5 + i) * 40 * s} cy={y - ph * 900 * s} rx={(60 + ph * 220) * s} ry={(40 + ph * 120) * s} fill="#4a4448" opacity={(1 - ph) * 0.28} />;
    })}
  </g>
);

// Manu's woollen cap, drawn in ManFace's own coordinates (head centre at 0,0; head top ~ -182).
const Cap: React.FC = () => (
  <g>
    <path d="M -152 -46 C -160 -236 160 -236 152 -46 Q 0 -86 -152 -46 Z" fill={CAP} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-120 + i * 30} -200 L ${-128 + i * 32} -60`} stroke="#1c2029" strokeWidth={5} opacity={0.55} />)}
    <path d="M -156 -60 Q 0 -100 156 -60 L 158 -18 Q 0 -60 -158 -18 Z" fill={CAP2} />
  </g>
);

// Manu's face (19, the cap pulled low) as ManFace + cap. dark 0..1 sinks the face into the room's darkness
// (the scene lays its own full-frame tint on top).
const ManuHead: React.FC<{ cx: number; cy: number; s: number; t: number; id: string; eyes?: 'open' | 'closed' | 'wide'; talk?: number; look?: number; tilt?: number; dark?: number }> = ({
  cx, cy, s, t, id, eyes = 'open', talk = 0, look = 0, tilt = 0, dark = 0.3,
}) => (
  <g>
    <ManFace cx={cx} cy={cy} s={s} t={t} id={id} pal="warm" eyes={eyes} talk={talk} look={look} tilt={tilt} shadow={dark} />
    <g transform={`translate(${cx} ${cy}) scale(${s}) rotate(${tilt} 0 80)`}><Cap /></g>
  </g>
);

// A crow on a bar, side on; stare 0..1 turns its head to us (pale eyes).
const Kauva: React.FC<{ x: number; y: number; s?: number; flip?: boolean; stare: number; t: number; id: string }> = ({ x, y, s = 1, flip = false, stare, t, id }) => {
  const bob = noise2D(`${id}kb`, t * 1.5, 0) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M -10 0 L -16 22 M 14 0 L 20 22" stroke="#050506" strokeWidth={5} />
      <path d="M -70 -6 Q -82 -76 -8 -96 Q 56 -96 80 -50 L 160 -24 L 150 -8 L 70 -10 Q 20 12 -70 -6 Z" fill="#08080b" />
      <path d="M -40 -70 Q 20 -90 70 -54" stroke="#2a2a34" strokeWidth={4} fill="none" opacity={0.6} />
      <g transform={`translate(0 ${bob})`}>
        <circle cx={-44} cy={-108} r={34} fill="#08080b" />
        {stare < 0.5 ? (
          <g>
            <path d="M -74 -114 L -128 -100 L -74 -94 Z" fill="#1a1a1e" />
            <circle cx={-52} cy={-116} r={5} fill="#cfcabc" />
          </g>
        ) : (
          <g>
            <path d="M -56 -100 L -44 -62 L -32 -100 Z" fill="#1a1a1e" />
            <circle cx={-60} cy={-118} r={6} fill="#d8d4c6" />
            <circle cx={-28} cy={-118} r={6} fill="#d8d4c6" />
            <circle cx={-60} cy={-118} r={2.5} fill="#000" />
            <circle cx={-28} cy={-118} r={2.5} fill="#000" />
          </g>
        )}
      </g>
    </g>
  );
};

// A bearer's hood leaning over the camera from the edge of frame (Bearer turned upside down: someone bent
// over you, seen from the floor). x, y = where his head lands; rot 180 = straight over the top.
const LeanHood: React.FC<{ x: number; y: number; rot: number; s: number; id: string; light?: number }> = ({ x, y, rot, s, id, light = 0.55 }) => (
  // Bearer's face sits ~680 above its feet: shift it so the face lands on (x, y) and the body runs off-frame.
  <g transform={`translate(${x} ${y}) rotate(${rot}) translate(0 ${680 * s}) scale(${s})`}>
    <Bearer id={id} lift={1} light={light} />
  </g>
);

// ---------- Dawn ----------

// Grey-blue before sunrise: Manu sitting on the floor with his back against the blue door where he fell
// asleep, knees up, cap low. wake 0..1 opens his eyes; grip 0..1: his left hand comes across to clutch his right
// shoulder, which sags as if something still rests on it. His breath shows (alive).
export const DawnDoor: React.FC<{ t: number; wake: number; grip: number; p: number }> = ({ t, wake, grip, p }) => {
  const g = ease(grip);
  return (
    <Zoom z={1.04 + p * 0.1} cx={540} cy={1060}>
      <BanarasDoor t={t} under={0.12} crack={0.2} dark={0.35} />
      <rect width={1080} height={1920} fill="#1c2a44" opacity={0.35} />
      <Glow id="ddw" cx={80} cy={700} r={700} opacity={0.16} color="#9fb4d6" />
      {/* Knees up, arms. */}
      <path d="M 250 1920 Q 260 1600 380 1480 L 700 1480 Q 830 1600 840 1920 Z" fill="#161b26" />
      <path d="M 300 1560 Q 380 1380 470 1420 L 470 1600 Z M 780 1560 Q 700 1380 610 1420 L 610 1600 Z" fill="#1a202c" />
      <g transform={`rotate(${g * 4} 540 1200)`}>
        <ManuHead cx={540} cy={980} s={0.86} t={t} id="ddm" eyes={wake > 0.5 ? 'open' : 'closed'} look={-0.3 * g} tilt={-6 * g} dark={0.35} />
      </g>
      {/* His left hand (our right) comes across the chest and clutches his right shoulder (our left): wrist on
          the collarbone, fingers curled over the top of the shoulder, forearm running back down across him. */}
      <g opacity={g}>
        <Hand x={lerp(640, 440, g)} y={lerp(1460, 1268, g)} rot={-84} s={0.66} skin="#6a4a3a" sleeve="#1e2430" curl={0.7} spread={0.4} />
      </g>
      <Breath t={t} x={560} y={1090} s={0.8} every={3.3} seed={0.7} />
      <rect width={1080} height={1920} fill="#000" opacity={0.2} />
    </Zoom>
  );
};

// Close on Chutki sitting on the mat at dawn, side on, head down: her frock has slipped off one shoulder and
// there is a bamboo mark across it, red in the middle, blue at the edges. She says her line without looking up.
export const ChutkiMark: React.FC<{ t: number; talk: number; z?: number }> = ({ t, talk, z = 1 }) => {
  const mo = talk * (0.35 + 0.65 * Math.abs(noise2D('ckm', t * 7, 0)));
  return (
    <Zoom z={z} cx={560} cy={1000}>
      <rect width={1080} height={1920} fill="#0e1420" />
      <Glow id="ckmw" cx={980} cy={500} r={900} opacity={0.18} color="#9fb4d6" />
      {/* The mat. */}
      <rect y={1520} width={1080} height={400} fill="#3a2c1c" />
      {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M ${i * 70} 1520 L ${i * 70 - 120} 1920`} stroke="#2a1e12" strokeWidth={6} />)}
      {/* Her back and the slipped frock. */}
      <path d="M 300 1560 Q 260 1200 420 1060 Q 560 980 700 1060 Q 820 1180 780 1560 Z" fill="#4a1a2a" />
      {/* Bare right shoulder (ours: left of her neck), the frock slipped down off it, the mark across it. */}
      <path d="M 352 1170 Q 380 1040 500 1006 Q 570 990 620 1012 Q 600 1060 560 1090 Q 470 1110 400 1190 Z" fill="#7a5644" />
      <path d="M 352 1170 Q 470 1120 560 1090 Q 600 1076 620 1012 L 640 1030 Q 620 1100 570 1112 Q 470 1140 368 1200 Z" fill="#5a1a2c" />
      <path d="M 408 1088 Q 490 1036 596 1030" stroke="#4a5a8a" strokeWidth={36} fill="none" opacity={0.5} strokeLinecap="round" />
      <path d="M 408 1088 Q 490 1036 596 1030" stroke="#a01820" strokeWidth={16} fill="none" opacity={0.85} strokeLinecap="round" />
      {/* Head down, in profile facing left; plaits with red ribbons. */}
      <g transform="translate(640 860)">
        <ellipse cx={0} cy={0} rx={120} ry={136} fill="#7a5644" />
        <path d="M -110 -40 Q -100 -150 0 -158 Q 110 -150 122 -20 Q 70 -100 -10 -96 Q -70 -90 -110 -40 Z" fill="#0f0c0a" />
        <path d="M 110 -20 Q 150 80 120 220" stroke="#0f0c0a" strokeWidth={34} strokeLinecap="round" fill="none" />
        <circle cx={120} cy={224} r={16} fill="#a0141c" />
        {/* Profile: forehead, nose, lips, chin, looking down; the eye half shut. */}
        <path d="M -110 -30 Q -128 0 -124 20 Q -140 34 -128 44 Q -120 52 -126 64 Q -112 84 -86 84" stroke="#7a5644" strokeWidth={4} fill="#7a5644" />
        <path d="M -78 6 Q -60 16 -42 8" stroke="#120a06" strokeWidth={5} fill="none" />
        <path d="M -74 12 l -4 8 M -62 15 l -2 9 M -50 13 l 0 8" stroke="#120a06" strokeWidth={2} />
        <ellipse cx={-118} cy={60 + mo * 3} rx={8} ry={2 + mo * 7} fill="#2a0c0a" />
      </g>
      <rect width={1080} height={1920} fill="#1a2a48" opacity={0.28} />
      <Breath t={t} x={500} y={920} s={0.6} every={2.8} seed={1.3} dir={-1} />
    </Zoom>
  );
};

// Close: his own left hand clutching his right shoulder over the sweater; the cap's edge in the corner.
export const ShoulderGrip: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1 + p * 0.12} cx={520} cy={1000}>
    <rect width={1080} height={1920} fill="#0a0c12" />
    <Glow id="sgw" cx={900} cy={600} r={900} opacity={0.14} color="#9fb4d6" />
    {/* The shoulder and sweater, knit lines. */}
    <path d="M -40 1920 Q -40 1100 260 860 Q 520 700 900 760 Q 1120 820 1120 1920 Z" fill="#1e2430" />
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M ${-20 + i * 80} 1920 Q ${40 + i * 80} 1300 ${200 + i * 60} ${900 - i * 6}`} stroke="#161a24" strokeWidth={8} fill="none" opacity={0.7} />)}
    {/* The cap's edge top-left, a bit of his jaw. */}
    <path d="M -40 300 Q 120 180 320 260 Q 360 420 260 560 Q 100 600 -40 540 Z" fill="#141820" />
    <path d="M -40 300 Q 120 180 320 260 L 330 330 Q 120 260 -40 380 Z" fill={CAP} />
    <path d="M -40 380 Q 120 260 330 330 L 336 370 Q 120 300 -40 420 Z" fill={CAP2} />
    {/* Fingers dug into the shoulder. */}
    <g transform={`translate(560 ${930 + Math.sin(t * 9) * 3})`}>
      <path d="M 260 380 Q 200 200 120 120 L -10 60 L -40 160 L 90 230 Q 160 300 180 420 Z" fill="#6a4a3a" />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${-30 + k * 50} ${40 + k * 18} q -40 -60 -110 -40 q -14 30 10 46 q 50 -10 80 20`} fill="#7a5644" stroke="#3a2418" strokeWidth={3} />)}
      <path d="M 260 380 Q 330 500 320 640 L 520 640 Q 500 460 380 330 Z" fill="#1e2430" />
    </g>
    <rect width={1080} height={1920} fill="#000" opacity={0.15} />
  </Zoom>
);

// ---------- Evening: Papa ----------

// Very close on Papa's eyes at dusk: open, never blinking, the irises gone ash-grey; the window's evening light
// on one side, cold dark on the other.
export const PapaEyes: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const cx = 540, cy = 1040, s = 2.6;
  return (
    <Zoom z={1 + p * 0.14} cx={540} cy={950}>
      <rect width={1080} height={1920} fill="#120e12" />
      <ManFace cx={cx} cy={cy} s={s} t={t} id="pae" pal="warm" eyes="open" look={0} old hair="#4a4640" shadow={0.1} />
      {[-1, 1].map((sd) => {
        const ex = cx + sd * 56 * s, ey = cy + (-34 - 2) * s;
        return (
          <g key={sd}>
            <circle cx={ex} cy={ey} r={13 * s} fill="#8e8c88" />
            <circle cx={ex} cy={ey} r={13 * s} fill="none" stroke="#5e5c58" strokeWidth={3 * s} />
            <circle cx={ex} cy={ey} r={4.5 * s} fill="#4a4846" />
            {Array.from({ length: 8 }).map((_, k) => <path key={k} d={`M ${ex} ${ey} l ${Math.cos(k) * 11 * s} ${Math.sin(k) * 11 * s}`} stroke="#a8a6a0" strokeWidth={1.4 * s} opacity={0.5} />)}
          </g>
        );
      })}
      {/* Dusk from the window on the left half, cold on the right. */}
      <rect width={1080} height={1920} fill="url(#paeL)" />
      <defs>
        <linearGradient id="paeL" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff9a4a" stopOpacity={0.16} />
          <stop offset="50%" stopColor="#000" stopOpacity={0.05} />
          <stop offset="100%" stopColor="#0a1426" stopOpacity={0.6} />
        </linearGradient>
      </defs>
      <Ash t={t} n={18} color="#8c867a" opacity={0.3} speed={0.4} />
    </Zoom>
  );
};

// The window at dusk from inside, behind Papa (the back of his salt-and-pepper head in the corner): five crows
// on the jaali's crossbar, all of them turning, one after another, to stare in at him. stare 0..1.
export const CrowsJaali: React.FC<{ t: number; stare: number; p: number }> = ({ t, stare, p }) => (
  <Zoom z={1.02 + p * 0.08} cx={540} cy={900}>
    <defs>
      <linearGradient id="cjs" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2a1c30" />
        <stop offset="70%" stopColor="#8a4a3a" />
        <stop offset="100%" stopColor="#b8683a" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="#0a090c" />
    <rect x={120} y={360} width={840} height={980} fill="url(#cjs)" />
    {/* Rooftops of the lane against the dusk. */}
    <path d="M 120 1180 L 260 1180 L 260 1100 L 420 1100 L 420 1150 L 600 1150 L 600 1060 L 760 1060 L 760 1140 L 960 1140 L 960 1340 L 120 1340 Z" fill="#1a1216" />
    <g stroke="#060506" strokeWidth={26}>{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${240 + k * 150} 360 V 1340`} />)}</g>
    <rect x={120} y={860} width={840} height={30} fill="#060506" />
    <rect x={120} y={360} width={840} height={980} fill="none" stroke="#1e140c" strokeWidth={60} />
    {[0, 1, 2, 3, 4].map((i) => (
      <Kauva key={i} x={220 + i * 160} y={862} s={0.82} flip={i % 2 === 1} stare={clamp01(stare * 1.8 - i * 0.18)} t={t} id={`cj${i}`} />
    ))}
    {/* Papa: the back of his head and shoulder in the near corner, still. */}
    <path d="M 640 1920 Q 660 1600 820 1540 Q 980 1500 1100 1560 L 1100 1920 Z" fill="#141210" />
    <ellipse cx={880} cy={1420} rx={150} ry={170} fill="#1a1614" />
    <path d="M 732 1400 Q 740 1250 880 1244 Q 1020 1250 1030 1400 Q 960 1330 880 1330 Q 800 1330 732 1400 Z" fill="#4a4640" />
    <rect width={1080} height={1920} fill="#000" opacity={0.18} />
  </Zoom>
);

// ---------- Manikarnika ----------

// The burning ghat at night: smoke-dark sky, the black river with fire on it, steps, pyres burning at a few
// depths, men moving the logs with bamboo, ash falling like snow. p pushes in.
export const GhatNight: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1.02 + p * 0.12} cx={540} cy={1080}>
    <defs>
      <linearGradient id="ghs" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#030408" />
        <stop offset="80%" stopColor="#1c1218" />
        <stop offset="100%" stopColor="#3a1c14" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#ghs)" />
    {/* Old buildings of the ghat along the top left, a temple spire, one lit window. */}
    <path d="M -20 820 L -20 420 L 120 420 L 120 360 L 220 360 L 220 470 L 300 470 L 330 300 L 360 470 L 420 470 L 420 560 L 520 560 L 520 820 Z" fill="#07070a" />
    <rect x={160} y={520} width={24} height={34} fill="#ffb05a" opacity={0.5} />
    {/* The far bank and the river. */}
    <rect y={800} width={1080} height={26} fill="#0b0c10" />
    <rect y={826} width={1080} height={250} fill="#05070c" />
    {[[260, 900], [620, 940], [900, 880], [420, 1010]].map(([x, y], i) => (
      <ellipse key={i} cx={x + Math.sin(t * 1.3 + i) * 10} cy={y} rx={120 + (i % 2) * 40} ry={6} fill="#ff8a2a" opacity={0.22 + 0.1 * noise2D(`ghr${i}`, t * 2, 0)} />
    ))}
    {/* Steps coming down to the water. */}
    {Array.from({ length: 12 }).map((_, i) => (
      <g key={i}>
        <rect y={1076 + i * 72} width={1080} height={72} fill={i % 2 ? '#14100e' : '#1a1411'} />
        <rect y={1076 + i * 72} width={1080} height={6} fill="#3a2a1c" opacity={0.6} />
      </g>
    ))}
    {/* Pyres, far to near. */}
    {[
      { x: 820, y: 1120, s: 0.42 }, { x: 220, y: 1170, s: 0.5 }, { x: 560, y: 1260, s: 0.62 },
    ].map((q, i) => (
      <g key={i}>
        <Smoke x={q.x} y={q.y - 160 * q.s} t={t} s={q.s * 1.2} seed={i * 0.3} />
        <g transform={`translate(${q.x} ${q.y}) scale(${q.s})`}><WoodStack w={520} h={200} /></g>
        <Flames x={q.x} y={q.y - 170 * q.s} s={q.s * 1.3} t={t} id={`gh${i}`} />
      </g>
    ))}
    {/* A man with a long bamboo at the near pyre, silhouette. */}
    <g transform={`translate(840 1520) rotate(${Math.sin(t * 0.8) * 3})`}>
      <path d="M -50 0 L -40 -300 Q 0 -330 40 -300 L 50 0 Z" fill="#050506" />
      <circle cx={0} cy={-350} r={44} fill="#050506" />
      <path d="M -30 -260 L -330 -520" stroke="#2a1a0e" strokeWidth={14} strokeLinecap="round" />
    </g>
    <g transform="translate(330 1640)"><WoodStack w={880} h={300} lit={1} /></g>
    <Flames x={330} y={1360} s={1.15} t={t} id="ghn" />
    <Smoke x={330} y={1160} t={t} s={1.4} seed={0.6} />
    <FogBank t={t} y={1120} id="ghf" opacity={0.25} spread={200} color="#5a4a4a" />
    <Ash t={t} n={90} color="#b9b4aa" opacity={0.6} />
  </Zoom>
);

// One pyre close: the wrapped body on the logs, flames all round. sit 0..1: it jerks upright from the hips
// (a ⚡); push 0..1: a ghat worker's bamboo lays it back down, without hurry.
export const PyreSit: React.FC<{ t: number; sit: number; push: number }> = ({ t, sit, push }) => {
  const th = 72 * ease(sit) * (1 - ease(push)) * (Math.PI / 180);
  const hx = 600 - 340 * Math.cos(th), hy = 1190 - 340 * Math.sin(th);
  return (
    <Zoom z={1.06 + sit * 0.1} cx={560} cy={1150}>
      <rect width={1080} height={1920} fill="#07060a" />
      <Glow id="psg" cx={540} cy={1250} r={1100} opacity={0.42} color="#ff7a24" />
      <g transform="translate(560 1560)"><WoodStack w={820} h={320} lit={1} /></g>
      {/* Legs, wrapped, lying on the logs toward the right. */}
      <path d="M 600 1150 L 900 1166 Q 940 1190 900 1214 L 600 1232 Z" fill="#d9cfb8" />
      {[680, 760, 840].map((x) => <path key={x} d={`M ${x} 1154 L ${x - 6} 1228`} stroke="#8a6a3a" strokeWidth={8} />)}
      {/* Torso and head, hinged at the hip. */}
      {/* Clockwise about the hip lifts the head end (it lies to the left of the hip). */}
      <g transform={`rotate(${(th * 180) / Math.PI} 600 1190)`}>
        <path d="M 600 1146 L 330 1140 Q 250 1150 240 1190 Q 250 1232 330 1240 L 600 1234 Z" fill="#e2d9c2" />
        <ellipse cx={285} cy={1190} rx={70} ry={58} fill="#e8e0ca" />
        {[360, 450, 530].map((x) => <path key={x} d={`M ${x} 1142 L ${x + 4} 1238`} stroke="#8a6a3a" strokeWidth={8} />)}
        <path d="M 258 1176 Q 270 1166 282 1176 M 258 1204 Q 272 1214 290 1204" stroke="#9a8e74" strokeWidth={5} fill="none" />
      </g>
      <rect width={1080} height={1920} fill="#ff6a1a" opacity={0.08} />
      {/* The worker's bamboo coming in from the right onto the chest. */}
      {push > 0 && <path d={`M 1120 ${lerp(760, 820, push)} L ${lerp(hx + 300, hx + 60, ease(push))} ${lerp(hy - 40, hy - 10, ease(push))}`} stroke="#3a2614" strokeWidth={18} strokeLinecap="round" />}
      <Flames x={360} y={1330} s={1.1} t={t} id="ps1" />
      <Flames x={760} y={1340} s={1.0} t={t} id="ps2" />
      <Smoke x={560} y={1000} t={t} s={1.3} />
      <Ash t={t} n={70} color="#c9c0b0" opacity={0.6} />
    </Zoom>
  );
};

// The munshi's wooden kiosk at the edge of the ghat: shelves of old ledgers, the lantern on the desk, the old
// clerk with his pen over the register. up 0..1: he raises his eyes from the page to us. lamp 0..1: the
// lantern dies. write 0..1: the pen moving.
export const BabuRoom: React.FC<{ t: number; talk: number; up: number; lamp: number; z?: number; write?: number }> = ({ t, talk, up, lamp, z = 1, write = 0 }) => (
  <Zoom z={z} cx={560} cy={980}>
    <rect width={1080} height={1920} fill="#120c07" />
    {/* Back wall: planks and shelves of ledgers. */}
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 120} y={0} width={116} height={1920} fill={i % 2 ? '#1c120a' : '#20150c'} />)}
    {[420, 640].map((y) => (
      <g key={y}>
        <rect x={0} y={y} width={1080} height={16} fill="#3a2414" />
        {Array.from({ length: 22 }).map((_, k) => <rect key={k} x={20 + k * 48} y={y - 130 + (k % 3) * 10} width={40} height={130 - (k % 3) * 10} fill={['#4a2a1a', '#3a2a20', '#5a3a1a', '#2a2a24'][k % 4]} />)}
      </g>
    ))}
    {/* Doorway on the right: the ghat's fire glow. */}
    <rect x={900} y={700} width={180} height={900} fill="#2a120a" />
    <Glow id="brd" cx={1000} cy={1100} r={500} opacity={0.35 * (0.8 + 0.2 * noise2D('brd', t * 3, 0))} color="#ff7a24" />
    <Lantern x={230} y={1250} s={0.9} t={t} id="brl" lit={lamp} glow={lamp} />
    {/* The munshi. */}
    <g opacity={0.25 + 0.75 * lamp}>
      <ManFace cx={600} cy={900} s={1.0} t={t} id="brf" pal="warm" talk={talk} old look={0} />
      {/* Eyes lowered to the page until he looks up: heavy lids over the top of each eye. */}
      {up < 1 && [-1, 1].map((sd) => {
        const ex = 600 + sd * 56, ey = 866;
        return <path key={sd} d={`M ${ex - 34} ${ey - 26} L ${ex + 34} ${ey - 26} L ${ex + 34} ${ey + 2} Q ${ex} ${ey + 14} ${ex - 34} ${ey + 2} Z`} fill="#9a6a50" opacity={1 - up} />;
      })}
    </g>
    {/* Desk, the open register, his hand with the pen. */}
    <rect x={-20} y={1360} width={1120} height={600} fill="#2a1a0c" />
    <rect x={-20} y={1360} width={1120} height={20} fill="#4a2e16" />
    <path d="M 300 1400 L 820 1390 L 840 1560 L 280 1572 Z" fill={lamp > 0.1 ? '#b8a47e' : '#3a3428'} opacity={0.4 + 0.6 * lamp} />
    <path d="M 560 1395 L 562 1566" stroke="#6a5a40" strokeWidth={4} />
    {Array.from({ length: 6 }).map((_, r) => <path key={r} d={`M 320 ${1430 + r * 22} q 30 -8 60 0 t 60 0 t 60 0 t 40 0`} stroke="#2a2016" strokeWidth={3} fill="none" opacity={0.6} />)}
    <g transform={`translate(${700 + Math.sin(t * 12) * 6 * write} 1460) rotate(-20)`}>
      <rect x={-50} y={-10} width={110} height={80} rx={30} fill="#8a6450" opacity={0.25 + 0.75 * lamp} />
      <path d="M -40 0 L -120 -90" stroke="#1a120a" strokeWidth={7} strokeLinecap="round" />
    </g>
    <rect width={1080} height={1920} fill="#000" opacity={(1 - lamp) * 0.88} />
  </Zoom>
);

// ---------- The night on the bier ----------

// Sitting against the wall in the dark, fighting sleep, the lantern turned low on the floor. droop 0..1: the
// eyes close, the head goes over.
export const SleepWall: React.FC<{ t: number; droop: number }> = ({ t, droop }) => (
  <Zoom z={1.1 + droop * 0.08} cx={540} cy={1000}>
    <rect width={1080} height={1920} fill="#0a0b10" />
    <rect y={1500} width={1080} height={420} fill="#08080a" />
    <Lantern x={180} y={1560} s={0.6} t={t} id="swl" lit={0.45} glow={0.6} />
    <path d="M 220 1920 Q 240 1560 380 1460 L 700 1460 Q 840 1560 860 1920 Z" fill="#141924" />
    <g transform={`rotate(${droop * 10} 540 1200)`}>
      <ManuHead cx={540} cy={1000} s={0.78} t={t} id="swm" eyes={droop > 0.62 ? 'closed' : 'open'} dark={0.45} />
    </g>
    <rect width={1080} height={1920} fill="#1a2840" opacity={0.22} />
    <Breath t={t} x={520} y={1100} s={0.7} every={3.6} seed={0.2} />
    <rect width={1080} height={1920} fill="#000" opacity={0.25 + droop * 0.25} />
  </Zoom>
);

// Lying on the floor, looking down at his own legs and the door: his feet sliding away toward it, a little at a
// time, nobody's hands to be seen. slide 0..1.
export const DragPOV: React.FC<{ t: number; slide: number }> = ({ t, slide }) => {
  const fy = lerp(1600, 1300, slide) + Math.sin(t * 3) * 4 * (slide > 0 && slide < 1 ? 1 : 0);
  return (
    <g>
      <Zoom z={0.82} cx={540} cy={1060}><BanarasDoor t={t} under={0.9} crack={0.7} dark={0.2} /></Zoom>
      <rect width={1080} height={1920} fill="#000" opacity={0.3} />
      {/* Floor boards running away to the door. */}
      <polygon points="0,1920 1080,1920 760,1300 320,1300" fill="#0d0b09" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${i * 135} 1920 L ${lerp(320, 760, i / 8)} 1300`} stroke="#050404" strokeWidth={4} />)}
      {/* His legs from the bottom of frame to the feet, stretching as they are pulled. */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${540 + sd * 70 - 90} 1920 L ${540 + sd * 70 + 90} 1920 L ${540 + sd * 46 + 34} ${fy} L ${540 + sd * 46 - 34} ${fy} Z`} fill="#161a22" />
          <ellipse cx={540 + sd * 46} cy={fy - 30} rx={30} ry={46} fill="#5c3e2c" />
          <path d={`M ${540 + sd * 46 - 26} ${fy - 50} Q ${540 + sd * 46} ${fy - 84} ${540 + sd * 46 + 26} ${fy - 50}`} stroke="#ffb547" strokeWidth={4} fill="none" opacity={0.6} />
        </g>
      ))}
      {/* Drag marks on the floor behind the heels. */}
      {[-1, 1].map((sd) => <path key={`d${sd}`} d={`M ${540 + sd * 46} 1700 L ${540 + sd * 46} ${fy + 10}`} stroke="#2a2420" strokeWidth={10} opacity={0.6 * slide} />)}
      {/* The chest at the bottom edge, his breath. */}
      <path d="M 120 1920 Q 300 1760 540 1740 Q 780 1760 960 1920 Z" fill="#11151d" />
      <Breath t={t} x={540} y={1780} s={1.1} every={2.2} seed={0.4} />
    </g>
  );
};

// Flat on his back: the three of them bending over him from beyond his head, their wet-cloth faces upside
// down above him, the dark ceiling beams behind. lean 0..1 brings them in.
export const LeanOver: React.FC<{ t: number; lean: number }> = ({ t, lean }) => {
  const q = ease(lean);
  return (
    <g>
      <rect width={1080} height={1920} fill="#07080c" />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-40} y={200 + i * 300} width={1160} height={60} fill="#0d0b0a" transform={`rotate(-8 540 ${230 + i * 300})`} />)}
      <Glow id="low" cx={540} cy={1400} r={900} opacity={0.12} color="#ffb547" />
      <LeanHood x={lerp(140, 300, q)} y={lerp(520, 820, q)} rot={150} s={1.35} id="lo1" light={0.5} />
      <LeanHood x={lerp(940, 790, q)} y={lerp(520, 820, q)} rot={210} s={1.35} id="lo2" light={0.5} />
      <LeanHood x={540} y={lerp(380, 700, q)} rot={180} s={1.55} id="lo3" light={0.62} />
      <rect width={1080} height={1920} fill="#000" opacity={0.18} />
    </g>
  );
};

// The veil of the shroud over his face: a thin white weave, brighter where the light comes through.
const Veil: React.FC<{ id: string; k?: number }> = ({ id, k = 1 }) => (
  <g>
    <defs>
      <pattern id={`vw-${id}`} width={10} height={10} patternUnits="userSpaceOnUse">
        <path d="M 0 0 H 10 M 0 0 V 10" stroke="#ffffff" strokeWidth={1.2} opacity={0.35} />
      </pattern>
    </defs>
    <rect width={1080} height={1920} fill="#e8e4da" opacity={0.16 * k} />
    <rect width={1080} height={1920} fill={`url(#vw-${id})`} opacity={0.55 * k} />
  </g>
);

// From the bier, face up, through the shroud: the lane going by overhead and upside down, balconies and
// marigold strings sliding past toward his feet, a strip of stars, ash and petals falling onto his face, the
// poles at the edges. p 0..1 over the shot.
export const ArthiPOV: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const sway = Math.sin(t * 1.6) * 1.6;
  const scroll = t * 180;
  return (
    <g transform={`rotate(${sway} 540 960)`}>
      <rect x={-100} y={-100} width={1280} height={2120} fill="#04060c" />
      {/* Strip of sky down the middle, stars. */}
      <rect x={400} y={-100} width={280} height={2120} fill="#0c1424" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={410 + ((i * 97) % 260)} cy={((i * 211 + scroll * 0.2) % 2000) - 40} r={1.6 + (i % 3)} fill="#dfe6ff" opacity={0.5 + 0.4 * noise2D(`ap${i}`, t * 2, 0)} />)}
      {/* The two walls overhead, balconies jutting toward the sky strip, sliding past. */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <polygon points={sd < 0 ? '-100,-100 420,-100 420,2020 -100,2020' : '660,-100 1180,-100 1180,2020 660,2020'} fill="#0a0d16" />
          {Array.from({ length: 6 }).map((_, i) => {
            const y = ((i * 380 + scroll) % 2280) - 260;
            const x0 = sd < 0 ? 300 : 660, w = 150;
            return (
              <g key={i}>
                <rect x={sd < 0 ? x0 - w + 120 : x0 - 20} y={y} width={w} height={120} fill="#05060a" />
                {i % 2 === 0 && <rect x={sd < 0 ? 40 : 840} y={y + 160} width={120} height={90} fill={i % 4 === 0 ? 'rgba(255,170,80,0.25)' : '#06070b'} />}
              </g>
            );
          })}
        </g>
      ))}
      {/* Marigold strings across the lane, sagging toward us, sliding past. */}
      {[0, 1].map((k) => {
        const y = ((k * 1140 + scroll * 1.1) % 2280) - 200;
        return (
          <g key={k} opacity={0.75}>
            {Array.from({ length: 16 }).map((_, i) => {
              const u = i / 15;
              return <circle key={i} cx={lerp(200, 880, u)} cy={y + Math.sin(u * Math.PI) * 80} r={12} fill={i % 3 ? '#e8801a' : '#f2c12e'} />;
            })}
          </g>
        );
      })}
      {/* Poles of the bier along the edges of sight. */}
      <polygon points="0,2020 80,2020 200,-100 140,-100" fill="#2a1c10" />
      <polygon points="1080,2020 1000,2020 880,-100 940,-100" fill="#2a1c10" />
      {/* Petals and ash falling onto his face, growing as they come. */}
      {Array.from({ length: 22 }).map((_, i) => {
        const ph = (t * 0.35 + i / 22) % 1;
        const x = 540 + Math.cos(i * 2.4) * (80 + ph * 520), y = 960 + Math.sin(i * 2.4) * (60 + ph * 860);
        return <ellipse key={i} cx={x} cy={y} rx={4 + ph * 22} ry={3 + ph * 14} fill={i % 3 === 0 ? '#f2c12e' : i % 3 === 1 ? '#e8801a' : '#bdb6aa'} opacity={ph * 0.85} transform={`rotate(${i * 40 + t * 30} ${x} ${y})`} />;
      })}
      <Veil id="apv" k={0.85 + p * 0.15} />
      <rect width={1080} height={1920} fill="url(#apvg)" />
      <defs>
        <radialGradient id="apvg" cx="50%" cy="50%" r="72%">
          <stop offset="45%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.85} />
        </radialGradient>
      </defs>
    </g>
  );
};

// Under the shroud, turning his head: someone lying cheek to cheek with him. Only a sliver ever shows: one
// shut eye, the line of the nose, chandan across the forehead, a corner of salt-and-pepper moustache, skin gone
// cold grey-blue. Lit a little brighter than the rest so it reads. z pushes in (the hold).
export const KafanCheek: React.FC<{ t: number; z: number }> = ({ t, z }) => (
  <Zoom z={1 + z * 0.45} cx={600} cy={980}>
    <rect width={1080} height={1920} fill="#2a2a2e" />
    <Glow id="kcg" cx={760} cy={700} r={1000} opacity={0.4} color="#e8e4da" />
    {/* Cloth folds over everything at the edges. */}
    <path d="M -40 -40 L 1120 -40 L 1120 300 Q 760 380 540 330 Q 300 290 -40 380 Z" fill="#cfc9bc" opacity={0.75} />
    <path d="M -40 1500 Q 300 1380 600 1440 Q 860 1500 1120 1400 L 1120 1960 L -40 1960 Z" fill="#c4beb0" opacity={0.8} />
    {/* The face beside him, in profile (forehead up, nose toward the right), so close it runs off frame. */}
    <path d="M -40 260 Q 300 220 470 360 Q 560 450 600 600 Q 618 660 600 700 Q 640 760 700 860 Q 728 900 700 920 Q 690 930 660 932 Q 668 960 690 990 Q 676 1006 650 1012 Q 676 1036 672 1060 Q 640 1080 630 1120 Q 620 1190 560 1240 Q 400 1330 -40 1320 Z" fill="#8a8e96" />
    <path d="M 470 360 Q 560 450 600 600 Q 618 660 600 700 Q 640 760 700 860 Q 728 900 700 920" stroke="#6a6e78" strokeWidth={8} fill="none" />
    {/* Chandan: three pale lines across the brow, and a dot of sindoor. */}
    {[0, 1, 2].map((k) => <path key={k} d={`M ${300 + k * 10} ${430 + k * 34} Q ${430 + k * 20} ${440 + k * 34} ${520 + k * 20} ${480 + k * 36}`} stroke="#e8c87a" strokeWidth={10} fill="none" opacity={0.85} strokeLinecap="round" />)}
    <circle cx={548} cy={590} r={11} fill="#b02418" opacity={0.85} />
    {/* The shut eye: heavy lid, lashes, the hollow under the brow. */}
    <path d="M 430 700 Q 500 650 560 690" stroke="#5a5e66" strokeWidth={6} fill="none" opacity={0.7} />
    <path d="M 440 740 Q 500 770 556 734" stroke="#2a2a30" strokeWidth={7} fill="none" />
    {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${452 + k * 22} ${752 + Math.abs(k - 2) * -3} l -6 16`} stroke="#2a2a30" strokeWidth={3} />)}
    {/* Corner of a salt-and-pepper moustache under the nose. */}
    <path d="M 560 948 Q 620 936 664 962 Q 640 994 590 990 Q 560 980 560 948 Z" fill="#5a5854" />
    {Array.from({ length: 8 }).map((_, k) => <path key={k} d={`M ${572 + k * 11} ${950 + (k % 2) * 4} l 4 22`} stroke="#a8a6a0" strokeWidth={2.4} />)}
    {/* Frost-cold skin: a grey-blue sheen on the cheekbone. */}
    <ellipse cx={420} cy={860} rx={150} ry={90} fill="#b8c8e0" opacity={0.18} />
    {/* Manu's own cheek at the very edge, warm: the contrast. */}
    <path d="M 1120 600 Q 960 760 980 1100 Q 1000 1380 1120 1500 Z" fill="#7a5644" />
    <rect width={1080} height={1920} fill="#9fb4d6" opacity={0.12} />
    <Veil id="kcv" k={0.6} />
  </Zoom>
);

// Turning his head to the front right corner of the bier: the fourth shoulder is carried this time. A boy in
// white, his head freshly shaved, the pole on his shoulder, crying. reveal 0..1: he turns his face into the
// lantern light: Manu.
export const FourthShoulder: React.FC<{ t: number; reveal: number; z?: number }> = ({ t, reveal, z = 1 }) => {
  const r = ease(reveal), shake = Math.sin(t * 14) * 3;
  return (
    <Zoom z={z} cx={600} cy={980}>
      <Lane t={t} id="fs" pal={NIGHT} night shops={false} />
      <rect width={1080} height={1920} fill="#000" opacity={0.35} />
      <Glow id="fsl" cx={160} cy={980} r={900} opacity={0.28} color="#ffb547" />
      {/* The pole from the bier (bottom left) to his shoulder. */}
      <polygon points="-40,1560 -40,1640 640,1150 620,1110" fill="#5a4026" />
      <g transform={`translate(${shake} 0)`}>
        {/* White kurta, from behind and to the side. */}
        <path d="M 420 1920 Q 400 1440 520 1240 Q 640 1160 780 1220 Q 900 1440 900 1920 Z" fill="#cfc8b6" />
        <path d="M 520 1240 Q 640 1160 780 1220 L 760 1300 Q 640 1250 540 1310 Z" fill="#a8a294" />
        {/* The back of the shaved head, before he turns. */}
        <g opacity={1 - r}>
          <ellipse cx={660} cy={1010} rx={150} ry={176} fill="#6a4a38" />
          <ellipse cx={660} cy={960} rx={140} ry={150} fill="#3a2c24" opacity={0.55} />
          <ellipse cx={520} cy={1010} rx={22} ry={40} fill="#6a4a38" />
        </g>
        {/* His face, turned into the light. */}
        <g opacity={r}>
          <ManFace cx={660} cy={1010} s={0.95} t={t} id="fsm" pal="warm" eyes="open" look={-0.6} hair="#3a2c24" headOnly />
          {[-1, 1].map((sd) => <path key={sd} d={`M ${660 + sd * 53} ${990} Q ${660 + sd * 64} 1060 ${660 + sd * 56} ${1110 + 10 * Math.sin(t * 2 + sd)}`} stroke="#d8e8ff" strokeWidth={6} fill="none" opacity={0.6} />)}
          <path d="M 640 1118 Q 660 1108 680 1118" stroke="#2a0c0a" strokeWidth={6} fill="none" />
        </g>
      </g>
      <FogBank t={t} y={1500} id="fsf" opacity={0.3} spread={160} color="#5a6a8a" />
      <Ash t={t} n={50} />
      {/* The edge of the shroud across the near corner. */}
      <path d="M -40 1920 L -40 1300 Q 160 1500 220 1920 Z" fill="#d9d4c6" opacity={0.6} />
    </Zoom>
  );
};

// The bend in the lane: a small Hanuman shrine in the wall, all sindoor, a diya, a bell. The boy under the
// front corner trembles there (tremble 0..1)… then run 0..1: he ducks out from under the pole and runs back
// down the lane into the fog; the pole drops.
export const MandirMod: React.FC<{ t: number; tremble: number; run: number }> = ({ t, tremble, run }) => {
  const q = ease(run), sh = Math.sin(t * 22) * 6 * tremble * (1 - q);
  return (
    <g>
      <Lane t={t} id="mm" pal={NIGHT} night shops={false} />
      <rect width={1080} height={1920} fill="#000" opacity={0.3} />
      {/* The shrine in the left wall. */}
      <g transform="translate(250 1080)">
        <path d="M -130 160 L -130 -120 Q 0 -260 130 -120 L 130 160 Z" fill="#7a2a12" />
        <path d="M -100 150 L -100 -100 Q 0 -210 100 -100 L 100 150 Z" fill="#c8481a" />
        <ellipse cx={0} cy={20} rx={66} ry={92} fill="#e05a1a" />
        <ellipse cx={0} cy={-40} rx={46} ry={40} fill="#ea6a22" />
        {[-1, 1].map((sd) => <circle key={sd} cx={sd * 16} cy={-44} r={7} fill="#f4f0e0" />)}
        <path d="M 0 -150 L 0 -120" stroke="#9a7a2a" strokeWidth={4} />
        <path d="M -16 -120 Q 0 -146 16 -120 L 20 -96 L -20 -96 Z" fill="#b8902e" transform={`rotate(${Math.sin(t * 2) * 8} 0 -150)`} />
        <path d={`M 40 140 C 34 128 36 112 40 98 C 44 112 46 128 40 140 Z`} fill="#ffcf6a" opacity={0.85 + 0.15 * noise2D('mmd', t * 6, 0)} />
        <Glow id="mmg" cx={0} cy={40} r={420} opacity={0.35} color="#ff8a2a" />
      </g>
      {/* The pole: on his shoulder, then falling to the stones. */}
      <g transform={`rotate(${q * 26} -40 1500)`}>
        <polygon points="-40,1460 -40,1540 700,1180 690,1140" fill="#5a4026" />
      </g>
      {/* The boy: trembling at first, then running away up the lane, smaller, into the fog. */}
      <g transform={`translate(${lerp(700, 600, q) + sh} ${lerp(1900, 1250, q)}) scale(${lerp(1, 0.32, q)})`} opacity={1 - q * 0.7}>
        <path d="M -120 0 Q -130 -420 -60 -620 Q 0 -660 60 -620 Q 130 -420 120 0 Z" fill="#cfc8b6" />
        <ellipse cx={0} cy={-740} rx={110} ry={128} fill="#6a4a38" />
        <ellipse cx={0} cy={-780} rx={100} ry={100} fill="#3a2c24" opacity={0.5} />
      </g>
      <FogBank t={t} y={1250} id="mmf" opacity={0.5} spread={200} color="#6a7a9a" />
      <Ash t={t} n={60} />
      <Veil id="mmv" k={0.35} />
    </g>
  );
};

// The bier tips: the world turns over and the stones of the lane come up at his face. p 0..1.
export const FallPOV: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const q = ease(p);
  return (
    <g transform={`rotate(${q * -34} 540 960)`}>
      <rect x={-300} y={-300} width={1680} height={2520} fill="#06070a" />
      <g transform={`translate(540 ${lerp(1500, 960, q)}) scale(${lerp(0.7, 3.2, q)})`}>
        {Array.from({ length: 70 }).map((_, i) => {
          const x = ((i * 157) % 1400) - 700, y = ((i * 89) % 900) - 300;
          return <ellipse key={i} cx={x} cy={y} rx={60 + (i % 3) * 10} ry={34} fill={i % 2 ? '#1a1a1e' : '#141418'} stroke="#08080a" strokeWidth={4} />;
        })}
        {Array.from({ length: 18 }).map((_, i) => <circle key={`p${i}`} cx={((i * 211) % 1000) - 500} cy={((i * 131) % 600) - 200} r={9} fill={i % 3 ? '#e8801a' : '#f2c12e'} />)}
      </g>
      {Array.from({ length: 10 }).map((_, i) => <path key={`m${i}`} d={`M ${i * 120} -300 L ${i * 120 - 60} 2200`} stroke="#ffffff" strokeWidth={2} opacity={0.06 * q} />)}
      <Veil id="fpv" k={0.5 * (1 - q)} />
    </g>
  );
};

export { CAP, CAP2, ManuHead, LeanHood };
