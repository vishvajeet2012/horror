// Story 4 (सुरंग 33) Part 2 "परछाईं" shots. Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { FONT } from './fonts';
import { COLD, GirlFace, INK, mixHex, Pine, Ridge, Snow, SNOW } from './sr';

const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);
const MONO = 'Consolas, "Courier New", monospace';

// ---------- Shimla bits ----------

// Christ Church on the Ridge: a neo-gothic nave and its clock tower, as a silhouette. Origin = tower foot.
const ChristChurch: React.FC<{ x: number; y: number; s?: number; fill: string; lit?: string }> = ({ x, y, s = 1, fill, lit }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
    <rect x={-40} y={-430} width={80} height={430} />
    <path d="M -52 -430 L 0 -560 L 52 -430 Z" />
    <rect x={-6} y={-620} width={12} height={70} />
    <rect x={-26} y={-596} width={52} height={10} />
    <path d="M 40 -260 L 330 -260 L 330 0 L 40 0 Z" />
    <path d="M 30 -260 L 185 -360 L 340 -260 Z" />
    {lit && [90, 160, 230, 290].map((wx) => <path key={wx} d={`M ${wx} -110 v -80 a 16 16 0 0 1 32 0 v 80 Z`} fill={lit} />)}
    {lit && <circle cx={0} cy={-340} r={22} fill={lit} />}
  </g>
);

