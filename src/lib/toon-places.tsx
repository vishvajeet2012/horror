// Cartoon sets for the comedy reels (1080x1920): अपर्णा's bedroom (morning alarm / night), the classroom and its
// last bench, the bio lab (bench, board, skeleton, the specimen fridge), the school stairs, अर्शिता's room with
// the whiteboard, the school corridor, the inside of the lab fridge, and the title / end-card backdrops.
import React from 'react';
import { C, INK, capsule, ell, ln, o, star } from './toon';

const W = 1080, H = 1920;
const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const FLAGS = ['#ff6b9a', '#ffd23f', '#4cc9f0', '#7bd88f', '#b388ff'];

const Txt: React.FC<{ x: number; y: number; size: number; fill: string; font?: string; weight?: number; rot?: number; anchor?: 'start' | 'middle' | 'end'; children: React.ReactNode }> = ({
  x, y, size, fill, font = 'Baloo2', weight = 800, rot = 0, anchor = 'middle', children,
}) => <text x={x} y={y} fontFamily={font} fontWeight={weight} fontSize={size} fill={fill} textAnchor={anchor} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined}>{children}</text>;

export const Confetti: React.FC<{ t: number; n?: number; fall?: boolean }> = ({ t, n = 70, fall }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = rnd(i) * W + (fall ? Math.sin(t * 2 + i) * 20 : 0), y = fall ? ((rnd(i + 100) * H + t * (120 + rnd(i + 7) * 160)) % (H + 60)) - 30 : rnd(i + 100) * 1500;
      return <rect key={i} x={x} y={y} width={12} height={22} rx={3} fill={FLAGS[i % 5]} opacity={0.85} transform={`rotate(${rnd(i + 200) * 180 + (fall ? t * 200 * (rnd(i + 9) - 0.5) : 0)} ${x + 6} ${y + 11})`} />;
    })}
  </g>
);

export const Bunting: React.FC<{ y?: number; sag?: number }> = ({ y = 70, sag = 160 }) => (
  <g>
    <path d={`M -20 ${y} Q 540 ${y + sag} 1100 ${y}`} {...ln(3)} />
    {Array.from({ length: 12 }).map((_, i) => {
      const u = (i + 0.5) / 12, x = (1 - u) ** 2 * -20 + 2 * (1 - u) * u * 540 + u * u * 1100, yy = (1 - u) ** 2 * y + 2 * (1 - u) * u * (y + sag) + u * u * y;
      return <path key={i} d={`M ${x - 32} ${yy} L ${x + 32} ${yy} L ${x} ${yy + 72} Z`} {...o(FLAGS[i % 5], 3)} />;
    })}
  </g>
);

// ---------- अपर्णा's bedroom ----------

export const AlarmClock: React.FC<{ x: number; y: number; t: number; ring: number; s?: number }> = ({ x, y, t, ring, s = 1 }) => {
  const j = ring ? Math.sin(t * 60) * 6 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${j}) scale(${s})`}>
      {[-1, 1].map((sg) => <path key={sg} d={ell(sg * 52, -78, 30, 22)} {...o('#ffd23f')} />)}
      <path d={capsule([-40, 60], [-56, 86], 8)} {...o(INK)} />
      <path d={capsule([40, 60], [56, 86], 8)} {...o(INK)} />
      <path d={ell(0, 0, 86)} {...o('#ff6b6b', 6)} />
      <path d={ell(0, 0, 68)} {...o('#ffffff')} />
      <path d="M 0 0 L 0 -46 M 0 0 L 32 14" {...ln(7)} />
      {ring > 0 && [-1, 1].map((sg) => <path key={`r${sg}`} d={`M ${sg * 110} -60 L ${sg * 140} -80 M ${sg * 118} -10 L ${sg * 152} -12 M ${sg * 110} 40 L ${sg * 138} 60`} {...ln(6)} opacity={0.6 + 0.4 * Math.sin(t * 30)} />)}
    </g>
  );
};

export const Bedroom: React.FC<{ t: number; night?: boolean }> = ({ t, night }) => (
  <g>
    <rect width={W} height={H} fill={night ? '#2d2f63' : '#ffd9e6'} />
    <rect x={600} y={240} width={400} height={470} rx={14} {...o(night ? '#13163a' : '#bfe9ff', 8)} />
    {night ? (
      <g>
        <path d={ell(900, 340, 48)} fill="#fff6c9" />
        <path d={ell(922, 326, 42)} fill="#13163a" />
        {[[680, 300], [760, 420], [700, 560], [940, 520], [840, 620]].map(([x, y], i) => <path key={i} d={star(x, y, 12, 5)} fill="#fff6c9" opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />)}
      </g>
    ) : (
      <g>
        <path d={ell(800, 700, 150)} fill="#ffd23f" opacity={0.9} />
        <rect x={600} y={600} width={400} height={110} fill="#ffb0c8" opacity={0.6} />
      </g>
    )}
    <path d="M 800 240 L 800 710 M 600 470 L 1000 470" {...ln(8)} />
    <rect x={90} y={300} width={300} height={360} rx={10} {...o(night ? '#4b3f8f' : '#ffffff', 5)} />
    <Txt x={240} y={400} size={70} fill={night ? '#fff6c9' : '#e3263f'}>NEET</Txt>
    <Txt x={240} y={470} size={44} fill={night ? '#cfd3ff' : INK}>2027</Txt>
    <path d="M 240 600 C 200 560 196 520 228 520 C 240 520 240 532 240 540 C 240 532 240 520 252 520 C 284 520 280 560 240 600 Z" {...o('#ff6b9a', 4)} />
    {/* Bed: headboard, pillow, quilt. */}
    <rect x={40} y={980} width={1000} height={260} rx={30} {...o(night ? '#5b4a8f' : '#b97ad8', 6)} />
    <rect x={20} y={1200} width={1040} height={720} rx={20} {...o(night ? '#3e3a7a' : '#7bd0ff', 6)} />
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M ${60 + i * 150} 1260 L ${60 + i * 150} 1920`} {...ln(4, night ? '#5450a0' : '#5fb6e8')} />)}
    <path d={ell(300, 1180, 190, 70)} {...o('#ffffff', 6)} />
  </g>
);

