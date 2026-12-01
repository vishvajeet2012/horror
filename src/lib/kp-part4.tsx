// Story 2 Part 4 props: the trapdoor under the dry fountain, the spiral stairs with wooden hands, the
// stairs behind him on Sunny's screen, the workshop under the haveli and its half-made people, the
// register, the video page, twenty lakh wrists, and the Sutradhar's shadow.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { FONT } from './fonts';
import { ManFace } from './kp-people';
import { Kathputli } from './kp-puppets';
import { AbhayRoomNV } from './kp-places';

const WOOD = '#8a5a33', WOOD_D = '#5a3a1c';

// A carved wooden hand sticking out of a wall, fingers spread. rot in degrees.
const WoodHand: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-30} y={0} width={60} height={110} fill={WOOD_D} />
    <ellipse cx={0} cy={-10} rx={52} ry={48} fill={WOOD} />
    {[-40, -14, 12, 38].map((dx, i) => <path key={i} d={`M ${dx * 0.8} -40 L ${dx * 1.7} ${-130 + Math.abs(dx) * 0.6}`} stroke={WOOD} strokeWidth={20 - i} strokeLinecap="round" />)}
    <path d="M 46 -10 L 100 -50" stroke={WOOD} strokeWidth={20} strokeLinecap="round" />
    {[-40, -14, 12, 38].map((dx, i) => <circle key={`k${i}`} cx={dx * 1.2} cy={-80 + Math.abs(dx) * 0.3} r={4} fill={WOOD_D} />)}
  </g>
);

// Under the dry fountain: a wooden hatch tied shut with red threads, now open on a black stairwell.
export const Trapdoor: React.FC<{ t: number; open: number }> = ({ t, open }) => (
  <g>
    <defs>
      <radialGradient id="tdMoon" cx="40%" cy="30%" r="80%">
        <stop offset="0%" stopColor="#4a4a68" />
        <stop offset="100%" stopColor="#0a0a12" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#tdMoon)" />
    {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={0} y1={300 + i * 220} x2={1080} y2={260 + i * 220} stroke="#000" strokeWidth={5} opacity={0.35} />)}
    <ellipse cx={540} cy={560} rx={460} ry={130} fill="#5a5a70" opacity={0.6} />
    <ellipse cx={540} cy={540} rx={400} ry={100} fill="#16161e" />
    <rect x={300} y={900} width={480} height={560} fill="#020203" />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${330 + i * 30} ${960 + i * 70} L ${750 - i * 20} ${980 + i * 70}`} stroke="#2a2a34" strokeWidth={10} opacity={1 - i * 0.15} />)}
    <g transform={`rotate(${-open * 100} 300 1180)`}>
      <rect x={300} y={900} width={480} height={560} fill="#3a2414" stroke="#1a0c06" strokeWidth={10} />
      {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={300 + i * 96} y1={900} x2={300 + i * 96} y2={1460} stroke="#2a1a0e" strokeWidth={5} />)}
      <circle cx={540} cy={1180} r={46} fill="none" stroke="#7a7068" strokeWidth={12} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${480 + i * 6} ${1150 + i * 10} q 60 -30 120 6`} stroke="#c4121b" strokeWidth={4} fill="none" />)}
    </g>
    {[0, 1, 2].map((i) => <path key={`cut${i}`} d={`M ${560 + i * 30} 1420 q 10 50 -6 90`} stroke="#c4121b" strokeWidth={3} fill="none" opacity={open} />)}
  </g>
);

