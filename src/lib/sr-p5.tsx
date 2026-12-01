// Story 4 (सुरंग 33) Part 5 "एक अंदर, एक बाहर" (finale) shots. Each returns SVG for a 1080x1920 frame.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { ManFace } from './kp-people';
import { GirlFace, Hand, INK, mixHex, Snow, SNOW, TunnelMouth } from './sr';

const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);
const MONO = 'Consolas, "Courier New", monospace';

// A woman's silhouette, standing. Origin = feet.
const WomanShape: React.FC<{ x: number; y: number; s: number; fill: string; rim?: string }> = ({ x, y, s, fill, rim }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -58 0 L -50 -300 C -90 -320 -104 -450 -84 -520 C -70 -560 -40 -566 -30 -586 C -64 -620 -64 -700 -40 -730 C -20 -756 20 -756 40 -730 C 64 -700 64 -620 30 -586 C 40 -566 70 -560 84 -520 C 104 -450 90 -320 50 -300 L 58 0 Z"
      fill={fill} stroke={rim} strokeWidth={rim ? 4 : 0} />
    <path d="M -40 -720 C -90 -660 -96 -560 -80 -500 M 40 -720 C 90 -660 96 -560 80 -500" stroke={fill} strokeWidth={22} fill="none" />
  </g>
);

// A man's silhouette, standing. Origin = feet.
const ManShape: React.FC<{ x: number; y: number; s: number; fill: string; rim?: string }> = ({ x, y, s, fill, rim }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -64 0 L -58 -330 C -110 -350 -124 -500 -100 -580 C -84 -630 -44 -640 -34 -660 C -66 -700 -62 -780 0 -790 C 62 -780 66 -700 34 -660 C 44 -640 84 -630 100 -580 C 124 -500 110 -350 58 -330 L 64 0 Z"
      fill={fill} stroke={rim} strokeWidth={rim ? 4 : 0} />
  </g>
);

// ---------- In the dark ----------

// Two of her in the dark, one on each side, barely there. left/right 0..1 = which one is speaking.
export const TwoInDark: React.FC<{ t: number; left: number; right: number }> = ({ t, left, right }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <WomanShape x={250} y={1700} s={1.4} fill="#020306" rim={mixHex('#05070c', '#3a4a66', 0.3 + left * 0.7)} />
    <WomanShape x={830} y={1700} s={1.4} fill="#020306" rim={mixHex('#05070c', '#3a4a66', 0.3 + right * 0.7)} />
    <circle cx={540} cy={2000} r={300} fill="#1a2232" opacity={0.3} />
  </g>
);

// His phone in his hand: 1% in red, the torch button. tap 0..1 presses it.
export const PhoneOnePercent: React.FC<{ t: number; tap: number }> = ({ t, tap }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <g transform="translate(540 1000) rotate(-4)">
      <rect x={-300} y={-560} width={600} height={1120} rx={70} fill="#0d0f14" />
      <rect x={-276} y={-536} width={552} height={1072} rx={54} fill="#0f1626" />
      <rect x={-130} y={-420} width={210} height={100} rx={16} fill="none" stroke="#ff3b3b" strokeWidth={12} />
      <rect x={80} y={-392} width={20} height={44} fill="#ff3b3b" />
      <rect x={-116} y={-406} width={16} height={72} fill="#ff3b3b" opacity={(t * 2) % 1 < 0.5 ? 1 : 0.15} />
      <text x={0} y={-180} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={120} fill="#ff3b3b">1%</text>
      <circle cx={0} cy={220} r={130 - tap * 10} fill={tap > 0.5 ? '#f2f6ff' : '#2a3448'} />
      <path d="M -26 140 h 52 l -10 70 h -32 Z M -16 210 h 32 v 90 h -32 Z" fill={tap > 0.5 ? '#0f1626' : '#cfd8e6'} />
      <text x={0} y={420} textAnchor="middle" fontFamily={MONO} fontSize={40} fill="#8a96ad">FLASHLIGHT</text>
    </g>
    <Hand x={760} y={1880} rot={-25} s={1.5} skin="#7d6150" sleeve="#141922" spread={0.6} curl={0.6} />
  </g>
);

