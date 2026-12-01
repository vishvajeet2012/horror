// Story 4 (सुरंग 33) — the HauntedToons dark-toon look: flat shapes, soft gradients, cold snow light,
// red only for the other side. Shared people and props: Dishu (and the copy that came out of the tunnel),
// Dhaniram, hands, the Kalka-Shimla toy train, Tunnel 33's mouth, snow.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { ManFace } from './kp-people';

export const INK = '#05070c';
export const SNOW = '#eef3f8';
export const RED = '#d0202a';
export const COLD = '#9fb4d6';

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mixHex = (a: string, b: string, p: number) => {
  const A = hex(a), B = hex(b), q = Math.max(0, Math.min(1, p));
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * q).toString(16).padStart(2, '0')).join('');
};

// ---------- Dishu ----------

// Lighting: day = snow daylight through a train window, dark = night/tunnel, phone = lit from below by a screen.
export type Light = 'day' | 'dark' | 'phone' | 'candle';
const GIRL = {
  day: { skinA: '#e8bf9a', skinB: '#a46c4c', hair: '#140d0a', line: '#2a160e', lip: '#b8545c', white: '#f6f1ea', iris: '#3b2416', jacket: '#2b3f5f', jacketB: '#1b2a42', muff: '#d89a2b', beanie: '#c3303b', blush: '#e0727a' },
  dark: { skinA: '#7c8aa6', skinB: '#1b2131', hair: '#05070b', line: '#05070b', lip: '#454b60', white: '#b3bdd0', iris: '#151925', jacket: '#141c2b', jacketB: '#0b111c', muff: '#4c4130', beanie: '#4a1c24', blush: '#1b2131' },
  phone: { skinA: '#d3dcf2', skinB: '#1a2034', hair: '#04060b', line: '#04060b', lip: '#5a6078', white: '#e6edff', iris: '#1e2438', jacket: '#0e1320', jacketB: '#070a12', muff: '#3a3426', beanie: '#4a1c24', blush: '#1a2034' },
  candle: { skinA: '#f0b47a', skinB: '#2a140a', hair: '#0c0806', line: '#1a0d06', lip: '#9a4a40', white: '#f2dcc0', iris: '#2a160c', jacket: '#2a2420', jacketB: '#120c08', muff: '#8a5a20', beanie: '#5a1c20', blush: '#2a140a' },
};
// The copy: grey-blue skin like tunnel stone, flat black eyes, pale lips. It never blinks.
const COPY = { skinA: '#d2dbe6', skinB: '#566173', lip: '#6f7888', white: '#dfe4ea', iris: '#020304', blush: '#566173' };

