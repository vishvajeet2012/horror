// Story 2 Part 5 props: the Sutradhar's face (bare wood, half-painted eyes) and his bone whistle, the
// silver scissors, Kesar Bai on the stairs fighting her strings, the thread-rain, Munia becoming a girl
// again, the crossbar on the floor, Abhay holding it, his hands carving a new face, the removed video.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { FONT } from './fonts';
import { KesarFace, ManFace } from './kp-people';
import { Kathputli, MuniaFace } from './kp-puppets';

const WOOD = '#9a6a3a', WOOD_D = '#4a2a12';

// The Sutradhar up close: a smooth wooden oval, one eye fully painted and staring, the other only a
// half-drawn line; the bone whistle at his lips. whistle 0 = torn away.
export const SutradharFace: React.FC<{ t: number; whistle?: number; lunge?: number }> = ({ t, whistle = 1, lunge = 0 }) => (
  <g>
    <defs>
      <radialGradient id="sfLamp" cx="35%" cy="65%" r="80%">
        <stop offset="0%" stopColor="#c8803a" />
        <stop offset="100%" stopColor="#0a0503" />
      </radialGradient>
      <radialGradient id="sfWood" cx="40%" cy="35%" r="75%">
        <stop offset="0%" stopColor="#c89a62" />
        <stop offset="100%" stopColor="#4a2a12" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#sfLamp)" />
    <g transform={`translate(540 ${900 + lunge * 40}) scale(${1 + lunge * 0.7})`}>
      <path d="M -330 1100 C -320 500 -200 380 0 380 C 200 380 320 500 330 1100 Z" fill="#0a0604" />
      <path d="M -300 -160 Q 0 -560 300 -160 L 320 -110 Q 0 -500 -320 -110 Z" fill="#1a0e08" />
      <ellipse cx={0} cy={0} rx={300} ry={400} fill="url(#sfWood)" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-260 + i * 65} -360 C ${-230 + i * 65} -100 ${-280 + i * 65} 150 ${-250 + i * 65} 380`} stroke={WOOD_D} strokeWidth={4} fill="none" opacity={0.45} />)}
      <path d="M -190 -120 Q -110 -170 -30 -120 Q -110 -40 -190 -120 Z" fill="#f6efe2" stroke="#0a0606" strokeWidth={12} />
      <circle cx={-110} cy={-118} r={34} fill="#0a0606" />
      <circle cx={-122} cy={-130} r={9} fill="#fff" />
      <path d="M -210 -122 L -260 -150" stroke="#0a0606" strokeWidth={12} strokeLinecap="round" />
      <path d="M 40 -120 Q 110 -150 150 -128" stroke="#0a0606" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M 40 -170 Q 110 -200 180 -170" stroke="#0a0606" strokeWidth={6} fill="none" opacity={0.6} />
      <path d="M 0 -60 L -14 70" stroke={WOOD_D} strokeWidth={6} />
      <path d="M -60 200 L 60 200" stroke={WOOD_D} strokeWidth={6} />
      {whistle > 0 && (
        <g opacity={whistle}>
          <rect x={-70} y={186} width={140} height={28} rx={12} fill="#e8e0cc" />
          <circle cx={-48} cy={200} r={5} fill="#5a4a3a" /><circle cx={0} cy={200} r={5} fill="#5a4a3a" />
          <path d="M 70 200 q 30 10 40 40" stroke="#c4121b" strokeWidth={5} fill="none" />
        </g>
      )}
      <ellipse cx={0} cy={0} rx={300} ry={400} fill="none" stroke="#000" strokeWidth={50} opacity={0.35} />
    </g>
  </g>
);

// Two hands snapping the bone whistle. snap 0..1: whole → bent → in two pieces.
export const WhistleSnap: React.FC<{ t: number; snap: number }> = ({ t, snap }) => {
  const a = snap * 38;
  return (
    <g>
      <rect width={1080} height={1920} fill="#0a0503" />
      <circle cx={540} cy={960} r={600} fill="#4a2410" opacity={0.6} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`rotate(${sd * a} 540 960)`}>
          <rect x={sd > 0 ? 540 : 380} y={944} width={160} height={32} rx={14} fill="#e8e0cc" />
          <path d={`M ${540 + sd * 120} 1960 C ${540 + sd * 180} 1500 ${540 + sd * 200} 1200 ${540 + sd * 190} 1010 L ${540 + sd * 90} 1000 C ${540 + sd * 100} 1200 ${540 + sd * 60} 1500 ${540 + sd * 20} 1960 Z`} fill="#8a6048" />
          <ellipse cx={540 + sd * 150} cy={980} rx={80} ry={70} fill="#9a6e52" />
          {[0, 1, 2].map((k) => <path key={k} d={`M ${540 + sd * (110 + k * 30)} 930 q ${sd * 10} -50 ${-sd * 30} -70`} stroke="#9a6e52" strokeWidth={30} strokeLinecap="round" fill="none" />)}
        </g>
      ))}
      {snap > 0.8 && [0, 1, 2, 3, 4].map((i) => <rect key={i} x={540 + (i - 2) * 30 + (snap - 0.8) * 200 * (i - 2)} y={940 - (snap - 0.8) * 300} width={8} height={14} fill="#e8e0cc" transform={`rotate(${i * 50} 540 960)`} />)}
    </g>
  );
};

// Silver scissors closing on taut red threads. close 0..1; the threads snap and curl away at 1.
export const ScissorsSnip: React.FC<{ t: number; close: number }> = ({ t, close }) => {
  const open = (1 - close) * 22, cut = close > 0.95;
  return (
    <g>
      <rect width={1080} height={1920} fill="#0c0806" />
      <circle cx={540} cy={900} r={700} fill="#3a2010" opacity={0.6} />
      {[-30, 0, 30].map((dx, i) => cut ? (
        <g key={i}>
          <path d={`M ${560 + dx} -20 Q ${600 + dx} 600 ${640 + dx * 2} ${760 - i * 40}`} stroke="#c4121b" strokeWidth={5} fill="none" />
          <path d={`M ${560 + dx} 1940 Q ${480 + dx} 1300 ${420 + dx * 2} ${1100 + i * 40}`} stroke="#c4121b" strokeWidth={5} fill="none" />
        </g>
      ) : <line key={i} x1={560 + dx} y1={-20} x2={560 + dx} y2={1940} stroke="#c4121b" strokeWidth={5} />)}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`rotate(${sd * open} 540 960)`}>
          <path d={`M 540 960 L ${100} ${960 + sd * 30} L ${100} ${960 + sd * 4} Z`} fill="#c8d0d8" stroke="#6a7078" strokeWidth={3} />
          <path d={`M 540 960 L 820 ${960 - sd * 60}`} stroke="#9aa2aa" strokeWidth={22} strokeLinecap="round" />
          <ellipse cx={880} cy={960 - sd * 90} rx={70} ry={52} fill="none" stroke="#b8c0c8" strokeWidth={18} />
        </g>
      ))}
      <circle cx={540} cy={960} r={14} fill="#5a6068" />
    </g>
  );
};

// Kesar Bai coming down the dark stairs, jerking against her own threads, silver scissors in her hand.
export const KesarStairs: React.FC<{ t: number; fight: number }> = ({ t, fight }) => {
  const j = noise2D('ksj', t * 7, 0) * 14 * fight;
  return (
    <g>
      <rect width={1080} height={1920} fill="#07060a" />
      {Array.from({ length: 11 }).map((_, i) => <rect key={i} x={0} y={1920 - i * 150} width={1080 - i * 50} height={150} fill={`rgb(${40 - i * 3},${34 - i * 3},${30 - i * 2})`} stroke="#000" strokeWidth={3} />)}
      <g transform={`translate(${520 + j} 0)`}>
        {[[-200, 760], [180, 700], [0, 330]].map(([dx, y], i) => <line key={i} x1={dx} y1={y} x2={dx + j * 2} y2={-20} stroke="#e8edff" strokeWidth={2} opacity={0.6} />)}
        <path d="M -250 1700 C -260 1300 -230 900 -140 700 C -90 560 90 560 140 700 C 230 900 260 1300 250 1700 Z" fill="#d8d4ca" />
        <path d={`M -120 760 C -170 ${720 - j} -190 ${740 - j} -200 ${760 - j}`} stroke="#d8d4ca" strokeWidth={60} strokeLinecap="round" fill="none" />
        <path d={`M 120 760 C 160 ${700 + j} 180 ${700 + j} 180 ${700 + j}`} stroke="#d8d4ca" strokeWidth={60} strokeLinecap="round" fill="none" />
        <g transform={`translate(180 ${700 + j}) rotate(-30)`}>
          <path d="M 0 0 L 110 -14 L 110 -4 Z" fill="#c8d0d8" /><path d="M 0 0 L 110 14 L 110 4 Z" fill="#c8d0d8" />
          <ellipse cx={-30} cy={-14} rx={20} ry={14} fill="none" stroke="#b8c0c8" strokeWidth={7} /><ellipse cx={-30} cy={14} rx={20} ry={14} fill="none" stroke="#b8c0c8" strokeWidth={7} />
        </g>
        <KesarFace cx={0} cy={470} s={0.75} t={t} id="kStairs" tears={1} smile={0} />
      </g>
      <rect width={1080} height={1920} fill="#0a1a40" opacity={0.25} />
    </g>
  );
};

// Threads falling like rain; every puppet in the haveli dropping to the floor. fall 0..1.
export const ThreadRain: React.FC<{ t: number; fall: number }> = ({ t, fall }) => (
  <g>
    <rect width={1080} height={1920} fill="#0a0806" />
    {Array.from({ length: 120 }).map((_, i) => {
      const x = (i * 97) % 1080, len = 200 + ((i * 53) % 400), y = ((t * (600 + (i % 7) * 80) + i * 211) % 2400) - 400;
      return <line key={i} x1={x} y1={y} x2={x + 6} y2={y + len} stroke="#d8dcea" strokeWidth={1.4} opacity={0.35 * (1 - fall * 0.6)} />;
    })}
    {Array.from({ length: 12 }).map((_, i) => {
      const x = 80 + (i % 6) * 180, y0 = 500 + Math.floor(i / 6) * 260, drop = Math.min(1, Math.max(0, fall * 1.6 - (i % 5) * 0.12));
      return (
        <g key={`p${i}`} transform={`translate(0 ${drop * drop * (1500 - y0)}) rotate(${drop * (i % 2 ? 80 : -80)} ${x} ${y0})`}>
          <Kathputli x={x} y={y0} s={0.6} kind={i % 2 ? 'f' : 'm'} c1={['#a3171c', '#1f3f8a', '#d9a21b', '#a01f6a'][i % 4]} c2="#d9a21b" c3="#c8571b" stringTop={drop > 0 ? 0 : -800} />
        </g>
      );
    })}
    <rect y={1700} width={1080} height={220} fill="#1a120c" />
  </g>
);

// Munia, freed: her scratched painted face fading into a little girl's, in warm light. free 0..1.
export const MuniaFree: React.FC<{ t: number; free: number }> = ({ t, free }) => (
  <g>
    <defs>
      <radialGradient id="mfLight" cx="50%" cy="40%" r="70%">
        <stop offset="0%" stopColor="#fff2d0" stopOpacity={0.9 * free} />
        <stop offset="100%" stopColor="#3a2010" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="#120a06" />
    <rect width={1080} height={1920} fill="url(#mfLight)" />
    <g opacity={1 - free}><MuniaFace t={t} /></g>
    <g opacity={free}>
      <path d="M -60 1920 C 0 1500 200 1300 540 1290 C 880 1300 1080 1500 1140 1920 Z" fill="#1f7a3a" />
      <ManFace cx={540} cy={900} s={1.9} t={t} id="muniaGirl" long="#160c08" eyes="open" headOnly />
      <circle cx={540} cy={705} r={14} fill="#b3121b" />
    </g>
  </g>
);

// The crossbar lying on the floor; the fallen threads crawling back to it; the dark body twitching.
export const CrossbarFloor: React.FC<{ t: number; crawl: number; twitch: number }> = ({ t, crawl, twitch }) => (
  <g>
    <rect width={1080} height={1920} fill="#0c0806" />
    <ellipse cx={540} cy={1100} rx={700} ry={500} fill="#2a1a10" opacity={0.7} />
    <g transform={`translate(${noise2D('cbt', t * 9, 0) * 8 * twitch} 0)`}>
      <path d="M -100 400 C 200 380 500 420 700 500 C 760 560 700 620 600 630 C 400 640 100 600 -100 620 Z" fill="#020101" />
      <path d="M 640 500 C 720 460 800 470 830 520" stroke="#020101" strokeWidth={50} strokeLinecap="round" fill="none" />
    </g>
    {Array.from({ length: 40 }).map((_, i) => {
      const a = (i / 40) * Math.PI * 2, r0 = 900, r = r0 * (1 - crawl * 0.85) + 60;
      const x0 = 540 + Math.cos(a) * r, y0 = 1250 + Math.sin(a) * r * 0.5;
      return <path key={i} d={`M ${x0} ${y0} Q ${540 + Math.cos(a + 0.4) * r * 0.5} ${1250 + Math.sin(a + 0.4) * r * 0.25} 540 1250`} stroke="#d8dcea" strokeWidth={1.4} fill="none" opacity={0.45} />;
    })}
    <rect x={340} y={1234} width={400} height={30} rx={8} fill="#3a2414" />
    <rect x={525} y={1120} width={30} height={260} rx={8} fill="#3a2414" />
  </g>
);

// His own hand holding the crossbar, threads running up from it into the dark. long 0..1 = his
// fingers already longer than a man's, the skin going to grain.
export const HoldCrossbar: React.FC<{ t: number; long: number; lift?: number }> = ({ t, long, lift = 0 }) => (
  <g>
    <defs>
      <radialGradient id="hcMoon" cx="60%" cy="25%" r="80%">
        <stop offset="0%" stopColor="#1e2848" />
        <stop offset="100%" stopColor="#030308" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#hcMoon)" />
    <g transform={`translate(0 ${-lift * 300})`}>
      {Array.from({ length: 60 }).map((_, i) => <line key={i} x1={300 + i * 8} y1={900} x2={60 + i * 16} y2={-300} stroke="#d8e0ff" strokeWidth={1.2} opacity={0.3} />)}
      <rect x={260} y={880} width={560} height={40} rx={10} fill="#4a2c16" />
      <rect x={520} y={760} width={40} height={300} rx={10} fill="#4a2c16" />
      <path d="M 700 1960 C 690 1600 660 1250 620 1000 L 760 980 C 800 1200 840 1600 860 1960 Z" fill="#6a7088" />
      {[0, 1, 2, 3].map((k) => {
        const L = 120 + long * 130;
        return <path key={k} d={`M ${630 + k * 34} 990 C ${620 + k * 34} ${990 - L * 0.4} ${600 + k * 30} ${990 - L * 0.7} ${560 + k * 22} ${900 - L * 0.1}`} stroke={long > 0.5 ? '#7a6a58' : '#6a7088'} strokeWidth={26 - k * 2} strokeLinecap="round" fill="none" />;
      })}
      {long > 0.3 && [0, 1, 2].map((k) => <path key={`g${k}`} d={`M ${650 + k * 40} 1960 Q ${640 + k * 40} 1500 ${640 + k * 30} 1050`} stroke="#4a2a12" strokeWidth={3} fill="none" opacity={long} />)}
    </g>
  </g>
);

// His hands carving a new head by diya light. face 0..1: a face slowly coming up out of the wood;
// eyes 1 = painted eyes suddenly open on it.
export const Carving: React.FC<{ t: number; face: number; eyes?: number }> = ({ t, face, eyes = 0 }) => (
  <g>
    <defs>
      <radialGradient id="cvLamp" cx="30%" cy="70%" r="80%">
        <stop offset="0%" stopColor="#b8702a" />
        <stop offset="100%" stopColor="#0a0503" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#cvLamp)" />
    <ellipse cx={540} cy={880} rx={300} ry={400} fill={WOOD} />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${300 + i * 70} 500 C ${320 + i * 70} 800 ${290 + i * 70} 1000 ${310 + i * 70} 1260`} stroke={WOOD_D} strokeWidth={4} fill="none" opacity={0.4} />)}
    <g opacity={face}>
      {[-1, 1].map((sd) => <path key={sd} d={`M ${540 + sd * 40} 800 Q ${540 + sd * 110} 770 ${540 + sd * 180} 800`} stroke={WOOD_D} strokeWidth={10} fill="none" />)}
      <path d="M 540 830 L 520 960 L 560 965" stroke={WOOD_D} strokeWidth={8} fill="none" />
      <path d="M 470 1060 Q 540 1080 610 1060" stroke={WOOD_D} strokeWidth={8} fill="none" />
    </g>
    {eyes > 0 && [-1, 1].map((sd) => (
      <g key={`e${sd}`} opacity={eyes}>
        <path d={`M ${540 + sd * 40} 840 Q ${540 + sd * 110} 790 ${540 + sd * 180} 840 Q ${540 + sd * 110} 880 ${540 + sd * 40} 840 Z`} fill="#f6efe2" stroke="#0a0606" strokeWidth={8} />
        <circle cx={540 + sd * 110} cy={838} r={24} fill="#0a0606" />
      </g>
    ))}
    <g transform={`translate(${Math.sin(t * 4) * 30} ${Math.cos(t * 4) * 12})`}>
      <path d="M 900 1960 C 880 1600 840 1300 800 1150 L 940 1120 C 990 1300 1040 1600 1060 1960 Z" fill="#7a6a58" />
      <rect x={640} y={1040} width={240} height={36} rx={14} fill="#5a3a1c" transform="rotate(-30 760 1058)" />
      <path d="M 600 1120 L 660 1060" stroke="#c8ccd4" strokeWidth={16} strokeLinecap="round" />
    </g>
    {Array.from({ length: 10 }).map((_, i) => <path key={`sh${i}`} d={`M ${300 + ((i * 89) % 500)} ${1400 + ((i * 61) % 300)} q 30 -20 50 0`} stroke="#d8b080" strokeWidth={6} fill="none" opacity={0.7} />)}
  </g>
);