// ---------- Classroom ----------

export const Classroom: React.FC<{ t: number }> = () => (
  <g>
    <rect width={W} height={H} fill="#cdeccf" />
    <rect x={0} y={1180} width={W} height={740} fill="#b4dcb8" />
    <rect x={70} y={200} width={940} height={470} rx={12} {...o('#2f5d4a', 14, '#8a5a32')} />
    <Txt x={540} y={300} size={70} fill="#f2efe6" font="Kalam" weight={700}>BIOLOGY</Txt>
    <Txt x={300} y={400} size={40} fill="#ffe680" font="Kalam" weight={700}>Ch-7: कोशिका</Txt>
    <path d="M 640 560 C 560 480 560 400 640 400 C 680 400 690 430 690 450 C 690 430 700 400 740 400 C 820 400 820 480 740 560 L 690 610 Z" {...ln(5, '#ff9cc4')} />
    <path d="M 690 450 L 690 560 M 640 470 L 740 470" {...ln(4, '#f2efe6')} />
    <Txt x={300} y={520} size={36} fill="#f2efe6" font="Kalam" weight={700}>पावरहाउस = माइटोकॉन्ड्रिया</Txt>
    <path d={ell(930, 820, 66)} {...o('#ffffff', 6)} />
    <path d="M 930 820 L 930 778 M 930 820 L 960 834" {...ln(6)} />
    <rect x={60} y={760} width={220} height={260} rx={8} {...o('#fffbe6', 5)} />
    <Txt x={170} y={830} size={30} fill={INK}>आज का विचार</Txt>
    <Txt x={170} y={890} size={26} fill="#2c4fa3" font="Kalam" weight={700}>पढ़ोगे तो</Txt>
    <Txt x={170} y={930} size={26} fill="#2c4fa3" font="Kalam" weight={700}>बढ़ोगे!</Txt>
  </g>
);

// The last bench's desk: the girls sit behind it, so only their upper bodies show. "A+A+R" carved in the top.
export const Desk: React.FC<{ y?: number }> = ({ y = 1440 }) => (
  <g>
    <rect x={-20} y={y} width={W + 40} height={46} rx={10} {...o('#d99a5b', 6)} />
    <rect x={10} y={y + 46} width={W - 20} height={H - y} {...o('#b97a3f', 6)} />
    {[80, 200, 330].map((d) => <path key={d} d={`M 40 ${y + d} C 300 ${y + d - 14} 700 ${y + d + 14} 1040 ${y + d}`} {...ln(3, '#9a6230')} />)}
    <Txt x={880} y={y + 34} size={30} fill="#8a5a32" font="Kalam" weight={700} rot={-3}>A+A+R</Txt>
  </g>
);

// ---------- Bio lab ----------