// Looking down the spiral stairwell: rings of stone steps narrowing into black, and at every turn a
// wooden hand reaching out of the wall. descend 0..1 sinks the camera.
export const SpiralStairs: React.FC<{ t: number; descend: number }> = ({ t, descend }) => {
  const rings = 9;
  return (
    <g>
      <rect width={1080} height={1920} fill="#050506" />
      <g transform={`translate(540 980) rotate(${descend * 140}) scale(${1 + descend * 0.8})`}>
        {Array.from({ length: rings }).map((_, i) => {
          const k = i / rings, r = 900 * Math.pow(0.72, i), c = Math.round(80 - k * 70);
          return (
            <g key={i}>
              <circle r={r} fill={`rgb(${c},${c - 4},${c - 10})`} />
              {Array.from({ length: 10 }).map((__, j) => {
                const a = (j / 10) * Math.PI * 2 + i * 0.3;
                return <line key={j} x1={Math.cos(a) * r * 0.72} y1={Math.sin(a) * r * 0.72} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke="#000" strokeWidth={4} opacity={0.5} />;
              })}
              {i % 2 === 0 && i < rings - 2 && (() => {
                const a = i * 1.3 + 0.6;
                return <WoodHand x={Math.cos(a) * r * 0.9} y={Math.sin(a) * r * 0.9} s={Math.max(0.2, r / 700)} rot={(a * 180) / Math.PI + 90} />;
              })()}
            </g>
          );
        })}
        <circle r={60} fill="#000" />
      </g>
      <rect width={1080} height={1920} fill="#000" opacity={0.25 + noise2D('ss', t * 3, 0) * 0.05} />
    </g>
  );
};

