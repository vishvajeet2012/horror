// Story 4 (सुरंग 33) Part 4 "भूलना" shots. Each returns SVG for a 1080x1920 frame; t = seconds.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { ManFace } from './kp-people';
import { GirlFace, Hand, INK, mixHex, Pine, Ridge, Snow, SNOW } from './sr';

const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const ease = (p: number) => p * p * (3 - 2 * p);

// A candle on a saucer. Origin = the saucer. Its light wobbles; amount 0..1.
const Candle: React.FC<{ x: number; y: number; s?: number; t: number; amount?: number; id: string }> = ({ x, y, s = 1, t, amount = 1, id }) => {
  const f = 0.85 + 0.15 * noise2D(`cd${id}`, t * 6, 0), lean = noise2D(`cl${id}`, t * 2, 0) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <radialGradient id={`cg-${id}`}>
          <stop offset="0%" stopColor="#ffb85a" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#ffb85a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={0} cy={-150} r={520} fill={`url(#cg-${id})`} opacity={f * amount} />
      <ellipse cx={0} cy={0} rx={70} ry={16} fill="#4a3a2a" />
      <rect x={-22} y={-110} width={44} height={110} rx={6} fill="#efe6d4" />
      {amount > 0 && <path d={`M 0 -112 C -16 -136 ${-6 + lean} -170 ${lean} -196 C ${6 + lean} -170 16 -136 0 -112 Z`} fill="#ffd27a" opacity={amount} />}
      {amount > 0 && <ellipse cx={lean * 0.5} cy={-136} rx={6} ry={12} fill="#fff6dc" opacity={amount} />}
    </g>
  );
};

// ---------- The storm ----------

// Snowed in: the old hotel in a blizzard; off 0..1 = the power dies, window by window.
export const StormHotel: React.FC<{ t: number; off: number }> = ({ t, off }) => (
  <g>
    <rect width={1080} height={1920} fill="#0d1220" />
    <Ridge y={600} amp={120} seed="sh" fill="#151c2c" snowCap={22} />
    <rect x={120} y={700} width={840} height={780} fill="#2b2f3c" />
    <path d="M 80 720 L 540 470 L 1000 720 Z" fill="#3a2a30" />
    <path d="M 80 720 L 540 470 L 1000 720" stroke={SNOW} strokeWidth={22} fill="none" />
    {Array.from({ length: 12 }).map((_, i) => {
      const r = Math.floor(i / 4), c = i % 4, dark = off * 12 > ((i * 7) % 12);
      return <rect key={i} x={190 + c * 190} y={800 + r * 210} width={120} height={150} rx={8} fill={dark ? '#0b0e16' : '#ffcf7a'} opacity={dark ? 1 : 0.9} />;
    })}
    <rect x={0} y={1460} width={1080} height={460} fill="#dfe6ee" />
    <path d="M 0 1480 C 200 1420 400 1500 600 1440 C 800 1390 960 1460 1080 1430 L 1080 1920 L 0 1920 Z" fill="#eef3f8" />
    {[80, 1000].map((x) => <Pine key={x} x={x} y={1500} h={420} fill="#0f1c1a" />)}
    <Snow t={t} n={160} wind={260} fast={2.4} opacity={0.9} />
  </g>
);

// ---------- Candlelight ----------

// The room with the power out: one candle on the floor, and her beside it, knees drawn up, lit from below.
export const CandleRoom: React.FC<{ t: number; talk: number; laugh: number; smile: number; tilt: number; zoom: number }> = ({ t, talk, laugh, smile, tilt, zoom }) => {
  const z = 1 + ease(zoom) * 0.6;
  return (
    <g>
      <g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
        <rect width={1080} height={1920} fill="#0c0806" />
        {Array.from({ length: 13 }).map((_, i) => <rect key={i} x={i * 86} y={0} width={5} height={1500} fill="#000" opacity={0.3} />)}
        <GirlFace cx={600} cy={880} s={1.15} t={t} id="cr" light="candle" copy={0.6} talk={talk} laugh={laugh} smile={smile} tilt={tilt} look={-0.25} />
        <rect x={0} y={1500} width={1080} height={420} fill="#1a120c" />
        <Candle x={300} y={1560} s={1.1} t={t} id="cr" />
      </g>
    </g>
  );
};