export const Skeleton: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 1.3) * 1.5} 0 -200)`}>
    <path d="M 0 -260 L 0 -200" {...ln(5)} />
    <path d={ell(0, -150, 46, 54)} {...o('#fbf6e8')} />
    {[-1, 1].map((sg) => <path key={sg} d={ell(sg * 17, -156, 12, 14)} fill={INK} />)}
    <path d="M -16 -118 L 16 -118 M -10 -126 L -10 -110 M 0 -126 L 0 -110 M 10 -126 L 10 -110" {...ln(3)} />
    <path d="M 0 -96 L 0 120" {...ln(10, '#fbf6e8')} />
    <path d="M 0 -96 L 0 120" {...ln(3)} />
    {[-60, -36, -12, 12].map((yy) => <path key={yy} d={`M -50 ${yy} C -20 ${yy - 16} 20 ${yy - 16} 50 ${yy}`} {...ln(7, '#fbf6e8')} />)}
    {[-1, 1].map((sg) => <path key={`a${sg}`} d={`M ${sg * 30} -84 L ${sg * 70} 10 L ${sg * 64} 110`} {...ln(9, '#fbf6e8')} />)}
    <path d="M -46 120 C -20 104 20 104 46 120 C 30 150 -30 150 -46 120 Z" {...o('#fbf6e8', 3)} />
  </g>
);

export const Fridge: React.FC<{ x: number; y: number; open?: number }> = ({ x, y, open = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={260} height={620} rx={26} {...o('#f4f7fb', 6)} />
    <path d="M 0 220 L 260 220" {...ln(5)} />
    <path d={capsule([226, 70], [226, 170], 8)} {...o('#b9c4cf')} />
    <path d={capsule([226, 270], [226, 400], 8)} {...o('#b9c4cf')} />
    <rect x={40} y={300} width={140} height={90} rx={8} {...o('#fff27a', 4)} />
    <Txt x={110} y={336} size={26} fill="#e3263f">⚠ सिर्फ़</Txt>
    <Txt x={110} y={372} size={26} fill={INK}>स्पेसिमेन</Txt>
    {open > 0 && <rect x={0} y={220} width={260 * open} height={400} fill="#dff3ff" opacity={0.9} />}
  </g>
);

export const Lab: React.FC<{ t: number; fridge?: boolean }> = ({ t, fridge = true }) => (
  <g>
    <rect width={W} height={H} fill="#d6ecff" />
    <rect x={60} y={200} width={600} height={360} rx={10} {...o('#2f5d4a', 12, '#8a5a32')} />
    <Txt x={360} y={300} size={64} fill="#f2efe6" font="Kalam" weight={700}>AMPHIBIA</Txt>
    <Txt x={360} y={380} size={40} fill="#ffe680" font="Kalam" weight={700}>उभयचर: पानी + ज़मीन</Txt>
    <path d="M 220 470 C 240 430 300 430 320 470 C 330 490 300 510 270 510 C 240 510 210 490 220 470 Z" {...ln(4, '#b9f09a')} />
    {/* Open window after the rain: green outside, drops still falling. */}
    <rect x={720} y={200} width={300} height={380} rx={10} {...o('#a7e3a0', 8)} />
    <path d="M 720 470 C 800 440 900 460 1020 430 L 1020 580 L 720 580 Z" fill="#6fbf5f" />
    {Array.from({ length: 8 }).map((_, i) => {
      const yy = 200 + ((t * 300 + i * 53) % 380);
      return <path key={i} d={`M ${740 + i * 36} ${yy} L ${736 + i * 36} ${yy + 22}`} {...ln(3, '#5aa0d8')} />;
    })}
    <path d="M 870 200 L 870 580" {...ln(8)} />
    {/* Shelf of specimen jars. */}
    <rect x={40} y={640} width={420} height={18} {...o('#c98a4b', 4)} />
    {[[90, '#ffe680'], [190, '#b6f0c0'], [290, '#ffd0a8'], [390, '#cfe3ff']].map(([x, c], i) => (
      <g key={i}>
        <rect x={(x as number) - 36} y={540} width={72} height={100} rx={12} {...o(c as string, 4)} />
        <rect x={(x as number) - 40} y={530} width={80} height={18} rx={4} {...o('#8a95a3', 3)} />
      </g>
    ))}
    {fridge && <Fridge x={790} y={640} />}
    <Skeleton x={640} y={900} s={0.9} t={t} />
  </g>
);

export const LabBench: React.FC<{ y?: number }> = ({ y = 1440 }) => (
  <g>
    <rect x={-20} y={y} width={W + 40} height={40} rx={8} {...o('#3d4a5c', 6)} />
    <rect x={10} y={y + 40} width={W - 20} height={H - y} {...o('#e9e2d0', 6)} />
    {[180, 540, 900].map((x) => <rect key={x} x={x - 140} y={y + 90} width={280} height={260} rx={10} {...o('#f6f0e2', 4)} />)}
    {[180, 540, 900].map((x) => <path key={`h${x}`} d={capsule([x - 40, y + 130], [x + 40, y + 130], 7)} {...o('#b9c4cf', 3)} />)}
  </g>
);

export const Beaker: React.FC<{ x: number; y: number; c?: string }> = ({ x, y, c = '#7bd0ff' }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -34 -120 L 34 -120 L 34 -10 C 34 0 26 6 16 6 L -16 6 C -26 6 -34 0 -34 -10 Z" fill="#ffffff" fillOpacity={0.6} stroke={INK} strokeWidth={4} />
    <path d="M -32 -60 L 32 -60 L 32 -10 C 32 0 24 4 16 4 L -16 4 C -24 4 -32 0 -32 -10 Z" fill={c} />
  </g>
);

// The NCERT book (the frog lands on it).
export const Book: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-110} y={-26} width={220} height={40} rx={6} {...o('#ffffff', 4)} />
    <rect x={-116} y={-40} width={232} height={22} rx={6} {...o('#3fa66a', 4)} />
    <Txt x={0} y={-22} size={18} fill="#ffffff">NCERT · जीव विज्ञान</Txt>
  </g>
);

// ---------- School stairs ----------

export const Stairs: React.FC<{ evening?: boolean }> = ({ evening }) => (
  <g>
    <defs>
      <linearGradient id="stairSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={evening ? '#ff9a6b' : '#8fd6ff'} />
        <stop offset="100%" stopColor={evening ? '#ffd29a' : '#e6f7ff'} />
      </linearGradient>
    </defs>
    <rect width={W} height={H} fill="url(#stairSky)" />
    {evening && <path d={ell(820, 520, 110)} fill="#ffe680" />}
    <rect x={0} y={640} width={W} height={1280} fill={evening ? '#e8b48a' : '#f3d9b0'} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={0} y={700 + i * 90} width={W} height={90} {...o(i % 2 ? '#e7c79a' : '#efd3aa', 3)} />)}
    <path d="M 60 640 L 60 360 M 60 380 L 1020 380 M 1020 640 L 1020 360" {...ln(12, '#8a5a32')} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${140 + i * 76} 380 L ${140 + i * 76} 640`} {...ln(6, '#8a5a32')} />)}
    <rect x={820} y={1000} width={150} height={150} rx={14} {...o('#c96a3a', 5)} />
    {[-1, 0, 1].map((k) => <path key={k} d={ell(895 + k * 40, 960 - Math.abs(k) * -20, 40, 70)} {...o('#5fbf5f', 4)} />)}
  </g>
);

