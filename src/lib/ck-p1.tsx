// Story 6 (चौथा कंधा) Part 1 "कफ़नवाली गली" shots. Shares the lane, the bearers, the bier and the Banaras door
// with the trailer (ck-t). Every clue here is visual only and never pointed at: the van's rear windows frosted
// white, nobody's breath but Papa's missing in the cold, Amma's three chalk strokes, Papa reversed on the cot.
// Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { ManFace } from './kp-people';
import { Hand } from './sr';
import { FogBank, Lantern } from './ut';
import { Zoom } from './ut-p1';
import { Glow } from './ut-p4';
import { Ash, BanarasDoor, Bier, Crowd, DAY, GaliNight, GROUND, Lane, scaleAt } from './ck-t';

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

// ---------- Small things ----------

// Breath in the cold: soft white puffs rising from (x, y) every `every` seconds (offset `seed`).
export const Breath: React.FC<{ t: number; x: number; y: number; s?: number; every?: number; seed?: number; dir?: number }> = ({ t, x, y, s = 1, every = 3.2, seed = 0, dir = 1 }) => {
  const ph = ((t + seed) % every) / every;
  if (ph > 0.55) return null;
  const q = ph / 0.55;
  return (
    <g opacity={(1 - q) * 0.55}>
      {[0, 1, 2].map((k) => (
        <ellipse key={k} cx={x + dir * (q * 70 + k * 16) * s} cy={y - (q * 40 + k * 10) * s} rx={(14 + q * 40 + k * 6) * s} ry={(8 + q * 20) * s} fill="#e8eef6" opacity={0.6 - k * 0.15} />
      ))}
    </g>
  );
};

// A rope cot (khaat) in side view. Origin = middle of the frame top. w = length.
const Khaat: React.FC<{ w?: number }> = ({ w = 700 }) => (
  <g>
    {[-1, 1].map((sd) => <rect key={sd} x={sd * (w / 2 - 20) - 14} y={-6} width={28} height={150} fill="#3a2614" />)}
    <rect x={-w / 2} y={-14} width={w} height={34} rx={6} fill="#4a321c" />
    <g stroke="#7a6040" strokeWidth={3} opacity={0.7}>
      {Array.from({ length: Math.round(w / 34) }).map((_, i) => <path key={i} d={`M ${-w / 2 + 10 + i * 34} -10 l 18 26`} />)}
    </g>
  </g>
);

// Someone asleep on a cot, under a grey sheet, in side view. headLeft: head at the left end. feetOut: bare
// feet sticking out of the sheet at the other end. hair: grey-black (Papa). pillowLeft: where the pillow is
// (Part 1's "ulte": the pillow at one end, his head at the other).
const Sleeper: React.FC<{ t: number; headLeft: boolean; pillowLeft: boolean; w?: number; light?: number }> = ({ t, headLeft, pillowLeft, w = 700, light = 0.5 }) => {
  const sd = headLeft ? -1 : 1, breathe = 0; // he does not breathe
  const sheet = `rgb(${Math.round(70 + 60 * light)},${Math.round(76 + 60 * light)},${Math.round(90 + 60 * light)})`;
  return (
    <g>
      <rect x={(pillowLeft ? -1 : 1) * (w / 2 - 70) - 70} y={-62} width={140} height={52} rx={24} fill="#8a8f9a" opacity={0.9} />
      {/* Body under the sheet: shoulders by the head, a long low mound, the feet tenting it at the far end. */}
      <path d={`M ${sd * (w / 2 - 110)} -16 Q ${sd * (w / 2 - 130)} -110 ${sd * (w / 2 - 230)} -96 Q ${sd * 40} -70 ${-sd * (w / 2 - 170)} -60 Q ${-sd * (w / 2 - 110)} -96 ${-sd * (w / 2 - 70)} -60 L ${-sd * (w / 2 - 60)} -16 Z`} fill={sheet} transform={`translate(0 ${breathe})`} />
      <path d={`M ${sd * (w / 2 - 230)} -90 Q ${sd * 40} -66 ${-sd * (w / 2 - 170)} -56`} stroke="#00000030" strokeWidth={5} fill="none" />
      {/* Head: grey-black hair, the face turned up, eyes closed. */}
      <g transform={`translate(${sd * (w / 2 - 80)} -86)`}>
        <ellipse cx={0} cy={0} rx={58} ry={50} fill="#6b4a36" />
        <path d={`M ${sd * 10} -48 Q ${sd * 60} -40 ${sd * 58} 10 Q ${sd * 40} -20 ${-sd * 20} -40 Z`} fill="#3a3632" />
        <path d={`M ${-sd * 40} -10 q ${-sd * 12} 8 ${-sd * 4} 18`} stroke="#2a1a10" strokeWidth={4} fill="none" />
      </g>
      {/* Bare feet out of the sheet. */}
      <g transform={`translate(${-sd * (w / 2 - 40)} -40)`}>
        {[0, 1].map((k) => <path key={k} d={`M ${-sd * (k * 14)} ${-k * 10} q ${-sd * 30} -50 ${-sd * 10} -76 q ${-sd * -20} -6 ${-sd * -26} 10 L ${-sd * -10} ${-k * 6} Z`} fill="#5c4434" />)}
      </g>
    </g>
  );
};

