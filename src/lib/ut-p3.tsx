// Story 5 (उतारा) Part 3 "गुड्डी" shots. Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { Smoke } from './props';
import { AMBER, Ankit, Bua, ease, FogBank, Ghoonghat, Guddi, Hand, mixHex, Ojha, RED } from './ut';
import { Zoom } from './ut-p1';

// ---------- The rooftop at dusk ----------

// Dusk over the village from Guddi's rooftop: an orange-purple sky, rooftops and water tanks, a saree
// on the line. Shared by both rooftop shots.
const Rooftop: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <defs>
      <linearGradient id={`dusk-${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#2a2448" />
        <stop offset="55%" stopColor="#8a4a5a" />
        <stop offset="100%" stopColor="#e8935a" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill={`url(#dusk-${id})`} />
    <circle cx={860} cy={1050} r={70} fill="#ffb070" opacity={0.7} />
    {[[0, 160, 220], [140, 200, 160], [330, 180, 260], [500, 220, 190], [700, 160, 240], [850, 240, 180]].map(([x, w, h], i) => (
      <g key={i}>
        <rect x={x} y={1200 - h} width={w} height={h + 200} fill="#2a1e2a" />
        {i % 2 === 0 && <rect x={x + 30} y={1200 - h - 60} width={70} height={60} rx={8} fill="#1e1620" />}
      </g>
    ))}
    <path d={`M 0 980 Q 300 1020 640 990`} stroke="#1e1620" strokeWidth={4} fill="none" />
    <path d={`M 120 994 L 140 1130 L 260 1130 L 270 1004 Z`} fill="#b3343a" opacity={0.85} transform={`skewX(${Math.sin(t * 1.2) * 3})`} />
    <rect x={0} y={1400} width={1080} height={520} fill="#6a5040" />
    <rect x={0} y={1400} width={1080} height={40} fill="#4a3428" />
    <FogBank t={t} y={1250} id={`${id}f`} opacity={0.25} spread={80} color="#e8b0a0" />
  </g>
);

// Guddi crying on the rooftop. turn 0..1: she looks away and slips out of frame (won't meet his eyes).
export const RoofGuddi: React.FC<{ t: number; talk: number; turn: number }> = ({ t, talk, turn }) => {
  const u = ease(turn);
  return (
    <g>
      <Rooftop t={t} id="rg" />
      <g transform={`translate(${u * 520} ${u * 60})`} opacity={1 - u * 0.9}>
        <Guddi cx={580} cy={980} s={1.25} t={t} id="rgg" talk={talk} cry={talk > 0 ? 0.6 : 0.3} tears={1} smile={0} look={-0.4 - u * 0.6} lookY={0.5 + u * 0.4} cloth="#c8452a" dupatta="#e0602a" />
      </g>
      <rect x={0} y={1780} width={1080} height={140} fill="#4a3428" />
    </g>
  );
};

// Ankit on the rooftop, listening, in the dusk light.
export const RoofAnkit: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Rooftop t={t} id="ra" />
    <Ankit cx={500} cy={1000} s={1.3} t={t} id="raa" pal="warm" look={0.5} />
    <rect x={58} y={1830} width={884} height={100} fill="#6a2a30" />
  </g>
);

// ---------- The Ojha's broken temple ----------