// The step the girls sit on (in front of their legs).
export const Step: React.FC<{ y?: number; evening?: boolean }> = ({ y = 1460, evening }) => (
  <g>
    <rect x={-20} y={y} width={W + 40} height={40} {...o(evening ? '#d79c70' : '#f6dcb4', 6)} />
    <rect x={-20} y={y + 40} width={W + 40} height={H - y} {...o(evening ? '#c08460' : '#e2bf8c', 6)} />
  </g>
);

// ---------- अर्शिता's room ----------

export const ArshitaRoom: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#e6dcff" />
    <path d="M -20 150 Q 540 260 1100 150" {...ln(3)} />
    {Array.from({ length: 14 }).map((_, i) => {
      const u = (i + 0.5) / 14, x = -20 + 1120 * u, y = 150 + 440 * u * (1 - u) * 0.5;
      return <path key={i} d={ell(x, y + 18, 12, 16)} fill={FLAGS[i % 5]} opacity={0.6 + 0.4 * Math.abs(Math.sin(t * 2 + i))} />;
    })}
    <rect x={100} y={260} width={880} height={620} rx={14} {...o('#ffffff', 10, '#9aa6b8')} />
    <rect x={130} y={880} width={820} height={20} rx={6} {...o('#c9d2de', 4)} />
    <rect x={0} y={1300} width={W} height={620} fill="#cdbcf5" />
  </g>
);