// A Mall Road lamp post: iron pole, four-sided lantern. Origin = foot. glow 0..1.
const LampPost: React.FC<{ x: number; y: number; s?: number; glow?: number; id: string }> = ({ x, y, s = 1, glow = 1, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <radialGradient id={`lg-${id}`}>
        <stop offset="0%" stopColor="#ffd38a" stopOpacity={0.75} />
        <stop offset="100%" stopColor="#ffd38a" stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={0} cy={-560} r={260} fill={`url(#lg-${id})`} opacity={glow} />
    <rect x={-10} y={-520} width={20} height={520} fill="#121418" />
    <rect x={-28} y={-30} width={56} height={30} fill="#121418" />
    <path d="M -46 -520 L 46 -520 L 36 -610 L -36 -610 Z" fill={mixHex('#3a2a12', '#ffe0a0', glow)} stroke="#121418" strokeWidth={8} />
    <path d="M -50 -610 L 0 -650 L 50 -610 Z" fill="#121418" />
  </g>
);

// Colonial shop fronts along the Mall: gables, timber lines, warm windows.
const Facades: React.FC<{ y: number; dusk: number }> = ({ y, dusk }) => (
  <g>
    {[[-40, 300, 360], [250, 260, 420], [500, 320, 340], [810, 300, 400]].map(([x, w, h], i) => (
      <g key={i}>
        <path d={`M ${x} ${y} V ${y - h} L ${x + w / 2} ${y - h - 110} L ${x + w} ${y - h} V ${y} Z`} fill={mixHex('#c7b59a', '#2a2a33', dusk)} />
        <path d={`M ${x} ${y - h} L ${x + w / 2} ${y - h - 110} L ${x + w} ${y - h}`} stroke={mixHex('#6a3a2a', '#14141a', dusk)} strokeWidth={14} fill="none" />
        {[0.2, 0.55].map((f) => [0.25, 0.6].map((g) => (
          <rect key={`${f}${g}`} x={x + w * f} y={y - h * (1 - g) - 60} width={w * 0.24} height={90} rx={6} fill={dusk > 0.5 ? '#ffcf7a' : '#4a5a6e'} opacity={dusk > 0.5 ? 0.85 : 1} />
        )))}
        <path d={`M ${x} ${y - h + 4} H ${x + w}`} stroke={SNOW} strokeWidth={10} opacity={0.8} />
      </g>
    ))}
  </g>
);

// A Shimla street dog, side view facing right. cower 0..1 lowers it, ears flat, tail tucked. flip faces left.
const Dog: React.FC<{ x: number; y: number; s?: number; t: number; cower: number; flip?: boolean; coat?: string; id: string }> = ({ x, y, s = 1, t, cower, flip = false, coat = '#5a3d2a', id }) => {
  const c = ease(cower), shake = noise2D(`dg${id}`, t * 10, 0) * 3 * c;
  return (
    <g transform={`translate(${x + shake} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={6} rx={170} ry={18} fill="#000" opacity={0.25} />
      {[-110, -70, 70, 110].map((lx) => <rect key={lx} x={lx - 12} y={-110 + c * 40} width={24} height={110 - c * 40} rx={10} fill={coat} />)}
      <ellipse cx={0} cy={-140 + c * 50} rx={150} ry={62} fill={coat} />
      <path d={c > 0.5 ? `M -140 ${-120 + c * 50} Q -170 ${-60 + c * 40} -110 ${-40 + c * 30}` : 'M -140 -160 Q -200 -230 -170 -260'} stroke={coat} strokeWidth={22} fill="none" strokeLinecap="round" />
      <g transform={`translate(140 ${-180 + c * 80}) rotate(${c * 25})`}>
        <ellipse cx={20} cy={0} rx={62} ry={52} fill={coat} />
        <path d="M 60 4 L 120 18 Q 124 34 104 38 L 54 34 Z" fill={coat} />
        <circle cx={118} cy={24} r={9} fill="#120a06" />
        <path d={c > 0.5 ? 'M -10 -30 L -60 -20 L -20 -10 Z' : 'M -4 -40 L -16 -100 L 30 -50 Z'} fill={mixHex(coat, '#000000', 0.25)} />
        <path d="M 54 30 Q 80 50 104 38" stroke={mixHex(coat, '#ffffff', 0.45)} strokeWidth={10} fill="none" />
        <ellipse cx={44} cy={-10} rx={11} ry={10} fill="#f2ece4" />
        <circle cx={48} cy={-10} r={7} fill="#120a06" />
        <circle cx={46} cy={-12} r={2} fill="#fff" />
      </g>
      <path d="M -60 -190 Q 0 -200 60 -186" stroke={mixHex(coat, '#ffffff', 0.25)} strokeWidth={10} fill="none" opacity={0.5} />
    </g>
  );
};

// Smoke-grey wisps curling up off her hair and jacket, and drops of water falling from her hair.
const Wisps: React.FC<{ t: number; cx: number; cy: number; s: number; amount: number }> = ({ t, cx, cy, s, amount }) => (
  <g opacity={amount}>
    {Array.from({ length: 9 }).map((_, i) => {
      const ph = ((t * 0.35 + i / 9) % 1), x0 = cx + (i - 4) * 60 * s, y0 = cy + 160 * s - ph * 700 * s;
      const wob = noise2D(`ws${i}`, t * 0.5, i) * 60 * s;
      return <path key={i} d={`M ${x0} ${y0} q ${wob} ${-80 * s} 0 ${-160 * s} q ${-wob} ${-80 * s} 0 ${-160 * s}`} stroke="#6e737c" strokeWidth={22 * s * (1 - ph)} fill="none" strokeLinecap="round" opacity={0.5 * Math.sin(Math.PI * ph)} />;
    })}
    {Array.from({ length: 6 }).map((_, i) => {
      const ph = (t * 0.8 + i * 0.37) % 1, x0 = cx + [-170, -150, -130, 130, 150, 170][i] * s;
      return <ellipse key={`d${i}`} cx={x0} cy={cy + (120 + ph * 520) * s} rx={4 * s} ry={9 * s} fill="#b8c7dc" opacity={0.7 * (1 - ph)} />;
    })}
  </g>
);

// Hotel room by day: pale wall, wainscot, a window full of snow light.
const HotelDay: React.FC<{ t: number; dim?: number }> = ({ t, dim = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill={mixHex('#b9a88f', '#2a2620', dim)} />
    {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M ${i * 64} 0 V 1100`} stroke="#000" strokeOpacity={0.05} strokeWidth={22} />)}
    <rect x={0} y={1100} width={1080} height={820} fill={mixHex('#5a3a24', '#140d08', dim)} />
    <rect x={0} y={1090} width={1080} height={22} fill="#2b1c12" />
    <rect x={620} y={260} width={400} height={640} rx={10} fill={mixHex('#dfe7ef', '#3a4250', dim)} />
    <g clipPath="url(#hdWin)">{[700, 820, 950].map((x, i) => <Pine key={x} x={x} y={900} h={300 + i * 40} fill="#4d6a62" />)}<Snow t={t} n={24} wind={10} opacity={0.6} /></g>
    <defs><clipPath id="hdWin"><rect x={620} y={260} width={400} height={640} /></clipPath></defs>
    <path d="M 620 580 H 1020 M 820 260 V 900" stroke="#f2ede4" strokeWidth={16} />
    <rect x={620} y={260} width={400} height={640} rx={10} fill="none" stroke="#f2ede4" strokeWidth={22} />
    <path d="M 590 230 Q 640 600 600 960 L 560 960 Q 600 600 560 230 Z" fill="#7a2a2e" />
  </g>
);

