// Story 2 Part 2 props: marked ankles, the sun through the jaali, Kesar sewing and dancing, the chai
// stall, Sunny's video call, the 1999 newspaper, 21 ghunghroo, the jaali at night, the bulb, the thing
// up in the dark, and Abhay's own hands being pulled up.
import React from 'react';
import { noise2D } from '@remotion/noise';
import { FONT } from './fonts';
import { KesarHand, ManFace } from './kp-people';

const MOON_SKIN = '#6a7088', MOON_LIT = '#a2aac4';

// One small brass ghunghroo bell.
export const Ghunghroo: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-15} r={4} fill="none" stroke="#8a6a2a" strokeWidth={2.5} />
    <circle cx={0} cy={0} r={14} fill="#b8892e" />
    <circle cx={-4} cy={-5} r={5} fill="#f3d27a" opacity={0.8} />
    <path d="M -10 4 Q 0 8 10 4" stroke="#3a2608" strokeWidth={3} fill="none" />
  </g>
);

// Lattice cut out of dark wood, over the whole frame (looking through a jaali). cell = hole spacing.
// With `bar`, it is a diagonal grid of thin bars instead of diamond holes, so a face behind stays readable.
export const JaaliMask: React.FC<{ id: string; cell?: number; color?: string; bar?: number }> = ({ id, cell = 140, color = '#0a0706', bar }) => {
  const c = cell;
  return (
    <g>
      <defs>
        {bar ? (
          <pattern id={id} width={c} height={c} patternUnits="userSpaceOnUse" patternTransform="rotate(45 540 960)">
            <path d={`M 0 0 H ${c} V ${c} H 0 Z M ${bar / 2} ${bar / 2} H ${c - bar / 2} V ${c - bar / 2} H ${bar / 2} Z`} fill={color} fillRule="evenodd" />
            <circle cx={0} cy={0} r={bar * 1.4} fill={color} /><circle cx={c} cy={0} r={bar * 1.4} fill={color} /><circle cx={0} cy={c} r={bar * 1.4} fill={color} /><circle cx={c} cy={c} r={bar * 1.4} fill={color} />
          </pattern>
        ) : (
          <pattern id={id} width={c} height={c} patternUnits="userSpaceOnUse" x={540 - c / 2} y={960 - c / 2}>
            <path d={`M 0 0 H ${c} V ${c} H 0 Z M ${c / 2} ${c * 0.14} L ${c * 0.86} ${c / 2} L ${c / 2} ${c * 0.86} L ${c * 0.14} ${c / 2} Z`} fill={color} fillRule="evenodd" />
            <circle cx={0} cy={0} r={c * 0.1} fill={color} /><circle cx={c} cy={c} r={c * 0.1} fill={color} />
          </pattern>
        )}
      </defs>
      <rect width={1080} height={1920} fill={`url(#${id})`} />
    </g>
  );
};