// Dusk at the edge of the village: a small broken shrine on a stone platform, a torn saffron flag,
// red cloths tied on a dead tree, the dhuni's smoke, and the Ojha sitting by his fire.
export const TempleDusk: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <Zoom z={1 + ease(p) * 0.18} cx={540} cy={1250}>
    <defs>
      <linearGradient id="tdSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#141a30" />
        <stop offset="70%" stopColor="#5a3a4a" />
        <stop offset="100%" stopColor="#a8604a" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#tdSky)" />
    <g fill="#0c0a10">
      <path d="M 880 1300 L 900 700 L 870 560 M 900 900 L 1000 760 M 890 1000 L 780 860" stroke="#0c0a10" strokeWidth={26} />
    </g>
    {[[960, 780], [800, 880], [1000, 760]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} q ${10 + i * 4} 40 ${-6} ${80 + i * 20}`} stroke={RED} strokeWidth={10} fill="none" />)}
    <rect x={0} y={1300} width={1080} height={620} fill="#1e1814" />
    <rect x={200} y={1160} width={560} height={160} fill="#4a4038" />
    <path d="M 300 1160 L 300 900 L 480 640 L 660 900 L 660 1160 Z" fill="#5a5048" />
    <path d="M 480 640 L 500 720 L 470 800 L 510 880" stroke="#1e1814" strokeWidth={6} fill="none" />
    <rect x={420} y={960} width={120} height={200} fill="#140e0c" />
    <ellipse cx={480} cy={1080} rx={36} ry={44} fill="#c3303b" opacity={0.8} />
    <path d="M 480 640 V 520" stroke="#2a2420" strokeWidth={6} />
    <path d={`M 480 524 L ${560 + Math.sin(t * 3) * 10} 540 L 520 560 L ${570 + Math.sin(t * 3 + 1) * 8} 586 L 480 590 Z`} fill="#e07a1a" />
    <circle cx={280} cy={1360} r={60} fill={AMBER} opacity={0.35 + 0.1 * Math.sin(t * 9)} />
    <Smoke x={280} y={1360} t={t} amount={0.9} id="tds" s={1.6} />
    <g transform="translate(160 1420) scale(0.55)">
      <Ojha cx={0} cy={0} s={1} t={t} id="tdo" />
    </g>
    <FogBank t={t} y={1350} id="tdf" opacity={0.35} spread={100} color="#c8a8a0" />
  </Zoom>
);

// The Ojha close in the light of his dhuni: talk, possessed (white eyes), drop (head falls).
export const OjhaClose: React.FC<{ t: number; talk: number; possessed?: number; drop?: number; z?: number }> = ({ t, talk, possessed = 0, drop = 0, z = 1 }) => {
  const fl = 0.85 + 0.15 * noise2D('ocf', t * 8, 0);
  return (
    <Zoom z={z} cx={540} cy={960}>
      <rect width={1080} height={1920} fill="#0e0a08" />
      <ellipse cx={540} cy={1900} rx={760} ry={700} fill={AMBER} opacity={0.18 * fl} />
      <Smoke x={300} y={1900} t={t} amount={0.7} id="ocs" s={2.2} />
      <Ojha cx={540} cy={900} s={1.4} t={t} id="oc" talk={talk} possessed={possessed} drop={drop} />
      <rect width={1080} height={1920} fill="#2a0a04" opacity={0.12} />
    </Zoom>
  );
};

// ---------- The ash circle ----------

// From above: Ankit sitting cross-legged in a ring of ash on the temple floor; seven lemons on the
// ring turn black one by one, starting right behind him (black 0..7); a diya before him whose flame
// turns black (dark 0..1).
export const AshCircle: React.FC<{ t: number; black: number; dark: number; ankit?: boolean; after?: number }> = ({ t, black, dark, ankit = true, after = 0 }) => {
  const order = [6, 5, 0, 4, 1, 3, 2]; // lemon index around the ring, behind him first, then sweeping round
  return (
    <g>
      <rect width={1080} height={1920} fill="#2a241e" />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M 0 ${i * 170} H 1080 M ${(i * 290) % 1080} ${i * 170} V ${i * 170 + 170}`} stroke="#1a1612" strokeWidth={6} opacity={0.6} />)}
      <ellipse cx={540} cy={980} rx={1000} ry={900} fill={AMBER} opacity={0.08 * (1 - dark)} />
      <circle cx={540} cy={960} r={380} fill="none" stroke="#b8b2a8" strokeWidth={34} opacity={0.85} />
      <circle cx={540} cy={960} r={380} fill="none" stroke="#e0dcd4" strokeWidth={10} opacity={0.6} strokeDasharray="30 18" />
      {Array.from({ length: 7 }).map((_, i) => {
        const a = -Math.PI / 2 + (i / 7) * Math.PI * 2, x = 540 + Math.cos(a) * 380, y = 960 + Math.sin(a) * 380;
        const k = order.indexOf(i), b = Math.max(0, Math.min(1, black - k));
        return (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={40} ry={32} fill={mixHex('#e9d24a', '#0a0806', b)} />
            {b > 0.3 && <ellipse cx={x} cy={y} rx={52} ry={44} fill="#000" opacity={0.25 * b} />}
            {[-30, 20, 70].map((d) => <path key={d} d={`M ${x} ${y} l ${Math.cos((d * Math.PI) / 180) * 52} ${Math.sin((d * Math.PI) / 180) * 52}`} stroke="#c9ccd2" strokeWidth={3} />)}
          </g>
        );
      })}
      {ankit && (
        <g>
          <ellipse cx={540} cy={1040} rx={210} ry={120} fill="#1e1018" />
          {[-1, 1].map((sd) => <ellipse key={sd} cx={540 + sd * 120} cy={1110} rx={110} ry={56} fill="#1a1e2a" />)}
          <ellipse cx={540} cy={960} rx={190} ry={110} fill="#6a2a30" />
          <circle cx={540} cy={900} r={92} fill="#0b0807" />
          <path d="M 470 860 Q 540 830 610 860" stroke="#1e1612" strokeWidth={6} fill="none" />
        </g>
      )}
      {/* The diya in front of him. */}
      <g transform="translate(540 1240)">
        <path d="M -50 0 Q 0 38 50 0 Q 30 -12 0 -12 Q -30 -12 -50 0 Z" fill="#7a3a1e" />
        <path d={`M 22 -10 C 12 -26 16 -52 22 ${-74 - Math.sin(t * 9) * 4} C 28 -52 32 -26 22 -10 Z`} fill={mixHex('#ffcf6a', '#050304', dark)} />
        {dark > 0.3 && <circle cx={22} cy={-40} r={60} fill="#000" opacity={0.4 * dark} />}
      </g>
      {after > 0 && (
        <g opacity={after}>
          <g transform="translate(540 960) rotate(-12)">
            {[[0, 0, 22, 38], [-4, -44, 16, 14]].map(([x, y, rx, ry], i) => <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry} fill="#c8102e" />)}
            {[[-14, -66, 7], [-3, -70, 6], [8, -68, 5.5], [16, -62, 5], [22, -52, 4.5]].map(([x, y, r], i) => <circle key={`t${i}`} cx={x} cy={y} r={r} fill="#c8102e" />)}
          </g>
          {/* The Ojha, fallen across the edge of the ring. */}
          <g transform="translate(180 1520) rotate(-30)">
            <ellipse cx={0} cy={0} rx={240} ry={110} fill="#8a2a14" />
            <circle cx={-250} cy={-10} r={74} fill="#b8b1a4" />
            <ellipse cx={-280} cy={-10} rx={40} ry={56} fill="#7a5a44" />
          </g>
        </g>
      )}
      <rect width={1080} height={1920} fill="#000" opacity={0.15 + dark * 0.35} />
    </g>
  );
};