// Sunny's view of the call: the stairs behind Abhay, and someone tall coming down them.
export const StairsBehind: React.FC<{ t: number; figure: number; frame: number }> = ({ t, figure }) => (
  <g>
    <rect width={1080} height={1920} fill="#08080a" />
    {Array.from({ length: 12 }).map((_, i) => {
      const k = i / 12, y = 1920 - 1500 * Math.pow(k, 0.8), w = 1100 - 700 * k, h = 130 * (1 - k * 0.8);
      const c = Math.round(60 - k * 50);
      return <rect key={i} x={540 - w / 2} y={y - h} width={w} height={h} fill={`rgb(${c},${c},${c + 6})`} stroke="#000" strokeWidth={3} />;
    })}
    <g opacity={figure} fill="#020203">
      <rect x={480} y={520} width={120} height={360} rx={40} />
      <ellipse cx={540} cy={470} rx={48} ry={60} />
      <path d="M 492 430 Q 540 360 588 430 L 596 410 Q 540 330 484 410 Z" />
      <path d="M 490 560 C 430 640 410 760 400 900" stroke="#020203" strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d="M 590 560 C 650 640 670 760 680 900" stroke="#020203" strokeWidth={30} fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${400 + k * 6} 900 l ${-6 + k * 4} 110`} stroke="#020203" strokeWidth={8} strokeLinecap="round" />)}
      {[0, 1, 2, 3].map((k) => <path key={`r${k}`} d={`M ${680 - k * 6} 900 l ${6 - k * 4} 110`} stroke="#020203" strokeWidth={8} strokeLinecap="round" />)}
      <circle cx={524} cy={466} r={4} fill="#e8e0d0" /><circle cx={556} cy={466} r={4} fill="#e8e0d0" />
    </g>
    <rect width={1080} height={1920} fill="#1a2a1a" opacity={0.25} />
  </g>
);

// A half-made person hanging from the beams: a wooden body, real face. Used in rows in the workshop.
const HalfMade: React.FC<{ t: number; x: number; y: number; s: number; id: string; paint: number; hair?: string; op?: number }> = ({ t, x, y, s, id, paint, hair, op = 1 }) => (
  <g opacity={op} transform={`rotate(${noise2D(`hm${id}`, t * 0.2, 0) * 2} ${x} ${y - 400 * s})`}>
    <line x1={x} y1={y - 180 * s} x2={x} y2={y - 1400} stroke="#d9cfb6" strokeWidth={2} opacity={0.4} />
    <path d={`M ${x - 110 * s} ${y + 60 * s} L ${x + 110 * s} ${y + 60 * s} L ${x + 90 * s} ${y + 520 * s} L ${x - 90 * s} ${y + 520 * s} Z`} fill={WOOD} stroke={WOOD_D} strokeWidth={4} />
    {[-1, 1].map((sd) => <rect key={sd} x={x + sd * 120 * s - 20 * s} y={y + 70 * s} width={40 * s} height={380 * s} rx={16 * s} fill={WOOD} stroke={WOOD_D} strokeWidth={3} />)}
    <circle cx={x} cy={y + 290 * s} r={10 * s} fill={WOOD_D} />
    <ManFace cx={x} cy={y - 60 * s} s={0.8 * s} t={t} id={id} paint={paint} headOnly long={hair} eyes="open" />
  </g>
);

// The workshop under the haveli: a long low hall, diyas lighting themselves along the walls (lamps
// 0..1), benches, tools, shavings, and half-made people hanging from the beams.
export const Workshop: React.FC<{ t: number; lamps: number; people?: number }> = ({ t, lamps, people = 1 }) => {
  const VPX = 540, VPY = 820;
  const wallX = (y: number, side: number) => VPX + side * (y - VPY) * 1.25;
  return (
    <g>
      <defs>
        <linearGradient id="wsFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a1a10" />
          <stop offset="100%" stopColor="#5a3a22" />
        </linearGradient>
        <radialGradient id="wsDiya">
          <stop offset="0%" stopColor="#ffb860" stopOpacity={0.8} />
          <stop offset="100%" stopColor="#ffb860" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#0c0806" />
      <polygon points={`0,1920 1080,1920 ${VPX + 40},${VPY} ${VPX - 40},${VPY}`} fill="url(#wsFloor)" />
      {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={VPX + (i - 5.5) * 8} y1={VPY} x2={(i - 5.5) * 200 + 540} y2={1920} stroke="#1a0e08" strokeWidth={3} opacity={0.6} />)}
      {Array.from({ length: 30 }).map((_, i) => <ellipse key={`sh${i}`} cx={200 + ((i * 263) % 700)} cy={1300 + ((i * 149) % 560)} rx={14} ry={5} fill="#c8a070" opacity={0.35} />)}
      {/* Beams. */}
      {[0, 1, 2, 3, 4].map((i) => { const y = 120 + i * 150, h = 40 - i * 6; return <rect key={`bm${i}`} x={wallX(y, -1) < 0 ? 0 : wallX(y, -1)} y={y} width={1080} height={h} fill="#1e130b" />; })}
      {/* Diyas along both walls, lighting one after another. */}
      {Array.from({ length: 7 }).map((_, i) => [-1, 1].map((sd) => {
        const k = i / 7, y = 1700 - k * 820, x = wallX(y, sd) - sd * 40, on = Math.max(0, Math.min(1, lamps * 8 - i - (sd > 0 ? 0.5 : 0)));
        const flick = 0.85 + noise2D(`wd${i}${sd}`, t * 6, 0) * 0.15, r = 120 * (1 - k * 0.7);
        return (
          <g key={`d${i}${sd}`}>
            <circle cx={x} cy={y - 40} r={r} fill="url(#wsDiya)" opacity={on * flick} />
            <ellipse cx={x} cy={y - 40} rx={6 * (1 - k * 0.6)} ry={12 * (1 - k * 0.6)} fill="#fff0c0" opacity={on} />
            <path d={`M ${x - 18 * (1 - k * 0.6)} ${y - 30} q ${18 * (1 - k * 0.6)} 16 ${36 * (1 - k * 0.6)} 0`} fill="#6a3a1a" />
          </g>
        );
      }))}
      {/* Tools on the left wall, a bench on the right. */}
      {[0, 1, 2, 3].map((i) => <path key={`tl${i}`} d={`M ${70 + i * 40} ${700 + i * 30} l 0 ${180 - i * 20}`} stroke="#6a6a70" strokeWidth={10} opacity={lamps} />)}
      <path d="M 700 1250 L 1080 1200 L 1080 1320 L 700 1340 Z" fill="#3a2414" opacity={0.6 + lamps * 0.4} />
      {people > 0 && (
        <g opacity={people}>
          <HalfMade t={t} x={260} y={560} s={0.55} id="hm1" paint={0.3} op={0.55 + lamps * 0.45} />
          <HalfMade t={t} x={420} y={500} s={0.4} id="hm2" paint={0.6} op={0.45 + lamps * 0.5} />
          <HalfMade t={t} x={680} y={500} s={0.42} id="hm3" paint={0.2} hair="#e8c870" op={0.45 + lamps * 0.5} />
          <HalfMade t={t} x={850} y={560} s={0.58} id="hm4" paint={0.8} op={0.55 + lamps * 0.45} />
        </g>
      )}
      <rect width={1080} height={1920} fill="#000" opacity={0.55 * (1 - lamps)} />
    </g>
  );
};

// A chisel on the bench, its edge still wet with red paint.
export const ChiselClose: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <radialGradient id="ccLamp" cx="70%" cy="20%" r="80%">
        <stop offset="0%" stopColor="#c87a3a" />
        <stop offset="100%" stopColor="#1a0c06" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#ccLamp)" />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M 0 ${300 + i * 180} C 360 ${280 + i * 180} 720 ${330 + i * 180} 1080 ${300 + i * 180}`} stroke="#3a2010" strokeWidth={4} fill="none" opacity={0.5} />)}
    <g transform="rotate(-24 540 960)">
      <rect x={140} y={900} width={420} height={110} rx={30} fill="#6a3a1a" />
      <rect x={540} y={930} width={80} height={50} fill="#5a5a60" />
      <path d="M 620 920 L 960 930 L 990 955 L 960 980 L 620 990 Z" fill="#a8acb4" />
      <path d="M 880 928 L 960 930 L 990 955 L 960 980 L 880 986 Z" fill="#b3121b" />
      {[0, 1, 2].map((i) => {
        const dy = ((t * 30 + i * 40) % 160);
        return <ellipse key={i} cx={930 - i * 20} cy={990 + dy} rx={7} ry={11} fill="#b3121b" opacity={1 - dy / 160} />;
      })}
    </g>
    {Array.from({ length: 14 }).map((_, i) => <path key={`s${i}`} d={`M ${200 + ((i * 131) % 700)} ${1300 + ((i * 97) % 400)} q 30 -20 50 0 q -20 20 -50 0`} fill="#d8b080" opacity={0.7} />)}
  </g>
);