// The video page after: removed.
export const RemovedPage: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#0f0f12" />
    <rect x={0} y={140} width={1080} height={608} fill="#1c1c22" />
    <circle cx={540} cy={420} r={70} fill="none" stroke="#6a6a74" strokeWidth={10} />
    <line x1={490} y1={370} x2={590} y2={470} stroke="#6a6a74" strokeWidth={10} />
    <text x={540} y={580} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={44} fill="#c8c8d0">यह वीडियो हटा दिया गया है</text>
    <text x={540} y={640} textAnchor="middle" fontFamily={FONT.caption} fontSize={32} fill="#8a8a94">This video has been removed</text>
  </g>
);

// Abhay alone in the upstairs room at 12:40, sitting under the hanging puppets, holding the crossbar.
export const KeeperRoom: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1080} height={1920} fill="#0a0806" />
    {Array.from({ length: 9 }).map((_, i) => (
      <Kathputli key={i} x={80 + i * 115} y={520 + (i % 2) * 70} s={0.5} kind={i % 2 ? 'f' : 'm'} c1={['#a3171c', '#1f3f8a', '#d9a21b'][i % 3]} c2="#d9a21b" c3="#c8571b"
        stringTop={-900} sway={noise2D(`kr${i}`, t * 0.2, 0) * 1.5} opacity={0.6} />
    ))}
    <ellipse cx={540} cy={1500} rx={260} ry={60} fill="#000" opacity={0.6} />
    <path d="M 380 1500 C 380 1300 420 1150 470 1100 L 610 1100 C 660 1150 700 1300 700 1500 Z" fill="#05060a" stroke="#3a4a78" strokeWidth={5} />
    <ellipse cx={540} cy={1030} rx={62} ry={78} fill="#05060a" stroke="#3a4a78" strokeWidth={5} />
    <rect x={420} y={880} width={240} height={22} rx={8} fill="#3a2414" />
    <rect x={528} y={800} width={22} height={160} rx={8} fill="#3a2414" />
    {Array.from({ length: 40 }).map((_, i) => <line key={i} x1={430 + i * 6} y1={880} x2={100 + i * 22} y2={-100} stroke="#d8e0ff" strokeWidth={1} opacity={0.3} />)}
    <path d="M 470 1150 C 460 1050 480 960 500 900" stroke="#05060a" strokeWidth={30} strokeLinecap="round" fill="none" />
    <path d="M 610 1150 C 620 1050 600 960 580 900" stroke="#05060a" strokeWidth={30} strokeLinecap="round" fill="none" />
    <rect width={1080} height={1920} fill="#0a1a40" opacity={0.2} />
  </g>
);