// Origin = centre of the face; the face is ~256 wide at s = 1, shoulders reach y ≈ 640.
//  copy 0..1 turns her into the thing from the tunnel. talk/laugh/cry move the mouth; smile 0..1 (on the
//  copy a smile stretches too wide). look/lookY move the eyes. hang 0..1: her hair falls toward the
//  camera (she is above you, looking down). beanie: her red woollen cap (real Dishu, daytime).
export const GirlFace: React.FC<{
  cx: number; cy: number; s?: number; t: number; id: string; light?: Light; copy?: number;
  talk?: number; laugh?: number; cry?: number; smile?: number; look?: number; lookY?: number;
  beanie?: boolean; tears?: number; hang?: number; tilt?: number; body?: boolean; blinkSeed?: number; voidEyes?: boolean; faceless?: boolean;
}> = ({ cx, cy, s = 1, t, id, light = 'day', copy = 0, talk = 0, laugh = 0, cry = 0, smile = 0.3, look = 0, lookY = 0, beanie = false, tears = 0, hang = 0, tilt = 0, body = true, blinkSeed = 0, voidEyes = false, faceless = false }) => {
  const B = GIRL[light];
  const P = {
    ...B,
    skinA: mixHex(B.skinA, COPY.skinA, copy * (light === 'day' ? 1 : 0.7)),
    skinB: mixHex(B.skinB, COPY.skinB, copy * (light === 'day' ? 1 : 0.5)),
    lip: mixHex(B.lip, COPY.lip, copy),
    white: mixHex(B.white, COPY.white, copy),
    iris: mixHex(B.iris, COPY.iris, copy),
    blush: mixHex(B.blush, COPY.blush, copy),
  };
  const ph = (t + blinkSeed) % 3.7;
  const blink = copy < 0.5 && ph < 0.13 ? 1 : 0;
  const m = (k: number) => 0.55 + 0.45 * Math.abs(noise2D(`${id}${k}`, t * 7, 0));
  const open = talk * m(1), lg = laugh * m(2), cr = cry * m(3);
  const irisR = 15 + copy * 7;
  const shiver = cry > 0 ? noise2D(`${id}sh`, t * 14, 0) * 2.5 : 0;
  const sway = hang > 0 ? noise2D(`${id}hg`, t * 0.6, 0) * 10 : 0;
  return (
    <g transform={`translate(${cx + shiver} ${cy}) scale(${s})`}>
      <defs>
        <radialGradient id={`gs-${id}`} cx="42%" cy={light === 'phone' || light === 'candle' ? '78%' : '36%'} r="78%">
          <stop offset="0%" stopColor={P.skinA} />
          <stop offset="100%" stopColor={P.skinB} />
        </radialGradient>
        <linearGradient id={`gsh-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity={0.05} />
          <stop offset="60%" stopColor="#000" stopOpacity={0.1} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.55} />
        </linearGradient>
        <linearGradient id={`gj-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={P.jacket} />
          <stop offset="100%" stopColor={P.jacketB} />
        </linearGradient>
      </defs>
      {/* Long hair behind the head and shoulders (drawn first, so the jacket and muffler sit in front). */}
      <path transform={`rotate(${tilt} 0 120)`} d={`M -162 -50 C -184 -258 184 -258 162 -50 C 180 90 ${198 + sway} 260 ${172 + sway} 400 L ${-172 + sway} 400 C ${-198 + sway} 260 -180 90 -162 -50 Z`} fill={P.hair} />
      {body && (
        <g>
          <path d="M -330 660 C -322 390 -206 258 -92 240 L 92 240 C 206 258 322 390 330 660 Z" fill={`url(#gj-${id})`} />
          {[330, 420, 510].map((y) => <path key={y} d={`M ${-300 + (y - 330) * 0.05} ${y} Q 0 ${y + 26} ${300 - (y - 330) * 0.05} ${y}`} stroke="#000" strokeOpacity={0.25} strokeWidth={5} fill="none" />)}
          <rect x={-46} y={130} width={92} height={120} fill={`url(#gs-${id})`} />
          <path d="M -46 200 Q 0 214 46 200" stroke="#000" strokeOpacity={0.25} strokeWidth={8} fill="none" />
          <path d="M -128 178 C -64 244 64 244 128 178 L 140 232 C 64 302 -64 302 -140 232 Z" fill={P.muff} />
          <path d="M 36 262 L 96 258 L 110 440 L 58 446 Z" fill={P.muff} />
          {[-90, -45, 0, 45, 90].map((x) => <path key={x} d={`M ${x} ${206 + Math.abs(x) * 0.25} l 0 46`} stroke="#000" strokeOpacity={0.18} strokeWidth={5} />)}
        </g>
      )}
      <g transform={`rotate(${tilt} 0 120)`}>
        {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 128} cy={4} rx={18} ry={32} fill={`url(#gs-${id})`} />)}
        {[-1, 1].map((sd) => <circle key={`e${sd}`} cx={sd * 130} cy={38} r={6} fill={copy > 0.5 ? '#7d8796' : '#e3b341'} />)}
        <path d="M -128 -30 C -130 -162 130 -162 128 -30 C 128 82 74 160 0 170 C -74 160 -128 82 -128 -30 Z" fill={`url(#gs-${id})`} />
        {/* Fringe swept to one side. */}
        <path d="M -142 -26 C -152 -204 152 -214 142 -26 C 130 -100 94 -132 40 -140 C 10 -108 -42 -94 -92 -96 C -118 -86 -136 -60 -142 -26 Z" fill={P.hair} />
        {beanie && (
          <g>
            <path d="M -152 -84 C -152 -276 152 -276 152 -84 C 100 -112 -100 -112 -152 -84 Z" fill={mixHex(P.beanie, '#000000', 0.18)} />
            {[-100, -50, 0, 50, 100].map((x) => <path key={x} d={`M ${x * 1.2} -100 Q ${x * 0.9} -190 ${x * 0.4} -250`} stroke="#000" strokeOpacity={0.15} strokeWidth={6} fill="none" />)}
            <path d="M -162 -82 C -152 -116 152 -116 162 -82 L 160 -40 C 100 -68 -100 -68 -160 -40 Z" fill={P.beanie} />
            {Array.from({ length: 15 }).map((_, i) => { const x = -150 + i * 21.4; return <path key={i} d={`M ${x} ${-100 + Math.abs(x) * 0.1} l 0 44`} stroke="#000" strokeOpacity={0.2} strokeWidth={5} />; })}
            <circle cx={0} cy={-268} r={46} fill={mixHex(P.beanie, '#ffffff', 0.12)} stroke={mixHex(P.beanie, '#ffffff', 0.25)} strokeWidth={10} strokeDasharray="4 7" />
          </g>
        )}
        {/* Faceless: the tunnel thing's own face — smooth skin, no brows, eyes, nose or mouth. */}
        {!faceless && (<g>
        {/* Brows: lifted in the middle when she cries. */}
        {[-1, 1].map((sd) => (
          <path key={`b${sd}`} d={cry > 0 ? `M ${sd * 20} -70 Q ${sd * 52} -82 ${sd * 88} -58` : `M ${sd * 20} -62 Q ${sd * 52} -78 ${sd * 88} -62`}
            stroke={P.line} strokeWidth={6} fill="none" strokeLinecap="round" />
        ))}
        {[-1, 1].map((sd) => {
          const ex = sd * 52, ey = -18;
          if (blink) return <path key={sd} d={`M ${ex - 32} ${ey} Q ${ex} ${ey + 10} ${ex + 32} ${ey}`} stroke={P.line} strokeWidth={6} fill="none" />;
          const ix = ex + look * 11, iy = ey - 1 + lookY * 6;
          // Void eyes: the whole eye is a black hole, a pinprick of light where the pupil should be.
          if (voidEyes) return (
            <g key={sd}>
              <ellipse cx={ex} cy={ey + 24} rx={42} ry={18} fill="#1a1426" opacity={0.6} />
              <path d={`M ${ex - 38} ${ey + 2} Q ${ex} ${ey - 34} ${ex + 38} ${ey + 2} Q ${ex} ${ey + 28} ${ex - 38} ${ey + 2} Z`} fill="#000" />
              <circle cx={ix} cy={iy} r={3.5} fill="#e8eeff" />
            </g>
          );
          return (
            <g key={sd}>
              {copy > 0.3 && <ellipse cx={ex} cy={ey + 22} rx={36} ry={14} fill="#2a2440" opacity={0.35 * copy} />}
              <path d={`M ${ex - 34} ${ey} Q ${ex} ${ey - 27} ${ex + 34} ${ey} Q ${ex} ${ey + 21} ${ex - 34} ${ey} Z`} fill={P.white} />
              <circle cx={ix} cy={iy} r={irisR} fill={P.iris} />
              {copy < 0.6 && <circle cx={ix} cy={iy} r={6} fill="#050302" />}
              {copy < 0.6 && <circle cx={ix - 5} cy={iy - 6} r={4} fill="#fff" opacity={0.8} />}
              <path d={`M ${ex - 36} ${ey + 1} Q ${ex} ${ey - 29} ${ex + 36} ${ey + 1}`} stroke={P.line} strokeWidth={7} fill="none" strokeLinecap="round" />
              <path d={`M ${ex + sd * 32} ${ey - 4} l ${sd * 15} -9`} stroke={P.line} strokeWidth={5} strokeLinecap="round" />
            </g>
          );
        })}
        <path d="M -4 -4 Q -12 38 -16 50 Q 0 58 14 50" stroke="#000" strokeOpacity={0.3} strokeWidth={4} fill="none" />
        {light === 'day' && copy < 0.5 && [-1, 1].map((sd) => <ellipse key={`c${sd}`} cx={sd * 80} cy={52} rx={28} ry={18} fill={P.blush} opacity={0.22} />)}
        {/* Mouth. */}
        {lg > 0.05 ? (
          <g>
            <path d={`M -60 86 Q 0 ${96 + lg * 4} 60 86 Q 52 ${130 + lg * 26} 0 ${136 + lg * 28} Q -52 ${130 + lg * 26} -60 86 Z`} fill="#3a0f14" />
            <path d="M -54 89 Q 0 99 54 89 L 50 103 Q 0 112 -50 103 Z" fill="#f2ece4" />
          </g>
        ) : cr > 0.05 ? (
          <path d={`M -42 ${108} Q 0 ${82 - cr * 6} 42 108 Q 0 ${124 + cr * 18} -42 108 Z`} fill="#22090c" />
        ) : open > 0.05 ? (
          <ellipse cx={0} cy={100} rx={20 + open * 6} ry={5 + open * 14} fill="#2a0a0e" />
        ) : copy > 0.5 && smile > 0.5 ? (
          <g>
            <path d={`M -86 82 Q 0 ${100 + smile * 34} 86 82`} stroke={P.line} strokeWidth={6} fill="none" strokeLinecap="round" />
            <path d={`M -86 82 Q 0 ${100 + smile * 34} 86 82 Q 0 ${108 + smile * 30} -86 82 Z`} fill={P.lip} opacity={0.6} />
          </g>
        ) : (
          <path d={`M -40 94 Q 0 ${92 + smile * 30} 40 94 Q 0 ${100 + smile * 34} -40 94 Z`} fill={P.lip} stroke={P.lip} strokeWidth={4} />
        )}
        {tears > 0 && [-1, 1].map((sd) => (
          <path key={`t${sd}`} d={`M ${sd * 46} 4 Q ${sd * 54} 60 ${sd * 48} ${40 + tears * 90}`} stroke="#dbe8ff" strokeOpacity={0.7 * tears} strokeWidth={5} fill="none" strokeLinecap="round" />
        ))}
        </g>)}
        <path d="M -128 -30 C -130 -162 130 -162 128 -30 C 128 82 74 160 0 170 C -74 160 -128 82 -128 -30 Z" fill={`url(#gsh-${id})`} />
        {/* Hanging hair: she is above you, it falls toward the camera on every side of her face. */}
        {hang > 0 && (
          <g fill={P.hair} opacity={hang}>
            <path d={`M -150 -120 C -260 0 ${-300 + sway} 400 ${-420 + sway} 900 L -900 900 L -900 -900 L 900 -900 L 900 900 L ${420 + sway} 900 C ${300 + sway} 400 260 0 150 -120 C 120 -230 -120 -230 -150 -120 Z`} />
            {[-1, 1].map((sd) => <path key={`hs${sd}`} d={`M ${sd * 120} -100 C ${sd * 150} 40 ${sd * 140 + sway} 220 ${sd * 120 + sway} 420`} stroke={P.hair} strokeWidth={18} fill="none" />)}
            {/* A few strands catching the light, so the curtain of hair reads against the dark. */}
            {Array.from({ length: 10 }).map((_, i) => {
              const sd = i % 2 ? 1 : -1, k = Math.floor(i / 2), x0 = sd * (150 + k * 40);
              return <path key={`hl${i}`} d={`M ${x0} ${-150 + k * 20} C ${x0 + sd * (60 + k * 30)} 150 ${x0 + sd * (100 + k * 50) + sway} 500 ${x0 + sd * (140 + k * 70) + sway} 900`} stroke="#1f2a40" strokeWidth={3} fill="none" opacity={0.7} />;
            })}
          </g>
        )}
      </g>
    </g>
  );
};