// The tourist, half-made: blonde hair, a wooden body, the backpack still strapped on. jaw 0..1 drops
// her mouth open.
export const Tourist: React.FC<{ t: number; jaw: number }> = ({ t, jaw }) => (
  <g>
    <defs>
      <radialGradient id="tuLamp" cx="50%" cy="40%" r="70%">
        <stop offset="0%" stopColor="#6a3a1a" />
        <stop offset="100%" stopColor="#0a0604" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#tuLamp)" />
    <line x1={540} y1={0} x2={540} y2={500} stroke="#d9cfb6" strokeWidth={3} opacity={0.5} />
    <rect x={260} y={1120} width={560} height={700} rx={60} fill="#2a4a6a" />
    <path d="M 300 1250 L 780 1250 L 740 1920 L 340 1920 Z" fill={WOOD} stroke={WOOD_D} strokeWidth={6} />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${540 + sd * 150} 1180 L ${540 + sd * 170} 1920`} stroke="#1a2a3a" strokeWidth={34} />)}
    <ManFace cx={540} cy={830} s={1.6} t={t} id="tourist" paint={0.35} headOnly long="#e8c870" eyes="open" scream={jaw} />
  </g>
);

// Munia's parents, half-made in their 1999 clothes, hanging side by side; Munia hugging their feet.
export const Parents: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <radialGradient id="paLamp" cx="50%" cy="45%" r="70%">
        <stop offset="0%" stopColor="#5a3418" />
        <stop offset="100%" stopColor="#080503" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#paLamp)" />
    {[[360, '#e8e2d4', '#2a3a5a'], [720, '#a3171c', '#a3171c']].map(([x, top, bottom], i) => (
      <g key={i} transform={`rotate(${noise2D(`pa${i}`, t * 0.3, 0) * 2} ${x} 0)`}>
        <line x1={x as number} y1={0} x2={x as number} y2={420} stroke="#d9cfb6" strokeWidth={3} opacity={0.5} />
        <ManFace cx={x as number} cy={560} s={0.75} t={t} id={`par${i}`} paint={0.5} headOnly eyes="closed" long={i ? '#120c0a' : undefined} />
        <path d={`M ${(x as number) - 120} 720 L ${(x as number) + 120} 720 L ${(x as number) + 110} 1150 L ${(x as number) - 110} 1150 Z`} fill={top as string} />
        <path d={`M ${(x as number) - 110} 1150 L ${(x as number) + 110} 1150 L ${(x as number) + (i ? 160 : 90)} 1600 L ${(x as number) - (i ? 160 : 90)} 1600 Z`} fill={bottom as string} />
        {[-1, 1].map((sd) => <rect key={sd} x={(x as number) + sd * 135 - 18} y={730} width={36} height={360} rx={14} fill={WOOD} stroke={WOOD_D} strokeWidth={3} />)}
        {[-1, 1].map((sd) => <rect key={`f${sd}`} x={(x as number) + sd * 40 - 20} y={1600} width={40} height={90} rx={10} fill={WOOD} stroke={WOOD_D} strokeWidth={3} />)}
      </g>
    ))}
    <Kathputli x={540} y={1560} s={0.9} kind="f" c1="#1f7a3a" c2="#2d6a2c" c3="#3f8f45" scratched stringTop={-1600} headTilt={-12} />
  </g>
);

// The bench in the middle: a half-carved body with Abhay's face, eyes shut; and the register.
export const TableAbhay: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <radialGradient id="taLamp" cx="50%" cy="40%" r="70%">
        <stop offset="0%" stopColor="#a8682a" />
        <stop offset="100%" stopColor="#0c0604" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#taLamp)" />
    <path d="M 60 700 L 1020 700 L 1080 1500 L 0 1500 Z" fill="#4a2c18" />
    <path d="M 300 1150 C 300 1050 360 1000 420 1000 L 900 1000 C 960 1000 1000 1060 1000 1150 C 1000 1240 960 1290 900 1290 L 420 1290 C 360 1290 300 1240 300 1150 Z" fill={WOOD} stroke={WOOD_D} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${430 + i * 100} 1010 q 20 140 0 270`} stroke={WOOD_D} strokeWidth={3} fill="none" opacity={0.6} />)}
    <g transform="rotate(-90 260 1140)">
      <ManFace cx={260} cy={1140} s={0.95} t={t} id="tableAbhay" paint={0.6} headOnly eyes="closed" />
    </g>
    <rect x={120} y={760} width={300} height={200} rx={6} fill="#c8b48a" transform="rotate(-8 270 860)" />
    <rect x={640} y={820} width={200} height={30} rx={8} fill="#5a5a60" transform="rotate(14 740 835)" />
  </g>
);