// What अर्शिता has written so far: the mission name, then step 1-3 (each with a tick once it's said).
export const Whiteboard: React.FC<{ steps: number; ticks: number; title: number }> = ({ steps, ticks, title }) => (
  <g>
    {title > 0 && <Txt x={540} y={360} size={64} fill="#e3263f" font="Kalam" weight={700}>ऑपरेशन माइटोकॉन्ड्रिया</Txt>}
    {title > 0 && <path d="M 200 384 C 400 372 680 396 880 380" {...ln(5, '#e3263f')} />}
    {['1. अपर्णा को इग्नोर करो', '2. केक → लैब का फ्रिज', '3. लाइट्स ऑफ़… सरप्राइज़!'].slice(0, steps).map((s, i) => (
      <g key={s}>
        <Txt x={180} y={480 + i * 110} size={52} fill="#2c4fa3" font="Kalam" weight={700} anchor="start">{s}</Txt>
        {i < ticks && <path d={`M ${880} ${450 + i * 110} L ${900} ${474 + i * 110} L ${940} ${420 + i * 110}`} {...ln(9, '#2fa84f')} />}
      </g>
    ))}
  </g>
);

export const Bed: React.FC<{ y?: number }> = ({ y = 1480 }) => (
  <g>
    <rect x={500} y={y - 120} width={600} height={140} rx={30} {...o('#ff9cc4', 6)} />
    <rect x={-20} y={y} width={W + 40} height={H - y} {...o('#ffb3d1', 6)} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={ell(80 + i * 140, y + 120 + (i % 2) * 120, 30)} fill="#ffffff" opacity={0.5} />)}
  </g>
);

// ---------- Corridor ----------