// ---------- Dhaniram ----------

// The old gangman: Story 2's old face, under a railway cap with a brass badge, buttoned navy coat.
// eyes 'closed' = looking down; tilt bows the head; shawl wraps a grey woollen shawl over his coat.
export const Dhaniram: React.FC<{ cx: number; cy: number; s?: number; t: number; id: string; talk?: number; look?: number; eyes?: 'open' | 'wide' | 'closed'; shadow?: number; tilt?: number; shawl?: boolean }> = ({
  cx, cy, s = 1, t, id, talk = 0, look = 0, eyes = 'open', shadow = 0, tilt = 0, shawl = false,
}) => (
  <g>
    <ManFace cx={cx} cy={cy} s={s} t={t} id={id} old talk={talk} look={look} eyes={eyes} shadow={shadow} tilt={tilt} />
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <path d="M -95 250 L -40 330 L 0 270 L 40 330 L 95 250" stroke="#11151e" strokeWidth={10} fill="none" />
      {[360, 450, 540].map((y) => <circle key={y} cx={0} cy={y} r={12} fill="#b8923a" stroke="#6b5220" strokeWidth={3} />)}
      {shawl && (
        <g>
          <path d="M -330 640 C -330 420 -250 300 -120 262 C -60 300 -40 360 -50 640 Z M 330 640 C 330 420 250 300 120 262 C 60 300 40 360 50 640 Z" fill="#6d6a66" />
          {[-1, 1].map((sd) => [0, 1, 2].map((k) => <path key={`${sd}${k}`} d={`M ${sd * (300 - k * 70)} 640 C ${sd * (290 - k * 60)} 480 ${sd * (230 - k * 40)} 360 ${sd * (150 - k * 10)} 290`} stroke="#000" strokeOpacity={0.18} strokeWidth={6} fill="none" />))}
        </g>
      )}
      <g transform={`rotate(${tilt} 0 80)`}>
        <path d="M -156 -96 C -168 -236 -90 -268 0 -268 C 90 -268 168 -236 156 -96 Z" fill="#1c2232" />
        <path d="M -158 -122 L 158 -122 L 156 -92 L -156 -92 Z" fill="#10151f" />
        <path d="M -160 -96 Q 0 -54 160 -96 L 172 -80 Q 0 -20 -172 -80 Z" fill="#07090d" />
        <circle cx={0} cy={-180} r={20} fill="#b8923a" stroke="#6b5220" strokeWidth={4} />
        {shadow > 0 && <path d="M -172 -270 L 172 -270 L 172 -80 Q 0 -20 -172 -80 Z" fill="#05070b" opacity={shadow} />}
      </g>
    </g>
  </g>
);