// ---------- Shots ----------

// The room at night, side on: back wall, the window with its jaali on the left, the door's blue edge and brass
// studs on the right, a lantern on the floor. Papa's cot in front; Maa and Chutki under one quilt on the far
// cot (their breath shows in the cold; his never does). flip 0..1: Manu turns the cot round (a squash through
// zero); feetRight: Papa's feet toward the door; pillowRight: where the pillow is now. z/cx/cy push in.
// chutki = false: her place beside Maa is empty, the quilt thrown back (Part 2). doorAjar 0..1: the door
// swung open on the night lane, fog-light falling in.
export const Room: React.FC<{ t: number; flip?: number; feetRight: boolean; pillowRight: boolean; z?: number; cx?: number; cy?: number; manu?: number; dark?: number; chutki?: boolean; doorAjar?: number }> = ({
  t, flip = 0, feetRight, pillowRight, z = 1, cx = 540, cy = 1100, manu = 0, dark = 0, chutki = true, doorAjar = 0,
}) => {
  const sx = Math.cos(flip * Math.PI);
  return (
    <Zoom z={z} cx={cx} cy={cy}>
      <rect width={1080} height={1920} fill="#0c0e13" />
      <rect y={1360} width={1080} height={560} fill="#0a0907" />
      {/* Window with jaali (left), faint fog-light from the lane. */}
      <rect x={60} y={560} width={260} height={360} fill="#141b28" />
      <Glow id="rmw" cx={190} cy={740} r={300} opacity={0.18} color="#9fb4d6" />
      <g stroke="#05060a" strokeWidth={10}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M ${100 + k * 60} 560 V 920`} />)}<path d="M 60 680 H 320 M 60 800 H 320" /></g>
      <rect x={60} y={560} width={260} height={360} fill="none" stroke="#2a1c10" strokeWidth={22} />
      {/* The door's edge (right). */}
      <rect x={930} y={520} width={150} height={860} fill="#2f4a5a" />
      {Array.from({ length: 8 }).map((_, r) => <circle key={r} cx={990} cy={580 + r * 96} r={8} fill="#9c7a2e" />)}
      <rect x={918} y={500} width={24} height={880} fill="#2a1c10" />
      <rect x={942} y={1372} width={140} height={8} fill="#ffd58a" opacity={0.6 * (0.85 + 0.15 * noise2D('rmu', t * 4, 0))} />
      {doorAjar > 0 && (
        <g>
          <rect x={942} y={520} width={140} height={860} fill="#7a8aa6" opacity={0.55 * doorAjar} />
          <FogBank t={t} y={1200} id="rmdf" opacity={0.5 * doorAjar} spread={120} color="#9fb0cc" />
          <polygon points={`942,520 ${942 + 138 * (1 - doorAjar) + 20},540 ${942 + 138 * (1 - doorAjar) + 20},1360 942,1380`} fill="#2f4a5a" />
          <polygon points="942,1380 1080,1380 1080,1700 820,1700" fill="#9fb0cc" opacity={0.18 * doorAjar} />
        </g>
      )}
      {/* Niche with a dark diya on the back wall. */}
      <path d="M 560 520 h 120 v 120 h -120 Z M 560 520 q 60 -60 120 0" fill="#07080b" />
      <Lantern x={150} y={1260} s={0.55} t={t} id="rml" lit={0.75} glow={0.75} />
      {/* Maa and Chutki under one quilt on the far cot. */}
      <g transform="translate(470 1060) scale(0.62)">
        <Khaat w={760} />
        <path d="M -330 -16 Q -320 -110 -200 -120 Q 0 -150 200 -110 Q 330 -90 340 -16 Z" fill="#5a3a3e" />
        <ellipse cx={-280} cy={-120} rx={56} ry={46} fill="#2a1f22" />
        <path d="M -330 -110 Q -290 -180 -230 -150 Q -220 -100 -250 -80 Z" fill="#6a5a5e" />
        {chutki
          ? <ellipse cx={-150} cy={-100} rx={36} ry={30} fill="#2a1f22" />
          : <path d="M -200 -112 Q -150 -60 -60 -118 Q -30 -60 -40 -16 L -210 -16 Z" fill="#3a2428" />}
      </g>
      <Breath t={t} x={470 - 280 * 0.62 + 30} y={1060 - 140 * 0.62} s={0.7} every={3.4} seed={0.4} />
      {chutki && <Breath t={t} x={470 - 150 * 0.62 + 20} y={1060 - 110 * 0.62} s={0.5} every={2.6} seed={1.7} />}
      {/* Papa's cot. */}
      <g transform={`translate(540 1300) scale(${sx} 1)`}>
        <Khaat w={720} />
        <Sleeper t={t} headLeft={feetRight} pillowLeft={!pillowRight} w={720} />
      </g>
      {/* Manu kneeling at the foot of the cot (from behind: the woollen cap). manu 0..1 = how visible. */}
      {manu > 0 && (
        <g opacity={manu} transform="translate(820 1500)">
          <path d="M -120 0 Q -110 -170 0 -190 Q 110 -170 120 0 Z" fill="#141820" />
          <ellipse cx={0} cy={-250} rx={70} ry={78} fill="#10131a" />
          <path d="M -72 -250 Q -66 -340 0 -344 Q 66 -340 72 -250 Q 0 -268 -72 -250 Z" fill="#2a2f3a" />
          <path d="M -72 -250 Q 0 -268 72 -250 L 72 -232 Q 0 -250 -72 -232 Z" fill="#3a404d" />
          <Breath t={t} x={-40} y={-260} s={0.8} every={2.9} seed={0.9} dir={-1} />
        </g>
      )}
      <rect width={1080} height={1920} fill="#000" opacity={0.18 + dark} />
    </Zoom>
  );
};

// Highway at dawn in fog: the white van going by, its back windows frosted over white; driver and Papa in front.
export const VanHighway: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <defs>
      <linearGradient id="vhs" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8f97a3" />
        <stop offset="100%" stopColor="#c9c6bc" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#vhs)" />
    {/* Trees and poles going past, ghosted by the fog. */}
    {Array.from({ length: 7 }).map((_, i) => {
      const x = 1200 - (((t * 260 + i * 220) % 1500));
      return <g key={i} opacity={0.45}><rect x={x} y={760} width={14} height={420} fill="#4a4e54" /><ellipse cx={x + 6} cy={760} rx={110} ry={140} fill="#5a6058" /></g>;
    })}
    <FogBank t={t} y={980} id="vhf" opacity={0.7} spread={200} color="#e6e2d6" />
    <rect y={1180} width={1080} height={740} fill="#3a3a3c" />
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={1100 - ((t * 900 + i * 260) % 1400)} y={1420} width={120} height={14} fill="#d8d4c6" opacity={0.7} />)}
    {/* The van. */}
    <g transform={`translate(${lerp(200, 300, p)} ${1180 + Math.sin(t * 9) * 2})`}>
      <path d="M 0 0 L 0 -300 Q 0 -330 30 -330 L 470 -330 Q 540 -330 580 -250 L 640 -150 L 650 0 Z" fill="#ecebe6" />
      <rect x={0} y={-60} width={650} height={20} fill="#b3121b" opacity={0.6} />
      {/* Back windows: frosted white (cold inside). */}
      {[30, 170].map((x) => <rect key={x} x={x} y={-300} width={120} height={110} rx={8} fill="#f4f6f8" />)}
      {[30, 170].map((x) => <rect key={`f${x}`} x={x + 6} y={-294} width={108} height={98} rx={6} fill="#dfe6ee" opacity={0.8 + 0.2 * noise2D(`vf${x}`, t, 0)} />)}
      {/* Front window: two heads, the passenger still, not turning. */}
      <path d="M 330 -300 L 470 -300 Q 520 -300 545 -240 L 560 -190 L 330 -190 Z" fill="#2a3442" />
      <circle cx={400} cy={-238} r={30} fill="#141820" />
      <circle cx={490} cy={-236} r={30} fill="#141820" />
      {[120, 520].map((x) => (
        <g key={x} transform={`translate(${x} 0) rotate(${t * 600})`}>
          <circle r={62} fill="#141416" />
          <circle r={26} fill="#5a5a5e" />
          {[0, 1, 2, 3].map((k) => <path key={k} d={`M 0 0 L ${Math.cos((k * Math.PI) / 2) * 24} ${Math.sin((k * Math.PI) / 2) * 24}`} stroke="#2a2a2c" strokeWidth={6} />)}
        </g>
      ))}
    </g>
    <FogBank t={t} y={1240} id="vhf2" opacity={0.45} spread={160} color="#e6e2d6" />
  </g>
);

// Inside the van from the back seat: the two front seats (driver in a cap, Papa: the back of his head, never
// turning), the windscreen full of fog; Maa at the side window, her pallu over her head, Chutki asleep on her
// lap. Maa's breath and Manu's show in the cold (bottom of frame); Papa's never does. talk = Maa speaking.
export const VanInside: React.FC<{ t: number; talk: number }> = ({ t, talk }) => {
  const mo = talk * (0.3 + 0.7 * Math.abs(noise2D('vim', t * 7, 0)));
  return (
    <g>
      <rect width={1080} height={1920} fill="#1a1c22" />
      {/* Windscreen. */}
      <path d="M 80 380 L 1000 380 L 1040 820 L 40 820 Z" fill="#bfc4c6" />
      <FogBank t={t} y={640} id="vif" opacity={0.6} spread={140} color="#f2efe6" />
      {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={520 - 6} y={820 - ((t * 300 + i * 120) % 440)} width={12} height={40} fill="#e8e4d8" opacity={0.6} />)}
      <rect x={0} y={820} width={1080} height={160} fill="#22252c" />
      {/* Front seats and heads. */}
      {[300, 760].map((x, i) => (
        <g key={x}>
          <rect x={x - 170} y={760} width={340} height={520} rx={40} fill="#2c3038" />
          <ellipse cx={x} cy={720} rx={96} ry={110} fill="#15171c" />
          {i === 0 && <path d={`M ${x - 100} 690 Q ${x} 590 ${x + 100} 690 L ${x + 120} 700 L ${x - 120} 700 Z`} fill="#3a3f4a" />}
          {i === 1 && <path d={`M ${x - 90} 690 Q ${x - 70} 610 ${x} 608 Q ${x + 70} 610 ${x + 90} 690 Q ${x} 660 ${x - 90} 690 Z`} fill="#4a4642" />}
        </g>
      ))}
      <Breath t={t} x={300} y={700} s={0.8} every={3.6} seed={0.2} />
      {/* Maa at the side window, Chutki on her lap. */}
      <rect x={760} y={1060} width={320} height={420} fill="#7c8288" />
      <FogBank t={t} y={1250} id="viw" opacity={0.5} spread={120} color="#eeeae0" />
      <g transform="translate(760 1420)">
        <path d="M -200 500 Q -220 260 -120 180 Q -40 130 60 170 Q 120 220 140 500 Z" fill="#5a3a3e" />
        {/* Head and pallu, face in profile toward the window. */}
        <path d="M -120 40 Q -130 -120 -20 -150 Q 90 -150 100 -40 Q 110 60 60 140 L -110 160 Q -140 110 -120 40 Z" fill="#6a4a50" />
        <path d="M 30 -110 Q 80 -110 86 -50 Q 92 -10 80 20 Q 94 30 84 44 Q 70 52 74 64 Q 60 86 30 80 Z" fill="#8a6450" />
        <path d={`M 74 ${50} q 8 ${2 + mo * 8} 0 ${6 + mo * 10}`} stroke="#3a1a14" strokeWidth={4} fill="none" />
        <path d="M 60 -40 q 10 -6 18 0" stroke="#2a160e" strokeWidth={4} fill="none" />
        <path d="M 60 -36 q 6 26 -4 40" stroke="#c8d0d8" strokeWidth={2} fill="none" opacity={0.5} />
        {/* Chutki asleep on her lap. */}
        <ellipse cx={-40} cy={300} rx={70} ry={58} fill="#2a1f1c" />
        <path d="M -150 380 Q -60 300 80 340 Q 120 420 60 480 L -160 480 Z" fill="#6a2a3a" />
        <Breath t={t} x={110} y={60} s={0.8} every={3.0} seed={1.1} />
      </g>
      {/* Manu's own breath, at the bottom of frame. */}
      <Breath t={t} x={500} y={1800} s={1.1} every={3.3} seed={2.0} />
    </g>
  );
};

// The lane by day with a real funeral coming up it: four ordinary bearers, mourners behind, marigold
// petals falling. p moves the bier closer.
export const GaliFuneral: React.FC<{ t: number; p: number; wash?: number }> = ({ t, p, wash = 0 }) => {
  const d = lerp(0.78, 0.5, p);
  return (
    <Zoom z={1.02 + p * 0.06} cx={540} cy={1000}>
      <Lane t={t} id="gf" pal={DAY} />
      <Crowd t={t} />
      <FogBank t={t} y={1000} id="gff" opacity={0.3} spread={180} color="#e8e0cc" />
      <g transform={`translate(540 ${GROUND(d)}) scale(${scaleAt(d)})`}><Bier t={t} id="gfb" lift={0} light={1} full /></g>
      {Array.from({ length: 24 }).map((_, i) => {
        const x = ((i * 113) % 1080) + Math.sin(t + i) * 30, y = ((i * 211 + t * 120) % 1900);
        return <ellipse key={i} cx={x} cy={y} rx={9} ry={6} fill={i % 3 ? '#e8801a' : '#f2c12e'} opacity={0.75} transform={`rotate(${(t * 90 + i * 40) % 360} ${x} ${y})`} />;
      })}
      <Ash t={t} n={30} color="#8c867a" opacity={0.3} speed={0.6} />
      {wash > 0 && <rect x={-200} y={-200} width={1480} height={2320} fill="#f6f4ee" opacity={wash} />}
    </Zoom>
  );
};

// House no. 4 from the lane: three old storeys, the blue door below with its toran and a painted "४", the
// family going in (four of them: Papa too); above, Amma's window with chalk marks. p tilts up from the
// door (0) to her window (1); go 0..1 walks the family in.
export const Makaan4: React.FC<{ t: number; p: number; go: number }> = ({ t, p, go }) => (
  <Zoom z={1.25} cx={540} cy={lerp(1500, 620, p)}>
    <rect x={-200} y={-400} width={1480} height={2800} fill="#8a7a64" />
    <rect x={-200} y={1860} width={1480} height={600} fill="#4b4237" />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${(i * 113) % 1080} 0 q 12 400 -6 ${900 + (i % 4) * 200}`} stroke="#3e4a2c" strokeWidth={18} opacity={0.2} fill="none" />)}
    {/* Storey lines and windows. */}
    {[480, 980].map((y) => <rect key={y} x={0} y={y} width={1080} height={26} fill="#5a4a3a" />)}
    {[[120, 1100], [760, 1100], [760, 600]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width={200} height={260} fill="#1a1612" stroke="#3a2414" strokeWidth={14} />)}
    {/* Amma's window, top left: her shape in the dark, chalk marks all round the frame. */}
    <rect x={100} y={560} width={280} height={340} fill="#0a0b0e" stroke="#2a1a10" strokeWidth={18} />
    <path d="M 180 900 Q 170 720 240 700 Q 310 720 300 900 Z" fill="#c9c2b2" opacity={0.75} />
    <ellipse cx={240} cy={720} rx={34} ry={42} fill="#6b4129" />
    <g stroke="#ece6d6" strokeWidth={3} opacity={0.8}>
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${106 + (i % 2) * 260} ${574 + i * 26} h 16`} />)}
    </g>
    {/* The house number, painted. */}
    <rect x={720} y={1460} width={90} height={90} rx={8} fill="#e8e0cc" />
    <text x={765} y={1528} textAnchor="middle" fontFamily="Mukta" fontWeight={800} fontSize={64} fill="#2f4a5a">४</text>
    {/* The blue door from outside, its toran. */}
    <rect x={380} y={1360} width={300} height={500} fill="#2f4a5a" stroke="#2a1c10" strokeWidth={18} />
    <path d="M 530 1360 V 1860" stroke="#1d3240" strokeWidth={6} />
    {Array.from({ length: 5 }).map((_, r) => [0, 1, 2, 3].map((k) => <circle key={`${r}${k}`} cx={410 + k * 70 + (k > 1 ? 20 : 0)} cy={1410 + r * 96} r={7} fill="#9c7a2e" />))}
    {Array.from({ length: 11 }).map((_, k) => <circle key={k} cx={380 + k * 30} cy={1370 + Math.sin((k / 10) * Math.PI) * 26} r={10} fill={k % 3 ? '#e8801a' : '#f2c12e'} />)}
    {/* The family going in, from behind: Papa (tall, grey hair, sweater), Maa (pallu), Chutki, Manu (cap). */}
    {[
      { x: 470, h: 330, head: '#3a3632', body: '#3a4250', w: 92 },
      { x: 560, h: 300, head: '#6a4a50', body: '#6a4a50', w: 86 },
      { x: 620, h: 190, head: '#1a1410', body: '#6a2a3a', w: 56 },
      { x: 690, h: 310, head: '#2a2f3a', body: '#1e2430', w: 90 },
    ].map((f, i) => {
      const k = Math.min(1, Math.max(0, go * 1.6 - i * 0.18));
      return (
        <g key={i} opacity={1 - k} transform={`translate(${lerp(f.x, 530, k)} ${1860 - k * 20}) scale(${1 - k * 0.2})`}>
          <path d={`M ${-f.w / 2} 0 Q ${-f.w / 2 - 6} ${-f.h * 0.75} 0 ${-f.h * 0.8} Q ${f.w / 2 + 6} ${-f.h * 0.75} ${f.w / 2} 0 Z`} fill={f.body} />
          <circle cx={0} cy={-f.h * 0.88} r={f.w * 0.36} fill={f.head} />
        </g>
      );
    })}
    <Ash t={t} n={24} color="#8c867a" opacity={0.3} speed={0.5} />
  </Zoom>
);

// Close: Papa's bare feet in Manu's hands at the end of the cot: grey, a little blue at the toes, a thin
// thread of smoke going up from the hem of his clothes, as if he had just stood by a fire.
export const ColdFeet: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#0b0d12" />
    <Glow id="cfg" cx={160} cy={1500} r={900} opacity={0.25} />
    {/* The end of the cot: the frame, the grey sheet and the hem of his dhoti, his two soles toward us. */}
    <rect x={0} y={1380} width={1080} height={70} fill="#4a321c" />
    <g stroke="#7a6040" strokeWidth={4} opacity={0.6}>{Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M ${i * 38} 1384 l 20 60`} />)}</g>
    <path d="M -20 1400 Q 0 760 260 640 Q 540 560 820 640 Q 1080 760 1100 1400 Z" fill="#4c5260" />
    <path d="M 220 1000 Q 540 900 860 1000 L 880 1080 Q 540 990 200 1080 Z" fill="#cfc8b8" opacity={0.85} />
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${540 + sd * 160} 1060)`}>
        {/* Sole: heel at the bottom, toes on top; grey, gone blue at the toes. */}
        <path d="M -95 330 Q -120 160 -110 20 Q -100 -60 0 -70 Q 100 -60 110 20 Q 120 160 95 330 Q 0 380 -95 330 Z" fill="#8a7a72" />
        <path d="M -110 20 Q -100 -60 0 -70 Q 100 -60 110 20 Q 0 0 -110 20 Z" fill="#8fa6c8" opacity={0.45} />
        <path d="M -60 140 Q 0 170 60 140 M -50 240 Q 0 262 50 238" stroke="#5a4a44" strokeWidth={4} fill="none" opacity={0.6} />
        {[[-84, -66, 22], [-44, -96, 22], [0, -108, 24], [44, -98, 24], [86 , -70, 28]].map(([x, y, r], k) => (
          <g key={k}>
            <ellipse cx={x * sd} cy={y} rx={r * 0.85} ry={r} fill="#867a7a" />
            <ellipse cx={x * sd} cy={y - r * 0.4} rx={r * 0.5} ry={r * 0.35} fill="#b8c8e0" opacity={0.5} />
          </g>
        ))}
      </g>
    ))}
    {/* Manu's warm fingers on the cold sole (bottom right), sweater cuff. */}
    <g transform="translate(800 1640) rotate(-28)">
      <rect x={-140} y={40} width={280} height={260} rx={40} fill="#3a4250" />
      <path d="M -120 60 Q -130 -60 -60 -80 L 90 -80 Q 140 -60 130 60 Z" fill="#b08060" />
      {[-90, -40, 10, 60].map((x, i) => <rect key={i} x={x} y={-200 + Math.abs(i - 1.5) * 20} width={42} height={150} rx={21} fill="#b88a68" />)}
    </g>
    {/* Smoke from the hem, as if he had just stood by a fire. */}
    {Array.from({ length: 7 }).map((_, i) => {
      const ph = (t * 0.22 + i / 7) % 1;
      return <ellipse key={i} cx={540 + Math.sin(ph * 6 + i) * 50 + (i % 2 ? 120 : -120)} cy={980 - ph * 600} rx={20 + ph * 80} ry={14 + ph * 46} fill="#c9ccd2" opacity={(1 - ph) * 0.3} />;
    })}
    <Breath t={t} x={500} y={1860} s={1.2} every={3.1} seed={0.6} />
  </g>
);

// Dark: lying on the floor by the window, the lane's fog-light through the jaali; he lifts his head (back of
// the woollen cap). rise 0..1.
export const DarkWake: React.FC<{ t: number; rise: number }> = ({ t, rise }) => (
  <g>
    <rect width={1080} height={1920} fill="#05070b" />
    <rect x={300} y={300} width={480} height={640} fill="#101826" />
    <Glow id="dwg" cx={540} cy={620} r={600} opacity={0.2} color="#9fb4d6" />
    <g stroke="#04050a" strokeWidth={18}>{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${340 + k * 100} 300 V 940`} />)}<path d="M 300 520 H 780 M 300 740 H 780" /></g>
    <rect x={300} y={300} width={480} height={640} fill="none" stroke="#1a120a" strokeWidth={36} />
    <FogBank t={t} y={700} id="dwf" opacity={0.25} spread={120} color="#8a9ab8" />
    <rect y={1300} width={1080} height={620} fill="#07080c" />
    <g transform={`translate(540 ${1700 - rise * 260})`}>
      <ellipse cx={0} cy={0} rx={150} ry={160} fill="#0d0f15" />
      <path d="M -152 0 Q -146 -190 0 -198 Q 146 -190 152 0 Q 0 -34 -152 0 Z" fill="#232833" />
      <path d="M -152 0 Q 0 -34 152 0 L 154 40 Q 0 4 -154 40 Z" fill="#2f3542" />
    </g>
  </g>
);