// ---------- Shots ----------

export const TitleRidge: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <defs>
      <linearGradient id="t2Sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#0d1424" />
        <stop offset="100%" stopColor="#36405a" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#t2Sky)" />
    <Ridge y={900} amp={120} seed="t2" fill="#1d2536" snowCap={24} />
    <g transform={`translate(540 1500) scale(${1 + ease(p) * 0.08}) translate(-540 -1500)`}>
      <ChristChurch x={300} y={1360} s={1.1} fill="#0b0f18" lit="#ffcf7a" />
      <rect x={0} y={1360} width={1080} height={560} fill="#d6dfea" />
      <rect x={0} y={1360} width={1080} height={560} fill="#1b2232" opacity={0.55} />
      <LampPost x={820} y={1520} s={1.2} id="t2" />
      <path d="M 820 1520 L 120 1920 L 240 1920 Z" fill="#05070c" opacity={0.5} />
    </g>
    <Snow t={t} n={60} wind={25} opacity={0.75} />
  </g>
);

// Breakfast: a plate of Maggi going cold in front of her. She hasn't touched it; she's watching him.
export const Maggi: React.FC<{ t: number; t0: number }> = ({ t, t0 }) => {
  const steam = 1 - prog(t, t0, t0 + 3.2);
  return (
    <g>
      <HotelDay t={t} />
      <GirlFace cx={540} cy={760} s={1.1} t={t} id="mg" copy={0.65} smile={0.2} look={0.1} lookY={0.2} />
      <rect x={-20} y={1240} width={1120} height={700} fill="#6b4630" />
      <rect x={-20} y={1240} width={1120} height={26} fill="#4a2f1f" />
      <ellipse cx={540} cy={1480} rx={330} ry={120} fill="#efe9de" />
      <ellipse cx={540} cy={1466} rx={250} ry={84} fill="#e0b445" />
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d={`M ${330 + i * 26} ${1430 + (i % 3) * 14} q 14 22 0 44 q -14 22 0 44`} stroke="#c9952a" strokeWidth={6} fill="none" opacity={0.8} transform={`rotate(${(i % 5) * 18 - 36} ${330 + i * 26} 1470)`} />
      ))}
      {[460, 540, 620].map((x, i) => (
        <path key={x} d={`M ${x} 1400 q ${noise2D(`st${i}`, t * 0.8, 0) * 30} -80 0 -160 q ${noise2D(`st${i}b`, t * 0.8, 0) * 30} -80 0 -160`} stroke="#ffffff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.35 * steam} />
      ))}
      <rect x={880} y={1360} width={18} height={240} rx={8} fill="#b9bec6" transform="rotate(14 889 1480)" />
    </g>
  );
};