// Memory, warm and wet: the steel tiffin he threw out in the rain, karela spilled in the puddle.
export const TiffinRain: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#7a6a52" />
    <rect x={0} y={900} width={1080} height={1020} fill="#5e5140" />
    <ellipse cx={540} cy={1320} rx={460} ry={170} fill="#8d8a86" opacity={0.6} />
    <g transform="translate(470 1300) rotate(-18)">
      <rect x={-170} y={-120} width={340} height={200} rx={30} fill="#c9ccd1" />
      <rect x={-170} y={-120} width={340} height={40} rx={20} fill="#e6e8ec" />
      <path d="M -120 -150 Q 0 -230 120 -150" stroke="#9aa0a8" strokeWidth={16} fill="none" />
    </g>
    {[[740, 1360], [820, 1300], [700, 1420], [880, 1400]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${i * 40})`}>
        <ellipse cx={0} cy={0} rx={46} ry={20} fill="#4f7a2e" />
        {[-24, -8, 8, 24].map((d) => <circle key={d} cx={d} cy={-4} r={4} fill="#3a5a20" />)}
      </g>
    ))}
    {Array.from({ length: 60 }).map((_, i) => {
      const x = (i * 97) % 1080, y = ((i * 211 + t * 1400) % 2100) - 100;
      return <path key={i} d={`M ${x} ${y} l -16 70`} stroke="#d9e2ec" strokeWidth={3} opacity={0.5} />;
    })}
    {Array.from({ length: 6 }).map((_, i) => {
      const ph = (t * 1.2 + i * 0.17) % 1;
      return <ellipse key={`r${i}`} cx={300 + i * 110} cy={1330 + (i % 2) * 60} rx={20 + ph * 60} ry={(20 + ph * 60) * 0.3} fill="none" stroke="#c9d3df" strokeWidth={3} opacity={0.6 * (1 - ph)} />;
    })}
    <rect width={1080} height={1920} fill="#c8913e" opacity={0.22} />
  </g>
);

// The two of them by the candle: his dark shoulder in the foreground, her across the flame, smiling.
export const CandleBoth: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#0c0806" />
    <GirlFace cx={680} cy={860} s={0.85} t={t} id="cb" light="candle" copy={0.6} smile={0.75} look={-0.5} />
    <rect x={0} y={1400} width={1080} height={520} fill="#1a120c" />
    <Candle x={600} y={1460} s={0.9} t={t} id="cb" />
    <path d="M -100 1920 C -60 1500 40 1260 200 1200 C 230 1060 330 1000 400 1060 C 450 1110 440 1220 400 1270 C 500 1360 560 1600 580 1920 Z" fill="#040302" />
  </g>
);

// ---------- 3:33 ----------

// The tunnel's dark full of pale hands reaching for you. p 0..1 brings them closer.
export const HandsDark: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    {Array.from({ length: 9 }).map((_, i) => {
      const x = 120 + ((i * 283) % 860), y = 700 + ((i * 397) % 900), s = 0.45 + (i % 3) * 0.2 + ease(p) * 0.35;
      const sway = noise2D(`hd${i}`, t * 0.8, 0) * 12;
      return (
        <g key={i} opacity={0.25 + ((i % 3) + 1) * 0.2 * (0.4 + ease(p) * 0.6)}>
          <Hand x={x + sway} y={y + 260 * s} rot={(i % 5) * 12 - 24} s={s} skin="#b8c7da" line="#1b2232" spread={1.3} />
        </g>
      );
    })}
    <rect width={1080} height={1920} fill="#05070c" opacity={0.25} />
  </g>
);

// Real Dishu in the dark, in the light of her dying phone, forgetting: the light drains off her.
export const Forgetting: React.FC<{ t: number; fade: number }> = ({ t, fade }) => (
  <g>
    <rect width={1080} height={1920} fill={INK} />
    <g opacity={1 - ease(fade) * 0.85}>
      <GirlFace cx={540} cy={860} s={1.6} t={t} id="fg" light="phone" cry={0.4} tears={0.6} look={0.6} lookY={0.4} copy={ease(fade) * 0.4} />
    </g>
  </g>
);

// ---------- The window ----------

// Her room's window from inside, the candle low: three knocks rattle the panes.
export const WindowKnock: React.FC<{ t: number; knocks: number[] }> = ({ t, knocks }) => {
  let j = 0;
  for (const k of knocks) if (t >= k && t < k + 0.15) j = (1 - (t - k) / 0.15) * 8;
  return (
    <g>
      <rect width={1080} height={1920} fill="#0c0806" />
      <g transform={`translate(${j * Math.sin(t * 90)} 0)`}>
        <rect x={180} y={360} width={720} height={980} rx={12} fill="#141c2c" />
        <g clipPath="url(#wkWin)"><Snow t={t} n={50} wind={60} opacity={0.6} /></g>
        <defs><clipPath id="wkWin"><rect x={180} y={360} width={720} height={980} /></clipPath></defs>
        <path d="M 180 850 H 900 M 540 360 V 1340" stroke="#2b1c12" strokeWidth={24} />
        <rect x={180} y={360} width={720} height={980} rx={12} fill="none" stroke="#2b1c12" strokeWidth={34} />
      </g>
      <Candle x={220} y={1700} s={1.0} t={t} id="wk" />
      <rect x={0} y={1640} width={1080} height={280} fill="#1a120c" opacity={0.8} />
    </g>
  );
};

// A figure standing in the snow, face turned up at the window. Origin = feet.
const LookingUp: React.FC<{ x: number; y: number; s: number; t: number; i: number; coat: string }> = ({ x, y, s, t, i, coat }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -60 0 L -54 -300 C -90 -320 -100 -440 -80 -500 C -66 -540 -34 -548 -26 -566 L 26 -566 C 34 -548 66 -540 80 -500 C 100 -440 90 -320 54 -300 L 60 0 Z" fill={coat} />
    <ellipse cx={0} cy={-620} rx={50} ry={58} fill="#c9d3df" />
    <ellipse cx={-16} cy={-638} rx={9} ry={12} fill="#05070c" />
    <ellipse cx={16} cy={-638} rx={9} ry={12} fill="#05070c" />
    <path d={`M -14 ${-596 + noise2D(`lu${i}`, t, 0)} q 14 6 28 0`} stroke="#05070c" strokeWidth={4} fill="none" />
  </g>
);

// Down in the snow below the window: a line of people looking up at you. The lamp throws the post's
// shadow long across the snow — theirs, nothing.
export const PeopleBelow: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill="#0b1018" />
    <path d="M 0 0 L 1080 0 L 1080 1920 L 0 1920 Z" fill="#c9d2dd" opacity={0.12} />
    <rect x={0} y={300} width={1080} height={1620} fill="#aeb9c6" />
    <circle cx={880} cy={520} r={300} fill="#ffe0a0" opacity={0.25} />
    <rect x={870} y={420} width={20} height={520} fill="#121418" />
    <path d="M 880 940 L 40 1320 L 70 1350 L 890 950 Z" fill="#4a5466" opacity={0.6} />
    {[[200, 1100, 0.7, '#3a2a24'], [360, 1180, 0.72, '#22303e'], [540, 1260, 0.75, '#4a3a2a'], [720, 1180, 0.72, '#2a3a2a'], [880, 1300, 0.78, '#3a3a44']].map(([x, y, s, c], i) => (
      <LookingUp key={i} x={x as number} y={(y as number) + (1 - ease(p)) * 40} s={s as number} t={t} i={i} coat={c as string} />
    ))}
    <Snow t={t} n={60} wind={40} opacity={0.7} />
    <rect x={0} y={0} width={1080} height={1920} fill="none" stroke="#2b1c12" strokeWidth={60} />
  </g>
);

// ⚡ His brother's face pressed to the glass, eyes shining, the pane cracking around it.
export const GlassFace: React.FC<{ t: number; crack: number }> = ({ t, crack }) => (
  <g>
    <rect width={1080} height={1920} fill="#05070c" />
    <ManFace cx={540} cy={920} s={2.6} t={t} id="gf" pal="phone" eyes="shine" headOnly />
    <rect width={1080} height={1920} fill="#9fb4d6" opacity={0.12} />
    <g stroke="#e8eeff" strokeWidth={4} fill="none" opacity={crack}>
      {Array.from({ length: 9 }).map((_, i) => {
        const a = (i / 9) * Math.PI * 2, r1 = 140, r2 = 700;
        return <path key={i} d={`M ${540 + Math.cos(a) * r1} ${700 + Math.sin(a) * r1} L ${540 + Math.cos(a + 0.12) * r2 * 0.5} ${700 + Math.sin(a + 0.12) * r2 * 0.5} L ${540 + Math.cos(a - 0.05) * r2} ${700 + Math.sin(a - 0.05) * r2}`} />;
      })}
      <circle cx={540} cy={700} r={140} />
    </g>
  </g>
);

// ---------- Morning ----------

// Dawn in the room: she is sitting on the edge of her bed, facing him, watching. She hasn't slept.
export const DawnStare: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <g transform={`translate(560 900) scale(${1 + ease(p) * 0.25}) translate(-560 -900)`}>
      <rect width={1080} height={1920} fill="#2c3546" />
      {Array.from({ length: 13 }).map((_, i) => <rect key={i} x={i * 86} y={0} width={5} height={1500} fill="#000" opacity={0.25} />)}
      <rect x={640} y={260} width={380} height={520} rx={12} fill="#9aabc3" />
      <path d="M 640 520 H 1020 M 830 260 V 780" stroke="#2b1c12" strokeWidth={18} />
      <GirlFace cx={560} cy={840} s={0.95} t={t} id="ds" light="dark" copy={0.85} smile={0.2} />
      <rect x={160} y={1300} width={820} height={260} rx={30} fill="#26324a" />
      <rect x={0} y={1560} width={1080} height={360} fill="#141b2a" />
    </g>
  </g>
);

// His wrist on the blanket: five blue finger marks, frost glittering in them. marks 0..1.
export const Wrist: React.FC<{ t: number; marks: number }> = ({ t, marks }) => (
  <g>
    <rect width={1080} height={1920} fill="#2c3546" />
    <rect x={0} y={1100} width={1080} height={820} fill="#26324a" />
    <g transform="translate(-60 980) rotate(-8)">
      <rect x={0} y={0} width={560} height={300} rx={60} fill="#1b2433" />
      <rect x={500} y={30} width={560} height={240} rx={110} fill="#b48a6a" />
      <ellipse cx={1080} cy={150} rx={140} ry={130} fill="#b48a6a" />
      {[0, 1, 2, 3].map((k) => (
        <rect key={k} x={620 + k * 90} y={30 + (k % 2) * 8} width={56} height={240} rx={28} fill="#3a4e8a" opacity={0.65 * ease(marks)} />
      ))}
      <rect x={560} y={150} width={180} height={52} rx={26} fill="#3a4e8a" opacity={0.6 * ease(marks)} />
      {Array.from({ length: 30 }).map((_, i) => (
        <circle key={i} cx={620 + ((i * 41) % 360)} cy={40 + ((i * 67) % 220)} r={2 + (i % 3)} fill="#ffffff" opacity={ease(marks) * (0.4 + 0.6 * Math.abs(Math.sin(t * 3 + i)))} />
      ))}
    </g>
  </g>
);

// Her, close, at dawn: smiling — the wide one.
export const SmileClose: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#2c3546" />
    <GirlFace cx={540} cy={900} s={1.75} t={t} id="sc" light="dark" copy={1} smile={0.95} />
  </g>
);

// ---------- The fifth night: into the tunnel ----------

// Inside the tunnel by torchlight: wet stone, the rails, her pale hand in his. off: the torch dies.
// slip 0..1: her hand slides out of his.
export const TorchTunnel: React.FC<{ t: number; walk: number; off: number; slip: number }> = ({ t, walk, off, slip }) => {
  const flick = off > 0 ? (Math.sin(t * 50) > 0 ? 0.4 : 1) * (1 - off) : 0.92 + 0.08 * noise2D('tt', t * 8, 0);
  const bob = Math.sin(walk * 18) * 8;
  return (
    <g>
      <rect width={1080} height={1920} fill={INK} />
      <g opacity={flick}>
        <defs>
          <radialGradient id="torchBeam" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#fff2cc" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#fff2cc" stopOpacity={0} />
          </radialGradient>
        </defs>
        <path d="M 0 1920 L 0 300 Q 540 -60 1080 300 L 1080 1920 Z" fill="#141820" />
        {Array.from({ length: 10 }).map((_, i) => {
          const d = ((i * 0.1 + walk * 0.6) % 1), sc = 0.15 + d * d * 1.2;
          return <path key={i} d={`M ${540 - 560 * sc} ${880 + 900 * sc} L ${540 - 560 * sc} ${880 - 380 * sc} Q 540 ${880 - 760 * sc} ${540 + 560 * sc} ${880 - 380 * sc} L ${540 + 560 * sc} ${880 + 900 * sc}`} stroke="#252a34" strokeWidth={6 + d * 10} fill="none" opacity={0.3 + d * 0.5} />;
        })}
        {[-1, 1].map((sd) => <path key={sd} d={`M ${540 + sd * 30} 880 L ${540 + sd * 380} 1920`} stroke="#4a4d55" strokeWidth={12} />)}
        {Array.from({ length: 8 }).map((_, i) => { const d = ((i * 0.125 + walk * 0.6) % 1); return <rect key={i} x={540 - (40 + d * 380)} y={880 + d * d * 1040} width={(40 + d * 380) * 2} height={6 + d * 12} fill="#3a2e24" />; })}
        <ellipse cx={540} cy={860} rx={520} ry={600} fill="url(#torchBeam)" />
        {Array.from({ length: 5 }).map((_, i) => { const ph = (t * 0.9 + i * 0.21) % 1; return <ellipse key={i} cx={300 + i * 120} cy={500 + ph * 600} rx={3} ry={8} fill="#c9d6e6" opacity={0.6 * (1 - ph)} />; })}
      </g>
      <g transform={`translate(0 ${bob})`}>
        <Hand x={760} y={2080} rot={-20} s={1.5} skin={mixHex('#b48a6a', '#3a2a20', 1 - flick)} sleeve="#141922" spread={0.7} />
        <g opacity={(1 - ease(slip)) * Math.max(0.25, flick)}>
          <Hand x={420 - ease(slip) * 260} y={2060 + ease(slip) * 120} rot={30} s={1.4} skin="#c3cedb" line="#1b2232" curl={0.8} spread={0.5} />
        </g>
      </g>
    </g>
  );
};

// Pitch dark, and very far down the tunnel, a tiny light — her phone.
export const FarLight: React.FC<{ t: number }> = ({ t }) => {
  const b = 0.6 + 0.4 * Math.abs(noise2D('fl', t * 3, 0));
  return (
    <g>
      <rect width={1080} height={1920} fill="#020306" />
      <circle cx={540} cy={860} r={60} fill="#c8d6ff" opacity={0.08 * b} />
      <rect x={534} y={850} width={12} height={20} rx={2} fill="#dfe8ff" opacity={0.7 * b} />
    </g>
  );
};

// ⚡ Her face at his ear, mouth open on his name, eyes gone black.
export const DemonFace: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <rect width={1080} height={1920} fill="#05070c" />
    <GirlFace cx={560 - ease(p) * 40} cy={900} s={2.8 + ease(p) * 0.5} t={t} id="dmf" light="phone" copy={1} talk={1} voidEyes hang={0.8} body={false} />
  </g>
);

export { Pine, Ridge };