// The one flash, frozen: wet tunnel wall, two Dishus. Her (left) throws a shadow on the stone; the
// other (right) throws none, and for that frame her face is blank skin.
export const FlashFreeze: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const k = 1 - ease(p) * 0.45;
  return (
    <g>
      <rect width={1080} height={1920} fill={mixHex('#2a2e36', '#d9dde3', k)} />
      {Array.from({ length: 14 }).map((_, r) => (
        <g key={r}>
          <path d={`M 0 ${r * 140} H 1080`} stroke={mixHex('#151820', '#9aa2ad', k)} strokeWidth={6} />
          {Array.from({ length: 5 }).map((__, c) => <path key={c} d={`M ${c * 240 + (r % 2) * 120} ${r * 140} v 140`} stroke={mixHex('#151820', '#9aa2ad', k)} strokeWidth={6} />)}
        </g>
      ))}
      {/* Her shadow, thrown up and to the left on the stone by the flash. */}
      <g transform="translate(170 860) scale(1.3) skewX(-14)" opacity={0.8 * k}>
        <ellipse cx={0} cy={0} rx={170} ry={210} fill="#1e2128" />
        <path d="M -300 760 C -290 470 -190 300 -80 270 L 80 270 C 190 300 290 470 300 760 Z" fill="#1e2128" />
      </g>
      <GirlFace cx={300} cy={1020} s={0.95} t={t} id="ffl" light="day" cry={0.6} tears={0.8} look={0.5} />
      <GirlFace cx={810} cy={1020} s={0.95} t={t} id="ffr" light="day" copy={1} faceless />
    </g>
  );
};

// His hand and hers, both warm this time.
export const WarmHands: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const g = ease(p);
  return (
    <g>
      <rect width={1080} height={1920} fill="#0b0d12" />
      <circle cx={540} cy={1060} r={420} fill="#ffb47a" opacity={0.08} />
      <Hand x={1000 - 230} y={1060} rot={-90} s={1.3} skin="#b98463" line="#1b1410" sleeve="#141922" spread={0.8} />
      <Hand x={-220 + 330 + g * 270} y={1045} rot={90} s={1.25} skin="#d09a72" line="#2a160e" sleeve="#2b3f5f" spread={0.6} curl={g * 0.9} />
    </g>
  );
};

// Real Dishu in the dark, crying and laughing at once.
export const RealDishu: React.FC<{ t: number; laugh: number }> = ({ t, laugh }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <GirlFace cx={540} cy={900} s={1.6} t={t} id="rd" light="phone" laugh={laugh} cry={laugh > 0 ? 0 : 0.5} tears={1} look={0.2} />
  </g>
);

// Running for the mouth: the arch of dawn light grows, hands reach from the walls.
export const RunToLight: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const k = ease(p), r = 120 + k * 420, bob = Math.sin(t * 14) * 18;
  return (
    <g transform={`translate(0 ${bob})`}>
      <rect width={1080} height={1920} fill={INK} />
      <path d={`M ${540 - r} ${1100 + r * 0.3} L ${540 - r} ${1100 - r * 0.5} A ${r} ${r} 0 0 1 ${540 + r} ${1100 - r * 0.5} L ${540 + r} ${1100 + r * 0.3} Z`} fill="#f2dfe6" />
      <circle cx={540} cy={1000} r={r * 1.6} fill="#ffd9c0" opacity={0.15} />
      {Array.from({ length: 8 }).map((_, i) => {
        const sd = i % 2 ? 1 : -1, y = 600 + i * 150, reach = 0.5 + 0.5 * Math.abs(noise2D(`rh${i}`, t * 2, 0));
        return <g key={i} opacity={0.5}><Hand x={540 + sd * (620 - reach * 120)} y={y} rot={sd * -80} s={0.9} skin="#9fb0c6" line="#1b2232" spread={1.3} /></g>;
      })}
    </g>
  );
};

// His ankle, a step from the light, and a pale hand closing on it out of the dark.
export const AnkleGrab: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const g = ease(p);
  return (
    <g>
      <rect width={1080} height={1920} fill="#0b0d12" />
      <rect x={0} y={0} width={1080} height={900} fill="#f2dfe6" opacity={0.85} />
      <rect x={0} y={1500} width={1080} height={420} fill="#141820" />
      <rect x={430} y={600} width={170} height={760} rx={50} fill="#1b2433" />
      <path d="M 400 1330 L 640 1330 L 700 1470 L 380 1470 Z" fill="#2a1a12" />
      <g opacity={0.3 + g * 0.7}><Hand x={-120 + g * 380} y={1260} rot={80} s={1.3} skin="#c9d6e6" line="#1b2232" curl={g * 0.85} spread={0.6} frost={0.6} /></g>
    </g>
  );
};