// The register, open at the last page.
export const Register: React.FC<{ t: number; reveal: number }> = ({ t, reveal }) => {
  const rows: [string, string, boolean][] = [
    ['रामलाल — कमरा नं. 1', '1931 ✓', false], ['सावित्री — कमरा नं. 3', '1962 ✓', false], ['मोहन, कमला, मुनिया — कमरा नं. 2', '1999 ✓', false],
    ['Elena (विदेशी) — कमरा नं. 1', '2011 ✓', false], ['विक्रम — कमरा नं. 2', '2018 ✓', false], ['पिछला किराएदार — कमरा नं. 2', '2026 ✓', false],
  ];
  return (
    <g>
      <rect width={1080} height={1920} fill="#0e0805" />
      <g transform="rotate(2 540 960)">
        <rect x={90} y={300} width={900} height={1300} fill="#d8c79c" />
        <rect x={90} y={300} width={900} height={1300} fill="#6a4a1a" opacity={0.15} />
        {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={110} y1={420 + i * 52} x2={970} y2={420 + i * 52} stroke="#8a7a5a" strokeWidth={2} opacity={0.6} />)}
        <line x1={720} y1={320} x2={720} y2={1580} stroke="#a3171c" strokeWidth={2} opacity={0.5} />
        {rows.map(([name, yr], i) => (
          <g key={i}>
            <text x={130} y={500 + i * 104} fontFamily={FONT.memory} fontSize={42} fill="#2a1c0c">{name}</text>
            <text x={740} y={500 + i * 104} fontFamily={FONT.memory} fontSize={42} fill="#2a1c0c">{yr}</text>
          </g>
        ))}
        <g opacity={reveal}>
          <text x={130} y={1180} fontFamily={FONT.memory} fontSize={56} fill="#a3121b">अभय — कमरा नं. 2</text>
          <text x={740} y={1180} fontFamily={FONT.memory} fontSize={56} fill="#a3121b">🔔 7 बाकी</text>
          <path d="M 120 1200 Q 540 1215 970 1198" stroke="#a3121b" strokeWidth={4} fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - reveal} />
        </g>
      </g>
    </g>
  );
};