// ---------- Hands ----------

// One toon hand, wrist at the origin, fingers toward -y. cold 0..1: pale stone-blue skin with frost.
export const Hand: React.FC<{ x: number; y: number; rot?: number; s?: number; skin?: string; line?: string; sleeve?: string; spread?: number; curl?: number; frost?: number }> = ({
  x, y, rot = 0, s = 1, skin = '#c99271', line = '#2a160e', sleeve, spread = 1, curl = 0, frost = 0,
}) => {
  const fingers = [[-48, 112], [-16, 130], [16, 124], [46, 100]] as const;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {sleeve && <rect x={-90} y={-10} width={180} height={420} rx={40} fill={sleeve} />}
      <rect x={-70} y={-150} width={140} height={160} rx={56} fill={skin} />
      {fingers.map(([fx, len], i) => {
        const a = (fx / 48) * 9 * spread, l = len * (1 - curl * 0.55);
        return <rect key={i} x={fx - 15} y={-140 - l} width={30} height={l + 30} rx={15} fill={skin} transform={`rotate(${a} ${fx} -140)`} />;
      })}
      <rect x={-95} y={-105} width={32} height={105} rx={16} fill={skin} transform={`rotate(${-38 + curl * 20} -79 0)`} />
      <path d="M -40 -60 Q 0 -40 40 -70" stroke={line} strokeOpacity={0.3} strokeWidth={4} fill="none" />
      {frost > 0 && (
        <g opacity={frost}>
          <rect x={-70} y={-150} width={140} height={160} rx={56} fill="#e8f2ff" opacity={0.35} />
          {Array.from({ length: 26 }).map((_, i) => (
            <circle key={i} cx={-60 + ((i * 37) % 120)} cy={-260 + ((i * 53) % 260)} r={2 + (i % 3)} fill="#ffffff" opacity={0.85} />
          ))}
        </g>
      )}
    </g>
  );
};