// Looking out through the window's jaali at the night lane: the grille dark in front, his fingers on the bars.
export const JaaliPOV: React.FC<{ t: number; d: number; lift: number; z?: number }> = ({ t, d, lift, z = 1 }) => (
  <g>
    <GaliNight t={t} d={d} lift={lift} z={z} />
    <g stroke="#030407" strokeWidth={22}>
      {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M ${90 + k * 180} 0 V 1920`} />)}
      <path d="M 0 520 H 1080 M 0 1500 H 1080" />
    </g>
    {[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={180 + k * 180} cy={520} r={40} fill="none" stroke="#030407" strokeWidth={14} />)}
    <rect x={0} y={0} width={1080} height={1920} fill="none" stroke="#06070a" strokeWidth={110} />
    {[[270, 1640, 20], [450, 1650, -16]].map(([x, y, r], i) => <Hand key={i} x={x} y={y} rot={r} s={1.1} skin="#5a4030" sleeve="#1e2430" />)}
  </g>
);

// Papa's face from above, upside down (Manu standing at his head): eyes shut, lips moving in his sleep, the
// cold blue of the window on him. No breath from his mouth; Manu's own breath drifts in at the bottom.
export const PapaFace: React.FC<{ t: number; talk: number; z?: number }> = ({ t, talk, z = 1 }) => (
  <Zoom z={z} cx={540} cy={900}>
    <rect width={1080} height={1920} fill="#0b0d12" />
    <rect x={0} y={1260} width={1080} height={300} fill="#3a2614" />
    <path d="M 0 1180 Q 540 1120 1080 1180 L 1080 1300 L 0 1300 Z" fill="#525866" />
    <g transform="rotate(180 540 900)">
      <ManFace cx={540} cy={900} s={1.5} t={t} id="pfc" pal="phone" eyes="closed" talk={talk} old hair="#4a4640" shadow={0.35} />
    </g>
    <rect width={1080} height={1920} fill="#1a2840" opacity={0.25} />
    <Breath t={t} x={540} y={1840} s={1.3} every={3.0} seed={0.3} />
  </Zoom>
);

// Under the door: lamplight from outside under the blue door; marigold petals sliding in over the threshold
// (in 0..1), then three pairs of bare feet standing in the light (feet 0..1).
export const UnderDoor: React.FC<{ t: number; inP: number; feet: number; z?: number }> = ({ t, inP, feet, z = 1 }) => (
  <Zoom z={z} cx={540} cy={1500}>
    <BanarasDoor t={t} under={0.95} crack={0.85} pairs={feet > 0 ? 3 : 0} pairsOp={feet} />
    {Array.from({ length: 11 }).map((_, i) => {
      const q = Math.max(0, Math.min(1, inP * 1.4 - (i % 5) * 0.08));
      return <ellipse key={i} cx={340 + i * 40 + (i % 2) * 10} cy={1556 + q * (40 + (i % 3) * 30)} rx={10} ry={7} fill={i % 3 ? '#e8801a' : '#f2c12e'} opacity={q > 0 ? 1 : 0} />;
    })}
  </Zoom>
);

export { GaliNight };