// His wrist, the chunri bruise on it, in the Ojha's old bony grip; firelight. jitter 0 = a calm hold.
export const WristGrab: React.FC<{ t: number; jitter?: number }> = ({ t, jitter = 1 }) => {
  const jx = noise2D('wgj', t * 30, 0) * 6 * jitter;
  return (
    <g>
      <rect width={1080} height={1920} fill="#120c08" />
      <ellipse cx={540} cy={1500} rx={700} ry={600} fill={AMBER} opacity={0.16} />
      <path d="M -100 1150 C 300 1080 600 1050 1180 1000 L 1180 1280 C 600 1300 300 1340 -100 1420 Z" fill="#a87458" />
      <path d="M 430 1060 C 440 1150 446 1230 446 1290 L 560 1270 C 556 1210 546 1130 530 1050 Z" fill="#a8182a" opacity={0.75} />
      <g transform={`translate(${jx} 0)`}>
        <Hand x={520} y={760} rot={180} s={1.7} skin="#8a6a50" line="#2a1608" sleeve="#8a2a14" spread={1.1} curl={0.75} />
        {[[-48, 112], [-16, 130], [16, 124], [46, 100]].map(([fx], i) => <circle key={i} cx={520 - fx * 1.7} cy={760 + 330 - i * 4} r={8} fill="#3a2a1e" />)}
      </g>
    </g>
  );
};