export const Corridor: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={W} height={H} fill="#fff3d6" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${120 + i * 330} 220 L ${300 + i * 330} 220 L ${420 + i * 330} 1920 L ${180 + i * 330} 1920 Z`} fill="#ffffff" opacity={0.35 + 0.05 * Math.sin(t + i)} />)}
    {Array.from({ length: 7 }).map((_, i) => (
      <g key={i}>
        <rect x={20 + i * 150} y={780} width={140} height={600} rx={8} {...o(i % 2 ? '#7fb2ff' : '#6aa4f5', 5)} />
        {[860, 900, 940].map((yy) => <path key={yy} d={`M ${50 + i * 150} ${yy} L ${130 + i * 150} ${yy}`} {...ln(4, '#3d6fbf')} />)}
        <path d={capsule([140 + i * 150, 1060], [140 + i * 150, 1110], 5)} {...o('#d8dde4', 3)} />
      </g>
    ))}
    <rect x={240} y={260} width={600} height={400} rx={10} {...o('#d9a46b', 8)} />
    {[[300, 300, '#fff27a', -4], [520, 290, '#ffffff', 3], [380, 470, '#b6f0c0', 2], [620, 450, '#ffd0e0', -3]].map(([x, y, c, r], i) => (
      <rect key={i} x={x as number} y={y as number} width={190} height={150} fill={c as string} stroke={INK} strokeWidth={3} transform={`rotate(${r} ${(x as number) + 95} ${(y as number) + 75})`} />
    ))}
    <Txt x={395} y={360} size={30} fill="#e3263f" rot={-4}>साइंस फ़ेयर</Txt>
    <Txt x={615} y={350} size={28} fill={INK} rot={3}>NEET टेस्ट</Txt>
    <rect x={0} y={1380} width={W} height={540} fill="#f0d9b5" />
  </g>
);

// ---------- Inside the lab fridge ----------

// Close-up through the open door: two glass shelves, the formalin jars (a lizard, a beetle), and the cake.
export const FridgeInside: React.FC<{ t: number; cake: 'full' | 'half' | 'none'; light?: number }> = ({ t, cake, light = 1 }) => (
  <g>
    <rect width={W} height={H} fill="#9fb3c8" />
    <rect x={60} y={160} width={960} height={1600} rx={40} {...o('#f4f7fb', 10)} />
    <rect x={110} y={210} width={860} height={1500} rx={20} fill="#e6f6ff" />
    <rect x={110} y={210} width={860} height={1500} rx={20} fill="#fffbe0" opacity={0.25 * light} />
    {[760, 1260].map((y) => <rect key={y} x={110} y={y} width={860} height={22} fill="#cfe8f7" stroke="#9fc1d8" strokeWidth={4} />)}
    {/* Top shelf: the lizard in formalin, and the cake right next to it. */}
    <g>
      <rect x={150} y={420} width={260} height={340} rx={30} fill="#f3e9a8" fillOpacity={0.75} stroke={INK} strokeWidth={6} />
      <rect x={140} y={390} width={280} height={50} rx={10} {...o('#8a95a3', 5)} />
      <path d="M 280 470 C 300 520 270 560 290 610 C 300 640 270 680 260 720 M 280 500 L 230 480 M 280 500 L 330 470 M 288 600 L 238 630 M 288 600 L 340 620" {...ln(10, '#6f8f4a')} />
      <path d={ell(276, 462, 22, 28)} {...o('#7ea05a', 4)} />
      {[-1, 1].map((sg) => <path key={sg} d={ell(276 + sg * 9, 452, 4)} fill={INK} />)}
      <rect x={180} y={650} width={200} height={60} rx={6} {...o('#ffffff', 3)} />
      <Txt x={280} y={690} size={30} fill="#e3263f">फ़ॉर्मेलिन</Txt>
    </g>
    {cake !== 'none' && <g transform="translate(690 636) scale(1.7)"><Cakeish state={cake} /></g>}
    {/* Middle shelf: a beetle jar. */}
    <g transform="translate(-320 500)">
      <rect x={620} y={560} width={200} height={200} rx={24} fill="#d8f0d0" fillOpacity={0.8} stroke={INK} strokeWidth={5} />
      <rect x={612} y={536} width={216} height={40} rx={8} {...o('#8a95a3', 4)} />
      <path d={ell(720, 670, 40, 30)} {...o('#4a3a6a', 4)} />
      <path d="M 690 650 L 660 630 M 750 650 L 780 630 M 690 690 L 660 710 M 750 690 L 780 710" {...ln(4)} />
    </g>
    <rect x={200} y={1400} width={680} height={220} rx={20} fill="#ffffff" fillOpacity={0.5} stroke="#9fc1d8" strokeWidth={4} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={ell(160 + i * 150, 230 + ((t * 30 + i * 80) % 300), 30, 12)} fill="#ffffff" opacity={0.25} />)}
  </g>
);

const Cakeish: React.FC<{ state: 'full' | 'half' }> = ({ state }) => (
  <g transform="translate(-104 -270)">
    <path d={ell(104, 340, 132, 20)} {...o(C.plate)} />
    <path d={state === 'full' ? 'M 10 336 L 10 204 L 198 204 L 198 336 Z' : 'M 10 336 L 10 204 L 70 204 C 80 240 96 250 104 280 C 110 300 100 320 104 336 Z'} {...o(C.sponge)} />
    {[270, 304].map((yy) => <path key={yy} d={state === 'full' ? `M 12 ${yy} L 196 ${yy} L 196 ${yy + 12} L 12 ${yy + 12} Z` : `M 12 ${yy} L 98 ${yy} L 100 ${yy + 12} L 12 ${yy + 12} Z`} fill={C.layer} />)}
    <path d={state === 'full' ? 'M 6 196 L 202 196 C 204 206 204 212 200 216 C 190 220 186 232 180 232 C 172 232 172 216 160 214 C 148 214 146 236 136 236 C 126 236 126 214 112 214 C 100 214 98 238 90 238 C 82 238 82 216 72 214 C 60 214 58 228 50 228 C 42 228 42 214 32 214 C 20 214 18 232 10 232 C 4 232 6 214 6 196 Z' : 'M 6 196 L 70 196 C 72 204 72 210 70 214 C 60 214 58 228 50 228 C 42 228 42 214 32 214 C 20 214 18 232 10 232 C 4 232 6 214 6 196 Z'} {...o(C.icing)} />
    {state === 'full' && <text x={104} y={262} textAnchor="middle" fontFamily="Kalam" fontWeight={700} fontSize={19} fill="#ffffff" stroke={INK} strokeWidth={4} paintOrder="stroke">Happy Birthday Dr. Aparna</text>}
    <text x={44} y={194} textAnchor="middle" fontFamily="Baloo2" fontWeight={800} fontSize={58} paintOrder="stroke" {...o(C.candle, 3)}>18</text>
  </g>
);

// ---------- Title / end card ----------

export const PartyBg: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="partyBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#bdebff" />
        <stop offset="55%" stopColor="#d9f5e8" />
        <stop offset="100%" stopColor="#fff1d6" />
      </linearGradient>
    </defs>
    <rect width={W} height={H} fill="url(#partyBg)" />
    <Confetti t={t} n={90} fall />
    <Bunting />
  </g>
);