const lakh = (n: number) => {
  const s = String(Math.floor(n));
  if (s.length <= 3) return s;
  const last3 = s.slice(-3), rest = s.slice(0, -3);
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3;
};

// The video page: the 3:12 footage as a thumbnail, the view counter climbing, the comments.
export const VideoPage: React.FC<{ t: number; views: number; comments: number }> = ({ t, views, comments }) => {
  const list = ['मेरी कलाई पे भी लाल निशान है… 😨', '12:40 पे मेरे घर में घुँघरू बजे', 'किसी और को भी रात को सीटी सुनाई दी?', 'भाई ये वीडियो डिलीट कर दो प्लीज़'];
  return (
    <g>
      <rect width={1080} height={1920} fill="#0f0f12" />
      <svg x={0} y={140} width={1080} height={608} viewBox="0 330 1080 608" preserveAspectRatio="xMidYMid slice">
        <AbhayRoomNV t={t} double={1} paint={0.4} shadow={0.3} tilt={20} />
      </svg>
      <rect x={0} y={740} width={1080 * 0.32} height={8} fill="#e0242e" />
      <text x={50} y={830} fontFamily={FONT.caption} fontWeight={800} fontSize={48} fill="#f2f2f2">हवेली की रात 3:12 बजे 😱 असली फुटेज</text>
      <text x={50} y={890} fontFamily={FONT.caption} fontSize={36} fill="#a8a8b0">{lakh(views)} views · 3 दिन पहले</text>
      <circle cx={90} cy={980} r={40} fill="#3a2a2a" />
      <text x={150} y={992} fontFamily={FONT.caption} fontWeight={800} fontSize={36} fill="#e8e8e8">Abhay Horror</text>
      <line x1={0} y1={1060} x2={1080} y2={1060} stroke="#2a2a30" strokeWidth={3} />
      <text x={50} y={1120} fontFamily={FONT.caption} fontWeight={800} fontSize={36} fill="#e8e8e8">Comments</text>
      {list.map((c, i) => {
        const op = Math.max(0, Math.min(1, comments * list.length - i));
        return (
          <g key={i} opacity={op}>
            <circle cx={90} cy={1200 + i * 150} r={34} fill={['#5a3a6a', '#3a5a4a', '#6a4a2a', '#2a4a6a'][i]} />
            <text x={150} y={1190 + i * 150} fontFamily={FONT.caption} fontSize={30} fill="#9a9aa4">@user{(i + 3) * 1371}</text>
            <text x={150} y={1236 + i * 150} fontFamily={FONT.caption} fontSize={38} fill="#ececf0">{c}</text>
          </g>
        );
      })}
    </g>
  );
};