// Both ankles, a red thread line sunk into the skin of each; one tiny ghunghroo already hanging.
export const Ankles: React.FC<{ t: number; marks: number; bell: number }> = ({ t, marks, bell }) => (
  <g>
    <defs>
      <linearGradient id="ankFloor" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d9a08a" />
        <stop offset="100%" stopColor="#6a4034" />
      </linearGradient>
      <linearGradient id="ankSkin" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#5a3524" />
        <stop offset="45%" stopColor="#b07a5a" />
        <stop offset="100%" stopColor="#4a2a1c" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#ankFloor)" />
    {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={0} y1={300 + i * 260} x2={1080} y2={260 + i * 260} stroke="#7a4a3a" strokeWidth={4} opacity={0.5} />)}
    {[380, 700].map((cx, k) => (
      <g key={cx}>
        <ellipse cx={cx + 30} cy={1530} rx={150} ry={40} fill="#000" opacity={0.25} />
        <path d={`M ${cx - 70} 640 L ${cx - 62} 1020 C ${cx - 70} 1100 ${cx - 110} 1250 ${cx - 100} 1400 Q ${cx - 60} 1500 ${cx} 1500 Q ${cx + 60} 1500 ${cx + 90} 1400 C ${cx + 100} 1250 ${cx + 70} 1100 ${cx + 62} 1020 L ${cx + 70} 640 Z`} fill="url(#ankSkin)" />
        {[-58, -30, -2, 26, 52].map((dx, i) => <ellipse key={i} cx={cx + dx} cy={1488 - Math.abs(dx) * 0.25} rx={14 - i * 0.8} ry={18} fill="#9a6a4c" />)}
        <path d={`M ${cx - 110} 0 L ${cx - 110} 700 Q ${cx} 740 ${cx + 110} 700 L ${cx + 110} 0 Z`} fill="#e6e1d6" />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${cx - 80 + i * 60} 100 Q ${cx - 70 + i * 60} 400 ${cx - 85 + i * 60} 690`} stroke="#b8b2a4" strokeWidth={5} fill="none" />)}
        {/* The mark: a thin red line pressed into the skin, a pale welt on either side. */}
        <path d={`M ${cx - 64} 1022 Q ${cx} 1052 ${cx + 64} 1022`} stroke="#e8b8a0" strokeWidth={14} fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - marks} opacity={0.5} />
        <path d={`M ${cx - 64} 1022 Q ${cx} 1052 ${cx + 64} 1022`} stroke="#8a0d14" strokeWidth={6} fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - marks} />
        {k === 1 && bell > 0 && (
          <g opacity={bell} transform={`rotate(${noise2D('ankb', t * 2, 0) * 6} ${cx + 18} 1040)`}>
            <line x1={cx + 18} y1={1040} x2={cx + 18} y2={1068} stroke="#8a0d14" strokeWidth={3} />
            <Ghunghroo x={cx + 18} y={1086} s={1.3} />
          </g>
        )}
      </g>
    ))}
  </g>
);

// Inside the room, late morning: the sun is already blazing through the jaali.
export const SunWindow: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <pattern id="swJ" width={36} height={36} patternUnits="userSpaceOnUse">
        <rect width={36} height={36} fill="#fff4d0" />
        <path d="M 0 18 L 18 0 L 36 18 L 18 36 Z" fill="none" stroke="#3a2416" strokeWidth={6} />
      </pattern>
      <linearGradient id="swRay" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff2c8" stopOpacity={0.45} />
        <stop offset="100%" stopColor="#fff2c8" stopOpacity={0} />
      </linearGradient>
      <radialGradient id="swGlare" cx="65%" cy="28%" r="45%">
        <stop offset="0%" stopColor="#fffbe8" stopOpacity={0.9} />
        <stop offset="100%" stopColor="#fffbe8" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="#3a2418" />
    <rect y={1400} width={1080} height={520} fill="#2a1a10" />
    <path d="M 500 860 L 500 420 Q 700 260 900 420 L 900 860 Z" fill="url(#swJ)" />
    <path d="M 500 860 L 500 420 Q 700 260 900 420 L 900 860 Z" fill="none" stroke="#5a3a24" strokeWidth={30} />
    <polygon points="500,860 900,860 760,1920 -200,1920" fill="url(#swRay)" />
    <polygon points="520,500 880,480 300,1920 -100,1920" fill="url(#swRay)" opacity={0.6} />
    <polygon points="60,1500 620,1440 520,1880 -120,1920" fill="url(#swJ)" opacity={0.22} />
    <rect width={1080} height={1920} fill="url(#swGlare)" />
    {Array.from({ length: 24 }).map((_, i) => {
      const x = 200 + ((i * 137 + t * 12) % 600), y = 700 + ((i * 251 + t * 18) % 1100);
      return <circle key={i} cx={x} cy={y} r={2.5} fill="#fff6d8" opacity={0.6} />;
    })}
  </g>
);

// Kesar Bai's old hands threading a needle with red thread. pull 0..1 draws the thread through.
export const KesarNeedle: React.FC<{ t: number; pull: number }> = ({ t, pull }) => (
  <g>
    <defs>
      <radialGradient id="knBg" cx="50%" cy="40%" r="70%">
        <stop offset="0%" stopColor="#c98a72" />
        <stop offset="100%" stopColor="#3a1c14" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#knBg)" />
    <g transform="rotate(-12 380 1150)"><KesarHand x={380} y={1150} s={1.7} t={t} /></g>
    <line x1={420} y1={820} x2={455} y2={500} stroke="#dfe6ee" strokeWidth={7} strokeLinecap="round" />
    <ellipse cx={452} cy={528} rx={5} ry={14} fill="#3a2a20" transform="rotate(6 452 528)" />
    <path d="M 452 528 C 420 700 330 1100 240 1920" stroke="#c4121b" strokeWidth={5} fill="none" />
    <path d={`M 452 528 Q ${520 + pull * 120} ${480 - pull * 40} ${620 + pull * 220} ${560 - pull * 20}`} stroke="#c4121b" strokeWidth={5} fill="none" />
    <g transform={`translate(${pull * 220} ${-pull * 20}) rotate(28 720 900)`}><KesarHand x={720} y={900} s={1.5} t={t + 1} /></g>
  </g>
);

// Kesar Bai sitting on a low stool in profile, hunched over her sewing under her white odhni.
// Local origin = seat; facing left. Her hands are at HANDS (for the thread the shot draws).
export const KESAR_SEATED_HANDS: [number, number] = [-95, -70];
export const KesarSeated: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={10} cy={40} rx={190} ry={26} fill="#000" opacity={0.25} />
    <rect x={-70} y={0} width={170} height={30} fill="#5a3a24" />
    <rect x={-60} y={30} width={14} height={20} fill="#3a2416" /><rect x={74} y={30} width={14} height={20} fill="#3a2416" />
    <path d="M -150 30 C -150 -10 -110 -20 -80 -10 L -60 30 Z" fill="#e6e2da" />
    <ellipse cx={-150} cy={34} rx={26} ry={9} fill="#6b4129" />
    <path d="M -130 10 C -150 -200 -60 -330 40 -330 C 150 -330 180 -200 170 20 L -60 20 Z" fill="#ece8e0" />
    <path d="M -130 10 C -150 -200 -60 -330 40 -330" stroke="#a8a090" strokeWidth={5} fill="none" />
    <path d="M -96 -270 C -118 -250 -124 -220 -112 -200 L -126 -186 L -108 -178 C -110 -160 -96 -150 -80 -156 L -66 -240 Z" fill="#5a3826" />
    <path d="M -120 -80 C -110 -100 -70 -100 -60 -70 C -70 -50 -110 -50 -120 -80 Z" fill="#5a3826" />
    <rect x={-74} y={-92} width={14} height={30} rx={4} fill="#b8c0c8" />
  </g>
);

// Ghoomar in the moonlight: wide skirt spinning, one arm up, veil over the face, feet off the ground,
// and a thread from each wrist and the crown of her head straight up into the dark.
// Local origin = waist. lift 0..1 raises her off her own shadow; threads 0..1 fades the threads in.
export const KesarDancer: React.FC<{ t: number; x: number; y: number; s?: number; lift?: number; threads?: number; headTurn?: number }> = ({
  t, x, y, s = 1, lift = 0, threads = 1, headTurn = 0,
}) => {
  const W = 230 + Math.sin(t * 5.5) * 26;
  const up = lift * 110;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={420} rx={210 - lift * 60} ry={30} fill="#000" opacity={0.45 - lift * 0.2} />
      <g transform={`translate(0 ${-up})`}>
        <g opacity={threads} stroke="#cdd6ee" strokeWidth={1.6}>
          <line x1={40} y1={-430} x2={40} y2={-3000} /><line x1={-225} y1={-265} x2={-225} y2={-3000} /><line x1={0} y1={-330} x2={0} y2={-3000} />
          <line x1={0} y1={-330} x2={0} y2={-3000} stroke="#ffffff" strokeWidth={3} opacity={0.2} />
        </g>
        {[-30, 30].map((dx) => <path key={dx} d={`M ${dx - 10} 360 L ${dx - 6} 410 Q ${dx} 424 ${dx + 8} 410 L ${dx + 10} 360 Z`} fill={MOON_SKIN} />)}
        <path d={`M -42 0 C -${W * 0.6} 120 -${W} 300 -${W} 360 Q 0 400 ${W} 360 C ${W} 300 ${W * 0.6} 120 42 0 Z`} fill="#c9cfe0" />
        {Array.from({ length: 14 }).map((_, k) => {
          const ph = (k / 14) * Math.PI * 2 + t * 4;
          if (Math.sin(ph) < 0) return null;
          return <line key={k} x1={Math.cos(ph) * 34} y1={4} x2={Math.cos(ph) * W} y2={370} stroke="#3a3f5a" strokeWidth={6} opacity={0.5 * Math.sin(ph)} />;
        })}
        <path d={`M -${W} 360 Q 0 400 ${W} 360`} stroke="#8a90a8" strokeWidth={14} fill="none" />
        <path d="M -60 -200 L 60 -200 L 44 0 L -44 0 Z" fill="#a8aec4" />
        <path d="M 58 -190 C 110 -260 90 -360 40 -430" stroke={MOON_SKIN} strokeWidth={26} strokeLinecap="round" fill="none" />
        <path d="M -58 -190 C -120 -200 -180 -230 -225 -265" stroke={MOON_SKIN} strokeWidth={26} strokeLinecap="round" fill="none" />
        {[[40, -430], [-225, -265]].map(([hx, hy], i) => (
          <g key={i}><circle cx={hx} cy={hy} r={18} fill={MOON_SKIN} /><rect x={hx - 16} y={hy + 10} width={32} height={10} rx={4} fill="#d8dee6" /></g>
        ))}
        <g transform={`rotate(${headTurn} 0 -230)`}>
          <ellipse cx={0} cy={-262} rx={46} ry={58} fill="#4a3e3c" />
          <circle cx={-15} cy={-268} r={4} fill="#e8eef8" opacity={0.7} /><circle cx={15} cy={-268} r={4} fill="#e8eef8" opacity={0.7} />
          <path d="M -70 -200 C -90 -300 -50 -340 0 -340 C 50 -340 90 -300 70 -200 C 60 -150 -60 -150 -70 -200 Z" fill="#e3e6f0" opacity={0.72} />
        </g>
        <path d={`M 60 -280 C 150 -240 ${170 + Math.sin(t * 5) * 30} -120 ${130 + Math.sin(t * 5) * 40} 40`} stroke="#e3e6f0" strokeWidth={40} fill="none" opacity={0.6} strokeLinecap="round" />
      </g>
    </g>
  );
};

// Through the jaali from inside his room at night. pass 0..1 = a dark shape gliding across it outside.
export const JaaliWindow: React.FC<{ t: number; pass: number }> = ({ t, pass }) => (
  <g>
    <defs>
      <pattern id="jwJ" width={30} height={30} patternUnits="userSpaceOnUse">
        <rect width={30} height={30} fill="#a8b8e0" />
        <path d="M 0 15 L 15 0 L 30 15 L 15 30 Z" fill="none" stroke="#120e16" strokeWidth={6} />
        <circle cx={15} cy={15} r={3} fill="#120e16" />
      </pattern>
      <clipPath id="jwClip"><path d="M 290 1100 L 290 560 Q 540 330 790 560 L 790 1100 Z" /></clipPath>
    </defs>
    <rect width={1080} height={1920} fill="#0c0a10" />
    <path d="M 290 1100 L 290 560 Q 540 330 790 560 L 790 1100 Z" fill="url(#jwJ)" />
    <g clipPath="url(#jwClip)">
      <ellipse cx={150 + pass * 800} cy={820} rx={150} ry={420} fill="#05040a" opacity={pass > 0 && pass < 1 ? 0.9 : 0} />
    </g>
    <path d="M 290 1100 L 290 560 Q 540 330 790 560 L 790 1100 Z" fill="none" stroke="#1c1620" strokeWidth={34} />
    <polygon points="290,1100 790,1100 640,1920 -260,1920" fill="url(#jwJ)" opacity={0.18} />
    <rect width={1080} height={1920} fill="#000" opacity={0.15 + noise2D('jwf', t * 2, 0) * 0.05} />
  </g>
);

// Extreme close on the jaali. crawl 0..1: a thread pokes in through the middle hole and crawls down
// the wall toward you, its tip feeling around.
export const JaaliClose: React.FC<{ t: number; crawl: number }> = ({ t, crawl }) => {
  const outside = Math.min(1, crawl / 0.4), inside = Math.max(0, (crawl - 0.4) / 0.6);
  const wig = Math.sin(t * 9) * 14;
  return (
    <g>
      <defs>
        <radialGradient id="jcMoon" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#b8c6ea" />
          <stop offset="100%" stopColor="#2a3250" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#jcMoon)" />
      <path d="M -40 200 C 200 400 400 600 540 960" stroke="#9a1018" strokeWidth={6} fill="none" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - outside} />
      <JaaliMask id="jcMask" cell={300} color="#0d0908" />
      {inside > 0 && (
        <g>
          <path d={`M 540 960 C 600 1150 ${560 + wig} 1350 ${640 + wig} ${1500} C ${700 - wig} 1650 ${660 + wig} 1800 720 1960`} stroke="#c4121b" strokeWidth={8} fill="none"
            pathLength={1} strokeDasharray="1" strokeDashoffset={1 - inside} strokeLinecap="round" />
          <path d={`M 540 960 C 600 1150 ${560 + wig} 1350 ${640 + wig} ${1500} C ${700 - wig} 1650 ${660 + wig} 1800 720 1960`} stroke="#ff4040" strokeWidth={24} fill="none"
            pathLength={1} strokeDasharray="1" strokeDashoffset={1 - inside} opacity={0.15} />
        </g>
      )}
    </g>
  );
};

// A bare bulb on a wire in his room. on 0..1 (the shot flickers it, then kills it).
export const BulbRoom: React.FC<{ on: number }> = ({ on }) => (
  <g>
    <defs>
      <radialGradient id="brGlow" gradientUnits="userSpaceOnUse" cx={540} cy={780} r={760}>
        <stop offset="0%" stopColor="#ffd28a" stopOpacity={0.75 * on} />
        <stop offset="40%" stopColor="#8a5a2a" stopOpacity={0.35 * on} />
        <stop offset="100%" stopColor="#000" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="#050403" />
    <rect width={1080} height={1920} fill="url(#brGlow)" />
    <line x1={540} y1={0} x2={540} y2={700} stroke="#1a1410" strokeWidth={6} />
    <rect x={518} y={690} width={44} height={40} rx={6} fill="#2a2420" />
    <circle cx={540} cy={790} r={64} fill={on > 0.05 ? '#fff0c8' : '#2a2a30'} opacity={0.4 + on * 0.6} />
    <path d="M 524 800 Q 532 770 540 800 Q 548 770 556 800" stroke={on > 0.05 ? '#fff8e0' : '#55555c'} strokeWidth={4} fill="none" />
  </g>
);

// Up in the dark: hundreds of threads hanging, a crossbar, and the long fingers holding it.
// reveal 0..1 lights it for a moment.
export const CeilingDark: React.FC<{ t: number; reveal: number; threads: number }> = ({ t, reveal, threads }) => (
  <g>
    <rect width={1080} height={1920} fill="#000" />
    <g opacity={threads}>
      {Array.from({ length: 70 }).map((_, i) => {
        const x = 20 + ((i * 151) % 1040), len = 900 + ((i * 337) % 1100), glint = (t * 300 + i * 97) % (len + 400);
        return (
          <g key={i}>
            <line x1={x} y1={230} x2={x + ((i % 5) - 2) * 6} y2={230 + len} stroke="#8a94b4" strokeWidth={1.2} opacity={0.18} />
            <line x1={x} y1={230 + glint} x2={x} y2={230 + glint + 60} stroke="#dfe6ff" strokeWidth={1.6} opacity={0.35} />
          </g>
        );
      })}
    </g>
    <g opacity={reveal}>
      <rect x={250} y={200} width={580} height={36} rx={6} fill="#3a2a1c" />
      <rect x={520} y={90} width={40} height={300} rx={6} fill="#3a2a1c" />
      <ellipse cx={545} cy={-30} rx={210} ry={130} fill="#7a7f70" />
      {[-1, 0, 1, 2].map((k) => {
        const x0 = 440 + k * 62, kx = x0 + 6, ky = 150, bx = x0 + 10, by = 228;
        return (
          <g key={k}>
            <path d={`M ${x0} 60 Q ${kx - 8} ${ky - 40} ${kx} ${ky} Q ${bx + 8} ${by - 30} ${bx} ${by} Q ${bx + 4} ${by + 70} ${x0 + 2} ${by + 150 + (k % 2) * 30}`}
              stroke="#8a8f80" strokeWidth={26 - Math.abs(k - 0.5) * 2} fill="none" strokeLinecap="round" />
            <circle cx={kx} cy={ky} r={15} fill="#9a9f90" /><circle cx={bx} cy={by} r={14} fill="#9a9f90" />
            <path d={`M ${x0 + 2} ${by + 135 + (k % 2) * 30} l 0 22`} stroke="#e8e2cc" strokeWidth={15} strokeLinecap="round" />
          </g>
        );
      })}
      <path d="M 380 40 Q 330 120 352 220 Q 360 260 400 250" stroke="#8a8f80" strokeWidth={28} fill="none" strokeLinecap="round" />
      <rect width={1080} height={1920} fill="#1a2440" opacity={0.15} />
    </g>
  </g>
);

// His own hands in the moonlight, seen from his eyes. curl 0..1 bends the fingers in, raise 0..1 lifts
// the arms; a thread runs from every fingertip straight up.
export const HandsPOV: React.FC<{ t: number; curl: number; raise: number; threads: number }> = ({ t, curl, raise, threads }) => {
  const jerk = noise2D('hpj', t * 6, 0) * 6 * (curl > 0 ? 1 : 0);
  const hand = (wx: number, wy: number, sd: number) => {
    const fingers = [-60, -22, 16, 54].map((dx, i) => {
      const bx = wx + dx * sd, by = wy - 112 + Math.abs(dx) * 0.35;
      const l1 = (118 - i * 8) * (1 - 0.5 * curl), l2 = (92 - i * 6) * (1 - 0.75 * curl);
      const mx = bx + dx * 0.08 * sd, my = by - l1, tx = mx + dx * 0.05 * sd, ty = my - l2;
      return { bx, by, mx, my, tx, ty };
    });
    return (
      <g>
        <path d={`M ${wx - 70 * sd} ${wy + 40} C ${wx - 80 * sd} ${wy - 60} ${wx - 60 * sd} ${wy - 130} ${wx} ${wy - 132} C ${wx + 60 * sd} ${wy - 130} ${wx + 80 * sd} ${wy - 60} ${wx + 70 * sd} ${wy + 40} Z`} fill={MOON_SKIN} />
        {fingers.map((f, i) => (
          <g key={i}>
            <path d={`M ${f.bx} ${f.by} L ${f.mx} ${f.my} L ${f.tx} ${f.ty}`} stroke={MOON_SKIN} strokeWidth={30 - i * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d={`M ${f.bx - 8} ${f.by} L ${f.mx - 8} ${f.my} L ${f.tx - 6} ${f.ty}`} stroke={MOON_LIT} strokeWidth={4} fill="none" opacity={0.5} />
            <ellipse cx={f.tx} cy={f.ty + 6} rx={8} ry={10} fill="#c8cee0" opacity={0.7} />
            <circle cx={f.mx} cy={f.my} r={6} fill="#3a3e50" opacity={0.6 * curl} />
            <line x1={f.tx} y1={f.ty} x2={f.tx} y2={-400} stroke="#e8edff" strokeWidth={1.6} opacity={0.55 * threads} />
          </g>
        ))}
        <path d={`M ${wx + 70 * sd} ${wy - 20} C ${wx + 120 * sd} ${wy - 60} ${wx + 140 * sd} ${wy - 110} ${wx + 130 * sd} ${wy - 150 + curl * 40}`} stroke={MOON_SKIN} strokeWidth={30} strokeLinecap="round" fill="none" />
        <path d={`M ${wx - 70 * sd} ${wy + 40} C ${wx - 60 * sd} ${wy - 60} ${wx - 30 * sd} ${wy - 120} ${wx} ${wy - 130}`} stroke={MOON_LIT} strokeWidth={5} fill="none" opacity={0.6} />
      </g>
    );
  };
  return (
    <g>
      <defs>
        <radialGradient id="hpMoon" cx="60%" cy="20%" r="80%">
          <stop offset="0%" stopColor="#1a2240" />
          <stop offset="100%" stopColor="#020205" />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#hpMoon)" />
      <g transform={`translate(${jerk} ${-raise * 620 + jerk})`}>
        <path d="M 60 1980 C 160 1700 280 1500 380 1380 L 470 1430 C 380 1560 300 1760 260 1980 Z" fill="#3a3e50" />
        <path d="M 1020 1980 C 920 1700 800 1500 700 1380 L 610 1430 C 700 1560 780 1760 820 1980 Z" fill="#3a3e50" />
        {hand(420, 1380, -1)}
        {hand(660, 1380, 1)}
        <line x1={425} y1={1300} x2={425} y2={-400} stroke="#e8edff" strokeWidth={2} opacity={0.5 * threads} />
        <line x1={655} y1={1300} x2={655} y2={-400} stroke="#e8edff" strokeWidth={2} opacity={0.5 * threads} />
      </g>
    </g>
  );
};

// Sunny on a video call (Abhay's phone screen). talk 0..1; Abhay small in the corner.
// wrist 0..1 = Sunny holding his wrist up to the camera (the red mark); paint 0..1 = his face turning
// into a kathputli's, threads above him; ended = the call has dropped.
export const SunnyCall: React.FC<{ t: number; talk: number; elapsed: number; wrist?: number; paint?: number; ended?: boolean; clean?: boolean }> = ({
  t, talk, elapsed, wrist = 0, paint = 0, ended = false, clean = false,
}) => {
  if (ended) {
    return (
      <g>
        <rect width={1080} height={1920} fill="#050608" />
        <text x={540} y={900} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={60} fill="#e8eef8">कॉल समाप्त</text>
        <text x={540} y={980} textAnchor="middle" fontFamily="Consolas, monospace" fontSize={36} fill="#8a92a4">Sunny ✂️ · {String(Math.floor(elapsed / 60)).padStart(2, '0')}:{String(Math.floor(elapsed) % 60).padStart(2, '0')}</text>
      </g>
    );
  }
  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0'), ss = String(Math.floor(elapsed) % 60).padStart(2, '0');
  return (
    <g>
      <defs>
        <radialGradient id="scMon" cx="90%" cy="45%" r="70%">
          <stop offset="0%" stopColor="#3a5a9a" />
          <stop offset="100%" stopColor="#07080d" />
        </radialGradient>
        <linearGradient id="scTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000" stopOpacity={0.7} />
          <stop offset="100%" stopColor="#000" stopOpacity={0} />
        </linearGradient>
        <clipPath id="scPip"><rect x={700} y={1180} width={300} height={420} rx={26} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#scMon)" />
      <rect x={60} y={260} width={260} height={360} fill="#1a1c28" opacity={0.7} />
      <rect x={80} y={280} width={220} height={320} fill="#2a1a2a" opacity={0.7} />
      {paint > 0 && <g opacity={paint} stroke="#e8edff" strokeWidth={2}>{[-120, -40, 40, 120].map((dx) => <line key={dx} x1={520 + dx} y1={700} x2={520 + dx * 1.4} y2={-50} />)}</g>}
      <ManFace cx={520} cy={980} s={1.5} t={t} id="sunny" pal="phone" curly headphones eyes={paint > 0.5 ? 'open' : 'wide'} talk={talk} look={0.2} paint={paint} tilt={paint * 10} />
      {wrist > 0 && (
        <g transform={`translate(160 ${330 + (1 - wrist) * 700}) scale(0.8)`}>
          <path d="M 300 1920 C 330 1600 380 1400 420 1250 L 620 1250 C 640 1400 660 1600 700 1920 Z" fill="#5a6480" />
          <path d="M 420 1250 C 410 1150 440 1060 520 1050 C 600 1060 630 1150 620 1250 Z" fill="#6a7494" />
          {!clean && <path d="M 424 1330 Q 520 1360 616 1330" stroke="#c4121b" strokeWidth={8} fill="none" />}
          {!clean && <path d="M 424 1330 Q 520 1360 616 1330" stroke="#ff3030" strokeWidth={22} fill="none" opacity={0.2} />}
        </g>
      )}
      <rect width={1080} height={300} fill="url(#scTop)" />
      <text x={540} y={150} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={54} fill="#fff">Sunny ✂️</text>
      <text x={540} y={205} textAnchor="middle" fontFamily="Consolas, monospace" fontSize={34} fill="#cfd8e8">{mm}:{ss}</text>
      <g clipPath="url(#scPip)">
        <rect x={700} y={1180} width={300} height={420} fill="#3a2418" />
        <ManFace cx={850} cy={1400} s={0.62} t={t} id="abhayPip" eyes="wide" />
      </g>
      <rect x={700} y={1180} width={300} height={420} rx={26} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.6} />
      {[[300, '#3a3a44'], [540, '#d42a2a'], [780, '#3a3a44']].map(([x, c]) => <circle key={x as number} cx={x as number} cy={1760} r={62} fill={c as string} />)}
      <rect x={510} y={1752} width={60} height={16} rx={8} fill="#fff" />
    </g>
  );
};

// A yellowed 1999 newspaper cutting. green 0..1 bleeds green into the girl's lehenga in the photo.
export const Newspaper: React.FC<{ t: number; green: number }> = ({ t, green }) => (
  <g>
    <rect width={1080} height={1920} fill="#120c08" />
    <g transform="rotate(-3 540 960)">
      <rect x={80} y={240} width={920} height={1440} fill="#e3d4ae" />
      <rect x={80} y={240} width={920} height={1440} fill="#7a5a2a" opacity={0.12} />
      <ellipse cx={820} cy={1400} rx={140} ry={90} fill="#8a6a3a" opacity={0.18} />
      <line x1={80} y1={960} x2={1000} y2={960} stroke="#a89064" strokeWidth={3} opacity={0.5} />
      <text x={540} y={340} textAnchor="middle" fontFamily={FONT.title} fontSize={84} fill="#1a140c">जयपुर समाचार</text>
      <line x1={120} y1={370} x2={960} y2={370} stroke="#1a140c" strokeWidth={4} />
      <text x={540} y={410} textAnchor="middle" fontFamily={FONT.caption} fontSize={30} fill="#3a2e1c">जयपुर · शनिवार, 16 अक्टूबर 1999</text>
      <text x={540} y={510} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={60} fill="#120c06">भाटों की हवेली से</text>
      <text x={540} y={585} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={60} fill="#120c06">किराएदार परिवार ग़ायब</text>
      <text x={540} y={655} textAnchor="middle" fontFamily={FONT.caption} fontSize={38} fill="#3a1c10">8 साल की मुनिया लापता</text>
      <rect x={140} y={720} width={380} height={520} fill="#7a7468" />
      <g transform="translate(330 900)">
        <rect x={-180} y={-170} width={360} height={500} fill="#9a958a" />
        <path d="M -150 320 C -140 200 -90 120 -40 100 L 40 100 C 90 120 140 200 150 320 Z" fill="#3a3a36" />
        <path d="M -150 320 C -140 200 -90 120 -40 100 L 40 100 C 90 120 140 200 150 320 Z" fill="#1f7a3a" opacity={green * 0.85} />
        <rect x={-40} y={40} width={80} height={70} fill="#5a564e" />
        <circle cx={0} cy={-10} r={52} fill="#bdb6a8" />
        <path d="M -54 -20 C -56 -80 56 -80 54 -20 C 40 -60 -40 -60 -54 -20 Z" fill="#1a1a18" />
        <path d="M -50 -10 Q -64 60 -50 110 M 50 -10 Q 64 60 50 110" stroke="#1a1a18" strokeWidth={12} fill="none" />
        <circle cx={-18} cy={-12} r={5} fill="#1a1a18" /><circle cx={18} cy={-12} r={5} fill="#1a1a18" />
      </g>
      <text x={330} y={1280} textAnchor="middle" fontFamily={FONT.caption} fontSize={30} fill="#2a2014">मुनिया (8)</text>
      {Array.from({ length: 20 }).map((_, i) => <rect key={`a${i}`} x={560} y={740 + i * 26} width={i % 6 === 5 ? 220 : 380} height={10} fill="#5a4e38" opacity={0.55} />)}
      {Array.from({ length: 12 }).map((_, i) => <rect key={`b${i}`} x={140} y={1330 + i * 26} width={i % 5 === 4 ? 420 : 820} height={10} fill="#5a4e38" opacity={0.55} />)}
      <text x={140} y={1680 - 30} fontFamily={FONT.caption} fontWeight={800} fontSize={32} fill="#5a1010">कमरे में मिले सिर्फ़ 21 घुँघरू</text>
    </g>
  </g>
);

// 21 ghunghroo on a dusty floor in a pool of light, three clusters of seven.
export const GhunghrooFloor: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <radialGradient id="gfPool" cx="50%" cy="52%" r="45%">
        <stop offset="0%" stopColor="#6a5038" />
        <stop offset="100%" stopColor="#0a0705" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#gfPool)" />
    {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={0} y1={200 + i * 180} x2={1080} y2={230 + i * 180} stroke="#000" strokeWidth={4} opacity={0.3} />)}
    {[[380, 880], [700, 960], [520, 1200]].map(([cx, cy], g) => Array.from({ length: 7 }).map((_, k) => {
      const a = (k / 7) * Math.PI * 2 + g, r = 60 + (k % 3) * 22;
      return <Ghunghroo key={`${g}-${k}`} x={cx + Math.cos(a) * r} y={cy + Math.sin(a) * r * 0.7} s={1.6 + noise2D(`gf${g}${k}`, t * 0.2, 0) * 0.05} />;
    }))}
  </g>
);

// A tea stall in the lane: kettle steaming on the stove, clay kulhads, the old chaiwala behind the
// counter. cupDown 0..1 puts his kulhad down on the counter.
export const ChaiStall: React.FC<{ t: number; cupDown: number; talk: number }> = ({ t, cupDown, talk }) => (
  <g>
    <defs>
      <linearGradient id="csBg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#d88a80" />
        <stop offset="100%" stopColor="#a8605a" />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#csBg)" />
    <path d="M 0 0 L 1080 0 L 1080 250 Q 540 330 0 250 Z" fill="#c4121b" />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${i * 135} 0 L ${i * 135 + 68} 0 L ${i * 135 + 60} 270 L ${i * 135 + 8} 262 Z`} fill="#e8d0a0" opacity={0.6} />)}
    <ManFace cx={600} cy={880} s={1.25} t={t} id="chaiwala" old pagdi="#c8571b" talk={talk} />
    <rect x={0} y={1320} width={1080} height={600} fill="#5a3a24" />
    <rect x={0} y={1320} width={1080} height={24} fill="#7a5234" />
    <path d="M 140 1320 L 140 1200 L 330 1200 L 330 1320 Z" fill="#2a2a2e" />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${180 + i * 50} 1205 q 8 -24 0 -40 q -8 -16 0 -32`} stroke="#4a8aff" strokeWidth={6} fill="none" opacity={0.6 + Math.sin(t * 9 + i) * 0.3} />)}
    <path d="M 160 1150 C 150 1040 190 990 235 985 C 280 990 320 1040 310 1150 Z" fill="#a8acb4" />
    <path d="M 300 1060 L 380 1010 L 386 1020 L 306 1080 Z" fill="#a8acb4" />
    {[0, 1, 2].map((i) => {
      const yy = 960 - ((t * 60 + i * 120) % 360), op = 1 - ((t * 60 + i * 120) % 360) / 360;
      return <path key={`st${i}`} d={`M ${230 + Math.sin(t + i) * 20} ${yy} q 30 -40 0 -80 q -30 -40 0 -80`} stroke="#ffffff" strokeWidth={14} fill="none" opacity={0.3 * op} strokeLinecap="round" />;
    })}
    {[460, 540, 620].map((x) => <path key={x} d={`M ${x - 28} 1270 L ${x + 28} 1270 L ${x + 20} 1322 L ${x - 20} 1322 Z`} fill="#a8502a" />)}
    <g transform={`translate(0 ${cupDown * 180})`}>
      <path d="M 792 1090 L 848 1090 L 840 1142 L 800 1142 Z" fill="#a8502a" />
      <ellipse cx={820} cy={1092} rx={28} ry={7} fill="#c8a070" />
    </g>
  </g>
);