// Mall Road by day: the street dogs back away from her, whining, tails tucked.
export const Dogs: React.FC<{ t: number; t0: number }> = ({ t, t0 }) => {
  const c = ease(prog(t, t0 + 0.6, t0 + 2.4)), back = ease(prog(t, t0 + 1.2, t0 + 4.5));
  return (
    <g>
      <rect width={1080} height={1920} fill="#cfd9e4" />
      <Ridge y={520} amp={90} seed="dg" fill="#8a9cb0" snowCap={26} />
      <Facades y={1160} dusk={0} />
      <rect x={0} y={1160} width={1080} height={760} fill="#dde5ee" />
      <path d="M 0 1180 H 1080" stroke="#3a3d45" strokeWidth={8} />
      <GirlFace cx={540} cy={880} s={0.95} t={t} id="dgd" copy={0.65} smile={0.15} lookY={0.8} />
      <Dog x={250 - back * 140} y={1800} s={1.5} t={t} cower={c * 0.7} id="a" coat="#9a7350" />
      <Dog x={850 + back * 140} y={1840} s={1.4} t={t} cower={c * 0.7} flip coat="#4a3a30" id="b" />
      <Snow t={t} n={40} wind={20} opacity={0.6} />
    </g>
  );
};

// Close on her: coal-smoke wisps rising off her, water dripping from her hair like a tunnel roof.
export const Smell: React.FC<{ t: number; t0: number }> = ({ t, t0 }) => (
  <g>
    <HotelDay t={t} dim={0.35} />
    <GirlFace cx={540} cy={880} s={1.7} t={t} id="sm" copy={0.75} smile={0.1} look={0.2} />
    <Wisps t={t} cx={540} cy={880} s={1.7} amount={ease(prog(t, t0, t0 + 1.2))} />
    <rect width={1080} height={1920} fill="#1b2232" opacity={0.15} />
  </g>
);

// "तू ठीक है?" — she answers, too calm, smiling. talk = she is speaking.
export const Okay: React.FC<{ t: number; talk: number; smile: number }> = ({ t, talk, smile }) => (
  <g>
    <HotelDay t={t} dim={0.15} />
    <GirlFace cx={500} cy={860} s={1.35} t={t} id="ok" copy={0.7} talk={talk} smile={smile} look={0.3} />
  </g>
);

// She laughs with her mouth wide open, shoulders shaking — and no sound comes out.
export const SilentLaugh: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <HotelDay t={t} dim={0.3} />
    <g transform={`translate(0 ${Math.abs(Math.sin(t * 9)) * -10})`}>
      <GirlFace cx={540} cy={880} s={1.55} t={t} id="sl" copy={0.85} laugh={1} look={0} />
    </g>
  </g>
);