// Twenty lakh wrists: a field of forearms, every one with the red line. zoom out over it in the shot.
export const WristField: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#0a0606" />
    {Array.from({ length: 26 }).map((_, r) => Array.from({ length: 9 }).map((__, c) => {
      const x = c * 124 + (r % 2) * 62 - 20, y = r * 76 + 10, skin = ['#a8775a', '#8a5a40', '#c08a6a', '#6a4430'][(r * 3 + c) % 4];
      return (
        <g key={`${r}-${c}`}>
          <rect x={x} y={y} width={112} height={44} rx={22} fill={skin} />
          <line x1={x + 70} y1={y + 2} x2={x + 72} y2={y + 42} stroke="#c4121b" strokeWidth={3} opacity={0.6 + 0.4 * Math.sin(t * 4 + r + c)} />
        </g>
      );
    }))}
  </g>
);

// The Sutradhar's shadow rising out of the dark corner: tall turban, eyes catching the diya light,
// fingers twice as long as his hands, a crossbar with countless glinting threads running up from it.
export const SutradharShadow: React.FC<{ t: number; rise: number; threads: number }> = ({ t, rise, threads }) => {
  const up = (1 - rise) * 900;
  return (
    <g>
      <defs>
        <radialGradient id="shBack" gradientUnits="userSpaceOnUse" cx={540} cy={1250} r={760}>
          <stop offset="0%" stopColor="#6a3414" />
          <stop offset="55%" stopColor="#2a140a" />
          <stop offset="100%" stopColor="#050303" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#shBack)" />
      <rect y={1600} width={1080} height={320} fill="#120a06" />
      <g opacity={threads}>
        {Array.from({ length: 90 }).map((_, i) => {
          const x = 300 + ((i * 53) % 520), g = (t * 400 + i * 71) % 1800;
          return (
            <g key={i}>
              <line x1={x} y1={-20} x2={540 + (x - 540) * 0.35} y2={700 + up} stroke="#9aa4c0" strokeWidth={1} opacity={0.2} />
              <circle cx={x + (540 + (x - 540) * 0.35 - x) * (g / 1800)} cy={-20 + (720 + up) * (g / 1800)} r={2} fill="#e8eeff" opacity={0.6} />
            </g>
          );
        })}
      </g>
      <g transform={`translate(0 ${up})`} fill="#010101">
        <path d="M 330 1920 C 340 1500 400 1220 470 1120 L 610 1120 C 680 1220 740 1500 750 1920 Z" />
        <ellipse cx={540} cy={1020} rx={78} ry={96} />
        <path d="M 456 980 Q 540 840 624 980 L 640 950 Q 540 800 440 950 Z" />
        <circle cx={512} cy={1018} r={7} fill="#ffd28a" opacity={0.9} /><circle cx={568} cy={1018} r={7} fill="#ffd28a" opacity={0.9} />
        {[-1, 1].map((sd) => <path key={sd} d={`M ${540 + sd * 70} 1150 C ${540 + sd * 220} 1050 ${540 + sd * 250} 880 ${540 + sd * 200} 760`} stroke="#010101" strokeWidth={46} fill="none" strokeLinecap="round" />)}
        <rect x={300} y={700} width={480} height={24} rx={8} fill="#2a1a10" />
        <rect x={528} y={600} width={24} height={220} rx={8} fill="#2a1a10" />
        {[-1, 1].map((sd) => [0, 1, 2, 3].map((k) => (
          <path key={`${sd}${k}`} d={`M ${540 + sd * 200} 760 C ${540 + sd * (210 + k * 14)} 700 ${540 + sd * (190 + k * 22)} 640 ${540 + sd * (150 + k * 30)} ${620 - k * 6}`} stroke="#010101" strokeWidth={13} fill="none" strokeLinecap="round" />
        )))}
      </g>
      <rect width={1080} height={1920} fill="#2a1408" opacity={0.15} />
    </g>
  );
};