// In the mouth of the tunnel: she has turned back, reaching for him; he pushes her out into the light.
export const PushOut: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const k = ease(p);
  return (
    <g>
      <rect width={1080} height={1920} fill="#05070c" />
      <path d="M 200 1600 L 200 900 A 340 340 0 0 1 880 900 L 880 1600 Z" fill="#f2dfe6" />
      <circle cx={540} cy={1000} r={600} fill="#ffd9c0" opacity={0.12} />
      <WomanShape x={560 + k * 120} y={1600 - k * 30} s={0.95 - k * 0.25} fill="#141a26" />
      <path d={`M ${560 + k * 120 - 60} ${1100} L ${360} ${1180 - k * 40}`} stroke="#141a26" strokeWidth={30} strokeLinecap="round" opacity={1 - k * 0.8} />
      <ManShape x={300} y={1900} s={1.5} fill="#020306" />
      <path d={`M 360 1050 L ${470 + k * 80} ${1040 - k * 20}`} stroke="#020306" strokeWidth={60} strokeLinecap="round" />
      <path d="M 0 1920 L 0 300 Q 540 0 1080 300 L 1080 1920 Z" fill="none" stroke="#05070c" strokeWidth={200} />
    </g>
  );
};

// Dishu outside in the light, turned back to the tunnel, screaming his name.
export const DishuScream: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#e8d6dc" />
    <rect x={0} y={1300} width={1080} height={620} fill={SNOW} />
    <GirlFace cx={540} cy={860} s={1.5} t={t} id="dsc" light="day" cry={1} tears={1} lookY={-0.2} />
    <Snow t={t} n={30} wind={10} opacity={0.5} />
  </g>
);

// Sunrise at the tunnel mouth: she sits in the snow, crying. The arch behind her is black.
export const DishuKneel: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <defs>
      <linearGradient id="p5Dawn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#c99aa6" />
        <stop offset="100%" stopColor="#f3d6c4" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#p5Dawn)" />
    <g transform={`translate(540 1300) scale(${1 + ease(p) * 0.08}) translate(-540 -1300)`}>
      <TunnelMouth t={t} cx={540} cy={1260} s={1.0} night={0.1} />
      <GirlFace cx={540} cy={1360} s={0.8} t={t} id="dk" light="day" cry={1} tears={1} lookY={0.6} />
    </g>
    <Snow t={t} n={30} wind={10} opacity={0.5} />
  </g>
);

// The black arch — and footsteps: a figure taking shape in the dark, walking out (p 0..1).
export const MouthSteps: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const k = ease(p);
  return (
    <g>
      <rect width={1080} height={1920} fill="#c99aa6" />
      <g transform="translate(540 1200) scale(1.9) translate(-540 -1200)"><TunnelMouth t={t} cx={540} cy={1260} s={1.0} night={0.1} /></g>
      <g opacity={k}><ManShape x={540} y={1650} s={0.5 + k * 0.4} fill="#020306" rim={mixHex('#020306', '#f3d6c4', k * 0.6)} /></g>
    </g>
  );
};

// "Apvarg" walks out into the sunrise, brushing snow off his jacket, smiling. Warm voice, warm face.
export const ApvargOut: React.FC<{ t: number; talk: number }> = ({ t, talk }) => (
  <g>
    <rect width={1080} height={1920} fill="#d9b2b8" />
    <g transform="translate(540 1200) scale(1.9) translate(-540 -1200)"><TunnelMouth t={t} cx={540} cy={1260} s={1.0} night={0.1} /></g>
    <ManFace cx={540} cy={900} s={1.25} t={t} id="apo" talk={talk} smile={talk ? 0 : 0.8} look={0} />
    <Snow t={t} n={20} wind={5} opacity={0.6} />
  </g>
);

// The hug at the tunnel mouth, long sunrise shadows on the snow — hers. Only hers.
export const HugShadows: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#d9b2b8" />
    <rect x={0} y={1200} width={1080} height={720} fill="#f3e4dc" />
    <g transform="translate(540 1000) scale(0.9) translate(-540 -1000)"><TunnelMouth t={t} cx={540} cy={1200} s={1.0} night={0.15} /></g>
    <path d="M 470 1500 L 120 1820 L 210 1860 L 520 1505 Z" fill="#6a5a66" opacity={0.6} />
    <WomanShape x={490} y={1500} s={0.75} fill="#2a1f22" />
    <ManShape x={580} y={1500} s={0.8} fill="#1a1416" />
    <Snow t={t} n={20} wind={5} opacity={0.5} />
  </g>
);