// Dishu, full length, toon-simple: boots, jeans, puffer jacket, muffler, her head. Origin = between her feet.
const GirlFull: React.FC<{ x: number; y: number; s?: number; t: number; id: string }> = ({ x, y, s = 1, t, id }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((sd) => (
      <g key={sd}>
        <rect x={sd * 40 - 26} y={-420} width={52} height={400} rx={22} fill="#1d2433" />
        <path d={`M ${sd * 40 - 34} -40 h 68 v 40 h ${sd > 0 ? 24 : -24} q 0 -10 -10 -14 Z`} fill="#3a2414" />
      </g>
    ))}
    <path d="M -120 -820 C -150 -700 -150 -480 -110 -400 L 110 -400 C 150 -480 150 -700 120 -820 Z" fill="#2b3f5f" />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 118} -800 C ${sd * 170} -700 ${sd * 170} -560 ${sd * 150} -470`} stroke="#2b3f5f" strokeWidth={56} fill="none" strokeLinecap="round" />)}
    {[-700, -620, -540].map((yy) => <path key={yy} d={`M -128 ${yy} Q 0 ${yy + 18} 128 ${yy}`} stroke="#000" strokeOpacity={0.25} strokeWidth={5} fill="none" />)}
    <path d="M -70 -830 Q 0 -790 70 -830 L 80 -800 Q 0 -760 -80 -800 Z" fill="#d89a2b" />
    <rect x={18} y={-800} width={34} height={140} fill="#d89a2b" />
    <GirlFace cx={0} cy={-930} s={0.42} t={t} id={id} copy={0.7} smile={0.3} look={-0.3} body={false} />
  </g>
);

// Her video from Mall Road at dusk: a lamp above her, his long shadow reaching across the snow from
// behind him — and under her feet, nothing. feet 0..1 pushes in on her feet.
export const MallRoad: React.FC<{ t: number; t0: number; feet: number; rec?: boolean }> = ({ t, t0, feet, rec = true }) => {
  const z = 1 + ease(feet) * 1.1, secs = 31 + Math.floor(t - t0);
  return (
    <g>
      <g transform={`translate(560 1520) scale(${z}) translate(-560 -1520)`}>
        <rect width={1080} height={1920} fill="#141b2c" />
        <Ridge y={760} amp={80} seed="mr" fill="#1d2536" />
        <ChristChurch x={160} y={1060} s={0.75} fill="#0b0f18" lit="#ffcf7a" />
        <Facades y={1160} dusk={1} />
        <rect x={0} y={1160} width={1080} height={760} fill="#59657a" />
        <ellipse cx={560} cy={1520} rx={320} ry={90} fill="#ffe0a0" opacity={0.35} />
        <ellipse cx={560} cy={1520} rx={190} ry={52} fill="#fff1cc" opacity={0.3} />
        <LampPost x={760} y={1500} s={1.05} id="mr" />
        <path d="M 760 1500 L 1080 1600 L 1080 1640 L 760 1510 Z" fill="#0b0e16" opacity={0.6} />
        {/* His shadow, long, from the lamp behind him (off-screen, near the camera). */}
        <path d="M 380 1920 C 400 1800 430 1700 470 1620 C 478 1596 500 1588 512 1600 C 522 1612 520 1630 512 1650 C 540 1690 560 1760 590 1920 Z" fill="#0b0e16" opacity={0.75} />
        <GirlFull x={560} y={1520} s={0.62} t={t} id="mrg" />
      </g>
      <Snow t={t} n={50} wind={20} opacity={0.6} />
      <g fill="#ffffff" fontFamily={MONO} fontWeight={700} opacity={rec ? 1 : 0}>
        {(t * 1.25) % 1 < 0.6 && <circle cx={96} cy={276} r={15} fill="#ff2a2a" />}
        <text x={124} y={290} fontSize={44}>REC</text>
        <text x={984} y={290} fontSize={44} textAnchor="end">00:{String(secs % 60).padStart(2, '0')}</text>
        <g stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.85}>
          <path d="M 60 380 V 330 H 110" /><path d="M 1020 380 V 330 H 970" /><path d="M 60 1700 V 1750 H 110" /><path d="M 1020 1700 V 1750 H 970" />
        </g>
      </g>
    </g>
  );
};

// A standing figure in silhouette, back to the camera. Origin = between the feet.
const Standing: React.FC<{ x: number; y: number; s: number; rim: string; tilt?: number }> = ({ x, y, s, rim, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 0 L -64 -360 C -110 -380 -120 -520 -96 -600 C -80 -650 -40 -660 -30 -680 C -60 -720 -56 -800 0 -810 C 56 -800 60 -720 30 -680 C 40 -660 80 -650 96 -600 C 120 -520 110 -380 64 -360 L 70 0 Z"
      fill="#020306" stroke={rim} strokeWidth={4} transform={`rotate(${tilt} 0 -700)`} />
  </g>
);

// "यहाँ और भी लोग हैं" — inside the tunnel by the light of her phone: people standing in rows, all
// facing the walls, waiting. look 0..1: the nearest one starts to turn its head.
export const TunnelPeople: React.FC<{ t: number; look: number }> = ({ t, look }) => {
  const flick = 0.8 + 0.2 * noise2D('tpl', t * 5, 0);
  return (
    <g>
      <defs>
        <radialGradient id="tpGlow" cx="50%" cy="100%" r="80%">
          <stop offset="0%" stopColor="#9fb4d6" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#9fb4d6" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill={INK} />
      <path d="M 0 1920 L 0 420 Q 540 40 1080 420 L 1080 1920 Z" fill="#090c13" />
      {[[300, 1260, 0.55], [780, 1250, 0.55], [440, 1180, 0.4], [640, 1170, 0.4], [540, 1120, 0.3], [200, 1500, 0.9], [880, 1520, 0.95]].map(([x, y, s], i) => (
        <Standing key={i} x={x} y={y} s={s} rim={mixHex('#05070c', COLD, (0.25 + (s as number) * 0.4) * flick)} tilt={i === 6 ? ease(look) * -14 : 0} />
      ))}
      <rect width={1080} height={1920} fill="url(#tpGlow)" opacity={flick} />
    </g>
  );
};

// Real Dishu in the dark, lit from below by her phone: 1%.
export const BatteryCry: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <GirlFace cx={540} cy={820} s={1.6} t={t} id="bc" light="phone" cry={1} tears={1} lookY={0.6} />
    <g transform="translate(540 1560) rotate(-6)">
      <rect x={-150} y={-260} width={300} height={520} rx={36} fill="#0d0f14" />
      <rect x={-136} y={-246} width={272} height={492} rx={26} fill="#1b2a44" />
      <rect x={-60} y={-60} width={110} height={56} rx={8} fill="none" stroke="#ff3b3b" strokeWidth={8} />
      <rect x={50} y={-44} width={12} height={24} fill="#ff3b3b" />
      <rect x={-52} y={-52} width={8} height={40} fill="#ff3b3b" opacity={(t * 2) % 1 < 0.5 ? 1 : 0.2} />
      <text x={0} y={80} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={72} fill="#ff3b3b">1%</text>
    </g>
  </g>
);

// Her reel at 3:33, in a reels player: the tunnel, Dishu crying at the camera — and behind her shoulder
// her own face slowly coming out of the dark (emerge 0..1); at jump it lunges at the lens.
export const Reel: React.FC<{ t: number; emerge: number; jump: number }> = ({ t, emerge, jump }) => {
  const e = ease(emerge), j = ease(jump);
  return (
    <g>
      <rect width={1080} height={1920} fill="#000" />
      <defs><clipPath id="reelV"><rect x={0} y={0} width={1080} height={1920} /></clipPath></defs>
      <g clipPath="url(#reelV)">
        <rect width={1080} height={1920} fill="#05070c" />
        <path d="M 40 1920 L 40 700 Q 540 200 1040 700 L 1040 1920" stroke="#121826" strokeWidth={36} fill="none" />
        <GirlFace cx={760 - j * 220} cy={620 + j * 260} s={1.15 + j * 2.4} t={t} id="rlc" light="phone" copy={1} smile={0.9} voidEyes body={false} />
        {j < 0.6 && <rect width={1080} height={1920} fill="#05070c" opacity={(1 - e) * (1 - j)} />}
        {j < 0.5 && <GirlFace cx={500} cy={1020} s={1.45} t={t} id="rld" light="phone" cry={1} tears={1} />}
      </g>
      <text x={540} y={250} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={44} fill="#ffffff">Reels</text>
      <g fill="#ffffff" opacity={0.9}>
        <path d="M 980 1180 c -30 -40 -90 -10 -60 40 l 60 50 l 60 -50 c 30 -50 -30 -80 -60 -40 Z" transform="translate(-20 0)" />
        <text x={960} y={1320} textAnchor="middle" fontFamily={MONO} fontSize={30}>33</text>
        <path d="M 930 1380 h 60 a 20 20 0 0 1 20 20 v 30 a 20 20 0 0 1 -20 20 h -30 l -30 22 v -22 a 20 20 0 0 1 -20 -20 v -30 a 20 20 0 0 1 20 -20 Z" />
        <text x={960} y={1510} textAnchor="middle" fontFamily={MONO} fontSize={30}>3</text>
      </g>
      <circle cx={100} cy={1640} r={40} fill="#c3303b" />
      <text x={160} y={1652} fontFamily={FONT.caption} fontWeight={800} fontSize={40} fill="#ffffff">दिशु · 3:33 AM</text>
      <text x={60} y={1720} fontFamily={FONT.caption} fontWeight={800} fontSize={36} fill="#cfd8e6">कोई है…?</text>
    </g>
  );
};

// A message on the black lock screen, from her number — the one in the tunnel. typing 0..1 then shown.
export const Message: React.FC<{ t: number; typing: number; shown: number }> = ({ t, typing, shown }) => (
  <g>
    <rect width={1080} height={1920} fill="#020306" />
    <text x={540} y={420} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={150} fill="#cfd8e6" opacity={0.85}>3:35</text>
    {(typing > 0 || shown > 0) && (
      <g opacity={Math.max(typing, shown)}>
        <rect x={80} y={760} width={920} height={250} rx={44} fill="#1a2030" opacity={0.95} />
        <circle cx={170} cy={850} r={46} fill="#c3303b" />
        <text x={240} y={850} fontFamily={FONT.caption} fontWeight={800} fontSize={44} fill="#ffffff">Dishu 🐼</text>
        <text x={940} y={850} textAnchor="end" fontFamily={MONO} fontSize={30} fill="#8a96ad">अभी</text>
        {shown > 0 ? (
          <text x={240} y={950} fontFamily={FONT.caption} fontWeight={800} fontSize={72} fill="#ff3b3b" opacity={shown}>हाथ दो।</text>
        ) : (
          [0, 1, 2].map((i) => <circle key={i} cx={260 + i * 40} cy={930} r={12} fill="#8a96ad" opacity={0.4 + 0.6 * ((Math.sin(t * 8 - i) + 1) / 2)} />)
        )}
      </g>
    )}
  </g>
);

// His phone's black screen as a mirror: the dim reflection of the room — and her, sitting at the foot of his bed.
export const BlackScreen: React.FC<{ t: number; reveal: number }> = ({ t, reveal }) => (
  <g>
    <rect width={1080} height={1920} fill="#000" />
    <rect x={40} y={40} width={1000} height={1840} rx={90} fill="#04060a" stroke="#1a1d24" strokeWidth={14} />
    <g opacity={0.35 * ease(reveal)}>
      <rect x={120} y={1300} width={840} height={400} fill="#1d2840" />
      <GirlFace cx={560} cy={1000} s={1.05} t={t} id="bs" light="dark" copy={1} smile={0.3} look={0} />
    </g>
    <path d="M 120 120 L 520 120 L 140 1100 Z" fill="#ffffff" opacity={0.04} />
  </g>
);

// At the foot of his bed, moonlight behind her, head tilting. void: her eyes go black.
export const FootOfBed: React.FC<{ t: number; tilt: number; voidEyes: boolean }> = ({ t, tilt, voidEyes }) => (
  <g>
    <rect width={1080} height={1920} fill="#0a0e17" />
    <rect x={560} y={240} width={420} height={560} rx={12} fill="#1b2638" />
    <circle cx={800} cy={380} r={70} fill="#dfe8f6" opacity={0.7} />
    <path d="M 560 520 H 980 M 770 240 V 800" stroke="#2b1c12" strokeWidth={18} />
    <GirlFace cx={540} cy={900} s={1.25} t={t} id="fb" light="dark" copy={1} smile={0.4} tilt={tilt} voidEyes={voidEyes} />
    <rect x={0} y={1500} width={1080} height={420} fill="#141b2a" />
    <path d="M 0 1500 C 300 1460 780 1470 1080 1500" stroke="#2b1c12" strokeWidth={40} fill="none" />
  </g>
);