// ⚡ The Ojha's face right at him, eyes white, laughing with her laugh.
export const OjhaJump: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill="#080404" />
    <Ojha cx={540 + noise2D('ojx', t * 25, 0) * 16} cy={860} s={2.9 + ease(p) * 0.4} t={t} id="oj" possessed={1} scream={0.8} />
    <rect width={1080} height={1920} fill="#3a0404" opacity={0.2} />
  </g>
);

// ---------- Home ----------

// Bua's pooja thaali: a brass plate, a diya, roli, rice, incense — and the black thread with its
// little silver ghungroos, one knot empty. zoom 0..1 moves onto the empty knot.
export const Thaali: React.FC<{ t: number; zoom: number }> = ({ t, zoom }) => {
  const z = ease(zoom);
  return (
    <Zoom z={1 + z * 1.1} cx={540 + z * 170} cy={1080 + z * 120}>
      <rect width={1080} height={1920} fill="#2a1a12" />
      <ellipse cx={540} cy={1100} rx={900} ry={760} fill={AMBER} opacity={0.12} />
      <circle cx={540} cy={1080} r={420} fill="#b8862a" />
      <circle cx={540} cy={1080} r={390} fill="#d8a83a" />
      <circle cx={540} cy={1080} r={390} fill="none" stroke="#8a5a1a" strokeWidth={8} strokeDasharray="14 10" />
      <g transform="translate(400 940)">
        <path d="M -70 0 Q 0 50 70 0 Q 40 -16 0 -16 Q -40 -16 -70 0 Z" fill="#7a3a1e" />
        <path d={`M 34 -14 C 20 -34 26 -64 34 ${-90 - Math.sin(t * 8) * 5} C 42 -64 48 -34 34 -14 Z`} fill="#ffcf6a" />
      </g>
      <circle cx={660} cy={900} r={60} fill="#c3121b" />
      <circle cx={420} cy={1180} r={70} fill="#f2ecd8" />
      {Array.from({ length: 30 }).map((_, i) => <ellipse key={i} cx={400 + (i * 37) % 60} cy={1160 + (i * 23) % 50} rx={5} ry={3} fill="#e8e0c8" />)}
      <path d="M 300 1250 L 520 1180" stroke="#5a3a1e" strokeWidth={5} />
      <path d="M 520 1180 l 6 -2" stroke="#ff7a2a" strokeWidth={8} />
      {/* The black thread: three ghungroos and one empty knot. */}
      <path d="M 560 1240 C 640 1200 720 1220 800 1180 C 860 1150 900 1160 940 1130" stroke="#050505" strokeWidth={6} fill="none" />
      {[[620, 1214], [690, 1214], [770, 1192]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r={20} fill="#c9ccd2" />
          <circle cx={-6} cy={-7} r={6} fill="#ffffff" opacity={0.8} />
          <path d="M -17 5 H 17" stroke="#6a6e76" strokeWidth={4} />
        </g>
      ))}
      <g transform="translate(850 1158)">
        <circle r={10} fill="#050505" />
        <path d="M -6 6 L 4 22 M 6 6 L -2 20" stroke="#050505" strokeWidth={3} />
      </g>
    </Zoom>
  );
};

// Bua in the doorway, lantern light from the side, far too calm. Behind her the stairs go up into the
// dark; show 0..1 = the ghoonghat on the stairs.
export const BuaDoor: React.FC<{ t: number; talk: number; show: number; p: number }> = ({ t, talk, show, p }) => (
  <Zoom z={1 + ease(p) * 0.12} cx={540} cy={900}>
    <rect width={1080} height={1920} fill="#0a0806" />
    <rect x={150} y={260} width={780} height={1660} fill="#120e0c" />
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={560 + i * 46} y={760 - i * 70} width={260} height={30} fill="#1e1814" />)}
    {show > 0 && <g opacity={show}><Ghoonghat cx={820} cy={420} s={0.6} t={t} id="bdg" light={0.5} tilt={-20} /></g>}
    <rect x={150} y={260} width={780} height={1660} fill="none" stroke="#3a2a1e" strokeWidth={40} />
    <Bua cx={460} cy={980} s={1.25} t={t} id="bdb" light="candle" talk={talk} smile={0} look={0.1} />
    <ellipse cx={0} cy={1100} rx={500} ry={800} fill={AMBER} opacity={0.12} />
    <rect width={1080} height={1920} fill="#000" opacity={0.15} />
  </Zoom>
);