// The toy train home: the two of them side by side, her head on his shoulder.
export const TrainSeats: React.FC<{ t: number; dark: number }> = ({ t, dark }) => (
  <g>
    <rect width={1080} height={1920} fill="#5a3a24" />
    {Array.from({ length: 13 }).map((_, i) => <rect key={i} x={i * 86} y={0} width={6} height={1920} fill="#000" opacity={0.22} />)}
    <rect x={60} y={260} width={960} height={460} rx={30} fill="#dfe7ef" />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={((i * 200 - t * 260) % 1300 + 1300) % 1300 - 120} y={420} width={60} height={260} fill="#24403a" opacity={0.8} />)}
    <rect x={60} y={260} width={960} height={460} rx={30} fill="none" stroke="#2b1c12" strokeWidth={22} />
    <rect x={40} y={1000} width={1000} height={700} rx={40} fill="#2f4a6b" />
    <ManFace cx={680} cy={900} s={0.95} t={t} id="tsa" smile={0.5} look={0} />
    <GirlFace cx={380} cy={960} s={0.9} t={t} id="tsd" light="day" smile={0.4} tilt={14} look={0.6} />
    <rect width={1080} height={1920} fill="#000" opacity={dark} />
  </g>
);

// In the train's tunnel, in the dark: her warm hand holding his — his is the pale, frosted one now.
export const ClaspSwap: React.FC<{ t: number; p: number }> = ({ t, p }) => {
  const g = ease(p);
  return (
    <g>
      <rect width={1080} height={1920} fill="#05070c" />
      <Hand x={1000 - 230} y={1060} rot={-90} s={1.3} skin="#c4d4ea" line="#1b2232" sleeve="#141922" spread={0.8} frost={0.8} />
      <Hand x={-220 + 330 + g * 270} y={1045} rot={90} s={1.25} skin="#d09a72" line="#2a160e" sleeve="#2b3f5f" spread={0.6} curl={g * 0.9} />
    </g>
  );
};

// Her face in the dark carriage, barely there, puzzled.
export const DishuConfused: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#05070c" />
    <g opacity={0.6}><GirlFace cx={540} cy={900} s={1.5} t={t} id="dcn" light="dark" smile={0.1} look={0.7} lookY={0.3} /></g>
  </g>
);

// Light floods back into the carriage. On the wall: her shadow — and next to it, nothing. He turns
// to the camera and smiles; at the end his eyes catch the light like an animal's.
export const TrainShadows: React.FC<{ t: number; light: number; turn: number }> = ({ t, light, turn }) => (
  <g>
    <rect width={1080} height={1920} fill={mixHex('#05070c', '#d9b28a', ease(light))} />
    <g opacity={ease(light)}>
      {Array.from({ length: 13 }).map((_, i) => <rect key={i} x={i * 86} y={0} width={6} height={1920} fill="#000" opacity={0.18} />)}
      <g transform="translate(320 760) scale(1.1)" opacity={0.45}>
        <ellipse cx={0} cy={0} rx={140} ry={175} fill="#4a3020" />
        <path d="M -270 640 C -260 400 -170 260 -70 240 L 70 240 C 170 260 260 400 270 640 Z" fill="#4a3020" />
      </g>
      <rect x={40} y={1260} width={1000} height={660} rx={40} fill="#2f4a6b" />
      <GirlFace cx={300} cy={1140} s={0.75} t={t} id="tsg" light="day" smile={0.5} tilt={12} look={0.6} />
      <ManFace cx={720} cy={1080} s={0.9} t={t} id="tsm" smile={ease(turn)} look={-0.5 + ease(turn) * 0.5} eyes={turn > 0.95 ? 'shine' : 'open'} />
    </g>
  </g>
);

// The real Apvarg, inside Tunnel 33: a pale face among the ones waiting in the dark. p brings him up out of it.
export const ApvargInTunnel: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <path d="M 0 1920 L 0 420 Q 540 40 1080 420 L 1080 1920 Z" fill="#080b12" />
    {[[200, 1500, 0.85], [880, 1520, 0.9], [330, 1260, 0.55], [760, 1250, 0.55], [460, 1170, 0.4], [640, 1160, 0.4]].map(([x, y, s], i) => (
      <ManShape key={i} x={x} y={y} s={s} fill="#020306" rim={mixHex('#05070c', '#3a4a66', 0.35)} />
    ))}
    <g opacity={ease(p)}>
      <ManFace cx={540} cy={960} s={1.2} t={t} id="ait" pal="phone" eyes="open" look={0} shadow={0.25} />
    </g>
    <Snow t={t} n={10} wind={0} opacity={0.15} />
  </g>
);

// ⚡ The thing's own face: no eyes, no nose, no mouth. Smooth stone-grey skin, filling the screen.
export const Faceless: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill="#05070c" />
    <GirlFace cx={540} cy={940} s={3.0 + ease(p) * 0.6} t={t} id="fcl" light="phone" copy={1} faceless hang={1} body={false} />
  </g>
);