// ---------- Places & props ----------

// Snow falling across the whole frame (deterministic). wind > 0 drifts it left.
export const Snow: React.FC<{ t: number; n?: number; wind?: number; opacity?: number; fast?: number }> = ({ t, n = 70, wind = 40, opacity = 0.9, fast = 1 }) => (
  <g opacity={opacity}>
    {Array.from({ length: n }).map((_, i) => {
      const speed = (60 + ((i * 37) % 70)) * fast, r = 2 + (i % 4) * 1.3;
      const y = (((i * 263) % 1920) + t * speed) % 1980 - 30;
      const x = (((i * 457) % 1080) - t * wind + noise2D(`sn${i}`, t * 0.3, 0) * 30 + 2160) % 1080;
      return <circle key={i} cx={x} cy={y} r={r} fill={SNOW} opacity={0.5 + (i % 3) * 0.2} />;
    })}
  </g>
);

// A pine with snow on its branches. Origin = foot of the trunk.
export const Pine: React.FC<{ x: number; y: number; h: number; fill?: string; snow?: string }> = ({ x, y, h, fill = '#1d342e', snow = SNOW }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-h * 0.03} y={-h * 0.12} width={h * 0.06} height={h * 0.12} fill="#2a1d16" />
    {[0, 1, 2, 3].map((k) => {
      const w = h * (0.34 - k * 0.07), yb = -h * (0.1 + k * 0.21);
      return (
        <g key={k}>
          <path d={`M ${-w} ${yb} L 0 ${yb - h * 0.34} L ${w} ${yb} Z`} fill={fill} />
          <path d={`M ${-w * 0.8} ${yb - h * 0.04} Q 0 ${yb - h * 0.12} ${w * 0.8} ${yb - h * 0.04} L ${w * 0.4} ${yb - h * 0.08} L 0 ${yb - h * 0.16} L ${-w * 0.4} ${yb - h * 0.08} Z`} fill={snow} opacity={0.85} />
        </g>
      );
    })}
  </g>
);

// A mountain ridge across the frame: a noisy skyline from x 0..1080, filled down to `base`.
export const Ridge: React.FC<{ y: number; amp: number; seed: string; fill: string; base?: number; snowCap?: number }> = ({ y, amp, seed, fill, base = 1920, snowCap = 0 }) => {
  const xy: [number, number][] = [];
  for (let x = -40; x <= 1120; x += 40) xy.push([x, y - (noise2D(seed, x * 0.0028, 0) * 0.7 + noise2D(seed + 'b', x * 0.009, 0) * 0.3) * amp]);
  const top = xy.map(([x, yy]) => `${x} ${yy}`).join(' L ');
  const under = [...xy].reverse().map(([x, yy]) => `${x} ${yy + snowCap * (0.6 + 0.4 * noise2D(seed + 'c', x * 0.02, 0))}`).join(' L ');
  return (
    <g>
      <path d={`M -40 ${base} L ${top} L 1120 ${base} Z`} fill={fill} />
      {snowCap > 0 && <path d={`M ${top} L ${under} Z`} fill={SNOW} opacity={0.6} />}
    </g>
  );
};

// One toy-train coach (side view). Origin = top-left of the body.
const Coach: React.FC<{ x: number; y: number; w?: number; lit?: number }> = ({ x, y, w = 250, lit = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M 4 0 Q ${w / 2} -22 ${w - 4} 0 Z`} fill="#2d2f36" />
    <rect x={0} y={0} width={w} height={96} rx={10} fill="#7a1f22" />
    <rect x={0} y={20} width={w} height={36} fill="#efe3c8" />
    {Array.from({ length: 5 }).map((_, i) => <rect key={i} x={16 + i * ((w - 32) / 5)} y={24} width={(w - 32) / 5 - 10} height={28} rx={4} fill={lit ? '#ffcf7a' : '#2a3442'} />)}
    <rect x={0} y={90} width={w} height={8} fill="#1a1416" />
    {[0.18, 0.82].map((f) => <g key={f}>{[-14, 14].map((d) => <circle key={d} cx={w * f + d} cy={104} r={11} fill="#14151a" stroke="#45474f" strokeWidth={3} />)}</g>)}
  </g>
);

// The whole train heading right: a diesel engine and three coaches. Origin = engine's front-bottom.
export const ToyTrain: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => <Coach key={i} x={-230 - (i + 1) * 262} y={-108} />)}
    <g transform="translate(-230 -120)">
      <rect x={0} y={20} width={230} height={88} rx={10} fill="#1d3f6e" />
      <rect x={120} y={0} width={110} height={108} rx={12} fill="#1d3f6e" />
      <rect x={0} y={44} width={230} height={14} fill="#efe3c8" />
      <rect x={140} y={14} width={70} height={30} rx={4} fill="#2a3442" />
      <circle cx={222} cy={78} r={9} fill="#fff4c8" />
      <circle cx={222} cy={78} r={30} fill="#fff4c8" opacity={0.25 + 0.05 * Math.sin(t * 9)} />
      {[40, 190].map((cx) => <g key={cx}>{[-16, 16].map((d) => <circle key={d} cx={cx + d} cy={116} r={12} fill="#14151a" stroke="#45474f" strokeWidth={3} />)}</g>)}
    </g>
  </g>
);

// The stone portal of Tunnel 33: masonry, a black arch, the "33" plaque, snow, rails running in.
export const TunnelMouth: React.FC<{ t: number; cx?: number; cy?: number; s?: number; night?: number }> = ({ t, cx = 540, cy = 1180, s = 1, night = 0.5 }) => {
  const stone = mixHex('#7d7f86', '#2b2e36', night), dark = mixHex('#55575e', '#16181e', night);
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <defs>
        <radialGradient id="tmIn" cx="50%" cy="60%" r="60%">
          <stop offset="0%" stopColor="#000" />
          <stop offset="100%" stopColor="#0b0d12" />
        </radialGradient>
      </defs>
      <rect x={-470} y={-560} width={940} height={620} fill={stone} />
      {Array.from({ length: 12 }).map((_, r) => (
        <g key={r}>
          <path d={`M -470 ${-560 + r * 52} H 470`} stroke={dark} strokeWidth={4} />
          {Array.from({ length: 9 }).map((__, c) => <path key={c} d={`M ${-470 + c * 118 + (r % 2) * 59} ${-560 + r * 52} v 52`} stroke={dark} strokeWidth={4} />)}
        </g>
      ))}
      <path d="M -300 60 L -300 -260 A 300 300 0 0 1 300 -260 L 300 60 Z" fill="url(#tmIn)" />
      <path d="M -330 60 L -330 -260 A 330 330 0 0 1 330 -260 L 330 60" stroke={dark} strokeWidth={30} fill="none" />
      <rect x={-90} y={-640} width={180} height={100} rx={6} fill="#d8d2c2" stroke="#3a3428" strokeWidth={8} />
      <text x={0} y={-560} textAnchor="middle" fontFamily="Rozha" fontSize={84} fill="#1a1612">33</text>
      <path d="M -500 -566 Q -250 -610 0 -588 Q 250 -612 500 -566 L 500 -540 L -500 -540 Z" fill={SNOW} opacity={0.9} />
      <path d="M -520 60 L 520 60 L 700 420 L -700 420 Z" fill={mixHex('#d9e2ec', '#3a4250', night)} />
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 110} 60 L ${sd * 330} 420`} stroke="#3c3f46" strokeWidth={10} />)}
      {Array.from({ length: 6 }).map((_, i) => { const y = 70 + i * i * 11, w = 150 + i * 46; return <rect key={i} x={-w} y={y} width={w * 2} height={8 + i * 2} fill="#4a3a2e" opacity={0.8} />; })}
    </g>
  );
};
